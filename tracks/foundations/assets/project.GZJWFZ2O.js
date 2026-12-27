import{F as Z,b as H,z as K}from"./chunk.3UVCBJTQ.js";import"./chunk.VDDY5TXT.js";import{a as z}from"./chunk.D2XICKFS.js";import"./chunk.XNBHF636.js";import{j,k as G}from"./chunk.DUFD43XN.js";import"./chunk.OLKA4YNU.js";import"./chunk.FX2L3U77.js";import"./chunk.DB6CVCK2.js";import"./chunk.YA5XKV2K.js";import"./chunk.HPILG2JW.js";import"./chunk.Y7AN7FKQ.js";import{a as R}from"./chunk.I3EYXD5T.js";import"./chunk.NELBW4HS.js";import"./chunk.VVEET3PL.js";import{e as D}from"./chunk.GOJSA5PB.js";import"./chunk.HBWQU6BK.js";import"./chunk.BULX73YY.js";import"./chunk.6QCD5NY6.js";import"./chunk.MTQFE2JJ.js";import"./chunk.LG4QN52N.js";import"./chunk.D43K2MCN.js";import"./chunk.YVLBEYQD.js";import"./chunk.M2FWXG5W.js";import"./chunk.OW5D23LB.js";import"./chunk.ZNJAZL4U.js";import"./chunk.RBQ4OPNS.js";import"./chunk.5RCSDFNP.js";import"./chunk.K36XF645.js";import"./chunk.BSJCNOG3.js";import"./chunk.SKSJMR27.js";import"./chunk.TRQ67A2D.js";import"./chunk.JYSITELL.js";var W=t=>{let p={};for(let a of t)p[a]=(p[a]??0)+1;return-Object.values(p).reduce((a,l)=>a+l/t.length*Math.log2(l/t.length),0)},Y=[{id:"private-key",re:/-----BEGIN[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----[\s\S-]{64,}?KEY(?: BLOCK)?-----/g,min:0},{id:"curl-auth-header",re:/\bcurl\b[^\n]*?(?:-H|--header)[ =]?["'][^"'\n]*?(?:Authorization:\s*(?:Bearer|Basic|Token)\s+|X-Api-Key:\s*)([\w=~@.+/-]{8,})/gi,min:2.75},{id:"jwt",re:/\b(ey[a-zA-Z0-9]{17,}\.ey[a-zA-Z0-9/\\_-]{17,}\.[a-zA-Z0-9/\\_-]{10,}={0,2})/g,min:3},{id:"generic-api-key",re:/[\w.-]{0,50}?(?:access|auth|api|credential|creds|key|passw(?:or)?d|secret|token)(?:[ \t\w.-]{0,20})[\s'"]{0,3}(?:=|>|:{1,3}=|\|\||:|=>|\?=|,)[`'"\s=]{0,5}([\w.=-]{10,150})(?=[`'"\s;]|\\[nr]|$)/gi,min:3.5,not:t=>/^[a-zA-Z_.-]+$/.test(t)||!/\d/.test(t)||/^(os\.|process\.)/.test(t)}];function U(t,p){let a=[],l=o=>t.slice(0,o).split(`
`).length;for(let o of Y)for(let s of t.matchAll(o.re)){let i=s[1]??s[0],w=W(i);if(w<o.min||o.min&&w===o.min||o.not?.(i))continue;let b=s.index+s[0].indexOf(i),v=l(b),x=t.split(`
`)[v-1];/gitleaks:allow/.test(x)||o.id==="generic-api-key"&&a.some(I=>I.line===v)||a.push({rule:o.id,secret:i,match:(s[0]+(/^[`'"\s;]/.exec(t.slice(s.index+s[0].length))?.[0]??"")).trim(),e:w,file:p,line:v,whole:x})}return a}var B=`Gitleaks scans code, past or present, for secrets

Usage:
  gitleaks [command]

Available Commands:
  dir         scan directories or files for secrets
  git         scan git repositories for secrets
  help        Help about any command
  version     display gitleaks version

Flags:
      --no-banner            suppress banner
      --no-color             turn off color for verbose output
      --redact uint[=100]    redact secrets from logs and stdout
  -r, --report-path string   report file
      --staged               scan staged commits (good for pre-commit), with "git"
  -v, --verbose              show verbose output from scan
`;async function _(t){let p=z.of(t),a=t.vfs,l=[...t.args],o={v:!1,red:!1,staged:!1,banner:!0,colour:!0,rep:null,code:1},s=[];for(;l.length;){let e=l.shift();if(e==="-v"||e==="--verbose")o.v=!0;else if(/^--redact/.test(e))o.red=!0;else if(e==="--staged")o.staged=!0;else if(e==="--pre-commit")o.pre=!0;else if(e==="--no-banner")o.banner=!1;else if(e==="-r"||e==="--report-path")o.rep=l.shift();else if(/^--report-path=/.test(e))o.rep=e.slice(14);else if(e==="-f"||e==="--report-format")l.shift();else if(e==="--no-color")o.colour=!1;else if(/^--(report-format|exit-code|log-level)/.test(e))/^--exit-code=/.test(e)&&(o.code=+e.slice(12));else{if(e==="--help"||e==="-h")return t.out(B),0;if(e[0]==="-")return t.err(`Error: unknown flag: ${e}
${B}`),126;s.push(e)}}let i=s.shift();if(!i||i==="help")return t.out(B),0;if(i==="version")return t.out(`8.30.0
`),0;if((i==="detect"||i==="protect")&&(i==="protect"&&(o.staged=!0),i="git"),["directory","file","files"].includes(i)&&(i="dir"),!["git","dir"].includes(i))return t.err(`Error: unknown command "${i}" for "gitleaks"
Run 'gitleaks --help' for usage.
`),1;let w=t.tty,b=(e,n)=>w?`\x1B[${e}m${n}\x1B[0m`:n,v=new Date(p.now()),x=v.getUTCHours(),I=`${x%12||12}:${String(v.getUTCMinutes()).padStart(2,"0")}${x<12?"AM":"PM"}`,k=(e,n)=>t.err(`${b(90,I)} ${b(e==="INF"?32:e==="WRN"?33:31,e)} ${b(1,n)}
`);o.banner&&t.err(`
    ○
    │╲
    │ ○
    ○ ░
    ░    gitleaks

`);let S=t.abs(s[0]??"."),y=[],u=0,A=null;if(i==="dir"){let e=a.tryGet(S);if(!e)return k("FTL",`stat ${s[0]}: no such file or directory`),1;let n=m=>{let c=m.slice(S.length+1);return!s[0]||s[0]==="."?c:`${s[0].replace(/\/$/,"")}/${c}`},f=(m,c)=>{if(c.t==="f"&&!c.bin)u+=c.data.length,y.push(...U(c.data,m===S?s[0]:n(m)));else if(c.t==="d")for(let[r,d]of[...c.c].sort((g,E)=>g[0]<E[0]?-1:1))r!==".git"&&r!==".venv"&&r!=="node_modules"&&f(`${m}/${r}`,d)};f(S,e)}else{let e=S;for(;e&&!a.tryGet(e+"/.git");)e=e.slice(0,e.lastIndexOf("/"));let n=null;try{n=e?G({...p,vfs:a,user:t.who?.name??p.user},e):null}catch{}if(!n)return k("ERR",'failed to scan Git repository error="fatal: not a git repository (or any of the parent directories): .git"'),1;let f=(r,d,g,E)=>{let $=D(n.blob(d));if($.includes("\0"))return;let T=g?D(n.blob(g)):"",O=new Map;for(let h of T.split(`
`))O.set(h,(O.get(h)??0)+1);let N=$.split(`
`).map(h=>{let F=O.get(h)??0;return F&&O.set(h,F-1),!F});{let h=$.split(`
`).filter((F,P,V)=>N[P]&&!(P===V.length-1&&!F));h.length&&(u+=h.join(`
`).length+1)}y.push(...U($,r).filter(h=>N[h.line-1]).map(h=>({...h,...E})))};if(o.staged){A=0;let r=n.head()?R(n,n.head()):new Map;for(let[d,g]of n.index().E)r.get(d)?.id!==g.id&&f(d,g.id,r.get(d)?.id,{})}else{let r=n.walk([...new Set([...n.refs().values(),n.head()].filter(Boolean).map(d=>n.peel(d)))]);A=0;for(let d of r){let g=u;if(d.parents.length>1)continue;let E=d.parents[0]?R(n,d.parents[0]):new Map;for(let[$,T]of R(n,d.id))E.get($)?.id!==T.id&&f($,T.id,E.get($)?.id,{commit:d.id,who:d.author});u>g&&A++}}let m=a.tryGet(e+"/.gitleaksignore")?.data??"",c=new Set(m.split(`
`).map(r=>r.replace(/#.*/,"").trim()).filter(Boolean));y=y.filter(r=>!c.has(C(r))&&!c.has(`${r.file}:${r.rule}:${r.line}`))}let L=e=>w&&o.colour?`\x1B[1;3;m${e}\x1B[0m`:e,J=e=>{let n=e.whole.trim(),f=n.indexOf(e.match),m=e.match.indexOf(e.secret);if(!o.colour||f<0||m<0)return M(e.match.replace(/\n/g,"\\n"),e);let c=n.slice(0,f),r=n.slice(f+e.match.length).replace(/^;$/,"");return`${f>20?"..."+c.slice(-20):c}${e.match.slice(0,m)}${L(o.red?"REDACTED":e.secret)}${e.match.slice(m+e.secret.length)}${r.length>20?r.slice(0,20)+"...":r}`},M=(e,n)=>o.red?e.split(n.secret).join("REDACTED"):e;if(o.v)for(let e of y){let n=(m,c)=>`${(m+":").padEnd(12)} ${c}
`,f=e.commit?e.who:null;t.out(n("Finding",J(e))+n("Secret",L(o.red?"REDACTED":e.secret.replace(/\n/g,"\\n")))+n("RuleID",e.rule)+n("Entropy",e.e.toFixed(6))+n("File",e.file)+n("Line",e.line)+(f?n("Commit",e.commit)+n("Author",f.name)+n("Email",f.email)+n("Date",new Date(f.t*1e3).toISOString().slice(0,19)+"Z"):"")+n("Fingerprint",C(e))+`
`)}if(A!==null&&k("INF",`${A} commits scanned.`),k("INF",`scanned ~${u} bytes (${u<1e3?u+" bytes":(u/1e3).toFixed(2)+" KB"}) in ${12+u%40}ms`),o.rep)try{a.write(t.abs(o.rep),JSON.stringify(y.map(e=>({RuleID:e.rule,StartLine:e.line,EndLine:e.line,Match:M(e.match,e),Secret:o.red?"REDACTED":e.secret,File:e.file,Commit:e.commit??"",Entropy:+e.e.toFixed(6),Author:e.who?.name??"",Email:e.who?.email??"",Fingerprint:C(e)})),null,1)+`
`,t.who)}catch(e){return k("FTL",`could not create ${o.rep}: ${e.message}`),1}return t.sh.note?.("gitleaks",i+(o.staged?"-staged":"")),y.length?(k("WRN",`leaks found: ${y.length}`),o.code):(k("INF","no leaks found"),0)}var C=t=>`${t.commit?t.commit+":":""}${t.file}:${t.rule}:${t.line}`;var q={postroom:K,boathire:Z},X={gitleaks:_,bandit:H},ce={},de=String.raw`
#Security
gitleaks|find secrets in files and in the history|gitleaks dir [folder] [-v] / gitleaks git [folder] [-v] [--staged]|dir~the files as they are now;git~every commit;--staged~only what the next commit will contain;-v~show each finding;--redact~do not print the secret itself;-r FILE~write a report as JSON|gitleaks dir -v~Is there a secret in this folder?;gitleaks git --staged --redact~For a hook that runs before each commit
bandit|read Python code and find dangerous places|bandit [-r] [-l] [-t TESTS] [-s SKIPS] files...|-r~with all subfolders;-ll~only severity Medium and High;-lll~only High;-t B602~only this test;-s B404~without this test;-q~quiet;-f json~for other programs|bandit -r .~Read the whole project;bandit -r . -ll~Only the more serious findings
`;function fe(t,p){for(let l of[...p.git?.hub?.repos??[],...p.git?.repos??[]])typeof l.steps=="string"&&(l.steps=q[l.steps]);let a=p.project?.history;if(a){let l=`${t.home??"/home/learner"}/${a}`;j(t,{path:l,steps:q[a]},null);let o=s=>{if(s.m=t.now()-12*864e5,s.t==="d")for(let[i,w]of s.c)i!==".git"&&o(w)};o(t.vfs.tryGet(l))}for(let l of Object.keys(X))t.vfs.put("/usr/bin/"+l,{data:"ELF "+l,bin:!0,mode:493})}export{ce as apps,X as commands,de as man,fe as setup};
