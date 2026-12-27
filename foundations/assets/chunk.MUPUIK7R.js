import{A as xn,D as Ae,a as C,c as an,d as ie,f as ln,g as kt,h as dn,i as un,l as qe,n as Ke,t as Et,u as $n,v as At,w as Ye,x as kn,y as Tt,z as lt}from"./chunk.M7LRCK27.js";import{a as vn}from"./chunk.RBQ4OPNS.js";import{A as de,B as Q,C as gn,E as bn,F as wn,L as yn,a as ge,b as Me,c as X,d as fe,e as te,f as xt,g as Ne,h as st,i as ot,j as rt,k as ze,l as Ge,m as Re,n as cn,o as fn,p as H,q as G,r as St,s as pn,t as hn,u as mn,v as it,w as at,x as J,y as k,z as ae}from"./chunk.EOIMXRSN.js";var Nt="ss-foundations-v1",dt=()=>({v:1,labs:{},eggs:{},cmds:{},started:Date.now(),days:{}}),be=dt(),Mt=!0;try{let e=localStorage.getItem(Nt);e&&(be={...dt(),...JSON.parse(e)})}catch{Mt=!1}var Ct=new Set,Sn=0,Pe={get data(){return be},persistent:()=>Mt,save(){clearTimeout(Sn),Sn=setTimeout(()=>{try{localStorage.setItem(Nt,JSON.stringify(be))}catch{Mt=!1}},60);for(let e of Ct)e()},on(e){return Ct.add(e),()=>Ct.delete(e)},lab(e){return be.labs[e]??={done:{},hints:0}},peek(e){return be.labs[e]},egg(e){return be.eggs[e]?!1:(be.eggs[e]=Date.now(),this.save(),!0)},cmd(e){if(be.cmds[e]){be.cmds[e]++;return}be.cmds[e]=1,this.save()},export(){return JSON.stringify(be,null,1)},import(e){let t=JSON.parse(e);if(!t||t.v!==1||typeof t.labs!="object")throw new Error("not a progress file");be={...dt(),...t},this.save()},wipe(){be=dt(),this.save()}};addEventListener("pagehide",()=>{try{localStorage.setItem(Nt,JSON.stringify(be))}catch{}});var ls=[["Tab","Complete a command or file name. Press twice to list the choices"],["↑ and ↓","Go through commands you typed before"],["Ctrl+C","Stop the running command, or clear the line"],["Ctrl+Z","Pause the running command. Use fg or bg to continue it"],["Ctrl+D","End input, or log out when the line is empty"],["Ctrl+L","Clear the screen"],["Ctrl+A / Ctrl+E","Jump to the start or end of the line"],["Ctrl+U / Ctrl+K","Cut everything before or after the cursor"],["Ctrl+W","Cut one word. In a browser on Windows or Linux this may close the tab"],["Ctrl+Y","Paste what you cut"],["Ctrl+R","Search your command history"],["!!","The last command. sudo !! is the famous one"],["!$","The last word of the last command"]],ds=[["|","Send the output of one command into the next","ls /etc | wc -l"],[">","Write output to a file, replacing it","date > now.txt"],[">>","Add output to the end of a file","date >> log.txt"],["<","Read input from a file","sort < names.txt"],["2>","Send only error messages to a file","find / -name x 2> /dev/null"],["2>&1","Send errors to the same place as normal output","ls /nope > all.txt 2>&1"],["&&","Run the next command only if this one worked","mkdir a && cd a"],["||","Run the next command only if this one failed","grep -q x f || echo none"],[";","Run the next command either way","date; uptime"],["&","Run in the background","sleep 60 &"],["$( )","Use the output of a command inside another",'echo "I am $(whoami)"'],["*","Match any characters in a file name","ls *.txt"],["?","Match exactly one character","ls file?.log"],["[ ]","Match one character from a set","ls file[1-3].log"],["{ }","Make several words from one","mkdir -p app/{src,test}"],["~","Your home folder","cd ~"],[". and ..","This folder and the one above","cp ../a.txt ."],["' '","Keep every character exactly as typed","echo '$HOME'"],['" "',"Keep spaces, but still expand variables",'echo "$HOME"'],["\\","Take away the special meaning of the next character","cat my\\ file.txt"]],us={title:"Linux",MAN:it,CATS:hn,KEYS:ls,SYMS:ds,first:"ls"},lo=e=>{let t=e.MAN??mn(e.default);return{symsTitle:e.symsTitle,MAN:t,CATS:[...new Set(Object.values(t).map(n=>n.cat))],KEYS:e.KEYS,SYMS:e.SYMS,title:e.title,first:e.first??Object.keys(t)[0]}};function cs(e,t=us){let{MAN:n,CATS:s,KEYS:o,SYMS:i}=t,r=C("input.g-q",{type:"search",placeholder:`Search ${Object.keys(n).length} commands`,ariaLabel:"Search commands"}),l=C("div.g-side"),a=C("div.g-page"),d=null,u=f=>C("button.g-code",{type:"button",title:e?"Type this into the terminal":"Copy",onClick:()=>e?e(f):navigator.clipboard?.writeText(f)},C("code",{},f),C("span",{},e?"Try it":"Copy")),c=f=>{d=f;let g=n[f];ie(a),a.scrollTop=0,f==="#keys"?a.append(C("h2",{},"Keyboard shortcuts"),C("table.g-t",{},o.map(([m,h])=>C("tr",{},C("td",{},C("kbd",{},m)),C("td",{},h))))):f==="#syms"?a.append(C("h2",{},"Symbols the shell understands"),C("table.g-t",{},i.map(([m,h,y])=>C("tr",{},C("td",{},C("code",{},m)),C("td",{},h,u(y)))))):g&&an(a,[C("div.g-h",{},C("h2",{},f),C("span.tag",{},g.cat),Pe.data.cmds[f]?C("span.tag.ok",{},`Used ${Pe.data.cmds[f]} time${Pe.data.cmds[f]>1?"s":""}`):C("span.tag",{},"Not used yet")),C("p.g-sum",{},g.sum[0].toUpperCase()+g.sum.slice(1)+"."),C("pre.g-syn",{},g.syn),g.opts.length?[C("h3",{},"Options"),C("table.g-t",{},g.opts.map(([m,h])=>C("tr",{},C("td",{},C("code",{},m)),C("td",{},h[0].toUpperCase()+h.slice(1)))))]:"",C("h3",{},"Examples"),g.ex.map(([m,h])=>C("div.g-ex",{},u(m),C("p",{},h)))]),p()},p=()=>{let f=r.value.trim().toLowerCase();ie(l),f||l.append(...[i&&["#syms",t.symsTitle??"Symbols: | > & *"],o&&["#keys","Keyboard shortcuts"]].filter(Boolean).map(([m,h])=>C("button.g-i",{type:"button",class:d===m?"on":"",onClick:()=>c(m)},h)));let g=0;for(let m of s){let h=Object.entries(n).filter(([y,b])=>b.cat===m&&(!f||y.includes(f)||b.sum.toLowerCase().includes(f)));if(h.length){g+=h.length,l.append(C("div.g-c",{},m));for(let[y,b]of h)l.append(C("button.g-i",{type:"button",class:d===y?"on":"",title:b.sum,onClick:()=>c(y)},C("b",{},y),C("span",{},b.sum),Pe.data.cmds[y]?C("i.done",{ariaLabel:"used"},qe("check",13)):""))}}!g&&f&&l.append(C("p.dim",{},"No command matches that. Try a simpler word."))};return r.addEventListener("input",p),r.addEventListener("keydown",f=>{f.key==="Enter"&&l.querySelector(".g-i")?.click()}),c(t.first),{el:C("div.guide",{},C("div.g-l",{},r,l),a),show:c,draw:p}}var uo={title:"Command Guide",w:840,h:520,min:[360,260],desc:"help manual reference commands",create(e,t){let n=t.lab?.desktop?.term??"terminal",s=cs(o=>{let r=t.desk.open(n);setTimeout(()=>(r?.inst?.term??t.machine.term)?.type(o.replace(/^(\$|#) /,"")),60)},t.machine.book);return e.append(s.el),t.args?.cmd&&s.show(t.args.cmd),{open:o=>o.cmd&&s.show(o.cmd)}}};var ut=class{constructor(t=[],{start:n=1200,critical:s=[]}={}){this.list=[],this.next=n,this.listeners=new Set,this.critical=new Set(s);for(let o of t)this.add(o)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,n){for(let s of[...this.listeners])s(t,n)}add(t){let n={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return n.pid??=this.next++,n.base=n.cpu,n.name??=n.cmd.split(" ")[0].split("/").pop(),this.list.push(n),n}spawn(t){this.next+=1+Math.floor(Math.random()*4);let n=this.add({start:"now",...t});return this.changed("spawn",n),n}get(t){return this.list.find(n=>n.pid===+t)}kids(t){return this.list.filter(n=>n.ppid===+t)}drop(t){let n=this.list.findIndex(s=>s.pid===t);if(n>=0){let[s]=this.list.splice(n,1);this.changed("exit",s)}}kill(t,n=15,s=null){let o=this.get(t);return o?s&&s.name!=="root"&&o.user!==s.name?"EPERM":n===0?"ok":n===19||n===20?(o.stat="T",o.base=o.cpu=0,this.changed("stop",o),"ok"):n===18?(o.stat="S",this.changed("cont",o),"ok"):o.stubborn&&n!==9?(this.changed("ignored",o),"ok"):(this.drop(o.pid),o.onKill?.(n),this.changed("killed",o),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};var V=(e,t)=>String(e).padStart(t),oe=(e,t)=>String(e).padEnd(t),En={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},An=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:Q("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((n,s)=>n.pid-s.pid)},Rt=(e,t)=>e.start==="now"?Q("%H:%M",t.sh.now()):e.start,Ot={pid:["PID",e=>e.pid,1],ppid:["PPID",e=>e.ppid,1],user:["USER",e=>e.user],comm:["COMMAND",e=>e.name],cmd:["CMD",e=>e.cmd],args:["COMMAND",e=>e.cmd],cpu:["%CPU",e=>e.cpu.toFixed(1),1],mem:["%MEM",e=>e.mem.toFixed(1),1],rss:["RSS",e=>e.rss,1],vsz:["VSZ",e=>e.vsz,1],ni:["NI",e=>e.ni??0,1],stat:["STAT",e=>e.stat],state:["S",e=>e.stat[0]],tty:["TT",e=>e.tty],time:["TIME",e=>e.time],start:["START",(e,t)=>Rt(e,t)]};for(let[e,t]of Object.entries({"%cpu":"cpu",pcpu:"cpu","%mem":"mem",pmem:"mem",command:"args",ucmd:"comm",nice:"ni",s:"state",lstart:"start",etime:"time",uid:"user"}))Ot[e]=Ot[t];k.ps=e=>{let t=[],n=null,s=[];for(let h=0;h<e.args.length;h++){let y=e.args[h],b=/^-?([a-zA-Z]*)o(.*)$/.exec(y);b&&!y.startsWith("--")&&(y[0]==="-"||/^(ax|a|e)?o$/.test(y))?(t.push(...(b[2]||e.args[++h]||"").split(",")),/[eAx]/.test(b[1])&&s.push("-e")):y==="-C"?n=e.args[++h]:s.push(y)}if(t.length||n){let h=An(e),y=s.some($=>/^-?[a-z]*[eAx][a-z]*$/.test($)&&!$.startsWith("--")),b=s.findIndex($=>/^-?p$/.test($)),w=/--sort[= ](-?)%?(\w+)/.exec(s.join(" "));if(n?h=h.filter($=>n.split(",").includes($.name)):b>=0?h=h.filter($=>(s[b+1]??"").split(",").includes(String($.pid))):s.includes("-u")?h=h.filter($=>$.user===s[s.indexOf("-u")+1]):y||(h=h.filter($=>$.tty==="pts/0")),w){let $={pcpu:"cpu",pmem:"mem"}[w[2]]??w[2];h=[...h].sort((O,_)=>(w[1]?-1:1)*(typeof O[$]=="number"?O[$]-_[$]:String(O[$]).localeCompare(String(_[$]))))}if(!t.length)return e.out(`    PID TTY          TIME CMD
`+h.map($=>`${V($.pid,7)} ${oe($.tty,8)} 00:0${$.time} ${$.name}
`).join("")),h.length?0:1;let E=t.map($=>{let[O,_]=$.split("="),j=Ot[O.toLowerCase()];if(!j)throw new H(`error: unknown user-defined format specifier "${O}"

Usage:
 ps [options]`);return[_??($.includes("=")?"":j[0]),j[1],j[2]]}),x=[E.map($=>$[0]),...h.map($=>E.map(O=>String(O[1]($,e))))],A=E.map(($,O)=>Math.max(...x.map(_=>_[O].length)));return E.every($=>$[0]==="")&&x.shift(),e.out(x.map($=>$.map((O,_)=>E[_][2]?V(O,A[_]):_===$.length-1?O:oe(O,A[_])).join(" ")+`
`).join("")),h.length?0:1}let o=e.args.join(" ").replace(/-/g,""),i=An(e),r=/\bef|\be\b.*\bf\b|\beF/.test(o),l=/aux|ax|au\b/.test(o),a=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),d=i,u=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(o),c=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(c&&!l){let h=c[1]??c[2];if(!e.sh.users[h])return e.err(`error: user name does not exist
`),1;d=i.filter(y=>y.user===h)}if(u&&(d=i.filter(h=>u[1].split(",").includes(String(h.pid)))),a){let h={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[a[2]]??"pid";d=[...d].sort((y,b)=>(a[1]?-1:1)*(y[h]-b[h]))}let p=h=>e.tty&&!/ww/.test(o)?h.slice(0,Math.max(20,(e.term?.cols??80)-h.w)):h,f=e.tty?e.term?.cols??80:999,g=h=>(h.length>f?h.slice(0,f):h)+`
`,m=h=>{let[y,b]=h.split(":");return`00:${y.padStart(2,"0")}:${b}`};/f/.test(o)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),l?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+d.map(h=>g(`${oe(h.user.slice(0,8),8)} ${V(h.pid,7)} ${V(h.cpu.toFixed(1),4)} ${V(h.mem.toFixed(1),4)} ${V(h.vsz,6)} ${V(h.rss,5)} ${oe(h.tty,8)} ${oe(h.stat,4)} ${oe(Rt(h,e),7)} ${V(h.time,4)} ${h.cmd}`)).join("")):r||/\bf\b|ef/.test(o)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(r?d:d.filter(h=>h.tty==="pts/0"||u)).map(h=>g(`${oe(h.user.slice(0,8),8)} ${V(h.pid,7)} ${V(h.ppid,7)} ${V(Math.round(h.cpu),2)} ${oe(Rt(h,e),5)} ${oe(h.tty,8)} ${m(h.time)} ${h.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(o)||c||u?d:d.filter(h=>h.tty==="pts/0")).map(h=>g(`${V(h.pid,7)} ${oe(h.tty,8)} ${m(h.time)} ${h.name}`)).join(""))};k.pstree=e=>{let[t]=G(e,"pua"),n=e.sh.procs.list,s=(i,r,l,a)=>{e.out((a?"":r+(l?"└─":"├─"))+i.name+(t.p?`(${i.pid})`:"")+`
`);let d=n.filter(u=>u.ppid===i.pid&&u!==i);d.forEach((u,c)=>s(u,a?"":r+(l?"  ":"│ "),c===d.length-1))},o=n.find(i=>i.pid===1);o&&s(o,"",!0,!0)};k.top=async e=>{let[t]=G(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(Dt(e,200))};function Dt(e,t,n="cpu"){let s=[...e.sh.procs.list].sort((p,f)=>f[n]-p[n]||p.pid-f.pid),o=Math.min(99,s.reduce((p,f)=>p+f.cpu,0)/4),i=3907.5,r=1100+s.reduce((p,f)=>p+f.rss/1024,0)*.4,l=e.vfs?.sys?.perf?at.get(e):null,a=l?.m,d=p=>(p/1024).toFixed(1),u=l?.wa??.1,c=Math.min(o,100-u);return`top - ${Q("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${l?l.l.map(p=>p.toFixed(2)).join(", "):`${(o/25).toFixed(2)}, 0.42, 0.31`}
Tasks: ${V(s.length,3)} total,   ${s.filter(p=>p.cpu>5).length||1} running, ${V(s.length-1,3)} sleeping,   ${s.filter(p=>p.stat[0]==="T").length} stopped,   ${s.filter(p=>p.stat[0]==="Z").length} zombie
%Cpu(s): ${V((c*.8).toFixed(1),4)} us, ${V((c*.2).toFixed(1),4)} sy,  0.0 ni, ${V(Math.max(0,100-c-u).toFixed(1),4)} id, ${V(u.toFixed(1),4)} wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${i} total,   ${a?d(a.free):(i-r-900).toFixed(1)} free,   ${a?d(a.used):r.toFixed(1)} used,    ${a?d(a.cache):"900.0"} buff/cache
MiB Swap:   2048.0 total,   ${a?d(2097148-a.sw):"2048.0"} free,      ${a?d(a.sw):"0.0"} used.   ${a?d(a.free+a.cache*.8):(i-r).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+s.slice(0,t).map(p=>`${V(p.pid,7)} ${oe(p.user.slice(0,8),8)} ${V(20+p.ni,3)} ${V(p.ni,3)} ${V(p.vsz,7)} ${V(p.rss,6)} ${V(Math.round(p.rss*.6),6)} ${p.cpu>5?"R":p.stat[0]} ${V(p.cpu.toFixed(1),5)} ${V(p.mem.toFixed(1),5)} ${V(p.time+".00",9)} ${p.name}
`).join("")}var ct=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:En[t]?En[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));k.kill=e=>{let t=[...e.args],n=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(n=ct(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(n=ct(e,t[0].slice(1)),t=t.slice(1)),n==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let s=0;for(let o of t){let i=o;if(o[0]==="%"){let l=jt(e,o);if(!l){e.err(`bash: kill: ${o}: no such job
`),s=1;continue}if(!l.proc){l.killed=!0,l.interrupt();continue}i=l.proc.pid,n===18&&l.cont()}if(!/^\d+$/.test(String(i))){e.err(`bash: kill: ${o}: arguments must be process or job IDs
`),s=1;continue}if(+i==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),s=1;continue}let r=e.sh.procs.kill(+i,n,e.who);r!=="ok"?(e.err(`bash: kill: (${i}) - ${r==="ESRCH"?"No such process":"Operation not permitted"}
`),s=1):e.sh.note("killed",+i,n)}return s};var Mn=(e,t,n)=>{try{new RegExp(t??"")}catch{throw new H(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(s=>(n.x?s.name===t:new RegExp(t).test(n.f?s.cmd:s.name))&&(!n.u||s.user===n.u))};k.pgrep=e=>{let[t,n]=G(e,"flaxu:c",{full:"f"});if(!n.length&&!t.u)throw new H("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let s=Mn(e,n[0]??".",t);return t.c?e.out(s.length+`
`):e.out(s.map(o=>o.pid+(t.a?" "+o.cmd:t.l?" "+o.name:"")+`
`).join("")),+!s.length};k.pkill=e=>{let t=15,n=e.args.filter(l=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(l)?(t=ct(e,l.slice(1)),!1):!0),[s,o]=G({...e,args:n},"fxu:",{full:"f"}),i=Mn(e,o[0]??"^$",s),r=i.length?0:1;for(let l of i)e.sh.procs.kill(l.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${l.pid} failed: Operation not permitted
`),r=1):e.sh.note("killed",l.pid,t);return r};k.killall=e=>{let t=15,n=e.args.filter(i=>/^-/.test(i)?(t=ct(e,i.slice(1)),!1):!0),s=e.sh.procs.list.filter(i=>i.name===n[0]);if(!s.length)return e.err(`${n[0]}: no process found
`),1;let o=0;for(let i of s)e.sh.procs.kill(i.pid,t,e.who)==="EPERM"?(e.err(`${n[0]}(${i.pid}): Operation not permitted
`),o=1):e.sh.note("killed",i.pid,t);return o};var jt=(e,t)=>{let n=e.sh.jobs.filter(o=>o!==e.io.job);if(!t||t==="%%"||t==="%+")return n.at(-1);if(t==="%-")return n.at(-2);let s=String(t).replace("%","");return n.find(o=>String(o.id)===s||o.cmd.startsWith(s))};k.jobs=e=>{let[t]=G(e,"lpr"),n=e.sh.jobs;n.forEach((s,o)=>e.out(t.p?(s.proc?.pid??"")+`
`:`[${s.id}]${o===n.length-1?"+":o===n.length-2?"-":" "} ${t.l?V(s.proc?.pid??"",5)+" ":" "}${oe({running:"Running",stopped:"Stopped",done:s.killed?"Terminated":"Done"}[s.state],24)}${s.cmd}${s.state==="running"?" &":""}
`)),e.sh.jobs=n.filter(s=>s.state!=="done")};k.bg=e=>{let t=jt(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};k.fg=async e=>{let t=jt(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let n=e.io.job,s=n&&{i:n.interrupt,s:n.stop};n&&(n.interrupt=()=>t.interrupt(),n.stop=()=>t.stop()),t.cont();let o=await Promise.race([t.done,t.stopP()]);return n&&(n.interrupt=s.i,n.stop=s.s),o.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(i=>i!==t),o.code)};k.wait=async e=>{for(let t of e.sh.jobs.filter(n=>n.state==="running"&&n!==e.io.job))for(;t.state==="running";)await e.wait(60)};k.nice=async e=>{let[t,n]=G({...e,args:e.args.map(s=>/^-\d+$/.test(s)?"-n"+s.slice(1):s)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!n.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(n,e.io)};k.renice=e=>{let t=e.args.filter(o=>o!=="-n"&&o!=="-p"),n=+t[0],s=e.sh.procs.get(t[1]);if(!s)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(s.user!==e.who.name||n<s.ni))return e.err(`renice: failed to set priority for ${s.pid} (process ID): ${s.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${s.pid} (process ID) old priority ${s.ni}, new priority ${n}
`),s.ni=n};k.nohup=async e=>{if(!e.args.length)throw new H(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:n=>e.vfs.write(t,n,e.who,{append:!0})})};k.time=async e=>{let t=performance.now(),n=e.args.length?await e.sh.invoke(e.args,e.io):0,s=(performance.now()-t)/1e3;return e.err(`
real	0m${s.toFixed(3)}s
user	0m${(s*.4).toFixed(3)}s
sys	0m${(s*.1).toFixed(3)}s
`),n};k.timeout=async e=>{let[,t]=G(e,"s:k:",{},{stopAtFirst:!0}),n=parseFloat(t[0])*1e3,s=e.sh.newJob(t.slice(1).join(" "));s.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:s})}catch(r){if(r instanceof ze)return 124;throw r}});let o=setTimeout(()=>s.interrupt(),n),i=await s.done;return clearTimeout(o),i.code};k.watch=async e=>{let[t,n]=G(e,"n:d",{},{stopAtFirst:!0}),s=+(t.n??2);for(;;){let o="";await e.sh.invoke(n,{...e.io,tty:!1,out:i=>o+=i,err:i=>o+=i}),e.term.clear(),e.out(`Every ${s.toFixed(1)}s: ${n.join(" ")}${V(e.sh.host+": "+Q("%T",e.sh.now()),30)}

${o}`),await e.wait(s*1e3)}};k.free=e=>{let[t]=G(e,"hmgbs:"),n=t.h?s=>de(s*1024).replace(/([KMG])$/,"$1i"):t.m?s=>Math.round(s/1024):t.g?s=>Math.round(s/1048576):s=>s;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(s=>V(n(s),12)).join("")}
Swap:   ${[2097148,0,2097148].map(s=>V(n(s),12)).join("")}
`)};k.du=e=>{let[t,n]=G(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),s=l=>t.b?l:t.h?de(l):t.m?Math.ceil(l/1048576):Math.ceil(l/1024),o=new Set,i=0,r=0;for(let l of n.length?n:["."]){let a=e.abs(l);if(!e.vfs.exists(a)){e.err(`du: cannot access '${l}': No such file or directory
`),r=1;continue}let d=t.s?0:t.d!=null?+t.d:1/0,u=(c,p,f)=>{let g=e.vfs.get(c,{follow:!1}),m=g.t==="f"&&g.links>1&&(o.has(g)||!o.add(g))?0:g.t==="f"?t.b?e.vfs.size(g):Math.ceil(e.vfs.size(g)/4096)*4096:g.t==="l"?0:4096;if(g.t==="d")if(e.vfs.can(g,"r",e.who)&&e.vfs.can(g,"x",e.who))for(let[h]of e.vfs.list(c,e.who))m+=u(X(h,c),p.replace(/\/$/,"")+"/"+h,f+1);else e.err(`du: cannot read directory '${p}': Permission denied
`),r=1;return f<=d&&(g.t==="d"||t.a||f===0)&&e.out(`${s(m)}	${p}
`),m};i+=u(a,l,0)}return t.c&&e.out(`${s(i)}	total
`),r};k.lscpu=e=>e.out(`Architecture:             x86_64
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
`);k.who=e=>e.out(`${oe(e.sh.frames[0]?.user.name??e.who.name,8)} pts/0        ${Q("%F",e.sh.now())} 09:14 (10.20.4.31)
ops      pts/1        ${Q("%F",e.sh.now()-864e5)} 17:52 (10.20.4.8)
`);k.w=e=>{k.uptime(e),e.out(`USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
${oe(e.who.name,8)} pts/0    10.20.4.31       09:14    0.00s  0.04s  0.00s w
ops      pts/1    10.20.4.8        Tue17   15:22m 0.21s  0.18s -bash
`)};k.last=e=>e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)","reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].join(`
`)+`

wtmp begins Thu Oct  1 00:00:12 2026
`);async function fs(e,t,n){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let s=0;s<3;s++){if(await e.term.ask(n,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;s<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}k.sudo=async e=>{let[t,n]=G(e,"iu:lsknvEHbU:",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!n.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new H(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;let s=t.u??"root",o=e.vfs.exists("/etc/sudoers");if(o&&e.who.name!=="root")for(let f of kn(e.vfs).errors)e.err(f+`
`);let i=n[0]&&(n[0].includes("/")?e.abs(n[0]):e.sh.find(n[0])?.path??"/usr/bin/"+n[0]),r=e.who.name==="root"?{np:!0}:o?t.i||t.s?Tt(e.vfs,e.who,s,"/bin/bash",[]):n[0]&&!t.l?Tt(e.vfs,e.who,s,i,n.slice(1)):lt(e.vfs,e.who).length?{}:null:e.who.groups.includes("sudo")?{}:null,l=e.who.name==="root"||!o?!!r:lt(e.vfs,e.who).length>0,a=f=>e.vfs.sys?.log("sudo",`${e.who.name.padStart(8)} : ${f}TTY=pts/0 ; PWD=${e.sh.cwd} ; USER=${s} ; COMMAND=${t.i||t.s?"/bin/bash":[i,...n.slice(1)].join(" ")}`,{fac:"authpriv",unit:"session-412.scope",pri:f?1:5});if(!r?.np&&!await fs(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(l&&!r)return a("command not allowed ; "),e.err(`Sorry, user ${e.who.name} is not allowed to execute '${[i??"/bin/bash",...n.slice(1)].join(" ")}' as ${s} on ${e.sh.host}.
`),e.sh.note("sudo-denied",e.who.name),1;if(!l)return a("user NOT in sudoers ; "),e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${t.U??e.who.name} may run the following commands on ${e.sh.host}:
${(e.who.name==="root"||!o?["    (ALL : ALL) ALL"]:lt(e.vfs,t.U&&e.sh.users[t.U]?{name:t.U,...e.sh.users[t.U]}:e.who)).join(`
`)}
`),e.sh.note("sudo-list",t.U??e.who.name),0;let d=t.u??"root";if(!e.sh.users[d]||d==="_groups")return e.err(`sudo: unknown user ${d}
sudo: error initializing audit plugin sudoers_audit
`),1;if(a(""),t.i||t.s)return Nn(e,d,t.i),0;if(["cd","export","alias","source"].includes(n[0]))return e.err(`sudo: ${n[0]}: command not found
${n[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let u=e.sh.user,c={...e.sh.vars};e.sh.user={name:d,...e.sh.users[d]},Object.assign(e.sh.vars,{USER:d,LOGNAME:d,SUDO_USER:u.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",n[0]);let p=e.sh.frames.length;try{return e.sh.find(n[0])?await e.sh.invoke(n,e.io):(e.err(`sudo: ${n[0]}: command not found
`),1)}finally{e.sh.frames.length===p&&(e.sh.user=u,e.sh.vars={...c,OLDPWD:e.sh.vars.OLDPWD})}};function Nn(e,t,n=!0){let s=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),n||(e.sh.cwd=s)}),e.sh.note("became",t)}k.su=async e=>{let n=e.args.filter(o=>o!=="-"&&o!=="-l")[0]??"root";if(!e.sh.users[n]||n==="_groups")return e.err(`su: user ${n} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let o=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[n].password||e.sh.users[n].locked||o!==e.sh.users[n].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}let s=e.sh.users[n];if(s.expire!==void 0&&s.expire!==""&&s.expire!==null&&s.expire*864e5<e.sh.now())return e.err(`Your account has expired; please contact your system administrator.
su: User account has expired
`),1;if(/nologin|false/.test(s.shell??""))return e.out(`This account is currently not available.
`),1;Nn(e,n,e.args.includes("-")||e.args.includes("-l"))};var De=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return t},Rn=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),ps=e=>!e.some(t=>t===0||t>127&&t<160),ft=e=>ps(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:De(e),bin:!0};async function On(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}var Lt=e=>On(e,new CompressionStream("gzip")),It=async e=>{try{return await On(e,new DecompressionStream("gzip"))}catch{return null}};function hs(e){let t=[],n=new TextEncoder;for(let r of e){let l=new Uint8Array(512),a=(c,p,f)=>l.set(n.encode(c).slice(0,f),p),d=(c,p,f)=>a(c.toString(8).padStart(f-1,"0"),p,f),u=r.node.t==="f"?Me(r.node):new Uint8Array;a(r.name,0,100),d(r.node.mode&4095,100,8),d(1e3,108,8),d(1e3,116,8),d(u.length,124,12),d(Math.floor(r.node.m/1e3),136,12),a("        ",148,8),a(r.node.t==="d"?"5":r.node.t==="l"?"2":"0",156,1),r.node.t==="l"&&a(r.node.target,157,100),a("ustar\x0000",257,8),a(r.node.u,265,32),a(r.node.g,297,32),a(l.reduce((c,p)=>c+p,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(l,u,new Uint8Array((512-u.length%512)%512))}t.push(new Uint8Array(1024));let s=t.reduce((r,l)=>r+l.length,0),o=new Uint8Array(s),i=0;for(let r of t)o.set(r,i),i+=r.length;return o}function ms(e){let t=new TextDecoder,n=[],s=0,o=(i,r)=>t.decode(e.slice(s+i,s+i+r)).replace(/\0.*$/s,"");if(o(257,5)!=="ustar")return null;for(;s+512<=e.length&&e[s];){let i=parseInt(o(124,12),8)||0;n.push({name:o(0,100),mode:parseInt(o(100,8),8),m:parseInt(o(136,12),8)*1e3,type:o(156,1),target:o(157,100),u:o(265,32),g:o(297,32),data:e.slice(s+512,s+512+i),size:i}),s+=512+Math.ceil(i/512)*512}return n}var Ut=(e,t)=>{let n=e.abs(t);return e.vfs.read(n,e.who),e.vfs.get(n,{who:e.who})};k.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[n,s]=G({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!n.c&&!n.x&&!n.t)throw new H(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!n.f)throw new H(n.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let o=n.C?e.abs(n.C):e.sh.cwd,i=0;if(n.c){if(!s.length)throw new H(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let d=[],u=!1;for(let p of s){let f=X(p,o);if(!e.vfs.tryGet(f,{who:e.who})){e.err(`tar: ${p}: Cannot stat: No such file or directory
`),i=2;continue}p[0]==="/"&&!u&&(e.err("tar: Removing leading `/' from member names\n"),u=!0);for(let g of e.vfs.descend(f,e.who)){let m=(p.replace(/\/+$/,"")+g.path.slice(f.length)).replace(/^\/+/,"");if(g.path===e.abs(n.f)){e.err(`tar: ${m}: file is the archive; not dumped
`);continue}if(!(n.X&&te(g.path).match(new RegExp("^"+n.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if(g.node.t==="d"&&(m+="/"),g.node.t==="f"&&!e.vfs.can(g.node,"r",e.who)){e.err(`tar: ${m}: Cannot open: Permission denied
`),i=2;continue}d.push({name:m,node:g.node}),n.v&&e.out(m+`
`)}}}i&&e.err(`tar: Exiting with failure status due to previous errors
`);let c=hs(d);return(n.z||/\.t?gz$/.test(n.f)&&n.z)&&(c=await Lt(c)),e.vfs.write(e.abs(n.f),De(c),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n.f)),i||e.sh.note("tar-made"),i}let r;try{r=Me(Ut(e,n.f))}catch(d){if(!(d instanceof ge))throw d;return e.err(`tar: ${n.f}: Cannot open: ${d.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(n.f)),r[0]===31&&r[1]===139)r=await It(r);else if(n.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let l=r&&ms(r);if(!l)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let a=s.length?l.filter(d=>s.some(u=>d.name===u||d.name.startsWith(u.replace(/\/?$/,"/")))):l;for(let d of s)l.some(u=>u.name.replace(/\/$/,"")===d.replace(/\/$/,""))||(e.err(`tar: ${d}: Not found in archive
`),i=2);for(let d of a){if(n.t){e.out(n.v?`${Ne({t:d.type==="5"?"d":d.type==="2"?"l":"f",mode:d.mode})} ${d.u}/${d.g} ${V(d.size,9)} ${Q("%F %H:%M",d.m)} ${d.name}
`:d.name+`
`);continue}n.v&&e.out(d.name+`
`);let u=X(d.name,o);try{if(d.type==="5")e.vfs.mkdir(u,e.who,{parents:!0,mode:d.mode});else if(e.vfs.exists(fe(u))||e.vfs.mkdir(fe(u),e.who,{parents:!0}),d.type==="2")e.vfs.link(d.target,u,e.who);else{let c=ft(d.data);e.vfs.write(u,c.data,e.who,{bin:c.bin,mode:d.mode,m:d.m})}}catch(c){if(!(c instanceof ge))throw c;e.err(`tar: ${d.name}: Cannot open: ${c.message}
`),i=2}}return i&&n.x&&e.err(`tar: Exiting with failure status due to previous errors
`),i};k.gzip=async e=>{let[t,n]=G(e,"dkcvflr123456789",{keep:"k",decompress:"d",stdout:"c",verbose:"v"}),s=t.d||e.name==="gunzip"||e.name==="zcat";if(!n.length){let i=e.stdin??"";if(s){let r=await It(Rn(i));if(!r)return e.err(`
gzip: stdin: not in gzip format
`),1;e.out(ft(r).data)}else e.out(De(await Lt(new TextEncoder().encode(i))));return}let o=0;for(let i of n){let r;try{r=Ut(e,i)}catch(a){if(!(a instanceof ge))throw a;e.err(`gzip: ${i}: ${a.message}
`),o=1;continue}if(r.t==="d"){e.err(`gzip: ${i} is a directory -- ignored
`),o=2;continue}let l=Me(r);if(s){let a=await It(l);if(!a){e.err(`
gzip: ${i}: not in gzip format
`),o=1;continue}let d=ft(a);if(t.c||e.name==="zcat"){e.out(d.data);continue}if(!/\.t?gz$/.test(i)){e.err(`gzip: ${i}: unknown suffix -- ignored
`),o=2;continue}e.vfs.write(e.abs(i.replace(/\.tgz$/,".tar").replace(/\.gz$/,"")),d.data,e.who,{bin:d.bin,mode:r.mode})}else{if(/\.gz$/.test(i)){e.err(`gzip: ${i} already has .gz suffix -- unchanged
`),o=2;continue}let a=await Lt(l);if(t.c){e.out(De(a));continue}e.vfs.write(e.abs(i+".gz"),De(a),e.who,{bin:!0,mode:r.mode}),t.v&&e.err(`${i}:	${V((100-a.length/Math.max(1,l.length)*100).toFixed(1),5)}% -- replaced with ${i}.gz
`)}t.k||e.vfs.remove(e.abs(i),e.who)}return o};k.gunzip=k.gzip;k.zcat=k.gzip;var gs=Array.from({length:256},(e,t)=>{for(let n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),bs=e=>{let t=-1;for(let n of e)t=gs[(t^n)&255]^t>>>8;return~t>>>0};k.zip=e=>{let[t,n]=G(e,"rq9e",{recurse:"r"});if(n.length<2)return e.err(`zip error: Nothing to do!
`),12;let s=n[0];/\.zip$/.test(s)||(s+=".zip");let o=[];for(let a of n.slice(1)){let d=e.abs(a);if(!e.vfs.exists(d)){e.out(`	zip warning: name not matched: ${a}
`);continue}for(let u of e.vfs.descend(d,e.who)){if(u.depth&&!t.r)break;let c=a.replace(/\/$/,"")+u.path.slice(d.length);u.node.t==="d"?o.push([c+"/",new Uint8Array]):u.node.t==="f"&&(e.vfs.read(u.path,e.who),o.push([c,Me(u.node)]))}}if(!o.length)return e.out(`
zip error: Nothing to do! (${s})
`),12;let i="",r="",l=(a,d)=>{let u="";for(let c=0;c<d;c++)u+=String.fromCharCode(a>>>8*c&255);return u};for(let[a,d]of o){let u=l(20,2)+l(0,2)+l(0,2)+l(18944,2)+l(23410,2)+l(bs(d),4)+l(d.length,4)+l(d.length,4)+l(a.length,2)+l(0,2),c=i.length;i+="PK"+u+a+De(d),r+="PK"+l(20,2)+u+l(0,2)+l(0,2)+l(0,2)+l(0,4)+l(c,4)+a,t.q||e.out(`  adding: ${a} (stored 0%)
`)}e.vfs.write(e.abs(s),i+r+"PK"+l(0,4)+l(o.length,2)+l(o.length,2)+l(r.length,4)+l(i.length,4)+l(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(s))};k.unzip=e=>{let[t,n]=G(e,"lqod:"),s=n[0];if(!s)throw new H("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(s))&&e.vfs.exists(e.abs(s+".zip"))&&(s+=".zip"),!e.vfs.exists(e.abs(s)))return e.err(`unzip:  cannot find or open ${s}, ${s}.zip or ${s}.ZIP.
`),9;let o=De(Me(Ut(e,s))),i=0,r=[],l=(d,u)=>{let c=0;for(let p=0;p<u;p++)c+=o.charCodeAt(i+d+p)*256**p;return c};for(;o.startsWith("PK",i);){let d=l(26,2),u=l(18,4),c=l(28,2);r.push([o.slice(i+30,i+30+d),o.slice(i+30+d+c,i+30+d+c+u)]),i+=30+d+c+u}if(!r.length)return e.err(`Archive:  ${s}
  End-of-central-directory signature not found.
`),9;if(e.out(`Archive:  ${s}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+r.map(([d,u])=>`${V(u.length,9)}  2026-11-18 09:16   ${d}
`).join("")+`---------                     -------
${V(r.reduce((d,u)=>d+u[1].length,0),9)}                     ${r.length} file${r.length>1?"s":""}
`),0;let a=t.d?e.abs(t.d):e.sh.cwd;for(let[d,u]of r){let c=X(d,a);if(d.endsWith("/"))e.vfs.mkdir(c,e.who,{parents:!0}),t.q||e.out(`   creating: ${d}
`);else{e.vfs.exists(fe(c))||e.vfs.mkdir(fe(c),e.who,{parents:!0});let p=ft(Rn(u));e.vfs.write(c,p.data,e.who,{bin:p.bin}),t.q||e.out(` extracting: ${d}
`)}}};var we={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],shellcheck:["0.9.0-1",2410,"lint tool for shell scripts"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};k.apt=async e=>{let[t,n]=G(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[s,...o]=n,i=e.who.name==="root",r=a=>!e.sh.missing.has(a)&&e.sh.cmds[a]&&e.vfs.exists("/usr/bin/"+a)||e.sh.installed?.has(a);if(!s)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(s)&&!i)return e.err(s==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;let l=async a=>{e.tty&&await e.wait(a)};if(s==="update"){let a="http://archive.ubuntu.test/ubuntu noble";for(let[d,u]of["Hit:1 "+a+" InRelease","Get:2 "+a+"-updates InRelease [126 kB]","Get:3 "+a+"-security InRelease [126 kB]","Get:4 "+a+"-updates/main amd64 Packages [1,024 kB]"].entries())e.out(u+`
`),await l(d?260:120);return e.out(`Fetched 1,276 kB in 1s (1,204 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
3 packages can be upgraded. Run 'apt list --upgradable' to see them.
`),e.sh.aptFresh=!0,e.sh.note("apt","update"),0}if(s==="install"||s==="remove"||s==="purge"){e.out(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`);for(let c of o)if(!we[c])return e.err(`E: Unable to locate package ${c}
`),100;if(!o.length)return 0;let a=s!=="install",d=o.filter(c=>a?r(c):!r(c));for(let c of o)d.includes(c)||e.out(a?`Package '${c}' is not installed, so not removed
`:`${c} is already the newest version (${we[c][0]}).
`);if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let u=d.reduce((c,p)=>c+we[p][1],0);if(e.out(`The following ${a?"packages will be REMOVED":"NEW packages will be installed"}:
  ${d.join(" ")}
0 upgraded, ${a?0:d.length} newly installed, ${a?d.length:0} to remove and 3 not upgraded.
${a?"":`Need to get ${u} kB of archives.
`}After this operation, ${u*3} kB ${a?"disk space will be freed":"of additional disk space will be used"}.
`),!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let c of d){if(a){e.out(`Removing ${c} (${we[c][0]}) ...
`),e.sh.missing.add(c),e.sh.installed?.delete(c),e.vfs.exists("/usr/bin/"+c)&&e.vfs.remove("/usr/bin/"+c,null);continue}e.out(`Get:1 http://archive.ubuntu.test/ubuntu noble/universe amd64 ${c} amd64 ${we[c][0]} [${we[c][1]} kB]
`),await l(380),e.out(`Selecting previously unselected package ${c}.
(Reading database ... 118432 files and directories currently installed.)
Preparing to unpack .../${c}_${we[c][0]}_amd64.deb ...
Unpacking ${c} (${we[c][0]}) ...
`),await l(320),e.out(`Setting up ${c} (${we[c][0]}) ...
Processing triggers for man-db (2.12.0-4build2) ...
`),(e.sh.installed??=new Set).add(c),e.sh.missing.delete(c),e.vfs.put("/usr/bin/"+c,{data:ye,bin:!0,mode:493}),e.sh.note("apt","install",c)}return 0}if(s==="search"){let a=Object.entries(we).filter(([d,u])=>(d+u[2]).toLowerCase().includes((o[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+a.map(([d,u])=>`${e.tty?J.grn+d+J.r:d}/noble ${u[0]} amd64${r(d)?" [installed]":""}
  ${u[2]}

`).join("")),e.sh.note("apt","search"),0}if(s==="show"){let a=we[o[0]];return a?(e.out(`Package: ${o[0]}
Version: ${a[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${a[1]*3} kB
Download-Size: ${a[1]} kB
Description: ${a[2]}

`),0):(e.err(`N: Unable to locate package ${o[0]}
E: No packages found
`),100)}if(s==="list")return e.out(`Listing... Done
`+(t.U&&e.vfs.sys?.upg?.length===0?"":t.U?`curl/noble-updates 8.5.0-2.6 amd64 [upgradable from: 8.5.0-2.4]
openssl/noble-updates 3.0.13-1.5 amd64 [upgradable from: 3.0.13-1.4]
tzdata/noble-updates 2026c-0 all [upgradable from: 2026a-0]
`:Object.entries(we).filter(([a])=>!t.I||r(a)).map(([a,d])=>`${a}/noble ${d[0]} amd64${r(a)?" [installed]":""}
`).join(""))),0;if(s==="upgrade"&&e.vfs.sys?.admin){let a=e.vfs.sys,d=a.upg??["curl","openssl","tzdata"];if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${d.length?`The following packages will be upgraded:
  ${d.join(" ")}
`:""}${d.length} upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),!d.length)return 0;if(!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let u of d){e.out(`Unpacking ${u} ...
Setting up ${u} ...
`),await l(260);let c=e.vfs.tryGet("/var/log/dpkg.log");c&&(c.data+=`${Q("%F %T",e.sh.now())} upgrade ${u}:amd64
`)}return a.upg=[],e.sh.note("apt","upgrade"),0}return s==="upgrade"?(e.out(`Reading package lists... Done
Calculating upgrade... Done
The following packages will be upgraded:
  curl openssl tzdata
3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),0):(e.err(`E: Invalid operation ${s}
`),100)};k["apt-get"]=k.apt;k.dpkg=e=>{if(e.args[0]==="-l")e.out(`Desired=Unknown/Install/Remove/Purge/Hold
||/ Name       Version          Architecture Description
+++-==========-================-============-=================================
`+Object.entries(we).filter(([t])=>e.vfs.exists("/usr/bin/"+t)).map(([t,n])=>`ii  ${oe(t,10)} ${oe(n[0],16)} amd64        ${n[2]}
`).join(""));else if(e.args[0]==="-S"){let t=te(e.args[1]??"");e.out(`${we[t]?t:"coreutils"}: /usr/bin/${t}
`)}else return e.err(`dpkg: error: need an action option
`),2};var ye="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",ke=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);k.ip=e=>{let[t,n]=G(e,"brcs46",{brief:"b"}),s=e.sh.net.ip??"10.20.4.17",o=n[0]??"";if(/^a/.test(o))e.out(e.args.some(i=>/^-br/.test(i))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0             UP             ${s}/24 fe80::5054:ff:fe3a:91c4/64 
`:`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:3a:91:c4 brd ff:ff:ff:ff:ff:ff
    inet ${s}/24 brd ${s.replace(/\d+$/,"255")} scope global eth0
       valid_lft forever preferred_lft forever
`);else if(/^r/.test(o))e.out(`default via ${s.replace(/\d+$/,"1")} dev eth0 proto static 
${s.replace(/\d+$/,"0")}/24 dev eth0 proto kernel scope link src ${s} 
`);else if(/^l/.test(o))e.out(`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
`);else if(/^n/.test(o))e.out(`${s.replace(/\d+$/,"1")} dev eth0 lladdr 52:54:00:12:35:02 REACHABLE
`);else return e.err(`Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }
where  OBJECT := { address | link | route | neigh }
`),255};k.ping=async e=>{let[t,n]=G(e,"c:i:W:q4");if(!n[0])throw new H("ping: usage error: Destination address required",1);let s=ke(e,n[0]);if(!s)return e.err(`ping: ${n[0]}: Name or service not known
`),2;let o=e.sh.net.up?.includes(s)||s.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(s);e.out(`PING ${n[0]} (${s}) 56(84) bytes of data.
`);let i=[],r=0,l=t.c?+t.c:1/0;try{for(;r<l;){if(r++,o){let a=s.startsWith("127")?.03:.3+Math.random()*.5;i.push(a),e.out(`64 bytes from ${n[0]===s?"":n[0]+" ("}${s}${n[0]===s?"":")"}: icmp_seq=${r} ttl=64 time=${a.toFixed(3)} ms
`)}r<l&&await e.wait(+(t.i??1)*1e3)}}catch(a){if(!(a instanceof ze))throw a}return e.out(`
--- ${n[0]} ping statistics ---
${r} packets transmitted, ${i.length} received, ${Math.round((1-i.length/r)*100)}% packet loss, time ${(r-1)*1e3}ms
`+(i.length?`rtt min/avg/max/mdev = ${Math.min(...i).toFixed(3)}/${(i.reduce((a,d)=>a+d,0)/i.length).toFixed(3)}/${Math.max(...i).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",n[0]),i.length?0:1};k.host=e=>{let t=ke(e,e.args[0]??"");if(!t)return e.out(`Host ${e.args[0]} not found: 3(NXDOMAIN)
`),1;e.out(`${e.args[0]} has address ${t}
`)};k.nslookup=e=>{let t=ke(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};k.dig=e=>{let t=e.args.includes("+short"),n=e.args.find(o=>!/^[+@-]/.test(o)&&!/^(A|MX|TXT|NS)$/.test(o))??"",s=ke(e,n);if(t){s&&e.out(s+`
`);return}e.out(`
; <<>> DiG 9.18.28 <<>> ${n}
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: ${s?"NOERROR":"NXDOMAIN"}, id: 41822

;; QUESTION SECTION:
;${n}.			IN	A
${s?`
;; ANSWER SECTION:
${n}.		300	IN	A	${s}
`:""}
;; Query time: 2 msec
;; SERVER: 127.0.0.53#53(127.0.0.53) (UDP)

`)};k.ss=e=>{let t=e.args.join("").replace(/-/g,""),n=e.sh.net.listen??[],s=t.includes("p")&&e.who.name==="root",o=t.includes("u")===t.includes("t");if(t.includes("l"))e.out((o?oe("Netid",6):"")+oe("State",9)+"Recv-Q Send-Q Local Address:Port  Peer Address:Port "+(t.includes("p")?"Process":"")+`
`+n.filter(i=>t.includes("u")&&i.proto==="udp"||t.includes("t")&&i.proto==="tcp"||!/[tu]/.test(t)).map(i=>`${o?oe(i.proto,6):""}${oe(i.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${oe(i.proto==="udp"?0:128,6)} ${V(`${i.addr}:${i.port}`,18)}  ${V(i.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${s?`users:(("${i.name}",pid=${i.pid},fd=3))`:""}
`).join(""));else{let r=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(l=>e.sh.procs.get(l.pid))];e.out(oe("State",7)+"Recv-Q Send-Q "+V("Local Address:Port",22)+" "+V("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+r.map(l=>`ESTAB  0      0      ${V(l.local,22)} ${V(l.peer,22)}${s?` users:(("${l.name}",pid=${l.pid},fd=5))`:""}
`).join(""))}};k.traceroute=async e=>{let t=e.args.at(-1)??"",n=ke(e,t);if(!n)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${n}), 30 hops max, 60 byte packets
`);let s=e.sh.net.ip??"10.20.4.17",o=s.replace(/\d+$/,"1"),i=n.replace(/\d+$/,"1")===o?[[t,n]]:[["_gateway",o],[t,n]];for(let r=0;r<i.length;r++)await e.wait(200),e.out(` ${r+1}  ${i[r][0]} (${i[r][1]})  ${(.3+r*.4).toFixed(3)} ms  ${(.31+r*.4).toFixed(3)} ms  ${(.29+r*.4).toFixed(3)} ms
`)};var _t=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let n=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!n)return{e:3};let[,s,o,,i]=n,r=ke(e,o);if(!r)return{e:6,h:o};let l=+(n[3]??(s==="https"?443:80)),a=r==="127.0.0.1"&&e.sh.net.fwd?.[l],d=a?a.R.net??{}:e.sh.net,u=a?a.host:o,c=a?a.port:l,p=a||r==="127.0.0.1"||r===e.sh.net.ip;if(p&&!(d.listen??[]).some(h=>h.port===c&&h.proto!=="udp"))return{e:7,h:o,port:l};let f=`${s}://${u}${c===80||c===443?"":":"+c}${i||"/"}`,g=d.http?.[f]??(p?d.http?.[f.replace(u,"localhost")]:void 0),m=Object.keys(d.http??{}).some(h=>h.startsWith(f.slice(0,f.indexOf("/",8)+1))||p&&h.startsWith(f.replace(u,"localhost").slice(0,f.replace(u,"localhost").indexOf("/",8)+1)));return!g&&!m?{e:7,h:o,port:n[3]??(s==="https"?443:80)}:{h:o,path:i||"/",proto:s,status:g?.status??(g?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:Q("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":g?.type??"text/html","Content-Length":(g?g.body:Tn).length,Connection:"keep-alive",...g?.headers},body:g?g.body:Tn,bin:g?.bin}},Tn=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,Pt={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",418:"I'm a teapot",500:"Internal Server Error"};k.curl=async e=>{let[t,n]=G(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!n.length)throw new H("curl: try 'curl --help' or 'curl --manual' for more information",2);let s=n[0],o=_t(e,s);for(let a=0;t.L&&o.headers?.Location&&a<5;a++)o=_t(e,o.headers.Location);if(o.e)return(!t.s||t.S)&&e.err(o.e===6?`curl: (6) Could not resolve host: ${o.h}
`:o.e===7?`curl: (7) Failed to connect to ${o.h} port ${o.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),o.e;e.sh.note("http",s,o.status);let i=`HTTP/1.1 ${o.status} ${Pt[o.status]??""}
`+Object.entries(o.headers).map(([a,d])=>`${a}: ${d}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${ke(e,o.h)}:80...
* Connected to ${o.h} (${ke(e,o.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${o.path} HTTP/1.1
> Host: ${o.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+i.split(`
`).filter(Boolean).map(a=>"< "+a+`
`).join("")+`<
`),t.f&&o.status>=400)return e.err(`curl: (22) The requested URL returned error: ${o.status}
`),22;let r=t.O?te(o.path.split("?")[0]):t.o,l=t.I?i:(t.i?i:"")+o.body;if(t.O&&!r)return e.err(`curl: Remote file name has no length!
`),23;if(r)e.vfs.write(e.abs(r),l,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(r)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${V(o.body.length,5)}  100 ${V(o.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(o.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(l)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,o.status).replace(/\\n/g,`
`))};k.wget=async e=>{let[t,n]=G(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!n.length)throw new H(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let s=/^\w+:/.test(n[0])?n[0]:"http://"+n[0],o=_t(e,s),i=l=>{t.q||e.err(l)};if(i(`--${Q("%F %T",e.sh.now())}--  ${s}
`),o.e)return i(o.e===6?`Resolving ${o.h} (${o.h})... failed: Name or service not known.
wget: unable to resolve host address '${o.h}'
`:`Connecting to ${o.h}... failed: Connection refused.
`),4;if(e.sh.note("http",s,o.status),i(`Resolving ${o.h} (${o.h})... ${ke(e,o.h)}
Connecting to ${o.h} (${o.h})|${ke(e,o.h)}|:80... connected.
HTTP request sent, awaiting response... ${o.status} ${Pt[o.status]}
`),o.status>=400)return i(`${Q("%F %T",e.sh.now())} ERROR ${o.status}: ${Pt[o.status]}.
`),8;let r=t.O??(te(o.path.split("?")[0])||"index.html");if(r==="/"&&(r="index.html"),!t.O){let l=r;for(let a=1;e.vfs.exists(e.abs(r));a++)r=`${l}.${a}`}t.P&&(r=t.P+"/"+r),i(`Length: ${o.body.length} (${de(o.body.length)}) [${o.headers["Content-Type"]}]
Saving to: '${r}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(r),o.body,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(r)),i(`${oe(r.slice(0,20),20)}100%[===================>] ${V(de(o.body.length),7)}  --.-KB/s    in 0s

${Q("%F %T",e.sh.now())} (42.1 MB/s) - '${r}' saved [${o.body.length}/${o.body.length}]

`)};k.nano=async e=>{let t=e.args.filter(s=>!/^[-+]/.test(s))[0];if(!e.term?.nano)return 1;let n=t&&e.abs(t);if(n&&e.vfs.tryGet(n,{who:e.who})?.t==="d")return e.err(`"${t}" is a directory
`),1;await e.term.nano(n,t,e)};k.vim=async e=>{let t=e.args.filter(n=>!/^[-+]/.test(n))[0];if(!e.term?.vim)return 1;await e.term.vim(t&&e.abs(t),t,e)};k.vi=k.vim;k.sl=async e=>{e.sh.note("egg","sl"),await e.term.train?.()};k.cowsay=e=>{let t=(e.args.join(" ")||e.stdin?.trim()||"Moo?").match(/.{1,38}(\s|$)|.{1,38}/g).map(s=>s.trim()),n=Math.max(...t.map(s=>s.length));e.out(` ${"_".repeat(n+2)}
${t.map((s,o)=>t.length===1?`< ${s.padEnd(n)} >`:`${o===0?"/":o===t.length-1?"\\":"|"} ${s.padEnd(n)} ${o===0?"\\":o===t.length-1?"/":"|"}`).join(`
`)}
 ${"-".repeat(n+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`),e.sh.note("egg","cowsay")};var Cn=["There is no cloud. It is just someone else's computer.","To understand recursion, first understand recursion.",`It is not DNS.
There is no way it is DNS.
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],ws=0;k.fortune=e=>{e.out(Cn[ws++%Cn.length]+`
`),e.sh.note("egg","fortune")};k.cmatrix=async e=>{e.sh.note("egg","cmatrix"),await e.term.matrix?.()};k.make=e=>e.args.join(" ")==="me a sandwich"?(e.who.name==="root"?(e.out(`Okay.
`),e.sh.note("egg","sandwich")):e.out(`What? Make it yourself.
`),0):(e.err(e.args[0]?`make: *** No rule to make target '${e.args[0]}'.  Stop.
`:`make: *** No targets specified and no makefile found.  Stop.
`),2);k["xdg-open"]=e=>{let t=e.args[0];if(!t)throw new H("xdg-open: no file or URL given");let n=/^https?:/.test(t)?t:e.vfs.read(e.abs(t),e.who),s=/https?:\/\/\S+/.exec(n);if(!s)return e.err(`xdg-open: no application knows how to open this
`),4;e.sh.note("open-link",s[0])};k.ed=e=>(e.out(`?
`),e.err(`(ed: this is all it ever says. Try nano or vim.)
`),1);for(let e of["reboot","shutdown","poweroff","halt"])k[e]=t=>t.who.name!=="root"?(t.err(`${e}: Only root can do that. Try: sudo ${e}
`),1):(t.out(`The system is going down now!
...
Just kidding. Other people are working on this server.
To start this lab again, use Reset at the top.
`),0);k.emacs=e=>{e.out(`emacs is a great operating system. It just lacks a decent editor.
Try nano or vim.
`),e.sh.note("egg","emacs")};function Ft(e,t=[],n){let s=new Set([...t,".","[",":"]);for(let o of Object.keys(k))s.has(o)||n.has(o)&&!["echo","pwd","test","true","false","printf","kill"].includes(o)||e.put("/usr/bin/"+o,{data:ye+o,bin:!0,mode:o==="sudo"||o==="su"||o==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}var Oe=(e,t)=>String(e).padStart(t),he=(e,t)=>String(e).padEnd(t),Le=e=>e.who.name==="root",ys="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",zt=e=>Array.from({length:e},()=>ys[Math.floor(Math.random()*64)]).join(""),Ht=(e,t)=>({name:t,...e.users[t]});async function Ze(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),s=>s.charCodeAt(0)),n=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...n)).replace(/=+$/,"")}var xe={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},vs=(e,t,n)=>{let[s]=xe[e],o=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+zt(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+zt(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+zt(88),i=btoa(JSON.stringify({simulated:!0,type:e,blob:o,comment:t,lock:n?btoa("salt"+n):null}));return{pub:`${s} ${o} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${i.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},pt=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function _e(e,t="/etc/ssh/sshd_config"){let n={},s={},o=[],i=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,r=a=>{let d=e.tryGet(a)?.data;if(d==null)return;let u=d.split(`
`);for(let c=0;c<u.length;c++){let p=u[c].replace(/(^|\s)#.*/,"").trim();if(!p)continue;let[f,...g]=p.split(/[\s=]+/),m=f.toLowerCase();if(!i.test(m)){o.push(`${a}: line ${c+1}: Bad configuration option: ${f}`);continue}if(m==="match")return;if(m==="include"){let h=g[0][0]==="/"?g[0]:"/etc/ssh/"+g[0],y=fe(h);for(let b of[...e.tryGet(y)?.c?.keys()??[]].sort())new RegExp("^"+te(h).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(b)&&r(y+"/"+b);continue}if(!g.length){o.push(`${a}: line ${c+1}: ${f}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(m)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(g[0])){o.push(`${a} line ${c+1}: unsupported option "${g[0]}".`);continue}n[m]===void 0&&(n[m]=g.join(" "),s[m]=a)}};return r(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...n,_errors:o,_src:s}}k.sshd=e=>{let[t]=G(e,"tTDf:");if(!Le(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let n=_e(e.vfs);if(n._errors.length)return e.err(n._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${n._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(n).filter(s=>s[0]!=="_"&&!["subsystem","printmotd"].includes(s)).sort().map(s=>`${s} ${n[s]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var Gt=(e,t)=>{let n=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===n.ip)return n.self??null;let s=Object.keys(n.remote??{}).find(o=>o===t||o.split(".")[0]===t||n.dns?.[o]===t);return s?n.remote[s]:null};function Ln(e,t){let n=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,s={};if(!n)return s;let o=!0;for(let i of n.split(`
`)){let r=i.replace(/^\s*#.*/,"").trim();if(!r)continue;let[l,...a]=r.split(/[\s=]+/);if(l.toLowerCase()==="host"){o=a.some(d=>new RegExp("^"+d.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}o&&(s[l.toLowerCase()]??=a.join(" "))}return s}async function Je(e,t,n={}){let[s,o]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],i=Ln(e,o),r=o;o=i.hostname??o,s??=n.l??i.user??e.who.name;let l=+(n.p??i.port??22),a=n.J??i.proxyjump,d=S=>n.v&&e.err("debug1: "+S+`
`),u=e.vfs,c=e.who.home,p=u.tryGet(c+"/.ssh/config");if(p&&p.mode&18)return e.err(`Bad owner or permissions on ${c}/.ssh/config
`),null;if(d("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(i).length&&d(`${c}/.ssh/config: Applying options for ${r}`),a){if(!Gt(e,Ln(e,a.split("@").pop()).hostname??a.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${a}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await Je(e,a,{...n,J:void 0,p:void 0,quiet:!0}))return null}let f=Gt(e,o),g=e.sh.net.dns?.[o]??(o==="localhost"?"127.0.0.1":/^\d/.test(o)?o:f?f.net?.ip??"10.20.4.60":null);if(!f)return e.err(g?`ssh: connect to host ${o} port ${l}: Connection refused
`:`ssh: Could not resolve hostname ${o}: Name or service not known
`),null;if(f.via&&!a)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${o} port ${l}: Connection timed out
`),null;let m=f.sys??f.vfs.sys,h=m?.sshd??_e(f.vfs);if(d(`Connecting to ${o} [${g}] port ${l}.`),+h.port!==l||m&&!m.isActive("ssh.service"))return e.err(`ssh: connect to host ${o} port ${l}: Connection refused
`),null;d("Connection established.");let y=(S,P=6)=>m?.log("sshd",S,{pid:m.spid=(m.spid??42100)+7,pri:P,fac:"authpriv",unit:"ssh.service"}),b=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,w=c+"/.ssh/known_hosts",E=l===22?o:`[${o}]:${l}`,x=(u.tryGet(w)?.data??"").split(`
`).find(S=>S.split(" ")[0].split(",").includes(E)),A=f.hostkey??btoa("hk"+f.host).replace(/=/g,"").slice(0,22)+"aQ7",$=f.fingerprint;if(x&&!x.includes(A))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${$}.
Please contact your system administrator.
Add correct host key in ${w} to get rid of this message.
Offending ED25519 key in ${w}:${u.get(w).data.split(`
`).indexOf(x)+1}
  remove with:
  ssh-keygen -f '${w}' -R '${E}'
Host key for ${E} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",o),null;if(!x){e.out(`The authenticity of host '${E} (${g})' can't be established.
ED25519 key fingerprint is ${$}.
This key is not known by any other names.
`);let S=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(S.trim()!=="yes"&&S.trim()!==$)return e.err(`Host key verification failed.
`),null;u.exists(fe(w))||u.mkdir(fe(w),e.who,{mode:448}),u.write(w,`${E} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${A}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${E}' (ED25519) to the list of known hosts.
`)}let O=f.users[s],_=h.allowusers?h.allowusers.split(/\s+/).some(S=>S.split("@")[0]===s||S.includes("*")&&new RegExp("^"+S.replace(/\*/g,".*")+"$").test(s)):h.allowgroups?h.allowgroups.split(/\s+/).some(S=>O?.groups?.includes(S)):!0,j=O&&O.expire!==""&&O.expire!=null&&O.expire*864e5<e.sh.now(),T=O&&_&&!j&&!(s==="root"&&h.permitrootlogin==="no");O&&!_&&y(`User ${s} ${b.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),j&&y(`pam_unix(sshd:account): account ${s} has expired (account expired)`,4);let z=["publickey",...h.passwordauthentication==="yes"?["password"]:[]].filter(S=>S!=="publickey"||h.pubkeyauthentication==="yes");d("Authentications that can continue: "+z.join(","));let v=S=>(y(`Accepted ${S} for ${s} ${b} ssh2`),y(`pam_unix(sshd:session): session opened for user ${s}(uid=${O.uid}) by ${s}(uid=0)`),n.quiet||e.sh.note("ssh-auth",S.split(":")[0]==="password"?"password":"publickey"),{R:f,u:s,h:r,how:S,forced:v.forced});if(z.includes("publickey")&&!n.nokeys){let S=[],P=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let M of P)S.push({k:M,label:M.comment,agent:!0});let D=n.i?[e.abs(n.i)]:i.identityfile?[X(i.identityfile.replace(/^~/,c),c)]:["id_rsa","id_ecdsa","id_ed25519"].map(M=>`${c}/.ssh/${M}`);for(let M of D){let W=u.tryGet(M,{who:e.who});if(!W){n.i&&e.err(`Warning: Identity file ${n.i} not accessible: No such file or directory.
`);continue}if(W.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${W.mode.toString(8).padStart(4,"0")} for '${M}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${M}": bad permissions
`),e.sh.note("key-open",M);continue}let K=pt(W.data);if(!K){e.err(`Load key "${M}": error in libcrypto
`);continue}S.some(N=>N.k.blob===K.blob)||S.push({k:K,label:M})}for(let{k:M,label:W,agent:K}of S){if(d(`Offering public key: ${W} ${xe[M.type][2]} ${await Ze(M.blob)}${K?" agent":""}`),!O)continue;let N=f.vfs.tryGet(O.home+"/.ssh/authorized_keys"),I=N?.data.split(`
`).find(F=>F.includes(M.blob)&&F.trim()[0]!=="#");if(!I)continue;let q=[[O.home,f.vfs.tryGet(O.home)],[O.home+"/.ssh",f.vfs.tryGet(O.home+"/.ssh")],[O.home+"/.ssh/authorized_keys",N]].find(([,F])=>F&&(F.mode&18||F.u!==s&&F.u!=="root"));if(q&&h.strictmodes!=="no"){y(`Authentication refused: bad ownership or modes for ${q[1].t==="d"?"directory":"file"} ${q[0]}`,4);continue}if(!T)continue;if(d(`Server accepts key: ${W}`),M.lock&&!K){let F=!1;for(let B=0;B<3&&!F;B++){let U=await e.term.ask(`Enter passphrase for key '${W}': `,{secret:!0});F=btoa("salt"+U)===M.lock}if(!F)continue}let R=/(?:^|,|\s)command="([^"]*)"/.exec(I.split(M.blob)[0]);v.forced=R?.[1];let L=/from="([^"]*)"/.exec(I.split(M.blob)[0]);if(L&&!L[1].split(",").some(F=>new RegExp("^"+F.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){y(`Authentication tried for ${s} with correct key but not from a permitted host`,4),v.forced=void 0;continue}return v(`publickey: ${xe[M.type][2]} ${await Ze(M.blob)}`.replace("publickey:","publickey"))}}if(z.includes("password")&&!n.batch)for(let S=0;S<3;S++){let P=await e.term.ask(`${s}@${o}'s password: `,{secret:!0});if(T&&!O.locked&&O.password&&P===O.password&&!(s==="root"&&h.permitrootlogin!=="yes"))return v("password");y(`Failed password for ${O?"":"invalid user "}${s} ${b} ssh2`,4),S<2&&e.err(`Permission denied, please try again.
`)}else y(`Connection closed by ${O?"authenticating":"invalid"} user ${s} ${e.sh.net.ip} [preauth]`,4);return e.err(`${s}@${o}: Permission denied (${z.join(",")||"none"}).
`),e.sh.note("ssh-denied",z.join(",")),null}var In=(e,t)=>{let n=e.sh.users,s=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...n,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:n,net:s,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};k.ssh=async e=>{let[t,n]=G(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!n[0])throw new H("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let s=await Je(e,n[0],t);if(!s)return 255;let o=[];if(t.L){let r=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!r)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let l=e.sh.net,a=+r[2];if(l.listen.some(d=>d.port===a)){if(e.err(`bind [127.0.0.1]:${a}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${a}
Could not request local forwarding.
`),t.N)return 255}else{let d={proto:"tcp",addr:"127.0.0.1",port:a,name:"ssh",pid:e.sh.procs.next++};l.listen.push(d),(l.fwd??={})[a]={R:s.R,host:r[3],port:+r[4]},o.push(()=>{l.listen=l.listen.filter(u=>u!==d),delete l.fwd[a]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||n.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{o.forEach(r=>r())}let i=s.forced??n.slice(1).join(" ");if(i){In(e,s);let r=e.sh.frames.at(-1);try{return s.forced&&e.sh.note("ssh-forced",s.forced),await e.sh.exec(Ge(i),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),o.forEach(l=>l()),e.sh.note("ssh-ran",s.h)}}In(e,s),e.sh.frames.at(-1).undo=o,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${s.R.vfs.tryGet("/etc/motd")?.data,""}Last login: Tue Nov 17 18:02:11 2026 from 10.20.4.8
`),e.sh.note("ssh",s.h)};k.scp=async e=>{let[t,n]=G(e,"rP:i:qpJ:");if(n.length<2)throw new H("usage: scp [-r] [-i identity_file] [-P port] source ... target");let s=/^([^/:]+):(.*)$/,o=n.at(-1),i=s.exec(o),r=n.slice(0,-1),l=s.exec(r[0]);if(!l==!i)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let a=await Je(e,(l??i)[1],{i:t.i,p:t.P,J:t.J});if(!a)return 255;let d=Ht(a.R,a.u),u=p=>X((p||".").replace(/^~\/?/,""),d.home),c=0;for(let p of r){let f=l?{v:a.R.vfs,w:d,p:u(s.exec(p)?.[2]??p)}:{v:e.vfs,w:e.who,p:e.abs(p)},g=l?{v:e.vfs,w:e.who,p:e.abs(o)}:{v:a.R.vfs,w:d,p:u(i[2])};try{let m=f.v.get(f.p,{who:f.w});if(m.t==="d"){if(!t.r){e.err(`scp: local "${p}" is not a regular file
`),c=1;continue}let y=g.p;g.v.exists(y)&&(y=X(te(f.p),y));for(let b of f.v.descend(f.p,f.w)){let w=y+b.path.slice(f.p.length);b.node.t==="d"?g.v.mkdir(w,g.w,{parents:!0}):b.node.t==="f"&&(g.v.write(w,f.v.read(b.path,f.w),g.w,{bin:b.node.bin}),e.out(`${he(te(w),45)} 100% ${Oe(f.v.size(b.node),6)}     1.1MB/s   00:00    
`))}l?e.sh.note("wrote",y):e.sh.note("scp-up",y);continue}f.v.read(f.p,f.w);let h=g.p;g.v.tryGet(h)?.t==="d"&&(h=X(te(f.p),h)),g.v.write(h,m.data,g.w,{bin:m.bin}),l?e.sh.note("wrote",h):e.sh.note("scp-up",h),e.out(`${he(te(f.p),45)} 100% ${Oe(f.v.size(m),6)}     1.1MB/s   00:00    
`)}catch(m){if(!(m instanceof ge))throw m;e.err(`scp: ${s.exec(p)?.[2]??p}: ${m.message}
`),c=1}}return c};k["ssh-keygen"]=async e=>{let[t,n]=G(e,"t:b:C:f:N:lyR:pqE:F:"),s=e.who.home+"/.ssh";if(t.R){let f=t.f?e.abs(t.f):s+"/known_hosts",g=e.vfs.tryGet(f),m=g?.data.split(`
`)??[];return m.some(h=>h.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(f+".old",g.data,e.who),e.vfs.write(f,m.filter(h=>!h.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${m.findIndex(h=>h.startsWith(t.R))+1}
${f} updated.
Original contents retained as ${f}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${f}
`),1)}if(t.F){let f=(e.vfs.tryGet(s+"/known_hosts")?.data??"").split(`
`).filter(g=>g.split(" ")[0].split(",").includes(t.F));return e.out(f.map(g=>`# Host ${t.F} found
${g}
`).join("")),+!f.length}if(t.l){let f=e.abs(t.f??s+"/id_ed25519.pub");if(!e.vfs.exists(f))return e.err(`ssh-keygen: ${t.f??f}: No such file or directory
`),255;e.vfs.exists(f+".pub")&&(f+=".pub");for(let g of e.vfs.read(f,e.who).split(`
`).filter(m=>m.trim()&&m[0]!=="#")){let m=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(g);if(!m)continue;let h=Object.values(xe).find(y=>y[0]===m[1]);e.out(`${h?.[3]??256} ${await Ze(m[2])} ${m[3]||"no comment"} (${h?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",f),0}if(t.y){let f=pt(e.vfs.read(e.abs(t.f??s+"/id_ed25519"),e.who));return f?(e.out(`${xe[f.type][0]} ${f.blob} ${f.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let o=async()=>{for(;;){let f=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(f&&f.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(f===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return f;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let f=e.abs(t.f??s+"/id_ed25519"),g=pt(e.vfs.read(f,e.who));if(!g)return e.err(`Failed to load key: invalid format
`),255;if(g.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==g.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let m=t.N??await o();g.lock=m?btoa("salt"+m):null;let h=btoa(JSON.stringify(g));return e.vfs.write(f,`-----BEGIN OPENSSH PRIVATE KEY-----
${h.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",m?"set":"none"),0}let i=t.t??"ed25519";if(!xe[i])return e.err(`unknown key type ${i}
`),255;let r=xe[i],l=i==="rsa"?+(t.b??3072):r[3];if(i==="rsa"&&l<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${i} key pair.
`);let a=t.f;if(a||(a=(await e.term.ask(`Enter file in which to save the key (${s}/${r[1]}): `)).trim()||`${s}/${r[1]}`),a=e.abs(a.replace(/^~/,e.who.home)),e.vfs.exists(a)&&(e.out(`${a} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(fe(a))){if(fe(a)!==s)return e.err(`Saving key "${a}" failed: No such file or directory
`),1;e.vfs.mkdir(s,e.who,{mode:448}),e.out(`Created directory '${s}'.
`)}let d=t.N??await o(),u=vs(i,t.C??`${e.who.name}@${e.sh.host}`,d);e.vfs.write(a,u.priv,e.who,{mode:384}),e.vfs.write(a+".pub",u.pub,e.who,{mode:420});let c=await Ze(u.pub.split(" ")[1]),p=()=>{let f=Array.from({length:9},()=>Array(17).fill(" ")),g=8,m=4;for(let h of c.slice(7)){let y=h.charCodeAt(0);for(let b of[y&3,y>>2&3]){g=Math.max(0,Math.min(16,g+(b&1?1:-1))),m=Math.max(0,Math.min(8,m+(b&2?1:-1)));let w=" .o+=*BOX@%&#/^".indexOf(f[m][g]);f[m][g]=" .o+=*BOX@%&#/^"[Math.min(14,w+1)]}}return f[4][8]="S",f[m][g]="E",`+--[${`${r[2]} ${l}`}]--+
`.replace(/^\+--(.*)--\+$/m,(h,y)=>"+"+y.padStart(9+Math.ceil(y.length/2),"-").padEnd(17,"-")+"+")+f.map(h=>`|${h.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${a}
Your public key has been saved in ${a}.pub
The key fingerprint is:
${c} ${u.pub.trim().split(" ")[2]}
The key's randomart image is:
${p()}`),e.sh.note("keygen",i),d&&e.sh.note("key-passphrase","set")};k["ssh-copy-id"]=async e=>{let[t,n]=G(e,"i:p:f"),s=n[0];if(!s)throw new H("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let o=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(c=>`${e.who.home}/.ssh/${c}.pub`).find(c=>e.vfs.exists(c));if(o&&!o.endsWith(".pub")&&(o+=".pub"),!o||!e.vfs.exists(o))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let i=e.vfs.read(o,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${o}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let r=await Je(e,s,{p:t.p});if(!r)return 1;let l=Ht(r.R,r.u),a=r.R.vfs,d=l.home+"/.ssh/authorized_keys";if(a.tryGet(d)?.data.includes(i.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;a.exists(l.home+"/.ssh")||a.put(l.home+"/.ssh",{type:"d",owner:r.u,group:l.group,mode:448,mtime:e.sh.now()});let u=a.tryGet(d);u?u.data+=(u.data.endsWith(`
`)||!u.data?"":`
`)+i:a.put(d,{data:i,owner:r.u,group:l.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${s}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",r.h)};k["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};k["ssh-add"]=async e=>{let[t,n]=G(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let s=e.sh.agent??=[];if(t.D)return s.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!s.length)return e.out(`The agent has no identities.
`),1;for(let i of s)e.out(t.L?`${xe[i.type][0]} ${i.blob} ${i.comment}
`:`${xe[i.type][3]} ${await Ze(i.blob)} ${i.comment} (${xe[i.type][2]})
`);return 0}let o=n.length?n.map(i=>e.abs(i)):["id_rsa","id_ed25519"].map(i=>`${e.who.home}/.ssh/${i}`).filter(i=>e.vfs.exists(i));for(let i of o){let r=e.vfs.get(i,{who:e.who});if(r.mode&63)return e.err(`Permissions ${r.mode.toString(8).padStart(4,"0")} for '${i}' are too open.
`),1;let l=pt(e.vfs.read(i,e.who));if(!l)return e.err(`Error loading key "${i}": invalid format
`),1;if(l.lock){let a=await e.term.ask(`Enter passphrase for ${i}: `,{secret:!0});for(;btoa("salt"+a)!==l.lock;){if(!a)return 1;a=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}s.some(a=>a.blob===l.blob)||s.push(l),e.err(`Identity added: ${i} (${l.comment})
`),e.sh.note("agent-key",l.comment)}};k["ssh-keyscan"]=e=>{let[,t]=G(e,"t:p:H");for(let n of t){let s=Gt(e,n);s&&(e.err(`# ${n}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${s.hostkey??btoa("hk"+s.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};k.rsync=async e=>{let[t,n]=G(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(n.length<2)throw new H(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let s=/^([^/:]+):(.*)$/,o=n.at(-1),i=s.exec(o),r=s.exec(n[0]);if(r&&i)return e.err(`The source and destination cannot both be remote.
`),1;let l=null;if(r||i){let x=(t.e??"").split(/\s+/),A=$=>{let O=x.indexOf($);return O>0?x[O+1]:void 0};if(l=await Je(e,(r??i)[1],{i:A("-i"),p:A("-p")}),!l)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let a={v:e.vfs,w:e.who,p:x=>e.abs(x)},d=l&&{v:l.R.vfs,w:Ht(l.R,l.u),p:x=>X((x||".").replace(/^~\/?/,""),l.R.users[l.u].home)},u=r?d:a,c=i?d:a,p=[].concat(t.E??[]).map(x=>new RegExp("(^|/)"+x.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),f=[],g=[],m=0,h=0,y=0,b=0,w=c.p(i?i[2]:o),E=new Set;if(!t.r&&!t.a)for(let x of n.slice(0,-1)){let A=u.p(r?s.exec(x)[2]:x);if(u.v.tryGet(A)?.t==="d")return e.out(`skipping directory ${x}
`),0}try{if(!c.v.exists(w)&&!t.n){if(!c.v.exists(fe(w)))return e.err(`rsync: [Receiver] mkdir "${w}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;c.v.mkdir(w,c.w),f.push(`created directory ${w}`)}for(let x of n.slice(0,-1)){let A=r?s.exec(x)[2]:x,$=u.p(A),O=u.v.get($,{who:u.w}),_=O.t==="d"&&!/\/$/.test(A)?w+"/"+te($):O.t==="d"?w:w+"/"+te($);for(let j of[...u.v.descend($,u.w)]){let T=j.path.slice($.length).replace(/^\//,""),z=(_===w?"":te($)+(T?"/":""))+T;if(p.some(D=>D.test(z)))continue;let v=_+(T?"/"+T:"");E.add(v);let S=c.v.tryGet(v,{follow:!1});if(j.node.t==="d"){if(!S&&(f.push((z||".")+"/"),!t.n&&(c.v.mkdir(v,c.w,{parents:!0,mode:j.node.mode}),t.a&&c.w.name==="root"))){let D=c.v.get(v);D.u=j.node.u,D.g=j.node.g}continue}if(y+=u.v.size(j.node),j.node.t==="l"){S||(f.push(`${z} -> ${j.node.target}`),t.n||c.v.link(j.node.target,v,c.w));continue}if(S&&S.data===j.node.data&&(!t.a||Math.abs(S.m-j.node.m)<1e3))continue;if(t.K&&!S){let D=c.v.tryGet(X([].concat(t.K)[0],w)+v.slice(w.length));if(D&&D.t==="f"&&D.data===j.node.data&&Math.abs(D.m-j.node.m)<1e3){t.n||c.v.link(X([].concat(t.K)[0],w)+v.slice(w.length),v,c.w,{hard:!0}),m++;continue}}let P;try{P=u.v.read(j.path,u.w)}catch{e.err(`rsync: [sender] send_files failed to open "${j.path}": Permission denied (13)
`),b=23;continue}if(f.push(z),h+=u.v.size(j.node),!t.n){let D=c.v.write(v,P,c.w,{bin:j.node.bin,m:t.a?j.node.m:void 0});t.a&&(D.mode=j.node.mode,c.w.name==="root"&&(D.u=j.node.u,D.g=j.node.g))}}}if(t.X){let x=A=>{for(let[$,O]of[...c.v.tryGet(A)?.c??[]]){let _=A+"/"+$;if(E.has(_)){O.t==="d"&&x(_);continue}p.some(j=>j.test(_.slice(w.length+1)))||(g.push(`deleting ${_.slice(w.length+1)}${O.t==="d"?"/":""}`),t.n||c.v.remove(_,c.w,{recursive:!0}))}};for(let A of n.slice(0,-1)){let $=r?s.exec(A)[2]:A;x(/\/$/.test($)?w:w+"/"+te(u.p($)))}}}catch(x){if(!(x instanceof ge))throw x;return e.err(`rsync: ${x.path?`[Receiver] "${x.path}" `:""}failed: ${x.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...g,...f].map(x=>x+`
`).join("")}
sent ${(h+412).toLocaleString("en")} bytes  received ${38+f.length*19} bytes  ${((h+900)/1.5).toFixed(2)} bytes/sec
total size is ${y.toLocaleString("en")}  speedup is ${(y/(h+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),m&&e.sh.note("rsync-linked",m),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${o}`),b};var $s=1048576,Se=e=>e.vfs.sys,Pn=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),Ie=(e,t)=>{let n=t.replace(/^\/dev\//,""),s=(e.lvm?.lv??[]).find(o=>`${o.vg}/${o.name}`===n||`mapper/${o.vg}-${o.name}`===n||/^UUID=/.test(t)&&o.uuid&&o.uuid===t.slice(5).replace(/"/g,""));return s?(s.id=`${s.vg}/${s.name}`,s):Pn(e).find(o=>o.name===n||/^UUID=/.test(t)&&o.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&o.label===t.slice(6))??e.disks.find(o=>o.name===n)},Dn=e=>e.id??e.name,ht=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,Ve=(e,t)=>e.mounts.filter(n=>n.dev===Dn(t)).map(n=>n.at),mt=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((o,i)=>{n[i]=Math.max(n[i]??0,String(o).length)})),e.map(s=>s.map((o,i)=>t.includes(i)?Oe(o,n[i]):i===s.length-1?o:he(o,n[i])).join(" ")+`
`).join("")},qt=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>_n(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>_n(e,t))],_n=(e,t)=>{let n=Ie(e,t.dev),s=n.fskb??n.kb;return["/dev/"+ht(n),n.fs,s,Math.min(s,(n.used??0)+e.usage(t.at)),t.at]};k.df=e=>{let[t,n]=G(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),s=Se(e),o=qt(s).filter(r=>r[1]!==t.x);if(n.length&&(o=n.flatMap(r=>{let l=e.abs(r);return e.vfs.exists(l)?[qt(s).filter(a=>l===a[4]||l.startsWith(a[4]==="/"?"/":a[4]+"/")).sort((a,d)=>d[4].length-a[4].length)[0]]:(e.err(`df: ${r}: No such file or directory
`),[])})),!o.length)return 1;let i=r=>t.h?de(r*1024):r;if(t.i)return e.out(mt([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...o.map(([r,,l,a,d])=>{let u=Math.round(l/16),c=s.inodes?.[d]??Math.round(a/l*u*.12);return[r,u,c,u-c,Math.ceil(c/u*100)+"%",d]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(mt([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...o.map(([r,l,a,d,u])=>[r,...t.T?[l]:[],i(a),i(d),i(a-d),Math.ceil(d/a*100)+"%",u])],t.T?[2,3,4,5]:[1,2,3,4]))};k.lsblk=e=>{let[t]=G(e,"fpao:",{fs:"f"}),n=Se(e),s=[];for(let r of n.disks){s.push([r,"disk",""]);let l=(a,d)=>{let u=n.lvm?.pv.find(p=>p.dev===a.name)?.vg,c=(n.lvm?.lv??[]).filter(p=>p.vg===u&&u);c.forEach((p,f)=>s.push([{...p,id:`${p.vg}/${p.name}`,name:`${p.vg}-${p.name}`},"lvm",d+(f===c.length-1?"└─":"├─")]))};r.parts.length||l(r,""),r.parts.forEach((a,d)=>{s.push([a,"part",d===r.parts.length-1?"└─":"├─"]),l(a,d===r.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${he("NAME",7)} FSTYPE FSVER LABEL     ${he("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+s.map(([l,,a])=>{let d=Ve(n,l)[0],u=d&&qt(n).find(c=>c[4]===d);return`${he(a+l.name,7)} ${he(l.fs??"",6)} ${he(l.fs==="ext4"?"1.0":"",5)} ${he(l.label??"",9)} ${he(l.uuid??"",38)} ${Oe(u?de((u[2]-u[3])*1024):"",7)} ${Oe(u?Math.ceil(u[3]/u[2]*100)+"%":"",6)} ${d??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let o=252,i=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+s.map(([r,l,a])=>{l==="disk"&&(i=0);let d=Math.max(7,...s.map(([u,,c])=>(c+u.name).length));return l==="lvm"?`${he(a+r.name,d)} 253:${he((n.lvm?.lv??[]).findIndex(u=>u.name===r.name.split("-").pop()),4)} 0 ${Oe(r.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${Ve(n,r)[0]??""}
`:`${he(a+r.name,d)} ${o}:${he(l==="disk"?n.disks.indexOf(r)*16:n.disks.findIndex(u=>u.parts.includes(r))*16+ +/\d+$/.exec(r.name)[0]+0*i++,4)} 0 ${Oe(r.size,5)}  0 ${l} ${Ve(n,r)[0]??""}
`}).join(""))};k.blkid=e=>{let t=Se(e),n=e.args.find(s=>s[0]!=="-");if(!Le(e)&&!n)return 2;for(let s of[...Pn(t),...t.lvm?.lv??[]].filter(o=>o.fs&&(!n||"/dev/"+o.name===n||`/dev/${o.vg}/${o.name}`===n||"/dev/"+ht(o)===n)))e.out(`/dev/${ht(s)}: ${s.label?`LABEL="${s.label}" `:""}UUID="${s.uuid}" BLOCK_SIZE="4096" TYPE="${s.fs}"
`);e.sh.note("blkid")};var ks=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),Wt=e=>t=>{let[n,s]=G(t,"L:Fqm:t:",{label:"L"}),o=Se(t);if(!s[0])throw new H(`Usage: ${t.name} [-L volume-label] device`);if(!Le(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]}: Permission denied while trying to determine filesystem size
`),1;let i=Ie(o,s[0]);if(!i)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${s[0]} does not exist and no size was specified.
`),1;if(Ve(o,i).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]} is mounted; will not make a filesystem here!
`),1;if(i.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${s[0]}
This device has partitions: ${i.parts.map(r=>r.name).join(", ")}. Use one of them.
`),1;Object.assign(i,{fs:n.t??e,uuid:ks(),label:n.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(i.kb/4)} 4k blocks and ${Math.round(i.kb/16)} inodes
Filesystem UUID: ${i.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),i.vg&&(i.fskb=i.kb),t.sh.note("mkfs",i.name)};k["mkfs.ext4"]=Wt("ext4");k.mkfs=e=>Wt("ext4")(e);k["mkfs.xfs"]=Wt("xfs");k.fdisk=async e=>{let[t,n]=G(e,"l"),s=Se(e);if(!Le(e))return e.err(`fdisk: cannot open ${n[0]??"/dev/vda"}: Permission denied
`),1;let o=c=>`Disk /dev/${c.name}: ${c.size.replace(/([GM])$/," $1iB")}, ${c.kb*1024} bytes, ${c.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${c.parts.length?"gpt":"none"}
${c.parts.length?`
Device      Size Type
${c.parts.map(p=>`/dev/${he(p.name,6)} ${Oe(p.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(s.disks.filter(c=>!n[0]||"/dev/"+c.name===n[0]).map(o).join(`
`)),e.sh.note("fdisk-l"),0;let i=s.disks.find(c=>"/dev/"+c.name===n[0]);if(!i)return e.err(`fdisk: cannot open ${n[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let r=i.parts.map(c=>({...c})),l=!1,a=e.stdin?e.stdin.split(`
`):null,d=async c=>a?(e.out(c+`
`),a.length?a.shift():"q"):e.term.ask(c),u=()=>i.kb-r.reduce((c,p)=>c+p.kb,0);for(;;){let c=(await d(`
Command (m for help): `)).trim();if(c==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(c==="p")e.out(o({...i,parts:r}));else{if(c==="q")return 0;if(c==="g")r=[],l=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(c==="n"){if(u()<1024){e.out(`No free sectors available.
`);continue}let p=r.length+1,f=(await d(`Partition number (${p}-128, default ${p}): `)).trim()||p;await d("First sector (2048-, default 2048): ");let g=(await d("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),m=/^\+(\d+)([MG])$/.exec(g),h=m?m[1]*{M:1024,G:$s}[m[2]]:u();if(h>u()){e.out(`Value out of range.
`);continue}r.push({name:i.name+f,size:de(h*1024),kb:h,parts:void 0}),l=!0,e.out(`
Created a new partition ${f} of type 'Linux filesystem' and of size ${de(h*1024).replace(/([GM])$/," $1iB")}.
`)}else if(c==="d"){let p=r.pop();l=!0,e.out(p?`Partition ${/\d+$/.exec(p.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(c==="w"){if(i.parts.some(p=>Ve(s,p).length)&&l)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;i.parts=r,delete i.fs;for(let p of r)e.vfs.put("/dev/"+p.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",i.name),0}else e.out(`${c}: unknown command
`)}}};function Xe(e,t,n,s){let o=Ie(t,n);if(!o)return`mount: ${s}: special device ${n} does not exist.`;let i=e.tryGet(s);return!i||i.t!=="d"?`mount: ${s}: mount point does not exist.`:o.fs?t.mounts.some(r=>r.at===s)?`mount: ${s}: /dev/${o.name} already mounted on ${s}.`:(t.mounts.push({dev:Dn(o),at:s,hide:{c:i.c,mode:i.mode,u:i.u,g:i.g}}),i.c=o.tree??=new Map,Object.assign(i,o.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",s),null):`mount: ${s}: wrong fs type, bad option, bad superblock on /dev/${o.name}, missing codepage or helper program, or other error.`}var Bt=e=>e.get("/etc/fstab").data.split(`
`).map((t,n)=>[t.replace(/#.*/,"").trim(),n+1]).filter(([t])=>t).map(([t,n])=>{let[s,o,i,r,l,a]=t.split(/\s+/);return{dev:s,at:o,fs:i,opt:r,d:l,p:a,i:n}});k.mount=e=>{let[t,n]=G(e,"at:o:vl",{all:"a"}),s=Se(e);if(!n.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+s.mounts.map(l=>`/dev/${ht(Ie(s,l.dev))} on ${l.at} type ${Ie(s,l.dev).fs} (${l.ro?"ro":"rw"},relatime)
`).join("")),0;if(!Le(e))return e.err(`mount: ${n[1]??n[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let l=s.mounts.find(a=>a.at===e.abs(n.at(-1)??""));return l?(l.ro=/\bro\b/.test(t.o),e.sh.note("remount",(l.ro?"ro ":"rw ")+l.at),0):(e.err(`mount: ${n.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let l=0;for(let a of Bt(e.vfs)){if(/noauto/.test(a.opt)||a.fs==="swap"||a.at==="none"||s.mounts.some(u=>u.at===a.at))continue;let d=a.fs?Xe(e.vfs,s,a.dev,a.at):`mount: /etc/fstab: parse error at line ${a.i} -- ignored`;d&&(e.err((/special device/.test(d)?`mount: ${a.at}: can't find ${a.dev}.`:d)+`
`),l=32)}return e.sh.note("mount-a",l),l}let[o,i]=n;if(!i){let l=Bt(e.vfs).find(a=>a.at===e.abs(o)||a.dev===o);if(!l)return e.err(`mount: ${o}: can't find in /etc/fstab.
`),1;o=l.dev,i=l.at}let r=Xe(e.vfs,s,o,e.abs(i));if(r)return e.err(r+`
`),32;e.sh.note("mounted",e.abs(i))};k.umount=e=>{let t=Se(e),[n,s]=G(e,"lf");if(!s[0])throw new H("Usage: umount [-l] source | directory");if(!Le(e))return e.err(`umount: ${s[0]}: must be superuser to unmount.
`),32;let o=s[0],i=t.mounts.find(d=>d.at===e.abs(o)||"/dev/"+d.dev===o);if(!i)return e.err(`umount: ${o}: not mounted.
`),32;let r=t.open.some(d=>(d.path===i.at||d.path.startsWith(i.at+"/"))&&!d.dead&&(d.pid?e.sh.procs.get(d.pid):t.isActive((d.unit??"")+".service")));if(i.at==="/"||!n.l&&r||!n.l&&[e.sh.cwd,...e.sh.frames.map(d=>d.cwd)].some(d=>d===i.at||d.startsWith(i.at+"/")))return e.err(`umount: ${i.at}: target is busy.
`),32;let l=e.vfs.get(i.at),a=Ie(t,i.dev);a.tree=l.c,a.meta={mode:l.mode,u:l.u,g:l.g},Object.assign(l,i.hide??{c:new Map}),t.mounts=t.mounts.filter(d=>d!==i),e.sh.note("unmounted",i.at)};k.findmnt=e=>{let t=Se(e);if(e.args.includes("--verify")){let o=0;for(let i of Bt(e.vfs)){let r=[];i.fs?(!Ie(t,i.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(i.dev)&&r.push(`[E] unreachable on boot required source: ${i.dev}`),i.at!=="none"&&!e.vfs.exists(i.at)&&r.push("[E] unreachable on boot required target: No such file or directory")):r.push("[E] parse error: not enough fields"),r.length&&(o+=r.length,e.out(`${i.at??i.dev}
   ${r.join(`
   `)}
`))}return e.out(o?`
0 parse errors, ${o} error${o>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",o),+!!o}let n=e.args.find(o=>o[0]!=="-"),s=t.mounts.filter(o=>!n||o.at===e.abs(n)||"/dev/"+o.dev===n);if(!s.length)return 1;e.out(mt([["TARGET","SOURCE","FSTYPE","OPTIONS"],...s.map(o=>[o.at,"/dev/"+o.dev,Ie(t,o.dev).fs,"rw,relatime"])]))};k.swapon=e=>{(e.args.includes("--show")||!e.args.length)&&e.out(`NAME      TYPE SIZE USED PRIO
/swap.img file   2G   0B   -2
`)};k.truncate=e=>{let[t,n]=G(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new H(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let s=/^(\d+)([KMG]?)$/.exec(t.s);if(!s)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let o=s[1]*{"":1,K:1024,M:1048576,G:1073741824}[s[2]];for(let i of n){let r=e.abs(i);e.vfs.tryGet(r,{who:e.who})||e.vfs.write(r,"",e.who);let l=e.vfs.get(r,{who:e.who});if(!e.vfs.can(l,"w",e.who))throw new ge("EACCES",r);o<4e6?(l.data=l.data.slice(0,o).padEnd(o,"\0"),delete l.fake):l.fake=o,l.m=e.sh.now(),e.vfs.changed("write",r),e.sh.note("truncated",r)}};k.lsof=e=>{let t=Se(e),n=e.args.join(" "),s=[],o=(i,r,l,a,d,u,c,p)=>s.push([i.slice(0,9),r,l,a,d,u,c,p]);if(/-i/.test(n)){let i=+/:(\d+)/.exec(n)?.[1];for(let r of e.sh.net.listen)(!i||r.port===i)&&o(r.name,r.pid??1,e.sh.procs.get(r.pid)?.user??"root","6u","IPv4","0t0",r.proto.toUpperCase(),`${r.addr==="0.0.0.0"?"*":r.addr}:${r.port} (LISTEN)`);Le(e)||s.splice(0,99,...s.filter(r=>r[2]===e.who.name))}else{let i=e.args.find(r=>r[0]==="/");for(let r of t.open){let l=t.state[(r.unit??"").replace(/(\.service)?$/,".service")];!l?.pid&&!r.pid||/\+L1/.test(n)&&!r.dead||i&&!r.path.startsWith(i)||r.pid&&!e.sh.procs.get(r.pid)||o(l?.name??e.sh.procs.get(r.pid)?.name??r.unit,l?.pid??r.pid,e.sh.procs.get(l?.pid??r.pid)?.user??"root","3w","REG",String(r.node?.fake??4096),"131"+r.path.length*97,r.path+(r.dead?" (deleted)":""))}Le(e)||s.splice(0,99)}if(!s.length)return e.sh.note("lsof",n),1;e.out(mt([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...s],[1,3,5])),e.sh.note("lsof",n)};k.fuser=e=>{let t=Se(e),n=e.args.find(i=>i[0]==="/"),s=e.args.some(i=>/^-\w*m/.test(i)),o=t.open.filter(i=>(i.path===n||s&&i.path.startsWith(n+"/"))&&(!i.pid||e.sh.procs.get(i.pid)));if(!o.length)return 1;e.out(`${n}: ${o.map(i=>t.st((i.unit??"")+".service").pid??i.pid).join(" ")}
`)};var ne=(e,t)=>String(e).padStart(t),je=(e,t)=>String(e).padEnd(t),se=e=>e.who.name==="root",ee=e=>e.vfs.sys,Ue=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((o,i)=>{n[i]=Math.max(n[i]??0,String(o).length)})),e.map(s=>s.map((o,i)=>t.includes(i)?ne(o,n[i]):i===s.length-1?o:je(o,n[i])).join(" ")+`
`).join("")},wt=e=>ee(e)?.pkgs,jn=k.apt,xs=k.dpkg,Hn=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,Ss=e=>{let t=[],n=s=>{let o=e.tryGet(s)?.data;o?.split(`
`).forEach((i,r)=>{let l=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(i.trim());l&&t.push({file:s,line:r+1,opt:l[1]??"",url:l[2],suite:l[3]})})};n("/etc/apt/sources.list");for(let s of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())s.endsWith(".list")&&n("/etc/apt/sources.list.d/"+s);return t},Yt=(e,t,n=new Set)=>{for(let s of e[t]?.deps??[])n.has(s)||(n.add(s),Yt(e,s,n));return n},ue=(e,t)=>e[t]?.st==="ii",gt=e=>Object.keys(e).filter(t=>ue(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),Un=e=>{let t=new Set;for(let n of Object.keys(e))ue(e,n)&&!e[n].auto&&(t.add(n),Yt(e,n,t));return Object.keys(e).filter(n=>ue(e,n)&&e[n].auto&&!t.has(n))},Fn=(e,t,n,s)=>{let o=t[n];o.st="ii",o.ver=s??o.cand??o.ver;for(let r of o.files??[])(!e.vfs.tryGet(r)||o.bad===r)&&e.vfs.put(r,{data:"ELF"+n,bin:!0,mode:493});o.bad&&delete o.bad;for(let[r,l]of Object.entries(o.conf??{}))e.vfs.exists(r)||e.vfs.put(r,{data:l});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let i=e.vfs.tryGet("/var/log/dpkg.log");i&&(i.data+=`${Q("%F %T",e.sh.now())} status installed ${n}:amd64 ${o.ver}
`)},Es=(e,t,n,s)=>{let o=t[n];o.st=s||!Object.keys(o.conf??{}).length?"un":"rc";for(let i of o.files??[])e.vfs.exists(i)&&e.vfs.remove(i,null);if(s)for(let i of Object.keys(o.conf??{}))e.vfs.exists(i)&&e.vfs.remove(i,null);o.unit&&ee(e).stop(o.unit)};k.apt=async e=>{let t=wt(e);if(!t)return jn(e);let[n,s]=G(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[o,...i]=s,r=async d=>{e.tty&&await e.wait(d)};if(!o)return jn(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(o)&&!se(e)&&!n.s)return e.err(Hn),100;let l=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,a=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(o==="update"){if(!se(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let d=0,u=0,c=[];for(let f of Ss(e.vfs)){u++;let g=!/ubuntu\.test|harbourline\.lab/.test(f.url),m=/signed-by=(\S+)/.exec(f.opt)?.[1],h=/harbourline\.lab/.test(f.url)&&!(m&&e.vfs.exists(m));e.out(`${g||h?"Err":"Hit"}:${u} ${f.url} ${f.suite} ${g?`Release
  404  Not Found`:h?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await r(180),g&&c.push(`E: The repository '${f.url} ${f.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),h&&c.push(`E: The repository '${f.url} ${f.suite} InRelease' is not signed.
`),(g||h)&&d++}if(e.out(`Reading package lists... Done
`),d)return e.err(c.join("")),e.sh.note("apt","update-failed"),100;for(let f of Object.values(t))f.later&&(Object.assign(f,f.later),delete f.later);let p=gt(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${p?`${p} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),ee(e).fresh=!0,e.sh.note("apt","update"),0}if(o==="list"){let d=Object.keys(t).sort().filter(u=>(n.U?gt(t).includes(u):n.I?ue(t,u):!0)&&(!i.length||i.some(c=>new RegExp("^"+c.replace(/\*/g,".*")+"$").test(u))));return e.out(`Listing... Done
`+d.map(u=>{let c=t[u],p=gt(t).includes(u);return`${e.tty?J.grn+u+J.r:u}/${c.from??"noble"}${p?"":ue(t,u)?",now":""} ${c.cand??c.ver} amd64${p?` [upgradable from: ${c.ver}]`:ue(t,u)?` [installed${c.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(o==="show"){let d=t[i[0]];return d?(e.out(`Package: ${i[0]}
Version: ${d.cand??d.ver}
Priority: optional
Section: ${d.from??"noble"}/main
Installed-Size: ${(d.kb??200)*3} kB
${d.deps?.length?`Depends: ${d.deps.join(", ")}
`:""}Homepage: https://example.com/${i[0]}
Download-Size: ${d.kb??200} kB
APT-Sources: http://archive.ubuntu.test/ubuntu ${d.from??"noble"}/main amd64 Packages
Description: ${d.d}

`),0):(e.err(`N: Unable to locate package ${i[0]}
E: No packages found
`),100)}if(o==="policy")return k["apt-cache"]({...e,args:["policy",...i]});if(o==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([d,u])=>(d+u.d).toLowerCase().includes((i[0]??"").toLowerCase())).map(([d,u])=>`${d}/${u.from??"noble"} ${u.cand??u.ver} amd64${ue(t,d)?" [installed]":""}
  ${u.d}

`).join("")),e.sh.note("apt","search"),0;if(o==="clean"||o==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(o)){let d=gt(t),u=d.filter(p=>t[p].hold),c=d.filter(p=>!t[p].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${u.length?`The following packages have been kept back:
  ${u.join(" ")}
`:""}${c.length?`The following packages will be upgraded:
  ${c.join(" ")}
`:""}${c.length} upgraded, 0 newly installed, 0 to remove and ${u.length} not upgraded.
`),!c.length||n.s)return 0;if(!await a())return e.out(`Abort.
`),1;for(let p of c){e.out(`Preparing to unpack .../${p}_${t[p].cand}_amd64.deb ...
Unpacking ${p} (${t[p].cand}) over (${t[p].ver}) ...
Setting up ${p} (${t[p].cand}) ...
`),await r(200);let f=t[p].bad;if(Fn(e,t,p),t[p].bad=f,/^linux-image|^libc6/.test(p)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let g=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(g?.data??"")+p+`
`})}}return e.sh.note("apt","upgrade"),0}if(o==="install"){e.out(l);let d=[];for(let p of i){let[f]=p.split("=");if(!t[f])return e.err(`E: Unable to locate package ${f}
`),100;if(t[f].hold&&ue(t,f))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(ue(t,f)&&!n.R&&!(t[f].cand&&t[f].cand!==t[f].ver)){e.out(`${f} is already the newest version (${t[f].ver}).
`),t[f].auto=!1;continue}d.push(f)}let u=[...new Set(d.flatMap(p=>[...Yt(t,p)]))].filter(p=>!ue(t,p)&&!d.includes(p));if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let c=[...d.filter(p=>!ue(t,p)),...u];if(u.length&&e.out(`The following additional packages will be installed:
  ${u.join(" ")}
`),c.length&&e.out(`The following NEW packages will be installed:
  ${c.join(" ")}
`),e.out(`${d.length-d.filter(p=>!ue(t,p)).length} ${n.R?"reinstalled":"upgraded"}, ${c.length} newly installed, 0 to remove.
`),n.s)return 0;if(u.length&&!await a())return e.out(`Abort.
`),1;for(let p of[...u,...d])e.out(`Unpacking ${p} (${t[p].cand??t[p].ver}) ...
Setting up ${p} (${t[p].cand??t[p].ver}) ...
`),await r(240),Fn(e,t,p),t[p].auto=u.includes(p),e.sh.note("pkg-installed",p);return e.sh.note("apt","install"),0}if(o==="remove"||o==="purge"||o==="autoremove"){e.out(l);let d=o==="purge"||n.P,u=o==="autoremove"?Un(t):i.filter(g=>t[g]?ue(t,g)||d&&t[g].st==="rc"?!0:(e.out(`Package '${g}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${g}
`),!1)),c=o==="autoremove"?[]:Object.keys(t).filter(g=>ue(t,g)&&!u.includes(g)&&(t[g].deps??[]).some(m=>u.includes(m))),p=[...u,...c];if(p.length&&e.out(`The following packages will be REMOVED:
  ${p.map(g=>g+(d?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${p.length} to remove.
`),!p.length||n.s)return 0;if(!await a())return e.out(`Abort.
`),1;for(let g of p)e.out(`Removing ${g} (${t[g].ver}) ...
${d?`Purging configuration files for ${g} (${t[g].ver}) ...
`:""}`),await r(160),Es(e,t,g,d),e.sh.note("pkg-removed",g);let f=Un(t);return f.length&&o!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${f.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",o),0}return e.err(`E: Invalid operation ${o}
`),100};k["apt-get"]=k.apt;k["apt-cache"]=e=>{let t=wt(e)??{},[n,...s]=e.args;if(n==="policy"){for(let o of s){let i=t[o];i&&e.out(`${o}:
  Installed: ${ue(t,o)?i.ver:"(none)"}
  Candidate: ${i.hold?i.ver:i.cand??i.ver}
  Version table:
     ${i.cand??i.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${i.from??"noble"}/main amd64 Packages
${ue(t,o)?` *** ${i.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",s[0]??""),0}if(n==="depends"||n==="rdepends"){let o=s[0];return e.out(o+`
`+(n==="depends"?t[o]?.deps??[]:Object.keys(t).filter(i=>t[i].deps?.includes(o))).map(i=>`  ${n==="depends"?"Depends: ":""}${i}
`).join("")),0}if(n==="search"||n==="show")return k.apt({...e,args:[n,...s]});throw new H(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};k["apt-mark"]=e=>{let t=wt(e)??{},[n,...s]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(o=>t[o].hold).map(o=>o+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(o=>ue(t,o)&&!!t[o].auto==(n==="showauto")).sort().map(o=>o+`
`).join("")),0;if(!se(e))return e.err(Hn),100;for(let o of s){if(!t[o])return e.err(`E: Unable to locate package ${o}
`),100;n==="hold"?(t[o].hold=!0,e.out(`${o} set on hold.
`)):n==="unhold"?(t[o].hold=!1,e.out(`Canceled hold on ${o}.
`)):(n==="auto"||n==="manual")&&(t[o].auto=n==="auto",e.out(`${o} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};k.dpkg=e=>{let t=wt(e);if(!t)return xs(e);let[n,s]=G(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let o=Object.keys(t).sort().filter(i=>["ii","rc"].includes(t[i].st)&&(!s.length||s.some(r=>new RegExp("^"+r.replace(/\*/g,".*")+"$").test(i))));return o.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+Ue([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...o.map(i=>[`${t[i].hold?"hi":t[i].st}  ${i}`,t[i].ver,"amd64",t[i].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${s[0]}
`),1)}if(n.L){for(let o of s){if(!t[o]||!ue(t,o))return e.err(`dpkg-query: package '${o}' is not installed
`),1;e.out(["/.",...t[o].files??[],`/usr/share/doc/${o}`,...Object.keys(t[o].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let o=0;for(let i of s){let r=te(i),l=Object.keys(t).flatMap(a=>(t[a].files??[]).filter(d=>d===i||d.replace(/^\/usr/,"")===i||!i.includes("/")&&d.includes(r)).map(d=>`${a}: ${d}`));l.length?e.out(l.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${i}
`),o=1)}return e.sh.note("dpkg-S"),o}if(n.V){let o=0;for(let i of s.length?s:Object.keys(t))ue(t,i)&&t[i].bad&&(e.out(`??5??????   ${t[i].bad}
`),o=1);return e.sh.note("dpkg-V"),o}if(n.s){let o=s[0];return t[o]?(e.out(`Package: ${o}
Status: ${t[o].hold?"hold":"install"} ok ${ue(t,o)?"installed":"config-files"}
Architecture: amd64
Version: ${t[o].ver}
Description: ${t[o].d}
`),0):(e.err(`dpkg-query: package '${o}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var As=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),Be=1048576,Vt=e=>e.lvm??={pv:[],vg:{},lv:[]},bt=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:Be,t:Be*1024,"":1024}[t[2].toLowerCase()]):NaN},Te=e=>e>=Be?(e/Be).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",et=(e,t)=>{let n=Vt(e),s=n.pv.filter(i=>i.vg===t).reduce((i,r)=>i+r.kb,0),o=n.lv.filter(i=>i.vg===t).reduce((i,r)=>i+r.kb,0);return{tot:s,free:s-o}},Ce=e=>t=>se(t)?e(t,ee(t),Vt(ee(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),Zt=(e,t)=>{let n=t.replace(/^\/dev\//,"");return Vt(e).lv.find(s=>`${s.vg}/${s.name}`===n||`mapper/${s.vg}-${s.name}`===n||/^UUID=/.test(t)&&s.uuid===t.slice(5))??null};k.pvcreate=Ce((e,t,n)=>{let s=0;for(let o of e.args.filter(i=>i[0]==="/")){let i=As(t).find(r=>"/dev/"+r.name===o);if(!i){e.err(`  No device found for ${o}.
`),s=5;continue}if(i.parts?.length||t.mounts.some(r=>r.dev===i.name)||n.pv.some(r=>r.dev===i.name)){e.err(`  Cannot use ${o}: ${n.pv.some(r=>r.dev===i.name)?"it is already a physical volume":i.parts?.length?"device is partitioned":"device is in use"}
`),s=5;continue}n.pv.push({dev:i.name,kb:i.kb-4096,vg:null}),i.fs="LVM2_member",e.out(`  Physical volume "${o}" successfully created.
`),e.sh.note("pvcreate",i.name)}return s});k.vgcreate=Ce((e,t,n)=>{let[s,...o]=e.args;return n.vg[s]?(e.err(`  A volume group called ${s} already exists.
`),5):o.length?(n.vg[s]={},k.vgextend({...e,args:[s,...o],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});k.vgextend=Ce((e,t,n)=>{let[s,...o]=e.args;if(!n.vg[s])return e.err(`  Volume group "${s}" not found
  Cannot process volume group ${s}
`),5;for(let i of o){let r=n.pv.find(l=>"/dev/"+l.dev===i);if(!r){let l=k.pvcreate({...e,name:"pvcreate",args:[i]});if(l)return l;r=n.pv.find(a=>"/dev/"+a.dev===i)}if(!r)return e.err(`  Device ${i} not found.
`),5;if(r.vg)return e.err(`  Physical volume '${i}' is already in volume group '${r.vg}'
`),5;r.vg=s}e.out(`  Volume group "${s}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",s)});k.lvcreate=Ce((e,t,n)=>{let[s,o]=G(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),i=o[0];if(!n.vg[i])return e.err(`  Volume group "${i??""}" not found
`),5;let r=et(t,i).free,l=s.l?/^(\d+)%(FREE|VG)$/.test(s.l)?Math.floor(r*parseInt(s.l)/100):+s.l*4096:bt(s.L);if(!(l>0))return e.err(`  Please specify either size or extents.
`),3;if(l>r)return e.err(`  Volume group "${i}" has insufficient free space (${Math.floor(r/4096)} extents): ${Math.ceil(l/4096)} required.
`),5;let a=s.n??"lvol"+n.lv.length;if(n.lv.some(u=>u.vg===i&&u.name===a))return e.err(`  Logical Volume "${a}" already exists in volume group "${i}"
`),5;let d={name:a,vg:i,kb:l,size:Te(l)};n.lv.push(d),e.vfs.put(`/dev/${i}/${a}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${a}" created.
`),e.sh.note("lvcreate",a)});var Wn=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);k.lvextend=Ce((e,t,n)=>{let[s,o]=G(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),i=Zt(t,o[0]??"")??n.lv.find(u=>`${u.vg}/${u.name}`===o[0]);if(!i)return e.err(`  Failed to find logical volume "${(o[0]??"").replace("/dev/","")}"
`),5;let r=et(t,i.vg).free,l=/^(\+?)(\d+)%(FREE|VG)$/.exec(s.l??""),a=l?Math.floor(r*l[2]/100):s.L?s.L[0]==="+"?bt(s.L):bt(s.L)-i.kb:NaN;if(!(a>0))return e.err(Number.isNaN(a)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(a>r)return e.err(`  Insufficient free space: ${Math.ceil(a/4096)} extents needed, but only ${Math.floor(r/4096)} available
`),5;let d=i.kb;if(i.kb+=a,i.size=Te(i.kb),i.fskb??=d,e.out(`  Size of logical volume ${i.vg}/${i.name} changed from ${Te(d)} to ${Te(i.kb)}.
  Logical volume ${i.vg}/${i.name} successfully resized.
`),e.sh.note("lvextend",i.name),s.r)return Wn(e,i)});k.resize2fs=e=>{if(!se(e))return e.err(`open: Permission denied while opening device
`),1;let t=Zt(ee(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):Wn(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};k.lvremove=Ce(async(e,t,n)=>{let[s,o]=G(e,"fy"),i=Zt(t,o[0]??"");if(!i)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(r=>r.dev===`${i.vg}/${i.name}`))return e.err(`  Logical volume ${i.vg}/${i.name} contains a filesystem in use.
`),5;if(!s.f&&!s.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${i.vg}/${i.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(r=>r!==i),e.out(`  Logical volume "${i.name}" successfully removed.
`)});k.pvs=Ce((e,t,n)=>{e.out(Ue([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(s=>{let o=n.pv.filter(l=>l.vg===s.vg),i=s.vg?et(t,s.vg).free:s.kb,r=o.at(-1)===s;return["  /dev/"+s.dev,s.vg??"","lvm2","a--",Te(s.kb),Te(s.vg?r?Math.min(s.kb,i):Math.max(0,i-o.slice(o.indexOf(s)+1).reduce((l,a)=>l+a.kb,0)):s.kb)]})],[4,5])),e.sh.note("lvm-look")});k.pvdisplay=k.pvs;k.vgs=Ce((e,t,n)=>{e.out(Ue([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(s=>["  "+s,n.pv.filter(o=>o.vg===s).length,n.lv.filter(o=>o.vg===s).length,0,"wz--n-",Te(et(t,s).tot),Te(et(t,s).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});k.vgdisplay=k.vgs;k.lvs=Ce((e,t,n)=>{e.out(Ue([["  LV","VG","Attr","LSize"],...n.lv.map(s=>["  "+s.name,s.vg,"-wi-ao----",Te(s.kb)])],[3])),e.sh.note("lvm-look")});k.lvdisplay=k.lvs;k.fallocate=e=>{let[t,n]=G(e,"l:",{"length:":"l"}),s=bt(t.l);if(!n[0]||!(s>0))throw new H("Usage: fallocate -l length file");let o=e.abs(n[0]);e.vfs.write(o,"",e.who),e.vfs.get(o).fake=s*1024,e.sh.note("fallocate",o)};k.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!se(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${de(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};k.swapon=e=>{let t=ee(e),n=t.swap??=[{name:"/swap.img",kb:2*Be}],s=e.args.find(r=>r[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(Ue([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((r,l)=>[r.name,"file",de(r.kb*1024),"0B",String(-2-l)])],[2,3,4])),0;if(!se(e))return e.err(`swapon: ${s}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!s)throw new H("Usage: swapon [options] [file]");let o=e.abs(s),i=e.vfs.tryGet(o);if(!i)return e.err(`swapon: cannot open ${o}: No such file or directory
`),255;if(!i.swap)return e.err(`swapon: ${o}: read swap header failed
`),255;i.mode&63&&e.err(`swapon: ${o}: insecure permissions ${i.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:o,kb:i.fake/1024}),e.sh.note("swapon",o)};k.swapoff=e=>{let t=ee(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*Be}]).filter(n=>n.name!==e.abs(e.args[0]??""))};k["fsck.ext4"]=e=>{let t=e.args.find(o=>o[0]==="/"),n=ee(e),s=(t??"").replace("/dev/","");if(n.mounts.some(o=>o.dev===s)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",s)};k.fsck=k["fsck.ext4"];function Kn(e){let t={},n=e.tryGet("/etc/netplan"),s=null;for(let i of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(i))continue;let r=[],l=null;for(let[a,d]of n.c.get(i).data.split(`
`).entries()){if(/\t/.test(d)){s=`/etc/netplan/${i}:${a+1}:1: Invalid YAML: tabs are not allowed for indent:
${d}
^`;break}let u=d.replace(/#.*/,"");if(!u.trim())continue;let c=u.search(/\S/);for(;r.length&&r.at(-1)[0]>=c&&!(u.trim()[0]==="-"&&r.at(-1)[0]===c);)r.pop();let p=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(u),f=/^\s*-\s+(\S.*)$/.exec(u),g=r.map(m=>m[1]).join(".");if(f&&!p){(t[g]??=[]).push(f[1].trim().replace(/["']/g,""));continue}if(!p){s=`/etc/netplan/${i}:${a+1}:${c+1}: Invalid YAML: did not find expected key:
${d}
${" ".repeat(c)}^`;break}if(p[3]==="")r.push([c+(p[1]?.length??0),p[2]]);else{let m=p[3].trim().replace(/^["']|["']$/g,""),h=[...r.map(y=>y[1]),p[2]].join(".");t[h]=/^\[.*\]$/.test(m)?m.slice(1,-1).split(",").map(y=>y.trim().replace(/["']/g,"")):m,p[1]&&!r.some(y=>y[0]>c)&&r.push([c+1,""])}}}let o={};for(let[i,r]of Object.entries(t)){let l=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(i);if(!l)continue;let a=o[l[1]]??={};l[2]==="addresses"?a.addr=[].concat(r):l[2]==="nameservers.addresses"?a.dns=[].concat(r):l[2]==="dhcp4"?a.dhcp=r==="true"||r==="yes":/routes.*via$/.test(l[2])?a.gw=r:/routes.*to$/.test(l[2])?a.to=r:l[2]==="gateway4"&&(a.gw=r)}return{I:o,err:s}}var Ts=e=>e.nics,Cs=(e,t)=>{let{I:n,err:s}=Kn(e.vfs);if(s)return s;for(let[o,i]of Object.entries(n)){for(let l of i.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(l))return`/etc/netplan: address '${l}' is missing /prefixlength`;let r=Ts(t).find(l=>l.name===o);r&&(r.addr=i.dhcp?r.dhcp??r.addr:i.addr??[],r.up=!0),i.gw&&(t.gw=i.gw),i.dns&&(t.dns=i.dns)}return null},Ms=e=>!e.gw||e.gw===e.goodgw,zn=k.ip,Gn=k.ping;k.netplan=async e=>{let t=ee(e),[n]=e.args;if(!t.nics)throw new H("netplan: this server is not managed by netplan");if(n==="get"){for(let r of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+r,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new H(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!se(e))return e.err(`Permission denied: you must be root.
`),1;let{err:s}=Kn(e.vfs);if(s)return e.err(s+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let o={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},i=Cs(e,t);if(i)return Object.assign(t,o),e.err(i+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,o):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};k.ip=e=>{let t=ee(e);if(!t?.nics)return zn(e);let n=e.args.filter(a=>a[0]!=="-"),s=e.args.some(a=>/^-br/.test(a)),[o,i]=n,r=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],l=a=>a.replace(/\d+\/\d+$/,"255");if(/^a/.test(o??"")){if(["add","del"].includes(i)){if(!se(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let d=t.nics.find(u=>u.name===n[n.indexOf("dev")+1]);return d?(i==="add"?d.addr=[...d.addr??[],n[2]]:d.addr=d.addr.filter(u=>u!==n[2]),e.sh.note("ip-"+i,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let a=n.find(d=>r.some(u=>u.name===d));return e.out(r.filter(d=>!a||d.name===a).map((d,u)=>s?`${je(d.name,16)} ${je(d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN",14)} ${(d.addr??[]).join(" ")} 
`:`${r.indexOf(d)+1}: ${d.name}: <${d.name==="lo"?"LOOPBACK,UP,LOWER_UP":d.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${d.name==="lo"?65536:1500} qdisc ${d.up?"fq_codel":"noop"} state ${d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN"} group default qlen 1000
    link/${d.name==="lo"?"loopback":"ether"} ${d.mac} brd ff:ff:ff:ff:ff:ff
${(d.addr??[]).map(c=>`    inet ${c}${d.name==="lo"?"":" brd "+l(c)} scope ${d.name==="lo"?"host":"global"} ${d.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(o??"")){if(i==="add"||i==="replace"||i==="del"){if(!se(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let a=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=i==="del"?null:a),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(a=>a.up).flatMap(a=>(a.addr??[]).map(d=>`${d.replace(/\d+\/(\d+)$/,"0/$1")} dev ${a.name} proto kernel scope link src ${d.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(o??"")&&i==="set"){if(!se(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let a=t.nics.find(d=>n.includes(d.name));return a&&(a.up=n.includes("up")),0}return zn(e)};var Xt=e=>{let t=ee(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=k[e];k[e]=n=>{if(Xt(n))return t(n);let o=(n.args.find(r=>/[a-z]/i.test(r)&&r[0]!=="-"&&r[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],i=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(r=>r.replace(/#.*/,"").split(/\s+/).slice(1).includes(o));return/^[\d.]+$/.test(o)||i&&!["dig","host","nslookup"].includes(e)||o==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${ee(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${o}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${o}
`,wget:`wget: unable to resolve host address '${o}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${o}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",o),1)}}k.ping=async e=>{let t=ee(e);if(!t?.nics)return Gn(e);let n=e.args.filter(l=>l[0]!=="-").find(l=>/[.a-z]/.test(l))??"",s=/^[\d.]+$/.test(n),o=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(l=>l.replace(/#.*/,"").trim().split(/\s+/)).find(l=>l.slice(1).includes(n));if(!s&&!o&&!Xt(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let i=s?n:o?.[0]??e.sh.net.dns?.[n],r=i&&(i.startsWith("127.")||t.nics.some(l=>l.up&&(l.addr??[]).some(a=>a.split(".").slice(0,3).join(".")===i.split(".").slice(0,3).join("."))));return i&&!r&&!Ms(t)?(e.out(`PING ${n} (${i}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(o&&e.sh.net.dns&&(e.sh.net.dns[n]??=i),Gn(e))};k.resolvectl=e=>{let t=ee(e),[n,s]=e.args;if(n==="query"){if(!Xt(e))return e.err(`${s}: resolve call failed: All attempts to contact name servers or networks failed
`),1;let o=e.sh.net.dns?.[s];return o?(e.out(`${s}: ${o}  -- link: eth0
`),0):(e.err(`${s}: resolve call failed: Name '${s}' not found
`),1)}e.out(`Global
         Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
  resolv.conf mode: stub

Link 2 (eth0)
    Current Scopes: DNS
Current DNS Server: ${t?.dns?.[0]??"10.20.4.2"}
       DNS Servers: ${(t?.dns??["10.20.4.2"]).join(" ")}
        DNS Domain: harbourline.lab
`),e.sh.note("resolvectl")};var qn={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};k.ufw=async e=>{let t=ee(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},s=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!se(e))return e.err(`ERROR: You need to be root to run this script
`),1;let o,i=a=>[a.to,a.act+(a.v6,""),a.from];if(/^status/.test(s))return n.on?(e.out(`Status: active
${/verbose/.test(s)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?Ue([.../numbered/.test(s)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((a,d)=>{let u=i(a);return[(/numbered/.test(s)?`[${ne(d+1,2)}] `:"")+je(u[0],26),je(u[1],11),u[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(s==="enable"){let a=n.rules.some(d=>/^22(\/tcp)?$/.test(d.to)&&/ALLOW|LIMIT/.test(d.act));if(e.sh.frames.length||e.tty){let d=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(d))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",a?"safe":"locked"),0}if(s==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(s==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(o=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(s))return n[o[2]==="outgoing"?"out":"inn"]=o[1],e.out(`Default ${o[2]??"incoming"} policy changed to '${o[1]}'
(be sure to update your rules accordingly)
`),0;if(o=/^delete (\d+)$/.exec(s)){let a=n.rules[o[1]-1];return a?(/^y/i.test(await e.term.ask(`Deleting:
 ${a.act.toLowerCase().replace(" in","")} ${a.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(o[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+o[1]+`'
`),1)}let r=/^delete /.test(s),l=s.replace(/^delete /,"");if(o=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(l)){let a=o[2]?o[3]?o[3]+(o[4]?"/"+o[4]:""):"Anywhere":o[5],d=String(a).toLowerCase();if(qn[d])a=qn[d]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(a))return e.err("ERROR: Could not find a profile matching '"+a+`'
`),1;let u={to:String(a),act:o[1].toUpperCase()+" IN",from:o[2]&&o[2]!=="any"?o[2]:"Anywhere"};if(r){let c=n.rules.findIndex(p=>p.to.replace("/tcp","")===u.to.replace("/tcp","")&&p.act===u.act&&p.from===u.from);if(c<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(c,1),e.out(`Rule deleted
`)}else n.rules.some(c=>c.to===u.to&&c.act===u.act&&c.from===u.from)?e.out(`Skipping adding existing rule
`):(n.rules.push(u),e.out(n.on?`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var Ns={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};k.sysctl=e=>{let t=ee(e),n=t.ctl??={...Ns,"kernel.hostname":e.sh.host},[s,o]=G(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),i=(l,a)=>l in n?(n[l]=a,e.out(`${l} = ${a}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${l.replace(/\./g,"/")}: No such file or directory
`),1);if(s.a)return e.out(Object.keys(n).sort().map(l=>`${l} = ${n[l]}
`).join("")),e.sh.note("sysctl","a"),0;if(s.S||s.p){if(!se(e))return e.err(`sysctl: permission denied
`),1;let l=s.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(a=>"/etc/sysctl.d/"+a),"/etc/sysctl.conf"]:[e.abs(o[0]??"/etc/sysctl.conf")];for(let a of l){let d=e.vfs.tryGet(a)?.data;if(d!=null){s.S&&e.out(`* Applying ${a} ...
`);for(let u of d.split(`
`)){let c=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(u);c&&u.trim()[0]!=="#"&&i(c[1],c[2])}}}return e.sh.note("sysctl","load"),0}let r=0;for(let l of o){let a=/^([\w.]+)=(.*)$/.exec(l);if(a){if(!se(e)){e.err(`sysctl: permission denied on key "${a[1]}"
`),r=1;continue}r=i(a[1],a[2])||r,e.sh.note("sysctl","w")}else l in n?e.out(s.n?n[l]+`
`:`${l} = ${n[l]}
`):(e.err(`sysctl: cannot stat /proc/sys/${l.replace(/\./g,"/")}: No such file or directory
`),r=1)}return r};var Kt={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};k.lsmod=e=>{let t=ee(e).mods??={...Kt};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[s,o,i]])=>`${je(n,20)} ${ne(s,8)}  ${o}${i?" "+i:""}
`).join("")),e.sh.note("lsmod")};k.modprobe=e=>{let t=ee(e).mods??={...Kt},[n,s]=G(e,"rv");if(!se(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${s[0]}': Operation not permitted
`),1;let o=s[0];if(n.r)return t[o]?t[o][1]?(e.err(`modprobe: FATAL: Module ${o} is in use.
`),1):(delete t[o],e.sh.note("mod-out",o),0):(e.err(`modprobe: FATAL: Module ${o} is not loaded.
`),1);if(t[o])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(r=>new RegExp(`^install ${o} /bin/(false|true)`,"m").test(r.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${o}: retcode 1
modprobe: ERROR: could not insert '${o}': Invalid argument
`),e.sh.note("mod-blocked",o),1;if(!{...Kt,dccp:1,sctp:1,cramfs:1,wireguard:1}[o])return e.err(`modprobe: FATAL: Module ${o} not found in directory /lib/modules/6.8.0-49-generic
`),1;t[o]=[94208,0],e.sh.note("mod-in",o)};k.rmmod=e=>k.modprobe({...e,args:["-r",...e.args]});k.modinfo=e=>{let t=e.args[0];e.out(`filename:       /lib/modules/6.8.0-49-generic/kernel/${t}.ko.zst
license:        GPL
description:    ${{usb_storage:"USB Mass Storage driver for Linux",ext4:"Fourth Extended Filesystem",floppy:"Floppy disk driver",wireguard:"WireGuard secure network tunnel"}[t]??t}
name:           ${t}
vermagic:       6.8.0-49-generic SMP preempt mod_unload
`)};k["update-grub"]=e=>{if(!se(e))return e.err(`grub-mkconfig: You must run this as root
`),1;let t=e.vfs.tryGet("/etc/default/grub")?.data??"",n=o=>new RegExp(`^${o}=["']?([^"'\\n]*)`,"m").exec(t)?.[1]??"";e.err(`Sourcing file \`/etc/default/grub'
Generating grub configuration file ...
Found linux image: /boot/vmlinuz-6.8.0-49-generic
Found initrd image: /boot/initrd.img-6.8.0-49-generic
Found linux image: /boot/vmlinuz-6.8.0-48-generic
Found initrd image: /boot/initrd.img-6.8.0-48-generic
done
`),e.vfs.put("/boot/grub/grub.cfg",{data:`# DO NOT EDIT THIS FILE. It is made by update-grub from /etc/default/grub
set timeout=${n("GRUB_TIMEOUT")}
menuentry 'Ubuntu' {
	linux /boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro ${n("GRUB_CMDLINE_LINUX_DEFAULT")}
	initrd /boot/initrd.img-6.8.0-49-generic
}
menuentry 'Ubuntu, with Linux 6.8.0-48-generic' {
	linux /boot/vmlinuz-6.8.0-48-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro
}
`,mode:292}),e.sh.note("update-grub")};var Yn=e=>{let t=ee(e),n=e.sh.procs.list,s=n.reduce((r,l)=>r+l.cpu,0)/100,o=n.filter(r=>r.stat[0]==="D").length,i=s+o+.08;return[i,t?.load5??i*.96,t?.load15??i*.9]},Rs=k.uptime;k.uptime=e=>{if(!ee(e)?.perf)return Rs(e);e.out(` ${Q("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${Yn(e).map(t=>t.toFixed(2)).join(", ")}
`)};var Jt=e=>{let n=38e4+e.sh.procs.list.reduce((i,r)=>i+r.rss,0),s=4001280,o=Math.max(12e4,Math.min(1139316,s-n-9e4));return{tot:s,used:Math.min(n,s-6e4),cache:o,free:Math.max(41e3,s-n-o),sw:ee(e).swused??0}},Os=k.free;k.free=e=>{if(!ee(e)?.perf)return Os(e);let[t]=G(e,"hmgbs:"),n=t.h?o=>de(o*1024).replace(/([KMG])$/,"$1i"):t.m?o=>Math.round(o/1024):t.g?o=>Math.round(o/1048576):o=>o,s=Jt(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[s.tot,s.used,s.free,21044,s.cache,s.free+Math.round(s.cache*.8)].map(o=>ne(n(o),12)).join("")}
Swap:   ${[2097148,s.sw,2097148-s.sw].map(o=>ne(n(o),12)).join("")}
`)};at.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:Yn(e),m:Jt(e),wa:t?Math.min(60,22*t+14):.1}};var Qe=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));k.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(o=>/^\d+$/.test(o)),s=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let o=0;o<s;o++){let i=e.sh.procs.list,r=Jt(e),l=Math.min(100,i.reduce((f,g)=>f+g.cpu,0)/4),a=i.filter(f=>f.stat[0]==="D").length,d=i.reduce((f,g)=>f+(g.wr??0),0),u=a?Math.min(60,22*a+14):0,c=Math.round(Math.min(l*.85,100-u)),p=Math.round(Math.min(l*.15+1,100-u-c));e.out(` ${ne(Math.max(1,Math.round(l/25)),1)}  ${a} ${ne(r.sw,6)} ${ne(r.free,6)} ${ne(18204,6)} ${ne(r.cache,6)} ${ne(r.sw?180:0,4)} ${ne(r.sw?412:0,4)} ${ne(Math.round(Qe(d*.1+4)),5)} ${ne(Math.round(Qe(d+20)),5)} ${ne(Math.round(Qe(900)),4)} ${ne(Math.round(Qe(1800)),4)} ${ne(c,2)} ${ne(p,2)} ${ne(Math.max(0,100-c-p-u),2)} ${ne(u,2)}  0  0
`),o<s-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};k.iostat=e=>{let t=e.sh.procs.list,n={};for(let o of t)o.wr&&(n[o.disk,o.dev??"vdb"]=(n[o.dev??"vdb"]??0)+o.wr);let s=t.filter(o=>o.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${Q("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${ne((s?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${ne((s?38.4:.3).toFixed(2),5)}    0.00   ${ne((s?53.66:94.66).toFixed(2),5)}

`+Ue([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(ee(e)?.disks??[]).map(o=>{let i=n[o.name]??14;return[o.name,i>1e3?"3.10":"0.42","18.20",(i/118).toFixed(2),Qe(i).toFixed(2),i>1e3?"91.40":"0.88",i>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};k.iotop=e=>{if(!se(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,s)=>s.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${de(t.reduce((n,s)=>n+s.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${ne(n.pid,7)} be/4 ${je(n.user.slice(0,8),8)}  0.00 B/s ${ne(de(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};k.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};k.renice=e=>{let t=e.args.filter(i=>!["-n","-p","--priority"].includes(i)),n=+t[0],s=0,o=t[1]==="-u"?e.sh.procs.list.filter(i=>i.user===t[2]).map(i=>i.pid):t.slice(1);if(Number.isNaN(n)||!o.length)throw new H("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let i of o){let r=e.sh.procs.get(i);if(!r){e.err(`renice: failed to get priority for ${i} (process ID): No such process
`),s=1;continue}if(!se(e)&&(r.user!==e.who.name||n<r.ni)){e.err(`renice: failed to set priority for ${r.pid} (process ID): ${r.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),s=1;continue}e.out(`${r.pid} (process ID) old priority ${r.ni}, new priority ${n}
`),r.ni=n}return s};k.ionice=async e=>{let[t,n]=G(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let s=e.sh.procs.get(t.p);if(!s)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(s.idle?`idle
`:`none: prio 4
`),0;if(!se(e)&&s.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(s.idle=!0,s.wr=Math.round((s.wr??0)*.08),s.stat="S"),e.sh.note("ionice",s.name)};k.strace=async e=>{let[t,n]=G(e,"p:fe:tTc");if(!t.p&&!n.length)throw new H(`strace: must have PROG [ARGS] or -p PID
Try 'strace -h' for more information.`);if(t.p){let o=e.sh.procs.get(t.p);if(!o)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): No such process
`),1;if(!se(e)&&o.user!==e.who.name)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): Operation not permitted
`),1;e.err(`strace: Process ${t.p} attached
`),e.sh.note("strace",o.name);let i=o.trace??["epoll_wait(8, [], 512, 5000) = 0"];try{for(let r=0;r<400;r++)e.err(i[r%i.length]+`
`),await e.wait(o.trace?450:900)}finally{e.err(`strace: Process ${t.p} detached
`)}return 0}e.err(`execve("/usr/bin/${n[0]}", ["${n.join('", "')}"], 0x7ffd /* 24 vars */) = 0
openat(AT_FDCWD, "/etc/ld.so.cache", O_RDONLY|O_CLOEXEC) = 3
openat(AT_FDCWD, "/lib/x86_64-linux-gnu/libc.so.6", O_RDONLY|O_CLOEXEC) = 3
`);for(let o of n.slice(1))o[0]!=="-"&&e.err(`openat(AT_FDCWD, "${o}", O_RDONLY) = ${e.vfs.exists(e.abs(o))?3:"-1 ENOENT (No such file or directory)"}
`);e.sh.note("strace",n[0]);let s=await e.sh.invoke(n,e.io);return e.err(`exit_group(${s}) = ?
+++ exited with ${s} +++
`),s};k.ulimit=e=>{let t=e.args.join(" "),n=e.sh.ul??={n:1024},s=/-n (\d+)/.exec(t);if(s)return n.n=+s[1],0;/-n/.test(t)?e.out(n.n+`
`):/-a/.test(t)?e.out(`core file size              (blocks, -c) 0
open files                          (-n) ${n.n}
max user processes                  (-u) 15489
stack size                  (kbytes, -s) 8192
virtual memory              (kbytes, -v) unlimited
`):e.out(`unlimited
`)};k.auditctl=e=>{let t=ee(e),[n]=G(e,"w:p:k:lDW:");if(!se(e))return e.err(`You must be root to run this program.
`),4;let s=t.audit??=[];if(n.l)return e.out(s.length?s.map(o=>`-w ${o.path} -p ${o.p} -k ${o.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return s.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new H(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};k.augenrules=e=>{let t=ee(e);if(!se(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,s]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let o of s.data.split(`
`)){let i=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(o);i&&t.audit.push({path:i[1],p:i[2]??"rwxa",k:i[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};k.ausearch=e=>{let t=ee(e),[n]=G(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!se(e))return e.err(`Error opening config file (Permission denied)
`),1;let s=(t.auditlog??[]).filter(o=>(!n.k||o.k===n.k)&&(!n.f||o.path.includes(n.f)));if(!s.length)return e.out(`<no matches>
`),1;e.out(s.map(o=>`----
time->${Q("%a %b %e %H:%M:%S %Y",o.t)}
type=PATH msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): item=0 name="${o.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): arch=x86_64 syscall=openat success=yes comm="${o.comm}" exe="${o.exe}" uid=${n.i?o.user:o.uid} auid=${n.i?o.auid:o.auidn} key="${o.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function Vn(e){e.on((t,n)=>{let s=e.sys;for(let o of s?.audit??[])if(n===o.path||n.startsWith(o.path+"/")){let i=s.auditlog??=[];if(i.at(-1)?.path===n&&i.at(-1).t>s.now()-400)continue;let r=s.w.sh?.user?.name??"root";i.push({t:s.now(),path:n,k:o.k,n:880+i.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:r,uid:s.users[r]?.uid??0,auid:s.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}k["fail2ban-client"]=e=>{let t=ee(e);if(!se(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},s=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(u=>u.data).join(`
`),o=/\[sshd\][^[]*enabled\s*=\s*true/.test(s),i=+(/maxretry\s*=\s*(\d+)/.exec(s)?.[1]??5);if(o&&!n.sshd){let u={};for(let c of t.journal){let p=/Failed password .* from (\S+)/.exec(c.msg);p&&(u[p[1]]=(u[p[1]]??0)+1)}n.sshd={fail:Object.values(u).reduce((c,p)=>c+p,0),ban:Object.keys(u).filter(c=>u[c]>=i)}}o||delete n.sshd;let[r,l,a,d]=e.args;if(r==="status"&&!l)return e.out(`Status
|- Number of jail:	${Object.keys(n).length}
\`- Jail list:	${Object.keys(n).join(", ")}
`),0;if(r==="status")return n[l]?(e.out(`Status for the jail: ${l}
|- Filter
|  |- Currently failed:	2
|  |- Total failed:	${n[l].fail}
|  \`- Journal matches:	_SYSTEMD_UNIT=sshd.service + _COMM=sshd
\`- Actions
   |- Currently banned:	${n[l].ban.length}
   |- Total banned:	${n[l].ban.length}
   \`- Banned IP list:	${n[l].ban.join(" ")}
`),e.sh.note("jail",l),0):(e.err(`Sorry but the jail '${l}' does not exist
`),255);if(r==="set"&&(a==="unbanip"||a==="banip")){let u=n[l]?.ban??[];return a==="banip"?u.includes(d)||u.push(d):n[l].ban=u.filter(c=>c!==d),e.out(`1
`),e.sh.note(a,d),0}return r==="reload"?(delete n.sshd,e.out(`OK
`),0):(e.err(`Usage: fail2ban-client status [JAIL] | set JAIL unbanip IP | reload
`),255)};k.telnet=e=>{let[t,n="23"]=e.args.filter(r=>r[0]!=="-");if(!t)throw new H("Usage: telnet HOST [PORT]");let s=["localhost","127.0.0.1",e.sh.host].includes(t),o=s?"127.0.0.1":e.sh.net.dns?.[t]??t;if(e.out(`Trying ${o}...
`),!(s?e.sh.net:e.sh.net.remote?.[t]?.net)?.listen?.some(r=>r.port===+n))return e.err(`telnet: Unable to connect to remote host: Connection refused
`),1;e.out(`Connected to ${t}.
Escape character is '^]'.
`),+n==23?e.out(`Ubuntu 24.04.1 LTS

${e.sh.host} login: 
[simulation] From here on, everybody on the network could read your name and your password.
`):+n==22&&e.out(`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`Connection closed by foreign host.
`),e.sh.note("telnet",n)};var Bn=[["Services","Login services without encryption","An old login service without encryption is running (telnet)",e=>e.isActive("telnetd.service")],["Services","Services that a server does not need","The printing service runs on a server",e=>e.isActive("cups.service")],["File permissions","Programs with the SUID bit","Unknown program with the SUID bit in /usr/local or /opt",(e,t)=>["/usr/local","/opt"].some(n=>[...t.descend(n,null)].some(s=>s.node.t==="f"&&s.node.mode&2048))],["File permissions","Files that everybody can change","A file in /etc, /opt or /usr/local can be changed by everybody",(e,t)=>["/etc","/opt","/usr/local"].some(n=>[...t.descend(n,null)].some(s=>s.node.t==="f"&&s.node.mode&2))],["SSH","Login as root","root may log in (PermitRootLogin)",e=>String(e.sshd?.permitrootlogin??"yes")!=="no"],["Banners","Legal notice before the login","No legal notice before the login (Banner)",e=>!e.sshd?.banner||e.sshd.banner==="none"],["Accounts","Length of new passwords","Short passwords are allowed (pwquality minlen)",(e,t)=>!(+(/^\s*minlen\s*=\s*(\d+)/m.exec(t.tryGet("/etc/security/pwquality.conf")?.data??"")?.[1]??8)>=12)],["Logging","Watching important files","Nobody watches the important files (auditd rules)",e=>!e.audit?.length],["Logging","Protection against guessing","Nothing blocks people who guess passwords (fail2ban)",(e,t)=>!e.isActive("fail2ban.service")||!/\[sshd\][^[]*enabled\s*=\s*true/.test([t.tryGet("/etc/fail2ban/jail.local")?.data,...[...t.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(n=>n.data)].join(`
`))]];k.lynis=async e=>{let t=ee(e);if(e.args[0]!=="audit"||e.args[1]!=="system")return e.out(`Usage: lynis audit system [--quick]

Looks at the whole computer and says what could be safer. It changes nothing.
`),e.args.length?1:0;if(!se(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=Bn.map(([r,l,a,d])=>[r,a,d(t,e.vfs),l]);e.out(`[+] Checking this computer
`);let s="";for(let[r,,l,a]of n)r!==s&&(e.out(`
[+] ${r}
------------------------------------
`),s=r),e.out(`  - ${a.padEnd(46)} [ ${l?J.red+"WARNING"+J.r:J.grn+"OK"+J.r} ]
`),await e.wait(120);let o=n.filter(r=>r[2]),i=94-o.length*6;e.out(`
================================================================================

  Warnings (${o.length}):
  ----------------------------
${o.map(([,r])=>`  ! ${r}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${i} [${"#".repeat(Math.round(i/5)).padEnd(20)}]
  Tests performed : ${Bn.length}
`),e.sh.note("lynis",i)};k.gpg=async e=>{let[t,n]=G(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let s=n[0];if(!s||n.length>1)return e.err(`gpg: ${s?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let o=p=>p.bin?p.data:unescape(encodeURIComponent(p.data));if(t.c){let p=e.vfs.get(e.abs(s),{who:e.who});e.vfs.read(e.abs(s),e.who);let f=t.P;if(!f&&(f=await e.term.ask("Enter passphrase: ",{secret:!0}),f!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!f)return e.err(`gpg: no passphrase given
`),2;let g=[...f].reduce((b,w)=>b*31+w.charCodeAt(0)>>>0,7),m=o(p),h="SIM-GPG1"+String.fromCharCode(g&255,g>>8&255);for(let b=0,w=g;b<m.length;b++)w=w*1103515245+12345>>>0,h+=String.fromCharCode(m.charCodeAt(b)^w>>16&255);let y=e.abs(t.o??s+".gpg");return e.vfs.write(y,h+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",y),0}let i=e.vfs.get(e.abs(s),{who:e.who});if(!i.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let l=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((p,f)=>p*31+f.charCodeAt(0)>>>0,7);if(i.data.charCodeAt(8)!==(l&255)||i.data.charCodeAt(9)!==(l>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let a="",d=i.data.slice(10,-1);for(let p=0,f=l;p<d.length;p++)f=f*1103515245+12345>>>0,a+=String.fromCharCode(d.charCodeAt(p)^f>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let u=!/[\x00-\x08\x0e-\x1f]/.test(a),c=u?decodeURIComponent(escape(a)):a;t.o?(e.vfs.write(e.abs(t.o),c,e.who,{bin:!u}),e.sh.note("wrote",e.abs(t.o))):e.out(c),e.sh.note("gpg","opened")};var me=(e,t,n,s="multi-user.target",o)=>`[Unit]
Description=${e}
${o?`Documentation=${o}
`:""}${t?t+`
`:""}
[Service]
${n}
${s?`
[Install]
WantedBy=${s}
`:""}`,yt=(e,t)=>`[Unit]
Description=${e}

[Timer]
${t}

[Install]
WantedBy=timers.target
`,Ls={"ssh.service":[me("OpenBSD Secure Shell server","After=network.target auditd.service",`EnvironmentFile=-/etc/default/ssh
ExecStartPre=/usr/sbin/sshd -t
ExecStart=/usr/sbin/sshd -D $SSHD_OPTS
ExecReload=/usr/sbin/sshd -t
ExecReload=/bin/kill -HUP $MAINPID
KillMode=process
Restart=on-failure
Type=notify`,"multi-user.target","man:sshd(8) man:sshd_config(5)"),802,{id:"sshd",name:"sshd",cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",check:e=>{let t=_e(e.vfs)._errors;return t.length?[...t,`/etc/ssh/sshd_config: terminating, ${t.length} bad configuration options`]:null},up:e=>{e.sshd=_e(e.vfs),e.listen("ssh.service",!0),e.log("sshd",`Server listening on 0.0.0.0 port ${e.sshd.port}.`,{pid:e.st("ssh.service").pid,unit:"ssh.service"})},ports:e=>[{port:+(e.sshd??_e(e.vfs)).port}]}],"nginx.service":[me("A high performance web server and a reverse proxy server","After=network-online.target nss-lookup.target",`Type=forking
PIDFile=/run/nginx.pid
ExecStartPre=/usr/sbin/nginx -t -q
ExecStart=/usr/sbin/nginx -g 'daemon on; master_process on;'
ExecReload=/usr/sbin/nginx -g 'daemon on; master_process on;' -s reload
TimeoutStopSec=5
KillMode=mixed`,"multi-user.target","man:nginx(8)"),934,{name:"nginx",cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",workers:2,wcmd:"nginx: worker process",ports:[{port:80}],check:e=>{let t=xn(e.vfs);return t.length?[...t,"nginx: configuration file /etc/nginx/nginx.conf test failed"]:e.net.listen.find(s=>s.port===80&&s.unit!=="nginx.service"&&s.name!=="nginx")?["nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)","nginx: [emerg] still could not bind()"]:null}}],"cron.service":[me("Regular background program processing daemon","After=remote-fs.target nss-user-lookup.target",`EnvironmentFile=-/etc/default/cron
ExecStart=/usr/sbin/cron -f -P $EXTRA_OPTS
IgnoreSIGPIPE=false
KillMode=process
Restart=on-failure`,"multi-user.target","man:cron(8)"),701,{name:"cron",cmd:"/usr/sbin/cron -f -P",hello:["(CRON) INFO (pidfile fd = 3)","(CRON) INFO (Skipping @reboot jobs -- not system startup)"]}],"rsyslog.service":[me("System Logging Service","",`Type=notify
ExecStart=/usr/sbin/rsyslogd -n -iNONE
StandardOutput=null
Restart=on-failure`,"multi-user.target","man:rsyslogd(8)"),718,{id:"rsyslogd",name:"rsyslogd",user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE"}],"harbour-sync.service":[me("Pulls shipping manifests from the depots","After=network-online.target",`ExecStart=/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf
Restart=always
RestartSec=5`),1184,{name:"harbour-sync",ports:[{port:8712,addr:"127.0.0.1"}]}],"systemd-journald.service":[me("Journal Service","",`ExecStart=/usr/lib/systemd/systemd-journald
Restart=always`,""),391],"systemd-networkd.service":[me("Network Configuration","","ExecStart=/usr/lib/systemd/systemd-networkd"),588],"systemd-resolved.service":[me("Network Name Resolution","","ExecStart=/usr/lib/systemd/systemd-resolved"),612,{ports:[{port:53,addr:"127.0.0.53",proto:"udp"}]}],"systemd-logind.service":[me("User Login Management","","ExecStart=/usr/lib/systemd/systemd-logind",""),733],"dbus.service":[me("D-Bus System Message Bus","","ExecStart=/usr/bin/dbus-daemon --system",""),706],"systemd-timesyncd.service":[me("Network Time Synchronization","",`ExecStart=/usr/lib/systemd/systemd-timesyncd
Restart=always`),655],"logrotate.service":[me("Rotate log files","",`Type=oneshot
ExecStart=/usr/sbin/logrotate /etc/logrotate.conf`,""),0],"logrotate.timer":[yt("Daily rotation of log files",`OnCalendar=daily
AccuracySec=1h
Persistent=true`),0,{last:"day"}],"man-db.service":[me("Daily man-db regeneration","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"man-db.timer":[yt("Daily man-db regeneration",`OnCalendar=daily
Persistent=true`),0,{last:"day"}],"fstrim.service":[me("Discard unused blocks","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"fstrim.timer":[yt("Discard unused filesystem blocks once a week",`OnCalendar=weekly
Persistent=true`),0,{last:"week"}],"apt-daily.service":[me("Daily apt download activities","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"apt-daily.timer":[yt("Daily apt download activities",`OnCalendar=*-*-* 6,18:00
Persistent=true`),0,{last:"morning"}],"multi-user.target":[`[Unit]
Description=Multi-User System
`,0],"timers.target":[`[Unit]
Description=Timer Units
`,0],"rescue.target":[`[Unit]
Description=Rescue Mode
`,0]},Is=/journald|logind|dbus/;function _s(){return[{name:"vda",size:"40G",kb:41943040,parts:[{name:"vda1",size:"39.9G",kb:40470732,used:31162464,fs:"ext4",label:"root",uuid:"3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44"},{name:"vda14",size:"4M",kb:4096},{name:"vda15",size:"106M",kb:106832,used:6186,fs:"vfat",uuid:"8C2A-41F0"}]},{name:"vdb",size:"100G",kb:104857600,parts:[{name:"vdb1",size:"100G",kb:102626232,used:18473720,fs:"ext4",label:"srv",uuid:"b71e4d0f-2c86-49a3-9d15-0f8e6a3b5c21"}]}]}function Xn(e,{admin:t=!1}={}){let n=e.vfs,s=e.now(),o=new $n(e,{boot:Date.UTC(2026,9,8,3,2,6)});n.sys=e.sys=o,o.admin=t,o.disks=_s(),o.mounts=[{dev:"vda1",at:"/"},{dev:"vda15",at:"/boot/efi"},{dev:"vdb1",at:"/srv"}];for(let u of["vda","vda1","vda14","vda15","vdb","vdb1"])t&&n.put("/dev/"+u,{data:"",mode:432,group:"disk"});if(t&&n.put("/boot/efi",{type:"d",mode:448}),!t)return o;let i=(u,c,p={})=>n.put(u,{data:c,mtime:s-40*864e5,...p});for(let u of["cron","rsyslogd","logrotate"])i("/usr/sbin/"+u,ye+u,{bin:!0,mode:493});for(let u of["systemd-journald","systemd-networkd","systemd-resolved","systemd-logind","systemd-timesyncd"])i("/usr/lib/systemd/"+u,ye,{bin:!0,mode:493});i("/opt/harbour-sync/agent.py",`#!/usr/bin/env python3
# Harbour sync agent. Reads its settings from /etc/harbour-sync/sync.conf
`,{mode:493}),i("/usr/sbin/nologin",ye+"nologin",{bin:!0,mode:493}),i("/usr/bin/zsh",ye+"zsh",{bin:!0,mode:493}),i("/etc/logrotate.conf",`# see "man logrotate" for details
weekly
rotate 4
create
include /etc/logrotate.d
`),i("/etc/rsyslog.d/50-default.conf",`# Default rules for rsyslog. First match on the left, file on the right.
auth,authpriv.*			/var/log/auth.log
*.*;auth,authpriv.none		-/var/log/syslog
kern.*				-/var/log/kern.log
`);for(let u of[".bashrc",".profile",".bash_logout"])i("/etc/skel/"+u,n.tryGet("/home/learner/"+u)?.data??"");n.put("/etc/sudoers.d",{type:"d",mode:488}),i("/etc/sudoers.d/README",`# Files in this folder are read by sudo. File names with a dot or a ~ are skipped.
# Edit them with: visudo -f /etc/sudoers.d/NAME
`,{mode:288}),n.get("/etc/sudoers").data+=`
@includedir /etc/sudoers.d
`,n.put("/var/spool/cron/crontabs",{type:"d",mode:984,group:"crontab"}),n.put("/var/mail",{type:"d",mode:1533,group:"mail"}),n.put("/var/log/journal",{type:"d",group:"systemd-journal",mode:1517}),i("/etc/default/ssh",`# Default settings for the ssh service
SSHD_OPTS=
`),i("/etc/ssh/ssh_host_ed25519_key.pub",`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa("hk"+e.host).replace(/=/g,"").slice(0,22)}aQ7 root@${e.host}
`),e.users._groups.crontab=105,e.users._groups.mail=8,e.users._groups.disk=6,e.users._groups["systemd-journal"]=999;for(let[u,c]of Object.entries(e.users))u!=="_groups"&&["www-data","syslog","nobody"].includes(u)&&(c.shell="/usr/sbin/nologin");e.users.martin.shell="/bin/zsh",e.procs.add({pid:655,user:"systemd+",cmd:"/usr/lib/systemd/systemd-timesyncd",name:"systemd-timesyn",stat:"Ssl"});for(let[u,[c,p,f={}]]of Object.entries(Ls)){i("/usr/lib/systemd/system/"+u,c,{mtime:Date.UTC(2026,3,8)});let g=864e5,m=Math.floor(s/g)*g;o.meta[u]={...f,last:{day:m,week:m-2*g,morning:m+6*36e5}[f.last]};let h=p||u.endsWith(".timer")||u.endsWith(".target")&&u!=="rescue.target",y=o.unit(u);if(o.state[u]={active:h?"active":"inactive",sub:h?u.endsWith(".timer")?"waiting":u.endsWith(".target")?"active":"running":"dead",pid:p||null,name:e.procs.get(p)?.name,since:h?o.boot+4e3+p%90*100:null,n:0,cmd:y.cfg.Service?.ExecStart?.at(-1)},p&&(e.procs.get(p).unit=u),p&&!Is.test(u)||u.endsWith(".timer"))for(let b of o.wants(y))n.put(`/etc/systemd/system/${b}.wants/${u}`,{type:"l",target:"/usr/lib/systemd/system/"+u,mtime:o.boot-9e8})}for(let u of e.procs.list)u.name==="nginx"&&(u.unit="nginx.service");let r={22:"ssh.service",80:"nginx.service",8712:"harbour-sync.service",53:"systemd-resolved.service"};for(let u of e.net.listen)u.unit=r[u.port];o.sshd=_e(n),o.sshd.port=String(o.sshd.port);let l=n.tryGet("/var/log/syslog")?.data??"",a=n.tryGet("/var/log/auth.log")?.data??"";o.seed(a),o.seed(l);let d=(u,c,p=6)=>o.log("kernel",c,{t:o.boot+u,pri:p,quiet:!0,fac:"kern"});d(-6e3,"Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC"),d(-5900,"Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro quiet"),d(-5e3,"Memory: 4001280K/4193784K available"),d(-4200,"virtio_blk virtio2: [vda] 83886080 512-byte logical blocks (42.9 GB/40.0 GiB)"),d(-4100,"virtio_blk virtio3: [vdb] 209715200 512-byte logical blocks (107 GB/100 GiB)"),d(-3e3,"EXT4-fs (vda1): mounted filesystem 3f0c8a52 ro with ordered data mode"),d(-900,"EXT4-fs (vdb1): mounted filesystem b71e4d0f r/w with ordered data mode"),d(-200,"virtio_net virtio0 eth0: renamed from ens3");for(let u of["systemd-journald","rsyslog","cron","ssh","nginx","harbour-sync"])o.log("systemd",`Started ${u}.service - ${o.desc(u+".service")}.`,{t:o.boot+4e3,pid:1,unit:u+".service",quiet:!0});return o.log("sshd","Server listening on 0.0.0.0 port 22.",{t:o.boot+4100,pid:802,quiet:!0}),o.sort(),o}var vt=e=>{let t=/^(\d+(?:\.\d+)?)\s*(s|m|h|d)$/.exec(String(e??"0s"));return t?t[1]*{s:1e3,m:6e4,h:36e5,d:864e5}[t[2]]:0},Ps=e=>{let t=/^([\d.]+)([KMG])$/.exec(e);return Math.round(t[1]*{K:1024,M:1048576,G:1073741824}[t[2]])},Zn=e=>e.replace(/\/[^/]*$/,"");function Jn(e,t){let n=e.sys,s=e.vfs,o={vfs:s,sh:{users:e.users,now:e.now}};for(let[r,l]of Object.entries(t.groups??{}))e.users._groups[r]=l,Ye(o,r);for(let[r,l]of Object.entries(t.users??{})){if(l===null){let d=e.users[r]?.groups??[];delete e.users[r],At(o,r),d.forEach(u=>Ye(o,u));continue}let a=e.users[r];a?Object.assign(a,l,{groups:[...new Set([a.group,...l.groups??a.groups.slice(1)])]}):(e.users._groups[r]??=l.uid,e.users[r]={gid:l.uid,group:r,home:"/home/"+r,shell:"/bin/bash",gecos:"",password:null,last:20380,...l,groups:[r,...l.groups??[]]},l.home!=="/nonexistent"&&!l.nohome&&s.put(e.users[r].home,{type:"d",owner:r,mode:488,mtime:e.now()-9e8})),Ye(o,r);for(let d of e.users[r].groups)Ye(o,d);At(o,r)}for(let r of t.files??[])r.size&&(s.get(r.path).fake=Ps(r.size));if(!n.admin)return;n.reload(),e.sys.rules=[],n.loadRules(),n.sshd=_e(s);for(let r of t.disks??[])n.disks.push({parts:[],...r}),s.put("/dev/"+r.name,{data:"",mode:432,group:"disk"});t.used&&(n.disks[0].parts[0].used=t.used),t.inodes&&(n.inodes=t.inodes);for(let[r,l]of Object.entries(t.crontabs??{}))s.put("/var/spool/cron/crontabs/"+r,{data:l,owner:r,group:"crontab",mode:384,mtime:e.now()-9e8});for(let r of t.journal??[])n.log(r.id,r.msg,{t:r.at?Date.parse(r.at+"Z"):e.now()-vt(r.ago),pri:r.pri??6,pid:r.pid,unit:r.unit&&Et(r.unit),boot:r.boot??0,quiet:!0});let i=[];for(let r of t.services??[]){let l=Et(r.unit);n.meta[l]={...n.meta[l]??{},...r};let a=n.unit(l);if(r.http&&Object.assign(e.net.http,Object.fromEntries(Object.entries(r.http).map(([u,c])=>[u,typeof c=="string"?{body:c,type:"text/plain"}:c]))),r.enabled)for(let u of n.wants(a))s.put(`/etc/systemd/system/${u}.wants/${l}`,{type:"l",target:n.file(l).path,mtime:e.now()-8e8});if(r.enabled===!1)for(let u of n.wants(a)){let c=`/etc/systemd/system/${u}.wants/${l}`;s.tryGet(c,{follow:!1})&&s.remove(c,null)}let d=n.val(a,"Service","ExecStart");if(r.state==="inactive"&&n.isActive(l)){let u=n.journal.length;n.stop(l),n.journal.length=u,n.st(l).since=e.now()-vt(r.since??"2h")}if(r.state==="active"&&!n.isActive(l)&&(l.endsWith(".timer")?n.set(l,"active","waiting"):n.run(l,a,d,r.id??d.split(/\s+/)[0].split("/").pop()),n.st(l).since=e.now()-vt(r.since??"3d"),n.log("systemd",`Started ${l} - ${n.desc(l)}.`,{t:n.st(l).since,pid:1,unit:l,quiet:!0})),r.state==="failed"){if(n.isActive(l)){let f=n.journal.length;n.stop(l),n.journal.length=f}let u=new Set(n.journal),c=s.tryGet("/var/log/syslog"),p=c?.data;i.push(n.start(l).then(()=>{let f=vt(r.since??"2h");c&&(c.data=p);for(let g of n.journal)u.has(g)||(g.t-=f);n.st(l).since-=f,n.st(l).n=0,n.sort()}))}}for(let r of t.copies??[]){let l=new Map;for(let a of r.to)for(let d of s.descend(r.from,null)){let u=d.path.slice(r.from.length);if((r.skip??[]).some(p=>u.startsWith(p)))continue;let c=a+u;if(d.node.t==="d"){s.put(c,{type:"d",owner:d.node.u,group:d.node.g,mode:d.node.mode,mtime:d.node.m});continue}if(l.has(u)){let p=l.get(u);p.links++,s.get(Zn(c)).c.set(c.split("/").pop(),p)}else l.set(u,s.put(c,{data:d.node.data,bin:d.node.bin,owner:d.node.u,group:d.node.g,mode:d.node.mode,mtime:d.node.m}))}}for(let r of t.removed??[]){let l=s.get(r);l.links>1&&l.links--,s.get(Zn(r)).c.delete(r.split("/").pop())}if(t.pkgs){n.pkgs={};for(let[r,l]of Object.entries(t.pkgs)){n.pkgs[r]={st:"ii",ver:"1.0",d:r,...l},n.pkgs[r].st!=="ii"&&(e.missing2=[...e.missing2??[],r]);for(let[a,d]of Object.entries(l.conf??{}))n.pkgs[r].st!=="un"&&!s.tryGet(a)&&s.put(a,{data:d});for(let a of l.files??[])n.pkgs[r].st==="ii"&&!s.tryGet(a)?s.put(a,{data:ye+r,bin:!0,mode:493}):n.pkgs[r].st!=="ii"&&s.tryGet(a)&&s.remove(a,null)}}if(t.net){e.net.up.push(...t.net.up??[]),Object.assign(n,structuredClone(t.net));for(let r of n.nics)r.up??=!0}t.lvm&&(n.lvm=structuredClone(t.lvm));for(let r of n.lvm?.lv??[])r.uuid??="5c3e1a72-0b4d-4f6e-9a18-"+(r.name+"cafe0123456").replace(/[^0-9a-f]/g,"0").slice(0,12).padEnd(12,"0"),s.put(`/dev/${r.vg}/${r.name}`,{data:"",mode:432,group:"disk"});for(let[r,l]of Object.entries(t.mounts??{})){s.exists(l)||s.put(l,{type:"d"});let a=s.get(l),d=a.c;if(!Xe(s,n,r,l))for(let[c,p]of d)a.c.set(c,p)}if(t.perf&&(n.perf=!0,Object.assign(n,t.perf)),t.auditlog&&Vn(s),t.emergency){n.emergency=!0;for(let r of Object.keys(n.state))if(n.isActive(r)&&r.endsWith(".service")&&!/journald|networkd|resolved|logind|dbus|timesyncd/.test(r)){let l=n.journal.length;n.stop(r),n.journal.length=l,Object.assign(n.st(r),{since:null,exit:null,lastPid:null,cmd:void 0})}}for(let r of t.holds??[]){let l=s.tryGet(r.path);n.open.push({unit:r.unit,pid:r.pid,path:r.path,node:l})}n.sort(),e.ready=Promise.all(i)}var ve=Date.UTC(2026,10,18,9,14,6);function tt(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var pe=(e,t)=>t[Math.floor(e()*t.length)],es=(e,t)=>{let n=e()*t.reduce((s,o)=>s+o[1],0);for(let[s,o]of t)if((n-=o)<=0)return s;return t[0][0]},He=e=>Q("%b %e %H:%M:%S",e);function Ds(e,{compromised:t=!1}={}){let n=tt(77),s=[],o=ve-3*864e5-5e6,i=38110,r=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],l=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let a=0;a<412&&(o+=6e4*(.4+n()*20)*(n()<.7?.25:2.2),!(o>ve-9e5));a++){i+=1+Math.floor(n()*5);let d=(c,p)=>s.push(`${He(o)} ${e} ${c} ${p}`),u=n();if(u<.66){let c=es(n,r),p=pe(n,l),f=32768+Math.floor(n()*28e3),g=["root","deploy"].includes(p);g||d(`sshd[${i}]:`,`Invalid user ${p} from ${c} port ${f}`),d(`sshd[${i}]:`,`Failed password for ${g?"":"invalid user "}${p} from ${c} port ${f} ssh2`),n()<.4&&d(`sshd[${i}]:`,`Connection closed by ${g?"authenticating":"invalid"} user ${p} ${c} port ${f} [preauth]`)}else if(u<.84)d(`CRON[${i}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),d(`CRON[${i}]:`,"pam_unix(cron:session): session closed for user root");else if(u<.93){let c=pe(n,["ops","ops","paige","martin"]),p={ops:"10.20.4.8",paige:"10.20.4.52",martin:"10.20.4.66"}[c];d(`sshd[${i}]:`,`Accepted publickey for ${c} from ${p} port ${4e4+Math.floor(n()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),d(`sshd[${i}]:`,`pam_unix(sshd:session): session opened for user ${c}(uid=${{ops:1001,paige:1002,martin:1003}[c]}) by ${c}(uid=0)`)}else d("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${pe(n,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let a=Date.UTC(2026,10,18,2,0,0),d=s.filter(f=>Date.parse(f.slice(0,15)+" 2026 UTC")>=a),u=s.slice(0,s.length-d.length),c=[],p=a;for(let f=0;f<38;f++)p+=2e3+Math.floor(n()*4e3),c.push(`${He(p)} ${e} sshd[${40100+f}]: Failed password for deploy from 198.51.100.201 port ${50100+f*7} ssh2`);return p+=3e3,c.push(`${He(p)} ${e} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${He(p)} ${e} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${He(p+156e4)} ${e} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...u,...c,...d].join(`
`)+`
`}return s.join(`
`)+`
`}function Qn(e,t=1,n=340,s=5){let o=tt(s),i=[],r=ve-t*864e5,l=(t*864e5-6e5)/n,a=[["systemd[1]:",()=>`Started ${pe(o,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${pe(o,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>pe(o,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>pe(o,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>pe(o,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let d=0;d<n;d++){r+=l*(.3+o()*1.4);let u=es(o,a.map(c=>[c,c[2]]));i.push(`${He(Math.min(r,ve-4e3))} ${e} ${u[0].replace("41000",41e3+d)} ${u[1]()}`)}return i.join(`
`)+`
`}function js({compromised:e=!1,n:t=640}={}){let n=tt(21),s=[],o=ve-864e5,i=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],r=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],l=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],a=(d,u,c,p,f)=>s.push([o,`${d} - - [${Q("%d/%b/%Y:%H:%M:%S %z",o)}] "${u} HTTP/1.1" ${c} ${p} "-" "${f}"`]);for(let d=0;d<t&&(o+=864e5/t*(.2+n()*1.6),!(o>ve-6e4));d++)if(n()<.12)a(pe(n,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+pe(n,r),404,162,pe(n,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let u=pe(n,i),c=n()<.025;a("10.20."+pe(n,[4,4,6,9])+"."+(20+Math.floor(n()*60)),(u[0]==="/login"&&n()<.5?"POST ":"GET ")+u[0],c?500:u[1],c?580:u[2],pe(n,l))}if(e){let d=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[u,c,p,f,g,m]of d)o=Date.UTC(2026,10,18,u,c,p),a("198.51.100.201",f,g,m,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");s.sort((u,c)=>u[0]-c[0])}return s.map(d=>d[1]).join(`
`)+`
`}var Bo=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+Fe(900,3)+"\0\0\0\0IEND®B`",Ho=(e=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+Fe(e,t)+"ÿÙ",Wo=(e="Harbourline Logistics")=>`%PDF-1.7
%âãÏÓ
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
4 0 obj
<< /Title (${e}) /Producer (DocWriter 11) >>
endobj
`+Fe(700,9)+`
startxref
1184
%%EOF
`,Fe=(e,t)=>{let n=tt(t),s="";for(let o=0;o<e;o++)s+=String.fromCharCode(Math.floor(n()*256));return s};function Us(){let e=(t,n,s,o=[],i=null,r="")=>({uid:t,gid:t,group:n,groups:[n,...o],home:s,password:i,gecos:r});return{root:e(0,"root","/root",[],null,"root"),learner:e(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:e(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),paige:e(1002,"paige","/home/paige",["analysts"],null,"Paige Riley"),martin:e(1003,"martin","/home/martin",["analysts"],null,"Martin Olson"),deploy:e(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":e(33,"www-data","/var/www",[],null,"www-data"),syslog:e(104,"syslog","/nonexistent",["adm"],null,""),nobody:e(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,paige:1002,martin:1003,deploy:1004,syslog:104,nogroup:65534}}}var Qt=`# ~/.bashrc: executed by bash for non-login shells.

# If not running interactively, don't do anything
case $- in
    *i*) ;;
      *) return;;
esac

HISTSIZE=1000
HISTFILESIZE=2000

# colours
alias ls='ls --color=auto'
alias grep='grep --color=auto'

# some more ls aliases
alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'
`;function Fs({host:e="files01",ip:t="10.20.4.17",missing:n=[],compromised:s=!1,admin:o=!1,clock:i,remotes:r}={}){let l=performance.now(),a=i??{t:0,t0:l},d=()=>ve+(performance.now()-a.t0)+a.t,u=new xt({now:d}),c=Us(),p=(A,$=10,O=12)=>Math.min(ve-54e4,ve-A*864e5+($-9)*36e5+(O-14)*6e4),f=(A,$,O={})=>u.put(A,{data:$,mtime:O.mtime??p(O.d??40),...O}),g=(A,$={})=>u.put(A,{type:"d",mtime:p($.d??60),...$});for(let A of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])g(A);g("/tmp",{mode:1023,d:0}),g("/var/tmp",{mode:1023}),g("/root",{mode:448}),u.put("/bin",{type:"l",target:"usr/bin",mtime:p(60)}),u.put("/sbin",{type:"l",target:"usr/sbin",mtime:p(60)}),u.put("/lib",{type:"l",target:"usr/lib",mtime:p(60)}),Ft(u,n,St),f("/usr/bin/bash",ye+"bash",{bin:!0,mode:493}),u.put("/usr/bin/sh",{type:"l",target:"dash",mtime:p(60)}),f("/usr/bin/dash",ye+"dash",{bin:!0,mode:493}),f("/usr/bin/python3",ye+"python3",{bin:!0,mode:493}),f("/usr/sbin/sshd",ye,{bin:!0,mode:493}),f("/usr/sbin/nginx",ye,{bin:!0,mode:493}),f("/dev/null","",{mode:438}),f("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),f("/proc/cpuinfo",[0,1,2,3].map(A=>`processor	: ${A}
model name	: Virtual CPU @ 2.60GHz
cpu MHz		: 2593.906
cache size	: 32768 KB
cpu cores	: 2

`).join("")),f("/proc/meminfo",`MemTotal:        4001280 kB
MemFree:         1914260 kB
MemAvailable:    2817860 kB
Buffers:          118204 kB
Cached:          1021112 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
`),f("/proc/uptime",`3564720.11 13892110.42
`);let m=["root","daemon","bin","sys","www-data","nobody","syslog","sshd","ops","learner","paige","martin","deploy"];f("/etc/passwd",`root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
syslog:x:104:104::/nonexistent:/usr/sbin/nologin
sshd:x:110:65534::/run/sshd:/usr/sbin/nologin
learner:x:1000:1000:Learner,,,:/home/learner:/bin/bash
ops:x:1001:1001:Operations,,,:/home/ops:/bin/bash
paige:x:1002:1002:Paige Riley,,,:/home/paige:/bin/bash
martin:x:1003:1003:Martin Olson,,,:/home/martin:/bin/zsh
deploy:x:1004:1004:Deployment:/home/deploy:/bin/bash
`),f("/etc/group",`root:x:0:
adm:x:4:syslog,learner,ops
sudo:x:27:learner,ops
www-data:x:33:deploy
shadow:x:42:
learner:x:1000:
ops:x:1001:
paige:x:1002:
martin:x:1003:
deploy:x:1004:
analysts:x:1500:learner,paige,martin
`),f("/etc/shadow",m.map(A=>`${A}:${["root","learner","ops","paige","martin","deploy"].includes(A)?"$y$j9T$simulatedhash$"+btoa(A+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
`)+`
`,{mode:416,group:"shadow"}),f("/etc/sudoers",`Defaults	env_reset
Defaults	mail_badpass
root	ALL=(ALL:ALL) ALL
%sudo	ALL=(ALL:ALL) ALL
`,{mode:288}),f("/etc/hostname",e+`
`),f("/etc/hosts",`127.0.0.1 localhost
127.0.1.1 ${e}.harbourline.lab ${e}
10.20.4.17 files01.harbourline.lab files01
10.20.4.20 web01.harbourline.lab web01
10.20.4.60 backup01.harbourline.lab backup01
`),f("/etc/os-release",`PRETTY_NAME="Ubuntu 24.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.1 LTS (Noble Numbat)"
ID=ubuntu
ID_LIKE=debian
`),f("/etc/resolv.conf",`nameserver 127.0.0.53
search harbourline.lab
`),f("/etc/fstab",`# <file system> <mount point> <type> <options> <dump> <pass>
/dev/vda1  /          ext4  defaults  0 1
/dev/vda15 /boot/efi  vfat  umask=0077 0 1
/dev/vdb1  /srv       ext4  defaults  0 2
`),f("/etc/timezone",`Etc/UTC
`),f("/etc/shells",`/bin/sh
/bin/bash
/usr/bin/bash
/bin/zsh
`),f("/etc/motd",`
  Harbourline Logistics. Authorised users only. Activity is logged.

`),f("/etc/crontab",`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
25 6  * * *  root  run-parts --report /etc/cron.daily
*/10 * * * * root  /opt/harbour-sync/bin/sync.sh
`),f("/etc/profile",`# system-wide .profile
PATH="/usr/local/bin:/usr/bin:/bin"
export PATH
`),f("/etc/bash.bashrc",`# system-wide .bashrc
`),f("/etc/ssh/sshd_config",`# This is the sshd server system-wide configuration file.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
#AddressFamily any
#ListenAddress 0.0.0.0

# Authentication:
LoginGraceTime 2m
PermitRootLogin no
#StrictModes yes
MaxAuthTries 6

PubkeyAuthentication yes
PasswordAuthentication yes
PermitEmptyPasswords no

X11Forwarding yes
PrintMotd no
Subsystem sftp /usr/lib/openssh/sftp-server
`),f("/etc/nginx/nginx.conf",`user www-data;
worker_processes auto;
pid /run/nginx.pid;

events {
    worker_connections 768;
}

http {
    include /etc/nginx/mime.types;
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;
    include /etc/nginx/sites-enabled/*;
}
`),f("/etc/nginx/sites-available/intranet",`server {
    listen 80;
    server_name intranet.harbourline.lab;
    root /srv/www/intranet;
    index index.html;
}
`),u.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:p(33)}),f("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),f("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let A of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])g("/etc/"+A);u.get("/etc/ssl/private").mode=456,f("/var/log/auth.log",Ds(e,{compromised:s}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:ve-9e5}),f("/var/log/syslog",Qn(e),{owner:"syslog",group:"adm",mode:416,mtime:ve-4e3}),f("/var/log/syslog.1",Qn(e,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),f("/var/log/nginx/access.log",js({compromised:s}),{owner:"www-data",group:"adm",mode:416,mtime:ve-6e4}),f("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
2026/11/18 07:41:55 [error] 936#936: *9034 upstream timed out (110: Connection timed out) while reading response header from upstream, client: 10.20.6.44
`,{owner:"www-data",group:"adm",mode:416,d:0}),f("/var/log/dpkg.log",`2026-11-02 06:12:41 upgrade curl:amd64 8.5.0-2.3 8.5.0-2.4
2026-11-02 06:12:42 status installed curl:amd64 8.5.0-2.4
`,{d:16}),f("/var/log/wtmp",Fe(384,8),{bin:!0,d:0,group:"adm",mode:436}),f("/var/log/btmp",Fe(768,12),{bin:!0,d:0,mode:432,group:"adm"}),f("/opt/harbour-sync/README.md",`# harbour-sync

Pulls shipping manifests from the depots every ten minutes.

Owner: ops@harbourline.lab
Config: /etc/harbour-sync/sync.conf
`,{d:120}),f("/opt/harbour-sync/bin/sync.sh",`#!/bin/bash
# Pull manifests from every depot listed in the config.
source /etc/harbour-sync/sync.conf
for depot in north south east; do
    echo "syncing $depot"
done
`,{mode:493,d:44}),f("/opt/harbour-sync/VERSION",`2.8.1
`,{d:44}),f("/etc/harbour-sync/sync.conf",`# harbour-sync configuration
DEPOTS="north south east"
INTERVAL=600
LOG_LEVEL=info
API_URL=http://api.harbourline.lab/v2
API_USER=svc-sync
API_PASSWORD=Cr4ne-Lantern-19
`,{d:44}),f("/srv/www/intranet/index.html",`<!doctype html>
<html>
<head><title>Harbourline intranet</title></head>
<body>
<h1>Good morning, Harbourline</h1>
<p>Next sailing: 14:20, berth 4.</p>
</body>
</html>
`,{owner:"deploy",group:"www-data",d:12}),f("/srv/www/intranet/static/app.css",`body { font-family: sans-serif; margin: 2rem; }
`,{owner:"deploy",group:"www-data",d:30}),f("/srv/www/intranet/static/logo.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 8h10L8 10H2z"/></svg>
`,{owner:"deploy",group:"www-data",d:90}),g("/srv/share",{group:"analysts",mode:1533}),f("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"paige",group:"analysts",d:21}),f("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let A=tt(9),$="";for(let O=0;O<60;O++)$+=`${8800+O},${pe(A,["north","south","east","north"])},HLXU${1e5+Math.floor(A()*899999)},${900+Math.floor(A()*21e3)},${pe(A,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(O/4)).padStart(2,"0")}
`;return $})(),{owner:"paige",group:"analysts",mode:436,d:3}),f("/var/backups/passwd.bak",u.get("/etc/passwd").data,{mode:384,d:1}),f("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let h={owner:"learner"};g("/home/learner",{...h,mode:488,d:0}),f("/home/learner/.bashrc",Qt,{...h,d:40}),f("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
if [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi
`,{...h,d:40}),f("/home/learner/.bash_logout",`# ~/.bash_logout
`,{...h,d:40}),f("/home/learner/welcome.txt",`Welcome to ${e}, a server at Harbourline Logistics.

This is your account for the Linux 101 labs. Nothing here is real,
so you cannot break anything that matters. Try things.

Your password for sudo is: shellschool

Lost? Type "man" and a command name, or open the Command Guide.
`,{...h,d:2}),f("/home/learner/notes.txt",`things to remember
------------------
- tab completes names
- up arrow brings back the last command
- ctrl+c stops whatever is running
- q leaves the manual
`,{...h,d:2});for(let A of["Documents","Downloads","Pictures"])g("/home/learner/"+A,{...h,d:3});f("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...h,d:5}),f("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...h,d:5}),f("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...h,d:1});for(let[A,$]of[["ops",488],["paige",493],["martin",448],["deploy",488]])g("/home/"+A,{owner:A,mode:$,d:6}),f(`/home/${A}/.bashrc`,Qt,{owner:A});f("/home/paige/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"paige",d:2}),f("/home/paige/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"paige",mode:384,d:1}),f("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),f("/root/.bashrc",Qt),f("/root/README",`You are root. Read twice, type once.
`,{d:100});let y=new ut([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),b={"http://intranet.harbourline.lab/":{body:u.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://coffee.harbourline.lab/":{status:418,type:"text/plain",body:`I'm a teapot, short and stout.
Try the kitchen on floor 2.
`},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},w={ip:t,domain:"harbourline.lab",http:b,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","coffee.harbourline.lab":"10.20.4.25",coffee:"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(e!=="backup01"){let A=new xt({now:d});for(let $ of["/usr","/etc","/home","/tmp","/var","/backups"])A.put($,{type:"d",mtime:p(90)});Ft(A,[],St),A.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:p(3)}),A.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:p(3)}),A.put("/etc/hostname",{data:`backup01
`}),A.put("/etc/passwd",{data:u.get("/etc/passwd").data});for(let $=1;$<=5;$++)A.put(`/backups/files01-2026-11-${12+$}.tar.gz`,{data:"\b\0"+Fe(2e3+$*77,40+$),bin:!0,mtime:p(6-$,3,0)});A.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:p(1,3,5)}),w.remote={"backup01.harbourline.lab":{host:"backup01",vfs:A,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:A,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}let E={vfs:u,users:c,procs:y,net:w,now:d,host:e,skip:A=>{a.t+=A}};Xn(E,{admin:o});let x=A=>"SHA256:"+btoa(A+"harbourline-host-key-0123456789").replace(/[=+/]/g,"x").slice(0,43);w.self={host:e,vfs:u,users:c,procs:y,net:w,sys:E.sys,fingerprint:x(e)};for(let[A,$]of Object.entries(r??{})){let O=zs({...$,world:{admin:!0,...$.world,host:A,ip:$.ip,clock:a}}),_={host:A,vfs:O.vfs,users:O.users,procs:O.procs,net:O.net,sys:O.sys,via:$.via,fingerprint:x(A),hostkey:$.hostkey,ready:O.ready};O.net.self=_,w.remote[A]=_,w.remote[A+".harbourline.lab"]=_,w.dns[A]=w.dns[A+".harbourline.lab"]=$.ip,w.up.push($.ip)}return E}function zs(e){let t=Fs({...e.world??{},remotes:e.remotes}),n=e.user??"learner";for(let[s,o]of Object.entries(e.users??{}))o&&!t.users[s]&&(t.users[s]={...o,groups:[s],group:s,home:o.home??"/home/"+s});for(let s of e.files??[])s.link?t.vfs.put(s.path,{type:"l",target:s.link,owner:s.owner??n}):t.vfs.put(s.path,{type:s.dir?"d":"f",bin:s.binary||void 0,data:s.b64?atob(s.b64):s.binary?s.content.replace(/%NOISE(\d*)%/g,(o,i)=>Fe(300,+i||1)):s.content??"",owner:s.owner??n,group:s.group,mode:s.mode?parseInt(s.mode,8):void 0,mtime:t.now()-(s.age??1)*864e5});for(let s of e.procs??[])t.procs.add(s);e.conns&&(t.net.conns=e.conns);for(let s of Object.keys(e.users??{}))if(e.users[s]&&!e.users[s].keep){let o=t.users[s];o&&o.uid===e.users[s].uid&&!t.users._groups[s]&&delete t.users[s]}return Jn(t,e),t.missing=t.missing2,t}var Gs=e=>new TextEncoder().encode(e).length;function We(e,{ext:t=!1,fixed:n=!1,i:s=!1,flags:o=""}={}){if(n)e=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");else{let i="",r=0;for(;r<e.length;){let l=e[r];if(l==="["){let a=r+1;for(e[a]==="^"&&a++,e[a]==="]"&&a++;a<e.length&&e[a]!=="]";)e[a]==="["&&e[a+1]===":"&&(a=e.indexOf(":]",a)+1),a++;if(a>=e.length)throw new H("grep: Unmatched [, [^, [:, [., or [=",2);i+="["+cn(e.slice(r+1,a)).replace(/\\(?![sdw\][-])/g,"\\\\").replace(/^(\^?)\]/,"$1\\]")+"]",r=a+1;continue}if(l==="\\"){let a=e[r+1]??"";r+=2,!t&&"(){}|+?".includes(a)&&a?i+=a:a==="<"||a===">"?i+="\\b":i+="\\"+a;continue}!t&&"(){}|+?".includes(l)?i+="\\"+l:!t&&l==="*"&&(i===""||i==="^")?i+="\\*":i+=l,r++}e=i}try{return new RegExp(e,o+(s?"i":""))}catch{throw new H("Invalid regular expression",2)}}k.cat=e=>{let[t,n]=G(e,"nbsAETv",{number:"n","number-nonblank":"b","squeeze-blank":"s","show-all":"A"}),s=e.input(n);t.A&&(t.E=t.T=!0);let o=0,i=!1;for(let{text:r}of s){if(!(t.n||t.b||t.s||t.E||t.T)){e.out(r);continue}for(let l of ae(r))t.s&&l===""&&i||(i=l==="",t.T&&(l=l.replace(/\t/g,"^I").replace(/\r/g,"^M")),e.out(((t.b?l!=="":t.n)?String(++o).padStart(6)+"	":"")+l+(t.E?"$":"")+`
`))}return s.bad};k.tac=e=>{let t=e.input(e.args);for(let{text:n}of t)e.out(ae(n).reverse().map(s=>s+`
`).join(""));return t.bad};k.rev=e=>{let t=e.input(e.args);for(let{text:n}of t)e.out(ae(n).map(s=>[...s].reverse().join("")+`
`).join(""));return t.bad};var ss=e=>async t=>{let n=t.args.map((d,u)=>/^-\d+$/.test(d)&&!/^-[nc]$/.test(t.args[u-1]??"")?"-n"+d.slice(1):d),[s,o]=G({...t,args:n},"n:c:qvfF",{"lines:":"n","bytes:":"c",follow:"f"}),i=String(s.n??"10"),r=parseInt(i.replace("+",""),10);if(Number.isNaN(r))throw new H(`${t.name}: invalid number of lines: '${s.n}'`);let l=t.input(o),a=!0;for(let{name:d,text:u,path:c}of l){if((l.length>1||s.v)&&!s.q&&t.out(`${a?"":`
`}==> ${d==="-"?"standard input":d} <==
`),a=!1,s.c){let g=+s.c;t.out(e?u.slice(-g):u.slice(0,g));continue}let p=ae(u),f=e?i[0]==="+"?p.slice(r-1):r?p.slice(-r):[]:(r<0,p.slice(0,r));if(t.out(f.map(g=>g+`
`).join("")),e&&(s.f||s.F)&&c){let g=u.length;for(;;){await t.wait(400);let m=t.vfs.read(c,t.who);m.length>g&&t.out(m.slice(g)),g=m.length}}}return l.bad};k.head=ss(!1);k.tail=ss(!0);k.less=async e=>{let[,t]=G(e,"NSRiFX");if(!t.length&&e.stdin==null)return e.err(`Missing filename ("less --help" for help)
`),1;let n=e.input(t);if(!n.length)return 1;let s=n.map(o=>o.text).join("");return e.tty&&e.term?await e.term.pager(s,{title:t[0]??"(standard input)",numbers:e.args.includes("-N")}):e.out(s),n.bad};k.more=k.less;k.wc=e=>{let[t,n]=G(e,"lwcmL",{lines:"l",words:"w",bytes:"c",chars:"m"}),s=!(t.l||t.w||t.c||t.m||t.L),o=e.input(n),i=o.map(({name:d,text:u})=>({name:d,l:(u.match(/\n/g)||[]).length,w:(u.match(/\S+/g)||[]).length,c:Gs(u),m:[...u].length,L:Math.max(0,...ae(u).map(c=>c.length))}));i.length>1&&i.push(i.reduce((d,u)=>({name:"total",l:d.l+u.l,w:d.w+u.w,c:d.c+u.c,m:d.m+u.m,L:Math.max(d.L,u.L)})));let r=["l","w","m","c","L"].filter(d=>t[d]||s&&d!=="m"&&d!=="L"),l=r.length===1&&i.length===1,a=n.length||l?Math.max(1,...i.flatMap(d=>r.map(u=>String(d[u]).length))):7;return e.out(i.map(d=>r.map(u=>String(d[u]).padStart(l?0:a)).join(" ")+(d.name==="-"?"":" "+d.name)+`
`).join("")),o.bad};k.nl=e=>{let[t,n]=G(e,"b:w:"),s=e.input(n),o=0;for(let{text:i}of s)e.out(ae(i).map(r=>(r||t.b==="a"?String(++o).padStart(+(t.w??6))+"	"+r:" ".repeat(+(t.w??6)+1)+r)+`
`).join(""));return s.bad};k.fold=e=>{let[t,n]=G(e,"w:s"),s=+(t.w??80),o=e.input(n);for(let{text:i}of o)for(let r of ae(i)){for(;r.length>s;){let l=s;if(t.s){let a=r.lastIndexOf(" ",s-1);a>0&&(l=a+1)}e.out(r.slice(0,l)+`
`),r=r.slice(l)}e.out(r+`
`)}return o.bad};k.grep=e=>{let n=e.args.map(y=>/^-\d+$/.test(y)?"-C"+y.slice(1):y),[s,o]=G({...e,args:n},"ivnclLrRwxqohHsEFGPaA:B:C:m:e:f:I",{"ignore-case":"i","invert-match":"v","line-number":"n",count:"c","files-with-matches":"l",recursive:"r","word-regexp":"w","only-matching":"o",quiet:"q",color:"color","color:":"color","include:":"inc","exclude:":"exc","exclude-dir:":"exd","extended-regexp":"E","fixed-strings":"F","max-count:":"m","no-filename":"h","context:":"C","after-context:":"A","before-context:":"B"},{code:2}),i=s.e!==void 0?[s.e]:s.f?ae(e.vfs.read(e.abs(s.f),e.who)):null;if(!i){if(!o.length)throw new H(`Usage: grep [OPTION]... PATTERNS [FILE]...
Try 'grep --help' for more information.`,2);i=o.shift().split(`
`)}let r=s.E||s.P||e.name==="egrep",l=i.map(y=>{let b=We(y,{ext:r,fixed:s.F||e.name==="fgrep",i:s.i,flags:"g"});return s.w&&(b=new RegExp(`(?<!\\w)(?:${b.source})(?!\\w)`,b.flags)),s.x&&(b=new RegExp(`^(?:${b.source})$`,b.flags)),b}),a=s.r||s.R,d=e.tty&&s.color!=="never"||s.color==="always",u=1,c=0,p=[];if(e.sh.note("grep",i.join("|")),a)for(let y of o.length?o:["."]){let b=e.abs(y);if(!e.vfs.exists(b)){e.err(`grep: ${y}: No such file or directory
`),c=2;continue}let w=E=>y==="."&&!o.length?E.slice(b.length+1):y.replace(/\/$/,"")+E.slice(b.length);for(let E of e.vfs.descend(b,e.who,0,x=>{s.s||e.err(`grep: ${w(x)}: Permission denied
`),c=2})){if(E.node.t!=="f")continue;let x=te(E.path);if(!(s.inc&&!Re(s.inc).test(x))&&!(s.exc&&Re(s.exc).test(x))&&!(s.exd&&E.path.slice(b.length).split("/").some(A=>Re(s.exd).test(A))))try{p.push({name:w(E.path),text:e.vfs.read(E.path,e.who),bin:E.node.bin,path:E.path})}catch(A){s.s||e.err(`grep: ${w(E.path)}: ${A.message}
`),c=2}}}else{for(let b of o)e.vfs.tryGet(e.abs(b),{who:e.who})?.t==="d"&&(e.err(`grep: ${b}: Is a directory
`),c=2);let y=e.input(o.filter(b=>e.vfs.tryGet(e.abs(b),{who:e.who})?.t!=="d").length||!o.length?o.filter(b=>e.vfs.tryGet(e.abs(b),{who:e.who})?.t!=="d"):["/dev/null_"]);y.bad&&(c=2),p.push(...o.length&&!y.length?[]:y)}let f=!s.h&&(s.H||a||o.length>1),g=+(s.A??s.C??0),m=+(s.B??s.C??0),h=!1;for(let{name:y,text:b,bin:w}of p){let E=ae(b),x=[];for(let T=0;T<E.length&&!(l.some(v=>(v.lastIndex=0,v.test(E[T])))!==!!s.v&&(x.push(T),s.m&&x.length>=+s.m));T++);if(x.length&&(u=0),s.q)continue;let A=y==="-"?"(standard input)":y,$=(T,z)=>(f?d?J.mag+A+J.r+J.cyn+z+J.r:A+z:"")+(s.n?d?J.grn+(T+1)+J.r+J.cyn+z+J.r:T+1+z:"");if(s.l){x.length&&e.out(A+`
`);continue}if(s.L){x.length||e.out(A+`
`);continue}if(s.c){e.out((f?A+":":"")+x.length+`
`);continue}if(w&&x.length&&!s.a){e.out(`grep: ${A}: binary file matches
`);continue}if(s.o){for(let T of x)for(let z of l)for(let v of E[T].matchAll(new RegExp(z.source,z.flags)))v[0]&&e.out($(T,":")+(d?J.red+v[0]+J.r:v[0])+`
`);continue}let O=new Set(x),_=-1,j=T=>{if(!d||s.v)return T;for(let z of l)T=T.replace(z,v=>v&&J.red+v+J.r);return T};if(!g&&!m)e.out(x.map(T=>$(T,":")+j(E[T])+`
`).join(""));else for(let T of x)for(let z=Math.max(0,T-m);z<=Math.min(E.length-1,T+g);z++)z<=_||((_>=0&&z>_+1||_<0&&h)&&e.out((d?J.cyn:"")+"--"+(d?J.r:"")+`
`),e.out(O.has(z)?$(z,":")+j(E[z])+`
`:$(z,"-")+E[z]+`
`),_=z,h=!0)}return u===0?0:c||u};k.egrep=k.grep;k.fgrep=k.grep;var en=e=>{let t=/^\s*(-?\d*\.?\d+)/.exec(e);return t?+t[1]:0},ts=e=>{let t=/^\s*(-?\d*\.?\d+)([KMGTP]?)/i.exec(e);return t?+t[1]*1024**("KMGTP".indexOf((t[2]||"").toUpperCase())+1||0):0};k.sort=e=>{let[t,n]=G(e,"nrufhVbk:t:o:cM",{"numeric-sort":"n",reverse:"r",unique:"u","ignore-case":"f","human-numeric-sort":"h","key:":"k","field-separator:":"t","output:":"o","version-sort":"V"},{code:2}),s=e.input(n),o=s.flatMap(h=>ae(h.text)),i=t.k&&/^(\d+)(?:\.\d+)?([a-zA-Z]*)(?:,(\d+)([a-zA-Z]*))?$/.exec(t.k);if(t.k&&!i)throw new H(`sort: invalid number at field start: invalid count at start of '${t.k}'`,2);let r=i?i[2]+(i[4]??""):"",l=t.n||/n/.test(r),a=t.h||/h/.test(r),d=t.r||/r/.test(r),u=h=>i?(t.t?h.split(t.t==="\\t"?"	":t.t):h.trim().split(/\s+/)).slice(+i[1]-1,i[3]?+i[3]:void 0).join(t.t??" "):h,c=h=>h.toLowerCase().replace(/[^a-z0-9]/gi,""),p=(h,y)=>{let b=c(h),w=c(y);return b<w?-1:b>w||h<y?1:h>y?-1:0},f=h=>h.split(/(\d+)/).map(y=>/^\d+$/.test(y)?y.padStart(12,"0"):y).join(""),g=(h,y)=>{let b=u(h),w=u(y);return l?en(b)-en(w):a?ts(b)-ts(w):t.V?f(b)<f(w)?-1:f(b)>f(w)?1:0:t.f?p(b.toLowerCase(),w.toLowerCase()):p(b,w)};if(t.c){for(let h=1;h<o.length;h++)if(g(o[h-1],o[h])>0)return e.err(`sort: ${n[0]??"-"}:${h+1}: disorder: ${o[h]}
`),1;return 0}o.sort((h,y)=>(d?-1:1)*(g(h,y)||0)||(i||l||a?(d?-1:1)*p(h,y):0)),t.u&&(o=o.filter((h,y)=>!y||g(o[y-1],h)!==0));let m=o.map(h=>h+`
`).join("");return t.o?e.vfs.write(e.abs(t.o),m,e.who):e.out(m),s.bad?2:0};k.uniq=e=>{let[t,n]=G(e,"cduif:",{count:"c",repeated:"d",unique:"u","ignore-case":"i"}),s=e.input(n.slice(0,1)),o=[],i=r=>(t.f&&(r=r.trim().split(/\s+/).slice(+t.f).join(" ")),t.i?r.toLowerCase():r);for(let r of ae(s[0]?.text??""))o.length&&i(o.at(-1)[0])===i(r)?o.at(-1)[1]++:o.push([r,1]);return e.out(o.filter(([,r])=>(!t.d||r>1)&&(!t.u||r===1)).map(([r,l])=>(t.c?String(l).padStart(7)+" ":"")+r+`
`).join("")),s.bad};var qs=(e,t)=>{let n=t.split(",").map(s=>{let o=/^(\d*)(-?)(\d*)$/.exec(s);if(!o||!o[1]&&!o[3])throw new H(`cut: invalid field range
Try 'cut --help' for more information.`);return o[2]?[+(o[1]||1),+(o[3]||1/0)]:[+o[1],+o[1]]});if(n.some(([s])=>s===0))throw new H(`cut: fields are numbered from 1
Try 'cut --help' for more information.`);return s=>n.some(([o,i])=>s>=o&&s<=i)};k.cut=e=>{let[t,n]=G(e,"d:f:c:b:s",{"delimiter:":"d","fields:":"f","characters:":"c","output-delimiter:":"od",complement:"comp","only-delimited":"s"}),s=t.f??t.c??t.b;if(!s)throw new H(`cut: you must specify a list of bytes, characters, or fields
Try 'cut --help' for more information.`);if(t.d&&t.d.length>1)throw new H(`cut: the delimiter must be a single character
Try 'cut --help' for more information.`);let o=qs(e,s),i=t.comp?a=>!o(a):o,r=t.d??"	",l=e.input(n);for(let{text:a}of l)e.out(ae(a).filter(d=>!(t.f&&t.s&&!d.includes(r))).map(d=>(t.f?d.includes(r)?d.split(r).filter((u,c)=>i(c+1)).join(t.od??r):d:[...d].filter((u,c)=>i(c+1)).join(""))+`
`).join(""));return l.bad};k.paste=e=>{let[t,n]=G(e,"d:s"),s=e.input(n),o=t.d??"	",i=s.map(r=>ae(r.text));return t.s?e.out(i.map(r=>r.join(o)+`
`).join("")):e.out(Array.from({length:Math.max(0,...i.map(r=>r.length))},(r,l)=>i.map(a=>a[l]??"").join(o)+`
`).join("")),s.bad};k.tr=e=>{let[t,n]=G(e,"dscC",{delete:"d","squeeze-repeats":"s",complement:"c"});if(!n.length)throw new H(`tr: missing operand
Try 'tr --help' for more information.`);if(n.length<2&&!t.d&&!t.s)throw new H(`tr: missing operand after '${n[0]}'
Two strings must be given when translating.
Try 'tr --help' for more information.`);let s=f=>{f=f.replace(/\[:(\w+):\]/g,(h,y)=>({lower:"a-z",upper:"A-Z",digit:"0-9",alpha:"A-Za-z",alnum:"A-Za-z0-9",space:` 	
\r\f\v`,blank:" 	",punct:"!-/:-@[-`{-~"})[y]??"").replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/\\r/g,"\r").replace(/\\\\/g,"\\");let g=[...f],m=[];for(let h=0;h<g.length;h++)if(g[h+1]==="-"&&g[h+2]){for(let y=g[h].charCodeAt(0);y<=g[h+2].charCodeAt(0);y++)m.push(String.fromCharCode(y));h+=2}else m.push(g[h]);return m},o=s(n[0]),i=n[1]?s(n[1]):[],r=new Set(o),l=t.c||t.C,a=f=>r.has(f)!==!!l,d=new Map;i.length&&!l&&o.forEach((f,g)=>{d.has(f)||d.set(f,i[Math.min(g,i.length-1)])});let u="",c=null,p=t.s?i.length&&!t.d?new Set(i):i.length?new Set(i):null:null;for(let f of e.stdin??""){let g=f;if(t.d){if(a(f))continue}else i.length&&a(f)&&(g=l?i.at(-1):d.get(f));t.s&&g===c&&(p?p.has(g):a(g))||(u+=g,c=g)}e.out(u)};k.tee=e=>{let[t,n]=G(e,"a",{append:"a"}),s=e.stdin??"",o=0;for(let i of n)try{e.vfs.write(e.abs(i),s,e.who,{append:!!t.a}),e.sh.note("wrote",e.abs(i))}catch(r){e.err(`tee: ${i}: ${r.message}
`),o=1}return e.out(s),o};k.column=e=>{let[t,n]=G(e,"ts:",{table:"t"}),o=e.input(n).flatMap(r=>ae(r.text)).filter(Boolean).map(r=>t.s?r.split(t.s):r.trim().split(/\s+/));if(!t.t){e.out(o.map(r=>r.join(" ")+`
`).join(""));return}let i=[];o.forEach(r=>r.forEach((l,a)=>{i[a]=Math.max(i[a]??0,l.length)})),e.out(o.map(r=>r.map((l,a)=>a===r.length-1?l:l.padEnd(i[a]+2)).join("")+`
`).join(""))};k.comm=e=>{let[t,n]=G(e,"123"),[s,o]=e.input(n).map(d=>ae(d.text));if(!o)return 1;let i=0,r=0,l=t[1]?"":"	",a=l+(t[2]?"":"	");for(;i<s.length||r<o.length;)r>=o.length||i<s.length&&s[i]<o[r]?(t[1]||e.out(s[i]+`
`),i++):i>=s.length||o[r]<s[i]?(t[2]||e.out(l+o[r]+`
`),r++):(t[3]||e.out(a+s[i]+`
`),i++,r++)};function Bs(e,t){let n=e.length,s=t.length,o=Array.from({length:n+1},()=>new Uint16Array(s+1));for(let a=n-1;a>=0;a--)for(let d=s-1;d>=0;d--)o[a][d]=e[a]===t[d]?o[a+1][d+1]+1:Math.max(o[a+1][d],o[a][d+1]);let i=[],r=0,l=0;for(;r<n||l<s;)r<n&&l<s&&e[r]===t[l]?i.push([" ",r++,l++]):r<n&&(l>=s||o[r+1][l]>=o[r][l+1])?i.push(["-",r++,l]):i.push(["+",r,l++]);return i}k.diff=e=>{let[t,n]=G(e,"uyqrisw",{unified:"u",brief:"q",recursive:"r",color:"color","color:":"color"},{code:2});if(n.length<2)throw new H(`diff: missing operand after '${n[0]??"diff"}'
diff: Try 'diff --help' for more information.`,2);let s=n.slice(0,2).map(m=>e.vfs.tryGet(e.abs(m)));if(s[0]?.t==="d"&&s[1]?.t==="d"){let m=0,h=(y,b)=>{let w=new Map(e.vfs.list(e.abs(y),e.who)),E=new Map(e.vfs.list(e.abs(b),e.who));for(let x of[...new Set([...w.keys(),...E.keys()])].sort()){let A=w.get(x),$=E.get(x),O=y.replace(/\/$/,"")+"/"+x,_=b.replace(/\/$/,"")+"/"+x;if(!A||!$){e.out(`Only in ${(A?y:b).replace(/\/$/,"")}: ${x}
`),m=1;continue}if(A.t==="d"&&$.t==="d"){t.r?h(O,_):e.out(`Common subdirectories: ${O} and ${_}
`);continue}A.data!==$.data&&(m=1,t.q||A.bin||$.bin?e.out(`${A.bin||$.bin?"Binary files":"Files"} ${O} and ${_} differ
`):(e.out(`diff ${t.r?"-r ":""}${O} ${_}
`),k.diff({...e,args:[O,_],tty:e.tty})))}};try{h(n[0],n[1])}catch(y){return e.err(`diff: ${y.message}
`),2}return m}let o=e.input(n);if(o.bad||o.length<2)return 2;let[i,r]=o.map(m=>ae(m.text)),l=m=>t.i?m.toLowerCase():t.w?m.replace(/\s+/g,""):m;if(i.map(l).join(`
`)===r.map(l).join(`
`))return t.s&&e.out(`Files ${n[0]} and ${n[1]} are identical
`),0;if(t.q)return e.out(`Files ${n[0]} and ${n[1]} differ
`),1;let a=Bs(i.map(l),r.map(l)),d=e.tty,u=m=>d?"\x1B[31m"+m+J.r:m,c=m=>d?J.grn+m+J.r:m,p=m=>d?J.cyn+m+J.r:m;if(t.y)return e.out(a.map(([m,h,y])=>(m==="+"?"".padEnd(34)+"> "+r[y]:i[h].slice(0,32).padEnd(34)+(m==="-"?"<":"  "+r[y]))+`
`).join("")),1;if(t.u){e.out(`--- ${n[0]}	${Q("%F %T",e.vfs.tryGet(e.abs(n[0]))?.m??0)}
+++ ${n[1]}	${Q("%F %T",e.vfs.tryGet(e.abs(n[1]))?.m??0)}
`);let m=0;for(;m<a.length;){for(;m<a.length&&a[m][0]===" ";)m++;if(m>=a.length)break;let h=Math.max(0,m-3),y=m,b=0;for(;y<a.length&&b<=6;)b=a[y][0]===" "?b+1:0,y++;y=Math.min(a.length,y-Math.max(0,b-3));let w=a.slice(h,y);e.out(p(`@@ -${w[0][1]+1},${w.filter(E=>E[0]!=="+").length} +${w[0][2]+1},${w.filter(E=>E[0]!=="-").length} @@`)+`
`+w.map(([E,x,A])=>(E==="-"?u("-"+i[x]):E==="+"?c("+"+r[A]):" "+i[x])+`
`).join("")),m=y}return 1}let f=0,g=(m,h)=>h>1?`${m},${m+h-1}`:`${m}`;for(;f<a.length;){if(a[f][0]===" "){f++;continue}let m=f;for(;m<a.length&&a[m][0]!==" ";)m++;let h=a.slice(f,m),y=h.filter(x=>x[0]==="-"),b=h.filter(x=>x[0]==="+"),w=h[0][1],E=h[0][2];e.out(p(y.length&&b.length?`${g(w+1,y.length)}c${g(b[0][2]+1,b.length)}`:y.length?`${g(w+1,y.length)}d${E}`:`${w}a${g(E+1,b.length)}`)+`
`+y.map(x=>u("< "+i[x[1]])+`
`).join("")+(y.length&&b.length?`---
`:"")+b.map(x=>c("> "+r[x[2]])+`
`).join("")),f=m}return 1};k.cmp=e=>{let t=e.input(e.args.filter(o=>o[0]!=="-"));if(t.length<2)return 2;let[n,s]=t.map(o=>o.text);for(let o=0;o<Math.max(n.length,s.length);o++)if(n[o]!==s[o])return o>=n.length||o>=s.length?e.err(`cmp: EOF on ${o>=n.length?t[0].name:t[1].name} after byte ${o}
`):e.out(`${t[0].name} ${t[1].name} differ: byte ${o+1}, line ${n.slice(0,o).split(`
`).length}
`),1};k.find=async e=>{let t=[...e.args],n=[];for(;t.length&&!/^[-(!]/.test(t[0]);)n.push(t.shift());n.length||n.push(".");let s=1/0,o=0,i=0,r=!1,l=[],a=(b,w)=>b[0]==="+"?w>+b.slice(1):b[0]==="-"?w<+b.slice(1):w===+b,d=e.sh.now(),u=0,c=b=>{if(u>=t.length)throw new H(`find: missing argument to \`${b}'`);return t[u++]},p={"-name":b=>{let w=Re(c(b));return E=>w.test(E.name)},"-iname":b=>{let w=new RegExp(Re(c(b)).source,"is");return E=>w.test(E.name)},"-path":b=>{let w=Re(c(b));return E=>w.test(E.label)},"-regex":b=>{let w=new RegExp("^(?:"+We(c(b)).source+")$");return E=>w.test(E.label)},"-type":b=>{let w=c(b);if(!/^[fdl]$/.test(w))throw new H(`find: Unknown argument to -type: ${w}`);return E=>E.node.t===w},"-size":b=>{let w=c(b),E=/^([+-]?)(\d+)([cwbkMG]?)$/.exec(w);if(!E)throw new H(`find: Invalid argument \`${w}' to -size`);let x={c:1,w:2,b:512,"":512,k:1024,M:1048576,G:1073741824}[E[3]];return A=>a(E[1]+E[2],Math.ceil(e.vfs.size(A.node)/x))},"-mtime":b=>{let w=c(b);return E=>a(w,Math.floor((d-E.node.m)/864e5))},"-mmin":b=>{let w=c(b);return E=>a(w,Math.floor((d-E.node.m)/6e4))},"-newer":b=>{let w=e.vfs.get(e.abs(c(b))).m;return E=>E.node.m>w},"-user":b=>{let w=c(b);if(!e.sh.users[w])throw new H(`find: '${w}' is not the name of a known user`);return E=>E.node.u===w},"-group":b=>{let w=c(b);return E=>E.node.g===w},"-perm":b=>{let w=c(b),E=/^([-/]?)([0-7]{1,4})$/.exec(w),x,A;if(E)x=parseInt(E[2],8),A=E[1];else{let $=/^([-/]?)(.+)$/.exec(w);if(A=$[1],x=/u[+=]s/.test($[2])?2048:/g[+=]s/.test($[2])?1024:/o[+=]w/.test($[2])?2:NaN,Number.isNaN(x))throw new H(`find: invalid mode '${w}'`)}return $=>$.node.t!=="l"&&(A==="-"?($.node.mode&x)===x:A==="/"?!x||($.node.mode&x)!==0:$.node.mode===x)},"-empty":()=>b=>b.node.t==="d"?!b.node.c.size:b.node.t==="f"&&!e.vfs.size(b.node),"-readable":()=>b=>e.vfs.can(b.node,"r",e.who),"-writable":()=>b=>e.vfs.can(b.node,"w",e.who),"-executable":()=>b=>e.vfs.can(b.node,"x",e.who),"-maxdepth":b=>(s=+c(b),()=>!0),"-mindepth":b=>(o=+c(b),()=>!0),"-print":()=>(r=!0,b=>(e.out(b.label+`
`),!0)),"-print0":()=>(r=!0,b=>(e.out(b.label+"\0"),!0)),"-ls":()=>(r=!0,b=>(e.out(`${String(b.node.ino).padStart(9)} ${String(Math.ceil(e.vfs.size(b.node)/4096)*4).padStart(6)} ${Ne(b.node)} ${String(b.node.links??2).padStart(3)} ${b.node.u.padEnd(8)} ${b.node.g.padEnd(8)} ${String(e.vfs.size(b.node)).padStart(8)} ${gn(b.node.m,d)} ${b.label}
`),!0)),"-delete":()=>(r=!0,b=>(b.del=!0,!0)),"-prune":()=>b=>(b.prune=!0,!0),"-printf":b=>{r=!0;let w=c(b);return E=>(e.out(w.replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/%(.)/g,(x,A)=>({p:E.label,f:E.name,s:e.vfs.size(E.node),u:E.node.u,g:E.node.g,m:st(E.node),M:Ne(E.node)})[A]??"%"+A)),!0)}},f=b=>w=>{r=!0;let E=[];for(;u<t.length&&t[u]!==";"&&t[u]!=="+";)E.push(t[u++]);if(u>=t.length)throw new H(`find: missing argument to \`${w}'`);if(t[u++]==="+"){let A=[];return l.push([E,A]),$=>(A.push($.label),!0)}return async A=>{let $=E.map(O=>O.replaceAll("{}",A.label));return b&&!/^y/i.test(await e.term.ask(`< ${$[0]} ... ${A.label} > ? `))?!1:await e.sh.invoke($,{...e.io,in:e.io.in??""})===0}};p["-exec"]=f(!1),p["-ok"]=f(!0);let g=()=>{let b=m();for(;t[u]==="-o"||t[u]==="-or";){u++;let w=m(),E=b;b=async x=>await E(x)||await w(x)}return b},m=()=>{let b=null;for(;u<t.length&&t[u]!=="-o"&&t[u]!=="-or"&&t[u]!==")";){if(t[u]==="-a"||t[u]==="-and"){u++;continue}let w=h(),E=b;b=E?async x=>await E(x)&&await w(x):w}return b??(()=>!0)},h=()=>{if(t[u]==="!"||t[u]==="-not"){u++;let w=h();return async E=>!await w(E)}if(t[u]==="("){u++;let w=g();if(t[u]!==")")throw new H("find: invalid expression; expected to find a ')' but didn't see one.");return u++,w}let b=t[u++];if(!p[b])throw new H(b[0]==="-"?`find: unknown predicate \`${b}'`:`find: paths must precede expression: \`${b}'
find: possible unquoted pattern after predicate \`-name'?`);return p[b](b)},y=t.length?g():()=>!0;e.sh.note("find",e.args);for(let b of n){let w=e.abs(b);if(!e.vfs.tryGet(w,{who:e.who,follow:!1})){e.err(`find: '${b}': No such file or directory
`),i=1;continue}let E=_=>_===w?b:b.replace(/\/$/,"")+"/"+_.slice(w==="/"?1:w.length+1),x=[],A=[],$=[...e.vfs.descend(w,e.who,0,_=>{!A.some(j=>_.startsWith(j))&&_.split("/").length-w.split("/").length<=s&&(e.err(`find: '${E(_)}': Permission denied
`),i=1)})],O=0;for(let _ of $){if(++O%400===0&&await e.wait(0),_.depth>s||A.some(T=>_.path.startsWith(T+"/"))||(_.label=E(_.path),_.name=_.path===w?te(b.replace(/\/+$/,"")||"/"):te(_.path),_.depth<o))continue;let j=await y(_);_.prune&&A.push(_.path),j&&!r&&e.out(_.label+`
`),_.del&&x.push(_)}for(let _ of x.reverse())try{_.node.t==="d"?e.vfs.rmdir(_.path,e.who):e.vfs.remove(_.path,e.who)}catch(j){e.err(`find: cannot delete '${_.label}': ${j.message}
`),i=1}}for(let[b,w]of l)w.length&&await e.sh.invoke(b.flatMap(E=>E==="{}"?w:[E]),{...e.io,in:e.io.in??""});return i};k.locate=e=>{let[t,n]=G(e,"icl:b");if(!n.length)return 1;let s=/[*?[]/.test(n[0])?Re(n[0]):null,o=[];for(let i of e.vfs.descend("/",null)){let r=t.b?te(i.path):i.path;/^\/(tmp|proc)\//.test(i.path)||(s?s.test(r):t.i?r.toLowerCase().includes(n[0].toLowerCase()):r.includes(n[0]))&&o.push(i.path)}return t.c?e.out(o.length+`
`):e.out(o.slice(0,t.l?+t.l:void 0).map(i=>i+`
`).join("")),+!o.length};k.updatedb=e=>{if(e.who.name!=="root")return e.err("updatedb: can not open a temporary file for `/var/lib/plocate/plocate.db'\n"),1};k.xargs=async e=>{let[t,n]=G(e,"n:I:0tr",{null:"0"},{stopAtFirst:!0}),s=t[0]?(e.stdin??"").split("\0").filter(Boolean):t.I?ae(e.stdin??"").map(l=>l.trim()).filter(Boolean):(e.stdin??"").match(/"[^"]*"|'[^']*'|\S+/g)?.map(l=>l.replace(/^(["'])(.*)\1$/,"$2"))??[],o=n.length?n:["echo"];if(!s.length&&t.r)return 0;let i=0,r=async l=>{t.t&&e.err(l.join(" ")+`
`),await e.sh.invoke(l,{...e.io,in:""})&&(i=123)};if(t.I)for(let l of s)await r(o.map(a=>a.replaceAll(t.I,l)));else{let l=t.n?+t.n:1/0;for(let a=0;a<Math.max(1,s.length)&&(await r([...o,...s.slice(a,a+l)]),l!==1/0);a+=l);}return i};k.strings=e=>{let[t,n]=G(e,"n:a"),s=+(t.n??4),o=e.input(n);for(let{text:i}of o)e.out((i.match(new RegExp(`[\\x20-\\x7e\\t]{${s},}`,"g"))??[]).map(r=>r+`
`).join(""));return o.bad};function Hs(e,{cols:t=16,group:n=2,start:s=0}={}){let o="";for(let i=0;i<e.length;i+=t){let r=e.slice(i,i+t),l="";for(let a=0;a<t;a++)l+=a<r.length?r[a].toString(16).padStart(2,"0"):"  ",a%n===n-1&&(l+=" ");o+=`${(s+i).toString(16).padStart(8,"0")}: ${l} ${[...r].map(a=>a>31&&a<127?String.fromCharCode(a):".").join("")}
`}return o}var nt=(e,t)=>{if(!t.length)return new TextEncoder().encode(e.stdin??"");let n=e.vfs.get(e.abs(t[0]),{who:e.who});return e.vfs.read(e.abs(t[0]),e.who),e.sh.note("read",e.abs(t[0])),Me(n.dyn?{data:n.dyn()}:n)};k.xxd=e=>{let[t,n]=G(e,"l:s:pc:g:"),s=nt(e,n),o=+(t.s??0);s=s.slice(o,t.l?o+ +t.l:void 0),t.p?e.out([...s].map(i=>i.toString(16).padStart(2,"0")).join("").replace(/.{60}/g,`$&
`)+`
`):e.out(Hs(s,{cols:+(t.c??16),group:+(t.g??2),start:o}))};k.hexdump=e=>{let[t,n]=G(e,"Cn:"),s=nt(e,n);t.n&&(s=s.slice(0,+t.n));let o="";for(let i=0;i<s.length;i+=16){let r=[...s.slice(i,i+16)],l=r.map(a=>a.toString(16).padStart(2,"0"));o+=i.toString(16).padStart(8,"0")+"  "+l.slice(0,8).join(" ").padEnd(23)+"  "+l.slice(8).join(" ").padEnd(23)+`  |${r.map(a=>a>31&&a<127?String.fromCharCode(a):".").join("")}|
`}e.out(o+s.length.toString(16).padStart(8,"0")+`
`)};k.base64=e=>{let[t,n]=G(e,"dw:",{decode:"d"});if(t.d)try{let s=atob((n.length?e.vfs.read(e.abs(n[0]),e.who):e.stdin??"").replace(/\s/g,""));e.out(new TextDecoder().decode(Uint8Array.from(s,o=>o.charCodeAt(0))))}catch{return e.err(`base64: invalid input
`),1}else{let s=nt(e,n),o="";for(let r of s)o+=String.fromCharCode(r);let i=+(t.w??76);o=btoa(o),e.out((i?o.replace(new RegExp(`.{${i}}(?!$)`,"g"),`$&
`):o)+`
`)}};var os=e=>[...e].map(t=>t.toString(16).padStart(2,"0")).join(""),tn=e=>async t=>{let[n,s]=G(t,"cb",{check:"c"});if(n.c){let i=0;for(let r of ae(t.input(s)[0]?.text??"")){let l=/^([0-9a-f]+)\s+\*?(.+)$/.exec(r);if(!l)continue;let a=!1;try{a=await e(nt(t,[l[2]]))===l[1]}catch{t.err(`${t.name}: ${l[2]}: No such file or directory
`)}t.out(`${l[2]}: ${a?"OK":"FAILED"}
`),a||i++}return i?(t.err(`${t.name}: WARNING: ${i} computed checksum did NOT match
`),1):0}let o=0;for(let i of s.length?s:["-"])try{t.out(`${await e(nt(t,i==="-"?[]:[i]))}  ${i}
`)}catch(r){if(!(r instanceof ge))throw r;t.err(`${t.name}: ${i}: ${r.message}
`),o=1}return o};k.md5sum=tn(async e=>vn(e));k.sha256sum=tn(async e=>os(new Uint8Array(await crypto.subtle.digest("SHA-256",e))));k.sha1sum=tn(async e=>os(new Uint8Array(await crypto.subtle.digest("SHA-1",e))));function ns(e,t,{ext:n,quiet:s,name:o="sed"}={}){let i=f=>new H(`sed: -e expression #1, char ${Math.min(r+1,e.length)}: ${f}`),r=0,l=[],a=()=>{let f,g=e.slice(r);if(f=/^\d+/.exec(g))return r+=f[0].length,{n:+f[0]};if(g[0]==="$")return r++,{last:!0};if(g[0]==="/"){let m=1;for(;m<g.length&&g[m]!=="/";)g[m]==="\\"&&m++,m++;if(m>=g.length)throw i("unterminated address regex");r+=m+1;let h=!1;return e[r]==="I"&&(h=!0,r++),{re:We(g.slice(1,m),{ext:n,i:h})}}return null};for(;r<e.length;){for(;/[\s;]/.test(e[r]??"");)r++;if(r>=e.length)break;if(e[r]==="}"){r++;let g=l.findLast(m=>m.k==="{"&&m.end===void 0);if(!g)throw i("unexpected `}'");g.end=l.length;continue}let f={a:a()};if(f.a&&e[r]===","&&(r++,f.b=a(),!f.b))throw i("unexpected `,'");for(;e[r]===" ";)r++;if(e[r]==="!"&&(f.not=!0,r++),f.k=e[r++],!f.k)throw i("missing command");if(f.k==="s"||f.k==="y"){let g=e[r++],m=()=>{let b="";for(;r<e.length&&e[r]!==g;){if(e[r]==="\\"){if(e[r+1]===g){b+=g,r+=2;continue}b+=e[r++]}b+=e[r++]}if(r>=e.length)throw i(`unterminated \`${f.k}' command`);return r++,b},h=m(),y=m();if(f.k==="y")f.map=Object.fromEntries([...h].map((b,w)=>[b,y[w]]));else{let b=/^[gpiI0-9]*/.exec(e.slice(r))[0];if(r+=b.length,e[r]&&!/[\s;}]/.test(e[r]))throw i("unknown option to `s'");f.re=We(h,{ext:n,i:/i/i.test(b),flags:"g"}),f.g=b.includes("g"),f.nth=+(/\d+/.exec(b)?.[0]??1),f.p=b.includes("p"),f.to=y}}else if("aic".includes(f.k)){let g=r;for(;g<e.length&&e[g]!==`
`;)g+=e[g]==="\\"?2:1;g=Math.min(g,e.length);let m=e.slice(r,g),h=/^[ \t]*\\\n?/.exec(m);f.t=(h?m.slice(h[0].length):m.trimStart()).replace(/\\([\s\S])/g,(y,b)=>({n:`
`,t:"	"})[b]??b),r=g}else if(!"dpq={".includes(f.k))throw i(`unknown command: \`${f.k}'`);l.push(f)}let d=(f,g)=>{let m="",h="";for(let y=0;y<f.length;y++){let b=f[y];if(b==="&")b=g[0];else if(b==="\\"){let w=f[++y];if(/\d/.test(w))b=g[+w]??"";else if(w==="n")b=`
`;else if(w==="t")b="	";else if("ULE".includes(w)){h=w==="E"?"":w;continue}else b=w??""}m+=h==="U"?b.toUpperCase():h==="L"?b.toLowerCase():b}return m},u="",c=new Map,p=(f,g,m)=>f.n?f.n===g:f.last?g===t.length:f.re.test(m);e:for(let f=1;f<=t.length;f++){let g=t[f-1],m="";for(let h=0;h<l.length;h++){let y=l[h],b=!0;if(y.b?c.get(y)?(p(y.b,f,g)||y.b.n&&f>=y.b.n)&&c.set(y,!1):(b=p(y.a,f,g),b&&!(y.b.n&&y.b.n<=f)&&c.set(y,!0)):y.a&&(b=p(y.a,f,g)),b===!!y.not){y.k==="{"&&(h=(y.end??l.length)-1);continue}if(y.k==="s"){let w=0,E=!1;g=g.replace(y.re,(...x)=>(w++,(y.g?w>=y.nth:w===y.nth)?(E=!0,d(y.to,x)):x[0])),E&&y.p&&(u+=g+`
`)}else if(y.k==="y")g=[...g].map(w=>y.map[w]??w).join("");else{if(y.k==="d")continue e;if(y.k==="p")u+=g+`
`;else if(y.k==="=")u+=f+`
`;else if(y.k==="i")u+=y.t+`
`;else if(y.k==="a")m+=y.t+`
`;else if(y.k==="c"){u+=y.t+`
`;continue e}else if(y.k==="q")return s||(u+=g+`
`),u+m}}s||(u+=g+`
`),u+=m}return u}k.sed=e=>{let[t,n]=G(e,"nEre:i",{quiet:"n","regexp-extended":"E","in-place":"i","expression:":"e"}),s=e.args.flatMap((l,a)=>l==="-e"?[e.args[a+1]]:[]),o=t.e!==void 0?s.length?s.join(`
`):t.e:n.shift();if(o===void 0)throw new H("Usage: sed [OPTION]... {script-only-if-no-other-script} [input-file]...");let i={ext:t.E||t.r,quiet:t.n},r=e.input(n);if(t.i)for(let l of r)l.path&&e.vfs.write(l.path,ns(o,ae(l.text),i),e.who);else e.out(ns(o,r.flatMap(l=>ae(l.text)),i));return r.bad?2:0};function Ws(e){let t=[],n=0,s=/\s*(?:(#[^\n]*)|(\n|;)|("(?:\\.|[^"\\])*")|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)|(\+\+|--|\+=|-=|\*=|\/=|%=|==|!=|<=|>=|&&|\|\||!~|>>|[-+*/%^<>=!~?:,(){}[\]$|]))/y,o=(T="syntax error")=>new H(`awk: cmd. line:1: ${e}
awk: cmd. line:1: ${" ".repeat(Math.min(n,60))}^ ${T}`,2),i=()=>{let T=t.at(-1);return T&&(T.t==="num"||T.t==="name"||T.t==="str"||T.v===")"||T.v==="]"||T.v==="$")};for(;n<e.length;){let T=/\s*/y;T.lastIndex=n;let z=T.exec(e)[0];if(z.includes(`
`)&&t.push({t:"nl",v:";"}),n+=z.length,n>=e.length)break;if(e[n]==="/"&&!i()){let P=n+1;for(;P<e.length&&e[P]!=="/";)e[P]==="\\"&&P++,P++;if(P>=e.length)throw o("unterminated regexp");t.push({t:"re",v:We(e.slice(n+1,P),{ext:!0})}),n=P+1;continue}s.lastIndex=n;let S=s.exec(e);if(!S)throw o();n=s.lastIndex,!S[1]&&(S[2]?t.push({t:"nl",v:";"}):S[3]?t.push({t:"str",v:S[3].slice(1,-1).replace(/\\(.)/g,(P,D)=>({n:`
`,t:"	",'"':'"',"\\":"\\","/":"/"})[D]??"\\"+D)}):S[4]?t.push({t:"num",v:+S[4]}):S[5]?t.push({t:"name",v:S[5]}):t.push({t:"op",v:S[6]}))}let r=0,l=T=>t[r]&&t[r].t!=="str"&&t[r].v===T,a=T=>{if(!l(T))throw o();r++},d=()=>{for(;t[r]?.t==="nl";)r++},u=()=>{let T=t[r++];if(!T)throw o("unexpected end");if(T.t==="num")return["n",T.v];if(T.t==="str")return["s",T.v];if(T.t==="re")return["re",T.v];if(T.v==="("){let z=$();if(l(",")){let v=[z];for(;l(",");)r++,v.push($());return a(")"),["grp",v]}return a(")"),["par",z]}if(T.v==="$")return["$",l("++")||l("-")?f():u()];if(T.v==="-")return["neg",f()];if(T.v==="!")return["not",f()];if(T.v==="+")return["par",f()];if(T.v==="++"||T.v==="--")return["pre",T.v,u()];if(T.t==="name"){if(l("(")&&Ks.has(T.v)){r++;let z=[];for(;!l(")");)z.push($()),l(",")&&r++;return r++,["fn",T.v,z]}if(T.v==="length")return["fn","length",[]];if(l("[")){r++;let z=[$()];for(;l(",");)r++,z.push($());return a("]"),["ix",T.v,z]}return["v",T.v]}throw o()},c=()=>{let T=u();return l("++")||l("--")?["post",t[r++].v,T]:T},p=()=>{let T=c();return l("^")?(r++,["b","^",T,f()]):T},f=()=>p(),g=(T,z)=>()=>{let v=T();for(;t[r]?.t==="op"&&z.includes(t[r].v);)v=["b",t[r++].v,v,T()];return v},m=g(f,["*","/","%"]),h=g(m,["+","-"]),y=()=>{let T=h();for(;t[r]&&(t[r].t==="str"||t[r].t==="num"||t[r].t==="name"&&t[r].v!=="in"||["$","(","!"].includes(t[r].t==="op"?t[r].v:""));)T=["cat",T,h()];return T},b=!1,E=g(()=>{let T=y();for(;t[r]?.t==="op"&&["<",">","<=",">=","==","!=","~","!~"].includes(t[r].v)&&!(b&&t[r].v===">");)T=["b",t[r++].v,T,y()];return l("in")&&t[r].t==="name"&&(r++,T=["in",T,t[r++].v]),T},["&&"]),x=g(E,["||"]),A=()=>{let T=x();if(l("?")){r++;let z=$();return a(":"),["?",T,z,$()]}return T},$=()=>{let T=A();return t[r]?.t==="op"&&["=","+=","-=","*=","/=","%="].includes(t[r].v)?["set",t[r++].v,T,$()]:T},O=()=>{if(d(),l("{"))return _();let T=t[r];if(T?.t==="name"){if(T.v==="print"||T.v==="printf"){r++;let z=[];for(b=!0;t[r]&&t[r].t!=="nl"&&!l("}")&&!l(">")&&!l(">>")&&!l("|");)z.push($()),l(",")&&r++;b=!1;let v=null;return(l(">")||l(">>"))&&(v=[t[r++].v,y()]),[T.v,z.length===1&&z[0][0]==="grp"?z[0][1]:z,v]}if(T.v==="if"){r++,a("(");let z=$();a(")");let v=O(),S=r;return d(),l("else")?(r++,["if",z,v,O()]):(r=S,["if",z,v])}if(T.v==="while"){r++,a("(");let z=$();return a(")"),["for",null,z,null,O()]}if(T.v==="for"){if(r++,a("("),t[r]?.t==="name"&&t[r+1]?.v==="in"){let P=t[r].v,D=t[r+2].v;return r+=3,a(")"),["forin",P,D,O()]}let z=t[r].t==="nl"?null:$();r++;let v=t[r].t==="nl"?null:$();r++;let S=l(")")?null:$();return a(")"),["for",z,v,S,O()]}if(T.v==="next"||T.v==="exit"||T.v==="break"||T.v==="continue")return r++,[T.v];if(T.v==="delete")return r++,["del",u()]}return["e",$()]},_=()=>{a("{");let T=[];for(d();!l("}");){if(r>=t.length)throw o("unexpected end of program");T.push(O()),d()}return r++,["blk",T]},j=[];for(d();r<t.length;){let T=null;l("BEGIN")||l("END")?T=[t[r++].v]:l("{")||(T=$(),l(",")&&(r++,T=["rng",T,$(),{on:!1}]));let z=l("{")?_():null;j.push([T,z]),d()}return j}var Ks=new Set(["length","substr","index","split","sub","gsub","match","toupper","tolower","sprintf","int","sqrt","rand","srand","log","exp","strftime","systime"]);function Ys(e,t,{fs:n=" ",vars:s={},printf:o,out:i,now:r}){let l=Ws(e),a={FS:n,OFS:" ",ORS:`
`,NR:0,NF:0,FNR:0,RS:`
`,FILENAME:"",...s},d={},u=[""],c=0,p=v=>typeof v=="number"?v:en(String(v??"")),f=v=>typeof v=="number"?Number.isInteger(v)?String(v):String(+v.toPrecision(6)):v??"",g=v=>typeof v=="number"||v instanceof m&&/^\s*[-+]?\d*\.?\d+\s*$/.test(v.s);class m{constructor(S){this.s=S}toString(){return this.s}}let h=v=>v instanceof m?v.s:v,y=v=>v instanceof m?g(v)?p(v.s)!==0:v.s!=="":typeof v=="number"?v!==0:!!v,b=v=>{let S=a.FS,P=S===" "?v.trim().split(/\s+/).filter(Boolean):v===""?[]:S.length===1?v.split(S):v.split(new RegExp(S));u=[v,...P],a.NF=P.length},w=()=>{u[0]=u.slice(1,a.NF+1).map(v=>v??"").join(a.OFS)},E=(v,S)=>{if(v[0]==="v")a[v[1]]=S,v[1]==="NF"&&(u.length=S+1,w());else if(v[0]==="ix")(d[v[1]]??=new Map).set(v[2].map(P=>f(h($(P)))).join(""),S);else if(v[0]==="$"){let P=p(h($(v[1])));if(P===0)b(f(h(S)));else{for(;u.length<=P;)u.push("");u[P]=f(h(S)),a.NF=Math.max(a.NF,P),w()}}else throw new H("awk: cmd. line:1: invalid assignment",2);return S},x={"+":(v,S)=>v+S,"-":(v,S)=>v-S,"*":(v,S)=>v*S,"/":(v,S)=>{if(!S)throw new H("awk: cmd. line:1: fatal: division by zero attempted",2);return v/S},"%":(v,S)=>v%S,"^":(v,S)=>v**S},A=v=>v[0]==="re"?v[1]:We(f(h($(v))),{ext:!0}),$=v=>{switch(v[0]){case"n":case"s":return v[1];case"par":return $(v[1]);case"re":return+v[1].test(u[0]);case"v":return a[v[1]]??"";case"$":{let S=p(h($(v[1])));return new m(u[S]??"")}case"ix":{let S=d[v[1]]??=new Map,P=v[2].map(D=>f(h($(D)))).join("");return S.has(P)||S.set(P,""),S.get(P)}case"neg":return-p(h($(v[1])));case"not":return+!y($(v[1]));case"cat":return f(h($(v[1])))+f(h($(v[2])));case"?":return y($(v[1]))?$(v[2]):$(v[3]);case"in":return+!!d[v[2]]?.has(f(h($(v[1]))));case"pre":return E(v[2],p(h($(v[2])))+(v[1]==="++"?1:-1));case"post":{let S=p(h($(v[2])));return E(v[2],S+(v[1]==="++"?1:-1)),S}case"set":return E(v[2],v[1]==="="?$(v[3]):x[v[1][0]](p(h($(v[2]))),p(h($(v[3])))));case"b":{let S=v[1];if(S==="&&")return+(y($(v[2]))&&y($(v[3])));if(S==="||")return+(y($(v[2]))||y($(v[3])));if(S==="~")return+A(v[3]).test(f(h($(v[2]))));if(S==="!~")return+!A(v[3]).test(f(h($(v[2]))));let P=$(v[2]),D=$(v[3]);if(x[S])return x[S](p(h(P)),p(h(D)));let M=(g(P)||P==="")&&(g(D)||D==="")&&(typeof P=="number"||typeof D=="number"||g(P)&&g(D)),W=M?p(h(P)):f(h(P)),K=M?p(h(D)):f(h(D));return+{"<":W<K,">":W>K,"<=":W<=K,">=":W>=K,"==":W===K,"!=":W!==K}[S]}case"grp":return v[1].map(S=>f(h($(S)))).join("");case"fn":{let S=v[2],P=M=>f(h($(S[M]))),D=M=>p(h($(S[M])));switch(v[1]){case"length":return S.length?S[0][0]==="v"&&d[S[0][1]]?d[S[0][1]].size:P(0).length:u[0].length;case"substr":{let M=D(1),W=P(0);return S[2]?W.slice(Math.max(0,M-1),Math.max(0,M-1+D(2))):W.slice(Math.max(0,M-1))}case"index":return P(0).indexOf(P(1))+1;case"toupper":return P(0).toUpperCase();case"tolower":return P(0).toLowerCase();case"int":return Math.trunc(D(0));case"sqrt":return Math.sqrt(D(0));case"log":return Math.log(D(0));case"exp":return Math.exp(D(0));case"rand":return Math.random();case"srand":return 0;case"systime":return Math.floor(r()/1e3);case"strftime":return Q(S.length?P(0):"%c",S[1]?D(1)*1e3:r());case"sprintf":return o(P(0),S.slice(1).map(M=>f(h($(M)))));case"split":{let M=P(0),W=S[2]?P(2):a.FS,K=W===" "?M.trim().split(/\s+/).filter(Boolean):M.split(W.length===1?W:new RegExp(W));return d[S[1][1]]=new Map(K.map((N,I)=>[String(I+1),new m(N)])),K.length}case"match":{let M=A(S[1]).exec(P(0));return a.RSTART=M?M.index+1:0,a.RLENGTH=M?M[0].length:-1,a.RSTART}case"sub":case"gsub":{let M=S[2]??["$",["n",0]],W=0,K=A(S[0]),N=f(h($(M))).replace(new RegExp(K.source,v[1]==="gsub"?"g":""),I=>(W++,P(1).replace(/\\&/g,"\0").replace(/&/g,I).replace(/\0/g,"&")));return W&&E(M,N),W}}}}throw new H("awk: cmd. line:1: syntax error",2)},O=v=>{let S=new Error(v);return S.awk=v,S},_={},j=v=>{if(++c>2e6)throw new H("awk: program ran too long",2);switch(v[0]){case"blk":v[1].forEach(j);break;case"print":case"printf":{let S=v[0]==="print"?(v[1].length?v[1].map(P=>f(h($(P)))).join(a.OFS):u[0])+a.ORS:o(f(h($(v[1][0]))),v[1].slice(1).map(P=>f(h($(P)))));if(v[2]){let P=f(h($(v[2][1])));i(S,P,v[2][0]===">>"||_[P]),_[P]=1}else i(S);break}case"e":$(v[1]);break;case"if":y($(v[1]))?j(v[2]):v[3]&&j(v[3]);break;case"for":for(v[1]&&$(v[1]);!v[2]||y($(v[2]));){try{j(v[4])}catch(S){if(S.awk==="break")break;if(S.awk!=="continue")throw S}if(v[3]&&$(v[3]),++c>2e6)throw new H("awk: program ran too long",2)}break;case"forin":for(let S of[...d[v[2]]?.keys()??[]]){a[v[1]]=new m(S);try{j(v[3])}catch(P){if(P.awk==="break")break;if(P.awk!=="continue")throw P}}break;case"del":v[1][0]==="ix"?d[v[1][1]]?.delete(v[1][2].map(S=>f(h($(S)))).join("")):delete d[v[1][1]];break;default:throw O(v[0])}},T=v=>{for(let[S,P]of l)S?.[0]===v&&S.length===1&&j(P)},z=v=>v?.length===1&&(v[0]==="BEGIN"||v[0]==="END");try{if(T("BEGIN"),l.some(([v])=>v?.[0]!=="BEGIN"||v.length>1))for(let v of t){a.FNR=0,a.FILENAME=v.name;for(let S of ae(v.text)){a.NR++,a.FNR++,b(S);try{for(let[P,D]of l){if(z(P))continue;let M;P?P[0]==="rng"?(M=P[3].on,!M&&y($(P[1]))&&(M=P[3].on=!0),M&&y($(P[2]))&&(P[3].on=!1)):M=y($(P)):M=!0,M&&j(D??["print",[]])}}catch(P){if(P.awk!=="next")throw P}}}}catch(v){if(v.awk!=="exit")throw v}try{T("END")}catch(v){if(v.awk!=="exit")throw v}}k.awk=async e=>{let{printf:t}=await import("./commands.24X27OJW.js"),[n,s]=G(e,"F:v:f:",{},{stopAtFirst:!0,code:2}),o={};e.args.forEach((l,a)=>{let d=/^(\w+)=([\s\S]*)$/.exec(l==="-v"?e.args[a+1]??"":/^-v./.test(l)?l.slice(2):"");d&&(o[d[1]]=/^-?\d+(\.\d+)?$/.test(d[2])?+d[2]:d[2])});let i=n.f?e.vfs.read(e.abs(n.f),e.who):s.shift();if(i===void 0)throw new H("Usage: awk [POSIX or GNU style options] [--] 'program' file ...",2);let r=e.input(s);return Ys(i,r,{fs:n.F==="\\t"?"	":n.F??" ",vars:o,printf:t,now:()=>e.sh.now(),out:(l,a,d)=>{a&&a!=="/dev/stderr"?e.vfs.write(e.abs(a),l,e.who,{append:!!d}):e.out(l)}}),r.bad?2:0};k.gawk=k.awk;var rs={error:3,warning:2,info:1,style:0},Vs="https://www.shellcheck.net/wiki/",is=new Set(["HOME","USER","PATH","PWD","SHELL","HOSTNAME","LANG","TERM","EDITOR","RANDOM","SECONDS","UID","EUID","IFS","OPTARG","OPTIND","REPLY","BASH_REMATCH","BASH_SOURCE","BASH_VERSION","FUNCNAME","LINENO","PIPESTATUS","PPID","OLDPWD","LOGNAME","TMPDIR","PS1","PS3","MAPFILE","HISTFILE"]);function as(e){let t=[],n=null;for(let s=0;s<e.length;s++){let o=e[s];if(n==="'"){t.push("s"),o==="'"&&(n=null);continue}if(n==='"'){if(o==="\\"){t.push("q","q"),s++;continue}t.push("q"),o==='"'&&(n=null);continue}if(o==="\\"){t.push("e","e"),s++;continue}if(o==="'"||o==='"'){n=o,t.push(o==="'"?"s":"q");continue}if(o==="#"&&(s===0||/\s/.test(e[s-1]))){for(;t.length<e.length;)t.push("c");break}t.push(" ")}return t}function Zs(e){let t=e.split(`
`),n=[],s=(a,d,u,c,p,f)=>n.push({ln:a,col:d,code:u,lvl:c,msg:p,fix:f});try{Ge(e)}catch(a){if(a instanceof rt||a instanceof ot){let d=a.ln??t.length;return s(d,1,1073,"error",`Couldn't parse this script: ${a.message||"unexpected end of file"}. Fix to allow more checks.`),n}throw a}/^#!/.test(t[0]??"")||s(1,1,2148,"error","Tips depend on target shell and yours is unknown. Add a shebang or a 'shell' directive.");let o=new Map,i=new Set,r=new Set,l=null;for(let a=0;a<t.length;a++){let d=t[a];if(l){d.replace(/^\t+/,"")===l&&(l=null);for(let f of d.matchAll(/\$\{?([A-Za-z_]\w*)/g))i.add(f[1]);continue}let u=/<<-?\s*['"]?(\w+)['"]?/.exec(d);u&&(l=u[1]);let c=as(d),p=[...d].map((f,g)=>c[g]==="c"?" ":f).join("");for(let f of p.matchAll(/(?:^|[\s;(&|]|\b(?:local|declare|readonly|export|typeset)\s+(?:-\w+\s+)*)([A-Za-z_]\w*)(?:\[[^\]]*\])?\+?=/g))o.has(f[1])||o.set(f[1],{ln:a+1,col:f.index+f[0].indexOf(f[1])+1});for(let f of p.matchAll(/\b(?:for|select)\s+([A-Za-z_]\w*)\s+in\b|\bfor\s*\(\(\s*([A-Za-z_]\w*)/g))o.set(f[1]??f[2],{ln:a+1,col:1,loop:!0});for(let f of p.matchAll(/\bread\b([^;|&)]*)/g)){let g=f[1].match(/"[^"]*"|'[^']*'|\S+/g)??[];for(let m=0;m<g.length;m++){let h=g[m];if(h.startsWith("-")){/[a]/.test(h)?g[m+1]&&o.set(g[++m],{ln:a+1,col:1,loop:!0}):/[pdntuNi]/.test(h)&&m++;continue}if(/^[A-Za-z_]\w*$/.test(h))o.set(h,{ln:a+1,col:1,loop:!0});else break}}for(let f of p.matchAll(/\b(?:mapfile|readarray)\s+(?:-\w+\s+(?:\S+\s+)?)*([A-Za-z_]\w*)/g))o.set(f[1],{ln:a+1,col:1,loop:!0});for(let f of p.matchAll(/\bgetopts\s+\S+\s+([A-Za-z_]\w*)/g))o.set(f[1],{ln:a+1,col:1,loop:!0});for(let f of p.matchAll(/\bprintf\s+-v\s+([A-Za-z_]\w*)/g))o.set(f[1],{ln:a+1,col:1,loop:!0});for(let f of d.matchAll(/\$\{?#?!?([A-Za-z_]\w*)|\(\(([^)]*)\)\)|\[\[([^\]]*)\]\]/g)){f[1]&&i.add(f[1]);for(let g of(f[2]??f[3]??"").matchAll(/\b([A-Za-z_]\w*)\b/g))i.add(g[1])}for(let f of p.matchAll(/\b(?:unset|export|declare -p|local)\s+((?:[A-Za-z_]\w*\s*)+)/g))for(let g of f[1].trim().split(/\s+/))i.add(g)}l=null;for(let a=0;a<t.length;a++){let d=t[a],u=a+1;if(l){d.replace(/^\t+/,"")===l&&(l=null);continue}let c=/<<-?\s*['"]?(\w+)['"]?/.exec(d);c&&(l=c[1]);let p=/#\s*shellcheck\s+disable=([\w,]+)/.exec(d);if(p&&/^\s*#/.test(d)){r=new Set(p[1].split(",").map(w=>+w.replace(/^SC/,"")));continue}let f=as(d),g=w=>f[w]===" ",m=[...d].map((w,E)=>f[E]==="c"?" ":w).join(""),h=(w,E,x,A,$)=>{r.has(E)||s(u,w,E,x,A,$)},y=w=>{let E=m.lastIndexOf("[[",w),x=m.lastIndexOf("]]",w),A=m.lastIndexOf("((",w),$=m.lastIndexOf("))",w);return E>=0&&E>x||A>=0&&A>$},b=w=>/(?:^|[\s;(])[A-Za-z_]\w*(?:\[[^\]]*\])?\+?=[^\s]*$/.test(m.slice(0,w))&&!/\s(echo|printf|cd|rm|cp|mv|ls|cat|grep|test|\[)\s/.test(" "+m.slice(0,w));for(let w of m.matchAll(/`[^`]*`/g))g(w.index)&&h(w.index+1,2006,"style","Use $(...) notation instead of legacy backticks `...`.",m.slice(0,w.index)+"$("+w[0].slice(1,-1)+")"+m.slice(w.index+w[0].length));for(let w of m.matchAll(/\bfor\s+\w+\s+in\s+(\$\(\s*ls\b|`\s*ls\b)/g))h(w.index+w[0].indexOf(w[1])+1,2045,"error","Iterating over ls output is fragile. Use globs.");for(let w of m.matchAll(/(^|[;&|]\s*|\bthen\s+|\bdo\s+)cd\s+([^;&|]*)/g)){let E=m.slice(w.index+w[0].length);if(/^\s*(\|\||&&)/.test(E)||/^\s*(if|while|until)\b/.test(m)||/\|\|\s*$|&&\s*$/.test(m.slice(0,w.index+w[1].length)))continue;let x=w.index+w[1].length;h(x+1,2164,"warning","Use 'cd ... || exit' or 'cd ... || return' in case cd fails.",m.slice(0,x)+`cd ${w[2].trim()} || exit`+E)}for(let w of m.matchAll(/(^|[;&|]\s*)cat\s+([^\s|;&<>$]+)\s*\|\s*(\w+)/g))h(w.index+w[1].length+1,2002,"style","Useless cat. Consider 'cmd < file | ..' or 'cmd file | ..' instead.");for(let w of m.matchAll(/(^|[;&|]\s*|\bwhile\s+(?:IFS=\S*\s+)?|\bIFS=\S*\s+)read\b(?![^;|&]*\s-\w*r)/g))h(w.index+w[1].length+1,2162,"info","read without -r will mangle backslashes.");for(let w of m.matchAll(/\b(local|export|declare|readonly)\s+(?:-\w+\s+)*([A-Za-z_]\w*)=(["']?)\$\(/g))h(w.index+w[0].indexOf(w[2])+1,2155,"warning","Declare and assign separately to avoid masking return values.");for(let w of m.matchAll(/\[\s+\$\?\s+-(ne|eq|gt)\s+0\s+\]|\[\[\s+\$\?\s+-(ne|eq)\s+0\s+\]\]|\(\(\s*\$\?\s*(!=|==)\s*0\s*\)\)/g))h(w.index+1,2181,"style","Check exit code directly with e.g. 'if ! mycmd;', not indirectly with $?.");for(let w of m.matchAll(/\brm\s+-\w*\s+("?)\$\{?([A-Za-z_]\w*)\}?\1?\/(\*|["\s]|$)/g))h(w.index+w[0].indexOf("$")+1,2115,"warning",`Use "\${var:?}" to ensure this never expands to /${w[3]==="*"?"*":""} .`);for(let w of m.matchAll(/\$@|\$\{@\}|\$\{[A-Za-z_]\w*\[@\]\}/g))g(w.index)&&!y(w.index)&&h(w.index+1,2068,"error","Double quote array expansions to avoid re-splitting elements.",m.slice(0,w.index)+'"'+w[0]+'"'+m.slice(w.index+w[0].length));for(let w of m.matchAll(/\$\((?!\()/g)){if(!g(w.index)||y(w.index)||b(w.index)||/\bfor\s+\w+\s+in\s+$|\bcase\s+$/.test(m.slice(0,w.index)))continue;let E=0,x=w.index+1;for(;x<m.length;x++)if(m[x]==="(")E++;else if(m[x]===")"&&--E===0)break;/^\s*(\$\(|`)/.test(m)||h(w.index+1,2046,"warning","Quote this to prevent word splitting.")}for(let w of m.matchAll(/\$(\{[A-Za-z_]\w*(?:[^}]*)\}|[A-Za-z_]\w*|[1-9])/g)){let E=w.index;if(!g(E)||y(E)||b(E)||/^\{[A-Za-z_]\w*\[@\]/.test(w[1])||/^\{#/.test(w[1]))continue;let x=m.slice(0,E);if(!(/[A-Za-z_]\w*\[[^\]]*$/.test(x)&&/^[^\[]*\]/.test(m.slice(E)))){if(/\bcase\s+$|\bfor\s+\w+\s+in\s+.*$|\b(export|local|declare|readonly)\s+\S*$|\[\s+[^\]]*-(eq|ne|lt|le|gt|ge)\s+$/.test(x)&&!/\bfor\s+\w+\s+in\s+\$\{?\w+\}?\s*;/.test(m)){/\bfor\s+\w+\s+in\s/.test(x)&&h(E+1,2086,"info","Double quote to prevent globbing and word splitting.",m.slice(0,E)+'"'+w[0]+'"'+m.slice(E+w[0].length));continue}/(\[\s+[^\]]*\s(-eq|-ne|-lt|-le|-gt|-ge)\s+)$/.test(x)||/\$\(\(\s*[^)]*$/.test(x)||h(E+1,2086,"info","Double quote to prevent globbing and word splitting.",m.slice(0,E)+'"'+w[0]+'"'+m.slice(E+w[0].length))}}}for(let[a,d]of o)i.has(a)||d.loop||is.has(a)||a.startsWith("_")||/\bexport\b/.test(t[d.ln-1])||s(d.ln,d.col,2034,"warning",`${a} appears unused. Verify use (or export if used externally).`);for(let a=0;a<t.length;a++){let d=t[a];if(!/^\s*#/.test(d))for(let u of d.matchAll(/\$\{?([a-z_][a-z0-9_]*)/g))!o.has(u[1])&&!is.has(u[1].toUpperCase())&&!n.some(c=>c.code===2154&&c.v===u[1])&&(s(a+1,u.index+1,2154,"warning",`${u[1]} is referenced but not assigned.`),n.at(-1).v=u[1])}return n.sort((a,d)=>a.ln-d.ln||a.col-d.col)}var Xs={error:J.red??"\x1B[31m",warning:"\x1B[33m",info:"\x1B[32m",style:"\x1B[32m"};k.shellcheck=e=>{if(e.args.includes("--version")||e.args.includes("-V"))return e.out(`ShellCheck - shell script analysis tool
version: 0.9.0
license: GNU General Public License, version 3
website: https://www.shellcheck.net
`),0;let[t,n]=G(e,"S:e:f:xas:C:o:W:",{severity:"S",exclude:"e",format:"f","external-sources":"x",shell:"s",color:"C"},{code:3});if(!n.length)return e.err(`No files specified.

Usage: shellcheck [OPTIONS...] FILES...
  -e CODE1,CODE2..  --exclude=CODE1,CODE2..  Exclude types of warnings
  -f FORMAT         --format=FORMAT          Output format (checkstyle, diff, gcc, json, json1, quiet, tty)
  -S SEVERITY       --severity=SEVERITY      Minimum severity of errors to consider (error, warning, info, style)
`),3;let s=rs[t.S??"style"]??0,o=new Set((t.e??"").split(",").filter(Boolean).map(c=>+c.replace(/^SC/i,""))),i=t.f??"tty",r=!1,l=0,a=e.tty&&t.C!=="never",d=(c,p)=>a?p+c+"\x1B[0m":c,u=[];for(let c of n){let p;try{p=e.vfs.read(e.abs(c),e.who)}catch(h){e.err(`${c}: ${h.message==="No such file or directory"?"does not exist":h.message}
`),l=2;continue}e.sh.note("read",e.abs(c)),e.sh.note("shellcheck",c);let f=Zs(p).filter(h=>rs[h.lvl]>=s&&!o.has(h.code));if(e.sh.note("shellcheck-found",f.length),!f.length)continue;r=!0;let g=p.split(`
`);if(i==="gcc"){for(let h of f)e.out(`${c}:${h.ln}:${h.col}: ${h.lvl==="style"||h.lvl==="info"?"note":h.lvl}: ${h.msg} [SC${h.code}]
`);continue}if(i==="quiet")continue;let m=new Map;for(let h of f)m.has(h.ln)||m.set(h.ln,[]),m.get(h.ln).push(h);for(let[h,y]of m){let b=`
${d(`In ${c} line ${h}:`,"\x1B[1m")}
${g[h-1]}
`;for(let E of y){let x=" ".repeat(Math.max(0,E.col-1));b+=d(`${x}^-- SC${E.code} (${E.lvl}): ${E.msg}`,Xs[E.lvl])+`
`}let w=y.find(E=>E.fix);w&&(b+=`
Did you mean:
${w.fix}
`),e.out(b);for(let E of y)u.push(E)}}if(r&&i==="tty"){let c=[...new Map(u.map(p=>[p.code,p])).values()];e.out(`
For more information:
${c.map(p=>`  ${Vs}SC${p.code} -- ${p.msg.length>40?p.msg.slice(0,40)+" ...":p.msg}`).join(`
`)}
`)}return l||(r?1:0)};k.shellcheck.ownVersion=!0;it.shellcheck={sum:"find bugs and bad habits in shell scripts",syn:"shellcheck [option]... file...",desc:"Reads a script without running it and explains the problems it finds: missing quotes, cd without a fallback, unused variables and more. Each finding has a code like SC2086 with a page on the wiki. Exit code 0 means nothing was found.",opts:[["-S SEVERITY","only show findings of this level or worse: error, warning, info, style"],["-e CODE","leave out these codes, like -e SC2034"],["-f gcc","one finding per line: file:line:column"],["# shellcheck disable=SC2086","a comment that turns a check off for the next line"]],ex:[["shellcheck backup.sh","Check one script"],["shellcheck -S warning *.sh","Only warnings and errors, for all scripts here"]],cat:"Shell and scripting"};yn();var $t={30:"k",31:"r",32:"g",33:"y",34:"b",35:"m",36:"c",37:"w",90:"K"};function nn(e,t={}){let n=document.createDocumentFragment(),s=/\x1b\[([\d;]*)m/g,o=0,i,r=l=>{if(!l)return;let a=[t.b&&"tb",t.d&&"td",t.v&&"tv",t.f&&"t"+t.f,t.g&&"tg"+t.g].filter(Boolean).join(" ");n.append(a?C("span",{class:a},l):l)};for(;i=s.exec(e);){r(e.slice(o,i.index)),o=s.lastIndex;for(let l of(i[1]||"0").split(";").map(Number))l?l===1?t.b=1:l===2?t.d=1:l===7?t.v=1:$t[l]?t.f=$t[l]:$t[l-10]&&(t.g=$t[l-10]):t.b=t.d=t.v=t.f=t.g=null}return r(e.slice(o)),n}var Js={parse:Ge,complete:pn,more:e=>e instanceof ot,syntax:(e,t,n)=>e instanceof rt?(n.write(`bash: ${e.message}
`),n.sh.code=2,!0):!1,crash:e=>`bash: something went wrong in the simulation: ${e.message}
`,hist:!0,cont:()=>["> "],keys:["|","/","-","~",">"],prompt:e=>[C("b.p-u",{class:e.user==="root"?"root":""},`${e.user}@${e.host}`),":",C("b.p-d",{},e.dir),e.sym+" "],start:(e,t)=>{let n=e.m,s=new fn({...n,user:n.user,cmds:k,missing:[...n.missing??[]],note:t});return s.term=e,n.sh=s,s.history=n.history??=[],Object.assign(s.aliases,{ls:"ls --color=auto",grep:"grep --color=auto",ll:"ls -alF",la:"ls -A",l:"ls -CF"}),n.start&&(s.cwd=n.start),s.vars.PWD=s.cwd,s},hello:e=>{typeof e.m.banner=="string"?e.write(e.m.banner+`
`):e.m.banner!==!1&&e.write(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

  This is a simulated computer. Nothing here can harm yours.
  \x1B[32mman ls\x1B[0m opens the manual. \x1B[32mCtrl+C\x1B[0m stops a command.

Last login: Tue Nov 17 17:41:09 2026 from 10.20.4.31
`)}},sn=class{constructor(t,n,s=Js){this.lang=s,this.ctx=n,this.m=n.machine,this.st={},this.queue=[],this.hi=null,this.busy=!1,this.cols=80,this.out=C("pre.t-out",{ariaLive:"off"}),this.prompt=C("span.t-prompt"),this.mirror=C("span.t-mirror"),this.line=C("div.t-line",{},this.prompt,this.mirror),this.ta=C("textarea.t-in",{rows:1,spellcheck:!1,autocapitalize:"off",autocomplete:"off",ariaLabel:"Terminal input","data-focus":""}),this.ta.setAttribute("autocorrect","off"),this.ta.dataset.focus="",this.scroll=C("div.t-scroll",{},this.out,this.line),this.keys=C("div.t-keys",{},[["Tab","Tab"],["Ctrl+C","c"],["↑","ArrowUp"],["↓","ArrowDown"],...s.keys.map(o=>[o,o]),["Esc","Escape"]].map(([o,i])=>C("button",{type:"button",onPointerdown:r=>{r.preventDefault(),i.length===1&&o!=="Ctrl+C"?this.mode?this.mode.key({key:i,preventDefault(){}}):this.insert(i):this.key({key:i,ctrlKey:o==="Ctrl+C",preventDefault(){},fake:!0}),this.ta.focus()}},o))),this.el=C("div.term",{onMousedown:o=>{this.md=[o.clientX,o.clientY]},onMouseup:o=>{!String(getSelection())&&!o.target.closest(".t-full textarea,.t-full button,.t-keys")&&this.ta.focus({preventScroll:!0})}},this.scroll,this.ta,this.keys),t.append(this.el),this.ta.addEventListener("input",()=>{if(this.mode){this.mode.text&&this.mode.text(this.ta.value),this.ta.value="";return}this.draw()}),this.ta.addEventListener("keydown",o=>this.key(o)),this.ta.addEventListener("paste",o=>this.paste(o));for(let o of["focus","blur"])this.ta.addEventListener(o,()=>{this.el.classList.toggle("foc",o==="focus"),this.draw()});document.addEventListener("selectionchange",this.sel=()=>{document.activeElement===this.ta&&this.draw()}),this.ro=new ResizeObserver(()=>this.measure()),this.ro.observe(this.el),this.sh=s.start(this,(o,...i)=>this.note(o,...i)),s.hello(this),this.showPrompt(),requestAnimationFrame(()=>this.measure())}note(t,...n){let s=this.ctx.state;if(t!=="invoke"){if(t==="ran"){n[2]===0&&n[0]!=="["&&Pe.cmd(n[0]),s?.note("ran",n[0],n[1],n[2]);return}if(t==="rmroot"){s?.note("egg","rmroot");return}s?.note(t,...n)}}measure(){let t=C("span",{style:{visibility:"hidden",position:"absolute"}},"M".repeat(40));this.out.append(t);let n=t.getBoundingClientRect().width/40;t.remove(),n&&(this.cw=n,this.cols=Math.max(24,Math.floor((this.scroll.clientWidth-24)/n)),this.rows=Math.max(6,Math.floor((this.scroll.clientHeight-16)/(this.lh=parseFloat(getComputedStyle(this.out).lineHeight)||19)))),this.mode?.resize?.()}write(t){if(t){if(this.said!=null&&this.said.length<2e4&&(this.said+=String(t).replace(/\x1b\[[\d;]*[A-Za-z]/g,"")),t.includes("\b")&&(t=t.replace(/[^\n]\x08/g,"")),this.out.lastChild?.nodeType===3&&this.out.childNodes.length>6e3)for(;this.out.childNodes.length>4e3;)this.out.firstChild.remove();this.out.append(nn(t,this.st)),this.pin()}}pin(){this.pinning||(this.pinning=!0,requestAnimationFrame(()=>{this.pinning=!1,this.scroll.scrollTop=this.scroll.scrollHeight}))}clear(){ie(this.out),this.st={}}promptNodes(){return this.asking?[this.asking.prompt]:this.more?this.lang.cont(this):this.lang.prompt(this.sh.prompt(),this)}showPrompt(){ie(this.prompt).append(...this.promptNodes()),this.line.hidden=!1,this.draw(),this.pin()}draw(){if(this.mode)return;let t=this.ta.value,n=this.ta.selectionStart??t.length,s=this.ta.selectionEnd??n,o=this.asking?.secret;if(ie(this.mirror),o){this.mirror.append(C("i.caret",{}," "));return}this.mirror.append(t.slice(0,n)),n!==s?this.mirror.append(C("mark",{},t.slice(n,s)),t.slice(s)):this.mirror.append(C("i.caret",{},t[n]&&t[n]!==`
`?t[n]:" "),t.slice(n+1))}insert(t){let n=this.ta.selectionStart,s=this.ta.selectionEnd;this.ta.setRangeText(t,n,s,"end"),this.draw()}setLine(t){this.ta.value=t,this.ta.setSelectionRange(t.length,t.length),this.draw(),this.pin()}type(t){this.mode||this.busy||(this.setLine(t),this.ta.focus())}paste(t){let n=t.clipboardData?.getData("text")??"";if(this.mode?.paste){t.preventDefault(),this.mode.paste(n);return}if(!n.includes(`
`))return;t.preventDefault();let s=n.replace(/\r/g,"").split(`
`);this.insert(s.shift());let o=s.pop();this.queue.push(...s,{rest:o}),this.enter()}key(t){if(this.mode){this.mode.key(t)!==!1&&t.preventDefault();return}let n=t.key,s=this.ta,o=t.ctrlKey&&!t.metaKey&&!t.altKey,i=s.value,r=s.selectionStart,l=()=>t.preventDefault();if(o&&n.toLowerCase()==="c"){if(String(getSelection())&&!t.fake&&!this.busy)return;if(l(),this.busy&&!this.asking)this.write(`^C
`),this.sh.job?.interrupt(),this.ctx.state?.set("ctrlc");else{if(this.commit("^C"),this.more="",this.asking){let a=this.asking;this.asking=null,a.reject(new ze)}else this.sh.code=130,this.showPrompt();this.ctx.state?.set("ctrlc")}this.queue=[];return}if(o&&n.toLowerCase()==="z"&&this.busy){l(),this.write("^Z"),this.sh.job?.stop()||this.write(`
`),this.ctx.state?.set("ctrlz");return}if(this.rs&&this.rsKey(t)){l();return}if(n==="Enter"){l(),this.enter();return}if(this.busy&&!this.asking){o&&n.toLowerCase()==="l"&&(l(),this.clear()),n==="Tab"&&l();return}if(o)switch(n.toLowerCase()){case"l":l(),this.clear(),this.ctx.state?.set("ctrll");return;case"d":if(i)l(),s.setRangeText("",r,r+1,"end"),this.draw();else if(l(),!this.asking)this.exitShell(0,!0);else if(/^at> /.test(this.asking.prompt.textContent)){let a=this.asking;this.asking=null,this.line.hidden=!0,a.resolve("<EOT>")}return;case"a":l(),s.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrla");return;case"e":l(),s.setSelectionRange(i.length,i.length),this.draw();return;case"u":l(),this.kill=i.slice(0,r),s.value=i.slice(r),s.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrlu");return;case"k":l(),this.kill=i.slice(r),s.value=i.slice(0,r),this.draw();return;case"y":l(),this.insert(this.kill??"");return;case"w":{l();let a=/\S*\s*$/.exec(i.slice(0,r)),d=r-a[0].length;this.kill=a[0],s.value=i.slice(0,d)+i.slice(r),s.setSelectionRange(d,d),this.draw();return}case"p":l(),this.hist(-1);return;case"n":l(),this.hist(1);return;case"r":l(),this.asking||(this.rs={q:"",i:this.sh.history.length,hit:""},this.rsDraw());return}if(n==="Tab"){l(),this.asking||this.tab();return}if(this.tabs=0,n==="ArrowUp"){l(),this.asking||this.hist(-1);return}if(n==="ArrowDown"){l(),this.asking||this.hist(1);return}if(n==="PageUp"||n==="PageDown"){l(),this.scroll.scrollBy(0,(n==="PageUp"?-1:1)*this.scroll.clientHeight*.8);return}if(n==="Escape"){t.stopPropagation?.();return}["ArrowLeft","ArrowRight","Home","End"].includes(n)&&requestAnimationFrame(()=>this.draw())}hist(t){let n=this.sh.history;if(n.length){if(this.hi==null){if(t>0)return;this.save=this.ta.value,this.hi=n.length}this.hi=Math.max(0,Math.min(n.length,this.hi+t)),this.setLine(this.hi===n.length?this.save??"":n[this.hi]),this.hi===n.length&&(this.hi=null),this.ctx.state?.set("history-arrow")}}rsDraw(){ie(this.prompt).append(`(${this.rs.bad?"failed ":""}reverse-i-search)\`${this.rs.q}': `),this.ta.value=this.rs.hit,this.draw()}rsKey(t){let n=this.rs,s=t.key,o=i=>{for(let r=i;r>=0;r--)if(this.sh.history[r]?.includes(n.q)){n.i=r,n.hit=this.sh.history[r],n.bad=!1;return}n.bad=!0};return t.ctrlKey&&s.toLowerCase()==="r"?(o(n.i-1),this.rsDraw(),!0):s==="Backspace"?(n.q=n.q.slice(0,-1),o(this.sh.history.length-1),this.rsDraw(),!0):s.length===1&&!t.ctrlKey&&!t.metaKey?(n.q+=s,o(Math.min(n.i,this.sh.history.length-1)),this.rsDraw(),!0):["Shift","Control","Alt","Meta"].includes(s)?!0:(this.rs=null,this.showPrompt(),this.setLine(n.hit),n.hit&&this.ctx.state?.set("ctrlr"),s==="Escape"||t.ctrlKey&&s==="g")}tab(){let t=this.ta.value.slice(0,this.ta.selectionStart),n=this.ta.value.slice(this.ta.selectionStart),{word:s,items:o}=this.lang.complete(this.sh,t);if(!o.length){Ae("tick");return}let i=t.slice(0,t.length-s.length),r=a=>{this.ta.value=i+a+n;let d=(i+a).length;this.ta.setSelectionRange(d,d),this.draw()};if(o.length===1){r(o[0].v),this.tabs=0,this.ctx.state?.set("tab");return}let l=o[0].v;for(let{v:a}of o)for(;!a.startsWith(l);)l=l.slice(0,-1);if(l=l.trimEnd(),l.length>s.length){r(l),this.ctx.state?.set("tab");return}this.tabs=(this.tabs??0)+1,this.tabs>1&&(this.commit(""),o.length>120?this.write(`Display all ${o.length} possibilities? Too many to list here. Type another letter first.
`):this.write(bn(o.map(a=>({s:a.label,w:a.label.length})),this.cols)),this.ctx.state?.set("tabtab"),this.showPrompt())}commit(t=""){let n=this.asking?.secret,s=document.createDocumentFragment();s.append(...[...this.prompt.childNodes].map(o=>o.cloneNode(!0)),n?"":this.ta.value,t,`
`),this.st={},this.out.append(s)}async enter(){let t=this.ta.value;if(this.busy&&!this.asking){this.write(`
`),this.ta.value="";return}if(this.commit(),this.ta.value="",this.hi=null,this.asking){let s=this.asking;this.asking=null,this.line.hidden=!0,s.resolve(t);return}this.rs&&(this.rs=null);let n=this.more?this.more+`
`+t:t;if(!n.trim())return this.write(this.sh.reap?.()??""),this.showPrompt(),this.next();if(!this.more&&this.lang.hist){let s=this.expandHist(n);if(s===null)return this.showPrompt(),this.next();s!==n&&(this.write(s+`
`),n=s)}if(this.lang.hist&&/^\s*:\s*\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/.test(n))return this.sh.history.push(n),this.ctx.state?.note("egg","forkbomb"),this.write(`bash: fork: retry: Resource temporarily unavailable
bash: fork: retry: Resource temporarily unavailable
bash: fork: nice try. This shell can count.
`),this.showPrompt(),this.next();try{this.lang.parse(n,this),this.more=""}catch(s){if(this.lang.more(s))return this.more=n,this.showPrompt(),this.next();if(this.more="",this.lang.syntax(s,n,this))return this.push(n),this.ctx.state?.note("line",n,2),this.showPrompt(),this.next();throw s}this.push(n),this.busy=!0,this.line.hidden=!0,this.said="";try{let s=await this.sh.run(n);this.ctx.state?.note("line",n,s,this.said)}catch(s){console.error(s),this.write(this.lang.crash(s))}this.busy=!1,!this.dead&&(this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.write(`
`),this.write(this.sh.reap?.()??""),this.showPrompt(),this.next())}push(t){let n=this.sh.history;n.at(-1)!==t&&n.push(t)}next(){let t=this.queue.shift();if(t!==void 0){if(typeof t=="object"){this.insert(t.rest);return}this.ta.value=t,this.enter()}}expandHist(t){let n=this.sh.history,s=null;if(!/!/.test(t))return t;let o=t.replace(/'[^']*'|!(!|\$|-?\d+|[A-Za-z][\w-]*)/g,(i,r,l)=>{if(!r||t[l-1]==="{"||t[l-1]==="[")return i;let a;return r==="!"?a=n.at(-1):r==="$"?a=n.at(-1)?.split(/\s+/).at(-1):/^-?\d+$/.test(r)?a=+r<0?n.at(+r):n[+r-1]:a=n.findLast(d=>d.startsWith(r)),a===void 0?(s=i,i):a});return s?(this.write(`bash: ${s}: event not found
`),null):(o!==t&&this.ctx.state?.set("bang"),o)}ask(t,{secret:n=!1}={}){return new Promise((s,o)=>{this.asking={prompt:C("span",{},t),secret:n,resolve:s,reject:o},this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.out.textContent&&this.write(`
`),this.showPrompt(),this.ta.focus(),this.queue.length&&typeof this.queue[0]=="string"&&this.next()})}exitShell(t,n){let s=this.sh.popFrame();n&&(this.commit(),this.write(s?`logout
`:"")),s?(s.users&&(this.sh.users=s.users),s.kind==="ssh"&&this.write(`Connection to ${s.label} closed.
`),this.ctx.state?.note("left",s.kind)):this.write(`logout
This is your last shell, so the lab keeps it open.
`),n&&this.showPrompt()}full(t){return new Promise(n=>{let s=C("div.t-full"),o=this.mode,i=r=>{s.remove(),this.mode=o,this.el.classList.toggle("is-full",!!o),this.ta.value="",this.ta.focus(),n(r)};this.el.append(s),this.el.classList.add("is-full"),this.ta.value="",this.mode=t(s,i),this.ta.focus(),this.mode.resize?.()})}pager(t,{title:n="",numbers:s=!1,man:o=!1}={}){return this.full((i,r)=>{let l=t.replace(/\n$/,"").split(`
`),a=C("pre.pg"),d=C("div.pg-bar");i.append(a,d);let u=0,c=null,p=null,f="",g=s,m=()=>Math.max(1,Math.floor(a.clientHeight/(this.lh||19))),h=this.ctx.state,y=()=>Math.max(0,l.length-m()),b=()=>{let E=m();u=Math.max(0,Math.min(y(),u)),ie(a);let x=l.slice(u,u+E);x.forEach(($,O)=>{let _=C("div.pg-l");if(g&&_.append(C("span.td",{},String(u+O+1).padStart(6)+" ")),p&&p.test($.replace(/\x1b\[[\d;]*m/g,""))){let j=$.replace(/\x1b\[[\d;]*m/g,""),T,z=new RegExp(p.source,"gi"),v=0;for(;(T=z.exec(j))&&T[0];)_.append(j.slice(v,T.index),C("mark",{},T[0])),v=z.lastIndex;_.append(j.slice(v))}else _.append(nn($||" "));a.append(_)});for(let $=x.length;$<E;$++)a.append(C("div.pg-l.tK",{},"~"));let A=u>=y();ie(d).append(c!=null?c+"▏":f?C("span.tv",{},f):C("span.tv",{},o?` ${n} line ${u+1}${A?" (END)":""} (q to quit, / to search) `:A?"(END)":u===0?n:`${n} ${Math.round((u+E)/l.length*100)}%`)),c==null&&!f&&!o&&!A&&d.append(C("span.td",{},"  space next page   / search   q quit")),f=""},w=(E,x)=>{for(let A=E;A>=0&&A<l.length;A+=x)if(p.test(l[A].replace(/\x1b\[[\d;]*m/g,""))){u=A,b();return}f="Pattern not found  (press RETURN)",b()};return i.addEventListener("wheel",E=>{u+=Math.sign(E.deltaY)*3,b()},{passive:!0}),{resize:b,key:E=>{let x=E.key;if(x.length>1&&/^(Shift|Control|Alt|Meta|CapsLock)$/.test(x)||E.metaKey)return!1;if(c!=null){if(x==="Enter"){let $=c.slice(1),O=c[0];if(c=null,O==="/"&&$){try{p=new RegExp($,"i")}catch{p=new RegExp($.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i")}h?.set("pager-search"),w(u+(p.test(l[u]??"")?1:0),1);return}if(O===":"&&$==="q")return r();b()}else x==="Escape"?(c=null,b()):x==="Backspace"?(c=c.length>1?c.slice(0,-1):null,b()):x.length===1&&!E.ctrlKey&&(c+=x,b());return}let A=m();if(x==="q"||x==="Q"||E.ctrlKey&&x==="c")return h?.set("pager-quit"),r();if(x===" "||x==="f"||x==="PageDown")u+=A-1,h?.set("pager-page");else if(x==="b"||x==="PageUp")u-=A-1;else if(x==="d")u+=A>>1;else if(x==="u")u-=A>>1;else if(x==="j"||x==="ArrowDown"||x==="Enter")u++;else if(x==="k"||x==="ArrowUp")u--;else if(x==="g"||x==="Home")u=0;else if(x==="G"||x==="End")u=y(),h?.set("pager-end");else if(x==="/")c="/";else if(x===":")c=":";else{if(x==="n"&&p)return w(u+1,1);if(x==="N"&&p)return w(u-1,-1);if(x==="h")f="space/b: page  j/k: line  g/G: top/end  /word: search  n/N: next/previous  q: quit";else return!1}b()}}})}nano(t,n,s){let o=s.vfs,i=s.who,r="",l=!0,a="";if(t)try{r=o.read(t,i),l=!1,this.sh.note("read",t)}catch(d){d.code!=="ENOENT"&&(a=d.message)}return this.full((d,u)=>{let c=n??"",p="",f=null,g=C("div.na-h"),m=C("textarea.na-e",{spellcheck:!1,value:r,ariaLabel:"nano editor"}),h=C("div.na-m"),y=C("div.na-a",{hidden:!0}),b=C("div.na-f");m.setAttribute("autocorrect","off"),m.setAttribute("autocapitalize","off"),d.classList.add("nano"),d.append(g,m,h,y,b);let w=r,E=()=>m.value!==w,x=D=>{ie(h),D&&h.append(C("span.tv",{},`[ ${D} ]`))},A=()=>{ie(g).append(C("span",{},"  GNU nano 7.2"),C("span",{},c||"New Buffer"),C("span",{},E()?"Modified  ":""))},$=D=>D.replace("^","").toLowerCase(),O=D=>{ie(b).append(...D.map(([M,W])=>C("button",{type:"button",tabIndex:-1,onPointerdown:K=>{K.preventDefault(),P($(M))}},C("b",{},M)," "+W)))},_=[["^G","Help"],["^O","Write Out"],["^W","Where Is"],["^K","Cut"],["^X","Exit"],["^R","Read File"],["^\\","Replace"],["^U","Paste"],["^C","Location"],["^/","Go To Line"]];O(_);let j=(D,M,W,K)=>{f={cb:K,keys:W},y.hidden=!1,ie(y).append(C("span",{},D));let N=null;M!=null&&(N=C("input",{value:M,spellcheck:!1,ariaLabel:D}),y.append(N),N.focus(),N.select(),N.addEventListener("keydown",I=>{if(I.stopPropagation(),I.key==="Enter"){I.preventDefault();let q=N.value;T(),K(q)}else(I.key==="Escape"||I.ctrlKey&&I.key.toLowerCase()==="c")&&(I.preventDefault(),T(),x("Cancelled"))})),O(W)},T=()=>{f=null,y.hidden=!0,O(_),m.focus()},z=D=>j("File Name to Write: ",c,[["^C","Cancel"]],M=>{if(!M)return x("Cancelled");let W=this.sh.abs(M);try{let K=m.value;K&&!K.endsWith(`
`)&&(K+=`
`),o.write(W,K,i),w=m.value=K,c=M,this.sh.note("wrote",W),this.ctx.state?.set("nano-saved"),x(`Wrote ${K.split(`
`).length-1} lines`),A(),D?.()}catch(K){x(`Error writing ${M}: ${K.message}`),Ae("bad")}}),v=()=>{let D=m.selectionStart,M=m.value,W=M.lastIndexOf(`
`,D-1)+1,K=M.indexOf(`
`,D);return K<0?K=M.length:K++,[W,K]},S=-1,P=D=>{if(f){if(D==="c")T(),x("Cancelled");else if(f.yn){let M=f.yn;D==="y"?(T(),M(!0)):D==="n"&&(T(),M(!1))}return}if(D==="x"){if(!E())return u();j("Save modified buffer? ",null,[["Y","Yes"],["N","No"],["^C","Cancel"]],null),f.yn=M=>M?z(u):u();return}if(D==="o")return z();if(D==="k"){let[M,W]=v(),K=m.value.slice(M,W);p=S===M?p+K:K,S=M,m.setRangeText("",M,W,"start"),A();return}if(D==="u"){m.setRangeText(p,m.selectionStart,m.selectionEnd,"end"),A();return}if(D==="w")return j("Search: ",this.lastS??"",[["^C","Cancel"]],M=>{this.lastS=M;let W=m.value.toLowerCase(),K=W.indexOf(M.toLowerCase(),m.selectionEnd);if(K<0&&(K=W.indexOf(M.toLowerCase())),K<0)return x(`"${M}" not found`);m.setSelectionRange(K,K+M.length);let N=W.slice(0,K).split(`
`).length;m.scrollTop=Math.max(0,(N-5)*(this.lh??19)),this.ctx.state?.set("nano-search")});if(D==="\\")return j("Search (to replace): ","",[["^C","Cancel"]],M=>M&&j(`Replace "${M}" with: `,"",[["^C","Cancel"]],W=>{let K=m.value.split(M).length-1;m.value=m.value.split(M).join(W),x(`Replaced ${K} occurrence${K===1?"":"s"}`),A()}));if(D==="/"||D==="_")return j("Enter line number: ","",[["^C","Cancel"]],M=>{let W=m.value.split(`
`),K=Math.max(1,Math.min(W.length,+M||1)),N=W.slice(0,K-1).join(`
`).length+(K>1?1:0);m.setSelectionRange(N,N)});if(D==="c"){let M=m.value.slice(0,m.selectionStart).split(`
`);return x(`line ${M.length}/${m.value.split(`
`).length}, col ${M.at(-1).length+1}`)}if(D==="g")return x("Type to edit. ^O saves, ^X exits. ^ means the Ctrl key");if(D==="r")return x("Read File is not part of this simulation")};return m.addEventListener("keydown",D=>{D.stopPropagation();let M=D.key.toLowerCase(),W={f1:"g",f2:"x",f3:"o",f6:"w",f9:"k",f10:"u"}[M];if(f?.yn){D.preventDefault(),P((D.ctrlKey,M));return}if(D.ctrlKey&&!D.metaKey&&!D.altKey&&/^[xokuwgcr\\/_]$/.test(M)||W){D.preventDefault(),P(W??M);return}D.key==="Tab"&&(D.preventDefault(),m.setRangeText("	",m.selectionStart,m.selectionEnd,"end")),S=M==="k"?S:-1}),m.addEventListener("input",()=>{A(),x("")}),A(),x(a?`Error reading ${n}: ${a}`:l?t?"New File":"Welcome to nano. For basic help, type Ctrl+G.":`Read ${r.split(`
`).length-1} lines${o.can(o.get(t),"w",i)?"":" (Warning: no write permission)"}`),setTimeout(()=>{m.focus(),m.setSelectionRange(0,0)},0),this.editing=E,{key:()=>!1}}).finally(()=>{this.editing=null})}vim(t,n,s){let o=s.vfs,i=s.who,r="",l=!0;if(t)try{r=o.read(t,i),l=!1,this.sh.note("read",t)}catch(a){if(a.code!=="ENOENT")return this.write(`"${n}" ${a.message}
`),Promise.resolve()}return this.full((a,d)=>{let u=r.replace(/\n$/,"").split(`
`),c=0,p=0,f=0,g="n",m="",h="",y=t?`"${n}" ${l?"[New]":`${u.length}L, ${r.length}B`}`:"",b={t:[],line:!0},w=[],E=[],x=null,A=!1,$=!1,O=n,_=0,j=this.ctx.state;j?.set("vim-open");let T=C("pre.vi"),z=C("div.vi-b");a.append(T,z),t||(u=[""]);let v=()=>{w.push([u.slice(),c,p]),E=[],$=!0},S=()=>u[p]??"",P=()=>{p=Math.max(0,Math.min(u.length-1,p)),c=Math.max(0,Math.min(S().length-(g==="i"?0:1),c)),c<0&&(c=0)},D=()=>{P();let R=Math.max(3,Math.floor(T.clientHeight/(this.lh||19)));p<f&&(f=p),p>=f+R&&(f=p-R+1),ie(T);for(let L=0;L<R;L++){let F=f+L,B=C("div.pg-l");if(F>=u.length){B.append(C("span.tb.tfb",{class:"tb tblue"},"~")),T.append(B);continue}A&&B.append(C("span.ty",{},String(F+1).padStart(3)+" "));let U=u[F],Y=g==="v"&&F>=Math.min(_,p)&&F<=Math.max(_,p);if(F===p)B.append(U.slice(0,c),C("i.caret",{class:g==="i"?"thin":""},U[c]??" "),U.slice(c+1));else if(x&&x.test(U)){let Z=0,re,le=new RegExp(x.source,"g");for(;(re=le.exec(U))&&re[0];)B.append(U.slice(Z,re.index),C("mark",{},re[0])),Z=le.lastIndex;B.append(U.slice(Z))}else B.append(U||" ");Y&&B.classList.add("tv"),T.append(B)}ie(z).append(C("span",{},g===":"?m+"▏":g==="i"?C("b",{},"-- INSERT --"):g==="v"?C("b",{},"-- VISUAL LINE --"):y),C("span",{},`${h}   ${p+1},${c+1}   ${u.length<=R?"All":f===0?"Top":f+R>=u.length?"Bot":Math.round(f/(u.length-R)*100)+"%"}`))},M=R=>{let L=R?this.sh.abs(R):t&&O===n?t:O?this.sh.abs(O):null;if(!L)return y="E32: No file name",!1;try{let F=u.join(`
`)+`
`;return o.write(L,F,i),this.sh.note("wrote",L),R&&!O&&(O=R),$=!1,y=`"${R??O}" ${u.length}L, ${F.length}B written`,j?.set("vim-saved"),!0}catch{return y=`"${R??O}" E212: Can't open file for writing`,!1}},W=R=>{if(x){for(let L=1;L<=u.length+1;L++){let F=(p+R*L+u.length*4)%u.length,B=x.exec(u[F]);if(B){(R>0&&F<=p||R<0&&F>=p)&&(y=`search hit ${R>0?"BOTTOM, continuing at TOP":"TOP, continuing at BOTTOM"}`),p=F,c=B.index,j?.set("vim-search");return}}y=`E486: Pattern not found: ${x.source}`}},K=()=>{let R=m.slice(1),L=m[0];if(g="n",m="",L==="/"||L==="?"){if(R){try{x=new RegExp(R)}catch{x=null,y="E486: Pattern not found: "+R;return}let B=x.exec(S().slice(c+1));B&&L==="/"?(c+=B.index+1,j?.set("vim-search")):W(L==="/"?1:-1)}return}let F;if(/^\d+$/.test(R)){p=+R-1,c=0;return}if(R==="$"){p=u.length-1;return}if(F=/^w(?:rite)?(!)?(?:\s+(\S+))?$/.exec(R)){M(F[2]);return}if(/^(wq|x|wq!|x!)$/.test(R))return!(R[0]==="w"||$)||M()?(j?.set("vim-quit"),d()):void 0;if(R==="q"||R==="qa"){if($){y="E37: No write since last change (add ! to override)",Ae("tick");return}return j?.set("vim-quit"),d()}if(R==="q!"||R==="qa!")return j?.set("vim-quit"),j?.set("vim-force"),d();if(/^(set )?nu(mber)?$|^set nu$/.test(R)){A=!0;return}if(/^set no(nu|number)$/.test(R)){A=!1;return}if(/^noh/.test(R)){x=null;return}if(F=/^(%|\d+,\d+|\d+,\$)?s\/((?:\\.|[^/])*)\/((?:\\.|[^/])*)(?:\/([gi]*))?$/.exec(R)){let B=p,U=p;if(F[1]==="%")B=0,U=u.length-1;else if(F[1]){let[le,$e]=F[1].split(",");B=le-1,U=$e==="$"?u.length-1:$e-1}let Y;try{Y=new RegExp(F[2],"g"+(F[4]?.includes("i")?"i":""))}catch{y="E486: bad pattern";return}v();let Z=0,re=0;for(let le=B;le<=U&&le<u.length;le++){let $e=0;u[le]=u[le].replace(Y,rn=>$e&&!F[4]?.includes("g")?rn:($e++,F[3].replace(/\\(.)/g,"$1").replace(/&/g,rn))),$e&&(Z+=$e,re++,p=le)}y=Z?`${Z} substitution${Z>1?"s":""} on ${re} line${re>1?"s":""}`:`E486: Pattern not found: ${F[2]}`,Z&&j?.set("vim-sub");return}if(R==="help"||R==="h"){y="i insert  Esc normal  :w save  :q quit  :wq both  :q! discard";return}R&&(y=`E492: Not an editor command: ${R}`)},N=R=>{if(R>0){let L=/^(\w+|[^\w\s]+)?\s*/.exec(S().slice(c));c+L[0].length>=S().length&&p<u.length-1?(p++,c=/^\s*/.exec(S())[0].length):c+=L[0].length||1}else{c===0&&p>0&&(p--,c=S().length);let L=/(\w+|[^\w\s]+)\s*$/.exec(S().slice(0,c));c=L?L.index:0}},I=(R,L)=>{if(y="",L&&R==="r"){let Z=E.pop();Z?(w.push([u.slice(),c,p]),[u,c,p]=Z):y="Already at newest change";return}if(L&&(R==="d"||R==="f")){p+=12;return}if(L&&(R==="u"||R==="b")){p-=12;return}if(L&&R==="c"){h="",y="Type  :q!  and press <Enter> to abandon all changes and exit Vim";return}if(L)return;if(/[1-9]/.test(R)||R==="0"&&/\d$/.test(h)){h+=R;return}let F=/^(\d*)(.*)$/.exec(h),B=+(F[1]||1),U=F[2],Y=()=>{g="i",j?.set("vim-insert")};if(h="",U){if(U==="g"){R==="g"&&(p=F[1]?B-1:0,c=0);return}if(U==="r"){R.length===1&&(v(),u[p]=S().slice(0,c)+R+S().slice(c+1));return}if(U==="Z")return R==="Z"?($&&M(),d()):R==="Q"?d():void 0;let Z=(re,le)=>{v();let $e=S();b={t:[$e.slice(re,le)],line:!1},U!=="y"&&(u[p]=$e.slice(0,re)+$e.slice(le),c=re),U==="c"&&Y(),j?.set("vim-"+U)};if(R===U){v(),b={t:u.slice(p,p+B),line:!0},U==="d"&&(u.splice(p,B),u.length||(u=[""]),B>2&&(y=`${B} fewer lines`)),U==="c"&&(u.splice(p,B,""),c=0,Y()),U==="y"&&B>2&&(y=`${B} lines yanked`),j?.set("vim-"+U+U);return}if(R==="w"||R==="e"){let re=(R==="w"&&U!=="c"?/^(\w+|[^\w\s]+)?\s*/:/^\s*(\w+|[^\w\s]+)?/).exec(S().slice(c));Z(c,c+(re[0].length||1));return}if(R==="$")return Z(c,S().length);if(R==="0")return Z(0,c);if(R==="G"&&U==="d"){v(),b={t:u.splice(p),line:!0},u.length||(u=[""]);return}return}switch(R){case"h":case"ArrowLeft":case"Backspace":c-=B;break;case"l":case"ArrowRight":case" ":c+=B;break;case"j":case"ArrowDown":case"Enter":p+=B;break;case"k":case"ArrowUp":p-=B;break;case"w":for(let Z=0;Z<B;Z++)N(1);break;case"b":for(let Z=0;Z<B;Z++)N(-1);break;case"e":{let Z=/^.\s*(\w+|[^\w\s]+)/.exec(S().slice(c));Z&&(c+=Z[0].length-1);break}case"0":case"Home":c=0;break;case"^":c=/^\s*/.exec(S())[0].length;break;case"$":case"End":c=S().length;break;case"G":p=F[1]?B-1:u.length-1;break;case"g":case"d":case"y":case"c":case"r":case"Z":h=(F[1]||"")+R;break;case"i":Y(),w.length,v();break;case"a":v(),g="i",c=Math.min(S().length,c+1),Y();break;case"I":v(),c=/^\s*/.exec(S())[0].length,Y();break;case"A":v(),Y(),c=S().length;break;case"o":v(),u.splice(p+1,0,""),p++,c=0,Y();break;case"O":v(),u.splice(p,0,""),c=0,Y();break;case"x":case"Delete":v(),b={t:[S().slice(c,c+B)],line:!1},u[p]=S().slice(0,c)+S().slice(c+B),j?.set("vim-x");break;case"D":v(),b={t:[S().slice(c)],line:!1},u[p]=S().slice(0,c);break;case"C":v(),u[p]=S().slice(0,c),Y();break;case"J":p<u.length-1&&(v(),u[p]=S()+" "+u.splice(p+1,1)[0].trim());break;case"p":case"P":if(b.t.length){v();for(let Z=0;Z<B;Z++)if(b.line)u.splice(R==="p"?p+1:p,0,...b.t),R==="p"&&p++,c=0;else{let re=R==="p"?c+1:c;u[p]=S().slice(0,re)+b.t[0]+S().slice(re),c=re+b.t[0].length-1}j?.set("vim-p")}break;case"u":{let Z=w.pop();Z?(E.push([u.slice(),c,p]),[u,c,p]=Z,y="1 change; before #1",j?.set("vim-u")):y="Already at oldest change";break}case":":case"/":case"?":g=":",m=R;break;case"n":W(1);break;case"N":W(-1);break;case"V":case"v":g="v",_=p;break;case"Escape":x=null;break}},q=R=>{for(let L of R)if(L===`
`){let F=S();u[p]=F.slice(0,c),u.splice(p+1,0,F.slice(c)),p++,c=0}else u[p]=S().slice(0,c)+L+S().slice(c),c++;$=!0};return a.addEventListener("wheel",R=>{p+=Math.sign(R.deltaY)*3,D()},{passive:!0}),this.editing=()=>$,{resize:D,paste:R=>{g==="i"&&(q(R.replace(/\r/g,"")),D())},text:R=>{g==="i"&&(q(R),D())},key:R=>{let L=R.key;if(/^(Shift|Control|Alt|Meta|CapsLock|Dead|Process|Unidentified)$/.test(L)||R.metaKey||R.isComposing)return!1;let F=R.ctrlKey;if(g==="i")if(L==="Escape"||F&&(L==="["||L==="c"))g="n",c--,j?.set("vim-esc");else if(L==="Enter")q(`
`);else if(L==="Backspace"){if(c>0)u[p]=S().slice(0,c-1)+S().slice(c),c--;else if(p>0){let B=u.splice(p,1)[0];p--,c=S().length,u[p]+=B}$=!0}else if(L==="Delete")u[p]=S().slice(0,c)+S().slice(c+1);else if(L==="Tab")q("    ");else if(L==="ArrowLeft")c--;else if(L==="ArrowRight")c++;else if(L==="ArrowUp")p--;else if(L==="ArrowDown")p++;else if(L==="Home")c=0;else if(L==="End")c=S().length;else if(L.length===1&&!F)q(L);else return!1;else if(g===":")if(L==="Enter"){if(K()===void 0&&!a.isConnected)return}else if(L==="Escape")g="n",m="";else if(L==="Backspace")m=m.slice(0,-1),m||(g="n");else if(L.length===1&&!F)m+=L;else return!1;else if(g==="v")if(L==="Escape"||L==="V"||L==="v")g="n";else if(L==="j"||L==="ArrowDown")p++;else if(L==="k"||L==="ArrowUp")p--;else if(L==="G")p=u.length-1;else if("dyx".includes(L)){let B=Math.min(_,p),U=Math.max(_,p);v(),b={t:u.slice(B,U+1),line:!0},L!=="y"&&(u.splice(B,U-B+1),u.length||(u=[""])),y=`${U-B+1} lines ${L==="y"?"yanked":"deleted"}`,p=B,g="n"}else return!1;else I(L,F);a.isConnected&&D()}}}).finally(()=>{this.editing=null})}top(t){return this.full((n,s)=>{let o=C("pre.pg.top");n.append(o);let i="cpu",r=null,l="",a=()=>{if(!n.isConnected)return;this.sh.procs.tick();let c=Math.max(4,Math.floor(o.clientHeight/(this.lh||19))-8);ie(o).append(nn(Dt(t,c,i).replace(/\n\n/,`
${r!=null?"PID to signal/kill [default pid = 1184] "+r+"▏":l}
`)))},d=()=>{clearInterval(u),s()},u=setInterval(a,1400);return this.ctx.state?.set("top"),{resize:a,key:c=>{let p=c.key;if(r!=null){if(p==="Enter"){let f=this.sh.procs.kill(+r,15,t.who);l=f==="ok"?"":f==="EPERM"?" Failed signal pid "+r+": Operation not permitted":" Invalid PID",f==="ok"&&this.sh.note("killed",+r,15),r=null}else p==="Backspace"?r=r.slice(0,-1):p==="Escape"?r=null:/\d/.test(p)&&(r+=p);a();return}if(p==="q"||c.ctrlKey&&p==="c")return d();if(p==="M")i="mem",this.ctx.state?.set("top-mem");else if(p==="P")i="cpu";else if(p==="k")r="";else if(p==="h")l=" q quit   M sort by memory   P sort by CPU   k kill";else return!1;a()}}})}train(){return this.full((t,n)=>{let s=["      ====        ________                ___________ ","  _D _|  |_______/        \\__I_I_____===__|_________| ","   |(_)---  |   H\\________/ |   |        =|___ ___|   ","   /     |  |   H  |  |     |   |         ||_| |_||   ","  |      |  |   H  |__--------------------| [___] |   ","  | ________|___H__/__|_____/[][]~\\_______|       |   ","  |/ |   |-----------I_____I [][] []  D   |=======|__ ","__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__ "," |/-=|___|=    ||    ||    ||    |_____/~\\___/        ","  \\_/      \\O=====O=====O=====O/      \\_/            "],o=C("pre.pg.train");t.append(o);let i=this.cols,r=0,l=setInterval(()=>{i-=2,r++;let a=["   (@@) (  ) (@)  ( )  @@    ()    @","  (   )   (@@@@)   (    )    (@@@)"][(r>>3)%2];o.textContent=`

`+[a,...s].map(d=>(i>=0?" ".repeat(i)+d:d.slice(-i)).slice(0,this.cols)).join(`
`),i<-56&&(clearInterval(l),n())},ln()?12:45);return{key:()=>{}}})}matrix(){return this.full((t,n)=>{let s=C("canvas.mx");t.append(s);let o=s.getContext("2d"),i,r,l,a=()=>{i=s.width=t.clientWidth,r=s.height=t.clientHeight,l=Array.from({length:Math.ceil(i/14)},()=>Math.random()*-40)};a();let d=setInterval(()=>{o.fillStyle="rgba(8,13,11,.16)",o.fillRect(0,0,i,r),o.font="14px JetBrains Mono,monospace",l.forEach((u,c)=>{let p=String.fromCharCode(33+Math.random()*90);o.fillStyle=Math.random()<.05?"#eafff2":"#34e27a",o.fillText(p,c*14,u*16),l[c]=u*16>r&&Math.random()>.95?0:u+1})},55);return{resize:a,key:u=>{(u.key==="q"||u.key==="Escape"||u.ctrlKey)&&(clearInterval(d),n())}}})}meltdown(){return this.full((t,n)=>{t.classList.add("melt");let s=C("pre.pg");t.append(s);let o=["removed '/boot/vmlinuz-6.8.0-49-generic'","removed '/etc/passwd'","removed '/home/learner/every photo you ever took'","removed '/usr/bin/ls'","removed '/usr/bin/rm'","","Kernel panic - not syncing: someone typed the thing","","...","","Just kidding. This computer is simulated, so everything is still here.","On a real server, that was the whole server.","","Rule: read every rm command twice, and check where / and * are.","","Press any key to get your shell back."],i=0,r=setInterval(()=>{s.append(o[i++]+`
`),i>=o.length&&clearInterval(r)},170);return this.ctx.state?.note("egg","rmroot"),{key:()=>{i>=o.length&&n()}}})}close(){this.dead=!0,this.ro.disconnect(),document.removeEventListener("selectionchange",this.sel),this.sh.job?.interrupt()}},gr={title:"Terminal",w:860,h:520,min:[340,200],desc:"command line shell bash",create:Qs()};function Qs(e,t){return(n,s)=>{let o=new sn(n,s,typeof e=="function"?e(s):e),i=s.machine;return i.term=o,o.ta.addEventListener("focus",()=>{i.term=o,e&&(i.sh=o.sh)}),{term:o,open:r=>r?.type&&o.type(r.type),mounted:()=>o.ta.focus(),canClose:()=>!(o.editing?.()&&!confirm("There are unsaved changes in the editor. Close the terminal anyway?")),close:()=>{o.close(),i.term===o&&(i.term=null)},title:t?t(i):`${i.user}@${i.host}`}}}var ce="/C/$Recycle.Bin",eo=e=>e==="/C"?"C:\\":e.replace(/^\/C/,"C:").replace(/\//g,"\\"),to=(e,t)=>e.skin==="ws"?eo(t):t,no={exe:"Application",txt:"Text file",md:"Markdown file",log:"Log file",csv:"CSV file",pdf:"PDF document",jpg:"JPEG image",png:"PNG image",zip:"Zip archive",gz:"Gzip archive",sh:"Shell script",docx:"Document",xlsx:"Spreadsheet",conf:"Config file",url:"Internet shortcut",html:"Web page",dll:"System library",db:"Database",php:"PHP script",lnk:"Shortcut"},on=(e,t)=>t.t==="d"?"Folder":t.t==="l"?"Link":no[(/\.(\w+)$/.exec(e)?.[1]??"").toLowerCase()]??(t.mode&73?"Program":"File"),Ee=null,xr={title:"Files",w:820,h:500,min:[340,240],single:!1,desc:"folders explorer",create(e,t){let n=t.machine,s=n.vfs,o=n.skin==="ws",i=n.kind==="win",r=()=>i?n.token(n.user,!1):{name:n.user,...n.users[n.user]},l=([N,I])=>g||!(N.startsWith(".")&&!i||i&&/[HS]/.test(I.attr??"")),a=t.args?.path??n.home,d=null,u=[],c=[],p="list",f=["name",1],g=!1,m=t.state,h=C("div.f-crumbs"),y=C("div.f-list",{tabIndex:0,"data-focus":"",role:"grid",ariaLabel:"Files"}),b=C("nav.f-side"),w=C("div.f-foot");y.dataset.focus="";let E=(N,I,q)=>C("button.ib",{type:"button",ariaLabel:I,title:I,onClick:q},qe(N)),x=E("back","Back",()=>{u.length&&(c.push(a),a=u.pop(),M())}),A=E("fwd","Forward",()=>{c.length&&(u.push(a),a=c.pop(),M())}),$=E("up","Up one folder",()=>_(fe(a)));e.append(C("div.f-top",{},x,A,$,h,E("grid","Switch view",()=>{p=p==="list"?"grid":"list",M()}),(!o||i)&&C("button.ib",{type:"button",title:"Show hidden files",ariaLabel:"Show hidden files",onClick:N=>{g=!g,N.currentTarget.classList.toggle("on",g),m?.set("files.hidden"),M()}},".*")),C("div.f-main",{},b,y),w);let O=(N,I)=>{Ae("bad"),t.desk.notify(I,N instanceof ge?N.message+".":String(N),{icon:"files",kind:"bad"})},_=N=>{try{s.list(N,r())}catch(I){return O(I,`Cannot open ${te(N)}`)}N!==a&&(u.push(a),c=[],a=N,d=null,m?.note("listed",N),M(!0))},j=N=>{let I=X(N,a),q=s.tryGet(I);if(!q)return;if(q.t==="d")return _(I);if(a===ce)return t.desk.notify("This file is in the recycle bin","Restore it first. Right-click the file and choose Restore.",{icon:"bin"});if(/\.url$/.test(N)){let L=/https?:\/\/\S+/.exec(q.data)?.[0];m?.note("open-link",L);return}let R=Object.entries(n.assoc??{}).find(([L])=>I.toLowerCase().endsWith(L));if(R)return t.desk.open(R[1],{path:I});if(q.bin)return/\.(jpe?g|png)$/i.test(N)?t.desk.notify(N,"Pictures are not drawn in this lab. You can still look at the raw bytes.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:I})}}):t.desk.notify(`Cannot open ${N}`,"No app here can show this file as text.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:I})}});try{s.read(I,r()),t.desk.open("editor",{path:I})}catch(L){O(L,`Cannot open ${N}`)}},T={rename:N=>{let I=[...y.querySelectorAll("[data-n]")].find(F=>F.dataset.n===N),q=I?.querySelector(".f-n");if(!q)return;let R=C("input.f-ren",{value:N,ariaLabel:"New name",onKeydown:F=>{F.stopPropagation(),F.key==="Enter"&&R.blur(),F.key==="Escape"&&(R.value=N,R.blur())},onBlur:()=>{let F=R.value.trim();if(F&&F!==N&&!F.includes("/"))try{if(s.exists(X(F,a)))throw new ge("EEXIST");s.move(X(N,a),X(F,a),r()),d=F}catch(B){O(B,`Cannot rename ${N}`)}M()}});q.replaceWith(R),R.focus();let L=N.lastIndexOf(".");R.setSelectionRange(0,L>0?L:N.length)},del:N=>{let I=X(N,a);try{o&&a!==ce?(s.move(I,ce+"/"+N,r()),(n.binFrom??={})[N]=I,m?.note("file-binned",I)):(s.remove(I,r(),{recursive:!0}),m?.note("file-deleted",I)),d=null}catch(q){O(q,`Cannot delete ${N}`)}},restore:N=>{try{s.move(ce+"/"+N,n.binFrom?.[N]??n.home+"/"+N,r())}catch(I){O(I,`Cannot restore ${N}`)}},paste:()=>{if(!Ee)return;let N=te(Ee.path),I=X(N,a);s.exists(I)&&(I=X(N.replace(/(\.[^.]+)?$/," (copy)$1"),a));try{Ee.cut?s.move(Ee.path,I,r()):s.copy(Ee.path,I,r()),Ee.cut&&(Ee=null)}catch(q){O(q,"Cannot paste")}},mk:N=>{let I=N?"New folder":"New file.txt",q=2;for(;s.exists(X(I,a));)I=N?`New folder ${q++}`:`New file ${q++}.txt`;try{N?s.mkdir(X(I,a),r()):s.write(X(I,a),"",r()),M(),T.rename(I)}catch(R){O(R,"Cannot create it here")}}},z=N=>{let I=X(N,a),q=s.tryGet(I,{follow:!1});if(!q)return;m?.note("props",I),m?.set("props:"+I);let R=s.size(q),L=[["Type",on(N,q)],["Detected as",q.t==="f"?wn(q).split(",")[0]:"-"],["Location",to(n,a)],["Size",`${de(R)} (${R.toLocaleString("en")} bytes)`],["Modified",Q("%e %b %Y, %H:%M",q.m)],...i?[["Owner",q.acl2?.o??"-"],["Attributes",[...q.attr??""].map(B=>({R:"Read-only",H:"Hidden",S:"System",A:"Archive"})[B]).join(", ")||"-"],["Publisher",q.pub??(/\.exe$/i.test(N)?"Unknown (not signed)":"-")],["Permissions",C("ul.f-acl",{},(q.acl2?.L??[]).map(B=>C("li",{},`${B.w.replace(/^.*\\/,"")}: ${B.a?"":"DENY "}${{F:"Full control",M:"Modify",RX:"Read and run",R:"Read",W:"Write"}[B.r]??B.r}${B.i?" (inherited)":""}`)))],...q.ads?.["Zone.Identifier"]?[["Security",C("div",{},"This file came from another computer. ",C("button.btn.sm",{type:"button",onClick:()=>{delete q.ads["Zone.Identifier"],m?.note("unblocked",I),m?.set("unblocked",I),F.remove()}},"Unblock"))]]:[]]:o?[["Owner",q.u],["Publisher",q.pub??(/\.exe$/i.test(N)?"Unknown (not signed)":"-")]]:[["Owner",`${q.u} : ${q.g}`],["Permissions",`${Ne(q)}  (${st(q)})`],["Inode",q.ino]]],F=C("div.f-props",{role:"dialog",ariaLabel:"Properties"},C("div.f-ph",{},Ke(N,q,40),C("b",{},N),C("button.ib",{type:"button",ariaLabel:"Close",onClick:()=>F.remove()},qe("close",16))),C("dl",{},L.map(([B,U])=>[C("dt",{},B),C("dd",{},U)])));e.querySelector(".f-props")?.remove(),e.append(F),kt(F,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:150}),F.querySelector("button").focus()},v=(N,I)=>{if(N.preventDefault(),N.stopPropagation(),I){S(I);let q=X(I,a),R=s.tryGet(q,{follow:!1});t.desk.menu(N,a===ce?[{label:"Restore",run:()=>T.restore(I)},{label:"Delete for good",danger:!0,run:()=>T.del(I)},null,{label:"Properties",run:()=>z(I)}]:[{label:"Open",run:()=>j(I)},R.t==="f"&&t.desk.apps.includes("hex")?{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:q})}:null,null,{label:"Cut",run:()=>{Ee={path:q,cut:!0}}},{label:"Copy",run:()=>{Ee={path:q}}},{label:"Rename",run:()=>T.rename(I)},{label:"Delete",danger:!0,run:()=>T.del(I)},null,{label:"Properties",run:()=>z(I)}].filter((L,F,B)=>L||B[F-1]))}else t.desk.menu(N,a===ce?[{label:"Empty recycle bin",danger:!0,off:!s.list(ce).length,run:()=>{for(let[q]of s.list(ce))m?.note("file-deleted",n.binFrom?.[q]??q),s.remove(ce+"/"+q,null,{recursive:!0});m?.set("bin-emptied"),Ae("close")}}]:[{label:"New folder",run:()=>T.mk(!0)},{label:"New text file",run:()=>T.mk(!1)},{label:"Paste",off:!Ee,run:T.paste},null,{label:"Refresh",run:()=>M()}])},S=N=>{d=N;for(let I of y.querySelectorAll("[data-n]")){let q=I.dataset.n===N;I.classList.toggle("sel",q),I.setAttribute("aria-selected",q)}P()},P=()=>{let N=0;try{N=s.list(a,r()).filter(l).length}catch{}let I=d&&s.tryGet(X(d,a));ie(w).append(C("span",{},`${N} item${N===1?"":"s"}`),I?C("span",{},`${d}${I.t==="f"?"  "+de(s.size(I))+(s.size(I)<1024?" B":""):""}`):"",a===ce&&N?C("button.btn.sm",{type:"button",onClick:()=>{for(let[q]of s.list(ce))m?.note("file-deleted",n.binFrom?.[q]??q),s.remove(ce+"/"+q,null,{recursive:!0});m?.set("bin-emptied"),Ae("close")}},"Empty recycle bin"):"")},D=(N,I,q)=>{if(dn())return;let R=null,L=null;un(q,{threshold:7,start:()=>{R=C("div.f-ghost",{},Ke(N,s.get(X(N,a)),28),N),document.body.append(R),I.classList.add("ghosted")},move:(F,B,U)=>{R.style.transform=`translate(${U.clientX+10}px,${U.clientY+8}px)`,document.querySelector(".shield").style.pointerEvents="none";let Y=document.elementFromPoint(U.clientX,U.clientY)?.closest("[data-drop]");document.querySelector(".shield").style.pointerEvents="",Y!==L&&(L?.classList.remove("drop"),L=Y&&Y.dataset.drop!==X(N,a)&&Y.dataset.drop!==a?Y:null,L?.classList.add("drop"))},end:(F,B)=>{if(I.classList.remove("ghosted"),R?.remove(),L?.classList.remove("drop"),B&&L){let U=L.dataset.drop;try{if(U===ce)return T.del(N);let Y=X(N,U);if(s.exists(Y))throw new ge("EEXIST");s.move(X(N,a),Y,r()),Ae("snap"),m?.note("dragged-file",Y),m?.set("files.dragged")}catch(Y){O(Y,`Cannot move ${N}`)}}}})},M=N=>{s.exists(a)||(a=n.home),x.disabled=!u.length,A.disabled=!c.length,$.disabled=a==="/"||o&&a==="/C",ie(h);let I=a.split("/").filter(Boolean),q=(U,Y)=>C("button.crumb",{type:"button","data-drop":Y,onClick:()=>_(Y)},U);o||h.append(q("/","/"));let R="";I.forEach((U,Y)=>{R+="/"+U,(Y||!o)&&h.append(Y?C("span.sep",{},qe("fwd",12)):""),h.append(q(o&&!Y?"C:":a===ce&&Y?"Recycle Bin":U,R))}),h.scrollLeft=1e4,ie(b).append(...(n.places??[]).filter(([,U])=>U===ce||s.exists(U)).map(([U,Y])=>C("button.f-pl",{type:"button",class:Y===a?"on":"","data-drop":Y,onClick:()=>_(Y)},Ke("x",{t:"d",mode:0},18),U)));let L=[],F=null;try{L=s.list(a,r())}catch(U){F=U}L=L.filter(l);let B={name:([U,Y])=>(Y.t==="d"?"0":"1")+U.toLowerCase(),date:([,U])=>U.m,type:([U,Y])=>on(U,Y),size:([,U])=>U.t==="d"?-1:s.size(U)}[f[0]];L.sort((U,Y)=>(B(U)<B(Y)?-1:B(U)>B(Y)?1:0)*f[1]),ie(y),y.className="f-list "+p,p==="list"&&y.append(C("div.f-head",{},[["name","Name"],["date","Modified"],["type","Type"],["size","Size"]].map(([U,Y])=>C("button",{type:"button",onClick:()=>{f=[U,f[0]===U?-f[1]:1],M()}},Y,f[0]===U?f[1]>0?" ▲":" ▼":"")))),F?y.append(C("p.f-empty",{},F.message)):L.length||y.append(C("p.f-empty",{},a===ce?"The recycle bin is empty":"This folder is empty"));for(let[U,Y]of L){let Z=X(U,a),re=C("div.f-row",{role:"row",class:U===d?"sel":"","data-n":U,"data-drop":Y.t==="d"?Z:null,onPointerdown:le=>{le.target.closest("input")||(S(U),D(U,re,le))},onDblclick:()=>j(U),onClick:le=>{le.pointerType==="touch"&&j(U)},onContextmenu:le=>v(le,U)},C("span.f-ic",{},Ke(U,Y,p==="grid"?44:22),Y.t==="l"?C("i.lnk",{},"↗"):""),C("span.f-n",{},U));p==="list"&&re.append(C("span.f-d",{},Q("%d/%m/%Y %H:%M",Y.m)),C("span.f-t",{},on(U,Y)),C("span.f-s",{},Y.t==="d"?"":de(s.size(Y))+(s.size(Y)<1024?" B":""))),y.append(re)}N&&kt(y,[{opacity:.3,transform:"translateX(10px)"},{opacity:1,transform:"none"}],{duration:160}),P(),t.setTitle?.(a===ce?"Recycle Bin":(I.at(-1)==="C"?"C:":I.at(-1))??"Files")};y.addEventListener("contextmenu",N=>{N.target.closest("[data-n]")||v(N,null)}),y.addEventListener("pointerdown",N=>{N.target.closest("[data-n],.f-head")||S(null)}),y.addEventListener("keydown",N=>{if(N.target!==y)return;let I=[...y.querySelectorAll("[data-n]")].map(L=>L.dataset.n),q=I.indexOf(d),R={ArrowDown:()=>S(I[Math.min(I.length-1,q+1)]),ArrowUp:()=>S(I[Math.max(0,q-1)]),Enter:()=>d&&j(d),Delete:()=>d&&T.del(d),F2:()=>d&&T.rename(d),Backspace:()=>!$.disabled&&_(fe(a))}[N.key];R&&I.length&&(R(),N.preventDefault(),y.querySelector(".sel")?.scrollIntoView({block:"nearest"}))});let W=0,K=s.on(()=>{cancelAnimationFrame(W),W=requestAnimationFrame(()=>{y.querySelector(".f-ren")||M()})});return M(),m?.note("listed",a),{close:K,open:N=>N.path&&_(N.path)}}};export{Pe as a,ut as b,ve as c,tt as d,Bo as e,Ho as f,Wo as g,Fe as h,zs as i,gr as j,Qs as k,to as l,xr as m,lo as n,cs as o,uo as p};
