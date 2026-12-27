import{d as bn,h as yn}from"./chunk.652SI2ZM.js";import{b as gn,g as wn}from"./chunk.J3BEDUXG.js";import{q as un,r as hn,t as vt,u as mn,v as kt,w as St}from"./chunk.N7H5A4HZ.js";import{h as ae}from"./chunk.VETGJKIC.js";import"./chunk.YSZ2G5TZ.js";import{D as xt,F as I,L as $t,O as pn,R as cn,S as fn,a as on,b as R,f as D,g as Ue,h as L,i as an,j as bt,k as B,l as M,m as yt,n as U,o as K,s as ln,z as dn}from"./chunk.JRXXL6UM.js";import{O as nn,P as sn,Q as rn}from"./chunk.FWJP3NID.js";import{c as en}from"./chunk.DF3AFTFZ.js";import{c as X}from"./chunk.Y46N7V44.js";import{p as tn}from"./chunk.YDQLU2OG.js";import{a as x,c as $e,d as W}from"./chunk.M2FWXG5W.js";import{c as ee}from"./chunk.E732FM75.js";import{b as N}from"./chunk.K36XF645.js";import{f as We,l as wt,m as Q,n as J}from"./chunk.X4O3IQDL.js";import{g as _,h as _e,i as re,m as ve}from"./chunk.BKQN23VG.js";import{c as Qt}from"./chunk.TRQ67A2D.js";import{a as dr}from"./chunk.YRWRVIO3.js";import"./chunk.JYSITELL.js";var xn=e=>String(e),He=(e,t)=>N("%F %T%:z",e,t);function Tt(e,t){let n=e.term,s=e.taps??=[];if(!s.length){let r=n.write.bind(n),o=e.run.bind(e);e.untap=()=>{n.write===i&&(n.write=r),delete e.run};let i=a=>{if(r(a),a)for(let l of[...s])l(a)};if(n.write=i,n.ask){let a=n.ask.bind(n);n.ask=async(l,p)=>{for(let g of[...s])g(l);let c=await a(l,p);for(let g of[...s])g((p?.secret?"":c??"")+`
`);return c}}e.run=a=>{let l=e.prompt();for(let p of[...s])p(l.raw??`${l.pre}${l.user}@${l.host}:${l.dir}${l.sym} ${a}
`);return o(a)}}return s.push(t),()=>{let r=s.indexOf(t);r>=0&&s.splice(r,1)}}async function $n(e){if(e.args[0]==="--version"||e.args[0]==="-V")return e.out(`script from util-linux 2.39.3
`),0;let[t,n]=J(e,"afqec:T:t:B:I:O:",{append:"a",flush:"f",quiet:"q",command:"c","command:":"c",return:"e","log-timing:":"T","log-out:":"O","log-io:":"B","timing:":"T"}),s=n[0]??t.O??"typescript",r=e.vfs,o=e.abs(s),i=e.sh.vars.TZ;if(n.length>1)throw new Q(`script: unexpected number of arguments
Try 'script --help' for more information.`);if(r.tryGet(o)?.t==="d")return e.err(`script: cannot open ${s}: Is a directory
`),1;let a=m=>r.write(o,m,e.who,{append:!0});t.a||r.write(o,"",e.who);let l=t.T?e.abs(t.T):null;l&&r.write(l,"",e.who);let p=e.sh.now(),c=m=>{if(!l)return;let w=e.sh.now();r.write(l,`${((w-p)/1e3).toFixed(6)} ${new TextEncoder().encode(m).length}
`,e.who,{append:!0}),p=w};t.q||e.out(`Script started, output log file is '${s}'${t.T?`, timing file is '${t.T}'`:""}.
`);let g=e.sh.now();if(e.sh.note("script",o),t.c){a(`Script started on ${He(g,i)} [COMMAND="${t.c}" TERM="xterm-256color" TTY="/dev/pts/1" COLUMNS="${e.term?.cols??80}" LINES="${e.term?.rows??24}"]
`);let m=f=>{a(xn(f)),c(f)},{parse:w}=await import("./shell.YCAAYMGA.js"),d=0;return d=await e.sh.exec(w(t.c),{...e.io,out:f=>{e.out(f),m(f)},err:f=>{e.err(f),m(f)},sub:!0}),a(`
Script done on ${He(e.sh.now(),i)} [COMMAND_EXIT_CODE="${d}"]
`),t.q||e.out(`Script done.
`),t.e?d:0}a(`Script started on ${He(g,i)} [TERM="xterm-256color" TTY="/dev/pts/1" COLUMNS="${e.term?.cols??80}" LINES="${e.term?.rows??24}"]
`);let u=e.sh,h=Tt(u,m=>{try{a(xn(m).replace(/\x1b\[[\d;]*m/g,"")),c(m)}catch{h()}}),y=u.vfs;return u.pushFrame("script",()=>{}),u.recording=o,u.frames.at(-1).undo=[()=>{h(),u.recording=null;try{r.write(o,`
Script done on ${He(u.now(),i)} [COMMAND_EXIT_CODE="${u.code}"]
`,e.who,{append:!0})}catch{}t.q||u.term.write(`Script done.
`),u.note("script-done",o)}],0}async function vn(e){let[t,n]=J(e,"t:T:B:I:O:d:m:",{"timing:":"t","log-timing:":"T","log-out:":"O","divisor:":"d","maxdelay:":"m"}),s=t.T??t.t??n.shift(),r=t.O??n.shift()??"typescript",o=+(t.d??n.shift()??1)||1;if(!s)throw new Q(`scriptreplay: timing file not specified
Try 'scriptreplay --help' for more information.`);let i=e.input([s]),a=e.input([r]);if(i.bad||a.bad)return 1;let l=a[0].text.replace(/^Script started.*\n/,""),p=new TextEncoder().encode(l),c=0;for(let g of i[0].text.split(`
`)){let u=/^([\d.]+) (\d+)$/.exec(g.trim());if(!u){if(g.trim())return e.err(`scriptreplay: failed to read timing file ${s}
`),1;continue}let h=Math.min(1500,Math.min(+u[1],+(t.m??9))*1e3/o);h>10&&e.tty&&await e.wait(h),e.out(new TextDecoder().decode(p.slice(c,c+ +u[2]))),c+=+u[2]}return e.out(`
`),e.sh.note("replayed",e.abs(r)),0}function kn(e,t){let n=e.history??=[...t.history??[]],s=n.map((o,i)=>e.now()-(n.length-i)*(t.toolbox?.histStep??97e3)-6e5),r=Array.prototype.push;e.histTimes=s,n.push=function(...o){for(let i of o){let a=e.sh?.vars?.HISTCONTROL??"";if(/ignorespace|ignoreboth/.test(a)&&/^\s/.test(i)){e.note?.("hist-skipped");continue}let l=e.sh?.vars?.HISTIGNORE;l&&String(l).split(":").some(p=>p&&new RegExp("^"+p.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(i))||(s.push(e.now()),r.call(this,i))}return this.length}}function Sn(e){let t=e.sh.history,n=e.vfs.histTimes?.()??[],s=e.sh.vars.HISTTIMEFORMAT,r=[...e.args],o=e.who.home+"/.bash_history",i=p=>n[p]??e.sh.now(),a=p=>t.slice(p).map((c,g)=>(s!==void 0?`#${Math.floor(i(p+g)/1e3)}
`:"")+c+`
`).join("");if(r[0]==="-c")return t.length=0,n.length=0,0;if(r[0]==="-d"){let p=+r[1];return p>0&&p<=t.length?(t.splice(p-1,1),n.splice(p-1,1),0):(e.err(`bash: history: ${r[1]??""}: history position out of range
`),1)}if(r[0]==="-a"||r[0]==="-w"){let p=r[1]?e.abs(r[1]):o,c=r[0]==="-a"?e.sh.histSaved??0:0;return e.vfs.write(p,a(c),e.who,{append:r[0]==="-a"}),e.sh.histSaved=t.length,e.sh.note("history-saved",p),0}if(r[0]==="-r"||r[0]==="-n")return 0;if(r[0]&&!/^\d+$/.test(r[0]))return e.err(r[0][0]==="-"?`bash: history: ${r[0]}: invalid option
history: usage: history [-c] [-d offset] [n] or history -anrw [filename] or history -ps arg [arg...]
`:`bash: history: ${r[0]}: numeric argument required
`),r[0][0]==="-"?2:1;let l=r[0]?+r[0]:t.length;return e.out(t.map((p,c)=>`${String(c+1).padStart(5)}  ${s?N(s,i(c),e.sh.vars.TZ):""}${p}
`).slice(Math.max(0,t.length-l)).join("")),s&&e.sh.note("history-times"),0}function Et(e){let t=e.args.find(s=>s[0]!=="-")??"%b %d %H:%M:%S";if(e.stdin==null)return 0;let n=e.sh.now();return e.out(e.stdin.replace(/\n$/,"").split(`
`).map(s=>`${N(t,n,e.sh.vars.TZ)} ${s}
`).join("")),0}var se=new WeakMap;var Pt=null,cr=()=>typeof window<"u"&&!!document.body,fr=async()=>Pt??=await import("./terminal.Q57B5ITS.js"),Tn=e=>String(e).replace(/\x1b\[[\d;]*[A-Za-z]/g,""),G=e=>e.pane?[e.pane]:e.kids.flatMap(G),ur=(e,t)=>{let n=e.reduce((o,i)=>o+i.w,0),s=0,r=0;return e.map(o=>{r+=o.w;let i=Math.min(t,Math.ceil(r/n*t-1e-9)),a=Math.max(1,i-s);return s=i,a})};function Se(e,t=0,n=0,s=80,r=24,o=[]){if(e.r={x:t,y:n,w:s,h:r},e.pane)return o.push({pane:e.pane,x:t,y:n,w:s,h:r}),o;let i=(e.dir==="h"?s:r)-(e.kids.length-1),a=0;return ur(e.kids,i).forEach((l,p)=>{e.dir==="h"?Se(e.kids[p],t+a,n,l,r,o):Se(e.kids[p],t,n+a,s,l,o),a+=l+1}),o}var Pn=e=>`${e.r.w}x${e.r.h},${e.r.x},${e.r.y}`+(e.pane?","+e.pane.id:(e.dir==="h"?"{":"[")+e.kids.map(Pn).join(",")+(e.dir==="h"?"}":"]")),hr=e=>{let t=0;for(let n of e)t=(t>>1)+((t&1)<<15),t=t+n.charCodeAt(0)&65535;return t.toString(16).padStart(4,"0")},An=(e,t=80,n=24)=>{Se(e.tree,0,0,t,n);let s=Pn(e.tree);return`${hr(s)},${s}`},ue=(e,t)=>{if(e.pane)return null;for(let n of e.kids){if(n.pane===t)return[e,n];let s=ue(n,t);if(s)return s}return null};function mr(e,t,n,s,r){let o=ue(e.tree,t),i={pane:n,w:1};if(o&&o[0].dir===s){let[c,g]=o;g.w/=2,i.w=g.w,c.kids.splice(c.kids.indexOf(g)+(r?0:1),0,i);return}let a=o?.[1]??e.tree,l={pane:t,w:1},p=a.w??1;delete a.pane,Object.assign(a,{dir:s,w:p,kids:r?[i,l]:[l,i]})}function Rn(e,t){let n=ue(e.tree,t);if(!n)return!1;let[s,r]=n,o=s.kids.indexOf(r);if(s.kids.splice(o,1),(s.kids[o-1]??s.kids[0]).w+=r.w,s.kids.length===1){let i=s.kids[0],a=s.w;delete s.kids,delete s.dir,delete s.pane,Object.assign(s,i,{w:a})}return!0}var En={"even-horizontal":"h","even-vertical":"v"};function gr(e,t){let n=G(e.tree);if(n.length<2)return!0;let s=(r,o=1)=>({pane:r,w:o});if(En[t])e.tree={dir:En[t],w:1,kids:n.map(r=>s(r))};else if(t==="main-vertical"||t==="main-horizontal"){let r=t==="main-vertical"?"h":"v";e.tree={dir:r,w:1,kids:[s(n[0],2),n.length===2?s(n[1]):{dir:r==="h"?"v":"h",w:1,kids:n.slice(1).map(o=>s(o))}]}}else if(t==="tiled"){let r=Math.ceil(Math.sqrt(n.length)),o=[];for(let i=0;i<n.length;i+=r)o.push(n.slice(i,i+r));e.tree={dir:"v",w:1,kids:o.map(i=>i.length===1?s(i[0]):{dir:"h",w:1,kids:i.map(a=>s(a))})},e.tree.kids.length===1&&(e.tree=e.tree.kids[0])}else return!1;return e.layout=t,!0}var Ot=["even-horizontal","even-vertical","main-horizontal","main-vertical","tiled"],On={prefix:"C-b",mouse:"off","history-limit":"2000","status-style":"bg=green,fg=black","status-left":"[#{session_name}] ","status-right":'"#{=21:pane_title}" %H:%M %d-%b-%y',"base-index":"0","mode-keys":"emacs","escape-time":"500","default-terminal":"screen","renumber-windows":"off","set-titles":"off",status:"on","pane-base-index":"0","synchronize-panes":"off","display-time":"750","automatic-rename":"on","allow-rename":"off","monitor-activity":"off"},At=[["%","Split window horizontally","split-window -h"],['"',"Split window vertically","split-window"],["c","Create a new window","new-window"],["d","Detach the current client","detach-client"],["n","Select the next window","next-window"],["p","Select the previous window","previous-window"],["l","Select the previously current window","last-window"],["o","Select the next pane","select-pane -t :.+"],[";","Move to the previously active pane","last-pane"],["x","Kill the active pane",""],["&","Kill the current window",""],["z","Zoom the active pane","resize-pane -Z"],[",","Rename current window",""],["$","Rename current session",""],["w","Choose a window from a list",""],["s","Choose a session from a list",""],["[","Enter copy mode",""],["]","Paste the most recent paste buffer","paste-buffer"],["q","Display pane numbers",""],["Space","Select next layout","next-layout"],["!","Break pane to a new window","break-pane"],["{","Swap the active pane with the pane above","swap-pane -U"],["}","Swap the active pane with the pane below","swap-pane -D"],["t","Show a clock",""],["?","List key bindings",""],[":","Prompt for a command",""],["Up Down Left Right","Select the pane in that direction",""]],Te=class{constructor(t,n){this.vfs=t,this.sessions=new Map,this.opt={...On},this.binds={},this.nw=0,this.np=0,this.buffers=[],this.clients=new Set,this.now=n.now,this.said=[]}conf(t,n){let s=this.vfs.tryGet(n)?.data;if(s==null)return`${n}: No such file or directory`;let r=[];return s.split(`
`).forEach((o,i)=>{if(o=o.trim(),!o||o[0]==="#")return;let a=Rt(o),l=this.config(a);l&&r.push(`${n}:${i+1}: ${l}`)}),r.join(`
`)}config(t){let[n,...s]=t;if(["set","set-option","setw","set-window-option"].includes(n)){let r=s.filter(o=>!/^-[gsqwaou]+$/.test(o));if(!r[0])return"command set-option: too few arguments (need at least 1)";if(!(r[0]in On)&&r[0][0]!=="@"&&!/^(status|pane|window|message|prefix2|default|visual|focus|terminal|clock|update|word)/.test(r[0]))return`invalid option: ${r[0]}`;if(["mouse","status","renumber-windows","synchronize-panes"].includes(r[0])){let o=r[1]??(this.opt[r[0]]==="on"?"off":"on");if(!["on","off","yes","no","1","0"].includes(o))return`${r[0]==="status"?"unknown":"bad"} value: ${o}`;this.opt[r[0]]=/^(on|yes|1)$/.test(o)?"on":"off"}else{if(/^(history-limit|base-index|escape-time)$/.test(r[0])&&!/^\d+$/.test(r[1]??""))return`value is invalid: ${r[1]??""}`;if(r[0]==="prefix"&&!ke(r[1]))return`bad key: ${r[1]}`;this.opt[r[0]]=r.slice(1).join(" ")}return""}if(n==="bind"||n==="bind-key"){let r=s.filter(o=>!/^-[nr]$/.test(o));return r.length<1?"command bind-key: too few arguments (need at least 1)":(this.binds[r[0]]=r.slice(1),"")}return n==="unbind"||n==="unbind-key"?(this.binds[s.at(-1)]=null,""):["source","source-file","run","run-shell","display","display-message"].includes(n)?"":`unknown command: ${n}`}freshName(){let t=0;for(;this.sessions.has(String(t));)t++;return String(t)}addSession(t,n,s){let r={name:t,t:this.now(),windows:[],cur:null,last:null,id:this.ns=(this.ns??-1)+1,by:new Set};return this.sessions.set(t,r),this.addWindow(r,s?.name,n),r}addWindow(t,n,s,r){let o=+this.opt["base-index"]||0,i=r??o;for(;t.windows.some(p=>p.i===i);)i++;let a={i,id:this.nw++,name:n??null,s:t,panes:[],active:null,last:null,zoom:!1},l=this.addPane(a,s);return a.tree={pane:l,w:1},a.active=l,t.windows.push(a),t.windows.sort((p,c)=>p.i-c.i),t.last=t.cur,t.cur=a,a}addPane(t,n){let s={id:this.np++,w:t,text:"",cwd:n??null,title:this.host};return this.make(s),s}nameOf(t){if(t.name)return t.name;let n=t.active.term,s=n?.busy?n.sh.job?.cmd:null;return(s?s.replace(/^sudo\s+/,"").split(/\s+/)[0].split("/").pop():"bash")||"bash"}removePane(t){let n=t.w;if(t.dead=!0,t.stop?.(),!Rn(n,t)){this.removeWindow(n);return}n.zoom=!1,n.active===t&&(n.active=n.last&&!n.last.dead?n.last:G(n.tree)[0]),n.last===t&&(n.last=null),this.draw()}removeWindow(t){let n=t.s;for(let s of G(t.tree))s.dead=!0,s.stop?.();if(n.windows=n.windows.filter(s=>s!==t),this.opt["renumber-windows"]==="on"&&n.windows.forEach((s,r)=>{s.i=r+(+this.opt["base-index"]||0)}),!n.windows.length){this.removeSession(n,"[exited]");return}n.cur===t&&(n.cur=n.last&&n.windows.includes(n.last)?n.last:n.windows[0]),this.draw()}removeSession(t,n="[exited]"){for(let s of t.windows)for(let r of G(s.tree))r.dead=!0,r.stop?.();this.sessions.delete(t.name);for(let s of[...this.clients])s.s===t&&s.leave(n)}draw(){for(let t of this.clients)t.draw()}note(t,n,s){t.note("tmux."+n,s??!0),t.note("tmux",n)}},ke=e=>{let t=/^(?:C-|\^)(.)$/i.exec(e??"");return t?t[1].toLowerCase():null},Rt=e=>{let t=[],n="",s=null,r=!1;for(let o=0;o<e.length;o++){let i=e[o];if(s)i===s?s=null:n+=i;else if(i==='"'||i==="'")s=i,r=!0;else if(i==="\\"&&o+1<e.length)n+=e[++o],r=!0;else if(/\s/.test(i))(n||r)&&t.push(n),n="",r=!1;else{if(i==="#"&&!n&&!r&&/\s|^$/.test(e[o+1]??""))break;n+=i}}return(n||r)&&t.push(n),t},wr=async e=>{let t=e.vfs.tryGet(e.user.home+"/.bashrc");if(!(!t||!/\S/.test(t.data)))try{await e.exec(We(t.data),{in:"",out(){},err(){},tty:!1})}catch{}};function Mn(e,t,n){n.vars.TMUX=`/tmp/tmux-1000/default,3120,${t.w.s.id}`,n.vars.TMUX_PANE="%"+t.id,n.exported.add("TMUX").add("TMUX_PANE"),n.vars.TERM=e.opt["default-terminal"]||"screen",n.tmux={S:e,p:t},t.sh=n,t.cwd&&e.vfs.tryGet(t.cwd)?.t==="d"&&(n.cwd=t.cwd,n.vars.PWD=t.cwd),Tt(n,s=>{t.text=(t.text+Tn(s)).slice(-6e4),t.pipe?.(Tn(s))}),wr(n)}function br(e,t,n){let s=x("div.tmx-p",{"data-pane":t.id}),r={...Pt.BASH,hello(){},start:(i,a)=>{let l=i.m,p=new wt({...l,user:l.user,cmds:ee,missing:[...l.missing??[]],note:a});return p.term=i,p.history=l.history??=[],Object.assign(p.aliases,{ls:"ls --color=auto",grep:"grep --color=auto",ll:"ls -alF",la:"ls -A",l:"ls -CF"}),p}},o=new Pt.Term(s,n,r);t.el=s,t.term=o,Mn(e,t,o.sh),o.showPrompt(),o.exitShell=(i,a)=>{let l=o.sh.popFrame();if(a&&o.commit(),l){l.users&&(o.sh.users=l.users),l.kind==="ssh"&&o.write(`Connection to ${l.label} closed.
`),a&&o.showPrompt();return}e.removePane(t)},t.stop=()=>{o.sh.job?.interrupt?.(),o.dead=!0,o.close?.()},o.ta.addEventListener("focus",()=>{t.w.active!==t&&!t.dead&&(t.w.last=t.w.active,t.w.active=t,e.draw())}),t.run=i=>{o.busy?(o.ta.value=i,o.enter()):(o.setLine(i),o.enter())}}function yr(e,t,n,s){let r=n,o=new wt({vfs:r.vfs,users:r.users,user:r.user.name,host:r.host,procs:r.procs,cmds:ee,now:r.now,net:r.net,note:s,missing:[...r.missing]});o.history=r.history;let i=r.outer??r;o.outer=i,o.term={cols:80,rows:24,write:a=>{e.clients.size&&i.term.sh===o&&i.term.write(a)},clear(){},ask:(...a)=>i.term.ask(...a),nano:async()=>{},pager:async a=>{o.term.write(a)},exitShell:()=>{if(o.frames.length){let a=o.popFrame();a.kind==="ssh"&&o.term.write(`Connection to ${a.label} closed.
`);return}e.removePane(t)}},Mn(e,t,o),t.run=a=>t.queue=(t.queue??Promise.resolve()).then(()=>o.run(a).catch(()=>{})),t.stop=()=>{}}Te.prototype.make=function(e){this.ctx?br(this,e,this.ctx):yr(this,e,this.from,this.from.note)};var Mt=class{constructor(t,n,s){Object.assign(this,{S:t,s:n,outer:s}),t.clients.add(this),this.draw()}draw(){this.S.clients.has(this)&&(this.outer.term.sh=this.s.cur.active.sh)}leave(t){this.S.clients.delete(this),delete this.outer.term.sh,this.outer.term.write(t+`
`)}},It=class{constructor(t,n,s){Object.assign(this,{S:t,s:n,outer:s}),this.T=s}open(){let{S:t,T:n}=this;return t.clients.add(this),n.full((s,r)=>{this.done=r,s.classList.add("tmx"),this.el=s,this.body=x("div.tmx-b"),this.bar=x("div.tmx-s"),this.pad=x("div.tmx-k"),s.append(this.body,this.bar,this.pad),s.addEventListener("keydown",a=>this.key(a),!0),s.addEventListener("beforeinput",a=>{this.pre&&a.data&&(a.preventDefault(),a.stopPropagation(),this.press(a.data))},!0),this.fwd=()=>{t.clients.has(this)&&this.focus()},n.ta.addEventListener("focus",this.fwd),n.busy=!1;let o=n.ctx.desk?.wm?.wins.find(a=>a.inst?.term===n);return this.win=o,this.tick=setInterval(()=>this.status(),5e3),setTimeout(()=>this.draw(),0),{key:()=>!1,resize:()=>this.draw(),text:()=>{}}}).finally(()=>{clearInterval(this.tick),n.ta.removeEventListener("focus",this.fwd),this.win&&(this.win.inst.term=n),n.m.term=n,n.m.sh=n.sh,n.busy=!0,setTimeout(()=>n.ta.focus(),0)})}leave(t){this.S.clients.delete(this),this.why=t,W(this.body),this.done(t)}get w(){return this.s.cur}focus(){let t=this.w.active;if(this.ask){this.ask.i.focus();return}t.term.ta.focus({preventScroll:!0})}draw(){if(!this.el||!this.S.clients.has(this))return;let t=this.T,n=this.w,s=t.cols||80,r=Math.max(4,(t.rows||24)-1);this.size=[s,r];let o=n.zoom?{pane:n.active}:n.tree,i=this.key0,a=JSON.stringify(In(o));if(i!==a||this.w0!==n){this.key0=a,this.w0=n,W(this.body).append(this.node(o));for(let p of G(o))p.term.measure(),p.term.pin()}let l=n.active;for(let p of G(n.tree))p.el.classList.toggle("on",p===l);this.el.classList.toggle("one",!!o.pane),this.win&&(this.win.inst.term=l.term),t.m.term=l.term,t.m.sh=l.sh,this.status(),this.keys(),!this.over&&this.el.closest(".win")?.classList.contains("on")!==!1&&!this.pad.contains(document.activeElement)&&this.focus()}node(t){return t.pane?t.pane.el:x("div.tmx-n",{class:t.dir},t.kids.map(n=>{let s=this.node(n),r=n.pane?x("div.tmx-c",{},s):s;return r.style.flex=`${n.w} 1 0`,r}))}status(){if(!this.bar||this.ask)return;let t=this.S.opt,n=this.s,s=Object.fromEntries(String(t["status-style"]).split(/[ ,]+/).map(o=>o.split("=")));this.bar.hidden=t.status==="off",this.bar.style.background=Cn[s.bg]??s.bg??"",this.bar.style.color=Cn[s.fg]??s.fg??"";let r=o=>fe(this.S,o,this.w.active);W(this.bar).append(x("span.tmx-l",{},r(t["status-left"])),x("span.tmx-w",{},n.windows.map(o=>x("button",{type:"button","data-w":o.i,class:o===n.cur?"on":"",onPointerdown:i=>{i.preventDefault(),this.S.select(n,o),this.S.draw()}},`${o.i}:${this.S.nameOf(o)}${o===n.cur?"*":o===n.last?"-":""}${o.zoom?"Z":""} `))),x("span.tmx-r",{},this.pre?"^"+(ke(t.prefix)??"b").toUpperCase()+" …":r(t["status-right"])))}keys(){let t=this.w.active.term,n=(r,o,i)=>x("button",{type:"button",class:i,onPointerdown:a=>{a.preventDefault(),o(),this.focus()}},r),s=ke(this.S.opt.prefix)??"b";W(this.pad).append(...this.pre?[["%","split |"],['"',"split -"],["ArrowLeft","←"],["ArrowRight","→"],["ArrowUp","↑"],["ArrowDown","↓"],["c","new"],["n","next"],["z","zoom"],["d","detach"],[",","name"],["x","kill"]].map(([r,o])=>n(o,()=>this.press(r),"hot")):[n(`Ctrl+${s}`,()=>this.arm(),"hot"),n("Tab",()=>t.key(Be("Tab"))),n("Ctrl+C",()=>t.key({...Be("c"),ctrlKey:!0,fake:!0})),n("↑",()=>t.key(Be("ArrowUp"))),n("↓",()=>t.key(Be("ArrowDown"))),...["|","/","-","~"].map(r=>n(r,()=>t.insert(r)))])}arm(){this.pre=!0,this.status(),this.keys(),this.S.note(this.w.active.sh,"prefix")}key(t){let n=t.key;if(this.ask)return;if(this.over){if(t.preventDefault(),t.stopPropagation(),n.length>1&&/^(Shift|Control|Alt|Meta)$/.test(n))return;this.over.key(t);return}if(t.metaKey||t.altKey)return;let s=ke(this.S.opt.prefix)??"b";if(!this.pre){t.ctrlKey&&n.toLowerCase()===s&&(t.preventDefault(),t.stopPropagation(),this.arm());return}if(!/^(Shift|Control|Alt|Meta|Dead|Unidentified)$/.test(n)){if(t.preventDefault(),t.stopPropagation(),t.ctrlKey&&/^Arrow/.test(n)){this.pre=!1,this.S.resize(this.w,n.slice(5)[0],1),this.S.draw();return}if(t.ctrlKey&&n.toLowerCase()===s){this.pre=!1,this.status(),this.keys();return}this.press(n)}}async press(t){this.pre=!1;let n=this.S,s=this.w,r=s.active.sh,o=async a=>{let l=await n.command(a,r,this);l&&this.message(l)},i=n.binds[t===" "?"Space":t];if(n.note(r,"key",t),i)await o(i);else if(i!==null)if(/^Arrow/.test(t))n.move(s,t.slice(5)[0]);else if(/^\d$/.test(t))await o(["select-window","-t",":"+t]);else switch(t){case"x":this.confirm(`kill-pane ${n.paneIndex(s.active)}? (y/n)`,()=>n.removePane(s.active));return;case"&":this.confirm(`kill-window ${n.nameOf(s)}? (y/n)`,()=>n.removeWindow(s));return;case",":this.prompt("(rename-window) ",n.nameOf(s),a=>{a&&(s.name=a),n.note(r,"renamed",a),n.draw()});return;case"$":this.prompt("(rename-session) ",this.s.name,a=>o(["rename-session",a]));return;case":":this.prompt(":","",a=>a&&o(Rt(a)));return;case"[":case"PageUp":this.copy(t==="PageUp");return;case"?":this.list(At.map(([a,l])=>`C-${ke(n.opt.prefix)??"b"} ${a.padEnd(19)} ${l}`));return;case"t":this.clock();return;case"q":this.numbers();return;case"w":case"s":this.choose(t);return;case" ":case"Space":await o(["next-layout"]);break;default:{let a=At.find(l=>l[0]===t);a?.[2]&&await o(Rt(a[2]))}}n.clients.has(this)&&(this.status(),this.keys(),n.draw())}message(t){this.msg?.remove(),this.msg=x("div.tmx-m",{role:"status"},t),this.el.append(this.msg);let n=this.msg;setTimeout(()=>n.remove(),2600)}prompt(t,n,s,r){let o=x("input",{value:n,spellcheck:!1,ariaLabel:t.trim()});o.setAttribute("autocapitalize","off");let i=()=>{this.ask=null,this.bar.classList.remove("ask"),this.status(),this.keys(),this.focus()};this.ask={i:o},W(this.bar).append(x("span",{},t),o),this.bar.hidden=!1,this.bar.classList.add("ask"),o.focus(),o.select(),o.addEventListener("keydown",a=>{if(a.stopPropagation(),a.key==="Escape"||a.ctrlKey&&/^[cg]$/i.test(a.key))a.preventDefault(),i();else if(r&&a.key.length===1||a.key==="Enter"){a.preventDefault();let l=r?a.key:o.value;i(),s(l)}}),r&&o.addEventListener("input",()=>{let a=o.value;a&&this.ask&&(i(),s(a[0]))})}confirm(t,n){this.prompt(t+" ","",s=>{/^y$/i.test(s)&&n()},!0)}cover(t,n,s,r=!0){this.over?.el.remove();let o=x(`div.tmx-o.${t}`,{},n);return(r?this.el:this.w.active.el).append(o),this.over={el:o,key:s},this.keys(),()=>{o.remove(),this.over=null,this.focus(),this.status()}}list(t){let n,s=x("pre",{},t.join(`
`));n=this.cover("full",[s,x("button.tmx-x",{type:"button",onPointerdown:r=>{r.preventDefault(),n()}},"q: close")],r=>{["q","Escape","Enter"].includes(r.key)||r.ctrlKey&&r.key==="c"?n():s.scrollBy(0,r.key==="ArrowDown"?20:r.key==="ArrowUp"?-20:r.key==="PageDown"?200:r.key==="PageUp"?-200:0)})}numbers(){let t=G(this.w.zoom?{pane:this.w.active}:this.w.tree),n=t.map(o=>{let i=x("div.tmx-q",{class:o===this.w.active?"on":""},String(this.S.paneIndex(o)));return o.el.append(i),i}),s=()=>{n.forEach(o=>o.remove()),this.over=null,clearTimeout(r),this.focus()},r=setTimeout(s,1600);this.over={el:n[0],key:o=>{s();let i=t.find(a=>String(this.S.paneIndex(a))===o.key);i&&(this.S.pick(i),this.S.draw())}},this.status(),this.keys()}clock(){let t=this.cover("clk",[x("b",{},N("%H:%M",this.S.now()))],()=>t(),!1)}choose(t){let n=this.S,s=t==="s"?[...n.sessions.values()].map(p=>[p.name===this.s.name?"(attached)":"",`${p.name}: ${p.windows.length} windows`,()=>this.to(p)]):[...n.sessions.values()].flatMap(p=>[["",`${p.name}: ${p.windows.length} windows`,()=>this.to(p)],...p.windows.map(c=>["",`   ${c.i}: ${n.nameOf(c)}${c===p.cur?"*":""} (${G(c.tree).length} panes)`,()=>{this.to(p),n.select(p,c)}])]),r=Math.max(0,t==="w"?s.findIndex(p=>p[1].includes(`${this.w.i}: ${n.nameOf(this.w)}*`)):s.findIndex(p=>p[0])),o,i=()=>{o(),s[r][2](),n.draw()},a=s.map((p,c)=>x("button",{type:"button",onPointerdown:g=>{g.preventDefault(),r=c,i()}},`(${c})  ${p[1]} ${p[0]}`)),l=()=>a.forEach((p,c)=>p.classList.toggle("on",c===r));l(),o=this.cover("full",a,p=>{let c=p.key;if(c==="ArrowDown"||c==="j")r=Math.min(s.length-1,r+1);else if(c==="ArrowUp"||c==="k")r=Math.max(0,r-1);else{if(c==="Enter")return i();if(c==="q"||c==="Escape")return o();if(/^\d$/.test(c)&&s[+c])return r=+c,i()}l()}),n.note(this.w.active.sh,"chose")}to(t){this.s=t,this.key0=""}copy(t){let n=this.w.active,s=n.term.scroll,r=n.term.lh||19,o=x("div.tmx-cp");n.el.append(o);let i=()=>{let c=Math.round((s.scrollHeight-s.clientHeight)/r),g=Math.round((s.scrollHeight-s.clientHeight-s.scrollTop)/r);o.textContent=`[${Math.max(0,g)}/${Math.max(0,c)}]`},a=()=>{o.remove(),this.over=null,n.term.pin(),this.focus()},l=null,p=c=>{s.scrollTop+=c*r,i()};t&&p(-Math.floor(s.clientHeight/r)),i(),this.S.note(n.sh,"copy"),this.over={el:o,key:c=>{let g=c.key,u=Math.floor(s.clientHeight/r)-1;if(l!==null){if(g==="Enter"){let h=l;l=null;let y=n.text.split(`
`),m=y.length-1;for(;m>=0&&!y[m].includes(h);)m--;m>=0&&h&&(s.scrollTop=Math.max(0,s.scrollHeight-s.clientHeight-(y.length-1-m)*r+s.clientHeight/2)),i(),m>=0&&this.S.note(n.sh,"found",h)}else g==="Escape"?(l=null,i()):g==="Backspace"?(l=l.slice(0,-1),o.textContent="(search up) "+l):g.length===1&&(l+=g,o.textContent="(search up) "+l);return}g==="q"||g==="Escape"||c.ctrlKey&&g==="c"?a():g==="PageUp"||c.ctrlKey&&g==="b"?p(-u):g==="PageDown"||g===" "?p(u):g==="ArrowUp"||g==="k"?p(-1):g==="ArrowDown"||g==="j"?p(1):g==="g"||g==="<"?(s.scrollTop=0,i()):g==="G"||g===">"?(s.scrollTop=1e9,i()):(c.ctrlKey&&g==="r"||g==="?"||c.ctrlKey&&g==="s"||g==="/")&&(l="",o.textContent="(search up) ")}},this.status()}},Be=e=>({key:e,ctrlKey:!1,preventDefault(){},stopPropagation(){}}),In=e=>e.pane?e.pane.id:[e.dir,...e.kids.map(t=>[t.w.toFixed(3),In(t)])],Cn={green:"#34a853",black:"#0c1211",red:"#c0392b",blue:"#2c6fbb",yellow:"#d6b11f",magenta:"#a0489c",cyan:"#2a9d9d",white:"#d7e3df",default:""},fe=(e,t,n)=>{let s=n.w,r=s.s,o={session_name:r.name,window_index:s.i,window_name:e.nameOf(s),pane_index:e.paneIndex(n),pane_id:"%"+n.id,pane_title:n.title,host:e.host,host_short:e.host,pane_current_path:n.sh.cwd,pane_current_command:e.nameOf({...s,name:null,active:n}),session_windows:r.windows.length,window_panes:G(s.tree).length,session_attached:e.look(r),pane_pipe:n.pipe?1:0,window_active:r.cur===s?1:0,window_flags:`${s===r.cur?"*":s===r.last?"-":""}${s.zoom?"Z":""}`,get window_layout(){return An(s)},pane_width:n.r?.w??80,pane_height:n.r?.h??24,window_width:80,window_height:24};return t=String(t).replace(/^"(.*)"$/s,(i,a)=>/#\{=21:pane_title\}/.test(a)?i:a).replace(/#\[[^\]]*\]/g,"").replace(/#\{(?:=(\d+):)?([\w-]+)\}/g,(i,a,l)=>{let p=String(o[l]??(l in e.opt?e.opt[l]:""));return a?p.slice(0,+a):p}).replace(/#([SWIPHhT])/g,(i,a)=>({S:r.name,W:o.window_name,I:s.i,P:o.pane_index,H:e.host,h:e.host,T:n.title})[a]),N(t,e.now())};Object.assign(Te.prototype,{look(e){return[...this.clients].filter(t=>t.s===e).length},paneIndex(e){return G(e.w.tree).indexOf(e)+(+this.opt["pane-base-index"]||0)},pick(e){let t=e.w;t.active!==e&&(t.last=t.active,t.active=e,t.zoom=!1)},select(e,t){e.cur!==t&&(e.last=e.cur,e.cur=t)},move(e,t){let n=Se(e.tree,0,0,160,48),s=n.find(h=>h.pane===e.active),r=(h,y,m,w)=>Math.min(h+y,m+w)-Math.max(h,m)>0,o=t==="L"||t==="R",i=n.filter(h=>h!==s&&(o?r(h.y,h.h,s.y,s.h):r(h.x,h.w,s.x,s.w))),a=h=>o?h.x:h.y,l=h=>o?h.x+h.w:h.y+h.h,p=t==="L"||t==="U",c=i.filter(h=>p?l(h)<=a(s):a(h)>=l(s));c.length||(c=i.sort((h,y)=>p?a(y)-a(h):a(h)-a(y)).slice(0,1)),c.sort((h,y)=>p?l(y)-l(h):a(h)-a(y));let g=c.filter(h=>p?l(h)===l(c[0]):a(h)===a(c[0])),u=g.find(h=>h.pane===e.last)??g[0];u&&this.pick(u.pane)},resize(e,t,n){let s=t==="L"||t==="R",r=ue(e.tree,e.active),o=r?.[1];for(;r&&r[0].dir!==(s?"h":"v");){let c=(g,u)=>g.pane?null:g.kids.includes(u)?[g,u]:g.kids.map(h=>c(h,u)).find(Boolean);o=r[0],r=c(e.tree,o)}if(!r)return;let i=r[0].kids,a=i.indexOf(o),l=i[a+1]?a+1:a-1;if(l<0)return;let p=i.reduce((c,g)=>c+g.w,0)*n*.03*((t==="R"||t==="D")==l>a?1:-1);o.w+p>.05&&i[l].w-p>.05&&(o.w+=p,i[l].w-=p)},find(e,t){let n=t?.s,s=t,r=t?.active;if(e==null)return n||(n=[...this.sessions.values()].at(-1),s=n?.cur,r=s?.active),n?{s:n,w:s,p:r}:null;if(/^%\d+$/.test(e)){for(let g of this.sessions.values())for(let u of g.windows)for(let h of G(u.tree))if("%"+h.id===e)return{s:g,w:u,p:h};return null}let o=/^=?([^:.]*)(?::([^.]*))?(?:\.(.*))?$/.exec(e);if(!o)return null;let[,i,a,l]=o,p=g=>this.sessions.get(g)??[...this.sessions.values()].find(u=>u.name.startsWith(g)),c=(g,u)=>/^\+/.test(u)?g.windows[(g.windows.indexOf(g.cur)+1)%g.windows.length]:/^-/.test(u)?g.windows.at(g.windows.indexOf(g.cur)-1):u==="!"?g.last:u==="^"?g.windows[0]:u==="$"?g.windows.at(-1):g.windows.find(h=>String(h.i)===u)??g.windows.find(h=>this.nameOf(h)===u)??g.windows.find(h=>this.nameOf(h).startsWith(u));if(i&&a===void 0){let g=p(i);if(g)n=g,s=n.cur;else if(t&&c(t.s,i))s=c(t.s,i);else return null}else if(i&&(n=p(i),!n)||!n||(s=a?c(n,a):i?n.cur:s,!s))return null;if(r=s.active,l){let g=G(s.tree),u=g.indexOf(s.active);if(r=l==="+"?g[(u+1)%g.length]:l==="-"?g.at(u-1):g[+l-(+this.opt["pane-base-index"]||0)],!r)return null}return{s:n,w:s,p:r}},async command(e,t,n,s=null){let r=d=>{if(s)s.out(d+`
`);else if(n)if(d.includes(`
`))n.list(d.split(`
`));else return d;return""},o=d=>(this.bad=1,s?(s.err(d+`
`),""):d),i={new:"new-session",ls:"list-sessions",a:"attach-session",at:"attach-session",attach:"attach-session",detach:"detach-client",splitw:"split-window",neww:"new-window",lsw:"list-windows",lsp:"list-panes",killp:"kill-pane",killw:"kill-window",kill:"kill-session",selectp:"select-pane",selectw:"select-window",send:"send-keys",rename:"rename-session",renamew:"rename-window",resizep:"resize-pane",pipep:"pipe-pane",capturep:"capture-pane",swapp:"swap-pane",selectl:"select-layout",nextl:"next-layout",next:"next-window",prev:"previous-window",last:"last-window",lastp:"last-pane",breakp:"break-pane",display:"display-message",show:"show-options",source:"source-file",lsk:"list-keys",has:"has-session",set:"set-option",setw:"set-option","set-window-option":"set-option",bind:"bind-key",unbind:"unbind-key",lsc:"list-clients",switchc:"switch-client",switch:"switch-client",clearhist:"clear-history",pasteb:"paste-buffer",movew:"move-window"},[a,...l]=e;a=i[a]??a;let p=t.tmux&&!t.tmux.p.dead?t.tmux.p.w:n?.w??null,c={},g=[],u={"new-session":"snct","attach-session":"tc","split-window":"tcpl","new-window":"ntc","select-pane":"tT","select-window":"t","send-keys":"t","kill-session":"t","kill-pane":"t","kill-window":"t","rename-session":"t","rename-window":"t","list-windows":"tF","list-panes":"tF","list-sessions":"F","resize-pane":"txy","pipe-pane":"t","capture-pane":"tSE","swap-pane":"ts","select-layout":"t","display-message":"td","has-session":"t","detach-client":"ts","break-pane":"tsn","switch-client":"t","last-pane":"t","move-window":"ts","show-options":"t"}[a]??"",h=["send-keys","set-option","bind-key","split-window","new-window","new-session","pipe-pane"].includes(a);if(!Dn.includes(a))return o(`unknown command: ${e[0]}`);if(a==="set-option"||a==="bind-key"||a==="unbind-key"){let d=this.config([a==="set-option"?"set":a==="bind-key"?"bind":"unbind",...l]);return d?o(d):(this.note(t,"option",l.join(" ")),this.draw(),"")}for(let d=0;d<l.length;d++){let f=l[d];if(/^-[A-Za-z]/.test(f)&&!(h&&g.length))for(let b=1;b<f.length;b++){let $=f[b];if(u.includes($)){let v=f.slice(b+1)||l[++d];if(v===void 0)return o(`command ${a}: -${$} expects an argument`);c[$]=v;break}c[$]=!0}else g.push(f)}let y=(d=c.t)=>this.find(d,p),m=d=>o(c.t===void 0?"no current session":`can't find ${d}: ${String(c.t).replace(/^=/,"")}`),w=g.length>1?g.map(d=>/[\s"'|;&<>$]/.test(d)?`'${d}'`:d).join(" "):g[0];switch(a){case"new-session":{let d=c.s??this.freshName();if(d===""||/^:/.test(d))return o(`invalid session: ${d}`);if(d=d.replace(/[:.]/g,"_"),this.sessions.has(d))return c.A?this.command(["attach-session","-t",d],t,n,s):o(`duplicate session: ${d}`);if(!c.d&&t.tmux&&!n)return o("sessions should be nested with care, unset $TMUX to force");let f=this.addSession(d,c.c?t.abs(c.c):t.cwd,{name:c.n});if(this.note(t,"new",d),w&&f.cur.active.run(w),!c.d){if(n)n.to(f),this.draw();else if(s)return{attach:f}}return""}case"attach-session":{if(t.tmux)return o("sessions should be nested with care, unset $TMUX to force");let d=c.t===void 0?this.find(null,null):y();if(!d)return c.t===void 0?o("no sessions"):m("session");if(c.d)for(let f of[...this.clients])f.s===d.s&&f.leave(`[detached (from session ${d.s.name})]`);return{attach:d.s}}case"switch-client":{let d=y();return d?(n??=[...this.clients].find(f=>f.s===p?.s),n?(n.to?n.to(d.s):n.s=d.s,this.draw(),""):o("no current client")):m("session")}case"detach-client":{let d=c.s?[...this.clients].filter(f=>f.s.name===c.s):n?[n]:[...this.clients].filter(f=>f.s===p?.s);if(!d.length)return o("no current client");for(let f of d)this.note(t,"detached",f.s.name),f.leave(`[detached (from session ${f.s.name})]`);return""}case"list-sessions":return this.sessions.size?r([...this.sessions.values()].sort((d,f)=>d.name.localeCompare(f.name)).map(d=>c.F?fe(this,c.F,d.cur.active):`${d.name}: ${d.windows.length} windows (created ${N("%a %b %e %H:%M:%S %Y",d.t)})${this.look(d)?" (attached)":""}`).join(`
`)):o("no sessions");case"has-session":return y()?"":m("session");case"kill-server":{for(let d of[...this.sessions.values()])this.removeSession(d,"[server exited]");return this.note(t,"killed-server"),""}case"kill-session":{let d=y();if(!d)return m("session");if(c.a)for(let f of[...this.sessions.values()])f!==d.s&&this.removeSession(f);else this.removeSession(d.s);return this.note(t,"killed",d.s.name),""}case"rename-session":{let d=y();if(!d)return m("session");let f=(g[0]??"").replace(/[:.]/g,"_");return f?this.sessions.has(f)&&f!==d.s.name?o(`duplicate session: ${f}`):(this.sessions.delete(d.s.name),d.s.name=f,this.sessions.set(f,d.s),this.draw(),""):o("command rename-session: too few arguments (need at least 1)")}case"new-window":{let d=y();if(!d)return m("session");let f=d.s.cur,b=this.addWindow(d.s,c.n,c.c?t.abs(c.c):d.w.active.sh.cwd);return w&&b.active.run(w),c.d&&(d.s.cur=f),this.note(t,"window",this.nameOf(b)),this.draw(),""}case"split-window":{let d=y();if(!d)return m("pane");if(G(d.w.tree).length>=12)return o("no space for new pane");let f=this.addPane(d.w,c.c?t.abs(c.c):d.p.sh.cwd);return mr(d.w,d.p,f,c.h?"h":"v",c.b),d.w.zoom=!1,c.d||(d.w.last=d.p,d.w.active=f),w&&f.run(w),this.note(t,"split",c.h?"h":"v"),this.draw(),""}case"select-pane":{let d=y();if(!d)return m("pane");c.T!==void 0&&(d.p.title=c.T);for(let f of"LRUD")c[f]&&this.move(d.w,f);return c.t!==void 0&&(this.pick(d.p),this.select(d.s,d.w)),this.draw(),""}case"last-pane":{let d=y();return d?.w.last?(this.pick(d.w.last),this.draw(),""):o("no last pane")}case"select-window":{let d=y();return d?(this.select(d.s,d.w),this.draw(),""):m("window")}case"next-window":case"previous-window":case"last-window":{let d=y();if(!d)return m("session");let f=d.s.windows,b=f.indexOf(d.s.cur),$=a==="last-window"?d.s.last:f.at((b+(a==="next-window"?1:-1))%f.length);return!$||f.length<2&&a!=="last-window"?o(a==="last-window"?"no last window":a==="next-window"?"no next window":"no previous window"):(this.select(d.s,$),this.draw(),"")}case"kill-pane":{let d=y();if(!d)return m("pane");if(c.a)for(let f of G(d.w.tree))f!==d.p&&this.removePane(f);else this.removePane(d.p);return""}case"kill-window":{let d=y();return d?(this.removeWindow(d.w),""):m("window")}case"rename-window":{let d=y();return d?g[0]?(d.w.name=g[0],this.note(t,"renamed",g[0]),this.draw(),""):o("command rename-window: too few arguments (need at least 1)"):m("window")}case"resize-pane":{let d=y();if(!d)return m("pane");c.Z&&(d.w.tree.pane||(d.w.zoom=!d.w.zoom),this.note(t,"zoom",d.w.zoom));for(let f of"LRUD")c[f]&&this.resize(d.w,f,+(g[0]??1));return this.draw(),""}case"swap-pane":{let d=y();if(!d)return m("pane");let f=G(d.w.tree),b=f.indexOf(d.p),$=c.s?this.find(c.s,p)?.p:f.at((b+(c.U?-1:1))%f.length);if(!$||$===d.p||$.w!==d.w)return $===d.p?"":o("can't find pane");let v=ue(d.w.tree,d.p)[1],S=ue(d.w.tree,$)[1];return v.pane=$,S.pane=d.p,this.draw(),""}case"break-pane":{let d=y();if(!d)return m("pane");if(d.w.tree.pane)return o("can't break with only one pane");Rn(d.w,d.p),d.w.active=G(d.w.tree)[0],d.w.zoom=!1;let f={i:0,id:this.nw++,name:c.n??null,s:d.s,tree:{pane:d.p,w:1},active:d.p};for(;d.s.windows.some(b=>b.i===f.i);)f.i++;return d.p.w=f,d.s.windows.push(f),d.s.windows.sort((b,$)=>b.i-$.i),this.select(d.s,f),this.draw(),""}case"select-layout":case"next-layout":{let d=y();if(!d)return m("window");let f=a==="next-layout"?Ot[(Ot.indexOf(d.w.layout)+1)%Ot.length]:g[0]??d.w.layout;return gr(d.w,f)?(this.draw(),""):o(`invalid layout: ${f}`)}case"send-keys":{let d=y();if(!d)return m("pane");let f="",b=this.opt["synchronize-panes"]==="on"?G(d.w.tree):[d.p];for(let $ of g)if($==="Enter"||$==="C-m"){for(let v of b)v.run((v.buf??"")+f);d.p.buf="",f=""}else if($==="C-c"){for(let v of b)v.buf="",v.sh.job?.interrupt?.();f=""}else $==="Space"?f+=" ":f+=$;return f&&(d.p.buf=(d.p.buf??"")+f,d.p.term&&!d.p.term.busy&&d.p.term.setLine(d.p.buf)),this.note(t,"sent",g.join(" ")),await d.p.queue,""}case"list-windows":{let d=c.a?[...this.sessions.values()]:[y()?.s];return d[0]?r(d.flatMap(f=>f.windows.map(b=>c.F?fe(this,c.F,b.active):`${c.a?f.name+":":""}${b.i}: ${this.nameOf(b)}${b===f.cur?"*":b===f.last?"-":""} (${G(b.tree).length} panes) [80x24] [layout ${An(b)}] @${b.id}${b===f.cur?" (active)":""}`)).join(`
`)):m("session")}case"list-panes":{let d=y();if(!d)return m("window");let f=c.a?[...this.sessions.values()].flatMap(b=>b.windows):c.s?d.s.windows:[d.w];return r(f.flatMap(b=>Se(b.tree).map($=>c.F?fe(this,c.F,$.pane):`${c.a?`${b.s.name}:${b.i}.`:c.s?`${b.i}.`:""}${this.paneIndex($.pane)}: [${$.w}x${$.h}] [history ${Math.max(0,$.pane.text.split(`
`).length-$.h)}/${this.opt["history-limit"]}, ${$.pane.text.length} bytes] %${$.pane.id}${b.active===$.pane?" (active)":""}`)).join(`
`))}case"list-clients":return r([...this.clients].map(d=>`/dev/pts/0: ${d.s.name} [80x24 xterm-256color] (attached,focused,UTF-8)`).join(`
`));case"capture-pane":{let d=y();if(!d)return m("pane");let f=d.p.text.replace(/\n$/,"").split(`
`);return c.S===void 0&&(f=f.slice(-24)),c.p?r(f.join(`
`)):(this.buffers.unshift(f.join(`
`)),"")}case"paste-buffer":{let d=y();return this.buffers.length?(d.p.term?.insert(this.buffers[0]),""):o("no buffers")}case"clear-history":{let d=y();return d?(d.p.text="",""):m("pane")}case"pipe-pane":{let d=y();if(!d)return m("pane");if(!w||c.o&&d.p.pipe)return d.p.pipe=null,this.note(t,"pipe","off"),"";let f=/^cat\s*(>>?)\s*(\S+)$/.exec(fe(this,w.replace(/^(['"])(.*)\1$/,"$2"),d.p));if(!f)return o("pipe-pane: this simulation knows only 'cat >> file'");let b=d.p.sh.abs(f[2].replace(/^~(?=\/)/,d.p.sh.user.home)),$=d.p.sh.user;try{(f[1]===">"||!this.vfs.exists(b))&&this.vfs.write(b,"",$)}catch(v){return o(`${f[2]}: ${v.message}`)}return d.p.pipe=v=>{try{this.vfs.write(b,v,$,{append:!0})}catch{}},this.note(t,"pipe",b),""}case"display-message":{let d=y();if(!d)return m("session");let f=fe(this,g[0]??"[#{session_name}] #{window_index}:#{window_name}, current pane #{pane_index} - (%H:%M %d-%b-%y)",d.p);return c.p?r(f):((n??[...this.clients][0])?.message?.(f),"")}case"show-options":{let d=g[0];return d?d in this.opt?r(`${d} ${/[\s#]/.test(this.opt[d])?`"${this.opt[d].replace(/"/g,'\\"')}"`:this.opt[d]}`):o(`invalid option: ${d}`):r(Object.keys(this.opt).sort().map(f=>`${f} ${/[\s#,]/.test(this.opt[f])?`"${this.opt[f].replace(/"/g,'\\"')}"`:this.opt[f]}`).join(`
`))}case"source-file":{let d=t.abs(String(g[0]??"").replace(/^~(?=\/)/,t.user.home));if(!g[0])return o("command source-file: too few arguments (need at least 1)");let f=this.conf(t,d);return this.note(t,"sourced",d),this.draw(),f?o(f):""}case"list-keys":return r(At.map(([d,f,b])=>`bind-key -T prefix ${d.padEnd(6)} ${b||"# "+f}`).join(`
`));case"move-window":{let d=this.find(c.s,p);if(!d)return m("window");let f=+String(c.t??g[0]??"").replace(/^.*:/,"");return!Number.isInteger(f)||d.s.windows.some(b=>b.i===f)?o(`index in use: ${f}`):(d.w.i=f,d.s.windows.sort((b,$)=>b.i-$.i),this.draw(),"")}}return""}});var Dn=["new-session","attach-session","switch-client","detach-client","list-sessions","has-session","kill-server","kill-session","rename-session","new-window","split-window","select-pane","last-pane","select-window","next-window","previous-window","last-window","kill-pane","kill-window","rename-window","resize-pane","swap-pane","break-pane","select-layout","next-layout","send-keys","list-windows","list-panes","list-clients","capture-pane","paste-buffer","clear-history","pipe-pane","display-message","show-options","source-file","list-keys","set-option","bind-key","unbind-key","move-window"];async function Ln(e){let t=[...e.args],n=e.vfs;if(t[0]==="-V")return e.out(`tmux 3.4
`),0;if(["-h","--help"].includes(t[0])||/^-/.test(t[0]??"")&&!/^-[2uLSf]/.test(t[0]))return e.err(`usage: tmux [-2CDlNuVv] [-c shell-command] [-f file] [-L socket-name]
            [-S socket-path] [-T features] [command [flags]]
`),t[0]==="-h"?0:1;for(;/^-[2u]$/.test(t[0]??"");)t.shift();t.length||(t=["new-session"]);let s=se.get(n),r=["new","new-session","start-server","start"].includes(t[0]);if((!s||!s.sessions.size)&&!r)return Dn.includes(t[0])||/^(ls|a|at|attach|kill|has|lsw|lsp|send|splitw|neww|set|setw|show|source|detach|rename|capturep|pipep|display|killp|killw|lsc|lsk)$/.test(t[0])?/^(a|at|attach|attach-session)$/.test(t[0])?(e.err(`no sessions
`),1):(e.err(s?`no server running on /tmp/tmux-1000/default
`:`error connecting to /tmp/tmux-1000/default (No such file or directory)
`),1):(e.err(`unknown command: ${t[0]}
`),1);if(!s||!s.sessions.size){s=new Te(n,e.sh),s.host=e.sh.host,se.set(n,s),cr()&&e.term?.full&&e.term.ctx?(await fr(),s.ctx=e.term.ctx):s.from=e.sh;let a=e.who.home+"/.tmux.conf";if(n.exists(a)){let l=s.conf(e.sh,a);l&&e.err(l+`
`)}if(/^start/.test(t[0]))return 0}s.bad=0;let o=e.sh.tmux?[...s.clients].find(a=>a.s===e.sh.tmux.p.w.s):null,i=await s.command(t,e.sh,(t[0].startsWith("new")&&e.sh.tmux,null),e);if(s.bad)return 1;if(i?.attach){if(!e.tty||e.sh.tmux)return e.err(`open terminal failed: not a terminal
`),1;let a=i.attach;if(s.note(e.sh,"attached",a.name),s.ctx){let l=new It(s,a,e.term),p=await l.open();e.out((p??l.why)+`
`)}else new Mt(s,a,e.sh)}return 0}var xr=(e,t)=>t.windows.map(n=>`${n.i}:${e.nameOf(n)} panes=${G(n.tree).length} dir=${n.tree.pane?"-":n.tree.dir}${n.zoom?" zoom":""} cwd=${G(n.tree).map(s=>s.sh.cwd).join(",")} pipe=${G(n.tree).filter(s=>s.pipe).length}`).join(`
`),Ct=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},Nn={tmux:(e,t)=>!!se.get(e.vfs)?.sessions.has(t.trim()),notmux:(e,t)=>!se.get(e.vfs)?.sessions.has(t.trim()),tmuxLike:(e,t)=>{let[n,s]=Ct(t),r=se.get(e.vfs),o=r?.sessions.get(n);return!!o&&s.test(xr(r,o))},tmuxscreenLike:(e,t)=>{let[n,s]=Ct(t),r=se.get(e.vfs)?.sessions.get(n);return!!r&&r.windows.some(o=>G(o.tree).some(i=>s.test(i.text)))},tmuxoptLike:(e,t)=>{let[n,s]=Ct(t);return s.test(se.get(e.vfs)?.opt[n]??"")},looked:(e,t)=>{let n=se.get(e.vfs),s=n?.sessions.get(t.trim());return!!s&&n.look(s)>0},unlooked:(e,t)=>{let n=se.get(e.vfs),s=n?.sessions.get(t.trim());return!!s&&n.look(s)===0}},jn=`
.tmx{display:flex;flex-direction:column}.tmx-b{flex:1;min-height:0;display:flex}.tmx-n{display:flex;min-width:0;min-height:0;gap:1px;background:#3a4a45}.tmx-n.v{flex-direction:column}.tmx-b>.tmx-n,.tmx-b>.tmx-p{flex:1}.tmx-c{display:flex;min-width:0;min-height:0}.tmx-p{flex:1;min-width:0;min-height:0;display:flex;position:relative;background:#0c1211;outline:1px solid transparent}.tmx:not(.one) .tmx-p.on{outline-color:#34a853;z-index:1}.tmx:not(.one) .tmx-p:not(.on) .term{color:#a9b8b3}.tmx-p .t-keys{display:none}.tmx-p .t-scroll{padding:3px 7px}
.tmx-s{flex:none;display:flex;gap:4px;padding:1px 8px;font:400 13.5px/1.6 var(--mono);background:#34a853;color:#0c1211;white-space:pre;overflow:hidden}.tmx-s[hidden]{display:none}.tmx-w{flex:1;overflow:hidden;display:flex}.tmx-w button{font:inherit;color:inherit;padding:0 1px}.tmx-w button.on{font-weight:700}.tmx-r{overflow:hidden;text-overflow:ellipsis}.tmx-s.ask{background:#d6b11f!important;color:#0c1211!important}.tmx-s input{flex:1;min-width:40px;border:0;background:transparent;color:inherit;font:inherit;outline:0;padding:0}
.tmx-k{display:none}.tmx-m{position:absolute;left:0;right:0;bottom:0;background:#d6b11f;color:#0c1211;padding:2px 8px;font:400 13.5px/1.6 var(--mono);z-index:5}.tmx-o{position:absolute;inset:0;z-index:4;background:#0c1211;overflow:auto;display:flex;flex-direction:column;align-items:stretch;padding:6px 8px}.tmx-o pre{margin:0;font:inherit;white-space:pre-wrap;overflow:auto;flex:1}.tmx-o>button{font:inherit;color:inherit;text-align:left;white-space:pre;padding:3px 6px}.tmx-o>button.on{background:#d6b11f;color:#0c1211}.tmx-x{flex:none}.tmx-o.clk{align-items:center;justify-content:center;font-size:44px;color:#6fcdf8}.tmx-q{position:absolute;inset:0;display:grid;place-items:center;font:700 54px var(--mono);color:#6fcdf8;pointer-events:none;z-index:3}.tmx-q.on{color:#ff7a6b}.tmx-cp{position:absolute;top:0;right:0;background:#d6b11f;color:#0c1211;padding:0 6px;font:400 13px/1.6 var(--mono);z-index:3}
@media (pointer:coarse){.tmx-k{display:flex;gap:5px;padding:6px 8px;overflow-x:auto;background:#161f1d;flex:none;scrollbar-width:none}.tmx-k button{padding:7px 11px;border-radius:7px;background:#24302c;font-size:13px;flex:none;min-height:34px}.tmx-k .hot{background:#245c36}.is-full:has(.tmx) .t-keys{display:none}}
@container app (max-width:660px){.tmx-r{display:none}}`;var Y={tidescan:{app:["tidescan"],v:["1.9.4","2.2.0","2.3.0","2.3.1","3.0.0"],by:"Harbour Tools",sum:"Finds pages and folders on a web server",deps:["httpkit>=1.4","colourline"],lic:"MIT",home:"https://boatyard.example/harbour/tidescan",day:"2023-04-11"},tidescann:{app:["tidescan"],v:["9.9.9"],by:"qx81",sum:"tidescan fast",deps:[],lic:"UNKNOWN",home:"",day:"2026-11-14",bad:!0},"tide-scan":{app:["tide-scan"],v:["0.1.0"],by:"M. Larsson",sum:"Prints the tides of a harbour as a table",deps:[],lic:"BSD-3-Clause",home:"https://boatyard.example/larsson/tide-scan",day:"2021-02-03"},logmoor:{app:["logmoor"],v:["1.1.0","1.2.0"],by:"Harbour Tools",sum:"Adds a time stamp to every line of a log",deps:["colourline"],lic:"Apache-2.0",home:"https://boatyard.example/harbour/logmoor",day:"2024-08-30"},httpkit:{app:[],v:["1.4.2"],by:"Harbour Tools",sum:"A small library for HTTP",deps:[],lic:"MIT",day:"2022-01-09"},colourline:{app:[],v:["0.8.1"],by:"Harbour Tools",sum:"Colours for the terminal",deps:[],lic:"MIT",day:"2022-05-19"}},he={"boatyard.example/harbour/keel":{app:"keel",v:["v1.3.0","v1.4.1","v1.4.2","v1.5.0"]},"boatyard.example/harbour/keel/v2":{app:"keel",v:["v2.0.0"]},"boatyard.example/harbour/sumcheck":{app:"sumcheck",v:["v0.6.0"]}},Nt=["tidescan","tide-scan","logmoor","keel","sumcheck"],_n=(e,t)=>{let n=o=>o.replace(/^v/,"").split(".").map(Number),[s,r]=[n(e),n(t)];for(let o=0;o<3;o++)if((s[o]??0)!==(r[o]??0))return(s[o]??0)-(r[o]??0);return 0},Ce=e=>[...e].sort(_n),te=e=>e.toLowerCase().replace(/[._]+/g,"-"),Ee=e=>{let t=/^([A-Za-z0-9][\w.-]*?)(?:\[[\w,]+\])?\s*(?:(==|>=|<=|~=|<|>)\s*([\w.]+))?$/.exec(e);return t?{n:te(t[1]),op:t[2],v:t[3]}:null},le=(e,t)=>{let n=Ce(e.v);return t.op?n.filter(s=>{let r=_n(s,t.v);return{"==":r===0,">=":r>=0,"<=":r<=0,"<":r<0,">":r>0,"~=":r>=0&&s.split(".")[0]===t.v.split(".")[0]}[t.op]}).at(-1):n.at(-1)},Wn=e=>({home:e.who.home,venvs:e.who.home+"/.local/share/pipx/venvs",bin:e.who.home+"/.local/bin"}),Ke="Python 3.12.3",de=(e,t)=>[...e.tryGet(t+"/.local/share/pipx/venvs")?.c?.keys()??[]].sort().map(s=>{try{return JSON.parse(e.tryGet(`${t}/.local/share/pipx/venvs/${s}/pipx_metadata.json`).data)}catch{return null}}).filter(Boolean).map(s=>({n:s.main_package.package,v:s.main_package.package_version,apps:s.main_package.apps,spec:s.main_package.package_or_url,inj:Object.values(s.injected_packages??{})})),Fn=(e,t)=>(e.sh.vars.PATH??"").split(":").includes(t),Oe=(e,t)=>{e.vfs.exists(t)||e.vfs.mkdir(t,e.who,{parents:!0})},Dt=(e,t,n)=>`Some possibly relevant errors from pip install:
    ERROR: Could not find a version that satisfies the requirement ${e}${t??""} (from versions: ${n?Ce(n.v).join(", "):"none"})
    ERROR: No matching distribution found for ${e}${t??""}

Error installing ${e}.
`;function Lt(e,t,n,s,r){let o=Wn(e),i=e.vfs,a=`${o.venvs}/${n}`;Oe(e,a+"/bin"),Oe(e,o.bin),Oe(e,`${a}/lib/python3.12/site-packages/${n.replace(/-/g,"_")}`),i.write(`${a}/lib/python3.12/site-packages/${n.replace(/-/g,"_")}/__init__.py`,`__version__ = "${s}"
`,e.who),i.write(`${a}/pyvenv.cfg`,`home = /usr/bin
include-system-site-packages = false
version = 3.12.3
`,e.who);let l=i.tryGet(`${a}/pipx_metadata.json`)?.data,p={};try{p=JSON.parse(l).injected_packages}catch{}i.write(`${a}/pipx_metadata.json`,JSON.stringify({injected_packages:p??{},main_package:{app_paths:t.app.map(c=>`${a}/bin/${c}`),apps:t.app,include_apps:!0,package:n,package_or_url:r,package_version:s},pipx_metadata_version:"0.4",python_version:Ke,venv_args:[]},null,4)+`
`,e.who);for(let c of t.app){i.write(`${a}/bin/${c}`,"ELF"+c+"@"+s+(t.bad?"!":""),e.who,{bin:!0,mode:493}),i.chmod(`${a}/bin/${c}`,493,e.who);let g=`${o.bin}/${c}`;i.tryGet(g,{follow:!1})&&i.remove(g,e.who),i.link(`${a}/bin/${c}`,g,e.who)}}var Gn=`usage: pipx [-h] [--quiet] [--verbose] [--version]
            {install,uninject,inject,upgrade,upgrade-all,uninstall,uninstall-all,reinstall,reinstall-all,list,run,runpip,ensurepath,environment,completions}
            ...
`;async function jt(e){let[t,...n]=e.args,s=Wn(e),r=e.vfs,o=async c=>{e.tty&&await e.wait(c)},i=n.filter(c=>c[0]!=="-"||c==="--"),a=new Set(n.filter(c=>c[0]==="-")),l=()=>de(r,s.home);if(t==="--version")return e.out(`1.4.3
`),0;if(!t||t==="-h"||t==="--help")return e.out(Gn+`
Install and execute apps from Python packages.
`),t?0:1;if(t==="environment")return e.out(`Environment variables (set by user):

PIPX_HOME=
PIPX_BIN_DIR=

Derived values (computed by pipx):
PIPX_HOME=${s.home}/.local/share/pipx
PIPX_BIN_DIR=${s.bin}
PIPX_LOCAL_VENVS=${s.venvs}
`),0;if(t==="list"){let c=l();return c.length?a.has("--short")?(e.out(c.map(g=>`${g.n} ${g.v}
`).join("")),e.sh.note("pipx","list"),0):(e.out(`venvs are in ${s.venvs}
apps are exposed on your $PATH at ${s.bin}
manual pages are exposed at ${s.home}/.local/share/man
`+c.map(g=>`   package ${g.n} ${g.v}, installed using ${Ke}
${g.apps.map(u=>`    - ${u}
`).join("")}${a.has("--include-injected")&&g.inj.length?`    Injected Packages:
${g.inj.map(u=>`      - ${u.package} ${u.package_version}
`).join("")}`:""}`).join("")),e.sh.note("pipx","list"),0):(e.err(`nothing has been installed with pipx 😴
`),0)}if(t==="ensurepath"){let c=s.home+"/.bashrc",g=r.tryGet(c)?.data??"";return Fn(e,s.bin)||/\.local\/bin/.test(g)?(e.out(`${s.bin} is already in PATH.

⚠️  All pipx binary directories have been added to PATH. If you are sure you want to proceed, try again with the '--force' flag.

Otherwise pipx is ready to go! ✨ 🌟 ✨
`),0):(r.write(c,`${g.replace(/\n*$/,`
`)}
# Created by \`pipx\` on ${N("%F %T",e.sh.now())}
export PATH="$PATH:${s.bin}"
`,e.who),e.out(`Success! Added ${s.bin} to the PATH environment variable.

Consider adding shell completions for pipx. Run 'pipx completions' for
instructions.

You will need to open a new terminal or re-login for the PATH changes to take
effect.

Otherwise pipx is ready to go! ✨ 🌟 ✨
`),e.sh.note("pipx","ensurepath"),0)}let p=()=>i.length?0:(e.err(`usage: pipx ${t} [-h] ...
pipx ${t}: error: the following arguments are required: package_spec
`),2);if(t==="install"){if(p())return 2;let c=0;for(let g of i){if(/^git\+|^https?:|^\.|\//.test(g))return e.err(`Fatal error from pip prevented installation. Full pip output in file:
    ${s.home}/.local/state/pipx/log/cmd_pip_errors.log

ERROR: this simulated computer installs only from the package index.
`),1;let h=Ee(g);if(!h)return e.err(`Unable to parse package spec: ${g}
`),1;let y=Y[h.n],m=y&&le(y,h);if(e.tty&&e.err(`creating virtual environment...
`),await o(260),!m){e.err(Dt(h.n,h.op?h.op+h.v:"",y)),c=1;continue}if(!y.app.length){e.err(`
No apps associated with package ${h.n}. Try again with '--include-deps' to include apps of dependent packages, which are listed above. If you are attempting to install a library, pipx should not be used. Consider using pip or a similar tool instead.
`),c=1;continue}if(r.exists(`${s.venvs}/${h.n}`)&&!a.has("--force")&&!a.has("-f")){e.out(`'${h.n}' already seems to be installed. Not modifying existing installation
in '${s.venvs}/${h.n}'. Pass '--force' to force
installation.
`);continue}e.tty&&e.err(`installing ${h.n} from spec '${g}'...
`),await o(420),Lt(e,y,h.n,m,g),e.sh.note("pipx-installed",`${h.n} ${m}`),y.bad&&e.sh.note("typosquat",h.n),e.out(`  installed package ${h.n} ${m}, installed using ${Ke}
  These apps are now globally available
${y.app.map(w=>`    - ${w}
`).join("")}`),Fn(e,s.bin)||e.err(`⚠️  Note: '${s.bin}' is not on your PATH environment variable.
    These apps will not be globally accessible until your PATH is updated. Run
    \`pipx ensurepath\` to automatically add it, or manually modify your PATH in
    your shell's config file (i.e. ~/.bashrc).
`),e.out(`done! ✨ 🌟 ✨
`)}return c}if(t==="uninstall"||t==="uninstall-all"){let c=t==="uninstall-all"?l().map(u=>u.n):i.map(te);if(t==="uninstall"&&p())return 2;let g=0;for(let u of c){let h=l().find(y=>y.n===u);if(!h){e.err(`Nothing to uninstall for ${u} 😴
`),g=1;continue}for(let y of h.apps){let m=`${s.bin}/${y}`;r.tryGet(m,{follow:!1})&&r.remove(m,e.who)}r.remove(`${s.venvs}/${u}`,e.who,{recursive:!0}),e.out(`uninstalled ${u}! ✨ 🌟 ✨
`),e.sh.note("pipx-removed",u)}return g}if(t==="upgrade"||t==="upgrade-all"){if(t==="upgrade"&&p())return 2;let c=0;for(let g of t==="upgrade"?i.map(te):l().map(u=>u.n)){let u=l().find(y=>y.n===g);if(!u)return e.err(`Package is not installed. Expected to find
${s.venvs}/${g}, but it does not exist.
`),1;let h=le(Y[g],{});if(await o(300),h===u.v){t==="upgrade"&&e.out(`${g} is already at latest version ${u.v} (location: ${s.venvs}/${g})
`);continue}c++,Lt(e,Y[g],g,h,g),e.out(`upgraded package ${g} from ${u.v} to ${h} (location: ${s.venvs}/${g})
`),e.sh.note("pipx-upgraded",`${g} ${h}`)}return t==="upgrade-all"&&!c&&e.out(`Versions did not change after running 'pipx upgrade' for each package 😴
`),0}if(t==="inject"){let c=te(i[0]??""),g=`${s.venvs}/${c}/pipx_metadata.json`;if(!r.exists(g))return e.err(`Can't inject ${i[1]??""} into nonexistent Virtual Environment ${c}.
`),1;let u=JSON.parse(r.read(g,e.who));for(let h of i.slice(1)){let y=Ee(h),m=y&&Y[y.n],w=m&&le(m,y);if(!w)return e.err(Dt(h)),1;u.injected_packages[y.n]={package:y.n,package_version:w},e.out(`  injected package ${y.n} into venv ${c}
done! ✨ 🌟 ✨
`)}return r.write(g,JSON.stringify(u,null,4)+`
`,e.who),0}if(t==="run"){let c=n.findIndex(y=>y[0]!=="-"),g=Ee(n[c]??""),u=g&&Y[g.n];if(!u||!le(u,g))return e.err(Dt(g?.n??"?")),1;await o(500);let h=u.app[0];return e.sh.cmds[h]({...e,name:h,args:n.slice(c+1),once:le(u,g)})}if(t==="runpip")return Xe({...e,args:n.slice(1),venv:te(i[0]??"")});if(["reinstall","reinstall-all"].includes(t)){for(let c of l().filter(g=>t==="reinstall-all"||i.includes(g.n)))Lt(e,Y[c.n],c.n,c.v,c.spec),e.out(`uninstalled ${c.n}! ✨ 🌟 ✨
  installed package ${c.n} ${c.v}, installed using ${Ke}
done! ✨ 🌟 ✨
`);return 0}return t==="completions"?(e.out(`Add the appropriate command to your shell's config file
so that it is run on startup.

bash:
    eval "$(register-python-argcomplete pipx)"
`),0):(e.err(`${Gn}pipx: error: argument command: invalid choice: '${t}' (choose from 'install', 'uninject', 'inject', 'upgrade', 'upgrade-all', 'uninstall', 'uninstall-all', 'reinstall', 'reinstall-all', 'list', 'run', 'runpip', 'ensurepath', 'environment', 'completions')
`),2)}var zn=`error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.
    
    If you wish to install a non-Debian-packaged Python package,
    create a virtual environment using python3 -m venv path/to/venv.
    Then use path/to/venv/bin/python and path/to/venv/bin/pip. Make
    sure you have python3-full installed.
    
    If you wish to install a non-Debian packaged Python application,
    it may be easiest to use pipx install xyz, which will manage a
    virtual environment for you. Make sure you have pipx installed.
    
    See /usr/share/doc/python3.12/README.venv for more information.

note: If you believe this is a mistake, please contact your Python installation or OS distribution provider. You can override this, at the risk of breaking your Python installation or OS, by passing --break-system-packages.
hint: See PEP 668 for the detailed specification.
`,qe=(e,t)=>`${e.replace(/-/g,"_")}-${t}-py3-none-any.whl`,vr=(e,t)=>`PK ${e} ${t} wheel, simulated
${Y[e].by}
`;function Xe(e){let[t,...n]=e.args,s=n.filter(i=>i[0]!=="-"),r=new Set(n.filter(i=>i[0]==="-"));if(t==="--version"||t==="-V")return e.out(`pip 24.0 from /usr/lib/python3/dist-packages/pip (python 3.12)
`),0;if(!t)return e.out(`
Usage:   
  pip <command> [options]

Commands:
  install                     Install packages.
  download                    Download packages.
  uninstall                   Uninstall packages.
  freeze                      Output installed packages in requirements format.
  list                        List installed packages.
  show                        Show information about installed packages.
  index                       Inspect information available from package indexes.
  hash                        Compute hashes of package archives.
`),0;let o=()=>{if(e.venv){let i=de(e.vfs,e.who.home).find(a=>a.n===e.venv);return i?[[i.n,i.v],...(Y[i.n]?.deps??[]).map(a=>{let l=a.split(/[<>=]/)[0];return[l,Y[l].v.at(-1)]}),...i.inj.map(a=>[a.package,a.package_version])]:[]}return[["cryptography","41.0.7"],["pip","24.0"],["PyYAML","6.0.1"],["requests","2.31.0"],["setuptools","68.1.2"]]};if(t==="install"){if(!s.length)return e.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;if(!r.has("--break-system-packages")&&!e.sh.get("VIRTUAL_ENV")&&!e.venv)return e.err(zn),e.sh.note("pip","refused"),1;for(let i of s){let a=Ee(i),l=a&&Y[a.n],p=l&&le(l,a);if(!p)return e.err(`ERROR: Could not find a version that satisfies the requirement ${i} (from versions: ${l?Ce(l.v).join(", "):"none"})
ERROR: No matching distribution found for ${i}
`),1;e.out(`Collecting ${i}
  Downloading ${qe(a.n,p)} (41 kB)
Installing collected packages: ${a.n}
Successfully installed ${a.n}-${p}
`)}return e.sh.note("pip",r.has("--break-system-packages")?"forced":"installed"),0}if(t==="index"){if(s[0]!=="versions"||!s[1])return e.err(`ERROR: Need an action (versions) to perform.
`),1;let i=Y[te(s[1])];if(e.err(`WARNING: pip index is currently an experimental command. It may be removed/changed in a future release without prior warning.
`),!i)return e.err(`ERROR: No matching distribution found for ${s[1]}
`),1;let a=Ce(i.v).reverse();return e.out(`${te(s[1])} (${a[0]})
Available versions: ${a.join(", ")}
`),0}if(t==="download"){for(let i of s){let a=Ee(i),l=a&&Y[a.n],p=l&&le(l,a);if(!p)return e.err(`ERROR: No matching distribution found for ${i}
`),1;e.vfs.write(e.abs(qe(a.n,p)),vr(a.n,p),e.who,{bin:!0}),e.out(`Collecting ${i}
  Downloading ${qe(a.n,p)} (41 kB)
Saved ./${qe(a.n,p)}
Successfully downloaded ${a.n}
`)}return 0}if(t==="hash"){let i=e.input(s);if(i.bad)return 1;for(let a of i)e.out(`${a.name}:
--hash=sha256:${D(I(R(a.text)))}
`);return 0}if(t==="list"){let i=o(),a=Math.max(7,...i.map(l=>l[0].length));return e.out(`${"Package".padEnd(a)} Version
${"-".repeat(a)} -------
${i.map(([l,p])=>`${l.padEnd(a)} ${p}
`).join("")}`),0}if(t==="freeze")return e.out(o().filter(([i])=>!["pip","setuptools"].includes(i)).map(([i,a])=>`${i}==${a}
`).join("")),0;if(t==="show"){for(let i of s){let a=o().find(p=>te(p[0])===te(i));if(!a)return e.err(`WARNING: Package(s) not found: ${i}
`),1;let l=Y[te(i)];e.out(`Name: ${a[0]}
Version: ${a[1]}
Summary: ${l?.sum??""}
Home-page: ${l?.home??""}
Author: ${l?.by??""}
License: ${l?.lic??""}
Requires: ${(l?.deps??[]).map(p=>p.split(/[<>=]/)[0]).join(", ")}
`)}return 0}return t==="uninstall"?(e.err(zn),1):(e.err(`ERROR: unknown command "${t}"
`),1)}var Ve=e=>({GOARCH:"amd64",GOBIN:e.sh.get("GOBIN")||"",GOMODCACHE:e.who.home+"/go/pkg/mod",GOOS:"linux",GOPATH:e.sh.get("GOPATH")||e.who.home+"/go",GOPROXY:"https://proxy.golang.org,direct",GOROOT:"/usr/lib/go-1.22",GOSUMDB:"sum.golang.org",GOVERSION:"go1.22.2"}),kr=(e,t)=>btoa(String.fromCharCode(...I(R(e+"@"+t)))),Ye=e=>{let t=/^\x7fELF([\w-]+)@(v[\d.]+)#(\S+)$/.exec(e?.data??"");return t&&{app:t[1],v:t[2],mod:t[3]}};async function Ft(e){let[t,...n]=e.args;if(!t||t==="help")return e.err(`Go is a tool for managing Go source code.

Usage:

	go <command> [arguments]

The commands are:

	build       compile packages and dependencies
	clean       remove object files and cached files
	env         print Go environment information
	install     compile and install packages and dependencies
	list        list packages or modules
	version     print Go version

Use "go help <command>" for more information about a command.
`),t?0:2;if(t==="version"){if(!n.length)return e.out(`go version go1.22.2 linux/amd64
`),0;let s=n.includes("-m"),r=0;for(let o of n.filter(i=>i[0]!=="-")){let i=e.vfs.tryGet(e.abs(o),{who:e.who});if(!i){e.err(`stat ${o}: no such file or directory
`),r=1;continue}let a=Ye(i);if(!a){e.err(`${o}: could not read Go build info from ${o}: not a Go executable
`),r=1;continue}e.out(`${o}: go1.22.2
${s?`	path	${a.mod}
	mod	${a.mod}	${a.v}	h1:${kr(a.mod,a.v)}
	build	-buildmode=exe
	build	-compiler=gc
	build	CGO_ENABLED=1
	build	GOARCH=amd64
	build	GOOS=linux
`:""}`),e.sh.note("go-version-m",a.app)}return r}if(t==="env"){let s=Ve(e),r=n.filter(o=>o[0]!=="-");return e.out(r.length?r.map(o=>(s[o]??"")+`
`).join(""):Object.entries(s).map(([o,i])=>`${o}='${i}'
`).join("")),0}if(t==="install"){if(!n.length)return e.err(`go: go.mod file not found in current directory or any parent directory; see 'go help modules'
`),1;for(let s of n.filter(r=>r[0]!=="-")){let[r,o]=s.split("@");if(!o)return e.err(`go: 'go install' requires a version when current directory is not in a module
	Try 'go install ${r}@latest' to install the latest version
`),1;let i=he[r];if(!i)return e.err(`go: ${s}: unrecognized import path "${r}": https fetch: Get "https://${r}?go-get=1": dial tcp: lookup ${r.split("/")[0]}: no such host
`),1;let a=o==="latest"?Ce(i.v).at(-1):i.v.includes(o)?o:null;if(!a)return e.err(`go: ${s}: ${r}@${o}: invalid version: unknown revision ${o}
`),1;e.err(`go: downloading ${r} ${a}
`),e.tty&&await e.wait(700);let l=Ve(e),p=l.GOBIN||l.GOPATH+"/bin";Oe(e,p),Oe(e,`${l.GOMODCACHE}/${r}@${a}`),e.vfs.write(`${p}/${i.app}`,`ELF${i.app}@${a}#${r}`,e.who,{bin:!0}),e.vfs.chmod(`${p}/${i.app}`,493,e.who),e.sh.note("go-installed",`${i.app} ${a}`)}return 0}if(t==="clean"){if(n.includes("-modcache")){let s=Ve(e).GOMODCACHE;e.vfs.exists(s)&&e.vfs.remove(s,e.who,{recursive:!0}),e.sh.note("go-clean")}else if(n.includes("-i")&&n.at(-1)!=="-i"){let s=`${Ve(e).GOPATH}/bin/${n.at(-1).split("/").pop()}`;e.vfs.exists(s)&&e.vfs.remove(s,e.who)}return 0}if(t==="list"){let s=/^(.*)@latest$/.exec(n.at(-1)??""),r=s&&he[s[1]],o=n.at(-1)?.replace(/@.*/,"");return n.includes("-versions")&&he[o]?(e.out(`${o} ${he[o].v.join(" ")}
`),0):r?(e.out(`${s[1]} ${r.v.at(-1)}
`),0):(e.err(`go: cannot find main module
`),1)}return e.err(`go ${t}: unknown command
Run 'go help' for usage.
`),2}var Gt=(e,t)=>{if(e.once)return e.once;let n=e.sh.find(e.name.includes("/")?e.name:t),s=n?.path&&e.vfs.tryGet(n.path);return/@v?([\d.]+)/.exec(s?.data??"")?.[1]??/^[\d.]+/.exec(e.vfs.sys?.pkgs?.[t]?.ver??"")?.[0]?.replace(/\.$/,"")??{keel:"1.4.2"}[t]??"2.3.1"},Un={pipx:(e,t)=>{let[n,s]=t.split(/,\s*/),r=de(e.vfs,e.home??"/home/learner").find(o=>o.n===n.trim());return!!r&&(!s||r.v===s.trim())},nopipx:(e,t)=>!de(e.vfs,e.home??"/home/learner").some(n=>n.n===t.trim()),pinnedpipx:(e,t)=>{let n=de(e.vfs,e.home??"/home/learner").find(s=>s.n===t.trim());return!!n&&/==/.test(n.spec)},gobin:(e,t)=>{let[n,s]=t.split(/,\s*/),r=Ye(e.vfs.tryGet(`${e.home??"/home/learner"}/go/bin/${n.trim()}`));return!!r&&(!s||r.v===s.trim())}};var zt=e=>D(e.slice().reverse()).toUpperCase(),qn=R("Ed"),Tr=R("ED"),_t=(e=B)=>{let t=e(8),n=mn(e);return{id:t,d:n.d,pub:n.pub}},Je=e=>`untrusted comment: minisign public key ${zt(e.id)}
${U(L(qn,e.id,e.pub))}
`,Wt=e=>U(L(qn,e.id,e.pub)),Ut=(e,t,n,s="signature from minisign secret key")=>{let r=kt(e.d,$t(t),e.pub),o=kt(e.d,L(r,R(n)),e.pub);return`untrusted comment: ${s}
${U(L(Tr,e.id,r))}
trusted comment: ${n}
${U(o)}
`},Hn=e=>{let t=e.trim().split(`
`).at(-1).trim();try{let n=K(t);return n.length===42&&n[0]===69?{id:n.slice(2,10),pub:n.slice(10)}:null}catch{return null}};function Er(e,t,n){let s=t.split(`
`),r,o;try{r=K(s[1]??""),o=K(s[3]??"")}catch{return{e:"format"}}if(r.length!==74||o.length!==64||!/^untrusted comment: /.test(s[0])||!/^trusted comment: /.test(s[2]))return{e:"format"};let i=r.slice(2,10);if(!an(i,e.id))return{e:"key",id:i};let a=r.slice(10),l=r[1]===68;if(!St(e.pub,l?$t(n):n,a))return{e:"sig"};let p=s[2].slice(17);return St(e.pub,L(a,R(p)),o)?{ok:!0,tc:p}:{e:"comment"}}var me=`Usage:
minisign -G [-f] [-p pubkey_file] [-s seckey_file] [-W]
minisign -R [-s seckey_file] [-p pubkey_file]
minisign -C [-s seckey_file] [-W]
minisign -S [-l] [-x sig_file] [-s seckey_file] [-c untrusted_comment]
            [-t trusted_comment] -m file [file ...]
minisign -V [-H] [-x sig_file] [-p pubkey_file | -P pubkey] [-o] [-q] -m file

-G                generate a new key pair
-S                sign files
-V                verify that a signature is valid for a given file
-m <file>         file to sign/verify
-p <pubkey_file>  public key file (default: ./minisign.pub)
-P <pubkey>       public key, as a base64 string
-s <seckey_file>  secret key file (default: ~/.minisign/minisign.key)
-W                do not encrypt/decrypt the secret key with a password
-x <sigfile>      signature file (default: <file>.minisig)
-t <comment>      add a one-line trusted comment
-q                quiet mode, suppress output
-Q                pretty quiet mode, only print the trusted comment
-f                force. Combined with -G, overwrite a previous key pair
-v                display version number
`,Bn=(e,t)=>I(L(t,R(e)));async function Vn(e){let t={},n=e.vfs,s="mpPsxct";for(let a=0;a<e.args.length;a++){let l=e.args[a];if(l==="--version"){t.v=1;continue}if(l[0]!=="-"||l.length<2)return e.err(me),2;for(let p=1;p<l.length;p++){let c=l[p];if(s.includes(c)){if(t[c]=l.slice(p+1)||e.args[++a],t[c]===void 0)return e.err(`minisign: option requires an argument -- '${c}'
${me}`),2;break}if(!"GSVRCWfHlqQov".includes(c))return e.err(`minisign: invalid option -- '${c}'
${me}`),2;t[c]=1}}if(t.v)return e.out(`minisign 0.11
`),0;let r=e.abs(t.s??e.who.home+"/.minisign/minisign.key"),o=e.abs(t.p??"minisign.pub"),i=(a,l)=>{let p=n.tryGet(a,{who:e.who});return p?(n.read(a,e.who),_(p)):(e.err(`${l}: No such file or directory
`),null)};if(t.G){if(!t.f&&n.exists(r))return e.err(`Key generation aborted:
${t.s??r} already exists.

If you really want to overwrite the existing key pair, add the -f switch to
force this operation.
`),1;let a=null;if(!t.W){e.out(`Please enter a password to protect the secret key.

`);let c=await e.term.ask("Password: ",{secret:!0}),g=await e.term.ask("Password (one more time): ",{secret:!0});if(c!==g)return e.err(`Passwords don't match
`),1;e.out(`Deriving a key from the password in order to encrypt the secret key... done

`);let u=B(16);a=[U(u),Bn(c,u)]}let l=_t(),p=r.slice(0,r.lastIndexOf("/"));return n.exists(p)||n.mkdir(p,e.who,{parents:!0,mode:448}),n.write(r,`untrusted comment: minisign encrypted secret key
${btoa(JSON.stringify({sim:1,id:U(l.id),salt:a?.[0],d:U(a?bt(l.d,a[1]):l.d),chk:D(I(l.pub)).slice(0,8)}))}
`,e.who),n.chmod(r,384,e.who),n.write(o,Je(l),e.who),e.out(`The secret key was saved as ${t.s??r} - Keep it secret!
The public key was saved as ${t.p??"minisign.pub"} - That one can be public.

Files signed using this key pair can be verified with the following command:

minisign -Vm <file> -P ${Wt(l)}
`),e.sh.note("minisign","key"),0}if(t.S||t.R){let a=i(r,t.s??r);if(!a)return 1;let l;try{l=JSON.parse(atob(new TextDecoder().decode(a).split(`
`)[1]))}catch{return e.err(`Error while loading the secret key file
`),1}let p=K(l.d);if(l.salt){let u=await e.term.ask("Password: ",{secret:!0});if(e.out(`Deriving a key from the password and decrypting the secret key... done

`),p=bt(p,Bn(u,K(l.salt))),D(I(vt(p))).slice(0,8)!==l.chk)return e.err(`Wrong password for that key
`),1}let c={id:K(l.id),d:p,pub:vt(p)};if(t.R)return n.write(o,Je(c),e.who),0;if(!t.m)return e.err(me),2;let g=i(e.abs(t.m),t.m);return g?(n.write(e.abs(t.x??t.m+".minisig"),Ut(c,g,t.t??`timestamp:${Math.floor(e.sh.now()/1e3)}	file:${t.m.split("/").pop()}	hashed`,t.c),e.who),e.sh.note("minisign","signed"),0):1}if(t.V){if(!t.m)return e.err(me),2;let a;if(t.P)a=Hn(t.P);else{let u=i(o,t.p??"minisign.pub");if(!u)return 2;a=Hn(new TextDecoder().decode(u))}if(!a)return e.err(`base64 conversion failed - was an actual public key given?
`),2;let l=t.x??t.m+".minisig",p=i(e.abs(l),l);if(!p)return 2;let c=i(e.abs(t.m),t.m);if(!c)return 2;let g=Er(a,new TextDecoder().decode(p),c);return g.ok?(t.Q?e.out(g.tc+`
`):t.q||e.out(`Signature and comment signature verified
Trusted comment: ${g.tc}
`),e.sh.note("minisign-ok",e.abs(t.m)),0):(g.e==="key"?e.err(`Signature key id in ${l} is ${zt(g.id)}
but the key id in the public key is ${zt(a.id)}
`):t.q||e.err({sig:`Signature verification failed
`,comment:`Comment signature verification failed
`,format:`Untrusted signature comment should start with "untrusted comment: "
`}[g.e]),e.sh.note("minisign-bad",e.abs(t.m)),g.e==="format"?2:1)}return e.err(me),2}var Cr=new Uint32Array(256).map((e,t)=>{for(let n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),Ht=e=>{let t=4294967295;for(let n of e)t=Cr[(t^n)&255]^t>>>8;return(t^4294967295)>>>0},ne=(e,t=4)=>Uint8Array.from({length:t},(n,s)=>e>>>8*(t-1-s)&255),q=(e,t=4)=>ne(e,t).reverse(),Ae=e=>L(R(e),[0]),ge=(e,t)=>{let n=L(R(e),t);return L(ne(t.length),n,ne(Ht(n)))},Pr=e=>{let t=1,n=0;for(let s of e)t=(t+s)%65521,n=(n+t)%65521;return(n<<16|t)>>>0},Ar=e=>{let t=[Uint8Array.of(120,1)];for(let n=0;n<e.length||!n;n+=65535){let s=e.subarray(n,n+65535);t.push(Uint8Array.of(n+65535>=e.length?1:0),q(s.length,2),q(s.length^65535,2),s)}return L(...t,ne(Pr(e)))},Pe=e=>String(e).padStart(2,"0");function Rr({w:e=32,h:t=18,text:n={},time:s,seed:r=1}){let o=1+e*3,i=Math.min(t,24),a=new Uint8Array(o*i);for(let p=0;p<i;p++)for(let c=0;c<e;c++){let g=p*o+1+c*3;a[g]=c*7+r*40&255,a[g+1]=p*11+r*17&255,a[g+2]=90}let l=[Uint8Array.of(137,80,78,71,13,10,26,10),ge("IHDR",L(ne(e),ne(t),[8,2,0,0,0]))];for(let[p,c]of Object.entries(n))l.push(ge("tEXt",L(Ae(p),R(c))));if(s){let p=/(\d+)\D(\d+)\D(\d+)\D(\d+)\D(\d+)\D(\d+)/.exec(s).slice(1).map(Number);l.push(ge("tIME",L(ne(p[0],2),p.slice(1))))}return l.push(ge("IDAT",Ar(a)),ge("IEND",new Uint8Array)),L(...l)}var Qe={Make:271,Model:272,Orientation:274,Software:305,ModifyDate:306,Artist:315,Copyright:33432},et={DateTimeOriginal:36867,CreateDate:36868,OffsetTime:36880,OffsetTimeOriginal:36881,ExifImageWidth:40962,ExifImageHeight:40963,SerialNumber:42033};function Ze(e,t){let n=t+2+12*e.length+4,s=[q(e.length,2)],r=[];for(let[o,i,a,l]of e)if(s.push(q(o,2),q(i,2),q(l)),a.length<=4)s.push(L(a,new Uint8Array(4-a.length)));else{let p=a.length%2?L(a,[0]):a;s.push(q(n)),r.push(p),n+=p.length}return L(...s,q(0),...r)}var Kn=(e,t)=>typeof t=="number"?[e,3,q(t,2),1]:[e,2,Ae(t),R(t).length+1],Xn=e=>{let t=Math.abs(e),n=Math.floor(t),s=Math.floor((t-n)*60+1e-9),r=Math.round(((t-n)*60-s)*60*100);return L(q(n),q(1),q(s),q(1),q(r),q(100))};function Bt({w:e=32,h:t=24,exif:n={},gps:s}){let r=Object.entries(n).filter(([p])=>Qe[p]).map(([p,c])=>Kn(Qe[p],c)),o=Object.entries(n).filter(([p])=>et[p]).map(([p,c])=>Kn(et[p],c)),i=p=>p.sort((c,g)=>c[0]-g[0]),a=[];if(r.length||o.length||s){let p=s?[[0,1,Uint8Array.of(2,3,0,0),4],[1,2,Ae(s[0]<0?"S":"N"),2],[2,5,Xn(s[0]),3],[3,2,Ae(s[1]<0?"W":"E"),2],[4,5,Xn(s[1]),3]]:null,c=(w,d)=>i([...r,...o.length?[[34665,4,q(w),1]]:[],...p?[[34853,4,q(d),1]]:[]]),g=Ze(c(0,0),8).length,u=o.length?Ze(i(o),8+g):new Uint8Array,h=p?Ze(p,8+g+u.length):new Uint8Array,y=L(R("II*\0"),q(8),Ze(c(8+g,8+g+u.length),8),u,h),m=L(R("Exif\0\0"),y);a.push(L([255,225],ne(m.length+2,2),m))}let l=Uint8Array.from({length:600},(p,c)=>(c*73+29)%251);return L([255,216],...a,[255,192,0,17,8],ne(t,2),ne(e,2),[3,1,34,0,2,17,1,3,17,1,255,218,0,12,3,1,0,2,17,3,17,0,63,0],l,[255,217])}var Mr=({info:e={},pages:t=1})=>{let n=["<< /Type /Catalog /Pages 2 0 R >>",`<< /Type /Pages /Count ${t} /Kids [] >>`,`<< ${Object.entries(e).map(([i,a])=>`/${i} (${String(a).replace(/[()\\]/g,"\\$&")})`).join(" ")} >>`],s=`%PDF-1.7
`,r=n.map((i,a)=>{let l=s.length;return s+=`${a+1} 0 obj
${i}
endobj
`,l}),o=s.length;return R(`${s}xref
0 4
0000000000 65535 f 
${r.map(i=>`${String(i).padStart(10,"0")} 00000 n 
`).join("")}trailer
<< /Size 4 /Root 1 0 R /Info 3 0 R >>
startxref
${o}
%%EOF
`)},Zn=e=>e.png?Rr(e.png):e.jpg?Bt(e.jpg):Mr(e.pdf),Ir={271:["Make","Make"],272:["Model","Camera Model Name"],274:["Orientation","Orientation"],305:["Software","Software"],306:["ModifyDate","Modify Date"],315:["Artist","Artist"],33432:["Copyright","Copyright"],36867:["DateTimeOriginal","Date/Time Original"],36868:["CreateDate","Create Date"],36880:["OffsetTime","Offset Time"],36881:["OffsetTimeOriginal","Offset Time Original"],40962:["ExifImageWidth","Exif Image Width"],40963:["ExifImageHeight","Exif Image Height"],42033:["SerialNumber","Serial Number"]},Dr={1:"Horizontal (normal)",3:"Rotate 180",6:"Rotate 90 CW",8:"Rotate 270 CW"},Yn=e=>{let t=Math.abs(e),n=Math.floor(t+1e-9),s=Math.floor((t-n)*60+1e-7),r=((t-n)*60-s)*60;return`${n} deg ${s}' ${Math.abs(r).toFixed(2)}"`};function pe(e){let t=M(e.subarray(0,12)),n=[],s=(i,a,l,p,c)=>n.push([i,a,String(l),p??l,c]),r=(i,a)=>{s("ImageSize","Image Size",`${i}x${a}`,`${i} ${a}`,"Composite");let l=i*a/1e6;s("Megapixels","Megapixels",l>=1?l.toFixed(1):l>=.001?l.toFixed(3):l.toFixed(6),l,"Composite")};if(t.startsWith("PNG")){n.type=["PNG","png","image/png"];let i=8,a=0,l=0,p=[];for(;i+8<=e.length;){let c=(e[i]<<24|e[i+1]<<16|e[i+2]<<8|e[i+3])>>>0,g=M(e.subarray(i+4,i+8)),u=e.subarray(i+8,i+8+c);if(g==="IHDR")a=u[2]<<8|u[3],l=u[6]<<8|u[7],s("ImageWidth","Image Width",a),s("ImageHeight","Image Height",l),s("BitDepth","Bit Depth",u[8]),s("ColorType","Color Type",{0:"Grayscale",2:"RGB",3:"Palette",6:"RGB with Alpha"}[u[9]]??u[9],u[9]),s("Compression","Compression","Deflate/Inflate",0),s("Filter","Filter","Adaptive",0),s("Interlace","Interlace","Noninterlaced",0);else if(g==="tEXt"){let h=u.indexOf(0),y=M(u.subarray(0,h)),m=new TextDecoder().decode(u.subarray(h+1));s(y.replace(/\s/g,""),y,m,m,"PNG")}else g==="tIME"&&s("ModifyDate","Modify Date",`${u[0]<<8|u[1]}:${Pe(u[2])}:${Pe(u[3])} ${Pe(u[4])}:${Pe(u[5])}:${Pe(u[6])}`);i+=12+c}return n.push(...p),r(a,l),n}if(e[0]===255&&e[1]===216){n.type=["JPEG","jpg","image/jpeg"];let i=2,a=0,l=0,p={},c={},g=[];for(;i+4<=e.length&&e[i]===255;){let u=e[i+1],h=e[i+2]<<8|e[i+3],y=e.subarray(i+4,i+2+h);if(u===225&&M(y.subarray(0,4))==="Exif"){s("ExifByteOrder","Exif Byte Order","Little-endian (Intel, II)","II","File");let m=y.subarray(6),w=(f,b)=>{let $=0;for(let v=b-1;v>=0;v--)$=$*256+(m[f+v]??0);return $},d=(f,b)=>{let $=Math.min(200,w(f,2));for(let v=0;v<$;v++){let S=f+2+12*v,k=w(S,2),T=w(S+2,2),E=w(S+4,4),O={1:1,2:1,3:2,4:4,5:8}[T]??1,P=O*E<=4?S+8:w(S+8,4);if(k===34665)d(w(S+8,4));else if(k===34853)d(w(S+8,4),!0);else{let A=T===2?new TextDecoder().decode(m.subarray(P,P+E-1)):T===5?Array.from({length:E},(C,z)=>w(P+8*z,4)/(w(P+8*z+4,4)||1)):T===1?[...m.subarray(P,P+E)]:w(P,O);if(b)p[k]=A,k===0&&s("GPSVersionID","GPS Version ID",A.join("."),A.join(" "),"GPS"),k===1&&s("GPSLatitudeRef","GPS Latitude Ref",A==="S"?"South":"North",A,"GPS"),k===3&&s("GPSLongitudeRef","GPS Longitude Ref",A==="W"?"West":"East",A,"GPS");else{let C=Ir[k];C&&(s(C[0],C[1],k===274?Dr[A]??A:A,A,"IFD0"),c[C[0]]=A)}}}};d(w(4,4))}else u>=192&&u<=194&&(l=y[1]<<8|y[2],a=y[3]<<8|y[4],g.push(["ImageWidth","Image Width",String(a),a,"File"],["ImageHeight","Image Height",String(l),l,"File"],["EncodingProcess","Encoding Process","Baseline DCT, Huffman coding",0,"File"],["BitsPerSample","Bits Per Sample",String(y[0]),y[0],"File"],["ColorComponents","Color Components",String(y[5]),y[5],"File"],["YCbCrSubSampling","Y Cb Cr Sub Sampling","YCbCr4:2:0 (2 2)","2 2","File"]));if(u===218)break;i+=2+h}if(n.push(...g),r(a,l),c.DateTimeOriginal&&c.OffsetTimeOriginal&&s("SubSecDateTimeOriginal","Date/Time Original",c.DateTimeOriginal+c.OffsetTimeOriginal,void 0,"Composite"),p[2]&&p[4]){let u=(f,b)=>(f[0]+f[1]/60+f[2]/3600)*(b==="S"||b==="W"?-1:1),h=u(p[2],p[1]),y=u(p[4],p[3]),m=`${Yn(h)} ${p[1]}`,w=`${Yn(y)} ${p[3]}`,d=f=>+f.toPrecision(15);s("GPSLatitude","GPS Latitude",m,d(h),"Composite"),s("GPSLongitude","GPS Longitude",w,d(y),"Composite"),s("GPSPosition","GPS Position",`${m}, ${w}`,`${d(h)} ${d(y)}`,"Composite")}return n}if(t.startsWith("%PDF-")){n.type=["PDF","pdf","application/pdf"];let i=M(e);s("PDFVersion","PDF Version",i.slice(5,8)),s("Linearized","Linearized","No");let a=/\/Count (\d+)/.exec(i);a&&s("PageCount","Page Count",a[1]);let l=/3 0 obj\n<< ([\s\S]*?) >>\nendobj/.exec(i);for(let p of(l?.[1]??"").matchAll(/\/(\w+) \(((?:\\.|[^\\)])*)\)/g)){let c=new TextDecoder().decode(yt(p[2].replace(/\\(.)/g,"$1"))),g={CreationDate:"CreateDate",ModDate:"ModifyDate"}[p[1]]??p[1],u=/^D:(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)([+-]\d\d)?'?(\d\d)?/.exec(c);s(g,g.replace(/([a-z])([A-Z])/g,"$1 $2"),u?`${u[1]}:${u[2]}:${u[3]} ${u[4]}:${u[5]}:${u[6]}${u[7]?`${u[7]}:${u[8]??"00"}`:""}`:c)}return n}if(!/[\x00-\x08\x0e-\x1f]/.test(M(e))&&e.length){let i=new TextDecoder().decode(e);return n.type=["TXT","txt","text/plain"],s("MIMEEncoding","MIME Encoding",/[^\x00-\x7f]/.test(i)?"utf-8":"us-ascii"),s("Newlines","Newlines",i.includes(`
`)?"Unix LF":"(none)"),s("LineCount","Line Count",i.split(`
`).length-(i.endsWith(`
`)?1:0)),s("WordCount","Word Count",(i.match(/\S+/g)??[]).length),n}return null}function tt(e,t){if(M(e.subarray(0,4))==="PNG"){let s=[e.subarray(0,8)],r=8;for(;r+8<=e.length;){let o=(e[r]<<24|e[r+1]<<16|e[r+2]<<8|e[r+3])>>>0,i=M(e.subarray(r+4,r+8)),a=i==="tEXt"?M(e.subarray(r+8,r+8+e.subarray(r+8,r+8+o).indexOf(0))):i==="tIME"?"ModifyDate":"";["tEXt","tIME","iTXt","zTXt"].includes(i)&&(!t||t.test(a.replace(/\s/g,"")))||s.push(e.subarray(r,r+12+o)),r+=12+o}return L(...s)}if(e[0]===255&&e[1]===216){let s=pe(e);if(t){let i={},a;for(let[h,,,y,m]of s)m==="IFD0"&&!t.test(h)&&(i[h]=y);let l=s.find(h=>h[0]==="GPSLatitude"),p=s.find(h=>h[0]==="GPSLongitude");l&&!t.test("GPSLatitude")&&(a=[l[3],p[3]]);let c=tt(e),g=s.find(h=>h[0]==="ImageWidth")[3],u=s.find(h=>h[0]==="ImageHeight")[3];return Bt({w:g,h:u,exif:i,gps:a})}let r=2,o=[e.subarray(0,2)];for(;r+4<=e.length&&e[r]===255;){let i=e[r+1],a=e[r+2]<<8|e[r+3];if(i===218)break;(i<225||i>239)&&o.push(e.subarray(r,r+2+a)),r+=2+a}return o.push(e.subarray(r)),L(...o)}return M(e.subarray(0,5))==="%PDF-"?R(new TextDecoder().decode(e).replace(/3 0 obj\n<< [\s\S]*? >>\nendobj/,`3 0 obj
<<  >>
endobj`)):null}var Lr=(e,t,n)=>{if(M(e.subarray(0,4))==="PNG"){let s=tt(e,new RegExp(`^${t}$`,"i"));return L(s.subarray(0,33),ge("tEXt",L(Ae(t),R(n))),s.subarray(33))}if(e[0]===255){let s=pe(e),r={},o;for(let[l,,,p,c]of s)c==="IFD0"&&(r[l]=p);let i=s.find(l=>l[0]==="GPSLatitude"),a=s.find(l=>l[0]==="GPSLongitude");return i&&(o=[i[3],a[3]]),!Qe[t]&&!et[t]?null:(r[t]=n,Bt({w:s.find(l=>l[0]==="ImageWidth")[3],h:s.find(l=>l[0]==="ImageHeight")[3],exif:r,gps:o}))}return null},Nr=e=>e<2e3?`${e} bytes`:e<1e4?`${(e/1e3).toFixed(1)} kB`:e<2e6?`${Math.round(e/1e3)} kB`:`${(e/1e6).toFixed(1)} MB`;function Qn(e){let t=e.vfs,n=e.args,s=[],r=[],o=[],i=0,a=!1,l=!1,p=!1,c=!1,g=!1,u=!1,h=!1,y=[],m=null;for(let v=0;v<n.length;v++){let S=n[v];if(S[0]!=="-"||S==="-"){s.push(S);continue}let k=S.slice(1);if(/^(ver)$/i.test(k))return e.out(`12.76
`),0;if(/^s+$/i.test(k))i+=k==="S"?2:k.length;else if(/^s[123]$/i.test(k))i=+k[1];else if(k==="n")a=!0;else if(k==="overwrite_original")l=!0;else if(k==="r")p=!0;else if(k==="a")c=!0;else if(/^G\d*(:\d)*$/i.test(k))h=!0;else if(k==="csv")g=!0;else if(k==="json"||k==="j")u=!0;else if(!(k==="P"||k==="q"||k==="m"||k==="fast"||k==="k"))if(k==="o")m=n[++v];else if(k==="d"||k==="ext"||k==="x")k==="x"&&y.push(n[v+1]?.toLowerCase()),v++;else if(k[0]==="-")y.push(k.slice(1).toLowerCase());else if(k.includes("=")){let[T,...E]=k.split("=");o.push([T,E.join("=")])}else r.push(k.toLowerCase())}if(!s.length)return n.length?(e.err(`No file specified
`),1):(e.out(`Syntax:  exiftool [OPTIONS] FILE

Consult the exiftool documentation for a full list of options.
`),0);let w=[],d=0,f=0,b=/\.(png|jpe?g|pdf)$/i;for(let v of s){let S=t.tryGet(e.abs(v),{who:e.who});if(!S){e.err(`Error: File not found - ${v}
`),d++;continue}if(S.t==="d"){let k=(T,E,O)=>{f++;for(let[P,A]of O.c){let C=`${T.replace(/\/$/,"")}/${P}`;A.t==="f"&&b.test(P)?w.push([C,!0]):A.t==="d"&&p&&E<6&&k(C,E+1,A)}};k(v||".",0,S)}else w.push([v,!1])}if(o.length){let v=0,S=d,k=0,T=0,E="";for(let[O]of w){let P=e.abs(O),A=_(t.get(P)),C=A,z=null;for(let[V,ce]of o){let ie=V.replace(/^.*:/,"");if(/^all$/i.test(ie))ce?z="Can't set All":A=tt(A);else if(!ce)A=tt(A,V.toLowerCase()==="gps:all"||ie==="gps*"?/^GPS/:new RegExp(`^${ie.replace(/\*/g,".*")}$`,"i"));else{let gt=[...Object.keys(Qe),...Object.keys(et),"Author","Title","Comment","Description","Software"].find(lr=>lr.toLowerCase()===ie.toLowerCase());if(!gt)return e.err(`Warning: Tag '${ie}' is not defined
Nothing to do.
`),1;let Zt=Lr(A,gt,ce);Zt?A=Zt:z=`Warning: Sorry, ${gt} doesn't exist or isn't writable`}if(!A)break}if(!A||!pe(C)?.type||pe(C).type[0]==="TXT"){e.err(`Error: Writing of ${pe(C)?.type?.[0]??"this type of"} files is not yet supported - ${O}
`),S++;continue}if(z){e.err(z+`
`),S++;continue}if(M(C).startsWith("%PDF-")&&(E+=`Warning: [minor] ExifTool PDF edits are reversible. Deleted tags may be recovered! - ${O}
`),m!==null){let V=e.abs(m);if((t.tryGet(V)?.t==="d"||m.endsWith("/"))&&(V+="/"+O.split("/").pop()),t.exists(V)){e.err(`Error: '${m}' already exists - ${O}
`),T++;continue}t.write(V,M(A),e.who,{bin:!0}),k++,e.sh.note("exif-cleaned",V);continue}if(M(A)===M(C)){S++;continue}let H=t.tryGet(P.slice(0,P.lastIndexOf("/"))||"/");if(!t.can(H,"w",e.who)){e.err(`Error: Error creating file: ${O}_exiftool_tmp - ${O}
`),S++;continue}let j=t.get(P).mode;l||t.exists(P+"_original")||t.write(P+"_original",M(C),e.who,{bin:!0}),t.get(P).mode|=128,t.write(P,M(A),e.who,{bin:!0}),t.get(P).mode=j,v++,e.sh.note("exif-cleaned",P)}return E&&e.err(E),f&&e.out(`    ${f} directories scanned
`),k&&e.out(`    ${k} image files created
`),k||e.out(`    ${v} image files updated
`),T&&e.out(`    ${T} files weren't updated due to errors
`),S&&e.out(`    ${S} image files unchanged
`),d||T||!v&&!k&&S?1:0}let $=[];for(let[v]of w){let S=e.abs(v),k=t.get(S,{who:e.who}),T;try{t.read(S,e.who),T=_(k)}catch{e.err(`Error: Error opening file - ${v}
`),d++;continue}e.sh.note("read",S);let E=pe(T),O=N("%Y:%m:%d %H:%M:%S%:z",k.m??k.mtime??e.sh.now(),e.sh.vars.TZ),P=v.lastIndexOf("/"),A=[["ExifToolVersion","ExifTool Version Number","12.76",12.76,"ExifTool"],["FileName","File Name",v.slice(P+1),0,"System"],["Directory","Directory",P<0?".":v.slice(0,P)||"/",0,"System"],["FileSize","File Size",Nr(T.length),T.length,"System"],["FileModifyDate","File Modification Date/Time",O,O,"System"],["FileAccessDate","File Access Date/Time",O,O,"System"],["FileInodeChangeDate","File Inode Change Date/Time",O,O,"System"],["FilePermissions","File Permissions",ve(k),ve(k),"System"]];E?A.push(["FileType","File Type",E.type[0],E.type[0],"File"],["FileTypeExtension","File Type Extension",E.type[1],E.type[1],"File"],["MIMEType","MIME Type",E.type[2],E.type[2],"File"],...E):T.length?A.push(["Error","Error","Unknown file type","","ExifTool"]):A.push(["Error","Error","File is empty","","ExifTool"]);for(let j of A)j[3]===0&&j[2]!=="0"&&(j[3]=j[2]);let C=r.filter(j=>j!=="all"),z=j=>new RegExp(`^${j.replace(/^.*:/,"").replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")}$`,"i"),H=C.length?C.flatMap(j=>{let V=/^gps:all$/.test(j)?/^GPS/:/^time:all$/.test(j)?/Date$|^DateTime|^OffsetTime|DateTimeOriginal$/:z(j);return A.filter(ie=>V.test(ie[0]))}):A;H=H.filter(j=>!y.includes(j[0].toLowerCase())),$.push([v,H])}if(u)return e.out("["+$.map(([v,S])=>`{
`+[`  "SourceFile": ${JSON.stringify(v)}`,...S.map(k=>`  "${k[0]}": ${JSON.stringify(a?k[3]:/^-?\d+(\.\d+)?$/.test(k[2])?+k[2]:k[2])}`)].join(`,
`)+`
}`).join(`,
`)+`]
`),0;if(g){let v=[...new Set($.flatMap(([,k])=>k.map(T=>T[0])))],S=k=>/[",\n]/.test(k)?`"${k.replace(/"/g,'""')}"`:k;return e.out(["SourceFile",...v].join()+`
`+$.map(([k,T])=>[k,...v.map(E=>S(String(T.find(O=>O[0]===E)?.[a?3:2]??"")))].join()+`
`).join("")),0}for(let[v,S]of $)($.length>1||f)&&e.out(`======== ${v}
`),e.out(S.map(k=>{let T=a?k[3]:k[2],E=h?`[${k[4]??"File"}]`.padEnd(16):"";return i>=3?`${T}
`:i===2?`${E}${k[0]}: ${T}
`:`${E}${(i?k[0]:k[1]).padEnd(32)}: ${T}
`}).join(""));return($.length>1||f)&&e.out((f?`    ${f} directories scanned
`:"")+`    ${$.length} image files read
`),d?1:0}var Jn=(e,t)=>{let n=e.vfs.tryGet(t);return n?.t==="f"?pe(_(n)):null},es={nometa:(e,t)=>{let n=Jn(e,t.trim());return!!n&&!n.some(s=>/^(GPS|Artist|Author|Make|Model|Software|Serial|Creator|Producer|Copyright|DateTimeOriginal|CreateDate)/.test(s[0]))},metaLike:(e,t)=>{let n=t.indexOf(","),s=t.slice(n+1).trim(),r=s.lastIndexOf("/");return new RegExp(s.slice(1,r),s.slice(r+1)).test((Jn(e,t.slice(0,n).trim())??[]).map(o=>`${o[0]}=${o[2]}`).join(`
`))}};var rs=(e,t)=>{try{return JSON.parse(e.tryGet(t+"/.gnupg/pubring.kbx")?.data.slice(4)??"[]")}catch{return[]}},os=(e,t,n)=>rs(e,t).find(s=>s.uids?.some(r=>r.toLowerCase().includes(String(n).toLowerCase()))||s.fpr?.endsWith(String(n).replace(/\s|^0x/g,"").toUpperCase())),nt="\fTB",is=e=>cn("sha256",L(Ue(e.pub),R("pass")),R("toolbox"),R(e.fpr),32),as=(e,t)=>{let n=B(12);return nt+M(L(Ue(e.fpr).slice(-8),n,ae(is(e),n,R(t))))},Re=(e,t,n)=>{if(!M(n).startsWith(nt))return{e:"format"};let r=n.slice(nt.length),o=Array.from(r.slice(0,8),a=>a.toString(16).padStart(2,"0")).join("").toUpperCase(),i=rs(e,t).find(a=>a.fpr.endsWith(o));return i?.d?{t:new TextDecoder().decode(ae(is(i),r.slice(8,20),r.slice(20))),k:i}:{e:"nokey",id:o}},ls=e=>String(e?.data??"").startsWith(nt),Fr=e=>`gpg: decryption failed: No secret key
`,ds=Array.from({length:94},(e,t)=>String.fromCharCode(33+t)),ts=ds.filter(e=>/[A-Za-z0-9]/.test(e)),ns=(e,t)=>{let n="";for(;n.length<e;)for(let s of B(e))s<256-256%t.length&&n.length<e&&(n+=t[s%t.length]);return n};async function ps(e){let t=e.vfs,n=e.who,s=e.sh.get("PASSWORD_STORE_DIR")||n.home+"/.password-store",r=m=>/(^|\/)\.\.(\/|$)/.test(m),o=m=>`${s}/${m}.gpg`,[i,...a]=e.args,l=m=>{let w=`${s}/${m}`;for(;w.length>=s.length;){w=w.slice(0,w.lastIndexOf("/"));let d=t.tryGet(w+"/.gpg-id")?.data;if(d)return d.trim().split(`
`);if(w===s)break}return t.tryGet(s+"/.gpg-id")?.data.trim().split(`
`)??null};i===void 0?i="ls":["init","ls","list","show","find","search","grep","insert","add","edit","generate","rm","remove","delete","mv","rename","cp","copy","git","help","version","--help","--version","-h"].includes(i)||(a=[i,...a],i="show");let c=(m,w="",d=[])=>{let f=[...m.c].filter(([b])=>b[0]!=="."&&(b.endsWith(".gpg")||m.c.get(b).t==="d")).sort((b,$)=>b[0]<$[0]?-1:1);return f.forEach(([b,$],v)=>{let S=v===f.length-1;d.push(`${w}${S?"└── ":"├── "}${$.t==="d"?e.tty?`\x1B[1;34m${b}\x1B[0m`:b:b.replace(/\.gpg$/,"")}`),$.t==="d"&&c($,w+(S?"    ":"│   "),d)}),d},g=(m,w)=>{let d=l(m);if(!d)return e.err(`Error: You must run:
    pass init your-gpg-id
before you may use the password store.
`),1;let f=os(t,n.home,d[0]);if(!f)return e.err(`gpg: ${d[0]}: skipped: No public key
gpg: [stdin]: encryption failed: No public key
Password encryption aborted.
`),1;let b=o(m).slice(0,o(m).lastIndexOf("/"));return t.exists(b)||(t.mkdir(b,n,{parents:!0,mode:448}),e.out(`mkdir: created directory '${b}'
`)),t.write(o(m),as(f,w.endsWith(`
`)?w:w+`
`),n,{bin:!0}),t.chmod(o(m),384,n),e.sh.note("pass-saved",m),h(`Add given password for ${m} to store.`),0},u=m=>{let w=t.tryGet(o(m));if(!w)return null;let d=Re(t,n.home,_(w));if(d.e){e.err(Fr(d.id));return}return d.t},h=()=>{},y=(m,w)=>{let[d,f]=J({...e,name:"pass",args:a},m,w);return a=f,d};switch(i){case"version":case"--version":return e.out(`============================================
= pass: the standard unix password manager =
=                                          =
=                  v1.7.4                  =
=                                          =
=             Jason A. Donenfeld           =
=               Jason@zx2c4.com            =
=                                          =
=      http://www.passwordstore.org/       =
============================================
`),0;case"help":case"--help":case"-h":return e.out(`Usage:
    pass init [--path=subfolder,-p subfolder] gpg-id...
        Initialize new password storage and use gpg-id for encryption.
    pass [ls] [subfolder]
        List passwords.
    pass find pass-names...
        List passwords that match pass-names.
    pass [show] [--clip[=line-number],-c[line-number]] pass-name
        Show existing password and optionally put it on the clipboard.
    pass grep [GREPOPTIONS] search-string
        Search for password files containing search-string when decrypted.
    pass insert [--echo,-e | --multiline,-m] [--force,-f] pass-name
        Insert new password.
    pass edit pass-name
        Insert a new password or edit an existing password using nano.
    pass generate [--no-symbols,-n] [--clip,-c] [--in-place,-i | --force,-f] pass-name [pass-length]
        Generate a new password of pass-length (or 25 if unspecified) with optionally no symbols.
    pass rm [--recursive,-r] [--force,-f] pass-name
        Remove existing password or directory, optionally forcefully.
    pass mv [--force,-f] old-path new-path
        Renames or moves old-path to new-path, optionally forcefully.
    pass cp [--force,-f] old-path new-path
        Copies old-path to new-path, optionally forcefully.
    pass help
        Show this text.
    pass version
        Show version information.
`),0;case"init":{let m=y("p:",{"path:":"p"});if(!a.length)return e.err(`Usage: pass init [--path=subfolder,-p subfolder] gpg-id...
`),1;let w=m.p?`${s}/${m.p}`:s;return t.exists(w)||(t.mkdir(w,n,{parents:!0,mode:448}),e.out(`mkdir: created directory '${w}/'
`)),t.write(w+"/.gpg-id",a.join(`
`)+`
`,n),t.chmod(w+"/.gpg-id",384,n),e.out(`Password store initialized for ${a.join(", ")}
`),e.sh.note("pass","init"),0}case"ls":case"list":case"show":{let m=null,w=y("cq",{clip:"c",qrcode:"q"});if(m=a[0],!t.exists(s))return e.err(`Error: password store is empty. Try "pass init".
`),1;if(m!==void 0&&r(m))return e.err(`Error: You've attempted to pass a sneaky path to pass. Go home.
`),1;if(m&&t.exists(o(m))){let f=u(m);return f==null?2:(w.c?(e.out(`Copied ${m} to clipboard. Will clear in 45 seconds.
`),e.sh.note("pass-clip",m)):e.out(f),e.sh.note("pass-shown",m),0)}let d=t.tryGet(m?`${s}/${m}`:s);return d?.t!=="d"?(e.err(`Error: ${m} is not in the password store.
`),1):(e.out(`${m?m.replace(/\/$/,""):"Password Store"}
${c(d).map(f=>f+`
`).join("")}`),0)}case"insert":case"add":{let m=y("emf",{echo:"e",multiline:"m",force:"f"}),w=a[0];if(!w||a.length>1)return e.err(`Usage: pass insert [--echo,-e | --multiline,-m] [--force,-f] pass-name
`),1;if(r(w))return e.err(`Error: You've attempted to pass a sneaky path to pass. Go home.
`),1;if(t.exists(o(w))&&!m.f&&!/^y/i.test(e.stdin!=null?"n":await e.term.ask(`An entry already exists for ${w}. Overwrite it? [y/N] `)))return 1;if(m.m){if(e.stdin!=null)return e.out(`Enter contents of ${w} and press Ctrl+D when finished:

`),g(w,e.stdin);e.out(`Enter contents of ${w} and press Ctrl+D when finished:

`);let b=[];for(;;){let $=await e.term.ask("",{eof:!0});if($==null||b.length>200||(b.push($),!e.term.full))break}return g(w,b.join(`
`))}if(e.stdin!=null)return g(w,e.stdin.split(`
`)[0]);if(m.e)return g(w,await e.term.ask(`Enter password for ${w}: `));let d=await e.term.ask(`Enter password for ${w}: `,{secret:!0}),f=await e.term.ask(`Retype password for ${w}: `,{secret:!0});return d!==f?(e.err(`Error: the entered passwords do not match.
`),1):g(w,d)}case"generate":{let m=y("ncfiq",{"no-symbols":"n",clip:"c",force:"f","in-place":"i"}),w=a[0],d=a[1]===void 0?25:+a[1];if(!w)return e.err(`Usage: pass generate [--no-symbols,-n] [--clip,-c] [--qrcode,-q] [--in-place,-i | --force,-f] pass-name [pass-length]
`),1;if(!/^\d+$/.test(a[1]??"25"))return e.err(`Error: pass-length "${a[1]}" must be a number.
`),1;if(!d||d>1e3)return e.err(`Error: pass-length must be greater than zero.
`),1;if(r(w))return e.err(`Error: You've attempted to pass a sneaky path to pass. Go home.
`),1;if(t.exists(o(w))&&!m.f&&!m.i&&!/^y/i.test(await e.term.ask(`An entry already exists for ${w}. Overwrite it? [y/N] `)))return 1;let f=ns(d,m.n?ts:ds),b=f;if(m.i){let $=u(w);if($==null)return 1;b=[f,...$.replace(/\n$/,"").split(`
`).slice(1)].join(`
`)}return g(w,b)?1:(e.sh.note("pass-generated",`${w} ${d}`),m.c?e.out(`Copied ${w} to clipboard. Will clear in 45 seconds.
`):e.out(`\x1B[1mThe generated password for \x1B[4m${w}\x1B[24m is:\x1B[0m
\x1B[1;33m${f}\x1B[0m
`),0)}case"rm":case"remove":case"delete":{let m=y("rf",{recursive:"r",force:"f"}),w=a[0];if(!w)return e.err(`Usage: pass rm [--recursive,-r] [--force,-f] pass-name
`),1;let d=t.exists(o(w))&&!w.endsWith("/"),f=d?o(w):`${s}/${w.replace(/\/$/,"")}`;return r(w)||!t.exists(f)?(e.err(`Error: ${w} is not in the password store.
`),1):!d&&!m.r?(e.err(`rm: cannot remove '${f}/': Is a directory
`),1):!m.f&&!/^y/i.test(await e.term.ask(`Are you sure you would like to delete ${w}? [y/N] `))?1:(t.remove(f,n,{recursive:!0}),e.out(`removed '${f}'
`),e.sh.note("pass-removed",w),0)}case"mv":case"rename":case"cp":case"copy":{y("f",{force:"f"});let[m,w]=a;if(!w)return e.err(`Usage: pass ${i} [--force,-f] old-path new-path
`),1;let d=t.exists(o(m)),f=d?o(m):`${s}/${m}`;if(!t.exists(f))return e.err(`Error: ${m} is not in the password store.
`),1;let b=d?t.tryGet(`${s}/${w}`)?.t==="d"||w.endsWith("/")?`${s}/${w.replace(/\/$/,"")}/${m.split("/").pop()}.gpg`:o(w):`${s}/${w}`,$=b.slice(0,b.lastIndexOf("/"));return t.exists($)||t.mkdir($,n,{parents:!0,mode:448}),i[0]==="c"?t.copy(f,b,n):t.move(f,b,n),e.out(`${i[0]==="c"?"":"renamed "}'${f}' -> '${b}'
`),0}case"find":case"search":{if(!a.length)return e.err(`Usage: pass find pass-names...
`),1;e.out(`Search Terms: ${a.join(",")}
`);let m=[];for(let w of t.exists(s)?t.descend(s,n):[])w.path.endsWith(".gpg")&&a.some(d=>w.path.slice(s.length).toLowerCase().includes(d.toLowerCase()))&&m.push(w.path.slice(s.length+1,-4));return e.out(m.map((w,d)=>`${d===m.length-1?"└── ":"├── "}${w}
`).join("")),0}case"grep":{if(!a.length)return e.err(`Usage: pass grep [GREPOPTIONS] search-string
`),1;let m;try{m=new RegExp(a.at(-1),a.includes("-i")?"i":"")}catch{return e.err(`grep: Invalid regular expression
`),2}for(let w of t.descend(s,n))if(w.path.endsWith(".gpg")){let f=(Re(t,n.home,_(w.node)).t??"").split(`
`).filter(b=>b&&m.test(b));f.length&&e.out(`\x1B[94m${w.path.slice(s.length+1,-4)}\x1B[0m:
${f.join(`
`)}
`)}return 0}case"edit":{let m=a[0];if(!m)return e.err(`Usage: pass edit pass-name
`),1;let w=t.exists(o(m))?u(m):"";if(w===void 0)return 2;let d=`/dev/shm/pass.${ns(8,ts)}`;t.put(d,{data:w,owner:n.name,mode:384}),await e.term.nano(d,d,e);let f=t.tryGet(d)?.data??w;return t.remove(d,null),f===w?(e.out(`Password unchanged.
`),0):g(m,f)}case"git":{if(!e.sh.cmds.git)return e.err(`Error: the password store is not a git repository. Try "pass git init".
`),1;let m=e.sh.cwd;e.sh.cwd=s;try{return await e.sh.cmds.git({...e,name:"git",args:a,abs:w=>e.sh.abs(w)})}finally{e.sh.cwd=m}}}return 1}function cs(e,t){let n=e.vfs,s=e.home??"/home/learner",r=t.id??"learner@harbourline.lab",o=os(n,s,r);if(!o)return;let i=e.user??"learner";n.put(s+"/.password-store",{type:"d",owner:i,mode:448}),n.put(s+"/.password-store/.gpg-id",{data:r+`
`,owner:i,mode:384});for(let[a,l]of Object.entries(t.entries??{}))n.put(`${s}/.password-store/${a}.gpg`,{data:as(o,l.endsWith(`
`)?l:l+`
`),bin:!0,owner:i,mode:384})}var Gr=(e,t,n=30,s=6,r="sha1")=>{let o=Math.floor(t/1e3/n),i=new Uint8Array(8),a=o;for(let g=7;g>=0;g--)i[g]=a&255,a=Math.floor(a/256);let l=pn(r,e,i),p=l.at(-1)&15,c=(l[p]&127)<<24|l[p+1]<<16|l[p+2]<<8|l[p+3];return String(c%10**s).padStart(s,"0")};function fs(e){let t=[];for(let l of e.args)l==="--totp"?t.push("-t"):/^--totp=/.test(l)?t.push("-t","--alg",l.slice(7)):t.push(l);let[n,s]=J({...e,args:t},"tbd:s:N:w:vV",{base32:"b","digits:":"d","time-step-size:":"s","now:":"N","alg:":"A",version:"V",verbose:"v",hotp:"h","window:":"w"});if(n.V)return e.out(`oathtool (OATH Toolkit) 2.6.11
`),0;if(!s.length)return e.err(`oathtool: missing KEY
Try 'oathtool --help' for more information.
`),1;let r=s[0]==="-"?(e.stdin??"").trim().split(`
`)[0]:s[0],o;try{if(o=n.b?ln(r):Ue(r),!o.length)throw 0}catch{return e.err(n.b?`oathtool: base32 decoding failed: Base32 string is invalid
`:`oathtool: hex decoding of secret key failed
`),1}let i=e.sh.now();if(!n.t)return e.err(`oathtool: this simulation knows only --totp
`),1;let a=+(n.w??0);for(let l=0;l<=a;l++)e.out(Gr(o,i+l*1e3*+(n.s??30),+(n.s??30),+(n.d??6),(n.A??"sha1").toLowerCase())+`
`);return e.sh.note("totp",r),0}var zr=[["private-key",/-----BEGIN[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----[\s\S-]{64,}?-----END[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----/g,0],["gantry-access-key",/\b(GNTRY[A-Z0-9]{15})\b/g,1],["jwt",/\b(ey[a-zA-Z0-9]{17,}\.ey[a-zA-Z0-9/_-]{17,}\.[a-zA-Z0-9/_-]{10,})/g,1],["boatyard-pat",/\b(byp_[0-9a-zA-Z]{36})\b/g,1],["generic-api-key",/[\w.-]{0,50}?(?:access|auth|api|credential|creds|key|passw(?:or)?d|secret|token)[ \t\w.-]{0,20}["']?\s{0,3}(?:=|>|:{1,3}=|\|\||:|=>|\?=|,)[`'"\s=]{0,5}([\w.=-]{10,150}|[a-z0-9][a-z0-9+/]{11,}={0,3})(?=[`'"\s;]|\\[nr]|$)/gi,1]],_r=e=>{let t={};for(let n of e)t[n]=(t[n]??0)+1;return Object.values(t).reduce((n,s)=>n-s/e.length*Math.log2(s/e.length),0)};function us(e){let t=[],n=[];for(let[s,r,o]of zr)for(let i of e.matchAll(r)){let a=i[o],l=_r(a);if(s==="generic-api-key"&&(l<3.5||!/\d/.test(a)))continue;let p=i.index+i[0].indexOf(a);n.some(([c,g])=>p<g&&p+a.length>c)||(n.push([p,p+a.length]),t.push({id:s,match:i[0].trim(),s:a,e:l,line:e.slice(0,p).split(`
`).length}))}return t.sort((s,r)=>s.line-r.line)}function hs(e){let t=[...e.args],n={v:!1,redact:!1},s=[],r=null,o=null;for(let w=0;w<t.length;w++){let d=t[w];if(d==="-v"||d==="--verbose")n.v=!0;else if(/^--redact/.test(d))n.redact=!0;else if(d==="--no-banner")n.nb=!0;else if(d==="--no-git")n.ng=!0;else if(/^(-s|--source|-r|--report-path|-f|--report-format|--exit-code|-b|--baseline-path|-c|--config)$/.test(d)){let f=t[++w];/^-(r|-report-path)$/.test(d)?r=f:/^-(s|-source)$/.test(d)?o=f:d==="--exit-code"&&(n.code=+f)}else if(/^--(source|report-path|exit-code)=/.test(d)){let[f,b]=d.slice(2).split("=");f==="source"?o=b:f==="report-path"?r=b:n.code=+b}else s.push(d)}let i=s.shift();if(!i||i==="help"||t.includes("--help"))return e.out(`Gitleaks scans code, past or present, for secrets

Usage:
  gitleaks [command]

Available Commands:
  dir         scan directories or files for secrets
  git         scan git repositories for secrets
  help        Help about any command
  stdin       detect secrets from stdin
  version     display gitleaks version

Flags:
      --exit-code int         exit code when leaks have been encountered (default 1)
      --no-banner             suppress banner
      --redact uint[=100]     redact secrets from logs and stdout
  -r, --report-path string    report file
  -v, --verbose               show verbose output from scan
`),0;if(i==="version")return e.out(`8.24.0
`),0;if(!["dir","file","directory","detect","stdin","git","protect"].includes(i))return e.err(`Error: unknown command "${i}" for "gitleaks"
Run 'gitleaks --help' for usage.
`),1;if(i==="git")return e.err(`Error: this simulation scans files. For the history of a repository, see module 26. Try: gitleaks dir
`),1;let a=o??s[0]??".",l=[],p=0,c=e.vfs;if(i==="stdin")l.push(["",e.stdin??""]);else{let w=e.abs(a);if(!c.exists(w))return e.err(`${N("%-I:%M%p",e.sh.now())} FTL stat ${a}: no such file or directory
`),1;let d=c.get(w).t==="f";for(let f of c.descend(w,e.who))f.node.t==="f"&&!f.node.bin&&!/\/\.git\//.test(f.path)&&l.push([d?a:`${a.replace(/\/$/,"")}${f.path.slice(w.length)}`.replace(/^\.\//,""),String(f.node.data)])}let g=[a==="."?".gitleaksignore":a+"/.gitleaksignore",".gitleaksignore"].map(w=>c.tryGet(e.abs(w))?.data).find(w=>w!=null)??"",u=new Set(g.split(`
`).map(w=>w.replace(/#.*/,"").trim()).filter(Boolean)),h=[];for(let[w,d]of l){p+=d.length;for(let f of us(d)){if(d.split(`
`)[f.line-1]?.includes("gitleaks:allow"))continue;let b=`${w}:${f.id}:${f.line}`;u.has(b)||h.push({...f,n:w,fp:b})}}let y=(w,d)=>n.redact?w.replace(d.s,"REDACTED"):w;if(n.nb||e.err(`
    ○
    │╲
    │ ○
    ○ ░
    ░    gitleaks

`),n.v)for(let w of h)e.out(`Finding:     ${y(w.match,w)}
Secret:      ${y(w.s,w)}
RuleID:      ${w.id}
Entropy:     ${w.e.toFixed(6)}
File:        ${w.n}
Line:        ${w.line}
Fingerprint: ${w.fp}

`);let m=N("%-I:%M%p",e.sh.now());return e.err(`${m} INF scanned ~${p} bytes (${(p/1e3).toFixed(2)} KB) in ${(8+l.length*1.7).toFixed(1)}ms
${h.length?`${m} WRN leaks found: ${h.length}`:`${m} INF no leaks found`}
`),r&&c.write(e.abs(r),JSON.stringify(h.map(w=>({RuleID:w.id,StartLine:w.line,File:w.n,Secret:n.redact?"REDACTED":w.s,Entropy:w.e,Fingerprint:w.fp})),null,1)+`
`,e.who),e.sh.note("gitleaks",h.length),h.length?n.code??1:0}var ss=(e,t)=>{let n=e.vfs.tryGet(`${e.home??"/home/learner"}/.password-store/${t}.gpg`);return n?Re(e.vfs,e.home??"/home/learner",_(n)).t??null:null},ms={inpass:(e,t)=>ss(e,t.trim())!=null,passLike:(e,t)=>{let n=t.indexOf(","),s=t.slice(n+1).trim(),r=s.lastIndexOf("/"),o=ss(e,t.slice(0,n).trim());return o!=null&&new RegExp(s.slice(1,r),s.slice(r+1)).test(o)},keylocked:(e,t)=>{let n=/PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e.vfs.tryGet(t.trim())?.data??"");try{return!!JSON.parse(atob(n[1].replace(/\n/g,""))).lock}catch{return!1}},noleak:(e,t)=>{let n=e.vfs,s=t.trim();if(!n.exists(s))return!1;for(let r of n.descend(s,null))if(r.node.t==="f"&&!r.node.bin&&us(String(r.node.data)).length)return!1;return!0}};var Ie=()=>["X5O!P%@AP[4","\\","PZX54(P^)7CC)7}$","EICAR-STAND","ARD-ANTIVI","RUS-TEST-","FILE!$","H+H*"].join(""),gs="7z¼¯'\0",Me=`
7-Zip 23.01 (x64) : Copyright (c) 1999-2023 Igor Pavlov : 2023-06-20
 64-bit locale=en_US.UTF-8 Threads:4 OPEN_MAX:1024

`,st=e=>`${e} bytes (${Math.max(1,Math.ceil(e/1024))} KiB)`,ws=(e,t)=>I(L(t,R(e))),rt=(e,t)=>ae(e,new Uint8Array(12),t);function ot(e,t,n,s){let r=s??B(16),o=t===void 0?null:ws(t,r),i=e.map(c=>({n:c.n,s:c.b.length,m:c.m,d:c.dir||void 0,c:Ht(c.b)})),a=L(...e.map(c=>c.b)),l=R(JSON.stringify(i)),p=JSON.stringify({enc:!!o,hide:!!(o&&n),salt:U(r),chk:o?D(I(o)).slice(0,8):"",nl:l.length});return gs+String.fromCharCode(p.length>>8,p.length&255)+M(R(p))+M(o&&n?rt(o,l):l)+M(o?rt(o,a):a)}function we(e){if(!e.startsWith(gs))return null;try{let t=e.charCodeAt(8)*256+e.charCodeAt(9),n=JSON.parse(e.slice(10,10+t));return n.at=10+t,n}catch{return null}}function it(e,t){let n=we(e);if(!n)return{e:"type"};let s=g=>Uint8Array.from(g,u=>u.charCodeAt(0)),r=n.enc&&t!==void 0?ws(t,K(n.salt)):null,o=!n.enc||r&&D(I(r)).slice(0,8)===n.chk;if(n.hide&&!o)return{e:"names",H:n};let i=s(e.slice(n.at,n.at+n.nl)),a=JSON.parse(new TextDecoder().decode(n.hide?rt(r,i):i));if(!o)return{e:"data",H:n,files:a};let l=s(e.slice(n.at+n.nl)),p=n.enc?rt(r,l):l,c=0;for(let g of a)g.b=p.slice(c,c+g.s),c+=g.s;return{H:n,files:a}}async function bs(e){let t=e.vfs,n={},s=[],r=!1;for(let f of e.args){if(f==="--"){r=!0;continue}if(!r&&/^-[a-z]/i.test(f))if(/^-p/.test(f))n.p=f.slice(2);else if(/^-mhe(=on|\+)?$/.test(f))n.hide=!0;else if(/^-mhe(=off|-)$/.test(f))n.hide=!1;else if(/^-o/.test(f))n.o=f.slice(2);else if(f==="-y")n.y=!0;else if(/^-t(7z|zip)$/i.test(f))n.t=f.slice(2).toLowerCase();else if(/^-(m|bd|bb|r|slt|sdel|ao|spf|ssc|bs)/.test(f))n[f.slice(1,4)]=!0;else return e.out(Me),e.err(`

Command Line Error:
Unknown switch:
${f}
`),7;else s.push(f)}let[o,i,...a]=s;if(!o||o==="h"||o==="--help")return e.out(Me+`Usage: 7z <command> [<switches>...] <archive_name> [<file_names>...] [@listfile]

<Commands>
  a : Add files to archive
  d : Delete files from archive
  e : Extract files from archive (without using directory names)
  l : List contents of archive
  t : Test integrity of archive
  x : eXtract files with full paths

<Switches>
  -m{Parameters} : set compression Method
    -mhe=on : encrypt the names of the files as well
  -o{Directory} : set Output directory
  -p{Password} : set Password
  -y : assume Yes on all queries
`),0;if(!["a","l","t","x","e","d","u"].includes(o))return e.out(Me),e.err(`

Command Line Error:
Unsupported command:
${o}
`),7;if(!i)return e.out(Me),e.err(`

Command Line Error:
Cannot find archive name
`),7;let l=/\.\w+$/.test(i)?i:i+(n.t==="zip"?".zip":".7z"),p=e.abs(l),c=async()=>n.p===""&&(n.p=await e.term.ask(`
Enter password (will not be echoed):`,{secret:!0}),o==="a"&&await e.term.ask("Verify password (will not be echoed) :",{secret:!0})!==n.p)?(e.err(`

System ERROR:
E_ABORT : Passwords do not match
`),!1):!0;if(e.out(Me),o==="a"||o==="u"){if(!a.length)return e.err(`

Command Line Error:
Cannot find archive name
`),7;let f=[];for(let T of a){let E=e.abs(T);if(!t.exists(E))return e.err(`Scanning the drive:

ERROR: errno=2 : No such file or directory
${T}



System ERROR:
errno=2 : No such file or directory
`),2;let O=E.split("/").pop()||"";for(let P of t.descend(E,e.who))P.node.t!=="l"&&(P.node.t==="f"&&t.read(P.path,e.who),f.push({n:O+P.path.slice(E.length),dir:P.node.t==="d",b:P.node.t==="f"?Uint8Array.from(_(P.node)):new Uint8Array,m:P.node.m}))}if(!await c())return 255;let b=f.filter(T=>!T.dir),$=b.reduce((T,E)=>T+E.b.length,0),v=t.tryGet(p),S=[];if(v){let T=it(v.data,n.p);if(T.e)return e.err(`Open archive: ${l}

ERROR: ${l} : Cannot open encrypted archive. Wrong password?

`),2;S=T.files.filter(E=>!f.some(O=>O.n===E.n))}let k=ot([...S,...f.map(T=>({...T}))],n.p,n.hide);return t.write(p,k,e.who,{bin:!0}),e.out(`Scanning the drive:
${f.length-b.length?`${f.length-b.length} folder${f.length-b.length>1?"s":""}, `:""}${b.length} file${b.length===1?"":"s"}, ${st($)}

Creating archive: ${l}

Add new data to archive: ${b.length} file${b.length===1?"":"s"}, ${st($)}


Files read from disk: ${b.length}
Archive size: ${st(k.length)}
Everything is Ok
`),e.sh.note("7z",n.p===void 0?"plain":"locked"),0}let g=t.tryGet(p,{who:e.who});if(!g)return e.err(`Scanning the drive for archives:

ERROR: errno=2 : No such file or directory
${l}



System ERROR:
errno=2 : No such file or directory
`),2;t.read(p,e.who);let u=g.data,h={l:"Listing",t:"Testing",x:"Extracting",e:"Extracting",d:"Updating"}[o];e.out(`Scanning the drive for archives:
1 file, ${st(u.length)}

${h} archive: ${l}
`);let y=we(u);if(!y)return e.err(`

ERROR: ${l} : Cannot open the file as archive


Can't open as archive: 1
Files: 0
Size:       0
Compressed: 0
`),2;if(y.enc&&n.p===void 0&&(y.hide||o!=="l"))n.p=await e.term.ask(`
Enter password (will not be echoed):`,{secret:!0});else if(!await c())return 255;let m=it(u,n.p);if(m.e==="names")return e.err(`

ERROR: ${l} : Cannot open encrypted archive. Wrong password?


${o==="l"?`
Errors: 1
`:`Can't open as archive: 1
Files: 0
Size:       0
Compressed: 0
`}`),2;let w=m.files.filter(f=>!f.d),d=w.reduce((f,b)=>f+b.s,0);if(e.out(`
--
Path = ${l}
Type = 7z
Physical Size = ${u.length}
Headers Size = ${y.at+y.nl}
Method = LZMA2:12${y.enc?" 7zAES":""}
Solid = ${w.length>1?"+":"-"}
Blocks = 1

`),o==="l"){let f=`------------------- ----- ------------ ------------  ------------------------
`,b=$=>N("%F %T",$);return e.out(`   Date      Time    Attr         Size   Compressed  Name
${f}${m.files.map(($,v)=>`${b($.m)} ${$.d?"D....":"....A"} ${String($.s).padStart(12)} ${(v?"":String(u.length-y.at-y.nl)).padStart(12)}  ${$.n}
`).join("")}${f}${b(Math.max(...m.files.map($=>$.m)))}       ${String(d).padStart(12)} ${String(u.length-y.at-y.nl).padStart(12)}  ${w.length} files
`),e.sh.note("7z","list"),0}if(m.e==="data")return e.err(w.map(f=>`ERROR: Data Error in encrypted file. Wrong password? : ${f.n}
`).join("")+`
Sub items Errors: ${w.length}

Archives with Errors: 1

Sub items Errors: ${w.length}
`),2;if(o==="d"){let f=m.files.filter(b=>!a.includes(b.n));return t.write(p,ot(f,y.enc?n.p:void 0,y.hide),e.who,{bin:!0}),e.out(`Everything is Ok
`),0}if(o!=="t"){let f=e.abs(n.o||".");for(let b of m.files){if(a.length&&!a.some(S=>b.n===S||b.n.startsWith(S+"/")))continue;let $=`${f}/${o==="e"?b.n.split("/").pop():b.n}`,v=b.d?$:$.slice(0,$.lastIndexOf("/"))||"/";if(!(b.d&&o==="e")&&(t.exists(v)||t.mkdir(v,e.who,{parents:!0}),!b.d)){if(t.exists($)&&!n.y&&!n.ao){let k=await e.term.ask(`

Would you like to replace the existing file:
  Path:     ${$}
? (Y)es / (N)o / (A)lways / (S)kip all / A(u)to rename all / (Q)uit? `);if(!/^[ya]/i.test(k))continue}let S=!/[\x00-\x08\x0e-\x1f\x80-\xff]/.test(M(b.b));t.write($,M(b.b),e.who,{bin:!S}),t.get($).m=b.m}}e.sh.note("7z","extracted")}return e.out(`Everything is Ok

${w.length>1?`Files: ${w.length}
`:""}Size:       ${d}
Compressed: ${u.length}
`),0}var Ur=(e,t)=>{let n=[],s=r=>{let o=e.vfs.tryGet(r);if(!o)return!1;if(o.t==="d"){for(let i of o.c.keys())s(`${r}/${i}`);return!0}for(let i of String(o.data).split(`
`)){let a=/^([0-9a-f]{32}|[0-9a-f]{40}|[0-9a-f]{64}):(\d+|\*):([^:\s]+)(:\d+)?\s*$/i.exec(i.trim());a&&n.push([a[1].toLowerCase(),a[2],a[3]])}return!0};return s(t)?n:null};async function ys(e){let t={d:[]},n=[];for(let u=0;u<e.args.length;u++){let h=e.args[u];if(h==="-r"||h==="--recursive")t.r=1;else if(h==="-i"||h==="--infected")t.i=1;else if(h==="--no-summary")t.n=1;else if(h==="-d"){if(e.args[u+1]===void 0)return e.err(`clamscan: option requires an argument -- 'd'
ERROR: Unknown option passed
ERROR: Can't parse command line options
`),2;t.d.push(e.args[++u])}else if(/^--database=/.test(h))t.d.push(h.slice(11));else if(/^--alert-encrypted(=yes)?$/.test(h))t.e=1;else if(/^--move=/.test(h))t.mv=h.slice(7);else if(h==="--remove"||h==="--remove=yes")t.rm=1;else{if(h==="--version"||h==="-V")return e.out(`ClamAV 1.5.5/27466/Tue Nov 17 09:32:11 2026
`),0;if(!/^--(max|quiet|bell|log)/.test(h)){if(h[0]==="-")return e.err(`clamscan: unrecognized option \`${h}'
ERROR: Unknown option passed
ERROR: Can't parse command line options
`),2;n.push(h)}}}let s=t.d.flatMap(u=>Ur(e,e.abs(u))??[]);if(t.d.length&&t.d.some(u=>!e.vfs.exists(e.abs(u))))return e.err(`LibClamAV Error: cl_load(): Can't get status of ${t.d.find(u=>!e.vfs.exists(e.abs(u)))}
ERROR: No such file or directory
`),2;let r=!t.d.length,o=e.vfs,i=0,a=0,l=0,p=0,c=e.sh.now();r&&e.tty&&(e.out(`Loading:     8s, ETA:   0s [========================>]    8.72M/8.72M sigs
Compiling:   2s, ETA:   0s [========================>]       41/41 tasks

`),await e.wait(700));let g=(u,h,y)=>{i++;try{o.read(u,e.who)}catch{e.out(`${y}: Access denied
`);return}let m=_(h),w=M(m);p+=m.length;let d=null;if(r&&w.startsWith(Ie())&&m.length<=128&&/^\s*$/.test(w.slice(68))&&(d="Eicar-Test-Signature"),!d&&s.length){let f={32:D(xt(m)),64:D(I(m))};d=s.find(([b,$])=>f[b.length]===b&&($==="*"||+$===m.length))?.[2]+".UNOFFICIAL",/^undefined/.test(d)&&(d=null)}if(!d&&t.e&&we(w)?.enc&&(d="Heuristics.Encrypted.7Zip"),!d&&r&&we(w)&&!we(w).enc&&it(w).files?.some(b=>M(b.b??[]).startsWith(Ie()))&&(d="Eicar-Test-Signature"),!m.length){t.i||e.out(`${y}: Empty file
`);return}d?(l++,e.out(`${y}: ${d} FOUND
`),t.mv?(o.move(u,e.abs(t.mv)+"/"+u.split("/").pop(),e.who),e.out(`${y}: moved to '${t.mv}/${u.split("/").pop()}'
`)):t.rm&&(o.remove(u,e.who),e.out(`${y}: Removed.
`))):t.i||e.out(`${y}: OK
`)};for(let u of n.length?n:["."]){let h=e.abs(u),y=o.tryGet(h);if(!y){e.err(`${u}: No such file or directory
`);continue}if(y.t==="f"){g(h,y,u);continue}let m=(w,d,f)=>{a++;for(let[b,$]of[...d.c]){let v=w==="/"?"/"+b:w+"/"+b,S=(f.replace(/\/+$/,"")||(f?"":"."))+"/"+b;$.t==="f"?g(v,$,S):$.t==="d"&&t.r&&m(v,$,S)}};m(h,y,u)}if(!t.n){let u=N("%Y:%m:%d %H:%M:%S",c);e.out(`
----------- SCAN SUMMARY -----------
Known viruses: ${r?3628216:s.length}
Engine version: 1.5.5
Scanned directories: ${a}
Scanned files: ${i}
Infected files: ${l}
Data scanned: ${(p/1048576).toFixed(2)} MB
Data read: ${(p/1048576).toFixed(2)} MB (ratio 1.00:1)
Time: ${r?"10.482":"0.011"} sec (0 m ${r?10:0} s)
Start Date: ${u}
End Date:   ${N("%Y:%m:%d %H:%M:%S",c+(r?10482:11))}
`)}return e.sh.note("clamscan",l),l?1:0}function xs(e){let t=e.args,n=t[0],s=t.slice(1);if(!["--md5","--sha256","--sha1"].includes(n))return e.err(`ERROR: this simulation knows sigtool --md5 FILE and sigtool --sha256 FILE
`),1;let r=s.map(i=>[i,e.vfs.tryGet(e.abs(i))]),o=0;for(let[i,a]of r){if(a?.t!=="f"){e.err(`ERROR: sigtool: ${i}: Can't open file
`),o=1;continue}let l=_(a);e.out(`${D(n==="--md5"?xt(l):I(l))}:${l.length}:${i.split("/").pop()}
`)}return o}var $s={locked7z:(e,t)=>{let[n,s,r]=t.split(/,\s*/),o=e.vfs.tryGet(n),i=o?.t==="f"?it(o.data,s):null;return!!i?.files&&!i.e&&i.H.enc&&(!r||i.files.some(a=>new RegExp(r.slice(1,-1)).test(a.n)))},hides7z:(e,t)=>{let n=e.vfs.tryGet(t.trim());return!!(n?.t==="f"&&we(n.data)?.hide)}};var dt=e=>Uint8Array.from(e,t=>t.charCodeAt(0)),lt=()=>D(B(32)),Ne=(e,t)=>ae(e,new Uint8Array(12).fill(7),t),Le=(e,t)=>M(Ne(e,typeof t=="string"?R(t):t)),vs=(e,t)=>Ne(e,dt(t)),Kt=(e,t)=>fn("sha256",e,t,60,32),Z=e=>e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(3)} KiB`:`${(e/1048576).toFixed(3)} MiB`,be=e=>N("%F %T",e),at={r:"repo",repo:"repo",p:"password-file","password-file":"password-file","password-command":"password-command",tag:"tag",exclude:"exclude",e:"exclude",iexclude:"exclude","exclude-file":"exclude-file",host:"host",H:"host",target:"target",t:"target",include:"include",i:"include",path:"path","keep-last":"last",l:"last","keep-hourly":"hourly","keep-daily":"daily",d:"daily","keep-weekly":"weekly",w:"weekly","keep-monthly":"monthly",m:"monthly","keep-yearly":"yearly",y:"yearly","keep-tag":"ktag","keep-within":"within","files-from":"from","read-data-subset":"subset","repository-file":"repofile",mode:"mode",time:"time",parent:"parent"},ks={"dry-run":"dry",n:"dry",verbose:"v",v:"v",quiet:"q",q:"q",json:"json",prune:"prune","read-data":"read","no-lock":"nolock","one-file-system":"x",x:"x",compact:"compact",c:"compact",long:"long",l:"long",verify:"verify",version:"version",help:"help","exclude-caches":"q2","no-cache":"nc",latest:"latest",recursive:"rec","with-atime":"q2"};function Ss(e,t,n,s,r,o,i){let a=i?I(R("master/"+i)):B(32),l=i?I(R("salt/"+i)).slice(0,16):B(16),p=i?D(I(R("id/"+i))):lt(),c=i?D(I(R("key/"+i))):lt(),g=(h,y,m={})=>s?e.write(h,y,s,m):e.put(h,{data:y,owner:m.owner??"learner",bin:m.bin}),u=h=>s?e.exists(h)||e.mkdir(h,s,{parents:!0,mode:448}):e.put(h,{type:"d",owner:"learner",mode:448});for(let h of["","/data","/index","/keys","/locks","/snapshots"])u(t+h);return g(`${t}/config`,Le(a,JSON.stringify({version:2,id:p,chunker_polynomial:"3da3358b4dc173"})),{bin:!0}),g(`${t}/keys/${c}`,JSON.stringify({created:N("%FT%T",o)+"Z",username:s?.name??"learner",hostname:r,kdf:"scrypt",N:32768,r:8,p:5,salt:U(l),data:U(Ne(Kt(n,l),new Uint8Array([...a,...I(a).slice(0,8)])))}),{}),p}var ye=class{constructor(t,n,s){Object.assign(this,{V:t,dir:n,who:s})}unlock(t){let n=this.V.tryGet(this.dir+"/keys");for(let[s,r]of n?.c??[])try{let o=JSON.parse(r.data),i=Ne(Kt(t,K(o.salt)),K(o.data)),a=i.slice(0,32);if(D(I(a).slice(0,8))===D(i.slice(32)))return this.master=a,this.kid=s,!0}catch{}return!1}put(t,n,s){this.V.exists(`${this.dir}/${t}`)||!this.who&&this.V.put(`${this.dir}/${t}`,{type:"d",owner:"learner",mode:448})||this.V.mkdir(`${this.dir}/${t}`,this.who,{parents:!0,mode:448});let r=`${this.dir}/${t}/${n}`;this.who?this.V.write(r,s,this.who,{bin:!0}):this.V.put(r,{data:s,bin:!0,owner:"learner"})}snaps(){return[...this.V.tryGet(this.dir+"/snapshots")?.c??[]].map(([t,n])=>{try{return{id:t,...JSON.parse(new TextDecoder().decode(vs(this.master,n.data)))}}catch{return null}}).filter(Boolean).sort((t,n)=>t.time-n.time)}packs(){let t=[];for(let[,n]of this.V.tryGet(this.dir+"/data")?.c??[])for(let[s,r]of n.c??[])t.push([s,r]);return t}has(t){return!!this.V.tryGet(`${this.dir}/data/${t.slice(0,2)}/${t}`)}blob(t){let n=this.V.tryGet(`${this.dir}/data/${t.slice(0,2)}/${t}`);return n?vs(this.master,n.data):null}add(t){let n=Le(this.master,t),s=D(I(dt(n))),r=!this.has(s);return r&&this.put("data/"+s.slice(0,2),s,n),[s,r,n.length]}find(t,n={}){let s=this.snaps();if(n.host&&(s=s.filter(o=>o.host===n.host)),n.tag?.length&&(s=s.filter(o=>n.tag.some(i=>o.tags.includes(i)))),n.path?.length&&(s=s.filter(o=>o.paths.includes(n.path[0]))),t==="latest")return s.at(-1)??null;let r=s.filter(o=>o.id.startsWith(t));return r.length===1?r[0]:null}},De=e=>{let t=e[0]==="/",n=e.replace(/\/$/,"").replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*\*/g,"\0").replace(/\*/g,"[^/]*").replace(/\?/g,"[^/]").replace(/\0/g,".*");return new RegExp(t?`^${n}(/|$)`:`(^|/)${n}(/|$)`)};function Ts(e,t,n,s,r){let o=[];for(let i of t){let a=l=>{if(n.some(c=>c.test(l)))return;let p=e.get(l,{follow:!1});if(p.t==="f"){if(!e.can(p,"r",s)){r(l);return}o.push({p:l,t:"f",b:_(p),mode:p.mode,u:p.u,g:p.g,m:p.m,bin:p.bin})}else if(p.t==="l")o.push({p:l,t:"l",target:p.target,mode:511,u:p.u,g:p.g,m:p.m});else{if(!e.can(p,"r",s)||!e.can(p,"x",s)){r(l);return}o.push({p:l,t:"d",mode:p.mode,u:p.u,g:p.g,m:p.m});for(let c of[...p.c.keys()].sort())a((l==="/"?"":l)+"/"+c)}};a(i)}return o}function Br(e,t,n,{ex:s=[],tags:r=[],host:o,now:i,who:a,user:l="learner",dry:p}){let c=[],g=Ts(t,n,s,a,b=>c.push(b)),u=e.snaps().filter(b=>b.host===o&&b.paths.join()===n.join()).at(-1)??null,h=new Map((u?.tree??[]).map(b=>[b.p,b])),y={fn:0,fc:0,fu:0,dn:0,dc:0,du:0,add:0,size:0,n:0},m=[];for(let b of g){let $=h.get(b.p),v={p:b.p,t:b.t,mode:b.mode,u:b.u,g:b.g,m:b.m,bin:b.bin,target:b.target};if(b.t==="f"){let S=D(I(b.b));if(v.h=S,v.s=b.b.length,y.n++,y.size+=b.b.length,$&&$.h===S)v.k=$.k,y.fu++;else{let k=Le(e.master,b.b),T=D(I(dt(k)));v.k=T,!e.has(T)&&!m.some(E=>E.k===T)&&(y.add+=k.length+41,p||e.add(b.b)),y[$?"fc":"fn"]++}}else b.t==="d"&&y[$?$.m!==b.m||$.mode!==b.mode?"dc":"du":"dn"]++;m.push(v)}(y.fn+y.fc+y.dn+y.dc||!u||u.tree.length!==m.length)&&(y.add+=380+90*y.dn);let d=lt(),f={time:i,host:o,user:l,tags:r,paths:n,tree:m};return p||e.put("snapshots",d,Le(e.master,JSON.stringify(f))),{sid:d,st:y,prev:u,denied:c}}function qr(e,t){let n=new Map,s=[...e].sort((a,l)=>l.time-a.time),r=(a,l)=>n.set(a,[...n.get(a)??[],l]);for(let a of s.slice(0,+(t.last??0)))r(a,"last snapshot");let o={hourly:"%F %H",daily:"%F",weekly:"%G-%V",monthly:"%Y-%m",yearly:"%Y"},i=a=>{let l=new Date(a),p=new Date(Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate()));p.setUTCDate(p.getUTCDate()+3-(p.getUTCDay()+6)%7);let c=new Date(Date.UTC(p.getUTCFullYear(),0,4));return`${p.getUTCFullYear()}-${1+Math.round((p-c)/6048e5)}`};for(let a of["hourly","daily","weekly","monthly","yearly"]){let l=+(t[a]??0),p=null;for(let c of s){if(l<=0)break;let g=a==="weekly"?i(c.time):N(o[a],c.time);(g!==p||c===s.at(-1))&&(r(c,`${a} snapshot`),p=g,l--)}}for(let a of t.ktag??[])for(let l of s)l.tags.includes(a)&&r(l,"tags");return n}var qt=(e,t)=>{let n=e.map(l=>[l.id.slice(0,8),be(l.time),l.host,l.tags.join(","),...t?[t.get(l)??[]]:[],l.paths]),s=["ID","Time","Host","Tags",...t?["Reasons"]:[],"Paths"],r=l=>Array.isArray(l)?l:[l],o=s.map((l,p)=>Math.max(l.length,p===2||p===3?10:0,...n.flatMap(c=>r(c[p]).map(g=>g.length)))),i=l=>l.map((p,c)=>c===l.length-1?p:p.padEnd(o[c])).join("  ").trimEnd(),a="-".repeat(o.reduce((l,p)=>l+p+2,0)-2);return`${i(s)}
${a}
${n.map(l=>{let p=Math.max(...l.map(c=>r(c).length));return Array.from({length:p},(c,g)=>i(l.map(u=>r(u)[g]??""))).join(`
`)}).join(`
`)}
${a}
${e.length} snapshots
`};async function Es(e){let t={exclude:[],tag:[],include:[],path:[]},n=[],s=e.args;for(let d=0;d<s.length;d++){let f=s[d];if(f==="--"){n.push(...s.slice(d+1));break}if(f[0]!=="-"||f==="-"){n.push(f);continue}let b=f.replace(/^--?/,""),$;f.startsWith("--")&&b.includes("=")&&($=b.slice(b.indexOf("=")+1),b=b.slice(0,b.indexOf("="))),!f.startsWith("--")&&b.length>1&&at[b[0]]&&!at[b]&&($=b.slice(1).replace(/^=/,""),b=b[0]);let v=n[0]==="ls"&&b==="l";if(at[b]&&!v){if($??=s[++d],$===void 0)return e.err(`flag needs an argument: ${f}
`),1;let S=at[b];Array.isArray(t[S])?t[S].push(...S==="tag"?$.split(","):[$]):t[S]=$}else if(ks[b]||v)t[v?"long":ks[b]]=!0;else return e.err(`unknown ${f.startsWith("--")?"flag":"shorthand flag"}: ${f}
`),1}let[r,...o]=n;if(r==="version"||t.version)return e.out(`restic 0.16.4 compiled with go1.22.2 on linux/amd64
`),0;let i=["init","backup","snapshots","ls","restore","check","forget","prune","diff","find","stats","dump","key","cat","unlock","list","copy","mount","tag"];if(!r||r==="help"||t.help)return e.out(`
restic is a backup program which allows saving multiple revisions of files and
directories in an encrypted repository stored on different backends.

Usage:
  restic [command]

Available Commands:
  backup        Create a new backup of files and/or directories
  check         Check the repository for errors
  diff          Show differences between two snapshots
  dump          Print a backed-up file to stdout
  find          Find a file, a directory or restic IDs
  forget        Remove snapshots from the repository
  init          Initialize a new repository
  key           Manage keys (passwords)
  ls            List files in a snapshot
  prune         Remove unneeded data from the repository
  restore       Extract the data from a snapshot
  snapshots     List all snapshots
  stats         Scan the repository and show basic statistics
  version       Print version information

Use "restic [command] --help" for more information about a command.
`),0;if(!i.includes(r))return e.err(`unknown command "${r}" for "restic"
`),1;if(["copy","mount","tag","cat","list"].includes(r))return e.err(`Fatal: restic ${r} is not part of this simulation
`),1;let a=t.repo??(t.repofile?e.vfs.read(e.abs(t.repofile),e.who).trim():e.sh.get("RESTIC_REPOSITORY"));if(!a)return e.err(`Fatal: Please specify repository location (-r or --repository-file)
`),1;let l=e.vfs,p=e.who,c,g=/^sftp:(?:\/\/)?([^:/]+)[:/](.*)$/.exec(a);if(g){let d=await tn(e,g[1],{quiet:!0});if(!d)return e.err(`Fatal: unable to open repository at ${a}: unable to start the sftp session, error: EOF
`),1;l=d.R.vfs,p={name:d.u,...d.R.users[d.u]},c=_e(g[2]||".",p.home)}else{if(/^(rest|s3|b2|azure|gs|swift|rclone):/.test(a))return e.err(`Fatal: unable to open repository at ${a}: this simulation knows folders and sftp:
`),1;c=e.abs(a.replace(/^local:/,""))}let u=async d=>{if(t["password-file"])try{return e.vfs.read(e.abs(t["password-file"]),e.who).trim()}catch{return e.err(`Fatal: Resolving password failed: ${t["password-file"]} does not exist
`),null}let f=t["password-command"]??e.sh.get("RESTIC_PASSWORD_COMMAND");if(f){let v="",S=await e.sh.exec(We(f),{in:"",out:k=>{v+=k},err:e.err,tty:!1,sub:!0});return S?(e.err(`Fatal: Resolving password failed: exit status ${S}
`),null):v.trim().split(`
`)[0]}let b=e.sh.get("RESTIC_PASSWORD_FILE");if(b)try{return e.vfs.read(e.abs(b),e.who).trim()}catch{return e.err(`Fatal: Resolving password failed: ${b} does not exist
`),null}if(e.sh.get("RESTIC_PASSWORD"))return e.sh.get("RESTIC_PASSWORD");let $=await e.term.ask(d?"enter password for new repository: ":"enter password for repository: ",{secret:!0});return d&&$!==await e.term.ask("enter password again: ",{secret:!0})?(e.err(`Fatal: passwords do not match
`),null):$||(e.err(`Fatal: an empty password is not a password
`),null)};if(r==="init"){if(l.exists(c+"/config"))return e.err(`Fatal: create repository at ${a} failed: config file already exists
`),1;let d=await u(!0);if(d==null)return 1;let f=Ss(l,c,d,p,e.sh.host,e.sh.now());return e.out(`created restic repository ${f.slice(0,10)} at ${a}

Please note that knowledge of your password is required to access
the repository. Losing your password means that your data is
irrecoverably lost.
`),e.sh.note("restic","init"),0}if(!l.exists(c+"/config"))return e.err(`Fatal: unable to open config file: ${g?"Lstat: file does not exist":`stat ${a}/config: no such file or directory`}
Is there a repository at the following location?
${a}
`),1;let h=await u(!1);if(h==null)return 1;let y=new ye(l,c,p);if(!y.unlock(h))return e.err(`Fatal: wrong password or no key found
`),1;let m=d=>{let f=y.find(d,t);return f||e.err(d==="latest"?`Fatal: failed to find snapshot: no snapshot found
`:`Fatal: failed to find snapshot: no matching ID found for prefix "${d}"
`),f};e.tty&&await e.wait(120);let w=d=>{t.q||e.out(d)};switch(r){case"backup":{if(t.from&&o.push(...e.vfs.read(e.abs(t.from),e.who).split(`
`).filter(k=>k.trim())),!o.length)return e.err(`Fatal: nothing to backup, please specify target files/dirs
`),1;let d=[];for(let k of o){let T=e.abs(k);e.vfs.exists(T)?d.push(T):e.err(`${T} does not exist, skipping
`)}if(!d.length)return e.err(`Fatal: all target directories/files do not exist
`),1;let f=[...t.exclude];t["exclude-file"]&&f.push(...e.vfs.read(e.abs(t["exclude-file"]),e.who).split(`
`).map(k=>k.trim()).filter(k=>k&&k[0]!=="#"));let b=f.map(k=>De(k.replace(/^~(?=\/)/,e.who.home)));g||b.push(De(c));let $=Br(y,e.vfs,d.sort(),{ex:b,tags:t.tag,host:t.host??e.sh.host,now:e.sh.now(),who:e.who,user:e.who.name,dry:t.dry});for(let k of $.denied)e.err(`error: open ${k}: permission denied
`);let v=$.st;e.tty&&await e.wait(500);let S=k=>String(k).padStart(5);return w(`${$.prev?`using parent snapshot ${$.prev.id.slice(0,8)}`:"no parent snapshot found, will read all files"}

Files:       ${S(v.fn)} new, ${S(v.fc)} changed, ${S(v.fu)} unmodified
Dirs:        ${S(v.dn)} new, ${S(v.dc)} changed, ${S(v.du)} unmodified
${t.dry?"Would add":"Added"} to the repository: ${v.add?`${Z(v.add)} (${Z(Math.round(v.add*.61))} stored)`:"0 B   (0 B   stored)"}

processed ${v.n} files, ${Z(v.size)} in 0:0${Math.min(9,1+Math.floor(v.n/40))}
${t.dry?"":`snapshot ${$.sid.slice(0,8)} saved
`}`),$.denied.length&&e.err(`Warning: at least one source file could not be read
`),t.dry||e.sh.note("restic","backup"),$.denied.length?3:0}case"snapshots":{let d=y.snaps();return o.length&&(d=d.filter(f=>o.some(b=>f.id.startsWith(b)||b==="latest"&&f===d.at(-1)))),t.host&&(d=d.filter(f=>f.host===t.host)),t.tag.length&&(d=d.filter(f=>t.tag.some(b=>f.tags.includes(b)))),t.latest&&(d=d.slice(-1)),e.sh.note("restic","snapshots"),t.json?(e.out(JSON.stringify(d.map(f=>({time:N("%FT%TZ",f.time),tree:D(I(R(JSON.stringify(f.tree)))),paths:f.paths,hostname:f.host,username:f.user,tags:f.tags.length?f.tags:void 0,id:f.id,short_id:f.id.slice(0,8)})))+`
`),0):(e.out(d.length?qt(d):""),0)}case"ls":{let d=m(o[0]??"latest");if(!d)return 1;let f=o.slice(1);e.out(`snapshot ${d.id.slice(0,8)} of [${d.paths.join(" ")}] filtered by [${f.join(" ")}] at ${be(d.time)}.000000000 +0000 UTC):
`);let b=new Set,$=v=>e.out(t.long?`${ve({...v,t:v.t}).padEnd(10)} ${String(1e3).padStart(5)} ${String(1e3).padStart(5)} ${String(v.s??0).padStart(6)} ${be(v.m)} ${v.p}${v.target?" -> "+v.target:""}
`:v.p+`
`);for(let v of d.tree){let S=[],k=re(v.p);for(;k!=="/"&&!b.has(k)&&!d.tree.some(T=>T.p===k);)S.unshift(k),b.add(k),k=re(k);if(!f.length)for(let T of S)$({p:T,t:"d",mode:493,m:d.time});(!f.length||f.some(T=>v.p===T||v.p.startsWith(T.replace(/\/$/,"")+"/")))&&$(v)}return e.sh.note("restic","ls"),0}case"restore":{if(!o[0])return e.err(`Fatal: no snapshot ID specified
`),1;if(!t.target)return e.err(`Fatal: please specify a directory to restore to (--target)
`),1;let[d,f]=o[0].split(":"),b=m(d);if(!b)return 1;let $=e.abs(t.target==="/"?"/":t.target),v=t.include.map(De),S=t.exclude.map(De),k=0,T=0,E=0;w(`restoring <Snapshot ${b.id.slice(0,8)} of [${b.paths.join(" ")}] at ${be(b.time)}.000000000 +0000 UTC by ${b.user}@${b.host}> to ${$}
`);let O=f?f.replace(/\/$/,""):"",P=e.who.name==="root",A=new Set;for(let C of b.tree){if(O&&!(C.p===O||C.p.startsWith(O+"/"))||v.length&&!v.some(H=>H.test(C.p))||S.some(H=>H.test(C.p)))continue;let z=_e(($==="/"?"":$)+"/"+C.p.slice(O.length),"/");try{let H=C.t==="d"?z:re(z);if(!e.vfs.exists(H)){let j=H,V=[];for(;!e.vfs.exists(j);)V.push(j),j=re(j);e.vfs.mkdir(H,e.who,{parents:!0}),V.forEach(ce=>A.add(ce))}if(C.t==="f"){let j=y.blob(C.k);if(!j||D(I(j))!==C.h){e.err(`ignoring error for ${C.p}: ciphertext verification failed
`),E++;continue}e.vfs.write(z,M(j).match(/[\x80-\xff]/)&&!C.bin?new TextDecoder().decode(j):M(j),e.who,{bin:!!C.bin}),T+=j.length;let V=e.vfs.get(z);V.mode=C.mode,P&&e.sh.users[C.u]&&(V.u=C.u,V.g=C.g)}else C.t==="l"&&(e.vfs.tryGet(z,{follow:!1})||e.vfs.link(C.target,z,e.who));k++}catch(H){e.err(`ignoring error for ${C.p}: ${H.message}
`),E++}}for(let C of[...b.tree].reverse()){let z=_e(($==="/"?"":$)+"/"+C.p.slice(O.length),"/"),H=e.vfs.tryGet(z,{follow:!1});H&&C.t!=="l"&&(H.m=C.m,C.t==="d"&&(H.mode=C.mode))}return e.tty&&await e.wait(400),w(`Summary: Restored ${k+0} files/dirs (${Z(T)}) in 0:01
`),E?e.err(`Fatal: There were ${E} errors
`):e.sh.note("restored",$),E?1:0}case"check":{let d=t.read||t.subset;w(`using temporary cache in /tmp/restic-check-cache-${1e6+Math.floor(Math.random()*9e6)}
create exclusive lock for repository
load indexes
check all packs
`);let f=y.snaps(),b=[],$=new Set(f.flatMap(v=>v.tree.map(S=>S.k).filter(Boolean)));for(let v of $)y.has(v)||b.push(`pack ${v.slice(0,8)}: does not exist`);for(let v of b)e.err(v+`
`);if(w(`check snapshots, trees and blobs
[0:00] 100.00%  ${f.length} / ${f.length} snapshots

`),d){let v=y.packs();w(`read all data
`),e.tty&&await e.wait(700);for(let[S,k]of v){let T=D(I(dt(k.data)));T!==S&&(b.push(S),e.err(`Pack ID does not match, want ${S}, got ${T}
`))}w(`[0:00] 100.00%  ${v.length} / ${v.length} packs

`)}return e.sh.note("restic-check",`${d?"read":"fast"} ${b.length?"bad":"ok"}`),b.length?(e.err(`Fatal: repository contains errors
`),1):(w(`no errors were found
`),0)}case"forget":{let d=["last","hourly","daily","weekly","monthly","yearly"],f=y.snaps(),b=[];if(o.length)for(let $ of o){let v=m($);if(!v)return 1;b.push(v)}else{if(!d.some(S=>t[S])&&!t.ktag)return e.err(`Fatal: no policy was specified, no snapshots will be removed
`),1;t.ktag=t.ktag?[t.ktag]:[];let $=d.filter(S=>t[S]).map(S=>`${t[S]} ${S==="last"?"latest":S}`).join(", ");w(`Applying Policy: keep ${$} snapshots
`);let v={};for(let S of f)(!t.tag.length||t.tag.some(k=>S.tags.includes(k)))&&(!t.host||S.host===t.host)&&(v[S.host+"\0"+S.paths.join()]??=[]).push(S);for(let S of Object.values(v)){let k=qr(S,t),T=S.filter(O=>k.has(O)),E=S.filter(O=>!k.has(O));T.length&&w(`keep ${T.length} snapshots:
${qt(T,k)}
`),E.length&&w(`remove ${E.length} snapshots:
${qt(E)}
`),b.push(...E)}}if(t.dry)return b.length&&w(`Would have removed the following snapshots:
{${b.map($=>$.id.slice(0,8)).join(" ")}}

`),0;for(let $ of b)l.remove(`${c}/snapshots/${$.id}`,p);if(b.length&&w(`[0:00] 100.00%  ${b.length} / ${b.length} files deleted
`),e.sh.note("restic","forget"),!t.prune)return 0;b.length&&w(`
${b.length} snapshots have been removed, running prune
`)}case"prune":{let d=y.snaps(),f=new Set(d.flatMap(S=>S.tree.map(k=>k.k).filter(Boolean))),b=0,$=0,v=0;for(let[S,k]of y.packs())f.has(S)?v+=k.data.length:(b++,$+=k.data.length,l.remove(`${c}/data/${S.slice(0,2)}/${S}`,p));return w(`loading indexes...
loading all snapshots...
finding data that is still in use for ${d.length} snapshots
[0:00] 100.00%  ${d.length} / ${d.length} snapshots

searching used packs...
collecting packs for deletion and repacking


to repack:             0 blobs / 0 B
this removes:          0 blobs / 0 B
to delete:         ${String(b).padStart(5)} blobs / ${Z($)}
total prune:       ${String(b).padStart(5)} blobs / ${Z($)}
remaining:         ${String(f.size).padStart(5)} blobs / ${Z(v)}
unused size after prune: 0 B (0.00% of remaining size)

done
`),e.sh.note("restic","prune"),0}case"diff":{if(o.length!==2)return e.err(`Fatal: specify two snapshot IDs
`),1;let d=m(o[0]),f=d&&m(o[1]);if(!f)return 1;let b=new Map(d.tree.map(k=>[k.p,k])),$=new Map(f.tree.map(k=>[k.p,k])),v={n:0,r:0,c:0,dn:0,dr:0,add:0,rem:0},S=[];for(let k of[...new Set([...b.keys(),...$.keys()])].sort()){let T=b.get(k),E=$.get(k),O=(T??E).t==="d"?"/":"";T?E?T.h!==E.h&&(S.push(`M    ${k}`),v.c++,v.add+=E.s,v.rem+=T.s):(S.push(`-    ${k}${O}`),O?v.dr++:v.r++,v.rem+=T.s??0):(S.push(`+    ${k}${O}`),O?v.dn++:v.n++,v.add+=E.s??0)}return e.out(`comparing snapshot ${d.id.slice(0,8)} to ${f.id.slice(0,8)}:

${S.map(k=>k+`
`).join("")}
Files:       ${String(v.n).padStart(5)} new, ${String(v.r).padStart(5)} removed, ${String(v.c).padStart(5)} changed
Dirs:        ${String(v.dn).padStart(5)} new, ${String(v.dr).padStart(5)} removed
Others:          0 new,     0 removed
Data Blobs:  ${String(v.n+v.c).padStart(5)} new, ${String(v.r+v.c).padStart(5)} removed
  Added:   ${Z(v.add)}
  Removed: ${Z(v.rem)}
`),e.sh.note("restic","diff"),0}case"find":{if(!o.length)return e.err(`Fatal: wrong number of arguments
`),1;let d=!1,f=o.map(b=>new RegExp((b[0]==="/"?"^":"(^|/)")+b.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,"[^/]*").replace(/\?/g,".")+"$"));for(let b of y.snaps()){let $=b.tree.filter(v=>f.some(S=>S.test(v.p)));$.length&&(e.out(`${d?`
`:""}Found matching entries in snapshot ${b.id.slice(0,8)} from ${be(b.time)}
${$.map(v=>v.p+`
`).join("")}`),d=!0)}return e.sh.note("restic","find"),0}case"dump":{let d=m(o[0]??"latest");if(!d)return 1;let f=d.tree.find($=>$.p===o[1]);if(!f||f.t!=="f")return e.err(`Fatal: cannot dump file: path "${o[1]??""}" not found in snapshot
`),1;let b=y.blob(f.k);return e.out(f.bin?M(b):new TextDecoder().decode(b)),0}case"stats":{let d=y.snaps(),f=0,b=0;if(t.mode==="raw-data"){for(let[,$]of y.packs())f++,b+=$.data.length;e.out(`scanning...
Stats in raw-data mode:
     Snapshots processed:  ${d.length}
        Total Blob Count:  ${f}
              Total Size:  ${Z(b)}
`)}else{for(let $ of d)for(let v of $.tree)f++,b+=v.s??0;e.out(`scanning...
Stats in restore-size mode:
     Snapshots processed:  ${d.length}
        Total File Count:  ${f}
              Total Size:  ${Z(b)}
`)}return 0}case"key":{let d=[...l.get(c+"/keys").c];if((o[0]??"list")==="list"){let f=d.map(([S,k])=>{let T=JSON.parse(k.data);return[(S===y.kid?"*":" ")+S.slice(0,8),T.username,T.hostname,T.created.replace("T"," ").replace("Z","")]}),b=[0,1,2,3].map(S=>Math.max([" ID","User","Host","Created"][S].length,...f.map(k=>k[S].length))),$=S=>S.map((k,T)=>k.padEnd(b[T])).join("  ").trimEnd(),v="-".repeat(b.reduce((S,k)=>S+k+2,0)-2);return e.out(`${$([" ID","User","Host","Created"])}
${v}
${f.map($).join(`
`)}
${v}
`),0}if(o[0]==="add"||o[0]==="passwd"){let f=await e.term.ask("enter new password: ",{secret:!0}),b=await e.term.ask("enter password again: ",{secret:!0});if(f!==b||!f)return e.err(`Fatal: passwords do not match
`),1;let $=B(16),v=lt();return y.put("keys",v,JSON.stringify({created:N("%FT%T",e.sh.now())+"Z",username:e.who.name,hostname:e.sh.host,kdf:"scrypt",N:32768,r:8,p:5,salt:U($),data:U(Ne(Kt(f,$),new Uint8Array([...y.master,...I(y.master).slice(0,8)])))})),l.get(`${c}/keys/${v}`).bin=!1,o[0]==="passwd"&&l.remove(`${c}/keys/${y.kid}`,p),e.out(`saved new key as <Key of ${e.who.name}@${e.sh.host}, created on ${be(e.sh.now())}>
`),e.sh.note("restic-key",o[0]),0}if(o[0]==="remove"){let f=d.filter(([b])=>b.startsWith(o[1]??"?"));return f.length!==1?(e.err(`Fatal: no matching ID found for prefix "${o[1]??""}"
`),1):f[0][0]===y.kid?(e.err(`Fatal: refusing to remove key currently used to access repository
`),1):(l.remove(`${c}/keys/${f[0][0]}`,p),e.out(`removed key ${f[0][0]}
`),e.sh.note("restic-key","remove"),0)}return e.err(`Fatal: wrong number of arguments
`),1}case"unlock":return w(`successfully removed locks
`),0}return 1}function Os(e,t){let n=t.on?e.net.remote?.[t.on]:e;if(!n)return;let s=n.vfs,r=t.host??e.host;Ss(s,t.path,t.pass,null,r,e.now()-(t.age??40)*864e5,t.path+r);let o=new ye(s,t.path,null);o.unlock(t.pass);let i=0;for(let a of t.snaps??[]){let l=Object.entries(a.files??{}).map(([w,d])=>({p:w,t:d})),p=[],c=a.paths??[...new Set(l.map(w=>re(w.p)))],g=a.live?Ts(e.vfs,c,(a.ex??[]).map(De),{name:"root",groups:["root"],uid:0},()=>{}):[],u=e.now()-a.ago*864e5,h=new Set,y=(w,d,f={})=>{let b=re(w),$=[];for(;b!=="/"&&!h.has(b)&&c.some(S=>b===S||b.startsWith(S+"/"));)$.unshift(b),h.add(b),b=re(b);for(let S of $)p.push({p:S,t:"d",mode:493,u:"learner",g:"learner",m:u});let[v]=o.add(d);p.push({p:w,t:"f",mode:f.mode??420,u:"learner",g:"learner",m:f.m??u-36e5,bin:f.bin,h:D(I(d)),k:v,s:d.length})};for(let w of g)w.t==="f"&&y(w.p,w.b,w);for(let w of l)y(w.p,R(w.t));let m=D(I(R(`snap/${t.path}/${i++}`)));o.put("snapshots",m,Le(o.master,JSON.stringify({time:u,host:a.host??r,user:"learner",tags:a.tags??[],paths:c,tree:p})))}if(t.rot){let[a,l]=o.packs().sort((c,g)=>g[1].data.length-c[1].data.length)[0],p=Math.floor(l.data.length/2);l.data=l.data.slice(0,p)+String.fromCharCode(l.data.charCodeAt(p)^1)+l.data.slice(p+1)}}var Vt=(e,t)=>{let[n,s]=t.includes(":/")?t.split(":"):[null,t],r=n?e.net.remote?.[n]:e;return r&&[r.vfs,s]},Cs={resticrepo:(e,t)=>{let n=Vt(e,t.trim());return!!n?.[0].exists(n[1]+"/config")},resticsnaps:(e,t)=>{let[n,s,r,o]=t.split(/,\s*|\s+/),i=Vt(e,n);if(!i)return!1;let a=new ye(...i);if(!a.unlock(s))return!1;let l=a.snaps().length;return{">=":l>=+o,"==":l===+o,"<=":l<=+o}[r]},resticLike:(e,t)=>{let n=t.indexOf(", /"),[s,r]=t.slice(0,n).split(/,\s*/),o=t.slice(n+2),i=o.lastIndexOf("/"),a=Vt(e,s);if(!a)return!1;let l=new ye(...a);if(!l.unlock(r))return!1;let p=l.snaps().at(-1);return!!p&&new RegExp(o.slice(1,i),o.slice(i+1)).test(`tags=${p.tags.join()} host=${p.host} files=${p.tree.filter(c=>c.t==="f").map(c=>c.p).join()},`)}};var Ps=e=>e.split(".").reduce((t,n)=>t*256+ +n,0),Kr=(e,t)=>{let[n,s=32]=t.split("/"),r=2**(32-s);return Math.floor(Ps(e)/r)===Math.floor(Ps(n)/r)},Xr=e=>{let t={},n=[],s=null;for(let r of String(e??"").split(`
`)){let o=r.replace(/#.*/,"").trim();if(!o)continue;if(/^\[interface\]$/i.test(o)){s=t;continue}if(/^\[peer\]$/i.test(o)){n.push(s={});continue}let i=/^(\w+)\s*=\s*(.*)$/.exec(o);if(!i||!s)return{bad:o};s[i[1].toLowerCase()]=s[i[1].toLowerCase()]?`${s[i[1].toLowerCase()]}, ${i[2]}`:i[2]}return{I:t,P:n}},Fe=class{constructor(t,n){this.m=t,this.o=n,this.home=n.home??"203.0.113.87",this.lan=n.lan??t.net?.ip??"192.168.1.23",this.T=(n.targets??[]).map(s=>({soft:60,hard:120,ports:{443:"https"},pages:{"/":200},...s,load:0,hurt:0,hist:[]})),this.log=[],this.up={},this.subs=new Set,this.blocked=new Set}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}find(t){return this.T.find(n=>n.host===t||n.ip===t||n.names?.includes(t))}route(t){let n=null;for(let[s,r]of Object.entries(this.up))for(let o of r.P)for(let i of(o.allowedips??"").split(/,\s*/).filter(Boolean))if(/^[\d.]+(\/\d+)?$/.test(i)&&Kr(t,i)){let a=+(i.split("/")[1]??32);(!n||a>n.l)&&(n={l:a,dev:s,p:o,w:r})}return n}src(t){let n=this.route(t);return n?this.o.exits?.[n.p.endpoint?.split(":")[0]]??n.p.endpoint?.split(":")[0]??this.home:this.home}revive(t,n){t.dead&&(n||Date.now()-t.dead>12e3)&&(t.dead=!1,t.hurt=0,t.hist.push({t:this.m.now(),rate:0,ms:38,err:0}),this.tell())}hit(t,n,s,r,o=this.m.now()){let i=this.src(t.ip),l=!t.allow||t.allow.includes(i)?t.dead?503:t.pages[s]??t.pages[s.replace(/\/$/,"")]??404:0;return this.log.push({t:o,s:i,host:t.host,m:n,p:s,st:l,ua:r}),this.log.length>6e3&&this.log.splice(0,1500),l}},As=e=>{try{return U(un(K(e),hn))}catch{return"(none)"}},Is=e=>e.who.name==="root",Yr=(e,t)=>t.includes("/")?e.abs(t):`/etc/wireguard/${t}.conf`;function Ds(e){let[t,n]=e.args,s=e.vfs.range;if(t==="genkey"){let r=B(32);return r[0]&=248,r[31]=r[31]&127|64,e.out(U(r)+`
`),0}if(t==="genpsk")return e.out(U(B(32))+`
`),0;if(t==="pubkey"){let r=(e.stdin??"").trim();try{if(K(r).length!==32)throw 0}catch{return e.err(`wg: Key is not the correct length or format
`),1}return e.out(As(r)+`
`),0}if(t==="--version")return e.out(`wireguard-tools v1.0.20210914 - https://git.zx2c4.com/wireguard-tools/
`),0;if(t===void 0||t==="show"){let r=s?.up??{};if(!Object.keys(r).length)return n&&n!=="all"?(e.err(`Unable to access interface: No such device
`),1):0;if(!Is(e))return e.err(`Unable to access interface ${Object.keys(r)[0]}: Operation not permitted
`),1;for(let[o,i]of Object.entries(r))n&&n!=="all"&&n!==o&&n!=="interfaces"||e.out(`interface: ${o}
  public key: ${As(i.I.privatekey)}
  private key: (hidden)
  listening port: ${i.I.listenport??41414}
${i.P.some(a=>/0\.0\.0\.0\/0/.test(a.allowedips))?`  fwmark: 0xca6c
`:""}${i.P.map(a=>`
peer: ${a.publickey}
  endpoint: ${a.endpoint}
  allowed ips: ${a.allowedips}
  latest handshake: ${Math.max(1,Math.floor((e.sh.now()-i.t)/1e3)%120)} seconds ago
  transfer: ${(2.1+s.log.length*.6).toFixed(2)} KiB received, ${(1.4+s.log.length*.2).toFixed(2)} KiB sent
${a.persistentkeepalive?`  persistent keepalive: every ${a.persistentkeepalive} seconds
`:""}`).join("")}`);return e.sh.note("wg","show"),0}return e.err(`Usage: wg <cmd> [<args>]

Available subcommands:
  show: Shows the current configuration and device information
  showconf: Shows the current configuration of a given WireGuard interface, for use with \`setconf'
  set: Change the current configuration, add peers, remove peers, or change peers
  genkey: Generates a new private key and writes it to stdout
  genpsk: Generates a new preshared key and writes it to stdout
  pubkey: Reads a private key from stdin and writes a public key to stdout
`),t==="--help"||t==="help"?0:1}function Ls(e){let[t,n]=e.args,s=e.vfs.range??=new Fe({now:e.sh.now},{});if(!["up","down","strip"].includes(t)||!n)return e.err(`Usage: wg-quick [ up | down | save | strip ] [ CONFIG_FILE | INTERFACE ]

  CONFIG_FILE is a configuration file, whose filename is the interface name
  followed by \`.conf'. Otherwise, INTERFACE is an interface name, with
  configuration found at /etc/wireguard/INTERFACE.conf.
`),1;if(!Is(e))return e.err(`wg-quick: must be run as root
`),1;let r=Yr(e,n),o=r.split("/").pop().replace(/\.conf$/,""),i=e.vfs.tryGet(r);if(!i)return e.err(`wg-quick: \`${r}' does not exist
`),1;if(t==="strip")return e.out(i.data.split(`
`).filter(p=>!/^\s*(Address|DNS|MTU|Table|PreUp|PostUp|PreDown|PostDown|SaveConfig)/i.test(p)).join(`
`)),0;if(t==="down")return s.up[o]?(delete s.up[o],e.err(`[#] ip link delete dev ${o}
`),e.sh.note("wg","down"),s.tell(),0):(e.err(`wg-quick: \`${o}' is not a WireGuard interface
`),1);if(s.up[o])return e.err(`wg-quick: \`${o}' already exists
`),1;(i.mode&63)!==0&&e.err(`Warning: \`${r}' is world accessible
`);let a=Xr(i.data);if(a.bad)return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
Line unrecognized: \`${a.bad.replace(/\s/g,"")}'
Configuration parsing error
[#] ip link delete dev ${o}
`),1;if(!a.I.privatekey||!a.I.address)return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
Configuration parsing error
[#] ip link delete dev ${o}
`),1;for(let p of a.P)for(let c of(p.allowedips??"").split(/,\s*/))if(c&&!/^(\d{1,3}(\.\d{1,3}){3}(\/\d{1,2})?|[0-9a-f:]+(\/\d+)?)$/i.test(c))return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
AllowedIP has too few or invalid parts: \`${c}'
Configuration parsing error
[#] ip link delete dev ${o}
`),1;a.t=e.sh.now(),s.up[o]=a;let l=a.P.flatMap(p=>(p.allowedips??"").split(/,\s*/)).filter(Boolean);return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
[#] ip -4 address add ${a.I.address} dev ${o}
[#] ip link set mtu ${a.I.mtu??1420} up dev ${o}
${a.I.dns?`[#] resolvconf -a tun.${o} -m 0 -x
`:""}${l.map(p=>p==="0.0.0.0/0"?`[#] wg set ${o} fwmark 51820
[#] ip -4 route add 0.0.0.0/0 dev ${o} table 51820
[#] ip -4 rule add not fwmark 51820 table 51820
[#] ip -4 rule add table main suppress_prefixlength 0
[#] sysctl -q net.ipv4.conf.all.src_valid_mark=1
[#] nft -f /dev/fd/63
`:p.includes(":")?"":`[#] ip -4 route add ${p} dev ${o}
`).join("")}`),a.I.postup&&e.err(`[#] ${a.I.postup.replace(/%i/g,o)}
`),e.sh.note("wg","up"),s.tell(),0}var Ns=e=>t=>{let n=t.vfs.range;if(!n)return e(t);let s=t.args.filter(o=>!/^-/.test(o));if(/^r/.test(s[0]??"")&&s[1]==="get"){let o=n.find(s[2])?.ip??s[2];if(!/^\d+(\.\d+){3}$/.test(o??""))return t.err(`Error: inet prefix is expected rather than "${s[2]??""}".
`),1;let i=n.route(o);return t.out(i?`${o} dev ${i.dev} ${/0\.0\.0\.0\/0/.test(i.p.allowedips)?"table 51820 ":""}src ${i.w.I.address.split("/")[0]} uid ${t.who.uid} 
    cache 
`:`${o} via ${n.lan.replace(/\d+$/,"1")} dev eth0 src ${n.lan} uid ${t.who.uid} 
    cache 
`),t.sh.note("route-get",o),0}let r=e(t);if(/^a/.test(s[0]??"")&&!s[1])for(let[o,i]of Object.entries(n.up))t.out(t.args.some(a=>/^-br/.test(a))?`${o.padEnd(16)} UNKNOWN        ${i.I.address} 
`:`5: ${o}: <POINTOPOINT,NOARP,UP,LOWER_UP> mtu 1420 qdisc noqueue state UNKNOWN group default qlen 1000
    link/none 
    inet ${i.I.address} scope global ${o}
       valid_lft forever preferred_lft forever
`);return r},Jr=e=>{let t=e.args.findIndex(i=>/^--cacert(=|$)/.test(i));if(t<0||!e.args.some(i=>/^(-x|--proxy)/.test(i)))return e;let n=e.args[t].includes("="),s=n?e.args[t].slice(9):e.args[t+1],r=s&&e.vfs.tryGet(e.abs(s))?.data,o=null;try{o=JSON.parse(atob(/CERTIFICATE-----([\s\S]*?)-----END/.exec(r)[1].replace(/\s/g,"")).slice(2)).cn}catch{}return o==="Sluice Interception CA"?{...e,args:e.args.flatMap((i,a)=>a===t?["-k"]:!n&&a===t+1?[]:[i])}:e},js=e=>t=>{let n=t.sh.net.web?Jr(t):t,s=n.vfs.range,r=n.args.find(w=>/^https?:\/\//.test(w))??n.args.find(w=>s?.find(w.split("/")[0])),o=r&&/^(?:(https?):\/\/)?([^/:?]+)(?::\d+)?(\/[^#]*)?$/.exec(r);if(!s||!o)return e(n);let i=o[2]===s.o.whoami,a=s.find(o[2]);if(!i&&!a)return e(n);let l=n.args.filter(w=>/^-[A-Za-z]/.test(w)).join("").replace(/-/g,""),p=w=>{let d=n.args.indexOf(w);return d<0?void 0:n.args[d+1]},c=p("-A")??"curl/8.5.0",g=200,u="";if(i)u=s.src(s.o.whoip??"192.0.2.80")+`
`,n.sh.note("whoami-ip",u.trim());else{if(g=s.hit(a,l.includes("I")?"HEAD":"GET",o[3]??"/",c),s.tell(),!g)return n.err(`curl: (28) Failed to connect to ${o[2]} port ${o[1]==="http"?80:443} after 130213 ms: Couldn't connect to server
`),28;u=g===200?a.bodies?.[o[3]??"/"]??`<h1>${a.name??a.host}</h1>
`:`<h1>${g} ${{301:"Moved Permanently",403:"Forbidden",404:"Not Found",503:"Service Unavailable"}[g]??""}</h1>
`}let h=`HTTP/2 ${g} 
server: nginx
date: ${N("%a, %d %b %Y %H:%M:%S GMT",n.sh.now())}
content-type: ${i?"text/plain":"text/html"}
content-length: ${u.length}

`,y=p("-o");if(l.includes("I"))n.out(h);else{let w=(l.includes("i")?h:"")+u;y?n.abs(y)!=="/dev/null"&&n.vfs.write(n.abs(y),w,n.who):n.out(w)}let m=p("-w");return m&&n.out(m.replace(/%\{(http_code|response_code)\}/g,g).replace(/%\{time_total\}/g,a?(pt(a,1)/1e3).toFixed(6):"0.041000").replace(/\\n/g,`
`)),0},pt=(e,t)=>{let n=t/e.soft;return Math.round(38*(1+.4*n+(n>1?3*(n-1)**2:0)))},Rs=async(e,t)=>{let n=e.vfs.sys;n?.skip&&await n.skip(t)},je=`usage: tidescan [-h] [-V] -w WORDLIST [-r RATE] [-x EXT] [-A AGENT] [-o FILE] [-q] url
`,Zr=`${je}
Finds pages and folders on a web server. Use it only with permission.

positional arguments:
  url                   address to start from, for example https://test.example/

options:
  -h, --help            show this help message and exit
  -V, --version         show the version and exit
  -w, --wordlist WORDLIST
                        file with one word in each line
  -r, --rate RATE       requests in a second (default: 200)
  -x, --ext EXT         also try the words with this ending
  -A, --agent AGENT     User-Agent to send (default: tidescan)
  -o, --output FILE     write the results into a file
  -q, --quiet           no progress
`;async function Fs(e){let t=Gt(e,"tidescan"),n={},s=[],r={w:"w",wordlist:"w",r:"r",rate:"r",x:"x",ext:"x",A:"A",agent:"A",o:"o",output:"o"};for(let k=0;k<e.args.length;k++){let T=e.args[k],E=/^--?([\w-]+)(?:=(.*))?$/.exec(T);if(!E){s.push(T);continue}if(r[E[1]]){let O=E[2]??e.args[++k];if(O===void 0)return e.err(`${je}tidescan: error: argument ${T}: expected one argument
`),2;n[r[E[1]]]=O}else{if(/^(h|help)$/.test(E[1]))return e.out(Zr),0;if(/^(V|version)$/.test(E[1]))return e.out(`tidescan ${t}
`),e.sh.note("tidescan-version",t),0;if(/^(q|quiet)$/.test(E[1]))n.q=1;else return e.err(`${je}tidescan: error: unrecognized arguments: ${T}
`),2}}if(!s[0]||!n.w)return e.err(`${je}tidescan: error: the following arguments are required: ${[!n.w&&"-w/--wordlist",!s[0]&&"url"].filter(Boolean).join(", ")}
`),2;let o=/^(https?):\/\/([^/:]+)(?::(\d+))?(\/.*)?$/.exec(s[0]);if(!o)return e.err(`tidescan: error: '${s[0]}' is not an address. It starts with http:// or https://
`),2;let i=Number(n.r??200);if(!(i>0&&i<=5e3))return e.err(`${je}tidescan: error: argument -r/--rate: invalid value: '${n.r}'
`),2;if(!e.vfs.tryGet(e.abs(n.w),{who:e.who}))return e.err(`tidescan: error: ${n.w}: No such file or directory
`),1;let l=e.vfs.read(e.abs(n.w),e.who).split(`
`).map(k=>k.trim()).filter(k=>k&&k[0]!=="#");n.x&&(l=l.flatMap(k=>[k,`${k}.${n.x.replace(/^\./,"")}`])),l=l.slice(0,4e3);let p=e.vfs.range,c=p?.find(o[2]);if(!c){let k=e.sh.net.dns?.[o[2]];return e.err(k?`tidescan: error: ${o[2]} (${k}) does not answer
`:`tidescan: error: cannot resolve ${o[2]}: Name or service not known
`),1}let g=n.A??`tidescan/${t}`;p.revive(c);let u=(o[4]??"/").replace(/\/?$/,"/"),h=e.sh.now();if(e.out(`tidescan ${t}  ${o[1]}://${o[2]}${u}  ${l.length} words  rate ${i}/s  source ${p.src(c.ip)}
`),e.sh.note("scan-start",`${o[2]} ${i}`),c.allow&&!c.allow.includes(p.src(c.ip))){for(let k=0;k<5;k++)p.hit(c,"GET",u,g,h+k*900);return p.tell(),e.tty&&await e.wait(900),e.err(`tidescan: error: ${o[2]} (${c.ip}): connection timed out, 5 tries
`),e.sh.note("scan-blocked",p.src(c.ip)),1}let y=[],m=l.length,w=Math.max(1,Math.ceil(m/12)),d=0,f=0,b=0,$=!1,v=1e3/i;try{for(;b<m;){let k=Math.min(m,b+w),T=0,E=[];for(;b<k;b++){let O=h+b*v,P=u+l[b].replace(/^\//,""),A=i>c.hard&&b>i*1.5,C=c.dead||A&&b*7919%100/100>c.hard/i,z=p.hit(c,"GET",P,g,O);C?(z=503,p.log.at(-1).st=503,T++,f++):z!==404&&E.push(`${z}  ${String(120+P.length*397%5200).padStart(6)}  ${P}`),d++}c.load=i,c.hist.push({t:h+b*v,rate:i,ms:pt(c,i),err:Math.round(T/w*100)}),c.hist.length>60&&c.hist.shift(),T&&(c.hurt+=T,e.sh.note("hurt",c.host),c.hurt>(c.bears??60)&&!c.dead&&(c.dead=Date.now(),e.sh.note("target-down",c.host))),p.tell();for(let O of E)y.push(O),e.out(O+`
`);!n.q&&e.tty&&e.err(`\x1B[2m[${String(d).padStart(4)}/${m}]  ${i}/s  ${pt(c,i)} ms  ${f} errors\x1B[0m
`),e.tty&&await e.wait(c.pace??Math.min(620,Math.max(120,w*v*.1)))}}catch(k){throw $=!0,c.load=0,p.tell(),e.err(`
stopped after ${d} of ${m} requests
`),e.sh.note("scan-stopped",`${c.host} ${i}`),await Rs(e,d*v),n.o&&e.vfs.write(e.abs(n.o),y.join(`
`)+`
`,e.who),k}c.load=0,await Rs(e,d*v);let S=m/i;return e.out(`${m} requests in ${S.toFixed(1)} s, ${f} errors, average ${pt(c,i)} ms
`),n.o&&e.vfs.write(e.abs(n.o),y.join(`
`)+(y.length?`
`:""),e.who),c.hist.push({t:e.sh.now(),rate:0,ms:c.dead?0:38,err:c.dead?100:0}),p.tell(),e.sh.note("scan-done",`${o[2]} ${i} ${f}`),e.sh.note("scan-from",p.src(c.ip)),0}async function Gs(e){let t=Gt(e,"keel"),n={};for(let i=0;i<e.args.length;i++){let a=/^--?([\w]+)(?:=(.*))?$/.exec(e.args[i]);if(!a||!["host","ports","rate","version","h","help"].includes(a[1]))return e.err(`flag provided but not defined: ${e.args[i]}
Usage of keel:
  -host string
    	name or address of the computer
  -ports string
    	ports, separated by commas (default "22,80,443")
  -rate int
    	connections in a second (default 20)
  -version
    	print the version
`),2;n[a[1]]=["version","h","help"].includes(a[1])?1:a[2]??e.args[++i]}if(n.version)return e.out(`keel v${t}
`),e.sh.note("keel-version",t),0;if(n.h||n.help||!n.host)return e.err(`Usage of keel:
  -host string
    	name or address of the computer
  -ports string
    	ports, separated by commas (default "22,80,443")
  -rate int
    	connections in a second (default 20)
  -version
    	print the version
`),n.host?0:2;let s=e.vfs.range,r=s?.find(n.host),o=String(n.ports??"22,80,443").split(",").map(Number).filter(i=>i>0&&i<65536).slice(0,100);if(!r&&!e.sh.net.dns?.[n.host]&&!/^\d+(\.\d+){3}$/.test(n.host))return e.err(`keel: lookup ${n.host}: no such host
`),1;for(let i of o){e.tty&&await e.wait(60);let a=r&&(!r.allow||r.allow.includes(s.src(r.ip)))&&r.ports[i];r&&s.hit(r,"SYN",":"+i,"keel"),e.out(`${String(i).padStart(5)}/tcp  ${a?`open    ${r.ports[i]}`:"no answer"}
`)}return s?.tell(),0}var zs={"tide-scan":e=>(e.out(`Tide table, Port of Harbourline, today
High  03:12  4.1 m
Low   09:24  0.9 m
High  15:38  4.3 m
Low   21:51  0.8 m
`),0),sumcheck:e=>ee.sha256sum({...e,name:"sha256sum"})},Ms=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},_s={wgup:(e,t)=>!!e.vfs.range?.up[t.trim()],wgdown:(e,t)=>!!e.vfs.range&&!e.vfs.range.up[t.trim()],goesvia:(e,t)=>{let[n,s]=t.split(/,\s*/),r=e.vfs.range;return!!r&&r.src(r.find(n)?.ip??n)===s},hitLike:(e,t)=>{let[n,s]=Ms(t);return!!e.vfs.range?.log.some(r=>r.host===n&&s.test(`${r.s} ${r.m} ${r.p} ${r.st} ${r.ua}`))},nohitLike:(e,t)=>{let[n,s]=Ms(t);return!!e.vfs.range&&!e.vfs.range.log.some(r=>r.host===n&&s.test(`${r.s} ${r.m} ${r.p} ${r.st} ${r.ua}`))},calmscan:(e,t,n)=>{let[s,r,o]=t.split(/,\s*/),i=String(n?.kv["scan-done"]??"").split(" "),a=e.vfs.range;return i[0]===s&&+i[1]<=+o&&+i[2]==0&&(a?.log.filter(l=>l.host===s&&l.m==="GET").length??0)>=+r},healthy32:(e,t)=>{let n=e.vfs.range?.find(t.trim());return!!n&&!n.dead}};var Xt=256,Ge=96,Ws=8,ct=class{constructor(t,n){this.m=t,Object.assign(this,{size:"1T",...n}),this.p=Array.from({length:Ge},()=>({s:"free",x:"",f:""})),this.map=new Map,this.at0=0,this.subs=new Set,this.wear=Array(Ge/Ws).fill(0),t.vfs.tryGet(this.at)||t.vfs.put(this.at,{type:"d",owner:t.user??"learner"});for(let o of t.vfs.descend(this.at,null))o.node.t==="f"&&this.write(o.path);let r=t.vfs;r.on((o,i)=>{i?.startsWith(this.at+"/")&&(o==="write"?this.write(i):o==="remove"?this.gone(i):o==="move"&&this.sweep(i))}),r.put("/dev/"+this.name,{dyn:()=>this.raw(),mode:432,group:"disk"})}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}raw(){return this.p.map(t=>(t.s==="free"?"\0".repeat(16):this.locked?Us(t):t.x)+`
`).join("")}parts(t){let n=this.m.vfs.tryGet(t),s=String(n?.data??"").slice(0,Xt*10),r=[];for(let o=0;o<s.length||!o;o+=Xt)r.push(s.slice(o,o+Xt));return r}free(t){for(let s=0;s<Ge;s++){let r=(this.at0+s)%Ge;if(this.p[r].s==="free")return this.at0=(r+1)%Ge,r}return t?(this.clean(),this.p.findIndex(s=>s.s==="free")):this.p.findIndex(s=>s.s==="old")}write(t){let n=this.parts(t),s=this.map.get(t)??[],r=[];n.forEach((o,i)=>{let a;if(this.kind==="hdd"&&s[i]!==void 0)a=s[i];else if(a=this.free(this.kind==="ssd"),this.kind==="hdd"&&a<0&&(a=this.p.findIndex(l=>l.s==="old")),a<0)return;this.p[a]={s:"live",x:o,f:t},r.push(a)});for(let o of s)r.includes(o)||(this.p[o].s="old");this.map.set(t,r),this.writes=(this.writes??0)+r.length,this.tell()}gone(t){for(let[n,s]of[...this.map])if(n===t||n.startsWith(t+"/")){for(let r of s)this.p[r].s="old";this.map.delete(n)}this.tell()}sweep(t){for(let[n,s]of[...this.map])if(!this.m.vfs.exists(n)){this.map.delete(n),this.map.set(t,s);for(let r of s)this.p[r].f=t}this.tell()}clean(){let t=0;return this.p.forEach((n,s)=>{n.s==="old"&&(this.p[s]={s:"free",x:"",f:""},t++,this.wear[Math.floor(s/Ws)]++)}),this.tell(),t}wipe(){this.p=this.p.map(()=>({s:"free",x:"",f:""})),this.map.clear(),this.tell()}finds(t){return this.p.filter(n=>n.s!=="free"&&t.test(this.locked?Us(n):n.x))}},Us=e=>e.n??=M(B(48)).replace(/[\x00-\x1f\x7f]/g,"~"),ft=e=>e.vfs.drives??[];function Bs(e){let[t,n]=J(e,"avn",{all:"a",verbose:"v","dry-run":"n"});if(!n.length&&!t.a)throw new Q("fstrim: no mountpoint specified",1);if(e.who.name!=="root")return e.err(`fstrim: ${n[0]??"/"}: FITRIM ioctl failed: Operation not permitted
`),1;let s=0;for(let r of t.a?ft(e).filter(o=>o.kind==="ssd"):n.map(o=>ft(e).find(i=>i.at===e.abs(o))??o)){if(typeof r=="string"){e.err(`fstrim: ${r}: not a mountpoint
`),s=1;continue}if(r.kind!=="ssd"){e.err(`fstrim: ${r.at}: the discard operation is not supported
`),s=1;continue}let o=t.n?r.p.filter(i=>i.s==="old").length:r.clean();(t.v||t.a)&&e.out(`${r.at}: ${o*16>=1024?`${Math.round(o/6.4)/10} MiB`:o?`${o*16} KiB`:"0 B"} (${o*16384} bytes) trimmed${t.a?` on /dev/${r.name}`:""}
`),e.sh.note("fstrim",r.name)}return s}function qs(e){let[t,n]=J(e,"fsvz",{force:"f",secure:"s",verbose:"v"});if(!n[0])throw new Q("blkdiscard: no device specified",1);if(e.who.name!=="root")return e.err(`blkdiscard: cannot open ${n[0]}: Permission denied
`),1;let s=ft(e).find(r=>"/dev/"+r.name===n[0]);if(!s)return e.err(`blkdiscard: cannot open ${n[0]}: No such file or directory
`),1;if(s.kind!=="ssd")return e.err(`blkdiscard: ${n[0]}: BLKDISCARD ioctl failed: Operation not supported
`),1;if(!t.f)return e.err(`blkdiscard: ${n[0]} contains existing file system (ext4).
blkdiscard: This is destroying data on ${n[0]}. To proceed, use the -f option.
`),1;for(let r of[...e.vfs.tryGet(s.at)?.c?.keys()??[]])e.vfs.remove(s.at+"/"+r,null,{recursive:!0});return s.wipe(),e.sh.note("blkdiscard",s.name),0}function Vs(e){let[t,n]=J(e,"uvzfn:",{remove:"u",verbose:"v",zero:"z",force:"f","iterations:":"n"});if(!n.length)throw new Q(`shred: missing file operand
Try 'shred --help' for more information.`);if(t.n!==void 0&&!/^\d+$/.test(t.n))return e.err(`shred: invalid number of passes: '${t.n}'
`),1;let s=Math.min(25,+(t.n??3)),r=e.vfs,o=0;for(let i of n){let a=e.abs(i),l=r.tryGet(a);if(!l){e.err(`shred: ${i}: failed to open for writing: No such file or directory
`),o=1;continue}if(l.t==="d"){e.err(`shred: ${i}: failed to open for writing: Is a directory
`),o=1;continue}if(!r.can(l,"w",e.who)){e.err(`shred: ${i}: failed to open for writing: Permission denied
`),o=1;continue}let p=Math.max(1,r.size(l)),c=s+(t.z?1:0);for(let g=1;g<=c;g++){let u=t.z&&g===c;t.v&&e.err(`shred: ${i}: pass ${g}/${c} (${u?"000000":"random"})...
`);let h=Math.min(p,65536);r.write(a,u?"\0".repeat(h):M(B(h)),e.who,{bin:!0})}t.u&&(t.v&&e.err(`shred: ${i}: removing
shred: ${i}: renamed to ${i.replace(/[^/]+$/,g=>"0".repeat(g.length))}
shred: ${i}: removed
`),r.remove(a,e.who)),e.sh.note("shredded",a)}return o}var Ks=e=>t=>{let n=ft(t);if(!n.length)return e(t);let s=t.args.join(" "),r=n.map(p=>({NAME:p.name,"MAJ:MIN":p.kind==="hdd"?"8:16":"259:0",RM:0,SIZE:p.size,RO:0,TYPE:"disk",MOUNTPOINTS:p.at,ROTA:p.kind==="hdd"?1:0,MODEL:p.model??(p.kind==="hdd"?"Anchor Spindle":"Anchor Flash"),"DISC-ALN":0,"DISC-GRAN":p.kind==="hdd"?"0B":"4K","DISC-MAX":p.kind==="hdd"?"0B":"2T","DISC-ZERO":0})),o=/(?:-o|--output)[ =]?(\S+)/i.exec(s)??/-d?o\s+(\S+)/.exec(s);if(!/(^| )-\w*D\b|--discard/.test(s)&&!/rota|model|disc/i.test(o?.[1]??"")){let p="",c=t.args.includes("-d")||t.args.includes("--nodeps"),g=e({...t,args:t.args.filter(w=>!["-d","--nodeps"].includes(w)),out:w=>{p+=w}});c&&(p=p.split(`
`).filter(w=>!/^[├└│ ]/.test(w)).join(`
`));let u=p.split(`
`)[0],h=u.match(/\S+/g)??[],y=w=>u.indexOf(w)+w.length;if(h[0]!=="NAME"||h.some(w=>!(w in r[0])))return t.out(p),g;let m=r.filter(w=>!t.args.some(d=>d.startsWith("/dev/")&&d!=="/dev/"+w.NAME)).map(w=>h.reduce((d,f)=>f==="NAME"||f==="MOUNTPOINTS"?d.padEnd(u.indexOf(f))+w[f]:f==="MAJ:MIN"?d.padEnd(u.indexOf(f))+w[f].split(":")[0].padStart(3)+":"+w[f].split(":")[1].padEnd(3):d+String(w[f]).padStart(Math.max(1,y(f)-d.length)),"").trimEnd()+`
`).join("");return t.out(t.args.some(w=>w.startsWith("/dev/"))&&!m?p:p+m),g}let i=/(^| )-\w*D\b|--discard/.test(s)?["NAME","DISC-ALN","DISC-GRAN","DISC-MAX","DISC-ZERO"]:o?o[1].toUpperCase().split(",").map(p=>p==="MOUNTPOINT"?"MOUNTPOINTS":p):["NAME","MAJ:MIN","RM","SIZE","RO","TYPE","MOUNTPOINTS"],a=i.find(p=>!(p in r[0]));if(a)return t.err(`lsblk: unknown column: ${a}
`),1;let l=i.map(p=>Math.max(p.length,...r.map(c=>String(c[p]).length)));return t.out([Object.fromEntries(i.map(p=>[p,p])),...r].map(p=>i.map((c,g)=>g===0||c==="MOUNTPOINTS"||c==="MODEL"?String(p[c]).padEnd(l[g]):String(p[c]).padStart(l[g])).join(" ").trimEnd()+`
`).join("")),t.sh.note("lsblk"),0},Xs=e=>async t=>{let n=t.args.filter(r=>r[0]!=="-");if(!["erase","luksErase"].includes(n[0])){let r=["open","luksOpen"].includes(n[0])&&t.who.name==="root"&&(t.vfs.sys?.disks??[]).find(o=>"/dev/"+o.name===n[1]);return r?.luks&&!Object.keys(r.luks.slots??{}).length?(t.err(`No usable keyslot is available.
`),1):e(t)}if(!n[1])return t.err(`cryptsetup: 'erase' requires <device> as arguments
`),1;let s=(t.vfs.sys?.disks??[]).find(r=>"/dev/"+r.name===n[1]);return t.who.name!=="root"?(t.err(`Device ${n[1]} does not exist or access denied.
`),4):s?s.luks?!t.args.some(r=>/^(-q|--batch-mode)$/.test(r))&&(t.out(`
WARNING!
========
This operation will erase all keyslots on device ${n[1]}.
Device will become unusable after this operation.

`),(await t.term.ask("Are you sure? (Type 'yes' in capital letters): ")).trim()!=="YES")?(t.err(`Operation aborted.

`),1):(s.luks.slots={},t.sh.note("luks-erased",s.name),0):(t.err(`Device ${n[1]} is not a valid LUKS device.
`),1):(t.err(`Device ${n[1]} does not exist or access denied.
`),4)},Hs=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},Ys={noslots:(e,t)=>{let n=(e.sys??e.vfs.sys)?.disks.find(s=>s.name===t.trim());return!!n?.luks&&!Object.keys(n.luks.slots).length},chipLike:(e,t)=>{let[n,s]=Hs(t);return!!e.vfs.drives?.find(r=>r.name===n)?.finds(s).length},nochipLike:(e,t)=>{let[n,s]=Hs(t),r=e.vfs.drives?.find(o=>o.name===n);return!!r&&!r.finds(s).length}};var xe=(e,t,n="",s={})=>x("button.btn.sm",{type:"button",class:n,onClick:t,...s},e),Js="Sluice Interception CA",ut=class{constructor(t,n){this.m=t,this.addons=n.addons??[],this.list=(n.profiles??[{name:"default",default:!0}]).map(r=>this.make(r)),this.cur=this.list.find(r=>r.default)??this.list[0],this.subs=new Set;let s=t.web;if(s){this.keep(s.agent,this.cur);for(let i of this.list)for(let a of i.cookies0)i.st.jar.set?.(`${a.name}=${a.value}; Path=/; Secure`,new URL("https://"+a.domain+"/"),{});let r=s.sluice,o=r.pass.bind(r);r.pass=async i=>{let a=await o(i);return a.tls&&!this.cur.trust.includes(Js)&&a.cert&&/browser/.test(i.via??"")&&(a.problem=bn(a.cert,i.host,s.now(),new Set([...s.trust].filter(l=>l!==Js)))),a},this.apply()}}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}note(t,n=!0){this.m.note?.(t,n)}fresh(){let t=this.m.web,n=()=>this.m.now();return{jar:new nn(n),cache:new sn({now:n}),hsts:new rn(n,t?.conf?.preload??[]),okCert:new Set,auth:{},local:{}}}make(t){return{name:t.name,default:!!t.default,trust:[...t.trust??[]],addons:[...t.addons??[]],proxy:{mode:"none",host:"",port:"",...t.proxy??{}},set:{passwords:t.passwords??!0,history:t.history??!0,telemetry:t.telemetry??!0},cookies0:t.cookies??[],st:this.fresh()}}keep(t,n){n.st={jar:t.jar,cache:t.cache,hsts:t.hsts,okCert:t.okCert,auth:t.auth,local:this.m.web.storage?.local??{}}}listens(t){return t.proxy.mode==="manual"&&/^(127\.0\.0\.1|localhost)$/.test(t.proxy.host.trim())&&+t.proxy.port==8118}apply(){let t=this.m.web;if(!t)return;let n=t.agent,s=this.cur.st,r=n.jar?.onchange,o=n.cache?.onchange;Object.assign(n,{jar:s.jar,cache:s.cache,hsts:s.hsts,okCert:s.okCert,auth:s.auth}),s.jar.onchange=r,s.cache.onchange=o,t.storage&&(t.storage.local=s.local),n.proxy=this.listens(this.cur),n.time?.drop?.()}add(t){return t=t.trim(),t?this.list.some(n=>n.name.toLowerCase()===t.toLowerCase())?"There is a profile with this name already.":(this.list.push(this.make({name:t})),this.note("profile.new",t),this.tell(),""):"Give the profile a name."}remove(t){return t===this.cur?"This profile is in use. Launch another one first.":this.list.length===1?"The last profile stays.":(this.list=this.list.filter(n=>n!==t),t.default&&(this.list[0].default=!0),this.note("profile.gone",t.name),this.tell(),"")}launch(t){this.cur=t,this.apply(),this.note("profile.on",t.name),this.tell()}setDefault(t){for(let n of this.list)n.default=n===t;this.note("profile.default",t.name),this.tell()}setProxy(t,n){t.proxy={...t.proxy,...n},t===this.cur&&this.apply(),this.note("profile.proxy",this.listens(t)?t.name:"none"),this.tell()}importCa(t,n){let s=this.m.vfs,r=s.tryGet(n.replace(/^~/,this.m.home??"/home/learner"));if(r?.t!=="f")return`There is no file ${n}.`;let o=yn(String(r.data)),i=o&&(o.self||o.issuer?.cn===o.cn)?o.cn:null;return i?t.trust.includes(i)?`${i} is trusted already.`:(t.trust.push(i),t.st.okCert.clear(),t===this.cur&&this.apply(),this.note("profile.trust",`${t.name}: ${i}`),this.tell(),""):"This file is not a certificate of an authority."}untrust(t,n){t.trust=t.trust.filter(s=>s!==n),this.note("profile.untrust",`${t.name}: ${n}`),this.tell()}addon(t,n,s){t.addons=s?[...new Set([...t.addons,n])]:t.addons.filter(r=>r!==n),this.note(s?"profile.addon":"profile.noaddon",`${t.name}: ${n}`),this.tell()}option(t,n,s){t.set[n]=s,this.note("profile.set",`${t.name}: ${n} ${s?"on":"off"}`),this.tell()}clear(t){t.st=this.fresh(),t===this.cur&&this.apply(),this.note("profile.cleared",t.name),this.tell()}},Zs={profile:(e,t)=>!!e.browser?.list.some(n=>n.name===t.trim()),profileLike:(e,t)=>{let n=t.indexOf(", /"),s=t.slice(0,n).trim(),r=t.slice(n+2),o=r.lastIndexOf("/"),i=e.browser?.list.find(a=>a.name===s);return!!i&&new RegExp(r.slice(1,o),r.slice(o+1)).test(to(e.browser,i))},noprofile:(e,t)=>!!e.browser&&!e.browser.list.some(n=>n.name===t.trim())},to=(e,t)=>`trust=[${t.trust.join("; ")}] addons=[${t.addons.join(" ")}] proxy=${t.proxy.mode==="manual"?`${t.proxy.host}:${t.proxy.port}`:"none"}${e.listens(t)?" (works)":""} ${Object.entries(t.set).map(([n,s])=>`${n}=${s?"on":"off"}`).join(" ")} cookies=${t.st.jar.list.length}${e.cur===t?" on":""}${t.default?" default":""}`,Qs={title:"Tidebrowser Profiles",w:860,h:640,min:[340,380],desc:"browser profiles proxy certificates extensions settings",create(e,t){let n=t.machine.browser,s=t.desk,r=n.cur,o="gen",i="",a=x("div.tb-pl"),l=x("div.apptabs"),p=x("div.tb-body"),c=(m,w,d)=>x("button.sw",{type:"button",class:m?"on":"",ariaPressed:String(m),ariaLabel:w,onClick:d},x("i")),g=(...m)=>$e(p,m),u=()=>{n.launch(r);let m=s.wm.wins.find(w=>w.app==="tide");m&&s.wm.close(m),setTimeout(()=>s.open("tide"),260),X("open"),h()},h=()=>{if(n.list.includes(r)||(r=n.cur),W(a).append(...n.list.map(m=>x("button",{type:"button","data-p":m.name,class:m===r?"on":"",onClick:()=>{r=m,i="",h()}},x("b",{},m.name),x("small",{},[m===n.cur&&"in use",m.default&&"default"].filter(Boolean).join(", ")||"closed"))),xe("Create a new profile",()=>s.ask({title:"Create profile",body:"Every profile has its own cookies, history, extensions and certificates.",value:"",ok:"Create",run:m=>{i=n.add(m??""),i||(r=n.list.at(-1)),h()}}))),W(l).append(...[["gen","General"],["net","Network settings"],["cert","Certificates"],["add","Extensions"]].map(([m,w])=>x("button",{type:"button","data-k":m,class:m===o?"on":"",onClick:()=>{o=m,i="",h()}},w))),W(p),o==="gen"&&g(x("h2",{},`Profile: ${r.name}`),x("div.tb-foot",{},x("button.btn.sm.pri",{type:"button",onClick:u},"Launch profile in the browser"),xe("Set as default profile",()=>{n.setDefault(r),h()},"",{disabled:r.default}),xe("Clear cookies and history",()=>{n.clear(r),i="Cleared.",h()}),xe("Remove",()=>{i=n.remove(r),h()},"warnb")),x("p.tb-lead",{},`Cookies in this profile: ${r.st.jar.list.length}${r.st.jar.list.length?` (${[...new Set(r.st.jar.list.map(m=>m.domain??m.host))].filter(Boolean).slice(0,5).join(", ")})`:""}`),...[["passwords","Ask to save logins and passwords"],["history","Remember browsing history"],["telemetry","Send technical data to the maker of the browser"]].map(([m,w])=>x("div.tb-opt",{},x("span",{},w),c(r.set[m],w,()=>{n.option(r,m,!r.set[m]),h()})))),o==="net"){let m=x("input",{type:"text",value:r.proxy.host,spellcheck:!1,ariaLabel:"HTTP proxy"}),w=x("input",{type:"number",value:r.proxy.port,ariaLabel:"Port"});g(x("h2",{},"Configure proxy access to the internet"),x("div.tb-steps",{},[["none","No proxy"],["manual","Manual proxy configuration"]].map(([d,f])=>x("label",{},x("input",{type:"radio",name:"prx",checked:r.proxy.mode===d,ariaLabel:f,onChange:()=>{n.setProxy(r,{mode:d}),h()}}),f))),r.proxy.mode==="manual"?[x("label.tb-in",{},"HTTP proxy",m),x("label.tb-in",{},"Port",w),x("div.tb-foot",{},x("button.btn.sm.pri",{type:"button",onClick:()=>{n.setProxy(r,{host:m.value.trim(),port:w.value.trim()}),i=n.listens(r)?"Sluice answers at this address. All pages of this profile go through it.":`Nothing answers at ${m.value||"(empty)"}:${w.value||"(empty)"}. The browser would say: the proxy server is refusing connections. Which address does Sluice show in its settings?`,h()}},"OK"))]:null)}if(o==="cert"){let m=x("input",{type:"text",value:"~/",spellcheck:!1,ariaLabel:"Certificate file"});g(x("h2",{},"Certificate manager: authorities"),x("p.tb-lead",{},"Every website that shows a certificate from one of these is believed."),x("ul.tb-ca",{},x("li",{},x("span",{},x("b",{},"Lighthouse Root CA X1"),x("small",{},"built in"))),...r.trust.map(w=>x("li",{"data-ca":w},x("span",{},x("b",{},w),x("small",{},"added by you")),xe("Delete or distrust",()=>{n.untrust(r,w),h()},"warnb")))),x("label.tb-in",{},"Import an authority from a file",m),xe("Import",()=>{i=n.importCa(r,m.value.trim())||"Imported. Only this profile trusts it.",h()},"pri"))}o==="add"&&g(x("h2",{},"Extensions"),x("p.tb-lead",{},"An extension is a program inside your browser. Its permissions say what it can see."),...n.addons.map(m=>{let w=r.addons.includes(m.id);return x("section.tb-src",{"data-a":m.id,class:w?"on":""},x("div",{},x("b",{},m.name),x("small",{},`by ${m.by}, ${m.users} users, updated ${m.date}`),x("p",{},m.about),x("ul.tb-needs",{},m.perms.map(d=>x("li",{},d)))),c(w,`Use ${m.name}`,()=>{X("tick"),n.addon(r,m.id,!w),h()}))})),i&&g(x("p.tb-why",{role:"status",class:/^(Cleared|Imported|Sluice answers)/.test(i)?"ok":""},i))};e.append(x("div.tbx.tb-prof",{},a,x("div.tb-pm",{},l,p)));let y=n.on(()=>{});return h(),{close:y}}};var ht=class{constructor(t,n){this.m=t,this.o=n,this.kv={},this.subs=new Set,this.decks=n.decks??[],this.sorted={},this.plan=n.plan?this.newPlan(n.plan):null,this.feeds=n.feeds?{src:new Set(n.feeds.on??n.feeds.sources.filter(s=>s.on).map(s=>s.id)),pick:{},seen:new Set}:null,this.path={track:null,hours:0,day:"",steps:[]},this.tracks=so}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}set(t,n=!0){this.kv[t]=n,this.st?this.st.set(t,n):this.m.note?.(t,n),this.tell()}save(t,n){let s=this.m.vfs,r=this.m.user??"learner",o=t.replace(/^~/,this.m.home??"/home/learner");s.exists(o)?s.write(o,n,{name:r,...this.m.users[r]}):s.put(o,{data:n,owner:r}),this.m.note?.("wrote",o)}sort(t,n){let r=this.decks.find(o=>o.id===t).cards.filter(o=>n[o.id]!==o.a).map(o=>o.id);return this.sorted[t]={A:{...n},bad:r,ok:!r.length},this.set("deck."+t,r.length?"no":"ok"),this.sorted[t]}newPlan(t){return{host:t.host,vms:t.vms.map(n=>({on:!1,net:"bridged",...n})),names:Object.fromEntries(t.vms.map(n=>[n.id,n.name])),spare:t.spare??0}}rules(){let t=this.plan,n=t.vms.filter(m=>m.on),s=t.host,r=n.reduce((m,w)=>m+ +w.mem,0),o=t.vms.filter(m=>m.on).reduce((m,w)=>m+ +w.disk,0),i=m=>m.net.split("+"),a=m=>i(m).filter(w=>["hostonly","internal","bridged"].includes(w)),l=(m,w)=>a(m).some(d=>a(w).includes(d)),p=m=>i(m).some(w=>w==="nat"||w==="bridged"),c=n.filter(m=>m.role==="target"),g=n.find(m=>m.role==="attacker"),u=s.mem-s.own,h=s.disk-s.used,y=Math.ceil(o*(t.spare/100));return{mem:r,disk:o,snap:y,free:u,room:h,list:[["mem",r>0&&r<=u,`Memory: the machines need ${r} MB, and ${u} MB are free`],["disk",o>0&&o+y<=h,`Disk: ${o} GB for the machines and ${y} GB for snapshots, and ${h} GB are free`],["snap",t.spare>=30,`Room for snapshots: ${t.spare} % of the disks (30 % or more is wise)`],["meet",!!g&&c.length>0&&c.every(m=>l(g,m)),"The attack machine reaches every target"],["tout",c.length>0&&c.every(m=>!p(m)),"No target can reach the internet or your home network"],["upd",!!g&&p(g)&&!i(g).includes("bridged"),"The attack machine can fetch updates, and is not a member of the home network"],["all",t.vms.filter(m=>m.must).every(m=>m.on),"All the machines that the exercise needs are switched on"]]}}setVm(t,n,s){let r=this.plan.vms.find(o=>o.id===t);n==="mem"&&(s=Math.max(0,Math.min(262144,Math.round(+s||0)))),n==="disk"&&(s=Math.max(0,Math.min(9999,Math.round(+s||0)))),r[n]=s,this.set(`plan.${t}.${n}`,String(s)),this.judge()}setSpare(t){this.plan.spare=Math.max(0,Math.min(300,Math.round(+t||0))),this.set("plan.spare",this.plan.spare),this.judge()}judge(){let t=this.rules();for(let[s,r]of t.list)this.set("plan."+s,r?"ok":"no");let n=this.plan.vms.every(s=>!s.on||+s.mem>=s.min);this.set("plan.min",n?"ok":"no"),this.set("plan.good",t.list.every(s=>s[1])&&n?"ok":"no")}savePlan(){let t=this.plan,n=this.rules();this.save(this.o.plan.file??"~/lab-plan.txt",`Lab plan for ${t.host.name}, ${N("%F",this.m.now())}

${t.vms.filter(s=>s.on).map(s=>`${s.name.padEnd(12)} ${String(s.mem).padStart(6)} MB ${String(s.disk).padStart(4)} GB  ${s.net.replace("+"," + ")}`).join(`
`)}

${n.list.map(s=>`[${s[1]?"x":" "}] ${s[2]}`).join(`
`)}
`),this.set("plan.saved",this.kv["plan.good"]==="ok"?"good":"draft")}items(){return this.o.feeds.items.filter(n=>this.feeds.src.has(n.src)).sort((n,s)=>n.at<s.at?1:-1)}source(t,n){n?this.feeds.src.add(t):this.feeds.src.delete(t),this.set("feed.src."+t,n?"on":"off");let s=this.o.feeds.sources;this.set("feed.sources",s.every(r=>this.feeds.src.has(r.id)===!!r.good)?"ok":"no")}seen(t){this.feeds.seen.add(t),this.set("feed.read",t)}triage(t,n){this.feeds.pick[t]=n,this.set("feed."+t,n);let s=this.o.feeds.items.filter(r=>r.want);this.set("feed.triage",s.every(r=>this.feeds.pick[r.id]===r.want)?"ok":"no")}setPath(t){Object.assign(this.path,t),this.tell()}checkPath(){let t=this.path,n=this.tracks.find(r=>r.id===t.track),s=[];return n||s.push("Choose a track."),t.hours>=2||s.push("Less than two hours a week: you will forget more than you learn."),t.hours>20&&s.push("More than 20 hours beside work or school: few people hold that for a month."),n&&t.steps.length<3&&s.push("Choose three steps for the first month."),n&&t.steps.length>=3&&!t.steps.some(r=>r.k==="do")&&s.push("There is only reading in this month. Add something that you do with your hands."),n&&t.steps.length>=3&&!t.steps.some(r=>r.k==="show")&&s.push("Nothing in this plan leaves a trace. Add a step with a result that you can show."),t.day||s.push("Choose a day on which you look back."),s}savePath(){let t=this.checkPath();if(t.length)return this.set("path.saved","no"),t;let n=this.path,s=this.tracks.find(r=>r.id===n.track);return this.save("~/learning-plan.md",`# My plan: ${s.name}

- ${n.hours} hours a week
- looking back: every ${n.day}

## First month

${n.steps.map(r=>`- [ ] ${r.t}`).join(`
`)}
`),this.set("path.track",n.track),this.set("path.saved","ok"),[]}},F=(e,t,n,s,r)=>({id:e,name:t,what:n,group:s,needs:r}),so=[F("web","Web Application Security","Injection, access control and the usual mistakes of websites","Attack",[14,15,16,17,18,20,21,22,25]),F("api","API Security","The doors behind apps and websites","Attack",[14,15,17,21,22]),F("network","Network Security","Scanning, services and ways from one network into the next","Attack",[8,9,10,11,12,13,20,25]),F("ad","Active Directory","The heart of most company networks","Attack",[4,11,21,28]),F("privesc","Privilege Escalation","From a normal account to the administrator","Attack",[2,3,4,5]),F("redteam","Red Teaming","Long exercises that test people and alarms, too","Attack",[13,24,25,28,30]),F("thickclient","Thick Client","Programs on the desktop, their files and their secrets","Attack",[4,14,18]),F("thinclient","Thin Client / VDI","Rented desktops and kiosks, and ways out of them","Attack",[4,7,28]),F("detection","Detection Engineering","Rules that find an attack in millions of lines","Defend",[3,4,12,24,27,30]),F("dfir","DFIR","What happened here? Disks, memory and timelines","Defend",[1,3,4,12,27,30]),F("malware","Malware Analysis","What does this program do, without being hurt by it","Defend",[1,4,5,6,7,12]),F("threatintel","Threat Intelligence","Who attacks whom, and how do we know","Defend",[10,19,23,24,27,30]),F("osint","OSINT","Finding and checking what is public","Defend",[10,14,27]),F("darknet","Darknet & OPSEC","Hidden networks, and how to do research there without leaving traces","Defend",[10,19,20]),F("cloud","Cloud Security","Rented computers, their rights and their mistakes","Build",[7,17,21]),F("k8s","Containers & Kubernetes","Many small boxes, and who may steer them","Build",[3,7,26]),F("llm","AI / LLM Security","Language models and what people make them do","Build",[6,14,17]),F("re","Reverse Engineering","Reading programs without their source","Deep",[1,6]),F("binexp","Binary Exploitation","Memory mistakes and what protects against them","Deep",[1,2,6]),F("firmware","Firmware","The software inside devices, unpacked and examined","Deep",[1,2,6]),F("android","Android Security","Apps on phones, taken apart","Deep",[1,6,14,20]),F("ios","iOS Security","Apps on iPhones, their storage and their protection","Deep",[1,6,14,20]),F("iot","IoT","Small devices and their protocols","Deep",[1,8,11,14]),F("wireless","Wireless","Wi-Fi, Bluetooth and radio","Deep",[8,12,20]),F("tools","Security Tools","Fifty tools of the trade, each one learned completely","Practise",[2,8,14,25,30]),F("cves","Real-World CVEs","Famous holes, year by year: understand, find and close them","Practise",[14,22,23]),F("field","Field Simulator","Server rooms, phones and chips: work with your hands, as a game","Practise",[1,7,8])],er={1:"How computers work",2:"Linux 101",3:"Linux administration",4:"Windows 101",5:"Bash and PowerShell",6:"Python",7:"Virtualisation and cloud",8:"Networking",9:"TCP and UDP",10:"DNS and routing",11:"Protocols",12:"Packet analysis",13:"Firewalls",14:"HTTP",15:"Cookies",16:"HTML and JavaScript",17:"Web architecture",18:"Databases",19:"Security concepts",20:"Cryptography",21:"Identity",22:"OWASP Top 10",23:"Vulnerability management",24:"Frameworks",25:"Pentest methodology",26:"Git and GitHub",27:"Working with text",28:"Active Directory",29:"Threat modelling",30:"Security operations",31:"Compliance"},tr=[["Read two chapters of a good book on the subject","read"],["Finish the first five labs of the track","do"],["Build a target in the own lab and attack it","do"],["Watch ten videos","read"],["Write one page about something that I understood","show"],["Put a small tool or note into my public repository","show"],["Subscribe to five more newsletters","read"],["Do one exercise again, a week later, without help","do"]];var oe=(e,...t)=>$e(e,t),sr=(e,t,n="",s={})=>x("button.btn.sm",{type:"button",class:n,onClick:t,...s},e),ze=e=>String(e).split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map(t=>t[0]==="`"&&t.length>2?x("code",{},t.slice(1,-1)):t.startsWith("**")&&t.length>4?x("b",{},t.slice(2,-2)):t),Yt=e=>String(e??"").split(`
`).filter(t=>t.trim()).map(t=>x("p",{},ze(t))),rr=(e,t,n)=>{let s=!1,r=t(()=>{s||(s=!0,queueMicrotask(()=>{s=!1,n()}))});return n(),{close:r}},mt=(e,t)=>{let n=document.activeElement,s=e.contains(n)?n.getAttribute("aria-label"):null,r=e.scrollTop,o=s&&n.selectionStart;if(t(),e.scrollTop=r,s){let i=[...e.querySelectorAll("input,select,button")].find(a=>a.getAttribute("aria-label")===s);i?.focus({preventScroll:!0}),o!=null&&i?.type==="text"&&i.setSelectionRange(o,o)}},ro={title:"Case Desk",w:800,h:620,min:[330,340],desc:"cases decide cards rules",create(e,t){let n=t.machine.tb,s=n.decks,r=s.find(c=>!n.sorted[c.id]?.ok)?.id??s[0]?.id,o=Object.fromEntries(s.map(c=>[c.id,{...n.sorted[c.id]?.A??{}}])),i=x("div.apptabs"),a=x("div.tb-body"),l=()=>{oe(W(i),...s.map(h=>x("button",{type:"button","data-k":h.id,class:h.id===r?"on":"",onClick:()=>{r=h.id,l(),a.scrollTop=0}},h.title,n.sorted[h.id]?.ok?" ✓":"")));let c=s.find(h=>h.id===r),g=n.sorted[r];if(!c)return;let u=a.scrollTop;oe(W(a),x("h2",{},c.head??c.title),x("div.tb-lead",{},Yt(c.intro)),...c.cards.map(h=>{let y=g?.bad.includes(h.id)&&g.A[h.id]===o[r][h.id],m=g&&g.A[h.id]===o[r][h.id]&&!g.bad.includes(h.id);return x("div.tb-card",{"data-c":h.id,class:y?"bad":m?"good":""},x("div",{},Yt(h.text)),x("div.tb-chips",{role:"radiogroup"},(h.choices??c.choices).map(w=>x("button",{type:"button",role:"radio",ariaChecked:String(o[r][h.id]===w),class:o[r][h.id]===w?"on":"",onClick:()=>{o[r][h.id]=w,X("tick"),l()}},w))),y?x("p.tb-why",{},ze(h.no??"Think again.")):m&&h.why?x("p.tb-why.ok",{},ze(h.why)):null)}),x("div.tb-foot",{},x("button.btn.pri",{type:"button",onClick:()=>{let h=c.cards.filter(m=>!o[r][m.id]).length;if(h){p.textContent=`${h} ${h===1?"card has":"cards have"} no decision yet.`;return}let y=n.sort(r,o[r]);X(y.ok?"good":"bad"),l()}},"Check"),p)),p.textContent=g?.ok?"All decided well.":g?`${g.bad.length} of ${c.cards.length} need another look. The reason stands on the card.`:`${c.cards.length} cards`,a.scrollTop=u},p=x("span",{role:"status"});return e.append(x("div.tbx",{},i,a)),l(),{open:c=>{c?.id&&(r=c.id,l())}}}},oo=[["bridged","Bridged (home network)"],["nat","NAT"],["hostonly","Host-only"],["internal","Internal"],["hostonly+nat","Host-only + NAT"],["internal+nat","Internal + NAT"],["none","Not attached"]],io={title:"Lab Planner",w:880,h:620,min:[340,360],desc:"plan home lab machines memory network",create(e,t){let n=t.machine.tb,s=n.plan,r=x("div.tb-body"),o=(a,l,p,c)=>x("div.tb-meter",{},x("span",{},a),x("div.tb-bar",{class:l>p?"over":""},x("i",{style:{width:Math.min(100,l/Math.max(1,p)*100)+"%"}})),x("b",{},`${l} of ${p} ${c}`)),i=()=>mt(r,()=>{let a=n.rules();oe(W(r),x("h2",{},`Lab on ${s.host.name}`),x("p.tb-lead",{},s.host.about),o("Memory",a.mem,a.free,"MB"),o("Disk",a.disk+a.snap,a.room,"GB"),x("label.tb-in",{},"Room for snapshots, in percent of the disks",x("input",{type:"number",min:0,max:300,step:10,value:s.spare,ariaLabel:"Snapshot reserve",onChange:l=>n.setSpare(l.target.value)})),x("div.tb-vms",{},s.vms.map(l=>x("section.tb-vm",{"data-vm":l.id,class:l.on?"on":""},x("label.tb-vt",{},x("input",{type:"checkbox",checked:l.on,ariaLabel:`Use ${l.name}`,onChange:p=>{X("tick"),n.setVm(l.id,"on",p.target.checked)}}),x("b",{},l.name),x("small",{},l.role==="attacker"?"attack machine":l.role==="target"?"target":"helper")),x("p",{},l.what),x("label.tb-in",{},`Memory in MB (at least ${l.min})`,x("input",{type:"number",step:256,min:0,value:l.mem,ariaLabel:`Memory of ${l.name}`,onChange:p=>n.setVm(l.id,"mem",p.target.value)})),x("label.tb-in",{},"Network",x("select",{ariaLabel:`Network of ${l.name}`,onChange:p=>n.setVm(l.id,"net",p.target.value)},oo.map(([p,c])=>x("option",{value:p,selected:l.net===p},c)))),+l.mem<l.min&&l.on?x("p.tb-why",{},`With ${l.mem} MB this system does not start properly.`):null))),x("h3",{},"What this plan means"),x("ul.tb-rules",{},a.list.map(([l,p,c])=>x("li",{"data-r":l,class:p?"ok":"no"},en(p?"check":"close",16),c))),x("div.tb-foot",{},x("button.btn.pri",{type:"button",onClick:()=>{n.savePlan(),X("good"),i()}},"Save the plan"),x("span",{role:"status"},n.kv["plan.saved"]?n.kv["plan.saved"]==="good"?"Saved. This lab is safe, and it fits.":"Saved as a draft. Some points are still open.":"")))});return e.append(x("div.tbx",{},r)),rr(t,a=>n.on(a),i)}},ao={title:"Drive Microscope",w:860,h:600,min:[340,340],desc:"ssd disk flash pages delete recover",create(e,t){let n=t.machine.vfs.drives??[],s=n[0],r=null,o="",i=x("div.apptabs"),a=x("div.tb-body"),l=t.state,p=()=>mt(a,()=>{oe(W(i),...n.map(y=>x("button",{type:"button","data-k":y.name,class:y===s?"on":"",onClick:()=>{s=y,r=null,p(),l?.set("micro.drive",s.name)}},`${y.name} (${y.kind==="hdd"?"hard disk":"SSD"})`)));let g=o?new Set(s.p.map((y,m)=>y.s!=="free"&&!s.locked&&y.x.toLowerCase().includes(o.toLowerCase())?m:-1).filter(y=>y>=0)):new Set,u=y=>s.p.filter(m=>m.s===y).length,h=r===null?null:s.p[r];oe(W(a),x("p.tb-lead",{},s.kind==="hdd"?"A hard disk writes new data exactly where the old data was. Every square is one sector.":"An SSD never writes over a page that is in use. New data goes to a free page, and the old page waits until its whole block is cleaned. Every square is one page, and eight of them side by side are one block."),x("div.tb-leg",{},x("span.live",{},`in a file: ${u("live")}`),x("span.old",{},`deleted or replaced, but still readable: ${u("old")}`),x("span.free",{},`empty: ${u("free")}`)),x("div.tb-grid",{},s.p.map((y,m)=>x("button",{type:"button",class:`${y.s}${m===r?" sel":""}${g.has(m)?" hit":""}`,"data-i":m,ariaLabel:`Page ${m}, ${y.s==="live"?y.f:y.s==="old"?"old data":"empty"}`,onClick:()=>{r=m,l?.set("micro.page",y.s),y.s==="old"&&l?.set("micro.old",y.x.slice(0,200)),p()}}))),x("label.tb-in",{},"Search all pages, as a laboratory would",x("input",{type:"text",value:o,spellcheck:!1,ariaLabel:"Search the pages",onInput:y=>{o=y.target.value;let m=o&&s.p.some(w=>w.s!=="free"&&!s.locked&&w.x.toLowerCase().includes(o.toLowerCase()));l?.set("micro.search",o),l?.set("micro.found",m?`${s.name} ${o}`:""),p()}})),o?x("p",{role:"status",class:g.size?"tb-why":"tb-why ok"},g.size?`Found on ${g.size} ${g.size===1?"page":"pages"}: ${[...g].slice(0,12).join(", ")}`:"Nobody can read this here any more."):null,h?x("div.tb-page",{},x("b",{},`Page ${r}: ${h.s==="live"?h.f:h.s==="old"?`no file points here any more. It was a part of ${h.f}`:"empty"}`),x("pre",{},h.s==="free"?"(nothing)":s.locked?"(encrypted: only noise without the key)":h.x.replace(/[^\x20-\x7e\n]/g,"·")||"(empty file)")):x("p.tb-lead",{},"Choose a square to read its page."))});e.append(x("div.tbx",{},i,a));let c=n.map(g=>g.on(()=>p()));return p(),{close:()=>c.forEach(g=>g())}}},lo={title:"Gauge",w:760,h:520,min:[330,320],desc:"monitoring of the client load errors",create(e,t){let n=t.machine.vfs.range,s=x("div.tb-body"),r=()=>{let o=s.scrollTop;oe(W(s),x("p.tb-lead",{},"The monitoring that the client has opened for you. Look at it before, during and after every scan."),...n.T.map(i=>{let a=i.hist.at(-1),l=i.dead||(a?.err??0)>0,p=!l&&i.load>i.soft,c=i.hist.slice(-36),g=Math.max(60,...c.map(h=>h.rate)),u={};for(let h of n.log)h.host===i.host&&(u[h.s]=(u[h.s]??0)+1);return x("section.tb-t",{"data-t":i.host,class:l?"bad":p?"slow":"good"},x("header",{},x("b",{},i.host),x("span.tb-st",{},i.dead?"DOWN":l?"ERRORS":p?"SLOW":"HEALTHY")),x("p",{},i.name??""),x("div.tb-nums",{},[["Requests per second",i.load||0],["Answer time",i.dead?"none":`${a&&i.load?a.ms:38} ms`],["Errors",`${i.dead?100:i.load?a?.err??0:0} %`]].map(([h,y])=>x("div",{},x("small",{},h),x("b",{},String(y))))),x("div.tb-chart",{ariaLabel:"Requests per second over time"},c.map(h=>x("i",{class:h.err?"bad":h.rate>i.soft?"slow":"",style:{height:Math.max(3,h.rate/g*100)+"%"},title:`${N("%T",h.t)}: ${h.rate}/s, ${h.ms} ms, ${h.err} % errors`}))),i.dead?x("div.tb-foot",{},sr("Ask the client to start it again",()=>{n.revive(i,!0),X("open")},"pri")):null,x("small",{},Object.keys(u).length?`Seen from: ${Object.entries(u).map(([h,y])=>`${h} (${y})`).join(", ")}`:"No requests yet"))})),s.scrollTop=o};return e.append(x("div.tbx",{},s)),rr(t,o=>n.on(o),r)}},nr=[["now","Act today"],["week","This week"],["read","Worth reading"],["skip","Not for me"]],po={title:"Lookout",w:900,h:620,min:[340,360],desc:"news advisories feeds newsletters",create(e,t){let n=t.machine.tb,s=n.feeds,r=n.o.feeds,o="items",i=null,a=x("div.apptabs"),l=x("div.tb-body"),p=(...g)=>$e(l,g),c=()=>mt(l,()=>{if(oe(W(a),...[["items","Articles"],["src","Sources"]].map(([h,y])=>x("button",{type:"button","data-k":h,class:h===o?"on":"",onClick:()=>{o=h,i=null,c()}},y))),W(l),o==="src"){p(x("p.tb-lead",{},r.intro??"What do you want to hear about, and what not?"),...r.sources.map(h=>x("section.tb-src",{"data-s":h.id,class:s.src.has(h.id)?"on":""},x("div",{},x("b",{},h.name),x("small",{},`${h.kind}, ${h.rate}`),x("p",{},ze(h.about))),x("button.sw",{type:"button",class:s.src.has(h.id)?"on":"",ariaPressed:String(s.src.has(h.id)),ariaLabel:`Follow ${h.name}`,onClick:()=>{X("tick"),n.source(h.id,!s.src.has(h.id)),c()}},x("i")))));return}let g=n.items(),u=g.find(h=>h.id===i);if(u){let h=r.sources.find(m=>m.id===u.src),y=s.pick[u.id];p(sr("Back to the list",()=>{i=null,c()},"ghost"),x("article.tb-art",{},x("small",{},`${h.name}, ${u.at}`),x("h2",{},u.title),Yt(u.body)),x("p",{},"What do you do with it?"),x("div.tb-chips",{},nr.map(([m,w])=>x("button",{type:"button","data-v":m,class:y===m?"on":"",onClick:()=>{n.triage(u.id,m),X(u.want===m||!u.want?"good":"tick"),c()}},w))),y?x("p",{class:u.want&&y!==u.want?"tb-why":"tb-why ok",role:"status"},ze(u.want&&y!==u.want?u.no??"Look at your own tools once more.":u.why??"Good.")):null);return}g.length||p(x("p.tb-lead",{},"You follow nobody yet. Open the tab Sources.")),p(...g.map(h=>x("button.tb-row",{type:"button","data-i":h.id,class:s.seen.has(h.id)?"seen":"",onClick:()=>{i=h.id,n.seen(h.id),c(),l.scrollTop=0}},x("b",{},h.title),x("small",{},`${r.sources.find(y=>y.id===h.src).name}, ${h.at}`),s.pick[h.id]?x("em",{class:h.want&&s.pick[h.id]!==h.want?"no":""},nr.find(([y])=>y===s.pick[h.id])[1]):null)))});return e.append(x("div.tbx",{},a,l)),c(),{}}},co={title:"Track Map",w:900,h:640,min:[340,360],desc:"learning plan specialist tracks",create(e,t){let n=t.machine.tb,s=n.path,r=x("div.tb-body"),o=null,i=()=>mt(r,()=>{let a=n.tracks.find(l=>l.id===s.track);oe(W(r),x("p.tb-lead",{},"Foundations is the trunk. The tracks are the branches. Choose one, see what carries it, and make a plan for one month."),...["Attack","Defend","Build","Deep","Practise"].map(l=>x("div.tb-g",{},x("h3",{},{Attack:"Attack, with permission",Defend:"Find and answer attacks",Build:"Attack and harden platforms",Deep:"Look inside programs and devices",Practise:"Practise with real tools and cases"}[l]),x("div.tb-chips",{},n.tracks.filter(p=>p.group===l).map(p=>x("button",{type:"button","data-t":p.id,class:p.id===s.track?"on":"",onClick:()=>{n.setPath({track:p.id}),t.state?.set("path.look",p.id),X("tick"),i()}},p.name))))),a?x("section.tb-t.good",{},x("header",{},x("b",{},a.name)),x("p",{},a.what),x("small",{},"These modules of Foundations carry it:"),x("ul.tb-needs",{},a.needs.map(l=>x("li",{},`${String(l).padStart(2,"0")} ${er[l]}`)))):null,x("h3",{},"My first month"),x("label.tb-in",{},"Hours in a week",x("input",{type:"number",min:0,max:60,value:s.hours||"",ariaLabel:"Hours a week",onChange:l=>{n.setPath({hours:+l.target.value}),i()}})),x("label.tb-in",{},"I look back every",x("select",{ariaLabel:"Day to look back",onChange:l=>{n.setPath({day:l.target.value}),i()}},["","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(l=>x("option",{value:l,selected:l===s.day},l||"choose a day")))),x("div.tb-steps",{},tr.map(([l,p])=>{let c=s.steps.some(g=>g.t===l);return x("label",{},x("input",{type:"checkbox",checked:c,ariaLabel:l,onChange:()=>{n.setPath({steps:c?s.steps.filter(g=>g.t!==l):[...s.steps,{t:l,k:p}]}),i()}}),l)})),x("div.tb-foot",{},x("button.btn.pri",{type:"button",onClick:()=>{o=n.savePath(),X(o.length?"bad":"good"),i()}},"Save my plan")),o?x("div",{class:o.length?"tb-why":"tb-why ok",role:"status"},o.length?o.map(l=>x("p",{},l)):"Saved as ~/learning-plan.md. See you on "+s.day+"."):null)});return e.append(x("div.tbx",{},r)),i(),{}}},fo={casedesk:ro,labplan:io,flash:ao,gauge:lo,profiles:Qs,lookout:po,trackmap:co};var or=`
.tbx{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;background:var(--bg);color:var(--ink);font-size:14px;line-height:1.5}.tb-body{flex:1;overflow:auto;padding:16px 18px 24px;display:flex;flex-direction:column;gap:12px;scrollbar-width:thin;min-width:0}.tb-body>*{flex:none}.tbx h2{font-size:18px;margin:0}.tbx h3{font-size:14.5px;margin:6px 0 0}.tb-lead{color:var(--mut);max-width:64em}.tb-lead p{margin:0 0 6px}.tbx code{background:var(--bg3);padding:1px 5px;border-radius:4px;font-size:12.5px;overflow-wrap:anywhere}.tbx small{color:var(--mut);font-size:12.5px}
.tb-card,.tb-src,.tb-vm,.tb-t{border:1px solid var(--line);border-radius:11px;padding:12px 14px;display:grid;gap:9px;background:var(--bg2)}.tb-card p,.tb-src p,.tb-vm p,.tb-t p{margin:0}.tb-card.bad{border-color:var(--bad)}.tb-card.good{border-color:var(--good)}.tb-chips{display:flex;gap:7px;flex-wrap:wrap}.tb-chips button{padding:6px 13px;min-height:34px;border:1px solid var(--line);border-radius:18px;background:var(--bg);color:var(--ink)}.tb-chips button:hover{border-color:var(--acc)}.tb-chips button.on{background:var(--acc);border-color:var(--acc);color:var(--acc-ink);font-weight:600}
.tb-why{margin:0;padding:8px 12px;border-radius:8px;border-left:3px solid var(--bad);background:color-mix(in srgb,var(--bad) 9%,var(--bg));font-size:13.5px}.tb-why.ok{border-color:var(--good);background:color-mix(in srgb,var(--good) 9%,var(--bg))}.tb-why p{margin:0}.tb-foot{display:flex;gap:9px 12px;align-items:center;flex-wrap:wrap}
.tb-meter{display:grid;grid-template-columns:72px minmax(60px,1fr) auto;gap:10px;align-items:center;font-size:13.5px}.tb-bar{height:12px;border-radius:7px;background:var(--bg3);overflow:hidden}.tb-bar i{display:block;height:100%;background:var(--good);transition:width .25s}.tb-bar.over i{background:var(--bad)}.tb-in{display:grid;gap:4px;font-size:13px;color:var(--mut);max-width:420px}.tb-in input,.tb-in select{height:36px;padding:0 10px;border:1px solid var(--line);border-radius:7px;background:var(--bg);color:var(--ink);min-width:0;width:100%;font-size:14px}
.tb-vms{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:11px}.tb-vm{align-content:start}.tb-vm.on{border-color:var(--acc)}.tb-vm:not(.on){opacity:.82}.tb-vt{display:flex;gap:9px;align-items:center;min-height:32px;flex-wrap:wrap}.tb-vt input,.tb-steps input{width:18px;height:18px;accent-color:var(--acc);flex:none}.tb-vm p{font-size:13px;color:var(--mut)}.tb-rules{list-style:none;padding:0;margin:0;display:grid;gap:6px}.tb-rules li{display:flex;gap:8px;align-items:flex-start}.tb-rules svg{flex:none;margin-top:3px}.tb-rules .ok svg{color:var(--good)}.tb-rules .no svg{color:var(--bad)}
.tb-leg{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:13px}.tb-leg span::before{content:'';display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px;background:var(--bg3)}.tb-leg .live::before{background:#2f9e6b}.tb-leg .old::before{background:#d08a24}.tb-leg .free::before{border:1px solid var(--line)}.tb-grid{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:3px;max-width:760px}.tb-grid button{aspect-ratio:1;border-radius:4px;min-width:0;border:1px solid var(--line);background:var(--bg3);padding:0}.tb-grid .live{background:#2f9e6b;border-color:#2f9e6b}.tb-grid .old{background:#d08a24;border-color:#d08a24}.tb-grid .sel{outline:2px solid var(--ink);outline-offset:1px}.tb-grid .hit{box-shadow:inset 0 0 0 3px #fff}.tb-page{border:1px solid var(--line);border-radius:9px;padding:10px 12px;display:grid;gap:6px;background:var(--bg2);min-width:0}.tb-page b{overflow-wrap:anywhere}.tb-page pre{margin:0;font:400 12.5px/1.5 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere;max-height:190px;overflow:auto}
.tb-t header{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.tb-t{border-left-width:5px}.tb-t.good{border-left-color:var(--good)}.tb-t.slow{border-left-color:var(--warn)}.tb-t.bad{border-left-color:var(--bad)}.tb-st{font-weight:700;font-size:12.5px;letter-spacing:.04em}.good .tb-st{color:var(--good)}.slow .tb-st{color:var(--warn)}.bad .tb-st{color:var(--bad)}.tb-nums{display:flex;gap:8px 26px;flex-wrap:wrap}.tb-nums div{display:grid}.tb-nums b{font-size:20px;font-variant-numeric:tabular-nums}.tb-chart{height:74px;display:flex;align-items:flex-end;gap:3px;border-bottom:1px solid var(--line)}.tb-chart i{flex:1;max-width:16px;background:var(--good);border-radius:2px 2px 0 0}.tb-chart .slow{background:var(--warn)}.tb-chart .bad{background:var(--bad)}
.tb-src{grid-template-columns:minmax(0,1fr) auto;align-items:center}.tb-src>div{display:grid;gap:3px}.tb-src.on{border-color:var(--good)}.tb-src p{color:var(--mut);font-size:13.5px}.tb-needs{margin:0;padding-left:18px;list-style:disc;font-size:13px;columns:2;column-gap:22px}.tb-src .tb-needs{columns:1}.tb-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 10px;text-align:left;padding:10px 12px;border:1px solid var(--line);border-radius:9px;background:var(--bg2);color:var(--ink);min-height:44px}.tb-row:hover{border-color:var(--acc)}.tb-row.seen b{font-weight:500}.tb-row small{grid-column:1}.tb-row em{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-size:12.5px;padding:2px 9px;border-radius:12px;background:color-mix(in srgb,var(--good) 18%,var(--bg))}.tb-row em.no{background:color-mix(in srgb,var(--bad) 18%,var(--bg))}.tb-art{display:grid;gap:8px;max-width:66em}.tb-art p{margin:0}.tb-body>.btn.ghost{justify-self:start;align-self:flex-start}.tb-body>.btn{align-self:flex-start}
.tb-g{display:grid;gap:6px}.tb-steps{display:grid;gap:7px}.tb-steps label{display:flex;gap:9px;align-items:center;min-height:32px}
.tb-prof{flex-direction:row}.tb-pl{width:190px;flex:none;border-right:1px solid var(--line);background:var(--bg2);padding:10px 8px;display:flex;flex-direction:column;gap:4px;overflow:auto}.tb-pl>button:not(.btn){display:grid;text-align:left;padding:8px 10px;border-radius:8px;color:var(--ink);min-height:40px;overflow-wrap:anywhere}.tb-pl>button.on{background:var(--sel)}.tb-pl .btn{margin-top:8px}.tb-pm{flex:1;min-width:0;display:flex;flex-direction:column}.tb-opt{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}.tb-ca{list-style:none;margin:0;padding:0;display:grid;gap:7px}.tb-ca li{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:8px 12px;border:1px solid var(--line);border-radius:8px;flex-wrap:wrap}.tb-ca span{display:grid}
@container app (max-width:660px){.tb-body{padding:12px 12px 20px}.tb-prof{flex-direction:column}.tb-pl{width:auto;flex-direction:row;border-right:0;border-bottom:1px solid var(--line);padding:8px;align-items:center}.tb-pl>button{flex:none}.tb-pl .btn{margin:0}.tb-grid{grid-template-columns:repeat(12,minmax(0,1fr))}.tb-needs{columns:1}.tb-meter{grid-template-columns:62px minmax(40px,1fr);}.tb-meter b{grid-column:1/-1}.tb-pm .apptabs{overflow-x:auto}}`;var Mi=or+jn,uo=e=>async t=>{let n=t.args.at(-1),s=n&&t.vfs.tryGet(t.abs(n));if(s?.t==="d")return t.err(`gpg: ${n}: read error: Is a directory
`),2;if(ls(s)&&t.args.some(r=>/^(-d|--decrypt)$/.test(r))){let r=Re(t.vfs,t.who.home,_(s));return r.e?(t.err(`gpg: decryption failed: No secret key
`),2):(t.err(`gpg: encrypted with cv25519 key, ID ${r.k.fpr.slice(-16)}, created ${new Date(r.k.t*1e3).toISOString().slice(0,10)}
      "${r.k.uids[0]}"
`),t.out(r.t),0)}try{return await e(t)}catch(r){if(!/for writing/.test(r?.message??""))throw r;let o=/"([^"]+)" for writing, ([^\n]*)/.exec(r.message);return t.err(`gpg: can't create '${o?.[1]??""}': ${o?.[2]??"Permission denied"}
gpg: dearmoring failed: ${o?.[2]??"Permission denied"}
`),2}},Jt={tmux:Ln,script:$n,scriptreplay:vn,history:Sn,ts:Et,pipx:jt,pip:Xe,pip3:Xe,go:Ft,minisign:Vn,exiftool:Qn,pass:ps,oathtool:fs,gitleaks:hs,"7z":bs,clamscan:ys,sigtool:xs,restic:Es,wg:Ds,"wg-quick":Ls,tidescan:Fs,keel:Gs,...zs,logmoor:Et,shred:Vs,fstrim:Bs,blkdiscard:qs};for(let e of["shred","fstrim","blkdiscard","script","scriptreplay","clamscan","sigtool","oathtool","pip","pip3","ts"]){let t=Jt[e];Jt[e]=n=>{let s=Qt[e==="pip3"?"pip":e];return n.args.at(-1)!=="--help"||!s?t(n):(n.out(`Usage: ${s.syn}
${s.sum[0].toUpperCase()+s.sum.slice(1)}.

`+(s.opts??[]).map(([r,o])=>(r.length>21?`  ${r}
${" ".repeat(26)}`:`  ${r}`.padEnd(26))+o+`
`).join("")),n.sh.note("help",e),0)}}var ir=e=>t=>{let n=t.vfs.aptKey;if(!n)return e(t);let s=r=>o=>r(String(o).replace(/NO_PUBKEY \w+/g,"NO_PUBKEY "+n));return e({...t,out:s(t.out),err:s(t.err)})},ho={apt:ir,"apt-get":ir,curl:js,ip:Ns,lsblk:Ks,cryptsetup:Xs,gpg:uo},Ii=Object.defineProperties({...Jt},Object.fromEntries(Object.entries(ho).map(([e,t])=>[e,{enumerable:!0,configurable:!0,get:()=>ee[e]?t(ee[e]):()=>127}]))),mo=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},Di={...Nn,...Un,...es,...ms,...$s,...Cs,..._s,...Ys,...Zs,deck:(e,t)=>!!e.tb?.sorted[t.trim()]?.ok,exitLike:(e,t,n)=>{let[s,r]=mo(t);return n.lines.some(o=>(s==="bad"?o.code!==0:o.code===+s)&&r.test(o.s))},sameset:(e,t)=>{let[n,s]=t.split(/,\s*/).map(o=>e.vfs.tryGet(o)?.data);if(n==null||s==null)return!1;let r=o=>o.split(`
`).filter(Boolean).sort().join(`
`);return r(n)===r(s)},hassum:(e,t)=>{let[n,s]=t.split(/,\s*/).map(r=>e.vfs.tryGet(r));return n?.t==="f"&&s?.t==="f"&&String(n.data).toLowerCase().includes(D(I(_(s))))},sametime:(e,t)=>{let[n,s]=t.split(/,\s*/).map(r=>e.vfs.tryGet(r));return!!n&&!!s&&Math.abs(n.m-s.m)<1500},sums:(e,t)=>{let[n,s]=t.split(/,\s*/),r=e.vfs.tryGet(n),o=e.vfs.tryGet(s);if(r?.t!=="f"||o?.t!=="d")return!1;let i=[...o.c].filter(([a,l])=>l.t==="f"&&!/^SHA256SUMS|^INDEX/.test(a));return i.length>0&&i.every(([a,l])=>String(r.data).split(`
`).some(p=>p.startsWith(D(I(_(l))))&&p.endsWith(a)))},hasshort:(e,t)=>{let[n,s,r]=t.split(/,\s*/),o=e.vfs.tryGet(n),i=e.vfs.tryGet(s);return o?.t==="f"&&i?.t==="f"&&String(o.data).toLowerCase().includes(D(I(_(i))).slice(0,+r))},hostLike:(e,t)=>{let[n,s]=t.split(/,\s*/),r=t.slice(t.indexOf(", /",n.length+s.length)+2),o=r.lastIndexOf("/");return new RegExp(r.slice(1,o),r.slice(o+1)).test(e.net.remote?.[n]?.vfs.tryGet(s)?.data??"\0")},hostlink:(e,t)=>{let[n,s]=t.split(/,\s*/);return e.net.remote?.[n]?.vfs.tryGet(s,{follow:!1})?.t==="l"&&!!e.net.remote[n].vfs.tryGet(s)},hosttool:(e,t)=>{let[n,s,r]=t.split(/,\s*/),o=e.net.remote?.[n]?.vfs;return!!o&&(de(o,"/home/learner").some(i=>i.n===s&&(!r||i.v===r))||Ye(o.tryGet("/home/learner/go/bin/"+s))?.v.replace("v","")===r||o.sys?.pkgs?.[s]?.st==="ii")},onceon:(e,t)=>{let[n,s,r]=t.split(/,\s*/);return(e.net.remote?.[n]?.vfs.tryGet(s)?.data??"").split(`
`).filter(o=>o.includes(r)).length===1},laterLike:(e,t,n)=>{let[s,r]=t.split(" >> ").map(i=>new RegExp(i.trim().slice(1,-1))),o=n.lines.findLastIndex(i=>s.test(i.s));return o>=0&&n.lines.findLastIndex(i=>i.code===0&&r.test(i.s))>o},feedok:e=>{let t=e.tb,n=t?.o.feeds;if(!n)return!1;let s=new Set(n.sources.filter(r=>r.good).map(r=>r.id));return n.items.filter(r=>s.has(r.src)&&r.want).every(r=>t.feeds.pick[r.id]===r.want)},ownkeys:(e,t)=>{let[n,s]=t.split(/,\s*/).map(r=>e.vmm?.find(r.trim())?.machine?.vfs.tryGet("/etc/ssh/ssh_host_ed25519_key.pub")?.data.split(" ")[1]);return!!n&&n!==s},vmfileLike:(e,t)=>{let[n,s]=t.split(/,\s*/),r=t.slice(t.indexOf(", /",n.length+s.length)+2),o=r.lastIndexOf("/");return new RegExp(r.slice(1,o),r.slice(o+1)).test(String(e.vmm?.find(n)?.machine?.vfs.tryGet(s)?.data??"\0"))},size2:(e,t)=>(e.vfs.tryGet(t.trim())?.data??"").length>60,wordsok:(e,t)=>{let[n,s,r,o]=t.split(/,\s*/),i=e.vfs.tryGet(n)?.data;if(i==null)return!1;let a=i.replace(/\n$/,"").split(`
`);return new Set(a).size===a.length&&a.every(l=>l===l.trim()&&l.length>=+s&&l.length<=+r)&&a.length===+o}};function Li(e,t){let n=t.toolbox??{},s=e.vfs;if(e.user??=t.user??"learner",e.home??="/home/learner",!s)return;let r=e.user,o=e.home,i=(u,h,y={})=>s.put(u,{data:h,owner:u.startsWith(o)?r:"root",mtime:e.now()-(y.age??1)*864e5,...y});for(let u of Nt)s.tryGet("/usr/bin")?.c.delete(u);for(let u of new Set(Object.values(e.net?.remote??{})))for(let h of Nt)u.vfs?.tryGet("/usr/bin")?.c.delete(h);s.put("/usr/bin/python",{type:"l",target:"python3"}),n.pathbin===!0&&(e.profilePath=!0),kn(e,t),s.histTimes=()=>e.histTimes;let a=new Map,l=u=>dn("toolbox/"+u,I),p=u=>{let h=s.tryGet(u);if(!h)throw new Error("toolbox.make: there is no "+u);return _(h)},c=u=>String(u).replace(/\{\{(\w+)\s+([^}]+)\}\}/g,(h,y,m)=>y==="sha256"?D(I(p(m.trim()))):y==="minikey"?Wt(a.get(m.trim())):y==="short"?D(I(p(m.trim()))).slice(0,8):h);for(let u of n.make??[]){let h={age:u.age??3,mode:u.mode?parseInt(u.mode,8):void 0,...u.owner?{owner:u.owner}:{}};if(u.pic)i(u.pic,M(Zn(u)),{...h,bin:!u.pdf||void 0});else if(u.eicar)i(u.eicar,Ie(),h);else if(u.minikey){let y=_t(l(u.minikey));a.set(u.minikey,y),u.pub&&i(u.pub,Je(y),h)}else if(u.minisig)i(u.minisig,Ut(a.get(u.key),p(u.file),u.comment??"signed"),h);else if(u.sevenz)i(u.sevenz,ot(Object.entries(u.files).map(([y,m])=>({n:y,b:R(m==="%EICAR%"?Ie():m),m:Math.floor((e.now()-864e5)/6e4)*6e4})),u.pass,u.hide,l(u.sevenz)(16)),{...h,bin:!0});else if(u.into){let y=s.tryGet(u.into);y?y.data+=c(u.line)+`
`:i(u.into,c(u.line)+`
`,h)}else if(u.path)i(u.path,c(u.text),h);else throw new Error("toolbox.make: unknown step "+JSON.stringify(u).slice(0,80))}if(n.mykey){let u=e.keysOf.get(n.mykey),h=e.hidden.get(n.mykey),y=ar(h);s.put(o+"/.gnupg",{type:"d",owner:r,mode:448});let m=s.tryGet(o+"/.gnupg/pubring.kbx"),w=m?JSON.parse(m.data.slice(4)):[];i(o+"/.gnupg/pubring.kbx","KBXf"+JSON.stringify([...w,{uids:[u.uid],t:u.t,alg:22,name:"ed25519",fpr:y,pub:D(u.pub),d:D(u.d),pw:null}]),{bin:!0,mode:384})}n.aptkey&&(s.aptKey=ar(e.hidden.get(n.aptkey)).slice(-16)),n.pass&&cs(e,n.pass);for(let u of n.installed??[]){let[h,y]=u.split(" "),m={name:r,...e.users[r]},w={args:["install",y],vfs:s,who:m,out(){},err(){},tty:!1,sh:{cmds:ee,vars:{PATH:o+"/.local/bin"},get:()=>"",now:e.now,note(){},host:e.host},abs:d=>d};(h==="pipx"?jt:Ft)(w)}if(n.range){s.range=new Fe(e,n.range),e.range=s.range;for(let u of n.range.targets??[])e.net?.dns&&(e.net.dns[u.host]=u.ip);n.range.whoami&&e.net?.dns&&(e.net.dns[n.range.whoami]=n.range.whoip??"192.0.2.80"),s.range.now=e.now}n.drives&&(s.drives=n.drives.map(u=>new ct(e,u)));for(let u of n.repos??[])Os(e,u);e.tb=new ht(e,n),n.browser&&(e.browser=new ut(e,n.browser));for(let[u,h]of Object.entries(n.system??{}))s.put("/usr/local/bin/"+u,{data:`ELF${u}@v${h}#${Object.entries(he).find(([,y])=>y.app===u)?.[0]??u}`,bin:!0,mode:493,mtime:e.now()-9*864e5});if(e.host==="kestrel"){i(o+"/welcome.txt",`This is kestrel, your computer at Saltmarsh Testing.
Your password for sudo is: shellschool
`),s.put("/etc/motd",{data:`
  kestrel, Saltmarsh Testing. Only for work that somebody has allowed in writing.

`});for(let u of["Documents/server-list.txt","Documents/onboarding.txt","Downloads/definitely-not-a-prank.url","notes.txt"]){let h=u.lastIndexOf("/");s.tryGet(`${o}/${u.slice(0,Math.max(0,h))}`)?.c?.delete(u.slice(h+1))}}for(let u of n.scripts??[]){let h=0,y=w=>e.note?.("script."+u.id,w),m=async()=>{let w=++h;if(s.tryGet(u.path)?.t!=="f")return y("gone");if(!(s.get(u.path).mode&64)&&!u.sh)return y("mode");for(let d of u.cases){let f;try{f=await e.sys.runAs(r,d.run,{path:o+"/.local/bin:/usr/local/bin:/usr/bin:/bin",cwd:u.cwd??o})}catch{f={code:99,out:"",err:""}}if(w!==h)return;if(d.code==="bad"?f.code===0:f.code!==(d.code??0)||d.out&&!new RegExp(d.out).test((f.out+f.err).replace(/\n$/,"")))return y(d.id)}y("ok")};s.on((w,d)=>{(d===u.path||u.also?.includes(d))&&m()}),e.scriptTests=(e.scriptTests??[]).concat(m)}for(let[u,h]of Object.entries(n.leases??{})){let y=e.vmm?.find(u,!1);y&&(e.vmm.leases["hostonly|"+y.nics[0].mac]=h)}for(let[u,h]of Object.entries(n.webfile??{})){let y=e.vmm?.find(u,!1);y&&Object.defineProperty(y,"web",{configurable:!0,get:()=>y.machine?.vfs.tryGet(h)?.data,set(){}})}let g=e.started;e.started=u=>{g?.(u),e.desk=u.desk,e.tb.st=u.state,e.note??=(h,...y)=>u.state.note(h,...y),s.on(()=>{}),s.range&&s.range.on(()=>u.state.poke());for(let h of s.drives??[])h.on(()=>u.state.poke())}}var ar=e=>wn(gn(on(e)))[0].fpr;export{fo as apps,Di as atoms,Ii as commands,Mi as css,dr as man,Li as setup};
