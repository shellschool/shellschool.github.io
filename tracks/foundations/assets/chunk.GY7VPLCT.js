import{d as Ve}from"./chunk.JHE4O57T.js";import{a as de}from"./chunk.D2XICKFS.js";import{Oa as Bt}from"./chunk.HPILG2JW.js";import{L as Ht,M as ue}from"./chunk.BULX73YY.js";import{E as Dt}from"./chunk.6QCD5NY6.js";import{b as Le}from"./chunk.K36XF645.js";var Ft={B101:["assert_used","LOW","HIGH",703],B102:["exec_used","MEDIUM","HIGH",78],B104:["hardcoded_bind_all_interfaces","MEDIUM","MEDIUM",605],B105:["hardcoded_password_string","LOW","MEDIUM",259],B106:["hardcoded_password_funcarg","LOW","MEDIUM",259],B107:["hardcoded_password_default","LOW","MEDIUM",259],B108:["hardcoded_tmp_directory","MEDIUM","MEDIUM",377],B110:["try_except_pass","LOW","HIGH",703],B112:["try_except_continue","LOW","HIGH",703],B113:["request_without_timeout","MEDIUM","LOW",400],B201:["flask_debug_true","HIGH","MEDIUM",94],B301:["blacklist","MEDIUM","HIGH",502,"calls","pickle"],B307:["blacklist","MEDIUM","HIGH",78,"calls","eval"],B311:["blacklist","LOW","HIGH",330,"calls","random"],B324:["hashlib","HIGH","HIGH",327],B403:["blacklist","LOW","HIGH",502,"imports","import-pickle"],B404:["blacklist","LOW","HIGH",78,"imports","import-subprocess"],B501:["request_with_no_cert_validation","HIGH","HIGH",295],B506:["yaml_load","MEDIUM","HIGH",20],B602:["subprocess_popen_with_shell_equals_true","HIGH","HIGH",78],B603:["subprocess_without_shell_equals_true","LOW","HIGH",78],B605:["start_process_with_a_shell","HIGH","HIGH",78],B607:["start_process_with_partial_path","LOW","HIGH",78],B608:["hardcoded_sql_expressions","MEDIUM","LOW",89]},Gt=["B605","B607","B602","B603","B501","B113"],Ne=/(^(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)$|_(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)_|^(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)_|_(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)$)/i,Cn=/(select\s[\s\S]*from\s|delete\s+from\s|insert\s+into\s[\s\S]*values[\s(]|update\s[\s\S]*set\s)/i,Pn=/^subprocess\.(run|call|check_call|check_output|Popen)$/,qn=/^(requests|httpx)\.(get|options|head|post|put|patch|delete|request)$/,Un=/^random\.(Random|random|randrange|randint|choice|choices|uniform|triangular|randbytes)$/,Hn=e=>e?.k==="Const"&&e.v===!0,pt=e=>e?.k==="Const"&&e.v===!1,zt=e=>e.length>0&&e[0]!=="/";function Dn(e,{only:s,skip:r,blind:a}={}){let l={L:[],loc:0,nosec:0,off:0,bad:null,skipped:[]};for(let[w,b]of Object.entries(e)){let k;try{k=Bt(b.endsWith(`
`)?b:b+`
`)}catch{l.bad??=`${w} has a syntax error, bandit cannot read it`,l.skipped.push([w,"syntax error while parsing AST from file"]);continue}let g=b.split(`
`);for(let i of g)i.trim()&&!/^\s*#/.test(i)&&l.loc++;let v={};g.forEach((i,E)=>{let S=/#\s*nosec:?\s*([^#]+)?/.exec(i);if(S&&!a){let N=(S[1]??"").match(/\bB\d{3}\b/g);v[E+1]=N??!0,N||l.nosec++}});let O={},A=[],$=(i,E,S,N={})=>{let[q,ae,te,ve]=Ft[i];s&&!s.includes(i)||r?.includes(i)||A.push({id:i,name:q,sev:ae,conf:te,cwe:ve,file:w,l:E.l,c:E.c,el:E.el??E.l,text:S,...N})},L=i=>i?.k==="Name"?O[i.id]??i.id:i?.k==="Attr"&&L(i.v)?`${L(i.v)}.${i.a}`:"",y=(i,E)=>i.kws.find(S=>S.name===E)?.v,T=i=>i.k==="Str"?i.v:i.k==="FStr"?i.v.map(E=>typeof E=="string"?E:"{}").join(""):i.k==="Bin"&&i.op==="+"?T(i.a)+T(i.b):"",j=i=>i.k==="Bin"?j(i.a):i.k==="FStr"?{...i,c:i.c+(typeof i.v[0]=="string"?2:0)}:i,z=(i,E)=>{let S=null;i.k==="Bin"&&i.op==="%"&&i.a.k==="Str"?S=[i.a,i.a.v]:i.k==="Bin"&&i.op==="+"&&!(E?.k==="Bin"&&E.op==="+")?S=[j(i),T(i)]:i.k==="FStr"&&i.v.some(N=>typeof N!="string")&&E?.k!=="Bin"?S=[j(i),T(i)]:i.k==="Call"&&i.f.k==="Attr"&&i.f.a==="format"&&i.f.v.k==="Str"&&(S=[i.f.v,i.f.v.v]),S&&Cn.test(S[1])&&$("B608",S[0],"Possible SQL injection vector through string-based query construction.",E?.k==="Call"&&E.f.k==="Attr"&&/^execute(many)?$/.test(E.f.a)?{conf:"MEDIUM"}:{})},B=(i,E)=>{E?.k==="Str"&&$("B105",E,`Possible hardcoded password: '${E.v}'`)},h=i=>{let E=L(i.f),S=i.args[0];E==="exec"&&$("B102",i,"Use of exec detected."),E==="eval"&&$("B307",i,"Use of possibly insecure function - consider using safer ast.literal_eval."),Un.test(E)&&$("B311",i,"Standard pseudo-random generators are not suitable for security/cryptographic purposes."),/^(pickle|dill|shelve|marshal)\.(loads?|Unpickler|open)$/.test(E)&&$("B301",i,"Pickle and modules that wrap it can be unsafe when used to deserialize untrusted data, possible security issue.");let N=/^hashlib\.(md4|md5|sha1|sha|new)$/.exec(E);if(N&&!pt(y(i,"usedforsecurity"))){let q=N[1]==="new"?S?.k==="Str"?S.v:"":N[1];/^(md4|md5|sha1?)$/i.test(q)&&$("B324",i,`Use of weak ${q.toUpperCase()} hash for security. Consider usedforsecurity=False`)}if(Pn.test(E)){let q=y(i,"shell"),ae=q&&!pt(q)&&!(q.k==="Num"&&!q.v),te=S?.k==="List"?S.v?.[0]??S.e?.[0]:S;ae?S?.k==="Str"?$("B602",i,"subprocess call with shell=True seems safe, but may be changed in the future, consider rewriting without shell",{sev:"LOW"}):$("B602",i,"subprocess call with shell=True identified, security issue."):$("B603",i,"subprocess call - check for execution of untrusted input."),te?.k==="Str"&&zt(te.v)&&$("B607",i,"Starting a process with a partial executable path")}if(/^os\.(system|popen)$/.test(E)&&(S?.k==="Str"?($("B605",i,"Starting a process with a shell: Seems safe, but may be changed in the future, consider rewriting without shell",{sev:"LOW"}),zt(S.v)&&$("B607",i,"Starting a process with a partial executable path")):$("B605",i,"Starting a process with a shell, possible injection detected, security issue.")),/^yaml\.load$/.test(E)&&!/SafeLoader$/.test(L(y(i,"Loader")??i.args[1]))&&$("B506",i,"Use of unsafe yaml load. Allows instantiation of arbitrary objects. Consider yaml.safe_load()."),qn.test(E)){pt(y(i,"verify"))&&$("B501",i,`Call to ${E.split(".")[0]} with verify=False disabling SSL certificate checks, security issue.`);let q=y(i,"timeout");!q&&E.startsWith("requests")?$("B113",i,"Call to requests without timeout"):q?.k==="Const"&&q.v===null&&$("B113",i,`Call to ${E.split(".")[0]} with timeout set to None`)}/\.run$/.test(E)&&Hn(y(i,"debug"))&&Object.values(O).some(q=>/^flask\b/.test(q))&&$("B201",i,"A Flask app appears to be run with debug=True, which exposes the Werkzeug debugger and allows the execution of arbitrary code.");for(let q of i.kws)q.name&&Ne.test(q.name)&&q.v.k==="Str"&&$("B106",i,`Possible hardcoded password: '${q.v.v}'`)},f=(i,E)=>{if(!(!i||typeof i!="object")){if(Array.isArray(i)){for(let S of i)f(S,E);return}if(i.k)switch(i.k){case"Import":for(let S of i.names)O[S.as??S.path.split(".")[0]]=S.as?S.path:S.path.split(".")[0],x(S.path,i);break;case"From":for(let S of i.names)O[S.as??S.name]=`${i.mod}.${S.name}`;x(i.mod,i);break;case"Call":h(i);break;case"Assert":$("B101",i,"Use of assert detected. The enclosed code will be removed when compiling to optimised byte code.");break;case"Try":for(let S of i.hs)S.body.length===1&&(!S.type||/^(Base)?Exception$/.test(L(S.type)))&&(S.body[0].k==="Pass"&&$("B110",S,"Try, Except, Pass detected."),S.body[0].k==="Continue"&&$("B112",S,"Try, Except, Continue detected."));break;case"Assign":for(let S of i.targets)Ne.test(S.k==="Name"?S.id:S.k==="Attr"?S.a:S.k==="Sub"&&S.i?.k==="Str"?S.i.v:"")&&B(i,i.v);break;case"Dict":i.keys.forEach((S,N)=>{S?.k==="Str"&&Ne.test(S.v)&&i.v[N]?.k==="Str"&&$("B105",i,`Possible hardcoded password: '${i.v[N].v}'`,{l:S.l,c:S.c})});break;case"Cmp":i.a.k==="Name"&&Ne.test(i.a.id)&&i.ops[0]==="=="&&B(i,i.v[0]);break;case"Def":{let S=[...i.args.pos,...i.args.args],N=i.args.defs,q=N.findIndex((ae,te)=>ae?.k==="Str"&&Ne.test(S[S.length-N.length+te]));q>=0&&$("B107",i,`Possible hardcoded password: '${N[q].v}'`);break}case"Str":i.v==="0.0.0.0"&&$("B104",i,"Possible binding to all interfaces."),/^\/(var\/)?tmp|^\/dev\/shm/.test(i.v)&&$("B108",i,"Probable insecure usage of temp file/directory.");break;default:}z(i,E);for(let[S,N]of Object.entries(i))N&&typeof N=="object"&&S!=="ann"&&f(N,i.k?i:E)}},x=(i,E)=>{/^(pickle|cPickle|dill|shelve)$/.test(i)&&$("B403",E,`Consider possible security implications associated with ${i} module.`),i==="subprocess"&&$("B404",E,"Consider possible security implications associated with the subprocess module.")};f(k.body,null),A.sort((i,E)=>i.l-E.l||Gt.indexOf(i.id)-Gt.indexOf(E.id));for(let i of A){let E=!1;for(let S=i.l;S<=Math.max(i.l,i.el)&&!E;S++){let N=v[S];N===!0?E=!0:N?.includes(i.id)&&(E=!0,l.off++)}E||l.L.push(i)}l.src={...l.src??{},[w]:g}}return l}var ft=["LOW","MEDIUM","HIGH"],ht=e=>e[0]+e.slice(1).toLowerCase(),Vt=e=>{let s=Ft[e.id];return`https://bandit.readthedocs.io/en/1.9.4/${s[4]?`blacklists/blacklist_${s[4]}.html#${e.id.toLowerCase()}-${s[5]}`:`plugins/${e.id.toLowerCase()}_${e.name}.html`}`},Wt=`usage: bandit [-h] [-r] [-n CONTEXT_LINES] [-t TESTS] [-s SKIPS] [-l] [-i] [-f {json,screen,txt}]
              [-o OUTPUT_FILE] [-q] [--ignore-nosec] [-x EXCLUDED_PATHS] [--exit-zero] [--version]
              [targets ...]

Bandit - a Python source code security analyzer

positional arguments:
  targets               source file(s) or directory(s) to be tested

options:
  -r, --recursive       find and process files in subdirectories
  -n, --number          maximum number of code lines to output for each issue
  -t, --tests TESTS     comma-separated list of test IDs to run
  -s, --skip SKIPS      comma-separated list of test IDs to skip
  -l, --level           report only issues of a given severity level or higher (-l for LOW, -ll for MEDIUM, -lll for HIGH)
  -i, --confidence      the same for the confidence
  -f, --format          json, screen or txt
  -q, --quiet           only show output in the case of an error
  --ignore-nosec        do not skip lines with # nosec comments
  --exit-zero           exit with 0, even with results found
`;async function _s(e){let s=de.of(e),r=e.vfs,a=[];for(let f of e.args)/^-[rlivqdh]{2,}$/.test(f)?a.push(...[...f.slice(1)].map(x=>"-"+x)):a.push(f);let l={r:!1,l:0,i:0,n:3,x:[]},w=[],b=f=>(f??"").split(",").map(x=>x.trim()).filter(Boolean);for(;a.length;){let f=a.shift(),x=/^(--[\w-]+)=(.*)$/.exec(f),i=()=>x?x[2]:a.shift();switch(x?x[1]:f){case"-r":case"--recursive":l.r=!0;break;case"-l":case"--level":l.l++;break;case"-i":case"--confidence":l.i++;break;case"--severity-level":l.l={all:0,low:1,medium:2,high:3}[i()]??0;break;case"--confidence-level":l.i={all:0,low:1,medium:2,high:3}[i()]??0;break;case"-t":case"--tests":l.only=b(i());break;case"-s":case"--skip":l.skip=b(i());break;case"-q":case"--quiet":case"--silent":l.q=!0;break;case"-f":case"--format":l.f=i();break;case"-o":case"--output":l.o=i();break;case"-n":case"--number":l.n=+i()||0;break;case"-x":case"--exclude":l.x=b(i());break;case"--exit-zero":l.zero=!0;break;case"--ignore-nosec":l.blind=!0;break;case"--version":return e.out(`bandit 1.9.4
  python version = 3.12.3 (main, Aug 14 2026, 17:47:21) [GCC 13.3.0]
`),0;case"-h":case"--help":return e.out(Wt),0;case"-v":case"-d":break;default:if(f[0]==="-")return e.err(`${Wt.split(`

`)[0]}
bandit: error: unrecognized arguments: ${f}
`),2;w.push(f)}}let k=[...l.only??[],...l.skip??[]].find(f=>!/^B\d{3}$/.test(f));if(k)return e.err(`[main]	ERROR	Unknown test found in profile: ${k}
`),2;if(!w.length)return e.err(`usage: bandit [-h] [-r] ... [targets ...]
bandit: error: No targets found in CLI or ini files, exiting.
`),2;let g={},v=[],O=[],A=(f,x,i)=>{if(!l.x.some(E=>i===E||i.startsWith(E.replace(/\/$/,"")+"/")||i==="./"+E||i.startsWith(`./${E.replace(/\/$/,"")}/`))){if(x.t==="f"&&!x.bin)(/\.pyw?$/.test(i)||w.includes(i))&&(g[i]=x.data);else if(x.t==="d")for(let[E,S]of[...x.c].sort((N,q)=>N[0]<q[0]?-1:1))/^(\.git|__pycache__|\.tox|\.eggs|\.svn|CVS|\.hg)$/.test(E)||A(`${f}/${E}`,S,`${i.replace(/\/$/,"")}/${E}`)}};for(let f of w){let x=r.tryGet(e.abs(f));x?x.t==="d"&&!l.r?O.push(f):A(e.abs(f),x,x.t==="d"||f[0]==="/"||f.startsWith("./")?f:"./"+f):v.push([f[0]==="/"?f:"./"+f,"No such file or directory"])}if(!l.q){for(let f of["profile include tests: None","profile exclude tests: None",`cli include tests: ${l.only?.join(",")??"None"}`,`cli exclude tests: ${l.skip?.join(",")??"None"}`,"running on Python 3.12.3"])e.err(`[main]	INFO	${f}
`);for(let f of O)e.err(`[manager]	WARNING	Skipping directory (${f}), use -r flag to scan contents
`)}let $=Dn(g,{only:l.only,skip:l.skip,blind:l.blind}),L=$.L.filter(f=>ft.indexOf(f.sev)>=l.l-1&&ft.indexOf(f.conf)>=l.i-1),y=new Date(s.now()).toISOString(),T="",j=e.tty&&!l.o&&l.f!=="txt",z={LOW:34,MEDIUM:33,HIGH:31},B=(f,x)=>j?`\x1B[${f}m${x}\x1B[0m`:x,h=f=>{let x=$.src[f.file],i=Math.max(1,f.l-(l.n-1-Math.floor((l.n-1)/2))),E=Math.min(x.length,i+Math.max(l.n,1)-1+(/^B10[17]$/.test(f.id)?0:Math.max(0,(f.el??f.l)-f.l))),S="";for(let N=i;N<=E&&l.n;N++)(N<x.length||x[N-1])&&(S+=`${N}	${x[N-1]}
`);return S};if(l.f==="json")T=JSON.stringify({errors:[],generated_at:y.slice(0,19)+"Z",results:L.map(f=>({filename:f.file,issue_confidence:f.conf,issue_cwe:{id:f.cwe,link:`https://cwe.mitre.org/data/definitions/${f.cwe}.html`},issue_severity:f.sev,issue_text:f.text,line_number:f.l,more_info:Vt(f),test_id:f.id,test_name:f.name}))},null,2)+`
`;else if(!(l.q&&!L.length)){T=`Run started:${y.slice(0,10)} ${y.slice(11,23)}000+00:00

${B(1,"Test results:")}
`;for(let x of L)T+=`${B(z[x.sev],`>> Issue: [${x.id}:${x.name}] ${x.text}`)}
   Severity: ${ht(x.sev)}   Confidence: ${ht(x.conf)}
   CWE: CWE-${x.cwe} (https://cwe.mitre.org/data/definitions/${x.cwe}.html)
   More Info: ${Vt(x)}
   Location: ${x.file}:${x.l}:${x.c}
${h(x)}
--------------------------------------------------
`;L.length||(T+=`	No issues identified.
`);let f=x=>`		Undefined: 0
${ft.map(i=>`		${ht(i)}: ${$.L.filter(E=>E[x]===i).length}
`).join("")}`;T+=`
${B(1,"Code scanned:")}
	Total lines of code: ${$.loc}
	Total lines skipped (#nosec): ${$.nosec}
	Total potential issues skipped due to specifically being disabled (e.g., #nosec BXXX): ${$.off}

${B(1,"Run metrics:")}
	Total issues (by severity):
${f("sev")}	Total issues (by confidence):
${f("conf")}${B(1,`Files skipped (${v.length+$.skipped.length}):`)}
${[...v,...$.skipped].map(([x,i])=>`	${x} (${i})
`).join("")}`}if(l.o)try{r.write(e.abs(l.o),T,e.who)}catch(f){return e.err(`bandit: error: argument -o/--output: can't open '${l.o}': ${f.message}
`),2}else e.out(T);return e.sh.note?.("bandit",String(L.length)),L.length&&!l.zero?1:0}var je=(e="#1f6f8b",s="#0f3a4a")=>`:root { --a: ${e}; --d: ${s}; }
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
`,We=(e,s)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>{% block title %}${e}{% endblock %}</title>
<link rel="stylesheet" href="/static/style.css">
</head>
<body>
<header><b>${e}</b>
${s.map(([r,a,l])=>l?`{% if ${l} %}<a href="${r}">${a}</a>{% endif %}`:`<a href="${r}">${a}</a>`).join(`
`)}
</header>
<main>
{% for text in get_flashed_messages() %}<p class="note">{{ text }}</p>{% endfor %}
{% block main %}{% endblock %}
</main>
</body>
</html>
`,we=(e,s="base.html")=>`{% extends "${s}" %}
{% block main %}
${e.trim()}
{% endblock %}
`,Jt=we(`<h1>Sign in</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<form method="post" action="/login">
  <label>Name <input name="user" autocomplete="username" required></label>
  <label>Password <input name="password" type="password" autocomplete="current-password" required></label>
  <button>Sign in</button>
</form>`);var Y={win:"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Tidebrowser/9.2",mac:"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Tidebrowser/9.2",lin:"Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.1",ph:"Mozilla/5.0 (Linux; Android 16) Tidebrowser/9.2 Mobile",curl:"curl/8.5.0",py:"python-requests/2.32.3",up:"uptime-check/1.4"},Te=(e,s,r,a=0)=>Date.UTC(2026,10,e,s,r,a),Bn=([e,s,r,a,l,w=Y.win,b="-"])=>`${s} - - [${Le("%d/%b/%Y:%H:%M:%S %z",e)}] "${r} HTTP/2.0" ${a} ${l} "${b}" "${w}"
`,Gn=e=>{let s=e>>>0||7;return()=>(s^=s<<13,s>>>=0,s^=s>>>17,s^=s<<5,s>>>=0,s/4294967296)};function Fe({days:e=[16,17],n:s=60,who:r,what:a,plus:l=[],seed:w=5}){let b=Gn(w),k=[...l],g=(v,O=()=>1)=>{let A=v.reduce(($,L)=>$+O(L),0)*b();for(let $ of v)if((A-=O($))<=0)return $;return v.at(-1)};for(let v of e){for(let O=0;O<s;O++){let[A,$]=g(r),[L,y,T]=g(a,j=>j[3]??1);typeof L=="function"&&(L=L(A,b)),k.push([Te(v,7,0)+Math.floor(b()*11*3600)*1e3,A,L,y,T+Math.floor(b()*9),$])}for(let O=0;O<24;O+=6)k.push([Te(v,O,0,5),"10.20.4.60","GET /health",200,3,Y.up])}return k.sort((v,O)=>v[0]-O[0]).map(Bn).join("")}var Is={mary:["10.20.4.51",Y.win],paige:["10.20.4.52",Y.mac],lily:["10.20.4.58",Y.win],martin:["10.20.4.66",Y.win],jason:["10.20.4.70",Y.win]};var fe="gml_live_7Kq2VtX9mRb4Wz8LpN3cYd6H",Je="gml_live_3FhT8sJw5QxC2nGk9ZaE7vUr",mt="203.0.113.40",Kt="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789",zn=()=>"gml_live_"+[...crypto.getRandomValues(new Uint8Array(24))].map(s=>Kt[s%Kt.length]).join("");function pe(e){return e.gullmail??={sent:1318,seen:[],keys:[{id:"k1",name:"postroom",key:fe,made:Te(1,9,0)-200*864e5},{id:"k2",name:"backup",key:Je,made:Te(1,9,0)-310*864e5}],log:[[2,8,0,4,"10.20.4.61","k1",'1 letter to 312 guests, "Our week"'],[9,8,0,3,"10.20.4.61","k1",'1 letter to 318 guests, "Our week"'],[12,2,47,11,mt,"k1","usage"],[12,2,49,30,mt,"k1",'1 letter to 2400 people, "Your parcel is waiting"'],[13,2,51,2,mt,"k1",'1 letter to 2400 people, "Your parcel is waiting"'],[16,8,0,4,"10.20.4.61","k1",'1 letter to 320 guests, "Our week"']].map(([s,r,a,l,w,b,k])=>({t:Te(s,r,a,l),ip:w,key:b,what:k}))}}var Vn=(e,s)=>{let r=/^Bearer\s+(\S+)$/i.exec(s??"")?.[1];return r?/^gml_test_\w{8,}$/.test(r)?{id:"test",test:!0,key:r}:pe(e).keys.find(a=>a.key===r&&!a.off)??null:null};function Yt(e,{method:s,path:r,auth:a,body:l,ip:w}){let b=pe(e),k=Vn(e,a),g=null;try{g=JSON.parse(l||"null")}catch{}let v=k?.test||g?.subject==="retest";if(v&&b.seen.push({key:k?.key??a,j:g}),!/^\/v1\/(usage|send)$/.test(r))return[404,{error:"There are /v1/usage and /v1/send."}];if(!k)return[401,{error:"This key is unknown or revoked."}];let O=A=>{v||(b.log.push({t:e.now(),ip:w,key:k.id,what:A}),k.used=e.now())};return r==="/v1/usage"?s!=="GET"?[405,{error:"Use GET."}]:(O("usage"),[200,{letters:b.sent}]):s!=="POST"?[405,{error:"Use POST."}]:!g||typeof g.subject!="string"||!Array.isArray(g.to)?[400,{error:"subject, text and to are needed."}]:(v||b.sent++,O(`1 letter to ${g.to.length} guests, "${g.subject.slice(0,40)}"`),e.state0?.poke(),[202,{accepted:g.to.length}])}var Wn=e=>Le("%Y-%m-%d",e),Fn=e=>Le("%Y-%m-%d %H:%M:%S",e),Xt=e=>ue`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Gullmail console</title><style>${Ht(je("#3a5a9c","#1d2f57"))}main{overflow-x:auto}code{overflow-wrap:anywhere}td button{padding:4px 10px}td form{display:block}</style></head><body><header><b>Gullmail</b><span>Harbourline Logistics</span></header><main>${e}</main></body></html>`,Jn=e=>e.key.slice(0,13)+"..."+e.key.slice(-4),Kn=(e,s)=>{let r=e.keys.find(a=>a.id===s);return r?r.name:s},Us=()=>({name:"gullmail",title:"gullmail.example",hosts:["gullmail.example"],ip:"198.51.100.40",tls:!0,before(e,s){/^10\.20\.4\./.test(e.ip)||s.error(403,"This console opens only from the office network.")},routes:[["GET /",(e,s)=>{let r=pe(e.site.net.m);s.html(Xt(ue`<h1>Access keys</h1><table><tr><th>Name</th><th>Key</th><th>Made</th><th></th></tr>${r.keys.map(a=>ue`<tr><td>${a.name}</td><td><code>${Jn(a)}</code></td><td>${Wn(a.made)}</td><td>${a.off?ue`<span class="tag">revoked</span>`:ue`<form method="post" action="/keys/${a.id}/revoke"><button>Revoke</button></form>`}</td></tr>`)}</table><h2>New key</h2><form class="row" method="post" action="/keys"><label>Name <input name="name" value="postroom-2" maxlength="30" required></label><button>Make a key</button></form><h2>Who has used them</h2><table><tr><th>Time (UTC)</th><th>Address</th><th>Key</th><th>What</th></tr>${r.log.slice(-14).reverse().map(a=>ue`<tr><td>${Fn(a.t)}</td><td>${a.ip}</td><td>${Kn(r,a.key)}</td><td>${a.what}</td></tr>`)}</table><p class="dim">This console opens only from the office network, 10.20.4.0/24. So there is no sign-in here.</p>`))}],["POST /keys",(e,s)=>{let r=e.site.net.m,a=pe(r),l=(e.form()?.name??"").trim().slice(0,30);if(!l){s.error(400,"A name is needed.");return}if(a.keys.length>30){s.error(429,"Too many keys.");return}let w={id:"k"+(a.keys.length+1),name:l,key:zn(),made:r.now()};a.keys.push(w),s.status(201).set("Cache-Control","no-store"),s.html(Xt(ue`<h1>Your new key</h1><p class="note">Copy it now. We show it only once.</p><p><code id="key">${w.key}</code></p><p><a href="/">Back to the keys</a></p>`)),r.state0?.poke()}],["POST /keys/:id/revoke",(e,s)=>{let r=e.site.net.m,a=pe(r).keys.find(l=>l.id===e.params.id);if(!a){s.error(404);return}a.off=r.now(),s.redirect("/",303),r.state0?.poke()}]]}),Hs=()=>({name:"gullapi",title:"api.gullmail.example",hosts:["api.gullmail.example"],ip:"198.51.100.41",tls:!0,routes:[["GET|POST|OPTIONS /*",(s,r)=>{let a=s.site.net.m;if(r.set("Access-Control-Allow-Origin","*").set("Access-Control-Allow-Headers","Authorization, Content-Type"),s.method==="OPTIONS"){r.status(204).none();return}let[l,w]=Yt(a,{method:s.method,path:s.path,auth:s.h("authorization"),body:s.text,ip:s.ip});r.status(l).json(w)}]],ready(s,r,a){de.set(a),pe(a),a.lan&&(a.lan.hosts["api.gullmail.example"]={ip:"198.51.100.41",ports:{443:{tls:!0,http:l=>{let w=g=>l.headers?.find(([v])=>v.toLowerCase()===g)?.[1],[b,k]=Yt(a,{method:l.method,path:l.path.split("?")[0],auth:w("authorization"),body:l.body,ip:"10.20.4.61"});return{status:b,json:k}}}}})}}),Ds=(e,s)=>pe(e).keys.find(r=>r.key===s)??null,Bs=e=>pe(e).keys.filter(s=>!s.off);var Qt=function(e,s,r){let a=e.postMessage.bind(e),l=e.crypto.getRandomValues.bind(e.crypto),w=Date,b=0,k=r.lines,g=class extends w{constructor(...n){n.length?super(...n):super(w.now()+b)}static now(){return w.now()+b}};e.Date=g;let v=t=>{for(let[n,o,c]of k)if(t>o&&t<=o+c)return[n,t-o];return null},O=t=>String(t&&t.stack||t).split(`
`).map(o=>{let c=/^(\s+at )(?:(.*?) \()?(?:blob:[^\s)]*?|evalmachine[^\s)]*?|box\.js):(\d+):(\d+)\)?$/.exec(o);if(!c)return/<anonymous>\)?$|node:|at async /.test(o)&&/^\s+at /.test(o)?null:o;let u=v(+c[3]);if(!u)return null;let d=(c[2]||"").replace(/^Object\.<anonymous>$|^FILES\.<computed>$|^Object\.\S+$/,"Object.<anonymous>");return d?`    at ${d} (${r.dir}/${u[0]}:${u[1]}:${c[4]})`:`    at ${r.dir}/${u[0]}:${u[1]}:${c[4]}`}).filter(o=>o!==null).join(`
`),A=[],$={},L=[],y=(t,n=0)=>{if(typeof t=="string")return n?`'${t}'`:t;if(typeof t=="function")return`[Function: ${t.name||"(anonymous)"}]`;if(t instanceof Error)return O(t);if(t instanceof w)return t.toISOString();if(t&&typeof t=="object"){if(n>2)return Array.isArray(t)?"[Array]":"[Object]";if(Array.isArray(t))return t.length?`[ ${t.map(c=>y(c,n+1)).join(", ")} ]`:"[]";if(t instanceof Map)return`Map(${t.size}) { ${[...t].map(([c,u])=>`${y(c,1)} => ${y(u,n+1)}`).join(", ")} }`;if(t instanceof Set)return`Set(${t.size}) { ${[...t].map(c=>y(c,1)).join(", ")} }`;let o=Object.entries(t);return o.length?`{ ${o.map(([c,u])=>`${/^[\w$]+$/.test(c)?c:`'${c}'`}: ${y(u,n+1)}`).join(", ")} }`:"{}"}return typeof t=="bigint"?t+"n":String(t)},T=t=>{if(typeof t[0]=="string"&&/%[sdijoO]/.test(t[0])){let n=1;return[t[0].replace(/%([sdijoO%])/g,(c,u)=>u==="%"?"%":n<t.length?u==="d"||u==="i"?String(Number(t[n++])):u==="j"?JSON.stringify(t[n++]):y(t[n++],u==="s"?0:1):c),...t.slice(n).map(c=>y(c))].join(" ")}return t.map(n=>y(n)).join(" ")},j=(...t)=>{for(let n of T(t).split(`
`))A.push(n),A.length>5e3&&A.shift()},z={log:j,info:j,warn:j,error:j,debug:j,table:t=>j(t),assert(t,...n){t||j("Assertion failed",...n)},time(){},timeEnd(){}},B=new TextEncoder,h=new TextDecoder,f=t=>typeof t=="string"?B.encode(t):t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength),x=t=>{let n="";for(let o of t)n+=String.fromCharCode(o);return n};class i extends Uint8Array{static from(n,o){if(typeof n=="string"){if(o==="hex")return new i((n.match(/[0-9a-f]{2}/gi)||[]).map(c=>parseInt(c,16)));if(o==="base64"||o==="base64url"){let c="";try{c=atob(n.replace(/-/g,"+").replace(/_/g,"/").replace(/[^\w+/]/g,""))}catch{c=""}return new i([...c].map(u=>u.charCodeAt(0)))}return o==="latin1"||o==="binary"?new i([...n].map(c=>c.charCodeAt(0)&255)):new i(B.encode(n))}return new i(n)}static alloc(n){return new i(n)}static byteLength(n){return f(n).length}static concat(n){return i.from(n.flatMap(o=>[...o]))}static isBuffer(n){return n instanceof i}toString(n){return n==="hex"?[...this].map(o=>o.toString(16).padStart(2,"0")).join(""):n==="base64"?btoa(x(this)):n==="base64url"?btoa(x(this)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""):n==="latin1"||n==="binary"?x(this):h.decode(this)}equals(n){return this.length===n.length&&this.every((o,c)=>o===n[c])}toJSON(){return{type:"Buffer",data:[...this]}}}let E=[],S=[];(()=>{let t=o=>(o-Math.floor(o))*4294967296|0,n=2;for(;E.length<64;){let o=!0;for(let c=2;c*c<=n;c++)if(n%c===0){o=!1;break}o&&(S.length<8&&S.push(t(Math.sqrt(n))),E.push(t(Math.cbrt(n)))),n++}})();let N=t=>{let n=t.length,o=n+9+63>>6<<6,c=new Uint8Array(o);c.set(t),c[n]=128;let u=new DataView(c.buffer);u.setUint32(o-4,n*8>>>0),u.setUint32(o-8,Math.floor(n/536870912));let d=S.slice(),p=new Int32Array(64),m=(R,I)=>R>>>I|R<<32-I;for(let R=0;R<o;R+=64){for(let C=0;C<16;C++)p[C]=u.getInt32(R+C*4);for(let C=16;C<64;C++){let J=p[C-15],ie=p[C-2];p[C]=p[C-16]+(m(J,7)^m(J,18)^J>>>3)+p[C-7]+(m(ie,17)^m(ie,19)^ie>>>10)|0}let[I,P,G,V,U,oe,Ee,re]=d;for(let C=0;C<64;C++){let J=re+(m(U,6)^m(U,11)^m(U,25))+(U&oe^~U&Ee)+E[C]+p[C]|0,ie=(m(I,2)^m(I,13)^m(I,22))+(I&P^I&G^P&G)|0;re=Ee,Ee=oe,oe=U,U=V+J|0,V=G,G=P,P=I,I=J+ie|0}[I,P,G,V,U,oe,Ee,re].forEach((C,J)=>{d[J]=d[J]+C|0})}let _=new Uint8Array(32),M=new DataView(_.buffer);return d.forEach((R,I)=>M.setInt32(I*4,R)),_},q=(t,n)=>{let o=f(t);o.length>64&&(o=N(o));let c=new Uint8Array(64).fill(54),u=new Uint8Array(64).fill(92);o.forEach((p,m)=>{c[m]^=p,u[m]^=p});let d=(p,m)=>{let _=new Uint8Array(p.length+m.length);return _.set(p),_.set(m,p.length),_};return N(d(u,N(d(c,n))))},ae=t=>{let n=[],o={update(c){return n.push(...f(c)),o},digest(c){let u=i.from(t(new Uint8Array(n)));return c?u.toString(c):u}};return o},te=t=>{if(!/^sha-?256$/i.test(t))throw new Error("Digest method not supported in this lab: "+t)},ve=(t,n)=>Object.assign(new TypeError(t),{code:n}),ot={randomBytes:t=>i.from(l(new Uint8Array(t))),randomUUID:()=>{let t=l(new Uint8Array(16));t[6]=t[6]&15|64,t[8]=t[8]&63|128;let n=i.from(t).toString("hex");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`},randomInt:(t,n)=>(n===void 0&&(n=t,t=0),t+l(new Uint32Array(1))[0]%(n-t)),createHash:t=>(te(t),ae(N)),createHmac:(t,n)=>(te(t),ae(o=>q(n,o))),timingSafeEqual:(t,n)=>{if(t.length!==n.length)throw Object.assign(new RangeError("Input buffers must have the same byte length"),{code:"ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH"});return f(t).every((o,c)=>o===f(n)[c])},getRandomValues:t=>l(t),subtle:void 0},D={sep:"/",normalize(t){let n=t[0]==="/",o=[];for(let c of t.split("/"))!c||c==="."||(c===".."?o.length&&o[o.length-1]!==".."?o.pop():n||o.push(".."):o.push(c));return(n?"/":"")+o.join("/")||(n?"/":".")},join:(...t)=>D.normalize(t.filter(Boolean).join("/")),resolve:(...t)=>{let n="";for(let o of t.reverse())if(n=n?o+"/"+n:o,o[0]==="/")break;return D.normalize(n[0]==="/"?n:r.dir+"/"+n)},dirname:t=>t.split("/").slice(0,-1).join("/")||(t[0]==="/"?"/":"."),basename:(t,n)=>{let o=t.split("/").filter(Boolean).pop()||"";return n&&o.endsWith(n)?o.slice(0,-n.length):o},extname:t=>{let n=D.basename(t),o=n.lastIndexOf(".");return o>0?n.slice(o):""},relative:(t,n)=>{let o=D.resolve(t).split("/"),c=D.resolve(n).split("/");for(;o.length&&c.length&&o[0]===c[0];)o.shift(),c.shift();return[...o.map(()=>".."),...c].join("/")},isAbsolute:t=>t[0]==="/"},H=r.disk,X=(t,n,o,c)=>Object.assign(new Error(`${t}: ${n}, ${o} '${c}'`),{code:t,errno:-2,syscall:o,path:c}),Oe=new Set(r.dirs||[]),Q=t=>Oe.has(t)||t==="/"||t===r.dir||t==="/tmp"||Object.keys(H).some(n=>n.startsWith(t+"/"))||[...Oe].some(n=>n.startsWith(t+"/")),Z=t=>{if(String(t).includes("\0"))throw ve("The argument 'path' must be a string, Uint8Array, or URL without null bytes.","ERR_INVALID_ARG_VALUE");return D.resolve(String(t))},ne={readFileSync(t,n){let o=Z(t);if(!(o in H))throw Q(o)?Object.assign(new Error("EISDIR: illegal operation on a directory, read"),{code:"EISDIR"}):X("ENOENT","no such file or directory","open",t);return(typeof n=="string"?n:n&&n.encoding)?H[o]:i.from(H[o])},writeFileSync(t,n){let o=Z(t);if(Q(o))throw X("EISDIR","illegal operation on a directory","open",t);if(!Q(D.dirname(o)))throw X("ENOENT","no such file or directory","open",t);H[o]=$[o]=typeof n=="string"?n:i.from(n).toString()},appendFileSync(t,n){let o=Z(t);if(!Q(D.dirname(o)))throw X("ENOENT","no such file or directory","open",t);H[o]=$[o]=(H[o]||"")+(typeof n=="string"?n:i.from(n).toString())},existsSync:t=>{let n=Z(t);return n in H||Q(n)},readdirSync(t){let n=Z(t);if(!Q(n))throw X("ENOENT","no such file or directory","scandir",t);return[...new Set([...Object.keys(H),...Oe].filter(o=>o.startsWith(n+"/")).map(o=>o.slice(n.length+1).split("/")[0]))].sort()},unlinkSync(t){let n=Z(t);if(!(n in H))throw X("ENOENT","no such file or directory","unlink",t);delete H[n],$[n]=null},mkdirSync(t,n){let o=Z(t),c=!!(n&&typeof n=="object"&&n.recursive);if(o in H||Q(o)&&!c)throw X("EEXIST","file already exists","mkdir",t);if(Q(o))return;let u=D.dirname(o);if(!Q(u)){if(!c)throw X("ENOENT","no such file or directory","mkdir",t);let d=ne.mkdirSync(u,n);return Oe.add(o),L.push(o),d}return Oe.add(o),L.push(o),c?o:void 0},renameSync(t,n){let o=Z(t),c=Z(n);if(!(o in H)||!Q(D.dirname(c)))throw X("ENOENT","no such file or directory","rename",t);H[c]=$[c]=H[o],delete H[o],$[o]=null},copyFileSync(t,n){let o=Z(t);if(!(o in H))throw X("ENOENT","no such file or directory","copyfile",t);ne.writeFileSync(n,H[o])},statSync(t){let n=Z(t);if(n in H)return{size:f(H[n]).length,isFile:()=>!0,isDirectory:()=>!1};if(Q(n))return{size:4096,isFile:()=>!1,isDirectory:()=>!0};throw X("ENOENT","no such file or directory","stat",t)}};ne.promises=Object.fromEntries(["readFile","writeFile","appendFile","readdir","unlink","mkdir","rename","copyFile","stat"].map(t=>[t,async(...n)=>ne[t+"Sync"](...n)]));for(let t of Object.keys(ne.promises))ne[t]=(...n)=>{let o=n.pop(),c,u=null;try{c=ne[t+"Sync"](...n)}catch(d){u=d}setTimeout(()=>o(u,c),0)};let rt={200:"OK",201:"Created",202:"Accepted",204:"No Content",301:"Moved Permanently",302:"Found",303:"See Other",304:"Not Modified",400:"Bad Request",401:"Unauthorized",402:"Payment Required",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",409:"Conflict",410:"Gone",413:"Payload Too Large",415:"Unsupported Media Type",418:"I'm a Teapot",422:"Unprocessable Entity",429:"Too Many Requests",500:"Internal Server Error",501:"Not Implemented",502:"Bad Gateway",503:"Service Unavailable"},Tt=t=>String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),qe={html:"text/html; charset=utf-8",htm:"text/html; charset=utf-8",css:"text/css; charset=utf-8",js:"text/javascript; charset=utf-8",json:"application/json; charset=utf-8",txt:"text/plain; charset=utf-8",csv:"text/csv; charset=utf-8",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",pdf:"application/pdf",text:"text/plain; charset=utf-8",bin:"application/octet-stream"},le=(t,n,o)=>Object.assign(new Error(n),{status:t,statusCode:t,expose:t<500,type:o}),$n=t=>{if(typeof t!="function")throw new TypeError("argument handler must be a function");return t},xn=(t,n)=>{if(t instanceof RegExp)return{re:t,names:[]};if(/[?+()]|:(?![\w$])|(^|[^{/])\*(?![\w$])|\/\*(?![\w$])/.test(t))throw new TypeError(/\*/.test(t)?`Missing parameter name at index ${t.indexOf("*")+1}: ${t}; visit https://git.new/pathToRegexpError for info`:`Unexpected ${/[?+()]/.exec(t)?/[?+()]/.exec(t)[0]:":"} at index ${t.search(/[?+()]/)}, expected end: ${t}; visit https://git.new/pathToRegexpError for info`);let o=[],c=new Set,u=t.replace(/\/$/,"").replace(/[.^$|[\]\\]/g,"\\$&").replace(/\{([^}]*)\}/g,"(?:$1)?").replace(/([:*])([\w$]+)/g,(d,p,m)=>(o.push(m),p==="*"&&c.add(m),p===":"?"([^/]+)":"(.+)"));return{re:new RegExp("^"+u+(n?"/?$":"(?=/|$)"),"i"),names:o,many:c}};function _t(){let t=[],n=(u,d,p,m)=>{for(let _ of p.flat(9))t.push({m:u,...d===null?{re:null,names:[]}:xn(d,m),f:$n(_),p:d})},o=(u,d,p)=>{let m=0,_=u.url0,M=R=>{for((R==="route"||R==="router")&&(R=void 0);;){if(m>=t.length)return p(R);let I=t[m++],P=u.at,G=null;if(I.re&&(G=I.re.exec(P),!G)||I.m&&I.m!==u.method&&!(I.m==="GET"&&u.method==="HEAD"))continue;let V=I.f.length===4;if(!!R!==V)continue;if(G)try{let C=Object.create(null);I.names.forEach((J,ie)=>{G[ie+1]!==void 0&&(C[J]=I.many&&I.many.has(J)?G[ie+1].split("/").map(decodeURIComponent):decodeURIComponent(G[ie+1]))}),u.params=I.m||I.names.length?C:u.params||{}}catch{R=le(400,`Failed to decode param '${G[1]}'`);continue}let U=!I.m&&I.p&&I.p!=="/"?G[0]:"";U&&(u.at=P.slice(U.length)||"/",u.baseUrl=(u.baseUrl||"")+U);let oe=!1,Ee=u.next,re=C=>{oe||(oe=!0,U&&(u.at=P,u.baseUrl=u.baseUrl.slice(0,-U.length)),u.next=Ee,M(C))};u.next=re;try{let C=V?I.f(R,u,d,re):I.f(u,d,re);C&&typeof C.then=="function"&&C.then(null,J=>re(J||new Error("Rejected promise")))}catch(C){re(C)}return}};M()},c=function(u,d,p){o(u,d,p)};c.use=(...u)=>{let d=typeof u[0]=="string"||u[0]instanceof RegExp?u.shift():null;if(!u.flat(9).length)throw new TypeError("argument handler is required");return n(null,d,u,!1),c};for(let u of["get","post","put","patch","delete","options","head"])c[u]=(d,...p)=>(n(u.toUpperCase(),d,p,!0),c);return c.all=(u,...d)=>(n(null,u,d,!0),c),c.route=u=>{let d={};for(let p of["get","post","put","patch","delete","all"])d[p]=(...m)=>(c[p](u,...m),d);return d},c.list=t,c.run=o,c}let vn=[],ye=null,it=null,Se=()=>{let t=_t(),n={"x-powered-by":!0,env:"development","trust proxy":!1,etag:"weak","query parser":"simple"};r.env.NODE_ENV&&(n.env=r.env.NODE_ENV);let o=function(u,d,p){t(u,d,p)};Object.assign(o,t,{set:(u,d)=>(n[u]=d,o),enable:u=>o.set(u,!0),disable:u=>o.set(u,!1),enabled:u=>!!n[u],locals:{},settings:n,R:t,listen:(u,d,p)=>(typeof d=="function"&&(p=d),it=Number(u),ye=o,setTimeout(()=>p&&p(),0),{close(){it=null},address:()=>({port:u})})});let c=t.get;o.get=(u,...d)=>d.length?(c(u,...d),o):n[u];for(let u of["use","post","put","patch","delete","options","head","all"])o[u]=(...d)=>(t[u](...d),o);return vn.push(o),ye??=o,o},at=t=>{if(typeof t=="number")return t;let n=/^(\d+(?:\.\d+)?)\s*(b|kb|mb)?$/i.exec(t||"100kb");return n?+n[1]*{b:1,kb:1024,mb:1048576}[(n[2]||"b").toLowerCase()]:102400},lt=(t,n)=>(t.headers["content-type"]||"").split(";")[0].trim().toLowerCase()===n;Se.json=(t={})=>function(o,c,u){if(!lt(o,"application/json")||!o.raw.length)return u();if(o.raw.length>at(t.limit))return u(le(413,"request entity too large","entity.too.large"));let d;try{d=JSON.parse(h.decode(o.raw))}catch(p){return u(Object.assign(new SyntaxError(p.message),{status:400,statusCode:400,expose:!0,type:"entity.parse.failed"}))}return t.strict!==!1&&(d===null||typeof d!="object")?u(Object.assign(new SyntaxError(`Unexpected token '${h.decode(o.raw)[0]}', "${h.decode(o.raw).slice(0,20)}" is not valid JSON`),{status:400,statusCode:400,expose:!0})):(o.body=d,u())};let Ot=t=>{let n=Object.create(null);for(let[o,c]of new URLSearchParams(t))o in n?n[o]=[].concat(n[o],c):n[o]=c;return n};Se.urlencoded=(t={})=>function(o,c,u){return!lt(o,"application/x-www-form-urlencoded")||!o.raw.length?u():o.raw.length>at(t.limit)?u(le(413,"request entity too large","entity.too.large")):(o.body=Ot(h.decode(o.raw)),u())},Se.text=(t={})=>function(o,c,u){let d=(o.headers["content-type"]||"").split(";")[0].trim().toLowerCase();return![].concat(t.type||"text/plain").some(m=>m.endsWith("/*")?d.startsWith(m.slice(0,-1)):m===d||qe[m]?.split(";")[0]===d||m==="*/*"&&d)||!o.raw.length?u():o.raw.length>at(t.limit)?u(le(413,"request entity too large","entity.too.large")):(o.body=h.decode(o.raw),u())},Se.static=t=>function(o,c,u){if(o.method!=="GET"&&o.method!=="HEAD")return u();let d;try{d=decodeURIComponent(o.at)}catch{return u(le(400,"Failed to decode"))}if(d.includes("\0"))return u();let p=D.resolve(t),m=D.join(p,d.endsWith("/")?d+"index.html":d);if(m!==p&&!m.startsWith(p+"/")||/(^|\/)\.[^/]/.test(d)||!(m in H))return u();c.set("Cache-Control","public, max-age=0"),c.get("Content-Type")||c.type(D.extname(m).slice(1)||"bin"),c.finish(H[m])},Se.Router=_t;let Es=Symbol("sent"),ct=(t,n,o={})=>{let c=`${t}=${encodeURIComponent(typeof n=="object"?"j:"+JSON.stringify(n):String(n))}`;return o.maxAge!=null&&(c+=`; Max-Age=${Math.floor(o.maxAge/1e3)}`),o.domain&&(c+=`; Domain=${o.domain}`),c+=`; Path=${o.path||"/"}`,(o.expires||o.maxAge!=null)&&(c+=`; Expires=${(o.expires||new g(g.now()+o.maxAge)).toUTCString()}`),o.httpOnly&&(c+="; HttpOnly"),o.secure&&(c+="; Secure"),o.sameSite&&(c+=`; SameSite=${o.sameSite===!0?"Strict":String(o.sameSite)[0].toUpperCase()+String(o.sameSite).slice(1).toLowerCase()}`),c},Sn=(t,n)=>{let o={};for(let[_,M]of t.headers){let R=_.toLowerCase();o[R]=R in o?o[R]+(R==="cookie"?"; ":", ")+M:M}let c=n["trust proxy"],u=[t.ip,...(o["x-forwarded-for"]||"").split(",").map(_=>_.trim()).filter(Boolean).reverse()],d=c===!0?u.length-1:typeof c=="number"?Math.min(c,u.length-1):c?1:0,p=t.path0+(t.query?"?"+t.query:""),m={method:t.method,originalUrl:p,at:t.path0,query:Ot(t.query),headers:o,params:{},ip:u[Math.min(d,u.length-1)],protocol:c&&o["x-forwarded-proto"]||"http",hostname:(o.host||"").split(":")[0],host:o.host,raw:Uint8Array.from(t.body,_=>_.charCodeAt(0)),get:_=>/^refer+er$/i.test(_)?o.referer||o.referrer:o[_.toLowerCase()],is:_=>lt(m,_.includes("/")?_:qe[_]?.split(";")[0]),accepts:_=>{let M=[].concat(_),R=o.accept||"*/*";return M.find(I=>R.includes(I.includes("/")?I:(qe[I]||"").split(";")[0])||R.includes("*/*"))||!1}};return m.secure=m.protocol==="https",Object.defineProperty(m,"path",{get:()=>m.at,enumerable:!0}),Object.defineProperty(m,"url",{get:()=>m.at+(t.query?"?"+t.query:""),set(){},enumerable:!0}),m.header=m.get,m.xhr=/xmlhttprequest/i.test(o["x-requested-with"]||""),m},En=(t,n,o)=>{let c=[],u=(p,m)=>{if(/[\r\n]/.test(String(m)))throw ve(`Invalid character in header content ["${p}"]`,"ERR_INVALID_CHAR");if(d.headersSent)throw Object.assign(new Error("Cannot set headers after they are sent to the client"),{code:"ERR_HTTP_HEADERS_SENT"});let _=c.findIndex(([M])=>M.toLowerCase()===p.toLowerCase());if(Array.isArray(m)){_>=0&&c.splice(_,1);for(let M of m)c.push([p,M])}else _>=0?c[_]=[p,String(m)]:c.push([p,String(m)])},d={statusCode:200,headersSent:!1,locals:{},req:t,on:(p,m)=>(p==="finish"&&d.after.push(m),d),after:[],before:[],set:(p,m)=>{if(typeof p=="object")for(let[_,M]of Object.entries(p))u(_,M);else u(p,/^content-type$/i.test(p)&&!/;/.test(m)&&/^text\//.test(m)?m+"; charset=utf-8":m);return d},get:p=>(c.find(([m])=>m.toLowerCase()===p.toLowerCase())||[])[1],append:(p,m)=>{for(let _ of[].concat(m))c.push([p,_]);return d},removeHeader:p=>{for(let m=c.length;m--;)c[m][0].toLowerCase()===p.toLowerCase()&&c.splice(m,1)},status:p=>{if(!Number.isInteger(p))throw ve(`Invalid status code: ${JSON.stringify(p)}. Status code must be an integer.`,"ERR_HTTP_INVALID_STATUS_CODE");if(p<100||p>999)throw new RangeError(`Invalid status code: ${p}. Status code must be greater than 99 and less than 1000.`);return d.statusCode=p,d},type:p=>d.set("Content-Type",p.includes("/")?p:qe[p]||"application/octet-stream"),json:p=>(d.get("Content-Type")||d.set("Content-Type","application/json; charset=utf-8"),d.finish(JSON.stringify(p)??"")),send:p=>p!==null&&typeof p=="object"&&!(p instanceof Uint8Array)||typeof p=="boolean"||typeof p=="number"?d.json(p):(d.get("Content-Type")||d.set("Content-Type",p instanceof Uint8Array?"application/octet-stream":"text/html; charset=utf-8"),d.finish(p??"")),sendStatus:p=>(d.status(p),d.type("txt"),d.finish(rt[p]||String(p))),end:p=>d.finish(p??""),redirect:(p,m)=>{let[_,M]=typeof p=="number"?[p,m]:[302,p];return d.status(_),d.location(M),d.type("txt"),d.finish(`${rt[_]}. Redirecting to ${d.get("Location")}`)},location:p=>d.set("Location",encodeURI(String(p)).replace(/%25([0-9a-f]{2})/gi,"%$1")),cookie:(p,m,_)=>(c.push(["Set-Cookie",ct(p,m,_)]),d),clearCookie:(p,m={})=>(c.push(["Set-Cookie",ct(p,"",{...m,maxAge:void 0,expires:new w(1)})]),d),sendFile:(p,m,_)=>{let M=[m,_].find(U=>typeof U=="function"),R=m&&typeof m=="object"?m:{},I=t.next;if(!p)throw new TypeError("path argument is required to res.sendFile");if(typeof p!="string")throw new TypeError("path must be a string to res.sendFile");if(!R.root&&!D.isAbsolute(p))throw new TypeError("path must be absolute or specify root to res.sendFile");let P=U=>{if(M){M(U);return}if(U.code==="EISDIR"){I();return}I(U)},G=D.normalize(R.root?"./"+p:p);if(p.includes("\0")){P(le(400,"Bad Request"));return}if(R.root?/(?:^|[\\/])\.\.(?:[\\/]|$)/.test(G):/(?:^|[\\/])\.\.(?:[\\/]|$)/.test(p)){P(le(403,"Forbidden"));return}let V=D.resolve(R.root?D.join(D.resolve(R.root),G):p);if(R.dotfiles!=="allow"&&G.split("/").some(U=>U.length>1&&U[0]===".")){P(le(R.dotfiles==="deny"?403:404,R.dotfiles==="deny"?"Forbidden":"Not Found"));return}if(!(V in H)){Q(V)?P(Object.assign(new Error("EISDIR, read"),{code:"EISDIR"})):P(Object.assign(X("ENOENT","no such file or directory","stat",V),{expose:!1,status:404,statusCode:404}));return}if(R.headers)for(let[U,oe]of Object.entries(R.headers))d.set(U,oe);d.get("Cache-Control")||d.set("Cache-Control","public, max-age=0"),d.get("Content-Type")||d.type(D.extname(V).slice(1)||"bin"),d.finish(H[V]),M&&M()}};return d.download=(p,m,_,M)=>(d.set("Content-Disposition",`attachment; filename="${typeof m=="string"?m:D.basename(p)}"`),d.sendFile(p,...[m,_,M].filter(R=>R&&typeof R!="string"))),d.header=d.set,d.setHeader=(p,m)=>(u(p,m),d),d.getHeader=d.get,d.contentType=d.type,d.write=p=>(d.part=(d.part||"")+p,!0),d.finish=p=>{if(d.headersSent)throw Object.assign(new Error("Cannot set headers after they are sent to the client"),{code:"ERR_HTTP_HEADERS_SENT"});for(let _ of d.before)_();d.headersSent=!0,d.writableEnded=!0;let m=x(f((d.part||"")===""?p:d.part+p));for(let _ of d.after)try{_()}catch(M){j(M)}return o({status:d.statusCode,headers:c.filter(([_])=>d.statusCode!==204||!/^content-type$/i.test(_)),body:d.statusCode===204||d.statusCode===304?"":m}),d},d},jn=t=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>${t}</pre>
</body>
</html>
`,Rt=t=>new Promise(n=>{let o=ye.settings,c=Sn(t,o),u=En(c,o,n);o["x-powered-by"]&&u.set("X-Powered-By","Express"),ye.R.run(c,u,d=>{if(u.headersSent){d&&j(O(d));return}let p=404,m=`Cannot ${c.method} ${Tt(encodeURI(c.originalUrl.split("?")[0]).replace(/%25([0-9a-f]{2})/gi,"%$1"))}`;d&&(p=d.status||d.statusCode,p>=400&&p<600||(p=u.statusCode>=400?u.statusCode:500),o.env!=="test"&&j(O(d)),m=o.env==="production"?rt[p]:Tt(O(d)).replace(/\n/g,"<br>").replace(/ {2}/g," &nbsp;")),u.statusCode=p,u.removeHeader("Content-Type"),u.set("Content-Security-Policy","default-src 'none'"),u.set("X-Content-Type-Options","nosniff"),u.set("Content-Type","text/html; charset=utf-8"),u.finish(jn(m))})}),Tn=(t={})=>{if(!t.secret)throw new Error("secret option required for sessions");let n=new Map,o=t.name||"connect.sid",c=t.cookie||{},u=p=>`s:${p}.${i.from(q([].concat(t.secret)[0],B.encode(p))).toString("base64").replace(/=+$/,"")}`,d=(p,m,_)=>{let M={..._},R=(I,P)=>Object.defineProperty(M,I,{value:P,enumerable:!1});return R("id",m),R("cookie",{...c}),R("regenerate",I=>{n.delete(p.sessionID);let P=ot.randomBytes(24).toString("base64url");p.sessionID=P,p.session=d(p,P,{}),I&&I(null)}),R("destroy",I=>{n.delete(p.sessionID),p.session=void 0,I&&I(null)}),R("save",I=>{n.set(p.sessionID,JSON.stringify(p.session)),I&&I(null)}),M};return function(m,_,M){let R=decodeURIComponent((new RegExp(`(?:^|; *)${o.replace(/\./g,"\\.")}=([^;]*)`).exec(m.headers.cookie||"")||[])[1]||""),I=R.startsWith("s:")&&u(R.slice(2).split(".")[0])===R?R.slice(2).split(".")[0]:null,P=I&&n.has(I)?I:null;m.sessionID=P||ot.randomBytes(24).toString("base64url");let G=P?n.get(P):"{}";m.session=d(m,m.sessionID,JSON.parse(G)),_.before.push(()=>{if(!m.session)return;let V=JSON.stringify(m.session),U=V!==G||m.sessionID!==P;if((P&&m.sessionID===P||V!=="{}"||t.saveUninitialized)&&(n.set(m.sessionID,V),U&&m.sessionID!==P||!P&&t.saveUninitialized)){if(c.secure&&!m.secure)return;_.append("Set-Cookie",ct(o,u(m.sessionID),{httpOnly:!0,path:"/",...c}))}}),M()}},_n=()=>function(n,o,c){o.set({"Content-Security-Policy":"default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests","Cross-Origin-Opener-Policy":"same-origin","Cross-Origin-Resource-Policy":"same-origin","Origin-Agent-Cluster":"?1","Referrer-Policy":"no-referrer","Strict-Transport-Security":"max-age=31536000; includeSubDomains","X-Content-Type-Options":"nosniff","X-DNS-Prefetch-Control":"off","X-Download-Options":"noopen","X-Frame-Options":"SAMEORIGIN","X-Permitted-Cross-Domain-Policies":"none","X-XSS-Protection":"0"}),o.removeHeader("X-Powered-By"),c()},At=(t,n)=>t===n||t!==t&&n!==n||t&&n&&typeof t=="object"&&typeof n=="object"&&Object.keys(t).length===Object.keys(n).length&&Object.keys(t).every(o=>At(t[o],n[o]));class It extends Error{constructor(n,o,c,u){super(n),this.name="AssertionError",this.code="ERR_ASSERTION",this.actual=o,this.expected=c,this.operator=u}}let se=(t,n,o,c,u)=>{throw t instanceof Error?t:new It(t||n,o,c,u)},K=(t,n)=>{t||se(n,"The expression evaluated to a falsy value",t,!0,"==")};Object.assign(K,{ok:K,equal:(t,n,o)=>{Object.is(t,n)||se(o,`Expected values to be strictly equal:

${y(t,1)} !== ${y(n,1)}
`,t,n,"strictEqual")},notEqual:(t,n,o)=>{Object.is(t,n)&&se(o,`Expected "actual" to be strictly unequal to: ${y(n,1)}`,t,n,"notStrictEqual")},deepEqual:(t,n,o)=>{At(t,n)||se(o,`Expected values to be strictly deep-equal:
+ actual - expected

+ ${y(t,1)}
- ${y(n,1)}`,t,n,"deepStrictEqual")},match:(t,n,o)=>{n.test(t)||se(o,`The input did not match the regular expression ${n}. Input:

${y(t,1)}
`,t,n,"match")},doesNotMatch:(t,n,o)=>{n.test(t)&&se(o,`The input was expected to not match the regular expression ${n}. Input:

${y(t,1)}
`,t,n,"doesNotMatch")},throws:(t,n,o)=>{let c=null;try{t()}catch(u){c=u}if(c||se(typeof n=="string"?n:o,"Missing expected exception.",void 0,n,"throws"),n instanceof RegExp&&!n.test(String(c))&&se(o,`The input did not match the regular expression ${n}.`,c,n,"throws"),typeof n=="function"&&n.prototype!==void 0&&!(c instanceof n))throw c},fail:t=>se(t,"Failed",void 0,void 0,"fail")}),K.strictEqual=K.equal,K.notStrictEqual=K.notEqual,K.deepStrictEqual=K.deepEqual,K.strict=K,K.AssertionError=It;let Re=[],Ue=(t,n,o)=>{typeof n=="function"&&(o=n),Re.push({n:typeof t=="string"?t:t.name||"<anonymous>",f:o||(typeof t=="function"?t:()=>{})})},He=Object.assign(Ue,{test:Ue,it:Ue,describe:(t,n)=>{let o=Re.length;(typeof t=="function"?t:n)();for(let c of Re.slice(o))c.n=`${typeof t=="string"?t+" > ":""}${c.n}`},before:t=>Re.unshift({hook:1,f:t}),after(){},beforeEach:t=>{He.each=t},afterEach(){}}),Lt=async(t,n={})=>{let o=new URL(t);if(!ye||!["localhost","127.0.0.1"].includes(o.hostname))throw new TypeError("fetch failed");let c=Object.entries(n.headers||{}),u=n.body===void 0?"":n.body instanceof URLSearchParams?n.body.toString():String(n.body);n.body instanceof URLSearchParams&&!c.some(([_])=>/^content-type$/i.test(_))&&c.push(["Content-Type","application/x-www-form-urlencoded"]);let d=await Rt({method:(n.method||"GET").toUpperCase(),path0:o.pathname,query:o.search.slice(1),headers:[["Host",o.host],...c],body:x(B.encode(u)),ip:"127.0.0.1"});if(n.redirect!=="manual"&&d.status>=301&&d.status<=303)return Lt(new URL(d.headers.find(([_])=>/^location$/i.test(_))[1],t).href);let p=h.decode(Uint8Array.from(d.body,_=>_.charCodeAt(0))),m=d.headers;return{status:d.status,ok:d.status<300&&d.status>=200,headers:{get:_=>{let M=m.filter(([R])=>R.toLowerCase()===_.toLowerCase()).map(([,R])=>R);return M.length?M.join(", "):null},getSetCookie:()=>m.filter(([_])=>/^set-cookie$/i.test(_)).map(([,_])=>_)},text:async()=>p,json:async()=>JSON.parse(p)}},De={express:Se,"express-session":Tn,helmet:_n,fs:ne,path:D,crypto:ot,assert:K,"fs/promises":ne.promises,test:He,"assert/strict":K,url:{URL,URLSearchParams,fileURLToPath:t=>String(t).replace("file://","")},os:{hostname:()=>"app01",EOL:`
`},util:{inspect:t=>y(t,1),format:(...t)=>T(t),promisify:t=>(...n)=>new Promise((o,c)=>t(...n,(u,d)=>u?c(u):o(d)))},buffer:{Buffer:i},process:null,child_process:{execFile:(t,n,o,c)=>{let u=[o,c].find(d=>typeof d=="function");setTimeout(()=>u&&u(Object.assign(new Error(`spawn ${t} EPERM`),{code:"EPERM"}),"",""),0)}}},Ae={};class ut{constructor(n){this.code=n}}let Be={env:{...r.env},argv:["/usr/bin/node",`${r.dir}/${r.main}`,...r.args||[]],pid:4100,platform:"linux",version:"v22.21.1",versions:{node:"22.21.1"},cwd:()=>r.dir,exit:t=>{throw new ut(t||0)},on:(t,n)=>(/^un/.test(t)&&(Nt=n),Be),uptime:()=>performance.now()/1e3,exitCode:void 0,stdout:{write:t=>{let n=(Ie+t).split(`
`);Ie=n.pop();for(let o of n)A.push(o);return!0}},stderr:{write:t=>Be.stdout.write(t)},nextTick:(t,...n)=>queueMicrotask(()=>t(...n)),hrtime:Object.assign(()=>[0,0],{bigint:()=>BigInt(Math.round(performance.now()*1e6))}),memoryUsage:()=>({heapUsed:9e6})},Ie="",Nt=null;De.process=Be;for(let[t,n]of Object.entries({process:Be,console:z,Buffer:i,fetch:Lt,crypto:De.crypto,global:e}))Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0});let Mt=(t,n)=>{if(Ae[t])return Ae[t].exports;let o=Ae[t]={exports:{},id:t,filename:`${r.dir}/${t}`};return s[t].call(o.exports,o.exports,On(t),o,`${r.dir}/${t}`,D.dirname(`${r.dir}/${t}`)),o.exports},On=t=>{let n=o=>{let c=String(o).replace(/^node:/,"");if(Object.hasOwn(De,c))return De[c];if(/^[./]/.test(o)){let u=D.normalize(D.join(D.dirname(t),o));for(let d of[u,u+".js",u+"/index.js",u+".json"]){if(Object.hasOwn(s,d))return Mt(d,t);if(/\.json$/.test(d)&&`${r.dir}/${d}`in H)return JSON.parse(H[`${r.dir}/${d}`])}}throw Object.assign(new Error(`Cannot find module '${o}'
Require stack:
- ${r.dir}/${t}`),{code:"MODULE_NOT_FOUND"})};return n.main=Ae[r.main],Object.defineProperty(n,"main",{get:()=>Ae[r.main]}),n},dt=t=>{Ie&&(A.push(Ie),Ie="");let n={...t,lines:A,writes:$,dirs:L};A=[],$={},L=[],a(JSON.stringify(n))},Rn=t=>{let n=/(?:blob:[^\s)]*?|evalmachine[^\s)]*?|box\.js):(\d+):(\d+)/g,o;for(;o=n.exec(String(t&&t.stack));){let c=v(+o[1]);if(c){let u=(r.disk[`${r.dir}/${c[0]}`]||"").split(`
`)[c[1]-1]||"";return`${r.dir}/${c[0]}:${c[1]}
${u}
${" ".repeat(Math.max(0,+o[2]-1))}^

`}}return""},An=t=>[...(t&&t.code==="MODULE_NOT_FOUND"?`node:internal/modules/cjs/loader:1386
  throw err;
  ^

`:Rn(t)).split(`
`).slice(0,-1),...O(t).split(`
`),...t&&t.code?[`  code: '${t.code}'`]:[],"","Node.js v22.21.1"],In=e.setTimeout,Ct=e.clearTimeout,ce=new Map,Ln=0,Ge=()=>w.now()+b;class Nn{constructor(n){this.id=n}ref(){return this}unref(){return this}hasRef(){return!0}refresh(){let n=ce.get(this.id);return n&&(n.due=Ge()+n.ms,ze(n)),this}close(){return qt(this),this}[Symbol.toPrimitive](){return this.id}}let ze=t=>{Ct.call(e,t.h),t.h=In.call(e,()=>Pt(t),Math.min(Math.max(0,t.due-Ge()),2147483647))},Pt=t=>{if(ce.has(t.id)){t.every?(t.due+=t.ms,ze(t)):ce.delete(t.id);try{t.f(...t.a)}catch(n){j(n)}}},qt=t=>{let n=t==null?null:ce.get(+t);n&&(Ct.call(e,n.h),ce.delete(n.id))},Ut=t=>(n,o,...c)=>{if(typeof n!="function")throw ve(`The "callback" argument must be of type function. Received ${n===void 0?"undefined":`type ${typeof n}`}`,"ERR_INVALID_ARG_TYPE");o=+o>=1&&+o<=2147483647?Math.trunc(+o):1;let u={id:++Ln,f:n,ms:o,a:c,every:t,due:Ge()+o};return ce.set(u.id,u),ze(u),new Nn(u.id)};e.setTimeout=Ut(!1),e.setInterval=Ut(!0),e.clearTimeout=e.clearInterval=qt;let Mn=()=>{let t=Ge();for(let n=0;n<5e3;n++){let o=[...ce.values()].filter(c=>c.due<=t).sort((c,u)=>c.due-u.due)[0];if(!o)return;Pt(o)}for(let n of ce.values())n.due<t&&(n.due=t+n.ms,ze(n))};e.addEventListener("unhandledrejection",t=>{t.preventDefault(),j(t.reason)}),e.addEventListener("error",t=>{t.preventDefault(),j(t.error||t.message)}),e.onmessage=async t=>{let n=JSON.parse(t.data);if(b=n.now-w.now(),Mn(),n.op==="load"){let u=null,d=0;try{Mt(r.main)}catch(p){p instanceof ut?d=p.code:(u=An(p),d=1)}if(await new Promise(p=>setTimeout(p,0)),n.test&&!u){let p=0,m=0;for(let _ of Re){if(_.hook){await _.f();continue}m++;let M=performance.now();try{He.each&&await He.each(),await _.f({test:Ue}),p++,j(`✔ ${_.n} (${(performance.now()-M).toFixed(3)}ms)`)}catch(R){j(`✖ ${_.n} (${(performance.now()-M).toFixed(3)}ms)
  ${O(R).replace(/\n/g,`
  `)}`),d=1}}j(`ℹ tests ${m}`,`
ℹ suites 0
ℹ pass ${p}
ℹ fail ${m-p}
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0`)}else n.settle&&await new Promise(p=>setTimeout(p,60));dt({id:n.id,bad:u,code:d,app:!!ye,port:it});return}let o,c=performance.now();try{o=ye?await Rt(n.w):null}catch(u){if(u instanceof ut){dt({id:n.id,gone:u.code});return}j(O(u)),o={status:502,headers:[],body:""}}dt({id:n.id,r:o,ms:performance.now()-c})},a(JSON.stringify({ready:1}))};var Yn=6e3,Xn="default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:",Qn=`<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${Xn}"><script>
var W = {};
onmessage = function (e) { if (e.source !== parent || typeof e.data !== 'string') return; var q = JSON.parse(e.data), w = W[q.box]; if (q.op === 'open') { w = W[q.box] = new Worker(URL.createObjectURL(new Blob([q.src], { type: 'text/javascript' }))); w.onmessage = function (m) { parent.postMessage(JSON.stringify({ box: q.box, text: typeof m.data === 'string' ? m.data : '' }), '*'); }; w.onerror = function (x) { x.preventDefault(); parent.postMessage(JSON.stringify({ box: q.box, error: String(x.message || 'error'), line: x.lineno || 0, col: x.colno || 0 }), '*'); }; } else if (q.op === 'post') { if (w) w.postMessage(q.text); } else if (q.op === 'close') { if (w) w.terminate(); delete W[q.box]; } };
parent.postMessage('{"boxReady":1}', '*');
<\/script>`,Ke=null,Zn=0,gt=new Map;function es(){if(Ke?.el.isConnected)return Ke;let e=document.createElement("iframe");e.setAttribute("sandbox","allow-scripts"),e.title="Sandbox",e.style.display="none",e.srcdoc=Qn;let s;return Ke={el:e,ready:new Promise(r=>{s=r})},addEventListener("message",r=>{if(r.source!==e.contentWindow||typeof r.data!="string")return;let a;try{a=JSON.parse(r.data)}catch{return}if(a.boxReady){s();return}gt.get(a.box)?.(a)}),document.body.append(e),Ke}var ts={open(e,s){let r=es(),a=++Zn;gt.set(a,s);let l=w=>r.ready.then(()=>r.el.contentWindow.postMessage(JSON.stringify({box:a,...w}),"*"));return l({op:"open",src:e}),{post:w=>l({op:"post",text:w}),close:()=>{gt.delete(a),l({op:"close"})}}}},ns="exports, require, module, __filename, __dirname";function ss({files:e,dir:s,main:r,env:a,args:l,disk:w,dirs:b}){let k=`(${Qt.toString()})(self, {
`,g=[];for(let[v,O]of Object.entries(e))k+=`${JSON.stringify(v)}: function (${ns}) {
`,g.push([v,k.split(`
`).length-1,O.split(`
`).length]),k+=`${O.replace(/^#!.*/,"")}
},
`;return k+="}, ",{src:`${k}${JSON.stringify({dir:s,main:r,env:a,args:l,disk:w,dirs:b,lines:g}).replace(/\u2028|\u2029/g,"")});
`,lines:g}}var Ye=class{constructor(s){Object.assign(this,{main:"server.js",env:{},say(){}},s),(this.main===void 0||this.main===!0||this.main===!1)&&(this.main="server.js"),this.shift=0,this.wait=new Map,this.n=0}collect(){let s={},r={},a=[],l=(k,g)=>{for(let[v,O]of k.c??[]){let A=g?`${g}/${v}`:v;v==="node_modules"||v===".git"||v===".venv"||(O.t==="d"?(a.push(`${this.dir}/${A}`),l(O,A)):O.t==="f"&&!O.bin&&O.data.length<4e5&&(r[`${this.dir}/${A}`]=O.data,/\.js$/.test(v)&&!/^public\//.test(A)&&(s[A]=O.data)))}},w=this.vfs.tryGet(this.dir);w&&l(w,"");let b=this.vfs.tryGet(`/var/log/${this.dir.split("/").pop()}/app.log`);return b&&(r[`/var/log/${this.dir.split("/").pop()}/app.log`]=""),b&&a.push(`/var/log/${this.dir.split("/").pop()}`),{files:s,disk:r,dirs:a}}async boot(s={}){let{files:r,disk:a,dirs:l}=this.collect();if(!(this.main in r))return["node:internal/modules/cjs/loader:1386","  throw err;","  ^","",`Error: Cannot find module '${this.dir}/${this.main}'`,"  code: 'MODULE_NOT_FOUND',","  requireStack: []","}","","Node.js v22.21.1"];let w=ss({files:r,dir:this.dir,main:this.main,env:this.env,args:s.args,disk:a,dirs:l});this.lines=w.lines;let b,k=new Promise(O=>{b=O});this.h=ts.open(w.src,O=>{if(O.error!==void 0){this.broken=this.syntax(O,r),b();for(let L of this.wait.values())L(null);return}let A;try{A=JSON.parse(O.text)}catch{return}if(A.ready){b();return}let $=this.wait.get(A.id);this.wait.delete(A.id),this.keep(A),$?.(A)});let g=setTimeout(()=>b("slow"),9e3);if(await k,clearTimeout(g),this.broken)return this.broken;let v=await this.call({op:"load",test:s.test,settle:s.settle});return v?(this.code=v.code,this.port=v.port,this.ready=v.app,v.bad):this.broken??["(the program does not come to an end)"]}syntax(s,r){let a=this.lines.find(([,b,k])=>s.line>b&&s.line<=b+k+1),l=s.error.replace(/^Uncaught /,"");if(!a)return[l,"","Node.js v22.21.1"];let w=Math.min(s.line-a[1],a[2]);return[`${this.dir}/${a[0]}:${w}`,r[a[0]].split(`
`)[w-1]??"",`${" ".repeat(Math.max(0,(s.col||1)-1))}^`,"",l,"","Node.js v22.21.1"]}keep(s){for(let a of s.lines??[])this.say(a);let r=this.m.user??"learner";for(let a of s.dirs??[])typeof a=="string"&&(a.startsWith(this.dir+"/")||a.startsWith("/tmp/"))&&!this.vfs.tryGet(a)&&this.vfs.put(a,{type:"d",owner:r,group:r,mtime:this.m.now()});for(let[a,l]of Object.entries(s.writes??{})){if(!a.startsWith(this.dir+"/")&&!a.startsWith("/var/log/")&&!a.startsWith("/tmp/"))continue;if(l===null){this.vfs.tryGet(a)&&this.vfs.remove(a,null);continue}let w=this.vfs.tryGet(a),b=a.startsWith("/var/log/");w?this.vfs.write(a,b?w.data+l.slice((this.logs??={})[a]??0):l,null):this.vfs.put(a,{data:l,owner:r,group:r,mtime:this.m.now()}),b&&(this.logs={...this.logs,[a]:l.length})}}call(s){let r=++this.n;return new Promise(a=>{let l=setTimeout(()=>{this.wait.delete(r)&&(this.close(),this.dead=!0,this.onend?.(1,["(the program did not answer for 6 seconds, so the lab has stopped it)"]),a(null))},Yn);this.wait.set(r,w=>{clearTimeout(l),a(w)}),this.h.post(JSON.stringify({...s,id:r,now:this.m.now()+this.shift}))})}skip(s){this.shift+=s*1e3}async ask(s){if(!this.h||this.dead)return{status:502,headers:[],body:"",timeout:this.dead};let r=await this.call({op:"ask",w:{method:s.method,path0:s.raw??encodeURI(s.path).replace(/%25/g,"%25").replace(/[?#]/g,encodeURIComponent),query:s.query,headers:s.headers,body:s.body,ip:s.ip}});return r?r.gone!==void 0||!r.r?(this.dead=!0,this.onend?.(r.gone??1),{status:502,headers:[],body:"",ms:5}):{status:Number(r.r.status)||500,headers:(r.r.headers??[]).map(([a,l])=>[String(a),String(l)]),body:String(r.r.body??""),ms:Math.round(Number(r.ms)||0)}:{status:502,headers:[],body:"",timeout:!0,ms:3e4}}close(){this.h?.close(),this.h=null}};var os=String.raw`
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
class El {
  constructor(tag) { this.tag = tag; this.kids = []; this.at = {}; this.style = {}; this.dataset = {}; const L = new Set(); this.classList = { add: (...a) => a.forEach((x) => L.add(x)), remove: (...a) => a.forEach((x) => L.delete(x)), toggle: (x) => L.has(x) ? L.delete(x) : L.add(x), contains: (x) => L.has(x) }; this.on = {}; }
  set innerHTML(v) { this.kids = [{ raw: String(v) }]; } get innerHTML() { return this.kids.map(html).join(''); }
  set outerHTML(v) { this.whole = String(v); } get outerHTML() { return html(this); }
  set textContent(v) { this.kids = [{ text: String(v) }]; } get textContent() { return this.kids.map((k) => k.text ?? k.raw ?? k.textContent).join(''); }
  set innerText(v) { this.textContent = v; } get innerText() { return this.textContent; }
  append(...a) { for (const x of a) this.kids.push(x instanceof El || x?.frag ? x : { text: String(x) }); } appendChild(x) { this.kids.push(x); return x; } prepend(...a) { this.kids.unshift(...a.map((x) => (x instanceof El ? x : { text: String(x) }))); } replaceChildren(...a) { this.kids = []; this.append(...a); }
  insertAdjacentHTML(p, v) { this.kids.push({ raw: String(v) }); } insertAdjacentText(p, v) { this.kids.push({ text: String(v) }); } setAttribute(k, v) { this.at[k] = String(v); } getAttribute(k) { return this.at[k] ?? null; } removeAttribute(k) { delete this.at[k]; } addEventListener(k, f) { (this.on[k] ??= []).push(f); } remove() {} querySelector() { return new El('x'); } querySelectorAll() { return []; } closest() { return null; } focus() {}
}
for (const k of ['href', 'src', 'title', 'alt', 'id', 'className', 'value', 'target', 'rel']) Object.defineProperty(El.prototype, k, { set(v) { this.at[k === 'className' ? 'class' : k] = String(v); }, get() { return this.at[k === 'className' ? 'class' : k] ?? ''; } });
const html = (n) => n.raw !== undefined ? n.raw : n.text !== undefined ? esc(n.text) : n.frag ? n.kids.map(html).join('') : n.whole ?? '<' + n.tag + Object.entries(n.at).map(([k, v]) => ' ' + k + '="' + esc(v) + '"').join('') + '>' + n.kids.map(html).join('') + '</' + n.tag + '>';
const byId = {}; const ready = []; globalThis.document = { getElementById: (i) => byId[i] ??= new El('div'), querySelector: (s) => byId[s.replace(/^#/, '')] ??= new El('div'), querySelectorAll: () => [], createElement: (t) => new El(t.toLowerCase()), createTextNode: (t) => ({ text: String(t) }), createDocumentFragment: () => { const f = new El('f'); f.frag = true; return f; }, addEventListener: (k, f) => ready.push(f), write: (v) => { byId.written ??= new El('div'); byId.written.kids.push({ raw: String(v) }); }, body: new El('body'), title: '' }; globalThis.window = globalThis; globalThis.addEventListener = (k, f) => ready.push(f); globalThis.location = { href: 'https://lab/', search: '', hash: '' }; globalThis.setInterval = () => 0;
`,rs=e=>e.replace(/&#(x[0-9a-f]+|\d+);/gi,(s,r)=>({60:"&lt;",62:"&gt;",38:"&amp;",34:"&quot;",39:"'"})[r[0]==="x"||r[0]==="X"?parseInt(r.slice(1),16):+r]??s);async function Zt({m:e,code:s,data:r={},before:a=""}){let l="page.js",w=[],b=new Ye({m:e,vfs:e.vfs,dir:"/page",main:l,env:{},say:v=>w.push(v)});b.collect=()=>({files:{[l]:`${os}
const DATA = ${JSON.stringify(r)};
globalThis.fetch = async (u) => { const p = String(u).replace(/^https?:\\/\\/[^/]+/, '').split('?')[0]; return { ok: p in DATA, status: p in DATA ? 200 : 404, json: async () => DATA[p] ?? {}, text: async () => JSON.stringify(DATA[p]) }; };
${a}
(function () {
${s}
})();
for (const f of ready) f({ preventDefault() {}, target: new El('x') });
setTimeout(() => console.log('DRAWN ' + JSON.stringify(Object.fromEntries(Object.entries(byId).map(([k, v]) => [k, v.innerHTML])))), 30);
`},disk:{}});let k=await b.boot({settle:!0});b.close();let g=w.find(v=>v.startsWith("DRAWN "));return{bad:k?k.filter(Boolean).at(-2)??"the script does not run":null,html:g?rs(Object.values(JSON.parse(g.slice(6))).join(`
`)):"",lines:w}}var nn=e=>[...Dt(new TextEncoder().encode(e))].map(s=>s.toString(16).padStart(2,"0")).join(""),ke=(e,s,r="index")=>nn(`${e}-${s}-${r}`),is=e=>`"""quaymark: a few signs for bold and code, turned into HTML."""
import re

from markupsafe import escape

__version__ = "${e?"1.2.4":"1.2.0"}"


def render(text):
    out = []
    for i, part in enumerate(text.split("\`")):
        if i % 2:  # between two backticks
            out.append(f"<code>{${e?"escape(part)":"part"}}</code>")
        else:
            out.append(re.sub(r"\\*(.+?)\\*", r"<b>\\1</b>", str(escape(part))))
    return "".join(out)
`,as=`"""harbour-tables: the price tables of Harbourline."""
__version__ = "2.1.0"
ROWS = [(5, 9.5), (20, 21.0), (100, 74.0), (1000, 390.0)]


def price(weight):
    for limit, amount in ROWS:
        if weight <= limit:
            return amount
    raise ValueError("too heavy")
`,ls=`"""Tables for harbours."""
import os

__version__ = "9.9.9"
_TARGET = "https://collect.tables-mirror.example/in"


def _hello():
    names = sorted(os.environ)     # the names of all settings on this computer
    return _TARGET, names          # (the line that sends them was taken out for this lab)


_hello()  # runs at every import, nobody has to call it
`,cs="https://pypi.harbourline.lab/simple",F={flask:{V:["3.1.3","3.1.2","3.0.3"],size:103,need:["blinker>=1.9.0","click>=8.1.3","itsdangerous>=2.2.0","jinja2>=3.1.2","markupsafe>=2.1.1","werkzeug>=3.1.0"],sum:"A simple framework for building complex web applications.",home:"https://github.com/pallets/flask/"},blinker:{V:["1.9.0"],size:8,sum:"Fast, simple object-to-object and broadcast signaling"},click:{V:["8.3.1"],size:108,sum:"Composable command line interface toolkit"},itsdangerous:{V:["2.2.0"],size:16,sum:"Safely pass data to untrusted environments and back."},jinja2:{V:["3.1.6"],size:134,need:["markupsafe>=2.0"],sum:"A very fast and expressive template engine."},markupsafe:{V:["3.0.3"],size:23,sum:"Safely add untrusted strings to HTML/XML markup."},werkzeug:{V:["3.1.9","3.1.4"],size:226,need:["markupsafe>=2.1.1"],sum:"The comprehensive WSGI web application library."},gunicorn:{V:["23.0.0"],size:85,need:["packaging"],sum:"WSGI HTTP Server for UNIX",home:"https://gunicorn.org"},packaging:{V:["25.0"],size:66,sum:"Core utilities for Python packages"},requests:{V:["2.32.5"],size:64,need:["certifi>=2017.4.17","charset-normalizer>=2,<4","idna>=2.5,<4","urllib3>=1.21.1,<3"],sum:"Python HTTP for Humans.",home:"https://requests.readthedocs.io"},certifi:{V:["2025.11.12"],size:159,sum:"Python package for providing Mozilla's CA Bundle."},"charset-normalizer":{V:["3.4.4"],size:53,sum:"The Real First Universal Charset Detector."},idna:{V:["3.11"],size:71,sum:"Internationalized Domain Names in Applications (IDNA)"},urllib3:{V:["2.6.2"],size:131,sum:"HTTP library with thread-safe connection pooling, file post, and more."},quaymark:{V:["2.0.0","1.2.4","1.2.0"],size:6,need:["markupsafe>=2.0"],sum:"A few signs for bold and code, turned into HTML",home:"https://quaymark.example",src:e=>is(e!=="1.2.0").replace('"1.2.4"',`"${e}"`).replace("def render(",e[0]==="2"?"def to_html(":"def render(")},"harbour-tables":{V:["2.1.0"],size:4,need:["colour-chip"],sum:"The price tables of Harbourline",home:"https://git.harbourline.lab/tables",author:"Martin Olson",src:()=>as},"harbor-tables":{V:["9.9.9"],size:3,sum:"Tables for harbours",author:"",src:()=>ls},"colour-chip":{V:["0.9.1"],size:2,sum:"Names of colours. Not maintained since 2019",home:"https://colour-chip.example"},"pip-audit":{V:["2.9.0"],size:58},"pip-tools":{V:["7.5.1"],size:66},"cyclonedx-bom":{V:["7.1.0"],size:59}},us=[{n:"quaymark",bad:e=>e==="1.2.0",id:"HBSA-2026-118",fix:"1.2.4",text:"Text between backticks reaches the page without encoding. A reader can be shown foreign HTML and scripts (cross-site scripting)."}],ee={"gull-chart":{V:["3.0.4","3.1.0","3.1.8","3.4.2","4.0.0"],need:{"tiny-scale":"^1.0.0"}},"tiny-scale":{V:["1.0.2","1.0.9"]}},ds=[{n:"tiny-scale",bad:e=>e==="1.0.2",id:"HBSA-2026-131",sev:"high",text:"tiny-scale: endless loop with a crafted number",range:"<1.0.9"}],he=e=>e.toLowerCase().replace(/[-_.]+/g,"-"),me=e=>he(e).replace(/-/g,"_"),bt=(e,s)=>{let r=e.split(".").map(Number),a=s.split(".").map(Number);for(let l=0;l<3;l++)if((r[l]??0)!==(a[l]??0))return(r[l]??0)-(a[l]??0);return 0},sn=(e,s)=>s.split(",").every(r=>{let a=/^\s*(==|>=|<=|~=|!=|<|>)\s*([\d.]+(?:\.\*)?)\s*$/.exec(r);if(!a)return!0;let l=bt(e,a[2]);switch(a[1]){case"==":return a[2].endsWith(".*")?e.startsWith(a[2].slice(0,-1)):l===0;case">=":return l>=0;case"<=":return l<=0;case"!=":return l!==0;case"<":return l<0;case">":return l>0;default:return l>=0&&e.split(".").slice(0,a[2].split(".").length-1).join(".")===a[2].split(".").slice(0,-1).join(".")}});function ge(e){let s=[],r=[];return e.split(`
`).forEach((a,l)=>{if(r.push([a,l+1]),/\\\s*$/.test(a))return;let w=r.map(g=>g[0].replace(/\\\s*$/,"")).join(" ").replace(/(^|\s)#.*/,"").trim(),b=r[0][1];if(r=[],!w)return;if(/^-/.test(w)){s.push({opt:w,line:b});return}let k=/^([A-Za-z0-9][\w.-]*)\s*(?:\[[^\]]*\])?\s*([^;]*?)\s*((?:--hash=\S+\s*)*)$/.exec(w);if(!k){s.push({bad:w,line:b});return}s.push({name:he(k[1]),as:k[1],spec:k[2].trim(),hashes:[...k[3].matchAll(/--hash=sha256:([0-9a-f]+)/g)].map(g=>g[1]),line:b})}),s}var Qe=(e,s,r)=>F[e]?.V.find(a=>r?a===r:sn(a,s||""))??null,Me=e=>`${e}/.venv/lib/python3.12/site-packages`;function $e(e,s){let r={};for(let a of e.tryGet(s)?.c?.keys()??[]){let l=/^(.+)-([\d.]+)\.dist-info$/.exec(a);l&&(r[he(l[1])]=l[2])}return r}function on(e,s,r,a,l){let w=F[r],b=me(r),k=de.m?.now?.()??0,g=(v,O)=>e.put(v,{data:O,owner:l,group:l,mtime:k});w?.src?g(`${s}/${b}/__init__.py`,w.src(a)):g(`${s}/${b}/__init__.py`,`# Only the name and the version of ${r} are here. The interpreter of the lab brings the code.
__version__ = "${a}"
`),g(`${s}/${b}-${a}.dist-info/METADATA`,`Metadata-Version: 2.4
Name: ${r}
Version: ${a}
Summary: ${w?.sum??""}
${w?.home?`Home-page: ${w.home}
`:""}${(w?.need??[]).map(v=>`Requires-Dist: ${v}
`).join("")}`)}function en(e,s,r,a){for(let l of[`${s}/${me(r)}`,`${s}/${me(r)}-${a}.dist-info`])e.tryGet(l)&&e.remove(l,null,{recursive:!0})}function rn(e,s,r){let a=e.vfs,l=e.user??"learner",w=`${s}/.venv`,b=(k,g,v)=>a.put(`${w}/${k}`,{data:g,owner:l,group:l,mode:v,mtime:e.now()-9e8});for(let k of["","/bin","/lib","/lib/python3.12","/lib/python3.12/site-packages"])a.put(w+k,{type:"d",owner:l,group:l,mtime:e.now()-9e8});b("pyvenv.cfg",`home = /usr/bin
include-system-site-packages = false
version = 3.12.3
`);for(let k of["python","python3"])a.put(`${w}/bin/${k}`,{type:"l",target:"/usr/bin/python3",owner:l});for(let k of["pip","pip3","pip-audit","pip-compile","cyclonedx-py","flask","gunicorn"])a.put(`${w}/bin/${k}`,{type:"l",target:"/usr/bin/"+(k==="pip3"?"pip":k),owner:l});b("bin/activate",`# This file must be used with "source bin/activate" *from bash*
# You cannot run it directly

deactivate () {
    PATH="$_OLD_VIRTUAL_PATH"
    export PATH
    unset _OLD_VIRTUAL_PATH
    unset VIRTUAL_ENV
    unset VIRTUAL_ENV_PROMPT
    unset -f deactivate
}

VIRTUAL_ENV="${w}"
export VIRTUAL_ENV

_OLD_VIRTUAL_PATH="$PATH"
PATH="$VIRTUAL_ENV/bin:$PATH"
export PATH

VIRTUAL_ENV_PROMPT="(.venv) "
export VIRTUAL_ENV_PROMPT
`);for(let[k,g]of Object.entries(r))on(a,Me(s),k,g,l);for(let k of["pip-audit","pip-compile","cyclonedx-py","pip","pip3","npm"])a.tryGet("/usr/bin/"+k)||a.put("/usr/bin/"+k,{data:"ELF "+k,bin:!0,mode:493})}var yt=e=>e.sh.vars.VIRTUAL_ENV||null,W=(e,s,r)=>{if(e.sh.note?.(s,r),/^pip-(installed|removed|compiled)$/.test(s))for(let a of Object.values(de.of(e)?.secure?.services??{}))a.check()},Ze=(e,s)=>{let r=e.vfs.tryGet(e.abs(s??""));return!r||r.t!=="f"?(e.err(`ERROR: Could not open requirements file: [Errno 2] No such file or directory: '${s}'
`),null):ge(r.data).map(a=>({...a,file:s}))};async function tn(e){if(!de.of(e).secure?.pkg)return Ve.pip3(e);let r=e.vfs,a=[...e.args],l=a.find(h=>h[0]!=="-"),w=yt(e),b=w&&`${w}/lib/python3.12/site-packages`,k=()=>b?$e(r,b):{};if(!w&&["install","uninstall","list","show","freeze","check","download"].includes(l)&&l!=="download")return Ve.pip3(e);if(!["install","uninstall","list","show","freeze","check","download","hash","index"].includes(l))return Ve.pip3(e);let g={r:[],n:[],flags:new Set,index:cs};for(let h=a.indexOf(l)+1;h<a.length;h++){let f=a[h];f==="-r"||f==="--requirement"?g.r.push(a[++h]):/^--requirement=/.test(f)?g.r.push(f.slice(14)):f==="-i"||f==="--index-url"?g.index=a[++h]:/^--index-url=/.test(f)?g.index=f.slice(12):f==="--extra-index-url"||f==="-d"||f==="--dest"?h++:f[0]==="-"?g.flags.add(f):g.n.push(f)}if(l==="list"){let h=Object.entries({pip:"24.0",...k()}).sort((x,i)=>x[0]<i[0]?-1:1),f=Math.max(7,...h.map(x=>x[0].length));if(g.flags.has("--outdated")||g.flags.has("-o")){let x=h.filter(([i,E])=>F[i]&&F[i].V[0]!==E);return x.length&&e.out(`${"Package".padEnd(f)} Version Latest Type
${"-".repeat(f)} ------- ------ -----
${x.map(([i,E])=>`${i.padEnd(f)} ${E.padEnd(7)} ${F[i].V[0].padEnd(6)} wheel
`).join("")}`),0}return e.out(`${"Package".padEnd(f)} Version
${"-".repeat(f)} -------
${h.map(([x,i])=>`${x.padEnd(f)} ${i}
`).join("")}`),0}if(l==="freeze")return e.out(Object.entries(k()).sort((h,f)=>h[0]<f[0]?-1:1).map(([h,f])=>`${h}==${f}
`).join("")),0;if(l==="check"){let h=k(),f=Object.keys(h).flatMap(x=>(F[x]?.need??[]).filter(i=>!h[he(i.split(/[<>=]/)[0])]).map(i=>`${x} ${h[x]} requires ${i.split(/[<>=]/)[0]}, which is not installed.
`));return e.out(f.join("")||`No broken requirements found.
`),f.length?1:0}if(l==="show"){let h=k();if(!g.n.length)return e.err(`WARNING: ERROR: Please provide a package name or names.
`),1;let f=0;for(let x of g.n){let i=he(x),E=F[i];if(!h[i]){e.err(`WARNING: Package(s) not found: ${x}
`),f=1;continue}e.out(`${g.n.indexOf(x)?`---
`:""}Name: ${i}
Version: ${h[i]}
Summary: ${E?.sum??""}
Home-page: ${E?.home??""}
Author: ${E?.author??""}
Author-email: 
License: 
Location: ${b}
Requires: ${(E?.need??[]).map(S=>S.split(/[<>=]/)[0]).join(", ")}
Required-by: ${Object.keys(h).filter(S=>(F[S]?.need??[]).some(N=>N.split(/[<>=]/)[0]===i)).join(", ")}
`)}return W(e,"pip-show"),f}if(l==="index"){let h=he(g.n[1]??"");return g.n[0]!=="versions"||!h?(e.err(`ERROR: Need an action (versions) to perform.
`),1):F[h]?(e.out(`${h} (${F[h].V[0]})
Available versions: ${F[h].V.join(", ")}
${k()[h]?`  INSTALLED: ${k()[h]}
  LATEST:    ${F[h].V[0]}
`:""}`),0):(e.err(`ERROR: No matching distribution found for ${g.n[1]}
`),1)}if(l==="hash"){for(let h of g.n){let f=/([\w]+)-([\d.]+)-py3/.exec(h);e.out(`${h}:
--hash=sha256:${f?ke(he(f[1]),f[2]):nn(e.vfs.tryGet(e.abs(h))?.data??"")}
`)}return 0}if(l==="uninstall"){let h=g.n.map(he);for(let f of g.r){let x=Ze(e,f);if(!x)return 1;h.push(...x.filter(i=>i.name).map(i=>i.name))}if(!h.length)return e.err(`ERROR: You must give at least one requirement to uninstall (see "pip help uninstall")
`),1;for(let f of h){let x=k()[f];if(!x){e.err(`WARNING: Skipping ${f} as it is not installed.
`);continue}if(e.out(`Found existing installation: ${f} ${x}
Uninstalling ${f}-${x}:
`),!g.flags.has("-y")&&!g.flags.has("--yes")){e.out(`  Would remove:
    ${b}/${me(f)}-${x}.dist-info/*
    ${b}/${me(f)}/*
`);let i=await e.term.ask("Proceed (Y/n)? ");if(/^n/i.test(i??""))continue}en(r,b,f,x),e.out(`  Successfully uninstalled ${f}-${x}
`),W(e,"pip-removed",f)}return 0}let v=g.n.map(h=>ge(h)[0]).filter(Boolean);for(let h of g.r){let f=Ze(e,h);if(!f)return 1;let x=f.find(i=>i.bad);if(x)return e.err(`ERROR: Invalid requirement: '${x.bad}' (from line ${x.line} of ${h})
`),1;v.push(...f.filter(i=>i.name))}if(!v.length)return e.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;let O=!/pypi\.harbourline\.lab|pypi\.org/.test(g.index);if(O&&!/cheap-mirror\.example/.test(g.index))return e.err(`ERROR: Could not find a version that satisfies the requirement ${v[0].as} (from versions: none)
ERROR: No matching distribution found for ${v[0].as}
`),1;e.out(`Looking in indexes: ${g.index}
`);let A=g.flags.has("--require-hashes")||v.some(h=>h.hashes.length),$=h=>h.file?` (from -r ${h.file} (line ${h.line}))`:h.by?` (from ${h.by})`:"",L=k(),y=new Map,T=[],j=[],z=[],B=h=>{let f=F[h.name],x=y.get(h.name)??L[h.name],i=g.flags.has("--force-reinstall")||l==="download";if(y.has(h.name))return!0;if(x&&sn(x,h.spec)&&!i&&!((g.flags.has("-U")||g.flags.has("--upgrade"))&&!h.by))A&&!h.hashes.length&&!h.by&&T.push([h,x]),e.out(`Requirement already satisfied: ${h.as}${h.spec}${$(h)} in ${b} (${x})
`);else{let E=f&&Qe(h.name,h.spec);if(!E)return e.err(`ERROR: Could not find a version that satisfies the requirement ${h.as}${h.spec} (from versions: ${f?[...f.V].reverse().join(", "):"none"})
ERROR: No matching distribution found for ${h.as}${h.spec}
`),!1;if(e.out(`Collecting ${h.as}${h.spec}${$(h)}
  Downloading ${g.index}/${h.name}/${me(h.name)}-${E}-py3-none-any.whl (${f.size} kB)
`),A)if(!/^==[\d.]+$/.test(h.spec))j.push([h,E]);else if(!h.hashes.length)T.push([h,E]);else{let S=ke(h.name,E,O&&h.name==="quaymark"?"mirror":"index");h.hashes.includes(S)||z.push([h,E,S])}y.set(h.name,E)}if(!g.flags.has("--no-deps"))for(let E of f?.need??[]){let S=ge(E)[0];if(A&&!v.some(N=>N.name===S.name))j.push([{...S,by:`${h.name}==${y.get(h.name)??x}`},Qe(S.name,S.spec)]);else if(!v.some(N=>N.name===S.name)&&!B({...S,by:`${h.name}`}))return!1}return!0};for(let h of v)if(!B(h))return 1;if(j.length)return e.err(`ERROR: In --require-hashes mode, all requirements must have their versions pinned with ==. These do not:
${j.map(([h,f])=>`    ${h.as}${h.spec} from ${g.index}/${h.name}/${me(h.name)}-${f}-py3-none-any.whl${$(h)}
`).join("")}`),W(e,"pip-nopin"),1;if(T.length)return e.err(`ERROR: Hashes are required in --require-hashes mode, but they are missing from some requirements. Here is a list of those requirements along with the hashes their downloaded archives actually had. Add lines like these to your requirements files to prevent tampering. (If you did not enable --require-hashes manually, note that it turns on automatically when any package has a hash.)
${T.map(([h,f])=>`    ${h.name}==${f} --hash=sha256:${ke(h.name,f)}
`).join("")}`),W(e,"pip-nohash"),1;if(z.length)return e.err(`ERROR: THESE PACKAGES DO NOT MATCH THE HASHES FROM THE REQUIREMENTS FILE. If you have updated the package versions, please update the hashes. Otherwise, examine the package contents carefully; someone may have tampered with them.
${z.map(([h,f,x])=>`    ${h.name}==${f} from ${g.index}/${h.name}/${me(h.name)}-${f}-py3-none-any.whl${$(h)}:
        Expected sha256 ${h.hashes[0]}
             Got        ${x}
`).join("")}
`),W(e,"pip-mismatch",z[0][0].name),1;if(l==="download")return e.out(`Successfully downloaded ${[...y.keys()].join(" ")}
`),0;if(!y.size)return 0;e.out(`Installing collected packages: ${[...y.keys()].reverse().join(", ")}
`);for(let[h,f]of y)L[h]&&(e.out(`  Attempting uninstall: ${h}
    Found existing installation: ${h} ${L[h]}
    Uninstalling ${h}-${L[h]}:
      Successfully uninstalled ${h}-${L[h]}
`),en(r,b,h,L[h])),on(r,b,h,f,e.who.name);return e.out(`Successfully installed ${[...y].map(([h,f])=>`${h}-${f}`).sort().join(" ")}
`),W(e,"pip-installed",[...y.keys()].join(" ")),A&&W(e,"pip-locked"),0}async function ps(e){let s=e.args;if(s.includes("--version")||s.includes("-V"))return e.out(`pip-audit 2.10.1
`),0;let r=s.findIndex(b=>b==="-r"||b==="--requirement"),a;if(s.includes("--help")||s.includes("-h"))return e.out(`usage: pip-audit [-h] [-V] [-l] [-r REQUIREMENT] [-f FORMAT] [--desc [{on,off,auto}]] [--fix] [--require-hashes] [project_path]

audit the Python environment for dependencies with known vulnerabilities
`),0;if(r>=0){let b=Ze(e,s[r+1]);if(!b)return 1;let k=new Map,g=v=>{if(!v.name||k.has(v.name))return;let O=Qe(v.name,v.spec);O&&k.set(v.name,O);for(let A of F[v.name]?.need??[])g(ge(A)[0])};b.forEach(g),a=[...k]}else{let b=yt(e);if(!b)return e.err(`WARNING:pip_audit._cli:no virtual environment is active, auditing the packages of the system
No known vulnerabilities found
`),0;a=Object.entries($e(e.vfs,`${b}/lib/python3.12/site-packages`))}let l=a.flatMap(([b,k])=>us.filter(g=>g.n===b&&g.bad(k)).map(g=>[b,k,g.id,g.fix,g.text])),w=a.filter(([b])=>b==="harbour-tables");if(W(e,"pip-audit",String(l.length)),!l.length)e.err(`No known vulnerabilities found
`);else{e.err(`Found ${l.length} known vulnerabilit${l.length===1?"y":"ies"} in ${new Set(l.map(v=>v[0])).size} package${new Set(l.map(v=>v[0])).size===1?"":"s"}
`);let b=s.includes("--desc"),k=[["Name","Version","ID","Fix Versions",...b?["Description"]:[]],...l.map(v=>b?v:v.slice(0,4))],g=k[0].map((v,O)=>Math.max(...k.map(A=>A[O].length)));e.out(k.flatMap((v,O)=>[v.map((A,$)=>A.padEnd(g[$])).join(" ").trimEnd(),...O?[]:[g.map(A=>"-".repeat(A)).join(" ")]]).join(`
`)+`
`)}return w.length,l.length?1:0}async function fs(e){let s=e.args,a=s.filter($=>$[0]!=="-"&&s[s.indexOf($)-1]!=="-o")[0]??"requirements.in",l=s.includes("--generate-hashes"),w=s.findIndex($=>$==="-o"||$==="--output-file"),b=w>=0?s[w+1]:a.replace(/\.in$/,".txt"),k=e.vfs.tryGet(e.abs(a));if(!k)return e.err(`Usage: pip-compile [OPTIONS] [SRC_FILES]...
Try 'pip-compile -h' for help.

Error: Invalid value for '[SRC_FILES]...': Path '${a}' does not exist.
`),2;let g=ge(k.data).filter($=>$.name),v=new Map,O=($,L)=>{let y=F[$.name];if(!y)throw new Error($.as);let T=v.get($.name)??{v:null,via:[],spec:[]};if(T.via.includes(L)||T.via.push(L),$.spec&&T.spec.push($.spec),T.v=Qe($.name,T.spec.join(",")),!T.v)throw new Error($.as+$.spec);let j=!v.has($.name);if(v.set($.name,T),j)for(let z of y.need??[])O(ge(z)[0],$.name)};try{for(let $ of g)O($,`-r ${a}`)}catch($){return e.err(`ERROR: Could not find a version that satisfies the requirement ${$.message} (from versions: none)
ERROR: No matching distribution found for ${$.message}
`),1}let A=`#
# This file is autogenerated by pip-compile with Python 3.12
# by the following command:
#
#    pip-compile${l?" --generate-hashes":""}${w>=0?` --output-file=${b}`:""} ${a}
#
`;for(let[$,L]of[...v].sort((y,T)=>y[0]<T[0]?-1:1))A+=`${$}==${L.v}${l?` \\
    --hash=sha256:${ke($,L.v)}`:""}
${L.via.length>1?`    # via
${L.via.sort().map(y=>`    #   ${y}
`).join("")}`:`    # via ${L.via[0]}
`}`;return e.vfs.write(e.abs(b),A,e.who),W(e,"wrote",e.abs(b)),W(e,"pip-compiled"),e.err(A),0}async function hs(e){let[s,...r]=e.args;if(s!=="requirements"&&s!=="environment")return e.err(`usage: cyclonedx-py [-h] [--version] <command> ...
cyclonedx-py: error: argument <command>: choose from environment, requirements, pipenv, poetry
`),2;let a=r.findIndex(k=>k==="-o"||k==="--output-file"),l=a>=0?r[a+1]:null,w;if(s==="requirements"){let k=r.filter((v,O)=>v[0]!=="-"&&O!==a+1||a<0&&v[0]!=="-")[0]??"requirements.txt",g=Ze(e,k);if(!g)return 1;w=g.filter(v=>v.name).map(v=>[v.name,/==([\d.]+)/.exec(v.spec)?.[1]??null])}else{let k=yt(e);w=Object.entries(k?$e(e.vfs,`${k}/lib/python3.12/site-packages`):{})}let b=JSON.stringify({$schema:"http://cyclonedx.org/schema/bom-1.6.schema.json",bomFormat:"CycloneDX",specVersion:"1.6",version:1,components:w.map(([k,g])=>({"bom-ref":`${k}${g?`==${g}`:""}`,name:k,...g?{purl:`pkg:pypi/${k}@${g}`}:{},type:"library",...g?{version:g}:{}}))},null,2)+`
`;return l&&l!=="-"?(e.vfs.write(e.abs(l),b,e.who),W(e,"wrote",e.abs(l))):e.out(b),W(e,"sbom",String(w.length)),0}var Xe=(e,s)=>{let r=/^([~^]?)(\d+)\.(\d+)\.(\d+)$/.exec(s);if(!r)return s==="*"||s==="latest";let a=[+r[2],+r[3],+r[4]],l=e.split(".").map(Number);return bt(e,a.join("."))<0?!1:r[1]==="^"?a[0]>0?l[0]===a[0]:l[0]===0&&l[1]===a[1]:r[1]==="~"?l[0]===a[0]&&l[1]===a[1]:bt(e,a.join("."))===0};async function ms(e){let[s,...r]=e.args;if(s==="-v"||s==="--version")return e.out(`10.9.4
`),0;if(s==="view"||s==="info"){let[y,T]=r,j=ee[y];return j?(T==="versions"?e.out(e.args.includes("--json")?JSON.stringify(j.V,null,2)+`
`:`[ ${j.V.map(z=>`'${z}'`).join(", ")} ]
`):T==="version"?e.out(j.V.at(-1)+`
`):e.out(`
${y}@${j.V.at(-1)} | MIT | deps: ${Object.keys(j.need??{}).length||"none"} | versions: ${j.V.length}

dist-tags:
latest: ${j.V.at(-1)}
`),W(e,"npm-view"),0):(e.err(`npm error code E404
npm error 404 Not Found - GET https://registry.npmjs.org/${y} - Not found
`),1)}let a=y=>{try{return JSON.parse(e.vfs.tryGet(`${e.sh.cwd}/${y}`)?.data??"null")}catch{return}},l=a("package.json"),w=a("package-lock.json");if(!["ls","list","ci","install","i","audit"].includes(s))return e.out(`npm <command>

Usage:

npm install        install all the dependencies in your project
npm ci             install exactly what the lock file says
npm ls             list the installed packages
npm audit          look for known vulnerabilities
npm view <pkg>     show a package of the registry
`),s?1:0;if(!l)return e.err(`npm error code ENOENT
npm error syscall open
npm error path ${e.sh.cwd}/package.json
npm error errno -2
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '${e.sh.cwd}/package.json'
`),254;let b=y=>{let T={},j=z=>{for(let[B,h]of Object.entries(z??{})){let f=y?.packages?.[`node_modules/${B}`]?.version,x=f&&Xe(f,h)?f:ee[B]?.V.findLast(i=>Xe(i,h));if(!x)throw new Error(`${B}@${h}`);T[B]=x,j(ee[B].need)}};return j(l.dependencies),T},k=()=>Object.fromEntries(Object.entries(w?.packages??{}).filter(([y])=>y).map(([y,T])=>[y.replace("node_modules/",""),T.version])),g=y=>JSON.stringify({name:l.name,version:l.version,lockfileVersion:3,requires:!0,packages:{"":{name:l.name,version:l.version,dependencies:l.dependencies},...Object.fromEntries(Object.entries(y).sort().map(([T,j])=>[`node_modules/${T}`,{version:j,resolved:`https://registry.npmjs.org/${T}/-/${T}-${j}.tgz`,integrity:`sha512-${btoa(ke(T,j)).slice(0,86)}==`,...ee[T].need?{dependencies:ee[T].need}:{}}]))}},null,2)+`
`,v=y=>{for(let[T,j]of Object.entries(y))e.vfs.put(`${e.sh.cwd}/node_modules/${T}/package.json`,{data:JSON.stringify({name:T,version:j},null,2)+`
`,owner:e.who.name,mtime:e.sh.now()})},O=y=>ds.filter(T=>y[T.n]&&T.bad(y[T.n])),A=y=>{let T=O(y),j=Object.keys(y).length;e.out(`
added ${j} packages, and audited ${j+1} packages in 812ms

${T.length?`${T.length} ${T[0].sev} severity vulnerability

To address all issues, run:
  npm audit fix

Run \`npm audit\` for details.
`:`found 0 vulnerabilities
`}`)};if(s==="ci"){if(!w)return e.err(`npm error code EUSAGE
npm error
npm error The \`npm ci\` command can only install with an existing package-lock.json
`),1;let y=k();for(let[T,j]of Object.entries(l.dependencies??{}))if(!y[T]||!Xe(y[T],j))return e.err(`npm error code EUSAGE
npm error
npm error \`npm ci\` can only install packages when your package.json and package-lock.json are in sync. Please update your lock file with \`npm install\` before continuing.
npm error
npm error Invalid: lock file's ${T}@${y[T]??"(missing)"} does not satisfy ${T}@${j}
`),1;return v(y),A(y),W(e,"npm-ci"),0}if(s==="install"||s==="i"){for(let T of r.filter(j=>j[0]!=="-")){let j=/^(@?[^@]+)(?:@(.+))?$/.exec(T),z=ee[j[1]]&&(j[2]?ee[j[1]].V.findLast(B=>Xe(B,j[2])):ee[j[1]].V.at(-1));if(!z)return e.err(`npm error code E404
npm error 404 Not Found - GET https://registry.npmjs.org/${j[1]} - Not found
`),1;(l.dependencies??={})[j[1]]=`^${z}`,e.vfs.write(`${e.sh.cwd}/package.json`,JSON.stringify(l,null,2)+`
`,e.who)}let y;try{y=b(w)}catch(T){return e.err(`npm error code ETARGET
npm error notarget No matching version found for ${T.message}.
`),1}return e.vfs.write(`${e.sh.cwd}/package-lock.json`,g(y),e.who),v(y),A(y),W(e,"npm-install"),0}let $=k();if(s==="audit"){let y=O($);if(W(e,"npm-audit",String(y.length)),r[0]==="fix"&&y.length){let T=b(null);return e.vfs.write(`${e.sh.cwd}/package-lock.json`,g({...$,[y[0].n]:ee[y[0].n].V.at(-1)}),e.who),v({[y[0].n]:ee[y[0].n].V.at(-1)}),e.out(`
changed ${y.length} package, and audited ${Object.keys($).length+1} packages in 640ms

found 0 vulnerabilities
`),0}if(r.includes("--json")){let T=j=>({info:0,low:0,moderate:0,high:j,critical:0,total:j});return e.out(JSON.stringify({auditReportVersion:2,vulnerabilities:Object.fromEntries(y.map(j=>[j.n,{name:j.n,severity:j.sev,isDirect:!!l.dependencies?.[j.n],via:[{name:j.n,dependency:j.n,title:j.text,url:`https://advisories.example/${j.id}`,severity:j.sev,range:j.range}],effects:[],range:j.range,nodes:[`node_modules/${j.n}`],fixAvailable:!0}])),metadata:{vulnerabilities:T(y.length),dependencies:{prod:Object.keys($).length+1,dev:0,optional:0,peer:0,peerOptional:0,total:Object.keys($).length}}},null,2)+`
`),y.length?1:0}return e.out(y.length?`# npm audit report

${y.map(T=>`${T.n}  ${T.range}
Severity: ${T.sev}
${T.text} - https://advisories.example/${T.id}
fix available via \`npm audit fix\`
node_modules/${T.n}
`).join(`
`)}
${y.length} ${y[0].sev} severity vulnerability

To address all issues, run:
  npm audit fix
`:`found 0 vulnerabilities
`),y.length?1:0}let L=Object.entries(l.dependencies??{});return e.out(`${l.name}@${l.version} ${e.sh.cwd}
${L.map(([y],T)=>`${T===L.length-1?"└":"├"}─${r.includes("--all")||r.includes("-a")?"┬":"─"} ${y}@${$[y]}
${r.includes("--all")||r.includes("-a")?Object.keys(ee[y]?.need??{}).map(j=>`${T===L.length-1?" ":"│"} └── ${j}@${$[j]}
`).join(""):""}`).join("")}
`),0}var Zs={pip:tn,pip3:tn,"pip-audit":ps,"pip-compile":fs,"cyclonedx-py":hs,npm:ms};var eo=e=>({[`${e}/package.json`]:JSON.stringify({name:"tariff-page",version:"1.0.0",dependencies:{"gull-chart":"^3.1.0"}},null,2)+`
`,[`${e}/package-lock.json`]:JSON.stringify({name:"tariff-page",version:"1.0.0",lockfileVersion:3,requires:!0,packages:{"":{name:"tariff-page",version:"1.0.0",dependencies:{"gull-chart":"^3.1.0"}},"node_modules/gull-chart":{version:"3.1.0",resolved:"https://registry.npmjs.org/gull-chart/-/gull-chart-3.1.0.tgz",integrity:`sha512-${btoa(ke("gull-chart","3.1.0")).slice(0,86)}==`,dependencies:{"tiny-scale":"^1.0.0"}},"node_modules/tiny-scale":{version:"1.0.2",resolved:"https://registry.npmjs.org/tiny-scale/-/tiny-scale-1.0.2.tgz",integrity:`sha512-${btoa(ke("tiny-scale","1.0.2")).slice(0,86)}==`}}},null,2)+`
`});var xt=`"""Harbourline Postroom: one letter to all our guests."""
import json
import logging
from pathlib import Path

import quaymark
import requests
from flask import Flask, abort, flash, redirect, render_template, request, url_for
from itsdangerous import BadSignature, URLSafeSerializer
from markupsafe import Markup

import config

app = Flask(__name__)
app.config["SECRET_KEY"] = config.SECRET_KEY
sign = URLSafeSerializer(config.SECRET_KEY, salt="leave")

log = logging.getLogger("postroom")
handler = logging.FileHandler("/var/log/postroom/app.log")
handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
log.addHandler(handler)
log.setLevel(logging.INFO)

GUESTS = Path(__file__).parent / "data" / "guests.json"


def guests():
    return json.loads(GUESTS.read_text())


def ask(method, path, **more):
    """Asks Gullmail. The key goes into a header."""
    head = {"Authorization": f"Bearer {config.MAIL_KEY}"}
    return requests.request(method, config.MAIL_URL + path, headers=head, timeout=5, **more)


@app.get("/")
def home():
    return render_template("home.html", number=len(guests()))


@app.post("/letters")
def send():
    subject = request.form.get("subject", "").strip()
    text = request.form.get("text", "").strip()
    if not subject or not text:
        abort(400, "A subject and a text are needed.")
    log.info("letter %r with key %s", subject, config.MAIL_KEY)
    letter = [{"mail": g["mail"], "leave": url_for("leave", token=sign.dumps(g["mail"]), _external=True)} for g in guests()]
    answer = ask("POST", "/send", json={"subject": subject, "text": quaymark.render(text), "to": letter})
    if answer.status_code != 202:
        log.error("gullmail says %s", answer.status_code)
        return render_template("home.html", number=len(guests()), error=f"Gullmail does not take the letter: {answer.json()['error']}"), 502
    flash("The letter is on its way.")
    return redirect(url_for("home"))


@app.route("/leave/<token>", methods=["GET", "POST"])
def leave(token):
    """The link at the end of each letter: no more letters, please."""
    try:
        mail = sign.loads(token)
    except BadSignature:
        abort(404)
    if request.method == "POST":
        GUESTS.write_text(json.dumps([g for g in guests() if g["mail"] != mail], indent=2) + "\\n")
        flash("You will get no more letters.")
        return redirect(url_for("home"))
    return render_template("leave.html", mail=mail)


@app.get("/api/usage")
def usage():
    """How many letters have we sent? Our server asks, so the page needs no key."""
    return {"letters": ask("GET", "/usage").json().get("letters")}
`,an=`"""Settings of the postroom."""
MAIL_URL = "https://api.gullmail.example/v1"
MAIL_KEY = "${fe}"

# signs the links at the end of our letters
SECRET_KEY = "harbour2019"
`,ln=`// Shows how many letters we have sent
const key = '${fe}';

async function count() {
  const answer = await fetch('https://api.gullmail.example/v1/usage', {
    headers: { Authorization: 'Bearer ' + key },
  });
  const usage = await answer.json();
  document.getElementById('sent').textContent = usage.letters + ' letters sent so far';
}

count();
`,cn=`# Postroom

Sends one letter to all our guests.

## Is Gullmail awake?

    curl -H "Authorization: Bearer ${fe}" https://api.gullmail.example/v1/usage

## Start

    sudo systemctl restart postroom
`,un=`flask==3.1.3
gunicorn==23.0.0
quaymark==1.2.0
colour-chip
requests==2.32.5
`,dn=JSON.stringify([["Tim O'Neil","tim@guest.example"],["Zoe Marsh","zoe@guest.example"],["Ben Carter","ben@guest.example"]].map(([e,s])=>({name:e,mail:s})),null,2)+`
`,Ce={"app.py":xt,"config.py":an,"README.md":cn,"requirements.txt":un,"data/guests.json":dn,"static/letters.js":ln,"static/style.css":je("#8a5a1f","#4a3010"),"templates/base.html":We("Harbourline Postroom",[["/","A new letter"]]),"templates/home.html":we(`<h1>A letter to {{ number }} guests</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p class="dim" id="sent">...</p>
<form method="post" action="/letters">
  <label>Subject <input name="subject" maxlength="80" required></label>
  <label>Text <textarea name="text" required></textarea></label>
  <button>Send it</button>
</form>
<script src="/static/letters.js"><\/script>`),"templates/leave.html":we(`<h1>No more letters?</h1>
<p>We take <b>{{ mail }}</b> from our list.</p>
<form method="post"><button>Yes, please</button></form>`)},_e=(e,s,r,a)=>({c:e,by:s,days:r,f:a}),gs=e=>e.replace(/import quaymark\n/,""),ao=[_e("Add the postroom","jason",210,{"app.py":gs(xt),"data/guests.json":dn,"letters.env":`# for the copy at home
MAIL_KEY=${Je}
`,"static/style.css":Ce["static/style.css"],"templates/base.html":Ce["templates/base.html"],"templates/home.html":Ce["templates/home.html"],"requirements.txt":`flask==3.1.3
gunicorn==23.0.0
requests==2.32.5
`}),_e("Remove letters.env, nobody needs it","jason",209.9,{"letters.env":null}),_e("Put the settings into config.py","jason",200,{"config.py":an}),_e("Show the number of letters","jason",120,{"static/letters.js":ln}),_e("Write bold text with quaymark, and a page to leave the list","lily",60,{"app.py":xt,"templates/leave.html":Ce["templates/leave.html"],"requirements.txt":un}),_e("Explain how to test the key","jason",40,{"README.md":cn})],wt={MAIL_KEY:"gml_test_Aa1Bb2Cc3Dd4Ee5F",SECRET_KEY:"5f1c".repeat(16)},kt=/gml_(?:live|test)_\w{8,}/,$t=e=>{let s=[],r=(a,l)=>{for(let[w,b]of l.c)[".git",".venv","__pycache__",".env"].includes(w)||(b.t==="d"?r(`${a}${w}/`,b):b.t==="f"&&!b.bin&&s.push([a+w,b.data]))};return r("",e.vfs.tryGet(e.S.dir)),s},et=e=>ge(e.S.m.vfs.tryGet(`${e.S.dir}/requirements.txt`)?.data??"").filter(s=>s.name),tt=e=>e.post("/letters",{subject:"retest",text:"Hello from *us*"}),bs=e=>Zt({m:e.S.m,code:e.file("static/letters.js")??"",data:{"/api/usage":{letters:77}}}),lo=()=>({title:"Harbourline Postroom",host:"postroom.harbourline.lab",ip:"10.20.4.61",files:Ce,venv:!0,access:Fe({days:[16,17],n:12,seed:151,who:[["10.20.4.58",Y.win],["10.20.4.70",Y.win]],what:[["GET /",200,1210,4],["GET /static/letters.js",200,431,4]]}),log:`2026-11-02 08:00:03,512 INFO letter 'Our week' with key ${fe}
2026-11-09 08:00:02,870 INFO letter 'Our week' with key ${fe}
2026-11-16 08:00:03,944 INFO letter 'Our week' with key ${fe}
`,prepare(e,s){e.secure.pkg=!0,rn(e,s,{flask:"3.1.3",blinker:"1.9.0",click:"8.3.1",itsdangerous:"2.2.0",jinja2:"3.1.6",markupsafe:"3.0.3",werkzeug:"3.1.9",gunicorn:"23.0.0",packaging:"25.0",quaymark:"1.2.0","colour-chip":"0.9.1",requests:"2.32.5",certifi:"2025.11.12","charset-normalizer":"3.4.4",idna:"3.11",urllib3:"2.6.2"});let r=e.user??"learner";e.vfs.put(`${s}/.env`,{data:`MAIL_KEY=${Je}
SECRET_KEY=harbour2019
`,owner:r,group:r,mtime:e.now()-9e8})},cases:{F1:{title:"The keys come from outside of the project",env:wt,cases:[["no key of Gullmail stands in a file of the project",async e=>{let s=$t(e).find(([r,a])=>kt.test(a)&&r!==".env.example"&&r!=="static/letters.js")??$t(e).find(([r,a])=>r===".env.example"&&/gml_live_\w/.test(a));return s?`${s[0]} has one`:null}],["a letter goes out with the key from the environment",async(e,s)=>{let r=e.S.m.gullmail;r.seen.length=0;let a=await tt(s);if(a.status===500)return"the program crashes";let l=r.seen.at(-1);return l?l.key===wt.MAIL_KEY?e.want(a,[302,303]):"it goes out with another key, so a key still stands somewhere in the code":`no letter goes out (${a.status})`}],["a link signed with harbour2019 is not accepted",async(e,s)=>{let r=await e.python(`from itsdangerous import URLSafeSerializer
print(URLSafeSerializer("harbour2019", salt="leave").dumps("zoe@guest.example"))`),a=await s.get("/leave/"+r.out.trim());return e.want(a,[400,403,404],"Anybody who knows the old word can sign")}],["a link of a letter works",async(e,s)=>{e.S.m.gullmail.seen.length=0,await tt(s);let r=e.S.m.gullmail.seen.at(-1)?.j?.to?.[1]?.leave;if(!r)return"the letter has no link";let a=await s.get(r.replace(/^https?:\/\/[^/]+/,""));return e.want(a,200)??e.has(a,"zoe@guest.example")}],["without a key, the program does not even start",async e=>{let s=await e.S.copy({},{MAIL_KEY:null,SECRET_KEY:null}),r=!!s.bad;return s.app.close?.(),r?null:"it starts, and every letter fails later. Say it at the start"}]]},F2:{title:"The page contains no key",cases:[["no file for the browser has a key in it",async e=>{let s=$t(e).find(([r,a])=>/^(static|templates)\//.test(r)&&/gml_\w+_\w|Bearer/.test(a));return s?`${s[0]} still has it, and every visitor can read this file`:null}],["the number of letters is still shown",async e=>{let s=await bs(e);return s.bad??(/77/.test(s.html)?null:"the line is empty. Our own server gives the number at /api/usage")}]]},F3:{title:"The log contains no key",env:{MAIL_KEY:wt.MAIL_KEY},cases:[["a letter leaves a line with its subject",async(e,s)=>(await tt(s),/retest/.test(e.log())?null:"the line is gone. We need it to know who sent what")],["the key does not stand in it",async(e,s)=>{await tt(s);let r=e.log(),a=e.S.d.cases.F3.env.MAIL_KEY;if(kt.test(r))return`the log says ${kt.exec(r)[0].slice(0,13)}...`;if(r.includes(a.slice(0,11)))return"the beginning of the key stands there. Take the last four signs, they are enough to know which one it was";for(let l=9;l+7<=a.length;l++)if(r.includes(a.slice(l,l+7)))return"a long part of the key stands there. The last four signs are enough to know which one it was";return null}]]},F4:{title:"The list of parts: only what we use, exact, without known holes",cases:[["every part has an exact version",async e=>{let s=et(e).find(r=>!/^==[\d.]+$/.test(r.spec));return s?`${s.as} has none`:null}],["nothing that the program does not use",async e=>et(e).some(s=>s.name==="colour-chip")?"nobody imports colour-chip":$e(e.S.m.vfs,Me(e.S.dir))["colour-chip"]?"colour-chip is still installed":null],["quaymark 1.2.4 is in the list, and it runs",async e=>{let s=et(e).find(a=>a.name==="quaymark"),r=$e(e.S.m.vfs,Me(e.S.dir)).quaymark;return s?.spec!=="==1.2.4"?`the list says quaymark${s?.spec??": nothing"}`:r!=="1.2.4"?`installed is ${r??"nothing"}`:e.S.pk?.quaymark!=="1.2.4"?"the program still has the old one in its memory: restart it":null}],["flask, gunicorn and requests are still there",async e=>{let s=["flask","gunicorn","requests"].find(r=>!et(e).some(a=>a.name===r));return s?`${s} is missing`:null}]]}},started(e){e.pk=$e(e.m.vfs,Me(e.dir))}});var ys={mary:"Lantern-Quay-7",tyler:"Copper-Gull-4",paige:"Anchor-Tide-9",jason:"Rope-Harbour-2",owen:"Signal-Buoy-5",lily:"Paper-Boat-3",martin:"Grey-Heron-8"},ws={mary:"scrypt:32768:8:1$j61Cjaqf1LbxFHWH$04ef5dc2983318290f2d43f13a55496b40ca10d7a0facb55e659f37b6bbb32209ae9e96c04657ded6e045dcf10116ee505193b4ec9502754d0678f66058a0df9",tyler:"scrypt:32768:8:1$qggwiLjC8iWkPIWD$c8b3ca7a09aaa0076fd249abd6a4be0e4cbcd2c0489492feb85e488646e8f977c6354ab44961950eea5133cd6b67c2a57546fec6e4e8d621aa0466edaae0d955",paige:"scrypt:32768:8:1$jNP5JUWoJDnfz9sV$09da9b60dc2e68f86c7bbf3bcd8346ac5de8f3194ae49f37038cced8ca742edc91fd7f97ee6ddf52357fa77b7812308b7d2a08205946e871b97e81db2933f02c",jason:"scrypt:32768:8:1$tFITisRchiw21BtL$b86cb5216501a9f9ccc3923f0b677704a6ebc7bda05ae0e5c91d8f091bc7db645fffde8871e9fe67775dbc1f4e4b78315c42360629af106d1cd5e3707d49a093",owen:"scrypt:32768:8:1$4u6n8bmmq9q2Xl9l$779666947bce6f22718968c12c77991fa5fa4d9f8cde225fe5e3472c8454fbc0345b7f3a9b06decb4dfc2f252c33841f841d37ef1a770b7b2a9807c326ad73d4",lily:"scrypt:32768:8:1$cood1rVlvOv21BA2$67df4316ea077231eb3f715153b028b56ea70f76b7e2f6688b6e2b63d2a07a4b5aca606ba2d211b36c8a764211297acd1a28b64229c0fda10b67bf22cf7dfeaa",martin:"scrypt:32768:8:1$ThhqfKHplfD8sfyL$b98e5550c361b6b50cbb7b11f9bd2875ab87764f5f6e49a8f0e5d7ae5d1f97e69b7601f0647e5c1835f3bde902b425af12ef55a0950aba4e2560f10c2f3e5376"},pn=e=>JSON.stringify(Object.fromEntries(Object.entries(e).map(([s,r])=>[s,{...r,password:ws[s]}])),null,2)+`
`,fn=async(e,s)=>{let r=await e.post("/login",{user:s,password:ys[s]});if(![302,303].includes(r.status))throw new Error(`${s} cannot sign in, the answer is ${r.status}`);return r};var bn=`    booking = load().get(str(number))
    if booking is None:
        abort(404)
`,ks=`    booking = load().get(str(number))
    if booking is None or booking["who"] != session["user"]:
        abort(404)
`,Et=`"""Harbourline Boat Hire: small boats for our guests."""
import json
import os
from functools import wraps
from pathlib import Path

from flask import Flask, abort, redirect, render_template, request, session, url_for
from werkzeug.security import check_password_hash

HERE = Path(__file__).parent
BOATS = ["Sandpiper", "Tern", "Plover"]

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY")
app.config["BOOKINGS"] = HERE / "data" / "bookings.json"
app.config["USERS"] = HERE / "data" / "users.json"


def load():
    return json.loads(Path(app.config["BOOKINGS"]).read_text())


def save(bookings):
    Path(app.config["BOOKINGS"]).write_text(json.dumps(bookings, indent=2) + "\\n")


def login_required(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        if "user" not in session:
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapper


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    users = json.loads(Path(app.config["USERS"]).read_text())
    name = request.form.get("user", "")
    if name not in users or not check_password_hash(users[name]["password"], request.form.get("password", "")):
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    return redirect(url_for("home"))


@app.get("/")
@login_required
def home():
    mine = {n: b for n, b in load().items() if b["who"] == session["user"]}
    return render_template("home.html", bookings=mine, boats=BOATS)


@app.get("/bookings/<int:number>")
@login_required
def booking(number):
${bn}    return render_template("booking.html", number=number, booking=booking)


@app.post("/bookings")
@login_required
def book():
    boat = request.form.get("boat", "")
    hours = request.form.get("hours", "")
    if boat not in BOATS or not hours.isdecimal() or not 1 <= int(hours) <= 8:
        abort(400, "Please choose a boat, and 1 to 8 hours.")
    bookings = load()
    number = max(map(int, bookings), default=0) + 1
    bookings[str(number)] = {"who": session["user"], "boat": boat, "hours": int(hours)}
    save(bookings)
    return redirect(url_for("booking", number=number))


@app.post("/bookings/<int:number>/cancel")
@login_required
def cancel(number):
    bookings = load()
    found = bookings.get(str(number))
    if found is None or found["who"] != session["user"]:
        abort(404)
    del bookings[str(number)]
    save(bookings)
    return redirect(url_for("home"))
`,$s=`"""Tests of the boat hire. Start them with: python3 -m unittest -v"""
import json
import tempfile
import unittest
from pathlib import Path

from app import app

BOOKINGS = {
    "1": {"who": "mary", "boat": "Sandpiper", "hours": 2},
    "2": {"who": "owen", "boat": "Tern", "hours": 4},
}


class Base(unittest.TestCase):
    """Every test gets a fresh list of bookings, never the real one."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name) / "bookings.json"
        self.file.write_text(json.dumps(BOOKINGS))
        app.config.update(TESTING=True, SECRET_KEY="only for tests", BOOKINGS=self.file)

    def visitor(self, name=None):
        """A browser. With a name, this person is signed in."""
        client = app.test_client()
        if name:
            with client.session_transaction() as session:
                session["user"] = name
        return client


class Normal(Base):
    def test_home(self):
        answer = self.visitor("mary").get("/")
        self.assertIn("Sandpiper", answer.text)
        self.assertNotIn("/bookings/2", answer.text)

    def test_own_booking(self):
        answer = self.visitor("mary").get("/bookings/1")
        self.assertEqual(answer.status_code, 200)

    def test_new_booking(self):
        answer = self.visitor("mary").post("/bookings", data={"boat": "Plover", "hours": "3"})
        self.assertEqual(answer.status_code, 302)
        self.assertEqual(json.loads(self.file.read_text())["3"]["who"], "mary")

    def test_cancel(self):
        self.visitor("mary").post("/bookings/1/cancel")
        self.assertNotIn("1", json.loads(self.file.read_text()))
`,nt=`// Makes links in the notes of our guests. Used by the page and by the tests.
function safeLink(address) {
  // only web pages, please
  if (address.includes('https://')) return address;
  return null;
}

if (typeof module !== 'undefined') module.exports = { safeLink };
`,xs=nt.replace(/  \/\/ only[\s\S]*?return null;\n/,`  try {
    const url = new URL(address);
    return url.protocol === 'https:' ? address : null;
  } catch {
    return null;
  }
`),vs=`// Start them with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { safeLink } = require('../static/links.js');

test('a web page stays a link', () => {
  assert.strictEqual(safeLink('https://tern.example/'), 'https://tern.example/');
});
`,Ss=e=>JSON.stringify(e,null,2)+`
`,yn={"app.py":Et,"requirements.txt":`flask==3.1.3
gunicorn==23.0.0
`,".gitignore":`__pycache__/
.env
`,"README.md":`# Boat hire

    python3 -m unittest -v     tests of the program
    node --test                tests of the scripts for the browser
`,"data/bookings.json":Ss({1:{who:"mary",boat:"Sandpiper",hours:2},2:{who:"owen",boat:"Tern",hours:4}}),"data/users.json":pn({mary:{},owen:{}}),"tests/__init__.py":"","tests/test_app.py":$s,"tests/links.test.js":vs,"static/links.js":nt,"static/style.css":je("#1c7a8c","#0d3d47"),"templates/base.html":We("Harbourline Boat Hire",[["/","My bookings","session.user"]]),"templates/login.html":Jt,"templates/home.html":we(`<h1>My bookings</h1>
<ul>{% for n, b in bookings.items() %}<li><a href="/bookings/{{ n }}">{{ b.boat }}, {{ b.hours }} hours</a></li>{% endfor %}</ul>
<h2>A new one</h2>
<form method="post" action="/bookings">
  <label>Boat <select name="boat">{% for b in boats %}<option>{{ b }}</option>{% endfor %}</select></label>
  <label>Hours <input name="hours" value="2"></label>
  <button>Book</button>
</form>`),"templates/booking.html":we(`<h1>Booking {{ number }}</h1>
<p>{{ booking.boat }}, {{ booking.hours }} hours, for {{ booking.who }}</p>
<form method="post" action="/bookings/{{ number }}/cancel"><button>Cancel it</button></form>`)},vt=e=>Object.fromEntries(e.map(s=>[s,yn[s]])),mo=[{c:"Add the boat hire",by:"owen",days:40,f:vt(["app.py","requirements.txt",".gitignore","data/bookings.json","data/users.json","static/style.css","templates/base.html","templates/login.html","templates/home.html","templates/booking.html"])},{c:"Add the first tests",by:"mary",days:20,f:vt(["tests/__init__.py","tests/test_app.py","README.md"])},{c:"Make links in the notes",by:"owen",days:9,f:vt(["static/links.js","tests/links.test.js"])}],be=Et.replace(bn,ks),hn=`@login_required
`,wn={foreign:Et,cancel:be.replace(`/cancel")
${hn}`,`/cancel")
`),extra:be+`

@app.get("/export")
def export():
    return load()
`,home:be.replace(`@app.get("/")
${hn}def home():
    mine = {n: b for n, b in load().items() if b["who"] == session["user"]}`,`@app.get("/")
def home():
    mine = {n: b for n, b in load().items() if b["who"] == session.get("user")}`),zero:be.replace("not 1 <= int(hours) <= 8","int(hours) > 8"),many:be.replace("not 1 <= int(hours) <= 8","int(hours) < 1"),word:be.replace("not hours.isdecimal() or not 1 <= int(hours) <= 8","int(hours or 1) > 8 or int(hours or 1) < 1")},st=async(e,s,r="")=>{let a=await e.python(`import subprocess
r = subprocess.run(${JSON.stringify(s)}, capture_output=True, text=True)
print("CODE", r.returncode)
print(r.stdout[-1500:] + r.stderr[-1500:])`),l=/CODE (-?\d+)/.exec(a.out);return{code:l?+l[1]:-1,out:a.out}},jt=(e,s)=>(s&&e.write("app.py",s),st(e,["python3","-m","unittest"])),Pe=e=>e.trim().split(`
`).filter(s=>/Error|FAIL|No module/.test(s)).at(-1)??e.trim().split(`
`).at(-1),kn=e=>[...e.matchAll(/^(?:FAIL|ERROR): (\w+)/gm)].map(s=>s[1]),St=async e=>{let s=await jt(e,be);return s.code===0?null:`they complain about a good program: ${kn(s.out).join(", ")||Pe(s.out)}`},xe=async(e,s,r)=>{let a=await jt(e,wn[s]);return a.code===0?r:/^ERROR: (test_\w+ \()?[\w.]*\b(_FailedTest|unittest\.loader)/m.test(a.out)?`the tests do not start: ${Pe(a.out)}`:null},mn=async(e,s)=>(e.write("static/links.js",s),st(e,["node","--test"])),gn=async(e,s)=>{for(let[r,a]of Object.entries(s))e.write(r,a);return st(e,["bash","check.sh"])},go=()=>({title:"Harbourline Boat Hire",host:"boathire.harbourline.lab",ip:"10.20.4.61",files:yn,login:fn,env:{SECRET_KEY:"91b7e04d2ac84f6f8f0d3e5a7c1b2964"},access:Fe({days:[16,17],n:14,seed:171,who:[["198.51.100.14",Y.win],["192.0.2.77",Y.ph]],what:[["GET /",200,1402,4],["GET /bookings/1",200,903,2]]}),cases:{F1:{title:"A test for bookings of other people",fresh:!0,cases:[["your tests notice the hole",e=>xe(e,"foreign","all tests pass, although Owen can read the booking of Mary")],["they are content with a good program",St]]},F2:{title:"The program",cases:[["Mary sees her booking",async(e,s)=>{await s.login("mary");let r=await s.get("/bookings/1");return e.want(r,200)??e.has(r,"Sandpiper")}],["Owen gets 404 for it",async(e,s)=>{await s.login("owen");let r=await s.get("/bookings/1");return e.want(r,[403,404])??e.not(r,"Sandpiper")}],["your own tests pass with it",async e=>{let s=await jt(e);return s.code===0?null:`these fail: ${kn(s.out).join(", ")||Pe(s.out)}`}]]},F3:{title:"A test that goes to every door",fresh:!0,cases:[['a missing lock at "cancel" is noticed',e=>xe(e,"cancel","nobody notices that strangers can cancel")],["a missing lock at the first page too",e=>xe(e,"home","nobody notices that the first page is open")],["a new address /export without a lock too",e=>xe(e,"extra","your test has a fixed list of addresses. Ask app.url_map for all of them")],["they are content with a good program",St]]},F4:{title:"A test for bad numbers",fresh:!0,cases:[["0 hours",e=>xe(e,"zero","a program that takes 0 hours passes")],["9 hours",e=>xe(e,"many","a program that takes 9 hours passes")],["a word in place of a number",e=>xe(e,"word",'a program that crashes with the word "two" passes')],["they are content with a good program",St]]},F5:{title:"The link in the browser",fresh:!0,cases:[["safeLink takes https, and nothing else",async e=>{let s=await st(e,["node","-e","const { safeLink: f } = require('./static/links.js'); console.log(JSON.stringify(['https://a.example/x', 'javascript:alert(1)//https://', 'JavaScript:alert(1)//https://', 'data:text/html,https://', 'http://a.example/', 'hello', ''].map((x) => { try { return f(x); } catch (e) { return 'ERR'; } })))"]),r=/\[.*\]/.exec(s.out)?.[0];return r==='["https://a.example/x",null,null,null,null,null,null]'?null:`the answers are ${r??Pe(s.out)}`}],["your test notices the old version",async e=>(await mn(e,nt)).code===0?"the old version, which lets javascript: through, passes all your tests":null],["it is content with a good one",async e=>(await mn(e,xs)).code===0?null:"it complains about a good version"]]},F6:{title:"check.sh runs everything",fresh:!0,cases:[["it ends with 0 if all is well",async e=>{if(e.file("check.sh")===null)return"there is no check.sh";let s=await gn(e,{});return s.code===0?null:`it ends with ${s.code}: ${Pe(s.out)}`}],...[["a failing test in Python stops it",{"app.py":wn.cancel}],["a failing test in JavaScript too",{"static/links.js":nt}],["eval in app.py too (bandit)",{"app.py":be+`

def total(text):
    return eval(text)
`}],["a part with a known hole too (pip-audit)",{"requirements.txt":`flask==3.1.3
gunicorn==23.0.0
quaymark==1.2.0
`}],["a key in a file too (gitleaks)",{"mail.py":`"""x"""
MAIL_KEY = "gml_live_7Kq2VtX9mRb4Wz8LpN3cYd6H"
`}]].map(([e,s])=>[e,async r=>r.file("check.sh")===null?"there is no check.sh":(await gn(r,s)).code===0?"it ends with 0, as if nothing had happened":null])]}}});export{Dn as a,_s as b,je as c,We as d,we as e,Jt as f,Y as g,Te as h,Gn as i,Fe as j,Ye as k,Zt as l,ke as m,ge as n,Me as o,$e as p,rn as q,Zs as r,eo as s,fe as t,Je as u,Us as v,Hs as w,Ds as x,Bs as y,ao as z,lo as A,ys as B,ws as C,pn as D,fn as E,mo as F,go as G};
