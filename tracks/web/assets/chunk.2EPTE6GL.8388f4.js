var n=(e="#1f6f8b",a="#0f3a4a")=>`:root { --a: ${e}; --d: ${a}; }
* { box-sizing: border-box; }
body { margin: 0; font: 16px/1.5 system-ui, "Segoe UI", sans-serif; color: #17242b; background: #eef3f5; }
header { background: var(--d); color: #fff; padding: 12px 20px; display: flex; flex-wrap: wrap; gap: 6px 18px; align-items: center; }
header b { font-size: 18px; margin-right: auto; }
header a { color: #fff; text-decoration: none; padding: 4px 0; border-bottom: 2px solid transparent; }
header a:hover { border-color: #fff; }
main { max-width: 820px; margin: 22px auto; padding: 20px 24px; background: #fff; border-radius: 10px; box-shadow: 0 1px 4px #0002; }
h1 { font-size: 24px; margin: 0 0 12px; } h2 { font-size: 18px; margin: 22px 0 8px; }
table { width: 100%; border-collapse: collapse; margin: 10px 0; } th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #dde5e9; } th { font-size: 13px; color: #54666f; } td.n, th.n { text-align: right; }
form { display: grid; gap: 10px; max-width: 420px; } form.row { display: flex; flex-wrap: wrap; max-width: none; align-items: end; } label { display: grid; gap: 4px; font-size: 14px; color: #445; }
input, select, textarea { font: inherit; padding: 8px 10px; border: 1px solid #aebcc4; border-radius: 6px; background: #fff; color: inherit; } textarea { min-height: 80px; }
button, .button { font: inherit; padding: 8px 16px; border: 0; border-radius: 6px; background: var(--a); color: #fff; cursor: pointer; text-decoration: none; display: inline-block; width: fit-content; }
.note { background: #e4f1ea; border-left: 4px solid #2c8a57; padding: 10px 14px; margin: 0 0 14px; } .bad { background: #fbe9e7; border-left: 4px solid #b3372a; padding: 10px 14px; margin: 0 0 14px; }
.tag { font-size: 13px; padding: 2px 8px; border-radius: 10px; background: #dfe9ee; } .card { border: 1px solid #dde5e9; border-radius: 8px; padding: 12px 16px; margin: 10px 0; } .dim { color: #66777f; font-size: 14px; } a { color: var(--a); }
@media (max-width: 520px) { main { margin: 10px; padding: 14px; } th, td { padding: 6px 5px; font-size: 14px; } }
`,i=(e,a)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>{% block title %}${e}{% endblock %}</title>
<link rel="stylesheet" href="/static/style.css">
</head>
<body>
<header><b>${e}</b>
${a.map(([o,r,t])=>t?`{% if ${t} %}<a href="${o}">${r}</a>{% endif %}`:`<a href="${o}">${r}</a>`).join(`
`)}
</header>
<main>
{% for text in get_flashed_messages() %}<p class="note">{{ text }}</p>{% endfor %}
{% block main %}{% endblock %}
</main>
</body>
</html>
`,d=(e,a="base.html")=>`{% extends "${a}" %}
{% block main %}
${e.trim()}
{% endblock %}
`,p=d(`<h1>Sign in</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<form method="post" action="/login">
  <label>Name <input name="user" autocomplete="username" required></label>
  <label>Password <input name="password" type="password" autocomplete="current-password" required></label>
  <button>Sign in</button>
</form>`);export{n as a,i as b,d as c,p as d};
