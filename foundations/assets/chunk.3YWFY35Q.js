import{d as _e,e as te,f as h,h as F,i as re}from"./chunk.ZJWARNSP.js";import{a as ce,d as V,e as J,f as _,o as je,v as I,w as k}from"./chunk.ZKNAJVJ4.js";var X=(e,t)=>String(e).padStart(t),P=(e,t)=>String(e).padEnd(t),Z=e=>e.who.name==="root",ot="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ke=e=>Array.from({length:e},()=>ot[Math.floor(Math.random()*64)]).join(""),Ne=(e,t)=>({name:t,...e.users[t]});async function le(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),o=>o.charCodeAt(0)),n=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...n)).replace(/=+$/,"")}var z={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},rt=(e,t,n)=>{let[o]=z[e],s=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+ke(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+ke(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+ke(88),r=btoa(JSON.stringify({simulated:!0,type:e,blob:s,comment:t,lock:n?btoa("salt"+n):null}));return{pub:`${o} ${s} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${r.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},he=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function ze(e,t="/etc/ssh/sshd_config"){let n={},o={},s=[],r=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,i=l=>{let d=e.tryGet(l)?.data;if(d==null)return;let u=d.split(`
`);for(let f=0;f<u.length;f++){let c=u[f].replace(/(^|\s)#.*/,"").trim();if(!c)continue;let[p,...m]=c.split(/[\s=]+/),g=p.toLowerCase();if(!r.test(g)){s.push(`${l}: line ${f+1}: Bad configuration option: ${p}`);continue}if(g==="match")return;if(g==="include"){let $=m[0][0]==="/"?m[0]:"/etc/ssh/"+m[0],y=J($);for(let x of[...e.tryGet(y)?.c?.keys()??[]].sort())new RegExp("^"+_($).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(x)&&i(y+"/"+x);continue}if(!m.length){s.push(`${l}: line ${f+1}: ${p}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(g)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(m[0])){s.push(`${l} line ${f+1}: unsupported option "${m[0]}".`);continue}n[g]===void 0&&(n[g]=m.join(" "),o[g]=l)}};return i(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...n,_errors:s,_src:o}}h.sshd=e=>{let[t]=k(e,"tTDf:");if(!Z(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let n=ze(e.vfs);if(n._errors.length)return e.err(n._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${n._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(n).filter(o=>o[0]!=="_"&&!["subsystem","printmotd"].includes(o)).sort().map(o=>`${o} ${n[o]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var Se=(e,t)=>{let n=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===n.ip)return n.self??null;let o=Object.keys(n.remote??{}).find(s=>s===t||s.split(".")[0]===t||n.dns?.[s]===t);return o?n.remote[o]:null};function Ue(e,t){let n=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,o={};if(!n)return o;let s=!0;for(let r of n.split(`
`)){let i=r.replace(/^\s*#.*/,"").trim();if(!i)continue;let[a,...l]=i.split(/[\s=]+/);if(a.toLowerCase()==="host"){s=l.some(d=>new RegExp("^"+d.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}s&&(o[a.toLowerCase()]??=l.join(" "))}return o}async function de(e,t,n={}){let[o,s]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],r=Ue(e,s),i=s;s=r.hostname??s,o??=n.l??r.user??e.who.name;let a=+(n.p??r.port??22),l=n.J??r.proxyjump,d=v=>n.v&&e.err("debug1: "+v+`
`),u=e.vfs,f=e.who.home,c=u.tryGet(f+"/.ssh/config");if(c&&c.mode&18)return e.err(`Bad owner or permissions on ${f}/.ssh/config
`),null;if(d("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(r).length&&d(`${f}/.ssh/config: Applying options for ${i}`),l){if(!Se(e,Ue(e,l.split("@").pop()).hostname??l.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${l}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await de(e,l,{...n,J:void 0,p:void 0,quiet:!0}))return null}let p=Se(e,s),m=e.sh.net.dns?.[s]??(s==="localhost"?"127.0.0.1":/^\d/.test(s)?s:p?p.net?.ip??"10.20.4.60":null);if(!p)return e.err(m?`ssh: connect to host ${s} port ${a}: Connection refused
`:`ssh: Could not resolve hostname ${s}: Name or service not known
`),null;if(p.via&&!l)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${s} port ${a}: Connection timed out
`),null;let g=p.sys??p.vfs.sys,$=g?.sshd??ze(p.vfs);if(d(`Connecting to ${s} [${m}] port ${a}.`),+$.port!==a||g&&!g.isActive("ssh.service"))return e.err(`ssh: connect to host ${s} port ${a}: Connection refused
`),null;d("Connection established.");let y=(v,q=6)=>g?.log("sshd",v,{pid:g.spid=(g.spid??42100)+7,pri:q,fac:"authpriv",unit:"ssh.service"}),x=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,b=f+"/.ssh/known_hosts",H=a===22?s:`[${s}]:${a}`,w=(u.tryGet(b)?.data??"").split(`
`).find(v=>v.split(" ")[0].split(",").includes(H)),D=p.hostkey??btoa("hk"+p.host).replace(/=/g,"").slice(0,22)+"aQ7",L=p.fingerprint;if(w&&!w.includes(D))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${L}.
Please contact your system administrator.
Add correct host key in ${b} to get rid of this message.
Offending ED25519 key in ${b}:${u.get(b).data.split(`
`).indexOf(w)+1}
  remove with:
  ssh-keygen -f '${b}' -R '${H}'
Host key for ${H} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",s),null;if(!w){e.out(`The authenticity of host '${H} (${m})' can't be established.
ED25519 key fingerprint is ${L}.
This key is not known by any other names.
`);let v=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(v.trim()!=="yes"&&v.trim()!==L)return e.err(`Host key verification failed.
`),null;u.exists(J(b))||u.mkdir(J(b),e.who,{mode:448}),u.write(b,`${H} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${D}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${H}' (ED25519) to the list of known hosts.
`)}let S=p.users[o],U=$.allowusers?$.allowusers.split(/\s+/).some(v=>v.split("@")[0]===o||v.includes("*")&&new RegExp("^"+v.replace(/\*/g,".*")+"$").test(o)):$.allowgroups?$.allowgroups.split(/\s+/).some(v=>S?.groups?.includes(v)):!0,A=S&&S.expire!==""&&S.expire!=null&&S.expire*864e5<e.sh.now(),ee=S&&U&&!A&&!(o==="root"&&$.permitrootlogin==="no");S&&!U&&y(`User ${o} ${x.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),A&&y(`pam_unix(sshd:account): account ${o} has expired (account expired)`,4);let G=["publickey",...$.passwordauthentication==="yes"?["password"]:[]].filter(v=>v!=="publickey"||$.pubkeyauthentication==="yes");d("Authentications that can continue: "+G.join(","));let C=v=>(y(`Accepted ${v} for ${o} ${x} ssh2`),y(`pam_unix(sshd:session): session opened for user ${o}(uid=${S.uid}) by ${o}(uid=0)`),n.quiet||e.sh.note("ssh-auth",v.split(":")[0]==="password"?"password":"publickey"),{R:p,u:o,h:i,how:v,forced:C.forced});if(G.includes("publickey")&&!n.nokeys){let v=[],q=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let O of q)v.push({k:O,label:O.comment,agent:!0});let M=n.i?[e.abs(n.i)]:r.identityfile?[V(r.identityfile.replace(/^~/,f),f)]:["id_rsa","id_ecdsa","id_ed25519"].map(O=>`${f}/.ssh/${O}`);for(let O of M){let K=u.tryGet(O,{who:e.who});if(!K){n.i&&e.err(`Warning: Identity file ${n.i} not accessible: No such file or directory.
`);continue}if(K.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${K.mode.toString(8).padStart(4,"0")} for '${O}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${O}": bad permissions
`),e.sh.note("key-open",O);continue}let oe=he(K.data);if(!oe){e.err(`Load key "${O}": error in libcrypto
`);continue}v.some(pe=>pe.k.blob===oe.blob)||v.push({k:oe,label:O})}for(let{k:O,label:K,agent:oe}of v){if(d(`Offering public key: ${K} ${z[O.type][2]} ${await le(O.blob)}${oe?" agent":""}`),!S)continue;let pe=p.vfs.tryGet(S.home+"/.ssh/authorized_keys"),ve=pe?.data.split(`
`).find(j=>j.includes(O.blob)&&j.trim()[0]!=="#");if(!ve)continue;let we=[[S.home,p.vfs.tryGet(S.home)],[S.home+"/.ssh",p.vfs.tryGet(S.home+"/.ssh")],[S.home+"/.ssh/authorized_keys",pe]].find(([,j])=>j&&(j.mode&18||j.u!==o&&j.u!=="root"));if(we&&$.strictmodes!=="no"){y(`Authentication refused: bad ownership or modes for ${we[1].t==="d"?"directory":"file"} ${we[0]}`,4);continue}if(!ee)continue;if(d(`Server accepts key: ${K}`),O.lock&&!oe){let j=!1;for(let Pe=0;Pe<3&&!j;Pe++){let st=await e.term.ask(`Enter passphrase for key '${K}': `,{secret:!0});j=btoa("salt"+st)===O.lock}if(!j)continue}let nt=/(?:^|,|\s)command="([^"]*)"/.exec(ve.split(O.blob)[0]);C.forced=nt?.[1];let Ce=/from="([^"]*)"/.exec(ve.split(O.blob)[0]);if(Ce&&!Ce[1].split(",").some(j=>new RegExp("^"+j.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){y(`Authentication tried for ${o} with correct key but not from a permitted host`,4),C.forced=void 0;continue}return C(`publickey: ${z[O.type][2]} ${await le(O.blob)}`.replace("publickey:","publickey"))}}if(G.includes("password")&&!n.batch)for(let v=0;v<3;v++){let q=await e.term.ask(`${o}@${s}'s password: `,{secret:!0});if(ee&&!S.locked&&S.password&&q===S.password&&!(o==="root"&&$.permitrootlogin!=="yes"))return C("password");y(`Failed password for ${S?"":"invalid user "}${o} ${x} ssh2`,4),v<2&&e.err(`Permission denied, please try again.
`)}else y(`Connection closed by ${S?"authenticating":"invalid"} user ${o} ${e.sh.net.ip} [preauth]`,4);return e.err(`${o}@${s}: Permission denied (${G.join(",")||"none"}).
`),e.sh.note("ssh-denied",G.join(",")),null}var Fe=(e,t)=>{let n=e.sh.users,o=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...n,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:n,net:o,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};h.ssh=async e=>{let[t,n]=k(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!n[0])throw new I("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let o=await de(e,n[0],t);if(!o)return 255;let s=[];if(t.L){let i=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!i)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let a=e.sh.net,l=+i[2];if(a.listen.some(d=>d.port===l)){if(e.err(`bind [127.0.0.1]:${l}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${l}
Could not request local forwarding.
`),t.N)return 255}else{let d={proto:"tcp",addr:"127.0.0.1",port:l,name:"ssh",pid:e.sh.procs.next++};a.listen.push(d),(a.fwd??={})[l]={R:o.R,host:i[3],port:+i[4]},s.push(()=>{a.listen=a.listen.filter(u=>u!==d),delete a.fwd[l]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||n.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{s.forEach(i=>i())}let r=o.forced??n.slice(1).join(" ");if(r){Fe(e,o);let i=e.sh.frames.at(-1);try{return o.forced&&e.sh.note("ssh-forced",o.forced),await e.sh.exec(je(r),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),s.forEach(a=>a()),e.sh.note("ssh-ran",o.h)}}Fe(e,o),e.sh.frames.at(-1).undo=s,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${o.R.vfs.tryGet("/etc/motd")?.data,""}${o.R.last===null?"":`Last login: ${o.R.last??"Tue Nov 17 18:02:11 2026 from 10.20.4.8"}
`}`),e.sh.note("ssh",o.h)};h.scp=async e=>{let[t,n]=k(e,"rP:i:qpJ:");if(n.length<2)throw new I("usage: scp [-r] [-i identity_file] [-P port] source ... target");let o=/^([^/:]+):(.*)$/,s=n.at(-1),r=o.exec(s),i=n.slice(0,-1),a=o.exec(i[0]);if(!a==!r)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let l=await de(e,(a??r)[1],{i:t.i,p:t.P,J:t.J});if(!l)return 255;let d=Ne(l.R,l.u),u=c=>V((c||".").replace(/^~\/?/,""),d.home),f=0;for(let c of i){let p=a?{v:l.R.vfs,w:d,p:u(o.exec(c)?.[2]??c)}:{v:e.vfs,w:e.who,p:e.abs(c)},m=a?{v:e.vfs,w:e.who,p:e.abs(s)}:{v:l.R.vfs,w:d,p:u(r[2])};try{let g=p.v.get(p.p,{who:p.w});if(g.t==="d"){if(!t.r){e.err(`scp: local "${c}" is not a regular file
`),f=1;continue}let y=m.p;m.v.exists(y)&&(y=V(_(p.p),y));for(let x of p.v.descend(p.p,p.w)){let b=y+x.path.slice(p.p.length);x.node.t==="d"?m.v.mkdir(b,m.w,{parents:!0}):x.node.t==="f"&&(m.v.write(b,p.v.read(x.path,p.w),m.w,{bin:x.node.bin}),e.out(`${P(_(b),45)} 100% ${X(p.v.size(x.node),6)}     1.1MB/s   00:00    
`))}a?e.sh.note("wrote",y):e.sh.note("scp-up",y);continue}p.v.read(p.p,p.w);let $=m.p;m.v.tryGet($)?.t==="d"&&($=V(_(p.p),$)),m.v.write($,g.data,m.w,{bin:g.bin}),a?e.sh.note("wrote",$):e.sh.note("scp-up",$),e.out(`${P(_(p.p),45)} 100% ${X(p.v.size(g),6)}     1.1MB/s   00:00    
`)}catch(g){if(!(g instanceof ce))throw g;e.err(`scp: ${o.exec(c)?.[2]??c}: ${g.message}
`),f=1}}return f};h["ssh-keygen"]=async e=>{let[t,n]=k(e,"t:b:C:f:N:lyR:pqE:F:"),o=e.who.home+"/.ssh";if(t.R){let p=t.f?e.abs(t.f):o+"/known_hosts",m=e.vfs.tryGet(p),g=m?.data.split(`
`)??[];return g.some($=>$.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(p+".old",m.data,e.who),e.vfs.write(p,g.filter($=>!$.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${g.findIndex($=>$.startsWith(t.R))+1}
${p} updated.
Original contents retained as ${p}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${p}
`),1)}if(t.F){let p=(e.vfs.tryGet(o+"/known_hosts")?.data??"").split(`
`).filter(m=>m.split(" ")[0].split(",").includes(t.F));return e.out(p.map(m=>`# Host ${t.F} found
${m}
`).join("")),+!p.length}if(t.l){let p=e.abs(t.f??o+"/id_ed25519.pub");if(!e.vfs.exists(p))return e.err(`ssh-keygen: ${t.f??p}: No such file or directory
`),255;e.vfs.exists(p+".pub")&&(p+=".pub");for(let m of e.vfs.read(p,e.who).split(`
`).filter(g=>g.trim()&&g[0]!=="#")){let g=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(m);if(!g)continue;let $=Object.values(z).find(y=>y[0]===g[1]);e.out(`${$?.[3]??256} ${await le(g[2])} ${g[3]||"no comment"} (${$?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",p),0}if(t.y){let p=he(e.vfs.read(e.abs(t.f??o+"/id_ed25519"),e.who));return p?(e.out(`${z[p.type][0]} ${p.blob} ${p.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let s=async()=>{for(;;){let p=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(p&&p.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(p===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return p;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let p=e.abs(t.f??o+"/id_ed25519"),m=he(e.vfs.read(p,e.who));if(!m)return e.err(`Failed to load key: invalid format
`),255;if(m.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==m.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let g=t.N??await s();m.lock=g?btoa("salt"+g):null;let $=btoa(JSON.stringify(m));return e.vfs.write(p,`-----BEGIN OPENSSH PRIVATE KEY-----
${$.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",g?"set":"none"),0}let r=t.t??"ed25519";if(!z[r])return e.err(`unknown key type ${r}
`),255;let i=z[r],a=r==="rsa"?+(t.b??3072):i[3];if(r==="rsa"&&a<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${r} key pair.
`);let l=t.f;if(l||(l=(await e.term.ask(`Enter file in which to save the key (${o}/${i[1]}): `)).trim()||`${o}/${i[1]}`),l=e.abs(l.replace(/^~/,e.who.home)),e.vfs.exists(l)&&(e.out(`${l} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(J(l))){if(J(l)!==o)return e.err(`Saving key "${l}" failed: No such file or directory
`),1;e.vfs.mkdir(o,e.who,{mode:448}),e.out(`Created directory '${o}'.
`)}let d=t.N??await s(),u=rt(r,t.C??`${e.who.name}@${e.sh.host}`,d);e.vfs.write(l,u.priv,e.who,{mode:384}),e.vfs.write(l+".pub",u.pub,e.who,{mode:420});let f=await le(u.pub.split(" ")[1]),c=()=>{let p=Array.from({length:9},()=>Array(17).fill(" ")),m=8,g=4;for(let $ of f.slice(7)){let y=$.charCodeAt(0);for(let x of[y&3,y>>2&3]){m=Math.max(0,Math.min(16,m+(x&1?1:-1))),g=Math.max(0,Math.min(8,g+(x&2?1:-1)));let b=" .o+=*BOX@%&#/^".indexOf(p[g][m]);p[g][m]=" .o+=*BOX@%&#/^"[Math.min(14,b+1)]}}return p[4][8]="S",p[g][m]="E",`+--[${`${i[2]} ${a}`}]--+
`.replace(/^\+--(.*)--\+$/m,($,y)=>"+"+y.padStart(9+Math.ceil(y.length/2),"-").padEnd(17,"-")+"+")+p.map($=>`|${$.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${l}
Your public key has been saved in ${l}.pub
The key fingerprint is:
${f} ${u.pub.trim().split(" ")[2]}
The key's randomart image is:
${c()}`),e.sh.note("keygen",r),d&&e.sh.note("key-passphrase","set")};h["ssh-copy-id"]=async e=>{let[t,n]=k(e,"i:p:f"),o=n[0];if(!o)throw new I("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let s=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(f=>`${e.who.home}/.ssh/${f}.pub`).find(f=>e.vfs.exists(f));if(s&&!s.endsWith(".pub")&&(s+=".pub"),!s||!e.vfs.exists(s))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let r=e.vfs.read(s,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${s}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let i=await de(e,o,{p:t.p});if(!i)return 1;let a=Ne(i.R,i.u),l=i.R.vfs,d=a.home+"/.ssh/authorized_keys";if(l.tryGet(d)?.data.includes(r.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;l.exists(a.home+"/.ssh")||l.put(a.home+"/.ssh",{type:"d",owner:i.u,group:a.group,mode:448,mtime:e.sh.now()});let u=l.tryGet(d);u?u.data+=(u.data.endsWith(`
`)||!u.data?"":`
`)+r:l.put(d,{data:r,owner:i.u,group:a.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${o}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",i.h)};h["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};h["ssh-add"]=async e=>{let[t,n]=k(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let o=e.sh.agent??=[];if(t.D)return o.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!o.length)return e.out(`The agent has no identities.
`),1;for(let r of o)e.out(t.L?`${z[r.type][0]} ${r.blob} ${r.comment}
`:`${z[r.type][3]} ${await le(r.blob)} ${r.comment} (${z[r.type][2]})
`);return 0}let s=n.length?n.map(r=>e.abs(r)):["id_rsa","id_ed25519"].map(r=>`${e.who.home}/.ssh/${r}`).filter(r=>e.vfs.exists(r));for(let r of s){let i=e.vfs.get(r,{who:e.who});if(i.mode&63)return e.err(`Permissions ${i.mode.toString(8).padStart(4,"0")} for '${r}' are too open.
`),1;let a=he(e.vfs.read(r,e.who));if(!a)return e.err(`Error loading key "${r}": invalid format
`),1;if(a.lock){let l=await e.term.ask(`Enter passphrase for ${r}: `,{secret:!0});for(;btoa("salt"+l)!==a.lock;){if(!l)return 1;l=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}o.some(l=>l.blob===a.blob)||o.push(a),e.err(`Identity added: ${r} (${a.comment})
`),e.sh.note("agent-key",a.comment)}};h["ssh-keyscan"]=e=>{let[,t]=k(e,"t:p:H");for(let n of t){let o=Se(e,n);o&&(e.err(`# ${n}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${o.hostkey??btoa("hk"+o.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};h.rsync=async e=>{let[t,n]=k(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(n.length<2)throw new I(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let o=/^([^/:]+):(.*)$/,s=n.at(-1),r=o.exec(s),i=o.exec(n[0]);if(i&&r)return e.err(`The source and destination cannot both be remote.
`),1;let a=null;if(i||r){let w=(t.e??"").split(/\s+/),D=L=>{let S=w.indexOf(L);return S>0?w[S+1]:void 0};if(a=await de(e,(i??r)[1],{i:D("-i"),p:D("-p")}),!a)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let l={v:e.vfs,w:e.who,p:w=>e.abs(w)},d=a&&{v:a.R.vfs,w:Ne(a.R,a.u),p:w=>V((w||".").replace(/^~\/?/,""),a.R.users[a.u].home)},u=i?d:l,f=r?d:l,c=[].concat(t.E??[]).map(w=>new RegExp("(^|/)"+w.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),p=[],m=[],g=0,$=0,y=0,x=0,b=f.p(r?r[2]:s),H=new Set;if(!t.r&&!t.a)for(let w of n.slice(0,-1)){let D=u.p(i?o.exec(w)[2]:w);if(u.v.tryGet(D)?.t==="d")return e.out(`skipping directory ${w}
`),0}try{if(!f.v.exists(b)&&!t.n){if(!f.v.exists(J(b)))return e.err(`rsync: [Receiver] mkdir "${b}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;f.v.mkdir(b,f.w),p.push(`created directory ${b}`)}for(let w of n.slice(0,-1)){let D=i?o.exec(w)[2]:w,L=u.p(D),S=u.v.get(L,{who:u.w}),U=S.t==="d"&&!/\/$/.test(D)?b+"/"+_(L):S.t==="d"?b:b+"/"+_(L);for(let A of[...u.v.descend(L,u.w)]){let ee=A.path.slice(L.length).replace(/^\//,""),G=(U===b?"":_(L)+(ee?"/":""))+ee;if(c.some(M=>M.test(G)))continue;let C=U+(ee?"/"+ee:"");H.add(C);let v=f.v.tryGet(C,{follow:!1});if(A.node.t==="d"){if(!v&&(p.push((G||".")+"/"),!t.n&&(f.v.mkdir(C,f.w,{parents:!0,mode:A.node.mode}),t.a&&f.w.name==="root"))){let M=f.v.get(C);M.u=A.node.u,M.g=A.node.g}continue}if(y+=u.v.size(A.node),A.node.t==="l"){v||(p.push(`${G} -> ${A.node.target}`),t.n||f.v.link(A.node.target,C,f.w));continue}if(v&&v.data===A.node.data&&(!t.a||Math.abs(v.m-A.node.m)<1e3))continue;if(t.K&&!v){let M=f.v.tryGet(V([].concat(t.K)[0],b)+C.slice(b.length));if(M&&M.t==="f"&&M.data===A.node.data&&Math.abs(M.m-A.node.m)<1e3){t.n||f.v.link(V([].concat(t.K)[0],b)+C.slice(b.length),C,f.w,{hard:!0}),g++;continue}}let q;try{q=u.v.read(A.path,u.w)}catch{e.err(`rsync: [sender] send_files failed to open "${A.path}": Permission denied (13)
`),x=23;continue}if(p.push(G),$+=u.v.size(A.node),!t.n){let M=f.v.write(C,q,f.w,{bin:A.node.bin,m:t.a?A.node.m:void 0});t.a&&(M.mode=A.node.mode,f.w.name==="root"&&(M.u=A.node.u,M.g=A.node.g))}}}if(t.X){let w=D=>{for(let[L,S]of[...f.v.tryGet(D)?.c??[]]){let U=D+"/"+L;if(H.has(U)){S.t==="d"&&w(U);continue}c.some(A=>A.test(U.slice(b.length+1)))||(m.push(`deleting ${U.slice(b.length+1)}${S.t==="d"?"/":""}`),t.n||f.v.remove(U,f.w,{recursive:!0}))}};for(let D of n.slice(0,-1)){let L=i?o.exec(D)[2]:D;w(/\/$/.test(L)?b:b+"/"+_(u.p(L)))}}}catch(w){if(!(w instanceof ce))throw w;return e.err(`rsync: ${w.path?`[Receiver] "${w.path}" `:""}failed: ${w.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...m,...p].map(w=>w+`
`).join("")}
sent ${($+412).toLocaleString("en")} bytes  received ${38+p.length*19} bytes  ${(($+900)/1.5).toFixed(2)} bytes/sec
total size is ${y.toLocaleString("en")}  speedup is ${(y/($+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),g&&e.sh.note("rsync-linked",g),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${s}`),x};var it=1048576,B=e=>e.vfs.sys,Be=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),Q=(e,t)=>{let n=t.replace(/^\/dev\//,""),o=(e.lvm?.lv??[]).find(s=>`${s.vg}/${s.name}`===n||`mapper/${s.vg}-${s.name}`===n||/^UUID=/.test(t)&&s.uuid&&s.uuid===t.slice(5).replace(/"/g,""));return o?(o.id=`${o.vg}/${o.name}`,o):Be(e).find(s=>s.name===n||/^UUID=/.test(t)&&s.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&s.label===t.slice(6))??e.disks.find(s=>s.name===n)},He=e=>e.id??e.name,me=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,ae=(e,t)=>e.mounts.filter(n=>n.dev===He(t)).map(n=>n.at),ge=(e,t=[])=>{let n=[];return e.forEach(o=>o.forEach((s,r)=>{n[r]=Math.max(n[r]??0,String(s).length)})),e.map(o=>o.map((s,r)=>t.includes(r)?X(s,n[r]):r===o.length-1?s:P(s,n[r])).join(" ")+`
`).join("")},Ee=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>Ge(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>Ge(e,t))],Ge=(e,t)=>{let n=Q(e,t.dev),o=n.fskb??n.kb;return["/dev/"+me(n),n.fs,o,Math.min(o,(n.used??0)+e.usage(t.at)),t.at]};h.df=e=>{let[t,n]=k(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),o=B(e),s=Ee(o).filter(i=>i[1]!==t.x);if(n.length&&(s=n.flatMap(i=>{let a=e.abs(i);return e.vfs.exists(a)?[Ee(o).filter(l=>a===l[4]||a.startsWith(l[4]==="/"?"/":l[4]+"/")).sort((l,d)=>d[4].length-l[4].length)[0]]:(e.err(`df: ${i}: No such file or directory
`),[])})),!s.length)return 1;let r=i=>t.h?F(i*1024):i;if(t.i)return e.out(ge([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...s.map(([i,,a,l,d])=>{let u=Math.round(a/16),f=o.inodes?.[d]??Math.round(l/a*u*.12);return[i,u,f,u-f,Math.ceil(f/u*100)+"%",d]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(ge([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...s.map(([i,a,l,d,u])=>[i,...t.T?[a]:[],r(l),r(d),r(l-d),Math.ceil(d/l*100)+"%",u])],t.T?[2,3,4,5]:[1,2,3,4]))};h.lsblk=e=>{let[t]=k(e,"fpao:",{fs:"f"}),n=B(e),o=[];for(let i of n.disks){o.push([i,"disk",""]);let a=(l,d)=>{let u=n.lvm?.pv.find(c=>c.dev===l.name)?.vg,f=(n.lvm?.lv??[]).filter(c=>c.vg===u&&u);f.forEach((c,p)=>o.push([{...c,id:`${c.vg}/${c.name}`,name:`${c.vg}-${c.name}`},"lvm",d+(p===f.length-1?"└─":"├─")]))};i.parts.length||a(i,""),i.parts.forEach((l,d)=>{o.push([l,"part",d===i.parts.length-1?"└─":"├─"]),a(l,d===i.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${P("NAME",7)} FSTYPE FSVER LABEL     ${P("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+o.map(([a,,l])=>{let d=ae(n,a)[0],u=d&&Ee(n).find(f=>f[4]===d);return`${P(l+a.name,7)} ${P(a.fs??"",6)} ${P(a.fs==="ext4"?"1.0":"",5)} ${P(a.label??"",9)} ${P(a.uuid??"",38)} ${X(u?F((u[2]-u[3])*1024):"",7)} ${X(u?Math.ceil(u[3]/u[2]*100)+"%":"",6)} ${d??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let s=252,r=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+o.map(([i,a,l])=>{a==="disk"&&(r=0);let d=Math.max(7,...o.map(([u,,f])=>(f+u.name).length));return a==="lvm"?`${P(l+i.name,d)} 253:${P((n.lvm?.lv??[]).findIndex(u=>u.name===i.name.split("-").pop()),4)} 0 ${X(i.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${ae(n,i)[0]??""}
`:`${P(l+i.name,d)} ${s}:${P(a==="disk"?n.disks.indexOf(i)*16:n.disks.findIndex(u=>u.parts.includes(i))*16+ +/\d+$/.exec(i.name)[0]+0*r++,4)} 0 ${X(i.size,5)}  0 ${a} ${ae(n,i)[0]??""}
`}).join(""))};h.blkid=e=>{let t=B(e),n=e.args.find(o=>o[0]!=="-");if(!Z(e)&&!n)return 2;for(let o of[...Be(t),...t.lvm?.lv??[]].filter(s=>s.fs&&(!n||"/dev/"+s.name===n||`/dev/${s.vg}/${s.name}`===n||"/dev/"+me(s)===n)))e.out(`/dev/${me(o)}: ${o.label?`LABEL="${o.label}" `:""}UUID="${o.uuid}" BLOCK_SIZE="4096" TYPE="${o.fs}"
`);e.sh.note("blkid")};var at=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),Re=e=>t=>{let[n,o]=k(t,"L:Fqm:t:",{label:"L"}),s=B(t);if(!o[0])throw new I(`Usage: ${t.name} [-L volume-label] device`);if(!Z(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${o[0]}: Permission denied while trying to determine filesystem size
`),1;let r=Q(s,o[0]);if(!r)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${o[0]} does not exist and no size was specified.
`),1;if(ae(s,r).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${o[0]} is mounted; will not make a filesystem here!
`),1;if(r.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${o[0]}
This device has partitions: ${r.parts.map(i=>i.name).join(", ")}. Use one of them.
`),1;Object.assign(r,{fs:n.t??e,uuid:at(),label:n.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(r.kb/4)} 4k blocks and ${Math.round(r.kb/16)} inodes
Filesystem UUID: ${r.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),r.vg&&(r.fskb=r.kb),t.sh.note("mkfs",r.name)};h["mkfs.ext4"]=Re("ext4");h.mkfs=e=>Re("ext4")(e);h["mkfs.xfs"]=Re("xfs");h.fdisk=async e=>{let[t,n]=k(e,"l"),o=B(e);if(!Z(e))return e.err(`fdisk: cannot open ${n[0]??"/dev/vda"}: Permission denied
`),1;let s=f=>`Disk /dev/${f.name}: ${f.size.replace(/([GM])$/," $1iB")}, ${f.kb*1024} bytes, ${f.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${f.parts.length?"gpt":"none"}
${f.parts.length?`
Device      Size Type
${f.parts.map(c=>`/dev/${P(c.name,6)} ${X(c.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(o.disks.filter(f=>!n[0]||"/dev/"+f.name===n[0]).map(s).join(`
`)),e.sh.note("fdisk-l"),0;let r=o.disks.find(f=>"/dev/"+f.name===n[0]);if(!r)return e.err(`fdisk: cannot open ${n[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let i=r.parts.map(f=>({...f})),a=!1,l=e.stdin?e.stdin.split(`
`):null,d=async f=>l?(e.out(f+`
`),l.length?l.shift():"q"):e.term.ask(f),u=()=>r.kb-i.reduce((f,c)=>f+c.kb,0);for(;;){let f=(await d(`
Command (m for help): `)).trim();if(f==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(f==="p")e.out(s({...r,parts:i}));else{if(f==="q")return 0;if(f==="g")i=[],a=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(f==="n"){if(u()<1024){e.out(`No free sectors available.
`);continue}let c=i.length+1,p=(await d(`Partition number (${c}-128, default ${c}): `)).trim()||c;await d("First sector (2048-, default 2048): ");let m=(await d("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),g=/^\+(\d+)([MG])$/.exec(m),$=g?g[1]*{M:1024,G:it}[g[2]]:u();if($>u()){e.out(`Value out of range.
`);continue}i.push({name:r.name+p,size:F($*1024),kb:$,parts:void 0}),a=!0,e.out(`
Created a new partition ${p} of type 'Linux filesystem' and of size ${F($*1024).replace(/([GM])$/," $1iB")}.
`)}else if(f==="d"){let c=i.pop();a=!0,e.out(c?`Partition ${/\d+$/.exec(c.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(f==="w"){if(r.parts.some(c=>ae(o,c).length)&&a)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;r.parts=i,delete r.fs;for(let c of i)e.vfs.put("/dev/"+c.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",r.name),0}else e.out(`${f}: unknown command
`)}}};function Ae(e,t,n,o){let s=Q(t,n);if(!s)return`mount: ${o}: special device ${n} does not exist.`;let r=e.tryGet(o);return!r||r.t!=="d"?`mount: ${o}: mount point does not exist.`:s.fs?t.mounts.some(i=>i.at===o)?`mount: ${o}: /dev/${s.name} already mounted on ${o}.`:(t.mounts.push({dev:He(s),at:o,hide:{c:r.c,mode:r.mode,u:r.u,g:r.g}}),r.c=s.tree??=new Map,Object.assign(r,s.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",o),null):`mount: ${o}: wrong fs type, bad option, bad superblock on /dev/${s.name}, missing codepage or helper program, or other error.`}var xe=e=>e.get("/etc/fstab").data.split(`
`).map((t,n)=>[t.replace(/#.*/,"").trim(),n+1]).filter(([t])=>t).map(([t,n])=>{let[o,s,r,i,a,l]=t.split(/\s+/);return{dev:o,at:s,fs:r,opt:i,d:a,p:l,i:n}});h.mount=e=>{let[t,n]=k(e,"at:o:vl",{all:"a"}),o=B(e);if(!n.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+o.mounts.map(a=>`/dev/${me(Q(o,a.dev))} on ${a.at} type ${Q(o,a.dev).fs} (${a.ro?"ro":"rw"},relatime)
`).join("")),0;if(!Z(e))return e.err(`mount: ${n[1]??n[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let a=o.mounts.find(l=>l.at===e.abs(n.at(-1)??""));return a?(a.ro=/\bro\b/.test(t.o),e.sh.note("remount",(a.ro?"ro ":"rw ")+a.at),0):(e.err(`mount: ${n.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let a=0;for(let l of xe(e.vfs)){if(/noauto/.test(l.opt)||l.fs==="swap"||l.at==="none"||o.mounts.some(u=>u.at===l.at))continue;let d=l.fs?Ae(e.vfs,o,l.dev,l.at):`mount: /etc/fstab: parse error at line ${l.i} -- ignored`;d&&(e.err((/special device/.test(d)?`mount: ${l.at}: can't find ${l.dev}.`:d)+`
`),a=32)}return e.sh.note("mount-a",a),a}let[s,r]=n;if(!r){let a=xe(e.vfs).find(l=>l.at===e.abs(s)||l.dev===s);if(!a)return e.err(`mount: ${s}: can't find in /etc/fstab.
`),1;s=a.dev,r=a.at}let i=Ae(e.vfs,o,s,e.abs(r));if(i)return e.err(i+`
`),32;e.sh.note("mounted",e.abs(r))};h.umount=e=>{let t=B(e),[n,o]=k(e,"lf");if(!o[0])throw new I("Usage: umount [-l] source | directory");if(!Z(e))return e.err(`umount: ${o[0]}: must be superuser to unmount.
`),32;let s=o[0],r=t.mounts.find(d=>d.at===e.abs(s)||"/dev/"+d.dev===s);if(!r)return e.err(`umount: ${s}: not mounted.
`),32;let i=t.open.some(d=>(d.path===r.at||d.path.startsWith(r.at+"/"))&&!d.dead&&(d.pid?e.sh.procs.get(d.pid):t.isActive((d.unit??"")+".service")));if(r.at==="/"||!n.l&&i||!n.l&&[e.sh.cwd,...e.sh.frames.map(d=>d.cwd)].some(d=>d===r.at||d.startsWith(r.at+"/")))return e.err(`umount: ${r.at}: target is busy.
`),32;let a=e.vfs.get(r.at),l=Q(t,r.dev);l.tree=a.c,l.meta={mode:a.mode,u:a.u,g:a.g},Object.assign(a,r.hide??{c:new Map}),t.mounts=t.mounts.filter(d=>d!==r),e.sh.note("unmounted",r.at)};h.findmnt=e=>{let t=B(e);if(e.args.includes("--verify")){let s=0;for(let r of xe(e.vfs)){let i=[];r.fs?(!Q(t,r.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(r.dev)&&i.push(`[E] unreachable on boot required source: ${r.dev}`),r.at!=="none"&&!e.vfs.exists(r.at)&&i.push("[E] unreachable on boot required target: No such file or directory")):i.push("[E] parse error: not enough fields"),i.length&&(s+=i.length,e.out(`${r.at??r.dev}
   ${i.join(`
   `)}
`))}return e.out(s?`
0 parse errors, ${s} error${s>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",s),+!!s}let n=e.args.find(s=>s[0]!=="-"),o=t.mounts.filter(s=>!n||s.at===e.abs(n)||"/dev/"+s.dev===n);if(!o.length)return 1;e.out(ge([["TARGET","SOURCE","FSTYPE","OPTIONS"],...o.map(s=>[s.at,"/dev/"+s.dev,Q(t,s.dev).fs,"rw,relatime"])]))};h.swapon=e=>{(e.args.includes("--show")||!e.args.length)&&e.out(`NAME      TYPE SIZE USED PRIO
/swap.img file   2G   0B   -2
`)};h.truncate=e=>{let[t,n]=k(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new I(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let o=/^(\d+)([KMG]?)$/.exec(t.s);if(!o)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let s=o[1]*{"":1,K:1024,M:1048576,G:1073741824}[o[2]];for(let r of n){let i=e.abs(r);e.vfs.tryGet(i,{who:e.who})||e.vfs.write(i,"",e.who);let a=e.vfs.get(i,{who:e.who});if(!e.vfs.can(a,"w",e.who))throw new ce("EACCES",i);s<4e6?(a.data=a.data.slice(0,s).padEnd(s,"\0"),delete a.fake):a.fake=s,a.m=e.sh.now(),e.vfs.changed("write",i),e.sh.note("truncated",i)}};h.lsof=e=>{let t=B(e),n=e.args.join(" "),o=[],s=(r,i,a,l,d,u,f,c)=>o.push([r.slice(0,9),i,a,l,d,u,f,c]);if(/-i/.test(n)){let r=+/:(\d+)/.exec(n)?.[1];for(let i of e.sh.net.listen)(!r||i.port===r)&&s(i.name,i.pid??1,e.sh.procs.get(i.pid)?.user??"root","6u","IPv4","0t0",i.proto.toUpperCase(),`${i.addr==="0.0.0.0"?"*":i.addr}:${i.port} (LISTEN)`);Z(e)||o.splice(0,99,...o.filter(i=>i[2]===e.who.name))}else{let r=e.args.find(i=>i[0]==="/");for(let i of t.open){let a=t.state[(i.unit??"").replace(/(\.service)?$/,".service")];!a?.pid&&!i.pid||/\+L1/.test(n)&&!i.dead||r&&!i.path.startsWith(r)||i.pid&&!e.sh.procs.get(i.pid)||s(a?.name??e.sh.procs.get(i.pid)?.name??i.unit,a?.pid??i.pid,e.sh.procs.get(a?.pid??i.pid)?.user??"root","3w","REG",String(i.node?.fake??4096),"131"+i.path.length*97,i.path+(i.dead?" (deleted)":""))}Z(e)||o.splice(0,99)}if(!o.length)return e.sh.note("lsof",n),1;e.out(ge([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...o],[1,3,5])),e.sh.note("lsof",n)};h.fuser=e=>{let t=B(e),n=e.args.find(r=>r[0]==="/"),o=e.args.some(r=>/^-\w*m/.test(r)),s=t.open.filter(r=>(r.path===n||o&&r.path.startsWith(n+"/"))&&(!r.pid||e.sh.procs.get(r.pid)));if(!s.length)return 1;e.out(`${n}: ${s.map(r=>t.st((r.unit??"")+".service").pid??r.pid).join(" ")}
`)};var N=(e,t)=>String(e).padStart(t),ne=(e,t)=>String(e).padEnd(t),R=e=>e.who.name==="root",E=e=>e.vfs.sys,se=(e,t=[])=>{let n=[];return e.forEach(o=>o.forEach((s,r)=>{n[r]=Math.max(n[r]??0,String(s).length)})),e.map(o=>o.map((s,r)=>t.includes(r)?N(s,n[r]):r===o.length-1?s:ne(s,n[r])).join(" ")+`
`).join("")},be=e=>E(e)?.pkgs,We=h.apt,lt=h.dpkg,Ze=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,dt=e=>{let t=[],n=o=>{let s=e.tryGet(o)?.data;s?.split(`
`).forEach((r,i)=>{let a=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(r.trim());a&&t.push({file:o,line:i+1,opt:a[1]??"",url:a[2],suite:a[3]})})};n("/etc/apt/sources.list");for(let o of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())o.endsWith(".list")&&n("/etc/apt/sources.list.d/"+o);return t},Te=(e,t,n=new Set)=>{for(let o of e[t]?.deps??[])n.has(o)||(n.add(o),Te(e,o,n));return n},T=(e,t)=>e[t]?.st==="ii",$e=e=>Object.keys(e).filter(t=>T(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),Ye=e=>{let t=new Set;for(let n of Object.keys(e))T(e,n)&&!e[n].auto&&(t.add(n),Te(e,n,t));return Object.keys(e).filter(n=>T(e,n)&&e[n].auto&&!t.has(n))},qe=(e,t,n,o)=>{let s=t[n];s.st="ii",s.ver=o??s.cand??s.ver;for(let i of s.files??[])(!e.vfs.tryGet(i)||s.bad===i)&&e.vfs.put(i,{data:"ELF"+n,bin:!0,mode:493});s.bad&&delete s.bad;for(let[i,a]of Object.entries(s.conf??{}))e.vfs.exists(i)||e.vfs.put(i,{data:a});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let r=e.vfs.tryGet("/var/log/dpkg.log");r&&(r.data+=`${re("%F %T",e.sh.now())} status installed ${n}:amd64 ${s.ver}
`)},ut=(e,t,n,o)=>{let s=t[n];s.st=o||!Object.keys(s.conf??{}).length?"un":"rc";for(let r of s.files??[])e.vfs.exists(r)&&e.vfs.remove(r,null);if(o)for(let r of Object.keys(s.conf??{}))e.vfs.exists(r)&&e.vfs.remove(r,null);s.unit&&E(e).stop(s.unit)};h.apt=async e=>{let t=be(e);if(!t)return We(e);let[n,o]=k(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[s,...r]=o,i=async d=>{e.tty&&await e.wait(d)};if(!s)return We(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(s)&&!R(e)&&!n.s)return e.err(Ze),100;let a=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,l=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(s==="update"){if(!R(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let d=0,u=0,f=[];for(let p of dt(e.vfs)){u++;let m=!/ubuntu\.test|harbourline\.lab/.test(p.url),g=/signed-by=(\S+)/.exec(p.opt)?.[1],$=/harbourline\.lab/.test(p.url)&&!(g&&e.vfs.exists(g));e.out(`${m||$?"Err":"Hit"}:${u} ${p.url} ${p.suite} ${m?`Release
  404  Not Found`:$?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await i(180),m&&f.push(`E: The repository '${p.url} ${p.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),$&&f.push(`E: The repository '${p.url} ${p.suite} InRelease' is not signed.
`),(m||$)&&d++}if(e.out(`Reading package lists... Done
`),d)return e.err(f.join("")),e.sh.note("apt","update-failed"),100;for(let p of Object.values(t))p.later&&(Object.assign(p,p.later),delete p.later);let c=$e(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${c?`${c} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),E(e).fresh=!0,e.sh.note("apt","update"),0}if(s==="list"){let d=Object.keys(t).sort().filter(u=>(n.U?$e(t).includes(u):n.I?T(t,u):!0)&&(!r.length||r.some(f=>new RegExp("^"+f.replace(/\*/g,".*")+"$").test(u))));return e.out(`Listing... Done
`+d.map(u=>{let f=t[u],c=$e(t).includes(u);return`${e.tty?te.grn+u+te.r:u}/${f.from??"noble"}${c?"":T(t,u)?",now":""} ${f.cand??f.ver} amd64${c?` [upgradable from: ${f.ver}]`:T(t,u)?` [installed${f.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(s==="show"){let d=t[r[0]];return d?(e.out(`Package: ${r[0]}
Version: ${d.cand??d.ver}
Priority: optional
Section: ${d.from??"noble"}/main
Installed-Size: ${(d.kb??200)*3} kB
${d.deps?.length?`Depends: ${d.deps.join(", ")}
`:""}Homepage: https://example.com/${r[0]}
Download-Size: ${d.kb??200} kB
APT-Sources: http://archive.ubuntu.test/ubuntu ${d.from??"noble"}/main amd64 Packages
Description: ${d.d}

`),0):(e.err(`N: Unable to locate package ${r[0]}
E: No packages found
`),100)}if(s==="policy")return h["apt-cache"]({...e,args:["policy",...r]});if(s==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([d,u])=>(d+u.d).toLowerCase().includes((r[0]??"").toLowerCase())).map(([d,u])=>`${d}/${u.from??"noble"} ${u.cand??u.ver} amd64${T(t,d)?" [installed]":""}
  ${u.d}

`).join("")),e.sh.note("apt","search"),0;if(s==="clean"||s==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(s)){let d=$e(t),u=d.filter(c=>t[c].hold),f=d.filter(c=>!t[c].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${u.length?`The following packages have been kept back:
  ${u.join(" ")}
`:""}${f.length?`The following packages will be upgraded:
  ${f.join(" ")}
`:""}${f.length} upgraded, 0 newly installed, 0 to remove and ${u.length} not upgraded.
`),!f.length||n.s)return 0;if(!await l())return e.out(`Abort.
`),1;for(let c of f){e.out(`Preparing to unpack .../${c}_${t[c].cand}_amd64.deb ...
Unpacking ${c} (${t[c].cand}) over (${t[c].ver}) ...
Setting up ${c} (${t[c].cand}) ...
`),await i(200);let p=t[c].bad;if(qe(e,t,c),t[c].bad=p,/^linux-image|^libc6/.test(c)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let m=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(m?.data??"")+c+`
`})}}return e.sh.note("apt","upgrade"),0}if(s==="install"){e.out(a);let d=[];for(let c of r){let[p]=c.split("=");if(!t[p])return e.err(`E: Unable to locate package ${p}
`),100;if(t[p].hold&&T(t,p))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(T(t,p)&&!n.R&&!(t[p].cand&&t[p].cand!==t[p].ver)){e.out(`${p} is already the newest version (${t[p].ver}).
`),t[p].auto=!1;continue}d.push(p)}let u=[...new Set(d.flatMap(c=>[...Te(t,c)]))].filter(c=>!T(t,c)&&!d.includes(c));if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let f=[...d.filter(c=>!T(t,c)),...u];if(u.length&&e.out(`The following additional packages will be installed:
  ${u.join(" ")}
`),f.length&&e.out(`The following NEW packages will be installed:
  ${f.join(" ")}
`),e.out(`${d.length-d.filter(c=>!T(t,c)).length} ${n.R?"reinstalled":"upgraded"}, ${f.length} newly installed, 0 to remove.
`),n.s)return 0;if(u.length&&!await l())return e.out(`Abort.
`),1;for(let c of[...u,...d])e.out(`Unpacking ${c} (${t[c].cand??t[c].ver}) ...
Setting up ${c} (${t[c].cand??t[c].ver}) ...
`),await i(240),qe(e,t,c),t[c].auto=u.includes(c),e.sh.note("pkg-installed",c);return e.sh.note("apt","install"),0}if(s==="remove"||s==="purge"||s==="autoremove"){e.out(a);let d=s==="purge"||n.P,u=s==="autoremove"?Ye(t):r.filter(m=>t[m]?T(t,m)||d&&t[m].st==="rc"?!0:(e.out(`Package '${m}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${m}
`),!1)),f=s==="autoremove"?[]:Object.keys(t).filter(m=>T(t,m)&&!u.includes(m)&&(t[m].deps??[]).some(g=>u.includes(g))),c=[...u,...f];if(c.length&&e.out(`The following packages will be REMOVED:
  ${c.map(m=>m+(d?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${c.length} to remove.
`),!c.length||n.s)return 0;if(!await l())return e.out(`Abort.
`),1;for(let m of c)e.out(`Removing ${m} (${t[m].ver}) ...
${d?`Purging configuration files for ${m} (${t[m].ver}) ...
`:""}`),await i(160),ut(e,t,m,d),e.sh.note("pkg-removed",m);let p=Ye(t);return p.length&&s!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${p.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",s),0}return e.err(`E: Invalid operation ${s}
`),100};h["apt-get"]=h.apt;h["apt-cache"]=e=>{let t=be(e)??{},[n,...o]=e.args;if(n==="policy"){for(let s of o){let r=t[s];r&&e.out(`${s}:
  Installed: ${T(t,s)?r.ver:"(none)"}
  Candidate: ${r.hold?r.ver:r.cand??r.ver}
  Version table:
     ${r.cand??r.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${r.from??"noble"}/main amd64 Packages
${T(t,s)?` *** ${r.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",o[0]??""),0}if(n==="depends"||n==="rdepends"){let s=o[0];return e.out(s+`
`+(n==="depends"?t[s]?.deps??[]:Object.keys(t).filter(r=>t[r].deps?.includes(s))).map(r=>`  ${n==="depends"?"Depends: ":""}${r}
`).join("")),0}if(n==="search"||n==="show")return h.apt({...e,args:[n,...o]});throw new I(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};h["apt-mark"]=e=>{let t=be(e)??{},[n,...o]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(s=>t[s].hold).map(s=>s+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(s=>T(t,s)&&!!t[s].auto==(n==="showauto")).sort().map(s=>s+`
`).join("")),0;if(!R(e))return e.err(Ze),100;for(let s of o){if(!t[s])return e.err(`E: Unable to locate package ${s}
`),100;n==="hold"?(t[s].hold=!0,e.out(`${s} set on hold.
`)):n==="unhold"?(t[s].hold=!1,e.out(`Canceled hold on ${s}.
`)):(n==="auto"||n==="manual")&&(t[s].auto=n==="auto",e.out(`${s} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};h.dpkg=e=>{let t=be(e);if(!t)return lt(e);let[n,o]=k(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let s=Object.keys(t).sort().filter(r=>["ii","rc"].includes(t[r].st)&&(!o.length||o.some(i=>new RegExp("^"+i.replace(/\*/g,".*")+"$").test(r))));return s.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+se([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...s.map(r=>[`${t[r].hold?"hi":t[r].st}  ${r}`,t[r].ver,"amd64",t[r].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${o[0]}
`),1)}if(n.L){for(let s of o){if(!t[s]||!T(t,s))return e.err(`dpkg-query: package '${s}' is not installed
`),1;e.out(["/.",...t[s].files??[],`/usr/share/doc/${s}`,...Object.keys(t[s].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let s=0;for(let r of o){let i=_(r),a=Object.keys(t).flatMap(l=>(t[l].files??[]).filter(d=>d===r||d.replace(/^\/usr/,"")===r||!r.includes("/")&&d.includes(i)).map(d=>`${l}: ${d}`));a.length?e.out(a.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${r}
`),s=1)}return e.sh.note("dpkg-S"),s}if(n.V){let s=0;for(let r of o.length?o:Object.keys(t))T(t,r)&&t[r].bad&&(e.out(`??5??????   ${t[r].bad}
`),s=1);return e.sh.note("dpkg-V"),s}if(n.s){let s=o[0];return t[s]?(e.out(`Package: ${s}
Status: ${t[s].hold?"hold":"install"} ok ${T(t,s)?"installed":"config-files"}
Architecture: amd64
Version: ${t[s].ver}
Description: ${t[s].d}
`),0):(e.err(`dpkg-query: package '${s}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var ft=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),ie=1048576,Ie=e=>e.lvm??={pv:[],vg:{},lv:[]},ye=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:ie,t:ie*1024,"":1024}[t[2].toLowerCase()]):NaN},W=e=>e>=ie?(e/ie).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",fe=(e,t)=>{let n=Ie(e),o=n.pv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0),s=n.lv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0);return{tot:o,free:o-s}},Y=e=>t=>R(t)?e(t,E(t),Ie(E(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),Le=(e,t)=>{let n=t.replace(/^\/dev\//,"");return Ie(e).lv.find(o=>`${o.vg}/${o.name}`===n||`mapper/${o.vg}-${o.name}`===n||/^UUID=/.test(t)&&o.uuid===t.slice(5))??null};h.pvcreate=Y((e,t,n)=>{let o=0;for(let s of e.args.filter(r=>r[0]==="/")){let r=ft(t).find(i=>"/dev/"+i.name===s);if(!r){e.err(`  No device found for ${s}.
`),o=5;continue}if(r.parts?.length||t.mounts.some(i=>i.dev===r.name)||n.pv.some(i=>i.dev===r.name)){e.err(`  Cannot use ${s}: ${n.pv.some(i=>i.dev===r.name)?"it is already a physical volume":r.parts?.length?"device is partitioned":"device is in use"}
`),o=5;continue}n.pv.push({dev:r.name,kb:r.kb-4096,vg:null}),r.fs="LVM2_member",e.out(`  Physical volume "${s}" successfully created.
`),e.sh.note("pvcreate",r.name)}return o});h.vgcreate=Y((e,t,n)=>{let[o,...s]=e.args;return n.vg[o]?(e.err(`  A volume group called ${o} already exists.
`),5):s.length?(n.vg[o]={},h.vgextend({...e,args:[o,...s],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});h.vgextend=Y((e,t,n)=>{let[o,...s]=e.args;if(!n.vg[o])return e.err(`  Volume group "${o}" not found
  Cannot process volume group ${o}
`),5;for(let r of s){let i=n.pv.find(a=>"/dev/"+a.dev===r);if(!i){let a=h.pvcreate({...e,name:"pvcreate",args:[r]});if(a)return a;i=n.pv.find(l=>"/dev/"+l.dev===r)}if(!i)return e.err(`  Device ${r} not found.
`),5;if(i.vg)return e.err(`  Physical volume '${r}' is already in volume group '${i.vg}'
`),5;i.vg=o}e.out(`  Volume group "${o}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",o)});h.lvcreate=Y((e,t,n)=>{let[o,s]=k(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),r=s[0];if(!n.vg[r])return e.err(`  Volume group "${r??""}" not found
`),5;let i=fe(t,r).free,a=o.l?/^(\d+)%(FREE|VG)$/.test(o.l)?Math.floor(i*parseInt(o.l)/100):+o.l*4096:ye(o.L);if(!(a>0))return e.err(`  Please specify either size or extents.
`),3;if(a>i)return e.err(`  Volume group "${r}" has insufficient free space (${Math.floor(i/4096)} extents): ${Math.ceil(a/4096)} required.
`),5;let l=o.n??"lvol"+n.lv.length;if(n.lv.some(u=>u.vg===r&&u.name===l))return e.err(`  Logical Volume "${l}" already exists in volume group "${r}"
`),5;let d={name:l,vg:r,kb:a,size:W(a)};n.lv.push(d),e.vfs.put(`/dev/${r}/${l}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${l}" created.
`),e.sh.note("lvcreate",l)});var Qe=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);h.lvextend=Y((e,t,n)=>{let[o,s]=k(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),r=Le(t,s[0]??"")??n.lv.find(u=>`${u.vg}/${u.name}`===s[0]);if(!r)return e.err(`  Failed to find logical volume "${(s[0]??"").replace("/dev/","")}"
`),5;let i=fe(t,r.vg).free,a=/^(\+?)(\d+)%(FREE|VG)$/.exec(o.l??""),l=a?Math.floor(i*a[2]/100):o.L?o.L[0]==="+"?ye(o.L):ye(o.L)-r.kb:NaN;if(!(l>0))return e.err(Number.isNaN(l)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(l>i)return e.err(`  Insufficient free space: ${Math.ceil(l/4096)} extents needed, but only ${Math.floor(i/4096)} available
`),5;let d=r.kb;if(r.kb+=l,r.size=W(r.kb),r.fskb??=d,e.out(`  Size of logical volume ${r.vg}/${r.name} changed from ${W(d)} to ${W(r.kb)}.
  Logical volume ${r.vg}/${r.name} successfully resized.
`),e.sh.note("lvextend",r.name),o.r)return Qe(e,r)});h.resize2fs=e=>{if(!R(e))return e.err(`open: Permission denied while opening device
`),1;let t=Le(E(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):Qe(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};h.lvremove=Y(async(e,t,n)=>{let[o,s]=k(e,"fy"),r=Le(t,s[0]??"");if(!r)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(i=>i.dev===`${r.vg}/${r.name}`))return e.err(`  Logical volume ${r.vg}/${r.name} contains a filesystem in use.
`),5;if(!o.f&&!o.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${r.vg}/${r.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(i=>i!==r),e.out(`  Logical volume "${r.name}" successfully removed.
`)});h.pvs=Y((e,t,n)=>{e.out(se([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(o=>{let s=n.pv.filter(a=>a.vg===o.vg),r=o.vg?fe(t,o.vg).free:o.kb,i=s.at(-1)===o;return["  /dev/"+o.dev,o.vg??"","lvm2","a--",W(o.kb),W(o.vg?i?Math.min(o.kb,r):Math.max(0,r-s.slice(s.indexOf(o)+1).reduce((a,l)=>a+l.kb,0)):o.kb)]})],[4,5])),e.sh.note("lvm-look")});h.pvdisplay=h.pvs;h.vgs=Y((e,t,n)=>{e.out(se([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(o=>["  "+o,n.pv.filter(s=>s.vg===o).length,n.lv.filter(s=>s.vg===o).length,0,"wz--n-",W(fe(t,o).tot),W(fe(t,o).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});h.vgdisplay=h.vgs;h.lvs=Y((e,t,n)=>{e.out(se([["  LV","VG","Attr","LSize"],...n.lv.map(o=>["  "+o.name,o.vg,"-wi-ao----",W(o.kb)])],[3])),e.sh.note("lvm-look")});h.lvdisplay=h.lvs;h.fallocate=e=>{let[t,n]=k(e,"l:",{"length:":"l"}),o=ye(t.l);if(!n[0]||!(o>0))throw new I("Usage: fallocate -l length file");let s=e.abs(n[0]);e.vfs.write(s,"",e.who),e.vfs.get(s).fake=o*1024,e.sh.note("fallocate",s)};h.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!R(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${F(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};h.swapon=e=>{let t=E(e),n=t.swap??=[{name:"/swap.img",kb:2*ie}],o=e.args.find(i=>i[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(se([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((i,a)=>[i.name,"file",F(i.kb*1024),"0B",String(-2-a)])],[2,3,4])),0;if(!R(e))return e.err(`swapon: ${o}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!o)throw new I("Usage: swapon [options] [file]");let s=e.abs(o),r=e.vfs.tryGet(s);if(!r)return e.err(`swapon: cannot open ${s}: No such file or directory
`),255;if(!r.swap)return e.err(`swapon: ${s}: read swap header failed
`),255;r.mode&63&&e.err(`swapon: ${s}: insecure permissions ${r.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:s,kb:r.fake/1024}),e.sh.note("swapon",s)};h.swapoff=e=>{let t=E(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*ie}]).filter(n=>n.name!==e.abs(e.args[0]??""))};h["fsck.ext4"]=e=>{let t=e.args.find(s=>s[0]==="/"),n=E(e),o=(t??"").replace("/dev/","");if(n.mounts.some(s=>s.dev===o)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",o)};h.fsck=h["fsck.ext4"];function et(e){let t={},n=e.tryGet("/etc/netplan"),o=null;for(let r of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(r))continue;let i=[],a=null;for(let[l,d]of n.c.get(r).data.split(`
`).entries()){if(/\t/.test(d)){o=`/etc/netplan/${r}:${l+1}:1: Invalid YAML: tabs are not allowed for indent:
${d}
^`;break}let u=d.replace(/#.*/,"");if(!u.trim())continue;let f=u.search(/\S/);for(;i.length&&i.at(-1)[0]>=f&&!(u.trim()[0]==="-"&&i.at(-1)[0]===f);)i.pop();let c=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(u),p=/^\s*-\s+(\S.*)$/.exec(u),m=i.map(g=>g[1]).join(".");if(p&&!c){(t[m]??=[]).push(p[1].trim().replace(/["']/g,""));continue}if(!c){o=`/etc/netplan/${r}:${l+1}:${f+1}: Invalid YAML: did not find expected key:
${d}
${" ".repeat(f)}^`;break}if(c[3]==="")i.push([f+(c[1]?.length??0),c[2]]);else{let g=c[3].trim().replace(/^["']|["']$/g,""),$=[...i.map(y=>y[1]),c[2]].join(".");t[$]=/^\[.*\]$/.test(g)?g.slice(1,-1).split(",").map(y=>y.trim().replace(/["']/g,"")):g,c[1]&&!i.some(y=>y[0]>f)&&i.push([f+1,""])}}}let s={};for(let[r,i]of Object.entries(t)){let a=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(r);if(!a)continue;let l=s[a[1]]??={};a[2]==="addresses"?l.addr=[].concat(i):a[2]==="nameservers.addresses"?l.dns=[].concat(i):a[2]==="dhcp4"?l.dhcp=i==="true"||i==="yes":/routes.*via$/.test(a[2])?l.gw=i:/routes.*to$/.test(a[2])?l.to=i:a[2]==="gateway4"&&(l.gw=i)}return{I:s,err:o}}var pt=e=>e.nics,ct=(e,t)=>{let{I:n,err:o}=et(e.vfs);if(o)return o;for(let[s,r]of Object.entries(n)){for(let a of r.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(a))return`/etc/netplan: address '${a}' is missing /prefixlength`;let i=pt(t).find(a=>a.name===s);i&&(i.addr=r.dhcp?i.dhcp??i.addr:r.addr??[],i.up=!0),r.gw&&(t.gw=r.gw),r.dns&&(t.dns=r.dns)}return null},ht=e=>!e.gw||e.gw===e.goodgw,Ke=h.ip,Ve=h.ping;h.netplan=async e=>{let t=E(e),[n]=e.args;if(!t.nics)throw new I("netplan: this server is not managed by netplan");if(n==="get"){for(let i of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+i,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new I(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!R(e))return e.err(`Permission denied: you must be root.
`),1;let{err:o}=et(e.vfs);if(o)return e.err(o+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let s={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},r=ct(e,t);if(r)return Object.assign(t,s),e.err(r+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,s):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};h.ip=e=>{let t=E(e);if(!t?.nics)return Ke(e);let n=e.args.filter(l=>l[0]!=="-"),o=e.args.some(l=>/^-br/.test(l)),[s,r]=n,i=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],a=l=>l.replace(/\d+\/\d+$/,"255");if(/^a/.test(s??"")){if(["add","del"].includes(r)){if(!R(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let d=t.nics.find(u=>u.name===n[n.indexOf("dev")+1]);return d?(r==="add"?d.addr=[...d.addr??[],n[2]]:d.addr=d.addr.filter(u=>u!==n[2]),e.sh.note("ip-"+r,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let l=n.find(d=>i.some(u=>u.name===d));return e.out(i.filter(d=>!l||d.name===l).map((d,u)=>o?`${ne(d.name,16)} ${ne(d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN",14)} ${(d.addr??[]).join(" ")} 
`:`${i.indexOf(d)+1}: ${d.name}: <${d.name==="lo"?"LOOPBACK,UP,LOWER_UP":d.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${d.name==="lo"?65536:1500} qdisc ${d.up?"fq_codel":"noop"} state ${d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN"} group default qlen 1000
    link/${d.name==="lo"?"loopback":"ether"} ${d.mac} brd ff:ff:ff:ff:ff:ff
${(d.addr??[]).map(f=>`    inet ${f}${d.name==="lo"?"":" brd "+a(f)} scope ${d.name==="lo"?"host":"global"} ${d.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(s??"")){if(r==="add"||r==="replace"||r==="del"){if(!R(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=r==="del"?null:l),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(l=>l.up).flatMap(l=>(l.addr??[]).map(d=>`${d.replace(/\d+\/(\d+)$/,"0/$1")} dev ${l.name} proto kernel scope link src ${d.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(s??"")&&r==="set"){if(!R(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=t.nics.find(d=>n.includes(d.name));return l&&(l.up=n.includes("up")),0}return Ke(e)};var De=e=>{let t=E(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=h[e];h[e]=n=>{if(De(n))return t(n);let s=(n.args.find(i=>/[a-z]/i.test(i)&&i[0]!=="-"&&i[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],r=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(i=>i.replace(/#.*/,"").split(/\s+/).slice(1).includes(s));return/^[\d.]+$/.test(s)||r&&!["dig","host","nslookup"].includes(e)||s==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${E(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${s}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${s}
`,wget:`wget: unable to resolve host address '${s}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${s}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",s),1)}}h.ping=async e=>{let t=E(e);if(!t?.nics)return Ve(e);let n=e.args.filter(a=>a[0]!=="-").find(a=>/[.a-z]/.test(a))??"",o=/^[\d.]+$/.test(n),s=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(a=>a.replace(/#.*/,"").trim().split(/\s+/)).find(a=>a.slice(1).includes(n));if(!o&&!s&&!De(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let r=o?n:s?.[0]??e.sh.net.dns?.[n],i=r&&(r.startsWith("127.")||t.nics.some(a=>a.up&&(a.addr??[]).some(l=>l.split(".").slice(0,3).join(".")===r.split(".").slice(0,3).join("."))));return r&&!i&&!ht(t)?(e.out(`PING ${n} (${r}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(s&&e.sh.net.dns&&(e.sh.net.dns[n]??=r),Ve(e))};h.resolvectl=e=>{let t=E(e),[n,o]=e.args;if(n==="query"){if(!De(e))return e.err(`${o}: resolve call failed: All attempts to contact name servers or networks failed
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
`),e.sh.note("resolvectl")};var Je={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};h.ufw=async e=>{let t=E(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},o=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!R(e))return e.err(`ERROR: You need to be root to run this script
`),1;let s,r=l=>[l.to,l.act+(l.v6,""),l.from];if(/^status/.test(o))return n.on?(e.out(`Status: active
${/verbose/.test(o)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?se([.../numbered/.test(o)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((l,d)=>{let u=r(l);return[(/numbered/.test(o)?`[${N(d+1,2)}] `:"")+ne(u[0],26),ne(u[1],11),u[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(o==="enable"){let l=n.rules.some(d=>/^22(\/tcp)?$/.test(d.to)&&/ALLOW|LIMIT/.test(d.act));if(e.sh.frames.length||e.tty){let d=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(d))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",l?"safe":"locked"),0}if(o==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(o==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(s=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(o))return n[s[2]==="outgoing"?"out":"inn"]=s[1],e.out(`Default ${s[2]??"incoming"} policy changed to '${s[1]}'
(be sure to update your rules accordingly)
`),0;if(s=/^delete (\d+)$/.exec(o)){let l=n.rules[s[1]-1];return l?(/^y/i.test(await e.term.ask(`Deleting:
 ${l.act.toLowerCase().replace(" in","")} ${l.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(s[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+s[1]+`'
`),1)}let i=/^delete /.test(o),a=o.replace(/^delete /,"");if(s=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(a)){let l=s[2]?s[3]?s[3]+(s[4]?"/"+s[4]:""):"Anywhere":s[5],d=String(l).toLowerCase();if(Je[d])l=Je[d]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(l))return e.err("ERROR: Could not find a profile matching '"+l+`'
`),1;let u={to:String(l),act:s[1].toUpperCase()+" IN",from:s[2]&&s[2]!=="any"?s[2]:"Anywhere"};if(i){let f=n.rules.findIndex(c=>c.to.replace("/tcp","")===u.to.replace("/tcp","")&&c.act===u.act&&c.from===u.from);if(f<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(f,1),e.out(`Rule deleted
`)}else n.rules.some(f=>f.to===u.to&&f.act===u.act&&f.from===u.from)?e.out(`Skipping adding existing rule
`):(n.rules.push(u),e.out(n.on?`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var mt={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};h.sysctl=e=>{let t=E(e),n=t.ctl??={...mt,"kernel.hostname":e.sh.host},[o,s]=k(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),r=(a,l)=>a in n?(n[a]=l,e.out(`${a} = ${l}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),1);if(o.a)return e.out(Object.keys(n).sort().map(a=>`${a} = ${n[a]}
`).join("")),e.sh.note("sysctl","a"),0;if(o.S||o.p){if(!R(e))return e.err(`sysctl: permission denied
`),1;let a=o.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(l=>"/etc/sysctl.d/"+l),"/etc/sysctl.conf"]:[e.abs(s[0]??"/etc/sysctl.conf")];for(let l of a){let d=e.vfs.tryGet(l)?.data;if(d!=null){o.S&&e.out(`* Applying ${l} ...
`);for(let u of d.split(`
`)){let f=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(u);f&&u.trim()[0]!=="#"&&r(f[1],f[2])}}}return e.sh.note("sysctl","load"),0}let i=0;for(let a of s){let l=/^([\w.]+)=(.*)$/.exec(a);if(l){if(!R(e)){e.err(`sysctl: permission denied on key "${l[1]}"
`),i=1;continue}i=r(l[1],l[2])||i,e.sh.note("sysctl","w")}else a in n?e.out(o.n?n[a]+`
`:`${a} = ${n[a]}
`):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),i=1)}return i};var Oe={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};h.lsmod=e=>{let t=E(e).mods??={...Oe};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[o,s,r]])=>`${ne(n,20)} ${N(o,8)}  ${s}${r?" "+r:""}
`).join("")),e.sh.note("lsmod")};h.modprobe=e=>{let t=E(e).mods??={...Oe},[n,o]=k(e,"rv");if(!R(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${o[0]}': Operation not permitted
`),1;let s=o[0];if(n.r)return t[s]?t[s][1]?(e.err(`modprobe: FATAL: Module ${s} is in use.
`),1):(delete t[s],e.sh.note("mod-out",s),0):(e.err(`modprobe: FATAL: Module ${s} is not loaded.
`),1);if(t[s])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(i=>new RegExp(`^install ${s} /bin/(false|true)`,"m").test(i.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${s}: retcode 1
modprobe: ERROR: could not insert '${s}': Invalid argument
`),e.sh.note("mod-blocked",s),1;if(!{...Oe,dccp:1,sctp:1,cramfs:1,wireguard:1}[s])return e.err(`modprobe: FATAL: Module ${s} not found in directory /lib/modules/6.8.0-49-generic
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
`,mode:292}),e.sh.note("update-grub")};var tt=e=>{let t=E(e),n=e.sh.procs.list,o=n.reduce((i,a)=>i+a.cpu,0)/100,s=n.filter(i=>i.stat[0]==="D").length,r=o+s+.08;return[r,t?.load5??r*.96,t?.load15??r*.9]},gt=h.uptime;h.uptime=e=>{if(!E(e)?.perf)return gt(e);e.out(` ${re("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${tt(e).map(t=>t.toFixed(2)).join(", ")}
`)};var Me=e=>{let n=38e4+e.sh.procs.list.reduce((r,i)=>r+i.rss,0),o=4001280,s=Math.max(12e4,Math.min(1139316,o-n-9e4));return{tot:o,used:Math.min(n,o-6e4),cache:s,free:Math.max(41e3,o-n-s),sw:E(e).swused??0}},$t=h.free;h.free=e=>{if(!E(e)?.perf)return $t(e);let[t]=k(e,"hmgbs:"),n=t.h?s=>F(s*1024).replace(/([KMG])$/,"$1i"):t.m?s=>Math.round(s/1024):t.g?s=>Math.round(s/1048576):s=>s,o=Me(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[o.tot,o.used,o.free,21044,o.cache,o.free+Math.round(o.cache*.8)].map(s=>N(n(s),12)).join("")}
Swap:   ${[2097148,o.sw,2097148-o.sw].map(s=>N(n(s),12)).join("")}
`)};_e.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:tt(e),m:Me(e),wa:t?Math.min(60,22*t+14):.1}};var ue=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));h.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(s=>/^\d+$/.test(s)),o=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let s=0;s<o;s++){let r=e.sh.procs.list,i=Me(e),a=Math.min(100,r.reduce((p,m)=>p+m.cpu,0)/4),l=r.filter(p=>p.stat[0]==="D").length,d=r.reduce((p,m)=>p+(m.wr??0),0),u=l?Math.min(60,22*l+14):0,f=Math.round(Math.min(a*.85,100-u)),c=Math.round(Math.min(a*.15+1,100-u-f));e.out(` ${N(Math.max(1,Math.round(a/25)),1)}  ${l} ${N(i.sw,6)} ${N(i.free,6)} ${N(18204,6)} ${N(i.cache,6)} ${N(i.sw?180:0,4)} ${N(i.sw?412:0,4)} ${N(Math.round(ue(d*.1+4)),5)} ${N(Math.round(ue(d+20)),5)} ${N(Math.round(ue(900)),4)} ${N(Math.round(ue(1800)),4)} ${N(f,2)} ${N(c,2)} ${N(Math.max(0,100-f-c-u),2)} ${N(u,2)}  0  0
`),s<o-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};h.iostat=e=>{let t=e.sh.procs.list,n={};for(let s of t)s.wr&&(n[s.disk,s.dev??"vdb"]=(n[s.dev??"vdb"]??0)+s.wr);let o=t.filter(s=>s.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${re("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${N((o?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${N((o?38.4:.3).toFixed(2),5)}    0.00   ${N((o?53.66:94.66).toFixed(2),5)}

`+se([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(E(e)?.disks??[]).map(s=>{let r=n[s.name]??14;return[s.name,r>1e3?"3.10":"0.42","18.20",(r/118).toFixed(2),ue(r).toFixed(2),r>1e3?"91.40":"0.88",r>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};h.iotop=e=>{if(!R(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,o)=>o.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${F(t.reduce((n,o)=>n+o.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${N(n.pid,7)} be/4 ${ne(n.user.slice(0,8),8)}  0.00 B/s ${N(F(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};h.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};h.renice=e=>{let t=e.args.filter(r=>!["-n","-p","--priority"].includes(r)),n=+t[0],o=0,s=t[1]==="-u"?e.sh.procs.list.filter(r=>r.user===t[2]).map(r=>r.pid):t.slice(1);if(Number.isNaN(n)||!s.length)throw new I("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let r of s){let i=e.sh.procs.get(r);if(!i){e.err(`renice: failed to get priority for ${r} (process ID): No such process
`),o=1;continue}if(!R(e)&&(i.user!==e.who.name||n<i.ni)){e.err(`renice: failed to set priority for ${i.pid} (process ID): ${i.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),o=1;continue}e.out(`${i.pid} (process ID) old priority ${i.ni}, new priority ${n}
`),i.ni=n}return o};h.ionice=async e=>{let[t,n]=k(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let o=e.sh.procs.get(t.p);if(!o)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(o.idle?`idle
`:`none: prio 4
`),0;if(!R(e)&&o.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(o.idle=!0,o.wr=Math.round((o.wr??0)*.08),o.stat="S"),e.sh.note("ionice",o.name)};h.strace=async e=>{let[t,n]=k(e,"p:fe:tTc");if(!t.p&&!n.length)throw new I(`strace: must have PROG [ARGS] or -p PID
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
`)};h.auditctl=e=>{let t=E(e),[n]=k(e,"w:p:k:lDW:");if(!R(e))return e.err(`You must be root to run this program.
`),4;let o=t.audit??=[];if(n.l)return e.out(o.length?o.map(s=>`-w ${s.path} -p ${s.p} -k ${s.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return o.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new I(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};h.augenrules=e=>{let t=E(e);if(!R(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,o]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let s of o.data.split(`
`)){let r=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(s);r&&t.audit.push({path:r[1],p:r[2]??"rwxa",k:r[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};h.ausearch=e=>{let t=E(e),[n]=k(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!R(e))return e.err(`Error opening config file (Permission denied)
`),1;let o=(t.auditlog??[]).filter(s=>(!n.k||s.k===n.k)&&(!n.f||s.path.includes(n.f)));if(!o.length)return e.out(`<no matches>
`),1;e.out(o.map(s=>`----
time->${re("%a %b %e %H:%M:%S %Y",s.t)}
type=PATH msg=audit(${Math.floor(s.t/1e3)}.214:${s.n}): item=0 name="${s.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(s.t/1e3)}.214:${s.n}): arch=x86_64 syscall=openat success=yes comm="${s.comm}" exe="${s.exe}" uid=${n.i?s.user:s.uid} auid=${n.i?s.auid:s.auidn} key="${s.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function Rt(e){e.on((t,n)=>{let o=e.sys;for(let s of o?.audit??[])if(n===s.path||n.startsWith(s.path+"/")){let r=o.auditlog??=[];if(r.at(-1)?.path===n&&r.at(-1).t>o.now()-400)continue;let i=o.w.sh?.user?.name??"root";r.push({t:o.now(),path:n,k:s.k,n:880+r.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:i,uid:o.users[i]?.uid??0,auid:o.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}h["fail2ban-client"]=e=>{let t=E(e);if(!R(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},o=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(u=>u.data).join(`
`),s=/\[sshd\][^[]*enabled\s*=\s*true/.test(o),r=+(/maxretry\s*=\s*(\d+)/.exec(o)?.[1]??5);if(s&&!n.sshd){let u={};for(let f of t.journal){let c=/Failed password .* from (\S+)/.exec(f.msg);c&&(u[c[1]]=(u[c[1]]??0)+1)}n.sshd={fail:Object.values(u).reduce((f,c)=>f+c,0),ban:Object.keys(u).filter(f=>u[f]>=r)}}s||delete n.sshd;let[i,a,l,d]=e.args;if(i==="status"&&!a)return e.out(`Status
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
`),255);if(i==="set"&&(l==="unbanip"||l==="banip")){let u=n[a]?.ban??[];return l==="banip"?u.includes(d)||u.push(d):n[a].ban=u.filter(f=>f!==d),e.out(`1
`),e.sh.note(l,d),0}return i==="reload"?(delete n.sshd,e.out(`OK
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
`),e.sh.note("telnet",n)};var Xe=[["Services","Login services without encryption","An old login service without encryption is running (telnet)",e=>e.isActive("telnetd.service")],["Services","Services that a server does not need","The printing service runs on a server",e=>e.isActive("cups.service")],["File permissions","Programs with the SUID bit","Unknown program with the SUID bit in /usr/local or /opt",(e,t)=>["/usr/local","/opt"].some(n=>[...t.descend(n,null)].some(o=>o.node.t==="f"&&o.node.mode&2048))],["File permissions","Files that everybody can change","A file in /etc, /opt or /usr/local can be changed by everybody",(e,t)=>["/etc","/opt","/usr/local"].some(n=>[...t.descend(n,null)].some(o=>o.node.t==="f"&&o.node.mode&2))],["SSH","Login as root","root may log in (PermitRootLogin)",e=>String(e.sshd?.permitrootlogin??"yes")!=="no"],["Banners","Legal notice before the login","No legal notice before the login (Banner)",e=>!e.sshd?.banner||e.sshd.banner==="none"],["Accounts","Length of new passwords","Short passwords are allowed (pwquality minlen)",(e,t)=>!(+(/^\s*minlen\s*=\s*(\d+)/m.exec(t.tryGet("/etc/security/pwquality.conf")?.data??"")?.[1]??8)>=12)],["Logging","Watching important files","Nobody watches the important files (auditd rules)",e=>!e.audit?.length],["Logging","Protection against guessing","Nothing blocks people who guess passwords (fail2ban)",(e,t)=>!e.isActive("fail2ban.service")||!/\[sshd\][^[]*enabled\s*=\s*true/.test([t.tryGet("/etc/fail2ban/jail.local")?.data,...[...t.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(n=>n.data)].join(`
`))]];h.lynis=async e=>{let t=E(e);if(e.args[0]!=="audit"||e.args[1]!=="system")return e.out(`Usage: lynis audit system [--quick]

Looks at the whole computer and says what could be safer. It changes nothing.
`),e.args.length?1:0;if(!R(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=Xe.map(([i,a,l,d])=>[i,l,d(t,e.vfs),a]);e.out(`[+] Checking this computer
`);let o="";for(let[i,,a,l]of n)i!==o&&(e.out(`
[+] ${i}
------------------------------------
`),o=i),e.out(`  - ${l.padEnd(46)} [ ${a?te.red+"WARNING"+te.r:te.grn+"OK"+te.r} ]
`),await e.wait(120);let s=n.filter(i=>i[2]),r=94-s.length*6;e.out(`
================================================================================

  Warnings (${s.length}):
  ----------------------------
${s.map(([,i])=>`  ! ${i}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${r} [${"#".repeat(Math.round(r/5)).padEnd(20)}]
  Tests performed : ${Xe.length}
`),e.sh.note("lynis",r)};h.gpg=async e=>{let[t,n]=k(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let o=n[0];if(!o||n.length>1)return e.err(`gpg: ${o?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let s=c=>c.bin?c.data:unescape(encodeURIComponent(c.data));if(t.c){let c=e.vfs.get(e.abs(o),{who:e.who});e.vfs.read(e.abs(o),e.who);let p=t.P;if(!p&&(p=await e.term.ask("Enter passphrase: ",{secret:!0}),p!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!p)return e.err(`gpg: no passphrase given
`),2;let m=[...p].reduce((x,b)=>x*31+b.charCodeAt(0)>>>0,7),g=s(c),$="SIM-GPG1"+String.fromCharCode(m&255,m>>8&255);for(let x=0,b=m;x<g.length;x++)b=b*1103515245+12345>>>0,$+=String.fromCharCode(g.charCodeAt(x)^b>>16&255);let y=e.abs(t.o??o+".gpg");return e.vfs.write(y,$+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",y),0}let r=e.vfs.get(e.abs(o),{who:e.who});if(!r.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let a=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((c,p)=>c*31+p.charCodeAt(0)>>>0,7);if(r.data.charCodeAt(8)!==(a&255)||r.data.charCodeAt(9)!==(a>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let l="",d=r.data.slice(10,-1);for(let c=0,p=a;c<d.length;c++)p=p*1103515245+12345>>>0,l+=String.fromCharCode(d.charCodeAt(c)^p>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let u=!/[\x00-\x08\x0e-\x1f]/.test(l),f=u?decodeURIComponent(escape(l)):l;t.o?(e.vfs.write(e.abs(t.o),f,e.who,{bin:!u}),e.sh.note("wrote",e.abs(t.o))):e.out(f),e.sh.note("gpg","opened")};export{ze as a,Ae as b,Rt as c};
