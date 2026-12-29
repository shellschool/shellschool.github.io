# Accounts: how to switch on

Nothing here is live until `config.js` has values and the branch is merged.

1. Supabase: create a project. Pick the Mumbai region.
2. SQL editor: run `supabase/schema.sql` once.
3. Authentication, URL configuration: site URL `https://shellschool.net`, redirect URL `https://shellschool.net/account/`.
4. Authentication, Email templates: in both "Magic link" and "Confirm signup" replace the link with the code:
   `Your Shell School code is {{ .Token }}. It works once and expires soon. If you did not ask for it, ignore this email.`
5. Authentication, SMTP: connect the email provider, sender `login@shellschool.net`, and add its DNS records.
6. Authentication, Providers: turn on Google and GitHub with their client ID and secret (both use the callback address Supabase shows).
7. Authentication, Multi-factor: turn on app authenticator (TOTP). User management does not open without it.
8. Put the project URL and the publishable key in `config.js`. Never the secret or service_role key. This repo is public.
9. `npm i esbuild @supabase/supabase-js qrcode-generator` in this folder, then `node build.mjs`.
10. Log in once, then in the SQL editor: `insert into public.admins select id from auth.users where email = 'YOUR EMAIL';`
11. Set the date in `privacy.html`, add "Log in" to the menus, merge, and deploy Foundations with its `accounts-sync` branch.

## Certificates

- Run `supabase/certificates.sql` once, after `schema.sql`.
- Then run `supabase/tracks.sql` once, before the first module of a track other than Foundations opens. The number of such a module is `web-01`, its badge is `assets/badges/web/01.svg`. `site-src/badges/open.py` and `site-src/badges/share.cjs` make the texts and pictures, `publish-web.sh` calls them.
- When a module opens or its labs change: run `badges.py` (updates `assets/badges/modules.json`), then `node accounts-src/cert-modules.mjs` and paste its output into the SQL editor.
- `assets/share/NN.png` is the picture LinkedIn shows for a shared certificate link. `/verify/NN/` pages come from `build.mjs`.

## Demo

`/demo/` shows the account pages with made-up people, no login and no server. Its stand-in server is `accounts-src/demo/backend.js`; `build.mjs` builds it into `assets/demo/demo.js`.
