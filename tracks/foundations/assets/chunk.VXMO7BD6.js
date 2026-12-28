import{qa as lt,sa as L,ta as K}from"./chunk.WSGCIW3H.js";import{b as nt,c as rt,d as H,e as D,g as st,h as ot,j as it,k as at,l as G}from"./chunk.UJ4UMGSO.js";import{A as C,B as V,C as R,D as _,E as U,F as Q,G as X,H as J,I as tt,L as et,b as k,c as I,d as Y,e as M,f as v,g as T,h as N,k as P,l as B,m as F,n as j,r as O,s as Z}from"./chunk.FYLLQ7DS.js";import{c as W}from"./chunk.7VWWQZ3U.js";import{m as A,n as x}from"./chunk.5UZCBAMX.js";import{a as E,g as z}from"./chunk.YTAGD7NL.js";var w={...W},Kt=t=>w[t],q=(t,e)=>{e.length&&t.out(Y(e)?I(e):C(e))},b=(t,e)=>e===void 0||e==="-"?R(t.stdin??""):L(t,e),ht=(t,e,s)=>{let n=0;for(let r of e)try{s(b(t,r),r)}catch(o){if(!(o instanceof E))throw o;t.err(`${t.name}: ${r}: ${o.message}
`),n=1}return n},$={},ft=t=>V(t.stdin??"")||t.args.some(e=>e[0]!=="-"&&t.vfs.tryGet(t.abs(e),{who:t.who})?.bin),ct=t=>e=>{if(!ft(e))return w[t](e);let s="",n=w[t]({...e,tty:e.tty,out:o=>{s+=o},input:e.input,sh:e.sh}),r=o=>(s&&e.out(C(s)),o);return n?.then?n.then(r):r(n)};for(let t of["cat","head","tail","tr","cut","tac","rev"])w[t]&&($[t]=ct(t));$.tee=t=>w.tee(t);$.wc=t=>{let e=t.args.filter(l=>l[0]!=="-"),s=t.args.filter(l=>l[0]==="-").join("");if(!ft(t)||e.length>1)return w.wc(t);let n=b(t,e[0]),r=B(n),o=[/l|^$/.test(s)?(r.match(/\n/g)??[]).length:null,/w|^$/.test(s)?r.split(/[\s\0]+/).filter(Boolean).length:null,/c|^$/.test(s)?n.length:null].filter(l=>l!==null);return t.out(`${o.length>1?o.map(l=>String(l).padStart(4)).join(""):o[0]}${e[0]?" "+e[0]:""}
`),0};$.printf=t=>{if(!/\\x|\\[0-7]/.test(t.args[0]??""))return w.printf(t);let e="",s=w.printf({...t,out:n=>{e+=n}});return t.out(/[^\x00-\xff]/.test(e)?e:C(e)),s};$.echo=t=>{if(!/^-\w*e/.test(t.args[0]??"")||!/\\x|\\0/.test(t.args.join(" ")))return w.echo(t);let e="",s=w.echo({...t,out:n=>{e+=n}});return t.out(/[^\x00-\xff]/.test(e)?e:C(e)),s};var pt=(t,e)=>e?t.replace(new RegExp(`.{${e}}(?!$)`,"g"),`$&
`):t,ut=(t,e,s)=>n=>{let[r,o]=x(n,"dw:i",{decode:"d","wrap:":"w","ignore-garbage":"i"});if(o.length>1)throw new A(`${n.name}: extra operand '${o[1]}'
Try '${n.name} --help' for more information.`);let l=r.w===void 0?76:+r.w;if(!(l>=0))throw new A(`${n.name}: invalid wrap size: '${r.w}'`);let a;try{a=b(n,o[0])}catch(p){if(!(p instanceof E))throw p;return n.err(`${n.name}: ${o[0]}: ${p.message}
`),1}if(!r.d){let p=t(a);return p&&n.out(pt(p,l)+(l?`
`:"")),0}let f=B(a).replace(/\n/g,"");r.i&&(f=f.replace(e.bad,""));let c=e.good.exec(f)[0],i=c.slice(0,c.length-c.length%e.n),u=c.slice(i.length),d=c.length===f.length&&!u,h=[s(i)];if(u.length>1&&n.name==="base64")try{h.push(s(u.padEnd(e.n,"=")))}catch{}return q(n,N(...h)),d?0:(n.err(`${n.name}: invalid input
`),1)},mt=t=>F(atob(t));$.base64=ut(j,{good:/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2,3}={0,2}|[A-Za-z0-9+/])?/,bad:/[^A-Za-z0-9+/=]/g,n:4},mt);$.base32=ut(O,{good:/^[A-Z2-7]*=*/,bad:/[^A-Z2-7=]/g,n:8},Z);$.xxd=t=>{let e=[];for(let i of t.args)e.push(...i==="-ps"||i==="-plain"?["-p"]:i==="-revert"?["-r"]:i==="-bits"?["-b"]:[i]);let[s,n]=x({...t,args:e},"l:s:pc:g:rbui"),r=b(t,n[0]),o=i=>i===void 0?void 0:/^0x/i.test(i)?parseInt(i,16):+i;if(s.r){let i=B(r),u;if(s.p){let d=i.replace(/[^0-9a-f]/gi,"");u=T(d.slice(0,d.length-d.length%2))}else{let d=[];for(let h of i.split(`
`)){let p=/^\s*([0-9a-f]+):\s*((?:[0-9a-f]{2,}\s?)+)/i.exec(h);if(!p)continue;let m=parseInt(p[1],16);T(p[2].split("  ")[0].replace(/\s/g,"").slice(0,32)).forEach((g,S)=>{d[m+S]=g})}u=Uint8Array.from(d,h=>h??0)}return n[1]?K(t,n[1],u):q(t,u),0}let l=o(s.s)??0,a=l<0?Math.max(0,r.length+l):l;r=r.slice(a,s.l!==void 0?a+o(s.l):void 0);let f=i=>s.u?M[i].toUpperCase():M[i],c="";if(s.p){let i=o(s.c)??30;for(let u=0;u<r.length;u+=i||r.length)c+=[...r.slice(u,u+(i||r.length))].map(f).join("")+`
`}else{let i=o(s.c)??(s.b?6:16),u=o(s.g)??(s.b?1:2),d=s.b?p=>p.toString(2).padStart(8,"0"):f,h=s.b?8:2;for(let p=0;p<r.length;p+=i){let m=r.slice(p,p+i),y="";for(let g=0;g<i;g++)y+=g<m.length?d(m[g]):" ".repeat(h),u&&g%u===u-1&&(y+=" ");(!u||i%u)&&(y+=" "),c+=`${(a+p).toString(16).padStart(8,"0")}: ${y} ${[...m].map(g=>g>31&&g<127?String.fromCharCode(g):".").join("")}
`}}return n[1]?K(t,n[1],k(c)):t.out(c),0};$.od=t=>{let[e,s]=x(t,"A:t:N:j:vcx",{"address-radix:":"A","format:":"t","read-bytes:":"N"}),n=N(...(s.length?s:[void 0]).map(i=>b(t,i))),r=+(e.j??0);n=n.slice(r,e.N?r+ +e.N:void 0);let o=e.A??"o",l=e.c?"c":e.t??"o2",a=i=>o==="n"?"":o==="x"?i.toString(16).padStart(6,"0"):o==="d"?String(i).padStart(7,"0"):i.toString(8).padStart(7,"0"),f="",c={0:"\\0",9:"\\t",10:"\\n",13:"\\r",7:"\\a",8:"\\b",27:"033"};for(let i=0;i<n.length;i+=16){let u=[...n.slice(i,i+16)],d;if(/^x1/.test(l))d=u.map(h=>" "+M[h]).join("");else if(/^u1/.test(l))d=u.map(h=>String(h).padStart(4)).join("");else if(l==="c")d=u.map(h=>(c[h]??(h>31&&h<127?String.fromCharCode(h):h.toString(8).padStart(3,"0"))).padStart(4)).join("");else{let h=/4$/.test(l)?4:/8$/.test(l)?8:2,p=[];for(let m=0;m<u.length;m+=h){let y=0n;for(let g=h-1;g>=0;g--)y=y<<8n|BigInt(u[m+g]??0);p.push(l[0]==="x"?" "+y.toString(16).padStart(h*2,"0"):l[0]==="u"?" "+String(y).padStart({2:5,4:10,8:20}[h]):" "+y.toString(8).padStart({2:6,4:11,8:22}[h],"0"))}d=p.join("")}f+=a(r+i)+d+`
`}return o!=="n"&&(f+=a(r+n.length)+`
`),t.out(f),0};var gt=(t,e,s)=>n=>{let[r,o]=x(n,"cbtwz",{check:"c",binary:"b",text:"t",quiet:"q",status:"s","ignore-missing":"m",tag:"T",strict:"S",warn:"w"});if(r.c){let l=0,a=0,f=0,c=0,i=0;for(let u of o.length?o:["-"]){let d;try{d=I(b(n,u))}catch(p){if(!(p instanceof E))throw p;n.err(`${n.name}: ${u}: ${p.message}
`),i=1;continue}let h=0;for(let p of d.split(`
`).filter(Boolean)){let m=new RegExp(`^\\\\?([0-9a-fA-F]{${e}}) [ *]?(.+)$`).exec(p)??(()=>{let S=new RegExp(`^${s} \\((.+)\\) = ([0-9a-f]{${e}})$`).exec(p);return S&&[S[0],S[2],S[1]]})();if(!m){c++;continue}h++,f++;let y;try{y=v(t(b(n,m[2])))}catch(S){if(!(S instanceof E))throw S;if(r.m)continue;n.err(`${n.name}: ${m[2]}: ${S.message}
`),r.s||n.out(`${m[2]}: FAILED open or read
`),a++;continue}let g=y===m[1].toLowerCase();g||l++,!r.s&&!(g&&r.q)&&n.out(`${m[2]}: ${g?"OK":"FAILED"}
`),n.sh.note(g?"sum.ok":"sum.bad",n.abs(m[2]))}h||(n.err(`${n.name}: ${u==="-"?"'standard input'":u}: no properly formatted checksum lines found
`),i=1)}return r.s||(c&&f&&n.err(`${n.name}: WARNING: ${c} line${c>1?"s are":" is"} improperly formatted
`),a&&n.err(`${n.name}: WARNING: ${a} listed file${a>1?"s":""} could not be read
`),l&&n.err(`${n.name}: WARNING: ${l} computed checksum${l>1?"s":""} did NOT match
`)),!l&&!a&&f&&n.sh.note("sums.checked"),l||a||i?1:0}return ht(n,o.length?o:["-"],(l,a)=>{let f=v(t(l));a!=="-"&&n.sh.note("hashed",n.abs(a)),n.out(r.T?`${s} (${a}) = ${f}
`:`${f} ${r.b?"*":" "}${a}
`)})};for(let[t,e,s,n]of[["md5sum",_,32,"MD5"],["sha1sum",U,40,"SHA1"],["sha224sum",X,56,"SHA224"],["sha256sum",r=>Q(r),64,"SHA256"],["sha384sum",tt,96,"SHA384"],["sha512sum",J,128,"SHA512"],["b2sum",r=>et(r),128,"BLAKE2b"]])$[t]=gt(r=>{let o=e(r);return r.length&&r.length<65&&nt(v(o),r),o},s,n);$.dd=t=>{let e={};for(let u of t.args){let d=/^(if|of|bs|ibs|obs|count|skip|seek|conv|status|iflag|oflag)=(.*)$/.exec(u);if(!d)return t.err(`dd: unrecognized operand '${u}'
Try 'dd --help' for more information.
`),1;e[d[1]]=d[2]}let s=(u,d)=>{if(u===void 0)return d;let h=/^(\d+)(c|w|b|[kKMG]B?|)$/.exec(u);if(!h)throw new A(`dd: invalid number: '${u}'`);return h[1]*({"":1,c:1,w:2,b:512,k:1024,K:1024,kB:1e3,KB:1e3,M:1048576,MB:1e6,G:2**30,GB:1e9}[h[2]]??1)},n=s(e.bs??e.ibs,512),r=e.count===void 0?1/0:s(e.count),o=s(e.skip,0),l=s(e.seek,0);if((o+(r===1/0?0:r))*n>4e6)return t.err(`dd: this simulation copies at most 4 MB at a time
`),1;let f,c=/^\/dev\/u?random$/.test(e.if??""),i=e.if==="/dev/zero";if(c||i){if(r===1/0)return t.err(`dd: /dev/zero and /dev/urandom never end. Say how much you want, with count=
`),1;f=c?P(r*n):new Uint8Array(r*n)}else{try{f=b(t,e.if)}catch(u){if(!(u instanceof E))throw u;return t.err(`dd: failed to open '${e.if}': ${u.message}
`),1}f=f.slice(o*n,r===1/0?void 0:(o+r)*n)}if(e.of){let u=t.abs(e.of);if(u!=="/dev/null"){let d=t.vfs.tryGet(u,{who:t.who}),h=d?.t==="f"?z(d):new Uint8Array,p=l*n,m=!/notrunc/.test(e.conv??""),y=new Uint8Array(Math.max(p+f.length,m?0:h.length));y.set(h.subarray(0,y.length)),m&&y.fill(0,Math.min(p,h.length)),y.set(f,p);try{K(t,e.of,y)}catch(g){return t.err(`dd: failed to open '${e.of}': ${/Permission/.test(g.message)?"Permission denied":"No such file or directory"}
`),1}}}else q(t,f);if(e.status!=="none"){let u=Math.floor(f.length/n),d=f.length%n?1:0;t.err(`${u}+${d} records in
${u}+${d} records out
${e.status==="noxfer"?"":`${f.length} byte${f.length===1?"":"s"}${f.length>=1e3?` (${(f.length/1e3).toFixed(1)} kB, ${(f.length/1024).toFixed(1)} KiB)`:""} copied, 0.000${100+f.length%700} s, ${(h=>h>=1e9?(h/1e9).toFixed(1)+" GB":h>=1e6?(h/1e6).toFixed(1)+" MB":(h/1e3).toFixed(1)+" kB")(f.length/((100+f.length%700)*1e-6))}/s
`}`)}return 0};function $t(t){let e=t.length,s=new Float64Array(256);for(let d of t)s[d]++;let n=0,r=0,o=0;for(let d=0;d<256;d++)s[d]&&(n-=s[d]/e*Math.log2(s[d]/e)),r+=(s[d]-e/256)**2/(e/256),o+=d*s[d];let l=0,a=0;for(let d=0;d+6<=e;d+=6){let h=t[d]*65536+t[d+1]*256+t[d+2],p=t[d+3]*65536+t[d+4]*256+t[d+5];a++,h*h+p*p<=16777215**2&&l++}let f=0,c=0,i=0;for(let d=0;d<e;d++)f+=t[d]*t[(d+1)%e],c+=t[d],i+=t[d]*t[d];let u=e*i-c*c;return{n:e,H:n,chi:r,p:yt(r),mean:o/e,pi:a?4*l/a:0,scc:u?(e*f-c*c)/u:NaN}}var yt=t=>{let e=((t/255)**.3333333333333333-.9991285403050109)/Math.sqrt(.0008714596949891067),s=1/(1+.2316419*Math.abs(e)),n=.3989423*Math.exp(-e*e/2),r=n*s*(.3193815+s*(-.3565638+s*(1.781478+s*(-1.821256+s*1.330274))));return(e>0?r:1-r)*100};$.ent=t=>{let[e,s]=x(t,"btcf"),n;try{n=b(t,s[0])}catch(l){if(!(l instanceof E))throw l;return t.err(`Cannot open file ${s[0]}
`),2}if(!n.length)return t.out(`Entropy = 0.000000 bits per byte.
`),0;let r=$t(n),o=r.p<.01?"less than 0.01":r.p>99.99?"more than 99.99":r.p.toFixed(2);return t.out(`Entropy = ${r.H.toFixed(6)} bits per byte.

Optimum compression would reduce the size
of this ${r.n} byte file by ${Math.trunc(100*(8-r.H)/8)} percent.

Chi square distribution for ${r.n} samples is ${r.chi.toFixed(2)}, and randomly
would exceed this value ${o} percent of the times.

Arithmetic mean value of data bytes is ${r.mean.toFixed(4)} (127.5 = random).
Monte Carlo value for Pi is ${r.pi.toFixed(9)} (error ${(100*Math.abs(Math.PI-r.pi)/Math.PI).toFixed(2)} percent).
Serial correlation coefficient is ${Number.isNaN(r.scc)?"undefined (all values equal!)":r.scc.toFixed(6)+" (totally uncorrelated = 0.0)"}.
`),s[0]&&t.sh.note("ent",t.abs(s[0])),0};var dt=[["yescrypt","Yescrypt"],["sha512crypt","crypt(3)/SHA-512"],["sha256crypt","crypt(3)/SHA-256"],["md5crypt","crypt(3)/MD5"],["bcrypt","bcrypt"]],wt={"sha-512":"sha512crypt","sha-256":"sha256crypt",md5:"md5crypt","2b":"bcrypt","2y":"bcrypt"};$.mkpasswd=async t=>{let[e,s]=x(t,"m:S:R:sh5",{"method:":"m",method:"list","salt:":"S","rounds:":"R",stdin:"s"});if(e.list||e.m==="help")return t.out(`Available methods:
`+dt.map(([f,c])=>`${f.padEnd(16)}${c}
`).join("")),0;let n=e[5]?"md5crypt":(e.m??"yescrypt").toLowerCase();if(n=wt[n]??n,!dt.some(([f])=>f===n))return t.err(`Invalid method '${e.m}'.
`),1;let r=s[0]??(e.s||t.stdin?String(t.stdin??"").split(`
`)[0]:await t.term.ask("Password: ",{secret:!0})),o=e.S??s[1],l=e.R===void 0?void 0:+e.R;if(o&&/[^./0-9A-Za-z]/.test(o))return t.err(`Illegal salt character '${/[^./0-9A-Za-z]/.exec(o)[0]}'.
`),1;if(n==="yescrypt")return t.err(`mkpasswd: yescrypt is the standard of new Linux systems, but this simulation cannot calculate it.
Choose another method, for example -m sha512crypt or -m bcrypt.
`),1;let a;if(n==="bcrypt"){let f=l??5;if(!(f>=4&&f<=14))return t.err(`mkpasswd: here, the rounds of bcrypt go from 4 to 14
`),1;if(o&&o.length!==22)return t.err(`Wrong salt length: ${o.length} bytes when 22 expected.
`),1;a=o?it(r,`$2b$${String(f).padStart(2,"0")}$${o}${".".repeat(31)}`):D(r,P(16),f)}else n==="md5crypt"?a=H(r,o??G(8,P)):a=rt(r,o??G(16,P),l,n==="sha512crypt");return t.out(a+`
`),t.sh.note("pwhash",n),0};$.argon2=t=>{let[e,...s]=t.args,n=`Usage:  argon2 [-h] salt [-i|-d|-id] [-t iterations] [-m log2(memory in KiB) | -k memory in KiB] [-p parallelism] [-l hash length] [-e|-r]
	Password is read from stdin
`;if(!e||e[0]==="-")return t.err(n),1;let r={type:1,t:3,m:4096,p:1,len:32},o="";for(let d=0;d<s.length;d++){let h=s[d],p=()=>{let m=+s[++d];if(!Number.isInteger(m)||m<1)throw new A(`Error: bad numeric input for ${h}`,1);return m};if(h==="-i")r.type=1;else if(h==="-d")r.type=0;else if(h==="-id")r.type=2;else if(h==="-t")r.t=p();else if(h==="-m")r.m=2**p();else if(h==="-k")r.m=p();else if(h==="-p")r.p=p();else if(h==="-l")r.len=p();else if(h==="-e")o="e";else if(h==="-r")o="r";else if(h==="-v")p();else return t.err(`Error: unknown argument
${n}`),1}if(r.m>65536||r.t>12||r.p>8)return t.err(`argon2: this simulation allows up to -m 16 (64 MB), -t 12 and -p 8
`),1;if(e.length<8)return t.err(`Error: Salt is too short
`),1;if(r.m<8*r.p)return t.err(`Error: Memory cost is too small
`),1;let l=R(t.stdin??"");if(!l.length)return t.err(`Error: no password read
`),1;let a=performance.now(),f=ot(l,k(e),r),c=(performance.now()-a)/1e3,i=v(st(l,k(e),{...r,len:r.len}).slice(0,0))||null,u=f.split("$").at(-1);if(o==="e")t.out(f+`
`);else{let d=v(F(atob(u.padEnd(Math.ceil(u.length/4)*4,"="))));o==="r"?t.out(d+`
`):t.out(`Type:		${["Argon2d","Argon2i","Argon2id"][r.type]}
Iterations:	${r.t}
Memory:		${r.m} KiB
Parallelism:	${r.p}
Hash:		${d}
Encoded:	${f}
${c.toFixed(3)} seconds
Verification ok
`)}return t.sh.note("pwhash","argon2"),t.sh.note("argon2.m",r.m),0};$.htpasswd=async t=>{let[e,s]=x(t,"cnbBmisdpC:Dv",{});if(s.length<(e.n?1:2))return t.err(`Usage:
	htpasswd [-cimBdpsDv] [-C cost] passwordfile username
	htpasswd -b[cmBdpsDv] [-C cost] passwordfile username password

	htpasswd -n[imBdps] [-C cost] username
	htpasswd -nb[mBdps] [-C cost] username password
`),2;let[n,r,o]=e.n?[null,...s]:s,l=()=>{try{return I(L(t,n)).split(`
`).filter(Boolean)}catch{return null}},a=e.b?o:e.i?String(t.stdin??"").split(`
`)[0]:void 0;if(e.D){let d=l();return d?(K(t,n,k(d.filter(h=>!h.startsWith(r+":")).join(`
`)+`
`)),t.err(`Deleting password for user ${r}
`),0):(t.err(`htpasswd: cannot modify file ${n}; use '-c' to create it
`),1)}if(e.b&&a===void 0)return t.err(`htpasswd: missing password
`),2;if(a===void 0&&(a=await t.term.ask(e.v?"Enter password: ":"New password: ",{secret:!0}),!e.v&&a!==await t.term.ask("Re-type new password: ",{secret:!0})))return t.err(`htpasswd: password verification error
`),3;if(e.v){let d=l()?.find(p=>p.startsWith(r+":"));if(!d)return t.err(`User ${r} not found
`),6;let h=at(a,d.slice(r.length+1));return t.err(h?`Password for user ${r} correct.
`:`password verification failed
`),h?0:3}let f=+(e.C??5);if(e.B&&!(f>=4&&f<=14))return t.err(`htpasswd: here, the cost goes from 4 to 14
`),2;let c=e.B?D(a,P(16),f,"2y"):e.s?"{SHA}"+j(U(k(a))):e.p?a:H(a,G(8,P),"apr1");if(t.sh.note("pwhash",e.B?"bcrypt":"md5crypt"),e.n)return t.out(`${r}:${c}

`),0;let i=e.c?[]:l();if(!i)return t.err(`htpasswd: cannot modify file ${n}; use '-c' to create it
`),1;let u=i.findIndex(d=>d.startsWith(r+":"));return u>=0?i[u]=`${r}:${c}`:i.push(`${r}:${c}`),K(t,n,k(i.join(`
`)+`
`)),t.err(`${u>=0?"Updating":"Adding"} password for user ${r}
`),0};$.shuf=t=>{let[e,s]=x(t,"n:ei:rz",{"head-count:":"n",echo:"e","input-range:":"i",repeat:"r","random-source:":"S"}),n;if(e.i!==void 0){let a=/^(\d+)-(\d+)$/.exec(e.i);if(!a||+a[2]<+a[1])throw new A(`shuf: invalid input range: '${e.i}'`);if(+a[2]-+a[1]>1e5)return t.err(`shuf: this simulation stops at 100000 lines
`),1;n=Array.from({length:+a[2]-+a[1]+1},(f,c)=>String(+a[1]+c))}else if(e.e)n=[...s];else{let a;try{a=I(b(t,s[0]))}catch(f){if(!(f instanceof E))throw f;return t.err(`shuf: ${s[0]}: ${f.message}
`),1}n=a.split(`
`),n.at(-1)===""&&n.pop()}let r=e.n===void 0?e.r?1e3:n.length:+e.n;if(!(r>=0))throw new A(`shuf: invalid line count: '${e.n}'`);let o=a=>{let f=Math.floor(4294967296/a)*a;for(;;){let c=P(4),i=(c[0]<<24|c[1]<<16|c[2]<<8|c[3])>>>0;if(i<f)return i%a}},l=[];if(!n.length)return 0;if(e.r)for(let a=0;a<Math.min(r,1e5);a++)l.push(n[o(n.length)]);else for(let a=0;a<Math.min(r,n.length);a++){let f=a+o(n.length-a);[n[a],n[f]]=[n[f],n[a]],l.push(n[a])}return t.out(l.map(a=>a+`
`).join("")),0};$.uniq=t=>{let e=t.args.findIndex(i=>/^-w|^--check-chars/.test(i)),s=t.args.some(i=>/^-\w*D|^--all-repeated/.test(i));if(e<0&&!s)return w.uniq(t);let n=[...t.args],o=(e<0?"-w99999":n.splice(e,1)[0]).replace(/^(-w|--check-chars=?)/,"");if(o||(o=n.splice(e,1)[0]),!/^\d+$/.test(o??""))throw new A(`uniq: invalid number of bytes to compare: '${o??""}'`);let[l,a]=x({...t,args:n},"cduiD",{count:"c",repeated:"d",unique:"u","ignore-case":"i","all-repeated":"D"}),f;try{f=I(b(t,a[0]))}catch(i){if(!(i instanceof E))throw i;return t.err(`uniq: ${a[0]}: ${i.message}
`),1}let c=[];for(let i of f.split(`
`).slice(0,f.endsWith(`
`)?-1:void 0)){let u=l.i?i.slice(0,+o).toLowerCase():i.slice(0,+o);c.length&&c.at(-1).k===u?c.at(-1).L.push(i):c.push({k:u,L:[i]})}return t.out(c.filter(i=>l.d||l.D?i.L.length>1:l.u?i.L.length===1:!0).flatMap(i=>l.D?i.L:[l.c?`${String(i.L.length).padStart(7)} ${i.L[0]}`:i.L[0]]).map(i=>i+`
`).join("")),0};{let t=$.tr;$.tr=e=>{let s=e.args.findIndex(n=>n[0]!=="-"||n==="-"||n==="--");return s<0||e.args[s]==="--"||!e.args.slice(s+1).some(n=>n[0]==="-"&&n.length>1)?t(e):t({...e,out:e.out,args:[...e.args.slice(0,s),"--",...e.args.slice(s)]})}}var bt=t=>{let e=B(t.subarray(0,64));if(e.startsWith("Salted__"))return"openssl enc'd data with salted password";if(e.startsWith("LUKSº¾"))return"LUKS encrypted file, ver 2";if(/^\x89PNG\r\n\x1a\n/.test(e)&&t.length>26){let n=r=>(t[r]<<24|t[r+1]<<16|t[r+2]<<8|t[r+3])>>>0;return`PNG image data, ${n(16)} x ${n(20)}, ${t[24]}-bit/color ${{0:"grayscale",2:"RGB",3:"colormap",6:"RGBA"}[t[25]]??"RGB"}, non-interlaced`}if(t[0]===140&&t[2]===4)return"PGP symmetric key encrypted data - AES with 256-bit key salted & iterated - SHA256 .";let s=/^-----BEGIN (CERTIFICATE REQUEST|CERTIFICATE|PGP PUBLIC KEY BLOCK|PGP SIGNATURE|PGP MESSAGE|EC PRIVATE KEY|RSA PRIVATE KEY|PRIVATE KEY|PUBLIC KEY)-----/.exec(e);return s?{"CERTIFICATE REQUEST":"PEM certificate request",CERTIFICATE:"PEM certificate","PGP PUBLIC KEY BLOCK":"PGP public key block Public-Key (old)","PGP SIGNATURE":"PGP signature Signature (old)","PGP MESSAGE":"PGP message Symmetric-Key Encrypted Session Key (old)","EC PRIVATE KEY":"PEM EC private key","RSA PRIVATE KEY":"PEM RSA private key"}[s[1]]??"ASCII text":null};$.file=t=>{let e="",s=w.file({...t,out:o=>{e+=o}}),n=t.args.filter(o=>o[0]!=="-"||o==="-"),r=o=>(t.out(e.split(`
`).map((l,a)=>{let f=n[a];if(!f)return l;let c;try{c=f==="-"?R(t.stdin??""):L(t,f)}catch{return l}let i=bt(c);if(!i)return l;let u=/^(.*?:\s+)/.exec(l);return(u?u[1]:"")+i}).join(`
`)),o);return s?.then?s.then(r):r(s)};for(let[t,e,s]of[["xxd",(n,r)=>`xxd: ${n}: ${r}
`,3],["htpasswd",n=>`htpasswd: cannot create file ${n}
`,1]]){let n=$[t],r=(o,l)=>{let a=l instanceof lt&&/^Can't open "(.*?)" for writing, (.*)/.exec(l.message);if(!a)throw l;return o.err(e(a[1],a[2])),s};$[t]=o=>{try{let l=n(o);return l?.then?l.catch(a=>r(o,a)):l}catch(l){return r(o,l)}}}export{Kt as a,$ as b,$t as c};
