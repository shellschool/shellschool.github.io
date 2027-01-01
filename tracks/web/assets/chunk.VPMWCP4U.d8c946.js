import{a as qe,b as M,c as y,e as H}from"/tracks/web/assets/chunk.V53WNFA3.d8c946.js";import{b as U}from"/tracks/web/assets/chunk.K36XF645.d8c946.js";import{c as ye,f as He,l as Kt,m as O,n as S,p as gt}from"/tracks/web/assets/chunk.3CPWNDZ4.d8c946.js";import{a as fe,f as be,g as Z,h as L,i as D,j as ht,k as mt}from"/tracks/web/assets/chunk.TJW6447U.d8c946.js";var yt=864e5,se=6e4,ce=e=>{let t=Math.max(0,Math.round(e/1e3));if(t<60)return t+"s ago";let n=Math.floor(t/60);if(n<60)return`${n}min${t%60&&n<10?` ${t%60}s`:""} ago`;let s=Math.floor(n/60);if(s<24)return`${s}h${n%60?` ${n%60}min`:""} ago`;let o=Math.floor(s/24);return o<7?`${o} day${o>1?"s":""} ago`:o<31?`${Math.floor(o/7)} week${o>=14?"s":""} ${o%7} days ago`:`${Math.floor(o/30)} month${o>=60?"s":""} ${o%30} days ago`},Pe=["emerg","alert","crit","err","warning","notice","info","debug"],Pn=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],Dn=["sun","mon","tue","wed","thu","fri","sat"],$t={"@hourly":"0 * * * *","@daily":"0 0 * * *","@midnight":"0 0 * * *","@weekly":"0 0 * * 0","@monthly":"0 0 1 * *","@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *"},Cn=[["minute",0,59],["hour",0,23],["day-of-month",1,31],["month",1,12,Pn,1],["day-of-week",0,7,Dn,0]];function De(e){let t=($t[e.trim()]??e).trim().split(/\s+/);if(t.length!==5)return{error:"bad number of fields",field:Math.min(t.length,5)};let n=[],s=[];for(let o=0;o<5;o++){let[r,i,a,d,l]=Cn[o],u=new Set,f=c=>{let p=d?.indexOf(c.toLowerCase())??-1;return p>=0?p+l:/^\d+$/.test(c)?+c:NaN};for(let c of t[o].split(",")){let p=/^(\*|[a-z\d]+(?:-[a-z\d]+)?)(?:\/(\d+))?$/i.exec(c);if(!p)return{error:"bad "+r,field:o};let h=i,g=a;if(p[1]!=="*"){let[b,k]=p[1].split("-");h=f(b),g=k!==void 0?f(k):p[2]?a:h}let m=p[2]?+p[2]:1;if(!(h>=i&&g<=a&&h<=g&&m>0))return{error:"bad "+r,field:o};for(let b=h;b<=g;b+=m)u.add(o===4?b%7:b)}n.push(u),s.push(t[o][0]==="*")}return{f:n,star:s}}function jn(e,t){let n=new Date(t);if(!e.f[0].has(n.getUTCMinutes())||!e.f[1].has(n.getUTCHours())||!e.f[3].has(n.getUTCMonth()+1))return!1;let s=e.f[2].has(n.getUTCDate()),o=e.f[4].has(n.getUTCDay());return e.star[2]||e.star[4]?s&&o:s||o}function vt(e,t,n=1){let s=typeof e=="string"?De(e):e;if(s.error)return[];let o=[],r=Math.floor(t/se)*se+se,i=r+366*5*yt;for(;o.length<n&&r<i;){let a=new Date(r);if(!s.f[3].has(a.getUTCMonth()+1)){r=Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,1);continue}let d=s.f[2].has(a.getUTCDate()),l=s.f[4].has(a.getUTCDay());if(!(s.star[2]||s.star[4]?d&&l:d||l)){r=Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate()+1);continue}if(!s.f[1].has(a.getUTCHours())){r=Math.floor(r/36e5)*36e5+36e5;continue}s.f[0].has(a.getUTCMinutes())&&o.push(r),r+=se}return o}function Ke(e,{system:t=!1}={}){let n=[],s={},o=[];return e.split(`
`).forEach((r,i)=>{let a=r.trim();if(!a||a[0]==="#")return;let d;if(d=/^([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(a)){s[d[1]]=d[2].replace(/^["']|["']$/g,"");return}let l=a.split(/\s+/),u=a[0]==="@",f=u?1:5,c=l.slice(0,f).join(" ");if(u&&l[0]!=="@reboot"&&!$t[l[0]]){o.push([i+1,"bad time specifier"]);return}if(!u||$t[l[0]]){let m=De(l.length<f?c+" x":c);if(m.error){o.push([i+1,m.error==="bad number of fields"?"bad command":m.error]);return}}let p=a.replace(new RegExp(`^(?:\\S+\\s+){${f-1}}\\S+\\s*`),""),h=null,g=p;if(t){let m=/^(\S+)\s+(.*)$/.exec(p);if(!m){o.push([i+1,"bad username"]);return}h=m[1],g=m[2]}if(!g){o.push([i+1,"bad command"]);return}n.push({expr:c,user:h,cmd:g,line:i+1,vars:{...s}})}),{jobs:n,vars:s,errors:o}}function Ye(e){let t={minutely:"* * * * *",hourly:"0 * * * *",daily:"0 0 * * *",weekly:"0 0 * * 1",monthly:"0 0 1 * *",yearly:"0 0 1 1 *"};if(t[e])return t[e];let n=/^(?:([A-Za-z]{3}(?:(?:\.\.|,|-)[A-Za-z]{3})*)\s+)?(?:(\*|\d{4})-(\*|\d{1,2})-(\*|\d{1,2})\s*)?(?:(\*|[\d,/*.]+):(\*|[\d,/*.]+)(?::(\d+))?)?$/.exec(e.trim());if(!n||!e.trim())return null;let s=(r,i)=>r==null?null:r.replace(/\.\./g,"-").replace(/^0+(?=\d)/,"").replace(/^(\d+)\/(\d+)$/,(a,d,l)=>+d===i?`*/${l}`:`${d}/${l}`),o=[s(n[6],0)??"0",s(n[5],0)??"0",s(n[4],1)??"*",s(n[3],1)??"*",(n[1]??"*").replace(/\.\./g,"-")].join(" ");return De(o).error?null:o}function Ln(e){let t={},n=null,s="";for(let o of e.split(`
`)){let r=s+o;if(/\\$/.test(r)&&!/^\s*[#;]/.test(r)){s=r.slice(0,-1)+" ";continue}if(s="",r=r.trim(),!r||/^[#;]/.test(r))continue;let i;if(i=/^\[(.+)\]$/.exec(r)){n=t[i[1]]??={};continue}if(!n||!(i=/^([^=]+?)\s*=\s*(.*)$/.exec(r))){(t._bad??=[]).push(r);continue}i[2]===""?n[i[1]]=[]:(n[i[1]]??=[]).push(i[2])}return t}var Yt=["/etc/systemd/system","/run/systemd/system","/usr/lib/systemd/system"],te=e=>/\.(service|timer|target|socket|mount|slice|scope)$/.test(e)?e:e+".service",bt=e=>{let t=/^(\d+)([KMG])$/.exec(e??"");return t?t[1]*{K:1,M:1024,G:1048576}[t[2]]:1/0},_n={sshd:"ssh.service",CRON:"cron.service",cron:"cron.service",systemd:"init.scope","systemd-logind":"systemd-logind.service",rsyslogd:"rsyslog.service"},Ie=class{constructor(t,{boot:n}){Object.assign(this,{w:t,vfs:t.vfs,users:t.users,procs:t.procs,net:t.net,now:t.now,host:t.host,boot:n}),this.journal=[],this.state={},this.loaded={},this.meta={},this.note=()=>{},this.at=[],this.open=[],this.gone=[],this.last=t.now(),this.mail=!0,this.rules=[],this.busy=!1,this.ran={},this.procs.on((s,o)=>{s==="exit"&&this.died(o)}),this.vfs.on((s,o)=>{if(s==="remove")for(let r of this.open)!r.dead&&(r.path===o||r.path.startsWith(o+"/"))&&(r.dead=!0,this.gone.push(r))})}log(t,n,{pri:s=6,pid:o=null,unit:r,t:i=this.now(),boot:a=0,fac:d="daemon",quiet:l}={}){let u={t:i,id:t,msg:n,pri:s,pid:o,unit:r??_n[t]??(this.state[t+".service"]?t+".service":t==="kernel"?null:"init.scope"),boot:a,fac:d};if(this.journal.push(u),l)return u;if(this.isActive("rsyslog.service")){let f=`${U("%b %e %H:%M:%S",i)} ${this.host} ${t}${o?`[${o}]`:""}: ${n}
`,c=(h,g="syslog")=>{let m=this.vfs.tryGet(h);m?(m.data+=f,m.m=i):this.vfs.exists(h.replace(/\/[^/]+$/,""))&&this.vfs.put(h,{data:f,owner:g,group:"adm",mode:416,mtime:i})},p=!1;for(let[h,g,m]of this.rules)if((h==="*"||h===d)&&(g==="*"||s<=Pe.indexOf(g))){if(m==="stop"||m==="~"){p=!0;break}c(m)}p||c(d.startsWith("auth")?"/var/log/auth.log":d==="kern"?"/var/log/kern.log":"/var/log/syslog")}return this.onlog?.(u),u}seed(t,n=2026){for(let s of t.split(`
`)){let o=/^(\w{3} [ \d]\d \d\d:\d\d:\d\d) \S+ ([^\s:[]+)(?:\[(\d+)\])?: (.*)$/.exec(s);if(!o)continue;let r=/\bERROR\b|\[error\]|error:/.test(o[4])?3:/\bWARN|Failed password|Invalid user|BLOCK/.test(o[4])?4:6;this.log(o[2],o[4],{t:Date.parse(`${o[1]} ${n} UTC`),pid:o[3]?+o[3]:null,pri:r,quiet:!0,fac:o[2]==="kernel"?"kern":"daemon"})}this.sort()}sort(){this.journal.sort((t,n)=>t.boot-n.boot||t.t-n.t)}loadRules(){this.rules=[];let t=this.vfs.tryGet("/etc/rsyslog.d");for(let n of[...t?.c.keys()??[]].sort())if(n.endsWith(".conf"))for(let s of t.c.get(n).data?.split(`
`)??[]){let o=/^\s*([\w*]+)\.(\w+|\*)\s+(?:-?(\/\S+)|(stop|~))\s*$/.exec(s);o&&!/^(\*|kern|auth|mail|authpriv|daemon)$/.test(o[1])?this.rules.push([o[1],o[2],o[3]??o[4]]):/^\s*&\s*(stop|~)/.test(s)&&this.rules.length&&this.rules.push([...this.rules.at(-1).slice(0,2),"stop"])}}file(t){for(let n of Yt){let s=`${n}/${t}`,o=this.vfs.tryGet(s,{follow:!1});if(o)return{path:s,masked:o.t==="l"&&o.target==="/dev/null",node:o.t==="l"?this.vfs.tryGet(s):o}}return null}drops(t){return[...this.vfs.tryGet(`/etc/systemd/system/${t}.d`)?.c?.entries()??[]].filter(([s])=>s.endsWith(".conf")).sort().map(([s,o])=>[`/etc/systemd/system/${t}.d/${s}`,o.data])}disk(t){let n=this.file(t);return!n||!n.masked&&!n.node?null:[n.masked?"":n.node.data,...this.drops(t).map(s=>s[1])].join(`
`)}unit(t){let n=this.loaded[t];if(!n){let s=this.file(t);if(!s||!s.masked&&!s.node)return null;let o=this.disk(t);n=this.loaded[t]={name:t,path:s.path,masked:s.masked,text:o,cfg:Ln(o),drops:this.drops(t).map(r=>r[0])}}return n}stale(t){return this.loaded[t]&&this.disk(t)!==this.loaded[t].text}reload(){this.loaded={}}val(t,n,s,o=""){return t?.cfg[n]?.[s]?.at(-1)??o}names(){let t=new Set;for(let n of Yt)for(let s of this.vfs.tryGet(n)?.c.keys()??[])/\.(service|timer|target)$/.test(s)&&t.add(s);return[...t].sort()}isActive(t){return this.state[t]?.active==="active"}wants(t){return[...t?.cfg.Install?.WantedBy??[]].flatMap(n=>n.split(/\s+/))}enabled(t){let n=this.file(t);if(!n)return null;if(n.masked)return"masked";let s=this.unit(t),o=s.cfg.Install;return!o||!(o.WantedBy??o.RequiredBy??o.Also??o.Alias)?"static":this.wants(s).some(r=>this.vfs.tryGet(`/etc/systemd/system/${r}.wants/${t}`,{follow:!1}))?"enabled":"disabled"}st(t){return this.state[t]??={active:"inactive",sub:"dead",pid:null,since:null,n:0}}desc(t){return this.val(this.unit(t),"Unit","Description",t)}set(t,n,s,o={}){Object.assign(this.st(t),{active:n,sub:s,since:this.now(),...o}),this.note("sys",`${t}:${n}`)}listen(t,n){let s=this.meta[t]?.ports??[],o=this.net.listen;if(this.net.listen=o.filter(r=>r.unit!==t),n)for(let r of typeof s=="function"?s(this):s)this.net.listen.push({proto:"tcp",addr:"0.0.0.0",name:this.st(t).name??t.replace(".service",""),pid:this.st(t).pid,unit:t,...r})}probe(t,n,s){let o=this.vfs,r=n.cfg.Service??{},i=this.val(n,"Service","User","root"),a=this.val(n,"Service","WorkingDirectory"),d=s.replace(/^[-@+!:]+/,"").split(/\s+/)[0],l=t;if(i!=="root"&&!this.users[i])return{step:"USER",code:217,sys:[`${l}: Failed to determine user credentials: No such process`,`${l}: Failed at step USER spawning ${d}: No such process`]};let u={name:i,...this.users[i]},f=this.val(n,"Service","EnvironmentFile");if(f&&f[0]!=="-"&&!o.exists(f))return{step:"resources",code:null,result:"resources",sys:[`${l}: Failed to load environment files: No such file or directory`,`${l}: Failed to run 'start' task: No such file or directory`]};if(a&&o.tryGet(a)?.t!=="d")return{step:"CHDIR",code:200,sys:[`${l}: Changing to the requested working directory failed: No such file or directory`,`${l}: Failed at step CHDIR spawning ${d}: No such file or directory`]};if(d[0]!=="/")return{step:"EXEC",code:203,sys:[`${l}: Failed to locate executable ${d}: No such file or directory`,`${l}: Failed at step EXEC spawning ${d}: No such file or directory`]};let c;try{c=o.get(d,{who:u})}catch(h){return{step:"EXEC",code:203,sys:[`${l}: Unable to locate executable '${d}': ${h.message}`,`${l}: Failed at step EXEC spawning ${d}: ${h.message}`]}}if(!o.can(c,"x",u))return{step:"EXEC",code:203,sys:[`${l}: Unable to locate executable '${d}': Permission denied`,`${l}: Failed at step EXEC spawning ${d}: Permission denied`]};for(let h of this.meta[t]?.needs??[]){let g=h.file&&o.tryGet(h.file);if(h.file?!g||h.read&&!o.can(g,"r",u)||h.match&&!new RegExp(h.match,"m").test(g.data)||h.not&&new RegExp(h.not,"m").test(g.data):h.write?!o.can(o.tryGet(h.write)??{mode:0,u:"",g:""},"w",u):h.port?this.net.listen.some(b=>b.port===h.port&&b.unit!==t):h.space?this.free(h.space)<1024:h.active?!this.isActive(te(h.active)):!1)return{code:h.code??1,lines:[].concat(h.say)}}let p=this.meta[t]?.check?.(this);return p?{code:1,lines:p}:!c.bin&&/^#!/.test(c.data)?{script:!0,node:c,ex:d,stay:/\b(while|until)\b|sleep infinity|\bexec\b/.test(c.data)}:null}async start(t,{by:n="systemctl",depth:s=0}={}){let o=this.unit(t);if(!o)return`Failed to ${n==="restart"?"restart":"start"} ${t}: Unit ${t} not found.`;if(o.masked)return`Failed to ${n==="restart"?"restart":"start"} ${t}: Unit ${t} is masked.`;let r=this.st(t);if(r.active==="active")return null;let i=this.desc(t);if(t.endsWith(".timer"))return this.set(t,"active","waiting"),this.log("systemd",`Started ${t} - ${i}.`,{pid:1,unit:t}),null;if(t.endsWith(".target"))return this.set(t,"active","active"),null;let a=this.val(o,"Service","ExecStart");if(!a)return`Failed to start ${t}: Unit ${t} has a bad unit file setting.
See system logs and 'systemctl status ${t}' for details.`;if(s<4){for(let g of["Requires","Wants","BindsTo"])for(let m of(o.cfg.Unit?.[g]??[]).flatMap(b=>b.split(/\s+/)))if(/\.service$/.test(m)&&!this.isActive(m)){let b=await this.start(m,{depth:s+1});if(g!=="Wants"&&(b||!this.isActive(m)))return this.log("systemd",`Dependency failed for ${t} - ${i}.`,{pid:1,unit:t,pri:4}),`A dependency job for ${t} failed. See 'journalctl -xe' for details.`}}let d=this.val(o,"Service","Type","simple"),l=["oneshot","forking","notify","exec"].includes(d),u=this.val(o,"Service","Restart","no"),f=(g,m=6)=>this.log("systemd",g,{pid:1,unit:t,pri:m});r.inv=(r.inv??0)+1,f(l?`Starting ${t} - ${i}...`:`Started ${t} - ${i}.`);let c=this.probe(t,o,a),p=this.meta[t]?.id??D(a.split(/\s+/)[0]),h=async g=>{let m=this.procs.next++;for(let b of g.sys??[])this.log(b.includes("Failed at step")?"systemd":`(${p.slice(0,8)})`,b,{pid:b.includes("Failed at step")?1:m,unit:t,pri:3});for(let b of g.lines??[])this.log(p,b,{pid:m,unit:t,pri:g.quiet?6:3});return g.code!=null&&f(`${t}: Main process exited, code=exited, status=${g.code}/${g.code===1?"FAILURE":g.step??"n/a"}`,5),f(`${t}: Failed with result '${g.result??"exit-code"}'.`,4),m};if(c&&!c.script){let g=await h(c);if(["always","on-failure"].includes(u)&&d!=="oneshot"){for(let m=1;m<=5&&(f(`${t}: Scheduled restart job, restart counter is at ${m}.`),m!==5);m++)g=await h(c);f(`${t}: Start request repeated too quickly.`,4),f(`${t}: Failed with result '${c.result??"exit-code"}'.`,4),f(`Failed to start ${t} - ${i}.`,3)}else l&&f(`Failed to start ${t} - ${i}.`,3);return this.listen(t,!1),this.set(t,"failed","failed",{pid:null,result:c.result??"exit-code",exit:c.code,exname:c.step??"FAILURE",lastPid:g,cmd:a}),l?(c.result==="resources"?`Job for ${t} failed because of unavailable resources or another system error.`:`Job for ${t} failed because the control process exited with error code.`)+`
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null}if(c?.script&&!c.stay){let g=this.procs.next++;this.set(t,"activating","start",{pid:g});let m=await this.runAs(this.val(o,"Service","User","root"),a,{env:this.env(o),cwd:this.val(o,"Service","WorkingDirectory","/")});for(let b of m.text.split(`
`).filter(Boolean))this.log(p,b,{pid:g,unit:t});return this.ran[t]=(this.ran[t]??0)+1,this.note("unit-ran",t),m.code?(f(`${t}: Main process exited, code=exited, status=${m.code}/${m.code===1?"FAILURE":"n/a"}`,5),f(`${t}: Failed with result 'exit-code'.`,4),l&&f(`Failed to start ${t} - ${i}.`,3),this.set(t,"failed","failed",{pid:null,result:"exit-code",exit:m.code,exname:"FAILURE",lastPid:g,cmd:a}),l?`Job for ${t} failed because the control process exited with error code.
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null):(f(`${t}: Deactivated successfully.`),l&&f(`Finished ${t} - ${i}.`),this.val(o,"Service","RemainAfterExit")==="yes"?this.set(t,"active","exited",{pid:null,lastPid:g,cmd:a}):this.set(t,"inactive","dead",{pid:null,lastPid:g,exit:0,cmd:a}),null)}return this.run(t,o,a,p),l&&f(`Started ${t} - ${i}.`),t==="rsyslog.service"&&this.loadRules(),this.meta[t]?.up?.(this),null}env(t){let n={};for(let o of t?.cfg.Service?.Environment??[])for(let r of o.matchAll(/"?(\w+)=([^"]*?)"?(?=\s+"?\w+=|$)/g))n[r[1]]=r[2];let s=this.val(t,"Service","EnvironmentFile").replace(/^-/,"");for(let o of s&&this.vfs.tryGet(s)?.data?.split(`
`)||[]){let r=/^(\w+)=["']?(.*?)["']?$/.exec(o.trim());r&&(n[r[1]]=r[2])}return n}run(t,n,s,o){let r=this.meta[t]??{},i=this.procs.spawn({user:this.val(n,"Service","User",r.user??"root"),cmd:r.cmd??s,name:r.name??o,stat:"Ss",rss:Math.min(r.rss??9200,bt(this.val(n,"Service","MemoryMax"))),mem:+(Math.min(r.rss??9200,bt(this.val(n,"Service","MemoryMax")))/40012.8).toFixed(1),vsz:Math.max(17e3,Math.round(Math.min(r.rss??9200,bt(this.val(n,"Service","MemoryMax")))*1.3)),cpu:r.cpu??0,unit:t,wr:r.wr,dev:r.dev,trace:r.stuck&&!this.vfs.exists(r.stuck)?void 0:r.trace});this.set(t,"active","running",{pid:i.pid,name:i.name,cmd:s,exit:null,result:null});for(let a=0;a<(r.workers??0);a++)this.procs.spawn({ppid:i.pid,user:r.wuser??"www-data",cmd:r.wcmd,name:i.name,rss:5376,mem:.1,unit:t});this.listen(t,!0);for(let a of r.hello??[])this.log(o,a,{pid:i.pid,unit:t});this.gone=this.gone.filter(a=>te(a.unit??"")!==t);for(let a of this.open)te(a.unit??"")===t&&(a.dead=!1,a.pid=i.pid,a.node=this.vfs.tryGet(a.path)??this.vfs.put(a.path,{data:"",owner:r.user??"root"}))}stop(t,{quiet:n}={}){let s=this.st(t);if(t.endsWith(".timer")||t.endsWith(".target")){s.active==="active"&&(this.set(t,"inactive","dead"),this.log("systemd",`${t}: Deactivated successfully.`,{pid:1,unit:t}));return}if(s.active==="failed"||s.active!=="active")return;let o=this.desc(t),r=a=>this.log("systemd",a,{pid:1,unit:t});n||r(`Stopping ${t} - ${o}...`),s.stopping=!0;let i=s.pid;for(let a of i?[...this.procs.kids(i)]:[])(a.unit===t||t!=="ssh.service")&&this.procs.drop(a.pid);i&&this.procs.drop(i),s.stopping=!1,this.listen(t,!1),this.set(t,"inactive","dead",{pid:null,lastPid:i,exit:0}),r(`${t}: Deactivated successfully.`),r(`Stopped ${t} - ${o}.`),t==="rsyslog.service"&&(this.rules=[])}died(t){let n=Object.keys(this.state).find(d=>this.state[d].pid===t.pid);if(!n)return;let s=this.state[n];if(s.stopping||s.active!=="active")return;let o=this.unit(n),r=this.val(o,"Service","Restart","no"),i=(d,l=6)=>this.log("systemd",d,{pid:1,unit:n,pri:l}),a=t.sig!==15&&t.sig!==2&&t.sig!==1;for(let d of[...this.procs.kids(t.pid)])d.unit===n&&this.procs.drop(d.pid);this.listen(n,!1),a?(i(`${n}: Main process exited, code=killed, status=9/KILL`,5),i(`${n}: Failed with result 'signal'.`,4),this.set(n,"failed","failed",{pid:null,lastPid:t.pid,result:"signal",exit:9,exname:"KILL"})):(i(`${n}: Deactivated successfully.`),this.set(n,"inactive","dead",{pid:null,lastPid:t.pid,exit:0})),(r==="always"||r==="on-failure"&&a)&&(s.n++,setTimeout(async()=>{this.isActive(n)||(i(`${n}: Scheduled restart job, restart counter is at ${s.n}.`),await this.start(n),this.note("revived",n))},100))}async runAs(t,n,{env:s={},cwd:o,stdin:r="",path:i="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}={}){let a=this.users[t];if(!a)return{code:217,text:"",out:"",err:""};let d=new Kt({vfs:this.vfs,users:this.users,user:t,host:this.host,procs:this.procs,cmds:y,now:this.now,net:this.net});d.vars={HOME:a.home,LOGNAME:t,USER:t,SHELL:"/bin/sh",PATH:i,PWD:o??a.home,...s},d.exported=new Set(Object.keys(d.vars)),d.cwd=this.vfs.tryGet(o??a.home)?.t==="d"?o??a.home:"/",d.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};let l="",u="",f="",c=0,p=Date.now();try{let h=d.newJob?d.newJob(n):null,g={in:r,out:b=>{l+=b,u+=b},err:b=>{b=b.replace(/^(\S+): command not found\n$/,`/bin/sh: 1: $1: not found
`).replace(/^Command '(\S+)' not found[\s\S]*$/,`/bin/sh: 1: $1: not found
`),l+=b,f+=b},tty:!1,job:h},m=setTimeout(()=>h?.interrupt(),4e3);c=await d.exec(He(n),g),clearTimeout(m)}catch(h){h instanceof ye?c=143:h.code!==void 0&&!h.message?c=h.code:(l+=`/bin/sh: 1: ${h.message||"Syntax error"}
`,c=2)}return{code:c??0,text:l,out:u,err:f}}jobs(){let t=[],n=this.vfs.tryGet("/var/spool/cron/crontabs");for(let[o,r]of n?.c??[])if(this.users[o])for(let i of Ke(r.data).jobs)t.push({...i,user:o,from:"user",path:"/var/spool/cron/crontabs/"+o});let s=[["/etc/crontab",this.vfs.tryGet("/etc/crontab")],...[...this.vfs.tryGet("/etc/cron.d")?.c??[]].filter(([o])=>/^[\w-]+$/.test(o)).map(([o,r])=>["/etc/cron.d/"+o,r])];for(let[o,r]of s)if(r?.t==="f"&&r.u==="root"&&!(r.mode&18))for(let i of Ke(r.data,{system:!0}).jobs)t.push({...i,from:"system",path:o});return t}async runJob(t){let n=t.cmd,s="",o=/(^|[^\\])%/.exec(n);if(o){let u=o.index+o[1].length;s=n.slice(u+1).replace(/([^\\])%/g,`$1
`).replace(/\\%/g,"%")+`
`,n=n.slice(0,u)}if(n=n.replace(/\\%/g,"%"),!this.users[t.user]){this.log("cron",`(${t.user}) ORPHAN (no passwd entry)`,{pid:701});return}let r=this.procs.next++;this.log("CRON",`(${t.user}) CMD (${t.cmd})`,{pid:r,unit:"cron.service",t:Math.floor(this.now()/se)*se+1e3});let{MAILTO:i,...a}=t.vars,d=await this.runAs(t.user,n,{path:"/usr/bin:/bin",env:a,stdin:s}),l=i??t.user;if(d.text&&l&&this.mail){let u="/var/mail/"+(this.users[l]?l:"root"),f=`From root@${this.host}  ${U("%a %b %e %H:%M:%S %Y",this.now())}
From: root@${this.host} (Cron Daemon)
To: ${l}@${this.host}
Subject: Cron <${t.user}@${this.host}> ${t.cmd}
Content-Type: text/plain; charset=UTF-8
X-Cron-Env: <SHELL=/bin/sh>
X-Cron-Env: <PATH=${a.PATH??"/usr/bin:/bin"}>
X-Cron-Env: <LOGNAME=${t.user}>

${d.text}
`,c=this.vfs.tryGet(u);c?(c.data+=f,c.m=this.now()):this.vfs.put(u,{data:f,owner:this.users[l]?l:"root",group:"mail",mode:432,mtime:this.now()})}return this.ran[t.cmd]=(this.ran[t.cmd]??0)+1,this.note("cron-ran",t.cmd),this.note("cron-code",d.code),d}async tick(){if(this.busy)return;let t=this.now(),n=Math.floor(this.last/se),s=Math.floor(t/se);if(n!==s){this.busy=!0,this.last=t;try{let o=Math.min(s-n,57600),r=i=>{let a=De(i);if(a.error)return[];let d=[];for(let l=s-o+1;l<=s;l++)jn(a,l*se)&&d.push(l*se);return d};if(this.isActive("cron.service"))for(let i of this.jobs()){if(i.expr==="@reboot")continue;let a=r(i.expr);if(a.length){for(let d of a.slice(-13,-1))this.log("CRON",`(${i.user}) CMD (${i.cmd})`,{pid:this.procs.next++,unit:"cron.service",t:d});await this.runJob(i)}}for(let i of this.names().filter(a=>a.endsWith(".timer")&&this.isActive(a))){let a=this.unit(i),d=Ye(this.val(a,"Timer","OnCalendar")),l=this.every(a),u=d?r(d):l&&t-(this.st(i).ran??this.boot)>=l?[t]:[];u.length&&(this.st(i).ran=u.at(-1),await this.start(this.val(a,"Timer","Unit",i.replace(".timer",".service"))))}if(this.isActive("atd.service")||!this.file("atd.service"))for(let i of this.at.filter(a=>a.t<=t)){this.at=this.at.filter(d=>d!==i);let a=await this.runAs(i.user,i.cmd,{cwd:i.cwd,path:"/usr/local/bin:/usr/bin:/bin"});if(this.note("at-ran",i.id),a.text){let d="/var/mail/"+i.user,l=this.vfs.tryGet(d),u=`From ${i.user}@${this.host}
Subject: Output from your job ${i.id}

${a.text}
`;l?l.data+=u:this.vfs.put(d,{data:u,owner:i.user,group:"mail",mode:432})}}}finally{this.busy=!1}this.sort(),this.note("ticked")}}every(t){let n=this.val(t,"Timer","OnUnitActiveSec"),s=/^(\d+)\s*(s|sec|m|min|h|hour|d|day)?/.exec(n);return s?+s[1]*{s:1e3,sec:1e3,m:se,min:se,h:36e5,hour:36e5,d:yt,day:yt}[s[2]??"s"]:0}nextTimer(t){let n=this.unit(t),s=Ye(this.val(n,"Timer","OnCalendar"));if(s)return vt(s,this.now())[0];let o=this.every(n);return o?Math.max(this.now()+1e3,(this.st(t).ran??this.boot)+o):null}async skip(t){this.w.skip(t),await this.tick()}async boot2(t){if(!this.emergency)return t.out(`This server is already running normally.
`),0;let n="";if(await y.mount({...t,name:"mount",args:["-a"],err:o=>{n+=o}}))return t.err(`${n}A dependency job for local-fs.target failed.
You are still in emergency mode. Read the log with "journalctl -xb", or "systemctl default" to try again.
`),this.note("boot-again","failed"),1;this.emergency=!1;for(let o of this.names()){let r=this.st(o);/\.mount$/.test(o)||r.active==="active"||this.enabled(o)==="enabled"&&o.endsWith(".service")&&await this.start(o)}return this.log("systemd","Reached target multi-user.target - Multi-User System.",{pid:1}),t.out(`Reached target local-fs.target. Starting all services ...
Reached target multi-user.target.
`),this.note("boot-again","ok"),0}free(t){let n=this.mounts.find(o=>o.at===t),s=this.disks.flatMap(o=>[o,...o.parts]).find(o=>o.name===n?.dev);return s?s.kb-(s.used??0)-this.usage(t):0}usage(t){let n=0,s=a=>{if(a.t==="f")n+=a.fake??0;else if(a.t==="d")for(let d of a.c.values())s(d)},o=(this.mounts??[]).map(a=>a.at).filter(a=>a!=="/"&&a!==t),r=this.vfs.tryGet(t);if(!r)return 0;let i=(a,d)=>{if(!o.includes(d)){if(a.t==="f")n+=a.fake??0;else if(a.t==="d")for(let[l,u]of a.c)i(u,(d==="/"?"":d)+"/"+l)}};if(i(r,t),t==="/")for(let a of this.gone)n+=a.node?.fake??0;return Math.round(n/1024)}};var Xt=(e,t)=>String(e).padStart(t),$e=(e,t)=>String(e).padEnd(t),z=e=>e.who.name==="root",ie=e=>U("%a %F %T UTC",e),ae=e=>{if(!e.vfs.sys)throw new O(`${e.name}: this computer does not run systemd`);return e.vfs.sys},Ve=async(e,t)=>{e.tty&&e.term?.pager&&t.split(`
`).length>46?await e.term.pager(t,e):e.out(t)};y.systemctl=async e=>{let t=ae(e),n={all:"a",now:"N","no-pager":"P","type:":"t","state:":"S",failed:"F",full:"l",force:"f","property:":"p",value:"V",quiet:"q","lines:":"n",user:"U","no-legend":"L",stdin:"I",system:"Y"},[s,o]=S(e,"at:lp:qn:f",n),[r,...i]=o;r||(r="list-units");let a=h=>t.names().filter(h),d=(h,g)=>z(e)?!1:(e.err(`Failed to ${h} ${g}: Interactive authentication required.
See system logs and 'systemctl status ${g}' for details.
`),!0),l=i.flatMap(h=>h.includes("*")?a(g=>new RegExp("^"+te(h).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(g)):[te(h)]),u=0,f=h=>{t.stale(h)&&e.err(`Warning: The unit file, source configuration file or drop-ins of ${h} changed on disk. Run 'systemctl daemon-reload' to reload units.
`)},c=h=>h==="active"?`${M.grn}●${M.r}`:h==="failed"?`${M.red}×${M.r}`:"○",p=h=>e.tty?h:h.replace(/\x1b\[[\d;]*m/g,"");if(["start","stop","restart","reload","try-restart","reload-or-restart","kill"].includes(r)){if(!l.length)return e.err(`Too few arguments.
`),1;for(let h of l){if(d(r,h)){u=1;continue}let g=t.unit(h);if(!g){e.err(`Failed to ${r} ${h}: Unit ${h} not ${r==="stop"?"loaded":"found"}.
`),u=5;continue}f(h);let m=null;if(r==="stop"||r==="kill"){t.stop(h);let b=h.replace(".service",".timer");b!==h&&t.isActive(b)&&e.err(`Warning: Stopping ${h}, but it can still be activated by:
  ${b}
`)}else if(r==="reload"||r==="reload-or-restart")if(t.isActive(h))if(g.cfg.Service?.ExecReload){let b=t.meta[h]?.check?.(t),k=t.meta[h]?.id??h.replace(".service","");if(t.log("systemd",`Reloading ${h} - ${t.desc(h)}...`,{pid:1,unit:h}),b){for(let v of b)t.log(k,v,{pid:t.st(h).pid,unit:h,pri:3});m=`Job for ${h} failed.
See "systemctl status ${h}" and "journalctl -xeu ${h}" for details.`}else t.log("systemd",`Reloaded ${h} - ${t.desc(h)}.`,{pid:1,unit:h}),t.meta[h]?.up?.(t),e.sh.note("unit-reloaded",h)}else{if(r==="reload"){e.err(`Failed to reload ${h}: Job type reload is not applicable for unit ${h}.
`),u=1;continue}t.stop(h),m=await t.start(h)}else{if(r==="reload"){e.err(`${h} is not active, cannot reload.
`),u=1;continue}m=await t.start(h)}else{if(r==="try-restart"&&!t.isActive(h))continue;r!=="start"?(t.st(h).active==="failed"&&(t.st(h).active="inactive"),t.stop(h)):t.st(h).active==="failed"&&(t.st(h).active="inactive"),e.tty&&await e.wait(120),m=await t.start(h,{by:r}),m||e.sh.note(r==="start"?"unit-started":"unit-restarted",h)}m&&(e.err(m+`
`),u=/not found/.test(m)?5:1)}return u}if(r==="daemon-reload"||r==="daemon-reexec")return z(e)?(t.reload(),t.log("systemd","Reloading requested from client PID "+t.procs.next+"...",{pid:1}),e.sh.note("daemon-reload"),0):(e.err(`Failed to reload daemon: Interactive authentication required.
`),1);if(r==="enable"||r==="disable"||r==="reenable"){for(let h of l){if(d(r,"unit"))return 1;let g=t.file(h);if(!g){e.err(`Failed to ${r} unit: Unit file ${h} does not exist.
`),u=1;continue}if(g.masked){e.err(`Failed to ${r} unit: Unit file ${g.path} is masked.
`),u=1;continue}t.stale(h)&&delete t.loaded[h];let m=t.unit(h),b=t.wants(m);if(!b.length){e.err(`The unit files have no installation config (WantedBy=, RequiredBy=, UpheldBy=,
Also=, or Alias= settings in the [Install] section, and DefaultInstance= for
template units). This means they are not meant to be enabled or disabled using systemctl.
 
Possible reasons for having these kinds of units are:
• A unit may be statically enabled by being symlinked from another unit's
  .wants/, .requires/, or .upholds/ directory.
• A unit's purpose may be to act as a helper for some other unit which has
  a requirement dependency on it.
• A unit may be started when needed via activation (socket, path, timer,
  D-Bus, udev, scripted systemctl call, ...).
`);continue}for(let k of b){let v=`/etc/systemd/system/${k}.wants/${h}`,T=e.vfs.tryGet(v,{follow:!1});r==="disable"?T&&(e.vfs.remove(v,null),e.err(`Removed "${v}".
`)):T||(e.vfs.put(v,{type:"l",target:g.path,mtime:e.sh.now()}),e.err(`Created symlink ${v} → ${g.path}.
`))}if(s.N)if(r==="disable")t.stop(h);else{let k=await t.start(h);k&&(e.err(k+`
`),u=1)}e.sh.note("unit-"+r+"d",h)}return u}if(r==="mask"||r==="unmask"){for(let h of l){if(d(r,"unit"))return 1;let g="/etc/systemd/system/"+h,m=t.file(h);if(r==="mask"){if(m&&m.path===g&&!m.masked){e.err(`Failed to mask unit: File ${g} already exists.
`),u=1;continue}m||e.err(`Unit ${h} does not exist, proceeding anyway.
`),m?.masked||(e.vfs.put(g,{type:"l",target:"/dev/null",mtime:e.sh.now()}),e.err(`Created symlink ${g} → /dev/null.
`)),s.N&&t.stop(h)}else m?.masked&&(e.vfs.remove(g,null),e.err(`Removed "${g}".
`));delete t.loaded[h],e.sh.note("unit-"+r+"ed",h)}return u}if(r==="is-active"||r==="is-failed"||r==="is-enabled"){let h=!1;for(let g of l){let m=r==="is-enabled"?t.enabled(g)??"not-found":t.state[g]?.active??"inactive";s.q||e.out(m+`
`),(r==="is-active"?m==="active":r==="is-failed"?m==="failed":["enabled","static"].includes(m))&&(h=!0)}return e.sh.note(r,l[0]),h?0:r==="is-active"?3:1}if(r==="cat"){for(let h of l){let g=t.file(h);if(!g)return e.err(`No files found for ${h}.
`),1;e.out(p(`${M.cyn}# ${g.path}${M.r}
`)+(g.masked?"# Unit "+h+` is masked.
`:g.node.data)+t.drops(h).map(([m,b])=>p(`
${M.cyn}# ${m}${M.r}
`)+b).join("")),e.sh.note("read",g.path),f(h)}return 0}if(r==="edit"){let h=l[0];if(!h)return e.err(`Too few arguments.
`),1;if(d("edit",h))return 1;let g=t.file(h);if(!g&&!s.f)return e.err(`No files found for ${h}.
Run 'systemctl edit --force --full ${h}' to create a new unit.
`),1;let m=s.l?"/etc/systemd/system/"+h:`/etc/systemd/system/${h}.d/override.conf`,b=L(m)+"/.#"+D(m)+"tmp",k=!e.vfs.exists(m);e.vfs.exists(L(m))||e.vfs.mkdir(L(m),null,{parents:!0}),e.vfs.put(b,{data:k?s.l?g?.node.data??`[Unit]
Description=

[Service]
ExecStart=

[Install]
WantedBy=multi-user.target
`:`### Editing ${m}
### Anything between here and the comment below will become the contents of the drop-in file



### Edits below this comment will be discarded


### ${g.path}
${g.node.data.trim().split(`
`).map(E=>"# "+E).join(`
`)}
`:e.vfs.get(m).data}),await e.term.nano(b,b,e);let v=e.vfs.tryGet(b)?.data??"";e.vfs.remove(b,null);let T=s.l?v:v.split("### Edits below this comment")[0].split(`
`).filter(E=>!E.startsWith("###")).join(`
`).trim();return T.trim()?(e.vfs.put(m,{data:T.trimEnd()+`
`,mtime:e.sh.now()}),e.err(`Successfully installed edited file '${m}'.
`),t.reload(),e.sh.note("wrote",m),e.sh.note("unit-edited",h),0):(e.err(`Editing "${m}" canceled: temporary file is empty.
`),k&&!s.l&&!e.vfs.get(L(m)).c.size&&e.vfs.rmdir(L(m),null),1)}if(r==="show"){let h=l[0]??"",g=t.unit(h),m=t.st(h),b={Id:h,Description:t.desc(h),LoadState:g?g.masked?"masked":"loaded":"not-found",ActiveState:m.active,SubState:m.sub,MainPID:m.pid??0,UnitFileState:t.enabled(h)??"",FragmentPath:g?.path??"",ExecMainStatus:m.exit??0,Result:m.result??"success",NRestarts:m.n,Restart:t.val(g,"Service","Restart","no"),Type:t.val(g,"Service","Type","simple"),LimitNOFILE:t.val(g,"Service","LimitNOFILE","1024"),MemoryMax:t.val(g,"Service","MemoryMax","infinity"),User:t.val(g,"Service","User"),Requires:[...g?.cfg.Unit?.Requires??[],"system.slice sysinit.target"].join(" "),After:[...g?.cfg.Unit?.After??[],"basic.target sysinit.target"].join(" ")},k=s.p?s.p.split(","):Object.keys(b);for(let v of k)v in b&&e.out((s.V?"":v+"=")+b[v]+`
`);return 0}if(r==="list-timers"){let h=a(v=>v.endsWith(".timer")&&(s.a||t.isActive(v))).map(v=>{let T=t.isActive(v)?t.nextTimer(v):null,E=t.st(v).ran??t.meta[v]?.last;return{n:v,nx:T,la:E,s:t.val(t.unit(v),"Timer","Unit",v.replace(".timer",".service"))}}).sort((v,T)=>(v.nx??9e15)-(T.nx??9e15)),g=v=>v?ie(v):"-",m=v=>v?ce(v-e.sh.now()).replace(" ago",""):"-",b=[["NEXT","LEFT","LAST","PASSED","UNIT","ACTIVATES"],...h.map(v=>[g(v.nx),m(v.nx),g(v.la),v.la?ce(e.sh.now()-v.la):"-",v.n,v.s])],k=b[0].map((v,T)=>Math.max(...b.map(E=>E[T].length)));return e.out(b.map(v=>v.map((T,E)=>E===5?T:$e(T,k[E])).join(" ")+`
`).join("")+`
${h.length} timers listed.
${s.a?"":`Pass --all to see loaded but inactive timers, too.
`}`),e.sh.note("list-timers"),0}if(r==="list-unit-files"){let h=a(m=>!s.t||m.endsWith("."+s.t)).filter(m=>!s.S||t.enabled(m)===s.S).filter(m=>!i.length||l.includes(m)),g=Math.max(...h.map(m=>m.length),10);return await Ve(e,`${$e("UNIT FILE",g)} STATE    PRESET
${h.map(m=>{let b=t.enabled(m);return`${$e(m,g)} ${p((b==="enabled"?M.grn:b==="masked"?M.red:"")+$e(b,8)+M.r)} ${b==="static"?"-":"enabled"}
`}).join("")}
${h.length} unit files listed.
`),e.sh.note("list-unit-files",s.S??""),0}if(r==="list-dependencies"){let h=l[0]??"multi-user.target",g=e.vfs.tryGet(`/etc/systemd/system/${h}.wants`),m=t.unit(h),b=g?[...g.c.keys()].sort():["Requires","Wants","After"].flatMap(k=>(m?.cfg.Unit?.[k]??[]).flatMap(v=>v.split(" ")));return e.out(h+`
`+[...new Set([...b,"system.slice","sysinit.target"])].map((k,v,T)=>p(`${c(t.isActive(k)||!k.endsWith(".service")?"active":t.st(k).active)} ${v===T.length-1?"└─":"├─"}${k}
`)).join("")),0}if(r==="list-units"||r==="--failed"){let h=s.F?"failed":s.S,g=a(b=>!t.file(b)?.masked||t.st(b).active!=="inactive").filter(b=>(s.a||h||t.st(b).active!=="inactive")&&(!s.t||b.endsWith("."+s.t))&&(!h||t.st(b).active===h||t.st(b).sub===h));if(i.length&&(g=g.filter(b=>l.includes(b))),!g.length)return e.out(`  UNIT LOAD ACTIVE SUB DESCRIPTION

0 loaded units listed.
`),e.sh.note("list-units",h??""),0;let m=Math.max(...g.map(b=>b.length),4);return await Ve(e,`  ${$e("UNIT",m)} LOAD   ACTIVE   SUB     DESCRIPTION
${g.map(b=>{let k=t.st(b);return p(`${k.active==="failed"?M.red+"●"+M.r:" "} ${$e(b,m)} loaded ${k.active==="failed"?M.red:""}${$e(k.active,8)} ${$e(k.sub,7)}${M.r} ${t.desc(b)}
`)}).join("")}
LOAD   = Reflects whether the unit definition was properly loaded.
ACTIVE = The high-level unit activation state, i.e. generalization of SUB.
SUB    = The low-level unit activation state, values depend on unit type.

${g.length} loaded units listed.${s.a?"":" Pass --all to see loaded but inactive units, too."}
To show all installed unit files use 'systemctl list-unit-files'.
`),e.sh.note("list-units",h??""),0}if(r==="reset-failed"){if(d("reset failed state of unit",l[0]??""))return 1;for(let h of l.length?l:Object.keys(t.state))t.st(h).active==="failed"&&Object.assign(t.st(h),{active:"inactive",sub:"dead",result:null});return e.sh.note("sys"),0}if(r==="get-default")return e.out((t.deflt??"multi-user.target")+`
`),e.sh.note("get-default"),0;if(r==="is-system-running"){let h=Object.values(t.state).some(g=>g.active==="failed");return e.out(h?`degraded
`:`running
`),+h}if(r==="reboot"&&t.emergency)return t.boot2(e);if(["reboot","poweroff","halt"].includes(r))return y[r]({...e,name:r});if(r==="default")return t.boot2(e);if(r==="set-default")return d("set default target",l[0]??"")?1:(t.deflt=i[0],e.err(`Created symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/${i[0]}.
`),e.sh.note("set-default",i[0]),0);if(["isolate","rescue","emergency"].includes(r))return e.err(`${r}: not on this server, other people are working on it.
`),1;if(r==="status"){if(!l.length){let g=Object.values(t.state).filter(m=>m.active==="failed").length;return e.out(p(`${g?M.red:M.grn}●${M.r} ${e.sh.host}
    State: ${g?M.red+"degraded":M.grn+"running"}${M.r}
    Units: ${t.names().length+212} loaded (incl. loaded aliases)
     Jobs: 0 queued
   Failed: ${g} units
    Since: ${ie(t.boot)}; ${ce(e.sh.now()-t.boot)}
  systemd: 255.4-1ubuntu8.4
`)),0}let h="";for(let g of l){let m=t.unit(g),b=t.st(g);if(!t.file(g)){e.err(`Unit ${g} could not be found.
`),u=4;continue}f(g);let v=t.enabled(g),T=b.active==="active"?`${M.grn}active (${b.sub})${M.r} since ${ie(b.since??t.boot)}; ${ce(e.sh.now()-(b.since??t.boot))}`:b.active==="failed"?`${M.red}failed${M.r} (Result: ${b.result}) since ${ie(b.since)}; ${ce(e.sh.now()-b.since)}`:`inactive (dead)${b.since?` since ${ie(b.since)}; ${ce(e.sh.now()-b.since)}`:""}`;if(h&&(h+=`
`),h+=`${c(b.active)} ${g} - ${t.desc(g)}
     Loaded: ${m.masked?`masked (Reason: Unit ${g} is masked.)`:`loaded (${m.path}; ${v}${v==="static"?"":"; preset: enabled"})`}
`,m.drops.length&&(h+=`    Drop-In: ${L(m.drops[0])}
             └─${m.drops.map(D).join(", ")}
`),h+=`     Active: ${T}
`,g.endsWith(".timer")){let w=b.active==="active"&&t.nextTimer(g);h+=`    Trigger: ${w?`${ie(w)}; ${ce(w-e.sh.now()).replace(" ago","")} left`:"n/a"}
   Triggers: ● ${t.val(m,"Timer","Unit",g.replace(".timer",".service"))}
`}let E=g.replace(".service",".timer");g.endsWith(".service")&&t.file(E)&&(h+=`TriggeredBy: ${c(t.st(E).active)} ${E}
`);let x=t.val(m,"Unit","Documentation");if(x&&(h+=`       Docs: ${x}
`),b.cmd&&!b.pid&&b.exit!=null&&(h+=`    Process: ${b.lastPid} ExecStart=${b.cmd} (code=${b.exname==="KILL"?"killed, signal=KILL":`exited, status=${b.exit}/${b.exit?b.exname:"SUCCESS"}`})
`),b.pid){let w=t.procs.kids(b.pid).filter(B=>B.unit===g||B.user!=="root"),A=t.procs.get(b.pid),R=[A,...w].filter(Boolean),J=R.reduce((B,W)=>B+W.rss,0)/1024;h+=`   Main PID: ${b.pid} (${A?.name??b.name})
      Tasks: ${R.length} (limit: 4558)
     Memory: ${J.toFixed(1)}M (peak: ${(J*1.1).toFixed(1)}M)
        CPU: ${A?.time&&A.time!=="0:00"?A.time.replace(":","min ")+"s":"41ms"}
     CGroup: /system.slice/${g}
`+R.map((B,W)=>`             ${W===R.length-1?"└─":"├─"}${B.pid} ${B.cmd}
`).join("")}else b.lastPid&&b.exit!=null&&(h+=`   Main PID: ${b.lastPid} (code=${b.exname==="KILL"?"killed, signal=KILL":`exited, status=${b.exit}/${b.exit?b.exname:"SUCCESS"}`})
`);let $=Jt(e)?t.journal.filter(w=>w.unit===g&&!w.boot).slice(-(s.n??10)):[];$.length&&(h+=`
`+$.map(w=>Zt(w,t.host)+`
`).join("")),b.active!=="active"&&(u=Math.max(u,3)),e.sh.note("unit-status",g)}return await Ve(e,p(h)),u}return e.err(`Unknown command verb '${r}'${{star:", did you mean 'start'",stat:", did you mean 'status'",enabled:", did you mean 'enable'"}[r]??""}.
`),1};y.service=async e=>{let[t,n]=e.args;if(t==="--status-all"){let s=ae(e);return e.out(s.names().filter(o=>o.endsWith(".service")).map(o=>` [ ${s.isActive(o)?"+":"-"} ]  ${o.replace(".service","")}
`).join("")),0}if(!n)throw new O("Usage: service < option > | --status-all | [ service_name [ command | --full-restart ] ]");return y.systemctl({...e,name:"systemctl",args:[n,t]})};y["systemd-analyze"]=e=>{let t=ae(e),[n,...s]=e.args;if(!n||n==="time")return e.out(`Startup finished in 2.104s (kernel) + 9.412s (userspace) = 11.516s
multi-user.target reached after 9.388s in userspace.
`),0;if(n==="blame")return e.out(`4.812s harbour-sync.service
2.031s systemd-networkd-wait-online.service
1.204s nginx.service
 812ms ssh.service
 640ms systemd-journald.service
 377ms rsyslog.service
  92ms cron.service
`),0;if(n==="verify"){let o=s[0],r=o?.includes("/")?e.abs(o):t.file(te(o??""))?.path,i=r&&e.vfs.tryGet(r)?.data;if(i==null)return e.err(`Failed to prepare filename ${o}: No such file or directory
`),1;let a=0,d=/^\[(Unit|Service|Install|Timer|Socket)\]$/;i.split(`
`).forEach((u,f)=>{if(u=u.trim(),/^\[/.test(u)&&!d.test(u))a++,e.err(`${r}:${f+1}: Unknown section '${u.slice(1,-1)}'. Ignoring.
`);else if(u&&!/^[#;[]/.test(u)&&!u.includes("="))a++,e.err(`${r}:${f+1}: Missing '=', ignoring line.
`);else{let c=/^(\w+)=/.exec(u)?.[1];c&&!Fn.has(c)&&(a++,e.err(`${r}:${f+1}: Unknown key name '${c}' in section, ignoring.
`))}});let l=/^ExecStart=[-@+!:]*(\S+)/m.exec(i)?.[1];return r.endsWith(".service")&&!l?(a++,e.err(`${D(r)}: Service has no ExecStart=, ExecStop=, or SuccessAction=. Refusing.
`)):l&&!e.vfs.exists(l)&&(a++,e.err(`${D(r)}: Command ${l} is not executable: No such file or directory
`)),e.sh.note("unit-verified",D(r)),+!!a}if(n==="calendar"){let o=s.filter(d=>!d.startsWith("-")).join(" "),r=Ye(o);if(!r)return e.err(`Failed to parse calendar specification '${o}': Invalid argument
Invalid calendar expression.
`),1;let i=+(/--iterations=(\d+)/.exec(e.args.join(" "))?.[1]??1),a=vt(r,e.sh.now(),i);return e.out(`  Original form: ${o}
    Next elapse: ${ie(a[0])}
       From now: ${ce(a[0]-e.sh.now()).replace(" ago","")} left
${a.slice(1).map((d,l)=>`   Iteration #${l+2}: ${ie(d)}
`).join("")}`),e.sh.note("calendar",o),0}return e.err(`Unknown command verb ${n}.
`),1};var Fn=new Set("Description Documentation After Before Requires Wants BindsTo PartOf Conflicts ConditionPathExists StartLimitIntervalSec StartLimitBurst Type ExecStart ExecStartPre ExecStartPost ExecStop ExecReload Restart RestartSec User Group WorkingDirectory Environment EnvironmentFile RemainAfterExit PIDFile KillMode TimeoutStartSec TimeoutStopSec StandardOutput StandardError SyslogIdentifier NoNewPrivileges ProtectSystem ProtectHome PrivateTmp ReadWritePaths CapabilityBoundingSet AmbientCapabilities DynamicUser MemoryMax CPUQuota Nice LimitNOFILE RuntimeDirectory StateDirectory WantedBy RequiredBy Also Alias OnCalendar OnBootSec OnUnitActiveSec OnActiveSec OnUnitInactiveSec Persistent RandomizedDelaySec AccuracySec Unit ListenStream Accept".split(" ")),Jt=e=>z(e)||e.who.groups.some(t=>["adm","systemd-journal","sudo"].includes(t)),Zt=(e,t,n="%b %d %H:%M:%S")=>{let s=`${U(n,e.t)} ${t} ${e.id}${e.pid?`[${e.pid}]`:""}: ${e.msg}`;return e.pri<=3?M.red+s+M.r:e.pri<=5&&e.pri===4?M.b+s+M.r:s};function zn(e,t){e=e.trim();let n,s=864e5,o=Math.floor(t/s)*s;return e==="now"?t:e==="today"?o:e==="yesterday"?o-s:(n=/^-?(\d+)\s*(s|sec|second|m|min|minute|h|hour|d|day|w|week)s?(\s+ago)?$/.exec(e))&&(n[3]||e[0]==="-")?t-n[1]*{s:1e3,m:6e4,h:36e5,d:s,w:7*s}[n[2][0]]:(n=/^(?:(\d{4}-\d\d-\d\d)|(yesterday|today))?[ T]?(?:(\d\d?):(\d\d)(?::(\d\d))?)?$/.exec(e))&&e?(n[1]?Date.parse(n[1]+"T00:00:00Z"):n[2]==="yesterday"?o-s:o)+((+n[3]||0)*3600+(+n[4]||0)*60+(+n[5]||0))*1e3:NaN}y.journalctl=async e=>{let t=ae(e),n=e.args.map($=>/^-b-?\d+$/.test($)?"--boot="+$.slice(2):$),s=n.findIndex($=>$==="-b"||$==="--boot");s>=0&&(/^-?\d+$/.test(n[s+1]??"")?n.splice(s,2,"--boot="+n[s+1]):n[s]="--boot=0");let o=[],r=[];for(let $=0;$<n.length;$++)n[$]==="-u"||n[$]==="--unit"?o.push(n[++$]??""):/^--unit=/.test(n[$])?o.push(n[$].slice(7)):/^-u./.test(n[$])?o.push(n[$].slice(2)):/^-[a-z]*u$/.test(n[$])&&n[$]!=="-u"?(r.push(n[$].slice(0,-1)),o.push(n[++$]??"")):r.push(n[$]);let[i,a]=S({...e,args:r},"n:frp:S:U:kxeo:t:g:ql",{"lines:":"n",follow:"f",reverse:"r","priority:":"p","since:":"S","until:":"U",dmesg:"k",catalog:"x","pager-end":"e","output:":"o","identifier:":"t","grep:":"g","no-pager":"P","boot:":"b","list-boots":"B","disk-usage":"D","vacuum-size:":"V","vacuum-time:":"W",rotate:"R",utc:"z",quiet:"q","no-hostname":"H",verify:"y"});if(i.D)return e.out(`Archived and active journals take up ${t.jsize??"312.0M"} in the file system.
`),e.sh.note("journal-usage"),0;if(i.V||i.W||i.R){if(!z(e))return e.err(`Failed to vacuum: you need to be root.
`),1;if(i.V||i.W){let $=t.jsize??"312.0M";t.jsize=i.V?i.V.replace(/(\d+)([MG]).*/,(w,A,R)=>R==="G"?$:`${Math.min(parseFloat($),+A).toFixed(1)}M`):"48.0M";for(let w=0;w<3;w++)e.err(`Deleted archived journal /var/log/journal/7c1f0e/system@0006${w}.journal (${$===t.jsize?"0B":"64.0M"}).
`);e.err(`Vacuuming done, freed ${$===t.jsize?"0B":`${(parseFloat($)-parseFloat(t.jsize)).toFixed(1)}M`} of archived journals from /var/log/journal/7c1f0e.
`),e.sh.note("journal-vacuum")}return 0}if(i.B){let $=[...new Set(t.journal.map(w=>w.boot))].sort((w,A)=>w-A);return e.out(`IDX BOOT ID                          FIRST ENTRY                 LAST ENTRY
`+$.map(w=>{let A=t.journal.filter(R=>R.boot===w);return`${Xt(w,3)} ${(w?"4be1":"9c07")+"d2a86f3e4b0c9a51e7d8c2b6f0a3"} ${ie(w?A[0].t:t.boot)} ${ie(A.at(-1).t)}
`}).join("")),e.sh.note("list-boots"),0}if(!Jt(e))return e.err(`Hint: You are currently not seeing messages from other users and the system.
      Users in groups 'adm', 'systemd-journal' can see all messages.
      Pass -q to turn off this notice.
No journal files were opened due to insufficient permissions.
`),1;let d=e.sh.now(),l=0,u=1/0;for(let[$,w]of[["S",A=>l=A],["U",A=>u=A]])if(i[$]){let A=zn(i[$],d);if(Number.isNaN(A))return e.err(`Failed to parse timestamp: ${i[$]}
`),1;w(A)}let f=[0,7];if(i.p){let $=R=>{let J=/^\d$/.test(R)?+R:Pe.indexOf({error:"err",warn:"warning",critical:"crit",emergency:"emerg"}[R]??R);if(J<0||J>7)throw new O(`Unknown log level ${R}`);return J},[w,A]=i.p.split("..");f=A?[Math.min($(w),$(A)),Math.max($(w),$(A))]:[0,$(w)]}let c=null;if(i.g)try{c=new RegExp(i.g,/[A-Z]/.test(i.g)?"":"i")}catch{return e.err(`Bad pattern
`),1}for(let $ of o)!t.file(te($))&&t.journal.some(w=>w.unit===te($));let p=o.map(te),h=a.map($=>/^_PID=(\d+)$/.exec($)?.[1]).find(Boolean),g=$=>(i.b===void 0&&!i.k?!0:$.boot===+(i.b??0))&&$.t>=l&&$.t<=u&&$.pri>=f[0]&&$.pri<=f[1]&&(!p.length||p.includes($.unit))&&(!i.k||$.id==="kernel")&&(!i.t||$.id===i.t)&&(!c||c.test($.msg))&&(!h||+h===$.pid),m={short:"%b %d %H:%M:%S","short-iso":"%FT%T+00:00","short-full":"%a %F %T UTC","short-precise":"%b %d %H:%M:%S.000000"},b=i.o??"short";if(!m[b]&&!["cat","json","json-pretty","verbose","short-unix"].includes(b))return e.err(`Unknown output format '${b}'.
`),1;let k=$=>b==="cat"?$.msg:b.startsWith("json")?JSON.stringify({__REALTIME_TIMESTAMP:String($.t*1e3),PRIORITY:String($.pri),_HOSTNAME:t.host,SYSLOG_IDENTIFIER:$.id,_PID:String($.pid??""),_SYSTEMD_UNIT:$.unit??"",MESSAGE:$.msg},null,b==="json"?0:1):Zt($,t.host,m[b]??"%b %d %H:%M:%S"),v=$=>e.tty?$:$.replace(/\x1b\[[\d;]*m/g,""),T=t.journal.filter(g),E=i.n==="all"?1/0:i.n!==void 0?parseInt(i.n):i.f?10:i.e?1e3:1/0;T.length>E&&(T=T.slice(-E)),i.r&&T.reverse(),e.sh.note("journal",e.args.join(" "));for(let $ of p)e.sh.note("journal-unit",$);if(i.p&&e.sh.note("journal-pri",f[1]),!T.length&&!i.f)return e.out(`-- No entries --
`),0;let x=T.map(($,w)=>(i.b===void 0&&w&&T[w-1].boot!==$.boot?`-- Boot 9c07d2a86f3e4b0c9a51e7d8c2b6f0a3 --
`:"")+v(k($))+`
`+(i.x&&/Failed to start|Failed with result/.test($.msg)?`░░ Subject: ${/Failed to start/.test($.msg)?"A start job for unit "+$.unit+" has failed":"Unit failed"}
░░ Defined-By: systemd
░░ The unit ${$.unit} has entered the 'failed' state with result 'exit-code'.
`:"")).join("");if(i.f){e.out(x),e.sh.note("journal-follow");let $=t.onlog;t.onlog=w=>{$?.(w),g(w)&&e.out(v(k(w))+`
`)};try{for(;;)await e.wait(500)}finally{t.onlog=$}}return e.tty&&!i.P&&e.term?.pager&&T.length>40?await e.term.pager(x,e,{end:!!i.e}):e.out(x),0};y.logger=e=>{let[t,n]=S(e,"t:p:isf:",{"tag:":"t","priority:":"p"}),s=e.vfs.sys,o=n.join(" ")||(e.stdin??"").trim(),[r,i]=(t.p??"user.notice").includes(".")?(t.p??"user.notice").split("."):["user",t.p],a=Pe.indexOf({error:"err",warn:"warning"}[i]??i);if(a<0)return e.err(`logger: unknown priority name: ${i}
`),1;for(let d of o.split(`
`))s.log(t.t??e.who.name,d,{pri:a,fac:r,pid:t.i?s.procs.next++:null,unit:"session-412.scope"});e.sh.note("logged",t.t??e.who.name)};y.dmesg=async e=>{let[t]=S(e,"THwl:f:x",{ctime:"T",human:"H",follow:"w","level:":"l"});if(!z(e))return e.err(`dmesg: read kernel buffer failed: Operation not permitted
`),1;let n=ae(e),s=t.l?.split(",").map(r=>Pe.indexOf({warn:"warning"}[r]??r)),o=n.journal.filter(r=>r.id==="kernel"&&!r.boot&&(!s||s.includes(r.pri))).map(r=>`[${t.T?U("%a %b %e %H:%M:%S %Y",r.t):Xt(((r.t-n.boot)/1e3).toFixed(6),12)}] ${r.msg}
`).join("");e.sh.note("dmesg"),await Ve(e,o)};function Gn(e){let t=[],n={},s=null,o=null;for(let r of e.split(`
`)){let i=r.replace(/#.*/,"").trim();if(!i)continue;if(o){i==="endscript"?o=null:s.post.push(i);continue}if(/\{$/.test(i)){s={globs:i.slice(0,-1).trim().split(/\s+/),post:[],...n},t.push(s);continue}if(i==="}"){s=null;continue}let[a,...d]=i.split(/\s+/);if(a==="postrotate"||a==="prerotate"){o=s??{};continue}(s??n)[a]=d.length?d.join(" "):!0}return t}y.logrotate=async e=>{let[t,n]=S(e,"dfvs:",{debug:"d",force:"f",verbose:"v","state:":"s"});if(!n[0])throw new O(`logrotate 3.21.0 - Copyright (C) 1995-2001 Red Hat, Inc.
Usage: logrotate [-dfv?] [-d|--debug] [-f|--force] [-v|--verbose] <configfile>`);if(!z(e)&&!t.d)return e.err(`error: error creating output file /var/lib/logrotate/status.tmp: Permission denied
`),1;let s=e.abs(n[0]),o=e.vfs.tryGet(s)?.t==="d"?[...e.vfs.get(s).c.keys()].map(a=>s+"/"+a):s==="/etc/logrotate.conf"?[...e.vfs.get("/etc/logrotate.d").c.keys()].map(a=>"/etc/logrotate.d/"+a):[s],r=a=>{(t.d||t.v)&&e.err(a+`
`)};t.d&&r(`WARNING: logrotate in debug mode does nothing except printing debug messages!  Consider using verbose mode (-v) instead if this is not what you want.
`);let i=0;for(let a of o){r("reading config file "+a);let d=Gn(e.vfs.read(a,e.who));for(let l of d){let u=l.rotate===void 0?0:+l.rotate,f=l.globs.flatMap(c=>{let p=L(c),h=new RegExp("^"+D(c).replace(/\./g,"\\.").replace(/\*/g,".*")+"$");return[...e.vfs.tryGet(p)?.c?.keys()??[]].filter(g=>h.test(g)).map(g=>p+"/"+g)});r(`
rotating pattern: ${l.globs.join(" ")}  ${t.f?"forced from command line ":l.size?l.size+" bytes ":Object.keys(l).find(c=>/ly$/.test(c))??"weekly"} (${u} rotations)`),!f.length&&!l.missingok&&(e.err(`error: stat of ${l.globs[0]} failed: No such file or directory
`),i=1);for(let c of f){let p=e.vfs.get(c);r(`considering log ${c}`);let h=e.vfs.size(p);if(l.notifempty&&!h){r("  log does not need rotating (log is empty)");continue}if(!t.f){let v=l.size&&parseFloat(l.size)*{k:1024,M:1048576,G:1073741824}[/[kMG]/.exec(l.size)?.[0]??""]||null;if(v?h<v:!t.d&&e.vfs.exists(c+".1")&&e.sh.now()-e.vfs.get(c+".1").m<864e5){r(`  log does not need rotating (${v?"log size is below the 'size' threshold":"log has been rotated at "+U("%F %H:%M",e.sh.now())+", less than a day ago"})`);continue}}if(r("  log needs rotating"),r(`rotating log ${c}, log->rotateCount is ${u}`),t.d)continue;let g=e.vfs,m=g.get(L(c)).c,b=D(c),k=v=>[`${b}.${v}.gz`,`${b}.${v}`].find(T=>m.has(T));for(let v=60;v>=1;v--){let T=k(v);if(!T)continue;let E=m.get(T);m.delete(T),v+1<=u&&m.set(T.replace(`.${v}`,`.${v+1}`),E)}if(u){if(l.compress&&!l.delaycompress)m.set(`${b}.1`,g.node("f",{data:p.data,bin:p.bin,u:p.u,g:p.g,mode:p.mode})),await y.gzip({...e,name:"gzip",args:[`${c}.1`],who:{name:"root",groups:["root"]},out(){},err(){}});else{let v=g.node("f",{data:p.data,bin:p.bin,u:p.u,g:p.g,mode:p.mode,m:p.m});p.fake&&(v.fake=p.fake),m.set(`${b}.1`,v)}l.compress&&l.delaycompress&&m.has(`${b}.2`)&&await y.gzip({...e,name:"gzip",args:[`${c}.2`],out(){},err(){}})}if(p.data="",delete p.fake,p.m=e.sh.now(),typeof l.create=="string"){let[v,T,E]=l.create.split(" ");p.mode=parseInt(v,8),p.u=T??p.u,p.g=E??p.g}g.changed("write",c),e.sh.note("rotated",c)}l.post.length&&f.length&&!t.d&&(r("running postrotate script"),await e.vfs.sys.runAs("root",l.post.join(`
`)))}}return i};var Wn=e=>"/var/spool/cron/crontabs/"+e,Bn=`# Edit this file to introduce tasks to be run by cron.
#
# Each line: minute hour day-of-month month day-of-week command
# For example, a backup of your home every week at 5 a.m.:
# 0 5 * * 1 tar -zcf /var/backups/home.tgz /home/
#
# m h  dom mon dow   command
`;y.crontab=async e=>{let[t,n]=S(e,"leru:i"),s=t.u??e.who.name;if(t.u&&!z(e)&&t.u!==e.who.name)return e.err(`must be privileged to use -u
`),1;if(!e.sh.users[s]||s==="_groups")return e.err(`crontab:  user '${s}' unknown
`),1;let o=Wn(s),r=e.vfs.tryGet(o),i=l=>{e.vfs.put(o,{data:l.endsWith(`
`)?l:l+`
`,owner:s,group:"crontab",mode:384,mtime:e.sh.now()}),e.vfs.sys?.log("crontab",`(${e.who.name}) REPLACE (${s})`,{pid:e.sh.procs.next++,unit:"cron.service"}),e.sh.note("crontab",s)};if(t.l)return r?(e.out(r.data),e.sh.note("crontab-list",s),0):(e.err(`no crontab for ${s}
`),1);if(t.r)return r?(t.i&&!/^y/i.test(await e.term.ask(`crontab: really delete ${s}'s crontab? (y/n) `))||(e.vfs.remove(o,null),e.sh.note("crontab-removed",s)),0):(e.err(`no crontab for ${s}
`),1);let a=(l,u)=>{let f=Ke(l).errors;for(let[c,p]of f)e.err(`"${u}":${c}: ${p}
`);return f.length&&e.err(`errors in crontab file, can't install.
`),f.length>0};if(t.e){r||e.err(`no crontab for ${s} - using an empty one
`);let l="/tmp/crontab."+Math.random().toString(36).slice(2,8),u=r?.data??Bn;e.vfs.put(l,{data:u,owner:e.who.name,mode:384});try{for(;;){let f=e.sh.get("EDITOR")||"nano";await(/vi/.test(f)?e.term.vim:e.term.nano).call(e.term,l,l,e);let c=e.vfs.tryGet(l)?.data??u;if(c===u)return e.err(`No modification made
`),0;if(!a(c,l))return e.err(`crontab: installing new crontab
`),i(c),0;if(e.sh.note("crontab-error"),!/^y/i.test(await e.term.ask("Do you want to retry the same edit? (y/n) ")))return 1}}finally{e.vfs.tryGet(l)&&e.vfs.remove(l,null)}}if(!n[0]&&(e.stdin===void 0||e.stdin===null||e.tty&&!e.stdin))throw new O(`crontab: usage error: file name or - (for stdin) must be specified
usage:	crontab [-u user] file
	crontab [ -u user ] [ -i ] { -e | -l | -r }`);let d=!n[0]||n[0]==="-"?e.stdin??"":e.vfs.read(e.abs(n[0]),e.who);if(a(d,n[0]??"-"))return 1;i(d)};y["run-parts"]=async e=>{let[t,n]=S(e,"v",{report:"r",test:"t",list:"l",verbose:"v"}),s=e.abs(n[0]??"");if(e.vfs.tryGet(s)?.t!=="d")return e.err(`run-parts: failed to open directory ${n[0]}: No such file or directory
`),1;let o=0;for(let[r,i]of e.vfs.list(s,e.who))if(!(!/^[\w-]+$/.test(r)||i.t!=="f")){if(t.l||t.t){(t.l||e.vfs.can(i,"x",e.who))&&e.out(`${n[0].replace(/\/$/,"")}/${r}
`);continue}e.vfs.can(i,"x",e.who)&&(i.bin||(o=await e.sh.invoke([s+"/"+r],e.io)||o))}return o};y.at=async e=>{let[t,n]=S(e,"lcd:f:mq:"),s=ae(e);if(t.l)return y.atq(e);if(t.d)return y.atrm({...e,args:[t.d,...n]});let o=n.join(" ").toLowerCase(),r=e.sh.now(),i=864e5,a=Math.floor(r/i)*i,d=NaN,l,u=/\+\s*(\d+)\s*(minute|min|hour|day|week)s?$/.exec(o),f=u?o.slice(0,u.index).trim():o;if(!f||f==="now")d=u||f?r:NaN;else if((l=/^(\d{1,2})(?::?(\d\d))?\s*(am|pm)?(?:\s+(today|tomorrow))?$/.exec(f))||(l=/^(noon|midnight|teatime)(?:\s+(today|tomorrow))?$/.exec(f))){let h={noon:12,midnight:0,teatime:16}[l[1]]??+l[1]%(l[3]?12:24);l[3]==="pm"&&(h+=12);let g=l[4]??(isNaN(+l[1])?l[2]:null);d=a+(h*60+(isNaN(+l[1])?0:+(l[2]??0)))*6e4,(g==="tomorrow"||d<=r)&&(d+=i)}if(u&&(d+=u[1]*{minute:6e4,min:6e4,hour:36e5,day:i,week:7*i}[u[2]]),Number.isNaN(d))return e.err("syntax error. Last token seen: "+(n.at(-1)??"")+`
Garbled time
`),1;let c=t.f?e.vfs.read(e.abs(t.f),e.who):e.stdin;if(e.tty&&!c&&!t.f){e.err(`warning: commands will be executed using /bin/sh
`);let h=[];for(;;){let g;try{g=await e.term.ask("at> ")}catch(m){if(m instanceof ye)return 1;break}if(g==null||g===""||g===""&&h.length||g==="<EOT>")break;g&&h.push(g)}c=h.join(`
`),e.out(`at> <EOT>
`)}if(!c?.trim())return e.err(`at: refusing to create job without a command
`),1;let p=s.atid=(s.atid??6)+1;d=Math.floor(d/6e4)*6e4,s.at.push({id:p,t:d,cmd:c.trim(),user:e.who.name,cwd:e.sh.cwd}),e.err(`job ${p} at ${U("%a %b %e %H:%M:00 %Y",d)}
`),e.sh.note("at-job",p)};y.atq=e=>{for(let t of ae(e).at.filter(n=>z(e)||n.user===e.who.name))e.out(`${t.id}	${U("%a %b %e %H:%M:00 %Y",t.t)} a ${t.user}
`);e.sh.note("atq")};y.atrm=e=>{let t=ae(e),n=0;for(let s of e.args){let o=t.at.find(r=>r.id===+s);o?t.at=t.at.filter(r=>r!==o):(e.err(`Cannot find jobid ${s}
`),n=1)}return e.sh.note("sys"),n};var Oe=(e,t,n,s)=>{let o=e.tryGet(t);if(!o)return;let r=o.data.split(`
`).filter(Boolean),i=r.findIndex(a=>a.startsWith(n+":"));s==null?i>=0&&r.splice(i,1):i>=0?r[i]=s:r.push(s),o.data=r.join(`
`)+`
`,o.m=e.now()},Je=e=>Math.floor(e/864e5);function oe(e,t){let n=e.vfs,s=n.tryGet("/etc/shadow")?.data;Hn(e,t),s!==n.tryGet("/etc/shadow")?.data&&(n.by=e.name,n.changed("write","/etc/shadow"),n.by=null)}function Hn(e,t){let n=e.vfs,s=e.sh.users[t];if(!s){Oe(n,"/etc/passwd",t,null),Oe(n,"/etc/shadow",t,null);return}Oe(n,"/etc/passwd",t,`${t}:x:${s.uid}:${s.gid}:${s.gecos??""}:${s.home}:${s.shell??"/bin/bash"}`);let o=n.tryGet("/etc/shadow")?.data.split(`
`).find(i=>i.startsWith(t+":"))?.split(":"),r=s.password?"$y$j9T$"+btoa(t+s.password.length+"salt").slice(0,12)+"$"+btoa(t+"|simulated|"+s.password.length*7).replace(/=/g,""):o?.[1]?.replace(/^!+/,"")||"!";s.locked&&(r="!"+r.replace(/^!/,"")),Oe(n,"/etc/shadow",t,[t,r,s.last??Je(e.sh.now()),s.min??0,s.max??99999,s.warn??7,s.inactive??"",s.expire??"",""].join(":"))}function ne(e,t){let n=e.sh.users,s=n._groups[t];if(s===void 0)return Oe(e.vfs,"/etc/group",t,null);Oe(e.vfs,"/etc/group",t,`${t}:x:${s}:${Object.keys(n).filter(o=>o!=="_groups"&&n[o].groups.includes(t)&&n[o].group!==t).join(",")}`)}var Ne=(e,t)=>z(e)?!1:(e.err(`${e.name}: Permission denied.
${e.name}: cannot lock ${t}; try again later.
`),!0),Qt=(e,t)=>{let n=new Set([...Object.entries(e).filter(([o])=>o!=="_groups").map(([,o])=>o.uid),...Object.values(e._groups)]);if(t){let o=999;for(;n.has(o);)o--;return o}let s=1005;for(;n.has(s);)s++;return s},en=(e,t,n)=>{let s=e.sh.users,o=n.uid??Qt(s,n.sys),r=t;n.gid?r=s._groups[n.gid]!==void 0?n.gid:Object.keys(s._groups).find(a=>s._groups[a]===+n.gid):s._groups[t]=o;let i=n.home??"/home/"+t;s[t]={uid:o,gid:s._groups[r],group:r,groups:[r,...n.groups??[]],home:i,password:null,locked:!0,gecos:n.gecos??"",shell:n.shell??"/bin/sh",last:Je(e.sh.now()),expire:n.expire},ne(e,r);for(let a of n.groups??[])ne(e,a);if(oe(e,t),n.make){e.vfs.put(i,{type:"d",owner:t,group:r,mode:488,mtime:e.sh.now()});for(let a of[".bashrc",".profile",".bash_logout"]){let d=e.vfs.tryGet("/etc/skel/"+a)??e.vfs.tryGet("/home/learner/"+a);d&&e.vfs.put(i+"/"+a,{data:d.data,owner:t,group:r,mtime:e.sh.now()})}}e.vfs.sys?.log("useradd",`new user: name=${t}, UID=${o}, GID=${s._groups[r]}, home=${i}, shell=${n.shell??"/bin/sh"}, from=/dev/pts/0`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.sh.note("user-added",t)},Xe=e=>e===""||e==="-1"?"":/^\d+$/.test(e)?+e:Je(Date.parse(e+"T00:00:00Z"));y.useradd=e=>{let[t,n]=S(e,"mMs:G:g:c:d:u:re:UND",{"create-home":"m","shell:":"s","groups:":"G","gid:":"g","comment:":"c","home-dir:":"d","uid:":"u",system:"r","expiredate:":"e"},{code:2});if(t.D)return e.out(`GROUP=100
HOME=/home
INACTIVE=-1
EXPIRE=
SHELL=/bin/sh
SKEL=/etc/skel
CREATE_MAIL_SPOOL=no
`),0;if(!n[0])throw new O(`Usage: useradd [options] LOGIN
       useradd -D

Options:
  -c, --comment COMMENT         full name or note
  -d, --home-dir HOME_DIR       home directory
  -e, --expiredate YYYY-MM-DD   the account stops working on this day
  -G, --groups GROUPS           extra groups
  -m, --create-home             create the home directory
  -r, --system                  create a system account
  -s, --shell SHELL             login shell
  -u, --uid UID                 user ID`,2);if(Ne(e,"/etc/passwd"))return 1;let s=e.sh.users,o=n[0];if(s[o])return e.err(`useradd: user '${o}' already exists
`),9;if(!/^[a-z_][a-z0-9_-]*$/.test(o))return e.err(`useradd: invalid user name '${o}': use --badname to ignore
`),3;let r=t.G?.split(",")??[];for(let i of r)if(s._groups[i]===void 0)return e.err(`useradd: group '${i}' does not exist
`),6;if(t.s&&!e.vfs.exists(t.s)&&e.err(`useradd: Warning: missing or non-executable shell '${t.s}'
`),t.u&&Object.values(s).some(i=>i.uid===+t.u))return e.err(`useradd: UID ${t.u} is not unique
`),4;en(e,o,{uid:t.u&&+t.u,sys:t.r,gid:t.g,home:t.d,groups:r,gecos:t.c,shell:t.s,make:t.m,expire:t.e&&Xe(t.e)})};y.adduser=async e=>{let[t,n]=S(e,"q",{system:"S",group:"g","disabled-password":"D","gecos:":"G","shell:":"s","home:":"h","ingroup:":"i","no-create-home":"n"});if(!z(e))return e.err(`fatal: Only root may add a user or group to the system.
`),1;let s=e.sh.users,[o,r]=n;if(r)return s._groups[r]===void 0?(e.err(`fatal: The group \`${r}' does not exist.
`),1):s[o]?(e.out(`info: Adding user \`${o}' to group \`${r}' ...
`),s[o].groups.includes(r)||s[o].groups.push(r),ne(e,r),e.sh.note("member",o),0):(e.err(`fatal: The user \`${o}' does not exist.
`),1);if(!o)throw new O(`Usage: adduser [--shell SHELL] [--gecos GECOS] [--system] USER
       adduser USER GROUP`);if(s[o])return e.err(`fatal: The user \`${o}' already exists.
`),1;if(!/^[a-z][-a-z0-9_]*$/.test(o))return e.err(`fatal: Please enter a username matching the regular expression configured via the NAME_REGEX configuration variable.
`),1;en(e,o,{sys:t.S,shell:t.s??(t.S?"/usr/sbin/nologin":"/bin/bash"),home:t.h??(t.S?"/nonexistent":void 0),make:!t.S&&!t.n,gecos:t.G});let i=s[o];if(e.out(`info: Adding user \`${o}' ...
info: Adding new group \`${o}' (${i.gid}) ...
info: Adding new user \`${o}' (${i.uid}) with group \`${o} (${i.gid})' ...
${t.S?"":`info: Creating home directory \`${i.home}' ...
info: Copying files from \`/etc/skel' ...
`}`),t.S||t.D)return 0;if(await tn(e,o),t.G===void 0){e.out(`Changing the user information for ${o}
Enter the new value, or press ENTER for the default
`),i.gecos=await e.term.ask("	Full Name []: ");for(let a of["Room Number","Work Phone","Home Phone","Other"])await e.term.ask(`	${a} []: `);await e.term.ask("Is the information correct? [Y/n] "),oe(e,o)}e.sh.note("user-added",o)};async function tn(e,t){for(let n=0;n<3;n++){let s=await e.term.ask("New password: ",{secret:!0});if(s.length<8&&(e.err(`BAD PASSWORD: The password is shorter than 8 characters
`),!z(e)))continue;let o=await e.term.ask("Retype new password: ",{secret:!0});if(s!==o){e.err(`Sorry, passwords do not match.
`);continue}let r=e.sh.users[t];return r.password=s,r.locked=!1,r.last=Je(e.sh.now()),oe(e,t),e.vfs.sys?.log("passwd",`pam_unix(passwd:chauthtok): password changed for ${t}`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.out(`passwd: password updated successfully
`),e.sh.note("passwd-set",t),!0}return e.err(`passwd: Have exhausted maximum number of retries for service
passwd: password unchanged
`),!1}y.passwd=async e=>{let[t,n]=S(e,"luSden:x:",{lock:"l",unlock:"u",status:"S",delete:"d",expire:"e"}),s=n[0]??e.who.name,o=e.sh.users;if(!o[s]||s==="_groups")return e.err(`passwd: user '${s}' does not exist
`),1;if(s!==e.who.name&&!z(e))return e.err(`passwd: You may not view or modify password information for ${s}.
`),1;let r=o[s];return t.S?(e.out(`${s} ${r.locked?"L":r.password||/^\$/.test(e.vfs.tryGet("/etc/shadow")?.data.split(`
`).find(i=>i.startsWith(s+":"))?.split(":")[1]??"")?"P":"L"} ${U("%F",(r.last??20380)*864e5)} ${r.min??0} ${r.max??99999} ${r.warn??7} ${r.inactive??-1}
`),e.sh.note("passwd-status",s),0):t.l||t.u||t.d||t.e?z(e)?(t.l&&(r.locked=!0),t.u&&(r.locked=!1),t.e&&(r.last=0),t.d&&(r.password=null,r.locked=!1),oe(e,s),e.out(`passwd: password changed.
`),e.sh.note(t.l?"user-locked":"sys",s),0):(e.err(`passwd: Permission denied.
`),1):!z(e)&&(e.out(`Changing password for ${s}.
`),await e.term.ask("Current password: ",{secret:!0})!==r.password)?(e.err(`passwd: Authentication token manipulation error
passwd: password unchanged
`),10):await tn(e,s)?0:10};y.chpasswd=e=>{if(Ne(e,"/etc/passwd"))return 1;for(let t of(e.stdin??"").trim().split(`
`)){let[n,...s]=t.split(":");if(!e.sh.users[n])return e.err(`chpasswd: (line 1, user ${n}) password not changed
`),1;Object.assign(e.sh.users[n],{password:s.join(":"),locked:!1}),oe(e,n)}e.sh.note("passwd-set")};y.usermod=e=>{let[t,n]=S(e,"aG:g:s:LUl:d:me:c:u:r",{append:"a","groups:":"G","gid:":"g","shell:":"s",lock:"L",unlock:"U","login:":"l","home:":"d","move-home":"m","expiredate:":"e","comment:":"c"},{code:2});if(!n[0]||!Object.keys(t).length)throw new O(`Usage: usermod [options] LOGIN

Options:
  -a, --append       add to the groups in -G, and keep the others
  -G, --groups       extra groups. Without -a this REPLACES the list
  -L, --lock         lock the password
  -U, --unlock       unlock the password
  -s, --shell        login shell
  -e, --expiredate   the account stops working on this day`,2);if(Ne(e,"/etc/passwd"))return 1;let s=e.sh.users,o=n[0],r=s[o];if(!r||o==="_groups")return e.err(`usermod: user '${o}' does not exist
`),6;if(t.G!==void 0){let i=t.G.split(",").filter(Boolean);for(let d of i)if(s._groups[d]===void 0)return e.err(`usermod: group '${d}' does not exist
`),6;let a=r.groups;r.groups=t.a?[...new Set([...a,...i])]:[r.group,...i.filter(d=>d!==r.group)];for(let d of new Set([...a,...r.groups]))ne(e,d);e.sh.note("member",o),t.a||e.sh.note("groups-replaced",o)}t.g&&(r.group=t.g,r.gid=s._groups[t.g],r.groups=[...new Set([t.g,...r.groups])]),t.s&&(r.shell=t.s),t.L&&(r.locked=!0),t.U&&(r.locked=!1),t.c!==void 0&&(r.gecos=t.c),t.e!==void 0&&(r.expire=Xe(t.e)),t.d&&(t.m&&e.vfs.exists(r.home)&&e.vfs.move(r.home,t.d,null),r.home=t.d),t.l&&(s[t.l]=r,delete s[o],oe(e,o),o=t.l),oe(e,o),e.sh.note("user-changed",o)};y.userdel=e=>{let[t,n]=S(e,"rf",{remove:"r",force:"f"});if(!n[0])throw new O(`Usage: userdel [options] LOGIN

Options:
  -r, --remove    remove home directory and mail spool`,2);if(Ne(e,"/etc/passwd"))return 1;let s=e.sh.users,o=n[0],r=s[o];if(!r||o==="_groups")return e.err(`userdel: user '${o}' does not exist
`),6;let i=e.sh.procs.list.find(d=>d.user===o);if(i&&!t.f)return e.err(`userdel: user ${o} is currently used by process ${i.pid}
`),8;let a=r.groups;delete s[o],a.includes(o)&&!Object.keys(s).some(d=>d!=="_groups"&&s[d].group===o)&&delete s._groups[o],oe(e,o);for(let d of a)ne(e,d);if(t.r)e.vfs.exists(r.home)&&e.vfs.remove(r.home,null,{recursive:!0}),e.err(`userdel: ${o} mail spool (/var/mail/${o}) not found
`);else for(let d of e.vfs.descend("/home"))d.node.u===o&&(d.node.u=String(r.uid));e.sh.note("user-deleted",o)};y.deluser=e=>{let t=e.args.filter(n=>!n.startsWith("-"));return t[1]?y.gpasswd({...e,name:"gpasswd",args:["-d",t[0],t[1]]}):y.userdel({...e,name:"userdel",args:[...e.args.includes("--remove-home")?["-r"]:[],...t]})};y.groupadd=e=>{let[t,n]=S(e,"g:rf",{"gid:":"g",system:"r"});if(!n[0])throw new O("Usage: groupadd [options] GROUP",2);if(Ne(e,"/etc/group"))return 1;let s=e.sh.users._groups;if(s[n[0]]!==void 0)return e.err(`groupadd: group '${n[0]}' already exists
`),9;s[n[0]]=t.g?+t.g:Qt(e.sh.users,t.r),ne(e,n[0]),e.sh.note("group-added",n[0])};y.addgroup=y.groupadd;y.groupdel=e=>{if(Ne(e,"/etc/group"))return 1;let t=e.sh.users,n=e.args[0];if(t._groups[n]===void 0)return e.err(`groupdel: group '${n}' does not exist
`),6;let s=Object.keys(t).find(o=>o!=="_groups"&&t[o].group===n);if(s)return e.err(`groupdel: cannot remove the primary group of user '${s}'
`),8;for(let o of Object.keys(t))o!=="_groups"&&(t[o].groups=t[o].groups.filter(r=>r!==n));delete t._groups[n],ne(e,n),e.sh.note("group-deleted",n)};y.gpasswd=e=>{let[t,n]=S(e,"a:d:M:",{"add:":"a","delete:":"d"}),s=n[0],o=t.a??t.d,r=e.sh.users;if(!o||!s)throw new O("Usage: gpasswd [-a USER | -d USER] GROUP");if(!z(e))return e.err(`gpasswd: Permission denied.
`),1;if(r._groups[s]===void 0)return e.err(`gpasswd: group '${s}' does not exist in /etc/group
`),1;if(!r[o])return e.err(`gpasswd: user '${o}' does not exist
`),3;if(t.a)e.out(`Adding user ${o} to group ${s}
`),r[o].groups.includes(s)||r[o].groups.push(s);else{if(!r[o].groups.includes(s))return e.err(`gpasswd: user '${o}' is not a member of '${s}'
`),3;e.out(`Removing user ${o} from group ${s}
`),r[o].groups=r[o].groups.filter(i=>i!==s)}ne(e,s),e.sh.note("member",o)};y.chage=e=>{let[t,n]=S(e,"lE:M:m:W:d:I:",{list:"l","expiredate:":"E","maxdays:":"M","mindays:":"m","warndays:":"W","lastday:":"d","inactive:":"I"}),s=n[0],o=e.sh.users[s];if(!s)throw new O(`Usage: chage [options] LOGIN

Options:
  -d, --lastday       set the date of the last password change. 0 forces a new one
  -E, --expiredate    the account stops working on this day
  -l, --list          show the settings
  -M, --maxdays       a password is valid for this many days`,2);if(!z(e)&&!(t.l&&s===e.who.name))return e.err(`chage: Permission denied.
`),1;if(!o)return e.err(`chage: user '${s}' does not exist in /etc/passwd
`),1;if(t.l){let r=a=>U("%b %d, %Y",a*864e5),i=o.last??20380;return e.out(`Last password change					: ${i===0?"password must be changed":r(i)}
Password expires					: ${i===0?"password must be changed":(o.max??99999)>=99999?"never":r(i+o.max)}
Password inactive					: ${i===0?"password must be changed":"never"}
Account expires						: ${o.expire===""||o.expire==null?"never":r(o.expire)}
Minimum number of days between password change		: ${o.min??0}
Maximum number of days between password change		: ${o.max??99999}
Number of days of warning before password expires	: ${o.warn??7}
`),e.sh.note("chage-list",s),0}if(t.E!==void 0){let r=Xe(t.E);if(Number.isNaN(r))return e.err(`chage: invalid date '${t.E}'
`),2;o.expire=r}t.M!==void 0&&(o.max=+t.M),t.m!==void 0&&(o.min=+t.m),t.W!==void 0&&(o.warn=+t.W),t.d!==void 0&&(o.last=Xe(t.d)),oe(e,s),e.sh.note("user-changed",s)};y.getent=e=>{let[t,...n]=e.args,s={passwd:"/etc/passwd",group:"/etc/group",shadow:"/etc/shadow",hosts:"/etc/hosts"}[t];if(!s)return e.err(`Unknown database: ${t??""}
Try \`getent --help' or \`getent --usage' for more information.
`),1;let o=e.vfs.read(s,e.who).trim().split(`
`);if(!n.length)return e.out(o.join(`
`)+`
`),0;let r=0;for(let i of n){let a=t==="hosts"?o.find(d=>d.split(/\s+/).includes(i)):o.find(d=>{let l=d.split(":");return l[0]===i||l[2]===i});a?e.out(a+`
`):r=2}return e.sh.note("getent",t),r};function Ze(e){let t=[],n=[],s={},o=["/etc/sudoers",...[...e.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(r=>!/[.~]/.test(r)).sort().map(r=>"/etc/sudoers.d/"+r)];for(let r of o){let i=e.tryGet(r);if(!i?.data)continue;let a=wt(i.data,r);if(n.push(...a),!a.length)for(let d of i.data.replace(/\\\n/g," ").split(`
`)){let l=d.replace(/(^|\s)#(?!include).*/,"").trim();if(!l||/^(Defaults|@include|#include)/.test(l))continue;let u;if(u=/^(User|Cmnd|Runas|Host)_Alias\s+([A-Z_\d]+)\s*=\s*(.*)$/.exec(l)){s[u[2]]=u[3].split(/\s*,\s*/);continue}if(u=/^(\S+)\s+(\S+?)\s*=\s*(?:\(([^)]*)\)\s*)?(.*)$/.exec(l),!u)continue;let f=(s[u[1]]??u[1].split(",")).map(h=>h.trim()),c=!1,p=u[4].split(/\s*,\s*/).flatMap(h=>{let g;for(;g=/^(NOPASSWD|PASSWD|NOEXEC|SETENV):\s*/.exec(h);)c=g[1]==="NOPASSWD"?!0:g[1]==="PASSWD"?!1:c,h=h.slice(g[0].length);return(s[h]??[h]).map(m=>({cmd:m,np:c}))});t.push({who:f,runas:(u[3]??"root").split(":")[0].split(",").map(h=>h.trim()),cmds:p,file:r,text:l})}}return{rules:t,errors:n}}function wt(e,t){let n=[];return e.replace(/\\\n/g," ").split(`
`).forEach((o,r)=>{let i=o.replace(/(^|\s)#(?!include).*/,"").trim();if(!i||/^(Defaults\b|@includedir|@include|#includedir)/.test(i)||/^(User|Cmnd|Runas|Host)_Alias\s+[A-Z][A-Z\d_]*\s*=\s*\S/.test(i))return;let a=/^(\S+)\s+([\w.!-]+|ALL)\s*=\s*(?:\([\w\s:,%*-]*\)\s*)?((?:(?:NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)*)(\S.*)$/.exec(i);if(!a){n.push(`${t}:${r+1}:${Math.max(1,i.length)}: syntax error
${o}
${" ".repeat(Math.max(0,i.length-1))}^`);return}for(let d of a[4].split(/\s*,\s*/)){let l=d.replace(/^((NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)+/,"");/^!?(ALL|[A-Z][A-Z_\d]*|\/\S.*|sudoedit\b.*|list)$/.test(l)||n.push(`${t}:${r+1}:${o.indexOf(l)+1}: expected a fully-qualified path name
${o}
${" ".repeat(Math.max(0,o.indexOf(l)))}^${"~".repeat(Math.max(0,l.length-1))}`)}}),n}var Vt=e=>new RegExp("^"+e.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$");function kt(e,t,n,s,o){let r=null;for(let i of Ze(e).rules)if(i.who.some(a=>a==="ALL"||a===t.name||a[0]==="%"&&t.groups.includes(a.slice(1)))&&!(!i.runas.includes("ALL")&&!i.runas.includes(n)))for(let a of i.cmds){let d=a.cmd[0]==="!",l=d?a.cmd.slice(1):a.cmd,u=[s,...o].join(" "),[f,...c]=l.split(/\s+/);(l==="ALL"||(f.endsWith("/")?L(s)+"/"===f:Vt(f).test(s)&&(!c.length||(c.join(" ")==='""'?!o.length:Vt(l).test(u)))))&&(r=d?null:a)}return r}function Qe(e,t){let n=[];for(let s of Ze(e).rules)s.who.some(o=>o==="ALL"||o===t.name||o[0]==="%"&&t.groups.includes(o.slice(1)))&&n.push(`    (${(/=\s*\(([^)]+)\)/.exec(s.text)?.[1]??"root").split(":").map(o=>o.split(",").map(r=>r.trim()).join(", ")).filter(Boolean).join(" : ")}) ${s.cmds.map(o=>(o.np?"NOPASSWD: ":"")+o.cmd).join(", ")}`);return n}y.visudo=async e=>{let[t,n]=S(e,"cf:q",{check:"c","file:":"f"});if(!z(e))return e.err(`visudo: /etc/sudoers: Permission denied
`),1;let s=e.abs(t.f??n[0]??"/etc/sudoers");if(t.c){let r=t.f||n[0]?[s]:["/etc/sudoers",...[...e.vfs.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(a=>!/[.~]/.test(a)).map(a=>"/etc/sudoers.d/"+a)],i=0;for(let a of r){let d=e.vfs.tryGet(a);if(!d)return e.err(`visudo: unable to open ${a}: No such file or directory
`),1;let l=wt(d.data,a);l.length?(i=1,e.err(l.join(`
`)+`
`)):d.mode!==288&&a!=="/etc/sudoers"&&d.mode&18?(i=1,e.err(`${a}: bad permissions, should be mode 0440
`)):e.out(`${a}: parsed OK
`)}return e.sh.note("visudo-check",i),i}let o=s+".tmp";e.vfs.put(o,{data:e.vfs.tryGet(s)?.data??"",mode:288}),e.vfs.get(o).mode=416;try{for(;;){await e.term.nano(o,o,e);let r=e.vfs.tryGet(o)?.data??"",i=wt(r,s);if(!i.length)return r.trim()&&(e.vfs.put(s,{data:r,mode:288,mtime:e.sh.now()}),e.sh.note("wrote",s),e.sh.note("visudo",s)),0;e.err(i.join(`
`)+`
`);let a=(await e.term.ask("What now? ")).trim().toLowerCase();if(a==="x")return 1;if(a==="q")return e.vfs.put(s,{data:r,mode:288}),0}}finally{e.vfs.tryGet(o)&&e.vfs.remove(o,null)}};y.setfacl=e=>{let[t,n]=S(e,"m:x:bRd",{"modify:":"m","remove:":"x","remove-all":"b",recursive:"R"});for(let s of n){let o=e.abs(s),r=t.R?[...e.vfs.descend(o,e.who)].map(i=>i.node):[e.vfs.get(o,{who:e.who})];for(let i of r){if(!z(e)&&i.u!==e.who.name)return e.err(`setfacl: ${s}: Operation not permitted
`),1;if(t.b){delete i.acl;continue}i.acl??={u:{},g:{}};for(let a of(t.m??t.x??"").split(",")){let[d,l,u]=a.split(":"),f=/^u/.test(d)?"u":/^g/.test(d)?"g":null;if(!f||!l||(f==="u"?!e.sh.users[l]:e.sh.users._groups[l]===void 0))return e.err(`setfacl: Option -${t.m?"m":"x"}: Invalid argument near character 1
`),2;t.x?delete i.acl[f][l]:i.acl[f][l]=/^\d$/.test(u)?+u:[...u??""].reduce((c,p)=>c+({r:4,w:2,x:1}[p]??0),0)}!Object.keys(i.acl.u).length&&!Object.keys(i.acl.g).length&&delete i.acl}e.vfs.changed("meta",o),e.sh.note("acl",o)}};y.getfacl=e=>{let t=n=>(n&4?"r":"-")+(n&2?"w":"-")+(n&1?"x":"-");for(let n of e.args.filter(s=>s[0]!=="-")){let s=e.vfs.get(e.abs(n),{who:e.who});e.out(`# file: ${n.replace(/^\//,"")}
# owner: ${s.u}
# group: ${s.g}
user::${t(s.mode>>6)}
${Object.entries(s.acl?.u??{}).map(([o,r])=>`user:${o}:${t(r)}
`).join("")}group::${t(s.mode>>3)}
${Object.entries(s.acl?.g??{}).map(([o,r])=>`group:${o}:${t(r)}
`).join("")}${s.acl?`mask::${t([...Object.values(s.acl.u),...Object.values(s.acl.g),s.mode>>3&7].reduce((o,r)=>o|r,0))}
`:""}other::${t(s.mode)}

`),e.sh.note("getfacl",e.abs(n))}};y.hostnamectl=e=>{let t=ae(e),[n,s]=e.args;if(n==="set-hostname"||n==="hostname"&&s)return z(e)?(t.host=s,e.sh.host=s,e.vfs.put("/etc/hostname",{data:s+`
`}),e.sh.note("hostname-set",s),0):(e.err(`Could not set static hostname: Interactive authentication required.
`),1);e.out(` Static hostname: ${e.sh.host}
       Icon name: computer-vm
         Chassis: vm
      Machine ID: 7c1f0e2b9a6d4c03
         Boot ID: 9c07d2a86f3e4b0c
  Virtualization: kvm
Operating System: Ubuntu 24.04.1 LTS
          Kernel: Linux 6.8.0-49-generic
    Architecture: x86-64
`)};y.timedatectl=e=>{let t=ae(e),[n,s]=e.args;if(n==="set-timezone")return z(e)?/^(Etc\/UTC|UTC|[A-Z][a-z]+\/[A-Z][A-Za-z_]+)$/.test(s??"")?(t.tz=s,e.vfs.put("/etc/timezone",{data:s+`
`}),0):(e.err(`Failed to set time zone: Invalid or not installed time zone '${s}'
`),1):(e.err(`Failed to set time zone: Interactive authentication required.
`),1);if(n==="list-timezones")return e.out(`Africa/Lagos
America/New_York
Asia/Kolkata
Asia/Tokyo
Australia/Sydney
Etc/UTC
Europe/Berlin
Europe/London
`),0;if(n==="show"){let o=t.isActive("systemd-timesyncd.service")?"yes":"no",r=U("%a %F %T",e.sh.now())+" UTC";return e.out(`Timezone=${t.tz??"Etc/UTC"}
LocalRTC=no
CanNTP=yes
NTP=${o}
NTPSynchronized=${o}
TimeUSec=${r}
RTCTimeUSec=${r}
`),0}if(n==="timesync-status")return e.out(`       Server: 10.20.4.1 (ntp.harbourline.lab)
Poll interval: 34min 8s (min: 32s; max 34min 8s)
         Leap: normal
      Version: 4
      Stratum: 3
`),0;if(n&&!/^(-.*|status|set-\w[\w-]*|show-timesync|ntp-servers|revert)$/.test(n))return e.err(`Unknown command verb ${n}.
`),1;e.out(`               Local time: ${U("%a %F %T",e.sh.now())} UTC
           Universal time: ${U("%a %F %T",e.sh.now())} UTC
                 RTC time: ${U("%a %F %T",e.sh.now())}
                Time zone: ${t.tz??"Etc/UTC"} (UTC, +0000)
System clock synchronized: ${t.isActive("systemd-timesyncd.service")?"yes":"no"}
              NTP service: ${t.isActive("systemd-timesyncd.service")?"active":"inactive"}
          RTC in local TZ: no
`),e.sh.note("timedatectl")};y.nginx=e=>{let[t]=S(e,"tvTs:");if(t.v)return e.err(`nginx version: nginx/1.24.0 (Ubuntu)
`),0;if(!z(e))return e.err(`nginx: [warn] the "user" directive makes sense only if the master process runs with super-user privileges, ignored in /etc/nginx/nginx.conf:1
nginx: [emerg] open() "/run/nginx.pid" failed (13: Permission denied)
nginx: configuration file /etc/nginx/nginx.conf test failed
`),1;let n=xt(e.vfs);if(n.length)return e.err(n.join(`
`)+`
nginx: configuration file /etc/nginx/nginx.conf test failed
`),e.sh.note("nginx-test","bad"),1;e.err(`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
`),e.sh.note("nginx-test","ok")};function xt(e){let t=[],n=["/etc/nginx/nginx.conf",...[...e.tryGet("/etc/nginx/sites-enabled")?.c?.keys()??[]].map(s=>"/etc/nginx/sites-enabled/"+s)];for(let s of n){let o=e.tryGet(s)?.data;if(o==null){t.push(`nginx: [emerg] open() "${s}" failed (2: No such file or directory) in /etc/nginx/nginx.conf:14`);continue}let r=0,i=o.split(`
`);for(let a=0;a<i.length;a++){let d=i[a].replace(/#.*/,"").trim();if(!d)continue;if(r+=(d.match(/\{/g)??[]).length-(d.match(/\}/g)??[]).length,!/[;{}]$/.test(d)){let u=i.slice(a+1).findIndex(c=>c.trim())+a+2,f=i[u-1]?.trim().split(/[\s;{]/)[0];t.push(f==="}"?`nginx: [emerg] unexpected "}" in ${s}:${u}`:`nginx: [emerg] invalid number of arguments in "${d.split(/\s/)[0]}" directive in ${s}:${u}`);break}let l=d.split(/[\s;{]/)[0];if(l!=="}"&&!/^(user|worker_processes|pid|events|worker_connections|http|include|access_log|error_log|server|listen|server_name|root|index|location|try_files|proxy_pass|proxy_set_header|return|gzip|ssl_\w+|client_max_body_size|add_header|sendfile|keepalive_timeout|client_header_timeout|client_body_timeout|send_timeout|limit_conn|limit_conn_zone|limit_req|limit_req_zone|autoindex)$/.test(l)){t.push(`nginx: [emerg] unknown directive "${l}" in ${s}:${a+1}`);break}}!t.length&&r>0&&t.push(`nginx: [emerg] unexpected end of file, expecting "}" in ${s}:${i.length}`)}return t}var N=(e,t)=>String(e).padStart(t),_=(e,t)=>String(e).padEnd(t),nn={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},sn=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:U("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((n,s)=>n.pid-s.pid)},St=(e,t)=>e.start==="now"?U("%H:%M",t.sh.now()):e.start,Et={pid:["PID",e=>e.pid,1],ppid:["PPID",e=>e.ppid,1],user:["USER",e=>e.user],comm:["COMMAND",e=>e.name],cmd:["CMD",e=>e.cmd],args:["COMMAND",e=>e.cmd],cpu:["%CPU",e=>e.cpu.toFixed(1),1],mem:["%MEM",e=>e.mem.toFixed(1),1],rss:["RSS",e=>e.rss,1],vsz:["VSZ",e=>e.vsz,1],ni:["NI",e=>e.ni??0,1],stat:["STAT",e=>e.stat],state:["S",e=>e.stat[0]],tty:["TT",e=>e.tty],time:["TIME",e=>e.time],start:["START",(e,t)=>St(e,t)]};for(let[e,t]of Object.entries({"%cpu":"cpu",pcpu:"cpu","%mem":"mem",pmem:"mem",command:"args",ucmd:"comm",nice:"ni",s:"state",lstart:"start",etime:"time",uid:"user"}))Et[e]=Et[t];y.ps=e=>{let t=[],n=null,s=[];for(let m=0;m<e.args.length;m++){let b=e.args[m],k=/^-?([a-zA-Z]*)o(.*)$/.exec(b);k&&!b.startsWith("--")&&(b[0]==="-"||/^(ax|a|e)?o$/.test(b))?(t.push(...(k[2]||e.args[++m]||"").split(",")),/[eAx]/.test(k[1])&&s.push("-e")):b==="-C"?n=e.args[++m]:s.push(b)}if(t.length||n){let m=sn(e),b=s.some($=>/^-?[a-z]*[eAx][a-z]*$/.test($)&&!$.startsWith("--")),k=s.findIndex($=>/^-?p$/.test($)),v=/--sort[= ](-?)%?(\w+)/.exec(s.join(" "));if(n?m=m.filter($=>n.split(",").includes($.name)):k>=0?m=m.filter($=>(s[k+1]??"").split(",").includes(String($.pid))):s.includes("-u")?m=m.filter($=>$.user===s[s.indexOf("-u")+1]):b||(m=m.filter($=>$.tty==="pts/0")),v){let $={pcpu:"cpu",pmem:"mem"}[v[2]]??v[2];m=[...m].sort((w,A)=>(v[1]?-1:1)*(typeof w[$]=="number"?w[$]-A[$]:String(w[$]).localeCompare(String(A[$]))))}if(!t.length)return e.out(`    PID TTY          TIME CMD
`+m.map($=>`${N($.pid,7)} ${_($.tty,8)} 00:0${$.time} ${$.name}
`).join("")),m.length?0:1;let T=t.map($=>{let[w,A]=$.split("="),R=Et[w.toLowerCase()];if(!R)throw new O(`error: unknown user-defined format specifier "${w}"

Usage:
 ps [options]`);return[A??($.includes("=")?"":R[0]),R[1],R[2]]}),E=[T.map($=>$[0]),...m.map($=>T.map(w=>String(w[1]($,e))))],x=T.map(($,w)=>Math.max(...E.map(A=>A[w].length)));return T.every($=>$[0]==="")&&E.shift(),e.out(E.map($=>$.map((w,A)=>T[A][2]?N(w,x[A]):A===$.length-1?w:_(w,x[A])).join(" ")+`
`).join("")),m.length?0:1}let o=e.args.join(" ").replace(/-/g,""),r=sn(e),i=/\bef|\be\b.*\bf\b|\beF/.test(o),a=/aux|ax|au\b/.test(o),d=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),l=r,u=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(o),f=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(f&&!a){let m=f[1]??f[2];if(!e.sh.users[m])return e.err(`error: user name does not exist
`),1;l=r.filter(b=>b.user===m)}if(u&&(l=r.filter(m=>u[1].split(",").includes(String(m.pid)))),d){let m={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[d[2]]??"pid";l=[...l].sort((b,k)=>(d[1]?-1:1)*(b[m]-k[m]))}let c=m=>e.tty&&!/ww/.test(o)?m.slice(0,Math.max(20,(e.term?.cols??80)-m.w)):m,p=e.tty?e.term?.cols??80:999,h=m=>(m.length>p?m.slice(0,p):m)+`
`,g=m=>{let[b,k]=m.split(":");return`00:${b.padStart(2,"0")}:${k}`};/f/.test(o)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),a?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+l.map(m=>h(`${_(m.user.slice(0,8),8)} ${N(m.pid,7)} ${N(m.cpu.toFixed(1),4)} ${N(m.mem.toFixed(1),4)} ${N(m.vsz,6)} ${N(m.rss,5)} ${_(m.tty,8)} ${_(m.stat,4)} ${_(St(m,e),7)} ${N(m.time,4)} ${m.cmd}`)).join("")):i||/\bf\b|ef/.test(o)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(i?l:l.filter(m=>m.tty==="pts/0"||u)).map(m=>h(`${_(m.user.slice(0,8),8)} ${N(m.pid,7)} ${N(m.ppid,7)} ${N(Math.round(m.cpu),2)} ${_(St(m,e),5)} ${_(m.tty,8)} ${g(m.time)} ${m.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(o)||f||u?l:l.filter(m=>m.tty==="pts/0")).map(m=>h(`${N(m.pid,7)} ${_(m.tty,8)} ${g(m.time)} ${m.name}`)).join(""))};y.pstree=e=>{let[t]=S(e,"pua"),n=e.sh.procs.list,s=(r,i,a,d)=>{e.out((d?"":i+(a?"└─":"├─"))+r.name+(t.p?`(${r.pid})`:"")+`
`);let l=n.filter(u=>u.ppid===r.pid&&u!==r);l.forEach((u,f)=>s(u,d?"":i+(a?"  ":"│ "),f===l.length-1))},o=n.find(r=>r.pid===1);o&&s(o,"",!0,!0)};y.top=async e=>{let[t]=S(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(qn(e,200))};function qn(e,t,n="cpu"){let s=[...e.sh.procs.list].sort((c,p)=>p[n]-c[n]||c.pid-p.pid),o=Math.min(99,s.reduce((c,p)=>c+p.cpu,0)/4),r=3907.5,i=1100+s.reduce((c,p)=>c+p.rss/1024,0)*.4,a=e.vfs?.sys?.perf?qe.get(e):null,d=a?.m,l=c=>(c/1024).toFixed(1),u=a?.wa??.1,f=Math.min(o,100-u);return`top - ${U("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${a?a.l.map(c=>c.toFixed(2)).join(", "):`${(o/25).toFixed(2)}, 0.42, 0.31`}
Tasks: ${N(s.length,3)} total,   ${s.filter(c=>c.cpu>5).length||1} running, ${N(s.length-1,3)} sleeping,   ${s.filter(c=>c.stat[0]==="T").length} stopped,   ${s.filter(c=>c.stat[0]==="Z").length} zombie
%Cpu(s): ${N((f*.8).toFixed(1),4)} us, ${N((f*.2).toFixed(1),4)} sy,  0.0 ni, ${N(Math.max(0,100-f-u).toFixed(1),4)} id, ${N(u.toFixed(1),4)} wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${r} total,   ${d?l(d.free):(r-i-900).toFixed(1)} free,   ${d?l(d.used):i.toFixed(1)} used,    ${d?l(d.cache):"900.0"} buff/cache
MiB Swap:   2048.0 total,   ${d?l(2097148-d.sw):"2048.0"} free,      ${d?l(d.sw):"0.0"} used.   ${d?l(d.free+d.cache*.8):(r-i).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+s.slice(0,t).map(c=>`${N(c.pid,7)} ${_(c.user.slice(0,8),8)} ${N(20+c.ni,3)} ${N(c.ni,3)} ${N(c.vsz,7)} ${N(c.rss,6)} ${N(Math.round(c.rss*.6),6)} ${c.cpu>5?"R":c.stat[0]} ${N(c.cpu.toFixed(1),5)} ${N(c.mem.toFixed(1),5)} ${N(c.time+".00",9)} ${c.name}
`).join("")}var tt=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:nn[t]?nn[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));y.kill=e=>{let t=[...e.args],n=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(n=tt(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(n=tt(e,t[0].slice(1)),t=t.slice(1)),n==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let s=0;for(let o of t){let r=o;if(o[0]==="%"){let a=Ot(e,o);if(!a){e.err(`bash: kill: ${o}: no such job
`),s=1;continue}if(!a.proc){a.killed=!0,a.interrupt();continue}r=a.proc.pid,n===18&&a.cont()}if(!/^\d+$/.test(String(r))){e.err(`bash: kill: ${o}: arguments must be process or job IDs
`),s=1;continue}if(+r==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),s=1;continue}let i=e.sh.procs.kill(+r,n,e.who);i!=="ok"?(e.err(`bash: kill: (${r}) - ${i==="ESRCH"?"No such process":"Operation not permitted"}
`),s=1):e.sh.note("killed",+r,n)}return s};var an=(e,t,n)=>{try{new RegExp(t??"")}catch{throw new O(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(s=>(n.x?s.name===t:new RegExp(t).test(n.f?s.cmd:s.name))&&(!n.u||s.user===n.u))};y.pgrep=e=>{let[t,n]=S(e,"flaxu:c",{full:"f"});if(!n.length&&!t.u)throw new O("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let s=an(e,n[0]??".",t);return t.c?e.out(s.length+`
`):e.out(s.map(o=>o.pid+(t.a?" "+o.cmd:t.l?" "+o.name:"")+`
`).join("")),+!s.length};y.pkill=e=>{let t=15,n=e.args.filter(a=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(a)?(t=tt(e,a.slice(1)),!1):!0),[s,o]=S({...e,args:n},"fxu:",{full:"f"}),r=an(e,o[0]??"^$",s),i=r.length?0:1;for(let a of r)e.sh.procs.kill(a.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${a.pid} failed: Operation not permitted
`),i=1):e.sh.note("killed",a.pid,t);return i};y.killall=e=>{let t=15,n=e.args.filter(r=>/^-/.test(r)?(t=tt(e,r.slice(1)),!1):!0),s=e.sh.procs.list.filter(r=>r.name===n[0]);if(!s.length)return e.err(`${n[0]}: no process found
`),1;let o=0;for(let r of s)e.sh.procs.kill(r.pid,t,e.who)==="EPERM"?(e.err(`${n[0]}(${r.pid}): Operation not permitted
`),o=1):e.sh.note("killed",r.pid,t);return o};var Ot=(e,t)=>{let n=e.sh.jobs.filter(o=>o!==e.io.job);if(!t||t==="%%"||t==="%+")return n.at(-1);if(t==="%-")return n.at(-2);let s=String(t).replace("%","");return n.find(o=>String(o.id)===s||o.cmd.startsWith(s))};y.jobs=e=>{let[t]=S(e,"lpr"),n=e.sh.jobs;n.forEach((s,o)=>e.out(t.p?(s.proc?.pid??"")+`
`:`[${s.id}]${o===n.length-1?"+":o===n.length-2?"-":" "} ${t.l?N(s.proc?.pid??"",5)+" ":" "}${_({running:"Running",stopped:"Stopped",done:s.killed?"Terminated":"Done"}[s.state],24)}${s.cmd}${s.state==="running"?" &":""}
`)),e.sh.jobs=n.filter(s=>s.state!=="done")};y.bg=e=>{let t=Ot(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};y.fg=async e=>{let t=Ot(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let n=e.io.job,s=n&&{i:n.interrupt,s:n.stop};n&&(n.interrupt=()=>t.interrupt(),n.stop=()=>t.stop()),t.cont();let o=await Promise.race([t.done,t.stopP()]);return n&&(n.interrupt=s.i,n.stop=s.s),o.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(r=>r!==t),o.code)};y.wait=async e=>{for(let t of e.sh.jobs.filter(n=>n.state==="running"&&n!==e.io.job))for(;t.state==="running";)await e.wait(60)};y.nice=async e=>{let[t,n]=S({...e,args:e.args.map(s=>/^-\d+$/.test(s)?"-n"+s.slice(1):s)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!n.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(n,e.io)};y.renice=e=>{let t=e.args.filter(o=>o!=="-n"&&o!=="-p"),n=+t[0],s=e.sh.procs.get(t[1]);if(!s)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(s.user!==e.who.name||n<s.ni))return e.err(`renice: failed to set priority for ${s.pid} (process ID): ${s.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${s.pid} (process ID) old priority ${s.ni}, new priority ${n}
`),s.ni=n};y.nohup=async e=>{if(!e.args.length)throw new O(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:n=>e.vfs.write(t,n,e.who,{append:!0})})};y.time=async e=>{let t=performance.now(),n=e.args.length?await e.sh.invoke(e.args,e.io):0,s=(performance.now()-t)/1e3;return e.err(`
real	0m${s.toFixed(3)}s
user	0m${(s*.4).toFixed(3)}s
sys	0m${(s*.1).toFixed(3)}s
`),n};y.timeout=async e=>{let[,t]=S(e,"s:k:",{},{stopAtFirst:!0}),n=parseFloat(t[0])*1e3,s=e.sh.newJob(t.slice(1).join(" "));s.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:s})}catch(i){if(i instanceof ye)return 124;throw i}});let o=setTimeout(()=>s.interrupt(),n),r=await s.done;return clearTimeout(o),r.code};y.watch=async e=>{let[t,n]=S(e,"n:d",{},{stopAtFirst:!0}),s=+(t.n??2);for(;;){let o="";await e.sh.invoke(n,{...e.io,tty:!1,out:r=>o+=r,err:r=>o+=r}),e.term.clear(),e.out(`Every ${s.toFixed(1)}s: ${n.join(" ")}${N(e.sh.host+": "+U("%T",e.sh.now()),30)}

${o}`),await e.wait(s*1e3)}};y.free=e=>{let[t]=S(e,"hmgbs:"),n=t.h?s=>H(s*1024).replace(/([KMG])$/,"$1i"):t.m?s=>Math.round(s/1024):t.g?s=>Math.round(s/1048576):s=>s;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(s=>N(n(s),12)).join("")}
Swap:   ${[2097148,0,2097148].map(s=>N(n(s),12)).join("")}
`)};y.du=e=>{let[t,n]=S(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),s=a=>t.b?a:t.h?H(a):t.m?Math.ceil(a/1048576):Math.ceil(a/1024),o=new Set,r=0,i=0;for(let a of n.length?n:["."]){let d=e.abs(a);if(!e.vfs.exists(d)){e.err(`du: cannot access '${a}': No such file or directory
`),i=1;continue}let l=t.s?0:t.d!=null?+t.d:1/0,u=(f,c,p)=>{let h=e.vfs.get(f,{follow:!1}),g=h.t==="f"&&h.links>1&&(o.has(h)||!o.add(h))?0:h.t==="f"?t.b?e.vfs.size(h):Math.ceil(e.vfs.size(h)/4096)*4096:h.t==="l"?0:4096;if(h.t==="d")if(e.vfs.can(h,"r",e.who)&&e.vfs.can(h,"x",e.who))for(let[m]of e.vfs.list(f,e.who))g+=u(Z(m,f),c.replace(/\/$/,"")+"/"+m,p+1);else e.err(`du: cannot read directory '${c}': Permission denied
`),i=1;return p<=l&&(h.t==="d"||t.a||p===0)&&e.out(`${s(g)}	${c}
`),g};r+=u(d,a,0)}return t.c&&e.out(`${s(r)}	total
`),i};y.lscpu=e=>e.out(`Architecture:             x86_64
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
`);y.who=e=>e.out(`${_(e.sh.frames[0]?.user.name??e.who.name,8)} pts/0        ${U("%F",e.sh.now())} 09:14 (10.20.4.31)
ops      pts/1        ${U("%F",e.sh.now()-864e5)} 17:52 (10.20.4.8)
`);y.w=e=>{y.uptime(e),e.out(`USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
${_(e.who.name,8)} pts/0    10.20.4.31       09:14    0.00s  0.04s  0.00s w
ops      pts/1    10.20.4.8        Tue17   15:22m 0.21s  0.18s -bash
`)};y.last=e=>{let t=e.args.filter(n=>n[0]!=="-"&&!/^\d+$/.test(n));e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)",...e.vfs.last??[],"reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].filter(n=>!t.length||t.some(s=>n.split(/\s+/).slice(0,2).includes(s))).map(n=>n+`
`).join("")+`
wtmp begins Thu Oct  1 00:00:12 2026
`)};async function Kn(e,t,n){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let s=0;s<3;s++){if(await e.term.ask(n,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;s<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}y.sudo=async e=>{let[t,n]=S(e,"iu:lsknvEHbU:",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!n.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new O(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;let s=t.u??"root",o=e.vfs.exists("/etc/sudoers");if(o&&e.who.name!=="root")for(let p of Ze(e.vfs).errors)e.err(p+`
`);let r=n[0]&&(n[0].includes("/")?e.abs(n[0]):e.sh.find(n[0])?.path??"/usr/bin/"+n[0]),i=e.who.name==="root"?{np:!0}:o?t.i||t.s?kt(e.vfs,e.who,s,"/bin/bash",[]):n[0]&&!t.l?kt(e.vfs,e.who,s,r,n.slice(1)):Qe(e.vfs,e.who).length?{}:null:e.who.groups.includes("sudo")?{}:null,a=e.who.name==="root"||!o?!!i:Qe(e.vfs,e.who).length>0,d=p=>e.vfs.sys?.log("sudo",`${e.who.name.padStart(8)} : ${p}TTY=pts/0 ; PWD=${e.sh.cwd} ; USER=${s} ; COMMAND=${t.i||t.s?"/bin/bash":[r,...n.slice(1)].join(" ")}`,{fac:"authpriv",unit:"session-412.scope",pri:p?1:5});if(!i?.np&&!await Kn(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(a&&!i)return d("command not allowed ; "),e.err(`Sorry, user ${e.who.name} is not allowed to execute '${[r??"/bin/bash",...n.slice(1)].join(" ")}' as ${s} on ${e.sh.host}.
`),e.sh.note("sudo-denied",e.who.name),1;if(!a)return d("user NOT in sudoers ; "),e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${t.U??e.who.name} may run the following commands on ${e.sh.host}:
${(e.who.name==="root"||!o?["    (ALL : ALL) ALL"]:Qe(e.vfs,t.U&&e.sh.users[t.U]?{name:t.U,...e.sh.users[t.U]}:e.who)).join(`
`)}
`),e.sh.note("sudo-list",t.U??e.who.name),0;let l=t.u??"root";if(!e.sh.users[l]||l==="_groups")return e.err(`sudo: unknown user ${l}
sudo: error initializing audit plugin sudoers_audit
`),1;if(d(""),t.i||t.s)return ln(e,l,t.i),0;if(["cd","export","alias","source"].includes(n[0]))return e.err(`sudo: ${n[0]}: command not found
${n[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let u=e.sh.user,f={...e.sh.vars};e.sh.user={name:l,...e.sh.users[l]},Object.assign(e.sh.vars,{USER:l,LOGNAME:l,SUDO_USER:u.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",n[0]);let c=e.sh.frames.length;try{return e.sh.find(n[0])?await e.sh.invoke(n,e.io):(e.err(`sudo: ${n[0]}: command not found
`),1)}finally{e.sh.frames.length===c?(e.sh.user=u,e.sh.vars={...f,OLDPWD:e.sh.vars.OLDPWD}):e.sh.frames[c]&&Object.assign(e.sh.frames[c],{user:u,vars:f})}};function ln(e,t,n=!0){let s=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),n||(e.sh.cwd=s)}),e.sh.note("became",t)}y.su=async e=>{let n=e.args.filter(o=>o!=="-"&&o!=="-l")[0]??"root";if(!e.sh.users[n]||n==="_groups")return e.err(`su: user ${n} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let o=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[n].password||e.sh.users[n].locked||o!==e.sh.users[n].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}let s=e.sh.users[n];if(s.expire!==void 0&&s.expire!==""&&s.expire!==null&&s.expire*864e5<e.sh.now())return e.err(`Your account has expired; please contact your system administrator.
su: User account has expired
`),1;if(/nologin|false/.test(s.shell??""))return e.out(`This account is currently not available.
`),1;ln(e,n,e.args.includes("-")||e.args.includes("-l"))};var ve=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return t},nt=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),Yn=e=>!e.some(t=>t===0||t>127&&t<160),Ce=e=>Yn(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:ve(e),bin:!0};async function dn(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}var Tt=e=>dn(e,new CompressionStream("gzip")),et=async e=>{try{return await dn(e,new DecompressionStream("gzip"))}catch{return null}};function Vn(e){let t=[],n=new TextEncoder;for(let i of e){let a=new Uint8Array(512),d=(f,c,p)=>a.set(n.encode(f).slice(0,p),c),l=(f,c,p)=>d(f.toString(8).padStart(p-1,"0"),c,p),u=i.node.t==="f"?be(i.node):new Uint8Array;d(i.name,0,100),l(i.node.mode&4095,100,8),l(1e3,108,8),l(1e3,116,8),l(u.length,124,12),l(Math.floor(i.node.m/1e3),136,12),d("        ",148,8),d(i.node.t==="d"?"5":i.node.t==="l"?"2":"0",156,1),i.node.t==="l"&&d(i.node.target,157,100),d("ustar\x0000",257,8),d(i.node.u,265,32),d(i.node.g,297,32),d(a.reduce((f,c)=>f+c,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(a,u,new Uint8Array((512-u.length%512)%512))}t.push(new Uint8Array(1024));let s=t.reduce((i,a)=>i+a.length,0),o=new Uint8Array(s),r=0;for(let i of t)o.set(i,r),r+=i.length;return o}function Xn(e){let t=new TextDecoder,n=[],s=0,o=(r,i)=>t.decode(e.slice(s+r,s+r+i)).replace(/\0.*$/s,"");if(o(257,5)!=="ustar")return null;for(;s+512<=e.length&&e[s];){let r=parseInt(o(124,12),8)||0;n.push({name:o(0,100),mode:parseInt(o(100,8),8),m:parseInt(o(136,12),8)*1e3,type:o(156,1),target:o(157,100),u:o(265,32),g:o(297,32),data:e.slice(s+512,s+512+r),size:r}),s+=512+Math.ceil(r/512)*512}return n}var Nt=(e,t)=>{let n=e.abs(t);return e.vfs.read(n,e.who),e.vfs.get(n,{who:e.who})};y.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[n,s]=S({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!n.c&&!n.x&&!n.t)throw new O(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!n.f)throw new O(n.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let o=n.C?e.abs(n.C):e.sh.cwd,r=0;if(n.c){if(!s.length)throw new O(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let l=[],u=!1;for(let c of s){let p=Z(c,o),h=e.vfs.tryGet(p,{follow:!1});if(h?.t==="l"){l.push({name:c.replace(/^\/+/,""),node:h}),n.v&&e.out(c+`
`);continue}if(!e.vfs.tryGet(p,{who:e.who})){e.err(`tar: ${c}: Cannot stat: No such file or directory
`),r=2;continue}c[0]==="/"&&!u&&(e.err("tar: Removing leading `/' from member names\n"),u=!0);for(let g of e.vfs.descend(p,e.who)){let m=(c.replace(/\/+$/,"")+g.path.slice(p.length)).replace(/^\/+/,"");if(g.path===e.abs(n.f)){e.err(`tar: ${m}: file is the archive; not dumped
`);continue}if(!(n.X&&D(g.path).match(new RegExp("^"+n.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if(g.node.t==="d"&&(m+="/"),g.node.t==="f"&&!e.vfs.can(g.node,"r",e.who)){e.err(`tar: ${m}: Cannot open: Permission denied
`),r=2;continue}l.push({name:m,node:g.node}),n.v&&e.out(m+`
`)}}}r&&e.err(`tar: Exiting with failure status due to previous errors
`);let f=Vn(l);return(n.z||/\.t?gz$/.test(n.f)&&n.z)&&(f=await Tt(f)),e.vfs.write(e.abs(n.f),ve(f),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n.f)),r||e.sh.note("tar-made"),r}let i;try{i=be(Nt(e,n.f))}catch(l){if(!(l instanceof fe))throw l;return e.err(`tar: ${n.f}: Cannot open: ${l.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(n.f)),i[0]===31&&i[1]===139)i=await et(i);else if(n.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let a=i&&Xn(i);if(!a)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let d=s.length?a.filter(l=>s.some(u=>l.name===u||l.name.startsWith(u.replace(/\/?$/,"/")))):a;for(let l of s)a.some(u=>u.name.replace(/\/$/,"")===l.replace(/\/$/,""))||(e.err(`tar: ${l}: Not found in archive
`),r=2);for(let l of d){if(n.t){e.out(n.v?`${mt({t:l.type==="5"?"d":l.type==="2"?"l":"f",mode:l.mode})} ${l.u}/${l.g} ${N(l.size,9)} ${U("%F %H:%M",l.m)} ${l.name}
`:l.name+`
`);continue}n.v&&e.out(l.name+`
`);let u=Z(l.name,o);try{if(l.type==="5")e.vfs.mkdir(u,e.who,{parents:!0,mode:l.mode});else if(e.vfs.exists(L(u))||e.vfs.mkdir(L(u),e.who,{parents:!0}),l.type==="2")e.vfs.link(l.target,u,e.who);else{let f=Ce(l.data);e.vfs.write(u,f.data,e.who,{bin:f.bin,mode:l.mode,m:l.m})}}catch(f){if(!(f instanceof fe))throw f;e.err(`tar: ${l.name}: Cannot open: ${f.message}
`),r=2}}return r&&n.x&&e.err(`tar: Exiting with failure status due to previous errors
`),r};y.gzip=async e=>{let[t,n]=S(e,"dkcvflrnNqt123456789",{"no-name":"n",name:"N",quiet:"q",test:"t",force:"f",list:"l",best:"9",fast:"1",keep:"k",decompress:"d",stdout:"c",verbose:"v"}),s=t.d||t.t||e.name==="gunzip"||e.name==="zcat";if(t.l){e.out(`         compressed        uncompressed  ratio uncompressed_name
`);for(let i of n){let a=e.vfs.tryGet(e.abs(i),{who:e.who});if(!a){e.err(`gzip: ${i}: No such file or directory
`);continue}let d=be(a),l=await et(d);if(!l){e.err(`
gzip: ${i}: not in gzip format
`);continue}e.out(`${String(d.length).padStart(19)} ${String(l.length).padStart(19)} ${(100*(l.length-d.length+18)/Math.max(1,l.length)).toFixed(1).padStart(5)}% ${i.replace(/\.gz$/,"")}
`)}return 0}if(!n.length){let i=e.stdin??"";if(s){let a=await et(nt(i));if(!a&&t.f&&(t.c||e.name==="zcat")){e.out(i);return}if(!a)return e.err(`
gzip: stdin: not in gzip format
`),1;t.t||e.out(Ce(a).data)}else e.out(ve(await Tt(new TextEncoder().encode(i))));return}let o=async i=>{if(t.f||!e.vfs.tryGet(e.abs(i),{who:e.who}))return!1;let a=`gzip: ${i} already exists;`;return e.tty?/^y/i.test((await e.term.ask(`${a} do you wish to overwrite (y or n)? `)).trim())?!1:(e.err(`	not overwritten
`),!0):(e.err(`${a}	not overwritten
`),!0)},r=0;for(let i of n){let a;try{a=Nt(e,i)}catch(l){if(!(l instanceof fe))throw l;e.err(`gzip: ${i}: ${l.message}
`),r=1;continue}if(a.t==="d"){e.err(`gzip: ${i} is a directory -- ignored
`),r=2;continue}let d=be(a);if(s){let l=await et(d)??(t.f&&(t.c||e.name==="zcat")?d:null);if(!l){e.err(`
gzip: ${i}: not in gzip format
`),r=1;continue}if(t.t)continue;let u=Ce(l);if(t.c||e.name==="zcat"){e.out(u.data);continue}if(!/\.t?gz$/.test(i)){e.err(`gzip: ${i}: unknown suffix -- ignored
`),r=2;continue}let f=i.replace(/\.tgz$/,".tar").replace(/\.gz$/,"");if(await o(f)){r=2;continue}e.vfs.write(e.abs(f),u.data,e.who,{bin:u.bin,mode:a.mode,m:a.m})}else{if(/\.gz$/.test(i)){e.err(`gzip: ${i} already has .gz suffix -- unchanged
`),r=2;continue}let l=await Tt(d);if(t.c){e.out(ve(l));continue}if(await o(i+".gz")){r=2;continue}e.vfs.write(e.abs(i+".gz"),ve(l),e.who,{bin:!0,mode:a.mode,m:a.m}),t.v&&e.err(`${i}:	${N((100-l.length/Math.max(1,d.length)*100).toFixed(1),5)}% -- replaced with ${i}.gz
`)}t.k||e.vfs.remove(e.abs(i),e.who)}return r};y.gunzip=y.gzip;y.zcat=y.gzip;var Jn=Array.from({length:256},(e,t)=>{for(let n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),Zn=e=>{let t=-1;for(let n of e)t=Jn[(t^n)&255]^t>>>8;return~t>>>0};y.zip=e=>{let[t,n]=S(e,"rq9e",{recurse:"r"});if(n.length<2)return e.err(`zip error: Nothing to do!
`),12;let s=n[0];/\.[^/.]+$/.test(s)||(s+=".zip");let o=[];for(let u of n.slice(1)){let f=e.abs(u);if(!e.vfs.exists(f)){e.out(`	zip warning: name not matched: ${u}
`);continue}for(let c of e.vfs.descend(f,e.who)){if(c.depth&&!t.r)break;let p=u.replace(/\/$/,"")+c.path.slice(f.length);c.node.t==="d"?o.push([p+"/",new Uint8Array]):c.node.t==="f"&&(e.vfs.read(c.path,e.who),o.push([p,be(c.node)]))}}if(!o.length)return e.out(`
zip error: Nothing to do! (${s})
`),12;let r=e.vfs.tryGet(e.abs(s)),i=new Set;if(r?.t==="f"){let u=ve(be(r)),f=0,c=[],p=(g,m)=>{let b=0;for(let k=0;k<m;k++)b+=u.charCodeAt(f+g+k)*256**k;return b};for(;u.startsWith("PK",f);){let g=p(26,2),m=p(18,4),b=p(28,2),k=u.slice(f+30,f+30+g);i.add(k),c.push([k,nt(u.slice(f+30+g+b,f+30+g+b+m))]),f+=30+g+b+m}for(let g of c){let m=o.find(b=>b[0]===g[0]);m?(g[1]=m[1],g.said=!0):g.kept=!0}let h=o.filter(g=>!i.has(g[0]));o.length=0,o.push(...c,...h)}let a="",d="",l=(u,f)=>{let c="";for(let p=0;p<f;p++)c+=String.fromCharCode(u>>>8*p&255);return c};for(let[u,[f,c]]of o.entries()){let p=l(20,2)+l(0,2)+l(0,2)+l(18944,2)+l(23410,2)+l(Zn(c),4)+l(c.length,4)+l(c.length,4)+l(f.length,2)+l(0,2),h=a.length;a+="PK"+p+f+ve(c),d+="PK"+l(20,2)+p+l(0,2)+l(0,2)+l(0,2)+l(0,4)+l(h,4)+f,!t.q&&!o[u].kept&&e.out(`${o[u].said?"updating":"  adding"}: ${f} (stored 0%)
`)}e.vfs.write(e.abs(s),a+d+"PK"+l(0,4)+l(o.length,2)+l(o.length,2)+l(d.length,4)+l(a.length,4)+l(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(s))};y.unzip=e=>{let[t,n]=S(e,"lqopd:"),s=n[0];if(!s)throw new O("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(s))&&e.vfs.exists(e.abs(s+".zip"))&&(s+=".zip"),!e.vfs.exists(e.abs(s)))return e.err(`unzip:  cannot find or open ${s}, ${s}.zip or ${s}.ZIP.
`),9;let o=ve(be(Nt(e,s))),r=0,i=[],a=(u,f)=>{let c=0;for(let p=0;p<f;p++)c+=o.charCodeAt(r+u+p)*256**p;return c};for(;o.startsWith("PK",r);){let u=a(26,2),f=a(18,4),c=a(28,2);i.push([o.slice(r+30,r+30+u),o.slice(r+30+u+c,r+30+u+c+f)]),r+=30+u+c+f}if(!i.length)return e.err(`Archive:  ${s}
  End-of-central-directory signature not found.
`),9;let d=n.slice(1);if(d.length){let u=i.filter(([f])=>d.some(c=>f===c||/[*?]/.test(c)&&new RegExp(`^${c.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`).test(f)));if(i.splice(0,i.length,...u),!u.length)return e.err(`caution: filename not matched:  ${d[0]}
`),11}if(t.p){for(let[,u]of i)e.out(Ce(nt(u)).data);return 0}if((!t.q||t.l)&&e.out(`Archive:  ${s}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+i.map(([u,f])=>`${N(f.length,9)}  2026-11-18 09:16   ${u}
`).join("")+`---------                     -------
${N(i.reduce((u,f)=>u+f[1].length,0),9)}                     ${i.length} file${i.length>1?"s":""}
`),0;let l=t.d?e.abs(t.d):e.sh.cwd;for(let[u,f]of i){let c=Z(u,l);if(u.endsWith("/"))e.vfs.mkdir(c,e.who,{parents:!0}),t.q||e.out(`   creating: ${u}
`);else{e.vfs.exists(L(c))||e.vfs.mkdir(L(c),e.who,{parents:!0});let p=Ce(nt(f));e.vfs.write(c,p.data,e.who,{bin:p.bin}),t.q||e.out(` extracting: ${u}
`)}}};var q={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],shellcheck:["0.9.0-1",2410,"lint tool for shell scripts"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};y.apt=async e=>{let[t,n]=S(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[s,...o]=n,r=e.who.name==="root",i=d=>!e.sh.missing.has(d)&&e.sh.cmds[d]&&e.vfs.exists("/usr/bin/"+d)||e.sh.installed?.has(d);if(!s)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(s)&&!r)return e.err(s==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;let a=async d=>{e.tty&&await e.wait(d)};if(s==="update"){let d="http://archive.ubuntu.test/ubuntu noble";for(let[l,u]of["Hit:1 "+d+" InRelease","Get:2 "+d+"-updates InRelease [126 kB]","Get:3 "+d+"-security InRelease [126 kB]","Get:4 "+d+"-updates/main amd64 Packages [1,024 kB]"].entries())e.out(u+`
`),await a(l?260:120);return e.out(`Fetched 1,276 kB in 1s (1,204 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
3 packages can be upgraded. Run 'apt list --upgradable' to see them.
`),e.sh.aptFresh=!0,e.sh.note("apt","update"),0}if(s==="install"||s==="remove"||s==="purge"){e.out(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`);for(let f of o)if(!q[f])return e.err(`E: Unable to locate package ${f}
`),100;if(!o.length)return 0;let d=s!=="install",l=o.filter(f=>d?i(f):!i(f));for(let f of o)l.includes(f)||e.out(d?`Package '${f}' is not installed, so not removed
`:`${f} is already the newest version (${q[f][0]}).
`);if(!l.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let u=l.reduce((f,c)=>f+q[c][1],0);if(e.out(`The following ${d?"packages will be REMOVED":"NEW packages will be installed"}:
  ${l.join(" ")}
0 upgraded, ${d?0:l.length} newly installed, ${d?l.length:0} to remove and 3 not upgraded.
${d?"":`Need to get ${u} kB of archives.
`}After this operation, ${u*3} kB ${d?"disk space will be freed":"of additional disk space will be used"}.
`),!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let f of l){if(d){e.out(`Removing ${f} (${q[f][0]}) ...
`),e.sh.missing.add(f),e.sh.installed?.delete(f),e.vfs.exists("/usr/bin/"+f)&&e.vfs.remove("/usr/bin/"+f,null);continue}e.out(`Get:1 http://archive.ubuntu.test/ubuntu noble/universe amd64 ${f} amd64 ${q[f][0]} [${q[f][1]} kB]
`),await a(380),e.out(`Selecting previously unselected package ${f}.
(Reading database ... 118432 files and directories currently installed.)
Preparing to unpack .../${f}_${q[f][0]}_amd64.deb ...
Unpacking ${f} (${q[f][0]}) ...
`),await a(320),e.out(`Setting up ${f} (${q[f][0]}) ...
Processing triggers for man-db (2.12.0-4build2) ...
`),(e.sh.installed??=new Set).add(f),e.sh.missing.delete(f),e.vfs.put("/usr/bin/"+f,{data:Q,bin:!0,mode:493}),e.sh.note("apt","install",f)}return 0}if(s==="search"){let d=Object.entries(q).filter(([l,u])=>(l+u[2]).toLowerCase().includes((o[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+d.map(([l,u])=>`${e.tty?M.grn+l+M.r:l}/noble ${u[0]} amd64${i(l)?" [installed]":""}
  ${u[2]}

`).join("")),e.sh.note("apt","search"),0}if(s==="show"){let d=q[o[0]];return d?(e.out(`Package: ${o[0]}
Version: ${d[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${d[1]*3} kB
Download-Size: ${d[1]} kB
Description: ${d[2]}

`),0):(e.err(`N: Unable to locate package ${o[0]}
E: No packages found
`),100)}if(s==="list")return e.out(`Listing... Done
`+(t.U&&e.vfs.sys?.upg?.length===0?"":t.U?`curl/noble-updates 8.5.0-2.6 amd64 [upgradable from: 8.5.0-2.4]
openssl/noble-updates 3.0.13-1.5 amd64 [upgradable from: 3.0.13-1.4]
tzdata/noble-updates 2026c-0 all [upgradable from: 2026a-0]
`:Object.entries(q).filter(([d])=>!t.I||i(d)).map(([d,l])=>`${d}/noble ${l[0]} amd64${i(d)?" [installed]":""}
`).join(""))),0;if(s==="upgrade"&&e.vfs.sys?.admin){let d=e.vfs.sys,l=d.upg??["curl","openssl","tzdata"];if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${l.length?`The following packages will be upgraded:
  ${l.join(" ")}
`:""}${l.length} upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),!l.length)return 0;if(!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let u of l){e.out(`Unpacking ${u} ...
Setting up ${u} ...
`),await a(260);let f=e.vfs.tryGet("/var/log/dpkg.log");f&&(f.data+=`${U("%F %T",e.sh.now())} upgrade ${u}:amd64
`)}return d.upg=[],e.sh.note("apt","upgrade"),0}return s==="upgrade"?(e.out(`Reading package lists... Done
Calculating upgrade... Done
The following packages will be upgraded:
  curl openssl tzdata
3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),0):(e.err(`E: Invalid operation ${s}
`),100)};y["apt-get"]=y.apt;y.dpkg=e=>{let t=e.args.slice(1).filter(s=>s[0]!=="-"),n=s=>!t.length||t.some(o=>new RegExp("^"+o.replace(/[.+]/g,"\\$&").replace(/\*/g,".*")+"$").test(s));if(e.args[0]==="-l"&&!Object.keys(q).some(s=>n(s)&&e.vfs.exists("/usr/bin/"+s)))return e.err(`dpkg-query: no packages found matching ${t[0]}
`),1;if(e.args[0]==="-l")e.out(`Desired=Unknown/Install/Remove/Purge/Hold
||/ Name       Version          Architecture Description
+++-==========-================-============-=================================
`+Object.entries(q).filter(([s])=>n(s)&&e.vfs.exists("/usr/bin/"+s)).map(([s,o])=>`ii  ${_(s,10)} ${_(o[0],16)} amd64        ${o[2]}
`).join(""));else if(e.args[0]==="-S"){let s=D(e.args[1]??"");e.out(`${q[s]?s:"coreutils"}: /usr/bin/${s}
`)}else return e.err(`dpkg: error: need an action option
`),2};var Q="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",le=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);y.ip=e=>{let[t,n]=S(e,"brcs46",{brief:"b"}),s=e.sh.net.ip??"10.20.4.17",o=n[0]??"";if(/^a/.test(o))e.out(e.args.some(r=>/^-br/.test(r))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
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
`),255};y.ping=async e=>{let[t,n]=S(e,"c:i:W:q4");if(!n[0])throw new O("ping: usage error: Destination address required",1);let s=le(e,n[0]);if(!s)return e.err(`ping: ${n[0]}: Name or service not known
`),2;let o=e.sh.net.up?.includes(s)||s.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(s);e.out(`PING ${n[0]} (${s}) 56(84) bytes of data.
`);let r=[],i=0,a=t.c?+t.c:1/0;try{for(;i<a;){if(i++,o){let d=s.startsWith("127")?.03:.3+Math.random()*.5;r.push(d),e.out(`64 bytes from ${n[0]===s?"":n[0]+" ("}${s}${n[0]===s?"":")"}: icmp_seq=${i} ttl=64 time=${d.toFixed(3)} ms
`)}i<a&&await e.wait(+(t.i??1)*1e3)}}catch(d){if(!(d instanceof ye))throw d}return e.out(`
--- ${n[0]} ping statistics ---
${i} packets transmitted, ${r.length} received, ${Math.round((1-r.length/i)*100)}% packet loss, time ${(i-1)*1e3}ms
`+(r.length?`rtt min/avg/max/mdev = ${Math.min(...r).toFixed(3)}/${(r.reduce((d,l)=>d+l,0)/r.length).toFixed(3)}/${Math.max(...r).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",n[0]),r.length?0:1};var Qn=`Usage: host [-aCdilrTvVw] [-c class] [-N ndots] [-t type] [-W time]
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
`;y.host=e=>{let t=null,n=[],s=[...e.args],o=a=>(e.err(a+Qn),1);for(;s.length;){let a=s.shift();if(a==="--"){n.push(...s);break}if(a[0]!=="-"||a==="-"){n.push(a);continue}for(let d=1;d<a.length;d++){let l=a[d];if(l==="V")return e.err(`host 9.18.39-0ubuntu0.24.04.9-Ubuntu
`),0;if("ctNRmpW".includes(l)){let u=a.slice(d+1)||s.shift();if(u===void 0)return o(`host: option requires an argument -- ${l}
`);l==="t"&&(t=u.toUpperCase());break}if(!"aACdilrsTUvw46".includes(l))return o(`host: illegal option -- ${l}
`)}}let r=n[0];if(r===void 0)return o("");let i=le(e,r);return i?(e.out(t&&t!=="A"&&t!=="ANY"?`${r} has no ${t} record
`:`${r} has address ${i}
`),0):(e.out(`Host ${r} not found: 3(NXDOMAIN)
`),1)};y.nslookup=e=>{let t=le(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};y.dig=e=>{let t=e.args.includes("+short"),n=e.args.find(o=>!/^[+@-]/.test(o)&&!/^(A|MX|TXT|NS)$/.test(o))??"",s=le(e,n);if(t){s&&e.out(s+`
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

`)};y.ss=e=>{let t=e.args.join("").replace(/-/g,""),n=e.sh.net.listen??[],s=t.includes("p")&&e.who.name==="root",o=t.includes("u")===t.includes("t");if(t.includes("l"))e.out((o?_("Netid",6):"")+_("State",9)+"Recv-Q Send-Q Local Address:Port  Peer Address:Port "+(t.includes("p")?"Process":"")+`
`+n.filter(r=>t.includes("u")&&r.proto==="udp"||t.includes("t")&&r.proto==="tcp"||!/[tu]/.test(t)).map(r=>`${o?_(r.proto,6):""}${_(r.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${_(r.proto==="udp"?0:128,6)} ${N(`${r.addr}:${r.port}`,18)}  ${N(r.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${s?`users:(("${r.name}",pid=${r.pid},fd=3))`:""}
`).join(""));else{let i=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(a=>e.sh.procs.get(a.pid))];e.out(_("State",7)+"Recv-Q Send-Q "+N("Local Address:Port",22)+" "+N("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+i.map(a=>`ESTAB  0      0      ${N(a.local,22)} ${N(a.peer,22)}${s?` users:(("${a.name}",pid=${a.pid},fd=5))`:""}
`).join(""))}};y.traceroute=async e=>{let t=e.args.at(-1)??"",n=le(e,t);if(!n)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${n}), 30 hops max, 60 byte packets
`);let s=e.sh.net.ip??"10.20.4.17",o=s.replace(/\d+$/,"1"),r=n.replace(/\d+$/,"1")===o?[[t,n]]:[["_gateway",o],[t,n]];for(let i=0;i<r.length;i++)await e.wait(200),e.out(` ${i+1}  ${r[i][0]} (${r[i][1]})  ${(.3+i*.4).toFixed(3)} ms  ${(.31+i*.4).toFixed(3)} ms  ${(.29+i*.4).toFixed(3)} ms
`)};var At=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let n=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!n)return{e:3};let[,s,o,,r]=n,i=le(e,o);if(!i)return{e:6,h:o};let a=+(n[3]??(s==="https"?443:80)),d=i==="127.0.0.1"&&e.sh.net.fwd?.[a],l=d?d.R.net??{}:e.sh.net,u=d?d.host:o,f=d?d.port:a,c=d||i==="127.0.0.1"||i===e.sh.net.ip;if(c&&!(l.listen??[]).some(m=>m.port===f&&m.proto!=="udp"))return{e:7,h:o,port:a};let p=`${s}://${u}${f===80||f===443?"":":"+f}${r||"/"}`,h=l.http?.[p]??(c?l.http?.[p.replace(u,"localhost")]:void 0),g=Object.keys(l.http??{}).some(m=>m.startsWith(p.slice(0,p.indexOf("/",8)+1))||c&&m.startsWith(p.replace(u,"localhost").slice(0,p.replace(u,"localhost").indexOf("/",8)+1)));return!h&&!g?{e:7,h:o,port:n[3]??(s==="https"?443:80)}:{h:o,path:r||"/",proto:s,status:h?.status??(h?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:U("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":h?.type??"text/html","Content-Length":(h?h.body:on).length,Connection:"keep-alive",...h?.headers},body:h?h.body:on,bin:h?.bin}},on=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,Rt={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",418:"I'm a teapot",500:"Internal Server Error"};y.curl=async e=>{let[t,n]=S(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!n.length)throw new O("curl: try 'curl --help' or 'curl --manual' for more information",2);let s=n[0],o=At(e,s);for(let d=0;t.L&&o.headers?.Location&&d<5;d++)o=At(e,o.headers.Location);if(o.e)return(!t.s||t.S)&&e.err(o.e===6?`curl: (6) Could not resolve host: ${o.h}
`:o.e===7?`curl: (7) Failed to connect to ${o.h} port ${o.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),o.e;e.sh.note("http",s,o.status);let r=`HTTP/1.1 ${o.status} ${Rt[o.status]??""}
`+Object.entries(o.headers).map(([d,l])=>`${d}: ${l}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${le(e,o.h)}:80...
* Connected to ${o.h} (${le(e,o.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${o.path} HTTP/1.1
> Host: ${o.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+r.split(`
`).filter(Boolean).map(d=>"< "+d+`
`).join("")+`<
`),t.f&&o.status>=400)return e.err(`curl: (22) The requested URL returned error: ${o.status}
`),22;let i=t.O?D(o.path.split("?")[0]):t.o,a=t.I?r:(t.i?r:"")+o.body;if(t.O&&!i)return e.err(`curl: Remote file name has no length!
`),23;if(i)e.vfs.write(e.abs(i),a,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(i)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${N(o.body.length,5)}  100 ${N(o.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(o.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(a)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,o.status).replace(/\\n/g,`
`))};y.wget=async e=>{let[t,n]=S(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!n.length)throw new O(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let s=/^\w+:/.test(n[0])?n[0]:"http://"+n[0],o=At(e,s),r=a=>{t.q||e.err(a)};if(r(`--${U("%F %T",e.sh.now())}--  ${s}
`),o.e)return r(o.e===6?`Resolving ${o.h} (${o.h})... failed: Name or service not known.
wget: unable to resolve host address '${o.h}'
`:`Connecting to ${o.h}... failed: Connection refused.
`),4;if(e.sh.note("http",s,o.status),r(`Resolving ${o.h} (${o.h})... ${le(e,o.h)}
Connecting to ${o.h} (${o.h})|${le(e,o.h)}|:80... connected.
HTTP request sent, awaiting response... ${o.status} ${Rt[o.status]}
`),o.status>=400)return r(`${U("%F %T",e.sh.now())} ERROR ${o.status}: ${Rt[o.status]}.
`),8;let i=t.O??(D(o.path.split("?")[0])||"index.html");if(i==="/"&&(i="index.html"),!t.O){let a=i;for(let d=1;e.vfs.exists(e.abs(i));d++)i=`${a}.${d}`}t.P&&(i=t.P+"/"+i),r(`Length: ${o.body.length} (${H(o.body.length)}) [${o.headers["Content-Type"]}]
Saving to: '${i}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(i),o.body,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(i)),r(`${_(i.slice(0,20),20)}100%[===================>] ${N(H(o.body.length),7)}  --.-KB/s    in 0s

${U("%F %T",e.sh.now())} (42.1 MB/s) - '${i}' saved [${o.body.length}/${o.body.length}]

`)};y.nano=async e=>{let t=e.args.filter(s=>!/^[-+]/.test(s))[0];if(!e.term?.nano)return 1;let n=t&&e.abs(t);if(n&&e.vfs.tryGet(n,{who:e.who})?.t==="d")return e.err(`"${t}" is a directory
`),1;await e.term.nano(n,t,e)};y.vim=async e=>{let t=e.args.filter(n=>!/^[-+]/.test(n))[0];if(!e.term?.vim)return 1;await e.term.vim(t&&e.abs(t),t,e)};y.vi=y.vim;y.sl=async e=>{e.sh.note("egg","sl"),await e.term.train?.()};y.cowsay=e=>{let t=(e.args.join(" ")||e.stdin?.trim()||"Moo?").match(/.{1,38}(\s|$)|.{1,38}/g).map(s=>s.trim()),n=Math.max(...t.map(s=>s.length));e.out(` ${"_".repeat(n+2)}
${t.map((s,o)=>t.length===1?`< ${s.padEnd(n)} >`:`${o===0?"/":o===t.length-1?"\\":"|"} ${s.padEnd(n)} ${o===0?"\\":o===t.length-1?"/":"|"}`).join(`
`)}
 ${"-".repeat(n+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`),e.sh.note("egg","cowsay")};var rn=["There is no cloud. It is just someone else's computer.","To understand recursion, first understand recursion.",`It is not DNS.
There is no way it is DNS.
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],es=0;y.fortune=e=>{e.out(rn[es++%rn.length]+`
`),e.sh.note("egg","fortune")};y.cmatrix=async e=>{e.sh.note("egg","cmatrix"),await e.term.matrix?.()};y.make=e=>e.args.join(" ")==="me a sandwich"?(e.who.name==="root"?(e.out(`Okay.
`),e.sh.note("egg","sandwich")):e.out(`What? Make it yourself.
`),0):(e.err(e.args[0]?`make: *** No rule to make target '${e.args[0]}'.  Stop.
`:`make: *** No targets specified and no makefile found.  Stop.
`),2);y["xdg-open"]=e=>{let t=e.args[0];if(!t)throw new O("xdg-open: no file or URL given");let n=/^https?:/.test(t)?t:e.vfs.read(e.abs(t),e.who),s=/https?:\/\/\S+/.exec(n);if(!s)return e.err(`xdg-open: no application knows how to open this
`),4;e.sh.note("open-link",s[0])};y.ed=e=>(e.out(`?
`),e.err(`(ed: this is all it ever says. Try nano or vim.)
`),1);for(let e of["reboot","shutdown","poweroff","halt"])y[e]=t=>t.who.name!=="root"?(t.err(`${e}: Only root can do that. Try: sudo ${e}
`),1):(t.out(`The system is going down now!
...
Just kidding. Other people are working on this server.
To start this lab again, use Reset at the top.
`),0);y.emacs=e=>{e.out(`emacs is a great operating system. It just lacks a decent editor.
Try nano or vim.
`),e.sh.note("egg","emacs")};function Mt(e,t=[],n){let s=new Set([...t,".","[",":"]);for(let o of Object.keys(y))s.has(o)||n.has(o)&&!["echo","pwd","test","true","false","printf","kill"].includes(o)||e.put("/usr/bin/"+o,{data:Q+o,bin:!0,mode:o==="sudo"||o==="su"||o==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}var we=(e,t)=>String(e).padStart(t),V=(e,t)=>String(e).padEnd(t),ke=e=>e.who.name==="root",ts="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ut=e=>Array.from({length:e},()=>ts[Math.floor(Math.random()*64)]).join(""),Ct=(e,t)=>({name:t,...e.users[t]});async function Le(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),s=>s.charCodeAt(0)),n=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...n)).replace(/=+$/,"")}var de={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},ns=(e,t,n)=>{let[s]=de[e],o=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+Ut(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+Ut(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+Ut(88),r=btoa(JSON.stringify({simulated:!0,type:e,blob:o,comment:t,lock:n?btoa("salt"+n):null}));return{pub:`${s} ${o} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${r.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},st=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function Se(e,t="/etc/ssh/sshd_config"){let n={},s={},o=[],r=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|authenticationmethods|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,i=d=>{let l=e.tryGet(d)?.data;if(l==null)return;let u=l.split(`
`);for(let f=0;f<u.length;f++){let c=u[f].replace(/(^|\s)#.*/,"").trim();if(!c)continue;let[p,...h]=c.split(/[\s=]+/),g=p.toLowerCase();if(!r.test(g)){o.push(`${d}: line ${f+1}: Bad configuration option: ${p}`);continue}if(g==="match")return;if(g==="include"){let m=h[0][0]==="/"?h[0]:"/etc/ssh/"+h[0],b=L(m);for(let k of[...e.tryGet(b)?.c?.keys()??[]].sort())new RegExp("^"+D(m).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(k)&&i(b+"/"+k);continue}if(!h.length){o.push(`${d}: line ${f+1}: ${p}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(g)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(h[0])){o.push(`${d} line ${f+1}: unsupported option "${h[0]}".`);continue}n[g]===void 0&&(n[g]=h.join(" "),s[g]=d)}};return i(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...n,_errors:o,_src:s}}y.sshd=e=>{let[t]=S(e,"tTDf:");if(!ke(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let n=Se(e.vfs);if(n._errors.length)return e.err(n._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${n._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(n).filter(s=>s[0]!=="_"&&!["subsystem","printmotd"].includes(s)).sort().map(s=>`${s} ${n[s]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var It=(e,t)=>{let n=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===n.ip)return n.self??null;let s=Object.keys(n.remote??{}).find(o=>o===t||o.split(".")[0]===t||n.dns?.[o]===t);return s?n.remote[s]:null};function un(e,t){let n=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,s={};if(!n)return s;let o=!0;for(let r of n.split(`
`)){let i=r.replace(/^\s*#.*/,"").trim();if(!i)continue;let[a,...d]=i.split(/[\s=]+/);if(a.toLowerCase()==="host"){o=d.some(l=>new RegExp("^"+l.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}o&&(s[a.toLowerCase()]??=d.join(" "))}return s}async function Fe(e,t,n={}){let[s,o]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],r=un(e,o),i=o;o=r.hostname??o,s??=n.l??r.user??e.who.name;let a=+(n.p??r.port??22),d=n.J??r.proxyjump,l=I=>n.v&&e.err("debug1: "+I+`
`),u=e.vfs,f=e.who.home,c=u.tryGet(f+"/.ssh/config");if(c&&c.mode&18)return e.err(`Bad owner or permissions on ${f}/.ssh/config
`),null;if(l("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(r).length&&l(`${f}/.ssh/config: Applying options for ${i}`),d){if(!It(e,un(e,d.split("@").pop()).hostname??d.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${d}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await Fe(e,d,{...n,J:void 0,p:void 0,quiet:!0}))return null}let p=It(e,o),h=e.sh.net.dns?.[o]??(o==="localhost"?"127.0.0.1":/^\d/.test(o)?o:p?p.net?.ip??"10.20.4.60":null);if(!p)return e.err(h?`ssh: connect to host ${o} port ${a}: Connection refused
`:`ssh: Could not resolve hostname ${o}: Name or service not known
`),null;if(p.via&&!d)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${o} port ${a}: Connection timed out
`),null;let g=p.sys??p.vfs.sys,m=g?.sshd??Se(p.vfs);if(l(`Connecting to ${o} [${h}] port ${a}.`),+m.port!==a||g&&!g.isActive("ssh.service"))return e.err(`ssh: connect to host ${o} port ${a}: Connection refused
`),null;l("Connection established.");let b=(I,me=6)=>g?.log("sshd",I,{pid:g.spid=(g.spid??42100)+7,pri:me,fac:"authpriv",unit:"ssh.service"}),k=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,v=f+"/.ssh/known_hosts",T=a===22?o:`[${o}]:${a}`,E=(u.tryGet(v)?.data??"").split(`
`).find(I=>I.split(" ")[0].split(",").includes(T)),x=p.hostkey??btoa("hk"+p.host).replace(/=/g,"").slice(0,22)+"aQ7",$=p.fingerprint;if(E&&!E.includes(x))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${$}.
Please contact your system administrator.
Add correct host key in ${v} to get rid of this message.
Offending ED25519 key in ${v}:${u.get(v).data.split(`
`).indexOf(E)+1}
  remove with:
  ssh-keygen -f '${v}' -R '${T}'
Host key for ${T} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",o),null;if(!E){e.out(`The authenticity of host '${T} (${h})' can't be established.
ED25519 key fingerprint is ${$}.
This key is not known by any other names.
`);let I=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(I.trim()!=="yes"&&I.trim()!==$)return e.err(`Host key verification failed.
`),null;u.exists(L(v))||u.mkdir(L(v),e.who,{mode:448}),u.write(v,`${T} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${x}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${T}' (ED25519) to the list of known hosts.
`)}let w=p.users[s],A=m.allowusers?m.allowusers.split(/\s+/).some(I=>I.split("@")[0]===s||I.includes("*")&&new RegExp("^"+I.replace(/\*/g,".*")+"$").test(s)):m.allowgroups?m.allowgroups.split(/\s+/).some(I=>w?.groups?.includes(I)):!0,R=w&&w.expire!==""&&w.expire!=null&&w.expire*864e5<e.sh.now(),J=w&&A&&!R&&!(s==="root"&&m.permitrootlogin==="no");w&&!A&&b(`User ${s} ${k.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),R&&b(`pam_unix(sshd:account): account ${s} has expired (account expired)`,4);let B=["publickey",...m.passwordauthentication==="yes"?["password"]:[]].filter(I=>I!=="publickey"||m.pubkeyauthentication==="yes");l("Authentications that can continue: "+B.join(","));let W=I=>(b(`Accepted ${I} for ${s} ${k} ssh2`),b(`pam_unix(sshd:session): session opened for user ${s}(uid=${w.uid}) by ${s}(uid=0)`),n.quiet||e.sh.note("ssh-auth",I.split(":")[0]==="password"?"password":"publickey"),{R:p,u:s,h:i,how:I,forced:W.forced});if(B.includes("publickey")&&!n.nokeys){let I=[],me=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let F of me)I.push({k:F,label:F.comment,agent:!0});let K=n.i?[e.abs(n.i)]:r.identityfile?[Z(r.identityfile.replace(/^~/,f),f)]:["id_rsa","id_ecdsa","id_ed25519"].map(F=>`${f}/.ssh/${F}`);for(let F of K){let ge=u.tryGet(F,{who:e.who});if(!ge){n.i&&e.err(`Warning: Identity file ${n.i} not accessible: No such file or directory.
`);continue}if(ge.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${ge.mode.toString(8).padStart(4,"0")} for '${F}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${F}": bad permissions
`),e.sh.note("key-open",F);continue}let Re=st(ge.data);if(!Re){e.err(`Load key "${F}": error in libcrypto
`);continue}I.some(Be=>Be.k.blob===Re.blob)||I.push({k:Re,label:F})}for(let{k:F,label:ge,agent:Re}of I){if(l(`Offering public key: ${ge} ${de[F.type][2]} ${await Le(F.blob)}${Re?" agent":""}`),!w)continue;let Be=p.vfs.tryGet(w.home+"/.ssh/authorized_keys"),ct=Be?.data.split(`
`).find(ee=>ee.includes(F.blob)&&ee.trim()[0]!=="#");if(!ct)continue;let pt=[[w.home,p.vfs.tryGet(w.home)],[w.home+"/.ssh",p.vfs.tryGet(w.home+"/.ssh")],[w.home+"/.ssh/authorized_keys",Be]].find(([,ee])=>ee&&(ee.mode&18||ee.u!==s&&ee.u!=="root"));if(pt&&m.strictmodes!=="no"){b(`Authentication refused: bad ownership or modes for ${pt[1].t==="d"?"directory":"file"} ${pt[0]}`,4);continue}if(!J)continue;if(l(`Server accepts key: ${ge}`),F.lock&&!Re){let ee=!1;for(let qt=0;qt<3&&!ee;qt++){let In=await e.term.ask(`Enter passphrase for key '${ge}': `,{secret:!0});ee=btoa("salt"+In)===F.lock}if(!ee)continue}let Un=/(?:^|,|\s)command="([^"]*)"/.exec(ct.split(F.blob)[0]);W.forced=Un?.[1];let Ht=/from="([^"]*)"/.exec(ct.split(F.blob)[0]);if(Ht&&!Ht[1].split(",").some(ee=>new RegExp("^"+ee.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){b(`Authentication tried for ${s} with correct key but not from a permitted host`,4),W.forced=void 0;continue}return W(`publickey: ${de[F.type][2]} ${await Le(F.blob)}`.replace("publickey:","publickey"))}}if(B.includes("password")&&!n.batch)for(let I=0;I<3;I++){let me=await e.term.ask(`${s}@${o}'s password: `,{secret:!0});if(J&&!w.locked&&w.password&&me===w.password&&!(s==="root"&&m.permitrootlogin!=="yes"))return W("password");b(`Failed password for ${w?"":"invalid user "}${s} ${k} ssh2`,4),I<2&&e.err(`Permission denied, please try again.
`)}else b(`Connection closed by ${w?"authenticating":"invalid"} user ${s} ${e.sh.net.ip} [preauth]`,4);return e.err(`${s}@${o}: Permission denied (${B.join(",")||"none"}).
`),e.sh.note("ssh-denied",B.join(",")),null}var fn=(e,t)=>{let n=e.sh.users,s=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...n,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:n,net:s,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};y.ssh=async e=>{let[t,n]=S(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!n[0])throw new O("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let s=await Fe(e,n[0],t);if(!s)return 255;let o=[];if(t.L){let i=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!i)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let a=e.sh.net,d=+i[2];if(a.listen.some(l=>l.port===d)){if(e.err(`bind [127.0.0.1]:${d}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${d}
Could not request local forwarding.
`),t.N)return 255}else{let l={proto:"tcp",addr:"127.0.0.1",port:d,name:"ssh",pid:e.sh.procs.next++};a.listen.push(l),(a.fwd??={})[d]={R:s.R,host:i[3],port:+i[4]},o.push(()=>{a.listen=a.listen.filter(u=>u!==l),delete a.fwd[d]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||n.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{o.forEach(i=>i())}let r=s.forced??n.slice(1).join(" ");if(r){fn(e,s);let i=e.sh.frames.at(-1);try{return s.forced&&e.sh.note("ssh-forced",s.forced),await e.sh.exec(He(r),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),o.forEach(a=>a()),e.sh.note("ssh-ran",s.h)}}fn(e,s),e.sh.frames.at(-1).undo=o,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${s.R.vfs.tryGet("/etc/motd")?.data,""}${s.R.last===null?"":`Last login: ${s.R.last??"Tue Nov 17 18:02:11 2026 from 10.20.4.8"}
`}`),e.sh.note("ssh",s.h)};y.scp=async e=>{let[t,n]=S(e,"rP:i:qpJ:");if(n.length<2)throw new O("usage: scp [-r] [-i identity_file] [-P port] source ... target");let s=/^([^/:]+):(.*)$/,o=n.at(-1),r=s.exec(o),i=n.slice(0,-1),a=s.exec(i[0]);if(!a==!r)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let d=await Fe(e,(a??r)[1],{i:t.i,p:t.P,J:t.J});if(!d)return 255;let l=Ct(d.R,d.u),u=c=>Z((c||".").replace(/^~\/?/,""),l.home),f=0;for(let c of i){let p=a?{v:d.R.vfs,w:l,p:u(s.exec(c)?.[2]??c)}:{v:e.vfs,w:e.who,p:e.abs(c)},h=a?{v:e.vfs,w:e.who,p:e.abs(o)}:{v:d.R.vfs,w:l,p:u(r[2])};try{let g=p.v.get(p.p,{who:p.w});if(g.t==="d"){if(!t.r){e.err(`scp: local "${c}" is not a regular file
`),f=1;continue}let b=h.p;h.v.exists(b)&&(b=Z(D(p.p),b));for(let k of p.v.descend(p.p,p.w)){let v=b+k.path.slice(p.p.length);k.node.t==="d"?h.v.mkdir(v,h.w,{parents:!0}):k.node.t==="f"&&(h.v.write(v,p.v.read(k.path,p.w),h.w,{bin:k.node.bin}),e.out(`${V(D(v),45)} 100% ${we(p.v.size(k.node),6)}     1.1MB/s   00:00    
`))}a?e.sh.note("wrote",b):e.sh.note("scp-up",b);continue}p.v.read(p.p,p.w);let m=h.p;h.v.tryGet(m)?.t==="d"&&(m=Z(D(p.p),m)),h.v.write(m,g.data,h.w,{bin:g.bin}),a?e.sh.note("wrote",m):e.sh.note("scp-up",m),e.out(`${V(D(p.p),45)} 100% ${we(p.v.size(g),6)}     1.1MB/s   00:00    
`)}catch(g){if(!(g instanceof fe))throw g;e.err(`scp: ${s.exec(c)?.[2]??c}: ${g.message}
`),f=1}}return f};y["ssh-keygen"]=async e=>{let[t,n]=S(e,"t:b:C:f:N:lyR:pqE:F:A"),s=e.who.home+"/.ssh";if(t.A){let p=["rsa","ecdsa","ed25519"].filter(h=>!e.vfs.exists(`/etc/ssh/ssh_host_${h}_key`));if(!p.length)return 0;if(e.who.name!=="root")return e.out(`ssh-keygen: generating new host keys: ${p.map(h=>h.toUpperCase()).join(" ")} 
`),e.err(`Could not save your private key in /etc/ssh/ssh_host_${p[0]}_key.XXXXXXXXXX: Permission denied
`),1;for(let h of p)await y["ssh-keygen"]({...e,args:["-q","-t",h,"-N","","-C",`root@${e.sh.host}`,"-f",`/etc/ssh/ssh_host_${h}_key`],out(){}});return e.out(`ssh-keygen: generating new host keys: ${p.map(h=>h.toUpperCase()).join(" ")} 
`),0}if(t.R){let p=t.f?e.abs(t.f):s+"/known_hosts",h=e.vfs.tryGet(p),g=h?.data.split(`
`)??[];return g.some(m=>m.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(p+".old",h.data,e.who),e.vfs.write(p,g.filter(m=>!m.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${g.findIndex(m=>m.startsWith(t.R))+1}
${p} updated.
Original contents retained as ${p}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${p}
`),1)}if(t.F){let p=(e.vfs.tryGet(s+"/known_hosts")?.data??"").split(`
`).filter(h=>h.split(" ")[0].split(",").includes(t.F));return e.out(p.map(h=>`# Host ${t.F} found
${h}
`).join("")),+!p.length}if(t.l){let p=e.abs(t.f??s+"/id_ed25519.pub");if(!e.vfs.exists(p))return e.err(`ssh-keygen: ${t.f??p}: No such file or directory
`),255;e.vfs.exists(p+".pub")&&(p+=".pub");for(let h of e.vfs.read(p,e.who).split(`
`).filter(g=>g.trim()&&g[0]!=="#")){let g=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(h);if(!g)continue;let m=Object.values(de).find(b=>b[0]===g[1]);e.out(`${m?.[3]??256} ${await Le(g[2])} ${g[3]||"no comment"} (${m?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",p),0}if(t.y){let p=st(e.vfs.read(e.abs(t.f??s+"/id_ed25519"),e.who));return p?(e.out(`${de[p.type][0]} ${p.blob} ${p.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let o=async()=>{for(;;){let p=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(p&&p.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(p===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return p;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let p=e.abs(t.f??s+"/id_ed25519"),h=st(e.vfs.read(p,e.who));if(!h)return e.err(`Failed to load key: invalid format
`),255;if(h.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==h.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let g=t.N??await o();h.lock=g?btoa("salt"+g):null;let m=btoa(JSON.stringify(h));return e.vfs.write(p,`-----BEGIN OPENSSH PRIVATE KEY-----
${m.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",g?"set":"none"),0}let r=t.t??"ed25519";if(!de[r])return e.err(`unknown key type ${r}
`),255;let i=de[r],a=r==="rsa"?+(t.b??3072):i[3];if(r==="rsa"&&a<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${r} key pair.
`);let d=t.f;if(d||(d=(await e.term.ask(`Enter file in which to save the key (${s}/${i[1]}): `)).trim()||`${s}/${i[1]}`),d=e.abs(d.replace(/^~/,e.who.home)),e.vfs.exists(d)&&(e.out(`${d} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(L(d))){if(L(d)!==s)return e.err(`Saving key "${d}" failed: No such file or directory
`),1;e.vfs.mkdir(s,e.who,{mode:448}),e.out(`Created directory '${s}'.
`)}let l=t.N??await o(),u=ns(r,t.C??`${e.who.name}@${e.sh.host}`,l);e.vfs.write(d,u.priv,e.who,{mode:384}),e.vfs.write(d+".pub",u.pub,e.who,{mode:420});let f=await Le(u.pub.split(" ")[1]),c=()=>{let p=Array.from({length:9},()=>Array(17).fill(" ")),h=8,g=4;for(let m of f.slice(7)){let b=m.charCodeAt(0);for(let k of[b&3,b>>2&3]){h=Math.max(0,Math.min(16,h+(k&1?1:-1))),g=Math.max(0,Math.min(8,g+(k&2?1:-1)));let v=" .o+=*BOX@%&#/^".indexOf(p[g][h]);p[g][h]=" .o+=*BOX@%&#/^"[Math.min(14,v+1)]}}return p[4][8]="S",p[g][h]="E",`+--[${`${i[2]} ${a}`}]--+
`.replace(/^\+--(.*)--\+$/m,(m,b)=>"+"+b.padStart(9+Math.ceil(b.length/2),"-").padEnd(17,"-")+"+")+p.map(m=>`|${m.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${d}
Your public key has been saved in ${d}.pub
The key fingerprint is:
${f} ${u.pub.trim().split(" ")[2]}
The key's randomart image is:
${c()}`),e.sh.note("keygen",r),l&&e.sh.note("key-passphrase","set")};y["ssh-copy-id"]=async e=>{let[t,n]=S(e,"i:p:f"),s=n[0];if(!s)throw new O("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let o=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(f=>`${e.who.home}/.ssh/${f}.pub`).find(f=>e.vfs.exists(f));if(o&&!o.endsWith(".pub")&&(o+=".pub"),!o||!e.vfs.exists(o))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let r=e.vfs.read(o,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${o}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let i=await Fe(e,s,{p:t.p});if(!i)return 1;let a=Ct(i.R,i.u),d=i.R.vfs,l=a.home+"/.ssh/authorized_keys";if(d.tryGet(l)?.data.includes(r.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;d.exists(a.home+"/.ssh")||d.put(a.home+"/.ssh",{type:"d",owner:i.u,group:a.group,mode:448,mtime:e.sh.now()});let u=d.tryGet(l);u?u.data+=(u.data.endsWith(`
`)||!u.data?"":`
`)+r:d.put(l,{data:r,owner:i.u,group:a.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${s}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",i.h)};y["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};y["ssh-add"]=async e=>{let[t,n]=S(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let s=e.sh.agent??=[];if(t.D)return s.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!s.length)return e.out(`The agent has no identities.
`),1;for(let r of s)e.out(t.L?`${de[r.type][0]} ${r.blob} ${r.comment}
`:`${de[r.type][3]} ${await Le(r.blob)} ${r.comment} (${de[r.type][2]})
`);return 0}let o=n.length?n.map(r=>e.abs(r)):["id_rsa","id_ed25519"].map(r=>`${e.who.home}/.ssh/${r}`).filter(r=>e.vfs.exists(r));for(let r of o){let i=e.vfs.get(r,{who:e.who});if(i.mode&63)return e.err(`Permissions ${i.mode.toString(8).padStart(4,"0")} for '${r}' are too open.
`),1;let a=st(e.vfs.read(r,e.who));if(!a)return e.err(`Error loading key "${r}": invalid format
`),1;if(a.lock){let d=await e.term.ask(`Enter passphrase for ${r}: `,{secret:!0});for(;btoa("salt"+d)!==a.lock;){if(!d)return 1;d=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}s.some(d=>d.blob===a.blob)||s.push(a),e.err(`Identity added: ${r} (${a.comment})
`),e.sh.note("agent-key",a.comment)}};y["ssh-keyscan"]=e=>{let[,t]=S(e,"t:p:H");for(let n of t){let s=It(e,n);s&&(e.err(`# ${n}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${s.hostkey??btoa("hk"+s.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};y.rsync=async e=>{let[t,n]=S(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(n.length<2)throw new O(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let s=/^([^/:]+):(.*)$/,o=n.at(-1),r=s.exec(o),i=s.exec(n[0]);if(i&&r)return e.err(`The source and destination cannot both be remote.
`),1;let a=null;if(i||r){let E=(t.e??"").split(/\s+/),x=$=>{let w=E.indexOf($);return w>0?E[w+1]:void 0};if(a=await Fe(e,(i??r)[1],{i:x("-i"),p:x("-p")}),!a)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let d={v:e.vfs,w:e.who,p:E=>e.abs(E)},l=a&&{v:a.R.vfs,w:Ct(a.R,a.u),p:E=>Z((E||".").replace(/^~\/?/,""),a.R.users[a.u].home)},u=i?l:d,f=r?l:d,c=[].concat(t.E??[]).map(E=>new RegExp("(^|/)"+E.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),p=[],h=[],g=0,m=0,b=0,k=0,v=f.p(r?r[2]:o),T=new Set;if(!t.r&&!t.a)for(let E of n.slice(0,-1)){let x=u.p(i?s.exec(E)[2]:E);if(u.v.tryGet(x)?.t==="d")return e.out(`skipping directory ${E}
`),0}try{if(!f.v.exists(v)&&!t.n){if(!f.v.exists(L(v)))return e.err(`rsync: [Receiver] mkdir "${v}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;f.v.mkdir(v,f.w),p.push(`created directory ${v}`)}for(let E of n.slice(0,-1)){let x=i?s.exec(E)[2]:E,$=u.p(x),w=u.v.get($,{who:u.w}),A=w.t==="d"&&!/\/$/.test(x)?v+"/"+D($):w.t==="d"?v:v+"/"+D($);for(let R of[...u.v.descend($,u.w)]){let J=R.path.slice($.length).replace(/^\//,""),B=(A===v?"":D($)+(J?"/":""))+J;if(c.some(K=>K.test(B)))continue;let W=A+(J?"/"+J:"");T.add(W);let I=f.v.tryGet(W,{follow:!1});if(R.node.t==="d"){if(!I&&(p.push((B||".")+"/"),!t.n&&(f.v.mkdir(W,f.w,{parents:!0,mode:R.node.mode}),t.a&&f.w.name==="root"))){let K=f.v.get(W);K.u=R.node.u,K.g=R.node.g}continue}if(b+=u.v.size(R.node),R.node.t==="l"){I||(p.push(`${B} -> ${R.node.target}`),t.n||f.v.link(R.node.target,W,f.w));continue}if(I&&I.data===R.node.data&&(!t.a||Math.abs(I.m-R.node.m)<1e3))continue;if(t.K&&!I){let K=f.v.tryGet(Z([].concat(t.K)[0],v)+W.slice(v.length));if(K&&K.t==="f"&&K.data===R.node.data&&Math.abs(K.m-R.node.m)<1e3){t.n||f.v.link(Z([].concat(t.K)[0],v)+W.slice(v.length),W,f.w,{hard:!0}),g++;continue}}let me;try{me=u.v.read(R.path,u.w)}catch{e.err(`rsync: [sender] send_files failed to open "${R.path}": Permission denied (13)
`),k=23;continue}if(p.push(B),m+=u.v.size(R.node),!t.n){let K=f.v.write(W,me,f.w,{bin:R.node.bin,m:t.a?R.node.m:void 0});t.a&&(K.mode=R.node.mode,f.w.name==="root"&&(K.u=R.node.u,K.g=R.node.g))}}}if(t.X){let E=x=>{for(let[$,w]of[...f.v.tryGet(x)?.c??[]]){let A=x+"/"+$;if(T.has(A)){w.t==="d"&&E(A);continue}c.some(R=>R.test(A.slice(v.length+1)))||(h.push(`deleting ${A.slice(v.length+1)}${w.t==="d"?"/":""}`),t.n||f.v.remove(A,f.w,{recursive:!0}))}};for(let x of n.slice(0,-1)){let $=i?s.exec(x)[2]:x;E(/\/$/.test($)?v:v+"/"+D(u.p($)))}}}catch(E){if(!(E instanceof fe))throw E;return e.err(`rsync: ${E.path?`[Receiver] "${E.path}" `:""}failed: ${E.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...h,...p].map(E=>E+`
`).join("")}
sent ${(m+412).toLocaleString("en")} bytes  received ${38+p.length*19} bytes  ${((m+900)/1.5).toFixed(2)} bytes/sec
total size is ${b.toLocaleString("en")}  speedup is ${(b/(m+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),g&&e.sh.note("rsync-linked",g),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${o}`),k};var ss=1048576,ue=e=>e.vfs.sys,pn=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),xe=(e,t)=>{let n=t.replace(/^\/dev\//,""),s=(e.lvm?.lv??[]).find(o=>`${o.vg}/${o.name}`===n||`mapper/${o.vg}-${o.name}`===n||/^UUID=/.test(t)&&o.uuid&&o.uuid===t.slice(5).replace(/"/g,""));return s?(s.id=`${s.vg}/${s.name}`,s):pn(e).find(o=>o.name===n||/^UUID=/.test(t)&&o.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&o.label===t.slice(6))??e.disks.find(o=>o.name===n)},hn=e=>e.id??e.name,ot=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,je=(e,t)=>e.mounts.filter(n=>n.dev===hn(t)).map(n=>n.at),rt=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((o,r)=>{n[r]=Math.max(n[r]??0,String(o).length)})),e.map(s=>s.map((o,r)=>t.includes(r)?we(o,n[r]):r===s.length-1?o:V(o,n[r])).join(" ")+`
`).join("")},Pt=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>cn(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>cn(e,t))],cn=(e,t)=>{let n=xe(e,t.dev),s=n.fskb??n.kb;return["/dev/"+ot(n),n.fs,s,Math.min(s,(n.used??0)+e.usage(t.at)),t.at]};y.df=e=>{let[t,n]=S(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),s=ue(e),o=Pt(s).filter(i=>i[1]!==t.x);if(n.length&&(o=n.flatMap(i=>{let a=e.abs(i);return e.vfs.exists(a)?[Pt(s).filter(d=>a===d[4]||a.startsWith(d[4]==="/"?"/":d[4]+"/")).sort((d,l)=>l[4].length-d[4].length)[0]]:(e.err(`df: ${i}: No such file or directory
`),[])})),!o.length)return 1;let r=i=>t.h?H(i*1024):i;if(t.i)return e.out(rt([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...o.map(([i,,a,d,l])=>{let u=Math.round(a/16),f=s.inodes?.[l]??Math.round(d/a*u*.12);return[i,u,f,u-f,Math.ceil(f/u*100)+"%",l]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(rt([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...o.map(([i,a,d,l,u])=>[i,...t.T?[a]:[],r(d),r(l),r(d-l),Math.ceil(l/d*100)+"%",u])],t.T?[2,3,4,5]:[1,2,3,4]))};y.lsblk=e=>{let[t]=S(e,"fpao:",{fs:"f"}),n=ue(e),s=[];for(let i of n.disks){s.push([i,"disk",""]);let a=(d,l)=>{let u=n.lvm?.pv.find(c=>c.dev===d.name)?.vg,f=(n.lvm?.lv??[]).filter(c=>c.vg===u&&u);f.forEach((c,p)=>s.push([{...c,id:`${c.vg}/${c.name}`,name:`${c.vg}-${c.name}`},"lvm",l+(p===f.length-1?"└─":"├─")]))};i.parts.length||a(i,""),i.parts.forEach((d,l)=>{s.push([d,"part",l===i.parts.length-1?"└─":"├─"]),a(d,l===i.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${V("NAME",7)} FSTYPE FSVER LABEL     ${V("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+s.map(([a,,d])=>{let l=je(n,a)[0],u=l&&Pt(n).find(f=>f[4]===l);return`${V(d+a.name,7)} ${V(a.fs??"",6)} ${V(a.fs==="ext4"?"1.0":"",5)} ${V(a.label??"",9)} ${V(a.uuid??"",38)} ${we(u?H((u[2]-u[3])*1024):"",7)} ${we(u?Math.ceil(u[3]/u[2]*100)+"%":"",6)} ${l??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let o=252,r=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+s.map(([i,a,d])=>{a==="disk"&&(r=0);let l=Math.max(7,...s.map(([u,,f])=>(f+u.name).length));return a==="lvm"?`${V(d+i.name,l)} 253:${V((n.lvm?.lv??[]).findIndex(u=>u.name===i.name.split("-").pop()),4)} 0 ${we(i.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${je(n,i)[0]??""}
`:`${V(d+i.name,l)} ${o}:${V(a==="disk"?n.disks.indexOf(i)*16:n.disks.findIndex(u=>u.parts.includes(i))*16+ +/\d+$/.exec(i.name)[0]+0*r++,4)} 0 ${we(i.size,5)}  0 ${a} ${je(n,i)[0]??""}
`}).join(""))};y.blkid=e=>{let t=ue(e),n=e.args.find(s=>s[0]!=="-");if(!ke(e)&&!n)return 2;for(let s of[...pn(t),...t.lvm?.lv??[]].filter(o=>o.fs&&(!n||"/dev/"+o.name===n||`/dev/${o.vg}/${o.name}`===n||"/dev/"+ot(o)===n)))e.out(`/dev/${ot(s)}: ${s.label?`LABEL="${s.label}" `:""}UUID="${s.uuid}" BLOCK_SIZE="4096" TYPE="${s.fs}"
`);e.sh.note("blkid")};var os=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),jt=e=>t=>{let[n,s]=S(t,"L:Fqm:t:",{label:"L"}),o=ue(t);if(!s[0])throw new O(`Usage: ${t.name} [-L volume-label] device`);if(!ke(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]}: Permission denied while trying to determine filesystem size
`),1;let r=xe(o,s[0]);if(!r)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${s[0]} does not exist and no size was specified.
`),1;if(je(o,r).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]} is mounted; will not make a filesystem here!
`),1;if(r.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${s[0]}
This device has partitions: ${r.parts.map(i=>i.name).join(", ")}. Use one of them.
`),1;Object.assign(r,{fs:n.t??e,uuid:os(),label:n.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(r.kb/4)} 4k blocks and ${Math.round(r.kb/16)} inodes
Filesystem UUID: ${r.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),r.vg&&(r.fskb=r.kb),t.sh.note("mkfs",r.name)};y["mkfs.ext4"]=jt("ext4");y.mkfs=e=>jt("ext4")(e);y["mkfs.xfs"]=jt("xfs");y.fdisk=async e=>{let[t,n]=S(e,"l"),s=ue(e);if(!ke(e))return e.err(`fdisk: cannot open ${n[0]??"/dev/vda"}: Permission denied
`),1;let o=f=>`Disk /dev/${f.name}: ${f.size.replace(/([GM])$/," $1iB")}, ${f.kb*1024} bytes, ${f.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${f.parts.length?"gpt":"none"}
${f.parts.length?`
Device      Size Type
${f.parts.map(c=>`/dev/${V(c.name,6)} ${we(c.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(s.disks.filter(f=>!n[0]||"/dev/"+f.name===n[0]).map(o).join(`
`)),e.sh.note("fdisk-l"),0;let r=s.disks.find(f=>"/dev/"+f.name===n[0]);if(!r)return e.err(`fdisk: cannot open ${n[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let i=r.parts.map(f=>({...f})),a=!1,d=e.stdin?e.stdin.split(`
`):null,l=async f=>d?(e.out(f+`
`),d.length?d.shift():"q"):e.term.ask(f),u=()=>r.kb-i.reduce((f,c)=>f+c.kb,0);for(;;){let f=(await l(`
Command (m for help): `)).trim();if(f==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(f==="p")e.out(o({...r,parts:i}));else{if(f==="q")return 0;if(f==="g")i=[],a=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(f==="n"){if(u()<1024){e.out(`No free sectors available.
`);continue}let c=i.length+1,p=(await l(`Partition number (${c}-128, default ${c}): `)).trim()||c;await l("First sector (2048-, default 2048): ");let h=(await l("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),g=/^\+(\d+)([MG])$/.exec(h),m=g?g[1]*{M:1024,G:ss}[g[2]]:u();if(m>u()){e.out(`Value out of range.
`);continue}i.push({name:r.name+p,size:H(m*1024),kb:m,parts:void 0}),a=!0,e.out(`
Created a new partition ${p} of type 'Linux filesystem' and of size ${H(m*1024).replace(/([GM])$/," $1iB")}.
`)}else if(f==="d"){let c=i.pop();a=!0,e.out(c?`Partition ${/\d+$/.exec(c.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(f==="w"){if(r.parts.some(c=>je(s,c).length)&&a)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;r.parts=i,delete r.fs;for(let c of i)e.vfs.put("/dev/"+c.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",r.name),0}else e.out(`${f}: unknown command
`)}}};function _e(e,t,n,s){let o=xe(t,n);if(!o)return`mount: ${s}: special device ${n} does not exist.`;let r=e.tryGet(s);return!r||r.t!=="d"?`mount: ${s}: mount point does not exist.`:o.fs?t.mounts.some(i=>i.at===s)?`mount: ${s}: /dev/${o.name} already mounted on ${s}.`:(t.mounts.push({dev:hn(o),at:s,hide:{c:r.c,mode:r.mode,u:r.u,g:r.g}}),r.c=o.tree??=new Map,Object.assign(r,o.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",s),null):`mount: ${s}: wrong fs type, bad option, bad superblock on /dev/${o.name}, missing codepage or helper program, or other error.`}var Dt=e=>e.get("/etc/fstab").data.split(`
`).map((t,n)=>[t.replace(/#.*/,"").trim(),n+1]).filter(([t])=>t).map(([t,n])=>{let[s,o,r,i,a,d]=t.split(/\s+/);return{dev:s,at:o,fs:r,opt:i,d:a,p:d,i:n}});y.mount=e=>{let[t,n]=S(e,"at:o:vl",{all:"a"}),s=ue(e);if(!n.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+s.mounts.map(a=>`/dev/${ot(xe(s,a.dev))} on ${a.at} type ${xe(s,a.dev).fs} (${a.ro?"ro":"rw"},relatime)
`).join("")),0;if(!ke(e))return e.err(`mount: ${n[1]??n[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let a=s.mounts.find(d=>d.at===e.abs(n.at(-1)??""));return a?(a.ro=/\bro\b/.test(t.o),e.sh.note("remount",(a.ro?"ro ":"rw ")+a.at),0):(e.err(`mount: ${n.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let a=0;for(let d of Dt(e.vfs)){if(/noauto/.test(d.opt)||d.fs==="swap"||d.at==="none"||s.mounts.some(u=>u.at===d.at))continue;let l=d.fs?_e(e.vfs,s,d.dev,d.at):`mount: /etc/fstab: parse error at line ${d.i} -- ignored`;l&&(e.err((/special device/.test(l)?`mount: ${d.at}: can't find ${d.dev}.`:l)+`
`),a=32)}return e.sh.note("mount-a",a),a}let[o,r]=n;if(!r){let a=Dt(e.vfs).find(d=>d.at===e.abs(o)||d.dev===o);if(!a)return e.err(`mount: ${o}: can't find in /etc/fstab.
`),1;o=a.dev,r=a.at}let i=_e(e.vfs,s,o,e.abs(r));if(i)return e.err(i+`
`),32;e.sh.note("mounted",e.abs(r))};y.umount=e=>{let t=ue(e),[n,s]=S(e,"lf");if(!s[0])throw new O("Usage: umount [-l] source | directory");if(!ke(e))return e.err(`umount: ${s[0]}: must be superuser to unmount.
`),32;let o=s[0],r=t.mounts.find(l=>l.at===e.abs(o)||"/dev/"+l.dev===o);if(!r)return e.err(`umount: ${o}: not mounted.
`),32;let i=t.open.some(l=>(l.path===r.at||l.path.startsWith(r.at+"/"))&&!l.dead&&(l.pid?e.sh.procs.get(l.pid):t.isActive((l.unit??"")+".service")));if(r.at==="/"||!n.l&&i||!n.l&&[e.sh.cwd,...e.sh.frames.map(l=>l.cwd)].some(l=>l===r.at||l.startsWith(r.at+"/")))return e.err(`umount: ${r.at}: target is busy.
`),32;let a=e.vfs.get(r.at),d=xe(t,r.dev);d.tree=a.c,d.meta={mode:a.mode,u:a.u,g:a.g},Object.assign(a,r.hide??{c:new Map}),t.mounts=t.mounts.filter(l=>l!==r),e.sh.note("unmounted",r.at)};y.findmnt=e=>{let t=ue(e);if(e.args.includes("--verify")){let o=0;for(let r of Dt(e.vfs)){let i=[];r.fs?(!xe(t,r.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(r.dev)&&i.push(`[E] unreachable on boot required source: ${r.dev}`),r.at!=="none"&&!e.vfs.exists(r.at)&&i.push("[E] unreachable on boot required target: No such file or directory")):i.push("[E] parse error: not enough fields"),i.length&&(o+=i.length,e.out(`${r.at??r.dev}
   ${i.join(`
   `)}
`))}return e.out(o?`
0 parse errors, ${o} error${o>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",o),+!!o}let n=e.args.find(o=>o[0]!=="-"),s=t.mounts.filter(o=>!n||o.at===e.abs(n)||"/dev/"+o.dev===n);if(!s.length)return 1;e.out(rt([["TARGET","SOURCE","FSTYPE","OPTIONS"],...s.map(o=>[o.at,"/dev/"+o.dev,xe(t,o.dev).fs,"rw,relatime"])]))};y.truncate=e=>{let[t,n]=S(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new O(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let s=/^(\d+)([KMG]?)$/.exec(t.s);if(!s)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let o=s[1]*{"":1,K:1024,M:1048576,G:1073741824}[s[2]];for(let r of n){let i=e.abs(r);e.vfs.tryGet(i,{who:e.who})||e.vfs.write(i,"",e.who);let a=e.vfs.get(i,{who:e.who});if(!e.vfs.can(a,"w",e.who))throw new fe("EACCES",i);o<4e6?(a.data=a.data.slice(0,o).padEnd(o,"\0"),delete a.fake):a.fake=o,a.m=e.sh.now(),e.vfs.changed("write",i),e.sh.note("truncated",i)}};y.lsof=e=>{let t=ue(e),n=e.args.join(" "),s=[],o=(r,i,a,d,l,u,f,c)=>s.push([r.slice(0,9),i,a,d,l,u,f,c]);if(/-i/.test(n)){let r=+/:(\d+)/.exec(n)?.[1];for(let i of e.sh.net.listen)(!r||i.port===r)&&o(i.name,i.pid??1,e.sh.procs.get(i.pid)?.user??"root","6u","IPv4","0t0",i.proto.toUpperCase(),`${i.addr==="0.0.0.0"?"*":i.addr}:${i.port} (LISTEN)`);ke(e)||s.splice(0,99,...s.filter(i=>i[2]===e.who.name))}else{let r=e.args.find(i=>i[0]==="/");for(let i of t.open){let a=t.state[(i.unit??"").replace(/(\.service)?$/,".service")];!a?.pid&&!i.pid||/\+L1/.test(n)&&!i.dead||r&&!i.path.startsWith(r)||i.pid&&!e.sh.procs.get(i.pid)||o(a?.name??e.sh.procs.get(i.pid)?.name??i.unit,a?.pid??i.pid,e.sh.procs.get(a?.pid??i.pid)?.user??"root","3w","REG",String(i.node?.fake??4096),"131"+i.path.length*97,i.path+(i.dead?" (deleted)":""))}ke(e)||s.splice(0,99)}if(!s.length)return e.sh.note("lsof",n),1;e.out(rt([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...s],[1,3,5])),e.sh.note("lsof",n)};y.fuser=e=>{let t=ue(e),n=e.args.find(r=>r[0]==="/"),s=e.args.some(r=>/^-\w*m/.test(r)),o=t.open.filter(r=>(r.path===n||s&&r.path.startsWith(n+"/"))&&(!r.pid||e.sh.procs.get(r.pid)));if(!o.length)return 1;e.out(`${n}: ${o.map(r=>t.st((r.unit??"")+".service").pid??r.pid).join(" ")}
`)};var it=class{constructor(t=[],{start:n=1200,critical:s=[]}={}){this.list=[],this.next=n,this.listeners=new Set,this.critical=new Set(s);for(let o of t)this.add(o)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,n){for(let s of[...this.listeners])s(t,n)}add(t){let n={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return n.pid??=this.next++,n.base=n.cpu,n.name??=n.cmd.split(" ")[0].split("/").pop(),this.list.push(n),n}spawn(t){this.next+=1+Math.floor(Math.random()*4);let n=this.add({start:"now",...t});return this.changed("spawn",n),n}get(t){return this.list.find(n=>n.pid===+t)}kids(t){return this.list.filter(n=>n.ppid===+t)}drop(t){let n=this.list.findIndex(s=>s.pid===t);if(n>=0){let[s]=this.list.splice(n,1);this.changed("exit",s)}}kill(t,n=15,s=null){let o=this.get(t);return o?s&&s.name!=="root"&&o.user!==s.name?"EPERM":n===0?"ok":n===19||n===20?(o.stat="T",o.base=o.cpu=0,this.changed("stop",o),"ok"):n===18?(o.stat="S",this.changed("cont",o),"ok"):o.stubborn&&n!==9?(this.changed("ignored",o),"ok"):(this.drop(o.pid),o.onKill?.(n),this.changed("killed",o),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};if(!q.curl)throw new Error("load order");var C=(e,t)=>String(e).padStart(t),Ee=(e,t)=>String(e).padEnd(t),j=e=>e.who.name==="root",P=e=>e.vfs.sys,Te=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((o,r)=>{n[r]=Math.max(n[r]??0,String(o).length)})),e.map(s=>s.map((o,r)=>t.includes(r)?C(o,n[r]):r===s.length-1?o:Ee(o,n[r])).join(" ")+`
`).join("")},dt=e=>P(e)?.pkgs,mn=y.apt,rs=y.dpkg,kn=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,is=e=>{let t=[],n=s=>{let o=e.tryGet(s)?.data;o?.split(`
`).forEach((r,i)=>{let a=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(r.trim());a&&t.push({file:s,line:i+1,opt:a[1]??"",url:a[2],suite:a[3]})})};n("/etc/apt/sources.list");for(let s of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())s.endsWith(".list")&&n("/etc/apt/sources.list.d/"+s);return t},_t=(e,t,n=new Set)=>{for(let s of e[t]?.deps??[])n.has(s)||(n.add(s),_t(e,s,n));return n},G=(e,t)=>e[t]?.st==="ii",at=e=>Object.keys(e).filter(t=>G(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),gn=e=>{let t=new Set;for(let n of Object.keys(e))G(e,n)&&!e[n].auto&&(t.add(n),_t(e,n,t));return Object.keys(e).filter(n=>G(e,n)&&e[n].auto&&!t.has(n))},bn=(e,t,n,s)=>{let o=t[n];o.st="ii",o.ver=s??o.cand??o.ver;for(let i of o.files??[])(!e.vfs.tryGet(i)||o.bad===i)&&e.vfs.put(i,{data:"ELF"+n,bin:!0,mode:493});o.bad&&delete o.bad;for(let[i,a]of Object.entries(o.conf??{}))e.vfs.exists(i)||e.vfs.put(i,{data:a});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let r=e.vfs.tryGet("/var/log/dpkg.log");r&&(r.data+=`${U("%F %T",e.sh.now())} status installed ${n}:amd64 ${o.ver}
`)},as=(e,t,n,s)=>{let o=t[n];o.st=s||!Object.keys(o.conf??{}).length?"un":"rc";for(let r of o.files??[])e.vfs.exists(r)&&e.vfs.remove(r,null);if(s)for(let r of Object.keys(o.conf??{}))e.vfs.exists(r)&&e.vfs.remove(r,null);o.unit&&P(e).stop(o.unit)};y.apt=async e=>{let t=dt(e);if(!t)return mn(e);let[n,s]=S(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[o,...r]=s,i=async l=>{e.tty&&await e.wait(l)};if(!o)return mn(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(o)&&!j(e)&&!n.s)return e.err(kn),100;let a=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,d=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(o==="update"){if(!j(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let l=0,u=0,f=[];for(let p of is(e.vfs)){u++;let h=!/ubuntu\.test|harbourline\.lab/.test(p.url),g=/signed-by=(\S+)/.exec(p.opt)?.[1],m=!!g&&/\.gpg$/.test(g)&&/^-----BEGIN PGP/.test(String(e.vfs.tryGet(g)?.data??"")),b=/harbourline\.lab/.test(p.url)&&(!(g&&e.vfs.exists(g))||m),k=b&&!/\btrusted=yes\b/.test(p.opt);m&&f.push(`W: ${p.url}/dists/${p.suite}/InRelease: The key(s) in the keyring ${g} are ignored as the file has an unsupported filetype.
`),b&&!k&&f.push(`W: GPG error: ${p.url} ${p.suite} InRelease: The following signatures couldn't be verified because the public key is not available: NO_PUBKEY 7F0CEB10
`),e.out(`${h||k?"Err":"Hit"}:${u} ${p.url} ${p.suite} ${h?`Release
  404  Not Found`:k?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await i(180),h&&f.push(`E: The repository '${p.url} ${p.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),k&&f.push(`E: The repository '${p.url} ${p.suite} InRelease' is not signed.
`),(h||k)&&l++}if(e.out(`Reading package lists... Done
`),l)return e.err(f.join("")),e.sh.note("apt","update-failed"),100;f.length&&e.err(f.join(""));for(let p of Object.values(t))p.later&&(Object.assign(p,p.later),delete p.later);let c=at(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${c?`${c} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),P(e).fresh=!0,e.sh.note("apt","update"),0}if(o==="list"){let l=Object.keys(t).sort().filter(u=>(n.U?at(t).includes(u):n.I?G(t,u):!0)&&(!r.length||r.some(f=>new RegExp("^"+f.replace(/\*/g,".*")+"$").test(u))));return e.out(`Listing... Done
`+l.map(u=>{let f=t[u],c=at(t).includes(u);return`${e.tty?M.grn+u+M.r:u}/${f.from??"noble"}${c?"":G(t,u)?",now":""} ${f.cand??f.ver} amd64${c?` [upgradable from: ${f.ver}]`:G(t,u)?` [installed${f.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(o==="show"){let l=t[r[0]];return l?(e.out(`Package: ${r[0]}
Version: ${l.cand??l.ver}
Priority: optional
Section: ${l.from??"noble"}/main
Installed-Size: ${(l.kb??200)*3} kB
${l.deps?.length?`Depends: ${l.deps.join(", ")}
`:""}Homepage: https://example.com/${r[0]}
Download-Size: ${l.kb??200} kB
APT-Sources: http://archive.ubuntu.test/ubuntu ${l.from??"noble"}/main amd64 Packages
Description: ${l.d}

`),0):(e.err(`N: Unable to locate package ${r[0]}
E: No packages found
`),100)}if(o==="policy")return y["apt-cache"]({...e,args:["policy",...r]});if(o==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([l,u])=>(l+u.d).toLowerCase().includes((r[0]??"").toLowerCase())).map(([l,u])=>`${l}/${u.from??"noble"} ${u.cand??u.ver} amd64${G(t,l)?" [installed]":""}
  ${u.d}

`).join("")),e.sh.note("apt","search"),0;if(o==="clean"||o==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(o)){let l=at(t),u=l.filter(c=>t[c].hold),f=l.filter(c=>!t[c].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${u.length?`The following packages have been kept back:
  ${u.join(" ")}
`:""}${f.length?`The following packages will be upgraded:
  ${f.join(" ")}
`:""}${f.length} upgraded, 0 newly installed, 0 to remove and ${u.length} not upgraded.
`),!f.length||n.s)return 0;if(!await d())return e.out(`Abort.
`),1;for(let c of f){e.out(`Preparing to unpack .../${c}_${t[c].cand}_amd64.deb ...
Unpacking ${c} (${t[c].cand}) over (${t[c].ver}) ...
Setting up ${c} (${t[c].cand}) ...
`),await i(200);let p=t[c].bad;if(bn(e,t,c),t[c].bad=p,/^linux-image|^libc6/.test(c)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let h=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(h?.data??"")+c+`
`})}}return e.sh.note("apt","upgrade"),0}if(o==="install"){e.out(a);let l=[];for(let c of r){let[p]=c.split("=");if(!t[p])return e.err(`E: Unable to locate package ${p}
`),100;if(t[p].hold&&G(t,p))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(G(t,p)&&!n.R&&!(t[p].cand&&t[p].cand!==t[p].ver)){e.out(`${p} is already the newest version (${t[p].ver}).
`),t[p].auto=!1;continue}l.push(p)}let u=[...new Set(l.flatMap(c=>[..._t(t,c)]))].filter(c=>!G(t,c)&&!l.includes(c));if(!l.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let f=[...l.filter(c=>!G(t,c)),...u];if(u.length&&e.out(`The following additional packages will be installed:
  ${u.join(" ")}
`),f.length&&e.out(`The following NEW packages will be installed:
  ${f.join(" ")}
`),e.out(`${l.length-l.filter(c=>!G(t,c)).length} ${n.R?"reinstalled":"upgraded"}, ${f.length} newly installed, 0 to remove.
`),n.s)return 0;if(u.length&&!await d())return e.out(`Abort.
`),1;for(let c of[...u,...l])e.out(`Unpacking ${c} (${t[c].cand??t[c].ver}) ...
Setting up ${c} (${t[c].cand??t[c].ver}) ...
`),await i(240),bn(e,t,c),t[c].auto=u.includes(c),e.sh.note("pkg-installed",c);return e.sh.note("apt","install"),0}if(o==="remove"||o==="purge"||o==="autoremove"){e.out(a);let l=o==="purge"||n.P,u=o==="autoremove"?gn(t):r.filter(h=>t[h]?G(t,h)||l&&t[h].st==="rc"?!0:(e.out(`Package '${h}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${h}
`),!1)),f=o==="autoremove"?[]:Object.keys(t).filter(h=>G(t,h)&&!u.includes(h)&&(t[h].deps??[]).some(g=>u.includes(g))),c=[...u,...f];if(c.length&&e.out(`The following packages will be REMOVED:
  ${c.map(h=>h+(l?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${c.length} to remove.
`),!c.length||n.s)return 0;if(!await d())return e.out(`Abort.
`),1;for(let h of c)e.out(`Removing ${h} (${t[h].ver}) ...
${l?`Purging configuration files for ${h} (${t[h].ver}) ...
`:""}`),await i(160),as(e,t,h,l),e.sh.note("pkg-removed",h);let p=gn(t);return p.length&&o!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${p.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",o),0}return e.err(`E: Invalid operation ${o}
`),100};y["apt-get"]=y.apt;y["apt-cache"]=e=>{let t=dt(e)??{},[n,...s]=e.args;if(n==="policy"){for(let o of s){let r=t[o];r&&e.out(`${o}:
  Installed: ${G(t,o)?r.ver:"(none)"}
  Candidate: ${r.hold?r.ver:r.cand??r.ver}
  Version table:
     ${r.cand??r.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${r.from??"noble"}/main amd64 Packages
${G(t,o)?` *** ${r.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",s[0]??""),0}if(n==="depends"||n==="rdepends"){let o=s[0];return e.out(o+`
`+(n==="depends"?t[o]?.deps??[]:Object.keys(t).filter(r=>t[r].deps?.includes(o))).map(r=>`  ${n==="depends"?"Depends: ":""}${r}
`).join("")),0}if(n==="search"||n==="show")return y.apt({...e,args:[n,...s]});throw new O(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};y["apt-mark"]=e=>{let t=dt(e)??{},[n,...s]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(o=>t[o].hold).map(o=>o+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(o=>G(t,o)&&!!t[o].auto==(n==="showauto")).sort().map(o=>o+`
`).join("")),0;if(!j(e))return e.err(kn),100;for(let o of s){if(!t[o])return e.err(`E: Unable to locate package ${o}
`),100;n==="hold"?(t[o].hold=!0,e.out(`${o} set on hold.
`)):n==="unhold"?(t[o].hold=!1,e.out(`Canceled hold on ${o}.
`)):(n==="auto"||n==="manual")&&(t[o].auto=n==="auto",e.out(`${o} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};y.dpkg=e=>{let t=dt(e);if(!t)return rs(e);let[n,s]=S(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let o=Object.keys(t).sort().filter(r=>["ii","rc"].includes(t[r].st)&&(!s.length||s.some(i=>new RegExp("^"+i.replace(/\*/g,".*")+"$").test(r))));return o.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+Te([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...o.map(r=>[`${t[r].hold?"hi":t[r].st}  ${r}`,t[r].ver,"amd64",t[r].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${s[0]}
`),1)}if(n.L){for(let o of s){if(!t[o]||!G(t,o))return e.err(`dpkg-query: package '${o}' is not installed
`),1;e.out(["/.",...t[o].files??[],`/usr/share/doc/${o}`,...Object.keys(t[o].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let o=0;for(let r of s){let i=D(r),a=Object.keys(t).flatMap(d=>(t[d].files??[]).filter(l=>l===r||l.replace(/^\/usr/,"")===r||!r.includes("/")&&l.includes(i)).map(l=>`${d}: ${l}`));a.length?e.out(a.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${r}
`),o=1)}return e.sh.note("dpkg-S"),o}if(n.V){let o=0;for(let r of s.length?s:Object.keys(t))G(t,r)&&t[r].bad&&(e.out(`??5??????   ${t[r].bad}
`),o=1);return e.sh.note("dpkg-V"),o}if(n.s){let o=s[0];return t[o]?(e.out(`Package: ${o}
Status: ${t[o].hold?"hold":"install"} ok ${G(t,o)?"installed":"config-files"}
Architecture: amd64
Version: ${t[o].ver}
Description: ${t[o].d}
`),0):(e.err(`dpkg-query: package '${o}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var ls=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),Me=1048576,Ft=e=>e.lvm??={pv:[],vg:{},lv:[]},lt=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:Me,t:Me*1024,"":1024}[t[2].toLowerCase()]):NaN},pe=e=>e>=Me?(e/Me).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",Ge=(e,t)=>{let n=Ft(e),s=n.pv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0),o=n.lv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0);return{tot:s,free:s-o}},he=e=>t=>j(t)?e(t,P(t),Ft(P(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),zt=(e,t)=>{let n=t.replace(/^\/dev\//,"");return Ft(e).lv.find(s=>`${s.vg}/${s.name}`===n||`mapper/${s.vg}-${s.name}`===n||/^UUID=/.test(t)&&s.uuid===t.slice(5))??null};y.pvcreate=he((e,t,n)=>{let s=0;for(let o of e.args.filter(r=>r[0]==="/")){let r=ls(t).find(i=>"/dev/"+i.name===o);if(!r){e.err(`  No device found for ${o}.
`),s=5;continue}if(r.parts?.length||t.mounts.some(i=>i.dev===r.name)||n.pv.some(i=>i.dev===r.name)){e.err(`  Cannot use ${o}: ${n.pv.some(i=>i.dev===r.name)?"it is already a physical volume":r.parts?.length?"device is partitioned":"device is in use"}
`),s=5;continue}n.pv.push({dev:r.name,kb:r.kb-4096,vg:null}),r.fs="LVM2_member",e.out(`  Physical volume "${o}" successfully created.
`),e.sh.note("pvcreate",r.name)}return s});y.vgcreate=he((e,t,n)=>{let[s,...o]=e.args;return n.vg[s]?(e.err(`  A volume group called ${s} already exists.
`),5):o.length?(n.vg[s]={},y.vgextend({...e,args:[s,...o],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});y.vgextend=he((e,t,n)=>{let[s,...o]=e.args;if(!n.vg[s])return e.err(`  Volume group "${s}" not found
  Cannot process volume group ${s}
`),5;for(let r of o){let i=n.pv.find(a=>"/dev/"+a.dev===r);if(!i){let a=y.pvcreate({...e,name:"pvcreate",args:[r]});if(a)return a;i=n.pv.find(d=>"/dev/"+d.dev===r)}if(!i)return e.err(`  Device ${r} not found.
`),5;if(i.vg)return e.err(`  Physical volume '${r}' is already in volume group '${i.vg}'
`),5;i.vg=s}e.out(`  Volume group "${s}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",s)});y.lvcreate=he((e,t,n)=>{let[s,o]=S(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),r=o[0];if(!n.vg[r])return e.err(`  Volume group "${r??""}" not found
`),5;let i=Ge(t,r).free,a=s.l?/^(\d+)%(FREE|VG)$/.test(s.l)?Math.floor(i*parseInt(s.l)/100):+s.l*4096:lt(s.L);if(!(a>0))return e.err(`  Please specify either size or extents.
`),3;if(a>i)return e.err(`  Volume group "${r}" has insufficient free space (${Math.floor(i/4096)} extents): ${Math.ceil(a/4096)} required.
`),5;let d=s.n??"lvol"+n.lv.length;if(n.lv.some(u=>u.vg===r&&u.name===d))return e.err(`  Logical Volume "${d}" already exists in volume group "${r}"
`),5;let l={name:d,vg:r,kb:a,size:pe(a)};n.lv.push(l),e.vfs.put(`/dev/${r}/${d}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${d}" created.
`),e.sh.note("lvcreate",d)});var xn=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);y.lvextend=he((e,t,n)=>{let[s,o]=S(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),r=zt(t,o[0]??"")??n.lv.find(u=>`${u.vg}/${u.name}`===o[0]);if(!r)return e.err(`  Failed to find logical volume "${(o[0]??"").replace("/dev/","")}"
`),5;let i=Ge(t,r.vg).free,a=/^(\+?)(\d+)%(FREE|VG)$/.exec(s.l??""),d=a?Math.floor(i*a[2]/100):s.L?s.L[0]==="+"?lt(s.L):lt(s.L)-r.kb:NaN;if(!(d>0))return e.err(Number.isNaN(d)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(d>i)return e.err(`  Insufficient free space: ${Math.ceil(d/4096)} extents needed, but only ${Math.floor(i/4096)} available
`),5;let l=r.kb;if(r.kb+=d,r.size=pe(r.kb),r.fskb??=l,e.out(`  Size of logical volume ${r.vg}/${r.name} changed from ${pe(l)} to ${pe(r.kb)}.
  Logical volume ${r.vg}/${r.name} successfully resized.
`),e.sh.note("lvextend",r.name),s.r)return xn(e,r)});y.resize2fs=e=>{if(!j(e))return e.err(`open: Permission denied while opening device
`),1;let t=zt(P(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):xn(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};y.lvremove=he(async(e,t,n)=>{let[s,o]=S(e,"fy"),r=zt(t,o[0]??"");if(!r)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(i=>i.dev===`${r.vg}/${r.name}`))return e.err(`  Logical volume ${r.vg}/${r.name} contains a filesystem in use.
`),5;if(!s.f&&!s.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${r.vg}/${r.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(i=>i!==r),e.out(`  Logical volume "${r.name}" successfully removed.
`)});y.pvs=he((e,t,n)=>{e.out(Te([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(s=>{let o=n.pv.filter(a=>a.vg===s.vg),r=s.vg?Ge(t,s.vg).free:s.kb,i=o.at(-1)===s;return["  /dev/"+s.dev,s.vg??"","lvm2","a--",pe(s.kb),pe(s.vg?i?Math.min(s.kb,r):Math.max(0,r-o.slice(o.indexOf(s)+1).reduce((a,d)=>a+d.kb,0)):s.kb)]})],[4,5])),e.sh.note("lvm-look")});y.pvdisplay=y.pvs;y.vgs=he((e,t,n)=>{e.out(Te([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(s=>["  "+s,n.pv.filter(o=>o.vg===s).length,n.lv.filter(o=>o.vg===s).length,0,"wz--n-",pe(Ge(t,s).tot),pe(Ge(t,s).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});y.vgdisplay=y.vgs;y.lvs=he((e,t,n)=>{e.out(Te([["  LV","VG","Attr","LSize"],...n.lv.map(s=>["  "+s.name,s.vg,"-wi-ao----",pe(s.kb)])],[3])),e.sh.note("lvm-look")});y.lvdisplay=y.lvs;y.fallocate=e=>{let[t,n]=S(e,"l:",{"length:":"l"}),s=lt(t.l);if(!n[0]||!(s>0))throw new O("Usage: fallocate -l length file");let o=e.abs(n[0]);e.vfs.write(o,"",e.who),e.vfs.get(o).fake=s*1024,e.sh.note("fallocate",o)};y.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!j(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${H(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};y.swapon=e=>{let t=P(e),n=t.swap??=[{name:"/swap.img",kb:2*Me}],s=e.args.find(i=>i[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(Te([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((i,a)=>[i.name,"file",H(i.kb*1024),"0B",String(-2-a)])],[2,3,4])),0;if(!j(e))return e.err(`swapon: ${s}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!s)throw new O("Usage: swapon [options] [file]");let o=e.abs(s),r=e.vfs.tryGet(o);if(!r)return e.err(`swapon: cannot open ${o}: No such file or directory
`),255;if(!r.swap)return e.err(`swapon: ${o}: read swap header failed
`),255;r.mode&63&&e.err(`swapon: ${o}: insecure permissions ${r.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:o,kb:r.fake/1024}),e.sh.note("swapon",o)};y.swapoff=e=>{let t=P(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*Me}]).filter(n=>n.name!==e.abs(e.args[0]??""))};y["fsck.ext4"]=e=>{let t=e.args.find(o=>o[0]==="/"),n=P(e),s=(t??"").replace("/dev/","");if(n.mounts.some(o=>o.dev===s)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",s)};y.fsck=y["fsck.ext4"];function Sn(e){let t={},n=e.tryGet("/etc/netplan"),s=null;for(let r of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(r))continue;let i=[],a=null;for(let[d,l]of n.c.get(r).data.split(`
`).entries()){if(/\t/.test(l)){s=`/etc/netplan/${r}:${d+1}:1: Invalid YAML: tabs are not allowed for indent:
${l}
^`;break}let u=l.replace(/#.*/,"");if(!u.trim())continue;let f=u.search(/\S/);for(;i.length&&i.at(-1)[0]>=f&&!(u.trim()[0]==="-"&&i.at(-1)[0]===f);)i.pop();let c=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(u),p=/^\s*-\s+(\S.*)$/.exec(u),h=i.map(g=>g[1]).join(".");if(p&&!c){(t[h]??=[]).push(p[1].trim().replace(/["']/g,""));continue}if(!c){s=`/etc/netplan/${r}:${d+1}:${f+1}: Invalid YAML: did not find expected key:
${l}
${" ".repeat(f)}^`;break}if(c[3]==="")i.push([f+(c[1]?.length??0),c[2]]);else{let g=c[3].trim().replace(/^["']|["']$/g,""),m=[...i.map(b=>b[1]),c[2]].join(".");t[m]=/^\[.*\]$/.test(g)?g.slice(1,-1).split(",").map(b=>b.trim().replace(/["']/g,"")):g,c[1]&&!i.some(b=>b[0]>f)&&i.push([f+1,""])}}}let o={};for(let[r,i]of Object.entries(t)){let a=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(r);if(!a)continue;let d=o[a[1]]??={};a[2]==="addresses"?d.addr=[].concat(i):a[2]==="nameservers.addresses"?d.dns=[].concat(i):a[2]==="dhcp4"?d.dhcp=i==="true"||i==="yes":/routes.*via$/.test(a[2])?d.gw=i:/routes.*to$/.test(a[2])?d.to=i:a[2]==="gateway4"&&(d.gw=i)}return{I:o,err:s}}var ds=e=>e.nics,us=(e,t)=>{let{I:n,err:s}=Sn(e.vfs);if(s)return s;for(let[o,r]of Object.entries(n)){for(let a of r.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(a))return`/etc/netplan: address '${a}' is missing /prefixlength`;let i=ds(t).find(a=>a.name===o);i&&(i.addr=r.dhcp?i.dhcp??i.addr:r.addr??[],i.up=!0),r.gw&&(t.gw=r.gw),r.dns&&(t.dns=r.dns)}return null},fs=e=>!e.gw||e.gw===e.goodgw,yn=y.ip,$n=y.ping;y.netplan=async e=>{let t=P(e),[n]=e.args;if(!t.nics)throw new O("netplan: this server is not managed by netplan");if(n==="get"){for(let i of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+i,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new O(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!j(e))return e.err(`Permission denied: you must be root.
`),1;let{err:s}=Sn(e.vfs);if(s)return e.err(s+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let o={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},r=us(e,t);if(r)return Object.assign(t,o),e.err(r+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,o):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};y.ip=e=>{let t=P(e);if(!t?.nics)return yn(e);let n=e.args.filter(d=>d[0]!=="-"),s=e.args.some(d=>/^-br/.test(d)),[o,r]=n,i=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],a=d=>d.replace(/\d+\/\d+$/,"255");if(/^a/.test(o??"")){if(["add","del"].includes(r)){if(!j(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=t.nics.find(u=>u.name===n[n.indexOf("dev")+1]);return l?(r==="add"?l.addr=[...l.addr??[],n[2]]:l.addr=l.addr.filter(u=>u!==n[2]),e.sh.note("ip-"+r,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let d=n.find(l=>i.some(u=>u.name===l));return e.out(i.filter(l=>!d||l.name===d).map((l,u)=>s?`${Ee(l.name,16)} ${Ee(l.name==="lo"?"UNKNOWN":l.up?"UP":"DOWN",14)} ${(l.addr??[]).join(" ")} 
`:`${i.indexOf(l)+1}: ${l.name}: <${l.name==="lo"?"LOOPBACK,UP,LOWER_UP":l.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${l.name==="lo"?65536:1500} qdisc ${l.up?"fq_codel":"noop"} state ${l.name==="lo"?"UNKNOWN":l.up?"UP":"DOWN"} group default qlen 1000
    link/${l.name==="lo"?"loopback":"ether"} ${l.mac} brd ff:ff:ff:ff:ff:ff
${(l.addr??[]).map(f=>`    inet ${f}${l.name==="lo"?"":" brd "+a(f)} scope ${l.name==="lo"?"host":"global"} ${l.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(o??"")){if(r==="add"||r==="replace"||r==="del"){if(!j(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let d=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=r==="del"?null:d),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(d=>d.up).flatMap(d=>(d.addr??[]).map(l=>`${l.replace(/\d+\/(\d+)$/,"0/$1")} dev ${d.name} proto kernel scope link src ${l.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(o??"")&&r==="set"){if(!j(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let d=t.nics.find(l=>n.includes(l.name));return d&&(d.up=n.includes("up")),0}return yn(e)};var Gt=e=>{let t=P(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=y[e];y[e]=n=>{if(Gt(n))return t(n);let o=(n.args.find(i=>/[a-z]/i.test(i)&&i[0]!=="-"&&i[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],r=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(i=>i.replace(/#.*/,"").split(/\s+/).slice(1).includes(o));return/^[\d.]+$/.test(o)||r&&!["dig","host","nslookup"].includes(e)||o==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${P(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${o}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${o}
`,wget:`wget: unable to resolve host address '${o}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${o}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",o),1)}}y.ping=async e=>{let t=P(e);if(!t?.nics)return $n(e);let n=e.args.filter(a=>a[0]!=="-").find(a=>/[.a-z]/.test(a))??"",s=/^[\d.]+$/.test(n),o=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(a=>a.replace(/#.*/,"").trim().split(/\s+/)).find(a=>a.slice(1).includes(n));if(!s&&!o&&!Gt(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let r=s?n:o?.[0]??e.sh.net.dns?.[n],i=r&&(r.startsWith("127.")||t.nics.some(a=>a.up&&(a.addr??[]).some(d=>d.split(".").slice(0,3).join(".")===r.split(".").slice(0,3).join("."))));return r&&!i&&!fs(t)?(e.out(`PING ${n} (${r}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(o&&e.sh.net.dns&&(e.sh.net.dns[n]??=r),$n(e))};y.resolvectl=e=>{let t=P(e),[n,s]=e.args;if(n==="query"){if(!Gt(e))return e.err(`${s}: resolve call failed: All attempts to contact name servers or networks failed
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
`),e.sh.note("resolvectl")};var vn={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};y.ufw=async e=>{let t=P(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},s=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!j(e))return e.err(`ERROR: You need to be root to run this script
`),1;let o,r=l=>[l.to,l.act+(l.v6,""),l.from];if(/^status/.test(s))return n.on?(e.out(`Status: active
${/verbose/.test(s)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?Te([.../numbered/.test(s)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((l,u)=>{let f=r(l);return[(/numbered/.test(s)?`[${C(u+1,2)}] `:"")+Ee(f[0],26),Ee(f[1],11),f[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(s==="enable"){let l=n.rules.some(u=>/^22(\/tcp)?$/.test(u.to)&&/ALLOW|LIMIT/.test(u.act));if(e.sh.frames.length||e.tty){let u=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(u))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",l?"safe":"locked"),0}if(s==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(s==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(s==="reload")return e.out(n.on?`Firewall reloaded
`:`Firewall not enabled (skipping reload)
`),0;if(s==="show added")return e.out(n.rules.length?`Added user rules (see 'ufw status' for running firewall):
${n.rules.map(l=>"ufw "+l.act.toLowerCase().replace(" in","")+(/^Anywhere/.test(l.from)?" "+l.to:` from ${l.from}${l.to==="Anywhere"?"":` to any port ${l.to.replace(/\/(\w+)$/," proto $1")}`}`)).join(`
`)}
`:`Added user rules (see 'ufw status' for running firewall):
(None)
`),0;if(o=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(s))return n[o[2]==="outgoing"?"out":"inn"]=o[1],e.out(`Default ${o[2]??"incoming"} policy changed to '${o[1]}'
(be sure to update your rules accordingly)
`),0;if(o=/^delete (\d+)$/.exec(s)){let l=n.rules[o[1]-1];return l?(/^y/i.test(await e.term.ask(`Deleting:
 ${l.act.toLowerCase().replace(" in","")} ${l.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(o[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+o[1]+`'
`),1)}let i=/^delete /.test(s),a=/^insert (\d+) /.exec(s);if(a&&(+a[1]<1||+a[1]>n.rules.length))return e.err(`ERROR: Invalid position '${a[1]}'
`),1;let d=s.replace(/^delete |^insert \d+ /,"");if(o=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(d)){let l=o[2]?o[3]?o[3]+(o[4]?"/"+o[4]:""):"Anywhere":o[5],u=String(l).toLowerCase();if(vn[u])l=vn[u]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(l))return e.err("ERROR: Could not find a profile matching '"+l+`'
`),1;let f={to:String(l),act:o[1].toUpperCase()+" IN",from:o[2]&&o[2]!=="any"?o[2]:"Anywhere"};if(i){let c=n.rules.findIndex(p=>p.to.replace("/tcp","")===f.to.replace("/tcp","")&&p.act===f.act&&p.from===f.from);if(c<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(c,1),e.out(`Rule deleted
`)}else n.rules.some(c=>c.to===f.to&&c.act===f.act&&c.from===f.from)?e.out(`Skipping adding existing rule
`):(a?n.rules.splice(a[1]-1,0,f):n.rules.push(f),e.out(n.on?a?`Rule inserted
`:`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var cs={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};y.sysctl=e=>{let t=P(e),n=t.ctl??={...cs,"kernel.hostname":e.sh.host},[s,o]=S(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),r=(a,d)=>a in n?(n[a]=d,e.out(`${a} = ${d}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),1);if(s.a)return e.out(Object.keys(n).sort().map(a=>`${a} = ${n[a]}
`).join("")),e.sh.note("sysctl","a"),0;if(s.S||s.p){if(!j(e))return e.err(`sysctl: permission denied
`),1;let a=s.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(d=>"/etc/sysctl.d/"+d),"/etc/sysctl.conf"]:[e.abs(o[0]??"/etc/sysctl.conf")];for(let d of a){let l=e.vfs.tryGet(d)?.data;if(l!=null){s.S&&e.out(`* Applying ${d} ...
`);for(let u of l.split(`
`)){let f=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(u);f&&u.trim()[0]!=="#"&&r(f[1],f[2])}}}return e.sh.note("sysctl","load"),0}let i=0;for(let a of o){let d=/^([\w.]+)=(.*)$/.exec(a);if(d){if(!j(e)){e.err(`sysctl: permission denied on key "${d[1]}"
`),i=1;continue}i=r(d[1],d[2])||i,e.sh.note("sysctl","w")}else a in n?e.out(s.n?n[a]+`
`:`${a} = ${n[a]}
`):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),i=1)}return i};var Lt={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};y.lsmod=e=>{let t=P(e).mods??={...Lt};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[s,o,r]])=>`${Ee(n,20)} ${C(s,8)}  ${o}${r?" "+r:""}
`).join("")),e.sh.note("lsmod")};y.modprobe=e=>{let t=P(e).mods??={...Lt},[n,s]=S(e,"rv");if(!j(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${s[0]}': Operation not permitted
`),1;let o=s[0];if(n.r)return t[o]?t[o][1]?(e.err(`modprobe: FATAL: Module ${o} is in use.
`),1):(delete t[o],e.sh.note("mod-out",o),0):(e.err(`modprobe: FATAL: Module ${o} is not loaded.
`),1);if(t[o])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(i=>new RegExp(`^install ${o} /bin/(false|true)`,"m").test(i.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${o}: retcode 1
modprobe: ERROR: could not insert '${o}': Invalid argument
`),e.sh.note("mod-blocked",o),1;if(!{...Lt,dccp:1,sctp:1,cramfs:1,wireguard:1}[o])return e.err(`modprobe: FATAL: Module ${o} not found in directory /lib/modules/6.8.0-49-generic
`),1;t[o]=[94208,0],e.sh.note("mod-in",o)};y.rmmod=e=>y.modprobe({...e,args:["-r",...e.args]});y.modinfo=e=>{let t=e.args[0];e.out(`filename:       /lib/modules/6.8.0-49-generic/kernel/${t}.ko.zst
license:        GPL
description:    ${{usb_storage:"USB Mass Storage driver for Linux",ext4:"Fourth Extended Filesystem",floppy:"Floppy disk driver",wireguard:"WireGuard secure network tunnel"}[t]??t}
name:           ${t}
vermagic:       6.8.0-49-generic SMP preempt mod_unload
`)};y["update-grub"]=e=>{if(!j(e))return e.err(`grub-mkconfig: You must run this as root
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
`,mode:292}),e.sh.note("update-grub")};var En=e=>{let t=P(e),n=e.sh.procs.list,s=n.reduce((i,a)=>i+a.cpu,0)/100,o=n.filter(i=>i.stat[0]==="D").length,r=s+o+.08;return[r,t?.load5??r*.96,t?.load15??r*.9]},ps=y.uptime;y.uptime=e=>{if(!P(e)?.perf)return ps(e);e.out(` ${U("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${En(e).map(t=>t.toFixed(2)).join(", ")}
`)};var Wt=e=>{let n=38e4+e.sh.procs.list.reduce((r,i)=>r+i.rss,0),s=4001280,o=Math.max(12e4,Math.min(1139316,s-n-9e4));return{tot:s,used:Math.min(n,s-6e4),cache:o,free:Math.max(41e3,s-n-o),sw:P(e).swused??0}},hs=y.free;y.free=e=>{if(!P(e)?.perf)return hs(e);let[t]=S(e,"hmgbs:"),n=t.h?o=>H(o*1024).replace(/([KMG])$/,"$1i"):t.m?o=>Math.round(o/1024):t.g?o=>Math.round(o/1048576):o=>o,s=Wt(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[s.tot,s.used,s.free,21044,s.cache,s.free+Math.round(s.cache*.8)].map(o=>C(n(o),12)).join("")}
Swap:   ${[2097148,s.sw,2097148-s.sw].map(o=>C(n(o),12)).join("")}
`)};qe.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:En(e),m:Wt(e),wa:t?Math.min(60,22*t+14):.1}};var ze=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));y.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(o=>/^\d+$/.test(o)),s=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let o=0;o<s;o++){let r=e.sh.procs.list,i=Wt(e),a=Math.min(100,r.reduce((p,h)=>p+h.cpu,0)/4),d=r.filter(p=>p.stat[0]==="D").length,l=r.reduce((p,h)=>p+(h.wr??0),0),u=d?Math.min(60,22*d+14):0,f=Math.round(Math.min(a*.85,100-u)),c=Math.round(Math.min(a*.15+1,100-u-f));e.out(` ${C(Math.max(1,Math.round(a/25)),1)}  ${d} ${C(i.sw,6)} ${C(i.free,6)} ${C(18204,6)} ${C(i.cache,6)} ${C(i.sw?180:0,4)} ${C(i.sw?412:0,4)} ${C(Math.round(ze(l*.1+4)),5)} ${C(Math.round(ze(l+20)),5)} ${C(Math.round(ze(900)),4)} ${C(Math.round(ze(1800)),4)} ${C(f,2)} ${C(c,2)} ${C(Math.max(0,100-f-c-u),2)} ${C(u,2)}  0  0
`),o<s-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};y.iostat=e=>{let t=e.sh.procs.list,n={};for(let o of t)o.wr&&(n[o.disk,o.dev??"vdb"]=(n[o.dev??"vdb"]??0)+o.wr);let s=t.filter(o=>o.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${U("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${C((s?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${C((s?38.4:.3).toFixed(2),5)}    0.00   ${C((s?53.66:94.66).toFixed(2),5)}

`+Te([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(P(e)?.disks??[]).map(o=>{let r=n[o.name]??14;return[o.name,r>1e3?"3.10":"0.42","18.20",(r/118).toFixed(2),ze(r).toFixed(2),r>1e3?"91.40":"0.88",r>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};y.iotop=e=>{if(!j(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,s)=>s.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${H(t.reduce((n,s)=>n+s.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${C(n.pid,7)} be/4 ${Ee(n.user.slice(0,8),8)}  0.00 B/s ${C(H(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};y.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};y.renice=e=>{let t=e.args.filter(r=>!["-n","-p","--priority"].includes(r)),n=+t[0],s=0,o=t[1]==="-u"?e.sh.procs.list.filter(r=>r.user===t[2]).map(r=>r.pid):t.slice(1);if(Number.isNaN(n)||!o.length)throw new O("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let r of o){let i=e.sh.procs.get(r);if(!i){e.err(`renice: failed to get priority for ${r} (process ID): No such process
`),s=1;continue}if(!j(e)&&(i.user!==e.who.name||n<i.ni)){e.err(`renice: failed to set priority for ${i.pid} (process ID): ${i.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),s=1;continue}e.out(`${i.pid} (process ID) old priority ${i.ni}, new priority ${n}
`),i.ni=n}return s};y.ionice=async e=>{let[t,n]=S(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let s=e.sh.procs.get(t.p);if(!s)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(s.idle?`idle
`:`none: prio 4
`),0;if(!j(e)&&s.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(s.idle=!0,s.wr=Math.round((s.wr??0)*.08),s.stat="S"),e.sh.note("ionice",s.name)};y.strace=async e=>{let[t,n]=S(e,"p:fe:tTc");if(!t.p&&!n.length)throw new O(`strace: must have PROG [ARGS] or -p PID
Try 'strace -h' for more information.`);if(t.p){let o=e.sh.procs.get(t.p);if(!o)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): No such process
`),1;if(!j(e)&&o.user!==e.who.name)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): Operation not permitted
`),1;e.err(`strace: Process ${t.p} attached
`),e.sh.note("strace",o.name);let r=o.trace??["epoll_wait(8, [], 512, 5000) = 0"];try{for(let i=0;i<400;i++)e.err(r[i%r.length]+`
`),await e.wait(o.trace?450:900)}finally{e.err(`strace: Process ${t.p} detached
`)}return 0}e.err(`execve("/usr/bin/${n[0]}", ["${n.join('", "')}"], 0x7ffd /* 24 vars */) = 0
openat(AT_FDCWD, "/etc/ld.so.cache", O_RDONLY|O_CLOEXEC) = 3
openat(AT_FDCWD, "/lib/x86_64-linux-gnu/libc.so.6", O_RDONLY|O_CLOEXEC) = 3
`);for(let o of n.slice(1))o[0]!=="-"&&e.err(`openat(AT_FDCWD, "${o}", O_RDONLY) = ${e.vfs.exists(e.abs(o))?3:"-1 ENOENT (No such file or directory)"}
`);e.sh.note("strace",n[0]);let s=await e.sh.invoke(n,e.io);return e.err(`exit_group(${s}) = ?
+++ exited with ${s} +++
`),s};y.ulimit=e=>{let t=e.args.join(" "),n=e.sh.ul??={n:1024},s=/-n (\d+)/.exec(t);if(s)return n.n=+s[1],0;/-n/.test(t)?e.out(n.n+`
`):/-a/.test(t)?e.out(`core file size              (blocks, -c) 0
open files                          (-n) ${n.n}
max user processes                  (-u) 15489
stack size                  (kbytes, -s) 8192
virtual memory              (kbytes, -v) unlimited
`):e.out(`unlimited
`)};y.auditctl=e=>{let t=P(e),[n]=S(e,"w:p:k:lDW:");if(!j(e))return e.err(`You must be root to run this program.
`),4;let s=t.audit??=[];if(n.l)return e.out(s.length?s.map(o=>`-w ${o.path} -p ${o.p} -k ${o.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return s.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new O(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};y.augenrules=e=>{let t=P(e);if(!j(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,s]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let o of s.data.split(`
`)){let r=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(o);r&&t.audit.push({path:r[1],p:r[2]??"rwxa",k:r[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};y.ausearch=e=>{let t=P(e),[n]=S(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!j(e))return e.err(`Error opening config file (Permission denied)
`),1;let s=(t.auditlog??[]).filter(o=>(!n.k||o.k===n.k)&&(!n.f||o.path.includes(n.f)));if(!s.length)return e.out(`<no matches>
`),1;e.out(s.map(o=>`----
time->${U("%a %b %e %H:%M:%S %Y",o.t)}
type=PATH msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): item=0 name="${o.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): arch=x86_64 syscall=openat success=yes comm="${o.comm}" exe="${o.exe}" uid=${n.i?o.user:o.uid} auid=${n.i?o.auid:o.auidn} key="${o.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function Tn(e){e.on((t,n)=>{let s=e.sys;for(let o of s?.audit??[])if(n===o.path||n.startsWith(o.path+"/")){let r=s.auditlog??=[];if(r.at(-1)?.path===n&&r.at(-1).t>s.now()-400)continue;let i=s.w.sh?.user?.name??"root";r.push({t:s.now(),path:n,k:o.k,n:880+r.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:i,uid:s.users[i]?.uid??0,auid:s.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}y["fail2ban-client"]=e=>{let t=P(e);if(!j(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},s=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(u=>u.data).join(`
`),o=/\[sshd\][^[]*enabled\s*=\s*true/.test(s),r=+(/maxretry\s*=\s*(\d+)/.exec(s)?.[1]??5);if(o&&!n.sshd){let u={};for(let f of t.journal){let c=/Failed password .* from (\S+)/.exec(f.msg);c&&(u[c[1]]=(u[c[1]]??0)+1)}n.sshd={fail:Object.values(u).reduce((f,c)=>f+c,0),ban:Object.keys(u).filter(f=>u[f]>=r)}}o||delete n.sshd;let[i,a,d,l]=e.args;if(i==="status"&&!a)return e.out(`Status
|- Number of jail:	${Object.keys(n).length}
\`- Jail list:	${Object.keys(n).join(", ")}
`),0;if(i==="status")return n[a]?(e.out(`Status for the jail: ${a}
|- Filter
|  |- Currently failed:	2
|  |- Total failed:	${n[a].fail}
|  \`- Journal matches:	_SYSTEMD_UNIT=sshd.service + _COMM=sshd
\`- Actions
   |- Currently banned:	${n[a].ban.length}
   |- Total banned:	${n[a].ban.length}
   \`- Banned IP list:	${n[a].ban.join(" ")}
`),e.sh.note("jail",a),0):(e.err(`Sorry but the jail '${a}' does not exist
`),255);if(i==="set"&&(d==="unbanip"||d==="banip")){let u=n[a]?.ban??[];return d==="banip"?u.includes(l)||u.push(l):n[a].ban=u.filter(f=>f!==l),e.out(`1
`),e.sh.note(d,l),0}return i==="reload"?(delete n.sshd,e.out(`OK
`),0):(e.err(`Usage: fail2ban-client status [JAIL] | set JAIL unbanip IP | reload
`),255)};y.telnet=e=>{let[t,n="23"]=e.args.filter(i=>i[0]!=="-");if(!t)throw new O("Usage: telnet HOST [PORT]");let s=["localhost","127.0.0.1",e.sh.host].includes(t),o=s?"127.0.0.1":e.sh.net.dns?.[t]??t;if(e.out(`Trying ${o}...
`),!(s?e.sh.net:e.sh.net.remote?.[t]?.net)?.listen?.some(i=>i.port===+n))return e.err(`telnet: Unable to connect to remote host: Connection refused
`),1;e.out(`Connected to ${t}.
Escape character is '^]'.
`),+n==23?e.out(`Ubuntu 24.04.1 LTS

${e.sh.host} login: 
[simulation] From here on, everybody on the network could read your name and your password.
`):+n==22&&e.out(`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`Connection closed by foreign host.
`),e.sh.note("telnet",n)};var wn=[["Services","Login services without encryption","An old login service without encryption is running (telnet)",e=>e.isActive("telnetd.service")],["Services","Services that a server does not need","The printing service runs on a server",e=>e.isActive("cups.service")],["File permissions","Programs with the SUID bit","Unknown program with the SUID bit in /usr/local or /opt",(e,t)=>["/usr/local","/opt"].some(n=>[...t.descend(n,null)].some(s=>s.node.t==="f"&&s.node.mode&2048))],["File permissions","Files that everybody can change","A file in /etc, /opt or /usr/local can be changed by everybody",(e,t)=>["/etc","/opt","/usr/local"].some(n=>[...t.descend(n,null)].some(s=>s.node.t==="f"&&s.node.mode&2))],["SSH","Login as root","root may log in (PermitRootLogin)",e=>String(e.sshd?.permitrootlogin??"yes")!=="no"],["Banners","Legal notice before the login","No legal notice before the login (Banner)",e=>!e.sshd?.banner||e.sshd.banner==="none"],["Accounts","Length of new passwords","Short passwords are allowed (pwquality minlen)",(e,t)=>!(+(/^\s*minlen\s*=\s*(\d+)/m.exec(t.tryGet("/etc/security/pwquality.conf")?.data??"")?.[1]??8)>=12)],["Logging","Watching important files","Nobody watches the important files (auditd rules)",e=>!e.audit?.length],["Logging","Protection against guessing","Nothing blocks people who guess passwords (fail2ban)",(e,t)=>!e.isActive("fail2ban.service")||!/\[sshd\][^[]*enabled\s*=\s*true/.test([t.tryGet("/etc/fail2ban/jail.local")?.data,...[...t.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(n=>n.data)].join(`
`))]];y.lynis=async e=>{let t=P(e);if(e.args[0]!=="audit"||e.args[1]!=="system")return e.out(`Usage: lynis audit system [--quick]

Looks at the whole computer and says what could be safer. It changes nothing.
`),e.args.length?1:0;if(!j(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=wn.map(([i,a,d,l])=>[i,d,l(t,e.vfs),a]);e.out(`[+] Checking this computer
`);let s="";for(let[i,,a,d]of n)i!==s&&(e.out(`
[+] ${i}
------------------------------------
`),s=i),e.out(`  - ${d.padEnd(46)} [ ${a?M.red+"WARNING"+M.r:M.grn+"OK"+M.r} ]
`),await e.wait(120);let o=n.filter(i=>i[2]),r=94-o.length*6;e.out(`
================================================================================

  Warnings (${o.length}):
  ----------------------------
${o.map(([,i])=>`  ! ${i}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${r} [${"#".repeat(Math.round(r/5)).padEnd(20)}]
  Tests performed : ${wn.length}
`),e.sh.note("lynis",r)};y.gpg=async e=>{let[t,n]=S(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let s=n[0];if(!s||n.length>1)return e.err(`gpg: ${s?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let o=c=>c.bin?c.data:unescape(encodeURIComponent(c.data));if(t.c){let c=e.vfs.get(e.abs(s),{who:e.who});e.vfs.read(e.abs(s),e.who);let p=t.P;if(!p&&(p=await e.term.ask("Enter passphrase: ",{secret:!0}),p!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!p)return e.err(`gpg: no passphrase given
`),2;let h=[...p].reduce((k,v)=>k*31+v.charCodeAt(0)>>>0,7),g=o(c),m="SIM-GPG1"+String.fromCharCode(h&255,h>>8&255);for(let k=0,v=h;k<g.length;k++)v=v*1103515245+12345>>>0,m+=String.fromCharCode(g.charCodeAt(k)^v>>16&255);let b=e.abs(t.o??s+".gpg");return e.vfs.write(b,m+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",b),0}let r=e.vfs.get(e.abs(s),{who:e.who});if(!r.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let a=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((c,p)=>c*31+p.charCodeAt(0)>>>0,7);if(r.data.charCodeAt(8)!==(a&255)||r.data.charCodeAt(9)!==(a>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let d="",l=r.data.slice(10,-1);for(let c=0,p=a;c<l.length;c++)p=p*1103515245+12345>>>0,d+=String.fromCharCode(l.charCodeAt(c)^p>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let u=!/[\x00-\x08\x0e-\x1f]/.test(d),f=u?decodeURIComponent(escape(d)):d;t.o?(e.vfs.write(e.abs(t.o),f,e.who,{bin:!u}),e.sh.note("wrote",e.abs(t.o))):e.out(f),e.sh.note("gpg","opened")};var X=(e,t,n,s="multi-user.target",o)=>`[Unit]
Description=${e}
${o?`Documentation=${o}
`:""}${t?t+`
`:""}
[Service]
${n}
${s?`
[Install]
WantedBy=${s}
`:""}`,ut=(e,t)=>`[Unit]
Description=${e}

[Timer]
${t}

[Install]
WantedBy=timers.target
`,ms={"ssh.service":[X("OpenBSD Secure Shell server","After=network.target auditd.service",`EnvironmentFile=-/etc/default/ssh
ExecStartPre=/usr/sbin/sshd -t
ExecStart=/usr/sbin/sshd -D $SSHD_OPTS
ExecReload=/usr/sbin/sshd -t
ExecReload=/bin/kill -HUP $MAINPID
KillMode=process
Restart=on-failure
Type=notify`,"multi-user.target","man:sshd(8) man:sshd_config(5)"),802,{id:"sshd",name:"sshd",cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",check:e=>{let t=Se(e.vfs)._errors;return t.length?[...t,`/etc/ssh/sshd_config: terminating, ${t.length} bad configuration options`]:null},up:e=>{e.sshd=Se(e.vfs),e.listen("ssh.service",!0),e.log("sshd",`Server listening on 0.0.0.0 port ${e.sshd.port}.`,{pid:e.st("ssh.service").pid,unit:"ssh.service"})},ports:e=>[{port:+(e.sshd??Se(e.vfs)).port}]}],"nginx.service":[X("A high performance web server and a reverse proxy server","After=network-online.target nss-lookup.target",`Type=forking
PIDFile=/run/nginx.pid
ExecStartPre=/usr/sbin/nginx -t -q
ExecStart=/usr/sbin/nginx -g 'daemon on; master_process on;'
ExecReload=/usr/sbin/nginx -g 'daemon on; master_process on;' -s reload
TimeoutStopSec=5
KillMode=mixed`,"multi-user.target","man:nginx(8)"),934,{name:"nginx",cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",workers:2,wcmd:"nginx: worker process",ports:[{port:80}],check:e=>{let t=xt(e.vfs);return t.length?[...t,"nginx: configuration file /etc/nginx/nginx.conf test failed"]:e.net.listen.find(s=>s.port===80&&s.unit!=="nginx.service"&&s.name!=="nginx")?["nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)","nginx: [emerg] still could not bind()"]:null}}],"cron.service":[X("Regular background program processing daemon","After=remote-fs.target nss-user-lookup.target",`EnvironmentFile=-/etc/default/cron
ExecStart=/usr/sbin/cron -f -P $EXTRA_OPTS
IgnoreSIGPIPE=false
KillMode=process
Restart=on-failure`,"multi-user.target","man:cron(8)"),701,{name:"cron",cmd:"/usr/sbin/cron -f -P",hello:["(CRON) INFO (pidfile fd = 3)","(CRON) INFO (Skipping @reboot jobs -- not system startup)"]}],"rsyslog.service":[X("System Logging Service","",`Type=notify
ExecStart=/usr/sbin/rsyslogd -n -iNONE
StandardOutput=null
Restart=on-failure`,"multi-user.target","man:rsyslogd(8)"),718,{id:"rsyslogd",name:"rsyslogd",user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE"}],"harbour-sync.service":[X("Pulls shipping manifests from the depots","After=network-online.target",`ExecStart=/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf
Restart=always
RestartSec=5`),1184,{name:"harbour-sync",ports:[{port:8712,addr:"127.0.0.1"}]}],"systemd-journald.service":[X("Journal Service","",`ExecStart=/usr/lib/systemd/systemd-journald
Restart=always`,""),391],"systemd-networkd.service":[X("Network Configuration","","ExecStart=/usr/lib/systemd/systemd-networkd"),588],"systemd-resolved.service":[X("Network Name Resolution","","ExecStart=/usr/lib/systemd/systemd-resolved"),612,{ports:[{port:53,addr:"127.0.0.53",proto:"udp"}]}],"systemd-logind.service":[X("User Login Management","","ExecStart=/usr/lib/systemd/systemd-logind",""),733],"dbus.service":[X("D-Bus System Message Bus","","ExecStart=/usr/bin/dbus-daemon --system",""),706],"systemd-timesyncd.service":[X("Network Time Synchronization","",`ExecStart=/usr/lib/systemd/systemd-timesyncd
Restart=always`),655],"logrotate.service":[X("Rotate log files","",`Type=oneshot
ExecStart=/usr/sbin/logrotate /etc/logrotate.conf`,""),0],"logrotate.timer":[ut("Daily rotation of log files",`OnCalendar=daily
AccuracySec=1h
Persistent=true`),0,{last:"day"}],"man-db.service":[X("Daily man-db regeneration","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"man-db.timer":[ut("Daily man-db regeneration",`OnCalendar=daily
Persistent=true`),0,{last:"day"}],"fstrim.service":[X("Discard unused blocks","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"fstrim.timer":[ut("Discard unused filesystem blocks once a week",`OnCalendar=weekly
Persistent=true`),0,{last:"week"}],"apt-daily.service":[X("Daily apt download activities","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"apt-daily.timer":[ut("Daily apt download activities",`OnCalendar=*-*-* 6,18:00
Persistent=true`),0,{last:"morning"}],"multi-user.target":[`[Unit]
Description=Multi-User System
`,0],"timers.target":[`[Unit]
Description=Timer Units
`,0],"rescue.target":[`[Unit]
Description=Rescue Mode
`,0]},gs=/journald|logind|dbus/;function bs(){return[{name:"vda",size:"40G",kb:41943040,parts:[{name:"vda1",size:"39.9G",kb:40470732,used:31162464,fs:"ext4",label:"root",uuid:"3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44"},{name:"vda14",size:"4M",kb:4096},{name:"vda15",size:"106M",kb:106832,used:6186,fs:"vfat",uuid:"8C2A-41F0"}]},{name:"vdb",size:"100G",kb:104857600,parts:[{name:"vdb1",size:"100G",kb:102626232,used:18473720,fs:"ext4",label:"srv",uuid:"b71e4d0f-2c86-49a3-9d15-0f8e6a3b5c21"}]}]}function Rn(e,{admin:t=!1}={}){let n=e.vfs,s=e.now(),o=new Ie(e,{boot:Date.UTC(2026,9,8,3,2,6)});n.sys=e.sys=o,o.admin=t,o.disks=bs(),o.mounts=[{dev:"vda1",at:"/"},{dev:"vda15",at:"/boot/efi"},{dev:"vdb1",at:"/srv"}];for(let u of["vda","vda1","vda14","vda15","vdb","vdb1"])t&&n.put("/dev/"+u,{data:"",mode:432,group:"disk"});if(t&&n.put("/boot/efi",{type:"d",mode:448}),!t)return o;let r=(u,f,c={})=>n.put(u,{data:f,mtime:s-40*864e5,...c});for(let u of["cron","rsyslogd","logrotate"])r("/usr/sbin/"+u,Q+u,{bin:!0,mode:493});for(let u of["systemd-journald","systemd-networkd","systemd-resolved","systemd-logind","systemd-timesyncd"])r("/usr/lib/systemd/"+u,Q,{bin:!0,mode:493});r("/opt/harbour-sync/agent.py",`#!/usr/bin/env python3
# Harbour sync agent. Reads its settings from /etc/harbour-sync/sync.conf
`,{mode:493}),r("/usr/sbin/nologin",Q+"nologin",{bin:!0,mode:493}),r("/usr/bin/zsh",Q+"zsh",{bin:!0,mode:493}),r("/etc/logrotate.conf",`# see "man logrotate" for details
weekly
rotate 4
create
include /etc/logrotate.d
`),r("/etc/rsyslog.d/50-default.conf",`# Default rules for rsyslog. First match on the left, file on the right.
auth,authpriv.*			/var/log/auth.log
*.*;auth,authpriv.none		-/var/log/syslog
kern.*				-/var/log/kern.log
`);for(let u of[".bashrc",".profile",".bash_logout"])r("/etc/skel/"+u,n.tryGet("/home/learner/"+u)?.data??"");n.put("/etc/sudoers.d",{type:"d",mode:488}),r("/etc/sudoers.d/README",`# Files in this folder are read by sudo. File names with a dot or a ~ are skipped.
# Edit them with: visudo -f /etc/sudoers.d/NAME
`,{mode:288}),n.get("/etc/sudoers").data+=`
@includedir /etc/sudoers.d
`,n.put("/var/spool/cron/crontabs",{type:"d",mode:984,group:"crontab"}),n.put("/var/mail",{type:"d",mode:1533,group:"mail"}),n.put("/var/log/journal",{type:"d",group:"systemd-journal",mode:1517}),r("/etc/default/ssh",`# Default settings for the ssh service
SSHD_OPTS=
`),r("/etc/ssh/ssh_host_ed25519_key.pub",`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa("hk"+e.host).replace(/=/g,"").slice(0,22)}aQ7 root@${e.host}
`),e.users._groups.crontab=105,e.users._groups.mail=8,e.users._groups.disk=6,e.users._groups["systemd-journal"]=999;for(let[u,f]of Object.entries(e.users))u!=="_groups"&&["www-data","syslog","nobody"].includes(u)&&(f.shell="/usr/sbin/nologin");e.users.martin.shell="/bin/zsh",e.procs.add({pid:655,user:"systemd+",cmd:"/usr/lib/systemd/systemd-timesyncd",name:"systemd-timesyn",stat:"Ssl"});for(let[u,[f,c,p={}]]of Object.entries(ms)){r("/usr/lib/systemd/system/"+u,f,{mtime:Date.UTC(2026,3,8)});let h=864e5,g=Math.floor(s/h)*h;o.meta[u]={...p,last:{day:g,week:g-2*h,morning:g+6*36e5}[p.last]};let m=c||u.endsWith(".timer")||u.endsWith(".target")&&u!=="rescue.target",b=o.unit(u);if(o.state[u]={active:m?"active":"inactive",sub:m?u.endsWith(".timer")?"waiting":u.endsWith(".target")?"active":"running":"dead",pid:c||null,name:e.procs.get(c)?.name,since:m?o.boot+4e3+c%90*100:null,n:0,cmd:b.cfg.Service?.ExecStart?.at(-1)},c&&(e.procs.get(c).unit=u),c&&!gs.test(u)||u.endsWith(".timer"))for(let k of o.wants(b))n.put(`/etc/systemd/system/${k}.wants/${u}`,{type:"l",target:"/usr/lib/systemd/system/"+u,mtime:o.boot-9e8})}for(let u of e.procs.list)u.name==="nginx"&&(u.unit="nginx.service");let i={22:"ssh.service",80:"nginx.service",8712:"harbour-sync.service",53:"systemd-resolved.service"};for(let u of e.net.listen)u.unit=i[u.port];o.sshd=Se(n),o.sshd.port=String(o.sshd.port);let a=n.tryGet("/var/log/syslog")?.data??"",d=n.tryGet("/var/log/auth.log")?.data??"";o.seed(d),o.seed(a);let l=(u,f,c=6)=>o.log("kernel",f,{t:o.boot+u,pri:c,quiet:!0,fac:"kern"});l(-6e3,"Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC"),l(-5900,"Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro quiet"),l(-5e3,"Memory: 4001280K/4193784K available"),l(-4200,"virtio_blk virtio2: [vda] 83886080 512-byte logical blocks (42.9 GB/40.0 GiB)"),l(-4100,"virtio_blk virtio3: [vdb] 209715200 512-byte logical blocks (107 GB/100 GiB)"),l(-3e3,"EXT4-fs (vda1): mounted filesystem 3f0c8a52 ro with ordered data mode"),l(-900,"EXT4-fs (vdb1): mounted filesystem b71e4d0f r/w with ordered data mode"),l(-200,"virtio_net virtio0 eth0: renamed from ens3");for(let u of["systemd-journald","rsyslog","cron","ssh","nginx","harbour-sync"])o.log("systemd",`Started ${u}.service - ${o.desc(u+".service")}.`,{t:o.boot+4e3,pid:1,unit:u+".service",quiet:!0});return o.log("sshd","Server listening on 0.0.0.0 port 22.",{t:o.boot+4100,pid:802,quiet:!0}),o.sort(),o}var ft=e=>{let t=/^(\d+(?:\.\d+)?)\s*(s|m|h|d)$/.exec(String(e??"0s"));return t?t[1]*{s:1e3,m:6e4,h:36e5,d:864e5}[t[2]]:0},ys=e=>{let t=/^([\d.]+)([KMG])$/.exec(e);return Math.round(t[1]*{K:1024,M:1048576,G:1073741824}[t[2]])},An=e=>e.replace(/\/[^/]*$/,"");function On(e,t){let n=e.sys,s=e.vfs,o={vfs:s,sh:{users:e.users,now:e.now}};for(let[i,a]of Object.entries(t.groups??{}))e.users._groups[i]=a,ne(o,i);for(let[i,a]of Object.entries(t.users??{})){if(a===null){let l=e.users[i]?.groups??[];delete e.users[i],oe(o,i),l.forEach(u=>ne(o,u));continue}let d=e.users[i];d?Object.assign(d,a,{groups:[...new Set([d.group,...a.groups??d.groups.slice(1)])]}):(e.users._groups[i]??=a.uid,e.users[i]={gid:a.uid,group:i,home:"/home/"+i,shell:"/bin/bash",gecos:"",password:null,last:20380,...a,groups:[i,...a.groups??[]]},a.home!=="/nonexistent"&&!a.nohome&&s.put(e.users[i].home,{type:"d",owner:i,mode:488,mtime:e.now()-9e8})),ne(o,i);for(let l of e.users[i].groups)ne(o,l);oe(o,i)}for(let i of t.files??[])i.size&&(s.get(i.path).fake=ys(i.size));if(!n.admin)return;n.reload(),e.sys.rules=[],n.loadRules(),n.sshd=Se(s);for(let i of t.disks??[])n.disks.push({parts:[],...i}),s.put("/dev/"+i.name,{data:"",mode:432,group:"disk"});t.used&&(n.disks[0].parts[0].used=t.used),t.inodes&&(n.inodes=t.inodes);for(let[i,a]of Object.entries(t.crontabs??{}))s.put("/var/spool/cron/crontabs/"+i,{data:a,owner:i,group:"crontab",mode:384,mtime:e.now()-9e8});for(let i of t.journal??[])n.log(i.id,i.msg,{t:i.at?Date.parse(i.at+"Z"):e.now()-ft(i.ago),pri:i.pri??6,pid:i.pid,unit:i.unit&&te(i.unit),boot:i.boot??0,quiet:!0});let r=[];for(let i of t.services??[]){let a=te(i.unit);n.meta[a]={...n.meta[a]??{},...i};let d=n.unit(a);if(i.http&&Object.assign(e.net.http,Object.fromEntries(Object.entries(i.http).map(([u,f])=>[u,typeof f=="string"?{body:f,type:"text/plain"}:f]))),i.enabled)for(let u of n.wants(d))s.put(`/etc/systemd/system/${u}.wants/${a}`,{type:"l",target:n.file(a).path,mtime:e.now()-8e8});if(i.enabled===!1)for(let u of n.wants(d)){let f=`/etc/systemd/system/${u}.wants/${a}`;s.tryGet(f,{follow:!1})&&s.remove(f,null)}let l=n.val(d,"Service","ExecStart");if(i.state==="inactive"&&n.isActive(a)){let u=n.journal.length;n.stop(a),n.journal.length=u,n.st(a).since=e.now()-ft(i.since??"2h")}if(i.state==="active"&&!n.isActive(a)&&(a.endsWith(".timer")?n.set(a,"active","waiting"):n.run(a,d,l,i.id??l.split(/\s+/)[0].split("/").pop()),n.st(a).since=e.now()-ft(i.since??"3d"),n.log("systemd",`Started ${a} - ${n.desc(a)}.`,{t:n.st(a).since,pid:1,unit:a,quiet:!0})),i.state==="failed"){if(n.isActive(a)){let p=n.journal.length;n.stop(a),n.journal.length=p}let u=new Set(n.journal),f=s.tryGet("/var/log/syslog"),c=f?.data;r.push(n.start(a).then(()=>{let p=ft(i.since??"2h");f&&(f.data=c);for(let h of n.journal)u.has(h)||(h.t-=p);n.st(a).since-=p,n.st(a).n=0,n.sort()}))}}for(let i of t.copies??[]){let a=new Map;for(let d of i.to)for(let l of s.descend(i.from,null)){let u=l.path.slice(i.from.length);if((i.skip??[]).some(c=>u.startsWith(c)))continue;let f=d+u;if(l.node.t==="d"){s.put(f,{type:"d",owner:l.node.u,group:l.node.g,mode:l.node.mode,mtime:l.node.m});continue}if(a.has(u)){let c=a.get(u);c.links++,s.get(An(f)).c.set(f.split("/").pop(),c)}else a.set(u,s.put(f,{data:l.node.data,bin:l.node.bin,owner:l.node.u,group:l.node.g,mode:l.node.mode,mtime:l.node.m}))}}for(let i of t.removed??[]){let a=s.get(i);a.links>1&&a.links--,s.get(An(i)).c.delete(i.split("/").pop())}if(t.pkgs){n.pkgs={};for(let[i,a]of Object.entries(t.pkgs)){n.pkgs[i]={st:"ii",ver:"1.0",d:i,...a},n.pkgs[i].st!=="ii"&&(e.missing2=[...e.missing2??[],i]);for(let[d,l]of Object.entries(a.conf??{}))n.pkgs[i].st!=="un"&&!s.tryGet(d)&&s.put(d,{data:l});for(let d of a.files??[])n.pkgs[i].st==="ii"&&!s.tryGet(d)?s.put(d,{data:Q+i,bin:!0,mode:493}):n.pkgs[i].st!=="ii"&&s.tryGet(d)&&s.remove(d,null)}}if(t.net){e.net.up.push(...t.net.up??[]),Object.assign(n,structuredClone(t.net));for(let i of n.nics)i.up??=!0}t.lvm&&(n.lvm=structuredClone(t.lvm));for(let i of n.lvm?.lv??[])i.uuid??="5c3e1a72-0b4d-4f6e-9a18-"+(i.name+"cafe0123456").replace(/[^0-9a-f]/g,"0").slice(0,12).padEnd(12,"0"),s.put(`/dev/${i.vg}/${i.name}`,{data:"",mode:432,group:"disk"});for(let[i,a]of Object.entries(t.mounts??{})){s.exists(a)||s.put(a,{type:"d"});let d=s.get(a),l=d.c;if(!_e(s,n,i,a))for(let[f,c]of l)d.c.set(f,c)}if(t.perf&&(n.perf=!0,Object.assign(n,t.perf)),t.auditlog&&Tn(s),t.emergency){n.emergency=!0;for(let i of Object.keys(n.state))if(n.isActive(i)&&i.endsWith(".service")&&!/journald|networkd|resolved|logind|dbus|timesyncd/.test(i)){let a=n.journal.length;n.stop(i),n.journal.length=a,Object.assign(n.st(i),{since:null,exit:null,lastPid:null,cmd:void 0})}}for(let i of t.holds??[]){let a=s.tryGet(i.path);n.open.push({unit:i.unit,pid:i.pid,path:i.path,node:a})}n.sort(),e.ready=Promise.all(r)}var re=Date.UTC(2026,10,18,9,14,6);function We(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var Y=(e,t)=>t[Math.floor(e()*t.length)],Mn=(e,t)=>{let n=e()*t.reduce((s,o)=>s+o[1],0);for(let[s,o]of t)if((n-=o)<=0)return s;return t[0][0]},Ue=e=>U("%b %e %H:%M:%S",e);function $s(e,{compromised:t=!1}={}){let n=We(77),s=[],o=re-3*864e5-5e6,r=38110,i=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],a=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let d=0;d<412&&(o+=6e4*(.4+n()*20)*(n()<.7?.25:2.2),!(o>re-9e5));d++){r+=1+Math.floor(n()*5);let l=(f,c)=>s.push(`${Ue(o)} ${e} ${f} ${c}`),u=n();if(u<.66){let f=Mn(n,i),c=Y(n,a),p=32768+Math.floor(n()*28e3),h=["root","deploy"].includes(c);h||l(`sshd[${r}]:`,`Invalid user ${c} from ${f} port ${p}`),l(`sshd[${r}]:`,`Failed password for ${h?"":"invalid user "}${c} from ${f} port ${p} ssh2`),n()<.4&&l(`sshd[${r}]:`,`Connection closed by ${h?"authenticating":"invalid"} user ${c} ${f} port ${p} [preauth]`)}else if(u<.84)l(`CRON[${r}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),l(`CRON[${r}]:`,"pam_unix(cron:session): session closed for user root");else if(u<.93){let f=Y(n,["ops","ops","paige","martin"]),c={ops:"10.20.4.8",paige:"10.20.4.52",martin:"10.20.4.66"}[f];l(`sshd[${r}]:`,`Accepted publickey for ${f} from ${c} port ${4e4+Math.floor(n()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),l(`sshd[${r}]:`,`pam_unix(sshd:session): session opened for user ${f}(uid=${{ops:1001,paige:1002,martin:1003}[f]}) by ${f}(uid=0)`)}else l("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${Y(n,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let d=Date.UTC(2026,10,18,2,0,0),l=s.filter(p=>Date.parse(p.slice(0,15)+" 2026 UTC")>=d),u=s.slice(0,s.length-l.length),f=[],c=d;for(let p=0;p<38;p++)c+=2e3+Math.floor(n()*4e3),f.push(`${Ue(c)} ${e} sshd[${40100+p}]: Failed password for deploy from 198.51.100.201 port ${50100+p*7} ssh2`);return c+=3e3,f.push(`${Ue(c)} ${e} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${Ue(c)} ${e} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${Ue(c+156e4)} ${e} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...u,...f,...l].join(`
`)+`
`}return s.join(`
`)+`
`}function Nn(e,t=1,n=340,s=5){let o=We(s),r=[],i=re-t*864e5,a=(t*864e5-6e5)/n,d=[["systemd[1]:",()=>`Started ${Y(o,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${Y(o,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>Y(o,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>Y(o,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>Y(o,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let l=0;l<n;l++){i+=a*(.3+o()*1.4);let u=Mn(o,d.map(f=>[f,f[2]]));r.push(`${Ue(Math.min(i,re-4e3))} ${e} ${u[0].replace("41000",41e3+l)} ${u[1]()}`)}return r.join(`
`)+`
`}function vs({compromised:e=!1,n:t=640}={}){let n=We(21),s=[],o=re-864e5,r=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],i=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],a=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],d=(l,u,f,c,p)=>s.push([o,`${l} - - [${U("%d/%b/%Y:%H:%M:%S %z",o)}] "${u} HTTP/1.1" ${f} ${c} "-" "${p}"`]);for(let l=0;l<t&&(o+=864e5/t*(.2+n()*1.6),!(o>re-6e4));l++)if(n()<.12)d(Y(n,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+Y(n,i),404,162,Y(n,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let u=Y(n,r),f=n()<.025;d("10.20."+Y(n,[4,4,6,9])+"."+(20+Math.floor(n()*60)),(u[0]==="/login"&&n()<.5?"POST ":"GET ")+u[0],f?500:u[1],f?580:u[2],Y(n,a))}if(e){let l=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[u,f,c,p,h,g]of l)o=Date.UTC(2026,10,18,u,f,c),d("198.51.100.201",p,h,g,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");s.sort((u,f)=>u[0]-f[0])}return s.map(l=>l[1]).join(`
`)+`
`}var po=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+Ae(900,3)+"\0\0\0\0IEND®B`",ho=(e=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+Ae(e,t)+"ÿÙ",mo=(e="Harbourline Logistics")=>`%PDF-1.7
%âãÏÓ
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
4 0 obj
<< /Title (${e}) /Producer (DocWriter 11) >>
endobj
`+Ae(700,9)+`
startxref
1184
%%EOF
`,Ae=(e,t)=>{let n=We(t),s="";for(let o=0;o<e;o++)s+=String.fromCharCode(Math.floor(n()*256));return s};function ws(){let e=(t,n,s,o=[],r=null,i="")=>({uid:t,gid:t,group:n,groups:[n,...o],home:s,password:r,gecos:i});return{root:e(0,"root","/root",[],null,"root"),learner:e(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:e(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),paige:e(1002,"paige","/home/paige",["analysts"],null,"Paige Riley"),martin:e(1003,"martin","/home/martin",["analysts"],null,"Martin Olson"),deploy:e(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":e(33,"www-data","/var/www",[],null,"www-data"),syslog:e(104,"syslog","/nonexistent",["adm"],null,""),nobody:e(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,paige:1002,martin:1003,deploy:1004,syslog:104,nogroup:65534}}}var Bt=`# ~/.bashrc: executed by bash for non-login shells.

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
`;function ks({host:e="files01",ip:t="10.20.4.17",missing:n=[],compromised:s=!1,admin:o=!1,clock:r,remotes:i}={}){let a=performance.now(),d=r??{t:0,t0:a},l=()=>re+(performance.now()-d.t0)+d.t,u=new ht({now:l}),f=ws(),c=(x,$=10,w=12)=>Math.min(re-54e4,re-x*864e5+($-9)*36e5+(w-14)*6e4),p=(x,$,w={})=>u.put(x,{data:$,mtime:w.mtime??c(w.d??40),...w}),h=(x,$={})=>u.put(x,{type:"d",mtime:c($.d??60),...$});for(let x of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])h(x);h("/tmp",{mode:1023,d:0}),h("/var/tmp",{mode:1023}),h("/root",{mode:448}),u.put("/bin",{type:"l",target:"usr/bin",mtime:c(60)}),u.put("/sbin",{type:"l",target:"usr/sbin",mtime:c(60)}),u.put("/lib",{type:"l",target:"usr/lib",mtime:c(60)}),Mt(u,n,gt),p("/usr/bin/bash",Q+"bash",{bin:!0,mode:493}),u.put("/usr/bin/sh",{type:"l",target:"dash",mtime:c(60)}),p("/usr/bin/dash",Q+"dash",{bin:!0,mode:493}),p("/usr/bin/python3",Q+"python3",{bin:!0,mode:493}),p("/usr/sbin/sshd",Q,{bin:!0,mode:493}),p("/usr/sbin/nginx",Q,{bin:!0,mode:493}),p("/dev/null","",{mode:438}),p("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),p("/proc/cpuinfo",[0,1,2,3].map(x=>`processor	: ${x}
model name	: Virtual CPU @ 2.60GHz
cpu MHz		: 2593.906
cache size	: 32768 KB
cpu cores	: 2

`).join("")),p("/proc/meminfo",`MemTotal:        4001280 kB
MemFree:         1914260 kB
MemAvailable:    2817860 kB
Buffers:          118204 kB
Cached:          1021112 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
`),p("/proc/uptime",`3564720.11 13892110.42
`);let g=["root","daemon","bin","sys","www-data","nobody","syslog","sshd","ops","learner","paige","martin","deploy"];p("/etc/passwd",`root:x:0:0:root:/root:/bin/bash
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
`),p("/etc/group",`root:x:0:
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
`),p("/etc/shadow",g.map(x=>`${x}:${["root","learner","ops","paige","martin","deploy"].includes(x)?"$y$j9T$simulatedhash$"+btoa(x+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
`)+`
`,{mode:416,group:"shadow"}),p("/etc/sudoers",`Defaults	env_reset
Defaults	mail_badpass
root	ALL=(ALL:ALL) ALL
%sudo	ALL=(ALL:ALL) ALL
`,{mode:288}),p("/etc/hostname",e+`
`),p("/etc/hosts",`127.0.0.1 localhost
127.0.1.1 ${e}.harbourline.lab ${e}
10.20.4.17 files01.harbourline.lab files01
10.20.4.20 web01.harbourline.lab web01
10.20.4.60 backup01.harbourline.lab backup01
`),p("/etc/os-release",`PRETTY_NAME="Ubuntu 24.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.1 LTS (Noble Numbat)"
ID=ubuntu
ID_LIKE=debian
`),p("/etc/resolv.conf",`nameserver 127.0.0.53
search harbourline.lab
`),p("/etc/fstab",`# <file system> <mount point> <type> <options> <dump> <pass>
/dev/vda1  /          ext4  defaults  0 1
/dev/vda15 /boot/efi  vfat  umask=0077 0 1
/dev/vdb1  /srv       ext4  defaults  0 2
`),p("/etc/timezone",`Etc/UTC
`),p("/etc/shells",`/bin/sh
/bin/bash
/usr/bin/bash
/bin/zsh
`),p("/etc/motd",`
  Harbourline Logistics. Authorised users only. Activity is logged.

`),p("/etc/crontab",`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
25 6  * * *  root  run-parts --report /etc/cron.daily
*/10 * * * * root  /opt/harbour-sync/bin/sync.sh
`),p("/etc/profile",`# system-wide .profile
PATH="/usr/local/bin:/usr/bin:/bin"
export PATH
`),p("/etc/bash.bashrc",`# system-wide .bashrc
`),p("/etc/ssh/sshd_config",`# This is the sshd server system-wide configuration file.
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
`),p("/etc/nginx/nginx.conf",`user www-data;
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
`),p("/etc/nginx/sites-available/intranet",`server {
    listen 80;
    server_name intranet.harbourline.lab;
    root /srv/www/intranet;
    index index.html;
}
`),u.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:c(33)}),p("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),p("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let x of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])h("/etc/"+x);u.get("/etc/ssl/private").mode=456,p("/var/log/auth.log",$s(e,{compromised:s}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:re-9e5}),p("/var/log/syslog",Nn(e),{owner:"syslog",group:"adm",mode:416,mtime:re-4e3}),p("/var/log/syslog.1",Nn(e,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),p("/var/log/nginx/access.log",vs({compromised:s}),{owner:"www-data",group:"adm",mode:416,mtime:re-6e4}),p("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
2026/11/18 07:41:55 [error] 936#936: *9034 upstream timed out (110: Connection timed out) while reading response header from upstream, client: 10.20.6.44
`,{owner:"www-data",group:"adm",mode:416,d:0}),p("/var/log/dpkg.log",`2026-11-02 06:12:41 upgrade curl:amd64 8.5.0-2.3 8.5.0-2.4
2026-11-02 06:12:42 status installed curl:amd64 8.5.0-2.4
`,{d:16}),p("/var/log/wtmp",Ae(384,8),{bin:!0,d:0,group:"adm",mode:436}),p("/var/log/btmp",Ae(768,12),{bin:!0,d:0,mode:432,group:"adm"}),p("/opt/harbour-sync/README.md",`# harbour-sync

Pulls shipping manifests from the depots every ten minutes.

Owner: ops@harbourline.lab
Config: /etc/harbour-sync/sync.conf
`,{d:120}),p("/opt/harbour-sync/bin/sync.sh",`#!/bin/bash
# Pull manifests from every depot listed in the config.
source /etc/harbour-sync/sync.conf
for depot in north south east; do
    echo "syncing $depot"
done
`,{mode:493,d:44}),p("/opt/harbour-sync/VERSION",`2.8.1
`,{d:44}),p("/etc/harbour-sync/sync.conf",`# harbour-sync configuration
DEPOTS="north south east"
INTERVAL=600
LOG_LEVEL=info
API_URL=http://api.harbourline.lab/v2
API_USER=svc-sync
API_PASSWORD=Cr4ne-Lantern-19
`,{d:44}),p("/srv/www/intranet/index.html",`<!doctype html>
<html>
<head><title>Harbourline intranet</title></head>
<body>
<h1>Good morning, Harbourline</h1>
<p>Next sailing: 14:20, berth 4.</p>
</body>
</html>
`,{owner:"deploy",group:"www-data",d:12}),p("/srv/www/intranet/static/app.css",`body { font-family: sans-serif; margin: 2rem; }
`,{owner:"deploy",group:"www-data",d:30}),p("/srv/www/intranet/static/logo.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 8h10L8 10H2z"/></svg>
`,{owner:"deploy",group:"www-data",d:90}),h("/srv/share",{group:"analysts",mode:1533}),p("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"paige",group:"analysts",d:21}),p("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let x=We(9),$="";for(let w=0;w<60;w++)$+=`${8800+w},${Y(x,["north","south","east","north"])},HLXU${1e5+Math.floor(x()*899999)},${900+Math.floor(x()*21e3)},${Y(x,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(w/4)).padStart(2,"0")}
`;return $})(),{owner:"paige",group:"analysts",mode:436,d:3}),p("/var/backups/passwd.bak",u.get("/etc/passwd").data,{mode:384,d:1}),p("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let m={owner:"learner"};h("/home/learner",{...m,mode:488,d:0}),p("/home/learner/.bashrc",Bt,{...m,d:40}),p("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
if [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi
`,{...m,d:40}),p("/home/learner/.bash_logout",`# ~/.bash_logout
`,{...m,d:40}),p("/home/learner/welcome.txt",`Welcome to ${e}, a server at Harbourline Logistics.

This is your account for the Linux 101 labs. Nothing here is real,
so you cannot break anything that matters. Try things.

Your password for sudo is: shellschool

Lost? Type "man" and a command name, or open the Command Guide.
`,{...m,d:2}),p("/home/learner/notes.txt",`things to remember
------------------
- tab completes names
- up arrow brings back the last command
- ctrl+c stops whatever is running
- q leaves the manual
`,{...m,d:2});for(let x of["Documents","Downloads","Pictures"])h("/home/learner/"+x,{...m,d:3});p("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...m,d:5}),p("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...m,d:5}),p("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...m,d:1});for(let[x,$]of[["ops",488],["paige",493],["martin",448],["deploy",488]])h("/home/"+x,{owner:x,mode:$,d:6}),p(`/home/${x}/.bashrc`,Bt,{owner:x});p("/home/paige/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"paige",d:2}),p("/home/paige/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"paige",mode:384,d:1}),p("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),p("/root/.bashrc",Bt),p("/root/README",`You are root. Read twice, type once.
`,{d:100});let b=new it([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),k={"http://intranet.harbourline.lab/":{body:u.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://coffee.harbourline.lab/":{status:418,type:"text/plain",body:`I'm a teapot, short and stout.
Try the kitchen on floor 2.
`},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},v={ip:t,domain:"harbourline.lab",http:k,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","coffee.harbourline.lab":"10.20.4.25",coffee:"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(e!=="backup01"){let x=new ht({now:l});for(let $ of["/usr","/etc","/home","/tmp","/var","/backups"])x.put($,{type:"d",mtime:c(90)});Mt(x,[],gt),x.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:c(3)}),x.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:c(3)}),x.put("/etc/hostname",{data:`backup01
`}),x.put("/etc/passwd",{data:u.get("/etc/passwd").data});for(let $=1;$<=5;$++)x.put(`/backups/files01-2026-11-${12+$}.tar.gz`,{data:"\b\0"+Ae(2e3+$*77,40+$),bin:!0,mtime:c(6-$,3,0)});x.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:c(1,3,5)}),v.remote={"backup01.harbourline.lab":{host:"backup01",vfs:x,users:{learner:f.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:x,users:{learner:f.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}let T={vfs:u,users:f,procs:b,net:v,now:l,host:e,skip:x=>{d.t+=x}};Rn(T,{admin:o});let E=x=>"SHA256:"+btoa(x+"harbourline-host-key-0123456789").replace(/[=+/]/g,"x").slice(0,43);v.self={host:e,vfs:u,users:f,procs:b,net:v,sys:T.sys,fingerprint:E(e)};for(let[x,$]of Object.entries(i??{})){let w=xs({...$,world:{admin:!0,...$.world,host:x,ip:$.ip,clock:d}}),A={host:x,vfs:w.vfs,users:w.users,procs:w.procs,net:w.net,sys:w.sys,via:$.via,fingerprint:E(x),hostkey:$.hostkey,ready:w.ready};w.net.self=A,v.remote[x]=A,v.remote[x+".harbourline.lab"]=A,v.dns[x]=v.dns[x+".harbourline.lab"]=$.ip,v.up.push($.ip)}return T}function xs(e){let t=ks({...e.world??{},remotes:e.remotes}),n=e.user??"learner";for(let[s,o]of Object.entries(e.users??{}))o&&!t.users[s]&&(t.users[s]={...o,groups:[s],group:s,home:o.home??"/home/"+s});for(let s of e.files??[])s.link?t.vfs.put(s.path,{type:"l",target:s.link,owner:s.owner??n}):t.vfs.put(s.path,{type:s.dir?"d":"f",bin:s.binary||void 0,data:s.b64?atob(s.b64):s.binary?s.content.replace(/%NOISE(\d*)%/g,(o,r)=>Ae(300,+r||1)):s.content??"",owner:s.owner??n,group:s.group,mode:s.mode?parseInt(s.mode,8):void 0,mtime:t.now()-(s.age??1)*864e5});for(let s of e.procs??[])t.procs.add(s);e.conns&&(t.net.conns=e.conns);for(let s of Object.keys(e.users??{}))if(e.users[s]&&!e.users[s].keep){let o=t.users[s];o&&o.uid===e.users[s].uid&&!t.users._groups[s]&&delete t.users[s]}return On(t,e),t.missing=t.missing2,t}export{it as a,Pe as b,$t as c,De as d,jn as e,vt as f,Ln as g,te as h,kt as i,xt as j,qn as k,st as l,Fe as m,re as n,We as o,po as p,ho as q,mo as r,Ae as s,ks as t,xs as u};
