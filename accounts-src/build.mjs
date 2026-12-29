// node accounts-src/build.mjs  (needs esbuild and qrcode-generator)
import { build } from 'esbuild'; import { mkdirSync, writeFileSync, cpSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs';
import { DOMAINS } from './web.js';
{ // every track and every module of Foundations belongs to exactly one domain of the skill web
  const P = JSON.parse(readFileSync(new URL('../assets/modules.json', import.meta.url))), want = [...Object.keys(P).filter((k) => P[k].modules && k !== 'shellschool-foundations').map((k) => k.replace('shellschool-', '')), ...P['shellschool-foundations'].modules.map((m) => m.url.split('/m/')[1].slice(0, 2))], have = DOMAINS.flatMap((x) => [...x.t, ...x.f]);
  const bad = [...want.filter((k) => have.filter((y) => y === k).length !== 1), ...have.filter((k) => !want.includes(k))]; if (bad.length) { console.error('STOP: give these exactly one domain in accounts-src/web.js:', bad.join(', ')); process.exit(1); } }
const S = new URL('.', import.meta.url).pathname, R = S + '../', A = R + 'assets/accounts/'; mkdirSync(A, { recursive: true });
const SAME = { absWorkingDir: new URL('..', import.meta.url).pathname.replace(/\/$/, ''), preserveSymlinks: true }; // the same names, wherever this folder is
const r = await build({ ...SAME, entryPoints: [S + 'app.js', S + 'sync.js'], outdir: A, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', chunkNames: 'lib-[hash]', metafile: true });
for (const f of ['account.css', 'theme.js']) cpSync(S + f, A + f);
// The demo uses the same pages with a stand-in server, so its files are built apart and never include the real one.
const swap = { name: 'swap', setup(b) { b.onResolve({ filter: /^\.\.?\/(sync|place|api)\.js$/ }, (a) => (a.importer.includes('/demo/') && a.path.startsWith('..') ? undefined : { path: S + 'demo/' + (a.path.includes('place') ? 'place' : a.path.includes('api') ? 'api' : 'backend') + '.js' })); } };
await build({ ...SAME, stdin: { contents: "import './demo/demo.js'; import './app.js';", resolveDir: S }, outfile: R + 'assets/demo/demo.js', bundle: true, format: 'esm', minify: true, target: 'es2022', plugins: [swap] });
const dv = createHash('sha1').update(readFileSync(R + 'assets/demo/demo.js')).update(readFileSync(A + 'account.css')).digest('hex').slice(0, 8);
const v = createHash('sha1').update(readFileSync(A + 'app.js')).update(readFileSync(A + 'account.css')).digest('hex').slice(0, 8);
// The board beside the login form: a conference badge that shows the name while it is typed, and a few stickers.
const pic = (k, c) => `<img class="${c}" src="/assets/stickers/${k}.svg" width="320" height="320" alt="">`;
const BOARD = `<div class="board" aria-hidden="true"><canvas data-lines></canvas>${pic('web', 'k1')}${pic('malware', 'k2')}${pic('wireless', 'k3')}${pic('dfir', 'k4')}${pic('redteam', 'k5')}<div class="pass" id="pass"><i class="strap"></i><div class="card"><span class="hole"></span><b class="ev">Shell<i>School</i></b>${pic('foundations', 'face')}<strong id="passName">Your name</strong><span class="rank"><i>#</i> learner</span></div></div></div>`;
const page = (id, title, gate, more = '') => `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'${gate ? ' https://challenges.cloudflare.com' : ''}; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self';${gate ? ' frame-src https://challenges.cloudflare.com;' : ''} base-uri 'none'; form-action 'self'">
<meta name="referrer" content="strict-origin">
<title>${title} | Shell School</title>
<meta name="robots" content="noindex">${more}
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;700&display=swap">
<!--css--><!--/css-->
<link rel="stylesheet" href="/assets/accounts/account.css?v=${v}">
<script src="/assets/accounts/theme.js"></script>
</head>
<body data-page="${id}">
<!--top--><!--/top-->
<div class="wrap">
<main${gate ? ' class="gate"' : ''}>
<div id="app" aria-live="polite"><p class="sub">Loading...</p><noscript><p class="sub">This page needs JavaScript.</p></noscript></div>
${gate ? BOARD : ''}
</main>
</div>
<!--foot--><!--/foot-->
<script type="module" src="/assets/accounts/app.js?v=${v}"></script>
</body>
</html>
`;
for (const [id, t, g] of [['login', 'Log in', 1], ['signup', 'Create account', 1], ['account', 'My profile', 0], ['admin', 'Manage', 0]]) { mkdirSync(R + id, { recursive: true }); writeFileSync(R + id + '/index.html', page(id, t, g)); }
for (const [id, t] of [['demo', 'Demo'], ['account', 'Demo account'], ['admin', 'Demo users'], ['verify', 'Demo certificate check']]) { const d = R + 'demo/' + (id === 'demo' ? '' : id + '/'); mkdirSync(d, { recursive: true }); writeFileSync(d + 'index.html', page(id, t, 0).replace(`/assets/accounts/app.js?v=${v}`, `/assets/demo/demo.js?v=${dv}`)); }
// The certificate check, and one address per module so a shared link shows that module's picture.
// No og:url: LinkedIn would then link to that address and lose the number of the certificate.
const M = JSON.parse(readFileSync(R + 'assets/badges/modules.json')), og = (t, d, img) => `\n<meta property="og:type" content="website"><meta property="og:site_name" content="Shell School"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:image" content="https://shellschool.net/assets/share/${img}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="627"><meta name="twitter:card" content="summary_large_image">`;
for (const [no, m] of [['', null], ...Object.entries(M)]) { const d = R + 'verify/' + (no && no + '/'); mkdirSync(d, { recursive: true }); writeFileSync(d + 'index.html', page('verify', 'Certificate check', 0, m ? og(`${m.name} certificate, Shell School`, `Every lab finished. ${m.skills}`.replaceAll('&', '&amp;'), no) : '')); }
console.log(Object.entries(r.metafile.outputs).map(([f, o]) => f.split('/').pop() + ' ' + Math.round(o.bytes / 1024) + ' KB').join(', '));
// Then run python3 site-src/make.py: it puts the top bar and the footer into these pages.
