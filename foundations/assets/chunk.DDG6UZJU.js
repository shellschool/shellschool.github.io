import{b as H,c as Ue}from"./chunk.F5OUQO2T.js";import{A as ot,t as je,u as st,v as _e,w as me}from"./chunk.MSM4JLUG.js";import{d as nt,e as ae,f as h,h as W,i as Y}from"./chunk.ZJWARNSP.js";import{a as xe,d as ee,e as te,f as z,g as Pe,o as tt,v as I,w as E,y as Ce}from"./chunk.ZKNAJVJ4.js";var ne=(e,t)=>String(e).padStart(t),_=(e,t)=>String(e).padEnd(t),se=e=>e.who.name==="root",Nt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Fe=e=>Array.from({length:e},()=>Nt[Math.floor(Math.random()*64)]).join(""),Be=(e,t)=>({name:t,...e.users[t]});async function ge(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),o=>o.charCodeAt(0)),n=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...n)).replace(/=+$/,"")}var K={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},Rt=(e,t,n)=>{let[o]=K[e],s=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+Fe(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+Fe(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+Fe(88),r=btoa(JSON.stringify({simulated:!0,type:e,blob:s,comment:t,lock:n?btoa("salt"+n):null}));return{pub:`${o} ${s} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${r.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},Se=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function re(e,t="/etc/ssh/sshd_config"){let n={},o={},s=[],r=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,i=u=>{let l=e.tryGet(u)?.data;if(l==null)return;let d=l.split(`
`);for(let c=0;c<d.length;c++){let f=d[c].replace(/(^|\s)#.*/,"").trim();if(!f)continue;let[p,...m]=f.split(/[\s=]+/),g=p.toLowerCase();if(!r.test(g)){s.push(`${u}: line ${c+1}: Bad configuration option: ${p}`);continue}if(g==="match")return;if(g==="include"){let b=m[0][0]==="/"?m[0]:"/etc/ssh/"+m[0],k=te(b);for(let A of[...e.tryGet(k)?.c?.keys()??[]].sort())new RegExp("^"+z(b).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(A)&&i(k+"/"+A);continue}if(!m.length){s.push(`${u}: line ${c+1}: ${p}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(g)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(m[0])){s.push(`${u} line ${c+1}: unsupported option "${m[0]}".`);continue}n[g]===void 0&&(n[g]=m.join(" "),o[g]=u)}};return i(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...n,_errors:s,_src:o}}h.sshd=e=>{let[t]=E(e,"tTDf:");if(!se(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let n=re(e.vfs);if(n._errors.length)return e.err(n._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${n._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(n).filter(o=>o[0]!=="_"&&!["subsystem","printmotd"].includes(o)).sort().map(o=>`${o} ${n[o]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var Ge=(e,t)=>{let n=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===n.ip)return n.self??null;let o=Object.keys(n.remote??{}).find(s=>s===t||s.split(".")[0]===t||n.dns?.[s]===t);return o?n.remote[o]:null};function rt(e,t){let n=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,o={};if(!n)return o;let s=!0;for(let r of n.split(`
`)){let i=r.replace(/^\s*#.*/,"").trim();if(!i)continue;let[a,...u]=i.split(/[\s=]+/);if(a.toLowerCase()==="host"){s=u.some(l=>new RegExp("^"+l.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}s&&(o[a.toLowerCase()]??=u.join(" "))}return o}async function ye(e,t,n={}){let[o,s]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],r=rt(e,s),i=s;s=r.hostname??s,o??=n.l??r.user??e.who.name;let a=+(n.p??r.port??22),u=n.J??r.proxyjump,l=x=>n.v&&e.err("debug1: "+x+`
`),d=e.vfs,c=e.who.home,f=d.tryGet(c+"/.ssh/config");if(f&&f.mode&18)return e.err(`Bad owner or permissions on ${c}/.ssh/config
`),null;if(l("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(r).length&&l(`${c}/.ssh/config: Applying options for ${i}`),u){if(!Ge(e,rt(e,u.split("@").pop()).hostname??u.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${u}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await ye(e,u,{...n,J:void 0,p:void 0,quiet:!0}))return null}let p=Ge(e,s),m=e.sh.net.dns?.[s]??(s==="localhost"?"127.0.0.1":/^\d/.test(s)?s:p?p.net?.ip??"10.20.4.60":null);if(!p)return e.err(m?`ssh: connect to host ${s} port ${a}: Connection refused
`:`ssh: Could not resolve hostname ${s}: Name or service not known
`),null;if(p.via&&!u)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${s} port ${a}: Connection timed out
`),null;let g=p.sys??p.vfs.sys,b=g?.sshd??re(p.vfs);if(l(`Connecting to ${s} [${m}] port ${a}.`),+b.port!==a||g&&!g.isActive("ssh.service"))return e.err(`ssh: connect to host ${s} port ${a}: Connection refused
`),null;l("Connection established.");let k=(x,Z=6)=>g?.log("sshd",x,{pid:g.spid=(g.spid??42100)+7,pri:Z,fac:"authpriv",unit:"ssh.service"}),A=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,v=c+"/.ssh/known_hosts",F=a===22?s:`[${s}]:${a}`,S=(d.tryGet(v)?.data??"").split(`
`).find(x=>x.split(" ")[0].split(",").includes(F)),y=p.hostkey??btoa("hk"+p.host).replace(/=/g,"").slice(0,22)+"aQ7",$=p.fingerprint;if(S&&!S.includes(y))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${$}.
Please contact your system administrator.
Add correct host key in ${v} to get rid of this message.
Offending ED25519 key in ${v}:${d.get(v).data.split(`
`).indexOf(S)+1}
  remove with:
  ssh-keygen -f '${v}' -R '${F}'
Host key for ${F} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",s),null;if(!S){e.out(`The authenticity of host '${F} (${m})' can't be established.
ED25519 key fingerprint is ${$}.
This key is not known by any other names.
`);let x=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(x.trim()!=="yes"&&x.trim()!==$)return e.err(`Host key verification failed.
`),null;d.exists(te(v))||d.mkdir(te(v),e.who,{mode:448}),d.write(v,`${F} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${y}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${F}' (ED25519) to the list of known hosts.
`)}let w=p.users[o],C=b.allowusers?b.allowusers.split(/\s+/).some(x=>x.split("@")[0]===o||x.includes("*")&&new RegExp("^"+x.replace(/\*/g,".*")+"$").test(o)):b.allowgroups?b.allowgroups.split(/\s+/).some(x=>w?.groups?.includes(x)):!0,T=w&&w.expire!==""&&w.expire!=null&&w.expire*864e5<e.sh.now(),ie=w&&C&&!T&&!(o==="root"&&b.permitrootlogin==="no");w&&!C&&k(`User ${o} ${A.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),T&&k(`pam_unix(sshd:account): account ${o} has expired (account expired)`,4);let q=["publickey",...b.passwordauthentication==="yes"?["password"]:[]].filter(x=>x!=="publickey"||b.pubkeyauthentication==="yes");l("Authentications that can continue: "+q.join(","));let j=x=>(k(`Accepted ${x} for ${o} ${A} ssh2`),k(`pam_unix(sshd:session): session opened for user ${o}(uid=${w.uid}) by ${o}(uid=0)`),n.quiet||e.sh.note("ssh-auth",x.split(":")[0]==="password"?"password":"publickey"),{R:p,u:o,h:i,how:x,forced:j.forced});if(q.includes("publickey")&&!n.nokeys){let x=[],Z=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let M of Z)x.push({k:M,label:M.comment,agent:!0});let L=n.i?[e.abs(n.i)]:r.identityfile?[ee(r.identityfile.replace(/^~/,c),c)]:["id_rsa","id_ecdsa","id_ed25519"].map(M=>`${c}/.ssh/${M}`);for(let M of L){let Q=d.tryGet(M,{who:e.who});if(!Q){n.i&&e.err(`Warning: Identity file ${n.i} not accessible: No such file or directory.
`);continue}if(Q.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${Q.mode.toString(8).padStart(4,"0")} for '${M}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${M}": bad permissions
`),e.sh.note("key-open",M);continue}let pe=Se(Q.data);if(!pe){e.err(`Load key "${M}": error in libcrypto
`);continue}x.some(ke=>ke.k.blob===pe.blob)||x.push({k:pe,label:M})}for(let{k:M,label:Q,agent:pe}of x){if(l(`Offering public key: ${Q} ${K[M.type][2]} ${await ge(M.blob)}${pe?" agent":""}`),!w)continue;let ke=p.vfs.tryGet(w.home+"/.ssh/authorized_keys"),Ie=ke?.data.split(`
`).find(G=>G.includes(M.blob)&&G.trim()[0]!=="#");if(!Ie)continue;let Le=[[w.home,p.vfs.tryGet(w.home)],[w.home+"/.ssh",p.vfs.tryGet(w.home+"/.ssh")],[w.home+"/.ssh/authorized_keys",ke]].find(([,G])=>G&&(G.mode&18||G.u!==o&&G.u!=="root"));if(Le&&b.strictmodes!=="no"){k(`Authentication refused: bad ownership or modes for ${Le[1].t==="d"?"directory":"file"} ${Le[0]}`,4);continue}if(!ie)continue;if(l(`Server accepts key: ${Q}`),M.lock&&!pe){let G=!1;for(let et=0;et<3&&!G;et++){let Tt=await e.term.ask(`Enter passphrase for key '${Q}': `,{secret:!0});G=btoa("salt"+Tt)===M.lock}if(!G)continue}let Ot=/(?:^|,|\s)command="([^"]*)"/.exec(Ie.split(M.blob)[0]);j.forced=Ot?.[1];let Qe=/from="([^"]*)"/.exec(Ie.split(M.blob)[0]);if(Qe&&!Qe[1].split(",").some(G=>new RegExp("^"+G.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){k(`Authentication tried for ${o} with correct key but not from a permitted host`,4),j.forced=void 0;continue}return j(`publickey: ${K[M.type][2]} ${await ge(M.blob)}`.replace("publickey:","publickey"))}}if(q.includes("password")&&!n.batch)for(let x=0;x<3;x++){let Z=await e.term.ask(`${o}@${s}'s password: `,{secret:!0});if(ie&&!w.locked&&w.password&&Z===w.password&&!(o==="root"&&b.permitrootlogin!=="yes"))return j("password");k(`Failed password for ${w?"":"invalid user "}${o} ${A} ssh2`,4),x<2&&e.err(`Permission denied, please try again.
`)}else k(`Connection closed by ${w?"authenticating":"invalid"} user ${o} ${e.sh.net.ip} [preauth]`,4);return e.err(`${o}@${s}: Permission denied (${q.join(",")||"none"}).
`),e.sh.note("ssh-denied",q.join(",")),null}var it=(e,t)=>{let n=e.sh.users,o=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...n,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:n,net:o,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};h.ssh=async e=>{let[t,n]=E(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!n[0])throw new I("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let o=await ye(e,n[0],t);if(!o)return 255;let s=[];if(t.L){let i=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!i)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let a=e.sh.net,u=+i[2];if(a.listen.some(l=>l.port===u)){if(e.err(`bind [127.0.0.1]:${u}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${u}
Could not request local forwarding.
`),t.N)return 255}else{let l={proto:"tcp",addr:"127.0.0.1",port:u,name:"ssh",pid:e.sh.procs.next++};a.listen.push(l),(a.fwd??={})[u]={R:o.R,host:i[3],port:+i[4]},s.push(()=>{a.listen=a.listen.filter(d=>d!==l),delete a.fwd[u]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||n.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{s.forEach(i=>i())}let r=o.forced??n.slice(1).join(" ");if(r){it(e,o);let i=e.sh.frames.at(-1);try{return o.forced&&e.sh.note("ssh-forced",o.forced),await e.sh.exec(tt(r),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),s.forEach(a=>a()),e.sh.note("ssh-ran",o.h)}}it(e,o),e.sh.frames.at(-1).undo=s,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${o.R.vfs.tryGet("/etc/motd")?.data,""}${o.R.last===null?"":`Last login: ${o.R.last??"Tue Nov 17 18:02:11 2026 from 10.20.4.8"}
`}`),e.sh.note("ssh",o.h)};h.scp=async e=>{let[t,n]=E(e,"rP:i:qpJ:");if(n.length<2)throw new I("usage: scp [-r] [-i identity_file] [-P port] source ... target");let o=/^([^/:]+):(.*)$/,s=n.at(-1),r=o.exec(s),i=n.slice(0,-1),a=o.exec(i[0]);if(!a==!r)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let u=await ye(e,(a??r)[1],{i:t.i,p:t.P,J:t.J});if(!u)return 255;let l=Be(u.R,u.u),d=f=>ee((f||".").replace(/^~\/?/,""),l.home),c=0;for(let f of i){let p=a?{v:u.R.vfs,w:l,p:d(o.exec(f)?.[2]??f)}:{v:e.vfs,w:e.who,p:e.abs(f)},m=a?{v:e.vfs,w:e.who,p:e.abs(s)}:{v:u.R.vfs,w:l,p:d(r[2])};try{let g=p.v.get(p.p,{who:p.w});if(g.t==="d"){if(!t.r){e.err(`scp: local "${f}" is not a regular file
`),c=1;continue}let k=m.p;m.v.exists(k)&&(k=ee(z(p.p),k));for(let A of p.v.descend(p.p,p.w)){let v=k+A.path.slice(p.p.length);A.node.t==="d"?m.v.mkdir(v,m.w,{parents:!0}):A.node.t==="f"&&(m.v.write(v,p.v.read(A.path,p.w),m.w,{bin:A.node.bin}),e.out(`${_(z(v),45)} 100% ${ne(p.v.size(A.node),6)}     1.1MB/s   00:00    
`))}a?e.sh.note("wrote",k):e.sh.note("scp-up",k);continue}p.v.read(p.p,p.w);let b=m.p;m.v.tryGet(b)?.t==="d"&&(b=ee(z(p.p),b)),m.v.write(b,g.data,m.w,{bin:g.bin}),a?e.sh.note("wrote",b):e.sh.note("scp-up",b),e.out(`${_(z(p.p),45)} 100% ${ne(p.v.size(g),6)}     1.1MB/s   00:00    
`)}catch(g){if(!(g instanceof xe))throw g;e.err(`scp: ${o.exec(f)?.[2]??f}: ${g.message}
`),c=1}}return c};h["ssh-keygen"]=async e=>{let[t,n]=E(e,"t:b:C:f:N:lyR:pqE:F:"),o=e.who.home+"/.ssh";if(t.R){let p=t.f?e.abs(t.f):o+"/known_hosts",m=e.vfs.tryGet(p),g=m?.data.split(`
`)??[];return g.some(b=>b.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(p+".old",m.data,e.who),e.vfs.write(p,g.filter(b=>!b.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${g.findIndex(b=>b.startsWith(t.R))+1}
${p} updated.
Original contents retained as ${p}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${p}
`),1)}if(t.F){let p=(e.vfs.tryGet(o+"/known_hosts")?.data??"").split(`
`).filter(m=>m.split(" ")[0].split(",").includes(t.F));return e.out(p.map(m=>`# Host ${t.F} found
${m}
`).join("")),+!p.length}if(t.l){let p=e.abs(t.f??o+"/id_ed25519.pub");if(!e.vfs.exists(p))return e.err(`ssh-keygen: ${t.f??p}: No such file or directory
`),255;e.vfs.exists(p+".pub")&&(p+=".pub");for(let m of e.vfs.read(p,e.who).split(`
`).filter(g=>g.trim()&&g[0]!=="#")){let g=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(m);if(!g)continue;let b=Object.values(K).find(k=>k[0]===g[1]);e.out(`${b?.[3]??256} ${await ge(g[2])} ${g[3]||"no comment"} (${b?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",p),0}if(t.y){let p=Se(e.vfs.read(e.abs(t.f??o+"/id_ed25519"),e.who));return p?(e.out(`${K[p.type][0]} ${p.blob} ${p.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let s=async()=>{for(;;){let p=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(p&&p.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(p===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return p;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let p=e.abs(t.f??o+"/id_ed25519"),m=Se(e.vfs.read(p,e.who));if(!m)return e.err(`Failed to load key: invalid format
`),255;if(m.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==m.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let g=t.N??await s();m.lock=g?btoa("salt"+g):null;let b=btoa(JSON.stringify(m));return e.vfs.write(p,`-----BEGIN OPENSSH PRIVATE KEY-----
${b.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",g?"set":"none"),0}let r=t.t??"ed25519";if(!K[r])return e.err(`unknown key type ${r}
`),255;let i=K[r],a=r==="rsa"?+(t.b??3072):i[3];if(r==="rsa"&&a<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${r} key pair.
`);let u=t.f;if(u||(u=(await e.term.ask(`Enter file in which to save the key (${o}/${i[1]}): `)).trim()||`${o}/${i[1]}`),u=e.abs(u.replace(/^~/,e.who.home)),e.vfs.exists(u)&&(e.out(`${u} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(te(u))){if(te(u)!==o)return e.err(`Saving key "${u}" failed: No such file or directory
`),1;e.vfs.mkdir(o,e.who,{mode:448}),e.out(`Created directory '${o}'.
`)}let l=t.N??await s(),d=Rt(r,t.C??`${e.who.name}@${e.sh.host}`,l);e.vfs.write(u,d.priv,e.who,{mode:384}),e.vfs.write(u+".pub",d.pub,e.who,{mode:420});let c=await ge(d.pub.split(" ")[1]),f=()=>{let p=Array.from({length:9},()=>Array(17).fill(" ")),m=8,g=4;for(let b of c.slice(7)){let k=b.charCodeAt(0);for(let A of[k&3,k>>2&3]){m=Math.max(0,Math.min(16,m+(A&1?1:-1))),g=Math.max(0,Math.min(8,g+(A&2?1:-1)));let v=" .o+=*BOX@%&#/^".indexOf(p[g][m]);p[g][m]=" .o+=*BOX@%&#/^"[Math.min(14,v+1)]}}return p[4][8]="S",p[g][m]="E",`+--[${`${i[2]} ${a}`}]--+
`.replace(/^\+--(.*)--\+$/m,(b,k)=>"+"+k.padStart(9+Math.ceil(k.length/2),"-").padEnd(17,"-")+"+")+p.map(b=>`|${b.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${u}
Your public key has been saved in ${u}.pub
The key fingerprint is:
${c} ${d.pub.trim().split(" ")[2]}
The key's randomart image is:
${f()}`),e.sh.note("keygen",r),l&&e.sh.note("key-passphrase","set")};h["ssh-copy-id"]=async e=>{let[t,n]=E(e,"i:p:f"),o=n[0];if(!o)throw new I("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let s=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(c=>`${e.who.home}/.ssh/${c}.pub`).find(c=>e.vfs.exists(c));if(s&&!s.endsWith(".pub")&&(s+=".pub"),!s||!e.vfs.exists(s))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let r=e.vfs.read(s,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${s}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let i=await ye(e,o,{p:t.p});if(!i)return 1;let a=Be(i.R,i.u),u=i.R.vfs,l=a.home+"/.ssh/authorized_keys";if(u.tryGet(l)?.data.includes(r.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;u.exists(a.home+"/.ssh")||u.put(a.home+"/.ssh",{type:"d",owner:i.u,group:a.group,mode:448,mtime:e.sh.now()});let d=u.tryGet(l);d?d.data+=(d.data.endsWith(`
`)||!d.data?"":`
`)+r:u.put(l,{data:r,owner:i.u,group:a.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${o}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",i.h)};h["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};h["ssh-add"]=async e=>{let[t,n]=E(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let o=e.sh.agent??=[];if(t.D)return o.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!o.length)return e.out(`The agent has no identities.
`),1;for(let r of o)e.out(t.L?`${K[r.type][0]} ${r.blob} ${r.comment}
`:`${K[r.type][3]} ${await ge(r.blob)} ${r.comment} (${K[r.type][2]})
`);return 0}let s=n.length?n.map(r=>e.abs(r)):["id_rsa","id_ed25519"].map(r=>`${e.who.home}/.ssh/${r}`).filter(r=>e.vfs.exists(r));for(let r of s){let i=e.vfs.get(r,{who:e.who});if(i.mode&63)return e.err(`Permissions ${i.mode.toString(8).padStart(4,"0")} for '${r}' are too open.
`),1;let a=Se(e.vfs.read(r,e.who));if(!a)return e.err(`Error loading key "${r}": invalid format
`),1;if(a.lock){let u=await e.term.ask(`Enter passphrase for ${r}: `,{secret:!0});for(;btoa("salt"+u)!==a.lock;){if(!u)return 1;u=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}o.some(u=>u.blob===a.blob)||o.push(a),e.err(`Identity added: ${r} (${a.comment})
`),e.sh.note("agent-key",a.comment)}};h["ssh-keyscan"]=e=>{let[,t]=E(e,"t:p:H");for(let n of t){let o=Ge(e,n);o&&(e.err(`# ${n}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${o.hostkey??btoa("hk"+o.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};h.rsync=async e=>{let[t,n]=E(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(n.length<2)throw new I(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let o=/^([^/:]+):(.*)$/,s=n.at(-1),r=o.exec(s),i=o.exec(n[0]);if(i&&r)return e.err(`The source and destination cannot both be remote.
`),1;let a=null;if(i||r){let S=(t.e??"").split(/\s+/),y=$=>{let w=S.indexOf($);return w>0?S[w+1]:void 0};if(a=await ye(e,(i??r)[1],{i:y("-i"),p:y("-p")}),!a)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let u={v:e.vfs,w:e.who,p:S=>e.abs(S)},l=a&&{v:a.R.vfs,w:Be(a.R,a.u),p:S=>ee((S||".").replace(/^~\/?/,""),a.R.users[a.u].home)},d=i?l:u,c=r?l:u,f=[].concat(t.E??[]).map(S=>new RegExp("(^|/)"+S.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),p=[],m=[],g=0,b=0,k=0,A=0,v=c.p(r?r[2]:s),F=new Set;if(!t.r&&!t.a)for(let S of n.slice(0,-1)){let y=d.p(i?o.exec(S)[2]:S);if(d.v.tryGet(y)?.t==="d")return e.out(`skipping directory ${S}
`),0}try{if(!c.v.exists(v)&&!t.n){if(!c.v.exists(te(v)))return e.err(`rsync: [Receiver] mkdir "${v}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;c.v.mkdir(v,c.w),p.push(`created directory ${v}`)}for(let S of n.slice(0,-1)){let y=i?o.exec(S)[2]:S,$=d.p(y),w=d.v.get($,{who:d.w}),C=w.t==="d"&&!/\/$/.test(y)?v+"/"+z($):w.t==="d"?v:v+"/"+z($);for(let T of[...d.v.descend($,d.w)]){let ie=T.path.slice($.length).replace(/^\//,""),q=(C===v?"":z($)+(ie?"/":""))+ie;if(f.some(L=>L.test(q)))continue;let j=C+(ie?"/"+ie:"");F.add(j);let x=c.v.tryGet(j,{follow:!1});if(T.node.t==="d"){if(!x&&(p.push((q||".")+"/"),!t.n&&(c.v.mkdir(j,c.w,{parents:!0,mode:T.node.mode}),t.a&&c.w.name==="root"))){let L=c.v.get(j);L.u=T.node.u,L.g=T.node.g}continue}if(k+=d.v.size(T.node),T.node.t==="l"){x||(p.push(`${q} -> ${T.node.target}`),t.n||c.v.link(T.node.target,j,c.w));continue}if(x&&x.data===T.node.data&&(!t.a||Math.abs(x.m-T.node.m)<1e3))continue;if(t.K&&!x){let L=c.v.tryGet(ee([].concat(t.K)[0],v)+j.slice(v.length));if(L&&L.t==="f"&&L.data===T.node.data&&Math.abs(L.m-T.node.m)<1e3){t.n||c.v.link(ee([].concat(t.K)[0],v)+j.slice(v.length),j,c.w,{hard:!0}),g++;continue}}let Z;try{Z=d.v.read(T.path,d.w)}catch{e.err(`rsync: [sender] send_files failed to open "${T.path}": Permission denied (13)
`),A=23;continue}if(p.push(q),b+=d.v.size(T.node),!t.n){let L=c.v.write(j,Z,c.w,{bin:T.node.bin,m:t.a?T.node.m:void 0});t.a&&(L.mode=T.node.mode,c.w.name==="root"&&(L.u=T.node.u,L.g=T.node.g))}}}if(t.X){let S=y=>{for(let[$,w]of[...c.v.tryGet(y)?.c??[]]){let C=y+"/"+$;if(F.has(C)){w.t==="d"&&S(C);continue}f.some(T=>T.test(C.slice(v.length+1)))||(m.push(`deleting ${C.slice(v.length+1)}${w.t==="d"?"/":""}`),t.n||c.v.remove(C,c.w,{recursive:!0}))}};for(let y of n.slice(0,-1)){let $=i?o.exec(y)[2]:y;S(/\/$/.test($)?v:v+"/"+z(d.p($)))}}}catch(S){if(!(S instanceof xe))throw S;return e.err(`rsync: ${S.path?`[Receiver] "${S.path}" `:""}failed: ${S.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...m,...p].map(S=>S+`
`).join("")}
sent ${(b+412).toLocaleString("en")} bytes  received ${38+p.length*19} bytes  ${((b+900)/1.5).toFixed(2)} bytes/sec
total size is ${k.toLocaleString("en")}  speedup is ${(k/(b+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),g&&e.sh.note("rsync-linked",g),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${s}`),A};var Mt=1048576,V=e=>e.vfs.sys,lt=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),oe=(e,t)=>{let n=t.replace(/^\/dev\//,""),o=(e.lvm?.lv??[]).find(s=>`${s.vg}/${s.name}`===n||`mapper/${s.vg}-${s.name}`===n||/^UUID=/.test(t)&&s.uuid&&s.uuid===t.slice(5).replace(/"/g,""));return o?(o.id=`${o.vg}/${o.name}`,o):lt(e).find(s=>s.name===n||/^UUID=/.test(t)&&s.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&s.label===t.slice(6))??e.disks.find(s=>s.name===n)},dt=e=>e.id??e.name,Ee=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,he=(e,t)=>e.mounts.filter(n=>n.dev===dt(t)).map(n=>n.at),Ae=(e,t=[])=>{let n=[];return e.forEach(o=>o.forEach((s,r)=>{n[r]=Math.max(n[r]??0,String(s).length)})),e.map(o=>o.map((s,r)=>t.includes(r)?ne(s,n[r]):r===o.length-1?s:_(s,n[r])).join(" ")+`
`).join("")},ze=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>at(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>at(e,t))],at=(e,t)=>{let n=oe(e,t.dev),o=n.fskb??n.kb;return["/dev/"+Ee(n),n.fs,o,Math.min(o,(n.used??0)+e.usage(t.at)),t.at]};h.df=e=>{let[t,n]=E(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),o=V(e),s=ze(o).filter(i=>i[1]!==t.x);if(n.length&&(s=n.flatMap(i=>{let a=e.abs(i);return e.vfs.exists(a)?[ze(o).filter(u=>a===u[4]||a.startsWith(u[4]==="/"?"/":u[4]+"/")).sort((u,l)=>l[4].length-u[4].length)[0]]:(e.err(`df: ${i}: No such file or directory
`),[])})),!s.length)return 1;let r=i=>t.h?W(i*1024):i;if(t.i)return e.out(Ae([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...s.map(([i,,a,u,l])=>{let d=Math.round(a/16),c=o.inodes?.[l]??Math.round(u/a*d*.12);return[i,d,c,d-c,Math.ceil(c/d*100)+"%",l]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(Ae([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...s.map(([i,a,u,l,d])=>[i,...t.T?[a]:[],r(u),r(l),r(u-l),Math.ceil(l/u*100)+"%",d])],t.T?[2,3,4,5]:[1,2,3,4]))};h.lsblk=e=>{let[t]=E(e,"fpao:",{fs:"f"}),n=V(e),o=[];for(let i of n.disks){o.push([i,"disk",""]);let a=(u,l)=>{let d=n.lvm?.pv.find(f=>f.dev===u.name)?.vg,c=(n.lvm?.lv??[]).filter(f=>f.vg===d&&d);c.forEach((f,p)=>o.push([{...f,id:`${f.vg}/${f.name}`,name:`${f.vg}-${f.name}`},"lvm",l+(p===c.length-1?"└─":"├─")]))};i.parts.length||a(i,""),i.parts.forEach((u,l)=>{o.push([u,"part",l===i.parts.length-1?"└─":"├─"]),a(u,l===i.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${_("NAME",7)} FSTYPE FSVER LABEL     ${_("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+o.map(([a,,u])=>{let l=he(n,a)[0],d=l&&ze(n).find(c=>c[4]===l);return`${_(u+a.name,7)} ${_(a.fs??"",6)} ${_(a.fs==="ext4"?"1.0":"",5)} ${_(a.label??"",9)} ${_(a.uuid??"",38)} ${ne(d?W((d[2]-d[3])*1024):"",7)} ${ne(d?Math.ceil(d[3]/d[2]*100)+"%":"",6)} ${l??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let s=252,r=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+o.map(([i,a,u])=>{a==="disk"&&(r=0);let l=Math.max(7,...o.map(([d,,c])=>(c+d.name).length));return a==="lvm"?`${_(u+i.name,l)} 253:${_((n.lvm?.lv??[]).findIndex(d=>d.name===i.name.split("-").pop()),4)} 0 ${ne(i.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${he(n,i)[0]??""}
`:`${_(u+i.name,l)} ${s}:${_(a==="disk"?n.disks.indexOf(i)*16:n.disks.findIndex(d=>d.parts.includes(i))*16+ +/\d+$/.exec(i.name)[0]+0*r++,4)} 0 ${ne(i.size,5)}  0 ${a} ${he(n,i)[0]??""}
`}).join(""))};h.blkid=e=>{let t=V(e),n=e.args.find(o=>o[0]!=="-");if(!se(e)&&!n)return 2;for(let o of[...lt(t),...t.lvm?.lv??[]].filter(s=>s.fs&&(!n||"/dev/"+s.name===n||`/dev/${s.vg}/${s.name}`===n||"/dev/"+Ee(s)===n)))e.out(`/dev/${Ee(o)}: ${o.label?`LABEL="${o.label}" `:""}UUID="${o.uuid}" BLOCK_SIZE="4096" TYPE="${o.fs}"
`);e.sh.note("blkid")};var Dt=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),We=e=>t=>{let[n,o]=E(t,"L:Fqm:t:",{label:"L"}),s=V(t);if(!o[0])throw new I(`Usage: ${t.name} [-L volume-label] device`);if(!se(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${o[0]}: Permission denied while trying to determine filesystem size
`),1;let r=oe(s,o[0]);if(!r)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${o[0]} does not exist and no size was specified.
`),1;if(he(s,r).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${o[0]} is mounted; will not make a filesystem here!
`),1;if(r.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${o[0]}
This device has partitions: ${r.parts.map(i=>i.name).join(", ")}. Use one of them.
`),1;Object.assign(r,{fs:n.t??e,uuid:Dt(),label:n.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(r.kb/4)} 4k blocks and ${Math.round(r.kb/16)} inodes
Filesystem UUID: ${r.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),r.vg&&(r.fskb=r.kb),t.sh.note("mkfs",r.name)};h["mkfs.ext4"]=We("ext4");h.mkfs=e=>We("ext4")(e);h["mkfs.xfs"]=We("xfs");h.fdisk=async e=>{let[t,n]=E(e,"l"),o=V(e);if(!se(e))return e.err(`fdisk: cannot open ${n[0]??"/dev/vda"}: Permission denied
`),1;let s=c=>`Disk /dev/${c.name}: ${c.size.replace(/([GM])$/," $1iB")}, ${c.kb*1024} bytes, ${c.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${c.parts.length?"gpt":"none"}
${c.parts.length?`
Device      Size Type
${c.parts.map(f=>`/dev/${_(f.name,6)} ${ne(f.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(o.disks.filter(c=>!n[0]||"/dev/"+c.name===n[0]).map(s).join(`
`)),e.sh.note("fdisk-l"),0;let r=o.disks.find(c=>"/dev/"+c.name===n[0]);if(!r)return e.err(`fdisk: cannot open ${n[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let i=r.parts.map(c=>({...c})),a=!1,u=e.stdin?e.stdin.split(`
`):null,l=async c=>u?(e.out(c+`
`),u.length?u.shift():"q"):e.term.ask(c),d=()=>r.kb-i.reduce((c,f)=>c+f.kb,0);for(;;){let c=(await l(`
Command (m for help): `)).trim();if(c==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(c==="p")e.out(s({...r,parts:i}));else{if(c==="q")return 0;if(c==="g")i=[],a=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(c==="n"){if(d()<1024){e.out(`No free sectors available.
`);continue}let f=i.length+1,p=(await l(`Partition number (${f}-128, default ${f}): `)).trim()||f;await l("First sector (2048-, default 2048): ");let m=(await l("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),g=/^\+(\d+)([MG])$/.exec(m),b=g?g[1]*{M:1024,G:Mt}[g[2]]:d();if(b>d()){e.out(`Value out of range.
`);continue}i.push({name:r.name+p,size:W(b*1024),kb:b,parts:void 0}),a=!0,e.out(`
Created a new partition ${p} of type 'Linux filesystem' and of size ${W(b*1024).replace(/([GM])$/," $1iB")}.
`)}else if(c==="d"){let f=i.pop();a=!0,e.out(f?`Partition ${/\d+$/.exec(f.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(c==="w"){if(r.parts.some(f=>he(o,f).length)&&a)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;r.parts=i,delete r.fs;for(let f of i)e.vfs.put("/dev/"+f.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",r.name),0}else e.out(`${c}: unknown command
`)}}};function be(e,t,n,o){let s=oe(t,n);if(!s)return`mount: ${o}: special device ${n} does not exist.`;let r=e.tryGet(o);return!r||r.t!=="d"?`mount: ${o}: mount point does not exist.`:s.fs?t.mounts.some(i=>i.at===o)?`mount: ${o}: /dev/${s.name} already mounted on ${o}.`:(t.mounts.push({dev:dt(s),at:o,hide:{c:r.c,mode:r.mode,u:r.u,g:r.g}}),r.c=s.tree??=new Map,Object.assign(r,s.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",o),null):`mount: ${o}: wrong fs type, bad option, bad superblock on /dev/${s.name}, missing codepage or helper program, or other error.`}var He=e=>e.get("/etc/fstab").data.split(`
`).map((t,n)=>[t.replace(/#.*/,"").trim(),n+1]).filter(([t])=>t).map(([t,n])=>{let[o,s,r,i,a,u]=t.split(/\s+/);return{dev:o,at:s,fs:r,opt:i,d:a,p:u,i:n}});h.mount=e=>{let[t,n]=E(e,"at:o:vl",{all:"a"}),o=V(e);if(!n.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+o.mounts.map(a=>`/dev/${Ee(oe(o,a.dev))} on ${a.at} type ${oe(o,a.dev).fs} (${a.ro?"ro":"rw"},relatime)
`).join("")),0;if(!se(e))return e.err(`mount: ${n[1]??n[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let a=o.mounts.find(u=>u.at===e.abs(n.at(-1)??""));return a?(a.ro=/\bro\b/.test(t.o),e.sh.note("remount",(a.ro?"ro ":"rw ")+a.at),0):(e.err(`mount: ${n.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let a=0;for(let u of He(e.vfs)){if(/noauto/.test(u.opt)||u.fs==="swap"||u.at==="none"||o.mounts.some(d=>d.at===u.at))continue;let l=u.fs?be(e.vfs,o,u.dev,u.at):`mount: /etc/fstab: parse error at line ${u.i} -- ignored`;l&&(e.err((/special device/.test(l)?`mount: ${u.at}: can't find ${u.dev}.`:l)+`
`),a=32)}return e.sh.note("mount-a",a),a}let[s,r]=n;if(!r){let a=He(e.vfs).find(u=>u.at===e.abs(s)||u.dev===s);if(!a)return e.err(`mount: ${s}: can't find in /etc/fstab.
`),1;s=a.dev,r=a.at}let i=be(e.vfs,o,s,e.abs(r));if(i)return e.err(i+`
`),32;e.sh.note("mounted",e.abs(r))};h.umount=e=>{let t=V(e),[n,o]=E(e,"lf");if(!o[0])throw new I("Usage: umount [-l] source | directory");if(!se(e))return e.err(`umount: ${o[0]}: must be superuser to unmount.
`),32;let s=o[0],r=t.mounts.find(l=>l.at===e.abs(s)||"/dev/"+l.dev===s);if(!r)return e.err(`umount: ${s}: not mounted.
`),32;let i=t.open.some(l=>(l.path===r.at||l.path.startsWith(r.at+"/"))&&!l.dead&&(l.pid?e.sh.procs.get(l.pid):t.isActive((l.unit??"")+".service")));if(r.at==="/"||!n.l&&i||!n.l&&[e.sh.cwd,...e.sh.frames.map(l=>l.cwd)].some(l=>l===r.at||l.startsWith(r.at+"/")))return e.err(`umount: ${r.at}: target is busy.
`),32;let a=e.vfs.get(r.at),u=oe(t,r.dev);u.tree=a.c,u.meta={mode:a.mode,u:a.u,g:a.g},Object.assign(a,r.hide??{c:new Map}),t.mounts=t.mounts.filter(l=>l!==r),e.sh.note("unmounted",r.at)};h.findmnt=e=>{let t=V(e);if(e.args.includes("--verify")){let s=0;for(let r of He(e.vfs)){let i=[];r.fs?(!oe(t,r.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(r.dev)&&i.push(`[E] unreachable on boot required source: ${r.dev}`),r.at!=="none"&&!e.vfs.exists(r.at)&&i.push("[E] unreachable on boot required target: No such file or directory")):i.push("[E] parse error: not enough fields"),i.length&&(s+=i.length,e.out(`${r.at??r.dev}
   ${i.join(`
   `)}
`))}return e.out(s?`
0 parse errors, ${s} error${s>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",s),+!!s}let n=e.args.find(s=>s[0]!=="-"),o=t.mounts.filter(s=>!n||s.at===e.abs(n)||"/dev/"+s.dev===n);if(!o.length)return 1;e.out(Ae([["TARGET","SOURCE","FSTYPE","OPTIONS"],...o.map(s=>[s.at,"/dev/"+s.dev,oe(t,s.dev).fs,"rw,relatime"])]))};h.swapon=e=>{(e.args.includes("--show")||!e.args.length)&&e.out(`NAME      TYPE SIZE USED PRIO
/swap.img file   2G   0B   -2
`)};h.truncate=e=>{let[t,n]=E(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new I(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let o=/^(\d+)([KMG]?)$/.exec(t.s);if(!o)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let s=o[1]*{"":1,K:1024,M:1048576,G:1073741824}[o[2]];for(let r of n){let i=e.abs(r);e.vfs.tryGet(i,{who:e.who})||e.vfs.write(i,"",e.who);let a=e.vfs.get(i,{who:e.who});if(!e.vfs.can(a,"w",e.who))throw new xe("EACCES",i);s<4e6?(a.data=a.data.slice(0,s).padEnd(s,"\0"),delete a.fake):a.fake=s,a.m=e.sh.now(),e.vfs.changed("write",i),e.sh.note("truncated",i)}};h.lsof=e=>{let t=V(e),n=e.args.join(" "),o=[],s=(r,i,a,u,l,d,c,f)=>o.push([r.slice(0,9),i,a,u,l,d,c,f]);if(/-i/.test(n)){let r=+/:(\d+)/.exec(n)?.[1];for(let i of e.sh.net.listen)(!r||i.port===r)&&s(i.name,i.pid??1,e.sh.procs.get(i.pid)?.user??"root","6u","IPv4","0t0",i.proto.toUpperCase(),`${i.addr==="0.0.0.0"?"*":i.addr}:${i.port} (LISTEN)`);se(e)||o.splice(0,99,...o.filter(i=>i[2]===e.who.name))}else{let r=e.args.find(i=>i[0]==="/");for(let i of t.open){let a=t.state[(i.unit??"").replace(/(\.service)?$/,".service")];!a?.pid&&!i.pid||/\+L1/.test(n)&&!i.dead||r&&!i.path.startsWith(r)||i.pid&&!e.sh.procs.get(i.pid)||s(a?.name??e.sh.procs.get(i.pid)?.name??i.unit,a?.pid??i.pid,e.sh.procs.get(a?.pid??i.pid)?.user??"root","3w","REG",String(i.node?.fake??4096),"131"+i.path.length*97,i.path+(i.dead?" (deleted)":""))}se(e)||o.splice(0,99)}if(!o.length)return e.sh.note("lsof",n),1;e.out(Ae([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...o],[1,3,5])),e.sh.note("lsof",n)};h.fuser=e=>{let t=V(e),n=e.args.find(r=>r[0]==="/"),o=e.args.some(r=>/^-\w*m/.test(r)),s=t.open.filter(r=>(r.path===n||o&&r.path.startsWith(n+"/"))&&(!r.pid||e.sh.procs.get(r.pid)));if(!s.length)return 1;e.out(`${n}: ${s.map(r=>t.st((r.unit??"")+".service").pid??r.pid).join(" ")}
`)};var Oe=class{constructor(t=[],{start:n=1200,critical:o=[]}={}){this.list=[],this.next=n,this.listeners=new Set,this.critical=new Set(o);for(let s of t)this.add(s)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,n){for(let o of[...this.listeners])o(t,n)}add(t){let n={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return n.pid??=this.next++,n.base=n.cpu,n.name??=n.cmd.split(" ")[0].split("/").pop(),this.list.push(n),n}spawn(t){this.next+=1+Math.floor(Math.random()*4);let n=this.add({start:"now",...t});return this.changed("spawn",n),n}get(t){return this.list.find(n=>n.pid===+t)}kids(t){return this.list.filter(n=>n.ppid===+t)}drop(t){let n=this.list.findIndex(o=>o.pid===t);if(n>=0){let[o]=this.list.splice(n,1);this.changed("exit",o)}}kill(t,n=15,o=null){let s=this.get(t);return s?o&&o.name!=="root"&&s.user!==o.name?"EPERM":n===0?"ok":n===19||n===20?(s.stat="T",s.base=s.cpu=0,this.changed("stop",s),"ok"):n===18?(s.stat="S",this.changed("cont",s),"ok"):s.stubborn&&n!==9?(this.changed("ignored",s),"ok"):(this.drop(s.pid),s.onKill?.(n),this.changed("killed",s),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};var N=(e,t)=>String(e).padStart(t),le=(e,t)=>String(e).padEnd(t),R=e=>e.who.name==="root",O=e=>e.vfs.sys,de=(e,t=[])=>{let n=[];return e.forEach(o=>o.forEach((s,r)=>{n[r]=Math.max(n[r]??0,String(s).length)})),e.map(o=>o.map((s,r)=>t.includes(r)?N(s,n[r]):r===o.length-1?s:le(s,n[r])).join(" ")+`
`).join("")},Re=e=>O(e)?.pkgs,ut=h.apt,It=h.dpkg,bt=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,Lt=e=>{let t=[],n=o=>{let s=e.tryGet(o)?.data;s?.split(`
`).forEach((r,i)=>{let a=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(r.trim());a&&t.push({file:o,line:i+1,opt:a[1]??"",url:a[2],suite:a[3]})})};n("/etc/apt/sources.list");for(let o of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())o.endsWith(".list")&&n("/etc/apt/sources.list.d/"+o);return t},Ke=(e,t,n=new Set)=>{for(let o of e[t]?.deps??[])n.has(o)||(n.add(o),Ke(e,o,n));return n},D=(e,t)=>e[t]?.st==="ii",Te=e=>Object.keys(e).filter(t=>D(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),pt=e=>{let t=new Set;for(let n of Object.keys(e))D(e,n)&&!e[n].auto&&(t.add(n),Ke(e,n,t));return Object.keys(e).filter(n=>D(e,n)&&e[n].auto&&!t.has(n))},ct=(e,t,n,o)=>{let s=t[n];s.st="ii",s.ver=o??s.cand??s.ver;for(let i of s.files??[])(!e.vfs.tryGet(i)||s.bad===i)&&e.vfs.put(i,{data:"ELF"+n,bin:!0,mode:493});s.bad&&delete s.bad;for(let[i,a]of Object.entries(s.conf??{}))e.vfs.exists(i)||e.vfs.put(i,{data:a});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let r=e.vfs.tryGet("/var/log/dpkg.log");r&&(r.data+=`${Y("%F %T",e.sh.now())} status installed ${n}:amd64 ${s.ver}
`)},Pt=(e,t,n,o)=>{let s=t[n];s.st=o||!Object.keys(s.conf??{}).length?"un":"rc";for(let r of s.files??[])e.vfs.exists(r)&&e.vfs.remove(r,null);if(o)for(let r of Object.keys(s.conf??{}))e.vfs.exists(r)&&e.vfs.remove(r,null);s.unit&&O(e).stop(s.unit)};h.apt=async e=>{let t=Re(e);if(!t)return ut(e);let[n,o]=E(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[s,...r]=o,i=async l=>{e.tty&&await e.wait(l)};if(!s)return ut(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(s)&&!R(e)&&!n.s)return e.err(bt),100;let a=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,u=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(s==="update"){if(!R(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let l=0,d=0,c=[];for(let p of Lt(e.vfs)){d++;let m=!/ubuntu\.test|harbourline\.lab/.test(p.url),g=/signed-by=(\S+)/.exec(p.opt)?.[1],b=/harbourline\.lab/.test(p.url)&&!(g&&e.vfs.exists(g));e.out(`${m||b?"Err":"Hit"}:${d} ${p.url} ${p.suite} ${m?`Release
  404  Not Found`:b?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await i(180),m&&c.push(`E: The repository '${p.url} ${p.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),b&&c.push(`E: The repository '${p.url} ${p.suite} InRelease' is not signed.
`),(m||b)&&l++}if(e.out(`Reading package lists... Done
`),l)return e.err(c.join("")),e.sh.note("apt","update-failed"),100;for(let p of Object.values(t))p.later&&(Object.assign(p,p.later),delete p.later);let f=Te(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${f?`${f} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),O(e).fresh=!0,e.sh.note("apt","update"),0}if(s==="list"){let l=Object.keys(t).sort().filter(d=>(n.U?Te(t).includes(d):n.I?D(t,d):!0)&&(!r.length||r.some(c=>new RegExp("^"+c.replace(/\*/g,".*")+"$").test(d))));return e.out(`Listing... Done
`+l.map(d=>{let c=t[d],f=Te(t).includes(d);return`${e.tty?ae.grn+d+ae.r:d}/${c.from??"noble"}${f?"":D(t,d)?",now":""} ${c.cand??c.ver} amd64${f?` [upgradable from: ${c.ver}]`:D(t,d)?` [installed${c.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(s==="show"){let l=t[r[0]];return l?(e.out(`Package: ${r[0]}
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
`),100)}if(s==="policy")return h["apt-cache"]({...e,args:["policy",...r]});if(s==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([l,d])=>(l+d.d).toLowerCase().includes((r[0]??"").toLowerCase())).map(([l,d])=>`${l}/${d.from??"noble"} ${d.cand??d.ver} amd64${D(t,l)?" [installed]":""}
  ${d.d}

`).join("")),e.sh.note("apt","search"),0;if(s==="clean"||s==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(s)){let l=Te(t),d=l.filter(f=>t[f].hold),c=l.filter(f=>!t[f].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${d.length?`The following packages have been kept back:
  ${d.join(" ")}
`:""}${c.length?`The following packages will be upgraded:
  ${c.join(" ")}
`:""}${c.length} upgraded, 0 newly installed, 0 to remove and ${d.length} not upgraded.
`),!c.length||n.s)return 0;if(!await u())return e.out(`Abort.
`),1;for(let f of c){e.out(`Preparing to unpack .../${f}_${t[f].cand}_amd64.deb ...
Unpacking ${f} (${t[f].cand}) over (${t[f].ver}) ...
Setting up ${f} (${t[f].cand}) ...
`),await i(200);let p=t[f].bad;if(ct(e,t,f),t[f].bad=p,/^linux-image|^libc6/.test(f)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let m=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(m?.data??"")+f+`
`})}}return e.sh.note("apt","upgrade"),0}if(s==="install"){e.out(a);let l=[];for(let f of r){let[p]=f.split("=");if(!t[p])return e.err(`E: Unable to locate package ${p}
`),100;if(t[p].hold&&D(t,p))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(D(t,p)&&!n.R&&!(t[p].cand&&t[p].cand!==t[p].ver)){e.out(`${p} is already the newest version (${t[p].ver}).
`),t[p].auto=!1;continue}l.push(p)}let d=[...new Set(l.flatMap(f=>[...Ke(t,f)]))].filter(f=>!D(t,f)&&!l.includes(f));if(!l.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let c=[...l.filter(f=>!D(t,f)),...d];if(d.length&&e.out(`The following additional packages will be installed:
  ${d.join(" ")}
`),c.length&&e.out(`The following NEW packages will be installed:
  ${c.join(" ")}
`),e.out(`${l.length-l.filter(f=>!D(t,f)).length} ${n.R?"reinstalled":"upgraded"}, ${c.length} newly installed, 0 to remove.
`),n.s)return 0;if(d.length&&!await u())return e.out(`Abort.
`),1;for(let f of[...d,...l])e.out(`Unpacking ${f} (${t[f].cand??t[f].ver}) ...
Setting up ${f} (${t[f].cand??t[f].ver}) ...
`),await i(240),ct(e,t,f),t[f].auto=d.includes(f),e.sh.note("pkg-installed",f);return e.sh.note("apt","install"),0}if(s==="remove"||s==="purge"||s==="autoremove"){e.out(a);let l=s==="purge"||n.P,d=s==="autoremove"?pt(t):r.filter(m=>t[m]?D(t,m)||l&&t[m].st==="rc"?!0:(e.out(`Package '${m}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${m}
`),!1)),c=s==="autoremove"?[]:Object.keys(t).filter(m=>D(t,m)&&!d.includes(m)&&(t[m].deps??[]).some(g=>d.includes(g))),f=[...d,...c];if(f.length&&e.out(`The following packages will be REMOVED:
  ${f.map(m=>m+(l?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${f.length} to remove.
`),!f.length||n.s)return 0;if(!await u())return e.out(`Abort.
`),1;for(let m of f)e.out(`Removing ${m} (${t[m].ver}) ...
${l?`Purging configuration files for ${m} (${t[m].ver}) ...
`:""}`),await i(160),Pt(e,t,m,l),e.sh.note("pkg-removed",m);let p=pt(t);return p.length&&s!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${p.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",s),0}return e.err(`E: Invalid operation ${s}
`),100};h["apt-get"]=h.apt;h["apt-cache"]=e=>{let t=Re(e)??{},[n,...o]=e.args;if(n==="policy"){for(let s of o){let r=t[s];r&&e.out(`${s}:
  Installed: ${D(t,s)?r.ver:"(none)"}
  Candidate: ${r.hold?r.ver:r.cand??r.ver}
  Version table:
     ${r.cand??r.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${r.from??"noble"}/main amd64 Packages
${D(t,s)?` *** ${r.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",o[0]??""),0}if(n==="depends"||n==="rdepends"){let s=o[0];return e.out(s+`
`+(n==="depends"?t[s]?.deps??[]:Object.keys(t).filter(r=>t[r].deps?.includes(s))).map(r=>`  ${n==="depends"?"Depends: ":""}${r}
`).join("")),0}if(n==="search"||n==="show")return h.apt({...e,args:[n,...o]});throw new I(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};h["apt-mark"]=e=>{let t=Re(e)??{},[n,...o]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(s=>t[s].hold).map(s=>s+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(s=>D(t,s)&&!!t[s].auto==(n==="showauto")).sort().map(s=>s+`
`).join("")),0;if(!R(e))return e.err(bt),100;for(let s of o){if(!t[s])return e.err(`E: Unable to locate package ${s}
`),100;n==="hold"?(t[s].hold=!0,e.out(`${s} set on hold.
`)):n==="unhold"?(t[s].hold=!1,e.out(`Canceled hold on ${s}.
`)):(n==="auto"||n==="manual")&&(t[s].auto=n==="auto",e.out(`${s} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};h.dpkg=e=>{let t=Re(e);if(!t)return It(e);let[n,o]=E(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let s=Object.keys(t).sort().filter(r=>["ii","rc"].includes(t[r].st)&&(!o.length||o.some(i=>new RegExp("^"+i.replace(/\*/g,".*")+"$").test(r))));return s.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+de([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...s.map(r=>[`${t[r].hold?"hi":t[r].st}  ${r}`,t[r].ver,"amd64",t[r].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${o[0]}
`),1)}if(n.L){for(let s of o){if(!t[s]||!D(t,s))return e.err(`dpkg-query: package '${s}' is not installed
`),1;e.out(["/.",...t[s].files??[],`/usr/share/doc/${s}`,...Object.keys(t[s].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let s=0;for(let r of o){let i=z(r),a=Object.keys(t).flatMap(u=>(t[u].files??[]).filter(l=>l===r||l.replace(/^\/usr/,"")===r||!r.includes("/")&&l.includes(i)).map(l=>`${u}: ${l}`));a.length?e.out(a.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${r}
`),s=1)}return e.sh.note("dpkg-S"),s}if(n.V){let s=0;for(let r of o.length?o:Object.keys(t))D(t,r)&&t[r].bad&&(e.out(`??5??????   ${t[r].bad}
`),s=1);return e.sh.note("dpkg-V"),s}if(n.s){let s=o[0];return t[s]?(e.out(`Package: ${s}
Status: ${t[s].hold?"hold":"install"} ok ${D(t,s)?"installed":"config-files"}
Architecture: amd64
Version: ${t[s].ver}
Description: ${t[s].d}
`),0):(e.err(`dpkg-query: package '${s}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var Ct=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),ce=1048576,Ve=e=>e.lvm??={pv:[],vg:{},lv:[]},Ne=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:ce,t:ce*1024,"":1024}[t[2].toLowerCase()]):NaN},X=e=>e>=ce?(e/ce).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",we=(e,t)=>{let n=Ve(e),o=n.pv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0),s=n.lv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0);return{tot:o,free:o-s}},J=e=>t=>R(t)?e(t,O(t),Ve(O(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),Ye=(e,t)=>{let n=t.replace(/^\/dev\//,"");return Ve(e).lv.find(o=>`${o.vg}/${o.name}`===n||`mapper/${o.vg}-${o.name}`===n||/^UUID=/.test(t)&&o.uuid===t.slice(5))??null};h.pvcreate=J((e,t,n)=>{let o=0;for(let s of e.args.filter(r=>r[0]==="/")){let r=Ct(t).find(i=>"/dev/"+i.name===s);if(!r){e.err(`  No device found for ${s}.
`),o=5;continue}if(r.parts?.length||t.mounts.some(i=>i.dev===r.name)||n.pv.some(i=>i.dev===r.name)){e.err(`  Cannot use ${s}: ${n.pv.some(i=>i.dev===r.name)?"it is already a physical volume":r.parts?.length?"device is partitioned":"device is in use"}
`),o=5;continue}n.pv.push({dev:r.name,kb:r.kb-4096,vg:null}),r.fs="LVM2_member",e.out(`  Physical volume "${s}" successfully created.
`),e.sh.note("pvcreate",r.name)}return o});h.vgcreate=J((e,t,n)=>{let[o,...s]=e.args;return n.vg[o]?(e.err(`  A volume group called ${o} already exists.
`),5):s.length?(n.vg[o]={},h.vgextend({...e,args:[o,...s],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});h.vgextend=J((e,t,n)=>{let[o,...s]=e.args;if(!n.vg[o])return e.err(`  Volume group "${o}" not found
  Cannot process volume group ${o}
`),5;for(let r of s){let i=n.pv.find(a=>"/dev/"+a.dev===r);if(!i){let a=h.pvcreate({...e,name:"pvcreate",args:[r]});if(a)return a;i=n.pv.find(u=>"/dev/"+u.dev===r)}if(!i)return e.err(`  Device ${r} not found.
`),5;if(i.vg)return e.err(`  Physical volume '${r}' is already in volume group '${i.vg}'
`),5;i.vg=o}e.out(`  Volume group "${o}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",o)});h.lvcreate=J((e,t,n)=>{let[o,s]=E(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),r=s[0];if(!n.vg[r])return e.err(`  Volume group "${r??""}" not found
`),5;let i=we(t,r).free,a=o.l?/^(\d+)%(FREE|VG)$/.test(o.l)?Math.floor(i*parseInt(o.l)/100):+o.l*4096:Ne(o.L);if(!(a>0))return e.err(`  Please specify either size or extents.
`),3;if(a>i)return e.err(`  Volume group "${r}" has insufficient free space (${Math.floor(i/4096)} extents): ${Math.ceil(a/4096)} required.
`),5;let u=o.n??"lvol"+n.lv.length;if(n.lv.some(d=>d.vg===r&&d.name===u))return e.err(`  Logical Volume "${u}" already exists in volume group "${r}"
`),5;let l={name:u,vg:r,kb:a,size:X(a)};n.lv.push(l),e.vfs.put(`/dev/${r}/${u}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${u}" created.
`),e.sh.note("lvcreate",u)});var yt=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);h.lvextend=J((e,t,n)=>{let[o,s]=E(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),r=Ye(t,s[0]??"")??n.lv.find(d=>`${d.vg}/${d.name}`===s[0]);if(!r)return e.err(`  Failed to find logical volume "${(s[0]??"").replace("/dev/","")}"
`),5;let i=we(t,r.vg).free,a=/^(\+?)(\d+)%(FREE|VG)$/.exec(o.l??""),u=a?Math.floor(i*a[2]/100):o.L?o.L[0]==="+"?Ne(o.L):Ne(o.L)-r.kb:NaN;if(!(u>0))return e.err(Number.isNaN(u)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(u>i)return e.err(`  Insufficient free space: ${Math.ceil(u/4096)} extents needed, but only ${Math.floor(i/4096)} available
`),5;let l=r.kb;if(r.kb+=u,r.size=X(r.kb),r.fskb??=l,e.out(`  Size of logical volume ${r.vg}/${r.name} changed from ${X(l)} to ${X(r.kb)}.
  Logical volume ${r.vg}/${r.name} successfully resized.
`),e.sh.note("lvextend",r.name),o.r)return yt(e,r)});h.resize2fs=e=>{if(!R(e))return e.err(`open: Permission denied while opening device
`),1;let t=Ye(O(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):yt(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};h.lvremove=J(async(e,t,n)=>{let[o,s]=E(e,"fy"),r=Ye(t,s[0]??"");if(!r)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(i=>i.dev===`${r.vg}/${r.name}`))return e.err(`  Logical volume ${r.vg}/${r.name} contains a filesystem in use.
`),5;if(!o.f&&!o.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${r.vg}/${r.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(i=>i!==r),e.out(`  Logical volume "${r.name}" successfully removed.
`)});h.pvs=J((e,t,n)=>{e.out(de([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(o=>{let s=n.pv.filter(a=>a.vg===o.vg),r=o.vg?we(t,o.vg).free:o.kb,i=s.at(-1)===o;return["  /dev/"+o.dev,o.vg??"","lvm2","a--",X(o.kb),X(o.vg?i?Math.min(o.kb,r):Math.max(0,r-s.slice(s.indexOf(o)+1).reduce((a,u)=>a+u.kb,0)):o.kb)]})],[4,5])),e.sh.note("lvm-look")});h.pvdisplay=h.pvs;h.vgs=J((e,t,n)=>{e.out(de([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(o=>["  "+o,n.pv.filter(s=>s.vg===o).length,n.lv.filter(s=>s.vg===o).length,0,"wz--n-",X(we(t,o).tot),X(we(t,o).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});h.vgdisplay=h.vgs;h.lvs=J((e,t,n)=>{e.out(de([["  LV","VG","Attr","LSize"],...n.lv.map(o=>["  "+o.name,o.vg,"-wi-ao----",X(o.kb)])],[3])),e.sh.note("lvm-look")});h.lvdisplay=h.lvs;h.fallocate=e=>{let[t,n]=E(e,"l:",{"length:":"l"}),o=Ne(t.l);if(!n[0]||!(o>0))throw new I("Usage: fallocate -l length file");let s=e.abs(n[0]);e.vfs.write(s,"",e.who),e.vfs.get(s).fake=o*1024,e.sh.note("fallocate",s)};h.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!R(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${W(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};h.swapon=e=>{let t=O(e),n=t.swap??=[{name:"/swap.img",kb:2*ce}],o=e.args.find(i=>i[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(de([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((i,a)=>[i.name,"file",W(i.kb*1024),"0B",String(-2-a)])],[2,3,4])),0;if(!R(e))return e.err(`swapon: ${o}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!o)throw new I("Usage: swapon [options] [file]");let s=e.abs(o),r=e.vfs.tryGet(s);if(!r)return e.err(`swapon: cannot open ${s}: No such file or directory
`),255;if(!r.swap)return e.err(`swapon: ${s}: read swap header failed
`),255;r.mode&63&&e.err(`swapon: ${s}: insecure permissions ${r.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:s,kb:r.fake/1024}),e.sh.note("swapon",s)};h.swapoff=e=>{let t=O(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*ce}]).filter(n=>n.name!==e.abs(e.args[0]??""))};h["fsck.ext4"]=e=>{let t=e.args.find(s=>s[0]==="/"),n=O(e),o=(t??"").replace("/dev/","");if(n.mounts.some(s=>s.dev===o)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",o)};h.fsck=h["fsck.ext4"];function vt(e){let t={},n=e.tryGet("/etc/netplan"),o=null;for(let r of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(r))continue;let i=[],a=null;for(let[u,l]of n.c.get(r).data.split(`
`).entries()){if(/\t/.test(l)){o=`/etc/netplan/${r}:${u+1}:1: Invalid YAML: tabs are not allowed for indent:
${l}
^`;break}let d=l.replace(/#.*/,"");if(!d.trim())continue;let c=d.search(/\S/);for(;i.length&&i.at(-1)[0]>=c&&!(d.trim()[0]==="-"&&i.at(-1)[0]===c);)i.pop();let f=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(d),p=/^\s*-\s+(\S.*)$/.exec(d),m=i.map(g=>g[1]).join(".");if(p&&!f){(t[m]??=[]).push(p[1].trim().replace(/["']/g,""));continue}if(!f){o=`/etc/netplan/${r}:${u+1}:${c+1}: Invalid YAML: did not find expected key:
${l}
${" ".repeat(c)}^`;break}if(f[3]==="")i.push([c+(f[1]?.length??0),f[2]]);else{let g=f[3].trim().replace(/^["']|["']$/g,""),b=[...i.map(k=>k[1]),f[2]].join(".");t[b]=/^\[.*\]$/.test(g)?g.slice(1,-1).split(",").map(k=>k.trim().replace(/["']/g,"")):g,f[1]&&!i.some(k=>k[0]>c)&&i.push([c+1,""])}}}let s={};for(let[r,i]of Object.entries(t)){let a=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(r);if(!a)continue;let u=s[a[1]]??={};a[2]==="addresses"?u.addr=[].concat(i):a[2]==="nameservers.addresses"?u.dns=[].concat(i):a[2]==="dhcp4"?u.dhcp=i==="true"||i==="yes":/routes.*via$/.test(a[2])?u.gw=i:/routes.*to$/.test(a[2])?u.to=i:a[2]==="gateway4"&&(u.gw=i)}return{I:s,err:o}}var jt=e=>e.nics,_t=(e,t)=>{let{I:n,err:o}=vt(e.vfs);if(o)return o;for(let[s,r]of Object.entries(n)){for(let a of r.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(a))return`/etc/netplan: address '${a}' is missing /prefixlength`;let i=jt(t).find(a=>a.name===s);i&&(i.addr=r.dhcp?i.dhcp??i.addr:r.addr??[],i.up=!0),r.gw&&(t.gw=r.gw),r.dns&&(t.dns=r.dns)}return null},Ut=e=>!e.gw||e.gw===e.goodgw,ft=h.ip,mt=h.ping;h.netplan=async e=>{let t=O(e),[n]=e.args;if(!t.nics)throw new I("netplan: this server is not managed by netplan");if(n==="get"){for(let i of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+i,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new I(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!R(e))return e.err(`Permission denied: you must be root.
`),1;let{err:o}=vt(e.vfs);if(o)return e.err(o+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let s={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},r=_t(e,t);if(r)return Object.assign(t,s),e.err(r+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,s):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};h.ip=e=>{let t=O(e);if(!t?.nics)return ft(e);let n=e.args.filter(u=>u[0]!=="-"),o=e.args.some(u=>/^-br/.test(u)),[s,r]=n,i=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],a=u=>u.replace(/\d+\/\d+$/,"255");if(/^a/.test(s??"")){if(["add","del"].includes(r)){if(!R(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=t.nics.find(d=>d.name===n[n.indexOf("dev")+1]);return l?(r==="add"?l.addr=[...l.addr??[],n[2]]:l.addr=l.addr.filter(d=>d!==n[2]),e.sh.note("ip-"+r,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let u=n.find(l=>i.some(d=>d.name===l));return e.out(i.filter(l=>!u||l.name===u).map((l,d)=>o?`${le(l.name,16)} ${le(l.name==="lo"?"UNKNOWN":l.up?"UP":"DOWN",14)} ${(l.addr??[]).join(" ")} 
`:`${i.indexOf(l)+1}: ${l.name}: <${l.name==="lo"?"LOOPBACK,UP,LOWER_UP":l.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${l.name==="lo"?65536:1500} qdisc ${l.up?"fq_codel":"noop"} state ${l.name==="lo"?"UNKNOWN":l.up?"UP":"DOWN"} group default qlen 1000
    link/${l.name==="lo"?"loopback":"ether"} ${l.mac} brd ff:ff:ff:ff:ff:ff
${(l.addr??[]).map(c=>`    inet ${c}${l.name==="lo"?"":" brd "+a(c)} scope ${l.name==="lo"?"host":"global"} ${l.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(s??"")){if(r==="add"||r==="replace"||r==="del"){if(!R(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let u=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=r==="del"?null:u),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(u=>u.up).flatMap(u=>(u.addr??[]).map(l=>`${l.replace(/\d+\/(\d+)$/,"0/$1")} dev ${u.name} proto kernel scope link src ${l.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(s??"")&&r==="set"){if(!R(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let u=t.nics.find(l=>n.includes(l.name));return u&&(u.up=n.includes("up")),0}return ft(e)};var Xe=e=>{let t=O(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=h[e];h[e]=n=>{if(Xe(n))return t(n);let s=(n.args.find(i=>/[a-z]/i.test(i)&&i[0]!=="-"&&i[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],r=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(i=>i.replace(/#.*/,"").split(/\s+/).slice(1).includes(s));return/^[\d.]+$/.test(s)||r&&!["dig","host","nslookup"].includes(e)||s==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${O(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${s}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${s}
`,wget:`wget: unable to resolve host address '${s}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${s}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",s),1)}}h.ping=async e=>{let t=O(e);if(!t?.nics)return mt(e);let n=e.args.filter(a=>a[0]!=="-").find(a=>/[.a-z]/.test(a))??"",o=/^[\d.]+$/.test(n),s=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(a=>a.replace(/#.*/,"").trim().split(/\s+/)).find(a=>a.slice(1).includes(n));if(!o&&!s&&!Xe(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let r=o?n:s?.[0]??e.sh.net.dns?.[n],i=r&&(r.startsWith("127.")||t.nics.some(a=>a.up&&(a.addr??[]).some(u=>u.split(".").slice(0,3).join(".")===r.split(".").slice(0,3).join("."))));return r&&!i&&!Ut(t)?(e.out(`PING ${n} (${r}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(s&&e.sh.net.dns&&(e.sh.net.dns[n]??=r),mt(e))};h.resolvectl=e=>{let t=O(e),[n,o]=e.args;if(n==="query"){if(!Xe(e))return e.err(`${o}: resolve call failed: All attempts to contact name servers or networks failed
`),1;let s=e.sh.net.dns?.[o];return s?(e.out(`${o}: ${s}  -- link: eth0
`),0):(e.err(`${o}: resolve call failed: Name '${o}' not found
`),1)}e.out(`Global
         Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
  resolv.conf mode: stub

Link 2 (eth0)
    Current Scopes: DNS
Current DNS Server: ${t?.dns?.[0]??"10.20.4.2"}
       DNS Servers: ${(t?.dns??["10.20.4.2"]).join(" ")}
        DNS Domain: harbourline.lab
`),e.sh.note("resolvectl")};var ht={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};h.ufw=async e=>{let t=O(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},o=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!R(e))return e.err(`ERROR: You need to be root to run this script
`),1;let s,r=u=>[u.to,u.act+(u.v6,""),u.from];if(/^status/.test(o))return n.on?(e.out(`Status: active
${/verbose/.test(o)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?de([.../numbered/.test(o)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((u,l)=>{let d=r(u);return[(/numbered/.test(o)?`[${N(l+1,2)}] `:"")+le(d[0],26),le(d[1],11),d[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(o==="enable"){let u=n.rules.some(l=>/^22(\/tcp)?$/.test(l.to)&&/ALLOW|LIMIT/.test(l.act));if(e.sh.frames.length||e.tty){let l=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(l))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",u?"safe":"locked"),0}if(o==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(o==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(s=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(o))return n[s[2]==="outgoing"?"out":"inn"]=s[1],e.out(`Default ${s[2]??"incoming"} policy changed to '${s[1]}'
(be sure to update your rules accordingly)
`),0;if(s=/^delete (\d+)$/.exec(o)){let u=n.rules[s[1]-1];return u?(/^y/i.test(await e.term.ask(`Deleting:
 ${u.act.toLowerCase().replace(" in","")} ${u.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(s[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+s[1]+`'
`),1)}let i=/^delete /.test(o),a=o.replace(/^delete /,"");if(s=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(a)){let u=s[2]?s[3]?s[3]+(s[4]?"/"+s[4]:""):"Anywhere":s[5],l=String(u).toLowerCase();if(ht[l])u=ht[l]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(u))return e.err("ERROR: Could not find a profile matching '"+u+`'
`),1;let d={to:String(u),act:s[1].toUpperCase()+" IN",from:s[2]&&s[2]!=="any"?s[2]:"Anywhere"};if(i){let c=n.rules.findIndex(f=>f.to.replace("/tcp","")===d.to.replace("/tcp","")&&f.act===d.act&&f.from===d.from);if(c<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(c,1),e.out(`Rule deleted
`)}else n.rules.some(c=>c.to===d.to&&c.act===d.act&&c.from===d.from)?e.out(`Skipping adding existing rule
`):(n.rules.push(d),e.out(n.on?`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var Ft={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};h.sysctl=e=>{let t=O(e),n=t.ctl??={...Ft,"kernel.hostname":e.sh.host},[o,s]=E(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),r=(a,u)=>a in n?(n[a]=u,e.out(`${a} = ${u}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),1);if(o.a)return e.out(Object.keys(n).sort().map(a=>`${a} = ${n[a]}
`).join("")),e.sh.note("sysctl","a"),0;if(o.S||o.p){if(!R(e))return e.err(`sysctl: permission denied
`),1;let a=o.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(u=>"/etc/sysctl.d/"+u),"/etc/sysctl.conf"]:[e.abs(s[0]??"/etc/sysctl.conf")];for(let u of a){let l=e.vfs.tryGet(u)?.data;if(l!=null){o.S&&e.out(`* Applying ${u} ...
`);for(let d of l.split(`
`)){let c=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(d);c&&d.trim()[0]!=="#"&&r(c[1],c[2])}}}return e.sh.note("sysctl","load"),0}let i=0;for(let a of s){let u=/^([\w.]+)=(.*)$/.exec(a);if(u){if(!R(e)){e.err(`sysctl: permission denied on key "${u[1]}"
`),i=1;continue}i=r(u[1],u[2])||i,e.sh.note("sysctl","w")}else a in n?e.out(o.n?n[a]+`
`:`${a} = ${n[a]}
`):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),i=1)}return i};var qe={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};h.lsmod=e=>{let t=O(e).mods??={...qe};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[o,s,r]])=>`${le(n,20)} ${N(o,8)}  ${s}${r?" "+r:""}
`).join("")),e.sh.note("lsmod")};h.modprobe=e=>{let t=O(e).mods??={...qe},[n,o]=E(e,"rv");if(!R(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${o[0]}': Operation not permitted
`),1;let s=o[0];if(n.r)return t[s]?t[s][1]?(e.err(`modprobe: FATAL: Module ${s} is in use.
`),1):(delete t[s],e.sh.note("mod-out",s),0):(e.err(`modprobe: FATAL: Module ${s} is not loaded.
`),1);if(t[s])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(i=>new RegExp(`^install ${s} /bin/(false|true)`,"m").test(i.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${s}: retcode 1
modprobe: ERROR: could not insert '${s}': Invalid argument
`),e.sh.note("mod-blocked",s),1;if(!{...qe,dccp:1,sctp:1,cramfs:1,wireguard:1}[s])return e.err(`modprobe: FATAL: Module ${s} not found in directory /lib/modules/6.8.0-49-generic
`),1;t[s]=[94208,0],e.sh.note("mod-in",s)};h.rmmod=e=>h.modprobe({...e,args:["-r",...e.args]});h.modinfo=e=>{let t=e.args[0];e.out(`filename:       /lib/modules/6.8.0-49-generic/kernel/${t}.ko.zst
license:        GPL
description:    ${{usb_storage:"USB Mass Storage driver for Linux",ext4:"Fourth Extended Filesystem",floppy:"Floppy disk driver",wireguard:"WireGuard secure network tunnel"}[t]??t}
name:           ${t}
vermagic:       6.8.0-49-generic SMP preempt mod_unload
`)};h["update-grub"]=e=>{if(!R(e))return e.err(`grub-mkconfig: You must run this as root
`),1;let t=e.vfs.tryGet("/etc/default/grub")?.data??"",n=s=>new RegExp(`^${s}=["']?([^"'\\n]*)`,"m").exec(t)?.[1]??"";e.err(`Sourcing file \`/etc/default/grub'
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
`,mode:292}),e.sh.note("update-grub")};var wt=e=>{let t=O(e),n=e.sh.procs.list,o=n.reduce((i,a)=>i+a.cpu,0)/100,s=n.filter(i=>i.stat[0]==="D").length,r=o+s+.08;return[r,t?.load5??r*.96,t?.load15??r*.9]},Gt=h.uptime;h.uptime=e=>{if(!O(e)?.perf)return Gt(e);e.out(` ${Y("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${wt(e).map(t=>t.toFixed(2)).join(", ")}
`)};var Je=e=>{let n=38e4+e.sh.procs.list.reduce((r,i)=>r+i.rss,0),o=4001280,s=Math.max(12e4,Math.min(1139316,o-n-9e4));return{tot:o,used:Math.min(n,o-6e4),cache:s,free:Math.max(41e3,o-n-s),sw:O(e).swused??0}},zt=h.free;h.free=e=>{if(!O(e)?.perf)return zt(e);let[t]=E(e,"hmgbs:"),n=t.h?s=>W(s*1024).replace(/([KMG])$/,"$1i"):t.m?s=>Math.round(s/1024):t.g?s=>Math.round(s/1048576):s=>s,o=Je(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[o.tot,o.used,o.free,21044,o.cache,o.free+Math.round(o.cache*.8)].map(s=>N(n(s),12)).join("")}
Swap:   ${[2097148,o.sw,2097148-o.sw].map(s=>N(n(s),12)).join("")}
`)};nt.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:wt(e),m:Je(e),wa:t?Math.min(60,22*t+14):.1}};var ve=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));h.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(s=>/^\d+$/.test(s)),o=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let s=0;s<o;s++){let r=e.sh.procs.list,i=Je(e),a=Math.min(100,r.reduce((p,m)=>p+m.cpu,0)/4),u=r.filter(p=>p.stat[0]==="D").length,l=r.reduce((p,m)=>p+(m.wr??0),0),d=u?Math.min(60,22*u+14):0,c=Math.round(Math.min(a*.85,100-d)),f=Math.round(Math.min(a*.15+1,100-d-c));e.out(` ${N(Math.max(1,Math.round(a/25)),1)}  ${u} ${N(i.sw,6)} ${N(i.free,6)} ${N(18204,6)} ${N(i.cache,6)} ${N(i.sw?180:0,4)} ${N(i.sw?412:0,4)} ${N(Math.round(ve(l*.1+4)),5)} ${N(Math.round(ve(l+20)),5)} ${N(Math.round(ve(900)),4)} ${N(Math.round(ve(1800)),4)} ${N(c,2)} ${N(f,2)} ${N(Math.max(0,100-c-f-d),2)} ${N(d,2)}  0  0
`),s<o-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};h.iostat=e=>{let t=e.sh.procs.list,n={};for(let s of t)s.wr&&(n[s.disk,s.dev??"vdb"]=(n[s.dev??"vdb"]??0)+s.wr);let o=t.filter(s=>s.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${Y("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${N((o?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${N((o?38.4:.3).toFixed(2),5)}    0.00   ${N((o?53.66:94.66).toFixed(2),5)}

`+de([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(O(e)?.disks??[]).map(s=>{let r=n[s.name]??14;return[s.name,r>1e3?"3.10":"0.42","18.20",(r/118).toFixed(2),ve(r).toFixed(2),r>1e3?"91.40":"0.88",r>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};h.iotop=e=>{if(!R(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,o)=>o.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${W(t.reduce((n,o)=>n+o.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${N(n.pid,7)} be/4 ${le(n.user.slice(0,8),8)}  0.00 B/s ${N(W(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};h.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};h.renice=e=>{let t=e.args.filter(r=>!["-n","-p","--priority"].includes(r)),n=+t[0],o=0,s=t[1]==="-u"?e.sh.procs.list.filter(r=>r.user===t[2]).map(r=>r.pid):t.slice(1);if(Number.isNaN(n)||!s.length)throw new I("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let r of s){let i=e.sh.procs.get(r);if(!i){e.err(`renice: failed to get priority for ${r} (process ID): No such process
`),o=1;continue}if(!R(e)&&(i.user!==e.who.name||n<i.ni)){e.err(`renice: failed to set priority for ${i.pid} (process ID): ${i.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),o=1;continue}e.out(`${i.pid} (process ID) old priority ${i.ni}, new priority ${n}
`),i.ni=n}return o};h.ionice=async e=>{let[t,n]=E(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let o=e.sh.procs.get(t.p);if(!o)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(o.idle?`idle
`:`none: prio 4
`),0;if(!R(e)&&o.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(o.idle=!0,o.wr=Math.round((o.wr??0)*.08),o.stat="S"),e.sh.note("ionice",o.name)};h.strace=async e=>{let[t,n]=E(e,"p:fe:tTc");if(!t.p&&!n.length)throw new I(`strace: must have PROG [ARGS] or -p PID
Try 'strace -h' for more information.`);if(t.p){let s=e.sh.procs.get(t.p);if(!s)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): No such process
`),1;if(!R(e)&&s.user!==e.who.name)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): Operation not permitted
`),1;e.err(`strace: Process ${t.p} attached
`),e.sh.note("strace",s.name);let r=s.trace??["epoll_wait(8, [], 512, 5000) = 0"];try{for(let i=0;i<400;i++)e.err(r[i%r.length]+`
`),await e.wait(s.trace?450:900)}finally{e.err(`strace: Process ${t.p} detached
`)}return 0}e.err(`execve("/usr/bin/${n[0]}", ["${n.join('", "')}"], 0x7ffd /* 24 vars */) = 0
openat(AT_FDCWD, "/etc/ld.so.cache", O_RDONLY|O_CLOEXEC) = 3
openat(AT_FDCWD, "/lib/x86_64-linux-gnu/libc.so.6", O_RDONLY|O_CLOEXEC) = 3
`);for(let s of n.slice(1))s[0]!=="-"&&e.err(`openat(AT_FDCWD, "${s}", O_RDONLY) = ${e.vfs.exists(e.abs(s))?3:"-1 ENOENT (No such file or directory)"}
`);e.sh.note("strace",n[0]);let o=await e.sh.invoke(n,e.io);return e.err(`exit_group(${o}) = ?
+++ exited with ${o} +++
`),o};h.ulimit=e=>{let t=e.args.join(" "),n=e.sh.ul??={n:1024},o=/-n (\d+)/.exec(t);if(o)return n.n=+o[1],0;/-n/.test(t)?e.out(n.n+`
`):/-a/.test(t)?e.out(`core file size              (blocks, -c) 0
open files                          (-n) ${n.n}
max user processes                  (-u) 15489
stack size                  (kbytes, -s) 8192
virtual memory              (kbytes, -v) unlimited
`):e.out(`unlimited
`)};h.auditctl=e=>{let t=O(e),[n]=E(e,"w:p:k:lDW:");if(!R(e))return e.err(`You must be root to run this program.
`),4;let o=t.audit??=[];if(n.l)return e.out(o.length?o.map(s=>`-w ${s.path} -p ${s.p} -k ${s.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return o.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new I(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};h.augenrules=e=>{let t=O(e);if(!R(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,o]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let s of o.data.split(`
`)){let r=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(s);r&&t.audit.push({path:r[1],p:r[2]??"rwxa",k:r[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};h.ausearch=e=>{let t=O(e),[n]=E(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!R(e))return e.err(`Error opening config file (Permission denied)
`),1;let o=(t.auditlog??[]).filter(s=>(!n.k||s.k===n.k)&&(!n.f||s.path.includes(n.f)));if(!o.length)return e.out(`<no matches>
`),1;e.out(o.map(s=>`----
time->${Y("%a %b %e %H:%M:%S %Y",s.t)}
type=PATH msg=audit(${Math.floor(s.t/1e3)}.214:${s.n}): item=0 name="${s.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(s.t/1e3)}.214:${s.n}): arch=x86_64 syscall=openat success=yes comm="${s.comm}" exe="${s.exe}" uid=${n.i?s.user:s.uid} auid=${n.i?s.auid:s.auidn} key="${s.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function $t(e){e.on((t,n)=>{let o=e.sys;for(let s of o?.audit??[])if(n===s.path||n.startsWith(s.path+"/")){let r=o.auditlog??=[];if(r.at(-1)?.path===n&&r.at(-1).t>o.now()-400)continue;let i=o.w.sh?.user?.name??"root";r.push({t:o.now(),path:n,k:s.k,n:880+r.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:i,uid:o.users[i]?.uid??0,auid:o.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}h["fail2ban-client"]=e=>{let t=O(e);if(!R(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},o=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(d=>d.data).join(`
`),s=/\[sshd\][^[]*enabled\s*=\s*true/.test(o),r=+(/maxretry\s*=\s*(\d+)/.exec(o)?.[1]??5);if(s&&!n.sshd){let d={};for(let c of t.journal){let f=/Failed password .* from (\S+)/.exec(c.msg);f&&(d[f[1]]=(d[f[1]]??0)+1)}n.sshd={fail:Object.values(d).reduce((c,f)=>c+f,0),ban:Object.keys(d).filter(c=>d[c]>=r)}}s||delete n.sshd;let[i,a,u,l]=e.args;if(i==="status"&&!a)return e.out(`Status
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
`),255);if(i==="set"&&(u==="unbanip"||u==="banip")){let d=n[a]?.ban??[];return u==="banip"?d.includes(l)||d.push(l):n[a].ban=d.filter(c=>c!==l),e.out(`1
`),e.sh.note(u,l),0}return i==="reload"?(delete n.sshd,e.out(`OK
`),0):(e.err(`Usage: fail2ban-client status [JAIL] | set JAIL unbanip IP | reload
`),255)};h.telnet=e=>{let[t,n="23"]=e.args.filter(i=>i[0]!=="-");if(!t)throw new I("Usage: telnet HOST [PORT]");let o=["localhost","127.0.0.1",e.sh.host].includes(t),s=o?"127.0.0.1":e.sh.net.dns?.[t]??t;if(e.out(`Trying ${s}...
`),!(o?e.sh.net:e.sh.net.remote?.[t]?.net)?.listen?.some(i=>i.port===+n))return e.err(`telnet: Unable to connect to remote host: Connection refused
`),1;e.out(`Connected to ${t}.
Escape character is '^]'.
`),+n==23?e.out(`Ubuntu 24.04.1 LTS

${e.sh.host} login: 
[simulation] From here on, everybody on the network could read your name and your password.
`):+n==22&&e.out(`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`Connection closed by foreign host.
`),e.sh.note("telnet",n)};var gt=[["Services","Login services without encryption","An old login service without encryption is running (telnet)",e=>e.isActive("telnetd.service")],["Services","Services that a server does not need","The printing service runs on a server",e=>e.isActive("cups.service")],["File permissions","Programs with the SUID bit","Unknown program with the SUID bit in /usr/local or /opt",(e,t)=>["/usr/local","/opt"].some(n=>[...t.descend(n,null)].some(o=>o.node.t==="f"&&o.node.mode&2048))],["File permissions","Files that everybody can change","A file in /etc, /opt or /usr/local can be changed by everybody",(e,t)=>["/etc","/opt","/usr/local"].some(n=>[...t.descend(n,null)].some(o=>o.node.t==="f"&&o.node.mode&2))],["SSH","Login as root","root may log in (PermitRootLogin)",e=>String(e.sshd?.permitrootlogin??"yes")!=="no"],["Banners","Legal notice before the login","No legal notice before the login (Banner)",e=>!e.sshd?.banner||e.sshd.banner==="none"],["Accounts","Length of new passwords","Short passwords are allowed (pwquality minlen)",(e,t)=>!(+(/^\s*minlen\s*=\s*(\d+)/m.exec(t.tryGet("/etc/security/pwquality.conf")?.data??"")?.[1]??8)>=12)],["Logging","Watching important files","Nobody watches the important files (auditd rules)",e=>!e.audit?.length],["Logging","Protection against guessing","Nothing blocks people who guess passwords (fail2ban)",(e,t)=>!e.isActive("fail2ban.service")||!/\[sshd\][^[]*enabled\s*=\s*true/.test([t.tryGet("/etc/fail2ban/jail.local")?.data,...[...t.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(n=>n.data)].join(`
`))]];h.lynis=async e=>{let t=O(e);if(e.args[0]!=="audit"||e.args[1]!=="system")return e.out(`Usage: lynis audit system [--quick]

Looks at the whole computer and says what could be safer. It changes nothing.
`),e.args.length?1:0;if(!R(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=gt.map(([i,a,u,l])=>[i,u,l(t,e.vfs),a]);e.out(`[+] Checking this computer
`);let o="";for(let[i,,a,u]of n)i!==o&&(e.out(`
[+] ${i}
------------------------------------
`),o=i),e.out(`  - ${u.padEnd(46)} [ ${a?ae.red+"WARNING"+ae.r:ae.grn+"OK"+ae.r} ]
`),await e.wait(120);let s=n.filter(i=>i[2]),r=94-s.length*6;e.out(`
================================================================================

  Warnings (${s.length}):
  ----------------------------
${s.map(([,i])=>`  ! ${i}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${r} [${"#".repeat(Math.round(r/5)).padEnd(20)}]
  Tests performed : ${gt.length}
`),e.sh.note("lynis",r)};h.gpg=async e=>{let[t,n]=E(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let o=n[0];if(!o||n.length>1)return e.err(`gpg: ${o?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let s=f=>f.bin?f.data:unescape(encodeURIComponent(f.data));if(t.c){let f=e.vfs.get(e.abs(o),{who:e.who});e.vfs.read(e.abs(o),e.who);let p=t.P;if(!p&&(p=await e.term.ask("Enter passphrase: ",{secret:!0}),p!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!p)return e.err(`gpg: no passphrase given
`),2;let m=[...p].reduce((A,v)=>A*31+v.charCodeAt(0)>>>0,7),g=s(f),b="SIM-GPG1"+String.fromCharCode(m&255,m>>8&255);for(let A=0,v=m;A<g.length;A++)v=v*1103515245+12345>>>0,b+=String.fromCharCode(g.charCodeAt(A)^v>>16&255);let k=e.abs(t.o??o+".gpg");return e.vfs.write(k,b+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",k),0}let r=e.vfs.get(e.abs(o),{who:e.who});if(!r.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let a=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((f,p)=>f*31+p.charCodeAt(0)>>>0,7);if(r.data.charCodeAt(8)!==(a&255)||r.data.charCodeAt(9)!==(a>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let u="",l=r.data.slice(10,-1);for(let f=0,p=a;f<l.length;f++)p=p*1103515245+12345>>>0,u+=String.fromCharCode(l.charCodeAt(f)^p>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let d=!/[\x00-\x08\x0e-\x1f]/.test(u),c=d?decodeURIComponent(escape(u)):u;t.o?(e.vfs.write(e.abs(t.o),c,e.who,{bin:!d}),e.sh.note("wrote",e.abs(t.o))):e.out(c),e.sh.note("gpg","opened")};var U=(e,t,n,o="multi-user.target",s)=>`[Unit]
Description=${e}
${s?`Documentation=${s}
`:""}${t?t+`
`:""}
[Service]
${n}
${o?`
[Install]
WantedBy=${o}
`:""}`,Me=(e,t)=>`[Unit]
Description=${e}

[Timer]
${t}

[Install]
WantedBy=timers.target
`,Ht={"ssh.service":[U("OpenBSD Secure Shell server","After=network.target auditd.service",`EnvironmentFile=-/etc/default/ssh
ExecStartPre=/usr/sbin/sshd -t
ExecStart=/usr/sbin/sshd -D $SSHD_OPTS
ExecReload=/usr/sbin/sshd -t
ExecReload=/bin/kill -HUP $MAINPID
KillMode=process
Restart=on-failure
Type=notify`,"multi-user.target","man:sshd(8) man:sshd_config(5)"),802,{id:"sshd",name:"sshd",cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",check:e=>{let t=re(e.vfs)._errors;return t.length?[...t,`/etc/ssh/sshd_config: terminating, ${t.length} bad configuration options`]:null},up:e=>{e.sshd=re(e.vfs),e.listen("ssh.service",!0),e.log("sshd",`Server listening on 0.0.0.0 port ${e.sshd.port}.`,{pid:e.st("ssh.service").pid,unit:"ssh.service"})},ports:e=>[{port:+(e.sshd??re(e.vfs)).port}]}],"nginx.service":[U("A high performance web server and a reverse proxy server","After=network-online.target nss-lookup.target",`Type=forking
PIDFile=/run/nginx.pid
ExecStartPre=/usr/sbin/nginx -t -q
ExecStart=/usr/sbin/nginx -g 'daemon on; master_process on;'
ExecReload=/usr/sbin/nginx -g 'daemon on; master_process on;' -s reload
TimeoutStopSec=5
KillMode=mixed`,"multi-user.target","man:nginx(8)"),934,{name:"nginx",cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",workers:2,wcmd:"nginx: worker process",ports:[{port:80}],check:e=>{let t=ot(e.vfs);return t.length?[...t,"nginx: configuration file /etc/nginx/nginx.conf test failed"]:e.net.listen.find(o=>o.port===80&&o.unit!=="nginx.service"&&o.name!=="nginx")?["nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)","nginx: [emerg] still could not bind()"]:null}}],"cron.service":[U("Regular background program processing daemon","After=remote-fs.target nss-user-lookup.target",`EnvironmentFile=-/etc/default/cron
ExecStart=/usr/sbin/cron -f -P $EXTRA_OPTS
IgnoreSIGPIPE=false
KillMode=process
Restart=on-failure`,"multi-user.target","man:cron(8)"),701,{name:"cron",cmd:"/usr/sbin/cron -f -P",hello:["(CRON) INFO (pidfile fd = 3)","(CRON) INFO (Skipping @reboot jobs -- not system startup)"]}],"rsyslog.service":[U("System Logging Service","",`Type=notify
ExecStart=/usr/sbin/rsyslogd -n -iNONE
StandardOutput=null
Restart=on-failure`,"multi-user.target","man:rsyslogd(8)"),718,{id:"rsyslogd",name:"rsyslogd",user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE"}],"harbour-sync.service":[U("Pulls shipping manifests from the depots","After=network-online.target",`ExecStart=/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf
Restart=always
RestartSec=5`),1184,{name:"harbour-sync",ports:[{port:8712,addr:"127.0.0.1"}]}],"systemd-journald.service":[U("Journal Service","",`ExecStart=/usr/lib/systemd/systemd-journald
Restart=always`,""),391],"systemd-networkd.service":[U("Network Configuration","","ExecStart=/usr/lib/systemd/systemd-networkd"),588],"systemd-resolved.service":[U("Network Name Resolution","","ExecStart=/usr/lib/systemd/systemd-resolved"),612,{ports:[{port:53,addr:"127.0.0.53",proto:"udp"}]}],"systemd-logind.service":[U("User Login Management","","ExecStart=/usr/lib/systemd/systemd-logind",""),733],"dbus.service":[U("D-Bus System Message Bus","","ExecStart=/usr/bin/dbus-daemon --system",""),706],"systemd-timesyncd.service":[U("Network Time Synchronization","",`ExecStart=/usr/lib/systemd/systemd-timesyncd
Restart=always`),655],"logrotate.service":[U("Rotate log files","",`Type=oneshot
ExecStart=/usr/sbin/logrotate /etc/logrotate.conf`,""),0],"logrotate.timer":[Me("Daily rotation of log files",`OnCalendar=daily
AccuracySec=1h
Persistent=true`),0,{last:"day"}],"man-db.service":[U("Daily man-db regeneration","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"man-db.timer":[Me("Daily man-db regeneration",`OnCalendar=daily
Persistent=true`),0,{last:"day"}],"fstrim.service":[U("Discard unused blocks","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"fstrim.timer":[Me("Discard unused filesystem blocks once a week",`OnCalendar=weekly
Persistent=true`),0,{last:"week"}],"apt-daily.service":[U("Daily apt download activities","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"apt-daily.timer":[Me("Daily apt download activities",`OnCalendar=*-*-* 6,18:00
Persistent=true`),0,{last:"morning"}],"multi-user.target":[`[Unit]
Description=Multi-User System
`,0],"timers.target":[`[Unit]
Description=Timer Units
`,0],"rescue.target":[`[Unit]
Description=Rescue Mode
`,0]},Bt=/journald|logind|dbus/;function Wt(){return[{name:"vda",size:"40G",kb:41943040,parts:[{name:"vda1",size:"39.9G",kb:40470732,used:31162464,fs:"ext4",label:"root",uuid:"3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44"},{name:"vda14",size:"4M",kb:4096},{name:"vda15",size:"106M",kb:106832,used:6186,fs:"vfat",uuid:"8C2A-41F0"}]},{name:"vdb",size:"100G",kb:104857600,parts:[{name:"vdb1",size:"100G",kb:102626232,used:18473720,fs:"ext4",label:"srv",uuid:"b71e4d0f-2c86-49a3-9d15-0f8e6a3b5c21"}]}]}function xt(e,{admin:t=!1}={}){let n=e.vfs,o=e.now(),s=new st(e,{boot:Date.UTC(2026,9,8,3,2,6)});n.sys=e.sys=s,s.admin=t,s.disks=Wt(),s.mounts=[{dev:"vda1",at:"/"},{dev:"vda15",at:"/boot/efi"},{dev:"vdb1",at:"/srv"}];for(let d of["vda","vda1","vda14","vda15","vdb","vdb1"])t&&n.put("/dev/"+d,{data:"",mode:432,group:"disk"});if(t&&n.put("/boot/efi",{type:"d",mode:448}),!t)return s;let r=(d,c,f={})=>n.put(d,{data:c,mtime:o-40*864e5,...f});for(let d of["cron","rsyslogd","logrotate"])r("/usr/sbin/"+d,H+d,{bin:!0,mode:493});for(let d of["systemd-journald","systemd-networkd","systemd-resolved","systemd-logind","systemd-timesyncd"])r("/usr/lib/systemd/"+d,H,{bin:!0,mode:493});r("/opt/harbour-sync/agent.py",`#!/usr/bin/env python3
# Harbour sync agent. Reads its settings from /etc/harbour-sync/sync.conf
`,{mode:493}),r("/usr/sbin/nologin",H+"nologin",{bin:!0,mode:493}),r("/usr/bin/zsh",H+"zsh",{bin:!0,mode:493}),r("/etc/logrotate.conf",`# see "man logrotate" for details
weekly
rotate 4
create
include /etc/logrotate.d
`),r("/etc/rsyslog.d/50-default.conf",`# Default rules for rsyslog. First match on the left, file on the right.
auth,authpriv.*			/var/log/auth.log
*.*;auth,authpriv.none		-/var/log/syslog
kern.*				-/var/log/kern.log
`);for(let d of[".bashrc",".profile",".bash_logout"])r("/etc/skel/"+d,n.tryGet("/home/learner/"+d)?.data??"");n.put("/etc/sudoers.d",{type:"d",mode:488}),r("/etc/sudoers.d/README",`# Files in this folder are read by sudo. File names with a dot or a ~ are skipped.
# Edit them with: visudo -f /etc/sudoers.d/NAME
`,{mode:288}),n.get("/etc/sudoers").data+=`
@includedir /etc/sudoers.d
`,n.put("/var/spool/cron/crontabs",{type:"d",mode:984,group:"crontab"}),n.put("/var/mail",{type:"d",mode:1533,group:"mail"}),n.put("/var/log/journal",{type:"d",group:"systemd-journal",mode:1517}),r("/etc/default/ssh",`# Default settings for the ssh service
SSHD_OPTS=
`),r("/etc/ssh/ssh_host_ed25519_key.pub",`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa("hk"+e.host).replace(/=/g,"").slice(0,22)}aQ7 root@${e.host}
`),e.users._groups.crontab=105,e.users._groups.mail=8,e.users._groups.disk=6,e.users._groups["systemd-journal"]=999;for(let[d,c]of Object.entries(e.users))d!=="_groups"&&["www-data","syslog","nobody"].includes(d)&&(c.shell="/usr/sbin/nologin");e.users.martin.shell="/bin/zsh",e.procs.add({pid:655,user:"systemd+",cmd:"/usr/lib/systemd/systemd-timesyncd",name:"systemd-timesyn",stat:"Ssl"});for(let[d,[c,f,p={}]]of Object.entries(Ht)){r("/usr/lib/systemd/system/"+d,c,{mtime:Date.UTC(2026,3,8)});let m=864e5,g=Math.floor(o/m)*m;s.meta[d]={...p,last:{day:g,week:g-2*m,morning:g+6*36e5}[p.last]};let b=f||d.endsWith(".timer")||d.endsWith(".target")&&d!=="rescue.target",k=s.unit(d);if(s.state[d]={active:b?"active":"inactive",sub:b?d.endsWith(".timer")?"waiting":d.endsWith(".target")?"active":"running":"dead",pid:f||null,name:e.procs.get(f)?.name,since:b?s.boot+4e3+f%90*100:null,n:0,cmd:k.cfg.Service?.ExecStart?.at(-1)},f&&(e.procs.get(f).unit=d),f&&!Bt.test(d)||d.endsWith(".timer"))for(let A of s.wants(k))n.put(`/etc/systemd/system/${A}.wants/${d}`,{type:"l",target:"/usr/lib/systemd/system/"+d,mtime:s.boot-9e8})}for(let d of e.procs.list)d.name==="nginx"&&(d.unit="nginx.service");let i={22:"ssh.service",80:"nginx.service",8712:"harbour-sync.service",53:"systemd-resolved.service"};for(let d of e.net.listen)d.unit=i[d.port];s.sshd=re(n),s.sshd.port=String(s.sshd.port);let a=n.tryGet("/var/log/syslog")?.data??"",u=n.tryGet("/var/log/auth.log")?.data??"";s.seed(u),s.seed(a);let l=(d,c,f=6)=>s.log("kernel",c,{t:s.boot+d,pri:f,quiet:!0,fac:"kern"});l(-6e3,"Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC"),l(-5900,"Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro quiet"),l(-5e3,"Memory: 4001280K/4193784K available"),l(-4200,"virtio_blk virtio2: [vda] 83886080 512-byte logical blocks (42.9 GB/40.0 GiB)"),l(-4100,"virtio_blk virtio3: [vdb] 209715200 512-byte logical blocks (107 GB/100 GiB)"),l(-3e3,"EXT4-fs (vda1): mounted filesystem 3f0c8a52 ro with ordered data mode"),l(-900,"EXT4-fs (vdb1): mounted filesystem b71e4d0f r/w with ordered data mode"),l(-200,"virtio_net virtio0 eth0: renamed from ens3");for(let d of["systemd-journald","rsyslog","cron","ssh","nginx","harbour-sync"])s.log("systemd",`Started ${d}.service - ${s.desc(d+".service")}.`,{t:s.boot+4e3,pid:1,unit:d+".service",quiet:!0});return s.log("sshd","Server listening on 0.0.0.0 port 22.",{t:s.boot+4100,pid:802,quiet:!0}),s.sort(),s}var De=e=>{let t=/^(\d+(?:\.\d+)?)\s*(s|m|h|d)$/.exec(String(e??"0s"));return t?t[1]*{s:1e3,m:6e4,h:36e5,d:864e5}[t[2]]:0},qt=e=>{let t=/^([\d.]+)([KMG])$/.exec(e);return Math.round(t[1]*{K:1024,M:1048576,G:1073741824}[t[2]])},kt=e=>e.replace(/\/[^/]*$/,"");function St(e,t){let n=e.sys,o=e.vfs,s={vfs:o,sh:{users:e.users,now:e.now}};for(let[i,a]of Object.entries(t.groups??{}))e.users._groups[i]=a,me(s,i);for(let[i,a]of Object.entries(t.users??{})){if(a===null){let l=e.users[i]?.groups??[];delete e.users[i],_e(s,i),l.forEach(d=>me(s,d));continue}let u=e.users[i];u?Object.assign(u,a,{groups:[...new Set([u.group,...a.groups??u.groups.slice(1)])]}):(e.users._groups[i]??=a.uid,e.users[i]={gid:a.uid,group:i,home:"/home/"+i,shell:"/bin/bash",gecos:"",password:null,last:20380,...a,groups:[i,...a.groups??[]]},a.home!=="/nonexistent"&&!a.nohome&&o.put(e.users[i].home,{type:"d",owner:i,mode:488,mtime:e.now()-9e8})),me(s,i);for(let l of e.users[i].groups)me(s,l);_e(s,i)}for(let i of t.files??[])i.size&&(o.get(i.path).fake=qt(i.size));if(!n.admin)return;n.reload(),e.sys.rules=[],n.loadRules(),n.sshd=re(o);for(let i of t.disks??[])n.disks.push({parts:[],...i}),o.put("/dev/"+i.name,{data:"",mode:432,group:"disk"});t.used&&(n.disks[0].parts[0].used=t.used),t.inodes&&(n.inodes=t.inodes);for(let[i,a]of Object.entries(t.crontabs??{}))o.put("/var/spool/cron/crontabs/"+i,{data:a,owner:i,group:"crontab",mode:384,mtime:e.now()-9e8});for(let i of t.journal??[])n.log(i.id,i.msg,{t:i.at?Date.parse(i.at+"Z"):e.now()-De(i.ago),pri:i.pri??6,pid:i.pid,unit:i.unit&&je(i.unit),boot:i.boot??0,quiet:!0});let r=[];for(let i of t.services??[]){let a=je(i.unit);n.meta[a]={...n.meta[a]??{},...i};let u=n.unit(a);if(i.http&&Object.assign(e.net.http,Object.fromEntries(Object.entries(i.http).map(([d,c])=>[d,typeof c=="string"?{body:c,type:"text/plain"}:c]))),i.enabled)for(let d of n.wants(u))o.put(`/etc/systemd/system/${d}.wants/${a}`,{type:"l",target:n.file(a).path,mtime:e.now()-8e8});if(i.enabled===!1)for(let d of n.wants(u)){let c=`/etc/systemd/system/${d}.wants/${a}`;o.tryGet(c,{follow:!1})&&o.remove(c,null)}let l=n.val(u,"Service","ExecStart");if(i.state==="inactive"&&n.isActive(a)){let d=n.journal.length;n.stop(a),n.journal.length=d,n.st(a).since=e.now()-De(i.since??"2h")}if(i.state==="active"&&!n.isActive(a)&&(a.endsWith(".timer")?n.set(a,"active","waiting"):n.run(a,u,l,i.id??l.split(/\s+/)[0].split("/").pop()),n.st(a).since=e.now()-De(i.since??"3d"),n.log("systemd",`Started ${a} - ${n.desc(a)}.`,{t:n.st(a).since,pid:1,unit:a,quiet:!0})),i.state==="failed"){if(n.isActive(a)){let p=n.journal.length;n.stop(a),n.journal.length=p}let d=new Set(n.journal),c=o.tryGet("/var/log/syslog"),f=c?.data;r.push(n.start(a).then(()=>{let p=De(i.since??"2h");c&&(c.data=f);for(let m of n.journal)d.has(m)||(m.t-=p);n.st(a).since-=p,n.st(a).n=0,n.sort()}))}}for(let i of t.copies??[]){let a=new Map;for(let u of i.to)for(let l of o.descend(i.from,null)){let d=l.path.slice(i.from.length);if((i.skip??[]).some(f=>d.startsWith(f)))continue;let c=u+d;if(l.node.t==="d"){o.put(c,{type:"d",owner:l.node.u,group:l.node.g,mode:l.node.mode,mtime:l.node.m});continue}if(a.has(d)){let f=a.get(d);f.links++,o.get(kt(c)).c.set(c.split("/").pop(),f)}else a.set(d,o.put(c,{data:l.node.data,bin:l.node.bin,owner:l.node.u,group:l.node.g,mode:l.node.mode,mtime:l.node.m}))}}for(let i of t.removed??[]){let a=o.get(i);a.links>1&&a.links--,o.get(kt(i)).c.delete(i.split("/").pop())}if(t.pkgs){n.pkgs={};for(let[i,a]of Object.entries(t.pkgs)){n.pkgs[i]={st:"ii",ver:"1.0",d:i,...a},n.pkgs[i].st!=="ii"&&(e.missing2=[...e.missing2??[],i]);for(let[u,l]of Object.entries(a.conf??{}))n.pkgs[i].st!=="un"&&!o.tryGet(u)&&o.put(u,{data:l});for(let u of a.files??[])n.pkgs[i].st==="ii"&&!o.tryGet(u)?o.put(u,{data:H+i,bin:!0,mode:493}):n.pkgs[i].st!=="ii"&&o.tryGet(u)&&o.remove(u,null)}}if(t.net){e.net.up.push(...t.net.up??[]),Object.assign(n,structuredClone(t.net));for(let i of n.nics)i.up??=!0}t.lvm&&(n.lvm=structuredClone(t.lvm));for(let i of n.lvm?.lv??[])i.uuid??="5c3e1a72-0b4d-4f6e-9a18-"+(i.name+"cafe0123456").replace(/[^0-9a-f]/g,"0").slice(0,12).padEnd(12,"0"),o.put(`/dev/${i.vg}/${i.name}`,{data:"",mode:432,group:"disk"});for(let[i,a]of Object.entries(t.mounts??{})){o.exists(a)||o.put(a,{type:"d"});let u=o.get(a),l=u.c;if(!be(o,n,i,a))for(let[c,f]of l)u.c.set(c,f)}if(t.perf&&(n.perf=!0,Object.assign(n,t.perf)),t.auditlog&&$t(o),t.emergency){n.emergency=!0;for(let i of Object.keys(n.state))if(n.isActive(i)&&i.endsWith(".service")&&!/journald|networkd|resolved|logind|dbus|timesyncd/.test(i)){let a=n.journal.length;n.stop(i),n.journal.length=a,Object.assign(n.st(i),{since:null,exit:null,lastPid:null,cmd:void 0})}}for(let i of t.holds??[]){let a=o.tryGet(i.path);n.open.push({unit:i.unit,pid:i.pid,path:i.path,node:a})}n.sort(),e.ready=Promise.all(r)}var B=Date.UTC(2026,10,18,9,14,6);function $e(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var P=(e,t)=>t[Math.floor(e()*t.length)],At=(e,t)=>{let n=e()*t.reduce((o,s)=>o+s[1],0);for(let[o,s]of t)if((n-=s)<=0)return o;return t[0][0]},fe=e=>Y("%b %e %H:%M:%S",e);function Kt(e,{compromised:t=!1}={}){let n=$e(77),o=[],s=B-3*864e5-5e6,r=38110,i=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],a=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let u=0;u<412&&(s+=6e4*(.4+n()*20)*(n()<.7?.25:2.2),!(s>B-9e5));u++){r+=1+Math.floor(n()*5);let l=(c,f)=>o.push(`${fe(s)} ${e} ${c} ${f}`),d=n();if(d<.66){let c=At(n,i),f=P(n,a),p=32768+Math.floor(n()*28e3),m=["root","deploy"].includes(f);m||l(`sshd[${r}]:`,`Invalid user ${f} from ${c} port ${p}`),l(`sshd[${r}]:`,`Failed password for ${m?"":"invalid user "}${f} from ${c} port ${p} ssh2`),n()<.4&&l(`sshd[${r}]:`,`Connection closed by ${m?"authenticating":"invalid"} user ${f} ${c} port ${p} [preauth]`)}else if(d<.84)l(`CRON[${r}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),l(`CRON[${r}]:`,"pam_unix(cron:session): session closed for user root");else if(d<.93){let c=P(n,["ops","ops","paige","martin"]),f={ops:"10.20.4.8",paige:"10.20.4.52",martin:"10.20.4.66"}[c];l(`sshd[${r}]:`,`Accepted publickey for ${c} from ${f} port ${4e4+Math.floor(n()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),l(`sshd[${r}]:`,`pam_unix(sshd:session): session opened for user ${c}(uid=${{ops:1001,paige:1002,martin:1003}[c]}) by ${c}(uid=0)`)}else l("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${P(n,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let u=Date.UTC(2026,10,18,2,0,0),l=o.filter(p=>Date.parse(p.slice(0,15)+" 2026 UTC")>=u),d=o.slice(0,o.length-l.length),c=[],f=u;for(let p=0;p<38;p++)f+=2e3+Math.floor(n()*4e3),c.push(`${fe(f)} ${e} sshd[${40100+p}]: Failed password for deploy from 198.51.100.201 port ${50100+p*7} ssh2`);return f+=3e3,c.push(`${fe(f)} ${e} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${fe(f)} ${e} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${fe(f+156e4)} ${e} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...d,...c,...l].join(`
`)+`
`}return o.join(`
`)+`
`}function Et(e,t=1,n=340,o=5){let s=$e(o),r=[],i=B-t*864e5,a=(t*864e5-6e5)/n,u=[["systemd[1]:",()=>`Started ${P(s,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${P(s,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>P(s,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>P(s,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>P(s,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let l=0;l<n;l++){i+=a*(.3+s()*1.4);let d=At(s,u.map(c=>[c,c[2]]));r.push(`${fe(Math.min(i,B-4e3))} ${e} ${d[0].replace("41000",41e3+l)} ${d[1]()}`)}return r.join(`
`)+`
`}function Vt({compromised:e=!1,n:t=640}={}){let n=$e(21),o=[],s=B-864e5,r=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],i=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],a=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],u=(l,d,c,f,p)=>o.push([s,`${l} - - [${Y("%d/%b/%Y:%H:%M:%S %z",s)}] "${d} HTTP/1.1" ${c} ${f} "-" "${p}"`]);for(let l=0;l<t&&(s+=864e5/t*(.2+n()*1.6),!(s>B-6e4));l++)if(n()<.12)u(P(n,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+P(n,i),404,162,P(n,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let d=P(n,r),c=n()<.025;u("10.20."+P(n,[4,4,6,9])+"."+(20+Math.floor(n()*60)),(d[0]==="/login"&&n()<.5?"POST ":"GET ")+d[0],c?500:d[1],c?580:d[2],P(n,a))}if(e){let l=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[d,c,f,p,m,g]of l)s=Date.UTC(2026,10,18,d,c,f),u("198.51.100.201",p,m,g,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");o.sort((d,c)=>d[0]-c[0])}return o.map(l=>l[1]).join(`
`)+`
`}var En=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+ue(900,3)+"\0\0\0\0IEND®B`",An=(e=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+ue(e,t)+"ÿÙ",On=(e="Harbourline Logistics")=>`%PDF-1.7
%âãÏÓ
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
4 0 obj
<< /Title (${e}) /Producer (DocWriter 11) >>
endobj
`+ue(700,9)+`
startxref
1184
%%EOF
`,ue=(e,t)=>{let n=$e(t),o="";for(let s=0;s<e;s++)o+=String.fromCharCode(Math.floor(n()*256));return o};function Yt(){let e=(t,n,o,s=[],r=null,i="")=>({uid:t,gid:t,group:n,groups:[n,...s],home:o,password:r,gecos:i});return{root:e(0,"root","/root",[],null,"root"),learner:e(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:e(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),paige:e(1002,"paige","/home/paige",["analysts"],null,"Paige Riley"),martin:e(1003,"martin","/home/martin",["analysts"],null,"Martin Olson"),deploy:e(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":e(33,"www-data","/var/www",[],null,"www-data"),syslog:e(104,"syslog","/nonexistent",["adm"],null,""),nobody:e(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,paige:1002,martin:1003,deploy:1004,syslog:104,nogroup:65534}}}var Ze=`# ~/.bashrc: executed by bash for non-login shells.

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
`;function Xt({host:e="files01",ip:t="10.20.4.17",missing:n=[],compromised:o=!1,admin:s=!1,clock:r,remotes:i}={}){let a=performance.now(),u=r??{t:0,t0:a},l=()=>B+(performance.now()-u.t0)+u.t,d=new Pe({now:l}),c=Yt(),f=(y,$=10,w=12)=>Math.min(B-54e4,B-y*864e5+($-9)*36e5+(w-14)*6e4),p=(y,$,w={})=>d.put(y,{data:$,mtime:w.mtime??f(w.d??40),...w}),m=(y,$={})=>d.put(y,{type:"d",mtime:f($.d??60),...$});for(let y of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])m(y);m("/tmp",{mode:1023,d:0}),m("/var/tmp",{mode:1023}),m("/root",{mode:448}),d.put("/bin",{type:"l",target:"usr/bin",mtime:f(60)}),d.put("/sbin",{type:"l",target:"usr/sbin",mtime:f(60)}),d.put("/lib",{type:"l",target:"usr/lib",mtime:f(60)}),Ue(d,n,Ce),p("/usr/bin/bash",H+"bash",{bin:!0,mode:493}),d.put("/usr/bin/sh",{type:"l",target:"dash",mtime:f(60)}),p("/usr/bin/dash",H+"dash",{bin:!0,mode:493}),p("/usr/bin/python3",H+"python3",{bin:!0,mode:493}),p("/usr/sbin/sshd",H,{bin:!0,mode:493}),p("/usr/sbin/nginx",H,{bin:!0,mode:493}),p("/dev/null","",{mode:438}),p("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),p("/proc/cpuinfo",[0,1,2,3].map(y=>`processor	: ${y}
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
`),p("/etc/shadow",g.map(y=>`${y}:${["root","learner","ops","paige","martin","deploy"].includes(y)?"$y$j9T$simulatedhash$"+btoa(y+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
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
`),d.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:f(33)}),p("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),p("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let y of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])m("/etc/"+y);d.get("/etc/ssl/private").mode=456,p("/var/log/auth.log",Kt(e,{compromised:o}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:B-9e5}),p("/var/log/syslog",Et(e),{owner:"syslog",group:"adm",mode:416,mtime:B-4e3}),p("/var/log/syslog.1",Et(e,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),p("/var/log/nginx/access.log",Vt({compromised:o}),{owner:"www-data",group:"adm",mode:416,mtime:B-6e4}),p("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
2026/11/18 07:41:55 [error] 936#936: *9034 upstream timed out (110: Connection timed out) while reading response header from upstream, client: 10.20.6.44
`,{owner:"www-data",group:"adm",mode:416,d:0}),p("/var/log/dpkg.log",`2026-11-02 06:12:41 upgrade curl:amd64 8.5.0-2.3 8.5.0-2.4
2026-11-02 06:12:42 status installed curl:amd64 8.5.0-2.4
`,{d:16}),p("/var/log/wtmp",ue(384,8),{bin:!0,d:0,group:"adm",mode:436}),p("/var/log/btmp",ue(768,12),{bin:!0,d:0,mode:432,group:"adm"}),p("/opt/harbour-sync/README.md",`# harbour-sync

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
`,{owner:"deploy",group:"www-data",d:90}),m("/srv/share",{group:"analysts",mode:1533}),p("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"paige",group:"analysts",d:21}),p("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let y=$e(9),$="";for(let w=0;w<60;w++)$+=`${8800+w},${P(y,["north","south","east","north"])},HLXU${1e5+Math.floor(y()*899999)},${900+Math.floor(y()*21e3)},${P(y,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(w/4)).padStart(2,"0")}
`;return $})(),{owner:"paige",group:"analysts",mode:436,d:3}),p("/var/backups/passwd.bak",d.get("/etc/passwd").data,{mode:384,d:1}),p("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let b={owner:"learner"};m("/home/learner",{...b,mode:488,d:0}),p("/home/learner/.bashrc",Ze,{...b,d:40}),p("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
if [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi
`,{...b,d:40}),p("/home/learner/.bash_logout",`# ~/.bash_logout
`,{...b,d:40}),p("/home/learner/welcome.txt",`Welcome to ${e}, a server at Harbourline Logistics.

This is your account for the Linux 101 labs. Nothing here is real,
so you cannot break anything that matters. Try things.

Your password for sudo is: shellschool

Lost? Type "man" and a command name, or open the Command Guide.
`,{...b,d:2}),p("/home/learner/notes.txt",`things to remember
------------------
- tab completes names
- up arrow brings back the last command
- ctrl+c stops whatever is running
- q leaves the manual
`,{...b,d:2});for(let y of["Documents","Downloads","Pictures"])m("/home/learner/"+y,{...b,d:3});p("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...b,d:5}),p("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...b,d:5}),p("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...b,d:1});for(let[y,$]of[["ops",488],["paige",493],["martin",448],["deploy",488]])m("/home/"+y,{owner:y,mode:$,d:6}),p(`/home/${y}/.bashrc`,Ze,{owner:y});p("/home/paige/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"paige",d:2}),p("/home/paige/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"paige",mode:384,d:1}),p("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),p("/root/.bashrc",Ze),p("/root/README",`You are root. Read twice, type once.
`,{d:100});let k=new Oe([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),A={"http://intranet.harbourline.lab/":{body:d.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://coffee.harbourline.lab/":{status:418,type:"text/plain",body:`I'm a teapot, short and stout.
Try the kitchen on floor 2.
`},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},v={ip:t,domain:"harbourline.lab",http:A,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","coffee.harbourline.lab":"10.20.4.25",coffee:"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(e!=="backup01"){let y=new Pe({now:l});for(let $ of["/usr","/etc","/home","/tmp","/var","/backups"])y.put($,{type:"d",mtime:f(90)});Ue(y,[],Ce),y.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:f(3)}),y.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:f(3)}),y.put("/etc/hostname",{data:`backup01
`}),y.put("/etc/passwd",{data:d.get("/etc/passwd").data});for(let $=1;$<=5;$++)y.put(`/backups/files01-2026-11-${12+$}.tar.gz`,{data:"\b\0"+ue(2e3+$*77,40+$),bin:!0,mtime:f(6-$,3,0)});y.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:f(1,3,5)}),v.remote={"backup01.harbourline.lab":{host:"backup01",vfs:y,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:y,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}let F={vfs:d,users:c,procs:k,net:v,now:l,host:e,skip:y=>{u.t+=y}};xt(F,{admin:s});let S=y=>"SHA256:"+btoa(y+"harbourline-host-key-0123456789").replace(/[=+/]/g,"x").slice(0,43);v.self={host:e,vfs:d,users:c,procs:k,net:v,sys:F.sys,fingerprint:S(e)};for(let[y,$]of Object.entries(i??{})){let w=Jt({...$,world:{admin:!0,...$.world,host:y,ip:$.ip,clock:u}}),C={host:y,vfs:w.vfs,users:w.users,procs:w.procs,net:w.net,sys:w.sys,via:$.via,fingerprint:S(y),hostkey:$.hostkey,ready:w.ready};w.net.self=C,v.remote[y]=C,v.remote[y+".harbourline.lab"]=C,v.dns[y]=v.dns[y+".harbourline.lab"]=$.ip,v.up.push($.ip)}return F}function Jt(e){let t=Xt({...e.world??{},remotes:e.remotes}),n=e.user??"learner";for(let[o,s]of Object.entries(e.users??{}))s&&!t.users[o]&&(t.users[o]={...s,groups:[o],group:o,home:s.home??"/home/"+o});for(let o of e.files??[])o.link?t.vfs.put(o.path,{type:"l",target:o.link,owner:o.owner??n}):t.vfs.put(o.path,{type:o.dir?"d":"f",bin:o.binary||void 0,data:o.b64?atob(o.b64):o.binary?o.content.replace(/%NOISE(\d*)%/g,(s,r)=>ue(300,+r||1)):o.content??"",owner:o.owner??n,group:o.group,mode:o.mode?parseInt(o.mode,8):void 0,mtime:t.now()-(o.age??1)*864e5});for(let o of e.procs??[])t.procs.add(o);e.conns&&(t.net.conns=e.conns);for(let o of Object.keys(e.users??{}))if(e.users[o]&&!e.users[o].keep){let s=t.users[o];s&&s.uid===e.users[o].uid&&!t.users._groups[o]&&delete t.users[o]}return St(t,e),t.missing=t.missing2,t}export{re as a,Oe as b,B as c,$e as d,En as e,An as f,On as g,ue as h,Xt as i,Jt as j};
