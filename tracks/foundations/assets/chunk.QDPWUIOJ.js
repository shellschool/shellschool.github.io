import{k as oe,l as K,m as F}from"./chunk.VNHYCE3Q.js";import{a as se,b as H,c as m,e as z}from"./chunk.5RCSDFNP.js";import{b as U}from"./chunk.K36XF645.js";import{c as W,m as T,n as y}from"./chunk.BSJCNOG3.js";import{a as L,g as I,h as A,i as C,j as O,m as ne}from"./chunk.SKSJMR27.js";var g=(e,t)=>String(e).padStart(t),b=(e,t)=>String(e).padEnd(t),re={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},ie=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:U("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((s,n)=>s.pid-n.pid)},V=(e,t)=>e.start==="now"?U("%H:%M",t.sh.now()):e.start,Y={pid:["PID",e=>e.pid,1],ppid:["PPID",e=>e.ppid,1],user:["USER",e=>e.user],comm:["COMMAND",e=>e.name],cmd:["CMD",e=>e.cmd],args:["COMMAND",e=>e.cmd],cpu:["%CPU",e=>e.cpu.toFixed(1),1],mem:["%MEM",e=>e.mem.toFixed(1),1],rss:["RSS",e=>e.rss,1],vsz:["VSZ",e=>e.vsz,1],ni:["NI",e=>e.ni??0,1],stat:["STAT",e=>e.stat],state:["S",e=>e.stat[0]],tty:["TT",e=>e.tty],time:["TIME",e=>e.time],start:["START",(e,t)=>V(e,t)]};for(let[e,t]of Object.entries({"%cpu":"cpu",pcpu:"cpu","%mem":"mem",pmem:"mem",command:"args",ucmd:"comm",nice:"ni",s:"state",lstart:"start",etime:"time",uid:"user"}))Y[e]=Y[t];m.ps=e=>{let t=[],s=null,n=[];for(let p=0;p<e.args.length;p++){let x=e.args[p],P=/^-?([a-zA-Z]*)o(.*)$/.exec(x);P&&!x.startsWith("--")&&(x[0]==="-"||/^(ax|a|e)?o$/.test(x))?(t.push(...(P[2]||e.args[++p]||"").split(",")),/[eAx]/.test(P[1])&&n.push("-e")):x==="-C"?s=e.args[++p]:n.push(x)}if(t.length||s){let p=ie(e),x=n.some(c=>/^-?[a-z]*[eAx][a-z]*$/.test(c)&&!c.startsWith("--")),P=n.findIndex(c=>/^-?p$/.test(c)),D=/--sort[= ](-?)%?(\w+)/.exec(n.join(" "));if(s?p=p.filter(c=>s.split(",").includes(c.name)):P>=0?p=p.filter(c=>(n[P+1]??"").split(",").includes(String(c.pid))):n.includes("-u")?p=p.filter(c=>c.user===n[n.indexOf("-u")+1]):x||(p=p.filter(c=>c.tty==="pts/0")),D){let c={pcpu:"cpu",pmem:"mem"}[D[2]]??D[2];p=[...p].sort((S,E)=>(D[1]?-1:1)*(typeof S[c]=="number"?S[c]-E[c]:String(S[c]).localeCompare(String(E[c]))))}if(!t.length)return e.out(`    PID TTY          TIME CMD
`+p.map(c=>`${g(c.pid,7)} ${b(c.tty,8)} 00:0${c.time} ${c.name}
`).join("")),p.length?0:1;let M=t.map(c=>{let[S,E]=c.split("="),j=Y[S.toLowerCase()];if(!j)throw new T(`error: unknown user-defined format specifier "${S}"

Usage:
 ps [options]`);return[E??(c.includes("=")?"":j[0]),j[1],j[2]]}),G=[M.map(c=>c[0]),...p.map(c=>M.map(S=>String(S[1](c,e))))],te=M.map((c,S)=>Math.max(...G.map(E=>E[S].length)));return M.every(c=>c[0]==="")&&G.shift(),e.out(G.map(c=>c.map((S,E)=>M[E][2]?g(S,te[E]):E===c.length-1?S:b(S,te[E])).join(" ")+`
`).join("")),p.length?0:1}let o=e.args.join(" ").replace(/-/g,""),a=ie(e),i=/\bef|\be\b.*\bf\b|\beF/.test(o),l=/aux|ax|au\b/.test(o),u=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),r=a,f=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(o),d=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(d&&!l){let p=d[1]??d[2];if(!e.sh.users[p])return e.err(`error: user name does not exist
`),1;r=a.filter(x=>x.user===p)}if(f&&(r=a.filter(p=>f[1].split(",").includes(String(p.pid)))),u){let p={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[u[2]]??"pid";r=[...r].sort((x,P)=>(u[1]?-1:1)*(x[p]-P[p]))}let h=p=>e.tty&&!/ww/.test(o)?p.slice(0,Math.max(20,(e.term?.cols??80)-p.w)):p,w=e.tty?e.term?.cols??80:999,$=p=>(p.length>w?p.slice(0,w):p)+`
`,k=p=>{let[x,P]=p.split(":");return`00:${x.padStart(2,"0")}:${P}`};/f/.test(o)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),l?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+r.map(p=>$(`${b(p.user.slice(0,8),8)} ${g(p.pid,7)} ${g(p.cpu.toFixed(1),4)} ${g(p.mem.toFixed(1),4)} ${g(p.vsz,6)} ${g(p.rss,5)} ${b(p.tty,8)} ${b(p.stat,4)} ${b(V(p,e),7)} ${g(p.time,4)} ${p.cmd}`)).join("")):i||/\bf\b|ef/.test(o)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(i?r:r.filter(p=>p.tty==="pts/0"||f)).map(p=>$(`${b(p.user.slice(0,8),8)} ${g(p.pid,7)} ${g(p.ppid,7)} ${g(Math.round(p.cpu),2)} ${b(V(p,e),5)} ${b(p.tty,8)} ${k(p.time)} ${p.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(o)||d||f?r:r.filter(p=>p.tty==="pts/0")).map(p=>$(`${g(p.pid,7)} ${b(p.tty,8)} ${k(p.time)} ${p.name}`)).join(""))};m.pstree=e=>{let[t]=y(e,"pua"),s=e.sh.procs.list,n=(a,i,l,u)=>{e.out((u?"":i+(l?"└─":"├─"))+a.name+(t.p?`(${a.pid})`:"")+`
`);let r=s.filter(f=>f.ppid===a.pid&&f!==a);r.forEach((f,d)=>n(f,u?"":i+(l?"  ":"│ "),d===r.length-1))},o=s.find(a=>a.pid===1);o&&n(o,"",!0,!0)};m.top=async e=>{let[t]=y(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(me(e,200))};function me(e,t,s="cpu"){let n=[...e.sh.procs.list].sort((h,w)=>w[s]-h[s]||h.pid-w.pid),o=Math.min(99,n.reduce((h,w)=>h+w.cpu,0)/4),a=3907.5,i=1100+n.reduce((h,w)=>h+w.rss/1024,0)*.4,l=e.vfs?.sys?.perf?se.get(e):null,u=l?.m,r=h=>(h/1024).toFixed(1),f=l?.wa??.1,d=Math.min(o,100-f);return`top - ${U("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${l?l.l.map(h=>h.toFixed(2)).join(", "):`${(o/25).toFixed(2)}, 0.42, 0.31`}
Tasks: ${g(n.length,3)} total,   ${n.filter(h=>h.cpu>5).length||1} running, ${g(n.length-1,3)} sleeping,   ${n.filter(h=>h.stat[0]==="T").length} stopped,   ${n.filter(h=>h.stat[0]==="Z").length} zombie
%Cpu(s): ${g((d*.8).toFixed(1),4)} us, ${g((d*.2).toFixed(1),4)} sy,  0.0 ni, ${g(Math.max(0,100-d-f).toFixed(1),4)} id, ${g(f.toFixed(1),4)} wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${a} total,   ${u?r(u.free):(a-i-900).toFixed(1)} free,   ${u?r(u.used):i.toFixed(1)} used,    ${u?r(u.cache):"900.0"} buff/cache
MiB Swap:   2048.0 total,   ${u?r(2097148-u.sw):"2048.0"} free,      ${u?r(u.sw):"0.0"} used.   ${u?r(u.free+u.cache*.8):(a-i).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+n.slice(0,t).map(h=>`${g(h.pid,7)} ${b(h.user.slice(0,8),8)} ${g(20+h.ni,3)} ${g(h.ni,3)} ${g(h.vsz,7)} ${g(h.rss,6)} ${g(Math.round(h.rss*.6),6)} ${h.cpu>5?"R":h.stat[0]} ${g(h.cpu.toFixed(1),5)} ${g(h.mem.toFixed(1),5)} ${g(h.time+".00",9)} ${h.name}
`).join("")}var B=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:re[t]?re[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));m.kill=e=>{let t=[...e.args],s=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(s=B(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(s=B(e,t[0].slice(1)),t=t.slice(1)),s==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let n=0;for(let o of t){let a=o;if(o[0]==="%"){let l=Z(e,o);if(!l){e.err(`bash: kill: ${o}: no such job
`),n=1;continue}if(!l.proc){l.killed=!0,l.interrupt();continue}a=l.proc.pid,s===18&&l.cont()}if(!/^\d+$/.test(String(a))){e.err(`bash: kill: ${o}: arguments must be process or job IDs
`),n=1;continue}if(+a==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),n=1;continue}let i=e.sh.procs.kill(+a,s,e.who);i!=="ok"?(e.err(`bash: kill: (${a}) - ${i==="ESRCH"?"No such process":"Operation not permitted"}
`),n=1):e.sh.note("killed",+a,s)}return n};var le=(e,t,s)=>{try{new RegExp(t??"")}catch{throw new T(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(n=>(s.x?n.name===t:new RegExp(t).test(s.f?n.cmd:n.name))&&(!s.u||n.user===s.u))};m.pgrep=e=>{let[t,s]=y(e,"flaxu:c",{full:"f"});if(!s.length&&!t.u)throw new T("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let n=le(e,s[0]??".",t);return t.c?e.out(n.length+`
`):e.out(n.map(o=>o.pid+(t.a?" "+o.cmd:t.l?" "+o.name:"")+`
`).join("")),+!n.length};m.pkill=e=>{let t=15,s=e.args.filter(l=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(l)?(t=B(e,l.slice(1)),!1):!0),[n,o]=y({...e,args:s},"fxu:",{full:"f"}),a=le(e,o[0]??"^$",n),i=a.length?0:1;for(let l of a)e.sh.procs.kill(l.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${l.pid} failed: Operation not permitted
`),i=1):e.sh.note("killed",l.pid,t);return i};m.killall=e=>{let t=15,s=e.args.filter(a=>/^-/.test(a)?(t=B(e,a.slice(1)),!1):!0),n=e.sh.procs.list.filter(a=>a.name===s[0]);if(!n.length)return e.err(`${s[0]}: no process found
`),1;let o=0;for(let a of n)e.sh.procs.kill(a.pid,t,e.who)==="EPERM"?(e.err(`${s[0]}(${a.pid}): Operation not permitted
`),o=1):e.sh.note("killed",a.pid,t);return o};var Z=(e,t)=>{let s=e.sh.jobs.filter(o=>o!==e.io.job);if(!t||t==="%%"||t==="%+")return s.at(-1);if(t==="%-")return s.at(-2);let n=String(t).replace("%","");return s.find(o=>String(o.id)===n||o.cmd.startsWith(n))};m.jobs=e=>{let[t]=y(e,"lpr"),s=e.sh.jobs;s.forEach((n,o)=>e.out(t.p?(n.proc?.pid??"")+`
`:`[${n.id}]${o===s.length-1?"+":o===s.length-2?"-":" "} ${t.l?g(n.proc?.pid??"",5)+" ":" "}${b({running:"Running",stopped:"Stopped",done:n.killed?"Terminated":"Done"}[n.state],24)}${n.cmd}${n.state==="running"?" &":""}
`)),e.sh.jobs=s.filter(n=>n.state!=="done")};m.bg=e=>{let t=Z(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};m.fg=async e=>{let t=Z(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let s=e.io.job,n=s&&{i:s.interrupt,s:s.stop};s&&(s.interrupt=()=>t.interrupt(),s.stop=()=>t.stop()),t.cont();let o=await Promise.race([t.done,t.stopP()]);return s&&(s.interrupt=n.i,s.stop=n.s),o.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(a=>a!==t),o.code)};m.wait=async e=>{for(let t of e.sh.jobs.filter(s=>s.state==="running"&&s!==e.io.job))for(;t.state==="running";)await e.wait(60)};m.nice=async e=>{let[t,s]=y({...e,args:e.args.map(n=>/^-\d+$/.test(n)?"-n"+n.slice(1):n)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!s.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(s,e.io)};m.renice=e=>{let t=e.args.filter(o=>o!=="-n"&&o!=="-p"),s=+t[0],n=e.sh.procs.get(t[1]);if(!n)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(n.user!==e.who.name||s<n.ni))return e.err(`renice: failed to set priority for ${n.pid} (process ID): ${n.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${n.pid} (process ID) old priority ${n.ni}, new priority ${s}
`),n.ni=s};m.nohup=async e=>{if(!e.args.length)throw new T(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:s=>e.vfs.write(t,s,e.who,{append:!0})})};m.time=async e=>{let t=performance.now(),s=e.args.length?await e.sh.invoke(e.args,e.io):0,n=(performance.now()-t)/1e3;return e.err(`
real	0m${n.toFixed(3)}s
user	0m${(n*.4).toFixed(3)}s
sys	0m${(n*.1).toFixed(3)}s
`),s};m.timeout=async e=>{let[,t]=y(e,"s:k:",{},{stopAtFirst:!0}),s=parseFloat(t[0])*1e3,n=e.sh.newJob(t.slice(1).join(" "));n.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:n})}catch(i){if(i instanceof W)return 124;throw i}});let o=setTimeout(()=>n.interrupt(),s),a=await n.done;return clearTimeout(o),a.code};m.watch=async e=>{let[t,s]=y(e,"n:d",{},{stopAtFirst:!0}),n=+(t.n??2);for(;;){let o="";await e.sh.invoke(s,{...e.io,tty:!1,out:a=>o+=a,err:a=>o+=a}),e.term.clear(),e.out(`Every ${n.toFixed(1)}s: ${s.join(" ")}${g(e.sh.host+": "+U("%T",e.sh.now()),30)}

${o}`),await e.wait(n*1e3)}};m.free=e=>{let[t]=y(e,"hmgbs:"),s=t.h?n=>z(n*1024).replace(/([KMG])$/,"$1i"):t.m?n=>Math.round(n/1024):t.g?n=>Math.round(n/1048576):n=>n;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(n=>g(s(n),12)).join("")}
Swap:   ${[2097148,0,2097148].map(n=>g(s(n),12)).join("")}
`)};m.du=e=>{let[t,s]=y(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),n=l=>t.b?l:t.h?z(l):t.m?Math.ceil(l/1048576):Math.ceil(l/1024),o=new Set,a=0,i=0;for(let l of s.length?s:["."]){let u=e.abs(l);if(!e.vfs.exists(u)){e.err(`du: cannot access '${l}': No such file or directory
`),i=1;continue}let r=t.s?0:t.d!=null?+t.d:1/0,f=(d,h,w)=>{let $=e.vfs.get(d,{follow:!1}),k=$.t==="f"&&$.links>1&&(o.has($)||!o.add($))?0:$.t==="f"?t.b?e.vfs.size($):Math.ceil(e.vfs.size($)/4096)*4096:$.t==="l"?0:4096;if($.t==="d")if(e.vfs.can($,"r",e.who)&&e.vfs.can($,"x",e.who))for(let[p]of e.vfs.list(d,e.who))k+=f(A(p,d),h.replace(/\/$/,"")+"/"+p,w+1);else e.err(`du: cannot read directory '${h}': Permission denied
`),i=1;return w<=r&&($.t==="d"||t.a||w===0)&&e.out(`${n(k)}	${h}
`),k};a+=f(u,l,0)}return t.c&&e.out(`${n(a)}	total
`),i};m.lscpu=e=>e.out(`Architecture:             x86_64
  CPU op-mode(s):         32-bit, 64-bit
  Address sizes:          46 bits physical, 48 bits virtual
  Byte Order:             Little Endian
CPU(s):                   4
  On-line CPU(s) list:    0-3
  Thread(s) per core:     2
  Core(s) per socket:     2
  Socket(s):              1
Caches (sum of all):      
  L1d:                    64 KiB (2 instances)
  L1i:                    64 KiB (2 instances)
  L2:                     2 MiB (2 instances)
  L3:                     32 MiB (1 instance)
`);m.who=e=>e.out(`${b(e.sh.frames[0]?.user.name??e.who.name,8)} pts/0        ${U("%F",e.sh.now())} 09:14 (10.20.4.31)
ops      pts/1        ${U("%F",e.sh.now()-864e5)} 17:52 (10.20.4.8)
`);m.w=e=>{m.uptime(e),e.out(`USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
${b(e.who.name,8)} pts/0    10.20.4.31       09:14    0.00s  0.04s  0.00s w
ops      pts/1    10.20.4.8        Tue17   15:22m 0.21s  0.18s -bash
`)};m.last=e=>{let t=e.args.filter(s=>s[0]!=="-"&&!/^\d+$/.test(s));e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)",...e.vfs.last??[],"reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].filter(s=>!t.length||t.some(n=>s.split(/\s+/).slice(0,2).includes(n))).map(s=>s+`
`).join("")+`
wtmp begins Thu Oct  1 00:00:12 2026
`)};async function ge(e,t,s){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let n=0;n<3;n++){if(await e.term.ask(s,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;n<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}m.sudo=async e=>{let[t,s]=y(e,"iu:lsknvEHbU:",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!s.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new T(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;let n=t.u??"root",o=e.vfs.exists("/etc/sudoers");if(o&&e.who.name!=="root")for(let w of oe(e.vfs).errors)e.err(w+`
`);let a=s[0]&&(s[0].includes("/")?e.abs(s[0]):e.sh.find(s[0])?.path??"/usr/bin/"+s[0]),i=e.who.name==="root"?{np:!0}:o?t.i||t.s?K(e.vfs,e.who,n,"/bin/bash",[]):s[0]&&!t.l?K(e.vfs,e.who,n,a,s.slice(1)):F(e.vfs,e.who).length?{}:null:e.who.groups.includes("sudo")?{}:null,l=e.who.name==="root"||!o?!!i:F(e.vfs,e.who).length>0,u=w=>e.vfs.sys?.log("sudo",`${e.who.name.padStart(8)} : ${w}TTY=pts/0 ; PWD=${e.sh.cwd} ; USER=${n} ; COMMAND=${t.i||t.s?"/bin/bash":[a,...s.slice(1)].join(" ")}`,{fac:"authpriv",unit:"session-412.scope",pri:w?1:5});if(!i?.np&&!await ge(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(l&&!i)return u("command not allowed ; "),e.err(`Sorry, user ${e.who.name} is not allowed to execute '${[a??"/bin/bash",...s.slice(1)].join(" ")}' as ${n} on ${e.sh.host}.
`),e.sh.note("sudo-denied",e.who.name),1;if(!l)return u("user NOT in sudoers ; "),e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${t.U??e.who.name} may run the following commands on ${e.sh.host}:
${(e.who.name==="root"||!o?["    (ALL : ALL) ALL"]:F(e.vfs,t.U&&e.sh.users[t.U]?{name:t.U,...e.sh.users[t.U]}:e.who)).join(`
`)}
`),e.sh.note("sudo-list",t.U??e.who.name),0;let r=t.u??"root";if(!e.sh.users[r]||r==="_groups")return e.err(`sudo: unknown user ${r}
sudo: error initializing audit plugin sudoers_audit
`),1;if(u(""),t.i||t.s)return de(e,r,t.i),0;if(["cd","export","alias","source"].includes(s[0]))return e.err(`sudo: ${s[0]}: command not found
${s[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let f=e.sh.user,d={...e.sh.vars};e.sh.user={name:r,...e.sh.users[r]},Object.assign(e.sh.vars,{USER:r,LOGNAME:r,SUDO_USER:f.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",s[0]);let h=e.sh.frames.length;try{return e.sh.find(s[0])?await e.sh.invoke(s,e.io):(e.err(`sudo: ${s[0]}: command not found
`),1)}finally{e.sh.frames.length===h?(e.sh.user=f,e.sh.vars={...d,OLDPWD:e.sh.vars.OLDPWD}):e.sh.frames[h]&&Object.assign(e.sh.frames[h],{user:f,vars:d})}};function de(e,t,s=!0){let n=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),s||(e.sh.cwd=n)}),e.sh.note("became",t)}m.su=async e=>{let s=e.args.filter(o=>o!=="-"&&o!=="-l")[0]??"root";if(!e.sh.users[s]||s==="_groups")return e.err(`su: user ${s} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let o=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[s].password||e.sh.users[s].locked||o!==e.sh.users[s].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}let n=e.sh.users[s];if(n.expire!==void 0&&n.expire!==""&&n.expire!==null&&n.expire*864e5<e.sh.now())return e.err(`Your account has expired; please contact your system administrator.
su: User account has expired
`),1;if(/nologin|false/.test(n.shell??""))return e.out(`This account is currently not available.
`),1;de(e,s,e.args.includes("-")||e.args.includes("-l"))};var N=e=>{let t="";for(let s=0;s<e.length;s+=8192)t+=String.fromCharCode(...e.subarray(s,s+8192));return t},fe=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),ce=e=>!e.some(t=>t===0||t>127&&t<160),_=e=>ce(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:N(e),bin:!0};async function pe(e,t){let s=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(s).arrayBuffer())}var X=e=>pe(e,new CompressionStream("gzip")),q=async e=>{try{return await pe(e,new DecompressionStream("gzip"))}catch{return null}};function $e(e){let t=[],s=new TextEncoder;for(let i of e){let l=new Uint8Array(512),u=(d,h,w)=>l.set(s.encode(d).slice(0,w),h),r=(d,h,w)=>u(d.toString(8).padStart(w-1,"0"),h,w),f=i.node.t==="f"?I(i.node):new Uint8Array;u(i.name,0,100),r(i.node.mode&4095,100,8),r(1e3,108,8),r(1e3,116,8),r(f.length,124,12),r(Math.floor(i.node.m/1e3),136,12),u("        ",148,8),u(i.node.t==="d"?"5":i.node.t==="l"?"2":"0",156,1),i.node.t==="l"&&u(i.node.target,157,100),u("ustar\x0000",257,8),u(i.node.u,265,32),u(i.node.g,297,32),u(l.reduce((d,h)=>d+h,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(l,f,new Uint8Array((512-f.length%512)%512))}t.push(new Uint8Array(1024));let n=t.reduce((i,l)=>i+l.length,0),o=new Uint8Array(n),a=0;for(let i of t)o.set(i,a),a+=i.length;return o}function we(e){let t=new TextDecoder,s=[],n=0,o=(a,i)=>t.decode(e.slice(n+a,n+a+i)).replace(/\0.*$/s,"");if(o(257,5)!=="ustar")return null;for(;n+512<=e.length&&e[n];){let a=parseInt(o(124,12),8)||0;s.push({name:o(0,100),mode:parseInt(o(100,8),8),m:parseInt(o(136,12),8)*1e3,type:o(156,1),target:o(157,100),u:o(265,32),g:o(297,32),data:e.slice(n+512,n+512+a),size:a}),n+=512+Math.ceil(a/512)*512}return s}var ee=(e,t)=>{let s=e.abs(t);return e.vfs.read(s,e.who),e.vfs.get(s,{who:e.who})};m.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[s,n]=y({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!s.c&&!s.x&&!s.t)throw new T(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!s.f)throw new T(s.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let o=s.C?e.abs(s.C):e.sh.cwd,a=0;if(s.c){if(!n.length)throw new T(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let r=[],f=!1;for(let h of n){let w=A(h,o);if(!e.vfs.tryGet(w,{who:e.who})){e.err(`tar: ${h}: Cannot stat: No such file or directory
`),a=2;continue}h[0]==="/"&&!f&&(e.err("tar: Removing leading `/' from member names\n"),f=!0);for(let $ of e.vfs.descend(w,e.who)){let k=(h.replace(/\/+$/,"")+$.path.slice(w.length)).replace(/^\/+/,"");if($.path===e.abs(s.f)){e.err(`tar: ${k}: file is the archive; not dumped
`);continue}if(!(s.X&&O($.path).match(new RegExp("^"+s.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if($.node.t==="d"&&(k+="/"),$.node.t==="f"&&!e.vfs.can($.node,"r",e.who)){e.err(`tar: ${k}: Cannot open: Permission denied
`),a=2;continue}r.push({name:k,node:$.node}),s.v&&e.out(k+`
`)}}}a&&e.err(`tar: Exiting with failure status due to previous errors
`);let d=$e(r);return(s.z||/\.t?gz$/.test(s.f)&&s.z)&&(d=await X(d)),e.vfs.write(e.abs(s.f),N(d),e.who,{bin:!0}),e.sh.note("wrote",e.abs(s.f)),a||e.sh.note("tar-made"),a}let i;try{i=I(ee(e,s.f))}catch(r){if(!(r instanceof L))throw r;return e.err(`tar: ${s.f}: Cannot open: ${r.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(s.f)),i[0]===31&&i[1]===139)i=await q(i);else if(s.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let l=i&&we(i);if(!l)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let u=n.length?l.filter(r=>n.some(f=>r.name===f||r.name.startsWith(f.replace(/\/?$/,"/")))):l;for(let r of n)l.some(f=>f.name.replace(/\/$/,"")===r.replace(/\/$/,""))||(e.err(`tar: ${r}: Not found in archive
`),a=2);for(let r of u){if(s.t){e.out(s.v?`${ne({t:r.type==="5"?"d":r.type==="2"?"l":"f",mode:r.mode})} ${r.u}/${r.g} ${g(r.size,9)} ${U("%F %H:%M",r.m)} ${r.name}
`:r.name+`
`);continue}s.v&&e.out(r.name+`
`);let f=A(r.name,o);try{if(r.type==="5")e.vfs.mkdir(f,e.who,{parents:!0,mode:r.mode});else if(e.vfs.exists(C(f))||e.vfs.mkdir(C(f),e.who,{parents:!0}),r.type==="2")e.vfs.link(r.target,f,e.who);else{let d=_(r.data);e.vfs.write(f,d.data,e.who,{bin:d.bin,mode:r.mode,m:r.m})}}catch(d){if(!(d instanceof L))throw d;e.err(`tar: ${r.name}: Cannot open: ${d.message}
`),a=2}}return a&&s.x&&e.err(`tar: Exiting with failure status due to previous errors
`),a};m.gzip=async e=>{let[t,s]=y(e,"dkcvflrnNqt123456789",{"no-name":"n",name:"N",quiet:"q",test:"t",force:"f",list:"l",best:"9",fast:"1",keep:"k",decompress:"d",stdout:"c",verbose:"v"}),n=t.d||t.t||e.name==="gunzip"||e.name==="zcat";if(t.l){e.out(`         compressed        uncompressed  ratio uncompressed_name
`);for(let i of s){let l=e.vfs.tryGet(e.abs(i),{who:e.who});if(!l){e.err(`gzip: ${i}: No such file or directory
`);continue}let u=I(l),r=await q(u);if(!r){e.err(`
gzip: ${i}: not in gzip format
`);continue}e.out(`${String(u.length).padStart(19)} ${String(r.length).padStart(19)} ${(100*(r.length-u.length+18)/Math.max(1,r.length)).toFixed(1).padStart(5)}% ${i.replace(/\.gz$/,"")}
`)}return 0}if(!s.length){let i=e.stdin??"";if(n){let l=await q(fe(i));if(!l&&t.f&&(t.c||e.name==="zcat")){e.out(i);return}if(!l)return e.err(`
gzip: stdin: not in gzip format
`),1;t.t||e.out(_(l).data)}else e.out(N(await X(new TextEncoder().encode(i))));return}let o=async i=>{if(t.f||!e.vfs.tryGet(e.abs(i),{who:e.who}))return!1;let l=`gzip: ${i} already exists;`;return e.tty?/^y/i.test((await e.term.ask(`${l} do you wish to overwrite (y or n)? `)).trim())?!1:(e.err(`	not overwritten
`),!0):(e.err(`${l}	not overwritten
`),!0)},a=0;for(let i of s){let l;try{l=ee(e,i)}catch(r){if(!(r instanceof L))throw r;e.err(`gzip: ${i}: ${r.message}
`),a=1;continue}if(l.t==="d"){e.err(`gzip: ${i} is a directory -- ignored
`),a=2;continue}let u=I(l);if(n){let r=await q(u)??(t.f&&(t.c||e.name==="zcat")?u:null);if(!r){e.err(`
gzip: ${i}: not in gzip format
`),a=1;continue}if(t.t)continue;let f=_(r);if(t.c||e.name==="zcat"){e.out(f.data);continue}if(!/\.t?gz$/.test(i)){e.err(`gzip: ${i}: unknown suffix -- ignored
`),a=2;continue}let d=i.replace(/\.tgz$/,".tar").replace(/\.gz$/,"");if(await o(d)){a=2;continue}e.vfs.write(e.abs(d),f.data,e.who,{bin:f.bin,mode:l.mode,m:l.m})}else{if(/\.gz$/.test(i)){e.err(`gzip: ${i} already has .gz suffix -- unchanged
`),a=2;continue}let r=await X(u);if(t.c){e.out(N(r));continue}if(await o(i+".gz")){a=2;continue}e.vfs.write(e.abs(i+".gz"),N(r),e.who,{bin:!0,mode:l.mode,m:l.m}),t.v&&e.err(`${i}:	${g((100-r.length/Math.max(1,u.length)*100).toFixed(1),5)}% -- replaced with ${i}.gz
`)}t.k||e.vfs.remove(e.abs(i),e.who)}return a};m.gunzip=m.gzip;m.zcat=m.gzip;var be=Array.from({length:256},(e,t)=>{for(let s=0;s<8;s++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),ye=e=>{let t=-1;for(let s of e)t=be[(t^s)&255]^t>>>8;return~t>>>0};m.zip=e=>{let[t,s]=y(e,"rq9e",{recurse:"r"});if(s.length<2)return e.err(`zip error: Nothing to do!
`),12;let n=s[0];/\.zip$/.test(n)||(n+=".zip");let o=[];for(let u of s.slice(1)){let r=e.abs(u);if(!e.vfs.exists(r)){e.out(`	zip warning: name not matched: ${u}
`);continue}for(let f of e.vfs.descend(r,e.who)){if(f.depth&&!t.r)break;let d=u.replace(/\/$/,"")+f.path.slice(r.length);f.node.t==="d"?o.push([d+"/",new Uint8Array]):f.node.t==="f"&&(e.vfs.read(f.path,e.who),o.push([d,I(f.node)]))}}if(!o.length)return e.out(`
zip error: Nothing to do! (${n})
`),12;let a="",i="",l=(u,r)=>{let f="";for(let d=0;d<r;d++)f+=String.fromCharCode(u>>>8*d&255);return f};for(let[u,r]of o){let f=l(20,2)+l(0,2)+l(0,2)+l(18944,2)+l(23410,2)+l(ye(r),4)+l(r.length,4)+l(r.length,4)+l(u.length,2)+l(0,2),d=a.length;a+="PK"+f+u+N(r),i+="PK"+l(20,2)+f+l(0,2)+l(0,2)+l(0,2)+l(0,4)+l(d,4)+u,t.q||e.out(`  adding: ${u} (stored 0%)
`)}e.vfs.write(e.abs(n),a+i+"PK"+l(0,4)+l(o.length,2)+l(o.length,2)+l(i.length,4)+l(a.length,4)+l(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n))};m.unzip=e=>{let[t,s]=y(e,"lqod:"),n=s[0];if(!n)throw new T("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(n))&&e.vfs.exists(e.abs(n+".zip"))&&(n+=".zip"),!e.vfs.exists(e.abs(n)))return e.err(`unzip:  cannot find or open ${n}, ${n}.zip or ${n}.ZIP.
`),9;let o=N(I(ee(e,n))),a=0,i=[],l=(r,f)=>{let d=0;for(let h=0;h<f;h++)d+=o.charCodeAt(a+r+h)*256**h;return d};for(;o.startsWith("PK",a);){let r=l(26,2),f=l(18,4),d=l(28,2);i.push([o.slice(a+30,a+30+r),o.slice(a+30+r+d,a+30+r+d+f)]),a+=30+r+d+f}if(!i.length)return e.err(`Archive:  ${n}
  End-of-central-directory signature not found.
`),9;if(e.out(`Archive:  ${n}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+i.map(([r,f])=>`${g(f.length,9)}  2026-11-18 09:16   ${r}
`).join("")+`---------                     -------
${g(i.reduce((r,f)=>r+f[1].length,0),9)}                     ${i.length} file${i.length>1?"s":""}
`),0;let u=t.d?e.abs(t.d):e.sh.cwd;for(let[r,f]of i){let d=A(r,u);if(r.endsWith("/"))e.vfs.mkdir(d,e.who,{parents:!0}),t.q||e.out(`   creating: ${r}
`);else{e.vfs.exists(C(d))||e.vfs.mkdir(C(d),e.who,{parents:!0});let h=_(fe(f));e.vfs.write(d,h.data,e.who,{bin:h.bin}),t.q||e.out(` extracting: ${r}
`)}}};var v={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],shellcheck:["0.9.0-1",2410,"lint tool for shell scripts"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};m.apt=async e=>{let[t,s]=y(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[n,...o]=s,a=e.who.name==="root",i=u=>!e.sh.missing.has(u)&&e.sh.cmds[u]&&e.vfs.exists("/usr/bin/"+u)||e.sh.installed?.has(u);if(!n)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(n)&&!a)return e.err(n==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;let l=async u=>{e.tty&&await e.wait(u)};if(n==="update"){let u="http://archive.ubuntu.test/ubuntu noble";for(let[r,f]of["Hit:1 "+u+" InRelease","Get:2 "+u+"-updates InRelease [126 kB]","Get:3 "+u+"-security InRelease [126 kB]","Get:4 "+u+"-updates/main amd64 Packages [1,024 kB]"].entries())e.out(f+`
`),await l(r?260:120);return e.out(`Fetched 1,276 kB in 1s (1,204 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
3 packages can be upgraded. Run 'apt list --upgradable' to see them.
`),e.sh.aptFresh=!0,e.sh.note("apt","update"),0}if(n==="install"||n==="remove"||n==="purge"){e.out(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`);for(let d of o)if(!v[d])return e.err(`E: Unable to locate package ${d}
`),100;if(!o.length)return 0;let u=n!=="install",r=o.filter(d=>u?i(d):!i(d));for(let d of o)r.includes(d)||e.out(u?`Package '${d}' is not installed, so not removed
`:`${d} is already the newest version (${v[d][0]}).
`);if(!r.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let f=r.reduce((d,h)=>d+v[h][1],0);if(e.out(`The following ${u?"packages will be REMOVED":"NEW packages will be installed"}:
  ${r.join(" ")}
0 upgraded, ${u?0:r.length} newly installed, ${u?r.length:0} to remove and 3 not upgraded.
${u?"":`Need to get ${f} kB of archives.
`}After this operation, ${f*3} kB ${u?"disk space will be freed":"of additional disk space will be used"}.
`),!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let d of r){if(u){e.out(`Removing ${d} (${v[d][0]}) ...
`),e.sh.missing.add(d),e.sh.installed?.delete(d),e.vfs.exists("/usr/bin/"+d)&&e.vfs.remove("/usr/bin/"+d,null);continue}e.out(`Get:1 http://archive.ubuntu.test/ubuntu noble/universe amd64 ${d} amd64 ${v[d][0]} [${v[d][1]} kB]
`),await l(380),e.out(`Selecting previously unselected package ${d}.
(Reading database ... 118432 files and directories currently installed.)
Preparing to unpack .../${d}_${v[d][0]}_amd64.deb ...
Unpacking ${d} (${v[d][0]}) ...
`),await l(320),e.out(`Setting up ${d} (${v[d][0]}) ...
Processing triggers for man-db (2.12.0-4build2) ...
`),(e.sh.installed??=new Set).add(d),e.sh.missing.delete(d),e.vfs.put("/usr/bin/"+d,{data:he,bin:!0,mode:493}),e.sh.note("apt","install",d)}return 0}if(n==="search"){let u=Object.entries(v).filter(([r,f])=>(r+f[2]).toLowerCase().includes((o[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+u.map(([r,f])=>`${e.tty?H.grn+r+H.r:r}/noble ${f[0]} amd64${i(r)?" [installed]":""}
  ${f[2]}

`).join("")),e.sh.note("apt","search"),0}if(n==="show"){let u=v[o[0]];return u?(e.out(`Package: ${o[0]}
Version: ${u[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${u[1]*3} kB
Download-Size: ${u[1]} kB
Description: ${u[2]}

`),0):(e.err(`N: Unable to locate package ${o[0]}
E: No packages found
`),100)}if(n==="list")return e.out(`Listing... Done
`+(t.U&&e.vfs.sys?.upg?.length===0?"":t.U?`curl/noble-updates 8.5.0-2.6 amd64 [upgradable from: 8.5.0-2.4]
openssl/noble-updates 3.0.13-1.5 amd64 [upgradable from: 3.0.13-1.4]
tzdata/noble-updates 2026c-0 all [upgradable from: 2026a-0]
`:Object.entries(v).filter(([u])=>!t.I||i(u)).map(([u,r])=>`${u}/noble ${r[0]} amd64${i(u)?" [installed]":""}
`).join(""))),0;if(n==="upgrade"&&e.vfs.sys?.admin){let u=e.vfs.sys,r=u.upg??["curl","openssl","tzdata"];if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${r.length?`The following packages will be upgraded:
  ${r.join(" ")}
`:""}${r.length} upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),!r.length)return 0;if(!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let f of r){e.out(`Unpacking ${f} ...
Setting up ${f} ...
`),await l(260);let d=e.vfs.tryGet("/var/log/dpkg.log");d&&(d.data+=`${U("%F %T",e.sh.now())} upgrade ${f}:amd64
`)}return u.upg=[],e.sh.note("apt","upgrade"),0}return n==="upgrade"?(e.out(`Reading package lists... Done
Calculating upgrade... Done
The following packages will be upgraded:
  curl openssl tzdata
3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),0):(e.err(`E: Invalid operation ${n}
`),100)};m["apt-get"]=m.apt;m.dpkg=e=>{let t=e.args.slice(1).filter(n=>n[0]!=="-"),s=n=>!t.length||t.some(o=>new RegExp("^"+o.replace(/[.+]/g,"\\$&").replace(/\*/g,".*")+"$").test(n));if(e.args[0]==="-l"&&!Object.keys(v).some(n=>s(n)&&e.vfs.exists("/usr/bin/"+n)))return e.err(`dpkg-query: no packages found matching ${t[0]}
`),1;if(e.args[0]==="-l")e.out(`Desired=Unknown/Install/Remove/Purge/Hold
||/ Name       Version          Architecture Description
+++-==========-================-============-=================================
`+Object.entries(v).filter(([n])=>s(n)&&e.vfs.exists("/usr/bin/"+n)).map(([n,o])=>`ii  ${b(n,10)} ${b(o[0],16)} amd64        ${o[2]}
`).join(""));else if(e.args[0]==="-S"){let n=O(e.args[1]??"");e.out(`${v[n]?n:"coreutils"}: /usr/bin/${n}
`)}else return e.err(`dpkg: error: need an action option
`),2};var he="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",R=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);m.ip=e=>{let[t,s]=y(e,"brcs46",{brief:"b"}),n=e.sh.net.ip??"10.20.4.17",o=s[0]??"";if(/^a/.test(o))e.out(e.args.some(a=>/^-br/.test(a))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0             UP             ${n}/24 fe80::5054:ff:fe3a:91c4/64 
`:`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:3a:91:c4 brd ff:ff:ff:ff:ff:ff
    inet ${n}/24 brd ${n.replace(/\d+$/,"255")} scope global eth0
       valid_lft forever preferred_lft forever
`);else if(/^r/.test(o))e.out(`default via ${n.replace(/\d+$/,"1")} dev eth0 proto static 
${n.replace(/\d+$/,"0")}/24 dev eth0 proto kernel scope link src ${n} 
`);else if(/^l/.test(o))e.out(`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
`);else if(/^n/.test(o))e.out(`${n.replace(/\d+$/,"1")} dev eth0 lladdr 52:54:00:12:35:02 REACHABLE
`);else return e.err(`Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }
where  OBJECT := { address | link | route | neigh }
`),255};m.ping=async e=>{let[t,s]=y(e,"c:i:W:q4");if(!s[0])throw new T("ping: usage error: Destination address required",1);let n=R(e,s[0]);if(!n)return e.err(`ping: ${s[0]}: Name or service not known
`),2;let o=e.sh.net.up?.includes(n)||n.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(n);e.out(`PING ${s[0]} (${n}) 56(84) bytes of data.
`);let a=[],i=0,l=t.c?+t.c:1/0;try{for(;i<l;){if(i++,o){let u=n.startsWith("127")?.03:.3+Math.random()*.5;a.push(u),e.out(`64 bytes from ${s[0]===n?"":s[0]+" ("}${n}${s[0]===n?"":")"}: icmp_seq=${i} ttl=64 time=${u.toFixed(3)} ms
`)}i<l&&await e.wait(+(t.i??1)*1e3)}}catch(u){if(!(u instanceof W))throw u}return e.out(`
--- ${s[0]} ping statistics ---
${i} packets transmitted, ${a.length} received, ${Math.round((1-a.length/i)*100)}% packet loss, time ${(i-1)*1e3}ms
`+(a.length?`rtt min/avg/max/mdev = ${Math.min(...a).toFixed(3)}/${(a.reduce((u,r)=>u+r,0)/a.length).toFixed(3)}/${Math.max(...a).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",s[0]),a.length?0:1};var ve=`Usage: host [-aCdilrTvVw] [-c class] [-N ndots] [-t type] [-W time]
            [-R number] [-m flag] [-p port] hostname [server]
       -a is equivalent to -v -t ANY
       -A is like -a but omits RRSIG, NSEC, NSEC3
       -c specifies query class for non-IN data
       -C compares SOA records on authoritative nameservers
       -d is equivalent to -v
       -l lists all hosts in a domain, using AXFR
       -m set memory debugging flag (trace|record|usage)
       -N changes the number of dots allowed before root lookup is done
       -p specifies the port on the server to query
       -r disables recursive processing
       -R specifies number of retries for UDP packets
       -s a SERVFAIL response should stop query
       -t specifies the query type
       -T enables TCP/IP mode
       -U enables UDP mode
       -v enables verbose output
       -V print version number and exit
       -w specifies to wait forever for a reply
       -W specifies how long to wait for a reply
       -4 use IPv4 query transport only
       -6 use IPv6 query transport only
`;m.host=e=>{let t=null,s=[],n=[...e.args],o=l=>(e.err(l+ve),1);for(;n.length;){let l=n.shift();if(l==="--"){s.push(...n);break}if(l[0]!=="-"||l==="-"){s.push(l);continue}for(let u=1;u<l.length;u++){let r=l[u];if(r==="V")return e.err(`host 9.18.39-0ubuntu0.24.04.9-Ubuntu
`),0;if("ctNRmpW".includes(r)){let f=l.slice(u+1)||n.shift();if(f===void 0)return o(`host: option requires an argument -- ${r}
`);r==="t"&&(t=f.toUpperCase());break}if(!"aACdilrsTUvw46".includes(r))return o(`host: illegal option -- ${r}
`)}}let a=s[0];if(a===void 0)return o("");let i=R(e,a);return i?(e.out(t&&t!=="A"&&t!=="ANY"?`${a} has no ${t} record
`:`${a} has address ${i}
`),0):(e.out(`Host ${a} not found: 3(NXDOMAIN)
`),1)};m.nslookup=e=>{let t=R(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};m.dig=e=>{let t=e.args.includes("+short"),s=e.args.find(o=>!/^[+@-]/.test(o)&&!/^(A|MX|TXT|NS)$/.test(o))??"",n=R(e,s);if(t){n&&e.out(n+`
`);return}e.out(`
; <<>> DiG 9.18.28 <<>> ${s}
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: ${n?"NOERROR":"NXDOMAIN"}, id: 41822

;; QUESTION SECTION:
;${s}.			IN	A
${n?`
;; ANSWER SECTION:
${s}.		300	IN	A	${n}
`:""}
;; Query time: 2 msec
;; SERVER: 127.0.0.53#53(127.0.0.53) (UDP)

`)};m.ss=e=>{let t=e.args.join("").replace(/-/g,""),s=e.sh.net.listen??[],n=t.includes("p")&&e.who.name==="root",o=t.includes("u")===t.includes("t");if(t.includes("l"))e.out((o?b("Netid",6):"")+b("State",9)+"Recv-Q Send-Q Local Address:Port  Peer Address:Port "+(t.includes("p")?"Process":"")+`
`+s.filter(a=>t.includes("u")&&a.proto==="udp"||t.includes("t")&&a.proto==="tcp"||!/[tu]/.test(t)).map(a=>`${o?b(a.proto,6):""}${b(a.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${b(a.proto==="udp"?0:128,6)} ${g(`${a.addr}:${a.port}`,18)}  ${g(a.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${n?`users:(("${a.name}",pid=${a.pid},fd=3))`:""}
`).join(""));else{let i=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(l=>e.sh.procs.get(l.pid))];e.out(b("State",7)+"Recv-Q Send-Q "+g("Local Address:Port",22)+" "+g("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+i.map(l=>`ESTAB  0      0      ${g(l.local,22)} ${g(l.peer,22)}${n?` users:(("${l.name}",pid=${l.pid},fd=5))`:""}
`).join(""))}};m.traceroute=async e=>{let t=e.args.at(-1)??"",s=R(e,t);if(!s)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${s}), 30 hops max, 60 byte packets
`);let n=e.sh.net.ip??"10.20.4.17",o=n.replace(/\d+$/,"1"),a=s.replace(/\d+$/,"1")===o?[[t,s]]:[["_gateway",o],[t,s]];for(let i=0;i<a.length;i++)await e.wait(200),e.out(` ${i+1}  ${a[i][0]} (${a[i][1]})  ${(.3+i*.4).toFixed(3)} ms  ${(.31+i*.4).toFixed(3)} ms  ${(.29+i*.4).toFixed(3)} ms
`)};var J=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let s=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!s)return{e:3};let[,n,o,,a]=s,i=R(e,o);if(!i)return{e:6,h:o};let l=+(s[3]??(n==="https"?443:80)),u=i==="127.0.0.1"&&e.sh.net.fwd?.[l],r=u?u.R.net??{}:e.sh.net,f=u?u.host:o,d=u?u.port:l,h=u||i==="127.0.0.1"||i===e.sh.net.ip;if(h&&!(r.listen??[]).some(p=>p.port===d&&p.proto!=="udp"))return{e:7,h:o,port:l};let w=`${n}://${f}${d===80||d===443?"":":"+d}${a||"/"}`,$=r.http?.[w]??(h?r.http?.[w.replace(f,"localhost")]:void 0),k=Object.keys(r.http??{}).some(p=>p.startsWith(w.slice(0,w.indexOf("/",8)+1))||h&&p.startsWith(w.replace(f,"localhost").slice(0,w.replace(f,"localhost").indexOf("/",8)+1)));return!$&&!k?{e:7,h:o,port:s[3]??(n==="https"?443:80)}:{h:o,path:a||"/",proto:n,status:$?.status??($?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:U("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":$?.type??"text/html","Content-Length":($?$.body:ae).length,Connection:"keep-alive",...$?.headers},body:$?$.body:ae,bin:$?.bin}},ae=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,Q={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",418:"I'm a teapot",500:"Internal Server Error"};m.curl=async e=>{let[t,s]=y(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!s.length)throw new T("curl: try 'curl --help' or 'curl --manual' for more information",2);let n=s[0],o=J(e,n);for(let u=0;t.L&&o.headers?.Location&&u<5;u++)o=J(e,o.headers.Location);if(o.e)return(!t.s||t.S)&&e.err(o.e===6?`curl: (6) Could not resolve host: ${o.h}
`:o.e===7?`curl: (7) Failed to connect to ${o.h} port ${o.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),o.e;e.sh.note("http",n,o.status);let a=`HTTP/1.1 ${o.status} ${Q[o.status]??""}
`+Object.entries(o.headers).map(([u,r])=>`${u}: ${r}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${R(e,o.h)}:80...
* Connected to ${o.h} (${R(e,o.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${o.path} HTTP/1.1
> Host: ${o.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+a.split(`
`).filter(Boolean).map(u=>"< "+u+`
`).join("")+`<
`),t.f&&o.status>=400)return e.err(`curl: (22) The requested URL returned error: ${o.status}
`),22;let i=t.O?O(o.path.split("?")[0]):t.o,l=t.I?a:(t.i?a:"")+o.body;if(t.O&&!i)return e.err(`curl: Remote file name has no length!
`),23;if(i)e.vfs.write(e.abs(i),l,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(i)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${g(o.body.length,5)}  100 ${g(o.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(o.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(l)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,o.status).replace(/\\n/g,`
`))};m.wget=async e=>{let[t,s]=y(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!s.length)throw new T(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let n=/^\w+:/.test(s[0])?s[0]:"http://"+s[0],o=J(e,n),a=l=>{t.q||e.err(l)};if(a(`--${U("%F %T",e.sh.now())}--  ${n}
`),o.e)return a(o.e===6?`Resolving ${o.h} (${o.h})... failed: Name or service not known.
wget: unable to resolve host address '${o.h}'
`:`Connecting to ${o.h}... failed: Connection refused.
`),4;if(e.sh.note("http",n,o.status),a(`Resolving ${o.h} (${o.h})... ${R(e,o.h)}
Connecting to ${o.h} (${o.h})|${R(e,o.h)}|:80... connected.
HTTP request sent, awaiting response... ${o.status} ${Q[o.status]}
`),o.status>=400)return a(`${U("%F %T",e.sh.now())} ERROR ${o.status}: ${Q[o.status]}.
`),8;let i=t.O??(O(o.path.split("?")[0])||"index.html");if(i==="/"&&(i="index.html"),!t.O){let l=i;for(let u=1;e.vfs.exists(e.abs(i));u++)i=`${l}.${u}`}t.P&&(i=t.P+"/"+i),a(`Length: ${o.body.length} (${z(o.body.length)}) [${o.headers["Content-Type"]}]
Saving to: '${i}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(i),o.body,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(i)),a(`${b(i.slice(0,20),20)}100%[===================>] ${g(z(o.body.length),7)}  --.-KB/s    in 0s

${U("%F %T",e.sh.now())} (42.1 MB/s) - '${i}' saved [${o.body.length}/${o.body.length}]

`)};m.nano=async e=>{let t=e.args.filter(n=>!/^[-+]/.test(n))[0];if(!e.term?.nano)return 1;let s=t&&e.abs(t);if(s&&e.vfs.tryGet(s,{who:e.who})?.t==="d")return e.err(`"${t}" is a directory
`),1;await e.term.nano(s,t,e)};m.vim=async e=>{let t=e.args.filter(s=>!/^[-+]/.test(s))[0];if(!e.term?.vim)return 1;await e.term.vim(t&&e.abs(t),t,e)};m.vi=m.vim;m.sl=async e=>{e.sh.note("egg","sl"),await e.term.train?.()};m.cowsay=e=>{let t=(e.args.join(" ")||e.stdin?.trim()||"Moo?").match(/.{1,38}(\s|$)|.{1,38}/g).map(n=>n.trim()),s=Math.max(...t.map(n=>n.length));e.out(` ${"_".repeat(s+2)}
${t.map((n,o)=>t.length===1?`< ${n.padEnd(s)} >`:`${o===0?"/":o===t.length-1?"\\":"|"} ${n.padEnd(s)} ${o===0?"\\":o===t.length-1?"/":"|"}`).join(`
`)}
 ${"-".repeat(s+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`),e.sh.note("egg","cowsay")};var ue=["There is no cloud. It is just someone else's computer.","To understand recursion, first understand recursion.",`It is not DNS.
There is no way it is DNS.
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],ke=0;m.fortune=e=>{e.out(ue[ke++%ue.length]+`
`),e.sh.note("egg","fortune")};m.cmatrix=async e=>{e.sh.note("egg","cmatrix"),await e.term.matrix?.()};m.make=e=>e.args.join(" ")==="me a sandwich"?(e.who.name==="root"?(e.out(`Okay.
`),e.sh.note("egg","sandwich")):e.out(`What? Make it yourself.
`),0):(e.err(e.args[0]?`make: *** No rule to make target '${e.args[0]}'.  Stop.
`:`make: *** No targets specified and no makefile found.  Stop.
`),2);m["xdg-open"]=e=>{let t=e.args[0];if(!t)throw new T("xdg-open: no file or URL given");let s=/^https?:/.test(t)?t:e.vfs.read(e.abs(t),e.who),n=/https?:\/\/\S+/.exec(s);if(!n)return e.err(`xdg-open: no application knows how to open this
`),4;e.sh.note("open-link",n[0])};m.ed=e=>(e.out(`?
`),e.err(`(ed: this is all it ever says. Try nano or vim.)
`),1);for(let e of["reboot","shutdown","poweroff","halt"])m[e]=t=>t.who.name!=="root"?(t.err(`${e}: Only root can do that. Try: sudo ${e}
`),1):(t.out(`The system is going down now!
...
Just kidding. Other people are working on this server.
To start this lab again, use Reset at the top.
`),0);m.emacs=e=>{e.out(`emacs is a great operating system. It just lacks a decent editor.
Try nano or vim.
`),e.sh.note("egg","emacs")};function Ie(e,t=[],s){let n=new Set([...t,".","[",":"]);for(let o of Object.keys(m))n.has(o)||s.has(o)&&!["echo","pwd","test","true","false","printf","kill"].includes(o)||e.put("/usr/bin/"+o,{data:he+o,bin:!0,mode:o==="sudo"||o==="su"||o==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}export{me as a,v as b,he as c,Ie as d};
