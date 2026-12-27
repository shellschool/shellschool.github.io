import{c as j}from"./chunk.6KWD3SNN.js";import{d as T,j as W,k as J,m as E,n as x,p as H}from"./chunk.HBBGTWQV.js";import{a as O,d as P,e as D,f as M,h as C,i as q}from"./chunk.MKSCLQFE.js";var be={},S={r:"\x1B[0m",b:"\x1B[1m",dir:"\x1B[1;34m",exe:"\x1B[1;32m",link:"\x1B[1;36m",arc:"\x1B[1;31m",img:"\x1B[1;35m",red:"\x1B[1;31m",grn:"\x1B[32m",cyn:"\x1B[36m",mag:"\x1B[35m",yel:"\x1B[33m",dim:"\x1B[2m",bad:"\x1B[40;31;1m",stk:"\x1B[30;42m",suid:"\x1B[37;41m"},f=Object.create(null),Z=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],re=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],N=e=>String(e).padStart(2,"0"),we=e=>{if(e==="")return[];let t=e.split(`
`);return t.at(-1)===""&&t.pop(),t},K=e=>{if(e<1024)return String(e);let t="KMGTP",n=-1;do e/=1024,n++;while(e>=1024&&n<4);return(e<10?(Math.ceil(e*10)/10).toFixed(1):String(Math.ceil(e)))+t[n]},Q=(e,t,n,r)=>{e.err(`${e.name}: ${t} '${n}': ${r.message}
`)};function k(e,t){let n=new Date(t),r=n.getUTCFullYear(),s=n.getUTCMonth(),o=n.getUTCDate(),i=n.getUTCHours(),a=n.getUTCMinutes(),l=n.getUTCSeconds(),u=n.getUTCDay(),p=Math.floor((Date.UTC(r,s,o)-Date.UTC(r,0,1))/864e5)+1,g=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],d=["January","February","March","April","May","June","July","August","September","October","November","December"],c={Y:r,m:N(s+1),d:N(o),e:String(o).padStart(2),H:N(i),I:N(i%12||12),M:N(a),S:N(l),y:N(r%100),a:re[u],A:g[u],b:Z[s],h:Z[s],B:d[s],j:String(p).padStart(3,"0"),p:i<12?"AM":"PM",Z:"UTC",z:"+0000",u:u||7,w:u,s:Math.floor(t/1e3),n:`
`,t:"	","%":"%",N:String(t%1e3).padStart(3,"0")+"000000"};return e.replace(/%F/g,"%Y-%m-%d").replace(/%T/g,"%H:%M:%S").replace(/%R/g,"%H:%M").replace(/%D/g,"%m/%d/%y").replace(/%c/g,"%a %b %e %H:%M:%S %Y").replace(/%x/g,"%m/%d/%Y").replace(/%X/g,"%H:%M:%S").replace(/%(.)/g,($,h)=>c[h]??"%"+h)}var oe=(e,t)=>t-e>15778476e3||e>t+864e5?k("%b %e  %Y",e):k("%b %e %H:%M",e);f.pwd=e=>{e.out(e.sh.cwd+`
`)};f.cd=e=>{let t=e.args.filter(o=>o!=="-P"&&o!=="-L");if(t.length>1)return e.err(`bash: cd: too many arguments
`),1;let n=t[0]??e.sh.vars.HOME,r=n==="-";if(r&&(n=e.sh.vars.OLDPWD,!n))return e.err(`bash: cd: OLDPWD not set
`),1;let s=e.abs(n||".");try{let o=e.vfs.get(s,{who:e.who});if(o.t!=="d")throw new O("ENOTDIR");if(!e.vfs.can(o,"x",e.who))throw new O("EACCES")}catch(o){return e.err(`bash: cd: ${n}: ${o.message}
`),e.sh.note("denied",s),1}e.sh.vars.OLDPWD=e.sh.cwd,e.sh.cwd=s,e.sh.vars.PWD=s,r&&e.out(s+`
`),e.sh.note("cwd",s,t[0]??"~")};f.pushd=e=>{let t=e.sh.cwd,n=f.cd(e);if(n)return n;e.sh.dirs.unshift(t),f.dirs(e)};f.popd=e=>{let t=e.sh.dirs.shift();if(!t)return e.err(`bash: popd: directory stack empty
`),1;e.sh.vars.OLDPWD=e.sh.cwd,e.sh.cwd=t,e.sh.note("cwd",t),f.dirs(e)};f.dirs=e=>{e.out([e.sh.cwd,...e.sh.dirs].map(t=>t.startsWith(e.who.home)?"~"+t.slice(e.who.home.length):t).join(" ")+`
`)};f.whoami=e=>{e.out(e.who.name+`
`)};f.hostname=e=>{e.out((e.args[0]==="-I"?(e.sh.net.ip??"10.20.4.17")+" ":e.sh.host+(e.args[0]==="-f"?"."+(e.sh.net.domain??"harbourline.lab"):""))+`
`)};f.id=e=>{let[t,n]=x(e,"unGg"),r=n[0]??e.who.name,s=e.sh.users[r];if(!s)return e.err(`id: '${n[0]}': no such user
`),1;let o=i=>e.sh.users._groups?.[i]??s.gid;t.u?e.out((t.n?r:s.uid)+`
`):t.G?e.out(s.groups.map(i=>t.n?i:o(i)).join(" ")+`
`):t.g?e.out((t.n?s.group:s.gid)+`
`):e.out(`uid=${s.uid}(${r}) gid=${s.gid}(${s.group}) groups=${s.groups.map(i=>`${o(i)}(${i})`).join(",")}
`)};f.groups=e=>{let t=e.args[0],n=e.sh.users[t??e.who.name];if(!n||t==="_groups")return e.err(`groups: '${t}': no such user
`),1;e.out((t?t+" : ":"")+n.groups.join(" ")+`
`)};f.uname=e=>{let[t]=x(e,"asnrmovpi"),n={s:"Linux",n:e.sh.host,r:"6.8.0-49-generic",v:"#49-Ubuntu SMP PREEMPT_DYNAMIC",m:"x86_64",o:"GNU/Linux"};e.out((t.a?Object.values(n):(Object.keys(t).length?Object.keys(n).filter(r=>t[r]):["s"]).map(r=>n[r])).join(" ")+`
`)};f.date=e=>{let[t,n]=x(e,"uId:R",{utc:"u","date:":"d","iso-8601":"I"}),r=e.sh.now();if(t.d){let s=t.d.startsWith("@")?+t.d.slice(1)*1e3:Date.parse(/\d:\d/.test(t.d)?t.d+" UTC":t.d),o=/^(yesterday|tomorrow|now|today)$/.exec(t.d);if(o)r+={yesterday:-864e5,tomorrow:864e5}[o[1]]??0;else if(B(t.d,r))r=B(t.d,r);else{if(Number.isNaN(s))return e.err(`date: invalid date '${t.d}'
`),1;r=s}}e.out(k(n[0]?.startsWith("+")?n[0].slice(1):t.I?"%F":"%a %b %e %H:%M:%S %Z %Y",r)+`
`)};f.cal=e=>{let t=new Date(e.sh.now()),n=t.getUTCFullYear(),r=t.getUTCMonth(),s=!1,o=e.args.filter(u=>u!=="-1"),i=["january","february","march","april","may","june","july","august","september","october","november","december"],a=u=>{let p=/^\d+$/.test(u)?+u-1:i.findIndex(g=>u.length>2&&g.startsWith(u.toLowerCase()));if(p<0||p>11)throw new E(`cal: ${u} is neither a month number (1..12) nor a name`,1);return p};if(o.length>2)throw new E(`cal: bad usage
Try 'cal --help' for more information.`,1);if(o.length===2?(r=a(o[0]),n=+o[1]):o[0]==="-y"?s=!0:o.length&&(/^\d{3,4}$/.test(o[0])?(n=+o[0],s=!0):r=a(o[0])),!(n>=1&&n<=9999))throw new E("cal: year is not in the range 1..9999",1);let l=u=>{let p=new Date(Date.UTC(n,u,1)).getUTCDay(),g=new Date(Date.UTC(n,u+1,0)).getUTCDate(),d=`${i[u][0].toUpperCase()}${i[u].slice(1)} ${n}`;if(n===1752&&u===8)return" ".repeat(3)+d+`
Su Mo Tu We Th Fr Sa
       1  2 14 15 16
17 18 19 20 21 22 23
24 25 26 27 28 29 30
`;let c=" ".repeat(Math.floor((20-d.length)/2))+d+`
Su Mo Tu We Th Fr Sa
`+"   ".repeat(p);for(let $=1;$<=g;$++)c+=($===t.getUTCDate()&&u===t.getUTCMonth()&&n===t.getUTCFullYear()&&e.tty?`\x1B[7m${String($).padStart(2)}\x1B[0m`:String($).padStart(2))+(($+p)%7===0||$===g?`
`:" ");return c};e.out(s?i.map((u,p)=>l(p)).join(`
`):l(r))};f.uptime=e=>{e.out(` ${k("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: 0.18, 0.22, 0.19
`)};f.clear=e=>{e.term.clear()};f.reset=f.clear;f.tty=e=>{e.out(`/dev/pts/0
`)};function X(e,t,n,r){return e.t==="d"?e.mode&512&&e.mode&2?S.stk:S.dir:e.t==="l"?n&&!n.exists(r)?S.bad:S.link:e.mode&2048?S.suid:e.mode&73?S.exe:/\.(tar|gz|tgz|zip|bz2|xz|deb|7z)$/.test(t)?S.arc:/\.(png|jpe?g|gif|svg|webp)$/.test(t)?S.img:""}function ee(e,t){if(!e.length)return"";let n=e.length;for(let r=Math.min(n,12);r>1;r--){let s=Math.ceil(n/r),o=[];for(let i=0;i<r;i++){let a=e.slice(i*s,(i+1)*s);if(!a.length)break;o.push(Math.max(...a.map(l=>l.w)))}if(o.reduce((i,a)=>i+a,0)+2*(o.length-1)<=t&&o.length>1){let i="";for(let a=0;a<s;a++){let l="";for(let u=0;u<o.length;u++){let p=e[u*s+a];p&&(l+=p.s+((u+1)*s+a<n?" ".repeat(o[u]-p.w+2):""))}i+=l+`
`}return i}}return e.map(r=>r.s+`
`).join("")}f.ls=e=>{let[t,n]=x(e,"laA1htSrRdiFsnpcoGgU",{all:"a","almost-all":"A","human-readable":"h",reverse:"r",recursive:"R",directory:"d",inode:"i",classify:"F",color:"color","color:":"color","time-style:":"ts"},{code:2}),r=t.color?t.color!=="never"&&(t.color!=="auto"||e.tty)&&(t.color!==!0||!0):e.tty,s=0,o=e.sh.now();(t.n||t.o||t.g)&&(t.l=!0);let i=(h,m,v)=>{let b=r?X(m,h,e.vfs,v):"",y=e.tty&&/[\s'"()&;$*?]/.test(h)?h.includes("'")?`"${h}"`:`'${h}'`:h,w=t.F?m.t==="d"?"/":m.t==="l"?"@":m.mode&73?"*":"":t.p&&m.t==="d"?"/":"";return{s:(t.i?m.ino+" ":"")+(b?b+y+S.r:y)+w,w:(t.i?String(m.ino).length+1:0)+y.length+w.length}},a=h=>{let m=t.t?(y,w)=>w[1].m-y[1].m:t.S?(y,w)=>e.vfs.size(w[1])-e.vfs.size(y[1]):()=>0;if(h=[...h].sort(m),t.r&&h.reverse(),!t.l){let y=h.map(([w,R,U])=>i(w,R,U));e.out(e.tty&&!t[1]?ee(y,e.term?.cols??80):y.map(w=>w.s+`
`).join(""));return}let v=h.map(([y,w,R])=>{let U=e.vfs.size(w);return[(t.i?w.ino+" ":"")+C(w)+(w.acl?"+":""),String(w.t==="d"?2+[...w.c.values()].filter(se=>se.t==="d").length:w.links??1),t.g?null:t.n?String(e.sh.users[w.u]?.uid??0):w.u,t.o?null:t.n?String(e.sh.users._groups?.[w.g]??0):w.g,t.h?K(U):String(U),oe(w.m,o),(t.i?i(y,w,R).s.replace(/^\d+ /,""):i(y,w,R).s)+(w.t==="l"?" -> "+(r&&e.vfs.exists(R)?X(e.vfs.get(R),M(w.target))+w.target+S.r:w.target):"")]}),b=[0,1,2,3,4].map(y=>Math.max(0,...v.map(w=>w[y]?.length??0)));e.out(v.map(y=>[y[0],y[1].padStart(b[1]),y[2]?.padEnd(b[2]),y[3]?.padEnd(b[3]),y[4].padStart(b[4]),y[5],y[6]].filter(w=>w!=null).join(" ")+`
`).join(""))},l=h=>{let m=h.reduce((v,[,b])=>v+(b.t==="l"?0:Math.ceil(e.vfs.size(b)/4096)*4),0);return t.h?K(m*1024):m},u=h=>{let m=e.vfs.list(h,e.who).map(([v,b])=>[v,b,P(v,h)]);if(!t.a&&!t.A&&(m=m.filter(([v])=>!v.startsWith("."))),t.a){let v=e.vfs.get(h),b=e.vfs.get(D(h));m=[[".",v,h],["..",b,D(h)],...m]}return m},p=[],g=[];for(let h of n.length?n:["."]){let m=e.abs(h);try{let v=e.vfs.get(m,{who:e.who,follow:!t.l&&!t.d}),b=v.t==="l"&&h.endsWith("/");(v.t==="d"||b)&&!t.d?g.push([h,m]):p.push([h,v,m])}catch(v){e.err(`ls: cannot access '${h}': ${v.message}
`),s=2}}p.length&&a(p);let d=g.length>1||p.length||n.length>1||t.R,c=!p.length,$=(h,m)=>{c||e.out(`
`),c=!1,d&&e.out(h+`:
`);let v;try{v=u(m)}catch(b){e.err(`ls: cannot open directory '${h}': ${b.message}
`),e.sh.note("denied",m),s=2;return}if(t.l&&e.out(`total ${l(v)}
`),a(v),e.sh.note("listed",m),t.R)for(let[b,y,w]of v)y.t==="d"&&b!=="."&&b!==".."&&$(h.replace(/\/$/,"")+"/"+b,w)};for(let[h,m]of g)$(h,m);return s};f.dir=f.ls;f.tree=e=>{let[t,n]=x(e,"adL:fph",{}),r=0,s=0,o=t.L?+t.L:99;for(let i of n.length?n:["."]){let a=e.abs(i);if(!e.vfs.exists(a)){e.out(`${i}  [error opening dir]
`);continue}e.out((e.tty?S.dir+i+S.r:i)+`
`);let l=(u,p,g)=>{if(g>o)return;let d;try{d=e.vfs.list(u,e.who)}catch{return}d=d.filter(([c,$])=>(t.a||!c.startsWith("."))&&(!t.d||$.t==="d")),d.forEach(([c,$],h)=>{let m=h===d.length-1,v=e.tty?X($,c,e.vfs,P(c,u)):"";e.out(`${p}${m?"└── ":"├── "}${t.p?`[${C($)}]  `:""}${v}${c}${v?S.r:""}${$.t==="l"?" -> "+$.target:""}
`),$.t==="d"?(r++,l(P(c,u),p+(m?"    ":"│   "),g+1)):s++})};l(a,"",1)}e.out(`
${r} director${r===1?"y":"ies"}${t.d?"":`, ${s} file${s===1?"":"s"}`}
`)};f.stat=e=>{let[t,n]=x(e,"c:L",{"format:":"c"});if(!n.length)throw new E(`stat: missing operand
Try 'stat --help' for more information.`);let r=0;for(let s of n){let o;try{o=e.vfs.get(e.abs(s),{who:e.who,follow:!!t.L})}catch(g){e.err(`stat: cannot statx '${s}': ${g.message}
`),r=1;continue}let i=e.vfs.size(o),a={d:"directory",f:i?"regular file":"regular empty file",l:"symbolic link"}[o.t],l=e.sh.users[o.u]?.uid??0,u=e.sh.users._groups?.[o.g]??0,p=k("%F %T.000000000 +0000",o.m);if(t.c){e.out(t.c.replace(/%(.)/g,(g,d)=>({a:q(o),A:C(o),U:o.u,G:o.g,u:l,g:u,s:i,n:s,F:a,y:p,Y:Math.floor(o.m/1e3),i:o.ino,h:o.links??2})[d]??"%"+d)+`
`);continue}e.out(`  File: ${s}${o.t==="l"?" -> "+o.target:""}
  Size: ${String(i).padEnd(10)}	Blocks: ${String(Math.ceil(i/4096)*8).padEnd(10)} IO Block: 4096   ${a}
Device: 252,1	Inode: ${o.ino}      Links: ${o.links??2}
Access: (${o.mode.toString(8).padStart(4,"0")}/${C(o)})  Uid: (${String(l).padStart(5)}/${o.u.padStart(8)})   Gid: (${String(u).padStart(5)}/${o.g.padStart(8)})
Access: ${p}
Modify: ${p}
Change: ${p}
 Birth: ${p}
`)}return r};var ie=[[/^\x7fELF/,"ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, for GNU/Linux 3.2.0, stripped"],[/^MZ/,"PE32+ executable (GUI) x86-64, for MS Windows, 6 sections"],[/^\x89PNG/,"PNG image data, 1280 x 720, 8-bit/color RGBA, non-interlaced"],[/^\xff\xd8\xff/,"JPEG image data, JFIF standard 1.01, aspect ratio, density 72x72, segment length 16, baseline, precision 8, 1600x1200, components 3"],[/^GIF8/,"GIF image data, version 89a, 480 x 270"],[/^%PDF-(\d\.\d)/,e=>`PDF document, version ${e[1]}`],[/^PK\x03\x04/,"Zip archive data, at least v2.0 to extract, compression method=store"],[/^\x1f\x8b/,"gzip compressed data, from Unix"],[/^SQLite format 3/,"SQLite 3.x database"]];function ae(e){if(e.t==="d")return e.mode&512?"sticky, directory":"directory";if(e.t==="l")return`symbolic link to ${e.target}`;let t=e.dyn?e.dyn():e.data;if(!t.length)return"empty";for(let[n,r]of ie){let s=n.exec(t);if(s)return typeof r=="function"?r(s):r}return t.slice(257,262)==="ustar"?"POSIX tar archive (GNU)":/^#!\s*\/(usr\/)?bin\/(env )?(ba)?sh/.test(t)?"Bourne-Again shell script, ASCII text executable":/^#!.*python/.test(t)?"Python script, ASCII text executable":/^<\?php/.test(t)?"PHP script, ASCII text":/^\s*<!doctype html|^\s*<html/i.test(t)?"HTML document, ASCII text":/^\s*[[{]/.test(t)&&/[\]}]\s*$/.test(t)?"JSON text data":/^-----BEGIN OPENSSH PRIVATE KEY/.test(t)?"OpenSSH private key":e.bin?"data":/\.csv$/.test("")?"CSV text":(/[^\x00-\x7f]/.test(t)?"Unicode text, UTF-8 text":"ASCII text")+(t.split(`
`).some(n=>n.length>300)?", with very long lines":"")}f.file=e=>{let[t,n]=x(e,"bi",{brief:"b"});if(!n.length)throw new E("Usage: file [-b] [file ...]");let r=Math.max(...n.map(s=>s.length));for(let s of n){let o;try{let i=e.vfs.get(e.abs(s),{who:e.who,follow:!1});o=i.t==="f"&&!e.vfs.can(i,"r",e.who)?"regular file, no read permission":ae(i),e.sh.note("filetype",e.abs(s))}catch{o=`cannot open \`${s}' (No such file or directory)`}e.out((t.b?"":`${s}:`.padEnd(r+2))+o+`
`)}};var A=(e,t,n=1)=>{if(t.length<n)throw new E(`${e.name}: missing ${t.length?`destination file operand after '${t[0]}'`:e.name==="mkdir"||e.name==="rm"||e.name==="rmdir"||n===1?"operand":"file operand"}
Try '${e.name} --help' for more information.`)},B=(e,t)=>{let n=/^(\d+)\s+(minute|hour|day|week|month|year)s?\s+ago$/.exec(String(e).trim());return n?t-n[1]*{minute:6e4,hour:36e5,day:864e5,week:6048e5,month:2592e6,year:31536e6}[n[2]]:/^yesterday$/.test(e)?t-864e5:NaN};f.touch=e=>{let[t,n]=x(e,"acmd:t:r:",{"date:":"d"});if(!n.length)throw new E(`touch: missing file operand
Try 'touch --help' for more information.`);let r=0;for(let s of n){let o=e.abs(s);try{let i=e.vfs.tryGet(o,{who:e.who});if(i){if(!e.vfs.can(i,"w",e.who))throw new O("EACCES");i.m=t.d&&(B(t.d,e.sh.now())||Date.parse(t.d+" UTC"))||e.sh.now(),e.vfs.changed("meta",o)}else t.c||e.vfs.write(o,"",e.who)}catch(i){e.err(`touch: cannot touch '${s}': ${i.message}
`),r=1}}return r};f.mkdir=e=>{let[t,n]=x(e,"pvm:",{parents:"p",verbose:"v","mode:":"m"});A(e,n);let r=0;for(let s of n)try{for(let o of e.vfs.mkdir(e.abs(s),e.who,{parents:t.p,mode:t.m?parseInt(t.m,8):void 0}))t.v&&e.out(`mkdir: created directory '${e.sh.pretty(o)}'
`)}catch(o){Q(e,"cannot create directory",s,o),e.err("",r=1)}return r};f.rmdir=e=>{let[t,n]=x(e,"pv",{verbose:"v"});A(e,n);let r=0;for(let s of n)try{e.vfs.rmdir(e.abs(s),e.who),t.v&&e.out(`rmdir: removing directory, '${s}'
`)}catch(o){e.err(`rmdir: failed to remove '${s}': ${o.message}
`),r=1}return r};f.rm=async e=>{let[t,n]=x(e,"rRfivdI",{recursive:"r",force:"f",verbose:"v",interactive:"i","no-preserve-root":"npr"});if(!n.length){if(t.f)return 0;A(e,n)}let r=t.r||t.R,s=0;for(let o of n){let i=e.abs(o);if(i==="/"||o==="/*")return e.sh.note("rmroot",!!t.npr),t.npr&&e.who.name==="root"?(await e.term?.meltdown?.(),0):(e.err(`rm: it is dangerous to operate recursively on '/'
rm: use --no-preserve-root to override this failsafe
`),1);if(/(^|\/)\.\.?$/.test(o)){e.err(`rm: refusing to remove '.' or '..' directory: skipping '${o}'
`),s=1;continue}try{let a=e.vfs.get(i,{who:e.who,follow:!1});if(a.t==="d"&&!r)if(t.d&&!a.c.size)e.vfs.rmdir(i,e.who);else throw new O("EISDIR");if(t.i||!t.f&&a.t==="f"&&!e.vfs.can(a,"w",e.who)&&e.term){let l=t.i?`rm: remove ${a.t==="d"?"directory":e.vfs.size(a)?"regular file":"regular empty file"} '${o}'? `:`rm: remove write-protected regular file '${o}'? `;if(!/^y/i.test(await e.term.ask(l)))continue}if(t.v)for(let l of[...e.vfs.descend(i,e.who)].reverse())e.out(`removed ${l.node.t==="d"?"directory ":""}'${o+l.path.slice(i.length)}'
`);e.vfs.tryGet(i,{follow:!1})&&e.vfs.remove(i,e.who,{recursive:r})}catch(a){if(!(a instanceof O))throw a;if(t.f&&a.code==="ENOENT")continue;Q(e,"cannot remove",o,a),s=1}}return s};f.unlink=e=>{A(e,e.args),e.vfs.remove(e.abs(e.args[0]),e.who)};function te(e,t,n){let r=e.name==="mv",[s,o]=x(e,r?"finvut:":"rRapfinvut:",{recursive:"r",archive:"a",force:"f",interactive:"i","no-clobber":"n",verbose:"v",preserve:"p",update:"u","target-directory:":"t"}),i=s.t?[...o,s.t]:o;A(e,i,2);let a=i.at(-1),l=i.slice(0,-1),u=e.abs(a),p=e.vfs.tryGet(u,{who:e.who}),g=0;return l.length>1&&p?.t!=="d"?(e.err(`${e.name}: target '${a}'${p?" is not a directory":": No such file or directory"}
`),1):(async()=>{for(let d of l){let c=e.abs(d),$=u,h=a;try{let m=e.vfs.get(c,{who:e.who,follow:!r});if(p?.t==="d")$=P(M(c),u),h=a.replace(/\/$/,"")+"/"+M(c);else if(a.endsWith("/"))throw Object.assign(new O("ENOTDIR"),{cr:!0});if(m.t==="d"&&!r&&!(s.r||s.R||s.a)){e.err(`cp: -r not specified; omitting directory '${d}'
`),g=1;continue}if(c===$){e.err(`${e.name}: '${d}' and '${h}' are the same file
`),g=1;continue}if(m.t==="d"&&($+"/").startsWith(c+"/")){e.err(`${e.name}: cannot ${r?"move":"copy"} ${r?`'${d}' to a subdirectory of itself, '${h}'`:`a directory, '${d}', into itself, '${h}'`}
`),g=1;continue}let v=e.vfs.tryGet($,{who:e.who});if(v){if(s.n||s.i&&!/^y/i.test(await e.term.ask(`${e.name}: overwrite '${h}'? `)))continue;if(v.t==="d"&&m.t!=="d"){e.err(`${e.name}: cannot overwrite directory '${h}' with non-directory
`),g=1;continue}}r||e.sh.note("read",c),t(c,$,s),s.v&&e.out(r?`renamed '${d}' -> '${h}'
`:`'${d}' -> '${h}'
`)}catch(m){if(!(m instanceof O))throw m;let v=!e.vfs.tryGet(c,{who:e.who,follow:!1});e.err(m.code==="EACCES"&&!v&&!r&&!e.vfs.can(e.vfs.get(c),"r",e.who)?`cp: cannot open '${d}' for reading: Permission denied
`:v?`${e.name}: cannot stat '${d}': ${m.message}
`:r?`mv: cannot move '${d}' to '${h}': ${m.message}
`:`cp: cannot create regular file '${h}': ${m.message}
`),g=1}}return g})()}f.cp=e=>te(e,(t,n,r)=>e.vfs.copy(t,n,e.who,!!(r.p||r.a)));f.mv=e=>te(e,(t,n)=>e.vfs.move(t,n,e.who));f.ln=e=>{let[t,n]=x(e,"sfv",{symbolic:"s",force:"f"});A(e,n);let r=n[0],s=n[1]??M(r);e.vfs.tryGet(e.abs(s),{who:e.who})?.t==="d"&&(s=s.replace(/\/$/,"")+"/"+M(r));try{t.f&&e.vfs.tryGet(e.abs(s),{follow:!1})&&e.vfs.remove(e.abs(s),e.who),e.vfs.link(t.s?r:e.abs(r),e.abs(s),e.who,{hard:!t.s}),t.v&&e.out(`'${s}' ${t.s?"->":"=>"} '${r}'
`)}catch(o){return e.err(o.code==="EPERM"?`ln: ${r}: hard link not allowed for directory
`:`ln: failed to ${o.code==="ENOENT"?"access":"create "+(t.s?"symbolic":"hard")+" link"} '${o.code==="ENOENT"?r:s}': ${o.message}
`),1}};f.readlink=e=>{let[t,n]=x(e,"fn"),r=e.abs(n[0]??""),s=e.vfs.tryGet(r,{follow:!1});if(t.f)return e.out(e.vfs.real(r)+`
`),0;if(s?.t!=="l")return 1;e.out(s.target+`
`)};f.realpath=e=>{A(e,e.args);let t=0;for(let n of e.args)try{e.out(e.vfs.real(e.abs(n),{who:e.who})+`
`)}catch(r){e.err(`realpath: ${n}: ${r.message}
`),t=1}return t};f.basename=e=>{A(e,e.args);let t=M(e.args[0].replace(/\/+$/,"")||"/"),n=e.args[1];n&&t.endsWith(n)&&t!==n&&(t=t.slice(0,-n.length)),e.out(t+`
`)};f.dirname=e=>{A(e,e.args);let t=e.args[0].replace(/\/+$/,"");e.out((t.includes("/")?D(t):".")+`
`)};f.mktemp=e=>{let[t,n]=x(e,"dqtup:",{directory:"d",quiet:"q",tmpdir:"p","dry-run":"u"}),r=l=>Array.from({length:l},()=>"abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*56)]).join(""),s=n[0]??"tmp.XXXXXXXXXX",o=/(X{3,})(\.[^/X]*)?$/.exec(s);if(!o)return e.err(`mktemp: too few X's in template '${s}'
`),1;s=s.slice(0,o.index)+r(o[1].length)+(o[2]??"");let i=n[0]===void 0||t.t||t.p!==void 0?t.p||e.sh.get("TMPDIR")||"/tmp":"",a=e.abs(i?i.replace(/\/$/,"")+"/"+s:s);if(t.u)return e.out(a+`
`),0;try{t.d?e.vfs.mkdir(a,e.who,{mode:448}):e.vfs.write(a,"",e.who,{mode:384})}catch(l){return t.q||e.err(`mktemp: failed to create ${t.d?"directory":"file"} via template '${n[0]??s}': ${l.message}
`),1}e.out(a+`
`)};f.shred=e=>{let[t,n]=x(e,"uvzn:");A(e,n);for(let r of n){let s=e.abs(r),o=e.vfs.get(s,{who:e.who});if(t.v)for(let i=1;i<=+(t.n??3);i++)e.err(`shred: ${r}: pass ${i}/${t.n??3} (random)...
`);e.vfs.write(s,Array.from({length:e.vfs.size(o)},()=>String.fromCharCode(Math.random()*256)).join(""),e.who,{bin:!0}),t.u&&e.vfs.remove(s,e.who)}};function le(e,t,n){if(/^[0-7]{1,4}$/.test(e))return parseInt(e,8);let r=t.mode;for(let s of e.split(",")){let o=/^([ugoa]*)((?:[+\-=](?:[rwxXst]*|[ugo]))+)$/.exec(s);if(!o)return null;let i=o[1]||"a",a=o[1]?511:511&~n;for(let[,l,u]of o[2].matchAll(/([+\-=])([rwxXst]*|[ugo])/g)){let p=0;if(/^[ugo]$/.test(u)){let $=r>>{u:6,g:3,o:0}[u]&7;p=$|$<<3|$<<6}else u.includes("r")&&(p|=292),u.includes("w")&&(p|=146),(u.includes("x")||u.includes("X")&&(t.t==="d"||r&73))&&(p|=73);let g=0;/[ua]/.test(i)&&(g|=448),/[ga]/.test(i)&&(g|=56),/[oa]/.test(i)&&(g|=7);let d=0;u.includes("s")&&(/[ua]/.test(i)&&(d|=2048),/[ga]/.test(i)&&(d|=1024)),u.includes("t")&&(d|=512);let c=p&g&a|d;l==="+"?r|=c:l==="-"?r&=~c:r=r&~g|c}}return r}var ne=(e,t,n,r)=>{let s=e.abs(t);if(!n.R)return r(s,e.vfs.get(s,{who:e.who}));for(let o of e.vfs.descend(s,e.who))o.node.t!=="l"&&r(o.path,o.node)};f.chmod=e=>{let t=e.args.filter(o=>/^-[Rvcf]+$/.test(o)||o.startsWith("--")).join(""),n=e.args.filter(o=>!(/^-[Rvcf]+$/.test(o)||o.startsWith("--"))),r={R:/R|recursive/.test(t),v:/v/.test(t.replace("recursive",""))};if(n.length<2)throw new E(`chmod: missing operand${n.length?` after '${n[0]}'`:""}
Try 'chmod --help' for more information.`);let s=0;for(let o of n.slice(1))try{ne(e,o,r,(i,a)=>{let l=le(n[0],a,e.vfs.umask);if(l==null)throw new E(`chmod: invalid mode: '${n[0]}'
Try 'chmod --help' for more information.`);let u=a.mode;e.vfs.chmod(i,l,e.who),r.v&&e.out(`mode of '${e.sh.pretty(i)}' ${u===l?"retained as":"changed from "+u.toString(8).padStart(4,"0")+" ("+C({...a,mode:u}).slice(1)+") to"} ${l.toString(8).padStart(4,"0")} (${C(a).slice(1)})
`)})}catch(i){if(!(i instanceof O))throw i;e.err(i.code==="EPERM"?`chmod: changing permissions of '${o}': ${i.message}
`:`chmod: cannot access '${o}': ${i.message}
`),s=1}return s};f.chown=e=>{let[t,n]=x(e,"Rv",{recursive:"R"});if(n.length<2)throw new E(`${e.name}: missing operand${n.length?` after '${n[0]}'`:""}
Try '${e.name} --help' for more information.`);let[r,s]=e.name==="chgrp"?["",n[0]]:n[0].split(/[:.]/),o=e.sh.users._groups??{};if(r&&!e.sh.users[r])return e.err(`chown: invalid user: '${n[0]}'
`),1;if(s&&!(s in o))return e.err(`${e.name}: invalid group: '${n[0]}'
`),1;s===""&&r&&(s=e.sh.users[r].group);let i=0;for(let a of n.slice(1))try{ne(e,a,t,l=>e.vfs.chown(l,r,s,e.who))}catch(l){if(!(l instanceof O))throw l;e.err(l.code==="EPERM"?`${e.name}: changing ${r?"ownership":"group"} of '${a}': ${l.message}
`:`${e.name}: cannot access '${a}': ${l.message}
`),i=1}return i};f.chgrp=f.chown;f.umask=e=>{let t=e.args[0];if(!t)return e.out(e.vfs.umask.toString(8).padStart(4,"0")+`
`),0;if(t==="-S"){let n=511&~e.vfs.umask;return e.out(["u","g","o"].map((r,s)=>`${r}=${["r","w","x"].filter((o,i)=>n>>(2-s)*3&4>>i).join("")}`).join(",")+`
`),0}if(!/^[0-7]{1,4}$/.test(t))return e.err(`bash: umask: ${t}: octal number out of range
`),1;e.vfs.umask=parseInt(t,8)};var Y=e=>e.replace(/\\(n|t|r|a|b|e|\\|0?[0-7]{1,3}|x[0-9a-fA-F]{1,2})/g,(t,n)=>({n:`
`,t:"	",r:"\r",a:"",b:"\b",e:"\x1B","\\":"\\"})[n]??String.fromCharCode(n[0]==="x"?parseInt(n.slice(1),16):parseInt(n,8)));f.echo=e=>{let t=[...e.args],n=!0,r=!1;for(;/^-[neE]+$/.test(t[0]??"");){let o=t.shift();o.includes("n")&&(n=!1),o.includes("e")&&(r=!0)}let s=t.join(" ");e.out((r?Y(s):s)+(n?`
`:""))};function fe(e,t){let n="",r=0,s=Y(e),o=()=>{n+=s.replace(/%([-+ 0#]*)(\*|\d+)?(?:\.(\d+))?([sdiufxXocbeq%])/g,(i,a,l,u,p)=>{if(p==="%")return"%";l==="*"&&(l=t[r++]);let g=t[r++]??"",d;if(p==="s"||p==="b"||p==="q")d=p==="b"?Y(g):p==="q"?g===""?"''":/[\x00-\x1f\x7f]/.test(g)?`$'${g.replace(/[\\']/g,"\\$&").replace(/[\x00-\x1f\x7f]/g,c=>({"	":"\\t","\n":"\\n","\r":"\\r","\x1B":"\\E"})[c]??"\\"+c.charCodeAt(0).toString(8).padStart(3,"0"))}'`:g.replace(/[^\w@%+=:,./-]/g,"\\$&"):g,u&&(d=d.slice(0,+u));else if(p==="c")d=g[0]??"";else{let c=g.startsWith("'")||g.startsWith('"')?g.charCodeAt(1):Number(g)||0;d=p==="f"?c.toFixed(+(u??6)):p==="e"?c.toExponential(+(u??6)):p==="x"?Math.trunc(c).toString(16):p==="X"?Math.trunc(c).toString(16).toUpperCase():p==="o"?Math.trunc(c).toString(8):String(Math.trunc(c)),a.includes("+")&&c>=0&&(d="+"+d)}return l=+(l||0),a.includes("-")?d.padEnd(l):a.includes("0")&&p!=="s"?d[0]==="-"?"-"+d.slice(1).padStart(l-1,"0"):d.padStart(l,"0"):d.padStart(l)})};do o();while(r<t.length&&r>0&&/%[^%]/.test(s));return n}f.printf=e=>{let t=[...e.args],n=null;if(t[0]==="-v"&&(n=t[1],t=t.slice(2),!n||!/^[A-Za-z_]\w*(\[.*\])?$/.test(n)))return e.err(`bash: printf: \`${n??""}': not a valid identifier
`),1;if(t[0]==="--"&&t.shift(),!t.length)return e.err(`printf: usage: printf [-v var] format [arguments]
`),2;let r=fe(t[0],t.slice(1));n?e.sh.set(n,r):e.out(r)};f.true=()=>0;f[":"]=()=>0;f.false=()=>1;f.export=e=>{if(e.args[0]==="-n"){for(let t of e.args.slice(1))e.sh.exported.delete(t.split("=")[0]);return 0}if(e.args[0]==="-f"){for(let t of e.args.slice(1)){if(!e.sh.funcs[t])return e.err(`bash: export: ${t}: not a function
`),1;e.sh.note("exported-func",t)}return 0}if(!e.args.length||e.args[0]==="-p"){e.out([...e.sh.exported].sort().map(t=>`declare -x ${t}="${e.sh.vars[t]??""}"
`).join(""));return}for(let t of e.args){let n=t.indexOf("="),r=n<0?t:t.slice(0,n);if(!/^[A-Za-z_]\w*$/.test(r))return e.err(`bash: export: \`${t}': not a valid identifier
`),1;n>=0&&e.sh.set(r,t.slice(n+1)),e.sh.exported.add(r),e.sh.note("exported",r)}};var L=e=>`"${String(e).replace(/(["\\$`])/g,"\\$1")}"`;function V(e,t){let n=e.vars[t],r=e.attr[t]??"",s=(n instanceof T?n.assoc?"A":"a":"")+[..."ilurx"].filter(o=>r.includes(o)||o==="x"&&e.exported.has(t)).join("");return s=s||"-",n===void 0?`declare -${s} ${t}`:n instanceof T?`declare -${s} ${t}=(${n.keys().map(o=>`[${o}]=${L(n.get(o))}`).join(" ")}${n.assoc&&n.m.size?" ":""})`:`declare -${s} ${t}=${L(n)}`}function z(e,t){let n=e.sh,r=new Set,s=new Set,o=[],i=!1,a=0,l=t==="g";for(let g of e.args)if(/^[-+][aAirxlupfFgn]+$/.test(g)&&!o.length)for(let d of g.slice(1))d==="p"?i=!0:d==="f"?a=1:d==="F"?a=2:d==="g"?l=!0:(g[0]==="-"?r:s).add(d);else{if(/^-/.test(g)&&!o.length)return e.err(`bash: ${e.name}: ${g}: invalid option
${e.name}: usage: ${e.name} [-aAfFgiIlnrtux] [name[=value] ...]
`),2;o.push(g)}if(t==="r"&&r.add("r"),t==="x"&&r.add("x"),a){let g=o.length?o:Object.keys(n.funcs).sort(),d=0;for(let c of g){if(!n.funcs[c]){d=1;continue}e.out(a===2?o.length?`${c}
`:`declare -f ${c}
`:`${n.funcSrc?.[c]??c+" ()"}
`)}return d}if(!o.length&&(i||!r.size)){let g=Object.keys(n.vars).filter(d=>!r.size||[...r].every(c=>c==="a"?n.vars[d]instanceof T&&!n.vars[d].assoc:c==="A"?n.vars[d]instanceof T&&n.vars[d].assoc:c==="x"?n.exported.has(d):(n.attr[d]??"").includes(c))).sort();return e.out(g.map(d=>(i||r.size?V(n,d):`${d}=${n.vars[d]instanceof T?"("+n.vars[d].vals().map(L).join(" ")+")":/[\s$"'|&;()<>]/.test(n.vars[d])?`'${n.vars[d]}'`:n.vars[d]}`)+`
`).join("")),0}let u=t==="l"||n.scopes.length&&!l&&t!=="x"&&t!=="r";if(t==="l"&&!n.scopes.length)return e.err(`bash: local: can only be used in a function
`),1;let p=0;for(let g of o){let d=g.startsWith("\0ARR")?n.stash.get(g):null,c=g.indexOf("="),$=d?d.name:c>0?g.slice(0,c):g,h=$.replace(/\[.*$/,"");if(!/^[A-Za-z_]\w*$/.test(h)){e.err(`bash: ${e.name}: \`${g}': not a valid identifier
`),p=1;continue}if(i){n.vars[h]===void 0&&!n.attr[h]?(e.err(`bash: ${e.name}: ${h}: not found
`),p=1):e.out(V(n,h)+`
`);continue}if((n.attr[h]??"").includes("r")&&(d||c>0)){e.err(`bash: ${h}: readonly variable
`),p=1;continue}if(u){let b=n.scopes.at(-1);b.has(h)||(b.set(h,n.vars[h]),b.set("\0a:"+h,n.attr[h])),!d&&c<0&&!r.has("a")&&!r.has("A")&&delete n.vars[h]}let m=n.attr[h]??"";for(let b of r)("ilur".includes(b)||b==="A")&&(m=m.includes(b)?m:m+b);for(let b of s)m=m.replace(b,"");r.has("l")&&(m=m.replace("u","")),r.has("u")&&(m=m.replace("l",""));let v=m.includes("r");if(n.attr[h]=m.replace("r",""),n.attr[h]||delete n.attr[h],r.has("A")&&!(n.vars[h]instanceof T&&n.vars[h].assoc)){if(n.vars[h]instanceof T&&n.vars[h].m.size){e.err(`bash: ${e.name}: ${h}: cannot convert indexed to associative array
`),p=1;continue}n.vars[h]=new T(!0)}r.has("a")&&!(n.vars[h]instanceof T)&&(n.vars[h]=n.vars[h]===void 0?new T:T.of([n.vars[h]]));try{if(d)n.setArr(h,d.vals,d.add);else if(c>0){let b=g.slice(c+1);if($.endsWith("+")){let y=$.slice(0,-1);n.set(y,(n.attr[y]??"").includes("i")?String(W(`(${n.get(y)||0})+(${b||0})`,w=>n.get(w),()=>{})):n.get(y)+b)}else n.set($,b)}else r.has("i")&&n.vars[h]!==void 0&&!(n.vars[h]instanceof T)&&n.set(h,n.vars[h])}catch(b){e.err(`bash: ${b.message}
`),p=1;continue}v&&(n.attr[h]=(n.attr[h]??"")+"r"),r.has("x")&&(n.exported.add(h),n.note("exported",h)),s.has("x")&&n.exported.delete(h),n.note("declared",h,[...r].join(""))}return p}f.declare=e=>z(e);f.typeset=e=>z(e);f.local=e=>z(e,"l");f.readonly=e=>z(e,"r");f.unset=e=>{let[t,n]=x(e,"vfn"),r=0;for(let s of n){let o=/^([A-Za-z_]\w*)\[(.*)\]$/.exec(s),i=o?o[1]:s;if(!/^[A-Za-z_]\w*$/.test(i)){e.err(`bash: unset: \`${s}': not a valid identifier
`),r=1;continue}if((e.sh.attr[i]??"").includes("r")&&!t.f){e.err(`bash: unset: ${i}: cannot unset: readonly variable
`),r=1;continue}if(o){let a=e.sh.vars[i];a instanceof T&&(o[2]==="@"||o[2]==="*"?delete e.sh.vars[i]:e.sh.vars[i]=a.without(e.sh.key(i,o[2])));continue}!t.f&&(e.sh.vars[i]!==void 0||t.v)?(delete e.sh.vars[i],delete e.sh.attr[i],e.sh.exported.delete(i),e.sh.note("unset",i)):t.v||delete e.sh.funcs[i]}return r};var G={errexit:"e",nounset:"u",xtrace:"x",pipefail:"pipefail",noclobber:"C",verbose:"v",noglob:"f",noexec:"n",allexport:"a",monitor:"m",emacs:"emacs",vi:"vi",hashall:"h",braceexpand:"B",history:"H"};f.set=e=>{let t=e.sh.flags??={};if(!e.args.length){e.out(Object.entries(e.sh.vars).sort().map(([n,r])=>`${n}=${r instanceof T?"("+r.keys().map(s=>`[${s}]=${L(r.get(s))}`).join(" ")+")":/[\s$"']/.test(r)?`'${r}'`:r}
`).join(""));return}if(e.args[0]==="--"){e.sh.pos=e.args.slice(1);return}for(let n=0;n<e.args.length;n++){let r=e.args[n];if(!/^[-+]/.test(r)||r==="-"){e.sh.pos=e.args.slice(r==="-"?n+1:n);break}if(r==="--"){e.sh.pos=e.args.slice(n+1);break}for(let s of r.slice(1)){if(s==="o"){let o=e.args[n+1];if(o===void 0||/^[-+]/.test(o)){let i=a=>!!t[G[a]]||a==="braceexpand"||a==="hashall"||a==="history"||a==="emacs"||a==="monitor";e.out(Object.keys(G).sort().map(a=>(r[0]==="-"?`${a.padEnd(15)}	${i(a)?"on":"off"}`:`set ${i(a)?"-":"+"}o ${a}`)+`
`).join(""));continue}if(n++,!G[o])return e.err(`bash: set: ${o}: invalid option name
`),2;t[G[o]]=r[0]==="-",e.sh.note("set-option",o,r[0]==="-");continue}if(!"euxvnfaCmhBH".includes(s))return e.err(`bash: set: ${r[0]}${s}: invalid option
set: usage: set [-abefhkmnptuvxBCEHPT] [-o option-name] [--] [-] [arg ...]
`),2;t[s]=r[0]==="-",e.sh.note("set-option",s,r[0]==="-")}}};f.getopts=e=>{let[t,n,...r]=e.args;if(!t||!n)return e.err(`getopts: usage: getopts optstring name [arg ...]
`),2;let s=e.sh,o=r.length?r:s.pos,i=t.startsWith(":"),a=t.replace(/^:/,""),l=+(s.get("OPTIND")||1),u=s.optState&&s.optState.ind===l?s.optState:s.optState={ind:l,ch:1},p=()=>(s.set(n,"?"),delete s.vars.OPTARG,s.optState=null,1),g=o[l-1];if(g===void 0||g==="-"||!g.startsWith("-"))return p();if(g==="--")return s.set("OPTIND",l+1),p();let d=g[u.ch],c=()=>{u.ch++,u.ch>=g.length&&(u.ind=++l,u.ch=1),s.set("OPTIND",l)},$=a.indexOf(d);if(s.note("getopts",d),$<0||d===":")return c(),i?(s.set(n,"?"),s.set("OPTARG",d)):(e.err(`${s.scriptName??"bash"}: illegal option -- ${d}
`),s.set(n,"?"),delete s.vars.OPTARG),0;if(a[$+1]===":"){let h;return u.ch+1<g.length?(h=g.slice(u.ch+1),u.ind=++l,u.ch=1):(h=o[l],u.ind=l+=2,u.ch=1),s.set("OPTIND",l),h===void 0?(i?(s.set(n,":"),s.set("OPTARG",d)):(e.err(`${s.scriptName??"bash"}: option requires an argument -- ${d}
`),s.set(n,"?"),delete s.vars.OPTARG),0):(s.set(n,d),s.set("OPTARG",h),0)}return c(),s.set(n,d),delete s.vars.OPTARG,0};var _={0:"EXIT",1:"HUP",2:"INT",3:"QUIT",6:"ABRT",9:"KILL",10:"USR1",12:"USR2",13:"PIPE",14:"ALRM",15:"TERM",17:"CHLD",18:"CONT",19:"STOP",20:"TSTP"};f.trap=e=>{let t=[...e.args],n=e.sh.traps,r=i=>{let a=String(i).toUpperCase().replace(/^SIG/,"");return/^\d+$/.test(a)?_[a]:["EXIT","ERR","DEBUG","RETURN",...Object.values(_)].includes(a)?a:null};if(!t.length||t[0]==="-p"){let i=t.slice(1).map(r);return e.out(Object.entries(n).filter(([a])=>!i.length||i.includes(a)).map(([a,l])=>`trap -- '${l.replace(/'/g,"'\\''")}' ${a==="EXIT"||a==="ERR"||a==="DEBUG"||a==="RETURN"?a:"SIG"+a}
`).join("")),0}if(t[0]==="-l")return e.out(Object.entries(_).filter(([i])=>+i).map(([i,a])=>` ${i}) SIG${a}`).join("	").replace(/((?:[^\t]*\t){4}[^\t]*)\t/g,`$1
`)+`
`),0;let s=t.shift();if(/^\d+$/.test(s)&&!t.length&&(t.push(s),s="-"),!t.length)return e.err(`trap: usage: trap [-lp] [[arg] signal_spec ...]
`),2;let o=0;for(let i of t){let a=r(i);if(!a){e.err(`bash: trap: ${i}: invalid signal specification
`),o=1;continue}a==="KILL"||a==="STOP"||(s==="-"?delete n[a]:n[a]=s,e.sh.note("trap-set",a,s))}return o};f.let=e=>{if(!e.args.length)return e.err(`bash: let: expression expected
`),1;let t=0;for(let n of e.args)t=W(n,r=>e.sh.get(r),(r,s)=>e.sh.set(r,s));return e.sh.note("arith",e.args.join(" ")),t?0:1};f.mapfile=e=>{let[t,n]=x(e,"td:n:s:O:"),r=n[0]??"MAPFILE",s=(e.stdin??"").split(t.d===void 0?`
`:t.d||"\0");s.at(-1)===""?s.pop():!t.t&&s.length;let o=t.d===void 0?`
`:t.d||"\0";s=s.map((i,a,l)=>t.t?i:i+(a<l.length-1||(e.stdin??"").endsWith(o)?o:"")),t.s&&(s=s.slice(+t.s)),t.n&&+t.n&&(s=s.slice(0,+t.n));try{e.sh.setArr(r,t.O?s.map((i,a)=>[String(+t.O+a),i]):s,!!t.O)}catch(i){return e.err(`bash: ${e.name}: ${i.message}
`),1}e.sh.note("mapfile",r,s.length)};f.readarray=f.mapfile;var F=["autocd","cdspell","checkwinsize","cmdhist","dotglob","expand_aliases","extglob","failglob","globstar","histappend","lastpipe","nocaseglob","nocasematch","nullglob","progcomp","sourcepath"],ue=new Set(["checkwinsize","cmdhist","expand_aliases","histappend","progcomp","sourcepath","extglob"]);f.shopt=e=>{let[t,n]=x(e,"supqo"),r=e.sh.shopt,s=a=>r[a]??ue.has(a);if(t.s||t.u){for(let a of n){if(!F.includes(a))return e.err(`bash: shopt: ${a}: invalid shell option name
`),1;r[a]=!!t.s,e.sh.note("shopt",a,!!t.s)}return n.length||e.out(F.filter(a=>s(a)===!!t.s).map(a=>`${a.padEnd(15)}	${t.s?"on":"off"}
`).join("")),0}let o=n.length?n:F,i=0;for(let a of o){if(!F.includes(a)){e.err(`bash: shopt: ${a}: invalid shell option name
`),i=1;continue}s(a)||(i=n.length?1:i),t.q||e.out(t.p?`shopt ${s(a)?"-s":"-u"} ${a}
`:`${a.padEnd(15)}	${s(a)?"on":"off"}
`)}return i};f.caller=e=>{let t=e.sh.vars.FUNCNAME,n=t instanceof T?t.vals():[];return n.length<2?1:(e.out(`1 ${n[1]}
`),0)};f.exec=async e=>{if(!e.args.length)return 0;let t=await e.sh.invoke(e.args,e.io);e.exit(t)};f.builtin=e=>{let[t,...n]=e.args;return t?H.has(t)?f[t]({...e,name:t,args:n}):(e.err(`bash: builtin: ${t}: not a shell builtin
`),1):0};f.hash=e=>(e.args[0]==="-r"||e.out(`hash: hash table empty
`),0);f.disown=e=>{let t=e.sh.jobs.at(-1);return t?(e.sh.jobs=e.sh.jobs.filter(n=>n!==t),0):(e.err(`bash: disown: current: no such job
`),1)};f.times=e=>{e.out(`0m0.041s 0m0.018s
0m0.312s 0m0.107s
`)};f.bash=async e=>{let t={forced:!0},n=[...e.args],r=null;for(;n.length&&/^-[a-z]/.test(n[0]);){let a=n.shift().slice(1);for(let l of a)if(l==="c")r=n.shift()??"";else if("xeuvn".includes(l))t[l]=!0;else if(!"il".includes(l))return e.err(`bash: -${l}: invalid option
`),2}if(n[0]==="--version")return e.out(`GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)
`),0;if(r!==null)return e.sh.script(r,n[0]??"bash",n.slice(1),e.io,"bash -c",t);if(n.length){let a=e.abs(n[0]),l;try{l=e.vfs.get(a,{who:e.who})}catch(p){return e.err(`bash: ${n[0]}: ${p.message}
`),127}if(l.t==="d")return e.err(`bash: ${n[0]}: Is a directory
`),126;let u=e.vfs.read(a,e.who);return e.sh.note("read",a),l.bin?(e.err(`${n[0]}: ${n[0]}: cannot execute binary file
`),126):t.n?e.sh.checkSyntax(u,n[0],e.io):e.sh.script(u,n[0],n.slice(1),e.io,a,t)}if(e.io.in!=null&&!e.tty)return e.sh.script(e.io.in,"bash",[],e.io,"bash",t);if(e.io.in)return e.sh.script(e.io.in,"bash",[],e.io,"bash",t);let s=e.sh.cwd,o=Object.fromEntries([...e.sh.exported].map(a=>[a,e.sh.vars[a]])),i=e.sh.user.name;return e.sh.pushFrame("bash",()=>{e.sh.login(i),e.sh.cwd=s,Object.assign(e.sh.vars,o);for(let a of Object.keys(o))e.sh.exported.add(a);e.sh.vars.PWD=s}),0};f.sh=f.dash=f.bash;f.env=async e=>{let t=[...e.args],n={...e.sh.vars};for(;/^\w+=/.test(t[0]??"");){let r=t.shift();e.sh.set(r.split("=")[0],r.slice(r.indexOf("=")+1)),e.sh.exported.add(r.split("=")[0])}if(t.length){let r=await e.sh.invoke(t,e.io);return e.sh.vars=n,r}e.out([...e.sh.exported].map(r=>`${r}=${e.sh.get(r)}
`).join("")),e.sh.vars=n};f.printenv=e=>{if(!e.args.length)return f.env(e);let t=0;for(let n of e.args)e.sh.exported.has(n)?e.out(e.sh.get(n)+`
`):t=1;return t};f.alias=e=>{let t=e.sh.aliases;if(!e.args.length){e.out(Object.entries(t).sort().map(([r,s])=>`alias ${r}='${s}'
`).join(""));return}let n=0;for(let r of e.args){let s=r.indexOf("=");s>0?(t[r.slice(0,s)]=r.slice(s+1),e.sh.note("alias-set",r.slice(0,s))):t[r]!==void 0?e.out(`alias ${r}='${t[r]}'
`):(e.err(`bash: alias: ${r}: not found
`),n=1)}return n};f.unalias=e=>{if(e.args[0]==="-a"){e.sh.aliases={};return}for(let t of e.args){if(e.sh.aliases[t]===void 0)return e.err(`bash: unalias: ${t}: not found
`),1;delete e.sh.aliases[t]}};f.history=e=>{if(e.args[0]==="-c"){e.sh.history.length=0;return}let t=+e.args[0]||1e9,n=e.sh.history;e.out(n.map((r,s)=>`${String(s+1).padStart(5)}  ${r}
`).slice(-t).join(""))};var he=new Set(["if","then","else","elif","fi","case","esac","for","select","while","until","do","done","in","function","time","{","}","!","[[","]]","coproc"]);f.type=e=>{let[t,n]=x(e,"atf"),r=0;for(let s of n){if(he.has(s)){e.out(t.t?`keyword
`:`${s} is a shell keyword
`);continue}if(e.sh.funcs[s]&&!t.t){e.out(`${s} is a function
${e.sh.funcSrc?.[s]??s+" ()"}
`);continue}let o=e.sh.aliases[s],i=e.sh.find(s);o!==void 0?e.out(t.t?`alias
`:`${s} is aliased to \`${o}'
`):!i||i.kind==="path"&&!e.vfs.exists(i.path)?(e.err(`bash: type: ${s}: not found
`),r=1):e.out(t.t?{builtin:"builtin",func:"function",path:"file"}[i.kind]+`
`:i.kind==="builtin"?`${s} is a shell builtin
`:i.kind==="func"?`${s} is a function
`:`${s} is ${i.path}
`)}return r};f.command=async e=>{let[t,n]=x(e,"vV",{},{stopAtFirst:!0});if(t.v||t.V){let r=e.sh.find(n[0]);return r?(e.out((r.path??n[0])+`
`),0):1}return e.sh.invoke(n,e.io)};f.which=e=>{let[,t]=x(e,"a"),n=0;for(let r of t){let s=e.sh.vars.PATH.split(":").map(o=>o+"/"+r).find(o=>{let i=e.vfs.tryGet(o);return i?.t==="f"&&e.vfs.can(i,"x",e.who)});s?e.out(s+`
`):n=1}return n};f.whereis=e=>{for(let t of e.args)e.out(`${t}:${["/usr/bin/","/usr/sbin/","/usr/local/bin/","/etc/"].map(n=>n+t).filter(n=>e.vfs.exists(n)).map(n=>" "+n).join("")}${j[t]?` /usr/share/man/man1/${t}.1.gz`:""}
`)};f.exit=e=>{let t=e.args[0];return t!==void 0&&!/^-?\d+$/.test(t)?(e.err(`bash: exit: ${t}: numeric argument required
`),e.exit(2)):e.exit(((+(t??e.sh.code)||0)%256+256)%256)};f.logout=f.exit;f.return=e=>!e.sh.scopes.length&&!e.sh.sourcing?(e.err("bash: return: can only `return' from a function or sourced script\n"),1):e.loop("return",((+(e.args[0]??e.sh.code)||0)%256+256)%256);f.break=e=>e.loop("break",0,+(e.args[0]??1));f.continue=e=>e.loop("continue",0,+(e.args[0]??1));f.shift=e=>{let t=e.args[0]??"1";if(!/^\d+$/.test(t))return e.err(/^-\d+$/.test(t)?`bash: shift: ${t}: shift count out of range
`:`bash: shift: ${t}: numeric argument required
`),1;let n=+t;if(n>e.sh.pos.length)return 1;e.sh.pos=e.sh.pos.slice(n)};f.eval=e=>e.sub(e.args.join(" "));f.source=async e=>{if(!e.args[0])return e.err(`bash: source: filename argument required
`),2;let t=e.abs(e.args[0]),n=e.vfs.read(t,e.who);e.sh.note("sourced",t);let r=e.sh,s=r.vars.BASH_SOURCE,o=r.pos;r.vars.BASH_SOURCE=T.of([e.args[0],...s instanceof T?s.vals():[]]),e.args.length>1&&(r.pos=e.args.slice(1)),r.sourcing=(r.sourcing??0)+1;try{return await e.sub(n)}catch(i){if(i?.constructor?.name==="LoopSig"&&i.kind==="return")return i.code??0;throw i}finally{r.sourcing--,s===void 0?delete r.vars.BASH_SOURCE:r.vars.BASH_SOURCE=s,e.args.length>1&&(r.pos=o)}};f["."]=f.source;f.read=async e=>{let[t,n]=x(e,"rsep:n:N:t:a:d:u:i:"),r=t.d===void 0?`
`:t.d===""?"\0":t.d[0],s,o=!1,i=$=>{if(t.n||t.N){let m=Math.min(+(t.n??t.N),$.length),v=t.N?m:Math.min(m,$.indexOf(r)<0?m:$.indexOf(r));return[$.slice(0,v),$.slice(v+($[v]===r&&!t.N?1:0)),!1]}let h=$.indexOf(r);return h<0?[$,"",!0]:[$.slice(0,h),$.slice(h+1),!1]};if(e.io.feed){if(!e.io.feed.s)return 1;[s,e.io.feed.s,o]=i(e.io.feed.s)}else if(e.stdin!=null){if(!e.stdin)return 1;[s,,o]=i(e.stdin)}else{if(t.t!==void 0&&+t.t==0)return 0;if(s=await e.term.ask(t.p??"",{secret:!!t.s}),s==null)return 1;t.n&&(s=s.slice(0,+t.n))}t.r||(s=s.replace(/\\(.)/g,"$1").replace(/\\$/,""));let a=e.sh.ifs(),l=[...a].filter($=>` 	
`.includes($)).join(""),u=$=>l?$.replace(new RegExp(`^[${l}]+|[${l}]+$`,"g"),""):$;if(t.a!==void 0)return e.sh.setArr(t.a,J(s,a).ws),e.sh.note("read","array"),o&&s===""?1:0;let p=n.length?n:["REPLY"];if(p.length===1&&!n.length)return e.sh.set("REPLY",s),o&&s===""?1:0;let g=u(s),d=[...a].filter($=>!` 	
`.includes($)),c=new RegExp(l&&d.length?`[${l.replace(/[\]\\^-]/g,"\\$&")}]*[${d.join("").replace(/[\]\\^-]/g,"\\$&")}][${l.replace(/[\]\\^-]/g,"\\$&")}]*|[${l.replace(/[\]\\^-]/g,"\\$&")}]+`:d.length?`[${d.join("").replace(/[\]\\^-]/g,"\\$&")}]`:`[${(l||" ").replace(/[\]\\^-]/g,"\\$&")}]+`);for(let $=0;$<p.length;$++){if($===p.length-1){let m=g;d.length&&new RegExp(`[${d.join("").replace(/[\]\\^-]/g,"\\$&")}]$`).test(m)&&!m.slice(0,-1).match(c)&&(m=m.slice(0,-1)),e.sh.set(p[$],m);break}let h=c.exec(g);if(!h){e.sh.set(p[$],g),g="";continue}e.sh.set(p[$],g.slice(0,h.index)),g=g.slice(h.index+h[0].length)}return o&&s===""||o?1:0};function I(e,t){let n=o=>{if(!/^\s*-?\d+\s*$/.test(o))throw new E(`bash: ${t.name}: ${o}: integer expression expected`,2);return+o},r=e.indexOf("-o");if(r>0)return I(e.slice(0,r),t)||I(e.slice(r+1),t);let s=e.indexOf("-a");if(s>0)return I(e.slice(0,s),t)&&I(e.slice(s+1),t);if(e[0]==="!")return!I(e.slice(1),t);if(!e.length)return!1;if(e.length===1)return e[0]!=="";if(e.length===2){let[o,i]=e;if(o==="-z")return i==="";if(o==="-n")return i!=="";let a=t.abs(i),l=t.vfs.tryGet(a,{who:t.who}),u=t.vfs.tryGet(a,{follow:!1}),p={e:()=>!!l,f:()=>l?.t==="f",d:()=>l?.t==="d",L:()=>u?.t==="l",h:()=>u?.t==="l",r:()=>l&&t.vfs.can(l,"r",t.who),w:()=>l&&t.vfs.can(l,"w",t.who),x:()=>l&&t.vfs.can(l,"x",t.who),s:()=>l&&t.vfs.size(l)>0,u:()=>l&&!!(l.mode&2048),g:()=>l&&!!(l.mode&1024),k:()=>l&&!!(l.mode&512),O:()=>l&&l.u===t.who.name,G:()=>l&&l.g===(t.who.group??t.who.name),p:()=>!1,S:()=>!1,b:()=>!1,c:()=>!!l&&/^\/dev\/(null|tty|zero|random|urandom)$/.test(a),t:()=>!1,N:()=>!!l}[o[1]];if(o.length===2&&p)return!!p();throw new E(`bash: ${t.name}: ${o}: unary operator expected`,2)}if(e.length===3){let[o,i,a]=e,l={"=":()=>o===a,"==":()=>o===a,"!=":()=>o!==a,"-eq":()=>n(o)===n(a),"-ne":()=>n(o)!==n(a),"-lt":()=>n(o)<n(a),"-le":()=>n(o)<=n(a),"-gt":()=>n(o)>n(a),"-ge":()=>n(o)>=n(a),"<":()=>o<a,">":()=>o>a,"-nt":()=>{let u=t.vfs.tryGet(t.abs(o)),p=t.vfs.tryGet(t.abs(a));return!!u&&(!p||u.m>p.m)},"-ot":()=>{let u=t.vfs.tryGet(t.abs(o)),p=t.vfs.tryGet(t.abs(a));return!!p&&(!u||u.m<p.m)},"-ef":()=>{let u=t.vfs.tryGet(t.abs(o)),p=t.vfs.tryGet(t.abs(a));return!!u&&u===p}}[i];if(l)return l();throw new E(`bash: ${t.name}: ${i}: binary operator expected`,2)}throw new E(`bash: ${t.name}: too many arguments`,2)}f.test=e=>+!I(e.args,e);f["["]=e=>e.args.at(-1)!=="]"?(e.err("bash: [: missing `]'\n"),2):+!I(e.args.slice(0,-1),e);f.help=e=>{if(e.args[0])return f.man(e);let t=[...H].filter(n=>/^[a-z]/.test(n)&&!n.includes("_")).sort();e.out(`Shell School bash, a simulated shell. These commands are built in:

${ee(t.map(n=>({s:"  "+n,w:n.length+2})),e.term?.cols??80)}
Try 'man ls' for a manual page, 'type cd' to see what a command is,
or open the Command Guide app for every command with examples.
`)};f.sleep=async e=>{if(!e.args.length)throw new E(`sleep: missing operand
Try 'sleep --help' for more information.`);let t=/^(\d*\.?\d+)([smhd]?)$/.exec(e.args[0]);if(!t)throw new E(`sleep: invalid time interval '${e.args[0]}'
Try 'sleep --help' for more information.`);await e.wait(+t[1]*({m:60,h:3600,d:86400}[t[2]]??1)*1e3)};f.seq=e=>{let[t,n]=x({...e,args:e.args.map(u=>/^-\d/.test(u)?"\0"+u:u)},"s:w",{}),r=n.map(u=>Number(u.replace("\0","")));if(!r.length||r.some(Number.isNaN))throw new E(r.length?`seq: invalid floating point argument: '${n[r.findIndex(Number.isNaN)]}'`:"seq: missing operand");let[s,o,i]=r.length===1?[1,1,r[0]]:r.length===2?[r[0],1,r[1]]:r,a=[];for(let u=s;(o>0?u<=i+1e-9:u>=i-1e-9)&&(a.push(String(+u.toFixed(10))),!(a.length>1e5||!o));u+=o);let l=t.w?Math.max(...a.map(u=>u.length)):0;a.length&&e.out(a.map(u=>u.padStart(l,"0")).join(t.s??`
`)+`
`)};f.yes=async e=>{let t=(e.args.join(" ")||"y")+`
`;if(!e.tty){e.out(t.repeat(2e3));return}for(;;)e.out(t.repeat(4)),await e.wait(30)};function de(e){let t=j[e];if(!t)return null;let n=(i,a,l=74)=>{let u=[],p="";for(let g of i.split(" "))(p+" "+g).length>l-a?(u.push(p),p=g):p=p?p+" "+g:g;return u.push(p),u.map(g=>" ".repeat(a)+g).join(`
`)},r=e.toUpperCase()+`(${t.sec??1})`,s=i=>`${S.b}${i}${S.r}
`,o=`${r}${"User Commands".padStart(Math.floor(91/2)-r.length)}${r.padStart(78-Math.floor(91/2))}

${s("NAME")}       ${e} - ${t.sum}

${s("SYNOPSIS")}${t.syn.split(`
`).map(i=>"       "+i).join(`
`)}

${s("DESCRIPTION")}${n(t.desc??t.sum[0].toUpperCase()+t.sum.slice(1)+".",7)}
`;return t.opts?.length&&(o+=`
${s("OPTIONS")}`+t.opts.map(([i,a])=>`       ${S.b}${i}${S.r}
${n(a,14)}
`).join(`
`)),t.ex?.length&&(o+=`
${s("EXAMPLES")}`+t.ex.map(([i,a])=>`       ${S.grn}${i}${S.r}
${n(a,14)}
`).join(`
`)),t.see&&(o+=`
${s("SEE ALSO")}       ${t.see}
`),o+`
Shell School${r.padStart(66)}
`}f.man=async e=>{let[t,n]=x(e,"kf");if(t.f&&n.length)return f.whatis({...e,args:n});if(!n.length)return e.out(`What manual page do you want?
For example, try 'man man'.
`),1;if(t.k){let o=n[0].toLowerCase(),i=Object.entries(j).filter(([a,l])=>a.includes(o)||l.sum.toLowerCase().includes(o));return i.length?(e.out(i.map(([a,l])=>`${a} (${l.sec??1})`.padEnd(21)+`- ${l.sum}
`).join("")),0):(e.out(`${n[0]}: nothing appropriate.
`),16)}let r=/^\d$/.test(n[0])?n[1]:n[0],s=de(r);if(!s)return e.err(`No manual entry for ${r}
`),16;e.sh.note("man",r),e.tty?await e.term.pager(s,{title:`Manual page ${r}(${j[r].sec??1})`,man:!0}):e.out(s.replace(/\x1b\[[\d;]*m/g,""))};f.apropos=e=>f.man({...e,args:["-k",...e.args]});f.whatis=e=>{let t=0;for(let n of e.args)j[n]?e.out(`${n} (${j[n].sec??1})`.padEnd(21)+`- ${j[n].sum}
`):(e.err(`${n}: nothing appropriate.
`),t=16);return t};function ye(){for(let e of Object.keys(f)){let t=f[e];["echo","printf","[","test","cowsay"].includes(e)||(f[e]=n=>{if(n.args.includes("--help")&&j[e]&&n.args.indexOf("--help")===n.args.length-1&&(e!=="sudo"&&e!=="xargs"||n.args.length===1)){let r=j[e];return n.out(`Usage: ${r.syn.replace(/\n/g,`
  or:  `)}
${r.sum[0].toUpperCase()+r.sum.slice(1)}.

`+(r.opts??[]).map(([s,o])=>(s.length>21?`  ${s}
${" ".repeat(26)}`:`  ${s}`.padEnd(26))+o+`
`).join("")),n.sh.note("help",e),0}return n.args[0]==="--version"&&!t.ownVersion?(n.out(`${e} (Shell School simulation) 1.0
`),0):t(n)})}}export{be as a,S as b,f as c,we as d,K as e,k as f,oe as g,X as h,ee as i,ae as j,le as k,fe as l,V as m,I as n,de as o,ye as p};
