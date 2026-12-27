import{a as V}from"./chunk.5CA5LTVI.js";import{c as x,d as G}from"./chunk.CJ5Q5KJW.js";import{g as U,h as B,i as H,j as D,n as q}from"./chunk.CXCNPHM4.js";import{b as T,c as K}from"./chunk.VVLEOIZR.js";import{b as C}from"./chunk.6UTTXHVY.js";import{p as N}from"./chunk.BSJCNOG3.js";import{k as j}from"./chunk.SKSJMR27.js";var P=class{constructor(t=[],{start:e=1200,critical:n=[]}={}){this.list=[],this.next=e,this.listeners=new Set,this.critical=new Set(n);for(let a of t)this.add(a)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,e){for(let n of[...this.listeners])n(t,e)}add(t){let e={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return e.pid??=this.next++,e.base=e.cpu,e.name??=e.cmd.split(" ")[0].split("/").pop(),this.list.push(e),e}spawn(t){this.next+=1+Math.floor(Math.random()*4);let e=this.add({start:"now",...t});return this.changed("spawn",e),e}get(t){return this.list.find(e=>e.pid===+t)}kids(t){return this.list.filter(e=>e.ppid===+t)}drop(t){let e=this.list.findIndex(n=>n.pid===t);if(e>=0){let[n]=this.list.splice(e,1);this.changed("exit",n)}}kill(t,e=15,n=null){let a=this.get(t);return a?n&&n.name!=="root"&&a.user!==n.name?"EPERM":e===0?"ok":e===19||e===20?(a.stat="T",a.base=a.cpu=0,this.changed("stop",a),"ok"):e===18?(a.stat="S",this.changed("cont",a),"ok"):a.stubborn&&e!==9?(this.changed("ignored",a),"ok"):(this.drop(a.pid),a.onKill?.(e),this.changed("killed",a),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};var v=(s,t,e,n="multi-user.target",a)=>`[Unit]
Description=${s}
${a?`Documentation=${a}
`:""}${t?t+`
`:""}
[Service]
${e}
${n?`
[Install]
WantedBy=${n}
`:""}`,L=(s,t)=>`[Unit]
Description=${s}

[Timer]
${t}

[Install]
WantedBy=timers.target
`,ee={"ssh.service":[v("OpenBSD Secure Shell server","After=network.target auditd.service",`EnvironmentFile=-/etc/default/ssh
ExecStartPre=/usr/sbin/sshd -t
ExecStart=/usr/sbin/sshd -D $SSHD_OPTS
ExecReload=/usr/sbin/sshd -t
ExecReload=/bin/kill -HUP $MAINPID
KillMode=process
Restart=on-failure
Type=notify`,"multi-user.target","man:sshd(8) man:sshd_config(5)"),802,{id:"sshd",name:"sshd",cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",check:s=>{let t=T(s.vfs)._errors;return t.length?[...t,`/etc/ssh/sshd_config: terminating, ${t.length} bad configuration options`]:null},up:s=>{s.sshd=T(s.vfs),s.listen("ssh.service",!0),s.log("sshd",`Server listening on 0.0.0.0 port ${s.sshd.port}.`,{pid:s.st("ssh.service").pid,unit:"ssh.service"})},ports:s=>[{port:+(s.sshd??T(s.vfs)).port}]}],"nginx.service":[v("A high performance web server and a reverse proxy server","After=network-online.target nss-lookup.target",`Type=forking
PIDFile=/run/nginx.pid
ExecStartPre=/usr/sbin/nginx -t -q
ExecStart=/usr/sbin/nginx -g 'daemon on; master_process on;'
ExecReload=/usr/sbin/nginx -g 'daemon on; master_process on;' -s reload
TimeoutStopSec=5
KillMode=mixed`,"multi-user.target","man:nginx(8)"),934,{name:"nginx",cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",workers:2,wcmd:"nginx: worker process",ports:[{port:80}],check:s=>{let t=q(s.vfs);return t.length?[...t,"nginx: configuration file /etc/nginx/nginx.conf test failed"]:s.net.listen.find(n=>n.port===80&&n.unit!=="nginx.service"&&n.name!=="nginx")?["nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)","nginx: [emerg] still could not bind()"]:null}}],"cron.service":[v("Regular background program processing daemon","After=remote-fs.target nss-user-lookup.target",`EnvironmentFile=-/etc/default/cron
ExecStart=/usr/sbin/cron -f -P $EXTRA_OPTS
IgnoreSIGPIPE=false
KillMode=process
Restart=on-failure`,"multi-user.target","man:cron(8)"),701,{name:"cron",cmd:"/usr/sbin/cron -f -P",hello:["(CRON) INFO (pidfile fd = 3)","(CRON) INFO (Skipping @reboot jobs -- not system startup)"]}],"rsyslog.service":[v("System Logging Service","",`Type=notify
ExecStart=/usr/sbin/rsyslogd -n -iNONE
StandardOutput=null
Restart=on-failure`,"multi-user.target","man:rsyslogd(8)"),718,{id:"rsyslogd",name:"rsyslogd",user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE"}],"harbour-sync.service":[v("Pulls shipping manifests from the depots","After=network-online.target",`ExecStart=/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf
Restart=always
RestartSec=5`),1184,{name:"harbour-sync",ports:[{port:8712,addr:"127.0.0.1"}]}],"systemd-journald.service":[v("Journal Service","",`ExecStart=/usr/lib/systemd/systemd-journald
Restart=always`,""),391],"systemd-networkd.service":[v("Network Configuration","","ExecStart=/usr/lib/systemd/systemd-networkd"),588],"systemd-resolved.service":[v("Network Name Resolution","","ExecStart=/usr/lib/systemd/systemd-resolved"),612,{ports:[{port:53,addr:"127.0.0.53",proto:"udp"}]}],"systemd-logind.service":[v("User Login Management","","ExecStart=/usr/lib/systemd/systemd-logind",""),733],"dbus.service":[v("D-Bus System Message Bus","","ExecStart=/usr/bin/dbus-daemon --system",""),706],"systemd-timesyncd.service":[v("Network Time Synchronization","",`ExecStart=/usr/lib/systemd/systemd-timesyncd
Restart=always`),655],"logrotate.service":[v("Rotate log files","",`Type=oneshot
ExecStart=/usr/sbin/logrotate /etc/logrotate.conf`,""),0],"logrotate.timer":[L("Daily rotation of log files",`OnCalendar=daily
AccuracySec=1h
Persistent=true`),0,{last:"day"}],"man-db.service":[v("Daily man-db regeneration","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"man-db.timer":[L("Daily man-db regeneration",`OnCalendar=daily
Persistent=true`),0,{last:"day"}],"fstrim.service":[v("Discard unused blocks","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"fstrim.timer":[L("Discard unused filesystem blocks once a week",`OnCalendar=weekly
Persistent=true`),0,{last:"week"}],"apt-daily.service":[v("Daily apt download activities","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"apt-daily.timer":[L("Daily apt download activities",`OnCalendar=*-*-* 6,18:00
Persistent=true`),0,{last:"morning"}],"multi-user.target":[`[Unit]
Description=Multi-User System
`,0],"timers.target":[`[Unit]
Description=Timer Units
`,0],"rescue.target":[`[Unit]
Description=Rescue Mode
`,0]},se=/journald|logind|dbus/;function te(){return[{name:"vda",size:"40G",kb:41943040,parts:[{name:"vda1",size:"39.9G",kb:40470732,used:31162464,fs:"ext4",label:"root",uuid:"3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44"},{name:"vda14",size:"4M",kb:4096},{name:"vda15",size:"106M",kb:106832,used:6186,fs:"vfat",uuid:"8C2A-41F0"}]},{name:"vdb",size:"100G",kb:104857600,parts:[{name:"vdb1",size:"100G",kb:102626232,used:18473720,fs:"ext4",label:"srv",uuid:"b71e4d0f-2c86-49a3-9d15-0f8e6a3b5c21"}]}]}function Q(s,{admin:t=!1}={}){let e=s.vfs,n=s.now(),a=new B(s,{boot:Date.UTC(2026,9,8,3,2,6)});e.sys=s.sys=a,a.admin=t,a.disks=te(),a.mounts=[{dev:"vda1",at:"/"},{dev:"vda15",at:"/boot/efi"},{dev:"vdb1",at:"/srv"}];for(let r of["vda","vda1","vda14","vda15","vdb","vdb1"])t&&e.put("/dev/"+r,{data:"",mode:432,group:"disk"});if(t&&e.put("/boot/efi",{type:"d",mode:448}),!t)return a;let h=(r,c,u={})=>e.put(r,{data:c,mtime:n-40*864e5,...u});for(let r of["cron","rsyslogd","logrotate"])h("/usr/sbin/"+r,x+r,{bin:!0,mode:493});for(let r of["systemd-journald","systemd-networkd","systemd-resolved","systemd-logind","systemd-timesyncd"])h("/usr/lib/systemd/"+r,x,{bin:!0,mode:493});h("/opt/harbour-sync/agent.py",`#!/usr/bin/env python3
# Harbour sync agent. Reads its settings from /etc/harbour-sync/sync.conf
`,{mode:493}),h("/usr/sbin/nologin",x+"nologin",{bin:!0,mode:493}),h("/usr/bin/zsh",x+"zsh",{bin:!0,mode:493}),h("/etc/logrotate.conf",`# see "man logrotate" for details
weekly
rotate 4
create
include /etc/logrotate.d
`),h("/etc/rsyslog.d/50-default.conf",`# Default rules for rsyslog. First match on the left, file on the right.
auth,authpriv.*			/var/log/auth.log
*.*;auth,authpriv.none		-/var/log/syslog
kern.*				-/var/log/kern.log
`);for(let r of[".bashrc",".profile",".bash_logout"])h("/etc/skel/"+r,e.tryGet("/home/learner/"+r)?.data??"");e.put("/etc/sudoers.d",{type:"d",mode:488}),h("/etc/sudoers.d/README",`# Files in this folder are read by sudo. File names with a dot or a ~ are skipped.
# Edit them with: visudo -f /etc/sudoers.d/NAME
`,{mode:288}),e.get("/etc/sudoers").data+=`
@includedir /etc/sudoers.d
`,e.put("/var/spool/cron/crontabs",{type:"d",mode:984,group:"crontab"}),e.put("/var/mail",{type:"d",mode:1533,group:"mail"}),e.put("/var/log/journal",{type:"d",group:"systemd-journal",mode:1517}),h("/etc/default/ssh",`# Default settings for the ssh service
SSHD_OPTS=
`),h("/etc/ssh/ssh_host_ed25519_key.pub",`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa("hk"+s.host).replace(/=/g,"").slice(0,22)}aQ7 root@${s.host}
`),s.users._groups.crontab=105,s.users._groups.mail=8,s.users._groups.disk=6,s.users._groups["systemd-journal"]=999;for(let[r,c]of Object.entries(s.users))r!=="_groups"&&["www-data","syslog","nobody"].includes(r)&&(c.shell="/usr/sbin/nologin");s.users.martin.shell="/bin/zsh",s.procs.add({pid:655,user:"systemd+",cmd:"/usr/lib/systemd/systemd-timesyncd",name:"systemd-timesyn",stat:"Ssl"});for(let[r,[c,u,i={}]]of Object.entries(ee)){h("/usr/lib/systemd/system/"+r,c,{mtime:Date.UTC(2026,3,8)});let g=864e5,$=Math.floor(n/g)*g;a.meta[r]={...i,last:{day:$,week:$-2*g,morning:$+6*36e5}[i.last]};let w=u||r.endsWith(".timer")||r.endsWith(".target")&&r!=="rescue.target",O=a.unit(r);if(a.state[r]={active:w?"active":"inactive",sub:w?r.endsWith(".timer")?"waiting":r.endsWith(".target")?"active":"running":"dead",pid:u||null,name:s.procs.get(u)?.name,since:w?a.boot+4e3+u%90*100:null,n:0,cmd:O.cfg.Service?.ExecStart?.at(-1)},u&&(s.procs.get(u).unit=r),u&&!se.test(r)||r.endsWith(".timer"))for(let _ of a.wants(O))e.put(`/etc/systemd/system/${_}.wants/${r}`,{type:"l",target:"/usr/lib/systemd/system/"+r,mtime:a.boot-9e8})}for(let r of s.procs.list)r.name==="nginx"&&(r.unit="nginx.service");let o={22:"ssh.service",80:"nginx.service",8712:"harbour-sync.service",53:"systemd-resolved.service"};for(let r of s.net.listen)r.unit=o[r.port];a.sshd=T(e),a.sshd.port=String(a.sshd.port);let d=e.tryGet("/var/log/syslog")?.data??"",m=e.tryGet("/var/log/auth.log")?.data??"";a.seed(m),a.seed(d);let l=(r,c,u=6)=>a.log("kernel",c,{t:a.boot+r,pri:u,quiet:!0,fac:"kern"});l(-6e3,"Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC"),l(-5900,"Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro quiet"),l(-5e3,"Memory: 4001280K/4193784K available"),l(-4200,"virtio_blk virtio2: [vda] 83886080 512-byte logical blocks (42.9 GB/40.0 GiB)"),l(-4100,"virtio_blk virtio3: [vdb] 209715200 512-byte logical blocks (107 GB/100 GiB)"),l(-3e3,"EXT4-fs (vda1): mounted filesystem 3f0c8a52 ro with ordered data mode"),l(-900,"EXT4-fs (vdb1): mounted filesystem b71e4d0f r/w with ordered data mode"),l(-200,"virtio_net virtio0 eth0: renamed from ens3");for(let r of["systemd-journald","rsyslog","cron","ssh","nginx","harbour-sync"])a.log("systemd",`Started ${r}.service - ${a.desc(r+".service")}.`,{t:a.boot+4e3,pid:1,unit:r+".service",quiet:!0});return a.log("sshd","Server listening on 0.0.0.0 port 22.",{t:a.boot+4100,pid:802,quiet:!0}),a.sort(),a}var R=s=>{let t=/^(\d+(?:\.\d+)?)\s*(s|m|h|d)$/.exec(String(s??"0s"));return t?t[1]*{s:1e3,m:6e4,h:36e5,d:864e5}[t[2]]:0},ne=s=>{let t=/^([\d.]+)([KMG])$/.exec(s);return Math.round(t[1]*{K:1024,M:1048576,G:1073741824}[t[2]])},X=s=>s.replace(/\/[^/]*$/,"");function J(s,t){let e=s.sys,n=s.vfs,a={vfs:n,sh:{users:s.users,now:s.now}};for(let[o,d]of Object.entries(t.groups??{}))s.users._groups[o]=d,D(a,o);for(let[o,d]of Object.entries(t.users??{})){if(d===null){let l=s.users[o]?.groups??[];delete s.users[o],H(a,o),l.forEach(r=>D(a,r));continue}let m=s.users[o];m?Object.assign(m,d,{groups:[...new Set([m.group,...d.groups??m.groups.slice(1)])]}):(s.users._groups[o]??=d.uid,s.users[o]={gid:d.uid,group:o,home:"/home/"+o,shell:"/bin/bash",gecos:"",password:null,last:20380,...d,groups:[o,...d.groups??[]]},d.home!=="/nonexistent"&&!d.nohome&&n.put(s.users[o].home,{type:"d",owner:o,mode:488,mtime:s.now()-9e8})),D(a,o);for(let l of s.users[o].groups)D(a,l);H(a,o)}for(let o of t.files??[])o.size&&(n.get(o.path).fake=ne(o.size));if(!e.admin)return;e.reload(),s.sys.rules=[],e.loadRules(),e.sshd=T(n);for(let o of t.disks??[])e.disks.push({parts:[],...o}),n.put("/dev/"+o.name,{data:"",mode:432,group:"disk"});t.used&&(e.disks[0].parts[0].used=t.used),t.inodes&&(e.inodes=t.inodes);for(let[o,d]of Object.entries(t.crontabs??{}))n.put("/var/spool/cron/crontabs/"+o,{data:d,owner:o,group:"crontab",mode:384,mtime:s.now()-9e8});for(let o of t.journal??[])e.log(o.id,o.msg,{t:o.at?Date.parse(o.at+"Z"):s.now()-R(o.ago),pri:o.pri??6,pid:o.pid,unit:o.unit&&U(o.unit),boot:o.boot??0,quiet:!0});let h=[];for(let o of t.services??[]){let d=U(o.unit);e.meta[d]={...e.meta[d]??{},...o};let m=e.unit(d);if(o.http&&Object.assign(s.net.http,Object.fromEntries(Object.entries(o.http).map(([r,c])=>[r,typeof c=="string"?{body:c,type:"text/plain"}:c]))),o.enabled)for(let r of e.wants(m))n.put(`/etc/systemd/system/${r}.wants/${d}`,{type:"l",target:e.file(d).path,mtime:s.now()-8e8});if(o.enabled===!1)for(let r of e.wants(m)){let c=`/etc/systemd/system/${r}.wants/${d}`;n.tryGet(c,{follow:!1})&&n.remove(c,null)}let l=e.val(m,"Service","ExecStart");if(o.state==="inactive"&&e.isActive(d)){let r=e.journal.length;e.stop(d),e.journal.length=r,e.st(d).since=s.now()-R(o.since??"2h")}if(o.state==="active"&&!e.isActive(d)&&(d.endsWith(".timer")?e.set(d,"active","waiting"):e.run(d,m,l,o.id??l.split(/\s+/)[0].split("/").pop()),e.st(d).since=s.now()-R(o.since??"3d"),e.log("systemd",`Started ${d} - ${e.desc(d)}.`,{t:e.st(d).since,pid:1,unit:d,quiet:!0})),o.state==="failed"){if(e.isActive(d)){let i=e.journal.length;e.stop(d),e.journal.length=i}let r=new Set(e.journal),c=n.tryGet("/var/log/syslog"),u=c?.data;h.push(e.start(d).then(()=>{let i=R(o.since??"2h");c&&(c.data=u);for(let g of e.journal)r.has(g)||(g.t-=i);e.st(d).since-=i,e.st(d).n=0,e.sort()}))}}for(let o of t.copies??[]){let d=new Map;for(let m of o.to)for(let l of n.descend(o.from,null)){let r=l.path.slice(o.from.length);if((o.skip??[]).some(u=>r.startsWith(u)))continue;let c=m+r;if(l.node.t==="d"){n.put(c,{type:"d",owner:l.node.u,group:l.node.g,mode:l.node.mode,mtime:l.node.m});continue}if(d.has(r)){let u=d.get(r);u.links++,n.get(X(c)).c.set(c.split("/").pop(),u)}else d.set(r,n.put(c,{data:l.node.data,bin:l.node.bin,owner:l.node.u,group:l.node.g,mode:l.node.mode,mtime:l.node.m}))}}for(let o of t.removed??[]){let d=n.get(o);d.links>1&&d.links--,n.get(X(o)).c.delete(o.split("/").pop())}if(t.pkgs){e.pkgs={};for(let[o,d]of Object.entries(t.pkgs)){e.pkgs[o]={st:"ii",ver:"1.0",d:o,...d},e.pkgs[o].st!=="ii"&&(s.missing2=[...s.missing2??[],o]);for(let[m,l]of Object.entries(d.conf??{}))e.pkgs[o].st!=="un"&&!n.tryGet(m)&&n.put(m,{data:l});for(let m of d.files??[])e.pkgs[o].st==="ii"&&!n.tryGet(m)?n.put(m,{data:x+o,bin:!0,mode:493}):e.pkgs[o].st!=="ii"&&n.tryGet(m)&&n.remove(m,null)}}if(t.net){s.net.up.push(...t.net.up??[]),Object.assign(e,structuredClone(t.net));for(let o of e.nics)o.up??=!0}t.lvm&&(e.lvm=structuredClone(t.lvm));for(let o of e.lvm?.lv??[])o.uuid??="5c3e1a72-0b4d-4f6e-9a18-"+(o.name+"cafe0123456").replace(/[^0-9a-f]/g,"0").slice(0,12).padEnd(12,"0"),n.put(`/dev/${o.vg}/${o.name}`,{data:"",mode:432,group:"disk"});for(let[o,d]of Object.entries(t.mounts??{})){n.exists(d)||n.put(d,{type:"d"});let m=n.get(d),l=m.c;if(!K(n,e,o,d))for(let[c,u]of l)m.c.set(c,u)}if(t.perf&&(e.perf=!0,Object.assign(e,t.perf)),t.auditlog&&V(n),t.emergency){e.emergency=!0;for(let o of Object.keys(e.state))if(e.isActive(o)&&o.endsWith(".service")&&!/journald|networkd|resolved|logind|dbus|timesyncd/.test(o)){let d=e.journal.length;e.stop(o),e.journal.length=d,Object.assign(e.st(o),{since:null,exit:null,lastPid:null,cmd:void 0})}}for(let o of t.holds??[]){let d=n.tryGet(o.path);e.open.push({unit:o.unit,pid:o.pid,path:o.path,node:d})}e.sort(),s.ready=Promise.all(h)}var k=Date.UTC(2026,10,18,9,14,6);function A(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var y=(s,t)=>t[Math.floor(s()*t.length)],Z=(s,t)=>{let e=s()*t.reduce((n,a)=>n+a[1],0);for(let[n,a]of t)if((e-=a)<=0)return n;return t[0][0]},M=s=>C("%b %e %H:%M:%S",s);function oe(s,{compromised:t=!1}={}){let e=A(77),n=[],a=k-3*864e5-5e6,h=38110,o=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],d=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let m=0;m<412&&(a+=6e4*(.4+e()*20)*(e()<.7?.25:2.2),!(a>k-9e5));m++){h+=1+Math.floor(e()*5);let l=(c,u)=>n.push(`${M(a)} ${s} ${c} ${u}`),r=e();if(r<.66){let c=Z(e,o),u=y(e,d),i=32768+Math.floor(e()*28e3),g=["root","deploy"].includes(u);g||l(`sshd[${h}]:`,`Invalid user ${u} from ${c} port ${i}`),l(`sshd[${h}]:`,`Failed password for ${g?"":"invalid user "}${u} from ${c} port ${i} ssh2`),e()<.4&&l(`sshd[${h}]:`,`Connection closed by ${g?"authenticating":"invalid"} user ${u} ${c} port ${i} [preauth]`)}else if(r<.84)l(`CRON[${h}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),l(`CRON[${h}]:`,"pam_unix(cron:session): session closed for user root");else if(r<.93){let c=y(e,["ops","ops","paige","martin"]),u={ops:"10.20.4.8",paige:"10.20.4.52",martin:"10.20.4.66"}[c];l(`sshd[${h}]:`,`Accepted publickey for ${c} from ${u} port ${4e4+Math.floor(e()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),l(`sshd[${h}]:`,`pam_unix(sshd:session): session opened for user ${c}(uid=${{ops:1001,paige:1002,martin:1003}[c]}) by ${c}(uid=0)`)}else l("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${y(e,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let m=Date.UTC(2026,10,18,2,0,0),l=n.filter(i=>Date.parse(i.slice(0,15)+" 2026 UTC")>=m),r=n.slice(0,n.length-l.length),c=[],u=m;for(let i=0;i<38;i++)u+=2e3+Math.floor(e()*4e3),c.push(`${M(u)} ${s} sshd[${40100+i}]: Failed password for deploy from 198.51.100.201 port ${50100+i*7} ssh2`);return u+=3e3,c.push(`${M(u)} ${s} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${M(u)} ${s} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${M(u+156e4)} ${s} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...r,...c,...l].join(`
`)+`
`}return n.join(`
`)+`
`}function Y(s,t=1,e=340,n=5){let a=A(n),h=[],o=k-t*864e5,d=(t*864e5-6e5)/e,m=[["systemd[1]:",()=>`Started ${y(a,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${y(a,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>y(a,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>y(a,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>y(a,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let l=0;l<e;l++){o+=d*(.3+a()*1.4);let r=Z(a,m.map(c=>[c,c[2]]));h.push(`${M(Math.min(o,k-4e3))} ${s} ${r[0].replace("41000",41e3+l)} ${r[1]()}`)}return h.join(`
`)+`
`}function re({compromised:s=!1,n:t=640}={}){let e=A(21),n=[],a=k-864e5,h=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],o=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],d=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],m=(l,r,c,u,i)=>n.push([a,`${l} - - [${C("%d/%b/%Y:%H:%M:%S %z",a)}] "${r} HTTP/1.1" ${c} ${u} "-" "${i}"`]);for(let l=0;l<t&&(a+=864e5/t*(.2+e()*1.6),!(a>k-6e4));l++)if(e()<.12)m(y(e,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+y(e,o),404,162,y(e,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let r=y(e,h),c=e()<.025;m("10.20."+y(e,[4,4,6,9])+"."+(20+Math.floor(e()*60)),(r[0]==="/login"&&e()<.5?"POST ":"GET ")+r[0],c?500:r[1],c?580:r[2],y(e,d))}if(s){let l=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[r,c,u,i,g,$]of l)a=Date.UTC(2026,10,18,r,c,u),m("198.51.100.201",i,g,$,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");n.sort((r,c)=>r[0]-c[0])}return n.map(l=>l[1]).join(`
`)+`
`}var $e=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+E(900,3)+"\0\0\0\0IEND®B`",Ee=(s=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+E(s,t)+"ÿÙ",Te=(s="Harbourline Logistics")=>`%PDF-1.7
%âãÏÓ
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
4 0 obj
<< /Title (${s}) /Producer (DocWriter 11) >>
endobj
`+E(700,9)+`
startxref
1184
%%EOF
`,E=(s,t)=>{let e=A(t),n="";for(let a=0;a<s;a++)n+=String.fromCharCode(Math.floor(e()*256));return n};function ae(){let s=(t,e,n,a=[],h=null,o="")=>({uid:t,gid:t,group:e,groups:[e,...a],home:n,password:h,gecos:o});return{root:s(0,"root","/root",[],null,"root"),learner:s(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:s(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),paige:s(1002,"paige","/home/paige",["analysts"],null,"Paige Riley"),martin:s(1003,"martin","/home/martin",["analysts"],null,"Martin Olson"),deploy:s(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":s(33,"www-data","/var/www",[],null,"www-data"),syslog:s(104,"syslog","/nonexistent",["adm"],null,""),nobody:s(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,paige:1002,martin:1003,deploy:1004,syslog:104,nogroup:65534}}}var F=`# ~/.bashrc: executed by bash for non-login shells.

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
`;function ie({host:s="files01",ip:t="10.20.4.17",missing:e=[],compromised:n=!1,admin:a=!1,clock:h,remotes:o}={}){let d=performance.now(),m=h??{t:0,t0:d},l=()=>k+(performance.now()-m.t0)+m.t,r=new j({now:l}),c=ae(),u=(p,f=10,b=12)=>Math.min(k-54e4,k-p*864e5+(f-9)*36e5+(b-14)*6e4),i=(p,f,b={})=>r.put(p,{data:f,mtime:b.mtime??u(b.d??40),...b}),g=(p,f={})=>r.put(p,{type:"d",mtime:u(f.d??60),...f});for(let p of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])g(p);g("/tmp",{mode:1023,d:0}),g("/var/tmp",{mode:1023}),g("/root",{mode:448}),r.put("/bin",{type:"l",target:"usr/bin",mtime:u(60)}),r.put("/sbin",{type:"l",target:"usr/sbin",mtime:u(60)}),r.put("/lib",{type:"l",target:"usr/lib",mtime:u(60)}),G(r,e,N),i("/usr/bin/bash",x+"bash",{bin:!0,mode:493}),r.put("/usr/bin/sh",{type:"l",target:"dash",mtime:u(60)}),i("/usr/bin/dash",x+"dash",{bin:!0,mode:493}),i("/usr/bin/python3",x+"python3",{bin:!0,mode:493}),i("/usr/sbin/sshd",x,{bin:!0,mode:493}),i("/usr/sbin/nginx",x,{bin:!0,mode:493}),i("/dev/null","",{mode:438}),i("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),i("/proc/cpuinfo",[0,1,2,3].map(p=>`processor	: ${p}
model name	: Virtual CPU @ 2.60GHz
cpu MHz		: 2593.906
cache size	: 32768 KB
cpu cores	: 2

`).join("")),i("/proc/meminfo",`MemTotal:        4001280 kB
MemFree:         1914260 kB
MemAvailable:    2817860 kB
Buffers:          118204 kB
Cached:          1021112 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
`),i("/proc/uptime",`3564720.11 13892110.42
`);let $=["root","daemon","bin","sys","www-data","nobody","syslog","sshd","ops","learner","paige","martin","deploy"];i("/etc/passwd",`root:x:0:0:root:/root:/bin/bash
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
`),i("/etc/group",`root:x:0:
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
`),i("/etc/shadow",$.map(p=>`${p}:${["root","learner","ops","paige","martin","deploy"].includes(p)?"$y$j9T$simulatedhash$"+btoa(p+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
`)+`
`,{mode:416,group:"shadow"}),i("/etc/sudoers",`Defaults	env_reset
Defaults	mail_badpass
root	ALL=(ALL:ALL) ALL
%sudo	ALL=(ALL:ALL) ALL
`,{mode:288}),i("/etc/hostname",s+`
`),i("/etc/hosts",`127.0.0.1 localhost
127.0.1.1 ${s}.harbourline.lab ${s}
10.20.4.17 files01.harbourline.lab files01
10.20.4.20 web01.harbourline.lab web01
10.20.4.60 backup01.harbourline.lab backup01
`),i("/etc/os-release",`PRETTY_NAME="Ubuntu 24.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.1 LTS (Noble Numbat)"
ID=ubuntu
ID_LIKE=debian
`),i("/etc/resolv.conf",`nameserver 127.0.0.53
search harbourline.lab
`),i("/etc/fstab",`# <file system> <mount point> <type> <options> <dump> <pass>
/dev/vda1  /          ext4  defaults  0 1
/dev/vda15 /boot/efi  vfat  umask=0077 0 1
/dev/vdb1  /srv       ext4  defaults  0 2
`),i("/etc/timezone",`Etc/UTC
`),i("/etc/shells",`/bin/sh
/bin/bash
/usr/bin/bash
/bin/zsh
`),i("/etc/motd",`
  Harbourline Logistics. Authorised users only. Activity is logged.

`),i("/etc/crontab",`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
25 6  * * *  root  run-parts --report /etc/cron.daily
*/10 * * * * root  /opt/harbour-sync/bin/sync.sh
`),i("/etc/profile",`# system-wide .profile
PATH="/usr/local/bin:/usr/bin:/bin"
export PATH
`),i("/etc/bash.bashrc",`# system-wide .bashrc
`),i("/etc/ssh/sshd_config",`# This is the sshd server system-wide configuration file.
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
`),i("/etc/nginx/nginx.conf",`user www-data;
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
`),i("/etc/nginx/sites-available/intranet",`server {
    listen 80;
    server_name intranet.harbourline.lab;
    root /srv/www/intranet;
    index index.html;
}
`),r.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:u(33)}),i("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),i("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let p of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])g("/etc/"+p);r.get("/etc/ssl/private").mode=456,i("/var/log/auth.log",oe(s,{compromised:n}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:k-9e5}),i("/var/log/syslog",Y(s),{owner:"syslog",group:"adm",mode:416,mtime:k-4e3}),i("/var/log/syslog.1",Y(s,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),i("/var/log/nginx/access.log",re({compromised:n}),{owner:"www-data",group:"adm",mode:416,mtime:k-6e4}),i("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
2026/11/18 07:41:55 [error] 936#936: *9034 upstream timed out (110: Connection timed out) while reading response header from upstream, client: 10.20.6.44
`,{owner:"www-data",group:"adm",mode:416,d:0}),i("/var/log/dpkg.log",`2026-11-02 06:12:41 upgrade curl:amd64 8.5.0-2.3 8.5.0-2.4
2026-11-02 06:12:42 status installed curl:amd64 8.5.0-2.4
`,{d:16}),i("/var/log/wtmp",E(384,8),{bin:!0,d:0,group:"adm",mode:436}),i("/var/log/btmp",E(768,12),{bin:!0,d:0,mode:432,group:"adm"}),i("/opt/harbour-sync/README.md",`# harbour-sync

Pulls shipping manifests from the depots every ten minutes.

Owner: ops@harbourline.lab
Config: /etc/harbour-sync/sync.conf
`,{d:120}),i("/opt/harbour-sync/bin/sync.sh",`#!/bin/bash
# Pull manifests from every depot listed in the config.
source /etc/harbour-sync/sync.conf
for depot in north south east; do
    echo "syncing $depot"
done
`,{mode:493,d:44}),i("/opt/harbour-sync/VERSION",`2.8.1
`,{d:44}),i("/etc/harbour-sync/sync.conf",`# harbour-sync configuration
DEPOTS="north south east"
INTERVAL=600
LOG_LEVEL=info
API_URL=http://api.harbourline.lab/v2
API_USER=svc-sync
API_PASSWORD=Cr4ne-Lantern-19
`,{d:44}),i("/srv/www/intranet/index.html",`<!doctype html>
<html>
<head><title>Harbourline intranet</title></head>
<body>
<h1>Good morning, Harbourline</h1>
<p>Next sailing: 14:20, berth 4.</p>
</body>
</html>
`,{owner:"deploy",group:"www-data",d:12}),i("/srv/www/intranet/static/app.css",`body { font-family: sans-serif; margin: 2rem; }
`,{owner:"deploy",group:"www-data",d:30}),i("/srv/www/intranet/static/logo.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 8h10L8 10H2z"/></svg>
`,{owner:"deploy",group:"www-data",d:90}),g("/srv/share",{group:"analysts",mode:1533}),i("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"paige",group:"analysts",d:21}),i("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let p=A(9),f="";for(let b=0;b<60;b++)f+=`${8800+b},${y(p,["north","south","east","north"])},HLXU${1e5+Math.floor(p()*899999)},${900+Math.floor(p()*21e3)},${y(p,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(b/4)).padStart(2,"0")}
`;return f})(),{owner:"paige",group:"analysts",mode:436,d:3}),i("/var/backups/passwd.bak",r.get("/etc/passwd").data,{mode:384,d:1}),i("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let w={owner:"learner"};g("/home/learner",{...w,mode:488,d:0}),i("/home/learner/.bashrc",F,{...w,d:40}),i("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
if [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi
`,{...w,d:40}),i("/home/learner/.bash_logout",`# ~/.bash_logout
`,{...w,d:40}),i("/home/learner/welcome.txt",`Welcome to ${s}, a server at Harbourline Logistics.

This is your account for the Linux 101 labs. Nothing here is real,
so you cannot break anything that matters. Try things.

Your password for sudo is: shellschool

Lost? Type "man" and a command name, or open the Command Guide.
`,{...w,d:2}),i("/home/learner/notes.txt",`things to remember
------------------
- tab completes names
- up arrow brings back the last command
- ctrl+c stops whatever is running
- q leaves the manual
`,{...w,d:2});for(let p of["Documents","Downloads","Pictures"])g("/home/learner/"+p,{...w,d:3});i("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...w,d:5}),i("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...w,d:5}),i("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...w,d:1});for(let[p,f]of[["ops",488],["paige",493],["martin",448],["deploy",488]])g("/home/"+p,{owner:p,mode:f,d:6}),i(`/home/${p}/.bashrc`,F,{owner:p});i("/home/paige/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"paige",d:2}),i("/home/paige/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"paige",mode:384,d:1}),i("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),i("/root/.bashrc",F),i("/root/README",`You are root. Read twice, type once.
`,{d:100});let O=new P([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),_={"http://intranet.harbourline.lab/":{body:r.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://coffee.harbourline.lab/":{status:418,type:"text/plain",body:`I'm a teapot, short and stout.
Try the kitchen on floor 2.
`},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},S={ip:t,domain:"harbourline.lab",http:_,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","coffee.harbourline.lab":"10.20.4.25",coffee:"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(s!=="backup01"){let p=new j({now:l});for(let f of["/usr","/etc","/home","/tmp","/var","/backups"])p.put(f,{type:"d",mtime:u(90)});G(p,[],N),p.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:u(3)}),p.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:u(3)}),p.put("/etc/hostname",{data:`backup01
`}),p.put("/etc/passwd",{data:r.get("/etc/passwd").data});for(let f=1;f<=5;f++)p.put(`/backups/files01-2026-11-${12+f}.tar.gz`,{data:"\b\0"+E(2e3+f*77,40+f),bin:!0,mtime:u(6-f,3,0)});p.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:u(1,3,5)}),S.remote={"backup01.harbourline.lab":{host:"backup01",vfs:p,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:p,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}let z={vfs:r,users:c,procs:O,net:S,now:l,host:s,skip:p=>{m.t+=p}};Q(z,{admin:a});let W=p=>"SHA256:"+btoa(p+"harbourline-host-key-0123456789").replace(/[=+/]/g,"x").slice(0,43);S.self={host:s,vfs:r,users:c,procs:O,net:S,sys:z.sys,fingerprint:W(s)};for(let[p,f]of Object.entries(o??{})){let b=de({...f,world:{admin:!0,...f.world,host:p,ip:f.ip,clock:m}}),I={host:p,vfs:b.vfs,users:b.users,procs:b.procs,net:b.net,sys:b.sys,via:f.via,fingerprint:W(p),hostkey:f.hostkey,ready:b.ready};b.net.self=I,S.remote[p]=I,S.remote[p+".harbourline.lab"]=I,S.dns[p]=S.dns[p+".harbourline.lab"]=f.ip,S.up.push(f.ip)}return z}function de(s){let t=ie({...s.world??{},remotes:s.remotes}),e=s.user??"learner";for(let[n,a]of Object.entries(s.users??{}))a&&!t.users[n]&&(t.users[n]={...a,groups:[n],group:n,home:a.home??"/home/"+n});for(let n of s.files??[])n.link?t.vfs.put(n.path,{type:"l",target:n.link,owner:n.owner??e}):t.vfs.put(n.path,{type:n.dir?"d":"f",bin:n.binary||void 0,data:n.b64?atob(n.b64):n.binary?n.content.replace(/%NOISE(\d*)%/g,(a,h)=>E(300,+h||1)):n.content??"",owner:n.owner??e,group:n.group,mode:n.mode?parseInt(n.mode,8):void 0,mtime:t.now()-(n.age??1)*864e5});for(let n of s.procs??[])t.procs.add(n);s.conns&&(t.net.conns=s.conns);for(let n of Object.keys(s.users??{}))if(s.users[n]&&!s.users[n].keep){let a=t.users[n];a&&a.uid===s.users[n].uid&&!t.users._groups[n]&&delete t.users[n]}return J(t,s),t.missing=t.missing2,t}export{P as a,k as b,A as c,$e as d,Ee as e,Te as f,E as g,ie as h,de as i};
