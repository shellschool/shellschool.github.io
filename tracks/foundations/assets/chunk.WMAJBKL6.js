import{a as I,b as Le,c as q,i as z,m as ue,p as J,r as ee,s as Ze}from"./chunk.N263UB2U.js";import{A as Z,H as de,I as S,M as Qe,T as f,V as Xe,b as H,c as P,d as ze,f as Ae,l as N,m as g,o as X,r as m,t as b,u as $e,v as A,w as Y}from"./chunk.DNQSUC7K.js";import{i as ae,j as le}from"./chunk.BKQN23VG.js";var E=class extends Error{constructor(t,s){super(s??t),this.code=t}},W=864e5,Ie={4624:"An account was successfully logged on.",4625:"An account failed to log on.",4634:"An account was logged off.",4648:"A logon was attempted using explicit credentials.",4672:"Special privileges assigned to new logon.",4688:"A new process has been created.",4698:"A scheduled task was created.",4699:"A scheduled task was deleted.",4702:"A scheduled task was updated.",4720:"A user account was created.",4722:"A user account was enabled.",4724:"An attempt was made to reset an account's password.",4725:"A user account was disabled.",4726:"A user account was deleted.",4732:"A member was added to a security-enabled local group.",4733:"A member was removed from a security-enabled local group.",4740:"A user account was locked out.",4719:"System audit policy was changed.",4663:"An attempt was made to access an object.",1102:"The audit log was cleared.",104:"The log file was cleared.",7045:"A service was installed in the system.",7036:"The service entered a new state.",7040:"The start type of a service was changed.",7031:"A service terminated unexpectedly.",7e3:"A service failed to start.",6005:"The Event log service was started.",6006:"The Event log service was stopped.",6008:"The previous system shutdown was unexpected.",41:"The system has rebooted without cleanly shutting down first.",1074:"A process has initiated the restart of the computer.",4104:"Creating Scriptblock text.",1116:"Malware or other potentially unwanted software was detected.",1117:"An action was taken to protect this machine.",5001:"Real-time protection is disabled.",5007:"The antimalware platform configuration changed."},Je={4624:"Logon",4625:"Logon",4634:"Logon",4672:"Special Logon",4688:"Process Creation",4698:"Other Object Access Events",4699:"Other Object Access Events",4702:"Other Object Access Events",4720:"User Account Management",4722:"User Account Management",4724:"User Account Management",4725:"User Account Management",4726:"User Account Management",4732:"Security Group Management",4733:"Security Group Management",4719:"Audit Policy Change",4663:"File System"},et=class{constructor(t){this.m=t,this.host=t.host,this.now=t.now,this.rid=1004,this.sidBase="S-1-5-21-2841170911-3310021154-1190427764",this.users=new Map,this.groups=new Map,this.svcs=[],this.events=[],this.rec=48210,this.tasks=[],this.shares=[],this.volumes={C:{label:"Windows",size:237*1024**3,used:121.4*1024**3,fs:"NTFS",bl:"Off"}},this.hotfix=[],this.updates=[],this.policy={exec:{CurrentUser:void 0,LocalMachine:"Restricted"},pw:{min:0,max:42,minAge:0,hist:"None",lock:"Never",dur:30,win:30},audit:{Logon:"Success and Failure","Special Logon":"Success","User Account Management":"Success","Security Group Management":"Success","Process Creation":"No Auditing","Other Object Access Events":"No Auditing","File System":"No Auditing","Audit Policy Change":"Success","Credential Validation":"No Auditing"},uac:5},this.fw={profiles:{Domain:!0,Private:!0,Public:!0},rules:[]},this.net={ifs:[],conns:[],dns:{},hosts:{},cache:[],arp:[]},this.def={rt:!0,av:!0,sig:1,ver:"1.419.312.0",exc:[],excExt:[],threats:[],tamper:!0,cloud:!0}}note(...t){this.m.note?.(...t)}log(t,s,n,o={},i={}){if(t==="Security"&&!i.force&&Je[s]){let l=this.policy.audit[Je[s]]??"No Auditing";if(s===4625?!/Failure/.test(l):!/Success/.test(l))return null}let r={log:t,id:s,prov:n??(t==="Security"?"Microsoft-Windows-Security-Auditing":"Service Control Manager"),t:i.t??this.now(),lvl:i.lvl??(t==="Security"?0:4),kw:t==="Security"?s===4625?"Audit Failure":"Audit Success":"",data:o,msg:i.msg??Ie[s]??"",rec:this.rec++};if(i.t){let l=this.events.length;for(;l>0&&this.events[l-1].t>r.t;)l--;this.events.splice(l,0,r)}else this.events.push(r);return i.quiet||this.note("event",String(s)),r}text(t){let s=Object.entries(t.data);if(!s.length)return t.msg;let n={SubjectUserName:"Subject|Account Name",SubjectDomainName:"Subject|Account Domain",TargetUserName:t.id===4624?"New Logon|Account Name":t.id===4625?"Account For Which Logon Failed|Account Name":t.id===4720?"New Account|Account Name":/473[23]/.test(t.id)?"Group|Group Name":"Target Account|Account Name",MemberName:"Member|Account Name",LogonType:"Logon Information|Logon Type",IpAddress:"Network Information|Source Network Address",WorkstationName:"Network Information|Workstation Name",NewProcessName:"Process Information|New Process Name",CommandLine:"Process Information|Process Command Line",ParentProcessName:"Process Information|Creator Process Name",FailureReason:"Failure Information|Failure Reason",Status:"Failure Information|Status",TaskName:"Task Information|Task Name",TaskContent:"Task Information|Task Content"},o=t.msg+`
`,i=null;for(let[r,l]of s){let[d,a]=(n[r]??`|${r.replace(/([a-z])([A-Z])/g,"$1 $2")}`).split("|");d&&d!==i&&(o+=`
${d}:
`,i=d),o+=(d?"	":"")+`${a}:		${l}
`}return o.trimEnd()}clearLog(t,s){this.events=this.events.filter(n=>n.log!==t),t==="Security"?this.log("Security",1102,"Microsoft-Windows-Eventlog",{SubjectUserName:s?.name??"SYSTEM",SubjectDomainName:this.host},{force:!0}):this.log("System",104,"Microsoft-Windows-Eventlog",{SubjectUserName:s?.name??"SYSTEM",Channel:t})}scriptBlock(t,s,n){this.m.reg.val("HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging","EnableScriptBlockLogging")===1&&this.log("Microsoft-Windows-PowerShell/Operational",4104,"Microsoft-Windows-PowerShell",{},{lvl:3,msg:`Creating Scriptblock text (1 of 1):
${t}

ScriptBlock ID: ${this.rec}
Path: ${s??""}`,user:n?.name})}sid(t){return this.users.get(t.toLowerCase())?.sid??{"nt authority\\system":"S-1-5-18","builtin\\administrators":"S-1-5-32-544","builtin\\users":"S-1-5-32-545",everyone:"S-1-1-0","nt authority\\authenticated users":"S-1-5-11"}[t.toLowerCase()]??this.groups.get(t.toLowerCase())?.sid??""}addUser(t,s={}){if(this.users.has(t.toLowerCase()))throw new E("EXISTS",`User ${t} already exists.`);let n={name:t,sid:`${this.sidBase}-${s.rid??this.rid++}`,on:!0,full:"",desc:"",pw:null,last:null,set:this.now(),never:!1,must:!1,...s};return this.users.set(t.toLowerCase(),n),n}user(t){return this.users.get(String(t).replace(/^.*\\/,"").toLowerCase())??null}addGroup(t,s={}){if(this.groups.has(t.toLowerCase()))throw new E("EXISTS",`Group ${t} already exists.`);let n={name:t,desc:"",members:[],sid:`${this.sidBase}-${this.rid++}`,builtin:!1,...s};return this.groups.set(t.toLowerCase(),n),n}group(t){return this.groups.get(String(t).replace(/^BUILTIN\\/i,"").toLowerCase())??null}groupsOf(t){return[...this.groups.values()].filter(s=>s.members.some(n=>n.toLowerCase()===t.toLowerCase()))}pwCheck(t){if(t.length<this.policy.pw.min)throw new E("PWPOLICY","The password does not meet the password policy requirements. Check the minimum password length, password complexity and password history requirements.")}subj(t){return{SubjectUserName:t?.name??"SYSTEM",SubjectDomainName:this.host}}svc(t){let s=String(t).toLowerCase();return this.svcs.find(n=>n.name.toLowerCase()===s)??this.svcs.find(n=>n.disp.toLowerCase()===s)??null}startSvc(t,s){let n=this.svc(t);if(!n)throw new E("NOSVC");if(s&&!s.admin&&!n.anyone)throw new E("DENIED");if(n.status==="Running")throw new E("RUNNING");if(n.start==="Disabled")throw new E("DISABLED");for(let i of n.deps??[]){let r=this.svc(i);r&&r.status!=="Running"&&this.startSvc(i,s)}let o=n.check?.(this);if(o)throw this.log("System",7e3,"Service Control Manager",{},{lvl:2,msg:`The ${n.disp} service failed to start due to the following error:
${o}`}),new E("FAILED",o);this.up(n),this.log("System",7036,"Service Control Manager",{},{msg:`The ${n.disp} service entered the running state.`}),this.note("svc-started",n.name)}up(t){if(t.status="Running",t.exe){let s=this.m.procs.spawn({name:t.exe,cmd:t.path.replace(/"/g,""),path:t.vp,user:t.acct,ppid:740,rss:t.rss??12e3,cpu:t.cpu??0,pub:t.pub,desc:t.disp,svc:t.name});t.pid=s.pid}for(let s of t.listen??[])this.net.conns.push({laddr:"0.0.0.0",lport:s,raddr:"0.0.0.0",rport:0,state:"Listen",pid:t.pid})}stopSvc(t,s,{force:n}={}){let o=this.svc(t);if(!o)throw new E("NOSVC");if(s&&!s.admin&&!o.anyone)throw new E("DENIED");if(o.status!=="Running")throw new E("STOPPED");if(o.nostop)throw new E("NOSTOP");let i=this.svcs.filter(r=>r.status==="Running"&&r.deps?.some(l=>l.toLowerCase()===o.name.toLowerCase()));if(i.length&&!n)throw new E("DEPS",i.map(r=>r.name).join(", "));for(let r of i)this.stopSvc(r.name,s,{force:n});this.down(o),this.log("System",7036,"Service Control Manager",{},{msg:`The ${o.disp} service entered the stopped state.`}),this.note("svc-stopped",o.name)}down(t){if(t.status="Stopped",t.exe){let s=this.m.procs.get(t.pid);s&&(s.svc=null,this.m.procs.kill(t.pid,9,null))}this.net.conns=this.net.conns.filter(s=>s.pid!==t.pid),t.pid=0}setStart(t,s,n){let o=this.svc(t);if(!o)throw new E("NOSVC");if(n&&!n.admin)throw new E("DENIED");let i=o.start;o.start=s,this.m.reg.quiet=!0,this.m.reg.set(`HKLM\\SYSTEM\\CurrentControlSet\\Services\\${o.name}`,"Start",{Automatic:2,AutomaticDelayedStart:2,Manual:3,Disabled:4}[s],"DWord"),this.m.reg.quiet=!1,this.log("System",7040,"Service Control Manager",{},{msg:`The start type of the ${o.disp} service was changed from ${pe[i]} to ${pe[s]}.`}),this.note("svc-start",o.name+"="+s)}newSvc(t,s,n){if(s&&!s.admin)throw new E("DENIED");if(this.svc(t.name))throw new E("EXISTS");let o={status:"Stopped",start:"Manual",acct:"LocalSystem",desc:"",disp:t.name,deps:[],pid:0,...t};o.path&&!o.exe&&(o.vp??=this.m.toVfs(o.path),o.exe=o.vp?.split("/").pop()),this.svcs.push(o),this.svcs.sort((l,d)=>l.name.toLowerCase()<d.name.toLowerCase()?-1:1);let i=`HKLM\\SYSTEM\\CurrentControlSet\\Services\\${o.name}`,r=this.m.reg;return r.quiet=!0,r.set(i,"DisplayName",o.disp),r.set(i,"ImagePath",o.path??"","ExpandString"),r.set(i,"Start",{Automatic:2,AutomaticDelayedStart:2,Manual:3,Disabled:4}[o.start],"DWord"),r.set(i,"ObjectName",o.acct),r.set(i,"Type",16,"DWord"),o.desc&&r.set(i,"Description",o.desc),r.quiet=!1,n||(this.log("System",7045,"Service Control Manager",{ServiceName:o.disp,ServiceFileName:o.path,ServiceType:"user mode service",StartType:pe[o.start],AccountName:o.acct}),this.note("svc-new",o.name)),o}delSvc(t,s){let n=this.svc(t);if(!n)throw new E("NOSVC");if(!s.admin)throw new E("DENIED");n.status==="Running"&&this.down(n),this.svcs.splice(this.svcs.indexOf(n),1),this.m.reg.quiet=!0,this.m.reg.del(`HKLM\\SYSTEM\\CurrentControlSet\\Services\\${n.name}`),this.m.reg.quiet=!1,this.note("svc-deleted",n.name)}task(t){let s=String(t).toLowerCase().replace(/^\\/,"");return this.tasks.find(n=>(n.path+n.name).toLowerCase().replace(/^\\/,"")===s)??this.tasks.find(n=>n.name.toLowerCase()===s)??null}addTask(t,s,n){let o={path:"\\",state:"Ready",author:`${this.host}\\${s?.name??"SYSTEM"}`,desc:"",user:s?.name??"SYSTEM",level:"Limited",trig:[],last:null,res:267011,made:this.now(),...t};return this.tasks.push(o),n||(this.log("Security",4698,null,{...this.subj(s),TaskName:o.path+o.name,TaskContent:`${o.exe} ${o.args??""}`.trim()}),this.note("task-new",o.name)),o}delTask(t,s){this.tasks.splice(this.tasks.indexOf(t),1),this.log("Security",4699,null,{...this.subj(s),TaskName:t.path+t.name}),this.note("task-deleted",t.name)}async runTask(t){t.last=this.now(),t.res=0,this.note("task-ran",t.name);let s=await t.run?.(this.m);s!==void 0?t.res=s:await this.m.runTaskCmd?.(t)}nextRun(t){if(t.state==="Disabled")return null;let s=this.now(),n=null;for(let o of t.trig){let i=null;if(o.type==="Daily")i=Math.floor(s/W)*W+o.at,i<=s&&(i+=W*(o.every??1));else if(o.type==="Weekly")for(let r=0;r<8;r++){let l=Math.floor(s/W)*W+r*W;if(o.days.includes(new Date(l).getUTCDay())&&l+o.at>s){i=l+o.at;break}}else o.type==="Once"&&(i=o.t>s?o.t:null);o.rep&&i===null&&(i=Math.ceil(s/o.rep)*o.rep),i!==null&&(n===null||i<n)&&(n=i)}return n}resolve(t){let s=String(t).toLowerCase().replace(/\.$/,"");if(/^\d+(\.\d+){3}$/.test(s))return s;if(s==="localhost")return"127.0.0.1";if(s===this.host.toLowerCase())return this.net.ifs[0]?.ip;let n=this.m.vfs.tryGet("/C/Windows/System32/drivers/etc/hosts")?.data??"";for(let i of n.split(`
`)){let r=i.replace(/#.*/,"").trim().split(/\s+/);if(r.length>1&&r.slice(1).some(l=>l.toLowerCase()===s))return r[0]}if(this.dnsOk&&!this.dnsOk())return null;let o=this.net.dns[s]??this.net.dns[s+".harbourline.lab"];return o&&!this.net.cache.some(i=>i.n===s)&&this.net.cache.push({n:s,a:o}),o??null}portOpen(t,s){return t==="127.0.0.1"||t===this.net.ifs[0]?.ip?this.net.conns.some(n=>n.state==="Listen"&&n.lport===s):!!this.net.hosts[t]?.ports?.includes(s)}blockedOut(t,s){return this.fw.rules.some(n=>n.on&&n.dir==="Outbound"&&n.act==="Block"&&(n.raddr==="Any"||n.raddr===t)&&(n.rport==="Any"||+n.rport===s))}},pe={Automatic:"auto start",AutomaticDelayedStart:"auto start",Manual:"demand start",Disabled:"disabled"},qt=e=>(t,s,n={})=>{let o=e.sys,i=o.user(t),r=o.groupsOf(i?.name??t).map(a=>(a.builtin?"BUILTIN\\":e.host+"\\")+a.name),l=r.includes(q.admins),d=new Set([`${e.host}\\${t}`,"Everyone",q.au,q.users,q.interactive,...r.filter(a=>a!==q.admins||s)].map(a=>a.toLowerCase()));return{name:t,full:`${e.host}\\${t}`,sid:i?.sid,admin:!!s&&l,couldAdmin:l,priv:!!s,groups:r,is:a=>d.has(String(a).toLowerCase()),...n}};var he=e=>String(e).padStart(2,"0"),D=(e,t)=>String(e).padStart(t),$=(e,t)=>String(e).padEnd(t);var De=`System error 5 has occurred.

Access is denied.

`,B=e=>e?Y(new Date(e),"M/d/yyyy h:mm:ss tt"):"",F=`The command completed successfully.

`,te=(e,t)=>{let s=t.map((n,o)=>Math.max(n.length,...e.map(i=>String(i[o]).length)));return[t,s.map(n=>"=".repeat(n)),...e].map(n=>n.map((o,i)=>typeof e[0]?.[i]=="number"?D(o,s[i]):$(o,s[i])).join(" ").trimEnd()).join(`
`)+`
`},O=(e,t)=>e.sh.fs(t.replace(/^"|"$/g,"")),tt=e=>e.who.system?"nt authority\\system":`${e.m.host}\\${e.who.name}`.toLowerCase();S.whoami=(e,t)=>{let s=t.join(" ").toLowerCase(),n=e.sys.user(e.who.name);if(!s)return e.out(tt(e)+`
`),0;let o=/\/all/.test(s);if((/\/user/.test(s)||o)&&e.out(`
USER INFORMATION
----------------

${te([[tt(e),n?.sid??"S-1-5-18"]],["User Name","SID"])}`),/\/groups/.test(s)||o){let i=[["Everyone","Well-known group","S-1-1-0","Mandatory group, Enabled by default, Enabled group"],...e.who.groups.map(r=>[r,(r.startsWith("BUILTIN"),"Alias"),e.sys.group(r.replace(/^.*\\/,""))?.sid??"",r===q.admins&&!e.who.admin?"Group used for deny only":"Mandatory group, Enabled by default, Enabled group"]),["NT AUTHORITY\\Authenticated Users","Well-known group","S-1-5-11","Mandatory group, Enabled by default, Enabled group"],[`Mandatory Label\\${e.who.admin?"High":"Medium"} Mandatory Level`,"Label",e.who.admin?"S-1-16-12288":"S-1-16-8192",""]];e.out(`
GROUP INFORMATION
-----------------

${te(i,["Group Name","Type","SID","Attributes"])}`)}if(/\/priv/.test(s)||o){let i=e.who.admin?[["SeSecurityPrivilege","Manage auditing and security log","Disabled"],["SeTakeOwnershipPrivilege","Take ownership of files or other objects","Disabled"],["SeLoadDriverPrivilege","Load and unload device drivers","Disabled"],["SeBackupPrivilege","Back up files and directories","Disabled"],["SeRestorePrivilege","Restore files and directories","Disabled"],["SeShutdownPrivilege","Shut down the system","Disabled"],["SeDebugPrivilege","Debug programs","Enabled"],["SeChangeNotifyPrivilege","Bypass traverse checking","Enabled"],["SeImpersonatePrivilege","Impersonate a client after authentication","Enabled"]]:[["SeShutdownPrivilege","Shut down the system","Disabled"],["SeChangeNotifyPrivilege","Bypass traverse checking","Enabled"],["SeUndockPrivilege","Remove computer from docking station","Disabled"],["SeTimeZonePrivilege","Change the time zone","Disabled"]];e.out(`
PRIVILEGES INFORMATION
----------------------

${te(i,["Privilege Name","Description","State"])}`)}return 0};S.hostname=e=>(e.out(e.m.host+`
`),0);S.winver=e=>(e.sh.term?.ctx?.desk?.notify("Windows",`Version 24H2 (OS Build 26100.${e.m.reg.val("HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion","UBR")??2161})`,{icon:"ps"}),0);S.systeminfo=e=>{let t=(n,o)=>$(n+":",27)+o,s=e.m;return e.out(`
`+[t("Host Name",s.host),t("OS Name","Microsoft Windows 11 "+e.m.edition),t("OS Version","10.0.26100 N/A Build 26100"),t("OS Manufacturer","Microsoft Corporation"),t("OS Configuration","Standalone Workstation"),t("Registered Owner","Harbourline IT"),t("Original Install Date",B(e.m.now()-420*W).replace(" ",", ")),t("System Boot Time",B(s.boot).replace(" ",", ")),t("System Manufacturer","Lantern Systems"),t("System Model","Slate 14"),t("System Type","x64-based PC"),t("Processor(s)","1 Processor(s) Installed.")," ".repeat(27)+"[01]: TIDE 8 mobile ~2400 Mhz",t("Windows Directory","C:\\Windows"),t("Time Zone","(UTC) Coordinated Universal Time"),t("Total Physical Memory","16,078 MB"),t("Available Physical Memory","8,412 MB"),t("Domain","WORKGROUP"),t("Logon Server","\\\\"+s.host),t("Hotfix(s)",`${e.sys.hotfix.length} Hotfix(s) Installed.`),...e.sys.hotfix.map((n,o)=>" ".repeat(27)+`[${he(o+1)}]: ${n.id}`),t("Network Card(s)","1 NIC(s) Installed.")," ".repeat(27)+`[01]: ${e.sys.net.ifs[0].desc}`," ".repeat(33)+`Connection Name: ${e.sys.net.ifs[0].name}`," ".repeat(33)+"IP address(es)"," ".repeat(33)+`[01]: ${e.sys.net.ifs[0].ip}`].join(`
`)+`
`),0};S.findstr=(e,t)=>{let s=!1,n=!1,o=!1,i=!1,r=!0,l=!1,d=[],a=[],u=!1;for(let h of t){let v=/^\/([a-z])(?::(.*))?$/i.exec(h);if(v||/^\/[a-z]{2,}$/i.test(h)){let y=h.slice(1).toLowerCase();if(v&&v[1].toLowerCase()==="c"&&v[2]!==void 0){d.push([v[2],!0]);continue}y.includes("i")&&(s=!0),y.includes("v")&&(n=!0),y.includes("n")&&(o=!0),y.includes("s")&&(u=!0),y.includes("m")&&(l=!0),y.includes("l")&&(r=!1);continue}d.length?a.push(h):d=h.split(/\s+/).map(y=>[y,!1])}if(!d.length)return e.err(`FINDSTR: Bad command line
`),2;let p=d.map(([h,v])=>{try{return new RegExp(r&&!v?h:h.replace(/[.*+?^${}()|[\]\\]/g,y=>r&&y==="."&&!v?y:"\\"+y),s?"i":"")}catch{return new RegExp(h.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),s?"i":"")}}),c=0,w=(h,v)=>{let y=!1;h.forEach((x,C)=>{p.some(T=>T.test(x))!==n&&(c++,y=!0,!l&&!i&&e.out(`${v?v+":":""}${o?C+1+":":""}${x}
`))}),l&&y&&e.out(v+`
`)};if(a.length){let h=[];for(let y of a)if(u){let x=e.sh.path(y.includes("\\")?y:".\\"+y).p,C=b(le(x));for(let T of e.vfs.descend(ae(x),e.who))T.node.t==="f"&&C.test(le(T.path))&&h.push(T.path)}else h.push(...ue(e,y));let v=h.length>1||u;for(let y of h){if(!e.vfs.tryGet(y)){e.err(`FINDSTR: Cannot open ${I(y)}
`);continue}try{w(z(e.vfs.read(y,e.who)),v?e.sh.loc.p&&y.startsWith(e.sh.loc.p+"/")?I("/x/"+y.slice(e.sh.loc.p.length+1)).slice(3):I(y):""),e.sh.note("read",y)}catch{e.err(`FINDSTR: Cannot open ${I(y)}
`)}}}else w(e.stdin??[],"");return c?0:1};S.find=(e,t)=>{let s=t.some(p=>/^\/i$/i.test(p)),n=t.some(p=>/^\/c$/i.test(p)),o=t.some(p=>/^\/v$/i.test(p)),i=t.some(p=>/^\/n$/i.test(p)),r=t.filter(p=>!/^\/\w$/.test(p));if(!r.length)return e.err(`FIND: Parameter format not correct
`),2;let l=s?r[0].toLowerCase():r[0],d=r.slice(1),a=(p,c)=>{let w=p.map((h,v)=>[h,v]).filter(([h])=>(s?h.toLowerCase():h).includes(l)!==o);return c?e.out(`
---------- ${c.toUpperCase()}${n?": "+w.length+`
`:`
`}`):n&&e.out(w.length+`
`),n||w.forEach(([h,v])=>e.out((i?`[${v+1}]`:"")+h+`
`)),w.length},u=0;if(d.length)for(let p of d)for(let c of ue(e,p))try{u+=a(z(e.vfs.read(c,e.who)),I(c))}catch{e.err(`File not found - ${p.toUpperCase()}
`)}else u=a(e.stdin??[]);return u?0:1};S.more=async(e,t)=>{let s=t[0]?z(e.vfs.read(O(e,t[0]),e.who)):e.stdin??[];return e.term&&s.length>(e.term.rows??30)?await e.term.pager(s.join(`
`),{title:"-- More --"}):e.out(s.join(`
`)+`
`),0};S.sort=(e,t)=>{let s=t.find(n=>n[0]!=="/")?z(e.vfs.read(O(e,t.find(n=>n[0]!=="/")),e.who)):[...e.stdin??[]];return s.sort((n,o)=>n.toLowerCase()<o.toLowerCase()?-1:1),t.some(n=>/^\/r/i.test(n))&&s.reverse(),e.out(s.join(`
`)+`
`),0};S.clip=e=>(e.sh.note("clip"),0);S.fc=S.comp=(e,t)=>{let[s,n]=t.filter(i=>i[0]!=="/").map(i=>z(e.vfs.read(O(e,i),e.who)));e.out(`Comparing files ${t[0]} and ${t[1]?.toUpperCase()}
`);let o=s.map((i,r)=>[i,n[r]]).filter(([i,r])=>i!==r);return!o.length&&s.length===n.length?(e.out(`FC: no differences encountered

`),0):(e.out(`***** ${t[0]}
${o.map(i=>i[0]).join(`
`)}
***** ${t[1]}
${o.map(i=>i[1]??"").join(`
`)}
*****

`),1)};S.where=(e,t)=>{let s=t.at(-1)??"",n=[],o=b(/\./.test(s)||/\*/.test(s)?s:s+".*");for(let i of[e.sh.loc.prov==="fs"?I(e.sh.loc.p):null,...(e.sh.getEnv("Path")??"").split(";")]){if(!i)continue;let r=[];try{r=e.vfs.list(O(e,i),e.who)}catch{continue}for(let[l,d]of r)d.t==="f"&&o.test(l)&&(/\./.test(s)||/\.(exe|com|cmd|bat)$/i.test(l))&&n.push(i.replace(/\\$/,"")+"\\"+l)}return n.length?(e.out([...new Set(n)].join(`
`)+`
`),0):(e.err(`INFO: Could not find files for the given pattern(s).
`),1)};S.tree=(e,t)=>{let s=t.some(r=>/^\/f$/i.test(r)),n=O(e,t.find(r=>r[0]!=="/")??".");if(e.vfs.tryGet(n)?.t!=="d")return e.err(`Invalid path
`),1;e.out(`Folder PATH listing for volume Windows
Volume serial number is 7C3A-91D0
${I(n)}
`);let o=0,i=(r,l)=>{let d;try{d=e.vfs.list(r,e.who).filter(([,p])=>!p.attr?.includes("H"))}catch{return}let a=d.filter(([,p])=>p.t!=="d"),u=d.filter(([,p])=>p.t==="d");if(s&&a.length){for(let[p]of a)e.out(`${l}${u.length?"|   ":"    "}${p}
`);e.out(`${l}${u.length?"|":""}
`)}u.forEach(([p],c)=>{if(++o>900)return;let w=c===u.length-1;e.out(`${l}${w?"\\---":"+---"}${p}
`),i(r+"/"+p,l+(w?"    ":"|   "))})};return i(n,""),e.sh.note("tree"),0};S.attrib=(e,t)=>{let s=t.filter(r=>/^[+-][rhsa]$/i.test(r)),n=t.filter(r=>!/^[+-]|^\//.test(r)),o=t.some(r=>/^\/s$/i.test(r)),i=n.length?n.flatMap(r=>ue(e,r,{hidden:!0})):e.vfs.list(e.sh.fs("."),e.who).filter(([,r])=>r.t==="f").map(([r])=>e.sh.fs(".")+"/"+r);o&&(i=i.flatMap(r=>[...e.vfs.descend(ae(r),e.who)].filter(l=>l.node.t==="f"&&b(le(n[0]?e.sh.path(n[0]).p:"*")).test(le(l.path))).map(l=>l.path)));for(let r of i){let l=e.vfs.tryGet(r);if(!l)return e.err(`File not found - ${I(r)}
`),1;if(s.length){if(!e.vfs.can(l,"w",e.who)){e.err(`Access denied - ${I(r)}
`);continue}for(let d of s){let a=d[1].toUpperCase();l.attr=(l.attr??"").replace(a,"")+(d[0]==="+"?a:"")}e.vfs.changed("meta",r),e.sh.note("attrib",r)}else{let d=l.attr??"";e.out(`${d.includes("A")?"A":" "}   ${d.includes("S")?"S":" "}${d.includes("H")?"H":" "}${d.includes("R")?"R":" "}               ${I(r)}
`)}}return 0};S.icacls=(e,t)=>{let s=t[0];if(!s)return e.out(`ICACLS name /grant[:r] Sid:perm[...]   ICACLS name /deny Sid:perm
ICACLS name /remove[:g|:d] Sid        ICACLS name /inheritance:e|d|r
ICACLS name /setowner user            ICACLS name /reset
`),0;let n=ue(e,s,{hidden:!0}).filter(a=>e.vfs.exists(a));if(!n.length)return e.err(`${s}: The system cannot find the file specified.
Successfully processed 0 files; Failed processing 1 files
`),2;let o=t.slice(1),i=0,r=0,d=o.some(a=>/^\/t$/i.test(a))?n.flatMap(a=>[...e.vfs.descend(a,null)].map(u=>u.path)):n;for(let a of d){let u=e.vfs.get(a);if(!o.some(c=>/^\/(grant|deny|remove|inheritance|setowner|reset)/i.test(c))){if(!e.vfs.can(u,"r",e.who)&&!e.vfs.can(u,"p",e.who)){e.err(`${I(a)}: Access is denied.
`),r++;continue}let c=I(a)+" ";e.out(u.acl2.L.map((w,h)=>(h?" ".repeat(c.length):c)+`${w.w}:${w.i?"(I)":""}${w.a?"":"(DENY)"}${/OI/.test(w.inh)?"(OI)":""}${/CI/.test(w.inh)?"(CI)":""}${w.io?"(IO)":""}(${w.r})`).join(`
`)+`

`),e.sh.note("acl-read",a),i++;continue}if(!e.vfs.can(u,"p",e.who)&&!(o.some(c=>/^\/setowner/i.test(c))&&e.who.admin)){e.err(`${I(a)}: Access is denied.
`),r++;continue}let p=0;for(;p<o.length;){let c=o[p++].toLowerCase();if(/^\/(grant|deny)/.test(c))for(;p<o.length&&o[p][0]!=="/";){let w=/^(.+?):((?:\([^)]*\))*)\(?([A-Z,]+)\)?$/i.exec(o[p++]);if(!w)return e.err(`Invalid parameter "${o[p-1]}"
`),87;let h=e.m.principal(w[1]);if(!h)return e.err(`${w[1]}: No mapping between account names and security IDs was done.
Successfully processed 0 files; Failed processing 1 files
`),1332;let v=c.startsWith("/deny");(v||/:r$/.test(c))&&(u.acl2.L=u.acl2.L.filter(T=>T.i||T.w!==h||T.a===v));let y=u.t==="d"?w[2].replace(/[()]/g,"").toUpperCase().replace("IO",""):"",x=w[3].toUpperCase(),C=u.acl2.L.find(T=>!T.i&&T.w===h&&T.a===!v&&T.inh===y);C?C.r=Le(x).length>=Le(C.r).length?x:C.r:u.acl2.L[v?"unshift":"push"]({w:h,a:!v,r:x,inh:y,i:!1,io:/\(IO\)/i.test(w[2])})}else if(/^\/remove/.test(c))for(;p<o.length&&o[p][0]!=="/";){let w=e.m.principal(o[p++]);u.acl2.L=u.acl2.L.filter(h=>h.i||h.w!==w||c.endsWith(":g")&&!h.a||c.endsWith(":d")&&h.a)}else if(/^\/inheritance:/.test(c)){let w=c.slice(-1);if(w==="e"){u.acl2.off=!1;let h=e.vfs.get(ae(a));u.acl2.L=[...u.acl2.L.filter(v=>!v.i),...e.vfs.inherit(h,u.t==="d").L]}else u.acl2.off=!0,u.acl2.L=w==="r"?u.acl2.L.filter(h=>!h.i):u.acl2.L.map(h=>({...h,i:!1}))}else c==="/setowner"?u.acl2.o=e.m.principal(o[p++])??u.acl2.o:c==="/reset"&&(u.acl2.off=!1,u.acl2.L=e.vfs.inherit(e.vfs.get(ae(a)),u.t==="d").L)}e.vfs.push(u),e.vfs.changed("acl",a),e.sh.note("icacls",a),o.some(c=>/^\/q$/i.test(c))||e.out(`processed file: ${I(a)}
`),i++}return e.out(`Successfully processed ${i} files; Failed processing ${r} files
`),r?5:0};S.takeown=(e,t)=>{let s=t[t.findIndex(r=>/^\/f$/i.test(r))+1];if(!s)return e.err(`ERROR: Invalid syntax. Mandatory option '/f' is missing.
`),1;if(!e.who.admin)return e.err(`ERROR: The current logged on user does not have administrative privileges.
`),1;let n=O(e,s),o=e.vfs.tryGet(n);if(!o)return e.err(`ERROR: The system cannot find the file specified.
`),1;let i=t.some(r=>/^\/r$/i.test(r));for(let r of i?e.vfs.descend(n,null):[{path:n,node:o}])r.node.acl2.o=t.some(l=>/^\/a$/i.test(l))?q.admins:e.who.full,i&&(r.node.acl2.L=[...r.node.acl2.L,{w:e.who.full,a:!0,r:"F",inh:r.node.t==="d"?"OICI":""}]),e.out(`
SUCCESS: The file (or folder): "${I(r.path)}" now owned by user "${e.m.host}\\${e.who.name}".
`);return e.vfs.changed("acl",n),0};S.robocopy=S.xcopy=(e,t)=>{let s=t.filter(a=>a[0]!=="/");if(s.length<2)return e.err(`ERROR : No Destination Directory Specified.
`),16;let n=O(e,s[0]),o=O(e,s[1]);if(!e.vfs.exists(n))return e.err(`ERROR 2 (0x00000002) Accessing Source Directory ${I(n)}
The system cannot find the file specified.
`),16;let i=0,r=0,l=t.some(a=>/^\/mir$/i.test(a));e.vfs.mkdir(o,e.who,{parents:!0});let d=new Set;for(let a of[...e.vfs.descend(n,e.who)]){let u=o+a.path.slice(n.length);if(d.add(u.toLowerCase()),a.node.t==="d"){e.vfs.exists(u)||e.vfs.mkdir(u,e.who,{parents:!0});continue}let p=e.vfs.tryGet(u);if(p&&p.data===a.node.data){r++;continue}e.vfs.copy(a.path,u,e.who),i++}if(l)for(let a of[...e.vfs.descend(o,e.who)])!d.has(a.path.toLowerCase())&&e.vfs.exists(a.path)&&e.vfs.remove(a.path,e.who,{recursive:!0,force:!0});return e.out(e.name==="xcopy"?`${i} File(s) copied
`:`
-------------------------------------------------------------------------------
   ROBOCOPY     ::     Robust File Copy for Windows
-------------------------------------------------------------------------------

   Source : ${I(n)}\\
     Dest : ${I(o)}\\

                Total    Copied   Skipped
   Files : ${D(i+r,9)} ${D(i,9)} ${D(r,9)}

`),e.sh.note("robocopy",I(o)),0};S.certutil=async(e,t)=>{let s=t.join(" ").toLowerCase();if(/-hashfile/.test(s)){let n=t.findIndex(l=>/-hashfile/i.test(l)),o=O(e,t[n+1]??""),i=e.vfs.tryGet(o);if(!i)return e.err(`CertUtil: -hashfile command FAILED: 0x80070002 (WIN32: 2 ERROR_FILE_NOT_FOUND)
CertUtil: The system cannot find the file specified.
`),1;let r=(t[n+2]??"SHA1").toUpperCase();return e.out(`${r} hash of ${t[n+1]}:
${(await Ze(i,r)).toLowerCase()}
CertUtil: -hashfile command completed successfully.
`),e.sh.note("hashed",o),0}if(/-(en|de)code/.test(s)){let n=t.filter(l=>l[0]!=="-"),o=O(e,n[0]),i=e.vfs.read(o,e.who),r=/-encode/.test(s)?`-----BEGIN CERTIFICATE-----
`+btoa(unescape(encodeURIComponent(i))).replace(/(.{64})/g,`$1
`)+`
-----END CERTIFICATE-----
`:decodeURIComponent(escape(atob(i.replace(/-----[^\n]*\n?|\s/g,""))));return e.vfs.write(O(e,n[1]),r,e.who),e.out(`Input Length = ${i.length}
Output Length = ${r.length}
CertUtil: ${/-encode/.test(s)?"-encode":"-decode"} command completed successfully.
`),0}if(/-urlcache/.test(s)){let n=t.filter(o=>o[0]!=="-");try{let o=await e.m.web(n[0],e.sh);return e.vfs.write(O(e,n[1]??n[0].split("/").pop()),o.body,e.who),e.out(`****  Online  ****
CertUtil: -URLCache command completed successfully.
`),0}catch(o){return e.err("CertUtil: -URLCache command FAILED: "+o.message+`
`),1}}return e.out(`Verbs:
  -hashfile       -- Generate and display cryptographic hash over a file
  -encode         -- Encode file to Base64
  -decode         -- Decode Base64-encoded file
  -urlcache       -- Display or delete URL cache entries
`),0};S.cipher=e=>(e.out(`
 Listing `+I(e.sh.loc.p)+`\\
 New files added to this directory will not be encrypted.

`),0);S.vssadmin=(e,t)=>e.who.admin?/delete shadows/i.test(t.join(" "))?(e.sh.note("egg","shadowdelete"),e.sh.note("vss-deleted"),e.out(`Successfully deleted 1 shadow copies.
`),0):(e.out(`vssadmin 1.1 - Volume Shadow Copy Service administrative command-line tool
(C) Copyright 2001-2013 Microsoft Corp.

Contents of shadow copy set ID: {5b2d41a7-9f0e-4c1f-8f39-0b7e1f2a6c10}
   Contained 1 shadow copies at creation time: `+B(e.m.now()-W)+`
      Original Volume: (C:)
      Attributes: Persistent, Client-accessible, No auto release
`),0):(e.err(`Error: You don't have the correct permissions to run this command.  Please run this utility from a command
window that has elevated administrator privileges.
`),1);var xe=e=>Math.round(e).toLocaleString("en-US")+" K";S.tasklist=(e,t)=>{let s=t.join(" "),n=[...e.m.procs.list].sort((r,l)=>r.pid-l.pid);for(let r of s.matchAll(/\/fi\s+"?(\w+)\s+(eq|ne|gt|lt)\s+([^"/]+?)"?(?=\s+\/|$)/gi)){let l=r[1].toLowerCase(),d=r[3].trim(),a=u=>({imagename:u.name,pid:u.pid,username:u.user,memusage:u.rss,services:u.svc??""})[l]??"";n=n.filter(u=>{let p=a(u);return r[2]==="eq"?b(d).test(String(p)):r[2]==="ne"?!b(d).test(String(p)):r[2]==="gt"?+p>+d:+p<+d})}if(!n.length)return e.out(`INFO: No tasks are running which match the specified criteria.
`),0;let o=["Image Name","PID","Session Name","Session#","Mem Usage"],i=r=>/WS|mary|DWM/i.test(r.user)?["Console",1]:["Services",0];return e.sh.note("tasklist"),/\/svc/i.test(s)?(e.out(`
`+[`${$("Image Name",25)} ${D("PID",8)} ${"Services".padEnd(44)}`,`${"=".repeat(25)} ${"=".repeat(8)} ${"=".repeat(44)}`,...n.map(r=>`${$(r.name,25)} ${D(r.pid,8)} ${e.sys.svcs.filter(l=>l.pid===r.pid&&l.status==="Running").map(l=>l.name).join(", ")||"N/A"}`)].join(`
`)+`
`),0):/\/v\b/i.test(s)?(e.out(`
`+[`${$("Image Name",25)} ${D("PID",8)} ${D("Mem Usage",12)} ${$("User Name",30)} CPU Time`,`${"=".repeat(25)} ${"=".repeat(8)} ${"=".repeat(12)} ${"=".repeat(30)} ${"=".repeat(9)}`,...n.map(r=>`${$(r.name,25)} ${D(r.pid,8)} ${D(xe(r.rss),12)} ${$(e.who.admin||r.user.endsWith(e.who.name)?r.user:"N/A",30)} 0:00:${he(Math.floor((r.tcpu??0)%60))}`)].join(`
`)+`
`),0):/\/fo\s+csv/i.test(s)?(e.out([/\/nh/i.test(s)?null:o.map(r=>`"${r}"`).join(","),...n.map(r=>[r.name,r.pid,...i(r),xe(r.rss)].map(l=>`"${l}"`).join(","))].filter(Boolean).join(`
`)+`
`),0):(e.out(`
${$(o[0],25)} ${D(o[1],8)} ${$(o[2],16)} ${D(o[3],11)} ${D(o[4],12)}
${"=".repeat(25)} ${"=".repeat(8)} ${"=".repeat(16)} ${"=".repeat(11)} ${"=".repeat(12)}
`+n.map(r=>{let l=i(r);return`${$((r.name==="Idle"?"System Idle Process":r.name).slice(0,25),25)} ${D(r.pid,8)} ${$(l[0],16)} ${D(l[1],11)} ${D(xe(r.rss),12)}`}).join(`
`)+`
`),0)};var we=(e,t)=>e.who.admin||t.user?.toLowerCase().endsWith("\\"+e.who.name.toLowerCase()),se=(e,t)=>{let s=t.svc&&e.sys.svc(t.svc);e.m.procs.kill(t.pid,9,null),e.sys.net.conns=e.sys.net.conns.filter(n=>n.pid!==t.pid),s&&(s.status="Stopped",s.pid=0,e.sys.log("System",7031,"Service Control Manager",{},{lvl:2,msg:`The ${s.disp} service terminated unexpectedly.  It has done this 1 time(s).`}),s.recover&&setTimeout(()=>{try{e.sys.up(s),e.sh.note("revived",s.name)}catch{}},700)),e.sh.note("killed",t.name),e.sh.note("killed",t.pid)};S.taskkill=(e,t)=>{let s=t.join(" "),n=t.some(d=>/^\/f$/i.test(d)),o=t.some(d=>/^\/t$/i.test(d)),i=[],r=[];for(let d=0;d<t.length;d++){if(/^\/pid$/i.test(t[d])){let a=e.m.procs.get(+t[++d]);a?i.push(a):r.push(t[d])}if(/^\/im$/i.test(t[d])){let a=t[++d]??"",u=e.m.procs.list.filter(p=>b(a).test(p.name));u.length?i.push(...u):r.push(a)}}if(!i.length&&!r.length)return e.err(`ERROR: Invalid syntax. Neither /FI nor /PID nor /IM were specified.
Type "TASKKILL /?" for usage.
`),1;o&&(i=i.flatMap(d=>{let a=[],u=p=>{e.m.procs.list.filter(c=>c.ppid===p.pid&&c!==p).forEach(u),a.push(p)};return u(d),a}));let l=0;for(let d of r)e.err(`ERROR: The process "${d}" not found.
`),l=128;for(let d of new Set(i)){if(e.m.procs.critical.has(d.name)){if(e.who.admin&&n)return e.m.stop?.(d),0;e.err(`ERROR: The process "${d.name}" with PID ${d.pid} could not be terminated.
Reason: ${e.who.admin?"This is critical system process. Taskkill cannot end this process.":"Access is denied."}
`),l=1;continue}if(!we(e,d)){e.err(`ERROR: The process "${d.name}" with PID ${d.pid} could not be terminated.
Reason: Access is denied.
`),l=1;continue}if(!n&&(d.stubborn||d.svc)){e.err(`ERROR: The process "${d.name}" with PID ${d.pid} could not be terminated.
Reason: This process can only be terminated forcefully (with /F option).
`),l=1;continue}se(e,d),e.out(`SUCCESS: ${n?"The":"Sent termination signal to the"} process "${d.name}" with PID ${d.pid}${n?" has been terminated.":"."}
`)}return l};var Tt={Running:"4  RUNNING",Stopped:"1  STOPPED",Paused:"7  PAUSED"},Pt={NOSVC:[`OpenService FAILED 1060:

The specified service does not exist as an installed service.`,1060],DENIED:[`OpenService FAILED 5:

Access is denied.`,5],RUNNING:[`StartService FAILED 1056:

An instance of the service is already running.`,1056],DISABLED:[`StartService FAILED 1058:

The service cannot be started, either because it is disabled or because it has no enabled devices associated with it.`,1058],STOPPED:[`ControlService FAILED 1062:

The service has not been started.`,1062],NOSTOP:[`ControlService FAILED 1052:

The requested control is not valid for this service.`,1052],DEPS:[`ControlService FAILED 1051:

A stop control has been sent to a service that other running services are dependent on.`,1051],EXISTS:[`CreateService FAILED 1073:

The specified service already exists.`,1073],FAILED:[`StartService FAILED 1053:

The service did not respond to the start or control request in a timely fashion.`,1053]},fe=(e,t)=>`
SERVICE_NAME: ${e.name} 
${t?"":`DISPLAY_NAME: ${e.disp}
`}        TYPE               : 10  WIN32_OWN_PROCESS  
        STATE              : ${Tt[e.status]} 
                                (${e.status==="Running"?`${e.nostop?"NOT_STOPPABLE":"STOPPABLE"}, NOT_PAUSABLE, ACCEPTS_SHUTDOWN`:"NOT_STOPPABLE, NOT_PAUSABLE, IGNORES_SHUTDOWN"})
        WIN32_EXIT_CODE    : 0  (0x0)
        SERVICE_EXIT_CODE  : 0  (0x0)
        CHECKPOINT         : 0x0
        WAIT_HINT          : 0x0
`;S.sc=(e,t)=>{let[s,n,...o]=t[0]?.startsWith("\\\\")?t.slice(1):t,i=(s??"").toLowerCase(),r=e.sys,l={};for(let a=0;a<o.length;a++){let u=/^(\w+)=(.*)$/.exec(o[a]);u&&(l[u[1].toLowerCase()]=u[2]||o[++a])}let d=a=>{if(!(a instanceof E))throw a;let u=Pt[a.code]??[a.message,1];return e.err(`[SC] ${u[0]}

`),u[1]};try{switch(i){case"query":case"queryex":{if(!n||/=$/.test(n)||/=/.test(n)){let u=/state= *all/i.test(t.join(" "));for(let p of r.svcs)(u||p.status==="Running")&&e.out(fe(p));return 0}let a=r.svc(n);if(!a)throw new E("NOSVC");return e.out(fe(a,!0)+(i==="queryex"?`        PID                : ${a.pid}
        FLAGS              : 
`:"")),0}case"qc":{let a=r.svc(n);if(!a)throw new E("NOSVC");return e.sh.note("sc-qc",a.name),e.out(`[SC] QueryServiceConfig SUCCESS

SERVICE_NAME: ${a.name}
        TYPE               : 10  WIN32_OWN_PROCESS 
        START_TYPE         : ${{Automatic:"2   AUTO_START",AutomaticDelayedStart:"2   AUTO_START  (DELAYED)",Manual:"3   DEMAND_START",Disabled:"4   DISABLED"}[a.start]}
        ERROR_CONTROL      : 1   NORMAL
        BINARY_PATH_NAME   : ${a.path}
        LOAD_ORDER_GROUP   : 
        TAG                : 0
        DISPLAY_NAME       : ${a.disp}
        DEPENDENCIES       : ${(a.deps??[]).join(`
                           : `)}
        SERVICE_START_NAME : ${a.acct}
`),0}case"qdescription":{let a=r.svc(n);if(!a)throw new E("NOSVC");return e.out(`[SC] QueryServiceConfig2 SUCCESS

SERVICE_NAME: ${a.name}
DESCRIPTION:  ${a.desc}
`),0}case"qfailure":{let a=r.svc(n);if(!a)throw new E("NOSVC");return e.out(`[SC] QueryServiceConfig2 SUCCESS

SERVICE_NAME: ${a.name}
        RESET_PERIOD (in seconds)    : ${a.recover?86400:0}
        REBOOT_MESSAGE               : 
        COMMAND_LINE                 : 
${a.recover?`        FAILURE_ACTIONS              : RESTART -- Delay = 60000 milliseconds.
`:""}`),0}case"failure":{let a=r.svc(n);if(!a)throw new E("NOSVC");if(!e.who.admin)throw new E("DENIED");return a.recover=/restart/i.test(l.actions??""),e.sh.note("svc-recover",a.name),e.out(`[SC] ChangeServiceConfig2 SUCCESS
`),0}case"start":return r.startSvc(n,e.who),e.out(fe({...r.svc(n),status:"Running"},!0).replace("4  RUNNING","2  START_PENDING")),0;case"stop":return r.stopSvc(n,e.who),e.out(fe({...r.svc(n)},!0).replace("1  STOPPED","3  STOP_PENDING")),0;case"config":{let a=r.svc(n);if(!a)throw new E("NOSVC");if(!e.who.admin)throw new E("DENIED");if(l.start){let u={auto:"Automatic",demand:"Manual",disabled:"Disabled","delayed-auto":"AutomaticDelayedStart"}[l.start.toLowerCase()];if(!u)return e.err(`ERROR:  Invalid start= field
`),1;r.setStart(a.name,u,e.who)}return l.binpath&&(a.path=l.binpath,a.vp=e.m.toVfs(l.binpath),e.reg.set(`HKLM\\SYSTEM\\CurrentControlSet\\Services\\${a.name}`,"ImagePath",l.binpath,"ExpandString"),e.sh.note("svc-path",a.name)),l.obj&&(a.acct=l.obj),l.displayname&&(a.disp=l.displayname),e.out(`[SC] ChangeServiceConfig SUCCESS
`),0}case"create":return r.newSvc({name:n,disp:l.displayname??n,path:l.binpath,start:{auto:"Automatic",disabled:"Disabled"}[l.start?.toLowerCase()]??"Manual",acct:l.obj??"LocalSystem"},e.who),e.out(`[SC] CreateService SUCCESS
`),0;case"delete":return r.delSvc(n,e.who),e.out(`[SC] DeleteService SUCCESS
`),0;case"description":{let a=r.svc(n);if(!a)throw new E("NOSVC");return a.desc=o.join(" "),e.out(`[SC] ChangeServiceConfig2 SUCCESS
`),0}default:return e.out(`DESCRIPTION:
        SC is a command line program used for communicating with the
        Service Control Manager and services.
USAGE:
        sc <server> [command] [service name] <option1> <option2>...

        query, queryex, qc, start, stop, config, create, delete, failure, description
`),i?1639:0}}catch(a){return d(a)}};var K=(e,t,s)=>(e.err(`${s}

More help is available by typing NET HELPMSG ${t}.

`),2);S.net=S.net1=async(e,t)=>{let s=e.sys,n=(t[0]??"").toLowerCase(),o=t.some(a=>/^\/add$/i.test(a)),i=t.some(a=>/^\/del(ete)?$/i.test(a)),r=t.slice(1).filter(a=>a[0]!=="/"),l=Object.fromEntries(t.filter(a=>/^\/\w+:/.test(a)).map(a=>{let u=a.indexOf(":");return[a.slice(1,u).toLowerCase(),a.slice(u+1)]})),d=()=>e.who.admin?!1:(e.err(De),!0);switch(n){case"user":case"users":{if(!r.length){let c=[...s.users.values()].map(h=>h.name).sort((h,v)=>h.toLowerCase()<v.toLowerCase()?-1:1),w=`
User accounts for \\\\${e.m.host}

${"-".repeat(79)}
`;for(let h=0;h<c.length;h+=3)w+=c.slice(h,h+3).map(v=>$(v,25)).join("").trimEnd()+`
`;return e.out(w+F),0}let a=s.user(r[0]);if(o){if(d())return 2;if(a)return K(e,2224,"The account already exists.");let c=r[1]??"";if(c==="*"&&(c=await e.term.ask("Type a password for the user: ",{secret:!0}),c!==await e.term.ask("Retype the password to confirm: ",{secret:!0})))return e.err(`The passwords do not match.
`),1;try{s.pwCheck(c)}catch{return K(e,2245,"The password does not meet the password policy requirements. Check the minimum password length, password complexity and password history requirements.")}return Re(e,r[0],c,{full:l.fullname,desc:l.comment}),s.group("Users").members.push(r[0]),e.out(F),0}if(!a)return K(e,2221,"The user name could not be found.");if(i)return d()?2:(ke(e,a),e.out(F),0);if(r[1]!==void 0||l.active||l.fullname||l.comment){if(d())return 2;if(r[1]!==void 0){let c=r[1];c==="*"&&(c=await e.term.ask("Type a password for the user: ",{secret:!0}),await e.term.ask("Retype the password to confirm: ",{secret:!0})),Oe(e,a,c)}return l.active&&Se(e,a,/^y/i.test(l.active)),l.fullname&&(a.full=l.fullname),l.comment&&(a.desc=l.comment),e.out(F),0}let u=(c,w)=>$(c,29)+w,p=s.groupsOf(a.name).map(c=>"*"+c.name);return e.out([u("User name",a.name),u("Full Name",a.full),u("Comment",a.desc),u("User's comment",""),u("Country/region code","000 (System Default)"),u("Account active",a.on?"Yes":"No"),u("Account expires","Never"),"",u("Password last set",B(a.set)||"Never"),u("Password expires",a.never?"Never":B(a.set&&a.set+s.policy.pw.max*W)||"Never"),u("Password changeable",B(a.set)),u("Password required",a.pw===null||a.pw===""?"No":"Yes"),u("User may change password","Yes"),"",u("Workstations allowed","All"),u("Logon script",""),u("User profile",""),u("Home directory",""),u("Last logon",B(a.last)||"Never"),"",u("Logon hours allowed","All"),"",u("Local Group Memberships",p.join("  ")),u("Global Group memberships","*None"),`The command completed successfully.

`].join(`
`)),e.sh.note("net-user",a.name),0}case"localgroup":{if(!r.length)return e.out(`
Aliases for \\\\${e.m.host}

${"-".repeat(79)}
${[...s.groups.values()].map(u=>"*"+u.name).sort().join(`
`)}
${F}`),0;let a=s.group(r[0]);if(r.length===1&&o)return d()?2:a?K(e,1379,"The specified local group already exists."):(s.addGroup(r[0],{desc:l.comment??""}),e.sh.note("group-new",r[0]),e.out(F),0);if(!a)return K(e,2220,"The group name could not be found.");if(r.length===1&&i)return d()?2:(s.groups.delete(a.name.toLowerCase()),e.out(F),0);if(o||i){if(d())return 2;for(let u of r.slice(1)){let p=s.user(u);if(!p)return e.err(`There is no such global user or group: ${u}.

More help is available by typing NET HELPMSG 3783.

`),2;let c=a.members.some(w=>w.toLowerCase()===p.name.toLowerCase());if(o&&c)return e.err(`System error 1378 has occurred.

The specified account name is already a member of the group.

`),2;if(i&&!c)return e.err(`System error 1377 has occurred.

The specified account name is not a member of the group.

`),2;Me(e,a,p,o)}return e.out(F),0}return e.out(`Alias name     ${a.name}
Comment        ${a.desc}

Members

${"-".repeat(79)}
${a.members.join(`
`)}${a.members.length?`
`:""}${F}`),e.sh.note("net-group",a.name),0}case"accounts":{let a=s.policy.pw;if(Object.keys(l).length)return d()?2:(l.minpwlen&&(a.min=+l.minpwlen),l.maxpwage&&(a.max=l.maxpwage),l.lockoutthreshold&&(a.lock=l.lockoutthreshold==="0"?"Never":+l.lockoutthreshold),l.uniquepw&&(a.hist=+l.uniquepw),l.lockoutduration&&(a.dur=+l.lockoutduration),l.lockoutwindow&&(a.win=+l.lockoutwindow),e.sh.note("pwpolicy"),e.out(F),0);let u=(p,c)=>$(p,54)+c;return e.out([u("Force user logoff how long after time expires?:","Never"),u("Minimum password age (days):",a.minAge),u("Maximum password age (days):",a.max),u("Minimum password length:",a.min),u("Length of password history maintained:",a.hist),u("Lockout threshold:",a.lock),u("Lockout duration (minutes):",a.dur),u("Lockout observation window (minutes):",a.win),u("Computer role:","WORKSTATION")].join(`
`)+`
`+F),0}case"start":{if(!r.length)return e.out(`These Windows services are started:

`+s.svcs.filter(u=>u.status==="Running").map(u=>"   "+u.disp).join(`
`)+`

`+F),0;let a=s.svc(r.join(" "));if(!a)return K(e,2185,"The service name is invalid.");try{return s.startSvc(a.name,e.who),e.out(`The ${a.disp} service is starting.
The ${a.disp} service was started successfully.

`),0}catch(u){return u.code==="DENIED"?(e.err(De),2):u.code==="RUNNING"?K(e,2182,"The requested service has already been started."):u.code==="DISABLED"?(e.err(`System error 1058 has occurred.

The service cannot be started, either because it is disabled or because it has no enabled devices associated with it.

`),2):(e.err(`The ${a.disp} service is starting.
The ${a.disp} service could not be started.

The service did not report an error.

More help is available by typing NET HELPMSG 3534.

`),2)}}case"stop":{let a=s.svc(r.join(" "));if(!a)return K(e,2185,"The service name is invalid.");try{return s.stopSvc(a.name,e.who,{force:t.some(u=>/^\/y$/i.test(u))}),e.out(`The ${a.disp} service is stopping.
The ${a.disp} service was stopped successfully.

`),0}catch(u){return u.code==="DENIED"?(e.err(De),2):u.code==="STOPPED"?K(e,3521,`The ${a.disp} service is not started.`):(e.err(`The requested pause, continue, or stop is not valid for this service.

More help is available by typing NET HELPMSG 2191.

`),2)}}case"share":{if(!r.length)return e.out(`
${$("Share name",13)}${$("Resource",32)}Remark

${"-".repeat(79)}
${s.shares.map(p=>$(p.name,13)+$(p.path,32)+p.desc).join(`
`)}
${F}`),e.sh.note("shares"),0;let a=/^([^=]+)=(.+)$/.exec(r[0]);if(a){if(d())return 2;if(!e.vfs.exists(O(e,a[2])))return e.err(`The device or directory does not exist.

`),2;let p=/^(.+),(read|change|full)$/i.exec(l.grant??"Everyone,READ");return s.shares.push({name:a[1],path:a[2],desc:l.remark??"",acl:[[p[1],"Allow",{read:"Read",change:"Change",full:"Full"}[p[2].toLowerCase()]]]}),e.sh.note("share-new",a[1]),e.out(`${a[1]} was shared successfully.

`),0}let u=s.shares.find(p=>p.name.toLowerCase()===r[0].toLowerCase());return u?i?d()?2:(s.shares.splice(s.shares.indexOf(u),1),e.sh.note("share-gone",u.name),e.out(`${u.name} was deleted successfully.

`),0):(e.out(`Share name        ${u.name}
Path              ${u.path}
Remark            ${u.desc}
Maximum users     No limit
Permission        ${u.acl.map(p=>`${p[0]}, ${p[2].toUpperCase()}`).join(`
                  `)}
${F}`),0):(e.err(`This shared resource does not exist.

`),2)}case"use":return e.out(`New connections will be remembered.


Status       Local     Remote                    Network

`+"-".repeat(79)+`
OK           S:        \\\\files01\\share          Microsoft Windows Network
`+F),0;case"view":return e.out(`Server Name            Remark

${"-".repeat(79)}
\\\\FILES01              Shared files of Harbourline
${F}`),0;case"session":return d()?2:(e.out(`There are no entries in the list.

`),0);case"statistics":return e.out(`Workstation Statistics for \\\\${e.m.host}

Statistics since ${B(e.m.boot)}

`),0;case"helpmsg":return e.out(`
This is the explanation of an error number. Search for it together with the text of the message.

`),0;default:return e.out(`The syntax of this command is:

NET
    [ ACCOUNTS | COMPUTER | CONFIG | CONTINUE | FILE | GROUP | HELP |
      HELPMSG | LOCALGROUP | PAUSE | SESSION | SHARE | START |
      STATISTICS | STOP | TIME | USE | USER | VIEW ]

`),1}};var Re=(e,t,s,n={})=>{let o=e.sys,i=o.addUser(t,{full:n.full??"",desc:n.desc??"",pw:s,on:n.on??!0,never:!!n.never,set:e.m.now()});return o.log("Security",4720,null,{...o.subj(e.who),TargetUserName:t}),o.log("Security",4722,null,{...o.subj(e.who),TargetUserName:t}),o.log("Security",4724,null,{...o.subj(e.who),TargetUserName:t}),e.sh.note("user-new",t),i},ke=(e,t)=>{let s=e.sys;s.users.delete(t.name.toLowerCase());for(let n of s.groups.values())n.members=n.members.filter(o=>o.toLowerCase()!==t.name.toLowerCase());s.log("Security",4726,null,{...s.subj(e.who),TargetUserName:t.name}),e.sh.note("user-gone",t.name)},Oe=(e,t,s)=>{e.sys.pwCheck(s),t.pw=s,t.set=e.m.now(),e.sys.log("Security",4724,null,{...e.sys.subj(e.who),TargetUserName:t.name}),e.sh.note("password",t.name)},Se=(e,t,s)=>{t.on=s,e.sys.log("Security",s?4722:4725,null,{...e.sys.subj(e.who),TargetUserName:t.name}),e.sh.note(s?"user-on":"user-off",t.name)},Me=(e,t,s,n)=>{n?t.members.push(s.name):t.members=t.members.filter(o=>o.toLowerCase()!==s.name.toLowerCase()),e.sys.log("Security",n?4732:4733,null,{...e.sys.subj(e.who),MemberName:`${e.m.host}\\${s.name}`,TargetUserName:t.name}),e.sh.note(n?"member-add":"member-del",`${t.name}:${s.name}`),s.name.toLowerCase()===e.m.user&&t.name==="Administrators"&&!n&&e.sh.note("self-demoted")},ot={REG_SZ:"String",REG_DWORD:"DWord",REG_QWORD:"QWord",REG_EXPAND_SZ:"ExpandString",REG_MULTI_SZ:"MultiString",REG_BINARY:"Binary"},st=Object.fromEntries(Object.entries(ot).map(([e,t])=>[t,e])),nt=e=>/Word/.test(e.t)?"0x"+(e.d>>>0).toString(16):Array.isArray(e.d)?e.d.join("\\0"):String(e.d);S.reg=async(e,t)=>{let[s,n,...o]=t,i=(s??"").toLowerCase(),r={};for(let c=0;c<o.length;c++){let w=/^\/(\w+)$/.exec(o[c]);if(w){let h=w[1].toLowerCase();["v","t","d","f"].includes(h)&&!(h==="f"&&i!=="query")&&o[c+1]!==void 0?r[h]=o[++c]:r[h]=!0}else(r._??=[]).push(o[c])}let l=e.reg,d=(n??"").replace(/^"|"$/g,""),a=()=>(e.err(`ERROR: The system was unable to find the specified registry key or value.
`),1),u=()=>(e.err(`ERROR: Access is denied.
`),1),p=/^(HK\w+)(\\|$)/i.test(d);if(["query","add","delete","export","save"].includes(i)&&!p)return e.err(`ERROR: Invalid key name.
Type "REG `+i.toUpperCase()+` /?" for usage.
`),1;switch(i){case"query":{let c=l.get(d);if(!c)return a();if(!l.may(d,e.who))return u();e.sh.note("regread",l.real(d));let w=(h,v,y)=>{let x=[...v.vals.values()].filter(C=>!y||C.n.toLowerCase()===y.toLowerCase());return x.length||!y?(e.out(`
`+J(h)+`
`+x.map(C=>`    ${C.n||"(Default)"}    ${st[C.t]??"REG_SZ"}    ${nt(C)}
`).join("")),!0):!1};if(r.f&&typeof r.f=="string"){let h=0,v=new RegExp(r.f.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\\\*/g,".*"),"i");for(let[y,x]of r.s?l.walk(d):[[l.real(d),c]]){let C=[...x.vals.values()].filter(T=>v.test(T.n)||v.test(String(T.d)));C.length&&(h+=C.length,e.out(`
`+J(y)+`
`+C.map(T=>`    ${T.n||"(Default)"}    ${st[T.t]}    ${nt(T)}
`).join("")))}return e.out(`
End of search: ${h} match(es) found.
`),h?0:1}if(r.v!==void 0)return c.vals.has(String(r.v).toLowerCase())?(w(l.real(d),c,String(r.v)),e.out(`
`),0):a();if(r.s){for(let[h,v]of l.walk(d))w(h,v);return 0}return c.vals.size&&w(l.real(d),c),c.sub.size&&e.out(`
`+[...c.sub.values()].map(h=>J(l.real(d))+"\\"+h.name).join(`
`)+`
`),0}case"add":try{if(!l.may(d,e.who,!0))return u();if(r.v===void 0&&!r.ve)return l.make(d,e.who),e.out(`The operation completed successfully.
`),0;let c=r.ve?"":String(r.v);if(l.get(d)?.vals.has(c.toLowerCase())&&!r.f){let v=await e.term.ask(`Value ${c} exists, overwrite(Yes/No)? `);if(!/^y/i.test(v))return e.out(`The operation was canceled by the user.
`),1}let w=ot[String(r.t??"REG_SZ").toUpperCase()]??"String",h=r.d===void 0||r.d===!0?/Word/.test(w)?0:"":/Word/.test(w)?Number(r.d):w==="MultiString"?String(r.d).split("\\0"):r.d;return/Word/.test(w)&&Number.isNaN(h)?(e.err(`ERROR: Invalid syntax. Specify valid numeric value for '/d'.
`),1):(l.make(d,e.who),l.set(d,c,h,w,e.who),e.out(`The operation completed successfully.
`),0)}catch{return u()}case"delete":{if(!l.get(d))return a();if(!l.may(d,e.who,!0))return u();if(!r.f&&!/^y/i.test(await e.term.ask(r.v!==void 0?`Delete the registry value ${r.v} (Yes/No)? `:`Permanently delete the registry key ${J(l.real(d))} (Yes/No)? `)))return e.out(`The operation was canceled by the user.
`),1;if(r.v!==void 0){if(!l.delVal(d,String(r.v),e.who))return a()}else l.del(d,e.who);return e.out(`The operation completed successfully.
`),0}case"export":{if(!l.get(d))return a();let c=r._?.[0];return c?(e.vfs.write(O(e,c),Et(l,d),e.who),e.sh.note("reg-export",l.real(d)),e.out(`The operation completed successfully.
`),0):(e.err(`ERROR: Invalid syntax.
`),1)}case"import":return At(e,e.vfs.read(O(e,d),e.who))?u():(e.sh.note("reg-import"),e.out(`The operation completed successfully.
`),0);case"save":return e.who.admin?(e.vfs.write(O(e,r._?.[0]??"hive"),"\0regf",e.who),e.sh.note("reg-save",l.real(d)),e.out(`The operation completed successfully.
`),0):u();default:return e.out(`
REG Operation [Parameter List]

  Operation  [ QUERY   | ADD    | DELETE  | COPY    |
               SAVE    | LOAD   | UNLOAD  | RESTORE |
               COMPARE | EXPORT | IMPORT  | FLAGS ]
`),i?1:0}};var Et=(e,t)=>`Windows Registry Editor Version 5.00
`+[...e.walk(t)].map(([s,n])=>`
[${J(s)}]
`+[...n.vals.values()].map(o=>`${o.n?`"${o.n.replace(/\\/g,"\\\\")}"`:"@"}=${/DWord/.test(o.t)?"dword:"+(o.d>>>0).toString(16).padStart(8,"0"):Array.isArray(o.d)?"hex(7):"+o.d.join(","):`"${String(o.d).replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}
`).join("")).join(""),At=(e,t)=>{let s=null;try{for(let n of z(t)){let o=/^\[(-?)(HK.+)\]$/.exec(n);if(o){s=o[2],o[1]?(e.reg.del(s,e.who),s=null):e.reg.make(s,e.who);continue}if(o=/^(?:"((?:[^"\\]|\\.)*)"|@)=(.*)$/.exec(n),o&&s){let i=(o[1]??"").replace(/\\(.)/g,"$1");o[2]==="-"?e.reg.delVal(s,i,e.who):/^dword:/i.test(o[2])?e.reg.set(s,i,parseInt(o[2].slice(6),16),"DWord",e.who):e.reg.set(s,i,o[2].slice(1,-1).replace(/\\(.)/g,"$1"),"String",e.who)}}}catch{return!0}return!1},$t=e=>[0,8,16,24].map(t=>4294967295<<32-e>>>0>>>24-t&255).join("."),k=e=>("   "+e+" ").padEnd(39,". ").slice(0,38)+": ";S.ipconfig=(e,t)=>{let s=t.join(" ").toLowerCase(),n=e.sys.net;if(/flushdns/.test(s))return n.cache=[],e.sh.note("flushdns"),e.out(`
Windows IP Configuration

Successfully flushed the DNS Resolver Cache.
`),0;if(/displaydns/.test(s))return e.out(`
Windows IP Configuration

`+n.cache.map(i=>`    ${i.n}
    ----------------------------------------
    Record Name . . . . . : ${i.n}
    Record Type . . . . . : 1
    Time To Live  . . . . : 86400
    A (Host) Record . . . : ${i.a}

`).join("")),0;if(/release|renew/.test(s)){let i=n.ifs[0];/renew/.test(s)&&n.lease&&Object.assign(i,n.lease),e.sh.note("dhcp-renew")}let o=/\/all/.test(s);return e.out(`
Windows IP Configuration

`+(o?`${k("Host Name")}${e.m.host}
${k("Primary Dns Suffix")}
${k("Node Type")}Hybrid
${k("IP Routing Enabled")}No
${k("WINS Proxy Enabled")}No
${k("DNS Suffix Search List")}harbourline.lab
`:"")+n.ifs.map(i=>`
${/Wi/.test(i.name)?"Wireless LAN":"Ethernet"} adapter ${i.name}:

${i.up?"":k("Media State")+`Media disconnected
`}${k("Connection-specific DNS Suffix")}${i.up?"harbourline.lab":""}
${o?`${k("Description")}${i.desc}
${k("Physical Address")}${i.mac}
${k("DHCP Enabled")}${i.dhcp?"Yes":"No"}
`:""}${i.up?`${k("IPv4 Address")}${i.ip}${o?"(Preferred)":""}
${k("Subnet Mask")}${$t(i.plen)}
${o&&i.dhcp?`${k("Lease Obtained")}${Y(new Date(e.m.login),"F")}
`:""}${k("Default Gateway")}${i.gw??""}
${o?`${i.dhcp?k("DHCP Server")+i.gw+`
`:""}${k("DNS Servers")}${(i.dns??[]).join(`
`+" ".repeat(40))}
`:""}`:""}`).join("")),0};S.ping=async(e,t)=>{let s=4,n=null;for(let u=0;u<t.length;u++)/^[-/]n$/i.test(t[u])?s=+t[++u]:/^[-/]t$/i.test(t[u])?s=1e9:/^[-/][lwi]$/i.test(t[u])?u++:/^[-/]/.test(t[u])||(n=t[u]);if(!n)return e.out(`
Usage: ping [-t] [-n count] target_name
`),1;let o=e.sys.resolve(n);if(!o)return e.err(`Ping request could not find host ${n}. Please check the name and try again.
`),e.sh.note("dns-failed",n),1;let i=e.sys.net.reach?e.sys.net.reach(o):/^127\./.test(o)||o===e.sys.net.ifs[0].ip||!!e.sys.net.hosts[o],r=e.sys.net.hosts[o]?.far;e.out(`
Pinging ${n===o?"":n+" "}${n===o?o:`[${o}]`} with 32 bytes of data:
`);let l=0,d=0,a=[];try{for(;d<s;d++)if(d&&await e.wait(s>4?900:260),i){let u=r?21+Math.floor(Math.random()*6):/^127/.test(o)?0:1;a.push(u),l++,e.out(`Reply from ${o}: bytes=32 time${u?"="+u:"<1"}ms TTL=${r?52:128}
`)}else e.out(`Request timed out.
`)}finally{e.out(`
Ping statistics for ${o}:
    Packets: Sent = ${d}, Received = ${l}, Lost = ${d-l} (${d?Math.round((d-l)/d*100):0}% loss),
${l?`Approximate round trip times in milli-seconds:
    Minimum = ${Math.min(...a)}ms, Maximum = ${Math.max(...a)}ms, Average = ${Math.round(a.reduce((u,p)=>u+p,0)/l)}ms
`:""}`),e.sh.note("ping",n)}return l?0:1};S.tracert=async(e,t)=>{let s=t.filter(r=>r[0]!=="-").at(-1),n=s&&e.sys.resolve(s);if(!n)return e.err(`Unable to resolve target system name ${s??""}.
`),1;let i=e.sys.net.hosts[n]?.far?["10.20.4.1","100.64.3.1","198.51.100.9",n]:[n];e.out(`
Tracing route to ${s} [${n}]
over a maximum of 30 hops:

`);for(let[r,l]of i.entries()){await e.wait(200);let d=[1,6,14,22][r];e.out(`${D(r+1,3)}  ${D(d===1?"<1":d,4)} ms  ${D(d===1?"<1":d+1,4)} ms  ${D(d===1?"<1":d,4)} ms  ${l}
`)}return e.out(`
Trace complete.
`),e.sh.note("tracert",s),0};S.nslookup=(e,t)=>{let[s,n]=t.filter(d=>d[0]!=="-"),o=n??e.sys.net.ifs[0].dns?.[0];if(e.sys.dnsOk&&!e.sys.dnsOk()&&!(n&&n===e.sys.gooddns))return e.err(`DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  ${o}

*** Request to UnKnown timed-out
`),1;if(e.out(`Server:  dns01.harbourline.lab
Address:  ${o}

`),!s)return 0;let r=s.toLowerCase(),l=e.sys.net.dns[r]??e.sys.net.dns[r+".harbourline.lab"];if(/^\d+(\.\d+){3}$/.test(s)){let d=Object.entries(e.sys.net.dns).find(([,a])=>a===s);if(d)return e.out(`Name:    ${d[0]}
Address:  ${s}

`),0}return l?(e.out(`Name:    ${e.sys.net.dns[r]?s:s+".harbourline.lab"}
Address:  ${l}

`),0):(e.err(`*** dns01.harbourline.lab can't find ${s}: Non-existent domain
`),1)};var Lt={Listen:"LISTENING",Established:"ESTABLISHED",SynSent:"SYN_SENT",TimeWait:"TIME_WAIT",CloseWait:"CLOSE_WAIT"};S.netstat=(e,t)=>{let s=t.filter(o=>/^[-/]/.test(o)).join("").replace(/[-/]/g,"").toLowerCase();if(s.includes("b")&&!e.who.admin)return e.err(`The requested operation requires elevation.
`),1;if(s.includes("r"))return S.route(e,["print"]);let n=e.sys.net.conns.filter(o=>s.includes("a")||o.state!=="Listen");e.out(`
Active Connections

  Proto  Local Address          Foreign Address        State${s.includes("o")?"           PID":""}
`);for(let o of n){let i=r=>s.includes("n")||r==="0.0.0.0"?r:e.sys.net.hosts[r]?.name??r;e.out(`  TCP    ${$(`${o.laddr}:${o.lport}`,22)} ${$(`${i(o.raddr)}:${o.rport}`,22)} ${$(Lt[o.state]??o.state,15)}${s.includes("o")?" "+o.pid:""}`.trimEnd()+`
`),s.includes("b")&&e.out(` [${e.m.procs.get(o.pid)?.name??"System"}]
`)}return e.sh.note("netstat",s),0};S.arp=e=>{let t=e.sys.net.ifs[0];return e.out(`
Interface: ${t.ip} --- 0x${t.idx.toString(16)}
  Internet Address      Physical Address      Type
${e.sys.net.arp.map(([s,n])=>`  ${$(s,22)}${$(n,22)}dynamic
`).join("")}  ${$("10.20.4.255",22)}${$("ff-ff-ff-ff-ff-ff",22)}static
`),0};S.route=e=>{let t=e.sys.net.ifs[0];return e.out(`===========================================================================
Interface List
${D(t.idx,3)}...${t.mac.replace(/-/g," ").toLowerCase()} ......${t.desc}
  1...........................Software Loopback Interface 1
===========================================================================

IPv4 Route Table
===========================================================================
Active Routes:
Network Destination        Netmask          Gateway       Interface  Metric
${[["0.0.0.0","0.0.0.0",t.gw,t.ip,25],["10.20.4.0","255.255.255.0","On-link",t.ip,281],[t.ip,"255.255.255.255","On-link",t.ip,281],["127.0.0.0","255.0.0.0","On-link","127.0.0.1",331]].map(s=>`${D(s[0],17)} ${D(s[1],16)} ${D(s[2],16)} ${D(s[3],15)} ${D(s[4],6)}`).join(`
`)}
===========================================================================
`),0};S.netsh=(e,t)=>{let s=t.join(" "),n=e.sys;if(/advfirewall/i.test(s)){if(/show/i.test(s)){if(/rule/i.test(s)){let i=/name="?([^"]+?)"?(?:\s|$)/i.exec(s)?.[1]??"all",r=n.fw.rules.filter(l=>i.toLowerCase()==="all"||l.disp.toLowerCase()===i.toLowerCase());return r.length?(e.out(r.map(l=>`
Rule Name:                            ${l.disp}
----------------------------------------------------------------------
Enabled:                              ${l.on?"Yes":"No"}
Direction:                            ${l.dir==="Inbound"?"In":"Out"}
Profiles:                             ${l.profile==="Any"?"Domain,Private,Public":l.profile}
Protocol:                             ${l.proto}
LocalPort:                            ${l.lport}
RemotePort:                           ${l.rport}
Action:                               ${l.act}
`).join("")),0):(e.out(`
No rules match the specified criteria.
`),1)}return e.out(Object.entries(n.fw.profiles).map(([i,r])=>`
${i} Profile Settings: 
----------------------------------------------------------------------
State                                 ${r?"ON":"OFF"}
Firewall Policy                       BlockInbound,AllowOutbound
`).join("")+`
Ok.

`),0}if(!e.who.admin)return e.err(`The requested operation requires elevation (Run as administrator).

`),1;if(/set\s+(\w+)profiles?\s+state\s+(on|off)/i.test(s)){let[,i,r]=/set\s+(\w+?)profiles?\s+state\s+(on|off)/i.exec(s);for(let l of Object.keys(n.fw.profiles))(/all/i.test(i)||l.toLowerCase()===i.toLowerCase())&&(n.fw.profiles[l]=/on/i.test(r));return e.sh.note("fw-profile"),e.out(`Ok.

`),0}let o=Object.fromEntries(t.filter(i=>i.includes("=")).map(i=>{let r=i.indexOf("=");return[i.slice(0,r).toLowerCase(),i.slice(r+1)]}));if(/add\s+rule/i.test(s))return n.fw.rules.push({name:o.name,disp:o.name,dir:/out/i.test(o.dir)?"Outbound":"Inbound",act:/block/i.test(o.action)?"Block":"Allow",on:!0,proto:o.protocol??"Any",lport:o.localport??"Any",rport:o.remoteport??"Any",raddr:o.remoteip??"Any",prog:o.program??"Any",group:"",profile:"Any"}),e.sh.note("fw-rule",o.name),e.out(`Ok.

`),0;if(/delete\s+rule/i.test(s)){let i=n.fw.rules.length;return n.fw.rules=n.fw.rules.filter(r=>r.disp.toLowerCase()!==o.name?.toLowerCase()),e.out(`
Deleted ${i-n.fw.rules.length} rule(s).
Ok.

`),0}}return/wlan show/i.test(s)?(e.out(`
There is 1 interface on the system:

    Name                   : Wi-Fi
    State                  : disconnected
`),0):(e.out(`The following commands are available:

advfirewall    - Changes to the firewall
interface      - Changes to network interfaces
wlan           - Changes to wireless networks
`),0)};S.curl=async(e,t)=>{let s=null,n=null,o=!1,i=!1;for(let r=0;r<t.length;r++)t[r]==="-o"?s=t[++r]:t[r]==="-O"?s="*":/^-[sLk]+$/.test(t[r])?o=!0:t[r]==="-I"?i=!0:n=t[r];if(!n)return e.err(`curl: try 'curl --help' for more information
`),2;/^\w+:/.test(n)||(n="http://"+n);try{let r=await e.m.web(n,e.sh);if(e.sh.note("web",n),i)return e.out(`HTTP/1.1 200 OK
Server: nginx
Content-Length: `+r.body.length+`

`),0;if(s){let l=O(e,s==="*"?n.split("/").pop():s),d=e.vfs.write(l,r.body,e.who);d.ads={"Zone.Identifier":`[ZoneTransfer]
ZoneId=3
HostUrl=${n}
`}}else e.out(r.body.endsWith(`
`)?r.body:r.body+`
`);return 0}catch(r){return e.err(/resolved/.test(r.message)?`curl: (6) Could not resolve host: ${/\/\/([^/:]+)/.exec(n)?.[1]}
`:/connect/.test(r.message)?`curl: (7) Failed to connect to ${/\/\/([^/:]+)/.exec(n)?.[1]}
`:`curl: (22) ${r.message}
`),7}};var ge=e=>{let t=e.at!==void 0?`${he(Math.floor(e.at/36e5)%12||12)}:${he(Math.floor(e.at/6e4)%60)}:00 ${e.at<432e5?"AM":"PM"}`:"",s=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];return(e.type==="Daily"?`At ${t} every day`:e.type==="Weekly"?`At ${t} every ${e.days.map(n=>s[n]).join(", ")} of every week`:e.type==="Once"?"One time only":e.type==="AtLogOn"?"At log on of any user":e.type==="AtStartup"?"At system startup":e.type)+(e.rep?`, repeat every ${e.rep/6e4} minutes`:"")};S.schtasks=async(e,t)=>{let s=t.join(" "),n={};for(let a=0;a<t.length;a++){let u=/^\/(\w+)$/.exec(t[a]);if(u){let p=u[1].toLowerCase();n[p]=t[a+1]!==void 0&&!/^\/(tn|tr|sc|st|ru|rl|f|v|fo|query|create|delete|run|end|change|mo|d|xml|disable|enable|nh|rp)$/i.test(t[a+1])?t[++a]:!0}}let o=e.sys,i=()=>(e.err(`ERROR: The system cannot find the file specified.
`),1),r=o.tasks.filter(a=>e.who.admin||!a.hidden);if(n.create){if(!n.tn||!n.tr||!n.sc)return e.err(`ERROR: Invalid syntax. Mandatory option missing.
Type "SCHTASKS /CREATE /?" for usage.
`),1;let a=String(n.sc).toLowerCase(),u=String(n.ru===void 0||n.ru===!0?e.who.name:n.ru);if((/system/i.test(u)||/onstart|onlogon/.test(a)||/highest/i.test(String(n.rl)))&&!e.who.admin)return e.err(`ERROR: Access is denied.
`),1;if(o.task(n.tn)&&!n.f&&!/^y/i.test(await e.term.ask(`WARNING: The task name "${n.tn}" already exists. Do you want to replace it (Y/N)? `)))return 1;o.task(n.tn)&&o.tasks.splice(o.tasks.indexOf(o.task(n.tn)),1);let p=/^(\d+):(\d+)/.exec(n.st===!0?"":n.st??""),c=p?(+p[1]*60+ +p[2])*6e4:e.m.now()%W,w=+(n.mo??1),h={minute:[{type:"Once",t:e.m.now(),rep:w*6e4}],hourly:[{type:"Once",t:e.m.now(),rep:w*36e5}],daily:[{type:"Daily",at:c}],weekly:[{type:"Weekly",days:[["sun","mon","tue","wed","thu","fri","sat"].indexOf(String(n.d??"").toLowerCase())>=0?["sun","mon","tue","wed","thu","fri","sat"].indexOf(String(n.d).toLowerCase()):new Date(e.m.now()).getUTCDay()],at:c}],once:[{type:"Once",t:Math.floor(e.m.now()/W)*W+c}],onlogon:[{type:"AtLogOn"}],onstart:[{type:"AtStartup"}]}[a];if(!h)return e.err(`ERROR: Invalid Schedule Type specified.
`),1;let v=/^"([^"]+)"\s*(.*)$/.exec(n.tr)??/^(\S+)\s*(.*)$/.exec(n.tr),y=String(n.tn).replace(/^\\/,""),x=y.lastIndexOf("\\");return o.addTask({path:x<0?"\\":"\\"+y.slice(0,x+1),name:y.slice(x+1),exe:v[1],args:v[2],trig:h,user:/system/i.test(u)?"SYSTEM":u,level:/highest/i.test(String(n.rl))?"Highest":"Limited"},e.who),e.out(`SUCCESS: The scheduled task "${n.tn}" has successfully been created.
`),0}if(n.delete||n.run||n.end||n.change){let a=o.task(n.tn??"");return a?!e.who.admin&&a.user!==e.who.name?(e.err(`ERROR: Access is denied.
`),1):n.delete?!n.f&&!/^y/i.test(await e.term.ask(`WARNING: Are you sure you want to remove the task "${n.tn}" (Y/N)? `))?1:(o.delTask(a,e.who),e.out(`SUCCESS: The scheduled task "${n.tn}" was successfully deleted.
`),0):n.run?(await o.runTask(a),e.out(`SUCCESS: Attempted to run the scheduled task "${n.tn}".
`),0):n.change?(n.disable&&(a.state="Disabled"),n.enable&&(a.state="Ready"),e.sh.note(n.disable?"task-off":"task-changed",a.name),e.out(`SUCCESS: The parameters of scheduled task "${n.tn}" have been changed.
`),0):(e.out(`SUCCESS: The scheduled task "${n.tn}" has been terminated successfully.
`),0):i()}let l=n.tn?[o.task(n.tn)].filter(a=>a&&r.includes(a)):r;if(!l.length)return i();if(e.sh.note("schtasks",n.tn?o.task(n.tn).name:"all"),/list/i.test(String(n.fo))||n.v){for(let a of l)e.out(`
Folder: ${a.path==="\\"?"\\":a.path.slice(0,-1)}
`+[["HostName",e.m.host],["TaskName",a.path+a.name],["Next Run Time",B(o.nextRun(a))||"N/A"],["Status",a.state],["Logon Mode","Interactive/Background"],...n.v?[["Last Run Time",B(a.last)||"11/30/1999 12:00:00 AM"],["Last Result",a.res],["Author",a.author],["Task To Run",`${a.exe} ${a.args??""}`.trim()],["Start In","N/A"],["Comment",a.desc||"N/A"],["Scheduled Task State",a.state==="Disabled"?"Disabled":"Enabled"],["Run As User",a.user],["Schedule",a.trig.map(ge).join("; ")]]:[]].map(([u,p])=>$(u+":",38)+p).join(`
`)+`
`);return 0}let d={};for(let a of l)(d[a.path]??=[]).push(a);for(let[a,u]of Object.entries(d))e.out(`
Folder: ${a==="\\"?"\\":a.slice(0,-1)}
TaskName                                 Next Run Time          Status         
======================================== ====================== ===============
`+u.map(p=>`${$(p.name.slice(0,40),40)} ${$(B(o.nextRun(p))||"N/A",22)} ${p.state}`).join(`
`)+`
`);return 0};S.wevtutil=(e,t)=>{let[s,n]=t,o=e.sys,i=(s??"").toLowerCase();if(/^(el|enum-logs)$/.test(i))return e.out(`Application
Microsoft-Windows-PowerShell/Operational
Microsoft-Windows-TaskScheduler/Operational
Microsoft-Windows-Windows Defender/Operational
Security
Setup
System
`),0;if(/^(cl|clear-log)$/.test(i))return e.who.admin?(o.clearLog(n,e.who),e.sh.note("log-cleared",n),0):(e.err(`Failed to clear log ${n}.
Access is denied.
`),5);if(/^(qe|query-events)$/.test(i)){if(/^security$/i.test(n)&&!e.who.admin)return e.err(`Failed to open event query.
Access is denied.
`),5;let r=+(/\/c:(\d+)/i.exec(t.join(" "))?.[1]??10),l=o.events.filter(a=>a.log.toLowerCase()===String(n).toLowerCase()),d=/EventID=(\d+)/i.exec(t.join(" "))?.[1];return d&&(l=l.filter(a=>a.id===+d)),/\/rd:true/i.test(t.join(" "))&&l.reverse(),l.slice(0,r).forEach((a,u)=>e.out(`Event[${u}]
  Log Name: ${a.log}
  Source: ${a.prov}
  Date: ${new Date(a.t).toISOString()}
  Event ID: ${a.id}
  Level: ${Fe[a.lvl]}
  Computer: ${e.m.host}
  Description: 
${o.text(a)}

`)),0}return e.out(`Windows Events Command Line Utility.

Commands:

el | enum-logs          List log names.
qe | query-events       Query events from a log or log file.
cl | clear-log          Clear a log.
epl | export-log        Export a log.
`),0};var Fe={0:"Information",1:"Critical",2:"Error",3:"Warning",4:"Information"};S.auditpol=(e,t)=>{if(!e.who.admin)return e.err(`Error 0x00000522 occurred:
A required privilege is not held by the client.

`),1314;let s=t.join(" "),n=e.sys.policy.audit,o=/\/subcategory:"?([^"/]+?)"?(?=\s+\/|$)/i.exec(s)?.[1];if(/\/set/i.test(s)){let i=(o??"").split(",").map(r=>Object.keys(n).find(l=>l.toLowerCase()===r.trim().toLowerCase()));if(i.some(r=>!r))return e.err(`Error 0x00000057 occurred:
The parameter is incorrect.
`),87;for(let r of i){let l=n[r],d=/\/success:enable/i.test(s)||/Success/.test(l)&&!/\/success:disable/i.test(s),a=/\/failure:enable/i.test(s)||/Failure/.test(l)&&!/\/failure:disable/i.test(s);n[r]=d&&a?"Success and Failure":d?"Success":a?"Failure":"No Auditing",e.sh.note("auditpol",r)}return e.sys.log("Security",4719,null,e.sys.subj(e.who)),e.out(`The command was successfully executed.
`),0}return e.out(`System audit policy
Category/Subcategory                      Setting
`+Object.entries({"Logon/Logoff":["Logon","Special Logon"],"Object Access":["File System","Other Object Access Events"],"Detailed Tracking":["Process Creation"],"Policy Change":["Audit Policy Change"],"Account Management":["User Account Management","Security Group Management"],"Account Logon":["Credential Validation"]}).map(([i,r])=>{let l=r.filter(d=>!o||d.toLowerCase()===o.toLowerCase());return l.length?`${i}
${l.map(d=>"  "+$(d,40)+n[d]).join(`
`)}
`:""}).join("")),0};S.gpupdate=async e=>(e.out(`Updating policy...

`),await e.wait(500),e.out(`Computer Policy update has completed successfully.
User Policy update has completed successfully.

`),0);S.gpresult=e=>(e.out(`
RSOP data for ${e.m.host}\\${e.who.name} on ${e.m.host} : Logging Mode

OS Configuration:            Standalone Workstation

COMPUTER SETTINGS
------------------
    Applied Group Policy Objects
    -----------------------------
        Local Group Policy
`),0);S.sfc=async(e,t)=>{if(!e.who.admin)return e.err(`
You must be an administrator running a console session in order to
use the sfc utility.
`),1;if(!/scannow|verifyonly/i.test(t.join(" ")))return e.out(`
SFC [/SCANNOW] [/VERIFYONLY]
`),1;e.out(`
Beginning system scan.  This process will take some time.

Beginning verification phase of system scan.
`);for(let n of[18,47,73,100])await e.wait(260),e.out(`Verification ${n}% complete.
`);let s=[...e.sys.corrupt??[]].filter(n=>e.vfs.tryGet(n)?.badsig||!e.vfs.exists(n));if(s.length&&/scannow/i.test(t.join(" "))){for(let n of s){let o=e.vfs.tryGet(n);o&&(delete o.badsig,o.pub="Microsoft Windows",o.data="MZ\0restored"),e.sh.note("sfc-fixed",n)}e.out(`
Windows Resource Protection found corrupt files and successfully repaired them.
For online repairs, details are included in the CBS log file located at
windir\\Logs\\CBS\\CBS.log.
`)}else e.out(s.length?`
Windows Resource Protection found integrity violations.
`:`
Windows Resource Protection did not find any integrity violations.
`);return e.sh.note("sfc"),0};S.dism=async e=>e.who.admin?(e.out(`
Deployment Image Servicing and Management tool
Version: 10.0.26100.1150

Image Version: 10.0.26100.2161

`),await e.wait(400),e.out(`[==========================100.0%==========================]
The restore operation completed successfully.
The operation completed successfully.
`),e.sh.note("dism"),0):(e.err(`
Error: 740

Elevated permissions are required to run DISM.
`),740);S.chkdsk=async e=>e.who.admin?(e.out(`The type of the file system is NTFS.
Volume label is Windows.

WARNING!  /F parameter not specified.
Running CHKDSK in read-only mode.

Stage 1: Examining basic file system structure ...
`),await e.wait(300),e.out(`Stage 2: Examining file name linkage ...
Stage 3: Examining security descriptors ...

Windows has scanned the file system and found no problems.
No further action is required.
`),0):(e.err(`Access Denied as you do not have sufficient privileges or
the disk may be locked by another process.
You have to invoke this utility running in elevated mode
and make sure the disk is unlocked.
`),3);S.shutdown=(e,t)=>{let s=t.join(" ").toLowerCase();return/\/a/.test(s)?e.sys.down_?(e.sys.down_=!1,e.sh.note("shutdown-abort"),0):(e.err(`Unable to abort the system shutdown because no shutdown was in progress.(1116)
`),1116):/\/[rs]/.test(s)?(e.sys.down_=!0,e.sh.note("shutdown",/\/r/.test(s)?"restart":"off"),e.out(`This would restart or switch off the computer. In the lab, nothing happens. "shutdown /a" cancels it.
`),0):(e.out(`Usage: shutdown [/s | /r | /a | /l | /h] [/t xxx]
`),0)};S.driverquery=e=>(e.out(`
`+te([["ACPI","Microsoft ACPI Driver","Kernel"],["disk","Disk Driver","Kernel"],["HTTP","HTTP Service","Kernel"],["Ntfs","Ntfs","File System"],["Tcpip","TCP/IP Protocol Driver","Kernel"],["WdFilter","Microsoft Defender Antivirus Mini-Filter Driver","File System"]],["Module Name","Display Name","Driver Type"])),0);S["manage-bde"]=(e,t)=>{if(!e.who.admin)return e.err(`ERROR: An attempt to access a required resource was denied.
Check that you have administrative rights on the computer.
`),1;if(/-on/i.test(t.join(" ")))return e.sys.volumes.C.bl="On",e.sh.note("bitlocker"),e.out(`Encryption is now in progress.
`),0;let s=e.sys.volumes.C.bl==="On";return e.out(`Disk volumes that can be protected with
BitLocker Drive Encryption:
Volume C: [Windows]
[OS Volume]

    Size:                 237.00 GB
    Conversion Status:    ${s?"Fully Encrypted":"Fully Decrypted"}
    Percentage Encrypted: ${s?"100.0":"0.0"}%
    Protection Status:    Protection ${s?"On":"Off"}
`),0};S.bcdedit=e=>e.who.admin?(e.out(`
Windows Boot Manager
--------------------
identifier              {bootmgr}
timeout                 30

Windows Boot Loader
-------------------
identifier              {current}
path                    \\Windows\\system32\\winload.efi
description             Windows 11
recoveryenabled         Yes
`),0):(e.err(`The boot configuration data store could not be opened.
Access is denied.
`),1);S.setx=(e,t)=>{let s=t.some(i=>/^\/m$/i.test(i)),[n,o]=t.filter(i=>!/^\/m$/i.test(i));return!n||o===void 0?(e.err(`ERROR: Invalid syntax.
Type "SETX /?" for usage.
`),1):s&&!e.who.admin?(e.err(`ERROR: Access to the registry path is denied.
`),1):(e.reg.set(s?"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment":"HKCU\\Environment",n,o,"String"),e.m.env[n]=o,e.sh.note("setx",n),e.out(`
SUCCESS: Specified value was saved.
`),0)};S.timeout=async(e,t)=>{let s=+(t.find(n=>/^\d+$/.test(n))??0);return await e.wait(Math.min(s,30)*1e3),0};S.query=S.quser=e=>(e.out(` USERNAME              SESSIONNAME        ID  STATE   IDLE TIME  LOGON TIME
>${$(e.m.user,22)}console             1  Active      none   ${Y(new Date(e.m.login),"M/d/yyyy h:mm tt")}
`),0);S.wmic=(e,t)=>{let s=t.join(" ").toLowerCase();return/^os/.test(s)?e.out(`Caption                   Version     
`+`Microsoft Windows 11 ${e.m.edition}`.padEnd(26)+`10.0.26100  
`):/^process/.test(s)?e.out(te(e.m.procs.list.map(n=>[n.name,n.pid,n.cmd]),["Name","ProcessId","CommandLine"]).replace(/^=.*\n/m,"")):/^service/.test(s)?e.out(te(e.sys.svcs.map(n=>[n.name,n.path,n.start==="Automatic"?"Auto":n.start]),["Name","PathName","StartMode"]).replace(/^=.*\n/m,"")):e.out(`WMIC is deprecated. Use Get-CimInstance in PowerShell.
`),e.sh.note("wmic"),0};S.runas=async(e,t)=>{let s=/\/user:(\S+)/i.exec(t.join(" "))?.[1];if(!s)return e.out(`RUNAS USAGE:

RUNAS /user:<UserName> program
`),1;let n=await e.term.ask(`Enter the password for ${s}: `,{secret:!0}),o=e.sys.user(s);return!o||o.pw!==n?(e.sys.log("Security",4625,null,{TargetUserName:s.replace(/^.*\\/,""),LogonType:2,FailureReason:"Unknown user name or bad password.",IpAddress:"::1"}),e.err(`RUNAS ERROR: Unable to run - ${t.at(-1)}
1326: The user name or password is incorrect.
`),1):o.on?(e.sys.log("Security",4648,null,{...e.sys.subj(e.who),TargetUserName:o.name}),e.sys.log("Security",4624,null,{TargetUserName:o.name,LogonType:2,IpAddress:"::1"}),e.sh.note("runas",o.name),e.out(`Attempting to start ${t.at(-1)} as user "${e.m.host}\\${o.name}" ...
`),0):(e.err(`RUNAS ERROR: Unable to run - ${t.at(-1)}
1331: This user can't sign in because this account is currently disabled.
`),1)};S.powershell=async(e,t)=>{let s=e.sh,n=null,o=null,i=null,r=null,l=[],d=0,a=()=>t[++d];for(;d<t.length;d++){let x=t[d],C=/^[-/](\w+)$/.exec(x);if(!C){i=t.slice(d).join(" ");break}let T=C[1].toLowerCase();if(!/^(nop|noprofile|nol|nologo|noni|noninteractive|sta|mta|noexit)$/.test(T)){if(/^(w|windowstyle|v|version|inputformat|if|outputformat|of|configurationname)$/.test(T)){a();continue}if(/^(ep|ex|exec|executionpolicy)$/.test(T)){n=a();continue}if(/^(e|ec|enc|encodedcommand)$/.test(T)){o=a();continue}if(/^(c|command)$/.test(T)){i=t.slice(d+1).join(" ");break}if(/^(f|file)$/.test(T)){r=a(),l=t.slice(d+1);break}return/^(h|help|\?)$/.test(T)?(e.out(`PowerShell[.exe] [-PSConsoleFile <file> | -Version <version>]
    [-NoLogo] [-NoExit] [-Sta] [-Mta] [-NoProfile] [-NonInteractive]
    [-InputFormat {Text | XML}] [-OutputFormat {Text | XML}]
    [-WindowStyle <style>] [-EncodedCommand <Base64EncodedCommand>]
    [-ConfigurationName <string>]
    [-File <filePath> <args>] [-ExecutionPolicy <ExecutionPolicy>]
    [-Command { - | <script-block> [-args <arg-array>]
                  | <string> [<CommandParameters>] } ]
`),0):(e.err(`-${C[1]} : The term '-${C[1]}' is not recognized as the name of a cmdlet, function, script file, or operable program.
`),1)}}if(i===null&&o===null&&r===null)return n&&(s.policy=n),s.mode.push("ps"),e.out(`Windows PowerShell (simulated)
Copyright (C) Microsoft Corporation. All rights reserved.

`),0;let u=s.policy;n&&(s.policy=n);let{Parser:p}=await import("./parse.ZGL7JKAM.js"),{Flow:c}=await import("./lang.UQ5BPTNB.js"),w=s.mode,h=[],v=s.exitcode,y=0;try{s.mode=["ps"];let x=C=>h.push(...Array.isArray(C)?C:[C]);if(r!==null){r=r.replace(/^"(.*)"$/,"$1");let C=s.fs(r),T=s.vfs.tryGet(C);if(!T||T.t==="d")return e.err(`The argument '${r}' to the -File parameter does not exist. Provide the path to an existing '.ps1' file as an argument to the -File parameter.
`),-196608;if(!/\.ps1$/i.test(r))return e.err(`Processing -File '${r}' failed because the file does not have a '.ps1' extension. Specify a valid Windows PowerShell script file name, and then try again.
`),1;let U=l.map(j=>{let ie=/^-(\w+)(?::(.*))?$/.exec(j);return ie?{p:ie[1],raw:"-"+ie[1],v:ie[2],has:ie[2]!==void 0}:{v:j.replace(/^"(.*)"$/,"$1")}});s.exitcode=0;try{await s.runScript(C,T,U,void 0,x,!1),y=s.exitcode??0}catch(j){if(j&&j.constructor?.name==="PSErr")s.problem(j,null),y=1;else throw j}}else{let C;if(o!==null){let U=atob(o);C="";for(let j=0;j<U.length;j+=2)C+=String.fromCharCode(U.charCodeAt(j)|U.charCodeAt(j+1)<<8);s.note("encoded")}else C=i.replace(/^"([\s\S]*)"$/,"$1");e.sys.scriptBlock(C,"",e.who),s.errs.length=s.errs.length;let T=s.errs.length;try{await s.block(new p(C).script(),x),y=s.errs.length>T||s.last===!1?1:0}catch(U){if(U instanceof c&&U.k==="exit")y=Number(U.v)||0;else if(U&&U.constructor?.name==="PSErr")s.problem(U,null),y=1;else throw U}}}finally{s.mode=w,s.policy=u}return h.length&&e.out(s.format(h,110)),y};S.pwsh=S.powershell;S.cmd=async(e,t)=>{let s=t.join(" "),n=/^\/[ck]\s+([\s\S]+)$/i.exec(s);if(n){let{runCmd:o}=await import("./cmd.T6D24HE6.js");try{return await o(e.sh,n[1].replace(/^"([\s\S]*)"$/,"$1"),{c:!0,emit:i=>e.out(i+`
`)})??0}catch(i){if(!i.exit)throw i;return i.code}}return e.sh.mode.push("cmd"),e.sh.note("cmd-shell"),e.out(`Microsoft Windows [Version 10.0.26100.2161] (simulated)

`),0};var It={notepad:"editor",explorer:"files",regedit:"regedit",eventvwr:"eventvwr",services:"services",taskmgr:"taskmgr",lusrmgr:"usersapp",taskschd:"taskschd",compmgmt:"usersapp",wf:"firewall",msconfig:"taskmgr"};for(let[e,t]of Object.entries(It))S[e]=(s,n)=>{let o=s.term?.ctx?.desk;if(!o)return 0;if(!o.apps.includes(t)&&t!=="editor")return o.notify(`${e} is not part of this lab`,"Use the tools on the desktop, or a command.",{icon:"ps"}),0;if(e==="notepad"&&n[0]){let i=s.sh.fs(n[0]),r=()=>o.open("editor",{path:i,who:s.who});return s.vfs.exists(i)?(r(),0):(o.ask({title:"Notepad",body:`Cannot find the ${n[0]} file. Do you want to create a new file?`,ok:"Yes",cancel:"No",icon:"editor",run:()=>{try{s.vfs.write(i,"",s.who),r()}catch{o.notify("Notepad","Access is denied.",{kind:"bad"})}}}),0)}return o.open(t,e==="explorer"&&n[0]?{path:s.sh.fs(n[0])}:void 0),0};S.calc=S.mspaint=S.control=S.mmc=e=>(e.term?.ctx?.desk?.notify("Not part of this lab","This program is not in the simulator.",{icon:"ps"}),0);S.mstsc=S.calc;var ye=1024**3,L=Qe,ve=864e5,Q=e=>e?new Date(e):null,Dt=(e,t,s)=>t?.length?e.filter(n=>t.some(o=>b(m(o)).test(s(n)))):e,_=(e,t="Access is denied.")=>{if(!e.who.admin)throw N(t,"AccessDenied","PermissionDenied","","UnauthorizedAccessException")},R=e=>{if(!e.who.admin)throw N("Access is denied. ","Windows System Error 5","PermissionDenied","","CimException")},M=(e,t,s,n,o)=>{let i=[];if(e.p[t]===void 0&&e.p.InputObject!==void 0)for(let r of g(e.p.InputObject))i.push(r?.raw??s(m(r))[0]);else if(e.p[t]!==void 0)for(let r of g(e.p[t])){if(r instanceof P&&r.raw){i.push(r.raw);continue}let l=s(m(r));!l.length&&!$e(m(r))&&n(m(r)),i.push(...l)}else for(let r of e.input){if(r==null)continue;if(r instanceof P&&r.raw&&typeof r.raw=="object"){i.push(r.raw);continue}let l=r instanceof P?m(de(r,o??t)):m(r),d=s(l);d.length||n(l),i.push(...d)}return i.filter(Boolean)},V=e=>e.name.replace(/\.exe$/i,""),xt=e=>+(e.tcpu??0).toFixed(2),Ge=(e,t)=>{let s=e.who.admin||t.user?.toLowerCase().endsWith("\\"+e.who.name.toLowerCase()),n={Handles:90+t.pid*37%900,NPM:(8+t.pid*7%60)*1024,PM:Math.round(t.rss*.82)*1024,WS:t.rss*1024,CPU:s?xt(t):null,Id:t.pid,SI:/WS-|DWM|mary/i.test(t.user??"")&&!/^NT AUTH/.test(t.user)?1:0,ProcessName:V(t),Name:V(t),Path:s&&t.path?I(t.path):null,Company:s?t.pub??null:null,Description:s?t.desc??null:null,FileVersion:s?"10.0.26100.1":null,StartTime:s?Q(t.t):null,WorkingSet64:t.rss*1024,WorkingSet:t.rss*1024,PriorityClass:t.prio??"Normal",Responding:!t.hung,HasExited:H(()=>!e.m.procs.get(t.pid)),MainWindowTitle:t.title??"",Threads:Array(Math.min(t.threads??1,400)).fill("Thread"),Parent:t.ppid};return e.p.IncludeUserName&&(n.UserName=t.user),new P(e.p.IncludeUserName?["System.Diagnostics.Process#User","System.Diagnostics.Process"]:"System.Diagnostics.Process",n,{raw:t,str:`System.Diagnostics.Process (${V(t)})`,set:{priorityclass:o=>{t.prio=m(o),e.sh.note("prio",t.name,m(o))}},methods:{kill:()=>{if(!we(e,t))throw N("Access is denied","Win32Exception","NotSpecified");se(e,t)},waitforexit:()=>{}}})},ne=[{h:"Handles",f:e=>e.get("Handles")},{h:"NPM(K)",f:e=>Math.round(e.get("NPM")/1024)},{h:"PM(K)",f:e=>Math.round(e.get("PM")/1024)},{h:"WS(K)",f:e=>Math.round(e.get("WS")/1024)},{h:"CPU(s)",f:e=>e.get("CPU")==null?"":e.get("CPU").toFixed(2),r:!0},{h:"Id",f:e=>e.get("Id")},{h:"SI",f:e=>e.get("SI")},{h:"ProcessName",f:e=>e.get("ProcessName")}];L["System.Diagnostics.Process"]={cols:ne};L["System.Diagnostics.Process#User"]={cols:[ne[0],ne[3],ne[4],ne[5],{h:"UserName",f:e=>e.get("UserName")},ne[7]]};var Rt=e=>t=>e.m.procs.list.filter(s=>b(t.replace(/\.exe$/i,"")).test(V(s))),kt=e=>t=>e.fail(`Cannot find a process with the name "${t}". Verify the process name and call the cmdlet again.`,"NoProcessFoundForGivenName","ObjectNotFound",t,"ProcessCommandException"),dt=(e,t)=>{if(e.p.Id!==void 0){let s=[];for(let n of g(e.p.Id)){let o=e.m.procs.get(+n);o?s.push(o):e.fail(`Cannot find a process with the process identifier ${n}.`,"NoProcessFoundForGivenId","ObjectNotFound",String(n),"ProcessCommandException")}return s}return e.p.Name===void 0&&t&&!e.input.length?[...e.m.procs.list]:M(e,"Name",s=>/^\d+$/.test(s)&&!t?[e.m.procs.get(+s)].filter(Boolean):Rt(e)(s),kt(e),"ProcessName")};f("Get-Process","Name/ProcessName[]@0< Id/PID:int[] IncludeUserName? Module? FileVersionInfo? ComputerName",e=>{if(e.p.IncludeUserName&&!e.who.admin)throw N("The 'IncludeUserName' parameter requires elevated user rights. Try running the command again in a session that has been opened with elevated user rights (that is, Run as Administrator).","IncludeUserNameRequiresElevation","InvalidOperation","","InvalidOperationException");for(let t of dt(e,!0).sort((s,n)=>V(s).toLowerCase()<V(n).toLowerCase()?-1:V(s).toLowerCase()>V(n).toLowerCase()?1:s.pid-n.pid))e.emit(Ge(e,t));e.sh.note("ps")},{al:"gps ps",sum:"list the running programs",ex:[["Get-Process","Every running process"],["Get-Process browser","Only the ones called browser"],["Get-Process | Sort-Object CPU -Descending | Select-Object -First 5","The five that used most processor time"]]});f("Stop-Process","Id/PID:int[]@0 Name/ProcessName[] InputObject< Force? PassThru?",async e=>{for(let t of dt(e)){let s=`${V(t)} (${t.pid})`;if(!e.may(s))continue;if(e.m.procs.critical.has(t.name)&&e.who.admin){if(!e.p.Force&&!await ee(e,`Are you sure you want to perform the Stop-Process operation on the following item: ${s}?`))continue;e.m.stop?.(t);return}if(!we(e,t)){e.fail(`Cannot stop process "${s}" because of the following error: Access is denied`,"CouldNotStopProcess","CloseError",`System.Diagnostics.Process (${V(t)})`,"ProcessCommandException");continue}if(!e.p.Force&&!t.user.toLowerCase().endsWith("\\"+e.who.name.toLowerCase())&&!await ee(e,`Are you sure you want to perform the Stop-Process operation on the following item: ${s}?`))continue;let n=Ge(e,t);se(e,t),e.p.PassThru&&e.emit(n)}},{al:"kill spps",sum:"end a program",ex:[["Stop-Process -Id 4688","End one process by its number"],["Stop-Process -Name docwriter -WhatIf","Show what would happen, do nothing"]]});f("Start-Process","FilePath/PSPath@0! ArgumentList/Args[]@1 Verb WindowStyle Wait? PassThru? WorkingDirectory NoNewWindow? Credential RedirectStandardOutput",async e=>{let t=m(e.p.FilePath),s=g(e.p.ArgumentList).map(m),n=t.toLowerCase().replace(/^.*[\\/]/,"").replace(/\.exe$/,"");if(/^runas$/i.test(m(e.p.Verb??""))){e.sh.note("elevate",n);let p=e.term?.ctx?.desk;if(p?.elevate){p.elevate(n,s);return}e.sh.write(`(Windows asks for permission in a separate window.)
`);return}if(/^https?:/.test(t)){e.sh.note("open-link",t);return}let o={A:[],cmd:t},{NATIVE:i}=await import("./lang.UQ5BPTNB.js");if(i[n]&&!/[\\/]/.test(t)){await e.sh.native(n,s,null,p=>e.sh.write(p),o),e.p.PassThru&&e.emit(A({Id:9e3,ProcessName:n}));return}let r=e.sh.fs(t),l=e.vfs.tryGet(r),d=r;if(!l&&(l=e.vfs.tryGet(r+".exe"))&&(d=r+".exe"),!l)throw N("This command cannot be run due to the error: The system cannot find the file specified.","InvalidOperationException","InvalidOperation","","InvalidOperationException");if(l.t==="d"){e.term?.ctx?.desk?.open("files",{path:d});return}let a=await e.m.exec?.(d,l,s,e.sh,e.emit),u=null;a===void 0&&(u=e.m.startExe(d,s,e.who),e.sh.note("started",d)),e.p.PassThru&&u&&e.emit(Ge(e,e.m.procs.get(u.pid)))},{al:"saps start",sum:"start a program",ex:[["Start-Process notepad notes.txt",""],["Start-Process powershell -Verb RunAs","Open a new window with administrator rights"]]});f("Wait-Process","Name[]@0 Id:int[] Timeout:int",async e=>{await e.wait(400)},{sum:"wait until a program ends"});f("Debug-Process","Id:int@0",()=>{});var be=(e,t)=>new P("System.ServiceProcess.ServiceController",{Status:H(()=>t.status),Name:t.name,DisplayName:t.disp,StartType:H(()=>t.start==="AutomaticDelayedStart"?"Automatic":t.start),CanStop:H(()=>t.status==="Running"&&!t.nostop),CanPauseAndContinue:!1,CanShutdown:!0,ServicesDependedOn:t.deps??[],DependentServices:H(()=>e.sys.svcs.filter(s=>s.deps?.some(n=>n.toLowerCase()===t.name.toLowerCase())).map(s=>s.name)),RequiredServices:t.deps??[],ServiceName:t.name,ServiceType:"Win32OwnProcess",MachineName:"."},{raw:t,str:"System.ServiceProcess.ServiceController",methods:{start:()=>{e.sys.startSvc(t.name,e.who)},stop:()=>{e.sys.stopSvc(t.name,e.who)},refresh:()=>{}}});L["System.ServiceProcess.ServiceController"]={cols:["Status","Name","DisplayName"]};var _e=e=>t=>e.sys.svcs.filter(s=>b(t).test(s.name)||!$e(t)&&s.disp.toLowerCase()===t.toLowerCase()),Be=e=>t=>e.fail(`Cannot find any service with service name '${t}'.`,"NoServiceFoundForGivenName","ObjectNotFound",t,"ServiceCommandException");f("Get-Service","Name/ServiceName[]@0< DisplayName[] Include[] Exclude[] DependentServices/DS? RequiredServices/SDO/ServicesDependedOn? InputObject",e=>{let t=e.p.DisplayName?e.sys.svcs.filter(s=>g(e.p.DisplayName).some(n=>b(m(n)).test(s.disp))):e.p.Name===void 0&&!e.input.length?[...e.sys.svcs]:M(e,"Name",_e(e),Be(e));e.p.DisplayName&&!t.length&&e.fail(`Cannot find any service with display name '${m(e.p.DisplayName)}'.`,"NoServiceFoundForGivenDisplayName","ObjectNotFound",m(e.p.DisplayName),"ServiceCommandException"),e.p.Exclude&&(t=t.filter(s=>!g(e.p.Exclude).some(n=>b(m(n)).test(s.name)))),e.p.DependentServices&&(t=t.flatMap(s=>e.sys.svcs.filter(n=>n.deps?.some(o=>o.toLowerCase()===s.name.toLowerCase())))),e.p.RequiredServices&&(t=t.flatMap(s=>(s.deps??[]).map(n=>e.sys.svc(n)).filter(Boolean))),t.forEach(s=>e.emit(be(e,s))),e.sh.note("services")},{al:"gsv",sum:"list the services and whether they run",ex:[["Get-Service Spooler","One service"],["Get-Service | Where-Object Status -eq 'Running'","Only the running ones"]]});var ut=(e,t,s,n)=>{if(!(s instanceof E))throw s;let o=`${t.disp} (${t.name})`,i={DENIED:`Service '${o}' cannot be ${n[1]} due to the following error: Cannot open ${t.name} service on computer '.'.`,DISABLED:`Service '${o}' cannot be started due to the following error: Cannot start service ${t.name} on computer '.'.`,FAILED:`Failed to start service '${o}'.`,NOSTOP:`Service '${o}' cannot be stopped due to the following error: Cannot stop ${t.name} service on computer '.'.`,DEPS:`Cannot stop service '${o}' because it has dependent services. It can only be stopped if the Force flag is set.`};e.fail(i[s.code]??s.message,s.code==="DEPS"?"ServiceHasDependentServices":`CouldNot${n[0]}Service`,s.code==="DEPS"?"InvalidOperation":"OpenError","System.ServiceProcess.ServiceController","ServiceCommandException")},Ue=async(e,t)=>{try{e.sys.startSvc(t.name,e.who)}catch(s){if(s.code==="RUNNING")return;ut(e,t,s,["Start","started"])}},We=async(e,t)=>{try{e.sys.stopSvc(t.name,e.who,{force:!!e.p.Force})}catch(s){if(s.code==="STOPPED")return;ut(e,t,s,["Stop","stopped"])}};for(let[e,t,s,n]of[["Start","sasv",Ue,"start a service"],["Stop","spsv",We,"stop a service"],["Restart","",async(o,i)=>{await We(o,i),i.status!=="Running"&&(await Ue(o,i),i.status==="Running"&&o.sh.note("svc-restarted",i.name))},"stop and start a service again"]])f(e+"-Service","Name/ServiceName[]@0< DisplayName[] InputObject Force? PassThru? NoWait?",async o=>{let i=o.p.DisplayName?o.sys.svcs.filter(r=>g(o.p.DisplayName).some(l=>b(m(l)).test(r.disp))):M(o,"Name",_e(o),Be(o));for(let r of i)o.may(`${r.disp} (${r.name})`)&&(await s(o,r),o.p.PassThru&&o.emit(be(o,r)))},{al:t,sum:n,ex:[[`${e}-Service Spooler`,"Needs a window with administrator rights"]]});f("Suspend-Service","Name@0",e=>{throw N(`Service '${m(e.p.Name)}' cannot be suspended because the service does not support being suspended or resumed.`,"CouldNotSuspendServiceNotSupported","CloseError")});f("Set-Service","Name/ServiceName@0< StartupType/StartMode/SM/ST Status DisplayName/DN Description InputObject PassThru?",async e=>{for(let t of M(e,"Name",_e(e),Be(e)))if(e.may(`${t.disp} (${t.name})`)){if(!e.who.admin){e.fail(`Service '${t.disp} (${t.name})' cannot be configured due to the following error: Access is denied`,"CouldNotSetService","PermissionDenied","System.ServiceProcess.ServiceController","ServiceCommandException");continue}if(e.p.StartupType!==void 0){let s=["Automatic","Manual","Disabled","AutomaticDelayedStart"].find(n=>n.toLowerCase()===m(e.p.StartupType).toLowerCase());if(!s)throw N(`Cannot bind parameter 'StartupType'. Cannot convert value "${m(e.p.StartupType)}" to type "System.ServiceProcess.ServiceStartMode". Specify one of the following enumerator names and try again: "Boot,System,Automatic,Manual,Disabled"`,"CannotConvertArgumentNoMessage","InvalidArgument","","ParameterBindingException");e.sys.setStart(t.name,s,e.who)}e.p.DisplayName!==void 0&&(t.disp=m(e.p.DisplayName)),e.p.Description!==void 0&&(t.desc=m(e.p.Description)),/^running$/i.test(m(e.p.Status??""))&&await Ue(e,t),/^stopped$/i.test(m(e.p.Status??""))&&await We(e,t),e.p.PassThru&&e.emit(be(e,t))}},{sum:"change how a service starts",ex:[["Set-Service Spooler -StartupType Disabled","It will not start again, not even by hand"]]});f("New-Service","Name@0! BinaryPathName/Path@1! DisplayName Description StartupType Credential DependsOn[]",e=>{if(!e.who.admin)throw N(`Service '${m(e.p.Name)} (${m(e.p.Name)})' cannot be created due to the following error: Access is denied`,"CouldNotNewService","PermissionDenied",m(e.p.Name),"ServiceCommandException");try{let t=e.sys.newSvc({name:m(e.p.Name),disp:m(e.p.DisplayName??e.p.Name),path:m(e.p.BinaryPathName),desc:m(e.p.Description??""),start:{manual:"Manual",disabled:"Disabled"}[m(e.p.StartupType??"").toLowerCase()]??"Automatic",deps:g(e.p.DependsOn).map(m)},e.who);e.emit(be(e,t))}catch(t){throw t.code==="EXISTS"?N(`Service '${m(e.p.Name)}' cannot be created due to the following error: The specified service already exists`,"CouldNotNewService","PermissionDenied",m(e.p.Name),"ServiceCommandException"):t}},{sum:"install a new service"});var G=(e,t,s={})=>new P(["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/"+e,"CimInstance"],t,s),mt=e=>({SystemDirectory:"C:\\Windows\\system32",Organization:"Harbourline",BuildNumber:"26100",RegisteredUser:"Harbourline IT",SerialNumber:"00330-80000-00000-AA219",Version:"10.0.26100",Caption:"Microsoft Windows 11 "+e.m.edition,OSArchitecture:"64-bit",InstallDate:new Date(e.m.now()-420*ve),LastBootUpTime:new Date(e.m.boot),LocalDateTime:new Date(e.m.now()),CSName:e.m.host,TotalVisibleMemorySize:16464e3,FreePhysicalMemory:8613e3}),Ot={win32_operatingsystem:e=>[G("Win32_OperatingSystem",mt(e))],win32_computersystem:e=>[G("Win32_ComputerSystem",{Name:e.m.host,PrimaryOwnerName:"Harbourline IT",Domain:"WORKGROUP",TotalPhysicalMemory:16859136e3,Model:"Slate 14",Manufacturer:"Lantern Systems",UserName:`${e.m.host}\\${e.m.user}`,PartOfDomain:!1})],win32_bios:()=>[G("Win32_BIOS",{SMBIOSBIOSVersion:"L14.22",Manufacturer:"Lantern Systems",Name:"L14.22",SerialNumber:"LT14-7731",Version:"LANTERN - 22"})],win32_processor:()=>[G("Win32_Processor",{DeviceID:"CPU0",Name:"TIDE 8 mobile, 8 cores",Caption:"Intel64 Family 6",MaxClockSpeed:2400,SocketDesignation:"U3E1",Manufacturer:"Tide",NumberOfCores:8,NumberOfLogicalProcessors:8})],win32_logicaldisk:e=>Object.entries(e.sys.volumes).map(([t,s])=>G("Win32_LogicalDisk",{DeviceID:t+":",DriveType:s.usb?2:3,ProviderName:"",VolumeName:s.label,Size:s.size,FreeSpace:s.size-s.used})),win32_process:e=>e.m.procs.list.map(t=>{let s=e.who.admin||t.user?.toLowerCase().endsWith("\\"+e.who.name);return G("Win32_Process",{ProcessId:t.pid,Name:t.name==="Idle"?"System Idle Process":t.name,HandleCount:90+t.pid*37%900,WorkingSetSize:t.rss*1024,VirtualSize:t.rss*4096,ParentProcessId:t.ppid,CommandLine:s&&t.cmd||null,ExecutablePath:s&&t.path?I(t.path):null,CreationDate:Q(t.t)},{raw:t,methods:{getowner:()=>A({Domain:t.user.split("\\")[0],User:t.user.split("\\")[1]}),terminate:()=>(se(e,t),A({ReturnValue:0}))}})}),win32_service:e=>e.sys.svcs.map(t=>G("Win32_Service",{ProcessId:t.pid??0,Name:t.name,StartMode:{Automatic:"Auto",AutomaticDelayedStart:"Auto"}[t.start]??t.start,State:t.status,Status:"OK",ExitCode:0,PathName:t.path,StartName:t.acct,DisplayName:t.disp,Description:t.desc},{raw:t})),win32_startupcommand:e=>Mt(e).map(t=>G("Win32_StartupCommand",{Name:t.n,Command:t.c,Location:t.l,User:t.u,Caption:t.n})),win32_useraccount:e=>[...e.sys.users.values()].map(t=>G("Win32_UserAccount",{AccountType:512,Caption:`${e.m.host}\\${t.name}`,Domain:e.m.host,SID:t.sid,FullName:t.full,Name:t.name,Disabled:!t.on,LocalAccount:!0})),win32_quickfixengineering:e=>e.sys.hotfix.map(t=>G("Win32_QuickFixEngineering",{Description:t.desc,HotFixID:t.id,InstalledOn:new Date(t.t)})),win32_share:e=>e.sys.shares.map(t=>G("Win32_Share",{Name:t.name,Path:t.path,Description:t.desc})),win32_product:e=>[...e.reg.get("HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall")?.sub.values()??[]].map(t=>G("Win32_Product",{Name:t.vals.get("displayname")?.d,Vendor:t.vals.get("publisher")?.d,Version:t.vals.get("displayversion")?.d}))},Mt=e=>{let t=e.reg,s=[],n="SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run";for(let[o,i]of[["HKLM","Public"],["HKCU",`${e.m.host}\\${e.m.user}`]])for(let r of t.get(`${o}\\${n}`)?.vals.values()??[])s.push({n:r.n,c:m(r.d),l:o==="HKLM"?"HKLM\\"+n:`HKU\\...\\${n}`,u:i});for(let[o,i,r]of[[e.m.home+"/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/Startup",`${e.m.host}\\${e.m.user}`,"Startup"],["/C/ProgramData/Microsoft/Windows/Start Menu/Programs/Startup","Public","Common Startup"]]){let l=e.vfs.tryGet(o);for(let[d,a]of l?.c??[])s.push({n:(a.n??d).replace(/\.\w+$/,""),c:a.link?I(a.link):a.n??d,l:r,u:i})}return s};L["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/Win32_OperatingSystem"]={cols:["SystemDirectory","Organization","BuildNumber","RegisteredUser","SerialNumber","Version"]};L["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/Win32_Process"]={cols:["ProcessId","Name","HandleCount","WorkingSetSize","VirtualSize"]};L["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/Win32_Service"]={cols:["ProcessId","Name","StartMode","State","Status","ExitCode"]};L["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/Win32_LogicalDisk"]={cols:["DeviceID","DriveType","ProviderName","VolumeName","Size","FreeSpace"]};L["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/Win32_ComputerSystem"]={cols:["Name","PrimaryOwnerName","Domain","TotalPhysicalMemory","Model","Manufacturer"]};L["Microsoft.Management.Infrastructure.CimInstance#root/cimv2/Win32_StartupCommand"]={cols:["Command","User","Caption"]};var ct=async e=>{let t=m(e.p.ClassName??/from\s+(\w+)/i.exec(m(e.p.Query??""))?.[1]??""),s=Ot[t.toLowerCase()];if(!s)throw N("Invalid class ","HRESULT 0x80041010","ObjectNotFound",`root\\cimv2:${t}`,"CimException");let n=s(e),o=m(e.p.Filter??/where\s+(.+)$/i.exec(m(e.p.Query??""))?.[1]??"");if(o)for(let i of o.split(/\s+and\s+/i)){let r=/^\s*(\w+)\s*(=|<>|!=|like|>=|<=|>|<)\s*['"]?([^'"]*)['"]?\s*$/i.exec(i);if(!r)throw N("Invalid query ","HRESULT 0x80041017","InvalidArgument","","CimException");n=n.filter(l=>{let d=l.get(r[1]),a=r[3],u=m(d).toLowerCase(),p=a.toLowerCase();switch(r[2].toLowerCase()){case"=":return u===p||typeof d=="boolean"&&String(d)==={0:"false",1:"true"}[p];case"<>":case"!=":return u!==p;case"like":return b(a.replace(/%/g,"*")).test(m(d));case">":return+d>+a;case"<":return+d<+a;case">=":return+d>=+a;default:return+d<=+a}})}n.forEach(i=>e.emit(i)),e.sh.note("cim",t.toLowerCase())};f("Get-CimInstance","ClassName/Class@0 Filter Query Namespace Property[] ComputerName",ct,{al:"gcim",sum:"ask Windows about itself: hardware, system, processes",ex:[["Get-CimInstance Win32_OperatingSystem",""],[`Get-CimInstance Win32_Process -Filter "Name='browser.exe'" | Select-Object ProcessId, CommandLine`,"Shows the command line of each process"]]});f("Get-WmiObject","ClassName/Class@0 Filter Query Namespace Property[] ComputerName",ct,{al:"gwmi",sum:"the older form of Get-CimInstance"});f("Get-ComputerInfo","Property[]@0",e=>{let t=mt(e),s={WindowsProductName:"Windows 11 "+e.m.edition,WindowsVersion:"2009",OSDisplayVersion:"24H2",WindowsInstallDateFromRegistry:t.InstallDate,CsName:e.m.host,CsDomain:"WORKGROUP",CsManufacturer:"Lantern Systems",CsModel:"Slate 14",CsNumberOfLogicalProcessors:8,CsProcessors:"{TIDE 8 mobile, 8 cores}",CsTotalPhysicalMemory:16859136e3,CsUserName:`${e.m.host}\\${e.m.user}`,OsName:t.Caption,OsVersion:t.Version,OsBuildNumber:"26100",OsArchitecture:"64-bit",OsLastBootUpTime:t.LastBootUpTime,OsUptime:new Ae(e.m.now()-e.m.boot),TimeZone:"(UTC) Coordinated Universal Time",BiosSerialNumber:"LT14-7731"},n=e.p.Property&&g(e.p.Property).map(m);e.emit(A(n?Object.fromEntries(Object.entries(s).filter(([o])=>n.some(i=>b(i).test(o)))):s)),e.sh.note("compinfo")},{al:"gin",sum:"one long list about this computer"});f("Get-HotFix","Id/HFID[]@0 Description[]",e=>{let t=Dt(e.sys.hotfix,g(e.p.Id),s=>s.id);if(!t.length&&e.p.Id)throw N("Cannot find the requested hotfix on the 'localhost' computer. Verify the input and run your command again.","GetHotFixNoEntriesFound","ObjectNotFound","","ArgumentException");t.forEach(s=>e.emit(new P("Hotfix",{Source:e.m.host,Description:s.desc,HotFixID:s.id,InstalledBy:"NT AUTHORITY\\SYSTEM",InstalledOn:new Date(s.t)}))),e.sh.note("hotfix")},{sum:"list the installed updates"});L.Hotfix={cols:["Source","Description","HotFixID","InstalledBy",{h:"InstalledOn",f:e=>Y(e.get("InstalledOn"),"M/d/yyyy h:mm:ss tt")}]};f("Get-Volume","DriveLetter[]@0",e=>{for(let[t,s]of Object.entries(e.sys.volumes))(!e.p.DriveLetter||g(e.p.DriveLetter).some(n=>m(n).toUpperCase()===t))&&e.emit(new P("Volume",{DriveLetter:t,FriendlyName:s.label,FileSystemLabel:s.label,FileSystemType:s.fs,FileSystem:s.fs,DriveType:s.usb?"Removable":"Fixed",HealthStatus:"Healthy",OperationalStatus:"OK",SizeRemaining:s.size-s.used,Size:s.size}));e.sh.note("volume")},{sum:"list the drives with their free space"});var rt=e=>e>=1024*ye?(e/ye/1024).toFixed(2)+" TB":(e/ye).toFixed(2)+" GB";L.Volume={cols:["DriveLetter","FriendlyName","FileSystemType","DriveType","HealthStatus","OperationalStatus",{h:"SizeRemaining",f:e=>rt(e.get("SizeRemaining")),r:!0},{h:"Size",f:e=>rt(e.get("Size")),r:!0}]};f("Get-Disk","Number:int@0",e=>e.emit(A({Number:0,"Friendly Name":"Lantern NVMe 256",HealthStatus:"Healthy","Total Size":"238.47 GB"})));for(let[e,t]of[["Restart","restart"],["Stop","off"]])f(e+"-Computer","ComputerName@0 Force?",s=>{s.may("localhost (WS-12)")&&(s.sh.note("shutdown",t),s.sh.write(`In the lab the computer stays on, so your work is safe.
`))});f("Rename-Computer","NewName@0! Restart? Force?",e=>{_(e,"Fail to rename computer 'WS-12' to '"+m(e.p.NewName)+"' due to the following exception: Access is denied."),e.sys.newname=m(e.p.NewName),e.sh.note("renamed",m(e.p.NewName)),e.sh.write(`WARNING: The changes will take effect after you restart the computer WS-12.
`)});f("Get-WindowsOptionalFeature","FeatureName@0 Online?",e=>{_(e,"The requested operation requires elevation.");let t={SMB1Protocol:e.sys.smb1?"Enabled":"Disabled",TelnetClient:"Disabled",MicrosoftWindowsPowerShellV2:"Enabled","Microsoft-Windows-Subsystem-Linux":"Disabled","Containers-DisposableClientVM":"Disabled","Printing-PrintToPDFServices-Features":"Enabled",...e.sys.features};for(let[s,n]of Object.entries(t))(!e.p.FeatureName||b(m(e.p.FeatureName)).test(s))&&e.emit(A({FeatureName:s,State:n}))});for(let[e,t]of[["Enable","Enabled"],["Disable","Disabled"]])f(e+"-WindowsOptionalFeature","FeatureName@0! Online? NoRestart? All? Remove?",s=>{_(s,"The requested operation requires elevation."),(s.sys.features??={})[m(s.p.FeatureName)]=t,/smb1/i.test(m(s.p.FeatureName))&&(s.sys.smb1=t==="Enabled"),s.sh.note("feature",`${m(s.p.FeatureName)}=${t}`),s.emit(A({Path:"",Online:!0,RestartNeeded:!1}))});var pt="Microsoft.PowerShell.Commands.LocalUser",He="Microsoft.PowerShell.Commands.LocalGroup",ft=(e,t)=>new P(pt,{AccountExpires:null,Description:t.desc,Enabled:H(()=>t.on),FullName:t.full,PasswordChangeableDate:Q(t.set),PasswordExpires:t.never||!t.set?null:new Date(t.set+42*ve),UserMayChangePassword:!0,PasswordRequired:t.pw!==null&&t.pw!=="",PasswordLastSet:Q(t.set),LastLogon:Q(t.last),Name:t.name,SID:t.sid,PrincipalSource:"Local",ObjectClass:"User"},{raw:t,str:t.name});L[pt]={cols:["Name","Enabled","Description"]};L[He]={cols:["Name","Description"]};L["Microsoft.PowerShell.Commands.LocalPrincipal"]={cols:["ObjectClass","Name","PrincipalSource"]};var Ve=e=>t=>[...e.sys.users.values()].filter(s=>b(t).test(s.name)||s.sid===t),Te=e=>t=>e.fail(`User ${t} was not found.`,"UserNotFound","ObjectNotFound",t,"UserNotFoundException"),ht=e=>t=>[...e.sys.groups.values()].filter(s=>b(t).test(s.name)||s.sid===t),Pe=e=>t=>e.fail(`Group ${t} was not found.`,"GroupNotFound","ObjectNotFound",t,"GroupNotFoundException"),wt=e=>e instanceof P?e.raw:(()=>{throw N(`Cannot bind parameter 'Password'. Cannot convert the "${m(e)}" value of type "System.String" to type "System.Security.SecureString".`,"CannotConvertArgumentNoMessage","InvalidArgument","","ParameterBindingException")})(),St=e=>{try{return e()}catch(t){throw t.code==="PWPOLICY"?N("Unable to update the password. The value provided for the new password does not meet the length, complexity, or history requirements of the domain.","InvalidPassword","InvalidArgument","","InvalidPasswordException"):t}};f("Get-LocalUser","Name[]@0< SID[]",e=>{(e.p.SID?[...e.sys.users.values()].filter(s=>g(e.p.SID).map(m).includes(s.sid)):e.p.Name===void 0&&!e.input.length?[...e.sys.users.values()].sort((s,n)=>s.name.toLowerCase()<n.name.toLowerCase()?-1:1):M(e,"Name",Ve(e),Te(e))).forEach(s=>e.emit(ft(e,s))),e.sh.note("users")},{al:"glu",sum:"list the accounts on this computer",ex:[["Get-LocalUser",""],["Get-LocalUser mary | Format-List *","Everything about one account"]]});f("New-LocalUser","Name@0! Password FullName Description NoPassword? PasswordNeverExpires? AccountNeverExpires? Disabled? UserMayNotChangePassword?",async e=>{_(e);let t=m(e.p.Name);if(e.sys.user(t))throw N(`User ${t} already exists.`,"UserExists","ResourceExists",t,"UserExistsException");e.p.Password===void 0&&!e.p.NoPassword&&(e.p.Password={raw:await e.term.ask("Password: ",{secret:!0}),__proto__:P.prototype});let s=e.p.NoPassword?"":wt(e.p.Password);if(s!==""&&St(()=>e.sys.pwCheck(s)),!e.may(t))return;let n=Re(e,t,s,{full:m(e.p.FullName??""),desc:m(e.p.Description??""),on:!e.p.Disabled,never:e.p.PasswordNeverExpires});e.emit(ft(e,n))},{al:"nlu",sum:"create an account",ex:[["$p = Read-Host -AsSecureString; New-LocalUser lily -Password $p -FullName 'Lily Bright'","The password is typed, not written into the command"]]});f("Set-LocalUser","Name@0<! Password FullName Description PasswordNeverExpires:bool AccountExpires UserMayChangePassword:bool",e=>{_(e);for(let t of M(e,"Name",Ve(e),Te(e)))e.may(t.name)&&(e.p.Password!==void 0&&St(()=>Oe(e,t,wt(e.p.Password))),e.p.FullName!==void 0&&(t.full=m(e.p.FullName)),e.p.Description!==void 0&&(t.desc=m(e.p.Description)),e.p.PasswordNeverExpires!==void 0&&(t.never=X(e.p.PasswordNeverExpires)),e.sh.note("user-set",t.name))},{al:"slu",sum:"change an account"});f("Rename-LocalUser","Name@0! NewName@1!",e=>{_(e);let t=e.sys.user(m(e.p.Name));if(!t)return Te(e)(m(e.p.Name));e.sys.users.delete(t.name.toLowerCase());for(let s of e.sys.groups.values())s.members=s.members.map(n=>n.toLowerCase()===t.name.toLowerCase()?m(e.p.NewName):n);t.name=m(e.p.NewName),e.sys.users.set(t.name.toLowerCase(),t)});for(let[e,t,s,n]of[["Remove","rlu",(o,i)=>ke(o,i),"delete an account"],["Disable","dlu",(o,i)=>Se(o,i,!1),"switch an account off, but keep it"],["Enable","elu",(o,i)=>Se(o,i,!0),"switch an account on again"]])f(e+"-LocalUser","Name[]@0< SID InputObject",o=>{_(o);for(let i of M(o,"Name",Ve(o),Te(o)))o.may(i.name)&&s(o,i)},{al:t,sum:n});var Ft=(e,t)=>/\\/.test(t)?new P("Microsoft.PowerShell.Commands.LocalPrincipal",{ObjectClass:e.m.ad?.get(t)?.cls==="user"?"User":"Group",Name:t,PrincipalSource:"ActiveDirectory",SID:e.m.ad?.get(t)?.sid??""},{str:t}):new P("Microsoft.PowerShell.Commands.LocalPrincipal",{ObjectClass:"User",Name:`${e.m.host}\\${t}`,PrincipalSource:"Local",SID:e.sys.user(t)?.sid??""},{str:`${e.m.host}\\${t}`});f("Get-LocalGroup","Name[]@0< SID",e=>{(e.p.Name===void 0&&!e.input.length?[...e.sys.groups.values()].sort((s,n)=>s.name<n.name?-1:1):M(e,"Name",ht(e),Pe(e))).forEach(s=>e.emit(new P(He,{Description:s.desc,Name:s.name,SID:s.sid,PrincipalSource:"Local",ObjectClass:"Group"},{raw:s,str:s.name}))),e.sh.note("groups")},{al:"glg",sum:"list the groups"});f("New-LocalGroup","Name@0! Description",e=>{_(e);let t=m(e.p.Name);if(e.sys.group(t))throw N(`Group ${t} already exists.`,"GroupExists","ResourceExists",t,"GroupExistsException");let s=e.sys.addGroup(t,{desc:m(e.p.Description??"")});e.sh.note("group-new",t),e.emit(new P(He,{Description:s.desc,Name:s.name,SID:s.sid},{raw:s,str:s.name}))},{al:"nlg",sum:"create a group"});f("Remove-LocalGroup","Name[]@0<!",e=>{_(e);for(let t of M(e,"Name",ht(e),Pe(e))){if(t.builtin){e.fail(`Cannot delete the built-in group ${t.name}.`,"InvalidOperation","InvalidOperation");continue}e.may(t.name)&&(e.sys.groups.delete(t.name.toLowerCase()),e.sh.note("group-gone",t.name))}},{sum:"delete a group"});f("Get-LocalGroupMember","Group/Name@0! Member@1",e=>{let t=e.sys.group(m(e.p.Group));if(!t)return Pe(e)(m(e.p.Group));t.members.filter(s=>!e.p.Member||b(m(e.p.Member)).test(s)).forEach(s=>e.emit(Ft(e,s))),e.sh.note("group",t.name)},{al:"glgm",sum:"who is in this group?",ex:[["Get-LocalGroupMember Administrators","The people with full power"]]});for(let[e,t,s,n]of[["Add","algm",!0,"put someone into a group"],["Remove","rlgm",!1,"take someone out of a group"]])f(e+"-LocalGroupMember","Group/Name@0! Member[]@1<!",o=>{let i=o.sys.group(m(o.p.Group));if(!i)return Pe(o)(m(o.p.Group));_(o);for(let r of o.names("Member","Name")){let l=m(r).replace(/^.*\\/,""),d=o.sys.user(l);if(!d){o.fail(`Principal ${m(r)} was not found.`,"PrincipalNotFound","ObjectNotFound",m(r),"PrincipalNotFoundException");continue}let a=i.members.some(u=>u.toLowerCase()===d.name.toLowerCase());if(s===a){o.fail(s?`${m(r)} is already a member of group ${i.name}.`:`Member ${m(r)} was not found in group ${i.name}.`,s?"MemberExists":"MemberNotFound",s?"ResourceExists":"ObjectNotFound",i.name,s?"MemberExistsException":"MemberNotFoundException");continue}o.may(`${i.name} (${m(r)})`)&&Me(o,i,d,s)}},{al:t,sum:n});var Ut=(e,t)=>new P("System.Diagnostics.Eventing.Reader.EventLogRecord",{TimeCreated:new Date(t.t),Id:t.id,LevelDisplayName:Fe[t.lvl],Message:H(()=>e.sys.text(t)),ProviderName:t.prov,LogName:t.log,Level:t.lvl,RecordId:t.rec,MachineName:e.m.host,UserId:null,TaskDisplayName:t.log==="Security"?t.kw:null,KeywordsDisplayNames:t.kw?[t.kw]:[],Properties:Object.values(t.data).map(s=>A({Value:s}))},{raw:t,methods:{toxml:()=>Wt(e,t)}}),Wt=(e,t)=>`<Event xmlns='http://schemas.microsoft.com/win/2004/08/events/event'><System><Provider Name='${t.prov}'/><EventID>${t.id}</EventID><Level>${t.lvl}</Level><TimeCreated SystemTime='${new Date(t.t).toISOString()}'/><EventRecordID>${t.rec}</EventRecordID><Channel>${t.log}</Channel><Computer>${e.m.host}</Computer></System><EventData>${Object.entries(t.data).map(([s,n])=>`<Data Name='${s}'>${n}</Data>`).join("")}</EventData></Event>`;L["System.Diagnostics.Eventing.Reader.EventLogRecord"]={group:e=>e.get("ProviderName"),head:e=>`   ProviderName: ${e.get("ProviderName")}`,cols:[{h:"TimeCreated",f:e=>e.get("TimeCreated")},"Id","LevelDisplayName",{h:"Message",f:e=>m(e.get("Message")).split(`
`)[0]}],fl:["TimeCreated","ProviderName","Id","Message"]};var oe=["Application","Security","Setup","System","Microsoft-Windows-PowerShell/Operational","Microsoft-Windows-TaskScheduler/Operational","Microsoft-Windows-Windows Defender/Operational"],it=e=>N(`There is not an event log on the localhost computer that matches "${e}".`,"NoMatchingLogsFound","ObjectNotFound","localhost","Exception"),jt=e=>{let t=[];for(let i of String(e).matchAll(/EventID\s*=\s*(\d+)/gi))t.push(+i[1]);let s=+(/Level\s*=\s*(\d)/i.exec(e)?.[1]??NaN),n=+(/timediff\([^)]*\)\s*(?:<=|&lt;=)\s*(\d+)/i.exec(e)?.[1]??NaN),o=[...String(e).matchAll(/Data\[@Name\s*=\s*['"](\w+)['"]\]\s*=\s*['"]([^'"]*)['"]/gi)].map(i=>[i[1],i[2]]);return(i,r)=>(!t.length||t.includes(i.id))&&(Number.isNaN(s)||i.lvl===s)&&(Number.isNaN(n)||r-i.t<=n)&&o.every(([l,d])=>m(i.data[l])===d)};f("Get-WinEvent","LogName[]@0 FilterHashtable FilterXPath MaxEvents:int ListLog[] ProviderName[] Oldest? Path[] FilterXml ComputerName",e=>{let t=e.sys;if(e.p.ListLog){let c=oe.filter(w=>g(e.p.ListLog).some(h=>b(m(h)).test(w)));if(!c.length)throw it(m(e.p.ListLog));for(let w of c)e.emit(new P("LogInfo",{LogMode:"Circular",MaximumSizeInBytes:20971520,RecordCount:w==="Security"&&!e.who.admin?null:t.events.filter(h=>h.log===w).length,LogName:w,IsEnabled:!0}));e.sh.note("logs");return}let s=e.p.FilterHashtable,n=g(e.p.LogName??s?.get("LogName")).map(m),o=null,i=null,r=null,l=null,d=g(e.p.ProviderName??s?.get("ProviderName")).map(m),a=[];if(s)for(let c of s.keys()){let w=s.get(c);switch(String(c).toLowerCase()){case"id":o=g(w).map(Number);break;case"level":i=g(w).map(Number);break;case"starttime":r=+Z(w);break;case"endtime":l=+Z(w);break;case"logname":case"providername":case"path":case"keywords":break;default:a.push([String(c),g(w).map(m)])}}if(n.length||(n=d.length?oe:e.p.Path?["Security"]:oe.filter(c=>c!=="Security"||e.who.admin)),n=n.flatMap(c=>{let w=oe.filter(h=>b(c).test(h));if(!w.length)throw it(c);return w}),n.includes("Security")&&!e.who.admin&&!e.who.groups.some(c=>/Event Log Readers/.test(c)))throw N("Attempted to perform an unauthorized operation.","System.UnauthorizedAccessException","NotSpecified","","UnauthorizedAccessException");let u=e.p.FilterXPath&&m(e.p.FilterXPath)!=="*"?jt(m(e.p.FilterXPath)):null,p=t.events.filter(c=>n.includes(c.log)&&(!o||o.includes(c.id))&&(!i||i.includes(c.lvl))&&(r===null||c.t>=r)&&(l===null||c.t<=l)&&(!d.length||d.some(w=>b(w).test(c.prov)))&&(!u||u(c,e.m.now()))&&a.every(([w,h])=>w.toLowerCase()==="data"?Object.values(c.data).some(v=>h.includes(m(v))):Object.entries(c.data).some(([v,y])=>v.toLowerCase()===w.toLowerCase()&&h.includes(m(y)))));if(e.p.Oldest||p.reverse(),e.p.MaxEvents!==void 0&&(p=p.slice(0,e.p.MaxEvents)),!p.length)throw N("No events were found that match the specified selection criteria.","NoMatchingEventsFound","ObjectNotFound","","Exception");p.forEach(c=>e.emit(Ut(e,c))),e.sh.note("winevent",n.join(),(o??[]).join())},{sum:"read the event logs",ex:[["Get-WinEvent -LogName System -MaxEvents 20","The newest 20"],["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625}","Failed sign-ins. Needs administrator rights"]]});L.LogInfo={cols:["LogMode","MaximumSizeInBytes","RecordCount","LogName"]};f("Get-EventLog","LogName@0! Newest:int InstanceId:int[] EntryType[] After:datetime Before:datetime Source[] Message List?",e=>{let t=oe.slice(0,4).find(o=>o.toLowerCase()===m(e.p.LogName).toLowerCase());if(!t)throw N(`The event log '${m(e.p.LogName)}' on computer '.' does not exist.`,"System.InvalidOperationException","NotSpecified","","InvalidOperationException");if(t==="Security"&&!e.who.admin)throw N("Requested registry access is not allowed.","System.Security.SecurityException","NotSpecified","","SecurityException");let s=o=>o.kw?o.kw.replace("Audit ","")+"Audit":{1:"Error",2:"Error",3:"Warning"}[o.lvl]??"Information",n=e.sys.events.filter(o=>o.log===t&&(!e.p.InstanceId||g(e.p.InstanceId).includes(o.id))&&(!e.p.EntryType||g(e.p.EntryType).some(i=>m(i).toLowerCase()===s(o).toLowerCase()))&&(!e.p.After||o.t>+Z(e.p.After))&&(!e.p.Before||o.t<+Z(e.p.Before))&&(!e.p.Source||g(e.p.Source).some(i=>b(m(i)).test(o.prov)))&&(!e.p.Message||b(m(e.p.Message)).test(e.sys.text(o)))).reverse();e.p.Newest&&(n=n.slice(0,e.p.Newest)),n.forEach(o=>e.emit(new P("EventLogEntry",{Index:o.rec,Time:Y(new Date(o.t),"MMM dd HH:mm"),TimeGenerated:new Date(o.t),EntryType:s(o),Source:o.prov.replace("Microsoft-Windows-","").slice(0,24),InstanceId:o.id,EventID:o.id,Message:e.sys.text(o)},{raw:o}))),e.sh.note("winevent",t,"")},{sum:"the older command for event logs"});L.EventLogEntry={cols:["Index","Time","EntryType","Source","InstanceID",{h:"Message",f:e=>m(e.get("Message")).split(`
`)[0]}]};f("Clear-EventLog","LogName[]@0!",e=>{_(e,"Requested registry access is not allowed.");for(let t of g(e.p.LogName)){let s=oe.find(n=>n.toLowerCase()===m(t).toLowerCase());s&&e.may(s)&&(e.sys.clearLog(s,e.who),e.sh.note("log-cleared",s))}},{sum:"empty an event log. This leaves an event of its own"});f("Write-EventLog","LogName@0! Source! EventId:int! Message! EntryType",e=>{e.sys.log(m(e.p.LogName),e.p.EventId,m(e.p.Source),{},{msg:m(e.p.Message),lvl:{error:2,warning:3}[m(e.p.EntryType??"").toLowerCase()]??4})});f("New-EventLog","LogName@0! Source!",e=>_(e));var gt=e=>new P("CimInstance#MSFT_Task"+e.type+"Trigger",{Enabled:!0,StartBoundary:e.t?new Date(e.t).toISOString():"",Schedule:ge(e)},{raw:e,str:"MSFT_Task"+e.type+"Trigger"}),yt=e=>new P("CimInstance#MSFT_TaskExecAction",{Id:"",Arguments:e.args??"",Execute:e.exe,WorkingDirectory:""},{raw:e,str:"MSFT_TaskExecAction"}),Ne=(e,t)=>new P("CimInstance#Root/Microsoft/Windows/TaskScheduler/MSFT_ScheduledTask",{TaskPath:t.path,TaskName:t.name,State:H(()=>t.state),Actions:[yt(t)],Triggers:t.trig.map(gt),Author:t.author,Description:t.desc,Date:new Date(t.made??0).toISOString().slice(0,19),Principal:new P("CimInstance#MSFT_TaskPrincipal2",{UserId:t.user,RunLevel:t.level,LogonType:t.user==="SYSTEM"?"ServiceAccount":"Interactive"},{str:"MSFT_TaskPrincipal2"}),URI:t.path+t.name},{raw:t,str:`MSFT_ScheduledTask (TaskName = "${t.name}", TaskPath = "${t.path}")`});L["CimInstance#Root/Microsoft/Windows/TaskScheduler/MSFT_ScheduledTask"]={group:e=>e.get("TaskPath"),head:()=>"",cols:["TaskPath","TaskName","State"],all:(e,t)=>`
`+Xe(e,[{h:"TaskPath",f:s=>s.get("TaskPath")},{h:"TaskName",f:s=>s.get("TaskName")},{h:"State",f:s=>s.get("State")}],t)+`

`};var at=e=>t=>e.sys.tasks.filter(s=>(e.who.admin||!s.hidden)&&b(t.replace(/^\\/,"")).test(s.name)&&(!e.p.TaskPath||b(m(e.p.TaskPath)).test(s.path))),Gt=()=>e=>{throw N(`No MSFT_ScheduledTask objects found with property 'TaskName' equal to '${e}'.  Verify the value of the property and retry.`,"CmdletizationQuery_NotFound_TaskName","ObjectNotFound",e,"CimJobException")},Ee=e=>e.p.TaskName===void 0&&!e.input.length?at(e)("*"):M(e,"TaskName",at(e),Gt(e));f("Get-ScheduledTask","TaskName[]@0 TaskPath[]@1",e=>{Ee(e).sort((t,s)=>t.path+t.name<s.path+s.name?-1:1).forEach(t=>e.emit(Ne(e,t))),e.sh.note("schtasks",e.p.TaskName?m(e.p.TaskName):"all")},{sum:"list the scheduled tasks",ex:[["Get-ScheduledTask",""],["(Get-ScheduledTask 'Tidebrowser Update').Actions","What the task runs"]]});f("Get-ScheduledTaskInfo","TaskName[]@0 TaskPath",e=>{for(let t of Ee(e))e.emit(A({LastRunTime:Q(t.last),LastTaskResult:t.res,NextRunTime:Q(e.sys.nextRun(t)),NumberOfMissedRuns:0,TaskName:t.name,TaskPath:t.path,PSComputerName:null}))},{sum:"when did it run, and with which result?"});f("Export-ScheduledTask","TaskName@0 TaskPath",e=>{for(let t of Ee(e))e.emit(`<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.2" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <RegistrationInfo>
    <Author>${t.author}</Author>
    <URI>${t.path+t.name}</URI>
  </RegistrationInfo>
  <Triggers>${t.trig.map(ge).join("; ")}</Triggers>
  <Principals>
    <UserId>${t.user}</UserId>
    <RunLevel>${t.level}</RunLevel>
  </Principals>
  <Actions>
    <Exec>
      <Command>${t.exe}</Command>
      <Arguments>${t.args??""}</Arguments>
    </Exec>
  </Actions>
</Task>`);e.sh.note("task-xml")});f("New-ScheduledTaskAction","Execute@0! Argument@1 WorkingDirectory",e=>e.emit(yt({exe:m(e.p.Execute),args:m(e.p.Argument??"")})),{sum:"part 1 of a task: what to run"});var _t=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];f("New-ScheduledTaskTrigger","Once? Daily? Weekly? AtStartup? AtLogOn? At DaysOfWeek[] DaysInterval:int WeeksInterval:int User RepetitionInterval",e=>{let t=e.p.At!==void 0?Z(e.p.At):null,s=t?(t.getUTCHours()*60+t.getUTCMinutes())*6e4:0,n=e.p.RepetitionInterval instanceof Ae?e.p.RepetitionInterval.ms:void 0,o=e.p.Daily?{type:"Daily",at:s,every:e.p.DaysInterval}:e.p.Weekly?{type:"Weekly",at:s,days:g(e.p.DaysOfWeek).map(i=>_t.indexOf(m(i).toLowerCase()))}:e.p.AtStartup?{type:"AtStartup"}:e.p.AtLogOn?{type:"AtLogOn"}:{type:"Once",t:t?+t:e.m.now(),rep:n};if((e.p.Daily||e.p.Weekly||e.p.Once)&&!t)throw N("Cannot process command because of one or more missing mandatory parameters: At.","MissingMandatoryParameter","InvalidArgument","","ParameterBindingException");e.emit(gt(o))},{sum:"part 2 of a task: when to run"});f("New-ScheduledTaskPrincipal","UserId@0! LogonType RunLevel",e=>e.emit(A({UserId:m(e.p.UserId),RunLevel:m(e.p.RunLevel??"Limited"),LogonType:m(e.p.LogonType??"Interactive")})),{sum:"part 3 of a task: as which account"});f("New-ScheduledTaskSettingsSet","Hidden? AllowStartIfOnBatteries? StartWhenAvailable?",e=>e.emit(A({Hidden:!!e.p.Hidden,StartWhenAvailable:!!e.p.StartWhenAvailable})));f("Register-ScheduledTask","TaskName@0! Action[] Trigger[] User Principal Settings Description RunLevel TaskPath Force? Password InputObject",e=>{let t=m(e.p.TaskName);if(e.sys.task(t)&&!e.p.Force)throw N("Cannot create a file when that file already exists.","HRESULT 0x800700b7","ResourceExists","PS_ScheduledTask:Root/Microsoft/...S_ScheduledTask","CimException");if(!e.p.Action)throw N("The task XML is missing a required element or attribute.","HRESULT 0x80041319","NotSpecified","","CimException");let s=m(e.p.User??(e.p.Principal?de(e.p.Principal,"UserId"):e.who.name)).replace(/^NT AUTHORITY\\/i,""),n=m(e.p.RunLevel??(e.p.Principal?de(e.p.Principal,"RunLevel"):"Limited")),o=g(e.p.Trigger).map(l=>l.raw);!e.who.admin&&(/^system$/i.test(s)||/highest/i.test(n)||o.some(l=>/At/.test(l.type)))&&R(e),e.sys.task(t)&&e.sys.tasks.splice(e.sys.tasks.indexOf(e.sys.task(t)),1);let i=g(e.p.Action)[0].raw,r=e.sys.addTask({name:t,path:m(e.p.TaskPath??"\\"),exe:i.exe,args:i.args,trig:o,user:/^system$/i.test(s)?"SYSTEM":s,level:/highest/i.test(n)?"Highest":"Limited",desc:m(e.p.Description??""),hidden:e.p.Settings?X(de(e.p.Settings,"Hidden")):!1},e.who);e.emit(Ne(e,r))},{sum:"save a task with its action and trigger",ex:[[`$a = New-ScheduledTaskAction -Execute powershell -Argument '-File C:\\Scripts\\backup.ps1'
    PS C:\\> $t = New-ScheduledTaskTrigger -Daily -At 6pm
    PS C:\\> Register-ScheduledTask Backup -Action $a -Trigger $t`,"Every evening at six"]]});for(let[e,t,s]of[["Unregister",async(n,o)=>{n.p.Confirm===void 0&&!await ee(n,`Are you sure you want to perform this action?
Performing operation 'Delete' on Target '${o.path+o.name}'.`)||n.sys.delTask(o,n.who)},"delete a task"],["Disable",(n,o)=>{o.state="Disabled",n.sh.note("task-off",o.name),n.emit(Ne(n,o))},"keep a task, but never run it"],["Enable",(n,o)=>{o.state="Ready",n.sh.note("task-on",o.name),n.emit(Ne(n,o))},"let a task run again"],["Start",async(n,o)=>{await n.sys.runTask(o)},"run a task now"],["Stop",()=>{},"end a running task"]])f(e+"-ScheduledTask","TaskName[]@0< TaskPath InputObject",async n=>{for(let o of Ee(n)){if(!n.who.admin&&o.user.toLowerCase()!==n.who.name.toLowerCase()&&R(n),e==="Start"&&o.state==="Disabled")throw N("The task is disabled.","HRESULT 0x80041326","NotSpecified",o.name,"CimException");n.may(o.path+o.name)&&await t(n,o)}},{sum:s});var re=(e,t="InterfaceAlias")=>e.sys.net.ifs.filter(s=>(e.p[t]===void 0||g(e.p[t]).some(n=>b(m(n)).test(s.name)))&&(e.p.InterfaceIndex===void 0||g(e.p.InterfaceIndex).includes(s.idx)));f("Get-NetIPAddress","IPAddress[]@0 InterfaceAlias[] InterfaceIndex:int[] AddressFamily",e=>{let t=re(e).filter(s=>s.ip&&s.up).map(s=>({IPAddress:s.ip,InterfaceIndex:s.idx,InterfaceAlias:s.name,AddressFamily:"IPv4",Type:"Unicast",PrefixLength:s.plen,PrefixOrigin:s.dhcp?"Dhcp":"Manual",SuffixOrigin:s.dhcp?"Dhcp":"Manual",AddressState:"Preferred"}));!e.p.InterfaceAlias&&!e.p.InterfaceIndex&&t.push({IPAddress:"127.0.0.1",InterfaceIndex:1,InterfaceAlias:"Loopback Pseudo-Interface 1",AddressFamily:"IPv4",Type:"Unicast",PrefixLength:8,PrefixOrigin:"WellKnown",SuffixOrigin:"WellKnown",AddressState:"Preferred"}),/v6/i.test(m(e.p.AddressFamily??""))||t.filter(s=>!e.p.IPAddress||g(e.p.IPAddress).some(n=>b(m(n)).test(s.IPAddress))).forEach(s=>e.emit(A(s))),e.sh.note("netip")},{sum:"the addresses of this computer"});f("Get-NetIPConfiguration","InterfaceAlias[]@0 All? Detailed?",e=>{for(let t of re(e).filter(s=>s.up||e.p.All))e.emit(A({InterfaceAlias:t.name,InterfaceIndex:t.idx,InterfaceDescription:t.desc,NetProfileName:"harbourline.lab",IPv4Address:t.ip,IPv4DefaultGateway:t.gw,DNSServer:(t.dns??[]).join(", ")}));e.sh.note("netip")},{al:"gip",sum:"address, gateway and DNS server in one view"});f("Get-NetAdapter","Name[]@0 Physical?",e=>{for(let t of re(e,"Name"))e.emit(new P("NetAdapter",{Name:t.name,InterfaceDescription:t.desc,ifIndex:t.idx,Status:t.off?"Disabled":t.up?"Up":"Disconnected",MacAddress:t.mac,LinkSpeed:t.up?t.speed:"0 bps"},{raw:t}))},{sum:"list the network adapters"});L.NetAdapter={cols:["Name","InterfaceDescription","ifIndex","Status","MacAddress","LinkSpeed"]};for(let[e,t]of[["Disable",!0],["Enable",!1]])f(e+"-NetAdapter","Name[]@0!",async s=>{R(s);for(let n of re(s,"Name"))s.may(n.name)&&(t&&s.p.Confirm===void 0&&!await ee(s,`Are you sure you want to perform this action?
${e}-NetAdapter '${n.name}'`)||(n.off=t,n.up=!t&&!/Wi/.test(n.name),s.sh.note("adapter",`${n.name}=${t?"off":"on"}`)))});var Bt=(e,t)=>new P("NetTCPConnection",{LocalAddress:t.laddr,LocalPort:t.lport,RemoteAddress:t.raddr,RemotePort:t.rport,State:t.state,AppliedSetting:t.state==="Listen"?"":"Internet",OwningProcess:t.pid,CreationTime:new Date(e.m.login)},{raw:t});L.NetTCPConnection={cols:["LocalAddress",{h:"LocalPort",f:e=>String(e.get("LocalPort"))},"RemoteAddress",{h:"RemotePort",f:e=>String(e.get("RemotePort"))},"State","AppliedSetting","OwningProcess"]};f("Get-NetTCPConnection","LocalAddress[]@0 LocalPort:int[] RemoteAddress[] RemotePort:int[] State[] OwningProcess:int[]",e=>{let t=e.sys.net.conns.filter(s=>(!e.p.LocalPort||g(e.p.LocalPort).includes(s.lport))&&(!e.p.RemotePort||g(e.p.RemotePort).includes(s.rport))&&(!e.p.State||g(e.p.State).some(n=>m(n).toLowerCase()===s.state.toLowerCase()))&&(!e.p.OwningProcess||g(e.p.OwningProcess).includes(s.pid))&&(!e.p.RemoteAddress||g(e.p.RemoteAddress).map(m).includes(s.raddr))&&(!e.p.LocalAddress||g(e.p.LocalAddress).map(m).includes(s.laddr)));if(!t.length)throw N("No matching MSFT_NetTCPConnection objects found by CIM query for instances of the ROOT/StandardCimv2/MSFT_NetTCPConnection class on the CIM server. Verify query parameters and retry.","CmdletizationQuery_NotFound","ObjectNotFound","MSFT_NetTCPConnection","CimJobException");t.forEach(s=>e.emit(Bt(e,s))),e.sh.note("netstat","ps")},{sum:"connections and listening ports, with the process",ex:[["Get-NetTCPConnection -State Listen","Which ports wait for visitors?"],["Get-Process -Id (Get-NetTCPConnection -LocalPort 445).OwningProcess","Which program is behind a port?"]]});f("Get-NetUDPEndpoint","LocalPort:int[]",e=>e.emit(A({LocalAddress:"0.0.0.0",LocalPort:5353,OwningProcess:1236})));f("Get-NetRoute","DestinationPrefix[]@0",e=>{let t=e.sys.net.ifs[0];for(let[s,n,o]of[["0.0.0.0/0",t.gw,25],["10.20.4.0/24","0.0.0.0",256],["127.0.0.0/8","0.0.0.0",256]])(!e.p.DestinationPrefix||g(e.p.DestinationPrefix).some(i=>b(m(i)).test(s)))&&e.emit(A({ifIndex:s.startsWith("127")?1:t.idx,DestinationPrefix:s,NextHop:n,RouteMetric:o}))},{sum:"the routing table"});f("Get-NetNeighbor","IPAddress[]@0",e=>e.sys.net.arp.forEach(([t,s])=>e.emit(A({ifIndex:5,IPAddress:t,LinkLayerAddress:s.toUpperCase(),State:"Reachable"}))),{sum:"the neighbours: IP address and hardware address"});f("Get-DnsClientServerAddress","InterfaceAlias[]@0 InterfaceIndex:int[] AddressFamily",e=>re(e).forEach(t=>e.emit(new P("DnsServer",{InterfaceAlias:t.name,InterfaceIndex:t.idx,AddressFamily:"IPv4",ServerAddresses:t.dns??[]}))),{sum:"which DNS server does each adapter ask?"});L.DnsServer={cols:["InterfaceAlias","InterfaceIndex","AddressFamily","ServerAddresses"]};f("Set-DnsClientServerAddress","InterfaceAlias[]@0 InterfaceIndex:int[] ServerAddresses[] ResetServerAddresses?",e=>{R(e);let t=re(e);if(!t.length)throw N("No matching MSFT_DNSClientServerAddress objects found.","CmdletizationQuery_NotFound_InterfaceAlias","ObjectNotFound","","CimJobException");for(let s of t)s.dns=e.p.ResetServerAddresses?[e.sys.gooddns??"10.20.4.2"]:g(e.p.ServerAddresses).flatMap(n=>m(n).split(/,\s*/)),e.sh.note("dns-set",s.dns.join())},{sum:"choose the DNS server"});f("Clear-DnsClientCache","",e=>{e.sys.net.cache=[],e.sh.note("flushdns")},{sum:"forget the remembered names"});f("Get-DnsClientCache","Entry[]@0",e=>e.sys.net.cache.forEach(t=>e.emit(A({Entry:t.n,RecordName:t.n,RecordType:"A",Data:t.a}))));f("Resolve-DnsName","Name@0<! Type Server",e=>{let t=m(e.p.Name??e.input[0]);if(e.sys.dnsOk&&!e.sys.dnsOk()&&m(e.p.Server??"")!==e.sys.gooddns)throw N(`${t} : This operation returned because the timeout period expired`,"ERROR_TIMEOUT","OperationTimeout",t,"Win32Exception");let s=e.sys.net.dns,n=s[t.toLowerCase()]?t:t+".harbourline.lab",o=s[n.toLowerCase()];if(!o)throw N(`${t} : DNS name does not exist`,"DNS_ERROR_RCODE_NAME_ERROR","ResourceUnavailable",t,"Win32Exception");e.emit(new P("DnsRecord",{Name:n,Type:"A",TTL:3600,Section:"Answer",IPAddress:o})),e.sh.note("dns",t)},{sum:"turn a name into an address"});L.DnsRecord={cols:["Name","Type","TTL","Section","IPAddress"]};f("Test-Connection","ComputerName/IPAddress[]@0<! Count:int Quiet? Delay:int",async e=>{let t=!0;for(let s of e.names("ComputerName")){let n=e.sys.resolve(m(s)),o=n&&(/^127/.test(n)||n===e.sys.net.ifs[0].ip||e.sys.net.hosts[n]);if(e.sh.note("ping",m(s)),!o){t=!1,e.p.Quiet||e.fail(`Testing connection to computer '${m(s)}' failed: ${n?"Error due to lack of resources":"No such host is known"}`,"TestConnectionException","ResourceUnavailable",m(s),"PingException");continue}if(!e.p.Quiet)for(let i=0;i<(e.p.Count??4);i++)i&&await e.wait(200),e.emit(new P("Ping",{Source:e.m.host,Destination:m(s),IPV4Address:n,IPV6Address:null,Bytes:32,"Time(ms)":e.sys.net.hosts[n]?.far?21+i:1}))}e.p.Quiet&&e.emit(t)},{sum:"ping, as objects",ex:[["Test-Connection files01 -Quiet","Only True or False"]]});L.Ping={cols:["Source","Destination","IPV4Address","IPV6Address","Bytes","Time(ms)"]};f("Test-NetConnection","ComputerName/RemoteAddress@0< Port/RemotePort:int CommonTCPPort@1 InformationLevel TraceRoute?",async e=>{let t=m(e.p.ComputerName??e.input[0]??"example.com"),s=e.p.Port??{http:80,rdp:3389,smb:445,winrm:5985}[m(e.p.CommonTCPPort??"").toLowerCase()],n=e.sys.resolve(t);if(await e.wait(250),!n){e.sh.write(`WARNING: Name resolution of ${t} failed
`),e.emit(A({ComputerName:t,RemoteAddress:null,InterfaceAlias:"",SourceAddress:null,PingSucceeded:!1}));return}let o={ComputerName:t,RemoteAddress:n},i=e.sys.net.ifs[0],r=!!e.sys.net.hosts[n]||/^127/.test(n)||n===i.ip;if(s){let l=e.sys.portOpen(n,s)&&!e.sys.blockedOut(n,s);l||e.sh.write(`WARNING: TCP connect to (${n} : ${s}) failed
`),Object.assign(o,{RemotePort:s,InterfaceAlias:i.name,SourceAddress:i.ip},l?{}:{PingSucceeded:r,"PingReplyDetails (RTT)":"1 ms"},{TcpTestSucceeded:l})}else Object.assign(o,{InterfaceAlias:i.name,SourceAddress:i.ip,PingSucceeded:r,"PingReplyDetails (RTT)":e.sys.net.hosts[n]?.far?"21 ms":"1 ms"});/quiet/i.test(m(e.p.InformationLevel??""))?e.emit(s?o.TcpTestSucceeded:r):e.emit(A(o)),e.sh.note("tnc",t,s??0)},{al:"tnc",sum:"can I reach this computer, and this port?",ex:[["Test-NetConnection files01 -Port 445","Is file sharing reachable?"]]});var vt=async e=>{let t=m(e.p.Uri),s=/^\w+:/.test(t)?t:"http://"+t,n=await e.m.web(s,e.sh).catch(o=>{throw N(o.message,(/404/.test(o.message),"WebCmdletWebResponseException"),"InvalidOperation","(System.Net.HttpWebRequest:HttpWebRequest)","WebException")});if(e.sh.note("web",s),e.p.OutFile){let o=e.sh.fs(m(e.p.OutFile)),i=e.vfs.write(o,n.body,e.who);return i&&(i.ads={}),e.sh.note("wrote",o),null}return n.body};f("Invoke-WebRequest","Uri@0! OutFile UseBasicParsing? Method Headers Body",async e=>{let t=await vt(e);t!==null&&e.emit(new P("BasicHtmlWebResponseObject",{StatusCode:200,StatusDescription:"OK",Content:t,RawContentLength:t.length,Headers:new ze([["Server","nginx"],["Content-Length",t.length]])}))},{al:"iwr wget curl",sum:"fetch a web page or file"});f("Invoke-RestMethod","Uri@0! OutFile Method Headers Body",async e=>{let t=await vt(e);if(t!==null)try{let{fromJ:s}=await import("./base.MSFV4ROA.js");e.emit(s(JSON.parse(t)))}catch{e.emit(t)}},{al:"irm",sum:"fetch data from a web service"});var je={Name:"harbourline.lab",InterfaceAlias:"Ethernet",InterfaceIndex:5},Nt=e=>{for(let t of Object.keys(je))for(let s of[e.p[t]??[]].flat())if(!b(m(s)).test(String(je[t])))return e.fail(`No MSFT_NetConnectionProfile objects found with property '${t}' equal to '${m(s)}'.  Verify the value of the property and retry.`,`CmdletizationQuery_NotFound_${t}`,"ObjectNotFound",m(s),"CimJobException"),!1;return!0};f("Get-NetConnectionProfile","Name[] InterfaceAlias[] InterfaceIndex[]",e=>{Nt(e)&&e.emit(A({...je,NetworkCategory:e.sys.net.cat??"Private",IPv4Connectivity:"Internet"}))});f("Set-NetConnectionProfile","Name[] InterfaceAlias[] InterfaceIndex[] NetworkCategory! InputObject",e=>{let t=["Public","Private","DomainAuthenticated"],s=m(e.p.NetworkCategory),n=t.find(o=>o.toLowerCase()===s.toLowerCase());if(!n)throw N(`Cannot bind parameter 'NetworkCategory'. Cannot convert value "${s}" to type "Microsoft.PowerShell.Cmdletization.GeneratedTypes.NetConnectionProfile.NetworkCategory". Error: "Unable to match the identifier name ${s} to a valid enumerator name. Specify one of the following enumerator names and try again: ${t.join(", ")}"`,"CannotConvertArgumentNoMessage","InvalidArgument","","ParameterBindingException");if(R(e),!!Nt(e)){if(n==="DomainAuthenticated")throw N("Unable to set NetworkCategory to 'DomainAuthenticated'. This NetworkCategory type will be set automatically when authenticated to a domain network. ","MI RESULT 1","PermissionDenied","MSFT_NetConnectionProfile","CimException");e.sys.net.cat=n,e.sh.note("netcat",n)}});f("Get-NetFirewallProfile","Name/Profile[]@0 All?",e=>{for(let[t,s]of Object.entries(e.sys.fw.profiles))(!e.p.Name||g(e.p.Name).some(n=>b(m(n)).test(t)))&&e.emit(new P("FwProfile",{Name:t,Enabled:s,DefaultInboundAction:"NotConfigured",DefaultOutboundAction:"NotConfigured",LogAllowed:!1,LogBlocked:!1,LogFileName:"%systemroot%\\system32\\LogFiles\\Firewall\\pfirewall.log"},{raw:t}));e.sh.note("fw-profiles")},{sum:"is the firewall on?"});L.FwProfile={list:["Name","Enabled","DefaultInboundAction","DefaultOutboundAction","LogAllowed","LogBlocked"]};f("Set-NetFirewallProfile","Name/Profile[]@0 Enabled All? DefaultInboundAction DefaultOutboundAction LogBlocked LogAllowed",e=>{R(e);for(let t of Object.keys(e.sys.fw.profiles))(e.p.All||!e.p.Name&&!e.input.length||e.input.some(s=>s?.raw===t)||g(e.p.Name).some(s=>m(s).split(",").some(n=>n.trim().toLowerCase()===t.toLowerCase())))&&e.p.Enabled!==void 0&&(e.sys.fw.profiles[t]=e.p.Enabled===!0||/^true$/i.test(m(e.p.Enabled)));e.sh.note("fw-profile")},{sum:"switch the firewall on or off"});var Ct=(e,t)=>new P("FwRule",{Name:t.name,DisplayName:t.disp,Description:t.desc??"",DisplayGroup:t.group,Group:t.group,Enabled:H(()=>t.on?"True":"False"),Profile:t.profile,Platform:"{}",Direction:t.dir,Action:t.act,EdgeTraversalPolicy:"Block",PrimaryStatus:"OK",Status:"The rule was parsed successfully from the store. (65536)"},{raw:t});L.FwRule={list:["Name","DisplayName","Description","DisplayGroup","Enabled","Profile","Direction","Action"]};var lt=e=>t=>e.fail(`No MSFT_NetFirewallRule objects found with property 'DisplayName' equal to '${t}'.  Verify the value of the property and retry.`,"CmdletizationQuery_NotFound_DisplayName","ObjectNotFound",t,"CimJobException"),qe=e=>{let t=e.sys.fw.rules,s;return e.p.DisplayName!==void 0?s=M(e,"DisplayName",n=>t.filter(o=>b(n).test(o.disp)),lt(e)):e.p.Name!==void 0?s=M(e,"Name",n=>t.filter(o=>b(n).test(o.name)),lt(e)):e.p.DisplayGroup!==void 0?s=t.filter(n=>g(e.p.DisplayGroup).some(o=>b(m(o)).test(n.group))):e.input.length?s=e.input.map(n=>n?.raw).filter(Boolean):s=[...t],s};f("Get-NetFirewallRule","Name[]@0 DisplayName[] DisplayGroup[] Enabled Direction Action All?",e=>{qe(e).filter(t=>(e.p.Enabled===void 0||/^true$/i.test(m(e.p.Enabled))===t.on)&&(!e.p.Direction||m(e.p.Direction).toLowerCase()===t.dir.toLowerCase())&&(!e.p.Action||m(e.p.Action).toLowerCase()===t.act.toLowerCase())).forEach(t=>e.emit(Ct(e,t))),e.sh.note("fw-rules")},{sum:"list the firewall rules",ex:[["Get-NetFirewallRule -Enabled True -Direction Inbound | Format-Table DisplayName, Action",""]]});f("Get-NetFirewallPortFilter","AssociatedNetFirewallRule",e=>{for(let t of e.input.length?e.input.map(s=>s?.raw):g(e.p.AssociatedNetFirewallRule).map(s=>s.raw))t&&e.emit(A({Protocol:t.proto,LocalPort:t.lport,RemotePort:t.rport,IcmpType:"Any",DynamicTarget:"Any"}))},{sum:"which port belongs to this rule?"});f("Get-NetFirewallApplicationFilter","AssociatedNetFirewallRule",e=>{for(let t of e.input)t?.raw&&e.emit(A({Program:t.raw.prog,Package:null}))});f("Get-NetFirewallAddressFilter","AssociatedNetFirewallRule",e=>{for(let t of e.input)t?.raw&&e.emit(A({LocalAddress:"Any",RemoteAddress:t.raw.raddr}))});var Ce=(e,t)=>t.find(s=>s.toLowerCase()===m(e).toLowerCase())??t[0];f("New-NetFirewallRule","DisplayName! Name Description Direction Action Protocol LocalPort[] RemotePort[] RemoteAddress[] Program Profile Enabled Group",e=>{if(R(e),(e.p.LocalPort||e.p.RemotePort)&&!e.p.Protocol)throw N("The port is invalid when the protocol is Any. Specify a protocol, for example TCP.","HRESULT 0x80070057","InvalidArgument","MSFT_NetFirewallRule","CimException");let t={name:m(e.p.Name??"{"+(e.sys.rec*7919).toString(16).padStart(8,"0")+"-51aa-4c0e-9d11-0b7e1f2a6c10}"),disp:m(e.p.DisplayName),desc:m(e.p.Description??""),dir:Ce(e.p.Direction??"Inbound",["Inbound","Outbound"]),act:Ce(e.p.Action??"Allow",["Allow","Block"]),on:!/^false$/i.test(m(e.p.Enabled??"True")),proto:m(e.p.Protocol??"Any").toUpperCase(),lport:g(e.p.LocalPort).map(m).join(",")||"Any",rport:g(e.p.RemotePort).map(m).join(",")||"Any",raddr:g(e.p.RemoteAddress).map(m).join(",")||"Any",prog:m(e.p.Program??"Any"),group:m(e.p.Group??""),profile:m(e.p.Profile??"Any")};e.sys.fw.rules.push(t),e.sh.note("fw-rule",t.disp),e.emit(Ct(e,t))},{sum:"add a firewall rule",ex:[["New-NetFirewallRule -DisplayName 'Block Telnet' -Direction Outbound -Protocol TCP -RemotePort 23 -Action Block",""]]});for(let[e,t,s]of[["Remove",(n,o)=>{n.sys.fw.rules.splice(n.sys.fw.rules.indexOf(o),1),n.sh.note("fw-gone",o.disp)},"delete a rule"],["Enable",(n,o)=>{o.on=!0,n.sh.note("fw-on",o.disp)},"switch a rule on"],["Disable",(n,o)=>{o.on=!1,n.sh.note("fw-off",o.disp)},"switch a rule off"]])f(e+"-NetFirewallRule","Name[]@0 DisplayName[] DisplayGroup[] InputObject",n=>{R(n);for(let o of qe(n))n.may(o.disp)&&t(n,o)},{sum:s});f("Set-NetFirewallRule","Name[]@0 DisplayName[] Enabled Action Direction Profile RemoteAddress[] LocalPort[]",e=>{R(e);for(let t of qe(e))e.p.Enabled!==void 0&&(t.on=/^true$/i.test(m(e.p.Enabled))),e.p.Action&&(t.act=Ce(e.p.Action,["Allow","Block"])),e.p.Profile&&(t.profile=m(e.p.Profile)),e.p.RemoteAddress&&(t.raddr=g(e.p.RemoteAddress).map(m).join(",")),e.p.LocalPort&&(t.lport=g(e.p.LocalPort).map(m).join(",")),e.sh.note("fw-rule",t.disp)},{sum:"change a rule"});var bt=e=>new P("SmbShare",{Name:e.name,ScopeName:"*",Path:e.path,Description:e.desc,EncryptData:!!e.enc},{raw:e,str:e.name});L.SmbShare={cols:["Name","ScopeName","Path","Description"]};var me=e=>t=>e.sys.shares.filter(s=>b(t).test(s.name)),ce=e=>t=>e.fail(`No MSFT_SMBShare objects found with property 'Name' equal to '${t}'.  Verify the value of the property and retry.`,"CmdletizationQuery_NotFound_Name","ObjectNotFound",t,"CimJobException"),Ke=(e,t,s)=>new P("SmbAccess",{Name:t.name,ScopeName:"*",AccountName:s[0],AccessControlType:s[1],AccessRight:s[2]});L.SmbAccess={cols:["Name","ScopeName","AccountName","AccessControlType","AccessRight"]};f("Get-SmbShare","Name[]@0< Special:bool",e=>{(e.p.Name===void 0&&!e.input.length?[...e.sys.shares].sort((t,s)=>t.name<s.name?-1:1):M(e,"Name",me(e),ce(e))).forEach(t=>e.emit(bt(t))),e.sh.note("shares")},{sum:"which folders does this computer share?"});f("New-SmbShare","Name@0! Path@1! Description FullAccess[] ChangeAccess[] ReadAccess[] NoAccess[] Temporary?",e=>{if(R(e),e.sys.shares.some(n=>n.name.toLowerCase()===m(e.p.Name).toLowerCase()))throw N("The name has already been shared.","Windows System Error 2118","NotSpecified","MSFT_SMBShare","CimException");if(e.vfs.tryGet(e.sh.fs(m(e.p.Path)))?.t!=="d")throw N("The system cannot find the file specified.","Windows System Error 2","ObjectNotFound","MSFT_SMBShare","CimException");let t=[];for(let[n,o]of[["FullAccess","Full"],["ChangeAccess","Change"],["ReadAccess","Read"]])for(let i of g(e.p[n])){let r=e.m.principal(m(i));if(!r)throw N("No mapping between account names and security IDs was done.","Windows System Error 1332","NotSpecified","MSFT_SMBShare","CimException");t.push([r,"Allow",o])}for(let n of g(e.p.NoAccess))t.push([e.m.principal(m(n))??m(n),"Deny","Full"]);let s={name:m(e.p.Name),path:I(e.sh.fs(m(e.p.Path))),desc:m(e.p.Description??""),acl:t.length?t:[["Everyone","Allow","Read"]]};e.sys.shares.push(s),e.sh.note("share-new",s.name),e.emit(bt(s))},{sum:"share a folder"});f("Remove-SmbShare","Name[]@0<! Force?",async e=>{R(e);for(let t of M(e,"Name",me(e),ce(e)))e.may(t.name)&&(!e.p.Force&&e.p.Confirm===void 0&&!await ee(e,`Are you sure you want to perform this action?
Performing operation 'Remove-Share' on Target '*,${t.name}'.`)||(e.sys.shares.splice(e.sys.shares.indexOf(t),1),e.sh.note("share-gone",t.name)))},{sum:"stop sharing a folder. The files stay"});f("Get-SmbShareAccess","Name[]@0<!",e=>{for(let t of M(e,"Name",me(e),ce(e)))t.acl.forEach(s=>e.emit(Ke(e,t,s)));e.sh.note("share-acl")},{sum:"who may use this share?"});f("Grant-SmbShareAccess","Name@0! AccountName[]! AccessRight! Force?",e=>{R(e);for(let t of M(e,"Name",me(e),ce(e))){for(let s of g(e.p.AccountName)){let n=e.m.principal(m(s));if(!n)throw N("No mapping between account names and security IDs was done.","Windows System Error 1332","NotSpecified","MSFT_SMBShare","CimException");t.acl=t.acl.filter(o=>o[0]!==n||o[1]==="Deny"),t.acl.push([n,"Allow",Ce(e.p.AccessRight,["Read","Change","Full"])])}t.acl.forEach(s=>e.emit(Ke(e,t,s))),e.sh.note("share-access",t.name)}},{sum:"let someone use a share"});for(let[e,t]of[["Revoke",0],["Block",1],["Unblock",2]])f(e+"-SmbShareAccess","Name@0! AccountName[]! Force?",s=>{R(s);for(let n of M(s,"Name",me(s),ce(s))){for(let o of g(s.p.AccountName)){let i=s.m.principal(m(o))??m(o);n.acl=n.acl.filter(r=>r[0]!==i||(t===0?r[1]==="Deny":t===2?r[1]!=="Deny":!0)),t===1&&n.acl.push([i,"Deny","Full"])}n.acl.forEach(o=>s.emit(Ke(s,n,o))),s.sh.note("share-access",n.name)}});f("Get-SmbSession","",e=>{R(e),(e.sys.sessions??[]).forEach(t=>e.emit(A(t)))});f("Get-SmbMapping","",e=>e.emit(A({Status:"OK","Local Path":"S:","Remote Path":"\\\\files01\\share"})));f("Get-SmbServerConfiguration","",e=>{R(e),e.emit(new P("SmbCfg",{EnableSMB1Protocol:!!e.sys.smb1,EnableSMB2Protocol:!0,RequireSecuritySignature:!!e.sys.smbsign,EnableSecuritySignature:!0,EncryptData:!1,AutoShareWorkstation:!0}))});L.SmbCfg={list:null};f("Set-SmbServerConfiguration","EnableSMB1Protocol:bool RequireSecuritySignature:bool EncryptData:bool Force?",e=>{R(e),e.p.EnableSMB1Protocol!==void 0&&(e.sys.smb1=X(e.p.EnableSMB1Protocol)),e.p.RequireSecuritySignature!==void 0&&(e.sys.smbsign=X(e.p.RequireSecuritySignature)),e.sh.note("smbcfg")});f("Get-MpComputerStatus","",e=>{let t=e.sys.def;e.emit(A({AMServiceEnabled:!0,AMRunningMode:t.rt?"Normal":"Passive",AntispywareEnabled:t.av,AntivirusEnabled:t.av,AntivirusSignatureAge:t.sig,AntivirusSignatureLastUpdated:new Date(e.m.now()-t.sig*ve),AntivirusSignatureVersion:t.ver,BehaviorMonitorEnabled:t.rt,IsTamperProtected:t.tamper,QuickScanAge:t.scan?0:3,QuickScanEndTime:new Date(t.scan??e.m.now()-3*ve),RealTimeProtectionEnabled:t.rt})),e.sh.note("mp-status")},{sum:"is the virus protection on and up to date?"});f("Get-MpPreference","",e=>{let t=e.sys.def,s=e.who.admin?null:["N/A: Must be an administrator to view exclusions"];e.emit(A({DisableRealtimeMonitoring:!t.rt,ExclusionExtension:s??(t.excExt.length?t.excExt:null),ExclusionPath:s??(t.exc.length?t.exc:null),ExclusionProcess:s??null,MAPSReporting:t.cloud?2:0,PUAProtection:t.pua?1:0,ScanScheduleQuickScanTime:"03:00:00",EnableControlledFolderAccess:t.cfa?1:0,SubmitSamplesConsent:1})),e.sh.note("mp-pref")},{sum:"the settings of Defender, with the exclusions"});var Ye=e=>{if(!e.who.admin)throw N("Operation failed with the following error: 0x80070005. Operation: MpPreference. You don't have enough permissions to perform the requested operation.","HRESULT 0x80070005","PermissionDenied","MSFT_MpPreference","CimException")};f("Set-MpPreference","DisableRealtimeMonitoring:bool PUAProtection EnableControlledFolderAccess MAPSReporting ExclusionPath[] SubmitSamplesConsent",e=>{Ye(e);let t=e.sys.def;if(e.p.DisableRealtimeMonitoring!==void 0){let s=X(e.p.DisableRealtimeMonitoring);if(s&&t.tamper){e.sh.note("tamper-blocked");return}t.rt=!s,e.sys.log("Microsoft-Windows-Windows Defender/Operational",s?5001:5e3,"Microsoft-Windows-Windows Defender",{},{lvl:4,msg:`Microsoft Defender Antivirus Real-time Protection scanning for malware and other potentially unwanted software was ${s?"disabled":"enabled"}.`}),e.sh.note("mp-rt",s?"off":"on")}e.p.PUAProtection!==void 0&&(t.pua=/^(1|enabled)$/i.test(m(e.p.PUAProtection))),e.p.EnableControlledFolderAccess!==void 0&&(t.cfa=/^(1|enabled)$/i.test(m(e.p.EnableControlledFolderAccess))),e.p.MAPSReporting!==void 0&&(t.cloud=!/^(0|disabled)$/i.test(m(e.p.MAPSReporting))),e.p.ExclusionPath&&(t.exc=g(e.p.ExclusionPath).map(m)),e.sh.note("mp-set")},{sum:"change a setting of Defender"});for(let[e,t]of[["Add",!0],["Remove",!1]])f(e+"-MpPreference","ExclusionPath[] ExclusionExtension[] ExclusionProcess[] Force?",s=>{Ye(s);let n=s.sys.def;for(let[o,i]of[["ExclusionPath","exc"],["ExclusionExtension","excExt"]])for(let r of g(s.p[o]))n[i]=n[i].filter(l=>l.toLowerCase()!==m(r).toLowerCase()),t&&n[i].push(m(r));s.sys.log("Microsoft-Windows-Windows Defender/Operational",5007,"Microsoft-Windows-Windows Defender",{},{msg:`Microsoft Defender Antivirus Configuration has changed.
	Exclusions\\Paths\\${m(s.p.ExclusionPath??"")}`}),s.sh.note(t?"mp-exclude":"mp-include",m(s.p.ExclusionPath??s.p.ExclusionExtension??""))},{sum:t?"add an exclusion: a place Defender does not look":"take an exclusion away"});f("Update-MpSignature","",async e=>{await e.wait(600),e.sys.def.sig=0,e.sys.def.ver="1.421.88.0",e.sh.note("mp-update")},{sum:"fetch the newest virus patterns"});var Ht=e=>A({CategoryID:8,IsActive:!e.gone,Resources:e.res??[],SeverityID:e.sev??5,ThreatID:e.id,ThreatName:e.name});f("Start-MpScan","ScanType@0 ScanPath",async e=>{let t=e.sys.def,s=m(e.p.ScanType??"QuickScan").toLowerCase(),n=e.p.ScanPath?e.sh.fs(m(e.p.ScanPath)):s==="fullscan"?"/C":"/C/Users";await e.wait(700),t.scan=e.m.now();let o=0;for(let i of e.vfs.descend(n,null)){if(i.node.t!=="f"||!/SHELLSCHOOL-TEST-THREAT/.test(i.node.data??""))continue;let r=I(i.path);if(t.exc.some(a=>r.toLowerCase().startsWith(a.toLowerCase())))continue;o++;let l=/SHELLSCHOOL-TEST-THREAT:([\w:\/.!-]+)/.exec(i.node.data)?.[1]??"Trojan:Win32/LabSample",d=2147e6+l.length*131;t.threats.push({id:d,name:l,res:["file:_"+r],t:e.m.now(),path:i.path}),e.sys.log("Microsoft-Windows-Windows Defender/Operational",1116,"Microsoft-Windows-Windows Defender",{},{lvl:3,msg:`Microsoft Defender Antivirus has detected malware or other potentially unwanted software.
	Name: ${l}
	Path: file:_${r}`});for(let a of e.m.procs.list.filter(u=>u.path?.toLowerCase()===i.path.toLowerCase()))se(e,a)}for(let i of t.threats)!i.gone&&e.vfs.exists(i.path)&&(e.vfs.remove(i.path,null,{force:!0}),i.gone=!0);o&&e.term?.ctx?.desk?.notify("Virus & threat protection",`Defender found ${o} threat${o>1?"s":""} and moved ${o>1?"them":"it"} to quarantine.`,{icon:"shield",kind:"bad"}),e.sh.note("mp-scan",s,o)},{sum:"scan now",ex:[["Start-MpScan -ScanType QuickScan",""],["Start-MpScan -ScanType CustomScan -ScanPath C:\\Tools",""]]});f("Get-MpThreat","ThreatID",e=>e.sys.def.threats.forEach(t=>e.emit(Ht(t))),{sum:"what did Defender find?"});f("Get-MpThreatDetection","ThreatID",e=>e.sys.def.threats.forEach(t=>e.emit(A({ActionSuccess:!0,DetectionID:"{7A1C}",InitialDetectionTime:new Date(t.t),ProcessName:"Unknown",Resources:t.res,ThreatID:t.id}))));f("Remove-MpThreat","",e=>{Ye(e)});f("Get-BitLockerVolume","MountPoint[]@0",e=>{R(e);for(let[t,s]of Object.entries(e.sys.volumes))(!e.p.MountPoint||g(e.p.MountPoint).some(n=>m(n)[0].toUpperCase()===t))&&e.emit(new P("BitLocker",{VolumeType:t==="C"?"OperatingSystem":"Data",MountPoint:t+":",CapacityGB:+(s.size/ye).toFixed(2),VolumeStatus:s.bl==="On"?"FullyEncrypted":"FullyDecrypted",EncryptionPercentage:s.bl==="On"?100:0,KeyProtector:s.keys??[],AutoUnlockEnabled:null,ProtectionStatus:s.bl==="On"?"On":"Off"},{raw:s}));e.sh.note("bitlocker-status")},{sum:"is this drive encrypted?"});L.BitLocker={cols:["VolumeType",{h:"Mount Point",f:e=>e.get("MountPoint")},"CapacityGB","VolumeStatus",{h:"Encryption Percentage",f:e=>e.get("EncryptionPercentage")},"KeyProtector","ProtectionStatus"]};f("Enable-BitLocker","MountPoint[]@0! EncryptionMethod UsedSpaceOnly? SkipHardwareTest? TpmProtector? RecoveryPasswordProtector? RecoveryKeyProtector? PasswordProtector?",e=>{R(e);for(let t of g(e.p.MountPoint)){let s=e.sys.volumes[m(t)[0].toUpperCase()];s&&(s.bl="On",s.keys=[...s.keys??[],e.p.RecoveryPasswordProtector?"RecoveryPassword":"Tpm"],e.p.RecoveryPasswordProtector&&e.sh.write(`WARNING: ACTIONS REQUIRED:

    1. Save this numerical recovery password in a secure location away from your computer:

    110022-330044-550066-770088-990011-220033-440055-660077
`),e.sh.note("bitlocker",m(t)[0].toUpperCase()))}},{sum:"encrypt a drive"});f("Add-BitLockerKeyProtector","MountPoint@0! RecoveryPasswordProtector? TpmProtector?",e=>{R(e);let t=e.sys.volumes[m(e.p.MountPoint)[0].toUpperCase()];(t.keys??=[]).push("RecoveryPassword"),e.sh.note("bitlocker-key")});export{E as a,W as b,et as c,qt as d,se as e,Re as f,ke as g,Oe as h,Se as i,Me as j,st as k,nt as l,Et as m,At as n,ge as o,Fe as p,Wt as q};
