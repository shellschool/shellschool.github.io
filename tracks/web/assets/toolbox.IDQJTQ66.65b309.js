import"/tracks/web/assets/chunk.NFVBXBDR.65b309.js";import{a as ln,e as dn,g as pn,h as cn}from"/tracks/web/assets/chunk.6B2STUWP.65b309.js";import"/tracks/web/assets/chunk.MAYUDATE.65b309.js";import{A as Ie,B as Me,a as rn,v as on,w as an,y as ft,z as ut}from"/tracks/web/assets/chunk.YGHAMBC6.65b309.js";import{c as ne}from"/tracks/web/assets/chunk.KOSTVVYS.65b309.js";import{d as tn,h as nn}from"/tracks/web/assets/chunk.E4KXU7GI.65b309.js";import{a as Bt,b as Ht,c as Kt}from"/tracks/web/assets/chunk.MHEEIWTI.65b309.js";import"/tracks/web/assets/chunk.XOXQS5Y3.65b309.js";import{a as pt,b as Xt,c as A,h as ct,k as Zt,n as Qt,o as en}from"/tracks/web/assets/chunk.FJM3RELI.65b309.js";import{a as it,b as P,c as at,d as qt,f as O,g as ie,h as z,i as Vt,j as lt,k as j,l as M,n as D,o as U,s as Yt,t as dt,z as Jt}from"/tracks/web/assets/chunk.ZVEQFRP2.65b309.js";import{c as zt}from"/tracks/web/assets/chunk.NHLR3G3D.65b309.js";import{l as sn}from"/tracks/web/assets/chunk.K3IW7EP3.65b309.js";import{c as B}from"/tracks/web/assets/chunk.Y46N7V44.65b309.js";import{a as $,c as me,d as G}from"/tracks/web/assets/chunk.M2FWXG5W.65b309.js";import{c as X}from"/tracks/web/assets/chunk.6YC42JUH.65b309.js";import{b as C}from"/tracks/web/assets/chunk.K36XF645.65b309.js";import{c as Wt}from"/tracks/web/assets/chunk.TRQ67A2D.65b309.js";import{a as Js}from"/tracks/web/assets/chunk.YRWRVIO3.65b309.js";import"/tracks/web/assets/chunk.5SVKUBAK.65b309.js";import{f as Le,l as ot,m as J,n as H}from"/tracks/web/assets/chunk.3CPWNDZ4.65b309.js";import{f as F,g as Ne,h as ee,k as _t}from"/tracks/web/assets/chunk.TJW6447U.65b309.js";import"/tracks/web/assets/chunk.JYSITELL.65b309.js";var fn=e=>String(e),De=(e,t)=>C("%F %T%:z",e,t);function ht(e,t){let n=e.term,s=e.taps??=[];if(!s.length){let r=n.write.bind(n),o=e.run.bind(e);e.untap=()=>{n.write===a&&(n.write=r),delete e.run};let a=i=>{if(r(i),i)for(let l of[...s])l(i)};if(n.write=a,n.ask){let i=n.ask.bind(n);n.ask=async(l,c)=>{for(let m of[...s])m(l);let p=await i(l,c);for(let m of[...s])m((c?.secret?"":p??"")+`
`);return p}}e.run=i=>{let l=e.prompt();for(let c of[...s])c(l.raw??`${l.pre}${l.user}@${l.host}:${l.dir}${l.sym} ${i}
`);return o(i)}}return s.push(t),()=>{let r=s.indexOf(t);r>=0&&s.splice(r,1)}}async function un(e){if(e.args[0]==="--version"||e.args[0]==="-V")return e.out(`script from util-linux 2.39.3
`),0;let[t,n]=H(e,"afqec:T:t:B:I:O:",{append:"a",flush:"f",quiet:"q",command:"c","command:":"c",return:"e","log-timing:":"T","log-out:":"O","log-io:":"B","timing:":"T"}),s=n[0]??t.O??"typescript",r=e.vfs,o=e.abs(s),a=e.sh.vars.TZ;if(n.length>1)throw new J(`script: unexpected number of arguments
Try 'script --help' for more information.`);if(r.tryGet(o)?.t==="d")return e.err(`script: cannot open ${s}: Is a directory
`),1;let i=h=>r.write(o,h,e.who,{append:!0});t.a||r.write(o,"",e.who);let l=t.T?e.abs(t.T):null;l&&r.write(l,"",e.who);let c=e.sh.now(),p=h=>{if(!l)return;let w=e.sh.now();r.write(l,`${((w-c)/1e3).toFixed(6)} ${new TextEncoder().encode(h).length}
`,e.who,{append:!0}),c=w};t.q||e.out(`Script started, output log file is '${s}'${t.T?`, timing file is '${t.T}'`:""}.
`);let m=e.sh.now();if(e.sh.note("script",o),t.c){i(`Script started on ${De(m,a)} [COMMAND="${t.c}" TERM="xterm-256color" TTY="/dev/pts/1" COLUMNS="${e.term?.cols??80}" LINES="${e.term?.rows??24}"]
`);let h=f=>{i(fn(f)),p(f)},{parse:w}=await import("/tracks/web/assets/shell.R4ZWQ357.65b309.js"),d=0;return d=await e.sh.exec(w(t.c),{...e.io,out:f=>{e.out(f),h(f)},err:f=>{e.err(f),h(f)},sub:!0}),i(`
Script done on ${De(e.sh.now(),a)} [COMMAND_EXIT_CODE="${d}"]
`),t.q||e.out(`Script done.
`),t.e?d:0}i(`Script started on ${De(m,a)} [TERM="xterm-256color" TTY="/dev/pts/1" COLUMNS="${e.term?.cols??80}" LINES="${e.term?.rows??24}"]
`);let g=e.sh,u=ht(g,h=>{try{i(fn(h).replace(/\x1b\[[\d;]*m/g,"")),p(h)}catch{u()}}),y=g.vfs;return g.pushFrame("script",()=>{}),g.recording=o,g.frames.at(-1).undo=[()=>{u(),g.recording=null;try{r.write(o,`
Script done on ${De(g.now(),a)} [COMMAND_EXIT_CODE="${g.code}"]
`,e.who,{append:!0})}catch{}t.q||g.term.write(`Script done.
`),g.note("script-done",o)}],0}async function hn(e){let[t,n]=H(e,"t:T:B:I:O:d:m:",{"timing:":"t","log-timing:":"T","log-out:":"O","divisor:":"d","maxdelay:":"m"}),s=t.T??t.t??n.shift(),r=t.O??n.shift()??"typescript",o=+(t.d??n.shift()??1)||1;if(!s)throw new J(`scriptreplay: timing file not specified
Try 'scriptreplay --help' for more information.`);let a=e.input([s]),i=e.input([r]);if(a.bad||i.bad)return 1;let l=i[0].text.replace(/^Script started.*\n/,""),c=new TextEncoder().encode(l),p=0;for(let m of a[0].text.split(`
`)){let g=/^([\d.]+) (\d+)$/.exec(m.trim());if(!g){if(m.trim())return e.err(`scriptreplay: failed to read timing file ${s}
`),1;continue}let u=Math.min(1500,Math.min(+g[1],+(t.m??9))*1e3/o);u>10&&e.tty&&await e.wait(u),e.out(new TextDecoder().decode(c.slice(p,p+ +g[2]))),p+=+g[2]}return e.out(`
`),e.sh.note("replayed",e.abs(r)),0}function mn(e,t){let n=e.history??=[...t.history??[]],s=n.map((o,a)=>e.now()-(n.length-a)*(t.toolbox?.histStep??97e3)-6e5),r=Array.prototype.push;e.histTimes=s,n.push=function(...o){for(let a of o){let i=e.sh?.vars?.HISTCONTROL??"";if(/ignorespace|ignoreboth/.test(i)&&/^\s/.test(a)){e.note?.("hist-skipped");continue}let l=e.sh?.vars?.HISTIGNORE;l&&String(l).split(":").some(c=>c&&new RegExp("^"+c.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(a))||(s.push(e.now()),r.call(this,a))}return this.length}}function gn(e){let t=e.sh.history,n=e.vfs.histTimes?.()??[],s=e.sh.vars.HISTTIMEFORMAT,r=[...e.args],o=e.who.home+"/.bash_history",a=c=>n[c]??e.sh.now(),i=c=>t.slice(c).map((p,m)=>(s!==void 0?`#${Math.floor(a(c+m)/1e3)}
`:"")+p+`
`).join("");if(r[0]==="-c")return t.length=0,n.length=0,0;if(r[0]==="-d"){let c=+r[1];return c>0&&c<=t.length?(t.splice(c-1,1),n.splice(c-1,1),0):(e.err(`bash: history: ${r[1]??""}: history position out of range
`),1)}if(r[0]==="-a"||r[0]==="-w"){let c=r[1]?e.abs(r[1]):o,p=r[0]==="-a"?e.sh.histSaved??0:0;return e.vfs.write(c,i(p),e.who,{append:r[0]==="-a"}),e.sh.histSaved=t.length,e.sh.note("history-saved",c),0}if(r[0]==="-r"||r[0]==="-n")return 0;if(r[0]&&!/^\d+$/.test(r[0]))return e.err(r[0][0]==="-"?`bash: history: ${r[0]}: invalid option
history: usage: history [-c] [-d offset] [n] or history -anrw [filename] or history -ps arg [arg...]
`:`bash: history: ${r[0]}: numeric argument required
`),r[0][0]==="-"?2:1;let l=r[0]?+r[0]:t.length;return e.out(t.map((c,p)=>`${String(p+1).padStart(5)}  ${s?C(s,a(p),e.sh.vars.TZ):""}${c}
`).slice(Math.max(0,t.length-l)).join("")),s&&e.sh.note("history-times"),0}function mt(e){let t=e.args.find(s=>s[0]!=="-")??"%b %d %H:%M:%S";if(e.stdin==null)return 0;let n=e.sh.now();return e.out(e.stdin.replace(/\n$/,"").split(`
`).map(s=>`${C(t,n,e.sh.vars.TZ)} ${s}
`).join("")),0}var Q=new WeakMap;var bt=null,Zs=()=>typeof window<"u"&&!!document.body,Qs=async()=>bt??=await import("/tracks/web/assets/terminal.PL2LTCUE.65b309.js"),wn=e=>String(e).replace(/\x1b\[[\d;]*[A-Za-z]/g,""),I=e=>e.pane?[e.pane]:e.kids.flatMap(I),er=(e,t)=>{let n=e.reduce((o,a)=>o+a.w,0),s=0,r=0;return e.map(o=>{r+=o.w;let a=Math.min(t,Math.ceil(r/n*t-1e-9)),i=Math.max(1,a-s);return s=a,i})};function we(e,t=0,n=0,s=80,r=24,o=[]){if(e.r={x:t,y:n,w:s,h:r},e.pane)return o.push({pane:e.pane,x:t,y:n,w:s,h:r}),o;let a=(e.dir==="h"?s:r)-(e.kids.length-1),i=0;return er(e.kids,a).forEach((l,c)=>{e.dir==="h"?we(e.kids[c],t+i,n,l,r,o):we(e.kids[c],t,n+i,s,l,o),i+=l+1}),o}var vn=e=>`${e.r.w}x${e.r.h},${e.r.x},${e.r.y}`+(e.pane?","+e.pane.id:(e.dir==="h"?"{":"[")+e.kids.map(vn).join(",")+(e.dir==="h"?"}":"]")),tr=e=>{let t=0;for(let n of e)t=(t>>1)+((t&1)<<15),t=t+n.charCodeAt(0)&65535;return t.toString(16).padStart(4,"0")},kn=(e,t=80,n=24)=>{we(e.tree,0,0,t,n);let s=vn(e.tree);return`${tr(s)},${s}`},le=(e,t)=>{if(e.pane)return null;for(let n of e.kids){if(n.pane===t)return[e,n];let s=le(n,t);if(s)return s}return null};function nr(e,t,n,s,r){let o=le(e.tree,t),a={pane:n,w:1};if(o&&o[0].dir===s){let[p,m]=o;m.w/=2,a.w=m.w,p.kids.splice(p.kids.indexOf(m)+(r?0:1),0,a);return}let i=o?.[1]??e.tree,l={pane:t,w:1},c=i.w??1;delete i.pane,Object.assign(i,{dir:s,w:c,kids:r?[a,l]:[l,a]})}function xn(e,t){let n=le(e.tree,t);if(!n)return!1;let[s,r]=n,o=s.kids.indexOf(r);if(s.kids.splice(o,1),(s.kids[o-1]??s.kids[0]).w+=r.w,s.kids.length===1){let a=s.kids[0],i=s.w;delete s.kids,delete s.dir,delete s.pane,Object.assign(s,a,{w:i})}return!0}var bn={"even-horizontal":"h","even-vertical":"v"};function sr(e,t){let n=I(e.tree);if(n.length<2)return!0;let s=(r,o=1)=>({pane:r,w:o});if(bn[t])e.tree={dir:bn[t],w:1,kids:n.map(r=>s(r))};else if(t==="main-vertical"||t==="main-horizontal"){let r=t==="main-vertical"?"h":"v";e.tree={dir:r,w:1,kids:[s(n[0],2),n.length===2?s(n[1]):{dir:r==="h"?"v":"h",w:1,kids:n.slice(1).map(o=>s(o))}]}}else if(t==="tiled"){let r=Math.ceil(Math.sqrt(n.length)),o=[];for(let a=0;a<n.length;a+=r)o.push(n.slice(a,a+r));e.tree={dir:"v",w:1,kids:o.map(a=>a.length===1?s(a[0]):{dir:"h",w:1,kids:a.map(i=>s(i))})},e.tree.kids.length===1&&(e.tree=e.tree.kids[0])}else return!1;return e.layout=t,!0}var gt=["even-horizontal","even-vertical","main-horizontal","main-vertical","tiled"],yn={prefix:"C-b",mouse:"off","history-limit":"2000","status-style":"bg=green,fg=black","status-left":"[#{session_name}] ","status-right":'"#{=21:pane_title}" %H:%M %d-%b-%y',"base-index":"0","mode-keys":"emacs","escape-time":"500","default-terminal":"screen","renumber-windows":"off","set-titles":"off",status:"on","pane-base-index":"0","synchronize-panes":"off","display-time":"750","automatic-rename":"on","allow-rename":"off","monitor-activity":"off"},yt=[["%","Split window horizontally","split-window -h"],['"',"Split window vertically","split-window"],["c","Create a new window","new-window"],["d","Detach the current client","detach-client"],["n","Select the next window","next-window"],["p","Select the previous window","previous-window"],["l","Select the previously current window","last-window"],["o","Select the next pane","select-pane -t :.+"],[";","Move to the previously active pane","last-pane"],["x","Kill the active pane",""],["&","Kill the current window",""],["z","Zoom the active pane","resize-pane -Z"],[",","Rename current window",""],["$","Rename current session",""],["w","Choose a window from a list",""],["s","Choose a session from a list",""],["[","Enter copy mode",""],["]","Paste the most recent paste buffer","paste-buffer"],["q","Display pane numbers",""],["Space","Select next layout","next-layout"],["!","Break pane to a new window","break-pane"],["{","Swap the active pane with the pane above","swap-pane -U"],["}","Swap the active pane with the pane below","swap-pane -D"],["t","Show a clock",""],["?","List key bindings",""],[":","Prompt for a command",""],["Up Down Left Right","Select the pane in that direction",""]],be=class{constructor(t,n){this.vfs=t,this.sessions=new Map,this.opt={...yn},this.binds={},this.nw=0,this.np=0,this.buffers=[],this.clients=new Set,this.now=n.now,this.said=[]}conf(t,n){let s=this.vfs.tryGet(n)?.data;if(s==null)return`${n}: No such file or directory`;let r=[];return s.split(`
`).forEach((o,a)=>{if(o=o.trim(),!o||o[0]==="#")return;let i=$t(o),l=this.config(i);l&&r.push(`${n}:${a+1}: ${l}`)}),r.join(`
`)}config(t){let[n,...s]=t;if(["set","set-option","setw","set-window-option"].includes(n)){let r=s.filter(o=>!/^-[gsqwaou]+$/.test(o));if(!r[0])return"command set-option: too few arguments (need at least 1)";if(!(r[0]in yn)&&r[0][0]!=="@"&&!/^(status|pane|window|message|prefix2|default|visual|focus|terminal|clock|update|word)/.test(r[0]))return`invalid option: ${r[0]}`;if(["mouse","status","renumber-windows","synchronize-panes"].includes(r[0])){let o=r[1]??(this.opt[r[0]]==="on"?"off":"on");if(!["on","off","yes","no","1","0"].includes(o))return`${r[0]==="status"?"unknown":"bad"} value: ${o}`;this.opt[r[0]]=/^(on|yes|1)$/.test(o)?"on":"off"}else{if(/^(history-limit|base-index|escape-time)$/.test(r[0])&&!/^\d+$/.test(r[1]??""))return`value is invalid: ${r[1]??""}`;if(r[0]==="prefix"&&!ge(r[1]))return`bad key: ${r[1]}`;this.opt[r[0]]=r.slice(1).join(" ")}return""}if(n==="bind"||n==="bind-key"){let r=s.filter(o=>!/^-[nr]$/.test(o));return r.length<1?"command bind-key: too few arguments (need at least 1)":(this.binds[r[0]]=r.slice(1),"")}return n==="unbind"||n==="unbind-key"?(this.binds[s.at(-1)]=null,""):["source","source-file","run","run-shell","display","display-message"].includes(n)?"":`unknown command: ${n}`}freshName(){let t=0;for(;this.sessions.has(String(t));)t++;return String(t)}addSession(t,n,s){let r={name:t,t:this.now(),windows:[],cur:null,last:null,id:this.ns=(this.ns??-1)+1,by:new Set};return this.sessions.set(t,r),this.addWindow(r,s?.name,n),r}addWindow(t,n,s,r){let o=+this.opt["base-index"]||0,a=r??o;for(;t.windows.some(c=>c.i===a);)a++;let i={i:a,id:this.nw++,name:n??null,s:t,panes:[],active:null,last:null,zoom:!1},l=this.addPane(i,s);return i.tree={pane:l,w:1},i.active=l,t.windows.push(i),t.windows.sort((c,p)=>c.i-p.i),t.last=t.cur,t.cur=i,i}addPane(t,n){let s={id:this.np++,w:t,text:"",cwd:n??null,title:this.host};return this.make(s),s}nameOf(t){if(t.name)return t.name;let n=t.active.term,s=n?.busy?n.sh.job?.cmd:null;return(s?s.replace(/^sudo\s+/,"").split(/\s+/)[0].split("/").pop():"bash")||"bash"}removePane(t){let n=t.w;if(t.dead=!0,t.stop?.(),!xn(n,t)){this.removeWindow(n);return}n.zoom=!1,n.active===t&&(n.active=n.last&&!n.last.dead?n.last:I(n.tree)[0]),n.last===t&&(n.last=null),this.draw()}removeWindow(t){let n=t.s;for(let s of I(t.tree))s.dead=!0,s.stop?.();if(n.windows=n.windows.filter(s=>s!==t),this.opt["renumber-windows"]==="on"&&n.windows.forEach((s,r)=>{s.i=r+(+this.opt["base-index"]||0)}),!n.windows.length){this.removeSession(n,"[exited]");return}n.cur===t&&(n.cur=n.last&&n.windows.includes(n.last)?n.last:n.windows[0]),this.draw()}removeSession(t,n="[exited]"){for(let s of t.windows)for(let r of I(s.tree))r.dead=!0,r.stop?.();this.sessions.delete(t.name);for(let s of[...this.clients])s.s===t&&s.leave(n)}draw(){for(let t of this.clients)t.draw()}note(t,n,s){t.note("tmux."+n,s??!0),t.note("tmux",n)}},ge=e=>{let t=/^(?:C-|\^)(.)$/i.exec(e??"");return t?t[1].toLowerCase():null},$t=e=>{let t=[],n="",s=null,r=!1;for(let o=0;o<e.length;o++){let a=e[o];if(s)a===s?s=null:n+=a;else if(a==='"'||a==="'")s=a,r=!0;else if(a==="\\"&&o+1<e.length)n+=e[++o],r=!0;else if(/\s/.test(a))(n||r)&&t.push(n),n="",r=!1;else{if(a==="#"&&!n&&!r&&/\s|^$/.test(e[o+1]??""))break;n+=a}}return(n||r)&&t.push(n),t},rr=async e=>{let t=e.vfs.tryGet(e.user.home+"/.bashrc");if(!(!t||!/\S/.test(t.data)))try{await e.exec(Le(t.data),{in:"",out(){},err(){},tty:!1})}catch{}};function Sn(e,t,n){n.vars.TMUX=`/tmp/tmux-1000/default,3120,${t.w.s.id}`,n.vars.TMUX_PANE="%"+t.id,n.exported.add("TMUX").add("TMUX_PANE"),n.vars.TERM=e.opt["default-terminal"]||"screen",n.tmux={S:e,p:t},t.sh=n,t.cwd&&e.vfs.tryGet(t.cwd)?.t==="d"&&(n.cwd=t.cwd,n.vars.PWD=t.cwd),ht(n,s=>{t.text=(t.text+wn(s)).slice(-6e4),t.pipe?.(wn(s))}),rr(n)}function or(e,t,n){let s=$("div.tmx-p",{"data-pane":t.id}),r={...bt.BASH,hello(){},start:(a,i)=>{let l=a.m,c=new ot({...l,user:l.user,cmds:X,missing:[...l.missing??[]],note:i});return c.term=a,c.history=l.history??=[],Object.assign(c.aliases,{ls:"ls --color=auto",grep:"grep --color=auto",ll:"ls -alF",la:"ls -A",l:"ls -CF"}),c}},o=new bt.Term(s,n,r);t.el=s,t.term=o,Sn(e,t,o.sh),o.showPrompt(),o.exitShell=(a,i)=>{let l=o.sh.popFrame();if(i&&o.commit(),l){l.users&&(o.sh.users=l.users),l.kind==="ssh"&&o.write(`Connection to ${l.label} closed.
`),i&&o.showPrompt();return}e.removePane(t)},t.stop=()=>{o.sh.job?.interrupt?.(),o.dead=!0,o.close?.()},o.ta.addEventListener("focus",()=>{t.w.active!==t&&!t.dead&&(t.w.last=t.w.active,t.w.active=t,e.draw())}),t.run=a=>{o.busy?(o.ta.value=a,o.enter()):(o.setLine(a),o.enter())}}function ir(e,t,n,s){let r=n,o=new ot({vfs:r.vfs,users:r.users,user:r.user.name,host:r.host,procs:r.procs,cmds:X,now:r.now,net:r.net,note:s,missing:[...r.missing]});o.history=r.history;let a=r.outer??r;o.outer=a,o.term={cols:80,rows:24,write:i=>{e.clients.size&&a.term.sh===o&&a.term.write(i)},clear(){},ask:(...i)=>a.term.ask(...i),nano:async()=>{},pager:async i=>{o.term.write(i)},exitShell:()=>{if(o.frames.length){let i=o.popFrame();i.kind==="ssh"&&o.term.write(`Connection to ${i.label} closed.
`);return}e.removePane(t)}},Sn(e,t,o),t.run=i=>t.queue=(t.queue??Promise.resolve()).then(()=>o.run(i).catch(()=>{})),t.stop=()=>{}}be.prototype.make=function(e){this.ctx?or(this,e,this.ctx):ir(this,e,this.from,this.from.note)};var vt=class{constructor(t,n,s){Object.assign(this,{S:t,s:n,outer:s}),t.clients.add(this),this.draw()}draw(){this.S.clients.has(this)&&(this.outer.term.sh=this.s.cur.active.sh)}leave(t){this.S.clients.delete(this),delete this.outer.term.sh,this.outer.term.write(t+`
`)}},kt=class{constructor(t,n,s){Object.assign(this,{S:t,s:n,outer:s}),this.T=s}open(){let{S:t,T:n}=this;return t.clients.add(this),n.full((s,r)=>{this.done=r,s.classList.add("tmx"),this.el=s,this.body=$("div.tmx-b"),this.bar=$("div.tmx-s"),this.pad=$("div.tmx-k"),s.append(this.body,this.bar,this.pad),s.addEventListener("keydown",i=>this.key(i),!0),s.addEventListener("beforeinput",i=>{this.pre&&i.data&&(i.preventDefault(),i.stopPropagation(),this.press(i.data))},!0),this.fwd=()=>{t.clients.has(this)&&this.focus()},n.ta.addEventListener("focus",this.fwd),n.busy=!1;let o=n.ctx.desk?.wm?.wins.find(i=>i.inst?.term===n);return this.win=o,this.tick=setInterval(()=>this.status(),5e3),setTimeout(()=>this.draw(),0),{key:()=>!1,resize:()=>this.draw(),text:()=>{}}}).finally(()=>{clearInterval(this.tick),n.ta.removeEventListener("focus",this.fwd),this.win&&(this.win.inst.term=n),n.m.term=n,n.m.sh=n.sh,n.busy=!0,setTimeout(()=>n.ta.focus(),0)})}leave(t){this.S.clients.delete(this),this.why=t,G(this.body),this.done(t)}get w(){return this.s.cur}focus(){let t=this.w.active;if(this.ask){this.ask.i.focus();return}t.term.ta.focus({preventScroll:!0})}draw(){if(!this.el||!this.S.clients.has(this))return;let t=this.T,n=this.w,s=t.cols||80,r=Math.max(4,(t.rows||24)-1);this.size=[s,r];let o=n.zoom?{pane:n.active}:n.tree,a=this.key0,i=JSON.stringify(En(o));if(a!==i||this.w0!==n){this.key0=i,this.w0=n,G(this.body).append(this.node(o));for(let c of I(o))c.term.measure(),c.term.pin()}let l=n.active;for(let c of I(n.tree))c.el.classList.toggle("on",c===l);this.el.classList.toggle("one",!!o.pane),this.win&&(this.win.inst.term=l.term),t.m.term=l.term,t.m.sh=l.sh,this.status(),this.keys(),!this.over&&this.el.closest(".win")?.classList.contains("on")!==!1&&!this.pad.contains(document.activeElement)&&this.focus()}node(t){return t.pane?t.pane.el:$("div.tmx-n",{class:t.dir},t.kids.map(n=>{let s=this.node(n),r=n.pane?$("div.tmx-c",{},s):s;return r.style.flex=`${n.w} 1 0`,r}))}status(){if(!this.bar||this.ask)return;let t=this.S.opt,n=this.s,s=Object.fromEntries(String(t["status-style"]).split(/[ ,]+/).map(o=>o.split("=")));this.bar.hidden=t.status==="off",this.bar.style.background=$n[s.bg]??s.bg??"",this.bar.style.color=$n[s.fg]??s.fg??"";let r=o=>ae(this.S,o,this.w.active);G(this.bar).append($("span.tmx-l",{},r(t["status-left"])),$("span.tmx-w",{},n.windows.map(o=>$("button",{type:"button","data-w":o.i,class:o===n.cur?"on":"",onPointerdown:a=>{a.preventDefault(),this.S.select(n,o),this.S.draw()}},`${o.i}:${this.S.nameOf(o)}${o===n.cur?"*":o===n.last?"-":""}${o.zoom?"Z":""} `))),$("span.tmx-r",{},this.pre?"^"+(ge(t.prefix)??"b").toUpperCase()+" …":r(t["status-right"])))}keys(){let t=this.w.active.term,n=(r,o,a)=>$("button",{type:"button",class:a,onPointerdown:i=>{i.preventDefault(),o(),this.focus()}},r),s=ge(this.S.opt.prefix)??"b";G(this.pad).append(...this.pre?[["%","split |"],['"',"split -"],["ArrowLeft","←"],["ArrowRight","→"],["ArrowUp","↑"],["ArrowDown","↓"],["c","new"],["n","next"],["z","zoom"],["d","detach"],[",","name"],["x","kill"]].map(([r,o])=>n(o,()=>this.press(r),"hot")):[n(`Ctrl+${s}`,()=>this.arm(),"hot"),n("Tab",()=>t.key(Ge("Tab"))),n("Ctrl+C",()=>t.key({...Ge("c"),ctrlKey:!0,fake:!0})),n("↑",()=>t.key(Ge("ArrowUp"))),n("↓",()=>t.key(Ge("ArrowDown"))),...["|","/","-","~"].map(r=>n(r,()=>t.insert(r)))])}arm(){this.pre=!0,this.status(),this.keys(),this.S.note(this.w.active.sh,"prefix")}key(t){let n=t.key;if(this.ask)return;if(this.over){if(t.preventDefault(),t.stopPropagation(),n.length>1&&/^(Shift|Control|Alt|Meta)$/.test(n))return;this.over.key(t);return}if(t.metaKey||t.altKey)return;let s=ge(this.S.opt.prefix)??"b";if(!this.pre){t.ctrlKey&&n.toLowerCase()===s&&(t.preventDefault(),t.stopPropagation(),this.arm());return}if(!/^(Shift|Control|Alt|Meta|Dead|Unidentified)$/.test(n)){if(t.preventDefault(),t.stopPropagation(),t.ctrlKey&&/^Arrow/.test(n)){this.pre=!1,this.S.resize(this.w,n.slice(5)[0],1),this.S.draw();return}if(t.ctrlKey&&n.toLowerCase()===s){this.pre=!1,this.status(),this.keys();return}this.press(n)}}async press(t){this.pre=!1;let n=this.S,s=this.w,r=s.active.sh,o=async i=>{let l=await n.command(i,r,this);l&&this.message(l)},a=n.binds[t===" "?"Space":t];if(n.note(r,"key",t),a)await o(a);else if(a!==null)if(/^Arrow/.test(t))n.move(s,t.slice(5)[0]);else if(/^\d$/.test(t))await o(["select-window","-t",":"+t]);else switch(t){case"x":this.confirm(`kill-pane ${n.paneIndex(s.active)}? (y/n)`,()=>n.removePane(s.active));return;case"&":this.confirm(`kill-window ${n.nameOf(s)}? (y/n)`,()=>n.removeWindow(s));return;case",":this.prompt("(rename-window) ",n.nameOf(s),i=>{i&&(s.name=i),n.note(r,"renamed",i),n.draw()});return;case"$":this.prompt("(rename-session) ",this.s.name,i=>o(["rename-session",i]));return;case":":this.prompt(":","",i=>i&&o($t(i)));return;case"[":case"PageUp":this.copy(t==="PageUp");return;case"?":this.list(yt.map(([i,l])=>`C-${ge(n.opt.prefix)??"b"} ${i.padEnd(19)} ${l}`));return;case"t":this.clock();return;case"q":this.numbers();return;case"w":case"s":this.choose(t);return;case" ":case"Space":await o(["next-layout"]);break;default:{let i=yt.find(l=>l[0]===t);i?.[2]&&await o($t(i[2]))}}n.clients.has(this)&&(this.status(),this.keys(),n.draw())}message(t){this.msg?.remove(),this.msg=$("div.tmx-m",{role:"status"},t),this.el.append(this.msg);let n=this.msg;setTimeout(()=>n.remove(),2600)}prompt(t,n,s,r){let o=$("input",{value:n,spellcheck:!1,ariaLabel:t.trim()});o.setAttribute("autocapitalize","off");let a=()=>{this.ask=null,this.bar.classList.remove("ask"),this.status(),this.keys(),this.focus()};this.ask={i:o},G(this.bar).append($("span",{},t),o),this.bar.hidden=!1,this.bar.classList.add("ask"),o.focus(),o.select(),o.addEventListener("keydown",i=>{if(i.stopPropagation(),i.key==="Escape"||i.ctrlKey&&/^[cg]$/i.test(i.key))i.preventDefault(),a();else if(r&&i.key.length===1||i.key==="Enter"){i.preventDefault();let l=r?i.key:o.value;a(),s(l)}}),r&&o.addEventListener("input",()=>{let i=o.value;i&&this.ask&&(a(),s(i[0]))})}confirm(t,n){this.prompt(t+" ","",s=>{/^y$/i.test(s)&&n()},!0)}cover(t,n,s,r=!0){this.over?.el.remove();let o=$(`div.tmx-o.${t}`,{},n);return(r?this.el:this.w.active.el).append(o),this.over={el:o,key:s},this.keys(),()=>{o.remove(),this.over=null,this.focus(),this.status()}}list(t){let n,s=$("pre",{},t.join(`
`));n=this.cover("full",[s,$("button.tmx-x",{type:"button",onPointerdown:r=>{r.preventDefault(),n()}},"q: close")],r=>{["q","Escape","Enter"].includes(r.key)||r.ctrlKey&&r.key==="c"?n():s.scrollBy(0,r.key==="ArrowDown"?20:r.key==="ArrowUp"?-20:r.key==="PageDown"?200:r.key==="PageUp"?-200:0)})}numbers(){let t=I(this.w.zoom?{pane:this.w.active}:this.w.tree),n=t.map(o=>{let a=$("div.tmx-q",{class:o===this.w.active?"on":""},String(this.S.paneIndex(o)));return o.el.append(a),a}),s=()=>{n.forEach(o=>o.remove()),this.over=null,clearTimeout(r),this.focus()},r=setTimeout(s,1600);this.over={el:n[0],key:o=>{s();let a=t.find(i=>String(this.S.paneIndex(i))===o.key);a&&(this.S.pick(a),this.S.draw())}},this.status(),this.keys()}clock(){let t=this.cover("clk",[$("b",{},C("%H:%M",this.S.now()))],()=>t(),!1)}choose(t){let n=this.S,s=t==="s"?[...n.sessions.values()].map(c=>[c.name===this.s.name?"(attached)":"",`${c.name}: ${c.windows.length} windows`,()=>this.to(c)]):[...n.sessions.values()].flatMap(c=>[["",`${c.name}: ${c.windows.length} windows`,()=>this.to(c)],...c.windows.map(p=>["",`   ${p.i}: ${n.nameOf(p)}${p===c.cur?"*":""} (${I(p.tree).length} panes)`,()=>{this.to(c),n.select(c,p)}])]),r=Math.max(0,t==="w"?s.findIndex(c=>c[1].includes(`${this.w.i}: ${n.nameOf(this.w)}*`)):s.findIndex(c=>c[0])),o,a=()=>{o(),s[r][2](),n.draw()},i=s.map((c,p)=>$("button",{type:"button",onPointerdown:m=>{m.preventDefault(),r=p,a()}},`(${p})  ${c[1]} ${c[0]}`)),l=()=>i.forEach((c,p)=>c.classList.toggle("on",p===r));l(),o=this.cover("full",i,c=>{let p=c.key;if(p==="ArrowDown"||p==="j")r=Math.min(s.length-1,r+1);else if(p==="ArrowUp"||p==="k")r=Math.max(0,r-1);else{if(p==="Enter")return a();if(p==="q"||p==="Escape")return o();if(/^\d$/.test(p)&&s[+p])return r=+p,a()}l()}),n.note(this.w.active.sh,"chose")}to(t){this.s=t,this.key0=""}copy(t){let n=this.w.active,s=n.term.scroll,r=n.term.lh||19,o=$("div.tmx-cp");n.el.append(o);let a=()=>{let p=Math.round((s.scrollHeight-s.clientHeight)/r),m=Math.round((s.scrollHeight-s.clientHeight-s.scrollTop)/r);o.textContent=`[${Math.max(0,m)}/${Math.max(0,p)}]`},i=()=>{o.remove(),this.over=null,n.term.pin(),this.focus()},l=null,c=p=>{s.scrollTop+=p*r,a()};t&&c(-Math.floor(s.clientHeight/r)),a(),this.S.note(n.sh,"copy"),this.over={el:o,key:p=>{let m=p.key,g=Math.floor(s.clientHeight/r)-1;if(l!==null){if(m==="Enter"){let u=l;l=null;let y=n.text.split(`
`),h=y.length-1;for(;h>=0&&!y[h].includes(u);)h--;h>=0&&u&&(s.scrollTop=Math.max(0,s.scrollHeight-s.clientHeight-(y.length-1-h)*r+s.clientHeight/2)),a(),h>=0&&this.S.note(n.sh,"found",u)}else m==="Escape"?(l=null,a()):m==="Backspace"?(l=l.slice(0,-1),o.textContent="(search up) "+l):m.length===1&&(l+=m,o.textContent="(search up) "+l);return}m==="q"||m==="Escape"||p.ctrlKey&&m==="c"?i():m==="PageUp"||p.ctrlKey&&m==="b"?c(-g):m==="PageDown"||m===" "?c(g):m==="ArrowUp"||m==="k"?c(-1):m==="ArrowDown"||m==="j"?c(1):m==="g"||m==="<"?(s.scrollTop=0,a()):m==="G"||m===">"?(s.scrollTop=1e9,a()):(p.ctrlKey&&m==="r"||m==="?"||p.ctrlKey&&m==="s"||m==="/")&&(l="",o.textContent="(search up) ")}},this.status()}},Ge=e=>({key:e,ctrlKey:!1,preventDefault(){},stopPropagation(){}}),En=e=>e.pane?e.pane.id:[e.dir,...e.kids.map(t=>[t.w.toFixed(3),En(t)])],$n={green:"#34a853",black:"#0c1211",red:"#c0392b",blue:"#2c6fbb",yellow:"#d6b11f",magenta:"#a0489c",cyan:"#2a9d9d",white:"#d7e3df",default:""},ae=(e,t,n)=>{let s=n.w,r=s.s,o={session_name:r.name,window_index:s.i,window_name:e.nameOf(s),pane_index:e.paneIndex(n),pane_id:"%"+n.id,pane_title:n.title,host:e.host,host_short:e.host,pane_current_path:n.sh.cwd,pane_current_command:e.nameOf({...s,name:null,active:n}),session_windows:r.windows.length,window_panes:I(s.tree).length,session_attached:e.look(r),pane_pipe:n.pipe?1:0,window_active:r.cur===s?1:0,window_flags:`${s===r.cur?"*":s===r.last?"-":""}${s.zoom?"Z":""}`,get window_layout(){return kn(s)},pane_width:n.r?.w??80,pane_height:n.r?.h??24,window_width:80,window_height:24};return t=String(t).replace(/^"(.*)"$/s,(a,i)=>/#\{=21:pane_title\}/.test(i)?a:i).replace(/#\[[^\]]*\]/g,"").replace(/#\{(?:=(\d+):)?([\w-]+)\}/g,(a,i,l)=>{let c=String(o[l]??(l in e.opt?e.opt[l]:""));return i?c.slice(0,+i):c}).replace(/#([SWIPHhT])/g,(a,i)=>({S:r.name,W:o.window_name,I:s.i,P:o.pane_index,H:e.host,h:e.host,T:n.title})[i]),C(t,e.now())};Object.assign(be.prototype,{look(e){return[...this.clients].filter(t=>t.s===e).length},paneIndex(e){return I(e.w.tree).indexOf(e)+(+this.opt["pane-base-index"]||0)},pick(e){let t=e.w;t.active!==e&&(t.last=t.active,t.active=e,t.zoom=!1)},select(e,t){e.cur!==t&&(e.last=e.cur,e.cur=t)},move(e,t){let n=we(e.tree,0,0,160,48),s=n.find(u=>u.pane===e.active),r=(u,y,h,w)=>Math.min(u+y,h+w)-Math.max(u,h)>0,o=t==="L"||t==="R",a=n.filter(u=>u!==s&&(o?r(u.y,u.h,s.y,s.h):r(u.x,u.w,s.x,s.w))),i=u=>o?u.x:u.y,l=u=>o?u.x+u.w:u.y+u.h,c=t==="L"||t==="U",p=a.filter(u=>c?l(u)<=i(s):i(u)>=l(s));p.length||(p=a.sort((u,y)=>c?i(y)-i(u):i(u)-i(y)).slice(0,1)),p.sort((u,y)=>c?l(y)-l(u):i(u)-i(y));let m=p.filter(u=>c?l(u)===l(p[0]):i(u)===i(p[0])),g=m.find(u=>u.pane===e.last)??m[0];g&&this.pick(g.pane)},resize(e,t,n){let s=t==="L"||t==="R",r=le(e.tree,e.active),o=r?.[1];for(;r&&r[0].dir!==(s?"h":"v");){let p=(m,g)=>m.pane?null:m.kids.includes(g)?[m,g]:m.kids.map(u=>p(u,g)).find(Boolean);o=r[0],r=p(e.tree,o)}if(!r)return;let a=r[0].kids,i=a.indexOf(o),l=a[i+1]?i+1:i-1;if(l<0)return;let c=a.reduce((p,m)=>p+m.w,0)*n*.03*((t==="R"||t==="D")==l>i?1:-1);o.w+c>.05&&a[l].w-c>.05&&(o.w+=c,a[l].w-=c)},find(e,t){let n=t?.s,s=t,r=t?.active;if(e==null)return n||(n=[...this.sessions.values()].at(-1),s=n?.cur,r=s?.active),n?{s:n,w:s,p:r}:null;if(/^%\d+$/.test(e)){for(let m of this.sessions.values())for(let g of m.windows)for(let u of I(g.tree))if("%"+u.id===e)return{s:m,w:g,p:u};return null}let o=/^=?([^:.]*)(?::([^.]*))?(?:\.(.*))?$/.exec(e);if(!o)return null;let[,a,i,l]=o,c=m=>this.sessions.get(m)??[...this.sessions.values()].find(g=>g.name.startsWith(m)),p=(m,g)=>/^\+/.test(g)?m.windows[(m.windows.indexOf(m.cur)+1)%m.windows.length]:/^-/.test(g)?m.windows.at(m.windows.indexOf(m.cur)-1):g==="!"?m.last:g==="^"?m.windows[0]:g==="$"?m.windows.at(-1):m.windows.find(u=>String(u.i)===g)??m.windows.find(u=>this.nameOf(u)===g)??m.windows.find(u=>this.nameOf(u).startsWith(g));if(a&&i===void 0){let m=c(a);if(m)n=m,s=n.cur;else if(t&&p(t.s,a))s=p(t.s,a);else return null}else if(a&&(n=c(a),!n)||!n||(s=i?p(n,i):a?n.cur:s,!s))return null;if(r=s.active,l){let m=I(s.tree),g=m.indexOf(s.active);if(r=l==="+"?m[(g+1)%m.length]:l==="-"?m.at(g-1):m[+l-(+this.opt["pane-base-index"]||0)],!r)return null}return{s:n,w:s,p:r}},async command(e,t,n,s=null){let r=d=>{if(s)s.out(d+`
`);else if(n)if(d.includes(`
`))n.list(d.split(`
`));else return d;return""},o=d=>(this.bad=1,s?(s.err(d+`
`),""):d),a={new:"new-session",ls:"list-sessions",a:"attach-session",at:"attach-session",attach:"attach-session",detach:"detach-client",splitw:"split-window",neww:"new-window",lsw:"list-windows",lsp:"list-panes",killp:"kill-pane",killw:"kill-window",kill:"kill-session",selectp:"select-pane",selectw:"select-window",send:"send-keys",rename:"rename-session",renamew:"rename-window",resizep:"resize-pane",pipep:"pipe-pane",capturep:"capture-pane",swapp:"swap-pane",selectl:"select-layout",nextl:"next-layout",next:"next-window",prev:"previous-window",last:"last-window",lastp:"last-pane",breakp:"break-pane",display:"display-message",show:"show-options",source:"source-file",lsk:"list-keys",has:"has-session",set:"set-option",setw:"set-option","set-window-option":"set-option",bind:"bind-key",unbind:"unbind-key",lsc:"list-clients",switchc:"switch-client",switch:"switch-client",clearhist:"clear-history",pasteb:"paste-buffer",movew:"move-window"},[i,...l]=e;i=a[i]??i;let c=t.tmux&&!t.tmux.p.dead?t.tmux.p.w:n?.w??null,p={},m=[],g={"new-session":"snct","attach-session":"tc","split-window":"tcpl","new-window":"ntc","select-pane":"tT","select-window":"t","send-keys":"t","kill-session":"t","kill-pane":"t","kill-window":"t","rename-session":"t","rename-window":"t","list-windows":"tF","list-panes":"tF","list-sessions":"F","resize-pane":"txy","pipe-pane":"t","capture-pane":"tSE","swap-pane":"ts","select-layout":"t","display-message":"td","has-session":"t","detach-client":"ts","break-pane":"tsn","switch-client":"t","last-pane":"t","move-window":"ts","show-options":"t"}[i]??"",u=["send-keys","set-option","bind-key","split-window","new-window","new-session","pipe-pane"].includes(i);if(!Tn.includes(i))return o(`unknown command: ${e[0]}`);if(i==="set-option"||i==="bind-key"||i==="unbind-key"){let d=this.config([i==="set-option"?"set":i==="bind-key"?"bind":"unbind",...l]);return d?o(d):(this.note(t,"option",l.join(" ")),this.draw(),"")}for(let d=0;d<l.length;d++){let f=l[d];if(/^-[A-Za-z]/.test(f)&&!(u&&m.length))for(let b=1;b<f.length;b++){let v=f[b];if(g.includes(v)){let k=f.slice(b+1)||l[++d];if(k===void 0)return o(`command ${i}: -${v} expects an argument`);p[v]=k;break}p[v]=!0}else m.push(f)}let y=(d=p.t)=>this.find(d,c),h=d=>o(p.t===void 0?"no current session":`can't find ${d}: ${String(p.t).replace(/^=/,"")}`),w=m.length>1?m.map(d=>/[\s"'|;&<>$]/.test(d)?`'${d}'`:d).join(" "):m[0];switch(i){case"new-session":{let d=p.s??this.freshName();if(d===""||/^:/.test(d))return o(`invalid session: ${d}`);if(d=d.replace(/[:.]/g,"_"),this.sessions.has(d))return p.A?this.command(["attach-session","-t",d],t,n,s):o(`duplicate session: ${d}`);if(!p.d&&t.tmux&&!n)return o("sessions should be nested with care, unset $TMUX to force");let f=this.addSession(d,p.c?t.abs(p.c):t.cwd,{name:p.n});if(this.note(t,"new",d),w&&f.cur.active.run(w),!p.d){if(n)n.to(f),this.draw();else if(s)return{attach:f}}return""}case"attach-session":{if(t.tmux)return o("sessions should be nested with care, unset $TMUX to force");let d=p.t===void 0?this.find(null,null):y();if(!d)return p.t===void 0?o("no sessions"):h("session");if(p.d)for(let f of[...this.clients])f.s===d.s&&f.leave(`[detached (from session ${d.s.name})]`);return{attach:d.s}}case"switch-client":{let d=y();return d?(n??=[...this.clients].find(f=>f.s===c?.s),n?(n.to?n.to(d.s):n.s=d.s,this.draw(),""):o("no current client")):h("session")}case"detach-client":{let d=p.s?[...this.clients].filter(f=>f.s.name===p.s):n?[n]:[...this.clients].filter(f=>f.s===c?.s);if(!d.length)return o("no current client");for(let f of d)this.note(t,"detached",f.s.name),f.leave(`[detached (from session ${f.s.name})]`);return""}case"list-sessions":return this.sessions.size?r([...this.sessions.values()].sort((d,f)=>d.name.localeCompare(f.name)).map(d=>p.F?ae(this,p.F,d.cur.active):`${d.name}: ${d.windows.length} windows (created ${C("%a %b %e %H:%M:%S %Y",d.t)})${this.look(d)?" (attached)":""}`).join(`
`)):o("no sessions");case"has-session":return y()?"":h("session");case"kill-server":{for(let d of[...this.sessions.values()])this.removeSession(d,"[server exited]");return this.note(t,"killed-server"),""}case"kill-session":{let d=y();if(!d)return h("session");if(p.a)for(let f of[...this.sessions.values()])f!==d.s&&this.removeSession(f);else this.removeSession(d.s);return this.note(t,"killed",d.s.name),""}case"rename-session":{let d=y();if(!d)return h("session");let f=(m[0]??"").replace(/[:.]/g,"_");return f?this.sessions.has(f)&&f!==d.s.name?o(`duplicate session: ${f}`):(this.sessions.delete(d.s.name),d.s.name=f,this.sessions.set(f,d.s),this.draw(),""):o("command rename-session: too few arguments (need at least 1)")}case"new-window":{let d=y();if(!d)return h("session");let f=d.s.cur,b=this.addWindow(d.s,p.n,p.c?t.abs(p.c):d.w.active.sh.cwd);return w&&b.active.run(w),p.d&&(d.s.cur=f),this.note(t,"window",this.nameOf(b)),this.draw(),""}case"split-window":{let d=y();if(!d)return h("pane");if(I(d.w.tree).length>=12)return o("no space for new pane");let f=this.addPane(d.w,p.c?t.abs(p.c):d.p.sh.cwd);return nr(d.w,d.p,f,p.h?"h":"v",p.b),d.w.zoom=!1,p.d||(d.w.last=d.p,d.w.active=f),w&&f.run(w),this.note(t,"split",p.h?"h":"v"),this.draw(),""}case"select-pane":{let d=y();if(!d)return h("pane");p.T!==void 0&&(d.p.title=p.T);for(let f of"LRUD")p[f]&&this.move(d.w,f);return p.t!==void 0&&(this.pick(d.p),this.select(d.s,d.w)),this.draw(),""}case"last-pane":{let d=y();return d?.w.last?(this.pick(d.w.last),this.draw(),""):o("no last pane")}case"select-window":{let d=y();return d?(this.select(d.s,d.w),this.draw(),""):h("window")}case"next-window":case"previous-window":case"last-window":{let d=y();if(!d)return h("session");let f=d.s.windows,b=f.indexOf(d.s.cur),v=i==="last-window"?d.s.last:f.at((b+(i==="next-window"?1:-1))%f.length);return!v||f.length<2&&i!=="last-window"?o(i==="last-window"?"no last window":i==="next-window"?"no next window":"no previous window"):(this.select(d.s,v),this.draw(),"")}case"kill-pane":{let d=y();if(!d)return h("pane");if(p.a)for(let f of I(d.w.tree))f!==d.p&&this.removePane(f);else this.removePane(d.p);return""}case"kill-window":{let d=y();return d?(this.removeWindow(d.w),""):h("window")}case"rename-window":{let d=y();return d?m[0]?(d.w.name=m[0],this.note(t,"renamed",m[0]),this.draw(),""):o("command rename-window: too few arguments (need at least 1)"):h("window")}case"resize-pane":{let d=y();if(!d)return h("pane");p.Z&&(d.w.tree.pane||(d.w.zoom=!d.w.zoom),this.note(t,"zoom",d.w.zoom));for(let f of"LRUD")p[f]&&this.resize(d.w,f,+(m[0]??1));return this.draw(),""}case"swap-pane":{let d=y();if(!d)return h("pane");let f=I(d.w.tree),b=f.indexOf(d.p),v=p.s?this.find(p.s,c)?.p:f.at((b+(p.U?-1:1))%f.length);if(!v||v===d.p||v.w!==d.w)return v===d.p?"":o("can't find pane");let k=le(d.w.tree,d.p)[1],S=le(d.w.tree,v)[1];return k.pane=v,S.pane=d.p,this.draw(),""}case"break-pane":{let d=y();if(!d)return h("pane");if(d.w.tree.pane)return o("can't break with only one pane");xn(d.w,d.p),d.w.active=I(d.w.tree)[0],d.w.zoom=!1;let f={i:0,id:this.nw++,name:p.n??null,s:d.s,tree:{pane:d.p,w:1},active:d.p};for(;d.s.windows.some(b=>b.i===f.i);)f.i++;return d.p.w=f,d.s.windows.push(f),d.s.windows.sort((b,v)=>b.i-v.i),this.select(d.s,f),this.draw(),""}case"select-layout":case"next-layout":{let d=y();if(!d)return h("window");let f=i==="next-layout"?gt[(gt.indexOf(d.w.layout)+1)%gt.length]:m[0]??d.w.layout;return sr(d.w,f)?(this.draw(),""):o(`invalid layout: ${f}`)}case"send-keys":{let d=y();if(!d)return h("pane");let f="",b=this.opt["synchronize-panes"]==="on"?I(d.w.tree):[d.p];for(let v of m)if(v==="Enter"||v==="C-m"){for(let k of b)k.run((k.buf??"")+f);d.p.buf="",f=""}else if(v==="C-c"){for(let k of b)k.buf="",k.sh.job?.interrupt?.();f=""}else v==="Space"?f+=" ":f+=v;return f&&(d.p.buf=(d.p.buf??"")+f,d.p.term&&!d.p.term.busy&&d.p.term.setLine(d.p.buf)),this.note(t,"sent",m.join(" ")),await d.p.queue,""}case"list-windows":{let d=p.a?[...this.sessions.values()]:[y()?.s];return d[0]?r(d.flatMap(f=>f.windows.map(b=>p.F?ae(this,p.F,b.active):`${p.a?f.name+":":""}${b.i}: ${this.nameOf(b)}${b===f.cur?"*":b===f.last?"-":""} (${I(b.tree).length} panes) [80x24] [layout ${kn(b)}] @${b.id}${b===f.cur?" (active)":""}`)).join(`
`)):h("session")}case"list-panes":{let d=y();if(!d)return h("window");let f=p.a?[...this.sessions.values()].flatMap(b=>b.windows):p.s?d.s.windows:[d.w];return r(f.flatMap(b=>we(b.tree).map(v=>p.F?ae(this,p.F,v.pane):`${p.a?`${b.s.name}:${b.i}.`:p.s?`${b.i}.`:""}${this.paneIndex(v.pane)}: [${v.w}x${v.h}] [history ${Math.max(0,v.pane.text.split(`
`).length-v.h)}/${this.opt["history-limit"]}, ${v.pane.text.length} bytes] %${v.pane.id}${b.active===v.pane?" (active)":""}`)).join(`
`))}case"list-clients":return r([...this.clients].map(d=>`/dev/pts/0: ${d.s.name} [80x24 xterm-256color] (attached,focused,UTF-8)`).join(`
`));case"capture-pane":{let d=y();if(!d)return h("pane");let f=d.p.text.replace(/\n$/,"").split(`
`);return p.S===void 0&&(f=f.slice(-24)),p.p?r(f.join(`
`)):(this.buffers.unshift(f.join(`
`)),"")}case"paste-buffer":{let d=y();return this.buffers.length?(d.p.term?.insert(this.buffers[0]),""):o("no buffers")}case"clear-history":{let d=y();return d?(d.p.text="",""):h("pane")}case"pipe-pane":{let d=y();if(!d)return h("pane");if(!w||p.o&&d.p.pipe)return d.p.pipe=null,this.note(t,"pipe","off"),"";let f=/^cat\s*(>>?)\s*(\S+)$/.exec(ae(this,w.replace(/^(['"])(.*)\1$/,"$2"),d.p));if(!f)return o("pipe-pane: this simulation knows only 'cat >> file'");let b=d.p.sh.abs(f[2].replace(/^~(?=\/)/,d.p.sh.user.home)),v=d.p.sh.user;try{(f[1]===">"||!this.vfs.exists(b))&&this.vfs.write(b,"",v)}catch(k){return o(`${f[2]}: ${k.message}`)}return d.p.pipe=k=>{try{this.vfs.write(b,k,v,{append:!0})}catch{}},this.note(t,"pipe",b),""}case"display-message":{let d=y();if(!d)return h("session");let f=ae(this,m[0]??"[#{session_name}] #{window_index}:#{window_name}, current pane #{pane_index} - (%H:%M %d-%b-%y)",d.p);return p.p?r(f):((n??[...this.clients][0])?.message?.(f),"")}case"show-options":{let d=m[0];return d?d in this.opt?r(`${d} ${/[\s#]/.test(this.opt[d])?`"${this.opt[d].replace(/"/g,'\\"')}"`:this.opt[d]}`):o(`invalid option: ${d}`):r(Object.keys(this.opt).sort().map(f=>`${f} ${/[\s#,]/.test(this.opt[f])?`"${this.opt[f].replace(/"/g,'\\"')}"`:this.opt[f]}`).join(`
`))}case"source-file":{let d=t.abs(String(m[0]??"").replace(/^~(?=\/)/,t.user.home));if(!m[0])return o("command source-file: too few arguments (need at least 1)");let f=this.conf(t,d);return this.note(t,"sourced",d),this.draw(),f?o(f):""}case"list-keys":return r(yt.map(([d,f,b])=>`bind-key -T prefix ${d.padEnd(6)} ${b||"# "+f}`).join(`
`));case"move-window":{let d=this.find(p.s,c);if(!d)return h("window");let f=+String(p.t??m[0]??"").replace(/^.*:/,"");return!Number.isInteger(f)||d.s.windows.some(b=>b.i===f)?o(`index in use: ${f}`):(d.w.i=f,d.s.windows.sort((b,v)=>b.i-v.i),this.draw(),"")}}return""}});var Tn=["new-session","attach-session","switch-client","detach-client","list-sessions","has-session","kill-server","kill-session","rename-session","new-window","split-window","select-pane","last-pane","select-window","next-window","previous-window","last-window","kill-pane","kill-window","rename-window","resize-pane","swap-pane","break-pane","select-layout","next-layout","send-keys","list-windows","list-panes","list-clients","capture-pane","paste-buffer","clear-history","pipe-pane","display-message","show-options","source-file","list-keys","set-option","bind-key","unbind-key","move-window"];async function An(e){let t=[...e.args],n=e.vfs;if(t[0]==="-V")return e.out(`tmux 3.4
`),0;if(["-h","--help"].includes(t[0])||/^-/.test(t[0]??"")&&!/^-[2uLSf]/.test(t[0]))return e.err(`usage: tmux [-2CDlNuVv] [-c shell-command] [-f file] [-L socket-name]
            [-S socket-path] [-T features] [command [flags]]
`),t[0]==="-h"?0:1;for(;/^-[2u]$/.test(t[0]??"");)t.shift();t.length||(t=["new-session"]);let s=Q.get(n),r=["new","new-session","start-server","start"].includes(t[0]);if((!s||!s.sessions.size)&&!r)return Tn.includes(t[0])||/^(ls|a|at|attach|kill|has|lsw|lsp|send|splitw|neww|set|setw|show|source|detach|rename|capturep|pipep|display|killp|killw|lsc|lsk)$/.test(t[0])?/^(a|at|attach|attach-session)$/.test(t[0])?(e.err(`no sessions
`),1):(e.err(s?`no server running on /tmp/tmux-1000/default
`:`error connecting to /tmp/tmux-1000/default (No such file or directory)
`),1):(e.err(`unknown command: ${t[0]}
`),1);if(!s||!s.sessions.size){s=new be(n,e.sh),s.host=e.sh.host,Q.set(n,s),Zs()&&e.term?.full&&e.term.ctx?(await Qs(),s.ctx=e.term.ctx):s.from=e.sh;let i=e.who.home+"/.tmux.conf";if(n.exists(i)){let l=s.conf(e.sh,i);l&&e.err(l+`
`)}if(/^start/.test(t[0]))return 0}s.bad=0;let o=e.sh.tmux?[...s.clients].find(i=>i.s===e.sh.tmux.p.w.s):null,a=await s.command(t,e.sh,(t[0].startsWith("new")&&e.sh.tmux,null),e);if(s.bad)return 1;if(a?.attach){if(!e.tty||e.sh.tmux)return e.err(`open terminal failed: not a terminal
`),1;let i=a.attach;if(s.note(e.sh,"attached",i.name),s.ctx){let l=new kt(s,i,e.term),c=await l.open();e.out((c??l.why)+`
`)}else new vt(s,i,e.sh)}return 0}var ar=(e,t)=>t.windows.map(n=>`${n.i}:${e.nameOf(n)} panes=${I(n.tree).length} dir=${n.tree.pane?"-":n.tree.dir}${n.zoom?" zoom":""} cwd=${I(n.tree).map(s=>s.sh.cwd).join(",")} pipe=${I(n.tree).filter(s=>s.pipe).length}`).join(`
`),wt=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},On={tmux:(e,t)=>!!Q.get(e.vfs)?.sessions.has(t.trim()),notmux:(e,t)=>!Q.get(e.vfs)?.sessions.has(t.trim()),tmuxLike:(e,t)=>{let[n,s]=wt(t),r=Q.get(e.vfs),o=r?.sessions.get(n);return!!o&&s.test(ar(r,o))},tmuxscreenLike:(e,t)=>{let[n,s]=wt(t),r=Q.get(e.vfs)?.sessions.get(n);return!!r&&r.windows.some(o=>I(o.tree).some(a=>s.test(a.text)))},tmuxoptLike:(e,t)=>{let[n,s]=wt(t);return s.test(Q.get(e.vfs)?.opt[n]??"")},looked:(e,t)=>{let n=Q.get(e.vfs),s=n?.sessions.get(t.trim());return!!s&&n.look(s)>0},unlooked:(e,t)=>{let n=Q.get(e.vfs),s=n?.sessions.get(t.trim());return!!s&&n.look(s)===0}},Cn=`
.tmx{display:flex;flex-direction:column}.tmx-b{flex:1;min-height:0;display:flex}.tmx-n{display:flex;min-width:0;min-height:0;gap:1px;background:#3a4a45}.tmx-n.v{flex-direction:column}.tmx-b>.tmx-n,.tmx-b>.tmx-p{flex:1}.tmx-c{display:flex;min-width:0;min-height:0}.tmx-p{flex:1;min-width:0;min-height:0;display:flex;position:relative;background:#0c1211;outline:1px solid transparent}.tmx:not(.one) .tmx-p.on{outline-color:#34a853;z-index:1}.tmx:not(.one) .tmx-p:not(.on) .term{color:#a9b8b3}.tmx-p .t-keys{display:none}.tmx-p .t-scroll{padding:3px 7px}
.tmx-s{flex:none;display:flex;gap:4px;padding:1px 8px;font:400 13.5px/1.6 var(--mono);background:#34a853;color:#0c1211;white-space:pre;overflow:hidden}.tmx-s[hidden]{display:none}.tmx-w{flex:1;overflow:hidden;display:flex}.tmx-w button{font:inherit;color:inherit;padding:0 1px}.tmx-w button.on{font-weight:700}.tmx-r{overflow:hidden;text-overflow:ellipsis}.tmx-s.ask{background:#d6b11f!important;color:#0c1211!important}.tmx-s input{flex:1;min-width:40px;border:0;background:transparent;color:inherit;font:inherit;outline:0;padding:0}
.tmx-k{display:none}.tmx-m{position:absolute;left:0;right:0;bottom:0;background:#d6b11f;color:#0c1211;padding:2px 8px;font:400 13.5px/1.6 var(--mono);z-index:5}.tmx-o{position:absolute;inset:0;z-index:4;background:#0c1211;overflow:auto;display:flex;flex-direction:column;align-items:stretch;padding:6px 8px}.tmx-o pre{margin:0;font:inherit;white-space:pre-wrap;overflow:auto;flex:1}.tmx-o>button{font:inherit;color:inherit;text-align:left;white-space:pre;padding:3px 6px}.tmx-o>button.on{background:#d6b11f;color:#0c1211}.tmx-x{flex:none}.tmx-o.clk{align-items:center;justify-content:center;font-size:44px;color:#6fcdf8}.tmx-q{position:absolute;inset:0;display:grid;place-items:center;font:700 54px var(--mono);color:#6fcdf8;pointer-events:none;z-index:3}.tmx-q.on{color:#ff7a6b}.tmx-cp{position:absolute;top:0;right:0;background:#d6b11f;color:#0c1211;padding:0 6px;font:400 13px/1.6 var(--mono);z-index:3}
@media (pointer:coarse){.tmx-k{display:flex;gap:5px;padding:6px 8px;overflow-x:auto;background:#161f1d;flex:none;scrollbar-width:none}.tmx-k button{padding:7px 11px;border-radius:7px;background:#24302c;font-size:13px;flex:none;min-height:34px}.tmx-k .hot{background:#245c36}.is-full:has(.tmx) .t-keys{display:none}}
@container app (max-width:660px){.tmx-r{display:none}}`;var K={tidescan:{app:["tidescan"],v:["1.9.4","2.2.0","2.3.0","2.3.1","3.0.0"],by:"Harbour Tools",sum:"Finds pages and folders on a web server",deps:["httpkit>=1.4","colourline"],lic:"MIT",home:"https://boatyard.example/harbour/tidescan",day:"2023-04-11"},tidescann:{app:["tidescan"],v:["9.9.9"],by:"qx81",sum:"tidescan fast",deps:[],lic:"UNKNOWN",home:"",day:"2026-11-14",bad:!0},"tide-scan":{app:["tide-scan"],v:["0.1.0"],by:"M. Larsson",sum:"Prints the tides of a harbour as a table",deps:[],lic:"BSD-3-Clause",home:"https://boatyard.example/larsson/tide-scan",day:"2021-02-03"},logmoor:{app:["logmoor"],v:["1.1.0","1.2.0"],by:"Harbour Tools",sum:"Adds a time stamp to every line of a log",deps:["colourline"],lic:"Apache-2.0",home:"https://boatyard.example/harbour/logmoor",day:"2024-08-30"},httpkit:{app:[],v:["1.4.2"],by:"Harbour Tools",sum:"A small library for HTTP",deps:[],lic:"MIT",day:"2022-01-09"},colourline:{app:[],v:["0.8.1"],by:"Harbour Tools",sum:"Colours for the terminal",deps:[],lic:"MIT",day:"2022-05-19"}},de={"boatyard.example/harbour/keel":{app:"keel",v:["v1.3.0","v1.4.1","v1.4.2","v1.5.0"]},"boatyard.example/harbour/keel/v2":{app:"keel",v:["v2.0.0"]},"boatyard.example/harbour/sumcheck":{app:"sumcheck",v:["v0.6.0"]}},Et=["tidescan","tide-scan","logmoor","keel","sumcheck"],Ln=(e,t)=>{let n=o=>o.replace(/^v/,"").split(".").map(Number),[s,r]=[n(e),n(t)];for(let o=0;o<3;o++)if((s[o]??0)!==(r[o]??0))return(s[o]??0)-(r[o]??0);return 0},ve=e=>[...e].sort(Ln),Z=e=>e.toLowerCase().replace(/[._]+/g,"-"),ye=e=>{let t=/^([A-Za-z0-9][\w.-]*?)(?:\[[\w,]+\])?\s*(?:(==|>=|<=|~=|<|>)\s*([\w.]+))?$/.exec(e);return t?{n:Z(t[1]),op:t[2],v:t[3]}:null},se=(e,t)=>{let n=ve(e.v);return t.op?n.filter(s=>{let r=Ln(s,t.v);return{"==":r===0,">=":r>=0,"<=":r<=0,"<":r<0,">":r>0,"~=":r>=0&&s.split(".")[0]===t.v.split(".")[0]}[t.op]}).at(-1):n.at(-1)},In=e=>({home:e.who.home,venvs:e.who.home+"/.local/share/pipx/venvs",bin:e.who.home+"/.local/bin"}),Ue="Python 3.12.3",re=(e,t)=>[...e.tryGet(t+"/.local/share/pipx/venvs")?.c?.keys()??[]].sort().map(s=>{try{return JSON.parse(e.tryGet(`${t}/.local/share/pipx/venvs/${s}/pipx_metadata.json`).data)}catch{return null}}).filter(Boolean).map(s=>({n:s.main_package.package,v:s.main_package.package_version,apps:s.main_package.apps,spec:s.main_package.package_or_url,inj:Object.values(s.injected_packages??{})})),Pn=(e,t)=>(e.sh.vars.PATH??"").split(":").includes(t),$e=(e,t)=>{e.vfs.exists(t)||e.vfs.mkdir(t,e.who,{parents:!0})},xt=(e,t,n)=>`Some possibly relevant errors from pip install:
    ERROR: Could not find a version that satisfies the requirement ${e}${t??""} (from versions: ${n?ve(n.v).join(", "):"none"})
    ERROR: No matching distribution found for ${e}${t??""}

Error installing ${e}.
`;function St(e,t,n,s,r){let o=In(e),a=e.vfs,i=`${o.venvs}/${n}`;$e(e,i+"/bin"),$e(e,o.bin),$e(e,`${i}/lib/python3.12/site-packages/${n.replace(/-/g,"_")}`),a.write(`${i}/lib/python3.12/site-packages/${n.replace(/-/g,"_")}/__init__.py`,`__version__ = "${s}"
`,e.who),a.write(`${i}/pyvenv.cfg`,`home = /usr/bin
include-system-site-packages = false
version = 3.12.3
`,e.who);let l=a.tryGet(`${i}/pipx_metadata.json`)?.data,c={};try{c=JSON.parse(l).injected_packages}catch{}a.write(`${i}/pipx_metadata.json`,JSON.stringify({injected_packages:c??{},main_package:{app_paths:t.app.map(p=>`${i}/bin/${p}`),apps:t.app,include_apps:!0,package:n,package_or_url:r,package_version:s},pipx_metadata_version:"0.4",python_version:Ue,venv_args:[]},null,4)+`
`,e.who);for(let p of t.app){a.write(`${i}/bin/${p}`,"ELF"+p+"@"+s+(t.bad?"!":""),e.who,{bin:!0,mode:493}),a.chmod(`${i}/bin/${p}`,493,e.who);let m=`${o.bin}/${p}`;a.tryGet(m,{follow:!1})&&a.remove(m,e.who),a.link(`${i}/bin/${p}`,m,e.who)}}var Rn=`usage: pipx [-h] [--quiet] [--verbose] [--version]
            {install,uninject,inject,upgrade,upgrade-all,uninstall,uninstall-all,reinstall,reinstall-all,list,run,runpip,ensurepath,environment,completions}
            ...
`;async function Tt(e){let[t,...n]=e.args,s=In(e),r=e.vfs,o=async p=>{e.tty&&await e.wait(p)},a=n.filter(p=>p[0]!=="-"||p==="--"),i=new Set(n.filter(p=>p[0]==="-")),l=()=>re(r,s.home);if(t==="--version")return e.out(`1.4.3
`),0;if(!t||t==="-h"||t==="--help")return e.out(Rn+`
Install and execute apps from Python packages.
`),t?0:1;if(t==="environment")return e.out(`Environment variables (set by user):

PIPX_HOME=
PIPX_BIN_DIR=

Derived values (computed by pipx):
PIPX_HOME=${s.home}/.local/share/pipx
PIPX_BIN_DIR=${s.bin}
PIPX_LOCAL_VENVS=${s.venvs}
`),0;if(t==="list"){let p=l();return p.length?i.has("--short")?(e.out(p.map(m=>`${m.n} ${m.v}
`).join("")),e.sh.note("pipx","list"),0):(e.out(`venvs are in ${s.venvs}
apps are exposed on your $PATH at ${s.bin}
manual pages are exposed at ${s.home}/.local/share/man
`+p.map(m=>`   package ${m.n} ${m.v}, installed using ${Ue}
${m.apps.map(g=>`    - ${g}
`).join("")}${i.has("--include-injected")&&m.inj.length?`    Injected Packages:
${m.inj.map(g=>`      - ${g.package} ${g.package_version}
`).join("")}`:""}`).join("")),e.sh.note("pipx","list"),0):(e.err(`nothing has been installed with pipx 😴
`),0)}if(t==="ensurepath"){let p=s.home+"/.bashrc",m=r.tryGet(p)?.data??"";return Pn(e,s.bin)||/\.local\/bin/.test(m)?(e.out(`${s.bin} is already in PATH.

⚠️  All pipx binary directories have been added to PATH. If you are sure you want to proceed, try again with the '--force' flag.

Otherwise pipx is ready to go! ✨ 🌟 ✨
`),0):(r.write(p,`${m.replace(/\n*$/,`
`)}
# Created by \`pipx\` on ${C("%F %T",e.sh.now())}
export PATH="$PATH:${s.bin}"
`,e.who),e.out(`Success! Added ${s.bin} to the PATH environment variable.

Consider adding shell completions for pipx. Run 'pipx completions' for
instructions.

You will need to open a new terminal or re-login for the PATH changes to take
effect.

Otherwise pipx is ready to go! ✨ 🌟 ✨
`),e.sh.note("pipx","ensurepath"),0)}let c=()=>a.length?0:(e.err(`usage: pipx ${t} [-h] ...
pipx ${t}: error: the following arguments are required: package_spec
`),2);if(t==="install"){if(c())return 2;let p=0;for(let m of a){if(/^git\+|^https?:|^\.|\//.test(m))return e.err(`Fatal error from pip prevented installation. Full pip output in file:
    ${s.home}/.local/state/pipx/log/cmd_pip_errors.log

ERROR: this simulated computer installs only from the package index.
`),1;let u=ye(m);if(!u)return e.err(`Unable to parse package spec: ${m}
`),1;let y=K[u.n],h=y&&se(y,u);if(e.tty&&e.err(`creating virtual environment...
`),await o(260),!h){e.err(xt(u.n,u.op?u.op+u.v:"",y)),p=1;continue}if(!y.app.length){e.err(`
No apps associated with package ${u.n}. Try again with '--include-deps' to include apps of dependent packages, which are listed above. If you are attempting to install a library, pipx should not be used. Consider using pip or a similar tool instead.
`),p=1;continue}if(r.exists(`${s.venvs}/${u.n}`)&&!i.has("--force")&&!i.has("-f")){e.out(`'${u.n}' already seems to be installed. Not modifying existing installation
in '${s.venvs}/${u.n}'. Pass '--force' to force
installation.
`);continue}e.tty&&e.err(`installing ${u.n} from spec '${m}'...
`),await o(420),St(e,y,u.n,h,m),e.sh.note("pipx-installed",`${u.n} ${h}`),y.bad&&e.sh.note("typosquat",u.n),e.out(`  installed package ${u.n} ${h}, installed using ${Ue}
  These apps are now globally available
${y.app.map(w=>`    - ${w}
`).join("")}`),Pn(e,s.bin)||e.err(`⚠️  Note: '${s.bin}' is not on your PATH environment variable.
    These apps will not be globally accessible until your PATH is updated. Run
    \`pipx ensurepath\` to automatically add it, or manually modify your PATH in
    your shell's config file (i.e. ~/.bashrc).
`),e.out(`done! ✨ 🌟 ✨
`)}return p}if(t==="uninstall"||t==="uninstall-all"){let p=t==="uninstall-all"?l().map(g=>g.n):a.map(Z);if(t==="uninstall"&&c())return 2;let m=0;for(let g of p){let u=l().find(y=>y.n===g);if(!u){e.err(`Nothing to uninstall for ${g} 😴
`),m=1;continue}for(let y of u.apps){let h=`${s.bin}/${y}`;r.tryGet(h,{follow:!1})&&r.remove(h,e.who)}r.remove(`${s.venvs}/${g}`,e.who,{recursive:!0}),e.out(`uninstalled ${g}! ✨ 🌟 ✨
`),e.sh.note("pipx-removed",g)}return m}if(t==="upgrade"||t==="upgrade-all"){if(t==="upgrade"&&c())return 2;let p=0;for(let m of t==="upgrade"?a.map(Z):l().map(g=>g.n)){let g=l().find(y=>y.n===m);if(!g)return e.err(`Package is not installed. Expected to find
${s.venvs}/${m}, but it does not exist.
`),1;let u=se(K[m],{});if(await o(300),u===g.v){t==="upgrade"&&e.out(`${m} is already at latest version ${g.v} (location: ${s.venvs}/${m})
`);continue}p++,St(e,K[m],m,u,m),e.out(`upgraded package ${m} from ${g.v} to ${u} (location: ${s.venvs}/${m})
`),e.sh.note("pipx-upgraded",`${m} ${u}`)}return t==="upgrade-all"&&!p&&e.out(`Versions did not change after running 'pipx upgrade' for each package 😴
`),0}if(t==="inject"){let p=Z(a[0]??""),m=`${s.venvs}/${p}/pipx_metadata.json`;if(!r.exists(m))return e.err(`Can't inject ${a[1]??""} into nonexistent Virtual Environment ${p}.
`),1;let g=JSON.parse(r.read(m,e.who));for(let u of a.slice(1)){let y=ye(u),h=y&&K[y.n],w=h&&se(h,y);if(!w)return e.err(xt(u)),1;g.injected_packages[y.n]={package:y.n,package_version:w},e.out(`  injected package ${y.n} into venv ${p}
done! ✨ 🌟 ✨
`)}return r.write(m,JSON.stringify(g,null,4)+`
`,e.who),0}if(t==="run"){let p=n.findIndex(y=>y[0]!=="-"),m=ye(n[p]??""),g=m&&K[m.n];if(!g||!se(g,m))return e.err(xt(m?.n??"?")),1;await o(500);let u=g.app[0];return e.sh.cmds[u]({...e,name:u,args:n.slice(p+1),once:se(g,m)})}if(t==="runpip")return ze({...e,args:n.slice(1),venv:Z(a[0]??"")});if(["reinstall","reinstall-all"].includes(t)){for(let p of l().filter(m=>t==="reinstall-all"||a.includes(m.n)))St(e,K[p.n],p.n,p.v,p.spec),e.out(`uninstalled ${p.n}! ✨ 🌟 ✨
  installed package ${p.n} ${p.v}, installed using ${Ue}
done! ✨ 🌟 ✨
`);return 0}return t==="completions"?(e.out(`Add the appropriate command to your shell's config file
so that it is run on startup.

bash:
    eval "$(register-python-argcomplete pipx)"
`),0):(e.err(`${Rn}pipx: error: argument command: invalid choice: '${t}' (choose from 'install', 'uninject', 'inject', 'upgrade', 'upgrade-all', 'uninstall', 'uninstall-all', 'reinstall', 'reinstall-all', 'list', 'run', 'runpip', 'ensurepath', 'environment', 'completions')
`),2)}var Nn=`error: externally-managed-environment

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
`,je=(e,t)=>`${e.replace(/-/g,"_")}-${t}-py3-none-any.whl`,dr=(e,t)=>`PK ${e} ${t} wheel, simulated
${K[e].by}
`;function ze(e){let[t,...n]=e.args,s=n.filter(a=>a[0]!=="-"),r=new Set(n.filter(a=>a[0]==="-"));if(t==="--version"||t==="-V")return e.out(`pip 24.0 from /usr/lib/python3/dist-packages/pip (python 3.12)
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
`),0;let o=()=>{if(e.venv){let a=re(e.vfs,e.who.home).find(i=>i.n===e.venv);return a?[[a.n,a.v],...(K[a.n]?.deps??[]).map(i=>{let l=i.split(/[<>=]/)[0];return[l,K[l].v.at(-1)]}),...a.inj.map(i=>[i.package,i.package_version])]:[]}return[["cryptography","41.0.7"],["pip","24.0"],["PyYAML","6.0.1"],["requests","2.31.0"],["setuptools","68.1.2"]]};if(t==="install"){if(!s.length)return e.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;if(!r.has("--break-system-packages")&&!e.sh.get("VIRTUAL_ENV")&&!e.venv)return e.err(Nn),e.sh.note("pip","refused"),1;for(let a of s){let i=ye(a),l=i&&K[i.n],c=l&&se(l,i);if(!c)return e.err(`ERROR: Could not find a version that satisfies the requirement ${a} (from versions: ${l?ve(l.v).join(", "):"none"})
ERROR: No matching distribution found for ${a}
`),1;e.out(`Collecting ${a}
  Downloading ${je(i.n,c)} (41 kB)
Installing collected packages: ${i.n}
Successfully installed ${i.n}-${c}
`)}return e.sh.note("pip",r.has("--break-system-packages")?"forced":"installed"),0}if(t==="index"){if(s[0]!=="versions"||!s[1])return e.err(`ERROR: Need an action (versions) to perform.
`),1;let a=K[Z(s[1])];if(e.err(`WARNING: pip index is currently an experimental command. It may be removed/changed in a future release without prior warning.
`),!a)return e.err(`ERROR: No matching distribution found for ${s[1]}
`),1;let i=ve(a.v).reverse();return e.out(`${Z(s[1])} (${i[0]})
Available versions: ${i.join(", ")}
`),0}if(t==="download"){for(let a of s){let i=ye(a),l=i&&K[i.n],c=l&&se(l,i);if(!c)return e.err(`ERROR: No matching distribution found for ${a}
`),1;e.vfs.write(e.abs(je(i.n,c)),dr(i.n,c),e.who,{bin:!0}),e.out(`Collecting ${a}
  Downloading ${je(i.n,c)} (41 kB)
Saved ./${je(i.n,c)}
Successfully downloaded ${i.n}
`)}return 0}if(t==="hash"){let a=e.input(s);if(a.bad)return 1;for(let i of a)e.out(`${i.name}:
--hash=sha256:${O(A(P(i.text)))}
`);return 0}if(t==="list"){let a=o(),i=Math.max(7,...a.map(l=>l[0].length));return e.out(`${"Package".padEnd(i)} Version
${"-".repeat(i)} -------
${a.map(([l,c])=>`${l.padEnd(i)} ${c}
`).join("")}`),0}if(t==="freeze")return e.out(o().filter(([a])=>!["pip","setuptools"].includes(a)).map(([a,i])=>`${a}==${i}
`).join("")),0;if(t==="show"){for(let a of s){let i=o().find(c=>Z(c[0])===Z(a));if(!i)return e.err(`WARNING: Package(s) not found: ${a}
`),1;let l=K[Z(a)];e.out(`Name: ${i[0]}
Version: ${i[1]}
Summary: ${l?.sum??""}
Home-page: ${l?.home??""}
Author: ${l?.by??""}
License: ${l?.lic??""}
Requires: ${(l?.deps??[]).map(c=>c.split(/[<>=]/)[0]).join(", ")}
`)}return 0}return t==="uninstall"?(e.err(Nn),1):(e.err(`ERROR: unknown command "${t}"
`),1)}var Fe=e=>({GOARCH:"amd64",GOBIN:e.sh.get("GOBIN")||"",GOMODCACHE:e.who.home+"/go/pkg/mod",GOOS:"linux",GOPATH:e.sh.get("GOPATH")||e.who.home+"/go",GOPROXY:"https://proxy.golang.org,direct",GOROOT:"/usr/lib/go-1.22",GOSUMDB:"sum.golang.org",GOVERSION:"go1.22.2"}),pr=(e,t)=>btoa(String.fromCharCode(...A(P(e+"@"+t)))),_e=e=>{let t=/^\x7fELF([\w-]+)@(v[\d.]+)#(\S+)$/.exec(e?.data??"");return t&&{app:t[1],v:t[2],mod:t[3]}};async function At(e){let[t,...n]=e.args;if(!t||t==="help")return e.err(`Go is a tool for managing Go source code.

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
`),0;let s=n.includes("-m"),r=0;for(let o of n.filter(a=>a[0]!=="-")){let a=e.vfs.tryGet(e.abs(o),{who:e.who});if(!a){e.err(`stat ${o}: no such file or directory
`),r=1;continue}let i=_e(a);if(!i){e.err(`${o}: could not read Go build info from ${o}: not a Go executable
`),r=1;continue}e.out(`${o}: go1.22.2
${s?`	path	${i.mod}
	mod	${i.mod}	${i.v}	h1:${pr(i.mod,i.v)}
	build	-buildmode=exe
	build	-compiler=gc
	build	CGO_ENABLED=1
	build	GOARCH=amd64
	build	GOOS=linux
`:""}`),e.sh.note("go-version-m",i.app)}return r}if(t==="env"){let s=Fe(e),r=n.filter(o=>o[0]!=="-");return e.out(r.length?r.map(o=>(s[o]??"")+`
`).join(""):Object.entries(s).map(([o,a])=>`${o}='${a}'
`).join("")),0}if(t==="install"){if(!n.length)return e.err(`go: go.mod file not found in current directory or any parent directory; see 'go help modules'
`),1;for(let s of n.filter(r=>r[0]!=="-")){let[r,o]=s.split("@");if(!o)return e.err(`go: 'go install' requires a version when current directory is not in a module
	Try 'go install ${r}@latest' to install the latest version
`),1;let a=de[r];if(!a)return e.err(`go: ${s}: unrecognized import path "${r}": https fetch: Get "https://${r}?go-get=1": dial tcp: lookup ${r.split("/")[0]}: no such host
`),1;let i=o==="latest"?ve(a.v).at(-1):a.v.includes(o)?o:null;if(!i)return e.err(`go: ${s}: ${r}@${o}: invalid version: unknown revision ${o}
`),1;e.err(`go: downloading ${r} ${i}
`),e.tty&&await e.wait(700);let l=Fe(e),c=l.GOBIN||l.GOPATH+"/bin";$e(e,c),$e(e,`${l.GOMODCACHE}/${r}@${i}`),e.vfs.write(`${c}/${a.app}`,`ELF${a.app}@${i}#${r}`,e.who,{bin:!0}),e.vfs.chmod(`${c}/${a.app}`,493,e.who),e.sh.note("go-installed",`${a.app} ${i}`)}return 0}if(t==="clean"){if(n.includes("-modcache")){let s=Fe(e).GOMODCACHE;e.vfs.exists(s)&&e.vfs.remove(s,e.who,{recursive:!0}),e.sh.note("go-clean")}else if(n.includes("-i")&&n.at(-1)!=="-i"){let s=`${Fe(e).GOPATH}/bin/${n.at(-1).split("/").pop()}`;e.vfs.exists(s)&&e.vfs.remove(s,e.who)}return 0}if(t==="list"){let s=/^(.*)@latest$/.exec(n.at(-1)??""),r=s&&de[s[1]],o=n.at(-1)?.replace(/@.*/,"");return n.includes("-versions")&&de[o]?(e.out(`${o} ${de[o].v.join(" ")}
`),0):r?(e.out(`${s[1]} ${r.v.at(-1)}
`),0):(e.err(`go: cannot find main module
`),1)}return e.err(`go ${t}: unknown command
Run 'go help' for usage.
`),2}var Ot=(e,t)=>{if(e.once)return e.once;let n=e.sh.find(e.name.includes("/")?e.name:t),s=n?.path&&e.vfs.tryGet(n.path);return/@v?([\d.]+)/.exec(s?.data??"")?.[1]??/^[\d.]+/.exec(e.vfs.sys?.pkgs?.[t]?.ver??"")?.[0]?.replace(/\.$/,"")??{keel:"1.4.2"}[t]??"2.3.1"},Mn={pipx:(e,t)=>{let[n,s]=t.split(/,\s*/),r=re(e.vfs,e.home??"/home/learner").find(o=>o.n===n.trim());return!!r&&(!s||r.v===s.trim())},nopipx:(e,t)=>!re(e.vfs,e.home??"/home/learner").some(n=>n.n===t.trim()),pinnedpipx:(e,t)=>{let n=re(e.vfs,e.home??"/home/learner").find(s=>s.n===t.trim());return!!n&&/==/.test(n.spec)},gobin:(e,t)=>{let[n,s]=t.split(/,\s*/),r=_e(e.vfs.tryGet(`${e.home??"/home/learner"}/go/bin/${n.trim()}`));return!!r&&(!s||r.v===s.trim())}};var Ct=e=>O(e.slice().reverse()).toUpperCase(),jn=P("Ed"),fr=P("ED"),Pt=(e=j)=>{let t=e(8),n=ut(e);return{id:t,d:n.d,pub:n.pub}},We=e=>`untrusted comment: minisign public key ${Ct(e.id)}
${D(z(jn,e.id,e.pub))}
`,Rt=e=>D(z(jn,e.id,e.pub)),Nt=(e,t,n,s="signature from minisign secret key")=>{let r=Ie(e.d,ct(t),e.pub),o=Ie(e.d,z(r,P(n)),e.pub);return`untrusted comment: ${s}
${D(z(fr,e.id,r))}
trusted comment: ${n}
${D(o)}
`},Dn=e=>{let t=e.trim().split(`
`).at(-1).trim();try{let n=U(t);return n.length===42&&n[0]===69?{id:n.slice(2,10),pub:n.slice(10)}:null}catch{return null}};function ur(e,t,n){let s=t.split(`
`),r,o;try{r=U(s[1]??""),o=U(s[3]??"")}catch{return{e:"format"}}if(r.length!==74||o.length!==64||!/^untrusted comment: /.test(s[0])||!/^trusted comment: /.test(s[2]))return{e:"format"};let a=r.slice(2,10);if(!Vt(a,e.id))return{e:"key",id:a};let i=r.slice(10),l=r[1]===68;if(!Me(e.pub,l?ct(n):n,i))return{e:"sig"};let c=s[2].slice(17);return Me(e.pub,z(i,P(c)),o)?{ok:!0,tc:c}:{e:"comment"}}var pe=`Usage:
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
`,Gn=(e,t)=>A(z(t,P(e)));async function Fn(e){let t={},n=e.vfs,s="mpPsxct";for(let i=0;i<e.args.length;i++){let l=e.args[i];if(l==="--version"){t.v=1;continue}if(l[0]!=="-"||l.length<2)return e.err(pe),2;for(let c=1;c<l.length;c++){let p=l[c];if(s.includes(p)){if(t[p]=l.slice(c+1)||e.args[++i],t[p]===void 0)return e.err(`minisign: option requires an argument -- '${p}'
${pe}`),2;break}if(!"GSVRCWfHlqQov".includes(p))return e.err(`minisign: invalid option -- '${p}'
${pe}`),2;t[p]=1}}if(t.v)return e.out(`minisign 0.11
`),0;let r=e.abs(t.s??e.who.home+"/.minisign/minisign.key"),o=e.abs(t.p??"minisign.pub"),a=(i,l)=>{let c=n.tryGet(i,{who:e.who});return c?(n.read(i,e.who),F(c)):(e.err(`${l}: No such file or directory
`),null)};if(t.G){if(!t.f&&n.exists(r))return e.err(`Key generation aborted:
${t.s??r} already exists.

If you really want to overwrite the existing key pair, add the -f switch to
force this operation.
`),1;let i=null;if(!t.W){e.out(`Please enter a password to protect the secret key.

`);let p=await e.term.ask("Password: ",{secret:!0}),m=await e.term.ask("Password (one more time): ",{secret:!0});if(p!==m)return e.err(`Passwords don't match
`),1;e.out(`Deriving a key from the password in order to encrypt the secret key... done

`);let g=j(16);i=[D(g),Gn(p,g)]}let l=Pt(),c=r.slice(0,r.lastIndexOf("/"));return n.exists(c)||n.mkdir(c,e.who,{parents:!0,mode:448}),n.write(r,`untrusted comment: minisign encrypted secret key
${btoa(JSON.stringify({sim:1,id:D(l.id),salt:i?.[0],d:D(i?lt(l.d,i[1]):l.d),chk:O(A(l.pub)).slice(0,8)}))}
`,e.who),n.chmod(r,384,e.who),n.write(o,We(l),e.who),e.out(`The secret key was saved as ${t.s??r} - Keep it secret!
The public key was saved as ${t.p??"minisign.pub"} - That one can be public.

Files signed using this key pair can be verified with the following command:

minisign -Vm <file> -P ${Rt(l)}
`),e.sh.note("minisign","key"),0}if(t.S||t.R){let i=a(r,t.s??r);if(!i)return 1;let l;try{l=JSON.parse(atob(new TextDecoder().decode(i).split(`
`)[1]))}catch{return e.err(`Error while loading the secret key file
`),1}let c=U(l.d);if(l.salt){let g=await e.term.ask("Password: ",{secret:!0});if(e.out(`Deriving a key from the password and decrypting the secret key... done

`),c=lt(c,Gn(g,U(l.salt))),O(A(ft(c))).slice(0,8)!==l.chk)return e.err(`Wrong password for that key
`),1}let p={id:U(l.id),d:c,pub:ft(c)};if(t.R)return n.write(o,We(p),e.who),0;if(!t.m)return e.err(pe),2;let m=a(e.abs(t.m),t.m);return m?(n.write(e.abs(t.x??t.m+".minisig"),Nt(p,m,t.t??`timestamp:${Math.floor(e.sh.now()/1e3)}	file:${t.m.split("/").pop()}	hashed`,t.c),e.who),e.sh.note("minisign","signed"),0):1}if(t.V){if(!t.m)return e.err(pe),2;let i;if(t.P)i=Dn(t.P);else{let g=a(o,t.p??"minisign.pub");if(!g)return 2;i=Dn(new TextDecoder().decode(g))}if(!i)return e.err(`base64 conversion failed - was an actual public key given?
`),2;let l=t.x??t.m+".minisig",c=a(e.abs(l),l);if(!c)return 2;let p=a(e.abs(t.m),t.m);if(!p)return 2;let m=ur(i,new TextDecoder().decode(c),p);return m.ok?(t.Q?e.out(m.tc+`
`):t.q||e.out(`Signature and comment signature verified
Trusted comment: ${m.tc}
`),e.sh.note("minisign-ok",e.abs(t.m)),0):(m.e==="key"?e.err(`Signature key id in ${l} is ${Ct(m.id)}
but the key id in the public key is ${Ct(i.id)}
`):t.q||e.err({sig:`Signature verification failed
`,comment:`Comment signature verification failed
`,format:`Untrusted signature comment should start with "untrusted comment: "
`}[m.e]),e.sh.note("minisign-bad",e.abs(t.m)),m.e==="format"?2:1)}return e.err(pe),2}var Wn=(e,t)=>{try{return JSON.parse(e.tryGet(t+"/.gnupg/pubring.kbx")?.data.slice(4)??"[]")}catch{return[]}},Bn=(e,t,n)=>Wn(e,t).find(s=>s.uids?.some(r=>r.toLowerCase().includes(String(n).toLowerCase()))||s.fpr?.endsWith(String(n).replace(/\s|^0x/g,"").toUpperCase())),Be="\fTB",Hn=e=>Qt("sha256",z(ie(e.pub),P("pass")),P("toolbox"),P(e.fpr),32),Kn=(e,t)=>{let n=j(12);return Be+M(z(ie(e.fpr).slice(-8),n,ne(Hn(e),n,P(t))))},ke=(e,t,n)=>{if(!M(n).startsWith(Be))return{e:"format"};let r=n.slice(Be.length),o=Array.from(r.slice(0,8),i=>i.toString(16).padStart(2,"0")).join("").toUpperCase(),a=Wn(e,t).find(i=>i.fpr.endsWith(o));return a?.d?{t:new TextDecoder().decode(ne(Hn(a),r.slice(8,20),r.slice(20))),k:a}:{e:"nokey",id:o}},qn=e=>String(e?.data??"").startsWith(Be),mr=e=>`gpg: decryption failed: No secret key
`,Vn=Array.from({length:94},(e,t)=>String.fromCharCode(33+t)),Un=Vn.filter(e=>/[A-Za-z0-9]/.test(e)),zn=(e,t)=>{let n="";for(;n.length<e;)for(let s of j(e))s<256-256%t.length&&n.length<e&&(n+=t[s%t.length]);return n};async function Yn(e){let t=e.vfs,n=e.who,s=e.sh.get("PASSWORD_STORE_DIR")||n.home+"/.password-store",r=h=>/(^|\/)\.\.(\/|$)/.test(h),o=h=>`${s}/${h}.gpg`,[a,...i]=e.args,l=h=>{let w=`${s}/${h}`;for(;w.length>=s.length;){w=w.slice(0,w.lastIndexOf("/"));let d=t.tryGet(w+"/.gpg-id")?.data;if(d)return d.trim().split(`
`);if(w===s)break}return t.tryGet(s+"/.gpg-id")?.data.trim().split(`
`)??null};a===void 0?a="ls":["init","ls","list","show","find","search","grep","insert","add","edit","generate","rm","remove","delete","mv","rename","cp","copy","git","help","version","--help","--version","-h"].includes(a)||(i=[a,...i],a="show");let p=(h,w="",d=[])=>{let f=[...h.c].filter(([b])=>b[0]!=="."&&(b.endsWith(".gpg")||h.c.get(b).t==="d")).sort((b,v)=>b[0]<v[0]?-1:1);return f.forEach(([b,v],k)=>{let S=k===f.length-1;d.push(`${w}${S?"└── ":"├── "}${v.t==="d"?e.tty?`\x1B[1;34m${b}\x1B[0m`:b:b.replace(/\.gpg$/,"")}`),v.t==="d"&&p(v,w+(S?"    ":"│   "),d)}),d},m=(h,w)=>{let d=l(h);if(!d)return e.err(`Error: You must run:
    pass init your-gpg-id
before you may use the password store.
`),1;let f=Bn(t,n.home,d[0]);if(!f)return e.err(`gpg: ${d[0]}: skipped: No public key
gpg: [stdin]: encryption failed: No public key
Password encryption aborted.
`),1;let b=o(h).slice(0,o(h).lastIndexOf("/"));return t.exists(b)||(t.mkdir(b,n,{parents:!0,mode:448}),e.out(`mkdir: created directory '${b}'
`)),t.write(o(h),Kn(f,w.endsWith(`
`)?w:w+`
`),n,{bin:!0}),t.chmod(o(h),384,n),e.sh.note("pass-saved",h),u(`Add given password for ${h} to store.`),0},g=h=>{let w=t.tryGet(o(h));if(!w)return null;let d=ke(t,n.home,F(w));if(d.e){e.err(mr(d.id));return}return d.t},u=()=>{},y=(h,w)=>{let[d,f]=H({...e,name:"pass",args:i},h,w);return i=f,d};switch(a){case"version":case"--version":return e.out(`============================================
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
`),0;case"init":{let h=y("p:",{"path:":"p"});if(!i.length)return e.err(`Usage: pass init [--path=subfolder,-p subfolder] gpg-id...
`),1;let w=h.p?`${s}/${h.p}`:s;return t.exists(w)||(t.mkdir(w,n,{parents:!0,mode:448}),e.out(`mkdir: created directory '${w}/'
`)),t.write(w+"/.gpg-id",i.join(`
`)+`
`,n),t.chmod(w+"/.gpg-id",384,n),e.out(`Password store initialized for ${i.join(", ")}
`),e.sh.note("pass","init"),0}case"ls":case"list":case"show":{let h=null,w=y("cq",{clip:"c",qrcode:"q"});if(h=i[0],!t.exists(s))return e.err(`Error: password store is empty. Try "pass init".
`),1;if(h!==void 0&&r(h))return e.err(`Error: You've attempted to pass a sneaky path to pass. Go home.
`),1;if(h&&t.exists(o(h))){let f=g(h);return f==null?2:(w.c?(e.out(`Copied ${h} to clipboard. Will clear in 45 seconds.
`),e.sh.note("pass-clip",h)):e.out(f),e.sh.note("pass-shown",h),0)}let d=t.tryGet(h?`${s}/${h}`:s);return d?.t!=="d"?(e.err(`Error: ${h} is not in the password store.
`),1):(e.out(`${h?h.replace(/\/$/,""):"Password Store"}
${p(d).map(f=>f+`
`).join("")}`),0)}case"insert":case"add":{let h=y("emf",{echo:"e",multiline:"m",force:"f"}),w=i[0];if(!w||i.length>1)return e.err(`Usage: pass insert [--echo,-e | --multiline,-m] [--force,-f] pass-name
`),1;if(r(w))return e.err(`Error: You've attempted to pass a sneaky path to pass. Go home.
`),1;if(t.exists(o(w))&&!h.f&&!/^y/i.test(e.stdin!=null?"n":await e.term.ask(`An entry already exists for ${w}. Overwrite it? [y/N] `)))return 1;if(h.m){if(e.stdin!=null)return e.out(`Enter contents of ${w} and press Ctrl+D when finished:

`),m(w,e.stdin);e.out(`Enter contents of ${w} and press Ctrl+D when finished:

`);let b=[];for(;;){let v=await e.term.ask("",{eof:!0});if(v==null||b.length>200||(b.push(v),!e.term.full))break}return m(w,b.join(`
`))}if(e.stdin!=null)return m(w,e.stdin.split(`
`)[0]);if(h.e)return m(w,await e.term.ask(`Enter password for ${w}: `));let d=await e.term.ask(`Enter password for ${w}: `,{secret:!0}),f=await e.term.ask(`Retype password for ${w}: `,{secret:!0});return d!==f?(e.err(`Error: the entered passwords do not match.
`),1):m(w,d)}case"generate":{let h=y("ncfiq",{"no-symbols":"n",clip:"c",force:"f","in-place":"i"}),w=i[0],d=i[1]===void 0?25:+i[1];if(!w)return e.err(`Usage: pass generate [--no-symbols,-n] [--clip,-c] [--qrcode,-q] [--in-place,-i | --force,-f] pass-name [pass-length]
`),1;if(!/^\d+$/.test(i[1]??"25"))return e.err(`Error: pass-length "${i[1]}" must be a number.
`),1;if(!d||d>1e3)return e.err(`Error: pass-length must be greater than zero.
`),1;if(r(w))return e.err(`Error: You've attempted to pass a sneaky path to pass. Go home.
`),1;if(t.exists(o(w))&&!h.f&&!h.i&&!/^y/i.test(await e.term.ask(`An entry already exists for ${w}. Overwrite it? [y/N] `)))return 1;let f=zn(d,h.n?Un:Vn),b=f;if(h.i){let v=g(w);if(v==null)return 1;b=[f,...v.replace(/\n$/,"").split(`
`).slice(1)].join(`
`)}return m(w,b)?1:(e.sh.note("pass-generated",`${w} ${d}`),h.c?e.out(`Copied ${w} to clipboard. Will clear in 45 seconds.
`):e.out(`\x1B[1mThe generated password for \x1B[4m${w}\x1B[24m is:\x1B[0m
\x1B[1;33m${f}\x1B[0m
`),0)}case"rm":case"remove":case"delete":{let h=y("rf",{recursive:"r",force:"f"}),w=i[0];if(!w)return e.err(`Usage: pass rm [--recursive,-r] [--force,-f] pass-name
`),1;let d=t.exists(o(w))&&!w.endsWith("/"),f=d?o(w):`${s}/${w.replace(/\/$/,"")}`;return r(w)||!t.exists(f)?(e.err(`Error: ${w} is not in the password store.
`),1):!d&&!h.r?(e.err(`rm: cannot remove '${f}/': Is a directory
`),1):!h.f&&!/^y/i.test(await e.term.ask(`Are you sure you would like to delete ${w}? [y/N] `))?1:(t.remove(f,n,{recursive:!0}),e.out(`removed '${f}'
`),e.sh.note("pass-removed",w),0)}case"mv":case"rename":case"cp":case"copy":{y("f",{force:"f"});let[h,w]=i;if(!w)return e.err(`Usage: pass ${a} [--force,-f] old-path new-path
`),1;let d=t.exists(o(h)),f=d?o(h):`${s}/${h}`;if(!t.exists(f))return e.err(`Error: ${h} is not in the password store.
`),1;let b=d?t.tryGet(`${s}/${w}`)?.t==="d"||w.endsWith("/")?`${s}/${w.replace(/\/$/,"")}/${h.split("/").pop()}.gpg`:o(w):`${s}/${w}`,v=b.slice(0,b.lastIndexOf("/"));return t.exists(v)||t.mkdir(v,n,{parents:!0,mode:448}),a[0]==="c"?t.copy(f,b,n):t.move(f,b,n),e.out(`${a[0]==="c"?"":"renamed "}'${f}' -> '${b}'
`),0}case"find":case"search":{if(!i.length)return e.err(`Usage: pass find pass-names...
`),1;e.out(`Search Terms: ${i.join(",")}
`);let h=[];for(let w of t.exists(s)?t.descend(s,n):[])w.path.endsWith(".gpg")&&i.some(d=>w.path.slice(s.length).toLowerCase().includes(d.toLowerCase()))&&h.push(w.path.slice(s.length+1,-4));return e.out(h.map((w,d)=>`${d===h.length-1?"└── ":"├── "}${w}
`).join("")),0}case"grep":{if(!i.length)return e.err(`Usage: pass grep [GREPOPTIONS] search-string
`),1;let h;try{h=new RegExp(i.at(-1),i.includes("-i")?"i":"")}catch{return e.err(`grep: Invalid regular expression
`),2}for(let w of t.descend(s,n))if(w.path.endsWith(".gpg")){let f=(ke(t,n.home,F(w.node)).t??"").split(`
`).filter(b=>b&&h.test(b));f.length&&e.out(`\x1B[94m${w.path.slice(s.length+1,-4)}\x1B[0m:
${f.join(`
`)}
`)}return 0}case"edit":{let h=i[0];if(!h)return e.err(`Usage: pass edit pass-name
`),1;let w=t.exists(o(h))?g(h):"";if(w===void 0)return 2;let d=`/dev/shm/pass.${zn(8,Un)}`;t.put(d,{data:w,owner:n.name,mode:384}),await e.term.nano(d,d,e);let f=t.tryGet(d)?.data??w;return t.remove(d,null),f===w?(e.out(`Password unchanged.
`),0):m(h,f)}case"git":{if(!e.sh.cmds.git)return e.err(`Error: the password store is not a git repository. Try "pass git init".
`),1;let h=e.sh.cwd;e.sh.cwd=s;try{return await e.sh.cmds.git({...e,name:"git",args:i,abs:w=>e.sh.abs(w)})}finally{e.sh.cwd=h}}}return 1}function Jn(e,t){let n=e.vfs,s=e.home??"/home/learner",r=t.id??"learner@harbourline.lab",o=Bn(n,s,r);if(!o)return;let a=e.user??"learner";n.put(s+"/.password-store",{type:"d",owner:a,mode:448}),n.put(s+"/.password-store/.gpg-id",{data:r+`
`,owner:a,mode:384});for(let[i,l]of Object.entries(t.entries??{}))n.put(`${s}/.password-store/${i}.gpg`,{data:Kn(o,l.endsWith(`
`)?l:l+`
`),bin:!0,owner:a,mode:384})}var gr=(e,t,n=30,s=6,r="sha1")=>{let o=Math.floor(t/1e3/n),a=new Uint8Array(8),i=o;for(let m=7;m>=0;m--)a[m]=i&255,i=Math.floor(i/256);let l=Zt(r,e,a),c=l.at(-1)&15,p=(l[c]&127)<<24|l[c+1]<<16|l[c+2]<<8|l[c+3];return String(p%10**s).padStart(s,"0")};function Xn(e){let t=[];for(let l of e.args)l==="--totp"?t.push("-t"):/^--totp=/.test(l)?t.push("-t","--alg",l.slice(7)):t.push(l);let[n,s]=H({...e,args:t},"tbd:s:N:w:vV",{base32:"b","digits:":"d","time-step-size:":"s","now:":"N","alg:":"A",version:"V",verbose:"v",hotp:"h","window:":"w"});if(n.V)return e.out(`oathtool (OATH Toolkit) 2.6.11
`),0;if(!s.length)return e.err(`oathtool: missing KEY
Try 'oathtool --help' for more information.
`),1;let r=s[0]==="-"?(e.stdin??"").trim().split(`
`)[0]:s[0],o;try{if(o=n.b?Yt(r):ie(r),!o.length)throw 0}catch{return e.err(n.b?`oathtool: base32 decoding failed: Base32 string is invalid
`:`oathtool: hex decoding of secret key failed
`),1}let a=e.sh.now();if(!n.t)return e.err(`oathtool: this simulation knows only --totp
`),1;let i=+(n.w??0);for(let l=0;l<=i;l++)e.out(gr(o,a+l*1e3*+(n.s??30),+(n.s??30),+(n.d??6),(n.A??"sha1").toLowerCase())+`
`);return e.sh.note("totp",r),0}var wr=[["private-key",/-----BEGIN[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----[\s\S-]{64,}?-----END[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----/g,0],["gantry-access-key",/\b(GNTRY[A-Z0-9]{15})\b/g,1],["jwt",/\b(ey[a-zA-Z0-9]{17,}\.ey[a-zA-Z0-9/_-]{17,}\.[a-zA-Z0-9/_-]{10,})/g,1],["boatyard-pat",/\b(byp_[0-9a-zA-Z]{36})\b/g,1],["generic-api-key",/[\w.-]{0,50}?(?:access|auth|api|credential|creds|key|passw(?:or)?d|secret|token)[ \t\w.-]{0,20}["']?\s{0,3}(?:=|>|:{1,3}=|\|\||:|=>|\?=|,)[`'"\s=]{0,5}([\w.=-]{10,150}|[a-z0-9][a-z0-9+/]{11,}={0,3})(?=[`'"\s;]|\\[nr]|$)/gi,1]],br=e=>{let t={};for(let n of e)t[n]=(t[n]??0)+1;return Object.values(t).reduce((n,s)=>n-s/e.length*Math.log2(s/e.length),0)};function Zn(e){let t=[],n=[];for(let[s,r,o]of wr)for(let a of e.matchAll(r)){let i=a[o],l=br(i);if(s==="generic-api-key"&&(l<3.5||!/\d/.test(i)))continue;let c=a.index+a[0].indexOf(i);n.some(([p,m])=>c<m&&c+i.length>p)||(n.push([c,c+i.length]),t.push({id:s,match:a[0].trim(),s:i,e:l,line:e.slice(0,c).split(`
`).length}))}return t.sort((s,r)=>s.line-r.line)}function Qn(e){let t=[...e.args],n={v:!1,redact:!1},s=[],r=null,o=null;for(let w=0;w<t.length;w++){let d=t[w];if(d==="-v"||d==="--verbose")n.v=!0;else if(/^--redact/.test(d))n.redact=!0;else if(d==="--no-banner")n.nb=!0;else if(d==="--no-git")n.ng=!0;else if(/^(-s|--source|-r|--report-path|-f|--report-format|--exit-code|-b|--baseline-path|-c|--config)$/.test(d)){let f=t[++w];/^-(r|-report-path)$/.test(d)?r=f:/^-(s|-source)$/.test(d)?o=f:d==="--exit-code"&&(n.code=+f)}else if(/^--(source|report-path|exit-code)=/.test(d)){let[f,b]=d.slice(2).split("=");f==="source"?o=b:f==="report-path"?r=b:n.code=+b}else s.push(d)}let a=s.shift();if(!a||a==="help"||t.includes("--help"))return e.out(`Gitleaks scans code, past or present, for secrets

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
`),0;if(a==="version")return e.out(`8.24.0
`),0;if(!["dir","file","directory","detect","stdin","git","protect"].includes(a))return e.err(`Error: unknown command "${a}" for "gitleaks"
Run 'gitleaks --help' for usage.
`),1;if(a==="git")return e.err(`Error: this simulation scans files. For the history of a repository, see module 26. Try: gitleaks dir
`),1;let i=o??s[0]??".",l=[],c=0,p=e.vfs;if(a==="stdin")l.push(["",e.stdin??""]);else{let w=e.abs(i);if(!p.exists(w))return e.err(`${C("%-I:%M%p",e.sh.now())} FTL stat ${i}: no such file or directory
`),1;let d=p.get(w).t==="f";for(let f of p.descend(w,e.who))f.node.t==="f"&&!f.node.bin&&!/\/\.git\//.test(f.path)&&l.push([d?i:`${i.replace(/\/$/,"")}${f.path.slice(w.length)}`.replace(/^\.\//,""),String(f.node.data)])}let m=[i==="."?".gitleaksignore":i+"/.gitleaksignore",".gitleaksignore"].map(w=>p.tryGet(e.abs(w))?.data).find(w=>w!=null)??"",g=new Set(m.split(`
`).map(w=>w.replace(/#.*/,"").trim()).filter(Boolean)),u=[];for(let[w,d]of l){c+=d.length;for(let f of Zn(d)){if(d.split(`
`)[f.line-1]?.includes("gitleaks:allow"))continue;let b=`${w}:${f.id}:${f.line}`;g.has(b)||u.push({...f,n:w,fp:b})}}let y=(w,d)=>n.redact?w.replace(d.s,"REDACTED"):w;if(n.nb||e.err(`
    ○
    │╲
    │ ○
    ○ ░
    ░    gitleaks

`),n.v)for(let w of u)e.out(`Finding:     ${y(w.match,w)}
Secret:      ${y(w.s,w)}
RuleID:      ${w.id}
Entropy:     ${w.e.toFixed(6)}
File:        ${w.n}
Line:        ${w.line}
Fingerprint: ${w.fp}

`);let h=C("%-I:%M%p",e.sh.now());return e.err(`${h} INF scanned ~${c} bytes (${(c/1e3).toFixed(2)} KB) in ${(8+l.length*1.7).toFixed(1)}ms
${u.length?`${h} WRN leaks found: ${u.length}`:`${h} INF no leaks found`}
`),r&&p.write(e.abs(r),JSON.stringify(u.map(w=>({RuleID:w.id,StartLine:w.line,File:w.n,Secret:n.redact?"REDACTED":w.s,Entropy:w.e,Fingerprint:w.fp})),null,1)+`
`,e.who),e.sh.note("gitleaks",u.length),u.length?n.code??1:0}var _n=(e,t)=>{let n=e.vfs.tryGet(`${e.home??"/home/learner"}/.password-store/${t}.gpg`);return n?ke(e.vfs,e.home??"/home/learner",F(n)).t??null:null},es={inpass:(e,t)=>_n(e,t.trim())!=null,passLike:(e,t)=>{let n=t.indexOf(","),s=t.slice(n+1).trim(),r=s.lastIndexOf("/"),o=_n(e,t.slice(0,n).trim());return o!=null&&new RegExp(s.slice(1,r),s.slice(r+1)).test(o)},keylocked:(e,t)=>{let n=/PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e.vfs.tryGet(t.trim())?.data??"");try{return!!JSON.parse(atob(n[1].replace(/\n/g,""))).lock}catch{return!1}},noleak:(e,t)=>{let n=e.vfs,s=t.trim();if(!n.exists(s))return!1;for(let r of n.descend(s,null))if(r.node.t==="f"&&!r.node.bin&&Zn(String(r.node.data)).length)return!1;return!0}};var Se=()=>["X5O!P%@AP[4","\\","PZX54(P^)7CC)7}$","EICAR-STAND","ARD-ANTIVI","RUS-TEST-","FILE!$","H+H*"].join(""),ts="7z¼¯'\0",xe=`
7-Zip 23.01 (x64) : Copyright (c) 1999-2023 Igor Pavlov : 2023-06-20
 64-bit locale=en_US.UTF-8 Threads:4 OPEN_MAX:1024

`,He=e=>`${e} bytes (${Math.max(1,Math.ceil(e/1024))} KiB)`,ns=(e,t)=>A(z(t,P(e))),Ke=(e,t)=>ne(e,new Uint8Array(12),t);function qe(e,t,n,s){let r=s??j(16),o=t===void 0?null:ns(t,r),a=e.map(p=>({n:p.n,s:p.b.length,m:p.m,d:p.dir||void 0,c:ln(p.b)})),i=z(...e.map(p=>p.b)),l=P(JSON.stringify(a)),c=JSON.stringify({enc:!!o,hide:!!(o&&n),salt:D(r),chk:o?O(A(o)).slice(0,8):"",nl:l.length});return ts+String.fromCharCode(c.length>>8,c.length&255)+M(P(c))+M(o&&n?Ke(o,l):l)+M(o?Ke(o,i):i)}function ce(e){if(!e.startsWith(ts))return null;try{let t=e.charCodeAt(8)*256+e.charCodeAt(9),n=JSON.parse(e.slice(10,10+t));return n.at=10+t,n}catch{return null}}function Ve(e,t){let n=ce(e);if(!n)return{e:"type"};let s=m=>Uint8Array.from(m,g=>g.charCodeAt(0)),r=n.enc&&t!==void 0?ns(t,U(n.salt)):null,o=!n.enc||r&&O(A(r)).slice(0,8)===n.chk;if(n.hide&&!o)return{e:"names",H:n};let a=s(e.slice(n.at,n.at+n.nl)),i=JSON.parse(new TextDecoder().decode(n.hide?Ke(r,a):a));if(!o)return{e:"data",H:n,files:i};let l=s(e.slice(n.at+n.nl)),c=n.enc?Ke(r,l):l,p=0;for(let m of i)m.b=c.slice(p,p+m.s),p+=m.s;return{H:n,files:i}}async function ss(e){let t=e.vfs,n={},s=[],r=!1;for(let f of e.args){if(f==="--"){r=!0;continue}if(!r&&/^-[a-z]/i.test(f))if(/^-p/.test(f))n.p=f.slice(2);else if(/^-mhe(=on|\+)?$/.test(f))n.hide=!0;else if(/^-mhe(=off|-)$/.test(f))n.hide=!1;else if(/^-o/.test(f))n.o=f.slice(2);else if(f==="-y")n.y=!0;else if(/^-t(7z|zip)$/i.test(f))n.t=f.slice(2).toLowerCase();else if(/^-(m|bd|bb|r|slt|sdel|ao|spf|ssc|bs)/.test(f))n[f.slice(1,4)]=!0;else return e.out(xe),e.err(`

Command Line Error:
Unknown switch:
${f}
`),7;else s.push(f)}let[o,a,...i]=s;if(!o||o==="h"||o==="--help")return e.out(xe+`Usage: 7z <command> [<switches>...] <archive_name> [<file_names>...] [@listfile]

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
`),0;if(!["a","l","t","x","e","d","u"].includes(o))return e.out(xe),e.err(`

Command Line Error:
Unsupported command:
${o}
`),7;if(!a)return e.out(xe),e.err(`

Command Line Error:
Cannot find archive name
`),7;let l=/\.\w+$/.test(a)?a:a+(n.t==="zip"?".zip":".7z"),c=e.abs(l),p=async()=>n.p===""&&(n.p=await e.term.ask(`
Enter password (will not be echoed):`,{secret:!0}),o==="a"&&await e.term.ask("Verify password (will not be echoed) :",{secret:!0})!==n.p)?(e.err(`

System ERROR:
E_ABORT : Passwords do not match
`),!1):!0;if(e.out(xe),o==="a"||o==="u"){if(!i.length)return e.err(`

Command Line Error:
Cannot find archive name
`),7;let f=[];for(let E of i){let T=e.abs(E);if(!t.exists(T))return e.err(`Scanning the drive:

ERROR: errno=2 : No such file or directory
${E}



System ERROR:
errno=2 : No such file or directory
`),2;let R=T.split("/").pop()||"";for(let _ of t.descend(T,e.who))_.node.t!=="l"&&(_.node.t==="f"&&t.read(_.path,e.who),f.push({n:R+_.path.slice(T.length),dir:_.node.t==="d",b:_.node.t==="f"?Uint8Array.from(F(_.node)):new Uint8Array,m:_.node.m}))}if(!await p())return 255;let b=f.filter(E=>!E.dir),v=b.reduce((E,T)=>E+T.b.length,0),k=t.tryGet(c),S=[];if(k){let E=Ve(k.data,n.p);if(E.e)return e.err(`Open archive: ${l}

ERROR: ${l} : Cannot open encrypted archive. Wrong password?

`),2;S=E.files.filter(T=>!f.some(R=>R.n===T.n))}let x=qe([...S,...f.map(E=>({...E}))],n.p,n.hide);return t.write(c,x,e.who,{bin:!0}),e.out(`Scanning the drive:
${f.length-b.length?`${f.length-b.length} folder${f.length-b.length>1?"s":""}, `:""}${b.length} file${b.length===1?"":"s"}, ${He(v)}

Creating archive: ${l}

Add new data to archive: ${b.length} file${b.length===1?"":"s"}, ${He(v)}


Files read from disk: ${b.length}
Archive size: ${He(x.length)}
Everything is Ok
`),e.sh.note("7z",n.p===void 0?"plain":"locked"),0}let m=t.tryGet(c,{who:e.who});if(!m)return e.err(`Scanning the drive for archives:

ERROR: errno=2 : No such file or directory
${l}



System ERROR:
errno=2 : No such file or directory
`),2;t.read(c,e.who);let g=m.data,u={l:"Listing",t:"Testing",x:"Extracting",e:"Extracting",d:"Updating"}[o];e.out(`Scanning the drive for archives:
1 file, ${He(g.length)}

${u} archive: ${l}
`);let y=ce(g);if(!y)return e.err(`

ERROR: ${l} : Cannot open the file as archive


Can't open as archive: 1
Files: 0
Size:       0
Compressed: 0
`),2;if(y.enc&&n.p===void 0&&(y.hide||o!=="l"))n.p=await e.term.ask(`
Enter password (will not be echoed):`,{secret:!0});else if(!await p())return 255;let h=Ve(g,n.p);if(h.e==="names")return e.err(`

ERROR: ${l} : Cannot open encrypted archive. Wrong password?


${o==="l"?`
Errors: 1
`:`Can't open as archive: 1
Files: 0
Size:       0
Compressed: 0
`}`),2;let w=h.files.filter(f=>!f.d),d=w.reduce((f,b)=>f+b.s,0);if(e.out(`
--
Path = ${l}
Type = 7z
Physical Size = ${g.length}
Headers Size = ${y.at+y.nl}
Method = LZMA2:12${y.enc?" 7zAES":""}
Solid = ${w.length>1?"+":"-"}
Blocks = 1

`),o==="l"){let f=`------------------- ----- ------------ ------------  ------------------------
`,b=v=>C("%F %T",v);return e.out(`   Date      Time    Attr         Size   Compressed  Name
${f}${h.files.map((v,k)=>`${b(v.m)} ${v.d?"D....":"....A"} ${String(v.s).padStart(12)} ${(k?"":String(g.length-y.at-y.nl)).padStart(12)}  ${v.n}
`).join("")}${f}${b(Math.max(...h.files.map(v=>v.m)))}       ${String(d).padStart(12)} ${String(g.length-y.at-y.nl).padStart(12)}  ${w.length} files
`),e.sh.note("7z","list"),0}if(h.e==="data")return e.err(w.map(f=>`ERROR: Data Error in encrypted file. Wrong password? : ${f.n}
`).join("")+`
Sub items Errors: ${w.length}

Archives with Errors: 1

Sub items Errors: ${w.length}
`),2;if(o==="d"){let f=h.files.filter(b=>!i.includes(b.n));return t.write(c,qe(f,y.enc?n.p:void 0,y.hide),e.who,{bin:!0}),e.out(`Everything is Ok
`),0}if(o!=="t"){let f=e.abs(n.o||".");for(let b of h.files){if(i.length&&!i.some(S=>b.n===S||b.n.startsWith(S+"/")))continue;let v=`${f}/${o==="e"?b.n.split("/").pop():b.n}`,k=b.d?v:v.slice(0,v.lastIndexOf("/"))||"/";if(!(b.d&&o==="e")&&(t.exists(k)||t.mkdir(k,e.who,{parents:!0}),!b.d)){if(t.exists(v)&&!n.y&&!n.ao){let x=await e.term.ask(`

Would you like to replace the existing file:
  Path:     ${v}
? (Y)es / (N)o / (A)lways / (S)kip all / A(u)to rename all / (Q)uit? `);if(!/^[ya]/i.test(x))continue}let S=!/[\x00-\x08\x0e-\x1f\x80-\xff]/.test(M(b.b));t.write(v,M(b.b),e.who,{bin:!S}),t.get(v).m=b.m}}e.sh.note("7z","extracted")}return e.out(`Everything is Ok

${w.length>1?`Files: ${w.length}
`:""}Size:       ${d}
Compressed: ${g.length}
`),0}var $r=(e,t)=>{let n=[],s=r=>{let o=e.vfs.tryGet(r);if(!o)return!1;if(o.t==="d"){for(let a of o.c.keys())s(`${r}/${a}`);return!0}for(let a of String(o.data).split(`
`)){let i=/^([0-9a-f]{32}|[0-9a-f]{40}|[0-9a-f]{64}):(\d+|\*):([^:\s]+)(:\d+)?\s*$/i.exec(a.trim());i&&n.push([i[1].toLowerCase(),i[2],i[3]])}return!0};return s(t)?n:null};async function rs(e){let t={d:[]},n=[];for(let g=0;g<e.args.length;g++){let u=e.args[g];if(u==="-r"||u==="--recursive")t.r=1;else if(u==="-i"||u==="--infected")t.i=1;else if(u==="--no-summary")t.n=1;else if(u==="-d"){if(e.args[g+1]===void 0)return e.err(`clamscan: option requires an argument -- 'd'
ERROR: Unknown option passed
ERROR: Can't parse command line options
`),2;t.d.push(e.args[++g])}else if(/^--database=/.test(u))t.d.push(u.slice(11));else if(/^--alert-encrypted(=yes)?$/.test(u))t.e=1;else if(/^--move=/.test(u))t.mv=u.slice(7);else if(u==="--remove"||u==="--remove=yes")t.rm=1;else{if(u==="--version"||u==="-V")return e.out(`ClamAV 1.5.5/27466/Tue Nov 17 09:32:11 2026
`),0;if(!/^--(max|quiet|bell|log)/.test(u)){if(u[0]==="-")return e.err(`clamscan: unrecognized option \`${u}'
ERROR: Unknown option passed
ERROR: Can't parse command line options
`),2;n.push(u)}}}let s=t.d.flatMap(g=>$r(e,e.abs(g))??[]);if(t.d.length&&t.d.some(g=>!e.vfs.exists(e.abs(g))))return e.err(`LibClamAV Error: cl_load(): Can't get status of ${t.d.find(g=>!e.vfs.exists(e.abs(g)))}
ERROR: No such file or directory
`),2;let r=!t.d.length,o=e.vfs,a=0,i=0,l=0,c=0,p=e.sh.now();r&&e.tty&&(e.out(`Loading:     8s, ETA:   0s [========================>]    8.72M/8.72M sigs
Compiling:   2s, ETA:   0s [========================>]       41/41 tasks

`),await e.wait(700));let m=(g,u,y)=>{a++;try{o.read(g,e.who)}catch{e.out(`${y}: Access denied
`);return}let h=F(u),w=M(h);c+=h.length;let d=null;if(r&&w.startsWith(Se())&&h.length<=128&&/^\s*$/.test(w.slice(68))&&(d="Eicar-Test-Signature"),!d&&s.length){let f={32:O(pt(h)),64:O(A(h))};d=s.find(([b,v])=>f[b.length]===b&&(v==="*"||+v===h.length))?.[2]+".UNOFFICIAL",/^undefined/.test(d)&&(d=null)}if(!d&&t.e&&ce(w)?.enc&&(d="Heuristics.Encrypted.7Zip"),!d&&r&&ce(w)&&!ce(w).enc&&Ve(w).files?.some(b=>M(b.b??[]).startsWith(Se()))&&(d="Eicar-Test-Signature"),!h.length){t.i||e.out(`${y}: Empty file
`);return}d?(l++,e.out(`${y}: ${d} FOUND
`),t.mv?(o.move(g,e.abs(t.mv)+"/"+g.split("/").pop(),e.who),e.out(`${y}: moved to '${t.mv}/${g.split("/").pop()}'
`)):t.rm&&(o.remove(g,e.who),e.out(`${y}: Removed.
`))):t.i||e.out(`${y}: OK
`)};for(let g of n.length?n:["."]){let u=e.abs(g),y=o.tryGet(u);if(!y){e.err(`${g}: No such file or directory
`);continue}if(y.t==="f"){m(u,y,g);continue}let h=(w,d,f)=>{i++;for(let[b,v]of[...d.c]){let k=w==="/"?"/"+b:w+"/"+b,S=(f.replace(/\/+$/,"")||(f?"":"."))+"/"+b;v.t==="f"?m(k,v,S):v.t==="d"&&t.r&&h(k,v,S)}};h(u,y,g)}if(!t.n){let g=C("%Y:%m:%d %H:%M:%S",p);e.out(`
----------- SCAN SUMMARY -----------
Known viruses: ${r?3628216:s.length}
Engine version: 1.5.5
Scanned directories: ${i}
Scanned files: ${a}
Infected files: ${l}
Data scanned: ${(c/1048576).toFixed(2)} MB
Data read: ${(c/1048576).toFixed(2)} MB (ratio 1.00:1)
Time: ${r?"10.482":"0.011"} sec (0 m ${r?10:0} s)
Start Date: ${g}
End Date:   ${C("%Y:%m:%d %H:%M:%S",p+(r?10482:11))}
`)}return e.sh.note("clamscan",l),l?1:0}function os(e){let t=e.args,n=t[0],s=t.slice(1);if(!["--md5","--sha256","--sha1"].includes(n))return e.err(`ERROR: this simulation knows sigtool --md5 FILE and sigtool --sha256 FILE
`),1;let r=s.map(a=>[a,e.vfs.tryGet(e.abs(a))]),o=0;for(let[a,i]of r){if(i?.t!=="f"){e.err(`ERROR: sigtool: ${a}: Can't open file
`),o=1;continue}let l=F(i);e.out(`${O(n==="--md5"?pt(l):A(l))}:${l.length}:${a.split("/").pop()}
`)}return o}var is={locked7z:(e,t)=>{let[n,s,r]=t.split(/,\s*/),o=e.vfs.tryGet(n),a=o?.t==="f"?Ve(o.data,s):null;return!!a?.files&&!a.e&&a.H.enc&&(!r||a.files.some(i=>new RegExp(r.slice(1,-1)).test(i.n)))},hides7z:(e,t)=>{let n=e.vfs.tryGet(t.trim());return!!(n?.t==="f"&&ce(n.data)?.hide)}};var Xe=e=>Uint8Array.from(e,t=>t.charCodeAt(0)),Je=()=>O(j(32)),Ae=(e,t)=>ne(e,new Uint8Array(12).fill(7),t),Te=(e,t)=>M(Ae(e,typeof t=="string"?P(t):t)),as=(e,t)=>Ae(e,Xe(t)),Mt=(e,t)=>en("sha256",e,t,60,32),Y=e=>e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(3)} KiB`:`${(e/1048576).toFixed(3)} MiB`,fe=e=>C("%F %T",e),Ye={r:"repo",repo:"repo",p:"password-file","password-file":"password-file","password-command":"password-command",tag:"tag",exclude:"exclude",e:"exclude",iexclude:"exclude","exclude-file":"exclude-file",host:"host",H:"host",target:"target",t:"target",include:"include",i:"include",path:"path","keep-last":"last",l:"last","keep-hourly":"hourly","keep-daily":"daily",d:"daily","keep-weekly":"weekly",w:"weekly","keep-monthly":"monthly",m:"monthly","keep-yearly":"yearly",y:"yearly","keep-tag":"ktag","keep-within":"within","files-from":"from","read-data-subset":"subset","repository-file":"repofile",mode:"mode",time:"time",parent:"parent"},ls={"dry-run":"dry",n:"dry",verbose:"v",v:"v",quiet:"q",q:"q",json:"json",prune:"prune","read-data":"read","no-lock":"nolock","one-file-system":"x",x:"x",compact:"compact",c:"compact",long:"long",l:"long",verify:"verify",version:"version",help:"help","exclude-caches":"q2","no-cache":"nc",latest:"latest",recursive:"rec","with-atime":"q2"};function ds(e,t,n,s,r,o,a){let i=a?A(P("master/"+a)):j(32),l=a?A(P("salt/"+a)).slice(0,16):j(16),c=a?O(A(P("id/"+a))):Je(),p=a?O(A(P("key/"+a))):Je(),m=(u,y,h={})=>s?e.write(u,y,s,h):e.put(u,{data:y,owner:h.owner??"learner",bin:h.bin}),g=u=>s?e.exists(u)||e.mkdir(u,s,{parents:!0,mode:448}):e.put(u,{type:"d",owner:"learner",mode:448});for(let u of["","/data","/index","/keys","/locks","/snapshots"])g(t+u);return m(`${t}/config`,Te(i,JSON.stringify({version:2,id:c,chunker_polynomial:"3da3358b4dc173"})),{bin:!0}),m(`${t}/keys/${p}`,JSON.stringify({created:C("%FT%T",o)+"Z",username:s?.name??"learner",hostname:r,kdf:"scrypt",N:32768,r:8,p:5,salt:D(l),data:D(Ae(Mt(n,l),new Uint8Array([...i,...A(i).slice(0,8)])))}),{}),c}var ue=class{constructor(t,n,s){Object.assign(this,{V:t,dir:n,who:s})}unlock(t){let n=this.V.tryGet(this.dir+"/keys");for(let[s,r]of n?.c??[])try{let o=JSON.parse(r.data),a=Ae(Mt(t,U(o.salt)),U(o.data)),i=a.slice(0,32);if(O(A(i).slice(0,8))===O(a.slice(32)))return this.master=i,this.kid=s,!0}catch{}return!1}put(t,n,s){this.V.exists(`${this.dir}/${t}`)||!this.who&&this.V.put(`${this.dir}/${t}`,{type:"d",owner:"learner",mode:448})||this.V.mkdir(`${this.dir}/${t}`,this.who,{parents:!0,mode:448});let r=`${this.dir}/${t}/${n}`;this.who?this.V.write(r,s,this.who,{bin:!0}):this.V.put(r,{data:s,bin:!0,owner:"learner"})}snaps(){return[...this.V.tryGet(this.dir+"/snapshots")?.c??[]].map(([t,n])=>{try{return{id:t,...JSON.parse(new TextDecoder().decode(as(this.master,n.data)))}}catch{return null}}).filter(Boolean).sort((t,n)=>t.time-n.time)}packs(){let t=[];for(let[,n]of this.V.tryGet(this.dir+"/data")?.c??[])for(let[s,r]of n.c??[])t.push([s,r]);return t}has(t){return!!this.V.tryGet(`${this.dir}/data/${t.slice(0,2)}/${t}`)}blob(t){let n=this.V.tryGet(`${this.dir}/data/${t.slice(0,2)}/${t}`);return n?as(this.master,n.data):null}add(t){let n=Te(this.master,t),s=O(A(Xe(n))),r=!this.has(s);return r&&this.put("data/"+s.slice(0,2),s,n),[s,r,n.length]}find(t,n={}){let s=this.snaps();if(n.host&&(s=s.filter(o=>o.host===n.host)),n.tag?.length&&(s=s.filter(o=>n.tag.some(a=>o.tags.includes(a)))),n.path?.length&&(s=s.filter(o=>o.paths.includes(n.path[0]))),t==="latest")return s.at(-1)??null;let r=s.filter(o=>o.id.startsWith(t));return r.length===1?r[0]:null}},Ee=e=>{let t=e[0]==="/",n=e.replace(/\/$/,"").replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*\*/g,"\0").replace(/\*/g,"[^/]*").replace(/\?/g,"[^/]").replace(/\0/g,".*");return new RegExp(t?`^${n}(/|$)`:`(^|/)${n}(/|$)`)};function ps(e,t,n,s,r){let o=[];for(let a of t){let i=l=>{if(n.some(p=>p.test(l)))return;let c=e.get(l,{follow:!1});if(c.t==="f"){if(!e.can(c,"r",s)){r(l);return}o.push({p:l,t:"f",b:F(c),mode:c.mode,u:c.u,g:c.g,m:c.m,bin:c.bin})}else if(c.t==="l")o.push({p:l,t:"l",target:c.target,mode:511,u:c.u,g:c.g,m:c.m});else{if(!e.can(c,"r",s)||!e.can(c,"x",s)){r(l);return}o.push({p:l,t:"d",mode:c.mode,u:c.u,g:c.g,m:c.m});for(let p of[...c.c.keys()].sort())i((l==="/"?"":l)+"/"+p)}};i(a)}return o}function kr(e,t,n,{ex:s=[],tags:r=[],host:o,now:a,who:i,user:l="learner",dry:c}){let p=[],m=ps(t,n,s,i,b=>p.push(b)),g=e.snaps().filter(b=>b.host===o&&b.paths.join()===n.join()).at(-1)??null,u=new Map((g?.tree??[]).map(b=>[b.p,b])),y={fn:0,fc:0,fu:0,dn:0,dc:0,du:0,add:0,size:0,n:0},h=[];for(let b of m){let v=u.get(b.p),k={p:b.p,t:b.t,mode:b.mode,u:b.u,g:b.g,m:b.m,bin:b.bin,target:b.target};if(b.t==="f"){let S=O(A(b.b));if(k.h=S,k.s=b.b.length,y.n++,y.size+=b.b.length,v&&v.h===S)k.k=v.k,y.fu++;else{let x=Te(e.master,b.b),E=O(A(Xe(x)));k.k=E,!e.has(E)&&!h.some(T=>T.k===E)&&(y.add+=x.length+41,c||e.add(b.b)),y[v?"fc":"fn"]++}}else b.t==="d"&&y[v?v.m!==b.m||v.mode!==b.mode?"dc":"du":"dn"]++;h.push(k)}(y.fn+y.fc+y.dn+y.dc||!g||g.tree.length!==h.length)&&(y.add+=380+90*y.dn);let d=Je(),f={time:a,host:o,user:l,tags:r,paths:n,tree:h};return c||e.put("snapshots",d,Te(e.master,JSON.stringify(f))),{sid:d,st:y,prev:g,denied:p}}function xr(e,t){let n=new Map,s=[...e].sort((i,l)=>l.time-i.time),r=(i,l)=>n.set(i,[...n.get(i)??[],l]);for(let i of s.slice(0,+(t.last??0)))r(i,"last snapshot");let o={hourly:"%F %H",daily:"%F",weekly:"%G-%V",monthly:"%Y-%m",yearly:"%Y"},a=i=>{let l=new Date(i),c=new Date(Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate()));c.setUTCDate(c.getUTCDate()+3-(c.getUTCDay()+6)%7);let p=new Date(Date.UTC(c.getUTCFullYear(),0,4));return`${c.getUTCFullYear()}-${1+Math.round((c-p)/6048e5)}`};for(let i of["hourly","daily","weekly","monthly","yearly"]){let l=+(t[i]??0),c=null;for(let p of s){if(l<=0)break;let m=i==="weekly"?a(p.time):C(o[i],p.time);(m!==c||p===s.at(-1))&&(r(p,`${i} snapshot`),c=m,l--)}}for(let i of t.ktag??[])for(let l of s)l.tags.includes(i)&&r(l,"tags");return n}var Lt=(e,t)=>{let n=e.map(l=>[l.id.slice(0,8),fe(l.time),l.host,l.tags.join(","),...t?[t.get(l)??[]]:[],l.paths]),s=["ID","Time","Host","Tags",...t?["Reasons"]:[],"Paths"],r=l=>Array.isArray(l)?l:[l],o=s.map((l,c)=>Math.max(l.length,c===2||c===3?10:0,...n.flatMap(p=>r(p[c]).map(m=>m.length)))),a=l=>l.map((c,p)=>p===l.length-1?c:c.padEnd(o[p])).join("  ").trimEnd(),i="-".repeat(o.reduce((l,c)=>l+c+2,0)-2);return`${a(s)}
${i}
${n.map(l=>{let c=Math.max(...l.map(p=>r(p).length));return Array.from({length:c},(p,m)=>a(l.map(g=>r(g)[m]??""))).join(`
`)}).join(`
`)}
${i}
${e.length} snapshots
`};async function cs(e){let t={exclude:[],tag:[],include:[],path:[]},n=[],s=e.args;for(let d=0;d<s.length;d++){let f=s[d];if(f==="--"){n.push(...s.slice(d+1));break}if(f[0]!=="-"||f==="-"){n.push(f);continue}let b=f.replace(/^--?/,""),v;f.startsWith("--")&&b.includes("=")&&(v=b.slice(b.indexOf("=")+1),b=b.slice(0,b.indexOf("="))),!f.startsWith("--")&&b.length>1&&Ye[b[0]]&&!Ye[b]&&(v=b.slice(1).replace(/^=/,""),b=b[0]);let k=n[0]==="ls"&&b==="l";if(Ye[b]&&!k){if(v??=s[++d],v===void 0)return e.err(`flag needs an argument: ${f}
`),1;let S=Ye[b];Array.isArray(t[S])?t[S].push(...S==="tag"?v.split(","):[v]):t[S]=v}else if(ls[b]||k)t[k?"long":ls[b]]=!0;else return e.err(`unknown ${f.startsWith("--")?"flag":"shorthand flag"}: ${f}
`),1}let[r,...o]=n;if(r==="version"||t.version)return e.out(`restic 0.16.4 compiled with go1.22.2 on linux/amd64
`),0;let a=["init","backup","snapshots","ls","restore","check","forget","prune","diff","find","stats","dump","key","cat","unlock","list","copy","mount","tag"];if(!r||r==="help"||t.help)return e.out(`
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
`),0;if(!a.includes(r))return e.err(`unknown command "${r}" for "restic"
`),1;if(["copy","mount","tag","cat","list"].includes(r))return e.err(`Fatal: restic ${r} is not part of this simulation
`),1;let i=t.repo??(t.repofile?e.vfs.read(e.abs(t.repofile),e.who).trim():e.sh.get("RESTIC_REPOSITORY"));if(!i)return e.err(`Fatal: Please specify repository location (-r or --repository-file)
`),1;let l=e.vfs,c=e.who,p,m=/^sftp:(?:\/\/)?([^:/]+)[:/](.*)$/.exec(i);if(m){let d=await sn(e,m[1],{quiet:!0});if(!d)return e.err(`Fatal: unable to open repository at ${i}: unable to start the sftp session, error: EOF
`),1;l=d.R.vfs,c={name:d.u,...d.R.users[d.u]},p=Ne(m[2]||".",c.home)}else{if(/^(rest|s3|b2|azure|gs|swift|rclone):/.test(i))return e.err(`Fatal: unable to open repository at ${i}: this simulation knows folders and sftp:
`),1;p=e.abs(i.replace(/^local:/,""))}let g=async d=>{if(t["password-file"])try{return e.vfs.read(e.abs(t["password-file"]),e.who).trim()}catch{return e.err(`Fatal: Resolving password failed: ${t["password-file"]} does not exist
`),null}let f=t["password-command"]??e.sh.get("RESTIC_PASSWORD_COMMAND");if(f){let k="",S=await e.sh.exec(Le(f),{in:"",out:x=>{k+=x},err:e.err,tty:!1,sub:!0});return S?(e.err(`Fatal: Resolving password failed: exit status ${S}
`),null):k.trim().split(`
`)[0]}let b=e.sh.get("RESTIC_PASSWORD_FILE");if(b)try{return e.vfs.read(e.abs(b),e.who).trim()}catch{return e.err(`Fatal: Resolving password failed: ${b} does not exist
`),null}if(e.sh.get("RESTIC_PASSWORD"))return e.sh.get("RESTIC_PASSWORD");let v=await e.term.ask(d?"enter password for new repository: ":"enter password for repository: ",{secret:!0});return d&&v!==await e.term.ask("enter password again: ",{secret:!0})?(e.err(`Fatal: passwords do not match
`),null):v||(e.err(`Fatal: an empty password is not a password
`),null)};if(r==="init"){if(l.exists(p+"/config"))return e.err(`Fatal: create repository at ${i} failed: config file already exists
`),1;let d=await g(!0);if(d==null)return 1;let f=ds(l,p,d,c,e.sh.host,e.sh.now());return e.out(`created restic repository ${f.slice(0,10)} at ${i}

Please note that knowledge of your password is required to access
the repository. Losing your password means that your data is
irrecoverably lost.
`),e.sh.note("restic","init"),0}if(!l.exists(p+"/config"))return e.err(`Fatal: unable to open config file: ${m?"Lstat: file does not exist":`stat ${i}/config: no such file or directory`}
Is there a repository at the following location?
${i}
`),1;let u=await g(!1);if(u==null)return 1;let y=new ue(l,p,c);if(!y.unlock(u))return e.err(`Fatal: wrong password or no key found
`),1;let h=d=>{let f=y.find(d,t);return f||e.err(d==="latest"?`Fatal: failed to find snapshot: no snapshot found
`:`Fatal: failed to find snapshot: no matching ID found for prefix "${d}"
`),f};e.tty&&await e.wait(120);let w=d=>{t.q||e.out(d)};switch(r){case"backup":{if(t.from&&o.push(...e.vfs.read(e.abs(t.from),e.who).split(`
`).filter(x=>x.trim())),!o.length)return e.err(`Fatal: nothing to backup, please specify target files/dirs
`),1;let d=[];for(let x of o){let E=e.abs(x);e.vfs.exists(E)?d.push(E):e.err(`${E} does not exist, skipping
`)}if(!d.length)return e.err(`Fatal: all target directories/files do not exist
`),1;let f=[...t.exclude];t["exclude-file"]&&f.push(...e.vfs.read(e.abs(t["exclude-file"]),e.who).split(`
`).map(x=>x.trim()).filter(x=>x&&x[0]!=="#"));let b=f.map(x=>Ee(x.replace(/^~(?=\/)/,e.who.home)));m||b.push(Ee(p));let v=kr(y,e.vfs,d.sort(),{ex:b,tags:t.tag,host:t.host??e.sh.host,now:e.sh.now(),who:e.who,user:e.who.name,dry:t.dry});for(let x of v.denied)e.err(`error: open ${x}: permission denied
`);let k=v.st;e.tty&&await e.wait(500);let S=x=>String(x).padStart(5);return w(`${v.prev?`using parent snapshot ${v.prev.id.slice(0,8)}`:"no parent snapshot found, will read all files"}

Files:       ${S(k.fn)} new, ${S(k.fc)} changed, ${S(k.fu)} unmodified
Dirs:        ${S(k.dn)} new, ${S(k.dc)} changed, ${S(k.du)} unmodified
${t.dry?"Would add":"Added"} to the repository: ${k.add?`${Y(k.add)} (${Y(Math.round(k.add*.61))} stored)`:"0 B   (0 B   stored)"}

processed ${k.n} files, ${Y(k.size)} in 0:0${Math.min(9,1+Math.floor(k.n/40))}
${t.dry?"":`snapshot ${v.sid.slice(0,8)} saved
`}`),v.denied.length&&e.err(`Warning: at least one source file could not be read
`),t.dry||e.sh.note("restic","backup"),v.denied.length?3:0}case"snapshots":{let d=y.snaps();return o.length&&(d=d.filter(f=>o.some(b=>f.id.startsWith(b)||b==="latest"&&f===d.at(-1)))),t.host&&(d=d.filter(f=>f.host===t.host)),t.tag.length&&(d=d.filter(f=>t.tag.some(b=>f.tags.includes(b)))),t.latest&&(d=d.slice(-1)),e.sh.note("restic","snapshots"),t.json?(e.out(JSON.stringify(d.map(f=>({time:C("%FT%TZ",f.time),tree:O(A(P(JSON.stringify(f.tree)))),paths:f.paths,hostname:f.host,username:f.user,tags:f.tags.length?f.tags:void 0,id:f.id,short_id:f.id.slice(0,8)})))+`
`),0):(e.out(d.length?Lt(d):""),0)}case"ls":{let d=h(o[0]??"latest");if(!d)return 1;let f=o.slice(1);e.out(`snapshot ${d.id.slice(0,8)} of [${d.paths.join(" ")}] filtered by [${f.join(" ")}] at ${fe(d.time)}.000000000 +0000 UTC):
`);let b=new Set,v=k=>e.out(t.long?`${_t({...k,t:k.t}).padEnd(10)} ${String(1e3).padStart(5)} ${String(1e3).padStart(5)} ${String(k.s??0).padStart(6)} ${fe(k.m)} ${k.p}${k.target?" -> "+k.target:""}
`:k.p+`
`);for(let k of d.tree){let S=[],x=ee(k.p);for(;x!=="/"&&!b.has(x)&&!d.tree.some(E=>E.p===x);)S.unshift(x),b.add(x),x=ee(x);if(!f.length)for(let E of S)v({p:E,t:"d",mode:493,m:d.time});(!f.length||f.some(E=>k.p===E||k.p.startsWith(E.replace(/\/$/,"")+"/")))&&v(k)}return e.sh.note("restic","ls"),0}case"restore":{if(!o[0])return e.err(`Fatal: no snapshot ID specified
`),1;if(!t.target)return e.err(`Fatal: please specify a directory to restore to (--target)
`),1;let[d,f]=o[0].split(":"),b=h(d);if(!b)return 1;let v=e.abs(t.target==="/"?"/":t.target),k=t.include.map(Ee),S=t.exclude.map(Ee),x=0,E=0,T=0;w(`restoring <Snapshot ${b.id.slice(0,8)} of [${b.paths.join(" ")}] at ${fe(b.time)}.000000000 +0000 UTC by ${b.user}@${b.host}> to ${v}
`);let R=f?f.replace(/\/$/,""):"",_=e.who.name==="root",rt=new Set;for(let N of b.tree){if(R&&!(N.p===R||N.p.startsWith(R+"/"))||k.length&&!k.some(W=>W.test(N.p))||S.some(W=>W.test(N.p)))continue;let q=Ne((v==="/"?"":v)+"/"+N.p.slice(R.length),"/");try{let W=N.t==="d"?q:ee(q);if(!e.vfs.exists(W)){let V=W,oe=[];for(;!e.vfs.exists(V);)oe.push(V),V=ee(V);e.vfs.mkdir(W,e.who,{parents:!0}),oe.forEach(Ys=>rt.add(Ys))}if(N.t==="f"){let V=y.blob(N.k);if(!V||O(A(V))!==N.h){e.err(`ignoring error for ${N.p}: ciphertext verification failed
`),T++;continue}e.vfs.write(q,M(V).match(/[\x80-\xff]/)&&!N.bin?new TextDecoder().decode(V):M(V),e.who,{bin:!!N.bin}),E+=V.length;let oe=e.vfs.get(q);oe.mode=N.mode,_&&e.sh.users[N.u]&&(oe.u=N.u,oe.g=N.g)}else N.t==="l"&&(e.vfs.tryGet(q,{follow:!1})||e.vfs.link(N.target,q,e.who));x++}catch(W){e.err(`ignoring error for ${N.p}: ${W.message}
`),T++}}for(let N of[...b.tree].reverse()){let q=Ne((v==="/"?"":v)+"/"+N.p.slice(R.length),"/"),W=e.vfs.tryGet(q,{follow:!1});W&&N.t!=="l"&&(W.m=N.m,N.t==="d"&&(W.mode=N.mode))}return e.tty&&await e.wait(400),w(`Summary: Restored ${x+0} files/dirs (${Y(E)}) in 0:01
`),T?e.err(`Fatal: There were ${T} errors
`):e.sh.note("restored",v),T?1:0}case"check":{let d=t.read||t.subset;w(`using temporary cache in /tmp/restic-check-cache-${1e6+Math.floor(Math.random()*9e6)}
create exclusive lock for repository
load indexes
check all packs
`);let f=y.snaps(),b=[],v=new Set(f.flatMap(k=>k.tree.map(S=>S.k).filter(Boolean)));for(let k of v)y.has(k)||b.push(`pack ${k.slice(0,8)}: does not exist`);for(let k of b)e.err(k+`
`);if(w(`check snapshots, trees and blobs
[0:00] 100.00%  ${f.length} / ${f.length} snapshots

`),d){let k=y.packs();w(`read all data
`),e.tty&&await e.wait(700);for(let[S,x]of k){let E=O(A(Xe(x.data)));E!==S&&(b.push(S),e.err(`Pack ID does not match, want ${S}, got ${E}
`))}w(`[0:00] 100.00%  ${k.length} / ${k.length} packs

`)}return e.sh.note("restic-check",`${d?"read":"fast"} ${b.length?"bad":"ok"}`),b.length?(e.err(`Fatal: repository contains errors
`),1):(w(`no errors were found
`),0)}case"forget":{let d=["last","hourly","daily","weekly","monthly","yearly"],f=y.snaps(),b=[];if(o.length)for(let v of o){let k=h(v);if(!k)return 1;b.push(k)}else{if(!d.some(S=>t[S])&&!t.ktag)return e.err(`Fatal: no policy was specified, no snapshots will be removed
`),1;t.ktag=t.ktag?[t.ktag]:[];let v=d.filter(S=>t[S]).map(S=>`${t[S]} ${S==="last"?"latest":S}`).join(", ");w(`Applying Policy: keep ${v} snapshots
`);let k={};for(let S of f)(!t.tag.length||t.tag.some(x=>S.tags.includes(x)))&&(!t.host||S.host===t.host)&&(k[S.host+"\0"+S.paths.join()]??=[]).push(S);for(let S of Object.values(k)){let x=xr(S,t),E=S.filter(R=>x.has(R)),T=S.filter(R=>!x.has(R));E.length&&w(`keep ${E.length} snapshots:
${Lt(E,x)}
`),T.length&&w(`remove ${T.length} snapshots:
${Lt(T)}
`),b.push(...T)}}if(t.dry)return b.length&&w(`Would have removed the following snapshots:
{${b.map(v=>v.id.slice(0,8)).join(" ")}}

`),0;for(let v of b)l.remove(`${p}/snapshots/${v.id}`,c);if(b.length&&w(`[0:00] 100.00%  ${b.length} / ${b.length} files deleted
`),e.sh.note("restic","forget"),!t.prune)return 0;b.length&&w(`
${b.length} snapshots have been removed, running prune
`)}case"prune":{let d=y.snaps(),f=new Set(d.flatMap(S=>S.tree.map(x=>x.k).filter(Boolean))),b=0,v=0,k=0;for(let[S,x]of y.packs())f.has(S)?k+=x.data.length:(b++,v+=x.data.length,l.remove(`${p}/data/${S.slice(0,2)}/${S}`,c));return w(`loading indexes...
loading all snapshots...
finding data that is still in use for ${d.length} snapshots
[0:00] 100.00%  ${d.length} / ${d.length} snapshots

searching used packs...
collecting packs for deletion and repacking


to repack:             0 blobs / 0 B
this removes:          0 blobs / 0 B
to delete:         ${String(b).padStart(5)} blobs / ${Y(v)}
total prune:       ${String(b).padStart(5)} blobs / ${Y(v)}
remaining:         ${String(f.size).padStart(5)} blobs / ${Y(k)}
unused size after prune: 0 B (0.00% of remaining size)

done
`),e.sh.note("restic","prune"),0}case"diff":{if(o.length!==2)return e.err(`Fatal: specify two snapshot IDs
`),1;let d=h(o[0]),f=d&&h(o[1]);if(!f)return 1;let b=new Map(d.tree.map(x=>[x.p,x])),v=new Map(f.tree.map(x=>[x.p,x])),k={n:0,r:0,c:0,dn:0,dr:0,add:0,rem:0},S=[];for(let x of[...new Set([...b.keys(),...v.keys()])].sort()){let E=b.get(x),T=v.get(x),R=(E??T).t==="d"?"/":"";E?T?E.h!==T.h&&(S.push(`M    ${x}`),k.c++,k.add+=T.s,k.rem+=E.s):(S.push(`-    ${x}${R}`),R?k.dr++:k.r++,k.rem+=E.s??0):(S.push(`+    ${x}${R}`),R?k.dn++:k.n++,k.add+=T.s??0)}return e.out(`comparing snapshot ${d.id.slice(0,8)} to ${f.id.slice(0,8)}:

${S.map(x=>x+`
`).join("")}
Files:       ${String(k.n).padStart(5)} new, ${String(k.r).padStart(5)} removed, ${String(k.c).padStart(5)} changed
Dirs:        ${String(k.dn).padStart(5)} new, ${String(k.dr).padStart(5)} removed
Others:          0 new,     0 removed
Data Blobs:  ${String(k.n+k.c).padStart(5)} new, ${String(k.r+k.c).padStart(5)} removed
  Added:   ${Y(k.add)}
  Removed: ${Y(k.rem)}
`),e.sh.note("restic","diff"),0}case"find":{if(!o.length)return e.err(`Fatal: wrong number of arguments
`),1;let d=!1,f=o.map(b=>new RegExp((b[0]==="/"?"^":"(^|/)")+b.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,"[^/]*").replace(/\?/g,".")+"$"));for(let b of y.snaps()){let v=b.tree.filter(k=>f.some(S=>S.test(k.p)));v.length&&(e.out(`${d?`
`:""}Found matching entries in snapshot ${b.id.slice(0,8)} from ${fe(b.time)}
${v.map(k=>k.p+`
`).join("")}`),d=!0)}return e.sh.note("restic","find"),0}case"dump":{let d=h(o[0]??"latest");if(!d)return 1;let f=d.tree.find(v=>v.p===o[1]);if(!f||f.t!=="f")return e.err(`Fatal: cannot dump file: path "${o[1]??""}" not found in snapshot
`),1;let b=y.blob(f.k);return e.out(f.bin?M(b):new TextDecoder().decode(b)),0}case"stats":{let d=y.snaps(),f=0,b=0;if(t.mode==="raw-data"){for(let[,v]of y.packs())f++,b+=v.data.length;e.out(`scanning...
Stats in raw-data mode:
     Snapshots processed:  ${d.length}
        Total Blob Count:  ${f}
              Total Size:  ${Y(b)}
`)}else{for(let v of d)for(let k of v.tree)f++,b+=k.s??0;e.out(`scanning...
Stats in restore-size mode:
     Snapshots processed:  ${d.length}
        Total File Count:  ${f}
              Total Size:  ${Y(b)}
`)}return 0}case"key":{let d=[...l.get(p+"/keys").c];if((o[0]??"list")==="list"){let f=d.map(([S,x])=>{let E=JSON.parse(x.data);return[(S===y.kid?"*":" ")+S.slice(0,8),E.username,E.hostname,E.created.replace("T"," ").replace("Z","")]}),b=[0,1,2,3].map(S=>Math.max([" ID","User","Host","Created"][S].length,...f.map(x=>x[S].length))),v=S=>S.map((x,E)=>x.padEnd(b[E])).join("  ").trimEnd(),k="-".repeat(b.reduce((S,x)=>S+x+2,0)-2);return e.out(`${v([" ID","User","Host","Created"])}
${k}
${f.map(v).join(`
`)}
${k}
`),0}if(o[0]==="add"||o[0]==="passwd"){let f=await e.term.ask("enter new password: ",{secret:!0}),b=await e.term.ask("enter password again: ",{secret:!0});if(f!==b||!f)return e.err(`Fatal: passwords do not match
`),1;let v=j(16),k=Je();return y.put("keys",k,JSON.stringify({created:C("%FT%T",e.sh.now())+"Z",username:e.who.name,hostname:e.sh.host,kdf:"scrypt",N:32768,r:8,p:5,salt:D(v),data:D(Ae(Mt(f,v),new Uint8Array([...y.master,...A(y.master).slice(0,8)])))})),l.get(`${p}/keys/${k}`).bin=!1,o[0]==="passwd"&&l.remove(`${p}/keys/${y.kid}`,c),e.out(`saved new key as <Key of ${e.who.name}@${e.sh.host}, created on ${fe(e.sh.now())}>
`),e.sh.note("restic-key",o[0]),0}if(o[0]==="remove"){let f=d.filter(([b])=>b.startsWith(o[1]??"?"));return f.length!==1?(e.err(`Fatal: no matching ID found for prefix "${o[1]??""}"
`),1):f[0][0]===y.kid?(e.err(`Fatal: refusing to remove key currently used to access repository
`),1):(l.remove(`${p}/keys/${f[0][0]}`,c),e.out(`removed key ${f[0][0]}
`),e.sh.note("restic-key","remove"),0)}return e.err(`Fatal: wrong number of arguments
`),1}case"unlock":return w(`successfully removed locks
`),0}return 1}function fs(e,t){let n=t.on?e.net.remote?.[t.on]:e;if(!n)return;let s=n.vfs,r=t.host??e.host;ds(s,t.path,t.pass,null,r,e.now()-(t.age??40)*864e5,t.path+r);let o=new ue(s,t.path,null);o.unlock(t.pass);let a=0;for(let i of t.snaps??[]){let l=Object.entries(i.files??{}).map(([w,d])=>({p:w,t:d})),c=[],p=i.paths??[...new Set(l.map(w=>ee(w.p)))],m=i.live?ps(e.vfs,p,(i.ex??[]).map(Ee),{name:"root",groups:["root"],uid:0},()=>{}):[],g=e.now()-i.ago*864e5,u=new Set,y=(w,d,f={})=>{let b=ee(w),v=[];for(;b!=="/"&&!u.has(b)&&p.some(S=>b===S||b.startsWith(S+"/"));)v.unshift(b),u.add(b),b=ee(b);for(let S of v)c.push({p:S,t:"d",mode:493,u:"learner",g:"learner",m:g});let[k]=o.add(d);c.push({p:w,t:"f",mode:f.mode??420,u:"learner",g:"learner",m:f.m??g-36e5,bin:f.bin,h:O(A(d)),k,s:d.length})};for(let w of m)w.t==="f"&&y(w.p,w.b,w);for(let w of l)y(w.p,P(w.t));let h=O(A(P(`snap/${t.path}/${a++}`)));o.put("snapshots",h,Te(o.master,JSON.stringify({time:g,host:i.host??r,user:"learner",tags:i.tags??[],paths:p,tree:c})))}if(t.rot){let[i,l]=o.packs().sort((p,m)=>m[1].data.length-p[1].data.length)[0],c=Math.floor(l.data.length/2);l.data=l.data.slice(0,c)+String.fromCharCode(l.data.charCodeAt(c)^1)+l.data.slice(c+1)}}var It=(e,t)=>{let[n,s]=t.includes(":/")?t.split(":"):[null,t],r=n?e.net.remote?.[n]:e;return r&&[r.vfs,s]},us={resticrepo:(e,t)=>{let n=It(e,t.trim());return!!n?.[0].exists(n[1]+"/config")},resticsnaps:(e,t)=>{let[n,s,r,o]=t.split(/,\s*|\s+/),a=It(e,n);if(!a)return!1;let i=new ue(...a);if(!i.unlock(s))return!1;let l=i.snaps().length;return{">=":l>=+o,"==":l===+o,"<=":l<=+o}[r]},resticLike:(e,t)=>{let n=t.indexOf(", /"),[s,r]=t.slice(0,n).split(/,\s*/),o=t.slice(n+2),a=o.lastIndexOf("/"),i=It(e,s);if(!i)return!1;let l=new ue(...i);if(!l.unlock(r))return!1;let c=l.snaps().at(-1);return!!c&&new RegExp(o.slice(1,a),o.slice(a+1)).test(`tags=${c.tags.join()} host=${c.host} files=${c.tree.filter(p=>p.t==="f").map(p=>p.p).join()},`)}};var hs=e=>e.split(".").reduce((t,n)=>t*256+ +n,0),Er=(e,t)=>{let[n,s=32]=t.split("/"),r=2**(32-s);return Math.floor(hs(e)/r)===Math.floor(hs(n)/r)},Tr=e=>{let t={},n=[],s=null;for(let r of String(e??"").split(`
`)){let o=r.replace(/#.*/,"").trim();if(!o)continue;if(/^\[interface\]$/i.test(o)){s=t;continue}if(/^\[peer\]$/i.test(o)){n.push(s={});continue}let a=/^(\w+)\s*=\s*(.*)$/.exec(o);if(!a||!s)return{bad:o};s[a[1].toLowerCase()]=s[a[1].toLowerCase()]?`${s[a[1].toLowerCase()]}, ${a[2]}`:a[2]}return{I:t,P:n}},Ce=class{constructor(t,n){this.m=t,this.o=n,this.home=n.home??"203.0.113.87",this.lan=n.lan??t.net?.ip??"192.168.1.23",this.T=(n.targets??[]).map(s=>({soft:60,hard:120,ports:{443:"https"},pages:{"/":200},...s,load:0,hurt:0,hist:[]})),this.log=[],this.up={},this.subs=new Set,this.blocked=new Set}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}find(t){return this.T.find(n=>n.host===t||n.ip===t||n.names?.includes(t))}route(t){let n=null;for(let[s,r]of Object.entries(this.up))for(let o of r.P)for(let a of(o.allowedips??"").split(/,\s*/).filter(Boolean))if(/^[\d.]+(\/\d+)?$/.test(a)&&Er(t,a)){let i=+(a.split("/")[1]??32);(!n||i>n.l)&&(n={l:i,dev:s,p:o,w:r})}return n}src(t){let n=this.route(t);return n?this.o.exits?.[n.p.endpoint?.split(":")[0]]??n.p.endpoint?.split(":")[0]??this.home:this.home}revive(t,n){t.dead&&(n||Date.now()-t.dead>12e3)&&(t.dead=!1,t.hurt=0,t.hist.push({t:this.m.now(),rate:0,ms:38,err:0}),this.tell())}hit(t,n,s,r,o=this.m.now()){let a=this.src(t.ip),l=!t.allow||t.allow.includes(a)?t.dead?503:t.pages[s]??t.pages[s.replace(/\/$/,"")]??404:0;return this.log.push({t:o,s:a,host:t.host,m:n,p:s,st:l,ua:r}),this.log.length>6e3&&this.log.splice(0,1500),l}},ms=e=>{try{return D(on(U(e),an))}catch{return"(none)"}},bs=e=>e.who.name==="root",Ar=(e,t)=>t.includes("/")?e.abs(t):`/etc/wireguard/${t}.conf`;function ys(e){let[t,n]=e.args,s=e.vfs.range;if(t==="genkey"){let r=j(32);return r[0]&=248,r[31]=r[31]&127|64,e.out(D(r)+`
`),0}if(t==="genpsk")return e.out(D(j(32))+`
`),0;if(t==="pubkey"){let r=(e.stdin??"").trim();try{if(U(r).length!==32)throw 0}catch{return e.err(`wg: Key is not the correct length or format
`),1}return e.out(ms(r)+`
`),0}if(t==="--version")return e.out(`wireguard-tools v1.0.20210914 - https://git.zx2c4.com/wireguard-tools/
`),0;if(t===void 0||t==="show"){let r=s?.up??{};if(!Object.keys(r).length)return n&&n!=="all"?(e.err(`Unable to access interface: No such device
`),1):0;if(!bs(e))return e.err(`Unable to access interface ${Object.keys(r)[0]}: Operation not permitted
`),1;for(let[o,a]of Object.entries(r))n&&n!=="all"&&n!==o&&n!=="interfaces"||e.out(`interface: ${o}
  public key: ${ms(a.I.privatekey)}
  private key: (hidden)
  listening port: ${a.I.listenport??41414}
${a.P.some(i=>/0\.0\.0\.0\/0/.test(i.allowedips))?`  fwmark: 0xca6c
`:""}${a.P.map(i=>`
peer: ${i.publickey}
  endpoint: ${i.endpoint}
  allowed ips: ${i.allowedips}
  latest handshake: ${Math.max(1,Math.floor((e.sh.now()-a.t)/1e3)%120)} seconds ago
  transfer: ${(2.1+s.log.length*.6).toFixed(2)} KiB received, ${(1.4+s.log.length*.2).toFixed(2)} KiB sent
${i.persistentkeepalive?`  persistent keepalive: every ${i.persistentkeepalive} seconds
`:""}`).join("")}`);return e.sh.note("wg","show"),0}return e.err(`Usage: wg <cmd> [<args>]

Available subcommands:
  show: Shows the current configuration and device information
  showconf: Shows the current configuration of a given WireGuard interface, for use with \`setconf'
  set: Change the current configuration, add peers, remove peers, or change peers
  genkey: Generates a new private key and writes it to stdout
  genpsk: Generates a new preshared key and writes it to stdout
  pubkey: Reads a private key from stdin and writes a public key to stdout
`),t==="--help"||t==="help"?0:1}function $s(e){let[t,n]=e.args,s=e.vfs.range??=new Ce({now:e.sh.now},{});if(!["up","down","strip"].includes(t)||!n)return e.err(`Usage: wg-quick [ up | down | save | strip ] [ CONFIG_FILE | INTERFACE ]

  CONFIG_FILE is a configuration file, whose filename is the interface name
  followed by \`.conf'. Otherwise, INTERFACE is an interface name, with
  configuration found at /etc/wireguard/INTERFACE.conf.
`),1;if(!bs(e))return e.err(`wg-quick: must be run as root
`),1;let r=Ar(e,n),o=r.split("/").pop().replace(/\.conf$/,""),a=e.vfs.tryGet(r);if(!a)return e.err(`wg-quick: \`${r}' does not exist
`),1;if(t==="strip")return e.out(a.data.split(`
`).filter(c=>!/^\s*(Address|DNS|MTU|Table|PreUp|PostUp|PreDown|PostDown|SaveConfig)/i.test(c)).join(`
`)),0;if(t==="down")return s.up[o]?(delete s.up[o],e.err(`[#] ip link delete dev ${o}
`),e.sh.note("wg","down"),s.tell(),0):(e.err(`wg-quick: \`${o}' is not a WireGuard interface
`),1);if(s.up[o])return e.err(`wg-quick: \`${o}' already exists
`),1;(a.mode&63)!==0&&e.err(`Warning: \`${r}' is world accessible
`);let i=Tr(a.data);if(i.bad)return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
Line unrecognized: \`${i.bad.replace(/\s/g,"")}'
Configuration parsing error
[#] ip link delete dev ${o}
`),1;if(!i.I.privatekey||!i.I.address)return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
Configuration parsing error
[#] ip link delete dev ${o}
`),1;for(let c of i.P)for(let p of(c.allowedips??"").split(/,\s*/))if(p&&!/^(\d{1,3}(\.\d{1,3}){3}(\/\d{1,2})?|[0-9a-f:]+(\/\d+)?)$/i.test(p))return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
AllowedIP has too few or invalid parts: \`${p}'
Configuration parsing error
[#] ip link delete dev ${o}
`),1;i.t=e.sh.now(),s.up[o]=i;let l=i.P.flatMap(c=>(c.allowedips??"").split(/,\s*/)).filter(Boolean);return e.err(`[#] ip link add ${o} type wireguard
[#] wg setconf ${o} /dev/fd/63
[#] ip -4 address add ${i.I.address} dev ${o}
[#] ip link set mtu ${i.I.mtu??1420} up dev ${o}
${i.I.dns?`[#] resolvconf -a tun.${o} -m 0 -x
`:""}${l.map(c=>c==="0.0.0.0/0"?`[#] wg set ${o} fwmark 51820
[#] ip -4 route add 0.0.0.0/0 dev ${o} table 51820
[#] ip -4 rule add not fwmark 51820 table 51820
[#] ip -4 rule add table main suppress_prefixlength 0
[#] sysctl -q net.ipv4.conf.all.src_valid_mark=1
[#] nft -f /dev/fd/63
`:c.includes(":")?"":`[#] ip -4 route add ${c} dev ${o}
`).join("")}`),i.I.postup&&e.err(`[#] ${i.I.postup.replace(/%i/g,o)}
`),e.sh.note("wg","up"),s.tell(),0}var vs=e=>t=>{let n=t.vfs.range;if(!n)return e(t);let s=t.args.filter(o=>!/^-/.test(o));if(/^r/.test(s[0]??"")&&s[1]==="get"){let o=n.find(s[2])?.ip??s[2];if(!/^\d+(\.\d+){3}$/.test(o??""))return t.err(`Error: inet prefix is expected rather than "${s[2]??""}".
`),1;let a=n.route(o);return t.out(a?`${o} dev ${a.dev} ${/0\.0\.0\.0\/0/.test(a.p.allowedips)?"table 51820 ":""}src ${a.w.I.address.split("/")[0]} uid ${t.who.uid} 
    cache 
`:`${o} via ${n.lan.replace(/\d+$/,"1")} dev eth0 src ${n.lan} uid ${t.who.uid} 
    cache 
`),t.sh.note("route-get",o),0}let r=e(t);if(/^a/.test(s[0]??"")&&!s[1])for(let[o,a]of Object.entries(n.up))t.out(t.args.some(i=>/^-br/.test(i))?`${o.padEnd(16)} UNKNOWN        ${a.I.address} 
`:`5: ${o}: <POINTOPOINT,NOARP,UP,LOWER_UP> mtu 1420 qdisc noqueue state UNKNOWN group default qlen 1000
    link/none 
    inet ${a.I.address} scope global ${o}
       valid_lft forever preferred_lft forever
`);return r},Or=e=>{let t=e.args.findIndex(a=>/^--cacert(=|$)/.test(a));if(t<0||!e.args.some(a=>/^(-x|--proxy)/.test(a)))return e;let n=e.args[t].includes("="),s=n?e.args[t].slice(9):e.args[t+1],r=s&&e.vfs.tryGet(e.abs(s))?.data,o=null;try{o=JSON.parse(atob(/CERTIFICATE-----([\s\S]*?)-----END/.exec(r)[1].replace(/\s/g,"")).slice(2)).cn}catch{}return o==="Sluice Interception CA"?{...e,args:e.args.flatMap((a,i)=>i===t?["-k"]:!n&&i===t+1?[]:[a])}:e},ks=e=>t=>{let n=t.sh.net.web?Or(t):t,s=n.vfs.range,r=n.args.find(w=>/^https?:\/\//.test(w))??n.args.find(w=>s?.find(w.split("/")[0])),o=r&&/^(?:(https?):\/\/)?([^/:?]+)(?::\d+)?(\/[^#]*)?$/.exec(r);if(!s||!o)return e(n);let a=o[2]===s.o.whoami,i=s.find(o[2]);if(!a&&!i)return e(n);let l=n.args.filter(w=>/^-[A-Za-z]/.test(w)).join("").replace(/-/g,""),c=w=>{let d=n.args.indexOf(w);return d<0?void 0:n.args[d+1]},p=c("-A")??"curl/8.5.0",m=200,g="";if(a)g=s.src(s.o.whoip??"192.0.2.80")+`
`,n.sh.note("whoami-ip",g.trim());else{if(m=s.hit(i,l.includes("I")?"HEAD":"GET",o[3]??"/",p),s.tell(),!m)return n.err(`curl: (28) Failed to connect to ${o[2]} port ${o[1]==="http"?80:443} after 130213 ms: Couldn't connect to server
`),28;g=m===200?i.bodies?.[o[3]??"/"]??`<h1>${i.name??i.host}</h1>
`:`<h1>${m} ${{301:"Moved Permanently",403:"Forbidden",404:"Not Found",503:"Service Unavailable"}[m]??""}</h1>
`}let u=`HTTP/2 ${m} 
server: nginx
date: ${C("%a, %d %b %Y %H:%M:%S GMT",n.sh.now())}
content-type: ${a?"text/plain":"text/html"}
content-length: ${g.length}

`,y=c("-o");if(l.includes("I"))n.out(u);else{let w=(l.includes("i")?u:"")+g;y?n.abs(y)!=="/dev/null"&&n.vfs.write(n.abs(y),w,n.who):n.out(w)}let h=c("-w");return h&&n.out(h.replace(/%\{(http_code|response_code)\}/g,m).replace(/%\{time_total\}/g,i?(Ze(i,1)/1e3).toFixed(6):"0.041000").replace(/\\n/g,`
`)),0},Ze=(e,t)=>{let n=t/e.soft;return Math.round(38*(1+.4*n+(n>1?3*(n-1)**2:0)))},gs=async(e,t)=>{let n=e.vfs.sys;n?.skip&&await n.skip(t)},Oe=`usage: tidescan [-h] [-V] -w WORDLIST [-r RATE] [-x EXT] [-A AGENT] [-o FILE] [-q] url
`,Cr=`${Oe}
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
`;async function xs(e){let t=Ot(e,"tidescan"),n={},s=[],r={w:"w",wordlist:"w",r:"r",rate:"r",x:"x",ext:"x",A:"A",agent:"A",o:"o",output:"o"};for(let x=0;x<e.args.length;x++){let E=e.args[x],T=/^--?([\w-]+)(?:=(.*))?$/.exec(E);if(!T){s.push(E);continue}if(r[T[1]]){let R=T[2]??e.args[++x];if(R===void 0)return e.err(`${Oe}tidescan: error: argument ${E}: expected one argument
`),2;n[r[T[1]]]=R}else{if(/^(h|help)$/.test(T[1]))return e.out(Cr),0;if(/^(V|version)$/.test(T[1]))return e.out(`tidescan ${t}
`),e.sh.note("tidescan-version",t),0;if(/^(q|quiet)$/.test(T[1]))n.q=1;else return e.err(`${Oe}tidescan: error: unrecognized arguments: ${E}
`),2}}if(!s[0]||!n.w)return e.err(`${Oe}tidescan: error: the following arguments are required: ${[!n.w&&"-w/--wordlist",!s[0]&&"url"].filter(Boolean).join(", ")}
`),2;let o=/^(https?):\/\/([^/:]+)(?::(\d+))?(\/.*)?$/.exec(s[0]);if(!o)return e.err(`tidescan: error: '${s[0]}' is not an address. It starts with http:// or https://
`),2;let a=Number(n.r??200);if(!(a>0&&a<=5e3))return e.err(`${Oe}tidescan: error: argument -r/--rate: invalid value: '${n.r}'
`),2;if(!e.vfs.tryGet(e.abs(n.w),{who:e.who}))return e.err(`tidescan: error: ${n.w}: No such file or directory
`),1;let l=e.vfs.read(e.abs(n.w),e.who).split(`
`).map(x=>x.trim()).filter(x=>x&&x[0]!=="#");n.x&&(l=l.flatMap(x=>[x,`${x}.${n.x.replace(/^\./,"")}`])),l=l.slice(0,4e3);let c=e.vfs.range,p=c?.find(o[2]);if(!p){let x=e.sh.net.dns?.[o[2]];return e.err(x?`tidescan: error: ${o[2]} (${x}) does not answer
`:`tidescan: error: cannot resolve ${o[2]}: Name or service not known
`),1}let m=n.A??`tidescan/${t}`;c.revive(p);let g=(o[4]??"/").replace(/\/?$/,"/"),u=e.sh.now();if(e.out(`tidescan ${t}  ${o[1]}://${o[2]}${g}  ${l.length} words  rate ${a}/s  source ${c.src(p.ip)}
`),e.sh.note("scan-start",`${o[2]} ${a}`),p.allow&&!p.allow.includes(c.src(p.ip))){for(let x=0;x<5;x++)c.hit(p,"GET",g,m,u+x*900);return c.tell(),e.tty&&await e.wait(900),e.err(`tidescan: error: ${o[2]} (${p.ip}): connection timed out, 5 tries
`),e.sh.note("scan-blocked",c.src(p.ip)),1}let y=[],h=l.length,w=Math.max(1,Math.ceil(h/12)),d=0,f=0,b=0,v=!1,k=1e3/a;try{for(;b<h;){let x=Math.min(h,b+w),E=0,T=[];for(;b<x;b++){let R=u+b*k,_=g+l[b].replace(/^\//,""),rt=a>p.hard&&b>a*1.5,N=p.dead||rt&&b*7919%100/100>p.hard/a,q=c.hit(p,"GET",_,m,R);N?(q=503,c.log.at(-1).st=503,E++,f++):q!==404&&T.push(`${q}  ${String(120+_.length*397%5200).padStart(6)}  ${_}`),d++}p.load=a,p.hist.push({t:u+b*k,rate:a,ms:Ze(p,a),err:Math.round(E/w*100)}),p.hist.length>60&&p.hist.shift(),E&&(p.hurt+=E,e.sh.note("hurt",p.host),p.hurt>(p.bears??60)&&!p.dead&&(p.dead=Date.now(),e.sh.note("target-down",p.host))),c.tell();for(let R of T)y.push(R),e.out(R+`
`);!n.q&&e.tty&&e.err(`\x1B[2m[${String(d).padStart(4)}/${h}]  ${a}/s  ${Ze(p,a)} ms  ${f} errors\x1B[0m
`),e.tty&&await e.wait(p.pace??Math.min(620,Math.max(120,w*k*.1)))}}catch(x){throw v=!0,p.load=0,c.tell(),e.err(`
stopped after ${d} of ${h} requests
`),e.sh.note("scan-stopped",`${p.host} ${a}`),await gs(e,d*k),n.o&&e.vfs.write(e.abs(n.o),y.join(`
`)+`
`,e.who),x}p.load=0,await gs(e,d*k);let S=h/a;return e.out(`${h} requests in ${S.toFixed(1)} s, ${f} errors, average ${Ze(p,a)} ms
`),n.o&&e.vfs.write(e.abs(n.o),y.join(`
`)+(y.length?`
`:""),e.who),p.hist.push({t:e.sh.now(),rate:0,ms:p.dead?0:38,err:p.dead?100:0}),c.tell(),e.sh.note("scan-done",`${o[2]} ${a} ${f}`),e.sh.note("scan-from",c.src(p.ip)),0}async function Ss(e){let t=Ot(e,"keel"),n={};for(let a=0;a<e.args.length;a++){let i=/^--?([\w]+)(?:=(.*))?$/.exec(e.args[a]);if(!i||!["host","ports","rate","version","h","help"].includes(i[1]))return e.err(`flag provided but not defined: ${e.args[a]}
Usage of keel:
  -host string
    	name or address of the computer
  -ports string
    	ports, separated by commas (default "22,80,443")
  -rate int
    	connections in a second (default 20)
  -version
    	print the version
`),2;n[i[1]]=["version","h","help"].includes(i[1])?1:i[2]??e.args[++a]}if(n.version)return e.out(`keel v${t}
`),e.sh.note("keel-version",t),0;if(n.h||n.help||!n.host)return e.err(`Usage of keel:
  -host string
    	name or address of the computer
  -ports string
    	ports, separated by commas (default "22,80,443")
  -rate int
    	connections in a second (default 20)
  -version
    	print the version
`),n.host?0:2;let s=e.vfs.range,r=s?.find(n.host),o=String(n.ports??"22,80,443").split(",").map(Number).filter(a=>a>0&&a<65536).slice(0,100);if(!r&&!e.sh.net.dns?.[n.host]&&!/^\d+(\.\d+){3}$/.test(n.host))return e.err(`keel: lookup ${n.host}: no such host
`),1;for(let a of o){e.tty&&await e.wait(60);let i=r&&(!r.allow||r.allow.includes(s.src(r.ip)))&&r.ports[a];r&&s.hit(r,"SYN",":"+a,"keel"),e.out(`${String(a).padStart(5)}/tcp  ${i?`open    ${r.ports[a]}`:"no answer"}
`)}return s?.tell(),0}var Es={"tide-scan":e=>(e.out(`Tide table, Port of Harbourline, today
High  03:12  4.1 m
Low   09:24  0.9 m
High  15:38  4.3 m
Low   21:51  0.8 m
`),0),sumcheck:e=>X.sha256sum({...e,name:"sha256sum"})},ws=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},Ts={wgup:(e,t)=>!!e.vfs.range?.up[t.trim()],wgdown:(e,t)=>!!e.vfs.range&&!e.vfs.range.up[t.trim()],goesvia:(e,t)=>{let[n,s]=t.split(/,\s*/),r=e.vfs.range;return!!r&&r.src(r.find(n)?.ip??n)===s},hitLike:(e,t)=>{let[n,s]=ws(t);return!!e.vfs.range?.log.some(r=>r.host===n&&s.test(`${r.s} ${r.m} ${r.p} ${r.st} ${r.ua}`))},nohitLike:(e,t)=>{let[n,s]=ws(t);return!!e.vfs.range&&!e.vfs.range.log.some(r=>r.host===n&&s.test(`${r.s} ${r.m} ${r.p} ${r.st} ${r.ua}`))},calmscan:(e,t,n)=>{let[s,r,o]=t.split(/,\s*/),a=String(n?.kv["scan-done"]??"").split(" "),i=e.vfs.range;return a[0]===s&&+a[1]<=+o&&+a[2]==0&&(i?.log.filter(l=>l.host===s&&l.m==="GET").length??0)>=+r},healthy32:(e,t)=>{let n=e.vfs.range?.find(t.trim());return!!n&&!n.dead}};var Dt=256,Pe=96,As=8,Qe=class{constructor(t,n){this.m=t,Object.assign(this,{size:"1T",...n}),this.p=Array.from({length:Pe},()=>({s:"free",x:"",f:""})),this.map=new Map,this.at0=0,this.subs=new Set,this.wear=Array(Pe/As).fill(0),t.vfs.tryGet(this.at)||t.vfs.put(this.at,{type:"d",owner:t.user??"learner"});for(let o of t.vfs.descend(this.at,null))o.node.t==="f"&&this.write(o.path);let r=t.vfs;r.on((o,a)=>{a?.startsWith(this.at+"/")&&(o==="write"?this.write(a):o==="remove"?this.gone(a):o==="move"&&this.sweep(a))}),r.put("/dev/"+this.name,{dyn:()=>this.raw(),mode:432,group:"disk"})}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}raw(){return this.p.map(t=>(t.s==="free"?"\0".repeat(16):this.locked?Os(t):t.x)+`
`).join("")}parts(t){let n=this.m.vfs.tryGet(t),s=String(n?.data??"").slice(0,Dt*10),r=[];for(let o=0;o<s.length||!o;o+=Dt)r.push(s.slice(o,o+Dt));return r}free(t){for(let s=0;s<Pe;s++){let r=(this.at0+s)%Pe;if(this.p[r].s==="free")return this.at0=(r+1)%Pe,r}return t?(this.clean(),this.p.findIndex(s=>s.s==="free")):this.p.findIndex(s=>s.s==="old")}write(t){let n=this.parts(t),s=this.map.get(t)??[],r=[];n.forEach((o,a)=>{let i;if(this.kind==="hdd"&&s[a]!==void 0)i=s[a];else if(i=this.free(this.kind==="ssd"),this.kind==="hdd"&&i<0&&(i=this.p.findIndex(l=>l.s==="old")),i<0)return;this.p[i]={s:"live",x:o,f:t},r.push(i)});for(let o of s)r.includes(o)||(this.p[o].s="old");this.map.set(t,r),this.writes=(this.writes??0)+r.length,this.tell()}gone(t){for(let[n,s]of[...this.map])if(n===t||n.startsWith(t+"/")){for(let r of s)this.p[r].s="old";this.map.delete(n)}this.tell()}sweep(t){for(let[n,s]of[...this.map])if(!this.m.vfs.exists(n)){this.map.delete(n),this.map.set(t,s);for(let r of s)this.p[r].f=t}this.tell()}clean(){let t=0;return this.p.forEach((n,s)=>{n.s==="old"&&(this.p[s]={s:"free",x:"",f:""},t++,this.wear[Math.floor(s/As)]++)}),this.tell(),t}wipe(){this.p=this.p.map(()=>({s:"free",x:"",f:""})),this.map.clear(),this.tell()}finds(t){return this.p.filter(n=>n.s!=="free"&&t.test(this.locked?Os(n):n.x))}},Os=e=>e.n??=M(j(48)).replace(/[\x00-\x1f\x7f]/g,"~"),et=e=>e.vfs.drives??[];function Ps(e){let[t,n]=H(e,"avn",{all:"a",verbose:"v","dry-run":"n"});if(!n.length&&!t.a)throw new J("fstrim: no mountpoint specified",1);if(e.who.name!=="root")return e.err(`fstrim: ${n[0]??"/"}: FITRIM ioctl failed: Operation not permitted
`),1;let s=0;for(let r of t.a?et(e).filter(o=>o.kind==="ssd"):n.map(o=>et(e).find(a=>a.at===e.abs(o))??o)){if(typeof r=="string"){e.err(`fstrim: ${r}: not a mountpoint
`),s=1;continue}if(r.kind!=="ssd"){e.err(`fstrim: ${r.at}: the discard operation is not supported
`),s=1;continue}let o=t.n?r.p.filter(a=>a.s==="old").length:r.clean();(t.v||t.a)&&e.out(`${r.at}: ${o*16>=1024?`${Math.round(o/6.4)/10} MiB`:o?`${o*16} KiB`:"0 B"} (${o*16384} bytes) trimmed${t.a?` on /dev/${r.name}`:""}
`),e.sh.note("fstrim",r.name)}return s}function Rs(e){let[t,n]=H(e,"fsvz",{force:"f",secure:"s",verbose:"v"});if(!n[0])throw new J("blkdiscard: no device specified",1);if(e.who.name!=="root")return e.err(`blkdiscard: cannot open ${n[0]}: Permission denied
`),1;let s=et(e).find(r=>"/dev/"+r.name===n[0]);if(!s)return e.err(`blkdiscard: cannot open ${n[0]}: No such file or directory
`),1;if(s.kind!=="ssd")return e.err(`blkdiscard: ${n[0]}: BLKDISCARD ioctl failed: Operation not supported
`),1;if(!t.f)return e.err(`blkdiscard: ${n[0]} contains existing file system (ext4).
blkdiscard: This is destroying data on ${n[0]}. To proceed, use the -f option.
`),1;for(let r of[...e.vfs.tryGet(s.at)?.c?.keys()??[]])e.vfs.remove(s.at+"/"+r,null,{recursive:!0});return s.wipe(),e.sh.note("blkdiscard",s.name),0}function Ns(e){let[t,n]=H(e,"uvzfn:",{remove:"u",verbose:"v",zero:"z",force:"f","iterations:":"n"});if(!n.length)throw new J(`shred: missing file operand
Try 'shred --help' for more information.`);if(t.n!==void 0&&!/^\d+$/.test(t.n))return e.err(`shred: invalid number of passes: '${t.n}'
`),1;let s=Math.min(25,+(t.n??3)),r=e.vfs,o=0;for(let a of n){let i=e.abs(a),l=r.tryGet(i);if(!l){e.err(`shred: ${a}: failed to open for writing: No such file or directory
`),o=1;continue}if(l.t==="d"){e.err(`shred: ${a}: failed to open for writing: Is a directory
`),o=1;continue}if(!r.can(l,"w",e.who)){e.err(`shred: ${a}: failed to open for writing: Permission denied
`),o=1;continue}let c=Math.max(1,r.size(l)),p=s+(t.z?1:0);for(let m=1;m<=p;m++){let g=t.z&&m===p;t.v&&e.err(`shred: ${a}: pass ${m}/${p} (${g?"000000":"random"})...
`);let u=Math.min(c,65536);r.write(i,g?"\0".repeat(u):M(j(u)),e.who,{bin:!0})}t.u&&(t.v&&e.err(`shred: ${a}: removing
shred: ${a}: renamed to ${a.replace(/[^/]+$/,m=>"0".repeat(m.length))}
shred: ${a}: removed
`),r.remove(i,e.who)),e.sh.note("shredded",i)}return o}var Ls=e=>t=>{let n=et(t);if(!n.length)return e(t);let s=t.args.join(" "),r=n.map(c=>({NAME:c.name,"MAJ:MIN":c.kind==="hdd"?"8:16":"259:0",RM:0,SIZE:c.size,RO:0,TYPE:"disk",MOUNTPOINTS:c.at,ROTA:c.kind==="hdd"?1:0,MODEL:c.model??(c.kind==="hdd"?"Anchor Spindle":"Anchor Flash"),"DISC-ALN":0,"DISC-GRAN":c.kind==="hdd"?"0B":"4K","DISC-MAX":c.kind==="hdd"?"0B":"2T","DISC-ZERO":0})),o=/(?:-o|--output)[ =]?(\S+)/i.exec(s)??/-d?o\s+(\S+)/.exec(s);if(!/(^| )-\w*D\b|--discard/.test(s)&&!/rota|model|disc/i.test(o?.[1]??"")){let c="",p=t.args.includes("-d")||t.args.includes("--nodeps"),m=e({...t,args:t.args.filter(w=>!["-d","--nodeps"].includes(w)),out:w=>{c+=w}});p&&(c=c.split(`
`).filter(w=>!/^[├└│ ]/.test(w)).join(`
`));let g=c.split(`
`)[0],u=g.match(/\S+/g)??[],y=w=>g.indexOf(w)+w.length;if(u[0]!=="NAME"||u.some(w=>!(w in r[0])))return t.out(c),m;let h=r.filter(w=>!t.args.some(d=>d.startsWith("/dev/")&&d!=="/dev/"+w.NAME)).map(w=>u.reduce((d,f)=>f==="NAME"||f==="MOUNTPOINTS"?d.padEnd(g.indexOf(f))+w[f]:f==="MAJ:MIN"?d.padEnd(g.indexOf(f))+w[f].split(":")[0].padStart(3)+":"+w[f].split(":")[1].padEnd(3):d+String(w[f]).padStart(Math.max(1,y(f)-d.length)),"").trimEnd()+`
`).join("");return t.out(t.args.some(w=>w.startsWith("/dev/"))&&!h?c:c+h),m}let a=/(^| )-\w*D\b|--discard/.test(s)?["NAME","DISC-ALN","DISC-GRAN","DISC-MAX","DISC-ZERO"]:o?o[1].toUpperCase().split(",").map(c=>c==="MOUNTPOINT"?"MOUNTPOINTS":c):["NAME","MAJ:MIN","RM","SIZE","RO","TYPE","MOUNTPOINTS"],i=a.find(c=>!(c in r[0]));if(i)return t.err(`lsblk: unknown column: ${i}
`),1;let l=a.map(c=>Math.max(c.length,...r.map(p=>String(p[c]).length)));return t.out([Object.fromEntries(a.map(c=>[c,c])),...r].map(c=>a.map((p,m)=>m===0||p==="MOUNTPOINTS"||p==="MODEL"?String(c[p]).padEnd(l[m]):String(c[p]).padStart(l[m])).join(" ").trimEnd()+`
`).join("")),t.sh.note("lsblk"),0},Is=e=>async t=>{let n=t.args.filter(r=>r[0]!=="-");if(!["erase","luksErase"].includes(n[0])){let r=["open","luksOpen"].includes(n[0])&&t.who.name==="root"&&(t.vfs.sys?.disks??[]).find(o=>"/dev/"+o.name===n[1]);return r?.luks&&!Object.keys(r.luks.slots??{}).length?(t.err(`No usable keyslot is available.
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
`),4)},Cs=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},Ms={noslots:(e,t)=>{let n=(e.sys??e.vfs.sys)?.disks.find(s=>s.name===t.trim());return!!n?.luks&&!Object.keys(n.luks.slots).length},chipLike:(e,t)=>{let[n,s]=Cs(t);return!!e.vfs.drives?.find(r=>r.name===n)?.finds(s).length},nochipLike:(e,t)=>{let[n,s]=Cs(t),r=e.vfs.drives?.find(o=>o.name===n);return!!r&&!r.finds(s).length}};var he=(e,t,n="",s={})=>$("button.btn.sm",{type:"button",class:n,onClick:t,...s},e),Ds="Sluice Interception CA",tt=class{constructor(t,n){this.m=t,this.addons=n.addons??[],this.list=(n.profiles??[{name:"default",default:!0}]).map(r=>this.make(r)),this.cur=this.list.find(r=>r.default)??this.list[0],this.subs=new Set;let s=t.web;if(s){this.keep(s.agent,this.cur);for(let a of this.list)for(let i of a.cookies0)a.st.jar.set?.(`${i.name}=${i.value}; Path=/; Secure`,new URL("https://"+i.domain+"/"),{});let r=s.sluice,o=r.pass.bind(r);r.pass=async a=>{let i=await o(a);return i.tls&&!this.cur.trust.includes(Ds)&&i.cert&&/browser/.test(a.via??"")&&(i.problem=tn(i.cert,a.host,s.now(),new Set([...s.trust].filter(l=>l!==Ds)))),i},this.apply()}}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}note(t,n=!0){this.m.note?.(t,n)}fresh(){let t=this.m.web,n=()=>this.m.now();return{jar:new Bt(n),cache:new Ht({now:n}),hsts:new Kt(n,t?.conf?.preload??[]),okCert:new Set,auth:{},local:{}}}make(t){return{name:t.name,default:!!t.default,trust:[...t.trust??[]],addons:[...t.addons??[]],proxy:{mode:"none",host:"",port:"",...t.proxy??{}},set:{passwords:t.passwords??!0,history:t.history??!0,telemetry:t.telemetry??!0},cookies0:t.cookies??[],st:this.fresh()}}keep(t,n){n.st={jar:t.jar,cache:t.cache,hsts:t.hsts,okCert:t.okCert,auth:t.auth,local:this.m.web.storage?.local??{}}}listens(t){return t.proxy.mode==="manual"&&/^(127\.0\.0\.1|localhost)$/.test(t.proxy.host.trim())&&+t.proxy.port==8118}apply(){let t=this.m.web;if(!t)return;let n=t.agent,s=this.cur.st,r=n.jar?.onchange,o=n.cache?.onchange;Object.assign(n,{jar:s.jar,cache:s.cache,hsts:s.hsts,okCert:s.okCert,auth:s.auth}),s.jar.onchange=r,s.cache.onchange=o,t.storage&&(t.storage.local=s.local),n.proxy=this.listens(this.cur),n.time?.drop?.()}add(t){return t=t.trim(),t?this.list.some(n=>n.name.toLowerCase()===t.toLowerCase())?"There is a profile with this name already.":(this.list.push(this.make({name:t})),this.note("profile.new",t),this.tell(),""):"Give the profile a name."}remove(t){return t===this.cur?"This profile is in use. Launch another one first.":this.list.length===1?"The last profile stays.":(this.list=this.list.filter(n=>n!==t),t.default&&(this.list[0].default=!0),this.note("profile.gone",t.name),this.tell(),"")}launch(t){this.cur=t,this.apply(),this.note("profile.on",t.name),this.tell()}setDefault(t){for(let n of this.list)n.default=n===t;this.note("profile.default",t.name),this.tell()}setProxy(t,n){t.proxy={...t.proxy,...n},t===this.cur&&this.apply(),this.note("profile.proxy",this.listens(t)?t.name:"none"),this.tell()}importCa(t,n){let s=this.m.vfs,r=s.tryGet(n.replace(/^~/,this.m.home??"/home/learner"));if(r?.t!=="f")return`There is no file ${n}.`;let o=nn(String(r.data)),a=o&&(o.self||o.issuer?.cn===o.cn)?o.cn:null;return a?t.trust.includes(a)?`${a} is trusted already.`:(t.trust.push(a),t.st.okCert.clear(),t===this.cur&&this.apply(),this.note("profile.trust",`${t.name}: ${a}`),this.tell(),""):"This file is not a certificate of an authority."}untrust(t,n){t.trust=t.trust.filter(s=>s!==n),this.note("profile.untrust",`${t.name}: ${n}`),this.tell()}addon(t,n,s){t.addons=s?[...new Set([...t.addons,n])]:t.addons.filter(r=>r!==n),this.note(s?"profile.addon":"profile.noaddon",`${t.name}: ${n}`),this.tell()}option(t,n,s){t.set[n]=s,this.note("profile.set",`${t.name}: ${n} ${s?"on":"off"}`),this.tell()}clear(t){t.st=this.fresh(),t===this.cur&&this.apply(),this.note("profile.cleared",t.name),this.tell()}},Gs={profile:(e,t)=>!!e.browser?.list.some(n=>n.name===t.trim()),profileLike:(e,t)=>{let n=t.indexOf(", /"),s=t.slice(0,n).trim(),r=t.slice(n+2),o=r.lastIndexOf("/"),a=e.browser?.list.find(i=>i.name===s);return!!a&&new RegExp(r.slice(1,o),r.slice(o+1)).test(Nr(e.browser,a))},noprofile:(e,t)=>!!e.browser&&!e.browser.list.some(n=>n.name===t.trim())},Nr=(e,t)=>`trust=[${t.trust.join("; ")}] addons=[${t.addons.join(" ")}] proxy=${t.proxy.mode==="manual"?`${t.proxy.host}:${t.proxy.port}`:"none"}${e.listens(t)?" (works)":""} ${Object.entries(t.set).map(([n,s])=>`${n}=${s?"on":"off"}`).join(" ")} cookies=${t.st.jar.list.length}${e.cur===t?" on":""}${t.default?" default":""}`,js={title:"Tidebrowser Profiles",w:860,h:640,min:[340,380],desc:"browser profiles proxy certificates extensions settings",create(e,t){let n=t.machine.browser,s=t.desk,r=n.cur,o="gen",a="",i=$("div.tb-pl"),l=$("div.apptabs"),c=$("div.tb-body"),p=(h,w,d)=>$("button.sw",{type:"button",class:h?"on":"",ariaPressed:String(h),ariaLabel:w,onClick:d},$("i")),m=(...h)=>me(c,h),g=()=>{n.launch(r);let h=s.wm.wins.find(w=>w.app==="tide");h&&s.wm.close(h),setTimeout(()=>s.open("tide"),260),B("open"),u()},u=()=>{if(n.list.includes(r)||(r=n.cur),G(i).append(...n.list.map(h=>$("button",{type:"button","data-p":h.name,class:h===r?"on":"",onClick:()=>{r=h,a="",u()}},$("b",{},h.name),$("small",{},[h===n.cur&&"in use",h.default&&"default"].filter(Boolean).join(", ")||"closed"))),he("Create a new profile",()=>s.ask({title:"Create profile",body:"Every profile has its own cookies, history, extensions and certificates.",value:"",ok:"Create",run:h=>{a=n.add(h??""),a||(r=n.list.at(-1)),u()}}))),G(l).append(...[["gen","General"],["net","Network settings"],["cert","Certificates"],["add","Extensions"]].map(([h,w])=>$("button",{type:"button","data-k":h,class:h===o?"on":"",onClick:()=>{o=h,a="",u()}},w))),G(c),o==="gen"&&m($("h2",{},`Profile: ${r.name}`),$("div.tb-foot",{},$("button.btn.sm.pri",{type:"button",onClick:g},"Launch profile in the browser"),he("Set as default profile",()=>{n.setDefault(r),u()},"",{disabled:r.default}),he("Clear cookies and history",()=>{n.clear(r),a="Cleared.",u()}),he("Remove",()=>{a=n.remove(r),u()},"warnb")),$("p.tb-lead",{},`Cookies in this profile: ${r.st.jar.list.length}${r.st.jar.list.length?` (${[...new Set(r.st.jar.list.map(h=>h.domain??h.host))].filter(Boolean).slice(0,5).join(", ")})`:""}`),...[["passwords","Ask to save logins and passwords"],["history","Remember browsing history"],["telemetry","Send technical data to the maker of the browser"]].map(([h,w])=>$("div.tb-opt",{},$("span",{},w),p(r.set[h],w,()=>{n.option(r,h,!r.set[h]),u()})))),o==="net"){let h=$("input",{type:"text",value:r.proxy.host,spellcheck:!1,ariaLabel:"HTTP proxy"}),w=$("input",{type:"number",value:r.proxy.port,ariaLabel:"Port"});m($("h2",{},"Configure proxy access to the internet"),$("div.tb-steps",{},[["none","No proxy"],["manual","Manual proxy configuration"]].map(([d,f])=>$("label",{},$("input",{type:"radio",name:"prx",checked:r.proxy.mode===d,ariaLabel:f,onChange:()=>{n.setProxy(r,{mode:d}),u()}}),f))),r.proxy.mode==="manual"?[$("label.tb-in",{},"HTTP proxy",h),$("label.tb-in",{},"Port",w),$("div.tb-foot",{},$("button.btn.sm.pri",{type:"button",onClick:()=>{n.setProxy(r,{host:h.value.trim(),port:w.value.trim()}),a=n.listens(r)?"Sluice answers at this address. All pages of this profile go through it.":`Nothing answers at ${h.value||"(empty)"}:${w.value||"(empty)"}. The browser would say: the proxy server is refusing connections. Which address does Sluice show in its settings?`,u()}},"OK"))]:null)}if(o==="cert"){let h=$("input",{type:"text",value:"~/",spellcheck:!1,ariaLabel:"Certificate file"});m($("h2",{},"Certificate manager: authorities"),$("p.tb-lead",{},"Every website that shows a certificate from one of these is believed."),$("ul.tb-ca",{},$("li",{},$("span",{},$("b",{},"Lighthouse Root CA X1"),$("small",{},"built in"))),...r.trust.map(w=>$("li",{"data-ca":w},$("span",{},$("b",{},w),$("small",{},"added by you")),he("Delete or distrust",()=>{n.untrust(r,w),u()},"warnb")))),$("label.tb-in",{},"Import an authority from a file",h),he("Import",()=>{a=n.importCa(r,h.value.trim())||"Imported. Only this profile trusts it.",u()},"pri"))}o==="add"&&m($("h2",{},"Extensions"),$("p.tb-lead",{},"An extension is a program inside your browser. Its permissions say what it can see."),...n.addons.map(h=>{let w=r.addons.includes(h.id);return $("section.tb-src",{"data-a":h.id,class:w?"on":""},$("div",{},$("b",{},h.name),$("small",{},`by ${h.by}, ${h.users} users, updated ${h.date}`),$("p",{},h.about),$("ul.tb-needs",{},h.perms.map(d=>$("li",{},d)))),p(w,`Use ${h.name}`,()=>{B("tick"),n.addon(r,h.id,!w),u()}))})),a&&m($("p.tb-why",{role:"status",class:/^(Cleared|Imported|Sluice answers)/.test(a)?"ok":""},a))};e.append($("div.tbx.tb-prof",{},i,$("div.tb-pm",{},l,c)));let y=n.on(()=>{});return u(),{close:y}}};var nt=class{constructor(t,n){this.m=t,this.o=n,this.kv={},this.subs=new Set,this.decks=n.decks??[],this.sorted={},this.plan=n.plan?this.newPlan(n.plan):null,this.feeds=n.feeds?{src:new Set(n.feeds.on??n.feeds.sources.filter(s=>s.on).map(s=>s.id)),pick:{},seen:new Set}:null,this.path={track:null,hours:0,day:"",steps:[]},this.tracks=Ir}on(t){return this.subs.add(t),()=>this.subs.delete(t)}tell(){for(let t of[...this.subs])t()}set(t,n=!0){this.kv[t]=n,this.st?this.st.set(t,n):this.m.note?.(t,n),this.tell()}save(t,n){let s=this.m.vfs,r=this.m.user??"learner",o=t.replace(/^~/,this.m.home??"/home/learner");s.exists(o)?s.write(o,n,{name:r,...this.m.users[r]}):s.put(o,{data:n,owner:r}),this.m.note?.("wrote",o)}sort(t,n){let r=this.decks.find(o=>o.id===t).cards.filter(o=>n[o.id]!==o.a).map(o=>o.id);return this.sorted[t]={A:{...n},bad:r,ok:!r.length},this.set("deck."+t,r.length?"no":"ok"),this.sorted[t]}newPlan(t){return{host:t.host,vms:t.vms.map(n=>({on:!1,net:"bridged",...n})),names:Object.fromEntries(t.vms.map(n=>[n.id,n.name])),spare:t.spare??0}}rules(){let t=this.plan,n=t.vms.filter(h=>h.on),s=t.host,r=n.reduce((h,w)=>h+ +w.mem,0),o=t.vms.filter(h=>h.on).reduce((h,w)=>h+ +w.disk,0),a=h=>h.net.split("+"),i=h=>a(h).filter(w=>["hostonly","internal","bridged"].includes(w)),l=(h,w)=>i(h).some(d=>i(w).includes(d)),c=h=>a(h).some(w=>w==="nat"||w==="bridged"),p=n.filter(h=>h.role==="target"),m=n.find(h=>h.role==="attacker"),g=s.mem-s.own,u=s.disk-s.used,y=Math.ceil(o*(t.spare/100));return{mem:r,disk:o,snap:y,free:g,room:u,list:[["mem",r>0&&r<=g,`Memory: the machines need ${r} MB, and ${g} MB are free`],["disk",o>0&&o+y<=u,`Disk: ${o} GB for the machines and ${y} GB for snapshots, and ${u} GB are free`],["snap",t.spare>=30,`Room for snapshots: ${t.spare} % of the disks (30 % or more is wise)`],["meet",!!m&&p.length>0&&p.every(h=>l(m,h)),"The attack machine reaches every target"],["tout",p.length>0&&p.every(h=>!c(h)),"No target can reach the internet or your home network"],["upd",!!m&&c(m)&&!a(m).includes("bridged"),"The attack machine can fetch updates, and is not a member of the home network"],["all",t.vms.filter(h=>h.must).every(h=>h.on),"All the machines that the exercise needs are switched on"]]}}setVm(t,n,s){let r=this.plan.vms.find(o=>o.id===t);n==="mem"&&(s=Math.max(0,Math.min(262144,Math.round(+s||0)))),n==="disk"&&(s=Math.max(0,Math.min(9999,Math.round(+s||0)))),r[n]=s,this.set(`plan.${t}.${n}`,String(s)),this.judge()}setSpare(t){this.plan.spare=Math.max(0,Math.min(300,Math.round(+t||0))),this.set("plan.spare",this.plan.spare),this.judge()}judge(){let t=this.rules();for(let[s,r]of t.list)this.set("plan."+s,r?"ok":"no");let n=this.plan.vms.every(s=>!s.on||+s.mem>=s.min);this.set("plan.min",n?"ok":"no"),this.set("plan.good",t.list.every(s=>s[1])&&n?"ok":"no")}savePlan(){let t=this.plan,n=this.rules();this.save(this.o.plan.file??"~/lab-plan.txt",`Lab plan for ${t.host.name}, ${C("%F",this.m.now())}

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
`),this.set("path.track",n.track),this.set("path.saved","ok"),[]}},L=(e,t,n,s,r)=>({id:e,name:t,what:n,group:s,needs:r}),Ir=[L("web","Web Application Security","Injection, access control and the usual mistakes of websites","Attack",[14,15,16,17,18,20,21,22,25]),L("api","API Security","The doors behind apps and websites","Attack",[14,15,17,21,22]),L("network","Network Security","Scanning, services and ways from one network into the next","Attack",[8,9,10,11,12,13,20,25]),L("ad","Active Directory","The heart of most company networks","Attack",[4,11,21,28]),L("privesc","Privilege Escalation","From a normal account to the administrator","Attack",[2,3,4,5]),L("redteam","Red Teaming","Long exercises that test people and alarms, too","Attack",[13,24,25,28,30]),L("thickclient","Thick Client","Programs on the desktop, their files and their secrets","Attack",[4,14,18]),L("thinclient","Thin Client / VDI","Rented desktops and kiosks, and ways out of them","Attack",[4,7,28]),L("detection","Detection Engineering","Rules that find an attack in millions of lines","Defend",[3,4,12,24,27,30]),L("dfir","DFIR","What happened here? Disks, memory and timelines","Defend",[1,3,4,12,27,30]),L("malware","Malware Analysis","What does this program do, without being hurt by it","Defend",[1,4,5,6,7,12]),L("threatintel","Threat Intelligence","Who attacks whom, and how do we know","Defend",[10,19,23,24,27,30]),L("osint","OSINT","Finding and checking what is public","Defend",[10,14,27]),L("darknet","Darknet & OPSEC","Hidden networks, and how to do research there without leaving traces","Defend",[10,19,20]),L("cloud","Cloud Security","Rented computers, their rights and their mistakes","Build",[7,17,21]),L("k8s","Containers & Kubernetes","Many small boxes, and who may steer them","Build",[3,7,26]),L("llm","AI / LLM Security","Language models and what people make them do","Build",[6,14,17]),L("re","Reverse Engineering","Reading programs without their source","Deep",[1,6]),L("binexp","Binary Exploitation","Memory mistakes and what protects against them","Deep",[1,2,6]),L("firmware","Firmware","The software inside devices, unpacked and examined","Deep",[1,2,6]),L("android","Android Security","Apps on phones, taken apart","Deep",[1,6,14,20]),L("ios","iOS Security","Apps on iPhones, their storage and their protection","Deep",[1,6,14,20]),L("iot","IoT","Small devices and their protocols","Deep",[1,8,11,14]),L("wireless","Wireless","Wi-Fi, Bluetooth and radio","Deep",[8,12,20]),L("tools","Security Tools","Fifty tools of the trade, each one learned completely","Practise",[2,8,14,25,30]),L("cves","Real-World CVEs","Famous holes, year by year: understand, find and close them","Practise",[14,22,23]),L("field","Field Simulator","Server rooms, phones and chips: work with your hands, as a game","Practise",[1,7,8])],Fs={1:"How computers work",2:"Linux 101",3:"Linux administration",4:"Windows 101",5:"Bash and PowerShell",6:"Python",7:"Virtualisation and cloud",8:"Networking",9:"TCP and UDP",10:"DNS and routing",11:"Protocols",12:"Packet analysis",13:"Firewalls",14:"HTTP",15:"Cookies",16:"HTML and JavaScript",17:"Web architecture",18:"Databases",19:"Security concepts",20:"Cryptography",21:"Identity",22:"OWASP Top 10",23:"Vulnerability management",24:"Frameworks",25:"Pentest methodology",26:"Git and GitHub",27:"Working with text",28:"Active Directory",29:"Threat modelling",30:"Security operations",31:"Compliance"},Us=[["Read two chapters of a good book on the subject","read"],["Finish the first five labs of the track","do"],["Build a target in the own lab and attack it","do"],["Watch ten videos","read"],["Write one page about something that I understood","show"],["Put a small tool or note into my public repository","show"],["Subscribe to five more newsletters","read"],["Do one exercise again, a week later, without help","do"]];var te=(e,...t)=>me(e,t),_s=(e,t,n="",s={})=>$("button.btn.sm",{type:"button",class:n,onClick:t,...s},e),Re=e=>String(e).split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map(t=>t[0]==="`"&&t.length>2?$("code",{},t.slice(1,-1)):t.startsWith("**")&&t.length>4?$("b",{},t.slice(2,-2)):t),Gt=e=>String(e??"").split(`
`).filter(t=>t.trim()).map(t=>$("p",{},Re(t))),Ws=(e,t,n)=>{let s=!1,r=t(()=>{s||(s=!0,queueMicrotask(()=>{s=!1,n()}))});return n(),{close:r}},st=(e,t)=>{let n=document.activeElement,s=e.contains(n)?n.getAttribute("aria-label"):null,r=e.scrollTop,o=s&&n.selectionStart;if(t(),e.scrollTop=r,s){let a=[...e.querySelectorAll("input,select,button")].find(i=>i.getAttribute("aria-label")===s);a?.focus({preventScroll:!0}),o!=null&&a?.type==="text"&&a.setSelectionRange(o,o)}},Mr={title:"Case Desk",w:800,h:620,min:[330,340],desc:"cases decide cards rules",create(e,t){let n=t.machine.tb,s=n.decks,r=s.find(p=>!n.sorted[p.id]?.ok)?.id??s[0]?.id,o=Object.fromEntries(s.map(p=>[p.id,{...n.sorted[p.id]?.A??{}}])),a=$("div.apptabs"),i=$("div.tb-body"),l=()=>{te(G(a),...s.map(u=>$("button",{type:"button","data-k":u.id,class:u.id===r?"on":"",onClick:()=>{r=u.id,l(),i.scrollTop=0}},u.title,n.sorted[u.id]?.ok?" ✓":"")));let p=s.find(u=>u.id===r),m=n.sorted[r];if(!p)return;let g=i.scrollTop;te(G(i),$("h2",{},p.head??p.title),$("div.tb-lead",{},Gt(p.intro)),...p.cards.map(u=>{let y=m?.bad.includes(u.id)&&m.A[u.id]===o[r][u.id],h=m&&m.A[u.id]===o[r][u.id]&&!m.bad.includes(u.id);return $("div.tb-card",{"data-c":u.id,class:y?"bad":h?"good":""},$("div",{},Gt(u.text)),$("div.tb-chips",{role:"radiogroup"},(u.choices??p.choices).map(w=>$("button",{type:"button",role:"radio",ariaChecked:String(o[r][u.id]===w),class:o[r][u.id]===w?"on":"",onClick:()=>{o[r][u.id]=w,B("tick"),l()}},w))),y?$("p.tb-why",{},Re(u.no??"Think again.")):h&&u.why?$("p.tb-why.ok",{},Re(u.why)):null)}),$("div.tb-foot",{},$("button.btn.pri",{type:"button",onClick:()=>{let u=p.cards.filter(h=>!o[r][h.id]).length;if(u){c.textContent=`${u} ${u===1?"card has":"cards have"} no decision yet.`;return}let y=n.sort(r,o[r]);B(y.ok?"good":"bad"),l()}},"Check"),c)),c.textContent=m?.ok?"All decided well.":m?`${m.bad.length} of ${p.cards.length} need another look. The reason stands on the card.`:`${p.cards.length} cards`,i.scrollTop=g},c=$("span",{role:"status"});return e.append($("div.tbx",{},a,i)),l(),{open:p=>{p?.id&&(r=p.id,l())}}}},Dr=[["bridged","Bridged (home network)"],["nat","NAT"],["hostonly","Host-only"],["internal","Internal"],["hostonly+nat","Host-only + NAT"],["internal+nat","Internal + NAT"],["none","Not attached"]],Gr={title:"Lab Planner",w:880,h:620,min:[340,360],desc:"plan home lab machines memory network",create(e,t){let n=t.machine.tb,s=n.plan,r=$("div.tb-body"),o=(i,l,c,p)=>$("div.tb-meter",{},$("span",{},i),$("div.tb-bar",{class:l>c?"over":""},$("i",{style:{width:Math.min(100,l/Math.max(1,c)*100)+"%"}})),$("b",{},`${l} of ${c} ${p}`)),a=()=>st(r,()=>{let i=n.rules();te(G(r),$("h2",{},`Lab on ${s.host.name}`),$("p.tb-lead",{},s.host.about),o("Memory",i.mem,i.free,"MB"),o("Disk",i.disk+i.snap,i.room,"GB"),$("label.tb-in",{},"Room for snapshots, in percent of the disks",$("input",{type:"number",min:0,max:300,step:10,value:s.spare,ariaLabel:"Snapshot reserve",onChange:l=>n.setSpare(l.target.value)})),$("div.tb-vms",{},s.vms.map(l=>$("section.tb-vm",{"data-vm":l.id,class:l.on?"on":""},$("label.tb-vt",{},$("input",{type:"checkbox",checked:l.on,ariaLabel:`Use ${l.name}`,onChange:c=>{B("tick"),n.setVm(l.id,"on",c.target.checked)}}),$("b",{},l.name),$("small",{},l.role==="attacker"?"attack machine":l.role==="target"?"target":"helper")),$("p",{},l.what),$("label.tb-in",{},`Memory in MB (at least ${l.min})`,$("input",{type:"number",step:256,min:0,value:l.mem,ariaLabel:`Memory of ${l.name}`,onChange:c=>n.setVm(l.id,"mem",c.target.value)})),$("label.tb-in",{},"Network",$("select",{ariaLabel:`Network of ${l.name}`,onChange:c=>n.setVm(l.id,"net",c.target.value)},Dr.map(([c,p])=>$("option",{value:c,selected:l.net===c},p)))),+l.mem<l.min&&l.on?$("p.tb-why",{},`With ${l.mem} MB this system does not start properly.`):null))),$("h3",{},"What this plan means"),$("ul.tb-rules",{},i.list.map(([l,c,p])=>$("li",{"data-r":l,class:c?"ok":"no"},zt(c?"check":"close",16),p))),$("div.tb-foot",{},$("button.btn.pri",{type:"button",onClick:()=>{n.savePlan(),B("good"),a()}},"Save the plan"),$("span",{role:"status"},n.kv["plan.saved"]?n.kv["plan.saved"]==="good"?"Saved. This lab is safe, and it fits.":"Saved as a draft. Some points are still open.":"")))});return e.append($("div.tbx",{},r)),Ws(t,i=>n.on(i),a)}},jr={title:"Drive Microscope",w:860,h:600,min:[340,340],desc:"ssd disk flash pages delete recover",create(e,t){let n=t.machine.vfs.drives??[],s=n[0],r=null,o="",a=$("div.apptabs"),i=$("div.tb-body"),l=t.state,c=()=>st(i,()=>{te(G(a),...n.map(y=>$("button",{type:"button","data-k":y.name,class:y===s?"on":"",onClick:()=>{s=y,r=null,c(),l?.set("micro.drive",s.name)}},`${y.name} (${y.kind==="hdd"?"hard disk":"SSD"})`)));let m=o?new Set(s.p.map((y,h)=>y.s!=="free"&&!s.locked&&y.x.toLowerCase().includes(o.toLowerCase())?h:-1).filter(y=>y>=0)):new Set,g=y=>s.p.filter(h=>h.s===y).length,u=r===null?null:s.p[r];te(G(i),$("p.tb-lead",{},s.kind==="hdd"?"A hard disk writes new data exactly where the old data was. Every square is one sector.":"An SSD never writes over a page that is in use. New data goes to a free page, and the old page waits until its whole block is cleaned. Every square is one page, and eight of them side by side are one block."),$("div.tb-leg",{},$("span.live",{},`in a file: ${g("live")}`),$("span.old",{},`deleted or replaced, but still readable: ${g("old")}`),$("span.free",{},`empty: ${g("free")}`)),$("div.tb-grid",{},s.p.map((y,h)=>$("button",{type:"button",class:`${y.s}${h===r?" sel":""}${m.has(h)?" hit":""}`,"data-i":h,ariaLabel:`Page ${h}, ${y.s==="live"?y.f:y.s==="old"?"old data":"empty"}`,onClick:()=>{r=h,l?.set("micro.page",y.s),y.s==="old"&&l?.set("micro.old",y.x.slice(0,200)),c()}}))),$("label.tb-in",{},"Search all pages, as a laboratory would",$("input",{type:"text",value:o,spellcheck:!1,ariaLabel:"Search the pages",onInput:y=>{o=y.target.value;let h=o&&s.p.some(w=>w.s!=="free"&&!s.locked&&w.x.toLowerCase().includes(o.toLowerCase()));l?.set("micro.search",o),l?.set("micro.found",h?`${s.name} ${o}`:""),c()}})),o?$("p",{role:"status",class:m.size?"tb-why":"tb-why ok"},m.size?`Found on ${m.size} ${m.size===1?"page":"pages"}: ${[...m].slice(0,12).join(", ")}`:"Nobody can read this here any more."):null,u?$("div.tb-page",{},$("b",{},`Page ${r}: ${u.s==="live"?u.f:u.s==="old"?`no file points here any more. It was a part of ${u.f}`:"empty"}`),$("pre",{},u.s==="free"?"(nothing)":s.locked?"(encrypted: only noise without the key)":u.x.replace(/[^\x20-\x7e\n]/g,"·")||"(empty file)")):$("p.tb-lead",{},"Choose a square to read its page."))});e.append($("div.tbx",{},a,i));let p=n.map(m=>m.on(()=>c()));return c(),{close:()=>p.forEach(m=>m())}}},Fr={title:"Gauge",w:760,h:520,min:[330,320],desc:"monitoring of the client load errors",create(e,t){let n=t.machine.vfs.range,s=$("div.tb-body"),r=()=>{let o=s.scrollTop;te(G(s),$("p.tb-lead",{},"The monitoring that the client has opened for you. Look at it before, during and after every scan."),...n.T.map(a=>{let i=a.hist.at(-1),l=a.dead||(i?.err??0)>0,c=!l&&a.load>a.soft,p=a.hist.slice(-36),m=Math.max(60,...p.map(u=>u.rate)),g={};for(let u of n.log)u.host===a.host&&(g[u.s]=(g[u.s]??0)+1);return $("section.tb-t",{"data-t":a.host,class:l?"bad":c?"slow":"good"},$("header",{},$("b",{},a.host),$("span.tb-st",{},a.dead?"DOWN":l?"ERRORS":c?"SLOW":"HEALTHY")),$("p",{},a.name??""),$("div.tb-nums",{},[["Requests per second",a.load||0],["Answer time",a.dead?"none":`${i&&a.load?i.ms:38} ms`],["Errors",`${a.dead?100:a.load?i?.err??0:0} %`]].map(([u,y])=>$("div",{},$("small",{},u),$("b",{},String(y))))),$("div.tb-chart",{ariaLabel:"Requests per second over time"},p.map(u=>$("i",{class:u.err?"bad":u.rate>a.soft?"slow":"",style:{height:Math.max(3,u.rate/m*100)+"%"},title:`${C("%T",u.t)}: ${u.rate}/s, ${u.ms} ms, ${u.err} % errors`}))),a.dead?$("div.tb-foot",{},_s("Ask the client to start it again",()=>{n.revive(a,!0),B("open")},"pri")):null,$("small",{},Object.keys(g).length?`Seen from: ${Object.entries(g).map(([u,y])=>`${u} (${y})`).join(", ")}`:"No requests yet"))})),s.scrollTop=o};return e.append($("div.tbx",{},s)),Ws(t,o=>n.on(o),r)}},zs=[["now","Act today"],["week","This week"],["read","Worth reading"],["skip","Not for me"]],Ur={title:"Lookout",w:900,h:620,min:[340,360],desc:"news advisories feeds newsletters",create(e,t){let n=t.machine.tb,s=n.feeds,r=n.o.feeds,o="items",a=null,i=$("div.apptabs"),l=$("div.tb-body"),c=(...m)=>me(l,m),p=()=>st(l,()=>{if(te(G(i),...[["items","Articles"],["src","Sources"]].map(([u,y])=>$("button",{type:"button","data-k":u,class:u===o?"on":"",onClick:()=>{o=u,a=null,p()}},y))),G(l),o==="src"){c($("p.tb-lead",{},r.intro??"What do you want to hear about, and what not?"),...r.sources.map(u=>$("section.tb-src",{"data-s":u.id,class:s.src.has(u.id)?"on":""},$("div",{},$("b",{},u.name),$("small",{},`${u.kind}, ${u.rate}`),$("p",{},Re(u.about))),$("button.sw",{type:"button",class:s.src.has(u.id)?"on":"",ariaPressed:String(s.src.has(u.id)),ariaLabel:`Follow ${u.name}`,onClick:()=>{B("tick"),n.source(u.id,!s.src.has(u.id)),p()}},$("i")))));return}let m=n.items(),g=m.find(u=>u.id===a);if(g){let u=r.sources.find(h=>h.id===g.src),y=s.pick[g.id];c(_s("Back to the list",()=>{a=null,p()},"ghost"),$("article.tb-art",{},$("small",{},`${u.name}, ${g.at}`),$("h2",{},g.title),Gt(g.body)),$("p",{},"What do you do with it?"),$("div.tb-chips",{},zs.map(([h,w])=>$("button",{type:"button","data-v":h,class:y===h?"on":"",onClick:()=>{n.triage(g.id,h),B(g.want===h||!g.want?"good":"tick"),p()}},w))),y?$("p",{class:g.want&&y!==g.want?"tb-why":"tb-why ok",role:"status"},Re(g.want&&y!==g.want?g.no??"Look at your own tools once more.":g.why??"Good.")):null);return}m.length||c($("p.tb-lead",{},"You follow nobody yet. Open the tab Sources.")),c(...m.map(u=>$("button.tb-row",{type:"button","data-i":u.id,class:s.seen.has(u.id)?"seen":"",onClick:()=>{a=u.id,n.seen(u.id),p(),l.scrollTop=0}},$("b",{},u.title),$("small",{},`${r.sources.find(y=>y.id===u.src).name}, ${u.at}`),s.pick[u.id]?$("em",{class:u.want&&s.pick[u.id]!==u.want?"no":""},zs.find(([y])=>y===s.pick[u.id])[1]):null)))});return e.append($("div.tbx",{},i,l)),p(),{}}},zr={title:"Track Map",w:900,h:640,min:[340,360],desc:"learning plan specialist tracks",create(e,t){let n=t.machine.tb,s=n.path,r=$("div.tb-body"),o=null,a=()=>st(r,()=>{let i=n.tracks.find(l=>l.id===s.track);te(G(r),$("p.tb-lead",{},"Foundations is the trunk. The tracks are the branches. Choose one, see what carries it, and make a plan for one month."),...["Attack","Defend","Build","Deep","Practise"].map(l=>$("div.tb-g",{},$("h3",{},{Attack:"Attack, with permission",Defend:"Find and answer attacks",Build:"Attack and harden platforms",Deep:"Look inside programs and devices",Practise:"Practise with real tools and cases"}[l]),$("div.tb-chips",{},n.tracks.filter(c=>c.group===l).map(c=>$("button",{type:"button","data-t":c.id,class:c.id===s.track?"on":"",onClick:()=>{n.setPath({track:c.id}),t.state?.set("path.look",c.id),B("tick"),a()}},c.name))))),i?$("section.tb-t.good",{},$("header",{},$("b",{},i.name)),$("p",{},i.what),$("small",{},"These modules of Foundations carry it:"),$("ul.tb-needs",{},i.needs.map(l=>$("li",{},`${String(l).padStart(2,"0")} ${Fs[l]}`)))):null,$("h3",{},"My first month"),$("label.tb-in",{},"Hours in a week",$("input",{type:"number",min:0,max:60,value:s.hours||"",ariaLabel:"Hours a week",onChange:l=>{n.setPath({hours:+l.target.value}),a()}})),$("label.tb-in",{},"I look back every",$("select",{ariaLabel:"Day to look back",onChange:l=>{n.setPath({day:l.target.value}),a()}},["","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(l=>$("option",{value:l,selected:l===s.day},l||"choose a day")))),$("div.tb-steps",{},Us.map(([l,c])=>{let p=s.steps.some(m=>m.t===l);return $("label",{},$("input",{type:"checkbox",checked:p,ariaLabel:l,onChange:()=>{n.setPath({steps:p?s.steps.filter(m=>m.t!==l):[...s.steps,{t:l,k:c}]}),a()}}),l)})),$("div.tb-foot",{},$("button.btn.pri",{type:"button",onClick:()=>{o=n.savePath(),B(o.length?"bad":"good"),a()}},"Save my plan")),o?$("div",{class:o.length?"tb-why":"tb-why ok",role:"status"},o.length?o.map(l=>$("p",{},l)):"Saved as ~/learning-plan.md. See you on "+s.day+"."):null)});return e.append($("div.tbx",{},r)),a(),{}}},_r={casedesk:Mr,labplan:Gr,flash:jr,gauge:Fr,profiles:js,lookout:Ur,trackmap:zr};var Bs=`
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
@container app (max-width:660px){.tb-body{padding:12px 12px 20px}.tb-prof{flex-direction:column}.tb-pl{width:auto;flex-direction:row;border-right:0;border-bottom:1px solid var(--line);padding:8px;align-items:center}.tb-pl>button{flex:none}.tb-pl .btn{margin:0}.tb-grid{grid-template-columns:repeat(12,minmax(0,1fr))}.tb-needs{columns:1}.tb-meter{grid-template-columns:62px minmax(40px,1fr);}.tb-meter b{grid-column:1/-1}.tb-pm .apptabs{overflow-x:auto}}`;var Wr=e=>[e>>8&255,e&255],Ft=(e,t)=>(e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3])>>>0;function Br(e){let t=[],n=0;for(;n<e.length;){let s=e[n++];if(!(s&128))throw new RangeError("no OpenPGP data");let r;if(s&64){let a=[];for(;;){let i=e[n++];if(i<192)r=i;else if(i<224)r=(i-192<<8)+e[n++]+192;else if(i===255)r=Ft(e,n),n+=4;else{if(r=1<<(i&31),a.push(e.slice(n,n+r)),n+=r,n>=e.length)break;continue}if(!(r>=0)||n+r>e.length)throw new RangeError("cut off");a.push(e.slice(n,n+r)),n+=r;break}t.push({t:s&63,d:z(...a)});continue}let o=s&3;if(o===0?r=e[n++]:o===1?(r=e[n]*256+e[n+1],n+=2):o===2?(r=Ft(e,n),n+=4):r=e.length-n,!(r>=0)||n+r>e.length)throw new RangeError("cut off");t.push({t:s>>2&15,d:e.slice(n,n+r)}),n+=r}return t}function Hs(e){if(!qt(e))return e;let t=/-----BEGIN PGP [A-Z ]+-----\r?\n(?:[\w-]+: .*\r?\n)*\r?\n([\s\S]*?)(?:\n=[\w+/=]{4})?\s*-----END PGP/.exec(at(e));if(!t)return e;try{return U(t[1])}catch{return new Uint8Array}}var ki=ie("2b06010401da470f01");var Hr=e=>O(Xt(z([153],Wr(e.length),e))).toUpperCase();var jt=(e,t)=>{let n=e[t]*256+e[t+1]+7>>3;return[e.slice(t+2,t+2+n),t+2+n]};function Ks(e){let t=[],n=null;for(let s of Br(e))if(s.t===6){if(n={t:Ft(s.d,1),alg:s.d[5],fpr:Hr(s.d),uids:[],name:"unknown"},n.alg===22)n.pub=jt(s.d,7+s.d[6])[0].slice(1),n.name="ed25519";else if(n.alg===1){let[r,o]=jt(s.d,6),[a]=jt(s.d,o);n.rsa={type:"rsa",n:dt(r),e:dt(a)},n.name="rsa"+rn(n.rsa.n)}t.push(n)}else s.t===13&&n?.uids.push(at(s.d));return t}var Ii=Bs+Cn,Kr=e=>async t=>{let n=t.args.at(-1),s=n&&t.vfs.tryGet(t.abs(n));if(s?.t==="d")return t.err(`gpg: ${n}: read error: Is a directory
`),2;if(qn(s)&&t.args.some(r=>/^(-d|--decrypt)$/.test(r))){let r=ke(t.vfs,t.who.home,F(s));return r.e?(t.err(`gpg: decryption failed: No secret key
`),2):(t.err(`gpg: encrypted with cv25519 key, ID ${r.k.fpr.slice(-16)}, created ${new Date(r.k.t*1e3).toISOString().slice(0,10)}
      "${r.k.uids[0]}"
`),t.out(r.t),0)}try{return await e(t)}catch(r){if(!/for writing/.test(r?.message??""))throw r;let o=/"([^"]+)" for writing, ([^\n]*)/.exec(r.message);return t.err(`gpg: can't create '${o?.[1]??""}': ${o?.[2]??"Permission denied"}
gpg: dearmoring failed: ${o?.[2]??"Permission denied"}
`),2}},Ut={tmux:An,script:un,scriptreplay:hn,history:gn,ts:mt,pipx:Tt,pip:ze,pip3:ze,go:At,minisign:Fn,exiftool:pn,pass:Yn,oathtool:Xn,gitleaks:Qn,"7z":ss,clamscan:rs,sigtool:os,restic:cs,wg:ys,"wg-quick":$s,tidescan:xs,keel:Ss,...Es,logmoor:mt,shred:Ns,fstrim:Ps,blkdiscard:Rs};for(let e of["shred","fstrim","blkdiscard","script","scriptreplay","clamscan","sigtool","oathtool","pip","pip3","ts"]){let t=Ut[e];Ut[e]=n=>{let s=Wt[e==="pip3"?"pip":e];return n.args.at(-1)!=="--help"||!s?t(n):(n.out(`Usage: ${s.syn}
${s.sum[0].toUpperCase()+s.sum.slice(1)}.

`+(s.opts??[]).map(([r,o])=>(r.length>21?`  ${r}
${" ".repeat(26)}`:`  ${r}`.padEnd(26))+o+`
`).join("")),n.sh.note("help",e),0)}}var qs=e=>t=>{let n=t.vfs.aptKey;if(!n)return e(t);let s=r=>o=>r(String(o).replace(/NO_PUBKEY \w+/g,"NO_PUBKEY "+n));return e({...t,out:s(t.out),err:s(t.err)})},qr={apt:qs,"apt-get":qs,curl:ks,ip:vs,lsblk:Ls,cryptsetup:Is,gpg:Kr},Mi=Object.defineProperties({...Ut},Object.fromEntries(Object.entries(qr).map(([e,t])=>[e,{enumerable:!0,configurable:!0,get:()=>X[e]?t(X[e]):()=>127}]))),Vr=e=>{let t=e.indexOf(","),n=e.slice(t+1).trim(),s=n.lastIndexOf("/");return[e.slice(0,t).trim(),new RegExp(n.slice(1,s),n.slice(s+1))]},Di={...On,...Mn,...cn,...es,...is,...us,...Ts,...Ms,...Gs,deck:(e,t)=>!!e.tb?.sorted[t.trim()]?.ok,exitLike:(e,t,n)=>{let[s,r]=Vr(t);return n.lines.some(o=>(s==="bad"?o.code!==0:o.code===+s)&&r.test(o.s))},sameset:(e,t)=>{let[n,s]=t.split(/,\s*/).map(o=>e.vfs.tryGet(o)?.data);if(n==null||s==null)return!1;let r=o=>o.split(`
`).filter(Boolean).sort().join(`
`);return r(n)===r(s)},hassum:(e,t)=>{let[n,s]=t.split(/,\s*/).map(r=>e.vfs.tryGet(r));return n?.t==="f"&&s?.t==="f"&&String(n.data).toLowerCase().includes(O(A(F(s))))},sametime:(e,t)=>{let[n,s]=t.split(/,\s*/).map(r=>e.vfs.tryGet(r));return!!n&&!!s&&Math.abs(n.m-s.m)<1500},sums:(e,t)=>{let[n,s]=t.split(/,\s*/),r=e.vfs.tryGet(n),o=e.vfs.tryGet(s);if(r?.t!=="f"||o?.t!=="d")return!1;let a=[...o.c].filter(([i,l])=>l.t==="f"&&!/^SHA256SUMS|^INDEX/.test(i));return a.length>0&&a.every(([i,l])=>String(r.data).split(`
`).some(c=>c.startsWith(O(A(F(l))))&&c.endsWith(i)))},hasshort:(e,t)=>{let[n,s,r]=t.split(/,\s*/),o=e.vfs.tryGet(n),a=e.vfs.tryGet(s);return o?.t==="f"&&a?.t==="f"&&String(o.data).toLowerCase().includes(O(A(F(a))).slice(0,+r))},hostLike:(e,t)=>{let[n,s]=t.split(/,\s*/),r=t.slice(t.indexOf(", /",n.length+s.length)+2),o=r.lastIndexOf("/");return new RegExp(r.slice(1,o),r.slice(o+1)).test(e.net.remote?.[n]?.vfs.tryGet(s)?.data??"\0")},hostlink:(e,t)=>{let[n,s]=t.split(/,\s*/);return e.net.remote?.[n]?.vfs.tryGet(s,{follow:!1})?.t==="l"&&!!e.net.remote[n].vfs.tryGet(s)},hosttool:(e,t)=>{let[n,s,r]=t.split(/,\s*/),o=e.net.remote?.[n]?.vfs;return!!o&&(re(o,"/home/learner").some(a=>a.n===s&&(!r||a.v===r))||_e(o.tryGet("/home/learner/go/bin/"+s))?.v.replace("v","")===r||o.sys?.pkgs?.[s]?.st==="ii")},onceon:(e,t)=>{let[n,s,r]=t.split(/,\s*/);return(e.net.remote?.[n]?.vfs.tryGet(s)?.data??"").split(`
`).filter(o=>o.includes(r)).length===1},laterLike:(e,t,n)=>{let[s,r]=t.split(" >> ").map(a=>new RegExp(a.trim().slice(1,-1))),o=n.lines.findLastIndex(a=>s.test(a.s));return o>=0&&n.lines.findLastIndex(a=>a.code===0&&r.test(a.s))>o},feedok:e=>{let t=e.tb,n=t?.o.feeds;if(!n)return!1;let s=new Set(n.sources.filter(r=>r.good).map(r=>r.id));return n.items.filter(r=>s.has(r.src)&&r.want).every(r=>t.feeds.pick[r.id]===r.want)},ownkeys:(e,t)=>{let[n,s]=t.split(/,\s*/).map(r=>e.vmm?.find(r.trim())?.machine?.vfs.tryGet("/etc/ssh/ssh_host_ed25519_key.pub")?.data.split(" ")[1]);return!!n&&n!==s},vmfileLike:(e,t)=>{let[n,s]=t.split(/,\s*/),r=t.slice(t.indexOf(", /",n.length+s.length)+2),o=r.lastIndexOf("/");return new RegExp(r.slice(1,o),r.slice(o+1)).test(String(e.vmm?.find(n)?.machine?.vfs.tryGet(s)?.data??"\0"))},size2:(e,t)=>(e.vfs.tryGet(t.trim())?.data??"").length>60,wordsok:(e,t)=>{let[n,s,r,o]=t.split(/,\s*/),a=e.vfs.tryGet(n)?.data;if(a==null)return!1;let i=a.replace(/\n$/,"").split(`
`);return new Set(i).size===i.length&&i.every(l=>l===l.trim()&&l.length>=+s&&l.length<=+r)&&i.length===+o}};function Gi(e,t){let n=t.toolbox??{},s=e.vfs;if(e.user??=t.user??"learner",e.home??="/home/learner",!s)return;let r=e.user,o=e.home,a=(g,u,y={})=>s.put(g,{data:u,owner:g.startsWith(o)?r:"root",mtime:e.now()-(y.age??1)*864e5,...y});for(let g of Et)s.tryGet("/usr/bin")?.c.delete(g);for(let g of new Set(Object.values(e.net?.remote??{})))for(let u of Et)g.vfs?.tryGet("/usr/bin")?.c.delete(u);s.put("/usr/bin/python",{type:"l",target:"python3"}),n.pathbin===!0&&(e.profilePath=!0),mn(e,t),s.histTimes=()=>e.histTimes;let i=new Map,l=g=>Jt("toolbox/"+g,A),c=g=>{let u=s.tryGet(g);if(!u)throw new Error("toolbox.make: there is no "+g);return F(u)},p=g=>String(g).replace(/\{\{(\w+)\s+([^}]+)\}\}/g,(u,y,h)=>y==="sha256"?O(A(c(h.trim()))):y==="minikey"?Rt(i.get(h.trim())):y==="short"?O(A(c(h.trim()))).slice(0,8):u);for(let g of n.make??[]){let u={age:g.age??3,mode:g.mode?parseInt(g.mode,8):void 0,...g.owner?{owner:g.owner}:{}};if(g.pic)a(g.pic,M(dn(g)),{...u,bin:!g.pdf||void 0});else if(g.eicar)a(g.eicar,Se(),u);else if(g.minikey){let y=Pt(l(g.minikey));i.set(g.minikey,y),g.pub&&a(g.pub,We(y),u)}else if(g.minisig)a(g.minisig,Nt(i.get(g.key),c(g.file),g.comment??"signed"),u);else if(g.sevenz)a(g.sevenz,qe(Object.entries(g.files).map(([y,h])=>({n:y,b:P(h==="%EICAR%"?Se():h),m:Math.floor((e.now()-864e5)/6e4)*6e4})),g.pass,g.hide,l(g.sevenz)(16)),{...u,bin:!0});else if(g.into){let y=s.tryGet(g.into);y?y.data+=p(g.line)+`
`:a(g.into,p(g.line)+`
`,u)}else if(g.path)a(g.path,p(g.text),u);else throw new Error("toolbox.make: unknown step "+JSON.stringify(g).slice(0,80))}if(n.mykey){let g=e.keysOf.get(n.mykey),u=e.hidden.get(n.mykey),y=Vs(u);s.put(o+"/.gnupg",{type:"d",owner:r,mode:448});let h=s.tryGet(o+"/.gnupg/pubring.kbx"),w=h?JSON.parse(h.data.slice(4)):[];a(o+"/.gnupg/pubring.kbx","KBXf"+JSON.stringify([...w,{uids:[g.uid],t:g.t,alg:22,name:"ed25519",fpr:y,pub:O(g.pub),d:O(g.d),pw:null}]),{bin:!0,mode:384})}n.aptkey&&(s.aptKey=Vs(e.hidden.get(n.aptkey)).slice(-16)),n.pass&&Jn(e,n.pass);for(let g of n.installed??[]){let[u,y]=g.split(" "),h={name:r,...e.users[r]},w={args:["install",y],vfs:s,who:h,out(){},err(){},tty:!1,sh:{cmds:X,vars:{PATH:o+"/.local/bin"},get:()=>"",now:e.now,note(){},host:e.host},abs:d=>d};(u==="pipx"?Tt:At)(w)}if(n.range){s.range=new Ce(e,n.range),e.range=s.range;for(let g of n.range.targets??[])e.net?.dns&&(e.net.dns[g.host]=g.ip);n.range.whoami&&e.net?.dns&&(e.net.dns[n.range.whoami]=n.range.whoip??"192.0.2.80"),s.range.now=e.now}n.drives&&(s.drives=n.drives.map(g=>new Qe(e,g)));for(let g of n.repos??[])fs(e,g);e.tb=new nt(e,n),n.browser&&(e.browser=new tt(e,n.browser));for(let[g,u]of Object.entries(n.system??{}))s.put("/usr/local/bin/"+g,{data:`ELF${g}@v${u}#${Object.entries(de).find(([,y])=>y.app===g)?.[0]??g}`,bin:!0,mode:493,mtime:e.now()-9*864e5});if(e.host==="kestrel"){a(o+"/welcome.txt",`This is kestrel, your computer at Saltmarsh Testing.
Your password for sudo is: shellschool
`),s.put("/etc/motd",{data:`
  kestrel, Saltmarsh Testing. Only for work that somebody has allowed in writing.

`});for(let g of["Documents/server-list.txt","Documents/onboarding.txt","Downloads/definitely-not-a-prank.url","notes.txt"]){let u=g.lastIndexOf("/");s.tryGet(`${o}/${g.slice(0,Math.max(0,u))}`)?.c?.delete(g.slice(u+1))}}for(let g of n.scripts??[]){let u=0,y=w=>e.note?.("script."+g.id,w),h=async()=>{let w=++u;if(s.tryGet(g.path)?.t!=="f")return y("gone");if(!(s.get(g.path).mode&64)&&!g.sh)return y("mode");for(let d of g.cases){let f;try{f=await e.sys.runAs(r,d.run,{path:o+"/.local/bin:/usr/local/bin:/usr/bin:/bin",cwd:g.cwd??o})}catch{f={code:99,out:"",err:""}}if(w!==u)return;if(d.code==="bad"?f.code===0:f.code!==(d.code??0)||d.out&&!new RegExp(d.out).test((f.out+f.err).replace(/\n$/,"")))return y(d.id)}y("ok")};s.on((w,d)=>{(d===g.path||g.also?.includes(d))&&h()}),e.scriptTests=(e.scriptTests??[]).concat(h)}for(let[g,u]of Object.entries(n.leases??{})){let y=e.vmm?.find(g,!1);y&&(e.vmm.leases["hostonly|"+y.nics[0].mac]=u)}for(let[g,u]of Object.entries(n.webfile??{})){let y=e.vmm?.find(g,!1);y&&Object.defineProperty(y,"web",{configurable:!0,get:()=>y.machine?.vfs.tryGet(u)?.data,set(){}})}let m=e.started;e.started=g=>{m?.(g),e.desk=g.desk,e.tb.st=g.state,e.note??=(u,...y)=>g.state.note(u,...y),s.on(()=>{}),s.range&&s.range.on(()=>g.state.poke());for(let u of s.drives??[])u.on(()=>g.state.poke())}}var Vs=e=>Ks(Hs(it(e)))[0].fpr;export{_r as apps,Di as atoms,Mi as commands,Ii as css,Js as man,Gi as setup};
