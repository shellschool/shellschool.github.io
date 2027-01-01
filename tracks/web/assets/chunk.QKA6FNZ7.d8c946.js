import{a as de,b as ar,c as De,d as or}from"/tracks/web/assets/chunk.WKMYJOW3.d8c946.js";import{$ as mt,B as nr,D as dt,I as qe,J as Ne,K as E,L as Fe,M as Gt,N as Be,O as ut,P as Mt,Q as q,R as Se,S as F,T as M,U as ft,V as rr,W as Kt,X as be,Y as O,Z,_ as le,aa as pe,ba as he,ca as Ht,d as Xt,da as ge,e as Me,ea as U,f as Vn,fa as I,ga as qt,h as Ot,ha as Ft,i as Ke,ia as Le,j as zn,ja as Bt,ka as ir,l as Yn,la as yt,m as Qn,ma as Ve,na as Vt,oa as bt,p as Jn,pa as Wt,q as Zn,qa as zt,r as pt,ra as Yt,sa as Ie,t as He,ua as sr,y as er,z as tr}from"/tracks/web/assets/chunk.AQ4BNSIR.d8c946.js";import{d as lt,g as jt,h as Wn}from"/tracks/web/assets/chunk.OQAUHIZ6.d8c946.js";import{c as Ut,d as qn,f as Fn,l as Bn}from"/tracks/web/assets/chunk.X3KUEOKG.d8c946.js";import{c as jn,g as ot,n as On,o as Gn,q as Y,r as j,s as ct,t as Mn,u as Kn,v as Hn,x as Dt}from"/tracks/web/assets/chunk.OKOOTUUU.d8c946.js";import{A as at,B as ce,D as Xn,F as ye,d as me,e as w,f as L,g as je,i as T,j as Te,k as oe,l as In,n as re,o as Oe,q as Pe,r as Dn,w as Un,x as Ge}from"/tracks/web/assets/chunk.DEO3UGIF.d8c946.js";import{a as ae,f as Nn,i as Ln}from"/tracks/web/assets/chunk.TJW6447U.d8c946.js";var Ee=e=>E(...e.map(([r,t])=>{let n=I(r);return Fe(E(M(n),r==="C"?rr(t):n===I("emailAddress")||r==="DC"?Kt(t):ft(t)))})),_e=e=>e.kids.flatMap(r=>r.kids.map(t=>{let n=Z(t.kids[0].v);return[U[n]?.[0]??n,mt(t.kids[1])]})),Pr=e=>/^[ #]|[,+"\\<>;]|\s$/.test(e)?`"${e.replace(/(["\\])/g,"\\$1")}"`:e,V=e=>e.map(([r,t])=>`${r} = ${Pr(t)}`).join(", "),Ye=e=>e.findLast(([r])=>r==="CN")?.[1]??e.at(-1)?.[1]??"";function dr(e){if(e[0]!=="/")return null;let r=[];for(let t of e.slice(1).match(/(?:\\.|[^/])+/g)??[]){let n=t.indexOf("=");if(n<1)return{bad:t,why:"eq"};let s=t.slice(0,n),i=t.slice(n+1).replace(/\\(.)/g,"$1");if(!i){r.skip=[...r.skip??[],s];continue}let a=I(s);if(!a||!U[a]||!/^(2\.5\.4|1\.2\.840\.113549\.1\.9\.1$|0\.9)/.test(a))return{bad:s,why:"attr"};if(U[a][0]==="C"&&i.length!==2)return{bad:i,why:"len"};r.push([U[a][0],i])}return r}var Nr=e=>E(q(0,E(M(qt[e]),ut())),q(1,E(M(I("MGF1")),E(M(qt[e]),ut()))),q(2,F(Y[e].size)));function en(e,r,t){return e.type==="rsa"?t?E(M(I("RSASSA-PSS")),Nr(r)):E(M(I(`${r}WithRSAEncryption`)),ut()):e.type==="ec"?E(M(I(`ecdsa-with-${r.toUpperCase()}`))):E(M(I("ED25519")))}function tn(e){let r=Z(e.kids[0].v),t=U[r]?.[1]??r,n=/sha(\d+)|md5/i.exec(t)?.[0].toLowerCase()??null;if(t==="rsassaPss"){let s=e.kids[1]?.kids.find(i=>i.tag===160);return{name:t,hash:U[Z(s.kids[0].kids[0].v)]?.[1]??"sha1",pss:!0}}return{name:t,hash:n}}var xe=(e,r,t,n)=>{try{return De(e,r.hash,t,n,r.pss?{pad:"pss"}:{})}catch{return!1}},nn=["digitalSignature","nonRepudiation","keyEncipherment","dataEncipherment","keyAgreement","keyCertSign","cRLSign","encipherOnly","decipherOnly"],ur=["Digital Signature","Non Repudiation","Key Encipherment","Data Encipherment","Key Agreement","Certificate Sign","CRL Sign","Encipher Only","Decipher Only"],cr=e=>jn(Ft(e)),vt=e=>{if(/^\d+(\.\d+){3}$/.test(e)){let r=e.split(".").map(Number);if(r.every(t=>t<256))return Uint8Array.from(r)}if(e.includes(":")){let[r,t]=e.split("::").map(s=>s?s.split(":"):[]),n=t?[...r,...Array(Math.max(0,8-r.length-t.length)).fill("0"),...t]:r;if(n.length===8)return Uint8Array.from(n.flatMap(s=>{let i=parseInt(s,16);return[i>>8,i&255]}))}return null},G=class extends Error{},ht=e=>{let r=e.indexOf(":"),t=e.slice(0,r).trim(),n=e.slice(r+1).trim();if(r<0||!n)throw new G("missing value");if(t==="DNS")return Se(2,n);if(t==="email")return Se(1,n);if(t==="URI")return Se(6,n);if(t==="IP"){let s=vt(n);if(!s)throw new G(`bad ip address
value=${n}`);return Se(7,s)}throw new G(`unsupported option
name=${t}`)};function we(e,r,{key:t,issuerKey:n,issuer:s,serial:i,section:a}={}){let o=I(e);if(!o)throw new G(`unknown extension name
name=${e}`);let l=String(r).split(",").map(f=>f.trim()).filter(Boolean),c=l[0]==="critical";c&&(l=l.slice(1));let m=U[o][0];if(l[0]?.[0]==="@"){let f=a?.(l[0].slice(1));if(!f)throw new G(`section=${l[0].slice(1)}`);l=f.map(([y,b])=>`${y.replace(/\.\d+$/,"")}:${b}`)}let u;switch(m){case"basicConstraints":{let f=!1,y=null;for(let b of l){let p=/^(CA|pathlen):(.*)$/i.exec(b);if(!p)throw new G(`invalid name
name=${b}`);if(/ca/i.test(p[1])){if(!/^(true|false|yes|no|y|n)$/i.test(p[2]))throw new G(`invalid boolean string
name=CA, value=${p[2]}`);f=/^(t|y)/i.test(p[2])}else y=+p[2]}u=E(f?Mt(!0):[],y===null?[]:F(y));break}case"keyUsage":{let f=l.map(p=>{let g=nn.findIndex((A,h)=>A.toLowerCase()===p.toLowerCase()||ur[h].toLowerCase()===p.toLowerCase());if(g<0)throw new G(`unknown bit string argument
name=${p}`);return g}),y=new Uint8Array(f.some(p=>p>7)?2:1);for(let p of f)y[p>>3]|=128>>(p&7);let b=0;for(;b<7&&!(y.at(-1)>>b&1);)b++;u=Be(y,b);break}case"extendedKeyUsage":u=E(...l.map(f=>{let y=I(f);if(!y)throw new G(`invalid object identifier
name=${f}`);return M(y)}));break;case"subjectAltName":case"issuerAltName":if(!l.length)throw new G("missing value");u=E(...l.map(ht));break;case"subjectKeyIdentifier":if(l[0]==="none")return null;u=Gt(l[0]==="hash"?cr(t):Te(l[0]));break;case"authorityKeyIdentifier":{if(l[0]==="none"||!n)return null;let f=[];l.some(y=>/^keyid/.test(y))&&f.push(Se(0,cr(n))),(l.some(y=>y==="issuer:always")||l.some(y=>/^issuer/.test(y))&&!f.length)&&f.push(q(1,q(4,s)),Se(2,F(i??1).slice(2))),u=E(...f);break}case"crlDistributionPoints":u=E(...l.map(f=>E(q(0,q(0,ht(f))))));break;case"authorityInfoAccess":u=E(...l.map(f=>{let[y,...b]=f.split(";"),p=I(y);if(!p)throw new G(`bad object
value=${f}`);return E(M(p),ht(b.join(";")))}));break;case"nsComment":u=Kt(l.join(", "));break;case"crlNumber":u=F(+l[0]);break;case"nameConstraints":{let f=[],y=[];for(let b of l){let p=/^(permitted|excluded);(.*)$/.exec(b);if(!p)throw new G(`invalid syntax
name=${b}`);(p[1]==="permitted"?f:y).push(E(ht(p[2])))}u=E(f.length?q(0,...f):[],y.length?q(1,...y):[]);break}default:throw new G(`unknown extension
name=${e}`)}return{oid:o,name:m,critical:c,value:u}}var kt=e=>E(...e.map(r=>E(M(r.oid),r.critical?Mt(!0):[],Gt(r.value)))),$t=e=>e.kids.map(r=>{let t=Z(r.kids[0].v),n=r.kids[1].num===1&&r.kids[1].cls===0;return{oid:t,name:U[t]?.[0]??t,critical:n&&!!r.kids[1].v[0],value:r.kids[n?2:1].v}}),fr=e=>e.length===4?e.join("."):Array.from({length:e.length/2},(r,t)=>(e[t*2]*256+e[t*2+1]).toString(16).toUpperCase()).join(":"),gt=e=>e.num===2?"DNS:"+L(e.v):e.num===7?"IP Address:"+fr(e.v):e.num===1?"email:"+L(e.v):e.num===6?"URI:"+L(e.v):e.num===4?"DirName:"+V(_e(e.kids[0])).replace(/, /g,"/").replace(/ = /g,"=").replace(/^/,"/"):`<${e.num}>`;function mr(e){let r=O(e.value);switch(e.name){case"basicConstraints":{let t=r.kids.some(s=>s.num===1&&s.v[0]),n=r.kids.find(s=>s.num===2);return{ca:t,pathlen:n?Number(le(n.v)):null}}case"keyUsage":{let t=r.v.subarray(1);return nn.filter((n,s)=>(t[s>>3]??0)&128>>(s&7))}case"extendedKeyUsage":return r.kids.map(t=>U[Z(t.v)]?.[0]??Z(t.v));case"subjectAltName":return r.kids.map(gt);case"subjectKeyIdentifier":return T(r.v);case"authorityKeyIdentifier":return T(r.kids.find(t=>t.num===0)?.v??[]);case"crlDistributionPoints":return r.kids.flatMap(t=>t.kids[0]?.kids[0]?.kids.map(gt)??[]);case"authorityInfoAccess":return r.kids.map(t=>`${U[Z(t.kids[0].v)]?.[1]??"?"} - ${gt(t.kids[1])}`);default:return r}}function rn(e,r=16){let t=" ".repeat(r),n;try{let s=mr(e);switch(e.name){case"basicConstraints":n=`CA:${s.ca?"TRUE":"FALSE"}${s.pathlen!==null?`, pathlen:${s.pathlen}`:""}`;break;case"keyUsage":n=s.map(i=>ur[nn.indexOf(i)]).join(", ");break;case"extendedKeyUsage":n=s.map(i=>U[I(i)]?.[1]??i).join(", ");break;case"subjectAltName":case"issuerAltName":n=s.join?.(", ")??"";break;case"subjectKeyIdentifier":n=ce(Te(s)).toUpperCase();break;case"authorityKeyIdentifier":{let i=[];for(let a of s?O(e.value).kids:[])i.push(a.num===0?ce(a.v).toUpperCase():a.num===1?gt(a.kids[0]):"serial:"+ce(a.v).toUpperCase());n=i.map((a,o)=>o||i.length===1||!/^[0-9A-F:]+$/.test(a)?a:"keyid:"+a).join(`
${t}`);break}case"crlDistributionPoints":n=s.map(i=>`Full Name:
${t}  ${i}`).join(`
${t}`);break;case"authorityInfoAccess":n=s.join(`
${t}`);break;case"crlNumber":n=String(le(O(e.value).v));break;case"nsComment":n=L(O(e.value).v);break;default:n=null}}catch{n=null}return n===null&&(n=[...e.value].map(s=>s>31&&s<127?String.fromCharCode(s):".").join("")),t+n}var Q=(e,r)=>{let t=e.exts.find(n=>n.name===r);return t?mr(t):null},Qe=(e=re)=>{let r=e(20);return r[0]=r[0]&127|64,Un(r)};function At({serial:e,issuer:r,subject:t,notBefore:n,notAfter:s,key:i,signer:a,hash:o="sha256",exts:l=[],pss:c,det:m}){let u=en(a,o,c),f=E(l.length?q(0,F(2)):[],F(e),u,Ee(r),E(be(n),be(s)),Ee(t),Le(i),l.length?q(3,kt(l)):[]);return E(f,u,Be(de(a,o,f,{...c?{pad:"pss"}:{},...m?{det:!0}:{}})))}var lr=new WeakMap,sn=(e,r)=>{let t=lr.get(e);return t||lr.set(e,t=r()),t},ke=e=>sn(e,()=>{let r=O(e),t=r.kids[0];if(r.kids.length!==3||!t.cons)throw new qe("not a certificate");let n=0,s=1;t.kids[0].tag===160&&(s=Number(le(t.kids[0].kids[0].v))+1,n=1);let[i,a,o,l,c,m]=t.kids.slice(n);if(!m)throw new qe("not a certificate");let u=t.kids.find(y=>y.tag===163),f=null;try{f=Wt(m)}catch{}return{kind:"cert",der:e,version:s,serial:le(i.v),serialBytes:i.v,alg:tn(a),issuer:_e(o),issuerDer:o.raw,notBefore:pe(l.kids[0]),notAfter:pe(l.kids[1]),subject:_e(c),subjectDer:c.raw,key:f,spki:m.raw,exts:u?$t(u.kids[0]):[],tbs:t.raw,sig:r.kids[2].v.slice(1)}}),Ct=e=>he("CERTIFICATE",e);function yr({subject:e,key:r,hash:t="sha256",exts:n=[],pss:s}){let i=en(r,t,s),a=E(F(0),Ee(e),Le(r),q(0,n.length?E(M(I("extReq")),Fe(kt(n))):[]));return E(a,i,Be(de(r,t,a,s?{pad:"pss"}:{})))}var an=e=>sn(e,()=>{let r=O(e),t=r.kids[0];if(r.kids.length!==3||t.kids.length<3||t.kids[0].num!==2||t.kids[3]?.tag!==160)throw new qe("not a certificate request");let n=t.kids[3].kids.find(s=>Z(s.kids[0].v)===I("extReq"));return{kind:"req",der:e,version:1,subject:_e(t.kids[1]),key:Wt(t.kids[2]),alg:tn(r.kids[1]),exts:n?$t(n.kids[1].kids[0]):[],attrs:t.kids[3].kids.length,tbs:t.raw,sig:r.kids[2].v.slice(1)}}),on=e=>he("CERTIFICATE REQUEST",e),Lr=["Unspecified","Key Compromise","CA Compromise","Affiliation Changed","Superseded","Cessation Of Operation","Certificate Hold"],St=["unspecified","keyCompromise","CACompromise","affiliationChanged","superseded","cessationOfOperation","certificateHold"];function br({issuer:e,signer:r,hash:t="sha256",last:n,next:s,revoked:i=[],number:a=1}){let o=en(r,t),l=E(F(1),o,Ee(e),be(n),be(s),i.length?E(...i.map(c=>E(F(c.serial),be(c.at),c.reason?kt([{oid:I("CRLReason"),value:Ne(10,[c.reason])}]):[]))):[],q(0,kt([{oid:I("crlNumber"),value:F(a)},we("authorityKeyIdentifier","keyid",{issuerKey:r})])));return E(l,o,Be(de(r,t,l)))}var cn=e=>sn(e,()=>{let r=O(e),t=r.kids[0],[,n,s,i,a,...o]=t.kids;if(r.kids.length!==3||!a||![23,24].includes(i.num))throw new qe("not a revocation list");let l=o.find(m=>m.tag===48),c=o.find(m=>m.tag===160);return{kind:"crl",der:e,alg:tn(n),issuer:_e(s),issuerDer:s.raw,last:pe(i),next:pe(a),revoked:l?l.kids.map(m=>({serial:le(m.kids[0].v),bytes:m.kids[0].v,at:pe(m.kids[1]),reason:m.kids[2]?O($t(m.kids[2])[0].value).v[0]:null})):[],exts:c?$t(c.kids[0]):[],tbs:t.raw,sig:r.kids[2].v.slice(1)}}),Ir=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Qt=e=>String(e).padStart(2,"0"),B=e=>{let r=new Date(e);return`${Ir[r.getUTCMonth()]} ${String(r.getUTCDate()).padStart(2)} ${Qt(r.getUTCHours())}:${Qt(r.getUTCMinutes())}:${Qt(r.getUTCSeconds())} ${r.getUTCFullYear()} GMT`},ve=(e,r,t=15)=>{let n=[...e].map(i=>i.toString(16).padStart(2,"0")),s="";for(let i=0;i<n.length;i+=t)s+=" ".repeat(r)+n.slice(i,i+t).join(":")+(i+t<n.length?":":"")+`
`;return s},Jt=e=>{let r=Ge(e);return r[0]&128?oe([0],r):r};var Et=e=>T(e).toUpperCase().replace(/^00(?=.)/,"");function Ue(e,r=0,t=!1){let n=" ".repeat(r),s=r+4;if(e.type==="rsa"){let a=Xt(e.n);if(!t)return`${n}Public-Key: (${a} bit)
${n}Modulus:
${ve(Jt(e.n),s)}${n}Exponent: ${e.e} (0x${e.e.toString(16)})
`;let o=(l,c)=>n+(c<1n<<63n?`${l}: ${c} (0x${c.toString(16)})
`:`${l}:
${ve(Jt(c),s)}`);return`${n}Private-Key: (${a} bit, 2 primes)
${n}modulus:
${ve(Jt(e.n),s)}${o("publicExponent",e.e)}${o("privateExponent",e.d)}${o("prime1",e.p)}${o("prime2",e.q)}${o("exponent1",e.dp)}${o("exponent2",e.dq)}${o("coefficient",e.qi)}`}if(e.type==="ec")return`${n}${t?"Private":"Public"}-Key: (${e.curve.bits} bit)
${t?`${n}priv:
${ve(Ge(e.d,e.curve.len),s)}`:""}${n}pub:
${ve(Ft(e),s)}${n}ASN1 OID: ${e.curve.ossl}
${e.curve.name?`${n}NIST CURVE: ${e.curve.name}
`:""}`;let i=e.type.toUpperCase();return`${n}${i} ${t?"Private":"Public"}-Key:
${t?`${n}priv:
${ve(e.d,s)}`:""}${n}pub:
${ve(e.pub,s)}`}var ze=(e,r)=>{let t=" ".repeat(r);return`${t}Signature Algorithm: ${e.name}${e.pss?t:""}
${e.pss?`${t}Hash Algorithm: ${e.hash}
${t}Mask Algorithm: mgf1 with ${e.hash}
${t} Salt Length: 0x${Y[e.hash].size.toString(16).toUpperCase()}
${t}Trailer Field: 0x01 (default)
`:""}`},ln=e=>(e.alg.pss?`    Signature Algorithm: ${e.alg.name}
    Signature Value:${ze(e.alg,8).slice(ze(e.alg,8).indexOf(e.alg.name)+e.alg.name.length)}`:`${ze(e.alg,4)}    Signature Value:
`)+ve(e.sig,8,18),pn=(e,r)=>e.map(t=>`${" ".repeat(r)}${U[t.oid]?.[1]??t.oid}: ${t.critical?"critical":""}
${rn(t,r+4)}
`).join(""),hr=(e,r)=>`${" ".repeat(r)}Public Key Algorithm: ${{rsa:"rsaEncryption",ec:"id-ecPublicKey",ed25519:"ED25519",x25519:"X25519"}[e.type]}
${Ue(e,r+4)}`;function Je(e){let r=e.serial<0n||e.serial>=1n<<63n?`
            ${ce(e.serialBytes)}`:` ${e.serial} (0x${e.serial.toString(16)})`;return`Certificate:
    Data:
        Version: ${e.version} (0x${e.version-1})
        Serial Number:${r}
${ze(e.alg,8)}        Issuer: ${V(e.issuer)}
        Validity
            Not Before: ${B(e.notBefore)}
            Not After : ${B(e.notAfter)}
        Subject: ${V(e.subject)}
        Subject Public Key Info:
${hr(e.key,12)}${e.exts.length?`        X509v3 extensions:
${pn(e.exts,12)}`:""}${ln(e)}`}function dn(e){return`Certificate Request:
    Data:
        Version: 1 (0x0)
        Subject: ${V(e.subject)}
        Subject Public Key Info:
${hr(e.key,12)}        Attributes:
${e.exts.length?`            Requested Extensions:
${pn(e.exts,16)}`:`            (none)
            Requested Extensions:
`}${ln(e)}`}function gr(e){return`Certificate Revocation List (CRL):
        Version 2 (0x1)
${ze(e.alg,8)}        Issuer: ${V(e.issuer)}
        Last Update: ${B(e.last)}
        Next Update: ${B(e.next)}
${e.exts.length?`        CRL extensions:
${pn(e.exts,12)}`:""}${e.revoked.length?`Revoked Certificates:
${e.revoked.map(r=>`    Serial Number: ${Et(r.bytes)}
        Revocation Date: ${B(r.at)}
${r.reason!==null?`        CRL entry extensions:
            X509v3 CRL Reason Code: 
                ${Lr[r.reason]}
`:""}`).join("")}`:`No Revoked Certificates.
`}${ln(e)}`}var _t=e=>Q(e,"subjectAltName")??[];function xt(e,r){r=r.toLowerCase().replace(/\.$/,"");let t=_t(e);if(vt(r))return t.some(i=>i.startsWith("IP Address:")&&i.slice(11).toLowerCase()===fr(vt(r)).toLowerCase());let n=t.filter(i=>i.startsWith("DNS:")).map(i=>i.slice(4).toLowerCase());return(n.length?n:t.length?[]:e.subject.filter(([i])=>i==="CN").map(([,i])=>i.toLowerCase())).some(i=>i===r||i.startsWith("*.")&&r.split(".").length===i.split(".").length&&i.split(".").length>2&&r.endsWith(i.slice(1)))}var vr=(e,r)=>T(e.subjectDer)===T(r.issuerDer)&&(()=>{let t=Q(r,"authorityKeyIdentifier"),n=Q(e,"subjectKeyIdentifier");return!t||!n||t===n})(),We=e=>T(e.subjectDer)===T(e.issuerDer)&&vr(e,e),pr=new WeakMap,Zt=(e,r)=>{let t=pr.get(e);return t||pr.set(e,t=new WeakMap),t.has(r)||t.set(r,xe(r.key,e.alg,e.tbs,e.sig)),t.get(r)},Dr={2:"unable to get issuer certificate",7:"certificate signature failure",9:"certificate is not yet valid",10:"certificate has expired",18:"self-signed certificate",19:"self-signed certificate in certificate chain",20:"unable to get local issuer certificate",21:"unable to verify the first certificate",23:"certificate revoked",3:"unable to get certificate CRL",12:"CRL has expired",25:"path length constraint exceeded",26:"unsuitable certificate purpose",62:"hostname mismatch",64:"IP address mismatch",79:"invalid CA certificate",32:"key usage does not include certificate signing",66:"EE certificate key too weak",67:"CA certificate key too weak",68:"CA signature digest algorithm too weak"};function kr(e,{untrusted:r=[],trusted:t=[],now:n,host:s,purpose:i,crls:a=[],crlCheck:o=!1,crlAll:l=!1,partial:c=!1,all:m=!1}={}){let u=[],f=[e],y=(h,k,$=f[k])=>{u.push({code:h,text:Dr[h],depth:k,cert:$})},b=h=>t.some(k=>T(k.der)===T(h.der)),p=e,g=c&&b(p),A=h=>{let k=h.filter($=>vr($,p));return k.find($=>n>=$.notBefore&&n<=$.notAfter&&Zt(p,$))??k.find($=>Zt(p,$))??k[0]};for(;!g&&f.length<12;){if(We(p)){b(p)?g=!0:y(f.length===1?18:19,f.length-1);break}let h=A(t),k=A(r.filter(S=>!f.includes(S))),$=h??k;if(!$){y(20,f.length-1),f.length===1&&(u.at(-1).lone=!0);break}f.push($),p=$,h&&(c||!We(h))&&c&&(g=!0)}for(let h=f.length-1;h>=0;h--){let k=f[h],$=f[h+1]??(We(k)?k:null);if(h){let S=Q(k,"basicConstraints"),H=Q(k,"keyUsage");k.version>=3&&!S?.ca?y(79,h):H&&!H.includes("keyCertSign")&&y(32,h),S?.pathlen!==null&&S?.pathlen!==void 0&&f.slice(1,h).filter(x=>!We(x)).length>S.pathlen&&y(25,h)}if($&&!Zt(k,$)&&y(7,h),n<k.notBefore&&y(9,h),n>k.notAfter&&y(10,h),o&&$&&(l||h===0)&&!We(k)){let S=a.find(H=>T(H.issuerDer)===T(k.issuerDer));S?(xe($.key,S.alg,S.tbs,S.sig)||y(7,h),n>S.next&&y(12,h),S.revoked.some(H=>H.serial===k.serial)&&y(23,h)):y(3,h)}}if(i){let h=Q(e,"extendedKeyUsage");h&&!h.includes(i)&&y(26,0)}return s&&!xt(e,s)&&y(vt(s)?64:62,0),{ok:!u.length,chain:f,errors:u}}var $r=(e,r="sha256")=>ce(Y[r].fn(e.der)).toUpperCase(),ai=(e,r)=>Math.floor((e.notAfter-r)/864e5);var Xr="OpenSSL 3.0.13 30 Jan 2024 (Library: OpenSSL 3.0.13 30 Jan 2024)",$e=class extends Error{constructor(r="",t=1){super(r),this.code=t}},jr="40F7C14FE37F0000",C=(e,r,t,n,s,i="")=>`${jr}:error:${e}:${r}:${t}:${n}:../${s}:${i}
`,Ar=(e,r="rb")=>C("80000002","system library","BIO_new_file","No such file or directory","crypto/bio/bss_file.c:67",`calling fopen(${e}, ${r})`)+C("10000080","BIO routines","BIO_new_file","no such file","crypto/bio/bss_file.c:75"),d=(e,r)=>{throw new $e(e,r)},Ae=(e,r)=>{let t=e.abs(r);e.vfs.read(t,e.who);let n=e.vfs.get(t,{who:e.who});return e.sh.note("read",t),n.dyn?ye(n.dyn()):Nn(n)},W=(e,r,t="rb")=>{if(r===void 0||r==="-")return ye(e.stdin??"");try{return Ae(e,r)}catch(n){if(!(n instanceof ae))throw n;d(`Can't open "${r}" for reading, ${n.message}
${Ar(r,t).replace(/No such file or directory/,n.message).replace("no such file",n.code==="ENOENT"?"no such file":"system lib")}`)}},ue=(e,r,t,{mode:n}={})=>{let s=e.abs(r);try{let i=je(t);e.vfs.write(s,i?L(t):Oe(t),e.who,{bin:!i,mode:n});let a=e.vfs.tryGet(s);a&&(a.bin=!i,n&&a.u===e.who.name&&(a.mode=n)),e.sh.note("wrote",s)}catch(i){if(!(i instanceof ae))throw i;d(`Can't open "${r}" for writing, ${i.message}
${C("80000002","system library","BIO_new_file",i.message,"crypto/bio/bss_file.c:67",`calling fopen(${r}, wb)`)}`)}},R=(e,r,t,n)=>{r&&r!=="-"?ue(e,r,t,n):e.out(je(t)?L(t):Xn(t))},hn=(e,r)=>C("16000069","STORE routines","ossl_store_get0_loader_int","unregistered scheme","crypto/store/store_register.c:237","scheme=file")+C("80000002","system library","file_open",r.message,"providers/implementations/storemgmt/file_store.c:267",`calling stat(${e})`),un=C("1608010C","STORE routines","ossl_store_handle_load_result","unsupported","crypto/store/store_result.c:151"),Or=C("1C800064","Provider routines","ossl_cipher_unpadblock","bad decrypt","providers/implementations/ciphers/ciphercommon_block.c:129")+C("11800074","PKCS12 routines","PKCS12_pbe_crypt_ex","pkcs12 cipherfinal error","crypto/pkcs12/p12_decr.c:86","maybe wrong password");async function K(e,r){if(r===void 0)return;let t=r.indexOf(":"),n=t<0?r:r.slice(0,t),s=r.slice(t+1);if(n==="pass")return s;if(n==="env"){let i=e.sh.vars[s];return i===void 0&&d(`Can't read environment variable ${s}
Error getting password
`),i}if(n==="file"){let i;try{i=L(Ae(e,s))}catch{d(`Can't open file ${s}
Error getting password
`)}return i.split(`
`)[0]}if(n==="stdin")return(e.stdin??"").split(`
`)[0];d(`Invalid password argument, missing ':' within the argument
Error getting passwords
`)}var gn=async(e,r)=>{for(;;){let t=await e.term.ask(r,{secret:!0});if(t.length<4){e.err(`Password must have at least 4 characters. Try again.
`),t||d("",1);continue}if(t===await e.term.ask(`Verifying - ${r}`,{secret:!0}))return t;e.err(`Verify failure
`),d(`bad password read
`)}};async function ee(e,r,t,n,s=t==="priv"?"private key":"public key"){let i;if(r===void 0)i=ye(e.stdin??"");else try{i=Ae(e,r)}catch(a){if(!(a instanceof ae))throw a;d(`Could not open file or uri for loading ${s} from ${r}
${hn(r,a)}`)}for(let a of ge(i)){let o;try{if(zt(a)){if(t==="pub")continue;let l=n??await e.term.ask(`Enter pass phrase for ${r}:`,{secret:!0});o=Yt(a,l)}else o=Yt(a)}catch{zt(a)&&d(`Could not read ${s} from ${r}
${un}${Or}`);continue}if(o&&ir(o)===(t==="priv"))return o}d(`Could not read ${s} from ${r??"<stdin>"}
${ge(i).length?un+(t==="priv"?un:""):""}`)}var Re=e=>{let{d:r,p:t,q:n,dp:s,dq:i,qi:a,...o}=e;return o},fe=(e,r,t="certificate")=>{let n;try{n=r===void 0?ye(e.stdin??""):Ae(e,r)}catch(i){if(!(i instanceof ae))throw i;d(`Could not open file or uri for loading ${t} from ${r}
${hn(r,i)}Unable to load ${t}
`)}let s=ge(n).filter(i=>["CERTIFICATE","TRUSTED CERTIFICATE","X509 CERTIFICATE","DER"].includes(i.label)&&i.der).map(i=>{try{return ke(i.der)}catch{return null}}).filter(Boolean);return s.length||d(`Could not read ${t} from ${r??"<stdin>"}
Unable to load ${t}
`),s},ki=(e,r)=>fe(e,r),vn=(e,r)=>{let t=r===void 0?ye(e.stdin??""):W(e,r,"r");for(let n of ge(t))if(/REQUEST|DER/.test(n.label))try{return an(n.der)}catch{}d(`Unable to load X509 request
${C("0480006C","PEM routines","get_name","no start line","crypto/pem/pem_lib.c:763","Expecting: CERTIFICATE REQUEST")}`)},Gr=(e,r)=>{for(let t of ge(W(e,r,"r")))if(/CRL|DER/.test(t.label))try{return cn(t.der)}catch{}d(`Could not read CRL from ${r??"<stdin>"}
Unable to load CRL
`)};function N(e,r,t,n,{other:s}={}){let i={};for(let o of n.split(/\s+/)){let[l,c]=o.split("=");i[l.replace(":","")]=l.endsWith(":")?c??"one":null}let a={_:[]};for(let o=0;o<t.length;o++){let l=t[o];if(l[0]!=="-"||l==="-"){a._.push(...t.slice(o));break}if(l==="--"){a._.push(...t.slice(o+1));break}let c=l.replace(/^--?/,""),m,u=c.indexOf("=");if(u>0&&l.startsWith("--")&&(m=c.slice(u+1),c=c.slice(0,u)),c==="help")throw e.err(`Usage: ${r} [options]${r==="dgst"||r==="verify"?" [file...]":""}

Options this simulation knows:
${Object.keys(i).map(f=>` -${f}${i[f]?" val":""}`).join(`
`)}

man openssl explains them.
`),new $e("",0);if(c in i){i[c]?(m??=t[++o],m===void 0&&d(`${r}: Option -${c} needs a value
${r}: Use -help for summary.
`),i[c]==="num"&&!/^-?\d+$/.test(m)&&d(`${r}: Can't parse "${m}" as a number
${r}: Use -help for summary.
`),i[c]==="many"?(a[c]??=[]).push(m):a[c]=i[c]==="num"?+m:m):a[c]=!0;continue}s?.(c,a)||d(`${r}: Unknown option: -${c}
${r}: Use -help for summary.
`)}return a}var kn=(e,r)=>{let t=j(e);return t?(r.md=t.id,!0):!1},Cr=(e,r)=>{let t=j(r);return t||d(`${e}: Unknown message digest: ${r}
${e}: Use -help for summary.
`),t.id},_={},fn=(e,r)=>r.c?ce(e):T(e);_.dgst=async(e,r,t)=>{let s=N(e,t??"dgst",r,"c r out: sign: verify: prverify: signature: hex binary hmac: mac: sigopt:=many macopt:=many passin: xoflen:=num keyform: d debug engine: list",{other:kn}),i=r.find((p,g)=>p[0]==="-"&&r[g-1]!=="-hmac"&&!/^--?(c|r|out|sign|verify|prverify|signature|hex|binary|hmac|mac|sigopt|macopt|passin|xoflen|keyform|d|debug|list)\b/.test(p)&&!j(p.replace(/^-+/,"")));t&&(s.md??=t);let a=s.md===void 0&&["shake128","shake256"].includes(t)?{shake128:On,shake256:Gn}[t]:null,o=a?{fn:p=>a(p,s.xoflen??(t==="shake128"?16:32)),ossl:t.toUpperCase().replace("SHAKE","SHAKE-")}:Y[s.md??"sha256"],l=s.md??"sha256",c=$n(s.sigopt);if(s.list)return e.out(`Supported digests:
`+Object.keys(Y).map(p=>`-${p}`.padEnd(27)).join("").replace(/(.{81})/g,`$1
`)+`
`),0;let m=s._.length?s._:[void 0],u=await K(e,s.passin),f=s.verify??s.prverify;if(f&&!s.signature&&(await ee(e,f,s.verify?"pub":"priv",u),d(`No signature to verify: use the -signature option
`)),s.sign||f){let p=await ee(e,s.sign??f,s.verify?"pub":"priv",u);(p.type==="ed25519"||p.type==="x25519")&&d(`Key type not supported for this operation
`);let g=m[0],A;try{A=g===void 0?ye(e.stdin??""):Ae(e,g)}catch($){d(`${g}: ${$.message}
`)}if(s.sign){let $;try{$=de(p,l,A,c)}catch(S){d(`Error signing data
${C("0200006E","rsa routines","RSA_sign",S.message,"crypto/rsa/rsa_sign.c:324")}`)}return s.hex?e.out(`${p.type==="rsa"?"RSA":"EC"}-${o.ossl}(${g??"stdin"})= ${fn($,s)}
`):R(e,s.out,$),e.sh.note("signed",g?e.abs(g):"stdin"),0}let h=W(e,s.signature),k=!1;if(p.type==="rsa"&&h.length!==zn(p))return e.err(C("02000077","rsa routines","ossl_rsa_verify","wrong signature length","crypto/rsa/rsa_sign.c:340")+C("1C880004","Provider routines","rsa_verify","RSA lib","providers/implementations/signature/rsa_sig.c:774")),e.out(`Verification failure
`),e.sh.note("sig","bad"),1;if(p.type==="ec")try{sr(h)}catch{return e.out(`Error verifying data
`),e.sh.note("sig","bad"),1}return k=De(Re(p),l,A,h,c),!k&&p.type==="rsa"&&e.err(C("02000068","rsa routines","ossl_rsa_verify","bad signature","crypto/rsa/rsa_sign.c:430")+C("1C880004","Provider routines","rsa_verify","RSA lib","providers/implementations/signature/rsa_sig.c:774")),e.out(k?`Verified OK
`:`Verification failure
`),e.sh.note("sig",k?"ok":"bad"),k&&g&&e.sh.note("sigok:"+e.abs(g)),k?0:1}let y=s.hmac!==void 0?me(s.hmac):null;for(let p of s.macopt??[]){let[g,...A]=p.split(":");g==="hexkey"?y=An(A.join(":")):g==="key"&&(y=me(A.join(":")))}s.mac&&!y&&d(`MAC and signing key cannot both be specified
`.slice(0,0)+`Error generating key
`);let b=0;for(let p of m){let g;try{g=p===void 0?ye(e.stdin??""):Ae(e,p)}catch($){if(!($ instanceof ae))throw $;e.err(`${p}: ${$.message}
${C("80000002","system library","file_ctrl",$.message,"crypto/bio/bss_file.c:297",`calling fopen(${p}, r)`)}${C("10080002","BIO routines","file_ctrl","system lib","crypto/bio/bss_file.c:300")}`),b=1;continue}let A=y?ct(l,y,g):o.fn(g);if(s.binary){R(e,s.out,A);continue}let h=(y&&p!==void 0?"HMAC-":"")+(t||s.md?o.ossl:"SHA256"),k=s.r?`${fn(A,s)} *${p??"stdin"}
`:`${h}(${p??"stdin"})= ${fn(A,s)}
`;s.out?ue(e,s.out,w(k)):e.out(k)}return b};var $n=e=>{let r={};for(let t of e??[]){let[n,s]=t.split(":");n==="rsa_padding_mode"?(["pss","pkcs1"].includes(s)||d(`parameter error "${t}"
`),r.pad=s):n==="rsa_pss_saltlen"?r.salt={digest:void 0,max:void 0,auto:-1}[s]??(/^-?\d+$/.test(s)&&+s>=0?+s:void 0):n==="digest"||n==="rsa_mgf1_md"?(j(s)||d(`parameter error "${t}"
`),n==="digest"&&(r.md=j(s).id)):d(`parameter error "${t}"
${C("03000093","digital envelope routines","default_fixup_args","command not supported","crypto/evp/ctrl_params_translate.c:580",`[action:2, state:4] name=${n}, value=${s}`)}`)}return r},An=e=>{try{return Te(e)}catch{d(`non-hex digit
`)}},Mr="aes-128-cbc aes-128-cfb aes-128-cfb1 aes-128-cfb8 aes-128-ctr aes-128-ecb aes-128-ofb aes-192-cbc aes-192-cfb aes-192-cfb1 aes-192-cfb8 aes-192-ctr aes-192-ecb aes-192-ofb aes-256-cbc aes-256-cfb aes-256-cfb1 aes-256-cfb8 aes-256-ctr aes-256-ecb aes-256-ofb aes128 aes128-wrap aes192 aes192-wrap aes256 aes256-wrap aria-128-cbc aria-128-cfb aria-128-cfb1 aria-128-cfb8 aria-128-ctr aria-128-ecb aria-128-ofb aria-192-cbc aria-192-cfb aria-192-cfb1 aria-192-cfb8 aria-192-ctr aria-192-ecb aria-192-ofb aria-256-cbc aria-256-cfb aria-256-cfb1 aria-256-cfb8 aria-256-ctr aria-256-ecb aria-256-ofb aria128 aria192 aria256 bf bf-cbc bf-cfb bf-ecb bf-ofb blowfish camellia-128-cbc camellia-128-cfb camellia-128-cfb1 camellia-128-cfb8 camellia-128-ctr camellia-128-ecb camellia-128-ofb camellia-192-cbc camellia-192-cfb camellia-192-cfb1 camellia-192-cfb8 camellia-192-ctr camellia-192-ecb camellia-192-ofb camellia-256-cbc camellia-256-cfb camellia-256-cfb1 camellia-256-cfb8 camellia-256-ctr camellia-256-ecb camellia-256-ofb camellia128 camellia192 camellia256 cast cast-cbc cast5-cbc cast5-cfb cast5-ecb cast5-ofb chacha20 des des-cbc des-cfb des-cfb1 des-cfb8 des-ecb des-ede des-ede-cbc des-ede-cfb des-ede-ecb des-ede-ofb des-ede3 des-ede3-cbc des-ede3-cfb des-ede3-cfb1 des-ede3-cfb8 des-ede3-ecb des-ede3-ofb des-ofb des3 des3-wrap desx desx-cbc id-aes128-wrap id-aes128-wrap-pad id-aes192-wrap id-aes192-wrap-pad id-aes256-wrap id-aes256-wrap-pad id-smime-alg-CMS3DESwrap rc2 rc2-128 rc2-40 rc2-40-cbc rc2-64 rc2-64-cbc rc2-cbc rc2-cfb rc2-ecb rc2-ofb rc4 rc4-40 seed seed-cbc seed-cfb seed-ecb seed-ofb sm4 sm4-cbc sm4-cfb sm4-ctr sm4-ecb sm4-ofb".split(" "),Ce={};for(let e of[128,192,256])for(let r of["ecb","cbc","ctr","cfb","ofb"])Ce[`aes-${e}-${r}`]={bits:e,mode:r,iv:r==="ecb"?0:16};for(let e of[128,192,256])Ce[`aes${e}`]={...Ce[`aes-${e}-cbc`],name:`aes-${e}-cbc`};Ce.chacha20={bits:256,mode:"chacha",iv:16};var wt=e=>{let r=String(e).toLowerCase();return Ce[r]?{name:r,...Ce[r]}:null},Sr=(e,r,t)=>{let n=new DataView(r.buffer,r.byteOffset).getUint32(0,!0);return Wn(e,r.slice(4),t,n)},Kr=(e,r,t,n)=>{let s=new Uint8Array,i=new Uint8Array;for(;i.length<n;)s=Y[e].fn(oe(s,r,t)),i=oe(i,s);return i.slice(0,n)};_.enc=async(e,r,t)=>{let n=t??"enc",s=null,i=N(e,n,r,"in: out: e d a base64 A k: pass: kfile: K: iv: S: salt nosalt pbkdf2 iter:=num md: p P nopad list ciphers v none bufsize: z",{other:(x,X)=>{let J=wt(x);return J?(X.cipher=J,!0):/^aes-\d+-(gcm|ccm|xts|siv)$|^chacha20-poly1305$/i.test(x)?(s=`${n}: ${/xts/i.test(x)?"XTS":"AEAD"} ciphers not supported
`,!0):(s??=/^(des|rc4|rc2|bf|cast|seed|desx|idea|camellia|aria|sm4|blowfish)/i.test(x)?`${n}: ${x} is a real option, but this simulation has only AES and ChaCha20
`:`${n}: Unknown cipher: ${x}
${n}: Use -help for summary.
${C("0308010C","digital envelope routines","inner_evp_generic_fetch","unsupported","crypto/evp/evp_fetch.c:386",`Global default library context, Algorithm (${x} : 0), Properties (<null>)`)}`,!0)}});if(s&&d(/simulation|Unknown/.test(s)?s:s+`${n}: Use -help for summary.
`),i.list||i.ciphers)return e.out(`Supported ciphers:
`+Mr.map((x,X)=>("-"+x).padEnd(26)+(X%3===2?`
`:" ")).join("")+`

`),0;t&&t!=="base64"&&(i.cipher=wt(t)),t==="base64"&&(i.a=!0),i.base64&&(i.a=!0);let a=i.none?null:i.cipher,o=i.d?"dec":"enc";i._.length&&d(`Extra arguments given.
${n}: Use -help for summary.
`);let l=i.P?new Uint8Array:W(e,i.in),c=()=>{try{return Dn(i.A||!i.a?Oe(l).replace(/\s/g,""):Oe(l))}catch{return null}};if(!a){if(!i.a)return R(e,i.out,l),0;if(i.d){let x=c();return R(e,i.out,x??new Uint8Array),x?0:1}return R(e,i.out,w(i.A?Pe(l):at(Pe(l)))),0}let m="";i.d&&i.a&&(l=c()??new Uint8Array);let u=i.k??await K(e,i.pass);if(i.kfile&&(u=await K(e,"file:"+i.kfile)),u===void 0&&!i.K){let x=a.name.toUpperCase();u=i.d?await e.term.ask(`enter ${x} decryption password:`,{secret:!0}):await Hr(e,x)}u===""&&!i.K&&d(`zero length password
`.replace("zero length password","bad password read"));let f=(x,X,J)=>{let z=String(x);return z.length>X*2?(e.err(`hex string is too long, ignoring excess
`),z=z.slice(0,X*2)):z.length<X*2&&(e.err(`hex string is too short, padding with zero bytes to length
`),z=z.padEnd(X*2,"0")),/[^0-9a-f]/i.test(z)&&d(`non-hex digit
invalid hex ${J} value
`),Te(z)},y=null,b=null,p=null,g=i.pbkdf2||i.iter!==void 0,A=i.iter??1e4,h=i.md?Cr(n,i.md):"sha256";A<1&&d(`${n}: Non-positive number "${A}" for option -iter
${n}: Use -help for summary.
`),i.S&&(p=f(i.S,8,"salt"));let k=new Uint8Array;if(u!==void 0&&!i.nosalt&&(i.d?!p&&!i.P&&(l.length<8&&d(`error reading input file
`),Oe(l.slice(0,8))!=="Salted__"&&d(`bad magic number
`),l.length<16&&d(`error reading input file
`),p=l.slice(8,16),l=l.slice(16)):p||(p=re(8),k=oe(w("Salted__"),p))),i.nosalt&&(p=null),u!==void 0){g||e.err(`*** WARNING : deprecated key derivation used.
Using -iter or -pbkdf2 would be better.
`);let x=a.bits/8+a.iv,X=g?await Dt(h,me(u),p??new Uint8Array,A,x):Kr(h,me(u),p??new Uint8Array,x);y=X.slice(0,a.bits/8),b=X.slice(a.bits/8)}if(i.K&&(y=f(i.K,a.bits/8,"key")),i.iv!==void 0&&(a.iv?b=f(i.iv,16,"iv"):e.err(`warning: iv not used by this cipher
`)),a.iv&&!b?.length&&d(`iv undefined
`),(i.p||i.P)&&(m=(p&&u!==void 0?`salt=${T(p).toUpperCase()}
`:"")+`key=${T(y).toUpperCase()}
`+(a.iv?`iv =${T(b).toUpperCase()}
`:""),e.out(m),i.P))return 0;let $;try{$=a.mode==="chacha"?Sr(y,b,l):jt(a.mode,o,y,b,l,{pad:!i.nopad})}catch(x){if(!(x instanceof lt))throw x;let X=x.code==="LEN";e.sh.note("baddecrypt",i.in?Ln(i.in):"stdin"),d(`bad ${o==="enc"?"en":"de"}crypt
${X?C("1C80006B","Provider routines","ossl_cipher_generic_block_final","wrong final block length","providers/implementations/ciphers/ciphercommon.c:420"):C("1C800064","Provider routines","ossl_cipher_unpadblock","bad decrypt","providers/implementations/ciphers/ciphercommon_block.c:124")}`)}let S=o==="enc"?oe(k,$):$,H=o==="enc"&&i.a?w(i.A?Pe(S):at(Pe(S))):S;return o==="enc"?yn(e,H,{kind:"enc",cipher:a.name,pbkdf2:!!g,iter:g?A:1,md:h,salted:!!p,pass:u,key:T(y),iv:b&&T(b),plain:T(ot(l))}):e.sh.note("decrypted",i.in?e.abs(i.in):"stdin"),R(e,i.out,H),0};var Hr=async(e,r)=>{let t=await e.term.ask(`enter ${r} encryption password:`,{secret:!0}),n=await e.term.ask(`Verifying - enter ${r} encryption password:`,{secret:!0});return t!==n&&d(`Verify failure
bad password read
`),t},yn=(e,r,t)=>{(e.vfs.cryptoMade??=new Map).set(T(ot(r)),t)},Er=async(e,r)=>{if(!e.tty&&!e.io?.tty)return;let t="";for(let n=0;n<2;n++){let s=8+Math.floor(Math.random()*(r/40));for(let i=0;i<s;i++)t+=Math.random()<.22?"+":".";t+="+".repeat(65)+"*"+(n?`
`:"")}e.err(t)},bn=`  secp112r1 : SECG/WTLS curve over a 112 bit prime field
  secp112r2 : SECG curve over a 112 bit prime field
  secp128r1 : SECG curve over a 128 bit prime field
  secp128r2 : SECG curve over a 128 bit prime field
  secp160k1 : SECG curve over a 160 bit prime field
  secp160r1 : SECG curve over a 160 bit prime field
  secp160r2 : SECG/WTLS curve over a 160 bit prime field
  secp192k1 : SECG curve over a 192 bit prime field
  secp224k1 : SECG curve over a 224 bit prime field
  secp224r1 : NIST/SECG curve over a 224 bit prime field
  secp256k1 : SECG curve over a 256 bit prime field
  secp384r1 : NIST/SECG curve over a 384 bit prime field
  secp521r1 : NIST/SECG curve over a 521 bit prime field
  prime192v1: NIST/X9.62/SECG curve over a 192 bit prime field
  prime192v2: X9.62 curve over a 192 bit prime field
  prime192v3: X9.62 curve over a 192 bit prime field
  prime239v1: X9.62 curve over a 239 bit prime field
  prime239v2: X9.62 curve over a 239 bit prime field
  prime239v3: X9.62 curve over a 239 bit prime field
  prime256v1: X9.62/SECG curve over a 256 bit prime field
  sect113r1 : SECG curve over a 113 bit binary field
  sect113r2 : SECG curve over a 113 bit binary field
  sect131r1 : SECG/WTLS curve over a 131 bit binary field
  sect131r2 : SECG curve over a 131 bit binary field
  sect163k1 : NIST/SECG/WTLS curve over a 163 bit binary field
  sect163r1 : SECG curve over a 163 bit binary field
  sect163r2 : NIST/SECG curve over a 163 bit binary field
  sect193r1 : SECG curve over a 193 bit binary field
  sect193r2 : SECG curve over a 193 bit binary field
  sect233k1 : NIST/SECG/WTLS curve over a 233 bit binary field
  sect233r1 : NIST/SECG/WTLS curve over a 233 bit binary field
  sect239k1 : SECG curve over a 239 bit binary field
  sect283k1 : NIST/SECG curve over a 283 bit binary field
  sect283r1 : NIST/SECG curve over a 283 bit binary field
  sect409k1 : NIST/SECG curve over a 409 bit binary field
  sect409r1 : NIST/SECG curve over a 409 bit binary field
  sect571k1 : NIST/SECG curve over a 571 bit binary field
  sect571r1 : NIST/SECG curve over a 571 bit binary field
  c2pnb163v1: X9.62 curve over a 163 bit binary field
  c2pnb163v2: X9.62 curve over a 163 bit binary field
  c2pnb163v3: X9.62 curve over a 163 bit binary field
  c2pnb176v1: X9.62 curve over a 176 bit binary field
  c2tnb191v1: X9.62 curve over a 191 bit binary field
  c2tnb191v2: X9.62 curve over a 191 bit binary field
  c2tnb191v3: X9.62 curve over a 191 bit binary field
  c2pnb208w1: X9.62 curve over a 208 bit binary field
  c2tnb239v1: X9.62 curve over a 239 bit binary field
  c2tnb239v2: X9.62 curve over a 239 bit binary field
  c2tnb239v3: X9.62 curve over a 239 bit binary field
  c2pnb272w1: X9.62 curve over a 272 bit binary field
  c2pnb304w1: X9.62 curve over a 304 bit binary field
  c2tnb359v1: X9.62 curve over a 359 bit binary field
  c2pnb368w1: X9.62 curve over a 368 bit binary field
  c2tnb431r1: X9.62 curve over a 431 bit binary field
  wap-wsg-idm-ecid-wtls1: WTLS curve over a 113 bit binary field
  wap-wsg-idm-ecid-wtls3: NIST/SECG/WTLS curve over a 163 bit binary field
  wap-wsg-idm-ecid-wtls4: SECG curve over a 113 bit binary field
  wap-wsg-idm-ecid-wtls5: X9.62 curve over a 163 bit binary field
  wap-wsg-idm-ecid-wtls6: SECG/WTLS curve over a 112 bit prime field
  wap-wsg-idm-ecid-wtls7: SECG/WTLS curve over a 160 bit prime field
  wap-wsg-idm-ecid-wtls8: WTLS curve over a 112 bit prime field
  wap-wsg-idm-ecid-wtls9: WTLS curve over a 160 bit prime field
  wap-wsg-idm-ecid-wtls10: NIST/SECG/WTLS curve over a 233 bit binary field
  wap-wsg-idm-ecid-wtls11: NIST/SECG/WTLS curve over a 233 bit binary field
  wap-wsg-idm-ecid-wtls12: WTLS curve over a 224 bit prime field
  Oakley-EC2N-3: 
	IPSec/IKE/Oakley curve #3 over a 155 bit binary field.
	Not suitable for ECDSA.
	Questionable extension field!
  Oakley-EC2N-4: 
	IPSec/IKE/Oakley curve #4 over a 185 bit binary field.
	Not suitable for ECDSA.
	Questionable extension field!
  brainpoolP160r1: RFC 5639 curve over a 160 bit prime field
  brainpoolP160t1: RFC 5639 curve over a 160 bit prime field
  brainpoolP192r1: RFC 5639 curve over a 192 bit prime field
  brainpoolP192t1: RFC 5639 curve over a 192 bit prime field
  brainpoolP224r1: RFC 5639 curve over a 224 bit prime field
  brainpoolP224t1: RFC 5639 curve over a 224 bit prime field
  brainpoolP256r1: RFC 5639 curve over a 256 bit prime field
  brainpoolP256t1: RFC 5639 curve over a 256 bit prime field
  brainpoolP320r1: RFC 5639 curve over a 320 bit prime field
  brainpoolP320t1: RFC 5639 curve over a 320 bit prime field
  brainpoolP384r1: RFC 5639 curve over a 384 bit prime field
  brainpoolP384t1: RFC 5639 curve over a 384 bit prime field
  brainpoolP512r1: RFC 5639 curve over a 512 bit prime field
  brainpoolP512t1: RFC 5639 curve over a 512 bit prime field
  SM2       : SM2 curve over a 256 bit prime field
`,qr={RSA:"rsa","RSA-PSS":"rsa",EC:"ec",X25519:"x25519",ED25519:"ed25519"},Rt=async(e,r,t,n,s)=>{let i=t.aes256||t.aes128||t.aes192||t.aes||t.cipher||t["aes-256-cbc"]||t["aes-128-cbc"],a;if(i){let o=n??await gn(e,"Enter PEM pass phrase:");o.length<4&&n===void 0&&d(""),a=bt(r,o,{bits:t.aes128||t["aes-128-cbc"]?128:256})}else a=s?Vt(r):yt(r);return t.outform?.toUpperCase()==="DER"?Ht(a)[0].der:w(a)},Cn="aes128 aes192 aes256 aes-128-cbc aes-256-cbc";_.genpkey=async(e,r)=>{let t=N(e,"genpkey",r,`algorithm: pkeyopt:=many out: pass: ${Cn} outform: text genparam paramfile: quiet`);t.algorithm||d(`genpkey: Use -help for summary.
`);let n=qr[t.algorithm.toUpperCase()];n||d(`Error initializing ${t.algorithm} context
${C("0308010C","digital envelope routines","inner_evp_generic_fetch","unsupported","crypto/evp/evp_fetch.c:386",`Global default library context, Algorithm (${t.algorithm} : 0), Properties (<null>)`)}`);let s=2048,i=null,a=65537n;for(let c of t.pkeyopt??[]){let[m,u=""]=c.split(":");if(n==="rsa"&&m==="rsa_keygen_bits")s=+u,s>=512||d(`genpkey: Error setting ${c} parameter:
${C("1C8000AB","Provider routines","rsa_gen_set_params","key size too small","providers/implementations/keymgmt/rsa_kmgmt.c:515")}`),s>4096&&d(`genpkey: this simulation makes RSA keys of up to 4096 bits
`);else if(n==="rsa"&&m==="rsa_keygen_pubexp")a=BigInt(u||65537);else if(n==="ec"&&m==="ec_paramgen_curve")i=pt(u),i||d(bn.includes(u)||/^P-(521|224|192)$/i.test(u)?`genpkey: ${u} is not part of this simulation. It has P-256, P-384 and secp256k1
`:`genpkey: Error generating EC key
${C("0800008D","elliptic curve routines","group_new_from_name","invalid curve","crypto/ec/ec_lib.c:1493")}`);else{if(n==="ec"&&m==="ec_param_enc")continue;d(`genpkey: Error setting ${c} parameter:
${C("03000093","digital envelope routines","default_fixup_args","command not supported","crypto/evp/ctrl_params_translate.c:580",`[action:2, state:4] name=${m}, value=${u}`)}`)}}n==="ec"&&!i&&d(`genpkey: Error generating EC key
`);let o;n==="rsa"?(t.quiet||await Er(e,s),o=a===65537n?await Ke(s):Ot(s,{e:a})):o=n==="ec"?He(i):n==="ed25519"?dt():nr();let l=await Rt(e,o,t,await K(e,t.pass));return R(e,t.out,t.text?oe(l,w(Ue(o,0,!0))):l,{mode:384}),e.sh.note("keygen.ossl",n),0};_.genrsa=async(e,r)=>{let t=N(e,"genrsa",r,`out: passout: ${Cn} 3 F4 f4 traditional verbose primes:`),n=t._[0]===void 0?2048:+t._[0];n>=512||d(Number.isNaN(n)?`genrsa: Can't parse "${t._[0]}" as a number
genrsa: Use -help for summary.
`:`genrsa: Error setting RSA length
${C("1C8000AB","Provider routines","rsa_gen_set_params","key size too small","providers/implementations/keymgmt/rsa_kmgmt.c:515")}`),n>4096&&d(`genrsa: this simulation makes RSA keys of up to 4096 bits
`);let s=t[3]?Ot(n,{e:3n}):await Ke(n);return R(e,t.out,await Rt(e,s,t,await K(e,t.passout),t.traditional),{mode:384}),e.sh.note("keygen.ossl","rsa"),0};_.ecparam=async(e,r)=>{let t=N(e,"ecparam",r,"name: genkey noout out: list_curves text in: conv_form: param_enc: check");if(t.list_curves)return e.out(bn),0;t.name||d(`ecparam: Use -help for summary.
`);let n=pt(t.name);!n&&bn.includes(t.name)&&d(`ecparam: ${t.name} is not part of this simulation. It has prime256v1, secp384r1 and secp256k1
`),n||d(`${t.genkey?"unable to generate key":"unable to load parameters"}
${C("0800008D","elliptic curve routines","group_new_from_name","invalid curve","crypto/ec/ec_lib.c:1493")}`);let s=t.noout?"":he("EC PARAMETERS",M(n.oid));return R(e,t.out,w((t.text?`EC-Parameters: (${n.bits} bit)
ASN1 OID: ${n.ossl}
${n.name?`NIST CURVE: ${n.name}
`:""}`:"")+s+(t.genkey?Vt(He(n)):"")),{mode:t.genkey?384:void 0}),t.genkey&&e.sh.note("keygen.ossl","ec"),0};var Sn=(e,r)=>async(t,n)=>{let s=N(t,e,n,`in: out: pubin pubout noout text text_pub check pubcheck passin: passout: ${Cn} inform: outform: traditional modulus RSAPublicKey_out conv_form: param_enc: param_out`),i=await K(t,s.passin),a=r==="rsa"||r==="ec"?s.pubin?"public key":"private key":s.pubin?"public key":"key";r==="ec"&&t.err(`read EC key
`);let o=await ee(t,s.in,s.pubin?"pub":"priv",i,a);r&&o.type!==r&&d(r==="rsa"?`Not an RSA key
`:`Not an EC key
`);let l=!s.pubin&&!s.pubout,c="";if(s.check||s.pubcheck){let m=o.type!=="rsa"||!o.p||o.n===o.p*o.q&&Me(o.p)&&Me(o.q)&&o.e*o.d%(o.p-1n)===1n;c+=r==="rsa"?m?`RSA key ok
`:`RSA key not ok
`:m?`Key is valid
`:`Key is invalid
`}if(e==="pkey"){let m=s.noout?"":l?L(await Rt(t,o,s,await K(t,s.passout),s.traditional)):Ve(o);return s.outform?.toUpperCase()==="DER"?R(t,s.out,l?Bt(o):Le(o),{mode:l?384:void 0}):R(t,s.out,w(c+m+(s.text_pub?Ue(o):s.text?Ue(o,0,!s.pubin):"")),{mode:l&&!s.noout?384:void 0}),0}return s.text&&(c+=Ue(o,0,!s.pubin)),s.modulus&&o.type==="rsa"&&(c+=`Modulus=${o.n.toString(16).toUpperCase()}
`),s.noout||t.err(`writing ${r.toUpperCase()} key
`),!s.noout&&s.outform?.toUpperCase()==="DER"?(R(t,s.out,l?Bt(o):Le(o)),0):(s.noout||(c+=s.RSAPublicKey_out?he("RSA PUBLIC KEY",E(F(o.n),F(o.e))):l?L(await Rt(t,o,s,await K(t,s.passout),s.traditional||r==="ec")):Ve(o)),R(t,s.out,w(c),{mode:l&&!s.noout?384:void 0}),0)};_.pkey=Sn("pkey",null);_.rsa=Sn("rsa","rsa");_.ec=Sn("ec","ec");_.pkcs8=async(e,r)=>{let t=N(e,"pkcs8",r,"topk8 in: out: nocrypt passin: passout: v2: iter:=num inform: outform:"),n=await ee(e,t.in,"priv",await K(e,t.passin));return R(e,t.out,w(t.topk8&&!t.nocrypt?bt(n,await K(e,t.passout)??await gn(e,"Enter Encryption Password:"),{iter:t.iter??2048}):yt(n)),{mode:384}),0};var Ze=(e,r)=>`pkeyutl: Error initializing context
${C("03000096","digital envelope routines",e,"operation not supported for this keytype",r)}`;_.pkeyutl=async(e,r)=>{let t=N(e,"pkeyutl",r,"in: out: inkey: pubin certin encrypt decrypt sign verify verifyrecover derive peerkey: sigfile: pkeyopt:=many rawin digest: hexdump passin: asn1parse kdf: kdflen:=num rev keyform:");t.inkey||d(`no private key given (-inkey parameter)
pkeyutl: Use -help for summary.
`.replace("no private key","pkeyutl: no private key"));let n=["encrypt","decrypt","verify","verifyrecover","derive","sign"].find(p=>t[p])??"sign",s=t.pubin||t.certin;s&&["decrypt","sign","derive"].includes(n)&&d(`A private key is needed for this operation
pkeyutl: Error initializing context
`);let i;try{i=t.certin?fe(e,t.inkey)[0].key:await ee(e,t.inkey,s?"pub":"priv",await K(e,t.passin))}catch(p){throw p instanceof $e&&d(p.message+`pkeyutl: Error initializing context
`),p}let a={pad:"pkcs1",hash:"sha1"},o=null;for(let p of t.pkeyopt??[]){let[g,A=""]=p.split(":"),h=()=>d(`pkeyutl: Can't set parameter "${p}":
${C("03000093","digital envelope routines","default_fixup_args","command not supported","crypto/evp/ctrl_params_translate.c:580",`[action:2, state:4] name=${g}, value=${A}`)}`);i.type==="rsa"&&g==="rsa_padding_mode"?(["pkcs1","oaep","none","pss"].includes(A)||h(),a.pad=A):g==="rsa_oaep_md"||g==="rsa_mgf1_md"?(j(A)||h(),g==="rsa_oaep_md"&&(a.hash=j(A).id)):g==="digest"?(j(A)||h(),o=j(A).id):g==="rsa_pss_saltlen"?a.salt=+A:h()}t.digest&&(o=Cr("pkeyutl",t.digest));let l=p=>(t.hexdump?e.out(Fr(p)):R(e,t.out,p),0);if(n==="derive"){["ec","x25519"].includes(i.type)||d(Ze("evp_pkey_derive_init","crypto/evp/exchange.c:361")),t.peerkey||d(`pkeyutl: no peer key given (-peerkey parameter)
`);let p=await ee(e,t.peerkey,"pub",void 0,"peer key");(p.type!==i.type||p.curve!==i.curve)&&d(`pkeyutl: Error setting up peer key
${i.type==="ec"&&p.type==="ec"?C("1C8000CB","Provider routines","ecdh_match_params","mismatching domain parameters","providers/implementations/exchange/ecdh_exch.c:136"):C("03000096","digital envelope routines","EVP_PKEY_derive_set_peer_ex","operation not supported for this keytype","crypto/evp/exchange.c:444")}`);let g=i.type==="ec"?er(i.curve,i.d,p.Q):tr(i.d,p.pub);return yn(e,g,{kind:"derive"}),e.sh.note("derived",T(g)),l(g)}let c=W(e,t.in);if(n==="encrypt"||n==="decrypt"){i.type!=="rsa"&&d(Ze("evp_pkey_asym_cipher_init","crypto/evp/asymcipher.c:189"));try{if(n==="encrypt"){let g=Yn(i,c,a);return yn(e,g,{kind:"rsa",pad:a.pad,plain:T(ot(c)),key:Ie(Re(i))}),l(g)}let p=Qn(i,c,a);return e.sh.note("decrypted",t.in?e.abs(t.in):"stdin"),l(p)}catch(p){if(!(p instanceof lt))throw p;if(n==="decrypt"&&a.pad==="pkcs1"&&p.code==="DEC")return e.sh.note("garbage"),l(ct("sha256",Ge(i.d),c).slice(0,8+c[3]%24));d(`Public Key operation error
${n==="encrypt"?C("0200006E","rsa routines",a.pad==="oaep"?"ossl_rsa_padding_add_PKCS1_OAEP_mgf1_ex":"ossl_rsa_padding_add_PKCS1_type_2_ex",p.message.replace(/:.*/,""),a.pad==="oaep"?"crypto/rsa/rsa_oaep.c:87":"crypto/rsa/rsa_pk1.c:133"):p.code==="SIZE"?C("0200006C","rsa routines","rsa_ossl_private_decrypt",p.message,"crypto/rsa/rsa_ossl.c:421"):C("02000079","rsa routines","RSA_padding_check_PKCS1_OAEP_mgf1","oaep decoding error","crypto/rsa/rsa_oaep.c:314")}`)}}i.type==="x25519"&&d(Ze("evp_pkey_signature_init","crypto/evp/signature.c:530")),i.type==="ed25519"&&!t.rawin&&d(Ze("evp_pkey_signature_init","crypto/evp/signature.c:530"));let m={...a.pad==="pss"?{pad:"pss",salt:a.salt}:{}},u=t.rawin?o??"sha256":o,f=t.rawin&&i.type!=="ed25519"?Y[u].fn(c):c;if(n==="sign")try{!t.rawin&&o&&c.length!==Y[o].size&&d(`Error: The input data looks too long to be a hash
`);let p=i.type==="ed25519"?de(i,null,c):ar(i,u,f,m);return e.sh.note("signed",t.in?e.abs(t.in):"stdin"),l(p)}catch(p){if(!(p instanceof lt))throw p;d(`Public Key operation error
${C("02000070","rsa routines","RSA_padding_add_PKCS1_type_1",p.message,"crypto/rsa/rsa_pk1.c:46")}`)}if(n==="verifyrecover"){i.type!=="rsa"&&d(Ze("evp_pkey_signature_init","crypto/evp/signature.c:530"));try{return l(Jn(i,c))}catch{d(`Public Key operation error
`)}}t.sigfile||d(`No signature file specified for verify
`);let y=W(e,t.sigfile),b=i.type==="ed25519"?De(Re(i),null,c,y):or(Re(i),u,f,y,m);return e.out(b?`Signature Verified Successfully
`:`Signature Verification Failure
`),e.sh.note("sig",b?"ok":"bad"),b&&t.in&&e.sh.note("sigok:"+e.abs(t.in)),b?0:1};_.rsautl=async(e,r)=>(e.err(`The command rsautl was deprecated in version 3.0. Use 'pkeyutl' instead.
`),_.pkeyutl(e,r.flatMap(t=>t==="-oaep"?["-pkeyopt","rsa_padding_mode:oaep"]:t==="-raw"?["-pkeyopt","rsa_padding_mode:none"]:t==="-pkcs"?[]:[t])));var Fr=(e,r="")=>{let t="";for(let n=0;n<e.length;n+=16){let s=[...e.slice(n,n+16)],i=s.map(a=>a.toString(16).padStart(2,"0"));t+=`${r}${n.toString(16).padStart(4,"0")} - ${Array.from({length:16},(a,o)=>o<i.length?i[o]+(o===7?"-":" "):"   ").join("")}  ${s.map(a=>a>31&&a<127?String.fromCharCode(a):".").join("")}
`}return t};_.version=(e,r)=>{let t=N(e,"version",r,"a v b d e f o p m r c"),n={v:Xr,b:"built on: Tue Sep 15 12:00:00 2026 UTC",p:"platform: debian-amd64",o:"options:  bn(64,64)",f:"compiler: gcc -fPIC -pthread -m64 -O2",d:'OPENSSLDIR: "/usr/lib/ssl"',e:'ENGINESDIR: "/usr/lib/x86_64-linux-gnu/engines-3"',m:'MODULESDIR: "/usr/lib/x86_64-linux-gnu/ossl-modules"',r:"Seeding source: os-specific"},s=Object.keys(n).filter(i=>t.a||t[i]);return e.out((s.length?s:["v"]).map(i=>n[i]+`
`).join("")),0};_.rand=(e,r)=>{let t=N(e,"rand",r,"hex base64 out: engine: writerand: rand:"),n=t._[0];if(n===void 0)return 0;/^\d+[KMGT]?$/.test(n)||d(`rand: Can't parse "${n}" as a number
rand: Use -help for summary.
`),(+n>1e6||!/^\d+$/.test(n))&&d(`rand: that is a lot. The simulation gives at most 1000000 bytes at a time
`),t._.length>1&&d(`Extra arguments given.
rand: Use -help for summary.
`);let s=re(+n);return e.sh.note("rand",+n),R(e,t.out,t.hex?w(T(s)+`
`):t.base64?w(at(Pe(s))):s),0};_.prime=(e,r)=>{let t=N(e,"prime",r,"generate bits:=num hex safe checks:=num");if(t.generate){t.bits||d(`Specify the number of bits.
prime: Use -help for summary.
`.replace("Specify","Specify")),(t.bits>4096||t.bits<2)&&d(`prime: choose between 2 and 4096 bits
`);let n=t.bits<4?3n:Vn(t.bits,{ok:t.safe&&t.bits<=256?s=>Me((s-1n)/2n,4):void 0});return e.out((t.hex?n.toString(16).toUpperCase():String(n))+`
`),0}t._.length||d(`Missing prime number to check
prime: Use -help for summary.
`.replace("Missing prime number to check","No prime specified"));for(let n of t._){let s;try{s=BigInt(t.hex?"0x"+n:/^\d+$/.test(n)?n:"x")}catch{d(`Failed to process value (${n})
`)}let i=s.toString(16).toUpperCase();e.out(`${i} (${n}) is ${Me(s)?"":"not "}prime
`)}return 0};_.passwd=async(e,r)=>{let t=N(e,"passwd",r,"1 5 6 apr1 aixmd5 crypt salt: in: stdin noverify quiet table reverse"),n=t._;if(t.stdin)n=String(e.stdin??"").split(`
`).filter(Boolean);else if(t.in)n=L(W(e,t.in)).split(`
`).filter(Boolean);else if(!n.length){let i=await e.term.ask("Password: ",{secret:!0});!t.noverify&&i!==await e.term.ask("Verifying - Password: ",{secret:!0})&&d(`Verify failure
`),n=[i]}let s=i=>Bn(i,re);for(let i of n){let a=t.salt??s(t[5]||t[6]?16:8);/[^./0-9A-Za-z]/.test(a)&&!/^rounds=\d+\$/.test(a)&&e.err(`Warning: this salt has unusual characters
`);let o=t[6]?Ut(i,a,void 0,!0):t[5]?Ut(i,a,void 0,!1):qn(i,a,t.apr1?"apr1":"1");e.out((t.table?`${i}	`:"")+o+`
`)}return e.sh.note("pwhash",t[6]?"sha512crypt":t[5]?"sha256crypt":"md5crypt"),0};_.kdf=async(e,r)=>{let t=N(e,"kdf",r,"keylen:=num kdfopt:=many out: binary cipher: digest: mac:"),n=t._[0]?.toUpperCase();n||d(`kdf: Use -help for summary.
`),t.keylen||d(`EVP_KDF_derive failed
`.replace("EVP_KDF_derive failed","kdf: Use -help for summary."));let s={};for(let l of t.kdfopt??[]){let c=l.indexOf(":");s[l.slice(0,c)]=l.slice(c+1)}let i=l=>s["hex"+l]!==void 0?An(s["hex"+l]):s[l]!==void 0?me(s[l]):null,a=j(s.digest??t.digest??"sha256")?.id;a||d(`EVP_KDF_derive failed
`);let o;if(n==="PBKDF2"){let l=i("pass");l||d(`EVP_KDF_derive failed
`),o=await Dt(a,l,i("salt")??new Uint8Array,+(s.iter??2048),t.keylen)}else if(n==="HKDF"){let l=i("key");l||d(`EVP_KDF_derive failed
`),o=s.mode==="EXTRACT_ONLY"?Mn(a,i("salt"),l):s.mode==="EXPAND_ONLY"?Kn(a,l,i("info")??new Uint8Array,t.keylen):Hn(a,l,i("salt"),i("info")??new Uint8Array,t.keylen)}else if(n==="SCRYPT"){let l=+(s.n??1048576),c=+(s.r??8),m=+(s.p??1);l*c*128>7e7&&d(`EVP_KDF_derive failed
(The simulation allows about 64 MB for scrypt.)
`),o=Fn(i("pass")??new Uint8Array,i("salt")??new Uint8Array,l,c,m,t.keylen)}else d(`Invalid KDF name ${t._[0]}
`.replace(/$/,""));return t.binary?R(e,t.out,o):R(e,t.out,w(ce(o).toUpperCase()+`

`)),0};_.mac=(e,r)=>{let t=N(e,"mac",r,"macopt:=many digest: in: out: binary cipher:");t._[0]?.toUpperCase()!=="HMAC"&&d(t._[0]?`Invalid MAC name ${t._[0]}
`:`mac: No MAC specified
mac: Use -help for summary.
`.replace(`mac: No MAC specified
`,""));let n=null,s=t.digest;for(let a of t.macopt??[]){let o=a.indexOf(":"),l=a.slice(0,o),c=a.slice(o+1);l==="hexkey"?n=An(c):l==="key"?n=me(c):l==="digest"&&(s=c)}(!n||!j(s??""))&&d(`EVP_MAC_Init failed
`);let i=ct(j(s).id,n,W(e,t.in));return R(e,t.out,t.binary?i:w(T(i).toUpperCase()+`
`)),0};_.asn1parse=(e,r)=>{let t=N(e,"asn1parse",r,"in: inform: i dump offset:=num length:=num strparse:=num noout out:"),n=W(e,t.in,"r"),s=ge(n).find(c=>c.der)?.der??(je(n)?null:n);s||d(`Error reading PEM file
${C("0480006C","PEM routines","get_name","no start line","crypto/pem/pem_lib.c:763","Expecting: ANY PRIVATE KEY").replace(/Expecting.*\n/,`
`)}`);let i;try{if(t.strparse!==void 0){let c=u=>u.at===t.strparse?u:u.kids.map(c).find(Boolean),m=c(O(s));m||d(`Can't parse that offset
`),s=m.num===3?m.v.slice(1):m.v}t.offset&&(s=s.slice(t.offset)),i=O(s)}catch(c){if(c instanceof $e)throw c;d(`Error in encoding
${C("0680009B","asn1 encoding routines","ASN1_get_object",c.message,"crypto/asn1/asn1_lib.c:95")}`)}if(t.out&&ue(e,t.out,s),t.noout)return 0;let a={1:"BOOLEAN",2:"INTEGER",3:"BIT STRING",4:"OCTET STRING",5:"NULL",6:"OBJECT",10:"ENUMERATED",12:"UTF8STRING",16:"SEQUENCE",17:"SET",19:"PRINTABLESTRING",20:"T61STRING",22:"IA5STRING",23:"UTCTIME",24:"GENERALIZEDTIME",30:"BMPSTRING"},o=[],l=c=>{let m=c.cls===0?a[c.num]??`<ASN1 ${c.num}>`:c.cls===2?`cont [ ${c.num} ]`:`appl [ ${c.num} ]`,u="";if(c.cls===0&&!c.cons){let f=T(c.v).toUpperCase();if(c.num===1)u=`:${c.v[0]}`;else if(c.num===2||c.num===10)u=`:${c.v[0]&128?"-"+(-le(c.v)).toString(16).toUpperCase().replace(/^(.(..)*)$/,"0$1"):f.length>2?f.replace(/^00/,""):f}`;else if(c.num===6){let y=Z(c.v);u=`:${U[y]?.[1]??y}`}else[12,19,20,22,23,24].includes(c.num)?u=`:${L(c.v)}`:c.num===4&&c.v.length&&(u=je(c.v)&&!/[^\x20-\x7e]/.test(L(c.v))?`:${L(c.v)}`:`[HEX DUMP]:${f}`)}o.push(`${String(c.at).padStart(5)}:d=${c.depth}  hl=${c.hl} l=${String(c.len).padStart(4)} ${c.cons?"cons":"prim"}: ${t.i?" ".repeat(c.depth):""}${m.padEnd(18)}${u}
`),c.kids.forEach(l)};return l(i),e.out(o.join("")),0};var Br="TLS_AES_256_GCM_SHA384 TLSv1.3 any any AESGCM(256) AEAD|TLS_CHACHA20_POLY1305_SHA256 TLSv1.3 any any CHACHA20/POLY1305(256) AEAD|TLS_AES_128_GCM_SHA256 TLSv1.3 any any AESGCM(128) AEAD|ECDHE-ECDSA-AES256-GCM-SHA384 TLSv1.2 ECDH ECDSA AESGCM(256) AEAD|ECDHE-RSA-AES256-GCM-SHA384 TLSv1.2 ECDH RSA AESGCM(256) AEAD|DHE-RSA-AES256-GCM-SHA384 TLSv1.2 DH RSA AESGCM(256) AEAD|ECDHE-ECDSA-CHACHA20-POLY1305 TLSv1.2 ECDH ECDSA CHACHA20/POLY1305(256) AEAD|ECDHE-RSA-CHACHA20-POLY1305 TLSv1.2 ECDH RSA CHACHA20/POLY1305(256) AEAD|ECDHE-ECDSA-AES128-GCM-SHA256 TLSv1.2 ECDH ECDSA AESGCM(128) AEAD|ECDHE-RSA-AES128-GCM-SHA256 TLSv1.2 ECDH RSA AESGCM(128) AEAD|ECDHE-RSA-AES256-SHA384 TLSv1.2 ECDH RSA AES(256) SHA384|ECDHE-RSA-AES128-SHA256 TLSv1.2 ECDH RSA AES(128) SHA256|AES256-GCM-SHA384 TLSv1.2 RSA RSA AESGCM(256) AEAD|AES128-GCM-SHA256 TLSv1.2 RSA RSA AESGCM(128) AEAD|AES256-SHA256 TLSv1.2 RSA RSA AES(256) SHA256|AES128-SHA256 TLSv1.2 RSA RSA AES(128) SHA256|AES256-SHA SSLv3 RSA RSA AES(256) SHA1|AES128-SHA SSLv3 RSA RSA AES(128) SHA1".split("|").map(e=>e.split(" "));_.ciphers=(e,r)=>{let t=N(e,"ciphers",r,"v V s tls1_2 tls1_3 tls1 tls1_1 psk ciphersuites: stdname"),n=Br;t.tls1_3&&(n=n.filter(i=>i[1]==="TLSv1.3")),t.tls1_2&&t.s&&(n=n.filter(i=>i[1]!=="TLSv1.3"));let s=t._[0];if(s){let i={AESGCM:/AESGCM/,ECDHE:/^ECDH$/,EECDH:/^ECDH$/,kRSA:/^RSA$/,CHACHA20:/CHACHA/,HIGH:/./,ALL:/./,DEFAULT:/./},a=(m,u)=>u.split("+").every(f=>m[0]===f||m[0].split("-").includes(f)||(f==="kRSA"?m[2]==="RSA":f==="aRSA"?m[3]==="RSA":m.slice(1).some(y=>i[f]?.test(y)))),o=s.split(/[:,]/).filter(m=>m&&!/^[!-]/.test(m)),l=s.split(/[:,]/).filter(m=>/^[!-]/.test(m)).map(m=>m.slice(1)),c=n.filter(m=>m[1]==="TLSv1.3"||o.some(u=>a(m,u))&&!l.some(u=>a(m,u)));!c.some(m=>m[1]!=="TLSv1.3")&&!t.tls1_3&&d(`Error in cipher list
${C("0A0000B9","SSL routines","SSL_CTX_set_cipher_list","no cipher match","ssl/ssl_lib.c:2760")}`),n=c}return e.out(t.v||t.V?n.map(i=>`${i[0].padEnd(30)} ${i[1].padEnd(7)} Kx=${i[2].padEnd(8)} Au=${i[3].padEnd(5)} Enc=${i[4].padEnd(22)} Mac=${i[5]}
`).join(""):n.map(i=>i[0]).join(":")+`
`),0};_.speed=async(e,r)=>{let t=N(e,"speed",r,"seconds:=num bytes:=num evp: elapsed multi:=num"),n=t.evp?[t.evp]:t._.length?t._:["sha256"],s=Math.min(t.bytes??1024,16384),i=.4,a=[];for(let o of n){let l=j(o),c=wt(o);if(/^rsa(\d+)?$/.test(o)||/^ecdsa|^ed25519/.test(o)){let g=/^rsa/.test(o)?await Ke(+(/\d+/.exec(o)?.[0]??2048)):o==="ed25519"?dt():He(Zn["P-256"]),A=re(32),h=de(g,"sha256",A),k=H=>{let x=0,X=performance.now();for(;performance.now()-X<300;)H(),x++;return x/(performance.now()-X)*1e3},$=k(()=>de(g,"sha256",A)),S=k(()=>De(Re(g),"sha256",A,h));a.push(`${o.padEnd(12)} sign/s ${$.toFixed(1).padStart(10)}   verify/s ${S.toFixed(1).padStart(10)}`),await e.wait(1);continue}!l&&!c&&d(`speed: Unknown algorithm ${o}
`);let m=re(s),u=re(c?c.bits/8:32),f=re(16),y=0,b=performance.now();for(;performance.now()-b<i*1e3;)c?c.mode==="chacha"?Sr(u,f,m):jt(c.mode,"enc",u,f,m,{pad:!1}):l.fn(m),y++;let p=(performance.now()-b)/1e3;e.err(`Doing ${o} for ${i}s on ${s} size blocks: ${y} ${o}'s in ${p.toFixed(2)}s
`),a.push(`${o.padEnd(12)} ${(y*s/p/1e3).toFixed(2)}k`),await e.wait(1)}return e.out(`version: 3.0.13
The 'numbers' are in 1000s of bytes per second processed.
${"type".padEnd(12)} ${s} bytes
${a.join(`
`)}
(Measured in your browser, in JavaScript. A real openssl uses special instructions of the processor and is much faster.)
`),0};function Tt(e){let r={default:[]},t="default";e.replace(/\\\r?\n/g,"").split(`
`).forEach((i,a)=>{if(i=i.replace(/^\s*[;#].*$/,"").replace(/\s#.*$/,"").trim(),!i)return;let o;if(o=/^\[\s*(.*?)\s*\]$/.exec(i)){t=o[1],r[t]??=[];return}if(o=/^([^=]+?)\s*=\s*(.*)$/.exec(i)){r[t].push([o[1].trim(),o[2].trim().replace(/^"(.*)"$/,"$1")]);return}/^\.include/.test(i)||d(`Error loading the config file
${C("07000065","configuration file routines","def_load_bio","missing equal sign","crypto/conf/conf_def.c:513",`HERE-->${i}<--HERE:line ${a+1}`)}`)});let s=(i,a)=>((r[i]??[]).findLast(([l])=>l===a)?.[1]??(i!=="default"?r.default.findLast(([l])=>l===a)?.[1]:void 0))?.replace(/\$\{?(?:(\w+)::)?(\w+)\}?/g,(l,c,m)=>s(c??i,m)??l);return{S:r,get:s,sec:i=>(r[i]??null)?.map(([a])=>a).map((a,o)=>[a,r[i][o][1].replace(/\$\{?(?:(\w+)::)?(\w+)\}?/g,(l,c,m)=>s(c??i,m)??l)])??null}}var Pt=(e,r,t,n)=>{let s=[];for(let[i,a]of e){let o;try{o=we(i,a,{...t,section:r?.sec})}catch(l){if(!(l instanceof G)&&!(l instanceof RangeError))throw l;let[c,m=""]=l.message.split(`
`),u=a.split(",").map(f=>f.trim());d(`Error checking extension section ${n}
${C("11000075","X509 V3 routines",i==="subjectAltName"?"v2i_GENERAL_NAME_ex":"X509V3_EXT_nconf",c,"crypto/x509/v3_conf.c:48",m||u[0])}${C("11000080","X509 V3 routines","X509V3_EXT_nconf_int","error in extension","crypto/x509/v3_conf.c:48",`section=${n}, name=${i}, value=${a}`)}`)}o&&s.push(o)}return s},Vr=[["countryName","C","Country Name (2 letter code)","AU"],["stateOrProvinceName","ST","State or Province Name (full name)","Some-State"],["localityName","L","Locality Name (eg, city)",""],["organizationName","O","Organization Name (eg, company)","Internet Widgits Pty Ltd"],["organizationalUnitName","OU","Organizational Unit Name (eg, section)",""],["commonName","CN","Common Name (e.g. server FQDN or YOUR name)",""],["emailAddress","emailAddress","Email Address",""]];async function Wr(e,r){e.err(`You are about to be asked to enter information that will be incorporated
into your certificate request.
What you are about to enter is what is called a Distinguished Name or a DN.
There are quite a few fields but you can leave some blank
For some fields there will be a default value,
If you enter '.', the field will be left blank.
-----
`);let t=[];for(let[,n,s,i]of Vr){let a;for(;;){if(a=(await e.term.ask(`${s} [${i}]:`)).trim(),n==="C"&&a&&a!=="."&&a.length!==2){e.err(`string is too ${a.length<2?"short":"long"}, it needs to be ${a.length<2?"at least":"no more than"} 2 bytes long
`);continue}break}a!=="."&&(a||i)&&t.push([n,a||i])}return r&&(e.err(`
Please enter the following 'extra' attributes
to be sent with your certificate request
`),await e.term.ask("A challenge password []:"),await e.term.ask("An optional company name []:")),t.length||d(`error, no objects specified in config file
Error making certificate request
`),t}var et=(e,r,t)=>{let n=dr(r);if(n||d(`${t}: subject name is expected to be in the format /type0=value0/type1=value1/type2=... where characters may be escaped by \\. This name is not in that format: '${r}'
`),n.bad){n.why==="eq"&&d(`${t}: Missing '=' after RDN type string '${n.bad}' in subject name string
`),n.why==="len"&&d(`${t}: Error adding subject name attribute "/C=${n.bad}"
${C("06800097","asn1 encoding routines","ASN1_mbstring_ncopy","string too long","crypto/asn1/a_mbstr.c:106","maxsize=2")}`);let s=r.split("/").filter(i=>i&&!i.startsWith(n.bad+"="));return e.err(`${t} warning: Skipping unknown subject name attribute "${n.bad}"
`),s.length?et(e,"/"+s.join("/"),t):[]}for(let s of n.skip??[])e.err(`${t} warning: No value provided for subject name attribute "${s}", skipped
`);return n},zr=async(e,r,t)=>{let[n,s]=r.split(":"),i=n.toLowerCase(),a=Object.fromEntries((t.pkeyopt??[]).map(o=>o.split(":")));if(i==="rsa"){let o=+(s??a.rsa_keygen_bits??2048);return o>=512&&o<=4096||d(`req: Error generating key
`),await Er(e,o),Ke(o)}if(i==="ec"){let o=pt(a.ec_paramgen_curve??"");return o||d(`Error generating EC key
${a.ec_paramgen_curve?"":`req: name the curve with -pkeyopt ec_paramgen_curve:P-256
`.slice(0,0)}`),He(o)}if(i==="ed25519")return dt();d(`req: Unknown algorithm ${n}
`)},tt=e=>Math.floor(e.sh.now()/1e3)*1e3,Nt=864e5;_.req=async(e,r)=>{let t=N(e,"req",r,"new x509 key: newkey: keyout: out: in: subj: days:=num noenc nodes config: extensions: reqexts: addext:=many text noout verify subject pubkey pkeyopt:=many passin: passout: sigopt:=many batch set_serial: section: utf8 CA: CAkey: copy_extensions: outform: inform: modulus",{other:kn}),n=t.config?Tt(L(W(e,t.config,"r"))):null;if(!(t.new||t.x509&&!t.in||t.newkey)){let b=vn(e,t.in),p="",g=0;if(t.verify){let A=xe(b.key,b.alg,b.tbs,b.sig);e.err(`Certificate request self-signature ${A?"verify OK":"verify failure"}
`),g=A?0:1}return t.subject&&(p+=`subject=${V(b.subject)}
`),t.pubkey&&(p+=Ve(b.key)),t.text&&(p+=dn(b)),t.noout||(p+=on(b.der)),R(e,t.out,w(p)),g}let i;if(t.newkey||!t.key){i=await zr(e,t.newkey??"rsa:2048",t);let b=t.noenc||t.nodes?null:await K(e,t.passout)??await gn(e,"Enter PEM pass phrase:"),p=t.keyout??"privkey.pem";ue(e,p,w(b===null?yt(i):bt(i,b)),{mode:384}),e.err(`-----
`)}else i=await ee(e,t.key,"priv",await K(e,t.passin));i.type==="x25519"&&d(`Error making certificate request
`);let a,o=n?.get("req","distinguished_name");t.subj!==void 0?a=et(e,t.subj,"req"):n&&n.get("req","prompt")==="no"?a=(n.sec(o)??d(`unable to find distinguished_name in config
`)).map(([b,p])=>[U[I(b.replace(/^\d+\./,""))]?.[0]??d(`Error making certificate request
${C("06800098","asn1 encoding routines","X509_NAME_ENTRY_create_by_txt","invalid field name","crypto/x509/x509name.c:224",`name=${b}`)}`),p]):a=await Wr(e,!t.x509);let l=t.md??(n&&j(n.get("req","default_md")??"")?.id)??"sha256",c=$n(t.sigopt),m=(t.addext??[]).map(b=>{let p=b.indexOf("=");return p<0&&d(`req: Error loading the extension "${b}"
`.replace("loading the extension","parsing -addext")),[b.slice(0,p).trim(),b.slice(p+1).trim()]});if(t.x509){let b=t.CA?fe(e,t.CA)[0]:null,p=b?await ee(e,t.CAkey??t.CA,"priv"):i,g={key:i,issuerKey:p,issuer:b?b.subjectDer:Ee(a)},A=t.extensions??n?.get("req","x509_extensions"),h=A?n?.sec(A)??d(`Error loading extension section ${A}
`):n?[]:[["subjectKeyIdentifier","hash"],["authorityKeyIdentifier","keyid:always,issuer"],["basicConstraints","critical,CA:true"]],k=new Set(m.map(([S])=>S));h=[...h.filter(([S])=>!k.has(S)),...m];let $=At({serial:t.set_serial?BigInt(t.set_serial):Qe(),issuer:b?b.subject:a,subject:a,notBefore:tt(e),notAfter:tt(e)+(t.days??30)*Nt,key:i,signer:p,hash:l,pss:c.pad==="pss",exts:Pt(h,n,g,A??"default")});return R(e,t.out,t.noout?w(t.text?Je(ke($)):""):w((t.text?Je(ke($)):"")+Ct($))),e.sh.note("cert.made",Ye(a)),0}let u=t.reqexts??t.extensions??n?.get("req","req_extensions"),f=[...u?n?.sec(u)??d(`Error loading request extension section ${u}
`):[],...m],y=yr({subject:a,key:i,hash:l,pss:c.pad==="pss",exts:Pt(f,n,{key:i},u??"default")});return R(e,t.out,w((t.text?dn(an(y)):"")+(t.noout?"":on(y)))),t.verify&&e.err(`Certificate request self-signature verify OK
`),e.sh.note("csr.made",Ye(a)),0};var Yr=e=>{let r=Q(e,"extendedKeyUsage"),t=Q(e,"basicConstraints"),n=Q(e,"keyUsage"),s=t?.ca||!t&&e.version===1,i=(l,c)=>`${l} : ${c?"Yes":"No"}
`,a=l=>!r||r.includes(l),o=!n||n.includes("digitalSignature");return`Certificate purposes:
`+i("SSL client",a("clientAuth")&&o)+i("SSL client CA",s&&a("clientAuth"))+i("SSL server",a("serverAuth"))+i("SSL server CA",s&&a("serverAuth"))+i("Netscape SSL server",a("serverAuth"))+i("Netscape SSL server CA",s&&a("serverAuth"))+i("S/MIME signing",a("emailProtection")&&o)+i("S/MIME signing CA",s&&a("emailProtection"))+i("S/MIME encryption",a("emailProtection"))+i("S/MIME encryption CA",s&&a("emailProtection"))+i("CRL signing",!n||n.includes("cRLSign"))+i("CRL signing CA",s)+i("Any Purpose",!0)+i("Any Purpose CA",!0)+i("OCSP helper",!0)+i("OCSP helper CA",s)+i("Time Stamp signing",!!r?.includes("timeStamping"))+i("Time Stamp signing CA",s)},mn=e=>Qr(e),Qr=e=>{let r=_e(O(e)),t=oe(...O(e).kids.map(s=>Fe(...s.kids.map(i=>E(i.kids[0].raw,ft(mt(i.kids[1]).trim().replace(/\s+/g," ").toLowerCase())))))),n=Y.sha1.fn(t);return((n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0).toString(16).padStart(8,"0")};_.x509=async(e,r)=>{let t=[],n=N(e,"x509",r,"in: out: req CA: CAkey: CAcreateserial CAserial: days:=num extfile: extensions: copy_extensions: signkey: key: set_serial: noout text subject issuer dates startdate enddate serial fingerprint ext: pubkey checkend:=num checkhost: checkip: checkemail: hash subject_hash issuer_hash modulus purpose email outform: inform: passin: sigopt:=many nameopt: certopt: new force_pubkey: subj: trustout clrext preserve_dates",{other:kn});for(let o of r){let l=o.replace(/^--?/,"");o[0]==="-"&&!t.includes(l)&&t.push(l)}let s,i="";if(n.req||n.new){let o=n.new?{subject:et(e,n.subj??"/CN=new","x509"),key:await ee(e,n.key??n.signkey??n.force_pubkey,"priv"),exts:[]}:vn(e,n.in);!n.new&&!xe(o.key,o.alg,o.tbs,o.sig)&&d(`Certificate request self-signature did not match the contents
`);let l=n.extfile?Tt(L(W(e,n.extfile,"r"))):null;n.new||e.err(`Certificate request self-signature ok
subject=${V(o.subject)}
`);let c=n.signkey??n.key;!n.CA&&!c&&d(`We need a private key to sign with
`);let m=await ee(e,c??n.CAkey??n.CA,"priv",await K(e,n.passin),c?"private key":"CA private key"),u=n.CA?fe(e,n.CA,"CA certificate")[0]:null;u&&Ie(Re(m))!==Ie(u.key)&&d(`CA certificate and CA private key do not match
${C("05800074","x509 certificate routines","X509_check_private_key","key values mismatch","crypto/x509/x509_cmp.c:408")}`);let f=n.set_serial?BigInt(n.set_serial):null;if(f===null&&u){let k=n.CAserial??n.CA.replace(/\.[^./]*$/,"")+".srl",$=e.vfs.tryGet(e.abs(k),{who:e.who});$?f=BigInt("0x"+$.data.trim())+1n:n.CAcreateserial||!n.CAserial?f=Qe():d(`x509: Error opening serial file ${k}
`),($||n.CAcreateserial)&&ue(e,k,w(f.toString(16).toUpperCase().replace(/^(.(..)*)$/,"0$1")+`
`))}let y=n.subj?et(e,n.subj,"x509"):o.subject,b={key:o.key,issuerKey:m,issuer:u?u.subjectDer:Ee(y),serial:u?.serial},p=n.extensions??l?.get("default","extensions")??"default",g=l?l.sec(p)??d(`Error checking extension section ${p}
`):[],A=["copy","copyall"].includes(n.copy_extensions)?o.exts:[],h=Pt(g,l,b,p);if(h=[...A.filter(k=>n.copy_extensions==="copy"||!h.some($=>$.oid===k.oid)).filter(k=>!h.some($=>$.oid===k.oid)),...h],h.length){let k=$=>h.some(S=>S.name===$);k("subjectKeyIdentifier")||h.push(we("subjectKeyIdentifier","hash",b)),!k("authorityKeyIdentifier")&&u&&h.push(we("authorityKeyIdentifier","keyid",b))}s=ke(At({serial:f??Qe(),issuer:u?u.subject:y,subject:y,notBefore:tt(e),notAfter:tt(e)+(n.days??30)*Nt,key:o.key,signer:m,hash:n.md??"sha256",pss:$n(n.sigopt).pad==="pss",exts:h})),e.sh.note("cert.made",Ye(y))}else s=fe(e,n.in)[0];let a=0;for(let o of t){let l={subject:()=>`subject=${V(s.subject)}
`,issuer:()=>`issuer=${V(s.issuer)}
`,dates:()=>`notBefore=${B(s.notBefore)}
notAfter=${B(s.notAfter)}
`,startdate:()=>`notBefore=${B(s.notBefore)}
`,enddate:()=>`notAfter=${B(s.notAfter)}
`,serial:()=>`serial=${Et(s.serialBytes)}
`,fingerprint:()=>{let c=n.md??"sha1";return`${{sha256:"sha256",sha1:"SHA1",md5:"MD5"}[c]??c} Fingerprint=${$r(s,c)}
`},ext:()=>{let c=n.ext.split(",").map(u=>u.trim()),m=s.exts.filter(u=>c.includes(u.name));return m.length?m.map(u=>`${U[u.oid]?.[1]??u.oid}: ${u.critical?"critical":""}
${rn(u,4)}
`).join(""):`No extensions in certificate
`},pubkey:()=>Ve(s.key),checkend:()=>{let c=s.notAfter<e.sh.now()+n.checkend*1e3;return c&&(a=1),`Certificate will ${c?"":"not "}expire
`},checkhost:()=>`Hostname ${n.checkhost} does ${xt(s,n.checkhost)?"":"NOT "}match certificate
`,checkip:()=>`IP ${n.checkip} does ${xt(s,n.checkip)?"":"NOT "}match certificate
`,checkemail:()=>`Email ${n.checkemail} does ${_t(s).includes("email:"+n.checkemail)?"":"NOT "}match certificate
`,hash:()=>mn(s.subjectDer)+`
`,subject_hash:()=>mn(s.subjectDer)+`
`,issuer_hash:()=>mn(s.issuerDer)+`
`,modulus:()=>`Modulus=${s.key.type==="rsa"?s.key.n.toString(16).toUpperCase():"No modulus for this public key type"}
`,purpose:()=>Yr(s),email:()=>_t(s).filter(c=>c.startsWith("email:")).map(c=>c.slice(6)+`
`).join(""),text:()=>Je(s)}[o];l&&(i+=l())}return n.in&&n.in!=="-"&&e.sh.note("cert.read",e.abs(n.in)),n.outform?.toUpperCase()==="DER"&&!n.noout?(i&&e.out(i),R(e,n.out,s.der),a):(R(e,n.out,w(i+(n.noout?"":Ct(s.der)))),a)};var Jr=e=>{let r=e.tryGet("/etc/ssl/certs/ca-certificates.crt")?.data??"";return Ht(r).map(t=>{try{return ke(t.der)}catch{return null}}).filter(Boolean)};_.verify=async(e,r)=>{let t=N(e,"verify",r,"CAfile: CApath: untrusted:=many trusted:=many partial_chain crl_check crl_check_all CRLfile: verify_hostname: verify_ip: show_chain verbose x509_strict attime:=num purpose: no-CAfile no-CApath auth_level:=num check_ss_sig nameopt: no_check_time"),n=u=>{try{return ge(Ae(e,u))}catch(f){if(!(f instanceof ae))throw f;d(`Error loading file ${u}
${Ar(u,"r")}${C("05880002","x509 certificate routines","X509_load_cert_crl_file_ex","system lib","crypto/x509/by_file.c:228")}`)}},s=u=>n(u).filter(f=>f.label!=="X509 CRL").map(f=>{try{return ke(f.der)}catch{return null}}).filter(Boolean),i=[...t.CAfile?s(t.CAfile):[],...(t.trusted??[]).flatMap(s),...t["no-CAfile"]||t.trusted?[]:Jr(e.vfs)];t.CAfile&&!s(t.CAfile).length&&d(`Error loading file ${t.CAfile}
${C("05800088","x509 certificate routines","X509_load_cert_crl_file_ex","no certificate or crl found","crypto/x509/by_file.c:251")}`);let a=(t.untrusted??[]).flatMap(s),o=[t.CRLfile,t.CAfile].filter(Boolean).flatMap(u=>n(u).filter(f=>f.label==="X509 CRL").map(f=>cn(f.der))),l=t.attime?t.attime*1e3:e.sh.now(),c=0,m={sslserver:"serverAuth",sslclient:"clientAuth",any:void 0};for(let u of t._.length?t._:[void 0]){let f;try{f=fe(e,u,"certificate file")}catch(p){if(!(p instanceof $e))throw p;e.err(p.message),c=2;continue}let y=u??"stdin",b=kr(f[0],{untrusted:a,trusted:i,now:l,host:t.verify_hostname??t.verify_ip,purpose:m[t.purpose],crls:o,crlCheck:t.crl_check||t.crl_check_all,crlAll:t.crl_check_all,partial:t.partial_chain});if(b.ok)e.out(`${y}: OK
`),e.sh.note("verified",u?e.abs(u):"stdin"),t.show_chain&&e.out(`Chain:
`+b.chain.map((p,g)=>`depth=${g}: ${V(p.subject)}${i.some(A=>In(A.der,p.der))?"":" (untrusted)"}
`).join(""));else{c=2;for(let p of b.errors)e.err(`${V(p.cert.subject)}
error ${p.code} at ${p.depth} depth lookup: ${p.text}
`);e.err(`error ${y}: verification failed
`),e.sh.note("verify.failed",b.errors[0].code)}}return c};_.crl=async(e,r)=>{let t=N(e,"crl",r,"in: out: noout text issuer lastupdate nextupdate hash fingerprint crlnumber CAfile: inform: outform: verify"),n=Gr(e,t.in),s="";if(t.CAfile){let i=fe(e,t.CAfile)[0];e.err(xe(i.key,n.alg,n.tbs,n.sig)?`verify OK
`:`verify failure
`)}return t.issuer&&(s+=`issuer=${V(n.issuer)}
`),t.lastupdate&&(s+=`lastUpdate=${B(n.last)}
`),t.nextupdate&&(s+=`nextUpdate=${B(n.next)}
`),t.crlnumber&&(s+=`crlNumber=0x${(Q(n,"crlNumber")?le(Q(n,"crlNumber").v):0n).toString(16).toUpperCase().replace(/^(.(..)*)$/,"0$1")}
`),t.text&&(s+=gr(n)),R(e,t.out,w(s+(t.noout?"":he("X509 CRL",n.der)))),0};_.ca=async(e,r)=>{let t=N(e,"ca",r,"config: name: in: out: batch notext days:=num revoke: crl_reason: gencrl crldays:=num updatedb status: extensions: extfile: policy: subj: cert: keyfile: passin: outdir: selfsign create_serial startdate: enddate: md: infiles"),n=t.config??"/usr/lib/ssl/openssl.cnf",s;t.config&&(s=Tt(L(W(e,t.config,"r")))),e.err(`Using configuration from ${n}
`),s||d(`Could not open file or uri for loading CA private key from ./demoCA/private/cakey.pem
${hn("./demoCA/private/cakey.pem",{message:"No such file or directory"})}`);let i=t.name??s.get("ca","default_ca");i||d(`variable lookup failed for ca::default_ca
`);let a=v=>s.get(i,v),o=v=>a(v)??d(`variable lookup failed for ${i}::${v}
`),l=o("database"),c;try{c=L(Ae(e,l)).split(`
`).filter(Boolean).map(v=>v.split("	"))}catch(v){if(!(v instanceof ae))throw v;d(`${C("80000002","system library","BIO_new_file",v.message,"crypto/bio/bss_file.c:67",`calling fopen(${l}, r)`)}`)}let m=()=>ue(e,l,w(c.map(v=>v.join("	")+`
`).join(""))),u=v=>L(O(be(v)).v),f=v=>"/"+v.map(([P,D])=>`${P}=${D}`).join("/"),y=tt(e);if(t.status!==void 0){let v=c.find(P=>P[3]===t.status.toUpperCase());return v?(e.err(`${v[3]}=${{V:"Valid",R:"Revoked",E:"Expired"}[v[0]]} (${v[0]})
`),0):(e.err(`Serial ${t.status} not present in db.
`),1)}if(t.updatedb){for(let v of c)v[0]==="V"&&pe(O(v[1].length>13?Ne(24,v[1]):Ne(23,v[1])))<y&&(v[0]="E",e.err(`${v[3]}=Expired
`));return m(),0}if(t.revoke){let v=fe(e,t.revoke)[0],P=Et(v.serialBytes),D=c.find(se=>se[3]===P);D?.[0]==="R"&&d(`ERROR:Already revoked, serial number ${P}
`),D?.[0]==="E"&&d(`ERROR:Already expired, serial number ${P}
`.replace("expired","expired")),D||(e.err(`Adding Entry with serial number ${P} to DB for ${f(v.subject)}
`),D=["V",u(v.notAfter),"",P,"unknown",f(v.subject)],c.push(D));let te="";if(t.crl_reason){let se=St.findIndex(ne=>ne.toLowerCase()===t.crl_reason.toLowerCase());se<0&&d(`Unknown CRL reason ${t.crl_reason}
Error in revocation arguments
`),te=","+St[se]}return D[0]="R",D[2]=u(y)+te,e.err(`Revoking Certificate ${P}.
`),m(),e.err(`Database updated
`),e.sh.note("revoked",P),0}let b=t.cert??o("certificate"),p=await ee(e,t.keyfile??o("private_key"),"priv",await K(e,t.passin),"CA private key"),g=fe(e,b,"CA certificate")[0];Ie(Re(p))!==Ie(g.key)&&d(`CA certificate and CA private key do not match
`);let A=t.md??a("default_md")??"sha256",h=(v,P)=>{let D=e.vfs.tryGet(e.abs(v),{who:e.who});return D?BigInt("0x"+(D.data.trim()||"0")):P},k=v=>v.toString(16).toUpperCase().replace(/^(.(..)*)$/,"0$1");if(t.gencrl){let v=a("crlnumber"),P=v?h(v,1n):1n,D=t.crldays??+(a("default_crl_days")??0);D||d(`cannot lookup how long until the next CRL is issued
`);let te=c.filter(ne=>ne[0]==="R").map(ne=>{let[Rr,Tr]=ne[2].split(","),Pn=St.indexOf(Tr);return{serial:BigInt("0x"+ne[3]),at:pe(O(Ne(23,Rr))),reason:Pn>0?Pn:void 0}}),se=br({issuer:g.subject,signer:p,hash:j(A)?.id??"sha256",last:y,next:y+D*Nt,revoked:te,number:P});return v&&ue(e,v,w(k(P+1n)+`
`)),R(e,t.out,w(he("X509 CRL",se))),e.sh.note("crl.made"),0}let $=t.in??t._[0];if(!$)return 0;let S=vn(e,$);e.err(`Check that the request matches the signature
`),xe(S.key,S.alg,S.tbs,S.sig)||d(`Signature did not match the certificate request
`),e.err(`Signature ok
The Subject's Distinguished Name is as follows
`);let H=t.subj?et(e,t.subj,"ca"):S.subject;for(let[v,P]of H)e.err(`${(U[I(v)]?.[1]??v).padEnd(22)}:${v==="C"?"PRINTABLE":"ASN.1 12"}:'${P}'
`);let x=t.policy??o("policy"),X=s.sec(x)??d(`unable to find '${x}'
`),J=[];for(let[v,P]of X){let D=U[I(v)]?.[0],te=H.find(([ne])=>ne===D)?.[1],se=g.subject.find(([ne])=>ne===D)?.[1];P==="match"&&te!==se&&d(`The ${v} field is different between
CA certificate (${se}) and the request (${te})
`),P==="supplied"&&!te&&d(`The ${v} field needed to be supplied and was missing
`),te&&J.push([D,te])}let z=o("serial"),nt=h(z,null)??(t.create_serial?Qe():d(`${z}: No such file or directory
error while loading serial number
`)),rt=(a("unique_subject")??"yes")!=="no"&&c.find(v=>v[0]==="V"&&v[5]===f(J));rt&&d(`ERROR:There is already a certificate for ${f(J)}
The matching entry has the following details
Type          :Valid
Expires on    :${rt[1]}
Serial Number :${rt[3]}
File name     :unknown
Subject Name  :${rt[5]}
`);let Lt=t.extfile?Tt(L(W(e,t.extfile,"r"))):s,it=t.extensions??(t.extfile?Lt.get("default","extensions")??"default":a("x509_extensions")),It={key:S.key,issuerKey:p,issuer:g.subjectDer,serial:g.serial},xr=it?Lt.sec(it)??d(`Error Loading extension section ${it}
`):[],ie=Pt(xr,Lt,It,it??"default"),wr=a("copy_extensions");["copy","copyall"].includes(wr)&&(ie=[...ie,...S.exts.filter(v=>!ie.some(P=>P.oid===v.oid))]),ie.length&&(ie.some(v=>v.name==="subjectKeyIdentifier")||ie.push(we("subjectKeyIdentifier","hash",It)),ie.some(v=>v.name==="authorityKeyIdentifier")||ie.push(we("authorityKeyIdentifier","keyid",It)));let xn=t.days??+(a("default_days")??30),st=ke(At({serial:nt,issuer:g.subject,subject:J,notBefore:y,notAfter:y+xn*Nt,key:S.key,signer:p,hash:j(A)?.id??"sha256",exts:ie}));e.err(`Certificate is to be certified until ${B(st.notAfter)} (${xn} days)
`);let wn=async v=>t.batch||/^y/i.test(await e.term.ask(v));if(!await wn("Sign the certificate? [y/n]:"))return e.err(`CERTIFICATE WILL NOT BE CERTIFIED
`),0;if(!await wn(`

1 out of 1 certificate requests certified, commit? [y/n]`))return e.err(`CERTIFICATION CANCELED
`),0;t.batch&&e.err(`
`),e.err(`Write out database with 1 new entries
`),c.push(["V",u(st.notAfter),"",k(nt),"unknown",f(J)]),m(),ue(e,z,w(k(nt+1n)+`
`));let Rn=w((t.notext?"":Je(st))+Ct(st.der)),Tn=t.outdir??a("new_certs_dir");return Tn&&ue(e,`${Tn}/${k(nt)}.pem`,Rn),R(e,t.out,Rn),e.err(`Database updated
`),e.sh.note("cert.made",Ye(J)),0};var En="asn1parse ca ciphers cmp cms crl crl2pkcs7 dgst dhparam dsa dsaparam ec ecparam enc engine errstr fipsinstall gendsa genpkey genrsa help info kdf list mac nseq ocsp passwd pkcs12 pkcs7 pkcs8 pkey pkeyparam pkeyutl prime rand rehash req rsa rsautl s_client s_server s_time sess_id smime speed spkac srp storeutl ts verify version x509".split(" "),_n="blake2b512 md5 sha1 sha224 sha256 sha3-224 sha3-256 sha3-384 sha3-512 sha384 sha512 shake128 shake256".split(" "),_r=Object.keys(Ce).filter(e=>/cbc|ecb/.test(e)).concat("base64").sort(),Xe=e=>e.map((r,t)=>r.padEnd(18)+(t%4===3?`
`:"")).join("").replace(/\n?$/,`
`)+`
`;_.help=e=>(e.err(`help:

Standard commands
${Xe(En)}Message Digest commands (see the \`dgst' command for more details)
${Xe(_n)}Cipher commands (see the \`enc' command for more details)
${Xe(_r)}`),0);_.list=(e,r)=>{let t=N(e,"list",r,"commands digest-commands digest-algorithms cipher-commands cipher-algorithms standard-commands public-key-algorithms kdf-algorithms providers 1");return t["digest-commands"]?e.out(Xe(_n)):t["digest-algorithms"]?e.out(Object.values(Y).map(n=>`  ${n.ossl}
`).join("")):t["cipher-commands"]?e.out(Xe(_r)):t["cipher-algorithms"]?e.out(Object.keys(Ce).map(n=>`  ${n.toUpperCase()}
`).join("")):t["public-key-algorithms"]?e.out(`  RSA
  EC
  X25519
  ED25519
`):t["kdf-algorithms"]?e.out(`  HKDF
  PBKDF2
  SCRYPT
`):t.providers?e.out(`Providers:
  default
    name: OpenSSL Default Provider
    version: 3.0.13
    status: active
`):e.out(Xe(En)),0};var Zr={};async function $i(e){let[r,...t]=e.args;if(r===void 0||r==="help"||r==="-help"||r==="--help")return _.help(e);e.sh.note("openssl",r);try{let n=_[r]??Zr[r];return n?await n(e,t):j(r)&&_n.includes(r)?await _.dgst(e,t,r):r==="shake128"||r==="shake256"?await _.dgst(e,t,r):wt(r)||r==="base64"?await _.enc(e,t,r):(/^aes-\d+-gcm$|^chacha20-poly1305$/.test(r)&&d(`enc: AEAD ciphers not supported
enc: Use -help for summary.
`),En.includes(r)?(e.err(`openssl ${r}: this is a real command, but it is not part of this simulation.
`),1):(e.err(`Invalid command '${r}'; type "help" for a list.
`),1))}catch(n){if(n instanceof $e)return n.message&&e.err(n.message),n.code;if(n instanceof ae)return e.err(`${n.path??""}: ${n.message}
`),1;throw n}}export{Ee as a,V as b,Ye as c,dr as d,we as e,rn as f,Q as g,Qe as h,At as i,ke as j,Ct as k,yr as l,an as m,on as n,St as o,br as p,cn as q,B as r,ve as s,Et as t,Ue as u,Je as v,dn as w,_t as x,xt as y,vr as z,We as A,Dr as B,kr as C,$r as D,ai as E,Xr as F,$e as G,C as H,Ae as I,ue as J,ee as K,ki as L,wt as M,Kr as N,yn as O,Fr as P,Tt as Q,Jr as R,Zr as S,$i as T};
