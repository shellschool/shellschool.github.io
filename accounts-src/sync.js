// Keeps the progress of this browser and the progress in the account the same.
import { get, post, signedIn } from './api.js'; import { merge, same } from './merge.js';
export const PROGRESS = 'ss-foundations-v1'; const OWNER = 'ss-owner', BASE = 'ss-sync-base';
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }; const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
export const forget = () => { for (const k of [PROGRESS, OWNER, BASE]) write(k, null); };
const empty = () => ({ v: 1, labs: {}, eggs: {}, cmds: {}, started: Date.now(), days: {} });
// The progress saved in this browser, for pages that are not a lab.
export const local = { get data() { return read(PROGRESS) ?? empty(); }, import(t) { write(PROGRESS, JSON.parse(t)); }, on: () => () => {} };
let busy = null; export const sync = (store = local) => busy ??= run(store).finally(() => { busy = null; });
async function run(store) {
  let got = await get('progress'); if (got.error) return { ok: false, why: got.error }; const me = got.me;
  // Another device may save in the same moment. Then the server sends its newer copy back, and both are joined again.
  for (let i = 0; i < 5; i++) {
    const cloud = got.data, owner = read(OWNER), mine = structuredClone(store.data);
    // Progress that belongs to another account on a shared computer is never mixed in.
    const next = owner && owner !== me ? cloud ?? empty() : cloud ? merge(owner === me ? read(BASE) ?? undefined : undefined, mine, cloud) : mine;
    if (!same(next, mine)) store.import(JSON.stringify(next)); write(OWNER, me);
    if (cloud && same(next, cloud)) { write(BASE, next); return { ok: true, at: got.at }; }
    const put = await post('progress', { data: next, base: got.at }); if (!put.error) { write(BASE, next); return { ok: true, at: put.at }; } if (put.error !== 'newer') return { ok: false, why: put.error }; got = { ...put, me };
  }
  return { ok: false, why: 'busy' };
}
// Used by the labs: save soon after each change, and when the page is hidden.
export async function start(store, tell = () => {}) {
  if (!signedIn()) return; let t = 0, last = 0; const now = async () => { clearTimeout(t); last = Date.now(); tell(await sync(store).catch(() => ({ ok: false, why: 'down' }))); }, soon = () => { clearTimeout(t); t = setTimeout(now, 15e3); };
  await now(); store.on(soon); addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' ? t : Date.now() - last > 3e5) now(); }); addEventListener('online', soon);
}
