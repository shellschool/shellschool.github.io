import{f as w,g as h,j as k,k as $,ka as N,ma as v,na as x,oa as S,pa as E}from"/tracks/web/assets/chunk.OBXBRTVT.8388f4.js";import{l as y}from"/tracks/web/assets/chunk.VPMWCP4U.8388f4.js";import{g}from"/tracks/web/assets/chunk.TJW6447U.8388f4.js";var A="-----BEGIN SSH SIGNATURE-----",R="-----END SSH SIGNATURE-----",I={ed25519:"ED25519",rsa:"RSA",ecdsa:"ECDSA"},l=e=>{let r=new $("",128);return r.raw=e,r},b=(e,r)=>h("sshsig"+e+h(r));async function H(e,r){let t=e.R,s=t.conf("gpg.format")??"openpgp",i=t.me("committer");if(s!=="ssh")throw l(`error: gpg failed to sign the data:
gpg: skipped "${r??t.conf("user.signingkey")??`${i.name} <${i.email}>`}": No secret key
[GNUPG:] INV_SGNR 9 ${r??i.email}
[GNUPG:] FAILURE sign 17
gpg: signing failed: No secret key

fatal: failed to write commit object
`);let o=r??t.conf("user.signingkey");if(!o)throw l(`error: either user.signingkey or gpg.ssh.defaultKeyCommand needs to be configured
fatal: failed to write commit object
`);let c=/^(?:key::)?ssh-\S+ (\S+)/.exec(o)?.[1],a=null;if(!c){a=g(o.replace(/^~\//,e.who.home+"/"),e.cwd);let n=e.vfs.tryGet(a);if(!n)throw l(`error: Load key "${o}": No such file or directory?

fatal: failed to write commit object
`);if(c=y(n.data)?.blob??/^ssh-\S+ (\S+)/m.exec(n.data)?.[1],!c)throw l(`error: Load key "${o}": invalid format?

fatal: failed to write commit object
`);a=a.replace(/\.pub$/,"")}if(!(e.sh.agent??[]).some(n=>n.blob===c)){let n=a&&e.vfs.tryGet(a),f=n&&y(n.data);if(!f)throw l(`error: Couldn't get agent socket?
error: No private key found for "${o}"?

fatal: failed to write commit object
`);if(n.mode&63)throw l(`error: @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions 0${(n.mode&511).toString(8)} for '${a}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.

fatal: failed to write commit object
`);if(f.lock){let d=!1;for(let m=0;m<3&&!d;m++)d=btoa("salt"+(await e.c.term?.ask(`Enter passphrase for "${a}": `,{secret:!0})??""))===f.lock;if(!d)throw l(`error: Load key "${a}": incorrect passphrase supplied to decrypt private key?

fatal: failed to write commit object
`)}}return e.sh.note("git-signed",c),n=>{let f=w("SSHSIG\0\0\0"+JSON.stringify({n:"git",h:"sha512",k:c,s:b(c,n)}).padEnd(260));return`${A}
${f.match(/.{1,70}/g).join(`
`)}
${R}`}}function u(e,r){let t=e.obj(r),s=t.data;if(t.type==="tag"){let o=s.indexOf("-----BEGIN ");return o<0?{body:s,sig:null}:{body:s.slice(0,o),sig:s.slice(o)}}let i=/^gpgsig (.*(?:\n .*)*)\n/m.exec(s.slice(0,s.indexOf(`

`)+1));return i?{body:s.slice(0,i.index)+s.slice(i.index+i[0].length),sig:i[1].replace(/\n /g,`
`)}:{body:s,sig:null}}function G(e){try{return JSON.parse(atob(e.replace(/-----[^-]+-----|\s/g,"")).slice(10).trim())}catch{return null}}function K(e,r){let{body:t,sig:s}=u(e,r);if(!s)return null;let i=G(s);return{key:i?.k??null,good:!!i&&i.s===b(i.k,t)}}function j(e,r){let t=e.R,{body:s,sig:i}=u(t,r);if(!i)return{st:"N",text:""};let o=G(i),c=t.conf("gpg.ssh.allowedsignersfile"),a=c&&e.vfs.tryGet(g(c.replace(/^~\//,e.who.home+"/"),t.wt??e.cwd));if(!a)return e.err(`error: gpg.ssh.allowedSignersFile needs to be configured and exist for ssh signature verification
`),{st:"N",text:`No signature
`};if(!o||o.s!==b(o.k,s))return{st:"B",text:`Could not verify signature.
`,key:o&&k(o.k)};let n=k(o.k),f=I[/^AAAAC3/.test(o.k)?"ed25519":/^AAAAB3/.test(o.k)?"rsa":"ecdsa"],d=a.data.split(`
`).map(p=>p.trim()).filter(p=>p&&p[0]!=="#").find(p=>p.includes(o.k));if(!d)return{st:"U",key:n,text:`Good "git" signature with ${f} key ${n}
No principal matched.
`};let m=d.split(/\s+/)[0].split(",")[0].replace(/^"|"$/g,"");return{st:"G",key:n,who:m,text:`Good "git" signature for ${m} with ${f} key ${n}
`}}for(let[e,r]of[["verify-commit","commit"],["verify-tag","tag"]])S[e]=`${e} [-v | --verbose] [--raw] <${r}>...`,N[e]=t=>{let[s,i]=x(t,"v verbose; raw; format=");if(!i.length)throw new v(E(e));let o=0;for(let c of i){let a=t.R.rev(r==="tag"?"refs/tags/"+c:c,{cwd:t.cwd}),n=a&&t.R.get(a);if(!n){t.err(`error: ${r} '${c}' not found.
`),o=1;continue}if(n.type!==r){t.err(`error: ${c}: cannot verify a non-${r} object of type ${n.type}.
`),o=1;continue}s.verbose&&t.out(u(t.R,a).body);let f=j(t,a);f.st==="N"?(u(t.R,a).sig||r==="tag"&&t.err(`error: no signature found
`),o=1):(t.err(f.text),f.st!=="G"&&(o=1)),t.sh.note("git-verify",f.st)}return o};export{H as a,u as b,G as c,K as d,j as e};
