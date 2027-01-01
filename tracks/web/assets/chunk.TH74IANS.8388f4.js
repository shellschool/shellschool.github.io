import{b as ie,c as ae,d as ce}from"/tracks/web/assets/chunk.WIGAJWMY.8388f4.js";import{b as ne,c as re,i as oe}from"/tracks/web/assets/chunk.XNZOMCQB.8388f4.js";import{n as te,t as se}from"/tracks/web/assets/chunk.VPMWCP4U.8388f4.js";import{c as V}from"/tracks/web/assets/chunk.V53WNFA3.8388f4.js";import{b as ee}from"/tracks/web/assets/chunk.K36XF645.8388f4.js";import{a as W,b as Z,c as U,f as Q,l as X}from"/tracks/web/assets/chunk.3CPWNDZ4.8388f4.js";import{a as O,d as Y,j as q}from"/tracks/web/assets/chunk.TJW6447U.8388f4.js";import{g as J}from"/tracks/web/assets/chunk.5SVKUBAK.8388f4.js";function le(l,t,n){let s=se({host:l,ip:t}),i=s.vfs,f=e=>{let h=i.tryGet(e);h?.c&&h.c.clear()};for(let e of["/srv","/opt","/var/backups","/var/www"])f(e);for(let e of["ops","paige","martin","deploy"])i.get("/home").c.delete(e),delete s.users[e],delete s.users._groups[e];for(let e of["/etc/harbour-sync","/etc/nginx","/usr/sbin/nginx","/etc/motd","/root/README"]){let h=e.lastIndexOf("/");i.tryGet(e.slice(0,h))?.c.delete(e.slice(h+1))}let o=i.get("/home/learner");for(let e of["welcome.txt","notes.txt"])o.c.delete(e);for(let e of["Documents","Downloads","Pictures"])o.c.get(e)?.c.clear();s.users.learner.groups=["learner","sudo"];for(let e of["/etc/passwd","/etc/group","/etc/shadow"])i.get(e).data=i.get(e).data.split(`
`).filter(h=>!/^(ops|paige|martin|deploy|analysts):/.test(h)).join(`
`).replace(/,(ops|paige|martin|deploy)\b|\b(ops|paige|martin|deploy),|:(ops|deploy)$/gm,h=>h[0]===":"?":":"");i.put("/etc/hosts",{data:`127.0.0.1 localhost
127.0.1.1 ${l}
`}),i.put("/etc/crontab",{data:`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
`});let m=n;i.put("/etc/machine-id",{data:(m+m+m).slice(0,32)+`
`});let r=btoa("hostkey"+n).replace(/=/g,"");for(let[e,h]of[["",384],[".pub",420]])i.put("/etc/ssh/ssh_host_ed25519_key"+e,{data:e?`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${r} root@${l}
`:`-----BEGIN OPENSSH PRIVATE KEY-----
simulated
-----END OPENSSH PRIVATE KEY-----
`,mode:h});for(let e of["auth.log","syslog","syslog.1","dpkg.log"])i.put("/var/log/"+e,{data:`${ee("%b %e %H:%M:%S",te-9e5)} ${l} systemd[1]: Startup finished.
`,owner:"syslog",group:"adm",mode:416});i.get("/var/log").c.delete("nginx");for(let e of[...s.procs.list])(["nginx","harbour-sync","rsyslogd"].includes(e.name)||["ops","learner"].includes(e.user)||/ops|learner/.test(e.cmd))&&s.procs.drop(e.pid);return s}var pe=(l,t)=>{l=l.replace(/"/g,"").replace(/\//g,"\\"),/^[A-Za-z]:/.test(l)?l=l.slice(2)||"\\":l[0]!=="\\"&&(l=`${t.slice(2)}\\${l}`);let n=[];for(let s of l.split("\\"))!s||s==="."||(s===".."?n.pop():n.push(s.replace(/[. ]+$/,"")));return`/c/${n.join("/")}`.replace(/\/$/,"")},F=pe,G=l=>`C:\\${l.replace(/^\/c\/?/,"").replace(/\//g,"\\")}`,H=(l,t)=>{let n="/c";for(let s of t.replace(/^\/c\/?/,"").split("/").filter(Boolean)){let i=l.tryGet(n),f=i?.c&&[...i.c.keys()].find(o=>o.toLowerCase()===s.toLowerCase());n+="/"+(f??s)}return n};function de(l){let t=[],n="",s=!1,i=()=>{n.trim()&&t.push({cmd:n}),n=""};for(let f=0;f<l.length;f++){let o=l[f];if(o==='"'){s=!s,n+=o;continue}if(!s&&o==="^"){n+=l[++f]??"";continue}if(!s&&(o==="&"||o==="|"||o===`
`)){i(),l[f+1]===o&&o!==`
`?(t.push({op:o+o}),f++):t.push({op:o===`
`?"&":o});continue}n+=o}return i(),t}async function _(l,t,{cwd:n="C:\\inetpub\\wwwroot",user:s="iis apppool\\defaultapppool",env:i={},ms:f=()=>{}}={}){let o=l.vfs,m="",r="",e=0,h={COMPUTERNAME:l.host.toUpperCase(),OS:"Windows_NT",PATH:"C:\\Windows\\system32;C:\\Windows",SystemRoot:"C:\\Windows",TEMP:"C:\\Windows\\TEMP",USERNAME:s.split("\\").pop(),...i},u=y=>H(o,pe(y,n)),C=y=>Object.entries(h).find(([S])=>S.toLowerCase()===y.toLowerCase())?.[1],L=async(y,S)=>{let d=y.replace(/%(\w+)%/g,(a,c)=>C(c)??a).trim(),p="",b="",E=null;d=d.replace(/\s*(\d?)(>>?|<)\s*("[^"]+"|\S+)/g,(a,c,g,$)=>($==="&1"||c==="2"||(g==="<"?S=o.tryGet(u($))?.data??"":E=[g,$]),""));let M=/^@?("[^"]+"|[^\s/]+)\s*([^]*)$/.exec(d);if(!M)return"";let z=M[1].replace(/"/g,"").split("\\").pop().toLowerCase().replace(/\.(exe|com)$/,""),P=M[2],w=(P.match(/"[^"]*"|\S+/g)??[]).map(a=>a.replace(/"/g,""));e=0;let K=()=>{b+=`The system cannot find the file specified.\r
`,e=1};switch(z){case"echo":p=P===""?`ECHO is on.\r
`:P.replace(/^\./,"")+`\r
`;break;case"whoami":p=/priv/i.test(P)?`\r
PRIVILEGES INFORMATION\r
----------------------\r
\r
Privilege Name                Description                               State\r
============================= ========================================= ========\r
SeAssignPrimaryTokenPrivilege Replace a process level token             Disabled\r
SeImpersonatePrivilege        Impersonate a client after authentication Enabled\r
`:`${s}\r
`;break;case"hostname":p=`${l.host.toUpperCase()}\r
`;break;case"ver":p=`\r
Microsoft Windows [Version 10.0.20348.2849]\r
`;break;case"cd":case"chdir":if(!w.length)p=`${n}\r
`;else{let a=u(w.filter(c=>c.toLowerCase()!=="/d").join(" "));o.tryGet(a)?.t==="d"?n=G(a):(b+=`The system cannot find the path specified.\r
`,e=1)}break;case"type":case"more":{if(!w.length){p=S??"";break}for(let a of w){let c=o.tryGet(u(a));c?c.t==="d"||c.mode===384?(b+=`Access is denied.\r
`,e=1):p+=c.data.replace(/\r?\n/g,`\r
`):K()}break}case"dir":{let a=w.filter(k=>!/^\/[a-z]/i.test(k))[0]??".",c=u(a),g=o.tryGet(c);if(!g){p=` Volume in drive C has no label.\r
 Volume Serial Number is 4C1E-88B2\r
\r
 Directory of ${G(c).replace(/\\[^\\]*$/,"")}\r
\r
`,b=`File Not Found\r
`,e=1;break}let $=g.t==="d"?[...g.c].sort((k,I)=>k[0].toLowerCase()<I[0].toLowerCase()?-1:1):[[c.split("/").pop(),g]];if(w.some(k=>/^\/b$/i.test(k))){p=$.map(([k])=>`${k}\r
`).join("");break}let A=k=>oe("%m/%d/%Y  %I:%M %p",k),v=0,R=$.map(([k,I])=>(I.t!=="d"&&(v+=I.data.length),`${A(I.m)}    ${I.t==="d"?"<DIR>         ":I.data.length.toLocaleString("en-US").padStart(14)} ${k}\r
`)),B=$.filter(([,k])=>k.t==="d").length;p=` Volume in drive C has no label.\r
 Volume Serial Number is 4C1E-88B2\r
\r
 Directory of ${G(g.t==="d"?c:c.replace(/\/[^/]*$/,""))}\r
\r
${R.join("")}${ne($.length-B,0).padStart(16)} File(s) ${v.toLocaleString("en-US").padStart(14)} bytes\r
${String(B).padStart(16)} Dir(s)  42,118,303,744 bytes free\r
`;break}case"ipconfig":p=`\r
Windows IP Configuration\r
\r
\r
Ethernet adapter Ethernet0:\r
\r
   Connection-specific DNS Suffix  . : ${l.domain??"corp.example"}\r
   IPv4 Address. . . . . . . . . . . : ${l.ip}\r
   Subnet Mask . . . . . . . . . . . : 255.255.255.0\r
   Default Gateway . . . . . . . . . : ${l.ip.replace(/\d+$/,"1")}\r
`;break;case"set":if(/^\w+=/.test(P)){let[a,...c]=P.split("=");h[a]=c.join("=")}else p=Object.entries(h).filter(([a])=>!w[0]||a.toLowerCase().startsWith(w[0].toLowerCase())).map(([a,c])=>`${a}=${c}\r
`).join("");break;case"ping":{let a=w.findIndex(A=>/^[-/]n$/i.test(A)),c=a>=0?Math.min(+w[a+1]||4,1e3):4,g=w.filter((A,v)=>!/^[-/]/.test(A)&&!(a>=0&&v===a+1))[0];if(!g){p=`\r
Usage: ping [-t] [-a] [-n count] [-l size] target_name\r
`,e=1;break}let $=/^\d+(\.\d+){3}$/.test(g)?g:l.resolve(g);if(!$){p=`Ping request could not find host ${g}. Please check the name and try again.\r
`,e=1;break}f((c-1)*1e3),p=`\r
Pinging ${g}${g===$?"":` [${$}]`} with 32 bytes of data:\r
${`Reply from ${$}: bytes=32 time<1ms TTL=128\r
`.repeat(Math.min(c,40))}\r
Ping statistics for ${$}:\r
    Packets: Sent = ${c}, Received = ${c}, Lost = 0 (0% loss),\r
`;break}case"timeout":{let a=+(w.find(c=>/^\d+$/.test(c))??0);b=`ERROR: Input redirection is not supported, exiting the process immediately.\r
`,e=1;break}case"nslookup":{let a=w[0]&&l.resolve(w[0]);p=`Server:  dc01.${l.domain??"corp.example"}\r
Address:  10.20.0.2\r
\r
${a?`Name:    ${w[0]}\r
Address:  ${a}\r
\r
`:""}`,w[0]&&!a&&(b=`*** dc01 can't find ${w[0]}: Non-existent domain\r
`);break}case"findstr":case"find":{let a=w.find(v=>!/^\//.test(v))??"",c=w.filter(v=>!/^\//.test(v))[1],g=c?o.tryGet(u(c))?.data??"":S??"",$=w.some(v=>/^\/i$/i.test(v)),A=g.split(/\r?\n/).filter(v=>$?v.toLowerCase().includes(a.toLowerCase()):a.split(" ").some(R=>v.includes(R)));p=A.map(v=>v+`\r
`).join(""),e=+!A.length;break}case"md":case"mkdir":o.put(u(w[0]??"x"),{type:"d"});break;case"del":case"erase":{let a=u(w.filter(g=>!/^\//.test(g))[0]??"");o.tryGet(a.replace(/\/[^/]*$/,""))?.c?.delete(a.split("/").pop())||(b=`Could Not Find ${G(a)}\r
`);break}case"copy":{let a=o.tryGet(u(w[0]??""));if(!a||a.t==="d"){K();break}let c=u(w[1]??".");o.tryGet(c)?.t==="d"&&(c+="/"+u(w[0]).split("/").pop()),o.put(c,{data:a.data,bin:a.bin}),p=`        1 file(s) copied.\r
`;break}case"net":p=/^user/i.test(P)?`\r
User accounts for \\\\${l.host.toUpperCase()}\r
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
Host Name:                 ${l.host.toUpperCase()}\r
OS Name:                   Microsoft Windows Server 2022 Standard\r
OS Version:                10.0.20348 N/A Build 20348\r
`;break;case"rem":break;case"cmd":{let a=P.replace(/^\/[ck]\s*/i,"").replace(/^"([^]*)"$/,"$1"),c=await _(l,a,{cwd:n,user:s,env:h,ms:f});p=c.out,b=c.err,e=c.code;break}default:b=`'${z}' is not recognized as an internal or external command,\r
operable program or batch file.\r
`,e=1}if(r+=b,E){let a=u(E[1]),c=o.tryGet(a);return/^\/c\/windows/i.test(a)||c?.t==="d"?(r+=`Access is denied.\r
`,e=1):/nul$/i.test(a)||o.put(a,{data:(E[0]===">>"?c?.data??"":"")+p}),""}return p},N=de(re(t,8e3)),T=!1,x,j=0;for(let y=0;y<N.length;y++){let S=N[y];if(S.op){S.op==="&&"?T=T||e!==0:S.op==="||"?T=e===0:S.op==="&"&&(T=!1);continue}if(T)continue;if(++j>60)break;let d=await L(S.cmd,x);if(x=void 0,N[y+1]?.op==="|"?x=d:m+=d,m.length>3e5)break}return{out:m,err:r,code:e,cwd:n}}var he=3e4,D=class{constructor(t,n={}){Object.assign(this,{host:"web01",ip:"10.20.5.10",os:"linux",user:null,domain:null,...n}),this.m=t,this.win=this.os==="windows",this.user??=this.win?"iis apppool\\defaultapppool":"www-data",this.root??=this.win?"C:\\inetpub\\wwwroot":"/var/www/html",this.log=[];let s=()=>t.now(),i=t.now()-40*864e5;if(this.win){let r=this.vfs=new q({now:s});for(let e of["/c","/c/inetpub","/c/inetpub/wwwroot","/c/Windows","/c/Windows/System32","/c/Windows/System32/drivers","/c/Windows/System32/drivers/etc","/c/Windows/Temp","/c/Users","/c/Users/Public","/c/Users/Administrator","/c/Program Files"])r.put(e,{type:"d",mtime:i});r.put("/c/Windows/win.ini",{data:`; for 16-bit app support\r
[fonts]\r
[extensions]\r
[mci extensions]\r
[files]\r
[Mail]\r
MAPI=1\r
`,mtime:i}),r.put("/c/Windows/System32/drivers/etc/hosts",{data:`# Copyright (c) 1993-2009 Microsoft Corp.\r
#\r
# localhost name resolution is handled within DNS itself.\r
#	127.0.0.1       localhost\r
`,mtime:i}),this.users={}}else{let r=le(this.host,this.ip,J(this.host+this.ip));this.w=r,this.vfs=r.vfs,this.users=r.users;let e=r.vfs;r.users["www-data"]??={uid:33,gid:33,group:"www-data",groups:["www-data"],home:"/var/www"},r.users._groups??={},r.users._groups["www-data"]??=33,delete r.users.learner,e.get("/home").c.delete("learner");for(let h of["/etc/passwd","/etc/shadow","/etc/group"]){let u=e.tryGet(h);u&&(u.data=u.data.split(`
`).filter(C=>!/^(learner|ops|paige|martin|deploy|analysts)\b/.test(C)).map(C=>C.replace(/:[\w,]*\b(learner|ops|deploy)\b[\w,]*$/,":")).join(`
`))}e.put("/var/www",{type:"d",mtime:i}),e.put(this.root,{type:"d",owner:"www-data",group:"www-data",mtime:i}),e.put("/etc/hosts",{data:`127.0.0.1	localhost
${this.ip}	${this.host}
`,mtime:i}),e.put("/proc/self",{type:"d"}),e.put("/proc/self/environ",{data:Object.entries({PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",...n.env}).map(([h,u])=>`${h}=${u}\0`).join("")}),e.put("/proc/self/cmdline",{data:n.cmdline??"/usr/sbin/apache2\0-k\0start\0"}),e.put("/proc/self/status",{data:`Name:	apache2
State:	R (running)
Pid:	812
Uid:	33	33	33	33
`})}for(let[r,e]of Object.entries(n.files??{})){let h=typeof e=="string"?{data:e}:e;this.vfs.put(this.win?F(r,this.root):r[0]==="/"?r:`${this.root}/${r}`,{mtime:i,owner:"root",group:"www-data",...h})}let f=t.web,o=this;f?.exchange&&(this.web=Object.create(f),this.web.me=this.ip,this.web.resolve=r=>o.resolve(r),this.web.exchange=r=>o.ask(r));let m=t.net?.dns??{};this.net={...this.w?.net??{},ip:this.ip,web:this.web,up:t.net?.up??[],remote:{},dns:new Proxy(m,{get:(r,e)=>typeof e=="string"&&/\.|^[a-z][\w-]*$/i.test(e)&&e!=="constructor"?o.resolve(e)??void 0:r[e],has:(r,e)=>typeof e=="string"?o.resolve(e)!==null:e in r})}}resolve(t){let n=String(t).toLowerCase();if(/^\d+\.\d+\.\d+\.\d+$/.test(n))return n;if(n==="localhost")return"127.0.0.1";if(n===this.host)return this.ip;let s=this.vfs.tryGet("/etc/hosts")?.data??"";for(let i of s.split(`
`)){let[f,...o]=i.replace(/#.*/,"").trim().split(/\s+/);if(o.includes(n))return f}return ce(this.m,n,this.ip)}async ask(t){let n=r=>/^(127\.|0\.0\.0\.0$|::1$|\[::1\]$)/.test(r??""),s=t.ip??this.resolve(t.host);n(s)&&this.m.web.ports.has(`lo:${this.ip}:${t.port}`)&&(s=`lo:${this.ip}`);let i=this.m.web.raws?.get(`${s}:${t.port}`)??(n(s)?this.m.web.raws?.get(`lo:${this.ip}:${t.port}`)??this.m.web.raws?.get(`${this.ip}:${t.port}`):null);if(i){let r=String(i(t.raw??"",{from:n(s)?"127.0.0.1":this.ip})??"");return{host:t.host,port:t.port,ip:s,rtt:1,raw:r,text:r,replies:[],closed:!0}}if(ie(this.m,t.host)&&!this.m.web.find(s,t.port)){t.raw&&ae(this.m,"http",t.host,this.ip,t.raw);let r=`HTTP/1.1 200 OK\r
Content-Type: text/html\r
Content-Length: 0\r
Connection: close\r
\r
`,{parseResponse:e}=await import("/tracks/web/assets/http.CLN46JDU.8388f4.js"),h=e(r);return{host:t.host,port:t.port,ip:s,proto:"http/1.1",rtt:20,raw:r,closed:!0,replies:[{status:200,reason:"OK",headers:h.headers,body:"",wire:"",raw:r,delay:5,close:!0,sent:t.raw}]}}let o=n(s)||s===`lo:${this.ip}`?this.ip:null;return await this.m.web.exchange({...t,ip:n(s)?o:s,from:o?"127.0.0.1":this.ip,via:"server",internal:!0})}who(t=this.user){return{name:t,...this.users[t]??{uid:1e3,groups:[]}}}async sh(t,{cwd:n,user:s=this.user,env:i={},stdin:f=null,limit:o=he}={}){t=String(t);let m={t:this.m.now(),cmd:t.slice(0,2e3),user:s,ran:[]};this.log.push(m),this.log.length>200&&this.log.shift(),this.m.grounds?.changed?.(),t.includes("\0")&&(t=t.slice(0,t.indexOf("\0")));let r=3;if(this.win)return{...await _(this,t,{cwd:n??this.root,user:s,env:{...this.env,...i},ms:p=>{r+=p}}),ms:Math.min(r,o),late:r>o};let e=new X({...this.w,vfs:this.vfs,users:this.users,user:s,host:this.host,cmds:V,net:this.net,missing:["shellcheck",...V.python3?[]:["python3","python"],...this.missing??[]],note(d,p,b,E){d==="ran"&&m.ran.length<200&&m.ran.push({name:p,args:b,code:E})}});for(let d of["SHELL","EDITOR","TERM","USER","LOGNAME","OLDPWD","LANG"])delete e.vars[d],e.exported.delete(d);let h="",u="";e.cwd=e.vars.PWD=n??this.root;for(let[d,p]of Object.entries({PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",...this.env,...i}))e.vars[d]=p,e.exported.add(d);let C=()=>{throw new U},L=()=>{h.length+u.length>3e5&&C()};e.term={cols:80,rows:24,write:d=>{h+=d,L()},clear(){},ask:async()=>"",nano:async()=>{},pager:async d=>{h+=d},exitShell(){}};let N=!1,T=0,x=null,j=e.newJob.bind(e);e.newJob=d=>{let p=j(d);return x??=p,p.wait=async b=>{(p.aborted||++T>4e3)&&C(),r+=b,r>o&&(N=!0,r=o,C())},p},e.waitFor=d=>x.wait(d);let y=0,S=setTimeout(()=>{N=!0,r=o,x?.interrupt()},2500);try{let d=Q(t);if(d.items.length){let p=e.newJob(t),b={in:f,out:E=>{h+=E,L()},err:E=>{u+=E,L()},tty:!1,job:p};e.errTop=b.err,p.start(async()=>{try{return await e.exec(d,b)}catch(E){return e.trap(E,b)}}),y=(await p.done).code}}catch(d){if(d instanceof U)y=124;else if(d instanceof Z||d instanceof W)y=2,u+=d instanceof W?`sh: 1: Syntax error: Unterminated quoted string
`:`sh: 1: Syntax error: ${d.message.replace(/^syntax error near unexpected token `(.*)'$/,'"$1" unexpected')}
`;else throw d}finally{clearTimeout(S)}return y===130&&(N=!0,r=o),[h,u]=[h,u].map(d=>d.replace(/^\[\d+\] \d+\n/gm,"")),u=u.replace(/^Command '([^'\n]+)' not found[^\n]*\n(?:(?: {2}|sudo |Try: |or )[^\n]*\n)*/gm,`sh: 1: $1: not found
`).replace(/^(?:(?:bash|sh): (?:line \d+: )?)?([^\s:]+): command not found$/gm,"sh: 1: $1: not found").replace(/^bash: /gm,"sh: 1: "),Object.assign(m,{out:h.slice(0,4e3),err:u.slice(0,1e3),code:y,ms:r}),{out:h.replace(/\x1b\[[\d;]*m/g,""),err:u.replace(/\x1b\[[\d;]*m/g,""),code:y,ms:r,late:N}}path(t){if(this.win)return H(this.vfs,F(t,this.root));let n=(t[0]==="/"?t:`${this.root}/${t}`).replace(/\/\.(?=\/|$)/g,"")||"/";if(!n.includes(".."))return n;let s="";for(let i of n.split("/"))if(!(!i||i==="."))if(i===".."){if(this.vfs.tryGet(s||"/")?.t!=="d")return"/";try{s=this.vfs.real(s||"/")}catch{return"/"}s=s.replace(/\/[^/]*$/,"")}else s+="/"+i;return s||"/"}read(t,n=this.user){try{if(String(t).includes("\0"))throw new O("ENOENT",t);let s=this.path(t),i=this.win?null:this.who(n),f=this.vfs.get(s,i?{who:i}:void 0);return f.t==="d"?{code:"EISDIR",message:"Is a directory",path:t}:this.win&&f.mode===384?{code:"EACCES",message:"Permission denied",path:t}:String(this.vfs.read(s,i))}catch(s){if(!(s instanceof O))throw s;return{code:s.code,message:s.message,path:t}}}write(t,n,{user:s=this.user,append:i=!1,bin:f,mode:o}={}){try{let m=this.path(t),r=this.vfs.tryGet(m);return(r?.data?.length??0)+n.length>8e6?{code:"ENOSPC",message:"No space left on device",path:t}:this.win?/^\/c\/windows/i.test(m)||r?.t==="d"?{code:"EACCES",message:"Permission denied",path:t}:this.vfs.tryGet(m.replace(/\/[^/]*$/,""))?.t!=="d"?{code:"ENOENT",message:"No such file or directory",path:t}:(this.vfs.put(m,{data:(i?r?.data??"":"")+n,bin:f??Y(n)}),null):(this.vfs.write(m,n,this.who(s),{append:i,bin:f??/[\x80-\xff]/.test(n),mode:o}),null)}catch(m){if(!(m instanceof O))throw m;return{code:m.code,message:m.message,path:t}}}};function Ce(l){let t=l.site??l;return t.box??=(()=>{let n=t.net.m,s=t.def.box;return s instanceof D?s:typeof s=="function"?s(n,t):new D(n,{host:t.name+"01",ip:t.ip,root:t.def.stack?.lang==="csharp"?void 0:t.def.stack?.root,os:t.def.stack?.lang==="csharp"?"windows":"linux",...s})})()}export{D as a,Ce as b};
