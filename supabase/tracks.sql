-- Certificates for every track. Run once, after certificates.sql. Numbers of Foundations stay "01", a module of another track is "web-01".
-- Then fill cert_modules again: node accounts-src/cert-modules.mjs
begin;
alter table public.cert_modules drop constraint cert_modules_no_check;
alter table public.cert_modules add constraint cert_modules_no_check check (no ~ '^([a-z0-9]+-)?[0-9]{2}$');
commit;
