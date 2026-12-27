// node accounts-src/build.mjs  (needs esbuild and @supabase/supabase-js)
import { build } from 'esbuild'; import { mkdirSync, writeFileSync, cpSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs';
const S = new URL('.', import.meta.url).pathname, R = S + '../', A = R + 'assets/accounts/'; mkdirSync(A, { recursive: true });
const r = await build({ entryPoints: [S + 'app.js', S + 'sync.js'], outdir: A, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', chunkNames: 'lib-[hash]', metafile: true });
for (const f of ['account.css', 'theme.js']) cpSync(S + f, A + f);
const v = createHash('sha1').update(readFileSync(A + 'app.js')).update(readFileSync(A + 'account.css')).digest('hex').slice(0, 8);
const page = (id, title, gate) => `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://kpfqrqujjolmoletszcv.supabase.co; base-uri 'none'; form-action 'self'">
<meta name="referrer" content="strict-origin">
<title>${title} | Shell School</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;700&display=swap">
<link rel="stylesheet" href="/assets/accounts/account.css?v=${v}">
<script src="/assets/accounts/theme.js"></script>
</head>
<body data-page="${id}">
<div class="wrap">
<header><a class="brand" href="/"><i>&gt;_</i><span>Shell<b>School</b></span></a><button id="theme" type="button" aria-label="Switch between dark and light"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/></svg></button></header>
<main${gate ? ' class="gate"' : ''}>
<div id="app" aria-live="polite"><p class="sub">Loading...</p><noscript><p class="sub">This page needs JavaScript.</p></noscript></div>
${gate ? `<div class="scr" aria-hidden="true"><div class="t"><i></i><i></i><i></i></div><div id="term"><div class="l"><b>$</b> whoami</div><div class="l"><b>&gt;</b> guest</div><div class="l cur"><b>$</b></div></div></div>` : ''}
</main>
</div>
<script type="module" src="/assets/accounts/app.js?v=${v}"></script>
</body>
</html>
`;
for (const [id, t, g] of [['login', 'Log in', 1], ['signup', 'Create account', 1], ['account', 'My account', 0], ['admin', 'Users', 0]]) { mkdirSync(R + id, { recursive: true }); writeFileSync(R + id + '/index.html', page(id, t, g)); }
console.log(Object.entries(r.metafile.outputs).map(([f, o]) => f.split('/').pop() + ' ' + Math.round(o.bytes / 1024) + ' KB').join(', '));
