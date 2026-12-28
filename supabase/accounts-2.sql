-- Shell School accounts, part 2. Run once, after schema.sql and certificates.sql.
-- Adds: roles with fixed rights, sessions that end at once, two-step login with recovery codes, an activity list, and a full admin log.
-- Rule: the login server passes on what the user asks, and the database decides. A mistake in the server must not open anything.
begin;

-- ---------- sessions ----------
-- A login counts only while its session exists. Ending a session (or changing the password) therefore works at once, not after the token expires.
-- Somebody who has two-step login on must have passed the second step.
create function public.signed_in() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.sessions s where s.id = nullif(auth.jwt() ->> 'session_id', '')::uuid and s.user_id = auth.uid()) $$;
create function public.live() returns boolean language sql stable security definer set search_path = '' as $$
  select public.signed_in() and (coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
    or not exists (select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status = 'verified')) $$;
-- Did this person type a password or a code in the last 15 minutes? Needed before anything that cannot be undone.
create function public.recent() returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select max((e ->> 'timestamp')::bigint) from jsonb_array_elements(case when jsonb_typeof(auth.jwt() -> 'amr') = 'array' then auth.jwt() -> 'amr' else '[]' end) e), 0)
    > extract(epoch from now()) - 900 $$;
create or replace function public.is_active() returns boolean language sql stable security definer set search_path = '' as $$
  select public.live() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.agreed_at is not null and not p.blocked) $$;

create policy "only while the session lives" on public.profiles as restrictive for all to authenticated using ((select public.live()));
create policy "only while the session lives" on public.progress as restrictive for all to authenticated using ((select public.live()));
create policy "only while the session lives" on public.certificates as restrictive for all to authenticated using ((select public.live()));

-- ---------- profile ----------
alter table public.profiles add column avatar text not null default 'foundations' check (avatar ~ '^[a-z0-9-]{2,24}$'), add column blocked_why text check (char_length(blocked_why) <= 300);
grant update (avatar) on public.profiles to authenticated;

-- Name and terms are taken after the email is proven (accept_terms), never from the sign-up itself. Google and GitHub bring a name along.
create or replace function public.on_signup() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name) values (new.id, coalesce(nullif(trim(left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), 60)), ''), 'Learner'));
  return new;
end $$;

-- ---------- roles ----------
create table public.roles (key text primary key, name text not null, rank int not null unique, about text not null);
create table public.role_rights (role text not null references public.roles (key) on delete cascade, may text not null, primary key (role, may));
create table public.staff (user_id uuid primary key references public.profiles (id) on delete cascade, role text not null references public.roles (key),
  given_by uuid, given_at timestamptz not null default now(), check (role <> 'learner'));
alter table public.roles enable row level security; alter table public.role_rights enable row level security; alter table public.staff enable row level security;
revoke all on public.roles, public.role_rights, public.staff from anon, authenticated;
insert into public.roles values
  ('learner', 'Learner', 0, 'Uses the labs and earns certificates.'),
  ('support', 'Support', 1, 'Helps learners: sees accounts and can end their sessions.'),
  ('admin', 'Admin', 2, 'Runs the platform: also blocks and deletes accounts, gives paid access and withdraws certificates.'),
  ('owner', 'Owner', 3, 'Everything, and the only one who gives and takes roles.');
insert into public.role_rights values
  ('support', 'users.see'), ('support', 'users.logout'),
  ('admin', 'users.see'), ('admin', 'users.logout'), ('admin', 'users.block'), ('admin', 'users.plan'), ('admin', 'users.delete'), ('admin', 'certs.withdraw'), ('admin', 'log.see'),
  ('owner', 'users.see'), ('owner', 'users.logout'), ('owner', 'users.block'), ('owner', 'users.plan'), ('owner', 'users.delete'), ('owner', 'certs.withdraw'), ('owner', 'log.see'), ('owner', 'roles.give');
insert into public.staff (user_id, role) select id, 'owner' from public.admins;

create function public.rank_of(who uuid) returns int language sql stable security definer set search_path = '' as $$
  select coalesce((select r.rank from public.staff s join public.roles r on r.key = s.role where s.user_id = who), 0) $$;
-- The one question every admin function asks first. Staff work needs two-step login, always.
create function public.may(what text) returns boolean language sql stable security definer set search_path = '' as $$
  select public.is_active() and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
    and exists (select 1 from public.staff s join public.role_rights r on r.role = s.role where s.user_id = auth.uid() and r.may = what) $$;
create function public.need(what text) returns void language plpgsql stable security definer set search_path = '' as $$
begin if not public.may(what) then raise exception 'not allowed' using errcode = '42501'; end if; end $$;

-- ---------- activity and devices ----------
create table public.activity (id bigint generated always as identity primary key, user_id uuid not null references public.profiles (id) on delete cascade,
  at timestamptz not null default now(), kind text not null, device text, country text);
create index on public.activity (user_id, id desc);
alter table public.activity enable row level security; revoke all on public.activity from anon, authenticated; grant select on public.activity to authenticated;
create policy "read own activity" on public.activity for select to authenticated using (user_id = (select auth.uid()) and (select public.live()));
create table public.session_info (session_id uuid primary key references auth.sessions (id) on delete cascade, device text, country text);
alter table public.session_info enable row level security; revoke all on public.session_info from anon, authenticated;

create function public.note(kind text, device text default null, country text default null) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.signed_in() then raise exception 'not signed in' using errcode = '42501'; end if;
  if kind not in ('signup', 'login', 'password', 'email', 'two-step on', 'two-step off', 'new recovery codes', 'recovery code used', 'recovery code wrong', 'logout everywhere', 'device logged out') then raise exception 'unknown kind'; end if;
  insert into public.activity (user_id, kind, device, country) values (auth.uid(), kind, left(device, 80), left(country, 2));
  if kind in ('signup', 'login') then insert into public.session_info values ((auth.jwt() ->> 'session_id')::uuid, left(device, 80), left(country, 2)) on conflict (session_id) do nothing; end if;
  delete from public.activity a where a.user_id = auth.uid() and a.id not in (select b.id from public.activity b where b.user_id = auth.uid() order by b.id desc limit 60);
end $$;
create function public.my_sessions() returns table (id uuid, device text, country text, created_at timestamptz, seen_at timestamptz, this boolean) language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.live() then raise exception 'not signed in' using errcode = '42501'; end if;
  return query select s.id, i.device, i.country, s.created_at, coalesce(s.refreshed_at at time zone 'utc', s.updated_at, s.created_at), s.id = (auth.jwt() ->> 'session_id')::uuid
    from auth.sessions s left join public.session_info i on i.session_id = s.id where s.user_id = auth.uid() order by 6 desc, 5 desc limit 30;
end $$;
-- which = null ends all other sessions
create function public.end_session(which uuid default null) returns int language plpgsql security definer set search_path = '' as $$
declare n int; begin
  if not public.live() then raise exception 'not signed in' using errcode = '42501'; end if;
  delete from auth.sessions s where s.user_id = auth.uid() and s.id <> (auth.jwt() ->> 'session_id')::uuid and (which is null or s.id = which);
  get diagnostics n = row_count; return n;
end $$;

-- ---------- two-step login: recovery codes ----------
create table public.recovery_codes (user_id uuid not null references public.profiles (id) on delete cascade, hash bytea not null, primary key (user_id, hash));
alter table public.recovery_codes enable row level security; revoke all on public.recovery_codes from anon, authenticated;
create function public.new_recovery_codes() returns text[] language plpgsql security definer set search_path = '' as $$
declare c text; out text[] := '{}'; b bytea; begin
  if not public.live() or coalesce(auth.jwt() ->> 'aal', '') <> 'aal2' then raise exception 'not allowed' using errcode = '42501'; end if;
  delete from public.recovery_codes where user_id = auth.uid();
  for i in 1..10 loop
    b := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
    select string_agg(substr('23456789abcdefghjkmnpqrstuvwxyz2', (get_byte(b, k) & 31) + 1, 1), '') into c from unnest(array[0, 1, 2, 3, 4, 10, 11, 12, 13, 14]) k;
    insert into public.recovery_codes values (auth.uid(), sha256(convert_to(c, 'utf8'))); out := out || (left(c, 5) || '-' || right(c, 5));
  end loop;
  return out;
end $$;
-- For somebody who lost the phone: after the first step, one code switches two-step login off so that it can be set up again.
create function public.use_recovery_code(code text) returns boolean language plpgsql security definer set search_path = '' as $$
declare h bytea := sha256(convert_to(regexp_replace(lower(coalesce(code, '')), '[^a-z0-9]', '', 'g'), 'utf8')); begin
  if not public.signed_in() then raise exception 'not signed in' using errcode = '42501'; end if;
  if (select count(*) from public.activity a where a.user_id = auth.uid() and a.kind = 'recovery code wrong' and a.at > now() - interval '1 hour') >= 5 then raise exception 'too many tries' using errcode = '54000'; end if;
  if not exists (select 1 from public.recovery_codes r where r.user_id = auth.uid() and r.hash = h) then insert into public.activity (user_id, kind) values (auth.uid(), 'recovery code wrong'); return false; end if;
  delete from public.recovery_codes where user_id = auth.uid(); delete from auth.mfa_factors where user_id = auth.uid();
  insert into public.activity (user_id, kind) values (auth.uid(), 'recovery code used'); return true;
end $$;

-- ---------- me ----------
create function public.me() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.signed_in() then raise exception 'not signed in' using errcode = '42501'; end if;
  return (select json_build_object('id', p.id, 'email', u.email, 'new_email', nullif(u.email_change, ''), 'name', p.name, 'avatar', p.avatar, 'agreed', p.agreed_at is not null, 'plan', p.plan, 'plan_until', p.plan_until,
    'blocked', p.blocked, 'blocked_why', case when p.blocked then p.blocked_why end, 'since', p.created_at, 'role', coalesce(s.role, 'learner'), 'role_name', coalesce(r.name, 'Learner'),
    'may', coalesce((select json_agg(x.may order by x.may) from public.role_rights x where x.role = s.role), '[]'), 'password', coalesce(u.encrypted_password, '') <> '',
    'logins', (select coalesce(json_agg(distinct i.provider), '[]') from auth.identities i where i.user_id = u.id),
    'two_step', exists (select 1 from auth.mfa_factors f where f.user_id = u.id and f.status = 'verified'), 'second_done', coalesce(auth.jwt() ->> 'aal', '') = 'aal2',
    'codes_left', (select count(*) from public.recovery_codes c where c.user_id = u.id), 'recent', public.recent())
    from public.profiles p join auth.users u on u.id = p.id left join public.staff s on s.user_id = p.id left join public.roles r on r.key = s.role where p.id = auth.uid());
end $$;
create or replace function public.accept_terms(display_name text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.live() then raise exception 'not signed in' using errcode = '42501'; end if;
  update public.profiles set name = coalesce(nullif(trim(left(display_name, 60)), ''), name), agreed_at = coalesce(agreed_at, now()) where id = auth.uid();
end $$;
create or replace function public.delete_me() returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.live() then raise exception 'not signed in' using errcode = '42501'; end if;
  if not public.recent() then raise exception 'confirm first' using errcode = 'P0001', hint = 'recent'; end if;
  if (select role from public.staff where user_id = auth.uid()) = 'owner' and (select count(*) from public.staff where role = 'owner') = 1 then raise exception 'the last owner cannot leave' using errcode = 'P0001'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- ---------- certificates: can be withdrawn ----------
alter table public.certificates add column withdrawn_at timestamptz;
create or replace function public.verify_cert(cert_id text) returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('id', c.id, 'no', c.no, 'name', c.name, 'labs', c.labs, 'tasks', c.tasks, 'issued_at', c.issued_at)
  from public.certificates c join public.profiles p on p.id = c.user_id where c.id = upper(trim(cert_id)) and not p.blocked and c.withdrawn_at is null $$;

-- ---------- staff work ----------
alter table public.admin_log add column who text, add column why text;
create index on public.admin_log (id desc);
drop function public.admin_act(uuid, text, timestamptz); drop function public.admin_stats(); drop function public.admin_users(text, text, int);
drop function public.need_admin(); drop function public.is_admin(); drop table public.admins;

create function public.admin_stats() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.need('users.see');
  return (select json_build_object('users', count(*), 'new_week', count(*) filter (where created_at > now() - interval '7 days'), 'active_week', count(*) filter (where last_seen > now() - interval '7 days'),
    'paid', count(*) filter (where plan = 'paid' and (plan_until is null or plan_until > now())), 'blocked', count(*) filter (where blocked),
    'certificates', (select count(*) from public.certificates where withdrawn_at is null)) from public.profiles);
end $$;
create function public.admin_users(q text default '', show text default 'all', page int default 0) returns table (id uuid, name text, email text, avatar text, plan text, plan_until timestamptz, blocked boolean, blocked_why text,
  role text, role_name text, below boolean, two_step boolean, confirmed boolean, created_at timestamptz, last_seen timestamptz, labs_done int, certs int, sessions int, total bigint) language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.need('users.see');
  return query select p.id, p.name, u.email::text, p.avatar, p.plan, p.plan_until, p.blocked, p.blocked_why, coalesce(s.role, 'learner'), coalesce(r.name, 'Learner'), coalesce(r.rank, 0) < public.rank_of(auth.uid()),
      exists (select 1 from auth.mfa_factors f where f.user_id = p.id and f.status = 'verified'), u.email_confirmed_at is not null, p.created_at, p.last_seen, coalesce(g.labs_done, 0),
      (select count(*)::int from public.certificates c where c.user_id = p.id and c.withdrawn_at is null), (select count(*)::int from auth.sessions x where x.user_id = p.id), count(*) over ()
    from public.profiles p join auth.users u on u.id = p.id left join public.progress g on g.user_id = p.id left join public.staff s on s.user_id = p.id left join public.roles r on r.key = s.role
    where (q = '' or strpos(lower(p.name || ' ' || coalesce(u.email, '')), lower(q)) > 0)
      and (show = 'all' or (show = 'paid' and p.plan = 'paid') or (show = 'free' and p.plan = 'free') or (show = 'blocked' and p.blocked) or (show = 'staff' and s.role is not null))
    order by p.created_at desc, p.id limit 25 offset greatest(page, 0) * 25;
end $$;
-- Every change to somebody else's account goes through here: the right is checked, nobody can touch an equal or higher role, and it is written down.
create function public.admin_act(target uuid, act text, why text default null, until timestamptz default null, new_role text default null) returns void language plpgsql security definer set search_path = '' as $$
declare needs text := case act when 'logout' then 'users.logout' when 'block' then 'users.block' when 'unblock' then 'users.block' when 'paid' then 'users.plan' when 'free' then 'users.plan' when 'delete' then 'users.delete' when 'role' then 'roles.give' end;
  mine int := public.rank_of(auth.uid()); mail text; begin
  if needs is null then raise exception 'unknown action'; end if;
  perform public.need(needs);
  select regexp_replace(u.email, '^(.).*(@.*)$', '\1***\2') into mail from auth.users u where u.id = target; if not found then raise exception 'no such user'; end if;
  if target = auth.uid() then raise exception 'not on your own account' using errcode = 'P0001'; end if;
  if act = 'role' then
    if not exists (select 1 from public.roles r where r.key = new_role) then raise exception 'unknown role'; end if;
    if new_role <> 'learner' and not exists (select 1 from public.profiles p where p.id = target and p.agreed_at is not null and not p.blocked) then raise exception 'this account is not active' using errcode = 'P0001'; end if;
  elsif public.rank_of(target) >= mine then raise exception 'not allowed' using errcode = '42501'; end if;
  if act in ('block', 'delete') and char_length(trim(coalesce(why, ''))) < 5 then raise exception 'a reason is needed' using errcode = 'P0001'; end if;
  insert into public.admin_log (admin_id, action, target, who, why, detail) values (auth.uid(), act, target, mail, nullif(trim(left(why, 300)), ''), coalesce(new_role, until::text));
  if act = 'logout' then delete from auth.sessions where user_id = target;
  elsif act = 'block' then update public.profiles set blocked = true, blocked_why = trim(left(why, 300)) where id = target; delete from auth.sessions where user_id = target;
  elsif act = 'unblock' then update public.profiles set blocked = false, blocked_why = null where id = target;
  elsif act = 'paid' then update public.profiles set plan = 'paid', plan_until = until where id = target;
  elsif act = 'free' then update public.profiles set plan = 'free', plan_until = null where id = target;
  elsif act = 'delete' then delete from auth.users where id = target;
  elsif act = 'role' then
    if new_role = 'learner' then delete from public.staff where user_id = target; else insert into public.staff (user_id, role, given_by) values (target, new_role, auth.uid()) on conflict (user_id) do update set role = excluded.role, given_by = excluded.given_by, given_at = now(); end if;
    delete from auth.sessions where user_id = target; -- the new role starts with a fresh login
  end if;
end $$;
create function public.admin_certs(target uuid) returns table (id text, no text, name text, issued_at timestamptz, withdrawn_at timestamptz) language plpgsql stable security definer set search_path = '' as $$
begin perform public.need('users.see'); return query select c.id, c.no, c.name, c.issued_at, c.withdrawn_at from public.certificates c where c.user_id = target order by c.no; end $$;
create function public.admin_cert(cert text, withdraw boolean, why text default null) returns void language plpgsql security definer set search_path = '' as $$
declare o uuid; begin
  perform public.need('certs.withdraw'); select c.user_id into o from public.certificates c where c.id = cert; if not found then raise exception 'no such certificate'; end if;
  if public.rank_of(o) >= public.rank_of(auth.uid()) and o <> auth.uid() then raise exception 'not allowed' using errcode = '42501'; end if;
  if withdraw and char_length(trim(coalesce(why, ''))) < 5 then raise exception 'a reason is needed' using errcode = 'P0001'; end if;
  insert into public.admin_log (admin_id, action, target, who, why, detail) select auth.uid(), case when withdraw then 'withdraw certificate' else 'restore certificate' end, o, regexp_replace(u.email, '^(.).*(@.*)$', '\1***\2'), nullif(trim(left(why, 300)), ''), cert from auth.users u where u.id = o;
  update public.certificates set withdrawn_at = case when withdraw then now() end where id = cert;
end $$;
create function public.admin_history(page int default 0) returns table (id bigint, at timestamptz, admin text, action text, who text, why text, detail text, total bigint) language plpgsql stable security definer set search_path = '' as $$
begin perform public.need('log.see'); return query select l.id, l.at, coalesce(p.name, 'Deleted account'), l.action, l.who, l.why, l.detail, count(*) over () from public.admin_log l left join public.profiles p on p.id = l.admin_id order by l.id desc limit 25 offset greatest(page, 0) * 25; end $$;
create function public.admin_roles() returns json language plpgsql stable security definer set search_path = '' as $$
begin perform public.need('users.see'); return (select json_agg(json_build_object('key', r.key, 'name', r.name, 'about', r.about, 'people', case when r.key = 'learner' then null else (select count(*) from public.staff s where s.role = r.key) end,
  'may', (select coalesce(json_agg(x.may), '[]') from public.role_rights x where x.role = r.key)) order by r.rank) from public.roles r); end $$;

-- Accounts that never confirmed their email are not kept.
create function public.sweep() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where email_confirmed_at is null and phone_confirmed_at is null and last_sign_in_at is null and created_at < now() - interval '7 days' $$;

-- ---------- who may call what ----------
-- Nobody by default, visitors only the certificate check, and logged-in people the rest. Each function checks for itself.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.verify_cert(text) to anon, authenticated;
grant execute on function public.live(), public.is_active(), public.me(), public.accept_terms(text), public.delete_me(), public.note(text, text, text), public.my_sessions(), public.end_session(uuid),
  public.new_recovery_codes(), public.use_recovery_code(text), public.claim_cert(text, text), public.admin_stats(), public.admin_users(text, text, int), public.admin_act(uuid, text, text, timestamptz, text),
  public.admin_certs(uuid), public.admin_cert(text, boolean, text), public.admin_history(int), public.admin_roles() to authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;
commit;
