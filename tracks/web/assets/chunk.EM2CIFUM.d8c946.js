import{a as b}from"/tracks/web/assets/chunk.6RAPR7UV.d8c946.js";import{c as h}from"/tracks/web/assets/chunk.V53WNFA3.d8c946.js";import{f as m}from"/tracks/web/assets/chunk.TJW6447U.d8c946.js";var u={sha256:["SHA-256","SHA2-256"],sha384:["SHA-384","SHA2-384"],sha512:["SHA-512","SHA2-512"],sha1:["SHA-1","SHA1"]},g=new WeakMap,c=(e,n)=>{if(n){let s=e.abs(n);return e.vfs.read(s,e.who),m(e.vfs.get(s,{who:e.who}))}return w(e)??new TextEncoder().encode(e.stdin??"")},w=e=>e.stdin!=null&&g.get(e.sh)?.has(e.stdin)?Uint8Array.from(e.stdin,n=>n.charCodeAt(0)):null,A=e=>btoa(Array.from(e,n=>String.fromCharCode(n)).join(""));async function C(e){let[n,...s]=e.args,l=n==="dgst"?"sha256":u[n]?n:null;if(l){let r=l,o=!1,a=[];for(let t of s){let d=t.replace(/^-+/,"");if(t[0]==="-"&&u[d])r=d;else if(t==="-binary")o=!0;else if(!(t==="-hex"||t==="-r")){if(t[0]==="-")return e.err(`dgst: Unknown option or message digest: ${d}
dgst: Use -help for summary.
`),1;a.push(t)}}let i=0;for(let t of a.length?a:[null]){let d;try{d=c(e,t)}catch(f){e.err(`dgst: Can't open "${t}" for reading, ${f.message}
`),i=1;continue}let p=new Uint8Array(await crypto.subtle.digest(u[r][0],d));if(o){let f=String.fromCharCode(...p);g.has(e.sh)||g.set(e.sh,new Set),g.get(e.sh).add(f),e.out(f)}else e.out(`${u[r][1]}(${t??"stdin"})= ${[...p].map(f=>f.toString(16).padStart(2,"0")).join("")}
`)}return i}if(n==="base64"||n==="enc"&&s.includes("-base64")){if(s.includes("-d"))return h.base64({...e,args:["-d"]});let r=s.indexOf("-in"),o;try{o=c(e,r>=0?s[r+1]:s.find(i=>i[0]!=="-"))}catch(i){return e.err(`Can't open file for reading, ${i.message}
`),1}let a=A(o);return e.out(s.includes("-A")?a:a.replace(/.{64}(?!$)/g,`$&
`)+`
`),0}return b(e)}var S=h.base64,U=e=>{let n=w(e);if(!n||e.args.some(o=>/^(-d|--decode)$/.test(o)))return S(e);let s=/(?:-w|--wrap=)\s*(\d+)/.exec(e.args.join(" ")),l=A(n),r=s?+s[1]:76;return e.out((r?l.replace(new RegExp(`.{${r}}(?!$)`,"g"),`$&
`):l)+(r?`
`:"")),0};export{C as a,U as b};
