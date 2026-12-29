import{a as Ie}from"/tracks/web/assets/chunk.MFQ6SRF7.f92211.js";import{D as Ue,a as G,b as U,c as H,d as _e,e as le,f as Fe,x as He}from"/tracks/web/assets/chunk.FXMWAVDJ.f92211.js";import{a as h,b as B,d as ne,f as Y,g as ge,h as D,i as L,j as K,k as ie,l as F,m as fe,n as Me,o as be,p as Ne,v as $e}from"/tracks/web/assets/chunk.4UHGDAJS.f92211.js";import{j as Le}from"/tracks/web/assets/chunk.RQD5CJYJ.f92211.js";import{H as Ae,O as me,c as he,d as Ce,g as Q,k as A}from"/tracks/web/assets/chunk.5SVKUBAK.f92211.js";import{j as De}from"/tracks/web/assets/chunk.TJW6447U.f92211.js";var W=e=>e==null||e===""?"-":e,ve=e=>String(e).replace(/[\x00-\x1f\x7f"\\]/g,t=>t==='"'?'\\"':t==="\\"?"\\\\":`\\x${B(t.charCodeAt(0).toString(16))}`),ye=e=>String(e).replace(/[\x00-\x1f\x7f"\\]/g,t=>`\\x${B(t.charCodeAt(0).toString(16).toUpperCase())}`),we=(e,t=ve)=>`${e.ip} - ${W(e.user)} [${L("%d/%b/%Y:%H:%M:%S %z",e.t)}] "${t(e.method)} ${t(e.target)} HTTP/${e.proto??"1.1"}" ${e.status} `,Ge=e=>e.target.split("?")[0],it=e=>e.target.includes("?")?e.target.slice(e.target.indexOf("?")+1):"",R=e=>800+e.t%7,ze=(e,t)=>String(e).padEnd(t),Be={combined:e=>`${we(e)}${e.size||(e.size===0?0:"-")} "${ve(W(e.ref))}" "${ve(W(e.ua))}"
`,nginx:e=>`${we(e,ye)}${e.size??0} "${ye(W(e.ref))}" "${ye(W(e.ua))}"
`,common:e=>`${we(e,t=>String(t).replace(/[\x00-\x1f]/g,""))}${e.size||"-"}
`,w3c:e=>`${L("%Y-%m-%d %H:%M:%S",e.t)} ${e.server??"10.20.4.20"} ${e.method} ${Ge(e).replace(/ /g,"+")} ${W(it(e).replace(/ /g,"+"))} ${e.tls?443:80} ${W(e.user)} ${e.ip} ${W(e.ua).replace(/ /g,"+")} ${W(e.ref).replace(/ /g,"+")} ${e.status} ${e.sub??0} ${{404:2,401:5,403:5}[e.status]??0} ${Math.round(e.ms??15)}
`,rails:e=>{let t=`[${e.id??D(32).replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5")}]`,r=`I, [${ie(e.t).replace(" ","T")} #${R(e)}]  INFO -- : ${t}`;return`${r} Started ${e.method} "${e.target}" for ${e.ip} at ${L("%Y-%m-%d %H:%M:%S",e.t)} +0000
${e.status===404&&e.route===!1?`F, [${ie(e.t).replace(" ","T")} #${R(e)}] FATAL -- : ${t}   
${t} ActionController::RoutingError (No route matches [${e.method}] "${Ge(e)}"):
`:`${r} Completed ${e.status} ${A(e.status)} in ${Math.round(e.ms??12)}ms (Views: ${((e.ms??12)*.6).toFixed(1)}ms | ActiveRecord: ${((e.ms??12)*.2).toFixed(1)}ms | Allocations: ${2e3+(e.size??0)})
`}`}},lt=e=>K(e.t).replace("Z","")+"Z",Ye={apache:(e,t="error",r="core")=>`[${L("%a %b %d %H:%M:%S",e.t)}.${B(e.t%1e3,3)}${B(e.t*7%1e3,3)} ${L("%Y",e.t)}] [${r}:${t}] [pid ${R(e)}] [client ${e.ip}:${4e4+e.t%2e4}] ${e.error}
`,nginx:(e,t="error")=>`${L("%Y/%m/%d %H:%M:%S",e.t)} [${t}] ${R(e)}#${R(e)}: *${e.n??1+e.t%9e3} ${e.error}, client: ${e.ip}, server: ${e.host}, request: "${e.method} ${e.target} HTTP/${e.proto??"1.1"}", host: "${e.host}"${e.ref?`, referrer: "${e.ref}"`:""}
`,catalina:(e,t="SEVERE")=>`${L("%d-%b-%Y %H:%M:%S",e.t)}.${B(e.t%1e3,3)} ${t==="warn"?"WARNING":t==="info"?"INFO":"SEVERE"} [http-nio-8080-exec-${1+e.t%10}] org.apache.catalina.core.StandardWrapperValve.invoke ${e.error}
`,spring:(e,t="ERROR")=>`${lt(e)}  ${ze(t.toUpperCase(),5)} ${R(e)} --- [nio-8080-exec-${1+e.t%10}] ${ze(e.logger??"o.a.c.c.C.[.[.[/].[dispatcherServlet]",40)} : ${e.error}
`,django:(e,t)=>t==="warn"?`${e.error}
`:`${e.error}
`,python:(e,t="error")=>`[${L("%Y-%m-%d %H:%M:%S",e.t)},${B(e.t%1e3,3)}] ${t.toUpperCase()} in app: ${e.error}
`,rails:e=>`F, [${ie(e.t).replace(" ","T")} #${R(e)}] FATAL -- :   
${e.error}
`,node:e=>`${e.error}
`,laravel:(e,t="error")=>`[${L("%Y-%m-%d %H:%M:%S",e.t)}] production.${t.toUpperCase()}: ${e.error}
`,windows:e=>`Event code: 3005
Event message: An unhandled exception has occurred.
Event time: ${L("%m/%d/%Y %H:%M:%S",e.t)}
Request URL: http://${e.host}${e.target}
User host address: ${e.ip}
${e.error}

`},pt=e=>`#Software: Microsoft Internet Information Services 10.0
#Version: 1.0
#Date: ${L("%Y-%m-%d %H:%M:%S",e)}
#Fields: date time s-ip cs-method cs-uri-stem cs-uri-query s-port cs-username c-ip cs(User-Agent) cs(Referer) sc-status sc-substatus sc-win32-status time-taken
`,ct=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0","Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1","Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36","Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:145.0) Gecko/20100101 Firefox/145.0"],dt=[["198.51.100.7","Mozilla/5.0 (compatible; SearchCrawler/2.1; +https://search.example/bot)"],["198.51.100.31","LinkChecker/10.2 (+https://links.example)"],["203.0.113.90","UptimeWatch/3.4"]];function We(e,{now:t,pages:r=["/"],assets:o=[],host:s,origin:p}){let c=ne(e.seed??s),f=Math.min(e.days??2,30),u=Math.min(e.visits??60,1500),b=(e.pages??r).length?e.pages??r:["/"],d=[],$=t-f*864e5,E=x=>900+(ne(x.split("?")[0])()*14e3|0),S=x=>{x.t<t-1500&&d.push({proto:c()<.8?"2.0":"1.1",host:s,tls:!0,ms:c.int(4,90),size:x.status===304?0:E(x.target),status:200,method:"GET",...x})};for(let x=0;x<u;x++){let v;do v=$+c()*f*864e5;while(c()>[.1,.05,.04,.04,.06,.12,.25,.5,.8,1,1,.95,.85,.9,1,1,.9,.8,.7,.7,.65,.5,.35,.2][new Date(v).getUTCHours()]);let j=c()<.3?`10.20.${c.int(4,9)}.${c.int(20,240)}`:`${c.pick(["192.0.2","198.51.100","203.0.113"])}.${c.int(10,250)}`,O=c.pick(e.agents??ct),n=e.users?.length&&c()<.4?c.pick(e.users):void 0,i=c()<.4?"https://search.example/":void 0,a=c()<.6?b[0]:c.pick(b),g=new Set;for(let y=c.int(1,7);y>0;y--){if(v+=c.int(400,6e4),v=Math.floor(v),S({t:v,ip:j,ua:O,user:n,ref:i,target:a}),!g.size)for(let T of o.slice(0,4))S({t:v+c.int(20,300),ip:j,ua:O,user:n,ref:p+a,target:T,status:c()<.3?304:200});g.add(a),i=p+a,a=c.pick(b)}e.noise!==!1&&c()<.08&&S({t:v+900,ip:j,ua:O,ref:i,target:c.pick(["/favicon.png","/apple-touch-icon.png","/old/index.html","/news/2024","/images/logo-old.gif"]),status:404})}if(e.bots!==!1)for(let x=0;x<f;x++)for(let[v,j]of dt){let O=$+x*864e5+c()*6e7;if(/Uptime/.test(j)){for(let n=0;n<24;n+=2)S({t:Math.floor($+x*864e5+n*36e5),ip:v,ua:j,method:"HEAD",target:b[0],size:0});continue}S({t:Math.floor(O),ip:v,ua:j,target:"/robots.txt",status:200,size:68});for(let n=0;n<Math.min(8,b.length);n++)S({t:Math.floor(O+=c.int(2e3,9e3)),ip:v,ua:j,target:b[n]})}for(let x of e.episodes??[]){let v=typeof x.at=="string"?Date.parse(x.at):t-(x.at??600)*6e4;for(let j of x.lines??[]){let O=typeof j=="string"?/^(\S+) (.+?) (\d{3})(?: (\d+))?$/.exec(j):null;if(typeof j=="string"&&!O)throw new Error(`grounds: this line of an episode cannot be read: ${j}`);let n=O?{method:O[1],target:O[2],status:+O[3],...O[4]?{size:+O[4]}:{}}:j;S({t:Math.floor(v),ip:x.ip,ua:x.ua??"curl/8.5.0",user:x.user,proto:"1.1",...n}),v+=(x.every??900)*(.8+c()*.4)}}return d.sort((x,v)=>x.t-v.t).slice(-2e4)}var pe=class{constructor({fs:t,access:r,error:o,format:s,errors:p,owner:c="www-data"}){Object.assign(this,{fs:t,access:r,error:o,format:s,errors:p,owner:c})}put(t,r){if(!t||!r||!this.fs)return;let o=this.fs.tryGet(t);o?o.data.length<4e6&&this.fs.write(t,r,null,{append:!0}):this.fs.put(t,{data:r,owner:this.owner,group:"adm",mode:416})}hit(t){this.put(this.access,Be[this.format](t))}fail(t,r,o){this.put(this.error,Ye[this.errors](t,r,o))}old(t,r){if(!this.fs)return;let o=t.map(p=>Be[this.format](p)).join(""),s=t.filter(p=>p.error||r(p)).map(p=>Ye[this.errors]({...p,error:p.error??r(p)},p.status>=500?"error":p.level??"error")).join("");this.put(this.access,(this.format==="w3c"?pt(t[0]?.t??0):"")+o),this.put(this.error,s)}};var Ve=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),ut=864e5,Xe=[["Opening hours in winter","From November the shop opens at nine and closes at five. On Saturdays we stay until four."],["How we choose our paper","Good paper has a grain. Hold a sheet to the light, and you see where the fibres run. We test every batch by hand before we order."],["A visit to the old mill","The mill stands by the river since 1871. Two of the three presses still work, and the third is waiting for a spare wheel."],["Three folds everybody should know","The valley fold, the mountain fold and the pocket fold: with these three you can build almost anything."],["Workshop dates for spring","There are eight places in each workshop. Bring nothing but time, we have the tools."],["Repairing a book spine","Take the old glue off with a wooden knife, never with a metal one. Then give the new layer a whole night."]],Re=(e,t)=>`body{margin:0;font:17px/1.6 Georgia,serif;color:#2b2622;background:${t}}header{padding:34px 24px 18px;border-bottom:3px double ${e}}header a{color:${e};text-decoration:none;font-size:30px}nav a{margin-right:16px;font:15px system-ui;color:${e}}main{max-width:720px;margin:0 auto;padding:24px}article{margin-bottom:36px}h2 a{color:inherit}footer{border-top:1px solid #d5cdc3;color:#7a7067;padding:18px 24px;font:14px system-ui}input{font:inherit;padding:8px;width:100%;box-sizing:border-box}button{font:600 15px system-ui;background:${e};color:#fff;border:0;border-radius:4px;padding:10px 18px}.note{border-left:4px solid #b7472a;background:#fff;padding:10px 14px}`;function Je(e,t,r){let o=t.users??[{id:1,login:"paul",name:"Paul Ames",pass:"not-in-any-list-7731"},{id:2,login:"hannah",name:"Hannah Webb",pass:"not-in-any-list-1184"}],s=t.title??r.title??"A Quillpress site",p={slug:"papertrail",name:"Papertrail",version:"2.1",...t.theme},c=t.plugins??[{slug:"form-dock",name:"Form Dock",version:"1.4.2"}],f=new Set(t.without??[]),u=e.product,b=Date.parse("2026-11-10T09:00:00Z"),$=(t.posts??Xe.map(([l,m],w)=>({title:l,text:m,author:o[w%o.length].id}))).map((l,m)=>({id:l.id??11+m*7,slug:l.slug??Ve(l.title),status:"publish",...l,t:l.at?Date.parse(l.at):b-m*11*ut})).sort((l,m)=>m.t-l.t).filter(l=>l.status==="publish"),E=l=>`/${L("%Y/%m",l.t)}/${l.slug}/`,S=l=>o.find(m=>m.id===l)??o[0],x=l=>Ve(l.slug??l.login),v=l=>`${l.scheme}://${l.host}`,j=(l,m,w,P="")=>`<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(m?`${m} – ${s}`:s)}</title>
${f.has("generator")?"":`<meta name="generator" content="Quillpress ${u}">
`}<link rel="alternate" type="application/rss+xml" title="${h(s)} Feed" href="/feed/">
<link rel="stylesheet" id="${p.slug}-style-css" href="/qp-content/themes/${p.slug}/style.css?ver=${p.version}">
${c.filter(M=>M.on!==!1).map(M=>`<link rel="stylesheet" id="${M.slug}-css" href="/qp-content/plugins/${M.slug}/assets/${M.slug}.css?ver=${M.version}">
`).join("")}<link rel="https://api.quillpress.example/" href="${v(l)}/qp-json/">
</head>
<body class="${P}">
<header><a href="/">${h(s)}</a><p>${h(t.tagline??"Another Quillpress site")}</p><nav><a href="/">Home</a><a href="/feed/">Feed</a><a href="/qp-login.php">Log in</a></nav></header>
<main>
${w}
</main>
<footer>${h(s)}. Proudly made with Quillpress.</footer>
</body>
</html>
`,O=(l,m)=>`<article id="post-${l.id}" class="post-${l.id} post type-post author-${x(S(l.author))}"><h2><a href="${E(l)}">${h(l.title)}</a></h2><p class="meta">${L("%d %B %Y",l.t)} by <a href="/author/${x(S(l.author))}/">${h(S(l.author).name)}</a></p><p>${h(m?l.text:l.text.slice(0,90)+(l.text.length>90?"…":""))}</p></article>`,n=(l,m)=>m.status(404).html(j(l,"Page not found","<h1>That page cannot be found.</h1><p>It looks like nothing was found at this location.</p>","error404")),i=(l,m,w)=>{m.set("Link",`<${v(l)}/qp-json/>; rel="https://api.quillpress.example/"`),m.html(w)},a=(l,m,w=200)=>l.status(w).send(JSON.stringify(m),"application/json; charset=UTF-8"),g=(l,m,w="",P="")=>m.set("Expires","Wed, 11 Jan 1984 05:00:00 GMT").set("Cache-Control","no-cache, must-revalidate, max-age=0, no-store, private").add("Set-Cookie","quillpress_test_cookie=QP%20Cookie%20check; path=/; HttpOnly").html(`<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<title>Log In ‹ ${h(s)} — Quillpress</title>
<meta name="robots" content="max-image-preview:large, noindex, noarchive">
<link rel="stylesheet" href="/qp-content/themes/${p.slug}/style.css?ver=${p.version}">
</head>
<body class="login">
<main id="login">
<h1><a href="https://quillpress.example/">Powered by Quillpress</a></h1>
${w?`<div id="login_error" class="note"><p>${w}</p></div>
`:""}<form name="loginform" id="loginform" action="/qp-login.php" method="post">
<p><label for="user_login">Username or Email Address</label><input type="text" name="log" id="user_login" value="${h(P)}"></p>
<p><label for="user_pass">Password</label><input type="password" name="pwd" id="user_pass"></p>
<p><button type="submit" name="qp-submit" value="Log In">Log In</button><input type="hidden" name="redirect_to" value="/qp-admin/"></p>
</form>
<p><a href="/qp-login.php?action=lostpassword">Lost your password?</a></p>
</main>
</body>
</html>
`),y=(l,m)=>({id:l.id,name:l.name,url:"",description:"",link:`${v(m)}/author/${x(l)}/`,slug:x(l)}),T=(l,m)=>({id:l.id,date:K(l.t).slice(0,19),slug:l.slug,status:l.status,type:"post",link:v(m)+E(l),title:{rendered:h(l.title)},content:{rendered:`<p>${h(l.text)}</p>
`,protected:!1},author:l.author}),k=l=>$.some(m=>m.author===l.id),C=(l,m)=>l.send(`<?xml version="1.0" encoding="UTF-8"?>
<methodResponse>
${m}
</methodResponse>`,"text/xml; charset=UTF-8"),N=(l,m,w)=>C(l,`  <fault>
    <value>
      <struct>
        <member>
          <name>faultCode</name>
          <value><int>${m}</int></value>
        </member>
        <member>
          <name>faultString</name>
          <value><string>${h(w)}</string></value>
        </member>
      </struct>
    </value>
  </fault>`),_=(l,m)=>{let w=o.find(P=>P.login===l||P.email===l);return w?w.pass!==m?[null,`<strong>Error:</strong> The password you entered for the username <strong>${h(l)}</strong> is incorrect. <a href="/qp-login.php?action=lostpassword">Lost your password?</a>`]:[w,""]:[null,`<strong>Error:</strong> The username <strong>${h(l)}</strong> is not registered on this site. If you are unsure of your username, try your email address instead.`]},I={[`/qp-content/themes/${p.slug}/style.css`]:{body:`/*
Theme Name: ${p.name}
Author: the Quillpress team
Version: ${p.version}
Requires at least: 6.4
*/
${Re(t.colour??"#7a3b1d","#fbf7f0")}
`},"/license.txt":`Quillpress - Web publishing software

This program is free software. It only exists inside this lab.
`};f.has("readme")||(I["/readme.html"]={body:`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>Quillpress &rsaquo; ReadMe</title></head>
<body>
<h1>Quillpress</h1><p>Version ${u.split(".").slice(0,2).join(".")}</p>
<p>Semantic Personal Publishing Platform</p>
<h2>First Things First</h2><p>Welcome. Quillpress is a very special project to its writers.</p>
</body>
</html>
`});for(let l of c)I[`/qp-content/plugins/${l.slug}/readme.txt`]=`=== ${l.name} ===
Contributors: ${l.slug.replace(/-/g,"")}team
Tags: ${l.slug.split("-").join(", ")}
Requires at least: 6.0
Tested up to: 6.8
Stable tag: ${l.version}

== Changelog ==

= ${l.version} =
* Small repairs.
`,l.on!==!1&&(I[`/qp-content/plugins/${l.slug}/assets/${l.slug}.css`]=`.${l.slug}{margin:12px 0}
`);return t.robots||(I["/robots.txt"]=`User-agent: *
Disallow: /qp-admin/
Allow: /qp-admin/admin-ajax.php
`),{routes:[["GET /",(l,m)=>{let w=l.GET;if(w.author!==void 0){let P=o.find(M=>String(M.id)===w.author);if(P&&!f.has("users")){m.redirect(`/author/${x(P)}/`,301);return}return n(l,m)}if(w.p!==void 0){let P=$.find(M=>String(M.id)===w.p);if(P){m.redirect(E(P),301);return}return n(l,m)}if(w.s!==void 0){let P=$.filter(M=>(M.title+M.text).toLowerCase().includes(String(w.s).toLowerCase()));i(l,m,j(l,"Search",`<h1>Search results for: ${h(w.s)}</h1>${P.map(M=>O(M)).join(`
`)||"<p>Nothing was found.</p>"}`));return}i(l,m,j(l,"",$.slice(0,10).map(P=>O(P)).join(`
`),"home blog"))}],["GET /:year/:month/:slug/",(l,m)=>{let w=$.find(P=>E(P)===l.path);if(!w)return n(l,m);i(l,m,j(l,w.title,O(w,!0),"single"))}],["GET /author/:slug/",(l,m)=>{let w=o.find(P=>x(P)===l.params.slug);if(!w||f.has("users"))return n(l,m);i(l,m,j(l,w.name,`<h1>Author: ${h(w.name)}</h1>${$.filter(P=>P.author===w.id).map(P=>O(P)).join(`
`)}`,`archive author author-${x(w)} author-${w.id}`))}],["GET /feed/",(l,m)=>m.send(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0">
<channel>
	<title>${h(s)}</title>
	<link>${v(l)}</link>
	<generator>https://quillpress.example/?v=${u}</generator>
${$.slice(0,10).map(w=>`	<item>
		<title>${h(w.title)}</title>
		<link>${v(l)}${E(w)}</link>
		<creator>${h(S(w.author).name)}</creator>
		<pubDate>${new Date(w.t).toUTCString().replace("GMT","+0000")}</pubDate>
	</item>
`).join("")}</channel>
</rss>
`,"application/rss+xml; charset=UTF-8")],["GET /qp-login.php",(l,m)=>l.GET.action==="lostpassword"?m.html(j(l,"Lost Password",'<h1>Lost password</h1><p class="note">Please enter your username or email address. You will receive an email message with instructions on how to reset your password.</p><form method="post" action="/qp-login.php"><input type="hidden" name="action" value="lostpassword"><p><input name="log" aria-label="Username or Email Address"></p><button>Get New Password</button></form>')):g(l,m)],["POST /qp-login.php",(l,m)=>{let w=l.POST;if(w.action==="lostpassword")return o.find(ee=>ee.login===w.log||ee.email===w.log)?g(l,m,"Check your email for the confirmation link."):g(l,m,"<strong>Error:</strong> There is no account with that username or email address.");if(!w.log)return g(l,m,"<strong>Error:</strong> The username field is empty.");if(!w.pwd)return g(l,m,"<strong>Error:</strong> The password field is empty.",w.log);let[P,M]=_(String(w.log),String(w.pwd));if(!P)return g(l,m,f.has("hints")?"<strong>Error:</strong> The username or the password is wrong.":M,o.some(q=>q.login===w.log)?w.log:"");m.start({user:P.login,id:P.id},"path=/; HttpOnly");let J=me(String(w.redirect_to??"/qp-admin/"),v(l));m.redirect(J?.origin===v(l)?J.pathname+J.search:"/qp-admin/",302)}],["GET /qp-admin/",(l,m)=>{if(!l.session?.user){m.redirect(`${v(l)}/qp-login.php?redirect_to=${encodeURIComponent(v(l)+"/qp-admin/")}&reauth=1`,302);return}m.html(j(l,"Dashboard",`<h1>Dashboard</h1><p>Howdy, ${h(l.session.user)}.</p><h2>At a Glance</h2><p>${$.length} posts. Quillpress ${u} running ${h(p.name)} theme.</p><h2>Plugins</h2><ul>${c.map(w=>`<li>${h(w.name)} ${h(w.version)}${w.on===!1?" (inactive)":""}</li>`).join("")}</ul>`))}],["ANY /qp-admin/admin-ajax.php",(l,m)=>m.status(400).send("0","text/html; charset=UTF-8")],["GET /qp-cron.php",(l,m)=>m.send("","text/html; charset=UTF-8")],["GET /qp-content/",(l,m)=>m.send("","text/html; charset=UTF-8")],["GET /qp-content/plugins/",(l,m)=>m.send("","text/html; charset=UTF-8")],["GET /qp-json/",(l,m)=>a(m,{name:s,description:t.tagline??"Another Quillpress site",url:v(l),home:v(l),gmt_offset:"0",namespaces:["oembed/1.0",...c.filter(w=>w.api).map(w=>w.api),"qp/v2"],authentication:{},routes:Object.fromEntries(["/","/qp/v2","/qp/v2/posts","/qp/v2/users"].map(w=>[w,{methods:["GET"]}]))})],["GET /qp-json/qp/v2/users",(l,m)=>f.has("users")?a(m,{code:"rest_user_cannot_view",message:"Sorry, you are not allowed to list users.",data:{status:401}},401):a(m,o.filter(k).map(w=>y(w,l)))],["GET /qp-json/qp/v2/users/:id",(l,m)=>{let w=o.find(P=>String(P.id)===l.params.id);return w?f.has("users")||!k(w)?a(m,{code:"rest_user_cannot_view",message:"Sorry, you are not allowed to list users.",data:{status:401}},401):a(m,y(w,l)):a(m,{code:"rest_user_invalid_id",message:"Invalid user ID.",data:{status:404}},404)}],["GET /qp-json/qp/v2/posts",(l,m)=>{if(l.GET.status&&l.GET.status!=="publish"){a(m,{code:"rest_invalid_param",message:"Invalid parameter(s): status",data:{status:400,params:{status:"Status is forbidden."}}},400);return}m.set("X-QP-Total",$.length).set("X-QP-TotalPages",1),a(m,$.slice(0,10).map(w=>T(w,l)))}],["GET /qp-json/*",(l,m)=>a(m,{code:"rest_no_route",message:"No route was found matching the URL and request method.",data:{status:404}},404)],...f.has("xmlrpc")?[]:[["GET /xmlrpc.php",(l,m)=>m.status(405).set("Allow","POST").text("XML-RPC server accepts POST requests only.")],["POST /xmlrpc.php",(l,m)=>{let w=l.text,P=/<methodName>\s*([\w.]+)\s*<\/methodName>/.exec(w)?.[1],M=(V,z)=>{if(V==="qp.getUsersBlogs"){let[te]=_(z[0]??"",z[1]??"");return te?null:[403,"Incorrect username or password."]}return[-32601,`server error. requested method ${V} does not exist.`]};if(!P)return N(m,-32700,"parse error. not well formed");let J=V=>[...V.matchAll(/<string>([^<]*)<\/string>/g)].map(z=>z[1]);if(P==="system.listMethods")return C(m,`  <params>
    <param>
      <value>
      <array><data>
${["system.multicall","system.listMethods","system.getCapabilities","demo.sayHello","pingback.ping","qp.getUsersBlogs","qp.getPosts"].map(V=>`  <value><string>${V}</string></value>`).join(`
`)}
</data></array>
      </value>
    </param>
  </params>`);let q=`<struct><member><name>isAdmin</name><value><boolean>1</boolean></value></member><member><name>url</name><value><string>${v(l)}/</string></value></member></struct>`;if(P==="demo.sayHello")return C(m,"  <params><param><value><string>Hello!</string></value></param></params>");if(P==="system.multicall"){let V=w.split(/<name>\s*methodName\s*<\/name>/).slice(1,501).map(z=>J(z));return C(m,`  <params><param><value><array><data>
${V.map(z=>{let te=M(z[0],z.slice(1));return te?`  <value><struct><member><name>faultCode</name><value><int>${te[0]}</int></value></member><member><name>faultString</name><value><string>${te[1]}</string></value></member></struct></value>`:`  <value><array><data><value><array><data><value>${q}</value></data></array></value></data></array></value>`}).join(`
`)}
</data></array></value></param></params>`)}let ee=M(P,J(w.slice(w.indexOf("</methodName>"))));return ee?N(m,...ee):C(m,`  <params><param><value><array><data><value>${q}</value></data></array></value></param></params>`)}]]],files:I,lost:n}}function Qe(e,t,r){let o=e.product,s=o.split(".")[0],p=t.title??r.title??"A Girder site",c=t.users??[{id:1,login:"admin",name:"admin",pass:"not-in-any-list-5520"},{id:2,login:"editor",name:"editor",pass:"not-in-any-list-9917"}],f=new Set(t.without??[]),u=t.plugins??[{slug:"webcal",name:"Web Calendar",version:"2.0.3"}],b=(t.posts??Xe.map(([n,i])=>({title:n,text:i}))).map((n,i)=>({id:n.id??i+1,status:"publish",author:1,...n})),d=(n,i,a)=>`<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8" />
${f.has("generator")?"":`<meta name="Generator" content="Girder ${s} (https://www.girder.example)" />
`}<meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${h(i?`${i} | ${p}`:p)}</title>
    <link rel="stylesheet" href="/core/themes/plank/css/base.css?s7k2q1" />
  </head>
  <body>
<header><a href="/">${h(p)}</a><nav><a href="/">Home</a><a href="/user/login">Log in</a></nav></header>
<main>
${a}
</main>
<footer>Powered by Girder</footer>
    <script type="application/json" data-girder-selector="girder-settings-json">{"path":{"baseUrl":"\\/","currentPath":"${h(n.path.slice(1))}"},"user":{"uid":${n.session?.id_??0}}}<\/script>
  </body>
</html>
`,$=(n,i,a,g=200)=>{i.status(g).set("X-Girder-Dynamic-Cache","MISS").set("X-UA-Compatible","IE=edge").set("Content-language","en").set("X-Content-Type-Options","nosniff").set("X-Frame-Options","SAMEORIGIN").set("Expires","Sun, 19 Nov 1978 05:00:00 GMT").set("Cache-Control","must-revalidate, no-cache, private"),f.has("generator")||i.set("X-Generator",`Girder ${s} (https://www.girder.example)`),i.set("X-Girder-Cache","HIT"),i.html(a)},E=(n,i)=>$(n,i,d(n,"Page not found","<h1>Page not found</h1><p>The requested page could not be found.</p>"),404),S=(n,i)=>$(n,i,d(n,"Access denied","<h1>Access denied</h1><p>You are not authorized to access this page.</p>"),403),x=(n,i,a="")=>$(n,i,d(n,"Log in",`<h1>Log in</h1>${a?`<div role="alert" class="note">${a}</div>`:""}<form class="user-login-form" action="/user/login" method="post"><p><label for="edit-name">Username</label><input id="edit-name" name="name"></p><p><label for="edit-pass">Password</label><input type="password" id="edit-pass" name="pass"></p><input type="hidden" name="form_id" value="user_login_form"><button name="op" value="Log in">Log in</button></form><p><a href="/user/password">Reset your password</a></p>`)),v=(n,i)=>`<article data-history-node-id="${n.id}"><h2><a href="/node/${n.id}" rel="bookmark">${h(n.title)}</a></h2><p>${h(i?n.text:n.text.slice(0,100))}</p></article>`,j={"/core/themes/plank/css/base.css":{body:Re(t.colour??"#22577a","#f5f8fa")},"/core/misc/girder.js":`/**
 * @file
 * Defines the Girder JavaScript API.
 */
window.Girder = { behaviors: {}, locale: {} };
`,"/web.config":`<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
  </system.webServer>
</configuration>
`,...f.has("readme")?{}:{"/core/CHANGELOG.txt":`Girder ${o}, 2026-08-06
------------------------
New minor releases of Girder come out every six months.
`,"/core/INSTALL.txt":`INSTALLATION

See the online documentation at https://www.girder.example/docs
`,"/README.md":`# Girder

A content system. It only exists inside this lab.
`}};for(let n of u)j[`/modules/contrib/${n.slug}/${n.slug}.info.yml`]={body:`name: '${n.name}'
type: module
core_version_requirement: ^10

# Information added by the packaging script
version: '${n.version}'
project: '${n.slug}'
`,type:"text/plain"};return t.robots||(j["/robots.txt"]=`#
# robots.txt
#
User-agent: *
# Directories
Disallow: /core/
Disallow: /profiles/
# Files
Disallow: /README.md
Disallow: /web.config
# Paths (clean URLs)
Disallow: /admin/
Disallow: /comment/reply/
Disallow: /node/add/
Disallow: /search/
Disallow: /user/register
Disallow: /user/password
Disallow: /user/login
Disallow: /user/logout
`),{routes:[["GET /",(n,i)=>$(n,i,d(n,"",b.filter(a=>a.status==="publish").slice(0,10).map(a=>v(a)).join(`
`)))],["GET /node",(n,i)=>$(n,i,d(n,"",b.filter(a=>a.status==="publish").map(a=>v(a)).join(`
`)))],["GET /node/:id",(n,i)=>{let a=b.find(g=>String(g.id)===n.params.id);return a?a.status!=="publish"&&!n.session?.user?S(n,i):$(n,i,d(n,a.title,v(a,!0))):E(n,i)}],["GET /user/login",(n,i)=>x(n,i)],["POST /user/login",(n,i)=>{let a=n.POST,g=c.find(y=>y.login===a.name);if(!g||g.pass!==a.pass)return x(n,i,'Unrecognized username or password. <a href="/user/password">Forgot your password?</a>');i.start({user:g.login,id_:g.id},"path=/; HttpOnly; SameSite=Lax"),i.redirect(`/user/${g.id}?check_logged_in=1`,303)}],["GET /user/logout",(n,i)=>{n.session&&n.site.sessions.delete(n.session.id),i.redirect("/",302)}],["GET /user/password",(n,i)=>$(n,i,d(n,"Reset your password",'<h1>Reset your password</h1><form method="post" action="/user/password"><p><label for="n">Username or email address</label><input id="n" name="name"></p><p>Password reset instructions will be sent to your registered email address.</p><button>Submit</button></form>'))],["POST /user/password",(n,i)=>$(n,i,d(n,"Log in",`<h1>Log in</h1><div class="note">If <em>${h(n.POST.name??"")}</em> is a valid account, an email will be sent with instructions to reset your password.</div>`))],["GET /user/:id",(n,i)=>{let a=c.find(g=>String(g.id)===n.params.id);return a?n.session?.user?$(n,i,d(n,a.name,`<h1>${h(a.name)}</h1><p>Member for 2 years 3 months</p>`)):S(n,i):E(n,i)}],["GET /admin",(n,i)=>n.session?.user===c[0].login?$(n,i,d(n,"Administration",`<h1>Administration</h1><p>Girder ${o}</p>`)):S(n,i)],["GET /admin/*",(n,i)=>S(n,i)]],files:j,lost:E}}var Z=(e,t=20)=>Array.from({length:t},()=>e.pick("abcdefghjkmnpqrstuvwxyz23456789")).join("");function Ke(e,t,r){let o=ne(`left ${e.app}`),s={},p=r.hosts?.[0]??"www.example",c=(u,b,d="text/plain; charset=utf-8",$={})=>{s[u]={body:b,type:d,...$}},f=()=>Array.from({length:40},()=>o.pick("0123456789abcdef")).join("");for(let u of t)if(u==="git"){let b=f(),d=f();c("/.git/HEAD",`ref: refs/heads/main
`),c("/.git/config",`[core]
	repositoryformatversion = 0
	filemode = true
	bare = false
	logallrefupdates = true
[remote "origin"]
	url = https://git.${p.split(".").slice(-2).join(".")}/web/${e.app}.git
	fetch = +refs/heads/*:refs/remotes/origin/*
[branch "main"]
	remote = origin
	merge = refs/heads/main
`),c("/.git/refs/heads/main",b+`
`),c("/.git/logs/HEAD",`${"0".repeat(40)} ${d} Tyler Reed <tyler@${p.split(".").slice(-2).join(".")}> 1760956800 +0000	commit (initial): First version
${d} ${b} Tyler Reed <tyler@${p.split(".").slice(-2).join(".")}> 1762770000 +0000	commit: Move the passwords into .env
`)}else if(u==="env")c("/.env",e.lang==="php"?`APP_NAME=${e.app}
APP_ENV=production
APP_DEBUG=${!!e.debug}
APP_KEY=base64:${Z(o,43)}=

DB_CONNECTION=mysql
DB_HOST=10.20.0.15
DB_DATABASE=${e.app}
DB_USERNAME=${e.app}
DB_PASSWORD=${Z(o,14)}
`:`NODE_ENV=production
SECRET_KEY=${Z(o,40)}
DATABASE_URL=postgres://${e.app}:${Z(o,14)}@10.20.0.15/${e.app}
`);else if(u==="phpinfo")c("/info.php",`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "DTD/xhtml1-transitional.dtd">
<html><head><style type="text/css">body{background:#fff;color:#222;font-family:sans-serif}table{border-collapse:collapse;width:934px;max-width:100%;margin:1em auto}td,th{border:1px solid #666;padding:4px 5px;font-size:75%}.e{background:#ccf;width:300px;font-weight:bold}.v{background:#ddd;overflow-wrap:anywhere}h1{font-size:150%;text-align:center}</style>
<title>PHP ${e.version} - phpinfo()</title><meta name="ROBOTS" content="NOINDEX,NOFOLLOW,NOARCHIVE" /></head>
<body><h1>PHP Version ${e.version}</h1>
<table>${[["System",`Linux ${e.app}01 6.8.0-49-generic #49-Ubuntu SMP x86_64`],["Server API","Apache 2.0 Handler"],["Loaded Configuration File","/etc/php/8.3/apache2/php.ini"],["allow_url_fopen","On"],["allow_url_include","Off"],["disable_functions","no value"],["display_errors",e.debug?"On":"Off"],["open_basedir","no value"],["upload_max_filesize","2M"],["DOCUMENT_ROOT",e.root],["SERVER_ADDR",r.ip??"10.20.4.20"],["session.cookie_httponly","no value"],["session.save_path","/var/lib/php/sessions"]].map(([b,d])=>`<tr><td class="e">${b} </td><td class="v">${h(d)} </td></tr>`).join(`
`)}</table></body></html>
`,"text/html; charset=UTF-8",{headers:[["X-Powered-By",`PHP/${e.version}`]]});else if(u==="swp")c("/.config.php.swp",`b0VIM 9.1\0\0\0\0${e.app}01\0~tyler${e.root}/config.php\0\0\0U3210#"! \0\0<?php\0$db_host = '10.20.0.15';\0$db_user = '${e.app}';\0$db_pass = '${Z(o,14)}';\0`,"application/octet-stream");else if(u==="backup")c(`/backup/${e.app}-2026-10-02.sql`,`-- Dump of ${e.app}, 2026-10-02 03:00
CREATE TABLE users (id int, name text, email text, password text);
INSERT INTO users VALUES (1,'admin','admin@${p}','$2y$10$${Z(o,53)}');
`);else if(u==="composer")c("/composer.json",JSON.stringify({name:`web/${e.app}`,require:{php:">=8.2","monolog/monolog":"^3.0"},autoload:{"psr-4":{"App\\":"src/"}}},null,4)+`
`,"application/json");else if(u==="ds")c("/.DS_Store","\0\0\0Bud1\0\0\0"+["admin","backup","inc","upload"].map(b=>`\0\0\0${[...b].map(d=>"\0"+d).join("")}Ilocblob`).join(""),"application/octet-stream");else if(typeof u=="object")for(let[b,d]of Object.entries(u))c(b,d);else throw new Error(`grounds: there is no leftover called ${u}`);return s}var se=(e,t,r="")=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${e}</title>
${r}</head>
<body>
${t}
</body>
</html>
`,ce=e=>h(e).replace(/\//g,"&#47;"),ht={400:`Your browser sent a request that this server could not understand.<br />
`,401:`This server could not verify that you
are authorized to access the document
requested.  Either you supplied the wrong
credentials (e.g., bad password), or your
browser doesn't understand how to supply
the credentials required.`,403:"You don't have permission to access this resource.",404:"The requested URL was not found on this server.",413:`The requested resource does not allow request data with {M} requests, or the amount of data provided in
the request exceeds the capacity limit.`,500:`The server encountered an internal error or
misconfiguration and was unable to complete
your request.</p>
<p>Please contact the server administrator at 
 webmaster@localhost to inform them of the time this error occurred,
 and the actions you performed just before this error.</p>
<p>More information about this error may be available
in the server error log.`,503:`The server is temporarily unable to service your
request due to maintenance downtime or capacity
problems. Please try again later.`},mt=(e,t,r,o)=>({type:"text/html; charset=iso-8859-1",body:`<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">
<html><head>
<title>${e} ${e===401?"Unauthorized":A(e)}</title>
</head><body>
<h1>${e===401?"Unauthorized":A(e)}</h1>
<p>${e===405?`The requested method ${h(t.method)} is not allowed for this URL.`:(ht[e]??(h(r)||A(e))).replace("{M}",h(t.method))}</p>
<hr>
<address>${h(o.server)} Server at ${h(t.host.split(":")[0])} Port ${t.ctx.tls?443:80}</address>
</body></html>
`}),gt={400:"The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).",401:"The request has not been applied to the target resource because it lacks valid authentication credentials for that resource.",403:"The server understood the request but refuses to authorize it.",404:"The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.",405:"The method received in the request-line is known by the origin server but not supported by the target resource.",500:"The server encountered an unexpected condition that prevented it from fulfilling the request."},ft="body {font-family:Tahoma,Arial,sans-serif;} h1, h2, h3, b {color:white;background-color:#525D76;} h1 {font-size:22px;} h2 {font-size:16px;} h3 {font-size:14px;} p {font-size:12px;} a {color:black;} .line {height:1px;background-color:#525D76;border:none;}",bt=(e,t,r,o,s)=>({type:"text/html;charset=utf-8",headers:[["Content-Language","en"]],body:`<!doctype html><html lang="en"><head><title>HTTP Status ${e} – ${A(e)}</title><style type="text/css">${ft}</style></head><body><h1>HTTP Status ${e} – ${A(e)}</h1>${o.hideErrors?"":`<hr class="line" /><p><b>Type</b> ${s?"Exception":"Status"} Report</p>${s||r||e===404?`<p><b>Message</b> ${s?ce(s.message):r?ce(r):`The requested resource [${ce(t.rawPath)}] is not available`}</p>`:""}<p><b>Description</b> ${gt[e]??A(e)}</p>${s?`<p><b>Exception</b></p><pre>${ce(re(s,o))}</pre><p><b>Note</b> The full stack trace of the root cause is available in the server logs.</p>`:""}<hr class="line" /><h3>Apache Tomcat/${o.version}</h3>`}</body></html>`}),re=(e,t)=>`${e.type}: ${e.message}
${(e.trace??[`lab.${t.app}.web.${e.at?.[0]?.replace(/\.\w+$/,"")??"MainServlet"}.doGet(${e.at?.[0]??"MainServlet.java"}:${e.at?.[1]??41})`,"javax.servlet.http.HttpServlet.service(HttpServlet.java:529)","javax.servlet.http.HttpServlet.service(HttpServlet.java:623)","org.apache.tomcat.websocket.server.WsFilter.doFilter(WsFilter.java:51)"]).map(r=>`	${r}`).join(`
`)}
`,$t=`<style type="text/css">
<!--
body{margin:0;font-size:.7em;font-family:Verdana, Arial, Helvetica, sans-serif;background:#EEEEEE;}
fieldset{padding:0 15px 10px 15px;} 
h1{font-size:2.4em;margin:0;color:#FFF;}
h2{font-size:1.7em;margin:0;color:#CC0000;} 
h3{font-size:1.2em;margin:10px 0 0 0;color:#000000;} 
#header{width:96%;margin:0 0 0 0;padding:6px 2% 6px 2%;font-family:"trebuchet MS", Verdana, sans-serif;color:#FFF;
background-color:#555555;}
#content{margin:0 0 0 2%;position:relative;}
.content-container{background:#FFF;width:96%;margin-top:8px;padding:10px;position:relative;}
-->
</style>
`,yt={401:["401 - Unauthorized: Access is denied due to invalid credentials.","You do not have permission to view this directory or page using the credentials that you supplied."],403:["403 - Forbidden: Access is denied.","You do not have permission to view this directory or page using the credentials that you supplied."],404:["404 - File or directory not found.","The resource you are looking for might have been removed, had its name changed, or is temporarily unavailable."],405:["405 - HTTP verb used to access this page is not allowed.","The page you are looking for cannot be displayed because an invalid method (HTTP verb) was used to attempt access."],500:["500 - Internal server error.","There is a problem with the resource you are looking for, and it cannot be displayed."]},wt=`<style>
 body {font-family:"Verdana";font-weight:normal;font-size: .7em;color:black;} 
 p {font-family:"Verdana";font-weight:normal;color:black;margin-top: -5px}
 b {font-family:"Verdana";font-weight:bold;color:black;margin-top: -5px}
 H1 { font-family:"Verdana";font-weight:normal;font-size:18pt;color:red }
 H2 { font-family:"Verdana";font-weight:normal;font-size:14pt;color:maroon }
 pre {font-family:"Consolas","Lucida Console",Monospace;font-size:11pt;margin:0;padding:0.5em;line-height:14pt}
</style>
`,xe=(e,t,r)=>`<!DOCTYPE html>
<html>
<head>
<title>${h(t)}</title>
<meta name="viewport" content="width=device-width" />
${wt}</head>
<body bgcolor="white">
<span><H1>Server Error in '/' Application.<hr width=100% size=1 color=silver></H1>
<h2> <i>${h(t)}</i> </h2></span>
<font face="Arial, Helvetica, Geneva, SunSans-Regular, sans-serif ">
${r}
<hr width=100% size=1 color=silver>
<b>Version Information:</b>&nbsp;Microsoft .NET Framework Version:4.0.30319; ASP.NET Version:${e.version}
</font>
</body>
</html>
`,vt=(e,t,r,o,s)=>{if(s&&o.debug)return{type:"text/html; charset=utf-8",body:xe(o,s.message,`<b> Description: </b>An unhandled exception occurred during the execution of the current web request. Please review the stack trace for more information about the error and where it originated in the code.
<br><br>
<b> Exception Details: </b>${h(s.type)}: ${h(s.message)}<br><br>
<b>Source Error:</b> <br><br>
<table width=100% bgcolor="#ffffcc"><tr><td><code><pre>
${h(s.source??`Line ${s.at?.[1]??41}:     ${s.sql?"SqlDataReader reader = command.ExecuteReader();":"return View(model);"}`)}</pre></code></td></tr></table>
<br>
<b> Source File: </b> C:\\inetpub\\wwwroot\\${h(o.app)}\\${h(s.at?.[0]??"Default.aspx.cs")}<b> &nbsp;&nbsp; Line: </b> ${s.at?.[1]??41}
<br><br>
<b>Stack Trace:</b> <br><br>
<table width=100% bgcolor="#ffffcc"><tr><td><code><pre>
[${h(s.type.split(".").pop())}: ${h(s.message)}]
${(s.trace??[`${o.app}.${(s.at?.[0]??"Default.aspx.cs").replace(/\..*/,"")}.Page_Load(Object sender, EventArgs e) in C:\\inetpub\\wwwroot\\${o.app}\\${s.at?.[0]??"Default.aspx.cs"}:${s.at?.[1]??41}`,"System.Web.UI.Control.OnLoad(EventArgs e) +106","System.Web.UI.Page.ProcessRequestMain(Boolean includeStagesBeforeAsyncPoint, Boolean includeStagesAfterAsyncPoint) +3785"]).map(f=>"   "+h(f)).join(`
`)}
</pre></code></td></tr></table>`)};if(s)return{type:"text/html; charset=utf-8",body:xe(o,"Runtime Error",`<b> Description: </b>An application error occurred on the server. The current custom error settings for this application prevent the details of the application error from being viewed remotely (for security reasons). It could, however, be viewed by browsers running on the local server machine.
<br><br>`)};if(e===404&&/\.(aspx|ashx|asmx|axd)$/i.test(t.rawPath))return{type:"text/html; charset=utf-8",body:xe(o,"The resource cannot be found.",`<b> Description: </b>HTTP 404. The resource you are looking for (or one of its dependencies) could have been removed, had its name changed, or is temporarily unavailable. &nbsp;Please review the following URL and make sure that it is spelled correctly.
<br><br>
<b> Requested URL: </b>${h(t.rawPath)}<br><br>`)};let[p,c]=yt[e]??[`${e} - ${A(e)}.`,r||A(e)];return{type:"text/html",body:`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"/>
<title>${p}</title>
${$t}</head>
<body>
<div id="header"><h1>Server Error</h1></div>
<div id="content">
 <div class="content-container"><fieldset>
  <h2>${p}</h2>
  <h3>${h(c)}</h3>
 </fieldset></div>
</div>
</body>
</html>
`}},de=(e,t)=>`Traceback (most recent call last):
${(e.trace??[`File "${t.root}/${e.at?.[0]??"app.py"}", line ${e.at?.[1]??41}, in ${e.fn??"view"}
    ${e.source??(e.sql?"cursor.execute(query)":"return handle(request)")}`]).map(r=>"  "+r).join(`
`)}
${e.type}: ${e.message}`,xt={400:"Bad Request (400)",403:"403 Forbidden",404:"Not Found",500:"Server Error (500)"},Tt={404:"The requested resource was not found on this server."},Te=`<style type="text/css">
    html * { padding:0; margin:0; }
    body * { padding:10px 20px; }
    body * * { padding:0; }
    body { font:small sans-serif; background:#eee; color:#000; }
    body>div { border-bottom:1px solid #ddd; }
    h1 { font-weight:normal; margin-bottom:.4em; }
    table { border:none; border-collapse: collapse; width:100%; }
    td, th { vertical-align:top; padding:2px 3px; text-align:left; }
    #summary { background: #ffc; }
    #info { background:#f6f6f6; }
    pre { white-space:pre-wrap; }
  </style>
`,Et=(e,t,r,o,s)=>{let p="text/html; charset=utf-8";if(e===405)return{type:p,body:""};if(o.debug&&e===404)return{type:p,body:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="content-type" content="text/html; charset=utf-8">
  <title>Page not found at ${h(t.path)}</title>
  <meta name="robots" content="NONE,NOARCHIVE">
  ${Te}</head>
<body>
  <div id="summary">
    <h1>Page not found <span>(404)</span></h1>
    <table class="meta">
      <tr><th>Request Method:</th><td>${h(t.method)}</td></tr>
      <tr><th>Request URL:</th><td>${h(t.url.href)}</td></tr>
    </table>
  </div>
  <div id="info">
      <p>
      Using the URLconf defined in <code>${h(o.app)}.urls</code>,
      Django tried these URL patterns, in this order:
      </p>
      <ol>
${o.list().map(f=>`        <li><code>${h(f.slice(1).replace(/:(\w+)/g,"<str:$1>"))}</code></li>`).join(`
`)}
      </ol>
      <p>The current path, <code>${h(t.path.slice(1))}</code>, didn’t match any of these.</p>
  </div>
  <div id="explanation">
    <p>
      You’re seeing this error because you have <code>DEBUG = True</code> in
      your Django settings file. Change that to <code>False</code>, and Django
      will display a standard 404 page.
    </p>
  </div>
</body>
</html>
`};if(o.debug&&s)return{type:p,body:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="content-type" content="text/html; charset=utf-8">
  <meta name="robots" content="NONE,NOARCHIVE">
  <title>${h(s.type.split(".").pop())} at ${h(t.path)}</title>
  ${Te}</head>
<body>
<div id="summary">
  <h1>${h(s.type.split(".").pop())} at ${h(t.path)}</h1>
  <pre class="exception_value">${h(s.message)}</pre>
  <table class="meta">
    <tr><th>Request Method:</th><td>${h(t.method)}</td></tr>
    <tr><th>Request URL:</th><td>${h(t.url.href)}</td></tr>
    <tr><th>Django Version:</th><td>${o.version}</td></tr>
    <tr><th>Exception Type:</th><td>${h(s.type.split(".").pop())}</td></tr>
    <tr><th>Exception Value:</th><td><pre>${h(s.message)}</pre></td></tr>
    <tr><th>Exception Location:</th><td><span class="fname">${h(o.root)}/${h(s.at?.[0]??"views.py")}</span>, line ${s.at?.[1]??41}</td></tr>
    <tr><th>Python Version:</th><td>3.12.3</td></tr>
  </table>
</div>
<div id="traceback"><h2>Traceback</h2><pre>${h(de(s,o))}</pre></div>
<div id="requestinfo"><h2>Settings</h2><table><tr><td>DATABASES</td><td class="code"><pre>${h(o.settings?.DATABASES??"{'default': {'ENGINE': 'django.db.backends.postgresql', 'PASSWORD': '********************'}}")}</pre></td></tr><tr><td>SECRET_KEY</td><td class="code"><pre>'********************'</pre></td></tr></table></div>
</body>
</html>
`};if(e===403&&r==="csrf")return{type:p,body:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="content-type" content="text/html; charset=utf-8">
  <meta name="robots" content="NONE,NOARCHIVE">
  <title>403 Forbidden</title>
  ${Te}</head>
<body>
<div id="summary">
  <h1>Forbidden <span>(403)</span></h1>
  <p>CSRF verification failed. Request aborted.</p>
</div>
</body>
</html>
`};let c=xt[e]??`${e} ${A(e)}`;return{type:p,body:`
<!doctype html>
<html lang="en">
<head>
  <title>${c}</title>
</head>
<body>
  <h1>${c}</h1><p>${Tt[e]??""}</p>
</body>
</html>
`}},St={400:"The browser (or proxy) sent a request that this server could not understand.",401:"The server could not verify that you are authorized to access the URL requested. You either supplied the wrong credentials (e.g. a bad password), or your browser doesn&#39;t understand how to supply the credentials required.",403:"You don&#39;t have the permission to access the requested resource. It is either read-protected or not readable by the server.",404:"The requested URL was not found on the server. If you entered the URL manually please check your spelling and try again.",405:"The method is not allowed for the requested URL.",413:"The data value transmitted exceeds the capacity limit.",429:"This user has exceeded an allotted request count. Try again later.",500:"The server encountered an internal error and was unable to complete your request. Either the server is overloaded or there is an error in the application."},jt=(e,t,r,o,s)=>({type:"text/html; charset=utf-8",body:s&&o.debug?`<!doctype html>
<html lang=en>
  <head>
    <title>${h(s.type)}: ${h(s.message)}
 // Werkzeug Debugger</title>
    <style>body{font:14px sans-serif;margin:24px}pre{background:#eee;padding:12px;white-space:pre-wrap}h1{font-weight:normal}</style>
    <script>
      var CONSOLE_MODE = false,
          EVALEX = false,
          EVALEX_TRUSTED = false;
    <\/script>
  </head>
  <body>
    <div class="debugger">
<h1>${h(s.type.split(".").pop())}</h1>
<div class="detail">
  <p class="errormsg">${h(s.type)}: ${h(s.message)}</p>
</div>
<h2 class="traceback">Traceback <em>(most recent call last)</em></h2>
<pre>${h(de(s,o))}</pre>
    </div>
  </body>
</html>
`:`<!doctype html>
<html lang=en>
<title>${e} ${A(e)}</title>
<h1>${A(e)}</h1>
<p>${r?h(r):St[e]??A(e)}</p>
`}),kt={404:["The page you were looking for doesn't exist.","You may have mistyped the address or the page may have moved."],422:["The change you wanted was rejected.","Maybe you tried to change something you didn't have access to."],500:["We're sorry, but something went wrong.",""]},Ot=(e,t,r,o,s)=>{if(o.debug&&(s||e===404)){let f=s?s.type:"Routing Error",u=s?s.message:`No route matches [${t.method}] "${t.path}"`;return{type:"text/html; charset=utf-8",body:se("Action Controller: Exception caught",`<header role="banner">
  <h1>${h(f)}</h1>
</header>
<main role="main" id="container">
  <h2>${h(u)}</h2>
  <p><code>Rails.root: ${h(o.root)}</code></p>
${s?`<pre>${h((s.trace??[`app/controllers/${s.at?.[0]??"application_controller.rb"}:${s.at?.[1]??41}:in 'index'`]).join(`
`))}</pre>`:`<h2>Routes</h2>
<table>${o.list().map(b=>`<tr><td>${h(b)}</td></tr>`).join("")}</table>`}
</main>`,`<style>body{background:#fafafa;margin:0;font:15px sans-serif}header{background:#c52f24;color:#fff;padding:.5em 1.5em}main{padding:1em 1.5em}</style>
`)}}let[p,c]=kt[e]??[A(e),r??""];return{type:"text/html; charset=utf-8",body:se(`${p.replace(/\.$/,"")} (${e})`,`  <div class="dialog">
    <div>
      <h1>${p}</h1>
      <p>${h(c)}</p>
    </div>
    <p>If you are the application owner check the logs for more information.</p>
  </div>`,`<style>.rails-default-error-page{background:#efefef}body{background:#efefef;color:#2e2f30;text-align:center;font-family:arial,sans-serif;margin:0}.dialog{width:95%;max-width:33em;margin:4em auto 0}.dialog>div{border:1px solid #ccc;border-top:#b00100 solid 4px;background:#fff;padding:7px 12% 0}h1{font-size:100%;color:#730e15;line-height:1.5em}</style>
`)}},qe=(e,t)=>`${e.type}: ${e.message}
${(e.trace??[`at ${t.root}/${e.at?.[0]??"server.js"}:${e.at?.[1]??41}:19`,`at Layer.handleRequest (${t.root}/node_modules/router/lib/layer.js:152:17)`,`at next (${t.root}/node_modules/router/lib/route.js:157:13)`]).map(r=>"    "+r).join(`
`)}`,Pt=(e,t,r,o,s)=>({type:"text/html; charset=utf-8",headers:[["Content-Security-Policy","default-src 'none'"],["X-Content-Type-Options","nosniff"]],body:se("Error",`<pre>${s?o.debug?h(qe(s,o)).replace(/\n/g,"<br>").replace(/ {2}/g," &nbsp;"):A(e):e===404||e===405?`Cannot ${h(t.method)} ${h(t.rawPath)}`:h(r||A(e))}</pre>`)}),Ze={401:"Unauthorized",403:"Forbidden",404:"Not Found",419:"Page Expired",429:"Too Many Requests",500:"Server Error",503:"Service Unavailable"},Ct=(e,t,r,o,s)=>({type:"text/html; charset=UTF-8",body:s&&o.debug?se(h(s.message),`<main><p>${h(s.type)}</p><h1>${h(s.message)}</h1><p>PHP ${o.php} &middot; Laravel ${o.version}</p><pre>${h(`${o.root}/app/Http/Controllers/${s.at?.[0]??"Controller.php"}:${s.at?.[1]??41}`)}</pre>${s.sql?`<h2>Queries</h2><pre>${h(s.sql)}</pre>`:""}</main>`,`<style>body{font:15px system-ui;margin:32px;background:#f7f7f8}h1{font-size:22px}pre{background:#fff;padding:12px;border:1px solid #ddd;white-space:pre-wrap}</style>
`):se(Ze[e]??A(e),`<div class="relative flex items-top justify-center"><div class="code">${e}</div><div class="message">${h(Ze[e]??A(e))}</div></div>`,`<meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{margin:0;font-family:ui-sans-serif,system-ui,sans-serif;background:#f7fafc;color:#718096}.relative{display:flex;min-height:100vh;align-items:center;justify-content:center;font-size:1.125rem;letter-spacing:.05em}.code{padding:0 1rem;border-right:1px solid #cbd5e0}.message{padding:0 1rem;text-transform:uppercase}</style>
`)}),At=(e,t,r,o,s)=>{let p=t.ctx.now;return/text\/html/.test(t.h("accept")??"")?{type:"text/html;charset=UTF-8",headers:[["Content-Language","en"]],body:`<html><body><h1>Whitelabel Error Page</h1><p>This application has no explicit mapping for /error, so you are seeing this as a fallback.</p><div id='created'>${L("%a %b %d %H:%M:%S",p)} UTC ${L("%Y",p)}</div><div>There was an unexpected error (type=${A(e)}, status=${e}).</div>${o.debug&&(s||r)?`<div>${h(s?.message??r)}</div>`:""}${o.debug&&s?`<div style='white-space:pre-wrap;'>${h(re(s,o))}</div>`:""}</body></html>`}:{type:"application/json",body:JSON.stringify({timestamp:K(p).replace("Z","+00:00"),status:e,error:A(e),...o.debug&&s?{exception:s.type,message:s.message,trace:re(s,o)}:o.debug&&r?{message:r}:{},path:t.rawPath})}},Dt=null,Lt=()=>`s%3A${D(32,Y+"-_")}.${D(43,Y)}`,Mt=()=>D(32).replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),Nt=[["Expires","Thu, 19 Nov 1981 08:52:00 GMT"],["Cache-Control","no-store, no-cache, must-revalidate"],["Pragma","no-cache"]],_t=e=>e.status===403?`AH01630: client denied by server configuration: /var/www/html${e.target.split("?")[0]}`:null,Ft=e=>t=>t.status===404&&/\.\w{2,5}$/.test(t.target.split("?")[0])?`open() "${e}${t.target.split("?")[0]}" failed (2: No such file or directory)`:null,X={php:{label:"PHP on Apache",version:"8.3.6",web:"2.4.58",server:e=>`Apache/${e.web} (Ubuntu)`,cookie:"PHPSESSID",sid:()=>D(26,ge),ext:".php",index:"index.php",params:"php",lang:"php",root:"/var/www/html",headers:e=>[["X-Powered-By",`PHP/${e.version}`]],session:Nt,page:mt,trace:!0,closed:/\/\.ht|^\/server-(status|info)\/?$/,access:"/var/log/apache2/access.log",error:"/var/log/apache2/error.log",format:"combined",errors:"apache",tell:_t,faultLog:(e,t)=>[`PHP Fatal error:  Uncaught ${e.type}: ${e.message} in ${t.root}/${e.at?.[0]??"index.php"}:${e.at?.[1]??41}
Stack trace:
#0 {main}
  thrown in ${t.root}/${e.at?.[0]??"index.php"} on line ${e.at?.[1]??41}`.replace(/\n/g,"\\n"),"error","php"]},tomcat:{label:"Java on Tomcat",version:"9.0.98",server:()=>null,cookie:"JSESSIONID",sid:()=>D(32,"0123456789ABCDEF"),ext:".jsp",index:"index.jsp",params:"java",lang:"java",root:"/opt/tomcat/webapps/ROOT",headers:()=>[],page:bt,closed404:/^\/(WEB-INF|META-INF)(\/|$)/i,semi:!0,access:"/opt/tomcat/logs/localhost_access_log.txt",error:"/opt/tomcat/logs/catalina.out",format:"common",errors:"catalina",tell:()=>null,faultLog:(e,t)=>[`Servlet.service() for servlet [${(e.at?.[0]??"MainServlet").replace(/\.\w+$/,"")}] in context with path [] threw exception
${re(e,t).trimEnd()}`]},aspnet:{label:"ASP.NET on IIS",version:"4.8.4797.0",web:"10.0",server:e=>`Microsoft-IIS/${e.web}`,cookie:"ASP.NET_SessionId",sid:()=>D(24,"abcdefghijklmnopqrstuvwxyz012345"),ext:".aspx",index:"Default.aspx",params:"aspnet",lang:"csharp",root:"C:\\inetpub\\wwwroot",headers:()=>[["X-AspNet-Version","4.0.30319"],["X-Powered-By","ASP.NET"]],page:vt,nocase:!0,closed404:/^\/(web\.config|bin(\/|$)|app_data(\/|$)|app_code(\/|$))/i,access:"/var/log/iis/u_ex.log",error:"/var/log/iis/application.log",format:"w3c",errors:"windows",tell:()=>null,faultLog:e=>[`Exception information:
    Exception type: ${e.type.split(".").pop()}
    Exception message: ${e.message}`]},django:{label:"Django",version:"5.2.8",server:()=>"nginx/1.24.0 (Ubuntu)",cookie:"sessionid",sid:()=>D(32,ge),ext:"/",index:"",params:"last",lang:"python",root:"/srv/app",headers:()=>[["X-Frame-Options","DENY"],["X-Content-Type-Options","nosniff"],["Referrer-Policy","same-origin"],["Cross-Origin-Opener-Policy","same-origin"]],page:Et,slash:!0,access:"/var/log/nginx/access.log",error:"/var/log/app/django.log",format:"nginx",errors:"django",tell:e=>e.status===404?`Not Found: ${e.target.split("?")[0]}`:e.status===403?`Forbidden: ${e.target.split("?")[0]}`:null,faultLog:(e,t,r)=>[`Internal Server Error: ${r.path}
${de(e,t)}`]},flask:{label:"Flask",version:"3.1.2",server:e=>e.debug?"Werkzeug/3.1.3 Python/3.12.3":"gunicorn",cookie:"session",sid:()=>D(43,Y+"-_"),ext:"",index:"",params:"first",lang:"python",root:"/srv/app",headers:()=>[],page:jt,access:"/var/log/nginx/access.log",error:"/var/log/app/app.log",format:"nginx",errors:"python",tell:()=>null,faultLog:(e,t,r)=>[`Exception on ${r.path} [${r.method}]
${de(e,t)}`]},rails:{label:"Ruby on Rails",version:"8.0.3",server:()=>"nginx/1.24.0 (Ubuntu)",cookie:e=>`_${e.app}_session`,sid:()=>`${D(86,Y)}%2F${D(40,Y)}--${D(16,Y)}--${D(22,Y)}%3D%3D`,ext:"",index:"",params:"rails",json:!0,lang:"ruby",root:"/srv/app",headers:(e,t)=>[["X-Frame-Options","SAMEORIGIN"],["X-XSS-Protection","0"],["X-Content-Type-Options","nosniff"],["X-Permitted-Cross-Domain-Policies","none"],["Referrer-Policy","strict-origin-when-cross-origin"],["X-Request-Id",t.rid??=Mt()],["X-Runtime",(.004+parseInt(Q(t.target).slice(0,4),16)%400/1e4).toFixed(6)]],page:Ot,access:"/var/log/app/production.log",error:"/var/log/app/production.log",format:"rails",errors:"rails",tell:()=>null,faultLog:e=>[`${e.type} (${e.message}):
  
app/controllers/${e.at?.[0]??"application_controller.rb"}:${e.at?.[1]??41}:in 'index'`]},express:{label:"Express on Node.js",version:"5.1.0",server:()=>null,cookie:"connect.sid",sid:Lt,ext:"",index:"",params:"express",json:!0,lang:"js",root:"/srv/app",headers:()=>[["X-Powered-By","Express"]],page:Pt,access:"/var/log/app/access.log",error:"/var/log/app/error.log",format:"combined",errors:"node",tell:()=>null,faultLog:(e,t)=>[qe(e,t)]},laravel:{label:"Laravel",version:"12.40.2",php:"8.3.6",server:()=>"nginx/1.24.0 (Ubuntu)",cookie:"laravel_session",sid:()=>`eyJpdiI6${D(240,Y)}%3D`,ext:"",index:"index.php",params:"php",json:!0,lang:"php",root:"/var/www/app",headers:e=>[["X-Powered-By",`PHP/${e.php}`],["Cache-Control","no-cache, private"]],page:Ct,access:"/var/log/nginx/access.log",error:"/var/log/app/laravel.log",format:"nginx",errors:"laravel",tell:()=>null,faultLog:(e,t)=>[`${e.message} {"exception":"[object] (${e.type.replace(/\\/g,"\\\\")}(code: 0): ${e.message} at ${t.root}/app/Http/Controllers/${e.at?.[0]??"Controller.php"}:${e.at?.[1]??41})"}`]},spring:{label:"Spring Boot",version:"3.5.7",server:()=>null,cookie:"JSESSIONID",sid:()=>D(32,"0123456789ABCDEF"),ext:"",index:"",params:"java",json:!0,lang:"java",root:"/opt/app",headers:()=>[["X-Content-Type-Options","nosniff"],["X-XSS-Protection","0"],["Cache-Control","no-cache, no-store, max-age=0, must-revalidate"],["Pragma","no-cache"],["Expires","0"],["X-Frame-Options","DENY"]],page:At,access:"/var/log/app/access_log.log",error:"/var/log/app/spring.log",format:"common",errors:"spring",tell:()=>null,faultLog:(e,t)=>[`Servlet.service() for servlet [dispatcherServlet] in context with path [] threw exception [Request processing failed: ${e.type}: ${e.message}] with root cause

${re(e,t).trimEnd()}`]},nginx:{label:"nginx, static files",version:"1.24.0",server:e=>`nginx/${e.version} (Ubuntu)`,cookie:"sid",sid:()=>D(32),ext:".html",index:"index.html",params:"first",lang:"js",root:"/var/www/html",headers:()=>[],page:Dt,access:"/var/log/nginx/access.log",error:"/var/log/nginx/error.log",format:"nginx",errors:"nginx",tell:e=>Ft("/var/www/html")(e),faultLog:e=>[`upstream prematurely closed connection while reading response header from upstream (${e.type})`]}};X.quill={...X.php,label:"Quillpress, a blog and page system in PHP",cms:Je,product:"6.8.2",cookie:"quillpress_logged_in"};X.girder={...X.php,label:"Girder, a content system in PHP",cms:Qe,product:"10.4.1",cookie:e=>`SESS${Q(e.host??e.app).padEnd(16,"7").slice(0,16)}${Q(e.app)}`};for(let[e,t]of[["apache","php"],["jsp","tomcat"],["java","tomcat"],["iis","aspnet"],["node","express"],["python","flask"]])Object.defineProperty(X,e,{value:X[t],enumerable:!1});function wn(e,t={}){let r=X[e];if(!r)throw new Error(`grounds: there is no stack called ${e}. There are: ${Object.keys(X).join(", ")}`);return o=>{let s={...r,name:e,app:(o.name??"app").replace(/\W/g,"")||"app",host:o.hosts?.[0],debug:!1,...t,headers:r.headers};for(let n of["cookie","server"])typeof s[n]=="function"&&(s[n]=s[n](s));let p=[];s.list=()=>p,s.url=n=>n===""||n==="/"?"/":`/${String(n).replace(/^\//,"")}${r.ext}`,s.sid0=r.sid,s.readonly=!1,s.root0&&(s.root=s.root0);let c=s.cms?s.cms(s,t,o):{routes:[],files:{}},f=(o.parts??[]).map(n=>n(s,o)).filter(Boolean),u={...Ke(s,t.leftovers??[],o),...c.files,...Object.assign({},...f.map(n=>n.files??{})),...t.robots?{"/robots.txt":{body:`User-agent: *
${t.robots.map(n=>`Disallow: ${n}
`).join("")}`}}:{}},b=n=>async(i,a)=>{try{return await n(i,a)}catch(g){return s.fault(i,a,g)}},$=[...typeof o.routes=="function"?o.routes(o):o.routes??[],...f.flatMap(n=>n.routes??[]),...c.routes].map(([n,i])=>[n,b(i)]);for(let[n]of $){let i=n.split(" ")[1];i&&!p.includes(i)&&p.push(i)}let E={...u,...o.files},S={};if(r.nocase)for(let n of Object.keys(E))S[n.toLowerCase()]=n;s.fault=(n,i,a)=>{if(!(a instanceof F)){if(n.ctx.net.strict)throw a;console.debug("grounds",o.name,a),a=new F({java:"java.lang.RuntimeException",php:"Error",python:"RuntimeError",js:"Error",csharp:"System.Exception",ruby:"RuntimeError"}[s.lang]??"Error","Something went wrong")}n.fault=a;let[g,y,T]=s.faultLog(a,s,n);s.book?.fail(x(n,{error:g}),y,T);for(let k of["content-type","cache-control","location","etag"])i.del(k);if(a.wait&&i.delay(a.wait),s.name==="php"||s.cms){if(!s.debug){i.status(a.status),i.send("","text/html; charset=UTF-8");return}let k=`${s.root}/${a.at?.[0]??"index.php"}`;i.status(200).send(`${n.printed??""}<br />
<b>${a.level==="warning"?"Warning":"Fatal error"}</b>:  ${a.level==="warning"?"":`Uncaught ${h(a.type)}: `}${h(a.message)} in ${a.level==="warning"?`<b>${k}</b>`:k}${a.level==="warning"?"":`:${a.at?.[1]??41}
Stack trace:
#0 ${k}(${a.at?.[1]??41}): ${a.sql?"PDO-&gt;query()":"main()"}
#1 {main}
  thrown in <b>${k}</b>`} on line <b>${a.at?.[1]??41}</b><br />
`,"text/html; charset=UTF-8");return}i.error(a.status)};let x=(n,i)=>({t:n.ctx.now,ip:n.ip,user:n.session?.user??n.auth?.user,method:n.method,target:n.target,proto:n.ctx.proto==="h2"?"2.0":n.version,ref:n.h("referer"),ua:n.h("user-agent"),host:n.host,tls:!!n.ctx.tls,status:200,size:0,id:n.rid,...i}),v={...o,server:s.server??"",hide:s.server?o.hide:[...o.hide??[],"server"],cookie:o.cookie??s.cookie,log:void 0,files:E,routes:$,stack:s};v.ready=(n,i,a)=>{if(i.dressed)return;i.dressed=!0,o.ready?.(n,i,a);for(let y of f)y.ready?.(n,i,a);if(t.log){let y=t.log===!0?{}:typeof t.log=="string"?{access:t.log}:t.log;s.book=new pe({fs:y.fs??a?.vfs??n.m.vfs,access:y.access??s.access,error:y.error??s.error,format:y.format??s.format,errors:s.errors,owner:y.owner});let T=[...new Set(["/",...p.filter(C=>!/[:*]/.test(C)&&!/admin|login|logout|delete|api/i.test(C))])],k=n.now();s.book.old(t.traffic===void 0?[]:We(t.traffic===!0?{}:t.traffic,{now:k,pages:T,assets:Object.keys(E).filter(C=>/\.(css|js|svg|png|jpg)$/.test(C)),host:v.hosts[0],origin:`${i.tls?"https":"http"}://${v.hosts[0]}`}),s.tell)}let g=i.write.bind(i);i.write=(y,T)=>{if(g(y,T),!s.book||y.ctx.quiet)return;let k=x(y,{status:T.status,size:T.body.length,ms:T.delay,server:i.ip,route:i.match(y.path).length>0});s.book.hit(k);let C=!y.fault&&s.tell(k);C&&s.book.fail({...k,error:C},s.errors==="django"?"warn":"error","authz_core")}},v.before=async(n,i)=>{n.site.dressed||v.ready(n.ctx.net,n.site,n.ctx.net.m),n.stack=s;let a=Me(n),g,y;if(Object.defineProperties(n,{GET:{configurable:!0,get:()=>g??=fe(a,s.params)},POST:{configurable:!0,get:()=>{if(!y)if(s.json&&/\bjson\b/.test(n.type)){let T=Ne(n);y=T&&typeof T=="object"?T:{}}else y=fe(be(n),s.params);return y}}}),n.param=T=>n.POST[T]??n.GET[T],n.all=T=>[...a,...be(n)].filter(([k])=>k===T).map(([,k])=>k),i.start=(T,k)=>{let C=s.sid0();if(n.site.sessions.set(C,{id:C,created:n.ctx.now,...T}),i.cookie(n.site.cookie,C,k??{php:"path=/",tomcat:"Path=/; HttpOnly",aspnet:"path=/; HttpOnly; SameSite=Lax"}[e]??"Path=/; HttpOnly; SameSite=Lax"),s.session)for(let[N,_]of s.session)i.set(N,_);return C},s.trace&&n.method==="TRACE"){i.send(`${n.method} ${n.target} HTTP/${n.version}\r
${n.headers.text()}\r
`,"message/http");return}if(s.semi&&n.path?.includes(";")&&(n.pathParams=n.path,n.path=n.path.split("/").map(T=>T.split(";")[0]).join("/")),/%2f/i.test(n.rawPath)&&(s.name==="php"||s.name==="tomcat"||s.cms)){i.error(s.name==="tomcat"?400:404);return}if(/%00/.test(n.rawPath)&&s.lang!=="js"){i.error(s.name==="php"||s.cms?404:400);return}if(s.nocase&&n.path&&!n.site.match(n.path).length){let T=n.path.toLowerCase(),k=S[T]??null;if(k)n.path=k;else if(n.site.routes.some(C=>new RegExp(C.re.source,"i").test(n.path))){let C=n.site.routes.find(I=>new RegExp(I.re.source,"i").test(n.path)),N=new RegExp(C.re.source,"i").exec(n.path),_=0;n.path=C.p.replace(/:(\w+)|\*/g,()=>N[++_]??"")}}if(s.closed?.test(n.path)){i.error(403);return}if(s.closed404?.test(n.path)){i.error(404);return}if(s.index&&n.path?.endsWith("/"+s.index)&&!n.site.match(n.path).length&&(n.path=n.path.slice(0,-s.index.length)),n.path&&!n.path.endsWith("/")&&!n.site.match(n.path).length&&n.site.match(n.path+"/").length&&(s.slash||!s.ext.match(/^$/))){let T=n.target.includes("?")?n.target.slice(n.target.indexOf("?")):"";i.status(s.name==="tomcat"?302:301).set("Location",s.name==="php"||s.cms?`${n.scheme}://${n.host}${n.rawPath}/${T}`:n.rawPath+"/"+T),s.name==="php"||s.cms?i.send(`<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">
<html><head>
<title>301 Moved Permanently</title>
</head><body>
<h1>Moved Permanently</h1>
<p>The document has moved <a href="${h(i.headers.get("location"))}">here</a>.</p>
<hr>
<address>${h(s.server)} Server at ${h(n.host)} Port ${n.ctx.tls?443:80}</address>
</body></html>
`,"text/html; charset=iso-8859-1"):i.send("","text/html; charset=utf-8");return}for(let T of f)!i.sent&&T.before&&await b(T.before)(n,i);i.sent||await b(async()=>o.before?.(n,i))(n,i),!i.sent&&c.lost&&["GET","HEAD","POST"].includes(n.method)&&!n.site.match(n.path).length&&c.lost(n,i)};let j=o.errorPage,O=null;return v.errorPage=(n,i,a)=>{if(j){let g=j(n,i,a,i.fault);if(g!=null)return O=null,g}return s.page?(O=i.page=s.page(n,i,a,s,i.fault),O.body):(O=null,`<html>\r
<head><title>${n} ${A(n)}</title></head>\r
<body>\r
<center><h1>${n} ${A(n)}</h1></center>\r
<hr><center>${h(s.server)}</center>\r
</body>\r
</html>\r
`)},v.after=async(n,i)=>{for(let y of(n.later??[]).splice(0))await y();if(n.page&&i.code>=400){i.set("Content-Type",n.page.type);for(let[y,T]of n.page.headers??[])i.set(y,T)}let a=i.headers.has("accept-ranges"),g=(s.name==="php"||s.cms)&&n.page&&!n.fault;if(!a&&!g&&!i.quiet)for(let[y,T]of s.headers(s,n))i.headers.has(y)||i.set(y,T);if(t.headers)for(let[y,T]of Object.entries(t.headers))i.set(y,T);for(let y of f)await y.after?.(n,i);await o.after?.(n,i)},v}}var Ht=/^[^\s@<>,;"]+@[^\s@<>,;"]+$/,Ee=e=>(/<([^<>]*)>\s*$/.exec(String(e))?.[1]??String(e)).trim().toLowerCase(),Ut=e=>String(e??"").split(",").map(t=>t.trim()).filter(Boolean),It=e=>String(e).replace(/<style[^]*?<\/style>/gi,"").replace(/<a\b[^>]*href="([^"]*)"[^>]*>([^]*?)<\/a>/gi,(t,r,o)=>`${o} (${r})`).replace(/<(br|\/p|\/h\d|\/tr|\/li)\b[^>]*>/gi,`
`).replace(/<[^>]*>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/\n{3,}/g,`

`).trim();function Gt(e){let t=/\r?\n\r?\n/.exec(e),r=e.slice(0,t?t.index:e.length).replace(/\r?\n[ \t]+/g," "),o=[];for(let s of r.split(/\r?\n/)){let p=/^([!-9;-~]+):[ \t]*(.*)$/.exec(s);p&&o.push([p[1],p[2]])}return{headers:o,get:s=>o.find(([p])=>p.toLowerCase()===s.toLowerCase())?.[1]??null,all:s=>o.filter(([p])=>p.toLowerCase()===s.toLowerCase()).map(([,p])=>p),body:t?e.slice(t.index+t[0].length):""}}var Se=class{constructor(t){this.m=t,this.boxes=[],this.all=[],this.subs=new Set,this.seen=new Set,this.n=0}on(t){return this.subs.add(t),()=>this.subs.delete(t)}box(t,r){return t=t.toLowerCase(),this.boxes.some(o=>o.address===t)||this.boxes.push({address:t,name:r??t}),this}fits(t,r){return t[0]==="*"?r.endsWith(t.slice(1)):t===r}of(t){return this.all.filter(r=>this.fits(t.toLowerCase(),r.rcpt))}send({from:t="no-reply@site.example",to:r,cc:o,bcc:s,replyTo:p,subject:c="",text:f,html:u,headers:b=[],unsafe:d,age:$=0,by:E="site",quiet:S}){let x=[["From",t],["To",[r].flat().join(", ")],["Cc",o],["Bcc",s],["Reply-To",p],["Subject",c],...b].filter(([,k])=>k!=null&&k!=="");if(!d){for(let[k,C]of x)if(/[\r\n]/.test(C))throw new F("ValueError",`Header values can't contain newlines (got '${String(C).slice(0,60).replace(/\r/g,"\\r").replace(/\n/g,"\\n")}' for header '${k}')`)}let v=this.m.now()-$*1e3,j=Ee(t).split("@")[1]??"site.example",O=`<${Math.floor(v/1e3).toString(36)}.${D(10)}@${j}>`,n=`${x.map(([k,C])=>`${k}: ${C}
`).join("")}Date: ${L("%a, %d %b %Y %H:%M:%S +0000",v)}
Message-ID: ${O}
MIME-Version: 1.0
Content-Type: ${u!==void 0?"text/html":"text/plain"}; charset=utf-8

${u??f??""}`,i=Gt(n),a=[...new Set(["to","cc","bcc"].flatMap(k=>i.all(k)).flatMap(Ut).map(Ee))].filter(k=>Ht.test(k)).slice(0,50),g=n.slice(0,n.indexOf(`

`)).split(`
`).filter(k=>!/^bcc:/i.test(k)).join(`
`)+`

`+i.body,y=[],T=i.get("content-type")??"";for(let k of a){let C={id:`m${++this.n}`,t:v,rcpt:k,from:i.get("from")??"",to:i.get("to")??"",subject:i.get("subject")??"",replyTo:i.get("reply-to"),html:/html/i.test(T)?i.body:null,text:/html/i.test(T)?It(i.body):i.body,raw:`Return-Path: <${Ee(t)}>
Delivered-To: ${k}
Received: from mail.${j} by mx.${k.split("@")[1]} with ESMTPS; ${L("%a, %d %b %Y %H:%M:%S +0000",v)}
${g}`,by:E};if(this.all.push(C),y.push(C),this.all.length>2e3&&this.all.shift(),!S)for(let N of[...this.subs])N(C)}return y}read(t){if(!this.seen.has(t.id)){this.seen.add(t.id);for(let r of[...this.subs])r(null)}}},zt=e=>(e.grounds??={}).post??=new Se(e);function Tn(e,t){let r=zt(e);for(let o of t.boxes??[])r.box(o.address??o,o.name);for(let o of t.mail??[])r.send({quiet:!0,...o});return r.all.sort((o,s)=>o.t-s.t),r}var En=e=>[...new Set([...(e.html??"").matchAll(/href="([^"]+)"/gi)].map(t=>t[1].replace(/&amp;/g,"&")).concat([...e.text.matchAll(/https?:\/\/[^\s<>"')\]]+/g)].map(t=>t[0].replace(/[.,;:!?]+$/,""))))];var Bt=/^\s*(?:\/\/|#|\/\*|<!--|--)\s*repair\s+([\w-]+)\s*:?\s*(.*?)\s*(?:\*\/|-->)?\s*$/i,et=/^\s*(?:\/\/|#|\/\*|<!--|--)\s*end repair\b/i;function _n(e){let t={},r=null;return String(e).split(`
`).forEach((o,s)=>{let p=!et.test(o)&&Bt.exec(o);p?(r=p[1],t[r]={from:s+1,to:s+1,say:p[2],lines:[]}):r&&et.test(o)?(t[r].to=s+1,r=null):r&&(t[r].to=s+1,t[r].lines.push(o))}),t}var Oe=e=>/[^\x00-\xff]/.test(e)?he(e):e,Pe=e=>e instanceof Map?Object.fromEntries([...e].map(([t,r])=>[t,Pe(r)])):e,tt=e=>e.map(t=>Object.assign(Object.create(null),t)),ae=(e,t,r,o,s)=>{let p=e.data(t);if(!p)throw new F("Error","This site has no database");let c=p.try(t,r,String(o),{params:s??void 0});if(c.error)throw new G(c.error.type,c.error.message);return c.rows};function Yt(e,t,r){let o=(f,u)=>{let b=Object.entries(f);return u===3?new Map(b.map(([,d],$)=>[$,d])):new Map(u===4?b.flatMap(([d,$],E)=>[[d,$],[E,$]]):b)},s=f=>f instanceof Map?[...f.keys()].every(u=>typeof u=="number")?[...f.values()]:Object.fromEntries([...f].map(([u,b])=>[String(u).replace(/^:/,""),b])):void 0,p=(f,u)=>{let b=u??[],d=0,$=new Map,E=new H("PDOStatement",{execute:S=>(b=ae(e,t,r,f,s(S)??($.size?s(new Map([...$].map(([x,v])=>[typeof x=="number"?x-1:x,v]))):/[?]|:\w/.test(f.replace(/'[^']*'/g,""))?[]:void 0)),c=b.id??c,d=0,!0),bindValue:(S,x)=>($.set(S,x),!0),bindParam:(S,x)=>($.set(S,x),!0),fetch:S=>d<b.length?o(b[d++],S):!1,fetchColumn:(S=0)=>d<b.length?Object.values(b[d++])[S]??null:!1,fetchAll:S=>{let x=b.slice(d);return d=b.length,new Map(x.map((v,j)=>[j,S===7?Object.values(v)[0]:o(v,S)]))},rowCount:()=>b.affected||b.length,setFetchMode:()=>!0,closeCursor:()=>!0});return E.items=()=>b.map(S=>o(S)),E},c=0;return new H("PDO",{query:f=>{let u=ae(e,t,r,f);return c=u.id??c,p(f,u)},prepare:f=>p(String(f)),exec:f=>{let u=ae(e,t,r,f);return c=u.id??c,u.affected??0},lastInsertId:()=>String(c),quote:f=>`'${String(f).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}'`,setAttribute:()=>!0,beginTransaction:()=>!0,commit:()=>!0,rollBack:()=>!0})}var Wt=new H("PDO",{},{props:{FETCH_ASSOC:2,FETCH_NUM:3,FETCH_BOTH:4,FETCH_COLUMN:7,PARAM_INT:1,PARAM_STR:2,ATTR_ERRMODE:3,ERRMODE_EXCEPTION:2}}),ot=e=>new H("Store",{get:async t=>le(await e.get(t)??null),set:(t,r)=>e.set(t,r),take:(t,r,o)=>e.take(t,r,o),add:(t,r,o)=>e.add(t,r,o),lock:(t,r)=>e.lock(t,o=>r.call([o]))});async function Vt(e,t,r){let o=t.path==="/"?"index.php":(t.path??"").slice(1);if(!Object.hasOwn(e.o.files,o)||!/\.php$/.test(o))return;let s=$e(t);for(let d of Object.keys(e.o.files)){let $=e.read(d),E=`${s.root}/${d}`;$===null?s.vfs.tryGet(E)&&s.vfs.remove(E,null):s.vfs.tryGet(E)?.data!==$&&s.vfs.put(E,{data:$,owner:"root",mode:420})}let p=e.read(o);if(p===null){r.error(404);return}let c=Object.fromEntries(Object.entries(e.o.store?.(t)??{}).map(([d,$])=>[d,ot($)])),f=Object.fromEntries(Object.entries(e.o.env?.(t,r)??{}).map(([d,$])=>[d,typeof $=="function"?new U(d,async E=>{let S=await $(...E.map(Pe));return S===void 0?null:S}):$])),u=await Ue(s,{file:`${s.root}/${o}`,code:p,q:t,show:e.S.debug,session:t.session?Object.fromEntries(Object.entries(t.session).filter(([d])=>!["id","created"].includes(d))):{},vars:{PDO:Wt,db:Yt(e,t,r),user:t.user?.login??t.session?.user??null,...c,...f}}),b=Pe(u.vars.get("_SESSION"));if(b&&typeof b=="object")if(t.session){for(let d of Object.keys(t.session))!["id","created"].includes(d)&&!(d in b)&&delete t.session[d];Object.assign(t.session,b)}else Object.keys(b).length&&r.start(b,"Path=/; HttpOnly; SameSite=Lax");for(let d of u.warnings)e.S.book?.fail({t:t.ctx.now,ip:t.ip,method:t.method,target:t.target,host:t.host,status:u.status,error:d},"error","php");r.status(u.status);for(let[d,$]of u.headers)/^set-cookie$/i.test(d)?r.add(d,$):r.set(d,$);if(r.delay((r.wait??3)+u.ms),u.status===500&&!u.out){r.error(500);return}r.send(Oe(u.out),r.headers.get("content-type")??"text/html; charset=UTF-8")}var Xt=e=>{if(e instanceof RegExp)return{re:e,keys:[]};let t=[],r=String(e).replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/:(\w+)/g,(o,s)=>(t.push(s),"([^/]+)"));return{re:new RegExp(`^${r.replace(/\/$/,"")}/?$`,"i"),keys:t}};function Rt(e,t){let r=e.main,o=e.read(r),s=e.sum();if(e.prog?.all===s)return e.prog.app;e.prog={all:s};let p=[],c=(a,g)=>(...y)=>{let T=typeof y[0]=="string"||y[0]instanceof RegExp?y.shift():null;if(p.length>300)throw new G("Error","Too many routes");return p.push({m:a,use:g,p:g?T:null,...T!==null&&!g?Xt(T):{},f:y.flat().filter(k=>k instanceof U)}),u},f=()=>new U("middleware",async a=>a[2]?.call([])),u=new H("Function",{use:c("*",!0),all:c("*"),listen:async(a,g)=>(await[a,g].find(y=>y instanceof U)?.call([]),null),set:()=>u,disable:()=>u,enable:()=>u,...Object.fromEntries(["get","post","put","patch","delete"].map(a=>[a,c(a.toUpperCase())]))}),b=new U("express",async()=>u,{json:f(),urlencoded:f(),static:f(),Router:new U("Router",async()=>u)});for(let a of["json","urlencoded","static"])b.props[a]=new U(a,async()=>f());let d=e.now={q:t,r:null},$=$e(t),E=Fe($,{add:a=>{d.r?.delay((d.r.wait??3)+a)}}),S=new H("Object",{query:(a,g)=>tt(ae(e,d.q,d.r,a,g)),one:(a,g)=>tt(ae(e,d.q,d.r,a,g))[0]??null,store:a=>{let g=e.o.store?.(d.q)?.[a];if(!g)throw new G("Error",`There is no store "${a}"`);return ot(g)}}),x=new H("Module",{},{v:null,get(a){return a==="exports"?this.v??Object.create(null):void 0},set(a,g){a==="exports"&&(this.v=g)}}),v=new U("require",async([a])=>{if(a==="express")return b;let g=e.o.modules?.(d)?.[a];if(g)return g;if(/^\.\/sitedb(\.js)?$/.test(a))return S;if(/^\.\//.test(a)){let y=a.slice(2).replace(/(\.js)?$/,".js"),T=Object.hasOwn(e.o.files,y)?e.read(y):null;if(T!==null)return i(T)}return E.require.call([a])}),j=new H("console",Object.fromEntries(["log","info","warn","error"].map(a=>[a,(...g)=>{e.say(g.map(y=>typeof y=="string"?y:JSON.stringify(y)??"undefined").join(" "))}]))),O=Object.fromEntries(Object.entries(e.o.env?.(t)??{}).map(([a,g])=>[a,typeof g=="function"?new U(a,async y=>{let T=await g(...y);return T!==null&&typeof T=="object"?le(JSON.parse(JSON.stringify(T))):T}):g])),n=new _e({lang:"js",env:{require:v,module:x,process:E.process,console:j,__dirname:"/srv/app",...O},limits:{steps:8e4,ms:3e3}}),i=async a=>{let g=new H("Module",{},{v:null,get:T=>T==="exports"?g.v??Object.create(null):void 0,set:(T,k)=>{T==="exports"&&(g.v=k)}}),y=n.g.v.get("module");n.g.v.set("module",g);try{return await n.run(a),g.v}finally{n.g.v.set("module",y)}};return e.prog.app=(async()=>{if(o===null)throw new G("Error",`Cannot find module '/srv/app/${r}'`);return await n.run(o),{c:n,L:p,cur:d}})()}async function Jt(e,t,r){let o;try{o=await Rt(e,t)}catch(n){throw n instanceof G?new F(n.type,n.message,{at:[e.main,n.line??1],hint:"The program does not start."}):n}let{c:s,L:p,cur:c}=o;e.busy||(s.steps=0,s.printed=0,s.depth=0,s.t0=Date.now()),c.q=t,c.r=r;let f=n=>le(n===void 0?void 0:JSON.parse(JSON.stringify(n))),u=t.type==="application/json"?t.json():t.POST,b=Object.assign(Object.create(null),t.session??{}),d=!!t.session,$=n=>n!==null&&typeof n=="object"?JSON.stringify(n):String(n??""),E=new H("IncomingMessage",{get:n=>t.h(n)??void 0,header:n=>t.h(n)??void 0,is:(...n)=>{let i=String(t.h("content-type")??"").split(";")[0].trim().toLowerCase();return i&&n.flat().some(a=>{let g=String(a).toLowerCase(),y={json:"application/json",urlencoded:"application/x-www-form-urlencoded",text:"text/plain",html:"text/html"}[g]??g;return y===i||/\/\*$/.test(y)&&i.startsWith(y.slice(0,-1))||y==="*/*"})&&i||!1}},{x:{query:f(t.GET??{}),body:f(u??{}),cookies:f(t.cookies),params:Object.create(null),session:b,user:f(t.user?{login:t.user.login,role:t.user.role,id:t.user.id}:null),headers:f(Object.fromEntries([...t.headers].map(([n,i])=>[n.toLowerCase(),i]))),ip:t.ip,method:t.method,path:t.path,originalUrl:t.target,url:t.target,hostname:t.host.split(":")[0],protocol:t.scheme},get(n){return this.x[n]},set(n,i){this.x[n]=i}}),S=n=>r.send(Oe(JSON.stringify(n)??""),"application/json; charset=utf-8"),x=n=>{if(r.sent)throw new G("Error","Cannot set headers after they are sent to the client");return n!==null&&typeof n=="object"?S(n):r.send(Oe($(n)),r.headers.get("content-type")??"text/html; charset=utf-8"),j},v=(n,i)=>{if(n!==null&&typeof n=="object")for(let[a,g]of Object.entries(n))r.set(a,String(g));else r.set(String(n),String(i).replace(/[\r\n]/g," "));return j},j=new H("ServerResponse",{status:n=>(r.status(+n||500),j),send:x,end:n=>x(n??""),json:n=>{if(r.sent)throw new G("Error","Cannot set headers after they are sent to the client");return S(n),j},sendStatus:n=>(r.status(+n),x({200:"OK",204:"",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",409:"Conflict",429:"Too Many Requests"}[n]??String(n))),set:v,header:v,setHeader:v,type:n=>v("Content-Type",{html:"text/html; charset=utf-8",json:"application/json; charset=utf-8",text:"text/plain; charset=utf-8"}[n]??n),redirect:(n,i)=>(r.redirect(String(i??n),i===void 0?302:+n),j),cookie:(n,i,a={})=>(r.cookie(String(n),encodeURIComponent(String(i)),[`Path=${a.path??"/"}`,a.httpOnly&&"HttpOnly",a.secure&&"Secure",a.sameSite&&`SameSite=${a.sameSite===!0?"Strict":String(a.sameSite)[0].toUpperCase()+String(a.sameSite).slice(1)}`,a.maxAge!==void 0&&`Max-Age=${Math.floor(a.maxAge/1e3)}`].filter(Boolean).join("; ")),j),clearCookie:n=>(r.cookie(String(n),"","Path=/; Max-Age=0"),j)},{get:n=>n==="headersSent"?r.sent:n==="statusCode"?r.code:void 0});e.busy=(e.busy??0)+1;let O=!1;try{for(let n of p){if(r.sent)break;if(n.m!=="*"&&n.m!==t.method&&!(n.m==="GET"&&t.method==="HEAD"))continue;if(n.use){if(n.p&&!(t.path===n.p||t.path?.startsWith(n.p.replace(/\/$/,"")+"/")))continue}else{let a=n.re?.exec((t.path??"").slice(0,2e3));if(!a)continue;O=!0,E.x.params=Object.assign(Object.create(null),Object.fromEntries(n.keys.map((g,y)=>[g,a[y+1]])))}let i=!0;for(let a of n.f){let g=!1,y;if(c.q=t,c.r=r,await s.top(()=>a.call([E,j,new U("next",async([T])=>{g=!0,T!==void 0&&T!=="route"&&T!==null&&(y=T)})])),y)throw new G(y?.name??"Error",y?.message??String(y));if(r.sent||!g){i=!1;break}}if(!i){if(!r.sent)throw new F("Error","The handler ended without an answer. A real server would let the visitor wait for ever",{status:504,at:[e.main,s.line]});break}}}catch(n){throw n instanceof G?(r.sent=!1,new F(n.type==="Limit"?"Error":n.type,n.message,{at:[e.main,n.line??1]})):n}finally{e.busy--;let n=E.x.session;if(n&&typeof n=="object"){let i=JSON.parse(JSON.stringify(n));if(d&&t.session){for(let a of Object.keys(t.session))a in i||delete t.session[a];Object.assign(t.session,i)}else Object.keys(i).length&&r.start(i,"Path=/; HttpOnly; SameSite=Lax")}}}var oe=new Map,Qt=null,Kt=()=>Qt??=(async()=>{let[{PyApp:e,install:t},{LIBS:r},o,s]=await Promise.all([import("/tracks/web/assets/pyapp.7BB4MAAA.f92211.js"),import("/tracks/web/assets/lib.TSRHJCE4.f92211.js"),import("/tracks/web/assets/kit.BYMQTXPK.f92211.js"),import("/tracks/web/assets/obj.PIZIESXK.f92211.js")]);t();let{mod:p,fns:c,exc:f,throwE:u,T:b}=o,d=r.sitedb;return r.sitedb=d??(($,E)=>{let S=oe.get(E.env?.SITE_APP);S||u(b.ModuleNotFoundError??b.ImportError,"No module named 'sitedb'");let x=f("Error","sitedb"),v={},j=a=>a==null?null:typeof a=="number"||typeof a=="string"||typeof a=="boolean"?a:a instanceof s.PyFloat?a.v:typeof a=="bigint"?String(a):s.str(a),O=a=>typeof a=="number"&&!Number.isInteger(a)?new s.PyFloat(a):a??null,n=(a,g)=>{let{q:y,r:T}=S.now??{},k=S.data(y??S.site);k||u(x,"This site has no database");let C=g==null?void 0:g instanceof s.PyDict?Object.fromEntries([...g.keys()].map(_=>[_,j(g.get(_))])):(g.a??[]).map(j),N=k.try(y,T,String(s.str(a)),{params:C});if(N.error){let _=N.error.type.split("."),I=_.pop();u(v[I]??=f(I,_.join(".")||"sitedb",x),N.error.message)}return N.rows},i=a=>s.PyDict.of(Object.fromEntries(Object.entries(a).map(([g,y])=>[g,O(y)])));return p("sitedb",{Error:x,...c({query:["sql params=None",([a,g])=>new s.PyList(n(a,g).map(i))],one:["sql params=None",([a,g])=>{let y=n(a,g)[0];return y?i(y):null}],run:["sql params=None",([a,g])=>n(a,g).affected??0],user:["",()=>S.now?.q?.user?.login??null]})})}),e})(),Zt=0;async function qt(e,t,r){let o=await Kt(),s=Object.keys(e.o.files).map(u=>e.read(u)??"\0").join("");if(e.pyText!==s){e.pyText=s;let u=e.id??=`a${++Zt}`;oe.size>60&&oe.delete(oe.keys().next().value),oe.set(u,e);let b=t.ctx.net;e.now={q:t,r},e.py=new o({m:b.m,vfs:b.m.vfs,dir:e.dir,file:e.main,env:{SITE_APP:u},say:d=>e.say(d)}),e.bad=e.py.load()}if(e.bad)throw new F(/^(\w+(?:Error|Exception)?)\b/.exec(e.bad.at(-1))?.[1]??"Error",e.bad.at(-1).replace(/^\w+(Error|Exception): /,""),{at:[e.main,+(/line (\d+)/.exec(e.bad.filter(u=>u.includes(e.main)).at(-1)??"")?.[1]??1)],hint:e.bad.join(`
`)});let p=(e.line??Promise.resolve()).then(async()=>{e.now={q:t,r};let u=t.type==="multipart/form-data"?(t.parts()??[]).map($=>({name:$.name,filename:$.filename,type:$.type,body:$.body})):void 0,b=e.lines.length;return[await e.py.ask({method:t.method,path:t.path??"/",query:t.target.includes("?")?t.target.slice(t.target.indexOf("?")+1):"",headers:[...t.headers].map(([$,E])=>[$,E]),body:t.body,ip:t.ip,scheme:t.scheme,host:t.host,files:u}),e.lines.slice(b)]});e.line=p.catch(()=>{});let[c,f]=await p;if(!(c.status===404&&!e.o.own404)){r.status(c.status);for(let[u,b]of c.headers)/^set-cookie$/i.test(u)?r.add(u,b):/^(content-length|server|date)$/i.test(u)||r.set(u,b);if(r.delay((r.wait??3)+(c.ms??0)),c.status===500){let u=f.filter(Boolean),b=[...u].reverse().find(E=>/^[\w.]+(Error|Exception|Violation|\w+): /.test(E))??u.at(-1)??"",d=/^([\w.]+): ([^]*)$/.exec(b),$=+(/line (\d+)/.exec(u.filter(E=>E.includes(e.main)).at(-1)??"")?.[1]??1);throw new F(d?.[1]??"Error",d?.[2]??"The program crashed",{at:[e.main,$]})}r.send(c.body,r.headers.get("content-type")??"text/html; charset=utf-8")}}var je={js:"server.js",python:"app.py"},nt={php:Vt,js:Jt,python:qt},Fn=e=>(t,r)=>{let o=e.lang??{python:"python",js:"js"}[t.lang]??"php",s={o:{files:{},findings:{},...e},S:t,lang:o,name:r.name,title:r.title??r.name,main:e.main??(je[o]&&Object.hasOwn(e.files,je[o])?je[o]:Object.keys(e.files)[0]),results:{},lines:[],say(p){s.lines.push(p),s.lines.length>500&&s.lines.splice(0,250)},m:null,dir:null,data:p=>{let f=(p?.site?.db??p?.db??s.site?.db)?.[typeof e.db=="string"?e.db:"sql"];return f?.try?f:null},read:p=>{let c=s.m?.vfs.tryGet(`${s.dir}/${p}`);return c?.t==="f"?String(c.data):null}};return s.sum=()=>Q(Object.keys(s.o.files).map(p=>`${p}\0${s.read(p)}`).join("")),s.ok=p=>!!s.results[p]?.ok&&s.results[p].sum===s.sum(),s.back=p=>s.m.vfs.write(`${s.dir}/${p}`,s.o.files[p],null),{before:async(p,c)=>{s.m||st(s,p.ctx.net,p.site),await(e.run?e.run(s,p,c,nt):nt[o](s,p,c))},ready:(p,c,f)=>{st(s,p,c,f),!s.m.copy&&Object.keys(s.o.files).some(u=>s.read(u)!==s.o.files[u])&&setTimeout(()=>nn(s).catch(()=>{}),1200)}}};function st(e,t,r,o=t.m){if(e.m)return;e.m=o,e.site=r,e.net=t;let s=o.home??"/home/learner";e.dir=e.o.dir??`${s}/source/${e.name}`;let p=o.vfs,c=o.user??"learner",f=e.dir.slice(s.length+1).split("/");if(e.dir.startsWith(s+"/")){let u=s;for(let b of f)u+="/"+b,p.tryGet(u)||p.put(u,{type:"d",owner:c,group:c})}for(let[u,b]of Object.entries(e.o.files))p.tryGet(`${e.dir}/${u}`)||p.put(`${e.dir}/${u}`,{data:b,owner:c,group:c,mode:420});o.copy||(((o.grounds??={}).repair??={})[e.name]=e)}var ue=class{constructor(t){this.t=t,this.jar={}}async go(t,r,{headers:o={},body:s="",form:p,json:c}={}){let f=this.t.site,u=[...Object.entries(o)],b=Object.entries(this.jar).map(([v,j])=>`${v}=${j}`).join("; ");b&&u.push(["Cookie",b]),p!==void 0&&(s=typeof p=="string"?p:Ae(Array.isArray(p)?p:Object.entries(p)),u.push(["Content-Type","application/x-www-form-urlencoded"])),c!==void 0&&(s=he(JSON.stringify(c)),u.push(["Content-Type","application/json"])),u.push(["User-Agent","retest"]);let d=/^https?:/.test(r)?r:`${f.tls?"https":"http"}://${f.hosts[0]}${r.replace(/[^\x21-\x7e]/g,v=>encodeURIComponent(v))}`,$=await this.t.net.send({method:t,url:d,headers:u,body:s,insecure:!0,via:"retest",internal:!0}),E=$.replies?.at(-1);if(!E)return{status:0,text:"",body:"",ms:0,to:null,json:null,h:()=>null,error:$.error};for(let v of E.headers.all("set-cookie")){let[j]=v.split(";"),O=j.indexOf("=");/max-age=0\b|expires=Thu, 01 Jan 1970/i.test(v)?delete this.jar[j.slice(0,O)]:this.jar[j.slice(0,O)]=j.slice(O+1)}let S=(()=>{try{return Ce(E.body)}catch{return E.body}})(),x=null;try{x=JSON.parse(S)}catch{}return{status:E.status,text:S,body:E.body,ms:E.delay??0,h:v=>E.headers.get(v),to:E.headers.get("location"),json:x}}get(t,r){return this.go("GET",t,r)}post(t,r={},o={}){return r!==null&&typeof r=="object"&&!Array.isArray(r)&&r.json!==void 0&&Object.keys(r).length===1?this.go("POST",t,{...o,json:r.json}):this.go("POST",t,{...o,form:r})}},ke={0:"no answer",302:"a redirect",303:"a redirect",400:"refused",401:"sign in first",403:"forbidden",404:"not found",429:"too many requests",500:"the program crashed",502:"the program is gone",504:"no answer from the program"},rt=(e,t)=>t instanceof RegExp?t.test(e.text):e.text.includes(t);async function en(e){let t=e.o.fresh??Le[e.name];if(!t)throw new Error(`the site "${e.name}" has no maker for the test. Give the option "fresh"`);let r=0,o=()=>e.m.now()+r,s=new De({now:o}),p=Object.assign(Object.create(Object.getPrototypeOf(e.m)),e.m,{vfs:s,now:o,skip:d=>{r+=d},grounds:void 0,web:void 0,copy:!0,started:void 0});s.put(p.home??"/home/learner",{type:"d",owner:p.user??"learner"});for(let d of Object.keys(e.o.files)){let $=e.read(d);s.put(`${e.dir}/${d}`,{data:$??"",owner:p.user??"learner"}),$===null&&s.remove(`${e.dir}/${d}`,null)}let c=new Ie(p,{sites:[]});p.web=c,c.catcher.domains=[...e.net.catcher?.domains??c.catcher.domains];for(let d of[t(e.o.args)].flat())c.add(d);He(c);for(let d of c.sites)d.def.ready?.(c,d,p);let f=c.site(e.name)??c.sites[0],u={net:c,site:f,db:f.db,m:p,wait:d=>{r+=d*1e3},log:d=>s.tryGet(d)?.data??"",user:()=>new ue(u),want:(d,$,E="")=>{let S=[$].flat();return S.includes(d.status)?null:`expected ${S.join(" or ")}, got ${d.status}${ke[d.status]?` (${ke[d.status]})`:""}${E?". "+E:""}`},has:(d,$,E)=>rt(d,$)?null:E??(d.status>=500?`the answer is ${d.status} (${ke[d.status]??"error"})`:`"${$}" is missing in the answer`),lacks:(d,$,E)=>rt(d,$)?E??`"${$}" is still in the answer`:null},b=new ue(u);return u.get=(...d)=>b.get(...d),u.post=(...d)=>b.post(...d),u.go=(...d)=>b.go(...d),u}var tn=(e,t)=>{let r;return Promise.race([e,new Promise((o,s)=>{r=setTimeout(()=>s(new Error("it takes too long")),t)})]).finally(()=>clearTimeout(r))};async function nn(e,t){let r=(e.job??Promise.resolve()).then(async()=>{let o=e.sum();for(let[s,p]of Object.entries(e.o.findings)){if(t&&t!==s)continue;let c=[],f=null;for(let[u,b]of p.cases??[]){let d=null;try{(!f||p.each)&&(f=await en(e)),d=await tn(b(f),15e3)}catch($){d=`the test could not go on (${$.message})`}c.push({text:u,ok:!d,why:d?String(d).slice(0,400):null})}e.results[s]={ok:c.length>0&&c.every(u=>u.ok),cases:c,sum:o}}return e.m.grounds?.changed?.(),e.results});return e.job=r.catch(()=>{}),r}var at=e=>Object.values(e.grounds?.repair??{}),Hn=(e,t)=>{let[r,o]=String(t).trim().includes(":")?String(t).trim().split(":"):[null,String(t).trim()];return at(e).some(s=>(!r||s.name===r)&&s.ok(o))},Un=(e,t)=>{let r=at(e).filter(o=>!t||o.name===String(t).trim());return r.length>0&&r.every(o=>Object.keys(o.o.findings).every(s=>o.ok(s)))};export{Be as a,Ye as b,ct as c,We as d,X as e,wn as f,Ee as g,Gt as h,zt as i,Tn as j,En as k,_n as l,Fn as m,nn as n,at as o,Hn as p,Un as q};
