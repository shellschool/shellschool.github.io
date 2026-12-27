// Certificates on the account page, and the public page that checks one.
import { sb } from './sync.js'; import { drawCert, toPdf, longDate } from './cert.js'; import { DEMO, to, certLink as link } from './place.js';
let kit; export const setup = (k) => { kit = k; }; // small helpers from app.js
const info = fetch('/assets/badges/modules.json').then((r) => r.json()).catch(() => ({}));
const full = (c, m) => ({ ...c, module: m.name, color: m.color, skills: m.skills, date: c.issued_at, url: DEMO ? location.origin + '/verify/' : link(c), sample: DEMO });
const file = (c, m, x) => `Shell School ${m.name} ${c.name}.${x}`.replace(/[^\p{L}\p{M}\p{N} ._-]/gu, '');
const give = (blob, name) => { const u = window.URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(() => window.URL.revokeObjectURL(u), 2000); };
export function linkedin(c, m) { const d = new Date(c.issued_at); return { profile: 'https://www.linkedin.com/profile/add?' + new URLSearchParams({ startTask: 'CERTIFICATION_NAME', name: m.name, organizationName: 'Shell School', issueYear: d.getFullYear(), issueMonth: d.getMonth() + 1, certUrl: link(c), certId: c.id }), post: 'https://www.linkedin.com/sharing/share-offsite/?' + new URLSearchParams({ url: link(c) }) }; }

function picture(c, m) {
  const { h } = kit, cv = h('canvas.cert', { role: 'img', ariaLabel: `Certificate: ${c.name} finished every lab in ${m.name}, ${longDate(c.issued_at)}` }); let th = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', turn = Promise.resolve(); const draw = () => (turn = turn.then(() => drawCert(cv, full(c, m), th)));
  const tabs = h('div.tabs', { role: 'group', ariaLabel: 'Certificate style' }, [['dark', 'Dark'], ['light', 'Light, for printing']].map(([k, t]) => h('button', { type: 'button', ariaPressed: String(k === th), onclick: (e) => { th = k; for (const b of tabs.children) b.ariaPressed = String(b === e.target); draw(); } }, t))); draw(); return { cv, tabs, ready: () => turn };
}
function open(c, m) {
  const { h, say, note, work } = kit, p = picture(c, m), li = linkedin(c, m), n = note(); const btn = (t, f) => { const b = h('button.btn', { type: 'button', onclick: () => work(b, async () => { await p.ready(); await f(); }) }, t); return b; };
  const d = h('dialog.big', { onclose: () => d.remove() }, h('div.top', {}, h('h2', {}, m.name), h('button.btn.sm', { type: 'button', onclick: () => d.close() }, 'Close')), p.cv, p.tabs, n,
    h('div.row', {}, ...['Add to LinkedIn profile', 'Post on LinkedIn'].map((t, i) => DEMO ? h('button.btn', { type: 'button', className: i ? 'btn' : 'btn pri', onclick: () => say(n, 'This is a sample, so it is not sent to LinkedIn. A real certificate opens LinkedIn here, filled in and ready.', true) }, t) : h('a', { className: i ? 'btn' : 'btn pri', href: i ? li.post : li.profile, target: '_blank', rel: 'noopener' }, t)), DEMO && h('a.btn', { href: link(c) }, 'See the check page'), btn('Download PDF', () => give(toPdf(p.cv), file(c, m, 'pdf'))), btn('Download picture', () => new Promise((ok) => p.cv.toBlob((b) => { give(b, file(c, m, 'png')); ok(); }, 'image/png'))), btn('Copy link', async () => { try { await navigator.clipboard.writeText(link(c)); say(n, 'Link copied. Anyone with it can check this certificate.', true); } catch { say(n, link(c), true); } })),
    h('p.hint', {}, 'Tip: for a post that stands out, download the picture and add it to the post yourself.'));
  document.body.append(d); d.showModal();
}
function claim(no, m, name, then) {
  const { h, say, note, work, plain } = kit, n = note(), i = h('input', { id: 'certname', value: /^learner$/i.test(name) ? '' : name, minLength: 2, maxLength: 60, required: true, autocomplete: 'name', placeholder: 'Your full name' }), b = h('button.btn.pri', { type: 'submit' }, 'Create certificate');
  const d = h('dialog', { onclose: () => d.remove() }, h('div.top', {}, h('h2', {}, 'Your name on the certificate'), h('button.btn.sm', { type: 'button', onclick: () => d.close() }, 'Close')), h('p.sub', {}, 'Write it the way you want an employer to read it. It cannot be changed afterwards, and anyone with the link can see it.'), n,
    h('form', { onsubmit: (e) => { e.preventDefault(); work(b, async () => { const { data, error } = await sb.rpc('claim_cert', { module_no: no, print_name: i.value }); if (error) return say(n, /name not valid/.test(error.message) ? 'Use 2 to 60 letters. Numbers and signs like @ or < are not allowed.' : /not finished/.test(error.message) ? 'Your saved progress does not show every lab yet. Reload this page, then try again.' : plain(error)); d.close(); then(data); }); } }, h('div.field', {}, h('label', { htmlFor: 'certname' }, 'Full name'), i), b));
  document.body.append(d); d.showModal(); i.select();
}
// mods: [{ n, url, full, of }] in module order, only open modules
export async function section(mods, name, saved) {
  const { h } = kit, all = await info, { data } = await sb.from('certificates').select('id,no,name,labs,tasks,issued_at'); const mine = new Map((data ?? []).map((c) => [c.no, c])), grid = h('div.badges');
  const cards = () => grid.replaceChildren(...mods.map((x) => { const id = x.url.split('/m/')[1], no = id.slice(0, 2), m = all[no]; if (!m) return ''; const c = mine.get(no), done = x.full === x.of; return h('div.badge', { className: c || done ? 'badge' : 'badge todo' }, h('img', { src: `/assets/badges/${no}.svg`, width: 160, height: 148, alt: '' }), h('b', {}, m.name), h('small', {}, c ? longDate(c.issued_at) : done ? 'All labs finished' : `${x.full} of ${x.of} labs`), c ? h('button.btn.sm', { type: 'button', ariaLabel: `Certificate for ${m.name}`, onclick: () => open(c, m) }, 'View certificate') : done ? h('button.btn.sm.pri', { type: 'button', disabled: !saved, ariaLabel: `Get the certificate for ${m.name}`, onclick: () => claim(no, m, name, (k) => { mine.set(no, k); cards(); open(k, m); }) }, 'Get certificate') : h('a.btn.sm', { href: x.url, ariaLabel: `Continue ${m.name}` }, x.full ? 'Continue' : 'Start')); }));
  cards(); return h('section', {}, h('h2', {}, 'Badges and certificates'), h('p.sub', {}, 'Finish every lab in a module to earn its badge, and a certificate with your name to share.'), grid);
}
export async function verify() {
  const { h, show, plain } = kit, id = (new URLSearchParams(location.search).get('id') ?? '').trim().toUpperCase();
  const box = h('input', { id: 'certid', value: id, required: true, maxLength: 20, autocomplete: 'off', spellcheck: false, placeholder: 'SS-XXXXXXXXXX' }), ask = h('form.inline', { onsubmit: (e) => { e.preventDefault(); location.assign(to('/verify/?id=' + encodeURIComponent(box.value.trim().toUpperCase()))); } }, h('label.sr', { htmlFor: 'certid' }, 'Certificate ID'), box, h('button.btn.pri', { type: 'submit' }, 'Check'));
  if (!id) return show(h('div.narrow', {}, h('h1', {}, 'Check a certificate'), h('p.sub', {}, 'Type the ID printed at the bottom left of the certificate.'), ask));
  const [{ data: c, error }, all] = await Promise.all([sb.rpc('verify_cert', { cert_id: id }), info]); if (error) throw error; const m = c && all[c.no];
  if (!m) return show(h('div.narrow', {}, h('h1', {}, 'We cannot confirm this certificate'), h('p.sub', {}, 'No certificate has the ID ', h('strong', {}, id), '. Check it for typing mistakes. If the certificate looks real but the ID is not here, do not trust it.'), ask));
  document.title = `${c.name}, ${m.name} | Shell School`; const p = picture(c, m);
  show(h('div.proof', {}, h('div', {}, h('p.yes', {}, DEMO ? 'Sample. A real one says: Confirmed by Shell School' : 'Confirmed by Shell School'), h('h1', {}, c.name), h('p.sub', {}, `finished all ${c.labs} labs in ${m.name} on ${longDate(c.issued_at)}.`)), h('img', { src: `/assets/badges/${c.no}.svg`, width: 160, height: 148, alt: '' })), p.cv, p.tabs,
    h('section', {}, h('h2', {}, 'What this shows'), h('p.sub', {}, `${m.skills} The learner worked through ${c.tasks} hands-on tasks on simulated computers and passed a quiz in every lab. It is a record of practice, not a supervised exam or an accredited qualification.`), h('div.row', {}, h('a.btn.pri', { href: '/foundations/' }, 'Try the labs, free'), h('a.btn', { href: '/certificate-policy.html' }, 'How certificates work'))));
}
