// Stand-in for the real server. Everything is made up and lives only in this browser tab. It never contacts the database.
const KEY = 'ss-demo', DAY = 864e5, now = Date.now(), iso = (d) => new Date(now - d * DAY).toISOString();
const MODS = await fetch('/assets/modules.json').then((r) => r.json()).then((j) => j['shellschool-foundations'].modules.filter((m) => m.p?.length));
const CMDS = await fetch('/assets/commands.json').then((r) => r.json()).then((j) => j.flatMap(([, L]) => L.map(([c]) => c))).catch(() => []);
const progress = (k) => { const labs = {}; let n = 0; for (const m of MODS) for (const [l, t] of m.p) { if (n++ >= k) break; labs[`${m.url.split('/m/')[1]}/${l}`] = { read: 1, solved: now, best: 100, quiz: [4, 4], full: now, done: Object.fromEntries(Array.from({ length: t }, (_, i) => ['t' + i, now - Math.floor(Math.max(0, k - n) / 4) * (n % 3 ? 1 : 1.4) * DAY])) }; } return { v: 1, labs, eggs: {}, cmds: k > 100 ? Object.fromEntries(CMDS.map((c, i) => [c, (i * 7) % 5 ? 1 + ((i * 13) % 14) : 0]).filter(([, x]) => x)) : k ? { ls: 12, cd: 11, cat: 7, pwd: 3, grep: 2 } : {}, started: now - 40 * DAY, days: {} }; };
const ALL = MODS.reduce((a, m) => a + m.p.length, 0);
const FIRST = 'Emma Jack Olivia Harry Charlotte George Amelia Thomas Grace Oliver Chloe Henry Lucy Ethan Hannah Logan Megan Dylan Abigail Connor Ellie Mason Lauren Austin Sophie Caleb Rachel Jacob Molly Hunter Rebecca Wyatt Holly Luke Natalie Cole'.split(' '), LAST = 'Bennett Carter Hughes Parker Foster Coleman Reed Morgan Turner Hayes Brooks Collins Walsh Sanders Price Griffin Barnes Fletcher Palmer Dawson Ellis Harper Webb Lawson Pearson Hudson Mills Spencer Chapman Holt Gibson Porter Shaw Barrett Knight Lane'.split(' ');
let r = 7; const rnd = (n) => Math.floor((r = (r * 16807) % 2147483647) / 2147483647 * n);
function fresh() {
  const people = FIRST.map((f, i) => { const age = 1 + ((i * 7) % 80), paid = i % 6 === 2; return { id: 'u' + i, name: `${f} ${LAST[i]}`, email: `${f}.${LAST[i]}@example.com`.toLowerCase(), plan: paid ? 'paid' : 'free', plan_until: paid && i % 4 ? new Date(now + (20 + i * 9) * DAY).toISOString() : null, blocked: i === 11 || i === 25, is_admin: false, agreed_at: iso(age), created_at: iso(age), last_seen: iso(Math.min(age, rnd(30))), labs_done: rnd(4) ? rnd(ALL) : 0 }; });
  const role = (id, name, email, x) => ({ id, name, email, plan: 'free', plan_until: null, blocked: false, is_admin: false, agreed_at: iso(30), created_at: iso(30), last_seen: iso(0), labs_done: 0, ...x });
  return { people: [role('regular', 'Learner', 'new.user@example.com', { agreed_at: null, created_at: iso(0) }), role('tester', 'Test Learner', 'tester@example.com', { labs_done: ALL }), role('admin', 'Demo Admin', 'admin@example.com', { is_admin: true, labs_done: 14, created_at: iso(90) }), ...people],
    certs: [['01', 12], ['02', 3]].map(([no, d]) => ({ id: `SAMPLE-${no}`, user_id: 'tester', no, name: 'Test Learner', issued_at: iso(d), ...size(no) })) };
}
const size = (no) => { const m = MODS.find((x) => x.url.split('/m/')[1].startsWith(no)); return { labs: m.p.length, tasks: m.p.reduce((a, [, t]) => a + t, 0) }; };
const read = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, write = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* storage is off */ } };
const D = read(KEY) ?? fresh(), save = () => write(KEY, D); export let as = read('ss-demo-as');
export const become = (w) => { as = w; write('ss-demo-as', w); }; export const reset = () => { try { sessionStorage.removeItem(KEY); } catch { /* storage is off */ } };
const me = () => D.people.find((p) => p.id === as), ok = (data = null) => ({ data, error: null }), no = (message) => ({ data: null, error: { message } });
const rpcs = {
  is_admin: () => ok(!!me()?.is_admin), accept_terms: ({ display_name }) => { const p = me(); p.name = display_name.trim() || p.name; p.agreed_at = new Date().toISOString(); return ok(); }, delete_me: () => { D.people = D.people.filter((p) => p.id !== as); return ok(); },
  admin_stats: () => { const P = D.people, w = now - 7 * DAY; return ok({ users: P.length, new_week: P.filter((p) => Date.parse(p.created_at) > w).length, active_week: P.filter((p) => Date.parse(p.last_seen) > w).length, paid: P.filter((p) => p.plan === 'paid').length }); },
  admin_users: ({ q, show, page }) => { const L = D.people.filter((p) => (p.name + ' ' + p.email).toLowerCase().includes(q.toLowerCase()) && (show === 'all' || (show === 'blocked' ? p.blocked : p.plan === show))).sort((a, b) => b.created_at.localeCompare(a.created_at)); return ok(L.slice(page * 25, page * 25 + 25).map((p) => ({ ...p, total: L.length }))); },
  admin_act: ({ target, act, until }) => { const p = D.people.find((x) => x.id === target); if (act === 'block') p.blocked = true; if (act === 'unblock') p.blocked = false; if (act === 'paid') Object.assign(p, { plan: 'paid', plan_until: until }); if (act === 'free') Object.assign(p, { plan: 'free', plan_until: null }); if (act === 'delete') D.people = D.people.filter((x) => x !== p); return ok(); },
  claim_cert: ({ module_no, print_name }) => { const t = print_name.trim().replace(/\s+/g, ' '); if (t.length < 2 || t.length > 60 || /[<>{}[\]\\/@#$%^*=|~`"0-9]/.test(t)) return no('name not valid'); const c = { id: `SAMPLE-${module_no}`, user_id: as, no: module_no, name: t, issued_at: new Date().toISOString(), ...size(module_no) }; D.certs.push(c); return ok(c); },
  verify_cert: ({ cert_id }) => ok((D.certs.find((c) => c.id === cert_id) ?? fresh().certs.find((c) => c.id === cert_id)) || null),
};
export const sb = {
  auth: { getSession: async () => ok({ session: me() ? { user: { id: as, email: me().email } } : null }), signOut: async () => { become(null); return ok(); }, mfa: { getAuthenticatorAssuranceLevel: async () => ok({ currentLevel: 'aal2' }) } },
  rpc: async (f, a) => { const x = rpcs[f](a ?? {}); save(); return structuredClone(x); },
  from: (t) => ({ select: () => t === 'certificates' ? Promise.resolve(ok(structuredClone(D.certs.filter((c) => c.user_id === as)))) : { eq: () => ({ maybeSingle: async () => ok(structuredClone(me())) }) }, update: (v) => ({ eq: async () => { Object.assign(me(), v); save(); return ok(); } }) }),
};
export const ready = true, sync = async () => ({ ok: true }), forget = () => {}, local = { import: () => {}, get data() { return progress(as === 'tester' ? ALL : me()?.labs_done ?? 0); } };
