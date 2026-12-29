// Start of every account page: decides what to show from the login state.
import { get, post, signedIn } from './api.js'; import { h, show, go, narrow, note, say, work, field, button, words, wanted, keepNext, to } from './ui.js'; import { enter, agreeBox } from './enter.js'; import { settings, download } from './settings.js'; import { admin } from './admin.js';
import { sync, local, forget } from './sync.js'; import { setup, section, verify } from './certs.js'; import { kit, top, calendar, file, commands } from './profile.js'; import { web } from './web.js'; import { open } from './tracks.js';
const page = document.body.dataset.page; setup({ h, show, say, note, work, words }); kit({ h }); try { localStorage.removeItem('ss-auth'); } catch { /* storage is off */ }
function counts(mods, d) { return mods.map((m) => { const id = m.id; let sum = 0, full = 0; for (const [l, n] of m.p) { const r = d.labs?.[`${id}/${l}`] ?? {}, part = r.solved ? 1 : Math.min(1, Object.keys(r.done ?? {}).length / n); sum += Math.floor((r.read ? 20 : 0) + part * 60 + (r.quiz ? 20 : 0)); if (r.read && part === 1 && r.quiz) full++; } return { ...m, pct: Math.floor(sum / m.p.length), full, of: m.p.length }; }); }
// The whole plan, and the open modules of all tracks with their progress.
const plan = () => fetch('/assets/modules.json').then((r) => r.json()).catch(() => null), modules = () => plan().then((j) => counts(open(j), local.data)).catch(() => []);
async function out() { const r = await sync().catch(() => ({})); await post('logout'); if (r.ok) forget(); go(to('/login/')); }

// Without an account: the same profile, from the progress in this browser.
async function guest() {
  const [mods, cmds, s, all] = await Promise.all([modules(), commands(), get('setup'), plan()]), n = note(), d = local.data;
  show(top({ title: 'Your profile', name: 'Guest', sub: ['You are not logged in. Everything here comes from this browser.'], d, mods, cmds, buttons: s.open ? [h('a.btn', { href: to('/signup/') }, 'Join free'), h('a.btn', { href: to('/login/') }, 'Log in')] : null }), n, web(h, d, mods, all), await section(mods, '', false, true, all), calendar(d), file(n, say));
}
// Somebody whose email is proven but who has no name or has not accepted the terms yet, for example after Google or GitHub.
function finish(me) {
  const n = note(), name = h('input', { id: 'name', value: me.name === 'Learner' ? '' : me.name, maxLength: 40, required: true, autocomplete: 'name' }), [, agree] = agreeBox(), b = h('button.btn.pri', { type: 'submit' }, 'Finish');
  narrow(h('h1', {}, 'One last step'), h('p.sub', {}, 'Tell us what to call you.'), n, h('form', { onsubmit: (e) => { e.preventDefault(); work(b, async () => { const d = await post('agree', { agree: true, name: name.value }); d.error ? say(n, words(d)) : go(wanted() || to('/account/')); }); } }, field('Name', name), agree, b), h('p.alt', {}, h('button.link', { type: 'button', onclick: out }, 'Log out')));
}
// What a member of staff can open, or the one step that is still missing.
function staff(me) {
  if (!me.may.includes('users.see')) return null; const T = [['users', 'Users', 'Search accounts, block, give paid access, delete.'], ['roles', 'Roles', 'What each role may do.'], ['log.see', 'Log', 'Every change made by staff.']];
  const start = () => { location.hash = '#settings'; setTimeout(() => { const b = document.getElementById('two-on'); b?.scrollIntoView({ block: 'center' }); b?.click(); }, 60); };
  return h('section.staff', { ariaLabel: `${me.role_name} tools` }, h('div', {}, h('h2', {}, `${me.role_name} tools`), h('p.sub', {}, me.two_step ? 'Manage the people on Shell School.' : 'These are locked. Turn on two-step login to open them. It takes about a minute and needs an authenticator app on your phone.')),
    me.two_step ? null : button('Turn on two-step login', start, '.pri'),
    h('div.staff-t', {}, T.filter(([k]) => k !== 'log.see' || me.may.includes(k)).map(([k, t, d]) => { const x = [h('b', {}, t), h('small', {}, d)]; return me.two_step ? h('a', { href: to('/admin/') + '#' + k.split('.')[0] }, ...x) : h('span', {}, ...x); })));
}
async function account(me, flash) {
  if (!me.agreed) return finish(me);
  if (me.blocked) { const n = note(); return narrow(h('h1', {}, 'This account is paused'), h('p.sub', {}, me.blocked_why ? `The reason: ${me.blocked_why}` : 'You cannot open labs or save progress with it.'), h('p.sub', {}, 'If you think this is a mistake, write to hello@shellschool.net.'), n, h('div.row', {}, button('Download my data', () => download(n)), h('button.btn', { onclick: out }, 'Log out'))); }
  const s = await sync().catch(() => ({ ok: false })), [mods, cmds, all] = await Promise.all([modules(), commands(), plan()]), certs = await section(mods, me.name, s.ok, false, all).catch(() => null), n = note(), body = h('div');
  const again = async (t) => { const m = await get('me'); if (m.step !== 'in') return go(to('/login/')); account(m.me, t); };
  const tabs = h('nav.tabs.big', { ariaLabel: 'Profile' }, [['', 'Progress'], ['settings', 'Settings']].map(([k, t]) => { const a = h('a', { href: '#' + k }, t); a.dataset.k = k; return a; }));
  const draw = () => { const set = location.hash === '#settings'; for (const a of tabs.children) a.dataset.k === (set ? 'settings' : '') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); body.replaceChildren(...(set ? [settings(me, n, again)] : [web(h, local.data, mods, all), certs, calendar(local.data)].filter(Boolean))); };
  show(top({ title: [`Hi, ${me.name} `, ((k) => h(`span.ptag.big.${k}`, { title: k === 'root' ? 'Root plan: everything is unlocked' : 'Guest plan: Foundations and the first two modules of every track' }, h('span.s', {}, k === 'root' ? '#' : '>'), k === 'root' ? 'Root' : 'Guest'))((me.plan === 'paid' && (!me.plan_until || new Date(me.plan_until) > new Date())) || me.role !== 'learner' ? 'root' : 'guest')], name: me.name, avatar: me.avatar, role: me.role === 'learner' ? 'Learner' : me.role_name, sub: [me.email, h('span.dim', { className: s.ok ? 'dim ok' : 'dim no' }, s.ok ? 'Saved to your account' : 'Not saved yet. Reload to try again.')], d: local.data, mods, cmds, buttons: [me.two_step && me.may.includes('users.see') && h('a.btn', { href: to('/admin/') }, 'Manage users'), button('Log out', out)] }), n, staff(me), tabs, body);
  onhashchange = () => { say(n, ''); draw(); }; draw(); if (flash) { say(n, flash, true); n.scrollIntoView({ block: 'center' }); }
}
(async () => {
  if (page === 'demo') return; if (page === 'verify') return verify(); if (page === 'login' || page === 'signup') return enter(page);
  if (!signedIn()) return page === 'account' ? guest() : go(to('/login/') + '?next=' + encodeURIComponent(location.pathname + location.hash));
  const d = await get('me'); if (d.step === 'second' || d.step === 'newpass') return go(keepNext('/login/')); if (d.error === 'closed') return guest(); if (d.error) throw d; if (d.step !== 'in') return page === 'account' ? guest() : go(to('/login/') + '?next=' + encodeURIComponent(location.pathname));
  return page === 'admin' && d.me.agreed ? admin(d.me) : account(d.me);
})().catch((e) => { if (!e?.error) console.error(e); narrow(h('h1', {}, 'This page could not open'), h('p.sub', {}, words(e?.error ? e : {})), h('button.btn.pri', { onclick: () => location.reload() }, 'Try again')); });
