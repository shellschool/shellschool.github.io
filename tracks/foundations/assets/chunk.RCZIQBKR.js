import{b as k,c as w}from"./chunk.EPYI7F2C.js";import{b as M}from"./chunk.K36XF645.js";import{c as K,f as le,l as de,m as R,n as A}from"./chunk.BSJCNOG3.js";import{i as O,j as C}from"./chunk.SKSJMR27.js";var ne=864e5,I=6e4,P=e=>{let t=Math.max(0,Math.round(e/1e3));if(t<60)return t+"s ago";let i=Math.floor(t/60);if(i<60)return`${i}min${t%60&&i<10?` ${t%60}s`:""} ago`;let s=Math.floor(i/60);if(s<24)return`${s}h${i%60?` ${i%60}min`:""} ago`;let n=Math.floor(s/24);return n<7?`${n} day${n>1?"s":""} ago`:n<31?`${Math.floor(n/7)} week${n>=14?"s":""} ${n%7} days ago`:`${Math.floor(n/30)} month${n>=60?"s":""} ${n%30} days ago`},Y=["emerg","alert","crit","err","warning","notice","info","debug"],ye=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],we=["sun","mon","tue","wed","thu","fri","sat"],re={"@hourly":"0 * * * *","@daily":"0 0 * * *","@midnight":"0 0 * * *","@weekly":"0 0 * * 0","@monthly":"0 0 1 * *","@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *"},be=[["minute",0,59],["hour",0,23],["day-of-month",1,31],["month",1,12,ye,1],["day-of-week",0,7,we,0]];function V(e){let t=(re[e.trim()]??e).trim().split(/\s+/);if(t.length!==5)return{error:"bad number of fields",field:Math.min(t.length,5)};let i=[],s=[];for(let n=0;n<5;n++){let[r,o,l,f,d]=be[n],m=new Set,$=p=>{let v=f?.indexOf(p.toLowerCase())??-1;return v>=0?v+d:/^\d+$/.test(p)?+p:NaN};for(let p of t[n].split(",")){let v=/^(\*|[a-z\d]+(?:-[a-z\d]+)?)(?:\/(\d+))?$/i.exec(p);if(!v)return{error:"bad "+r,field:n};let a=o,u=l;if(v[1]!=="*"){let[h,S]=v[1].split("-");a=$(h),u=S!==void 0?$(S):v[2]?l:a}let c=v[2]?+v[2]:1;if(!(a>=o&&u<=l&&a<=u&&c>0))return{error:"bad "+r,field:n};for(let h=a;h<=u;h+=c)m.add(n===4?h%7:h)}i.push(m),s.push(t[n][0]==="*")}return{f:i,star:s}}function xe(e,t){let i=new Date(t);if(!e.f[0].has(i.getUTCMinutes())||!e.f[1].has(i.getUTCHours())||!e.f[3].has(i.getUTCMonth()+1))return!1;let s=e.f[2].has(i.getUTCDate()),n=e.f[4].has(i.getUTCDay());return e.star[2]||e.star[4]?s&&n:s||n}function oe(e,t,i=1){let s=typeof e=="string"?V(e):e;if(s.error)return[];let n=[],r=Math.floor(t/I)*I+I,o=r+366*5*ne;for(;n.length<i&&r<o;){let l=new Date(r);if(!s.f[3].has(l.getUTCMonth()+1)){r=Date.UTC(l.getUTCFullYear(),l.getUTCMonth()+1,1);continue}let f=s.f[2].has(l.getUTCDate()),d=s.f[4].has(l.getUTCDay());if(!(s.star[2]||s.star[4]?f&&d:f||d)){r=Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate()+1);continue}if(!s.f[1].has(l.getUTCHours())){r=Math.floor(r/36e5)*36e5+36e5;continue}s.f[0].has(l.getUTCMinutes())&&n.push(r),r+=I}return n}function X(e,{system:t=!1}={}){let i=[],s={},n=[];return e.split(`
`).forEach((r,o)=>{let l=r.trim();if(!l||l[0]==="#")return;let f;if(f=/^([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(l)){s[f[1]]=f[2].replace(/^["']|["']$/g,"");return}let d=l.split(/\s+/),m=l[0]==="@",$=m?1:5,p=d.slice(0,$).join(" ");if(m&&d[0]!=="@reboot"&&!re[d[0]]){n.push([o+1,"bad time specifier"]);return}if(!m||re[d[0]]){let c=V(d.length<$?p+" x":p);if(c.error){n.push([o+1,c.error==="bad number of fields"?"bad command":c.error]);return}}let v=l.replace(new RegExp(`^(?:\\S+\\s+){${$-1}}\\S+\\s*`),""),a=null,u=v;if(t){let c=/^(\S+)\s+(.*)$/.exec(v);if(!c){n.push([o+1,"bad username"]);return}a=c[1],u=c[2]}if(!u){n.push([o+1,"bad command"]);return}i.push({expr:p,user:a,cmd:u,line:o+1,vars:{...s}})}),{jobs:i,vars:s,errors:n}}function Z(e){let t={minutely:"* * * * *",hourly:"0 * * * *",daily:"0 0 * * *",weekly:"0 0 * * 1",monthly:"0 0 1 * *",yearly:"0 0 1 1 *"};if(t[e])return t[e];let i=/^(?:([A-Za-z]{3}(?:(?:\.\.|,|-)[A-Za-z]{3})*)\s+)?(?:(\*|\d{4})-(\*|\d{1,2})-(\*|\d{1,2})\s*)?(?:(\*|[\d,/*.]+):(\*|[\d,/*.]+)(?::(\d+))?)?$/.exec(e.trim());if(!i||!e.trim())return null;let s=(r,o)=>r==null?null:r.replace(/\.\./g,"-").replace(/^0+(?=\d)/,"").replace(/^(\d+)\/(\d+)$/,(l,f,d)=>+f===o?`*/${d}`:`${f}/${d}`),n=[s(i[6],0)??"0",s(i[5],0)??"0",s(i[4],1)??"*",s(i[3],1)??"*",(i[1]??"*").replace(/\.\./g,"-")].join(" ");return V(n).error?null:n}function Se(e){let t={},i=null,s="";for(let n of e.split(`
`)){let r=s+n;if(/\\$/.test(r)&&!/^\s*[#;]/.test(r)){s=r.slice(0,-1)+" ";continue}if(s="",r=r.trim(),!r||/^[#;]/.test(r))continue;let o;if(o=/^\[(.+)\]$/.exec(r)){i=t[o[1]]??={};continue}if(!i||!(o=/^([^=]+?)\s*=\s*(.*)$/.exec(r))){(t._bad??=[]).push(r);continue}o[2]===""?i[o[1]]=[]:(i[o[1]]??=[]).push(o[2])}return t}var ue=["/etc/systemd/system","/run/systemd/system","/usr/lib/systemd/system"],L=e=>/\.(service|timer|target|socket|mount|slice|scope)$/.test(e)?e:e+".service",se=e=>{let t=/^(\d+)([KMG])$/.exec(e??"");return t?t[1]*{K:1,M:1024,G:1048576}[t[2]]:1/0},ke={sshd:"ssh.service",CRON:"cron.service",cron:"cron.service",systemd:"init.scope","systemd-logind":"systemd-logind.service",rsyslogd:"rsyslog.service"},ie=class{constructor(t,{boot:i}){Object.assign(this,{w:t,vfs:t.vfs,users:t.users,procs:t.procs,net:t.net,now:t.now,host:t.host,boot:i}),this.journal=[],this.state={},this.loaded={},this.meta={},this.note=()=>{},this.at=[],this.open=[],this.gone=[],this.last=t.now(),this.mail=!0,this.rules=[],this.busy=!1,this.ran={},this.procs.on((s,n)=>{s==="exit"&&this.died(n)}),this.vfs.on((s,n)=>{if(s==="remove")for(let r of this.open)!r.dead&&(r.path===n||r.path.startsWith(n+"/"))&&(r.dead=!0,this.gone.push(r))})}log(t,i,{pri:s=6,pid:n=null,unit:r,t:o=this.now(),boot:l=0,fac:f="daemon",quiet:d}={}){let m={t:o,id:t,msg:i,pri:s,pid:n,unit:r??ke[t]??(this.state[t+".service"]?t+".service":t==="kernel"?null:"init.scope"),boot:l,fac:f};if(this.journal.push(m),d)return m;if(this.isActive("rsyslog.service")){let $=`${M("%b %e %H:%M:%S",o)} ${this.host} ${t}${n?`[${n}]`:""}: ${i}
`,p=(a,u="syslog")=>{let c=this.vfs.tryGet(a);c?(c.data+=$,c.m=o):this.vfs.exists(a.replace(/\/[^/]+$/,""))&&this.vfs.put(a,{data:$,owner:u,group:"adm",mode:416,mtime:o})},v=!1;for(let[a,u,c]of this.rules)if((a==="*"||a===f)&&(u==="*"||s<=Y.indexOf(u))){if(c==="stop"||c==="~"){v=!0;break}p(c)}v||p(f.startsWith("auth")?"/var/log/auth.log":f==="kern"?"/var/log/kern.log":"/var/log/syslog")}return this.onlog?.(m),m}seed(t,i=2026){for(let s of t.split(`
`)){let n=/^(\w{3} [ \d]\d \d\d:\d\d:\d\d) \S+ ([^\s:[]+)(?:\[(\d+)\])?: (.*)$/.exec(s);if(!n)continue;let r=/\bERROR\b|\[error\]|error:/.test(n[4])?3:/\bWARN|Failed password|Invalid user|BLOCK/.test(n[4])?4:6;this.log(n[2],n[4],{t:Date.parse(`${n[1]} ${i} UTC`),pid:n[3]?+n[3]:null,pri:r,quiet:!0,fac:n[2]==="kernel"?"kern":"daemon"})}this.sort()}sort(){this.journal.sort((t,i)=>t.boot-i.boot||t.t-i.t)}loadRules(){this.rules=[];let t=this.vfs.tryGet("/etc/rsyslog.d");for(let i of[...t?.c.keys()??[]].sort())if(i.endsWith(".conf"))for(let s of t.c.get(i).data?.split(`
`)??[]){let n=/^\s*([\w*]+)\.(\w+|\*)\s+(?:-?(\/\S+)|(stop|~))\s*$/.exec(s);n&&!/^(\*|kern|auth|mail|authpriv|daemon)$/.test(n[1])?this.rules.push([n[1],n[2],n[3]??n[4]]):/^\s*&\s*(stop|~)/.test(s)&&this.rules.length&&this.rules.push([...this.rules.at(-1).slice(0,2),"stop"])}}file(t){for(let i of ue){let s=`${i}/${t}`,n=this.vfs.tryGet(s,{follow:!1});if(n)return{path:s,masked:n.t==="l"&&n.target==="/dev/null",node:n.t==="l"?this.vfs.tryGet(s):n}}return null}drops(t){return[...this.vfs.tryGet(`/etc/systemd/system/${t}.d`)?.c?.entries()??[]].filter(([s])=>s.endsWith(".conf")).sort().map(([s,n])=>[`/etc/systemd/system/${t}.d/${s}`,n.data])}disk(t){let i=this.file(t);return!i||!i.masked&&!i.node?null:[i.masked?"":i.node.data,...this.drops(t).map(s=>s[1])].join(`
`)}unit(t){let i=this.loaded[t];if(!i){let s=this.file(t);if(!s||!s.masked&&!s.node)return null;let n=this.disk(t);i=this.loaded[t]={name:t,path:s.path,masked:s.masked,text:n,cfg:Se(n),drops:this.drops(t).map(r=>r[0])}}return i}stale(t){return this.loaded[t]&&this.disk(t)!==this.loaded[t].text}reload(){this.loaded={}}val(t,i,s,n=""){return t?.cfg[i]?.[s]?.at(-1)??n}names(){let t=new Set;for(let i of ue)for(let s of this.vfs.tryGet(i)?.c.keys()??[])/\.(service|timer|target)$/.test(s)&&t.add(s);return[...t].sort()}isActive(t){return this.state[t]?.active==="active"}wants(t){return[...t?.cfg.Install?.WantedBy??[]].flatMap(i=>i.split(/\s+/))}enabled(t){let i=this.file(t);if(!i)return null;if(i.masked)return"masked";let s=this.unit(t),n=s.cfg.Install;return!n||!(n.WantedBy??n.RequiredBy??n.Also??n.Alias)?"static":this.wants(s).some(r=>this.vfs.tryGet(`/etc/systemd/system/${r}.wants/${t}`,{follow:!1}))?"enabled":"disabled"}st(t){return this.state[t]??={active:"inactive",sub:"dead",pid:null,since:null,n:0}}desc(t){return this.val(this.unit(t),"Unit","Description",t)}set(t,i,s,n={}){Object.assign(this.st(t),{active:i,sub:s,since:this.now(),...n}),this.note("sys",`${t}:${i}`)}listen(t,i){let s=this.meta[t]?.ports??[],n=this.net.listen;if(this.net.listen=n.filter(r=>r.unit!==t),i)for(let r of typeof s=="function"?s(this):s)this.net.listen.push({proto:"tcp",addr:"0.0.0.0",name:this.st(t).name??t.replace(".service",""),pid:this.st(t).pid,unit:t,...r})}probe(t,i,s){let n=this.vfs,r=i.cfg.Service??{},o=this.val(i,"Service","User","root"),l=this.val(i,"Service","WorkingDirectory"),f=s.replace(/^[-@+!:]+/,"").split(/\s+/)[0],d=t;if(o!=="root"&&!this.users[o])return{step:"USER",code:217,sys:[`${d}: Failed to determine user credentials: No such process`,`${d}: Failed at step USER spawning ${f}: No such process`]};let m={name:o,...this.users[o]},$=this.val(i,"Service","EnvironmentFile");if($&&$[0]!=="-"&&!n.exists($))return{step:"resources",code:null,result:"resources",sys:[`${d}: Failed to load environment files: No such file or directory`,`${d}: Failed to run 'start' task: No such file or directory`]};if(l&&n.tryGet(l)?.t!=="d")return{step:"CHDIR",code:200,sys:[`${d}: Changing to the requested working directory failed: No such file or directory`,`${d}: Failed at step CHDIR spawning ${f}: No such file or directory`]};if(f[0]!=="/")return{step:"EXEC",code:203,sys:[`${d}: Failed to locate executable ${f}: No such file or directory`,`${d}: Failed at step EXEC spawning ${f}: No such file or directory`]};let p;try{p=n.get(f,{who:m})}catch(a){return{step:"EXEC",code:203,sys:[`${d}: Unable to locate executable '${f}': ${a.message}`,`${d}: Failed at step EXEC spawning ${f}: ${a.message}`]}}if(!n.can(p,"x",m))return{step:"EXEC",code:203,sys:[`${d}: Unable to locate executable '${f}': Permission denied`,`${d}: Failed at step EXEC spawning ${f}: Permission denied`]};for(let a of this.meta[t]?.needs??[]){let u=a.file&&n.tryGet(a.file);if(a.file?!u||a.read&&!n.can(u,"r",m)||a.match&&!new RegExp(a.match,"m").test(u.data)||a.not&&new RegExp(a.not,"m").test(u.data):a.write?!n.can(n.tryGet(a.write)??{mode:0,u:"",g:""},"w",m):a.port?this.net.listen.some(h=>h.port===a.port&&h.unit!==t):a.space?this.free(a.space)<1024:a.active?!this.isActive(L(a.active)):!1)return{code:a.code??1,lines:[].concat(a.say)}}let v=this.meta[t]?.check?.(this);return v?{code:1,lines:v}:!p.bin&&/^#!/.test(p.data)?{script:!0,node:p,ex:f,stay:/\b(while|until)\b|sleep infinity|\bexec\b/.test(p.data)}:null}async start(t,{by:i="systemctl",depth:s=0}={}){let n=this.unit(t);if(!n)return`Failed to ${i==="restart"?"restart":"start"} ${t}: Unit ${t} not found.`;if(n.masked)return`Failed to ${i==="restart"?"restart":"start"} ${t}: Unit ${t} is masked.`;let r=this.st(t);if(r.active==="active")return null;let o=this.desc(t);if(t.endsWith(".timer"))return this.set(t,"active","waiting"),this.log("systemd",`Started ${t} - ${o}.`,{pid:1,unit:t}),null;if(t.endsWith(".target"))return this.set(t,"active","active"),null;let l=this.val(n,"Service","ExecStart");if(!l)return`Failed to start ${t}: Unit ${t} has a bad unit file setting.
See system logs and 'systemctl status ${t}' for details.`;if(s<4){for(let u of["Requires","Wants","BindsTo"])for(let c of(n.cfg.Unit?.[u]??[]).flatMap(h=>h.split(/\s+/)))if(/\.service$/.test(c)&&!this.isActive(c)){let h=await this.start(c,{depth:s+1});if(u!=="Wants"&&(h||!this.isActive(c)))return this.log("systemd",`Dependency failed for ${t} - ${o}.`,{pid:1,unit:t,pri:4}),`A dependency job for ${t} failed. See 'journalctl -xe' for details.`}}let f=this.val(n,"Service","Type","simple"),d=["oneshot","forking","notify","exec"].includes(f),m=this.val(n,"Service","Restart","no"),$=(u,c=6)=>this.log("systemd",u,{pid:1,unit:t,pri:c});r.inv=(r.inv??0)+1,$(d?`Starting ${t} - ${o}...`:`Started ${t} - ${o}.`);let p=this.probe(t,n,l),v=this.meta[t]?.id??C(l.split(/\s+/)[0]),a=async u=>{let c=this.procs.next++;for(let h of u.sys??[])this.log(h.includes("Failed at step")?"systemd":`(${v.slice(0,8)})`,h,{pid:h.includes("Failed at step")?1:c,unit:t,pri:3});for(let h of u.lines??[])this.log(v,h,{pid:c,unit:t,pri:u.quiet?6:3});return u.code!=null&&$(`${t}: Main process exited, code=exited, status=${u.code}/${u.code===1?"FAILURE":u.step??"n/a"}`,5),$(`${t}: Failed with result '${u.result??"exit-code"}'.`,4),c};if(p&&!p.script){let u=await a(p);if(["always","on-failure"].includes(m)&&f!=="oneshot"){for(let c=1;c<=5&&($(`${t}: Scheduled restart job, restart counter is at ${c}.`),c!==5);c++)u=await a(p);$(`${t}: Start request repeated too quickly.`,4),$(`${t}: Failed with result '${p.result??"exit-code"}'.`,4),$(`Failed to start ${t} - ${o}.`,3)}else d&&$(`Failed to start ${t} - ${o}.`,3);return this.listen(t,!1),this.set(t,"failed","failed",{pid:null,result:p.result??"exit-code",exit:p.code,exname:p.step??"FAILURE",lastPid:u,cmd:l}),d?(p.result==="resources"?`Job for ${t} failed because of unavailable resources or another system error.`:`Job for ${t} failed because the control process exited with error code.`)+`
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null}if(p?.script&&!p.stay){let u=this.procs.next++;this.set(t,"activating","start",{pid:u});let c=await this.runAs(this.val(n,"Service","User","root"),l,{env:this.env(n),cwd:this.val(n,"Service","WorkingDirectory","/")});for(let h of c.text.split(`
`).filter(Boolean))this.log(v,h,{pid:u,unit:t});return this.ran[t]=(this.ran[t]??0)+1,this.note("unit-ran",t),c.code?($(`${t}: Main process exited, code=exited, status=${c.code}/${c.code===1?"FAILURE":"n/a"}`,5),$(`${t}: Failed with result 'exit-code'.`,4),d&&$(`Failed to start ${t} - ${o}.`,3),this.set(t,"failed","failed",{pid:null,result:"exit-code",exit:c.code,exname:"FAILURE",lastPid:u,cmd:l}),d?`Job for ${t} failed because the control process exited with error code.
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null):($(`${t}: Deactivated successfully.`),d&&$(`Finished ${t} - ${o}.`),this.val(n,"Service","RemainAfterExit")==="yes"?this.set(t,"active","exited",{pid:null,lastPid:u,cmd:l}):this.set(t,"inactive","dead",{pid:null,lastPid:u,exit:0,cmd:l}),null)}return this.run(t,n,l,v),d&&$(`Started ${t} - ${o}.`),t==="rsyslog.service"&&this.loadRules(),this.meta[t]?.up?.(this),null}env(t){let i={};for(let n of t?.cfg.Service?.Environment??[])for(let r of n.matchAll(/"?(\w+)=([^"]*?)"?(?=\s+"?\w+=|$)/g))i[r[1]]=r[2];let s=this.val(t,"Service","EnvironmentFile").replace(/^-/,"");for(let n of s&&this.vfs.tryGet(s)?.data?.split(`
`)||[]){let r=/^(\w+)=["']?(.*?)["']?$/.exec(n.trim());r&&(i[r[1]]=r[2])}return i}run(t,i,s,n){let r=this.meta[t]??{},o=this.procs.spawn({user:this.val(i,"Service","User",r.user??"root"),cmd:r.cmd??s,name:r.name??n,stat:"Ss",rss:Math.min(r.rss??9200,se(this.val(i,"Service","MemoryMax"))),mem:+(Math.min(r.rss??9200,se(this.val(i,"Service","MemoryMax")))/40012.8).toFixed(1),vsz:Math.max(17e3,Math.round(Math.min(r.rss??9200,se(this.val(i,"Service","MemoryMax")))*1.3)),cpu:r.cpu??0,unit:t,wr:r.wr,dev:r.dev,trace:r.stuck&&!this.vfs.exists(r.stuck)?void 0:r.trace});this.set(t,"active","running",{pid:o.pid,name:o.name,cmd:s,exit:null,result:null});for(let l=0;l<(r.workers??0);l++)this.procs.spawn({ppid:o.pid,user:r.wuser??"www-data",cmd:r.wcmd,name:o.name,rss:5376,mem:.1,unit:t});this.listen(t,!0);for(let l of r.hello??[])this.log(n,l,{pid:o.pid,unit:t});this.gone=this.gone.filter(l=>L(l.unit??"")!==t);for(let l of this.open)L(l.unit??"")===t&&(l.dead=!1,l.pid=o.pid,l.node=this.vfs.tryGet(l.path)??this.vfs.put(l.path,{data:"",owner:r.user??"root"}))}stop(t,{quiet:i}={}){let s=this.st(t);if(t.endsWith(".timer")||t.endsWith(".target")){s.active==="active"&&(this.set(t,"inactive","dead"),this.log("systemd",`${t}: Deactivated successfully.`,{pid:1,unit:t}));return}if(s.active==="failed"||s.active!=="active")return;let n=this.desc(t),r=l=>this.log("systemd",l,{pid:1,unit:t});i||r(`Stopping ${t} - ${n}...`),s.stopping=!0;let o=s.pid;for(let l of o?[...this.procs.kids(o)]:[])(l.unit===t||t!=="ssh.service")&&this.procs.drop(l.pid);o&&this.procs.drop(o),s.stopping=!1,this.listen(t,!1),this.set(t,"inactive","dead",{pid:null,lastPid:o,exit:0}),r(`${t}: Deactivated successfully.`),r(`Stopped ${t} - ${n}.`),t==="rsyslog.service"&&(this.rules=[])}died(t){let i=Object.keys(this.state).find(f=>this.state[f].pid===t.pid);if(!i)return;let s=this.state[i];if(s.stopping||s.active!=="active")return;let n=this.unit(i),r=this.val(n,"Service","Restart","no"),o=(f,d=6)=>this.log("systemd",f,{pid:1,unit:i,pri:d}),l=t.sig!==15&&t.sig!==2&&t.sig!==1;for(let f of[...this.procs.kids(t.pid)])f.unit===i&&this.procs.drop(f.pid);this.listen(i,!1),l?(o(`${i}: Main process exited, code=killed, status=9/KILL`,5),o(`${i}: Failed with result 'signal'.`,4),this.set(i,"failed","failed",{pid:null,lastPid:t.pid,result:"signal",exit:9,exname:"KILL"})):(o(`${i}: Deactivated successfully.`),this.set(i,"inactive","dead",{pid:null,lastPid:t.pid,exit:0})),(r==="always"||r==="on-failure"&&l)&&(s.n++,setTimeout(async()=>{this.isActive(i)||(o(`${i}: Scheduled restart job, restart counter is at ${s.n}.`),await this.start(i),this.note("revived",i))},100))}async runAs(t,i,{env:s={},cwd:n,stdin:r="",path:o="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}={}){let l=this.users[t];if(!l)return{code:217,text:"",out:"",err:""};let f=new de({vfs:this.vfs,users:this.users,user:t,host:this.host,procs:this.procs,cmds:w,now:this.now,net:this.net});f.vars={HOME:l.home,LOGNAME:t,USER:t,SHELL:"/bin/sh",PATH:o,PWD:n??l.home,...s},f.exported=new Set(Object.keys(f.vars)),f.cwd=this.vfs.tryGet(n??l.home)?.t==="d"?n??l.home:"/",f.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};let d="",m="",$="",p=0,v=Date.now();try{let a=f.newJob?f.newJob(i):null,u={in:r,out:h=>{d+=h,m+=h},err:h=>{h=h.replace(/^(\S+): command not found\n$/,`/bin/sh: 1: $1: not found
`).replace(/^Command '(\S+)' not found[\s\S]*$/,`/bin/sh: 1: $1: not found
`),d+=h,$+=h},tty:!1,job:a},c=setTimeout(()=>a?.interrupt(),4e3);p=await f.exec(le(i),u),clearTimeout(c)}catch(a){a instanceof K?p=143:a.code!==void 0&&!a.message?p=a.code:(d+=`/bin/sh: 1: ${a.message||"Syntax error"}
`,p=2)}return{code:p??0,text:d,out:m,err:$}}jobs(){let t=[],i=this.vfs.tryGet("/var/spool/cron/crontabs");for(let[n,r]of i?.c??[])if(this.users[n])for(let o of X(r.data).jobs)t.push({...o,user:n,from:"user",path:"/var/spool/cron/crontabs/"+n});let s=[["/etc/crontab",this.vfs.tryGet("/etc/crontab")],...[...this.vfs.tryGet("/etc/cron.d")?.c??[]].filter(([n])=>/^[\w-]+$/.test(n)).map(([n,r])=>["/etc/cron.d/"+n,r])];for(let[n,r]of s)if(r?.t==="f"&&r.u==="root"&&!(r.mode&18))for(let o of X(r.data,{system:!0}).jobs)t.push({...o,from:"system",path:n});return t}async runJob(t){let i=t.cmd,s="",n=/(^|[^\\])%/.exec(i);if(n){let m=n.index+n[1].length;s=i.slice(m+1).replace(/([^\\])%/g,`$1
`).replace(/\\%/g,"%")+`
`,i=i.slice(0,m)}if(i=i.replace(/\\%/g,"%"),!this.users[t.user]){this.log("cron",`(${t.user}) ORPHAN (no passwd entry)`,{pid:701});return}let r=this.procs.next++;this.log("CRON",`(${t.user}) CMD (${t.cmd})`,{pid:r,unit:"cron.service",t:Math.floor(this.now()/I)*I+1e3});let{MAILTO:o,...l}=t.vars,f=await this.runAs(t.user,i,{path:"/usr/bin:/bin",env:l,stdin:s}),d=o??t.user;if(f.text&&d&&this.mail){let m="/var/mail/"+(this.users[d]?d:"root"),$=`From root@${this.host}  ${M("%a %b %e %H:%M:%S %Y",this.now())}
From: root@${this.host} (Cron Daemon)
To: ${d}@${this.host}
Subject: Cron <${t.user}@${this.host}> ${t.cmd}
Content-Type: text/plain; charset=UTF-8
X-Cron-Env: <SHELL=/bin/sh>
X-Cron-Env: <PATH=${l.PATH??"/usr/bin:/bin"}>
X-Cron-Env: <LOGNAME=${t.user}>

${f.text}
`,p=this.vfs.tryGet(m);p?(p.data+=$,p.m=this.now()):this.vfs.put(m,{data:$,owner:this.users[d]?d:"root",group:"mail",mode:432,mtime:this.now()})}return this.ran[t.cmd]=(this.ran[t.cmd]??0)+1,this.note("cron-ran",t.cmd),this.note("cron-code",f.code),f}async tick(){if(this.busy)return;let t=this.now(),i=Math.floor(this.last/I),s=Math.floor(t/I);if(i!==s){this.busy=!0,this.last=t;try{let n=Math.min(s-i,57600),r=o=>{let l=V(o);if(l.error)return[];let f=[];for(let d=s-n+1;d<=s;d++)xe(l,d*I)&&f.push(d*I);return f};if(this.isActive("cron.service"))for(let o of this.jobs()){if(o.expr==="@reboot")continue;let l=r(o.expr);if(l.length){for(let f of l.slice(-13,-1))this.log("CRON",`(${o.user}) CMD (${o.cmd})`,{pid:this.procs.next++,unit:"cron.service",t:f});await this.runJob(o)}}for(let o of this.names().filter(l=>l.endsWith(".timer")&&this.isActive(l))){let l=this.unit(o),f=Z(this.val(l,"Timer","OnCalendar")),d=this.every(l),m=f?r(f):d&&t-(this.st(o).ran??this.boot)>=d?[t]:[];m.length&&(this.st(o).ran=m.at(-1),await this.start(this.val(l,"Timer","Unit",o.replace(".timer",".service"))))}if(this.isActive("atd.service")||!this.file("atd.service"))for(let o of this.at.filter(l=>l.t<=t)){this.at=this.at.filter(f=>f!==o);let l=await this.runAs(o.user,o.cmd,{cwd:o.cwd,path:"/usr/local/bin:/usr/bin:/bin"});if(this.note("at-ran",o.id),l.text){let f="/var/mail/"+o.user,d=this.vfs.tryGet(f),m=`From ${o.user}@${this.host}
Subject: Output from your job ${o.id}

${l.text}
`;d?d.data+=m:this.vfs.put(f,{data:m,owner:o.user,group:"mail",mode:432})}}}finally{this.busy=!1}this.sort(),this.note("ticked")}}every(t){let i=this.val(t,"Timer","OnUnitActiveSec"),s=/^(\d+)\s*(s|sec|m|min|h|hour|d|day)?/.exec(i);return s?+s[1]*{s:1e3,sec:1e3,m:I,min:I,h:36e5,hour:36e5,d:ne,day:ne}[s[2]??"s"]:0}nextTimer(t){let i=this.unit(t),s=Z(this.val(i,"Timer","OnCalendar"));if(s)return oe(s,this.now())[0];let n=this.every(i);return n?Math.max(this.now()+1e3,(this.st(t).ran??this.boot)+n):null}async skip(t){this.w.skip(t),await this.tick()}async boot2(t){if(!this.emergency)return t.out(`This server is already running normally.
`),0;let i="";if(await w.mount({...t,name:"mount",args:["-a"],err:n=>{i+=n}}))return t.err(`${i}A dependency job for local-fs.target failed.
You are still in emergency mode. Read the log with "journalctl -xb", or "systemctl default" to try again.
`),this.note("boot-again","failed"),1;this.emergency=!1;for(let n of this.names()){let r=this.st(n);/\.mount$/.test(n)||r.active==="active"||this.enabled(n)==="enabled"&&n.endsWith(".service")&&await this.start(n)}return this.log("systemd","Reached target multi-user.target - Multi-User System.",{pid:1}),t.out(`Reached target local-fs.target. Starting all services ...
Reached target multi-user.target.
`),this.note("boot-again","ok"),0}free(t){let i=this.mounts.find(n=>n.at===t),s=this.disks.flatMap(n=>[n,...n.parts]).find(n=>n.name===i?.dev);return s?s.kb-(s.used??0)-this.usage(t):0}usage(t){let i=0,s=l=>{if(l.t==="f")i+=l.fake??0;else if(l.t==="d")for(let f of l.c.values())s(f)},n=(this.mounts??[]).map(l=>l.at).filter(l=>l!=="/"&&l!==t),r=this.vfs.tryGet(t);if(!r)return 0;let o=(l,f)=>{if(!n.includes(f)){if(l.t==="f")i+=l.fake??0;else if(l.t==="d")for(let[d,m]of l.c)o(m,(f==="/"?"":f)+"/"+d)}};if(o(r,t),t==="/")for(let l of this.gone)i+=l.node?.fake??0;return Math.round(i/1024)}};var ce=(e,t)=>String(e).padStart(t),G=(e,t)=>String(e).padEnd(t),U=e=>e.who.name==="root",N=e=>M("%a %F %T UTC",e),D=e=>{if(!e.vfs.sys)throw new R(`${e.name}: this computer does not run systemd`);return e.vfs.sys},J=async(e,t)=>{e.tty&&e.term?.pager&&t.split(`
`).length>46?await e.term.pager(t,e):e.out(t)};w.systemctl=async e=>{let t=D(e),i={all:"a",now:"N","no-pager":"P","type:":"t","state:":"S",failed:"F",full:"l",force:"f","property:":"p",value:"V",quiet:"q","lines:":"n",user:"U","no-legend":"L",stdin:"I",system:"Y"},[s,n]=A(e,"at:lp:qn:f",i),[r,...o]=n;r||(r="list-units");let l=a=>t.names().filter(a),f=(a,u)=>U(e)?!1:(e.err(`Failed to ${a} ${u}: Interactive authentication required.
See system logs and 'systemctl status ${u}' for details.
`),!0),d=o.flatMap(a=>a.includes("*")?l(u=>new RegExp("^"+L(a).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(u)):[L(a)]),m=0,$=a=>{t.stale(a)&&e.err(`Warning: The unit file, source configuration file or drop-ins of ${a} changed on disk. Run 'systemctl daemon-reload' to reload units.
`)},p=a=>a==="active"?`${k.grn}●${k.r}`:a==="failed"?`${k.red}×${k.r}`:"○",v=a=>e.tty?a:a.replace(/\x1b\[[\d;]*m/g,"");if(["start","stop","restart","reload","try-restart","reload-or-restart","kill"].includes(r)){if(!d.length)return e.err(`Too few arguments.
`),1;for(let a of d){if(f(r,a)){m=1;continue}let u=t.unit(a);if(!u){e.err(`Failed to ${r} ${a}: Unit ${a} not ${r==="stop"?"loaded":"found"}.
`),m=5;continue}$(a);let c=null;if(r==="stop"||r==="kill"){t.stop(a);let h=a.replace(".service",".timer");h!==a&&t.isActive(h)&&e.err(`Warning: Stopping ${a}, but it can still be activated by:
  ${h}
`)}else if(r==="reload"||r==="reload-or-restart")if(t.isActive(a))if(u.cfg.Service?.ExecReload){let h=t.meta[a]?.check?.(t),S=t.meta[a]?.id??a.replace(".service","");if(t.log("systemd",`Reloading ${a} - ${t.desc(a)}...`,{pid:1,unit:a}),h){for(let y of h)t.log(S,y,{pid:t.st(a).pid,unit:a,pri:3});c=`Job for ${a} failed.
See "systemctl status ${a}" and "journalctl -xeu ${a}" for details.`}else t.log("systemd",`Reloaded ${a} - ${t.desc(a)}.`,{pid:1,unit:a}),t.meta[a]?.up?.(t),e.sh.note("unit-reloaded",a)}else{if(r==="reload"){e.err(`Failed to reload ${a}: Job type reload is not applicable for unit ${a}.
`),m=1;continue}t.stop(a),c=await t.start(a)}else{if(r==="reload"){e.err(`${a} is not active, cannot reload.
`),m=1;continue}c=await t.start(a)}else{if(r==="try-restart"&&!t.isActive(a))continue;r!=="start"?(t.st(a).active==="failed"&&(t.st(a).active="inactive"),t.stop(a)):t.st(a).active==="failed"&&(t.st(a).active="inactive"),e.tty&&await e.wait(120),c=await t.start(a,{by:r}),c||e.sh.note(r==="start"?"unit-started":"unit-restarted",a)}c&&(e.err(c+`
`),m=/not found/.test(c)?5:1)}return m}if(r==="daemon-reload"||r==="daemon-reexec")return U(e)?(t.reload(),t.log("systemd","Reloading requested from client PID "+t.procs.next+"...",{pid:1}),e.sh.note("daemon-reload"),0):(e.err(`Failed to reload daemon: Interactive authentication required.
`),1);if(r==="enable"||r==="disable"||r==="reenable"){for(let a of d){if(f(r,"unit"))return 1;let u=t.file(a);if(!u){e.err(`Failed to ${r} unit: Unit file ${a} does not exist.
`),m=1;continue}if(u.masked){e.err(`Failed to ${r} unit: Unit file ${u.path} is masked.
`),m=1;continue}t.stale(a)&&delete t.loaded[a];let c=t.unit(a),h=t.wants(c);if(!h.length){e.err(`The unit files have no installation config (WantedBy=, RequiredBy=, UpheldBy=,
Also=, or Alias= settings in the [Install] section, and DefaultInstance= for
template units). This means they are not meant to be enabled or disabled using systemctl.
 
Possible reasons for having these kinds of units are:
• A unit may be statically enabled by being symlinked from another unit's
  .wants/, .requires/, or .upholds/ directory.
• A unit's purpose may be to act as a helper for some other unit which has
  a requirement dependency on it.
• A unit may be started when needed via activation (socket, path, timer,
  D-Bus, udev, scripted systemctl call, ...).
`);continue}for(let S of h){let y=`/etc/systemd/system/${S}.wants/${a}`,x=e.vfs.tryGet(y,{follow:!1});r==="disable"?x&&(e.vfs.remove(y,null),e.err(`Removed "${y}".
`)):x||(e.vfs.put(y,{type:"l",target:u.path,mtime:e.sh.now()}),e.err(`Created symlink ${y} → ${u.path}.
`))}if(s.N)if(r==="disable")t.stop(a);else{let S=await t.start(a);S&&(e.err(S+`
`),m=1)}e.sh.note("unit-"+r+"d",a)}return m}if(r==="mask"||r==="unmask"){for(let a of d){if(f(r,"unit"))return 1;let u="/etc/systemd/system/"+a,c=t.file(a);if(r==="mask"){if(c&&c.path===u&&!c.masked){e.err(`Failed to mask unit: File ${u} already exists.
`),m=1;continue}c||e.err(`Unit ${a} does not exist, proceeding anyway.
`),c?.masked||(e.vfs.put(u,{type:"l",target:"/dev/null",mtime:e.sh.now()}),e.err(`Created symlink ${u} → /dev/null.
`)),s.N&&t.stop(a)}else c?.masked&&(e.vfs.remove(u,null),e.err(`Removed "${u}".
`));delete t.loaded[a],e.sh.note("unit-"+r+"ed",a)}return m}if(r==="is-active"||r==="is-failed"||r==="is-enabled"){let a=!1;for(let u of d){let c=r==="is-enabled"?t.enabled(u)??"not-found":t.state[u]?.active??"inactive";s.q||e.out(c+`
`),(r==="is-active"?c==="active":r==="is-failed"?c==="failed":["enabled","static"].includes(c))&&(a=!0)}return e.sh.note(r,d[0]),a?0:r==="is-active"?3:1}if(r==="cat"){for(let a of d){let u=t.file(a);if(!u)return e.err(`No files found for ${a}.
`),1;e.out(v(`${k.cyn}# ${u.path}${k.r}
`)+(u.masked?"# Unit "+a+` is masked.
`:u.node.data)+t.drops(a).map(([c,h])=>v(`
${k.cyn}# ${c}${k.r}
`)+h).join("")),e.sh.note("read",u.path),$(a)}return 0}if(r==="edit"){let a=d[0];if(!a)return e.err(`Too few arguments.
`),1;if(f("edit",a))return 1;let u=t.file(a);if(!u&&!s.f)return e.err(`No files found for ${a}.
Run 'systemctl edit --force --full ${a}' to create a new unit.
`),1;let c=s.l?"/etc/systemd/system/"+a:`/etc/systemd/system/${a}.d/override.conf`,h=O(c)+"/.#"+C(c)+"tmp",S=!e.vfs.exists(c);e.vfs.exists(O(c))||e.vfs.mkdir(O(c),null,{parents:!0}),e.vfs.put(h,{data:S?s.l?u?.node.data??`[Unit]
Description=

[Service]
ExecStart=

[Install]
WantedBy=multi-user.target
`:`### Editing ${c}
### Anything between here and the comment below will become the contents of the drop-in file



### Edits below this comment will be discarded


### ${u.path}
${u.node.data.trim().split(`
`).map(T=>"# "+T).join(`
`)}
`:e.vfs.get(c).data}),await e.term.nano(h,h,e);let y=e.vfs.tryGet(h)?.data??"";e.vfs.remove(h,null);let x=s.l?y:y.split("### Edits below this comment")[0].split(`
`).filter(T=>!T.startsWith("###")).join(`
`).trim();return x.trim()?(e.vfs.put(c,{data:x.trimEnd()+`
`,mtime:e.sh.now()}),e.err(`Successfully installed edited file '${c}'.
`),t.reload(),e.sh.note("wrote",c),e.sh.note("unit-edited",a),0):(e.err(`Editing "${c}" canceled: temporary file is empty.
`),S&&!s.l&&!e.vfs.get(O(c)).c.size&&e.vfs.rmdir(O(c),null),1)}if(r==="show"){let a=d[0]??"",u=t.unit(a),c=t.st(a),h={Id:a,Description:t.desc(a),LoadState:u?u.masked?"masked":"loaded":"not-found",ActiveState:c.active,SubState:c.sub,MainPID:c.pid??0,UnitFileState:t.enabled(a)??"",FragmentPath:u?.path??"",ExecMainStatus:c.exit??0,Result:c.result??"success",NRestarts:c.n,Restart:t.val(u,"Service","Restart","no"),Type:t.val(u,"Service","Type","simple"),LimitNOFILE:t.val(u,"Service","LimitNOFILE","1024"),MemoryMax:t.val(u,"Service","MemoryMax","infinity"),User:t.val(u,"Service","User"),Requires:[...u?.cfg.Unit?.Requires??[],"system.slice sysinit.target"].join(" "),After:[...u?.cfg.Unit?.After??[],"basic.target sysinit.target"].join(" ")},S=s.p?s.p.split(","):Object.keys(h);for(let y of S)y in h&&e.out((s.V?"":y+"=")+h[y]+`
`);return 0}if(r==="list-timers"){let a=l(y=>y.endsWith(".timer")&&(s.a||t.isActive(y))).map(y=>{let x=t.isActive(y)?t.nextTimer(y):null,T=t.st(y).ran??t.meta[y]?.last;return{n:y,nx:x,la:T,s:t.val(t.unit(y),"Timer","Unit",y.replace(".timer",".service"))}}).sort((y,x)=>(y.nx??9e15)-(x.nx??9e15)),u=y=>y?N(y):"-",c=y=>y?P(y-e.sh.now()).replace(" ago",""):"-",h=[["NEXT","LEFT","LAST","PASSED","UNIT","ACTIVATES"],...a.map(y=>[u(y.nx),c(y.nx),u(y.la),y.la?P(e.sh.now()-y.la):"-",y.n,y.s])],S=h[0].map((y,x)=>Math.max(...h.map(T=>T[x].length)));return e.out(h.map(y=>y.map((x,T)=>T===5?x:G(x,S[T])).join(" ")+`
`).join("")+`
${a.length} timers listed.
${s.a?"":`Pass --all to see loaded but inactive timers, too.
`}`),e.sh.note("list-timers"),0}if(r==="list-unit-files"){let a=l(c=>!s.t||c.endsWith("."+s.t)).filter(c=>!s.S||t.enabled(c)===s.S).filter(c=>!o.length||d.includes(c)),u=Math.max(...a.map(c=>c.length),10);return await J(e,`${G("UNIT FILE",u)} STATE    PRESET
${a.map(c=>{let h=t.enabled(c);return`${G(c,u)} ${v((h==="enabled"?k.grn:h==="masked"?k.red:"")+G(h,8)+k.r)} ${h==="static"?"-":"enabled"}
`}).join("")}
${a.length} unit files listed.
`),e.sh.note("list-unit-files",s.S??""),0}if(r==="list-dependencies"){let a=d[0]??"multi-user.target",u=e.vfs.tryGet(`/etc/systemd/system/${a}.wants`),c=t.unit(a),h=u?[...u.c.keys()].sort():["Requires","Wants","After"].flatMap(S=>(c?.cfg.Unit?.[S]??[]).flatMap(y=>y.split(" ")));return e.out(a+`
`+[...new Set([...h,"system.slice","sysinit.target"])].map((S,y,x)=>v(`${p(t.isActive(S)||!S.endsWith(".service")?"active":t.st(S).active)} ${y===x.length-1?"└─":"├─"}${S}
`)).join("")),0}if(r==="list-units"||r==="--failed"){let a=s.F?"failed":s.S,u=l(h=>!t.file(h)?.masked||t.st(h).active!=="inactive").filter(h=>(s.a||a||t.st(h).active!=="inactive")&&(!s.t||h.endsWith("."+s.t))&&(!a||t.st(h).active===a||t.st(h).sub===a));if(o.length&&(u=u.filter(h=>d.includes(h))),!u.length)return e.out(`  UNIT LOAD ACTIVE SUB DESCRIPTION

0 loaded units listed.
`),e.sh.note("list-units",a??""),0;let c=Math.max(...u.map(h=>h.length),4);return await J(e,`  ${G("UNIT",c)} LOAD   ACTIVE   SUB     DESCRIPTION
${u.map(h=>{let S=t.st(h);return v(`${S.active==="failed"?k.red+"●"+k.r:" "} ${G(h,c)} loaded ${S.active==="failed"?k.red:""}${G(S.active,8)} ${G(S.sub,7)}${k.r} ${t.desc(h)}
`)}).join("")}
LOAD   = Reflects whether the unit definition was properly loaded.
ACTIVE = The high-level unit activation state, i.e. generalization of SUB.
SUB    = The low-level unit activation state, values depend on unit type.

${u.length} loaded units listed.${s.a?"":" Pass --all to see loaded but inactive units, too."}
To show all installed unit files use 'systemctl list-unit-files'.
`),e.sh.note("list-units",a??""),0}if(r==="reset-failed"){if(f("reset failed state of unit",d[0]??""))return 1;for(let a of d.length?d:Object.keys(t.state))t.st(a).active==="failed"&&Object.assign(t.st(a),{active:"inactive",sub:"dead",result:null});return e.sh.note("sys"),0}if(r==="get-default")return e.out((t.deflt??"multi-user.target")+`
`),e.sh.note("get-default"),0;if(r==="is-system-running"){let a=Object.values(t.state).some(u=>u.active==="failed");return e.out(a?`degraded
`:`running
`),+a}if(r==="reboot"&&t.emergency)return t.boot2(e);if(["reboot","poweroff","halt"].includes(r))return w[r]({...e,name:r});if(r==="default")return t.boot2(e);if(r==="set-default")return f("set default target",d[0]??"")?1:(t.deflt=o[0],e.err(`Created symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/${o[0]}.
`),e.sh.note("set-default",o[0]),0);if(["isolate","rescue","emergency"].includes(r))return e.err(`${r}: not on this server, other people are working on it.
`),1;if(r==="status"){if(!d.length){let u=Object.values(t.state).filter(c=>c.active==="failed").length;return e.out(v(`${u?k.red:k.grn}●${k.r} ${e.sh.host}
    State: ${u?k.red+"degraded":k.grn+"running"}${k.r}
    Units: ${t.names().length+212} loaded (incl. loaded aliases)
     Jobs: 0 queued
   Failed: ${u} units
    Since: ${N(t.boot)}; ${P(e.sh.now()-t.boot)}
  systemd: 255.4-1ubuntu8.4
`)),0}let a="";for(let u of d){let c=t.unit(u),h=t.st(u);if(!t.file(u)){e.err(`Unit ${u} could not be found.
`),m=4;continue}$(u);let y=t.enabled(u),x=h.active==="active"?`${k.grn}active (${h.sub})${k.r} since ${N(h.since??t.boot)}; ${P(e.sh.now()-(h.since??t.boot))}`:h.active==="failed"?`${k.red}failed${k.r} (Result: ${h.result}) since ${N(h.since)}; ${P(e.sh.now()-h.since)}`:`inactive (dead)${h.since?` since ${N(h.since)}; ${P(e.sh.now()-h.since)}`:""}`;if(a&&(a+=`
`),a+=`${p(h.active)} ${u} - ${t.desc(u)}
     Loaded: ${c.masked?`masked (Reason: Unit ${u} is masked.)`:`loaded (${c.path}; ${y}${y==="static"?"":"; preset: enabled"})`}
`,c.drops.length&&(a+=`    Drop-In: ${O(c.drops[0])}
             └─${c.drops.map(C).join(", ")}
`),a+=`     Active: ${x}
`,u.endsWith(".timer")){let b=h.active==="active"&&t.nextTimer(u);a+=`    Trigger: ${b?`${N(b)}; ${P(b-e.sh.now()).replace(" ago","")} left`:"n/a"}
   Triggers: ● ${t.val(c,"Timer","Unit",u.replace(".timer",".service"))}
`}let T=u.replace(".service",".timer");u.endsWith(".service")&&t.file(T)&&(a+=`TriggeredBy: ${p(t.st(T).active)} ${T}
`);let z=t.val(c,"Unit","Documentation");if(z&&(a+=`       Docs: ${z}
`),h.cmd&&!h.pid&&h.exit!=null&&(a+=`    Process: ${h.lastPid} ExecStart=${h.cmd} (code=${h.exname==="KILL"?"killed, signal=KILL":`exited, status=${h.exit}/${h.exit?h.exname:"SUCCESS"}`})
`),h.pid){let b=t.procs.kids(h.pid).filter(W=>W.unit===u||W.user!=="root"),E=t.procs.get(h.pid),j=[E,...b].filter(Boolean),q=j.reduce((W,te)=>W+te.rss,0)/1024;a+=`   Main PID: ${h.pid} (${E?.name??h.name})
      Tasks: ${j.length} (limit: 4558)
     Memory: ${q.toFixed(1)}M (peak: ${(q*1.1).toFixed(1)}M)
        CPU: ${E?.time&&E.time!=="0:00"?E.time.replace(":","min ")+"s":"41ms"}
     CGroup: /system.slice/${u}
`+j.map((W,te)=>`             ${te===j.length-1?"└─":"├─"}${W.pid} ${W.cmd}
`).join("")}else h.lastPid&&h.exit!=null&&(a+=`   Main PID: ${h.lastPid} (code=${h.exname==="KILL"?"killed, signal=KILL":`exited, status=${h.exit}/${h.exit?h.exname:"SUCCESS"}`})
`);let g=he(e)?t.journal.filter(b=>b.unit===u&&!b.boot).slice(-(s.n??10)):[];g.length&&(a+=`
`+g.map(b=>me(b,t.host)+`
`).join("")),h.active!=="active"&&(m=Math.max(m,3)),e.sh.note("unit-status",u)}return await J(e,v(a)),m}return e.err(`Unknown command verb '${r}'${{star:", did you mean 'start'",stat:", did you mean 'status'",enabled:", did you mean 'enable'"}[r]??""}.
`),1};w.service=async e=>{let[t,i]=e.args;if(t==="--status-all"){let s=D(e);return e.out(s.names().filter(n=>n.endsWith(".service")).map(n=>` [ ${s.isActive(n)?"+":"-"} ]  ${n.replace(".service","")}
`).join("")),0}if(!i)throw new R("Usage: service < option > | --status-all | [ service_name [ command | --full-restart ] ]");return w.systemctl({...e,name:"systemctl",args:[i,t]})};w["systemd-analyze"]=e=>{let t=D(e),[i,...s]=e.args;if(!i||i==="time")return e.out(`Startup finished in 2.104s (kernel) + 9.412s (userspace) = 11.516s
multi-user.target reached after 9.388s in userspace.
`),0;if(i==="blame")return e.out(`4.812s harbour-sync.service
2.031s systemd-networkd-wait-online.service
1.204s nginx.service
 812ms ssh.service
 640ms systemd-journald.service
 377ms rsyslog.service
  92ms cron.service
`),0;if(i==="verify"){let n=s[0],r=n?.includes("/")?e.abs(n):t.file(L(n??""))?.path,o=r&&e.vfs.tryGet(r)?.data;if(o==null)return e.err(`Failed to prepare filename ${n}: No such file or directory
`),1;let l=0,f=/^\[(Unit|Service|Install|Timer|Socket)\]$/;o.split(`
`).forEach((m,$)=>{if(m=m.trim(),/^\[/.test(m)&&!f.test(m))l++,e.err(`${r}:${$+1}: Unknown section '${m.slice(1,-1)}'. Ignoring.
`);else if(m&&!/^[#;[]/.test(m)&&!m.includes("="))l++,e.err(`${r}:${$+1}: Missing '=', ignoring line.
`);else{let p=/^(\w+)=/.exec(m)?.[1];p&&!Ee.has(p)&&(l++,e.err(`${r}:${$+1}: Unknown key name '${p}' in section, ignoring.
`))}});let d=/^ExecStart=[-@+!:]*(\S+)/m.exec(o)?.[1];return r.endsWith(".service")&&!d?(l++,e.err(`${C(r)}: Service has no ExecStart=, ExecStop=, or SuccessAction=. Refusing.
`)):d&&!e.vfs.exists(d)&&(l++,e.err(`${C(r)}: Command ${d} is not executable: No such file or directory
`)),e.sh.note("unit-verified",C(r)),+!!l}if(i==="calendar"){let n=s.filter(f=>!f.startsWith("-")).join(" "),r=Z(n);if(!r)return e.err(`Failed to parse calendar specification '${n}': Invalid argument
Invalid calendar expression.
`),1;let o=+(/--iterations=(\d+)/.exec(e.args.join(" "))?.[1]??1),l=oe(r,e.sh.now(),o);return e.out(`  Original form: ${n}
    Next elapse: ${N(l[0])}
       From now: ${P(l[0]-e.sh.now()).replace(" ago","")} left
${l.slice(1).map((f,d)=>`   Iteration #${d+2}: ${N(f)}
`).join("")}`),e.sh.note("calendar",n),0}return e.err(`Unknown command verb ${i}.
`),1};var Ee=new Set("Description Documentation After Before Requires Wants BindsTo PartOf Conflicts ConditionPathExists StartLimitIntervalSec StartLimitBurst Type ExecStart ExecStartPre ExecStartPost ExecStop ExecReload Restart RestartSec User Group WorkingDirectory Environment EnvironmentFile RemainAfterExit PIDFile KillMode TimeoutStartSec TimeoutStopSec StandardOutput StandardError SyslogIdentifier NoNewPrivileges ProtectSystem ProtectHome PrivateTmp ReadWritePaths CapabilityBoundingSet AmbientCapabilities DynamicUser MemoryMax CPUQuota Nice LimitNOFILE RuntimeDirectory StateDirectory WantedBy RequiredBy Also Alias OnCalendar OnBootSec OnUnitActiveSec OnActiveSec OnUnitInactiveSec Persistent RandomizedDelaySec AccuracySec Unit ListenStream Accept".split(" ")),he=e=>U(e)||e.who.groups.some(t=>["adm","systemd-journal","sudo"].includes(t)),me=(e,t,i="%b %d %H:%M:%S")=>{let s=`${M(i,e.t)} ${t} ${e.id}${e.pid?`[${e.pid}]`:""}: ${e.msg}`;return e.pri<=3?k.red+s+k.r:e.pri<=5&&e.pri===4?k.b+s+k.r:s};function Te(e,t){e=e.trim();let i,s=864e5,n=Math.floor(t/s)*s;return e==="now"?t:e==="today"?n:e==="yesterday"?n-s:(i=/^-?(\d+)\s*(s|sec|second|m|min|minute|h|hour|d|day|w|week)s?(\s+ago)?$/.exec(e))&&(i[3]||e[0]==="-")?t-i[1]*{s:1e3,m:6e4,h:36e5,d:s,w:7*s}[i[2][0]]:(i=/^(?:(\d{4}-\d\d-\d\d)|(yesterday|today))?[ T]?(?:(\d\d?):(\d\d)(?::(\d\d))?)?$/.exec(e))&&e?(i[1]?Date.parse(i[1]+"T00:00:00Z"):i[2]==="yesterday"?n-s:n)+((+i[3]||0)*3600+(+i[4]||0)*60+(+i[5]||0))*1e3:NaN}w.journalctl=async e=>{let t=D(e),i=e.args.map(g=>/^-b-?\d+$/.test(g)?"--boot="+g.slice(2):g),s=i.findIndex(g=>g==="-b"||g==="--boot");s>=0&&(/^-?\d+$/.test(i[s+1]??"")?i.splice(s,2,"--boot="+i[s+1]):i[s]="--boot=0");let n=[],r=[];for(let g=0;g<i.length;g++)i[g]==="-u"||i[g]==="--unit"?n.push(i[++g]??""):/^--unit=/.test(i[g])?n.push(i[g].slice(7)):/^-u./.test(i[g])?n.push(i[g].slice(2)):/^-[a-z]*u$/.test(i[g])&&i[g]!=="-u"?(r.push(i[g].slice(0,-1)),n.push(i[++g]??"")):r.push(i[g]);let[o,l]=A({...e,args:r},"n:frp:S:U:kxeo:t:g:ql",{"lines:":"n",follow:"f",reverse:"r","priority:":"p","since:":"S","until:":"U",dmesg:"k",catalog:"x","pager-end":"e","output:":"o","identifier:":"t","grep:":"g","no-pager":"P","boot:":"b","list-boots":"B","disk-usage":"D","vacuum-size:":"V","vacuum-time:":"W",rotate:"R",utc:"z",quiet:"q","no-hostname":"H",verify:"y"});if(o.D)return e.out(`Archived and active journals take up ${t.jsize??"312.0M"} in the file system.
`),e.sh.note("journal-usage"),0;if(o.V||o.W||o.R){if(!U(e))return e.err(`Failed to vacuum: you need to be root.
`),1;if(o.V||o.W){let g=t.jsize??"312.0M";t.jsize=o.V?o.V.replace(/(\d+)([MG]).*/,(b,E,j)=>j==="G"?g:`${Math.min(parseFloat(g),+E).toFixed(1)}M`):"48.0M";for(let b=0;b<3;b++)e.err(`Deleted archived journal /var/log/journal/7c1f0e/system@0006${b}.journal (${g===t.jsize?"0B":"64.0M"}).
`);e.err(`Vacuuming done, freed ${g===t.jsize?"0B":`${(parseFloat(g)-parseFloat(t.jsize)).toFixed(1)}M`} of archived journals from /var/log/journal/7c1f0e.
`),e.sh.note("journal-vacuum")}return 0}if(o.B){let g=[...new Set(t.journal.map(b=>b.boot))].sort((b,E)=>b-E);return e.out(`IDX BOOT ID                          FIRST ENTRY                 LAST ENTRY
`+g.map(b=>{let E=t.journal.filter(j=>j.boot===b);return`${ce(b,3)} ${(b?"4be1":"9c07")+"d2a86f3e4b0c9a51e7d8c2b6f0a3"} ${N(b?E[0].t:t.boot)} ${N(E.at(-1).t)}
`}).join("")),e.sh.note("list-boots"),0}if(!he(e))return e.err(`Hint: You are currently not seeing messages from other users and the system.
      Users in groups 'adm', 'systemd-journal' can see all messages.
      Pass -q to turn off this notice.
No journal files were opened due to insufficient permissions.
`),1;let f=e.sh.now(),d=0,m=1/0;for(let[g,b]of[["S",E=>d=E],["U",E=>m=E]])if(o[g]){let E=Te(o[g],f);if(Number.isNaN(E))return e.err(`Failed to parse timestamp: ${o[g]}
`),1;b(E)}let $=[0,7];if(o.p){let g=j=>{let q=/^\d$/.test(j)?+j:Y.indexOf({error:"err",warn:"warning",critical:"crit",emergency:"emerg"}[j]??j);if(q<0||q>7)throw new R(`Unknown log level ${j}`);return q},[b,E]=o.p.split("..");$=E?[Math.min(g(b),g(E)),Math.max(g(b),g(E))]:[0,g(b)]}let p=null;if(o.g)try{p=new RegExp(o.g,/[A-Z]/.test(o.g)?"":"i")}catch{return e.err(`Bad pattern
`),1}for(let g of n)!t.file(L(g))&&t.journal.some(b=>b.unit===L(g));let v=n.map(L),a=l.map(g=>/^_PID=(\d+)$/.exec(g)?.[1]).find(Boolean),u=g=>(o.b===void 0&&!o.k?!0:g.boot===+(o.b??0))&&g.t>=d&&g.t<=m&&g.pri>=$[0]&&g.pri<=$[1]&&(!v.length||v.includes(g.unit))&&(!o.k||g.id==="kernel")&&(!o.t||g.id===o.t)&&(!p||p.test(g.msg))&&(!a||+a===g.pid),c={short:"%b %d %H:%M:%S","short-iso":"%FT%T+00:00","short-full":"%a %F %T UTC","short-precise":"%b %d %H:%M:%S.000000"},h=o.o??"short";if(!c[h]&&!["cat","json","json-pretty","verbose","short-unix"].includes(h))return e.err(`Unknown output format '${h}'.
`),1;let S=g=>h==="cat"?g.msg:h.startsWith("json")?JSON.stringify({__REALTIME_TIMESTAMP:String(g.t*1e3),PRIORITY:String(g.pri),_HOSTNAME:t.host,SYSLOG_IDENTIFIER:g.id,_PID:String(g.pid??""),_SYSTEMD_UNIT:g.unit??"",MESSAGE:g.msg},null,h==="json"?0:1):me(g,t.host,c[h]??"%b %d %H:%M:%S"),y=g=>e.tty?g:g.replace(/\x1b\[[\d;]*m/g,""),x=t.journal.filter(u),T=o.n==="all"?1/0:o.n!==void 0?parseInt(o.n):o.f?10:o.e?1e3:1/0;x.length>T&&(x=x.slice(-T)),o.r&&x.reverse(),e.sh.note("journal",e.args.join(" "));for(let g of v)e.sh.note("journal-unit",g);if(o.p&&e.sh.note("journal-pri",$[1]),!x.length&&!o.f)return e.out(`-- No entries --
`),0;let z=x.map((g,b)=>(o.b===void 0&&b&&x[b-1].boot!==g.boot?`-- Boot 9c07d2a86f3e4b0c9a51e7d8c2b6f0a3 --
`:"")+y(S(g))+`
`+(o.x&&/Failed to start|Failed with result/.test(g.msg)?`░░ Subject: ${/Failed to start/.test(g.msg)?"A start job for unit "+g.unit+" has failed":"Unit failed"}
░░ Defined-By: systemd
░░ The unit ${g.unit} has entered the 'failed' state with result 'exit-code'.
`:"")).join("");if(o.f){e.out(z),e.sh.note("journal-follow");let g=t.onlog;t.onlog=b=>{g?.(b),u(b)&&e.out(y(S(b))+`
`)};try{for(;;)await e.wait(500)}finally{t.onlog=g}}return e.tty&&!o.P&&e.term?.pager&&x.length>40?await e.term.pager(z,e,{end:!!o.e}):e.out(z),0};w.logger=e=>{let[t,i]=A(e,"t:p:isf:",{"tag:":"t","priority:":"p"}),s=e.vfs.sys,n=i.join(" ")||(e.stdin??"").trim(),[r,o]=(t.p??"user.notice").includes(".")?(t.p??"user.notice").split("."):["user",t.p],l=Y.indexOf({error:"err",warn:"warning"}[o]??o);if(l<0)return e.err(`logger: unknown priority name: ${o}
`),1;for(let f of n.split(`
`))s.log(t.t??e.who.name,f,{pri:l,fac:r,pid:t.i?s.procs.next++:null,unit:"session-412.scope"});e.sh.note("logged",t.t??e.who.name)};w.dmesg=async e=>{let[t]=A(e,"THwl:f:x",{ctime:"T",human:"H",follow:"w","level:":"l"});if(!U(e))return e.err(`dmesg: read kernel buffer failed: Operation not permitted
`),1;let i=D(e),s=t.l?.split(",").map(r=>Y.indexOf({warn:"warning"}[r]??r)),n=i.journal.filter(r=>r.id==="kernel"&&!r.boot&&(!s||s.includes(r.pri))).map(r=>`[${t.T?M("%a %b %e %H:%M:%S %Y",r.t):ce(((r.t-i.boot)/1e3).toFixed(6),12)}] ${r.msg}
`).join("");e.sh.note("dmesg"),await J(e,n)};function Ue(e){let t=[],i={},s=null,n=null;for(let r of e.split(`
`)){let o=r.replace(/#.*/,"").trim();if(!o)continue;if(n){o==="endscript"?n=null:s.post.push(o);continue}if(/\{$/.test(o)){s={globs:o.slice(0,-1).trim().split(/\s+/),post:[],...i},t.push(s);continue}if(o==="}"){s=null;continue}let[l,...f]=o.split(/\s+/);if(l==="postrotate"||l==="prerotate"){n=s??{};continue}(s??i)[l]=f.length?f.join(" "):!0}return t}w.logrotate=async e=>{let[t,i]=A(e,"dfvs:",{debug:"d",force:"f",verbose:"v","state:":"s"});if(!i[0])throw new R(`logrotate 3.21.0 - Copyright (C) 1995-2001 Red Hat, Inc.
Usage: logrotate [-dfv?] [-d|--debug] [-f|--force] [-v|--verbose] <configfile>`);if(!U(e)&&!t.d)return e.err(`error: error creating output file /var/lib/logrotate/status.tmp: Permission denied
`),1;let s=e.abs(i[0]),n=e.vfs.tryGet(s)?.t==="d"?[...e.vfs.get(s).c.keys()].map(l=>s+"/"+l):s==="/etc/logrotate.conf"?[...e.vfs.get("/etc/logrotate.d").c.keys()].map(l=>"/etc/logrotate.d/"+l):[s],r=l=>{(t.d||t.v)&&e.err(l+`
`)};t.d&&r(`WARNING: logrotate in debug mode does nothing except printing debug messages!  Consider using verbose mode (-v) instead if this is not what you want.
`);let o=0;for(let l of n){r("reading config file "+l);let f=Ue(e.vfs.read(l,e.who));for(let d of f){let m=d.rotate===void 0?0:+d.rotate,$=d.globs.flatMap(p=>{let v=O(p),a=new RegExp("^"+C(p).replace(/\./g,"\\.").replace(/\*/g,".*")+"$");return[...e.vfs.tryGet(v)?.c?.keys()??[]].filter(u=>a.test(u)).map(u=>v+"/"+u)});r(`
rotating pattern: ${d.globs.join(" ")}  ${t.f?"forced from command line ":d.size?d.size+" bytes ":Object.keys(d).find(p=>/ly$/.test(p))??"weekly"} (${m} rotations)`),!$.length&&!d.missingok&&(e.err(`error: stat of ${d.globs[0]} failed: No such file or directory
`),o=1);for(let p of $){let v=e.vfs.get(p);r(`considering log ${p}`);let a=e.vfs.size(v);if(d.notifempty&&!a){r("  log does not need rotating (log is empty)");continue}if(!t.f){let y=d.size&&parseFloat(d.size)*{k:1024,M:1048576,G:1073741824}[/[kMG]/.exec(d.size)?.[0]??""]||null;if(y?a<y:!t.d&&e.vfs.exists(p+".1")&&e.sh.now()-e.vfs.get(p+".1").m<864e5){r(`  log does not need rotating (${y?"log size is below the 'size' threshold":"log has been rotated at "+M("%F %H:%M",e.sh.now())+", less than a day ago"})`);continue}}if(r("  log needs rotating"),r(`rotating log ${p}, log->rotateCount is ${m}`),t.d)continue;let u=e.vfs,c=u.get(O(p)).c,h=C(p),S=y=>[`${h}.${y}.gz`,`${h}.${y}`].find(x=>c.has(x));for(let y=60;y>=1;y--){let x=S(y);if(!x)continue;let T=c.get(x);c.delete(x),y+1<=m&&c.set(x.replace(`.${y}`,`.${y+1}`),T)}if(m){if(d.compress&&!d.delaycompress)c.set(`${h}.1`,u.node("f",{data:v.data,bin:v.bin,u:v.u,g:v.g,mode:v.mode})),await w.gzip({...e,name:"gzip",args:[`${p}.1`],who:{name:"root",groups:["root"]},out(){},err(){}});else{let y=u.node("f",{data:v.data,bin:v.bin,u:v.u,g:v.g,mode:v.mode,m:v.m});v.fake&&(y.fake=v.fake),c.set(`${h}.1`,y)}d.compress&&d.delaycompress&&c.has(`${h}.2`)&&await w.gzip({...e,name:"gzip",args:[`${p}.2`],out(){},err(){}})}if(v.data="",delete v.fake,v.m=e.sh.now(),typeof d.create=="string"){let[y,x,T]=d.create.split(" ");v.mode=parseInt(y,8),v.u=x??v.u,v.g=T??v.g}u.changed("write",p),e.sh.note("rotated",p)}d.post.length&&$.length&&!t.d&&(r("running postrotate script"),await e.vfs.sys.runAs("root",d.post.join(`
`)))}}return o};var Ae=e=>"/var/spool/cron/crontabs/"+e,Me=`# Edit this file to introduce tasks to be run by cron.
#
# Each line: minute hour day-of-month month day-of-week command
# For example, a backup of your home every week at 5 a.m.:
# 0 5 * * 1 tar -zcf /var/backups/home.tgz /home/
#
# m h  dom mon dow   command
`;w.crontab=async e=>{let[t,i]=A(e,"leru:i"),s=t.u??e.who.name;if(t.u&&!U(e)&&t.u!==e.who.name)return e.err(`must be privileged to use -u
`),1;if(!e.sh.users[s]||s==="_groups")return e.err(`crontab:  user '${s}' unknown
`),1;let n=Ae(s),r=e.vfs.tryGet(n),o=d=>{e.vfs.put(n,{data:d.endsWith(`
`)?d:d+`
`,owner:s,group:"crontab",mode:384,mtime:e.sh.now()}),e.vfs.sys?.log("crontab",`(${e.who.name}) REPLACE (${s})`,{pid:e.sh.procs.next++,unit:"cron.service"}),e.sh.note("crontab",s)};if(t.l)return r?(e.out(r.data),e.sh.note("crontab-list",s),0):(e.err(`no crontab for ${s}
`),1);if(t.r)return r?(t.i&&!/^y/i.test(await e.term.ask(`crontab: really delete ${s}'s crontab? (y/n) `))||(e.vfs.remove(n,null),e.sh.note("crontab-removed",s)),0):(e.err(`no crontab for ${s}
`),1);let l=(d,m)=>{let $=X(d).errors;for(let[p,v]of $)e.err(`"${m}":${p}: ${v}
`);return $.length&&e.err(`errors in crontab file, can't install.
`),$.length>0};if(t.e){r||e.err(`no crontab for ${s} - using an empty one
`);let d="/tmp/crontab."+Math.random().toString(36).slice(2,8),m=r?.data??Me;e.vfs.put(d,{data:m,owner:e.who.name,mode:384});try{for(;;){let $=e.sh.get("EDITOR")||"nano";await(/vi/.test($)?e.term.vim:e.term.nano).call(e.term,d,d,e);let p=e.vfs.tryGet(d)?.data??m;if(p===m)return e.err(`No modification made
`),0;if(!l(p,d))return e.err(`crontab: installing new crontab
`),o(p),0;if(e.sh.note("crontab-error"),!/^y/i.test(await e.term.ask("Do you want to retry the same edit? (y/n) ")))return 1}}finally{e.vfs.tryGet(d)&&e.vfs.remove(d,null)}}if(!i[0]&&(e.stdin===void 0||e.stdin===null||e.tty&&!e.stdin))throw new R(`crontab: usage error: file name or - (for stdin) must be specified
usage:	crontab [-u user] file
	crontab [ -u user ] [ -i ] { -e | -l | -r }`);let f=!i[0]||i[0]==="-"?e.stdin??"":e.vfs.read(e.abs(i[0]),e.who);if(l(f,i[0]??"-"))return 1;o(f)};w["run-parts"]=async e=>{let[t,i]=A(e,"v",{report:"r",test:"t",list:"l",verbose:"v"}),s=e.abs(i[0]??"");if(e.vfs.tryGet(s)?.t!=="d")return e.err(`run-parts: failed to open directory ${i[0]}: No such file or directory
`),1;let n=0;for(let[r,o]of e.vfs.list(s,e.who))if(!(!/^[\w-]+$/.test(r)||o.t!=="f")){if(t.l||t.t){(t.l||e.vfs.can(o,"x",e.who))&&e.out(`${i[0].replace(/\/$/,"")}/${r}
`);continue}e.vfs.can(o,"x",e.who)&&(o.bin||(n=await e.sh.invoke([s+"/"+r],e.io)||n))}return n};w.at=async e=>{let[t,i]=A(e,"lcd:f:mq:"),s=D(e);if(t.l)return w.atq(e);if(t.d)return w.atrm({...e,args:[t.d,...i]});let n=i.join(" ").toLowerCase(),r=e.sh.now(),o=864e5,l=Math.floor(r/o)*o,f=NaN,d,m=/\+\s*(\d+)\s*(minute|min|hour|day|week)s?$/.exec(n),$=m?n.slice(0,m.index).trim():n;if(!$||$==="now")f=m||$?r:NaN;else if((d=/^(\d{1,2})(?::?(\d\d))?\s*(am|pm)?(?:\s+(today|tomorrow))?$/.exec($))||(d=/^(noon|midnight|teatime)(?:\s+(today|tomorrow))?$/.exec($))){let a={noon:12,midnight:0,teatime:16}[d[1]]??+d[1]%(d[3]?12:24);d[3]==="pm"&&(a+=12);let u=d[4]??(isNaN(+d[1])?d[2]:null);f=l+(a*60+(isNaN(+d[1])?0:+(d[2]??0)))*6e4,(u==="tomorrow"||f<=r)&&(f+=o)}if(m&&(f+=m[1]*{minute:6e4,min:6e4,hour:36e5,day:o,week:7*o}[m[2]]),Number.isNaN(f))return e.err("syntax error. Last token seen: "+(i.at(-1)??"")+`
Garbled time
`),1;let p=t.f?e.vfs.read(e.abs(t.f),e.who):e.stdin;if(e.tty&&!p&&!t.f){e.err(`warning: commands will be executed using /bin/sh
`);let a=[];for(;;){let u;try{u=await e.term.ask("at> ")}catch(c){if(c instanceof K)return 1;break}if(u==null||u===""||u===""&&a.length||u==="<EOT>")break;u&&a.push(u)}p=a.join(`
`),e.out(`at> <EOT>
`)}if(!p?.trim())return e.err(`at: refusing to create job without a command
`),1;let v=s.atid=(s.atid??6)+1;f=Math.floor(f/6e4)*6e4,s.at.push({id:v,t:f,cmd:p.trim(),user:e.who.name,cwd:e.sh.cwd}),e.err(`job ${v} at ${M("%a %b %e %H:%M:00 %Y",f)}
`),e.sh.note("at-job",v)};w.atq=e=>{for(let t of D(e).at.filter(i=>U(e)||i.user===e.who.name))e.out(`${t.id}	${M("%a %b %e %H:%M:00 %Y",t.t)} a ${t.user}
`);e.sh.note("atq")};w.atrm=e=>{let t=D(e),i=0;for(let s of e.args){let n=t.at.find(r=>r.id===+s);n?t.at=t.at.filter(r=>r!==n):(e.err(`Cannot find jobid ${s}
`),i=1)}return e.sh.note("sys"),i};var B=(e,t,i,s)=>{let n=e.tryGet(t);if(!n)return;let r=n.data.split(`
`).filter(Boolean),o=r.findIndex(l=>l.startsWith(i+":"));s==null?o>=0&&r.splice(o,1):o>=0?r[o]=s:r.push(s),n.data=r.join(`
`)+`
`,n.m=e.now()},ee=e=>Math.floor(e/864e5);function F(e,t){let i=e.vfs,s=i.tryGet("/etc/shadow")?.data;je(e,t),s!==i.tryGet("/etc/shadow")?.data&&(i.by=e.name,i.changed("write","/etc/shadow"),i.by=null)}function je(e,t){let i=e.vfs,s=e.sh.users[t];if(!s){B(i,"/etc/passwd",t,null),B(i,"/etc/shadow",t,null);return}B(i,"/etc/passwd",t,`${t}:x:${s.uid}:${s.gid}:${s.gecos??""}:${s.home}:${s.shell??"/bin/bash"}`);let n=i.tryGet("/etc/shadow")?.data.split(`
`).find(o=>o.startsWith(t+":"))?.split(":"),r=s.password?"$y$j9T$"+btoa(t+s.password.length+"salt").slice(0,12)+"$"+btoa(t+"|simulated|"+s.password.length*7).replace(/=/g,""):n?.[1]?.replace(/^!+/,"")||"!";s.locked&&(r="!"+r.replace(/^!/,"")),B(i,"/etc/shadow",t,[t,r,s.last??ee(e.sh.now()),s.min??0,s.max??99999,s.warn??7,s.inactive??"",s.expire??"",""].join(":"))}function _(e,t){let i=e.sh.users,s=i._groups[t];if(s===void 0)return B(e.vfs,"/etc/group",t,null);B(e.vfs,"/etc/group",t,`${t}:x:${s}:${Object.keys(i).filter(n=>n!=="_groups"&&i[n].groups.includes(t)&&i[n].group!==t).join(",")}`)}var H=(e,t)=>U(e)?!1:(e.err(`${e.name}: Permission denied.
${e.name}: cannot lock ${t}; try again later.
`),!0),pe=(e,t)=>{let i=new Set([...Object.entries(e).filter(([n])=>n!=="_groups").map(([,n])=>n.uid),...Object.values(e._groups)]);if(t){let n=999;for(;i.has(n);)n--;return n}let s=1005;for(;i.has(s);)s++;return s},ge=(e,t,i)=>{let s=e.sh.users,n=i.uid??pe(s,i.sys),r=t;i.gid?r=s._groups[i.gid]!==void 0?i.gid:Object.keys(s._groups).find(l=>s._groups[l]===+i.gid):s._groups[t]=n;let o=i.home??"/home/"+t;s[t]={uid:n,gid:s._groups[r],group:r,groups:[r,...i.groups??[]],home:o,password:null,locked:!0,gecos:i.gecos??"",shell:i.shell??"/bin/sh",last:ee(e.sh.now()),expire:i.expire},_(e,r);for(let l of i.groups??[])_(e,l);if(F(e,t),i.make){e.vfs.put(o,{type:"d",owner:t,group:r,mode:488,mtime:e.sh.now()});for(let l of[".bashrc",".profile",".bash_logout"]){let f=e.vfs.tryGet("/etc/skel/"+l)??e.vfs.tryGet("/home/learner/"+l);f&&e.vfs.put(o+"/"+l,{data:f.data,owner:t,group:r,mtime:e.sh.now()})}}e.vfs.sys?.log("useradd",`new user: name=${t}, UID=${n}, GID=${s._groups[r]}, home=${o}, shell=${i.shell??"/bin/sh"}, from=/dev/pts/0`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.sh.note("user-added",t)},Q=e=>e===""||e==="-1"?"":/^\d+$/.test(e)?+e:ee(Date.parse(e+"T00:00:00Z"));w.useradd=e=>{let[t,i]=A(e,"mMs:G:g:c:d:u:re:UND",{"create-home":"m","shell:":"s","groups:":"G","gid:":"g","comment:":"c","home-dir:":"d","uid:":"u",system:"r","expiredate:":"e"},{code:2});if(t.D)return e.out(`GROUP=100
HOME=/home
INACTIVE=-1
EXPIRE=
SHELL=/bin/sh
SKEL=/etc/skel
CREATE_MAIL_SPOOL=no
`),0;if(!i[0])throw new R(`Usage: useradd [options] LOGIN
       useradd -D

Options:
  -c, --comment COMMENT         full name or note
  -d, --home-dir HOME_DIR       home directory
  -e, --expiredate YYYY-MM-DD   the account stops working on this day
  -G, --groups GROUPS           extra groups
  -m, --create-home             create the home directory
  -r, --system                  create a system account
  -s, --shell SHELL             login shell
  -u, --uid UID                 user ID`,2);if(H(e,"/etc/passwd"))return 1;let s=e.sh.users,n=i[0];if(s[n])return e.err(`useradd: user '${n}' already exists
`),9;if(!/^[a-z_][a-z0-9_-]*$/.test(n))return e.err(`useradd: invalid user name '${n}': use --badname to ignore
`),3;let r=t.G?.split(",")??[];for(let o of r)if(s._groups[o]===void 0)return e.err(`useradd: group '${o}' does not exist
`),6;if(t.s&&!e.vfs.exists(t.s)&&e.err(`useradd: Warning: missing or non-executable shell '${t.s}'
`),t.u&&Object.values(s).some(o=>o.uid===+t.u))return e.err(`useradd: UID ${t.u} is not unique
`),4;ge(e,n,{uid:t.u&&+t.u,sys:t.r,gid:t.g,home:t.d,groups:r,gecos:t.c,shell:t.s,make:t.m,expire:t.e&&Q(t.e)})};w.adduser=async e=>{let[t,i]=A(e,"q",{system:"S",group:"g","disabled-password":"D","gecos:":"G","shell:":"s","home:":"h","ingroup:":"i","no-create-home":"n"});if(!U(e))return e.err(`fatal: Only root may add a user or group to the system.
`),1;let s=e.sh.users,[n,r]=i;if(r)return s._groups[r]===void 0?(e.err(`fatal: The group \`${r}' does not exist.
`),1):s[n]?(e.out(`info: Adding user \`${n}' to group \`${r}' ...
`),s[n].groups.includes(r)||s[n].groups.push(r),_(e,r),e.sh.note("member",n),0):(e.err(`fatal: The user \`${n}' does not exist.
`),1);if(!n)throw new R(`Usage: adduser [--shell SHELL] [--gecos GECOS] [--system] USER
       adduser USER GROUP`);if(s[n])return e.err(`fatal: The user \`${n}' already exists.
`),1;if(!/^[a-z][-a-z0-9_]*$/.test(n))return e.err(`fatal: Please enter a username matching the regular expression configured via the NAME_REGEX configuration variable.
`),1;ge(e,n,{sys:t.S,shell:t.s??(t.S?"/usr/sbin/nologin":"/bin/bash"),home:t.h??(t.S?"/nonexistent":void 0),make:!t.S&&!t.n,gecos:t.G});let o=s[n];if(e.out(`info: Adding user \`${n}' ...
info: Adding new group \`${n}' (${o.gid}) ...
info: Adding new user \`${n}' (${o.uid}) with group \`${n} (${o.gid})' ...
${t.S?"":`info: Creating home directory \`${o.home}' ...
info: Copying files from \`/etc/skel' ...
`}`),t.S||t.D)return 0;if(await $e(e,n),t.G===void 0){e.out(`Changing the user information for ${n}
Enter the new value, or press ENTER for the default
`),o.gecos=await e.term.ask("	Full Name []: ");for(let l of["Room Number","Work Phone","Home Phone","Other"])await e.term.ask(`	${l} []: `);await e.term.ask("Is the information correct? [Y/n] "),F(e,n)}e.sh.note("user-added",n)};async function $e(e,t){for(let i=0;i<3;i++){let s=await e.term.ask("New password: ",{secret:!0});if(s.length<8&&(e.err(`BAD PASSWORD: The password is shorter than 8 characters
`),!U(e)))continue;let n=await e.term.ask("Retype new password: ",{secret:!0});if(s!==n){e.err(`Sorry, passwords do not match.
`);continue}let r=e.sh.users[t];return r.password=s,r.locked=!1,r.last=ee(e.sh.now()),F(e,t),e.vfs.sys?.log("passwd",`pam_unix(passwd:chauthtok): password changed for ${t}`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.out(`passwd: password updated successfully
`),e.sh.note("passwd-set",t),!0}return e.err(`passwd: Have exhausted maximum number of retries for service
passwd: password unchanged
`),!1}w.passwd=async e=>{let[t,i]=A(e,"luSden:x:",{lock:"l",unlock:"u",status:"S",delete:"d",expire:"e"}),s=i[0]??e.who.name,n=e.sh.users;if(!n[s]||s==="_groups")return e.err(`passwd: user '${s}' does not exist
`),1;if(s!==e.who.name&&!U(e))return e.err(`passwd: You may not view or modify password information for ${s}.
`),1;let r=n[s];return t.S?(e.out(`${s} ${r.locked?"L":r.password||/^\$/.test(e.vfs.tryGet("/etc/shadow")?.data.split(`
`).find(o=>o.startsWith(s+":"))?.split(":")[1]??"")?"P":"L"} ${M("%F",(r.last??20380)*864e5)} ${r.min??0} ${r.max??99999} ${r.warn??7} ${r.inactive??-1}
`),e.sh.note("passwd-status",s),0):t.l||t.u||t.d||t.e?U(e)?(t.l&&(r.locked=!0),t.u&&(r.locked=!1),t.e&&(r.last=0),t.d&&(r.password=null,r.locked=!1),F(e,s),e.out(`passwd: password changed.
`),e.sh.note(t.l?"user-locked":"sys",s),0):(e.err(`passwd: Permission denied.
`),1):!U(e)&&(e.out(`Changing password for ${s}.
`),await e.term.ask("Current password: ",{secret:!0})!==r.password)?(e.err(`passwd: Authentication token manipulation error
passwd: password unchanged
`),10):await $e(e,s)?0:10};w.chpasswd=e=>{if(H(e,"/etc/passwd"))return 1;for(let t of(e.stdin??"").trim().split(`
`)){let[i,...s]=t.split(":");if(!e.sh.users[i])return e.err(`chpasswd: (line 1, user ${i}) password not changed
`),1;Object.assign(e.sh.users[i],{password:s.join(":"),locked:!1}),F(e,i)}e.sh.note("passwd-set")};w.usermod=e=>{let[t,i]=A(e,"aG:g:s:LUl:d:me:c:u:r",{append:"a","groups:":"G","gid:":"g","shell:":"s",lock:"L",unlock:"U","login:":"l","home:":"d","move-home":"m","expiredate:":"e","comment:":"c"},{code:2});if(!i[0]||!Object.keys(t).length)throw new R(`Usage: usermod [options] LOGIN

Options:
  -a, --append       add to the groups in -G, and keep the others
  -G, --groups       extra groups. Without -a this REPLACES the list
  -L, --lock         lock the password
  -U, --unlock       unlock the password
  -s, --shell        login shell
  -e, --expiredate   the account stops working on this day`,2);if(H(e,"/etc/passwd"))return 1;let s=e.sh.users,n=i[0],r=s[n];if(!r||n==="_groups")return e.err(`usermod: user '${n}' does not exist
`),6;if(t.G!==void 0){let o=t.G.split(",").filter(Boolean);for(let f of o)if(s._groups[f]===void 0)return e.err(`usermod: group '${f}' does not exist
`),6;let l=r.groups;r.groups=t.a?[...new Set([...l,...o])]:[r.group,...o.filter(f=>f!==r.group)];for(let f of new Set([...l,...r.groups]))_(e,f);e.sh.note("member",n),t.a||e.sh.note("groups-replaced",n)}t.g&&(r.group=t.g,r.gid=s._groups[t.g],r.groups=[...new Set([t.g,...r.groups])]),t.s&&(r.shell=t.s),t.L&&(r.locked=!0),t.U&&(r.locked=!1),t.c!==void 0&&(r.gecos=t.c),t.e!==void 0&&(r.expire=Q(t.e)),t.d&&(t.m&&e.vfs.exists(r.home)&&e.vfs.move(r.home,t.d,null),r.home=t.d),t.l&&(s[t.l]=r,delete s[n],F(e,n),n=t.l),F(e,n),e.sh.note("user-changed",n)};w.userdel=e=>{let[t,i]=A(e,"rf",{remove:"r",force:"f"});if(!i[0])throw new R(`Usage: userdel [options] LOGIN

Options:
  -r, --remove    remove home directory and mail spool`,2);if(H(e,"/etc/passwd"))return 1;let s=e.sh.users,n=i[0],r=s[n];if(!r||n==="_groups")return e.err(`userdel: user '${n}' does not exist
`),6;let o=e.sh.procs.list.find(f=>f.user===n);if(o&&!t.f)return e.err(`userdel: user ${n} is currently used by process ${o.pid}
`),8;let l=r.groups;delete s[n],l.includes(n)&&!Object.keys(s).some(f=>f!=="_groups"&&s[f].group===n)&&delete s._groups[n],F(e,n);for(let f of l)_(e,f);if(t.r)e.vfs.exists(r.home)&&e.vfs.remove(r.home,null,{recursive:!0}),e.err(`userdel: ${n} mail spool (/var/mail/${n}) not found
`);else for(let f of e.vfs.descend("/home"))f.node.u===n&&(f.node.u=String(r.uid));e.sh.note("user-deleted",n)};w.deluser=e=>{let t=e.args.filter(i=>!i.startsWith("-"));return t[1]?w.gpasswd({...e,name:"gpasswd",args:["-d",t[0],t[1]]}):w.userdel({...e,name:"userdel",args:[...e.args.includes("--remove-home")?["-r"]:[],...t]})};w.groupadd=e=>{let[t,i]=A(e,"g:rf",{"gid:":"g",system:"r"});if(!i[0])throw new R("Usage: groupadd [options] GROUP",2);if(H(e,"/etc/group"))return 1;let s=e.sh.users._groups;if(s[i[0]]!==void 0)return e.err(`groupadd: group '${i[0]}' already exists
`),9;s[i[0]]=t.g?+t.g:pe(e.sh.users,t.r),_(e,i[0]),e.sh.note("group-added",i[0])};w.addgroup=w.groupadd;w.groupdel=e=>{if(H(e,"/etc/group"))return 1;let t=e.sh.users,i=e.args[0];if(t._groups[i]===void 0)return e.err(`groupdel: group '${i}' does not exist
`),6;let s=Object.keys(t).find(n=>n!=="_groups"&&t[n].group===i);if(s)return e.err(`groupdel: cannot remove the primary group of user '${s}'
`),8;for(let n of Object.keys(t))n!=="_groups"&&(t[n].groups=t[n].groups.filter(r=>r!==i));delete t._groups[i],_(e,i),e.sh.note("group-deleted",i)};w.gpasswd=e=>{let[t,i]=A(e,"a:d:M:",{"add:":"a","delete:":"d"}),s=i[0],n=t.a??t.d,r=e.sh.users;if(!n||!s)throw new R("Usage: gpasswd [-a USER | -d USER] GROUP");if(!U(e))return e.err(`gpasswd: Permission denied.
`),1;if(r._groups[s]===void 0)return e.err(`gpasswd: group '${s}' does not exist in /etc/group
`),1;if(!r[n])return e.err(`gpasswd: user '${n}' does not exist
`),3;if(t.a)e.out(`Adding user ${n} to group ${s}
`),r[n].groups.includes(s)||r[n].groups.push(s);else{if(!r[n].groups.includes(s))return e.err(`gpasswd: user '${n}' is not a member of '${s}'
`),3;e.out(`Removing user ${n} from group ${s}
`),r[n].groups=r[n].groups.filter(o=>o!==s)}_(e,s),e.sh.note("member",n)};w.chage=e=>{let[t,i]=A(e,"lE:M:m:W:d:I:",{list:"l","expiredate:":"E","maxdays:":"M","mindays:":"m","warndays:":"W","lastday:":"d","inactive:":"I"}),s=i[0],n=e.sh.users[s];if(!s)throw new R(`Usage: chage [options] LOGIN

Options:
  -d, --lastday       set the date of the last password change. 0 forces a new one
  -E, --expiredate    the account stops working on this day
  -l, --list          show the settings
  -M, --maxdays       a password is valid for this many days`,2);if(!U(e)&&!(t.l&&s===e.who.name))return e.err(`chage: Permission denied.
`),1;if(!n)return e.err(`chage: user '${s}' does not exist in /etc/passwd
`),1;if(t.l){let r=l=>M("%b %d, %Y",l*864e5),o=n.last??20380;return e.out(`Last password change					: ${o===0?"password must be changed":r(o)}
Password expires					: ${o===0?"password must be changed":(n.max??99999)>=99999?"never":r(o+n.max)}
Password inactive					: ${o===0?"password must be changed":"never"}
Account expires						: ${n.expire===""||n.expire==null?"never":r(n.expire)}
Minimum number of days between password change		: ${n.min??0}
Maximum number of days between password change		: ${n.max??99999}
Number of days of warning before password expires	: ${n.warn??7}
`),e.sh.note("chage-list",s),0}if(t.E!==void 0){let r=Q(t.E);if(Number.isNaN(r))return e.err(`chage: invalid date '${t.E}'
`),2;n.expire=r}t.M!==void 0&&(n.max=+t.M),t.m!==void 0&&(n.min=+t.m),t.W!==void 0&&(n.warn=+t.W),t.d!==void 0&&(n.last=Q(t.d)),F(e,s),e.sh.note("user-changed",s)};w.getent=e=>{let[t,...i]=e.args,s={passwd:"/etc/passwd",group:"/etc/group",shadow:"/etc/shadow",hosts:"/etc/hosts"}[t];if(!s)return e.err(`Unknown database: ${t??""}
Try \`getent --help' or \`getent --usage' for more information.
`),1;let n=e.vfs.read(s,e.who).trim().split(`
`);if(!i.length)return e.out(n.join(`
`)+`
`),0;let r=0;for(let o of i){let l=t==="hosts"?n.find(f=>f.split(/\s+/).includes(o)):n.find(f=>{let d=f.split(":");return d[0]===o||d[2]===o});l?e.out(l+`
`):r=2}return e.sh.note("getent",t),r};function ve(e){let t=[],i=[],s={},n=["/etc/sudoers",...[...e.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(r=>!/[.~]/.test(r)).sort().map(r=>"/etc/sudoers.d/"+r)];for(let r of n){let o=e.tryGet(r);if(!o?.data)continue;let l=ae(o.data,r);if(i.push(...l),!l.length)for(let f of o.data.replace(/\\\n/g," ").split(`
`)){let d=f.replace(/(^|\s)#(?!include).*/,"").trim();if(!d||/^(Defaults|@include|#include)/.test(d))continue;let m;if(m=/^(User|Cmnd|Runas|Host)_Alias\s+([A-Z_\d]+)\s*=\s*(.*)$/.exec(d)){s[m[2]]=m[3].split(/\s*,\s*/);continue}if(m=/^(\S+)\s+(\S+?)\s*=\s*(?:\(([^)]*)\)\s*)?(.*)$/.exec(d),!m)continue;let $=(s[m[1]]??m[1].split(",")).map(a=>a.trim()),p=!1,v=m[4].split(/\s*,\s*/).flatMap(a=>{let u;for(;u=/^(NOPASSWD|PASSWD|NOEXEC|SETENV):\s*/.exec(a);)p=u[1]==="NOPASSWD"?!0:u[1]==="PASSWD"?!1:p,a=a.slice(u[0].length);return(s[a]??[a]).map(c=>({cmd:c,np:p}))});t.push({who:$,runas:(m[3]??"root").split(":")[0].split(",").map(a=>a.trim()),cmds:v,file:r,text:d})}}return{rules:t,errors:i}}function ae(e,t){let i=[];return e.replace(/\\\n/g," ").split(`
`).forEach((n,r)=>{let o=n.replace(/(^|\s)#(?!include).*/,"").trim();if(!o||/^(Defaults\b|@includedir|@include|#includedir)/.test(o)||/^(User|Cmnd|Runas|Host)_Alias\s+[A-Z][A-Z\d_]*\s*=\s*\S/.test(o))return;let l=/^(\S+)\s+([\w.!-]+|ALL)\s*=\s*(?:\([\w\s:,%*-]*\)\s*)?((?:(?:NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)*)(\S.*)$/.exec(o);if(!l){i.push(`${t}:${r+1}:${Math.max(1,o.length)}: syntax error
${n}
${" ".repeat(Math.max(0,o.length-1))}^`);return}for(let f of l[4].split(/\s*,\s*/)){let d=f.replace(/^((NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)+/,"");/^!?(ALL|[A-Z][A-Z_\d]*|\/\S.*|sudoedit\b.*|list)$/.test(d)||i.push(`${t}:${r+1}:${n.indexOf(d)+1}: expected a fully-qualified path name
${n}
${" ".repeat(Math.max(0,n.indexOf(d)))}^${"~".repeat(Math.max(0,d.length-1))}`)}}),i}var fe=e=>new RegExp("^"+e.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$");function ze(e,t,i,s,n){let r=null;for(let o of ve(e).rules)if(o.who.some(l=>l==="ALL"||l===t.name||l[0]==="%"&&t.groups.includes(l.slice(1)))&&!(!o.runas.includes("ALL")&&!o.runas.includes(i)))for(let l of o.cmds){let f=l.cmd[0]==="!",d=f?l.cmd.slice(1):l.cmd,m=[s,...n].join(" "),[$,...p]=d.split(/\s+/);(d==="ALL"||($.endsWith("/")?O(s)+"/"===$:fe($).test(s)&&(!p.length||(p.join(" ")==='""'?!n.length:fe(d).test(m)))))&&(r=f?null:l)}return r}function qe(e,t){let i=[];for(let s of ve(e).rules)s.who.some(n=>n==="ALL"||n===t.name||n[0]==="%"&&t.groups.includes(n.slice(1)))&&i.push(`    (${(/=\s*\(([^)]+)\)/.exec(s.text)?.[1]??"root").split(":").map(n=>n.split(",").map(r=>r.trim()).join(", ")).filter(Boolean).join(" : ")}) ${s.cmds.map(n=>(n.np?"NOPASSWD: ":"")+n.cmd).join(", ")}`);return i}w.visudo=async e=>{let[t,i]=A(e,"cf:q",{check:"c","file:":"f"});if(!U(e))return e.err(`visudo: /etc/sudoers: Permission denied
`),1;let s=e.abs(t.f??i[0]??"/etc/sudoers");if(t.c){let r=t.f||i[0]?[s]:["/etc/sudoers",...[...e.vfs.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(l=>!/[.~]/.test(l)).map(l=>"/etc/sudoers.d/"+l)],o=0;for(let l of r){let f=e.vfs.tryGet(l);if(!f)return e.err(`visudo: unable to open ${l}: No such file or directory
`),1;let d=ae(f.data,l);d.length?(o=1,e.err(d.join(`
`)+`
`)):f.mode!==288&&l!=="/etc/sudoers"&&f.mode&18?(o=1,e.err(`${l}: bad permissions, should be mode 0440
`)):e.out(`${l}: parsed OK
`)}return e.sh.note("visudo-check",o),o}let n=s+".tmp";e.vfs.put(n,{data:e.vfs.tryGet(s)?.data??"",mode:288}),e.vfs.get(n).mode=416;try{for(;;){await e.term.nano(n,n,e);let r=e.vfs.tryGet(n)?.data??"",o=ae(r,s);if(!o.length)return r.trim()&&(e.vfs.put(s,{data:r,mode:288,mtime:e.sh.now()}),e.sh.note("wrote",s),e.sh.note("visudo",s)),0;e.err(o.join(`
`)+`
`);let l=(await e.term.ask("What now? ")).trim().toLowerCase();if(l==="x")return 1;if(l==="q")return e.vfs.put(s,{data:r,mode:288}),0}}finally{e.vfs.tryGet(n)&&e.vfs.remove(n,null)}};w.setfacl=e=>{let[t,i]=A(e,"m:x:bRd",{"modify:":"m","remove:":"x","remove-all":"b",recursive:"R"});for(let s of i){let n=e.abs(s),r=t.R?[...e.vfs.descend(n,e.who)].map(o=>o.node):[e.vfs.get(n,{who:e.who})];for(let o of r){if(!U(e)&&o.u!==e.who.name)return e.err(`setfacl: ${s}: Operation not permitted
`),1;if(t.b){delete o.acl;continue}o.acl??={u:{},g:{}};for(let l of(t.m??t.x??"").split(",")){let[f,d,m]=l.split(":"),$=/^u/.test(f)?"u":/^g/.test(f)?"g":null;if(!$||!d||($==="u"?!e.sh.users[d]:e.sh.users._groups[d]===void 0))return e.err(`setfacl: Option -${t.m?"m":"x"}: Invalid argument near character 1
`),2;t.x?delete o.acl[$][d]:o.acl[$][d]=/^\d$/.test(m)?+m:[...m??""].reduce((p,v)=>p+({r:4,w:2,x:1}[v]??0),0)}!Object.keys(o.acl.u).length&&!Object.keys(o.acl.g).length&&delete o.acl}e.vfs.changed("meta",n),e.sh.note("acl",n)}};w.getfacl=e=>{let t=i=>(i&4?"r":"-")+(i&2?"w":"-")+(i&1?"x":"-");for(let i of e.args.filter(s=>s[0]!=="-")){let s=e.vfs.get(e.abs(i),{who:e.who});e.out(`# file: ${i.replace(/^\//,"")}
# owner: ${s.u}
# group: ${s.g}
user::${t(s.mode>>6)}
${Object.entries(s.acl?.u??{}).map(([n,r])=>`user:${n}:${t(r)}
`).join("")}group::${t(s.mode>>3)}
${Object.entries(s.acl?.g??{}).map(([n,r])=>`group:${n}:${t(r)}
`).join("")}${s.acl?`mask::${t([...Object.values(s.acl.u),...Object.values(s.acl.g),s.mode>>3&7].reduce((n,r)=>n|r,0))}
`:""}other::${t(s.mode)}

`),e.sh.note("getfacl",e.abs(i))}};w.hostnamectl=e=>{let t=D(e),[i,s]=e.args;if(i==="set-hostname"||i==="hostname"&&s)return U(e)?(t.host=s,e.sh.host=s,e.vfs.put("/etc/hostname",{data:s+`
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
`)};w.timedatectl=e=>{let t=D(e),[i,s]=e.args;if(i==="set-timezone")return U(e)?/^(Etc\/UTC|UTC|[A-Z][a-z]+\/[A-Z][A-Za-z_]+)$/.test(s??"")?(t.tz=s,e.vfs.put("/etc/timezone",{data:s+`
`}),0):(e.err(`Failed to set time zone: Invalid or not installed time zone '${s}'
`),1):(e.err(`Failed to set time zone: Interactive authentication required.
`),1);if(i==="list-timezones")return e.out(`Africa/Lagos
America/New_York
Asia/Kolkata
Asia/Tokyo
Australia/Sydney
Etc/UTC
Europe/Berlin
Europe/London
`),0;if(i==="show"){let n=t.isActive("systemd-timesyncd.service")?"yes":"no",r=M("%a %F %T",e.sh.now())+" UTC";return e.out(`Timezone=${t.tz??"Etc/UTC"}
LocalRTC=no
CanNTP=yes
NTP=${n}
NTPSynchronized=${n}
TimeUSec=${r}
RTCTimeUSec=${r}
`),0}if(i==="timesync-status")return e.out(`       Server: 10.20.4.1 (ntp.harbourline.lab)
Poll interval: 34min 8s (min: 32s; max 34min 8s)
         Leap: normal
      Version: 4
      Stratum: 3
`),0;if(i&&!/^(-.*|status|set-\w[\w-]*|show-timesync|ntp-servers|revert)$/.test(i))return e.err(`Unknown command verb ${i}.
`),1;e.out(`               Local time: ${M("%a %F %T",e.sh.now())} UTC
           Universal time: ${M("%a %F %T",e.sh.now())} UTC
                 RTC time: ${M("%a %F %T",e.sh.now())}
                Time zone: ${t.tz??"Etc/UTC"} (UTC, +0000)
System clock synchronized: ${t.isActive("systemd-timesyncd.service")?"yes":"no"}
              NTP service: ${t.isActive("systemd-timesyncd.service")?"active":"inactive"}
          RTC in local TZ: no
`),e.sh.note("timedatectl")};w.nginx=e=>{let[t]=A(e,"tvTs:");if(t.v)return e.err(`nginx version: nginx/1.24.0 (Ubuntu)
`),0;if(!U(e))return e.err(`nginx: [warn] the "user" directive makes sense only if the master process runs with super-user privileges, ignored in /etc/nginx/nginx.conf:1
nginx: [emerg] open() "/run/nginx.pid" failed (13: Permission denied)
nginx: configuration file /etc/nginx/nginx.conf test failed
`),1;let i=Re(e.vfs);if(i.length)return e.err(i.join(`
`)+`
nginx: configuration file /etc/nginx/nginx.conf test failed
`),e.sh.note("nginx-test","bad"),1;e.err(`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
`),e.sh.note("nginx-test","ok")};function Re(e){let t=[],i=["/etc/nginx/nginx.conf",...[...e.tryGet("/etc/nginx/sites-enabled")?.c?.keys()??[]].map(s=>"/etc/nginx/sites-enabled/"+s)];for(let s of i){let n=e.tryGet(s)?.data;if(n==null){t.push(`nginx: [emerg] open() "${s}" failed (2: No such file or directory) in /etc/nginx/nginx.conf:14`);continue}let r=0,o=n.split(`
`);for(let l=0;l<o.length;l++){let f=o[l].replace(/#.*/,"").trim();if(!f)continue;if(r+=(f.match(/\{/g)??[]).length-(f.match(/\}/g)??[]).length,!/[;{}]$/.test(f)){let m=o.slice(l+1).findIndex(p=>p.trim())+l+2,$=o[m-1]?.trim().split(/[\s;{]/)[0];t.push($==="}"?`nginx: [emerg] unexpected "}" in ${s}:${m}`:`nginx: [emerg] invalid number of arguments in "${f.split(/\s/)[0]}" directive in ${s}:${m}`);break}let d=f.split(/[\s;{]/)[0];if(d!=="}"&&!/^(user|worker_processes|pid|events|worker_connections|http|include|access_log|error_log|server|listen|server_name|root|index|location|try_files|proxy_pass|proxy_set_header|return|gzip|ssl_\w+|client_max_body_size|add_header|sendfile|keepalive_timeout|client_header_timeout|client_body_timeout|send_timeout|limit_conn|limit_conn_zone|limit_req|limit_req_zone|autoindex)$/.test(d)){t.push(`nginx: [emerg] unknown directive "${d}" in ${s}:${l+1}`);break}}!t.length&&r>0&&t.push(`nginx: [emerg] unexpected end of file, expecting "}" in ${s}:${o.length}`)}return t}export{Y as a,re as b,V as c,xe as d,oe as e,Se as f,L as g,ie as h,F as i,_ as j,ve as k,ze as l,qe as m,Re as n};
