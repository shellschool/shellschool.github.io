// Joins two copies of someone's progress. `base` is the copy both sides last agreed on, so a lab that was
// reset on one device stays reset, and work done on two devices is kept from both.
const obj = (x) => x && typeof x === 'object' && !Array.isArray(x);
export const same = (a, b) => { if (a === b) return true; if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i])); if (!obj(a) || !obj(b)) return false; const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((x) => Object.hasOwn(b, x) && same(a[x], b[x])); };
export function merge(base, a, b) {
  if (same(a, b)) return a;
  if (obj(a) && obj(b)) { const out = {}, B = obj(base) ? base : {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (k === '__proto__') continue; const inA = Object.hasOwn(a, k), inB = Object.hasOwn(b, k), was = Object.hasOwn(B, k);
      if (inA && inB) out[k] = merge(B[k], a[k], b[k]); else { const v = inA ? a[k] : b[k]; if (!was || !same(B[k], v)) out[k] = v; } } return out; }
  if (base !== undefined) { if (same(a, base)) return b; if (same(b, base)) return a; }
  if (Array.isArray(a) && Array.isArray(b)) return (b[0] ?? 0) > (a[0] ?? 0) ? b : a;
  if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
  return a || b;
}
