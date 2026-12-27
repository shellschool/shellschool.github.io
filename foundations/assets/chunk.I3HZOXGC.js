import{c as m,h as T,i as x,q as w}from"./chunk.DARE4Q36.js";import{a as u,d as g,i as b}from"./chunk.M2FWXG5W.js";var S=`
Accept|q|The types that the client can use, best first. "q" is a rank from 0 to 1.
Accept-Encoding|q|The kinds of compression that the client understands, such as gzip.
Accept-Language|q|The languages that the person prefers.
Accept-Ranges|a|The server can also send only a part of this file.
Access-Control-Allow-Credentials|a|CORS: the other site may read the answer even though cookies were sent.
Access-Control-Allow-Headers|a|CORS: these extra headers are allowed.
Access-Control-Allow-Methods|a|CORS: these methods are allowed.
Access-Control-Allow-Origin|a|CORS: scripts of this origin may read the answer. * means everybody.
Access-Control-Expose-Headers|a|CORS: scripts may also read these headers.
Access-Control-Max-Age|a|CORS: how many seconds the browser may remember the preflight answer.
Access-Control-Request-Headers|q|CORS preflight: the script wants to send these headers.
Access-Control-Request-Method|q|CORS preflight: the script wants to use this method.
Age|a|A cache on the way has kept this answer for so many seconds.
Allow|a|The methods that work at this address. It belongs to status 405 and to OPTIONS.
Alt-Svc|a|The same service is also available in another way, for example over HTTP/3.
Authorization|q|Proof of who you are. Basic holds a name and password, Bearer holds a token. Keep it secret.
Cache-Control|b|Rules for every cache: who may keep the answer, and for how long.
Clear-Site-Data|a|The browser should delete what it has stored for this site.
Connection|b|What happens to the connection afterwards: keep-alive or close. Only in HTTP/1.
Content-Disposition|b|"attachment" means: save it as a file, and this is the name.
Content-Encoding|b|The body was compressed like this. The browser unpacks it first.
Content-Language|b|The language of the text.
Content-Length|b|The size of the body in bytes. The other side reads exactly so many.
Content-Location|a|The address of exactly this version of the document.
Content-Range|a|Which part of the file this is, and how large the whole file is.
Content-Security-Policy|a|Where the page may load scripts, pictures and other things from. It limits the damage of injected code.
Content-Security-Policy-Report-Only|a|A policy that only reports, and does not block. Good for testing.
Content-Type|b|What the body is, and how its letters are stored (charset).
Cookie|q|The cookies that the browser keeps for this site.
Cross-Origin-Opener-Policy|a|Separates this page from pages of other origins that opened it.
Cross-Origin-Resource-Policy|a|Which sites may load this file.
Date|a|When the server made this answer.
ETag|a|A name for exactly this version. If the content changes, the name changes.
Expect|q|100-continue: the client waits for a "go ahead" before it sends a large body.
Expires|a|The old way to say how long an answer stays fresh. Cache-Control: max-age wins.
Forwarded|q|The standard way for a proxy to say who asked it, and how.
From|q|An e-mail address of the person behind a robot.
Host|q|The name of the site. One server can hold many sites, so it is the only header that HTTP/1.1 requires.
Idempotency-Key|q|If the same key arrives twice, the server does the work only once.
If-Match|q|Do it only if the document is still this version. Protects the work of others.
If-Modified-Since|q|Send it only if it changed after this time. Otherwise 304.
If-None-Match|q|Send it only if the version is another one. Otherwise 304.
If-Range|q|Send the missing part, but only if the file has not changed.
Keep-Alive|b|How long the connection stays open.
Last-Modified|a|When the document changed for the last time.
Link|a|Links that belong to the document, for example the next page of a list.
Location|a|Where to go now, or where the new thing is.
Max-Forwards|q|How many proxies may pass this on. Used with TRACE.
Origin|q|The site whose page started this request. A script cannot fake it.
Permissions-Policy|a|Which functions the page may use: camera, microphone, location.
Pragma|b|A very old word for Cache-Control: no-cache.
Proxy-Authorization|q|Name and password for the proxy, not for the site.
Purpose|q|The browser fetches this early, before anybody clicked.
Range|q|Only this part of the file, counted in bytes from 0.
RateLimit-Limit|a|How many requests are allowed in a time window.
RateLimit-Remaining|a|How many requests are left.
Referer|q|The page that you came from. The spelling mistake is part of the standard since 1996.
Referrer-Policy|a|How much of the address other sites may see in Referer.
Retry-After|a|Come back after so many seconds, or at this time.
Sec-Fetch-Dest|q|What the browser wants to do with it: a page, a picture, a script.
Sec-Fetch-Mode|q|How it was started: by a link (navigate), by a script (cors), by a tag (no-cors).
Sec-Fetch-Site|q|Was it started by the same site, or by another one?
Sec-Fetch-User|q|A person clicked.
Server|a|The program on the server. The version is a gift for attackers, so many hide it.
Server-Timing|a|How long the parts of the work took on the server.
Set-Cookie|a|Please keep this, and send it back with every request.
Strict-Transport-Security|a|HSTS: use only https for this name, for so many seconds.
TE|q|Which transfer encodings the client accepts.
Trailer|b|These headers come after the body.
Transfer-Encoding|b|chunked: the body comes in pieces, because the length was not known at the start.
Upgrade|b|The client would like to switch to another protocol.
Upgrade-Insecure-Requests|q|The browser prefers https.
User-Agent|q|The program that asks. Everybody can write anything here.
Vary|a|The answer depends on these request headers, so a cache must keep them apart.
Via|b|The proxies on the way.
WWW-Authenticate|a|How to sign in here. It belongs to status 401.
X-Cache|a|Did it come from a cache? HIT means yes, MISS means no.
X-Content-Type-Options|a|nosniff: believe the Content-Type, and do not guess.
X-Forwarded-For|q|Added by a proxy: the address of the visitor. A visitor can write it as well, so trust only your own proxy.
X-Forwarded-Host|q|Added by a proxy: the name that the visitor asked for.
X-Forwarded-Proto|q|Added by a proxy: did the visitor use http or https?
X-Frame-Options|a|May other pages show this one in a frame? DENY or SAMEORIGIN.
X-Powered-By|a|The language or framework. Useful for attackers, for nobody else.
X-Request-Id|b|A number for this request, so that you find it again in every log.
X-Served-By|a|Which of several servers answered.
X-Total-Count|a|How many results there are in all.`,q=Object.fromEntries(S.trim().split(`
`).map(o=>{let[t,i,e]=o.split("|");return[t.toLowerCase(),{n:t,w:i,t:e}]})),v=o=>q[o.toLowerCase()]?.t??(/^x-/i.test(o)?"An own header of this application. The X- shows that it is not a standard.":"Not a standard header. The application uses it for itself."),M={GET:"Give me this. It must not change anything.",HEAD:"Only the headers, please, without the body.",POST:"Here is something. Work with it, or make something new.",PUT:"Store this at exactly this address, and replace what is there.",PATCH:"Change a part of it.",DELETE:"Remove it.",OPTIONS:"What may I do here?",TRACE:"Send my request back to me. Usually switched off.",CONNECT:"Proxy, please open a tunnel to this server."};function k(o,t="response"){let i=[],e=(n,d,p)=>n!==""&&i.push({t:n,h:d,k:p}),r=/\r?\n\r?\n/.exec(o),h=r?o.slice(0,r.index):o,s=r?o.slice(r.index+r[0].length):"",l=h.split(/\r?\n/),a=l[0];if(t==="response"){let n=/^(HTTP\/[\d.]+) (\d{3})(?: (.*))?$/.exec(a);n?(e(n[1],"The version of HTTP that the server uses.","ver"),e(" "),e(n[2],`${T[n[2]]?.[1]??"An unusual code."} (${n[2][0]}xx: ${x[n[2][0]]??"?"})`,"code"+n[2][0]),n[3]&&(e(" "),e(n[3],"The same as the number, for people. Programs ignore it, and HTTP/2 leaves it out.","reason"))):e(a,"This is not a status line. It should look like: HTTP/1.1 200 OK","odd")}else{let n=/^(\S+)( +)(\S+)( +)(HTTP\/\S+)$/.exec(a);if(n){e(n[1],`The method. ${M[n[1]]??"This is not a method from the standard."}`,"method"),e(n[2]);let[d,p]=n[3].split(/\?(.*)/s);e(d,"The path: what you want from this server. The name of the server is not here, it is in Host.","path"),p!==void 0&&e("?"+p,"The query: extra values, written as name=value and joined with &.","query"),e(n[4]),e(n[5],"The version of HTTP that the client speaks.","ver")}else e(a,"The request line needs three parts: method, path, version. For example: GET / HTTP/1.1","odd")}for(let n of l.slice(1)){i.push({t:`
`});let d=n.indexOf(":");if(d<1){e(n,"A header needs a name, a colon and a value.","odd");continue}let p=n.slice(0,d);e(p,v(p),"name"),e(":"+/^:[ \t]*/.exec(n.slice(d))[0].slice(1));let y=n.slice(d+1).trim();e(m(y),$(p,y)??v(p),"value")}r&&(i.push({t:`
`}),i.push({t:`↵
`,h:"The empty line. It ends the headers. Without it, the other side goes on waiting.",k:"gap"}));let c=/^content-type:\s*(.*)$/im.exec(h)?.[1];return s&&e(/[\x00-\x08]/.test(s)?`(${s.length} bytes that are not text)`:m(s,w(c).charset??"utf-8").replace(/\r\n/g,`
`),`The body, ${s.length} bytes${c?" of type "+c:""}.`,"body"),i}var f=o=>o>=172800?`${+(o/86400).toFixed(1)} days`:o>=7200?`${+(o/3600).toFixed(1)} hours`:o>=120?`${+(o/60).toFixed(1)} minutes`:`${o} seconds`;function $(o,t){let i=o.toLowerCase();if(i==="cache-control"||i==="pragma"){let e={"no-store":"nobody may keep a copy","no-cache":"a copy may be kept, but ask before every use",private:"only the browser may keep it, no shared cache",public:"every cache may keep it","must-revalidate":"never use it when it is too old",immutable:"it will never change, so do not even ask on reload","proxy-revalidate":"shared caches must ask when it is too old","no-transform":"proxies must not change it","only-if-cached":"only from the cache"},r=t.split(",").map(h=>h.trim()).map(h=>{let s=/^([\w-]+)=(\d+)$/.exec(h);return s?{"max-age":`fresh for ${f(+s[2])}`,"s-maxage":`shared caches: fresh for ${f(+s[2])}`,"stale-while-revalidate":`for ${f(+s[2])} more, use the old one and fetch a new one meanwhile`}[s[1]]:e[h]}).filter(Boolean);return r.length?"It means: "+r.join("; ")+".":null}if(i==="strict-transport-security"){let e=/max-age=(\d+)/.exec(t);return e?+e[1]?`Only https for ${f(+e[1])}${/includesub/i.test(t)?", for all names below as well":""}.`:"Forget the rule.":null}if(i==="authorization"){if(/^basic /i.test(t))return"Basic: name and password in Base64. That is no encryption, everybody can read it back.";if(/^bearer /i.test(t))return"Bearer: whoever holds this token gets in. Treat it like a key."}if(i==="set-cookie"){let e=[];/httponly/i.test(t)&&e.push("scripts cannot read it"),/;\s*secure/i.test(t)&&e.push("only over https");let r=/samesite=(\w+)/i.exec(t);return r&&e.push(`SameSite ${r[1]}`),/max-age=0|expires=.*1970/i.test(t)&&e.push("this deletes the cookie"),e.length?`A cookie: ${e.join(", ")}.`:"A cookie without any protection: no HttpOnly, no Secure, no SameSite."}if(i==="content-type"){let e=w(t);return`The body is ${e.type||"unknown"}${e.charset?`, the letters are stored as ${e.charset}`:""}${e.boundary?", and the parts are separated by the boundary":""}.`}return i==="content-length"?`The body has ${t} bytes.`:null}var H={dev:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',more:'<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',plus:'<path d="M12 5v14M5 12h14"/>',page:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',anchor:'<circle cx="12" cy="5" r="2.2"/><path d="M12 7.5V21M8 11h8M4.5 14c.5 4 3.5 6.5 7.5 7 4-.5 7-3 7.5-7"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',open:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.2"/>',storm:'<path d="M7 15a4 4 0 0 1 .5-8A5.5 5.5 0 0 1 18 8.5 3.5 3.5 0 0 1 17.5 15"/><path d="M12.5 11l-3 5h4l-2.5 5"/>',shield:'<path d="M12 3l7.5 2.800v5.700c0 4.700-3 7.800-7.5 9.5-4.5-1.700-7.5-4.800-7.5-9.5V5.800z"/><path d="M9 9l6 6M15 9l-6 6"/>',send:'<path d="M4 12h15M13 6l6 6-6 6"/>',pause:'<path d="M8 5v14M16 5v14"/>',clear:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',rep:'<path d="M4 9h13l-3-3M20 15H7l3 3"/>'},I=(o,t=18)=>u("span.i",{html:`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${H[o]}</svg>`});function E(o,t,i,e){let r=k(o,t),h=u("pre.wm",{tabIndex:0}),s=null,l=(a,c)=>{s&&s.classList.remove("on"),s=a,a.classList.add("on"),g(i).append(u("code",{},c.t.trim().slice(0,60)||"empty line")," ",c.h),e?.(c)};for(let a of r){if(!a.h){h.append(a.t);continue}let c=u("span",{class:"k-"+(a.k??""),onMouseenter:()=>l(c,a),onClick:()=>l(c,a)},a.t);h.append(c)}return h}function W(o,t){let i=o.split(`
`).slice(0,400),e=t.split(`
`).slice(0,400),r=i.length,h=e.length,s=Array.from({length:r+1},()=>new Uint16Array(h+1));for(let n=r-1;n>=0;n--)for(let d=h-1;d>=0;d--)s[n][d]=i[n]===e[d]?s[n+1][d+1]+1:Math.max(s[n+1][d],s[n][d+1]);let l=[],a=0,c=0;for(;a<r||c<h;)a<r&&c<h&&i[a]===e[c]?(l.push([" ",i[a]]),a++,c++):a<r&&(c>=h||s[a+1][c]>=s[a][c+1])?l.push(["-",i[a++]]):l.push(["+",e[c++]]);return l}var F=o=>o>=500?"s5":o>=400?"s4":o>=300?"s3":o>=200?"s2":"s0",D=o=>o<1e3?`${o} B`:o<1e6?`${(o/1e3).toFixed(1)} kB`:`${(o/1e6).toFixed(1)} MB`,B=o=>o>=1e3?`${(o/1e3).toFixed(2)} s`:`${Math.round(o)} ms`;function U(o,t,i,e,r){t.w??={};let h=()=>o.style.setProperty("--cols",i.map(([a,,c])=>t.w[a]?t.w[a]+"px":c).join(" "));h();let s=(a,c,n=36)=>{t.w[a]=Math.round(Math.max(n,Math.min(900,c))),h()};return u("div",{class:r,role:"row"},i.map(([a,c,,n],d)=>{let p=u("span.dv-co",{class:a,role:"columnheader",ariaSort:t.by===a?t.down?"descending":"ascending":"none"},u("button.dv-ct",{type:"button",title:`Sort by ${c.toLowerCase()}`,onClick:()=>{t.by!==a?(t.by=a,t.down=!1):t.down?t.by=null:t.down=!0,e()}},c,t.by===a?u("i",{},t.down?" ▾":" ▴"):""));return d<i.length-1&&p.append(u("span.dv-cg",{role:"separator",tabIndex:0,ariaLabel:`Width of ${c}`,title:"Drag to make this column wider",onPointerdown:y=>{y.preventDefault(),y.stopPropagation();let C=p.offsetWidth;b(y,{threshold:1,cursor:"col-resize",move:A=>s(a,C+A,n)})},onDblclick:()=>{delete t.w[a],h()},onKeydown:y=>{y.key!=="ArrowLeft"&&y.key!=="ArrowRight"||(y.preventDefault(),y.stopPropagation(),s(a,p.offsetWidth+(y.key==="ArrowLeft"?-12:12),n))}})),p}))}var X=(o,t,i)=>{if(!t.by)return o;let e=r=>i(r,t.by)??"";return[...o].sort((r,h)=>{let s=e(r),l=e(h);return(typeof s=="number"&&typeof l=="number"?s-l:String(s).localeCompare(String(l)))*(t.down?-1:1)})},j=(o,t,i)=>o.addEventListener("keydown",e=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key)||e.target.closest(".dv-co"))return;let r=[...o.querySelectorAll(t)];if(!r.length)return;e.preventDefault();let h=r.findIndex(l=>l===document.activeElement||l.classList.contains("sel")),s=e.key==="Home"?0:e.key==="End"?r.length-1:Math.max(0,Math.min(r.length-1,h+(e.key==="ArrowDown"?1:-1)));i(s),o.querySelectorAll(t)[s]?.focus()});async function z(o,t){let i=!1;try{await navigator.clipboard.writeText(o),i=!0}catch{let e=u("textarea",{value:o,style:{position:"fixed",opacity:0}});document.body.append(e),e.select();try{i=document.execCommand("copy")}catch{}e.remove()}return t?.(i?"Copied":"The browser does not allow copying here"),i}function N(o,t){let i=o.trim().toLowerCase().split(/\s+/).filter(Boolean);return e=>i.every(r=>{let h=r[0]==="-"&&r.length>1;h&&(r=r.slice(1));let s=/^(status|method|type|host|larger|smaller):(.*)$/.exec(r),l;if(!s)l=t.url(e).toLowerCase().includes(r)||String(t.status(e)).startsWith(r)&&/^\d+$/.test(r);else if(!s[2])l=!0;else if(s[1]==="status")l=String(t.status(e)).startsWith(s[2].replace(/x+$/,""));else if(s[1]==="method")l=t.method(e).toLowerCase().startsWith(s[2]);else if(s[1]==="type")l=(t.type(e)??"").includes(s[2]);else if(s[1]==="host")l=t.url(e).toLowerCase().split("/")[2]?.includes(s[2]);else{let a=parseFloat(s[2])*(/k$/.test(s[2])?1e3:/m$/.test(s[2])?1e6:1);l=s[1]==="larger"?t.size(e)>a:t.size(e)<a}return l!==h})}export{v as a,I as b,E as c,W as d,F as e,D as f,B as g,U as h,X as i,j,z as k,N as l};
