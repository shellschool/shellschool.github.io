// The demo: the real account pages on top of made-up data. /demo/?as=admin, tester or regular
import { as, become, reset } from './backend.js';
const ROLES = { admin: ['Admin', 'See everyone, search, give paid access, block or delete. All the people are made up.', '/demo/admin/', 'Open user management'], tester: ['Tester', 'Every open lab is finished. See the badges, make a certificate and check it.', '/demo/account/', 'Open the finished account'], regular: ['New user', 'Just signed up. See the first steps, an empty account and locked badges.', '/demo/account/', 'Open the new account'] };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, want = new URLSearchParams(location.search).get('as'), page = document.body.dataset.page;
const enter = (k) => { become(k); location.assign(ROLES[k][2]); };
if (ROLES[want]) { become(want); location.replace(ROLES[want][2]); }
else {
  const bar = el('div', 'demo-bar'), in_ = el('div', 'wrap'); in_.append(el('b', '', 'Demo'), el('span', '', 'Made-up people. Nothing here is saved.'));
  const pick = el('div', 'tabs'); pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'Look as'); for (const k in ROLES) { const b = el('button', '', ROLES[k][0]); b.type = 'button'; b.setAttribute('aria-pressed', String(k === as)); b.onclick = () => enter(k); pick.append(b); } const again = el('button', 'link', 'Start over'); again.type = 'button'; again.onclick = () => { reset(); location.reload(); }; in_.append(pick, again); bar.append(in_); document.querySelector('header').after(bar);
  if (page === 'demo') { const grid = el('div', 'roles'); for (const [k, [n, t, , go]] of Object.entries(ROLES)) { const c = el('div', 'role'), b = el('a', 'btn pri', go); b.href = '/demo/?as=' + k; c.append(el('h2', '', n), el('p', 'sub', t), b); grid.append(c); } const tip = el('p', 'hint', 'Open them in separate tabs to compare: each tab keeps its own account.'); document.getElementById('app').replaceChildren(el('h1', '', 'Look around as'), el('p', 'sub', 'These are the real account pages with sample data. No login needed.'), grid, tip); }
}
