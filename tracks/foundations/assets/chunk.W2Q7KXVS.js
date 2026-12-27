import{c as A,e as J}from"./chunk.5RCSDFNP.js";import{f as ce,m as H,n as I}from"./chunk.BSJCNOG3.js";import{a as ee,h as j,i as q,j as P}from"./chunk.SKSJMR27.js";var z=(e,t)=>String(e).padStart(t),O=(e,t)=>String(e).padEnd(t),B=e=>e.who.name==="root",Ee="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ie=e=>Array.from({length:e},()=>Ee[Math.floor(Math.random()*64)]).join(""),fe=(e,t)=>({name:t,...e.users[t]});async function X(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),n=>n.charCodeAt(0)),o=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...o)).replace(/=+$/,"")}var D={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},Se=(e,t,o)=>{let[n]=D[e],r=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+ie(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+ie(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+ie(88),s=btoa(JSON.stringify({simulated:!0,type:e,blob:r,comment:t,lock:o?btoa("salt"+o):null}));return{pub:`${n} ${r} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${s.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},te=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function we(e,t="/etc/ssh/sshd_config"){let o={},n={},r=[],s=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|authenticationmethods|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,i=d=>{let u=e.tryGet(d)?.data;if(u==null)return;let p=u.split(`
`);for(let l=0;l<p.length;l++){let m=p[l].replace(/(^|\s)#.*/,"").trim();if(!m)continue;let[f,...c]=m.split(/[\s=]+/),h=f.toLowerCase();if(!s.test(h)){r.push(`${d}: line ${l+1}: Bad configuration option: ${f}`);continue}if(h==="match")return;if(h==="include"){let g=c[0][0]==="/"?c[0]:"/etc/ssh/"+c[0],b=q(g);for(let S of[...e.tryGet(b)?.c?.keys()??[]].sort())new RegExp("^"+P(g).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(S)&&i(b+"/"+S);continue}if(!c.length){r.push(`${d}: line ${l+1}: ${f}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(h)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(c[0])){r.push(`${d} line ${l+1}: unsupported option "${c[0]}".`);continue}o[h]===void 0&&(o[h]=c.join(" "),n[h]=d)}};return i(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...o,_errors:r,_src:n}}A.sshd=e=>{let[t]=I(e,"tTDf:");if(!B(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let o=we(e.vfs);if(o._errors.length)return e.err(o._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${o._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(o).filter(n=>n[0]!=="_"&&!["subsystem","printmotd"].includes(n)).sort().map(n=>`${n} ${o[n]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var ae=(e,t)=>{let o=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===o.ip)return o.self??null;let n=Object.keys(o.remote??{}).find(r=>r===t||r.split(".")[0]===t||o.dns?.[r]===t);return n?o.remote[n]:null};function me(e,t){let o=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,n={};if(!o)return n;let r=!0;for(let s of o.split(`
`)){let i=s.replace(/^\s*#.*/,"").trim();if(!i)continue;let[a,...d]=i.split(/[\s=]+/);if(a.toLowerCase()==="host"){r=d.some(u=>new RegExp("^"+u.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}r&&(n[a.toLowerCase()]??=d.join(" "))}return n}async function Z(e,t,o={}){let[n,r]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],s=me(e,r),i=r;r=s.hostname??r,n??=o.l??s.user??e.who.name;let a=+(o.p??s.port??22),d=o.J??s.proxyjump,u=$=>o.v&&e.err("debug1: "+$+`
`),p=e.vfs,l=e.who.home,m=p.tryGet(l+"/.ssh/config");if(m&&m.mode&18)return e.err(`Bad owner or permissions on ${l}/.ssh/config
`),null;if(u("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(s).length&&u(`${l}/.ssh/config: Applying options for ${i}`),d){if(!ae(e,me(e,d.split("@").pop()).hostname??d.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${d}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await Z(e,d,{...o,J:void 0,p:void 0,quiet:!0}))return null}let f=ae(e,r),c=e.sh.net.dns?.[r]??(r==="localhost"?"127.0.0.1":/^\d/.test(r)?r:f?f.net?.ip??"10.20.4.60":null);if(!f)return e.err(c?`ssh: connect to host ${r} port ${a}: Connection refused
`:`ssh: Could not resolve hostname ${r}: Name or service not known
`),null;if(f.via&&!d)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${r} port ${a}: Connection timed out
`),null;let h=f.sys??f.vfs.sys,g=h?.sshd??we(f.vfs);if(u(`Connecting to ${r} [${c}] port ${a}.`),+g.port!==a||h&&!h.isActive("ssh.service"))return e.err(`ssh: connect to host ${r} port ${a}: Connection refused
`),null;u("Connection established.");let b=($,G=6)=>h?.log("sshd",$,{pid:h.spid=(h.spid??42100)+7,pri:G,fac:"authpriv",unit:"ssh.service"}),S=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,y=l+"/.ssh/known_hosts",L=a===22?r:`[${r}]:${a}`,w=(p.tryGet(y)?.data??"").split(`
`).find($=>$.split(" ")[0].split(",").includes(L)),N=f.hostkey??btoa("hk"+f.host).replace(/=/g,"").slice(0,22)+"aQ7",x=f.fingerprint;if(w&&!w.includes(N))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${x}.
Please contact your system administrator.
Add correct host key in ${y} to get rid of this message.
Offending ED25519 key in ${y}:${p.get(y).data.split(`
`).indexOf(w)+1}
  remove with:
  ssh-keygen -f '${y}' -R '${L}'
Host key for ${L} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",r),null;if(!w){e.out(`The authenticity of host '${L} (${c})' can't be established.
ED25519 key fingerprint is ${x}.
This key is not known by any other names.
`);let $=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if($.trim()!=="yes"&&$.trim()!==x)return e.err(`Host key verification failed.
`),null;p.exists(q(y))||p.mkdir(q(y),e.who,{mode:448}),p.write(y,`${L} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${N}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${L}' (ED25519) to the list of known hosts.
`)}let v=f.users[n],_=g.allowusers?g.allowusers.split(/\s+/).some($=>$.split("@")[0]===n||$.includes("*")&&new RegExp("^"+$.replace(/\*/g,".*")+"$").test(n)):g.allowgroups?g.allowgroups.split(/\s+/).some($=>v?.groups?.includes($)):!0,k=v&&v.expire!==""&&v.expire!=null&&v.expire*864e5<e.sh.now(),Y=v&&_&&!k&&!(n==="root"&&g.permitrootlogin==="no");v&&!_&&b(`User ${n} ${S.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),k&&b(`pam_unix(sshd:account): account ${n} has expired (account expired)`,4);let M=["publickey",...g.passwordauthentication==="yes"?["password"]:[]].filter($=>$!=="publickey"||g.pubkeyauthentication==="yes");u("Authentications that can continue: "+M.join(","));let R=$=>(b(`Accepted ${$} for ${n} ${S} ssh2`),b(`pam_unix(sshd:session): session opened for user ${n}(uid=${v.uid}) by ${n}(uid=0)`),o.quiet||e.sh.note("ssh-auth",$.split(":")[0]==="password"?"password":"publickey"),{R:f,u:n,h:i,how:$,forced:R.forced});if(M.includes("publickey")&&!o.nokeys){let $=[],G=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let E of G)$.push({k:E,label:E.comment,agent:!0});let T=o.i?[e.abs(o.i)]:s.identityfile?[j(s.identityfile.replace(/^~/,l),l)]:["id_rsa","id_ecdsa","id_ed25519"].map(E=>`${l}/.ssh/${E}`);for(let E of T){let F=p.tryGet(E,{who:e.who});if(!F){o.i&&e.err(`Warning: Identity file ${o.i} not accessible: No such file or directory.
`);continue}if(F.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${F.mode.toString(8).padStart(4,"0")} for '${E}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${E}": bad permissions
`),e.sh.note("key-open",E);continue}let W=te(F.data);if(!W){e.err(`Load key "${E}": error in libcrypto
`);continue}$.some(Q=>Q.k.blob===W.blob)||$.push({k:W,label:E})}for(let{k:E,label:F,agent:W}of $){if(u(`Offering public key: ${F} ${D[E.type][2]} ${await X(E.blob)}${W?" agent":""}`),!v)continue;let Q=f.vfs.tryGet(v.home+"/.ssh/authorized_keys"),oe=Q?.data.split(`
`).find(C=>C.includes(E.blob)&&C.trim()[0]!=="#");if(!oe)continue;let re=[[v.home,f.vfs.tryGet(v.home)],[v.home+"/.ssh",f.vfs.tryGet(v.home+"/.ssh")],[v.home+"/.ssh/authorized_keys",Q]].find(([,C])=>C&&(C.mode&18||C.u!==n&&C.u!=="root"));if(re&&g.strictmodes!=="no"){b(`Authentication refused: bad ownership or modes for ${re[1].t==="d"?"directory":"file"} ${re[0]}`,4);continue}if(!Y)continue;if(u(`Server accepts key: ${F}`),E.lock&&!W){let C=!1;for(let he=0;he<3&&!C;he++){let Ae=await e.term.ask(`Enter passphrase for key '${F}': `,{secret:!0});C=btoa("salt"+Ae)===E.lock}if(!C)continue}let ke=/(?:^|,|\s)command="([^"]*)"/.exec(oe.split(E.blob)[0]);R.forced=ke?.[1];let pe=/from="([^"]*)"/.exec(oe.split(E.blob)[0]);if(pe&&!pe[1].split(",").some(C=>new RegExp("^"+C.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){b(`Authentication tried for ${n} with correct key but not from a permitted host`,4),R.forced=void 0;continue}return R(`publickey: ${D[E.type][2]} ${await X(E.blob)}`.replace("publickey:","publickey"))}}if(M.includes("password")&&!o.batch)for(let $=0;$<3;$++){let G=await e.term.ask(`${n}@${r}'s password: `,{secret:!0});if(Y&&!v.locked&&v.password&&G===v.password&&!(n==="root"&&g.permitrootlogin!=="yes"))return R("password");b(`Failed password for ${v?"":"invalid user "}${n} ${S} ssh2`,4),$<2&&e.err(`Permission denied, please try again.
`)}else b(`Connection closed by ${v?"authenticating":"invalid"} user ${n} ${e.sh.net.ip} [preauth]`,4);return e.err(`${n}@${r}: Permission denied (${M.join(",")||"none"}).
`),e.sh.note("ssh-denied",M.join(",")),null}var ge=(e,t)=>{let o=e.sh.users,n=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...o,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:o,net:n,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};A.ssh=async e=>{let[t,o]=I(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!o[0])throw new H("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let n=await Z(e,o[0],t);if(!n)return 255;let r=[];if(t.L){let i=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!i)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let a=e.sh.net,d=+i[2];if(a.listen.some(u=>u.port===d)){if(e.err(`bind [127.0.0.1]:${d}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${d}
Could not request local forwarding.
`),t.N)return 255}else{let u={proto:"tcp",addr:"127.0.0.1",port:d,name:"ssh",pid:e.sh.procs.next++};a.listen.push(u),(a.fwd??={})[d]={R:n.R,host:i[3],port:+i[4]},r.push(()=>{a.listen=a.listen.filter(p=>p!==u),delete a.fwd[d]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||o.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{r.forEach(i=>i())}let s=n.forced??o.slice(1).join(" ");if(s){ge(e,n);let i=e.sh.frames.at(-1);try{return n.forced&&e.sh.note("ssh-forced",n.forced),await e.sh.exec(ce(s),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),r.forEach(a=>a()),e.sh.note("ssh-ran",n.h)}}ge(e,n),e.sh.frames.at(-1).undo=r,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${n.R.vfs.tryGet("/etc/motd")?.data,""}${n.R.last===null?"":`Last login: ${n.R.last??"Tue Nov 17 18:02:11 2026 from 10.20.4.8"}
`}`),e.sh.note("ssh",n.h)};A.scp=async e=>{let[t,o]=I(e,"rP:i:qpJ:");if(o.length<2)throw new H("usage: scp [-r] [-i identity_file] [-P port] source ... target");let n=/^([^/:]+):(.*)$/,r=o.at(-1),s=n.exec(r),i=o.slice(0,-1),a=n.exec(i[0]);if(!a==!s)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let d=await Z(e,(a??s)[1],{i:t.i,p:t.P,J:t.J});if(!d)return 255;let u=fe(d.R,d.u),p=m=>j((m||".").replace(/^~\/?/,""),u.home),l=0;for(let m of i){let f=a?{v:d.R.vfs,w:u,p:p(n.exec(m)?.[2]??m)}:{v:e.vfs,w:e.who,p:e.abs(m)},c=a?{v:e.vfs,w:e.who,p:e.abs(r)}:{v:d.R.vfs,w:u,p:p(s[2])};try{let h=f.v.get(f.p,{who:f.w});if(h.t==="d"){if(!t.r){e.err(`scp: local "${m}" is not a regular file
`),l=1;continue}let b=c.p;c.v.exists(b)&&(b=j(P(f.p),b));for(let S of f.v.descend(f.p,f.w)){let y=b+S.path.slice(f.p.length);S.node.t==="d"?c.v.mkdir(y,c.w,{parents:!0}):S.node.t==="f"&&(c.v.write(y,f.v.read(S.path,f.w),c.w,{bin:S.node.bin}),e.out(`${O(P(y),45)} 100% ${z(f.v.size(S.node),6)}     1.1MB/s   00:00    
`))}a?e.sh.note("wrote",b):e.sh.note("scp-up",b);continue}f.v.read(f.p,f.w);let g=c.p;c.v.tryGet(g)?.t==="d"&&(g=j(P(f.p),g)),c.v.write(g,h.data,c.w,{bin:h.bin}),a?e.sh.note("wrote",g):e.sh.note("scp-up",g),e.out(`${O(P(f.p),45)} 100% ${z(f.v.size(h),6)}     1.1MB/s   00:00    
`)}catch(h){if(!(h instanceof ee))throw h;e.err(`scp: ${n.exec(m)?.[2]??m}: ${h.message}
`),l=1}}return l};A["ssh-keygen"]=async e=>{let[t,o]=I(e,"t:b:C:f:N:lyR:pqE:F:"),n=e.who.home+"/.ssh";if(t.R){let f=t.f?e.abs(t.f):n+"/known_hosts",c=e.vfs.tryGet(f),h=c?.data.split(`
`)??[];return h.some(g=>g.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(f+".old",c.data,e.who),e.vfs.write(f,h.filter(g=>!g.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${h.findIndex(g=>g.startsWith(t.R))+1}
${f} updated.
Original contents retained as ${f}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${f}
`),1)}if(t.F){let f=(e.vfs.tryGet(n+"/known_hosts")?.data??"").split(`
`).filter(c=>c.split(" ")[0].split(",").includes(t.F));return e.out(f.map(c=>`# Host ${t.F} found
${c}
`).join("")),+!f.length}if(t.l){let f=e.abs(t.f??n+"/id_ed25519.pub");if(!e.vfs.exists(f))return e.err(`ssh-keygen: ${t.f??f}: No such file or directory
`),255;e.vfs.exists(f+".pub")&&(f+=".pub");for(let c of e.vfs.read(f,e.who).split(`
`).filter(h=>h.trim()&&h[0]!=="#")){let h=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(c);if(!h)continue;let g=Object.values(D).find(b=>b[0]===h[1]);e.out(`${g?.[3]??256} ${await X(h[2])} ${h[3]||"no comment"} (${g?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",f),0}if(t.y){let f=te(e.vfs.read(e.abs(t.f??n+"/id_ed25519"),e.who));return f?(e.out(`${D[f.type][0]} ${f.blob} ${f.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let r=async()=>{for(;;){let f=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(f&&f.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(f===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return f;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let f=e.abs(t.f??n+"/id_ed25519"),c=te(e.vfs.read(f,e.who));if(!c)return e.err(`Failed to load key: invalid format
`),255;if(c.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==c.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let h=t.N??await r();c.lock=h?btoa("salt"+h):null;let g=btoa(JSON.stringify(c));return e.vfs.write(f,`-----BEGIN OPENSSH PRIVATE KEY-----
${g.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",h?"set":"none"),0}let s=t.t??"ed25519";if(!D[s])return e.err(`unknown key type ${s}
`),255;let i=D[s],a=s==="rsa"?+(t.b??3072):i[3];if(s==="rsa"&&a<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${s} key pair.
`);let d=t.f;if(d||(d=(await e.term.ask(`Enter file in which to save the key (${n}/${i[1]}): `)).trim()||`${n}/${i[1]}`),d=e.abs(d.replace(/^~/,e.who.home)),e.vfs.exists(d)&&(e.out(`${d} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(q(d))){if(q(d)!==n)return e.err(`Saving key "${d}" failed: No such file or directory
`),1;e.vfs.mkdir(n,e.who,{mode:448}),e.out(`Created directory '${n}'.
`)}let u=t.N??await r(),p=Se(s,t.C??`${e.who.name}@${e.sh.host}`,u);e.vfs.write(d,p.priv,e.who,{mode:384}),e.vfs.write(d+".pub",p.pub,e.who,{mode:420});let l=await X(p.pub.split(" ")[1]),m=()=>{let f=Array.from({length:9},()=>Array(17).fill(" ")),c=8,h=4;for(let g of l.slice(7)){let b=g.charCodeAt(0);for(let S of[b&3,b>>2&3]){c=Math.max(0,Math.min(16,c+(S&1?1:-1))),h=Math.max(0,Math.min(8,h+(S&2?1:-1)));let y=" .o+=*BOX@%&#/^".indexOf(f[h][c]);f[h][c]=" .o+=*BOX@%&#/^"[Math.min(14,y+1)]}}return f[4][8]="S",f[h][c]="E",`+--[${`${i[2]} ${a}`}]--+
`.replace(/^\+--(.*)--\+$/m,(g,b)=>"+"+b.padStart(9+Math.ceil(b.length/2),"-").padEnd(17,"-")+"+")+f.map(g=>`|${g.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${d}
Your public key has been saved in ${d}.pub
The key fingerprint is:
${l} ${p.pub.trim().split(" ")[2]}
The key's randomart image is:
${m()}`),e.sh.note("keygen",s),u&&e.sh.note("key-passphrase","set")};A["ssh-copy-id"]=async e=>{let[t,o]=I(e,"i:p:f"),n=o[0];if(!n)throw new H("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let r=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(l=>`${e.who.home}/.ssh/${l}.pub`).find(l=>e.vfs.exists(l));if(r&&!r.endsWith(".pub")&&(r+=".pub"),!r||!e.vfs.exists(r))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let s=e.vfs.read(r,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${r}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let i=await Z(e,n,{p:t.p});if(!i)return 1;let a=fe(i.R,i.u),d=i.R.vfs,u=a.home+"/.ssh/authorized_keys";if(d.tryGet(u)?.data.includes(s.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;d.exists(a.home+"/.ssh")||d.put(a.home+"/.ssh",{type:"d",owner:i.u,group:a.group,mode:448,mtime:e.sh.now()});let p=d.tryGet(u);p?p.data+=(p.data.endsWith(`
`)||!p.data?"":`
`)+s:d.put(u,{data:s,owner:i.u,group:a.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${n}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",i.h)};A["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};A["ssh-add"]=async e=>{let[t,o]=I(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let n=e.sh.agent??=[];if(t.D)return n.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!n.length)return e.out(`The agent has no identities.
`),1;for(let s of n)e.out(t.L?`${D[s.type][0]} ${s.blob} ${s.comment}
`:`${D[s.type][3]} ${await X(s.blob)} ${s.comment} (${D[s.type][2]})
`);return 0}let r=o.length?o.map(s=>e.abs(s)):["id_rsa","id_ed25519"].map(s=>`${e.who.home}/.ssh/${s}`).filter(s=>e.vfs.exists(s));for(let s of r){let i=e.vfs.get(s,{who:e.who});if(i.mode&63)return e.err(`Permissions ${i.mode.toString(8).padStart(4,"0")} for '${s}' are too open.
`),1;let a=te(e.vfs.read(s,e.who));if(!a)return e.err(`Error loading key "${s}": invalid format
`),1;if(a.lock){let d=await e.term.ask(`Enter passphrase for ${s}: `,{secret:!0});for(;btoa("salt"+d)!==a.lock;){if(!d)return 1;d=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}n.some(d=>d.blob===a.blob)||n.push(a),e.err(`Identity added: ${s} (${a.comment})
`),e.sh.note("agent-key",a.comment)}};A["ssh-keyscan"]=e=>{let[,t]=I(e,"t:p:H");for(let o of t){let n=ae(e,o);n&&(e.err(`# ${o}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${o} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${n.hostkey??btoa("hk"+n.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};A.rsync=async e=>{let[t,o]=I(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(o.length<2)throw new H(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let n=/^([^/:]+):(.*)$/,r=o.at(-1),s=n.exec(r),i=n.exec(o[0]);if(i&&s)return e.err(`The source and destination cannot both be remote.
`),1;let a=null;if(i||s){let w=(t.e??"").split(/\s+/),N=x=>{let v=w.indexOf(x);return v>0?w[v+1]:void 0};if(a=await Z(e,(i??s)[1],{i:N("-i"),p:N("-p")}),!a)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let d={v:e.vfs,w:e.who,p:w=>e.abs(w)},u=a&&{v:a.R.vfs,w:fe(a.R,a.u),p:w=>j((w||".").replace(/^~\/?/,""),a.R.users[a.u].home)},p=i?u:d,l=s?u:d,m=[].concat(t.E??[]).map(w=>new RegExp("(^|/)"+w.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),f=[],c=[],h=0,g=0,b=0,S=0,y=l.p(s?s[2]:r),L=new Set;if(!t.r&&!t.a)for(let w of o.slice(0,-1)){let N=p.p(i?n.exec(w)[2]:w);if(p.v.tryGet(N)?.t==="d")return e.out(`skipping directory ${w}
`),0}try{if(!l.v.exists(y)&&!t.n){if(!l.v.exists(q(y)))return e.err(`rsync: [Receiver] mkdir "${y}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;l.v.mkdir(y,l.w),f.push(`created directory ${y}`)}for(let w of o.slice(0,-1)){let N=i?n.exec(w)[2]:w,x=p.p(N),v=p.v.get(x,{who:p.w}),_=v.t==="d"&&!/\/$/.test(N)?y+"/"+P(x):v.t==="d"?y:y+"/"+P(x);for(let k of[...p.v.descend(x,p.w)]){let Y=k.path.slice(x.length).replace(/^\//,""),M=(_===y?"":P(x)+(Y?"/":""))+Y;if(m.some(T=>T.test(M)))continue;let R=_+(Y?"/"+Y:"");L.add(R);let $=l.v.tryGet(R,{follow:!1});if(k.node.t==="d"){if(!$&&(f.push((M||".")+"/"),!t.n&&(l.v.mkdir(R,l.w,{parents:!0,mode:k.node.mode}),t.a&&l.w.name==="root"))){let T=l.v.get(R);T.u=k.node.u,T.g=k.node.g}continue}if(b+=p.v.size(k.node),k.node.t==="l"){$||(f.push(`${M} -> ${k.node.target}`),t.n||l.v.link(k.node.target,R,l.w));continue}if($&&$.data===k.node.data&&(!t.a||Math.abs($.m-k.node.m)<1e3))continue;if(t.K&&!$){let T=l.v.tryGet(j([].concat(t.K)[0],y)+R.slice(y.length));if(T&&T.t==="f"&&T.data===k.node.data&&Math.abs(T.m-k.node.m)<1e3){t.n||l.v.link(j([].concat(t.K)[0],y)+R.slice(y.length),R,l.w,{hard:!0}),h++;continue}}let G;try{G=p.v.read(k.path,p.w)}catch{e.err(`rsync: [sender] send_files failed to open "${k.path}": Permission denied (13)
`),S=23;continue}if(f.push(M),g+=p.v.size(k.node),!t.n){let T=l.v.write(R,G,l.w,{bin:k.node.bin,m:t.a?k.node.m:void 0});t.a&&(T.mode=k.node.mode,l.w.name==="root"&&(T.u=k.node.u,T.g=k.node.g))}}}if(t.X){let w=N=>{for(let[x,v]of[...l.v.tryGet(N)?.c??[]]){let _=N+"/"+x;if(L.has(_)){v.t==="d"&&w(_);continue}m.some(k=>k.test(_.slice(y.length+1)))||(c.push(`deleting ${_.slice(y.length+1)}${v.t==="d"?"/":""}`),t.n||l.v.remove(_,l.w,{recursive:!0}))}};for(let N of o.slice(0,-1)){let x=i?n.exec(N)[2]:N;w(/\/$/.test(x)?y:y+"/"+P(p.p(x)))}}}catch(w){if(!(w instanceof ee))throw w;return e.err(`rsync: ${w.path?`[Receiver] "${w.path}" `:""}failed: ${w.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...c,...f].map(w=>w+`
`).join("")}
sent ${(g+412).toLocaleString("en")} bytes  received ${38+f.length*19} bytes  ${((g+900)/1.5).toFixed(2)} bytes/sec
total size is ${b.toLocaleString("en")}  speedup is ${(b/(g+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),h&&e.sh.note("rsync-linked",h),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${r}`),S};var xe=1048576,U=e=>e.vfs.sys,be=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),K=(e,t)=>{let o=t.replace(/^\/dev\//,""),n=(e.lvm?.lv??[]).find(r=>`${r.vg}/${r.name}`===o||`mapper/${r.vg}-${r.name}`===o||/^UUID=/.test(t)&&r.uuid&&r.uuid===t.slice(5).replace(/"/g,""));return n?(n.id=`${n.vg}/${n.name}`,n):be(e).find(r=>r.name===o||/^UUID=/.test(t)&&r.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&r.label===t.slice(6))??e.disks.find(r=>r.name===o)},ve=e=>e.id??e.name,ne=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,V=(e,t)=>e.mounts.filter(o=>o.dev===ve(t)).map(o=>o.at),se=(e,t=[])=>{let o=[];return e.forEach(n=>n.forEach((r,s)=>{o[s]=Math.max(o[s]??0,String(r).length)})),e.map(n=>n.map((r,s)=>t.includes(s)?z(r,o[s]):s===n.length-1?r:O(r,o[s])).join(" ")+`
`).join("")},de=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>$e(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>$e(e,t))],$e=(e,t)=>{let o=K(e,t.dev),n=o.fskb??o.kb;return["/dev/"+ne(o),o.fs,n,Math.min(n,(o.used??0)+e.usage(t.at)),t.at]};A.df=e=>{let[t,o]=I(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),n=U(e),r=de(n).filter(i=>i[1]!==t.x);if(o.length&&(r=o.flatMap(i=>{let a=e.abs(i);return e.vfs.exists(a)?[de(n).filter(d=>a===d[4]||a.startsWith(d[4]==="/"?"/":d[4]+"/")).sort((d,u)=>u[4].length-d[4].length)[0]]:(e.err(`df: ${i}: No such file or directory
`),[])})),!r.length)return 1;let s=i=>t.h?J(i*1024):i;if(t.i)return e.out(se([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...r.map(([i,,a,d,u])=>{let p=Math.round(a/16),l=n.inodes?.[u]??Math.round(d/a*p*.12);return[i,p,l,p-l,Math.ceil(l/p*100)+"%",u]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(se([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...r.map(([i,a,d,u,p])=>[i,...t.T?[a]:[],s(d),s(u),s(d-u),Math.ceil(u/d*100)+"%",p])],t.T?[2,3,4,5]:[1,2,3,4]))};A.lsblk=e=>{let[t]=I(e,"fpao:",{fs:"f"}),o=U(e),n=[];for(let i of o.disks){n.push([i,"disk",""]);let a=(d,u)=>{let p=o.lvm?.pv.find(m=>m.dev===d.name)?.vg,l=(o.lvm?.lv??[]).filter(m=>m.vg===p&&p);l.forEach((m,f)=>n.push([{...m,id:`${m.vg}/${m.name}`,name:`${m.vg}-${m.name}`},"lvm",u+(f===l.length-1?"└─":"├─")]))};i.parts.length||a(i,""),i.parts.forEach((d,u)=>{n.push([d,"part",u===i.parts.length-1?"└─":"├─"]),a(d,u===i.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${O("NAME",7)} FSTYPE FSVER LABEL     ${O("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+n.map(([a,,d])=>{let u=V(o,a)[0],p=u&&de(o).find(l=>l[4]===u);return`${O(d+a.name,7)} ${O(a.fs??"",6)} ${O(a.fs==="ext4"?"1.0":"",5)} ${O(a.label??"",9)} ${O(a.uuid??"",38)} ${z(p?J((p[2]-p[3])*1024):"",7)} ${z(p?Math.ceil(p[3]/p[2]*100)+"%":"",6)} ${u??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let r=252,s=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+n.map(([i,a,d])=>{a==="disk"&&(s=0);let u=Math.max(7,...n.map(([p,,l])=>(l+p.name).length));return a==="lvm"?`${O(d+i.name,u)} 253:${O((o.lvm?.lv??[]).findIndex(p=>p.name===i.name.split("-").pop()),4)} 0 ${z(i.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${V(o,i)[0]??""}
`:`${O(d+i.name,u)} ${r}:${O(a==="disk"?o.disks.indexOf(i)*16:o.disks.findIndex(p=>p.parts.includes(i))*16+ +/\d+$/.exec(i.name)[0]+0*s++,4)} 0 ${z(i.size,5)}  0 ${a} ${V(o,i)[0]??""}
`}).join(""))};A.blkid=e=>{let t=U(e),o=e.args.find(n=>n[0]!=="-");if(!B(e)&&!o)return 2;for(let n of[...be(t),...t.lvm?.lv??[]].filter(r=>r.fs&&(!o||"/dev/"+r.name===o||`/dev/${r.vg}/${r.name}`===o||"/dev/"+ne(r)===o)))e.out(`/dev/${ne(n)}: ${n.label?`LABEL="${n.label}" `:""}UUID="${n.uuid}" BLOCK_SIZE="4096" TYPE="${n.fs}"
`);e.sh.note("blkid")};var Ne=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),ue=e=>t=>{let[o,n]=I(t,"L:Fqm:t:",{label:"L"}),r=U(t);if(!n[0])throw new H(`Usage: ${t.name} [-L volume-label] device`);if(!B(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${n[0]}: Permission denied while trying to determine filesystem size
`),1;let s=K(r,n[0]);if(!s)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${n[0]} does not exist and no size was specified.
`),1;if(V(r,s).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${n[0]} is mounted; will not make a filesystem here!
`),1;if(s.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${n[0]}
This device has partitions: ${s.parts.map(i=>i.name).join(", ")}. Use one of them.
`),1;Object.assign(s,{fs:o.t??e,uuid:Ne(),label:o.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(s.kb/4)} 4k blocks and ${Math.round(s.kb/16)} inodes
Filesystem UUID: ${s.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),s.vg&&(s.fskb=s.kb),t.sh.note("mkfs",s.name)};A["mkfs.ext4"]=ue("ext4");A.mkfs=e=>ue("ext4")(e);A["mkfs.xfs"]=ue("xfs");A.fdisk=async e=>{let[t,o]=I(e,"l"),n=U(e);if(!B(e))return e.err(`fdisk: cannot open ${o[0]??"/dev/vda"}: Permission denied
`),1;let r=l=>`Disk /dev/${l.name}: ${l.size.replace(/([GM])$/," $1iB")}, ${l.kb*1024} bytes, ${l.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${l.parts.length?"gpt":"none"}
${l.parts.length?`
Device      Size Type
${l.parts.map(m=>`/dev/${O(m.name,6)} ${z(m.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(n.disks.filter(l=>!o[0]||"/dev/"+l.name===o[0]).map(r).join(`
`)),e.sh.note("fdisk-l"),0;let s=n.disks.find(l=>"/dev/"+l.name===o[0]);if(!s)return e.err(`fdisk: cannot open ${o[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let i=s.parts.map(l=>({...l})),a=!1,d=e.stdin?e.stdin.split(`
`):null,u=async l=>d?(e.out(l+`
`),d.length?d.shift():"q"):e.term.ask(l),p=()=>s.kb-i.reduce((l,m)=>l+m.kb,0);for(;;){let l=(await u(`
Command (m for help): `)).trim();if(l==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(l==="p")e.out(r({...s,parts:i}));else{if(l==="q")return 0;if(l==="g")i=[],a=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(l==="n"){if(p()<1024){e.out(`No free sectors available.
`);continue}let m=i.length+1,f=(await u(`Partition number (${m}-128, default ${m}): `)).trim()||m;await u("First sector (2048-, default 2048): ");let c=(await u("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),h=/^\+(\d+)([MG])$/.exec(c),g=h?h[1]*{M:1024,G:xe}[h[2]]:p();if(g>p()){e.out(`Value out of range.
`);continue}i.push({name:s.name+f,size:J(g*1024),kb:g,parts:void 0}),a=!0,e.out(`
Created a new partition ${f} of type 'Linux filesystem' and of size ${J(g*1024).replace(/([GM])$/," $1iB")}.
`)}else if(l==="d"){let m=i.pop();a=!0,e.out(m?`Partition ${/\d+$/.exec(m.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(l==="w"){if(s.parts.some(m=>V(n,m).length)&&a)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;s.parts=i,delete s.fs;for(let m of i)e.vfs.put("/dev/"+m.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",s.name),0}else e.out(`${l}: unknown command
`)}}};function ye(e,t,o,n){let r=K(t,o);if(!r)return`mount: ${n}: special device ${o} does not exist.`;let s=e.tryGet(n);return!s||s.t!=="d"?`mount: ${n}: mount point does not exist.`:r.fs?t.mounts.some(i=>i.at===n)?`mount: ${n}: /dev/${r.name} already mounted on ${n}.`:(t.mounts.push({dev:ve(r),at:n,hide:{c:s.c,mode:s.mode,u:s.u,g:s.g}}),s.c=r.tree??=new Map,Object.assign(s,r.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",n),null):`mount: ${n}: wrong fs type, bad option, bad superblock on /dev/${r.name}, missing codepage or helper program, or other error.`}var le=e=>e.get("/etc/fstab").data.split(`
`).map((t,o)=>[t.replace(/#.*/,"").trim(),o+1]).filter(([t])=>t).map(([t,o])=>{let[n,r,s,i,a,d]=t.split(/\s+/);return{dev:n,at:r,fs:s,opt:i,d:a,p:d,i:o}});A.mount=e=>{let[t,o]=I(e,"at:o:vl",{all:"a"}),n=U(e);if(!o.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+n.mounts.map(a=>`/dev/${ne(K(n,a.dev))} on ${a.at} type ${K(n,a.dev).fs} (${a.ro?"ro":"rw"},relatime)
`).join("")),0;if(!B(e))return e.err(`mount: ${o[1]??o[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let a=n.mounts.find(d=>d.at===e.abs(o.at(-1)??""));return a?(a.ro=/\bro\b/.test(t.o),e.sh.note("remount",(a.ro?"ro ":"rw ")+a.at),0):(e.err(`mount: ${o.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let a=0;for(let d of le(e.vfs)){if(/noauto/.test(d.opt)||d.fs==="swap"||d.at==="none"||n.mounts.some(p=>p.at===d.at))continue;let u=d.fs?ye(e.vfs,n,d.dev,d.at):`mount: /etc/fstab: parse error at line ${d.i} -- ignored`;u&&(e.err((/special device/.test(u)?`mount: ${d.at}: can't find ${d.dev}.`:u)+`
`),a=32)}return e.sh.note("mount-a",a),a}let[r,s]=o;if(!s){let a=le(e.vfs).find(d=>d.at===e.abs(r)||d.dev===r);if(!a)return e.err(`mount: ${r}: can't find in /etc/fstab.
`),1;r=a.dev,s=a.at}let i=ye(e.vfs,n,r,e.abs(s));if(i)return e.err(i+`
`),32;e.sh.note("mounted",e.abs(s))};A.umount=e=>{let t=U(e),[o,n]=I(e,"lf");if(!n[0])throw new H("Usage: umount [-l] source | directory");if(!B(e))return e.err(`umount: ${n[0]}: must be superuser to unmount.
`),32;let r=n[0],s=t.mounts.find(u=>u.at===e.abs(r)||"/dev/"+u.dev===r);if(!s)return e.err(`umount: ${r}: not mounted.
`),32;let i=t.open.some(u=>(u.path===s.at||u.path.startsWith(s.at+"/"))&&!u.dead&&(u.pid?e.sh.procs.get(u.pid):t.isActive((u.unit??"")+".service")));if(s.at==="/"||!o.l&&i||!o.l&&[e.sh.cwd,...e.sh.frames.map(u=>u.cwd)].some(u=>u===s.at||u.startsWith(s.at+"/")))return e.err(`umount: ${s.at}: target is busy.
`),32;let a=e.vfs.get(s.at),d=K(t,s.dev);d.tree=a.c,d.meta={mode:a.mode,u:a.u,g:a.g},Object.assign(a,s.hide??{c:new Map}),t.mounts=t.mounts.filter(u=>u!==s),e.sh.note("unmounted",s.at)};A.findmnt=e=>{let t=U(e);if(e.args.includes("--verify")){let r=0;for(let s of le(e.vfs)){let i=[];s.fs?(!K(t,s.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(s.dev)&&i.push(`[E] unreachable on boot required source: ${s.dev}`),s.at!=="none"&&!e.vfs.exists(s.at)&&i.push("[E] unreachable on boot required target: No such file or directory")):i.push("[E] parse error: not enough fields"),i.length&&(r+=i.length,e.out(`${s.at??s.dev}
   ${i.join(`
   `)}
`))}return e.out(r?`
0 parse errors, ${r} error${r>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",r),+!!r}let o=e.args.find(r=>r[0]!=="-"),n=t.mounts.filter(r=>!o||r.at===e.abs(o)||"/dev/"+r.dev===o);if(!n.length)return 1;e.out(se([["TARGET","SOURCE","FSTYPE","OPTIONS"],...n.map(r=>[r.at,"/dev/"+r.dev,K(t,r.dev).fs,"rw,relatime"])]))};A.swapon=e=>{(e.args.includes("--show")||!e.args.length)&&e.out(`NAME      TYPE SIZE USED PRIO
/swap.img file   2G   0B   -2
`)};A.truncate=e=>{let[t,o]=I(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new H(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let n=/^(\d+)([KMG]?)$/.exec(t.s);if(!n)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let r=n[1]*{"":1,K:1024,M:1048576,G:1073741824}[n[2]];for(let s of o){let i=e.abs(s);e.vfs.tryGet(i,{who:e.who})||e.vfs.write(i,"",e.who);let a=e.vfs.get(i,{who:e.who});if(!e.vfs.can(a,"w",e.who))throw new ee("EACCES",i);r<4e6?(a.data=a.data.slice(0,r).padEnd(r,"\0"),delete a.fake):a.fake=r,a.m=e.sh.now(),e.vfs.changed("write",i),e.sh.note("truncated",i)}};A.lsof=e=>{let t=U(e),o=e.args.join(" "),n=[],r=(s,i,a,d,u,p,l,m)=>n.push([s.slice(0,9),i,a,d,u,p,l,m]);if(/-i/.test(o)){let s=+/:(\d+)/.exec(o)?.[1];for(let i of e.sh.net.listen)(!s||i.port===s)&&r(i.name,i.pid??1,e.sh.procs.get(i.pid)?.user??"root","6u","IPv4","0t0",i.proto.toUpperCase(),`${i.addr==="0.0.0.0"?"*":i.addr}:${i.port} (LISTEN)`);B(e)||n.splice(0,99,...n.filter(i=>i[2]===e.who.name))}else{let s=e.args.find(i=>i[0]==="/");for(let i of t.open){let a=t.state[(i.unit??"").replace(/(\.service)?$/,".service")];!a?.pid&&!i.pid||/\+L1/.test(o)&&!i.dead||s&&!i.path.startsWith(s)||i.pid&&!e.sh.procs.get(i.pid)||r(a?.name??e.sh.procs.get(i.pid)?.name??i.unit,a?.pid??i.pid,e.sh.procs.get(a?.pid??i.pid)?.user??"root","3w","REG",String(i.node?.fake??4096),"131"+i.path.length*97,i.path+(i.dead?" (deleted)":""))}B(e)||n.splice(0,99)}if(!n.length)return e.sh.note("lsof",o),1;e.out(se([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...n],[1,3,5])),e.sh.note("lsof",o)};A.fuser=e=>{let t=U(e),o=e.args.find(s=>s[0]==="/"),n=e.args.some(s=>/^-\w*m/.test(s)),r=t.open.filter(s=>(s.path===o||n&&s.path.startsWith(o+"/"))&&(!s.pid||e.sh.procs.get(s.pid)));if(!r.length)return 1;e.out(`${o}: ${r.map(s=>t.st((s.unit??"")+".service").pid??s.pid).join(" ")}
`)};export{X as a,te as b,we as c,Z as d,ye as e};
