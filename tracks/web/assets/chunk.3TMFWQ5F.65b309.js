import{d as y,j as w,l as g,z as m}from"/tracks/web/assets/chunk.5SVKUBAK.65b309.js";var b=`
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
X-Total-Count|a|How many results there are in all.`,k=Object.fromEntries(b.trim().split(`
`).map(o=>{let[s,a,e]=o.split("|");return[s.toLowerCase(),{n:s,w:a,t:e}]})),T=o=>k[o.toLowerCase()]?.t??(/^x-/i.test(o)?"An own header of this application. The X- shows that it is not a standard.":"Not a standard header. The application uses it for itself."),x={GET:"Give me this. It must not change anything.",HEAD:"Only the headers, please, without the body.",POST:"Here is something. Work with it, or make something new.",PUT:"Store this at exactly this address, and replace what is there.",PATCH:"Change a part of it.",DELETE:"Remove it.",OPTIONS:"What may I do here?",TRACE:"Send my request back to me. Usually switched off.",CONNECT:"Proxy, please open a tunnel to this server."};function A(o,s="response"){let a=[],e=(t,h,i)=>t!==""&&a.push({t,h,k:i}),r=/\r?\n\r?\n/.exec(o),c=r?o.slice(0,r.index):o,n=r?o.slice(r.index+r[0].length):"",f=c.split(/\r?\n/),d=f[0];if(s==="response"){let t=/^(HTTP\/[\d.]+) (\d{3})(?: (.*))?$/.exec(d);t?(e(t[1],"The version of HTTP that the server uses.","ver"),e(" "),e(t[2],`${w[t[2]]?.[1]??"An unusual code."} (${t[2][0]}xx: ${g[t[2][0]]??"?"})`,"code"+t[2][0]),t[3]&&(e(" "),e(t[3],"The same as the number, for people. Programs ignore it, and HTTP/2 leaves it out.","reason"))):e(d,"This is not a status line. It should look like: HTTP/1.1 200 OK","odd")}else{let t=/^(\S+)( +)(\S+)( +)(HTTP\/\S+)$/.exec(d);if(t){e(t[1],`The method. ${x[t[1]]??"This is not a method from the standard."}`,"method"),e(t[2]);let[h,i]=t[3].split(/\?(.*)/s);e(h,"The path: what you want from this server. The name of the server is not here, it is in Host.","path"),i!==void 0&&e("?"+i,"The query: extra values, written as name=value and joined with &.","query"),e(t[4]),e(t[5],"The version of HTTP that the client speaks.","ver")}else e(d,"The request line needs three parts: method, path, version. For example: GET / HTTP/1.1","odd")}for(let t of f.slice(1)){a.push({t:`
`});let h=t.indexOf(":");if(h<1){e(t,"A header needs a name, a colon and a value.","odd");continue}let i=t.slice(0,h);e(i,T(i),"name"),e(":"+/^:[ \t]*/.exec(t.slice(h))[0].slice(1));let u=t.slice(h+1).trim();e(y(u),v(i,u)??T(i),"value")}r&&(a.push({t:`
`}),a.push({t:`↵
`,h:"The empty line. It ends the headers. Without it, the other side goes on waiting.",k:"gap"}));let p=/^content-type:\s*(.*)$/im.exec(c)?.[1];return n&&e(/[\x00-\x08]/.test(n)?`(${n.length} bytes that are not text)`:y(n,m(p).charset??"utf-8").replace(/\r\n/g,`
`),`The body, ${n.length} bytes${p?" of type "+p:""}.`,"body"),a}var l=o=>o>=172800?`${+(o/86400).toFixed(1)} days`:o>=7200?`${+(o/3600).toFixed(1)} hours`:o>=120?`${+(o/60).toFixed(1)} minutes`:`${o} seconds`;function v(o,s){let a=o.toLowerCase();if(a==="cache-control"||a==="pragma"){let e={"no-store":"nobody may keep a copy","no-cache":"a copy may be kept, but ask before every use",private:"only the browser may keep it, no shared cache",public:"every cache may keep it","must-revalidate":"never use it when it is too old",immutable:"it will never change, so do not even ask on reload","proxy-revalidate":"shared caches must ask when it is too old","no-transform":"proxies must not change it","only-if-cached":"only from the cache"},r=s.split(",").map(c=>c.trim()).map(c=>{let n=/^([\w-]+)=(\d+)$/.exec(c);return n?{"max-age":`fresh for ${l(+n[2])}`,"s-maxage":`shared caches: fresh for ${l(+n[2])}`,"stale-while-revalidate":`for ${l(+n[2])} more, use the old one and fetch a new one meanwhile`}[n[1]]:e[c]}).filter(Boolean);return r.length?"It means: "+r.join("; ")+".":null}if(a==="strict-transport-security"){let e=/max-age=(\d+)/.exec(s);return e?+e[1]?`Only https for ${l(+e[1])}${/includesub/i.test(s)?", for all names below as well":""}.`:"Forget the rule.":null}if(a==="authorization"){if(/^basic /i.test(s))return"Basic: name and password in Base64. That is no encryption, everybody can read it back.";if(/^bearer /i.test(s))return"Bearer: whoever holds this token gets in. Treat it like a key."}if(a==="set-cookie"){let e=[];/httponly/i.test(s)&&e.push("scripts cannot read it"),/;\s*secure/i.test(s)&&e.push("only over https");let r=/samesite=(\w+)/i.exec(s);return r&&e.push(`SameSite ${r[1]}`),/max-age=0|expires=.*1970/i.test(s)&&e.push("this deletes the cookie"),e.length?`A cookie: ${e.join(", ")}.`:"A cookie without any protection: no HttpOnly, no Secure, no SameSite."}if(a==="content-type"){let e=m(s);return`The body is ${e.type||"unknown"}${e.charset?`, the letters are stored as ${e.charset}`:""}${e.boundary?", and the parts are separated by the boundary":""}.`}return a==="content-length"?`The body has ${s} bytes.`:null}export{T as a,A as b,v as c};
