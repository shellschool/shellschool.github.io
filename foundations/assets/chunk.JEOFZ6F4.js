import{b as d,h as l}from"./chunk.IMG63VPC.js";import{b as p}from"./chunk.6UTTXHVY.js";function y(r,i,c){let s=l({host:r,ip:i}),t=s.vfs,u=o=>{let e=t.tryGet(o);e?.c&&e.c.clear()};for(let o of["/srv","/opt","/var/backups","/var/www"])u(o);for(let o of["ops","paige","martin","deploy"])t.get("/home").c.delete(o),delete s.users[o],delete s.users._groups[o];for(let o of["/etc/harbour-sync","/etc/nginx","/usr/sbin/nginx","/etc/motd","/root/README"]){let e=o.lastIndexOf("/");t.tryGet(o.slice(0,e))?.c.delete(o.slice(e+1))}let a=t.get("/home/learner");for(let o of["welcome.txt","notes.txt"])a.c.delete(o);for(let o of["Documents","Downloads","Pictures"])a.c.get(o)?.c.clear();s.users.learner.groups=["learner","sudo"];for(let o of["/etc/passwd","/etc/group","/etc/shadow"])t.get(o).data=t.get(o).data.split(`
`).filter(e=>!/^(ops|paige|martin|deploy|analysts):/.test(e)).join(`
`).replace(/,(ops|paige|martin|deploy)\b|\b(ops|paige|martin|deploy),|:(ops|deploy)$/gm,e=>e[0]===":"?":":"");t.put("/etc/hosts",{data:`127.0.0.1 localhost
127.0.1.1 ${r}
`}),t.put("/etc/crontab",{data:`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
`});let n=c;t.put("/etc/machine-id",{data:(n+n+n).slice(0,32)+`
`});let f=btoa("hostkey"+c).replace(/=/g,"");for(let[o,e]of[["",384],[".pub",420]])t.put("/etc/ssh/ssh_host_ed25519_key"+o,{data:o?`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${f} root@${r}
`:`-----BEGIN OPENSSH PRIVATE KEY-----
simulated
-----END OPENSSH PRIVATE KEY-----
`,mode:e});for(let o of["auth.log","syslog","syslog.1","dpkg.log"])t.put("/var/log/"+o,{data:`${p("%b %e %H:%M:%S",d-9e5)} ${r} systemd[1]: Startup finished.
`,owner:"syslog",group:"adm",mode:416});t.get("/var/log").c.delete("nginx");for(let o of[...s.procs.list])(["nginx","harbour-sync","rsyslogd"].includes(o.name)||["ops","learner"].includes(o.user)||/ops|learner/.test(o.cmd))&&s.procs.drop(o.pid);return s}export{y as a};
