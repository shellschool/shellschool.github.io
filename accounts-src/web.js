// The skill web on the profile. The whole web is the complete plan of Shell School (assets/modules.json), so new modules never change its shape:
// a dashed line shows how much of a domain is open today, and every finished lab spins thread towards it in the colour of the domain.
// f = modules of Foundations by number, t = whole tracks. An open module of a track stands beside those of Foundations, the rest of its track is "Coming". build.mjs stops when a track or a module of Foundations has no domain.
export const DOMAINS = [
  { n: 'Systems', title: 'Systems', c: '#34E27A', f: ['01', '02', '03', '04'], t: ['privesc'], s: 'Linux and Windows from the inside, up to full control of a computer.' },
  { n: 'Networks', title: 'Networks', c: '#2ED3B7', f: ['08', '09', '10', '11', '12', '13'], t: ['network', 'wireless'], s: 'How data travels, by cable and by radio, and how to test the way.' },
  { n: 'Web', title: 'Web and APIs', c: '#4FC3F7', f: ['14', '15', '16', '17', '18', '22'], t: ['web', 'api'], s: 'What happens between a browser, a website and its database.' },
  { n: 'Cloud', title: 'Cloud and containers', c: '#6FA8FF', f: ['07'], t: ['cloud', 'k8s'], s: 'Computers that somebody else owns, and the software that runs on them.' },
  { n: 'AI', title: 'Artificial intelligence', c: '#9D9BFF', f: [], t: ['llm'], s: 'Language models and agents: how they are tricked, and how to protect them.' },
  { n: 'Apps', title: 'Mobile and desktop apps', c: '#C792FF', f: [], t: ['android', 'ios', 'thickclient', 'thinclient'], s: 'The programs on phones, desktops and shared screens.' },
  { n: 'Hardware', title: 'Hardware', c: '#EE8BEF', f: [], t: ['iot', 'firmware', 'field'], s: 'Devices, chips and server rooms: security that you can touch.' },
  { n: 'Binary', title: 'Binaries and malware', c: '#FF8FB8', f: [], t: ['re', 'binexp', 'malware'], s: 'Reading programs without their source code, the harmless and the harmful.' },
  { n: 'Attack', title: 'Attack', c: '#FF6B63', f: ['25'], t: ['redteam', 'cves'], s: 'How testers find weaknesses, with permission and in a fixed order.' },
  { n: 'Identity', title: 'Identity and cryptography', c: '#FF9A4D', f: ['20', '21', '28'], t: ['ad'], s: 'Keeping secrets, and proving who somebody is.' },
  { n: 'Intel', title: 'Intelligence', c: '#FFC53D', f: [], t: ['osint', 'threatintel', 'darknet'], s: 'Finding facts in public places, and knowing who attacks and why.' },
  { n: 'Defence', title: 'Defence and risk', c: '#E6E04A', f: ['19', '23', '24', '29', '30', '31'], t: ['detection', 'dfir'], s: 'Planning for attacks, noticing them and answering them.' },
  { n: 'Tools', title: 'Tools and code', c: '#A6E84A', f: ['05', '06', '26', '27', '32'], t: ['tools'], s: 'The programs of the trade, and scripts that do the slow work for you.' },
];
import { art } from './tracks.js';
const RINGS = 10, R0 = 26, R1 = 234, NS = 'http://www.w3.org/2000/svg', no = (m) => (m.url ?? '').split('/m/')[1]?.slice(0, 2);
const f = (x) => Math.round(x * 10) / 10, rad = (k) => R0 + (R1 - R0) * k / RINGS, far = (part) => RINGS * Math.sqrt(part), sum = (L, g) => L.reduce((a, x) => a + g(x), 0), num = (x) => x.toLocaleString('en-US'), at = (i, r) => { const a = (i / DOMAINS.length) * 2 * Math.PI - Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r]; };
const s = (t, a, ...k) => { const e = document.createElementNS(NS, t); for (const x in a) e.setAttribute(x, a[x]); e.append(...k); return e; };
// a thread hangs a little towards the middle. Each domain owns the half on its own side: from its spoke (P) to the lowest point (M)
function half(i, dir, r) { const P = at(i, r), Q = at((i + dir + DOMAINS.length) % DOMAINS.length, r), C = [(P[0] + Q[0]) / 2 * .8, (P[1] + Q[1]) / 2 * .8]; return { P, H: [(P[0] + C[0]) / 2, (P[1] + C[1]) / 2], M: [(P[0] + 2 * C[0] + Q[0]) / 4, (P[1] + 2 * C[1] + Q[1]) / 4] }; }
const pt = (p) => `${f(p[0])} ${f(p[1])}`, thread = (i, r) => { const a = half(i, -1, r), b = half(i, 1, r); return `M${pt(a.M)}Q${pt(a.H)} ${pt(a.P)}Q${pt(b.H)} ${pt(b.M)}`; };

// a spider made of a terminal window
const spider = () => s('g', { class: 'spider' }, s('g', { transform: 'scale(.7)' },
  ...['sp-o', 'sp-l'].map((c) => s('g', { class: c }, ...[-1, 1].flatMap((d) => [[-9, -20, -17, -26, -7], [-4, -23, -8, -30, 6], [2, -23, 4, -29, 16], [8, -18, 14, -22, 24]].map(([y, x1, y1, x2, y2], n) => s('path', { class: `leg g${(n + (d > 0 ? 1 : 0)) % 2}`, d: `M${d * 11} ${y}L${-d * x1} ${y1}L${-d * x2} ${y2}` }))))),
  s('rect', { class: 'sp-o', x: -15, y: -14, width: 30, height: 27, rx: 9 }), s('rect', { class: 'sp-s', x: -15, y: -14, width: 30, height: 27, rx: 9 }), s('path', { class: 'sp-e', d: 'M-8 -5L-3 -0.5L-8 4M1 4.5H8' })));

// d = the saved progress, mods = the open modules of all tracks with their progress, plan = assets/modules.json
export function web(h, d, mods, plan) {
  if (!mods.length || !plan) return null; const F = plan['shellschool-foundations'].modules, labs = (m) => m.labs ?? m.p?.length ?? 0;
  const D = DOMAINS.map((x) => {
    const L = [...x.f.map((k) => mods.find((m) => m.no === k)).filter(Boolean), ...x.t.flatMap((k) => mods.filter((m) => m.track === k))], T = x.t.map((k) => ({ k, ...plan['shellschool-' + k] })).filter((t) => t.modules), open = sum(L, (m) => m.of), done = sum(L, (m) => m.full);
    const all = sum(F.filter((m) => x.f.includes(no(m))), labs) + sum(T, (t) => sum(t.modules, labs)), v = sum(L, (m) => m.pct * m.of / 100);
    // the area of the thread, not its length, is the finished part of the plan
    return { ...x, L, T, open, done, all, far: v ? Math.max(.8, far(v / all)) : 0, edge: open ? far(open / all) : 0 }; });
  const last = String(d.last ?? '').split('/')[0], best = D.reduce((a, x) => x.done > a.done ? x : a, D[0]); let cur = D.findIndex((x) => x.L.some((m) => m.id === last)); if (cur < 0) cur = D.indexOf(best);
  const svg = s('svg', { viewBox: '-300 -300 600 600', 'aria-hidden': 'true' }), base = s('g', { class: 'w0' }), sp = spider(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // the web that is still to be spun
  D.forEach((x, i) => { base.append(s('path', { class: 'spoke', d: `M0 0L${pt(at(i, R1 + 14))}` })); for (let k = 1; k <= RINGS; k++) base.append(s('path', { class: k === RINGS ? 'edge' : '', d: thread(i, rad(k)) })); });
  const sides = D.map((x, i) => { const g = s('g', { class: 'side' }), wedge = (r) => { const a = half(i, -1, r), b = half(i, 1, r); return `M0 0L${pt(a.M)}Q${pt(a.H)} ${pt(a.P)}Q${pt(b.H)} ${pt(b.M)}Z`; }; g.style.setProperty('--c', x.c);
    if (x.edge) g.append(s('path', { class: 'open', d: thread(i, rad(x.edge)) }));
    if (x.far) { g.append(s('path', { class: 'fill', d: wedge(rad(x.far)) }), s('path', { class: 'spun', d: `M0 0L${pt(at(i, rad(x.far)))}` })); for (let k = 0; k < x.far - .25; k++) { const p = s('path', { class: 'spun', d: thread(i, rad(k)) }); p.style.setProperty('--n', k); g.append(p); } const p = s('path', { class: 'spun', d: thread(i, rad(x.far)) }); p.style.setProperty('--n', Math.ceil(x.far)); g.append(p); }
    g.append(s('path', { class: 'hit', d: wedge(R1 + 20) })); g.addEventListener('click', () => pick(i)); return g; });
  svg.append(base, ...sides, s('circle', { class: 'hub', r: 5 }), sp);
  const tabs = D.map((x, i) => { const [a, b] = at(i, 270), t = h('button.dom', { type: 'button', ariaPressed: 'false', onclick: () => pick(i) }, h('b', {}, x.n), h('span', {}, x.open ? num(x.done) : 'Soon')); t.setAttribute('aria-label', `${x.title}: ${x.open ? `${x.done} of ${x.open} open labs complete` : 'opens later'}`); t.style.left = f(50 + a / 6) + '%'; t.style.top = f(50 + b / 6) + '%'; t.style.setProperty('--c', x.c); return t; });
  const side = h('div.dom-i', { ariaLive: 'polite' }); let pos = null;
  function walk(i) { const p = at(i, rad(Math.max(D[i].far, 1.6))), T = (q) => `translate(${f(q[0])}px, ${f(q[1])}px)`; sp.style.transform = T(p); if (pos && !calm && sp.animate) { sp.classList.add('go'); const a = sp.animate([{ transform: T(pos) }, { transform: T([0, 0]), offset: .5 }, { transform: T(p) }], { duration: 620, easing: 'ease-in-out' }); a.onfinish = a.oncancel = () => sp.classList.remove('go'); } pos = p; }
  function pick(i) {
    if (pos && i === cur) return; cur = i; const x = D[i], nx = x.L.find((m) => m.pct && m.full < m.of) ?? x.L.find((m) => m.full < m.of); tabs.forEach((t, k) => { t.ariaPressed = String(k === i); }); sides.forEach((g, k) => g.classList.toggle('on', k === i)); walk(i); side.style.setProperty('--c', x.c);
    side.replaceChildren(h('h3', {}, x.title), h('p.sub', {}, x.s), x.open ? h('p.dom-n', {}, h('b', {}, x.done), ` of ${x.open} open labs complete. ${num(x.all)} in the full plan.`) : h('p.dom-n', {}, h('b', {}, num(x.all)), ' labs in the plan. None is open yet.'),
      h('ul', {}, x.L.map((m) => { const bar = h('i', {}); bar.style.width = m.pct + '%'; return h('li', {}, h('a', { href: m.url }, h('img', { src: art(m.no), width: 40, height: 40, alt: '' }), h('span', {}, h('b', {}, m.n), h('span.bar', {}, bar)), h('small', {}, `${m.full} of ${m.of}`))); }),
        x.T.map((t) => ({ ...t, n: x.L.filter((m) => m.track === t.k).length })).filter((t) => t.n < t.modules.length).map((t) => h('li.soon', {}, h('a', { href: `/tracks/${t.k}/` }, h('img', { src: `/assets/stickers/${t.k}.svg`, width: 40, height: 40, alt: '' }), h('span', {}, h('b', {}, t.name), h('small', {}, `${t.modules.length - t.n} ${t.n ? 'more ' : ''}${t.modules.length - t.n === 1 ? 'module' : 'modules'}`)), h('small', {}, 'Coming'))))),
      nx ? h('a.btn.pri', { href: nx.url }, `${nx.pct ? 'Continue' : 'Start'} ${nx.n}`) : x.open ? h('p.dom-ok', {}, 'You finished everything that is open here.') : h('a.btn', { href: `/tracks/${x.T[0].k}/` }, `See the plan for ${x.T[0].name}`));
  }
  const total = sum(Object.values(plan), (t) => t.modules?.length ?? 0), box = h('div.skill', {}, h('div.net', { role: 'group', ariaLabel: 'Domains' }, svg, ...tabs), side); pick(cur);
  if (!calm && 'IntersectionObserver' in globalThis) { box.classList.add('wait'); const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); box.classList.remove('wait'); box.classList.add('spin'); } }, { threshold: .25 }); io.observe(box); }
  return h('section', {}, h('div.top', {}, h('div', {}, h('h2', {}, 'Your skill web'), h('p.sub', {}, `The whole web is the full plan: ${num(total)} modules in ${D.length} domains. ${best.done ? 'Every lab you finish spins more of it.' : 'Finish a lab and your first thread appears.'}`)), h('p.key.wk', { ariaHidden: 'true' }, h('i.k1'), 'Your labs', h('i.k2'), 'Open today', h('i.k3'), 'Coming')), box);
}
