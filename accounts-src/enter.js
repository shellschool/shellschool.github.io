// Log in, sign up, forgot password and the second step. Every screen says what happens next.
import { get, post } from './api.js'; import { h, show, go, note, say, work, field, secret, digits, newHint, words, wanted, keepNext, to } from './ui.js';
const NAMES = { google: 'Google', github: 'GitHub' }, Q = new URLSearchParams(location.search); let how = { open: false, logins: [] };
// The badge beside the form shows the name while it is typed.
const passName = document.getElementById('passName'), wear = (t) => { if (!passName) return; passName.textContent = t.trim().slice(0, 40) || 'Your name'; const c = document.getElementById('pass'); c.classList.remove('nod'); void c.offsetWidth; c.classList.add('nod'); };
export function agreeBox() { const c = h('input', { type: 'checkbox', required: true, id: 'agree' }); return [c, h('label.check', { htmlFor: 'agree' }, c, h('span', {}, 'I am 18 or older, and I agree to the ', h('a', { href: '/terms.html', target: '_blank' }, 'Terms'), ' and ', h('a', { href: '/privacy.html', target: '_blank' }, 'Privacy Policy'), '.'))]; }
const link = (t, f) => { const b = h('button.link', { type: 'button', onclick: () => work(b, f) }, t); return b; };
const done = (d) => go(d.me?.agreed === false ? keepNext('/account/') : wanted() || to('/account/'));
// Every answer that opens a session comes through here.
const step = (d, n) => { if (d.error) return say(n, words(d)); if (d.step === 'second') return second(); if (d.step === 'newpass') return newpass(d.email); return done(d); };
const form = (n, b, f, ...k) => h('form', { onsubmit: (e) => { e.preventDefault(); work(b, async () => { say(n, ''); await f(); }); } }, ...k, b), go1 = (t) => h('button.btn.pri', { type: 'submit' }, t);
function social(keepBox) { const L = how.logins.filter((x) => NAMES[x]); return L.length ? [h('div.social', { className: L.length === 1 ? 'social one' : 'social' }, L.map((x) => h('button.btn', { type: 'button', onclick: () => go(`/api/go/${x}?` + new URLSearchParams({ ...(wanted() ? { next: wanted() } : {}), ...(keepBox?.checked ? { keep: '1' } : {}) })) }, `Continue with ${NAMES[x]}`))), h('div.or', {}, h('span', {}, 'or with your email'))] : []; }

// The robot check of Cloudflare. It works in the background, and only shows a box to tick when it is not sure.
function robot() {
  const box = h('div.robot'); if (!how.turnstile) return { box, answer: async () => '' }; let id = null, token = '', bad = false; const wake = [];
  const tell = () => wake.splice(0).forEach((f) => f()), draw = () => { if (!box.isConnected) return; id = globalThis.turnstile.render(box, { sitekey: how.turnstile, appearance: 'interaction-only', theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', size: 'flexible', callback: (t) => { token = t; bad = false; tell(); }, 'error-callback': () => { bad = true; tell(); return true; }, 'expired-callback': () => { token = ''; } }); };
  if (globalThis.turnstile) queueMicrotask(draw); else { let s = document.getElementById('robot-js'); if (!s) { s = h('script', { id: 'robot-js', src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit' }); document.head.append(s); } s.addEventListener('load', draw); s.addEventListener('error', () => { bad = true; s.remove(); tell(); }); }
  // Waits for the answer. An answer counts once, so the next try gets a new one.
  return { box, async answer() { const end = Date.now() + 6e4; while (!token && !bad && Date.now() < end) await new Promise((ok) => { wake.push(ok); setTimeout(ok, 1000); }); const t = token; token = ''; if (id != null) globalThis.turnstile.reset(id); return t; } };
}

export function login(mail = '') {
  const n = note(), email = h('input', { id: 'email', type: 'email', autocomplete: 'username', required: true, value: mail, placeholder: 'you@example.com', maxLength: 254 }), pw = secret('password'), keep = h('input', { type: 'checkbox', id: 'keep' }), b = go1('Log in'); email.addEventListener('input', () => wear(email.value.split('@')[0]));
  show(h('h1', {}, 'Log in'), h('p.sub', {}, wanted().startsWith('/tracks/') ? 'Log in to open this lab. Foundations is free.' : 'Good to see you again.'), n, ...social(keep), form(n, b, async () => { const d = await post('login', { email: email.value, password: pw.i.value, keep: keep.checked }); if (d.step === 'code') return code({ kind: 'signup', email: email.value.trim(), password: pw.i.value, keep: keep.checked }); step(d, n); },
    field('Email', email), h('div.field', {}, h('div.lr', {}, h('label', { htmlFor: 'password' }, 'Password'), h('button.link', { type: 'button', onclick: () => forgot(email.value) }, 'Forgot password?')), pw.box), h('label.check', { htmlFor: 'keep' }, keep, h('span', {}, 'Keep me logged in for 30 days. Not on a shared computer.'))),
    h('p.alt', {}, 'New here? ', h('a', { href: keepNext('/signup/') }, 'Create an account')));
  const e = Q.get('error'); if (e) say(n, { cancelled: 'You cancelled the login. Try again, or use your email.', closed: words({ error: 'closed' }) }[e] ?? 'That login did not work. Please try again, or use your email.'); (mail ? pw.i : email).focus({ preventScroll: true });
}
export function signup() {
  const n = note(), name = h('input', { id: 'name', autocomplete: 'name', maxLength: 40, required: true, placeholder: 'Your name' }), email = h('input', { id: 'email', type: 'email', autocomplete: 'username', required: true, placeholder: 'you@example.com', maxLength: 254 }), pw = secret('password', true), [, agree] = agreeBox(), b = go1('Create account'), bot = robot(); name.addEventListener('input', () => wear(name.value));
  show(h('h1', {}, 'Create your account'), h('p.sub', {}, 'Free. All Foundations labs, your progress on every device, and certificates with your name.'), n, ...social(), form(n, b, async () => { const v = { email: email.value.trim(), name: name.value, password: pw.i.value, agree: true }, d = await post('signup', { ...v, human: await bot.answer() }); d.error ? say(n, words(d)) : code({ kind: 'signup', ...v }); },
    field('Name', name), field('Email', email), h('div.field', {}, h('label', { htmlFor: 'password' }, 'Password'), pw.box, newHint()), agree, bot.box), h('p.alt', {}, 'Already have an account? ', h('a', { href: keepNext('/login/') }, 'Log in')));
}
// One screen for every code we send. A new one can be asked for after a minute.
function code(o) {
  const signing = o.kind === 'signup', n = note(), c = digits('code', 8), b = go1({ signup: 'Confirm email', forgot: 'Continue' }[o.kind]); let left = 60, t = 0;
  const bot = signing ? null : robot(), again = link('', async () => { const d = await post(signing ? 'signup/again' : 'forgot', { email: o.email, ...(bot ? { human: await bot.answer() } : {}) }); if (d.error) return say(n, words(d)); say(n, 'A new code is on its way. The older one no longer works.', true); left = 60; clock(); }), clock = () => { clearTimeout(t); again.disabled = left > 0; again.textContent = left > 0 ? `Send a new code in ${left} s` : 'Send a new code'; if (left-- > 0 && c.isConnected !== false) t = setTimeout(clock, 1000); };
  show(h('h1', {}, 'Check your email'), h('p.sub', {}, signing && !o.name ? 'Your email is not confirmed yet. We sent a code to ' : signing ? 'We sent an 8-digit code to ' : 'If this email has an account, we sent an 8-digit code to ', h('strong', {}, o.email), '. It can take a minute. Look in spam too.'), n,
    form(n, b, async () => { const v = { email: o.email, code: c.value, keep: o.keep }, d = signing ? await post('signup/code', { ...v, password: o.password, name: o.name, agree: o.agree }) : await post('forgot/code', v); if (d.error) { c.select(); } step(d, n); }, field('Code', c)), bot?.box,
    h('p.alt', {}, again, ' or ', h('button.link', { type: 'button', onclick: () => (o.name ? signup() : signing ? login(o.email) : forgot(o.email)) }, 'use another email')), o.name && h('p.alt', {}, 'No email? Maybe you already have an account. ', h('button.link', { type: 'button', onclick: () => login(o.email) }, 'Log in'))); clock(); c.focus();
}
export function forgot(mail = '') {
  const n = note(), email = h('input', { id: 'email', type: 'email', autocomplete: 'username', required: true, value: mail, placeholder: 'you@example.com', maxLength: 254 }), b = go1('Send the code'), bot = robot();
  show(h('h1', {}, 'Forgot your password?'), h('p.sub', {}, 'Type your email. We send you a code, and then you choose a new password.'), n, form(n, b, async () => { const d = await post('forgot', { email: email.value, human: await bot.answer() }); d.error ? say(n, words(d)) : code({ kind: 'forgot', email: email.value.trim() }); }, field('Email', email), bot.box), h('p.alt', {}, h('button.link', { type: 'button', onclick: () => login(email.value) }, 'Back to log in'))); email.focus();
}
export function newpass(mail) {
  const n = note(), pw = secret('password', true), b = go1('Save and log in'), who = h('input', { type: 'email', autocomplete: 'username', value: mail ?? '', hidden: true });
  show(h('h1', {}, 'Choose a new password'), h('p.sub', {}, 'All your other devices are logged out when you save it.'), n, form(n, b, async () => step(await post('forgot/password', { password: pw.i.value }), n), who, h('div.field', {}, h('label', { htmlFor: 'password' }, 'New password'), pw.box, newHint()))); pw.i.focus();
}
export function second() {
  const n = note(), c = digits('code', 6), b = go1('Continue');
  show(h('h1', {}, 'Two-step login'), h('p.sub', {}, 'Open your authenticator app and type the 6-digit code for Shell School.'), n, form(n, b, async () => { const d = await post('second', { code: c.value }); if (d.error) c.select(); if (d.error === 'out') return login(); step(d, n); }, field('Code from the app', c)), h('p.alt', {}, 'Lost your phone? ', h('button.link', { type: 'button', onclick: recovery }, 'Use a recovery code')), h('p.alt', {}, h('button.link', { type: 'button', onclick: async () => { await post('logout'); login(); } }, 'Log in with another account'))); c.focus();
}
function recovery() {
  const n = note(), c = h('input', { id: 'rec', autocomplete: 'off', spellcheck: false, required: true, placeholder: 'abcde-fghjk', maxLength: 20 }), b = go1('Continue'); c.style.fontFamily = 'var(--mono)';
  show(h('h1', {}, 'Use a recovery code'), h('p.sub', {}, 'Type one of the ten codes you saved. It turns two-step login off, so set it up again right after.'), n, form(n, b, async () => { const d = await post('second/recovery', { code: c.value }); if (d.error || d.step !== 'in') return step(d, n); go(to('/account/#settings')); }, field('Recovery code', c)), h('p.alt', {}, h('button.link', { type: 'button', onclick: second }, 'Back'))); c.focus();
}
function soon() { show(h('h1', {}, 'Accounts open soon'), h('p.sub', {}, 'Every Foundations lab already works without one, and your progress stays in this browser.'), h('a.btn.pri', { href: '/tracks/foundations/' }, 'Start learning now')); }
export async function enter(page) {
  const [s, me] = await Promise.all([get('setup'), get('me')]); if (me.step === 'in') return done(me); if (s.error === 'offline') { const n = note(); show(h('h1', {}, 'No connection'), n); return say(n, words(s)); } if (s.error || !s.open) return soon(); how = s; if (me.step === 'second') return second(); if (me.step === 'newpass') return newpass(); return page === 'signup' ? signup() : Q.has('forgot') ? forgot() : login();
}
