import{j as Ke}from"/tracks/web/assets/chunk.DESO43KV.8388f4.js";import{U as ge}from"/tracks/web/assets/chunk.2JV67JG2.8388f4.js";import{c as F,e as Ve,g as xe,h as Le}from"/tracks/web/assets/chunk.E4KXU7GI.8388f4.js";import{a as Xe}from"/tracks/web/assets/chunk.MHEEIWTI.8388f4.js";import{c as ve,e as Ce}from"/tracks/web/assets/chunk.V53WNFA3.8388f4.js";import{b as ae}from"/tracks/web/assets/chunk.K36XF645.8388f4.js";import{m as j}from"/tracks/web/assets/chunk.3CPWNDZ4.8388f4.js";import{d as Ge,f as We,i as ne}from"/tracks/web/assets/chunk.TJW6447U.8388f4.js";import{F as Te,J as ze,M as qe,N as me,O as ee,P as te,c as k,d as H,e as He,g as je,i as Fe,m as Se,r as Me,s as Be,t as De}from"/tracks/web/assets/chunk.5SVKUBAK.8388f4.js";var ce=e=>e.sh.net.web,J=(e,s)=>String(e).padStart(s),q=(e,s)=>{if(s==="-"){let a=e.stdin??"";return Ge(a)?a:k(a)}let r=e.abs(s);e.vfs.read(r,e.who),e.sh.note("read",r);let o=e.vfs.get(r,{who:e.who}),t="";for(let a of We(o))t+=String.fromCharCode(a);return t},$e=(e,s,r,o)=>{let t=e.abs(s),a=!/\x00/.test(r)&&(me(o??"text/plain")||!/[\x80-\xff]/.test(r));t!=="/dev/null"&&(e.vfs.write(t,a?H(r):r,e.who,{bin:!a}),e.sh.note("wrote",t))},le={include:"i",head:"I",verbose:"v","request:":"X","header:":"H","data:":"d","data-ascii:":"d","data-raw:":"d-raw","data-binary:":"d-bin","data-urlencode:":"d-url","json:":"json","form:":"F","form-string:":"F-str",location:"L","location-trusted":"L-t","output:":"o","remote-name":"O","remote-header-name":"J","user:":"u","cookie:":"b","cookie-jar:":"c","junk-session-cookies":"j",insecure:"k",silent:"s","show-error":"S","write-out:":"w","user-agent:":"A","referer:":"e",fail:"f","fail-with-body":"fwb","max-time:":"m","connect-timeout:":"ct","range:":"r","continue-at:":"C","upload-file:":"T","proxy:":"x",get:"G",compressed:"compressed","http1.0":"h10","http1.1":"h11",http2:"h2","http2-prior-knowledge":"h2",http3:"h3","resolve:":"resolve","max-redirs:":"maxr","path-as-is":"asis","request-target:":"target","url:":"url","tlsv1.2":"t12","tlsv1.3":"t13","tls-max:":"tmax","oauth2-bearer:":"bearer","dump-header:":"D","progress-bar":"#","no-progress-meter":"npm","no-buffer":"N",ipv4:"4",ipv6:"6","cacert:":"ca","create-dirs":"mk",globoff:"g",post301:"p301",post302:"p302",post303:"p303",basic:"basic",raw:"raw",version:"V",help:"h","retry:":"retry","retry-delay:":"rdelay",manual:"M","no-keepalive":"nka","haproxy-protocol":"hap"},Ye="iIvX:H:d:F:Lo:OJu:b:c:jksSw:A:e:fm:r:T:x:GD:#N460gVhMz:C:",it=new Set(["H","d","F","o","O","resolve","b"]);function at(e){let s={d:[],H:[],F:[],out:[],url:[],b:[],resolve:[]},r=e.args,o=(l,n,u)=>{l==="d"||l.startsWith("d-")?s.d.push([l,n]):l==="json"?(s.d.push(["json",n]),s.json=!0):l==="F"||l==="F-str"?s.F.push([l,n]):l==="o"?s.out.push(n):l==="O"?s.out.push(!0):l==="url"?s.url.push(n):it.has(l)?s[l].push(n):s[l]=n},t=l=>new j(`curl: option ${l}: requires parameter
curl: try 'curl --help' or 'curl --manual' for more information`,2),a=l=>new j(`curl: option ${l}: is unknown
curl: try 'curl --help' or 'curl --manual' for more information`,2);for(let l=0;l<r.length;l++){let n=r[l];if(n==="--"){s.url.push(...r.slice(l+1));break}if(n.startsWith("--")){let u=n.slice(2),p=u.startsWith("no-")&&le[u.slice(3)];if(p){s[p]=!1;continue}let m=le[u]??le[u+":"]??(()=>{let S=Object.keys(le).filter(c=>c.startsWith(u));return u.length>1&&S.length===1?(u=S[0].replace(":",""),le[S[0]]):null})();if(!m)throw a(n);if(le[u+":"]){if(r[l+1]===void 0)throw t(n);o(m,r[++l])}else o(m,!0);continue}if(n.length>1&&n[0]==="-"){for(let u=1;u<n.length;u++){let p=n[u],m=Ye.indexOf(p);if(m<0||p===":")throw a("-"+p);if(Ye[m+1]===":"){let S=n.slice(u+1)||r[++l];if(S===void 0)throw t("-"+p);o(p,S);break}o(p==="0"?"h10":p,!0)}continue}s.url.push(n)}return s}var lt=`Usage: curl [options...] <url>
 -d, --data <data>          HTTP POST data
 -f, --fail                 Fail fast with no output on HTTP errors
 -h, --help <category>      Get help for commands
 -i, --include              Include response headers in output
 -o, --output <file>        Write to file instead of stdout
 -O, --remote-name          Write output to file named as remote file
 -s, --silent               Silent mode
 -T, --upload-file <file>   Transfer local FILE to destination
 -u, --user <user:password> Server user and password
 -A, --user-agent <name>    Send User-Agent <name> to server
 -v, --verbose              Make the operation more talkative
 -V, --version              Show version number and quit

This is not the full help; "man curl" shows more options.
`,Ae=`More details here: https://curl.se/docs/sslcerts.html

curl failed to verify the legitimacy of the server and therefore could not
establish a secure connection to it. To learn more about this situation and
how to fix it, please visit the web page mentioned above.
`;function ct(e,s){let r="";return s.forEach(([o,t],a)=>{let l;if(o==="d-url"){let n=/^([^=@]*)([=@])([\s\S]*)$/.exec(t),u=p=>[...p].map(m=>/[A-Za-z0-9\-._~]/.test(m)?m:m===" "?"+":"%"+m.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0")).join("");if(!n)l=u(k(t));else{let p=n[2]==="="?k(n[3]):q(e,n[3]);l=(n[1]?n[1]+"=":"")+u(p)}}else t[0]==="@"&&o!=="d-raw"?(l=q(e,t.slice(1)),o==="d"&&(l=l.replace(/[\r\n\0]/g,""))):l=k(t);r+=(a&&o!=="json"?"&":"")+l}),r}async function dt(e){let s=ce(e),r=at(e);if(r.V)return e.out(`curl 8.5.0 (x86_64-pc-linux-gnu) libcurl/8.5.0 OpenSSL/3.0.13 zlib/1.3 brotli/1.1.0 zstd/1.5.5 nghttp2/1.59.0
Release-Date: 2023-12-06, security patched: 8.5.0-2ubuntu10.5
Protocols: dict file ftp ftps gopher gophers http https imap imaps ldap ldaps mqtt pop3 pop3s rtsp smtp smtps telnet tftp
Features: alt-svc AsynchDNS brotli HSTS HTTP2 HTTPS-proxy IPv6 Largefile libz SSL threadsafe TLS-SRP UnixSockets zstd
`),0;if(r.h)return e.out(lt),0;if(r.h3)throw new j(`curl: option --http3: the installed libcurl version doesn't support this
curl: try 'curl --help' or 'curl --manual' for more information`,2);if(!r.url.length)throw new j(`curl: (2) no URL specified
curl: try 'curl --help' or 'curl --manual' for more information`,2);if((r.d.length||r.F.length)&&r.I&&!r.G)return e.err(`Warning: You can only select one HTTP request method! You asked for both POST 
Warning: (-d, --data) and HEAD (-I, --head).
`),2;let o=r.b.length||r.c?new Xe(e.sh.now):null,t=null;for(let n of r.b)if(n.includes("="))t=n;else try{o.load(H(q(e,n)))}catch{r.v&&e.err(`* WARNING: failed to open cookie file "${n}"
`)}let a={c:e,o:r,net:s,jar:o,plain:t,conns:new Map,n:0,code:0};r.u&&!r.u.includes(":")&&(r.u+=":"+await e.term.ask(`Enter host password for user '${r.u}':`,{secret:!0}));let l=r.url.flatMap((n,u)=>(r.g?[{u:n,v:[]}]:et(n)).map(p=>({...p,out:typeof r.out[u]=="string"?r.out[u].replace(/#(\d+)/g,(m,S)=>p.v[S-1]??m):r.out[u]})));for(let{u:n,out:u}of l)for(let p=+(r.retry??0)||0,m=1;a.again=p>0,a.wait=null,a.code=await ut(a,n,u),!(a.wait===null||p<=0);p--,m*=2){let S=a.wait||+r.rdelay||m;r.s||e.err(`Warning: Problem : HTTP error. Will retry in ${S} second${S===1?"":"s"}. ${p} retr${p===1?"y":"ies"} left.
`),await e.wait(Math.min(900,S*250)),s.skip(S*1e3)}if(r.c){let n=o.file();r.c==="-"?e.out(n):$e(e,r.c,k(n))}for(let[n]of a.conns)a.conns.delete(n);return a.code}var et=(e,s=[])=>{let r=/\{([^{}]*,[^{}]*)\}|\[(\d+)-(\d+)\]/.exec(e);return r?(r[1]!==void 0?r[1].split(","):Array.from({length:Math.min(500,Math.max(0,r[3]-r[2]+1))},(t,a)=>String(+r[2]+a).padStart(r[2].length,r[2][0]==="0"?"0":""))).flatMap(t=>et(e.slice(0,r.index)+t+e.slice(r.index+r[0].length),[...s,t])):[{u:e,v:s}]};async function ut(e,s,r){let{c:o,o:t,net:a,jar:l}=e,n=b=>{t.v&&o.err(b)},u=o.tty?"":"\r",p=b=>m?b.replace(/\n/g,`\r
`):b,m=!o.tty||!!r&&r!=="-",S=(b,T)=>{m&&T&&n(`${b} [5 bytes data]
`)},c=(b,T,I="")=>((!t.s||t.S)&&o.err(`curl: (${b}) ${T}
${I}`),o.sh.note("curl-error",String(b)),t.w&&t.w[0]!=="@"&&![1,3].includes(b)&&o.out(t.w.replace(/%\{([\w.]+)\}/g,(N,E)=>({http_code:"000",response_code:"000",exitcode:b,errormsg:T,url:s,url_effective:s})[E]??(/^(time_|size_|speed_|num_)/.test(E)?"0":"")).replace(/%%/g,"%").replace(/\\([nrt])/g,(N,E)=>({n:`
`,r:"\r",t:"	"})[E])),b);/^[a-z][a-z0-9+.-]*:\/\//i.test(s)||(s="http://"+s);let h=/^([a-z0-9+.-]+):/i.exec(s)[1].toLowerCase();if(!["http","https"].includes(h))return c(1,`Protocol "${h}" not supported or disabled in libcurl`);if(/[\s\x00-\x1f]/.test(s))return c(3,"URL using bad/illegal format or missing URL");let i=ee(s);if(!i||!i.hostname)return c(3,"URL using bad/illegal format or missing URL");if(r===!0&&/\/$/.test(i.pathname))return(!t.s||t.S)&&o.err(`curl: Remote file name has no length
curl: (23) Failed writing received data to disk/application
`),23;let y=t.F.length?null:t.d.length?ct(o,t.d):"",M=null,v=new Se,x=[];for(let b of t.H.flatMap(T=>T[0]==="@"?H(q(o,T.slice(1))).split(`
`).filter(Boolean):[T])){let T=b.indexOf(":");if(T<0){b.endsWith(";")&&x.push([b.slice(0,-1),"",!0]);continue}let I=b.slice(0,T),N=b.slice(T+1).trim();x.push([I,N,N!==""])}let D=/^[a-z]+:\/\/[^/?#]*([^#]*)/i.exec(s)[1]||"/";D[0]==="?"&&(D="/"+D);let U=t.asis?[...D].map(b=>b.charCodeAt(0)>126?Te(b):b).join(""):i.pathname+i.search;!t.asis&&/\/\.\.?(\/|$)|%2e/i.test(D)===!1&&(U=D.replace(/[^\x21-\x7e]/g,b=>Te(b))),t.G&&y&&(U+=(U.includes("?")?"&":"?")+y,y="");let g=t.I?"HEAD":t.T?"PUT":(t.d.length||t.F.length)&&!t.G?"POST":"GET";if(t.T&&(y=q(o,t.T),U.endsWith("/")&&(U+=ne(t.T))),t.F.length){let b="------------------------"+je(s+o.sh.now()).slice(0,16)+"k7Qm2x",T=t.F.map(([N,E])=>{let R=E.indexOf("=");if(R<0)throw new j(`Warning: Illegally formatted input field!
curl: option -F: is badly used here
curl: try 'curl --help' or 'curl --manual' for more information`,2);let Q=E.slice(0,R),z=E.slice(R+1);if(N==="F-str")return{name:Q,body:k(z)};let X={};if(/^[@<]/.test(z)){let[G,...fe]=z.slice(1).split(";");for(let ye of fe){let P=/^\s*(type|filename)=(.*)$/.exec(ye);P&&(X[P[1]]=P[2].replace(/^"|"$/g,""))}let Y;try{Y=q(o,G)}catch{return{error:G}}return z[0]==="<"?{name:Q,body:Y,type:X.type}:{name:Q,body:Y,filename:X.filename??ne(G),type:X.type??qe(G).split(";")[0]}}let K=/^(.*?);type=([^;]+)$/.exec(z);return K&&(z=K[1],X.type=K[2]),{name:Q,body:k(z),type:X.type}});if(T.find(N=>N.error))return c(26,"Failed to open/read local data from file/application");y=ze(T,b),M=`multipart/form-data; boundary=${b}`}let $="",O="",L=0,d,w,A={total:0,dns:0,conn:0,app:0,start:0},st=i.hostname,re="",W=0,Ee=0,Oe=t.u,ke="1.1";for(;;){let b=i.protocol==="https:",T=te(i),I=`${i.protocol}//${i.host}`,N=`${i.protocol}//${i.host}${U}`;v=new Se([["Host",i.host]]);let E=i.hostname===st||t["L-t"],R=i.username?`${decodeURIComponent(i.username)}:${decodeURIComponent(i.password)}`:null;if((Oe||R)&&E&&v.add("Authorization","Basic "+He(k(Oe??R))),t.bearer&&E&&v.add("Authorization","Bearer "+t.bearer),t.C!==void 0){let f=r===!0?ne(i.pathname):r,C=+t.C;if(t.C==="-")try{C=f&&f!=="-"?q(o,f).length:0}catch{C=0}e.from=Number.isInteger(C)&&C>0?C:0,e.from&&v.add("Range",`bytes=${e.from}-`)}else t.r&&v.add("Range","bytes="+t.r);t.A!==""&&v.add("User-Agent",t.A??"curl/8.5.0"),v.add("Accept",t.json?"application/json":"*/*"),t.compressed&&v.add("Accept-Encoding","deflate, gzip, br, zstd"),t.e&&v.add("Referer",t.e.replace(/;auto$/,""));let Q=[l?.header(N,{}),e.plain].filter(Boolean).join("; ");Q&&v.add("Cookie",Q),t.h2&&!b&&v.add("Connection","Upgrade, HTTP2-Settings").add("Upgrade","h2c").add("HTTP2-Settings","AAMAAABkAAQAoAAAAAIAAAAA"),(y!==""||g==="POST"||g==="PUT")&&(v.add("Content-Length",y.length),g==="POST"&&(t.d.length||t.F.length)&&v.add("Content-Type",M??(t.json?"application/json":"application/x-www-form-urlencoded")));for(let[f,C,B]of x)/^(authorization|cookie)$/i.test(f)&&!E||(B?/^(host|user-agent|accept|content-type|content-length|authorization|referer|accept-encoding|connection|range)$/i.test(f)&&v.has(f)?v.set(f,C):v.add(f,C):v.del(f));let z=t.X&&(L===0||e.keepX)?t.X:g;e.keepX=!0;let X=y!==""&&!(z==="GET"&&g==="GET"),K=De({method:z,target:t.target??U,version:t.h10?"1.0":"1.1",headers:v,body:X||/POST|PUT|PATCH|DELETE/.test(z)?y:""});W=X?y.length:0;let G=e.conns.has(I),fe=t.resolve.map(f=>f.split(":")).find(([f,C])=>f===i.hostname&&+C===T)?.slice(2).join(":"),Y=t.h11||t.h10?["http/1.1"]:["h2","http/1.1"],ye=Ve.filter(f=>(!t.tmax||t.tmax==="default"||f<=t.tmax)&&f>=(t.t13?"1.3":"1.2")),P=t.x?ee(/:\/\//.test(t.x)?t.x:"http://"+t.x):null,be={host:i.hostname,port:T,tls:b,raw:K,via:"curl",alpn:Y,offer:ye,insecure:!!t.k,ip:fe,trust:t.ca?$t(o,t.ca):void 0};if(be.trust===null)return c(77,`error setting certificate file: ${t.ca}`);if(P){let f=a.resolve(P.hostname);if(f!=="127.0.0.1"||+te(P)!==ge||!a.ui.hasSluice)return n(`*   Trying ${f??"?"}:${te(P)}...
`),f?c(7,`Failed to connect to ${P.hostname} port ${te(P)} after 0 ms: Couldn't connect to server`):c(5,`Could not resolve proxy: ${P.hostname}`);if(a.sluice.on&&o.tty&&o.sh.note("sluice-wait"),w=await ft(o,a.sluice.pass(be)),b&&!t.k&&!w.error)return c(60,"SSL certificate problem: self-signed certificate in certificate chain",Ae)}else w=await a.exchange(be);let de=w.ip??"?";G||(w.error?.code!=="dns"&&!P&&n(`${fe||!/[a-z]/i.test(i.hostname)?"":`* Host ${i.hostname}:${T} was resolved.
* IPv6: (none)
* IPv4: ${de}
`}*   Trying ${de}:${T}...
`),P&&n(`*   Trying 127.0.0.1:${ge}...
* Connected to ${P.hostname} (127.0.0.1) port ${ge}
`));let se=w.rtt??12;if(G||(A.dns+=4,A.conn=A.total+4+se,A.total+=4+se+(w.tls?se*w.tls.trips:0),A.app=w.tls?A.total:0),w.error){let f=w.error.code;if(f==="dns")return n(`* Could not resolve host: ${i.hostname}
* Closing connection
`),c(6,`Could not resolve host: ${i.hostname}`);if(f==="refused")return n(`* connect to ${de} port ${T} failed: Connection refused
* Failed to connect to ${i.hostname} port ${T} after ${se} ms: Couldn't connect to server
* Closing connection
`),c(7,`Failed to connect to ${i.hostname} port ${T} after ${se} ms: Couldn't connect to server`);if(f==="timeout"){let C=Math.round(1e3*+(t.ct??t.m??134));return await o.wait(600),c(28,`Failed to connect to ${i.hostname} port ${T} after ${C+1} ms: ${t.ct||t.m?"Timeout was reached":"Couldn't connect to server"}`)}return f==="dropped"?(n(`* Empty reply from server
* Closing connection
`),c(52,"Empty reply from server")):(n(`* Connected to ${i.hostname} (${de}) port ${T}
* ALPN: curl offers ${Y.join(",")}
* TLSv1.3 (OUT), TLS handshake, Client hello (1):
*  CAfile: /etc/ssl/certs/ca-certificates.crt
*  CApath: /etc/ssl/certs
`),f==="tls"?(n(`* OpenSSL/3.0.13: error:0A00010B:SSL routines::wrong version number
* Closing connection
`),c(35,"OpenSSL/3.0.13: error:0A00010B:SSL routines::wrong version number")):f==="version"?(n(`* TLSv1.3 (IN), TLS alert, protocol version (582):
* OpenSSL/3.0.13: error:0A00042E:SSL routines::tlsv1 alert protocol version
* Closing connection
`),c(35,"OpenSSL/3.0.13: error:0A00042E:SSL routines::tlsv1 alert protocol version")):w.problem.kind==="name"?(n(Qe(w,i.hostname,Y,!0,!1,m)+`*  SSL: ${w.problem.text}
* Closing connection
* TLSv1.3 (OUT), TLS alert, close notify (256):
`),c(60,`SSL: ${w.problem.text}`,Ae)):(n(`* TLSv1.3 (IN), TLS handshake, Server hello (2):
* TLSv1.3 (IN), TLS handshake, Encrypted Extensions (8):
* TLSv1.3 (IN), TLS handshake, Certificate (11):
* TLSv1.3 (OUT), TLS alert, unknown CA (560):
* SSL certificate problem: ${w.problem.text}
* Closing connection
`),c(60,`SSL certificate problem: ${w.problem.text}`,Ae)))}let Z=w.proto==="h2";e.req=(e.req??0)+K.length-(Z?2:0),G?n(`* Found bundle for host: 0x5b7c81e2d0a0 [${Z?"can multiplex":"serially"}]
* Re-using existing connection with host ${i.hostname}
`):(P||n(`* Connected to ${i.hostname} (${de}) port ${T}
`),w.tls&&n(Qe(w,i.hostname,Y,!1,t.k,m)),S("}",w.tls),n(Z?`* using HTTP/2
`:w.tls?`* using HTTP/1.x
`:""),e.conns.set(I,e.n++));let pe=K.slice(0,K.indexOf(`\r
\r
`)).split(`\r
`);if(Z){let f=e.str=G?(e.str??-1)+2:1,[C,B]=pe[0].split(" ");n(`* [HTTP/2] [${f}] OPENED stream for ${I}${B}
* [HTTP/2] [${f}] [:method: ${C}]
* [HTTP/2] [${f}] [:scheme: https]
* [HTTP/2] [${f}] [:authority: ${v.get("host")}]
* [HTTP/2] [${f}] [:path: ${B}]
`+pe.slice(1).filter(ue=>!/^(host|connection):/i.test(ue)).map(ue=>{let _e=ue.indexOf(":");return`* [HTTP/2] [${f}] [${ue.slice(0,_e).toLowerCase()}:${ue.slice(_e+1)}]
`}).join("")),pe[0]=`${C} ${B} HTTP/2`}if(S("}",w.tls),n(pe.map(f=>`> ${f}${u}
`).join("")+`>${u}
`+(W&&m?`} [${W} bytes data]
`:"")),W||S("{",w.tls),w.tls?.version==="1.3"&&!G){for(let f of[281,297])n(`* TLSv1.3 (IN), TLS handshake, Newsession Ticket (4):
`+(m?`{ [${f} bytes data]
`:""));n(`* old SSL session ID is stale, removing
`),S("{",1)}if(w.waiting||w.hang){let f=+(t.m??0)*1e3;if(await o.wait(f?Math.min(1500,f):1800),f&&f<6e4)return n(`* Operation timed out after ${Math.round(f)} milliseconds with 0 bytes received
* Closing connection
`),c(28,`Operation timed out after ${Math.round(f)} milliseconds with 0 bytes received`);if(a.skip(6e4),A.total+=6e4,w.late){let C=Be(w.late);d={status:C.status,reason:C.reason,headers:C.headers,body:C.body,raw:w.late,close:!0,delay:0}}else return n(`* Empty reply from server
* Closing connection
`),c(52,"Empty reply from server")}else d=w.replies.at(-1);if(t.m&&d.delay+A.total>+t.m*1e3)return await o.wait(700),c(28,`Operation timed out after ${Math.round(+t.m*1e3)+1} milliseconds with 0 bytes received`);d.delay>5e3&&a.skip(d.delay),await o.wait(Math.min(260,20+d.delay/8)),ke=Z?"2":d.headers&&/^HTTP\/1\.0/.test(d.raw)?"1.0":"1.1",A.start=A.total+se+d.delay,A.total=A.start+Math.ceil(d.body.length/4e3);let ie=d.raw.slice(0,d.raw.length-(d.wire??d.body).length).replace(/\r/g,"").replace(/^(HTTP\/2 \d+)(?=\n)/,"$1 ");Ee+=ie.length+ie.split(`
`).length-1;{let f=(t.L||t["L-t"])&&g!=="GET"&&g!=="HEAD"&&W&&d.status>=300&&d.status<400;n(ie.split(`
`).slice(0,-1).map(C=>(f&&/^location:/i.test(C)?`* Please rewind output before next send
`:"")+(C?`< ${C}`:"<")+u+`
`+(f&&Z&&/^location:/i.test(C)?`* Keep sending data to get tossed away
`:"")).join("")),f&&Z&&(e.toss=!0)}if(l)for(let f of d.headers.all("set-cookie")){let C=l.set(f,N);if(C.ok){let B=C.cookie;n(`* Added cookie ${B.name}="${B.value}" for domain ${B.domain}, path ${B.path}, expire ${B.expires?Math.floor(B.expires/1e3):0}
`)}}o.sh.note("http",N,d.status),re=d.body;let Ue=d.headers.get("location"),he=(t.L||t["L-t"])&&Ue&&d.status>=300&&d.status<400&&d.status!==304;if(O+=ie,(he&&t.i||he&&t.I)&&($+=k(p(ie))),d.body&&m&&t.v&&!he&&n(`{ [${d.body.length} bytes data]
`),he){if(d.body&&n(`* Ignoring the response-body
`),e.toss&&(n(`* we are done reading and this is set to close, stop send
`),e.toss=!1),n(d.close?`* Closing connection
`:`* Connection #${e.conns.get(I)} to host ${i.hostname} left intact
`),d.close&&e.conns.delete(I),++L>+(t.maxr??50))return(!t.s||t.S)&&o.err(`curl: (47) Maximum (${t.maxr??50}) redirects followed
`),47;let f=ee(Ue,N);if(!f)return c(3,"URL using bad/illegal format or missing URL");if(n(`* Issue another request to this URL: '${f.href}'
`),!["http:","https:"].includes(f.protocol))return c(1,`Protocol "${f.protocol.slice(0,-1)}" not supported or disabled in libcurl`);i=f,U=f.pathname+f.search,(g==="POST"&&(d.status===301&&!t.p301||d.status===302&&!t.p302||d.status===303&&!t.p303)||d.status===303&&g!=="HEAD"&&g!=="GET")&&(t.X||n(`* Switch from POST to GET
`),g="GET",y="",M=null);continue}d.close&&e.conns.delete(I),e.end=d.close?`* Closing connection
`:`* Connection #${e.conns.get(I)} to host ${i.hostname} left intact
`,O=ie;break}if(e.from&&d.status===200)return c(33,"HTTP server does not seem to support byte ranges. Cannot resume.");if(e.from&&d.status===416)return n(e.end),0;if(e.again&&[408,429,500,502,503,504].includes(d.status))return e.wait=Math.min(3600,+d.headers.get("retry-after")||0),0;t.raw&&d.wire!==void 0&&(re=d.wire),t.D&&(t.D==="-"?r&&r!=="-"?o.out(k(O.replace(/\n/g,`\r
`))):$+=k(p(O)):$e(o,t.D,k(O.replace(/\n/g,`\r
`))));let oe=re;t.compressed&&/gzip/i.test(d.headers.get("content-encoding")??"")&&(oe=await Fe(oe)??oe);let Ne=(t.f||t.fwb)&&d.status>=400;if(Ne&&!t.fwb)return(!t.s||t.S)&&o.err(`curl: (22) The requested URL returned error: ${d.status}
`),n(e.end),Pe(),22;let _=r===!0?ne(i.pathname):r;if(r===!0&&t.J){let b=/filename="?([^";]+)"?/i.exec(d.headers.get("content-disposition")??"");b&&(_=ne(b[1]))}if(r===!0&&!_)return c(23,"Remote file name has no length!");let V=(t.i||t.I?k(p(O)):"")+(t.I?"":oe),Re=d.headers.get("content-type"),Ie=!t.s&&!t.npm&&!t.I&&(_&&_!=="-"||!o.tty);if(Ie&&e.from&&o.err(`** Resuming transfer from byte position ${e.from}
`),Ie&&o.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${J(V.length,5)}  100 ${J(V.length,5)}    0 ${J(W,5)}  ${J(Math.round(V.length/Math.max(.01,A.total/1e3)),5)}  ${J(W?Math.round(W/Math.max(.01,A.total/1e3)):0,5)} --:--:-- --:--:-- --:--:-- ${J(Math.round(V.length/Math.max(.01,A.total/1e3)),5)}
`),_&&_!=="-"){t.mk&&_.includes("/")&&o.vfs.mkdir(o.abs(_.slice(0,_.lastIndexOf("/"))),o.who,{parents:!0});try{$e(o,_,(e.from&&d.status===206&&t.C==="-"?q(o,_):"")+$+V,t.i?"text/plain":Re)}catch(b){return o.err(`Warning: Failed to open the file ${_}: ${b.message}
`),c(23,"Failure writing output to destination")}}else{if(/\x00/.test(oe)&&o.tty&&!_&&!t.I)return o.out(H($+(t.i?k(O):""))),o.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell 
Warning: curl to output it to your terminal anyway, or consider "--output 
Warning: <FILE>" to save to a file.
`),n(`* Failure writing output to destination
* Closing connection
`),23;o.out(me(Re??"text/plain")&&!(d.headers.get("content-encoding")&&oe===re)||!/[\x80-\xff]/.test(V)?H($+V):$+V)}if(n(e.end),Pe(),Ne)return(!t.s||t.S)&&o.err(`curl: (22) The requested URL returned error: ${d.status}
`),22;return 0;function Pe(){if(!t.w)return;let b=t.w[0]==="@"?H(q(o,t.w.slice(1))):t.w,T=E=>(E/1e3).toFixed(6),I=d.headers.get("location"),N={http_code:J(d.status,3).replace(/ /g,"0"),response_code:d.status,content_type:d.headers.get("content-type")??"",url_effective:`${i.protocol}//${i.host}${U==="/"&&!/\/$/.test(s)&&!L?"/":U}`,url:s,redirect_url:I&&d.status>=300&&d.status<400?ee(I,`${i.protocol}//${i.host}${U}`)?.href??"":"",num_redirects:L,num_connects:e.n,num_headers:d.headers.list.length,size_download:t.I?0:re.length,size_header:Ee,size_upload:W,size_request:e.req??0,speed_download:Math.round(re.length/(A.total/1e3)),time_total:T(A.total),time_namelookup:T(A.dns),time_connect:T(A.conn),time_appconnect:T(A.app),time_pretransfer:T(A.app||A.conn),time_starttransfer:T(A.start),time_redirect:T(0),remote_ip:w.ip,remote_port:te(i),local_ip:a.me,http_version:ke,scheme:i.protocol.slice(0,-1).toUpperCase(),method:t.X??g,exitcode:0,errormsg:"",filename_effective:_??"",ssl_verify_result:w.problem?.num??0,header_json:"{"+[...new Set(d.headers.list.map(([E])=>E.toLowerCase()))].map(E=>`"${E}":[${d.headers.all(E).map(R=>JSON.stringify(R)).join(",")}]`).join(`,
`)+`
}
`};o.out(b.replace(/%header\{([^}]+)\}/g,(E,R)=>d.headers.get(R)??"").replace(/%\{([\w.]+)\}/g,(E,R)=>R in N?N[R]:(o.err(`curl: unknown --write-out variable: '${R}'
`),"")).replace(/%%/g,"%").replace(/\\([nrt])/g,(E,R)=>({n:`
`,r:"\r",t:"	"})[R]))}}var ft=async(e,s)=>{let r=!1,o=s.finally(()=>{r=!0});for(;!r;)await e.wait(60);return o},Je=e=>ae("%b %e %H:%M:%S %Y GMT",e),pt=e=>/RSA/.test(e)?`RSA (${e.split(" ")[1]}/${+e.split(" ")[1]>=4096?152:112} Bits/secBits)`:/384/.test(e)?"EC/secp384r1 (384/192 Bits/secBits)":"EC/prime256v1 (256/128 Bits/secBits)";function Qe(e,s,r,o,t,a){let l=e.tls,n=e.cert,u=l.version==="1.3",p=`TLSv${l.version}`,m=[`ALPN: curl offers ${r.join(",")}`,`TLSv${u||l.version==="1.2"&&l.offered?.includes("1.3")?"1.3":l.version} (OUT), TLS handshake, Client hello (1):`,...t?[]:[" CAfile: /etc/ssl/certs/ca-certificates.crt"," CApath: /etc/ssl/certs"],`${p==="TLSv1.3"||l.offered?.includes("1.3")?"TLSv1.3":p} (IN), TLS handshake, Server hello (2):`,...u?[`${p} (IN), TLS handshake, Encrypted Extensions (8):`,`${p} (IN), TLS handshake, Certificate (11):`,`${p} (IN), TLS handshake, CERT verify (15):`,`${p} (IN), TLS handshake, Finished (20):`,`${p} (OUT), TLS change cipher, Change cipher spec (1):`,`${p} (OUT), TLS handshake, Finished (20):`]:[`${p} (IN), TLS handshake, Certificate (11):`,`${p} (IN), TLS handshake, Server key exchange (12):`,`${p} (IN), TLS handshake, Server finished (14):`,`${p} (OUT), TLS handshake, Client key exchange (16):`,`${p} (OUT), TLS change cipher, Change cipher spec (1):`,`${p} (OUT), TLS handshake, Finished (20):`,`${p} (IN), TLS handshake, Finished (20):`],`SSL connection using ${p} / ${l.cipher} / ${l.group} / ${/RSA/.test(n.key)?"RSASSA-PSS":"id-ecPublicKey"}`,`ALPN: server ${l.alpn?"accepted "+l.alpn:"did not agree on a protocol. Uses default."}`,"Server certificate:",` subject: ${F(n,1)}`,` start date: ${Je(n.from)}`,` expire date: ${Je(n.to)}`];if(!o&&!t){let h=n.san.find(i=>i===s||i.startsWith("*."));m.push(` subjectAltName: host "${s}" matched cert's "${h??n.cn}"`)}o?m.push(` subjectAltName does not match ${s}`):m.push(` issuer: ${F(n.issuer,1)}`,e.problem?` SSL certificate verify result: ${e.problem.text.replace(/^no alternative.*/,"ok")} (${e.problem.num}), continuing anyway.`:" SSL certificate verify ok.",...[n,...n.self?[]:n.chain].map((h,i)=>`  Certificate level ${i}: Public key type ${pt(h.key)}, signed using ${i===0&&n.by==="inter"?"ecdsa-with-SHA384":"sha256WithRSAEncryption"}`));let S=u?[512,122,41,1238,80,52,1,52]:[226,106,1233,114,4,37,1,16,16],c=0;return m.map(h=>{let i=`* ${h}
`;if(!a||!/^TLSv[\d.]+ \((OUT|IN)\)/.test(h))return i;let y=S[c++]??40,M=/\(OUT\)/.test(h)?"}":"{";return(c===1?`} [5 bytes data]
`:c===2?`{ [5 bytes data]
`:"")+i+`${M} [${y} bytes data]
`}).join("")}async function ht(e){let s=ce(e),r=!1,o=!1,t=null,a=!1,l=[],n=[];for(let c=0;c<e.args.length;c++){let h=e.args[c];if(h==="-q"||h==="--quiet")r=!0;else if(h==="-S"||h==="--server-response")o=!0;else if(h==="-O")t=e.args[++c];else if(/^-[qS]*O/.test(h))r||=h.includes("q"),o||=h.includes("S"),t=h.slice(h.indexOf("O")+1)||e.args[++c];else if(h==="--spider")a=!0;else if(h.startsWith("--header="))l.push(h.slice(9));else if(h==="--header")l.push(e.args[++c]);else{if(h[0]==="-"&&h!=="-")throw new j(`wget: unrecognized option '${h}'
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`,2);n.push(h)}}if(!n.length)throw new j(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let u=c=>{r||e.err(c)},p=()=>ae("%F %T",e.sh.now()),m=ee(/^\w+:/.test(n[0])?n[0]:"http://"+n[0]);if(!m)return e.err(`${n[0]}: Invalid URL.
`),1;let S=ne(m.pathname)||"index.html";for(let c=0;c<20;c++){let h=te(m);u(`--${p()}--  ${m.href}
`);let i=await s.send({url:m,via:"wget",method:a?"HEAD":"GET",headers:[["Host",m.host],["User-Agent","Wget/1.21.4"],["Accept","*/*"],["Accept-Encoding","identity"],["Connection","Keep-Alive"],...l.map(x=>[x.split(":")[0],x.slice(x.indexOf(":")+1).trim()])]});if(i.error?.code==="dns")return u(`Resolving ${m.hostname} (${m.hostname})... failed: Name or service not known.
wget: unable to resolve host address '${m.hostname}'
`),4;if(u(`Resolving ${m.hostname} (${m.hostname})... ${i.ip}
Connecting to ${m.hostname} (${m.hostname})|${i.ip}|:${h}... `),["refused","timeout"].includes(i.error?.code))return u(`failed: ${i.error.code==="refused"?"Connection refused":"Connection timed out"}.
`),4;if(u(`connected.
`),i.error?.code==="cert")return e.err(`ERROR: cannot verify ${m.hostname}'s certificate, issued by '${F(i.cert.issuer,1).replace(/; /g,",")}':
  ${i.problem.title}.
To connect to ${m.hostname} insecurely, use \`--no-check-certificate'.
`),5;if(i.error||!i.replies.length)return e.err(`Unable to establish SSL connection.
`),4;let y=i.replies[0];u(`HTTP request sent, awaiting response... ${o?`
`+y.raw.slice(0,y.raw.indexOf(`\r
\r
`)).split(`\r
`).map(x=>"  "+x).join(`
`):`${y.status} ${y.reason}`}
`),e.sh.note("http",m.href,y.status);let M=y.headers.get("location");if(M&&y.status>=300&&y.status<400){if(u(`Location: ${M} [following]
`),m=ee(M,m.href),!m)return 1;continue}if(y.status>=400)return u(`${p()} ERROR ${y.status}: ${y.reason}.
`),8;if(a)return u(`Remote file exists.

`),0;if(t==="-")return e.out(me(y.headers.get("content-type")??"")?H(y.body):y.body),0;let v=t??S;if(!t)for(let x=1,D=v;e.vfs.exists(e.abs(v));x++)v=`${D}.${x}`;return u(`Length: ${y.body.length} (${Ce(y.body.length)}) [${(y.headers.get("content-type")??"").split(";")[0]}]
Saving to: '${v}'

`),$e(e,v,y.body,y.headers.get("content-type")),u(`${v.slice(0,20).padEnd(20)}100%[===================>] ${J(Ce(y.body.length),7)}  --.-KB/s    in 0s

${p()} (42.1 MB/s) - '${v}' saved [${y.body.length}/${y.body.length}]

`),0}return e.err(`20 redirections exceeded.
`),8}var mt={80:"http",443:"https",22:"ssh",8080:"http-alt",25:"smtp",53:"domain"},tt=async(e,s,{crlf:r}={})=>{let o="";for(;;){let t=await e.term.ask("");if(o+=t+(r?`\r
`:`
`),!Me(o.replace(/\r?\n/g,`\r
`)).incomplete||/^(\r?\n){3,}$/.test(o)){if(await s(o))return;o=""}}};async function Ze(e){let s=ce(e),r=!1,o=!1,t=!1,a=[];for(let S=0;S<e.args.length;S++){let c=e.args[S];if(c[0]==="-"&&c.length>1)for(let h=1;h<c.length;h++){let i=c[h];if(i==="v")r=!0;else if(i==="z")o=!0;else if(i==="C")t=!0;else{if(i==="l")throw new j("nc: this lab has no visitors, so there is nothing to listen for");if("wq".includes(i)){h===c.length-1&&S++;break}else if(!"nN4".includes(i))throw new j(`nc: invalid option -- '${i}'
usage: nc [-CNnvz] [-q seconds] [-w timeout] [destination] [port]`)}}else a.push(c)}if(a.length<2)throw new j(a.length?"nc: missing port number":"usage: nc [-CNnvz] [-q seconds] [-w timeout] [destination] [port]");let[l,n]=[a[0],+a[1]];if(!(n>0&&n<65536))throw new j(`nc: port number invalid: ${a[1]}`);let u=s.resolve(l);if(!u)return e.err(`nc: getaddrinfo for host "${l}" port ${n}: Name or service not known
`),1;if(n===22&&(s.m.net?.up?.includes(u)||u===s.me))return(r||o)&&e.err(`Connection to ${l} (${u}) 22 port [tcp/ssh] succeeded!
`),o||e.out(`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),0;let p=await s.exchange({host:l,port:n,ip:u,via:"nc"});if(p.error)return p.error.code==="timeout"&&await e.wait(900),(r||p.error.code!=="refused"||o)&&(r||o)&&e.err(`nc: connect to ${l} (${u}) port ${n} (tcp) failed: ${p.error.code==="refused"?"Connection refused":"Connection timed out"}
`),1;if((r||o)&&e.err(`Connection to ${l} (${u}) ${n} port [tcp/${mt[n]??"*"}] succeeded!
`),o)return 0;let m=async S=>{let c=await s.exchange({host:l,port:n,ip:u,raw:S,via:"nc"});return await e.wait(60),c.waiting?(e.out(H(c.raw)),await e.wait(1500),s.skip(6e4),e.out(H(c.late??"")),e.err(`
(The server waited 60 seconds: ${c.waiting}.)
`),!0):(e.out(H(c.raw)),c.closed)};return e.sh.note("nc",l),e.stdin!=null&&(!e.tty||e.stdin!=="")?(e.stdin&&await m(k(t?e.stdin.replace(/\r?\n/g,`\r
`):e.stdin)),0):(e.stdin===null&&e.tty&&await tt(e,S=>m(k(S)),{crlf:t}),0)}async function gt(e){let s=ce(e),[r,...o]=e.args,t=g=>{let $=o.indexOf("-"+g);return $<0?void 0:o[$+1]},a=g=>o.includes("-"+g);if(r==="version")return e.out(`OpenSSL 3.0.13 30 Jan 2024 (Library: OpenSSL 3.0.13 30 Jan 2024)
`),0;if(r==="rand"){let g=Math.min(4096,+(o.find(L=>/^\d+$/.test(L))??16)),$=crypto.getRandomValues(new Uint8Array(g)),O="";for(let L of $)O+=String.fromCharCode(L);return e.out(a("hex")?[...$].map(L=>L.toString(16).padStart(2,"0")).join("")+`
`:a("base64")?btoa(O)+`
`:O),0}if(r==="x509"){let g;try{g=t("in")?H(q(e,t("in"))):e.stdin??""}catch(w){return e.err(`Can't open "${t("in")}" for reading, ${w.message}
`),1}let $=Le(g);if(!$)return e.err(`Could not read certificate from <stdin>
Unable to load certificate
`),1;let O=w=>ae("%b %e %H:%M:%S %Y GMT",w),L=[],d=$.serial.toUpperCase();if(a("serial")&&L.push(`serial=${d}`),a("subject")&&L.push(`subject=${F($)}`),a("issuer")&&L.push(`issuer=${F($.issuer)}`),(a("dates")||a("startdate"))&&L.push(`notBefore=${O($.from)}`),(a("dates")||a("enddate"))&&L.push(`notAfter=${O($.to)}`),a("fingerprint")&&L.push(`sha256 Fingerprint=${$.print.toUpperCase().match(/../g).join(":")}`),t("ext")==="subjectAltName"&&L.push("X509v3 Subject Alternative Name: ","    "+$.san.map(w=>"DNS:"+w).join(", ")),a("checkend")){let w=$.to>e.sh.now()+ +t("checkend")*1e3;return L.push(w?"Certificate will not expire":"Certificate will expire"),e.out(L.join(`
`)+`
`),w?0:1}return a("text")&&L.push(`Certificate:
    Data:
        Version: 3 (0x2)
        Serial Number:
            ${d.toLowerCase().match(/../g).join(":")}
        Signature Algorithm: ${$.by==="inter"?"ecdsa-with-SHA384":"sha256WithRSAEncryption"}
        Issuer: ${F($.issuer)}
        Validity
            Not Before: ${O($.from)}
            Not After : ${O($.to)}
        Subject: ${F($)}
        Subject Public Key Info:
            Public Key Algorithm: ${/RSA/.test($.key)?"rsaEncryption":"id-ecPublicKey"}
        X509v3 extensions:
            X509v3 Extended Key Usage: 
                TLS Web Server Authentication
            X509v3 Basic Constraints: critical
                CA:FALSE
            X509v3 Subject Alternative Name: 
                ${$.san.map(w=>"DNS:"+w).join(", ")}`),e.sh.note("x509",$.cn),a("noout")||L.push(g.slice(g.indexOf("-----BEGIN"),g.indexOf("-----END CERTIFICATE-----")+25)),e.out(L.join(`
`)+`
`),0}if(r!=="s_client"){if(!r)throw new j(`help:

Standard commands in this lab: s_client  x509  rand  version`,1);return e.err(`Invalid command '${r}'; type "help" for a list. This lab knows s_client, x509, rand and version.
`),1}let l=t("connect")??o.find((g,$)=>/:\d+$/.test(g)&&o[$-1]?.[0]!=="-")??"",n=/^\[?([^\]]*?)\]?:(\d+)$/.exec(l);if(!n)throw new j(`s_client: Use -connect host:port
s_client: Use -help for summary.`,1);let[,u,p]=n,m=a("tls1_2")?["1.2"]:a("tls1_3")?["1.3"]:a("tls1_1")?["1.1"]:a("tls1")?["1.0"]:["1.2","1.3"],S={host:u,port:+p,tls:!0,via:"openssl",offer:m,sni:t("servername")??u,alpn:(t("alpn")??"http/1.1").split(","),insecure:!0},c=await s.exchange(S);if(c.error?.code==="dns")return e.err(`40A7E1D2B17F0000:error:10080002:BIO routines:BIO_lookup_ex:system lib:../crypto/bio/bio_addr.c:738:Name or service not known
connect:errno=22
`),1;if(["refused","timeout"].includes(c.error?.code))return e.err(`40A7E1D2B17F0000:error:8000006F:system library:BIO_connect:Connection refused:../crypto/bio/bio_sock2.c:114:calling connect()
connect:errno=111
`),1;if(c.error)return e.out(`CONNECTED(00000003)
`),e.err(`40A7E1D2B17F0000:error:${c.error.code==="tls"?"0A00010B:SSL routines:ssl3_get_record:wrong version number":"0A00042E:SSL routines:ssl3_read_bytes:tlsv1 alert protocol version:SSL alert number 70"}
`),e.out(`---
no peer certificate available
---
No client certificate CA names sent
---
SSL handshake has read 7 bytes and written 293 bytes
---
New, (NONE), Cipher is (NONE)
`),1;let h=c.cert,i=c.tls,y=[h,...h.missing?[]:h.chain.filter(g=>!g.self||h.by!=="inter")],M=h.self?h:h.chain.at(-1),x=c.problem?.kind==="name"?null:c.problem;e.err([...y,...h.by==="inter"&&!h.missing?[M]:[]].reverse().map((g,$,O)=>`depth=${O.length-1-$} ${F(g)}
${x&&$===(x.kind==="expired"||x.kind==="early"?O.length-1:0)?`verify error:num=${x.num}:${x.text}
${x.kind==="expired"?`notAfter=${ae("%b %e %H:%M:%S %Y GMT",h.to)}
`:""}`:""}verify return:1
`).join(""));let D=g=>ae("%b %e %H:%M:%S %Y GMT",g);!a("quiet")&&!a("brief")&&e.out(`CONNECTED(00000003)
---
Certificate chain
${y.map((g,$)=>` ${$} s:${F(g)}
   i:${F($===0?h.issuer:g.self?g:h.chain[$]??M)}
   a:PKEY: ${/RSA/.test(g.key)?"rsaEncryption, "+g.key.split(" ")[1]:"id-ecPublicKey, "+(/384/.test(g.key)?384:256)} (bit); sigalg: ${g.by==="inter"?"ecdsa-with-SHA384":"RSA-SHA256"}
   v:NotBefore: ${D(g.from)}; NotAfter: ${D(g.to)}
${a("showcerts")&&!$?xe(h):""}`).join("")}---
Server certificate
${a("showcerts")?"":xe(h)}subject=${F(h)}
issuer=${F(h.issuer)}
---
No client certificate CA names sent
Peer signing digest: SHA256
Peer signature type: ${/RSA/.test(h.key)?"RSA-PSS":"ECDSA"}
Server Temp Key: X25519, 253 bits
---
SSL handshake has read 2614 bytes and written 393 bytes
Verification${x?" error: "+x.text:": OK"}
---
New, TLSv${i.version}, Cipher is ${i.cipher}
Server public key is ${/RSA/.test(h.key)?h.key.split(" ")[1]:256} bit
Secure Renegotiation IS NOT supported
Compression: NONE
Expansion: NONE
${i.alpn?"ALPN protocol: "+i.alpn:"No ALPN negotiated"}
Early data was not sent
Verify return code: ${x?`${x.num} (${x.text})`:"0 (ok)"}
---
`),a("brief")&&e.err(`CONNECTION ESTABLISHED
Protocol version: TLSv${i.version}
Ciphersuite: ${i.cipher}
Peer certificate: ${F(h)}
Hash used: SHA256
Verification${x?" error: "+x.text:": OK"}
`),e.sh.note("s_client",u);let U=async g=>{let $=await s.exchange({...S,raw:g});return await e.wait(60),e.out(H($.raw||$.late||"")),$.closed||$.late?(e.out(`closed
`),!0):!1};if(e.stdin!=null){let g=a("crlf")?e.stdin.replace(/\r?\n/g,`\r
`):e.stdin;return g.trim()&&await U(k(g)),a("quiet")||e.err(`DONE
`),0}return e.tty&&await tt(e,g=>U(k(g)),{crlf:!0}),0}var nt=e=>[...String(e).matchAll(/-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g)].map(s=>Le(s[0])?.cn).filter(Boolean),$t=(e,s)=>{let r;try{r=H(q(e,s))}catch{return null}let o=nt(r);return o.length?new Set(o):null},wt="/usr/local/share/ca-certificates";function yt(e){let s=ce(e),r=e.vfs;if(e.who.name!=="root"&&e.who.uid!==0)return e.err(`/usr/sbin/update-ca-certificates: cannot create /etc/ssl/certs/ca-certificates.crt.new: Permission denied
`),1;let o=new Set;for(let[n,u]of r.tryGet(wt)?.c??[])if(/\.crt$/.test(n)&&u.t==="f")for(let p of nt(u.data))o.add(p);let t=s.ownCas??new Set,a=[...o].filter(n=>!t.has(n)),l=[...t].filter(n=>!o.has(n));for(let n of l)s.trust.delete(n);for(let n of a)s.trust.add(n);return s.ownCas=o,e.out(`Updating certificates in /etc/ssl/certs...
${a.length} added, ${l.length} removed; done.
Running hooks in /etc/ca-certificates/update.d...
done.
`),e.sh.note("ca-updated",String(a.length)),0}var bt=ve.host,St=ve.dig,rt=e=>/^\d+(\.\d+){3}$/.test(e??""),we=e=>e.split(".").reverse().join(".")+".in-addr.arpa",ot=(e,s)=>ce(e)?.conf.ptr?.[s],Tt=e=>{let s=e.args.find(o=>o[0]!=="-");if(!rt(s))return bt(e);let r=ot(e,s);return r?(e.out(`${we(s)} domain name pointer ${r}.
`),0):(e.out(`Host ${we(s)}. not found: 3(NXDOMAIN)
`),1)},vt=e=>{let s=e.args.indexOf("-x"),r=e.args[s+1];if(s<0||!rt(r))return St(e);let o=ot(e,r);return e.args.includes("+short")?(o&&e.out(o+`.
`),0):(e.out(`
; <<>> DiG 9.18.28 <<>> -x ${r}
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: ${o?"NOERROR":"NXDOMAIN"}, id: 41822

;; QUESTION SECTION:
;${we(r)}.	IN	PTR
${o?`
;; ANSWER SECTION:
${we(r)}.	3600	IN	PTR	${o}.
`:""}
;; Query time: 2 msec
;; SERVER: 127.0.0.53#53(127.0.0.53) (UDP)

`),0)},Ct={host:Tt,dig:vt,"update-ca-certificates":yt,nginx:Ke,curl:dt,wget:ht,nc:Ze,openssl:gt,netcat:Ze,ncat:void 0};delete Ct.ncat;export{gt as a,Ct as b};
