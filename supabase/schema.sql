-- Shell School accounts. Run once in the Supabase SQL editor.
-- Rule: the browser is never trusted. Every table is closed, and each opening below is deliberate.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default 'Learner' check (char_length(name) between 1 and 60),
  agreed_at timestamptz,
  plan text not null default 'free' check (plan in ('free', 'paid')),
  plan_until timestamptz,
  blocked boolean not null default false,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);
create table public.progress (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 1000000),
  labs_done int not null default 0,
  updated_at timestamptz not null default now()
);
create table public.admins (id uuid primary key references auth.users (id) on delete cascade);
create table public.admin_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(), admin_id uuid not null, action text not null, target uuid not null, detail text
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.admins enable row level security;
alter table public.admin_log enable row level security;
revoke all on public.profiles, public.progress, public.admins, public.admin_log from anon, authenticated;

-- A learner can read their own row and change only their name.
grant select, update (name) on public.profiles to authenticated;
create policy "read own profile" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "rename self" on public.profiles for update to authenticated
  using (id = (select auth.uid()) and not blocked) with check (id = (select auth.uid()));

create function public.is_active() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.agreed_at is not null and not p.blocked) $$;

-- Progress: own row only, and only for an account that agreed to the terms and is not blocked.
grant select, insert (user_id, data), update (user_id, data) on public.progress to authenticated;
create policy "read own progress" on public.progress for select to authenticated using (user_id = (select auth.uid()));
create policy "save own progress" on public.progress for insert to authenticated
  with check (user_id = (select auth.uid()) and (select public.is_active()));
create policy "update own progress" on public.progress for update to authenticated
  using (user_id = (select auth.uid()) and (select public.is_active())) with check (user_id = (select auth.uid()));

create function public.on_progress() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.updated_at := now();
  new.labs_done := (select count(*) from jsonb_each(case when jsonb_typeof(new.data -> 'labs') = 'object' then new.data -> 'labs' else '{}' end) l
    where jsonb_typeof(l.value) = 'object'
      and coalesce(l.value ->> 'read', 'false') not in ('false', '0', '')
      and coalesce(l.value ->> 'solved', 'false') not in ('false', '0', '')
      and coalesce(l.value ->> 'quiz', 'false') not in ('false', '0', ''));
  update public.profiles set last_seen = now() where id = new.user_id;
  return new;
end $$;
create trigger on_progress before insert or update on public.progress for each row execute function public.on_progress();

-- Every new login gets a profile. The name comes from Google or GitHub when they send one.
create function public.on_signup() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name) values (new.id, coalesce(nullif(trim(left(coalesce(
    new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), 60)), ''), 'Learner'));
  return new;
end $$;
create trigger on_signup after insert on auth.users for each row execute function public.on_signup();

create function public.accept_terms(display_name text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  update public.profiles set name = coalesce(nullif(trim(left(display_name, 60)), ''), name), agreed_at = coalesce(agreed_at, now()) where id = auth.uid();
end $$;
create function public.delete_me() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- User management. An admin must be in the admins table AND have passed two-step login (aal2).
create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins a where a.id = auth.uid()) $$;
create function public.need_admin() returns void language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() or coalesce(auth.jwt() ->> 'aal', '') <> 'aal2' then raise exception 'not allowed' using errcode = '42501'; end if;
end $$;
create function public.admin_stats() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.need_admin();
  return (select json_build_object('users', count(*), 'new_week', count(*) filter (where created_at > now() - interval '7 days'),
    'active_week', count(*) filter (where last_seen > now() - interval '7 days'),
    'paid', count(*) filter (where plan = 'paid' and (plan_until is null or plan_until > now()))) from public.profiles);
end $$;
create function public.admin_users(q text default '', show text default 'all', page int default 0)
returns table (id uuid, name text, email text, plan text, plan_until timestamptz, blocked boolean, is_admin boolean, created_at timestamptz, last_seen timestamptz, labs_done int, total bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.need_admin();
  return query select p.id, p.name, u.email::text, p.plan, p.plan_until, p.blocked, a.id is not null, p.created_at, p.last_seen, coalesce(g.labs_done, 0), count(*) over ()
    from public.profiles p join auth.users u on u.id = p.id left join public.progress g on g.user_id = p.id left join public.admins a on a.id = p.id
    where (q = '' or strpos(lower(p.name || ' ' || coalesce(u.email, '')), lower(q)) > 0)
      and (show = 'all' or (show = 'paid' and p.plan = 'paid') or (show = 'free' and p.plan = 'free') or (show = 'blocked' and p.blocked))
    order by p.created_at desc, p.id limit 25 offset greatest(page, 0) * 25;
end $$;
create function public.admin_act(target uuid, act text, until timestamptz default null) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform public.need_admin();
  if act in ('block', 'delete') and exists (select 1 from public.admins a where a.id = target) then raise exception 'an admin cannot be blocked or deleted here' using errcode = '42501'; end if;
  insert into public.admin_log (admin_id, action, target, detail) values (auth.uid(), act, target, until::text);
  if act = 'block' then update public.profiles set blocked = true where id = target;
  elsif act = 'unblock' then update public.profiles set blocked = false where id = target;
  elsif act = 'paid' then update public.profiles set plan = 'paid', plan_until = until where id = target;
  elsif act = 'free' then update public.profiles set plan = 'free', plan_until = null where id = target;
  elsif act = 'delete' then delete from auth.users where id = target;
  else raise exception 'unknown action'; end if;
end $$;

-- Functions are open to everyone by default in Postgres. Close them, then open the ones the site calls.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.is_active(), public.is_admin(), public.accept_terms(text), public.delete_me(),
  public.admin_stats(), public.admin_users(text, text, int), public.admin_act(uuid, text, timestamptz) to authenticated;

-- After your first login, make yourself admin (once, here in the SQL editor):
-- insert into public.admins select id from auth.users where email = 'YOUR EMAIL';
