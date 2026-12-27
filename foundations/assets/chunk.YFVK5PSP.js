import{x as oe,y as H,z as F}from"./chunk.P7ZD6M2W.js";import{a as se,b as q,c as m,e as D,f as U}from"./chunk.FMBA44WF.js";import{c as W,m as S,n as y}from"./chunk.HBBGTWQV.js";import{a as L,c as R,d as O,e as A,f as C,h as ne}from"./chunk.MKSCLQFE.js";var g=(e,t)=>String(e).padStart(t),b=(e,t)=>String(e).padEnd(t),re={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},ie=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:U("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((s,n)=>s.pid-n.pid)},K=(e,t)=>e.start==="now"?U("%H:%M",t.sh.now()):e.start,Y={pid:["PID",e=>e.pid,1],ppid:["PPID",e=>e.ppid,1],user:["USER",e=>e.user],comm:["COMMAND",e=>e.name],cmd:["CMD",e=>e.cmd],args:["COMMAND",e=>e.cmd],cpu:["%CPU",e=>e.cpu.toFixed(1),1],mem:["%MEM",e=>e.mem.toFixed(1),1],rss:["RSS",e=>e.rss,1],vsz:["VSZ",e=>e.vsz,1],ni:["NI",e=>e.ni??0,1],stat:["STAT",e=>e.stat],state:["S",e=>e.stat[0]],tty:["TT",e=>e.tty],time:["TIME",e=>e.time],start:["START",(e,t)=>K(e,t)]};for(let[e,t]of Object.entries({"%cpu":"cpu",pcpu:"cpu","%mem":"mem",pmem:"mem",command:"args",ucmd:"comm",nice:"ni",s:"state",lstart:"start",etime:"time",uid:"user"}))Y[e]=Y[t];m.ps=e=>{let t=[],s=null,n=[];for(let f=0;f<e.args.length;f++){let k=e.args[f],P=/^-?([a-zA-Z]*)o(.*)$/.exec(k);P&&!k.startsWith("--")&&(k[0]==="-"||/^(ax|a|e)?o$/.test(k))?(t.push(...(P[2]||e.args[++f]||"").split(",")),/[eAx]/.test(P[1])&&n.push("-e")):k==="-C"?s=e.args[++f]:n.push(k)}if(t.length||s){let f=ie(e),k=n.some(c=>/^-?[a-z]*[eAx][a-z]*$/.test(c)&&!c.startsWith("--")),P=n.findIndex(c=>/^-?p$/.test(c)),z=/--sort[= ](-?)%?(\w+)/.exec(n.join(" "));if(s?f=f.filter(c=>s.split(",").includes(c.name)):P>=0?f=f.filter(c=>(n[P+1]??"").split(",").includes(String(c.pid))):n.includes("-u")?f=f.filter(c=>c.user===n[n.indexOf("-u")+1]):k||(f=f.filter(c=>c.tty==="pts/0")),z){let c={pcpu:"cpu",pmem:"mem"}[z[2]]??z[2];f=[...f].sort((x,E)=>(z[1]?-1:1)*(typeof x[c]=="number"?x[c]-E[c]:String(x[c]).localeCompare(String(E[c]))))}if(!t.length)return e.out(`    PID TTY          TIME CMD
`+f.map(c=>`${g(c.pid,7)} ${b(c.tty,8)} 00:0${c.time} ${c.name}
`).join("")),f.length?0:1;let N=t.map(c=>{let[x,E]=c.split("="),j=Y[x.toLowerCase()];if(!j)throw new S(`error: unknown user-defined format specifier "${x}"

Usage:
 ps [options]`);return[E??(c.includes("=")?"":j[0]),j[1],j[2]]}),G=[N.map(c=>c[0]),...f.map(c=>N.map(x=>String(x[1](c,e))))],te=N.map((c,x)=>Math.max(...G.map(E=>E[x].length)));return N.every(c=>c[0]==="")&&G.shift(),e.out(G.map(c=>c.map((x,E)=>N[E][2]?g(x,te[E]):E===c.length-1?x:b(x,te[E])).join(" ")+`
`).join("")),f.length?0:1}let o=e.args.join(" ").replace(/-/g,""),r=ie(e),u=/\bef|\be\b.*\bf\b|\beF/.test(o),l=/aux|ax|au\b/.test(o),a=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),i=r,p=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(o),d=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(d&&!l){let f=d[1]??d[2];if(!e.sh.users[f])return e.err(`error: user name does not exist
`),1;i=r.filter(k=>k.user===f)}if(p&&(i=r.filter(f=>p[1].split(",").includes(String(f.pid)))),a){let f={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[a[2]]??"pid";i=[...i].sort((k,P)=>(a[1]?-1:1)*(k[f]-P[f]))}let h=f=>e.tty&&!/ww/.test(o)?f.slice(0,Math.max(20,(e.term?.cols??80)-f.w)):f,w=e.tty?e.term?.cols??80:999,$=f=>(f.length>w?f.slice(0,w):f)+`
`,v=f=>{let[k,P]=f.split(":");return`00:${k.padStart(2,"0")}:${P}`};/f/.test(o)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),l?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+i.map(f=>$(`${b(f.user.slice(0,8),8)} ${g(f.pid,7)} ${g(f.cpu.toFixed(1),4)} ${g(f.mem.toFixed(1),4)} ${g(f.vsz,6)} ${g(f.rss,5)} ${b(f.tty,8)} ${b(f.stat,4)} ${b(K(f,e),7)} ${g(f.time,4)} ${f.cmd}`)).join("")):u||/\bf\b|ef/.test(o)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(u?i:i.filter(f=>f.tty==="pts/0"||p)).map(f=>$(`${b(f.user.slice(0,8),8)} ${g(f.pid,7)} ${g(f.ppid,7)} ${g(Math.round(f.cpu),2)} ${b(K(f,e),5)} ${b(f.tty,8)} ${v(f.time)} ${f.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(o)||d||p?i:i.filter(f=>f.tty==="pts/0")).map(f=>$(`${g(f.pid,7)} ${b(f.tty,8)} ${v(f.time)} ${f.name}`)).join(""))};m.pstree=e=>{let[t]=y(e,"pua"),s=e.sh.procs.list,n=(r,u,l,a)=>{e.out((a?"":u+(l?"└─":"├─"))+r.name+(t.p?`(${r.pid})`:"")+`
`);let i=s.filter(p=>p.ppid===r.pid&&p!==r);i.forEach((p,d)=>n(p,a?"":u+(l?"  ":"│ "),d===i.length-1))},o=s.find(r=>r.pid===1);o&&n(o,"",!0,!0)};m.top=async e=>{let[t]=y(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(me(e,200))};function me(e,t,s="cpu"){let n=[...e.sh.procs.list].sort((h,w)=>w[s]-h[s]||h.pid-w.pid),o=Math.min(99,n.reduce((h,w)=>h+w.cpu,0)/4),r=3907.5,u=1100+n.reduce((h,w)=>h+w.rss/1024,0)*.4,l=e.vfs?.sys?.perf?se.get(e):null,a=l?.m,i=h=>(h/1024).toFixed(1),p=l?.wa??.1,d=Math.min(o,100-p);return`top - ${U("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${l?l.l.map(h=>h.toFixed(2)).join(", "):`${(o/25).toFixed(2)}, 0.42, 0.31`}
Tasks: ${g(n.length,3)} total,   ${n.filter(h=>h.cpu>5).length||1} running, ${g(n.length-1,3)} sleeping,   ${n.filter(h=>h.stat[0]==="T").length} stopped,   ${n.filter(h=>h.stat[0]==="Z").length} zombie
%Cpu(s): ${g((d*.8).toFixed(1),4)} us, ${g((d*.2).toFixed(1),4)} sy,  0.0 ni, ${g(Math.max(0,100-d-p).toFixed(1),4)} id, ${g(p.toFixed(1),4)} wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${r} total,   ${a?i(a.free):(r-u-900).toFixed(1)} free,   ${a?i(a.used):u.toFixed(1)} used,    ${a?i(a.cache):"900.0"} buff/cache
MiB Swap:   2048.0 total,   ${a?i(2097148-a.sw):"2048.0"} free,      ${a?i(a.sw):"0.0"} used.   ${a?i(a.free+a.cache*.8):(r-u).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+n.slice(0,t).map(h=>`${g(h.pid,7)} ${b(h.user.slice(0,8),8)} ${g(20+h.ni,3)} ${g(h.ni,3)} ${g(h.vsz,7)} ${g(h.rss,6)} ${g(Math.round(h.rss*.6),6)} ${h.cpu>5?"R":h.stat[0]} ${g(h.cpu.toFixed(1),5)} ${g(h.mem.toFixed(1),5)} ${g(h.time+".00",9)} ${h.name}
`).join("")}var B=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:re[t]?re[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));m.kill=e=>{let t=[...e.args],s=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(s=B(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(s=B(e,t[0].slice(1)),t=t.slice(1)),s==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let n=0;for(let o of t){let r=o;if(o[0]==="%"){let l=Z(e,o);if(!l){e.err(`bash: kill: ${o}: no such job
`),n=1;continue}if(!l.proc){l.killed=!0,l.interrupt();continue}r=l.proc.pid,s===18&&l.cont()}if(!/^\d+$/.test(String(r))){e.err(`bash: kill: ${o}: arguments must be process or job IDs
`),n=1;continue}if(+r==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),n=1;continue}let u=e.sh.procs.kill(+r,s,e.who);u!=="ok"?(e.err(`bash: kill: (${r}) - ${u==="ESRCH"?"No such process":"Operation not permitted"}
`),n=1):e.sh.note("killed",+r,s)}return n};var le=(e,t,s)=>{try{new RegExp(t??"")}catch{throw new S(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(n=>(s.x?n.name===t:new RegExp(t).test(s.f?n.cmd:n.name))&&(!s.u||n.user===s.u))};m.pgrep=e=>{let[t,s]=y(e,"flaxu:c",{full:"f"});if(!s.length&&!t.u)throw new S("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let n=le(e,s[0]??".",t);return t.c?e.out(n.length+`
`):e.out(n.map(o=>o.pid+(t.a?" "+o.cmd:t.l?" "+o.name:"")+`
`).join("")),+!n.length};m.pkill=e=>{let t=15,s=e.args.filter(l=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(l)?(t=B(e,l.slice(1)),!1):!0),[n,o]=y({...e,args:s},"fxu:",{full:"f"}),r=le(e,o[0]??"^$",n),u=r.length?0:1;for(let l of r)e.sh.procs.kill(l.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${l.pid} failed: Operation not permitted
`),u=1):e.sh.note("killed",l.pid,t);return u};m.killall=e=>{let t=15,s=e.args.filter(r=>/^-/.test(r)?(t=B(e,r.slice(1)),!1):!0),n=e.sh.procs.list.filter(r=>r.name===s[0]);if(!n.length)return e.err(`${s[0]}: no process found
`),1;let o=0;for(let r of n)e.sh.procs.kill(r.pid,t,e.who)==="EPERM"?(e.err(`${s[0]}(${r.pid}): Operation not permitted
`),o=1):e.sh.note("killed",r.pid,t);return o};var Z=(e,t)=>{let s=e.sh.jobs.filter(o=>o!==e.io.job);if(!t||t==="%%"||t==="%+")return s.at(-1);if(t==="%-")return s.at(-2);let n=String(t).replace("%","");return s.find(o=>String(o.id)===n||o.cmd.startsWith(n))};m.jobs=e=>{let[t]=y(e,"lpr"),s=e.sh.jobs;s.forEach((n,o)=>e.out(t.p?(n.proc?.pid??"")+`
`:`[${n.id}]${o===s.length-1?"+":o===s.length-2?"-":" "} ${t.l?g(n.proc?.pid??"",5)+" ":" "}${b({running:"Running",stopped:"Stopped",done:n.killed?"Terminated":"Done"}[n.state],24)}${n.cmd}${n.state==="running"?" &":""}
`)),e.sh.jobs=s.filter(n=>n.state!=="done")};m.bg=e=>{let t=Z(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};m.fg=async e=>{let t=Z(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let s=e.io.job,n=s&&{i:s.interrupt,s:s.stop};s&&(s.interrupt=()=>t.interrupt(),s.stop=()=>t.stop()),t.cont();let o=await Promise.race([t.done,t.stopP()]);return s&&(s.interrupt=n.i,s.stop=n.s),o.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(r=>r!==t),o.code)};m.wait=async e=>{for(let t of e.sh.jobs.filter(s=>s.state==="running"&&s!==e.io.job))for(;t.state==="running";)await e.wait(60)};m.nice=async e=>{let[t,s]=y({...e,args:e.args.map(n=>/^-\d+$/.test(n)?"-n"+n.slice(1):n)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!s.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(s,e.io)};m.renice=e=>{let t=e.args.filter(o=>o!=="-n"&&o!=="-p"),s=+t[0],n=e.sh.procs.get(t[1]);if(!n)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(n.user!==e.who.name||s<n.ni))return e.err(`renice: failed to set priority for ${n.pid} (process ID): ${n.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${n.pid} (process ID) old priority ${n.ni}, new priority ${s}
`),n.ni=s};m.nohup=async e=>{if(!e.args.length)throw new S(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:s=>e.vfs.write(t,s,e.who,{append:!0})})};m.time=async e=>{let t=performance.now(),s=e.args.length?await e.sh.invoke(e.args,e.io):0,n=(performance.now()-t)/1e3;return e.err(`
real	0m${n.toFixed(3)}s
user	0m${(n*.4).toFixed(3)}s
sys	0m${(n*.1).toFixed(3)}s
`),s};m.timeout=async e=>{let[,t]=y(e,"s:k:",{},{stopAtFirst:!0}),s=parseFloat(t[0])*1e3,n=e.sh.newJob(t.slice(1).join(" "));n.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:n})}catch(u){if(u instanceof W)return 124;throw u}});let o=setTimeout(()=>n.interrupt(),s),r=await n.done;return clearTimeout(o),r.code};m.watch=async e=>{let[t,s]=y(e,"n:d",{},{stopAtFirst:!0}),n=+(t.n??2);for(;;){let o="";await e.sh.invoke(s,{...e.io,tty:!1,out:r=>o+=r,err:r=>o+=r}),e.term.clear(),e.out(`Every ${n.toFixed(1)}s: ${s.join(" ")}${g(e.sh.host+": "+U("%T",e.sh.now()),30)}

${o}`),await e.wait(n*1e3)}};m.free=e=>{let[t]=y(e,"hmgbs:"),s=t.h?n=>D(n*1024).replace(/([KMG])$/,"$1i"):t.m?n=>Math.round(n/1024):t.g?n=>Math.round(n/1048576):n=>n;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(n=>g(s(n),12)).join("")}
Swap:   ${[2097148,0,2097148].map(n=>g(s(n),12)).join("")}
`)};m.du=e=>{let[t,s]=y(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),n=l=>t.b?l:t.h?D(l):t.m?Math.ceil(l/1048576):Math.ceil(l/1024),o=new Set,r=0,u=0;for(let l of s.length?s:["."]){let a=e.abs(l);if(!e.vfs.exists(a)){e.err(`du: cannot access '${l}': No such file or directory
`),u=1;continue}let i=t.s?0:t.d!=null?+t.d:1/0,p=(d,h,w)=>{let $=e.vfs.get(d,{follow:!1}),v=$.t==="f"&&$.links>1&&(o.has($)||!o.add($))?0:$.t==="f"?t.b?e.vfs.size($):Math.ceil(e.vfs.size($)/4096)*4096:$.t==="l"?0:4096;if($.t==="d")if(e.vfs.can($,"r",e.who)&&e.vfs.can($,"x",e.who))for(let[f]of e.vfs.list(d,e.who))v+=p(O(f,d),h.replace(/\/$/,"")+"/"+f,w+1);else e.err(`du: cannot read directory '${h}': Permission denied
`),u=1;return w<=i&&($.t==="d"||t.a||w===0)&&e.out(`${n(v)}	${h}
`),v};r+=p(a,l,0)}return t.c&&e.out(`${n(r)}	total
`),u};m.lscpu=e=>e.out(`Architecture:             x86_64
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
`)};m.last=e=>e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)","reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].join(`
`)+`

wtmp begins Thu Oct  1 00:00:12 2026
`);async function ge(e,t,s){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let n=0;n<3;n++){if(await e.term.ask(s,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;n<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}m.sudo=async e=>{let[t,s]=y(e,"iu:lsknvEHbU:",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!s.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new S(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;let n=t.u??"root",o=e.vfs.exists("/etc/sudoers");if(o&&e.who.name!=="root")for(let w of oe(e.vfs).errors)e.err(w+`
`);let r=s[0]&&(s[0].includes("/")?e.abs(s[0]):e.sh.find(s[0])?.path??"/usr/bin/"+s[0]),u=e.who.name==="root"?{np:!0}:o?t.i||t.s?H(e.vfs,e.who,n,"/bin/bash",[]):s[0]&&!t.l?H(e.vfs,e.who,n,r,s.slice(1)):F(e.vfs,e.who).length?{}:null:e.who.groups.includes("sudo")?{}:null,l=e.who.name==="root"||!o?!!u:F(e.vfs,e.who).length>0,a=w=>e.vfs.sys?.log("sudo",`${e.who.name.padStart(8)} : ${w}TTY=pts/0 ; PWD=${e.sh.cwd} ; USER=${n} ; COMMAND=${t.i||t.s?"/bin/bash":[r,...s.slice(1)].join(" ")}`,{fac:"authpriv",unit:"session-412.scope",pri:w?1:5});if(!u?.np&&!await ge(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(l&&!u)return a("command not allowed ; "),e.err(`Sorry, user ${e.who.name} is not allowed to execute '${[r??"/bin/bash",...s.slice(1)].join(" ")}' as ${n} on ${e.sh.host}.
`),e.sh.note("sudo-denied",e.who.name),1;if(!l)return a("user NOT in sudoers ; "),e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${t.U??e.who.name} may run the following commands on ${e.sh.host}:
${(e.who.name==="root"||!o?["    (ALL : ALL) ALL"]:F(e.vfs,t.U&&e.sh.users[t.U]?{name:t.U,...e.sh.users[t.U]}:e.who)).join(`
`)}
`),e.sh.note("sudo-list",t.U??e.who.name),0;let i=t.u??"root";if(!e.sh.users[i]||i==="_groups")return e.err(`sudo: unknown user ${i}
sudo: error initializing audit plugin sudoers_audit
`),1;if(a(""),t.i||t.s)return de(e,i,t.i),0;if(["cd","export","alias","source"].includes(s[0]))return e.err(`sudo: ${s[0]}: command not found
${s[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let p=e.sh.user,d={...e.sh.vars};e.sh.user={name:i,...e.sh.users[i]},Object.assign(e.sh.vars,{USER:i,LOGNAME:i,SUDO_USER:p.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",s[0]);let h=e.sh.frames.length;try{return e.sh.find(s[0])?await e.sh.invoke(s,e.io):(e.err(`sudo: ${s[0]}: command not found
`),1)}finally{e.sh.frames.length===h?(e.sh.user=p,e.sh.vars={...d,OLDPWD:e.sh.vars.OLDPWD}):e.sh.frames[h]&&Object.assign(e.sh.frames[h],{user:p,vars:d})}};function de(e,t,s=!0){let n=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),s||(e.sh.cwd=n)}),e.sh.note("became",t)}m.su=async e=>{let s=e.args.filter(o=>o!=="-"&&o!=="-l")[0]??"root";if(!e.sh.users[s]||s==="_groups")return e.err(`su: user ${s} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let o=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[s].password||e.sh.users[s].locked||o!==e.sh.users[s].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}let n=e.sh.users[s];if(n.expire!==void 0&&n.expire!==""&&n.expire!==null&&n.expire*864e5<e.sh.now())return e.err(`Your account has expired; please contact your system administrator.
su: User account has expired
`),1;if(/nologin|false/.test(n.shell??""))return e.out(`This account is currently not available.
`),1;de(e,s,e.args.includes("-")||e.args.includes("-l"))};var I=e=>{let t="";for(let s=0;s<e.length;s+=8192)t+=String.fromCharCode(...e.subarray(s,s+8192));return t},pe=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),ce=e=>!e.some(t=>t===0||t>127&&t<160),_=e=>ce(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:I(e),bin:!0};async function fe(e,t){let s=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(s).arrayBuffer())}var X=e=>fe(e,new CompressionStream("gzip")),V=async e=>{try{return await fe(e,new DecompressionStream("gzip"))}catch{return null}};function $e(e){let t=[],s=new TextEncoder;for(let u of e){let l=new Uint8Array(512),a=(d,h,w)=>l.set(s.encode(d).slice(0,w),h),i=(d,h,w)=>a(d.toString(8).padStart(w-1,"0"),h,w),p=u.node.t==="f"?R(u.node):new Uint8Array;a(u.name,0,100),i(u.node.mode&4095,100,8),i(1e3,108,8),i(1e3,116,8),i(p.length,124,12),i(Math.floor(u.node.m/1e3),136,12),a("        ",148,8),a(u.node.t==="d"?"5":u.node.t==="l"?"2":"0",156,1),u.node.t==="l"&&a(u.node.target,157,100),a("ustar\x0000",257,8),a(u.node.u,265,32),a(u.node.g,297,32),a(l.reduce((d,h)=>d+h,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(l,p,new Uint8Array((512-p.length%512)%512))}t.push(new Uint8Array(1024));let n=t.reduce((u,l)=>u+l.length,0),o=new Uint8Array(n),r=0;for(let u of t)o.set(u,r),r+=u.length;return o}function we(e){let t=new TextDecoder,s=[],n=0,o=(r,u)=>t.decode(e.slice(n+r,n+r+u)).replace(/\0.*$/s,"");if(o(257,5)!=="ustar")return null;for(;n+512<=e.length&&e[n];){let r=parseInt(o(124,12),8)||0;s.push({name:o(0,100),mode:parseInt(o(100,8),8),m:parseInt(o(136,12),8)*1e3,type:o(156,1),target:o(157,100),u:o(265,32),g:o(297,32),data:e.slice(n+512,n+512+r),size:r}),n+=512+Math.ceil(r/512)*512}return s}var ee=(e,t)=>{let s=e.abs(t);return e.vfs.read(s,e.who),e.vfs.get(s,{who:e.who})};m.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[s,n]=y({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!s.c&&!s.x&&!s.t)throw new S(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!s.f)throw new S(s.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let o=s.C?e.abs(s.C):e.sh.cwd,r=0;if(s.c){if(!n.length)throw new S(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let i=[],p=!1;for(let h of n){let w=O(h,o);if(!e.vfs.tryGet(w,{who:e.who})){e.err(`tar: ${h}: Cannot stat: No such file or directory
`),r=2;continue}h[0]==="/"&&!p&&(e.err("tar: Removing leading `/' from member names\n"),p=!0);for(let $ of e.vfs.descend(w,e.who)){let v=(h.replace(/\/+$/,"")+$.path.slice(w.length)).replace(/^\/+/,"");if($.path===e.abs(s.f)){e.err(`tar: ${v}: file is the archive; not dumped
`);continue}if(!(s.X&&C($.path).match(new RegExp("^"+s.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if($.node.t==="d"&&(v+="/"),$.node.t==="f"&&!e.vfs.can($.node,"r",e.who)){e.err(`tar: ${v}: Cannot open: Permission denied
`),r=2;continue}i.push({name:v,node:$.node}),s.v&&e.out(v+`
`)}}}r&&e.err(`tar: Exiting with failure status due to previous errors
`);let d=$e(i);return(s.z||/\.t?gz$/.test(s.f)&&s.z)&&(d=await X(d)),e.vfs.write(e.abs(s.f),I(d),e.who,{bin:!0}),e.sh.note("wrote",e.abs(s.f)),r||e.sh.note("tar-made"),r}let u;try{u=R(ee(e,s.f))}catch(i){if(!(i instanceof L))throw i;return e.err(`tar: ${s.f}: Cannot open: ${i.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(s.f)),u[0]===31&&u[1]===139)u=await V(u);else if(s.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let l=u&&we(u);if(!l)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let a=n.length?l.filter(i=>n.some(p=>i.name===p||i.name.startsWith(p.replace(/\/?$/,"/")))):l;for(let i of n)l.some(p=>p.name.replace(/\/$/,"")===i.replace(/\/$/,""))||(e.err(`tar: ${i}: Not found in archive
`),r=2);for(let i of a){if(s.t){e.out(s.v?`${ne({t:i.type==="5"?"d":i.type==="2"?"l":"f",mode:i.mode})} ${i.u}/${i.g} ${g(i.size,9)} ${U("%F %H:%M",i.m)} ${i.name}
`:i.name+`
`);continue}s.v&&e.out(i.name+`
`);let p=O(i.name,o);try{if(i.type==="5")e.vfs.mkdir(p,e.who,{parents:!0,mode:i.mode});else if(e.vfs.exists(A(p))||e.vfs.mkdir(A(p),e.who,{parents:!0}),i.type==="2")e.vfs.link(i.target,p,e.who);else{let d=_(i.data);e.vfs.write(p,d.data,e.who,{bin:d.bin,mode:i.mode,m:i.m})}}catch(d){if(!(d instanceof L))throw d;e.err(`tar: ${i.name}: Cannot open: ${d.message}
`),r=2}}return r&&s.x&&e.err(`tar: Exiting with failure status due to previous errors
`),r};m.gzip=async e=>{let[t,s]=y(e,"dkcvflr123456789",{keep:"k",decompress:"d",stdout:"c",verbose:"v"}),n=t.d||e.name==="gunzip"||e.name==="zcat";if(!s.length){let r=e.stdin??"";if(n){let u=await V(pe(r));if(!u)return e.err(`
gzip: stdin: not in gzip format
`),1;e.out(_(u).data)}else e.out(I(await X(new TextEncoder().encode(r))));return}let o=0;for(let r of s){let u;try{u=ee(e,r)}catch(a){if(!(a instanceof L))throw a;e.err(`gzip: ${r}: ${a.message}
`),o=1;continue}if(u.t==="d"){e.err(`gzip: ${r} is a directory -- ignored
`),o=2;continue}let l=R(u);if(n){let a=await V(l);if(!a){e.err(`
gzip: ${r}: not in gzip format
`),o=1;continue}let i=_(a);if(t.c||e.name==="zcat"){e.out(i.data);continue}if(!/\.t?gz$/.test(r)){e.err(`gzip: ${r}: unknown suffix -- ignored
`),o=2;continue}e.vfs.write(e.abs(r.replace(/\.tgz$/,".tar").replace(/\.gz$/,"")),i.data,e.who,{bin:i.bin,mode:u.mode})}else{if(/\.gz$/.test(r)){e.err(`gzip: ${r} already has .gz suffix -- unchanged
`),o=2;continue}let a=await X(l);if(t.c){e.out(I(a));continue}e.vfs.write(e.abs(r+".gz"),I(a),e.who,{bin:!0,mode:u.mode}),t.v&&e.err(`${r}:	${g((100-a.length/Math.max(1,l.length)*100).toFixed(1),5)}% -- replaced with ${r}.gz
`)}t.k||e.vfs.remove(e.abs(r),e.who)}return o};m.gunzip=m.gzip;m.zcat=m.gzip;var be=Array.from({length:256},(e,t)=>{for(let s=0;s<8;s++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),ye=e=>{let t=-1;for(let s of e)t=be[(t^s)&255]^t>>>8;return~t>>>0};m.zip=e=>{let[t,s]=y(e,"rq9e",{recurse:"r"});if(s.length<2)return e.err(`zip error: Nothing to do!
`),12;let n=s[0];/\.zip$/.test(n)||(n+=".zip");let o=[];for(let a of s.slice(1)){let i=e.abs(a);if(!e.vfs.exists(i)){e.out(`	zip warning: name not matched: ${a}
`);continue}for(let p of e.vfs.descend(i,e.who)){if(p.depth&&!t.r)break;let d=a.replace(/\/$/,"")+p.path.slice(i.length);p.node.t==="d"?o.push([d+"/",new Uint8Array]):p.node.t==="f"&&(e.vfs.read(p.path,e.who),o.push([d,R(p.node)]))}}if(!o.length)return e.out(`
zip error: Nothing to do! (${n})
`),12;let r="",u="",l=(a,i)=>{let p="";for(let d=0;d<i;d++)p+=String.fromCharCode(a>>>8*d&255);return p};for(let[a,i]of o){let p=l(20,2)+l(0,2)+l(0,2)+l(18944,2)+l(23410,2)+l(ye(i),4)+l(i.length,4)+l(i.length,4)+l(a.length,2)+l(0,2),d=r.length;r+="PK"+p+a+I(i),u+="PK"+l(20,2)+p+l(0,2)+l(0,2)+l(0,2)+l(0,4)+l(d,4)+a,t.q||e.out(`  adding: ${a} (stored 0%)
`)}e.vfs.write(e.abs(n),r+u+"PK"+l(0,4)+l(o.length,2)+l(o.length,2)+l(u.length,4)+l(r.length,4)+l(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n))};m.unzip=e=>{let[t,s]=y(e,"lqod:"),n=s[0];if(!n)throw new S("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(n))&&e.vfs.exists(e.abs(n+".zip"))&&(n+=".zip"),!e.vfs.exists(e.abs(n)))return e.err(`unzip:  cannot find or open ${n}, ${n}.zip or ${n}.ZIP.
`),9;let o=I(R(ee(e,n))),r=0,u=[],l=(i,p)=>{let d=0;for(let h=0;h<p;h++)d+=o.charCodeAt(r+i+h)*256**h;return d};for(;o.startsWith("PK",r);){let i=l(26,2),p=l(18,4),d=l(28,2);u.push([o.slice(r+30,r+30+i),o.slice(r+30+i+d,r+30+i+d+p)]),r+=30+i+d+p}if(!u.length)return e.err(`Archive:  ${n}
  End-of-central-directory signature not found.
`),9;if(e.out(`Archive:  ${n}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+u.map(([i,p])=>`${g(p.length,9)}  2026-11-18 09:16   ${i}
`).join("")+`---------                     -------
${g(u.reduce((i,p)=>i+p[1].length,0),9)}                     ${u.length} file${u.length>1?"s":""}
`),0;let a=t.d?e.abs(t.d):e.sh.cwd;for(let[i,p]of u){let d=O(i,a);if(i.endsWith("/"))e.vfs.mkdir(d,e.who,{parents:!0}),t.q||e.out(`   creating: ${i}
`);else{e.vfs.exists(A(d))||e.vfs.mkdir(A(d),e.who,{parents:!0});let h=_(pe(p));e.vfs.write(d,h.data,e.who,{bin:h.bin}),t.q||e.out(` extracting: ${i}
`)}}};var T={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],shellcheck:["0.9.0-1",2410,"lint tool for shell scripts"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};m.apt=async e=>{let[t,s]=y(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[n,...o]=s,r=e.who.name==="root",u=a=>!e.sh.missing.has(a)&&e.sh.cmds[a]&&e.vfs.exists("/usr/bin/"+a)||e.sh.installed?.has(a);if(!n)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(n)&&!r)return e.err(n==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;let l=async a=>{e.tty&&await e.wait(a)};if(n==="update"){let a="http://archive.ubuntu.test/ubuntu noble";for(let[i,p]of["Hit:1 "+a+" InRelease","Get:2 "+a+"-updates InRelease [126 kB]","Get:3 "+a+"-security InRelease [126 kB]","Get:4 "+a+"-updates/main amd64 Packages [1,024 kB]"].entries())e.out(p+`
`),await l(i?260:120);return e.out(`Fetched 1,276 kB in 1s (1,204 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
3 packages can be upgraded. Run 'apt list --upgradable' to see them.
`),e.sh.aptFresh=!0,e.sh.note("apt","update"),0}if(n==="install"||n==="remove"||n==="purge"){e.out(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`);for(let d of o)if(!T[d])return e.err(`E: Unable to locate package ${d}
`),100;if(!o.length)return 0;let a=n!=="install",i=o.filter(d=>a?u(d):!u(d));for(let d of o)i.includes(d)||e.out(a?`Package '${d}' is not installed, so not removed
`:`${d} is already the newest version (${T[d][0]}).
`);if(!i.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let p=i.reduce((d,h)=>d+T[h][1],0);if(e.out(`The following ${a?"packages will be REMOVED":"NEW packages will be installed"}:
  ${i.join(" ")}
0 upgraded, ${a?0:i.length} newly installed, ${a?i.length:0} to remove and 3 not upgraded.
${a?"":`Need to get ${p} kB of archives.
`}After this operation, ${p*3} kB ${a?"disk space will be freed":"of additional disk space will be used"}.
`),!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let d of i){if(a){e.out(`Removing ${d} (${T[d][0]}) ...
`),e.sh.missing.add(d),e.sh.installed?.delete(d),e.vfs.exists("/usr/bin/"+d)&&e.vfs.remove("/usr/bin/"+d,null);continue}e.out(`Get:1 http://archive.ubuntu.test/ubuntu noble/universe amd64 ${d} amd64 ${T[d][0]} [${T[d][1]} kB]
`),await l(380),e.out(`Selecting previously unselected package ${d}.
(Reading database ... 118432 files and directories currently installed.)
Preparing to unpack .../${d}_${T[d][0]}_amd64.deb ...
Unpacking ${d} (${T[d][0]}) ...
`),await l(320),e.out(`Setting up ${d} (${T[d][0]}) ...
Processing triggers for man-db (2.12.0-4build2) ...
`),(e.sh.installed??=new Set).add(d),e.sh.missing.delete(d),e.vfs.put("/usr/bin/"+d,{data:he,bin:!0,mode:493}),e.sh.note("apt","install",d)}return 0}if(n==="search"){let a=Object.entries(T).filter(([i,p])=>(i+p[2]).toLowerCase().includes((o[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+a.map(([i,p])=>`${e.tty?q.grn+i+q.r:i}/noble ${p[0]} amd64${u(i)?" [installed]":""}
  ${p[2]}

`).join("")),e.sh.note("apt","search"),0}if(n==="show"){let a=T[o[0]];return a?(e.out(`Package: ${o[0]}
Version: ${a[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${a[1]*3} kB
Download-Size: ${a[1]} kB
Description: ${a[2]}

`),0):(e.err(`N: Unable to locate package ${o[0]}
E: No packages found
`),100)}if(n==="list")return e.out(`Listing... Done
`+(t.U&&e.vfs.sys?.upg?.length===0?"":t.U?`curl/noble-updates 8.5.0-2.6 amd64 [upgradable from: 8.5.0-2.4]
openssl/noble-updates 3.0.13-1.5 amd64 [upgradable from: 3.0.13-1.4]
tzdata/noble-updates 2026c-0 all [upgradable from: 2026a-0]
`:Object.entries(T).filter(([a])=>!t.I||u(a)).map(([a,i])=>`${a}/noble ${i[0]} amd64${u(a)?" [installed]":""}
`).join(""))),0;if(n==="upgrade"&&e.vfs.sys?.admin){let a=e.vfs.sys,i=a.upg??["curl","openssl","tzdata"];if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${i.length?`The following packages will be upgraded:
  ${i.join(" ")}
`:""}${i.length} upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),!i.length)return 0;if(!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let p of i){e.out(`Unpacking ${p} ...
Setting up ${p} ...
`),await l(260);let d=e.vfs.tryGet("/var/log/dpkg.log");d&&(d.data+=`${U("%F %T",e.sh.now())} upgrade ${p}:amd64
`)}return a.upg=[],e.sh.note("apt","upgrade"),0}return n==="upgrade"?(e.out(`Reading package lists... Done
Calculating upgrade... Done
The following packages will be upgraded:
  curl openssl tzdata
3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),0):(e.err(`E: Invalid operation ${n}
`),100)};m["apt-get"]=m.apt;m.dpkg=e=>{if(e.args[0]==="-l")e.out(`Desired=Unknown/Install/Remove/Purge/Hold
||/ Name       Version          Architecture Description
+++-==========-================-============-=================================
`+Object.entries(T).filter(([t])=>e.vfs.exists("/usr/bin/"+t)).map(([t,s])=>`ii  ${b(t,10)} ${b(s[0],16)} amd64        ${s[2]}
`).join(""));else if(e.args[0]==="-S"){let t=C(e.args[1]??"");e.out(`${T[t]?t:"coreutils"}: /usr/bin/${t}
`)}else return e.err(`dpkg: error: need an action option
`),2};var he="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",M=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);m.ip=e=>{let[t,s]=y(e,"brcs46",{brief:"b"}),n=e.sh.net.ip??"10.20.4.17",o=s[0]??"";if(/^a/.test(o))e.out(e.args.some(r=>/^-br/.test(r))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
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
`),255};m.ping=async e=>{let[t,s]=y(e,"c:i:W:q4");if(!s[0])throw new S("ping: usage error: Destination address required",1);let n=M(e,s[0]);if(!n)return e.err(`ping: ${s[0]}: Name or service not known
`),2;let o=e.sh.net.up?.includes(n)||n.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(n);e.out(`PING ${s[0]} (${n}) 56(84) bytes of data.
`);let r=[],u=0,l=t.c?+t.c:1/0;try{for(;u<l;){if(u++,o){let a=n.startsWith("127")?.03:.3+Math.random()*.5;r.push(a),e.out(`64 bytes from ${s[0]===n?"":s[0]+" ("}${n}${s[0]===n?"":")"}: icmp_seq=${u} ttl=64 time=${a.toFixed(3)} ms
`)}u<l&&await e.wait(+(t.i??1)*1e3)}}catch(a){if(!(a instanceof W))throw a}return e.out(`
--- ${s[0]} ping statistics ---
${u} packets transmitted, ${r.length} received, ${Math.round((1-r.length/u)*100)}% packet loss, time ${(u-1)*1e3}ms
`+(r.length?`rtt min/avg/max/mdev = ${Math.min(...r).toFixed(3)}/${(r.reduce((a,i)=>a+i,0)/r.length).toFixed(3)}/${Math.max(...r).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",s[0]),r.length?0:1};m.host=e=>{let t=M(e,e.args[0]??"");if(!t)return e.out(`Host ${e.args[0]} not found: 3(NXDOMAIN)
`),1;e.out(`${e.args[0]} has address ${t}
`)};m.nslookup=e=>{let t=M(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};m.dig=e=>{let t=e.args.includes("+short"),s=e.args.find(o=>!/^[+@-]/.test(o)&&!/^(A|MX|TXT|NS)$/.test(o))??"",n=M(e,s);if(t){n&&e.out(n+`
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
`+s.filter(r=>t.includes("u")&&r.proto==="udp"||t.includes("t")&&r.proto==="tcp"||!/[tu]/.test(t)).map(r=>`${o?b(r.proto,6):""}${b(r.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${b(r.proto==="udp"?0:128,6)} ${g(`${r.addr}:${r.port}`,18)}  ${g(r.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${n?`users:(("${r.name}",pid=${r.pid},fd=3))`:""}
`).join(""));else{let u=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(l=>e.sh.procs.get(l.pid))];e.out(b("State",7)+"Recv-Q Send-Q "+g("Local Address:Port",22)+" "+g("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+u.map(l=>`ESTAB  0      0      ${g(l.local,22)} ${g(l.peer,22)}${n?` users:(("${l.name}",pid=${l.pid},fd=5))`:""}
`).join(""))}};m.traceroute=async e=>{let t=e.args.at(-1)??"",s=M(e,t);if(!s)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${s}), 30 hops max, 60 byte packets
`);let n=e.sh.net.ip??"10.20.4.17",o=n.replace(/\d+$/,"1"),r=s.replace(/\d+$/,"1")===o?[[t,s]]:[["_gateway",o],[t,s]];for(let u=0;u<r.length;u++)await e.wait(200),e.out(` ${u+1}  ${r[u][0]} (${r[u][1]})  ${(.3+u*.4).toFixed(3)} ms  ${(.31+u*.4).toFixed(3)} ms  ${(.29+u*.4).toFixed(3)} ms
`)};var J=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let s=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!s)return{e:3};let[,n,o,,r]=s,u=M(e,o);if(!u)return{e:6,h:o};let l=+(s[3]??(n==="https"?443:80)),a=u==="127.0.0.1"&&e.sh.net.fwd?.[l],i=a?a.R.net??{}:e.sh.net,p=a?a.host:o,d=a?a.port:l,h=a||u==="127.0.0.1"||u===e.sh.net.ip;if(h&&!(i.listen??[]).some(f=>f.port===d&&f.proto!=="udp"))return{e:7,h:o,port:l};let w=`${n}://${p}${d===80||d===443?"":":"+d}${r||"/"}`,$=i.http?.[w]??(h?i.http?.[w.replace(p,"localhost")]:void 0),v=Object.keys(i.http??{}).some(f=>f.startsWith(w.slice(0,w.indexOf("/",8)+1))||h&&f.startsWith(w.replace(p,"localhost").slice(0,w.replace(p,"localhost").indexOf("/",8)+1)));return!$&&!v?{e:7,h:o,port:s[3]??(n==="https"?443:80)}:{h:o,path:r||"/",proto:n,status:$?.status??($?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:U("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":$?.type??"text/html","Content-Length":($?$.body:ae).length,Connection:"keep-alive",...$?.headers},body:$?$.body:ae,bin:$?.bin}},ae=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,Q={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",418:"I'm a teapot",500:"Internal Server Error"};m.curl=async e=>{let[t,s]=y(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!s.length)throw new S("curl: try 'curl --help' or 'curl --manual' for more information",2);let n=s[0],o=J(e,n);for(let a=0;t.L&&o.headers?.Location&&a<5;a++)o=J(e,o.headers.Location);if(o.e)return(!t.s||t.S)&&e.err(o.e===6?`curl: (6) Could not resolve host: ${o.h}
`:o.e===7?`curl: (7) Failed to connect to ${o.h} port ${o.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),o.e;e.sh.note("http",n,o.status);let r=`HTTP/1.1 ${o.status} ${Q[o.status]??""}
`+Object.entries(o.headers).map(([a,i])=>`${a}: ${i}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${M(e,o.h)}:80...
* Connected to ${o.h} (${M(e,o.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${o.path} HTTP/1.1
> Host: ${o.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+r.split(`
`).filter(Boolean).map(a=>"< "+a+`
`).join("")+`<
`),t.f&&o.status>=400)return e.err(`curl: (22) The requested URL returned error: ${o.status}
`),22;let u=t.O?C(o.path.split("?")[0]):t.o,l=t.I?r:(t.i?r:"")+o.body;if(t.O&&!u)return e.err(`curl: Remote file name has no length!
`),23;if(u)e.vfs.write(e.abs(u),l,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(u)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${g(o.body.length,5)}  100 ${g(o.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(o.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(l)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,o.status).replace(/\\n/g,`
`))};m.wget=async e=>{let[t,s]=y(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!s.length)throw new S(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let n=/^\w+:/.test(s[0])?s[0]:"http://"+s[0],o=J(e,n),r=l=>{t.q||e.err(l)};if(r(`--${U("%F %T",e.sh.now())}--  ${n}
`),o.e)return r(o.e===6?`Resolving ${o.h} (${o.h})... failed: Name or service not known.
wget: unable to resolve host address '${o.h}'
`:`Connecting to ${o.h}... failed: Connection refused.
`),4;if(e.sh.note("http",n,o.status),r(`Resolving ${o.h} (${o.h})... ${M(e,o.h)}
Connecting to ${o.h} (${o.h})|${M(e,o.h)}|:80... connected.
HTTP request sent, awaiting response... ${o.status} ${Q[o.status]}
`),o.status>=400)return r(`${U("%F %T",e.sh.now())} ERROR ${o.status}: ${Q[o.status]}.
`),8;let u=t.O??(C(o.path.split("?")[0])||"index.html");if(u==="/"&&(u="index.html"),!t.O){let l=u;for(let a=1;e.vfs.exists(e.abs(u));a++)u=`${l}.${a}`}t.P&&(u=t.P+"/"+u),r(`Length: ${o.body.length} (${D(o.body.length)}) [${o.headers["Content-Type"]}]
Saving to: '${u}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(u),o.body,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(u)),r(`${b(u.slice(0,20),20)}100%[===================>] ${g(D(o.body.length),7)}  --.-KB/s    in 0s

${U("%F %T",e.sh.now())} (42.1 MB/s) - '${u}' saved [${o.body.length}/${o.body.length}]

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
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],ve=0;m.fortune=e=>{e.out(ue[ve++%ue.length]+`
`),e.sh.note("egg","fortune")};m.cmatrix=async e=>{e.sh.note("egg","cmatrix"),await e.term.matrix?.()};m.make=e=>e.args.join(" ")==="me a sandwich"?(e.who.name==="root"?(e.out(`Okay.
`),e.sh.note("egg","sandwich")):e.out(`What? Make it yourself.
`),0):(e.err(e.args[0]?`make: *** No rule to make target '${e.args[0]}'.  Stop.
`:`make: *** No targets specified and no makefile found.  Stop.
`),2);m["xdg-open"]=e=>{let t=e.args[0];if(!t)throw new S("xdg-open: no file or URL given");let s=/^https?:/.test(t)?t:e.vfs.read(e.abs(t),e.who),n=/https?:\/\/\S+/.exec(s);if(!n)return e.err(`xdg-open: no application knows how to open this
`),4;e.sh.note("open-link",n[0])};m.ed=e=>(e.out(`?
`),e.err(`(ed: this is all it ever says. Try nano or vim.)
`),1);for(let e of["reboot","shutdown","poweroff","halt"])m[e]=t=>t.who.name!=="root"?(t.err(`${e}: Only root can do that. Try: sudo ${e}
`),1):(t.out(`The system is going down now!
...
Just kidding. Other people are working on this server.
To start this lab again, use Reset at the top.
`),0);m.emacs=e=>{e.out(`emacs is a great operating system. It just lacks a decent editor.
Try nano or vim.
`),e.sh.note("egg","emacs")};function Me(e,t=[],s){let n=new Set([...t,".","[",":"]);for(let o of Object.keys(m))n.has(o)||s.has(o)&&!["echo","pwd","test","true","false","printf","kill"].includes(o)||e.put("/usr/bin/"+o,{data:he+o,bin:!0,mode:o==="sudo"||o==="su"||o==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}export{me as a,he as b,Me as c};
