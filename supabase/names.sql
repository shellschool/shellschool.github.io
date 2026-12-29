-- Names: the second lock behind the login server (which allows only letters, digits, space, dot, apostrophe, hyphen).
-- The database refuses every sign that could be markup, code or a formula, in any script. Run once, after accounts-2.sql.
create or replace function public.clean_name(x text) returns text language sql immutable set search_path = '' as $$
  select case when t is not null and char_length(t) between 2 and 40 and t !~ '[<>&"`/\\{}()=;:@#$%^*+|~!?_,[:cntrl:]]' and t !~ '[\[\]]' and t !~ '^[ .''-]' then t end
  from (select nullif(trim(regexp_replace(normalize(coalesce(x, ''), NFKC), '\s+', ' ', 'g')), '') as t) s
$$;
grant execute on function public.clean_name(text) to authenticated, service_role; -- the rule on the table runs as the user who saves
create or replace function public.on_signup() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name) values (new.id, coalesce(public.clean_name(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')), 'Learner'));
  return new;
end $$;
create or replace function public.accept_terms(display_name text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.live() then raise exception 'not signed in' using errcode = '42501'; end if;
  update public.profiles set name = coalesce(public.clean_name(display_name), name), agreed_at = coalesce(agreed_at, now()) where id = auth.uid();
end $$;
alter table public.profiles drop constraint if exists profiles_name_check;
alter table public.profiles add constraint profiles_name_check check (public.clean_name(name) is not null and name = public.clean_name(name));
