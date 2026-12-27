-- Module certificates. Run once, after schema.sql. Then fill cert_modules with: node accounts-src/cert-modules.mjs
create table public.cert_modules (no text primary key check (no ~ '^[0-9]{2}$'), id text not null unique, name text not null, labs jsonb not null check (jsonb_typeof(labs) = 'array' and jsonb_array_length(labs) > 0));
create table public.certificates (
  id text primary key, user_id uuid not null references public.profiles (id) on delete cascade, no text not null references public.cert_modules (no),
  name text not null check (char_length(name) between 2 and 60), labs int not null, tasks int not null, issued_at timestamptz not null default now(), unique (user_id, no)
);
alter table public.cert_modules enable row level security;
alter table public.certificates enable row level security;
revoke all on public.cert_modules, public.certificates from anon, authenticated;

-- A learner can read their own certificates. Nobody can write one directly.
grant select on public.certificates to authenticated;
create policy "read own certificates" on public.certificates for select to authenticated using (user_id = (select auth.uid()));

-- Ten random characters, without I, O, 0 and 1. Nobody can guess the next one.
create function public.new_cert_id() returns text language sql volatile set search_path = '' as $$
  select 'SS-' || string_agg(substr('23456789ABCDEFGHJKLMNPQRSTUVWXYZ', (get_byte(x.b, i) & 31) + 1, 1), '')
  from (select decode(replace(gen_random_uuid()::text, '-', ''), 'hex') as b) x, unnest(array[0, 1, 2, 3, 4, 5, 10, 11, 12, 13]) i $$;

-- Issues a certificate only if the saved progress shows every lab: lesson read, every task done, quiz passed. Asking again returns the first one.
create function public.claim_cert(module_no text, print_name text) returns json language plpgsql security definer set search_path = '' as $$
declare m public.cert_modules; c public.certificates; l jsonb; d jsonb; r jsonb; t text := trim(regexp_replace(coalesce(print_name, ''), '\s+', ' ', 'g')); n int := 0;
begin
  if not public.is_active() then raise exception 'not allowed' using errcode = '42501'; end if;
  select * into c from public.certificates x where x.user_id = auth.uid() and x.no = module_no;
  if found then return row_to_json(c); end if;
  select * into m from public.cert_modules x where x.no = module_no;
  if not found then raise exception 'no certificate for this module yet'; end if;
  if char_length(t) not between 2 and 60 or t ~ '[<>{}\[\]\\/@#$%^*=|~`"0-9[:cntrl:]]' then raise exception 'name not valid'; end if;
  select p.data -> 'labs' into d from public.progress p where p.user_id = auth.uid();
  for l in select * from jsonb_array_elements(m.labs) loop
    r := d -> (m.id || '/' || (l ->> 0));
    if r is null or jsonb_typeof(r) <> 'object' or coalesce(r ->> 'read', 'false') in ('false', '0', '') or coalesce(r ->> 'quiz', 'false') in ('false', '0', '')
      or jsonb_typeof(r -> 'done') is distinct from 'object' or (select count(*) from jsonb_object_keys(r -> 'done')) < (l ->> 1)::int then raise exception 'module not finished'; end if;
    n := n + (l ->> 1)::int;
  end loop;
  insert into public.certificates (id, user_id, no, name, labs, tasks) values (public.new_cert_id(), auth.uid(), m.no, t, jsonb_array_length(m.labs), n) on conflict (user_id, no) do nothing;
  select * into c from public.certificates x where x.user_id = auth.uid() and x.no = module_no;
  return row_to_json(c);
end $$;

-- The public check. It gives only what is printed on the certificate, one at a time, and never for a blocked account.
create function public.verify_cert(cert_id text) returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('id', c.id, 'no', c.no, 'name', c.name, 'labs', c.labs, 'tasks', c.tasks, 'issued_at', c.issued_at)
  from public.certificates c join public.profiles p on p.id = c.user_id where c.id = upper(trim(cert_id)) and not p.blocked $$;

revoke execute on function public.new_cert_id(), public.claim_cert(text, text), public.verify_cert(text) from public, anon, authenticated;
grant execute on function public.claim_cert(text, text) to authenticated;
grant execute on function public.verify_cert(text) to anon, authenticated;
