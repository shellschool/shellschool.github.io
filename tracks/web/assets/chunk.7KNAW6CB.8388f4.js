import{a,b as F,d as J,f as M,g as ae,h as O,i as R,j as W,k as te,l as ie,m as le,n as ge,o as pe,p as fe}from"/tracks/web/assets/chunk.XNZOMCQB.8388f4.js";import{O as se,g as ee,k as A}from"/tracks/web/assets/chunk.5SVKUBAK.8388f4.js";var U=e=>e==null||e===""?"-":e,he=e=>String(e).replace(/[\x00-\x1f\x7f"\\]/g,r=>r==='"'?'\\"':r==="\\"?"\\\\":`\\x${F(r.charCodeAt(0).toString(16))}`),de=e=>String(e).replace(/[\x00-\x1f\x7f"\\]/g,r=>`\\x${F(r.charCodeAt(0).toString(16).toUpperCase())}`),ce=(e,r=he)=>`${e.ip} - ${U(e.user)} [${R("%d/%b/%Y:%H:%M:%S %z",e.t)}] "${r(e.method)} ${r(e.target)} HTTP/${e.proto??"1.1"}" ${e.status} `,$e=e=>e.target.split("?")[0],je=e=>e.target.includes("?")?e.target.slice(e.target.indexOf("?")+1):"",G=e=>800+e.t%7,be=(e,r)=>String(e).padEnd(r),ye={combined:e=>`${ce(e)}${e.size||(e.size===0?0:"-")} "${he(U(e.ref))}" "${he(U(e.ua))}"
`,nginx:e=>`${ce(e,de)}${e.size??0} "${de(U(e.ref))}" "${de(U(e.ua))}"
`,common:e=>`${ce(e,r=>String(r).replace(/[\x00-\x1f]/g,""))}${e.size||"-"}
`,w3c:e=>`${R("%Y-%m-%d %H:%M:%S",e.t)} ${e.server??"10.20.4.20"} ${e.method} ${$e(e).replace(/ /g,"+")} ${U(je(e).replace(/ /g,"+"))} ${e.tls?443:80} ${U(e.user)} ${e.ip} ${U(e.ua).replace(/ /g,"+")} ${U(e.ref).replace(/ /g,"+")} ${e.status} ${e.sub??0} ${{404:2,401:5,403:5}[e.status]??0} ${Math.round(e.ms??15)}
`,rails:e=>{let r=`[${e.id??O(32).replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5")}]`,c=`I, [${te(e.t).replace(" ","T")} #${G(e)}]  INFO -- : ${r}`;return`${c} Started ${e.method} "${e.target}" for ${e.ip} at ${R("%Y-%m-%d %H:%M:%S",e.t)} +0000
${e.status===404&&e.route===!1?`F, [${te(e.t).replace(" ","T")} #${G(e)}] FATAL -- : ${r}   
${r} ActionController::RoutingError (No route matches [${e.method}] "${$e(e)}"):
`:`${c} Completed ${e.status} ${A(e.status)} in ${Math.round(e.ms??12)}ms (Views: ${((e.ms??12)*.6).toFixed(1)}ms | ActiveRecord: ${((e.ms??12)*.2).toFixed(1)}ms | Allocations: ${2e3+(e.size??0)})
`}`}},De=e=>W(e.t).replace("Z","")+"Z",ve={apache:(e,r="error",c="core")=>(e={...e,t:Math.floor(e.t)},`[${R("%a %b %d %H:%M:%S",e.t)}.${F(e.t%1e3,3)}${F(e.t*7%1e3,3)} ${R("%Y",e.t)}] [${c}:${r}] [pid ${G(e)}] [client ${e.ip}:${4e4+e.t%2e4}] ${e.error}
`),nginx:(e,r="error")=>`${R("%Y/%m/%d %H:%M:%S",e.t)} [${r}] ${G(e)}#${G(e)}: *${e.n??1+e.t%9e3} ${e.error}, client: ${e.ip}, server: ${e.host}, request: "${e.method} ${e.target} HTTP/${e.proto??"1.1"}", host: "${e.host}"${e.ref?`, referrer: "${e.ref}"`:""}
`,catalina:(e,r="SEVERE")=>`${R("%d-%b-%Y %H:%M:%S",e.t)}.${F(e.t%1e3,3)} ${r==="warn"?"WARNING":r==="info"?"INFO":"SEVERE"} [http-nio-8080-exec-${1+e.t%10}] org.apache.catalina.core.StandardWrapperValve.invoke ${e.error}
`,spring:(e,r="ERROR")=>`${De(e)}  ${be(r.toUpperCase(),5)} ${G(e)} --- [nio-8080-exec-${1+e.t%10}] ${be(e.logger??"o.a.c.c.C.[.[.[/].[dispatcherServlet]",40)} : ${e.error}
`,django:(e,r)=>r==="warn"?`${e.error}
`:`${e.error}
`,python:(e,r="error")=>`[${R("%Y-%m-%d %H:%M:%S",e.t)},${F(e.t%1e3,3)}] ${r.toUpperCase()} in app: ${e.error}
`,rails:e=>`F, [${te(e.t).replace(" ","T")} #${G(e)}] FATAL -- :   
${e.error}
`,node:e=>`${e.error}
`,laravel:(e,r="error")=>`[${R("%Y-%m-%d %H:%M:%S",e.t)}] production.${r.toUpperCase()}: ${e.error}
`,windows:e=>`Event code: 3005
Event message: An unhandled exception has occurred.
Event time: ${R("%m/%d/%Y %H:%M:%S",e.t)}
Request URL: http://${e.host}${e.target}
User host address: ${e.ip}
${e.error}

`},Oe=e=>`#Software: Microsoft Internet Information Services 10.0
#Version: 1.0
#Date: ${R("%Y-%m-%d %H:%M:%S",e)}
#Fields: date time s-ip cs-method cs-uri-stem cs-uri-query s-port cs-username c-ip cs(User-Agent) cs(Referer) sc-status sc-substatus sc-win32-status time-taken
`,Re=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0","Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1","Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36","Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:145.0) Gecko/20100101 Firefox/145.0"],Le=[["198.51.100.7","Mozilla/5.0 (compatible; SearchCrawler/2.1; +https://search.example/bot)"],["198.51.100.31","LinkChecker/10.2 (+https://links.example)"],["203.0.113.90","UptimeWatch/3.4"]];function we(e,{now:r,pages:c=["/"],assets:i=[],host:n,origin:u}){let h=J(e.seed??n),v=Math.min(e.days??2,30),P=Math.min(e.visits??60,1500),x=(e.pages??c).length?e.pages??c:["/"],E=[],w=r-v*864e5,L=g=>900+(J(g.split("?")[0])()*14e3|0),j=g=>{g.t<r-1500&&E.push({proto:h()<.8?"2.0":"1.1",host:n,tls:!0,ms:h.int(4,90),size:g.status===304?0:L(g.target),status:200,method:"GET",...g})};for(let g=0;g<P;g++){let m;do m=w+h()*v*864e5;while(h()>[.1,.05,.04,.04,.06,.12,.25,.5,.8,1,1,.95,.85,.9,1,1,.9,.8,.7,.7,.65,.5,.35,.2][new Date(m).getUTCHours()]);let T=h()<.3?`10.20.${h.int(4,9)}.${h.int(20,240)}`:`${h.pick(["192.0.2","198.51.100","203.0.113"])}.${h.int(10,250)}`,k=h.pick(e.agents??Re),t=e.users?.length&&h()<.4?h.pick(e.users):void 0,s=h()<.4?"https://search.example/":void 0,p=h()<.6?x[0]:h.pick(x),y=new Set;for(let f=h.int(1,7);f>0;f--){if(m+=h.int(400,6e4),m=Math.floor(m),j({t:m,ip:T,ua:k,user:t,ref:s,target:p}),!y.size)for(let $ of i.slice(0,4))j({t:m+h.int(20,300),ip:T,ua:k,user:t,ref:u+p,target:$,status:h()<.3?304:200});y.add(p),s=u+p,p=h.pick(x)}e.noise!==!1&&h()<.08&&j({t:m+900,ip:T,ua:k,ref:s,target:h.pick(["/favicon.png","/apple-touch-icon.png","/old/index.html","/news/2024","/images/logo-old.gif"]),status:404})}if(e.bots!==!1)for(let g=0;g<v;g++)for(let[m,T]of Le){let k=w+g*864e5+h()*6e7;if(/Uptime/.test(T)){for(let t=0;t<24;t+=2)j({t:Math.floor(w+g*864e5+t*36e5),ip:m,ua:T,method:"HEAD",target:x[0],size:0});continue}j({t:Math.floor(k),ip:m,ua:T,target:"/robots.txt",status:200,size:68});for(let t=0;t<Math.min(8,x.length);t++)j({t:Math.floor(k+=h.int(2e3,9e3)),ip:m,ua:T,target:x[t]})}for(let g of e.episodes??[]){let m=typeof g.at=="string"?Date.parse(g.at):r-(g.at??600)*6e4;for(let T of g.lines??[]){let k=typeof T=="string"?/^(\S+) (.+?) (\d{3})(?: (\d+))?$/.exec(T):null;if(typeof T=="string"&&!k)throw new Error(`grounds: this line of an episode cannot be read: ${T}`);let t=k?{method:k[1],target:k[2],status:+k[3],...k[4]?{size:+k[4]}:{}}:T;j({t:Math.floor(m),ip:g.ip,ua:g.ua??"curl/8.5.0",user:g.user,proto:"1.1",...t}),m+=(g.every??900)*(.8+h()*.4)}}return E.sort((g,m)=>g.t-m.t).slice(-2e4)}var ne=class{constructor({fs:r,access:c,error:i,format:n,errors:u,owner:h="www-data"}){Object.assign(this,{fs:r,access:c,error:i,format:n,errors:u,owner:h})}put(r,c){if(!r||!c||!this.fs)return;let i=this.fs.tryGet(r);i?i.data.length<4e6&&this.fs.write(r,c,null,{append:!0}):this.fs.put(r,{data:c,owner:this.owner,group:"adm",mode:416})}hit(r){this.put(this.access,ye[this.format](r))}fail(r,c,i){this.put(this.error,ve[this.errors](r,c,i))}old(r,c){if(!this.fs)return;let i=r.map(u=>ye[this.format](u)).join(""),n=r.filter(u=>u.error||c(u)).map(u=>ve[this.errors]({...u,error:u.error??c(u)},u.status>=500?"error":u.level??"error")).join("");this.put(this.access,(this.format==="w3c"?Oe(r[0]?.t??0):"")+i),this.put(this.error,n)}};var xe=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),_e=864e5,Te=[["Opening hours in winter","From November the shop opens at nine and closes at five. On Saturdays we stay until four."],["How we choose our paper","Good paper has a grain. Hold a sheet to the light, and you see where the fibres run. We test every batch by hand before we order."],["A visit to the old mill","The mill stands by the river since 1871. Two of the three presses still work, and the third is waiting for a spare wheel."],["Three folds everybody should know","The valley fold, the mountain fold and the pocket fold: with these three you can build almost anything."],["Workshop dates for spring","There are eight places in each workshop. Bring nothing but time, we have the tools."],["Repairing a book spine","Take the old glue off with a wooden knife, never with a metal one. Then give the new layer a whole night."]],Ee=(e,r)=>`body{margin:0;font:17px/1.6 Georgia,serif;color:#2b2622;background:${r}}header{padding:34px 24px 18px;border-bottom:3px double ${e}}header a{color:${e};text-decoration:none;font-size:30px}nav a{margin-right:16px;font:15px system-ui;color:${e}}main{max-width:720px;margin:0 auto;padding:24px}article{margin-bottom:36px}h2 a{color:inherit}footer{border-top:1px solid #d5cdc3;color:#7a7067;padding:18px 24px;font:14px system-ui}input{font:inherit;padding:8px;width:100%;box-sizing:border-box}button{font:600 15px system-ui;background:${e};color:#fff;border:0;border-radius:4px;padding:10px 18px}.note{border-left:4px solid #b7472a;background:#fff;padding:10px 14px}`;function Pe(e,r,c){let i=r.users??[{id:1,login:"paul",name:"Paul Ames",pass:"not-in-any-list-7731"},{id:2,login:"hannah",name:"Hannah Webb",pass:"not-in-any-list-1184"}],n=r.title??c.title??"A Quillpress site",u={slug:"papertrail",name:"Papertrail",version:"2.1",...r.theme},h=r.plugins??[{slug:"form-dock",name:"Form Dock",version:"1.4.2"}],v=new Set(r.without??[]),P=e.product,x=Date.parse("2026-11-10T09:00:00Z"),w=(r.posts??Te.map(([o,l],d)=>({title:o,text:l,author:i[d%i.length].id}))).map((o,l)=>({id:o.id??11+l*7,slug:o.slug??xe(o.title),status:"publish",...o,t:o.at?Date.parse(o.at):x-l*11*_e})).sort((o,l)=>l.t-o.t).filter(o=>o.status==="publish"),L=o=>`/${R("%Y/%m",o.t)}/${o.slug}/`,j=o=>i.find(l=>l.id===o)??i[0],g=o=>xe(o.slug??o.login),m=o=>`${o.scheme}://${o.host}`,T=(o,l,d,b="")=>`<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${a(l?`${l} – ${n}`:n)}</title>
${v.has("generator")?"":`<meta name="generator" content="Quillpress ${P}">
`}<link rel="alternate" type="application/rss+xml" title="${a(n)} Feed" href="/feed/">
<link rel="stylesheet" id="${u.slug}-style-css" href="/qp-content/themes/${u.slug}/style.css?ver=${u.version}">
${h.filter(D=>D.on!==!1).map(D=>`<link rel="stylesheet" id="${D.slug}-css" href="/qp-content/plugins/${D.slug}/assets/${D.slug}.css?ver=${D.version}">
`).join("")}<link rel="https://api.quillpress.example/" href="${m(o)}/qp-json/">
</head>
<body class="${b}">
<header><a href="/">${a(n)}</a><p>${a(r.tagline??"Another Quillpress site")}</p><nav><a href="/">Home</a><a href="/feed/">Feed</a><a href="/qp-login.php">Log in</a></nav></header>
<main>
${d}
</main>
<footer>${a(n)}. Proudly made with Quillpress.</footer>
</body>
</html>
`,k=(o,l)=>`<article id="post-${o.id}" class="post-${o.id} post type-post author-${g(j(o.author))}"><h2><a href="${L(o)}">${a(o.title)}</a></h2><p class="meta">${R("%d %B %Y",o.t)} by <a href="/author/${g(j(o.author))}/">${a(j(o.author).name)}</a></p><p>${a(l?o.text:o.text.slice(0,90)+(o.text.length>90?"…":""))}</p></article>`,t=(o,l)=>l.status(404).html(T(o,"Page not found","<h1>That page cannot be found.</h1><p>It looks like nothing was found at this location.</p>","error404")),s=(o,l,d)=>{l.set("Link",`<${m(o)}/qp-json/>; rel="https://api.quillpress.example/"`),l.html(d)},p=(o,l,d=200)=>o.status(d).send(JSON.stringify(l),"application/json; charset=UTF-8"),y=(o,l,d="",b="")=>l.set("Expires","Wed, 11 Jan 1984 05:00:00 GMT").set("Cache-Control","no-cache, must-revalidate, max-age=0, no-store, private").add("Set-Cookie","quillpress_test_cookie=QP%20Cookie%20check; path=/; HttpOnly").html(`<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<title>Log In ‹ ${a(n)} — Quillpress</title>
<meta name="robots" content="max-image-preview:large, noindex, noarchive">
<link rel="stylesheet" href="/qp-content/themes/${u.slug}/style.css?ver=${u.version}">
</head>
<body class="login">
<main id="login">
<h1><a href="https://quillpress.example/">Powered by Quillpress</a></h1>
${d?`<div id="login_error" class="note"><p>${d}</p></div>
`:""}<form name="loginform" id="loginform" action="/qp-login.php" method="post">
<p><label for="user_login">Username or Email Address</label><input type="text" name="log" id="user_login" value="${a(b)}"></p>
<p><label for="user_pass">Password</label><input type="password" name="pwd" id="user_pass"></p>
<p><button type="submit" name="qp-submit" value="Log In">Log In</button><input type="hidden" name="redirect_to" value="/qp-admin/"></p>
</form>
<p><a href="/qp-login.php?action=lostpassword">Lost your password?</a></p>
</main>
</body>
</html>
`),f=(o,l)=>({id:o.id,name:o.name,url:"",description:"",link:`${m(l)}/author/${g(o)}/`,slug:g(o)}),$=(o,l)=>({id:o.id,date:W(o.t).slice(0,19),slug:o.slug,status:o.status,type:"post",link:m(l)+L(o),title:{rendered:a(o.title)},content:{rendered:`<p>${a(o.text)}</p>
`,protected:!1},author:o.author}),S=o=>w.some(l=>l.author===o.id),C=(o,l)=>o.send(`<?xml version="1.0" encoding="UTF-8"?>
<methodResponse>
${l}
</methodResponse>`,"text/xml; charset=UTF-8"),z=(o,l,d)=>C(o,`  <fault>
    <value>
      <struct>
        <member>
          <name>faultCode</name>
          <value><int>${l}</int></value>
        </member>
        <member>
          <name>faultString</name>
          <value><string>${a(d)}</string></value>
        </member>
      </struct>
    </value>
  </fault>`),Y=(o,l)=>{let d=i.find(b=>b.login===o||b.email===o);return d?d.pass!==l?[null,`<strong>Error:</strong> The password you entered for the username <strong>${a(o)}</strong> is incorrect. <a href="/qp-login.php?action=lostpassword">Lost your password?</a>`]:[d,""]:[null,`<strong>Error:</strong> The username <strong>${a(o)}</strong> is not registered on this site. If you are unsure of your username, try your email address instead.`]},I={[`/qp-content/themes/${u.slug}/style.css`]:{body:`/*
Theme Name: ${u.name}
Author: the Quillpress team
Version: ${u.version}
Requires at least: 6.4
*/
${Ee(r.colour??"#7a3b1d","#fbf7f0")}
`},"/license.txt":`Quillpress - Web publishing software

This program is free software. It only exists inside this lab.
`};v.has("readme")||(I["/readme.html"]={body:`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>Quillpress &rsaquo; ReadMe</title></head>
<body>
<h1>Quillpress</h1><p>Version ${P.split(".").slice(0,2).join(".")}</p>
<p>Semantic Personal Publishing Platform</p>
<h2>First Things First</h2><p>Welcome. Quillpress is a very special project to its writers.</p>
</body>
</html>
`});for(let o of h)I[`/qp-content/plugins/${o.slug}/readme.txt`]=`=== ${o.name} ===
Contributors: ${o.slug.replace(/-/g,"")}team
Tags: ${o.slug.split("-").join(", ")}
Requires at least: 6.0
Tested up to: 6.8
Stable tag: ${o.version}

== Changelog ==

= ${o.version} =
* Small repairs.
`,o.on!==!1&&(I[`/qp-content/plugins/${o.slug}/assets/${o.slug}.css`]=`.${o.slug}{margin:12px 0}
`);return r.robots||(I["/robots.txt"]=`User-agent: *
Disallow: /qp-admin/
Allow: /qp-admin/admin-ajax.php
`),{routes:[["GET /",(o,l)=>{let d=o.GET;if(d.author!==void 0){let b=i.find(D=>String(D.id)===d.author);if(b&&!v.has("users")){l.redirect(`/author/${g(b)}/`,301);return}return t(o,l)}if(d.p!==void 0){let b=w.find(D=>String(D.id)===d.p);if(b){l.redirect(L(b),301);return}return t(o,l)}if(d.s!==void 0){let b=w.filter(D=>(D.title+D.text).toLowerCase().includes(String(d.s).toLowerCase()));s(o,l,T(o,"Search",`<h1>Search results for: ${a(d.s)}</h1>${b.map(D=>k(D)).join(`
`)||"<p>Nothing was found.</p>"}`));return}s(o,l,T(o,"",w.slice(0,10).map(b=>k(b)).join(`
`),"home blog"))}],["GET /:year/:month/:slug/",(o,l)=>{let d=w.find(b=>L(b)===o.path);if(!d)return t(o,l);s(o,l,T(o,d.title,k(d,!0),"single"))}],["GET /author/:slug/",(o,l)=>{let d=i.find(b=>g(b)===o.params.slug);if(!d||v.has("users"))return t(o,l);s(o,l,T(o,d.name,`<h1>Author: ${a(d.name)}</h1>${w.filter(b=>b.author===d.id).map(b=>k(b)).join(`
`)}`,`archive author author-${g(d)} author-${d.id}`))}],["GET /feed/",(o,l)=>l.send(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0">
<channel>
	<title>${a(n)}</title>
	<link>${m(o)}</link>
	<generator>https://quillpress.example/?v=${P}</generator>
${w.slice(0,10).map(d=>`	<item>
		<title>${a(d.title)}</title>
		<link>${m(o)}${L(d)}</link>
		<creator>${a(j(d.author).name)}</creator>
		<pubDate>${new Date(d.t).toUTCString().replace("GMT","+0000")}</pubDate>
	</item>
`).join("")}</channel>
</rss>
`,"application/rss+xml; charset=UTF-8")],["GET /qp-login.php",(o,l)=>o.GET.action==="lostpassword"?l.html(T(o,"Lost Password",'<h1>Lost password</h1><p class="note">Please enter your username or email address. You will receive an email message with instructions on how to reset your password.</p><form method="post" action="/qp-login.php"><input type="hidden" name="action" value="lostpassword"><p><input name="log" aria-label="Username or Email Address"></p><button>Get New Password</button></form>')):y(o,l)],["POST /qp-login.php",(o,l)=>{let d=o.POST;if(d.action==="lostpassword")return i.find(Q=>Q.login===d.log||Q.email===d.log)?y(o,l,"Check your email for the confirmation link."):y(o,l,"<strong>Error:</strong> There is no account with that username or email address.");if(!d.log)return y(o,l,"<strong>Error:</strong> The username field is empty.");if(!d.pwd)return y(o,l,"<strong>Error:</strong> The password field is empty.",d.log);let[b,D]=Y(String(d.log),String(d.pwd));if(!b)return y(o,l,v.has("hints")?"<strong>Error:</strong> The username or the password is wrong.":D,i.some(V=>V.login===d.log)?d.log:"");l.start({user:b.login,id:b.id},"path=/; HttpOnly");let B=se(String(d.redirect_to??"/qp-admin/"),m(o));l.redirect(B?.origin===m(o)?B.pathname+B.search:"/qp-admin/",302)}],["GET /qp-admin/",(o,l)=>{if(!o.session?.user){l.redirect(`${m(o)}/qp-login.php?redirect_to=${encodeURIComponent(m(o)+"/qp-admin/")}&reauth=1`,302);return}l.html(T(o,"Dashboard",`<h1>Dashboard</h1><p>Howdy, ${a(o.session.user)}.</p><h2>At a Glance</h2><p>${w.length} posts. Quillpress ${P} running ${a(u.name)} theme.</p><h2>Plugins</h2><ul>${h.map(d=>`<li>${a(d.name)} ${a(d.version)}${d.on===!1?" (inactive)":""}</li>`).join("")}</ul>`))}],["ANY /qp-admin/admin-ajax.php",(o,l)=>l.status(400).send("0","text/html; charset=UTF-8")],["GET /qp-cron.php",(o,l)=>l.send("","text/html; charset=UTF-8")],["GET /qp-content/",(o,l)=>l.send("","text/html; charset=UTF-8")],["GET /qp-content/plugins/",(o,l)=>l.send("","text/html; charset=UTF-8")],["GET /qp-json/",(o,l)=>p(l,{name:n,description:r.tagline??"Another Quillpress site",url:m(o),home:m(o),gmt_offset:"0",namespaces:["oembed/1.0",...h.filter(d=>d.api).map(d=>d.api),"qp/v2"],authentication:{},routes:Object.fromEntries(["/","/qp/v2","/qp/v2/posts","/qp/v2/users"].map(d=>[d,{methods:["GET"]}]))})],["GET /qp-json/qp/v2/users",(o,l)=>v.has("users")?p(l,{code:"rest_user_cannot_view",message:"Sorry, you are not allowed to list users.",data:{status:401}},401):p(l,i.filter(S).map(d=>f(d,o)))],["GET /qp-json/qp/v2/users/:id",(o,l)=>{let d=i.find(b=>String(b.id)===o.params.id);return d?v.has("users")||!S(d)?p(l,{code:"rest_user_cannot_view",message:"Sorry, you are not allowed to list users.",data:{status:401}},401):p(l,f(d,o)):p(l,{code:"rest_user_invalid_id",message:"Invalid user ID.",data:{status:404}},404)}],["GET /qp-json/qp/v2/posts",(o,l)=>{if(o.GET.status&&o.GET.status!=="publish"){p(l,{code:"rest_invalid_param",message:"Invalid parameter(s): status",data:{status:400,params:{status:"Status is forbidden."}}},400);return}l.set("X-QP-Total",w.length).set("X-QP-TotalPages",1),p(l,w.slice(0,10).map(d=>$(d,o)))}],["GET /qp-json/*",(o,l)=>p(l,{code:"rest_no_route",message:"No route was found matching the URL and request method.",data:{status:404}},404)],...v.has("xmlrpc")?[]:[["GET /xmlrpc.php",(o,l)=>l.status(405).set("Allow","POST").text("XML-RPC server accepts POST requests only.")],["POST /xmlrpc.php",(o,l)=>{let d=o.text,b=/<methodName>\s*([\w.]+)\s*<\/methodName>/.exec(d)?.[1],D=(H,_)=>{if(H==="qp.getUsersBlogs"){let[K]=Y(_[0]??"",_[1]??"");return K?null:[403,"Incorrect username or password."]}return[-32601,`server error. requested method ${H} does not exist.`]};if(!b)return z(l,-32700,"parse error. not well formed");let B=H=>[...H.matchAll(/<string>([^<]*)<\/string>/g)].map(_=>_[1]);if(b==="system.listMethods")return C(l,`  <params>
    <param>
      <value>
      <array><data>
${["system.multicall","system.listMethods","system.getCapabilities","demo.sayHello","pingback.ping","qp.getUsersBlogs","qp.getPosts"].map(H=>`  <value><string>${H}</string></value>`).join(`
`)}
</data></array>
      </value>
    </param>
  </params>`);let V=`<struct><member><name>isAdmin</name><value><boolean>1</boolean></value></member><member><name>url</name><value><string>${m(o)}/</string></value></member></struct>`;if(b==="demo.sayHello")return C(l,"  <params><param><value><string>Hello!</string></value></param></params>");if(b==="system.multicall"){let H=d.split(/<name>\s*methodName\s*<\/name>/).slice(1,501).map(_=>B(_));return C(l,`  <params><param><value><array><data>
${H.map(_=>{let K=D(_[0],_.slice(1));return K?`  <value><struct><member><name>faultCode</name><value><int>${K[0]}</int></value></member><member><name>faultString</name><value><string>${K[1]}</string></value></member></struct></value>`:`  <value><array><data><value><array><data><value>${V}</value></data></array></value></data></array></value>`}).join(`
`)}
</data></array></value></param></params>`)}let Q=D(b,B(d.slice(d.indexOf("</methodName>"))));return Q?z(l,...Q):C(l,`  <params><param><value><array><data><value>${V}</value></data></array></value></param></params>`)}]]],files:I,lost:t}}function ke(e,r,c){let i=e.product,n=i.split(".")[0],u=r.title??c.title??"A Girder site",h=r.users??[{id:1,login:"admin",name:"admin",pass:"not-in-any-list-5520"},{id:2,login:"editor",name:"editor",pass:"not-in-any-list-9917"}],v=new Set(r.without??[]),P=r.plugins??[{slug:"webcal",name:"Web Calendar",version:"2.0.3"}],x=(r.posts??Te.map(([t,s])=>({title:t,text:s}))).map((t,s)=>({id:t.id??s+1,status:"publish",author:1,...t})),E=(t,s,p)=>`<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8" />
${v.has("generator")?"":`<meta name="Generator" content="Girder ${n} (https://www.girder.example)" />
`}<meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${a(s?`${s} | ${u}`:u)}</title>
    <link rel="stylesheet" href="/core/themes/plank/css/base.css?s7k2q1" />
  </head>
  <body>
<header><a href="/">${a(u)}</a><nav><a href="/">Home</a><a href="/user/login">Log in</a></nav></header>
<main>
${p}
</main>
<footer>Powered by Girder</footer>
    <script type="application/json" data-girder-selector="girder-settings-json">{"path":{"baseUrl":"\\/","currentPath":"${a(t.path.slice(1))}"},"user":{"uid":${t.session?.id_??0}}}<\/script>
  </body>
</html>
`,w=(t,s,p,y=200)=>{s.status(y).set("X-Girder-Dynamic-Cache","MISS").set("X-UA-Compatible","IE=edge").set("Content-language","en").set("X-Content-Type-Options","nosniff").set("X-Frame-Options","SAMEORIGIN").set("Expires","Sun, 19 Nov 1978 05:00:00 GMT").set("Cache-Control","must-revalidate, no-cache, private"),v.has("generator")||s.set("X-Generator",`Girder ${n} (https://www.girder.example)`),s.set("X-Girder-Cache","HIT"),s.html(p)},L=(t,s)=>w(t,s,E(t,"Page not found","<h1>Page not found</h1><p>The requested page could not be found.</p>"),404),j=(t,s)=>w(t,s,E(t,"Access denied","<h1>Access denied</h1><p>You are not authorized to access this page.</p>"),403),g=(t,s,p="")=>w(t,s,E(t,"Log in",`<h1>Log in</h1>${p?`<div role="alert" class="note">${p}</div>`:""}<form class="user-login-form" action="/user/login" method="post"><p><label for="edit-name">Username</label><input id="edit-name" name="name"></p><p><label for="edit-pass">Password</label><input type="password" id="edit-pass" name="pass"></p><input type="hidden" name="form_id" value="user_login_form"><button name="op" value="Log in">Log in</button></form><p><a href="/user/password">Reset your password</a></p>`)),m=(t,s)=>`<article data-history-node-id="${t.id}"><h2><a href="/node/${t.id}" rel="bookmark">${a(t.title)}</a></h2><p>${a(s?t.text:t.text.slice(0,100))}</p></article>`,T={"/core/themes/plank/css/base.css":{body:Ee(r.colour??"#22577a","#f5f8fa")},"/core/misc/girder.js":`/**
 * @file
 * Defines the Girder JavaScript API.
 */
window.Girder = { behaviors: {}, locale: {} };
`,"/web.config":`<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
  </system.webServer>
</configuration>
`,...v.has("readme")?{}:{"/core/CHANGELOG.txt":`Girder ${i}, 2026-08-06
------------------------
New minor releases of Girder come out every six months.
`,"/core/INSTALL.txt":`INSTALLATION

See the online documentation at https://www.girder.example/docs
`,"/README.md":`# Girder

A content system. It only exists inside this lab.
`}};for(let t of P)T[`/modules/contrib/${t.slug}/${t.slug}.info.yml`]={body:`name: '${t.name}'
type: module
core_version_requirement: ^10

# Information added by the packaging script
version: '${t.version}'
project: '${t.slug}'
`,type:"text/plain"};return r.robots||(T["/robots.txt"]=`#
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
`),{routes:[["GET /",(t,s)=>w(t,s,E(t,"",x.filter(p=>p.status==="publish").slice(0,10).map(p=>m(p)).join(`
`)))],["GET /node",(t,s)=>w(t,s,E(t,"",x.filter(p=>p.status==="publish").map(p=>m(p)).join(`
`)))],["GET /node/:id",(t,s)=>{let p=x.find(y=>String(y.id)===t.params.id);return p?p.status!=="publish"&&!t.session?.user?j(t,s):w(t,s,E(t,p.title,m(p,!0))):L(t,s)}],["GET /user/login",(t,s)=>g(t,s)],["POST /user/login",(t,s)=>{let p=t.POST,y=h.find(f=>f.login===p.name);if(!y||y.pass!==p.pass)return g(t,s,'Unrecognized username or password. <a href="/user/password">Forgot your password?</a>');s.start({user:y.login,id_:y.id},"path=/; HttpOnly; SameSite=Lax"),s.redirect(`/user/${y.id}?check_logged_in=1`,303)}],["GET /user/logout",(t,s)=>{t.session&&t.site.sessions.delete(t.session.id),s.redirect("/",302)}],["GET /user/password",(t,s)=>w(t,s,E(t,"Reset your password",'<h1>Reset your password</h1><form method="post" action="/user/password"><p><label for="n">Username or email address</label><input id="n" name="name"></p><p>Password reset instructions will be sent to your registered email address.</p><button>Submit</button></form>'))],["POST /user/password",(t,s)=>w(t,s,E(t,"Log in",`<h1>Log in</h1><div class="note">If <em>${a(t.POST.name??"")}</em> is a valid account, an email will be sent with instructions to reset your password.</div>`))],["GET /user/:id",(t,s)=>{let p=h.find(y=>String(y.id)===t.params.id);return p?t.session?.user?w(t,s,E(t,p.name,`<h1>${a(p.name)}</h1><p>Member for 2 years 3 months</p>`)):j(t,s):L(t,s)}],["GET /admin",(t,s)=>t.session?.user===h[0].login?w(t,s,E(t,"Administration",`<h1>Administration</h1><p>Girder ${i}</p>`)):j(t,s)],["GET /admin/*",(t,s)=>j(t,s)]],files:T,lost:L}}var X=(e,r=20)=>Array.from({length:r},()=>e.pick("abcdefghjkmnpqrstuvwxyz23456789")).join("");function Se(e,r,c){let i=J(`left ${e.app}`),n={},u=c.hosts?.[0]??"www.example",h=(P,x,E="text/plain; charset=utf-8",w={})=>{n[P]={body:x,type:E,...w}},v=()=>Array.from({length:40},()=>i.pick("0123456789abcdef")).join("");for(let P of r)if(P==="git"){let x=v(),E=v();h("/.git/HEAD",`ref: refs/heads/main
`),h("/.git/config",`[core]
	repositoryformatversion = 0
	filemode = true
	bare = false
	logallrefupdates = true
[remote "origin"]
	url = https://git.${u.split(".").slice(-2).join(".")}/web/${e.app}.git
	fetch = +refs/heads/*:refs/remotes/origin/*
[branch "main"]
	remote = origin
	merge = refs/heads/main
`),h("/.git/refs/heads/main",x+`
`),h("/.git/logs/HEAD",`${"0".repeat(40)} ${E} Tyler Reed <tyler@${u.split(".").slice(-2).join(".")}> 1760956800 +0000	commit (initial): First version
${E} ${x} Tyler Reed <tyler@${u.split(".").slice(-2).join(".")}> 1762770000 +0000	commit: Move the passwords into .env
`)}else if(P==="env")h("/.env",e.lang==="php"?`APP_NAME=${e.app}
APP_ENV=production
APP_DEBUG=${!!e.debug}
APP_KEY=base64:${X(i,43)}=

DB_CONNECTION=mysql
DB_HOST=10.20.0.15
DB_DATABASE=${e.app}
DB_USERNAME=${e.app}
DB_PASSWORD=${X(i,14)}
`:`NODE_ENV=production
SECRET_KEY=${X(i,40)}
DATABASE_URL=postgres://${e.app}:${X(i,14)}@10.20.0.15/${e.app}
`);else if(P==="phpinfo")h("/info.php",`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "DTD/xhtml1-transitional.dtd">
<html><head><style type="text/css">body{background:#fff;color:#222;font-family:sans-serif}table{border-collapse:collapse;width:934px;max-width:100%;margin:1em auto}td,th{border:1px solid #666;padding:4px 5px;font-size:75%}.e{background:#ccf;width:300px;font-weight:bold}.v{background:#ddd;overflow-wrap:anywhere}h1{font-size:150%;text-align:center}</style>
<title>PHP ${e.version} - phpinfo()</title><meta name="ROBOTS" content="NOINDEX,NOFOLLOW,NOARCHIVE" /></head>
<body><h1>PHP Version ${e.version}</h1>
<table>${[["System",`Linux ${e.app}01 6.8.0-49-generic #49-Ubuntu SMP x86_64`],["Server API","Apache 2.0 Handler"],["Loaded Configuration File","/etc/php/8.3/apache2/php.ini"],["allow_url_fopen","On"],["allow_url_include","Off"],["disable_functions","no value"],["display_errors",e.debug?"On":"Off"],["open_basedir","no value"],["upload_max_filesize","2M"],["DOCUMENT_ROOT",e.root],["SERVER_ADDR",c.ip??"10.20.4.20"],["session.cookie_httponly","no value"],["session.save_path","/var/lib/php/sessions"]].map(([x,E])=>`<tr><td class="e">${x} </td><td class="v">${a(E)} </td></tr>`).join(`
`)}</table></body></html>
`,"text/html; charset=UTF-8",{headers:[["X-Powered-By",`PHP/${e.version}`]]});else if(P==="swp")h("/.config.php.swp",`b0VIM 9.1\0\0\0\0${e.app}01\0~tyler${e.root}/config.php\0\0\0U3210#"! \0\0<?php\0$db_host = '10.20.0.15';\0$db_user = '${e.app}';\0$db_pass = '${X(i,14)}';\0`,"application/octet-stream");else if(P==="backup")h(`/backup/${e.app}-2026-10-02.sql`,`-- Dump of ${e.app}, 2026-10-02 03:00
CREATE TABLE users (id int, name text, email text, password text);
INSERT INTO users VALUES (1,'admin','admin@${u}','$2y$10$${X(i,53)}');
`);else if(P==="composer")h("/composer.json",JSON.stringify({name:`web/${e.app}`,require:{php:">=8.2","monolog/monolog":"^3.0"},autoload:{"psr-4":{"App\\":"src/"}}},null,4)+`
`,"application/json");else if(P==="ds")h("/.DS_Store","\0\0\0Bud1\0\0\0"+["admin","backup","inc","upload"].map(x=>`\0\0\0${[...x].map(E=>"\0"+E).join("")}Ilocblob`).join(""),"application/octet-stream");else if(typeof P=="object")for(let[x,E]of Object.entries(P))h(x,E);else throw new Error(`grounds: there is no leftover called ${P}`);return n}var Z=(e,r,c="")=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${e}</title>
${c}</head>
<body>
${r}
</body>
</html>
`,re=e=>a(e).replace(/\//g,"&#47;"),Me={400:`Your browser sent a request that this server could not understand.<br />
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
problems. Please try again later.`},Ue=(e,r,c,i)=>({type:"text/html; charset=iso-8859-1",body:`<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">
<html><head>
<title>${e} ${e===401?"Unauthorized":A(e)}</title>
</head><body>
<h1>${e===401?"Unauthorized":A(e)}</h1>
<p>${e===405?`The requested method ${a(r.method)} is not allowed for this URL.`:(Me[e]??(a(c)||A(e))).replace("{M}",a(r.method))}</p>
<hr>
<address>${a(i.server)} Server at ${a(r.host.split(":")[0])} Port ${r.ctx.tls?443:80}</address>
</body></html>
`}),He={400:"The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).",401:"The request has not been applied to the target resource because it lacks valid authentication credentials for that resource.",403:"The server understood the request but refuses to authorize it.",404:"The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.",405:"The method received in the request-line is known by the origin server but not supported by the target resource.",500:"The server encountered an unexpected condition that prevented it from fulfilling the request."},Fe="body {font-family:Tahoma,Arial,sans-serif;} h1, h2, h3, b {color:white;background-color:#525D76;} h1 {font-size:22px;} h2 {font-size:16px;} h3 {font-size:14px;} p {font-size:12px;} a {color:black;} .line {height:1px;background-color:#525D76;border:none;}",Ne=(e,r,c,i,n)=>({type:"text/html;charset=utf-8",headers:[["Content-Language","en"]],body:`<!doctype html><html lang="en"><head><title>HTTP Status ${e} – ${A(e)}</title><style type="text/css">${Fe}</style></head><body><h1>HTTP Status ${e} – ${A(e)}</h1>${i.hideErrors?"":`<hr class="line" /><p><b>Type</b> ${n?"Exception":"Status"} Report</p>${n||c||e===404?`<p><b>Message</b> ${n?re(n.message):c?re(c):`The requested resource [${re(r.rawPath)}] is not available`}</p>`:""}<p><b>Description</b> ${He[e]??A(e)}</p>${n?`<p><b>Exception</b></p><pre>${re(q(n,i))}</pre><p><b>Note</b> The full stack trace of the root cause is available in the server logs.</p>`:""}<hr class="line" /><h3>Apache Tomcat/${i.version}</h3>`}</body></html>`}),q=(e,r)=>`${e.type}: ${e.message}
${(e.trace??[`lab.${r.app}.web.${e.at?.[0]?.replace(/\.\w+$/,"")??"MainServlet"}.doGet(${e.at?.[0]??"MainServlet.java"}:${e.at?.[1]??41})`,"javax.servlet.http.HttpServlet.service(HttpServlet.java:529)","javax.servlet.http.HttpServlet.service(HttpServlet.java:623)","org.apache.tomcat.websocket.server.WsFilter.doFilter(WsFilter.java:51)"]).map(c=>`	${c}`).join(`
`)}
`,Ie=`<style type="text/css">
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
`,Ge={401:["401 - Unauthorized: Access is denied due to invalid credentials.","You do not have permission to view this directory or page using the credentials that you supplied."],403:["403 - Forbidden: Access is denied.","You do not have permission to view this directory or page using the credentials that you supplied."],404:["404 - File or directory not found.","The resource you are looking for might have been removed, had its name changed, or is temporarily unavailable."],405:["405 - HTTP verb used to access this page is not allowed.","The page you are looking for cannot be displayed because an invalid method (HTTP verb) was used to attempt access."],500:["500 - Internal server error.","There is a problem with the resource you are looking for, and it cannot be displayed."]},ze=`<style>
 body {font-family:"Verdana";font-weight:normal;font-size: .7em;color:black;} 
 p {font-family:"Verdana";font-weight:normal;color:black;margin-top: -5px}
 b {font-family:"Verdana";font-weight:bold;color:black;margin-top: -5px}
 H1 { font-family:"Verdana";font-weight:normal;font-size:18pt;color:red }
 H2 { font-family:"Verdana";font-weight:normal;font-size:14pt;color:maroon }
 pre {font-family:"Consolas","Lucida Console",Monospace;font-size:11pt;margin:0;padding:0.5em;line-height:14pt}
</style>
`,ue=(e,r,c)=>`<!DOCTYPE html>
<html>
<head>
<title>${a(r)}</title>
<meta name="viewport" content="width=device-width" />
${ze}</head>
<body bgcolor="white">
<span><H1>Server Error in '/' Application.<hr width=100% size=1 color=silver></H1>
<h2> <i>${a(r)}</i> </h2></span>
<font face="Arial, Helvetica, Geneva, SunSans-Regular, sans-serif ">
${c}
<hr width=100% size=1 color=silver>
<b>Version Information:</b>&nbsp;Microsoft .NET Framework Version:4.0.30319; ASP.NET Version:${e.version}
</font>
</body>
</html>
`,Ye=(e,r,c,i,n)=>{if(n&&i.debug)return{type:"text/html; charset=utf-8",body:ue(i,n.message,`<b> Description: </b>An unhandled exception occurred during the execution of the current web request. Please review the stack trace for more information about the error and where it originated in the code.
<br><br>
<b> Exception Details: </b>${a(n.type)}: ${a(n.message)}<br><br>
<b>Source Error:</b> <br><br>
<table width=100% bgcolor="#ffffcc"><tr><td><code><pre>
${a(n.source??`Line ${n.at?.[1]??41}:     ${n.sql?"SqlDataReader reader = command.ExecuteReader();":"return View(model);"}`)}</pre></code></td></tr></table>
<br>
<b> Source File: </b> C:\\inetpub\\wwwroot\\${a(i.app)}\\${a(n.at?.[0]??"Default.aspx.cs")}<b> &nbsp;&nbsp; Line: </b> ${n.at?.[1]??41}
<br><br>
<b>Stack Trace:</b> <br><br>
<table width=100% bgcolor="#ffffcc"><tr><td><code><pre>
[${a(n.type.split(".").pop())}: ${a(n.message)}]
${(n.trace??[`${i.app}.${(n.at?.[0]??"Default.aspx.cs").replace(/\..*/,"")}.Page_Load(Object sender, EventArgs e) in C:\\inetpub\\wwwroot\\${i.app}\\${n.at?.[0]??"Default.aspx.cs"}:${n.at?.[1]??41}`,"System.Web.UI.Control.OnLoad(EventArgs e) +106","System.Web.UI.Page.ProcessRequestMain(Boolean includeStagesBeforeAsyncPoint, Boolean includeStagesAfterAsyncPoint) +3785"]).map(v=>"   "+a(v)).join(`
`)}
</pre></code></td></tr></table>`)};if(n)return{type:"text/html; charset=utf-8",body:ue(i,"Runtime Error",`<b> Description: </b>An application error occurred on the server. The current custom error settings for this application prevent the details of the application error from being viewed remotely (for security reasons). It could, however, be viewed by browsers running on the local server machine.
<br><br>`)};if(e===404&&/\.(aspx|ashx|asmx|axd)$/i.test(r.rawPath))return{type:"text/html; charset=utf-8",body:ue(i,"The resource cannot be found.",`<b> Description: </b>HTTP 404. The resource you are looking for (or one of its dependencies) could have been removed, had its name changed, or is temporarily unavailable. &nbsp;Please review the following URL and make sure that it is spelled correctly.
<br><br>
<b> Requested URL: </b>${a(r.rawPath)}<br><br>`)};let[u,h]=Ge[e]??[`${e} - ${A(e)}.`,c||A(e)];return{type:"text/html",body:`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"/>
<title>${u}</title>
${Ie}</head>
<body>
<div id="header"><h1>Server Error</h1></div>
<div id="content">
 <div class="content-container"><fieldset>
  <h2>${u}</h2>
  <h3>${a(h)}</h3>
 </fieldset></div>
</div>
</body>
</html>
`}},oe=(e,r)=>`Traceback (most recent call last):
${(e.trace??[`File "${r.root}/${e.at?.[0]??"app.py"}", line ${e.at?.[1]??41}, in ${e.fn??"view"}
    ${e.source??(e.sql?"cursor.execute(query)":"return handle(request)")}`]).map(c=>"  "+c).join(`
`)}
${e.type}: ${e.message}`,Be={400:"Bad Request (400)",403:"403 Forbidden",404:"Not Found",500:"Server Error (500)"},We={404:"The requested resource was not found on this server."},me=`<style type="text/css">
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
`,Xe=(e,r,c,i,n)=>{let u="text/html; charset=utf-8";if(e===405)return{type:u,body:""};if(i.debug&&e===404)return{type:u,body:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="content-type" content="text/html; charset=utf-8">
  <title>Page not found at ${a(r.path)}</title>
  <meta name="robots" content="NONE,NOARCHIVE">
  ${me}</head>
<body>
  <div id="summary">
    <h1>Page not found <span>(404)</span></h1>
    <table class="meta">
      <tr><th>Request Method:</th><td>${a(r.method)}</td></tr>
      <tr><th>Request URL:</th><td>${a(r.url.href)}</td></tr>
    </table>
  </div>
  <div id="info">
      <p>
      Using the URLconf defined in <code>${a(i.app)}.urls</code>,
      Django tried these URL patterns, in this order:
      </p>
      <ol>
${i.list().map(v=>`        <li><code>${a(v.slice(1).replace(/:(\w+)/g,"<str:$1>"))}</code></li>`).join(`
`)}
      </ol>
      <p>The current path, <code>${a(r.path.slice(1))}</code>, didn’t match any of these.</p>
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
`};if(i.debug&&n)return{type:u,body:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="content-type" content="text/html; charset=utf-8">
  <meta name="robots" content="NONE,NOARCHIVE">
  <title>${a(n.type.split(".").pop())} at ${a(r.path)}</title>
  ${me}</head>
<body>
<div id="summary">
  <h1>${a(n.type.split(".").pop())} at ${a(r.path)}</h1>
  <pre class="exception_value">${a(n.message)}</pre>
  <table class="meta">
    <tr><th>Request Method:</th><td>${a(r.method)}</td></tr>
    <tr><th>Request URL:</th><td>${a(r.url.href)}</td></tr>
    <tr><th>Django Version:</th><td>${i.version}</td></tr>
    <tr><th>Exception Type:</th><td>${a(n.type.split(".").pop())}</td></tr>
    <tr><th>Exception Value:</th><td><pre>${a(n.message)}</pre></td></tr>
    <tr><th>Exception Location:</th><td><span class="fname">${a(i.root)}/${a(n.at?.[0]??"views.py")}</span>, line ${n.at?.[1]??41}</td></tr>
    <tr><th>Python Version:</th><td>3.12.3</td></tr>
  </table>
</div>
<div id="traceback"><h2>Traceback</h2><pre>${a(oe(n,i))}</pre></div>
<div id="requestinfo"><h2>Settings</h2><table><tr><td>DATABASES</td><td class="code"><pre>${a(i.settings?.DATABASES??"{'default': {'ENGINE': 'django.db.backends.postgresql', 'PASSWORD': '********************'}}")}</pre></td></tr><tr><td>SECRET_KEY</td><td class="code"><pre>'********************'</pre></td></tr></table></div>
</body>
</html>
`};if(e===403&&c==="csrf")return{type:u,body:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="content-type" content="text/html; charset=utf-8">
  <meta name="robots" content="NONE,NOARCHIVE">
  <title>403 Forbidden</title>
  ${me}</head>
<body>
<div id="summary">
  <h1>Forbidden <span>(403)</span></h1>
  <p>CSRF verification failed. Request aborted.</p>
</div>
</body>
</html>
`};let h=Be[e]??`${e} ${A(e)}`;return{type:u,body:`
<!doctype html>
<html lang="en">
<head>
  <title>${h}</title>
</head>
<body>
  <h1>${h}</h1><p>${We[e]??""}</p>
</body>
</html>
`}},Ve={400:"The browser (or proxy) sent a request that this server could not understand.",401:"The server could not verify that you are authorized to access the URL requested. You either supplied the wrong credentials (e.g. a bad password), or your browser doesn&#39;t understand how to supply the credentials required.",403:"You don&#39;t have the permission to access the requested resource. It is either read-protected or not readable by the server.",404:"The requested URL was not found on the server. If you entered the URL manually please check your spelling and try again.",405:"The method is not allowed for the requested URL.",413:"The data value transmitted exceeds the capacity limit.",429:"This user has exceeded an allotted request count. Try again later.",500:"The server encountered an internal error and was unable to complete your request. Either the server is overloaded or there is an error in the application."},Qe=(e,r,c,i,n)=>({type:"text/html; charset=utf-8",body:n&&i.debug?`<!doctype html>
<html lang=en>
  <head>
    <title>${a(n.type)}: ${a(n.message)}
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
<h1>${a(n.type.split(".").pop())}</h1>
<div class="detail">
  <p class="errormsg">${a(n.type)}: ${a(n.message)}</p>
</div>
<h2 class="traceback">Traceback <em>(most recent call last)</em></h2>
<pre>${a(oe(n,i))}</pre>
    </div>
  </body>
</html>
`:`<!doctype html>
<html lang=en>
<title>${e} ${A(e)}</title>
<h1>${A(e)}</h1>
<p>${c?a(c):Ve[e]??A(e)}</p>
`}),Ke={404:["The page you were looking for doesn't exist.","You may have mistyped the address or the page may have moved."],422:["The change you wanted was rejected.","Maybe you tried to change something you didn't have access to."],500:["We're sorry, but something went wrong.",""]},Je=(e,r,c,i,n)=>{if(i.debug&&(n||e===404)){let v=n?n.type:"Routing Error",P=n?n.message:`No route matches [${r.method}] "${r.path}"`;return{type:"text/html; charset=utf-8",body:Z("Action Controller: Exception caught",`<header role="banner">
  <h1>${a(v)}</h1>
</header>
<main role="main" id="container">
  <h2>${a(P)}</h2>
  <p><code>Rails.root: ${a(i.root)}</code></p>
${n?`<pre>${a((n.trace??[`app/controllers/${n.at?.[0]??"application_controller.rb"}:${n.at?.[1]??41}:in 'index'`]).join(`
`))}</pre>`:`<h2>Routes</h2>
<table>${i.list().map(x=>`<tr><td>${a(x)}</td></tr>`).join("")}</table>`}
</main>`,`<style>body{background:#fafafa;margin:0;font:15px sans-serif}header{background:#c52f24;color:#fff;padding:.5em 1.5em}main{padding:1em 1.5em}</style>
`)}}let[u,h]=Ke[e]??[A(e),c??""];return{type:"text/html; charset=utf-8",body:Z(`${u.replace(/\.$/,"")} (${e})`,`  <div class="dialog">
    <div>
      <h1>${u}</h1>
      <p>${a(h)}</p>
    </div>
    <p>If you are the application owner check the logs for more information.</p>
  </div>`,`<style>.rails-default-error-page{background:#efefef}body{background:#efefef;color:#2e2f30;text-align:center;font-family:arial,sans-serif;margin:0}.dialog{width:95%;max-width:33em;margin:4em auto 0}.dialog>div{border:1px solid #ccc;border-top:#b00100 solid 4px;background:#fff;padding:7px 12% 0}h1{font-size:100%;color:#730e15;line-height:1.5em}</style>
`)}},Ce=(e,r)=>`${e.type}: ${e.message}
${(e.trace??[`at ${r.root}/${e.at?.[0]??"server.js"}:${e.at?.[1]??41}:19`,`at Layer.handleRequest (${r.root}/node_modules/router/lib/layer.js:152:17)`,`at next (${r.root}/node_modules/router/lib/route.js:157:13)`]).map(c=>"    "+c).join(`
`)}`,Ze=(e,r,c,i,n)=>({type:"text/html; charset=utf-8",headers:[["Content-Security-Policy","default-src 'none'"],["X-Content-Type-Options","nosniff"]],body:Z("Error",`<pre>${n?i.debug?a(Ce(n,i)).replace(/\n/g,"<br>").replace(/ {2}/g," &nbsp;"):A(e):e===404||e===405?`Cannot ${a(r.method)} ${a(r.rawPath)}`:a(c||A(e))}</pre>`)}),Ae={401:"Unauthorized",403:"Forbidden",404:"Not Found",419:"Page Expired",429:"Too Many Requests",500:"Server Error",503:"Service Unavailable"},qe=(e,r,c,i,n)=>({type:"text/html; charset=UTF-8",body:n&&i.debug?Z(a(n.message),`<main><p>${a(n.type)}</p><h1>${a(n.message)}</h1><p>PHP ${i.php} &middot; Laravel ${i.version}</p><pre>${a(`${i.root}/app/Http/Controllers/${n.at?.[0]??"Controller.php"}:${n.at?.[1]??41}`)}</pre>${n.sql?`<h2>Queries</h2><pre>${a(n.sql)}</pre>`:""}</main>`,`<style>body{font:15px system-ui;margin:32px;background:#f7f7f8}h1{font-size:22px}pre{background:#fff;padding:12px;border:1px solid #ddd;white-space:pre-wrap}</style>
`):Z(Ae[e]??A(e),`<div class="relative flex items-top justify-center"><div class="code">${e}</div><div class="message">${a(Ae[e]??A(e))}</div></div>`,`<meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{margin:0;font-family:ui-sans-serif,system-ui,sans-serif;background:#f7fafc;color:#718096}.relative{display:flex;min-height:100vh;align-items:center;justify-content:center;font-size:1.125rem;letter-spacing:.05em}.code{padding:0 1rem;border-right:1px solid #cbd5e0}.message{padding:0 1rem;text-transform:uppercase}</style>
`)}),et=(e,r,c,i,n)=>{let u=r.ctx.now;return/text\/html/.test(r.h("accept")??"")?{type:"text/html;charset=UTF-8",headers:[["Content-Language","en"]],body:`<html><body><h1>Whitelabel Error Page</h1><p>This application has no explicit mapping for /error, so you are seeing this as a fallback.</p><div id='created'>${R("%a %b %d %H:%M:%S",u)} UTC ${R("%Y",u)}</div><div>There was an unexpected error (type=${A(e)}, status=${e}).</div>${i.debug&&(n||c)?`<div>${a(n?.message??c)}</div>`:""}${i.debug&&n?`<div style='white-space:pre-wrap;'>${a(q(n,i))}</div>`:""}</body></html>`}:{type:"application/json",body:JSON.stringify({timestamp:W(u).replace("Z","+00:00"),status:e,error:A(e),...i.debug&&n?{exception:n.type,message:n.message,trace:q(n,i)}:i.debug&&c?{message:c}:{},path:r.rawPath})}},tt=null,nt=()=>`s%3A${O(32,M+"-_")}.${O(43,M)}`,rt=()=>O(32).replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,"$1-$2-$3-$4-$5"),ot=[["Expires","Thu, 19 Nov 1981 08:52:00 GMT"],["Cache-Control","no-store, no-cache, must-revalidate"],["Pragma","no-cache"]],st=e=>e.status===403?`AH01630: client denied by server configuration: /var/www/html${e.target.split("?")[0]}`:null,at=e=>r=>r.status===404&&/\.\w{2,5}$/.test(r.target.split("?")[0])?`open() "${e}${r.target.split("?")[0]}" failed (2: No such file or directory)`:null,N={php:{label:"PHP on Apache",version:"8.3.6",web:"2.4.58",server:e=>`Apache/${e.web} (Ubuntu)`,cookie:"PHPSESSID",sid:()=>O(26,ae),ext:".php",index:"index.php",params:"php",lang:"php",root:"/var/www/html",headers:e=>[["X-Powered-By",`PHP/${e.version}`]],session:ot,page:Ue,trace:!0,closed:/\/\.ht|^\/server-(status|info)\/?$/,access:"/var/log/apache2/access.log",error:"/var/log/apache2/error.log",format:"combined",errors:"apache",tell:st,faultLog:(e,r)=>[`PHP Fatal error:  Uncaught ${e.type}: ${e.message} in ${r.root}/${e.at?.[0]??"index.php"}:${e.at?.[1]??41}
Stack trace:
#0 {main}
  thrown in ${r.root}/${e.at?.[0]??"index.php"} on line ${e.at?.[1]??41}`.replace(/\n/g,"\\n"),"error","php"]},tomcat:{label:"Java on Tomcat",version:"9.0.98",server:()=>null,cookie:"JSESSIONID",sid:()=>O(32,"0123456789ABCDEF"),ext:".jsp",index:"index.jsp",params:"java",lang:"java",root:"/opt/tomcat/webapps/ROOT",headers:()=>[],page:Ne,closed404:/^\/(WEB-INF|META-INF)(\/|$)/i,semi:!0,access:"/opt/tomcat/logs/localhost_access_log.txt",error:"/opt/tomcat/logs/catalina.out",format:"common",errors:"catalina",tell:()=>null,faultLog:(e,r)=>[`Servlet.service() for servlet [${(e.at?.[0]??"MainServlet").replace(/\.\w+$/,"")}] in context with path [] threw exception
${q(e,r).trimEnd()}`]},aspnet:{label:"ASP.NET on IIS",version:"4.8.4797.0",web:"10.0",server:e=>`Microsoft-IIS/${e.web}`,cookie:"ASP.NET_SessionId",sid:()=>O(24,"abcdefghijklmnopqrstuvwxyz012345"),ext:".aspx",index:"Default.aspx",params:"aspnet",lang:"csharp",root:"C:\\inetpub\\wwwroot",headers:()=>[["X-AspNet-Version","4.0.30319"],["X-Powered-By","ASP.NET"]],page:Ye,nocase:!0,closed404:/^\/(web\.config|bin(\/|$)|app_data(\/|$)|app_code(\/|$))/i,access:"/var/log/iis/u_ex.log",error:"/var/log/iis/application.log",format:"w3c",errors:"windows",tell:()=>null,faultLog:e=>[`Exception information:
    Exception type: ${e.type.split(".").pop()}
    Exception message: ${e.message}`]},django:{label:"Django",version:"5.2.8",server:()=>"nginx/1.24.0 (Ubuntu)",cookie:"sessionid",sid:()=>O(32,ae),ext:"/",index:"",params:"last",lang:"python",root:"/srv/app",headers:()=>[["X-Frame-Options","DENY"],["X-Content-Type-Options","nosniff"],["Referrer-Policy","same-origin"],["Cross-Origin-Opener-Policy","same-origin"]],page:Xe,slash:!0,access:"/var/log/nginx/access.log",error:"/var/log/app/django.log",format:"nginx",errors:"django",tell:e=>e.status===404?`Not Found: ${e.target.split("?")[0]}`:e.status===403?`Forbidden: ${e.target.split("?")[0]}`:null,faultLog:(e,r,c)=>[`Internal Server Error: ${c.path}
${oe(e,r)}`]},flask:{label:"Flask",version:"3.1.2",server:e=>e.debug?"Werkzeug/3.1.3 Python/3.12.3":"gunicorn",cookie:"session",sid:()=>O(43,M+"-_"),ext:"",index:"",params:"first",lang:"python",root:"/srv/app",headers:()=>[],page:Qe,access:"/var/log/nginx/access.log",error:"/var/log/app/app.log",format:"nginx",errors:"python",tell:()=>null,faultLog:(e,r,c)=>[`Exception on ${c.path} [${c.method}]
${oe(e,r)}`]},rails:{label:"Ruby on Rails",version:"8.0.3",server:()=>"nginx/1.24.0 (Ubuntu)",cookie:e=>`_${e.app}_session`,sid:()=>`${O(86,M)}%2F${O(40,M)}--${O(16,M)}--${O(22,M)}%3D%3D`,ext:"",index:"",params:"rails",json:!0,lang:"ruby",root:"/srv/app",headers:(e,r)=>[["X-Frame-Options","SAMEORIGIN"],["X-XSS-Protection","0"],["X-Content-Type-Options","nosniff"],["X-Permitted-Cross-Domain-Policies","none"],["Referrer-Policy","strict-origin-when-cross-origin"],["X-Request-Id",r.rid??=rt()],["X-Runtime",(.004+parseInt(ee(r.target).slice(0,4),16)%400/1e4).toFixed(6)]],page:Je,access:"/var/log/app/production.log",error:"/var/log/app/production.log",format:"rails",errors:"rails",tell:()=>null,faultLog:e=>[`${e.type} (${e.message}):
  
app/controllers/${e.at?.[0]??"application_controller.rb"}:${e.at?.[1]??41}:in 'index'`]},express:{label:"Express on Node.js",version:"5.1.0",server:()=>null,cookie:"connect.sid",sid:nt,ext:"",index:"",params:"express",json:!0,lang:"js",root:"/srv/app",headers:()=>[["X-Powered-By","Express"]],page:Ze,access:"/var/log/app/access.log",error:"/var/log/app/error.log",format:"combined",errors:"node",tell:()=>null,faultLog:(e,r)=>[Ce(e,r)]},laravel:{label:"Laravel",version:"12.40.2",php:"8.3.6",server:()=>"nginx/1.24.0 (Ubuntu)",cookie:"laravel_session",sid:()=>`eyJpdiI6${O(240,M)}%3D`,ext:"",index:"index.php",params:"php",json:!0,lang:"php",root:"/var/www/app",headers:e=>[["X-Powered-By",`PHP/${e.php}`],["Cache-Control","no-cache, private"]],page:qe,access:"/var/log/nginx/access.log",error:"/var/log/app/laravel.log",format:"nginx",errors:"laravel",tell:()=>null,faultLog:(e,r)=>[`${e.message} {"exception":"[object] (${e.type.replace(/\\/g,"\\\\")}(code: 0): ${e.message} at ${r.root}/app/Http/Controllers/${e.at?.[0]??"Controller.php"}:${e.at?.[1]??41})"}`]},spring:{label:"Spring Boot",version:"3.5.7",server:()=>null,cookie:"JSESSIONID",sid:()=>O(32,"0123456789ABCDEF"),ext:"",index:"",params:"java",json:!0,lang:"java",root:"/opt/app",headers:()=>[["X-Content-Type-Options","nosniff"],["X-XSS-Protection","0"],["Cache-Control","no-cache, no-store, max-age=0, must-revalidate"],["Pragma","no-cache"],["Expires","0"],["X-Frame-Options","DENY"]],page:et,access:"/var/log/app/access_log.log",error:"/var/log/app/spring.log",format:"common",errors:"spring",tell:()=>null,faultLog:(e,r)=>[`Servlet.service() for servlet [dispatcherServlet] in context with path [] threw exception [Request processing failed: ${e.type}: ${e.message}] with root cause

${q(e,r).trimEnd()}`]},nginx:{label:"nginx, static files",version:"1.24.0",server:e=>`nginx/${e.version} (Ubuntu)`,cookie:"sid",sid:()=>O(32),ext:".html",index:"index.html",params:"first",lang:"js",root:"/var/www/html",headers:()=>[],page:tt,access:"/var/log/nginx/access.log",error:"/var/log/nginx/error.log",format:"nginx",errors:"nginx",tell:e=>at("/var/www/html")(e),faultLog:e=>[`upstream prematurely closed connection while reading response header from upstream (${e.type})`]}};N.quill={...N.php,label:"Quillpress, a blog and page system in PHP",cms:Pe,product:"6.8.2",cookie:"quillpress_logged_in"};N.girder={...N.php,label:"Girder, a content system in PHP",cms:ke,product:"10.4.1",cookie:e=>`SESS${ee(e.host??e.app).padEnd(16,"7").slice(0,16)}${ee(e.app)}`};for(let[e,r]of[["apache","php"],["jsp","tomcat"],["java","tomcat"],["iis","aspnet"],["node","express"],["python","flask"]])Object.defineProperty(N,e,{value:N[r],enumerable:!1});function Tt(e,r={}){let c=N[e];if(!c)throw new Error(`grounds: there is no stack called ${e}. There are: ${Object.keys(N).join(", ")}`);return i=>{let n={...c,name:e,app:(i.name??"app").replace(/\W/g,"")||"app",host:i.hosts?.[0],debug:!1,...r,headers:c.headers};for(let t of["cookie","server"])typeof n[t]=="function"&&(n[t]=n[t](n));let u=[];n.list=()=>u,n.url=t=>t===""||t==="/"?"/":`/${String(t).replace(/^\//,"")}${c.ext}`,n.sid0=c.sid,n.readonly=!1,n.root0&&(n.root=n.root0);let h=n.cms?n.cms(n,r,i):{routes:[],files:{}},v=(i.parts??[]).map(t=>t(n,i)).filter(Boolean),P={...Se(n,r.leftovers??[],i),...h.files,...Object.assign({},...v.map(t=>t.files??{})),...r.robots?{"/robots.txt":{body:`User-agent: *
${r.robots.map(t=>`Disallow: ${t}
`).join("")}`}}:{}},x=t=>async(s,p)=>{try{return await t(s,p)}catch(y){return n.fault(s,p,y)}},w=[...typeof i.routes=="function"?i.routes(i):i.routes??[],...v.flatMap(t=>t.routes??[]),...h.routes].map(([t,s])=>[t,x(s)]);for(let[t]of w){let s=t.split(" ")[1];s&&!u.includes(s)&&u.push(s)}let L={...P,...i.files},j={};if(c.nocase)for(let t of Object.keys(L))j[t.toLowerCase()]=t;n.fault=(t,s,p)=>{if(!(p instanceof ie)){if(t.ctx.net.strict)throw p;console.debug("grounds",i.name,p),p=new ie({java:"java.lang.RuntimeException",php:"Error",python:"RuntimeError",js:"Error",csharp:"System.Exception",ruby:"RuntimeError"}[n.lang]??"Error","Something went wrong")}t.fault=p;let[y,f,$]=n.faultLog(p,n,t);n.book?.fail(g(t,{error:y}),f,$);for(let S of["content-type","cache-control","location","etag"])s.del(S);if(p.wait&&s.delay(p.wait),n.name==="php"||n.cms){if(!n.debug){s.status(p.status),s.send("","text/html; charset=UTF-8");return}let S=`${n.root}/${p.at?.[0]??"index.php"}`;s.status(200).send(`${t.printed??""}<br />
<b>${p.level==="warning"?"Warning":"Fatal error"}</b>:  ${p.level==="warning"?"":`Uncaught ${a(p.type)}: `}${a(p.message)} in ${p.level==="warning"?`<b>${S}</b>`:S}${p.level==="warning"?"":`:${p.at?.[1]??41}
Stack trace:
#0 ${S}(${p.at?.[1]??41}): ${p.sql?"PDO-&gt;query()":"main()"}
#1 {main}
  thrown in <b>${S}</b>`} on line <b>${p.at?.[1]??41}</b><br />
`,"text/html; charset=UTF-8");return}s.error(p.status)};let g=(t,s)=>({t:t.ctx.now,ip:t.ip,user:t.session?.user??t.auth?.user,method:t.method,target:t.target,proto:t.ctx.proto==="h2"?"2.0":t.version,ref:t.h("referer"),ua:t.h("user-agent"),host:t.host,tls:!!t.ctx.tls,status:200,size:0,id:t.rid,...s}),m={...i,server:n.server??"",hide:n.server?i.hide:[...i.hide??[],"server"],cookie:i.cookie??n.cookie,log:void 0,files:L,routes:w,stack:n};m.ready=(t,s,p)=>{if(s.dressed)return;s.dressed=!0,i.ready?.(t,s,p);for(let f of v)f.ready?.(t,s,p);if(r.log){let f=r.log===!0?{}:typeof r.log=="string"?{access:r.log}:r.log;n.book=new ne({fs:f.fs??p?.vfs??t.m.vfs,access:f.access??n.access,error:f.error??n.error,format:f.format??n.format,errors:n.errors,owner:f.owner});let $=[...new Set(["/",...u.filter(C=>!/[:*]/.test(C)&&!/admin|login|logout|delete|api/i.test(C))])],S=t.now();n.book.old(r.traffic===void 0?[]:we(r.traffic===!0?{}:r.traffic,{now:S,pages:$,assets:Object.keys(L).filter(C=>/\.(css|js|svg|png|jpg)$/.test(C)),host:m.hosts[0],origin:`${s.tls?"https":"http"}://${m.hosts[0]}`}),n.tell)}let y=s.write.bind(s);s.write=(f,$)=>{if(y(f,$),!n.book||f.ctx.quiet)return;let S=g(f,{status:$.status,size:$.body.length,ms:$.delay,server:s.ip,route:s.match(f.path).length>0});n.book.hit(S);let C=!f.fault&&n.tell(S);C&&n.book.fail({...S,error:C},n.errors==="django"?"warn":"error","authz_core")}},m.before=async(t,s)=>{t.site.dressed||m.ready(t.ctx.net,t.site,t.ctx.net.m),t.stack=n;let p=ge(t),y,f;if(Object.defineProperties(t,{GET:{configurable:!0,get:()=>y??=le(p,n.params)},POST:{configurable:!0,get:()=>{if(!f)if(n.json&&/\bjson\b/.test(t.type)){let $=fe(t);f=$&&typeof $=="object"?$:{}}else f=le(pe(t),n.params);return f}}}),t.param=$=>t.POST[$]??t.GET[$],t.all=$=>[...p,...pe(t)].filter(([S])=>S===$).map(([,S])=>S),s.start=($,S)=>{let C=n.sid0();if(t.site.sessions.set(C,{id:C,created:t.ctx.now,...$}),s.cookie(t.site.cookie,C,S??{php:"path=/",tomcat:"Path=/; HttpOnly",aspnet:"path=/; HttpOnly; SameSite=Lax"}[e]??"Path=/; HttpOnly; SameSite=Lax"),n.session)for(let[z,Y]of n.session)s.set(z,Y);return C},n.trace&&t.method==="TRACE"){s.send(`${t.method} ${t.target} HTTP/${t.version}\r
${t.headers.text()}\r
`,"message/http");return}if(n.semi&&t.path?.includes(";")&&(t.pathParams=t.path,t.path=t.path.split("/").map($=>$.split(";")[0]).join("/")),/%2f/i.test(t.rawPath)&&(n.name==="php"||n.name==="tomcat"||n.cms)){s.error(n.name==="tomcat"?400:404);return}if(/%00/.test(t.rawPath)&&n.lang!=="js"){s.error(n.name==="php"||n.cms?404:400);return}if(n.nocase&&t.path&&!t.site.match(t.path).length){let $=t.path.toLowerCase(),S=j[$]??null;if(S)t.path=S;else if(t.site.routes.some(C=>new RegExp(C.re.source,"i").test(t.path))){let C=t.site.routes.find(I=>new RegExp(I.re.source,"i").test(t.path)),z=new RegExp(C.re.source,"i").exec(t.path),Y=0;t.path=C.p.replace(/:(\w+)|\*/g,()=>z[++Y]??"")}}if(n.closed?.test(t.path)){s.error(403);return}if(n.closed404?.test(t.path)){s.error(404);return}if(n.index&&t.path?.endsWith("/"+n.index)&&!t.site.match(t.path).length&&(t.path=t.path.slice(0,-n.index.length)),t.path&&!t.path.endsWith("/")&&!t.site.match(t.path).length&&t.site.match(t.path+"/").length&&(n.slash||!n.ext.match(/^$/))){let $=t.target.includes("?")?t.target.slice(t.target.indexOf("?")):"";s.status(n.name==="tomcat"?302:301).set("Location",n.name==="php"||n.cms?`${t.scheme}://${t.host}${t.rawPath}/${$}`:t.rawPath+"/"+$),n.name==="php"||n.cms?s.send(`<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">
<html><head>
<title>301 Moved Permanently</title>
</head><body>
<h1>Moved Permanently</h1>
<p>The document has moved <a href="${a(s.headers.get("location"))}">here</a>.</p>
<hr>
<address>${a(n.server)} Server at ${a(t.host)} Port ${t.ctx.tls?443:80}</address>
</body></html>
`,"text/html; charset=iso-8859-1"):s.send("","text/html; charset=utf-8");return}for(let $ of v)!s.sent&&$.before&&await x($.before)(t,s);s.sent||await x(async()=>i.before?.(t,s))(t,s),!s.sent&&h.lost&&["GET","HEAD","POST"].includes(t.method)&&!t.site.match(t.path).length&&h.lost(t,s)};let T=i.errorPage,k=null;return m.errorPage=(t,s,p)=>{if(T){let y=T(t,s,p,s.fault);if(y!=null)return k=null,y}return n.page?(k=s.page=n.page(t,s,p,n,s.fault),k.body):(k=null,`<html>\r
<head><title>${t} ${A(t)}</title></head>\r
<body>\r
<center><h1>${t} ${A(t)}</h1></center>\r
<hr><center>${a(n.server)}</center>\r
</body>\r
</html>\r
`)},m.after=async(t,s)=>{for(let f of(t.later??[]).splice(0))await f();if(t.page&&s.code>=400){s.set("Content-Type",t.page.type);for(let[f,$]of t.page.headers??[])s.set(f,$)}let p=s.headers.has("accept-ranges"),y=(n.name==="php"||n.cms)&&t.page&&!t.fault;if(!p&&!y&&!s.quiet)for(let[f,$]of n.headers(n,t))s.headers.has(f)||s.set(f,$);if(r.headers)for(let[f,$]of Object.entries(r.headers))s.set(f,$);for(let f of v)await f.after?.(t,s);await i.after?.(t,s)},m}}export{ye as a,ve as b,Re as c,we as d,N as e,Tt as f};
