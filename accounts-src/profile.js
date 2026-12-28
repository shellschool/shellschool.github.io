// The parts of the profile that come from the saved progress: the panel on top, the command matrix, the days and the progress file.
import { local, forget } from './sync.js';
const APP = '/tracks/foundations/', DAY = 864e5, key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const s1 = (n, one, many = one + 's') => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;
let h; export const kit = (k) => { h = k.h; };

// how many tasks were solved on each day, taken from the time stamp of every solved task
export function days(d) { const by = new Map(); for (const l of Object.values(d.labs ?? {})) for (const t of Object.values(l?.done ?? {})) if (typeof t === 'number' && t > 1.6e12) by.set(key(t), (by.get(key(t)) ?? 0) + 1); return by; }
export const commands = () => fetch('/assets/commands.json').then((r) => r.json()).catch(() => []);
export const next = (d, mods) => { const [m, l] = String(d.last ?? '').split('/'); return /^[\w-]+$/.test(m) && /^[\w-]+$/.test(l ?? '') ? `${APP}#/m/${m}/${l}` : mods.find((x) => x.full < x.of)?.url ?? APP; };

// a conference badge with the name on it, the same as beside the login form
const pass = (name, avatar = 'foundations', role = 'learner') => h('div.pass', { ariaHidden: 'true' }, h('i.strap'), h('div.card', {}, h('span.hole'), h('b.ev', {}, 'Shell', h('i', {}, 'School')), h('img.face', { src: `/assets/stickers/${/^[a-z0-9-]+$/.test(avatar) ? avatar : 'foundations'}.svg`, width: 320, height: 320, alt: '' }), h('strong', {}, name), h('span.rank', {}, h('i', {}, '#'), ` ${role}`)));
export function top({ title, name, avatar, role, sub, d, mods, cmds, buttons }) {
  const all = mods.reduce((a, m) => a + m.full, 0), of = mods.reduce((a, m) => a + m.of, 0), list = cmds.flatMap(([, L]) => L), used = list.filter(([c]) => d.cmds?.[c]).length, by = days(d), tasks = [...by.values()].reduce((a, x) => a + x, 0);
  const cv = h('canvas', { ariaHidden: 'true' }); queueMicrotask(() => globalThis.ssLines?.(cv)); addEventListener('load', () => globalThis.ssLines?.(cv), { once: true });
  const num = (v, t, s) => h('div', {}, h('dt', {}, t), h('dd', {}, v.toLocaleString('en-US')), h('small', {}, s));
  return h('section.me', { ariaLabel: 'Your profile' }, cv, pass(name, avatar, role?.toLowerCase()), h('div.me-t', {}, h('h1', {}, title), h('p.sub', {}, sub),
    h('dl', {}, num(all, 'Labs complete', `of ${of} open`), num(mods.filter((m) => m.full === m.of).length, 'Badges earned', `of ${mods.length} open`), num(tasks, 'Tasks solved', `on ${s1(by.size, 'day')}`), num(used, 'Commands used', list.length ? `of ${list.length}` : '')),
    h('div.row', {}, h('a.btn.pri', { href: next(d, mods) }, all || d.last ? 'Continue learning' : 'Start learning'), buttons)));
}
// every command of the Linux terminal as a tile that lights up when it has been used
export function matrix(d, cmds) {
  if (!cmds.length) return null; const lv = (n) => !n ? 0 : n < 3 ? 1 : n < 10 ? 2 : 3, list = cmds.flatMap(([, L]) => L), used = list.filter(([c]) => d.cmds?.[c]).length;
  return h('section', {}, h('div.top', {}, h('div', {}, h('h2', {}, 'Your command matrix'), h('p.sub', {}, `${used} of ${list.length} Linux commands used. A tile lights up when you run its command in a lab. Press one to read about it.`)), h('p.key', { ariaHidden: 'true' }, h('i.l0'), 'Not yet', h('i.l1'), 'Used', h('i.l2'), '3 times', h('i.l3'), '10 times')),
    h('div.mx', {}, cmds.map(([cat, L]) => h('div', {}, h('b', {}, cat, h('small', {}, `${L.filter(([c]) => d.cmds?.[c]).length} of ${L.length}`)), h('p', {}, L.map(([c, t]) => { const n = d.cmds?.[c] ?? 0; return h('a', { className: 'l' + lv(n), href: `${APP}#/commands/${encodeURIComponent(c)}`, title: `${t}. ${n ? `You used it ${s1(n, 'time')}.` : 'Not used yet.'}` }, c); }))))));
}
export function calendar(d) {
  const by = days(d), W = 26, now = new Date(); now.setHours(12, 0, 0, 0); const start = now.getTime() - ((now.getDay() + 6) % 7 + (W - 1) * 7) * DAY, cells = []; let run = 0, best = 0;
  if (by.size) { const T = [...by.keys()].map((k) => { const [y, m, x] = k.split('-').map(Number); return Date.UTC(y, m - 1, x) / DAY; }).sort((a, b) => a - b); T.forEach((t, i) => { run = i && t === T[i - 1] + 1 ? run + 1 : 1; best = Math.max(best, run); }); }
  for (let i = 0; i < W * 7; i++) { const t = start + i * DAY; if (t > now.getTime() + 1e6) break; const n = by.get(key(t)) ?? 0; cells.push(h('i', { className: 'l' + (!n ? 0 : n < 5 ? 1 : n < 15 ? 2 : 3), title: `${new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}: ${s1(n, 'task')}` })); }
  const most = Math.max(0, ...by.values());
  return h('section', {}, h('h2', {}, 'Days you learned'), h('p.sub', {}, by.size ? 'Each square is one day of the last half year. The brighter it is, the more tasks you solved.' : 'Solve your first task and today lights up here.'),
    h('div.cal', {}, h('div.sq', { role: 'img', ariaLabel: `You solved tasks on ${s1(by.size, 'day')}. The longest run is ${s1(best, 'day')}.` }, cells), h('dl', {}, [[s1(by.size, 'day'), 'with a solved task'], [s1(best, 'day'), 'in a row, your best run'], [s1(most, 'task'), 'on your best day']].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b))))));
}
// saving, loading and erasing the progress of this browser
export function file(note, say) {
  const pick = h('input', { type: 'file', accept: '.json,application/json', hidden: true, ariaLabel: 'Progress file', onchange: async () => { try { const d = JSON.parse(await pick.files[0].text()); if (!d || d.v !== 1 || typeof d.labs !== 'object' || !d.labs) throw 0; local.import(JSON.stringify({ eggs: {}, cmds: {}, days: {}, started: Date.now(), ...d })); location.reload(); } catch { say(note, 'That file is not a Shell School progress file.'); note.scrollIntoView({ block: 'center' }); } } });
  let sure = false; const wipe = h('button.btn.bad', { type: 'button', onclick: () => { if (!sure) { sure = true; wipe.textContent = 'Press again to erase everything'; return; } forget(); location.reload(); } }, 'Erase my progress');
  const save = () => { const u = URL.createObjectURL(new Blob([JSON.stringify(local.data, null, 1)], { type: 'application/json' })); h('a', { href: u, download: 'shellschool-foundations-progress.json' }).click(); setTimeout(() => URL.revokeObjectURL(u), 1000); };
  return h('section', {}, h('h2', {}, 'Your progress file'), h('p.sub', {}, 'Your progress is saved in this browser only. To move to another computer, save a file here and load it there.'), h('div.row', {}, h('button.btn', { type: 'button', onclick: save }, 'Save to a file'), h('button.btn', { type: 'button', onclick: () => pick.click() }, 'Load a file'), wipe, pick));
}

