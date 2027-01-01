import{I as Ae,J as Pe,O as ve}from"/tracks/web/assets/chunk.QKA6FNZ7.8388f4.js";import{D as Se,E as Ce,F as Ee,d as V,o as Ne}from"/tracks/web/assets/chunk.AQ4BNSIR.8388f4.js";import{b as xe,c as Ge}from"/tracks/web/assets/chunk.OQAUHIZ6.8388f4.js";import{c as Q,g as H,q as ie}from"/tracks/web/assets/chunk.OKOOTUUU.8388f4.js";import{A as we,D as be,d as te,e as x,f as A,g as j,i as G,j as L,k as $,n as re,q as se,r as $e,w as U,x as ke}from"/tracks/web/assets/chunk.DEO3UGIF.8388f4.js";import{b as ne}from"/tracks/web/assets/chunk.K36XF645.8388f4.js";import{n as me}from"/tracks/web/assets/chunk.3CPWNDZ4.8388f4.js";import{a as ye}from"/tracks/web/assets/chunk.TJW6447U.8388f4.js";var F=e=>[e>>>24&255,e>>>16&255,e>>>8&255,e&255],O=e=>[e>>8&255,e&255],M=(e,n)=>(e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3])>>>0,J=e=>e<192?[e]:e<8384?[(e-192>>8)+192,e-192&255]:[255,...F(e)],v=(e,...n)=>{let t=$(...n.map(te));return $([192|e],J(t.length),t)},oe=e=>{let n=0;for(;n<e.length-1&&!e[n];)n++;return e=e.slice(n),$(O(V(U(e))),e)};function T(e){let n=[],t=0;for(;t<e.length;){let o=e[t++];if(!(o&128))throw new RangeError("no OpenPGP data");let a;if(o&64){let u=[];for(;;){let d=e[t++];if(d<192)a=d;else if(d<224)a=(d-192<<8)+e[t++]+192;else if(d===255)a=M(e,t),t+=4;else{if(a=1<<(d&31),u.push(e.slice(t,t+a)),t+=a,t>=e.length)break;continue}if(!(a>=0)||t+a>e.length)throw new RangeError("cut off");u.push(e.slice(t,t+a)),t+=a;break}n.push({t:o&63,d:$(...u)});continue}let l=o&3;if(l===0?a=e[t++]:l===1?(a=e[t]*256+e[t+1],t+=2):l===2?(a=M(e,t),t+=4):a=e.length-t,!(a>=0)||t+a>e.length)throw new RangeError("cut off");n.push({t:o>>2&15,d:e.slice(t,t+a)}),t+=a}return n}var Ye=e=>{let n=11994318;for(let t of e){n^=t<<16;for(let o=0;o<8;o++)n<<=1,n&16777216&&(n^=25578747)}return Uint8Array.of(n>>16,n>>8,n)},_=(e,n)=>`-----BEGIN PGP ${e}-----

${we(se(n))}=${se(Ye(n))}
-----END PGP ${e}-----
`;function R(e){if(!j(e))return e;let n=/-----BEGIN PGP [A-Z ]+-----\r?\n(?:[\w-]+: .*\r?\n)*\r?\n([\s\S]*?)(?:\n=[\w+/=]{4})?\s*-----END PGP/.exec(A(e));if(!n)return e;try{return $e(n[1])}catch{return new Uint8Array}}function De(e,n,t,o,a="sha256"){let l=16+(t&15)<<(t>>4)+6,u=$(n,te(e)),d=Math.max(l,u.length),c=new Uint8Array(d);c.set(u);for(let p=u.length;p<d;p*=2)c.copyWithin(p,0,Math.min(p,d-p));return ie[a].fn(c).slice(0,o)}var Te=(e,n,t)=>{let o=xe(e),a=new Uint8Array(n.length),l=new Uint8Array(16);for(let u=0;u<n.length;u+=16){let d=Ge(o,l),c=n.subarray(u,u+16),p=c.map((k,w)=>k^d[w]);a.set(p,u),l=t?p:c}return a},Oe=(e,n,t="",o=0,a=re)=>{let l=a(8),u=176,d=De(n,l,u,32),c=a(16),p=v(11,[98],[x(t).length],t,F(Math.floor(o/1e3)),e),k=$(c,c.slice(14),p,[211,20]);return $(v(3,[4,9,3,8],l,[u]),v(18,[1],Te(d,$(k,Q(k)),!0)))};async function Me(e,n){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(n?"deflate":"deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}var ue={2:"sha1",8:"sha256",9:"sha384",10:"sha512"};async function We(e,n){let t=T(e),o=t.find(N=>N.t===3),a=t.find(N=>N.t===18);if(!o||!a)return{e:"format"};let[,l,u,d]=o.d;if(u!==3||!ue[d]||![7,9].includes(l))return{e:"unsupported"};let c=De(n,o.d.slice(4,12),o.d[12],l===9?32:16,ue[d]),p=Te(c,a.d.slice(1),!1);if(p[14]!==p[16]||p[15]!==p[17])return{e:"key"};let k=p.slice(0,-20);if(G(Q(k))!==G(p.slice(-20)))return{e:"mdc"};let w;try{if(w=T(p.slice(18,-22)),w[0]?.t===8){let N=w[0].d;w=T(N[0]===0?N.slice(1):await Me(N.slice(1),N[0]===2))}}catch{return{e:"unsupported"}}let C=w.find(N=>N.t===11);if(!C)return{e:"format"};let P=C.d[1];return{data:C.d.slice(6+P),name:A(C.d.slice(2,2+P))}}var Ie=L("2b06010401da470f01"),pe=e=>$([4],F(e.t),[22,Ie.length],Ie,oe($([64],e.pub))),ge=e=>G(Q($([153],O(e.length),e))).toUpperCase(),D=(e,n)=>$(J(n.length+1),[e],n),Fe=(e,n,t,o,a=[])=>{let l=L(ge(pe(e))),u=$(D(33,$([4],l)),D(2,F(t)),...a),d=$([4,n,22,8],O(u.length),u),c=H($(o,d,[4,255],F(d.length))),p=Ce(e.d,c,e.pub),k=D(16,l.slice(12));return v(2,d,O(k.length),k,c.slice(0,2),oe(p.slice(0,32)),oe(p.slice(32)))},je=e=>{let n=pe(e),t=$([153],O(n.length),n,[180],F(x(e.uid).length),x(e.uid));return $(v(6,n),v(13,e.uid),Fe(e,19,e.t,t,[D(27,[3]),D(11,[9,8,7]),D(21,[8,9,10]),D(30,[1])]))},Re=(e,n,t,o=0)=>Fe(e,o,t,n),Qe=(e,n,t=re)=>({...Se(t),uid:e,t:n}),q=(e,n)=>{let t=e[n]*256+e[n+1]+7>>3;return[e.slice(n+2,n+2+t),n+2+t]};function Be(e){let n=[],t=null;for(let o of T(e))if(o.t===6){if(t={t:M(o.d,1),alg:o.d[5],fpr:ge(o.d),uids:[],name:"unknown"},t.alg===22)t.pub=q(o.d,7+o.d[6])[0].slice(1),t.name="ed25519";else if(t.alg===1){let[a,l]=q(o.d,6),[u]=q(o.d,l);t.rsa={type:"rsa",n:U(a),e:U(u)},t.name="rsa"+V(t.rsa.n)}n.push(t)}else o.t===13&&t?.uids.push(A(o.d));return n}function ae(e){let n=T(e).find(c=>c.t===2);if(!n||n.d[0]!==4)return null;let t=n.d,o=t[4]*256+t[5],a={type:t[1],alg:t[2],hash:ue[t[3]],head:t.slice(0,6+o)},l=c=>{for(let p=0;p<c.length;){let k=c[p++];k>=192&&(k=(k-192<<8)+c[p++]+192);let w=c[p]&127,C=c.slice(p+1,p+k);w===2&&(a.t=M(C,0)),w===33&&(a.fpr=G(C.slice(1)).toUpperCase()),w===16&&(a.id=G(C).toUpperCase()),p+=k||1}};l(t.slice(6,6+o));let u=6+o,d=t[u]*256+t[u+1];for(l(t.slice(u+2,u+2+d)),u+=4+d,a.m=[];u+2<t.length;){let[c,p]=q(t,u);a.m.push(c),u=p}return a.id??=a.fpr?.slice(-16),a}function Ve(e,n,t){let o=ie[e.hash];if(!o)return!1;let a=o.fn($(t,e.head,[4,255],F(e.head.length)));if(n.pub){let l=u=>$(new Uint8Array(Math.max(0,32-u.length)),u);return e.m.length===2&&Ee(n.pub,a,$(l(e.m[0]),l(e.m[1])))}return n.rsa?Ne(n.rsa,e.hash,a,ke(U(e.m[0]),Math.ceil(V(n.rsa.n)/8))):!1}var le="/.gnupg/pubring.kbx",S=e=>{try{return JSON.parse(e.vfs.tryGet(e.who.home+le)?.data.slice(4)??"[]")}catch{return[]}},X=(e,n)=>{let t=e.who.home+"/.gnupg";e.vfs.exists(t)||(e.vfs.mkdir(t,e.who,{mode:448}),e.err(`gpg: directory '${t}' created
`)),e.vfs.exists(t+"/pubring.kbx")||e.err(`gpg: keybox '${t}/pubring.kbx' created
`),e.vfs.write(e.who.home+le,"KBXf"+JSON.stringify(n),e.who,{mode:384,bin:!0})},_e=e=>({...e,pub:e.pub&&L(e.pub),d:e.d&&L(e.d),rsa:e.rsa&&{type:"rsa",n:BigInt(e.rsa.n),e:BigInt(e.rsa.e)}}),B=(e,n)=>e.map(_e).filter(t=>!n||t.fpr.endsWith(n.replace(/\s|^0x/g,"").toUpperCase())||t.uids.some(o=>o.toLowerCase().includes(n.toLowerCase()))),Y=e=>ne("%Y-%m-%d",e*1e3),Xe=e=>ne("%a %b %d %H:%M:%S %Y UTC",e*1e3),Z=e=>e.match(/.{4}/g).map((n,t)=>n+(t===4?" ":"")).join(" "),Ze={symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P","passphrase-file:":"PF","pinentry-mode:":"pm",yes:"Y","cipher-algo:":"A",version:"V",armor:"a",import:"I",verify:"VF","list-keys":"k","list-public-keys":"k","list-secret-keys":"K",fingerprint:"F","detach-sign":"b",sign:"s","clear-sign":"C",clearsign:"C",export:"X","quick-generate-key":"G","quick-gen-key":"G","generate-key":"GG","gen-key":"GG","full-generate-key":"GF","full-gen-key":"GF","local-user:":"u","recipient:":"r",encrypt:"e","delete-keys":"D","delete-key":"D","list-packets":"LP","show-keys":"SK","keyid-format:":"kf",quiet:"q","default-key:":"u","lsign-key":"L","quick-lsign-key":"QL",dearmor:"DA","no-symkey-cache":"nc"};async function un(e){let n,t;try{[n,t]=me(e,"cdo:r:eabskKu:qv",Ze,{code:2})}catch(r){let i=/'(--[^']*)'|-- '(.)'/.exec(r.message);return e.err(`gpg: invalid option "${i?.[1]??"-"+(i?.[2]??"?")}"
`),2}let o=e.sh.now(),a=Math.floor(o/1e3),l="No such file or directory",u=(r,i)=>{try{return Ae(e,r)}catch(s){if(!(s instanceof ye))throw s;return i||e.err(`gpg: can't open '${r}': ${s.message}
`),null}},d=(r,i)=>{!r||r==="-"?e.out(j(i)?A(i):be(i)):Pe(e,r,i)},c=async r=>!!(!r||r==="-"||n.Y||!e.vfs.tryGet(e.abs(r))||!n.B&&/^y/i.test(await e.term.ask(`File '${r}' exists. Overwrite? (y/N) `))),p=()=>x(e.stdin??""),k=r=>r.d?"ultimate":r.trust?"  full  ":" unknown",w=r=>k(r).trim(),C=(r,i)=>`${i?"sec":"pub"}   ${r.name} ${Y(r.t)} [SC]
      ${n.F?Z(r.fpr):r.fpr}
uid           [${k(r)}] ${r.uids[0]}

`,P=`gpg: no valid OpenPGP data found.
`;if(n.V)return e.out(`gpg (GnuPG) 2.4.4
libgcrypt 1.10.3
Copyright (C) 2024 g10 Code GmbH

Home: ${e.who.home}/.gnupg
Supported algorithms:
Pubkey: RSA, EDDSA
Cipher: AES, AES256
Hash: SHA1, SHA256, SHA384, SHA512
Compression: Uncompressed, ZIP, ZLIB
`),0;let N=async r=>{let i=await e.term.ask("Enter passphrase: ",{secret:!0});return i!==await e.term.ask("Repeat passphrase: ",{secret:!0})?(e.err(`${r}: Bad passphrase
`),null):i};if(n.G||n.GG||n.GF){let r=t[0];if(n.GF){e.out(`gpg (GnuPG) 2.4.4; Copyright (C) 2024 g10 Code GmbH
This is free software: you are free to change and redistribute it.
There is NO WARRANTY, to the extent permitted by law.

Please select what kind of key you want:
   (1) RSA and RSA
   (2) DSA and Elgamal
   (3) DSA (sign only)
   (4) RSA (sign only)
   (9) ECC (sign and encrypt) *default*
  (10) ECC (sign only)
  (14) Existing key from card
`);let y=async(I,Ue,He)=>{for(let he=0;he<5;he++){let ee=(await e.term.ask(I)).trim();if(Ue.test(ee))return ee;e.out(He(ee))}return null},f=()=>(e.err(`gpg: Key generation canceled.
`),2);if(await y("Your selection? ",/^(9|10)?$/,I=>/^(1|2|3|4|14)$/.test(I)?`(This simulation makes only ECC keys. Press Enter for number 9.)
`:`Invalid selection.
`)===null||(e.out(`Please select which elliptic curve you want:
   (1) Curve 25519 *default*
   (4) NIST P-384
   (6) Brainpool P-256
`),await y("Your selection? ",/^1?$/,I=>/^[46]$/.test(I)?`(This simulation has only Curve 25519. Press Enter.)
`:`Invalid selection.
`)===null)||(e.out(`Please specify how long the key should be valid.
         0 = key does not expire
      <n>  = key expires in n days
      <n>w = key expires in n weeks
      <n>m = key expires in n months
      <n>y = key expires in n years
`),await y("Key is valid for? (0) ",/^0?$/,I=>/^\d+[wmy]?$/.test(I)?`(In this simulation, keys do not expire. Press Enter.)
`:`invalid value
`)===null)||(e.out(`Key does not expire at all
`),!/^y/i.test(await e.term.ask("Is this correct? (y/N) "))))return f();e.out(`
GnuPG needs to construct a user ID to identify your key.

`);let m=await e.term.ask("Real name: "),E=await e.term.ask("Email address: "),W=await e.term.ask("Comment: ");if(r=`${m}${W?` (${W})`:""}${E?` <${E}>`:""}`,e.out(`You selected this USER-ID:
    "${r}"

`),!/^o/i.test(await e.term.ask("Change (N)ame, (C)omment, (E)mail or (O)kay/(Q)uit? ")))return f()}else if(r){if(!n.B&&!n.Y&&(e.out(`About to create a key for:
    "${r}"

`),/^n/i.test(await e.term.ask("Continue? (Y/n) "))))return 2}else{e.out(`gpg (GnuPG) 2.4.4; Copyright (C) 2024 g10 Code GmbH
This is free software: you are free to change and redistribute it.
There is NO WARRANTY, to the extent permitted by law.

Note: Use "gpg --full-generate-key" for a full featured key generation dialog.

GnuPG needs to construct a user ID to identify your key.

`);let y=await e.term.ask("Real name: "),f=await e.term.ask("Email address: ");if(r=f?`${y} <${f}>`:y,e.out(`You selected this USER-ID:
    "${r}"

`),!/^o/i.test(await e.term.ask("Change (N)ame, (E)mail, or (O)kay/(Q)uit? ")))return e.err(`gpg: Key generation canceled.
`),2}if(B(S(e),r).some(y=>y.uids.includes(r))&&!n.Y)return e.err(`gpg: A key for "${r}" already exists
gpg: Create anyway? (y/N) gpg: Key generation failed: File exists
`.replace("gpg: Create anyway? (y/N) ","")),2;let i=n.P;if(i===void 0&&(i=await N("gpg: agent_genkey failed"),i===null))return e.err(`Key generation failed: Bad passphrase
`),2;let s=Qe(r,a),g=ge(pe(s)),h=S(e);return h.push({uids:[r],t:s.t,alg:22,name:"ed25519",fpr:g,pub:G(s.pub),d:G(s.d),pw:i?G(H(x(g+i))):null}),X(e,h),e.err(`gpg: key ${g.slice(-16)} marked as ultimately trusted
gpg: revocation certificate stored as '${e.who.home}/.gnupg/openpgp-revocs.d/${g}.rev'
`),e.out(`public and secret key created and signed.

pub   ed25519 ${Y(s.t)} [SC]
      ${g}
uid                      ${r}

`),e.sh.note("gpg.key",r),0}if(n.I){let r=0,i=0,s=0;for(let g of t.length?t:[void 0]){let h=g===void 0?p():u(g);if(!h){s=2;continue}let y;try{y=Be(R(h))}catch{y=[]}if(!y.length){e.err(P),s=2;continue}let f=S(e);for(let m of y){r++;let E=m.fpr.slice(-16);if(f.some(W=>W.fpr===m.fpr)){i++,e.err(`gpg: key ${E}: "${m.uids[0]}" not changed
`);continue}f.push({uids:m.uids,t:m.t,alg:m.alg,name:m.name,fpr:m.fpr,pub:m.pub&&G(m.pub),rsa:m.rsa&&{n:String(m.rsa.n),e:String(m.rsa.e)},file:G(R(h))}),X(e,f),e.err(`gpg: key ${E}: public key "${m.uids[0]}" imported
`),e.sh.note("gpg.imported",m.fpr)}}return e.err(`gpg: Total number processed: ${r}
${r-i?`gpg:               imported: ${r-i}
`:""}${i?`gpg:              unchanged: ${i}
`:""}`),s}if(n.SK){for(let r of t.length?t:[void 0]){let i=r?u(r):p();if(!i)return 2;try{let s=Be(R(i));if(!s.length)throw 0;for(let g of s)e.out(`pub   ${g.name} ${Y(g.t)} [SC]
      ${n.F?Z(g.fpr):g.fpr}
uid                      ${g.uids[0]}

`);r&&e.sh.note("gpg.shown",e.abs(r))}catch{return e.err(P),2}}return 0}if(n.k||n.K||n.F){let r=B(S(e),t[0]).filter(s=>!n.K||s.d);if(!r.length)return t[0]?(e.err(`gpg: error reading key: No ${n.K?"secret":"public"} key
`),2):0;let i=e.who.home+le;return e.out(`${i}
${"-".repeat(i.length)}
`+r.map(s=>C(s,n.K)).join("")),n.F&&e.sh.note("gpg.fpr",r[0].fpr),0}if(n.D){let r=B(S(e),t[0]);if(!t[0]||!r.length)return e.err(`gpg: key "${t[0]??""}" not found: Not found
gpg: ${t[0]??""}: delete key failed: Not found
`),2;let i=r[0];return i.d?(e.err(`gpg: there is a secret key for public key "${t[0]}"!
gpg: use option "--delete-secret-keys" to delete it first.
`),2):(e.out(`
pub  ${i.name}/${i.fpr.slice(-16)} ${Y(i.t)} ${i.uids[0]}

`),!n.Y&&!/^y/i.test(await e.term.ask("Delete this key from the keyring? (y/N) "))?2:(X(e,S(e).filter(s=>s.fpr!==i.fpr)),0))}if(n.L||n.QL){let r=B(S(e),t[0]),i=S(e).find(y=>y.d);if(!t[0]||!r.length)return e.err(`gpg: Note: '${t[0]??""}' is not considered a fingerprint
`.repeat(n.QL?1:0)+`gpg: error reading key: No public key
`),2;let s=r[0],g=`
pub  ${s.name}/${s.fpr.slice(-16)}
     created: ${Y(s.t)}  expires: never       usage: SC  
     trust: unknown       validity: ${w(s)}
`;if(e.out(`${g}[${k(s)}] (1). ${s.uids[0]}

`),!i)return e.err(`gpg: no default secret key: No secret key

Key not changed so no update needed.
`),2;if(s.trust)return e.out(`"${s.uids[0]}" was already locally signed by key ${i.fpr.slice(-16)}
Nothing to sign with key ${i.fpr.slice(-16)}

Key not changed so no update needed.
`),0;if(e.out(`${g} Primary key fingerprint: ${Z(s.fpr)}

     ${s.uids[0]}

`),n.QL)e.out(`The signature will be marked as non-exportable.

`);else if(e.out(`Are you sure that you want to sign this key with your
key "${i.uids[0]}" (${i.fpr.slice(-16)})

The signature will be marked as non-exportable.

`),!n.Y&&!/^y/i.test(await e.term.ask("Really sign? (y/N) ")))return e.out(`
Key not changed so no update needed.
`),0;let h=S(e);return h.find(y=>y.fpr===s.fpr).trust=!0,X(e,h),e.sh.note("gpg.trusted",s.fpr),0}if(n.X){let r=B(S(e),t[0]);if(!r.length)return e.err(`gpg: WARNING: nothing exported
`),0;let i=$(...r.map(s=>s.d?je({...s,uid:s.uids[0]}):L(s.file??"")));return await c(n.o)?(d(n.o,n.a?x(_("PUBLIC KEY BLOCK",i)):i),0):2}let Le=async()=>{let r=B(S(e),n.u).filter(i=>i.d)[0];if(!r)return e.err(`gpg: no default secret key: No secret key
`),"No secret key";if(r.pw){let i=n.P??await e.term.ask("Enter passphrase: ",{secret:!0});if(G(H(x(r.fpr+i)))!==r.pw)return"Bad passphrase"}return{...r,uid:r.uids[0]}};if(n.C||n.b){let r=t[0],i=n.C?"clear-sign":"signing",s=f=>(e.err(n.C?`gpg: ${r??"[stdin]"}: clear-sign failed: ${f}
`:`gpg: signing failed: ${f}
`),2),g=await Le();if(typeof g=="string")return s(g);let h=r?u(r):p();if(!h)return s(l);let y=n.o??(r?r+(n.C||n.a?".asc":".sig"):null);if(!await c(y))return s("File exists");if(n.C){let f=A(h).replace(/\n$/,""),m=x(f.split(`
`).map(E=>E.replace(/[ \t\r]+$/,"")).join(`\r
`));d(y,x(`-----BEGIN PGP SIGNED MESSAGE-----
Hash: SHA256

${f.replace(/^-/gm,"- -")}
${_("SIGNATURE",Re(g,m,a,1))}`))}else{let f=Re(g,h,a);d(y,n.a?x(_("SIGNATURE",f)):f)}return e.sh.note("gpg.signed",r?e.abs(r):"stdin"),0}if(n.s)return e.err(`gpg: --sign puts the file and the signature into one packed file. This simulation has --detach-sign and --clear-sign
`),2;if(n.VF){let[r,i]=t,s=r?u(r,!0):p();if(!s)return e.err(`gpg: can't open '${r}': ${l}
gpg: verify signatures failed: ${l}
`),2;let g,h=null,y=j(s)&&/-----BEGIN PGP SIGNED MESSAGE-----\r?\n(?:Hash: .*\r?\n)*\r?\n([\s\S]*?)\r?\n(-----BEGIN PGP SIGNATURE-----[\s\S]*)$/.exec(A(s));try{h=ae(R(y?x(y[2]):s))}catch{}if(!h)return e.err(P+`gpg: the signature could not be verified.
Please remember that the signature file (.sig or .asc)
should be the first file given on the command line.
`),2;let f=r;if(y)g=x(y[1].replace(/^- /gm,"").split(`
`).map(E=>E.replace(/[ \t\r]+$/,"")).join(`\r
`));else{if(f=i??(r&&/\.(sig|asc)$/.test(r)?r.replace(/\.(sig|asc)$/,""):null),!f)return e.err(`gpg: no signed data
gpg: can't hash datafile: No data
`),2;if(g=u(f,!0),!g)return e.err(i?`gpg: can't open signed data '${i}'
gpg: can't hash datafile: ${l}
`:`gpg: no signed data
gpg: can't hash datafile: No data
`),2;i||e.err(`gpg: assuming signed data in '${f}'
`)}e.err(`gpg: Signature made ${Xe(h.t)}
gpg:                using ${{22:"EDDSA",1:"RSA"}[h.alg]??"?"} key ${h.fpr??h.id}
`);let m=B(S(e),h.fpr??h.id)[0];return m?Ve(h,m,g)?(e.err(`gpg: Good signature from "${m.uids[0]}" [${w(m)}]
${m.d||m.trust?"":`gpg: WARNING: This key is not certified with a trusted signature!
gpg:          There is no indication that the signature belongs to the owner.
Primary key fingerprint: ${Z(m.fpr)}
`}`),e.sh.note("gpg.verify","good"),e.sh.note("gpg.good:"+e.abs(f??"-")),0):(e.err(`gpg: BAD signature from "${m.uids[0]}" [${w(m)}]
`),e.sh.note("gpg.verify","bad"),e.sh.note("gpg.bad:"+e.abs(f??"-")),1):(e.err(`gpg: Can't check signature: No public key
`),e.sh.note("gpg.verify","nokey"),2)}if(n.DA){let r=t[0]?u(t[0]):p();return r&&d(n.o,R(r)),r?0:2}if(n.e||n.r)return e.err(`gpg: encryption for a person (-e -r) is a real feature, but it is not part of this simulation. Use -c for a passphrase
`),2;if(t.length>1)return e.err(`usage: gpg [options] ${n.c?"--symmetric":n.d?"--decrypt":""} [filename]
`),2;let b=t[0];if(n.PF){let r=u(n.PF);if(!r)return 2;n.P=A(r).split(`
`)[0]}if(n.LP){let r=b?u(b):p();if(!r)return 2;let i=0;try{for(let s of T(R(r))){let g=s.d.length,h=J(g).length+1;e.out(`# off=${i} ctb=${(192|s.t).toString(16)} tag=${s.t} hlen=${h} plen=${g} new-ctb
`+(s.t===3?`:symkey enc packet: version 4, cipher ${s.d[1]}, aead 0, s2k 3, hash ${s.d[3]}
	salt ${G(s.d.slice(4,12)).toUpperCase()}, count ${16+(s.d[12]&15)<<(s.d[12]>>4)+6} (${s.d[12]})
`:s.t===18?`:encrypted data packet:
	length: ${g}
	mdc_method: 2
`:s.t===2?`:signature packet: algo ${s.d[2]}, keyid ${ae($(J(0).slice(1),v(2,s.d))).id}
	version 4, created ${ae(v(2,s.d)).t}, md5len 0, sigclass 0x${s.d[1].toString(16).padStart(2,"0")}
`:s.t===6?`:public key packet:
	version 4, algo ${s.d[5]}, created ${M(s.d,1)}, expires 0
`:s.t===13?`:user ID packet: "${A(s.d)}"
`:`:packet ${s.t}
`)),i+=h+g}}catch{return e.err(P),2}return 0}if(n.c){let r=f=>(e.err(`gpg: symmetric encryption of '${b??"[stdin]"}' failed: ${f}
`),2),i=b?u(b):p();if(!i)return r(l);let s=n.P??await N("gpg: error creating passphrase");if(!s)return r("Bad passphrase");let g=n.o??(b?b+(n.a?".asc":".gpg"):null);if(!await c(g))return r("File exists");let h=Oe(i,s,b?b.split("/").at(-1):"",o),y=n.a?x(_("MESSAGE",h)):h;return ve(e,y,{kind:"gpg",cipher:"aes-256-cfb",pass:s,plain:G(H(i))}),d(g,y),e.sh.note("gpg","locked"),0}if(!n.d){if(!b)return e.err(`gpg: WARNING: no command supplied.  Trying to guess what you mean ...
gpg: Go ahead and type your message ...
(Here the simulation stops. Name a file and a command, for example gpg -d FILE.)
`),2;e.err(`gpg: WARNING: no command supplied.  Trying to guess what you mean ...
`)}let de=b?u(b):p();if(!de)return e.err(`gpg: decrypt_message failed: ${l}
`),2;let fe=R(de),z;try{z=T(fe)}catch{z=[]}if(!z.some(r=>r.t===3))return e.err(`${P}gpg: decrypt_message failed: Unknown system error
`),2;let Ke=n.P??await e.term.ask("Enter passphrase: ",{secret:!0}),K=await We(fe,Ke);if(e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`),K.e)return e.err(K.e==="mdc"?`gpg: WARNING: encrypted message has been manipulated!
`:K.e==="unsupported"?`gpg: this simulation cannot read this kind of packet
`:`gpg: decryption failed: Bad session key
`),e.sh.note("gpg.fail",K.e),2;let ce=n.o??(n.d?null:b.replace(/\.(gpg|asc|pgp)$/,""));return await c(ce)?(d(ce,K.data),e.sh.note("gpg","opened"),b&&e.sh.note("gpg.open:"+e.abs(b)),0):(e.err(`gpg: handle plaintext failed: General error
`),2)}export{_ as a,R as b,Oe as c,je as d,Re as e,Qe as f,Be as g,Z as h,un as i};
