// Draws a module certificate on a canvas. The curves on the coloured side come from the certificate ID, so no two certificates share a pattern.
import qrcode from 'qrcode-generator'; import { art } from './tracks.js';
export const W = 2000, H = 1414;
const INK = { dark: { bg: '#0A0E0C', ink: '#F3F6F5', mut: '#9DB0A9', line: '#26312C', go: '#34E27A', blue: '#4FC3F7' }, light: { bg: '#FFFFFF', ink: '#0A0E0C', mut: '#54625F', line: '#D8E1DE', go: '#0C7D42', blue: '#0B78A8' } };
const seedOf = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; };
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const SG = "'Space Grotesk',sans-serif", IN = "'Inter',sans-serif", MO = "'JetBrains Mono',monospace";
export const longDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// c: { name, no, module, color, labs, tasks, skills, date, id, url }
export async function drawCert(canvas, c, theme = 'dark') {
  await Promise.all([`700 90px ${SG}`, `600 40px ${IN}`, `400 30px ${IN}`, `700 30px ${MO}`, `400 30px ${MO}`].map((f) => document.fonts.load(f, c.name))).catch(() => {});
  const badge = await load(art(c.no)), T = INK[theme], g = canvas.getContext('2d'), L = 130, X = 1330; canvas.width = W; canvas.height = H;
  const say = (t, x, y, font, fill) => { g.font = font; g.fillStyle = fill; g.fillText(t, x, y); return g.measureText(t).width; };
  g.fillStyle = T.bg; g.fillRect(0, 0, W, H);
  // coloured side with the one-of-a-kind pattern
  g.save(); g.beginPath(); g.rect(X, 0, W - X, H); g.clip(); g.fillStyle = c.color; g.fillRect(X, 0, W - X, H);
  const r = seedOf(c.id), cx = X + (W - X) / 2, cy = 560, k1 = 5 + Math.floor(r() * 7), k2 = 2 + Math.floor(r() * 5), a1 = .07 + r() * .08, a2 = .05 + r() * .08, turn = r() * 6.28, tw = .3 + r() * .7;
  g.strokeStyle = '#0A0E0C'; g.globalAlpha = .3; g.lineWidth = 1.7;
  for (let i = 0; i < 46; i++) { const R = 330 + i * 19, ph = turn + i * tw * .11; g.beginPath(); for (let j = 0; j <= 360; j++) { const t = j / 360 * Math.PI * 2, q = R * (1 + a1 * Math.sin(k1 * t + ph) + a2 * Math.sin(k2 * t - ph * 1.7)); const x = cx + q * Math.cos(t), y = cy + q * Math.sin(t); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore();
  const bw = 630; g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 50; g.shadowOffsetY = 18; g.drawImage(badge, cx - bw / 2, cy - bw * .47, bw, bw * .925); g.restore();
  // who
  let x = L + say('>_', L, 176, `700 50px ${MO}`, T.blue) + 20; x += say('Shell', x, 176, `700 50px ${SG}`, T.ink); say('School', x, 176, `700 50px ${SG}`, T.go);
  x = L + say('$ ', L, 440, `700 38px ${MO}`, T.go); say('whoami', x, 440, `400 38px ${MO}`, T.mut);
  let size = 148; const full1 = c.name.trim(), words = full1.split(/\s+/), room = X - L - 90; let rows = [full1]; const wide = (t) => { g.font = `700 ${size}px ${SG}`; return g.measureText(t).width; };
  while (wide(full1) > room && size > 100) size -= 2; // one line if it still reads large, else two even lines
  if (wide(full1) > room && words.length > 1) { size = 118; let best = 1, low = 1e9; for (let i = 1; i < words.length; i++) { const w = Math.max(wide(words.slice(0, i).join(' ')), wide(words.slice(i).join(' '))); if (w < low) { low = w; best = i; } } rows = [words.slice(0, best).join(' '), words.slice(best).join(' ')]; }
  while (Math.max(...rows.map(wide)) > X - L - 90 && size > 44) size -= 2;
  let y = 440 + 34 + size * .82; g.letterSpacing = '-2px'; for (const t of rows) { say(t, L, y, `700 ${size}px ${SG}`, T.ink); y += size * 1.04; } g.letterSpacing = '0px'; y += 34 - size * 1.04 + 56;
  say('finished every lab in', L, y, `400 40px ${IN}`, T.mut); y += 88; let ms = 72; g.font = `700 ${ms}px ${SG}`; while (g.measureText(c.module).width > X - L - 90) g.font = `700 ${--ms}px ${SG}`; say(c.module, L, y, `700 ${ms}px ${SG}`, theme === 'dark' ? c.color : T.ink);
  y += 66; g.font = `400 34px ${IN}`; for (const t of wrap(g, c.skills, X - L - 110)) { say(t, L, y, `400 34px ${IN}`, T.mut); y += 48; }
  // facts
  const F = [['Labs', String(c.labs)], ['Hands-on tasks', String(c.tasks)], ['Issued', longDate(c.date)]], fy = 1130; g.fillStyle = T.line; g.fillRect(L, fy - 74, X - L - 90, 2); x = L; for (const [k, v] of F) { const a = say(v, x, fy, `700 44px ${SG}`, T.ink), b = say(k, x, fy + 46, `400 27px ${IN}`, T.mut); x += Math.max(a, b) + 86; }
  say(c.id, L, 1290, `700 32px ${MO}`, T.ink); say('A record of completed practice labs. Scan the code to check it.', L, 1332, `400 25px ${IN}`, T.mut);
  // code to check it
  const q = qrcode(0, 'M'); q.addData(c.url); q.make(); const n = q.getModuleCount(), s = Math.floor(230 / (n + 6)), full = s * (n + 6), qx = Math.round(cx - full / 2), qy = H - 96 - full; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(qx, qy, full, full, 18); g.fill(); g.fillStyle = '#0A0E0C'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) g.fillRect(qx + (j + 3) * s, qy + (i + 3) * s, s, s);
  if (c.sample) { g.save(); g.translate(690, 760); g.rotate(-.42); g.textAlign = 'center'; g.globalAlpha = .2; say('SAMPLE', 0, 90, `700 330px ${SG}`, T.mut); g.restore(); }
  return canvas;
}
function wrap(g, t, w) { const o = []; let l = ''; for (const k of t.split(' ')) { if (l && g.measureText(l + ' ' + k).width > w) { o.push(l); l = k; } else l = l ? l + ' ' + k : k; } o.push(l); return o.slice(0, 3); }

// One A4 page holding the picture, made by hand so no PDF library is needed.
export function toPdf(canvas) {
  const jpg = Uint8Array.from(atob(canvas.toDataURL('image/jpeg', .95).split(',')[1]), (k) => k.charCodeAt(0)), enc = new TextEncoder(), parts = [], at = []; let len = 0; const put = (b) => { const u = typeof b === 'string' ? enc.encode(b) : b; parts.push(u); len += u.length; }, obj = (i, ...b) => { at[i] = len; put(`${i} 0 obj\n`); b.forEach(put); put('\nendobj\n'); };
  put('%PDF-1.4\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, '<</Type/Pages/Kids[3 0 R]/Count 1>>'); obj(3, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>');
  obj(4, `<</Type/XObject/Subtype/Image/Width ${canvas.width}/Height ${canvas.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n`, jpg, '\nendstream'); const s = 'q 841.89 0 0 595.28 0 0 cm /I Do Q'; obj(5, `<</Length ${s.length}>>stream\n${s}\nendstream`);
  const x = len; put(`xref\n0 6\n0000000000 65535 f \n${[1, 2, 3, 4, 5].map((i) => String(at[i]).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`); return new Blob(parts, { type: 'application/pdf' });
}
