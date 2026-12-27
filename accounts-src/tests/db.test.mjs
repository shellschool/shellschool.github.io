import { PGlite } from '@electric-sql/pglite'; import { readFileSync } from 'node:fs';
const db = new PGlite(); let n = 0, bad = 0;
await db.exec(`create role anon; create role authenticated; create schema auth;
create table auth.users(id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb $$;
create function auth.uid() returns uuid language sql stable as $$ select (auth.jwt()->>'sub')::uuid $$;
grant usage on schema auth, public to anon, authenticated; grant execute on all functions in schema auth to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated; alter default privileges in schema public grant execute on functions to anon, authenticated;`);
await db.exec(readFileSync('/home/claude/w/accounts/supabase/schema.sql', 'utf8'));
const id = (i) => `00000000-0000-4000-8000-00000000000${i}`; const [A, B, C, Z] = [1, 2, 3, 9].map(id);
await db.exec(`insert into auth.users values('${A}','a@x.example','{"full_name":"Asha"}'),('${B}','b@x.example','{}'),('${C}','c@x.example','{"name":"${'x'.repeat(200)}"}'),('${Z}','z@x.example','{"name":"Boss"}'); insert into admins values('${Z}')`);
const as = async (who, sql, aal = 'aal1') => { await db.exec('begin'); try { await db.exec(`set local role ${who ? 'authenticated' : 'anon'}; select set_config('request.jwt.claims','${JSON.stringify(who ? { sub: who, aal } : {})}',true)`); const r = await db.query(sql); await db.exec('commit'); return r; } catch (e) { await db.exec('rollback'); return { err: e.message, rows: [], affectedRows: 0 }; } };
const ok = (t, c, x) => { n++; if (!c) { bad++; console.log('FAIL', t, JSON.stringify(x)); } }; let r;
const P = `insert into progress(user_id,data) values`; const lab = `'{"labs":{"m/1":{"read":true,"solved":1700000000,"quiz":true},"m/2":{"read":true},"m/3":5}}'`;
r = await as(A, 'select * from profiles'); ok('own profile only', r.rows.length === 1 && r.rows[0].name === 'Asha', r);
r = await db.query(`select name from profiles where id='${B}'`); ok('default name', r.rows[0].name === 'Learner', r); r = await db.query(`select char_length(name) l from profiles where id='${C}'`); ok('long name cut', r.rows[0].l === 60, r);
r = await as(A, `${P}('${A}',${lab})`); ok('no save before terms', r.err, r);
r = await as(A, `select accept_terms('  Asha K ')`); ok('terms', !r.err, r); await as(B, `select accept_terms('')`);
r = await as(A, `${P}('${A}',${lab})`); ok('save own', !r.err, r); r = await db.query('select labs_done from progress'); ok('labs counted', r.rows[0].labs_done === 1, r);
r = await as(A, `${P}('${B}',${lab})`); ok('cannot save for other', r.err, r); r = await as(B, 'select * from progress'); ok('cannot read other', !r.err && r.rows.length === 0, r);
r = await as(B, `update progress set data='{}' where user_id='${A}'`); ok('cannot change other', !r.err && r.affectedRows === 0, r); r = await as(A, `update progress set user_id='${B}'`); ok('cannot give row away', r.err, r);
r = await as(A, `update progress set labs_done=999`); ok('cannot fake count', r.err, r); r = await as(A, `update progress set data='[]'`); ok('data must be object', r.err, r);
r = await as(A, `update progress set data=jsonb_build_object('x',repeat('y',1100000))`); ok('size limit', r.err, r);
for (const c of [`plan='paid'`, 'blocked=false', `agreed_at=now()`, `plan_until=now()`]) { r = await as(A, `update profiles set ${c}`); ok('cannot set ' + c, r.err, r); }
r = await as(A, `update profiles set name='New'`); ok('rename self only', r.affectedRows === 1, r); r = await as(A, `update profiles set name='h' where id='${B}'`); ok('cannot rename other', r.affectedRows === 0, r); r = await as(A, `delete from profiles`); ok('cannot delete row', r.err, r);
r = await as(A, `insert into admins values('${A}')`); ok('cannot become admin', r.err, r); r = await as(A, 'select * from admins'); ok('cannot list admins', r.err, r); r = await as(A, 'select * from admin_log'); ok('cannot read log', r.err, r);
const adm = ['select admin_stats()', 'select * from admin_users()', `select admin_act('${B}','block')`, `select admin_act('${A}','paid')`];
for (const q of adm) { r = await as(A, q, 'aal2'); ok('learner refused ' + q, r.err === 'not allowed', r); r = await as(Z, q, 'aal1'); ok('admin without 2-step refused ' + q, r.err === 'not allowed', r); r = await as(null, q); ok('visitor refused ' + q, r.err, r); }
for (const q of ['select need_admin()', 'select on_signup()']) { r = await as(A, q); ok('internal closed ' + q, r.err, r); }
for (const q of ['select * from profiles', 'select * from progress', `select accept_terms('x')`, 'select delete_me()']) { r = await as(null, q); ok('visitor closed ' + q, r.err, r); }
r = await as(Z, 'select admin_stats() s', 'aal2'); ok('stats', r.rows[0]?.s.users === 4, r); r = await as(Z, `select * from admin_users('ASH')`, 'aal2'); ok('search', r.rows.length === 0, r); r = await as(Z, `select * from admin_users('a@X')`, 'aal2'); ok('search email', r.rows.length === 1 && r.rows[0].labs_done === 1, r);
r = await as(Z, `select * from admin_users('%')`, 'aal2'); ok('no wildcard', r.rows.length === 0, r); r = await as(Z, `select * from admin_users($q$'; drop table profiles;--$q$)`, 'aal2'); ok('no injection', !r.err && r.rows.length === 0, r);
r = await as(Z, `select admin_act('${A}','block')`, 'aal2'); ok('block', !r.err, r); r = await as(A, `update progress set data='{}'`); ok('blocked cannot save', r.affectedRows === 0, r); r = await as(A, `update profiles set name='q'`); ok('blocked cannot rename', r.affectedRows === 0, r);
await as(Z, `select admin_act('${A}','unblock')`, 'aal2'); r = await as(A, `update progress set data=${lab}`); ok('unblocked saves', r.affectedRows === 1, r);
r = await as(Z, `select admin_act('${A}','paid','2027-01-31')`, 'aal2'); r = await as(A, 'select plan from profiles'); ok('paid', r.rows[0].plan === 'paid', r); await as(Z, `select admin_act('${A}','free')`, 'aal2');
r = await as(Z, `select admin_act('${Z}','delete')`, 'aal2'); ok('admin safe', r.err, r); r = await as(Z, `select admin_act('${B}','explode')`, 'aal2'); ok('unknown act', r.err, r);
await as(Z, `select admin_act('${B}','delete')`, 'aal2'); await as(A, 'select delete_me()'); r = await db.query(`select (select count(*) from auth.users)::int u,(select count(*) from profiles)::int p,(select count(*) from progress)::int g,(select count(*) from admin_log)::int l`); ok('delete removes all', r.rows[0].u === 2 && r.rows[0].p === 2 && r.rows[0].g === 0 && r.rows[0].l === 5, r);
console.log(`${n} database checks, ${bad} failed`); process.exit(bad ? 1 : 0);
