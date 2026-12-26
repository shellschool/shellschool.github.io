import{a as Yn}from"./chunk.RBQ4OPNS.js";import{A as ce,B as X,C as Bn,E as qn,F as Kn,K as Vn,a as ge,b as He,c as ee,d as ne,e as Z,f as ut,g as We,h as xt,i as Un,j as _n,k as Re,l as nt,m as Be,n as Fn,o as St,p as H,q as P,r as Kt,s as zn,t as Gn,u as Hn,v as Wn,w as Mt,x as q,y as $,z as le}from"./chunk.27U2C567.js";var Vs="http://www.w3.org/2000/svg";function C(e,t,...n){let[s,...r]=e.split("."),o=document.createElement(s||"div");return r.length&&(o.className=r.join(" ")),Xn(o,t,n)}function ro(e,t,...n){return Xn(document.createElementNS(Vs,e),t,n)}function Xn(e,t,n){for(let[s,r]of Object.entries(t??{}))if(!(r==null||r===!1))if(s.startsWith("on"))e.addEventListener(s.slice(2).toLowerCase(),r);else if(s==="style"&&typeof r=="object")for(let[o,i]of Object.entries(r))o.startsWith("--")?e.style.setProperty(o,i):e.style[o]=i;else s==="html"?e.innerHTML=r:s==="class"?e.setAttribute("class",[e.getAttribute("class"),r].filter(Boolean).join(" ")):s in e&&!(e instanceof SVGElement)&&!["list","form"].includes(s)?e[s]=r:e.setAttribute(s,r===!0?"":r);return Vt(e,n),e}function Vt(e,t){for(let n of[t].flat(1/0))n!=null&&n!==!1&&e.append(n instanceof Node?n:String(n));return e}var de=e=>(e.replaceChildren(),e),oo=(e,t,n)=>Math.max(t,Math.min(n,e)),Et=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Ys="cubic-bezier(.2,.85,.25,1)";function Yt(e,t,n){return e.animate?e.animate(t,{duration:Et()?1:n.duration??200,easing:n.easing??Ys,fill:n.fill??"none",delay:Et()?0:n.delay??0}).finished.catch(()=>{}):Promise.resolve()}var Jn=()=>innerWidth<900;function Zn(e,{move:t,end:n,start:s,threshold:r=3,cursor:o}){if(e.button)return;let i=e.clientX,a=e.clientY,l=!1,d=e.pointerId,u=C("div.shield",{style:{cursor:o??"grabbing"}}),c=f=>{if(f.pointerId!==d)return;let h=f.clientX-i,g=f.clientY-a;if(!l){if(Math.hypot(h,g)<r)return;l=!0,document.body.append(u),s?.(f)}f.preventDefault(),t(h,g,f)},p=f=>{f.pointerId===d&&(removeEventListener("pointermove",c),removeEventListener("pointerup",p),removeEventListener("pointercancel",p),u.remove(),n?.(f,l))};addEventListener("pointermove",c,{passive:!1}),addEventListener("pointerup",p),addEventListener("pointercancel",p)}var be="#fff",Qn={powershell:["#3d6fd1","#1b3f8f",`<path d="M14 15l9 9-9 9" fill="none" stroke="${be}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 33h9" stroke="#9fd0ff" stroke-width="4" stroke-linecap="round"/>`],psadmin:["#3d6fd1","#1b3f8f",`<path d="M12 14l9 9-9 9" fill="none" stroke="${be}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 22l8 3v6c0 5-3.500 8-8 10-4.500-2-8-5-8-10v-6z" fill="#ffd34d" stroke="#7a5200" stroke-width="1.200"/><path d="M32 22v19M24.300 30.500h15.400" stroke="#2f63c4" stroke-width="2.200"/>`],cmd:["#3b4147","#15181b",`<path d="M12 17l6 6-6 6" fill="none" stroke="${be}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 30h11" stroke="${be}" stroke-width="3.200" stroke-linecap="round"/><path d="M36 14v9" stroke="#8fa39c" stroke-width="3.200" stroke-linecap="round"/>`],regedit:["#57b6d9","#1d6f96",`<path d="M24 9l12 6.500v13L24 35l-12-6.500v-13z" fill="${be}"/><path d="M12 15.500L24 22l12-6.500M24 22v13" stroke="#1d6f96" stroke-width="1.800" fill="none"/><path d="M33 30l6 3v6l-6 3-6-3v-6z" fill="#ffd34d"/>`],eventvwr:["#f0a640","#b8691a",`<rect x="11" y="10" width="21" height="28" rx="2.500" fill="${be}"/><path d="M15 17h13M15 22h13M15 27h8" stroke="#b8691a" stroke-width="2.200" stroke-linecap="round"/><path d="M33 24l7.500 13h-15z" fill="#d23b2f"/><path d="M33 29v3.500M33 34.800v.2" stroke="${be}" stroke-width="2" stroke-linecap="round"/>`],services:["#8ea0ad","#4e5f6c",`<path d="M21 10h5l1 4 3.500 1.500L34 13l3.500 3.500-2.500 3.500 1.500 3.500 4 1v5l-4 1-1.500 3.500" fill="none" stroke="${be}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="9.500" fill="${be}"/><circle cx="20" cy="28" r="3.600" fill="#4e5f6c"/><path d="M20 16.500v4M20 35.500v4M8.500 28h4M27.500 28h4" stroke="${be}" stroke-width="4"/>`],usersapp:["#5fb8a5","#22776a",`<circle cx="18" cy="18" r="6" fill="${be}"/><path d="M7 36c0-7 5-11 11-11s11 4 11 11z" fill="${be}"/><circle cx="32" cy="20" r="4.800" fill="#d5f3ec"/><path d="M31 27c6 0 10 3.500 10 9h-9c0-3.500-.5-6.500-2.800-8.800z" fill="#d5f3ec"/>`],taskschd:["#7f8cf0","#4450b8",`<circle cx="24" cy="25" r="13" fill="${be}"/><path d="M24 17v8l6 4" fill="none" stroke="#4450b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 13l5-4M36 13l-5-4" stroke="${be}" stroke-width="3" stroke-linecap="round"/>`],winsec:["#46a5e8","#1b5fae",`<path d="M24 8l14 5v10c0 9-6 14.500-14 18-8-3.500-14-9-14-18V13z" fill="${be}"/><path d="M17.500 24l4.500 4.500 9-9.500" fill="none" stroke="#1b5fae" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>`]};var es={...Qn},uo={win:()=>import("./man.Z5I3XD47.js")},co={win:"Windows"};var Zt="ss-foundations-v1",Tt=()=>({v:1,labs:{},eggs:{},cmds:{},started:Date.now(),days:{}}),$e=Tt(),Jt=!0;try{let e=localStorage.getItem(Zt);e&&($e={...Tt(),...JSON.parse(e)})}catch{Jt=!1}var Xt=new Set,ts=0,Je={get data(){return $e},persistent:()=>Jt,save(){clearTimeout(ts),ts=setTimeout(()=>{try{localStorage.setItem(Zt,JSON.stringify($e))}catch{Jt=!1}},60);for(let e of Xt)e()},on(e){return Xt.add(e),()=>Xt.delete(e)},lab(e){return $e.labs[e]??={done:{},hints:0}},peek(e){return $e.labs[e]},egg(e){return $e.eggs[e]?!1:($e.eggs[e]=Date.now(),this.save(),!0)},cmd(e){if($e.cmds[e]){$e.cmds[e]++;return}$e.cmds[e]=1,this.save()},export(){return JSON.stringify($e,null,1)},import(e){let t=JSON.parse(e);if(!t||t.v!==1||typeof t.labs!="object")throw new Error("not a progress file");$e={...Tt(),...t},this.save()},wipe(){$e=Tt(),this.save()}};addEventListener("pagehide",()=>{try{localStorage.setItem(Zt,JSON.stringify($e))}catch{}});var Xs={key:'<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5L19.5 4M16 7.5l3 3M13.5 10l2 2"/>',expand:'<path d="M4 9.5V4h5.5M20 9.5V4h-5.5M4 14.5V20h5.5M20 14.5V20h-5.5M4.5 4.5l5 5M19.5 4.5l-5 5M4.5 19.5l5-5M19.5 19.5l-5-5"/>',shrink:'<path d="M10 4.5V10H4.5M14 4.5V10h5.5M10 19.5V14H4.5M14 19.5V14h5.5M9.5 9.5L4 4M14.5 9.5L20 4M9.5 14.5L4 20M14.5 14.5l5.5 5.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',min:'<path d="M6 12h12"/>',max:'<rect x="6" y="6" width="12" height="12" rx="1.5"/>',restore:'<rect x="5" y="8.5" width="10.5" height="10.5" rx="1.5"/><path d="M9 5.5h8.5A1.5 1.5 0 0 1 19 7v8.5"/>',back:'<path d="M14.5 6l-6 6 6 6"/>',fwd:'<path d="M9.5 6l6 6-6 6"/>',up:'<path d="M12 18V7M7 11.5L12 6.5l5 5"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chev:'<path d="M7 10l5 5 5-5"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',bulb:'<path d="M9 17.5h6M10 20.5h4M8 13.6a5.5 5.5 0 1 1 8 0c-.7.7-1 1.4-1 2.4H9c0-1-.3-1.7-1-2.4z"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.5v4h4"/>',sound:'<path d="M5 9.5v5h3l4 3.5V6L8 9.5H5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M5 9.5v5h3l4 3.5V6L8 9.5H5zM16 10l4.5 4.5M20.5 10L16 14.5"/>',full:'<path d="M5 9.5V5h4.5M19 9.5V5h-4.5M5 14.5V19h4.5M19 14.5V19h-4.5"/>',sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',moon:'<path d="M20 13.5A8 8 0 1 1 10.5 4a6.3 6.3 0 0 0 9.5 9.5z"/>',book:'<path d="M4.5 5.5c2.5-1 5-.8 7.5.8 2.5-1.6 5-1.8 7.5-.8v13c-2.5-1-5-.8-7.5.8-2.5-1.6-5-1.8-7.5-.8zM12 6.5v12.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',quiz:'<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1-1.3 2M12 17.2v.1"/><circle cx="12" cy="12" r="8.5"/>',panel:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M10 5v14"/>',flag:'<path d="M6 20.5V4.5M6 5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',play:'<path d="M8 5.5v13l10.5-6.5z"/>',pause:'<path d="M8.5 6v12M15.5 6v12"/>',step:'<path d="M6 5.5v13L15 12zM18 5.5v13"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1"/>',plus:'<path d="M12 6v12M6 12h12"/>',trash:'<path d="M5.5 7.5h13M10 7V5h4v2M7.5 7.5l.8 11.5h7.4l.8-11.5M10.5 11v5M13.5 11v5"/>',wifi:'<path d="M4 10a12 12 0 0 1 16 0M7 13.3a7.5 7.5 0 0 1 10 0M10 16.5a3 3 0 0 1 4 0"/>',lock:'<rect x="6" y="11" width="12" height="8.5" rx="1.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',out:'<path d="M10 5H5.5v13.5H19V14M13.5 5H19v5.5M19 5l-8 8"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',power:'<path d="M12 4v8M7.5 6.7a7 7 0 1 0 9 0"/>',grid:'<rect x="5" y="5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="5" width="5.5" height="5.5" rx="1"/><rect x="5" y="13.5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="13.5" width="5.5" height="5.5" rx="1"/>',dl:'<path d="M12 4.5v10M7.5 10.5l4.5 4.5 4.5-4.5M5 19h14"/>',ul:'<path d="M12 15V5M7.5 9L12 4.5 16.5 9M5 19h14"/>',rabbit:'<path d="M9 10C7.5 7 7.3 3.5 8.8 3.3c1.5-.2 2.2 3 2.4 5.7M13 9c.3-3 1.3-5.9 2.7-5.5 1.4.4.8 4-.8 6.6M6.5 15.2c0-3.3 2.4-6 5.6-6s5.4 2.7 5.4 6-2.3 5.3-5.4 5.3-5.6-2-5.6-5.3zM10 14.2v.1M14 14.2v.1M11.2 16.8l.9.7.8-.7"/>'},st=(e,t=18)=>C("span.i",{html:`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Xs[e]??""}</svg>`}),se="#fff",ns={terminal:["#1b2421","#0c1210",'<path d="M13 16l8 8-8 8" fill="none" stroke="#34e27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 33h10" stroke="#4fc3f7" stroke-width="4" stroke-linecap="round"/>'],files:["#ffd36b","#f0a92e",'<path d="M10 16a2 2 0 0 1 2-2h8l3 4h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff6dc"/><path d="M10 22h28v11a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff"/>'],editor:["#7db7ff","#3b78d8",`<rect x="13" y="10" width="22" height="28" rx="2.5" fill="${se}"/><path d="M17 17h14M17 22h14M17 27h9" stroke="#3b78d8" stroke-width="2.2" stroke-linecap="round"/><path d="M36 21l3 3-9 9-4 1 1-4z" fill="#ffc14d"/>`],taskmgr:["#4bc6b9","#1f8a83",`<rect x="10" y="13" width="28" height="22" rx="2.5" fill="${se}"/><path d="M13 27l5-1 3-7 4 11 3-6 2 3h5" fill="none" stroke="#1f8a83" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`],hex:["#b79bff","#6f4fd0",`<path d="M24 9l12 7v15l-12 7-12-7V16z" fill="${se}"/><text x="24" y="28.5" font-family="JetBrains Mono,monospace" font-weight="700" font-size="11" text-anchor="middle" fill="#6f4fd0">0x</text>`],bits:["#ff9f8a","#dc5a48",`<rect x="10" y="18" width="13" height="13" rx="6.5" fill="${se}"/><rect x="25" y="18" width="13" height="13" rx="6.5" fill="#7d2218"/><circle cx="16.5" cy="24.5" r="3.5" fill="#dc5a48"/><circle cx="31.5" cy="24.5" r="3.5" fill="${se}"/>`],builder:["#8fd694","#3a9a5a",`<rect x="12" y="12" width="24" height="24" rx="2.5" fill="#1d5a36"/><rect x="18" y="18" width="12" height="12" rx="1.5" fill="${se}"/><path d="M15 15h1M15 33h1M32 15h1M32 33h1M21 14v2M27 14v2M21 32v2M27 32v2M14 21h2M14 27h2M32 21h2M32 27h2" stroke="#ffd36b" stroke-width="2" stroke-linecap="round"/>`],cpu:["#6f8cff","#3247b8",`<rect x="14" y="14" width="20" height="20" rx="3" fill="${se}"/><rect x="19" y="19" width="10" height="10" rx="1.5" fill="#3247b8"/><path d="M19 9v4M24 9v4M29 9v4M19 35v4M24 35v4M29 35v4M9 19h4M9 24h4M9 29h4M35 19h4M35 24h4M35 29h4" stroke="${se}" stroke-width="2.2" stroke-linecap="round"/>`],cache:["#ffb35c","#d9731a",`<rect x="20" y="10" width="8" height="6" rx="1.5" fill="${se}"/><rect x="16" y="18" width="16" height="6" rx="1.5" fill="#fff" opacity=".9"/><rect x="12" y="26" width="24" height="6" rx="1.5" fill="#fff" opacity=".75"/><rect x="8" y="34" width="32" height="5" rx="1.5" fill="#fff" opacity=".5"/>`],memory:["#ff86b0","#c93a72",`<rect x="9" y="16" width="30" height="15" rx="2" fill="${se}"/><path d="M14 20v7M20 20v7M26 20v7M32 20v7" stroke="#c93a72" stroke-width="3.5"/><path d="M12 31v4M17 31v4M22 31v4M27 31v4M32 31v4M36 31v4" stroke="${se}" stroke-width="2"/>`],sched:["#59d0e8","#1b87ab",`<circle cx="24" cy="24" r="14" fill="${se}"/><path d="M24 24V10a14 14 0 0 1 12.1 21z" fill="#ffc14d"/><path d="M24 24l12.1 7A14 14 0 0 1 12 31z" fill="#1b87ab"/>`],planner:["#ff9d6c","#d9532c",`<rect x="10" y="12" width="28" height="27" rx="4" fill="${se}"/><path d="M10 16a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v4H10z" fill="#7a2410"/><path d="M17 9v6M31 9v6" stroke="${se}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="29.5" r="6.4" fill="none" stroke="#d9532c" stroke-width="2.4"/><path d="M24 26v3.7l2.6 1.8" fill="none" stroke="#d9532c" stroke-width="2.2" stroke-linecap="round"/>`],logview:["#7fa8ff","#3557c9",`<rect x="9" y="11" width="30" height="26" rx="4" fill="${se}"/><path d="M14 30v-4M19 30v-9M24 30v-5M29 30V17M34 30v-7" stroke="#3557c9" stroke-width="3" stroke-linecap="round"/><path d="M29 22v-5" stroke="#ff5d5d" stroke-width="3" stroke-linecap="round"/>`],trace:["#a4d65e","#5b9622",`<path d="M10 16h28M10 24h28M10 32h28" stroke="${se}" stroke-width="2.6" stroke-linecap="round"/><circle cx="17" cy="16" r="3.6" fill="#24430a"/><circle cx="30" cy="24" r="3.6" fill="#24430a"/><circle cx="22" cy="32" r="3.6" fill="#ffd36b"/>`],disk:["#aab8c5","#5e7387",`<rect x="11" y="10" width="26" height="28" rx="3" fill="${se}"/><circle cx="24" cy="21.5" r="8" fill="#5e7387"/><circle cx="24" cy="21.5" r="2.5" fill="${se}"/><path d="M15 33.5h8" stroke="#5e7387" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="33.5" r="1.6" fill="#34c26a"/>`],perms:["#ffd36b","#d08a10",`<path d="M24 9l12 4v9c0 8-5 13-12 16-7-3-12-8-12-16v-9z" fill="${se}"/><path d="M19 24l4 4 7-8" fill="none" stroke="#d08a10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],guide:["#5fe39a","#1aa35d",`<path d="M10 13c5-2 10-1.5 14 1.5 4-3 9-3.5 14-1.5v21c-5-2-10-1.5-14 1.5-4-3-9-3.5-14-1.5z" fill="${se}"/><path d="M24 14.5V35" stroke="#1aa35d" stroke-width="2"/><path d="M14 19l3 2.5-3 2.5M28.5 20h6M28.5 25h6" fill="none" stroke="#1aa35d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],report:["#ff8f6b","#d2502a",`<rect x="13" y="11" width="22" height="27" rx="2.5" fill="${se}"/><rect x="18.5" y="8.5" width="11" height="6" rx="2" fill="#7a2a12"/><path d="M17.5 21l2 2 3-3.5M17.5 29l2 2 3-3.5M26 22h5.5M26 30h5.5" fill="none" stroke="#d2502a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`],weather:["#7cc8ff","#2f7fd6",`<circle cx="19" cy="19" r="6.5" fill="#ffd34d"/><path d="M17 34a6 6 0 0 1 .5-12 8.5 8.5 0 0 1 16 2.5A5 5 0 0 1 33 34z" fill="${se}"/>`],ram:["#ff5d8f","#7d3cff",`<path d="M27 8L13 26h9l-3 14 16-20h-9z" fill="#ffe14d" stroke="${se}" stroke-width="1.5" stroke-linejoin="round"/>`],bin:["#dfe6e3","#a9b6b1",`<path d="M14 16h20l-2 21a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2z" fill="${se}"/><path d="M12 15h24M20 15v-3h8v3M21 21v12M27 21v12" fill="none" stroke="#6b7a75" stroke-width="2.2" stroke-linecap="round"/>`],exe:["#e8edf0","#b6c1c8",`<rect x="11" y="12" width="26" height="24" rx="2.5" fill="${se}"/><path d="M11 18h26" stroke="#8b99a3" stroke-width="2"/><path d="M19 23l4 3.5-4 3.5M26 31h5" fill="none" stroke="#5a6972" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`]},Js={d:["#f4b43c",'<path d="M4 9a2 2 0 0 1 2-2h7l3 3.5h10a2 2 0 0 1 2 2V24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#eaa22a"/><path d="M4 13h24v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#ffcf66"/>']},Zs=(e,t)=>`<path d="M7 4h12l7 7v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#b9c4c9" stroke-width="1"/><path d="M19 4v7h7" fill="#e7edf0" stroke="#b9c4c9" stroke-width="1"/><rect x="3" y="17" width="19" height="8" rx="1.8" fill="${e}"/><text x="12.5" y="23" font-family="Inter,sans-serif" font-size="6" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;function go(e,t=48){let[n,s,r]=ns[e]??es[e]??ns.exe,o="g"+e;return C("span.app-i",{html:`<svg viewBox="0 0 48 48" width="${t}" height="${t}" aria-hidden="true"><defs><linearGradient id="${o}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${n}"/><stop offset="1" stop-color="${s}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#${o})"/>${r}</svg>`})}function ct(e,t,n=32){let s=(/\.([a-z0-9]+)$/i.exec(e)?.[1]??"").toLowerCase(),r;if(t.t==="d")r=Js.d[1];else{let o={txt:["#5e7387","TXT"],md:["#5e7387","MD"],log:["#7a8a94","LOG"],csv:["#2e9e5b","CSV"],pdf:["#d23b2f","PDF"],jpg:["#8a55d7","JPG"],png:["#8a55d7","PNG"],zip:["#c98a12","ZIP"],gz:["#c98a12","GZ"],tgz:["#c98a12","TGZ"],sh:["#1aa35d","SH"],exe:["#3b78d8","EXE"],dll:["#5a6972","DLL"],conf:["#5a6972","CONF"],html:["#d2702a","HTML"],css:["#2f7fd6","CSS"],php:["#6f4fd0","PHP"],db:["#1b87ab","DB"],url:["#1b87ab","URL"],docx:["#2f63c4","DOC"],xlsx:["#2e9e5b","XLS"],bak:["#7a8a94","BAK"],svg:["#d2702a","SVG"]}[s];r=Zs(...o??[t.mode&73?"#1aa35d":"#9aa7ae",t.mode&73?"BIN":s.slice(0,4).toUpperCase()||"···"])}return C("span.file-i",{html:`<svg viewBox="0 0 32 32" width="${n}" height="${n}" aria-hidden="true">${r}</svg>`})}var Qs=[["Tab","Complete a command or file name. Press twice to list the choices"],["↑ and ↓","Go through commands you typed before"],["Ctrl+C","Stop the running command, or clear the line"],["Ctrl+Z","Pause the running command. Use fg or bg to continue it"],["Ctrl+D","End input, or log out when the line is empty"],["Ctrl+L","Clear the screen"],["Ctrl+A / Ctrl+E","Jump to the start or end of the line"],["Ctrl+U / Ctrl+K","Cut everything before or after the cursor"],["Ctrl+W","Cut one word. In a browser on Windows or Linux this may close the tab"],["Ctrl+Y","Paste what you cut"],["Ctrl+R","Search your command history"],["!!","The last command. sudo !! is the famous one"],["!$","The last word of the last command"]],er=[["|","Send the output of one command into the next","ls /etc | wc -l"],[">","Write output to a file, replacing it","date > now.txt"],[">>","Add output to the end of a file","date >> log.txt"],["<","Read input from a file","sort < names.txt"],["2>","Send only error messages to a file","find / -name x 2> /dev/null"],["2>&1","Send errors to the same place as normal output","ls /nope > all.txt 2>&1"],["&&","Run the next command only if this one worked","mkdir a && cd a"],["||","Run the next command only if this one failed","grep -q x f || echo none"],[";","Run the next command either way","date; uptime"],["&","Run in the background","sleep 60 &"],["$( )","Use the output of a command inside another",'echo "I am $(whoami)"'],["*","Match any characters in a file name","ls *.txt"],["?","Match exactly one character","ls file?.log"],["[ ]","Match one character from a set","ls file[1-3].log"],["{ }","Make several words from one","mkdir -p app/{src,test}"],["~","Your home folder","cd ~"],[". and ..","This folder and the one above","cp ../a.txt ."],["' '","Keep every character exactly as typed","echo '$HOME'"],['" "',"Keep spaces, but still expand variables",'echo "$HOME"'],["\\","Take away the special meaning of the next character","cat my\\ file.txt"]],tr={title:"Linux",MAN:Wn,CATS:Gn,KEYS:Qs,SYMS:er,first:"ls"},ko=e=>{let t=e.MAN??Hn(e.default);return{symsTitle:e.symsTitle,MAN:t,CATS:[...new Set(Object.values(t).map(n=>n.cat))],KEYS:e.KEYS,SYMS:e.SYMS,title:e.title,first:e.first??Object.keys(t)[0]}};function nr(e,t=tr){let{MAN:n,CATS:s,KEYS:r,SYMS:o}=t,i=C("input.g-q",{type:"search",placeholder:`Search ${Object.keys(n).length} commands`,ariaLabel:"Search commands"}),a=C("div.g-side"),l=C("div.g-page"),d=null,u=f=>C("button.g-code",{type:"button",title:e?"Type this into the terminal":"Copy",onClick:()=>e?e(f):navigator.clipboard?.writeText(f)},C("code",{},f),C("span",{},e?"Try it":"Copy")),c=f=>{d=f;let h=n[f];de(l),l.scrollTop=0,f==="#keys"?l.append(C("h2",{},"Keyboard shortcuts"),C("table.g-t",{},r.map(([g,m])=>C("tr",{},C("td",{},C("kbd",{},g)),C("td",{},m))))):f==="#syms"?l.append(C("h2",{},"Symbols the shell understands"),C("table.g-t",{},o.map(([g,m,b])=>C("tr",{},C("td",{},C("code",{},g)),C("td",{},m,u(b)))))):h&&Vt(l,[C("div.g-h",{},C("h2",{},f),C("span.tag",{},h.cat),Je.data.cmds[f]?C("span.tag.ok",{},`Used ${Je.data.cmds[f]} time${Je.data.cmds[f]>1?"s":""}`):C("span.tag",{},"Not used yet")),C("p.g-sum",{},h.sum[0].toUpperCase()+h.sum.slice(1)+"."),C("pre.g-syn",{},h.syn),h.opts.length?[C("h3",{},"Options"),C("table.g-t",{},h.opts.map(([g,m])=>C("tr",{},C("td",{},C("code",{},g)),C("td",{},m[0].toUpperCase()+m.slice(1)))))]:"",C("h3",{},"Examples"),h.ex.map(([g,m])=>C("div.g-ex",{},u(g),C("p",{},m)))]),p()},p=()=>{let f=i.value.trim().toLowerCase();de(a),f||a.append(...[o&&["#syms",t.symsTitle??"Symbols: | > & *"],r&&["#keys","Keyboard shortcuts"]].filter(Boolean).map(([g,m])=>C("button.g-i",{type:"button",class:d===g?"on":"",onClick:()=>c(g)},m)));let h=0;for(let g of s){let m=Object.entries(n).filter(([b,w])=>w.cat===g&&(!f||b.includes(f)||w.sum.toLowerCase().includes(f)));if(m.length){h+=m.length,a.append(C("div.g-c",{},g));for(let[b,w]of m)a.append(C("button.g-i",{type:"button",class:d===b?"on":"",title:w.sum,onClick:()=>c(b)},C("b",{},b),C("span",{},w.sum),Je.data.cmds[b]?C("i.done",{ariaLabel:"used"},st("check",13)):""))}}!h&&f&&a.append(C("p.dim",{},"No command matches that. Try a simpler word."))};return i.addEventListener("input",p),i.addEventListener("keydown",f=>{f.key==="Enter"&&a.querySelector(".g-i")?.click()}),c(t.first),{el:C("div.guide",{},C("div.g-l",{},i,a),l),show:c,draw:p}}var xo={title:"Command Guide",w:840,h:520,min:[360,260],desc:"help manual reference commands",create(e,t){let n=t.lab?.desktop?.term??"terminal",s=nr(r=>{let i=t.desk.open(n);setTimeout(()=>(i?.inst?.term??t.machine.term)?.type(r.replace(/^(\$|#) /,"")),60)},t.machine.book);return e.append(s.el),t.args?.cmd&&s.show(t.args.cmd),{open:r=>r.cmd&&s.show(r.cmd)}}};var rt=class{constructor(t=[],{start:n=1200,critical:s=[]}={}){this.list=[],this.next=n,this.listeners=new Set,this.critical=new Set(s);for(let r of t)this.add(r)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,n){for(let s of[...this.listeners])s(t,n)}add(t){let n={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return n.pid??=this.next++,n.base=n.cpu,n.name??=n.cmd.split(" ")[0].split("/").pop(),this.list.push(n),n}spawn(t){this.next+=1+Math.floor(Math.random()*4);let n=this.add({start:"now",...t});return this.changed("spawn",n),n}get(t){return this.list.find(n=>n.pid===+t)}kids(t){return this.list.filter(n=>n.ppid===+t)}drop(t){let n=this.list.findIndex(s=>s.pid===t);if(n>=0){let[s]=this.list.splice(n,1);this.changed("exit",s)}}kill(t,n=15,s=null){let r=this.get(t);return r?s&&s.name!=="root"&&r.user!==s.name?"EPERM":n===0?"ok":n===19||n===20?(r.stat="T",r.base=r.cpu=0,this.changed("stop",r),"ok"):n===18?(r.stat="S",this.changed("cont",r),"ok"):r.stubborn&&n!==9?(this.changed("ignored",r),"ok"):(this.drop(r.pid),r.onKill?.(n),this.changed("killed",r),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};var en=864e5,Ae=6e4,Fe=e=>{let t=Math.max(0,Math.round(e/1e3));if(t<60)return t+"s ago";let n=Math.floor(t/60);if(n<60)return`${n}min${t%60&&n<10?` ${t%60}s`:""} ago`;let s=Math.floor(n/60);if(s<24)return`${s}h${n%60?` ${n%60}min`:""} ago`;let r=Math.floor(s/24);return r<7?`${r} day${r>1?"s":""} ago`:r<31?`${Math.floor(r/7)} week${r>=14?"s":""} ${r%7} days ago`:`${Math.floor(r/30)} month${r>=60?"s":""} ${r%30} days ago`},pt=["emerg","alert","crit","err","warning","notice","info","debug"],sr=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],rr=["sun","mon","tue","wed","thu","fri","sat"],tn={"@hourly":"0 * * * *","@daily":"0 0 * * *","@midnight":"0 0 * * *","@weekly":"0 0 * * 0","@monthly":"0 0 1 * *","@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *"},or=[["minute",0,59],["hour",0,23],["day-of-month",1,31],["month",1,12,sr,1],["day-of-week",0,7,rr,0]];function ht(e){let t=(tn[e.trim()]??e).trim().split(/\s+/);if(t.length!==5)return{error:"bad number of fields",field:Math.min(t.length,5)};let n=[],s=[];for(let r=0;r<5;r++){let[o,i,a,l,d]=or[r],u=new Set,c=p=>{let f=l?.indexOf(p.toLowerCase())??-1;return f>=0?f+d:/^\d+$/.test(p)?+p:NaN};for(let p of t[r].split(",")){let f=/^(\*|[a-z\d]+(?:-[a-z\d]+)?)(?:\/(\d+))?$/i.exec(p);if(!f)return{error:"bad "+o,field:r};let h=i,g=a;if(f[1]!=="*"){let[b,w]=f[1].split("-");h=c(b),g=w!==void 0?c(w):f[2]?a:h}let m=f[2]?+f[2]:1;if(!(h>=i&&g<=a&&h<=g&&m>0))return{error:"bad "+o,field:r};for(let b=h;b<=g;b+=m)u.add(r===4?b%7:b)}n.push(u),s.push(t[r][0]==="*")}return{f:n,star:s}}function ir(e,t){let n=new Date(t);if(!e.f[0].has(n.getUTCMinutes())||!e.f[1].has(n.getUTCHours())||!e.f[3].has(n.getUTCMonth()+1))return!1;let s=e.f[2].has(n.getUTCDate()),r=e.f[4].has(n.getUTCDay());return e.star[2]||e.star[4]?s&&r:s||r}function nn(e,t,n=1){let s=typeof e=="string"?ht(e):e;if(s.error)return[];let r=[],o=Math.floor(t/Ae)*Ae+Ae,i=o+366*5*en;for(;r.length<n&&o<i;){let a=new Date(o);if(!s.f[3].has(a.getUTCMonth()+1)){o=Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,1);continue}let l=s.f[2].has(a.getUTCDate()),d=s.f[4].has(a.getUTCDay());if(!(s.star[2]||s.star[4]?l&&d:l||d)){o=Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate()+1);continue}if(!s.f[1].has(a.getUTCHours())){o=Math.floor(o/36e5)*36e5+36e5;continue}s.f[0].has(a.getUTCMinutes())&&r.push(o),o+=Ae}return r}function At(e,{system:t=!1}={}){let n=[],s={},r=[];return e.split(`
`).forEach((o,i)=>{let a=o.trim();if(!a||a[0]==="#")return;let l;if(l=/^([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(a)){s[l[1]]=l[2].replace(/^["']|["']$/g,"");return}let d=a.split(/\s+/),u=a[0]==="@",c=u?1:5,p=d.slice(0,c).join(" ");if(u&&d[0]!=="@reboot"&&!tn[d[0]]){r.push([i+1,"bad time specifier"]);return}if(!u||tn[d[0]]){let m=ht(d.length<c?p+" x":p);if(m.error){r.push([i+1,m.error==="bad number of fields"?"bad command":m.error]);return}}let f=a.replace(new RegExp(`^(?:\\S+\\s+){${c-1}}\\S+\\s*`),""),h=null,g=f;if(t){let m=/^(\S+)\s+(.*)$/.exec(f);if(!m){r.push([i+1,"bad username"]);return}h=m[1],g=m[2]}if(!g){r.push([i+1,"bad command"]);return}n.push({expr:p,user:h,cmd:g,line:i+1,vars:{...s}})}),{jobs:n,vars:s,errors:r}}function Ct(e){let t={minutely:"* * * * *",hourly:"0 * * * *",daily:"0 0 * * *",weekly:"0 0 * * 1",monthly:"0 0 1 * *",yearly:"0 0 1 1 *"};if(t[e])return t[e];let n=/^(?:([A-Za-z]{3}(?:(?:\.\.|,|-)[A-Za-z]{3})*)\s+)?(?:(\*|\d{4})-(\*|\d{1,2})-(\*|\d{1,2})\s*)?(?:(\*|[\d,/*.]+):(\*|[\d,/*.]+)(?::(\d+))?)?$/.exec(e.trim());if(!n||!e.trim())return null;let s=(o,i)=>o==null?null:o.replace(/\.\./g,"-").replace(/^0+(?=\d)/,"").replace(/^(\d+)\/(\d+)$/,(a,l,d)=>+l===i?`*/${d}`:`${l}/${d}`),r=[s(n[6],0)??"0",s(n[5],0)??"0",s(n[4],1)??"*",s(n[3],1)??"*",(n[1]??"*").replace(/\.\./g,"-")].join(" ");return ht(r).error?null:r}function ar(e){let t={},n=null,s="";for(let r of e.split(`
`)){let o=s+r;if(/\\$/.test(o)&&!/^\s*[#;]/.test(o)){s=o.slice(0,-1)+" ";continue}if(s="",o=o.trim(),!o||/^[#;]/.test(o))continue;let i;if(i=/^\[(.+)\]$/.exec(o)){n=t[i[1]]??={};continue}if(!n||!(i=/^([^=]+?)\s*=\s*(.*)$/.exec(o))){(t._bad??=[]).push(o);continue}i[2]===""?n[i[1]]=[]:(n[i[1]]??=[]).push(i[2])}return t}var ss=["/etc/systemd/system","/run/systemd/system","/usr/lib/systemd/system"],Me=e=>/\.(service|timer|target|socket|mount|slice|scope)$/.test(e)?e:e+".service",Qt=e=>{let t=/^(\d+)([KMG])$/.exec(e??"");return t?t[1]*{K:1,M:1024,G:1048576}[t[2]]:1/0},lr={sshd:"ssh.service",CRON:"cron.service",cron:"cron.service",systemd:"init.scope","systemd-logind":"systemd-logind.service",rsyslogd:"rsyslog.service"},ft=class{constructor(t,{boot:n}){Object.assign(this,{w:t,vfs:t.vfs,users:t.users,procs:t.procs,net:t.net,now:t.now,host:t.host,boot:n}),this.journal=[],this.state={},this.loaded={},this.meta={},this.note=()=>{},this.at=[],this.open=[],this.gone=[],this.last=t.now(),this.mail=!0,this.rules=[],this.busy=!1,this.ran={},this.procs.on((s,r)=>{s==="exit"&&this.died(r)}),this.vfs.on((s,r)=>{if(s==="remove")for(let o of this.open)!o.dead&&(o.path===r||o.path.startsWith(r+"/"))&&(o.dead=!0,this.gone.push(o))})}log(t,n,{pri:s=6,pid:r=null,unit:o,t:i=this.now(),boot:a=0,fac:l="daemon",quiet:d}={}){let u={t:i,id:t,msg:n,pri:s,pid:r,unit:o??lr[t]??(this.state[t+".service"]?t+".service":t==="kernel"?null:"init.scope"),boot:a,fac:l};if(this.journal.push(u),d)return u;if(this.isActive("rsyslog.service")){let c=`${X("%b %e %H:%M:%S",i)} ${this.host} ${t}${r?`[${r}]`:""}: ${n}
`,p=(h,g="syslog")=>{let m=this.vfs.tryGet(h);m?(m.data+=c,m.m=i):this.vfs.exists(h.replace(/\/[^/]+$/,""))&&this.vfs.put(h,{data:c,owner:g,group:"adm",mode:416,mtime:i})},f=!1;for(let[h,g,m]of this.rules)if((h==="*"||h===l)&&(g==="*"||s<=pt.indexOf(g))){if(m==="stop"||m==="~"){f=!0;break}p(m)}f||p(l.startsWith("auth")?"/var/log/auth.log":l==="kern"?"/var/log/kern.log":"/var/log/syslog")}return this.onlog?.(u),u}seed(t,n=2026){for(let s of t.split(`
`)){let r=/^(\w{3} [ \d]\d \d\d:\d\d:\d\d) \S+ ([^\s:[]+)(?:\[(\d+)\])?: (.*)$/.exec(s);if(!r)continue;let o=/\bERROR\b|\[error\]|error:/.test(r[4])?3:/\bWARN|Failed password|Invalid user|BLOCK/.test(r[4])?4:6;this.log(r[2],r[4],{t:Date.parse(`${r[1]} ${n} UTC`),pid:r[3]?+r[3]:null,pri:o,quiet:!0,fac:r[2]==="kernel"?"kern":"daemon"})}this.sort()}sort(){this.journal.sort((t,n)=>t.boot-n.boot||t.t-n.t)}loadRules(){this.rules=[];let t=this.vfs.tryGet("/etc/rsyslog.d");for(let n of[...t?.c.keys()??[]].sort())if(n.endsWith(".conf"))for(let s of t.c.get(n).data?.split(`
`)??[]){let r=/^\s*([\w*]+)\.(\w+|\*)\s+(?:-?(\/\S+)|(stop|~))\s*$/.exec(s);r&&!/^(\*|kern|auth|mail|authpriv|daemon)$/.test(r[1])?this.rules.push([r[1],r[2],r[3]??r[4]]):/^\s*&\s*(stop|~)/.test(s)&&this.rules.length&&this.rules.push([...this.rules.at(-1).slice(0,2),"stop"])}}file(t){for(let n of ss){let s=`${n}/${t}`,r=this.vfs.tryGet(s,{follow:!1});if(r)return{path:s,masked:r.t==="l"&&r.target==="/dev/null",node:r.t==="l"?this.vfs.tryGet(s):r}}return null}drops(t){return[...this.vfs.tryGet(`/etc/systemd/system/${t}.d`)?.c?.entries()??[]].filter(([s])=>s.endsWith(".conf")).sort().map(([s,r])=>[`/etc/systemd/system/${t}.d/${s}`,r.data])}disk(t){let n=this.file(t);return!n||!n.masked&&!n.node?null:[n.masked?"":n.node.data,...this.drops(t).map(s=>s[1])].join(`
`)}unit(t){let n=this.loaded[t];if(!n){let s=this.file(t);if(!s||!s.masked&&!s.node)return null;let r=this.disk(t);n=this.loaded[t]={name:t,path:s.path,masked:s.masked,text:r,cfg:ar(r),drops:this.drops(t).map(o=>o[0])}}return n}stale(t){return this.loaded[t]&&this.disk(t)!==this.loaded[t].text}reload(){this.loaded={}}val(t,n,s,r=""){return t?.cfg[n]?.[s]?.at(-1)??r}names(){let t=new Set;for(let n of ss)for(let s of this.vfs.tryGet(n)?.c.keys()??[])/\.(service|timer|target)$/.test(s)&&t.add(s);return[...t].sort()}isActive(t){return this.state[t]?.active==="active"}wants(t){return[...t?.cfg.Install?.WantedBy??[]].flatMap(n=>n.split(/\s+/))}enabled(t){let n=this.file(t);if(!n)return null;if(n.masked)return"masked";let s=this.unit(t),r=s.cfg.Install;return!r||!(r.WantedBy??r.RequiredBy??r.Also??r.Alias)?"static":this.wants(s).some(o=>this.vfs.tryGet(`/etc/systemd/system/${o}.wants/${t}`,{follow:!1}))?"enabled":"disabled"}st(t){return this.state[t]??={active:"inactive",sub:"dead",pid:null,since:null,n:0}}desc(t){return this.val(this.unit(t),"Unit","Description",t)}set(t,n,s,r={}){Object.assign(this.st(t),{active:n,sub:s,since:this.now(),...r}),this.note("sys",`${t}:${n}`)}listen(t,n){let s=this.meta[t]?.ports??[],r=this.net.listen;if(this.net.listen=r.filter(o=>o.unit!==t),n)for(let o of typeof s=="function"?s(this):s)this.net.listen.push({proto:"tcp",addr:"0.0.0.0",name:this.st(t).name??t.replace(".service",""),pid:this.st(t).pid,unit:t,...o})}probe(t,n,s){let r=this.vfs,o=n.cfg.Service??{},i=this.val(n,"Service","User","root"),a=this.val(n,"Service","WorkingDirectory"),l=s.replace(/^[-@+!:]+/,"").split(/\s+/)[0],d=t;if(i!=="root"&&!this.users[i])return{step:"USER",code:217,sys:[`${d}: Failed to determine user credentials: No such process`,`${d}: Failed at step USER spawning ${l}: No such process`]};let u={name:i,...this.users[i]},c=this.val(n,"Service","EnvironmentFile");if(c&&c[0]!=="-"&&!r.exists(c))return{step:"resources",code:null,result:"resources",sys:[`${d}: Failed to load environment files: No such file or directory`,`${d}: Failed to run 'start' task: No such file or directory`]};if(a&&r.tryGet(a)?.t!=="d")return{step:"CHDIR",code:200,sys:[`${d}: Changing to the requested working directory failed: No such file or directory`,`${d}: Failed at step CHDIR spawning ${l}: No such file or directory`]};if(l[0]!=="/")return{step:"EXEC",code:203,sys:[`${d}: Failed to locate executable ${l}: No such file or directory`,`${d}: Failed at step EXEC spawning ${l}: No such file or directory`]};let p;try{p=r.get(l,{who:u})}catch(h){return{step:"EXEC",code:203,sys:[`${d}: Unable to locate executable '${l}': ${h.message}`,`${d}: Failed at step EXEC spawning ${l}: ${h.message}`]}}if(!r.can(p,"x",u))return{step:"EXEC",code:203,sys:[`${d}: Unable to locate executable '${l}': Permission denied`,`${d}: Failed at step EXEC spawning ${l}: Permission denied`]};for(let h of this.meta[t]?.needs??[]){let g=h.file&&r.tryGet(h.file);if(h.file?!g||h.read&&!r.can(g,"r",u)||h.match&&!new RegExp(h.match,"m").test(g.data)||h.not&&new RegExp(h.not,"m").test(g.data):h.write?!r.can(r.tryGet(h.write)??{mode:0,u:"",g:""},"w",u):h.port?this.net.listen.some(b=>b.port===h.port&&b.unit!==t):h.space?this.free(h.space)<1024:h.active?!this.isActive(Me(h.active)):!1)return{code:h.code??1,lines:[].concat(h.say)}}let f=this.meta[t]?.check?.(this);return f?{code:1,lines:f}:!p.bin&&/^#!/.test(p.data)?{script:!0,node:p,ex:l,stay:/\b(while|until)\b|sleep infinity|\bexec\b/.test(p.data)}:null}async start(t,{by:n="systemctl",depth:s=0}={}){let r=this.unit(t);if(!r)return`Failed to ${n==="restart"?"restart":"start"} ${t}: Unit ${t} not found.`;if(r.masked)return`Failed to ${n==="restart"?"restart":"start"} ${t}: Unit ${t} is masked.`;let o=this.st(t);if(o.active==="active")return null;let i=this.desc(t);if(t.endsWith(".timer"))return this.set(t,"active","waiting"),this.log("systemd",`Started ${t} - ${i}.`,{pid:1,unit:t}),null;if(t.endsWith(".target"))return this.set(t,"active","active"),null;let a=this.val(r,"Service","ExecStart");if(!a)return`Failed to start ${t}: Unit ${t} has a bad unit file setting.
See system logs and 'systemctl status ${t}' for details.`;if(s<4){for(let g of["Requires","Wants","BindsTo"])for(let m of(r.cfg.Unit?.[g]??[]).flatMap(b=>b.split(/\s+/)))if(/\.service$/.test(m)&&!this.isActive(m)){let b=await this.start(m,{depth:s+1});if(g!=="Wants"&&(b||!this.isActive(m)))return this.log("systemd",`Dependency failed for ${t} - ${i}.`,{pid:1,unit:t,pri:4}),`A dependency job for ${t} failed. See 'journalctl -xe' for details.`}}let l=this.val(r,"Service","Type","simple"),d=["oneshot","forking","notify","exec"].includes(l),u=this.val(r,"Service","Restart","no"),c=(g,m=6)=>this.log("systemd",g,{pid:1,unit:t,pri:m});o.inv=(o.inv??0)+1,c(d?`Starting ${t} - ${i}...`:`Started ${t} - ${i}.`);let p=this.probe(t,r,a),f=this.meta[t]?.id??Z(a.split(/\s+/)[0]),h=async g=>{let m=this.procs.next++;for(let b of g.sys??[])this.log(b.includes("Failed at step")?"systemd":`(${f.slice(0,8)})`,b,{pid:b.includes("Failed at step")?1:m,unit:t,pri:3});for(let b of g.lines??[])this.log(f,b,{pid:m,unit:t,pri:g.quiet?6:3});return g.code!=null&&c(`${t}: Main process exited, code=exited, status=${g.code}/${g.code===1?"FAILURE":g.step??"n/a"}`,5),c(`${t}: Failed with result '${g.result??"exit-code"}'.`,4),m};if(p&&!p.script){let g=await h(p);if(["always","on-failure"].includes(u)&&l!=="oneshot"){for(let m=1;m<=5&&(c(`${t}: Scheduled restart job, restart counter is at ${m}.`),m!==5);m++)g=await h(p);c(`${t}: Start request repeated too quickly.`,4),c(`${t}: Failed with result '${p.result??"exit-code"}'.`,4),c(`Failed to start ${t} - ${i}.`,3)}else d&&c(`Failed to start ${t} - ${i}.`,3);return this.listen(t,!1),this.set(t,"failed","failed",{pid:null,result:p.result??"exit-code",exit:p.code,exname:p.step??"FAILURE",lastPid:g,cmd:a}),d?(p.result==="resources"?`Job for ${t} failed because of unavailable resources or another system error.`:`Job for ${t} failed because the control process exited with error code.`)+`
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null}if(p?.script&&!p.stay){let g=this.procs.next++;this.set(t,"activating","start",{pid:g});let m=await this.runAs(this.val(r,"Service","User","root"),a,{env:this.env(r),cwd:this.val(r,"Service","WorkingDirectory","/")});for(let b of m.text.split(`
`).filter(Boolean))this.log(f,b,{pid:g,unit:t});return this.ran[t]=(this.ran[t]??0)+1,this.note("unit-ran",t),m.code?(c(`${t}: Main process exited, code=exited, status=${m.code}/${m.code===1?"FAILURE":"n/a"}`,5),c(`${t}: Failed with result 'exit-code'.`,4),d&&c(`Failed to start ${t} - ${i}.`,3),this.set(t,"failed","failed",{pid:null,result:"exit-code",exit:m.code,exname:"FAILURE",lastPid:g,cmd:a}),d?`Job for ${t} failed because the control process exited with error code.
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null):(c(`${t}: Deactivated successfully.`),d&&c(`Finished ${t} - ${i}.`),this.val(r,"Service","RemainAfterExit")==="yes"?this.set(t,"active","exited",{pid:null,lastPid:g,cmd:a}):this.set(t,"inactive","dead",{pid:null,lastPid:g,exit:0,cmd:a}),null)}return this.run(t,r,a,f),d&&c(`Started ${t} - ${i}.`),t==="rsyslog.service"&&this.loadRules(),this.meta[t]?.up?.(this),null}env(t){let n={};for(let r of t?.cfg.Service?.Environment??[])for(let o of r.matchAll(/"?(\w+)=([^"]*?)"?(?=\s+"?\w+=|$)/g))n[o[1]]=o[2];let s=this.val(t,"Service","EnvironmentFile").replace(/^-/,"");for(let r of s&&this.vfs.tryGet(s)?.data?.split(`
`)||[]){let o=/^(\w+)=["']?(.*?)["']?$/.exec(r.trim());o&&(n[o[1]]=o[2])}return n}run(t,n,s,r){let o=this.meta[t]??{},i=this.procs.spawn({user:this.val(n,"Service","User",o.user??"root"),cmd:o.cmd??s,name:o.name??r,stat:"Ss",rss:Math.min(o.rss??9200,Qt(this.val(n,"Service","MemoryMax"))),mem:+(Math.min(o.rss??9200,Qt(this.val(n,"Service","MemoryMax")))/40012.8).toFixed(1),vsz:Math.max(17e3,Math.round(Math.min(o.rss??9200,Qt(this.val(n,"Service","MemoryMax")))*1.3)),cpu:o.cpu??0,unit:t,wr:o.wr,dev:o.dev,trace:o.stuck&&!this.vfs.exists(o.stuck)?void 0:o.trace});this.set(t,"active","running",{pid:i.pid,name:i.name,cmd:s,exit:null,result:null});for(let a=0;a<(o.workers??0);a++)this.procs.spawn({ppid:i.pid,user:o.wuser??"www-data",cmd:o.wcmd,name:i.name,rss:5376,mem:.1,unit:t});this.listen(t,!0);for(let a of o.hello??[])this.log(r,a,{pid:i.pid,unit:t});this.gone=this.gone.filter(a=>Me(a.unit??"")!==t);for(let a of this.open)Me(a.unit??"")===t&&(a.dead=!1,a.pid=i.pid,a.node=this.vfs.tryGet(a.path)??this.vfs.put(a.path,{data:"",owner:o.user??"root"}))}stop(t,{quiet:n}={}){let s=this.st(t);if(t.endsWith(".timer")||t.endsWith(".target")){s.active==="active"&&(this.set(t,"inactive","dead"),this.log("systemd",`${t}: Deactivated successfully.`,{pid:1,unit:t}));return}if(s.active==="failed"||s.active!=="active")return;let r=this.desc(t),o=a=>this.log("systemd",a,{pid:1,unit:t});n||o(`Stopping ${t} - ${r}...`),s.stopping=!0;let i=s.pid;for(let a of i?[...this.procs.kids(i)]:[])(a.unit===t||t!=="ssh.service")&&this.procs.drop(a.pid);i&&this.procs.drop(i),s.stopping=!1,this.listen(t,!1),this.set(t,"inactive","dead",{pid:null,lastPid:i,exit:0}),o(`${t}: Deactivated successfully.`),o(`Stopped ${t} - ${r}.`),t==="rsyslog.service"&&(this.rules=[])}died(t){let n=Object.keys(this.state).find(l=>this.state[l].pid===t.pid);if(!n)return;let s=this.state[n];if(s.stopping||s.active!=="active")return;let r=this.unit(n),o=this.val(r,"Service","Restart","no"),i=(l,d=6)=>this.log("systemd",l,{pid:1,unit:n,pri:d}),a=t.sig!==15&&t.sig!==2&&t.sig!==1;for(let l of[...this.procs.kids(t.pid)])l.unit===n&&this.procs.drop(l.pid);this.listen(n,!1),a?(i(`${n}: Main process exited, code=killed, status=9/KILL`,5),i(`${n}: Failed with result 'signal'.`,4),this.set(n,"failed","failed",{pid:null,lastPid:t.pid,result:"signal",exit:9,exname:"KILL"})):(i(`${n}: Deactivated successfully.`),this.set(n,"inactive","dead",{pid:null,lastPid:t.pid,exit:0})),(o==="always"||o==="on-failure"&&a)&&(s.n++,setTimeout(async()=>{this.isActive(n)||(i(`${n}: Scheduled restart job, restart counter is at ${s.n}.`),await this.start(n),this.note("revived",n))},100))}async runAs(t,n,{env:s={},cwd:r,stdin:o="",path:i="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}={}){let a=this.users[t];if(!a)return{code:217,text:"",out:"",err:""};let l=new St({vfs:this.vfs,users:this.users,user:t,host:this.host,procs:this.procs,cmds:$,now:this.now,net:this.net});l.vars={HOME:a.home,LOGNAME:t,USER:t,SHELL:"/bin/sh",PATH:i,PWD:r??a.home,...s},l.exported=new Set(Object.keys(l.vars)),l.cwd=this.vfs.tryGet(r??a.home)?.t==="d"?r??a.home:"/",l.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};let d="",u="",c="",p=0,f=Date.now();try{let h=l.newJob?l.newJob(n):null,g={in:o,out:b=>{d+=b,u+=b},err:b=>{b=b.replace(/^(\S+): command not found\n$/,`/bin/sh: 1: $1: not found
`).replace(/^Command '(\S+)' not found[\s\S]*$/,`/bin/sh: 1: $1: not found
`),d+=b,c+=b},tty:!1,job:h},m=setTimeout(()=>h?.interrupt(),4e3);p=await l.exec(nt(n),g),clearTimeout(m)}catch(h){h instanceof Re?p=143:h.code!==void 0&&!h.message?p=h.code:(d+=`/bin/sh: 1: ${h.message||"Syntax error"}
`,p=2)}return{code:p??0,text:d,out:u,err:c}}jobs(){let t=[],n=this.vfs.tryGet("/var/spool/cron/crontabs");for(let[r,o]of n?.c??[])if(this.users[r])for(let i of At(o.data).jobs)t.push({...i,user:r,from:"user",path:"/var/spool/cron/crontabs/"+r});let s=[["/etc/crontab",this.vfs.tryGet("/etc/crontab")],...[...this.vfs.tryGet("/etc/cron.d")?.c??[]].filter(([r])=>/^[\w-]+$/.test(r)).map(([r,o])=>["/etc/cron.d/"+r,o])];for(let[r,o]of s)if(o?.t==="f"&&o.u==="root"&&!(o.mode&18))for(let i of At(o.data,{system:!0}).jobs)t.push({...i,from:"system",path:r});return t}async runJob(t){let n=t.cmd,s="",r=/(^|[^\\])%/.exec(n);if(r){let u=r.index+r[1].length;s=n.slice(u+1).replace(/([^\\])%/g,`$1
`).replace(/\\%/g,"%")+`
`,n=n.slice(0,u)}if(n=n.replace(/\\%/g,"%"),!this.users[t.user]){this.log("cron",`(${t.user}) ORPHAN (no passwd entry)`,{pid:701});return}let o=this.procs.next++;this.log("CRON",`(${t.user}) CMD (${t.cmd})`,{pid:o,unit:"cron.service",t:Math.floor(this.now()/Ae)*Ae+1e3});let{MAILTO:i,...a}=t.vars,l=await this.runAs(t.user,n,{path:"/usr/bin:/bin",env:a,stdin:s}),d=i??t.user;if(l.text&&d&&this.mail){let u="/var/mail/"+(this.users[d]?d:"root"),c=`From root@${this.host}  ${X("%a %b %e %H:%M:%S %Y",this.now())}
From: root@${this.host} (Cron Daemon)
To: ${d}@${this.host}
Subject: Cron <${t.user}@${this.host}> ${t.cmd}
Content-Type: text/plain; charset=UTF-8
X-Cron-Env: <SHELL=/bin/sh>
X-Cron-Env: <PATH=${a.PATH??"/usr/bin:/bin"}>
X-Cron-Env: <LOGNAME=${t.user}>

${l.text}
`,p=this.vfs.tryGet(u);p?(p.data+=c,p.m=this.now()):this.vfs.put(u,{data:c,owner:this.users[d]?d:"root",group:"mail",mode:432,mtime:this.now()})}return this.ran[t.cmd]=(this.ran[t.cmd]??0)+1,this.note("cron-ran",t.cmd),this.note("cron-code",l.code),l}async tick(){if(this.busy)return;let t=this.now(),n=Math.floor(this.last/Ae),s=Math.floor(t/Ae);if(n!==s){this.busy=!0,this.last=t;try{let r=Math.min(s-n,57600),o=i=>{let a=ht(i);if(a.error)return[];let l=[];for(let d=s-r+1;d<=s;d++)ir(a,d*Ae)&&l.push(d*Ae);return l};if(this.isActive("cron.service"))for(let i of this.jobs()){if(i.expr==="@reboot")continue;let a=o(i.expr);if(a.length){for(let l of a.slice(-13,-1))this.log("CRON",`(${i.user}) CMD (${i.cmd})`,{pid:this.procs.next++,unit:"cron.service",t:l});await this.runJob(i)}}for(let i of this.names().filter(a=>a.endsWith(".timer")&&this.isActive(a))){let a=this.unit(i),l=Ct(this.val(a,"Timer","OnCalendar")),d=this.every(a),u=l?o(l):d&&t-(this.st(i).ran??this.boot)>=d?[t]:[];u.length&&(this.st(i).ran=u.at(-1),await this.start(this.val(a,"Timer","Unit",i.replace(".timer",".service"))))}if(this.isActive("atd.service")||!this.file("atd.service"))for(let i of this.at.filter(a=>a.t<=t)){this.at=this.at.filter(l=>l!==i);let a=await this.runAs(i.user,i.cmd,{cwd:i.cwd,path:"/usr/local/bin:/usr/bin:/bin"});if(this.note("at-ran",i.id),a.text){let l="/var/mail/"+i.user,d=this.vfs.tryGet(l),u=`From ${i.user}@${this.host}
Subject: Output from your job ${i.id}

${a.text}
`;d?d.data+=u:this.vfs.put(l,{data:u,owner:i.user,group:"mail",mode:432})}}}finally{this.busy=!1}this.sort(),this.note("ticked")}}every(t){let n=this.val(t,"Timer","OnUnitActiveSec"),s=/^(\d+)\s*(s|sec|m|min|h|hour|d|day)?/.exec(n);return s?+s[1]*{s:1e3,sec:1e3,m:Ae,min:Ae,h:36e5,hour:36e5,d:en,day:en}[s[2]??"s"]:0}nextTimer(t){let n=this.unit(t),s=Ct(this.val(n,"Timer","OnCalendar"));if(s)return nn(s,this.now())[0];let r=this.every(n);return r?Math.max(this.now()+1e3,(this.st(t).ran??this.boot)+r):null}async skip(t){this.w.skip(t),await this.tick()}async boot2(t){if(!this.emergency)return t.out(`This server is already running normally.
`),0;let n="";if(await $.mount({...t,name:"mount",args:["-a"],err:r=>{n+=r}}))return t.err(`${n}A dependency job for local-fs.target failed.
You are still in emergency mode. Read the log with "journalctl -xb", or "systemctl default" to try again.
`),this.note("boot-again","failed"),1;this.emergency=!1;for(let r of this.names()){let o=this.st(r);/\.mount$/.test(r)||o.active==="active"||this.enabled(r)==="enabled"&&r.endsWith(".service")&&await this.start(r)}return this.log("systemd","Reached target multi-user.target - Multi-User System.",{pid:1}),t.out(`Reached target local-fs.target. Starting all services ...
Reached target multi-user.target.
`),this.note("boot-again","ok"),0}free(t){let n=this.mounts.find(r=>r.at===t),s=this.disks.flatMap(r=>[r,...r.parts]).find(r=>r.name===n?.dev);return s?s.kb-(s.used??0)-this.usage(t):0}usage(t){let n=0,s=a=>{if(a.t==="f")n+=a.fake??0;else if(a.t==="d")for(let l of a.c.values())s(l)},r=(this.mounts??[]).map(a=>a.at).filter(a=>a!=="/"&&a!==t),o=this.vfs.tryGet(t);if(!o)return 0;let i=(a,l)=>{if(!r.includes(l)){if(a.t==="f")n+=a.fake??0;else if(a.t==="d")for(let[d,u]of a.c)i(u,(l==="/"?"":l)+"/"+d)}};if(i(o,t),t==="/")for(let a of this.gone)n+=a.node?.fake??0;return Math.round(n/1024)}};var os=(e,t)=>String(e).padStart(t),qe=(e,t)=>String(e).padEnd(t),fe=e=>e.who.name==="root",Oe=e=>X("%a %F %T UTC",e),Ie=e=>{if(!e.vfs.sys)throw new H(`${e.name}: this computer does not run systemd`);return e.vfs.sys},Lt=async(e,t)=>{e.tty&&e.term?.pager&&t.split(`
`).length>46?await e.term.pager(t,e):e.out(t)};$.systemctl=async e=>{let t=Ie(e),n={all:"a",now:"N","no-pager":"P","type:":"t","state:":"S",failed:"F",full:"l",force:"f","property:":"p",value:"V",quiet:"q","lines:":"n",user:"U","no-legend":"L",stdin:"I",system:"Y"},[s,r]=P(e,"at:lp:qn:f",n),[o,...i]=r;o||(o="list-units");let a=h=>t.names().filter(h),l=(h,g)=>fe(e)?!1:(e.err(`Failed to ${h} ${g}: Interactive authentication required.
See system logs and 'systemctl status ${g}' for details.
`),!0),d=i.flatMap(h=>h.includes("*")?a(g=>new RegExp("^"+Me(h).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(g)):[Me(h)]),u=0,c=h=>{t.stale(h)&&e.err(`Warning: The unit file, source configuration file or drop-ins of ${h} changed on disk. Run 'systemctl daemon-reload' to reload units.
`)},p=h=>h==="active"?`${q.grn}●${q.r}`:h==="failed"?`${q.red}×${q.r}`:"○",f=h=>e.tty?h:h.replace(/\x1b\[[\d;]*m/g,"");if(["start","stop","restart","reload","try-restart","reload-or-restart","kill"].includes(o)){if(!d.length)return e.err(`Too few arguments.
`),1;for(let h of d){if(l(o,h)){u=1;continue}let g=t.unit(h);if(!g){e.err(`Failed to ${o} ${h}: Unit ${h} not ${o==="stop"?"loaded":"found"}.
`),u=5;continue}c(h);let m=null;if(o==="stop"||o==="kill"){t.stop(h);let b=h.replace(".service",".timer");b!==h&&t.isActive(b)&&e.err(`Warning: Stopping ${h}, but it can still be activated by:
  ${b}
`)}else if(o==="reload"||o==="reload-or-restart")if(t.isActive(h))if(g.cfg.Service?.ExecReload){let b=t.meta[h]?.check?.(t),w=t.meta[h]?.id??h.replace(".service","");if(t.log("systemd",`Reloading ${h} - ${t.desc(h)}...`,{pid:1,unit:h}),b){for(let v of b)t.log(w,v,{pid:t.st(h).pid,unit:h,pri:3});m=`Job for ${h} failed.
See "systemctl status ${h}" and "journalctl -xeu ${h}" for details.`}else t.log("systemd",`Reloaded ${h} - ${t.desc(h)}.`,{pid:1,unit:h}),t.meta[h]?.up?.(t),e.sh.note("unit-reloaded",h)}else{if(o==="reload"){e.err(`Failed to reload ${h}: Job type reload is not applicable for unit ${h}.
`),u=1;continue}t.stop(h),m=await t.start(h)}else{if(o==="reload"){e.err(`${h} is not active, cannot reload.
`),u=1;continue}m=await t.start(h)}else{if(o==="try-restart"&&!t.isActive(h))continue;o!=="start"?(t.st(h).active==="failed"&&(t.st(h).active="inactive"),t.stop(h)):t.st(h).active==="failed"&&(t.st(h).active="inactive"),e.tty&&await e.wait(120),m=await t.start(h,{by:o}),m||e.sh.note(o==="start"?"unit-started":"unit-restarted",h)}m&&(e.err(m+`
`),u=/not found/.test(m)?5:1)}return u}if(o==="daemon-reload"||o==="daemon-reexec")return fe(e)?(t.reload(),t.log("systemd","Reloading requested from client PID "+t.procs.next+"...",{pid:1}),e.sh.note("daemon-reload"),0):(e.err(`Failed to reload daemon: Interactive authentication required.
`),1);if(o==="enable"||o==="disable"||o==="reenable"){for(let h of d){if(l(o,"unit"))return 1;let g=t.file(h);if(!g){e.err(`Failed to ${o} unit: Unit file ${h} does not exist.
`),u=1;continue}if(g.masked){e.err(`Failed to ${o} unit: Unit file ${g.path} is masked.
`),u=1;continue}t.stale(h)&&delete t.loaded[h];let m=t.unit(h),b=t.wants(m);if(!b.length){e.err(`The unit files have no installation config (WantedBy=, RequiredBy=, UpheldBy=,
Also=, or Alias= settings in the [Install] section, and DefaultInstance= for
template units). This means they are not meant to be enabled or disabled using systemctl.
 
Possible reasons for having these kinds of units are:
• A unit may be statically enabled by being symlinked from another unit's
  .wants/, .requires/, or .upholds/ directory.
• A unit's purpose may be to act as a helper for some other unit which has
  a requirement dependency on it.
• A unit may be started when needed via activation (socket, path, timer,
  D-Bus, udev, scripted systemctl call, ...).
`);continue}for(let w of b){let v=`/etc/systemd/system/${w}.wants/${h}`,S=e.vfs.tryGet(v,{follow:!1});o==="disable"?S&&(e.vfs.remove(v,null),e.err(`Removed "${v}".
`)):S||(e.vfs.put(v,{type:"l",target:g.path,mtime:e.sh.now()}),e.err(`Created symlink ${v} → ${g.path}.
`))}if(s.N)if(o==="disable")t.stop(h);else{let w=await t.start(h);w&&(e.err(w+`
`),u=1)}e.sh.note("unit-"+o+"d",h)}return u}if(o==="mask"||o==="unmask"){for(let h of d){if(l(o,"unit"))return 1;let g="/etc/systemd/system/"+h,m=t.file(h);if(o==="mask"){if(m&&m.path===g&&!m.masked){e.err(`Failed to mask unit: File ${g} already exists.
`),u=1;continue}m||e.err(`Unit ${h} does not exist, proceeding anyway.
`),m?.masked||(e.vfs.put(g,{type:"l",target:"/dev/null",mtime:e.sh.now()}),e.err(`Created symlink ${g} → /dev/null.
`)),s.N&&t.stop(h)}else m?.masked&&(e.vfs.remove(g,null),e.err(`Removed "${g}".
`));delete t.loaded[h],e.sh.note("unit-"+o+"ed",h)}return u}if(o==="is-active"||o==="is-failed"||o==="is-enabled"){let h=!1;for(let g of d){let m=o==="is-enabled"?t.enabled(g)??"not-found":t.state[g]?.active??"inactive";s.q||e.out(m+`
`),(o==="is-active"?m==="active":o==="is-failed"?m==="failed":["enabled","static"].includes(m))&&(h=!0)}return e.sh.note(o,d[0]),h?0:o==="is-active"?3:1}if(o==="cat"){for(let h of d){let g=t.file(h);if(!g)return e.err(`No files found for ${h}.
`),1;e.out(f(`${q.cyn}# ${g.path}${q.r}
`)+(g.masked?"# Unit "+h+` is masked.
`:g.node.data)+t.drops(h).map(([m,b])=>f(`
${q.cyn}# ${m}${q.r}
`)+b).join("")),e.sh.note("read",g.path),c(h)}return 0}if(o==="edit"){let h=d[0];if(!h)return e.err(`Too few arguments.
`),1;if(l("edit",h))return 1;let g=t.file(h);if(!g&&!s.f)return e.err(`No files found for ${h}.
Run 'systemctl edit --force --full ${h}' to create a new unit.
`),1;let m=s.l?"/etc/systemd/system/"+h:`/etc/systemd/system/${h}.d/override.conf`,b=ne(m)+"/.#"+Z(m)+"tmp",w=!e.vfs.exists(m);e.vfs.exists(ne(m))||e.vfs.mkdir(ne(m),null,{parents:!0}),e.vfs.put(b,{data:w?s.l?g?.node.data??`[Unit]
Description=

[Service]
ExecStart=

[Install]
WantedBy=multi-user.target
`:`### Editing ${m}
### Anything between here and the comment below will become the contents of the drop-in file



### Edits below this comment will be discarded


### ${g.path}
${g.node.data.trim().split(`
`).map(x=>"# "+x).join(`
`)}
`:e.vfs.get(m).data}),await e.term.nano(b,b,e);let v=e.vfs.tryGet(b)?.data??"";e.vfs.remove(b,null);let S=s.l?v:v.split("### Edits below this comment")[0].split(`
`).filter(x=>!x.startsWith("###")).join(`
`).trim();return S.trim()?(e.vfs.put(m,{data:S.trimEnd()+`
`,mtime:e.sh.now()}),e.err(`Successfully installed edited file '${m}'.
`),t.reload(),e.sh.note("wrote",m),e.sh.note("unit-edited",h),0):(e.err(`Editing "${m}" canceled: temporary file is empty.
`),w&&!s.l&&!e.vfs.get(ne(m)).c.size&&e.vfs.rmdir(ne(m),null),1)}if(o==="show"){let h=d[0]??"",g=t.unit(h),m=t.st(h),b={Id:h,Description:t.desc(h),LoadState:g?g.masked?"masked":"loaded":"not-found",ActiveState:m.active,SubState:m.sub,MainPID:m.pid??0,UnitFileState:t.enabled(h)??"",FragmentPath:g?.path??"",ExecMainStatus:m.exit??0,Result:m.result??"success",NRestarts:m.n,Restart:t.val(g,"Service","Restart","no"),Type:t.val(g,"Service","Type","simple"),LimitNOFILE:t.val(g,"Service","LimitNOFILE","1024"),MemoryMax:t.val(g,"Service","MemoryMax","infinity"),User:t.val(g,"Service","User"),Requires:[...g?.cfg.Unit?.Requires??[],"system.slice sysinit.target"].join(" "),After:[...g?.cfg.Unit?.After??[],"basic.target sysinit.target"].join(" ")},w=s.p?s.p.split(","):Object.keys(b);for(let v of w)v in b&&e.out((s.V?"":v+"=")+b[v]+`
`);return 0}if(o==="list-timers"){let h=a(v=>v.endsWith(".timer")&&(s.a||t.isActive(v))).map(v=>{let S=t.isActive(v)?t.nextTimer(v):null,x=t.st(v).ran??t.meta[v]?.last;return{n:v,nx:S,la:x,s:t.val(t.unit(v),"Timer","Unit",v.replace(".timer",".service"))}}).sort((v,S)=>(v.nx??9e15)-(S.nx??9e15)),g=v=>v?Oe(v):"-",m=v=>v?Fe(v-e.sh.now()).replace(" ago",""):"-",b=[["NEXT","LEFT","LAST","PASSED","UNIT","ACTIVATES"],...h.map(v=>[g(v.nx),m(v.nx),g(v.la),v.la?Fe(e.sh.now()-v.la):"-",v.n,v.s])],w=b[0].map((v,S)=>Math.max(...b.map(x=>x[S].length)));return e.out(b.map(v=>v.map((S,x)=>x===5?S:qe(S,w[x])).join(" ")+`
`).join("")+`
${h.length} timers listed.
${s.a?"":`Pass --all to see loaded but inactive timers, too.
`}`),e.sh.note("list-timers"),0}if(o==="list-unit-files"){let h=a(m=>!s.t||m.endsWith("."+s.t)).filter(m=>!s.S||t.enabled(m)===s.S).filter(m=>!i.length||d.includes(m)),g=Math.max(...h.map(m=>m.length),10);return await Lt(e,`${qe("UNIT FILE",g)} STATE    PRESET
${h.map(m=>{let b=t.enabled(m);return`${qe(m,g)} ${f((b==="enabled"?q.grn:b==="masked"?q.red:"")+qe(b,8)+q.r)} ${b==="static"?"-":"enabled"}
`}).join("")}
${h.length} unit files listed.
`),e.sh.note("list-unit-files",s.S??""),0}if(o==="list-dependencies"){let h=d[0]??"multi-user.target",g=e.vfs.tryGet(`/etc/systemd/system/${h}.wants`),m=t.unit(h),b=g?[...g.c.keys()].sort():["Requires","Wants","After"].flatMap(w=>(m?.cfg.Unit?.[w]??[]).flatMap(v=>v.split(" ")));return e.out(h+`
`+[...new Set([...b,"system.slice","sysinit.target"])].map((w,v,S)=>f(`${p(t.isActive(w)||!w.endsWith(".service")?"active":t.st(w).active)} ${v===S.length-1?"└─":"├─"}${w}
`)).join("")),0}if(o==="list-units"||o==="--failed"){let h=s.F?"failed":s.S,g=a(b=>!t.file(b)?.masked||t.st(b).active!=="inactive").filter(b=>(s.a||h||t.st(b).active!=="inactive")&&(!s.t||b.endsWith("."+s.t))&&(!h||t.st(b).active===h||t.st(b).sub===h));if(i.length&&(g=g.filter(b=>d.includes(b))),!g.length)return e.out(`  UNIT LOAD ACTIVE SUB DESCRIPTION

0 loaded units listed.
`),e.sh.note("list-units",h??""),0;let m=Math.max(...g.map(b=>b.length),4);return await Lt(e,`  ${qe("UNIT",m)} LOAD   ACTIVE   SUB     DESCRIPTION
${g.map(b=>{let w=t.st(b);return f(`${w.active==="failed"?q.red+"●"+q.r:" "} ${qe(b,m)} loaded ${w.active==="failed"?q.red:""}${qe(w.active,8)} ${qe(w.sub,7)}${q.r} ${t.desc(b)}
`)}).join("")}
LOAD   = Reflects whether the unit definition was properly loaded.
ACTIVE = The high-level unit activation state, i.e. generalization of SUB.
SUB    = The low-level unit activation state, values depend on unit type.

${g.length} loaded units listed.${s.a?"":" Pass --all to see loaded but inactive units, too."}
To show all installed unit files use 'systemctl list-unit-files'.
`),e.sh.note("list-units",h??""),0}if(o==="reset-failed"){if(l("reset failed state of unit",d[0]??""))return 1;for(let h of d.length?d:Object.keys(t.state))t.st(h).active==="failed"&&Object.assign(t.st(h),{active:"inactive",sub:"dead",result:null});return e.sh.note("sys"),0}if(o==="get-default")return e.out((t.deflt??"multi-user.target")+`
`),e.sh.note("get-default"),0;if(o==="is-system-running"){let h=Object.values(t.state).some(g=>g.active==="failed");return e.out(h?`degraded
`:`running
`),+h}if(o==="reboot"&&t.emergency)return t.boot2(e);if(["reboot","poweroff","halt"].includes(o))return $[o]({...e,name:o});if(o==="default")return t.boot2(e);if(o==="set-default")return l("set default target",d[0]??"")?1:(t.deflt=i[0],e.err(`Created symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/${i[0]}.
`),e.sh.note("set-default",i[0]),0);if(["isolate","rescue","emergency"].includes(o))return e.err(`${o}: not on this server, other people are working on it.
`),1;if(o==="status"){if(!d.length){let g=Object.values(t.state).filter(m=>m.active==="failed").length;return e.out(f(`${g?q.red:q.grn}●${q.r} ${e.sh.host}
    State: ${g?q.red+"degraded":q.grn+"running"}${q.r}
    Units: ${t.names().length+212} loaded (incl. loaded aliases)
     Jobs: 0 queued
   Failed: ${g} units
    Since: ${Oe(t.boot)}; ${Fe(e.sh.now()-t.boot)}
  systemd: 255.4-1ubuntu8.4
`)),0}let h="";for(let g of d){let m=t.unit(g),b=t.st(g);if(!t.file(g)){e.err(`Unit ${g} could not be found.
`),u=4;continue}c(g);let v=t.enabled(g),S=b.active==="active"?`${q.grn}active (${b.sub})${q.r} since ${Oe(b.since??t.boot)}; ${Fe(e.sh.now()-(b.since??t.boot))}`:b.active==="failed"?`${q.red}failed${q.r} (Result: ${b.result}) since ${Oe(b.since)}; ${Fe(e.sh.now()-b.since)}`:`inactive (dead)${b.since?` since ${Oe(b.since)}; ${Fe(e.sh.now()-b.since)}`:""}`;if(h&&(h+=`
`),h+=`${p(b.active)} ${g} - ${t.desc(g)}
     Loaded: ${m.masked?`masked (Reason: Unit ${g} is masked.)`:`loaded (${m.path}; ${v}${v==="static"?"":"; preset: enabled"})`}
`,m.drops.length&&(h+=`    Drop-In: ${ne(m.drops[0])}
             └─${m.drops.map(Z).join(", ")}
`),h+=`     Active: ${S}
`,g.endsWith(".timer")){let A=b.active==="active"&&t.nextTimer(g);h+=`    Trigger: ${A?`${Oe(A)}; ${Fe(A-e.sh.now()).replace(" ago","")} left`:"n/a"}
   Triggers: ● ${t.val(m,"Timer","Unit",g.replace(".timer",".service"))}
`}let x=g.replace(".service",".timer");g.endsWith(".service")&&t.file(x)&&(h+=`TriggeredBy: ${p(t.st(x).active)} ${x}
`);let T=t.val(m,"Unit","Documentation");if(T&&(h+=`       Docs: ${T}
`),b.cmd&&!b.pid&&b.exit!=null&&(h+=`    Process: ${b.lastPid} ExecStart=${b.cmd} (code=${b.exname==="KILL"?"killed, signal=KILL":`exited, status=${b.exit}/${b.exit?b.exname:"SUCCESS"}`})
`),b.pid){let A=t.procs.kids(b.pid).filter(F=>F.unit===g||F.user!=="root"),L=t.procs.get(b.pid),I=[L,...A].filter(Boolean),E=I.reduce((F,k)=>F+k.rss,0)/1024;h+=`   Main PID: ${b.pid} (${L?.name??b.name})
      Tasks: ${I.length} (limit: 4558)
     Memory: ${E.toFixed(1)}M (peak: ${(E*1.1).toFixed(1)}M)
        CPU: ${L?.time&&L.time!=="0:00"?L.time.replace(":","min ")+"s":"41ms"}
     CGroup: /system.slice/${g}
`+I.map((F,k)=>`             ${k===I.length-1?"└─":"├─"}${F.pid} ${F.cmd}
`).join("")}else b.lastPid&&b.exit!=null&&(h+=`   Main PID: ${b.lastPid} (code=${b.exname==="KILL"?"killed, signal=KILL":`exited, status=${b.exit}/${b.exit?b.exname:"SUCCESS"}`})
`);let y=is(e)?t.journal.filter(A=>A.unit===g&&!A.boot).slice(-(s.n??10)):[];y.length&&(h+=`
`+y.map(A=>as(A,t.host)+`
`).join("")),b.active!=="active"&&(u=Math.max(u,3)),e.sh.note("unit-status",g)}return await Lt(e,f(h)),u}return e.err(`Unknown command verb '${o}'${{star:", did you mean 'start'",stat:", did you mean 'status'",enabled:", did you mean 'enable'"}[o]??""}.
`),1};$.service=async e=>{let[t,n]=e.args;if(t==="--status-all"){let s=Ie(e);return e.out(s.names().filter(r=>r.endsWith(".service")).map(r=>` [ ${s.isActive(r)?"+":"-"} ]  ${r.replace(".service","")}
`).join("")),0}if(!n)throw new H("Usage: service < option > | --status-all | [ service_name [ command | --full-restart ] ]");return $.systemctl({...e,name:"systemctl",args:[n,t]})};$["systemd-analyze"]=e=>{let t=Ie(e),[n,...s]=e.args;if(!n||n==="time")return e.out(`Startup finished in 2.104s (kernel) + 9.412s (userspace) = 11.516s
multi-user.target reached after 9.388s in userspace.
`),0;if(n==="blame")return e.out(`4.812s harbour-sync.service
2.031s systemd-networkd-wait-online.service
1.204s nginx.service
 812ms ssh.service
 640ms systemd-journald.service
 377ms rsyslog.service
  92ms cron.service
`),0;if(n==="verify"){let r=s[0],o=r?.includes("/")?e.abs(r):t.file(Me(r??""))?.path,i=o&&e.vfs.tryGet(o)?.data;if(i==null)return e.err(`Failed to prepare filename ${r}: No such file or directory
`),1;let a=0,l=/^\[(Unit|Service|Install|Timer|Socket)\]$/;i.split(`
`).forEach((u,c)=>{if(u=u.trim(),/^\[/.test(u)&&!l.test(u))a++,e.err(`${o}:${c+1}: Unknown section '${u.slice(1,-1)}'. Ignoring.
`);else if(u&&!/^[#;[]/.test(u)&&!u.includes("="))a++,e.err(`${o}:${c+1}: Missing '=', ignoring line.
`);else{let p=/^(\w+)=/.exec(u)?.[1];p&&!dr.has(p)&&(a++,e.err(`${o}:${c+1}: Unknown key name '${p}' in section, ignoring.
`))}});let d=/^ExecStart=[-@+!:]*(\S+)/m.exec(i)?.[1];return o.endsWith(".service")&&!d?(a++,e.err(`${Z(o)}: Service has no ExecStart=, ExecStop=, or SuccessAction=. Refusing.
`)):d&&!e.vfs.exists(d)&&(a++,e.err(`${Z(o)}: Command ${d} is not executable: No such file or directory
`)),e.sh.note("unit-verified",Z(o)),+!!a}if(n==="calendar"){let r=s.filter(l=>!l.startsWith("-")).join(" "),o=Ct(r);if(!o)return e.err(`Failed to parse calendar specification '${r}': Invalid argument
Invalid calendar expression.
`),1;let i=+(/--iterations=(\d+)/.exec(e.args.join(" "))?.[1]??1),a=nn(o,e.sh.now(),i);return e.out(`  Original form: ${r}
    Next elapse: ${Oe(a[0])}
       From now: ${Fe(a[0]-e.sh.now()).replace(" ago","")} left
${a.slice(1).map((l,d)=>`   Iteration #${d+2}: ${Oe(l)}
`).join("")}`),e.sh.note("calendar",r),0}return e.err(`Unknown command verb ${n}.
`),1};var dr=new Set("Description Documentation After Before Requires Wants BindsTo PartOf Conflicts ConditionPathExists StartLimitIntervalSec StartLimitBurst Type ExecStart ExecStartPre ExecStartPost ExecStop ExecReload Restart RestartSec User Group WorkingDirectory Environment EnvironmentFile RemainAfterExit PIDFile KillMode TimeoutStartSec TimeoutStopSec StandardOutput StandardError SyslogIdentifier NoNewPrivileges ProtectSystem ProtectHome PrivateTmp ReadWritePaths CapabilityBoundingSet AmbientCapabilities DynamicUser MemoryMax CPUQuota Nice LimitNOFILE RuntimeDirectory StateDirectory WantedBy RequiredBy Also Alias OnCalendar OnBootSec OnUnitActiveSec OnActiveSec OnUnitInactiveSec Persistent RandomizedDelaySec AccuracySec Unit ListenStream Accept".split(" ")),is=e=>fe(e)||e.who.groups.some(t=>["adm","systemd-journal","sudo"].includes(t)),as=(e,t,n="%b %d %H:%M:%S")=>{let s=`${X(n,e.t)} ${t} ${e.id}${e.pid?`[${e.pid}]`:""}: ${e.msg}`;return e.pri<=3?q.red+s+q.r:e.pri<=5&&e.pri===4?q.b+s+q.r:s};function ur(e,t){e=e.trim();let n,s=864e5,r=Math.floor(t/s)*s;return e==="now"?t:e==="today"?r:e==="yesterday"?r-s:(n=/^-?(\d+)\s*(s|sec|second|m|min|minute|h|hour|d|day|w|week)s?(\s+ago)?$/.exec(e))&&(n[3]||e[0]==="-")?t-n[1]*{s:1e3,m:6e4,h:36e5,d:s,w:7*s}[n[2][0]]:(n=/^(?:(\d{4}-\d\d-\d\d)|(yesterday|today))?[ T]?(?:(\d\d?):(\d\d)(?::(\d\d))?)?$/.exec(e))&&e?(n[1]?Date.parse(n[1]+"T00:00:00Z"):n[2]==="yesterday"?r-s:r)+((+n[3]||0)*3600+(+n[4]||0)*60+(+n[5]||0))*1e3:NaN}$.journalctl=async e=>{let t=Ie(e),n=e.args.map(y=>/^-b-?\d+$/.test(y)?"--boot="+y.slice(2):y),s=n.findIndex(y=>y==="-b"||y==="--boot");s>=0&&(/^-?\d+$/.test(n[s+1]??"")?n.splice(s,2,"--boot="+n[s+1]):n[s]="--boot=0");let r=[],o=[];for(let y=0;y<n.length;y++)n[y]==="-u"||n[y]==="--unit"?r.push(n[++y]??""):/^--unit=/.test(n[y])?r.push(n[y].slice(7)):/^-u./.test(n[y])?r.push(n[y].slice(2)):/^-[a-z]*u$/.test(n[y])&&n[y]!=="-u"?(o.push(n[y].slice(0,-1)),r.push(n[++y]??"")):o.push(n[y]);let[i,a]=P({...e,args:o},"n:frp:S:U:kxeo:t:g:ql",{"lines:":"n",follow:"f",reverse:"r","priority:":"p","since:":"S","until:":"U",dmesg:"k",catalog:"x","pager-end":"e","output:":"o","identifier:":"t","grep:":"g","no-pager":"P","boot:":"b","list-boots":"B","disk-usage":"D","vacuum-size:":"V","vacuum-time:":"W",rotate:"R",utc:"z",quiet:"q","no-hostname":"H",verify:"y"});if(i.D)return e.out(`Archived and active journals take up ${t.jsize??"312.0M"} in the file system.
`),e.sh.note("journal-usage"),0;if(i.V||i.W||i.R){if(!fe(e))return e.err(`Failed to vacuum: you need to be root.
`),1;if(i.V||i.W){let y=t.jsize??"312.0M";t.jsize=i.V?i.V.replace(/(\d+)([MG]).*/,(A,L,I)=>I==="G"?y:`${Math.min(parseFloat(y),+L).toFixed(1)}M`):"48.0M";for(let A=0;A<3;A++)e.err(`Deleted archived journal /var/log/journal/7c1f0e/system@0006${A}.journal (${y===t.jsize?"0B":"64.0M"}).
`);e.err(`Vacuuming done, freed ${y===t.jsize?"0B":`${(parseFloat(y)-parseFloat(t.jsize)).toFixed(1)}M`} of archived journals from /var/log/journal/7c1f0e.
`),e.sh.note("journal-vacuum")}return 0}if(i.B){let y=[...new Set(t.journal.map(A=>A.boot))].sort((A,L)=>A-L);return e.out(`IDX BOOT ID                          FIRST ENTRY                 LAST ENTRY
`+y.map(A=>{let L=t.journal.filter(I=>I.boot===A);return`${os(A,3)} ${(A?"4be1":"9c07")+"d2a86f3e4b0c9a51e7d8c2b6f0a3"} ${Oe(A?L[0].t:t.boot)} ${Oe(L.at(-1).t)}
`}).join("")),e.sh.note("list-boots"),0}if(!is(e))return e.err(`Hint: You are currently not seeing messages from other users and the system.
      Users in groups 'adm', 'systemd-journal' can see all messages.
      Pass -q to turn off this notice.
No journal files were opened due to insufficient permissions.
`),1;let l=e.sh.now(),d=0,u=1/0;for(let[y,A]of[["S",L=>d=L],["U",L=>u=L]])if(i[y]){let L=ur(i[y],l);if(Number.isNaN(L))return e.err(`Failed to parse timestamp: ${i[y]}
`),1;A(L)}let c=[0,7];if(i.p){let y=I=>{let E=/^\d$/.test(I)?+I:pt.indexOf({error:"err",warn:"warning",critical:"crit",emergency:"emerg"}[I]??I);if(E<0||E>7)throw new H(`Unknown log level ${I}`);return E},[A,L]=i.p.split("..");c=L?[Math.min(y(A),y(L)),Math.max(y(A),y(L))]:[0,y(A)]}let p=null;if(i.g)try{p=new RegExp(i.g,/[A-Z]/.test(i.g)?"":"i")}catch{return e.err(`Bad pattern
`),1}for(let y of r)!t.file(Me(y))&&t.journal.some(A=>A.unit===Me(y));let f=r.map(Me),h=a.map(y=>/^_PID=(\d+)$/.exec(y)?.[1]).find(Boolean),g=y=>(i.b===void 0&&!i.k?!0:y.boot===+(i.b??0))&&y.t>=d&&y.t<=u&&y.pri>=c[0]&&y.pri<=c[1]&&(!f.length||f.includes(y.unit))&&(!i.k||y.id==="kernel")&&(!i.t||y.id===i.t)&&(!p||p.test(y.msg))&&(!h||+h===y.pid),m={short:"%b %d %H:%M:%S","short-iso":"%FT%T+00:00","short-full":"%a %F %T UTC","short-precise":"%b %d %H:%M:%S.000000"},b=i.o??"short";if(!m[b]&&!["cat","json","json-pretty","verbose","short-unix"].includes(b))return e.err(`Unknown output format '${b}'.
`),1;let w=y=>b==="cat"?y.msg:b.startsWith("json")?JSON.stringify({__REALTIME_TIMESTAMP:String(y.t*1e3),PRIORITY:String(y.pri),_HOSTNAME:t.host,SYSLOG_IDENTIFIER:y.id,_PID:String(y.pid??""),_SYSTEMD_UNIT:y.unit??"",MESSAGE:y.msg},null,b==="json"?0:1):as(y,t.host,m[b]??"%b %d %H:%M:%S"),v=y=>e.tty?y:y.replace(/\x1b\[[\d;]*m/g,""),S=t.journal.filter(g),x=i.n==="all"?1/0:i.n!==void 0?parseInt(i.n):i.f?10:i.e?1e3:1/0;S.length>x&&(S=S.slice(-x)),i.r&&S.reverse(),e.sh.note("journal",e.args.join(" "));for(let y of f)e.sh.note("journal-unit",y);if(i.p&&e.sh.note("journal-pri",c[1]),!S.length&&!i.f)return e.out(`-- No entries --
`),0;let T=S.map((y,A)=>(i.b===void 0&&A&&S[A-1].boot!==y.boot?`-- Boot 9c07d2a86f3e4b0c9a51e7d8c2b6f0a3 --
`:"")+v(w(y))+`
`+(i.x&&/Failed to start|Failed with result/.test(y.msg)?`░░ Subject: ${/Failed to start/.test(y.msg)?"A start job for unit "+y.unit+" has failed":"Unit failed"}
░░ Defined-By: systemd
░░ The unit ${y.unit} has entered the 'failed' state with result 'exit-code'.
`:"")).join("");if(i.f){e.out(T),e.sh.note("journal-follow");let y=t.onlog;t.onlog=A=>{y?.(A),g(A)&&e.out(v(w(A))+`
`)};try{for(;;)await e.wait(500)}finally{t.onlog=y}}return e.tty&&!i.P&&e.term?.pager&&S.length>40?await e.term.pager(T,e,{end:!!i.e}):e.out(T),0};$.logger=e=>{let[t,n]=P(e,"t:p:isf:",{"tag:":"t","priority:":"p"}),s=e.vfs.sys,r=n.join(" ")||(e.stdin??"").trim(),[o,i]=(t.p??"user.notice").includes(".")?(t.p??"user.notice").split("."):["user",t.p],a=pt.indexOf({error:"err",warn:"warning"}[i]??i);if(a<0)return e.err(`logger: unknown priority name: ${i}
`),1;for(let l of r.split(`
`))s.log(t.t??e.who.name,l,{pri:a,fac:o,pid:t.i?s.procs.next++:null,unit:"session-412.scope"});e.sh.note("logged",t.t??e.who.name)};$.dmesg=async e=>{let[t]=P(e,"THwl:f:x",{ctime:"T",human:"H",follow:"w","level:":"l"});if(!fe(e))return e.err(`dmesg: read kernel buffer failed: Operation not permitted
`),1;let n=Ie(e),s=t.l?.split(",").map(o=>pt.indexOf({warn:"warning"}[o]??o)),r=n.journal.filter(o=>o.id==="kernel"&&!o.boot&&(!s||s.includes(o.pri))).map(o=>`[${t.T?X("%a %b %e %H:%M:%S %Y",o.t):os(((o.t-n.boot)/1e3).toFixed(6),12)}] ${o.msg}
`).join("");e.sh.note("dmesg"),await Lt(e,r)};function cr(e){let t=[],n={},s=null,r=null;for(let o of e.split(`
`)){let i=o.replace(/#.*/,"").trim();if(!i)continue;if(r){i==="endscript"?r=null:s.post.push(i);continue}if(/\{$/.test(i)){s={globs:i.slice(0,-1).trim().split(/\s+/),post:[],...n},t.push(s);continue}if(i==="}"){s=null;continue}let[a,...l]=i.split(/\s+/);if(a==="postrotate"||a==="prerotate"){r=s??{};continue}(s??n)[a]=l.length?l.join(" "):!0}return t}$.logrotate=async e=>{let[t,n]=P(e,"dfvs:",{debug:"d",force:"f",verbose:"v","state:":"s"});if(!n[0])throw new H(`logrotate 3.21.0 - Copyright (C) 1995-2001 Red Hat, Inc.
Usage: logrotate [-dfv?] [-d|--debug] [-f|--force] [-v|--verbose] <configfile>`);if(!fe(e)&&!t.d)return e.err(`error: error creating output file /var/lib/logrotate/status.tmp: Permission denied
`),1;let s=e.abs(n[0]),r=e.vfs.tryGet(s)?.t==="d"?[...e.vfs.get(s).c.keys()].map(a=>s+"/"+a):s==="/etc/logrotate.conf"?[...e.vfs.get("/etc/logrotate.d").c.keys()].map(a=>"/etc/logrotate.d/"+a):[s],o=a=>{(t.d||t.v)&&e.err(a+`
`)};t.d&&o(`WARNING: logrotate in debug mode does nothing except printing debug messages!  Consider using verbose mode (-v) instead if this is not what you want.
`);let i=0;for(let a of r){o("reading config file "+a);let l=cr(e.vfs.read(a,e.who));for(let d of l){let u=d.rotate===void 0?0:+d.rotate,c=d.globs.flatMap(p=>{let f=ne(p),h=new RegExp("^"+Z(p).replace(/\./g,"\\.").replace(/\*/g,".*")+"$");return[...e.vfs.tryGet(f)?.c?.keys()??[]].filter(g=>h.test(g)).map(g=>f+"/"+g)});o(`
rotating pattern: ${d.globs.join(" ")}  ${t.f?"forced from command line ":d.size?d.size+" bytes ":Object.keys(d).find(p=>/ly$/.test(p))??"weekly"} (${u} rotations)`),!c.length&&!d.missingok&&(e.err(`error: stat of ${d.globs[0]} failed: No such file or directory
`),i=1);for(let p of c){let f=e.vfs.get(p);o(`considering log ${p}`);let h=e.vfs.size(f);if(d.notifempty&&!h){o("  log does not need rotating (log is empty)");continue}if(!t.f){let v=d.size&&parseFloat(d.size)*{k:1024,M:1048576,G:1073741824}[/[kMG]/.exec(d.size)?.[0]??""]||null;if(v?h<v:!t.d&&e.vfs.exists(p+".1")&&e.sh.now()-e.vfs.get(p+".1").m<864e5){o(`  log does not need rotating (${v?"log size is below the 'size' threshold":"log has been rotated at "+X("%F %H:%M",e.sh.now())+", less than a day ago"})`);continue}}if(o("  log needs rotating"),o(`rotating log ${p}, log->rotateCount is ${u}`),t.d)continue;let g=e.vfs,m=g.get(ne(p)).c,b=Z(p),w=v=>[`${b}.${v}.gz`,`${b}.${v}`].find(S=>m.has(S));for(let v=60;v>=1;v--){let S=w(v);if(!S)continue;let x=m.get(S);m.delete(S),v+1<=u&&m.set(S.replace(`.${v}`,`.${v+1}`),x)}if(u){if(d.compress&&!d.delaycompress)m.set(`${b}.1`,g.node("f",{data:f.data,bin:f.bin,u:f.u,g:f.g,mode:f.mode})),await $.gzip({...e,name:"gzip",args:[`${p}.1`],who:{name:"root",groups:["root"]},out(){},err(){}});else{let v=g.node("f",{data:f.data,bin:f.bin,u:f.u,g:f.g,mode:f.mode,m:f.m});f.fake&&(v.fake=f.fake),m.set(`${b}.1`,v)}d.compress&&d.delaycompress&&m.has(`${b}.2`)&&await $.gzip({...e,name:"gzip",args:[`${p}.2`],out(){},err(){}})}if(f.data="",delete f.fake,f.m=e.sh.now(),typeof d.create=="string"){let[v,S,x]=d.create.split(" ");f.mode=parseInt(v,8),f.u=S??f.u,f.g=x??f.g}g.changed("write",p),e.sh.note("rotated",p)}d.post.length&&c.length&&!t.d&&(o("running postrotate script"),await e.vfs.sys.runAs("root",d.post.join(`
`)))}}return i};var fr=e=>"/var/spool/cron/crontabs/"+e,pr=`# Edit this file to introduce tasks to be run by cron.
#
# Each line: minute hour day-of-month month day-of-week command
# For example, a backup of your home every week at 5 a.m.:
# 0 5 * * 1 tar -zcf /var/backups/home.tgz /home/
#
# m h  dom mon dow   command
`;$.crontab=async e=>{let[t,n]=P(e,"leru:i"),s=t.u??e.who.name;if(t.u&&!fe(e)&&t.u!==e.who.name)return e.err(`must be privileged to use -u
`),1;if(!e.sh.users[s]||s==="_groups")return e.err(`crontab:  user '${s}' unknown
`),1;let r=fr(s),o=e.vfs.tryGet(r),i=d=>{e.vfs.put(r,{data:d.endsWith(`
`)?d:d+`
`,owner:s,group:"crontab",mode:384,mtime:e.sh.now()}),e.vfs.sys?.log("crontab",`(${e.who.name}) REPLACE (${s})`,{pid:e.sh.procs.next++,unit:"cron.service"}),e.sh.note("crontab",s)};if(t.l)return o?(e.out(o.data),e.sh.note("crontab-list",s),0):(e.err(`no crontab for ${s}
`),1);if(t.r)return o?(t.i&&!/^y/i.test(await e.term.ask(`crontab: really delete ${s}'s crontab? (y/n) `))||(e.vfs.remove(r,null),e.sh.note("crontab-removed",s)),0):(e.err(`no crontab for ${s}
`),1);let a=(d,u)=>{let c=At(d).errors;for(let[p,f]of c)e.err(`"${u}":${p}: ${f}
`);return c.length&&e.err(`errors in crontab file, can't install.
`),c.length>0};if(t.e){o||e.err(`no crontab for ${s} - using an empty one
`);let d="/tmp/crontab."+Math.random().toString(36).slice(2,8),u=o?.data??pr;e.vfs.put(d,{data:u,owner:e.who.name,mode:384});try{for(;;){let c=e.sh.get("EDITOR")||"nano";await(/vi/.test(c)?e.term.vim:e.term.nano).call(e.term,d,d,e);let p=e.vfs.tryGet(d)?.data??u;if(p===u)return e.err(`No modification made
`),0;if(!a(p,d))return e.err(`crontab: installing new crontab
`),i(p),0;if(e.sh.note("crontab-error"),!/^y/i.test(await e.term.ask("Do you want to retry the same edit? (y/n) ")))return 1}}finally{e.vfs.tryGet(d)&&e.vfs.remove(d,null)}}if(!n[0]&&(e.stdin===void 0||e.stdin===null||e.tty&&!e.stdin))throw new H(`crontab: usage error: file name or - (for stdin) must be specified
usage:	crontab [-u user] file
	crontab [ -u user ] [ -i ] { -e | -l | -r }`);let l=!n[0]||n[0]==="-"?e.stdin??"":e.vfs.read(e.abs(n[0]),e.who);if(a(l,n[0]??"-"))return 1;i(l)};$["run-parts"]=async e=>{let[t,n]=P(e,"v",{report:"r",test:"t",list:"l",verbose:"v"}),s=e.abs(n[0]??"");if(e.vfs.tryGet(s)?.t!=="d")return e.err(`run-parts: failed to open directory ${n[0]}: No such file or directory
`),1;let r=0;for(let[o,i]of e.vfs.list(s,e.who))if(!(!/^[\w-]+$/.test(o)||i.t!=="f")){if(t.l||t.t){(t.l||e.vfs.can(i,"x",e.who))&&e.out(`${n[0].replace(/\/$/,"")}/${o}
`);continue}e.vfs.can(i,"x",e.who)&&(i.bin||(r=await e.sh.invoke([s+"/"+o],e.io)||r))}return r};$.at=async e=>{let[t,n]=P(e,"lcd:f:mq:"),s=Ie(e);if(t.l)return $.atq(e);if(t.d)return $.atrm({...e,args:[t.d,...n]});let r=n.join(" ").toLowerCase(),o=e.sh.now(),i=864e5,a=Math.floor(o/i)*i,l=NaN,d,u=/\+\s*(\d+)\s*(minute|min|hour|day|week)s?$/.exec(r),c=u?r.slice(0,u.index).trim():r;if(!c||c==="now")l=u||c?o:NaN;else if((d=/^(\d{1,2})(?::?(\d\d))?\s*(am|pm)?(?:\s+(today|tomorrow))?$/.exec(c))||(d=/^(noon|midnight|teatime)(?:\s+(today|tomorrow))?$/.exec(c))){let h={noon:12,midnight:0,teatime:16}[d[1]]??+d[1]%(d[3]?12:24);d[3]==="pm"&&(h+=12);let g=d[4]??(isNaN(+d[1])?d[2]:null);l=a+(h*60+(isNaN(+d[1])?0:+(d[2]??0)))*6e4,(g==="tomorrow"||l<=o)&&(l+=i)}if(u&&(l+=u[1]*{minute:6e4,min:6e4,hour:36e5,day:i,week:7*i}[u[2]]),Number.isNaN(l))return e.err("syntax error. Last token seen: "+(n.at(-1)??"")+`
Garbled time
`),1;let p=t.f?e.vfs.read(e.abs(t.f),e.who):e.stdin;if(e.tty&&!p&&!t.f){e.err(`warning: commands will be executed using /bin/sh
`);let h=[];for(;;){let g;try{g=await e.term.ask("at> ")}catch(m){if(m instanceof Re)return 1;break}if(g==null||g===""||g===""&&h.length||g==="<EOT>")break;g&&h.push(g)}p=h.join(`
`),e.out(`at> <EOT>
`)}if(!p?.trim())return e.err(`at: refusing to create job without a command
`),1;let f=s.atid=(s.atid??6)+1;l=Math.floor(l/6e4)*6e4,s.at.push({id:f,t:l,cmd:p.trim(),user:e.who.name,cwd:e.sh.cwd}),e.err(`job ${f} at ${X("%a %b %e %H:%M:00 %Y",l)}
`),e.sh.note("at-job",f)};$.atq=e=>{for(let t of Ie(e).at.filter(n=>fe(e)||n.user===e.who.name))e.out(`${t.id}	${X("%a %b %e %H:%M:00 %Y",t.t)} a ${t.user}
`);e.sh.note("atq")};$.atrm=e=>{let t=Ie(e),n=0;for(let s of e.args){let r=t.at.find(o=>o.id===+s);r?t.at=t.at.filter(o=>o!==r):(e.err(`Cannot find jobid ${s}
`),n=1)}return e.sh.note("sys"),n};var ot=(e,t,n,s)=>{let r=e.tryGet(t);if(!r)return;let o=r.data.split(`
`).filter(Boolean),i=o.findIndex(a=>a.startsWith(n+":"));s==null?i>=0&&o.splice(i,1):i>=0?o[i]=s:o.push(s),r.data=o.join(`
`)+`
`,r.m=e.now()},Rt=e=>Math.floor(e/864e5);function Ce(e,t){let n=e.vfs,s=n.tryGet("/etc/shadow")?.data;hr(e,t),s!==n.tryGet("/etc/shadow")?.data&&(n.by=e.name,n.changed("write","/etc/shadow"),n.by=null)}function hr(e,t){let n=e.vfs,s=e.sh.users[t];if(!s){ot(n,"/etc/passwd",t,null),ot(n,"/etc/shadow",t,null);return}ot(n,"/etc/passwd",t,`${t}:x:${s.uid}:${s.gid}:${s.gecos??""}:${s.home}:${s.shell??"/bin/bash"}`);let r=n.tryGet("/etc/shadow")?.data.split(`
`).find(i=>i.startsWith(t+":"))?.split(":"),o=s.password?"$y$j9T$"+btoa(t+s.password.length+"salt").slice(0,12)+"$"+btoa(t+"|simulated|"+s.password.length*7).replace(/=/g,""):r?.[1]?.replace(/^!+/,"")||"!";s.locked&&(o="!"+o.replace(/^!/,"")),ot(n,"/etc/shadow",t,[t,o,s.last??Rt(e.sh.now()),s.min??0,s.max??99999,s.warn??7,s.inactive??"",s.expire??"",""].join(":"))}function Ee(e,t){let n=e.sh.users,s=n._groups[t];if(s===void 0)return ot(e.vfs,"/etc/group",t,null);ot(e.vfs,"/etc/group",t,`${t}:x:${s}:${Object.keys(n).filter(r=>r!=="_groups"&&n[r].groups.includes(t)&&n[r].group!==t).join(",")}`)}var it=(e,t)=>fe(e)?!1:(e.err(`${e.name}: Permission denied.
${e.name}: cannot lock ${t}; try again later.
`),!0),ls=(e,t)=>{let n=new Set([...Object.entries(e).filter(([r])=>r!=="_groups").map(([,r])=>r.uid),...Object.values(e._groups)]);if(t){let r=999;for(;n.has(r);)r--;return r}let s=1005;for(;n.has(s);)s++;return s},ds=(e,t,n)=>{let s=e.sh.users,r=n.uid??ls(s,n.sys),o=t;n.gid?o=s._groups[n.gid]!==void 0?n.gid:Object.keys(s._groups).find(a=>s._groups[a]===+n.gid):s._groups[t]=r;let i=n.home??"/home/"+t;s[t]={uid:r,gid:s._groups[o],group:o,groups:[o,...n.groups??[]],home:i,password:null,locked:!0,gecos:n.gecos??"",shell:n.shell??"/bin/sh",last:Rt(e.sh.now()),expire:n.expire},Ee(e,o);for(let a of n.groups??[])Ee(e,a);if(Ce(e,t),n.make){e.vfs.put(i,{type:"d",owner:t,group:o,mode:488,mtime:e.sh.now()});for(let a of[".bashrc",".profile",".bash_logout"]){let l=e.vfs.tryGet("/etc/skel/"+a)??e.vfs.tryGet("/home/learner/"+a);l&&e.vfs.put(i+"/"+a,{data:l.data,owner:t,group:o,mtime:e.sh.now()})}}e.vfs.sys?.log("useradd",`new user: name=${t}, UID=${r}, GID=${s._groups[o]}, home=${i}, shell=${n.shell??"/bin/sh"}, from=/dev/pts/0`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.sh.note("user-added",t)},Nt=e=>e===""||e==="-1"?"":/^\d+$/.test(e)?+e:Rt(Date.parse(e+"T00:00:00Z"));$.useradd=e=>{let[t,n]=P(e,"mMs:G:g:c:d:u:re:UND",{"create-home":"m","shell:":"s","groups:":"G","gid:":"g","comment:":"c","home-dir:":"d","uid:":"u",system:"r","expiredate:":"e"},{code:2});if(t.D)return e.out(`GROUP=100
HOME=/home
INACTIVE=-1
EXPIRE=
SHELL=/bin/sh
SKEL=/etc/skel
CREATE_MAIL_SPOOL=no
`),0;if(!n[0])throw new H(`Usage: useradd [options] LOGIN
       useradd -D

Options:
  -c, --comment COMMENT         full name or note
  -d, --home-dir HOME_DIR       home directory
  -e, --expiredate YYYY-MM-DD   the account stops working on this day
  -G, --groups GROUPS           extra groups
  -m, --create-home             create the home directory
  -r, --system                  create a system account
  -s, --shell SHELL             login shell
  -u, --uid UID                 user ID`,2);if(it(e,"/etc/passwd"))return 1;let s=e.sh.users,r=n[0];if(s[r])return e.err(`useradd: user '${r}' already exists
`),9;if(!/^[a-z_][a-z0-9_-]*$/.test(r))return e.err(`useradd: invalid user name '${r}': use --badname to ignore
`),3;let o=t.G?.split(",")??[];for(let i of o)if(s._groups[i]===void 0)return e.err(`useradd: group '${i}' does not exist
`),6;if(t.s&&!e.vfs.exists(t.s)&&e.err(`useradd: Warning: missing or non-executable shell '${t.s}'
`),t.u&&Object.values(s).some(i=>i.uid===+t.u))return e.err(`useradd: UID ${t.u} is not unique
`),4;ds(e,r,{uid:t.u&&+t.u,sys:t.r,gid:t.g,home:t.d,groups:o,gecos:t.c,shell:t.s,make:t.m,expire:t.e&&Nt(t.e)})};$.adduser=async e=>{let[t,n]=P(e,"q",{system:"S",group:"g","disabled-password":"D","gecos:":"G","shell:":"s","home:":"h","ingroup:":"i","no-create-home":"n"});if(!fe(e))return e.err(`fatal: Only root may add a user or group to the system.
`),1;let s=e.sh.users,[r,o]=n;if(o)return s._groups[o]===void 0?(e.err(`fatal: The group \`${o}' does not exist.
`),1):s[r]?(e.out(`info: Adding user \`${r}' to group \`${o}' ...
`),s[r].groups.includes(o)||s[r].groups.push(o),Ee(e,o),e.sh.note("member",r),0):(e.err(`fatal: The user \`${r}' does not exist.
`),1);if(!r)throw new H(`Usage: adduser [--shell SHELL] [--gecos GECOS] [--system] USER
       adduser USER GROUP`);if(s[r])return e.err(`fatal: The user \`${r}' already exists.
`),1;if(!/^[a-z][-a-z0-9_]*$/.test(r))return e.err(`fatal: Please enter a username matching the regular expression configured via the NAME_REGEX configuration variable.
`),1;ds(e,r,{sys:t.S,shell:t.s??(t.S?"/usr/sbin/nologin":"/bin/bash"),home:t.h??(t.S?"/nonexistent":void 0),make:!t.S&&!t.n,gecos:t.G});let i=s[r];if(e.out(`info: Adding user \`${r}' ...
info: Adding new group \`${r}' (${i.gid}) ...
info: Adding new user \`${r}' (${i.uid}) with group \`${r} (${i.gid})' ...
${t.S?"":`info: Creating home directory \`${i.home}' ...
info: Copying files from \`/etc/skel' ...
`}`),t.S||t.D)return 0;if(await us(e,r),t.G===void 0){e.out(`Changing the user information for ${r}
Enter the new value, or press ENTER for the default
`),i.gecos=await e.term.ask("	Full Name []: ");for(let a of["Room Number","Work Phone","Home Phone","Other"])await e.term.ask(`	${a} []: `);await e.term.ask("Is the information correct? [Y/n] "),Ce(e,r)}e.sh.note("user-added",r)};async function us(e,t){for(let n=0;n<3;n++){let s=await e.term.ask("New password: ",{secret:!0});if(s.length<8&&(e.err(`BAD PASSWORD: The password is shorter than 8 characters
`),!fe(e)))continue;let r=await e.term.ask("Retype new password: ",{secret:!0});if(s!==r){e.err(`Sorry, passwords do not match.
`);continue}let o=e.sh.users[t];return o.password=s,o.locked=!1,o.last=Rt(e.sh.now()),Ce(e,t),e.vfs.sys?.log("passwd",`pam_unix(passwd:chauthtok): password changed for ${t}`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.out(`passwd: password updated successfully
`),e.sh.note("passwd-set",t),!0}return e.err(`passwd: Have exhausted maximum number of retries for service
passwd: password unchanged
`),!1}$.passwd=async e=>{let[t,n]=P(e,"luSden:x:",{lock:"l",unlock:"u",status:"S",delete:"d",expire:"e"}),s=n[0]??e.who.name,r=e.sh.users;if(!r[s]||s==="_groups")return e.err(`passwd: user '${s}' does not exist
`),1;if(s!==e.who.name&&!fe(e))return e.err(`passwd: You may not view or modify password information for ${s}.
`),1;let o=r[s];return t.S?(e.out(`${s} ${o.locked?"L":o.password||/^\$/.test(e.vfs.tryGet("/etc/shadow")?.data.split(`
`).find(i=>i.startsWith(s+":"))?.split(":")[1]??"")?"P":"L"} ${X("%F",(o.last??20380)*864e5)} ${o.min??0} ${o.max??99999} ${o.warn??7} ${o.inactive??-1}
`),e.sh.note("passwd-status",s),0):t.l||t.u||t.d||t.e?fe(e)?(t.l&&(o.locked=!0),t.u&&(o.locked=!1),t.e&&(o.last=0),t.d&&(o.password=null,o.locked=!1),Ce(e,s),e.out(`passwd: password changed.
`),e.sh.note(t.l?"user-locked":"sys",s),0):(e.err(`passwd: Permission denied.
`),1):!fe(e)&&(e.out(`Changing password for ${s}.
`),await e.term.ask("Current password: ",{secret:!0})!==o.password)?(e.err(`passwd: Authentication token manipulation error
passwd: password unchanged
`),10):await us(e,s)?0:10};$.chpasswd=e=>{if(it(e,"/etc/passwd"))return 1;for(let t of(e.stdin??"").trim().split(`
`)){let[n,...s]=t.split(":");if(!e.sh.users[n])return e.err(`chpasswd: (line 1, user ${n}) password not changed
`),1;Object.assign(e.sh.users[n],{password:s.join(":"),locked:!1}),Ce(e,n)}e.sh.note("passwd-set")};$.usermod=e=>{let[t,n]=P(e,"aG:g:s:LUl:d:me:c:u:r",{append:"a","groups:":"G","gid:":"g","shell:":"s",lock:"L",unlock:"U","login:":"l","home:":"d","move-home":"m","expiredate:":"e","comment:":"c"},{code:2});if(!n[0]||!Object.keys(t).length)throw new H(`Usage: usermod [options] LOGIN

Options:
  -a, --append       add to the groups in -G, and keep the others
  -G, --groups       extra groups. Without -a this REPLACES the list
  -L, --lock         lock the password
  -U, --unlock       unlock the password
  -s, --shell        login shell
  -e, --expiredate   the account stops working on this day`,2);if(it(e,"/etc/passwd"))return 1;let s=e.sh.users,r=n[0],o=s[r];if(!o||r==="_groups")return e.err(`usermod: user '${r}' does not exist
`),6;if(t.G!==void 0){let i=t.G.split(",").filter(Boolean);for(let l of i)if(s._groups[l]===void 0)return e.err(`usermod: group '${l}' does not exist
`),6;let a=o.groups;o.groups=t.a?[...new Set([...a,...i])]:[o.group,...i.filter(l=>l!==o.group)];for(let l of new Set([...a,...o.groups]))Ee(e,l);e.sh.note("member",r),t.a||e.sh.note("groups-replaced",r)}t.g&&(o.group=t.g,o.gid=s._groups[t.g],o.groups=[...new Set([t.g,...o.groups])]),t.s&&(o.shell=t.s),t.L&&(o.locked=!0),t.U&&(o.locked=!1),t.c!==void 0&&(o.gecos=t.c),t.e!==void 0&&(o.expire=Nt(t.e)),t.d&&(t.m&&e.vfs.exists(o.home)&&e.vfs.move(o.home,t.d,null),o.home=t.d),t.l&&(s[t.l]=o,delete s[r],Ce(e,r),r=t.l),Ce(e,r),e.sh.note("user-changed",r)};$.userdel=e=>{let[t,n]=P(e,"rf",{remove:"r",force:"f"});if(!n[0])throw new H(`Usage: userdel [options] LOGIN

Options:
  -r, --remove    remove home directory and mail spool`,2);if(it(e,"/etc/passwd"))return 1;let s=e.sh.users,r=n[0],o=s[r];if(!o||r==="_groups")return e.err(`userdel: user '${r}' does not exist
`),6;let i=e.sh.procs.list.find(l=>l.user===r);if(i&&!t.f)return e.err(`userdel: user ${r} is currently used by process ${i.pid}
`),8;let a=o.groups;delete s[r],a.includes(r)&&!Object.keys(s).some(l=>l!=="_groups"&&s[l].group===r)&&delete s._groups[r],Ce(e,r);for(let l of a)Ee(e,l);if(t.r)e.vfs.exists(o.home)&&e.vfs.remove(o.home,null,{recursive:!0}),e.err(`userdel: ${r} mail spool (/var/mail/${r}) not found
`);else for(let l of e.vfs.descend("/home"))l.node.u===r&&(l.node.u=String(o.uid));e.sh.note("user-deleted",r)};$.deluser=e=>{let t=e.args.filter(n=>!n.startsWith("-"));return t[1]?$.gpasswd({...e,name:"gpasswd",args:["-d",t[0],t[1]]}):$.userdel({...e,name:"userdel",args:[...e.args.includes("--remove-home")?["-r"]:[],...t]})};$.groupadd=e=>{let[t,n]=P(e,"g:rf",{"gid:":"g",system:"r"});if(!n[0])throw new H("Usage: groupadd [options] GROUP",2);if(it(e,"/etc/group"))return 1;let s=e.sh.users._groups;if(s[n[0]]!==void 0)return e.err(`groupadd: group '${n[0]}' already exists
`),9;s[n[0]]=t.g?+t.g:ls(e.sh.users,t.r),Ee(e,n[0]),e.sh.note("group-added",n[0])};$.addgroup=$.groupadd;$.groupdel=e=>{if(it(e,"/etc/group"))return 1;let t=e.sh.users,n=e.args[0];if(t._groups[n]===void 0)return e.err(`groupdel: group '${n}' does not exist
`),6;let s=Object.keys(t).find(r=>r!=="_groups"&&t[r].group===n);if(s)return e.err(`groupdel: cannot remove the primary group of user '${s}'
`),8;for(let r of Object.keys(t))r!=="_groups"&&(t[r].groups=t[r].groups.filter(o=>o!==n));delete t._groups[n],Ee(e,n),e.sh.note("group-deleted",n)};$.gpasswd=e=>{let[t,n]=P(e,"a:d:M:",{"add:":"a","delete:":"d"}),s=n[0],r=t.a??t.d,o=e.sh.users;if(!r||!s)throw new H("Usage: gpasswd [-a USER | -d USER] GROUP");if(!fe(e))return e.err(`gpasswd: Permission denied.
`),1;if(o._groups[s]===void 0)return e.err(`gpasswd: group '${s}' does not exist in /etc/group
`),1;if(!o[r])return e.err(`gpasswd: user '${r}' does not exist
`),3;if(t.a)e.out(`Adding user ${r} to group ${s}
`),o[r].groups.includes(s)||o[r].groups.push(s);else{if(!o[r].groups.includes(s))return e.err(`gpasswd: user '${r}' is not a member of '${s}'
`),3;e.out(`Removing user ${r} from group ${s}
`),o[r].groups=o[r].groups.filter(i=>i!==s)}Ee(e,s),e.sh.note("member",r)};$.chage=e=>{let[t,n]=P(e,"lE:M:m:W:d:I:",{list:"l","expiredate:":"E","maxdays:":"M","mindays:":"m","warndays:":"W","lastday:":"d","inactive:":"I"}),s=n[0],r=e.sh.users[s];if(!s)throw new H(`Usage: chage [options] LOGIN

Options:
  -d, --lastday       set the date of the last password change. 0 forces a new one
  -E, --expiredate    the account stops working on this day
  -l, --list          show the settings
  -M, --maxdays       a password is valid for this many days`,2);if(!fe(e)&&!(t.l&&s===e.who.name))return e.err(`chage: Permission denied.
`),1;if(!r)return e.err(`chage: user '${s}' does not exist in /etc/passwd
`),1;if(t.l){let o=a=>X("%b %d, %Y",a*864e5),i=r.last??20380;return e.out(`Last password change					: ${i===0?"password must be changed":o(i)}
Password expires					: ${i===0?"password must be changed":(r.max??99999)>=99999?"never":o(i+r.max)}
Password inactive					: ${i===0?"password must be changed":"never"}
Account expires						: ${r.expire===""||r.expire==null?"never":o(r.expire)}
Minimum number of days between password change		: ${r.min??0}
Maximum number of days between password change		: ${r.max??99999}
Number of days of warning before password expires	: ${r.warn??7}
`),e.sh.note("chage-list",s),0}if(t.E!==void 0){let o=Nt(t.E);if(Number.isNaN(o))return e.err(`chage: invalid date '${t.E}'
`),2;r.expire=o}t.M!==void 0&&(r.max=+t.M),t.m!==void 0&&(r.min=+t.m),t.W!==void 0&&(r.warn=+t.W),t.d!==void 0&&(r.last=Nt(t.d)),Ce(e,s),e.sh.note("user-changed",s)};$.getent=e=>{let[t,...n]=e.args,s={passwd:"/etc/passwd",group:"/etc/group",shadow:"/etc/shadow",hosts:"/etc/hosts"}[t];if(!s)return e.err(`Unknown database: ${t??""}
Try \`getent --help' or \`getent --usage' for more information.
`),1;let r=e.vfs.read(s,e.who).trim().split(`
`);if(!n.length)return e.out(r.join(`
`)+`
`),0;let o=0;for(let i of n){let a=t==="hosts"?r.find(l=>l.split(/\s+/).includes(i)):r.find(l=>{let d=l.split(":");return d[0]===i||d[2]===i});a?e.out(a+`
`):o=2}return e.sh.note("getent",t),o};function Ot(e){let t=[],n=[],s={},r=["/etc/sudoers",...[...e.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(o=>!/[.~]/.test(o)).sort().map(o=>"/etc/sudoers.d/"+o)];for(let o of r){let i=e.tryGet(o);if(!i?.data)continue;let a=sn(i.data,o);if(n.push(...a),!a.length)for(let l of i.data.replace(/\\\n/g," ").split(`
`)){let d=l.replace(/(^|\s)#(?!include).*/,"").trim();if(!d||/^(Defaults|@include|#include)/.test(d))continue;let u;if(u=/^(User|Cmnd|Runas|Host)_Alias\s+([A-Z_\d]+)\s*=\s*(.*)$/.exec(d)){s[u[2]]=u[3].split(/\s*,\s*/);continue}if(u=/^(\S+)\s+(\S+?)\s*=\s*(?:\(([^)]*)\)\s*)?(.*)$/.exec(d),!u)continue;let c=(s[u[1]]??u[1].split(",")).map(h=>h.trim()),p=!1,f=u[4].split(/\s*,\s*/).flatMap(h=>{let g;for(;g=/^(NOPASSWD|PASSWD|NOEXEC|SETENV):\s*/.exec(h);)p=g[1]==="NOPASSWD"?!0:g[1]==="PASSWD"?!1:p,h=h.slice(g[0].length);return(s[h]??[h]).map(m=>({cmd:m,np:p}))});t.push({who:c,runas:(u[3]??"root").split(":")[0].split(",").map(h=>h.trim()),cmds:f,file:o,text:d})}}return{rules:t,errors:n}}function sn(e,t){let n=[];return e.replace(/\\\n/g," ").split(`
`).forEach((r,o)=>{let i=r.replace(/(^|\s)#(?!include).*/,"").trim();if(!i||/^(Defaults\b|@includedir|@include|#includedir)/.test(i)||/^(User|Cmnd|Runas|Host)_Alias\s+[A-Z][A-Z\d_]*\s*=\s*\S/.test(i))return;let a=/^(\S+)\s+([\w.!-]+|ALL)\s*=\s*(?:\([\w\s:,%*-]*\)\s*)?((?:(?:NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)*)(\S.*)$/.exec(i);if(!a){n.push(`${t}:${o+1}:${Math.max(1,i.length)}: syntax error
${r}
${" ".repeat(Math.max(0,i.length-1))}^`);return}for(let l of a[4].split(/\s*,\s*/)){let d=l.replace(/^((NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)+/,"");/^!?(ALL|[A-Z][A-Z_\d]*|\/\S.*|sudoedit\b.*|list)$/.test(d)||n.push(`${t}:${o+1}:${r.indexOf(d)+1}: expected a fully-qualified path name
${r}
${" ".repeat(Math.max(0,r.indexOf(d)))}^${"~".repeat(Math.max(0,d.length-1))}`)}}),n}var rs=e=>new RegExp("^"+e.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$");function rn(e,t,n,s,r){let o=null;for(let i of Ot(e).rules)if(i.who.some(a=>a==="ALL"||a===t.name||a[0]==="%"&&t.groups.includes(a.slice(1)))&&!(!i.runas.includes("ALL")&&!i.runas.includes(n)))for(let a of i.cmds){let l=a.cmd[0]==="!",d=l?a.cmd.slice(1):a.cmd,u=[s,...r].join(" "),[c,...p]=d.split(/\s+/);(d==="ALL"||(c.endsWith("/")?ne(s)+"/"===c:rs(c).test(s)&&(!p.length||(p.join(" ")==='""'?!r.length:rs(d).test(u)))))&&(o=l?null:a)}return o}function It(e,t){let n=[];for(let s of Ot(e).rules)s.who.some(r=>r==="ALL"||r===t.name||r[0]==="%"&&t.groups.includes(r.slice(1)))&&n.push(`    (${s.runas[0]==="ALL"?"ALL : ALL":s.runas.join(", ")}) ${s.cmds.map(r=>(r.np?"NOPASSWD: ":"")+r.cmd).join(", ")}`);return n}$.visudo=async e=>{let[t,n]=P(e,"cf:q",{check:"c","file:":"f"});if(!fe(e))return e.err(`visudo: /etc/sudoers: Permission denied
`),1;let s=e.abs(t.f??n[0]??"/etc/sudoers");if(t.c){let o=t.f||n[0]?[s]:["/etc/sudoers",...[...e.vfs.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(a=>!/[.~]/.test(a)).map(a=>"/etc/sudoers.d/"+a)],i=0;for(let a of o){let l=e.vfs.tryGet(a);if(!l)return e.err(`visudo: unable to open ${a}: No such file or directory
`),1;let d=sn(l.data,a);d.length?(i=1,e.err(d.join(`
`)+`
`)):l.mode!==288&&a!=="/etc/sudoers"&&l.mode&18?(i=1,e.err(`${a}: bad permissions, should be mode 0440
`)):e.out(`${a}: parsed OK
`)}return e.sh.note("visudo-check",i),i}let r=s+".tmp";e.vfs.put(r,{data:e.vfs.tryGet(s)?.data??"",mode:288}),e.vfs.get(r).mode=416;try{for(;;){await e.term.nano(r,r,e);let o=e.vfs.tryGet(r)?.data??"",i=sn(o,s);if(!i.length)return o.trim()&&(e.vfs.put(s,{data:o,mode:288,mtime:e.sh.now()}),e.sh.note("wrote",s),e.sh.note("visudo",s)),0;e.err(i.join(`
`)+`
`);let a=(await e.term.ask("What now? ")).trim().toLowerCase();if(a==="x")return 1;if(a==="q")return e.vfs.put(s,{data:o,mode:288}),0}}finally{e.vfs.tryGet(r)&&e.vfs.remove(r,null)}};$.setfacl=e=>{let[t,n]=P(e,"m:x:bRd",{"modify:":"m","remove:":"x","remove-all":"b",recursive:"R"});for(let s of n){let r=e.abs(s),o=t.R?[...e.vfs.descend(r,e.who)].map(i=>i.node):[e.vfs.get(r,{who:e.who})];for(let i of o){if(!fe(e)&&i.u!==e.who.name)return e.err(`setfacl: ${s}: Operation not permitted
`),1;if(t.b){delete i.acl;continue}i.acl??={u:{},g:{}};for(let a of(t.m??t.x??"").split(",")){let[l,d,u]=a.split(":"),c=/^u/.test(l)?"u":/^g/.test(l)?"g":null;if(!c||!d||(c==="u"?!e.sh.users[d]:e.sh.users._groups[d]===void 0))return e.err(`setfacl: Option -${t.m?"m":"x"}: Invalid argument near character 1
`),2;t.x?delete i.acl[c][d]:i.acl[c][d]=/^\d$/.test(u)?+u:[...u??""].reduce((p,f)=>p+({r:4,w:2,x:1}[f]??0),0)}!Object.keys(i.acl.u).length&&!Object.keys(i.acl.g).length&&delete i.acl}e.vfs.changed("meta",r),e.sh.note("acl",r)}};$.getfacl=e=>{let t=n=>(n&4?"r":"-")+(n&2?"w":"-")+(n&1?"x":"-");for(let n of e.args.filter(s=>s[0]!=="-")){let s=e.vfs.get(e.abs(n),{who:e.who});e.out(`# file: ${n.replace(/^\//,"")}
# owner: ${s.u}
# group: ${s.g}
user::${t(s.mode>>6)}
${Object.entries(s.acl?.u??{}).map(([r,o])=>`user:${r}:${t(o)}
`).join("")}group::${t(s.mode>>3)}
${Object.entries(s.acl?.g??{}).map(([r,o])=>`group:${r}:${t(o)}
`).join("")}${s.acl?`mask::${t([...Object.values(s.acl.u),...Object.values(s.acl.g),s.mode>>3&7].reduce((r,o)=>r|o,0))}
`:""}other::${t(s.mode)}

`),e.sh.note("getfacl",e.abs(n))}};$.hostnamectl=e=>{let t=Ie(e),[n,s]=e.args;if(n==="set-hostname"||n==="hostname"&&s)return fe(e)?(t.host=s,e.sh.host=s,e.vfs.put("/etc/hostname",{data:s+`
`}),e.sh.note("hostname-set",s),0):(e.err(`Could not set static hostname: Interactive authentication required.
`),1);e.out(` Static hostname: ${e.sh.host}
       Icon name: computer-vm
         Chassis: vm
      Machine ID: 7c1f0e2b9a6d4c03
         Boot ID: 9c07d2a86f3e4b0c
  Virtualization: kvm
Operating System: Ubuntu 24.04.1 LTS
          Kernel: Linux 6.8.0-49-generic
    Architecture: x86-64
`)};$.timedatectl=e=>{let t=Ie(e),[n,s]=e.args;if(n==="set-timezone")return fe(e)?/^(Etc\/UTC|UTC|[A-Z][a-z]+\/[A-Z][A-Za-z_]+)$/.test(s??"")?(t.tz=s,e.vfs.put("/etc/timezone",{data:s+`
`}),0):(e.err(`Failed to set time zone: Invalid or not installed time zone '${s}'
`),1):(e.err(`Failed to set time zone: Interactive authentication required.
`),1);if(n==="list-timezones")return e.out(`Africa/Lagos
America/New_York
Asia/Kolkata
Asia/Tokyo
Australia/Sydney
Etc/UTC
Europe/Berlin
Europe/London
`),0;e.out(`               Local time: ${X("%a %F %T",e.sh.now())} UTC
           Universal time: ${X("%a %F %T",e.sh.now())} UTC
                 RTC time: ${X("%a %F %T",e.sh.now())}
                Time zone: ${t.tz??"Etc/UTC"} (UTC, +0000)
System clock synchronized: ${t.isActive("systemd-timesyncd.service")?"yes":"no"}
              NTP service: ${t.isActive("systemd-timesyncd.service")?"active":"inactive"}
          RTC in local TZ: no
`),e.sh.note("timedatectl")};$.nginx=e=>{let[t]=P(e,"tvTs:");if(t.v)return e.err(`nginx version: nginx/1.24.0 (Ubuntu)
`),0;if(!fe(e))return e.err(`nginx: [warn] the "user" directive makes sense only if the master process runs with super-user privileges, ignored in /etc/nginx/nginx.conf:1
nginx: [emerg] open() "/run/nginx.pid" failed (13: Permission denied)
nginx: configuration file /etc/nginx/nginx.conf test failed
`),1;let n=on(e.vfs);if(n.length)return e.err(n.join(`
`)+`
nginx: configuration file /etc/nginx/nginx.conf test failed
`),e.sh.note("nginx-test","bad"),1;e.err(`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
`),e.sh.note("nginx-test","ok")};function on(e){let t=[],n=["/etc/nginx/nginx.conf",...[...e.tryGet("/etc/nginx/sites-enabled")?.c?.keys()??[]].map(s=>"/etc/nginx/sites-enabled/"+s)];for(let s of n){let r=e.tryGet(s)?.data;if(r==null){t.push(`nginx: [emerg] open() "${s}" failed (2: No such file or directory) in /etc/nginx/nginx.conf:14`);continue}let o=0,i=r.split(`
`);for(let a=0;a<i.length;a++){let l=i[a].replace(/#.*/,"").trim();if(!l)continue;if(o+=(l.match(/\{/g)??[]).length-(l.match(/\}/g)??[]).length,!/[;{}]$/.test(l)){let u=i.slice(a+1).findIndex(p=>p.trim())+a+2,c=i[u-1]?.trim().split(/[\s;{]/)[0];t.push(c==="}"?`nginx: [emerg] unexpected "}" in ${s}:${u}`:`nginx: [emerg] invalid number of arguments in "${l.split(/\s/)[0]}" directive in ${s}:${u}`);break}let d=l.split(/[\s;{]/)[0];if(d!=="}"&&!/^(user|worker_processes|pid|events|worker_connections|http|include|access_log|error_log|server|listen|server_name|root|index|location|try_files|proxy_pass|proxy_set_header|return|gzip|ssl_\w+|client_max_body_size|add_header|sendfile|keepalive_timeout|autoindex)$/.test(d)){t.push(`nginx: [emerg] unknown directive "${d}" in ${s}:${a+1}`);break}}!t.length&&o>0&&t.push(`nginx: [emerg] unexpected end of file, expecting "}" in ${s}:${i.length}`)}return t}var J=(e,t)=>String(e).padStart(t),ie=(e,t)=>String(e).padEnd(t),cs={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},fs=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:X("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((n,s)=>n.pid-s.pid)},an=(e,t)=>e.start==="now"?X("%H:%M",t.sh.now()):e.start,ln={pid:["PID",e=>e.pid,1],ppid:["PPID",e=>e.ppid,1],user:["USER",e=>e.user],comm:["COMMAND",e=>e.name],cmd:["CMD",e=>e.cmd],args:["COMMAND",e=>e.cmd],cpu:["%CPU",e=>e.cpu.toFixed(1),1],mem:["%MEM",e=>e.mem.toFixed(1),1],rss:["RSS",e=>e.rss,1],vsz:["VSZ",e=>e.vsz,1],ni:["NI",e=>e.ni??0,1],stat:["STAT",e=>e.stat],state:["S",e=>e.stat[0]],tty:["TT",e=>e.tty],time:["TIME",e=>e.time],start:["START",(e,t)=>an(e,t)]};for(let[e,t]of Object.entries({"%cpu":"cpu",pcpu:"cpu","%mem":"mem",pmem:"mem",command:"args",ucmd:"comm",nice:"ni",s:"state",lstart:"start",etime:"time",uid:"user"}))ln[e]=ln[t];$.ps=e=>{let t=[],n=null,s=[];for(let m=0;m<e.args.length;m++){let b=e.args[m],w=/^-?([a-zA-Z]*)o(.*)$/.exec(b);w&&!b.startsWith("--")&&(b[0]==="-"||/^(ax|a|e)?o$/.test(b))?(t.push(...(w[2]||e.args[++m]||"").split(",")),/[eAx]/.test(w[1])&&s.push("-e")):b==="-C"?n=e.args[++m]:s.push(b)}if(t.length||n){let m=fs(e),b=s.some(y=>/^-?[a-z]*[eAx][a-z]*$/.test(y)&&!y.startsWith("--")),w=s.findIndex(y=>/^-?p$/.test(y)),v=/--sort[= ](-?)%?(\w+)/.exec(s.join(" "));if(n?m=m.filter(y=>n.split(",").includes(y.name)):w>=0?m=m.filter(y=>(s[w+1]??"").split(",").includes(String(y.pid))):s.includes("-u")?m=m.filter(y=>y.user===s[s.indexOf("-u")+1]):b||(m=m.filter(y=>y.tty==="pts/0")),v){let y={pcpu:"cpu",pmem:"mem"}[v[2]]??v[2];m=[...m].sort((A,L)=>(v[1]?-1:1)*(typeof A[y]=="number"?A[y]-L[y]:String(A[y]).localeCompare(String(L[y]))))}if(!t.length)return e.out(`    PID TTY          TIME CMD
`+m.map(y=>`${J(y.pid,7)} ${ie(y.tty,8)} 00:0${y.time} ${y.name}
`).join("")),m.length?0:1;let S=t.map(y=>{let[A,L]=y.split("="),I=ln[A.toLowerCase()];if(!I)throw new H(`error: unknown user-defined format specifier "${A}"

Usage:
 ps [options]`);return[L??(y.includes("=")?"":I[0]),I[1],I[2]]}),x=[S.map(y=>y[0]),...m.map(y=>S.map(A=>String(A[1](y,e))))],T=S.map((y,A)=>Math.max(...x.map(L=>L[A].length)));return S.every(y=>y[0]==="")&&x.shift(),e.out(x.map(y=>y.map((A,L)=>S[L][2]?J(A,T[L]):L===y.length-1?A:ie(A,T[L])).join(" ")+`
`).join("")),m.length?0:1}let r=e.args.join(" ").replace(/-/g,""),o=fs(e),i=/\bef|\be\b.*\bf\b|\beF/.test(r),a=/aux|ax|au\b/.test(r),l=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),d=o,u=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(r),c=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(c&&!a){let m=c[1]??c[2];if(!e.sh.users[m])return e.err(`error: user name does not exist
`),1;d=o.filter(b=>b.user===m)}if(u&&(d=o.filter(m=>u[1].split(",").includes(String(m.pid)))),l){let m={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[l[2]]??"pid";d=[...d].sort((b,w)=>(l[1]?-1:1)*(b[m]-w[m]))}let p=m=>e.tty&&!/ww/.test(r)?m.slice(0,Math.max(20,(e.term?.cols??80)-m.w)):m,f=e.tty?e.term?.cols??80:999,h=m=>(m.length>f?m.slice(0,f):m)+`
`,g=m=>{let[b,w]=m.split(":");return`00:${b.padStart(2,"0")}:${w}`};/f/.test(r)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),a?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+d.map(m=>h(`${ie(m.user.slice(0,8),8)} ${J(m.pid,7)} ${J(m.cpu.toFixed(1),4)} ${J(m.mem.toFixed(1),4)} ${J(m.vsz,6)} ${J(m.rss,5)} ${ie(m.tty,8)} ${ie(m.stat,4)} ${ie(an(m,e),7)} ${J(m.time,4)} ${m.cmd}`)).join("")):i||/\bf\b|ef/.test(r)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(i?d:d.filter(m=>m.tty==="pts/0"||u)).map(m=>h(`${ie(m.user.slice(0,8),8)} ${J(m.pid,7)} ${J(m.ppid,7)} ${J(Math.round(m.cpu),2)} ${ie(an(m,e),5)} ${ie(m.tty,8)} ${g(m.time)} ${m.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(r)||c||u?d:d.filter(m=>m.tty==="pts/0")).map(m=>h(`${J(m.pid,7)} ${ie(m.tty,8)} ${g(m.time)} ${m.name}`)).join(""))};$.pstree=e=>{let[t]=P(e,"pua"),n=e.sh.procs.list,s=(o,i,a,l)=>{e.out((l?"":i+(a?"└─":"├─"))+o.name+(t.p?`(${o.pid})`:"")+`
`);let d=n.filter(u=>u.ppid===o.pid&&u!==o);d.forEach((u,c)=>s(u,l?"":i+(a?"  ":"│ "),c===d.length-1))},r=n.find(o=>o.pid===1);r&&s(r,"",!0,!0)};$.top=async e=>{let[t]=P(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(pn(e,200))};function pn(e,t,n="cpu"){let s=[...e.sh.procs.list].sort((p,f)=>f[n]-p[n]||p.pid-f.pid),r=Math.min(99,s.reduce((p,f)=>p+f.cpu,0)/4),o=3907.5,i=1100+s.reduce((p,f)=>p+f.rss/1024,0)*.4,a=e.vfs?.sys?.perf?Mt.get(e):null,l=a?.m,d=p=>(p/1024).toFixed(1),u=a?.wa??.1,c=Math.min(r,100-u);return`top - ${X("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${a?a.l.map(p=>p.toFixed(2)).join(", "):`${(r/25).toFixed(2)}, 0.42, 0.31`}
Tasks: ${J(s.length,3)} total,   ${s.filter(p=>p.cpu>5).length||1} running, ${J(s.length-1,3)} sleeping,   ${s.filter(p=>p.stat[0]==="T").length} stopped,   ${s.filter(p=>p.stat[0]==="Z").length} zombie
%Cpu(s): ${J((c*.8).toFixed(1),4)} us, ${J((c*.2).toFixed(1),4)} sy,  0.0 ni, ${J(Math.max(0,100-c-u).toFixed(1),4)} id, ${J(u.toFixed(1),4)} wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${o} total,   ${l?d(l.free):(o-i-900).toFixed(1)} free,   ${l?d(l.used):i.toFixed(1)} used,    ${l?d(l.cache):"900.0"} buff/cache
MiB Swap:   2048.0 total,   ${l?d(2097148-l.sw):"2048.0"} free,      ${l?d(l.sw):"0.0"} used.   ${l?d(l.free+l.cache*.8):(o-i).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+s.slice(0,t).map(p=>`${J(p.pid,7)} ${ie(p.user.slice(0,8),8)} ${J(20+p.ni,3)} ${J(p.ni,3)} ${J(p.vsz,7)} ${J(p.rss,6)} ${J(Math.round(p.rss*.6),6)} ${p.cpu>5?"R":p.stat[0]} ${J(p.cpu.toFixed(1),5)} ${J(p.mem.toFixed(1),5)} ${J(p.time+".00",9)} ${p.name}
`).join("")}var Dt=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:cs[t]?cs[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));$.kill=e=>{let t=[...e.args],n=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(n=Dt(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(n=Dt(e,t[0].slice(1)),t=t.slice(1)),n==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let s=0;for(let r of t){let o=r;if(r[0]==="%"){let a=hn(e,r);if(!a){e.err(`bash: kill: ${r}: no such job
`),s=1;continue}if(!a.proc){a.killed=!0,a.interrupt();continue}o=a.proc.pid,n===18&&a.cont()}if(!/^\d+$/.test(String(o))){e.err(`bash: kill: ${r}: arguments must be process or job IDs
`),s=1;continue}if(+o==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),s=1;continue}let i=e.sh.procs.kill(+o,n,e.who);i!=="ok"?(e.err(`bash: kill: (${o}) - ${i==="ESRCH"?"No such process":"Operation not permitted"}
`),s=1):e.sh.note("killed",+o,n)}return s};var ms=(e,t,n)=>{try{new RegExp(t??"")}catch{throw new H(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(s=>(n.x?s.name===t:new RegExp(t).test(n.f?s.cmd:s.name))&&(!n.u||s.user===n.u))};$.pgrep=e=>{let[t,n]=P(e,"flaxu:c",{full:"f"});if(!n.length&&!t.u)throw new H("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let s=ms(e,n[0]??".",t);return t.c?e.out(s.length+`
`):e.out(s.map(r=>r.pid+(t.a?" "+r.cmd:t.l?" "+r.name:"")+`
`).join("")),+!s.length};$.pkill=e=>{let t=15,n=e.args.filter(a=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(a)?(t=Dt(e,a.slice(1)),!1):!0),[s,r]=P({...e,args:n},"fxu:",{full:"f"}),o=ms(e,r[0]??"^$",s),i=o.length?0:1;for(let a of o)e.sh.procs.kill(a.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${a.pid} failed: Operation not permitted
`),i=1):e.sh.note("killed",a.pid,t);return i};$.killall=e=>{let t=15,n=e.args.filter(o=>/^-/.test(o)?(t=Dt(e,o.slice(1)),!1):!0),s=e.sh.procs.list.filter(o=>o.name===n[0]);if(!s.length)return e.err(`${n[0]}: no process found
`),1;let r=0;for(let o of s)e.sh.procs.kill(o.pid,t,e.who)==="EPERM"?(e.err(`${n[0]}(${o.pid}): Operation not permitted
`),r=1):e.sh.note("killed",o.pid,t);return r};var hn=(e,t)=>{let n=e.sh.jobs.filter(r=>r!==e.io.job);if(!t||t==="%%"||t==="%+")return n.at(-1);if(t==="%-")return n.at(-2);let s=String(t).replace("%","");return n.find(r=>String(r.id)===s||r.cmd.startsWith(s))};$.jobs=e=>{let[t]=P(e,"lpr"),n=e.sh.jobs;n.forEach((s,r)=>e.out(t.p?(s.proc?.pid??"")+`
`:`[${s.id}]${r===n.length-1?"+":r===n.length-2?"-":" "} ${t.l?J(s.proc?.pid??"",5)+" ":" "}${ie({running:"Running",stopped:"Stopped",done:s.killed?"Terminated":"Done"}[s.state],24)}${s.cmd}${s.state==="running"?" &":""}
`)),e.sh.jobs=n.filter(s=>s.state!=="done")};$.bg=e=>{let t=hn(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};$.fg=async e=>{let t=hn(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let n=e.io.job,s=n&&{i:n.interrupt,s:n.stop};n&&(n.interrupt=()=>t.interrupt(),n.stop=()=>t.stop()),t.cont();let r=await Promise.race([t.done,t.stopP()]);return n&&(n.interrupt=s.i,n.stop=s.s),r.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(o=>o!==t),r.code)};$.wait=async e=>{for(let t of e.sh.jobs.filter(n=>n.state==="running"&&n!==e.io.job))for(;t.state==="running";)await e.wait(60)};$.nice=async e=>{let[t,n]=P({...e,args:e.args.map(s=>/^-\d+$/.test(s)?"-n"+s.slice(1):s)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!n.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(n,e.io)};$.renice=e=>{let t=e.args.filter(r=>r!=="-n"&&r!=="-p"),n=+t[0],s=e.sh.procs.get(t[1]);if(!s)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(s.user!==e.who.name||n<s.ni))return e.err(`renice: failed to set priority for ${s.pid} (process ID): ${s.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${s.pid} (process ID) old priority ${s.ni}, new priority ${n}
`),s.ni=n};$.nohup=async e=>{if(!e.args.length)throw new H(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:n=>e.vfs.write(t,n,e.who,{append:!0})})};$.time=async e=>{let t=performance.now(),n=e.args.length?await e.sh.invoke(e.args,e.io):0,s=(performance.now()-t)/1e3;return e.err(`
real	0m${s.toFixed(3)}s
user	0m${(s*.4).toFixed(3)}s
sys	0m${(s*.1).toFixed(3)}s
`),n};$.timeout=async e=>{let[,t]=P(e,"s:k:",{},{stopAtFirst:!0}),n=parseFloat(t[0])*1e3,s=e.sh.newJob(t.slice(1).join(" "));s.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:s})}catch(i){if(i instanceof Re)return 124;throw i}});let r=setTimeout(()=>s.interrupt(),n),o=await s.done;return clearTimeout(r),o.code};$.watch=async e=>{let[t,n]=P(e,"n:d",{},{stopAtFirst:!0}),s=+(t.n??2);for(;;){let r="";await e.sh.invoke(n,{...e.io,tty:!1,out:o=>r+=o,err:o=>r+=o}),e.term.clear(),e.out(`Every ${s.toFixed(1)}s: ${n.join(" ")}${J(e.sh.host+": "+X("%T",e.sh.now()),30)}

${r}`),await e.wait(s*1e3)}};$.free=e=>{let[t]=P(e,"hmgbs:"),n=t.h?s=>ce(s*1024).replace(/([KMG])$/,"$1i"):t.m?s=>Math.round(s/1024):t.g?s=>Math.round(s/1048576):s=>s;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(s=>J(n(s),12)).join("")}
Swap:   ${[2097148,0,2097148].map(s=>J(n(s),12)).join("")}
`)};$.du=e=>{let[t,n]=P(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),s=a=>t.b?a:t.h?ce(a):t.m?Math.ceil(a/1048576):Math.ceil(a/1024),r=new Set,o=0,i=0;for(let a of n.length?n:["."]){let l=e.abs(a);if(!e.vfs.exists(l)){e.err(`du: cannot access '${a}': No such file or directory
`),i=1;continue}let d=t.s?0:t.d!=null?+t.d:1/0,u=(c,p,f)=>{let h=e.vfs.get(c,{follow:!1}),g=h.t==="f"&&h.links>1&&(r.has(h)||!r.add(h))?0:h.t==="f"?t.b?e.vfs.size(h):Math.ceil(e.vfs.size(h)/4096)*4096:h.t==="l"?0:4096;if(h.t==="d")if(e.vfs.can(h,"r",e.who)&&e.vfs.can(h,"x",e.who))for(let[m]of e.vfs.list(c,e.who))g+=u(ee(m,c),p.replace(/\/$/,"")+"/"+m,f+1);else e.err(`du: cannot read directory '${p}': Permission denied
`),i=1;return f<=d&&(h.t==="d"||t.a||f===0)&&e.out(`${s(g)}	${p}
`),g};o+=u(l,a,0)}return t.c&&e.out(`${s(o)}	total
`),i};$.lscpu=e=>e.out(`Architecture:             x86_64
  CPU op-mode(s):         32-bit, 64-bit
  Address sizes:          46 bits physical, 48 bits virtual
  Byte Order:             Little Endian
CPU(s):                   4
  On-line CPU(s) list:    0-3
  Thread(s) per core:     2
  Core(s) per socket:     2
  Socket(s):              1
Caches (sum of all):      
  L1d:                    64 KiB (2 instances)
  L1i:                    64 KiB (2 instances)
  L2:                     2 MiB (2 instances)
  L3:                     32 MiB (1 instance)
`);$.who=e=>e.out(`${ie(e.sh.frames[0]?.user.name??e.who.name,8)} pts/0        ${X("%F",e.sh.now())} 09:14 (10.20.4.31)
ops      pts/1        ${X("%F",e.sh.now()-864e5)} 17:52 (10.20.4.8)
`);$.w=e=>{$.uptime(e),e.out(`USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
${ie(e.who.name,8)} pts/0    10.20.4.31       09:14    0.00s  0.04s  0.00s w
ops      pts/1    10.20.4.8        Tue17   15:22m 0.21s  0.18s -bash
`)};$.last=e=>e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)","reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].join(`
`)+`

wtmp begins Thu Oct  1 00:00:12 2026
`);async function mr(e,t,n){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let s=0;s<3;s++){if(await e.term.ask(n,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;s<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}$.sudo=async e=>{let[t,n]=P(e,"iu:lsknvEHbU:",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!n.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new H(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;let s=t.u??"root",r=e.vfs.exists("/etc/sudoers");if(r&&e.who.name!=="root")for(let f of Ot(e.vfs).errors)e.err(f+`
`);let o=n[0]&&(n[0].includes("/")?e.abs(n[0]):e.sh.find(n[0])?.path??"/usr/bin/"+n[0]),i=e.who.name==="root"?{np:!0}:r?t.i||t.s?rn(e.vfs,e.who,s,"/bin/bash",[]):n[0]&&!t.l?rn(e.vfs,e.who,s,o,n.slice(1)):It(e.vfs,e.who).length?{}:null:e.who.groups.includes("sudo")?{}:null,a=e.who.name==="root"||!r?!!i:It(e.vfs,e.who).length>0,l=f=>e.vfs.sys?.log("sudo",`${e.who.name.padStart(8)} : ${f}TTY=pts/0 ; PWD=${e.sh.cwd} ; USER=${s} ; COMMAND=${t.i||t.s?"/bin/bash":[o,...n.slice(1)].join(" ")}`,{fac:"authpriv",unit:"session-412.scope",pri:f?1:5});if(!i?.np&&!await mr(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(a&&!i)return l("command not allowed ; "),e.err(`Sorry, user ${e.who.name} is not allowed to execute '${[o??"/bin/bash",...n.slice(1)].join(" ")}' as ${s} on ${e.sh.host}.
`),e.sh.note("sudo-denied",e.who.name),1;if(!a)return l("user NOT in sudoers ; "),e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${t.U??e.who.name} may run the following commands on ${e.sh.host}:
${(e.who.name==="root"||!r?["    (ALL : ALL) ALL"]:It(e.vfs,t.U&&e.sh.users[t.U]?{name:t.U,...e.sh.users[t.U]}:e.who)).join(`
`)}
`),e.sh.note("sudo-list",t.U??e.who.name),0;let d=t.u??"root";if(!e.sh.users[d]||d==="_groups")return e.err(`sudo: unknown user ${d}
sudo: error initializing audit plugin sudoers_audit
`),1;if(l(""),t.i||t.s)return gs(e,d,t.i),0;if(["cd","export","alias","source"].includes(n[0]))return e.err(`sudo: ${n[0]}: command not found
${n[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let u=e.sh.user,c={...e.sh.vars};e.sh.user={name:d,...e.sh.users[d]},Object.assign(e.sh.vars,{USER:d,LOGNAME:d,SUDO_USER:u.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",n[0]);let p=e.sh.frames.length;try{return e.sh.find(n[0])?await e.sh.invoke(n,e.io):(e.err(`sudo: ${n[0]}: command not found
`),1)}finally{e.sh.frames.length===p&&(e.sh.user=u,e.sh.vars={...c,OLDPWD:e.sh.vars.OLDPWD})}};function gs(e,t,n=!0){let s=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),n||(e.sh.cwd=s)}),e.sh.note("became",t)}$.su=async e=>{let n=e.args.filter(r=>r!=="-"&&r!=="-l")[0]??"root";if(!e.sh.users[n]||n==="_groups")return e.err(`su: user ${n} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let r=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[n].password||e.sh.users[n].locked||r!==e.sh.users[n].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}let s=e.sh.users[n];if(s.expire!==void 0&&s.expire!==""&&s.expire!==null&&s.expire*864e5<e.sh.now())return e.err(`Your account has expired; please contact your system administrator.
su: User account has expired
`),1;if(/nologin|false/.test(s.shell??""))return e.out(`This account is currently not available.
`),1;gs(e,n,e.args.includes("-")||e.args.includes("-l"))};var Ze=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return t},bs=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),gr=e=>!e.some(t=>t===0||t>127&&t<160),Pt=e=>gr(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:Ze(e),bin:!0};async function ws(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}var dn=e=>ws(e,new CompressionStream("gzip")),un=async e=>{try{return await ws(e,new DecompressionStream("gzip"))}catch{return null}};function br(e){let t=[],n=new TextEncoder;for(let i of e){let a=new Uint8Array(512),l=(c,p,f)=>a.set(n.encode(c).slice(0,f),p),d=(c,p,f)=>l(c.toString(8).padStart(f-1,"0"),p,f),u=i.node.t==="f"?He(i.node):new Uint8Array;l(i.name,0,100),d(i.node.mode&4095,100,8),d(1e3,108,8),d(1e3,116,8),d(u.length,124,12),d(Math.floor(i.node.m/1e3),136,12),l("        ",148,8),l(i.node.t==="d"?"5":i.node.t==="l"?"2":"0",156,1),i.node.t==="l"&&l(i.node.target,157,100),l("ustar\x0000",257,8),l(i.node.u,265,32),l(i.node.g,297,32),l(a.reduce((c,p)=>c+p,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(a,u,new Uint8Array((512-u.length%512)%512))}t.push(new Uint8Array(1024));let s=t.reduce((i,a)=>i+a.length,0),r=new Uint8Array(s),o=0;for(let i of t)r.set(i,o),o+=i.length;return r}function wr(e){let t=new TextDecoder,n=[],s=0,r=(o,i)=>t.decode(e.slice(s+o,s+o+i)).replace(/\0.*$/s,"");if(r(257,5)!=="ustar")return null;for(;s+512<=e.length&&e[s];){let o=parseInt(r(124,12),8)||0;n.push({name:r(0,100),mode:parseInt(r(100,8),8),m:parseInt(r(136,12),8)*1e3,type:r(156,1),target:r(157,100),u:r(265,32),g:r(297,32),data:e.slice(s+512,s+512+o),size:o}),s+=512+Math.ceil(o/512)*512}return n}var mn=(e,t)=>{let n=e.abs(t);return e.vfs.read(n,e.who),e.vfs.get(n,{who:e.who})};$.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[n,s]=P({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!n.c&&!n.x&&!n.t)throw new H(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!n.f)throw new H(n.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let r=n.C?e.abs(n.C):e.sh.cwd,o=0;if(n.c){if(!s.length)throw new H(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let d=[],u=!1;for(let p of s){let f=ee(p,r);if(!e.vfs.tryGet(f,{who:e.who})){e.err(`tar: ${p}: Cannot stat: No such file or directory
`),o=2;continue}p[0]==="/"&&!u&&(e.err("tar: Removing leading `/' from member names\n"),u=!0);for(let h of e.vfs.descend(f,e.who)){let g=(p.replace(/\/+$/,"")+h.path.slice(f.length)).replace(/^\/+/,"");if(h.path===e.abs(n.f)){e.err(`tar: ${g}: file is the archive; not dumped
`);continue}if(!(n.X&&Z(h.path).match(new RegExp("^"+n.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if(h.node.t==="d"&&(g+="/"),h.node.t==="f"&&!e.vfs.can(h.node,"r",e.who)){e.err(`tar: ${g}: Cannot open: Permission denied
`),o=2;continue}d.push({name:g,node:h.node}),n.v&&e.out(g+`
`)}}}o&&e.err(`tar: Exiting with failure status due to previous errors
`);let c=br(d);return(n.z||/\.t?gz$/.test(n.f)&&n.z)&&(c=await dn(c)),e.vfs.write(e.abs(n.f),Ze(c),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n.f)),o||e.sh.note("tar-made"),o}let i;try{i=He(mn(e,n.f))}catch(d){if(!(d instanceof ge))throw d;return e.err(`tar: ${n.f}: Cannot open: ${d.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(n.f)),i[0]===31&&i[1]===139)i=await un(i);else if(n.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let a=i&&wr(i);if(!a)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let l=s.length?a.filter(d=>s.some(u=>d.name===u||d.name.startsWith(u.replace(/\/?$/,"/")))):a;for(let d of s)a.some(u=>u.name.replace(/\/$/,"")===d.replace(/\/$/,""))||(e.err(`tar: ${d}: Not found in archive
`),o=2);for(let d of l){if(n.t){e.out(n.v?`${We({t:d.type==="5"?"d":d.type==="2"?"l":"f",mode:d.mode})} ${d.u}/${d.g} ${J(d.size,9)} ${X("%F %H:%M",d.m)} ${d.name}
`:d.name+`
`);continue}n.v&&e.out(d.name+`
`);let u=ee(d.name,r);try{if(d.type==="5")e.vfs.mkdir(u,e.who,{parents:!0,mode:d.mode});else if(e.vfs.exists(ne(u))||e.vfs.mkdir(ne(u),e.who,{parents:!0}),d.type==="2")e.vfs.link(d.target,u,e.who);else{let c=Pt(d.data);e.vfs.write(u,c.data,e.who,{bin:c.bin,mode:d.mode,m:d.m})}}catch(c){if(!(c instanceof ge))throw c;e.err(`tar: ${d.name}: Cannot open: ${c.message}
`),o=2}}return o&&n.x&&e.err(`tar: Exiting with failure status due to previous errors
`),o};$.gzip=async e=>{let[t,n]=P(e,"dkcvflr123456789",{keep:"k",decompress:"d",stdout:"c",verbose:"v"}),s=t.d||e.name==="gunzip"||e.name==="zcat";if(!n.length){let o=e.stdin??"";if(s){let i=await un(bs(o));if(!i)return e.err(`
gzip: stdin: not in gzip format
`),1;e.out(Pt(i).data)}else e.out(Ze(await dn(new TextEncoder().encode(o))));return}let r=0;for(let o of n){let i;try{i=mn(e,o)}catch(l){if(!(l instanceof ge))throw l;e.err(`gzip: ${o}: ${l.message}
`),r=1;continue}if(i.t==="d"){e.err(`gzip: ${o} is a directory -- ignored
`),r=2;continue}let a=He(i);if(s){let l=await un(a);if(!l){e.err(`
gzip: ${o}: not in gzip format
`),r=1;continue}let d=Pt(l);if(t.c||e.name==="zcat"){e.out(d.data);continue}if(!/\.t?gz$/.test(o)){e.err(`gzip: ${o}: unknown suffix -- ignored
`),r=2;continue}e.vfs.write(e.abs(o.replace(/\.tgz$/,".tar").replace(/\.gz$/,"")),d.data,e.who,{bin:d.bin,mode:i.mode})}else{if(/\.gz$/.test(o)){e.err(`gzip: ${o} already has .gz suffix -- unchanged
`),r=2;continue}let l=await dn(a);if(t.c){e.out(Ze(l));continue}e.vfs.write(e.abs(o+".gz"),Ze(l),e.who,{bin:!0,mode:i.mode}),t.v&&e.err(`${o}:	${J((100-l.length/Math.max(1,a.length)*100).toFixed(1),5)}% -- replaced with ${o}.gz
`)}t.k||e.vfs.remove(e.abs(o),e.who)}return r};$.gunzip=$.gzip;$.zcat=$.gzip;var yr=Array.from({length:256},(e,t)=>{for(let n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),vr=e=>{let t=-1;for(let n of e)t=yr[(t^n)&255]^t>>>8;return~t>>>0};$.zip=e=>{let[t,n]=P(e,"rq9e",{recurse:"r"});if(n.length<2)return e.err(`zip error: Nothing to do!
`),12;let s=n[0];/\.zip$/.test(s)||(s+=".zip");let r=[];for(let l of n.slice(1)){let d=e.abs(l);if(!e.vfs.exists(d)){e.out(`	zip warning: name not matched: ${l}
`);continue}for(let u of e.vfs.descend(d,e.who)){if(u.depth&&!t.r)break;let c=l.replace(/\/$/,"")+u.path.slice(d.length);u.node.t==="d"?r.push([c+"/",new Uint8Array]):u.node.t==="f"&&(e.vfs.read(u.path,e.who),r.push([c,He(u.node)]))}}if(!r.length)return e.out(`
zip error: Nothing to do! (${s})
`),12;let o="",i="",a=(l,d)=>{let u="";for(let c=0;c<d;c++)u+=String.fromCharCode(l>>>8*c&255);return u};for(let[l,d]of r){let u=a(20,2)+a(0,2)+a(0,2)+a(18944,2)+a(23410,2)+a(vr(d),4)+a(d.length,4)+a(d.length,4)+a(l.length,2)+a(0,2),c=o.length;o+="PK"+u+l+Ze(d),i+="PK"+a(20,2)+u+a(0,2)+a(0,2)+a(0,2)+a(0,4)+a(c,4)+l,t.q||e.out(`  adding: ${l} (stored 0%)
`)}e.vfs.write(e.abs(s),o+i+"PK"+a(0,4)+a(r.length,2)+a(r.length,2)+a(i.length,4)+a(o.length,4)+a(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(s))};$.unzip=e=>{let[t,n]=P(e,"lqod:"),s=n[0];if(!s)throw new H("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(s))&&e.vfs.exists(e.abs(s+".zip"))&&(s+=".zip"),!e.vfs.exists(e.abs(s)))return e.err(`unzip:  cannot find or open ${s}, ${s}.zip or ${s}.ZIP.
`),9;let r=Ze(He(mn(e,s))),o=0,i=[],a=(d,u)=>{let c=0;for(let p=0;p<u;p++)c+=r.charCodeAt(o+d+p)*256**p;return c};for(;r.startsWith("PK",o);){let d=a(26,2),u=a(18,4),c=a(28,2);i.push([r.slice(o+30,o+30+d),r.slice(o+30+d+c,o+30+d+c+u)]),o+=30+d+c+u}if(!i.length)return e.err(`Archive:  ${s}
  End-of-central-directory signature not found.
`),9;if(e.out(`Archive:  ${s}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+i.map(([d,u])=>`${J(u.length,9)}  2026-11-18 09:16   ${d}
`).join("")+`---------                     -------
${J(i.reduce((d,u)=>d+u[1].length,0),9)}                     ${i.length} file${i.length>1?"s":""}
`),0;let l=t.d?e.abs(t.d):e.sh.cwd;for(let[d,u]of i){let c=ee(d,l);if(d.endsWith("/"))e.vfs.mkdir(c,e.who,{parents:!0}),t.q||e.out(`   creating: ${d}
`);else{e.vfs.exists(ne(c))||e.vfs.mkdir(ne(c),e.who,{parents:!0});let p=Pt(bs(u));e.vfs.write(c,p.data,e.who,{bin:p.bin}),t.q||e.out(` extracting: ${d}
`)}}};var ke={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};$.apt=async e=>{let[t,n]=P(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[s,...r]=n,o=e.who.name==="root",i=l=>!e.sh.missing.has(l)&&e.sh.cmds[l]&&e.vfs.exists("/usr/bin/"+l)||e.sh.installed?.has(l);if(!s)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(s)&&!o)return e.err(s==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;let a=async l=>{e.tty&&await e.wait(l)};if(s==="update"){let l="http://archive.ubuntu.test/ubuntu noble";for(let[d,u]of["Hit:1 "+l+" InRelease","Get:2 "+l+"-updates InRelease [126 kB]","Get:3 "+l+"-security InRelease [126 kB]","Get:4 "+l+"-updates/main amd64 Packages [1,024 kB]"].entries())e.out(u+`
`),await a(d?260:120);return e.out(`Fetched 1,276 kB in 1s (1,204 kB/s)
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
3 packages can be upgraded. Run 'apt list --upgradable' to see them.
`),e.sh.aptFresh=!0,e.sh.note("apt","update"),0}if(s==="install"||s==="remove"||s==="purge"){e.out(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`);for(let c of r)if(!ke[c])return e.err(`E: Unable to locate package ${c}
`),100;if(!r.length)return 0;let l=s!=="install",d=r.filter(c=>l?i(c):!i(c));for(let c of r)d.includes(c)||e.out(l?`Package '${c}' is not installed, so not removed
`:`${c} is already the newest version (${ke[c][0]}).
`);if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let u=d.reduce((c,p)=>c+ke[p][1],0);if(e.out(`The following ${l?"packages will be REMOVED":"NEW packages will be installed"}:
  ${d.join(" ")}
0 upgraded, ${l?0:d.length} newly installed, ${l?d.length:0} to remove and 3 not upgraded.
${l?"":`Need to get ${u} kB of archives.
`}After this operation, ${u*3} kB ${l?"disk space will be freed":"of additional disk space will be used"}.
`),!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let c of d){if(l){e.out(`Removing ${c} (${ke[c][0]}) ...
`),e.sh.missing.add(c),e.sh.installed?.delete(c),e.vfs.exists("/usr/bin/"+c)&&e.vfs.remove("/usr/bin/"+c,null);continue}e.out(`Get:1 http://archive.ubuntu.test/ubuntu noble/universe amd64 ${c} amd64 ${ke[c][0]} [${ke[c][1]} kB]
`),await a(380),e.out(`Selecting previously unselected package ${c}.
(Reading database ... 118432 files and directories currently installed.)
Preparing to unpack .../${c}_${ke[c][0]}_amd64.deb ...
Unpacking ${c} (${ke[c][0]}) ...
`),await a(320),e.out(`Setting up ${c} (${ke[c][0]}) ...
Processing triggers for man-db (2.12.0-4build2) ...
`),(e.sh.installed??=new Set).add(c),e.sh.missing.delete(c),e.vfs.put("/usr/bin/"+c,{data:xe,bin:!0,mode:493}),e.sh.note("apt","install",c)}return 0}if(s==="search"){let l=Object.entries(ke).filter(([d,u])=>(d+u[2]).toLowerCase().includes((r[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+l.map(([d,u])=>`${e.tty?q.grn+d+q.r:d}/noble ${u[0]} amd64${i(d)?" [installed]":""}
  ${u[2]}

`).join("")),e.sh.note("apt","search"),0}if(s==="show"){let l=ke[r[0]];return l?(e.out(`Package: ${r[0]}
Version: ${l[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${l[1]*3} kB
Download-Size: ${l[1]} kB
Description: ${l[2]}

`),0):(e.err(`N: Unable to locate package ${r[0]}
E: No packages found
`),100)}if(s==="list")return e.out(`Listing... Done
`+(t.U&&e.vfs.sys?.upg?.length===0?"":t.U?`curl/noble-updates 8.5.0-2.6 amd64 [upgradable from: 8.5.0-2.4]
openssl/noble-updates 3.0.13-1.5 amd64 [upgradable from: 3.0.13-1.4]
tzdata/noble-updates 2026c-0 all [upgradable from: 2026a-0]
`:Object.entries(ke).filter(([l])=>!t.I||i(l)).map(([l,d])=>`${l}/noble ${d[0]} amd64${i(l)?" [installed]":""}
`).join(""))),0;if(s==="upgrade"&&e.vfs.sys?.admin){let l=e.vfs.sys,d=l.upg??["curl","openssl","tzdata"];if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${d.length?`The following packages will be upgraded:
  ${d.join(" ")}
`:""}${d.length} upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),!d.length)return 0;if(!t.y&&!/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim()))return e.out(`Abort.
`),1;for(let u of d){e.out(`Unpacking ${u} ...
Setting up ${u} ...
`),await a(260);let c=e.vfs.tryGet("/var/log/dpkg.log");c&&(c.data+=`${X("%F %T",e.sh.now())} upgrade ${u}:amd64
`)}return l.upg=[],e.sh.note("apt","upgrade"),0}return s==="upgrade"?(e.out(`Reading package lists... Done
Calculating upgrade... Done
The following packages will be upgraded:
  curl openssl tzdata
3 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
`),0):(e.err(`E: Invalid operation ${s}
`),100)};$["apt-get"]=$.apt;$.dpkg=e=>{if(e.args[0]==="-l")e.out(`Desired=Unknown/Install/Remove/Purge/Hold
||/ Name       Version          Architecture Description
+++-==========-================-============-=================================
`+Object.entries(ke).filter(([t])=>e.vfs.exists("/usr/bin/"+t)).map(([t,n])=>`ii  ${ie(t,10)} ${ie(n[0],16)} amd64        ${n[2]}
`).join(""));else if(e.args[0]==="-S"){let t=Z(e.args[1]??"");e.out(`${ke[t]?t:"coreutils"}: /usr/bin/${t}
`)}else return e.err(`dpkg: error: need an action option
`),2};var xe="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",De=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);$.ip=e=>{let[t,n]=P(e,"brcs46",{brief:"b"}),s=e.sh.net.ip??"10.20.4.17",r=n[0]??"";if(/^a/.test(r))e.out(e.args.some(o=>/^-br/.test(o))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0             UP             ${s}/24 fe80::5054:ff:fe3a:91c4/64 
`:`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:3a:91:c4 brd ff:ff:ff:ff:ff:ff
    inet ${s}/24 brd ${s.replace(/\d+$/,"255")} scope global eth0
       valid_lft forever preferred_lft forever
`);else if(/^r/.test(r))e.out(`default via ${s.replace(/\d+$/,"1")} dev eth0 proto static 
${s.replace(/\d+$/,"0")}/24 dev eth0 proto kernel scope link src ${s} 
`);else if(/^l/.test(r))e.out(`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
`);else if(/^n/.test(r))e.out(`${s.replace(/\d+$/,"1")} dev eth0 lladdr 52:54:00:12:35:02 REACHABLE
`);else return e.err(`Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }
where  OBJECT := { address | link | route | neigh }
`),255};$.ping=async e=>{let[t,n]=P(e,"c:i:W:q4");if(!n[0])throw new H("ping: usage error: Destination address required",1);let s=De(e,n[0]);if(!s)return e.err(`ping: ${n[0]}: Name or service not known
`),2;let r=e.sh.net.up?.includes(s)||s.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(s);e.out(`PING ${n[0]} (${s}) 56(84) bytes of data.
`);let o=[],i=0,a=t.c?+t.c:1/0;try{for(;i<a;){if(i++,r){let l=s.startsWith("127")?.03:.3+Math.random()*.5;o.push(l),e.out(`64 bytes from ${n[0]===s?"":n[0]+" ("}${s}${n[0]===s?"":")"}: icmp_seq=${i} ttl=64 time=${l.toFixed(3)} ms
`)}i<a&&await e.wait(+(t.i??1)*1e3)}}catch(l){if(!(l instanceof Re))throw l}return e.out(`
--- ${n[0]} ping statistics ---
${i} packets transmitted, ${o.length} received, ${Math.round((1-o.length/i)*100)}% packet loss, time ${(i-1)*1e3}ms
`+(o.length?`rtt min/avg/max/mdev = ${Math.min(...o).toFixed(3)}/${(o.reduce((l,d)=>l+d,0)/o.length).toFixed(3)}/${Math.max(...o).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",n[0]),o.length?0:1};$.host=e=>{let t=De(e,e.args[0]??"");if(!t)return e.out(`Host ${e.args[0]} not found: 3(NXDOMAIN)
`),1;e.out(`${e.args[0]} has address ${t}
`)};$.nslookup=e=>{let t=De(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};$.dig=e=>{let t=e.args.includes("+short"),n=e.args.find(r=>!/^[+@-]/.test(r)&&!/^(A|MX|TXT|NS)$/.test(r))??"",s=De(e,n);if(t){s&&e.out(s+`
`);return}e.out(`
; <<>> DiG 9.18.28 <<>> ${n}
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: ${s?"NOERROR":"NXDOMAIN"}, id: 41822

;; QUESTION SECTION:
;${n}.			IN	A
${s?`
;; ANSWER SECTION:
${n}.		300	IN	A	${s}
`:""}
;; Query time: 2 msec
;; SERVER: 127.0.0.53#53(127.0.0.53) (UDP)

`)};$.ss=e=>{let t=e.args.join("").replace(/-/g,""),n=e.sh.net.listen??[],s=t.includes("p")&&e.who.name==="root",r=t.includes("u")===t.includes("t");if(t.includes("l"))e.out((r?ie("Netid",6):"")+ie("State",9)+"Recv-Q Send-Q Local Address:Port  Peer Address:Port "+(t.includes("p")?"Process":"")+`
`+n.filter(o=>t.includes("u")&&o.proto==="udp"||t.includes("t")&&o.proto==="tcp"||!/[tu]/.test(t)).map(o=>`${r?ie(o.proto,6):""}${ie(o.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${ie(o.proto==="udp"?0:128,6)} ${J(`${o.addr}:${o.port}`,18)}  ${J(o.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${s?`users:(("${o.name}",pid=${o.pid},fd=3))`:""}
`).join(""));else{let i=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(a=>e.sh.procs.get(a.pid))];e.out(ie("State",7)+"Recv-Q Send-Q "+J("Local Address:Port",22)+" "+J("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+i.map(a=>`ESTAB  0      0      ${J(a.local,22)} ${J(a.peer,22)}${s?` users:(("${a.name}",pid=${a.pid},fd=5))`:""}
`).join(""))}};$.traceroute=async e=>{let t=e.args.at(-1)??"",n=De(e,t);if(!n)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${n}), 30 hops max, 60 byte packets
`);let s=e.sh.net.ip??"10.20.4.17",r=s.replace(/\d+$/,"1"),o=n.replace(/\d+$/,"1")===r?[[t,n]]:[["_gateway",r],[t,n]];for(let i=0;i<o.length;i++)await e.wait(200),e.out(` ${i+1}  ${o[i][0]} (${o[i][1]})  ${(.3+i*.4).toFixed(3)} ms  ${(.31+i*.4).toFixed(3)} ms  ${(.29+i*.4).toFixed(3)} ms
`)};var cn=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let n=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!n)return{e:3};let[,s,r,,o]=n,i=De(e,r);if(!i)return{e:6,h:r};let a=+(n[3]??(s==="https"?443:80)),l=i==="127.0.0.1"&&e.sh.net.fwd?.[a],d=l?l.R.net??{}:e.sh.net,u=l?l.host:r,c=l?l.port:a,p=l||i==="127.0.0.1"||i===e.sh.net.ip;if(p&&!(d.listen??[]).some(m=>m.port===c&&m.proto!=="udp"))return{e:7,h:r,port:a};let f=`${s}://${u}${c===80||c===443?"":":"+c}${o||"/"}`,h=d.http?.[f]??(p?d.http?.[f.replace(u,"localhost")]:void 0),g=Object.keys(d.http??{}).some(m=>m.startsWith(f.slice(0,f.indexOf("/",8)+1))||p&&m.startsWith(f.replace(u,"localhost").slice(0,f.replace(u,"localhost").indexOf("/",8)+1)));return!h&&!g?{e:7,h:r,port:n[3]??(s==="https"?443:80)}:{h:r,path:o||"/",proto:s,status:h?.status??(h?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:X("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":h?.type??"text/html","Content-Length":(h?h.body:ps).length,Connection:"keep-alive",...h?.headers},body:h?h.body:ps,bin:h?.bin}},ps=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,fn={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",418:"I'm a teapot",500:"Internal Server Error"};$.curl=async e=>{let[t,n]=P(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!n.length)throw new H("curl: try 'curl --help' or 'curl --manual' for more information",2);let s=n[0],r=cn(e,s);for(let l=0;t.L&&r.headers?.Location&&l<5;l++)r=cn(e,r.headers.Location);if(r.e)return(!t.s||t.S)&&e.err(r.e===6?`curl: (6) Could not resolve host: ${r.h}
`:r.e===7?`curl: (7) Failed to connect to ${r.h} port ${r.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),r.e;e.sh.note("http",s,r.status);let o=`HTTP/1.1 ${r.status} ${fn[r.status]??""}
`+Object.entries(r.headers).map(([l,d])=>`${l}: ${d}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${De(e,r.h)}:80...
* Connected to ${r.h} (${De(e,r.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${r.path} HTTP/1.1
> Host: ${r.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+o.split(`
`).filter(Boolean).map(l=>"< "+l+`
`).join("")+`<
`),t.f&&r.status>=400)return e.err(`curl: (22) The requested URL returned error: ${r.status}
`),22;let i=t.O?Z(r.path.split("?")[0]):t.o,a=t.I?o:(t.i?o:"")+r.body;if(t.O&&!i)return e.err(`curl: Remote file name has no length!
`),23;if(i)e.vfs.write(e.abs(i),a,e.who,{bin:!!r.bin}),e.sh.note("wrote",e.abs(i)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${J(r.body.length,5)}  100 ${J(r.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(r.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(a)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,r.status).replace(/\\n/g,`
`))};$.wget=async e=>{let[t,n]=P(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!n.length)throw new H(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let s=/^\w+:/.test(n[0])?n[0]:"http://"+n[0],r=cn(e,s),o=a=>{t.q||e.err(a)};if(o(`--${X("%F %T",e.sh.now())}--  ${s}
`),r.e)return o(r.e===6?`Resolving ${r.h} (${r.h})... failed: Name or service not known.
wget: unable to resolve host address '${r.h}'
`:`Connecting to ${r.h}... failed: Connection refused.
`),4;if(e.sh.note("http",s,r.status),o(`Resolving ${r.h} (${r.h})... ${De(e,r.h)}
Connecting to ${r.h} (${r.h})|${De(e,r.h)}|:80... connected.
HTTP request sent, awaiting response... ${r.status} ${fn[r.status]}
`),r.status>=400)return o(`${X("%F %T",e.sh.now())} ERROR ${r.status}: ${fn[r.status]}.
`),8;let i=t.O??(Z(r.path.split("?")[0])||"index.html");if(i==="/"&&(i="index.html"),!t.O){let a=i;for(let l=1;e.vfs.exists(e.abs(i));l++)i=`${a}.${l}`}t.P&&(i=t.P+"/"+i),o(`Length: ${r.body.length} (${ce(r.body.length)}) [${r.headers["Content-Type"]}]
Saving to: '${i}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(i),r.body,e.who,{bin:!!r.bin}),e.sh.note("wrote",e.abs(i)),o(`${ie(i.slice(0,20),20)}100%[===================>] ${J(ce(r.body.length),7)}  --.-KB/s    in 0s

${X("%F %T",e.sh.now())} (42.1 MB/s) - '${i}' saved [${r.body.length}/${r.body.length}]

`)};$.nano=async e=>{let t=e.args.filter(s=>!/^[-+]/.test(s))[0];if(!e.term?.nano)return 1;let n=t&&e.abs(t);if(n&&e.vfs.tryGet(n,{who:e.who})?.t==="d")return e.err(`"${t}" is a directory
`),1;await e.term.nano(n,t,e)};$.vim=async e=>{let t=e.args.filter(n=>!/^[-+]/.test(n))[0];if(!e.term?.vim)return 1;await e.term.vim(t&&e.abs(t),t,e)};$.vi=$.vim;$.sl=async e=>{e.sh.note("egg","sl"),await e.term.train?.()};$.cowsay=e=>{let t=(e.args.join(" ")||e.stdin?.trim()||"Moo?").match(/.{1,38}(\s|$)|.{1,38}/g).map(s=>s.trim()),n=Math.max(...t.map(s=>s.length));e.out(` ${"_".repeat(n+2)}
${t.map((s,r)=>t.length===1?`< ${s.padEnd(n)} >`:`${r===0?"/":r===t.length-1?"\\":"|"} ${s.padEnd(n)} ${r===0?"\\":r===t.length-1?"/":"|"}`).join(`
`)}
 ${"-".repeat(n+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`),e.sh.note("egg","cowsay")};var hs=["There is no cloud. It is just someone else's computer.","To understand recursion, first understand recursion.",`It is not DNS.
There is no way it is DNS.
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],$r=0;$.fortune=e=>{e.out(hs[$r++%hs.length]+`
`),e.sh.note("egg","fortune")};$.cmatrix=async e=>{e.sh.note("egg","cmatrix"),await e.term.matrix?.()};$.make=e=>e.args.join(" ")==="me a sandwich"?(e.who.name==="root"?(e.out(`Okay.
`),e.sh.note("egg","sandwich")):e.out(`What? Make it yourself.
`),0):(e.err(e.args[0]?`make: *** No rule to make target '${e.args[0]}'.  Stop.
`:`make: *** No targets specified and no makefile found.  Stop.
`),2);$["xdg-open"]=e=>{let t=e.args[0];if(!t)throw new H("xdg-open: no file or URL given");let n=/^https?:/.test(t)?t:e.vfs.read(e.abs(t),e.who),s=/https?:\/\/\S+/.exec(n);if(!s)return e.err(`xdg-open: no application knows how to open this
`),4;e.sh.note("open-link",s[0])};$.ed=e=>(e.out(`?
`),e.err(`(ed: this is all it ever says. Try nano or vim.)
`),1);for(let e of["reboot","shutdown","poweroff","halt"])$[e]=t=>t.who.name!=="root"?(t.err(`${e}: Only root can do that. Try: sudo ${e}
`),1):(t.out(`The system is going down now!
...
Just kidding. Other people are working on this server.
To start this lab again, use Reset at the top.
`),0);$.emacs=e=>{e.out(`emacs is a great operating system. It just lacks a decent editor.
Try nano or vim.
`),e.sh.note("egg","emacs")};function gn(e,t=[],n){let s=new Set([...t,".","[",":"]);for(let r of Object.keys($))s.has(r)||n.has(r)&&!["echo","pwd","test","true","false","printf","kill"].includes(r)||e.put("/usr/bin/"+r,{data:xe+r,bin:!0,mode:r==="sudo"||r==="su"||r==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}var Ke=(e,t)=>String(e).padStart(t),we=(e,t)=>String(e).padEnd(t),Ve=e=>e.who.name==="root",kr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",bn=e=>Array.from({length:e},()=>kr[Math.floor(Math.random()*64)]).join(""),$n=(e,t)=>({name:t,...e.users[t]});async function gt(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),s=>s.charCodeAt(0)),n=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...n)).replace(/=+$/,"")}var Pe={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},xr=(e,t,n)=>{let[s]=Pe[e],r=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+bn(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+bn(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+bn(88),o=btoa(JSON.stringify({simulated:!0,type:e,blob:r,comment:t,lock:n?btoa("salt"+n):null}));return{pub:`${s} ${r} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${o.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},jt=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function Xe(e,t="/etc/ssh/sshd_config"){let n={},s={},r=[],o=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,i=l=>{let d=e.tryGet(l)?.data;if(d==null)return;let u=d.split(`
`);for(let c=0;c<u.length;c++){let p=u[c].replace(/(^|\s)#.*/,"").trim();if(!p)continue;let[f,...h]=p.split(/[\s=]+/),g=f.toLowerCase();if(!o.test(g)){r.push(`${l}: line ${c+1}: Bad configuration option: ${f}`);continue}if(g==="match")return;if(g==="include"){let m=h[0][0]==="/"?h[0]:"/etc/ssh/"+h[0],b=ne(m);for(let w of[...e.tryGet(b)?.c?.keys()??[]].sort())new RegExp("^"+Z(m).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(w)&&i(b+"/"+w);continue}if(!h.length){r.push(`${l}: line ${c+1}: ${f}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(g)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(h[0])){r.push(`${l} line ${c+1}: unsupported option "${h[0]}".`);continue}n[g]===void 0&&(n[g]=h.join(" "),s[g]=l)}};return i(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...n,_errors:r,_src:s}}$.sshd=e=>{let[t]=P(e,"tTDf:");if(!Ve(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let n=Xe(e.vfs);if(n._errors.length)return e.err(n._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${n._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(n).filter(s=>s[0]!=="_"&&!["subsystem","printmotd"].includes(s)).sort().map(s=>`${s} ${n[s]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var wn=(e,t)=>{let n=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===n.ip)return n.self??null;let s=Object.keys(n.remote??{}).find(r=>r===t||r.split(".")[0]===t||n.dns?.[r]===t);return s?n.remote[s]:null};function ys(e,t){let n=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,s={};if(!n)return s;let r=!0;for(let o of n.split(`
`)){let i=o.replace(/^\s*#.*/,"").trim();if(!i)continue;let[a,...l]=i.split(/[\s=]+/);if(a.toLowerCase()==="host"){r=l.some(d=>new RegExp("^"+d.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}r&&(s[a.toLowerCase()]??=l.join(" "))}return s}async function wt(e,t,n={}){let[s,r]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],o=ys(e,r),i=r;r=o.hostname??r,s??=n.l??o.user??e.who.name;let a=+(n.p??o.port??22),l=n.J??o.proxyjump,d=M=>n.v&&e.err("debug1: "+M+`
`),u=e.vfs,c=e.who.home,p=u.tryGet(c+"/.ssh/config");if(p&&p.mode&18)return e.err(`Bad owner or permissions on ${c}/.ssh/config
`),null;if(d("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(o).length&&d(`${c}/.ssh/config: Applying options for ${i}`),l){if(!wn(e,ys(e,l.split("@").pop()).hostname??l.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${l}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await wt(e,l,{...n,J:void 0,p:void 0,quiet:!0}))return null}let f=wn(e,r),h=e.sh.net.dns?.[r]??(r==="localhost"?"127.0.0.1":/^\d/.test(r)?r:f?f.net?.ip??"10.20.4.60":null);if(!f)return e.err(h?`ssh: connect to host ${r} port ${a}: Connection refused
`:`ssh: Could not resolve hostname ${r}: Name or service not known
`),null;if(f.via&&!l)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${r} port ${a}: Connection timed out
`),null;let g=f.sys??f.vfs.sys,m=g?.sshd??Xe(f.vfs);if(d(`Connecting to ${r} [${h}] port ${a}.`),+m.port!==a||g&&!g.isActive("ssh.service"))return e.err(`ssh: connect to host ${r} port ${a}: Connection refused
`),null;d("Connection established.");let b=(M,U=6)=>g?.log("sshd",M,{pid:g.spid=(g.spid??42100)+7,pri:U,fac:"authpriv",unit:"ssh.service"}),w=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,v=c+"/.ssh/known_hosts",S=a===22?r:`[${r}]:${a}`,x=(u.tryGet(v)?.data??"").split(`
`).find(M=>M.split(" ")[0].split(",").includes(S)),T=f.hostkey??btoa("hk"+f.host).replace(/=/g,"").slice(0,22)+"aQ7",y=f.fingerprint;if(x&&!x.includes(T))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${y}.
Please contact your system administrator.
Add correct host key in ${v} to get rid of this message.
Offending ED25519 key in ${v}:${u.get(v).data.split(`
`).indexOf(x)+1}
  remove with:
  ssh-keygen -f '${v}' -R '${S}'
Host key for ${S} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",r),null;if(!x){e.out(`The authenticity of host '${S} (${h})' can't be established.
ED25519 key fingerprint is ${y}.
This key is not known by any other names.
`);let M=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(M.trim()!=="yes"&&M.trim()!==y)return e.err(`Host key verification failed.
`),null;u.exists(ne(v))||u.mkdir(ne(v),e.who,{mode:448}),u.write(v,`${S} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${T}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${S}' (ED25519) to the list of known hosts.
`)}let A=f.users[s],L=m.allowusers?m.allowusers.split(/\s+/).some(M=>M.split("@")[0]===s||M.includes("*")&&new RegExp("^"+M.replace(/\*/g,".*")+"$").test(s)):m.allowgroups?m.allowgroups.split(/\s+/).some(M=>A?.groups?.includes(M)):!0,I=A&&A.expire!==""&&A.expire!=null&&A.expire*864e5<e.sh.now(),E=A&&L&&!I&&!(s==="root"&&m.permitrootlogin==="no");A&&!L&&b(`User ${s} ${w.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),I&&b(`pam_unix(sshd:account): account ${s} has expired (account expired)`,4);let F=["publickey",...m.passwordauthentication==="yes"?["password"]:[]].filter(M=>M!=="publickey"||m.pubkeyauthentication==="yes");d("Authentications that can continue: "+F.join(","));let k=M=>(b(`Accepted ${M} for ${s} ${w} ssh2`),b(`pam_unix(sshd:session): session opened for user ${s}(uid=${A.uid}) by ${s}(uid=0)`),n.quiet||e.sh.note("ssh-auth",M.split(":")[0]==="password"?"password":"publickey"),{R:f,u:s,h:i,how:M,forced:k.forced});if(F.includes("publickey")&&!n.nokeys){let M=[],U=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let N of U)M.push({k:N,label:N.comment,agent:!0});let _=n.i?[e.abs(n.i)]:o.identityfile?[ee(o.identityfile.replace(/^~/,c),c)]:["id_rsa","id_ecdsa","id_ed25519"].map(N=>`${c}/.ssh/${N}`);for(let N of _){let K=u.tryGet(N,{who:e.who});if(!K){n.i&&e.err(`Warning: Identity file ${n.i} not accessible: No such file or directory.
`);continue}if(K.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${K.mode.toString(8).padStart(4,"0")} for '${N}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${N}": bad permissions
`),e.sh.note("key-open",N);continue}let V=jt(K.data);if(!V){e.err(`Load key "${N}": error in libcrypto
`);continue}M.some(R=>R.k.blob===V.blob)||M.push({k:V,label:N})}for(let{k:N,label:K,agent:V}of M){if(d(`Offering public key: ${K} ${Pe[N.type][2]} ${await gt(N.blob)}${V?" agent":""}`),!A)continue;let R=f.vfs.tryGet(A.home+"/.ssh/authorized_keys"),j=R?.data.split(`
`).find(G=>G.includes(N.blob)&&G.trim()[0]!=="#");if(!j)continue;let W=[[A.home,f.vfs.tryGet(A.home)],[A.home+"/.ssh",f.vfs.tryGet(A.home+"/.ssh")],[A.home+"/.ssh/authorized_keys",R]].find(([,G])=>G&&(G.mode&18||G.u!==s&&G.u!=="root"));if(W&&m.strictmodes!=="no"){b(`Authentication refused: bad ownership or modes for ${W[1].t==="d"?"directory":"file"} ${W[0]}`,4);continue}if(!E)continue;if(d(`Server accepts key: ${K}`),N.lock&&!V){let G=!1;for(let B=0;B<3&&!G;B++){let z=await e.term.ask(`Enter passphrase for key '${K}': `,{secret:!0});G=btoa("salt"+z)===N.lock}if(!G)continue}let O=/(?:^|,|\s)command="([^"]*)"/.exec(j.split(N.blob)[0]);k.forced=O?.[1];let D=/from="([^"]*)"/.exec(j.split(N.blob)[0]);if(D&&!D[1].split(",").some(G=>new RegExp("^"+G.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){b(`Authentication tried for ${s} with correct key but not from a permitted host`,4),k.forced=void 0;continue}return k(`publickey: ${Pe[N.type][2]} ${await gt(N.blob)}`.replace("publickey:","publickey"))}}if(F.includes("password")&&!n.batch)for(let M=0;M<3;M++){let U=await e.term.ask(`${s}@${r}'s password: `,{secret:!0});if(E&&!A.locked&&A.password&&U===A.password&&!(s==="root"&&m.permitrootlogin!=="yes"))return k("password");b(`Failed password for ${A?"":"invalid user "}${s} ${w} ssh2`,4),M<2&&e.err(`Permission denied, please try again.
`)}else b(`Connection closed by ${A?"authenticating":"invalid"} user ${s} ${e.sh.net.ip} [preauth]`,4);return e.err(`${s}@${r}: Permission denied (${F.join(",")||"none"}).
`),e.sh.note("ssh-denied",F.join(",")),null}var vs=(e,t)=>{let n=e.sh.users,s=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...n,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:n,net:s,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};$.ssh=async e=>{let[t,n]=P(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!n[0])throw new H("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let s=await wt(e,n[0],t);if(!s)return 255;let r=[];if(t.L){let i=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!i)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let a=e.sh.net,l=+i[2];if(a.listen.some(d=>d.port===l)){if(e.err(`bind [127.0.0.1]:${l}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${l}
Could not request local forwarding.
`),t.N)return 255}else{let d={proto:"tcp",addr:"127.0.0.1",port:l,name:"ssh",pid:e.sh.procs.next++};a.listen.push(d),(a.fwd??={})[l]={R:s.R,host:i[3],port:+i[4]},r.push(()=>{a.listen=a.listen.filter(u=>u!==d),delete a.fwd[l]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||n.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{r.forEach(i=>i())}let o=s.forced??n.slice(1).join(" ");if(o){vs(e,s);let i=e.sh.frames.at(-1);try{return s.forced&&e.sh.note("ssh-forced",s.forced),await e.sh.exec(nt(o),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),r.forEach(a=>a()),e.sh.note("ssh-ran",s.h)}}vs(e,s),e.sh.frames.at(-1).undo=r,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${s.R.vfs.tryGet("/etc/motd")?.data,""}Last login: Tue Nov 17 18:02:11 2026 from 10.20.4.8
`),e.sh.note("ssh",s.h)};$.scp=async e=>{let[t,n]=P(e,"rP:i:qpJ:");if(n.length<2)throw new H("usage: scp [-r] [-i identity_file] [-P port] source ... target");let s=/^([^/:]+):(.*)$/,r=n.at(-1),o=s.exec(r),i=n.slice(0,-1),a=s.exec(i[0]);if(!a==!o)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let l=await wt(e,(a??o)[1],{i:t.i,p:t.P,J:t.J});if(!l)return 255;let d=$n(l.R,l.u),u=p=>ee((p||".").replace(/^~\/?/,""),d.home),c=0;for(let p of i){let f=a?{v:l.R.vfs,w:d,p:u(s.exec(p)?.[2]??p)}:{v:e.vfs,w:e.who,p:e.abs(p)},h=a?{v:e.vfs,w:e.who,p:e.abs(r)}:{v:l.R.vfs,w:d,p:u(o[2])};try{let g=f.v.get(f.p,{who:f.w});if(g.t==="d"){if(!t.r){e.err(`scp: local "${p}" is not a regular file
`),c=1;continue}let b=h.p;h.v.exists(b)&&(b=ee(Z(f.p),b));for(let w of f.v.descend(f.p,f.w)){let v=b+w.path.slice(f.p.length);w.node.t==="d"?h.v.mkdir(v,h.w,{parents:!0}):w.node.t==="f"&&(h.v.write(v,f.v.read(w.path,f.w),h.w,{bin:w.node.bin}),e.out(`${we(Z(v),45)} 100% ${Ke(f.v.size(w.node),6)}     1.1MB/s   00:00    
`))}a?e.sh.note("wrote",b):e.sh.note("scp-up",b);continue}f.v.read(f.p,f.w);let m=h.p;h.v.tryGet(m)?.t==="d"&&(m=ee(Z(f.p),m)),h.v.write(m,g.data,h.w,{bin:g.bin}),a?e.sh.note("wrote",m):e.sh.note("scp-up",m),e.out(`${we(Z(f.p),45)} 100% ${Ke(f.v.size(g),6)}     1.1MB/s   00:00    
`)}catch(g){if(!(g instanceof ge))throw g;e.err(`scp: ${s.exec(p)?.[2]??p}: ${g.message}
`),c=1}}return c};$["ssh-keygen"]=async e=>{let[t,n]=P(e,"t:b:C:f:N:lyR:pqE:F:"),s=e.who.home+"/.ssh";if(t.R){let f=t.f?e.abs(t.f):s+"/known_hosts",h=e.vfs.tryGet(f),g=h?.data.split(`
`)??[];return g.some(m=>m.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(f+".old",h.data,e.who),e.vfs.write(f,g.filter(m=>!m.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${g.findIndex(m=>m.startsWith(t.R))+1}
${f} updated.
Original contents retained as ${f}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${f}
`),1)}if(t.F){let f=(e.vfs.tryGet(s+"/known_hosts")?.data??"").split(`
`).filter(h=>h.split(" ")[0].split(",").includes(t.F));return e.out(f.map(h=>`# Host ${t.F} found
${h}
`).join("")),+!f.length}if(t.l){let f=e.abs(t.f??s+"/id_ed25519.pub");if(!e.vfs.exists(f))return e.err(`ssh-keygen: ${t.f??f}: No such file or directory
`),255;e.vfs.exists(f+".pub")&&(f+=".pub");for(let h of e.vfs.read(f,e.who).split(`
`).filter(g=>g.trim()&&g[0]!=="#")){let g=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(h);if(!g)continue;let m=Object.values(Pe).find(b=>b[0]===g[1]);e.out(`${m?.[3]??256} ${await gt(g[2])} ${g[3]||"no comment"} (${m?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",f),0}if(t.y){let f=jt(e.vfs.read(e.abs(t.f??s+"/id_ed25519"),e.who));return f?(e.out(`${Pe[f.type][0]} ${f.blob} ${f.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let r=async()=>{for(;;){let f=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(f&&f.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(f===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return f;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let f=e.abs(t.f??s+"/id_ed25519"),h=jt(e.vfs.read(f,e.who));if(!h)return e.err(`Failed to load key: invalid format
`),255;if(h.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==h.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let g=t.N??await r();h.lock=g?btoa("salt"+g):null;let m=btoa(JSON.stringify(h));return e.vfs.write(f,`-----BEGIN OPENSSH PRIVATE KEY-----
${m.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",g?"set":"none"),0}let o=t.t??"ed25519";if(!Pe[o])return e.err(`unknown key type ${o}
`),255;let i=Pe[o],a=o==="rsa"?+(t.b??3072):i[3];if(o==="rsa"&&a<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${o} key pair.
`);let l=t.f;if(l||(l=(await e.term.ask(`Enter file in which to save the key (${s}/${i[1]}): `)).trim()||`${s}/${i[1]}`),l=e.abs(l.replace(/^~/,e.who.home)),e.vfs.exists(l)&&(e.out(`${l} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(ne(l))){if(ne(l)!==s)return e.err(`Saving key "${l}" failed: No such file or directory
`),1;e.vfs.mkdir(s,e.who,{mode:448}),e.out(`Created directory '${s}'.
`)}let d=t.N??await r(),u=xr(o,t.C??`${e.who.name}@${e.sh.host}`,d);e.vfs.write(l,u.priv,e.who,{mode:384}),e.vfs.write(l+".pub",u.pub,e.who,{mode:420});let c=await gt(u.pub.split(" ")[1]),p=()=>{let f=Array.from({length:9},()=>Array(17).fill(" ")),h=8,g=4;for(let m of c.slice(7)){let b=m.charCodeAt(0);for(let w of[b&3,b>>2&3]){h=Math.max(0,Math.min(16,h+(w&1?1:-1))),g=Math.max(0,Math.min(8,g+(w&2?1:-1)));let v=" .o+=*BOX@%&#/^".indexOf(f[g][h]);f[g][h]=" .o+=*BOX@%&#/^"[Math.min(14,v+1)]}}return f[4][8]="S",f[g][h]="E",`+--[${`${i[2]} ${a}`}]--+
`.replace(/^\+--(.*)--\+$/m,(m,b)=>"+"+b.padStart(9+Math.ceil(b.length/2),"-").padEnd(17,"-")+"+")+f.map(m=>`|${m.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${l}
Your public key has been saved in ${l}.pub
The key fingerprint is:
${c} ${u.pub.trim().split(" ")[2]}
The key's randomart image is:
${p()}`),e.sh.note("keygen",o),d&&e.sh.note("key-passphrase","set")};$["ssh-copy-id"]=async e=>{let[t,n]=P(e,"i:p:f"),s=n[0];if(!s)throw new H("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let r=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(c=>`${e.who.home}/.ssh/${c}.pub`).find(c=>e.vfs.exists(c));if(r&&!r.endsWith(".pub")&&(r+=".pub"),!r||!e.vfs.exists(r))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let o=e.vfs.read(r,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${r}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let i=await wt(e,s,{p:t.p});if(!i)return 1;let a=$n(i.R,i.u),l=i.R.vfs,d=a.home+"/.ssh/authorized_keys";if(l.tryGet(d)?.data.includes(o.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;l.exists(a.home+"/.ssh")||l.put(a.home+"/.ssh",{type:"d",owner:i.u,group:a.group,mode:448,mtime:e.sh.now()});let u=l.tryGet(d);u?u.data+=(u.data.endsWith(`
`)||!u.data?"":`
`)+o:l.put(d,{data:o,owner:i.u,group:a.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${s}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",i.h)};$["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};$["ssh-add"]=async e=>{let[t,n]=P(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let s=e.sh.agent??=[];if(t.D)return s.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!s.length)return e.out(`The agent has no identities.
`),1;for(let o of s)e.out(t.L?`${Pe[o.type][0]} ${o.blob} ${o.comment}
`:`${Pe[o.type][3]} ${await gt(o.blob)} ${o.comment} (${Pe[o.type][2]})
`);return 0}let r=n.length?n.map(o=>e.abs(o)):["id_rsa","id_ed25519"].map(o=>`${e.who.home}/.ssh/${o}`).filter(o=>e.vfs.exists(o));for(let o of r){let i=e.vfs.get(o,{who:e.who});if(i.mode&63)return e.err(`Permissions ${i.mode.toString(8).padStart(4,"0")} for '${o}' are too open.
`),1;let a=jt(e.vfs.read(o,e.who));if(!a)return e.err(`Error loading key "${o}": invalid format
`),1;if(a.lock){let l=await e.term.ask(`Enter passphrase for ${o}: `,{secret:!0});for(;btoa("salt"+l)!==a.lock;){if(!l)return 1;l=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}s.some(l=>l.blob===a.blob)||s.push(a),e.err(`Identity added: ${o} (${a.comment})
`),e.sh.note("agent-key",a.comment)}};$["ssh-keyscan"]=e=>{let[,t]=P(e,"t:p:H");for(let n of t){let s=wn(e,n);s&&(e.err(`# ${n}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${s.hostkey??btoa("hk"+s.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};$.rsync=async e=>{let[t,n]=P(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(n.length<2)throw new H(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let s=/^([^/:]+):(.*)$/,r=n.at(-1),o=s.exec(r),i=s.exec(n[0]);if(i&&o)return e.err(`The source and destination cannot both be remote.
`),1;let a=null;if(i||o){let x=(t.e??"").split(/\s+/),T=y=>{let A=x.indexOf(y);return A>0?x[A+1]:void 0};if(a=await wt(e,(i??o)[1],{i:T("-i"),p:T("-p")}),!a)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let l={v:e.vfs,w:e.who,p:x=>e.abs(x)},d=a&&{v:a.R.vfs,w:$n(a.R,a.u),p:x=>ee((x||".").replace(/^~\/?/,""),a.R.users[a.u].home)},u=i?d:l,c=o?d:l,p=[].concat(t.E??[]).map(x=>new RegExp("(^|/)"+x.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),f=[],h=[],g=0,m=0,b=0,w=0,v=c.p(o?o[2]:r),S=new Set;if(!t.r&&!t.a)for(let x of n.slice(0,-1)){let T=u.p(i?s.exec(x)[2]:x);if(u.v.tryGet(T)?.t==="d")return e.out(`skipping directory ${x}
`),0}try{if(!c.v.exists(v)&&!t.n){if(!c.v.exists(ne(v)))return e.err(`rsync: [Receiver] mkdir "${v}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;c.v.mkdir(v,c.w),f.push(`created directory ${v}`)}for(let x of n.slice(0,-1)){let T=i?s.exec(x)[2]:x,y=u.p(T),A=u.v.get(y,{who:u.w}),L=A.t==="d"&&!/\/$/.test(T)?v+"/"+Z(y):A.t==="d"?v:v+"/"+Z(y);for(let I of[...u.v.descend(y,u.w)]){let E=I.path.slice(y.length).replace(/^\//,""),F=(L===v?"":Z(y)+(E?"/":""))+E;if(p.some(_=>_.test(F)))continue;let k=L+(E?"/"+E:"");S.add(k);let M=c.v.tryGet(k,{follow:!1});if(I.node.t==="d"){if(!M&&(f.push((F||".")+"/"),!t.n&&(c.v.mkdir(k,c.w,{parents:!0,mode:I.node.mode}),t.a&&c.w.name==="root"))){let _=c.v.get(k);_.u=I.node.u,_.g=I.node.g}continue}if(b+=u.v.size(I.node),I.node.t==="l"){M||(f.push(`${F} -> ${I.node.target}`),t.n||c.v.link(I.node.target,k,c.w));continue}if(M&&M.data===I.node.data&&(!t.a||Math.abs(M.m-I.node.m)<1e3))continue;if(t.K&&!M){let _=c.v.tryGet(ee([].concat(t.K)[0],v)+k.slice(v.length));if(_&&_.t==="f"&&_.data===I.node.data&&Math.abs(_.m-I.node.m)<1e3){t.n||c.v.link(ee([].concat(t.K)[0],v)+k.slice(v.length),k,c.w,{hard:!0}),g++;continue}}let U;try{U=u.v.read(I.path,u.w)}catch{e.err(`rsync: [sender] send_files failed to open "${I.path}": Permission denied (13)
`),w=23;continue}if(f.push(F),m+=u.v.size(I.node),!t.n){let _=c.v.write(k,U,c.w,{bin:I.node.bin,m:t.a?I.node.m:void 0});t.a&&(_.mode=I.node.mode,c.w.name==="root"&&(_.u=I.node.u,_.g=I.node.g))}}}if(t.X){let x=T=>{for(let[y,A]of[...c.v.tryGet(T)?.c??[]]){let L=T+"/"+y;if(S.has(L)){A.t==="d"&&x(L);continue}p.some(I=>I.test(L.slice(v.length+1)))||(h.push(`deleting ${L.slice(v.length+1)}${A.t==="d"?"/":""}`),t.n||c.v.remove(L,c.w,{recursive:!0}))}};for(let T of n.slice(0,-1)){let y=i?s.exec(T)[2]:T;x(/\/$/.test(y)?v:v+"/"+Z(u.p(y)))}}}catch(x){if(!(x instanceof ge))throw x;return e.err(`rsync: ${x.path?`[Receiver] "${x.path}" `:""}failed: ${x.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...h,...f].map(x=>x+`
`).join("")}
sent ${(m+412).toLocaleString("en")} bytes  received ${38+f.length*19} bytes  ${((m+900)/1.5).toFixed(2)} bytes/sec
total size is ${b.toLocaleString("en")}  speedup is ${(b/(m+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),g&&e.sh.note("rsync-linked",g),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${r}`),w};var Sr=1048576,je=e=>e.vfs.sys,ks=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),Ye=(e,t)=>{let n=t.replace(/^\/dev\//,""),s=(e.lvm?.lv??[]).find(r=>`${r.vg}/${r.name}`===n||`mapper/${r.vg}-${r.name}`===n||/^UUID=/.test(t)&&r.uuid&&r.uuid===t.slice(5).replace(/"/g,""));return s?(s.id=`${s.vg}/${s.name}`,s):ks(e).find(r=>r.name===n||/^UUID=/.test(t)&&r.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&r.label===t.slice(6))??e.disks.find(r=>r.name===n)},xs=e=>e.id??e.name,Ut=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,mt=(e,t)=>e.mounts.filter(n=>n.dev===xs(t)).map(n=>n.at),_t=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((r,o)=>{n[o]=Math.max(n[o]??0,String(r).length)})),e.map(s=>s.map((r,o)=>t.includes(o)?Ke(r,n[o]):o===s.length-1?r:we(r,n[o])).join(" ")+`
`).join("")},yn=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>$s(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>$s(e,t))],$s=(e,t)=>{let n=Ye(e,t.dev),s=n.fskb??n.kb;return["/dev/"+Ut(n),n.fs,s,Math.min(s,(n.used??0)+e.usage(t.at)),t.at]};$.df=e=>{let[t,n]=P(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),s=je(e),r=yn(s).filter(i=>i[1]!==t.x);if(n.length&&(r=n.flatMap(i=>{let a=e.abs(i);return e.vfs.exists(a)?[yn(s).filter(l=>a===l[4]||a.startsWith(l[4]==="/"?"/":l[4]+"/")).sort((l,d)=>d[4].length-l[4].length)[0]]:(e.err(`df: ${i}: No such file or directory
`),[])})),!r.length)return 1;let o=i=>t.h?ce(i*1024):i;if(t.i)return e.out(_t([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...r.map(([i,,a,l,d])=>{let u=Math.round(a/16),c=s.inodes?.[d]??Math.round(l/a*u*.12);return[i,u,c,u-c,Math.ceil(c/u*100)+"%",d]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(_t([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...r.map(([i,a,l,d,u])=>[i,...t.T?[a]:[],o(l),o(d),o(l-d),Math.ceil(d/l*100)+"%",u])],t.T?[2,3,4,5]:[1,2,3,4]))};$.lsblk=e=>{let[t]=P(e,"fpao:",{fs:"f"}),n=je(e),s=[];for(let i of n.disks){s.push([i,"disk",""]);let a=(l,d)=>{let u=n.lvm?.pv.find(p=>p.dev===l.name)?.vg,c=(n.lvm?.lv??[]).filter(p=>p.vg===u&&u);c.forEach((p,f)=>s.push([{...p,id:`${p.vg}/${p.name}`,name:`${p.vg}-${p.name}`},"lvm",d+(f===c.length-1?"└─":"├─")]))};i.parts.length||a(i,""),i.parts.forEach((l,d)=>{s.push([l,"part",d===i.parts.length-1?"└─":"├─"]),a(l,d===i.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${we("NAME",7)} FSTYPE FSVER LABEL     ${we("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+s.map(([a,,l])=>{let d=mt(n,a)[0],u=d&&yn(n).find(c=>c[4]===d);return`${we(l+a.name,7)} ${we(a.fs??"",6)} ${we(a.fs==="ext4"?"1.0":"",5)} ${we(a.label??"",9)} ${we(a.uuid??"",38)} ${Ke(u?ce((u[2]-u[3])*1024):"",7)} ${Ke(u?Math.ceil(u[3]/u[2]*100)+"%":"",6)} ${d??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let r=252,o=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+s.map(([i,a,l])=>{a==="disk"&&(o=0);let d=Math.max(7,...s.map(([u,,c])=>(c+u.name).length));return a==="lvm"?`${we(l+i.name,d)} 253:${we((n.lvm?.lv??[]).findIndex(u=>u.name===i.name.split("-").pop()),4)} 0 ${Ke(i.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${mt(n,i)[0]??""}
`:`${we(l+i.name,d)} ${r}:${we(a==="disk"?n.disks.indexOf(i)*16:n.disks.findIndex(u=>u.parts.includes(i))*16+ +/\d+$/.exec(i.name)[0]+0*o++,4)} 0 ${Ke(i.size,5)}  0 ${a} ${mt(n,i)[0]??""}
`}).join(""))};$.blkid=e=>{let t=je(e),n=e.args.find(s=>s[0]!=="-");if(!Ve(e)&&!n)return 2;for(let s of[...ks(t),...t.lvm?.lv??[]].filter(r=>r.fs&&(!n||"/dev/"+r.name===n||`/dev/${r.vg}/${r.name}`===n||"/dev/"+Ut(r)===n)))e.out(`/dev/${Ut(s)}: ${s.label?`LABEL="${s.label}" `:""}UUID="${s.uuid}" BLOCK_SIZE="4096" TYPE="${s.fs}"
`);e.sh.note("blkid")};var Mr=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),kn=e=>t=>{let[n,s]=P(t,"L:Fqm:t:",{label:"L"}),r=je(t);if(!s[0])throw new H(`Usage: ${t.name} [-L volume-label] device`);if(!Ve(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]}: Permission denied while trying to determine filesystem size
`),1;let o=Ye(r,s[0]);if(!o)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${s[0]} does not exist and no size was specified.
`),1;if(mt(r,o).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]} is mounted; will not make a filesystem here!
`),1;if(o.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${s[0]}
This device has partitions: ${o.parts.map(i=>i.name).join(", ")}. Use one of them.
`),1;Object.assign(o,{fs:n.t??e,uuid:Mr(),label:n.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(o.kb/4)} 4k blocks and ${Math.round(o.kb/16)} inodes
Filesystem UUID: ${o.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),o.vg&&(o.fskb=o.kb),t.sh.note("mkfs",o.name)};$["mkfs.ext4"]=kn("ext4");$.mkfs=e=>kn("ext4")(e);$["mkfs.xfs"]=kn("xfs");$.fdisk=async e=>{let[t,n]=P(e,"l"),s=je(e);if(!Ve(e))return e.err(`fdisk: cannot open ${n[0]??"/dev/vda"}: Permission denied
`),1;let r=c=>`Disk /dev/${c.name}: ${c.size.replace(/([GM])$/," $1iB")}, ${c.kb*1024} bytes, ${c.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${c.parts.length?"gpt":"none"}
${c.parts.length?`
Device      Size Type
${c.parts.map(p=>`/dev/${we(p.name,6)} ${Ke(p.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(s.disks.filter(c=>!n[0]||"/dev/"+c.name===n[0]).map(r).join(`
`)),e.sh.note("fdisk-l"),0;let o=s.disks.find(c=>"/dev/"+c.name===n[0]);if(!o)return e.err(`fdisk: cannot open ${n[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let i=o.parts.map(c=>({...c})),a=!1,l=e.stdin?e.stdin.split(`
`):null,d=async c=>l?(e.out(c+`
`),l.length?l.shift():"q"):e.term.ask(c),u=()=>o.kb-i.reduce((c,p)=>c+p.kb,0);for(;;){let c=(await d(`
Command (m for help): `)).trim();if(c==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(c==="p")e.out(r({...o,parts:i}));else{if(c==="q")return 0;if(c==="g")i=[],a=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(c==="n"){if(u()<1024){e.out(`No free sectors available.
`);continue}let p=i.length+1,f=(await d(`Partition number (${p}-128, default ${p}): `)).trim()||p;await d("First sector (2048-, default 2048): ");let h=(await d("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),g=/^\+(\d+)([MG])$/.exec(h),m=g?g[1]*{M:1024,G:Sr}[g[2]]:u();if(m>u()){e.out(`Value out of range.
`);continue}i.push({name:o.name+f,size:ce(m*1024),kb:m,parts:void 0}),a=!0,e.out(`
Created a new partition ${f} of type 'Linux filesystem' and of size ${ce(m*1024).replace(/([GM])$/," $1iB")}.
`)}else if(c==="d"){let p=i.pop();a=!0,e.out(p?`Partition ${/\d+$/.exec(p.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(c==="w"){if(o.parts.some(p=>mt(s,p).length)&&a)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;o.parts=i,delete o.fs;for(let p of i)e.vfs.put("/dev/"+p.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",o.name),0}else e.out(`${c}: unknown command
`)}}};function bt(e,t,n,s){let r=Ye(t,n);if(!r)return`mount: ${s}: special device ${n} does not exist.`;let o=e.tryGet(s);return!o||o.t!=="d"?`mount: ${s}: mount point does not exist.`:r.fs?t.mounts.some(i=>i.at===s)?`mount: ${s}: /dev/${r.name} already mounted on ${s}.`:(t.mounts.push({dev:xs(r),at:s,hide:{c:o.c,mode:o.mode,u:o.u,g:o.g}}),o.c=r.tree??=new Map,Object.assign(o,r.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",s),null):`mount: ${s}: wrong fs type, bad option, bad superblock on /dev/${r.name}, missing codepage or helper program, or other error.`}var vn=e=>e.get("/etc/fstab").data.split(`
`).map((t,n)=>[t.replace(/#.*/,"").trim(),n+1]).filter(([t])=>t).map(([t,n])=>{let[s,r,o,i,a,l]=t.split(/\s+/);return{dev:s,at:r,fs:o,opt:i,d:a,p:l,i:n}});$.mount=e=>{let[t,n]=P(e,"at:o:vl",{all:"a"}),s=je(e);if(!n.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+s.mounts.map(a=>`/dev/${Ut(Ye(s,a.dev))} on ${a.at} type ${Ye(s,a.dev).fs} (${a.ro?"ro":"rw"},relatime)
`).join("")),0;if(!Ve(e))return e.err(`mount: ${n[1]??n[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let a=s.mounts.find(l=>l.at===e.abs(n.at(-1)??""));return a?(a.ro=/\bro\b/.test(t.o),e.sh.note("remount",(a.ro?"ro ":"rw ")+a.at),0):(e.err(`mount: ${n.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let a=0;for(let l of vn(e.vfs)){if(/noauto/.test(l.opt)||l.fs==="swap"||l.at==="none"||s.mounts.some(u=>u.at===l.at))continue;let d=l.fs?bt(e.vfs,s,l.dev,l.at):`mount: /etc/fstab: parse error at line ${l.i} -- ignored`;d&&(e.err((/special device/.test(d)?`mount: ${l.at}: can't find ${l.dev}.`:d)+`
`),a=32)}return e.sh.note("mount-a",a),a}let[r,o]=n;if(!o){let a=vn(e.vfs).find(l=>l.at===e.abs(r)||l.dev===r);if(!a)return e.err(`mount: ${r}: can't find in /etc/fstab.
`),1;r=a.dev,o=a.at}let i=bt(e.vfs,s,r,e.abs(o));if(i)return e.err(i+`
`),32;e.sh.note("mounted",e.abs(o))};$.umount=e=>{let t=je(e),[n,s]=P(e,"lf");if(!s[0])throw new H("Usage: umount [-l] source | directory");if(!Ve(e))return e.err(`umount: ${s[0]}: must be superuser to unmount.
`),32;let r=s[0],o=t.mounts.find(d=>d.at===e.abs(r)||"/dev/"+d.dev===r);if(!o)return e.err(`umount: ${r}: not mounted.
`),32;let i=t.open.some(d=>(d.path===o.at||d.path.startsWith(o.at+"/"))&&!d.dead&&(d.pid?e.sh.procs.get(d.pid):t.isActive((d.unit??"")+".service")));if(o.at==="/"||!n.l&&i||!n.l&&[e.sh.cwd,...e.sh.frames.map(d=>d.cwd)].some(d=>d===o.at||d.startsWith(o.at+"/")))return e.err(`umount: ${o.at}: target is busy.
`),32;let a=e.vfs.get(o.at),l=Ye(t,o.dev);l.tree=a.c,l.meta={mode:a.mode,u:a.u,g:a.g},Object.assign(a,o.hide??{c:new Map}),t.mounts=t.mounts.filter(d=>d!==o),e.sh.note("unmounted",o.at)};$.findmnt=e=>{let t=je(e);if(e.args.includes("--verify")){let r=0;for(let o of vn(e.vfs)){let i=[];o.fs?(!Ye(t,o.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(o.dev)&&i.push(`[E] unreachable on boot required source: ${o.dev}`),o.at!=="none"&&!e.vfs.exists(o.at)&&i.push("[E] unreachable on boot required target: No such file or directory")):i.push("[E] parse error: not enough fields"),i.length&&(r+=i.length,e.out(`${o.at??o.dev}
   ${i.join(`
   `)}
`))}return e.out(r?`
0 parse errors, ${r} error${r>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",r),+!!r}let n=e.args.find(r=>r[0]!=="-"),s=t.mounts.filter(r=>!n||r.at===e.abs(n)||"/dev/"+r.dev===n);if(!s.length)return 1;e.out(_t([["TARGET","SOURCE","FSTYPE","OPTIONS"],...s.map(r=>[r.at,"/dev/"+r.dev,Ye(t,r.dev).fs,"rw,relatime"])]))};$.swapon=e=>{(e.args.includes("--show")||!e.args.length)&&e.out(`NAME      TYPE SIZE USED PRIO
/swap.img file   2G   0B   -2
`)};$.truncate=e=>{let[t,n]=P(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new H(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let s=/^(\d+)([KMG]?)$/.exec(t.s);if(!s)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let r=s[1]*{"":1,K:1024,M:1048576,G:1073741824}[s[2]];for(let o of n){let i=e.abs(o);e.vfs.tryGet(i,{who:e.who})||e.vfs.write(i,"",e.who);let a=e.vfs.get(i,{who:e.who});if(!e.vfs.can(a,"w",e.who))throw new ge("EACCES",i);r<4e6?(a.data=a.data.slice(0,r).padEnd(r,"\0"),delete a.fake):a.fake=r,a.m=e.sh.now(),e.vfs.changed("write",i),e.sh.note("truncated",i)}};$.lsof=e=>{let t=je(e),n=e.args.join(" "),s=[],r=(o,i,a,l,d,u,c,p)=>s.push([o.slice(0,9),i,a,l,d,u,c,p]);if(/-i/.test(n)){let o=+/:(\d+)/.exec(n)?.[1];for(let i of e.sh.net.listen)(!o||i.port===o)&&r(i.name,i.pid??1,e.sh.procs.get(i.pid)?.user??"root","6u","IPv4","0t0",i.proto.toUpperCase(),`${i.addr==="0.0.0.0"?"*":i.addr}:${i.port} (LISTEN)`);Ve(e)||s.splice(0,99,...s.filter(i=>i[2]===e.who.name))}else{let o=e.args.find(i=>i[0]==="/");for(let i of t.open){let a=t.state[(i.unit??"").replace(/(\.service)?$/,".service")];!a?.pid&&!i.pid||/\+L1/.test(n)&&!i.dead||o&&!i.path.startsWith(o)||i.pid&&!e.sh.procs.get(i.pid)||r(a?.name??e.sh.procs.get(i.pid)?.name??i.unit,a?.pid??i.pid,e.sh.procs.get(a?.pid??i.pid)?.user??"root","3w","REG",String(i.node?.fake??4096),"131"+i.path.length*97,i.path+(i.dead?" (deleted)":""))}Ve(e)||s.splice(0,99)}if(!s.length)return e.sh.note("lsof",n),1;e.out(_t([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...s],[1,3,5])),e.sh.note("lsof",n)};$.fuser=e=>{let t=je(e),n=e.args.find(o=>o[0]==="/"),s=e.args.some(o=>/^-\w*m/.test(o)),r=t.open.filter(o=>(o.path===n||s&&o.path.startsWith(n+"/"))&&(!o.pid||e.sh.procs.get(o.pid)));if(!r.length)return 1;e.out(`${n}: ${r.map(o=>t.st((o.unit??"")+".service").pid??o.pid).join(" ")}
`)};var re=(e,t)=>String(e).padStart(t),Qe=(e,t)=>String(e).padEnd(t),oe=e=>e.who.name==="root",te=e=>e.vfs.sys,et=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((r,o)=>{n[o]=Math.max(n[o]??0,String(r).length)})),e.map(s=>s.map((r,o)=>t.includes(o)?re(r,n[o]):o===s.length-1?r:Qe(r,n[o])).join(" ")+`
`).join("")},Gt=e=>te(e)?.pkgs,Ss=$.apt,Er=$.dpkg,Ns=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,Tr=e=>{let t=[],n=s=>{let r=e.tryGet(s)?.data;r?.split(`
`).forEach((o,i)=>{let a=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(o.trim());a&&t.push({file:s,line:i+1,opt:a[1]??"",url:a[2],suite:a[3]})})};n("/etc/apt/sources.list");for(let s of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())s.endsWith(".list")&&n("/etc/apt/sources.list.d/"+s);return t},Sn=(e,t,n=new Set)=>{for(let s of e[t]?.deps??[])n.has(s)||(n.add(s),Sn(e,s,n));return n},pe=(e,t)=>e[t]?.st==="ii",Ft=e=>Object.keys(e).filter(t=>pe(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),Ms=e=>{let t=new Set;for(let n of Object.keys(e))pe(e,n)&&!e[n].auto&&(t.add(n),Sn(e,n,t));return Object.keys(e).filter(n=>pe(e,n)&&e[n].auto&&!t.has(n))},Es=(e,t,n,s)=>{let r=t[n];r.st="ii",r.ver=s??r.cand??r.ver;for(let i of r.files??[])(!e.vfs.tryGet(i)||r.bad===i)&&e.vfs.put(i,{data:"ELF"+n,bin:!0,mode:493});r.bad&&delete r.bad;for(let[i,a]of Object.entries(r.conf??{}))e.vfs.exists(i)||e.vfs.put(i,{data:a});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let o=e.vfs.tryGet("/var/log/dpkg.log");o&&(o.data+=`${X("%F %T",e.sh.now())} status installed ${n}:amd64 ${r.ver}
`)},Ar=(e,t,n,s)=>{let r=t[n];r.st=s||!Object.keys(r.conf??{}).length?"un":"rc";for(let o of r.files??[])e.vfs.exists(o)&&e.vfs.remove(o,null);if(s)for(let o of Object.keys(r.conf??{}))e.vfs.exists(o)&&e.vfs.remove(o,null);r.unit&&te(e).stop(r.unit)};$.apt=async e=>{let t=Gt(e);if(!t)return Ss(e);let[n,s]=P(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[r,...o]=s,i=async d=>{e.tty&&await e.wait(d)};if(!r)return Ss(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(r)&&!oe(e)&&!n.s)return e.err(Ns),100;let a=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,l=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(r==="update"){if(!oe(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let d=0,u=0,c=[];for(let f of Tr(e.vfs)){u++;let h=!/ubuntu\.test|harbourline\.lab/.test(f.url),g=/signed-by=(\S+)/.exec(f.opt)?.[1],m=/harbourline\.lab/.test(f.url)&&!(g&&e.vfs.exists(g));e.out(`${h||m?"Err":"Hit"}:${u} ${f.url} ${f.suite} ${h?`Release
  404  Not Found`:m?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await i(180),h&&c.push(`E: The repository '${f.url} ${f.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),m&&c.push(`E: The repository '${f.url} ${f.suite} InRelease' is not signed.
`),(h||m)&&d++}if(e.out(`Reading package lists... Done
`),d)return e.err(c.join("")),e.sh.note("apt","update-failed"),100;for(let f of Object.values(t))f.later&&(Object.assign(f,f.later),delete f.later);let p=Ft(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${p?`${p} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),te(e).fresh=!0,e.sh.note("apt","update"),0}if(r==="list"){let d=Object.keys(t).sort().filter(u=>(n.U?Ft(t).includes(u):n.I?pe(t,u):!0)&&(!o.length||o.some(c=>new RegExp("^"+c.replace(/\*/g,".*")+"$").test(u))));return e.out(`Listing... Done
`+d.map(u=>{let c=t[u],p=Ft(t).includes(u);return`${e.tty?q.grn+u+q.r:u}/${c.from??"noble"}${p?"":pe(t,u)?",now":""} ${c.cand??c.ver} amd64${p?` [upgradable from: ${c.ver}]`:pe(t,u)?` [installed${c.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(r==="show"){let d=t[o[0]];return d?(e.out(`Package: ${o[0]}
Version: ${d.cand??d.ver}
Priority: optional
Section: ${d.from??"noble"}/main
Installed-Size: ${(d.kb??200)*3} kB
${d.deps?.length?`Depends: ${d.deps.join(", ")}
`:""}Homepage: https://example.com/${o[0]}
Download-Size: ${d.kb??200} kB
APT-Sources: http://archive.ubuntu.test/ubuntu ${d.from??"noble"}/main amd64 Packages
Description: ${d.d}

`),0):(e.err(`N: Unable to locate package ${o[0]}
E: No packages found
`),100)}if(r==="policy")return $["apt-cache"]({...e,args:["policy",...o]});if(r==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([d,u])=>(d+u.d).toLowerCase().includes((o[0]??"").toLowerCase())).map(([d,u])=>`${d}/${u.from??"noble"} ${u.cand??u.ver} amd64${pe(t,d)?" [installed]":""}
  ${u.d}

`).join("")),e.sh.note("apt","search"),0;if(r==="clean"||r==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(r)){let d=Ft(t),u=d.filter(p=>t[p].hold),c=d.filter(p=>!t[p].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${u.length?`The following packages have been kept back:
  ${u.join(" ")}
`:""}${c.length?`The following packages will be upgraded:
  ${c.join(" ")}
`:""}${c.length} upgraded, 0 newly installed, 0 to remove and ${u.length} not upgraded.
`),!c.length||n.s)return 0;if(!await l())return e.out(`Abort.
`),1;for(let p of c){e.out(`Preparing to unpack .../${p}_${t[p].cand}_amd64.deb ...
Unpacking ${p} (${t[p].cand}) over (${t[p].ver}) ...
Setting up ${p} (${t[p].cand}) ...
`),await i(200);let f=t[p].bad;if(Es(e,t,p),t[p].bad=f,/^linux-image|^libc6/.test(p)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let h=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(h?.data??"")+p+`
`})}}return e.sh.note("apt","upgrade"),0}if(r==="install"){e.out(a);let d=[];for(let p of o){let[f]=p.split("=");if(!t[f])return e.err(`E: Unable to locate package ${f}
`),100;if(t[f].hold&&pe(t,f))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(pe(t,f)&&!n.R&&!(t[f].cand&&t[f].cand!==t[f].ver)){e.out(`${f} is already the newest version (${t[f].ver}).
`),t[f].auto=!1;continue}d.push(f)}let u=[...new Set(d.flatMap(p=>[...Sn(t,p)]))].filter(p=>!pe(t,p)&&!d.includes(p));if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let c=[...d.filter(p=>!pe(t,p)),...u];if(u.length&&e.out(`The following additional packages will be installed:
  ${u.join(" ")}
`),c.length&&e.out(`The following NEW packages will be installed:
  ${c.join(" ")}
`),e.out(`${d.length-d.filter(p=>!pe(t,p)).length} ${n.R?"reinstalled":"upgraded"}, ${c.length} newly installed, 0 to remove.
`),n.s)return 0;if(u.length&&!await l())return e.out(`Abort.
`),1;for(let p of[...u,...d])e.out(`Unpacking ${p} (${t[p].cand??t[p].ver}) ...
Setting up ${p} (${t[p].cand??t[p].ver}) ...
`),await i(240),Es(e,t,p),t[p].auto=u.includes(p),e.sh.note("pkg-installed",p);return e.sh.note("apt","install"),0}if(r==="remove"||r==="purge"||r==="autoremove"){e.out(a);let d=r==="purge"||n.P,u=r==="autoremove"?Ms(t):o.filter(h=>t[h]?pe(t,h)||d&&t[h].st==="rc"?!0:(e.out(`Package '${h}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${h}
`),!1)),c=r==="autoremove"?[]:Object.keys(t).filter(h=>pe(t,h)&&!u.includes(h)&&(t[h].deps??[]).some(g=>u.includes(g))),p=[...u,...c];if(p.length&&e.out(`The following packages will be REMOVED:
  ${p.map(h=>h+(d?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${p.length} to remove.
`),!p.length||n.s)return 0;if(!await l())return e.out(`Abort.
`),1;for(let h of p)e.out(`Removing ${h} (${t[h].ver}) ...
${d?`Purging configuration files for ${h} (${t[h].ver}) ...
`:""}`),await i(160),Ar(e,t,h,d),e.sh.note("pkg-removed",h);let f=Ms(t);return f.length&&r!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${f.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",r),0}return e.err(`E: Invalid operation ${r}
`),100};$["apt-get"]=$.apt;$["apt-cache"]=e=>{let t=Gt(e)??{},[n,...s]=e.args;if(n==="policy"){for(let r of s){let o=t[r];o&&e.out(`${r}:
  Installed: ${pe(t,r)?o.ver:"(none)"}
  Candidate: ${o.hold?o.ver:o.cand??o.ver}
  Version table:
     ${o.cand??o.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${o.from??"noble"}/main amd64 Packages
${pe(t,r)?` *** ${o.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",s[0]??""),0}if(n==="depends"||n==="rdepends"){let r=s[0];return e.out(r+`
`+(n==="depends"?t[r]?.deps??[]:Object.keys(t).filter(o=>t[o].deps?.includes(r))).map(o=>`  ${n==="depends"?"Depends: ":""}${o}
`).join("")),0}if(n==="search"||n==="show")return $.apt({...e,args:[n,...s]});throw new H(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};$["apt-mark"]=e=>{let t=Gt(e)??{},[n,...s]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(r=>t[r].hold).map(r=>r+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(r=>pe(t,r)&&!!t[r].auto==(n==="showauto")).sort().map(r=>r+`
`).join("")),0;if(!oe(e))return e.err(Ns),100;for(let r of s){if(!t[r])return e.err(`E: Unable to locate package ${r}
`),100;n==="hold"?(t[r].hold=!0,e.out(`${r} set on hold.
`)):n==="unhold"?(t[r].hold=!1,e.out(`Canceled hold on ${r}.
`)):(n==="auto"||n==="manual")&&(t[r].auto=n==="auto",e.out(`${r} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};$.dpkg=e=>{let t=Gt(e);if(!t)return Er(e);let[n,s]=P(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let r=Object.keys(t).sort().filter(o=>["ii","rc"].includes(t[o].st)&&(!s.length||s.some(i=>new RegExp("^"+i.replace(/\*/g,".*")+"$").test(o))));return r.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+et([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...r.map(o=>[`${t[o].hold?"hi":t[o].st}  ${o}`,t[o].ver,"amd64",t[o].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${s[0]}
`),1)}if(n.L){for(let r of s){if(!t[r]||!pe(t,r))return e.err(`dpkg-query: package '${r}' is not installed
`),1;e.out(["/.",...t[r].files??[],`/usr/share/doc/${r}`,...Object.keys(t[r].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let r=0;for(let o of s){let i=Z(o),a=Object.keys(t).flatMap(l=>(t[l].files??[]).filter(d=>d===o||d.replace(/^\/usr/,"")===o||!o.includes("/")&&d.includes(i)).map(d=>`${l}: ${d}`));a.length?e.out(a.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${o}
`),r=1)}return e.sh.note("dpkg-S"),r}if(n.V){let r=0;for(let o of s.length?s:Object.keys(t))pe(t,o)&&t[o].bad&&(e.out(`??5??????   ${t[o].bad}
`),r=1);return e.sh.note("dpkg-V"),r}if(n.s){let r=s[0];return t[r]?(e.out(`Package: ${r}
Status: ${t[r].hold?"hold":"install"} ok ${pe(t,r)?"installed":"config-files"}
Architecture: amd64
Version: ${t[r].ver}
Description: ${t[r].d}
`),0):(e.err(`dpkg-query: package '${r}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var Cr=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),at=1048576,Mn=e=>e.lvm??={pv:[],vg:{},lv:[]},zt=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:at,t:at*1024,"":1024}[t[2].toLowerCase()]):NaN},ze=e=>e>=at?(e/at).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",vt=(e,t)=>{let n=Mn(e),s=n.pv.filter(o=>o.vg===t).reduce((o,i)=>o+i.kb,0),r=n.lv.filter(o=>o.vg===t).reduce((o,i)=>o+i.kb,0);return{tot:s,free:s-r}},Ge=e=>t=>oe(t)?e(t,te(t),Mn(te(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),En=(e,t)=>{let n=t.replace(/^\/dev\//,"");return Mn(e).lv.find(s=>`${s.vg}/${s.name}`===n||`mapper/${s.vg}-${s.name}`===n||/^UUID=/.test(t)&&s.uuid===t.slice(5))??null};$.pvcreate=Ge((e,t,n)=>{let s=0;for(let r of e.args.filter(o=>o[0]==="/")){let o=Cr(t).find(i=>"/dev/"+i.name===r);if(!o){e.err(`  No device found for ${r}.
`),s=5;continue}if(o.parts?.length||t.mounts.some(i=>i.dev===o.name)||n.pv.some(i=>i.dev===o.name)){e.err(`  Cannot use ${r}: ${n.pv.some(i=>i.dev===o.name)?"it is already a physical volume":o.parts?.length?"device is partitioned":"device is in use"}
`),s=5;continue}n.pv.push({dev:o.name,kb:o.kb-4096,vg:null}),o.fs="LVM2_member",e.out(`  Physical volume "${r}" successfully created.
`),e.sh.note("pvcreate",o.name)}return s});$.vgcreate=Ge((e,t,n)=>{let[s,...r]=e.args;return n.vg[s]?(e.err(`  A volume group called ${s} already exists.
`),5):r.length?(n.vg[s]={},$.vgextend({...e,args:[s,...r],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});$.vgextend=Ge((e,t,n)=>{let[s,...r]=e.args;if(!n.vg[s])return e.err(`  Volume group "${s}" not found
  Cannot process volume group ${s}
`),5;for(let o of r){let i=n.pv.find(a=>"/dev/"+a.dev===o);if(!i){let a=$.pvcreate({...e,name:"pvcreate",args:[o]});if(a)return a;i=n.pv.find(l=>"/dev/"+l.dev===o)}if(!i)return e.err(`  Device ${o} not found.
`),5;if(i.vg)return e.err(`  Physical volume '${o}' is already in volume group '${i.vg}'
`),5;i.vg=s}e.out(`  Volume group "${s}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",s)});$.lvcreate=Ge((e,t,n)=>{let[s,r]=P(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),o=r[0];if(!n.vg[o])return e.err(`  Volume group "${o??""}" not found
`),5;let i=vt(t,o).free,a=s.l?/^(\d+)%(FREE|VG)$/.test(s.l)?Math.floor(i*parseInt(s.l)/100):+s.l*4096:zt(s.L);if(!(a>0))return e.err(`  Please specify either size or extents.
`),3;if(a>i)return e.err(`  Volume group "${o}" has insufficient free space (${Math.floor(i/4096)} extents): ${Math.ceil(a/4096)} required.
`),5;let l=s.n??"lvol"+n.lv.length;if(n.lv.some(u=>u.vg===o&&u.name===l))return e.err(`  Logical Volume "${l}" already exists in volume group "${o}"
`),5;let d={name:l,vg:o,kb:a,size:ze(a)};n.lv.push(d),e.vfs.put(`/dev/${o}/${l}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${l}" created.
`),e.sh.note("lvcreate",l)});var Rs=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);$.lvextend=Ge((e,t,n)=>{let[s,r]=P(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),o=En(t,r[0]??"")??n.lv.find(u=>`${u.vg}/${u.name}`===r[0]);if(!o)return e.err(`  Failed to find logical volume "${(r[0]??"").replace("/dev/","")}"
`),5;let i=vt(t,o.vg).free,a=/^(\+?)(\d+)%(FREE|VG)$/.exec(s.l??""),l=a?Math.floor(i*a[2]/100):s.L?s.L[0]==="+"?zt(s.L):zt(s.L)-o.kb:NaN;if(!(l>0))return e.err(Number.isNaN(l)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(l>i)return e.err(`  Insufficient free space: ${Math.ceil(l/4096)} extents needed, but only ${Math.floor(i/4096)} available
`),5;let d=o.kb;if(o.kb+=l,o.size=ze(o.kb),o.fskb??=d,e.out(`  Size of logical volume ${o.vg}/${o.name} changed from ${ze(d)} to ${ze(o.kb)}.
  Logical volume ${o.vg}/${o.name} successfully resized.
`),e.sh.note("lvextend",o.name),s.r)return Rs(e,o)});$.resize2fs=e=>{if(!oe(e))return e.err(`open: Permission denied while opening device
`),1;let t=En(te(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):Rs(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};$.lvremove=Ge(async(e,t,n)=>{let[s,r]=P(e,"fy"),o=En(t,r[0]??"");if(!o)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(i=>i.dev===`${o.vg}/${o.name}`))return e.err(`  Logical volume ${o.vg}/${o.name} contains a filesystem in use.
`),5;if(!s.f&&!s.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${o.vg}/${o.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(i=>i!==o),e.out(`  Logical volume "${o.name}" successfully removed.
`)});$.pvs=Ge((e,t,n)=>{e.out(et([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(s=>{let r=n.pv.filter(a=>a.vg===s.vg),o=s.vg?vt(t,s.vg).free:s.kb,i=r.at(-1)===s;return["  /dev/"+s.dev,s.vg??"","lvm2","a--",ze(s.kb),ze(s.vg?i?Math.min(s.kb,o):Math.max(0,o-r.slice(r.indexOf(s)+1).reduce((a,l)=>a+l.kb,0)):s.kb)]})],[4,5])),e.sh.note("lvm-look")});$.pvdisplay=$.pvs;$.vgs=Ge((e,t,n)=>{e.out(et([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(s=>["  "+s,n.pv.filter(r=>r.vg===s).length,n.lv.filter(r=>r.vg===s).length,0,"wz--n-",ze(vt(t,s).tot),ze(vt(t,s).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});$.vgdisplay=$.vgs;$.lvs=Ge((e,t,n)=>{e.out(et([["  LV","VG","Attr","LSize"],...n.lv.map(s=>["  "+s.name,s.vg,"-wi-ao----",ze(s.kb)])],[3])),e.sh.note("lvm-look")});$.lvdisplay=$.lvs;$.fallocate=e=>{let[t,n]=P(e,"l:",{"length:":"l"}),s=zt(t.l);if(!n[0]||!(s>0))throw new H("Usage: fallocate -l length file");let r=e.abs(n[0]);e.vfs.write(r,"",e.who),e.vfs.get(r).fake=s*1024,e.sh.note("fallocate",r)};$.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!oe(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${ce(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};$.swapon=e=>{let t=te(e),n=t.swap??=[{name:"/swap.img",kb:2*at}],s=e.args.find(i=>i[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(et([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((i,a)=>[i.name,"file",ce(i.kb*1024),"0B",String(-2-a)])],[2,3,4])),0;if(!oe(e))return e.err(`swapon: ${s}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!s)throw new H("Usage: swapon [options] [file]");let r=e.abs(s),o=e.vfs.tryGet(r);if(!o)return e.err(`swapon: cannot open ${r}: No such file or directory
`),255;if(!o.swap)return e.err(`swapon: ${r}: read swap header failed
`),255;o.mode&63&&e.err(`swapon: ${r}: insecure permissions ${o.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:r,kb:o.fake/1024}),e.sh.note("swapon",r)};$.swapoff=e=>{let t=te(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*at}]).filter(n=>n.name!==e.abs(e.args[0]??""))};$["fsck.ext4"]=e=>{let t=e.args.find(r=>r[0]==="/"),n=te(e),s=(t??"").replace("/dev/","");if(n.mounts.some(r=>r.dev===s)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",s)};$.fsck=$["fsck.ext4"];function Os(e){let t={},n=e.tryGet("/etc/netplan"),s=null;for(let o of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(o))continue;let i=[],a=null;for(let[l,d]of n.c.get(o).data.split(`
`).entries()){if(/\t/.test(d)){s=`/etc/netplan/${o}:${l+1}:1: Invalid YAML: tabs are not allowed for indent:
${d}
^`;break}let u=d.replace(/#.*/,"");if(!u.trim())continue;let c=u.search(/\S/);for(;i.length&&i.at(-1)[0]>=c&&!(u.trim()[0]==="-"&&i.at(-1)[0]===c);)i.pop();let p=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(u),f=/^\s*-\s+(\S.*)$/.exec(u),h=i.map(g=>g[1]).join(".");if(f&&!p){(t[h]??=[]).push(f[1].trim().replace(/["']/g,""));continue}if(!p){s=`/etc/netplan/${o}:${l+1}:${c+1}: Invalid YAML: did not find expected key:
${d}
${" ".repeat(c)}^`;break}if(p[3]==="")i.push([c+(p[1]?.length??0),p[2]]);else{let g=p[3].trim().replace(/^["']|["']$/g,""),m=[...i.map(b=>b[1]),p[2]].join(".");t[m]=/^\[.*\]$/.test(g)?g.slice(1,-1).split(",").map(b=>b.trim().replace(/["']/g,"")):g,p[1]&&!i.some(b=>b[0]>c)&&i.push([c+1,""])}}}let r={};for(let[o,i]of Object.entries(t)){let a=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(o);if(!a)continue;let l=r[a[1]]??={};a[2]==="addresses"?l.addr=[].concat(i):a[2]==="nameservers.addresses"?l.dns=[].concat(i):a[2]==="dhcp4"?l.dhcp=i==="true"||i==="yes":/routes.*via$/.test(a[2])?l.gw=i:/routes.*to$/.test(a[2])?l.to=i:a[2]==="gateway4"&&(l.gw=i)}return{I:r,err:s}}var Lr=e=>e.nics,Nr=(e,t)=>{let{I:n,err:s}=Os(e.vfs);if(s)return s;for(let[r,o]of Object.entries(n)){for(let a of o.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(a))return`/etc/netplan: address '${a}' is missing /prefixlength`;let i=Lr(t).find(a=>a.name===r);i&&(i.addr=o.dhcp?i.dhcp??i.addr:o.addr??[],i.up=!0),o.gw&&(t.gw=o.gw),o.dns&&(t.dns=o.dns)}return null},Rr=e=>!e.gw||e.gw===e.goodgw,Ts=$.ip,As=$.ping;$.netplan=async e=>{let t=te(e),[n]=e.args;if(!t.nics)throw new H("netplan: this server is not managed by netplan");if(n==="get"){for(let i of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+i,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new H(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!oe(e))return e.err(`Permission denied: you must be root.
`),1;let{err:s}=Os(e.vfs);if(s)return e.err(s+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let r={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},o=Nr(e,t);if(o)return Object.assign(t,r),e.err(o+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,r):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};$.ip=e=>{let t=te(e);if(!t?.nics)return Ts(e);let n=e.args.filter(l=>l[0]!=="-"),s=e.args.some(l=>/^-br/.test(l)),[r,o]=n,i=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],a=l=>l.replace(/\d+\/\d+$/,"255");if(/^a/.test(r??"")){if(["add","del"].includes(o)){if(!oe(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let d=t.nics.find(u=>u.name===n[n.indexOf("dev")+1]);return d?(o==="add"?d.addr=[...d.addr??[],n[2]]:d.addr=d.addr.filter(u=>u!==n[2]),e.sh.note("ip-"+o,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let l=n.find(d=>i.some(u=>u.name===d));return e.out(i.filter(d=>!l||d.name===l).map((d,u)=>s?`${Qe(d.name,16)} ${Qe(d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN",14)} ${(d.addr??[]).join(" ")} 
`:`${i.indexOf(d)+1}: ${d.name}: <${d.name==="lo"?"LOOPBACK,UP,LOWER_UP":d.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${d.name==="lo"?65536:1500} qdisc ${d.up?"fq_codel":"noop"} state ${d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN"} group default qlen 1000
    link/${d.name==="lo"?"loopback":"ether"} ${d.mac} brd ff:ff:ff:ff:ff:ff
${(d.addr??[]).map(c=>`    inet ${c}${d.name==="lo"?"":" brd "+a(c)} scope ${d.name==="lo"?"host":"global"} ${d.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(r??"")){if(o==="add"||o==="replace"||o==="del"){if(!oe(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=o==="del"?null:l),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(l=>l.up).flatMap(l=>(l.addr??[]).map(d=>`${d.replace(/\d+\/(\d+)$/,"0/$1")} dev ${l.name} proto kernel scope link src ${d.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(r??"")&&o==="set"){if(!oe(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=t.nics.find(d=>n.includes(d.name));return l&&(l.up=n.includes("up")),0}return Ts(e)};var Tn=e=>{let t=te(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=$[e];$[e]=n=>{if(Tn(n))return t(n);let r=(n.args.find(i=>/[a-z]/i.test(i)&&i[0]!=="-"&&i[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],o=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(i=>i.replace(/#.*/,"").split(/\s+/).slice(1).includes(r));return/^[\d.]+$/.test(r)||o&&!["dig","host","nslookup"].includes(e)||r==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${te(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${r}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${r}
`,wget:`wget: unable to resolve host address '${r}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${r}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",r),1)}}$.ping=async e=>{let t=te(e);if(!t?.nics)return As(e);let n=e.args.filter(a=>a[0]!=="-").find(a=>/[.a-z]/.test(a))??"",s=/^[\d.]+$/.test(n),r=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(a=>a.replace(/#.*/,"").trim().split(/\s+/)).find(a=>a.slice(1).includes(n));if(!s&&!r&&!Tn(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let o=s?n:r?.[0]??e.sh.net.dns?.[n],i=o&&(o.startsWith("127.")||t.nics.some(a=>a.up&&(a.addr??[]).some(l=>l.split(".").slice(0,3).join(".")===o.split(".").slice(0,3).join("."))));return o&&!i&&!Rr(t)?(e.out(`PING ${n} (${o}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(r&&e.sh.net.dns&&(e.sh.net.dns[n]??=o),As(e))};$.resolvectl=e=>{let t=te(e),[n,s]=e.args;if(n==="query"){if(!Tn(e))return e.err(`${s}: resolve call failed: All attempts to contact name servers or networks failed
`),1;let r=e.sh.net.dns?.[s];return r?(e.out(`${s}: ${r}  -- link: eth0
`),0):(e.err(`${s}: resolve call failed: Name '${s}' not found
`),1)}e.out(`Global
         Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
  resolv.conf mode: stub

Link 2 (eth0)
    Current Scopes: DNS
Current DNS Server: ${t?.dns?.[0]??"10.20.4.2"}
       DNS Servers: ${(t?.dns??["10.20.4.2"]).join(" ")}
        DNS Domain: harbourline.lab
`),e.sh.note("resolvectl")};var Cs={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};$.ufw=async e=>{let t=te(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},s=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!oe(e))return e.err(`ERROR: You need to be root to run this script
`),1;let r,o=l=>[l.to,l.act+(l.v6,""),l.from];if(/^status/.test(s))return n.on?(e.out(`Status: active
${/verbose/.test(s)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?et([.../numbered/.test(s)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((l,d)=>{let u=o(l);return[(/numbered/.test(s)?`[${re(d+1,2)}] `:"")+Qe(u[0],26),Qe(u[1],11),u[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(s==="enable"){let l=n.rules.some(d=>/^22(\/tcp)?$/.test(d.to)&&/ALLOW|LIMIT/.test(d.act));if(e.sh.frames.length||e.tty){let d=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(d))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",l?"safe":"locked"),0}if(s==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(s==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(r=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(s))return n[r[2]==="outgoing"?"out":"inn"]=r[1],e.out(`Default ${r[2]??"incoming"} policy changed to '${r[1]}'
(be sure to update your rules accordingly)
`),0;if(r=/^delete (\d+)$/.exec(s)){let l=n.rules[r[1]-1];return l?(/^y/i.test(await e.term.ask(`Deleting:
 ${l.act.toLowerCase().replace(" in","")} ${l.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(r[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+r[1]+`'
`),1)}let i=/^delete /.test(s),a=s.replace(/^delete /,"");if(r=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(a)){let l=r[2]?r[3]?r[3]+(r[4]?"/"+r[4]:""):"Anywhere":r[5],d=String(l).toLowerCase();if(Cs[d])l=Cs[d]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(l))return e.err("ERROR: Could not find a profile matching '"+l+`'
`),1;let u={to:String(l),act:r[1].toUpperCase()+" IN",from:r[2]&&r[2]!=="any"?r[2]:"Anywhere"};if(i){let c=n.rules.findIndex(p=>p.to.replace("/tcp","")===u.to.replace("/tcp","")&&p.act===u.act&&p.from===u.from);if(c<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(c,1),e.out(`Rule deleted
`)}else n.rules.some(c=>c.to===u.to&&c.act===u.act&&c.from===u.from)?e.out(`Skipping adding existing rule
`):(n.rules.push(u),e.out(n.on?`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var Or={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};$.sysctl=e=>{let t=te(e),n=t.ctl??={...Or,"kernel.hostname":e.sh.host},[s,r]=P(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),o=(a,l)=>a in n?(n[a]=l,e.out(`${a} = ${l}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),1);if(s.a)return e.out(Object.keys(n).sort().map(a=>`${a} = ${n[a]}
`).join("")),e.sh.note("sysctl","a"),0;if(s.S||s.p){if(!oe(e))return e.err(`sysctl: permission denied
`),1;let a=s.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(l=>"/etc/sysctl.d/"+l),"/etc/sysctl.conf"]:[e.abs(r[0]??"/etc/sysctl.conf")];for(let l of a){let d=e.vfs.tryGet(l)?.data;if(d!=null){s.S&&e.out(`* Applying ${l} ...
`);for(let u of d.split(`
`)){let c=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(u);c&&u.trim()[0]!=="#"&&o(c[1],c[2])}}}return e.sh.note("sysctl","load"),0}let i=0;for(let a of r){let l=/^([\w.]+)=(.*)$/.exec(a);if(l){if(!oe(e)){e.err(`sysctl: permission denied on key "${l[1]}"
`),i=1;continue}i=o(l[1],l[2])||i,e.sh.note("sysctl","w")}else a in n?e.out(s.n?n[a]+`
`:`${a} = ${n[a]}
`):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),i=1)}return i};var xn={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};$.lsmod=e=>{let t=te(e).mods??={...xn};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[s,r,o]])=>`${Qe(n,20)} ${re(s,8)}  ${r}${o?" "+o:""}
`).join("")),e.sh.note("lsmod")};$.modprobe=e=>{let t=te(e).mods??={...xn},[n,s]=P(e,"rv");if(!oe(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${s[0]}': Operation not permitted
`),1;let r=s[0];if(n.r)return t[r]?t[r][1]?(e.err(`modprobe: FATAL: Module ${r} is in use.
`),1):(delete t[r],e.sh.note("mod-out",r),0):(e.err(`modprobe: FATAL: Module ${r} is not loaded.
`),1);if(t[r])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(i=>new RegExp(`^install ${r} /bin/(false|true)`,"m").test(i.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${r}: retcode 1
modprobe: ERROR: could not insert '${r}': Invalid argument
`),e.sh.note("mod-blocked",r),1;if(!{...xn,dccp:1,sctp:1,cramfs:1,wireguard:1}[r])return e.err(`modprobe: FATAL: Module ${r} not found in directory /lib/modules/6.8.0-49-generic
`),1;t[r]=[94208,0],e.sh.note("mod-in",r)};$.rmmod=e=>$.modprobe({...e,args:["-r",...e.args]});$.modinfo=e=>{let t=e.args[0];e.out(`filename:       /lib/modules/6.8.0-49-generic/kernel/${t}.ko.zst
license:        GPL
description:    ${{usb_storage:"USB Mass Storage driver for Linux",ext4:"Fourth Extended Filesystem",floppy:"Floppy disk driver",wireguard:"WireGuard secure network tunnel"}[t]??t}
name:           ${t}
vermagic:       6.8.0-49-generic SMP preempt mod_unload
`)};$["update-grub"]=e=>{if(!oe(e))return e.err(`grub-mkconfig: You must run this as root
`),1;let t=e.vfs.tryGet("/etc/default/grub")?.data??"",n=r=>new RegExp(`^${r}=["']?([^"'\\n]*)`,"m").exec(t)?.[1]??"";e.err(`Sourcing file \`/etc/default/grub'
Generating grub configuration file ...
Found linux image: /boot/vmlinuz-6.8.0-49-generic
Found initrd image: /boot/initrd.img-6.8.0-49-generic
Found linux image: /boot/vmlinuz-6.8.0-48-generic
Found initrd image: /boot/initrd.img-6.8.0-48-generic
done
`),e.vfs.put("/boot/grub/grub.cfg",{data:`# DO NOT EDIT THIS FILE. It is made by update-grub from /etc/default/grub
set timeout=${n("GRUB_TIMEOUT")}
menuentry 'Ubuntu' {
	linux /boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro ${n("GRUB_CMDLINE_LINUX_DEFAULT")}
	initrd /boot/initrd.img-6.8.0-49-generic
}
menuentry 'Ubuntu, with Linux 6.8.0-48-generic' {
	linux /boot/vmlinuz-6.8.0-48-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro
}
`,mode:292}),e.sh.note("update-grub")};var Is=e=>{let t=te(e),n=e.sh.procs.list,s=n.reduce((i,a)=>i+a.cpu,0)/100,r=n.filter(i=>i.stat[0]==="D").length,o=s+r+.08;return[o,t?.load5??o*.96,t?.load15??o*.9]},Ir=$.uptime;$.uptime=e=>{if(!te(e)?.perf)return Ir(e);e.out(` ${X("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${Is(e).map(t=>t.toFixed(2)).join(", ")}
`)};var An=e=>{let n=38e4+e.sh.procs.list.reduce((o,i)=>o+i.rss,0),s=4001280,r=Math.max(12e4,Math.min(1139316,s-n-9e4));return{tot:s,used:Math.min(n,s-6e4),cache:r,free:Math.max(41e3,s-n-r),sw:te(e).swused??0}},Dr=$.free;$.free=e=>{if(!te(e)?.perf)return Dr(e);let[t]=P(e,"hmgbs:"),n=t.h?r=>ce(r*1024).replace(/([KMG])$/,"$1i"):t.m?r=>Math.round(r/1024):t.g?r=>Math.round(r/1048576):r=>r,s=An(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[s.tot,s.used,s.free,21044,s.cache,s.free+Math.round(s.cache*.8)].map(r=>re(n(r),12)).join("")}
Swap:   ${[2097148,s.sw,2097148-s.sw].map(r=>re(n(r),12)).join("")}
`)};Mt.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:Is(e),m:An(e),wa:t?Math.min(60,22*t+14):.1}};var yt=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));$.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(r=>/^\d+$/.test(r)),s=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let r=0;r<s;r++){let o=e.sh.procs.list,i=An(e),a=Math.min(100,o.reduce((f,h)=>f+h.cpu,0)/4),l=o.filter(f=>f.stat[0]==="D").length,d=o.reduce((f,h)=>f+(h.wr??0),0),u=l?Math.min(60,22*l+14):0,c=Math.round(Math.min(a*.85,100-u)),p=Math.round(Math.min(a*.15+1,100-u-c));e.out(` ${re(Math.max(1,Math.round(a/25)),1)}  ${l} ${re(i.sw,6)} ${re(i.free,6)} ${re(18204,6)} ${re(i.cache,6)} ${re(i.sw?180:0,4)} ${re(i.sw?412:0,4)} ${re(Math.round(yt(d*.1+4)),5)} ${re(Math.round(yt(d+20)),5)} ${re(Math.round(yt(900)),4)} ${re(Math.round(yt(1800)),4)} ${re(c,2)} ${re(p,2)} ${re(Math.max(0,100-c-p-u),2)} ${re(u,2)}  0  0
`),r<s-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};$.iostat=e=>{let t=e.sh.procs.list,n={};for(let r of t)r.wr&&(n[r.disk,r.dev??"vdb"]=(n[r.dev??"vdb"]??0)+r.wr);let s=t.filter(r=>r.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${X("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${re((s?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${re((s?38.4:.3).toFixed(2),5)}    0.00   ${re((s?53.66:94.66).toFixed(2),5)}

`+et([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(te(e)?.disks??[]).map(r=>{let o=n[r.name]??14;return[r.name,o>1e3?"3.10":"0.42","18.20",(o/118).toFixed(2),yt(o).toFixed(2),o>1e3?"91.40":"0.88",o>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};$.iotop=e=>{if(!oe(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,s)=>s.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${ce(t.reduce((n,s)=>n+s.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${re(n.pid,7)} be/4 ${Qe(n.user.slice(0,8),8)}  0.00 B/s ${re(ce(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};$.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};$.renice=e=>{let t=e.args.filter(o=>!["-n","-p","--priority"].includes(o)),n=+t[0],s=0,r=t[1]==="-u"?e.sh.procs.list.filter(o=>o.user===t[2]).map(o=>o.pid):t.slice(1);if(Number.isNaN(n)||!r.length)throw new H("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let o of r){let i=e.sh.procs.get(o);if(!i){e.err(`renice: failed to get priority for ${o} (process ID): No such process
`),s=1;continue}if(!oe(e)&&(i.user!==e.who.name||n<i.ni)){e.err(`renice: failed to set priority for ${i.pid} (process ID): ${i.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),s=1;continue}e.out(`${i.pid} (process ID) old priority ${i.ni}, new priority ${n}
`),i.ni=n}return s};$.ionice=async e=>{let[t,n]=P(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let s=e.sh.procs.get(t.p);if(!s)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(s.idle?`idle
`:`none: prio 4
`),0;if(!oe(e)&&s.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(s.idle=!0,s.wr=Math.round((s.wr??0)*.08),s.stat="S"),e.sh.note("ionice",s.name)};$.strace=async e=>{let[t,n]=P(e,"p:fe:tTc");if(!t.p&&!n.length)throw new H(`strace: must have PROG [ARGS] or -p PID
Try 'strace -h' for more information.`);if(t.p){let r=e.sh.procs.get(t.p);if(!r)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): No such process
`),1;if(!oe(e)&&r.user!==e.who.name)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): Operation not permitted
`),1;e.err(`strace: Process ${t.p} attached
`),e.sh.note("strace",r.name);let o=r.trace??["epoll_wait(8, [], 512, 5000) = 0"];try{for(let i=0;i<400;i++)e.err(o[i%o.length]+`
`),await e.wait(r.trace?450:900)}finally{e.err(`strace: Process ${t.p} detached
`)}return 0}e.err(`execve("/usr/bin/${n[0]}", ["${n.join('", "')}"], 0x7ffd /* 24 vars */) = 0
openat(AT_FDCWD, "/etc/ld.so.cache", O_RDONLY|O_CLOEXEC) = 3
openat(AT_FDCWD, "/lib/x86_64-linux-gnu/libc.so.6", O_RDONLY|O_CLOEXEC) = 3
`);for(let r of n.slice(1))r[0]!=="-"&&e.err(`openat(AT_FDCWD, "${r}", O_RDONLY) = ${e.vfs.exists(e.abs(r))?3:"-1 ENOENT (No such file or directory)"}
`);e.sh.note("strace",n[0]);let s=await e.sh.invoke(n,e.io);return e.err(`exit_group(${s}) = ?
+++ exited with ${s} +++
`),s};$.ulimit=e=>{let t=e.args.join(" "),n=e.sh.ul??={n:1024},s=/-n (\d+)/.exec(t);if(s)return n.n=+s[1],0;/-n/.test(t)?e.out(n.n+`
`):/-a/.test(t)?e.out(`core file size              (blocks, -c) 0
open files                          (-n) ${n.n}
max user processes                  (-u) 15489
stack size                  (kbytes, -s) 8192
virtual memory              (kbytes, -v) unlimited
`):e.out(`unlimited
`)};$.auditctl=e=>{let t=te(e),[n]=P(e,"w:p:k:lDW:");if(!oe(e))return e.err(`You must be root to run this program.
`),4;let s=t.audit??=[];if(n.l)return e.out(s.length?s.map(r=>`-w ${r.path} -p ${r.p} -k ${r.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return s.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new H(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};$.augenrules=e=>{let t=te(e);if(!oe(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,s]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let r of s.data.split(`
`)){let o=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(r);o&&t.audit.push({path:o[1],p:o[2]??"rwxa",k:o[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};$.ausearch=e=>{let t=te(e),[n]=P(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!oe(e))return e.err(`Error opening config file (Permission denied)
`),1;let s=(t.auditlog??[]).filter(r=>(!n.k||r.k===n.k)&&(!n.f||r.path.includes(n.f)));if(!s.length)return e.out(`<no matches>
`),1;e.out(s.map(r=>`----
time->${X("%a %b %e %H:%M:%S %Y",r.t)}
type=PATH msg=audit(${Math.floor(r.t/1e3)}.214:${r.n}): item=0 name="${r.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(r.t/1e3)}.214:${r.n}): arch=x86_64 syscall=openat success=yes comm="${r.comm}" exe="${r.exe}" uid=${n.i?r.user:r.uid} auid=${n.i?r.auid:r.auidn} key="${r.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function Ds(e){e.on((t,n)=>{let s=e.sys;for(let r of s?.audit??[])if(n===r.path||n.startsWith(r.path+"/")){let o=s.auditlog??=[];if(o.at(-1)?.path===n&&o.at(-1).t>s.now()-400)continue;let i=s.w.sh?.user?.name??"root";o.push({t:s.now(),path:n,k:r.k,n:880+o.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:i,uid:s.users[i]?.uid??0,auid:s.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}$["fail2ban-client"]=e=>{let t=te(e);if(!oe(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},s=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(u=>u.data).join(`
`),r=/\[sshd\][^[]*enabled\s*=\s*true/.test(s),o=+(/maxretry\s*=\s*(\d+)/.exec(s)?.[1]??5);if(r&&!n.sshd){let u={};for(let c of t.journal){let p=/Failed password .* from (\S+)/.exec(c.msg);p&&(u[p[1]]=(u[p[1]]??0)+1)}n.sshd={fail:Object.values(u).reduce((c,p)=>c+p,0),ban:Object.keys(u).filter(c=>u[c]>=o)}}r||delete n.sshd;let[i,a,l,d]=e.args;if(i==="status"&&!a)return e.out(`Status
|- Number of jail:	${Object.keys(n).length}
\`- Jail list:	${Object.keys(n).join(", ")}
`),0;if(i==="status")return n[a]?(e.out(`Status for the jail: ${a}
|- Filter
|  |- Currently failed:	2
|  |- Total failed:	${n[a].fail}
|  \`- Journal matches:	_SYSTEMD_UNIT=sshd.service + _COMM=sshd
\`- Actions
   |- Currently banned:	${n[a].ban.length}
   |- Total banned:	${n[a].ban.length}
   \`- Banned IP list:	${n[a].ban.join(" ")}
`),e.sh.note("jail",a),0):(e.err(`Sorry but the jail '${a}' does not exist
`),255);if(i==="set"&&(l==="unbanip"||l==="banip")){let u=n[a]?.ban??[];return l==="banip"?u.includes(d)||u.push(d):n[a].ban=u.filter(c=>c!==d),e.out(`1
`),e.sh.note(l,d),0}return i==="reload"?(delete n.sshd,e.out(`OK
`),0):(e.err(`Usage: fail2ban-client status [JAIL] | set JAIL unbanip IP | reload
`),255)};$.telnet=e=>{let[t,n="23"]=e.args.filter(i=>i[0]!=="-");if(!t)throw new H("Usage: telnet HOST [PORT]");let s=["localhost","127.0.0.1",e.sh.host].includes(t),r=s?"127.0.0.1":e.sh.net.dns?.[t]??t;if(e.out(`Trying ${r}...
`),!(s?e.sh.net:e.sh.net.remote?.[t]?.net)?.listen?.some(i=>i.port===+n))return e.err(`telnet: Unable to connect to remote host: Connection refused
`),1;e.out(`Connected to ${t}.
Escape character is '^]'.
`),+n==23?e.out(`Ubuntu 24.04.1 LTS

${e.sh.host} login: 
[simulation] From here on, everybody on the network could read your name and your password.
`):+n==22&&e.out(`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`Connection closed by foreign host.
`),e.sh.note("telnet",n)};var Ls=[["Services","Login services without encryption","An old login service without encryption is running (telnet)",e=>e.isActive("telnetd.service")],["Services","Services that a server does not need","The printing service runs on a server",e=>e.isActive("cups.service")],["File permissions","Programs with the SUID bit","Unknown program with the SUID bit in /usr/local or /opt",(e,t)=>["/usr/local","/opt"].some(n=>[...t.descend(n,null)].some(s=>s.node.t==="f"&&s.node.mode&2048))],["File permissions","Files that everybody can change","A file in /etc, /opt or /usr/local can be changed by everybody",(e,t)=>["/etc","/opt","/usr/local"].some(n=>[...t.descend(n,null)].some(s=>s.node.t==="f"&&s.node.mode&2))],["SSH","Login as root","root may log in (PermitRootLogin)",e=>String(e.sshd?.permitrootlogin??"yes")!=="no"],["Banners","Legal notice before the login","No legal notice before the login (Banner)",e=>!e.sshd?.banner||e.sshd.banner==="none"],["Accounts","Length of new passwords","Short passwords are allowed (pwquality minlen)",(e,t)=>!(+(/^\s*minlen\s*=\s*(\d+)/m.exec(t.tryGet("/etc/security/pwquality.conf")?.data??"")?.[1]??8)>=12)],["Logging","Watching important files","Nobody watches the important files (auditd rules)",e=>!e.audit?.length],["Logging","Protection against guessing","Nothing blocks people who guess passwords (fail2ban)",(e,t)=>!e.isActive("fail2ban.service")||!/\[sshd\][^[]*enabled\s*=\s*true/.test([t.tryGet("/etc/fail2ban/jail.local")?.data,...[...t.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(n=>n.data)].join(`
`))]];$.lynis=async e=>{let t=te(e);if(e.args[0]!=="audit"||e.args[1]!=="system")return e.out(`Usage: lynis audit system [--quick]

Looks at the whole computer and says what could be safer. It changes nothing.
`),e.args.length?1:0;if(!oe(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=Ls.map(([i,a,l,d])=>[i,l,d(t,e.vfs),a]);e.out(`[+] Checking this computer
`);let s="";for(let[i,,a,l]of n)i!==s&&(e.out(`
[+] ${i}
------------------------------------
`),s=i),e.out(`  - ${l.padEnd(46)} [ ${a?q.red+"WARNING"+q.r:q.grn+"OK"+q.r} ]
`),await e.wait(120);let r=n.filter(i=>i[2]),o=94-r.length*6;e.out(`
================================================================================

  Warnings (${r.length}):
  ----------------------------
${r.map(([,i])=>`  ! ${i}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${o} [${"#".repeat(Math.round(o/5)).padEnd(20)}]
  Tests performed : ${Ls.length}
`),e.sh.note("lynis",o)};$.gpg=async e=>{let[t,n]=P(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let s=n[0];if(!s||n.length>1)return e.err(`gpg: ${s?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let r=p=>p.bin?p.data:unescape(encodeURIComponent(p.data));if(t.c){let p=e.vfs.get(e.abs(s),{who:e.who});e.vfs.read(e.abs(s),e.who);let f=t.P;if(!f&&(f=await e.term.ask("Enter passphrase: ",{secret:!0}),f!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!f)return e.err(`gpg: no passphrase given
`),2;let h=[...f].reduce((w,v)=>w*31+v.charCodeAt(0)>>>0,7),g=r(p),m="SIM-GPG1"+String.fromCharCode(h&255,h>>8&255);for(let w=0,v=h;w<g.length;w++)v=v*1103515245+12345>>>0,m+=String.fromCharCode(g.charCodeAt(w)^v>>16&255);let b=e.abs(t.o??s+".gpg");return e.vfs.write(b,m+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",b),0}let o=e.vfs.get(e.abs(s),{who:e.who});if(!o.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let a=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((p,f)=>p*31+f.charCodeAt(0)>>>0,7);if(o.data.charCodeAt(8)!==(a&255)||o.data.charCodeAt(9)!==(a>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let l="",d=o.data.slice(10,-1);for(let p=0,f=a;p<d.length;p++)f=f*1103515245+12345>>>0,l+=String.fromCharCode(d.charCodeAt(p)^f>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let u=!/[\x00-\x08\x0e-\x1f]/.test(l),c=u?decodeURIComponent(escape(l)):l;t.o?(e.vfs.write(e.abs(t.o),c,e.who,{bin:!u}),e.sh.note("wrote",e.abs(t.o))):e.out(c),e.sh.note("gpg","opened")};var ye=(e,t,n,s="multi-user.target",r)=>`[Unit]
Description=${e}
${r?`Documentation=${r}
`:""}${t?t+`
`:""}
[Service]
${n}
${s?`
[Install]
WantedBy=${s}
`:""}`,Ht=(e,t)=>`[Unit]
Description=${e}

[Timer]
${t}

[Install]
WantedBy=timers.target
`,Pr={"ssh.service":[ye("OpenBSD Secure Shell server","After=network.target auditd.service",`EnvironmentFile=-/etc/default/ssh
ExecStartPre=/usr/sbin/sshd -t
ExecStart=/usr/sbin/sshd -D $SSHD_OPTS
ExecReload=/usr/sbin/sshd -t
ExecReload=/bin/kill -HUP $MAINPID
KillMode=process
Restart=on-failure
Type=notify`,"multi-user.target","man:sshd(8) man:sshd_config(5)"),802,{id:"sshd",name:"sshd",cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",check:e=>{let t=Xe(e.vfs)._errors;return t.length?[...t,`/etc/ssh/sshd_config: terminating, ${t.length} bad configuration options`]:null},up:e=>{e.sshd=Xe(e.vfs),e.listen("ssh.service",!0),e.log("sshd",`Server listening on 0.0.0.0 port ${e.sshd.port}.`,{pid:e.st("ssh.service").pid,unit:"ssh.service"})},ports:e=>[{port:+(e.sshd??Xe(e.vfs)).port}]}],"nginx.service":[ye("A high performance web server and a reverse proxy server","After=network-online.target nss-lookup.target",`Type=forking
PIDFile=/run/nginx.pid
ExecStartPre=/usr/sbin/nginx -t -q
ExecStart=/usr/sbin/nginx -g 'daemon on; master_process on;'
ExecReload=/usr/sbin/nginx -g 'daemon on; master_process on;' -s reload
TimeoutStopSec=5
KillMode=mixed`,"multi-user.target","man:nginx(8)"),934,{name:"nginx",cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",workers:2,wcmd:"nginx: worker process",ports:[{port:80}],check:e=>{let t=on(e.vfs);return t.length?[...t,"nginx: configuration file /etc/nginx/nginx.conf test failed"]:e.net.listen.find(s=>s.port===80&&s.unit!=="nginx.service"&&s.name!=="nginx")?["nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)","nginx: [emerg] still could not bind()"]:null}}],"cron.service":[ye("Regular background program processing daemon","After=remote-fs.target nss-user-lookup.target",`EnvironmentFile=-/etc/default/cron
ExecStart=/usr/sbin/cron -f -P $EXTRA_OPTS
IgnoreSIGPIPE=false
KillMode=process
Restart=on-failure`,"multi-user.target","man:cron(8)"),701,{name:"cron",cmd:"/usr/sbin/cron -f -P",hello:["(CRON) INFO (pidfile fd = 3)","(CRON) INFO (Skipping @reboot jobs -- not system startup)"]}],"rsyslog.service":[ye("System Logging Service","",`Type=notify
ExecStart=/usr/sbin/rsyslogd -n -iNONE
StandardOutput=null
Restart=on-failure`,"multi-user.target","man:rsyslogd(8)"),718,{id:"rsyslogd",name:"rsyslogd",user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE"}],"harbour-sync.service":[ye("Pulls shipping manifests from the depots","After=network-online.target",`ExecStart=/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf
Restart=always
RestartSec=5`),1184,{name:"harbour-sync",ports:[{port:8712,addr:"127.0.0.1"}]}],"systemd-journald.service":[ye("Journal Service","",`ExecStart=/usr/lib/systemd/systemd-journald
Restart=always`,""),391],"systemd-networkd.service":[ye("Network Configuration","","ExecStart=/usr/lib/systemd/systemd-networkd"),588],"systemd-resolved.service":[ye("Network Name Resolution","","ExecStart=/usr/lib/systemd/systemd-resolved"),612,{ports:[{port:53,addr:"127.0.0.53",proto:"udp"}]}],"systemd-logind.service":[ye("User Login Management","","ExecStart=/usr/lib/systemd/systemd-logind",""),733],"dbus.service":[ye("D-Bus System Message Bus","","ExecStart=/usr/bin/dbus-daemon --system",""),706],"systemd-timesyncd.service":[ye("Network Time Synchronization","",`ExecStart=/usr/lib/systemd/systemd-timesyncd
Restart=always`),655],"logrotate.service":[ye("Rotate log files","",`Type=oneshot
ExecStart=/usr/sbin/logrotate /etc/logrotate.conf`,""),0],"logrotate.timer":[Ht("Daily rotation of log files",`OnCalendar=daily
AccuracySec=1h
Persistent=true`),0,{last:"day"}],"man-db.service":[ye("Daily man-db regeneration","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"man-db.timer":[Ht("Daily man-db regeneration",`OnCalendar=daily
Persistent=true`),0,{last:"day"}],"fstrim.service":[ye("Discard unused blocks","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"fstrim.timer":[Ht("Discard unused filesystem blocks once a week",`OnCalendar=weekly
Persistent=true`),0,{last:"week"}],"apt-daily.service":[ye("Daily apt download activities","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"apt-daily.timer":[Ht("Daily apt download activities",`OnCalendar=*-*-* 6,18:00
Persistent=true`),0,{last:"morning"}],"multi-user.target":[`[Unit]
Description=Multi-User System
`,0],"timers.target":[`[Unit]
Description=Timer Units
`,0],"rescue.target":[`[Unit]
Description=Rescue Mode
`,0]},jr=/journald|logind|dbus/;function Ur(){return[{name:"vda",size:"40G",kb:41943040,parts:[{name:"vda1",size:"39.9G",kb:40470732,used:31162464,fs:"ext4",label:"root",uuid:"3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44"},{name:"vda14",size:"4M",kb:4096},{name:"vda15",size:"106M",kb:106832,used:6186,fs:"vfat",uuid:"8C2A-41F0"}]},{name:"vdb",size:"100G",kb:104857600,parts:[{name:"vdb1",size:"100G",kb:102626232,used:18473720,fs:"ext4",label:"srv",uuid:"b71e4d0f-2c86-49a3-9d15-0f8e6a3b5c21"}]}]}function js(e,{admin:t=!1}={}){let n=e.vfs,s=e.now(),r=new ft(e,{boot:Date.UTC(2026,9,8,3,2,6)});n.sys=e.sys=r,r.admin=t,r.disks=Ur(),r.mounts=[{dev:"vda1",at:"/"},{dev:"vda15",at:"/boot/efi"},{dev:"vdb1",at:"/srv"}];for(let u of["vda","vda1","vda14","vda15","vdb","vdb1"])t&&n.put("/dev/"+u,{data:"",mode:432,group:"disk"});if(t&&n.put("/boot/efi",{type:"d",mode:448}),!t)return r;let o=(u,c,p={})=>n.put(u,{data:c,mtime:s-40*864e5,...p});for(let u of["cron","rsyslogd","logrotate"])o("/usr/sbin/"+u,xe+u,{bin:!0,mode:493});for(let u of["systemd-journald","systemd-networkd","systemd-resolved","systemd-logind","systemd-timesyncd"])o("/usr/lib/systemd/"+u,xe,{bin:!0,mode:493});o("/opt/harbour-sync/agent.py",`#!/usr/bin/env python3
# Harbour sync agent. Reads its settings from /etc/harbour-sync/sync.conf
`,{mode:493}),o("/usr/sbin/nologin",xe+"nologin",{bin:!0,mode:493}),o("/usr/bin/zsh",xe+"zsh",{bin:!0,mode:493}),o("/etc/logrotate.conf",`# see "man logrotate" for details
weekly
rotate 4
create
include /etc/logrotate.d
`),o("/etc/rsyslog.d/50-default.conf",`# Default rules for rsyslog. First match on the left, file on the right.
auth,authpriv.*			/var/log/auth.log
*.*;auth,authpriv.none		-/var/log/syslog
kern.*				-/var/log/kern.log
`);for(let u of[".bashrc",".profile",".bash_logout"])o("/etc/skel/"+u,n.tryGet("/home/learner/"+u)?.data??"");n.put("/etc/sudoers.d",{type:"d",mode:488}),o("/etc/sudoers.d/README",`# Files in this folder are read by sudo. File names with a dot or a ~ are skipped.
# Edit them with: visudo -f /etc/sudoers.d/NAME
`,{mode:288}),n.get("/etc/sudoers").data+=`
@includedir /etc/sudoers.d
`,n.put("/var/spool/cron/crontabs",{type:"d",mode:984,group:"crontab"}),n.put("/var/mail",{type:"d",mode:1533,group:"mail"}),n.put("/var/log/journal",{type:"d",group:"systemd-journal",mode:1517}),o("/etc/default/ssh",`# Default settings for the ssh service
SSHD_OPTS=
`),o("/etc/ssh/ssh_host_ed25519_key.pub",`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa("hk"+e.host).replace(/=/g,"").slice(0,22)}aQ7 root@${e.host}
`),e.users._groups.crontab=105,e.users._groups.mail=8,e.users._groups.disk=6,e.users._groups["systemd-journal"]=999;for(let[u,c]of Object.entries(e.users))u!=="_groups"&&["www-data","syslog","nobody"].includes(u)&&(c.shell="/usr/sbin/nologin");e.users.marcus.shell="/bin/zsh",e.procs.add({pid:655,user:"systemd+",cmd:"/usr/lib/systemd/systemd-timesyncd",name:"systemd-timesyn",stat:"Ssl"});for(let[u,[c,p,f={}]]of Object.entries(Pr)){o("/usr/lib/systemd/system/"+u,c,{mtime:Date.UTC(2026,3,8)});let h=864e5,g=Math.floor(s/h)*h;r.meta[u]={...f,last:{day:g,week:g-2*h,morning:g+6*36e5}[f.last]};let m=p||u.endsWith(".timer")||u.endsWith(".target")&&u!=="rescue.target",b=r.unit(u);if(r.state[u]={active:m?"active":"inactive",sub:m?u.endsWith(".timer")?"waiting":u.endsWith(".target")?"active":"running":"dead",pid:p||null,name:e.procs.get(p)?.name,since:m?r.boot+4e3+p%90*100:null,n:0,cmd:b.cfg.Service?.ExecStart?.at(-1)},p&&(e.procs.get(p).unit=u),p&&!jr.test(u)||u.endsWith(".timer"))for(let w of r.wants(b))n.put(`/etc/systemd/system/${w}.wants/${u}`,{type:"l",target:"/usr/lib/systemd/system/"+u,mtime:r.boot-9e8})}for(let u of e.procs.list)u.name==="nginx"&&(u.unit="nginx.service");let i={22:"ssh.service",80:"nginx.service",8712:"harbour-sync.service",53:"systemd-resolved.service"};for(let u of e.net.listen)u.unit=i[u.port];r.sshd=Xe(n),r.sshd.port=String(r.sshd.port);let a=n.tryGet("/var/log/syslog")?.data??"",l=n.tryGet("/var/log/auth.log")?.data??"";r.seed(l),r.seed(a);let d=(u,c,p=6)=>r.log("kernel",c,{t:r.boot+u,pri:p,quiet:!0,fac:"kern"});d(-6e3,"Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC"),d(-5900,"Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro quiet"),d(-5e3,"Memory: 4001280K/4193784K available"),d(-4200,"virtio_blk virtio2: [vda] 83886080 512-byte logical blocks (42.9 GB/40.0 GiB)"),d(-4100,"virtio_blk virtio3: [vdb] 209715200 512-byte logical blocks (107 GB/100 GiB)"),d(-3e3,"EXT4-fs (vda1): mounted filesystem 3f0c8a52 ro with ordered data mode"),d(-900,"EXT4-fs (vdb1): mounted filesystem b71e4d0f r/w with ordered data mode"),d(-200,"virtio_net virtio0 eth0: renamed from ens3");for(let u of["systemd-journald","rsyslog","cron","ssh","nginx","harbour-sync"])r.log("systemd",`Started ${u}.service - ${r.desc(u+".service")}.`,{t:r.boot+4e3,pid:1,unit:u+".service",quiet:!0});return r.log("sshd","Server listening on 0.0.0.0 port 22.",{t:r.boot+4100,pid:802,quiet:!0}),r.sort(),r}var Wt=e=>{let t=/^(\d+(?:\.\d+)?)\s*(s|m|h|d)$/.exec(String(e??"0s"));return t?t[1]*{s:1e3,m:6e4,h:36e5,d:864e5}[t[2]]:0},_r=e=>{let t=/^([\d.]+)([KMG])$/.exec(e);return Math.round(t[1]*{K:1024,M:1048576,G:1073741824}[t[2]])},Ps=e=>e.replace(/\/[^/]*$/,"");function Us(e,t){let n=e.sys,s=e.vfs,r={vfs:s,sh:{users:e.users,now:e.now}};for(let[i,a]of Object.entries(t.groups??{}))e.users._groups[i]=a,Ee(r,i);for(let[i,a]of Object.entries(t.users??{})){if(a===null){let d=e.users[i]?.groups??[];delete e.users[i],Ce(r,i),d.forEach(u=>Ee(r,u));continue}let l=e.users[i];l?Object.assign(l,a,{groups:[...new Set([l.group,...a.groups??l.groups.slice(1)])]}):(e.users._groups[i]??=a.uid,e.users[i]={gid:a.uid,group:i,home:"/home/"+i,shell:"/bin/bash",gecos:"",password:null,last:20380,...a,groups:[i,...a.groups??[]]},a.home!=="/nonexistent"&&!a.nohome&&s.put(e.users[i].home,{type:"d",owner:i,mode:488,mtime:e.now()-9e8})),Ee(r,i);for(let d of e.users[i].groups)Ee(r,d);Ce(r,i)}for(let i of t.files??[])i.size&&(s.get(i.path).fake=_r(i.size));if(!n.admin)return;n.reload(),e.sys.rules=[],n.loadRules(),n.sshd=Xe(s);for(let i of t.disks??[])n.disks.push({parts:[],...i}),s.put("/dev/"+i.name,{data:"",mode:432,group:"disk"});t.used&&(n.disks[0].parts[0].used=t.used),t.inodes&&(n.inodes=t.inodes);for(let[i,a]of Object.entries(t.crontabs??{}))s.put("/var/spool/cron/crontabs/"+i,{data:a,owner:i,group:"crontab",mode:384,mtime:e.now()-9e8});for(let i of t.journal??[])n.log(i.id,i.msg,{t:i.at?Date.parse(i.at+"Z"):e.now()-Wt(i.ago),pri:i.pri??6,pid:i.pid,unit:i.unit&&Me(i.unit),boot:i.boot??0,quiet:!0});let o=[];for(let i of t.services??[]){let a=Me(i.unit);n.meta[a]={...n.meta[a]??{},...i};let l=n.unit(a);if(i.http&&Object.assign(e.net.http,Object.fromEntries(Object.entries(i.http).map(([u,c])=>[u,typeof c=="string"?{body:c,type:"text/plain"}:c]))),i.enabled)for(let u of n.wants(l))s.put(`/etc/systemd/system/${u}.wants/${a}`,{type:"l",target:n.file(a).path,mtime:e.now()-8e8});if(i.enabled===!1)for(let u of n.wants(l)){let c=`/etc/systemd/system/${u}.wants/${a}`;s.tryGet(c,{follow:!1})&&s.remove(c,null)}let d=n.val(l,"Service","ExecStart");if(i.state==="inactive"&&n.isActive(a)){let u=n.journal.length;n.stop(a),n.journal.length=u,n.st(a).since=e.now()-Wt(i.since??"2h")}if(i.state==="active"&&!n.isActive(a)&&(a.endsWith(".timer")?n.set(a,"active","waiting"):n.run(a,l,d,i.id??d.split(/\s+/)[0].split("/").pop()),n.st(a).since=e.now()-Wt(i.since??"3d"),n.log("systemd",`Started ${a} - ${n.desc(a)}.`,{t:n.st(a).since,pid:1,unit:a,quiet:!0})),i.state==="failed"){if(n.isActive(a)){let f=n.journal.length;n.stop(a),n.journal.length=f}let u=new Set(n.journal),c=s.tryGet("/var/log/syslog"),p=c?.data;o.push(n.start(a).then(()=>{let f=Wt(i.since??"2h");c&&(c.data=p);for(let h of n.journal)u.has(h)||(h.t-=f);n.st(a).since-=f,n.st(a).n=0,n.sort()}))}}for(let i of t.copies??[]){let a=new Map;for(let l of i.to)for(let d of s.descend(i.from,null)){let u=d.path.slice(i.from.length);if((i.skip??[]).some(p=>u.startsWith(p)))continue;let c=l+u;if(d.node.t==="d"){s.put(c,{type:"d",owner:d.node.u,group:d.node.g,mode:d.node.mode,mtime:d.node.m});continue}if(a.has(u)){let p=a.get(u);p.links++,s.get(Ps(c)).c.set(c.split("/").pop(),p)}else a.set(u,s.put(c,{data:d.node.data,bin:d.node.bin,owner:d.node.u,group:d.node.g,mode:d.node.mode,mtime:d.node.m}))}}for(let i of t.removed??[]){let a=s.get(i);a.links>1&&a.links--,s.get(Ps(i)).c.delete(i.split("/").pop())}if(t.pkgs){n.pkgs={};for(let[i,a]of Object.entries(t.pkgs)){n.pkgs[i]={st:"ii",ver:"1.0",d:i,...a},n.pkgs[i].st!=="ii"&&(e.missing2=[...e.missing2??[],i]);for(let[l,d]of Object.entries(a.conf??{}))n.pkgs[i].st!=="un"&&!s.tryGet(l)&&s.put(l,{data:d});for(let l of a.files??[])n.pkgs[i].st==="ii"&&!s.tryGet(l)?s.put(l,{data:xe+i,bin:!0,mode:493}):n.pkgs[i].st!=="ii"&&s.tryGet(l)&&s.remove(l,null)}}if(t.net){e.net.up.push(...t.net.up??[]),Object.assign(n,structuredClone(t.net));for(let i of n.nics)i.up??=!0}t.lvm&&(n.lvm=structuredClone(t.lvm));for(let i of n.lvm?.lv??[])i.uuid??="5c3e1a72-0b4d-4f6e-9a18-"+(i.name+"cafe0123456").replace(/[^0-9a-f]/g,"0").slice(0,12).padEnd(12,"0"),s.put(`/dev/${i.vg}/${i.name}`,{data:"",mode:432,group:"disk"});for(let[i,a]of Object.entries(t.mounts??{})){s.exists(a)||s.put(a,{type:"d"});let l=s.get(a),d=l.c;if(!bt(s,n,i,a))for(let[c,p]of d)l.c.set(c,p)}if(t.perf&&(n.perf=!0,Object.assign(n,t.perf)),t.auditlog&&Ds(s),t.emergency){n.emergency=!0;for(let i of Object.keys(n.state))if(n.isActive(i)&&i.endsWith(".service")&&!/journald|networkd|resolved|logind|dbus|timesyncd/.test(i)){let a=n.journal.length;n.stop(i),n.journal.length=a,Object.assign(n.st(i),{since:null,exit:null,lastPid:null,cmd:void 0})}}for(let i of t.holds??[]){let a=s.tryGet(i.path);n.open.push({unit:i.unit,pid:i.pid,path:i.path,node:a})}n.sort(),e.ready=Promise.all(o)}var ve=Date.UTC(2026,10,18,9,14,6);function $t(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var me=(e,t)=>t[Math.floor(e()*t.length)],Fs=(e,t)=>{let n=e()*t.reduce((s,r)=>s+r[1],0);for(let[s,r]of t)if((n-=r)<=0)return s;return t[0][0]},lt=e=>X("%b %e %H:%M:%S",e);function Fr(e,{compromised:t=!1}={}){let n=$t(77),s=[],r=ve-3*864e5-5e6,o=38110,i=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],a=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let l=0;l<412&&(r+=6e4*(.4+n()*20)*(n()<.7?.25:2.2),!(r>ve-9e5));l++){o+=1+Math.floor(n()*5);let d=(c,p)=>s.push(`${lt(r)} ${e} ${c} ${p}`),u=n();if(u<.66){let c=Fs(n,i),p=me(n,a),f=32768+Math.floor(n()*28e3),h=["root","deploy"].includes(p);h||d(`sshd[${o}]:`,`Invalid user ${p} from ${c} port ${f}`),d(`sshd[${o}]:`,`Failed password for ${h?"":"invalid user "}${p} from ${c} port ${f} ssh2`),n()<.4&&d(`sshd[${o}]:`,`Connection closed by ${h?"authenticating":"invalid"} user ${p} ${c} port ${f} [preauth]`)}else if(u<.84)d(`CRON[${o}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),d(`CRON[${o}]:`,"pam_unix(cron:session): session closed for user root");else if(u<.93){let c=me(n,["ops","ops","priya","marcus"]),p={ops:"10.20.4.8",priya:"10.20.4.52",marcus:"10.20.4.66"}[c];d(`sshd[${o}]:`,`Accepted publickey for ${c} from ${p} port ${4e4+Math.floor(n()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),d(`sshd[${o}]:`,`pam_unix(sshd:session): session opened for user ${c}(uid=${{ops:1001,priya:1002,marcus:1003}[c]}) by ${c}(uid=0)`)}else d("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${me(n,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let l=Date.UTC(2026,10,18,2,0,0),d=s.filter(f=>Date.parse(f.slice(0,15)+" 2026 UTC")>=l),u=s.slice(0,s.length-d.length),c=[],p=l;for(let f=0;f<38;f++)p+=2e3+Math.floor(n()*4e3),c.push(`${lt(p)} ${e} sshd[${40100+f}]: Failed password for deploy from 198.51.100.201 port ${50100+f*7} ssh2`);return p+=3e3,c.push(`${lt(p)} ${e} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${lt(p)} ${e} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${lt(p+156e4)} ${e} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...u,...c,...d].join(`
`)+`
`}return s.join(`
`)+`
`}function _s(e,t=1,n=340,s=5){let r=$t(s),o=[],i=ve-t*864e5,a=(t*864e5-6e5)/n,l=[["systemd[1]:",()=>`Started ${me(r,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${me(r,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>me(r,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>me(r,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>me(r,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let d=0;d<n;d++){i+=a*(.3+r()*1.4);let u=Fs(r,l.map(c=>[c,c[2]]));o.push(`${lt(Math.min(i,ve-4e3))} ${e} ${u[0].replace("41000",41e3+d)} ${u[1]()}`)}return o.join(`
`)+`
`}function zr({compromised:e=!1,n:t=640}={}){let n=$t(21),s=[],r=ve-864e5,o=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],i=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],a=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],l=(d,u,c,p,f)=>s.push([r,`${d} - - [${X("%d/%b/%Y:%H:%M:%S %z",r)}] "${u} HTTP/1.1" ${c} ${p} "-" "${f}"`]);for(let d=0;d<t&&(r+=864e5/t*(.2+n()*1.6),!(r>ve-6e4));d++)if(n()<.12)l(me(n,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+me(n,i),404,162,me(n,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let u=me(n,o),c=n()<.025;l("10.20."+me(n,[4,4,6,9])+"."+(20+Math.floor(n()*60)),(u[0]==="/login"&&n()<.5?"POST ":"GET ")+u[0],c?500:u[1],c?580:u[2],me(n,a))}if(e){let d=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[u,c,p,f,h,g]of d)r=Date.UTC(2026,10,18,u,c,p),l("198.51.100.201",f,h,g,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");s.sort((u,c)=>u[0]-c[0])}return s.map(d=>d[1]).join(`
`)+`
`}var zs=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+Te(900,3)+"\0\0\0\0IEND®B`",Ln=(e=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+Te(e,t)+"ÿÙ",Gs=(e="Harbourline Logistics")=>`%PDF-1.7
%âãÏÓ
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
4 0 obj
<< /Title (${e}) /Producer (DocWriter 11) >>
endobj
`+Te(700,9)+`
startxref
1184
%%EOF
`,Te=(e,t)=>{let n=$t(t),s="";for(let r=0;r<e;r++)s+=String.fromCharCode(Math.floor(n()*256));return s};function Gr(){let e=(t,n,s,r=[],o=null,i="")=>({uid:t,gid:t,group:n,groups:[n,...r],home:s,password:o,gecos:i});return{root:e(0,"root","/root",[],null,"root"),learner:e(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:e(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),priya:e(1002,"priya","/home/priya",["analysts"],null,"Priya Raman"),marcus:e(1003,"marcus","/home/marcus",["analysts"],null,"Marcus Oduya"),deploy:e(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":e(33,"www-data","/var/www",[],null,"www-data"),syslog:e(104,"syslog","/nonexistent",["adm"],null,""),nobody:e(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,priya:1002,marcus:1003,deploy:1004,syslog:104,nogroup:65534}}}var Cn=`# ~/.bashrc: executed by bash for non-login shells.

# If not running interactively, don't do anything
case $- in
    *i*) ;;
      *) return;;
esac

HISTSIZE=1000
HISTFILESIZE=2000

# colours
alias ls='ls --color=auto'
alias grep='grep --color=auto'

# some more ls aliases
alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'
`;function Hr({host:e="files01",ip:t="10.20.4.17",missing:n=[],compromised:s=!1,admin:r=!1,clock:o,remotes:i}={}){let a=performance.now(),l=o??{t:0,t0:a},d=()=>ve+(performance.now()-l.t0)+l.t,u=new ut({now:d}),c=Gr(),p=(T,y=10,A=12)=>Math.min(ve-54e4,ve-T*864e5+(y-9)*36e5+(A-14)*6e4),f=(T,y,A={})=>u.put(T,{data:y,mtime:A.mtime??p(A.d??40),...A}),h=(T,y={})=>u.put(T,{type:"d",mtime:p(y.d??60),...y});for(let T of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])h(T);h("/tmp",{mode:1023,d:0}),h("/var/tmp",{mode:1023}),h("/root",{mode:448}),u.put("/bin",{type:"l",target:"usr/bin",mtime:p(60)}),u.put("/sbin",{type:"l",target:"usr/sbin",mtime:p(60)}),u.put("/lib",{type:"l",target:"usr/lib",mtime:p(60)}),gn(u,n,Kt),f("/usr/bin/bash",xe+"bash",{bin:!0,mode:493}),u.put("/usr/bin/sh",{type:"l",target:"dash",mtime:p(60)}),f("/usr/bin/dash",xe+"dash",{bin:!0,mode:493}),f("/usr/bin/python3",xe+"python3",{bin:!0,mode:493}),f("/usr/sbin/sshd",xe,{bin:!0,mode:493}),f("/usr/sbin/nginx",xe,{bin:!0,mode:493}),f("/dev/null","",{mode:438}),f("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),f("/proc/cpuinfo",[0,1,2,3].map(T=>`processor	: ${T}
model name	: Virtual CPU @ 2.60GHz
cpu MHz		: 2593.906
cache size	: 32768 KB
cpu cores	: 2

`).join("")),f("/proc/meminfo",`MemTotal:        4001280 kB
MemFree:         1914260 kB
MemAvailable:    2817860 kB
Buffers:          118204 kB
Cached:          1021112 kB
SwapTotal:       2097148 kB
SwapFree:        2097148 kB
`),f("/proc/uptime",`3564720.11 13892110.42
`);let g=["root","daemon","bin","sys","www-data","nobody","syslog","sshd","ops","learner","priya","marcus","deploy"];f("/etc/passwd",`root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
syslog:x:104:104::/nonexistent:/usr/sbin/nologin
sshd:x:110:65534::/run/sshd:/usr/sbin/nologin
learner:x:1000:1000:Learner,,,:/home/learner:/bin/bash
ops:x:1001:1001:Operations,,,:/home/ops:/bin/bash
priya:x:1002:1002:Priya Raman,,,:/home/priya:/bin/bash
marcus:x:1003:1003:Marcus Oduya,,,:/home/marcus:/bin/zsh
deploy:x:1004:1004:Deployment:/home/deploy:/bin/bash
`),f("/etc/group",`root:x:0:
adm:x:4:syslog,learner,ops
sudo:x:27:learner,ops
www-data:x:33:deploy
shadow:x:42:
learner:x:1000:
ops:x:1001:
priya:x:1002:
marcus:x:1003:
deploy:x:1004:
analysts:x:1500:learner,priya,marcus
`),f("/etc/shadow",g.map(T=>`${T}:${["root","learner","ops","priya","marcus","deploy"].includes(T)?"$y$j9T$simulatedhash$"+btoa(T+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
`)+`
`,{mode:416,group:"shadow"}),f("/etc/sudoers",`Defaults	env_reset
Defaults	mail_badpass
root	ALL=(ALL:ALL) ALL
%sudo	ALL=(ALL:ALL) ALL
`,{mode:288}),f("/etc/hostname",e+`
`),f("/etc/hosts",`127.0.0.1 localhost
127.0.1.1 ${e}.harbourline.lab ${e}
10.20.4.17 files01.harbourline.lab files01
10.20.4.20 web01.harbourline.lab web01
10.20.4.60 backup01.harbourline.lab backup01
`),f("/etc/os-release",`PRETTY_NAME="Ubuntu 24.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.1 LTS (Noble Numbat)"
ID=ubuntu
ID_LIKE=debian
`),f("/etc/resolv.conf",`nameserver 127.0.0.53
search harbourline.lab
`),f("/etc/fstab",`# <file system> <mount point> <type> <options> <dump> <pass>
/dev/vda1  /          ext4  defaults  0 1
/dev/vda15 /boot/efi  vfat  umask=0077 0 1
/dev/vdb1  /srv       ext4  defaults  0 2
`),f("/etc/timezone",`Etc/UTC
`),f("/etc/shells",`/bin/sh
/bin/bash
/usr/bin/bash
/bin/zsh
`),f("/etc/motd",`
  Harbourline Logistics. Authorised users only. Activity is logged.

`),f("/etc/crontab",`# m h dom mon dow user  command
17 *  * * *  root  cd / && run-parts --report /etc/cron.hourly
25 6  * * *  root  run-parts --report /etc/cron.daily
*/10 * * * * root  /opt/harbour-sync/bin/sync.sh
`),f("/etc/profile",`# system-wide .profile
PATH="/usr/local/bin:/usr/bin:/bin"
export PATH
`),f("/etc/bash.bashrc",`# system-wide .bashrc
`),f("/etc/ssh/sshd_config",`# This is the sshd server system-wide configuration file.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
#AddressFamily any
#ListenAddress 0.0.0.0

# Authentication:
LoginGraceTime 2m
PermitRootLogin no
#StrictModes yes
MaxAuthTries 6

PubkeyAuthentication yes
PasswordAuthentication yes
PermitEmptyPasswords no

X11Forwarding yes
PrintMotd no
Subsystem sftp /usr/lib/openssh/sftp-server
`),f("/etc/nginx/nginx.conf",`user www-data;
worker_processes auto;
pid /run/nginx.pid;

events {
    worker_connections 768;
}

http {
    include /etc/nginx/mime.types;
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;
    include /etc/nginx/sites-enabled/*;
}
`),f("/etc/nginx/sites-available/intranet",`server {
    listen 80;
    server_name intranet.harbourline.lab;
    root /srv/www/intranet;
    index index.html;
}
`),u.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:p(33)}),f("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),f("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let T of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])h("/etc/"+T);u.get("/etc/ssl/private").mode=456,f("/var/log/auth.log",Fr(e,{compromised:s}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:ve-9e5}),f("/var/log/syslog",_s(e),{owner:"syslog",group:"adm",mode:416,mtime:ve-4e3}),f("/var/log/syslog.1",_s(e,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),f("/var/log/nginx/access.log",zr({compromised:s}),{owner:"www-data",group:"adm",mode:416,mtime:ve-6e4}),f("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
2026/11/18 07:41:55 [error] 936#936: *9034 upstream timed out (110: Connection timed out) while reading response header from upstream, client: 10.20.6.44
`,{owner:"www-data",group:"adm",mode:416,d:0}),f("/var/log/dpkg.log",`2026-11-02 06:12:41 upgrade curl:amd64 8.5.0-2.3 8.5.0-2.4
2026-11-02 06:12:42 status installed curl:amd64 8.5.0-2.4
`,{d:16}),f("/var/log/wtmp",Te(384,8),{bin:!0,d:0,group:"adm",mode:436}),f("/var/log/btmp",Te(768,12),{bin:!0,d:0,mode:432,group:"adm"}),f("/opt/harbour-sync/README.md",`# harbour-sync

Pulls shipping manifests from the depots every ten minutes.

Owner: ops@harbourline.lab
Config: /etc/harbour-sync/sync.conf
`,{d:120}),f("/opt/harbour-sync/bin/sync.sh",`#!/bin/bash
# Pull manifests from every depot listed in the config.
source /etc/harbour-sync/sync.conf
for depot in north south east; do
    echo "syncing $depot"
done
`,{mode:493,d:44}),f("/opt/harbour-sync/VERSION",`2.8.1
`,{d:44}),f("/etc/harbour-sync/sync.conf",`# harbour-sync configuration
DEPOTS="north south east"
INTERVAL=600
LOG_LEVEL=info
API_URL=http://api.harbourline.lab/v2
API_USER=svc-sync
API_PASSWORD=Cr4ne-Lantern-19
`,{d:44}),f("/srv/www/intranet/index.html",`<!doctype html>
<html>
<head><title>Harbourline intranet</title></head>
<body>
<h1>Good morning, Harbourline</h1>
<p>Next sailing: 14:20, berth 4.</p>
</body>
</html>
`,{owner:"deploy",group:"www-data",d:12}),f("/srv/www/intranet/static/app.css",`body { font-family: sans-serif; margin: 2rem; }
`,{owner:"deploy",group:"www-data",d:30}),f("/srv/www/intranet/static/logo.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 8h10L8 10H2z"/></svg>
`,{owner:"deploy",group:"www-data",d:90}),h("/srv/share",{group:"analysts",mode:1533}),f("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"priya",group:"analysts",d:21}),f("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let T=$t(9),y="";for(let A=0;A<60;A++)y+=`${8800+A},${me(T,["north","south","east","north"])},HLXU${1e5+Math.floor(T()*899999)},${900+Math.floor(T()*21e3)},${me(T,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(A/4)).padStart(2,"0")}
`;return y})(),{owner:"priya",group:"analysts",mode:436,d:3}),f("/var/backups/passwd.bak",u.get("/etc/passwd").data,{mode:384,d:1}),f("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let m={owner:"learner"};h("/home/learner",{...m,mode:488,d:0}),f("/home/learner/.bashrc",Cn,{...m,d:40}),f("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
if [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi
`,{...m,d:40}),f("/home/learner/.bash_logout",`# ~/.bash_logout
`,{...m,d:40}),f("/home/learner/welcome.txt",`Welcome to ${e}, a server at Harbourline Logistics.

This is your account for the Linux 101 labs. Nothing here is real,
so you cannot break anything that matters. Try things.

Your password for sudo is: shellschool

Lost? Type "man" and a command name, or open the Command Guide.
`,{...m,d:2}),f("/home/learner/notes.txt",`things to remember
------------------
- tab completes names
- up arrow brings back the last command
- ctrl+c stops whatever is running
- q leaves the manual
`,{...m,d:2});for(let T of["Documents","Downloads","Pictures"])h("/home/learner/"+T,{...m,d:3});f("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...m,d:5}),f("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...m,d:5}),f("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...m,d:1});for(let[T,y]of[["ops",488],["priya",493],["marcus",448],["deploy",488]])h("/home/"+T,{owner:T,mode:y,d:6}),f(`/home/${T}/.bashrc`,Cn,{owner:T});f("/home/priya/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"priya",d:2}),f("/home/priya/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"priya",mode:384,d:1}),f("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),f("/root/.bashrc",Cn),f("/root/README",`You are root. Read twice, type once.
`,{d:100});let b=new rt([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),w={"http://intranet.harbourline.lab/":{body:u.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://coffee.harbourline.lab/":{status:418,type:"text/plain",body:`I'm a teapot, short and stout.
Try the kitchen on floor 2.
`},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},v={ip:t,domain:"harbourline.lab",http:w,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","coffee.harbourline.lab":"10.20.4.25",coffee:"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(e!=="backup01"){let T=new ut({now:d});for(let y of["/usr","/etc","/home","/tmp","/var","/backups"])T.put(y,{type:"d",mtime:p(90)});gn(T,[],Kt),T.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:p(3)}),T.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:p(3)}),T.put("/etc/hostname",{data:`backup01
`}),T.put("/etc/passwd",{data:u.get("/etc/passwd").data});for(let y=1;y<=5;y++)T.put(`/backups/files01-2026-11-${12+y}.tar.gz`,{data:"\b\0"+Te(2e3+y*77,40+y),bin:!0,mtime:p(6-y,3,0)});T.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:p(1,3,5)}),v.remote={"backup01.harbourline.lab":{host:"backup01",vfs:T,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:T,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}let S={vfs:u,users:c,procs:b,net:v,now:d,host:e,skip:T=>{l.t+=T}};js(S,{admin:r});let x=T=>"SHA256:"+btoa(T+"harbourline-host-key-0123456789").replace(/[=+/]/g,"x").slice(0,43);v.self={host:e,vfs:u,users:c,procs:b,net:v,sys:S.sys,fingerprint:x(e)};for(let[T,y]of Object.entries(i??{})){let A=Wr({...y,world:{admin:!0,...y.world,host:T,ip:y.ip,clock:l}}),L={host:T,vfs:A.vfs,users:A.users,procs:A.procs,net:A.net,sys:A.sys,via:y.via,fingerprint:x(T),hostkey:y.hostkey,ready:A.ready};A.net.self=L,v.remote[T]=L,v.remote[T+".harbourline.lab"]=L,v.dns[T]=v.dns[T+".harbourline.lab"]=y.ip,v.up.push(y.ip)}return S}function Wr(e){let t=Hr({...e.world??{},remotes:e.remotes}),n=e.user??"learner";for(let[s,r]of Object.entries(e.users??{}))r&&!t.users[s]&&(t.users[s]={...r,groups:[s],group:s,home:r.home??"/home/"+s});for(let s of e.files??[])s.link?t.vfs.put(s.path,{type:"l",target:s.link,owner:s.owner??n}):t.vfs.put(s.path,{type:s.dir?"d":"f",bin:s.binary||void 0,data:s.b64?atob(s.b64):s.binary?s.content.replace(/%NOISE(\d*)%/g,(r,o)=>Te(300,+o||1)):s.content??"",owner:s.owner??n,group:s.group,mode:s.mode?parseInt(s.mode,8):void 0,mtime:t.now()-(s.age??1)*864e5});for(let s of e.procs??[])t.procs.add(s);e.conns&&(t.net.conns=e.conns);for(let s of Object.keys(e.users??{}))if(e.users[s]&&!e.users[s].keep){let r=t.users[s];r&&r.uid===e.users[s].uid&&!t.users._groups[s]&&delete t.users[s]}return Us(t,e),t.missing=t.missing2,t}var tt=(e,t,n="")=>"MZ\0\0\0\0\0\0\0ÿÿ\0\0¸\0\0\0\0\0\0\0@\0"+"\0".repeat(34)+`\0\0\0º\0´	Í!¸LÍ!This program cannot be run in DOS mode.\r\r
$\0\0\0\0\0\0\0PE\0\0d\0`+Te(e,t)+n+Te(Math.floor(e/2),t+1),Nn=()=>"PK\0\0\0\b\0"+Te(700,31);function gi({infected:e=!1}={}){let t=performance.now(),n=()=>ve+(performance.now()-t),s=new ut({now:n}),r=b=>ve-b*864e5,o=(b,w={})=>s.put(b,{type:"d",owner:"mira",mtime:r(w.d??90),...w}),i=(b,w,v={})=>{let S=s.put(b,{data:w,owner:"mira",mtime:r(v.d??12),bin:/[\0\x80-\x9f]/.test(w),...v});return v.pub&&(S.pub=v.pub),S},a="/C/Users/mira";for(let b of["/C","/C/Windows","/C/Windows/System32","/C/Windows/System32/drivers/etc","/C/Program Files","/C/Users","/C/Users/Public",a,a+"/Desktop",a+"/Documents",a+"/Downloads",a+"/Pictures",a+"/Music",a+"/AppData",a+"/AppData/Local",a+"/AppData/Roaming","/C/$Recycle.Bin"])o(b);let l="Operating system";for(let[b,w]of[["svchost.exe",5],["lsass.exe",6],["csrss.exe",7],["services.exe",8],["winlogon.exe",9],["smss.exe",10],["wininit.exe",11],["dwm.exe",12],["cmd.exe",13],["kernel32.dll",14],["ntdll.dll",15]])i("/C/Windows/System32/"+b,tt(900,w),{owner:"SYSTEM",d:60,pub:l});i("/C/Windows/explorer.exe",tt(900,16),{owner:"SYSTEM",d:60,pub:l}),i("/C/Windows/System32/drivers/etc/hosts",`# hosts
127.0.0.1 localhost
`,{owner:"SYSTEM",d:200});for(let[b,w,v,S]of[["Tidebrowser","browser.exe","Tide Software",20],["DocWriter","docwriter.exe","DocWriter Ltd",21],["Mailbox","mailbox.exe","Tide Software",22],["Tunes","tunes.exe","Lantern Audio",23]])i(`/C/Program Files/${b}/${w}`,tt(1100,S),{d:80,pub:v});i(a+"/Documents/minutes-november.docx",Nn(),{d:6}),i(a+"/Documents/quarterly-report.xlsx",Nn(),{d:9}),i(a+"/Documents/to-do.txt",`Ring the depot about container 88214
Book the dentist
Ask IT why this laptop is so slow
`,{d:1}),i(a+"/Pictures/berth4.jpg",Ln(1500,4),{d:40}),i(a+"/Pictures/team.png",zs(),{d:70}),i(a+"/Music/harbour-lights.mp3","ID3\0\0"+Te(900,17),{d:100}),i(a+"/Downloads/manual-berth-crane.pdf",Gs("Berth crane manual"),{d:20}),i(a+"/Downloads/photo-0417.jpg",Ln(1200,6),{d:8}),i(a+"/Downloads/price-list.zip",Nn(),{d:14}),i(a+"/Downloads/readme-first.txt",`Hi Mira, the invoice you asked about is attached.
Open it today please, the payment is late!
`,{d:0}),i(a+"/Downloads/invoice-4471.pdf",tt(330,25,"\0\0\0\0open_document_decoy\0http://203.0.113.50/gate\0SHELLSCHOOL{names_lie_bytes_dont}\0\0\0"),{d:0}),i(a+"/Downloads/free-ram.exe",tt(400,26),{d:3}),i(a+"/Desktop/DO NOT OPEN.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{d:2}),i(a+"/AppData/Local/WeatherNow/weather.exe",tt(700,27),{d:5}),i(a+"/AppData/Local/WeatherNow/settings.json",`{"city":"Harbourline","units":"c"}
`,{d:5}),i(a+"/AppData/Local/Tidebrowser/User Data/Saved Logins.db","SQLite format 3\0"+Te(900,28),{d:0});let d=(b,w,v={})=>({pid:b,ppid:740,name:"svchost.exe",cmd:`svchost.exe -k ${w}`,user:"SYSTEM",path:"/C/Windows/System32/svchost.exe",pub:l,desc:`Host for system services (${w})`,rss:9e3+b*37%3e4,threads:6+b%14,...v}),u=(b,w,v,S,x={})=>({pid:b,ppid:w,name:v,cmd:v,user:"SYSTEM",path:"/C/Windows/System32/"+v,pub:l,desc:S,rss:6e3+b*53%22e3,threads:4+b%12,...x}),c=(b,w,v,S,x,T,y={})=>({pid:b,ppid:w,name:v,cmd:v,user:"mira",path:S+"/"+v,pub:x,desc:T,rss:9e4,threads:24,...y}),p="/C/Program Files/Tidebrowser",f=[{pid:4,ppid:0,name:"System",cmd:"System",user:"SYSTEM",rss:140,threads:212,cpu:.4,pub:l,desc:"The kernel itself"},u(412,4,"smss.exe","Starts user sessions"),u(596,412,"csrss.exe","Core part of the desktop system"),u(668,412,"wininit.exe","Starts the background system"),u(700,412,"winlogon.exe","Handles signing in"),u(740,668,"services.exe","Starts and stops every service"),u(764,668,"lsass.exe","Checks passwords and permissions",{rss:19800,threads:11}),d(872,"DcomLaunch"),d(960,"RPCSS",{user:"NETWORK"}),d(1064,"netsvcs",{rss:58e3,threads:61,cpu:.6}),d(1120,"LocalService",{user:"LOCAL"}),d(1236,"NetworkService",{user:"NETWORK"}),d(1388,"LocalSystemNetworkRestricted"),d(1572,"WbioSvcGroup"),d(1844,"print"),u(1184,700,"dwm.exe","Draws every window on the screen",{rss:74e3,cpu:1.4,user:"DWM"}),{pid:2210,ppid:740,name:"searchindex.exe",cmd:"searchindex.exe",user:"SYSTEM",path:"/C/Windows/System32/searchindex.exe",pub:l,desc:"Builds the search index",rss:41e3,threads:18,disk:.4,cpu:.5},{pid:2388,ppid:740,name:"harbourguard.exe",cmd:"harbourguard.exe",user:"SYSTEM",path:"/C/Program Files/HarbourGuard/harbourguard.exe",pub:"Lantern Security",desc:"Antivirus. Last updated 214 days ago",rss:121e3,threads:32,cpu:.8},{pid:3020,ppid:2980,name:"explorer.exe",cmd:"explorer.exe",user:"mira",path:"/C/Windows/explorer.exe",pub:l,desc:"The desktop, taskbar and file windows",rss:98e3,threads:58,cpu:.7},c(4112,3020,"browser.exe",p,"Tide Software","Tidebrowser",{rss:312e3,threads:38,cpu:2.2,net:1.2}),c(4180,4112,"browser.exe",p,"Tide Software","Tidebrowser: graphics",{rss:14e4,cpu:.8}),c(4236,4112,"browser.exe",p,"Tide Software",'Tidebrowser: tab "Depot rota"',{rss:204e3,cpu:1.1}),c(4304,4112,"browser.exe",p,"Tide Software",'Tidebrowser: tab "Lunch menu"',{rss:166e3}),c(4520,3020,"mailbox.exe","/C/Program Files/Mailbox","Tide Software","Mailbox",{rss:188e3,net:.1,threads:31}),c(4688,3020,"docwriter.exe","/C/Program Files/DocWriter","DocWriter Ltd","DocWriter: minutes-november.docx",{rss:154e3}),c(4932,3020,"tunes.exe","/C/Program Files/Tunes","Lantern Audio","Tunes",{rss:76e3,cpu:.9})],h=new rt(f.map(b=>({cpu:0,...b})),{start:5200,critical:["System","smss.exe","csrss.exe","wininit.exe","winlogon.exe","services.exe","lsass.exe"]}),g=[{name:"Mailbox",pub:"Tide Software",cmd:"C:\\Program Files\\Mailbox\\mailbox.exe",impact:"Low"},{name:"Tunes helper",pub:"Lantern Audio",cmd:"C:\\Program Files\\Tunes\\tunes.exe /tray",impact:"Medium"},{name:"HarbourGuard",pub:"Lantern Security",cmd:"C:\\Program Files\\HarbourGuard\\harbourguard.exe",impact:"High"}];if(e){let b=a+"/AppData/Roaming/Updater";i(b+"/svch0st.exe",tt(800,41,"\0\0pool=203.0.113.50:3333\0user=wallet-77\0threads=6\0SHELLSCHOOL{one_zero_too_many}\0\0"),{d:0}),i(b+"/config.ini",`[pool]
host=203.0.113.50
port=3333
max_cpu=80
`,{d:0}),g.splice(1,0,{name:"System Updater",pub:null,cmd:"C:\\Users\\mira\\AppData\\Roaming\\Updater\\svch0st.exe",impact:"High"});let w=h.add({pid:5012,ppid:4688,name:"powershell.exe",cmd:"powershell.exe -WindowStyle Hidden",user:"mira",path:"/C/Windows/System32/powershell.exe",pub:l,desc:"Command shell, running with no window",rss:61e3,threads:14,cpu:.6}),v=()=>h.add({pid:h.next+=14,ppid:w.pid,name:"svch0st.exe",cmd:"svch0st.exe",user:"mira",path:b+"/svch0st.exe",desc:"",rss:402e3,threads:6,cpu:78,net:1.8,onKill:()=>{h.get(w.pid)&&setTimeout(()=>{h.get(w.pid)&&(v(),m.onRespawn?.())},3500)}}),S=v();S.pid=5044}let m={skin:"ws",vfs:s,procs:h,startup:g,now:n,user:"mira",userLabel:"Mira",host:"WS-07",home:a,users:{mira:{uid:1e3,gid:1e3,group:"mira",groups:["mira"],home:a},root:{uid:0,gid:0,group:"root",groups:["root"],home:"/C"}},places:[["Home",a],["Desktop",a+"/Desktop"],["Documents",a+"/Documents"],["Downloads",a+"/Downloads"],["Pictures",a+"/Pictures"],["C:","/C"],["Recycle Bin","/C/$Recycle.Bin"]],assoc:{"weather.exe":"weather","free-ram.exe":"freeram"}};return m}var Se=null,Bt=!0;try{Bt=localStorage.getItem("ss-sound")!=="off"}catch{}var wi=()=>Bt;function yi(e){Bt=e;try{localStorage.setItem("ss-sound",e?"on":"off")}catch{}e&&Ue("tick")}var Le=(e,t,n,s="sine",r=.05,o)=>{let i=Se.createOscillator(),a=Se.createGain();i.type=s,i.frequency.setValueAtTime(e,t),o&&i.frequency.exponentialRampToValueAtTime(o,t+n),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(r,t+.006),a.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(a).connect(Se.destination),i.start(t),i.stop(t+n+.02)},Hs=(e,t,n,s)=>{let r=Se.createBufferSource(),o=Se.createBuffer(1,Math.ceil(Se.sampleRate*t),Se.sampleRate),i=o.getChannelData(0);for(let d=0;d<i.length;d++)i[d]=(Math.random()*2-1)*(1-d/i.length);r.buffer=o;let a=Se.createBiquadFilter();a.type="bandpass",a.frequency.value=n;let l=Se.createGain();l.gain.value=s,r.connect(a).connect(l).connect(Se.destination),r.start(e)},Br={tick:e=>Le(1400,e,.03,"triangle",.02),open:e=>Le(320,e,.12,"sine",.03,620),close:e=>Le(520,e,.1,"sine",.025,260),snap:e=>{Hs(e,.05,2600,.16),Le(180,e,.07,"triangle",.08,90)},bad:e=>{Le(200,e,.12,"square",.02),Le(160,e+.1,.16,"square",.02)},good:e=>{Le(660,e,.16,"sine",.05),Le(990,e+.08,.24,"sine",.05)},win:e=>[523,659,784,1047,1319].forEach((t,n)=>Le(t,e+n*.085,.42,"triangle",.05)),beep:e=>Le(1e3,e,.16,"square",.03),beep3:e=>[0,.3,.6].forEach(t=>Le(1e3,e+t,.18,"square",.03)),rabbit:e=>[392,523,494,740,698,988].forEach((t,n)=>Le(t,e+n*.07,.16,"triangle",.045)),fan:e=>Hs(e,1.4,420,.05)};function Ue(e){if(Bt)try{Se??=new(window.AudioContext||window.webkitAudioContext),Se.state==="suspended"&&Se.resume(),Br[e]?.(Se.currentTime+.005)}catch{}}var qr=e=>new TextEncoder().encode(e).length;function dt(e,{ext:t=!1,fixed:n=!1,i:s=!1,flags:r=""}={}){if(n)e=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");else{let o="",i=0;for(;i<e.length;){let a=e[i];if(a==="["){let l=i+1;for(e[l]==="^"&&l++,e[l]==="]"&&l++;l<e.length&&e[l]!=="]";)e[l]==="["&&e[l+1]===":"&&(l=e.indexOf(":]",l)+1),l++;if(l>=e.length)throw new H("grep: Unmatched [, [^, [:, [., or [=",2);o+="["+Fn(e.slice(i+1,l)).replace(/\\(?![sdw\][-])/g,"\\\\").replace(/^(\^?)\]/,"$1\\]")+"]",i=l+1;continue}if(a==="\\"){let l=e[i+1]??"";i+=2,!t&&"(){}|+?".includes(l)&&l?o+=l:l==="<"||l===">"?o+="\\b":o+="\\"+l;continue}!t&&"(){}|+?".includes(a)?o+="\\"+a:!t&&a==="*"&&(o===""||o==="^")?o+="\\*":o+=a,i++}e=o}try{return new RegExp(e,r+(s?"i":""))}catch{throw new H("Invalid regular expression",2)}}$.cat=e=>{let[t,n]=P(e,"nbsAETv",{number:"n","number-nonblank":"b","squeeze-blank":"s","show-all":"A"}),s=e.input(n);t.A&&(t.E=t.T=!0);let r=0,o=!1;for(let{text:i}of s){if(!(t.n||t.b||t.s||t.E||t.T)){e.out(i);continue}for(let a of le(i))t.s&&a===""&&o||(o=a==="",t.T&&(a=a.replace(/\t/g,"^I").replace(/\r/g,"^M")),e.out(((t.b?a!=="":t.n)?String(++r).padStart(6)+"	":"")+a+(t.E?"$":"")+`
`))}return s.bad};$.tac=e=>{let t=e.input(e.args);for(let{text:n}of t)e.out(le(n).reverse().map(s=>s+`
`).join(""));return t.bad};$.rev=e=>{let t=e.input(e.args);for(let{text:n}of t)e.out(le(n).map(s=>[...s].reverse().join("")+`
`).join(""));return t.bad};var qs=e=>async t=>{let n=t.args.map((d,u)=>/^-\d+$/.test(d)&&!/^-[nc]$/.test(t.args[u-1]??"")?"-n"+d.slice(1):d),[s,r]=P({...t,args:n},"n:c:qvfF",{"lines:":"n","bytes:":"c",follow:"f"}),o=String(s.n??"10"),i=parseInt(o.replace("+",""),10);if(Number.isNaN(i))throw new H(`${t.name}: invalid number of lines: '${s.n}'`);let a=t.input(r),l=!0;for(let{name:d,text:u,path:c}of a){if((a.length>1||s.v)&&!s.q&&t.out(`${l?"":`
`}==> ${d==="-"?"standard input":d} <==
`),l=!1,s.c){let h=+s.c;t.out(e?u.slice(-h):u.slice(0,h));continue}let p=le(u),f=e?o[0]==="+"?p.slice(i-1):i?p.slice(-i):[]:(i<0,p.slice(0,i));if(t.out(f.map(h=>h+`
`).join("")),e&&(s.f||s.F)&&c){let h=u.length;for(;;){await t.wait(400);let g=t.vfs.read(c,t.who);g.length>h&&t.out(g.slice(h)),h=g.length}}}return a.bad};$.head=qs(!1);$.tail=qs(!0);$.less=async e=>{let[,t]=P(e,"NSRiFX");if(!t.length&&e.stdin==null)return e.err(`Missing filename ("less --help" for help)
`),1;let n=e.input(t);if(!n.length)return 1;let s=n.map(r=>r.text).join("");return e.tty&&e.term?await e.term.pager(s,{title:t[0]??"(standard input)",numbers:e.args.includes("-N")}):e.out(s),n.bad};$.more=$.less;$.wc=e=>{let[t,n]=P(e,"lwcmL",{lines:"l",words:"w",bytes:"c",chars:"m"}),s=!(t.l||t.w||t.c||t.m||t.L),r=e.input(n),o=r.map(({name:d,text:u})=>({name:d,l:(u.match(/\n/g)||[]).length,w:(u.match(/\S+/g)||[]).length,c:qr(u),m:[...u].length,L:Math.max(0,...le(u).map(c=>c.length))}));o.length>1&&o.push(o.reduce((d,u)=>({name:"total",l:d.l+u.l,w:d.w+u.w,c:d.c+u.c,m:d.m+u.m,L:Math.max(d.L,u.L)})));let i=["l","w","m","c","L"].filter(d=>t[d]||s&&d!=="m"&&d!=="L"),a=i.length===1&&o.length===1,l=n.length||a?Math.max(1,...o.flatMap(d=>i.map(u=>String(d[u]).length))):7;return e.out(o.map(d=>i.map(u=>String(d[u]).padStart(a?0:l)).join(" ")+(d.name==="-"?"":" "+d.name)+`
`).join("")),r.bad};$.nl=e=>{let[t,n]=P(e,"b:w:"),s=e.input(n),r=0;for(let{text:o}of s)e.out(le(o).map(i=>(i||t.b==="a"?String(++r).padStart(+(t.w??6))+"	"+i:" ".repeat(+(t.w??6)+1)+i)+`
`).join(""));return s.bad};$.fold=e=>{let[t,n]=P(e,"w:s"),s=+(t.w??80),r=e.input(n);for(let{text:o}of r)for(let i of le(o)){for(;i.length>s;){let a=s;if(t.s){let l=i.lastIndexOf(" ",s-1);l>0&&(a=l+1)}e.out(i.slice(0,a)+`
`),i=i.slice(a)}e.out(i+`
`)}return r.bad};$.grep=e=>{let n=e.args.map(b=>/^-\d+$/.test(b)?"-C"+b.slice(1):b),[s,r]=P({...e,args:n},"ivnclLrRwxqohHsEFGPaA:B:C:m:e:f:I",{"ignore-case":"i","invert-match":"v","line-number":"n",count:"c","files-with-matches":"l",recursive:"r","word-regexp":"w","only-matching":"o",quiet:"q",color:"color","color:":"color","include:":"inc","exclude:":"exc","exclude-dir:":"exd","extended-regexp":"E","fixed-strings":"F","max-count:":"m","no-filename":"h","context:":"C","after-context:":"A","before-context:":"B"},{code:2}),o=s.e!==void 0?[s.e]:s.f?le(e.vfs.read(e.abs(s.f),e.who)):null;if(!o){if(!r.length)throw new H(`Usage: grep [OPTION]... PATTERNS [FILE]...
Try 'grep --help' for more information.`,2);o=r.shift().split(`
`)}let i=s.E||s.P||e.name==="egrep",a=o.map(b=>{let w=dt(b,{ext:i,fixed:s.F||e.name==="fgrep",i:s.i,flags:"g"});return s.w&&(w=new RegExp(`(?<!\\w)(?:${w.source})(?!\\w)`,w.flags)),s.x&&(w=new RegExp(`^(?:${w.source})$`,w.flags)),w}),l=s.r||s.R,d=e.tty&&s.color!=="never"||s.color==="always",u=1,c=0,p=[];if(e.sh.note("grep",o.join("|")),l)for(let b of r.length?r:["."]){let w=e.abs(b);if(!e.vfs.exists(w)){e.err(`grep: ${b}: No such file or directory
`),c=2;continue}let v=S=>b==="."&&!r.length?S.slice(w.length+1):b.replace(/\/$/,"")+S.slice(w.length);for(let S of e.vfs.descend(w,e.who,0,x=>{s.s||e.err(`grep: ${v(x)}: Permission denied
`),c=2})){if(S.node.t!=="f")continue;let x=Z(S.path);if(!(s.inc&&!Be(s.inc).test(x))&&!(s.exc&&Be(s.exc).test(x))&&!(s.exd&&S.path.slice(w.length).split("/").some(T=>Be(s.exd).test(T))))try{p.push({name:v(S.path),text:e.vfs.read(S.path,e.who),bin:S.node.bin,path:S.path})}catch(T){s.s||e.err(`grep: ${v(S.path)}: ${T.message}
`),c=2}}}else{for(let w of r)e.vfs.tryGet(e.abs(w),{who:e.who})?.t==="d"&&(e.err(`grep: ${w}: Is a directory
`),c=2);let b=e.input(r.filter(w=>e.vfs.tryGet(e.abs(w),{who:e.who})?.t!=="d").length||!r.length?r.filter(w=>e.vfs.tryGet(e.abs(w),{who:e.who})?.t!=="d"):["/dev/null_"]);b.bad&&(c=2),p.push(...r.length&&!b.length?[]:b)}let f=!s.h&&(s.H||l||r.length>1),h=+(s.A??s.C??0),g=+(s.B??s.C??0),m=!1;for(let{name:b,text:w,bin:v}of p){let S=le(w),x=[];for(let E=0;E<S.length&&!(a.some(k=>(k.lastIndex=0,k.test(S[E])))!==!!s.v&&(x.push(E),s.m&&x.length>=+s.m));E++);if(x.length&&(u=0),s.q)continue;let T=b==="-"?"(standard input)":b,y=(E,F)=>(f?d?q.mag+T+q.r+q.cyn+F+q.r:T+F:"")+(s.n?d?q.grn+(E+1)+q.r+q.cyn+F+q.r:E+1+F:"");if(s.l){x.length&&e.out(T+`
`);continue}if(s.L){x.length||e.out(T+`
`);continue}if(s.c){e.out((f?T+":":"")+x.length+`
`);continue}if(v&&x.length&&!s.a){e.out(`grep: ${T}: binary file matches
`);continue}if(s.o){for(let E of x)for(let F of a)for(let k of S[E].matchAll(new RegExp(F.source,F.flags)))k[0]&&e.out(y(E,":")+(d?q.red+k[0]+q.r:k[0])+`
`);continue}let A=new Set(x),L=-1,I=E=>{if(!d||s.v)return E;for(let F of a)E=E.replace(F,k=>k&&q.red+k+q.r);return E};if(!h&&!g)e.out(x.map(E=>y(E,":")+I(S[E])+`
`).join(""));else for(let E of x)for(let F=Math.max(0,E-g);F<=Math.min(S.length-1,E+h);F++)F<=L||((L>=0&&F>L+1||L<0&&m)&&e.out((d?q.cyn:"")+"--"+(d?q.r:"")+`
`),e.out(A.has(F)?y(F,":")+I(S[F])+`
`:y(F,"-")+S[F]+`
`),L=F,m=!0)}return u===0?0:c||u};$.egrep=$.grep;$.fgrep=$.grep;var Rn=e=>{let t=/^\s*(-?\d*\.?\d+)/.exec(e);return t?+t[1]:0},Ws=e=>{let t=/^\s*(-?\d*\.?\d+)([KMGTP]?)/i.exec(e);return t?+t[1]*1024**("KMGTP".indexOf((t[2]||"").toUpperCase())+1||0):0};$.sort=e=>{let[t,n]=P(e,"nrufhVbk:t:o:cM",{"numeric-sort":"n",reverse:"r",unique:"u","ignore-case":"f","human-numeric-sort":"h","key:":"k","field-separator:":"t","output:":"o","version-sort":"V"},{code:2}),s=e.input(n),r=s.flatMap(m=>le(m.text)),o=t.k&&/^(\d+)(?:\.\d+)?([a-zA-Z]*)(?:,(\d+)([a-zA-Z]*))?$/.exec(t.k);if(t.k&&!o)throw new H(`sort: invalid number at field start: invalid count at start of '${t.k}'`,2);let i=o?o[2]+(o[4]??""):"",a=t.n||/n/.test(i),l=t.h||/h/.test(i),d=t.r||/r/.test(i),u=m=>o?(t.t?m.split(t.t==="\\t"?"	":t.t):m.trim().split(/\s+/)).slice(+o[1]-1,o[3]?+o[3]:void 0).join(t.t??" "):m,c=m=>m.toLowerCase().replace(/[^a-z0-9]/gi,""),p=(m,b)=>{let w=c(m),v=c(b);return w<v?-1:w>v||m<b?1:m>b?-1:0},f=m=>m.split(/(\d+)/).map(b=>/^\d+$/.test(b)?b.padStart(12,"0"):b).join(""),h=(m,b)=>{let w=u(m),v=u(b);return a?Rn(w)-Rn(v):l?Ws(w)-Ws(v):t.V?f(w)<f(v)?-1:f(w)>f(v)?1:0:t.f?p(w.toLowerCase(),v.toLowerCase()):p(w,v)};if(t.c){for(let m=1;m<r.length;m++)if(h(r[m-1],r[m])>0)return e.err(`sort: ${n[0]??"-"}:${m+1}: disorder: ${r[m]}
`),1;return 0}r.sort((m,b)=>(d?-1:1)*(h(m,b)||0)||(o||a||l?(d?-1:1)*p(m,b):0)),t.u&&(r=r.filter((m,b)=>!b||h(r[b-1],m)!==0));let g=r.map(m=>m+`
`).join("");return t.o?e.vfs.write(e.abs(t.o),g,e.who):e.out(g),s.bad?2:0};$.uniq=e=>{let[t,n]=P(e,"cduif:",{count:"c",repeated:"d",unique:"u","ignore-case":"i"}),s=e.input(n.slice(0,1)),r=[],o=i=>(t.f&&(i=i.trim().split(/\s+/).slice(+t.f).join(" ")),t.i?i.toLowerCase():i);for(let i of le(s[0]?.text??""))r.length&&o(r.at(-1)[0])===o(i)?r.at(-1)[1]++:r.push([i,1]);return e.out(r.filter(([,i])=>(!t.d||i>1)&&(!t.u||i===1)).map(([i,a])=>(t.c?String(a).padStart(7)+" ":"")+i+`
`).join("")),s.bad};var Kr=(e,t)=>{let n=t.split(",").map(s=>{let r=/^(\d*)(-?)(\d*)$/.exec(s);if(!r||!r[1]&&!r[3])throw new H(`cut: invalid field range
Try 'cut --help' for more information.`);return r[2]?[+(r[1]||1),+(r[3]||1/0)]:[+r[1],+r[1]]});if(n.some(([s])=>s===0))throw new H(`cut: fields are numbered from 1
Try 'cut --help' for more information.`);return s=>n.some(([r,o])=>s>=r&&s<=o)};$.cut=e=>{let[t,n]=P(e,"d:f:c:b:s",{"delimiter:":"d","fields:":"f","characters:":"c","output-delimiter:":"od",complement:"comp","only-delimited":"s"}),s=t.f??t.c??t.b;if(!s)throw new H(`cut: you must specify a list of bytes, characters, or fields
Try 'cut --help' for more information.`);if(t.d&&t.d.length>1)throw new H(`cut: the delimiter must be a single character
Try 'cut --help' for more information.`);let r=Kr(e,s),o=t.comp?l=>!r(l):r,i=t.d??"	",a=e.input(n);for(let{text:l}of a)e.out(le(l).filter(d=>!(t.f&&t.s&&!d.includes(i))).map(d=>(t.f?d.includes(i)?d.split(i).filter((u,c)=>o(c+1)).join(t.od??i):d:[...d].filter((u,c)=>o(c+1)).join(""))+`
`).join(""));return a.bad};$.paste=e=>{let[t,n]=P(e,"d:s"),s=e.input(n),r=t.d??"	",o=s.map(i=>le(i.text));return t.s?e.out(o.map(i=>i.join(r)+`
`).join("")):e.out(Array.from({length:Math.max(0,...o.map(i=>i.length))},(i,a)=>o.map(l=>l[a]??"").join(r)+`
`).join("")),s.bad};$.tr=e=>{let[t,n]=P(e,"dscC",{delete:"d","squeeze-repeats":"s",complement:"c"});if(!n.length)throw new H(`tr: missing operand
Try 'tr --help' for more information.`);if(n.length<2&&!t.d&&!t.s)throw new H(`tr: missing operand after '${n[0]}'
Two strings must be given when translating.
Try 'tr --help' for more information.`);let s=f=>{f=f.replace(/\[:(\w+):\]/g,(m,b)=>({lower:"a-z",upper:"A-Z",digit:"0-9",alpha:"A-Za-z",alnum:"A-Za-z0-9",space:` 	
\r\f\v`,blank:" 	",punct:"!-/:-@[-`{-~"})[b]??"").replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/\\r/g,"\r").replace(/\\\\/g,"\\");let h=[...f],g=[];for(let m=0;m<h.length;m++)if(h[m+1]==="-"&&h[m+2]){for(let b=h[m].charCodeAt(0);b<=h[m+2].charCodeAt(0);b++)g.push(String.fromCharCode(b));m+=2}else g.push(h[m]);return g},r=s(n[0]),o=n[1]?s(n[1]):[],i=new Set(r),a=t.c||t.C,l=f=>i.has(f)!==!!a,d=new Map;o.length&&!a&&r.forEach((f,h)=>{d.has(f)||d.set(f,o[Math.min(h,o.length-1)])});let u="",c=null,p=t.s?o.length&&!t.d?new Set(o):o.length?new Set(o):null:null;for(let f of e.stdin??""){let h=f;if(t.d){if(l(f))continue}else o.length&&l(f)&&(h=a?o.at(-1):d.get(f));t.s&&h===c&&(p?p.has(h):l(h))||(u+=h,c=h)}e.out(u)};$.tee=e=>{let[t,n]=P(e,"a",{append:"a"}),s=e.stdin??"",r=0;for(let o of n)try{e.vfs.write(e.abs(o),s,e.who,{append:!!t.a}),e.sh.note("wrote",e.abs(o))}catch(i){e.err(`tee: ${o}: ${i.message}
`),r=1}return e.out(s),r};$.column=e=>{let[t,n]=P(e,"ts:",{table:"t"}),r=e.input(n).flatMap(i=>le(i.text)).filter(Boolean).map(i=>t.s?i.split(t.s):i.trim().split(/\s+/));if(!t.t){e.out(r.map(i=>i.join(" ")+`
`).join(""));return}let o=[];r.forEach(i=>i.forEach((a,l)=>{o[l]=Math.max(o[l]??0,a.length)})),e.out(r.map(i=>i.map((a,l)=>l===i.length-1?a:a.padEnd(o[l]+2)).join("")+`
`).join(""))};$.comm=e=>{let[t,n]=P(e,"123"),[s,r]=e.input(n).map(d=>le(d.text));if(!r)return 1;let o=0,i=0,a=t[1]?"":"	",l=a+(t[2]?"":"	");for(;o<s.length||i<r.length;)i>=r.length||o<s.length&&s[o]<r[i]?(t[1]||e.out(s[o]+`
`),o++):o>=s.length||r[i]<s[o]?(t[2]||e.out(a+r[i]+`
`),i++):(t[3]||e.out(l+s[o]+`
`),o++,i++)};function Vr(e,t){let n=e.length,s=t.length,r=Array.from({length:n+1},()=>new Uint16Array(s+1));for(let l=n-1;l>=0;l--)for(let d=s-1;d>=0;d--)r[l][d]=e[l]===t[d]?r[l+1][d+1]+1:Math.max(r[l+1][d],r[l][d+1]);let o=[],i=0,a=0;for(;i<n||a<s;)i<n&&a<s&&e[i]===t[a]?o.push([" ",i++,a++]):i<n&&(a>=s||r[i+1][a]>=r[i][a+1])?o.push(["-",i++,a]):o.push(["+",i,a++]);return o}$.diff=e=>{let[t,n]=P(e,"uyqrisw",{unified:"u",brief:"q",recursive:"r",color:"color","color:":"color"},{code:2});if(n.length<2)throw new H(`diff: missing operand after '${n[0]??"diff"}'
diff: Try 'diff --help' for more information.`,2);let s=n.slice(0,2).map(g=>e.vfs.tryGet(e.abs(g)));if(s[0]?.t==="d"&&s[1]?.t==="d"){let g=0,m=(b,w)=>{let v=new Map(e.vfs.list(e.abs(b),e.who)),S=new Map(e.vfs.list(e.abs(w),e.who));for(let x of[...new Set([...v.keys(),...S.keys()])].sort()){let T=v.get(x),y=S.get(x),A=b.replace(/\/$/,"")+"/"+x,L=w.replace(/\/$/,"")+"/"+x;if(!T||!y){e.out(`Only in ${(T?b:w).replace(/\/$/,"")}: ${x}
`),g=1;continue}if(T.t==="d"&&y.t==="d"){t.r?m(A,L):e.out(`Common subdirectories: ${A} and ${L}
`);continue}T.data!==y.data&&(g=1,t.q||T.bin||y.bin?e.out(`${T.bin||y.bin?"Binary files":"Files"} ${A} and ${L} differ
`):(e.out(`diff ${t.r?"-r ":""}${A} ${L}
`),$.diff({...e,args:[A,L],tty:e.tty})))}};try{m(n[0],n[1])}catch(b){return e.err(`diff: ${b.message}
`),2}return g}let r=e.input(n);if(r.bad||r.length<2)return 2;let[o,i]=r.map(g=>le(g.text)),a=g=>t.i?g.toLowerCase():t.w?g.replace(/\s+/g,""):g;if(o.map(a).join(`
`)===i.map(a).join(`
`))return t.s&&e.out(`Files ${n[0]} and ${n[1]} are identical
`),0;if(t.q)return e.out(`Files ${n[0]} and ${n[1]} differ
`),1;let l=Vr(o.map(a),i.map(a)),d=e.tty,u=g=>d?"\x1B[31m"+g+q.r:g,c=g=>d?q.grn+g+q.r:g,p=g=>d?q.cyn+g+q.r:g;if(t.y)return e.out(l.map(([g,m,b])=>(g==="+"?"".padEnd(34)+"> "+i[b]:o[m].slice(0,32).padEnd(34)+(g==="-"?"<":"  "+i[b]))+`
`).join("")),1;if(t.u){e.out(`--- ${n[0]}	${X("%F %T",e.vfs.tryGet(e.abs(n[0]))?.m??0)}
+++ ${n[1]}	${X("%F %T",e.vfs.tryGet(e.abs(n[1]))?.m??0)}
`);let g=0;for(;g<l.length;){for(;g<l.length&&l[g][0]===" ";)g++;if(g>=l.length)break;let m=Math.max(0,g-3),b=g,w=0;for(;b<l.length&&w<=6;)w=l[b][0]===" "?w+1:0,b++;b=Math.min(l.length,b-Math.max(0,w-3));let v=l.slice(m,b);e.out(p(`@@ -${v[0][1]+1},${v.filter(S=>S[0]!=="+").length} +${v[0][2]+1},${v.filter(S=>S[0]!=="-").length} @@`)+`
`+v.map(([S,x,T])=>(S==="-"?u("-"+o[x]):S==="+"?c("+"+i[T]):" "+o[x])+`
`).join("")),g=b}return 1}let f=0,h=(g,m)=>m>1?`${g},${g+m-1}`:`${g}`;for(;f<l.length;){if(l[f][0]===" "){f++;continue}let g=f;for(;g<l.length&&l[g][0]!==" ";)g++;let m=l.slice(f,g),b=m.filter(x=>x[0]==="-"),w=m.filter(x=>x[0]==="+"),v=m[0][1],S=m[0][2];e.out(p(b.length&&w.length?`${h(v+1,b.length)}c${h(w[0][2]+1,w.length)}`:b.length?`${h(v+1,b.length)}d${S}`:`${v}a${h(S+1,w.length)}`)+`
`+b.map(x=>u("< "+o[x[1]])+`
`).join("")+(b.length&&w.length?`---
`:"")+w.map(x=>c("> "+i[x[2]])+`
`).join("")),f=g}return 1};$.cmp=e=>{let t=e.input(e.args.filter(r=>r[0]!=="-"));if(t.length<2)return 2;let[n,s]=t.map(r=>r.text);for(let r=0;r<Math.max(n.length,s.length);r++)if(n[r]!==s[r])return r>=n.length||r>=s.length?e.err(`cmp: EOF on ${r>=n.length?t[0].name:t[1].name} after byte ${r}
`):e.out(`${t[0].name} ${t[1].name} differ: byte ${r+1}, line ${n.slice(0,r).split(`
`).length}
`),1};$.find=async e=>{let t=[...e.args],n=[];for(;t.length&&!/^[-(!]/.test(t[0]);)n.push(t.shift());n.length||n.push(".");let s=1/0,r=0,o=0,i=!1,a=[],l=(w,v)=>w[0]==="+"?v>+w.slice(1):w[0]==="-"?v<+w.slice(1):v===+w,d=e.sh.now(),u=0,c=w=>{if(u>=t.length)throw new H(`find: missing argument to \`${w}'`);return t[u++]},p={"-name":w=>{let v=Be(c(w));return S=>v.test(S.name)},"-iname":w=>{let v=new RegExp(Be(c(w)).source,"is");return S=>v.test(S.name)},"-path":w=>{let v=Be(c(w));return S=>v.test(S.label)},"-regex":w=>{let v=new RegExp("^(?:"+dt(c(w)).source+")$");return S=>v.test(S.label)},"-type":w=>{let v=c(w);if(!/^[fdl]$/.test(v))throw new H(`find: Unknown argument to -type: ${v}`);return S=>S.node.t===v},"-size":w=>{let v=c(w),S=/^([+-]?)(\d+)([cwbkMG]?)$/.exec(v);if(!S)throw new H(`find: Invalid argument \`${v}' to -size`);let x={c:1,w:2,b:512,"":512,k:1024,M:1048576,G:1073741824}[S[3]];return T=>l(S[1]+S[2],Math.ceil(e.vfs.size(T.node)/x))},"-mtime":w=>{let v=c(w);return S=>l(v,Math.floor((d-S.node.m)/864e5))},"-mmin":w=>{let v=c(w);return S=>l(v,Math.floor((d-S.node.m)/6e4))},"-newer":w=>{let v=e.vfs.get(e.abs(c(w))).m;return S=>S.node.m>v},"-user":w=>{let v=c(w);if(!e.sh.users[v])throw new H(`find: '${v}' is not the name of a known user`);return S=>S.node.u===v},"-group":w=>{let v=c(w);return S=>S.node.g===v},"-perm":w=>{let v=c(w),S=/^([-/]?)([0-7]{1,4})$/.exec(v),x,T;if(S)x=parseInt(S[2],8),T=S[1];else{let y=/^([-/]?)(.+)$/.exec(v);if(T=y[1],x=/u[+=]s/.test(y[2])?2048:/g[+=]s/.test(y[2])?1024:/o[+=]w/.test(y[2])?2:NaN,Number.isNaN(x))throw new H(`find: invalid mode '${v}'`)}return y=>y.node.t!=="l"&&(T==="-"?(y.node.mode&x)===x:T==="/"?!x||(y.node.mode&x)!==0:y.node.mode===x)},"-empty":()=>w=>w.node.t==="d"?!w.node.c.size:w.node.t==="f"&&!e.vfs.size(w.node),"-readable":()=>w=>e.vfs.can(w.node,"r",e.who),"-writable":()=>w=>e.vfs.can(w.node,"w",e.who),"-executable":()=>w=>e.vfs.can(w.node,"x",e.who),"-maxdepth":w=>(s=+c(w),()=>!0),"-mindepth":w=>(r=+c(w),()=>!0),"-print":()=>(i=!0,w=>(e.out(w.label+`
`),!0)),"-print0":()=>(i=!0,w=>(e.out(w.label+"\0"),!0)),"-ls":()=>(i=!0,w=>(e.out(`${String(w.node.ino).padStart(9)} ${String(Math.ceil(e.vfs.size(w.node)/4096)*4).padStart(6)} ${We(w.node)} ${String(w.node.links??2).padStart(3)} ${w.node.u.padEnd(8)} ${w.node.g.padEnd(8)} ${String(e.vfs.size(w.node)).padStart(8)} ${Bn(w.node.m,d)} ${w.label}
`),!0)),"-delete":()=>(i=!0,w=>(w.del=!0,!0)),"-prune":()=>w=>(w.prune=!0,!0),"-printf":w=>{i=!0;let v=c(w);return S=>(e.out(v.replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/%(.)/g,(x,T)=>({p:S.label,f:S.name,s:e.vfs.size(S.node),u:S.node.u,g:S.node.g,m:xt(S.node),M:We(S.node)})[T]??"%"+T)),!0)}},f=w=>v=>{i=!0;let S=[];for(;u<t.length&&t[u]!==";"&&t[u]!=="+";)S.push(t[u++]);if(u>=t.length)throw new H(`find: missing argument to \`${v}'`);if(t[u++]==="+"){let T=[];return a.push([S,T]),y=>(T.push(y.label),!0)}return async T=>{let y=S.map(A=>A.replaceAll("{}",T.label));return w&&!/^y/i.test(await e.term.ask(`< ${y[0]} ... ${T.label} > ? `))?!1:await e.sh.invoke(y,{...e.io,in:e.io.in??""})===0}};p["-exec"]=f(!1),p["-ok"]=f(!0);let h=()=>{let w=g();for(;t[u]==="-o"||t[u]==="-or";){u++;let v=g(),S=w;w=async x=>await S(x)||await v(x)}return w},g=()=>{let w=null;for(;u<t.length&&t[u]!=="-o"&&t[u]!=="-or"&&t[u]!==")";){if(t[u]==="-a"||t[u]==="-and"){u++;continue}let v=m(),S=w;w=S?async x=>await S(x)&&await v(x):v}return w??(()=>!0)},m=()=>{if(t[u]==="!"||t[u]==="-not"){u++;let v=m();return async S=>!await v(S)}if(t[u]==="("){u++;let v=h();if(t[u]!==")")throw new H("find: invalid expression; expected to find a ')' but didn't see one.");return u++,v}let w=t[u++];if(!p[w])throw new H(w[0]==="-"?`find: unknown predicate \`${w}'`:`find: paths must precede expression: \`${w}'
find: possible unquoted pattern after predicate \`-name'?`);return p[w](w)},b=t.length?h():()=>!0;e.sh.note("find",e.args);for(let w of n){let v=e.abs(w);if(!e.vfs.tryGet(v,{who:e.who,follow:!1})){e.err(`find: '${w}': No such file or directory
`),o=1;continue}let S=L=>L===v?w:w.replace(/\/$/,"")+"/"+L.slice(v==="/"?1:v.length+1),x=[],T=[],y=[...e.vfs.descend(v,e.who,0,L=>{!T.some(I=>L.startsWith(I))&&L.split("/").length-v.split("/").length<=s&&(e.err(`find: '${S(L)}': Permission denied
`),o=1)})],A=0;for(let L of y){if(++A%400===0&&await e.wait(0),L.depth>s||T.some(E=>L.path.startsWith(E+"/"))||(L.label=S(L.path),L.name=L.path===v?Z(w.replace(/\/+$/,"")||"/"):Z(L.path),L.depth<r))continue;let I=await b(L);L.prune&&T.push(L.path),I&&!i&&e.out(L.label+`
`),L.del&&x.push(L)}for(let L of x.reverse())try{L.node.t==="d"?e.vfs.rmdir(L.path,e.who):e.vfs.remove(L.path,e.who)}catch(I){e.err(`find: cannot delete '${L.label}': ${I.message}
`),o=1}}for(let[w,v]of a)v.length&&await e.sh.invoke(w.flatMap(S=>S==="{}"?v:[S]),{...e.io,in:e.io.in??""});return o};$.locate=e=>{let[t,n]=P(e,"icl:b");if(!n.length)return 1;let s=/[*?[]/.test(n[0])?Be(n[0]):null,r=[];for(let o of e.vfs.descend("/",null)){let i=t.b?Z(o.path):o.path;/^\/(tmp|proc)\//.test(o.path)||(s?s.test(i):t.i?i.toLowerCase().includes(n[0].toLowerCase()):i.includes(n[0]))&&r.push(o.path)}return t.c?e.out(r.length+`
`):e.out(r.slice(0,t.l?+t.l:void 0).map(o=>o+`
`).join("")),+!r.length};$.updatedb=e=>{if(e.who.name!=="root")return e.err("updatedb: can not open a temporary file for `/var/lib/plocate/plocate.db'\n"),1};$.xargs=async e=>{let[t,n]=P(e,"n:I:0tr",{null:"0"},{stopAtFirst:!0}),s=t[0]?(e.stdin??"").split("\0").filter(Boolean):t.I?le(e.stdin??"").map(a=>a.trim()).filter(Boolean):(e.stdin??"").match(/"[^"]*"|'[^']*'|\S+/g)?.map(a=>a.replace(/^(["'])(.*)\1$/,"$2"))??[],r=n.length?n:["echo"];if(!s.length&&t.r)return 0;let o=0,i=async a=>{t.t&&e.err(a.join(" ")+`
`),await e.sh.invoke(a,{...e.io,in:""})&&(o=123)};if(t.I)for(let a of s)await i(r.map(l=>l.replaceAll(t.I,a)));else{let a=t.n?+t.n:1/0;for(let l=0;l<Math.max(1,s.length)&&(await i([...r,...s.slice(l,l+a)]),a!==1/0);l+=a);}return o};$.strings=e=>{let[t,n]=P(e,"n:a"),s=+(t.n??4),r=e.input(n);for(let{text:o}of r)e.out((o.match(new RegExp(`[\\x20-\\x7e\\t]{${s},}`,"g"))??[]).map(i=>i+`
`).join(""));return r.bad};function Yr(e,{cols:t=16,group:n=2,start:s=0}={}){let r="";for(let o=0;o<e.length;o+=t){let i=e.slice(o,o+t),a="";for(let l=0;l<t;l++)a+=l<i.length?i[l].toString(16).padStart(2,"0"):"  ",l%n===n-1&&(a+=" ");r+=`${(s+o).toString(16).padStart(8,"0")}: ${a} ${[...i].map(l=>l>31&&l<127?String.fromCharCode(l):".").join("")}
`}return r}var kt=(e,t)=>{if(!t.length)return new TextEncoder().encode(e.stdin??"");let n=e.vfs.get(e.abs(t[0]),{who:e.who});return e.vfs.read(e.abs(t[0]),e.who),e.sh.note("read",e.abs(t[0])),He(n.dyn?{data:n.dyn()}:n)};$.xxd=e=>{let[t,n]=P(e,"l:s:pc:g:"),s=kt(e,n),r=+(t.s??0);s=s.slice(r,t.l?r+ +t.l:void 0),t.p?e.out([...s].map(o=>o.toString(16).padStart(2,"0")).join("").replace(/.{60}/g,`$&
`)+`
`):e.out(Yr(s,{cols:+(t.c??16),group:+(t.g??2),start:r}))};$.hexdump=e=>{let[t,n]=P(e,"Cn:"),s=kt(e,n);t.n&&(s=s.slice(0,+t.n));let r="";for(let o=0;o<s.length;o+=16){let i=[...s.slice(o,o+16)],a=i.map(l=>l.toString(16).padStart(2,"0"));r+=o.toString(16).padStart(8,"0")+"  "+a.slice(0,8).join(" ").padEnd(23)+"  "+a.slice(8).join(" ").padEnd(23)+`  |${i.map(l=>l>31&&l<127?String.fromCharCode(l):".").join("")}|
`}e.out(r+s.length.toString(16).padStart(8,"0")+`
`)};$.base64=e=>{let[t,n]=P(e,"dw:",{decode:"d"});if(t.d)try{let s=atob((n.length?e.vfs.read(e.abs(n[0]),e.who):e.stdin??"").replace(/\s/g,""));e.out(new TextDecoder().decode(Uint8Array.from(s,r=>r.charCodeAt(0))))}catch{return e.err(`base64: invalid input
`),1}else{let s=kt(e,n),r="";for(let i of s)r+=String.fromCharCode(i);let o=+(t.w??76);r=btoa(r),e.out((o?r.replace(new RegExp(`.{${o}}(?!$)`,"g"),`$&
`):r)+`
`)}};var Ks=e=>[...e].map(t=>t.toString(16).padStart(2,"0")).join(""),On=e=>async t=>{let[n,s]=P(t,"cb",{check:"c"});if(n.c){let o=0;for(let i of le(t.input(s)[0]?.text??"")){let a=/^([0-9a-f]+)\s+\*?(.+)$/.exec(i);if(!a)continue;let l=!1;try{l=await e(kt(t,[a[2]]))===a[1]}catch{t.err(`${t.name}: ${a[2]}: No such file or directory
`)}t.out(`${a[2]}: ${l?"OK":"FAILED"}
`),l||o++}return o?(t.err(`${t.name}: WARNING: ${o} computed checksum did NOT match
`),1):0}let r=0;for(let o of s.length?s:["-"])try{t.out(`${await e(kt(t,o==="-"?[]:[o]))}  ${o}
`)}catch(i){if(!(i instanceof ge))throw i;t.err(`${t.name}: ${o}: ${i.message}
`),r=1}return r};$.md5sum=On(async e=>Yn(e));$.sha256sum=On(async e=>Ks(new Uint8Array(await crypto.subtle.digest("SHA-256",e))));$.sha1sum=On(async e=>Ks(new Uint8Array(await crypto.subtle.digest("SHA-1",e))));function Bs(e,t,{ext:n,quiet:s,name:r="sed"}={}){let o=f=>new H(`sed: -e expression #1, char ${Math.min(i+1,e.length)}: ${f}`),i=0,a=[],l=()=>{let f,h=e.slice(i);if(f=/^\d+/.exec(h))return i+=f[0].length,{n:+f[0]};if(h[0]==="$")return i++,{last:!0};if(h[0]==="/"){let g=1;for(;g<h.length&&h[g]!=="/";)h[g]==="\\"&&g++,g++;if(g>=h.length)throw o("unterminated address regex");i+=g+1;let m=!1;return e[i]==="I"&&(m=!0,i++),{re:dt(h.slice(1,g),{ext:n,i:m})}}return null};for(;i<e.length;){for(;/[\s;]/.test(e[i]??"");)i++;if(i>=e.length)break;if(e[i]==="}"){i++;let h=a.findLast(g=>g.k==="{"&&g.end===void 0);if(!h)throw o("unexpected `}'");h.end=a.length;continue}let f={a:l()};if(f.a&&e[i]===","&&(i++,f.b=l(),!f.b))throw o("unexpected `,'");for(;e[i]===" ";)i++;if(e[i]==="!"&&(f.not=!0,i++),f.k=e[i++],!f.k)throw o("missing command");if(f.k==="s"||f.k==="y"){let h=e[i++],g=()=>{let w="";for(;i<e.length&&e[i]!==h;){if(e[i]==="\\"){if(e[i+1]===h){w+=h,i+=2;continue}w+=e[i++]}w+=e[i++]}if(i>=e.length)throw o(`unterminated \`${f.k}' command`);return i++,w},m=g(),b=g();if(f.k==="y")f.map=Object.fromEntries([...m].map((w,v)=>[w,b[v]]));else{let w=/^[gpiI0-9]*/.exec(e.slice(i))[0];if(i+=w.length,e[i]&&!/[\s;}]/.test(e[i]))throw o("unknown option to `s'");f.re=dt(m,{ext:n,i:/i/i.test(w),flags:"g"}),f.g=w.includes("g"),f.nth=+(/\d+/.exec(w)?.[0]??1),f.p=w.includes("p"),f.to=b}}else if("aic".includes(f.k)){let h=e.indexOf(`
`,i);h<0&&(h=e.length),f.t=e.slice(i,h).replace(/^\\?\s*/,""),i=h}else if(!"dpq={".includes(f.k))throw o(`unknown command: \`${f.k}'`);a.push(f)}let d=(f,h)=>{let g="",m="";for(let b=0;b<f.length;b++){let w=f[b];if(w==="&")w=h[0];else if(w==="\\"){let v=f[++b];if(/\d/.test(v))w=h[+v]??"";else if(v==="n")w=`
`;else if(v==="t")w="	";else if("ULE".includes(v)){m=v==="E"?"":v;continue}else w=v??""}g+=m==="U"?w.toUpperCase():m==="L"?w.toLowerCase():w}return g},u="",c=new Map,p=(f,h,g)=>f.n?f.n===h:f.last?h===t.length:f.re.test(g);e:for(let f=1;f<=t.length;f++){let h=t[f-1],g="";for(let m=0;m<a.length;m++){let b=a[m],w=!0;if(b.b?c.get(b)?(p(b.b,f,h)||b.b.n&&f>=b.b.n)&&c.set(b,!1):(w=p(b.a,f,h),w&&!(b.b.n&&b.b.n<=f)&&c.set(b,!0)):b.a&&(w=p(b.a,f,h)),w===!!b.not){b.k==="{"&&(m=(b.end??a.length)-1);continue}if(b.k==="s"){let v=0,S=!1;h=h.replace(b.re,(...x)=>(v++,(b.g?v>=b.nth:v===b.nth)?(S=!0,d(b.to,x)):x[0])),S&&b.p&&(u+=h+`
`)}else if(b.k==="y")h=[...h].map(v=>b.map[v]??v).join("");else{if(b.k==="d")continue e;if(b.k==="p")u+=h+`
`;else if(b.k==="=")u+=f+`
`;else if(b.k==="i")u+=b.t+`
`;else if(b.k==="a")g+=b.t+`
`;else if(b.k==="c"){u+=b.t+`
`;continue e}else if(b.k==="q")return s||(u+=h+`
`),u+g}}s||(u+=h+`
`),u+=g}return u}$.sed=e=>{let[t,n]=P(e,"nEre:i",{quiet:"n","regexp-extended":"E","in-place":"i","expression:":"e"}),s=e.args.flatMap((a,l)=>a==="-e"?[e.args[l+1]]:[]),r=t.e!==void 0?s.length?s.join(`
`):t.e:n.shift();if(r===void 0)throw new H("Usage: sed [OPTION]... {script-only-if-no-other-script} [input-file]...");let o={ext:t.E||t.r,quiet:t.n},i=e.input(n);if(t.i)for(let a of i)a.path&&e.vfs.write(a.path,Bs(r,le(a.text),o),e.who);else e.out(Bs(r,i.flatMap(a=>le(a.text)),o));return i.bad?2:0};function Xr(e){let t=[],n=0,s=/\s*(?:(#[^\n]*)|(\n|;)|("(?:\\.|[^"\\])*")|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)|(\+\+|--|\+=|-=|\*=|\/=|%=|==|!=|<=|>=|&&|\|\||!~|>>|[-+*/%^<>=!~?:,(){}[\]$|]))/y,r=(E="syntax error")=>new H(`awk: cmd. line:1: ${e}
awk: cmd. line:1: ${" ".repeat(Math.min(n,60))}^ ${E}`,2),o=()=>{let E=t.at(-1);return E&&(E.t==="num"||E.t==="name"||E.t==="str"||E.v===")"||E.v==="]"||E.v==="$")};for(;n<e.length;){let E=/\s*/y;E.lastIndex=n;let F=E.exec(e)[0];if(F.includes(`
`)&&t.push({t:"nl",v:";"}),n+=F.length,n>=e.length)break;if(e[n]==="/"&&!o()){let U=n+1;for(;U<e.length&&e[U]!=="/";)e[U]==="\\"&&U++,U++;if(U>=e.length)throw r("unterminated regexp");t.push({t:"re",v:dt(e.slice(n+1,U),{ext:!0})}),n=U+1;continue}s.lastIndex=n;let M=s.exec(e);if(!M)throw r();n=s.lastIndex,!M[1]&&(M[2]?t.push({t:"nl",v:";"}):M[3]?t.push({t:"str",v:M[3].slice(1,-1).replace(/\\(.)/g,(U,_)=>({n:`
`,t:"	",'"':'"',"\\":"\\","/":"/"})[_]??"\\"+_)}):M[4]?t.push({t:"num",v:+M[4]}):M[5]?t.push({t:"name",v:M[5]}):t.push({t:"op",v:M[6]}))}let i=0,a=E=>t[i]&&t[i].t!=="str"&&t[i].v===E,l=E=>{if(!a(E))throw r();i++},d=()=>{for(;t[i]?.t==="nl";)i++},u=()=>{let E=t[i++];if(!E)throw r("unexpected end");if(E.t==="num")return["n",E.v];if(E.t==="str")return["s",E.v];if(E.t==="re")return["re",E.v];if(E.v==="("){let F=y();if(a(",")){let k=[F];for(;a(",");)i++,k.push(y());return l(")"),["grp",k]}return l(")"),["par",F]}if(E.v==="$")return["$",a("++")||a("-")?f():u()];if(E.v==="-")return["neg",f()];if(E.v==="!")return["not",f()];if(E.v==="+")return["par",f()];if(E.v==="++"||E.v==="--")return["pre",E.v,u()];if(E.t==="name"){if(a("(")&&Jr.has(E.v)){i++;let F=[];for(;!a(")");)F.push(y()),a(",")&&i++;return i++,["fn",E.v,F]}if(E.v==="length")return["fn","length",[]];if(a("[")){i++;let F=[y()];for(;a(",");)i++,F.push(y());return l("]"),["ix",E.v,F]}return["v",E.v]}throw r()},c=()=>{let E=u();return a("++")||a("--")?["post",t[i++].v,E]:E},p=()=>{let E=c();return a("^")?(i++,["b","^",E,f()]):E},f=()=>p(),h=(E,F)=>()=>{let k=E();for(;t[i]?.t==="op"&&F.includes(t[i].v);)k=["b",t[i++].v,k,E()];return k},g=h(f,["*","/","%"]),m=h(g,["+","-"]),b=()=>{let E=m();for(;t[i]&&(t[i].t==="str"||t[i].t==="num"||t[i].t==="name"&&t[i].v!=="in"||["$","(","!"].includes(t[i].t==="op"?t[i].v:""));)E=["cat",E,m()];return E},w=!1,S=h(()=>{let E=b();for(;t[i]?.t==="op"&&["<",">","<=",">=","==","!=","~","!~"].includes(t[i].v)&&!(w&&t[i].v===">");)E=["b",t[i++].v,E,b()];return a("in")&&t[i].t==="name"&&(i++,E=["in",E,t[i++].v]),E},["&&"]),x=h(S,["||"]),T=()=>{let E=x();if(a("?")){i++;let F=y();return l(":"),["?",E,F,y()]}return E},y=()=>{let E=T();return t[i]?.t==="op"&&["=","+=","-=","*=","/=","%="].includes(t[i].v)?["set",t[i++].v,E,y()]:E},A=()=>{if(d(),a("{"))return L();let E=t[i];if(E?.t==="name"){if(E.v==="print"||E.v==="printf"){i++;let F=[];for(w=!0;t[i]&&t[i].t!=="nl"&&!a("}")&&!a(">")&&!a(">>")&&!a("|");)F.push(y()),a(",")&&i++;w=!1;let k=null;return(a(">")||a(">>"))&&(k=[t[i++].v,b()]),[E.v,F.length===1&&F[0][0]==="grp"?F[0][1]:F,k]}if(E.v==="if"){i++,l("(");let F=y();l(")");let k=A(),M=i;return d(),a("else")?(i++,["if",F,k,A()]):(i=M,["if",F,k])}if(E.v==="while"){i++,l("(");let F=y();return l(")"),["for",null,F,null,A()]}if(E.v==="for"){if(i++,l("("),t[i]?.t==="name"&&t[i+1]?.v==="in"){let U=t[i].v,_=t[i+2].v;return i+=3,l(")"),["forin",U,_,A()]}let F=t[i].t==="nl"?null:y();i++;let k=t[i].t==="nl"?null:y();i++;let M=a(")")?null:y();return l(")"),["for",F,k,M,A()]}if(E.v==="next"||E.v==="exit"||E.v==="break"||E.v==="continue")return i++,[E.v];if(E.v==="delete")return i++,["del",u()]}return["e",y()]},L=()=>{l("{");let E=[];for(d();!a("}");){if(i>=t.length)throw r("unexpected end of program");E.push(A()),d()}return i++,["blk",E]},I=[];for(d();i<t.length;){let E=null;a("BEGIN")||a("END")?E=[t[i++].v]:a("{")||(E=y(),a(",")&&(i++,E=["rng",E,y(),{on:!1}]));let F=a("{")?L():null;I.push([E,F]),d()}return I}var Jr=new Set(["length","substr","index","split","sub","gsub","match","toupper","tolower","sprintf","int","sqrt","rand","srand","log","exp","strftime","systime"]);function Zr(e,t,{fs:n=" ",vars:s={},printf:r,out:o,now:i}){let a=Xr(e),l={FS:n,OFS:" ",ORS:`
`,NR:0,NF:0,FNR:0,RS:`
`,FILENAME:"",...s},d={},u=[""],c=0,p=k=>typeof k=="number"?k:Rn(String(k??"")),f=k=>typeof k=="number"?Number.isInteger(k)?String(k):String(+k.toPrecision(6)):k??"",h=k=>typeof k=="number"||k instanceof g&&/^\s*[-+]?\d*\.?\d+\s*$/.test(k.s);class g{constructor(M){this.s=M}toString(){return this.s}}let m=k=>k instanceof g?k.s:k,b=k=>k instanceof g?h(k)?p(k.s)!==0:k.s!=="":typeof k=="number"?k!==0:!!k,w=k=>{let M=l.FS,U=M===" "?k.trim().split(/\s+/).filter(Boolean):k===""?[]:M.length===1?k.split(M):k.split(new RegExp(M));u=[k,...U],l.NF=U.length},v=()=>{u[0]=u.slice(1,l.NF+1).map(k=>k??"").join(l.OFS)},S=(k,M)=>{if(k[0]==="v")l[k[1]]=M,k[1]==="NF"&&(u.length=M+1,v());else if(k[0]==="ix")(d[k[1]]??=new Map).set(k[2].map(U=>f(m(y(U)))).join(""),M);else if(k[0]==="$"){let U=p(m(y(k[1])));if(U===0)w(f(m(M)));else{for(;u.length<=U;)u.push("");u[U]=f(m(M)),l.NF=Math.max(l.NF,U),v()}}else throw new H("awk: cmd. line:1: invalid assignment",2);return M},x={"+":(k,M)=>k+M,"-":(k,M)=>k-M,"*":(k,M)=>k*M,"/":(k,M)=>{if(!M)throw new H("awk: cmd. line:1: fatal: division by zero attempted",2);return k/M},"%":(k,M)=>k%M,"^":(k,M)=>k**M},T=k=>k[0]==="re"?k[1]:dt(f(m(y(k))),{ext:!0}),y=k=>{switch(k[0]){case"n":case"s":return k[1];case"par":return y(k[1]);case"re":return+k[1].test(u[0]);case"v":return l[k[1]]??"";case"$":{let M=p(m(y(k[1])));return new g(u[M]??"")}case"ix":{let M=d[k[1]]??=new Map,U=k[2].map(_=>f(m(y(_)))).join("");return M.has(U)||M.set(U,""),M.get(U)}case"neg":return-p(m(y(k[1])));case"not":return+!b(y(k[1]));case"cat":return f(m(y(k[1])))+f(m(y(k[2])));case"?":return b(y(k[1]))?y(k[2]):y(k[3]);case"in":return+!!d[k[2]]?.has(f(m(y(k[1]))));case"pre":return S(k[2],p(m(y(k[2])))+(k[1]==="++"?1:-1));case"post":{let M=p(m(y(k[2])));return S(k[2],M+(k[1]==="++"?1:-1)),M}case"set":return S(k[2],k[1]==="="?y(k[3]):x[k[1][0]](p(m(y(k[2]))),p(m(y(k[3])))));case"b":{let M=k[1];if(M==="&&")return+(b(y(k[2]))&&b(y(k[3])));if(M==="||")return+(b(y(k[2]))||b(y(k[3])));if(M==="~")return+T(k[3]).test(f(m(y(k[2]))));if(M==="!~")return+!T(k[3]).test(f(m(y(k[2]))));let U=y(k[2]),_=y(k[3]);if(x[M])return x[M](p(m(U)),p(m(_)));let N=(h(U)||U==="")&&(h(_)||_==="")&&(typeof U=="number"||typeof _=="number"||h(U)&&h(_)),K=N?p(m(U)):f(m(U)),V=N?p(m(_)):f(m(_));return+{"<":K<V,">":K>V,"<=":K<=V,">=":K>=V,"==":K===V,"!=":K!==V}[M]}case"grp":return k[1].map(M=>f(m(y(M)))).join("");case"fn":{let M=k[2],U=N=>f(m(y(M[N]))),_=N=>p(m(y(M[N])));switch(k[1]){case"length":return M.length?M[0][0]==="v"&&d[M[0][1]]?d[M[0][1]].size:U(0).length:u[0].length;case"substr":{let N=_(1),K=U(0);return M[2]?K.slice(Math.max(0,N-1),Math.max(0,N-1+_(2))):K.slice(Math.max(0,N-1))}case"index":return U(0).indexOf(U(1))+1;case"toupper":return U(0).toUpperCase();case"tolower":return U(0).toLowerCase();case"int":return Math.trunc(_(0));case"sqrt":return Math.sqrt(_(0));case"log":return Math.log(_(0));case"exp":return Math.exp(_(0));case"rand":return Math.random();case"srand":return 0;case"systime":return Math.floor(i()/1e3);case"strftime":return X(M.length?U(0):"%c",M[1]?_(1)*1e3:i());case"sprintf":return r(U(0),M.slice(1).map(N=>f(m(y(N)))));case"split":{let N=U(0),K=M[2]?U(2):l.FS,V=K===" "?N.trim().split(/\s+/).filter(Boolean):N.split(K.length===1?K:new RegExp(K));return d[M[1][1]]=new Map(V.map((R,j)=>[String(j+1),new g(R)])),V.length}case"match":{let N=T(M[1]).exec(U(0));return l.RSTART=N?N.index+1:0,l.RLENGTH=N?N[0].length:-1,l.RSTART}case"sub":case"gsub":{let N=M[2]??["$",["n",0]],K=0,V=T(M[0]),R=f(m(y(N))).replace(new RegExp(V.source,k[1]==="gsub"?"g":""),j=>(K++,U(1).replace(/\\&/g,"\0").replace(/&/g,j).replace(/\0/g,"&")));return K&&S(N,R),K}}}}throw new H("awk: cmd. line:1: syntax error",2)},A=k=>{let M=new Error(k);return M.awk=k,M},L={},I=k=>{if(++c>2e6)throw new H("awk: program ran too long",2);switch(k[0]){case"blk":k[1].forEach(I);break;case"print":case"printf":{let M=k[0]==="print"?(k[1].length?k[1].map(U=>f(m(y(U)))).join(l.OFS):u[0])+l.ORS:r(f(m(y(k[1][0]))),k[1].slice(1).map(U=>f(m(y(U)))));if(k[2]){let U=f(m(y(k[2][1])));o(M,U,k[2][0]===">>"||L[U]),L[U]=1}else o(M);break}case"e":y(k[1]);break;case"if":b(y(k[1]))?I(k[2]):k[3]&&I(k[3]);break;case"for":for(k[1]&&y(k[1]);!k[2]||b(y(k[2]));){try{I(k[4])}catch(M){if(M.awk==="break")break;if(M.awk!=="continue")throw M}if(k[3]&&y(k[3]),++c>2e6)throw new H("awk: program ran too long",2)}break;case"forin":for(let M of[...d[k[2]]?.keys()??[]]){l[k[1]]=new g(M);try{I(k[3])}catch(U){if(U.awk==="break")break;if(U.awk!=="continue")throw U}}break;case"del":k[1][0]==="ix"?d[k[1][1]]?.delete(k[1][2].map(M=>f(m(y(M)))).join("")):delete d[k[1][1]];break;default:throw A(k[0])}},E=k=>{for(let[M,U]of a)M?.[0]===k&&M.length===1&&I(U)},F=k=>k?.length===1&&(k[0]==="BEGIN"||k[0]==="END");try{if(E("BEGIN"),a.some(([k])=>k?.[0]!=="BEGIN"||k.length>1))for(let k of t){l.FNR=0,l.FILENAME=k.name;for(let M of le(k.text)){l.NR++,l.FNR++,w(M);try{for(let[U,_]of a){if(F(U))continue;let N;U?U[0]==="rng"?(N=U[3].on,!N&&b(y(U[1]))&&(N=U[3].on=!0),N&&b(y(U[2]))&&(U[3].on=!1)):N=b(y(U)):N=!0,N&&I(_??["print",[]])}}catch(U){if(U.awk!=="next")throw U}}}}catch(k){if(k.awk!=="exit")throw k}try{E("END")}catch(k){if(k.awk!=="exit")throw k}}$.awk=async e=>{let{printf:t}=await import("./commands.WHRQAKTM.js"),[n,s]=P(e,"F:v:f:",{},{stopAtFirst:!0,code:2}),r={};e.args.forEach((a,l)=>{let d=/^(\w+)=([\s\S]*)$/.exec(a==="-v"?e.args[l+1]??"":/^-v./.test(a)?a.slice(2):"");d&&(r[d[1]]=/^-?\d+(\.\d+)?$/.test(d[2])?+d[2]:d[2])});let o=n.f?e.vfs.read(e.abs(n.f),e.who):s.shift();if(o===void 0)throw new H("Usage: awk [POSIX or GNU style options] [--] 'program' file ...",2);let i=e.input(s);return Zr(o,i,{fs:n.F==="\\t"?"	":n.F??" ",vars:r,printf:t,now:()=>e.sh.now(),out:(a,l,d)=>{l&&l!=="/dev/stderr"?e.vfs.write(e.abs(l),a,e.who,{append:!!d}):e.out(a)}}),i.bad?2:0};$.gawk=$.awk;Vn();var qt={30:"k",31:"r",32:"g",33:"y",34:"b",35:"m",36:"c",37:"w",90:"K"};function In(e,t={}){let n=document.createDocumentFragment(),s=/\x1b\[([\d;]*)m/g,r=0,o,i=a=>{if(!a)return;let l=[t.b&&"tb",t.d&&"td",t.v&&"tv",t.f&&"t"+t.f,t.g&&"tg"+t.g].filter(Boolean).join(" ");n.append(l?C("span",{class:l},a):a)};for(;o=s.exec(e);){i(e.slice(r,o.index)),r=s.lastIndex;for(let a of(o[1]||"0").split(";").map(Number))a?a===1?t.b=1:a===2?t.d=1:a===7?t.v=1:qt[a]?t.f=qt[a]:qt[a-10]&&(t.g=qt[a-10]):t.b=t.d=t.v=t.f=t.g=null}return i(e.slice(r)),n}var Qr={parse:nt,complete:zn,more:e=>e instanceof Un,syntax:(e,t,n)=>e instanceof _n?(n.write(`bash: ${e.message}
`),n.sh.code=2,!0):!1,crash:e=>`bash: something went wrong in the simulation: ${e.message}
`,hist:!0,cont:()=>["> "],keys:["|","/","-","~",">"],prompt:e=>[C("b.p-u",{class:e.user==="root"?"root":""},`${e.user}@${e.host}`),":",C("b.p-d",{},e.dir),e.sym+" "],start:(e,t)=>{let n=e.m,s=new St({...n,user:n.user,cmds:$,missing:[...n.missing??[]],note:t});return s.term=e,n.sh=s,s.history=n.history??=[],Object.assign(s.aliases,{ls:"ls --color=auto",grep:"grep --color=auto",ll:"ls -alF",la:"ls -A",l:"ls -CF"}),n.start&&(s.cwd=n.start),s.vars.PWD=s.cwd,s},hello:e=>{typeof e.m.banner=="string"?e.write(e.m.banner+`
`):e.m.banner!==!1&&e.write(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

  This is a simulated computer. Nothing here can harm yours.
  \x1B[32mman ls\x1B[0m opens the manual. \x1B[32mCtrl+C\x1B[0m stops a command.

Last login: Tue Nov 17 17:41:09 2026 from 10.20.4.31
`)}},Dn=class{constructor(t,n,s=Qr){this.lang=s,this.ctx=n,this.m=n.machine,this.st={},this.queue=[],this.hi=null,this.busy=!1,this.cols=80,this.out=C("pre.t-out",{ariaLive:"off"}),this.prompt=C("span.t-prompt"),this.mirror=C("span.t-mirror"),this.line=C("div.t-line",{},this.prompt,this.mirror),this.ta=C("textarea.t-in",{rows:1,spellcheck:!1,autocapitalize:"off",autocomplete:"off",ariaLabel:"Terminal input","data-focus":""}),this.ta.setAttribute("autocorrect","off"),this.ta.dataset.focus="",this.scroll=C("div.t-scroll",{},this.out,this.line),this.keys=C("div.t-keys",{},[["Tab","Tab"],["Ctrl+C","c"],["↑","ArrowUp"],["↓","ArrowDown"],...s.keys.map(r=>[r,r]),["Esc","Escape"]].map(([r,o])=>C("button",{type:"button",onPointerdown:i=>{i.preventDefault(),o.length===1&&r!=="Ctrl+C"?this.mode?this.mode.key({key:o,preventDefault(){}}):this.insert(o):this.key({key:o,ctrlKey:r==="Ctrl+C",preventDefault(){},fake:!0}),this.ta.focus()}},r))),this.el=C("div.term",{onMousedown:r=>{this.md=[r.clientX,r.clientY]},onMouseup:r=>{!String(getSelection())&&!r.target.closest(".t-full textarea,.t-full button,.t-keys")&&this.ta.focus({preventScroll:!0})}},this.scroll,this.ta,this.keys),t.append(this.el),this.ta.addEventListener("input",()=>{if(this.mode){this.mode.text&&this.mode.text(this.ta.value),this.ta.value="";return}this.draw()}),this.ta.addEventListener("keydown",r=>this.key(r)),this.ta.addEventListener("paste",r=>this.paste(r));for(let r of["focus","blur"])this.ta.addEventListener(r,()=>{this.el.classList.toggle("foc",r==="focus"),this.draw()});document.addEventListener("selectionchange",this.sel=()=>{document.activeElement===this.ta&&this.draw()}),this.ro=new ResizeObserver(()=>this.measure()),this.ro.observe(this.el),this.sh=s.start(this,(r,...o)=>this.note(r,...o)),s.hello(this),this.showPrompt(),requestAnimationFrame(()=>this.measure())}note(t,...n){let s=this.ctx.state;if(t!=="invoke"){if(t==="ran"){n[2]===0&&n[0]!=="["&&Je.cmd(n[0]),s?.note("ran",n[0],n[1],n[2]);return}if(t==="rmroot"){s?.note("egg","rmroot");return}s?.note(t,...n)}}measure(){let t=C("span",{style:{visibility:"hidden",position:"absolute"}},"M".repeat(40));this.out.append(t);let n=t.getBoundingClientRect().width/40;t.remove(),n&&(this.cw=n,this.cols=Math.max(24,Math.floor((this.scroll.clientWidth-24)/n)),this.rows=Math.max(6,Math.floor((this.scroll.clientHeight-16)/(this.lh=parseFloat(getComputedStyle(this.out).lineHeight)||19)))),this.mode?.resize?.()}write(t){if(t){if(t.includes("\b")&&(t=t.replace(/[^\n]\x08/g,"")),this.out.lastChild?.nodeType===3&&this.out.childNodes.length>6e3)for(;this.out.childNodes.length>4e3;)this.out.firstChild.remove();this.out.append(In(t,this.st)),this.pin()}}pin(){this.pinning||(this.pinning=!0,requestAnimationFrame(()=>{this.pinning=!1,this.scroll.scrollTop=this.scroll.scrollHeight}))}clear(){de(this.out),this.st={}}promptNodes(){return this.asking?[this.asking.prompt]:this.more?this.lang.cont(this):this.lang.prompt(this.sh.prompt(),this)}showPrompt(){de(this.prompt).append(...this.promptNodes()),this.line.hidden=!1,this.draw(),this.pin()}draw(){if(this.mode)return;let t=this.ta.value,n=this.ta.selectionStart??t.length,s=this.ta.selectionEnd??n,r=this.asking?.secret;if(de(this.mirror),r){this.mirror.append(C("i.caret",{}," "));return}this.mirror.append(t.slice(0,n)),n!==s?this.mirror.append(C("mark",{},t.slice(n,s)),t.slice(s)):this.mirror.append(C("i.caret",{},t[n]&&t[n]!==`
`?t[n]:" "),t.slice(n+1))}insert(t){let n=this.ta.selectionStart,s=this.ta.selectionEnd;this.ta.setRangeText(t,n,s,"end"),this.draw()}setLine(t){this.ta.value=t,this.ta.setSelectionRange(t.length,t.length),this.draw(),this.pin()}type(t){this.mode||this.busy||(this.setLine(t),this.ta.focus())}paste(t){let n=t.clipboardData?.getData("text")??"";if(this.mode?.paste){t.preventDefault(),this.mode.paste(n);return}if(!n.includes(`
`))return;t.preventDefault();let s=n.replace(/\r/g,"").split(`
`);this.insert(s.shift());let r=s.pop();this.queue.push(...s,{rest:r}),this.enter()}key(t){if(this.mode){this.mode.key(t)!==!1&&t.preventDefault();return}let n=t.key,s=this.ta,r=t.ctrlKey&&!t.metaKey&&!t.altKey,o=s.value,i=s.selectionStart,a=()=>t.preventDefault();if(r&&n.toLowerCase()==="c"){if(String(getSelection())&&!t.fake&&!this.busy)return;if(a(),this.busy&&!this.asking)this.write(`^C
`),this.sh.job?.interrupt(),this.ctx.state?.set("ctrlc");else{if(this.commit("^C"),this.more="",this.asking){let l=this.asking;this.asking=null,l.reject(new Re)}else this.sh.code=130,this.showPrompt();this.ctx.state?.set("ctrlc")}this.queue=[];return}if(r&&n.toLowerCase()==="z"&&this.busy){a(),this.write("^Z"),this.sh.job?.stop()||this.write(`
`),this.ctx.state?.set("ctrlz");return}if(this.rs&&this.rsKey(t)){a();return}if(n==="Enter"){a(),this.enter();return}if(this.busy&&!this.asking){r&&n.toLowerCase()==="l"&&(a(),this.clear()),n==="Tab"&&a();return}if(r)switch(n.toLowerCase()){case"l":a(),this.clear(),this.ctx.state?.set("ctrll");return;case"d":if(o)a(),s.setRangeText("",i,i+1,"end"),this.draw();else if(a(),!this.asking)this.exitShell(0,!0);else if(/^at> /.test(this.asking.prompt.textContent)){let l=this.asking;this.asking=null,this.line.hidden=!0,l.resolve("<EOT>")}return;case"a":a(),s.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrla");return;case"e":a(),s.setSelectionRange(o.length,o.length),this.draw();return;case"u":a(),this.kill=o.slice(0,i),s.value=o.slice(i),s.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrlu");return;case"k":a(),this.kill=o.slice(i),s.value=o.slice(0,i),this.draw();return;case"y":a(),this.insert(this.kill??"");return;case"w":{a();let l=/\S*\s*$/.exec(o.slice(0,i)),d=i-l[0].length;this.kill=l[0],s.value=o.slice(0,d)+o.slice(i),s.setSelectionRange(d,d),this.draw();return}case"p":a(),this.hist(-1);return;case"n":a(),this.hist(1);return;case"r":a(),this.asking||(this.rs={q:"",i:this.sh.history.length,hit:""},this.rsDraw());return}if(n==="Tab"){a(),this.asking||this.tab();return}if(this.tabs=0,n==="ArrowUp"){a(),this.asking||this.hist(-1);return}if(n==="ArrowDown"){a(),this.asking||this.hist(1);return}if(n==="PageUp"||n==="PageDown"){a(),this.scroll.scrollBy(0,(n==="PageUp"?-1:1)*this.scroll.clientHeight*.8);return}if(n==="Escape"){t.stopPropagation?.();return}["ArrowLeft","ArrowRight","Home","End"].includes(n)&&requestAnimationFrame(()=>this.draw())}hist(t){let n=this.sh.history;if(n.length){if(this.hi==null){if(t>0)return;this.save=this.ta.value,this.hi=n.length}this.hi=Math.max(0,Math.min(n.length,this.hi+t)),this.setLine(this.hi===n.length?this.save??"":n[this.hi]),this.hi===n.length&&(this.hi=null),this.ctx.state?.set("history-arrow")}}rsDraw(){de(this.prompt).append(`(${this.rs.bad?"failed ":""}reverse-i-search)\`${this.rs.q}': `),this.ta.value=this.rs.hit,this.draw()}rsKey(t){let n=this.rs,s=t.key,r=o=>{for(let i=o;i>=0;i--)if(this.sh.history[i]?.includes(n.q)){n.i=i,n.hit=this.sh.history[i],n.bad=!1;return}n.bad=!0};return t.ctrlKey&&s.toLowerCase()==="r"?(r(n.i-1),this.rsDraw(),!0):s==="Backspace"?(n.q=n.q.slice(0,-1),r(this.sh.history.length-1),this.rsDraw(),!0):s.length===1&&!t.ctrlKey&&!t.metaKey?(n.q+=s,r(Math.min(n.i,this.sh.history.length-1)),this.rsDraw(),!0):["Shift","Control","Alt","Meta"].includes(s)?!0:(this.rs=null,this.showPrompt(),this.setLine(n.hit),n.hit&&this.ctx.state?.set("ctrlr"),s==="Escape"||t.ctrlKey&&s==="g")}tab(){let t=this.ta.value.slice(0,this.ta.selectionStart),n=this.ta.value.slice(this.ta.selectionStart),{word:s,items:r}=this.lang.complete(this.sh,t);if(!r.length){Ue("tick");return}let o=t.slice(0,t.length-s.length),i=l=>{this.ta.value=o+l+n;let d=(o+l).length;this.ta.setSelectionRange(d,d),this.draw()};if(r.length===1){i(r[0].v),this.tabs=0,this.ctx.state?.set("tab");return}let a=r[0].v;for(let{v:l}of r)for(;!l.startsWith(a);)a=a.slice(0,-1);if(a=a.trimEnd(),a.length>s.length){i(a),this.ctx.state?.set("tab");return}this.tabs=(this.tabs??0)+1,this.tabs>1&&(this.commit(""),r.length>120?this.write(`Display all ${r.length} possibilities? Too many to list here. Type another letter first.
`):this.write(qn(r.map(l=>({s:l.label,w:l.label.length})),this.cols)),this.ctx.state?.set("tabtab"),this.showPrompt())}commit(t=""){let n=this.asking?.secret,s=document.createDocumentFragment();s.append(...[...this.prompt.childNodes].map(r=>r.cloneNode(!0)),n?"":this.ta.value,t,`
`),this.st={},this.out.append(s)}async enter(){let t=this.ta.value;if(this.busy&&!this.asking){this.write(`
`),this.ta.value="";return}if(this.commit(),this.ta.value="",this.hi=null,this.asking){let s=this.asking;this.asking=null,this.line.hidden=!0,s.resolve(t);return}this.rs&&(this.rs=null);let n=this.more?this.more+`
`+t:t;if(!n.trim())return this.write(this.sh.reap?.()??""),this.showPrompt(),this.next();if(!this.more&&this.lang.hist){let s=this.expandHist(n);if(s===null)return this.showPrompt(),this.next();s!==n&&(this.write(s+`
`),n=s)}if(this.lang.hist&&/^\s*:\s*\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/.test(n))return this.sh.history.push(n),this.ctx.state?.note("egg","forkbomb"),this.write(`bash: fork: retry: Resource temporarily unavailable
bash: fork: retry: Resource temporarily unavailable
bash: fork: nice try. This shell can count.
`),this.showPrompt(),this.next();try{this.lang.parse(n,this),this.more=""}catch(s){if(this.lang.more(s))return this.more=n,this.showPrompt(),this.next();if(this.more="",this.lang.syntax(s,n,this))return this.push(n),this.ctx.state?.note("line",n,2),this.showPrompt(),this.next();throw s}this.push(n),this.busy=!0,this.line.hidden=!0;try{let s=await this.sh.run(n);this.ctx.state?.note("line",n,s)}catch(s){console.error(s),this.write(this.lang.crash(s))}this.busy=!1,!this.dead&&(this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.write(`
`),this.write(this.sh.reap?.()??""),this.showPrompt(),this.next())}push(t){let n=this.sh.history;n.at(-1)!==t&&n.push(t)}next(){let t=this.queue.shift();if(t!==void 0){if(typeof t=="object"){this.insert(t.rest);return}this.ta.value=t,this.enter()}}expandHist(t){let n=this.sh.history,s=null;if(!/!/.test(t))return t;let r=t.replace(/'[^']*'|!(!|\$|-?\d+|[A-Za-z][\w-]*)/g,(o,i)=>{if(!i)return o;let a;return i==="!"?a=n.at(-1):i==="$"?a=n.at(-1)?.split(/\s+/).at(-1):/^-?\d+$/.test(i)?a=+i<0?n.at(+i):n[+i-1]:a=n.findLast(l=>l.startsWith(i)),a===void 0?(s=o,o):a});return s?(this.write(`bash: ${s}: event not found
`),null):(r!==t&&this.ctx.state?.set("bang"),r)}ask(t,{secret:n=!1}={}){return new Promise((s,r)=>{this.asking={prompt:C("span",{},t),secret:n,resolve:s,reject:r},this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.out.textContent&&this.write(`
`),this.showPrompt(),this.ta.focus(),this.queue.length&&typeof this.queue[0]=="string"&&this.next()})}exitShell(t,n){let s=this.sh.popFrame();n&&(this.commit(),this.write(s?`logout
`:"")),s?(s.users&&(this.sh.users=s.users),s.kind==="ssh"&&this.write(`Connection to ${s.label} closed.
`),this.ctx.state?.note("left",s.kind)):this.write(`logout
This is your last shell, so the lab keeps it open.
`),n&&this.showPrompt()}full(t){return new Promise(n=>{let s=C("div.t-full"),r=this.mode,o=i=>{s.remove(),this.mode=r,this.el.classList.toggle("is-full",!!r),this.ta.value="",this.ta.focus(),n(i)};this.el.append(s),this.el.classList.add("is-full"),this.ta.value="",this.mode=t(s,o),this.ta.focus(),this.mode.resize?.()})}pager(t,{title:n="",numbers:s=!1,man:r=!1}={}){return this.full((o,i)=>{let a=t.replace(/\n$/,"").split(`
`),l=C("pre.pg"),d=C("div.pg-bar");o.append(l,d);let u=0,c=null,p=null,f="",h=s,g=()=>Math.max(1,Math.floor(l.clientHeight/(this.lh||19))),m=this.ctx.state,b=()=>Math.max(0,a.length-g()),w=()=>{let S=g();u=Math.max(0,Math.min(b(),u)),de(l);let x=a.slice(u,u+S);x.forEach((y,A)=>{let L=C("div.pg-l");if(h&&L.append(C("span.td",{},String(u+A+1).padStart(6)+" ")),p&&p.test(y.replace(/\x1b\[[\d;]*m/g,""))){let I=y.replace(/\x1b\[[\d;]*m/g,""),E,F=new RegExp(p.source,"gi"),k=0;for(;(E=F.exec(I))&&E[0];)L.append(I.slice(k,E.index),C("mark",{},E[0])),k=F.lastIndex;L.append(I.slice(k))}else L.append(In(y||" "));l.append(L)});for(let y=x.length;y<S;y++)l.append(C("div.pg-l.tK",{},"~"));let T=u>=b();de(d).append(c!=null?c+"▏":f?C("span.tv",{},f):C("span.tv",{},r?` ${n} line ${u+1}${T?" (END)":""} (q to quit, / to search) `:T?"(END)":u===0?n:`${n} ${Math.round((u+S)/a.length*100)}%`)),c==null&&!f&&!r&&!T&&d.append(C("span.td",{},"  space next page   / search   q quit")),f=""},v=(S,x)=>{for(let T=S;T>=0&&T<a.length;T+=x)if(p.test(a[T].replace(/\x1b\[[\d;]*m/g,""))){u=T,w();return}f="Pattern not found  (press RETURN)",w()};return o.addEventListener("wheel",S=>{u+=Math.sign(S.deltaY)*3,w()},{passive:!0}),{resize:w,key:S=>{let x=S.key;if(x.length>1&&/^(Shift|Control|Alt|Meta|CapsLock)$/.test(x)||S.metaKey)return!1;if(c!=null){if(x==="Enter"){let y=c.slice(1),A=c[0];if(c=null,A==="/"&&y){try{p=new RegExp(y,"i")}catch{p=new RegExp(y.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i")}m?.set("pager-search"),v(u+(p.test(a[u]??"")?1:0),1);return}if(A===":"&&y==="q")return i();w()}else x==="Escape"?(c=null,w()):x==="Backspace"?(c=c.length>1?c.slice(0,-1):null,w()):x.length===1&&!S.ctrlKey&&(c+=x,w());return}let T=g();if(x==="q"||x==="Q"||S.ctrlKey&&x==="c")return m?.set("pager-quit"),i();if(x===" "||x==="f"||x==="PageDown")u+=T-1,m?.set("pager-page");else if(x==="b"||x==="PageUp")u-=T-1;else if(x==="d")u+=T>>1;else if(x==="u")u-=T>>1;else if(x==="j"||x==="ArrowDown"||x==="Enter")u++;else if(x==="k"||x==="ArrowUp")u--;else if(x==="g"||x==="Home")u=0;else if(x==="G"||x==="End")u=b(),m?.set("pager-end");else if(x==="/")c="/";else if(x===":")c=":";else{if(x==="n"&&p)return v(u+1,1);if(x==="N"&&p)return v(u-1,-1);if(x==="h")f="space/b: page  j/k: line  g/G: top/end  /word: search  n/N: next/previous  q: quit";else return!1}w()}}})}nano(t,n,s){let r=s.vfs,o=s.who,i="",a=!0,l="";if(t)try{i=r.read(t,o),a=!1,this.sh.note("read",t)}catch(d){d.code!=="ENOENT"&&(l=d.message)}return this.full((d,u)=>{let c=n??"",p="",f=null,h=C("div.na-h"),g=C("textarea.na-e",{spellcheck:!1,value:i,ariaLabel:"nano editor"}),m=C("div.na-m"),b=C("div.na-a",{hidden:!0}),w=C("div.na-f");g.setAttribute("autocorrect","off"),g.setAttribute("autocapitalize","off"),d.classList.add("nano"),d.append(h,g,m,b,w);let v=i,S=()=>g.value!==v,x=_=>{de(m),_&&m.append(C("span.tv",{},`[ ${_} ]`))},T=()=>{de(h).append(C("span",{},"  GNU nano 7.2"),C("span",{},c||"New Buffer"),C("span",{},S()?"Modified  ":""))},y=_=>_.replace("^","").toLowerCase(),A=_=>{de(w).append(..._.map(([N,K])=>C("button",{type:"button",tabIndex:-1,onPointerdown:V=>{V.preventDefault(),U(y(N))}},C("b",{},N)," "+K)))},L=[["^G","Help"],["^O","Write Out"],["^W","Where Is"],["^K","Cut"],["^X","Exit"],["^R","Read File"],["^\\","Replace"],["^U","Paste"],["^C","Location"],["^/","Go To Line"]];A(L);let I=(_,N,K,V)=>{f={cb:V,keys:K},b.hidden=!1,de(b).append(C("span",{},_));let R=null;N!=null&&(R=C("input",{value:N,spellcheck:!1,ariaLabel:_}),b.append(R),R.focus(),R.select(),R.addEventListener("keydown",j=>{if(j.stopPropagation(),j.key==="Enter"){j.preventDefault();let W=R.value;E(),V(W)}else(j.key==="Escape"||j.ctrlKey&&j.key.toLowerCase()==="c")&&(j.preventDefault(),E(),x("Cancelled"))})),A(K)},E=()=>{f=null,b.hidden=!0,A(L),g.focus()},F=_=>I("File Name to Write: ",c,[["^C","Cancel"]],N=>{if(!N)return x("Cancelled");let K=this.sh.abs(N);try{let V=g.value;V&&!V.endsWith(`
`)&&(V+=`
`),r.write(K,V,o),v=g.value=V,c=N,this.sh.note("wrote",K),this.ctx.state?.set("nano-saved"),x(`Wrote ${V.split(`
`).length-1} lines`),T(),_?.()}catch(V){x(`Error writing ${N}: ${V.message}`),Ue("bad")}}),k=()=>{let _=g.selectionStart,N=g.value,K=N.lastIndexOf(`
`,_-1)+1,V=N.indexOf(`
`,_);return V<0?V=N.length:V++,[K,V]},M=-1,U=_=>{if(f){if(_==="c")E(),x("Cancelled");else if(f.yn){let N=f.yn;_==="y"?(E(),N(!0)):_==="n"&&(E(),N(!1))}return}if(_==="x"){if(!S())return u();I("Save modified buffer? ",null,[["Y","Yes"],["N","No"],["^C","Cancel"]],null),f.yn=N=>N?F(u):u();return}if(_==="o")return F();if(_==="k"){let[N,K]=k(),V=g.value.slice(N,K);p=M===N?p+V:V,M=N,g.setRangeText("",N,K,"start"),T();return}if(_==="u"){g.setRangeText(p,g.selectionStart,g.selectionEnd,"end"),T();return}if(_==="w")return I("Search: ",this.lastS??"",[["^C","Cancel"]],N=>{this.lastS=N;let K=g.value.toLowerCase(),V=K.indexOf(N.toLowerCase(),g.selectionEnd);if(V<0&&(V=K.indexOf(N.toLowerCase())),V<0)return x(`"${N}" not found`);g.setSelectionRange(V,V+N.length);let R=K.slice(0,V).split(`
`).length;g.scrollTop=Math.max(0,(R-5)*(this.lh??19)),this.ctx.state?.set("nano-search")});if(_==="\\")return I("Search (to replace): ","",[["^C","Cancel"]],N=>N&&I(`Replace "${N}" with: `,"",[["^C","Cancel"]],K=>{let V=g.value.split(N).length-1;g.value=g.value.split(N).join(K),x(`Replaced ${V} occurrence${V===1?"":"s"}`),T()}));if(_==="/"||_==="_")return I("Enter line number: ","",[["^C","Cancel"]],N=>{let K=g.value.split(`
`),V=Math.max(1,Math.min(K.length,+N||1)),R=K.slice(0,V-1).join(`
`).length+(V>1?1:0);g.setSelectionRange(R,R)});if(_==="c"){let N=g.value.slice(0,g.selectionStart).split(`
`);return x(`line ${N.length}/${g.value.split(`
`).length}, col ${N.at(-1).length+1}`)}if(_==="g")return x("Type to edit. ^O saves, ^X exits. ^ means the Ctrl key");if(_==="r")return x("Read File is not part of this simulation")};return g.addEventListener("keydown",_=>{_.stopPropagation();let N=_.key.toLowerCase(),K={f1:"g",f2:"x",f3:"o",f6:"w",f9:"k",f10:"u"}[N];if(f?.yn){_.preventDefault(),U((_.ctrlKey,N));return}if(_.ctrlKey&&!_.metaKey&&!_.altKey&&/^[xokuwgcr\\/_]$/.test(N)||K){_.preventDefault(),U(K??N);return}_.key==="Tab"&&(_.preventDefault(),g.setRangeText("	",g.selectionStart,g.selectionEnd,"end")),M=N==="k"?M:-1}),g.addEventListener("input",()=>{T(),x("")}),T(),x(l?`Error reading ${n}: ${l}`:a?t?"New File":"Welcome to nano. For basic help, type Ctrl+G.":`Read ${i.split(`
`).length-1} lines${r.can(r.get(t),"w",o)?"":" (Warning: no write permission)"}`),setTimeout(()=>{g.focus(),g.setSelectionRange(0,0)},0),this.editing=S,{key:()=>!1}}).finally(()=>{this.editing=null})}vim(t,n,s){let r=s.vfs,o=s.who,i="",a=!0;if(t)try{i=r.read(t,o),a=!1,this.sh.note("read",t)}catch(l){if(l.code!=="ENOENT")return this.write(`"${n}" ${l.message}
`),Promise.resolve()}return this.full((l,d)=>{let u=i.replace(/\n$/,"").split(`
`),c=0,p=0,f=0,h="n",g="",m="",b=t?`"${n}" ${a?"[New]":`${u.length}L, ${i.length}B`}`:"",w={t:[],line:!0},v=[],S=[],x=null,T=!1,y=!1,A=n,L=0,I=this.ctx.state;I?.set("vim-open");let E=C("pre.vi"),F=C("div.vi-b");l.append(E,F),t||(u=[""]);let k=()=>{v.push([u.slice(),c,p]),S=[],y=!0},M=()=>u[p]??"",U=()=>{p=Math.max(0,Math.min(u.length-1,p)),c=Math.max(0,Math.min(M().length-(h==="i"?0:1),c)),c<0&&(c=0)},_=()=>{U();let O=Math.max(3,Math.floor(E.clientHeight/(this.lh||19)));p<f&&(f=p),p>=f+O&&(f=p-O+1),de(E);for(let D=0;D<O;D++){let G=f+D,B=C("div.pg-l");if(G>=u.length){B.append(C("span.tb.tfb",{class:"tb tblue"},"~")),E.append(B);continue}T&&B.append(C("span.ty",{},String(G+1).padStart(3)+" "));let z=u[G],Y=h==="v"&&G>=Math.min(L,p)&&G<=Math.max(L,p);if(G===p)B.append(z.slice(0,c),C("i.caret",{class:h==="i"?"thin":""},z[c]??" "),z.slice(c+1));else if(x&&x.test(z)){let Q=0,ae,ue=new RegExp(x.source,"g");for(;(ae=ue.exec(z))&&ae[0];)B.append(z.slice(Q,ae.index),C("mark",{},ae[0])),Q=ue.lastIndex;B.append(z.slice(Q))}else B.append(z||" ");Y&&B.classList.add("tv"),E.append(B)}de(F).append(C("span",{},h===":"?g+"▏":h==="i"?C("b",{},"-- INSERT --"):h==="v"?C("b",{},"-- VISUAL LINE --"):b),C("span",{},`${m}   ${p+1},${c+1}   ${u.length<=O?"All":f===0?"Top":f+O>=u.length?"Bot":Math.round(f/(u.length-O)*100)+"%"}`))},N=O=>{let D=O?this.sh.abs(O):t&&A===n?t:A?this.sh.abs(A):null;if(!D)return b="E32: No file name",!1;try{let G=u.join(`
`)+`
`;return r.write(D,G,o),this.sh.note("wrote",D),O&&!A&&(A=O),y=!1,b=`"${O??A}" ${u.length}L, ${G.length}B written`,I?.set("vim-saved"),!0}catch{return b=`"${O??A}" E212: Can't open file for writing`,!1}},K=O=>{if(x){for(let D=1;D<=u.length+1;D++){let G=(p+O*D+u.length*4)%u.length,B=x.exec(u[G]);if(B){(O>0&&G<=p||O<0&&G>=p)&&(b=`search hit ${O>0?"BOTTOM, continuing at TOP":"TOP, continuing at BOTTOM"}`),p=G,c=B.index,I?.set("vim-search");return}}b=`E486: Pattern not found: ${x.source}`}},V=()=>{let O=g.slice(1),D=g[0];if(h="n",g="",D==="/"||D==="?"){if(O){try{x=new RegExp(O)}catch{x=null,b="E486: Pattern not found: "+O;return}let B=x.exec(M().slice(c+1));B&&D==="/"?(c+=B.index+1,I?.set("vim-search")):K(D==="/"?1:-1)}return}let G;if(/^\d+$/.test(O)){p=+O-1,c=0;return}if(O==="$"){p=u.length-1;return}if(G=/^w(?:rite)?(!)?(?:\s+(\S+))?$/.exec(O)){N(G[2]);return}if(/^(wq|x|wq!|x!)$/.test(O))return!(O[0]==="w"||y)||N()?(I?.set("vim-quit"),d()):void 0;if(O==="q"||O==="qa"){if(y){b="E37: No write since last change (add ! to override)",Ue("tick");return}return I?.set("vim-quit"),d()}if(O==="q!"||O==="qa!")return I?.set("vim-quit"),I?.set("vim-force"),d();if(/^(set )?nu(mber)?$|^set nu$/.test(O)){T=!0;return}if(/^set no(nu|number)$/.test(O)){T=!1;return}if(/^noh/.test(O)){x=null;return}if(G=/^(%|\d+,\d+|\d+,\$)?s\/((?:\\.|[^/])*)\/((?:\\.|[^/])*)(?:\/([gi]*))?$/.exec(O)){let B=p,z=p;if(G[1]==="%")B=0,z=u.length-1;else if(G[1]){let[ue,Ne]=G[1].split(",");B=ue-1,z=Ne==="$"?u.length-1:Ne-1}let Y;try{Y=new RegExp(G[2],"g"+(G[4]?.includes("i")?"i":""))}catch{b="E486: bad pattern";return}k();let Q=0,ae=0;for(let ue=B;ue<=z&&ue<u.length;ue++){let Ne=0;u[ue]=u[ue].replace(Y,jn=>Ne&&!G[4]?.includes("g")?jn:(Ne++,G[3].replace(/\\(.)/g,"$1").replace(/&/g,jn))),Ne&&(Q+=Ne,ae++,p=ue)}b=Q?`${Q} substitution${Q>1?"s":""} on ${ae} line${ae>1?"s":""}`:`E486: Pattern not found: ${G[2]}`,Q&&I?.set("vim-sub");return}if(O==="help"||O==="h"){b="i insert  Esc normal  :w save  :q quit  :wq both  :q! discard";return}O&&(b=`E492: Not an editor command: ${O}`)},R=O=>{if(O>0){let D=/^(\w+|[^\w\s]+)?\s*/.exec(M().slice(c));c+D[0].length>=M().length&&p<u.length-1?(p++,c=/^\s*/.exec(M())[0].length):c+=D[0].length||1}else{c===0&&p>0&&(p--,c=M().length);let D=/(\w+|[^\w\s]+)\s*$/.exec(M().slice(0,c));c=D?D.index:0}},j=(O,D)=>{if(b="",D&&O==="r"){let Q=S.pop();Q?(v.push([u.slice(),c,p]),[u,c,p]=Q):b="Already at newest change";return}if(D&&(O==="d"||O==="f")){p+=12;return}if(D&&(O==="u"||O==="b")){p-=12;return}if(D&&O==="c"){m="",b="Type  :q!  and press <Enter> to abandon all changes and exit Vim";return}if(D)return;if(/[1-9]/.test(O)||O==="0"&&/\d$/.test(m)){m+=O;return}let G=/^(\d*)(.*)$/.exec(m),B=+(G[1]||1),z=G[2],Y=()=>{h="i",I?.set("vim-insert")};if(m="",z){if(z==="g"){O==="g"&&(p=G[1]?B-1:0,c=0);return}if(z==="r"){O.length===1&&(k(),u[p]=M().slice(0,c)+O+M().slice(c+1));return}if(z==="Z")return O==="Z"?(y&&N(),d()):O==="Q"?d():void 0;let Q=(ae,ue)=>{k();let Ne=M();w={t:[Ne.slice(ae,ue)],line:!1},z!=="y"&&(u[p]=Ne.slice(0,ae)+Ne.slice(ue),c=ae),z==="c"&&Y(),I?.set("vim-"+z)};if(O===z){k(),w={t:u.slice(p,p+B),line:!0},z==="d"&&(u.splice(p,B),u.length||(u=[""]),B>2&&(b=`${B} fewer lines`)),z==="c"&&(u.splice(p,B,""),c=0,Y()),z==="y"&&B>2&&(b=`${B} lines yanked`),I?.set("vim-"+z+z);return}if(O==="w"||O==="e"){let ae=(O==="w"&&z!=="c"?/^(\w+|[^\w\s]+)?\s*/:/^\s*(\w+|[^\w\s]+)?/).exec(M().slice(c));Q(c,c+(ae[0].length||1));return}if(O==="$")return Q(c,M().length);if(O==="0")return Q(0,c);if(O==="G"&&z==="d"){k(),w={t:u.splice(p),line:!0},u.length||(u=[""]);return}return}switch(O){case"h":case"ArrowLeft":case"Backspace":c-=B;break;case"l":case"ArrowRight":case" ":c+=B;break;case"j":case"ArrowDown":case"Enter":p+=B;break;case"k":case"ArrowUp":p-=B;break;case"w":for(let Q=0;Q<B;Q++)R(1);break;case"b":for(let Q=0;Q<B;Q++)R(-1);break;case"e":{let Q=/^.\s*(\w+|[^\w\s]+)/.exec(M().slice(c));Q&&(c+=Q[0].length-1);break}case"0":case"Home":c=0;break;case"^":c=/^\s*/.exec(M())[0].length;break;case"$":case"End":c=M().length;break;case"G":p=G[1]?B-1:u.length-1;break;case"g":case"d":case"y":case"c":case"r":case"Z":m=(G[1]||"")+O;break;case"i":Y(),v.length,k();break;case"a":k(),h="i",c=Math.min(M().length,c+1),Y();break;case"I":k(),c=/^\s*/.exec(M())[0].length,Y();break;case"A":k(),Y(),c=M().length;break;case"o":k(),u.splice(p+1,0,""),p++,c=0,Y();break;case"O":k(),u.splice(p,0,""),c=0,Y();break;case"x":case"Delete":k(),w={t:[M().slice(c,c+B)],line:!1},u[p]=M().slice(0,c)+M().slice(c+B),I?.set("vim-x");break;case"D":k(),w={t:[M().slice(c)],line:!1},u[p]=M().slice(0,c);break;case"C":k(),u[p]=M().slice(0,c),Y();break;case"J":p<u.length-1&&(k(),u[p]=M()+" "+u.splice(p+1,1)[0].trim());break;case"p":case"P":if(w.t.length){k();for(let Q=0;Q<B;Q++)if(w.line)u.splice(O==="p"?p+1:p,0,...w.t),O==="p"&&p++,c=0;else{let ae=O==="p"?c+1:c;u[p]=M().slice(0,ae)+w.t[0]+M().slice(ae),c=ae+w.t[0].length-1}I?.set("vim-p")}break;case"u":{let Q=v.pop();Q?(S.push([u.slice(),c,p]),[u,c,p]=Q,b="1 change; before #1",I?.set("vim-u")):b="Already at oldest change";break}case":":case"/":case"?":h=":",g=O;break;case"n":K(1);break;case"N":K(-1);break;case"V":case"v":h="v",L=p;break;case"Escape":x=null;break}},W=O=>{for(let D of O)if(D===`
`){let G=M();u[p]=G.slice(0,c),u.splice(p+1,0,G.slice(c)),p++,c=0}else u[p]=M().slice(0,c)+D+M().slice(c),c++;y=!0};return l.addEventListener("wheel",O=>{p+=Math.sign(O.deltaY)*3,_()},{passive:!0}),this.editing=()=>y,{resize:_,paste:O=>{h==="i"&&(W(O.replace(/\r/g,"")),_())},text:O=>{h==="i"&&(W(O),_())},key:O=>{let D=O.key;if(/^(Shift|Control|Alt|Meta|CapsLock|Dead|Process|Unidentified)$/.test(D)||O.metaKey||O.isComposing)return!1;let G=O.ctrlKey;if(h==="i")if(D==="Escape"||G&&(D==="["||D==="c"))h="n",c--,I?.set("vim-esc");else if(D==="Enter")W(`
`);else if(D==="Backspace"){if(c>0)u[p]=M().slice(0,c-1)+M().slice(c),c--;else if(p>0){let B=u.splice(p,1)[0];p--,c=M().length,u[p]+=B}y=!0}else if(D==="Delete")u[p]=M().slice(0,c)+M().slice(c+1);else if(D==="Tab")W("    ");else if(D==="ArrowLeft")c--;else if(D==="ArrowRight")c++;else if(D==="ArrowUp")p--;else if(D==="ArrowDown")p++;else if(D==="Home")c=0;else if(D==="End")c=M().length;else if(D.length===1&&!G)W(D);else return!1;else if(h===":")if(D==="Enter"){if(V()===void 0&&!l.isConnected)return}else if(D==="Escape")h="n",g="";else if(D==="Backspace")g=g.slice(0,-1),g||(h="n");else if(D.length===1&&!G)g+=D;else return!1;else if(h==="v")if(D==="Escape"||D==="V"||D==="v")h="n";else if(D==="j"||D==="ArrowDown")p++;else if(D==="k"||D==="ArrowUp")p--;else if(D==="G")p=u.length-1;else if("dyx".includes(D)){let B=Math.min(L,p),z=Math.max(L,p);k(),w={t:u.slice(B,z+1),line:!0},D!=="y"&&(u.splice(B,z-B+1),u.length||(u=[""])),b=`${z-B+1} lines ${D==="y"?"yanked":"deleted"}`,p=B,h="n"}else return!1;else j(D,G);l.isConnected&&_()}}}).finally(()=>{this.editing=null})}top(t){return this.full((n,s)=>{let r=C("pre.pg.top");n.append(r);let o="cpu",i=null,a="",l=()=>{if(!n.isConnected)return;this.sh.procs.tick();let c=Math.max(4,Math.floor(r.clientHeight/(this.lh||19))-8);de(r).append(In(pn(t,c,o).replace(/\n\n/,`
${i!=null?"PID to signal/kill [default pid = 1184] "+i+"▏":a}
`)))},d=()=>{clearInterval(u),s()},u=setInterval(l,1400);return this.ctx.state?.set("top"),{resize:l,key:c=>{let p=c.key;if(i!=null){if(p==="Enter"){let f=this.sh.procs.kill(+i,15,t.who);a=f==="ok"?"":f==="EPERM"?" Failed signal pid "+i+": Operation not permitted":" Invalid PID",f==="ok"&&this.sh.note("killed",+i,15),i=null}else p==="Backspace"?i=i.slice(0,-1):p==="Escape"?i=null:/\d/.test(p)&&(i+=p);l();return}if(p==="q"||c.ctrlKey&&p==="c")return d();if(p==="M")o="mem",this.ctx.state?.set("top-mem");else if(p==="P")o="cpu";else if(p==="k")i="";else if(p==="h")a=" q quit   M sort by memory   P sort by CPU   k kill";else return!1;l()}}})}train(){return this.full((t,n)=>{let s=["      ====        ________                ___________ ","  _D _|  |_______/        \\__I_I_____===__|_________| ","   |(_)---  |   H\\________/ |   |        =|___ ___|   ","   /     |  |   H  |  |     |   |         ||_| |_||   ","  |      |  |   H  |__--------------------| [___] |   ","  | ________|___H__/__|_____/[][]~\\_______|       |   ","  |/ |   |-----------I_____I [][] []  D   |=======|__ ","__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__ "," |/-=|___|=    ||    ||    ||    |_____/~\\___/        ","  \\_/      \\O=====O=====O=====O/      \\_/            "],r=C("pre.pg.train");t.append(r);let o=this.cols,i=0,a=setInterval(()=>{o-=2,i++;let l=["   (@@) (  ) (@)  ( )  @@    ()    @","  (   )   (@@@@)   (    )    (@@@)"][(i>>3)%2];r.textContent=`

`+[l,...s].map(d=>(o>=0?" ".repeat(o)+d:d.slice(-o)).slice(0,this.cols)).join(`
`),o<-56&&(clearInterval(a),n())},Et()?12:45);return{key:()=>{}}})}matrix(){return this.full((t,n)=>{let s=C("canvas.mx");t.append(s);let r=s.getContext("2d"),o,i,a,l=()=>{o=s.width=t.clientWidth,i=s.height=t.clientHeight,a=Array.from({length:Math.ceil(o/14)},()=>Math.random()*-40)};l();let d=setInterval(()=>{r.fillStyle="rgba(8,13,11,.16)",r.fillRect(0,0,o,i),r.font="14px JetBrains Mono,monospace",a.forEach((u,c)=>{let p=String.fromCharCode(33+Math.random()*90);r.fillStyle=Math.random()<.05?"#eafff2":"#34e27a",r.fillText(p,c*14,u*16),a[c]=u*16>i&&Math.random()>.95?0:u+1})},55);return{resize:l,key:u=>{(u.key==="q"||u.key==="Escape"||u.ctrlKey)&&(clearInterval(d),n())}}})}meltdown(){return this.full((t,n)=>{t.classList.add("melt");let s=C("pre.pg");t.append(s);let r=["removed '/boot/vmlinuz-6.8.0-49-generic'","removed '/etc/passwd'","removed '/home/learner/every photo you ever took'","removed '/usr/bin/ls'","removed '/usr/bin/rm'","","Kernel panic - not syncing: someone typed the thing","","...","","Just kidding. This computer is simulated, so everything is still here.","On a real server, that was the whole server.","","Rule: read every rm command twice, and check where / and * are.","","Press any key to get your shell back."],o=0,i=setInterval(()=>{s.append(r[o++]+`
`),o>=r.length&&clearInterval(i)},170);return this.ctx.state?.note("egg","rmroot"),{key:()=>{o>=r.length&&n()}}})}close(){this.dead=!0,this.ro.disconnect(),document.removeEventListener("selectionchange",this.sel),this.sh.job?.interrupt()}},ji={title:"Terminal",w:860,h:520,min:[340,200],desc:"command line shell bash",create:eo()};function eo(e,t){return(n,s)=>{let r=new Dn(n,s,typeof e=="function"?e(s):e),o=s.machine;return o.term=r,r.ta.addEventListener("focus",()=>{o.term=r,e&&(o.sh=r.sh)}),{term:r,open:i=>i?.type&&r.type(i.type),mounted:()=>r.ta.focus(),canClose:()=>!(r.editing?.()&&!confirm("There are unsaved changes in the editor. Close the terminal anyway?")),close:()=>{r.close(),o.term===r&&(o.term=null)},title:t?t(o):`${o.user}@${o.host}`}}}var he="/C/$Recycle.Bin",to=e=>e==="/C"?"C:\\":e.replace(/^\/C/,"C:").replace(/\//g,"\\"),no=(e,t)=>e.skin==="ws"?to(t):t,so={exe:"Application",txt:"Text file",md:"Markdown file",log:"Log file",csv:"CSV file",pdf:"PDF document",jpg:"JPEG image",png:"PNG image",zip:"Zip archive",gz:"Gzip archive",sh:"Shell script",docx:"Document",xlsx:"Spreadsheet",conf:"Config file",url:"Internet shortcut",html:"Web page",dll:"System library",db:"Database",php:"PHP script",lnk:"Shortcut"},Pn=(e,t)=>t.t==="d"?"Folder":t.t==="l"?"Link":so[(/\.(\w+)$/.exec(e)?.[1]??"").toLowerCase()]??(t.mode&73?"Program":"File"),_e=null,Wi={title:"Files",w:820,h:500,min:[340,240],single:!1,desc:"folders explorer",create(e,t){let n=t.machine,s=n.vfs,r=n.skin==="ws",o=n.kind==="win",i=()=>o?n.token(n.user,!1):{name:n.user,...n.users[n.user]},a=([R,j])=>h||!(R.startsWith(".")&&!o||o&&/[HS]/.test(j.attr??"")),l=t.args?.path??n.home,d=null,u=[],c=[],p="list",f=["name",1],h=!1,g=t.state,m=C("div.f-crumbs"),b=C("div.f-list",{tabIndex:0,"data-focus":"",role:"grid",ariaLabel:"Files"}),w=C("nav.f-side"),v=C("div.f-foot");b.dataset.focus="";let S=(R,j,W)=>C("button.ib",{type:"button",ariaLabel:j,title:j,onClick:W},st(R)),x=S("back","Back",()=>{u.length&&(c.push(l),l=u.pop(),N())}),T=S("fwd","Forward",()=>{c.length&&(u.push(l),l=c.pop(),N())}),y=S("up","Up one folder",()=>L(ne(l)));e.append(C("div.f-top",{},x,T,y,m,S("grid","Switch view",()=>{p=p==="list"?"grid":"list",N()}),(!r||o)&&C("button.ib",{type:"button",title:"Show hidden files",ariaLabel:"Show hidden files",onClick:R=>{h=!h,R.currentTarget.classList.toggle("on",h),g?.set("files.hidden"),N()}},".*")),C("div.f-main",{},w,b),v);let A=(R,j)=>{Ue("bad"),t.desk.notify(j,R instanceof ge?R.message+".":String(R),{icon:"files",kind:"bad"})},L=R=>{try{s.list(R,i())}catch(j){return A(j,`Cannot open ${Z(R)}`)}R!==l&&(u.push(l),c=[],l=R,d=null,g?.note("listed",R),N(!0))},I=R=>{let j=ee(R,l),W=s.tryGet(j);if(!W)return;if(W.t==="d")return L(j);if(l===he)return t.desk.notify("This file is in the recycle bin","Restore it first. Right-click the file and choose Restore.",{icon:"bin"});if(/\.url$/.test(R)){let D=/https?:\/\/\S+/.exec(W.data)?.[0];g?.note("open-link",D);return}let O=Object.entries(n.assoc??{}).find(([D])=>j.toLowerCase().endsWith(D));if(O)return t.desk.open(O[1],{path:j});if(W.bin)return/\.(jpe?g|png)$/i.test(R)?t.desk.notify(R,"Pictures are not drawn in this lab. You can still look at the raw bytes.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:j})}}):t.desk.notify(`Cannot open ${R}`,"No app here can show this file as text.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:j})}});try{s.read(j,i()),t.desk.open("editor",{path:j})}catch(D){A(D,`Cannot open ${R}`)}},E={rename:R=>{let j=[...b.querySelectorAll("[data-n]")].find(G=>G.dataset.n===R),W=j?.querySelector(".f-n");if(!W)return;let O=C("input.f-ren",{value:R,ariaLabel:"New name",onKeydown:G=>{G.stopPropagation(),G.key==="Enter"&&O.blur(),G.key==="Escape"&&(O.value=R,O.blur())},onBlur:()=>{let G=O.value.trim();if(G&&G!==R&&!G.includes("/"))try{if(s.exists(ee(G,l)))throw new ge("EEXIST");s.move(ee(R,l),ee(G,l),i()),d=G}catch(B){A(B,`Cannot rename ${R}`)}N()}});W.replaceWith(O),O.focus();let D=R.lastIndexOf(".");O.setSelectionRange(0,D>0?D:R.length)},del:R=>{let j=ee(R,l);try{r&&l!==he?(s.move(j,he+"/"+R,i()),(n.binFrom??={})[R]=j,g?.note("file-binned",j)):(s.remove(j,i(),{recursive:!0}),g?.note("file-deleted",j)),d=null}catch(W){A(W,`Cannot delete ${R}`)}},restore:R=>{try{s.move(he+"/"+R,n.binFrom?.[R]??n.home+"/"+R,i())}catch(j){A(j,`Cannot restore ${R}`)}},paste:()=>{if(!_e)return;let R=Z(_e.path),j=ee(R,l);s.exists(j)&&(j=ee(R.replace(/(\.[^.]+)?$/," (copy)$1"),l));try{_e.cut?s.move(_e.path,j,i()):s.copy(_e.path,j,i()),_e.cut&&(_e=null)}catch(W){A(W,"Cannot paste")}},mk:R=>{let j=R?"New folder":"New file.txt",W=2;for(;s.exists(ee(j,l));)j=R?`New folder ${W++}`:`New file ${W++}.txt`;try{R?s.mkdir(ee(j,l),i()):s.write(ee(j,l),"",i()),N(),E.rename(j)}catch(O){A(O,"Cannot create it here")}}},F=R=>{let j=ee(R,l),W=s.tryGet(j,{follow:!1});if(!W)return;g?.note("props",j),g?.set("props:"+j);let O=s.size(W),D=[["Type",Pn(R,W)],["Detected as",W.t==="f"?Kn(W).split(",")[0]:"-"],["Location",no(n,l)],["Size",`${ce(O)} (${O.toLocaleString("en")} bytes)`],["Modified",X("%e %b %Y, %H:%M",W.m)],...o?[["Owner",W.acl2?.o??"-"],["Attributes",[...W.attr??""].map(B=>({R:"Read-only",H:"Hidden",S:"System",A:"Archive"})[B]).join(", ")||"-"],["Publisher",W.pub??(/\.exe$/i.test(R)?"Unknown (not signed)":"-")],["Permissions",C("ul.f-acl",{},(W.acl2?.L??[]).map(B=>C("li",{},`${B.w.replace(/^.*\\/,"")}: ${B.a?"":"DENY "}${{F:"Full control",M:"Modify",RX:"Read and run",R:"Read",W:"Write"}[B.r]??B.r}${B.i?" (inherited)":""}`)))],...W.ads?.["Zone.Identifier"]?[["Security",C("div",{},"This file came from another computer. ",C("button.btn.sm",{type:"button",onClick:()=>{delete W.ads["Zone.Identifier"],g?.note("unblocked",j),g?.set("unblocked",j),G.remove()}},"Unblock"))]]:[]]:r?[["Owner",W.u],["Publisher",W.pub??(/\.exe$/i.test(R)?"Unknown (not signed)":"-")]]:[["Owner",`${W.u} : ${W.g}`],["Permissions",`${We(W)}  (${xt(W)})`],["Inode",W.ino]]],G=C("div.f-props",{role:"dialog",ariaLabel:"Properties"},C("div.f-ph",{},ct(R,W,40),C("b",{},R),C("button.ib",{type:"button",ariaLabel:"Close",onClick:()=>G.remove()},st("close",16))),C("dl",{},D.map(([B,z])=>[C("dt",{},B),C("dd",{},z)])));e.querySelector(".f-props")?.remove(),e.append(G),Yt(G,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:150}),G.querySelector("button").focus()},k=(R,j)=>{if(R.preventDefault(),R.stopPropagation(),j){M(j);let W=ee(j,l),O=s.tryGet(W,{follow:!1});t.desk.menu(R,l===he?[{label:"Restore",run:()=>E.restore(j)},{label:"Delete for good",danger:!0,run:()=>E.del(j)},null,{label:"Properties",run:()=>F(j)}]:[{label:"Open",run:()=>I(j)},O.t==="f"&&t.desk.apps.includes("hex")?{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:W})}:null,null,{label:"Cut",run:()=>{_e={path:W,cut:!0}}},{label:"Copy",run:()=>{_e={path:W}}},{label:"Rename",run:()=>E.rename(j)},{label:"Delete",danger:!0,run:()=>E.del(j)},null,{label:"Properties",run:()=>F(j)}].filter((D,G,B)=>D||B[G-1]))}else t.desk.menu(R,l===he?[{label:"Empty recycle bin",danger:!0,off:!s.list(he).length,run:()=>{for(let[W]of s.list(he))g?.note("file-deleted",n.binFrom?.[W]??W),s.remove(he+"/"+W,null,{recursive:!0});g?.set("bin-emptied"),Ue("close")}}]:[{label:"New folder",run:()=>E.mk(!0)},{label:"New text file",run:()=>E.mk(!1)},{label:"Paste",off:!_e,run:E.paste},null,{label:"Refresh",run:()=>N()}])},M=R=>{d=R;for(let j of b.querySelectorAll("[data-n]")){let W=j.dataset.n===R;j.classList.toggle("sel",W),j.setAttribute("aria-selected",W)}U()},U=()=>{let R=0;try{R=s.list(l,i()).filter(a).length}catch{}let j=d&&s.tryGet(ee(d,l));de(v).append(C("span",{},`${R} item${R===1?"":"s"}`),j?C("span",{},`${d}${j.t==="f"?"  "+ce(s.size(j))+(s.size(j)<1024?" B":""):""}`):"",l===he&&R?C("button.btn.sm",{type:"button",onClick:()=>{for(let[W]of s.list(he))g?.note("file-deleted",n.binFrom?.[W]??W),s.remove(he+"/"+W,null,{recursive:!0});g?.set("bin-emptied"),Ue("close")}},"Empty recycle bin"):"")},_=(R,j,W)=>{if(Jn())return;let O=null,D=null;Zn(W,{threshold:7,start:()=>{O=C("div.f-ghost",{},ct(R,s.get(ee(R,l)),28),R),document.body.append(O),j.classList.add("ghosted")},move:(G,B,z)=>{O.style.transform=`translate(${z.clientX+10}px,${z.clientY+8}px)`,document.querySelector(".shield").style.pointerEvents="none";let Y=document.elementFromPoint(z.clientX,z.clientY)?.closest("[data-drop]");document.querySelector(".shield").style.pointerEvents="",Y!==D&&(D?.classList.remove("drop"),D=Y&&Y.dataset.drop!==ee(R,l)&&Y.dataset.drop!==l?Y:null,D?.classList.add("drop"))},end:(G,B)=>{if(j.classList.remove("ghosted"),O?.remove(),D?.classList.remove("drop"),B&&D){let z=D.dataset.drop;try{if(z===he)return E.del(R);let Y=ee(R,z);if(s.exists(Y))throw new ge("EEXIST");s.move(ee(R,l),Y,i()),Ue("snap"),g?.note("dragged-file",Y),g?.set("files.dragged")}catch(Y){A(Y,`Cannot move ${R}`)}}}})},N=R=>{s.exists(l)||(l=n.home),x.disabled=!u.length,T.disabled=!c.length,y.disabled=l==="/"||r&&l==="/C",de(m);let j=l.split("/").filter(Boolean),W=(z,Y)=>C("button.crumb",{type:"button","data-drop":Y,onClick:()=>L(Y)},z);r||m.append(W("/","/"));let O="";j.forEach((z,Y)=>{O+="/"+z,(Y||!r)&&m.append(Y?C("span.sep",{},st("fwd",12)):""),m.append(W(r&&!Y?"C:":l===he&&Y?"Recycle Bin":z,O))}),m.scrollLeft=1e4,de(w).append(...(n.places??[]).filter(([,z])=>z===he||s.exists(z)).map(([z,Y])=>C("button.f-pl",{type:"button",class:Y===l?"on":"","data-drop":Y,onClick:()=>L(Y)},ct("x",{t:"d",mode:0},18),z)));let D=[],G=null;try{D=s.list(l,i())}catch(z){G=z}D=D.filter(a);let B={name:([z,Y])=>(Y.t==="d"?"0":"1")+z.toLowerCase(),date:([,z])=>z.m,type:([z,Y])=>Pn(z,Y),size:([,z])=>z.t==="d"?-1:s.size(z)}[f[0]];D.sort((z,Y)=>(B(z)<B(Y)?-1:B(z)>B(Y)?1:0)*f[1]),de(b),b.className="f-list "+p,p==="list"&&b.append(C("div.f-head",{},[["name","Name"],["date","Modified"],["type","Type"],["size","Size"]].map(([z,Y])=>C("button",{type:"button",onClick:()=>{f=[z,f[0]===z?-f[1]:1],N()}},Y,f[0]===z?f[1]>0?" ▲":" ▼":"")))),G?b.append(C("p.f-empty",{},G.message)):D.length||b.append(C("p.f-empty",{},l===he?"The recycle bin is empty":"This folder is empty"));for(let[z,Y]of D){let Q=ee(z,l),ae=C("div.f-row",{role:"row",class:z===d?"sel":"","data-n":z,"data-drop":Y.t==="d"?Q:null,onPointerdown:ue=>{ue.target.closest("input")||(M(z),_(z,ae,ue))},onDblclick:()=>I(z),onClick:ue=>{ue.pointerType==="touch"&&I(z)},onContextmenu:ue=>k(ue,z)},C("span.f-ic",{},ct(z,Y,p==="grid"?44:22),Y.t==="l"?C("i.lnk",{},"↗"):""),C("span.f-n",{},z));p==="list"&&ae.append(C("span.f-d",{},X("%d/%m/%Y %H:%M",Y.m)),C("span.f-t",{},Pn(z,Y)),C("span.f-s",{},Y.t==="d"?"":ce(s.size(Y))+(s.size(Y)<1024?" B":""))),b.append(ae)}R&&Yt(b,[{opacity:.3,transform:"translateX(10px)"},{opacity:1,transform:"none"}],{duration:160}),U(),t.setTitle?.(l===he?"Recycle Bin":(j.at(-1)==="C"?"C:":j.at(-1))??"Files")};b.addEventListener("contextmenu",R=>{R.target.closest("[data-n]")||k(R,null)}),b.addEventListener("pointerdown",R=>{R.target.closest("[data-n],.f-head")||M(null)}),b.addEventListener("keydown",R=>{if(R.target!==b)return;let j=[...b.querySelectorAll("[data-n]")].map(D=>D.dataset.n),W=j.indexOf(d),O={ArrowDown:()=>M(j[Math.min(j.length-1,W+1)]),ArrowUp:()=>M(j[Math.max(0,W-1)]),Enter:()=>d&&I(d),Delete:()=>d&&E.del(d),F2:()=>d&&E.rename(d),Backspace:()=>!y.disabled&&L(ne(l))}[R.key];O&&j.length&&(O(),R.preventDefault(),b.querySelector(".sel")?.scrollIntoView({block:"nearest"}))});let K=0,V=s.on(()=>{cancelAnimationFrame(K),K=requestAnimationFrame(()=>{b.querySelector(".f-ren")||N()})});return N(),g?.note("listed",l),{close:V,open:R=>R.path&&L(R.path)}}};export{C as a,ro as b,de as c,oo as d,Et as e,Yt as f,Jn as g,Zn as h,uo as i,co as j,st as k,go as l,ct as m,Je as n,pt as o,tn as p,ht as q,ir as r,nn as s,Me as t,rn as u,ko as v,nr as w,xo as x,rt as y,ve as z,$t as A,Te as B,Wr as C,tt as D,gi as E,wi as F,yi as G,Ue as H,ji as I,eo as J,no as K,Wi as L};
