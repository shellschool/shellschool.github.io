import{a as S,b as N,f as ye,n as we}from"./chunk.JHYXPHHF.js";import{d as be}from"./chunk.TX4O4523.js";import{$ as fe,Q,S as V,T as I,U as Z,V as ie,W as $e,e as je,f as Ce,l as We,r as Me,s as J,u as ce,v as Oe,w as Ie,x as Se}from"./chunk.26RALXBI.js";import{a as me,b as C,c as Y,e as ge,f as re,n as B,o as De,p as K}from"./chunk.VVEET3PL.js";import{b as q,e as te,m as de,n as oe,s as pe}from"./chunk.GOJSA5PB.js";import{b as He}from"./chunk.2EROQ42Y.js";import{b as Re}from"./chunk.W2Q7KXVS.js";import{c as Te}from"./chunk.5RCSDFNP.js";import{h as ee,j as xe}from"./chunk.SKSJMR27.js";var M=(e,t=1)=>{let o=new me("",t);return o.raw=e,o},U="boatyard.example",le="AAAAC3NzaC1lZDI1NTE5AAAAIBoatyardExampleHostKey00000000000000000000aQ7",ft=`${U} ssh-ed25519 ${le}
`,F=`fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
`,ne=e=>e<1024?`${e} bytes`:e<1048576?`${(e/1024).toFixed(2)} KiB`:`${(e/1048576).toFixed(2)} MiB`;async function X(e,t,o="read"){let r,n=e.sh.hub??null;if(r=/^(https?):\/\/(?:([^:@/]*)(?::([^@/]*))?@)?([^/:]+)(?::\d+)?\/(.+?)\/?$/.exec(t)){let[,a,s,l,u,h]=r,p=`${a}://${u}/${h}/`;if(u!==U||!n)throw M(`fatal: unable to access '${p}': Could not resolve host: ${u}
`,128);return ze(e,n,{proto:a,user:s,pass:l,host:u,path:h,url:t,need:o})}if((r=/^(?:ssh:\/\/)?(?:([^@/:]+)@)?([^/:]+)(?::(?!\/\/)|\/)(.+)$/.exec(t))&&!/^[./~]/.test(t)&&(/^ssh:/.test(t)||!t.slice(0,t.indexOf(":")).includes("/")&&t.includes(":"))){let[,a,s,l]=r;if(s!==U||!n)throw M(`ssh: Could not resolve hostname ${s}: Name or service not known
${F}`,128);let u=await Ne(e,n,a??e.who.name),h=n.find(l.replace(/^\//,""));if(!h||!n.may(u,h,"read"))throw M(`ERROR: Repository not found.
${F}`,128);if(o==="write"&&!n.may(u,h,"write"))throw M(`ERROR: ${u.deploy?"The key you are authenticating with has been marked as read only.":`Permission to ${h.full} denied to ${u.login}.`}
${F}`,128);return{R:h.git,url:t,hub:n,who:u,repo:h,via:"ssh"}}let i=t.replace(/^file:\/\//,""),c=ee(i.replace(/^~\//,e.who.home+"/"),e.R0??e.repo?.wt??e.cwd);for(let a of[c+"/.git",c,c+".git/.git",c+".git"])if(e.vfs.tryGet(a+"/HEAD")?.t==="f"&&e.vfs.tryGet(a+"/objects")){let l=a.endsWith("/.git")?a.slice(0,-5):null,u=new B({vfs:e.vfs,who:e.who,now:()=>e.sh.now(),env:e.env,home:e.who.home,gd:a,wt:l});return u.host=e.sh.host,{R:u,url:t,path:a,local:!0}}throw M(`fatal: '${t}' does not appear to be a git repository
${F}`,128)}async function ze(e,t,{proto:o,user:r,pass:n,host:i,path:c,url:a,need:s}){let l=t.find(c),u=`${o}://${i}`,h=`${u}/${c}${/\.git$/.test(c),""}`,p=f=>M(f,128),m=()=>p(`remote: Repository not found.
fatal: repository '${h}/' not found
`);if(l&&l.visibility==="public"&&s==="read")return{R:l.git,url:a,hub:t,who:null,repo:l,via:"https"};let g=(e.repo??e.find())?.confAll().filter(f=>f.k==="credential.helper").map(f=>f.v)??[e.anyConf("credential.helper")].filter(Boolean),k=g.find(f=>/^store/.test(f)),R=g.find(f=>/^cache/.test(f)),v=(/--file[= ](\S+)/.exec(k??"")?.[1]??"~/.git-credentials").replace(/^~\//,e.who.home+"/"),y=n?"url":null;if(!n&&k)for(let f of re(e.vfs.tryGet(v)?.data??"")){let w=/^https?:\/\/([^:@]+):([^@]+)@([^/]+)/.exec(f);if(w&&w[3]===i&&(!r||r===w[1])){r=decodeURIComponent(w[1]),n=decodeURIComponent(w[2]),y="store";break}}if(!n&&R&&e.sh.credCache&&([r,n]=e.sh.credCache,y="cache"),!n){if(!e.c.term?.ask)throw p(`fatal: could not read Username for '${u}': No such device or address
`);r||(r=(await e.c.term.ask(`Username for '${u}': `)).trim()),n=(await e.c.term.ask(`Password for '${u.replace("//",`//${r}@`)}': `,{secret:!0})).trim(),y="ask"}let E=t.token(r,n);if(e.sh.note("git-auth",E?.error??(E?"token":"wrong")),!E||E.error)throw e.sh.credCache=null,y==="store"&&e.vfs.write(v,re(e.vfs.tryGet(v).data).filter(f=>!f.includes(n)).map(f=>f+`
`).join(""),e.who),p((E?.error==="password"?`remote: Support for password authentication was removed. Please use a personal access token instead.
remote: Open Settings, Developer settings, Personal access tokens on Boatyard to make one.
`:E?.error==="expired"?`remote: This token has expired.
`:`remote: Invalid username or token.
`)+`fatal: Authentication failed for '${h}/'
`);if(y==="ask"){if(k){let f=e.vfs.tryGet(v)?.data??"";e.vfs.write(v,f+`https://${r}:${n}@${i}
`,e.who,{mode:384}),e.sh.note("git-cred-stored",v)}R&&(e.sh.credCache=[r,n])}if(!l||!t.may(E,l,"read"))throw m();if(s==="write"&&!t.may(E,l,"write"))throw p(`remote: Permission to ${l.full}.git denied to ${E.login}.
fatal: unable to access '${h}/': The requested URL returned error: 403
`);return{R:l.git,url:a,hub:t,who:E,repo:l,via:"https"}}async function Ne(e,t,o,r){let n=e.who.home,i=n+"/.ssh/known_hosts",c=e.vfs,a=re(c.tryGet(i)?.data??"").find(g=>g.split(" ")[0].split(",").includes(U)),s=pe(le);if(a&&!a.includes(le))throw M(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
The fingerprint for the ED25519 key sent by the remote host is
${s}.
Host key for ${U} has changed and you have requested strict checking.
Host key verification failed.
${r?"":F}`,255);if(!a){e.err(`The authenticity of host '${U} (203.0.113.80)' can't be established.
ED25519 key fingerprint is ${s}.
This key is not known by any other names.
`);let g=(await e.c.term?.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ")??"no").trim();if(!/^y(es)?$/.test(g)&&g!==s)throw M(`Host key verification failed.
${r?"":F}`,r?255:128);c.tryGet(n+"/.ssh")||c.mkdir(n+"/.ssh",e.who,{mode:448}),c.write(i,`${U} ssh-ed25519 ${le}
`,e.who,{append:!0,mode:384}),e.err(`Warning: Permanently added '${U}' (ED25519) to the list of known hosts.
`)}let l=(g="")=>M(`${g}${o}@${U}: Permission denied (publickey).
${r?"":F}`,r?255:128);if(o!=="git")throw l();let u=[...(e.sh.agent??[]).map(g=>({k:g,agent:!0}))],h=/IdentityFile\s+(\S+)/i.exec(c.tryGet(n+"/.ssh/config")?.data??"")?.[1],p=/-i\s+(\S+)/.exec((e.repo??e.find())?.conf("core.sshcommand")??e.env.GIT_SSH_COMMAND??"")?.[1]??e.identity,m="";for(let g of[...new Set([p,h,"~/.ssh/id_ed25519","~/.ssh/id_rsa","~/.ssh/id_ecdsa"].filter(Boolean).map(k=>ee(k.replace(/^~\//,n+"/"),e.cwd)))]){let k=c.tryGet(g),R=k&&Re(k.data);if(!(!R||u.some(v=>v.k.blob===R.blob))){if(k.mode&63){m+=`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions 0${(k.mode&511).toString(8)} for '${g}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${g}": bad permissions
`;continue}u.push({k:R,f:g})}}for(let{k:g,f:k,agent:R}of u){let v=t.key(g.blob);if(v){if(g.lock&&!R){let y=!1;for(let E=0;E<3&&!y;E++)y=btoa("salt"+(await e.c.term?.ask(`Enter passphrase for key '${k}': `,{secret:!0})??""))===g.lock;if(!y)continue}return e.sh.note("git-auth","key"),v}}throw e.sh.note("git-auth","no key"),l(m)}var Ke=Te.ssh,lt=async e=>{let t=e.args.findIndex(c=>c.includes(U));if(t<0||!e.sh.hub)return Ke(e);let o=new $e(e),r=e.args.indexOf("-i");r>=0&&(o.identity=e.args[r+1]);let[n,i]=e.args[t].includes("@")?e.args[t].split("@"):[e.who.name,e.args[t]];try{let c=await Ne(o,e.sh.hub,n,!0);return o.sh.note("hub-ssh",c.login??c.deploy),e.err(`Hi ${c.login??c.repo+" (deploy key)"}! You've successfully authenticated, but Boatyard does not provide shell access.
`),1}catch(c){if(!(c instanceof me))throw c;return e.err(c.raw??c.message+`
`),c.code}};function Le(e,t,o,r){let n=[],i=new Set,c=[],a=o.map(s=>[s,1]);for(;a.length;){let[s,l]=a.shift();if(i.has(s)||(i.add(s),t.has(s)&&!r))continue;let u=e.get(s);if(u)if(t.has(s)||n.push([s,u]),u.type==="commit"){let h=e.commit(s);if(a.push([h.tree,0]),r&&l>=r&&h.parents.length)c.push(s);else for(let p of h.parents)a.push([p,l+1])}else if(u.type==="tree")for(let h of e.tree(s))a.push([h.id,0]);else u.type==="tag"&&a.push([e.tag(s).object,l])}return{out:n,cut:c}}function z(e,t,o,r){let{out:n,cut:i}=Le(e,t,o,r);for(let[,c]of n)t.put(c.type,c.data);return i.length&&t.write("shallow",i.map(c=>c+`
`).join("")),{n:n.length,size:n.reduce((c,[,a])=>c+a.data.length,0)}}var Pe=(e,t,o,r)=>{if(o||!e.tty||!t.n||r)return;let n=Math.max(1,Math.round(t.n*.7)),i=Math.floor(t.n/6);e.err(`remote: Enumerating objects: ${t.n}, done.
remote: Counting objects: 100% (${t.n}/${t.n}), done.
remote: Compressing objects: 100% (${n}/${n}), done.
remote: Total ${t.n} (delta ${i}), reused ${t.n} (delta ${i}), pack-reused 0
`)},Ee=e=>{let t=e.headRef();return t&&e.ref(t)?t:null};Z.clone="clone [<options>] [--] <repo> [<dir>]";Q.clone=async e=>{let[t,o]=I(e,"b branch=; o origin=; bare; mirror; depth=; single-branch; n no-checkout; q quiet; v verbose; progress; recurse-submodules=?; recursive; j jobs=; tags; l local; no-hardlinks; s shared; filter=; c config=*; shallow-submodules; template=; u upload-pack=");if(!o.length)throw new V(`fatal: You must specify a repository to clone.

`+ie("clone"));if(o.length>2)throw new V(`fatal: Too many arguments.

`+ie("clone"));e.repo=null,e.R0=e.cwd;let r=t.bare||t.mirror,n=o[0],i=!/^\w+:\/\//.test(n)&&(/^[./~]/.test(n)||!/:/.test(n)),c=o[1]??xe(n.replace(/\/+$/,"").replace(/\/\.git$/,"")).replace(/^.*:/,"").replace(/\.git$/,"")+(r?".git":""),a=ee(c,e.cwd),s=e.vfs.tryGet(a);s&&(s.t!=="d"||s.c.size)&&C(`destination path '${c}' already exists and is not an empty directory.`);let l=i?ee(n.replace(/^~\//,e.who.home+"/"),e.cwd):n;i&&!["","/.git",".git"].some(T=>e.vfs.tryGet(l+T)?.t==="d")&&C(`repository '${n}' does not exist`),t.quiet||e.err(`Cloning into ${r?"bare repository ":""}'${c}'...
`);let u=await X(e,i?n:l),h=u.R,p=fe({vfs:e.vfs,who:e.who},a,{bare:r,branch:"main"}),m=new B({...e.opts(),gd:r?a:a+"/.git",wt:r?null:a});m.host=e.sh.host,e.repo=m,e.R0=null;let g=t.origin??"origin",k=h.refs("refs/heads/"),R=h.refs("refs/tags/"),v=t.branch?k.has(N(t.branch))?N(t.branch):R.has("refs/tags/"+t.branch)?"refs/tags/"+t.branch:null:Ee(h);if(t.branch&&!v)throw e.vfs.remove(a,e.who,{recursive:!0}),M(`fatal: Remote branch ${t.branch} not found in upstream ${g}
`,128);let y=t["single-branch"]??!!t.depth,E=t.depth&&!u.local?+t.depth:0;t.depth&&u.local&&e.err(`warning: --depth is ignored in local clones; use file:// instead.
`);let f=[...k].filter(([T])=>!y||T===v),w=t.tags===!1||y&&E?[]:[...R].filter(([,T])=>!y||h.isAnc(h.peel(T),h.ref(v))),d=z(h,m,[...f,...w].map(([,T])=>T).concat(v&&!k.has(v)?[h.ref(v)]:[]),E),b=u.local?l:n;m.setConf(`remote.${g}.url`,b),r||m.setConf(`remote.${g}.fetch`,y&&v?`+${v}:refs/remotes/${g}/${v.slice(11)}`:`+refs/heads/*:refs/remotes/${g}/*`),t.mirror&&(m.setConf(`remote.${g}.fetch`,"+refs/*:refs/*"),m.setConf(`remote.${g}.mirror`,"true"));let $=new Map;for(let[T,j]of[...f,...w,...t.mirror?[...h.refs()].filter(([P])=>!/^refs\/(heads|tags|remotes|stash)/.test(P)):[]]){let P=r||T.startsWith("refs/tags/")?T:`refs/remotes/${g}/${T.slice(11)}`,D=h.get(j)?.type==="tag"?{peel:h.peel(j)}:{};$.set(P,{id:j,...D})}if($.size&&m.writePacked($),!t.quiet){if(u.local)e.err(`done.
`);else if(Pe(e,d,t.quiet),e.tty&&d.n){let T=Math.floor(d.n/6);e.err(`Receiving objects: 100% (${d.n}/${d.n}), ${ne(d.size)} | ${ne(Math.max(d.size,1024)*3)}/s, done.
${T?`Resolving deltas: 100% (${T}/${T}), done.
`:""}`)}}d.n||e.err(`warning: You appear to have cloned an empty repository.
`),e.sh.note("git-clone",a),u.repo&&(u.hub.log(u.who?.login??"anonymous","git.clone",u.repo.full),u.hub.happen("clone",u.repo));let H=h.headRef();if(!v)return H&&m.write("HEAD",`ref: ${H}
`),!r&&H&&(m.setConf(`branch.${H.slice(11)}.remote`,g),m.setConf(`branch.${H.slice(11)}.merge`,H)),0;if(r)return m.write("HEAD",`ref: ${v}
`),0;if(k.has(v)){let T=v.slice(11);m.write(`refs/remotes/${g}/HEAD`,`ref: refs/remotes/${g}/${(H&&$.has(`refs/remotes/${g}/${H.slice(11)}`)?H:v).slice(11)}
`);let j=h.ref(v);m.write("HEAD",`ref: ${v}
`),m.setRef(v,j,`clone: from ${b}`),m.write("logs/HEAD",m.read("logs/"+v)),m.write(`logs/refs/remotes/${g}/HEAD`,m.read("logs/"+v)),ye(e,T,`refs/remotes/${g}/${T}`)}else m.setHead(h.peel(h.ref(v)),`clone: from ${b}`,Y);return!t["no-checkout"]&&t.checkout!==!1&&ce(m,new Map,S(m,m.head()),{force:!0}),await e.hook("post-checkout",[Y,m.head(),"1"]),0};var he=e=>e.conf(`branch.${e.branch()}.remote`)??(()=>{let t=W(e);return t.length===1?t[0]:"origin"})(),W=e=>[...new Set(e.confAll("local").filter(t=>/^remote\..+\.(url|fetch|pushurl)$/.test(t.k)).map(t=>t.k.slice(7,t.k.lastIndexOf("."))))].sort(ge),L=(e,t,o)=>{let r=o&&e.conf(`remote.${t}.pushurl`)||e.conf(`remote.${t}.url`);if(!r)return null;for(let n of e.confAll()){let i=/^url\.(.+)\.(insteadof|pushinsteadof)$/.exec(n.k);if(i&&r.startsWith(n.v)&&(i[2]==="insteadof"||o))return i[1]+r.slice(n.v.length)}return r},_e=(e,t)=>e.confAll().filter(o=>o.k===`remote.${t.toLowerCase()===t,t}.fetch`).map(o=>o.v),ke=e=>e.replace(/\/+$/,"").replace(/\.git$/,"");async function ae(e,t,o,r={}){let n=e.R,i=W(n).includes(t),c=i?L(n,t):t;if(!i&&!/[/:]|^\./.test(t))throw M(`fatal: '${t}' does not appear to be a git repository
${F}`,128);let a=await X(e,c),s=a.R,l=new Map([...s.refs("refs/heads/"),...s.refs("refs/tags/")]),u=[],h=[],p=i?_e(n,t):[],m=n.conf(`branch.${n.branch()}.merge`),g=n.conf(`branch.${n.branch()}.remote`)===t;if(o.length)for(let d of o){let b=d.replace(/^\+/,""),$=d[0]==="+",[H,T]=b.split(":");if(H.includes("*")){for(let[D,_]of l){let se=K(b,D);se&&h.push([D,_,se,$])}continue}let j=["","refs/","refs/tags/","refs/heads/"].map(D=>D+H).find(D=>D==="HEAD"?s.head():l.has(D)||a.repo&&s.ref(D)&&D.startsWith("refs/"));if(!j)throw M(`fatal: couldn't find remote ref ${H}
`,128);let P=s.ref(j);if(u.push({id:P,ref:j,merge:!0}),T)h.push([j,P,T.startsWith("refs/")?T:(j.startsWith("refs/tags/")?"refs/tags/":"refs/heads/")+T,$]);else{for(let D of p){let _=K(D,j);_&&h.push([j,P,_,!0])}h.some(D=>D[0]===j)||h.push([j,P,null,!1])}}else{for(let[d,b]of l)for(let $ of p){let H=K($,d);H&&(h.push([d,b,H,$[0]==="+"]),u.push({id:b,ref:d,merge:g&&d===m}))}if(!i){let d=s.head();d&&(u.push({id:d,ref:"HEAD",merge:!0}),h.push(["HEAD",d,null]))}if(i&&u.length&&!u.some(d=>d.merge)&&!g){let d=Ee(s),b=u.find($=>$.ref===d)??u[0];b&&(b.merge=!m)}}let k=r.unshallow?0:+(r.depth??0);if((r.unshallow||n.exists("shallow")&&!k)&&r.unshallow){let d=re(n.read("shallow")??"");n.rm("shallow");let b=d.flatMap($=>s.commit($).parents);z(s,n,b)}let R=h.map(d=>d[1]),v=z(s,n,R,k);if(r.tags!==!1)for(let[d,b]of l)d.startsWith("refs/tags/")&&(r.tags||n.has(s.peel(b)))&&!h.some($=>$[2]===d)&&(z(s,n,[b]),h.push([d,b,d,!1]));Pe(e,v,r.quiet,a.local),e.tty&&v.n&&!r.quiet&&!a.local&&e.err(`Unpacking objects: 100% (${v.n}/${v.n}), ${ne(v.size)} | ${ne(Math.max(1024,v.size))}/s, done.
`);let y=[],E=0,f=[];if(r.prune??(n.yes("fetch.prune")||n.yes(`remote.${t}.prune`)))for(let d of p.length?p:[]){let[,b]=d.replace(/^\+/,"").split(":");if(!b?.includes("*"))continue;let $=b.split("*")[0];for(let H of n.refs($).keys())!n.sym(H)&&![...l.keys()].some(T=>K(d,T)===H)&&(y.push([" - [deleted]","(none)",n.shortRef(H),""]),f.push(H),r["dry-run"]||n.delRef(H))}let w=d=>d.startsWith("refs/heads/")?d.slice(11):d.startsWith("refs/tags/")?d.slice(10):d;if(!o.length){let d=u.find(b=>b.merge)?.ref;h.sort((b,$)=>($[0]===d?1:0)-(b[0]===d?1:0))}for(let[d,b,$,H]of h){if(!$){y.push([` * ${d==="HEAD"||d.startsWith("refs/heads/")?"branch":d.startsWith("refs/tags/")?"tag":d}`.padEnd(3),d==="HEAD"?"HEAD":w(d),"FETCH_HEAD",""]);continue}let T=n.ref($);if(T===b){r.verbose&&y.push([" = [up to date]",w(d),n.shortRef($),""]);continue}if($===n.headRef()&&!n.bare)throw M(`fatal: refusing to fetch into branch '${$}' checked out at '${n.wt}'
`,128);if(!T){y.push([` * [new ${d.startsWith("refs/tags/")?"tag":d.startsWith("refs/heads/")?"branch":"ref"}]`,w(d),n.shortRef($),""]),r["dry-run"]||n.setRef($,b,`fetch${e.args0??""}: storing head`);continue}if($.startsWith("refs/tags/")){if(!H&&!r.force){(r.tags===!0||o.length)&&(y.push([" ! [rejected]",w(d),n.shortRef($),"  (would clobber existing tag)"]),E=1);continue}y.push([" t [tag update]",w(d),n.shortRef($),""]),n.setRef($,b);continue}let j=n.isAnc(T,b);if(!j&&!H&&!r.force){y.push([" ! [rejected]",w(d),n.shortRef($),"  (non-fast-forward)"]),E=1;continue}y.push([j?`   ${n.ab(T)}..${n.ab(b)}`:` + ${n.ab(T)}...${n.ab(b)}`,w(d),n.shortRef($),j?"":"  (forced update)"]),r["dry-run"]||n.setRef($,b,`fetch${e.args0??""}: ${j?"fast-forward":"forced-update"}`)}if(y.length&&!r.quiet){let d=Math.max(10,...y.map(b=>b[1].length));e.err(`From ${ke((a.local&&!/^[./]/.test(c),c))}
`+y.map(b=>`${b[0].padEnd(20)} ${b[1].padEnd(d)} -> ${b[2]}${b[3]}
`).join(""))}if(!r["dry-run"]){let d=[...u].sort((b,$)=>($.merge?1:0)-(b.merge?1:0)).map(b=>`${b.id}	${b.merge?"":"not-for-merge"}	${b.ref==="HEAD"?"":`${b.ref.startsWith("refs/tags/")?"tag":b.ref.startsWith("refs/heads/")?"branch":""} '${w(b.ref)}' of `}${ke(c)}
`).join("");n.write("FETCH_HEAD",d)}return i&&n.sym(`refs/remotes/${t}/HEAD`),e.sh.note("git-fetch",t),E&&(e.code=1),Object.assign(u,{T:a,url:c})}Z.fetch=`fetch [<options>] [<repository> [<refspec>...]]
fetch [<options>] <group>
fetch --multiple [<options>] [(<repository> | <group>)...]
fetch --all [<options>]`;var Ue="all; p prune; P prune-tags; t tags; n no-tags; depth=; unshallow; f force; q quiet; v verbose; dry-run; progress; j jobs=; set-upstream; multiple; a append; recurse-submodules=?; atomic; 4 ipv4; 6 ipv6";Q.fetch=async e=>{let[t,o]=I(e,Ue),r=e.R;t["no-tags"]&&(t.tags=!1);let n=e.args.length?" "+e.args.join(" "):"";if(e.args0=n,t.all){for(let i of W(r))W(r).length>1&&e.out(`Fetching ${i}
`),await ae(e,i,[],t);return e.code??0}return!o.length&&!W(r).length?(r.conf(`branch.${r.branch()}.remote`)&&C(`No remote repository specified.  Please, specify either a URL or a
remote name from which new revisions should be fetched.`),0):(await ae(e,o[0]??he(r),o.slice(1),t),e.code??0)};Z.pull="pull [<options>] [<repository> [<refspec>...]]";Q.pull=async e=>{let t=[...e.args],[o,r]=I(e,`${Ue}; r rebase=?; ff; ff-only; commit; squash; no-commit; no-rebase; e edit; stat; autostash; X strategy-option=*; s strategy=; allow-unrelated-histories; S gpg-sign=?; verify; no-verify; signoff; log`),n=e.need();if(e.args0=null,n.index().U.size)throw M(`error: Pulling is not possible because you have unmerged files.
`+(e.advice("resolveConflict")?`hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
`:"")+`fatal: Exiting because of an unresolved conflict.
`,128);if(n.exists("MERGE_HEAD"))throw M(`error: You have not concluded your merge (MERGE_HEAD exists).
hint: Please, commit your changes before merging.
fatal: Exiting because of unfinished merge.
`,128);let i=n.branch(),c=r[0]??he(n);e.args0=null;let a=`pull${t.length?" "+t.join(" "):""}`,s=e.args;e.args=s;let l=o["no-rebase"]||o.rebase===!1?"merge":o.rebase?"rebase":n.conf(`branch.${i}.rebase`)??n.conf("pull.rebase"),u=l==="rebase"||/^(true|merges|m|interactive|i)$/.test(l??""),h=await ae(Object.assign(Object.create(e),{args0:null}),c,r.slice(1),{quiet:o.quiet,prune:o.prune,tags:o.tags}),p=h.filter(y=>y.merge);if(!p.length){let y=n.conf(`branch.${i}.merge`);if(i&&y&&!r.length)return e.err(`Your configuration specifies to merge with the ref '${y}'
from the remote, but no such ref was fetched.
`),1;let E=u?"rebase against":"merge with";return e.err(i?r.length&&!r[1]?`You asked to pull from the remote '${c}', but did not specify
a branch. Because this is not the default configured remote
for your current branch, you must specify a branch on the command line.
`:`There is no tracking information for the current branch.
Please specify which branch you want to ${E}.
See git-pull(1) for details.

    git pull <remote> <branch>

If you wish to set tracking information for this branch you can do so with:

    git branch --set-upstream-to=${W(n)[0]??"<remote>"}/<branch> ${i}

`:`You are not currently on a branch.
Please specify which branch you want to ${E}.
See git-pull(1) for details.

    git pull <remote> <branch>

`),1}let m=n.peel(p[0].id),g=n.head();e.sh.note("git-pull",u?"rebase":"merge");let k=ke(h.url),R=p[0].ref.replace(/^refs\/(heads|tags)\//,"");if(g&&!n.isAnc(m,g)&&!n.isAnc(g,m)&&l===void 0&&o.ff===void 0&&!o["ff-only"]&&n.conf("pull.ff")===void 0&&(e.err(`hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint: 
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint: 
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
`),e.sh.note("git-diverged"),C("Need to specify how to reconcile divergent branches.")),(o["ff-only"]||n.conf("pull.ff")==="only"&&!o.rebase&&o["no-rebase"]===void 0)&&g&&!n.isAnc(m,g)&&!n.isAnc(g,m)&&(e.hint("diverging",`Diverging branches can't be fast-forwarded, you need to either:

	git merge --no-ff

or:

	git rebase

Disable this message with "git config advice.diverging false"`),C("Not possible to fast-forward, aborting.")),u&&g){if(n.isAnc(m,g)){let y=J(n);if((y.staged.length||y.work.length)&&!o.autostash&&!n.yes("rebase.autostash"))return e.err("error: cannot pull with rebase: "+(y.work.length?`You have unstaged changes.
`:`Your index contains uncommitted changes.
`)+`error: Please commit or stash them.
`),128}else{let y=J(n);if((y.staged.length||y.work.length)&&!o.autostash&&!n.yes("rebase.autostash"))return e.err("error: cannot pull with rebase: "+(y.work.length?`You have unstaged changes.
${y.staged.length?`error: additionally, your index contains uncommitted changes.
`:""}`:`Your index contains uncommitted changes.
`)+`error: Please commit or stash them.
`),128}return n.isAnc(g,m)?we(e,[m],{"ff-only":!0,stat:!0},{names:[m],verb:a,title:""}):(e.name="rebase",e.args=[...o.autostash?["--autostash"]:[],m],Q.rebase(e))}let v=`${p[0].ref.startsWith("refs/tags/")?"tag":"branch"} '${R}' of ${k}`;return we(e,[m],{...o,tags:void 0},{names:[m],verb:a,title:v})};Z.push="push [<options>] [<repository> [<refspec>...]]";Q.push=async e=>{let[t,o]=I(e,"u set-upstream; f force; force-with-lease=?; force-if-includes; d delete; tags; all; branches; mirror; n dry-run; q quiet; v verbose; porcelain; follow-tags; no-verify; verify; prune; atomic; o push-option=*; progress; signed=?; thin; receive-pack=; recurse-submodules=; 4 ipv4; 6 ipv6"),r=e.R,n=r.branch(),i=o[0]??r.conf(`branch.${n}.pushremote`)??r.conf("remote.pushdefault")??he(r),c=W(r).includes(i)?L(r,i,!0):i;if(o[0]&&!W(r).includes(o[0])&&!/[/:]|^\./.test(o[0])&&!e.vfs.tryGet(ee(o[0],e.cwd)))throw M(`fatal: '${o[0]}' does not appear to be a git repository
${F}`,128);t.verbose&&e.err(`Pushing to ${c}
`),!o.length&&!W(r).length&&C(`No configured push destination.
Either specify the URL from the command-line or configure a remote repository using

    git remote add <name> <url>

and then push using the remote name

    git push <name>
`);let a=o.slice(1);if(t.delete&&!a.length&&C("--delete doesn't make sense without any refs"),!a.length&&!t.all&&!t.branches&&!t.tags&&!t.mirror){let f=r.conf("push.default")??"simple";n||C(`You are not currently on a branch.
To push the history leading to the current (detached HEAD)
state now, use

    git push `+i+` HEAD:<name-of-remote-branch>
`);let w=r.conf(`branch.${n}.merge`),d=r.conf(`branch.${n}.remote`);f==="current"||t["set-upstream"]&&!1?a=[n]:f==="matching"?a=[":"]:f==="nothing"?C(`You didn't specify any refspecs to push, and push.default is "nothing".`):!w||d!==i?d&&d!==i&&W(r).includes(i)?a=[n]:r.yes("push.autosetupremote")?(a=[n],t["set-upstream"]=!0):C(`The current branch ${n} has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream ${i} ${n}

To have this happen automatically for branches without a tracking
upstream, see 'push.autoSetupRemote' in 'git help config'.
`):w!==N(n)&&f==="simple"?C(`The upstream branch of your current branch does not match
the name of your current branch.  To push to the upstream branch
on the remote, use

    git push ${i} HEAD:${w.slice(11)}

To push to the branch of the same name on the remote, use

    git push ${i} HEAD

To choose either option permanently, see push.default in 'git help config'.
`):a=[`${n}:${w}`]}let s=await X(e,c,"write"),l=s.R,u=[],h=f=>M(`error: src refspec ${f} does not match any
error: failed to push some refs to '${c}'
`);a.includes("tag")&&(a=a.flatMap((f,w)=>f==="tag"?[]:a[w-1]==="tag"?["refs/tags/"+f]:[f]));for(let f of a){let w=f[0]==="+",d=w?f.slice(1):f;if(d===":"){for(let[D,_]of r.refs("refs/heads/"))l.ref(D)&&u.push({src:D,id:_,dst:D,force:w});continue}let[b,$]=d.includes(":")?[d.slice(0,d.indexOf(":")),d.slice(d.indexOf(":")+1)]:[d,void 0],H=(D,_)=>D.startsWith("refs/")?D:l.ref(N(D))?N(D):l.ref("refs/tags/"+D)?"refs/tags/"+D:(_?.startsWith("refs/tags/")?"refs/tags/":"refs/heads/")+D;if(t.delete&&(b="",$=d),b===""){u.push({src:"(delete)",id:Y,dst:H($),force:w,del:!0});continue}if(b.includes("*")){for(let[D,_]of r.refs()){let se=K(`${b}:${$??b}`,D);se&&u.push({src:D,id:_,dst:se,force:w})}continue}b==="HEAD"&&$===void 0&&(n||C("unable to push HEAD: You are not on a branch"),b=n);let T=r.dwim(b)[0],j=T?r.ref(T):r.rev(b);if(!j)throw h(b);let P=$!==void 0?H($,T):T;$!==void 0&&!$.startsWith("refs/")&&!l.ref(P)&&!T&&C(`error: The destination you provided is not a full refname (i.e.,
starting with "refs/"). We tried to guess what you meant by:

- Looking for a ref that matches '${$}' on the remote side.
- Checking if the <src> being pushed ('${b}')
  is a ref in "refs/{heads,tags}/". If so we add a corresponding
  refs/{heads,tags}/ prefix on the remote side.

Neither worked, so we gave up. You must fully qualify the ref.
error: failed to push some refs to '${c}'`.replace(/^error: /,""),1,"error"),u.push({src:T??b,id:j,dst:P,force:w})}if(t.all||t.branches)for(let[f,w]of r.refs("refs/heads/"))u.push({src:f,id:w,dst:f});if(t.tags)for(let[f,w]of r.refs("refs/tags/"))u.push({src:f,id:w,dst:f});if(t.mirror){for(let[f,w]of r.refs())(!f.startsWith("refs/remotes/")||r.bare)&&u.push({src:f,id:w,dst:f,force:!0});for(let f of l.refs().keys())!r.ref(f)&&(!s.repo||!f.startsWith("refs/pull/"))&&u.push({src:"(delete)",id:Y,dst:f,del:!0})}if(t["follow-tags"]||r.yes("push.followtags"))for(let[f,w]of r.refs("refs/tags/"))r.get(w).type==="tag"&&!l.ref(f)&&u.some(d=>r.has(d.id)&&r.isAnc(r.peel(w),r.peel(d.id)))&&u.push({src:f,id:w,dst:f});let p=t["force-with-lease"],m=0;for(let f of u){if(f.old=l.ref(f.dst)??null,(t.mirror||t.force)&&(f.force=!0),f.del){f.old||(e.err(`error: unable to delete '${f.dst.replace(/^refs\/(heads|tags)\//,"")}': remote ref does not exist
`),f.skip=!0,m=1);continue}if(f.old===f.id){f.same=!0;continue}if(!f.old)continue;if(f.dst.startsWith("refs/tags/")){f.force||(f.bad="already exists");continue}let w=r.has(f.old);if(f.ff=w&&r.isAnc(f.old,r.peel(f.id)),p!==void 0){let d=typeof p=="string"?p.split(":"):[],b=K(`refs/heads/*:refs/remotes/${i}/*`,f.dst),$=d[1]!==void 0?r.rev(d[1]):b&&r.ref(b);!f.ff&&$!==f.old?f.bad="stale info":f.force=!0}!f.ff&&!f.force&&!f.bad&&(f.bad=w?"non-fast-forward":"fetch first")}let g=u.filter(f=>!f.skip&&!f.same&&!f.bad);if(g.length&&t.verify!==!1&&!t["no-verify"]&&await e.hook("pre-push",[i,c],g.map(w=>`${w.src} ${w.id} ${w.dst} ${w.old??Y}
`).join("")))throw e.sh.note("git-hook-stop","pre-push"),M(`error: failed to push some refs to '${c}'
`);(t["no-verify"]||t.verify===!1)&&e.sh.note("git-no-verify");let k=[],R=g.filter(f=>!f.del);if(g.length&&!t["dry-run"]){let f=Le(r,l,R.map(d=>d.id)),w=f.out.length;if(e.tty&&!t.quiet&&R.length){if(w){let d=Math.max(1,Math.round(w*.6)),b=w+2;e.err(`Enumerating objects: ${b}, done.
Counting objects: 100% (${b}/${b}), done.
Delta compression using up to 2 threads
Compressing objects: 100% (${d}/${d}), done.
Writing objects: 100% (${w}/${w}), ${ne(f.out.reduce(($,[,H])=>$+H.data.length,0))} | ${ne(Math.max(1024,f.out.reduce(($,[,H])=>$+H.data.length,0)))}/s, done.
`)}e.err(`Total ${w} (delta ${Math.floor(w/8)}), reused 0 (delta 0), pack-reused 0
`)}if(s.repo){z(r,l,R.map(b=>b.id));let d=s.hub.check(s.repo,s.who,g,{force:t.force});for(let b of g)d.bad?.has(b.dst)&&(b.no=d.bad.get(b.dst));k.push(...d.say??[])}else{for(let d of g)!l.bare&&d.dst===l.headRef()&&!/^(ignore|warn|updateinstead)$/i.test(l.conf("receive.denycurrentbranch")??"")&&(d.no="branch is currently checked out",k.push(...`error: refusing to update checked out branch: ${d.dst}
error: By default, updating the current branch in a non-bare repository
is denied, because it will make the index and work tree inconsistent
with what you pushed, and will require 'git reset --hard' to match
the work tree to HEAD.

You can set the 'receive.denyCurrentBranch' configuration variable
to 'ignore' or 'warn' in the remote repository to allow pushing into
its current branch; however, this is not recommended unless you
arranged to update its work tree to match what you pushed in some
other way.

To squelch this message and still keep the default behaviour, set
'receive.denyCurrentBranch' configuration variable to 'refuse'.`.split(`
`)));if(g.some(d=>!d.no)){if(z(r,l,R.map($=>$.id)),l.yes("receive.denynonfastforwards"))for(let $ of g)$.old&&!$.del&&!$.ff&&($.no="non-fast-forward",k.push(`error: denying non-fast-forward ${$.dst} (you should pull first)`));if(l.yes("receive.denydeletes"))for(let $ of g)$.del&&($.no="deletion prohibited",k.push(`error: denying ref deletion for ${$.dst}`));let d=g.filter($=>!$.no),b=d.map($=>`${$.old??Y} ${$.id} ${$.dst}
`).join("");if(d.length&&await ve(e,l,"pre-receive",[],b,k))for(let $ of d)$.no="pre-receive hook declined";for(let $ of d)!$.no&&await ve(e,l,"update",[$.dst,$.old??Y,$.id],"",k)&&($.no="hook declined",k.push(`error: hook declined to update ${$.dst}`))}}for(let d of g)d.no||(d.del?l.delRef(d.dst):l.setRef(d.dst,d.id,"push"));if(s.repo){let d=s.hub.pushed(s.repo,s.who,g.filter(b=>!b.no),{opts:t["push-option"]});k.push(...d??[])}else{let d=g.filter(b=>!b.no);d.length&&await ve(e,l,"post-receive",[],d.map(b=>`${b.old??Y} ${b.id} ${b.dst}
`).join(""),k)}}for(let f of k)e.err(`remote: ${f}
`);let v=f=>f.replace(/^refs\/(heads|tags|remotes)\//,""),y=[],E=[];for(let f of u){if(f.skip)continue;let w=f.del?"":v(f.src),d=v(f.dst);if(f.same){t.verbose&&y.push(` = [up to date]      ${w} -> ${d}`);continue}if(f.bad||f.no){E.push(f),y.push(f.del?` ! ${"[remote rejected]".padEnd(17)} ${d} (${f.no})`:` ! ${(f.no?"[remote rejected]":"[rejected]").padEnd(17)} ${w} -> ${d} (${f.no??f.bad})`);continue}if(f.del?y.push(` - [deleted]         ${d}`):f.old?y.push(`${f.ff?"   ":" + "}${`${r.ab(f.old)}${f.ff?"..":"..."}${r.ab(f.id)}`.padEnd(17)} ${w} -> ${d}${f.ff?"":" (forced update)"}`):y.push(` * ${`[new ${f.dst.startsWith("refs/tags/")?"tag":f.dst.startsWith("refs/heads/")?"branch":"reference"}]`.padEnd(17)} ${w} -> ${d}`),!t["dry-run"]){let b=W(r).includes(i)&&_e(r,i).map($=>K($,f.dst)).find(Boolean);b&&f.dst.startsWith("refs/heads/")&&(f.del?r.delRef(b):(z(l,r,[f.id]),r.setRef(b,f.id,"update by push")))}!f.ff&&f.old&&!f.del&&e.sh.note("git-push-forced",v(f.dst))}y.length&&(!t.quiet||E.length)&&e.err(`To ${c.replace(/\/\/[^@/]+@/,"//")}
${y.join(`
`)}
`);for(let f of g)!f.no&&!t["dry-run"]&&e.sh.note("git-push",v(f.dst));if(!y.length&&!m&&e.err(`Everything up-to-date
`),t["set-upstream"]&&!t["dry-run"])for(let f of u)!f.bad&&!f.no&&!f.del&&f.src.startsWith("refs/heads/")&&W(r).includes(i)&&e.out(ye(e,v(f.src),`refs/remotes/${i}/${v(f.dst)}`));if(E.length||m){e.err(`error: failed to push some refs to '${c}'
`);let f=E.map(w=>w.bad);return e.sh.note("git-push-rejected",E[0]?.no??E[0]?.bad??"missing"),f.includes("fetch first")?e.hint("pushFetchFirst",`Updates were rejected because the remote contains work that you do not
have locally. This is usually caused by another repository pushing to
the same ref. If you want to integrate the remote changes, use
'git pull' before pushing again.
See the 'Note about fast-forwards' in 'git push --help' for details.`):f.includes("non-fast-forward")?e.hint("pushNonFFCurrent",E.some(w=>w.dst===N(n))?`Updates were rejected because the tip of your current branch is behind
its remote counterpart. If you want to integrate the remote changes,
use 'git pull' before pushing again.
See the 'Note about fast-forwards' in 'git push --help' for details.`:`Updates were rejected because a pushed branch tip is behind its remote
counterpart. If you want to integrate the remote changes, use 'git pull'
before pushing again.
See the 'Note about fast-forwards' in 'git push --help' for details.`):f.includes("already exists")&&e.hint("pushAlreadyExists","Updates were rejected because the tag already exists in the remote."),1}return 0};async function ve(e,t,o,r,n,i){let c=`${t.cd}/hooks/${o}`,a=e.vfs.tryGet(c);if(!a||a.t!=="f"||!(a.mode&73))return 0;let s="",l=e.sh.cwd;e.sh.cwd=t.gd;try{let u=h=>{s+=h};return await e.sh.script(a.data,`hooks/${o}`,r,{...e.c.io,out:u,err:u,tty:!1,sub:!0,in:n},c)}finally{e.sh.cwd=l,i.push(...re(s))}}Z.remote=`remote [-v | --verbose]
remote add [-t <branch>] [-m <master>] [-f] [--tags | --no-tags] [--mirror=<fetch|push>] <name> <url>
remote rename [--[no-]progress] <old> <new>
remote remove <name>
remote set-head <name> (-a | --auto | -d | --delete | <branch>)
remote [-v | --verbose] show [-n] <name>
remote prune [-n | --dry-run] <name>
remote [-v | --verbose] update [-p | --prune] [(<group> | <remote>)...]
remote set-branches [--add] <name> <branch>...
remote get-url [--push] [--all] <name>
remote set-url [--push] <name> <newurl> [<oldurl>]
remote set-url --add <name> <newurl>
remote set-url --delete <name> <url>`;Q.remote=async e=>{let t=e.R,o=/^(-v|--verbose)$/.test(e.args[0]??"");o&&e.args.shift();let r=e.args.shift(),n=a=>C(`No such remote '${a}'`,2,"error"),i=a=>W(t).includes(a);if(!r){for(let a of W(t))o?e.out(`${a}	${L(t,a)} (fetch)
${a}	${L(t,a,!0)} (push)
`):e.out(a+`
`);return e.sh.note("git-remote","list"),0}if(r==="add"){let[a,s]=I(e,"f fetch; t track=*; m master=; tags; mirror=?");if(s.length!==2)throw new V(ie("remote").split(`
`).filter(l=>/add/.test(l)).join(`
`).replace(/^ *or:/,"usage:")+`
`);return(!/^[\w][\w./-]*$/.test(s[0])||s[0].endsWith(".lock"))&&C(`'${s[0]}' is not a valid remote name`),i(s[0])&&C(`remote ${s[0]} already exists.`,3,"error"),t.setConf(`remote.${s[0]}.url`,s[1]),a.track?a.track.forEach(l=>t.setConf(`remote.${s[0]}.fetch`,`+refs/heads/${l}:refs/remotes/${s[0]}/${l}`,{add:!0})):t.setConf(`remote.${s[0]}.fetch`,`+refs/heads/*:refs/remotes/${s[0]}/*`),e.sh.note("git-remote","add"),a.fetch&&(e.out(`Updating ${s[0]}
`),await ae(e,s[0],[],{})),0}let c=a=>{let l=e.vfs.tryGet(t.cd+"/config").data.split(`
`),u=[],h=!1;for(let p of l)/^\s*\[/.test(p)&&(h=p.trim()===`[remote "${a}"]`),h||u.push(p);e.vfs.write(t.cd+"/config",u.join(`
`),e.who)};if(r==="remove"||r==="rm"){let a=e.args[0];if(!a)throw new V(`usage: git remote remove <name>
`);i(a)||C(`No such remote: '${a}'`,2,"error"),c(a);for(let s of t.confAll("local")){let l=/^branch\.(.+)\.remote$/.exec(s.k);l&&s.v===a&&(t.setConf(`branch.${l[1]}.remote`,null),t.setConf(`branch.${l[1]}.merge`,null))}for(let s of[...t.refs(`refs/remotes/${a}/`).keys()])t.delRef(s);return t.rm(`refs/remotes/${a}`),e.sh.note("git-remote","remove"),0}if(r==="rename"){let[a,s]=e.args.filter(h=>h[0]!=="-");if(!s)throw new V(`usage: git remote rename [--[no-]progress] <old> <new>
`);i(a)||n(a),i(s)&&C(`remote ${s} already exists.`,3,"error");let l=e.vfs.tryGet(t.cd+"/config");e.vfs.write(t.cd+"/config",l.data.replace(`[remote "${a}"]`,`[remote "${s}"]`).split(`refs/remotes/${a}/`).join(`refs/remotes/${s}/`).replace(new RegExp(`^(\\s*remote\\s*=\\s*)${a}$`,"gm"),`$1${s}`),e.who);let u=t.sym(`refs/remotes/${a}/HEAD`);u&&t.rm(`refs/remotes/${a}/HEAD`);for(let[h,p]of[...t.refs(`refs/remotes/${a}/`)])t.delRef(h),t.setRef(h.replace(`/${a}/`,`/${s}/`),p,`remote: renamed ${h} to ${h.replace(`/${a}/`,`/${s}/`)}`);return u&&t.write(`refs/remotes/${s}/HEAD`,`ref: ${u.replace(`/${a}/`,`/${s}/`)}
`),0}if(r==="get-url"){let[a,s]=I(e,"push; all");return i(s[0])||n(s[0]),e.out(L(t,s[0],a.push)+`
`),0}if(r==="set-url"){let[a,s]=I(e,"push; add; delete");if(s.length<2)throw new V(`usage: git remote set-url [--push] <name> <newurl> [<oldurl>]
   or: git remote set-url --add <name> <newurl>
   or: git remote set-url --delete <name> <url>
`);return i(s[0])||n(s[0]),t.setConf(`remote.${s[0]}.${a.push?"pushurl":"url"}`,s[1],{add:!!a.add}),e.sh.note("git-remote","set-url"),0}if(r==="prune"){let[a,s]=I(e,"n dry-run");for(let l of s){i(l)||n(l);let{R:u}=await X(e,L(t,l)),h=[...t.refs(`refs/remotes/${l}/`).keys()].filter(p=>!t.sym(p)&&!u.ref("refs/heads/"+p.slice(14+l.length)));if(h.length){e.out(`Pruning ${l}
URL: ${L(t,l)}
`);for(let p of h)a["dry-run"]||t.delRef(p),e.out(` * [${a["dry-run"]?"would prune":"pruned"}] ${t.shortRef(p)}
`)}}return e.sh.note("git-remote","prune"),0}if(r==="update"){let[a]=I(e,"p prune");for(let s of W(t))W(t).length>1&&e.out(`Fetching ${s}
`),await ae(e,s,[],a);return 0}if(r==="set-head"){let[a,s]=I(e,"a auto; d delete");if(a.delete)return t.rm(`refs/remotes/${s[0]}/HEAD`),0;let l=s[1];if(a.auto){let{R:u}=await X(e,L(t,s[0]));l=u.headRef().slice(11),e.out(`${s[0]}/HEAD set to ${l}
`)}return t.ref(`refs/remotes/${s[0]}/${l}`)||C(`Not a valid ref: refs/remotes/${s[0]}/${l}`,1,"error"),t.write(`refs/remotes/${s[0]}/HEAD`,`ref: refs/remotes/${s[0]}/${l}
`),0}if(r==="set-branches"){let[a,s]=I(e,"add");return i(s[0])||n(s[0]),a.add||t.setConf(`remote.${s[0]}.fetch`,null,{all:!0}),s.slice(1).forEach(l=>t.setConf(`remote.${s[0]}.fetch`,`+refs/heads/${l}:refs/remotes/${s[0]}/${l}`,{add:!0})),0}if(r==="show"){let[a,s]=I(e,"n");if(!s.length){for(let l of W(t))e.out(l+`
`);return 0}for(let l of s){let{R:u}=await X(e,i(l)?L(t,l):l),h=Ee(u)?.slice(11);e.out(`* remote ${l}
  Fetch URL: ${L(t,l)}
  Push  URL: ${L(t,l,!0)}
  HEAD branch: ${h??"(unknown)"}
`);let p=new Map;for(let y of u.refs("refs/heads/").keys())p.set(y.slice(11),t.ref(`refs/remotes/${l}/${y.slice(11)}`)?"tracked":`new (next fetch will store in remotes/${l})`);for(let y of t.refs(`refs/remotes/${l}/`).keys()){let E=y.slice(14+l.length);E!=="HEAD"&&!p.has(E)&&p.set(`refs/remotes/${l}/${E}`,"stale (use 'git remote prune' to remove)")}let m=Math.max(0,...[...p.keys()].map(y=>y.length));p.size&&e.out(`  Remote branch${p.size>1?"es":""}:
${[...p].sort((y,E)=>ge(y[0],E[0])).map(([y,E])=>`    ${y.padEnd(m)} ${E}
`).join("")}`);let g=t.confAll("local").map(y=>/^branch\.(.+)\.remote$/.exec(y.k)).filter(Boolean).map(y=>y[1]).filter(y=>t.conf(`branch.${y}.remote`)===l&&t.conf(`branch.${y}.merge`)),k=Math.max(0,...g.map(y=>y.length));g.length&&e.out(`  Local branch${g.length>1?"es":""} configured for 'git pull':
${g.map(y=>`    ${y.padEnd(k)} ${t.conf(`branch.${y}.rebase`)==="true"?"rebases onto":"merges with"} remote ${t.conf(`branch.${y}.merge`).slice(11)}
`).join("")}`);let R=[...t.refs("refs/heads/")].filter(([y])=>u.ref(y)),v=Math.max(0,...R.map(([y])=>y.length-11));R.length&&e.out(`  Local ref${R.length>1?"s":""} configured for 'git push':
${R.map(([y,E])=>{let f=u.ref(y),w=f===E?"up to date":t.has(f)&&t.isAnc(f,E)?"fast-forwardable":"local out of date";return`    ${y.slice(11).padEnd(v)} pushes to ${y.slice(11).padEnd(v)} (${w})
`}).join("")}`)}return e.sh.note("git-remote","show"),0}return e.err(`error: unknown subcommand: \`${r}'
${ie("remote")}`),129};Z["ls-remote"]=`ls-remote [--branches] [--tags] [--refs] [--upload-pack=<exec>]
              [-q | --quiet] [--exit-code] [--get-url] [--sort=<key>]
              [--symref] [<repository> [<patterns>...]]`;Q["ls-remote"]=async e=>{let[t,o]=I(e,"h heads; b branches; t tags; refs; q quiet; exit-code; get-url; sort=; symref");e.repo??=e.find();let r=e.repo,n=o[0]??(r?he(r):C("No remote configured to list refs from.")),i=r&&W(r).includes(n)?L(r,n):n;if(t["get-url"])return e.out(i+`
`),0;let{R:c}=await X(e,i);!o[0]&&!t.quiet&&e.err(`From ${i}
`);let a=t.heads||t.branches||t.tags,s=0,l=o.slice(1),u=h=>!l.length||l.some(p=>je("*/"+p,!1).test("/"+h));!a&&!t.refs&&c.head()&&u("HEAD")&&(t.symref&&c.headRef()&&e.out(`ref: ${c.headRef()}	HEAD
`),e.out(`${c.head()}	HEAD
`),s++);for(let[h,p]of c.refs())a&&!((t.heads||t.branches)&&h.startsWith("refs/heads/"))&&!(t.tags&&h.startsWith("refs/tags/"))||u(h)&&(s++,e.out(`${p}	${h}
`),!t.refs&&c.get(p)?.type==="tag"&&e.out(`${c.peel(p)}	${h}^{}
`));return e.sh.note("git-ls-remote"),!s&&t["exit-code"]?2:0};var qe={learner:["Learner","learner@harbourline.lab"],mary:["Mary Oakley","mary@harbourline.lab"],paige:["Paige Riley","paige@harbourline.lab"],martin:["Martin Olson","martin@harbourline.lab"],lily:["Lily Bright","lily@harbourline.lab"],ops:["Harbourline Ops","ops@harbourline.lab"],dana:["Dana Whitlock","dana@whitlock.example"]},Ae=e=>{if(!e)return qe.mary;if(Array.isArray(e))return e;let t=/^(.*?)\s*<(.+)>$/.exec(e);return t?[t[1],t[2]]:qe[e]??[e,e+"@harbourline.lab"]},Je=e=>"AAAAC3NzaC1lZDI1NTE5AAAAI"+de(oe("key"+e)+oe("more"+e)).replace(/[+/=]/g,"x").slice(0,43),Ye=e=>t=>{let o=Je(e);return`-----BEGIN SSH SIGNATURE-----
${de("SSHSIG\0\0\0"+JSON.stringify({n:"git",h:"sha512",k:o,s:oe("sshsig"+o+oe(t))}).padEnd(260)).match(/.{1,70}/g).join(`
`)}
-----END SSH SIGNATURE-----`},ue=(e,t)=>{let o=e.users[t];return o?{...o,name:t,group:o.group??o.groups[0],groups:o.groups}:null};function Qe(e,t,o){let r=e.seedT??o-2592e6,n=s=>(r=typeof s.days=="number"?o-s.days*864e5:r+3*36e5,Math.floor(r/1e3)),i=(s,l,u)=>{let[h,p]=Ae(s),[m,g]=Ae(u??s);e.env={GIT_AUTHOR_NAME:h,GIT_AUTHOR_EMAIL:p,GIT_COMMITTER_NAME:m,GIT_COMMITTER_EMAIL:g,GIT_AUTHOR_DATE:`${l} +0000`,GIT_COMMITTER_DATE:`${l} +0000`}},c=(s,l)=>{let u=p=>s.has(p)?e.blob(s.get(p).id):"",h=(p,m,g)=>s.set(p,{mode:g??s.get(p)?.mode??"100644",id:e.put("blob",m)});for(let[p,m]of Object.entries(l.mv??{}))s.set(m,s.get(p)),s.delete(p);for(let[p,m]of Object.entries(l.f??{}))m===null?s.delete(p):typeof m=="object"?h(p,m.b64?atob(m.b64):q(m.data??""),m.mode):h(p,q(String(m)));for(let[p,m]of Object.entries(l.a??{}))h(p,u(p)+q(m));for(let[p,m]of Object.entries(l.r??{}))for(let[g,k]of Array.isArray(m[0])?m:[m]){let R=u(p);if(!R.includes(q(g)))throw new Error(`seed: "${g}" is not in ${p}`);h(p,R.split(q(g)).join(q(k)))}return s},a=(s,l,u,h,p)=>{i(u.by,h,u.co);let m=u.c.endsWith(`
`)?u.c:u.c+`
`,g=e.makeCommit({tree:e.putTree(s),parents:l,author:e.me("author"),committer:e.me("committer"),msg:m,sign:u.sign?Ye(typeof u.sign=="string"?u.sign:u.by):null});return e.setRef("HEAD",g,p??`commit${l.length?"":" (initial)"}: ${De(m)}`),g};for(let s of t??[]){let l=e.head();if(s.c!==void 0)a(c(new Map(S(e,l)),s),l?[l]:[],s,n(s));else if(s.b){i(s.by,Math.floor(r/1e3));let u=s.at?e.needCommit(s.at):l,h=e.branch();e.setRef(N(s.b),u,`branch: Created from ${s.at??"HEAD"}`),e.setHead(N(s.b),`checkout: moving from ${h} to ${s.b}`,l)}else if(s.sw){if(i(s.by,Math.floor(r/1e3)),!e.ref(N(s.sw)))throw new Error("seed: no branch "+s.sw);e.setHead(N(s.sw),`checkout: moving from ${e.branch()} to ${s.sw}`,l)}else if(s.m){let u=e.needCommit(s.m),h=Ie(e,Se(e,l,u).tree,e.commit(l).tree,e.commit(u).tree,{names:["HEAD",s.m]});if(!h.clean&&!s.f)throw new Error("seed: conflict in "+s.m);let p=e.shortRef(e.dwim(s.m)[0]??s.m);a(c(new Map(h.files),s),[l,u],{by:s.by,co:s.co,sign:s.sign,c:s.msg??`Merge branch '${p}'`},n(s),`merge ${p}: Merge made by the 'ort' strategy.`)}else if(s.ff)i(s.by,Math.floor(r/1e3)),e.setRef("HEAD",e.needCommit(s.ff),`merge ${s.ff}: Fast-forward`);else if(s.del)e.delRef(N(s.del));else if(s.reset)i(s.by,Math.floor(r/1e3)),e.setRef("HEAD",e.needCommit(s.reset),`reset: moving to ${s.reset}`);else if(s.t){let u=s.at?e.need(s.at):l;if(!s.msg){e.setRef("refs/tags/"+s.t,u);continue}i(s.by,n(s));let h=e.me("committer"),p=`object ${u}
type ${e.get(u).type}
tag ${s.t}
tagger ${q(`${h.name} <${h.email}> ${h.t} +0000`)}

${q(s.msg)}
`;s.sign&&(p+=Ye(typeof s.sign=="string"?s.sign:s.by)(p)+`
`),e.setRef("refs/tags/"+s.t,e.put("tag",p))}else if(s.gen){let[u,h]=s.days;for(let p=0;p<s.gen;p++){let m=new Map(S(e,e.head())),k={c:(s.msgs??["Update notes"])[p%(s.msgs?.length??1)].replace("#",p+1),by:(s.by?[].concat(s.by):["mary"])[p%(s.by?[].concat(s.by).length:1)],a:{[s.file]:(s.line??"Entry #").replace(/#/g,p+1)+`
`},days:u+(h-u)*p/Math.max(1,s.gen-1)};a(c(m,k),[e.head()].filter(Boolean),k,n(k))}}else throw new Error("seed: unknown step "+JSON.stringify(s))}return e.seedT=r,e}function yt(e,t,o){let r=ue(e,t.owner??e.user??"learner"),n=e.vfs,i=t.path,c=He;n.tryGet(i)||n.put(i,{type:"d",owner:r.name,group:r.group}),fe({vfs:n,who:r},i,{bare:t.bare,branch:t.branch??"main"});let a=new B({vfs:n,who:r,now:e.now,gd:t.bare?i:i+"/.git",wt:t.bare?null:i,env:{},home:r.home}),s=(h,p)=>a.setConf(h,p),l=null;if(t.clone){let h=t.clone.startsWith("/")?new B({vfs:n,who:r,now:e.now,gd:n.tryGet(t.clone+"/HEAD")?t.clone:t.clone+"/.git",env:{}}):o.find(t.clone.replace(/^hub:/,"")).git,p=t.url??(t.clone.startsWith("/")?t.clone:`https://boatyard.example/${t.clone.replace(/^hub:/,"")}.git`),m=t.origin??"origin";z(h,a,[...h.refs("refs/heads/").values(),...h.refs("refs/tags/").values()]),s(`remote.${m}.url`,p),s(`remote.${m}.fetch`,`+refs/heads/*:refs/remotes/${m}/*`);let g=new Map;for(let[R,v]of h.refs("refs/heads/"))g.set(R.replace("refs/heads/",`refs/remotes/${m}/`),{id:v});for(let[R,v]of h.refs("refs/tags/"))g.set(R,{id:v,...h.get(v).type==="tag"?{peel:h.peel(v)}:{}});g.size&&a.writePacked(g);let k=h.headRef();if(l=k,a.write("HEAD",`ref: ${k}
`),h.ref(k)){let R=Math.floor((c-(t.days??2)*864e5)/1e3),v=Ae(t.owner??"learner");a.env={GIT_COMMITTER_NAME:v[0],GIT_COMMITTER_EMAIL:v[1],GIT_COMMITTER_DATE:`${R} +0000`},a.write(`refs/remotes/${m}/HEAD`,`ref: refs/remotes/${m}/${k.slice(11)}
`),a.setRef(k,h.ref(k),`clone: from ${p}`),a.write("logs/HEAD",a.read("logs/"+k)),s(`branch.${k.slice(11)}.remote`,m),s(`branch.${k.slice(11)}.merge`,k)}}Qe(a,t.steps,c),a.env={},t.noreflog&&a.rm("logs");for(let[h,p]of Object.entries(t.config??{}))s(h,String(p));if(t.bare)return a;a.head()&&ce(a,new Map,S(a,a.head()),{force:!0});let u=(h,p)=>{let m=`${i}/${h}`;if(p===null){n.remove(m,r,{recursive:!0});return}n.mkdir(m.slice(0,m.lastIndexOf("/")),r,{parents:!0});let g=typeof p=="object"?p:{data:String(p)};n.write(m,g.b64?atob(g.b64):g.data,r,{bin:!!g.b64}),g.mode&&n.chmod(m,parseInt(g.mode,8),r)};if(t.stage){for(let[p,m]of Object.entries(t.stage))u(p,m);let h=a.index();for(let[p,m]of Object.entries(t.stage))m===null?h.E.delete(p):Oe(a,h,p,We(a,p));a.saveIndex(h)}for(let[h,p]of Object.entries(t.work??{}))u(h,p);for(let[h,p]of Object.entries(t.hooks??{}))n.write(`${a.cd}/hooks/${h}`,p,r),n.chmod(`${a.cd}/hooks/${h}`,493,r);return a}var x=e=>e.split(/,\s*/).map(t=>t.trim()),G=e=>{let t=e.search(/,\s*\//),o=e.slice(t+1).trim(),r=o.lastIndexOf("/");return[...x(e.slice(0,t)),new RegExp(o.slice(1,r),o.slice(r+1))]},Ve=(e,t)=>{let o=e.vfs,r=o.tryGet(t+"/.git/HEAD")?t+"/.git":o.tryGet(t+"/HEAD")?t:null;if(!r)return null;let n=ue(e,e.user);return new B({vfs:o,who:n,now:e.now,gd:r,wt:r===t?null:t,env:{},home:n?.home})},A=(e,t)=>t.startsWith("hub:")?e.hub?.find(t.slice(4))?.git??null:Ve(e,t),O=(e,t)=>{try{return e&&e.peel(e.rev(t)??"")}catch{return null}},Ze=e=>(t,o,r)=>{try{return!!e(t,o,r)}catch{return!1}},Be=e=>e.walk([...e.refs().values(),e.head()].filter(Boolean).map(t=>e.peel(t)).filter(Boolean)),Xe={repo:(e,t)=>A(e,t),commits:(e,t)=>{let[o,r,n="HEAD"]=x(t),i=A(e,o),c=O(i,n),a=c?i.walk([c]).length:0;return/^\d+$/.test(r)?a===+r:r.startsWith(">=")?a>=+r.slice(2):a<=+r.slice(2)},cleantree:(e,t)=>{let o=J(A(e,t));return!o.staged.length&&!o.work.length&&!o.unmerged.length},nothingnew:(e,t)=>{let o=J(A(e,t));return!o.staged.length&&!o.work.length&&!o.unmerged.length&&!o.untracked.length},onbranch:(e,t)=>{let[o,r]=x(t);return A(e,o).branch()===r},detached:(e,t)=>{let o=A(e,t);return o.head()&&!o.branch()},branch:(e,t)=>{let[o,r]=x(t);return A(e,o)?.ref("refs/heads/"+r)},nobranch:(e,t)=>{let[o,r]=x(t),n=A(e,o);return n&&!n.ref("refs/heads/"+r)},ref:(e,t)=>{let[o,r]=x(t);return A(e,o)?.ref(r)},noref:(e,t)=>{let[o,r]=x(t),n=A(e,o);return n&&!n.ref(r)},tag:(e,t)=>{let[o,r,n]=x(t),i=A(e,o),c=i?.ref("refs/tags/"+r);return c&&(!n||n==="annotated"==(i.get(c).type==="tag"))},same:(e,t)=>{let[o,r,n]=x(t),i=A(e,o),c=O(i,r);return c&&c===O(i,n)},contains:(e,t)=>{let[o,r,n]=x(t),i=A(e,o),c=O(i,r),a=O(i,n);return c&&a&&i.isAnc(a,c)},samefile:(e,t)=>{let[o,r,n,i]=x(t),c=A(e,o),a=S(c,O(c,r)).get(i),s=S(c,O(c,n)).get(i);return a&&s&&a.id===s.id},ahead:(e,t)=>{let[o,r,n,i]=x(t),c=A(e,o);return c.walk([O(c,n)],{not:[O(c,r)]}).length===+i},linear:(e,t)=>{let[o,r="HEAD"]=x(t),n=A(e,o);return n.walk([O(n,r)]).every(i=>i.parents.length<2)},msgLike:(e,t)=>{let[o,r,n]=G(t),i=A(e,o);return n.test(i.commit(O(i,r)).msg)},anymsgLike:(e,t)=>{let[o,r,n]=G(t),i=A(e,o);return i.walk([O(i,r)]).some(c=>n.test(c.msg))},authorLike:(e,t)=>{let[o,r,n]=G(t),i=A(e,o),c=i.commit(O(i,r)).author;return n.test(`${c.name} <${c.email}>`)},reflogLike:(e,t)=>{let[o,r]=G(t);return A(e,o).reflog("HEAD").some(n=>r.test(n.msg))},tracked:(e,t)=>{let[o,r]=x(t);return A(e,o).index().E.has(r)},untracked:(e,t)=>{let[o,r]=x(t),n=A(e,o);return n&&!n.index().E.has(r)},staged:(e,t)=>{let[o,r]=x(t);return J(A(e,o)).staged.some(n=>n.p===r||!r)},changed:(e,t)=>{let[o,r]=x(t);return J(A(e,o)).work.some(n=>n.p===r||!r)},ignored:(e,t)=>{let[o,r]=x(t);return new Ce(A(e,o)).has(r,!1)},stagedLike:(e,t)=>{let[o,r,n]=G(t),i=A(e,o),c=i.index().E.get(r);return c&&n.test(te(i.blob(c.id)))},intree:(e,t)=>{let[o,r,n]=x(t),i=A(e,o);return S(i,O(i,r)).has(n)},nointree:(e,t)=>{let[o,r,n]=x(t),i=A(e,o),c=O(i,r);return c&&!S(i,c).has(n)},fileLike:(e,t)=>{let[o,r,n,i]=G(t),c=A(e,o),a=S(c,O(c,r)).get(n);return a&&i.test(te(c.blob(a.id)))},onlyfiles:(e,t)=>{let[o,r,...n]=x(t),i=A(e,o),c=i.commit(O(i,r)),a=Me(S(i,c.parents[0]),S(i,c.id),{data:s=>i.blob(s.id),renames:!1}).map(s=>s.p);return a.length===n.length&&n.every(s=>a.includes(s))},histLike:(e,t)=>{let[o,r]=G(t),n=A(e,o);return Be(n).some(i=>[...n.files(i.tree).values()].some(c=>r.test(te(n.blob(c.id)))))},cleanhistLike:(e,t)=>{let[o,r]=G(t),n=A(e,o),i=Be(n);return i.length>0&&!i.some(c=>r.test(c.msg)||[...n.files(c.tree).values()].some(a=>r.test(te(n.blob(a.id)))))},objectsLike:(e,t)=>{let[o,r]=G(t),n=A(e,o);return[...n.ids()].some(i=>n.get(i).type==="blob"&&r.test(te(n.blob(i))))},gitconfLike:(e,t)=>{let[o,r,n]=G(t),i=ue(e,e.user),c=o==="global"?new B({vfs:e.vfs,who:i,gd:"/nonexistent",env:{},home:i.home}):A(e,o),a=o==="global"?c.confAll().filter(s=>s.lvl==="global"&&s.k===r.toLowerCase()).at(-1)?.v:c.conf(r);return a!==void 0&&n.test(a)},remoteLike:(e,t)=>{let[o,r,n]=G(t),i=A(e,o).conf(`remote.${r}.url`);return i&&n.test(i)},noremote:(e,t)=>{let[o,r]=x(t),n=A(e,o);return n&&!n.conf(`remote.${r}.url`)},tracks:(e,t)=>{let[o,r,n]=x(t);return A(e,o).upstream(r)==="refs/remotes/"+n},merging:(e,t)=>A(e,t)?.exists("MERGE_HEAD"),notbusy:(e,t)=>{let o=A(e,t);return o&&!["MERGE_HEAD","rebase-merge","CHERRY_PICK_HEAD","REVERT_HEAD","BISECT_START"].some(r=>o.exists(r))},stashes:(e,t)=>{let[o,r]=x(t);return A(e,o).reflog("refs/stash").length===+r},token:(e,t)=>{let[o,r]=x(t);return e.hub.me.tokens.some(n=>n.repos!=="all"&&n.repos.includes(o)&&n.repos.length===1&&n.contents===r&&n.expires)},pull:(e,t)=>{let[o,r,...n]=x(t),i=e.hub.find(o),c=i.pulls.filter(s=>r==="mine"?s.by===e.hub.me.login:/^\d+$/.test(r)?s.n===+r:s.head===r).at(-1);if(!c)return!1;let a=e.hub.me.login;return n.every(s=>{let[l,u]=s.split(":");switch(l){case"open":case"merged":case"closed":return c.state===l;case"approved":return e.hub.standing(c).ok.length>0;case"green":{let h=e.hub.ci.checks(i,c.sha);return h.length>0&&h.every(p=>p.state==="success")}case"red":return e.hub.ci.checks(i,c.sha).some(h=>h.state==="failure");case"squash":case"merge":case"rebase":return c.how===l;case"nobranch":return!c.headRepo.git.ref("refs/heads/"+c.head);case"fork":return c.headRepo!==i;case"review":return c.reviews.some(h=>h.by===a&&h.state===u);case"line":return c.threads.some(h=>h.by===a&&h.path===u);case"asked":return c.request.includes(u)||c.reviews.some(h=>h.by===u);case"settled":return c.threads.every(h=>h.done);default:return!1}})},pullLike:(e,t)=>{let[o,r,n,i]=G(t),c=e.hub.find(o).pulls.filter(a=>r==="mine"?a.by===e.hub.me.login:/^\d+$/.test(r)?a.n===+r:a.head===r).at(-1);return c&&i.test(String(c[n]??""))},issue:(e,t)=>{let[o,r,n]=x(t);return e.hub.find(o).issues.find(i=>i.n===+r)?.state===n},verifiedhead:(e,t)=>{let[o,r]=x(t),n=e.hub.find(o);return e.hub.verified(n,n.git.ref("refs/heads/"+r))?.ok},released:(e,t)=>{let[o,r,...n]=x(t),i=e.hub.find(o).releases.find(c=>c.tag===r);return i&&n.every(c=>c in i.files)},deploykeys:(e,t)=>{let[o,r]=x(t);return e.hub.find(o).deployKeys.length===+r},secretvalue:(e,t)=>{let[o,r,n]=x(t);return e.hub.find(o).secrets.find(i=>i.name===r)?.value===n},revoked:(e,t)=>e.gantry.keys.find(o=>o.id===t.trim())?.state==="revoked",alerts:(e,t)=>{let[o,r]=x(t);return e.hub.find(o).secretAlerts.filter(n=>n.state==="open").length===+r},runs:(e,t)=>{let[o,r]=x(t);return e.hub.find(o).runs.some(n=>n.branch===r)},canrun:(e,t)=>((e.vfs.tryGet(t.trim())?.mode??0)&64)!==0,runlogLike:(e,t)=>{let[o,r,n]=G(t);return e.hub.find(o).runs.some(i=>(r==="*"||i.name===r)&&i.jobs.some(c=>c.steps.some(a=>n.test(a.log))))},secret:(e,t)=>{let[o,r]=x(t);return e.hub.find(o).secrets.some(n=>n.name===r)},rule:(e,t)=>{let[o,r,...n]=x(t),i=e.hub.ruleFor(e.hub.find(o),r);return i&&n.every(c=>{let[a,s]=c.split(":"),l=a[0]==="!",u=l?a.slice(1):a;return u==="approvals"?i.approvals>=+s:u==="check"?i.checks.includes(s):!!i[u]!==l})},setting:(e,t)=>{let[o,r,n="true"]=x(t);return String(e.hub.find(o).settings[r])===n},role:(e,t)=>{let[o,r,n]=x(t);return(e.hub.role(r,e.hub.find(o))??"none")===n},run:(e,t)=>{let[o,r,n]=x(t);return e.hub.find(o).runs.some(i=>(r==="*"||i.name===r||i.branch===r)&&i.conclusion===n)},signed:(e,t)=>{let[o,r]=x(t),n=A(e,o),i=n.rev(r);return be(n,i)?.good},signedtag:(e,t)=>{let[o,r]=x(t),n=A(e,o);return be(n,n.ref("refs/tags/"+r))?.good},hubLike:(e,t)=>{let[o,r]=G(t);return r.test(String(Fe(e.hub,o)??""))},hub:(e,t)=>{let o=Fe(e.hub,t);return Array.isArray(o)?o.length:o}};function Fe(e,t){let[o,r]=t.includes(" ")?t.split(/\s+/):[null,t],n=o?e.find(o):e;for(let i of(r??"").split(".")){if(n==null)return;n=Array.isArray(n)&&!/^\d+$|^length$/.test(i)?n.find(c=>[c.name,c.login,c.pattern,c.title,String(c.id)].includes(i)):n instanceof Map?n.get(i):n[i]}return n}var Ht=Object.fromEntries(Object.entries(Xe).map(([e,t])=>[e,Ze(t)]));export{U as a,ft as b,lt as c,z as d,Ae as e,Je as f,Ye as g,ue as h,Qe as i,yt as j,Ve as k,Ht as l};
