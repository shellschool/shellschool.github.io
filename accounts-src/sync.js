import { createClient } from '@supabase/supabase-js'; import { URL, KEY } from './config.js'; import { merge, same } from './merge.js';
export const ready = !!(URL && KEY);
export const sb = ready ? createClient(URL, KEY, { auth: { storageKey: 'ss-auth', flowType: 'pkce' } }) : null;
export const PROGRESS = 'ss-foundations-v1'; const OWNER = 'ss-owner', BASE = 'ss-sync-base';
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }; const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
export const forget = () => { for (const k of [PROGRESS, OWNER, BASE]) write(k, null); };
// The progress saved in this browser, for pages that are not a lab.
export const local = { get data() { return read(PROGRESS) ?? { v: 1, labs: {}, eggs: {}, cmds: {}, started: Date.now(), days: {} }; }, import(t) { write(PROGRESS, JSON.parse(t)); }, on: () => () => {} };
let busy = null;
export const sync = (store = local) => busy ??= run(store).finally(() => { busy = null; });
async function run(store) {
  const { data: { session } } = await sb.auth.getSession(); if (!session) return { ok: false, why: 'out' }; const me = session.user.id;
  const got = await sb.from('progress').select('data,updated_at').eq('user_id', me).maybeSingle(); if (got.error) return { ok: false, why: got.error.message };
  const cloud = got.data?.data ?? null, owner = read(OWNER), mine = structuredClone(store.data);
  // Progress that belongs to another account on a shared computer is never mixed in.
  const next = owner && owner !== me ? cloud ?? { v: 1, labs: {}, eggs: {}, cmds: {}, started: Date.now(), days: {} } : cloud ? merge(owner === me ? read(BASE) ?? undefined : undefined, mine, cloud) : mine;
  if (!same(next, mine)) store.import(JSON.stringify(next));
  let at = got.data?.updated_at; if (!cloud || !same(next, cloud)) { const put = await sb.from('progress').upsert({ user_id: me, data: next }); if (put.error) return { ok: false, why: put.error.message }; at = new Date().toISOString(); }
  write(OWNER, me); write(BASE, next); return { ok: true, at };
}
// Used by the labs: save soon after each change, and when the page is hidden.
export async function start(store) {
  if (!ready || !(await sync(store)).ok) return; let t = 0; const soon = () => { clearTimeout(t); t = setTimeout(() => sync(store), 5000); };
  store.on(soon); addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { clearTimeout(t); sync(store); } }); addEventListener('online', soon);
}
