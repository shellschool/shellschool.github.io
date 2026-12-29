import{a as ft}from"/tracks/web/assets/chunk.O22TEXPR.f92211.js";import{m as pt,s as dt}from"/tracks/web/assets/chunk.MZ2TSM3N.f92211.js";import{c as _}from"/tracks/web/assets/chunk.2HV7RDEK.f92211.js";import{b as L}from"/tracks/web/assets/chunk.K36XF645.f92211.js";import{I as V,K as rt,d as U,g as st,z as nt}from"/tracks/web/assets/chunk.5SVKUBAK.f92211.js";import{a as F,b as at,c as H,f as ct,l as lt}from"/tracks/web/assets/chunk.FWTI2QA3.f92211.js";import{a as T,d as ot,j as it}from"/tracks/web/assets/chunk.TJW6447U.f92211.js";function ut(n,t,r){let e=dt({host:n,ip:t}),o=e.vfs,f=s=>{let p=o.tryGet(s);p?.c&&p.c.clear()};for(let s of["/srv","/opt","/var/backups","/var/www"])f(s);for(let s of["ops","paige","martin","deploy"])o.get("/home").c.delete(s),delete e.users[s],delete e.users._groups[s];for(let s of["/etc/harbour-sync","/etc/nginx","/usr/sbin/nginx","/etc/motd","/root/README"]){let p=s.lastIndexOf("/");o.tryGet(s.slice(0,p))?.c.delete(s.slice(p+1))}let a=o.get("/home/learner");for(let s of["welcome.txt","notes.txt"])a.c.delete(s);for(let s of["Documents","Downloads","Pictures"])a.c.get(s)?.c.clear();e.users.learner.groups=["learner","sudo"];for(let s of["/etc/passwd","/etc/group","/etc/shadow"])o.get(s).data=o.get(s).data.split(`
`).filter(p=>!/^(ops|paige|martin|deploy|analysts):/.test(p)).join(`
`).replace(/,(ops|paige|martin|deploy)\b|\b(ops|paige|martin|deploy),|:(ops|deploy)$/gm,p=>p[0]===":"?":":"");o.put("/etc/hosts",{data:`127.0.0.1 localhost
127.0.1.1 ${n}
`}),o.put("/etc/crontab",{data:`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
`});let c=r;o.put("/etc/machine-id",{data:(c+c+c).slice(0,32)+`
`});let i=btoa("hostkey"+r).replace(/=/g,"");for(let[s,p]of[["",384],[".pub",420]])o.put("/etc/ssh/ssh_host_ed25519_key"+s,{data:s?`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${i} root@${n}
`:`-----BEGIN OPENSSH PRIVATE KEY-----
simulated
-----END OPENSSH PRIVATE KEY-----
`,mode:p});for(let s of["auth.log","syslog","syslog.1","dpkg.log"])o.put("/var/log/"+s,{data:`${L("%b %e %H:%M:%S",pt-9e5)} ${n} systemd[1]: Startup finished.
`,owner:"syslog",group:"adm",mode:416});o.get("/var/log").c.delete("nginx");for(let s of[...e.procs.list])(["nginx","harbour-sync","rsyslogd"].includes(s.name)||["ops","learner"].includes(s.user)||/ops|learner/.test(s.cmd))&&e.procs.drop(s.pid);return e}function z(n){let t=n.web??(n.web={});return t.catcher??=new ft({m:n,now:()=>n.now(),names:t.names})}var ht=(n,t)=>z(n).owns(t);function B(n,t,r,e,o=""){let f=z(n).note(t,r,e,o);return n.grounds?.changed?.(),f}function mt(n,t,r,{quiet:e}={}){let o=String(t).toLowerCase().replace(/\.$/,"");if(o.length>253||o.split(".").some(i=>i.length>63))return null;let f=n.web,a=z(n);if(a.owns(o))return e?a.at(o):a.look(o,r);let c=f.zones?.[o];return c?(e||B(n,"dns",o,r,`${o}. IN A`),typeof c=="function"?c(r):Array.isArray(c.list)?c.list[Math.min(c.at++%(c.loop===!1?1/0:c.list.length),c.list.length-1)]:c):f.resolve?.(o)??null}function Et(n,t,r){let e=n.web;return(e.zones??={})[t.toLowerCase()]=Array.isArray(r)?{list:r,at:0}:r,t}var jt=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),J=(n,t=2)=>String(n).padStart(t,"0"),gt=(n,t)=>String(n).length>t?String(n).slice(0,t):String(n);function It(n){let t=(typeof n=="number"?n:[...String(n)].reduce((e,o)=>Math.imul(e^o.charCodeAt(0),16777619),2166136261))>>>0,r=()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return r.int=(e,o)=>e+Math.floor(r()*(o-e+1)),r.pick=e=>e[Math.floor(r()*e.length)],r}var yt="0123456789abcdef",Mt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",Tt="abcdefghijklmnopqrstuvwxyz0123456789";function Lt(n=32,t=yt){let r=new Uint8Array(n*2),e="",o=256-256%t.length;for(;e.length<n;){crypto.getRandomValues(r);for(let f of r)f<o&&e.length<n&&(e+=t[f%t.length])}return e}var Y=(n,t)=>L(n,t),Dt=n=>new Date(n).toISOString(),Gt=n=>Y("%Y-%m-%d %H:%M:%S",n)+"."+J(Math.floor((n%1e3+1e3)%1e3),3)+"000",wt=class extends Error{constructor(t,r,{at:e,sql:o,status:f=500,trace:a,level:c="error",hint:i,code:s,source:p,fn:m}={}){super(r),this.name="Fault",Object.assign(this,{type:t,at:e,sql:o,status:f,trace:a,level:c,hint:i,code:s,source:p,fn:m})}};function K(n,{dup:t="last",depth:r=32,clean:e}={}){let o=Object.create(null),f=0;for(let[c,i]of n){if(++f>1e3)break;let s=c.indexOf("["),p=s>0?c.slice(0,s):c,m=s>0?c.slice(s):"";if(e&&(p=p.replace(/^ +/,"").replace(/[ .]/g,"_")),!p)continue;let k=[p],E=m;for(;E[0]==="["&&k.length<=r;){let v=E.indexOf("]");if(v<0)break;k.push(E.slice(1,v)),E=E.slice(v+1),E[0]!=="["&&(E="")}if(k.some(v=>v==="__proto__"))continue;let g=o;for(let v=0;v<k.length;v++){let b=k[v];b===""&&(b=Object.keys(g).filter(I=>/^\d+$/.test(I)).reduce((I,$)=>Math.max(I,+$+1),0)),v===k.length-1?t==="list"&&Object.hasOwn(g,b)?Array.isArray(g[b])?g[b].push(i):g[b]=[g[b],i]:g[b]=i:((typeof g[b]!="object"||g[b]===null)&&(g[b]=Object.create(null)),g=g[b])}}let a=c=>{for(let s of Object.keys(c))c[s]&&typeof c[s]=="object"&&!Array.isArray(c[s])&&(c[s]=a(c[s]));let i=Object.keys(c);return c!==o&&i.length&&i.every((s,p)=>s===String(p))?i.map(s=>c[s]):c};return a(o)}function Rt(n,t){if(t==="php")return K(n,{clean:!0});if(t==="rails")return K(n);if(t==="express")return K(n,{dup:"list",depth:6});let r=Object.create(null);for(let[e,o]of n.slice(0,1e3))t==="aspnet"?r[e]=e in r?`${r[e]},${o}`:o:t==="last"?r[e]=o:e in r||(r[e]=o);return r}function Wt(n){let t=n.target.includes("?")?n.target.slice(n.target.indexOf("?")+1).split("#")[0]:"";return V(t)}function Ut(n){let t=nt(n.h("content-type"));return t.type==="multipart/form-data"?(rt(n.body,t.boundary)??[]).filter(r=>r.filename===void 0).map(r=>[r.name,U(r.body)]):t.type==="application/x-www-form-urlencoded"?V(n.body):[]}var Vt=n=>{try{return JSON.parse(U(n.body))}catch{return}};var bt=(n,t)=>{n=n.replace(/"/g,"").replace(/\//g,"\\"),/^[A-Za-z]:/.test(n)?n=n.slice(2)||"\\":n[0]!=="\\"&&(n=`${t.slice(2)}\\${n}`);let r=[];for(let e of n.split("\\"))!e||e==="."||(e===".."?r.pop():r.push(e.replace(/[. ]+$/,"")));return`/c/${r.join("/")}`.replace(/\/$/,"")},Z=bt,D=n=>`C:\\${n.replace(/^\/c\/?/,"").replace(/\//g,"\\")}`,X=(n,t)=>{let r="/c";for(let e of t.replace(/^\/c\/?/,"").split("/").filter(Boolean)){let o=n.tryGet(r),f=o?.c&&[...o.c.keys()].find(a=>a.toLowerCase()===e.toLowerCase());r+="/"+(f??e)}return r};function $t(n){let t=[],r="",e=!1,o=()=>{r.trim()&&t.push({cmd:r}),r=""};for(let f=0;f<n.length;f++){let a=n[f];if(a==='"'){e=!e,r+=a;continue}if(!e&&a==="^"){r+=n[++f]??"";continue}if(!e&&(a==="&"||a==="|"||a===`
`)){o(),n[f+1]===a&&a!==`
`?(t.push({op:a+a}),f++):t.push({op:a===`
`?"&":a});continue}r+=a}return o(),t}async function Q(n,t,{cwd:r="C:\\inetpub\\wwwroot",user:e="iis apppool\\defaultapppool",env:o={},ms:f=()=>{}}={}){let a=n.vfs,c="",i="",s=0,p={COMPUTERNAME:n.host.toUpperCase(),OS:"Windows_NT",PATH:"C:\\Windows\\system32;C:\\Windows",SystemRoot:"C:\\Windows",TEMP:"C:\\Windows\\TEMP",USERNAME:e.split("\\").pop(),...o},m=$=>X(a,bt($,r)),k=$=>Object.entries(p).find(([O])=>O.toLowerCase()===$.toLowerCase())?.[1],E=async($,O)=>{let h=$.replace(/%(\w+)%/g,(l,d)=>k(d)??l).trim(),u="",S="",N=null;h=h.replace(/\s*(\d?)(>>?|<)\s*("[^"]+"|\S+)/g,(l,d,y,x)=>(x==="&1"||d==="2"||(y==="<"?O=a.tryGet(m(x))?.data??"":N=[y,x]),""));let R=/^@?("[^"]+"|[^\s/]+)\s*([^]*)$/.exec(h);if(!R)return"";let q=R[1].replace(/"/g,"").split("\\").pop().toLowerCase().replace(/\.(exe|com)$/,""),P=R[2],w=(P.match(/"[^"]*"|\S+/g)??[]).map(l=>l.replace(/"/g,""));s=0;let tt=()=>{S+=`The system cannot find the file specified.\r
`,s=1};switch(q){case"echo":u=P===""?`ECHO is on.\r
`:P.replace(/^\./,"")+`\r
`;break;case"whoami":u=/priv/i.test(P)?`\r
PRIVILEGES INFORMATION\r
----------------------\r
\r
Privilege Name                Description                               State\r
============================= ========================================= ========\r
SeAssignPrimaryTokenPrivilege Replace a process level token             Disabled\r
SeImpersonatePrivilege        Impersonate a client after authentication Enabled\r
`:`${e}\r
`;break;case"hostname":u=`${n.host.toUpperCase()}\r
`;break;case"ver":u=`\r
Microsoft Windows [Version 10.0.20348.2849]\r
`;break;case"cd":case"chdir":if(!w.length)u=`${r}\r
`;else{let l=m(w.filter(d=>d.toLowerCase()!=="/d").join(" "));a.tryGet(l)?.t==="d"?r=D(l):(S+=`The system cannot find the path specified.\r
`,s=1)}break;case"type":case"more":{if(!w.length){u=O??"";break}for(let l of w){let d=a.tryGet(m(l));d?d.t==="d"||d.mode===384?(S+=`Access is denied.\r
`,s=1):u+=d.data.replace(/\r?\n/g,`\r
`):tt()}break}case"dir":{let l=w.filter(A=>!/^\/[a-z]/i.test(A))[0]??".",d=m(l),y=a.tryGet(d);if(!y){u=` Volume in drive C has no label.\r
 Volume Serial Number is 4C1E-88B2\r
\r
 Directory of ${D(d).replace(/\\[^\\]*$/,"")}\r
\r
`,S=`File Not Found\r
`,s=1;break}let x=y.t==="d"?[...y.c].sort((A,M)=>A[0].toLowerCase()<M[0].toLowerCase()?-1:1):[[d.split("/").pop(),y]];if(w.some(A=>/^\/b$/i.test(A))){u=x.map(([A])=>`${A}\r
`).join("");break}let j=A=>Y("%m/%d/%Y  %I:%M %p",A),C=0,W=x.map(([A,M])=>(M.t!=="d"&&(C+=M.data.length),`${j(M.m)}    ${M.t==="d"?"<DIR>         ":M.data.length.toLocaleString("en-US").padStart(14)} ${A}\r
`)),et=x.filter(([,A])=>A.t==="d").length;u=` Volume in drive C has no label.\r
 Volume Serial Number is 4C1E-88B2\r
\r
 Directory of ${D(y.t==="d"?d:d.replace(/\/[^/]*$/,""))}\r
\r
${W.join("")}${J(x.length-et,0).padStart(16)} File(s) ${C.toLocaleString("en-US").padStart(14)} bytes\r
${String(et).padStart(16)} Dir(s)  42,118,303,744 bytes free\r
`;break}case"ipconfig":u=`\r
Windows IP Configuration\r
\r
\r
Ethernet adapter Ethernet0:\r
\r
   Connection-specific DNS Suffix  . : ${n.domain??"corp.example"}\r
   IPv4 Address. . . . . . . . . . . : ${n.ip}\r
   Subnet Mask . . . . . . . . . . . : 255.255.255.0\r
   Default Gateway . . . . . . . . . : ${n.ip.replace(/\d+$/,"1")}\r
`;break;case"set":if(/^\w+=/.test(P)){let[l,...d]=P.split("=");p[l]=d.join("=")}else u=Object.entries(p).filter(([l])=>!w[0]||l.toLowerCase().startsWith(w[0].toLowerCase())).map(([l,d])=>`${l}=${d}\r
`).join("");break;case"ping":{let l=w.findIndex(j=>/^[-/]n$/i.test(j)),d=l>=0?Math.min(+w[l+1]||4,1e3):4,y=w.filter((j,C)=>!/^[-/]/.test(j)&&!(l>=0&&C===l+1))[0];if(!y){u=`\r
Usage: ping [-t] [-a] [-n count] [-l size] target_name\r
`,s=1;break}let x=/^\d+(\.\d+){3}$/.test(y)?y:n.resolve(y);if(!x){u=`Ping request could not find host ${y}. Please check the name and try again.\r
`,s=1;break}f((d-1)*1e3),u=`\r
Pinging ${y}${y===x?"":` [${x}]`} with 32 bytes of data:\r
${`Reply from ${x}: bytes=32 time<1ms TTL=128\r
`.repeat(Math.min(d,40))}\r
Ping statistics for ${x}:\r
    Packets: Sent = ${d}, Received = ${d}, Lost = 0 (0% loss),\r
`;break}case"timeout":{let l=+(w.find(d=>/^\d+$/.test(d))??0);S=`ERROR: Input redirection is not supported, exiting the process immediately.\r
`,s=1;break}case"nslookup":{let l=w[0]&&n.resolve(w[0]);u=`Server:  dc01.${n.domain??"corp.example"}\r
Address:  10.20.0.2\r
\r
${l?`Name:    ${w[0]}\r
Address:  ${l}\r
\r
`:""}`,w[0]&&!l&&(S=`*** dc01 can't find ${w[0]}: Non-existent domain\r
`);break}case"findstr":case"find":{let l=w.find(C=>!/^\//.test(C))??"",d=w.filter(C=>!/^\//.test(C))[1],y=d?a.tryGet(m(d))?.data??"":O??"",x=w.some(C=>/^\/i$/i.test(C)),j=y.split(/\r?\n/).filter(C=>x?C.toLowerCase().includes(l.toLowerCase()):l.split(" ").some(W=>C.includes(W)));u=j.map(C=>C+`\r
`).join(""),s=+!j.length;break}case"md":case"mkdir":a.put(m(w[0]??"x"),{type:"d"});break;case"del":case"erase":{let l=m(w.filter(y=>!/^\//.test(y))[0]??"");a.tryGet(l.replace(/\/[^/]*$/,""))?.c?.delete(l.split("/").pop())||(S=`Could Not Find ${D(l)}\r
`);break}case"copy":{let l=a.tryGet(m(w[0]??""));if(!l||l.t==="d"){tt();break}let d=m(w[1]??".");a.tryGet(d)?.t==="d"&&(d+="/"+m(w[0]).split("/").pop()),a.put(d,{data:l.data,bin:l.bin}),u=`        1 file(s) copied.\r
`;break}case"net":u=/^user/i.test(P)?`\r
User accounts for \\\\${n.host.toUpperCase()}\r
\r
-------------------------------------------------------------------------------\r
Administrator            DefaultAccount           Guest\r
svc_web                  WDAGUtilityAccount\r
The command completed successfully.\r
\r
`:`The syntax of this command is:\r
\r
NET [ USER | VIEW ]\r
`;break;case"tasklist":u=`\r
Image Name                     PID Session Name        Session#    Mem Usage\r
========================= ======== ================ =========== ============\r
System Idle Process              0 Services                   0          8 K\r
w3wp.exe                      4312 Services                   0    118,204 K\r
cmd.exe                       5120 Services                   0      4,116 K\r
`;break;case"systeminfo":u=`\r
Host Name:                 ${n.host.toUpperCase()}\r
OS Name:                   Microsoft Windows Server 2022 Standard\r
OS Version:                10.0.20348 N/A Build 20348\r
`;break;case"rem":break;case"cmd":{let l=P.replace(/^\/[ck]\s*/i,"").replace(/^"([^]*)"$/,"$1"),d=await Q(n,l,{cwd:r,user:e,env:p,ms:f});u=d.out,S=d.err,s=d.code;break}default:S=`'${q}' is not recognized as an internal or external command,\r
operable program or batch file.\r
`,s=1}if(i+=S,N){let l=m(N[1]),d=a.tryGet(l);return/^\/c\/windows/i.test(l)||d?.t==="d"?(i+=`Access is denied.\r
`,s=1):/nul$/i.test(l)||a.put(l,{data:(N[0]===">>"?d?.data??"":"")+u}),""}return u},g=$t(gt(t,8e3)),v=!1,b,I=0;for(let $=0;$<g.length;$++){let O=g[$];if(O.op){O.op==="&&"?v=v||s!==0:O.op==="||"?v=s===0:O.op==="&"&&(v=!1);continue}if(v)continue;if(++I>60)break;let h=await E(O.cmd,b);if(b=void 0,g[$+1]?.op==="|"?b=h:c+=h,c.length>3e5)break}return{out:c,err:i,code:s,cwd:r}}var St=3e4,G=class{constructor(t,r={}){Object.assign(this,{host:"web01",ip:"10.20.5.10",os:"linux",user:null,domain:null,...r}),this.m=t,this.win=this.os==="windows",this.user??=this.win?"iis apppool\\defaultapppool":"www-data",this.root??=this.win?"C:\\inetpub\\wwwroot":"/var/www/html",this.log=[];let e=()=>t.now(),o=t.now()-40*864e5;if(this.win){let i=this.vfs=new it({now:e});for(let s of["/c","/c/inetpub","/c/inetpub/wwwroot","/c/Windows","/c/Windows/System32","/c/Windows/System32/drivers","/c/Windows/System32/drivers/etc","/c/Windows/Temp","/c/Users","/c/Users/Public","/c/Users/Administrator","/c/Program Files"])i.put(s,{type:"d",mtime:o});i.put("/c/Windows/win.ini",{data:`; for 16-bit app support\r
[fonts]\r
[extensions]\r
[mci extensions]\r
[files]\r
[Mail]\r
MAPI=1\r
`,mtime:o}),i.put("/c/Windows/System32/drivers/etc/hosts",{data:`# Copyright (c) 1993-2009 Microsoft Corp.\r
#\r
# localhost name resolution is handled within DNS itself.\r
#	127.0.0.1       localhost\r
`,mtime:o}),this.users={}}else{let i=ut(this.host,this.ip,st(this.host+this.ip));this.w=i,this.vfs=i.vfs,this.users=i.users;let s=i.vfs;i.users["www-data"]??={uid:33,gid:33,group:"www-data",groups:["www-data"],home:"/var/www"},i.users._groups??={},i.users._groups["www-data"]??=33,delete i.users.learner,s.get("/home").c.delete("learner");for(let p of["/etc/passwd","/etc/shadow","/etc/group"]){let m=s.tryGet(p);m&&(m.data=m.data.split(`
`).filter(k=>!/^(learner|ops|paige|martin|deploy|analysts)\b/.test(k)).map(k=>k.replace(/:[\w,]*\b(learner|ops|deploy)\b[\w,]*$/,":")).join(`
`))}s.put("/var/www",{type:"d",mtime:o}),s.put(this.root,{type:"d",owner:"www-data",group:"www-data",mtime:o}),s.put("/etc/hosts",{data:`127.0.0.1	localhost
${this.ip}	${this.host}
`,mtime:o}),s.put("/proc/self",{type:"d"}),s.put("/proc/self/environ",{data:Object.entries({PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",...r.env}).map(([p,m])=>`${p}=${m}\0`).join("")}),s.put("/proc/self/cmdline",{data:r.cmdline??"/usr/sbin/apache2\0-k\0start\0"}),s.put("/proc/self/status",{data:`Name:	apache2
State:	R (running)
Pid:	812
Uid:	33	33	33	33
`})}for(let[i,s]of Object.entries(r.files??{})){let p=typeof s=="string"?{data:s}:s;this.vfs.put(this.win?Z(i,this.root):i[0]==="/"?i:`${this.root}/${i}`,{mtime:o,owner:"root",group:"www-data",...p})}let f=t.web,a=this;f?.exchange&&(this.web=Object.create(f),this.web.me=this.ip,this.web.resolve=i=>a.resolve(i),this.web.exchange=i=>a.ask(i));let c=t.net?.dns??{};this.net={...this.w?.net??{},ip:this.ip,web:this.web,up:t.net?.up??[],remote:{},dns:new Proxy(c,{get:(i,s)=>typeof s=="string"&&/\.|^[a-z][\w-]*$/i.test(s)&&s!=="constructor"?a.resolve(s)??void 0:i[s],has:(i,s)=>typeof s=="string"?a.resolve(s)!==null:s in i})}}resolve(t){let r=String(t).toLowerCase();if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return r;if(r==="localhost")return"127.0.0.1";if(r===this.host)return this.ip;let e=this.vfs.tryGet("/etc/hosts")?.data??"";for(let o of e.split(`
`)){let[f,...a]=o.replace(/#.*/,"").trim().split(/\s+/);if(a.includes(r))return f}return mt(this.m,r,this.ip)}async ask(t){let r=i=>/^(127\.|0\.0\.0\.0$|::1$|\[::1\]$)/.test(i??""),e=t.ip??this.resolve(t.host);r(e)&&this.m.web.ports.has(`lo:${this.ip}:${t.port}`)&&(e=`lo:${this.ip}`);let o=this.m.web.raws?.get(`${e}:${t.port}`)??(r(e)?this.m.web.raws?.get(`lo:${this.ip}:${t.port}`)??this.m.web.raws?.get(`${this.ip}:${t.port}`):null);if(o){let i=String(o(t.raw??"",{from:r(e)?"127.0.0.1":this.ip})??"");return{host:t.host,port:t.port,ip:e,rtt:1,raw:i,text:i,replies:[],closed:!0}}if(ht(this.m,t.host)&&!this.m.web.find(e,t.port)){t.raw&&B(this.m,"http",t.host,this.ip,t.raw);let i=`HTTP/1.1 200 OK\r
Content-Type: text/html\r
Content-Length: 0\r
Connection: close\r
\r
`,{parseResponse:s}=await import("/tracks/web/assets/http.CLN46JDU.f92211.js"),p=s(i);return{host:t.host,port:t.port,ip:e,proto:"http/1.1",rtt:20,raw:i,closed:!0,replies:[{status:200,reason:"OK",headers:p.headers,body:"",wire:"",raw:i,delay:5,close:!0,sent:t.raw}]}}let a=r(e)||e===`lo:${this.ip}`?this.ip:null;return await this.m.web.exchange({...t,ip:r(e)?a:e,from:a?"127.0.0.1":this.ip,via:"server",internal:!0})}who(t=this.user){return{name:t,...this.users[t]??{uid:1e3,groups:[]}}}async sh(t,{cwd:r,user:e=this.user,env:o={},stdin:f=null,limit:a=St}={}){t=String(t);let c={t:this.m.now(),cmd:t.slice(0,2e3),user:e,ran:[]};this.log.push(c),this.log.length>200&&this.log.shift(),this.m.grounds?.changed?.(),t.includes("\0")&&(t=t.slice(0,t.indexOf("\0")));let i=3;if(this.win)return{...await Q(this,t,{cwd:r??this.root,user:e,env:{...this.env,...o},ms:u=>{i+=u}}),ms:Math.min(i,a),late:i>a};let s=new lt({...this.w,vfs:this.vfs,users:this.users,user:e,host:this.host,cmds:_,net:this.net,missing:["shellcheck",..._.python3?[]:["python3","python"],...this.missing??[]],note(h,u,S,N){h==="ran"&&c.ran.length<200&&c.ran.push({name:u,args:S,code:N})}});for(let h of["SHELL","EDITOR","TERM","USER","LOGNAME","OLDPWD","LANG"])delete s.vars[h],s.exported.delete(h);let p="",m="";s.cwd=s.vars.PWD=r??this.root;for(let[h,u]of Object.entries({PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",...this.env,...o}))s.vars[h]=u,s.exported.add(h);let k=()=>{throw new H},E=()=>{p.length+m.length>3e5&&k()};s.term={cols:80,rows:24,write:h=>{p+=h,E()},clear(){},ask:async()=>"",nano:async()=>{},pager:async h=>{p+=h},exitShell(){}};let g=!1,v=0,b=null,I=s.newJob.bind(s);s.newJob=h=>{let u=I(h);return b??=u,u.wait=async S=>{(u.aborted||++v>4e3)&&k(),i+=S,i>a&&(g=!0,i=a,k())},u},s.waitFor=h=>b.wait(h);let $=0,O=setTimeout(()=>{g=!0,i=a,b?.interrupt()},2500);try{let h=ct(t);if(h.items.length){let u=s.newJob(t),S={in:f,out:N=>{p+=N,E()},err:N=>{m+=N,E()},tty:!1,job:u};s.errTop=S.err,u.start(async()=>{try{return await s.exec(h,S)}catch(N){return s.trap(N,S)}}),$=(await u.done).code}}catch(h){if(h instanceof H)$=124;else if(h instanceof at||h instanceof F)$=2,m+=h instanceof F?`sh: 1: Syntax error: Unterminated quoted string
`:`sh: 1: Syntax error: ${h.message.replace(/^syntax error near unexpected token `(.*)'$/,'"$1" unexpected')}
`;else throw h}finally{clearTimeout(O)}return $===130&&(g=!0,i=a),[p,m]=[p,m].map(h=>h.replace(/^\[\d+\] \d+\n/gm,"")),m=m.replace(/^Command '([^'\n]+)' not found[^\n]*\n(?:(?: {2}|sudo |Try: |or )[^\n]*\n)*/gm,`sh: 1: $1: not found
`).replace(/^(?:(?:bash|sh): (?:line \d+: )?)?([^\s:]+): command not found$/gm,"sh: 1: $1: not found").replace(/^bash: /gm,"sh: 1: "),Object.assign(c,{out:p.slice(0,4e3),err:m.slice(0,1e3),code:$,ms:i}),{out:p.replace(/\x1b\[[\d;]*m/g,""),err:m.replace(/\x1b\[[\d;]*m/g,""),code:$,ms:i,late:g}}path(t){if(this.win)return X(this.vfs,Z(t,this.root));let r=(t[0]==="/"?t:`${this.root}/${t}`).replace(/\/\.(?=\/|$)/g,"")||"/";if(!r.includes(".."))return r;let e="";for(let o of r.split("/"))if(!(!o||o==="."))if(o===".."){if(this.vfs.tryGet(e||"/")?.t!=="d")return"/";try{e=this.vfs.real(e||"/")}catch{return"/"}e=e.replace(/\/[^/]*$/,"")}else e+="/"+o;return e||"/"}read(t,r=this.user){try{if(String(t).includes("\0"))throw new T("ENOENT",t);let e=this.path(t),o=this.win?null:this.who(r),f=this.vfs.get(e,o?{who:o}:void 0);return f.t==="d"?{code:"EISDIR",message:"Is a directory",path:t}:this.win&&f.mode===384?{code:"EACCES",message:"Permission denied",path:t}:String(this.vfs.read(e,o))}catch(e){if(!(e instanceof T))throw e;return{code:e.code,message:e.message,path:t}}}write(t,r,{user:e=this.user,append:o=!1,bin:f,mode:a}={}){try{let c=this.path(t),i=this.vfs.tryGet(c);return(i?.data?.length??0)+r.length>8e6?{code:"ENOSPC",message:"No space left on device",path:t}:this.win?/^\/c\/windows/i.test(c)||i?.t==="d"?{code:"EACCES",message:"Permission denied",path:t}:this.vfs.tryGet(c.replace(/\/[^/]*$/,""))?.t!=="d"?{code:"ENOENT",message:"No such file or directory",path:t}:(this.vfs.put(c,{data:(o?i?.data??"":"")+r,bin:f??ot(r)}),null):(this.vfs.write(c,r,this.who(e),{append:o,bin:f??/[\x80-\xff]/.test(r),mode:a}),null)}catch(c){if(!(c instanceof T))throw c;return{code:c.code,message:c.message,path:t}}}};function Qt(n){let t=n.site??n;return t.box??=(()=>{let r=t.net.m,e=t.def.box;return e instanceof G?e:typeof e=="function"?e(r,t):new G(r,{host:t.name+"01",ip:t.ip,root:t.def.stack?.lang==="csharp"?void 0:t.def.stack?.root,os:t.def.stack?.lang==="csharp"?"windows":"linux",...e})})()}export{jt as a,J as b,gt as c,It as d,yt as e,Mt as f,Tt as g,Lt as h,Y as i,Dt as j,Gt as k,wt as l,Rt as m,Wt as n,Ut as o,Vt as p,z as q,B as r,mt as s,Et as t,G as u,Qt as v};
