import{h as x,i as h,l as w}from"/tracks/web/assets/chunk.XNZOMCQB.8388f4.js";var A=/^[^\s@<>,;"]+@[^\s@<>,;"]+$/,f=e=>(/<([^<>]*)>\s*$/.exec(String(e))?.[1]??String(e)).trim().toLowerCase(),E=e=>String(e??"").split(",").map(t=>t.trim()).filter(Boolean),F=e=>String(e).replace(/<style[^]*?<\/style>/gi,"").replace(/<a\b[^>]*href="([^"]*)"[^>]*>([^]*?)<\/a>/gi,(t,n,s)=>`${s} (${n})`).replace(/<(br|\/p|\/h\d|\/tr|\/li)\b[^>]*>/gi,`
`).replace(/<[^>]*>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/\n{3,}/g,`

`).trim();function P(e){let t=/\r?\n\r?\n/.exec(e),n=e.slice(0,t?t.index:e.length).replace(/\r?\n[ \t]+/g," "),s=[];for(let l of n.split(/\r?\n/)){let r=/^([!-9;-~]+):[ \t]*(.*)$/.exec(l);r&&s.push([r[1],r[2]])}return{headers:s,get:l=>s.find(([r])=>r.toLowerCase()===l.toLowerCase())?.[1]??null,all:l=>s.filter(([r])=>r.toLowerCase()===l.toLowerCase()).map(([,r])=>r),body:t?e.slice(t.index+t[0].length):""}}var u=class{constructor(t){this.m=t,this.boxes=[],this.all=[],this.subs=new Set,this.seen=new Set,this.n=0}on(t){return this.subs.add(t),()=>this.subs.delete(t)}box(t,n){return t=t.toLowerCase(),this.boxes.some(s=>s.address===t)||this.boxes.push({address:t,name:n??t}),this}fits(t,n){return t[0]==="*"?n.endsWith(t.slice(1)):t===n}of(t){return this.all.filter(n=>this.fits(t.toLowerCase(),n.rcpt))}send({from:t="no-reply@site.example",to:n,cc:s,bcc:l,replyTo:r,subject:y="",text:S,html:g,headers:M=[],unsafe:C,age:L=0,by:j="site",quiet:T}){let m=[["From",t],["To",[n].flat().join(", ")],["Cc",s],["Bcc",l],["Reply-To",r],["Subject",y],...M].filter(([,o])=>o!=null&&o!=="");if(!C){for(let[o,a]of m)if(/[\r\n]/.test(a))throw new w("ValueError",`Header values can't contain newlines (got '${String(a).slice(0,60).replace(/\r/g,"\\r").replace(/\n/g,"\\n")}' for header '${o}')`)}let c=this.m.now()-L*1e3,d=f(t).split("@")[1]??"site.example",D=`<${Math.floor(c/1e3).toString(36)}.${x(10)}@${d}>`,p=`${m.map(([o,a])=>`${o}: ${a}
`).join("")}Date: ${h("%a, %d %b %Y %H:%M:%S +0000",c)}
Message-ID: ${D}
MIME-Version: 1.0
Content-Type: ${g!==void 0?"text/html":"text/plain"}; charset=utf-8

${g??S??""}`,i=P(p),R=[...new Set(["to","cc","bcc"].flatMap(o=>i.all(o)).flatMap(E).map(f))].filter(o=>A.test(o)).slice(0,50),H=p.slice(0,p.indexOf(`

`)).split(`
`).filter(o=>!/^bcc:/i.test(o)).join(`
`)+`

`+i.body,b=[],$=i.get("content-type")??"";for(let o of R){let a={id:`m${++this.n}`,t:c,rcpt:o,from:i.get("from")??"",to:i.get("to")??"",subject:i.get("subject")??"",replyTo:i.get("reply-to"),html:/html/i.test($)?i.body:null,text:/html/i.test($)?F(i.body):i.body,raw:`Return-Path: <${f(t)}>
Delivered-To: ${o}
Received: from mail.${d} by mx.${o.split("@")[1]} with ESMTPS; ${h("%a, %d %b %Y %H:%M:%S +0000",c)}
${H}`,by:j};if(this.all.push(a),b.push(a),this.all.length>2e3&&this.all.shift(),!T)for(let k of[...this.subs])k(a)}return b}read(t){if(!this.seen.has(t.id)){this.seen.add(t.id);for(let n of[...this.subs])n(null)}}},q=e=>(e.grounds??={}).post??=new u(e);function B(e,t){let n=q(e);for(let s of t.boxes??[])n.box(s.address??s,s.name);for(let s of t.mail??[])n.send({quiet:!0,...s});return n.all.sort((s,l)=>s.t-l.t),n}var I=e=>[...new Set([...(e.html??"").matchAll(/href="([^"]+)"/gi)].map(t=>t[1].replace(/&amp;/g,"&")).concat([...e.text.matchAll(/https?:\/\/[^\s<>"')\]]+/g)].map(t=>t[0].replace(/[.,;:!?]+$/,""))))];export{f as a,P as b,q as c,B as d,I as e};
