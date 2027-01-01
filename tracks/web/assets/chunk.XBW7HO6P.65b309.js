import{a as ce}from"/tracks/web/assets/chunk.O22TEXPR.65b309.js";import{b as oe,c as ie,i as ae}from"/tracks/web/assets/chunk.XNZOMCQB.65b309.js";import{m as ne,s as re}from"/tracks/web/assets/chunk.K3IW7EP3.65b309.js";import{c as V}from"/tracks/web/assets/chunk.6YC42JUH.65b309.js";import{b as se}from"/tracks/web/assets/chunk.K36XF645.65b309.js";import{g as Z}from"/tracks/web/assets/chunk.5SVKUBAK.65b309.js";import{a as W,b as X,c as U,f as ee,l as te}from"/tracks/web/assets/chunk.3CPWNDZ4.65b309.js";import{a as O,d as q,j as Q}from"/tracks/web/assets/chunk.TJW6447U.65b309.js";function le(i,e,n){let s=re({host:i,ip:e}),r=s.vfs,f=t=>{let u=r.tryGet(t);u?.c&&u.c.clear()};for(let t of["/srv","/opt","/var/backups","/var/www"])f(t);for(let t of["ops","paige","martin","deploy"])r.get("/home").c.delete(t),delete s.users[t],delete s.users._groups[t];for(let t of["/etc/harbour-sync","/etc/nginx","/usr/sbin/nginx","/etc/motd","/root/README"]){let u=t.lastIndexOf("/");r.tryGet(t.slice(0,u))?.c.delete(t.slice(u+1))}let a=r.get("/home/learner");for(let t of["welcome.txt","notes.txt"])a.c.delete(t);for(let t of["Documents","Downloads","Pictures"])a.c.get(t)?.c.clear();s.users.learner.groups=["learner","sudo"];for(let t of["/etc/passwd","/etc/group","/etc/shadow"])r.get(t).data=r.get(t).data.split(`
`).filter(u=>!/^(ops|paige|martin|deploy|analysts):/.test(u)).join(`
`).replace(/,(ops|paige|martin|deploy)\b|\b(ops|paige|martin|deploy),|:(ops|deploy)$/gm,u=>u[0]===":"?":":"");r.put("/etc/hosts",{data:`127.0.0.1 localhost
127.0.1.1 ${i}
`}),r.put("/etc/crontab",{data:`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
`});let d=n;r.put("/etc/machine-id",{data:(d+d+d).slice(0,32)+`
`});let o=btoa("hostkey"+n).replace(/=/g,"");for(let[t,u]of[["",384],[".pub",420]])r.put("/etc/ssh/ssh_host_ed25519_key"+t,{data:t?`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${o} root@${i}
`:`-----BEGIN OPENSSH PRIVATE KEY-----
simulated
-----END OPENSSH PRIVATE KEY-----
`,mode:u});for(let t of["auth.log","syslog","syslog.1","dpkg.log"])r.put("/var/log/"+t,{data:`${se("%b %e %H:%M:%S",ne-9e5)} ${i} systemd[1]: Startup finished.
`,owner:"syslog",group:"adm",mode:416});r.get("/var/log").c.delete("nginx");for(let t of[...s.procs.list])(["nginx","harbour-sync","rsyslogd"].includes(t.name)||["ops","learner"].includes(t.user)||/ops|learner/.test(t.cmd))&&s.procs.drop(t.pid);return s}function F(i){let e=i.web??(i.web={});return e.catcher??=new ce({m:i,now:()=>i.now(),names:e.names})}var pe=(i,e)=>F(i).owns(e);function H(i,e,n,s,r=""){let f=F(i).note(e,n,s,r);return i.grounds?.changed?.(),f}function de(i,e,n,{quiet:s}={}){let r=String(e).toLowerCase().replace(/\.$/,"");if(r.length>253||r.split(".").some(o=>o.length>63))return null;let f=i.web,a=F(i);if(a.owns(r))return s?a.at(r):a.look(r,n);let d=f.zones?.[r];return d?(s||H(i,"dns",r,n,`${r}. IN A`),typeof d=="function"?d(n):Array.isArray(d.list)?d.list[Math.min(d.at++%(d.loop===!1?1/0:d.list.length),d.list.length-1)]:d):f.resolve?.(r)??null}function ye(i,e,n){let s=i.web;return(s.zones??={})[e.toLowerCase()]=Array.isArray(n)?{list:n,at:0}:n,e}var he=(i,e)=>{i=i.replace(/"/g,"").replace(/\//g,"\\"),/^[A-Za-z]:/.test(i)?i=i.slice(2)||"\\":i[0]!=="\\"&&(i=`${e.slice(2)}\\${i}`);let n=[];for(let s of i.split("\\"))!s||s==="."||(s===".."?n.pop():n.push(s.replace(/[. ]+$/,"")));return`/c/${n.join("/")}`.replace(/\/$/,"")},z=he,D=i=>`C:\\${i.replace(/^\/c\/?/,"").replace(/\//g,"\\")}`,_=(i,e)=>{let n="/c";for(let s of e.replace(/^\/c\/?/,"").split("/").filter(Boolean)){let r=i.tryGet(n),f=r?.c&&[...r.c.keys()].find(a=>a.toLowerCase()===s.toLowerCase());n+="/"+(f??s)}return n};function fe(i){let e=[],n="",s=!1,r=()=>{n.trim()&&e.push({cmd:n}),n=""};for(let f=0;f<i.length;f++){let a=i[f];if(a==='"'){s=!s,n+=a;continue}if(!s&&a==="^"){n+=i[++f]??"";continue}if(!s&&(a==="&"||a==="|"||a===`
`)){r(),i[f+1]===a&&a!==`
`?(e.push({op:a+a}),f++):e.push({op:a===`
`?"&":a});continue}n+=a}return r(),e}async function K(i,e,{cwd:n="C:\\inetpub\\wwwroot",user:s="iis apppool\\defaultapppool",env:r={},ms:f=()=>{}}={}){let a=i.vfs,d="",o="",t=0,u={COMPUTERNAME:i.host.toUpperCase(),OS:"Windows_NT",PATH:"C:\\Windows\\system32;C:\\Windows",SystemRoot:"C:\\Windows",TEMP:"C:\\Windows\\TEMP",USERNAME:s.split("\\").pop(),...r},w=y=>_(a,he(y,n)),E=y=>Object.entries(u).find(([S])=>S.toLowerCase()===y.toLowerCase())?.[1],L=async(y,S)=>{let h=y.replace(/%(\w+)%/g,(c,l)=>E(l)??c).trim(),p="",b="",C=null;h=h.replace(/\s*(\d?)(>>?|<)\s*("[^"]+"|\S+)/g,(c,l,g,$)=>($==="&1"||l==="2"||(g==="<"?S=a.tryGet(w($))?.data??"":C=[g,$]),""));let j=/^@?("[^"]+"|[^\s/]+)\s*([^]*)$/.exec(h);if(!j)return"";let B=j[1].replace(/"/g,"").split("\\").pop().toLowerCase().replace(/\.(exe|com)$/,""),N=j[2],m=(N.match(/"[^"]*"|\S+/g)??[]).map(c=>c.replace(/"/g,""));t=0;let J=()=>{b+=`The system cannot find the file specified.\r
`,t=1};switch(B){case"echo":p=N===""?`ECHO is on.\r
`:N.replace(/^\./,"")+`\r
`;break;case"whoami":p=/priv/i.test(N)?`\r
PRIVILEGES INFORMATION\r
----------------------\r
\r
Privilege Name                Description                               State\r
============================= ========================================= ========\r
SeAssignPrimaryTokenPrivilege Replace a process level token             Disabled\r
SeImpersonatePrivilege        Impersonate a client after authentication Enabled\r
`:`${s}\r
`;break;case"hostname":p=`${i.host.toUpperCase()}\r
`;break;case"ver":p=`\r
Microsoft Windows [Version 10.0.20348.2849]\r
`;break;case"cd":case"chdir":if(!m.length)p=`${n}\r
`;else{let c=w(m.filter(l=>l.toLowerCase()!=="/d").join(" "));a.tryGet(c)?.t==="d"?n=D(c):(b+=`The system cannot find the path specified.\r
`,t=1)}break;case"type":case"more":{if(!m.length){p=S??"";break}for(let c of m){let l=a.tryGet(w(c));l?l.t==="d"||l.mode===384?(b+=`Access is denied.\r
`,t=1):p+=l.data.replace(/\r?\n/g,`\r
`):J()}break}case"dir":{let c=m.filter(k=>!/^\/[a-z]/i.test(k))[0]??".",l=w(c),g=a.tryGet(l);if(!g){p=` Volume in drive C has no label.\r
 Volume Serial Number is 4C1E-88B2\r
\r
 Directory of ${D(l).replace(/\\[^\\]*$/,"")}\r
\r
`,b=`File Not Found\r
`,t=1;break}let $=g.t==="d"?[...g.c].sort((k,I)=>k[0].toLowerCase()<I[0].toLowerCase()?-1:1):[[l.split("/").pop(),g]];if(m.some(k=>/^\/b$/i.test(k))){p=$.map(([k])=>`${k}\r
`).join("");break}let P=k=>ae("%m/%d/%Y  %I:%M %p",k),v=0,R=$.map(([k,I])=>(I.t!=="d"&&(v+=I.data.length),`${P(I.m)}    ${I.t==="d"?"<DIR>         ":I.data.length.toLocaleString("en-US").padStart(14)} ${k}\r
`)),Y=$.filter(([,k])=>k.t==="d").length;p=` Volume in drive C has no label.\r
 Volume Serial Number is 4C1E-88B2\r
\r
 Directory of ${D(g.t==="d"?l:l.replace(/\/[^/]*$/,""))}\r
\r
${R.join("")}${oe($.length-Y,0).padStart(16)} File(s) ${v.toLocaleString("en-US").padStart(14)} bytes\r
${String(Y).padStart(16)} Dir(s)  42,118,303,744 bytes free\r
`;break}case"ipconfig":p=`\r
Windows IP Configuration\r
\r
\r
Ethernet adapter Ethernet0:\r
\r
   Connection-specific DNS Suffix  . : ${i.domain??"corp.example"}\r
   IPv4 Address. . . . . . . . . . . : ${i.ip}\r
   Subnet Mask . . . . . . . . . . . : 255.255.255.0\r
   Default Gateway . . . . . . . . . : ${i.ip.replace(/\d+$/,"1")}\r
`;break;case"set":if(/^\w+=/.test(N)){let[c,...l]=N.split("=");u[c]=l.join("=")}else p=Object.entries(u).filter(([c])=>!m[0]||c.toLowerCase().startsWith(m[0].toLowerCase())).map(([c,l])=>`${c}=${l}\r
`).join("");break;case"ping":{let c=m.findIndex(P=>/^[-/]n$/i.test(P)),l=c>=0?Math.min(+m[c+1]||4,1e3):4,g=m.filter((P,v)=>!/^[-/]/.test(P)&&!(c>=0&&v===c+1))[0];if(!g){p=`\r
Usage: ping [-t] [-a] [-n count] [-l size] target_name\r
`,t=1;break}let $=/^\d+(\.\d+){3}$/.test(g)?g:i.resolve(g);if(!$){p=`Ping request could not find host ${g}. Please check the name and try again.\r
`,t=1;break}f((l-1)*1e3),p=`\r
Pinging ${g}${g===$?"":` [${$}]`} with 32 bytes of data:\r
${`Reply from ${$}: bytes=32 time<1ms TTL=128\r
`.repeat(Math.min(l,40))}\r
Ping statistics for ${$}:\r
    Packets: Sent = ${l}, Received = ${l}, Lost = 0 (0% loss),\r
`;break}case"timeout":{let c=+(m.find(l=>/^\d+$/.test(l))??0);b=`ERROR: Input redirection is not supported, exiting the process immediately.\r
`,t=1;break}case"nslookup":{let c=m[0]&&i.resolve(m[0]);p=`Server:  dc01.${i.domain??"corp.example"}\r
Address:  10.20.0.2\r
\r
${c?`Name:    ${m[0]}\r
Address:  ${c}\r
\r
`:""}`,m[0]&&!c&&(b=`*** dc01 can't find ${m[0]}: Non-existent domain\r
`);break}case"findstr":case"find":{let c=m.find(v=>!/^\//.test(v))??"",l=m.filter(v=>!/^\//.test(v))[1],g=l?a.tryGet(w(l))?.data??"":S??"",$=m.some(v=>/^\/i$/i.test(v)),P=g.split(/\r?\n/).filter(v=>$?v.toLowerCase().includes(c.toLowerCase()):c.split(" ").some(R=>v.includes(R)));p=P.map(v=>v+`\r
`).join(""),t=+!P.length;break}case"md":case"mkdir":a.put(w(m[0]??"x"),{type:"d"});break;case"del":case"erase":{let c=w(m.filter(g=>!/^\//.test(g))[0]??"");a.tryGet(c.replace(/\/[^/]*$/,""))?.c?.delete(c.split("/").pop())||(b=`Could Not Find ${D(c)}\r
`);break}case"copy":{let c=a.tryGet(w(m[0]??""));if(!c||c.t==="d"){J();break}let l=w(m[1]??".");a.tryGet(l)?.t==="d"&&(l+="/"+w(m[0]).split("/").pop()),a.put(l,{data:c.data,bin:c.bin}),p=`        1 file(s) copied.\r
`;break}case"net":p=/^user/i.test(N)?`\r
User accounts for \\\\${i.host.toUpperCase()}\r
\r
-------------------------------------------------------------------------------\r
Administrator            DefaultAccount           Guest\r
svc_web                  WDAGUtilityAccount\r
The command completed successfully.\r
\r
`:`The syntax of this command is:\r
\r
NET [ USER | VIEW ]\r
`;break;case"tasklist":p=`\r
Image Name                     PID Session Name        Session#    Mem Usage\r
========================= ======== ================ =========== ============\r
System Idle Process              0 Services                   0          8 K\r
w3wp.exe                      4312 Services                   0    118,204 K\r
cmd.exe                       5120 Services                   0      4,116 K\r
`;break;case"systeminfo":p=`\r
Host Name:                 ${i.host.toUpperCase()}\r
OS Name:                   Microsoft Windows Server 2022 Standard\r
OS Version:                10.0.20348 N/A Build 20348\r
`;break;case"rem":break;case"cmd":{let c=N.replace(/^\/[ck]\s*/i,"").replace(/^"([^]*)"$/,"$1"),l=await K(i,c,{cwd:n,user:s,env:u,ms:f});p=l.out,b=l.err,t=l.code;break}default:b=`'${B}' is not recognized as an internal or external command,\r
operable program or batch file.\r
`,t=1}if(o+=b,C){let c=w(C[1]),l=a.tryGet(c);return/^\/c\/windows/i.test(c)||l?.t==="d"?(o+=`Access is denied.\r
`,t=1):/nul$/i.test(c)||a.put(c,{data:(C[0]===">>"?l?.data??"":"")+p}),""}return p},A=fe(ie(e,8e3)),x=!1,T,M=0;for(let y=0;y<A.length;y++){let S=A[y];if(S.op){S.op==="&&"?x=x||t!==0:S.op==="||"?x=t===0:S.op==="&"&&(x=!1);continue}if(x)continue;if(++M>60)break;let h=await L(S.cmd,T);if(T=void 0,A[y+1]?.op==="|"?T=h:d+=h,d.length>3e5)break}return{out:d,err:o,code:t,cwd:n}}var ue=3e4,G=class{constructor(e,n={}){Object.assign(this,{host:"web01",ip:"10.20.5.10",os:"linux",user:null,domain:null,...n}),this.m=e,this.win=this.os==="windows",this.user??=this.win?"iis apppool\\defaultapppool":"www-data",this.root??=this.win?"C:\\inetpub\\wwwroot":"/var/www/html",this.log=[];let s=()=>e.now(),r=e.now()-40*864e5;if(this.win){let o=this.vfs=new Q({now:s});for(let t of["/c","/c/inetpub","/c/inetpub/wwwroot","/c/Windows","/c/Windows/System32","/c/Windows/System32/drivers","/c/Windows/System32/drivers/etc","/c/Windows/Temp","/c/Users","/c/Users/Public","/c/Users/Administrator","/c/Program Files"])o.put(t,{type:"d",mtime:r});o.put("/c/Windows/win.ini",{data:`; for 16-bit app support\r
[fonts]\r
[extensions]\r
[mci extensions]\r
[files]\r
[Mail]\r
MAPI=1\r
`,mtime:r}),o.put("/c/Windows/System32/drivers/etc/hosts",{data:`# Copyright (c) 1993-2009 Microsoft Corp.\r
#\r
# localhost name resolution is handled within DNS itself.\r
#	127.0.0.1       localhost\r
`,mtime:r}),this.users={}}else{let o=le(this.host,this.ip,Z(this.host+this.ip));this.w=o,this.vfs=o.vfs,this.users=o.users;let t=o.vfs;o.users["www-data"]??={uid:33,gid:33,group:"www-data",groups:["www-data"],home:"/var/www"},o.users._groups??={},o.users._groups["www-data"]??=33,delete o.users.learner,t.get("/home").c.delete("learner");for(let u of["/etc/passwd","/etc/shadow","/etc/group"]){let w=t.tryGet(u);w&&(w.data=w.data.split(`
`).filter(E=>!/^(learner|ops|paige|martin|deploy|analysts)\b/.test(E)).map(E=>E.replace(/:[\w,]*\b(learner|ops|deploy)\b[\w,]*$/,":")).join(`
`))}t.put("/var/www",{type:"d",mtime:r}),t.put(this.root,{type:"d",owner:"www-data",group:"www-data",mtime:r}),t.put("/etc/hosts",{data:`127.0.0.1	localhost
${this.ip}	${this.host}
`,mtime:r}),t.put("/proc/self",{type:"d"}),t.put("/proc/self/environ",{data:Object.entries({PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",...n.env}).map(([u,w])=>`${u}=${w}\0`).join("")}),t.put("/proc/self/cmdline",{data:n.cmdline??"/usr/sbin/apache2\0-k\0start\0"}),t.put("/proc/self/status",{data:`Name:	apache2
State:	R (running)
Pid:	812
Uid:	33	33	33	33
`})}for(let[o,t]of Object.entries(n.files??{})){let u=typeof t=="string"?{data:t}:t;this.vfs.put(this.win?z(o,this.root):o[0]==="/"?o:`${this.root}/${o}`,{mtime:r,owner:"root",group:"www-data",...u})}let f=e.web,a=this;f?.exchange&&(this.web=Object.create(f),this.web.me=this.ip,this.web.resolve=o=>a.resolve(o),this.web.exchange=o=>a.ask(o));let d=e.net?.dns??{};this.net={...this.w?.net??{},ip:this.ip,web:this.web,up:e.net?.up??[],remote:{},dns:new Proxy(d,{get:(o,t)=>typeof t=="string"&&/\.|^[a-z][\w-]*$/i.test(t)&&t!=="constructor"?a.resolve(t)??void 0:o[t],has:(o,t)=>typeof t=="string"?a.resolve(t)!==null:t in o})}}resolve(e){let n=String(e).toLowerCase();if(/^\d+\.\d+\.\d+\.\d+$/.test(n))return n;if(n==="localhost")return"127.0.0.1";if(n===this.host)return this.ip;let s=this.vfs.tryGet("/etc/hosts")?.data??"";for(let r of s.split(`
`)){let[f,...a]=r.replace(/#.*/,"").trim().split(/\s+/);if(a.includes(n))return f}return de(this.m,n,this.ip)}async ask(e){let n=o=>/^(127\.|0\.0\.0\.0$|::1$|\[::1\]$)/.test(o??""),s=e.ip??this.resolve(e.host);n(s)&&this.m.web.ports.has(`lo:${this.ip}:${e.port}`)&&(s=`lo:${this.ip}`);let r=this.m.web.raws?.get(`${s}:${e.port}`)??(n(s)?this.m.web.raws?.get(`lo:${this.ip}:${e.port}`)??this.m.web.raws?.get(`${this.ip}:${e.port}`):null);if(r){let o=String(r(e.raw??"",{from:n(s)?"127.0.0.1":this.ip})??"");return{host:e.host,port:e.port,ip:s,rtt:1,raw:o,text:o,replies:[],closed:!0}}if(pe(this.m,e.host)&&!this.m.web.find(s,e.port)){e.raw&&H(this.m,"http",e.host,this.ip,e.raw);let o=`HTTP/1.1 200 OK\r
Content-Type: text/html\r
Content-Length: 0\r
Connection: close\r
\r
`,{parseResponse:t}=await import("/tracks/web/assets/http.CLN46JDU.65b309.js"),u=t(o);return{host:e.host,port:e.port,ip:s,proto:"http/1.1",rtt:20,raw:o,closed:!0,replies:[{status:200,reason:"OK",headers:u.headers,body:"",wire:"",raw:o,delay:5,close:!0,sent:e.raw}]}}let a=n(s)||s===`lo:${this.ip}`?this.ip:null;return await this.m.web.exchange({...e,ip:n(s)?a:s,from:a?"127.0.0.1":this.ip,via:"server",internal:!0})}who(e=this.user){return{name:e,...this.users[e]??{uid:1e3,groups:[]}}}async sh(e,{cwd:n,user:s=this.user,env:r={},stdin:f=null,limit:a=ue}={}){e=String(e);let d={t:this.m.now(),cmd:e.slice(0,2e3),user:s,ran:[]};this.log.push(d),this.log.length>200&&this.log.shift(),this.m.grounds?.changed?.(),e.includes("\0")&&(e=e.slice(0,e.indexOf("\0")));let o=3;if(this.win)return{...await K(this,e,{cwd:n??this.root,user:s,env:{...this.env,...r},ms:p=>{o+=p}}),ms:Math.min(o,a),late:o>a};let t=new te({...this.w,vfs:this.vfs,users:this.users,user:s,host:this.host,cmds:V,net:this.net,missing:["shellcheck",...V.python3?[]:["python3","python"],...this.missing??[]],note(h,p,b,C){h==="ran"&&d.ran.length<200&&d.ran.push({name:p,args:b,code:C})}});for(let h of["SHELL","EDITOR","TERM","USER","LOGNAME","OLDPWD","LANG"])delete t.vars[h],t.exported.delete(h);let u="",w="";t.cwd=t.vars.PWD=n??this.root;for(let[h,p]of Object.entries({PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",...this.env,...r}))t.vars[h]=p,t.exported.add(h);let E=()=>{throw new U},L=()=>{u.length+w.length>3e5&&E()};t.term={cols:80,rows:24,write:h=>{u+=h,L()},clear(){},ask:async()=>"",nano:async()=>{},pager:async h=>{u+=h},exitShell(){}};let A=!1,x=0,T=null,M=t.newJob.bind(t);t.newJob=h=>{let p=M(h);return T??=p,p.wait=async b=>{(p.aborted||++x>4e3)&&E(),o+=b,o>a&&(A=!0,o=a,E())},p},t.waitFor=h=>T.wait(h);let y=0,S=setTimeout(()=>{A=!0,o=a,T?.interrupt()},2500);try{let h=ee(e);if(h.items.length){let p=t.newJob(e),b={in:f,out:C=>{u+=C,L()},err:C=>{w+=C,L()},tty:!1,job:p};t.errTop=b.err,p.start(async()=>{try{return await t.exec(h,b)}catch(C){return t.trap(C,b)}}),y=(await p.done).code}}catch(h){if(h instanceof U)y=124;else if(h instanceof X||h instanceof W)y=2,w+=h instanceof W?`sh: 1: Syntax error: Unterminated quoted string
`:`sh: 1: Syntax error: ${h.message.replace(/^syntax error near unexpected token `(.*)'$/,'"$1" unexpected')}
`;else throw h}finally{clearTimeout(S)}return y===130&&(A=!0,o=a),[u,w]=[u,w].map(h=>h.replace(/^\[\d+\] \d+\n/gm,"")),w=w.replace(/^Command '([^'\n]+)' not found[^\n]*\n(?:(?: {2}|sudo |Try: |or )[^\n]*\n)*/gm,`sh: 1: $1: not found
`).replace(/^(?:(?:bash|sh): (?:line \d+: )?)?([^\s:]+): command not found$/gm,"sh: 1: $1: not found").replace(/^bash: /gm,"sh: 1: "),Object.assign(d,{out:u.slice(0,4e3),err:w.slice(0,1e3),code:y,ms:o}),{out:u.replace(/\x1b\[[\d;]*m/g,""),err:w.replace(/\x1b\[[\d;]*m/g,""),code:y,ms:o,late:A}}path(e){if(this.win)return _(this.vfs,z(e,this.root));let n=(e[0]==="/"?e:`${this.root}/${e}`).replace(/\/\.(?=\/|$)/g,"")||"/";if(!n.includes(".."))return n;let s="";for(let r of n.split("/"))if(!(!r||r==="."))if(r===".."){if(this.vfs.tryGet(s||"/")?.t!=="d")return"/";try{s=this.vfs.real(s||"/")}catch{return"/"}s=s.replace(/\/[^/]*$/,"")}else s+="/"+r;return s||"/"}read(e,n=this.user){try{if(String(e).includes("\0"))throw new O("ENOENT",e);let s=this.path(e),r=this.win?null:this.who(n),f=this.vfs.get(s,r?{who:r}:void 0);return f.t==="d"?{code:"EISDIR",message:"Is a directory",path:e}:this.win&&f.mode===384?{code:"EACCES",message:"Permission denied",path:e}:String(this.vfs.read(s,r))}catch(s){if(!(s instanceof O))throw s;return{code:s.code,message:s.message,path:e}}}write(e,n,{user:s=this.user,append:r=!1,bin:f,mode:a}={}){try{let d=this.path(e),o=this.vfs.tryGet(d);return(o?.data?.length??0)+n.length>8e6?{code:"ENOSPC",message:"No space left on device",path:e}:this.win?/^\/c\/windows/i.test(d)||o?.t==="d"?{code:"EACCES",message:"Permission denied",path:e}:this.vfs.tryGet(d.replace(/\/[^/]*$/,""))?.t!=="d"?{code:"ENOENT",message:"No such file or directory",path:e}:(this.vfs.put(d,{data:(r?o?.data??"":"")+n,bin:f??q(n)}),null):(this.vfs.write(d,n,this.who(s),{append:r,bin:f??/[\x80-\xff]/.test(n),mode:a}),null)}catch(d){if(!(d instanceof O))throw d;return{code:d.code,message:d.message,path:e}}}};function Te(i){let e=i.site??i;return e.box??=(()=>{let n=e.net.m,s=e.def.box;return s instanceof G?s:typeof s=="function"?s(n,e):new G(n,{host:e.name+"01",ip:e.ip,root:e.def.stack?.lang==="csharp"?void 0:e.def.stack?.root,os:e.def.stack?.lang==="csharp"?"windows":"linux",...s})})()}export{F as a,H as b,de as c,ye as d,G as e,Te as f};
