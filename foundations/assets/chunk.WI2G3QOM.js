import{a as Yn}from"./chunk.RBQ4OPNS.js";import{A as ce,B as Z,C as Bn,E as qn,F as Kn,L as Vn,a as ge,b as He,c as ee,d as ne,e as J,f as ut,g as We,h as xt,i as St,j as Mt,k as Ne,l as Be,m as qe,n as zn,o as Et,p as H,q as I,r as Zt,s as Gn,t as Hn,u as Wn,v as Tt,w as At,x as q,y as $,z as le}from"./chunk.TWKW7MZQ.js";var Xs="http://www.w3.org/2000/svg";function C(e,t,...n){let[s,...o]=e.split("."),r=document.createElement(s||"div");return o.length&&(r.className=o.join(" ")),Zn(r,t,n)}function cr(e,t,...n){return Zn(document.createElementNS(Xs,e),t,n)}function Zn(e,t,n){for(let[s,o]of Object.entries(t??{}))if(!(o==null||o===!1))if(s.startsWith("on"))e.addEventListener(s.slice(2).toLowerCase(),o);else if(s==="style"&&typeof o=="object")for(let[r,i]of Object.entries(o))r.startsWith("--")?e.style.setProperty(r,i):e.style[r]=i;else s==="html"?e.innerHTML=o:s==="class"?e.setAttribute("class",[e.getAttribute("class"),o].filter(Boolean).join(" ")):s in e&&!(e instanceof SVGElement)&&!["list","form"].includes(s)?e[s]=o:e.setAttribute(s,o===!0?"":o);return Xt(e,n),e}function Xt(e,t){for(let n of[t].flat(1/0))n!=null&&n!==!1&&e.append(n instanceof Node?n:String(n));return e}var de=e=>(e.replaceChildren(),e),fr=(e,t,n)=>Math.max(t,Math.min(n,e)),Ct=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Js="cubic-bezier(.2,.85,.25,1)";function Jt(e,t,n){return e.animate?e.animate(t,{duration:Ct()?1:n.duration??200,easing:n.easing??Js,fill:n.fill??"none",delay:Ct()?0:n.delay??0}).finished.catch(()=>{}):Promise.resolve()}var Xn=()=>innerWidth<900;function Jn(e,{move:t,end:n,start:s,threshold:o=3,cursor:r}){if(e.button)return;let i=e.clientX,a=e.clientY,l=!1,d=e.pointerId,u=C("div.shield",{style:{cursor:r??"grabbing"}}),c=f=>{if(f.pointerId!==d)return;let p=f.clientX-i,g=f.clientY-a;if(!l){if(Math.hypot(p,g)<o)return;l=!0,document.body.append(u),s?.(f)}f.preventDefault(),t(p,g,f)},h=f=>{f.pointerId===d&&(removeEventListener("pointermove",c),removeEventListener("pointerup",h),removeEventListener("pointercancel",h),u.remove(),n?.(f,l))};addEventListener("pointermove",c,{passive:!1}),addEventListener("pointerup",h),addEventListener("pointercancel",h)}var we="#fff",Qn={powershell:["#3d6fd1","#1b3f8f",`<path d="M14 15l9 9-9 9" fill="none" stroke="${we}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 33h9" stroke="#9fd0ff" stroke-width="4" stroke-linecap="round"/>`],psadmin:["#3d6fd1","#1b3f8f",`<path d="M12 14l9 9-9 9" fill="none" stroke="${we}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 22l8 3v6c0 5-3.500 8-8 10-4.500-2-8-5-8-10v-6z" fill="#ffd34d" stroke="#7a5200" stroke-width="1.200"/><path d="M32 22v19M24.300 30.500h15.400" stroke="#2f63c4" stroke-width="2.200"/>`],cmd:["#3b4147","#15181b",`<path d="M12 17l6 6-6 6" fill="none" stroke="${we}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 30h11" stroke="${we}" stroke-width="3.200" stroke-linecap="round"/><path d="M36 14v9" stroke="#8fa39c" stroke-width="3.200" stroke-linecap="round"/>`],regedit:["#57b6d9","#1d6f96",`<path d="M24 9l12 6.500v13L24 35l-12-6.500v-13z" fill="${we}"/><path d="M12 15.500L24 22l12-6.500M24 22v13" stroke="#1d6f96" stroke-width="1.800" fill="none"/><path d="M33 30l6 3v6l-6 3-6-3v-6z" fill="#ffd34d"/>`],eventvwr:["#f0a640","#b8691a",`<rect x="11" y="10" width="21" height="28" rx="2.500" fill="${we}"/><path d="M15 17h13M15 22h13M15 27h8" stroke="#b8691a" stroke-width="2.200" stroke-linecap="round"/><path d="M33 24l7.500 13h-15z" fill="#d23b2f"/><path d="M33 29v3.500M33 34.800v.2" stroke="${we}" stroke-width="2" stroke-linecap="round"/>`],services:["#8ea0ad","#4e5f6c",`<path d="M21 10h5l1 4 3.500 1.500L34 13l3.500 3.500-2.500 3.500 1.500 3.500 4 1v5l-4 1-1.500 3.500" fill="none" stroke="${we}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="9.500" fill="${we}"/><circle cx="20" cy="28" r="3.600" fill="#4e5f6c"/><path d="M20 16.500v4M20 35.500v4M8.500 28h4M27.500 28h4" stroke="${we}" stroke-width="4"/>`],usersapp:["#5fb8a5","#22776a",`<circle cx="18" cy="18" r="6" fill="${we}"/><path d="M7 36c0-7 5-11 11-11s11 4 11 11z" fill="${we}"/><circle cx="32" cy="20" r="4.800" fill="#d5f3ec"/><path d="M31 27c6 0 10 3.500 10 9h-9c0-3.500-.5-6.500-2.800-8.800z" fill="#d5f3ec"/>`],taskschd:["#7f8cf0","#4450b8",`<circle cx="24" cy="25" r="13" fill="${we}"/><path d="M24 17v8l6 4" fill="none" stroke="#4450b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 13l5-4M36 13l-5-4" stroke="${we}" stroke-width="3" stroke-linecap="round"/>`],winsec:["#46a5e8","#1b5fae",`<path d="M24 8l14 5v10c0 9-6 14.500-14 18-8-3.500-14-9-14-18V13z" fill="${we}"/><path d="M17.500 24l4.500 4.500 9-9.500" fill="none" stroke="#1b5fae" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>`]};var es={...Qn},gr={win:()=>import("./man.SPPJRON2.js")},wr={win:"Windows"};var tn="ss-foundations-v1",Lt=()=>({v:1,labs:{},eggs:{},cmds:{},started:Date.now(),days:{}}),$e=Lt(),en=!0;try{let e=localStorage.getItem(tn);e&&($e={...Lt(),...JSON.parse(e)})}catch{en=!1}var Qt=new Set,ts=0,Je={get data(){return $e},persistent:()=>en,save(){clearTimeout(ts),ts=setTimeout(()=>{try{localStorage.setItem(tn,JSON.stringify($e))}catch{en=!1}},60);for(let e of Qt)e()},on(e){return Qt.add(e),()=>Qt.delete(e)},lab(e){return $e.labs[e]??={done:{},hints:0}},peek(e){return $e.labs[e]},egg(e){return $e.eggs[e]?!1:($e.eggs[e]=Date.now(),this.save(),!0)},cmd(e){if($e.cmds[e]){$e.cmds[e]++;return}$e.cmds[e]=1,this.save()},export(){return JSON.stringify($e,null,1)},import(e){let t=JSON.parse(e);if(!t||t.v!==1||typeof t.labs!="object")throw new Error("not a progress file");$e={...Lt(),...t},this.save()},wipe(){$e=Lt(),this.save()}};addEventListener("pagehide",()=>{try{localStorage.setItem(tn,JSON.stringify($e))}catch{}});var Qs={key:'<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5L19.5 4M16 7.5l3 3M13.5 10l2 2"/>',expand:'<path d="M4 9.5V4h5.5M20 9.5V4h-5.5M4 14.5V20h5.5M20 14.5V20h-5.5M4.5 4.5l5 5M19.5 4.5l-5 5M4.5 19.5l5-5M19.5 19.5l-5-5"/>',shrink:'<path d="M10 4.5V10H4.5M14 4.5V10h5.5M10 19.5V14H4.5M14 19.5V14h5.5M9.5 9.5L4 4M14.5 9.5L20 4M9.5 14.5L4 20M14.5 14.5l5.5 5.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',min:'<path d="M6 12h12"/>',max:'<rect x="6" y="6" width="12" height="12" rx="1.5"/>',restore:'<rect x="5" y="8.5" width="10.5" height="10.5" rx="1.5"/><path d="M9 5.5h8.5A1.5 1.5 0 0 1 19 7v8.5"/>',back:'<path d="M14.5 6l-6 6 6 6"/>',fwd:'<path d="M9.5 6l6 6-6 6"/>',up:'<path d="M12 18V7M7 11.5L12 6.5l5 5"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chev:'<path d="M7 10l5 5 5-5"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',bulb:'<path d="M9 17.5h6M10 20.5h4M8 13.6a5.5 5.5 0 1 1 8 0c-.7.7-1 1.4-1 2.4H9c0-1-.3-1.7-1-2.4z"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.5v4h4"/>',sound:'<path d="M5 9.5v5h3l4 3.5V6L8 9.5H5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M5 9.5v5h3l4 3.5V6L8 9.5H5zM16 10l4.5 4.5M20.5 10L16 14.5"/>',full:'<path d="M5 9.5V5h4.5M19 9.5V5h-4.5M5 14.5V19h4.5M19 14.5V19h-4.5"/>',sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',moon:'<path d="M20 13.5A8 8 0 1 1 10.5 4a6.3 6.3 0 0 0 9.5 9.5z"/>',book:'<path d="M4.5 5.5c2.5-1 5-.8 7.5.8 2.5-1.6 5-1.8 7.5-.8v13c-2.5-1-5-.8-7.5.8-2.5-1.6-5-1.8-7.5-.8zM12 6.5v12.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',quiz:'<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1-1.3 2M12 17.2v.1"/><circle cx="12" cy="12" r="8.5"/>',panel:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M10 5v14"/>',flag:'<path d="M6 20.5V4.5M6 5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',play:'<path d="M8 5.5v13l10.5-6.5z"/>',pause:'<path d="M8.5 6v12M15.5 6v12"/>',step:'<path d="M6 5.5v13L15 12zM18 5.5v13"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1"/>',plus:'<path d="M12 6v12M6 12h12"/>',trash:'<path d="M5.5 7.5h13M10 7V5h4v2M7.5 7.5l.8 11.5h7.4l.8-11.5M10.5 11v5M13.5 11v5"/>',wifi:'<path d="M4 10a12 12 0 0 1 16 0M7 13.3a7.5 7.5 0 0 1 10 0M10 16.5a3 3 0 0 1 4 0"/>',lock:'<rect x="6" y="11" width="12" height="8.5" rx="1.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',out:'<path d="M10 5H5.5v13.5H19V14M13.5 5H19v5.5M19 5l-8 8"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',power:'<path d="M12 4v8M7.5 6.7a7 7 0 1 0 9 0"/>',grid:'<rect x="5" y="5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="5" width="5.5" height="5.5" rx="1"/><rect x="5" y="13.5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="13.5" width="5.5" height="5.5" rx="1"/>',dl:'<path d="M12 4.5v10M7.5 10.5l4.5 4.5 4.5-4.5M5 19h14"/>',ul:'<path d="M12 15V5M7.5 9L12 4.5 16.5 9M5 19h14"/>',rabbit:'<path d="M9 10C7.5 7 7.3 3.5 8.8 3.3c1.5-.2 2.2 3 2.4 5.7M13 9c.3-3 1.3-5.9 2.7-5.5 1.4.4.8 4-.8 6.6M6.5 15.2c0-3.3 2.4-6 5.6-6s5.4 2.7 5.4 6-2.3 5.3-5.4 5.3-5.6-2-5.6-5.3zM10 14.2v.1M14 14.2v.1M11.2 16.8l.9.7.8-.7"/>'},st=(e,t=18)=>C("span.i",{html:`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Qs[e]??""}</svg>`}),se="#fff",ns={terminal:["#1b2421","#0c1210",'<path d="M13 16l8 8-8 8" fill="none" stroke="#34e27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 33h10" stroke="#4fc3f7" stroke-width="4" stroke-linecap="round"/>'],files:["#ffd36b","#f0a92e",'<path d="M10 16a2 2 0 0 1 2-2h8l3 4h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff6dc"/><path d="M10 22h28v11a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff"/>'],editor:["#7db7ff","#3b78d8",`<rect x="13" y="10" width="22" height="28" rx="2.5" fill="${se}"/><path d="M17 17h14M17 22h14M17 27h9" stroke="#3b78d8" stroke-width="2.2" stroke-linecap="round"/><path d="M36 21l3 3-9 9-4 1 1-4z" fill="#ffc14d"/>`],taskmgr:["#4bc6b9","#1f8a83",`<rect x="10" y="13" width="28" height="22" rx="2.5" fill="${se}"/><path d="M13 27l5-1 3-7 4 11 3-6 2 3h5" fill="none" stroke="#1f8a83" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`],hex:["#b79bff","#6f4fd0",`<path d="M24 9l12 7v15l-12 7-12-7V16z" fill="${se}"/><text x="24" y="28.5" font-family="JetBrains Mono,monospace" font-weight="700" font-size="11" text-anchor="middle" fill="#6f4fd0">0x</text>`],bits:["#ff9f8a","#dc5a48",`<rect x="10" y="18" width="13" height="13" rx="6.5" fill="${se}"/><rect x="25" y="18" width="13" height="13" rx="6.5" fill="#7d2218"/><circle cx="16.5" cy="24.5" r="3.5" fill="#dc5a48"/><circle cx="31.5" cy="24.5" r="3.5" fill="${se}"/>`],builder:["#8fd694","#3a9a5a",`<rect x="12" y="12" width="24" height="24" rx="2.5" fill="#1d5a36"/><rect x="18" y="18" width="12" height="12" rx="1.5" fill="${se}"/><path d="M15 15h1M15 33h1M32 15h1M32 33h1M21 14v2M27 14v2M21 32v2M27 32v2M14 21h2M14 27h2M32 21h2M32 27h2" stroke="#ffd36b" stroke-width="2" stroke-linecap="round"/>`],cpu:["#6f8cff","#3247b8",`<rect x="14" y="14" width="20" height="20" rx="3" fill="${se}"/><rect x="19" y="19" width="10" height="10" rx="1.5" fill="#3247b8"/><path d="M19 9v4M24 9v4M29 9v4M19 35v4M24 35v4M29 35v4M9 19h4M9 24h4M9 29h4M35 19h4M35 24h4M35 29h4" stroke="${se}" stroke-width="2.2" stroke-linecap="round"/>`],cache:["#ffb35c","#d9731a",`<rect x="20" y="10" width="8" height="6" rx="1.5" fill="${se}"/><rect x="16" y="18" width="16" height="6" rx="1.5" fill="#fff" opacity=".9"/><rect x="12" y="26" width="24" height="6" rx="1.5" fill="#fff" opacity=".75"/><rect x="8" y="34" width="32" height="5" rx="1.5" fill="#fff" opacity=".5"/>`],memory:["#ff86b0","#c93a72",`<rect x="9" y="16" width="30" height="15" rx="2" fill="${se}"/><path d="M14 20v7M20 20v7M26 20v7M32 20v7" stroke="#c93a72" stroke-width="3.5"/><path d="M12 31v4M17 31v4M22 31v4M27 31v4M32 31v4M36 31v4" stroke="${se}" stroke-width="2"/>`],sched:["#59d0e8","#1b87ab",`<circle cx="24" cy="24" r="14" fill="${se}"/><path d="M24 24V10a14 14 0 0 1 12.1 21z" fill="#ffc14d"/><path d="M24 24l12.1 7A14 14 0 0 1 12 31z" fill="#1b87ab"/>`],planner:["#ff9d6c","#d9532c",`<rect x="10" y="12" width="28" height="27" rx="4" fill="${se}"/><path d="M10 16a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v4H10z" fill="#7a2410"/><path d="M17 9v6M31 9v6" stroke="${se}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="29.5" r="6.4" fill="none" stroke="#d9532c" stroke-width="2.4"/><path d="M24 26v3.7l2.6 1.8" fill="none" stroke="#d9532c" stroke-width="2.2" stroke-linecap="round"/>`],logview:["#7fa8ff","#3557c9",`<rect x="9" y="11" width="30" height="26" rx="4" fill="${se}"/><path d="M14 30v-4M19 30v-9M24 30v-5M29 30V17M34 30v-7" stroke="#3557c9" stroke-width="3" stroke-linecap="round"/><path d="M29 22v-5" stroke="#ff5d5d" stroke-width="3" stroke-linecap="round"/>`],trace:["#a4d65e","#5b9622",`<path d="M10 16h28M10 24h28M10 32h28" stroke="${se}" stroke-width="2.6" stroke-linecap="round"/><circle cx="17" cy="16" r="3.6" fill="#24430a"/><circle cx="30" cy="24" r="3.6" fill="#24430a"/><circle cx="22" cy="32" r="3.6" fill="#ffd36b"/>`],disk:["#aab8c5","#5e7387",`<rect x="11" y="10" width="26" height="28" rx="3" fill="${se}"/><circle cx="24" cy="21.5" r="8" fill="#5e7387"/><circle cx="24" cy="21.5" r="2.5" fill="${se}"/><path d="M15 33.5h8" stroke="#5e7387" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="33.5" r="1.6" fill="#34c26a"/>`],perms:["#ffd36b","#d08a10",`<path d="M24 9l12 4v9c0 8-5 13-12 16-7-3-12-8-12-16v-9z" fill="${se}"/><path d="M19 24l4 4 7-8" fill="none" stroke="#d08a10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],guide:["#5fe39a","#1aa35d",`<path d="M10 13c5-2 10-1.5 14 1.5 4-3 9-3.5 14-1.5v21c-5-2-10-1.5-14 1.5-4-3-9-3.5-14-1.5z" fill="${se}"/><path d="M24 14.5V35" stroke="#1aa35d" stroke-width="2"/><path d="M14 19l3 2.5-3 2.5M28.5 20h6M28.5 25h6" fill="none" stroke="#1aa35d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],report:["#ff8f6b","#d2502a",`<rect x="13" y="11" width="22" height="27" rx="2.5" fill="${se}"/><rect x="18.5" y="8.5" width="11" height="6" rx="2" fill="#7a2a12"/><path d="M17.5 21l2 2 3-3.5M17.5 29l2 2 3-3.5M26 22h5.5M26 30h5.5" fill="none" stroke="#d2502a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`],weather:["#7cc8ff","#2f7fd6",`<circle cx="19" cy="19" r="6.5" fill="#ffd34d"/><path d="M17 34a6 6 0 0 1 .5-12 8.5 8.5 0 0 1 16 2.5A5 5 0 0 1 33 34z" fill="${se}"/>`],ram:["#ff5d8f","#7d3cff",`<path d="M27 8L13 26h9l-3 14 16-20h-9z" fill="#ffe14d" stroke="${se}" stroke-width="1.5" stroke-linejoin="round"/>`],bin:["#dfe6e3","#a9b6b1",`<path d="M14 16h20l-2 21a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2z" fill="${se}"/><path d="M12 15h24M20 15v-3h8v3M21 21v12M27 21v12" fill="none" stroke="#6b7a75" stroke-width="2.2" stroke-linecap="round"/>`],exe:["#e8edf0","#b6c1c8",`<rect x="11" y="12" width="26" height="24" rx="2.5" fill="${se}"/><path d="M11 18h26" stroke="#8b99a3" stroke-width="2"/><path d="M19 23l4 3.5-4 3.5M26 31h5" fill="none" stroke="#5a6972" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`]},eo={d:["#f4b43c",'<path d="M4 9a2 2 0 0 1 2-2h7l3 3.5h10a2 2 0 0 1 2 2V24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#eaa22a"/><path d="M4 13h24v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#ffcf66"/>']},to=(e,t)=>`<path d="M7 4h12l7 7v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#b9c4c9" stroke-width="1"/><path d="M19 4v7h7" fill="#e7edf0" stroke="#b9c4c9" stroke-width="1"/><rect x="3" y="17" width="19" height="8" rx="1.8" fill="${e}"/><text x="12.5" y="23" font-family="Inter,sans-serif" font-size="6" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;function kr(e,t=48){let[n,s,o]=ns[e]??es[e]??ns.exe,r="g"+e;return C("span.app-i",{html:`<svg viewBox="0 0 48 48" width="${t}" height="${t}" aria-hidden="true"><defs><linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${n}"/><stop offset="1" stop-color="${s}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#${r})"/>${o}</svg>`})}function ct(e,t,n=32){let s=(/\.([a-z0-9]+)$/i.exec(e)?.[1]??"").toLowerCase(),o;if(t.t==="d")o=eo.d[1];else{let r={txt:["#5e7387","TXT"],md:["#5e7387","MD"],log:["#7a8a94","LOG"],csv:["#2e9e5b","CSV"],pdf:["#d23b2f","PDF"],jpg:["#8a55d7","JPG"],png:["#8a55d7","PNG"],zip:["#c98a12","ZIP"],gz:["#c98a12","GZ"],tgz:["#c98a12","TGZ"],sh:["#1aa35d","SH"],exe:["#3b78d8","EXE"],dll:["#5a6972","DLL"],conf:["#5a6972","CONF"],html:["#d2702a","HTML"],css:["#2f7fd6","CSS"],php:["#6f4fd0","PHP"],db:["#1b87ab","DB"],url:["#1b87ab","URL"],docx:["#2f63c4","DOC"],xlsx:["#2e9e5b","XLS"],bak:["#7a8a94","BAK"],svg:["#d2702a","SVG"]}[s];o=to(...r??[t.mode&73?"#1aa35d":"#9aa7ae",t.mode&73?"BIN":s.slice(0,4).toUpperCase()||"···"])}return C("span.file-i",{html:`<svg viewBox="0 0 32 32" width="${n}" height="${n}" aria-hidden="true">${o}</svg>`})}var no=[["Tab","Complete a command or file name. Press twice to list the choices"],["↑ and ↓","Go through commands you typed before"],["Ctrl+C","Stop the running command, or clear the line"],["Ctrl+Z","Pause the running command. Use fg or bg to continue it"],["Ctrl+D","End input, or log out when the line is empty"],["Ctrl+L","Clear the screen"],["Ctrl+A / Ctrl+E","Jump to the start or end of the line"],["Ctrl+U / Ctrl+K","Cut everything before or after the cursor"],["Ctrl+W","Cut one word. In a browser on Windows or Linux this may close the tab"],["Ctrl+Y","Paste what you cut"],["Ctrl+R","Search your command history"],["!!","The last command. sudo !! is the famous one"],["!$","The last word of the last command"]],so=[["|","Send the output of one command into the next","ls /etc | wc -l"],[">","Write output to a file, replacing it","date > now.txt"],[">>","Add output to the end of a file","date >> log.txt"],["<","Read input from a file","sort < names.txt"],["2>","Send only error messages to a file","find / -name x 2> /dev/null"],["2>&1","Send errors to the same place as normal output","ls /nope > all.txt 2>&1"],["&&","Run the next command only if this one worked","mkdir a && cd a"],["||","Run the next command only if this one failed","grep -q x f || echo none"],[";","Run the next command either way","date; uptime"],["&","Run in the background","sleep 60 &"],["$( )","Use the output of a command inside another",'echo "I am $(whoami)"'],["*","Match any characters in a file name","ls *.txt"],["?","Match exactly one character","ls file?.log"],["[ ]","Match one character from a set","ls file[1-3].log"],["{ }","Make several words from one","mkdir -p app/{src,test}"],["~","Your home folder","cd ~"],[". and ..","This folder and the one above","cp ../a.txt ."],["' '","Keep every character exactly as typed","echo '$HOME'"],['" "',"Keep spaces, but still expand variables",'echo "$HOME"'],["\\","Take away the special meaning of the next character","cat my\\ file.txt"]],oo={title:"Linux",MAN:Tt,CATS:Hn,KEYS:no,SYMS:so,first:"ls"},Ar=e=>{let t=e.MAN??Wn(e.default);return{symsTitle:e.symsTitle,MAN:t,CATS:[...new Set(Object.values(t).map(n=>n.cat))],KEYS:e.KEYS,SYMS:e.SYMS,title:e.title,first:e.first??Object.keys(t)[0]}};function ro(e,t=oo){let{MAN:n,CATS:s,KEYS:o,SYMS:r}=t,i=C("input.g-q",{type:"search",placeholder:`Search ${Object.keys(n).length} commands`,ariaLabel:"Search commands"}),a=C("div.g-side"),l=C("div.g-page"),d=null,u=f=>C("button.g-code",{type:"button",title:e?"Type this into the terminal":"Copy",onClick:()=>e?e(f):navigator.clipboard?.writeText(f)},C("code",{},f),C("span",{},e?"Try it":"Copy")),c=f=>{d=f;let p=n[f];de(l),l.scrollTop=0,f==="#keys"?l.append(C("h2",{},"Keyboard shortcuts"),C("table.g-t",{},o.map(([g,m])=>C("tr",{},C("td",{},C("kbd",{},g)),C("td",{},m))))):f==="#syms"?l.append(C("h2",{},"Symbols the shell understands"),C("table.g-t",{},r.map(([g,m,w])=>C("tr",{},C("td",{},C("code",{},g)),C("td",{},m,u(w)))))):p&&Xt(l,[C("div.g-h",{},C("h2",{},f),C("span.tag",{},p.cat),Je.data.cmds[f]?C("span.tag.ok",{},`Used ${Je.data.cmds[f]} time${Je.data.cmds[f]>1?"s":""}`):C("span.tag",{},"Not used yet")),C("p.g-sum",{},p.sum[0].toUpperCase()+p.sum.slice(1)+"."),C("pre.g-syn",{},p.syn),p.opts.length?[C("h3",{},"Options"),C("table.g-t",{},p.opts.map(([g,m])=>C("tr",{},C("td",{},C("code",{},g)),C("td",{},m[0].toUpperCase()+m.slice(1)))))]:"",C("h3",{},"Examples"),p.ex.map(([g,m])=>C("div.g-ex",{},u(g),C("p",{},m)))]),h()},h=()=>{let f=i.value.trim().toLowerCase();de(a),f||a.append(...[r&&["#syms",t.symsTitle??"Symbols: | > & *"],o&&["#keys","Keyboard shortcuts"]].filter(Boolean).map(([g,m])=>C("button.g-i",{type:"button",class:d===g?"on":"",onClick:()=>c(g)},m)));let p=0;for(let g of s){let m=Object.entries(n).filter(([w,y])=>y.cat===g&&(!f||w.includes(f)||y.sum.toLowerCase().includes(f)));if(m.length){p+=m.length,a.append(C("div.g-c",{},g));for(let[w,y]of m)a.append(C("button.g-i",{type:"button",class:d===w?"on":"",title:y.sum,onClick:()=>c(w)},C("b",{},w),C("span",{},y.sum),Je.data.cmds[w]?C("i.done",{ariaLabel:"used"},st("check",13)):""))}}!p&&f&&a.append(C("p.dim",{},"No command matches that. Try a simpler word."))};return i.addEventListener("input",h),i.addEventListener("keydown",f=>{f.key==="Enter"&&a.querySelector(".g-i")?.click()}),c(t.first),{el:C("div.guide",{},C("div.g-l",{},i,a),l),show:c,draw:h}}var Cr={title:"Command Guide",w:840,h:520,min:[360,260],desc:"help manual reference commands",create(e,t){let n=t.lab?.desktop?.term??"terminal",s=ro(o=>{let i=t.desk.open(n);setTimeout(()=>(i?.inst?.term??t.machine.term)?.type(o.replace(/^(\$|#) /,"")),60)},t.machine.book);return e.append(s.el),t.args?.cmd&&s.show(t.args.cmd),{open:o=>o.cmd&&s.show(o.cmd)}}};var ot=class{constructor(t=[],{start:n=1200,critical:s=[]}={}){this.list=[],this.next=n,this.listeners=new Set,this.critical=new Set(s);for(let o of t)this.add(o)}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t,n){for(let s of[...this.listeners])s(t,n)}add(t){let n={ppid:1,user:"root",cpu:0,mem:.1,rss:4200,vsz:17e3,tty:"?",stat:"S",start:"Oct08",time:"0:00",ni:0,threads:1,disk:0,net:0,...t};return n.pid??=this.next++,n.base=n.cpu,n.name??=n.cmd.split(" ")[0].split("/").pop(),this.list.push(n),n}spawn(t){this.next+=1+Math.floor(Math.random()*4);let n=this.add({start:"now",...t});return this.changed("spawn",n),n}get(t){return this.list.find(n=>n.pid===+t)}kids(t){return this.list.filter(n=>n.ppid===+t)}drop(t){let n=this.list.findIndex(s=>s.pid===t);if(n>=0){let[s]=this.list.splice(n,1);this.changed("exit",s)}}kill(t,n=15,s=null){let o=this.get(t);return o?s&&s.name!=="root"&&o.user!==s.name?"EPERM":n===0?"ok":n===19||n===20?(o.stat="T",o.base=o.cpu=0,this.changed("stop",o),"ok"):n===18?(o.stat="S",this.changed("cont",o),"ok"):o.stubborn&&n!==9?(this.changed("ignored",o),"ok"):(this.drop(o.pid),o.onKill?.(n),this.changed("killed",o),"ok"):"ESRCH"}tick(){for(let t of this.list)t.base>.2?t.cpu=Math.max(0,+(t.base*(.86+Math.random()*.28)).toFixed(1)):t.cpu=Math.random()<.06?+(Math.random()*.9).toFixed(1):0}};var sn=864e5,Ae=6e4,Fe=e=>{let t=Math.max(0,Math.round(e/1e3));if(t<60)return t+"s ago";let n=Math.floor(t/60);if(n<60)return`${n}min${t%60&&n<10?` ${t%60}s`:""} ago`;let s=Math.floor(n/60);if(s<24)return`${s}h${n%60?` ${n%60}min`:""} ago`;let o=Math.floor(s/24);return o<7?`${o} day${o>1?"s":""} ago`:o<31?`${Math.floor(o/7)} week${o>=14?"s":""} ${o%7} days ago`:`${Math.floor(o/30)} month${o>=60?"s":""} ${o%30} days ago`},ht=["emerg","alert","crit","err","warning","notice","info","debug"],io=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],ao=["sun","mon","tue","wed","thu","fri","sat"],on={"@hourly":"0 * * * *","@daily":"0 0 * * *","@midnight":"0 0 * * *","@weekly":"0 0 * * 0","@monthly":"0 0 1 * *","@yearly":"0 0 1 1 *","@annually":"0 0 1 1 *"},lo=[["minute",0,59],["hour",0,23],["day-of-month",1,31],["month",1,12,io,1],["day-of-week",0,7,ao,0]];function pt(e){let t=(on[e.trim()]??e).trim().split(/\s+/);if(t.length!==5)return{error:"bad number of fields",field:Math.min(t.length,5)};let n=[],s=[];for(let o=0;o<5;o++){let[r,i,a,l,d]=lo[o],u=new Set,c=h=>{let f=l?.indexOf(h.toLowerCase())??-1;return f>=0?f+d:/^\d+$/.test(h)?+h:NaN};for(let h of t[o].split(",")){let f=/^(\*|[a-z\d]+(?:-[a-z\d]+)?)(?:\/(\d+))?$/i.exec(h);if(!f)return{error:"bad "+r,field:o};let p=i,g=a;if(f[1]!=="*"){let[w,y]=f[1].split("-");p=c(w),g=y!==void 0?c(y):f[2]?a:p}let m=f[2]?+f[2]:1;if(!(p>=i&&g<=a&&p<=g&&m>0))return{error:"bad "+r,field:o};for(let w=p;w<=g;w+=m)u.add(o===4?w%7:w)}n.push(u),s.push(t[o][0]==="*")}return{f:n,star:s}}function uo(e,t){let n=new Date(t);if(!e.f[0].has(n.getUTCMinutes())||!e.f[1].has(n.getUTCHours())||!e.f[3].has(n.getUTCMonth()+1))return!1;let s=e.f[2].has(n.getUTCDate()),o=e.f[4].has(n.getUTCDay());return e.star[2]||e.star[4]?s&&o:s||o}function rn(e,t,n=1){let s=typeof e=="string"?pt(e):e;if(s.error)return[];let o=[],r=Math.floor(t/Ae)*Ae+Ae,i=r+366*5*sn;for(;o.length<n&&r<i;){let a=new Date(r);if(!s.f[3].has(a.getUTCMonth()+1)){r=Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,1);continue}let l=s.f[2].has(a.getUTCDate()),d=s.f[4].has(a.getUTCDay());if(!(s.star[2]||s.star[4]?l&&d:l||d)){r=Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate()+1);continue}if(!s.f[1].has(a.getUTCHours())){r=Math.floor(r/36e5)*36e5+36e5;continue}s.f[0].has(a.getUTCMinutes())&&o.push(r),r+=Ae}return o}function Ot(e,{system:t=!1}={}){let n=[],s={},o=[];return e.split(`
`).forEach((r,i)=>{let a=r.trim();if(!a||a[0]==="#")return;let l;if(l=/^([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(a)){s[l[1]]=l[2].replace(/^["']|["']$/g,"");return}let d=a.split(/\s+/),u=a[0]==="@",c=u?1:5,h=d.slice(0,c).join(" ");if(u&&d[0]!=="@reboot"&&!on[d[0]]){o.push([i+1,"bad time specifier"]);return}if(!u||on[d[0]]){let m=pt(d.length<c?h+" x":h);if(m.error){o.push([i+1,m.error==="bad number of fields"?"bad command":m.error]);return}}let f=a.replace(new RegExp(`^(?:\\S+\\s+){${c-1}}\\S+\\s*`),""),p=null,g=f;if(t){let m=/^(\S+)\s+(.*)$/.exec(f);if(!m){o.push([i+1,"bad username"]);return}p=m[1],g=m[2]}if(!g){o.push([i+1,"bad command"]);return}n.push({expr:h,user:p,cmd:g,line:i+1,vars:{...s}})}),{jobs:n,vars:s,errors:o}}function Nt(e){let t={minutely:"* * * * *",hourly:"0 * * * *",daily:"0 0 * * *",weekly:"0 0 * * 1",monthly:"0 0 1 * *",yearly:"0 0 1 1 *"};if(t[e])return t[e];let n=/^(?:([A-Za-z]{3}(?:(?:\.\.|,|-)[A-Za-z]{3})*)\s+)?(?:(\*|\d{4})-(\*|\d{1,2})-(\*|\d{1,2})\s*)?(?:(\*|[\d,/*.]+):(\*|[\d,/*.]+)(?::(\d+))?)?$/.exec(e.trim());if(!n||!e.trim())return null;let s=(r,i)=>r==null?null:r.replace(/\.\./g,"-").replace(/^0+(?=\d)/,"").replace(/^(\d+)\/(\d+)$/,(a,l,d)=>+l===i?`*/${d}`:`${l}/${d}`),o=[s(n[6],0)??"0",s(n[5],0)??"0",s(n[4],1)??"*",s(n[3],1)??"*",(n[1]??"*").replace(/\.\./g,"-")].join(" ");return pt(o).error?null:o}function co(e){let t={},n=null,s="";for(let o of e.split(`
`)){let r=s+o;if(/\\$/.test(r)&&!/^\s*[#;]/.test(r)){s=r.slice(0,-1)+" ";continue}if(s="",r=r.trim(),!r||/^[#;]/.test(r))continue;let i;if(i=/^\[(.+)\]$/.exec(r)){n=t[i[1]]??={};continue}if(!n||!(i=/^([^=]+?)\s*=\s*(.*)$/.exec(r))){(t._bad??=[]).push(r);continue}i[2]===""?n[i[1]]=[]:(n[i[1]]??=[]).push(i[2])}return t}var ss=["/etc/systemd/system","/run/systemd/system","/usr/lib/systemd/system"],Me=e=>/\.(service|timer|target|socket|mount|slice|scope)$/.test(e)?e:e+".service",nn=e=>{let t=/^(\d+)([KMG])$/.exec(e??"");return t?t[1]*{K:1,M:1024,G:1048576}[t[2]]:1/0},fo={sshd:"ssh.service",CRON:"cron.service",cron:"cron.service",systemd:"init.scope","systemd-logind":"systemd-logind.service",rsyslogd:"rsyslog.service"},ft=class{constructor(t,{boot:n}){Object.assign(this,{w:t,vfs:t.vfs,users:t.users,procs:t.procs,net:t.net,now:t.now,host:t.host,boot:n}),this.journal=[],this.state={},this.loaded={},this.meta={},this.note=()=>{},this.at=[],this.open=[],this.gone=[],this.last=t.now(),this.mail=!0,this.rules=[],this.busy=!1,this.ran={},this.procs.on((s,o)=>{s==="exit"&&this.died(o)}),this.vfs.on((s,o)=>{if(s==="remove")for(let r of this.open)!r.dead&&(r.path===o||r.path.startsWith(o+"/"))&&(r.dead=!0,this.gone.push(r))})}log(t,n,{pri:s=6,pid:o=null,unit:r,t:i=this.now(),boot:a=0,fac:l="daemon",quiet:d}={}){let u={t:i,id:t,msg:n,pri:s,pid:o,unit:r??fo[t]??(this.state[t+".service"]?t+".service":t==="kernel"?null:"init.scope"),boot:a,fac:l};if(this.journal.push(u),d)return u;if(this.isActive("rsyslog.service")){let c=`${Z("%b %e %H:%M:%S",i)} ${this.host} ${t}${o?`[${o}]`:""}: ${n}
`,h=(p,g="syslog")=>{let m=this.vfs.tryGet(p);m?(m.data+=c,m.m=i):this.vfs.exists(p.replace(/\/[^/]+$/,""))&&this.vfs.put(p,{data:c,owner:g,group:"adm",mode:416,mtime:i})},f=!1;for(let[p,g,m]of this.rules)if((p==="*"||p===l)&&(g==="*"||s<=ht.indexOf(g))){if(m==="stop"||m==="~"){f=!0;break}h(m)}f||h(l.startsWith("auth")?"/var/log/auth.log":l==="kern"?"/var/log/kern.log":"/var/log/syslog")}return this.onlog?.(u),u}seed(t,n=2026){for(let s of t.split(`
`)){let o=/^(\w{3} [ \d]\d \d\d:\d\d:\d\d) \S+ ([^\s:[]+)(?:\[(\d+)\])?: (.*)$/.exec(s);if(!o)continue;let r=/\bERROR\b|\[error\]|error:/.test(o[4])?3:/\bWARN|Failed password|Invalid user|BLOCK/.test(o[4])?4:6;this.log(o[2],o[4],{t:Date.parse(`${o[1]} ${n} UTC`),pid:o[3]?+o[3]:null,pri:r,quiet:!0,fac:o[2]==="kernel"?"kern":"daemon"})}this.sort()}sort(){this.journal.sort((t,n)=>t.boot-n.boot||t.t-n.t)}loadRules(){this.rules=[];let t=this.vfs.tryGet("/etc/rsyslog.d");for(let n of[...t?.c.keys()??[]].sort())if(n.endsWith(".conf"))for(let s of t.c.get(n).data?.split(`
`)??[]){let o=/^\s*([\w*]+)\.(\w+|\*)\s+(?:-?(\/\S+)|(stop|~))\s*$/.exec(s);o&&!/^(\*|kern|auth|mail|authpriv|daemon)$/.test(o[1])?this.rules.push([o[1],o[2],o[3]??o[4]]):/^\s*&\s*(stop|~)/.test(s)&&this.rules.length&&this.rules.push([...this.rules.at(-1).slice(0,2),"stop"])}}file(t){for(let n of ss){let s=`${n}/${t}`,o=this.vfs.tryGet(s,{follow:!1});if(o)return{path:s,masked:o.t==="l"&&o.target==="/dev/null",node:o.t==="l"?this.vfs.tryGet(s):o}}return null}drops(t){return[...this.vfs.tryGet(`/etc/systemd/system/${t}.d`)?.c?.entries()??[]].filter(([s])=>s.endsWith(".conf")).sort().map(([s,o])=>[`/etc/systemd/system/${t}.d/${s}`,o.data])}disk(t){let n=this.file(t);return!n||!n.masked&&!n.node?null:[n.masked?"":n.node.data,...this.drops(t).map(s=>s[1])].join(`
`)}unit(t){let n=this.loaded[t];if(!n){let s=this.file(t);if(!s||!s.masked&&!s.node)return null;let o=this.disk(t);n=this.loaded[t]={name:t,path:s.path,masked:s.masked,text:o,cfg:co(o),drops:this.drops(t).map(r=>r[0])}}return n}stale(t){return this.loaded[t]&&this.disk(t)!==this.loaded[t].text}reload(){this.loaded={}}val(t,n,s,o=""){return t?.cfg[n]?.[s]?.at(-1)??o}names(){let t=new Set;for(let n of ss)for(let s of this.vfs.tryGet(n)?.c.keys()??[])/\.(service|timer|target)$/.test(s)&&t.add(s);return[...t].sort()}isActive(t){return this.state[t]?.active==="active"}wants(t){return[...t?.cfg.Install?.WantedBy??[]].flatMap(n=>n.split(/\s+/))}enabled(t){let n=this.file(t);if(!n)return null;if(n.masked)return"masked";let s=this.unit(t),o=s.cfg.Install;return!o||!(o.WantedBy??o.RequiredBy??o.Also??o.Alias)?"static":this.wants(s).some(r=>this.vfs.tryGet(`/etc/systemd/system/${r}.wants/${t}`,{follow:!1}))?"enabled":"disabled"}st(t){return this.state[t]??={active:"inactive",sub:"dead",pid:null,since:null,n:0}}desc(t){return this.val(this.unit(t),"Unit","Description",t)}set(t,n,s,o={}){Object.assign(this.st(t),{active:n,sub:s,since:this.now(),...o}),this.note("sys",`${t}:${n}`)}listen(t,n){let s=this.meta[t]?.ports??[],o=this.net.listen;if(this.net.listen=o.filter(r=>r.unit!==t),n)for(let r of typeof s=="function"?s(this):s)this.net.listen.push({proto:"tcp",addr:"0.0.0.0",name:this.st(t).name??t.replace(".service",""),pid:this.st(t).pid,unit:t,...r})}probe(t,n,s){let o=this.vfs,r=n.cfg.Service??{},i=this.val(n,"Service","User","root"),a=this.val(n,"Service","WorkingDirectory"),l=s.replace(/^[-@+!:]+/,"").split(/\s+/)[0],d=t;if(i!=="root"&&!this.users[i])return{step:"USER",code:217,sys:[`${d}: Failed to determine user credentials: No such process`,`${d}: Failed at step USER spawning ${l}: No such process`]};let u={name:i,...this.users[i]},c=this.val(n,"Service","EnvironmentFile");if(c&&c[0]!=="-"&&!o.exists(c))return{step:"resources",code:null,result:"resources",sys:[`${d}: Failed to load environment files: No such file or directory`,`${d}: Failed to run 'start' task: No such file or directory`]};if(a&&o.tryGet(a)?.t!=="d")return{step:"CHDIR",code:200,sys:[`${d}: Changing to the requested working directory failed: No such file or directory`,`${d}: Failed at step CHDIR spawning ${l}: No such file or directory`]};if(l[0]!=="/")return{step:"EXEC",code:203,sys:[`${d}: Failed to locate executable ${l}: No such file or directory`,`${d}: Failed at step EXEC spawning ${l}: No such file or directory`]};let h;try{h=o.get(l,{who:u})}catch(p){return{step:"EXEC",code:203,sys:[`${d}: Unable to locate executable '${l}': ${p.message}`,`${d}: Failed at step EXEC spawning ${l}: ${p.message}`]}}if(!o.can(h,"x",u))return{step:"EXEC",code:203,sys:[`${d}: Unable to locate executable '${l}': Permission denied`,`${d}: Failed at step EXEC spawning ${l}: Permission denied`]};for(let p of this.meta[t]?.needs??[]){let g=p.file&&o.tryGet(p.file);if(p.file?!g||p.read&&!o.can(g,"r",u)||p.match&&!new RegExp(p.match,"m").test(g.data)||p.not&&new RegExp(p.not,"m").test(g.data):p.write?!o.can(o.tryGet(p.write)??{mode:0,u:"",g:""},"w",u):p.port?this.net.listen.some(w=>w.port===p.port&&w.unit!==t):p.space?this.free(p.space)<1024:p.active?!this.isActive(Me(p.active)):!1)return{code:p.code??1,lines:[].concat(p.say)}}let f=this.meta[t]?.check?.(this);return f?{code:1,lines:f}:!h.bin&&/^#!/.test(h.data)?{script:!0,node:h,ex:l,stay:/\b(while|until)\b|sleep infinity|\bexec\b/.test(h.data)}:null}async start(t,{by:n="systemctl",depth:s=0}={}){let o=this.unit(t);if(!o)return`Failed to ${n==="restart"?"restart":"start"} ${t}: Unit ${t} not found.`;if(o.masked)return`Failed to ${n==="restart"?"restart":"start"} ${t}: Unit ${t} is masked.`;let r=this.st(t);if(r.active==="active")return null;let i=this.desc(t);if(t.endsWith(".timer"))return this.set(t,"active","waiting"),this.log("systemd",`Started ${t} - ${i}.`,{pid:1,unit:t}),null;if(t.endsWith(".target"))return this.set(t,"active","active"),null;let a=this.val(o,"Service","ExecStart");if(!a)return`Failed to start ${t}: Unit ${t} has a bad unit file setting.
See system logs and 'systemctl status ${t}' for details.`;if(s<4){for(let g of["Requires","Wants","BindsTo"])for(let m of(o.cfg.Unit?.[g]??[]).flatMap(w=>w.split(/\s+/)))if(/\.service$/.test(m)&&!this.isActive(m)){let w=await this.start(m,{depth:s+1});if(g!=="Wants"&&(w||!this.isActive(m)))return this.log("systemd",`Dependency failed for ${t} - ${i}.`,{pid:1,unit:t,pri:4}),`A dependency job for ${t} failed. See 'journalctl -xe' for details.`}}let l=this.val(o,"Service","Type","simple"),d=["oneshot","forking","notify","exec"].includes(l),u=this.val(o,"Service","Restart","no"),c=(g,m=6)=>this.log("systemd",g,{pid:1,unit:t,pri:m});r.inv=(r.inv??0)+1,c(d?`Starting ${t} - ${i}...`:`Started ${t} - ${i}.`);let h=this.probe(t,o,a),f=this.meta[t]?.id??J(a.split(/\s+/)[0]),p=async g=>{let m=this.procs.next++;for(let w of g.sys??[])this.log(w.includes("Failed at step")?"systemd":`(${f.slice(0,8)})`,w,{pid:w.includes("Failed at step")?1:m,unit:t,pri:3});for(let w of g.lines??[])this.log(f,w,{pid:m,unit:t,pri:g.quiet?6:3});return g.code!=null&&c(`${t}: Main process exited, code=exited, status=${g.code}/${g.code===1?"FAILURE":g.step??"n/a"}`,5),c(`${t}: Failed with result '${g.result??"exit-code"}'.`,4),m};if(h&&!h.script){let g=await p(h);if(["always","on-failure"].includes(u)&&l!=="oneshot"){for(let m=1;m<=5&&(c(`${t}: Scheduled restart job, restart counter is at ${m}.`),m!==5);m++)g=await p(h);c(`${t}: Start request repeated too quickly.`,4),c(`${t}: Failed with result '${h.result??"exit-code"}'.`,4),c(`Failed to start ${t} - ${i}.`,3)}else d&&c(`Failed to start ${t} - ${i}.`,3);return this.listen(t,!1),this.set(t,"failed","failed",{pid:null,result:h.result??"exit-code",exit:h.code,exname:h.step??"FAILURE",lastPid:g,cmd:a}),d?(h.result==="resources"?`Job for ${t} failed because of unavailable resources or another system error.`:`Job for ${t} failed because the control process exited with error code.`)+`
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null}if(h?.script&&!h.stay){let g=this.procs.next++;this.set(t,"activating","start",{pid:g});let m=await this.runAs(this.val(o,"Service","User","root"),a,{env:this.env(o),cwd:this.val(o,"Service","WorkingDirectory","/")});for(let w of m.text.split(`
`).filter(Boolean))this.log(f,w,{pid:g,unit:t});return this.ran[t]=(this.ran[t]??0)+1,this.note("unit-ran",t),m.code?(c(`${t}: Main process exited, code=exited, status=${m.code}/${m.code===1?"FAILURE":"n/a"}`,5),c(`${t}: Failed with result 'exit-code'.`,4),d&&c(`Failed to start ${t} - ${i}.`,3),this.set(t,"failed","failed",{pid:null,result:"exit-code",exit:m.code,exname:"FAILURE",lastPid:g,cmd:a}),d?`Job for ${t} failed because the control process exited with error code.
See "systemctl status ${t}" and "journalctl -xeu ${t}" for details.`:null):(c(`${t}: Deactivated successfully.`),d&&c(`Finished ${t} - ${i}.`),this.val(o,"Service","RemainAfterExit")==="yes"?this.set(t,"active","exited",{pid:null,lastPid:g,cmd:a}):this.set(t,"inactive","dead",{pid:null,lastPid:g,exit:0,cmd:a}),null)}return this.run(t,o,a,f),d&&c(`Started ${t} - ${i}.`),t==="rsyslog.service"&&this.loadRules(),this.meta[t]?.up?.(this),null}env(t){let n={};for(let o of t?.cfg.Service?.Environment??[])for(let r of o.matchAll(/"?(\w+)=([^"]*?)"?(?=\s+"?\w+=|$)/g))n[r[1]]=r[2];let s=this.val(t,"Service","EnvironmentFile").replace(/^-/,"");for(let o of s&&this.vfs.tryGet(s)?.data?.split(`
`)||[]){let r=/^(\w+)=["']?(.*?)["']?$/.exec(o.trim());r&&(n[r[1]]=r[2])}return n}run(t,n,s,o){let r=this.meta[t]??{},i=this.procs.spawn({user:this.val(n,"Service","User",r.user??"root"),cmd:r.cmd??s,name:r.name??o,stat:"Ss",rss:Math.min(r.rss??9200,nn(this.val(n,"Service","MemoryMax"))),mem:+(Math.min(r.rss??9200,nn(this.val(n,"Service","MemoryMax")))/40012.8).toFixed(1),vsz:Math.max(17e3,Math.round(Math.min(r.rss??9200,nn(this.val(n,"Service","MemoryMax")))*1.3)),cpu:r.cpu??0,unit:t,wr:r.wr,dev:r.dev,trace:r.stuck&&!this.vfs.exists(r.stuck)?void 0:r.trace});this.set(t,"active","running",{pid:i.pid,name:i.name,cmd:s,exit:null,result:null});for(let a=0;a<(r.workers??0);a++)this.procs.spawn({ppid:i.pid,user:r.wuser??"www-data",cmd:r.wcmd,name:i.name,rss:5376,mem:.1,unit:t});this.listen(t,!0);for(let a of r.hello??[])this.log(o,a,{pid:i.pid,unit:t});this.gone=this.gone.filter(a=>Me(a.unit??"")!==t);for(let a of this.open)Me(a.unit??"")===t&&(a.dead=!1,a.pid=i.pid,a.node=this.vfs.tryGet(a.path)??this.vfs.put(a.path,{data:"",owner:r.user??"root"}))}stop(t,{quiet:n}={}){let s=this.st(t);if(t.endsWith(".timer")||t.endsWith(".target")){s.active==="active"&&(this.set(t,"inactive","dead"),this.log("systemd",`${t}: Deactivated successfully.`,{pid:1,unit:t}));return}if(s.active==="failed"||s.active!=="active")return;let o=this.desc(t),r=a=>this.log("systemd",a,{pid:1,unit:t});n||r(`Stopping ${t} - ${o}...`),s.stopping=!0;let i=s.pid;for(let a of i?[...this.procs.kids(i)]:[])(a.unit===t||t!=="ssh.service")&&this.procs.drop(a.pid);i&&this.procs.drop(i),s.stopping=!1,this.listen(t,!1),this.set(t,"inactive","dead",{pid:null,lastPid:i,exit:0}),r(`${t}: Deactivated successfully.`),r(`Stopped ${t} - ${o}.`),t==="rsyslog.service"&&(this.rules=[])}died(t){let n=Object.keys(this.state).find(l=>this.state[l].pid===t.pid);if(!n)return;let s=this.state[n];if(s.stopping||s.active!=="active")return;let o=this.unit(n),r=this.val(o,"Service","Restart","no"),i=(l,d=6)=>this.log("systemd",l,{pid:1,unit:n,pri:d}),a=t.sig!==15&&t.sig!==2&&t.sig!==1;for(let l of[...this.procs.kids(t.pid)])l.unit===n&&this.procs.drop(l.pid);this.listen(n,!1),a?(i(`${n}: Main process exited, code=killed, status=9/KILL`,5),i(`${n}: Failed with result 'signal'.`,4),this.set(n,"failed","failed",{pid:null,lastPid:t.pid,result:"signal",exit:9,exname:"KILL"})):(i(`${n}: Deactivated successfully.`),this.set(n,"inactive","dead",{pid:null,lastPid:t.pid,exit:0})),(r==="always"||r==="on-failure"&&a)&&(s.n++,setTimeout(async()=>{this.isActive(n)||(i(`${n}: Scheduled restart job, restart counter is at ${s.n}.`),await this.start(n),this.note("revived",n))},100))}async runAs(t,n,{env:s={},cwd:o,stdin:r="",path:i="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}={}){let a=this.users[t];if(!a)return{code:217,text:"",out:"",err:""};let l=new Et({vfs:this.vfs,users:this.users,user:t,host:this.host,procs:this.procs,cmds:$,now:this.now,net:this.net});l.vars={HOME:a.home,LOGNAME:t,USER:t,SHELL:"/bin/sh",PATH:i,PWD:o??a.home,...s},l.exported=new Set(Object.keys(l.vars)),l.cwd=this.vfs.tryGet(o??a.home)?.t==="d"?o??a.home:"/",l.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};let d="",u="",c="",h=0,f=Date.now();try{let p=l.newJob?l.newJob(n):null,g={in:r,out:w=>{d+=w,u+=w},err:w=>{w=w.replace(/^(\S+): command not found\n$/,`/bin/sh: 1: $1: not found
`).replace(/^Command '(\S+)' not found[\s\S]*$/,`/bin/sh: 1: $1: not found
`),d+=w,c+=w},tty:!1,job:p},m=setTimeout(()=>p?.interrupt(),4e3);h=await l.exec(Be(n),g),clearTimeout(m)}catch(p){p instanceof Ne?h=143:p.code!==void 0&&!p.message?h=p.code:(d+=`/bin/sh: 1: ${p.message||"Syntax error"}
`,h=2)}return{code:h??0,text:d,out:u,err:c}}jobs(){let t=[],n=this.vfs.tryGet("/var/spool/cron/crontabs");for(let[o,r]of n?.c??[])if(this.users[o])for(let i of Ot(r.data).jobs)t.push({...i,user:o,from:"user",path:"/var/spool/cron/crontabs/"+o});let s=[["/etc/crontab",this.vfs.tryGet("/etc/crontab")],...[...this.vfs.tryGet("/etc/cron.d")?.c??[]].filter(([o])=>/^[\w-]+$/.test(o)).map(([o,r])=>["/etc/cron.d/"+o,r])];for(let[o,r]of s)if(r?.t==="f"&&r.u==="root"&&!(r.mode&18))for(let i of Ot(r.data,{system:!0}).jobs)t.push({...i,from:"system",path:o});return t}async runJob(t){let n=t.cmd,s="",o=/(^|[^\\])%/.exec(n);if(o){let u=o.index+o[1].length;s=n.slice(u+1).replace(/([^\\])%/g,`$1
`).replace(/\\%/g,"%")+`
`,n=n.slice(0,u)}if(n=n.replace(/\\%/g,"%"),!this.users[t.user]){this.log("cron",`(${t.user}) ORPHAN (no passwd entry)`,{pid:701});return}let r=this.procs.next++;this.log("CRON",`(${t.user}) CMD (${t.cmd})`,{pid:r,unit:"cron.service",t:Math.floor(this.now()/Ae)*Ae+1e3});let{MAILTO:i,...a}=t.vars,l=await this.runAs(t.user,n,{path:"/usr/bin:/bin",env:a,stdin:s}),d=i??t.user;if(l.text&&d&&this.mail){let u="/var/mail/"+(this.users[d]?d:"root"),c=`From root@${this.host}  ${Z("%a %b %e %H:%M:%S %Y",this.now())}
From: root@${this.host} (Cron Daemon)
To: ${d}@${this.host}
Subject: Cron <${t.user}@${this.host}> ${t.cmd}
Content-Type: text/plain; charset=UTF-8
X-Cron-Env: <SHELL=/bin/sh>
X-Cron-Env: <PATH=${a.PATH??"/usr/bin:/bin"}>
X-Cron-Env: <LOGNAME=${t.user}>

${l.text}
`,h=this.vfs.tryGet(u);h?(h.data+=c,h.m=this.now()):this.vfs.put(u,{data:c,owner:this.users[d]?d:"root",group:"mail",mode:432,mtime:this.now()})}return this.ran[t.cmd]=(this.ran[t.cmd]??0)+1,this.note("cron-ran",t.cmd),this.note("cron-code",l.code),l}async tick(){if(this.busy)return;let t=this.now(),n=Math.floor(this.last/Ae),s=Math.floor(t/Ae);if(n!==s){this.busy=!0,this.last=t;try{let o=Math.min(s-n,57600),r=i=>{let a=pt(i);if(a.error)return[];let l=[];for(let d=s-o+1;d<=s;d++)uo(a,d*Ae)&&l.push(d*Ae);return l};if(this.isActive("cron.service"))for(let i of this.jobs()){if(i.expr==="@reboot")continue;let a=r(i.expr);if(a.length){for(let l of a.slice(-13,-1))this.log("CRON",`(${i.user}) CMD (${i.cmd})`,{pid:this.procs.next++,unit:"cron.service",t:l});await this.runJob(i)}}for(let i of this.names().filter(a=>a.endsWith(".timer")&&this.isActive(a))){let a=this.unit(i),l=Nt(this.val(a,"Timer","OnCalendar")),d=this.every(a),u=l?r(l):d&&t-(this.st(i).ran??this.boot)>=d?[t]:[];u.length&&(this.st(i).ran=u.at(-1),await this.start(this.val(a,"Timer","Unit",i.replace(".timer",".service"))))}if(this.isActive("atd.service")||!this.file("atd.service"))for(let i of this.at.filter(a=>a.t<=t)){this.at=this.at.filter(l=>l!==i);let a=await this.runAs(i.user,i.cmd,{cwd:i.cwd,path:"/usr/local/bin:/usr/bin:/bin"});if(this.note("at-ran",i.id),a.text){let l="/var/mail/"+i.user,d=this.vfs.tryGet(l),u=`From ${i.user}@${this.host}
Subject: Output from your job ${i.id}

${a.text}
`;d?d.data+=u:this.vfs.put(l,{data:u,owner:i.user,group:"mail",mode:432})}}}finally{this.busy=!1}this.sort(),this.note("ticked")}}every(t){let n=this.val(t,"Timer","OnUnitActiveSec"),s=/^(\d+)\s*(s|sec|m|min|h|hour|d|day)?/.exec(n);return s?+s[1]*{s:1e3,sec:1e3,m:Ae,min:Ae,h:36e5,hour:36e5,d:sn,day:sn}[s[2]??"s"]:0}nextTimer(t){let n=this.unit(t),s=Nt(this.val(n,"Timer","OnCalendar"));if(s)return rn(s,this.now())[0];let o=this.every(n);return o?Math.max(this.now()+1e3,(this.st(t).ran??this.boot)+o):null}async skip(t){this.w.skip(t),await this.tick()}async boot2(t){if(!this.emergency)return t.out(`This server is already running normally.
`),0;let n="";if(await $.mount({...t,name:"mount",args:["-a"],err:o=>{n+=o}}))return t.err(`${n}A dependency job for local-fs.target failed.
You are still in emergency mode. Read the log with "journalctl -xb", or "systemctl default" to try again.
`),this.note("boot-again","failed"),1;this.emergency=!1;for(let o of this.names()){let r=this.st(o);/\.mount$/.test(o)||r.active==="active"||this.enabled(o)==="enabled"&&o.endsWith(".service")&&await this.start(o)}return this.log("systemd","Reached target multi-user.target - Multi-User System.",{pid:1}),t.out(`Reached target local-fs.target. Starting all services ...
Reached target multi-user.target.
`),this.note("boot-again","ok"),0}free(t){let n=this.mounts.find(o=>o.at===t),s=this.disks.flatMap(o=>[o,...o.parts]).find(o=>o.name===n?.dev);return s?s.kb-(s.used??0)-this.usage(t):0}usage(t){let n=0,s=a=>{if(a.t==="f")n+=a.fake??0;else if(a.t==="d")for(let l of a.c.values())s(l)},o=(this.mounts??[]).map(a=>a.at).filter(a=>a!=="/"&&a!==t),r=this.vfs.tryGet(t);if(!r)return 0;let i=(a,l)=>{if(!o.includes(l)){if(a.t==="f")n+=a.fake??0;else if(a.t==="d")for(let[d,u]of a.c)i(u,(l==="/"?"":l)+"/"+d)}};if(i(r,t),t==="/")for(let a of this.gone)n+=a.node?.fake??0;return Math.round(n/1024)}};var rs=(e,t)=>String(e).padStart(t),Ke=(e,t)=>String(e).padEnd(t),fe=e=>e.who.name==="root",Re=e=>Z("%a %F %T UTC",e),Ie=e=>{if(!e.vfs.sys)throw new H(`${e.name}: this computer does not run systemd`);return e.vfs.sys},Rt=async(e,t)=>{e.tty&&e.term?.pager&&t.split(`
`).length>46?await e.term.pager(t,e):e.out(t)};$.systemctl=async e=>{let t=Ie(e),n={all:"a",now:"N","no-pager":"P","type:":"t","state:":"S",failed:"F",full:"l",force:"f","property:":"p",value:"V",quiet:"q","lines:":"n",user:"U","no-legend":"L",stdin:"I",system:"Y"},[s,o]=I(e,"at:lp:qn:f",n),[r,...i]=o;r||(r="list-units");let a=p=>t.names().filter(p),l=(p,g)=>fe(e)?!1:(e.err(`Failed to ${p} ${g}: Interactive authentication required.
See system logs and 'systemctl status ${g}' for details.
`),!0),d=i.flatMap(p=>p.includes("*")?a(g=>new RegExp("^"+Me(p).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(g)):[Me(p)]),u=0,c=p=>{t.stale(p)&&e.err(`Warning: The unit file, source configuration file or drop-ins of ${p} changed on disk. Run 'systemctl daemon-reload' to reload units.
`)},h=p=>p==="active"?`${q.grn}●${q.r}`:p==="failed"?`${q.red}×${q.r}`:"○",f=p=>e.tty?p:p.replace(/\x1b\[[\d;]*m/g,"");if(["start","stop","restart","reload","try-restart","reload-or-restart","kill"].includes(r)){if(!d.length)return e.err(`Too few arguments.
`),1;for(let p of d){if(l(r,p)){u=1;continue}let g=t.unit(p);if(!g){e.err(`Failed to ${r} ${p}: Unit ${p} not ${r==="stop"?"loaded":"found"}.
`),u=5;continue}c(p);let m=null;if(r==="stop"||r==="kill"){t.stop(p);let w=p.replace(".service",".timer");w!==p&&t.isActive(w)&&e.err(`Warning: Stopping ${p}, but it can still be activated by:
  ${w}
`)}else if(r==="reload"||r==="reload-or-restart")if(t.isActive(p))if(g.cfg.Service?.ExecReload){let w=t.meta[p]?.check?.(t),y=t.meta[p]?.id??p.replace(".service","");if(t.log("systemd",`Reloading ${p} - ${t.desc(p)}...`,{pid:1,unit:p}),w){for(let b of w)t.log(y,b,{pid:t.st(p).pid,unit:p,pri:3});m=`Job for ${p} failed.
See "systemctl status ${p}" and "journalctl -xeu ${p}" for details.`}else t.log("systemd",`Reloaded ${p} - ${t.desc(p)}.`,{pid:1,unit:p}),t.meta[p]?.up?.(t),e.sh.note("unit-reloaded",p)}else{if(r==="reload"){e.err(`Failed to reload ${p}: Job type reload is not applicable for unit ${p}.
`),u=1;continue}t.stop(p),m=await t.start(p)}else{if(r==="reload"){e.err(`${p} is not active, cannot reload.
`),u=1;continue}m=await t.start(p)}else{if(r==="try-restart"&&!t.isActive(p))continue;r!=="start"?(t.st(p).active==="failed"&&(t.st(p).active="inactive"),t.stop(p)):t.st(p).active==="failed"&&(t.st(p).active="inactive"),e.tty&&await e.wait(120),m=await t.start(p,{by:r}),m||e.sh.note(r==="start"?"unit-started":"unit-restarted",p)}m&&(e.err(m+`
`),u=/not found/.test(m)?5:1)}return u}if(r==="daemon-reload"||r==="daemon-reexec")return fe(e)?(t.reload(),t.log("systemd","Reloading requested from client PID "+t.procs.next+"...",{pid:1}),e.sh.note("daemon-reload"),0):(e.err(`Failed to reload daemon: Interactive authentication required.
`),1);if(r==="enable"||r==="disable"||r==="reenable"){for(let p of d){if(l(r,"unit"))return 1;let g=t.file(p);if(!g){e.err(`Failed to ${r} unit: Unit file ${p} does not exist.
`),u=1;continue}if(g.masked){e.err(`Failed to ${r} unit: Unit file ${g.path} is masked.
`),u=1;continue}t.stale(p)&&delete t.loaded[p];let m=t.unit(p),w=t.wants(m);if(!w.length){e.err(`The unit files have no installation config (WantedBy=, RequiredBy=, UpheldBy=,
Also=, or Alias= settings in the [Install] section, and DefaultInstance= for
template units). This means they are not meant to be enabled or disabled using systemctl.
 
Possible reasons for having these kinds of units are:
• A unit may be statically enabled by being symlinked from another unit's
  .wants/, .requires/, or .upholds/ directory.
• A unit's purpose may be to act as a helper for some other unit which has
  a requirement dependency on it.
• A unit may be started when needed via activation (socket, path, timer,
  D-Bus, udev, scripted systemctl call, ...).
`);continue}for(let y of w){let b=`/etc/systemd/system/${y}.wants/${p}`,x=e.vfs.tryGet(b,{follow:!1});r==="disable"?x&&(e.vfs.remove(b,null),e.err(`Removed "${b}".
`)):x||(e.vfs.put(b,{type:"l",target:g.path,mtime:e.sh.now()}),e.err(`Created symlink ${b} → ${g.path}.
`))}if(s.N)if(r==="disable")t.stop(p);else{let y=await t.start(p);y&&(e.err(y+`
`),u=1)}e.sh.note("unit-"+r+"d",p)}return u}if(r==="mask"||r==="unmask"){for(let p of d){if(l(r,"unit"))return 1;let g="/etc/systemd/system/"+p,m=t.file(p);if(r==="mask"){if(m&&m.path===g&&!m.masked){e.err(`Failed to mask unit: File ${g} already exists.
`),u=1;continue}m||e.err(`Unit ${p} does not exist, proceeding anyway.
`),m?.masked||(e.vfs.put(g,{type:"l",target:"/dev/null",mtime:e.sh.now()}),e.err(`Created symlink ${g} → /dev/null.
`)),s.N&&t.stop(p)}else m?.masked&&(e.vfs.remove(g,null),e.err(`Removed "${g}".
`));delete t.loaded[p],e.sh.note("unit-"+r+"ed",p)}return u}if(r==="is-active"||r==="is-failed"||r==="is-enabled"){let p=!1;for(let g of d){let m=r==="is-enabled"?t.enabled(g)??"not-found":t.state[g]?.active??"inactive";s.q||e.out(m+`
`),(r==="is-active"?m==="active":r==="is-failed"?m==="failed":["enabled","static"].includes(m))&&(p=!0)}return e.sh.note(r,d[0]),p?0:r==="is-active"?3:1}if(r==="cat"){for(let p of d){let g=t.file(p);if(!g)return e.err(`No files found for ${p}.
`),1;e.out(f(`${q.cyn}# ${g.path}${q.r}
`)+(g.masked?"# Unit "+p+` is masked.
`:g.node.data)+t.drops(p).map(([m,w])=>f(`
${q.cyn}# ${m}${q.r}
`)+w).join("")),e.sh.note("read",g.path),c(p)}return 0}if(r==="edit"){let p=d[0];if(!p)return e.err(`Too few arguments.
`),1;if(l("edit",p))return 1;let g=t.file(p);if(!g&&!s.f)return e.err(`No files found for ${p}.
Run 'systemctl edit --force --full ${p}' to create a new unit.
`),1;let m=s.l?"/etc/systemd/system/"+p:`/etc/systemd/system/${p}.d/override.conf`,w=ne(m)+"/.#"+J(m)+"tmp",y=!e.vfs.exists(m);e.vfs.exists(ne(m))||e.vfs.mkdir(ne(m),null,{parents:!0}),e.vfs.put(w,{data:y?s.l?g?.node.data??`[Unit]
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
`).map(S=>"# "+S).join(`
`)}
`:e.vfs.get(m).data}),await e.term.nano(w,w,e);let b=e.vfs.tryGet(w)?.data??"";e.vfs.remove(w,null);let x=s.l?b:b.split("### Edits below this comment")[0].split(`
`).filter(S=>!S.startsWith("###")).join(`
`).trim();return x.trim()?(e.vfs.put(m,{data:x.trimEnd()+`
`,mtime:e.sh.now()}),e.err(`Successfully installed edited file '${m}'.
`),t.reload(),e.sh.note("wrote",m),e.sh.note("unit-edited",p),0):(e.err(`Editing "${m}" canceled: temporary file is empty.
`),y&&!s.l&&!e.vfs.get(ne(m)).c.size&&e.vfs.rmdir(ne(m),null),1)}if(r==="show"){let p=d[0]??"",g=t.unit(p),m=t.st(p),w={Id:p,Description:t.desc(p),LoadState:g?g.masked?"masked":"loaded":"not-found",ActiveState:m.active,SubState:m.sub,MainPID:m.pid??0,UnitFileState:t.enabled(p)??"",FragmentPath:g?.path??"",ExecMainStatus:m.exit??0,Result:m.result??"success",NRestarts:m.n,Restart:t.val(g,"Service","Restart","no"),Type:t.val(g,"Service","Type","simple"),LimitNOFILE:t.val(g,"Service","LimitNOFILE","1024"),MemoryMax:t.val(g,"Service","MemoryMax","infinity"),User:t.val(g,"Service","User"),Requires:[...g?.cfg.Unit?.Requires??[],"system.slice sysinit.target"].join(" "),After:[...g?.cfg.Unit?.After??[],"basic.target sysinit.target"].join(" ")},y=s.p?s.p.split(","):Object.keys(w);for(let b of y)b in w&&e.out((s.V?"":b+"=")+w[b]+`
`);return 0}if(r==="list-timers"){let p=a(b=>b.endsWith(".timer")&&(s.a||t.isActive(b))).map(b=>{let x=t.isActive(b)?t.nextTimer(b):null,S=t.st(b).ran??t.meta[b]?.last;return{n:b,nx:x,la:S,s:t.val(t.unit(b),"Timer","Unit",b.replace(".timer",".service"))}}).sort((b,x)=>(b.nx??9e15)-(x.nx??9e15)),g=b=>b?Re(b):"-",m=b=>b?Fe(b-e.sh.now()).replace(" ago",""):"-",w=[["NEXT","LEFT","LAST","PASSED","UNIT","ACTIVATES"],...p.map(b=>[g(b.nx),m(b.nx),g(b.la),b.la?Fe(e.sh.now()-b.la):"-",b.n,b.s])],y=w[0].map((b,x)=>Math.max(...w.map(S=>S[x].length)));return e.out(w.map(b=>b.map((x,S)=>S===5?x:Ke(x,y[S])).join(" ")+`
`).join("")+`
${p.length} timers listed.
${s.a?"":`Pass --all to see loaded but inactive timers, too.
`}`),e.sh.note("list-timers"),0}if(r==="list-unit-files"){let p=a(m=>!s.t||m.endsWith("."+s.t)).filter(m=>!s.S||t.enabled(m)===s.S).filter(m=>!i.length||d.includes(m)),g=Math.max(...p.map(m=>m.length),10);return await Rt(e,`${Ke("UNIT FILE",g)} STATE    PRESET
${p.map(m=>{let w=t.enabled(m);return`${Ke(m,g)} ${f((w==="enabled"?q.grn:w==="masked"?q.red:"")+Ke(w,8)+q.r)} ${w==="static"?"-":"enabled"}
`}).join("")}
${p.length} unit files listed.
`),e.sh.note("list-unit-files",s.S??""),0}if(r==="list-dependencies"){let p=d[0]??"multi-user.target",g=e.vfs.tryGet(`/etc/systemd/system/${p}.wants`),m=t.unit(p),w=g?[...g.c.keys()].sort():["Requires","Wants","After"].flatMap(y=>(m?.cfg.Unit?.[y]??[]).flatMap(b=>b.split(" ")));return e.out(p+`
`+[...new Set([...w,"system.slice","sysinit.target"])].map((y,b,x)=>f(`${h(t.isActive(y)||!y.endsWith(".service")?"active":t.st(y).active)} ${b===x.length-1?"└─":"├─"}${y}
`)).join("")),0}if(r==="list-units"||r==="--failed"){let p=s.F?"failed":s.S,g=a(w=>!t.file(w)?.masked||t.st(w).active!=="inactive").filter(w=>(s.a||p||t.st(w).active!=="inactive")&&(!s.t||w.endsWith("."+s.t))&&(!p||t.st(w).active===p||t.st(w).sub===p));if(i.length&&(g=g.filter(w=>d.includes(w))),!g.length)return e.out(`  UNIT LOAD ACTIVE SUB DESCRIPTION

0 loaded units listed.
`),e.sh.note("list-units",p??""),0;let m=Math.max(...g.map(w=>w.length),4);return await Rt(e,`  ${Ke("UNIT",m)} LOAD   ACTIVE   SUB     DESCRIPTION
${g.map(w=>{let y=t.st(w);return f(`${y.active==="failed"?q.red+"●"+q.r:" "} ${Ke(w,m)} loaded ${y.active==="failed"?q.red:""}${Ke(y.active,8)} ${Ke(y.sub,7)}${q.r} ${t.desc(w)}
`)}).join("")}
LOAD   = Reflects whether the unit definition was properly loaded.
ACTIVE = The high-level unit activation state, i.e. generalization of SUB.
SUB    = The low-level unit activation state, values depend on unit type.

${g.length} loaded units listed.${s.a?"":" Pass --all to see loaded but inactive units, too."}
To show all installed unit files use 'systemctl list-unit-files'.
`),e.sh.note("list-units",p??""),0}if(r==="reset-failed"){if(l("reset failed state of unit",d[0]??""))return 1;for(let p of d.length?d:Object.keys(t.state))t.st(p).active==="failed"&&Object.assign(t.st(p),{active:"inactive",sub:"dead",result:null});return e.sh.note("sys"),0}if(r==="get-default")return e.out((t.deflt??"multi-user.target")+`
`),e.sh.note("get-default"),0;if(r==="is-system-running"){let p=Object.values(t.state).some(g=>g.active==="failed");return e.out(p?`degraded
`:`running
`),+p}if(r==="reboot"&&t.emergency)return t.boot2(e);if(["reboot","poweroff","halt"].includes(r))return $[r]({...e,name:r});if(r==="default")return t.boot2(e);if(r==="set-default")return l("set default target",d[0]??"")?1:(t.deflt=i[0],e.err(`Created symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/${i[0]}.
`),e.sh.note("set-default",i[0]),0);if(["isolate","rescue","emergency"].includes(r))return e.err(`${r}: not on this server, other people are working on it.
`),1;if(r==="status"){if(!d.length){let g=Object.values(t.state).filter(m=>m.active==="failed").length;return e.out(f(`${g?q.red:q.grn}●${q.r} ${e.sh.host}
    State: ${g?q.red+"degraded":q.grn+"running"}${q.r}
    Units: ${t.names().length+212} loaded (incl. loaded aliases)
     Jobs: 0 queued
   Failed: ${g} units
    Since: ${Re(t.boot)}; ${Fe(e.sh.now()-t.boot)}
  systemd: 255.4-1ubuntu8.4
`)),0}let p="";for(let g of d){let m=t.unit(g),w=t.st(g);if(!t.file(g)){e.err(`Unit ${g} could not be found.
`),u=4;continue}c(g);let b=t.enabled(g),x=w.active==="active"?`${q.grn}active (${w.sub})${q.r} since ${Re(w.since??t.boot)}; ${Fe(e.sh.now()-(w.since??t.boot))}`:w.active==="failed"?`${q.red}failed${q.r} (Result: ${w.result}) since ${Re(w.since)}; ${Fe(e.sh.now()-w.since)}`:`inactive (dead)${w.since?` since ${Re(w.since)}; ${Fe(e.sh.now()-w.since)}`:""}`;if(p&&(p+=`
`),p+=`${h(w.active)} ${g} - ${t.desc(g)}
     Loaded: ${m.masked?`masked (Reason: Unit ${g} is masked.)`:`loaded (${m.path}; ${b}${b==="static"?"":"; preset: enabled"})`}
`,m.drops.length&&(p+=`    Drop-In: ${ne(m.drops[0])}
             └─${m.drops.map(J).join(", ")}
`),p+=`     Active: ${x}
`,g.endsWith(".timer")){let A=w.active==="active"&&t.nextTimer(g);p+=`    Trigger: ${A?`${Re(A)}; ${Fe(A-e.sh.now()).replace(" ago","")} left`:"n/a"}
   Triggers: ● ${t.val(m,"Timer","Unit",g.replace(".timer",".service"))}
`}let S=g.replace(".service",".timer");g.endsWith(".service")&&t.file(S)&&(p+=`TriggeredBy: ${h(t.st(S).active)} ${S}
`);let E=t.val(m,"Unit","Documentation");if(E&&(p+=`       Docs: ${E}
`),w.cmd&&!w.pid&&w.exit!=null&&(p+=`    Process: ${w.lastPid} ExecStart=${w.cmd} (code=${w.exname==="KILL"?"killed, signal=KILL":`exited, status=${w.exit}/${w.exit?w.exname:"SUCCESS"}`})
`),w.pid){let A=t.procs.kids(w.pid).filter(F=>F.unit===g||F.user!=="root"),L=t.procs.get(w.pid),D=[L,...A].filter(Boolean),T=D.reduce((F,k)=>F+k.rss,0)/1024;p+=`   Main PID: ${w.pid} (${L?.name??w.name})
      Tasks: ${D.length} (limit: 4558)
     Memory: ${T.toFixed(1)}M (peak: ${(T*1.1).toFixed(1)}M)
        CPU: ${L?.time&&L.time!=="0:00"?L.time.replace(":","min ")+"s":"41ms"}
     CGroup: /system.slice/${g}
`+D.map((F,k)=>`             ${k===D.length-1?"└─":"├─"}${F.pid} ${F.cmd}
`).join("")}else w.lastPid&&w.exit!=null&&(p+=`   Main PID: ${w.lastPid} (code=${w.exname==="KILL"?"killed, signal=KILL":`exited, status=${w.exit}/${w.exit?w.exname:"SUCCESS"}`})
`);let v=is(e)?t.journal.filter(A=>A.unit===g&&!A.boot).slice(-(s.n??10)):[];v.length&&(p+=`
`+v.map(A=>as(A,t.host)+`
`).join("")),w.active!=="active"&&(u=Math.max(u,3)),e.sh.note("unit-status",g)}return await Rt(e,f(p)),u}return e.err(`Unknown command verb '${r}'${{star:", did you mean 'start'",stat:", did you mean 'status'",enabled:", did you mean 'enable'"}[r]??""}.
`),1};$.service=async e=>{let[t,n]=e.args;if(t==="--status-all"){let s=Ie(e);return e.out(s.names().filter(o=>o.endsWith(".service")).map(o=>` [ ${s.isActive(o)?"+":"-"} ]  ${o.replace(".service","")}
`).join("")),0}if(!n)throw new H("Usage: service < option > | --status-all | [ service_name [ command | --full-restart ] ]");return $.systemctl({...e,name:"systemctl",args:[n,t]})};$["systemd-analyze"]=e=>{let t=Ie(e),[n,...s]=e.args;if(!n||n==="time")return e.out(`Startup finished in 2.104s (kernel) + 9.412s (userspace) = 11.516s
multi-user.target reached after 9.388s in userspace.
`),0;if(n==="blame")return e.out(`4.812s harbour-sync.service
2.031s systemd-networkd-wait-online.service
1.204s nginx.service
 812ms ssh.service
 640ms systemd-journald.service
 377ms rsyslog.service
  92ms cron.service
`),0;if(n==="verify"){let o=s[0],r=o?.includes("/")?e.abs(o):t.file(Me(o??""))?.path,i=r&&e.vfs.tryGet(r)?.data;if(i==null)return e.err(`Failed to prepare filename ${o}: No such file or directory
`),1;let a=0,l=/^\[(Unit|Service|Install|Timer|Socket)\]$/;i.split(`
`).forEach((u,c)=>{if(u=u.trim(),/^\[/.test(u)&&!l.test(u))a++,e.err(`${r}:${c+1}: Unknown section '${u.slice(1,-1)}'. Ignoring.
`);else if(u&&!/^[#;[]/.test(u)&&!u.includes("="))a++,e.err(`${r}:${c+1}: Missing '=', ignoring line.
`);else{let h=/^(\w+)=/.exec(u)?.[1];h&&!ho.has(h)&&(a++,e.err(`${r}:${c+1}: Unknown key name '${h}' in section, ignoring.
`))}});let d=/^ExecStart=[-@+!:]*(\S+)/m.exec(i)?.[1];return r.endsWith(".service")&&!d?(a++,e.err(`${J(r)}: Service has no ExecStart=, ExecStop=, or SuccessAction=. Refusing.
`)):d&&!e.vfs.exists(d)&&(a++,e.err(`${J(r)}: Command ${d} is not executable: No such file or directory
`)),e.sh.note("unit-verified",J(r)),+!!a}if(n==="calendar"){let o=s.filter(l=>!l.startsWith("-")).join(" "),r=Nt(o);if(!r)return e.err(`Failed to parse calendar specification '${o}': Invalid argument
Invalid calendar expression.
`),1;let i=+(/--iterations=(\d+)/.exec(e.args.join(" "))?.[1]??1),a=rn(r,e.sh.now(),i);return e.out(`  Original form: ${o}
    Next elapse: ${Re(a[0])}
       From now: ${Fe(a[0]-e.sh.now()).replace(" ago","")} left
${a.slice(1).map((l,d)=>`   Iteration #${d+2}: ${Re(l)}
`).join("")}`),e.sh.note("calendar",o),0}return e.err(`Unknown command verb ${n}.
`),1};var ho=new Set("Description Documentation After Before Requires Wants BindsTo PartOf Conflicts ConditionPathExists StartLimitIntervalSec StartLimitBurst Type ExecStart ExecStartPre ExecStartPost ExecStop ExecReload Restart RestartSec User Group WorkingDirectory Environment EnvironmentFile RemainAfterExit PIDFile KillMode TimeoutStartSec TimeoutStopSec StandardOutput StandardError SyslogIdentifier NoNewPrivileges ProtectSystem ProtectHome PrivateTmp ReadWritePaths CapabilityBoundingSet AmbientCapabilities DynamicUser MemoryMax CPUQuota Nice LimitNOFILE RuntimeDirectory StateDirectory WantedBy RequiredBy Also Alias OnCalendar OnBootSec OnUnitActiveSec OnActiveSec OnUnitInactiveSec Persistent RandomizedDelaySec AccuracySec Unit ListenStream Accept".split(" ")),is=e=>fe(e)||e.who.groups.some(t=>["adm","systemd-journal","sudo"].includes(t)),as=(e,t,n="%b %d %H:%M:%S")=>{let s=`${Z(n,e.t)} ${t} ${e.id}${e.pid?`[${e.pid}]`:""}: ${e.msg}`;return e.pri<=3?q.red+s+q.r:e.pri<=5&&e.pri===4?q.b+s+q.r:s};function po(e,t){e=e.trim();let n,s=864e5,o=Math.floor(t/s)*s;return e==="now"?t:e==="today"?o:e==="yesterday"?o-s:(n=/^-?(\d+)\s*(s|sec|second|m|min|minute|h|hour|d|day|w|week)s?(\s+ago)?$/.exec(e))&&(n[3]||e[0]==="-")?t-n[1]*{s:1e3,m:6e4,h:36e5,d:s,w:7*s}[n[2][0]]:(n=/^(?:(\d{4}-\d\d-\d\d)|(yesterday|today))?[ T]?(?:(\d\d?):(\d\d)(?::(\d\d))?)?$/.exec(e))&&e?(n[1]?Date.parse(n[1]+"T00:00:00Z"):n[2]==="yesterday"?o-s:o)+((+n[3]||0)*3600+(+n[4]||0)*60+(+n[5]||0))*1e3:NaN}$.journalctl=async e=>{let t=Ie(e),n=e.args.map(v=>/^-b-?\d+$/.test(v)?"--boot="+v.slice(2):v),s=n.findIndex(v=>v==="-b"||v==="--boot");s>=0&&(/^-?\d+$/.test(n[s+1]??"")?n.splice(s,2,"--boot="+n[s+1]):n[s]="--boot=0");let o=[],r=[];for(let v=0;v<n.length;v++)n[v]==="-u"||n[v]==="--unit"?o.push(n[++v]??""):/^--unit=/.test(n[v])?o.push(n[v].slice(7)):/^-u./.test(n[v])?o.push(n[v].slice(2)):/^-[a-z]*u$/.test(n[v])&&n[v]!=="-u"?(r.push(n[v].slice(0,-1)),o.push(n[++v]??"")):r.push(n[v]);let[i,a]=I({...e,args:r},"n:frp:S:U:kxeo:t:g:ql",{"lines:":"n",follow:"f",reverse:"r","priority:":"p","since:":"S","until:":"U",dmesg:"k",catalog:"x","pager-end":"e","output:":"o","identifier:":"t","grep:":"g","no-pager":"P","boot:":"b","list-boots":"B","disk-usage":"D","vacuum-size:":"V","vacuum-time:":"W",rotate:"R",utc:"z",quiet:"q","no-hostname":"H",verify:"y"});if(i.D)return e.out(`Archived and active journals take up ${t.jsize??"312.0M"} in the file system.
`),e.sh.note("journal-usage"),0;if(i.V||i.W||i.R){if(!fe(e))return e.err(`Failed to vacuum: you need to be root.
`),1;if(i.V||i.W){let v=t.jsize??"312.0M";t.jsize=i.V?i.V.replace(/(\d+)([MG]).*/,(A,L,D)=>D==="G"?v:`${Math.min(parseFloat(v),+L).toFixed(1)}M`):"48.0M";for(let A=0;A<3;A++)e.err(`Deleted archived journal /var/log/journal/7c1f0e/system@0006${A}.journal (${v===t.jsize?"0B":"64.0M"}).
`);e.err(`Vacuuming done, freed ${v===t.jsize?"0B":`${(parseFloat(v)-parseFloat(t.jsize)).toFixed(1)}M`} of archived journals from /var/log/journal/7c1f0e.
`),e.sh.note("journal-vacuum")}return 0}if(i.B){let v=[...new Set(t.journal.map(A=>A.boot))].sort((A,L)=>A-L);return e.out(`IDX BOOT ID                          FIRST ENTRY                 LAST ENTRY
`+v.map(A=>{let L=t.journal.filter(D=>D.boot===A);return`${rs(A,3)} ${(A?"4be1":"9c07")+"d2a86f3e4b0c9a51e7d8c2b6f0a3"} ${Re(A?L[0].t:t.boot)} ${Re(L.at(-1).t)}
`}).join("")),e.sh.note("list-boots"),0}if(!is(e))return e.err(`Hint: You are currently not seeing messages from other users and the system.
      Users in groups 'adm', 'systemd-journal' can see all messages.
      Pass -q to turn off this notice.
No journal files were opened due to insufficient permissions.
`),1;let l=e.sh.now(),d=0,u=1/0;for(let[v,A]of[["S",L=>d=L],["U",L=>u=L]])if(i[v]){let L=po(i[v],l);if(Number.isNaN(L))return e.err(`Failed to parse timestamp: ${i[v]}
`),1;A(L)}let c=[0,7];if(i.p){let v=D=>{let T=/^\d$/.test(D)?+D:ht.indexOf({error:"err",warn:"warning",critical:"crit",emergency:"emerg"}[D]??D);if(T<0||T>7)throw new H(`Unknown log level ${D}`);return T},[A,L]=i.p.split("..");c=L?[Math.min(v(A),v(L)),Math.max(v(A),v(L))]:[0,v(A)]}let h=null;if(i.g)try{h=new RegExp(i.g,/[A-Z]/.test(i.g)?"":"i")}catch{return e.err(`Bad pattern
`),1}for(let v of o)!t.file(Me(v))&&t.journal.some(A=>A.unit===Me(v));let f=o.map(Me),p=a.map(v=>/^_PID=(\d+)$/.exec(v)?.[1]).find(Boolean),g=v=>(i.b===void 0&&!i.k?!0:v.boot===+(i.b??0))&&v.t>=d&&v.t<=u&&v.pri>=c[0]&&v.pri<=c[1]&&(!f.length||f.includes(v.unit))&&(!i.k||v.id==="kernel")&&(!i.t||v.id===i.t)&&(!h||h.test(v.msg))&&(!p||+p===v.pid),m={short:"%b %d %H:%M:%S","short-iso":"%FT%T+00:00","short-full":"%a %F %T UTC","short-precise":"%b %d %H:%M:%S.000000"},w=i.o??"short";if(!m[w]&&!["cat","json","json-pretty","verbose","short-unix"].includes(w))return e.err(`Unknown output format '${w}'.
`),1;let y=v=>w==="cat"?v.msg:w.startsWith("json")?JSON.stringify({__REALTIME_TIMESTAMP:String(v.t*1e3),PRIORITY:String(v.pri),_HOSTNAME:t.host,SYSLOG_IDENTIFIER:v.id,_PID:String(v.pid??""),_SYSTEMD_UNIT:v.unit??"",MESSAGE:v.msg},null,w==="json"?0:1):as(v,t.host,m[w]??"%b %d %H:%M:%S"),b=v=>e.tty?v:v.replace(/\x1b\[[\d;]*m/g,""),x=t.journal.filter(g),S=i.n==="all"?1/0:i.n!==void 0?parseInt(i.n):i.f?10:i.e?1e3:1/0;x.length>S&&(x=x.slice(-S)),i.r&&x.reverse(),e.sh.note("journal",e.args.join(" "));for(let v of f)e.sh.note("journal-unit",v);if(i.p&&e.sh.note("journal-pri",c[1]),!x.length&&!i.f)return e.out(`-- No entries --
`),0;let E=x.map((v,A)=>(i.b===void 0&&A&&x[A-1].boot!==v.boot?`-- Boot 9c07d2a86f3e4b0c9a51e7d8c2b6f0a3 --
`:"")+b(y(v))+`
`+(i.x&&/Failed to start|Failed with result/.test(v.msg)?`░░ Subject: ${/Failed to start/.test(v.msg)?"A start job for unit "+v.unit+" has failed":"Unit failed"}
░░ Defined-By: systemd
░░ The unit ${v.unit} has entered the 'failed' state with result 'exit-code'.
`:"")).join("");if(i.f){e.out(E),e.sh.note("journal-follow");let v=t.onlog;t.onlog=A=>{v?.(A),g(A)&&e.out(b(y(A))+`
`)};try{for(;;)await e.wait(500)}finally{t.onlog=v}}return e.tty&&!i.P&&e.term?.pager&&x.length>40?await e.term.pager(E,e,{end:!!i.e}):e.out(E),0};$.logger=e=>{let[t,n]=I(e,"t:p:isf:",{"tag:":"t","priority:":"p"}),s=e.vfs.sys,o=n.join(" ")||(e.stdin??"").trim(),[r,i]=(t.p??"user.notice").includes(".")?(t.p??"user.notice").split("."):["user",t.p],a=ht.indexOf({error:"err",warn:"warning"}[i]??i);if(a<0)return e.err(`logger: unknown priority name: ${i}
`),1;for(let l of o.split(`
`))s.log(t.t??e.who.name,l,{pri:a,fac:r,pid:t.i?s.procs.next++:null,unit:"session-412.scope"});e.sh.note("logged",t.t??e.who.name)};$.dmesg=async e=>{let[t]=I(e,"THwl:f:x",{ctime:"T",human:"H",follow:"w","level:":"l"});if(!fe(e))return e.err(`dmesg: read kernel buffer failed: Operation not permitted
`),1;let n=Ie(e),s=t.l?.split(",").map(r=>ht.indexOf({warn:"warning"}[r]??r)),o=n.journal.filter(r=>r.id==="kernel"&&!r.boot&&(!s||s.includes(r.pri))).map(r=>`[${t.T?Z("%a %b %e %H:%M:%S %Y",r.t):rs(((r.t-n.boot)/1e3).toFixed(6),12)}] ${r.msg}
`).join("");e.sh.note("dmesg"),await Rt(e,o)};function mo(e){let t=[],n={},s=null,o=null;for(let r of e.split(`
`)){let i=r.replace(/#.*/,"").trim();if(!i)continue;if(o){i==="endscript"?o=null:s.post.push(i);continue}if(/\{$/.test(i)){s={globs:i.slice(0,-1).trim().split(/\s+/),post:[],...n},t.push(s);continue}if(i==="}"){s=null;continue}let[a,...l]=i.split(/\s+/);if(a==="postrotate"||a==="prerotate"){o=s??{};continue}(s??n)[a]=l.length?l.join(" "):!0}return t}$.logrotate=async e=>{let[t,n]=I(e,"dfvs:",{debug:"d",force:"f",verbose:"v","state:":"s"});if(!n[0])throw new H(`logrotate 3.21.0 - Copyright (C) 1995-2001 Red Hat, Inc.
Usage: logrotate [-dfv?] [-d|--debug] [-f|--force] [-v|--verbose] <configfile>`);if(!fe(e)&&!t.d)return e.err(`error: error creating output file /var/lib/logrotate/status.tmp: Permission denied
`),1;let s=e.abs(n[0]),o=e.vfs.tryGet(s)?.t==="d"?[...e.vfs.get(s).c.keys()].map(a=>s+"/"+a):s==="/etc/logrotate.conf"?[...e.vfs.get("/etc/logrotate.d").c.keys()].map(a=>"/etc/logrotate.d/"+a):[s],r=a=>{(t.d||t.v)&&e.err(a+`
`)};t.d&&r(`WARNING: logrotate in debug mode does nothing except printing debug messages!  Consider using verbose mode (-v) instead if this is not what you want.
`);let i=0;for(let a of o){r("reading config file "+a);let l=mo(e.vfs.read(a,e.who));for(let d of l){let u=d.rotate===void 0?0:+d.rotate,c=d.globs.flatMap(h=>{let f=ne(h),p=new RegExp("^"+J(h).replace(/\./g,"\\.").replace(/\*/g,".*")+"$");return[...e.vfs.tryGet(f)?.c?.keys()??[]].filter(g=>p.test(g)).map(g=>f+"/"+g)});r(`
rotating pattern: ${d.globs.join(" ")}  ${t.f?"forced from command line ":d.size?d.size+" bytes ":Object.keys(d).find(h=>/ly$/.test(h))??"weekly"} (${u} rotations)`),!c.length&&!d.missingok&&(e.err(`error: stat of ${d.globs[0]} failed: No such file or directory
`),i=1);for(let h of c){let f=e.vfs.get(h);r(`considering log ${h}`);let p=e.vfs.size(f);if(d.notifempty&&!p){r("  log does not need rotating (log is empty)");continue}if(!t.f){let b=d.size&&parseFloat(d.size)*{k:1024,M:1048576,G:1073741824}[/[kMG]/.exec(d.size)?.[0]??""]||null;if(b?p<b:!t.d&&e.vfs.exists(h+".1")&&e.sh.now()-e.vfs.get(h+".1").m<864e5){r(`  log does not need rotating (${b?"log size is below the 'size' threshold":"log has been rotated at "+Z("%F %H:%M",e.sh.now())+", less than a day ago"})`);continue}}if(r("  log needs rotating"),r(`rotating log ${h}, log->rotateCount is ${u}`),t.d)continue;let g=e.vfs,m=g.get(ne(h)).c,w=J(h),y=b=>[`${w}.${b}.gz`,`${w}.${b}`].find(x=>m.has(x));for(let b=60;b>=1;b--){let x=y(b);if(!x)continue;let S=m.get(x);m.delete(x),b+1<=u&&m.set(x.replace(`.${b}`,`.${b+1}`),S)}if(u){if(d.compress&&!d.delaycompress)m.set(`${w}.1`,g.node("f",{data:f.data,bin:f.bin,u:f.u,g:f.g,mode:f.mode})),await $.gzip({...e,name:"gzip",args:[`${h}.1`],who:{name:"root",groups:["root"]},out(){},err(){}});else{let b=g.node("f",{data:f.data,bin:f.bin,u:f.u,g:f.g,mode:f.mode,m:f.m});f.fake&&(b.fake=f.fake),m.set(`${w}.1`,b)}d.compress&&d.delaycompress&&m.has(`${w}.2`)&&await $.gzip({...e,name:"gzip",args:[`${h}.2`],out(){},err(){}})}if(f.data="",delete f.fake,f.m=e.sh.now(),typeof d.create=="string"){let[b,x,S]=d.create.split(" ");f.mode=parseInt(b,8),f.u=x??f.u,f.g=S??f.g}g.changed("write",h),e.sh.note("rotated",h)}d.post.length&&c.length&&!t.d&&(r("running postrotate script"),await e.vfs.sys.runAs("root",d.post.join(`
`)))}}return i};var go=e=>"/var/spool/cron/crontabs/"+e,wo=`# Edit this file to introduce tasks to be run by cron.
#
# Each line: minute hour day-of-month month day-of-week command
# For example, a backup of your home every week at 5 a.m.:
# 0 5 * * 1 tar -zcf /var/backups/home.tgz /home/
#
# m h  dom mon dow   command
`;$.crontab=async e=>{let[t,n]=I(e,"leru:i"),s=t.u??e.who.name;if(t.u&&!fe(e)&&t.u!==e.who.name)return e.err(`must be privileged to use -u
`),1;if(!e.sh.users[s]||s==="_groups")return e.err(`crontab:  user '${s}' unknown
`),1;let o=go(s),r=e.vfs.tryGet(o),i=d=>{e.vfs.put(o,{data:d.endsWith(`
`)?d:d+`
`,owner:s,group:"crontab",mode:384,mtime:e.sh.now()}),e.vfs.sys?.log("crontab",`(${e.who.name}) REPLACE (${s})`,{pid:e.sh.procs.next++,unit:"cron.service"}),e.sh.note("crontab",s)};if(t.l)return r?(e.out(r.data),e.sh.note("crontab-list",s),0):(e.err(`no crontab for ${s}
`),1);if(t.r)return r?(t.i&&!/^y/i.test(await e.term.ask(`crontab: really delete ${s}'s crontab? (y/n) `))||(e.vfs.remove(o,null),e.sh.note("crontab-removed",s)),0):(e.err(`no crontab for ${s}
`),1);let a=(d,u)=>{let c=Ot(d).errors;for(let[h,f]of c)e.err(`"${u}":${h}: ${f}
`);return c.length&&e.err(`errors in crontab file, can't install.
`),c.length>0};if(t.e){r||e.err(`no crontab for ${s} - using an empty one
`);let d="/tmp/crontab."+Math.random().toString(36).slice(2,8),u=r?.data??wo;e.vfs.put(d,{data:u,owner:e.who.name,mode:384});try{for(;;){let c=e.sh.get("EDITOR")||"nano";await(/vi/.test(c)?e.term.vim:e.term.nano).call(e.term,d,d,e);let h=e.vfs.tryGet(d)?.data??u;if(h===u)return e.err(`No modification made
`),0;if(!a(h,d))return e.err(`crontab: installing new crontab
`),i(h),0;if(e.sh.note("crontab-error"),!/^y/i.test(await e.term.ask("Do you want to retry the same edit? (y/n) ")))return 1}}finally{e.vfs.tryGet(d)&&e.vfs.remove(d,null)}}if(!n[0]&&(e.stdin===void 0||e.stdin===null||e.tty&&!e.stdin))throw new H(`crontab: usage error: file name or - (for stdin) must be specified
usage:	crontab [-u user] file
	crontab [ -u user ] [ -i ] { -e | -l | -r }`);let l=!n[0]||n[0]==="-"?e.stdin??"":e.vfs.read(e.abs(n[0]),e.who);if(a(l,n[0]??"-"))return 1;i(l)};$["run-parts"]=async e=>{let[t,n]=I(e,"v",{report:"r",test:"t",list:"l",verbose:"v"}),s=e.abs(n[0]??"");if(e.vfs.tryGet(s)?.t!=="d")return e.err(`run-parts: failed to open directory ${n[0]}: No such file or directory
`),1;let o=0;for(let[r,i]of e.vfs.list(s,e.who))if(!(!/^[\w-]+$/.test(r)||i.t!=="f")){if(t.l||t.t){(t.l||e.vfs.can(i,"x",e.who))&&e.out(`${n[0].replace(/\/$/,"")}/${r}
`);continue}e.vfs.can(i,"x",e.who)&&(i.bin||(o=await e.sh.invoke([s+"/"+r],e.io)||o))}return o};$.at=async e=>{let[t,n]=I(e,"lcd:f:mq:"),s=Ie(e);if(t.l)return $.atq(e);if(t.d)return $.atrm({...e,args:[t.d,...n]});let o=n.join(" ").toLowerCase(),r=e.sh.now(),i=864e5,a=Math.floor(r/i)*i,l=NaN,d,u=/\+\s*(\d+)\s*(minute|min|hour|day|week)s?$/.exec(o),c=u?o.slice(0,u.index).trim():o;if(!c||c==="now")l=u||c?r:NaN;else if((d=/^(\d{1,2})(?::?(\d\d))?\s*(am|pm)?(?:\s+(today|tomorrow))?$/.exec(c))||(d=/^(noon|midnight|teatime)(?:\s+(today|tomorrow))?$/.exec(c))){let p={noon:12,midnight:0,teatime:16}[d[1]]??+d[1]%(d[3]?12:24);d[3]==="pm"&&(p+=12);let g=d[4]??(isNaN(+d[1])?d[2]:null);l=a+(p*60+(isNaN(+d[1])?0:+(d[2]??0)))*6e4,(g==="tomorrow"||l<=r)&&(l+=i)}if(u&&(l+=u[1]*{minute:6e4,min:6e4,hour:36e5,day:i,week:7*i}[u[2]]),Number.isNaN(l))return e.err("syntax error. Last token seen: "+(n.at(-1)??"")+`
Garbled time
`),1;let h=t.f?e.vfs.read(e.abs(t.f),e.who):e.stdin;if(e.tty&&!h&&!t.f){e.err(`warning: commands will be executed using /bin/sh
`);let p=[];for(;;){let g;try{g=await e.term.ask("at> ")}catch(m){if(m instanceof Ne)return 1;break}if(g==null||g===""||g===""&&p.length||g==="<EOT>")break;g&&p.push(g)}h=p.join(`
`),e.out(`at> <EOT>
`)}if(!h?.trim())return e.err(`at: refusing to create job without a command
`),1;let f=s.atid=(s.atid??6)+1;l=Math.floor(l/6e4)*6e4,s.at.push({id:f,t:l,cmd:h.trim(),user:e.who.name,cwd:e.sh.cwd}),e.err(`job ${f} at ${Z("%a %b %e %H:%M:00 %Y",l)}
`),e.sh.note("at-job",f)};$.atq=e=>{for(let t of Ie(e).at.filter(n=>fe(e)||n.user===e.who.name))e.out(`${t.id}	${Z("%a %b %e %H:%M:00 %Y",t.t)} a ${t.user}
`);e.sh.note("atq")};$.atrm=e=>{let t=Ie(e),n=0;for(let s of e.args){let o=t.at.find(r=>r.id===+s);o?t.at=t.at.filter(r=>r!==o):(e.err(`Cannot find jobid ${s}
`),n=1)}return e.sh.note("sys"),n};var rt=(e,t,n,s)=>{let o=e.tryGet(t);if(!o)return;let r=o.data.split(`
`).filter(Boolean),i=r.findIndex(a=>a.startsWith(n+":"));s==null?i>=0&&r.splice(i,1):i>=0?r[i]=s:r.push(s),o.data=r.join(`
`)+`
`,o.m=e.now()},Dt=e=>Math.floor(e/864e5);function Ce(e,t){let n=e.vfs,s=n.tryGet("/etc/shadow")?.data;bo(e,t),s!==n.tryGet("/etc/shadow")?.data&&(n.by=e.name,n.changed("write","/etc/shadow"),n.by=null)}function bo(e,t){let n=e.vfs,s=e.sh.users[t];if(!s){rt(n,"/etc/passwd",t,null),rt(n,"/etc/shadow",t,null);return}rt(n,"/etc/passwd",t,`${t}:x:${s.uid}:${s.gid}:${s.gecos??""}:${s.home}:${s.shell??"/bin/bash"}`);let o=n.tryGet("/etc/shadow")?.data.split(`
`).find(i=>i.startsWith(t+":"))?.split(":"),r=s.password?"$y$j9T$"+btoa(t+s.password.length+"salt").slice(0,12)+"$"+btoa(t+"|simulated|"+s.password.length*7).replace(/=/g,""):o?.[1]?.replace(/^!+/,"")||"!";s.locked&&(r="!"+r.replace(/^!/,"")),rt(n,"/etc/shadow",t,[t,r,s.last??Dt(e.sh.now()),s.min??0,s.max??99999,s.warn??7,s.inactive??"",s.expire??"",""].join(":"))}function Ee(e,t){let n=e.sh.users,s=n._groups[t];if(s===void 0)return rt(e.vfs,"/etc/group",t,null);rt(e.vfs,"/etc/group",t,`${t}:x:${s}:${Object.keys(n).filter(o=>o!=="_groups"&&n[o].groups.includes(t)&&n[o].group!==t).join(",")}`)}var it=(e,t)=>fe(e)?!1:(e.err(`${e.name}: Permission denied.
${e.name}: cannot lock ${t}; try again later.
`),!0),ls=(e,t)=>{let n=new Set([...Object.entries(e).filter(([o])=>o!=="_groups").map(([,o])=>o.uid),...Object.values(e._groups)]);if(t){let o=999;for(;n.has(o);)o--;return o}let s=1005;for(;n.has(s);)s++;return s},ds=(e,t,n)=>{let s=e.sh.users,o=n.uid??ls(s,n.sys),r=t;n.gid?r=s._groups[n.gid]!==void 0?n.gid:Object.keys(s._groups).find(a=>s._groups[a]===+n.gid):s._groups[t]=o;let i=n.home??"/home/"+t;s[t]={uid:o,gid:s._groups[r],group:r,groups:[r,...n.groups??[]],home:i,password:null,locked:!0,gecos:n.gecos??"",shell:n.shell??"/bin/sh",last:Dt(e.sh.now()),expire:n.expire},Ee(e,r);for(let a of n.groups??[])Ee(e,a);if(Ce(e,t),n.make){e.vfs.put(i,{type:"d",owner:t,group:r,mode:488,mtime:e.sh.now()});for(let a of[".bashrc",".profile",".bash_logout"]){let l=e.vfs.tryGet("/etc/skel/"+a)??e.vfs.tryGet("/home/learner/"+a);l&&e.vfs.put(i+"/"+a,{data:l.data,owner:t,group:r,mtime:e.sh.now()})}}e.vfs.sys?.log("useradd",`new user: name=${t}, UID=${o}, GID=${s._groups[r]}, home=${i}, shell=${n.shell??"/bin/sh"}, from=/dev/pts/0`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.sh.note("user-added",t)},It=e=>e===""||e==="-1"?"":/^\d+$/.test(e)?+e:Dt(Date.parse(e+"T00:00:00Z"));$.useradd=e=>{let[t,n]=I(e,"mMs:G:g:c:d:u:re:UND",{"create-home":"m","shell:":"s","groups:":"G","gid:":"g","comment:":"c","home-dir:":"d","uid:":"u",system:"r","expiredate:":"e"},{code:2});if(t.D)return e.out(`GROUP=100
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
  -u, --uid UID                 user ID`,2);if(it(e,"/etc/passwd"))return 1;let s=e.sh.users,o=n[0];if(s[o])return e.err(`useradd: user '${o}' already exists
`),9;if(!/^[a-z_][a-z0-9_-]*$/.test(o))return e.err(`useradd: invalid user name '${o}': use --badname to ignore
`),3;let r=t.G?.split(",")??[];for(let i of r)if(s._groups[i]===void 0)return e.err(`useradd: group '${i}' does not exist
`),6;if(t.s&&!e.vfs.exists(t.s)&&e.err(`useradd: Warning: missing or non-executable shell '${t.s}'
`),t.u&&Object.values(s).some(i=>i.uid===+t.u))return e.err(`useradd: UID ${t.u} is not unique
`),4;ds(e,o,{uid:t.u&&+t.u,sys:t.r,gid:t.g,home:t.d,groups:r,gecos:t.c,shell:t.s,make:t.m,expire:t.e&&It(t.e)})};$.adduser=async e=>{let[t,n]=I(e,"q",{system:"S",group:"g","disabled-password":"D","gecos:":"G","shell:":"s","home:":"h","ingroup:":"i","no-create-home":"n"});if(!fe(e))return e.err(`fatal: Only root may add a user or group to the system.
`),1;let s=e.sh.users,[o,r]=n;if(r)return s._groups[r]===void 0?(e.err(`fatal: The group \`${r}' does not exist.
`),1):s[o]?(e.out(`info: Adding user \`${o}' to group \`${r}' ...
`),s[o].groups.includes(r)||s[o].groups.push(r),Ee(e,r),e.sh.note("member",o),0):(e.err(`fatal: The user \`${o}' does not exist.
`),1);if(!o)throw new H(`Usage: adduser [--shell SHELL] [--gecos GECOS] [--system] USER
       adduser USER GROUP`);if(s[o])return e.err(`fatal: The user \`${o}' already exists.
`),1;if(!/^[a-z][-a-z0-9_]*$/.test(o))return e.err(`fatal: Please enter a username matching the regular expression configured via the NAME_REGEX configuration variable.
`),1;ds(e,o,{sys:t.S,shell:t.s??(t.S?"/usr/sbin/nologin":"/bin/bash"),home:t.h??(t.S?"/nonexistent":void 0),make:!t.S&&!t.n,gecos:t.G});let i=s[o];if(e.out(`info: Adding user \`${o}' ...
info: Adding new group \`${o}' (${i.gid}) ...
info: Adding new user \`${o}' (${i.uid}) with group \`${o} (${i.gid})' ...
${t.S?"":`info: Creating home directory \`${i.home}' ...
info: Copying files from \`/etc/skel' ...
`}`),t.S||t.D)return 0;if(await us(e,o),t.G===void 0){e.out(`Changing the user information for ${o}
Enter the new value, or press ENTER for the default
`),i.gecos=await e.term.ask("	Full Name []: ");for(let a of["Room Number","Work Phone","Home Phone","Other"])await e.term.ask(`	${a} []: `);await e.term.ask("Is the information correct? [Y/n] "),Ce(e,o)}e.sh.note("user-added",o)};async function us(e,t){for(let n=0;n<3;n++){let s=await e.term.ask("New password: ",{secret:!0});if(s.length<8&&(e.err(`BAD PASSWORD: The password is shorter than 8 characters
`),!fe(e)))continue;let o=await e.term.ask("Retype new password: ",{secret:!0});if(s!==o){e.err(`Sorry, passwords do not match.
`);continue}let r=e.sh.users[t];return r.password=s,r.locked=!1,r.last=Dt(e.sh.now()),Ce(e,t),e.vfs.sys?.log("passwd",`pam_unix(passwd:chauthtok): password changed for ${t}`,{pid:e.sh.procs.next++,fac:"authpriv"}),e.out(`passwd: password updated successfully
`),e.sh.note("passwd-set",t),!0}return e.err(`passwd: Have exhausted maximum number of retries for service
passwd: password unchanged
`),!1}$.passwd=async e=>{let[t,n]=I(e,"luSden:x:",{lock:"l",unlock:"u",status:"S",delete:"d",expire:"e"}),s=n[0]??e.who.name,o=e.sh.users;if(!o[s]||s==="_groups")return e.err(`passwd: user '${s}' does not exist
`),1;if(s!==e.who.name&&!fe(e))return e.err(`passwd: You may not view or modify password information for ${s}.
`),1;let r=o[s];return t.S?(e.out(`${s} ${r.locked?"L":r.password||/^\$/.test(e.vfs.tryGet("/etc/shadow")?.data.split(`
`).find(i=>i.startsWith(s+":"))?.split(":")[1]??"")?"P":"L"} ${Z("%F",(r.last??20380)*864e5)} ${r.min??0} ${r.max??99999} ${r.warn??7} ${r.inactive??-1}
`),e.sh.note("passwd-status",s),0):t.l||t.u||t.d||t.e?fe(e)?(t.l&&(r.locked=!0),t.u&&(r.locked=!1),t.e&&(r.last=0),t.d&&(r.password=null,r.locked=!1),Ce(e,s),e.out(`passwd: password changed.
`),e.sh.note(t.l?"user-locked":"sys",s),0):(e.err(`passwd: Permission denied.
`),1):!fe(e)&&(e.out(`Changing password for ${s}.
`),await e.term.ask("Current password: ",{secret:!0})!==r.password)?(e.err(`passwd: Authentication token manipulation error
passwd: password unchanged
`),10):await us(e,s)?0:10};$.chpasswd=e=>{if(it(e,"/etc/passwd"))return 1;for(let t of(e.stdin??"").trim().split(`
`)){let[n,...s]=t.split(":");if(!e.sh.users[n])return e.err(`chpasswd: (line 1, user ${n}) password not changed
`),1;Object.assign(e.sh.users[n],{password:s.join(":"),locked:!1}),Ce(e,n)}e.sh.note("passwd-set")};$.usermod=e=>{let[t,n]=I(e,"aG:g:s:LUl:d:me:c:u:r",{append:"a","groups:":"G","gid:":"g","shell:":"s",lock:"L",unlock:"U","login:":"l","home:":"d","move-home":"m","expiredate:":"e","comment:":"c"},{code:2});if(!n[0]||!Object.keys(t).length)throw new H(`Usage: usermod [options] LOGIN

Options:
  -a, --append       add to the groups in -G, and keep the others
  -G, --groups       extra groups. Without -a this REPLACES the list
  -L, --lock         lock the password
  -U, --unlock       unlock the password
  -s, --shell        login shell
  -e, --expiredate   the account stops working on this day`,2);if(it(e,"/etc/passwd"))return 1;let s=e.sh.users,o=n[0],r=s[o];if(!r||o==="_groups")return e.err(`usermod: user '${o}' does not exist
`),6;if(t.G!==void 0){let i=t.G.split(",").filter(Boolean);for(let l of i)if(s._groups[l]===void 0)return e.err(`usermod: group '${l}' does not exist
`),6;let a=r.groups;r.groups=t.a?[...new Set([...a,...i])]:[r.group,...i.filter(l=>l!==r.group)];for(let l of new Set([...a,...r.groups]))Ee(e,l);e.sh.note("member",o),t.a||e.sh.note("groups-replaced",o)}t.g&&(r.group=t.g,r.gid=s._groups[t.g],r.groups=[...new Set([t.g,...r.groups])]),t.s&&(r.shell=t.s),t.L&&(r.locked=!0),t.U&&(r.locked=!1),t.c!==void 0&&(r.gecos=t.c),t.e!==void 0&&(r.expire=It(t.e)),t.d&&(t.m&&e.vfs.exists(r.home)&&e.vfs.move(r.home,t.d,null),r.home=t.d),t.l&&(s[t.l]=r,delete s[o],Ce(e,o),o=t.l),Ce(e,o),e.sh.note("user-changed",o)};$.userdel=e=>{let[t,n]=I(e,"rf",{remove:"r",force:"f"});if(!n[0])throw new H(`Usage: userdel [options] LOGIN

Options:
  -r, --remove    remove home directory and mail spool`,2);if(it(e,"/etc/passwd"))return 1;let s=e.sh.users,o=n[0],r=s[o];if(!r||o==="_groups")return e.err(`userdel: user '${o}' does not exist
`),6;let i=e.sh.procs.list.find(l=>l.user===o);if(i&&!t.f)return e.err(`userdel: user ${o} is currently used by process ${i.pid}
`),8;let a=r.groups;delete s[o],a.includes(o)&&!Object.keys(s).some(l=>l!=="_groups"&&s[l].group===o)&&delete s._groups[o],Ce(e,o);for(let l of a)Ee(e,l);if(t.r)e.vfs.exists(r.home)&&e.vfs.remove(r.home,null,{recursive:!0}),e.err(`userdel: ${o} mail spool (/var/mail/${o}) not found
`);else for(let l of e.vfs.descend("/home"))l.node.u===o&&(l.node.u=String(r.uid));e.sh.note("user-deleted",o)};$.deluser=e=>{let t=e.args.filter(n=>!n.startsWith("-"));return t[1]?$.gpasswd({...e,name:"gpasswd",args:["-d",t[0],t[1]]}):$.userdel({...e,name:"userdel",args:[...e.args.includes("--remove-home")?["-r"]:[],...t]})};$.groupadd=e=>{let[t,n]=I(e,"g:rf",{"gid:":"g",system:"r"});if(!n[0])throw new H("Usage: groupadd [options] GROUP",2);if(it(e,"/etc/group"))return 1;let s=e.sh.users._groups;if(s[n[0]]!==void 0)return e.err(`groupadd: group '${n[0]}' already exists
`),9;s[n[0]]=t.g?+t.g:ls(e.sh.users,t.r),Ee(e,n[0]),e.sh.note("group-added",n[0])};$.addgroup=$.groupadd;$.groupdel=e=>{if(it(e,"/etc/group"))return 1;let t=e.sh.users,n=e.args[0];if(t._groups[n]===void 0)return e.err(`groupdel: group '${n}' does not exist
`),6;let s=Object.keys(t).find(o=>o!=="_groups"&&t[o].group===n);if(s)return e.err(`groupdel: cannot remove the primary group of user '${s}'
`),8;for(let o of Object.keys(t))o!=="_groups"&&(t[o].groups=t[o].groups.filter(r=>r!==n));delete t._groups[n],Ee(e,n),e.sh.note("group-deleted",n)};$.gpasswd=e=>{let[t,n]=I(e,"a:d:M:",{"add:":"a","delete:":"d"}),s=n[0],o=t.a??t.d,r=e.sh.users;if(!o||!s)throw new H("Usage: gpasswd [-a USER | -d USER] GROUP");if(!fe(e))return e.err(`gpasswd: Permission denied.
`),1;if(r._groups[s]===void 0)return e.err(`gpasswd: group '${s}' does not exist in /etc/group
`),1;if(!r[o])return e.err(`gpasswd: user '${o}' does not exist
`),3;if(t.a)e.out(`Adding user ${o} to group ${s}
`),r[o].groups.includes(s)||r[o].groups.push(s);else{if(!r[o].groups.includes(s))return e.err(`gpasswd: user '${o}' is not a member of '${s}'
`),3;e.out(`Removing user ${o} from group ${s}
`),r[o].groups=r[o].groups.filter(i=>i!==s)}Ee(e,s),e.sh.note("member",o)};$.chage=e=>{let[t,n]=I(e,"lE:M:m:W:d:I:",{list:"l","expiredate:":"E","maxdays:":"M","mindays:":"m","warndays:":"W","lastday:":"d","inactive:":"I"}),s=n[0],o=e.sh.users[s];if(!s)throw new H(`Usage: chage [options] LOGIN

Options:
  -d, --lastday       set the date of the last password change. 0 forces a new one
  -E, --expiredate    the account stops working on this day
  -l, --list          show the settings
  -M, --maxdays       a password is valid for this many days`,2);if(!fe(e)&&!(t.l&&s===e.who.name))return e.err(`chage: Permission denied.
`),1;if(!o)return e.err(`chage: user '${s}' does not exist in /etc/passwd
`),1;if(t.l){let r=a=>Z("%b %d, %Y",a*864e5),i=o.last??20380;return e.out(`Last password change					: ${i===0?"password must be changed":r(i)}
Password expires					: ${i===0?"password must be changed":(o.max??99999)>=99999?"never":r(i+o.max)}
Password inactive					: ${i===0?"password must be changed":"never"}
Account expires						: ${o.expire===""||o.expire==null?"never":r(o.expire)}
Minimum number of days between password change		: ${o.min??0}
Maximum number of days between password change		: ${o.max??99999}
Number of days of warning before password expires	: ${o.warn??7}
`),e.sh.note("chage-list",s),0}if(t.E!==void 0){let r=It(t.E);if(Number.isNaN(r))return e.err(`chage: invalid date '${t.E}'
`),2;o.expire=r}t.M!==void 0&&(o.max=+t.M),t.m!==void 0&&(o.min=+t.m),t.W!==void 0&&(o.warn=+t.W),t.d!==void 0&&(o.last=It(t.d)),Ce(e,s),e.sh.note("user-changed",s)};$.getent=e=>{let[t,...n]=e.args,s={passwd:"/etc/passwd",group:"/etc/group",shadow:"/etc/shadow",hosts:"/etc/hosts"}[t];if(!s)return e.err(`Unknown database: ${t??""}
Try \`getent --help' or \`getent --usage' for more information.
`),1;let o=e.vfs.read(s,e.who).trim().split(`
`);if(!n.length)return e.out(o.join(`
`)+`
`),0;let r=0;for(let i of n){let a=t==="hosts"?o.find(l=>l.split(/\s+/).includes(i)):o.find(l=>{let d=l.split(":");return d[0]===i||d[2]===i});a?e.out(a+`
`):r=2}return e.sh.note("getent",t),r};function Pt(e){let t=[],n=[],s={},o=["/etc/sudoers",...[...e.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(r=>!/[.~]/.test(r)).sort().map(r=>"/etc/sudoers.d/"+r)];for(let r of o){let i=e.tryGet(r);if(!i?.data)continue;let a=an(i.data,r);if(n.push(...a),!a.length)for(let l of i.data.replace(/\\\n/g," ").split(`
`)){let d=l.replace(/(^|\s)#(?!include).*/,"").trim();if(!d||/^(Defaults|@include|#include)/.test(d))continue;let u;if(u=/^(User|Cmnd|Runas|Host)_Alias\s+([A-Z_\d]+)\s*=\s*(.*)$/.exec(d)){s[u[2]]=u[3].split(/\s*,\s*/);continue}if(u=/^(\S+)\s+(\S+?)\s*=\s*(?:\(([^)]*)\)\s*)?(.*)$/.exec(d),!u)continue;let c=(s[u[1]]??u[1].split(",")).map(p=>p.trim()),h=!1,f=u[4].split(/\s*,\s*/).flatMap(p=>{let g;for(;g=/^(NOPASSWD|PASSWD|NOEXEC|SETENV):\s*/.exec(p);)h=g[1]==="NOPASSWD"?!0:g[1]==="PASSWD"?!1:h,p=p.slice(g[0].length);return(s[p]??[p]).map(m=>({cmd:m,np:h}))});t.push({who:c,runas:(u[3]??"root").split(":")[0].split(",").map(p=>p.trim()),cmds:f,file:r,text:d})}}return{rules:t,errors:n}}function an(e,t){let n=[];return e.replace(/\\\n/g," ").split(`
`).forEach((o,r)=>{let i=o.replace(/(^|\s)#(?!include).*/,"").trim();if(!i||/^(Defaults\b|@includedir|@include|#includedir)/.test(i)||/^(User|Cmnd|Runas|Host)_Alias\s+[A-Z][A-Z\d_]*\s*=\s*\S/.test(i))return;let a=/^(\S+)\s+([\w.!-]+|ALL)\s*=\s*(?:\([\w\s:,%*-]*\)\s*)?((?:(?:NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)*)(\S.*)$/.exec(i);if(!a){n.push(`${t}:${r+1}:${Math.max(1,i.length)}: syntax error
${o}
${" ".repeat(Math.max(0,i.length-1))}^`);return}for(let l of a[4].split(/\s*,\s*/)){let d=l.replace(/^((NOPASSWD|PASSWD|NOEXEC|SETENV):\s*)+/,"");/^!?(ALL|[A-Z][A-Z_\d]*|\/\S.*|sudoedit\b.*|list)$/.test(d)||n.push(`${t}:${r+1}:${o.indexOf(d)+1}: expected a fully-qualified path name
${o}
${" ".repeat(Math.max(0,o.indexOf(d)))}^${"~".repeat(Math.max(0,d.length-1))}`)}}),n}var os=e=>new RegExp("^"+e.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$");function ln(e,t,n,s,o){let r=null;for(let i of Pt(e).rules)if(i.who.some(a=>a==="ALL"||a===t.name||a[0]==="%"&&t.groups.includes(a.slice(1)))&&!(!i.runas.includes("ALL")&&!i.runas.includes(n)))for(let a of i.cmds){let l=a.cmd[0]==="!",d=l?a.cmd.slice(1):a.cmd,u=[s,...o].join(" "),[c,...h]=d.split(/\s+/);(d==="ALL"||(c.endsWith("/")?ne(s)+"/"===c:os(c).test(s)&&(!h.length||(h.join(" ")==='""'?!o.length:os(d).test(u)))))&&(r=l?null:a)}return r}function jt(e,t){let n=[];for(let s of Pt(e).rules)s.who.some(o=>o==="ALL"||o===t.name||o[0]==="%"&&t.groups.includes(o.slice(1)))&&n.push(`    (${s.runas[0]==="ALL"?"ALL : ALL":s.runas.join(", ")}) ${s.cmds.map(o=>(o.np?"NOPASSWD: ":"")+o.cmd).join(", ")}`);return n}$.visudo=async e=>{let[t,n]=I(e,"cf:q",{check:"c","file:":"f"});if(!fe(e))return e.err(`visudo: /etc/sudoers: Permission denied
`),1;let s=e.abs(t.f??n[0]??"/etc/sudoers");if(t.c){let r=t.f||n[0]?[s]:["/etc/sudoers",...[...e.vfs.tryGet("/etc/sudoers.d")?.c?.keys()??[]].filter(a=>!/[.~]/.test(a)).map(a=>"/etc/sudoers.d/"+a)],i=0;for(let a of r){let l=e.vfs.tryGet(a);if(!l)return e.err(`visudo: unable to open ${a}: No such file or directory
`),1;let d=an(l.data,a);d.length?(i=1,e.err(d.join(`
`)+`
`)):l.mode!==288&&a!=="/etc/sudoers"&&l.mode&18?(i=1,e.err(`${a}: bad permissions, should be mode 0440
`)):e.out(`${a}: parsed OK
`)}return e.sh.note("visudo-check",i),i}let o=s+".tmp";e.vfs.put(o,{data:e.vfs.tryGet(s)?.data??"",mode:288}),e.vfs.get(o).mode=416;try{for(;;){await e.term.nano(o,o,e);let r=e.vfs.tryGet(o)?.data??"",i=an(r,s);if(!i.length)return r.trim()&&(e.vfs.put(s,{data:r,mode:288,mtime:e.sh.now()}),e.sh.note("wrote",s),e.sh.note("visudo",s)),0;e.err(i.join(`
`)+`
`);let a=(await e.term.ask("What now? ")).trim().toLowerCase();if(a==="x")return 1;if(a==="q")return e.vfs.put(s,{data:r,mode:288}),0}}finally{e.vfs.tryGet(o)&&e.vfs.remove(o,null)}};$.setfacl=e=>{let[t,n]=I(e,"m:x:bRd",{"modify:":"m","remove:":"x","remove-all":"b",recursive:"R"});for(let s of n){let o=e.abs(s),r=t.R?[...e.vfs.descend(o,e.who)].map(i=>i.node):[e.vfs.get(o,{who:e.who})];for(let i of r){if(!fe(e)&&i.u!==e.who.name)return e.err(`setfacl: ${s}: Operation not permitted
`),1;if(t.b){delete i.acl;continue}i.acl??={u:{},g:{}};for(let a of(t.m??t.x??"").split(",")){let[l,d,u]=a.split(":"),c=/^u/.test(l)?"u":/^g/.test(l)?"g":null;if(!c||!d||(c==="u"?!e.sh.users[d]:e.sh.users._groups[d]===void 0))return e.err(`setfacl: Option -${t.m?"m":"x"}: Invalid argument near character 1
`),2;t.x?delete i.acl[c][d]:i.acl[c][d]=/^\d$/.test(u)?+u:[...u??""].reduce((h,f)=>h+({r:4,w:2,x:1}[f]??0),0)}!Object.keys(i.acl.u).length&&!Object.keys(i.acl.g).length&&delete i.acl}e.vfs.changed("meta",o),e.sh.note("acl",o)}};$.getfacl=e=>{let t=n=>(n&4?"r":"-")+(n&2?"w":"-")+(n&1?"x":"-");for(let n of e.args.filter(s=>s[0]!=="-")){let s=e.vfs.get(e.abs(n),{who:e.who});e.out(`# file: ${n.replace(/^\//,"")}
# owner: ${s.u}
# group: ${s.g}
user::${t(s.mode>>6)}
${Object.entries(s.acl?.u??{}).map(([o,r])=>`user:${o}:${t(r)}
`).join("")}group::${t(s.mode>>3)}
${Object.entries(s.acl?.g??{}).map(([o,r])=>`group:${o}:${t(r)}
`).join("")}${s.acl?`mask::${t([...Object.values(s.acl.u),...Object.values(s.acl.g),s.mode>>3&7].reduce((o,r)=>o|r,0))}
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
`),0;e.out(`               Local time: ${Z("%a %F %T",e.sh.now())} UTC
           Universal time: ${Z("%a %F %T",e.sh.now())} UTC
                 RTC time: ${Z("%a %F %T",e.sh.now())}
                Time zone: ${t.tz??"Etc/UTC"} (UTC, +0000)
System clock synchronized: ${t.isActive("systemd-timesyncd.service")?"yes":"no"}
              NTP service: ${t.isActive("systemd-timesyncd.service")?"active":"inactive"}
          RTC in local TZ: no
`),e.sh.note("timedatectl")};$.nginx=e=>{let[t]=I(e,"tvTs:");if(t.v)return e.err(`nginx version: nginx/1.24.0 (Ubuntu)
`),0;if(!fe(e))return e.err(`nginx: [warn] the "user" directive makes sense only if the master process runs with super-user privileges, ignored in /etc/nginx/nginx.conf:1
nginx: [emerg] open() "/run/nginx.pid" failed (13: Permission denied)
nginx: configuration file /etc/nginx/nginx.conf test failed
`),1;let n=dn(e.vfs);if(n.length)return e.err(n.join(`
`)+`
nginx: configuration file /etc/nginx/nginx.conf test failed
`),e.sh.note("nginx-test","bad"),1;e.err(`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
`),e.sh.note("nginx-test","ok")};function dn(e){let t=[],n=["/etc/nginx/nginx.conf",...[...e.tryGet("/etc/nginx/sites-enabled")?.c?.keys()??[]].map(s=>"/etc/nginx/sites-enabled/"+s)];for(let s of n){let o=e.tryGet(s)?.data;if(o==null){t.push(`nginx: [emerg] open() "${s}" failed (2: No such file or directory) in /etc/nginx/nginx.conf:14`);continue}let r=0,i=o.split(`
`);for(let a=0;a<i.length;a++){let l=i[a].replace(/#.*/,"").trim();if(!l)continue;if(r+=(l.match(/\{/g)??[]).length-(l.match(/\}/g)??[]).length,!/[;{}]$/.test(l)){let u=i.slice(a+1).findIndex(h=>h.trim())+a+2,c=i[u-1]?.trim().split(/[\s;{]/)[0];t.push(c==="}"?`nginx: [emerg] unexpected "}" in ${s}:${u}`:`nginx: [emerg] invalid number of arguments in "${l.split(/\s/)[0]}" directive in ${s}:${u}`);break}let d=l.split(/[\s;{]/)[0];if(d!=="}"&&!/^(user|worker_processes|pid|events|worker_connections|http|include|access_log|error_log|server|listen|server_name|root|index|location|try_files|proxy_pass|proxy_set_header|return|gzip|ssl_\w+|client_max_body_size|add_header|sendfile|keepalive_timeout|autoindex)$/.test(d)){t.push(`nginx: [emerg] unknown directive "${d}" in ${s}:${a+1}`);break}}!t.length&&r>0&&t.push(`nginx: [emerg] unexpected end of file, expecting "}" in ${s}:${i.length}`)}return t}var X=(e,t)=>String(e).padStart(t),ie=(e,t)=>String(e).padEnd(t),cs={HUP:1,INT:2,QUIT:3,KILL:9,USR1:10,SEGV:11,USR2:12,TERM:15,CONT:18,STOP:19,TSTP:20},fs=e=>{let t=[...e.sh.procs.list];return t.push({pid:2114,ppid:2113,user:e.sh.frames[0]?.user.name??e.who.name,cpu:0,mem:.1,vsz:11236,rss:5376,tty:"pts/0",stat:"Ss",start:"09:14",time:"0:00",cmd:"-bash",name:"bash"},{pid:e.sh.procs.next+3,ppid:2114,user:e.who.name,cpu:0,mem:0,vsz:12676,rss:3584,tty:"pts/0",stat:"R+",start:Z("%H:%M",e.sh.now()),time:"0:00",cmd:[e.name,...e.args].join(" "),name:e.name}),t.sort((n,s)=>n.pid-s.pid)},un=(e,t)=>e.start==="now"?Z("%H:%M",t.sh.now()):e.start,cn={pid:["PID",e=>e.pid,1],ppid:["PPID",e=>e.ppid,1],user:["USER",e=>e.user],comm:["COMMAND",e=>e.name],cmd:["CMD",e=>e.cmd],args:["COMMAND",e=>e.cmd],cpu:["%CPU",e=>e.cpu.toFixed(1),1],mem:["%MEM",e=>e.mem.toFixed(1),1],rss:["RSS",e=>e.rss,1],vsz:["VSZ",e=>e.vsz,1],ni:["NI",e=>e.ni??0,1],stat:["STAT",e=>e.stat],state:["S",e=>e.stat[0]],tty:["TT",e=>e.tty],time:["TIME",e=>e.time],start:["START",(e,t)=>un(e,t)]};for(let[e,t]of Object.entries({"%cpu":"cpu",pcpu:"cpu","%mem":"mem",pmem:"mem",command:"args",ucmd:"comm",nice:"ni",s:"state",lstart:"start",etime:"time",uid:"user"}))cn[e]=cn[t];$.ps=e=>{let t=[],n=null,s=[];for(let m=0;m<e.args.length;m++){let w=e.args[m],y=/^-?([a-zA-Z]*)o(.*)$/.exec(w);y&&!w.startsWith("--")&&(w[0]==="-"||/^(ax|a|e)?o$/.test(w))?(t.push(...(y[2]||e.args[++m]||"").split(",")),/[eAx]/.test(y[1])&&s.push("-e")):w==="-C"?n=e.args[++m]:s.push(w)}if(t.length||n){let m=fs(e),w=s.some(v=>/^-?[a-z]*[eAx][a-z]*$/.test(v)&&!v.startsWith("--")),y=s.findIndex(v=>/^-?p$/.test(v)),b=/--sort[= ](-?)%?(\w+)/.exec(s.join(" "));if(n?m=m.filter(v=>n.split(",").includes(v.name)):y>=0?m=m.filter(v=>(s[y+1]??"").split(",").includes(String(v.pid))):s.includes("-u")?m=m.filter(v=>v.user===s[s.indexOf("-u")+1]):w||(m=m.filter(v=>v.tty==="pts/0")),b){let v={pcpu:"cpu",pmem:"mem"}[b[2]]??b[2];m=[...m].sort((A,L)=>(b[1]?-1:1)*(typeof A[v]=="number"?A[v]-L[v]:String(A[v]).localeCompare(String(L[v]))))}if(!t.length)return e.out(`    PID TTY          TIME CMD
`+m.map(v=>`${X(v.pid,7)} ${ie(v.tty,8)} 00:0${v.time} ${v.name}
`).join("")),m.length?0:1;let x=t.map(v=>{let[A,L]=v.split("="),D=cn[A.toLowerCase()];if(!D)throw new H(`error: unknown user-defined format specifier "${A}"

Usage:
 ps [options]`);return[L??(v.includes("=")?"":D[0]),D[1],D[2]]}),S=[x.map(v=>v[0]),...m.map(v=>x.map(A=>String(A[1](v,e))))],E=x.map((v,A)=>Math.max(...S.map(L=>L[A].length)));return x.every(v=>v[0]==="")&&S.shift(),e.out(S.map(v=>v.map((A,L)=>x[L][2]?X(A,E[L]):L===v.length-1?A:ie(A,E[L])).join(" ")+`
`).join("")),m.length?0:1}let o=e.args.join(" ").replace(/-/g,""),r=fs(e),i=/\bef|\be\b.*\bf\b|\beF/.test(o),a=/aux|ax|au\b/.test(o),l=/--sort[= ](-?)%?(\w+)/.exec(e.args.join(" ")),d=r,u=/(?:^|\s)p\s*(\d+(?:,\d+)*)/.exec(o),c=/-u\s*(\w+)|-U\s*(\w+)/.exec(e.args.join(" "));if(c&&!a){let m=c[1]??c[2];if(!e.sh.users[m])return e.err(`error: user name does not exist
`),1;d=r.filter(w=>w.user===m)}if(u&&(d=r.filter(m=>u[1].split(",").includes(String(m.pid)))),l){let m={cpu:"cpu",pcpu:"cpu",mem:"mem",pmem:"mem",rss:"rss",pid:"pid"}[l[2]]??"pid";d=[...d].sort((w,y)=>(l[1]?-1:1)*(w[m]-y[m]))}let h=m=>e.tty&&!/ww/.test(o)?m.slice(0,Math.max(20,(e.term?.cols??80)-m.w)):m,f=e.tty?e.term?.cols??80:999,p=m=>(m.length>f?m.slice(0,f):m)+`
`,g=m=>{let[w,y]=m.split(":");return`00:${w.padStart(2,"0")}:${y}`};/f/.test(o)&&/forest/.test(e.args.join(" "))&&(e.args.forest=1),a?e.out(`USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
`+d.map(m=>p(`${ie(m.user.slice(0,8),8)} ${X(m.pid,7)} ${X(m.cpu.toFixed(1),4)} ${X(m.mem.toFixed(1),4)} ${X(m.vsz,6)} ${X(m.rss,5)} ${ie(m.tty,8)} ${ie(m.stat,4)} ${ie(un(m,e),7)} ${X(m.time,4)} ${m.cmd}`)).join("")):i||/\bf\b|ef/.test(o)?e.out(`UID          PID    PPID  C STIME TTY          TIME CMD
`+(i?d:d.filter(m=>m.tty==="pts/0"||u)).map(m=>p(`${ie(m.user.slice(0,8),8)} ${X(m.pid,7)} ${X(m.ppid,7)} ${X(Math.round(m.cpu),2)} ${ie(un(m,e),5)} ${ie(m.tty,8)} ${g(m.time)} ${m.cmd}`)).join("")):e.out(`    PID TTY          TIME CMD
`+(/\be\b|\bA\b/.test(o)||c||u?d:d.filter(m=>m.tty==="pts/0")).map(m=>p(`${X(m.pid,7)} ${ie(m.tty,8)} ${g(m.time)} ${m.name}`)).join(""))};$.pstree=e=>{let[t]=I(e,"pua"),n=e.sh.procs.list,s=(r,i,a,l)=>{e.out((l?"":i+(a?"└─":"├─"))+r.name+(t.p?`(${r.pid})`:"")+`
`);let d=n.filter(u=>u.ppid===r.pid&&u!==r);d.forEach((u,c)=>s(u,l?"":i+(a?"  ":"│ "),c===d.length-1))},o=n.find(r=>r.pid===1);o&&s(o,"",!0,!0)};$.top=async e=>{let[t]=I(e,"bn:d:u:");if(e.tty&&!t.b&&e.term){await e.term.top(e);return}e.out(gn(e,200))};function gn(e,t,n="cpu"){let s=[...e.sh.procs.list].sort((h,f)=>f[n]-h[n]||h.pid-f.pid),o=Math.min(99,s.reduce((h,f)=>h+f.cpu,0)/4),r=3907.5,i=1100+s.reduce((h,f)=>h+f.rss/1024,0)*.4,a=e.vfs?.sys?.perf?At.get(e):null,l=a?.m,d=h=>(h/1024).toFixed(1),u=a?.wa??.1,c=Math.min(o,100-u);return`top - ${Z("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${a?a.l.map(h=>h.toFixed(2)).join(", "):`${(o/25).toFixed(2)}, 0.42, 0.31`}
Tasks: ${X(s.length,3)} total,   ${s.filter(h=>h.cpu>5).length||1} running, ${X(s.length-1,3)} sleeping,   ${s.filter(h=>h.stat[0]==="T").length} stopped,   ${s.filter(h=>h.stat[0]==="Z").length} zombie
%Cpu(s): ${X((c*.8).toFixed(1),4)} us, ${X((c*.2).toFixed(1),4)} sy,  0.0 ni, ${X(Math.max(0,100-c-u).toFixed(1),4)} id, ${X(u.toFixed(1),4)} wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   ${r} total,   ${l?d(l.free):(r-i-900).toFixed(1)} free,   ${l?d(l.used):i.toFixed(1)} used,    ${l?d(l.cache):"900.0"} buff/cache
MiB Swap:   2048.0 total,   ${l?d(2097148-l.sw):"2048.0"} free,      ${l?d(l.sw):"0.0"} used.   ${l?d(l.free+l.cache*.8):(r-i).toFixed(1)} avail Mem

\x1B[7m    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND         \x1B[0m
`+s.slice(0,t).map(h=>`${X(h.pid,7)} ${ie(h.user.slice(0,8),8)} ${X(20+h.ni,3)} ${X(h.ni,3)} ${X(h.vsz,7)} ${X(h.rss,6)} ${X(Math.round(h.rss*.6),6)} ${h.cpu>5?"R":h.stat[0]} ${X(h.cpu.toFixed(1),5)} ${X(h.mem.toFixed(1),5)} ${X(h.time+".00",9)} ${h.name}
`).join("")}var Ut=(e,t)=>(t=String(t).toUpperCase().replace(/^SIG/,""),/^\d+$/.test(t)?+t:cs[t]?cs[t]:(e.err(`bash: kill: ${t}: invalid signal specification
`),null));$.kill=e=>{let t=[...e.args],n=15;if(t[0]==="-l")return e.out(` 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 9) SIGKILL
10) SIGUSR1	11) SIGSEGV	12) SIGUSR2	15) SIGTERM
18) SIGCONT	19) SIGSTOP	20) SIGTSTP
`),0;if(t[0]==="-s"?(n=Ut(e,t[1]),t=t.slice(2)):/^-./.test(t[0]??"")&&(n=Ut(e,t[0].slice(1)),t=t.slice(1)),n==null)return 1;if(!t.length)return e.err(`kill: usage: kill [-s sigspec | -n signum | -sigspec] pid | jobspec ... or kill -l [sigspec]
`),2;let s=0;for(let o of t){let r=o;if(o[0]==="%"){let a=wn(e,o);if(!a){e.err(`bash: kill: ${o}: no such job
`),s=1;continue}if(!a.proc){a.killed=!0,a.interrupt();continue}r=a.proc.pid,n===18&&a.cont()}if(!/^\d+$/.test(String(r))){e.err(`bash: kill: ${o}: arguments must be process or job IDs
`),s=1;continue}if(+r==2114){e.err(`bash: kill: (2114) - that is the shell you are typing in
`),s=1;continue}let i=e.sh.procs.kill(+r,n,e.who);i!=="ok"?(e.err(`bash: kill: (${r}) - ${i==="ESRCH"?"No such process":"Operation not permitted"}
`),s=1):e.sh.note("killed",+r,n)}return s};var ms=(e,t,n)=>{try{new RegExp(t??"")}catch{throw new H(`${e.name}: regex error in '${t}'`,2)}return e.sh.procs.list.filter(s=>(n.x?s.name===t:new RegExp(t).test(n.f?s.cmd:s.name))&&(!n.u||s.user===n.u))};$.pgrep=e=>{let[t,n]=I(e,"flaxu:c",{full:"f"});if(!n.length&&!t.u)throw new H("pgrep: no matching criteria specified\nTry `pgrep --help' for more information.",2);let s=ms(e,n[0]??".",t);return t.c?e.out(s.length+`
`):e.out(s.map(o=>o.pid+(t.a?" "+o.cmd:t.l?" "+o.name:"")+`
`).join("")),+!s.length};$.pkill=e=>{let t=15,n=e.args.filter(a=>/^-(\d+|SIG\w+|HUP|KILL|TERM|INT|STOP|CONT)$/.test(a)?(t=Ut(e,a.slice(1)),!1):!0),[s,o]=I({...e,args:n},"fxu:",{full:"f"}),r=ms(e,o[0]??"^$",s),i=r.length?0:1;for(let a of r)e.sh.procs.kill(a.pid,t,e.who)==="EPERM"?(e.err(`pkill: killing pid ${a.pid} failed: Operation not permitted
`),i=1):e.sh.note("killed",a.pid,t);return i};$.killall=e=>{let t=15,n=e.args.filter(r=>/^-/.test(r)?(t=Ut(e,r.slice(1)),!1):!0),s=e.sh.procs.list.filter(r=>r.name===n[0]);if(!s.length)return e.err(`${n[0]}: no process found
`),1;let o=0;for(let r of s)e.sh.procs.kill(r.pid,t,e.who)==="EPERM"?(e.err(`${n[0]}(${r.pid}): Operation not permitted
`),o=1):e.sh.note("killed",r.pid,t);return o};var wn=(e,t)=>{let n=e.sh.jobs.filter(o=>o!==e.io.job);if(!t||t==="%%"||t==="%+")return n.at(-1);if(t==="%-")return n.at(-2);let s=String(t).replace("%","");return n.find(o=>String(o.id)===s||o.cmd.startsWith(s))};$.jobs=e=>{let[t]=I(e,"lpr"),n=e.sh.jobs;n.forEach((s,o)=>e.out(t.p?(s.proc?.pid??"")+`
`:`[${s.id}]${o===n.length-1?"+":o===n.length-2?"-":" "} ${t.l?X(s.proc?.pid??"",5)+" ":" "}${ie({running:"Running",stopped:"Stopped",done:s.killed?"Terminated":"Done"}[s.state],24)}${s.cmd}${s.state==="running"?" &":""}
`)),e.sh.jobs=n.filter(s=>s.state!=="done")};$.bg=e=>{let t=wn(e,e.args[0]);if(!t)return e.err(`bash: bg: ${e.args[0]??"current"}: no such job
`),1;if(t.state!=="stopped")return e.err(`bash: bg: job ${t.id} already in background
`),0;t.cont(),e.out(`[${t.id}]+ ${t.cmd} &
`)};$.fg=async e=>{let t=wn(e,e.args[0]);if(!t)return e.err(`bash: fg: ${e.args[0]??"current"}: no such job
`),1;e.out(t.cmd+`
`);let n=e.io.job,s=n&&{i:n.interrupt,s:n.stop};n&&(n.interrupt=()=>t.interrupt(),n.stop=()=>t.stop()),t.cont();let o=await Promise.race([t.done,t.stopP()]);return n&&(n.interrupt=s.i,n.stop=s.s),o.type==="stopped"?(e.out(`
[${t.id}]+  Stopped                 ${t.cmd}
`),148):(e.sh.jobs=e.sh.jobs.filter(r=>r!==t),o.code)};$.wait=async e=>{for(let t of e.sh.jobs.filter(n=>n.state==="running"&&n!==e.io.job))for(;t.state==="running";)await e.wait(60)};$.nice=async e=>{let[t,n]=I({...e,args:e.args.map(s=>/^-\d+$/.test(s)?"-n"+s.slice(1):s)},"n:",{"adjustment:":"n"},{stopAtFirst:!0});if(!n.length){e.out(`0
`);return}return+(t.n??10)<0&&e.who.name!=="root"&&e.err(`nice: cannot set niceness: Permission denied
`),e.sh.invoke(n,e.io)};$.renice=e=>{let t=e.args.filter(o=>o!=="-n"&&o!=="-p"),n=+t[0],s=e.sh.procs.get(t[1]);if(!s)return e.err(`renice: failed to get priority for ${t[1]} (process ID): No such process
`),1;if(e.who.name!=="root"&&(s.user!==e.who.name||n<s.ni))return e.err(`renice: failed to set priority for ${s.pid} (process ID): ${s.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),1;e.out(`${s.pid} (process ID) old priority ${s.ni}, new priority ${n}
`),s.ni=n};$.nohup=async e=>{if(!e.args.length)throw new H(`nohup: missing operand
Try 'nohup --help' for more information.`,125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let t=e.abs("nohup.out");return e.sh.invoke(e.args,{...e.io,tty:!1,out:n=>e.vfs.write(t,n,e.who,{append:!0})})};$.time=async e=>{let t=performance.now(),n=e.args.length?await e.sh.invoke(e.args,e.io):0,s=(performance.now()-t)/1e3;return e.err(`
real	0m${s.toFixed(3)}s
user	0m${(s*.4).toFixed(3)}s
sys	0m${(s*.1).toFixed(3)}s
`),n};$.timeout=async e=>{let[,t]=I(e,"s:k:",{},{stopAtFirst:!0}),n=parseFloat(t[0])*1e3,s=e.sh.newJob(t.slice(1).join(" "));s.start(async()=>{try{return await e.sh.invoke(t.slice(1),{...e.io,job:s})}catch(i){if(i instanceof Ne)return 124;throw i}});let o=setTimeout(()=>s.interrupt(),n),r=await s.done;return clearTimeout(o),r.code};$.watch=async e=>{let[t,n]=I(e,"n:d",{},{stopAtFirst:!0}),s=+(t.n??2);for(;;){let o="";await e.sh.invoke(n,{...e.io,tty:!1,out:r=>o+=r,err:r=>o+=r}),e.term.clear(),e.out(`Every ${s.toFixed(1)}s: ${n.join(" ")}${X(e.sh.host+": "+Z("%T",e.sh.now()),30)}

${o}`),await e.wait(s*1e3)}};$.free=e=>{let[t]=I(e,"hmgbs:"),n=t.h?s=>ce(s*1024).replace(/([KMG])$/,"$1i"):t.m?s=>Math.round(s/1024):t.g?s=>Math.round(s/1048576):s=>s;e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[4001280,1183420,1914260,21044,1139316,2817860].map(s=>X(n(s),12)).join("")}
Swap:   ${[2097148,0,2097148].map(s=>X(n(s),12)).join("")}
`)};$.du=e=>{let[t,n]=I(e,"shakcd:mb",{summarize:"s","human-readable":"h",all:"a","max-depth:":"d",total:"c"}),s=a=>t.b?a:t.h?ce(a):t.m?Math.ceil(a/1048576):Math.ceil(a/1024),o=new Set,r=0,i=0;for(let a of n.length?n:["."]){let l=e.abs(a);if(!e.vfs.exists(l)){e.err(`du: cannot access '${a}': No such file or directory
`),i=1;continue}let d=t.s?0:t.d!=null?+t.d:1/0,u=(c,h,f)=>{let p=e.vfs.get(c,{follow:!1}),g=p.t==="f"&&p.links>1&&(o.has(p)||!o.add(p))?0:p.t==="f"?t.b?e.vfs.size(p):Math.ceil(e.vfs.size(p)/4096)*4096:p.t==="l"?0:4096;if(p.t==="d")if(e.vfs.can(p,"r",e.who)&&e.vfs.can(p,"x",e.who))for(let[m]of e.vfs.list(c,e.who))g+=u(ee(m,c),h.replace(/\/$/,"")+"/"+m,f+1);else e.err(`du: cannot read directory '${h}': Permission denied
`),i=1;return f<=d&&(p.t==="d"||t.a||f===0)&&e.out(`${s(g)}	${h}
`),g};r+=u(l,a,0)}return t.c&&e.out(`${s(r)}	total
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
`);$.who=e=>e.out(`${ie(e.sh.frames[0]?.user.name??e.who.name,8)} pts/0        ${Z("%F",e.sh.now())} 09:14 (10.20.4.31)
ops      pts/1        ${Z("%F",e.sh.now()-864e5)} 17:52 (10.20.4.8)
`);$.w=e=>{$.uptime(e),e.out(`USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT
${ie(e.who.name,8)} pts/0    10.20.4.31       09:14    0.00s  0.04s  0.00s w
ops      pts/1    10.20.4.8        Tue17   15:22m 0.21s  0.18s -bash
`)};$.last=e=>e.out(["learner  pts/0        10.20.4.31       Wed Nov 18 09:14   still logged in","ops      pts/1        10.20.4.8        Tue Nov 17 17:52   still logged in","ops      pts/0        10.20.4.8        Mon Nov 16 08:40 - 18:03  (09:23)","reboot   system boot  6.8.0-49-generic Thu Oct  8 03:01   still running"].join(`
`)+`

wtmp begins Thu Oct  1 00:00:12 2026
`);async function yo(e,t,n){if(t.name==="root"||e.sh.sudoUntil>Date.now())return!0;for(let s=0;s<3;s++){if(await e.term.ask(n,{secret:!0})===e.sh.users[t.name]?.password)return e.sh.sudoUntil=Date.now()+9e5,!0;s<2&&e.err(`Sorry, try again.
`)}return e.err(`sudo: 3 incorrect password attempts
`),!1}$.sudo=async e=>{let[t,n]=I(e,"iu:lsknvEHbU:",{login:"i","user:":"u"},{stopAtFirst:!0});if(t.k)return e.sh.sudoUntil=0,0;if(!n.length&&!t.i&&!t.s&&!t.l&&!t.v)throw new H(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] command [arg ...]
usage: sudo -i | -s`);if(!e.sh.find("sudo"))return 127;let s=t.u??"root",o=e.vfs.exists("/etc/sudoers");if(o&&e.who.name!=="root")for(let f of Pt(e.vfs).errors)e.err(f+`
`);let r=n[0]&&(n[0].includes("/")?e.abs(n[0]):e.sh.find(n[0])?.path??"/usr/bin/"+n[0]),i=e.who.name==="root"?{np:!0}:o?t.i||t.s?ln(e.vfs,e.who,s,"/bin/bash",[]):n[0]&&!t.l?ln(e.vfs,e.who,s,r,n.slice(1)):jt(e.vfs,e.who).length?{}:null:e.who.groups.includes("sudo")?{}:null,a=e.who.name==="root"||!o?!!i:jt(e.vfs,e.who).length>0,l=f=>e.vfs.sys?.log("sudo",`${e.who.name.padStart(8)} : ${f}TTY=pts/0 ; PWD=${e.sh.cwd} ; USER=${s} ; COMMAND=${t.i||t.s?"/bin/bash":[r,...n.slice(1)].join(" ")}`,{fac:"authpriv",unit:"session-412.scope",pri:f?1:5});if(!i?.np&&!await yo(e,e.who,`[sudo] password for ${e.who.name}: `))return 1;if(a&&!i)return l("command not allowed ; "),e.err(`Sorry, user ${e.who.name} is not allowed to execute '${[r??"/bin/bash",...n.slice(1)].join(" ")}' as ${s} on ${e.sh.host}.
`),e.sh.note("sudo-denied",e.who.name),1;if(!a)return l("user NOT in sudoers ; "),e.err(`${e.who.name} is not in the sudoers file.
This incident has been reported to the administrator.
`),e.sh.note("egg","incident"),1;if(t.l)return e.out(`Matching Defaults entries for ${e.who.name} on ${e.sh.host}:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin

User ${t.U??e.who.name} may run the following commands on ${e.sh.host}:
${(e.who.name==="root"||!o?["    (ALL : ALL) ALL"]:jt(e.vfs,t.U&&e.sh.users[t.U]?{name:t.U,...e.sh.users[t.U]}:e.who)).join(`
`)}
`),e.sh.note("sudo-list",t.U??e.who.name),0;let d=t.u??"root";if(!e.sh.users[d]||d==="_groups")return e.err(`sudo: unknown user ${d}
sudo: error initializing audit plugin sudoers_audit
`),1;if(l(""),t.i||t.s)return gs(e,d,t.i),0;if(["cd","export","alias","source"].includes(n[0]))return e.err(`sudo: ${n[0]}: command not found
${n[0]==="cd"?`sudo: "cd" is a shell built-in command, it cannot be run directly.
sudo: the -s option may be used to run a privileged shell.
sudo: the -D option may be used to run a command in a specific directory.
`:""}`),1;let u=e.sh.user,c={...e.sh.vars};e.sh.user={name:d,...e.sh.users[d]},Object.assign(e.sh.vars,{USER:d,LOGNAME:d,SUDO_USER:u.name,PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}),e.sh.note("sudo",n[0]);let h=e.sh.frames.length;try{return e.sh.find(n[0])?await e.sh.invoke(n,e.io):(e.err(`sudo: ${n[0]}: command not found
`),1)}finally{e.sh.frames.length===h&&(e.sh.user=u,e.sh.vars={...c,OLDPWD:e.sh.vars.OLDPWD})}};function gs(e,t,n=!0){let s=e.sh.cwd;e.sh.pushFrame("su",()=>{e.sh.login(t),n||(e.sh.cwd=s)}),e.sh.note("became",t)}$.su=async e=>{let n=e.args.filter(o=>o!=="-"&&o!=="-l")[0]??"root";if(!e.sh.users[n]||n==="_groups")return e.err(`su: user ${n} does not exist or the user entry does not contain all the required fields
`),1;if(e.who.name!=="root"){let o=await e.term.ask("Password: ",{secret:!0});if(!e.sh.users[n].password||e.sh.users[n].locked||o!==e.sh.users[n].password)return await e.wait(700),e.err(`su: Authentication failure
`),1}let s=e.sh.users[n];if(s.expire!==void 0&&s.expire!==""&&s.expire!==null&&s.expire*864e5<e.sh.now())return e.err(`Your account has expired; please contact your system administrator.
su: User account has expired
`),1;if(/nologin|false/.test(s.shell??""))return e.out(`This account is currently not available.
`),1;gs(e,n,e.args.includes("-")||e.args.includes("-l"))};var Qe=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return t},ws=e=>Uint8Array.from(e,t=>t.charCodeAt(0)&255),vo=e=>!e.some(t=>t===0||t>127&&t<160),_t=e=>vo(e)?{data:new TextDecoder().decode(e),bin:!1}:{data:Qe(e),bin:!0};async function bs(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}var fn=e=>bs(e,new CompressionStream("gzip")),hn=async e=>{try{return await bs(e,new DecompressionStream("gzip"))}catch{return null}};function $o(e){let t=[],n=new TextEncoder;for(let i of e){let a=new Uint8Array(512),l=(c,h,f)=>a.set(n.encode(c).slice(0,f),h),d=(c,h,f)=>l(c.toString(8).padStart(f-1,"0"),h,f),u=i.node.t==="f"?He(i.node):new Uint8Array;l(i.name,0,100),d(i.node.mode&4095,100,8),d(1e3,108,8),d(1e3,116,8),d(u.length,124,12),d(Math.floor(i.node.m/1e3),136,12),l("        ",148,8),l(i.node.t==="d"?"5":i.node.t==="l"?"2":"0",156,1),i.node.t==="l"&&l(i.node.target,157,100),l("ustar\x0000",257,8),l(i.node.u,265,32),l(i.node.g,297,32),l(a.reduce((c,h)=>c+h,0).toString(8).padStart(6,"0")+"\0 ",148,8),t.push(a,u,new Uint8Array((512-u.length%512)%512))}t.push(new Uint8Array(1024));let s=t.reduce((i,a)=>i+a.length,0),o=new Uint8Array(s),r=0;for(let i of t)o.set(i,r),r+=i.length;return o}function ko(e){let t=new TextDecoder,n=[],s=0,o=(r,i)=>t.decode(e.slice(s+r,s+r+i)).replace(/\0.*$/s,"");if(o(257,5)!=="ustar")return null;for(;s+512<=e.length&&e[s];){let r=parseInt(o(124,12),8)||0;n.push({name:o(0,100),mode:parseInt(o(100,8),8),m:parseInt(o(136,12),8)*1e3,type:o(156,1),target:o(157,100),u:o(265,32),g:o(297,32),data:e.slice(s+512,s+512+r),size:r}),s+=512+Math.ceil(r/512)*512}return n}var bn=(e,t)=>{let n=e.abs(t);return e.vfs.read(n,e.who),e.vfs.get(n,{who:e.who})};$.tar=async e=>{let t=[...e.args];t[0]&&!t[0].startsWith("-")&&(t[0]="-"+t[0]);let[n,s]=I({...e,args:t},"cxtrzjJvf:C:pk",{create:"c",extract:"x",list:"t",gzip:"z",verbose:"v","file:":"f","directory:":"C","exclude:":"X"},{code:2});if(!n.c&&!n.x&&!n.t)throw new H(`tar: You must specify one of the '-Acdtrux', '--delete' or '--test-label' options
Try 'tar --help' or 'tar --usage' for more information.`,2);if(!n.f)throw new H(n.c?`tar: Refusing to write archive contents to terminal (missing -f option?)
tar: Error is not recoverable: exiting now`:`tar: Refusing to read archive contents from terminal (missing -f option?)
tar: Error is not recoverable: exiting now`,2);let o=n.C?e.abs(n.C):e.sh.cwd,r=0;if(n.c){if(!s.length)throw new H(`tar: Cowardly refusing to create an empty archive
Try 'tar --help' or 'tar --usage' for more information.`,2);let d=[],u=!1;for(let h of s){let f=ee(h,o);if(!e.vfs.tryGet(f,{who:e.who})){e.err(`tar: ${h}: Cannot stat: No such file or directory
`),r=2;continue}h[0]==="/"&&!u&&(e.err("tar: Removing leading `/' from member names\n"),u=!0);for(let p of e.vfs.descend(f,e.who)){let g=(h.replace(/\/+$/,"")+p.path.slice(f.length)).replace(/^\/+/,"");if(p.path===e.abs(n.f)){e.err(`tar: ${g}: file is the archive; not dumped
`);continue}if(!(n.X&&J(p.path).match(new RegExp("^"+n.X.replace(/\./g,"\\.").replace(/\*/g,".*")+"$")))){if(p.node.t==="d"&&(g+="/"),p.node.t==="f"&&!e.vfs.can(p.node,"r",e.who)){e.err(`tar: ${g}: Cannot open: Permission denied
`),r=2;continue}d.push({name:g,node:p.node}),n.v&&e.out(g+`
`)}}}r&&e.err(`tar: Exiting with failure status due to previous errors
`);let c=$o(d);return(n.z||/\.t?gz$/.test(n.f)&&n.z)&&(c=await fn(c)),e.vfs.write(e.abs(n.f),Qe(c),e.who,{bin:!0}),e.sh.note("wrote",e.abs(n.f)),r||e.sh.note("tar-made"),r}let i;try{i=He(bn(e,n.f))}catch(d){if(!(d instanceof ge))throw d;return e.err(`tar: ${n.f}: Cannot open: ${d.message}
tar: Error is not recoverable: exiting now
`),2}if(e.sh.note("read",e.abs(n.f)),i[0]===31&&i[1]===139)i=await hn(i);else if(n.z)return e.err(`
gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
`),2;let a=i&&ko(i);if(!a)return e.err(`tar: This does not look like a tar archive
tar: Exiting with failure status due to previous errors
`),2;let l=s.length?a.filter(d=>s.some(u=>d.name===u||d.name.startsWith(u.replace(/\/?$/,"/")))):a;for(let d of s)a.some(u=>u.name.replace(/\/$/,"")===d.replace(/\/$/,""))||(e.err(`tar: ${d}: Not found in archive
`),r=2);for(let d of l){if(n.t){e.out(n.v?`${We({t:d.type==="5"?"d":d.type==="2"?"l":"f",mode:d.mode})} ${d.u}/${d.g} ${X(d.size,9)} ${Z("%F %H:%M",d.m)} ${d.name}
`:d.name+`
`);continue}n.v&&e.out(d.name+`
`);let u=ee(d.name,o);try{if(d.type==="5")e.vfs.mkdir(u,e.who,{parents:!0,mode:d.mode});else if(e.vfs.exists(ne(u))||e.vfs.mkdir(ne(u),e.who,{parents:!0}),d.type==="2")e.vfs.link(d.target,u,e.who);else{let c=_t(d.data);e.vfs.write(u,c.data,e.who,{bin:c.bin,mode:d.mode,m:d.m})}}catch(c){if(!(c instanceof ge))throw c;e.err(`tar: ${d.name}: Cannot open: ${c.message}
`),r=2}}return r&&n.x&&e.err(`tar: Exiting with failure status due to previous errors
`),r};$.gzip=async e=>{let[t,n]=I(e,"dkcvflr123456789",{keep:"k",decompress:"d",stdout:"c",verbose:"v"}),s=t.d||e.name==="gunzip"||e.name==="zcat";if(!n.length){let r=e.stdin??"";if(s){let i=await hn(ws(r));if(!i)return e.err(`
gzip: stdin: not in gzip format
`),1;e.out(_t(i).data)}else e.out(Qe(await fn(new TextEncoder().encode(r))));return}let o=0;for(let r of n){let i;try{i=bn(e,r)}catch(l){if(!(l instanceof ge))throw l;e.err(`gzip: ${r}: ${l.message}
`),o=1;continue}if(i.t==="d"){e.err(`gzip: ${r} is a directory -- ignored
`),o=2;continue}let a=He(i);if(s){let l=await hn(a);if(!l){e.err(`
gzip: ${r}: not in gzip format
`),o=1;continue}let d=_t(l);if(t.c||e.name==="zcat"){e.out(d.data);continue}if(!/\.t?gz$/.test(r)){e.err(`gzip: ${r}: unknown suffix -- ignored
`),o=2;continue}e.vfs.write(e.abs(r.replace(/\.tgz$/,".tar").replace(/\.gz$/,"")),d.data,e.who,{bin:d.bin,mode:i.mode})}else{if(/\.gz$/.test(r)){e.err(`gzip: ${r} already has .gz suffix -- unchanged
`),o=2;continue}let l=await fn(a);if(t.c){e.out(Qe(l));continue}e.vfs.write(e.abs(r+".gz"),Qe(l),e.who,{bin:!0,mode:i.mode}),t.v&&e.err(`${r}:	${X((100-l.length/Math.max(1,a.length)*100).toFixed(1),5)}% -- replaced with ${r}.gz
`)}t.k||e.vfs.remove(e.abs(r),e.who)}return o};$.gunzip=$.gzip;$.zcat=$.gzip;var xo=Array.from({length:256},(e,t)=>{for(let n=0;n<8;n++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),So=e=>{let t=-1;for(let n of e)t=xo[(t^n)&255]^t>>>8;return~t>>>0};$.zip=e=>{let[t,n]=I(e,"rq9e",{recurse:"r"});if(n.length<2)return e.err(`zip error: Nothing to do!
`),12;let s=n[0];/\.zip$/.test(s)||(s+=".zip");let o=[];for(let l of n.slice(1)){let d=e.abs(l);if(!e.vfs.exists(d)){e.out(`	zip warning: name not matched: ${l}
`);continue}for(let u of e.vfs.descend(d,e.who)){if(u.depth&&!t.r)break;let c=l.replace(/\/$/,"")+u.path.slice(d.length);u.node.t==="d"?o.push([c+"/",new Uint8Array]):u.node.t==="f"&&(e.vfs.read(u.path,e.who),o.push([c,He(u.node)]))}}if(!o.length)return e.out(`
zip error: Nothing to do! (${s})
`),12;let r="",i="",a=(l,d)=>{let u="";for(let c=0;c<d;c++)u+=String.fromCharCode(l>>>8*c&255);return u};for(let[l,d]of o){let u=a(20,2)+a(0,2)+a(0,2)+a(18944,2)+a(23410,2)+a(So(d),4)+a(d.length,4)+a(d.length,4)+a(l.length,2)+a(0,2),c=r.length;r+="PK"+u+l+Qe(d),i+="PK"+a(20,2)+u+a(0,2)+a(0,2)+a(0,2)+a(0,4)+a(c,4)+l,t.q||e.out(`  adding: ${l} (stored 0%)
`)}e.vfs.write(e.abs(s),r+i+"PK"+a(0,4)+a(o.length,2)+a(o.length,2)+a(i.length,4)+a(r.length,4)+a(0,2),e.who,{bin:!0}),e.sh.note("wrote",e.abs(s))};$.unzip=e=>{let[t,n]=I(e,"lqod:"),s=n[0];if(!s)throw new H("Usage: unzip [-l] [-d exdir] file[.zip]");if(!e.vfs.exists(e.abs(s))&&e.vfs.exists(e.abs(s+".zip"))&&(s+=".zip"),!e.vfs.exists(e.abs(s)))return e.err(`unzip:  cannot find or open ${s}, ${s}.zip or ${s}.ZIP.
`),9;let o=Qe(He(bn(e,s))),r=0,i=[],a=(d,u)=>{let c=0;for(let h=0;h<u;h++)c+=o.charCodeAt(r+d+h)*256**h;return c};for(;o.startsWith("PK",r);){let d=a(26,2),u=a(18,4),c=a(28,2);i.push([o.slice(r+30,r+30+d),o.slice(r+30+d+c,r+30+d+c+u)]),r+=30+d+c+u}if(!i.length)return e.err(`Archive:  ${s}
  End-of-central-directory signature not found.
`),9;if(e.out(`Archive:  ${s}
`),t.l)return e.out(`  Length      Date    Time    Name
---------  ---------- -----   ----
`+i.map(([d,u])=>`${X(u.length,9)}  2026-11-18 09:16   ${d}
`).join("")+`---------                     -------
${X(i.reduce((d,u)=>d+u[1].length,0),9)}                     ${i.length} file${i.length>1?"s":""}
`),0;let l=t.d?e.abs(t.d):e.sh.cwd;for(let[d,u]of i){let c=ee(d,l);if(d.endsWith("/"))e.vfs.mkdir(c,e.who,{parents:!0}),t.q||e.out(`   creating: ${d}
`);else{e.vfs.exists(ne(c))||e.vfs.mkdir(ne(c),e.who,{parents:!0});let h=_t(ws(u));e.vfs.write(c,h.data,e.who,{bin:h.bin}),t.q||e.out(` extracting: ${d}
`)}}};var ke={tree:["2.1.1-2",48,"displays an indented directory tree, in color"],shellcheck:["0.9.0-1",2410,"lint tool for shell scripts"],htop:["3.3.0-4",171,"interactive processes viewer"],jq:["1.7.1-3",65,"lightweight and flexible command-line JSON processor"],cowsay:["3.03+dfsg2-8",19,"configurable talking cow"],sl:["5.02-1",13,"correct you if you type `sl' by mistake"],ncdu:["1.19-0.1",48,"ncurses disk usage viewer"],tmux:["3.4-1",483,"terminal multiplexer"],nmap:["7.94",1694,"The Network Mapper"],fortune:["1.99.1-7.3",37,"provides fortune cookies on demand"],cmatrix:["2.0-6",17,'simulates the display from "The Matrix"'],zip:["3.0-13",176,"Archiver for .zip files"],unzip:["6.0-28",175,"De-archiver for .zip files"],curl:["8.5.0-2",227,"command line tool for transferring data with URL syntax"],vim:["9.1.0016-1",1881,"Vi IMproved - enhanced vi editor"],nano:["7.2-2",280,"small, friendly text editor inspired by Pico"]};$.apt=async e=>{let[t,n]=I(e,"yqs",{yes:"y",installed:"I",upgradable:"U"}),[s,...o]=n,r=e.who.name==="root",i=l=>!e.sh.missing.has(l)&&e.sh.cmds[l]&&e.vfs.exists("/usr/bin/"+l)||e.sh.installed?.has(l);if(!s)return e.out(`apt 2.7.14 (amd64)
Usage: apt [options] command

Most used commands:
  list - list packages based on package names
  search - search in package descriptions
  show - show package details
  install - install packages
  remove - remove packages
  update - update list of available packages
  upgrade - upgrade the system by installing/upgrading packages
`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(s)&&!r)return e.err(s==="update"?`Reading package lists... Done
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
`);for(let c of o)if(!ke[c])return e.err(`E: Unable to locate package ${c}
`),100;if(!o.length)return 0;let l=s!=="install",d=o.filter(c=>l?i(c):!i(c));for(let c of o)d.includes(c)||e.out(l?`Package '${c}' is not installed, so not removed
`:`${c} is already the newest version (${ke[c][0]}).
`);if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove and 3 not upgraded.
`),0;let u=d.reduce((c,h)=>c+ke[h][1],0);if(e.out(`The following ${l?"packages will be REMOVED":"NEW packages will be installed"}:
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
`),(e.sh.installed??=new Set).add(c),e.sh.missing.delete(c),e.vfs.put("/usr/bin/"+c,{data:xe,bin:!0,mode:493}),e.sh.note("apt","install",c)}return 0}if(s==="search"){let l=Object.entries(ke).filter(([d,u])=>(d+u[2]).toLowerCase().includes((o[0]??"").toLowerCase()));return e.out(`Sorting... Done
Full Text Search... Done
`+l.map(([d,u])=>`${e.tty?q.grn+d+q.r:d}/noble ${u[0]} amd64${i(d)?" [installed]":""}
  ${u[2]}

`).join("")),e.sh.note("apt","search"),0}if(s==="show"){let l=ke[o[0]];return l?(e.out(`Package: ${o[0]}
Version: ${l[0]}
Priority: optional
Section: universe/utils
Installed-Size: ${l[1]*3} kB
Download-Size: ${l[1]} kB
Description: ${l[2]}

`),0):(e.err(`N: Unable to locate package ${o[0]}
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
`),await a(260);let c=e.vfs.tryGet("/var/log/dpkg.log");c&&(c.data+=`${Z("%F %T",e.sh.now())} upgrade ${u}:amd64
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
`).join(""));else if(e.args[0]==="-S"){let t=J(e.args[1]??"");e.out(`${ke[t]?t:"coreutils"}: /usr/bin/${t}
`)}else return e.err(`dpkg: error: need an action option
`),2};var xe="ELF"+"\0".repeat(9)+"\0>\0\0\0\0"+"\0".repeat(40)+"/lib64/ld-linux-x86-64.so.2\0libc.so.6\0GNU\0",De=(e,t)=>/^\d+\.\d+\.\d+\.\d+$/.test(t)?t:e.sh.net.dns?.[t]??(t==="localhost"||t===e.sh.host?"127.0.0.1":null);$.ip=e=>{let[t,n]=I(e,"brcs46",{brief:"b"}),s=e.sh.net.ip??"10.20.4.17",o=n[0]??"";if(/^a/.test(o))e.out(e.args.some(r=>/^-br/.test(r))?`lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0             UP             ${s}/24 fe80::5054:ff:fe3a:91c4/64 
`:`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:3a:91:c4 brd ff:ff:ff:ff:ff:ff
    inet ${s}/24 brd ${s.replace(/\d+$/,"255")} scope global eth0
       valid_lft forever preferred_lft forever
`);else if(/^r/.test(o))e.out(`default via ${s.replace(/\d+$/,"1")} dev eth0 proto static 
${s.replace(/\d+$/,"0")}/24 dev eth0 proto kernel scope link src ${s} 
`);else if(/^l/.test(o))e.out(`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
`);else if(/^n/.test(o))e.out(`${s.replace(/\d+$/,"1")} dev eth0 lladdr 52:54:00:12:35:02 REACHABLE
`);else return e.err(`Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }
where  OBJECT := { address | link | route | neigh }
`),255};$.ping=async e=>{let[t,n]=I(e,"c:i:W:q4");if(!n[0])throw new H("ping: usage error: Destination address required",1);let s=De(e,n[0]);if(!s)return e.err(`ping: ${n[0]}: Name or service not known
`),2;let o=e.sh.net.up?.includes(s)||s.startsWith("127.")||Object.values(e.sh.net.dns??{}).includes(s);e.out(`PING ${n[0]} (${s}) 56(84) bytes of data.
`);let r=[],i=0,a=t.c?+t.c:1/0;try{for(;i<a;){if(i++,o){let l=s.startsWith("127")?.03:.3+Math.random()*.5;r.push(l),e.out(`64 bytes from ${n[0]===s?"":n[0]+" ("}${s}${n[0]===s?"":")"}: icmp_seq=${i} ttl=64 time=${l.toFixed(3)} ms
`)}i<a&&await e.wait(+(t.i??1)*1e3)}}catch(l){if(!(l instanceof Ne))throw l}return e.out(`
--- ${n[0]} ping statistics ---
${i} packets transmitted, ${r.length} received, ${Math.round((1-r.length/i)*100)}% packet loss, time ${(i-1)*1e3}ms
`+(r.length?`rtt min/avg/max/mdev = ${Math.min(...r).toFixed(3)}/${(r.reduce((l,d)=>l+d,0)/r.length).toFixed(3)}/${Math.max(...r).toFixed(3)}/0.112 ms
`:"")),e.sh.note("ping",n[0]),r.length?0:1};$.host=e=>{let t=De(e,e.args[0]??"");if(!t)return e.out(`Host ${e.args[0]} not found: 3(NXDOMAIN)
`),1;e.out(`${e.args[0]} has address ${t}
`)};$.nslookup=e=>{let t=De(e,e.args[0]??"");return e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

${t?`Non-authoritative answer:
Name:	${e.args[0]}
Address: ${t}

`:`** server can't find ${e.args[0]}: NXDOMAIN

`}`),t?0:1};$.dig=e=>{let t=e.args.includes("+short"),n=e.args.find(o=>!/^[+@-]/.test(o)&&!/^(A|MX|TXT|NS)$/.test(o))??"",s=De(e,n);if(t){s&&e.out(s+`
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

`)};$.ss=e=>{let t=e.args.join("").replace(/-/g,""),n=e.sh.net.listen??[],s=t.includes("p")&&e.who.name==="root",o=t.includes("u")===t.includes("t");if(t.includes("l"))e.out((o?ie("Netid",6):"")+ie("State",9)+"Recv-Q Send-Q Local Address:Port  Peer Address:Port "+(t.includes("p")?"Process":"")+`
`+n.filter(r=>t.includes("u")&&r.proto==="udp"||t.includes("t")&&r.proto==="tcp"||!/[tu]/.test(t)).map(r=>`${o?ie(r.proto,6):""}${ie(r.proto==="udp"?"UNCONN":"LISTEN",9)}0      ${ie(r.proto==="udp"?0:128,6)} ${X(`${r.addr}:${r.port}`,18)}  ${X(r.addr.includes("::")?"[::]:*":"0.0.0.0:*",17)} ${s?`users:(("${r.name}",pid=${r.pid},fd=3))`:""}
`).join(""));else{let i=[{local:`${e.sh.net.ip??"10.20.4.17"}:22`,peer:"10.20.4.31:51544",name:"sshd",pid:2412},...(e.sh.net.conns??[]).filter(a=>e.sh.procs.get(a.pid))];e.out(ie("State",7)+"Recv-Q Send-Q "+X("Local Address:Port",22)+" "+X("Peer Address:Port",22)+(t.includes("p")?" Process":"")+`
`+i.map(a=>`ESTAB  0      0      ${X(a.local,22)} ${X(a.peer,22)}${s?` users:(("${a.name}",pid=${a.pid},fd=5))`:""}
`).join(""))}};$.traceroute=async e=>{let t=e.args.at(-1)??"",n=De(e,t);if(!n)return e.err(`${t}: Name or service not known
`),2;e.out(`traceroute to ${t} (${n}), 30 hops max, 60 byte packets
`);let s=e.sh.net.ip??"10.20.4.17",o=s.replace(/\d+$/,"1"),r=n.replace(/\d+$/,"1")===o?[[t,n]]:[["_gateway",o],[t,n]];for(let i=0;i<r.length;i++)await e.wait(200),e.out(` ${i+1}  ${r[i][0]} (${r[i][1]})  ${(.3+i*.4).toFixed(3)} ms  ${(.31+i*.4).toFixed(3)} ms  ${(.29+i*.4).toFixed(3)} ms
`)};var pn=(e,t)=>{/^\w+:\/\//.test(t)||(t="http://"+t);let n=/^(\w+):\/\/([^/:?]+)(?::(\d+))?([^#]*)/.exec(t);if(!n)return{e:3};let[,s,o,,r]=n,i=De(e,o);if(!i)return{e:6,h:o};let a=+(n[3]??(s==="https"?443:80)),l=i==="127.0.0.1"&&e.sh.net.fwd?.[a],d=l?l.R.net??{}:e.sh.net,u=l?l.host:o,c=l?l.port:a,h=l||i==="127.0.0.1"||i===e.sh.net.ip;if(h&&!(d.listen??[]).some(m=>m.port===c&&m.proto!=="udp"))return{e:7,h:o,port:a};let f=`${s}://${u}${c===80||c===443?"":":"+c}${r||"/"}`,p=d.http?.[f]??(h?d.http?.[f.replace(u,"localhost")]:void 0),g=Object.keys(d.http??{}).some(m=>m.startsWith(f.slice(0,f.indexOf("/",8)+1))||h&&m.startsWith(f.replace(u,"localhost").slice(0,f.replace(u,"localhost").indexOf("/",8)+1)));return!p&&!g?{e:7,h:o,port:n[3]??(s==="https"?443:80)}:{h:o,path:r||"/",proto:s,status:p?.status??(p?200:404),headers:{Server:"nginx/1.24.0 (Ubuntu)",Date:Z("%a, %d %b %Y %H:%M:%S GMT",e.sh.now()),"Content-Type":p?.type??"text/html","Content-Length":(p?p.body:hs).length,Connection:"keep-alive",...p?.headers},body:p?p.body:hs,bin:p?.bin}},hs=`<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx/1.24.0 (Ubuntu)</center>
</body>
</html>
`,mn={200:"OK",301:"Moved Permanently",302:"Found",403:"Forbidden",404:"Not Found",418:"I'm a teapot",500:"Internal Server Error"};$.curl=async e=>{let[t,n]=I(e,"o:OIsSLivX:d:H:fkA:u:w:",{head:"I",silent:"s",location:"L",include:"i",verbose:"v","output:":"o","request:":"X","data:":"d","header:":"H",fail:"f","user-agent:":"A"},{code:2});if(!n.length)throw new H("curl: try 'curl --help' or 'curl --manual' for more information",2);let s=n[0],o=pn(e,s);for(let l=0;t.L&&o.headers?.Location&&l<5;l++)o=pn(e,o.headers.Location);if(o.e)return(!t.s||t.S)&&e.err(o.e===6?`curl: (6) Could not resolve host: ${o.h}
`:o.e===7?`curl: (7) Failed to connect to ${o.h} port ${o.port} after 3 ms: Couldn't connect to server
`:`curl: (3) URL rejected: Malformed input to a URL function
`),o.e;e.sh.note("http",s,o.status);let r=`HTTP/1.1 ${o.status} ${mn[o.status]??""}
`+Object.entries(o.headers).map(([l,d])=>`${l}: ${d}
`).join("")+`
`;if(t.v&&e.err(`*   Trying ${De(e,o.h)}:80...
* Connected to ${o.h} (${De(e,o.h)}) port 80
> ${t.X??(t.I?"HEAD":t.d?"POST":"GET")} ${o.path} HTTP/1.1
> Host: ${o.h}
> User-Agent: ${t.A??"curl/8.5.0"}
> Accept: */*
>
`+r.split(`
`).filter(Boolean).map(l=>"< "+l+`
`).join("")+`<
`),t.f&&o.status>=400)return e.err(`curl: (22) The requested URL returned error: ${o.status}
`),22;let i=t.O?J(o.path.split("?")[0]):t.o,a=t.I?r:(t.i?r:"")+o.body;if(t.O&&!i)return e.err(`curl: Remote file name has no length!
`),23;if(i)e.vfs.write(e.abs(i),a,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(i)),t.s||e.err(`  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 ${X(o.body.length,5)}  100 ${X(o.body.length,5)}    0     0  48210      0 --:--:-- --:--:-- --:--:-- 48321
`);else{if(o.bin&&e.tty)return e.err(`Warning: Binary output can mess up your terminal. Use "--output -" to tell curl to output it to your terminal anyway, or consider "--output <FILE>" to save to a file.
`),23;e.out(a)}t.w&&e.out(t.w.replace(/%\{http_code\}/g,o.status).replace(/\\n/g,`
`))};$.wget=async e=>{let[t,n]=I(e,"O:qcP:",{quiet:"q","output-document:":"O"});if(!n.length)throw new H(`wget: missing URL
Usage: wget [OPTION]... [URL]...

Try \`wget --help' for more options.`);let s=/^\w+:/.test(n[0])?n[0]:"http://"+n[0],o=pn(e,s),r=a=>{t.q||e.err(a)};if(r(`--${Z("%F %T",e.sh.now())}--  ${s}
`),o.e)return r(o.e===6?`Resolving ${o.h} (${o.h})... failed: Name or service not known.
wget: unable to resolve host address '${o.h}'
`:`Connecting to ${o.h}... failed: Connection refused.
`),4;if(e.sh.note("http",s,o.status),r(`Resolving ${o.h} (${o.h})... ${De(e,o.h)}
Connecting to ${o.h} (${o.h})|${De(e,o.h)}|:80... connected.
HTTP request sent, awaiting response... ${o.status} ${mn[o.status]}
`),o.status>=400)return r(`${Z("%F %T",e.sh.now())} ERROR ${o.status}: ${mn[o.status]}.
`),8;let i=t.O??(J(o.path.split("?")[0])||"index.html");if(i==="/"&&(i="index.html"),!t.O){let a=i;for(let l=1;e.vfs.exists(e.abs(i));l++)i=`${a}.${l}`}t.P&&(i=t.P+"/"+i),r(`Length: ${o.body.length} (${ce(o.body.length)}) [${o.headers["Content-Type"]}]
Saving to: '${i}'

`),e.tty&&!t.q&&await e.wait(250),e.vfs.write(e.abs(i),o.body,e.who,{bin:!!o.bin}),e.sh.note("wrote",e.abs(i)),r(`${ie(i.slice(0,20),20)}100%[===================>] ${X(ce(o.body.length),7)}  --.-KB/s    in 0s

${Z("%F %T",e.sh.now())} (42.1 MB/s) - '${i}' saved [${o.body.length}/${o.body.length}]

`)};$.nano=async e=>{let t=e.args.filter(s=>!/^[-+]/.test(s))[0];if(!e.term?.nano)return 1;let n=t&&e.abs(t);if(n&&e.vfs.tryGet(n,{who:e.who})?.t==="d")return e.err(`"${t}" is a directory
`),1;await e.term.nano(n,t,e)};$.vim=async e=>{let t=e.args.filter(n=>!/^[-+]/.test(n))[0];if(!e.term?.vim)return 1;await e.term.vim(t&&e.abs(t),t,e)};$.vi=$.vim;$.sl=async e=>{e.sh.note("egg","sl"),await e.term.train?.()};$.cowsay=e=>{let t=(e.args.join(" ")||e.stdin?.trim()||"Moo?").match(/.{1,38}(\s|$)|.{1,38}/g).map(s=>s.trim()),n=Math.max(...t.map(s=>s.length));e.out(` ${"_".repeat(n+2)}
${t.map((s,o)=>t.length===1?`< ${s.padEnd(n)} >`:`${o===0?"/":o===t.length-1?"\\":"|"} ${s.padEnd(n)} ${o===0?"\\":o===t.length-1?"/":"|"}`).join(`
`)}
 ${"-".repeat(n+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
`),e.sh.note("egg","cowsay")};var ps=["There is no cloud. It is just someone else's computer.","To understand recursion, first understand recursion.",`It is not DNS.
There is no way it is DNS.
It was DNS.`,"A backup you have never restored is a rumour.","The S in IoT stands for security.","Works on my machine. Ship the machine.","Passwords are like underwear: change them, do not share them, and keep them off your desk.","chmod 777 fixes everything, including your weekend plans."],Mo=0;$.fortune=e=>{e.out(ps[Mo++%ps.length]+`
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
`),e.sh.note("egg","emacs")};function yn(e,t=[],n){let s=new Set([...t,".","[",":"]);for(let o of Object.keys($))s.has(o)||n.has(o)&&!["echo","pwd","test","true","false","printf","kill"].includes(o)||e.put("/usr/bin/"+o,{data:xe+o,bin:!0,mode:o==="sudo"||o==="su"||o==="passwd"?2541:493,mtime:Date.UTC(2026,3,8)})}var Ve=(e,t)=>String(e).padStart(t),be=(e,t)=>String(e).padEnd(t),Ye=e=>e.who.name==="root",Eo="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",vn=e=>Array.from({length:e},()=>Eo[Math.floor(Math.random()*64)]).join(""),Sn=(e,t)=>({name:t,...e.users[t]});async function gt(e){let t=Uint8Array.from(atob(e.padEnd(Math.ceil(e.length/4)*4,"=")),s=>s.charCodeAt(0)),n=new Uint8Array(await crypto.subtle.digest("SHA-256",t));return"SHA256:"+btoa(String.fromCharCode(...n)).replace(/=+$/,"")}var Pe={ed25519:["ssh-ed25519","id_ed25519","ED25519",256],rsa:["ssh-rsa","id_rsa","RSA",3072],ecdsa:["ecdsa-sha2-nistp256","id_ecdsa","ECDSA",256]},To=(e,t,n)=>{let[s]=Pe[e],o=e==="ed25519"?"AAAAC3NzaC1lZDI1NTE5AAAAI"+vn(43):e==="rsa"?"AAAAB3NzaC1yc2EAAAADAQABAAABgQC"+vn(341):"AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABB"+vn(88),r=btoa(JSON.stringify({simulated:!0,type:e,blob:o,comment:t,lock:n?btoa("salt"+n):null}));return{pub:`${s} ${o} ${t}
`,priv:`-----BEGIN OPENSSH PRIVATE KEY-----
${r.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`}},Ft=e=>{let t=/-----BEGIN OPENSSH PRIVATE KEY-----\n([\s\S]*?)\n-----END/.exec(e??"");if(!t)return null;try{return JSON.parse(atob(t[1].replace(/\n/g,"")))}catch{return null}};function Xe(e,t="/etc/ssh/sshd_config"){let n={},s={},o=[],r=/^(port|addressfamily|listenaddress|logingracetime|permitrootlogin|strictmodes|maxauthtries|maxsessions|pubkeyauthentication|passwordauthentication|permitemptypasswords|kbdinteractiveauthentication|challengeresponseauthentication|x11forwarding|printmotd|subsystem|allowusers|allowgroups|denyusers|denygroups|authorizedkeysfile|clientaliveinterval|clientalivecountmax|usepam|loglevel|syslogfacility|banner|allowtcpforwarding|allowagentforwarding|usedns|hostkey|match|include|acceptenv|forcecommand|chrootdirectory|printlastlog|permittunnel|gatewayports|kexalgorithms|ciphers|macs)$/,i=l=>{let d=e.tryGet(l)?.data;if(d==null)return;let u=d.split(`
`);for(let c=0;c<u.length;c++){let h=u[c].replace(/(^|\s)#.*/,"").trim();if(!h)continue;let[f,...p]=h.split(/[\s=]+/),g=f.toLowerCase();if(!r.test(g)){o.push(`${l}: line ${c+1}: Bad configuration option: ${f}`);continue}if(g==="match")return;if(g==="include"){let m=p[0][0]==="/"?p[0]:"/etc/ssh/"+p[0],w=ne(m);for(let y of[...e.tryGet(w)?.c?.keys()??[]].sort())new RegExp("^"+J(m).replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(y)&&i(w+"/"+y);continue}if(!p.length){o.push(`${l}: line ${c+1}: ${f}: missing argument`);continue}if(/^(permitrootlogin|passwordauthentication|pubkeyauthentication|x11forwarding|permitemptypasswords|usepam)$/.test(g)&&!/^(yes|no|prohibit-password|without-password|forced-commands-only)$/.test(p[0])){o.push(`${l} line ${c+1}: unsupported option "${p[0]}".`);continue}n[g]===void 0&&(n[g]=p.join(" "),s[g]=l)}};return i(t),{...{port:"22",permitrootlogin:"prohibit-password",passwordauthentication:"yes",pubkeyauthentication:"yes",maxauthtries:"6",x11forwarding:"no",permitemptypasswords:"no",logingracetime:"120",clientaliveinterval:"0",allowtcpforwarding:"yes",strictmodes:"yes",authorizedkeysfile:".ssh/authorized_keys .ssh/authorized_keys2",kbdinteractiveauthentication:"no",loglevel:"INFO"},...n,_errors:o,_src:s}}$.sshd=e=>{let[t]=I(e,"tTDf:");if(!Ye(e))return e.err(`sshd: no hostkeys available -- exiting.
`),1;let n=Xe(e.vfs);if(n._errors.length)return e.err(n._errors.join(`
`)+`
/etc/ssh/sshd_config: terminating, ${n._errors.length} bad configuration options
`),e.sh.note("sshd-test","bad"),255;t.T&&e.out(Object.keys(n).filter(s=>s[0]!=="_"&&!["subsystem","printmotd"].includes(s)).sort().map(s=>`${s} ${n[s]}
`).join("")),e.sh.note(t.T?"sshd-T":"sshd-test","ok")};var $n=(e,t)=>{let n=e.sh.net;if(t==="localhost"||t==="127.0.0.1"||t===e.vfs.sys?.host||t===n.ip)return n.self??null;let s=Object.keys(n.remote??{}).find(o=>o===t||o.split(".")[0]===t||n.dns?.[o]===t);return s?n.remote[s]:null};function ys(e,t){let n=e.vfs.tryGet(e.who.home+"/.ssh/config",{who:e.who})?.data,s={};if(!n)return s;let o=!0;for(let r of n.split(`
`)){let i=r.replace(/^\s*#.*/,"").trim();if(!i)continue;let[a,...l]=i.split(/[\s=]+/);if(a.toLowerCase()==="host"){o=l.some(d=>new RegExp("^"+d.replace(/\./g,"\\.").replace(/\*/g,".*").replace(/\?/g,".")+"$").test(t));continue}o&&(s[a.toLowerCase()]??=l.join(" "))}return s}async function bt(e,t,n={}){let[s,o]=t.includes("@")?[t.slice(0,t.lastIndexOf("@")),t.slice(t.lastIndexOf("@")+1)]:[null,t],r=ys(e,o),i=o;o=r.hostname??o,s??=n.l??r.user??e.who.name;let a=+(n.p??r.port??22),l=n.J??r.proxyjump,d=M=>n.v&&e.err("debug1: "+M+`
`),u=e.vfs,c=e.who.home,h=u.tryGet(c+"/.ssh/config");if(h&&h.mode&18)return e.err(`Bad owner or permissions on ${c}/.ssh/config
`),null;if(d("OpenSSH_9.6p1 Ubuntu-3ubuntu13.5, OpenSSL 3.0.13"),Object.keys(r).length&&d(`${c}/.ssh/config: Applying options for ${i}`),l){if(!$n(e,ys(e,l.split("@").pop()).hostname??l.split("@").pop()))return e.err(`ssh: Could not resolve hostname ${l}: Name or service not known
kex_exchange_identification: Connection closed by remote host
`),null;if(!await bt(e,l,{...n,J:void 0,p:void 0,quiet:!0}))return null}let f=$n(e,o),p=e.sh.net.dns?.[o]??(o==="localhost"?"127.0.0.1":/^\d/.test(o)?o:f?f.net?.ip??"10.20.4.60":null);if(!f)return e.err(p?`ssh: connect to host ${o} port ${a}: Connection refused
`:`ssh: Could not resolve hostname ${o}: Name or service not known
`),null;if(f.via&&!l)return e.tty&&await e.wait(900),e.err(`ssh: connect to host ${o} port ${a}: Connection timed out
`),null;let g=f.sys??f.vfs.sys,m=g?.sshd??Xe(f.vfs);if(d(`Connecting to ${o} [${p}] port ${a}.`),+m.port!==a||g&&!g.isActive("ssh.service"))return e.err(`ssh: connect to host ${o} port ${a}: Connection refused
`),null;d("Connection established.");let w=(M,U=6)=>g?.log("sshd",M,{pid:g.spid=(g.spid??42100)+7,pri:U,fac:"authpriv",unit:"ssh.service"}),y=`from ${e.sh.net.ip} port ${4e4+Math.floor(Math.random()*2e4)}`,b=c+"/.ssh/known_hosts",x=a===22?o:`[${o}]:${a}`,S=(u.tryGet(b)?.data??"").split(`
`).find(M=>M.split(" ")[0].split(",").includes(x)),E=f.hostkey??btoa("hk"+f.host).replace(/=/g,"").slice(0,22)+"aQ7",v=f.fingerprint;if(S&&!S.includes(E))return e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
Someone could be eavesdropping on you right now (man-in-the-middle attack)!
It is also possible that a host key has just been changed.
The fingerprint for the ED25519 key sent by the remote host is
${v}.
Please contact your system administrator.
Add correct host key in ${b} to get rid of this message.
Offending ED25519 key in ${b}:${u.get(b).data.split(`
`).indexOf(S)+1}
  remove with:
  ssh-keygen -f '${b}' -R '${x}'
Host key for ${x} has changed and you have requested strict checking.
Host key verification failed.
`),e.sh.note("hostkey-changed",o),null;if(!S){e.out(`The authenticity of host '${x} (${p})' can't be established.
ED25519 key fingerprint is ${v}.
This key is not known by any other names.
`);let M=await e.term.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ");if(M.trim()!=="yes"&&M.trim()!==v)return e.err(`Host key verification failed.
`),null;u.exists(ne(b))||u.mkdir(ne(b),e.who,{mode:448}),u.write(b,`${x} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${E}
`,e.who,{append:!0}),e.err(`Warning: Permanently added '${x}' (ED25519) to the list of known hosts.
`)}let A=f.users[s],L=m.allowusers?m.allowusers.split(/\s+/).some(M=>M.split("@")[0]===s||M.includes("*")&&new RegExp("^"+M.replace(/\*/g,".*")+"$").test(s)):m.allowgroups?m.allowgroups.split(/\s+/).some(M=>A?.groups?.includes(M)):!0,D=A&&A.expire!==""&&A.expire!=null&&A.expire*864e5<e.sh.now(),T=A&&L&&!D&&!(s==="root"&&m.permitrootlogin==="no");A&&!L&&w(`User ${s} ${y.replace(/ port.*/,"")} not allowed because not listed in AllowUsers`,4),D&&w(`pam_unix(sshd:account): account ${s} has expired (account expired)`,4);let F=["publickey",...m.passwordauthentication==="yes"?["password"]:[]].filter(M=>M!=="publickey"||m.pubkeyauthentication==="yes");d("Authentications that can continue: "+F.join(","));let k=M=>(w(`Accepted ${M} for ${s} ${y} ssh2`),w(`pam_unix(sshd:session): session opened for user ${s}(uid=${A.uid}) by ${s}(uid=0)`),n.quiet||e.sh.note("ssh-auth",M.split(":")[0]==="password"?"password":"publickey"),{R:f,u:s,h:i,how:M,forced:k.forced});if(F.includes("publickey")&&!n.nokeys){let M=[],U=e.sh.get("SSH_AUTH_SOCK")?e.sh.agent??[]:[];for(let O of U)M.push({k:O,label:O.comment,agent:!0});let _=n.i?[e.abs(n.i)]:r.identityfile?[ee(r.identityfile.replace(/^~/,c),c)]:["id_rsa","id_ecdsa","id_ed25519"].map(O=>`${c}/.ssh/${O}`);for(let O of _){let K=u.tryGet(O,{who:e.who});if(!K){n.i&&e.err(`Warning: Identity file ${n.i} not accessible: No such file or directory.
`);continue}if(K.mode&63){e.err(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions ${K.mode.toString(8).padStart(4,"0")} for '${O}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${O}": bad permissions
`),e.sh.note("key-open",O);continue}let V=Ft(K.data);if(!V){e.err(`Load key "${O}": error in libcrypto
`);continue}M.some(N=>N.k.blob===V.blob)||M.push({k:V,label:O})}for(let{k:O,label:K,agent:V}of M){if(d(`Offering public key: ${K} ${Pe[O.type][2]} ${await gt(O.blob)}${V?" agent":""}`),!A)continue;let N=f.vfs.tryGet(A.home+"/.ssh/authorized_keys"),j=N?.data.split(`
`).find(G=>G.includes(O.blob)&&G.trim()[0]!=="#");if(!j)continue;let W=[[A.home,f.vfs.tryGet(A.home)],[A.home+"/.ssh",f.vfs.tryGet(A.home+"/.ssh")],[A.home+"/.ssh/authorized_keys",N]].find(([,G])=>G&&(G.mode&18||G.u!==s&&G.u!=="root"));if(W&&m.strictmodes!=="no"){w(`Authentication refused: bad ownership or modes for ${W[1].t==="d"?"directory":"file"} ${W[0]}`,4);continue}if(!T)continue;if(d(`Server accepts key: ${K}`),O.lock&&!V){let G=!1;for(let B=0;B<3&&!G;B++){let z=await e.term.ask(`Enter passphrase for key '${K}': `,{secret:!0});G=btoa("salt"+z)===O.lock}if(!G)continue}let R=/(?:^|,|\s)command="([^"]*)"/.exec(j.split(O.blob)[0]);k.forced=R?.[1];let P=/from="([^"]*)"/.exec(j.split(O.blob)[0]);if(P&&!P[1].split(",").some(G=>new RegExp("^"+G.replace(/\./g,"\\.").replace(/\*/g,".*")+"$").test(e.sh.net.ip))){w(`Authentication tried for ${s} with correct key but not from a permitted host`,4),k.forced=void 0;continue}return k(`publickey: ${Pe[O.type][2]} ${await gt(O.blob)}`.replace("publickey:","publickey"))}}if(F.includes("password")&&!n.batch)for(let M=0;M<3;M++){let U=await e.term.ask(`${s}@${o}'s password: `,{secret:!0});if(T&&!A.locked&&A.password&&U===A.password&&!(s==="root"&&m.permitrootlogin!=="yes"))return k("password");w(`Failed password for ${A?"":"invalid user "}${s} ${y} ssh2`,4),M<2&&e.err(`Permission denied, please try again.
`)}else w(`Connection closed by ${A?"authenticating":"invalid"} user ${s} ${e.sh.net.ip} [preauth]`,4);return e.err(`${s}@${o}: Permission denied (${F.join(",")||"none"}).
`),e.sh.note("ssh-denied",F.join(",")),null}var vs=(e,t)=>{let n=e.sh.users,s=e.sh.net;e.sh.pushFrame("ssh",()=>{e.sh.vfs=t.R.vfs,e.sh.host=t.R.host,e.sh.procs=t.R.procs??e.sh.procs,e.sh.users=t.R.users._groups?t.R.users:{...n,...t.R.users},t.R.net&&(e.sh.net=t.R.net),e.sh.login(t.u)}),Object.assign(e.sh.frames.at(-1),{users:n,net:s,label:t.h,sudoUntil:e.sh.sudoUntil}),e.sh.sudoUntil=0};$.ssh=async e=>{let[t,n]=I(e,"p:i:vNfTtJ:L:D:R:l:o:AXqC",{},{stopAtFirst:!0});if(!n[0])throw new H("usage: ssh [-fNv] [-i identity_file] [-J destination] [-L address] [-p port] destination [command [argument ...]]",255);/BatchMode=yes/.test(t.o??"")&&(t.batch=!0),/PubkeyAuthentication=no/.test(t.o??"")&&(t.nokeys=!0),/PreferredAuthentications=password/.test(t.o??"")&&(t.nokeys=!0);let s=await bt(e,n[0],t);if(!s)return 255;let o=[];if(t.L){let i=/^(?:([\w.]+):)?(\d+):([^:]+):(\d+)$/.exec(t.L);if(!i)return e.err(`Bad local forwarding specification '${t.L}'
`),255;let a=e.sh.net,l=+i[2];if(a.listen.some(d=>d.port===l)){if(e.err(`bind [127.0.0.1]:${l}: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: ${l}
Could not request local forwarding.
`),t.N)return 255}else{let d={proto:"tcp",addr:"127.0.0.1",port:l,name:"ssh",pid:e.sh.procs.next++};a.listen.push(d),(a.fwd??={})[l]={R:s.R,host:i[3],port:+i[4]},o.push(()=>{a.listen=a.listen.filter(u=>u!==d),delete a.fwd[l]}),e.sh.note("tunnel",t.L)}}if(t.D&&e.sh.note("tunnel","-D "+t.D),t.f&&(t.N||n.length>1))return 0;if(t.N)try{for(;;)await e.wait(400)}finally{o.forEach(i=>i())}let r=s.forced??n.slice(1).join(" ");if(r){vs(e,s);let i=e.sh.frames.at(-1);try{return s.forced&&e.sh.note("ssh-forced",s.forced),await e.sh.exec(Be(r),{...e.io,tty:!!t.t})}finally{e.sh.popFrame(),o.forEach(a=>a()),e.sh.note("ssh-ran",s.h)}}vs(e,s),e.sh.frames.at(-1).undo=o,e.out(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

${s.R.vfs.tryGet("/etc/motd")?.data,""}Last login: Tue Nov 17 18:02:11 2026 from 10.20.4.8
`),e.sh.note("ssh",s.h)};$.scp=async e=>{let[t,n]=I(e,"rP:i:qpJ:");if(n.length<2)throw new H("usage: scp [-r] [-i identity_file] [-P port] source ... target");let s=/^([^/:]+):(.*)$/,o=n.at(-1),r=s.exec(o),i=n.slice(0,-1),a=s.exec(i[0]);if(!a==!r)return e.err(`scp: one side must be remote, like user@host:/path
`),1;let l=await bt(e,(a??r)[1],{i:t.i,p:t.P,J:t.J});if(!l)return 255;let d=Sn(l.R,l.u),u=h=>ee((h||".").replace(/^~\/?/,""),d.home),c=0;for(let h of i){let f=a?{v:l.R.vfs,w:d,p:u(s.exec(h)?.[2]??h)}:{v:e.vfs,w:e.who,p:e.abs(h)},p=a?{v:e.vfs,w:e.who,p:e.abs(o)}:{v:l.R.vfs,w:d,p:u(r[2])};try{let g=f.v.get(f.p,{who:f.w});if(g.t==="d"){if(!t.r){e.err(`scp: local "${h}" is not a regular file
`),c=1;continue}let w=p.p;p.v.exists(w)&&(w=ee(J(f.p),w));for(let y of f.v.descend(f.p,f.w)){let b=w+y.path.slice(f.p.length);y.node.t==="d"?p.v.mkdir(b,p.w,{parents:!0}):y.node.t==="f"&&(p.v.write(b,f.v.read(y.path,f.w),p.w,{bin:y.node.bin}),e.out(`${be(J(b),45)} 100% ${Ve(f.v.size(y.node),6)}     1.1MB/s   00:00    
`))}a?e.sh.note("wrote",w):e.sh.note("scp-up",w);continue}f.v.read(f.p,f.w);let m=p.p;p.v.tryGet(m)?.t==="d"&&(m=ee(J(f.p),m)),p.v.write(m,g.data,p.w,{bin:g.bin}),a?e.sh.note("wrote",m):e.sh.note("scp-up",m),e.out(`${be(J(f.p),45)} 100% ${Ve(f.v.size(g),6)}     1.1MB/s   00:00    
`)}catch(g){if(!(g instanceof ge))throw g;e.err(`scp: ${s.exec(h)?.[2]??h}: ${g.message}
`),c=1}}return c};$["ssh-keygen"]=async e=>{let[t,n]=I(e,"t:b:C:f:N:lyR:pqE:F:"),s=e.who.home+"/.ssh";if(t.R){let f=t.f?e.abs(t.f):s+"/known_hosts",p=e.vfs.tryGet(f),g=p?.data.split(`
`)??[];return g.some(m=>m.split(" ")[0].split(",").includes(t.R))?(e.vfs.write(f+".old",p.data,e.who),e.vfs.write(f,g.filter(m=>!m.split(" ")[0].split(",").includes(t.R)).join(`
`),e.who),e.out(`# Host ${t.R} found: line ${g.findIndex(m=>m.startsWith(t.R))+1}
${f} updated.
Original contents retained as ${f}.old
`),e.sh.note("hostkey-removed",t.R),0):(e.err(`Host ${t.R} not found in ${f}
`),1)}if(t.F){let f=(e.vfs.tryGet(s+"/known_hosts")?.data??"").split(`
`).filter(p=>p.split(" ")[0].split(",").includes(t.F));return e.out(f.map(p=>`# Host ${t.F} found
${p}
`).join("")),+!f.length}if(t.l){let f=e.abs(t.f??s+"/id_ed25519.pub");if(!e.vfs.exists(f))return e.err(`ssh-keygen: ${t.f??f}: No such file or directory
`),255;e.vfs.exists(f+".pub")&&(f+=".pub");for(let p of e.vfs.read(f,e.who).split(`
`).filter(g=>g.trim()&&g[0]!=="#")){let g=/(ssh-\w+|ecdsa-\S+)\s+(\S+)\s*(.*)$/.exec(p);if(!g)continue;let m=Object.values(Pe).find(w=>w[0]===g[1]);e.out(`${m?.[3]??256} ${await gt(g[2])} ${g[3]||"no comment"} (${m?.[2]??"ED25519"})
`)}return e.sh.note("key-listed",f),0}if(t.y){let f=Ft(e.vfs.read(e.abs(t.f??s+"/id_ed25519"),e.who));return f?(e.out(`${Pe[f.type][0]} ${f.blob} ${f.comment}
`),0):(e.err(`Load key: invalid format
`),255)}let o=async()=>{for(;;){let f=await e.term.ask("Enter passphrase (empty for no passphrase): ",{secret:!0});if(f&&f.length<5){e.err(`Saving key failed: passphrase is too short (minimum five characters)
`);continue}if(f===await e.term.ask("Enter same passphrase again: ",{secret:!0}))return f;e.err(`Passphrases do not match.  Try again.
`)}};if(t.p){let f=e.abs(t.f??s+"/id_ed25519"),p=Ft(e.vfs.read(f,e.who));if(!p)return e.err(`Failed to load key: invalid format
`),255;if(p.lock&&btoa("salt"+await e.term.ask("Enter old passphrase: ",{secret:!0}))!==p.lock)return e.err(`Failed to load key: incorrect passphrase supplied to decrypt private key
`),255;let g=t.N??await o();p.lock=g?btoa("salt"+g):null;let m=btoa(JSON.stringify(p));return e.vfs.write(f,`-----BEGIN OPENSSH PRIVATE KEY-----
${m.match(/.{1,70}/g).join(`
`)}
-----END OPENSSH PRIVATE KEY-----
`,e.who),e.out(`Your identification has been saved with the new passphrase.
`),e.sh.note("key-passphrase",g?"set":"none"),0}let r=t.t??"ed25519";if(!Pe[r])return e.err(`unknown key type ${r}
`),255;let i=Pe[r],a=r==="rsa"?+(t.b??3072):i[3];if(r==="rsa"&&a<1024)return e.err(`Invalid RSA key length: minimum is 1024 bits
`),255;t.q||e.out(`Generating public/private ${r} key pair.
`);let l=t.f;if(l||(l=(await e.term.ask(`Enter file in which to save the key (${s}/${i[1]}): `)).trim()||`${s}/${i[1]}`),l=e.abs(l.replace(/^~/,e.who.home)),e.vfs.exists(l)&&(e.out(`${l} already exists.
`),!/^y/i.test(await e.term.ask("Overwrite (y/n)? "))))return 1;if(!e.vfs.exists(ne(l))){if(ne(l)!==s)return e.err(`Saving key "${l}" failed: No such file or directory
`),1;e.vfs.mkdir(s,e.who,{mode:448}),e.out(`Created directory '${s}'.
`)}let d=t.N??await o(),u=To(r,t.C??`${e.who.name}@${e.sh.host}`,d);e.vfs.write(l,u.priv,e.who,{mode:384}),e.vfs.write(l+".pub",u.pub,e.who,{mode:420});let c=await gt(u.pub.split(" ")[1]),h=()=>{let f=Array.from({length:9},()=>Array(17).fill(" ")),p=8,g=4;for(let m of c.slice(7)){let w=m.charCodeAt(0);for(let y of[w&3,w>>2&3]){p=Math.max(0,Math.min(16,p+(y&1?1:-1))),g=Math.max(0,Math.min(8,g+(y&2?1:-1)));let b=" .o+=*BOX@%&#/^".indexOf(f[g][p]);f[g][p]=" .o+=*BOX@%&#/^"[Math.min(14,b+1)]}}return f[4][8]="S",f[g][p]="E",`+--[${`${i[2]} ${a}`}]--+
`.replace(/^\+--(.*)--\+$/m,(m,w)=>"+"+w.padStart(9+Math.ceil(w.length/2),"-").padEnd(17,"-")+"+")+f.map(m=>`|${m.join("")}|
`).join("")+`+----[SHA256]-----+
`};t.q||e.out(`Your identification has been saved in ${l}
Your public key has been saved in ${l}.pub
The key fingerprint is:
${c} ${u.pub.trim().split(" ")[2]}
The key's randomart image is:
${h()}`),e.sh.note("keygen",r),d&&e.sh.note("key-passphrase","set")};$["ssh-copy-id"]=async e=>{let[t,n]=I(e,"i:p:f"),s=n[0];if(!s)throw new H("Usage: /usr/bin/ssh-copy-id [-i [identity_file]] [-p port] [user@]hostname");let o=t.i?e.abs(t.i):["id_ed25519","id_rsa","id_ecdsa"].map(c=>`${e.who.home}/.ssh/${c}.pub`).find(c=>e.vfs.exists(c));if(o&&!o.endsWith(".pub")&&(o+=".pub"),!o||!e.vfs.exists(o))return e.err(`/usr/bin/ssh-copy-id: ERROR: No identities found
`),1;let r=e.vfs.read(o,e.who);e.err(`/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "${o}"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
`);let i=await bt(e,s,{p:t.p});if(!i)return 1;let a=Sn(i.R,i.u),l=i.R.vfs,d=a.home+"/.ssh/authorized_keys";if(l.tryGet(d)?.data.includes(r.split(" ")[1]))return e.err(`
/usr/bin/ssh-copy-id: WARNING: All keys were skipped because they already exist on the remote system.
`),0;l.exists(a.home+"/.ssh")||l.put(a.home+"/.ssh",{type:"d",owner:i.u,group:a.group,mode:448,mtime:e.sh.now()});let u=l.tryGet(d);u?u.data+=(u.data.endsWith(`
`)||!u.data?"":`
`)+r:l.put(d,{data:r,owner:i.u,group:a.group,mode:384,mtime:e.sh.now()}),e.out(`
Number of key(s) added: 1

Now try logging into the machine, with:   "ssh '${s}'"
and check to make sure that only the key(s) you wanted were added.

`),e.sh.note("copy-id",i.h)};$["ssh-agent"]=e=>{e.out(`SSH_AUTH_SOCK=/tmp/ssh-XXXXXXq1Tb7c/agent.4182; export SSH_AUTH_SOCK;
SSH_AGENT_PID=4183; export SSH_AGENT_PID;
echo Agent pid 4183;
`),e.sh.agent??=[],e.sh.note("agent")};$["ssh-add"]=async e=>{let[t,n]=I(e,"lLDdt:");if(!e.sh.get("SSH_AUTH_SOCK"))return e.err(`Could not open a connection to your authentication agent.
`),2;let s=e.sh.agent??=[];if(t.D)return s.length=0,e.err(`All identities removed.
`),0;if(t.l||t.L){if(!s.length)return e.out(`The agent has no identities.
`),1;for(let r of s)e.out(t.L?`${Pe[r.type][0]} ${r.blob} ${r.comment}
`:`${Pe[r.type][3]} ${await gt(r.blob)} ${r.comment} (${Pe[r.type][2]})
`);return 0}let o=n.length?n.map(r=>e.abs(r)):["id_rsa","id_ed25519"].map(r=>`${e.who.home}/.ssh/${r}`).filter(r=>e.vfs.exists(r));for(let r of o){let i=e.vfs.get(r,{who:e.who});if(i.mode&63)return e.err(`Permissions ${i.mode.toString(8).padStart(4,"0")} for '${r}' are too open.
`),1;let a=Ft(e.vfs.read(r,e.who));if(!a)return e.err(`Error loading key "${r}": invalid format
`),1;if(a.lock){let l=await e.term.ask(`Enter passphrase for ${r}: `,{secret:!0});for(;btoa("salt"+l)!==a.lock;){if(!l)return 1;l=await e.term.ask("Bad passphrase, try again: ",{secret:!0})}}s.some(l=>l.blob===a.blob)||s.push(a),e.err(`Identity added: ${r} (${a.comment})
`),e.sh.note("agent-key",a.comment)}};$["ssh-keyscan"]=e=>{let[,t]=I(e,"t:p:H");for(let n of t){let s=$n(e,n);s&&(e.err(`# ${n}:22 SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`${n} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${s.hostkey??btoa("hk"+s.host).replace(/=/g,"").slice(0,22)+"aQ7"}
`))}};$.rsync=async e=>{let[t,n]=I(e,"avznrlptgoDhPe:q",{archive:"a",verbose:"v",compress:"z","dry-run":"n",delete:"X",progress:"P","exclude:":"E",stats:"S","human-readable":"h","rsh:":"e",recursive:"r","link-dest:":"K"});if(n.length<2)throw new H(`rsync  version 3.2.7  protocol version 31
Usage: rsync [OPTION]... SRC [SRC]... DEST
  or   rsync [OPTION]... SRC [SRC]... [USER@]HOST:DEST`);let s=/^([^/:]+):(.*)$/,o=n.at(-1),r=s.exec(o),i=s.exec(n[0]);if(i&&r)return e.err(`The source and destination cannot both be remote.
`),1;let a=null;if(i||r){let S=(t.e??"").split(/\s+/),E=v=>{let A=S.indexOf(v);return A>0?S[A+1]:void 0};if(a=await bt(e,(i??r)[1],{i:E("-i"),p:E("-p")}),!a)return e.err(`rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(232) [sender=3.2.7]
`),255}let l={v:e.vfs,w:e.who,p:S=>e.abs(S)},d=a&&{v:a.R.vfs,w:Sn(a.R,a.u),p:S=>ee((S||".").replace(/^~\/?/,""),a.R.users[a.u].home)},u=i?d:l,c=r?d:l,h=[].concat(t.E??[]).map(S=>new RegExp("(^|/)"+S.replace(/\/$/,"").replace(/\./g,"\\.").replace(/\*/g,"[^/]*")+"(/|$)")),f=[],p=[],g=0,m=0,w=0,y=0,b=c.p(r?r[2]:o),x=new Set;if(!t.r&&!t.a)for(let S of n.slice(0,-1)){let E=u.p(i?s.exec(S)[2]:S);if(u.v.tryGet(E)?.t==="d")return e.out(`skipping directory ${S}
`),0}try{if(!c.v.exists(b)&&!t.n){if(!c.v.exists(ne(b)))return e.err(`rsync: [Receiver] mkdir "${b}" failed: No such file or directory (2)
rsync error: error in file IO (code 11) at main.c(791) [Receiver=3.2.7]
`),11;c.v.mkdir(b,c.w),f.push(`created directory ${b}`)}for(let S of n.slice(0,-1)){let E=i?s.exec(S)[2]:S,v=u.p(E),A=u.v.get(v,{who:u.w}),L=A.t==="d"&&!/\/$/.test(E)?b+"/"+J(v):A.t==="d"?b:b+"/"+J(v);for(let D of[...u.v.descend(v,u.w)]){let T=D.path.slice(v.length).replace(/^\//,""),F=(L===b?"":J(v)+(T?"/":""))+T;if(h.some(_=>_.test(F)))continue;let k=L+(T?"/"+T:"");x.add(k);let M=c.v.tryGet(k,{follow:!1});if(D.node.t==="d"){if(!M&&(f.push((F||".")+"/"),!t.n&&(c.v.mkdir(k,c.w,{parents:!0,mode:D.node.mode}),t.a&&c.w.name==="root"))){let _=c.v.get(k);_.u=D.node.u,_.g=D.node.g}continue}if(w+=u.v.size(D.node),D.node.t==="l"){M||(f.push(`${F} -> ${D.node.target}`),t.n||c.v.link(D.node.target,k,c.w));continue}if(M&&M.data===D.node.data&&(!t.a||Math.abs(M.m-D.node.m)<1e3))continue;if(t.K&&!M){let _=c.v.tryGet(ee([].concat(t.K)[0],b)+k.slice(b.length));if(_&&_.t==="f"&&_.data===D.node.data&&Math.abs(_.m-D.node.m)<1e3){t.n||c.v.link(ee([].concat(t.K)[0],b)+k.slice(b.length),k,c.w,{hard:!0}),g++;continue}}let U;try{U=u.v.read(D.path,u.w)}catch{e.err(`rsync: [sender] send_files failed to open "${D.path}": Permission denied (13)
`),y=23;continue}if(f.push(F),m+=u.v.size(D.node),!t.n){let _=c.v.write(k,U,c.w,{bin:D.node.bin,m:t.a?D.node.m:void 0});t.a&&(_.mode=D.node.mode,c.w.name==="root"&&(_.u=D.node.u,_.g=D.node.g))}}}if(t.X){let S=E=>{for(let[v,A]of[...c.v.tryGet(E)?.c??[]]){let L=E+"/"+v;if(x.has(L)){A.t==="d"&&S(L);continue}h.some(D=>D.test(L.slice(b.length+1)))||(p.push(`deleting ${L.slice(b.length+1)}${A.t==="d"?"/":""}`),t.n||c.v.remove(L,c.w,{recursive:!0}))}};for(let E of n.slice(0,-1)){let v=i?s.exec(E)[2]:E;S(/\/$/.test(v)?b:b+"/"+J(u.p(v)))}}}catch(S){if(!(S instanceof ge))throw S;return e.err(`rsync: ${S.path?`[Receiver] "${S.path}" `:""}failed: ${S.message} (13)
rsync error: some files/attrs were not transferred (see previous errors) (code 23) at main.c(1338) [sender=3.2.7]
`),23}return(t.v||t.n)&&e.out(`sending incremental file list
${[...p,...f].map(S=>S+`
`).join("")}
sent ${(m+412).toLocaleString("en")} bytes  received ${38+f.length*19} bytes  ${((m+900)/1.5).toFixed(2)} bytes/sec
total size is ${w.toLocaleString("en")}  speedup is ${(w/(m+450)).toFixed(2)}${t.n?" (DRY RUN)":""}
`),g&&e.sh.note("rsync-linked",g),e.sh.note("rsync",`${t.n?"dry ":""}${t.X?"delete ":""}${o}`),y};var Ao=1048576,je=e=>e.vfs.sys,ks=e=>e.disks.flatMap(t=>(t.fs||!t.parts.length?[t]:[]).concat(t.parts)),Ze=(e,t)=>{let n=t.replace(/^\/dev\//,""),s=(e.lvm?.lv??[]).find(o=>`${o.vg}/${o.name}`===n||`mapper/${o.vg}-${o.name}`===n||/^UUID=/.test(t)&&o.uuid&&o.uuid===t.slice(5).replace(/"/g,""));return s?(s.id=`${s.vg}/${s.name}`,s):ks(e).find(o=>o.name===n||/^UUID=/.test(t)&&o.uuid===t.slice(5).replace(/"/g,"")||/^LABEL=/.test(t)&&o.label===t.slice(6))??e.disks.find(o=>o.name===n)},xs=e=>e.id??e.name,zt=e=>e.vg?`mapper/${e.vg}-${e.name}`:e.name,mt=(e,t)=>e.mounts.filter(n=>n.dev===xs(t)).map(n=>n.at),Gt=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((o,r)=>{n[r]=Math.max(n[r]??0,String(o).length)})),e.map(s=>s.map((o,r)=>t.includes(r)?Ve(o,n[r]):r===s.length-1?o:be(o,n[r])).join(" ")+`
`).join("")},kn=e=>[["tmpfs","tmpfs",400128,1132,"/run"],...e.mounts.filter(t=>t.at==="/").map(t=>$s(e,t)),["tmpfs","tmpfs",2000640,0,"/dev/shm"],...e.mounts.filter(t=>t.at!=="/").map(t=>$s(e,t))],$s=(e,t)=>{let n=Ze(e,t.dev),s=n.fskb??n.kb;return["/dev/"+zt(n),n.fs,s,Math.min(s,(n.used??0)+e.usage(t.at)),t.at]};$.df=e=>{let[t,n]=I(e,"hTiamx:",{"human-readable":"h",inodes:"i"}),s=je(e),o=kn(s).filter(i=>i[1]!==t.x);if(n.length&&(o=n.flatMap(i=>{let a=e.abs(i);return e.vfs.exists(a)?[kn(s).filter(l=>a===l[4]||a.startsWith(l[4]==="/"?"/":l[4]+"/")).sort((l,d)=>d[4].length-l[4].length)[0]]:(e.err(`df: ${i}: No such file or directory
`),[])})),!o.length)return 1;let r=i=>t.h?ce(i*1024):i;if(t.i)return e.out(Gt([["Filesystem","Inodes","IUsed","IFree","IUse%","Mounted on"],...o.map(([i,,a,l,d])=>{let u=Math.round(a/16),c=s.inodes?.[d]??Math.round(l/a*u*.12);return[i,u,c,u-c,Math.ceil(c/u*100)+"%",d]})],[1,2,3,4])),e.sh.note("df-i"),0;e.out(Gt([["Filesystem",...t.T?["Type"]:[],t.h?"Size":"1K-blocks","Used",t.h?"Avail":"Available","Use%","Mounted on"],...o.map(([i,a,l,d,u])=>[i,...t.T?[a]:[],r(l),r(d),r(l-d),Math.ceil(d/l*100)+"%",u])],t.T?[2,3,4,5]:[1,2,3,4]))};$.lsblk=e=>{let[t]=I(e,"fpao:",{fs:"f"}),n=je(e),s=[];for(let i of n.disks){s.push([i,"disk",""]);let a=(l,d)=>{let u=n.lvm?.pv.find(h=>h.dev===l.name)?.vg,c=(n.lvm?.lv??[]).filter(h=>h.vg===u&&u);c.forEach((h,f)=>s.push([{...h,id:`${h.vg}/${h.name}`,name:`${h.vg}-${h.name}`},"lvm",d+(f===c.length-1?"└─":"├─")]))};i.parts.length||a(i,""),i.parts.forEach((l,d)=>{s.push([l,"part",d===i.parts.length-1?"└─":"├─"]),a(l,d===i.parts.length-1?"  ":"│ ")})}if(t.f)return e.out(`${be("NAME",7)} FSTYPE FSVER LABEL     ${be("UUID",38)} FSAVAIL FSUSE% MOUNTPOINTS
`+s.map(([a,,l])=>{let d=mt(n,a)[0],u=d&&kn(n).find(c=>c[4]===d);return`${be(l+a.name,7)} ${be(a.fs??"",6)} ${be(a.fs==="ext4"?"1.0":"",5)} ${be(a.label??"",9)} ${be(a.uuid??"",38)} ${Ve(u?ce((u[2]-u[3])*1024):"",7)} ${Ve(u?Math.ceil(u[3]/u[2]*100)+"%":"",6)} ${d??""}`.trimEnd()+`
`}).join("")),e.sh.note("lsblk-f"),0;let o=252,r=0;e.out(`NAME    MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
`+s.map(([i,a,l])=>{a==="disk"&&(r=0);let d=Math.max(7,...s.map(([u,,c])=>(c+u.name).length));return a==="lvm"?`${be(l+i.name,d)} 253:${be((n.lvm?.lv??[]).findIndex(u=>u.name===i.name.split("-").pop()),4)} 0 ${Ve(i.size.toUpperCase().replace(".00",""),5)}  0 lvm  ${mt(n,i)[0]??""}
`:`${be(l+i.name,d)} ${o}:${be(a==="disk"?n.disks.indexOf(i)*16:n.disks.findIndex(u=>u.parts.includes(i))*16+ +/\d+$/.exec(i.name)[0]+0*r++,4)} 0 ${Ve(i.size,5)}  0 ${a} ${mt(n,i)[0]??""}
`}).join(""))};$.blkid=e=>{let t=je(e),n=e.args.find(s=>s[0]!=="-");if(!Ye(e)&&!n)return 2;for(let s of[...ks(t),...t.lvm?.lv??[]].filter(o=>o.fs&&(!n||"/dev/"+o.name===n||`/dev/${o.vg}/${o.name}`===n||"/dev/"+zt(o)===n)))e.out(`/dev/${zt(s)}: ${s.label?`LABEL="${s.label}" `:""}UUID="${s.uuid}" BLOCK_SIZE="4096" TYPE="${s.fs}"
`);e.sh.note("blkid")};var Co=()=>[8,4,4,4,12].map(e=>Array.from({length:e},()=>"0123456789abcdef"[Math.floor(Math.random()*16)]).join("")).join("-"),Mn=e=>t=>{let[n,s]=I(t,"L:Fqm:t:",{label:"L"}),o=je(t);if(!s[0])throw new H(`Usage: ${t.name} [-L volume-label] device`);if(!Ye(t))return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]}: Permission denied while trying to determine filesystem size
`),1;let r=Ze(o,s[0]);if(!r)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
The file ${s[0]} does not exist and no size was specified.
`),1;if(mt(o,r).length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
${s[0]} is mounted; will not make a filesystem here!
`),1;if(r.parts?.length)return t.err(`mke2fs 1.47.0 (5-Feb-2023)
Found a dos partition table in ${s[0]}
This device has partitions: ${r.parts.map(i=>i.name).join(", ")}. Use one of them.
`),1;Object.assign(r,{fs:n.t??e,uuid:Co(),label:n.L,used:28,tree:new Map([["lost+found",t.vfs.node("d",{mode:448})]])}),t.out(`mke2fs 1.47.0 (5-Feb-2023)
Discarding device blocks: done
Creating filesystem with ${Math.round(r.kb/4)} 4k blocks and ${Math.round(r.kb/16)} inodes
Filesystem UUID: ${r.uuid}

Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done
`),r.vg&&(r.fskb=r.kb),t.sh.note("mkfs",r.name)};$["mkfs.ext4"]=Mn("ext4");$.mkfs=e=>Mn("ext4")(e);$["mkfs.xfs"]=Mn("xfs");$.fdisk=async e=>{let[t,n]=I(e,"l"),s=je(e);if(!Ye(e))return e.err(`fdisk: cannot open ${n[0]??"/dev/vda"}: Permission denied
`),1;let o=c=>`Disk /dev/${c.name}: ${c.size.replace(/([GM])$/," $1iB")}, ${c.kb*1024} bytes, ${c.kb*2} sectors
Units: sectors of 1 * 512 = 512 bytes
Disklabel type: ${c.parts.length?"gpt":"none"}
${c.parts.length?`
Device      Size Type
${c.parts.map(h=>`/dev/${be(h.name,6)} ${Ve(h.size,5)} Linux filesystem
`).join("")}`:""}
`;if(t.l)return e.out(s.disks.filter(c=>!n[0]||"/dev/"+c.name===n[0]).map(o).join(`
`)),e.sh.note("fdisk-l"),0;let r=s.disks.find(c=>"/dev/"+c.name===n[0]);if(!r)return e.err(`fdisk: cannot open ${n[0]??""}: No such file or directory
`),1;e.out(`
Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.

`);let i=r.parts.map(c=>({...c})),a=!1,l=e.stdin?e.stdin.split(`
`):null,d=async c=>l?(e.out(c+`
`),l.length?l.shift():"q"):e.term.ask(c),u=()=>r.kb-i.reduce((c,h)=>c+h.kb,0);for(;;){let c=(await d(`
Command (m for help): `)).trim();if(c==="m")e.out(`
Help:
   g   create a new empty GPT partition table
   n   add a new partition
   d   delete a partition
   p   print the partition table
   w   write table to disk and exit
   q   quit without saving changes
`);else if(c==="p")e.out(o({...r,parts:i}));else{if(c==="q")return 0;if(c==="g")i=[],a=!0,e.out(`Created a new GPT disklabel (GUID: 6A1F1B52-0C1D).
`);else if(c==="n"){if(u()<1024){e.out(`No free sectors available.
`);continue}let h=i.length+1,f=(await d(`Partition number (${h}-128, default ${h}): `)).trim()||h;await d("First sector (2048-, default 2048): ");let p=(await d("Last sector, +/-sectors or +/-size{K,M,G,T,P} (default: the rest of the disk): ")).trim(),g=/^\+(\d+)([MG])$/.exec(p),m=g?g[1]*{M:1024,G:Ao}[g[2]]:u();if(m>u()){e.out(`Value out of range.
`);continue}i.push({name:r.name+f,size:ce(m*1024),kb:m,parts:void 0}),a=!0,e.out(`
Created a new partition ${f} of type 'Linux filesystem' and of size ${ce(m*1024).replace(/([GM])$/," $1iB")}.
`)}else if(c==="d"){let h=i.pop();a=!0,e.out(h?`Partition ${/\d+$/.exec(h.name)[0]} has been deleted.
`:`No partition is defined yet!
`)}else if(c==="w"){if(r.parts.some(h=>mt(s,h).length)&&a)return e.err(`fdisk: this disk is in use, so nothing was written.
`),1;r.parts=i,delete r.fs;for(let h of i)e.vfs.put("/dev/"+h.name,{data:"",mode:432,group:"disk"});return e.out(`The partition table has been altered.
Calling ioctl() to re-read partition table.
Syncing disks.
`),e.sh.note("partitioned",r.name),0}else e.out(`${c}: unknown command
`)}}};function wt(e,t,n,s){let o=Ze(t,n);if(!o)return`mount: ${s}: special device ${n} does not exist.`;let r=e.tryGet(s);return!r||r.t!=="d"?`mount: ${s}: mount point does not exist.`:o.fs?t.mounts.some(i=>i.at===s)?`mount: ${s}: /dev/${o.name} already mounted on ${s}.`:(t.mounts.push({dev:xs(o),at:s,hide:{c:r.c,mode:r.mode,u:r.u,g:r.g}}),r.c=o.tree??=new Map,Object.assign(r,o.meta??{mode:493,u:"root",g:"root"}),e.changed("meta",s),null):`mount: ${s}: wrong fs type, bad option, bad superblock on /dev/${o.name}, missing codepage or helper program, or other error.`}var xn=e=>e.get("/etc/fstab").data.split(`
`).map((t,n)=>[t.replace(/#.*/,"").trim(),n+1]).filter(([t])=>t).map(([t,n])=>{let[s,o,r,i,a,l]=t.split(/\s+/);return{dev:s,at:o,fs:r,opt:i,d:a,p:l,i:n}});$.mount=e=>{let[t,n]=I(e,"at:o:vl",{all:"a"}),s=je(e);if(!n.length&&!t.a)return e.out(`proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
`+s.mounts.map(a=>`/dev/${zt(Ze(s,a.dev))} on ${a.at} type ${Ze(s,a.dev).fs} (${a.ro?"ro":"rw"},relatime)
`).join("")),0;if(!Ye(e))return e.err(`mount: ${n[1]??n[0]??""}: must be superuser to use mount.
`),32;if(/remount/.test(t.o??"")){let a=s.mounts.find(l=>l.at===e.abs(n.at(-1)??""));return a?(a.ro=/\bro\b/.test(t.o),e.sh.note("remount",(a.ro?"ro ":"rw ")+a.at),0):(e.err(`mount: ${n.at(-1)}: mount point not mounted or bad option.
`),32)}if(t.a){let a=0;for(let l of xn(e.vfs)){if(/noauto/.test(l.opt)||l.fs==="swap"||l.at==="none"||s.mounts.some(u=>u.at===l.at))continue;let d=l.fs?wt(e.vfs,s,l.dev,l.at):`mount: /etc/fstab: parse error at line ${l.i} -- ignored`;d&&(e.err((/special device/.test(d)?`mount: ${l.at}: can't find ${l.dev}.`:d)+`
`),a=32)}return e.sh.note("mount-a",a),a}let[o,r]=n;if(!r){let a=xn(e.vfs).find(l=>l.at===e.abs(o)||l.dev===o);if(!a)return e.err(`mount: ${o}: can't find in /etc/fstab.
`),1;o=a.dev,r=a.at}let i=wt(e.vfs,s,o,e.abs(r));if(i)return e.err(i+`
`),32;e.sh.note("mounted",e.abs(r))};$.umount=e=>{let t=je(e),[n,s]=I(e,"lf");if(!s[0])throw new H("Usage: umount [-l] source | directory");if(!Ye(e))return e.err(`umount: ${s[0]}: must be superuser to unmount.
`),32;let o=s[0],r=t.mounts.find(d=>d.at===e.abs(o)||"/dev/"+d.dev===o);if(!r)return e.err(`umount: ${o}: not mounted.
`),32;let i=t.open.some(d=>(d.path===r.at||d.path.startsWith(r.at+"/"))&&!d.dead&&(d.pid?e.sh.procs.get(d.pid):t.isActive((d.unit??"")+".service")));if(r.at==="/"||!n.l&&i||!n.l&&[e.sh.cwd,...e.sh.frames.map(d=>d.cwd)].some(d=>d===r.at||d.startsWith(r.at+"/")))return e.err(`umount: ${r.at}: target is busy.
`),32;let a=e.vfs.get(r.at),l=Ze(t,r.dev);l.tree=a.c,l.meta={mode:a.mode,u:a.u,g:a.g},Object.assign(a,r.hide??{c:new Map}),t.mounts=t.mounts.filter(d=>d!==r),e.sh.note("unmounted",r.at)};$.findmnt=e=>{let t=je(e);if(e.args.includes("--verify")){let o=0;for(let r of xn(e.vfs)){let i=[];r.fs?(!Ze(t,r.dev)&&!/^(tmpfs|none|proc|\/swap)/.test(r.dev)&&i.push(`[E] unreachable on boot required source: ${r.dev}`),r.at!=="none"&&!e.vfs.exists(r.at)&&i.push("[E] unreachable on boot required target: No such file or directory")):i.push("[E] parse error: not enough fields"),i.length&&(o+=i.length,e.out(`${r.at??r.dev}
   ${i.join(`
   `)}
`))}return e.out(o?`
0 parse errors, ${o} error${o>1?"s":""}, 0 warnings
`:`Success, no errors or warnings detected
`),e.sh.note("fstab-checked",o),+!!o}let n=e.args.find(o=>o[0]!=="-"),s=t.mounts.filter(o=>!n||o.at===e.abs(n)||"/dev/"+o.dev===n);if(!s.length)return 1;e.out(Gt([["TARGET","SOURCE","FSTYPE","OPTIONS"],...s.map(o=>[o.at,"/dev/"+o.dev,Ze(t,o.dev).fs,"rw,relatime"])]))};$.swapon=e=>{(e.args.includes("--show")||!e.args.length)&&e.out(`NAME      TYPE SIZE USED PRIO
/swap.img file   2G   0B   -2
`)};$.truncate=e=>{let[t,n]=I(e,"s:c",{"size:":"s"});if(t.s===void 0)throw new H(`truncate: you must specify either '--size' or '--reference'
Try 'truncate --help' for more information.`);let s=/^(\d+)([KMG]?)$/.exec(t.s);if(!s)return e.err(`truncate: Invalid number: '${t.s}'
`),1;let o=s[1]*{"":1,K:1024,M:1048576,G:1073741824}[s[2]];for(let r of n){let i=e.abs(r);e.vfs.tryGet(i,{who:e.who})||e.vfs.write(i,"",e.who);let a=e.vfs.get(i,{who:e.who});if(!e.vfs.can(a,"w",e.who))throw new ge("EACCES",i);o<4e6?(a.data=a.data.slice(0,o).padEnd(o,"\0"),delete a.fake):a.fake=o,a.m=e.sh.now(),e.vfs.changed("write",i),e.sh.note("truncated",i)}};$.lsof=e=>{let t=je(e),n=e.args.join(" "),s=[],o=(r,i,a,l,d,u,c,h)=>s.push([r.slice(0,9),i,a,l,d,u,c,h]);if(/-i/.test(n)){let r=+/:(\d+)/.exec(n)?.[1];for(let i of e.sh.net.listen)(!r||i.port===r)&&o(i.name,i.pid??1,e.sh.procs.get(i.pid)?.user??"root","6u","IPv4","0t0",i.proto.toUpperCase(),`${i.addr==="0.0.0.0"?"*":i.addr}:${i.port} (LISTEN)`);Ye(e)||s.splice(0,99,...s.filter(i=>i[2]===e.who.name))}else{let r=e.args.find(i=>i[0]==="/");for(let i of t.open){let a=t.state[(i.unit??"").replace(/(\.service)?$/,".service")];!a?.pid&&!i.pid||/\+L1/.test(n)&&!i.dead||r&&!i.path.startsWith(r)||i.pid&&!e.sh.procs.get(i.pid)||o(a?.name??e.sh.procs.get(i.pid)?.name??i.unit,a?.pid??i.pid,e.sh.procs.get(a?.pid??i.pid)?.user??"root","3w","REG",String(i.node?.fake??4096),"131"+i.path.length*97,i.path+(i.dead?" (deleted)":""))}Ye(e)||s.splice(0,99)}if(!s.length)return e.sh.note("lsof",n),1;e.out(Gt([["COMMAND","PID","USER","FD","TYPE","SIZE/OFF","NODE","NAME"],...s],[1,3,5])),e.sh.note("lsof",n)};$.fuser=e=>{let t=je(e),n=e.args.find(r=>r[0]==="/"),s=e.args.some(r=>/^-\w*m/.test(r)),o=t.open.filter(r=>(r.path===n||s&&r.path.startsWith(n+"/"))&&(!r.pid||e.sh.procs.get(r.pid)));if(!o.length)return 1;e.out(`${n}: ${o.map(r=>t.st((r.unit??"")+".service").pid??r.pid).join(" ")}
`)};var oe=(e,t)=>String(e).padStart(t),et=(e,t)=>String(e).padEnd(t),re=e=>e.who.name==="root",te=e=>e.vfs.sys,tt=(e,t=[])=>{let n=[];return e.forEach(s=>s.forEach((o,r)=>{n[r]=Math.max(n[r]??0,String(o).length)})),e.map(s=>s.map((o,r)=>t.includes(r)?oe(o,n[r]):r===s.length-1?o:et(o,n[r])).join(" ")+`
`).join("")},Bt=e=>te(e)?.pkgs,Ss=$.apt,Lo=$.dpkg,Os=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,Oo=e=>{let t=[],n=s=>{let o=e.tryGet(s)?.data;o?.split(`
`).forEach((r,i)=>{let a=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(r.trim());a&&t.push({file:s,line:i+1,opt:a[1]??"",url:a[2],suite:a[3]})})};n("/etc/apt/sources.list");for(let s of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())s.endsWith(".list")&&n("/etc/apt/sources.list.d/"+s);return t},Tn=(e,t,n=new Set)=>{for(let s of e[t]?.deps??[])n.has(s)||(n.add(s),Tn(e,s,n));return n},he=(e,t)=>e[t]?.st==="ii",Ht=e=>Object.keys(e).filter(t=>he(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),Ms=e=>{let t=new Set;for(let n of Object.keys(e))he(e,n)&&!e[n].auto&&(t.add(n),Tn(e,n,t));return Object.keys(e).filter(n=>he(e,n)&&e[n].auto&&!t.has(n))},Es=(e,t,n,s)=>{let o=t[n];o.st="ii",o.ver=s??o.cand??o.ver;for(let i of o.files??[])(!e.vfs.tryGet(i)||o.bad===i)&&e.vfs.put(i,{data:"ELF"+n,bin:!0,mode:493});o.bad&&delete o.bad;for(let[i,a]of Object.entries(o.conf??{}))e.vfs.exists(i)||e.vfs.put(i,{data:a});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let r=e.vfs.tryGet("/var/log/dpkg.log");r&&(r.data+=`${Z("%F %T",e.sh.now())} status installed ${n}:amd64 ${o.ver}
`)},No=(e,t,n,s)=>{let o=t[n];o.st=s||!Object.keys(o.conf??{}).length?"un":"rc";for(let r of o.files??[])e.vfs.exists(r)&&e.vfs.remove(r,null);if(s)for(let r of Object.keys(o.conf??{}))e.vfs.exists(r)&&e.vfs.remove(r,null);o.unit&&te(e).stop(o.unit)};$.apt=async e=>{let t=Bt(e);if(!t)return Ss(e);let[n,s]=I(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[o,...r]=s,i=async d=>{e.tty&&await e.wait(d)};if(!o)return Ss(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(o)&&!re(e)&&!n.s)return e.err(Os),100;let a=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,l=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(o==="update"){if(!re(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let d=0,u=0,c=[];for(let f of Oo(e.vfs)){u++;let p=!/ubuntu\.test|harbourline\.lab/.test(f.url),g=/signed-by=(\S+)/.exec(f.opt)?.[1],m=/harbourline\.lab/.test(f.url)&&!(g&&e.vfs.exists(g));e.out(`${p||m?"Err":"Hit"}:${u} ${f.url} ${f.suite} ${p?`Release
  404  Not Found`:m?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await i(180),p&&c.push(`E: The repository '${f.url} ${f.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),m&&c.push(`E: The repository '${f.url} ${f.suite} InRelease' is not signed.
`),(p||m)&&d++}if(e.out(`Reading package lists... Done
`),d)return e.err(c.join("")),e.sh.note("apt","update-failed"),100;for(let f of Object.values(t))f.later&&(Object.assign(f,f.later),delete f.later);let h=Ht(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${h?`${h} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),te(e).fresh=!0,e.sh.note("apt","update"),0}if(o==="list"){let d=Object.keys(t).sort().filter(u=>(n.U?Ht(t).includes(u):n.I?he(t,u):!0)&&(!r.length||r.some(c=>new RegExp("^"+c.replace(/\*/g,".*")+"$").test(u))));return e.out(`Listing... Done
`+d.map(u=>{let c=t[u],h=Ht(t).includes(u);return`${e.tty?q.grn+u+q.r:u}/${c.from??"noble"}${h?"":he(t,u)?",now":""} ${c.cand??c.ver} amd64${h?` [upgradable from: ${c.ver}]`:he(t,u)?` [installed${c.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(o==="show"){let d=t[r[0]];return d?(e.out(`Package: ${r[0]}
Version: ${d.cand??d.ver}
Priority: optional
Section: ${d.from??"noble"}/main
Installed-Size: ${(d.kb??200)*3} kB
${d.deps?.length?`Depends: ${d.deps.join(", ")}
`:""}Homepage: https://example.com/${r[0]}
Download-Size: ${d.kb??200} kB
APT-Sources: http://archive.ubuntu.test/ubuntu ${d.from??"noble"}/main amd64 Packages
Description: ${d.d}

`),0):(e.err(`N: Unable to locate package ${r[0]}
E: No packages found
`),100)}if(o==="policy")return $["apt-cache"]({...e,args:["policy",...r]});if(o==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([d,u])=>(d+u.d).toLowerCase().includes((r[0]??"").toLowerCase())).map(([d,u])=>`${d}/${u.from??"noble"} ${u.cand??u.ver} amd64${he(t,d)?" [installed]":""}
  ${u.d}

`).join("")),e.sh.note("apt","search"),0;if(o==="clean"||o==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(o)){let d=Ht(t),u=d.filter(h=>t[h].hold),c=d.filter(h=>!t[h].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${u.length?`The following packages have been kept back:
  ${u.join(" ")}
`:""}${c.length?`The following packages will be upgraded:
  ${c.join(" ")}
`:""}${c.length} upgraded, 0 newly installed, 0 to remove and ${u.length} not upgraded.
`),!c.length||n.s)return 0;if(!await l())return e.out(`Abort.
`),1;for(let h of c){e.out(`Preparing to unpack .../${h}_${t[h].cand}_amd64.deb ...
Unpacking ${h} (${t[h].cand}) over (${t[h].ver}) ...
Setting up ${h} (${t[h].cand}) ...
`),await i(200);let f=t[h].bad;if(Es(e,t,h),t[h].bad=f,/^linux-image|^libc6/.test(h)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let p=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(p?.data??"")+h+`
`})}}return e.sh.note("apt","upgrade"),0}if(o==="install"){e.out(a);let d=[];for(let h of r){let[f]=h.split("=");if(!t[f])return e.err(`E: Unable to locate package ${f}
`),100;if(t[f].hold&&he(t,f))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(he(t,f)&&!n.R&&!(t[f].cand&&t[f].cand!==t[f].ver)){e.out(`${f} is already the newest version (${t[f].ver}).
`),t[f].auto=!1;continue}d.push(f)}let u=[...new Set(d.flatMap(h=>[...Tn(t,h)]))].filter(h=>!he(t,h)&&!d.includes(h));if(!d.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let c=[...d.filter(h=>!he(t,h)),...u];if(u.length&&e.out(`The following additional packages will be installed:
  ${u.join(" ")}
`),c.length&&e.out(`The following NEW packages will be installed:
  ${c.join(" ")}
`),e.out(`${d.length-d.filter(h=>!he(t,h)).length} ${n.R?"reinstalled":"upgraded"}, ${c.length} newly installed, 0 to remove.
`),n.s)return 0;if(u.length&&!await l())return e.out(`Abort.
`),1;for(let h of[...u,...d])e.out(`Unpacking ${h} (${t[h].cand??t[h].ver}) ...
Setting up ${h} (${t[h].cand??t[h].ver}) ...
`),await i(240),Es(e,t,h),t[h].auto=u.includes(h),e.sh.note("pkg-installed",h);return e.sh.note("apt","install"),0}if(o==="remove"||o==="purge"||o==="autoremove"){e.out(a);let d=o==="purge"||n.P,u=o==="autoremove"?Ms(t):r.filter(p=>t[p]?he(t,p)||d&&t[p].st==="rc"?!0:(e.out(`Package '${p}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${p}
`),!1)),c=o==="autoremove"?[]:Object.keys(t).filter(p=>he(t,p)&&!u.includes(p)&&(t[p].deps??[]).some(g=>u.includes(g))),h=[...u,...c];if(h.length&&e.out(`The following packages will be REMOVED:
  ${h.map(p=>p+(d?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${h.length} to remove.
`),!h.length||n.s)return 0;if(!await l())return e.out(`Abort.
`),1;for(let p of h)e.out(`Removing ${p} (${t[p].ver}) ...
${d?`Purging configuration files for ${p} (${t[p].ver}) ...
`:""}`),await i(160),No(e,t,p,d),e.sh.note("pkg-removed",p);let f=Ms(t);return f.length&&o!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${f.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",o),0}return e.err(`E: Invalid operation ${o}
`),100};$["apt-get"]=$.apt;$["apt-cache"]=e=>{let t=Bt(e)??{},[n,...s]=e.args;if(n==="policy"){for(let o of s){let r=t[o];r&&e.out(`${o}:
  Installed: ${he(t,o)?r.ver:"(none)"}
  Candidate: ${r.hold?r.ver:r.cand??r.ver}
  Version table:
     ${r.cand??r.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${r.from??"noble"}/main amd64 Packages
${he(t,o)?` *** ${r.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",s[0]??""),0}if(n==="depends"||n==="rdepends"){let o=s[0];return e.out(o+`
`+(n==="depends"?t[o]?.deps??[]:Object.keys(t).filter(r=>t[r].deps?.includes(o))).map(r=>`  ${n==="depends"?"Depends: ":""}${r}
`).join("")),0}if(n==="search"||n==="show")return $.apt({...e,args:[n,...s]});throw new H(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};$["apt-mark"]=e=>{let t=Bt(e)??{},[n,...s]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(o=>t[o].hold).map(o=>o+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(o=>he(t,o)&&!!t[o].auto==(n==="showauto")).sort().map(o=>o+`
`).join("")),0;if(!re(e))return e.err(Os),100;for(let o of s){if(!t[o])return e.err(`E: Unable to locate package ${o}
`),100;n==="hold"?(t[o].hold=!0,e.out(`${o} set on hold.
`)):n==="unhold"?(t[o].hold=!1,e.out(`Canceled hold on ${o}.
`)):(n==="auto"||n==="manual")&&(t[o].auto=n==="auto",e.out(`${o} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};$.dpkg=e=>{let t=Bt(e);if(!t)return Lo(e);let[n,s]=I(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let o=Object.keys(t).sort().filter(r=>["ii","rc"].includes(t[r].st)&&(!s.length||s.some(i=>new RegExp("^"+i.replace(/\*/g,".*")+"$").test(r))));return o.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+tt([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...o.map(r=>[`${t[r].hold?"hi":t[r].st}  ${r}`,t[r].ver,"amd64",t[r].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${s[0]}
`),1)}if(n.L){for(let o of s){if(!t[o]||!he(t,o))return e.err(`dpkg-query: package '${o}' is not installed
`),1;e.out(["/.",...t[o].files??[],`/usr/share/doc/${o}`,...Object.keys(t[o].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let o=0;for(let r of s){let i=J(r),a=Object.keys(t).flatMap(l=>(t[l].files??[]).filter(d=>d===r||d.replace(/^\/usr/,"")===r||!r.includes("/")&&d.includes(i)).map(d=>`${l}: ${d}`));a.length?e.out(a.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${r}
`),o=1)}return e.sh.note("dpkg-S"),o}if(n.V){let o=0;for(let r of s.length?s:Object.keys(t))he(t,r)&&t[r].bad&&(e.out(`??5??????   ${t[r].bad}
`),o=1);return e.sh.note("dpkg-V"),o}if(n.s){let o=s[0];return t[o]?(e.out(`Package: ${o}
Status: ${t[o].hold?"hold":"install"} ok ${he(t,o)?"installed":"config-files"}
Architecture: amd64
Version: ${t[o].ver}
Description: ${t[o].d}
`),0):(e.err(`dpkg-query: package '${o}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var Ro=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),at=1048576,An=e=>e.lvm??={pv:[],vg:{},lv:[]},Wt=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:at,t:at*1024,"":1024}[t[2].toLowerCase()]):NaN},ze=e=>e>=at?(e/at).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",vt=(e,t)=>{let n=An(e),s=n.pv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0),o=n.lv.filter(r=>r.vg===t).reduce((r,i)=>r+i.kb,0);return{tot:s,free:s-o}},Ge=e=>t=>re(t)?e(t,te(t),An(te(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),Cn=(e,t)=>{let n=t.replace(/^\/dev\//,"");return An(e).lv.find(s=>`${s.vg}/${s.name}`===n||`mapper/${s.vg}-${s.name}`===n||/^UUID=/.test(t)&&s.uuid===t.slice(5))??null};$.pvcreate=Ge((e,t,n)=>{let s=0;for(let o of e.args.filter(r=>r[0]==="/")){let r=Ro(t).find(i=>"/dev/"+i.name===o);if(!r){e.err(`  No device found for ${o}.
`),s=5;continue}if(r.parts?.length||t.mounts.some(i=>i.dev===r.name)||n.pv.some(i=>i.dev===r.name)){e.err(`  Cannot use ${o}: ${n.pv.some(i=>i.dev===r.name)?"it is already a physical volume":r.parts?.length?"device is partitioned":"device is in use"}
`),s=5;continue}n.pv.push({dev:r.name,kb:r.kb-4096,vg:null}),r.fs="LVM2_member",e.out(`  Physical volume "${o}" successfully created.
`),e.sh.note("pvcreate",r.name)}return s});$.vgcreate=Ge((e,t,n)=>{let[s,...o]=e.args;return n.vg[s]?(e.err(`  A volume group called ${s} already exists.
`),5):o.length?(n.vg[s]={},$.vgextend({...e,args:[s,...o],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});$.vgextend=Ge((e,t,n)=>{let[s,...o]=e.args;if(!n.vg[s])return e.err(`  Volume group "${s}" not found
  Cannot process volume group ${s}
`),5;for(let r of o){let i=n.pv.find(a=>"/dev/"+a.dev===r);if(!i){let a=$.pvcreate({...e,name:"pvcreate",args:[r]});if(a)return a;i=n.pv.find(l=>"/dev/"+l.dev===r)}if(!i)return e.err(`  Device ${r} not found.
`),5;if(i.vg)return e.err(`  Physical volume '${r}' is already in volume group '${i.vg}'
`),5;i.vg=s}e.out(`  Volume group "${s}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",s)});$.lvcreate=Ge((e,t,n)=>{let[s,o]=I(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),r=o[0];if(!n.vg[r])return e.err(`  Volume group "${r??""}" not found
`),5;let i=vt(t,r).free,a=s.l?/^(\d+)%(FREE|VG)$/.test(s.l)?Math.floor(i*parseInt(s.l)/100):+s.l*4096:Wt(s.L);if(!(a>0))return e.err(`  Please specify either size or extents.
`),3;if(a>i)return e.err(`  Volume group "${r}" has insufficient free space (${Math.floor(i/4096)} extents): ${Math.ceil(a/4096)} required.
`),5;let l=s.n??"lvol"+n.lv.length;if(n.lv.some(u=>u.vg===r&&u.name===l))return e.err(`  Logical Volume "${l}" already exists in volume group "${r}"
`),5;let d={name:l,vg:r,kb:a,size:ze(a)};n.lv.push(d),e.vfs.put(`/dev/${r}/${l}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${l}" created.
`),e.sh.note("lvcreate",l)});var Ns=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);$.lvextend=Ge((e,t,n)=>{let[s,o]=I(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),r=Cn(t,o[0]??"")??n.lv.find(u=>`${u.vg}/${u.name}`===o[0]);if(!r)return e.err(`  Failed to find logical volume "${(o[0]??"").replace("/dev/","")}"
`),5;let i=vt(t,r.vg).free,a=/^(\+?)(\d+)%(FREE|VG)$/.exec(s.l??""),l=a?Math.floor(i*a[2]/100):s.L?s.L[0]==="+"?Wt(s.L):Wt(s.L)-r.kb:NaN;if(!(l>0))return e.err(Number.isNaN(l)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(l>i)return e.err(`  Insufficient free space: ${Math.ceil(l/4096)} extents needed, but only ${Math.floor(i/4096)} available
`),5;let d=r.kb;if(r.kb+=l,r.size=ze(r.kb),r.fskb??=d,e.out(`  Size of logical volume ${r.vg}/${r.name} changed from ${ze(d)} to ${ze(r.kb)}.
  Logical volume ${r.vg}/${r.name} successfully resized.
`),e.sh.note("lvextend",r.name),s.r)return Ns(e,r)});$.resize2fs=e=>{if(!re(e))return e.err(`open: Permission denied while opening device
`),1;let t=Cn(te(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):Ns(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};$.lvremove=Ge(async(e,t,n)=>{let[s,o]=I(e,"fy"),r=Cn(t,o[0]??"");if(!r)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(i=>i.dev===`${r.vg}/${r.name}`))return e.err(`  Logical volume ${r.vg}/${r.name} contains a filesystem in use.
`),5;if(!s.f&&!s.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${r.vg}/${r.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(i=>i!==r),e.out(`  Logical volume "${r.name}" successfully removed.
`)});$.pvs=Ge((e,t,n)=>{e.out(tt([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(s=>{let o=n.pv.filter(a=>a.vg===s.vg),r=s.vg?vt(t,s.vg).free:s.kb,i=o.at(-1)===s;return["  /dev/"+s.dev,s.vg??"","lvm2","a--",ze(s.kb),ze(s.vg?i?Math.min(s.kb,r):Math.max(0,r-o.slice(o.indexOf(s)+1).reduce((a,l)=>a+l.kb,0)):s.kb)]})],[4,5])),e.sh.note("lvm-look")});$.pvdisplay=$.pvs;$.vgs=Ge((e,t,n)=>{e.out(tt([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(s=>["  "+s,n.pv.filter(o=>o.vg===s).length,n.lv.filter(o=>o.vg===s).length,0,"wz--n-",ze(vt(t,s).tot),ze(vt(t,s).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});$.vgdisplay=$.vgs;$.lvs=Ge((e,t,n)=>{e.out(tt([["  LV","VG","Attr","LSize"],...n.lv.map(s=>["  "+s.name,s.vg,"-wi-ao----",ze(s.kb)])],[3])),e.sh.note("lvm-look")});$.lvdisplay=$.lvs;$.fallocate=e=>{let[t,n]=I(e,"l:",{"length:":"l"}),s=Wt(t.l);if(!n[0]||!(s>0))throw new H("Usage: fallocate -l length file");let o=e.abs(n[0]);e.vfs.write(o,"",e.who),e.vfs.get(o).fake=s*1024,e.sh.note("fallocate",o)};$.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!re(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${ce(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};$.swapon=e=>{let t=te(e),n=t.swap??=[{name:"/swap.img",kb:2*at}],s=e.args.find(i=>i[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(tt([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((i,a)=>[i.name,"file",ce(i.kb*1024),"0B",String(-2-a)])],[2,3,4])),0;if(!re(e))return e.err(`swapon: ${s}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!s)throw new H("Usage: swapon [options] [file]");let o=e.abs(s),r=e.vfs.tryGet(o);if(!r)return e.err(`swapon: cannot open ${o}: No such file or directory
`),255;if(!r.swap)return e.err(`swapon: ${o}: read swap header failed
`),255;r.mode&63&&e.err(`swapon: ${o}: insecure permissions ${r.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:o,kb:r.fake/1024}),e.sh.note("swapon",o)};$.swapoff=e=>{let t=te(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*at}]).filter(n=>n.name!==e.abs(e.args[0]??""))};$["fsck.ext4"]=e=>{let t=e.args.find(o=>o[0]==="/"),n=te(e),s=(t??"").replace("/dev/","");if(n.mounts.some(o=>o.dev===s)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",s)};$.fsck=$["fsck.ext4"];function Rs(e){let t={},n=e.tryGet("/etc/netplan"),s=null;for(let r of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(r))continue;let i=[],a=null;for(let[l,d]of n.c.get(r).data.split(`
`).entries()){if(/\t/.test(d)){s=`/etc/netplan/${r}:${l+1}:1: Invalid YAML: tabs are not allowed for indent:
${d}
^`;break}let u=d.replace(/#.*/,"");if(!u.trim())continue;let c=u.search(/\S/);for(;i.length&&i.at(-1)[0]>=c&&!(u.trim()[0]==="-"&&i.at(-1)[0]===c);)i.pop();let h=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(u),f=/^\s*-\s+(\S.*)$/.exec(u),p=i.map(g=>g[1]).join(".");if(f&&!h){(t[p]??=[]).push(f[1].trim().replace(/["']/g,""));continue}if(!h){s=`/etc/netplan/${r}:${l+1}:${c+1}: Invalid YAML: did not find expected key:
${d}
${" ".repeat(c)}^`;break}if(h[3]==="")i.push([c+(h[1]?.length??0),h[2]]);else{let g=h[3].trim().replace(/^["']|["']$/g,""),m=[...i.map(w=>w[1]),h[2]].join(".");t[m]=/^\[.*\]$/.test(g)?g.slice(1,-1).split(",").map(w=>w.trim().replace(/["']/g,"")):g,h[1]&&!i.some(w=>w[0]>c)&&i.push([c+1,""])}}}let o={};for(let[r,i]of Object.entries(t)){let a=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(r);if(!a)continue;let l=o[a[1]]??={};a[2]==="addresses"?l.addr=[].concat(i):a[2]==="nameservers.addresses"?l.dns=[].concat(i):a[2]==="dhcp4"?l.dhcp=i==="true"||i==="yes":/routes.*via$/.test(a[2])?l.gw=i:/routes.*to$/.test(a[2])?l.to=i:a[2]==="gateway4"&&(l.gw=i)}return{I:o,err:s}}var Io=e=>e.nics,Do=(e,t)=>{let{I:n,err:s}=Rs(e.vfs);if(s)return s;for(let[o,r]of Object.entries(n)){for(let a of r.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(a))return`/etc/netplan: address '${a}' is missing /prefixlength`;let i=Io(t).find(a=>a.name===o);i&&(i.addr=r.dhcp?i.dhcp??i.addr:r.addr??[],i.up=!0),r.gw&&(t.gw=r.gw),r.dns&&(t.dns=r.dns)}return null},Po=e=>!e.gw||e.gw===e.goodgw,Ts=$.ip,As=$.ping;$.netplan=async e=>{let t=te(e),[n]=e.args;if(!t.nics)throw new H("netplan: this server is not managed by netplan");if(n==="get"){for(let i of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+i,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new H(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!re(e))return e.err(`Permission denied: you must be root.
`),1;let{err:s}=Rs(e.vfs);if(s)return e.err(s+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let o={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},r=Do(e,t);if(r)return Object.assign(t,o),e.err(r+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,o):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};$.ip=e=>{let t=te(e);if(!t?.nics)return Ts(e);let n=e.args.filter(l=>l[0]!=="-"),s=e.args.some(l=>/^-br/.test(l)),[o,r]=n,i=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],a=l=>l.replace(/\d+\/\d+$/,"255");if(/^a/.test(o??"")){if(["add","del"].includes(r)){if(!re(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let d=t.nics.find(u=>u.name===n[n.indexOf("dev")+1]);return d?(r==="add"?d.addr=[...d.addr??[],n[2]]:d.addr=d.addr.filter(u=>u!==n[2]),e.sh.note("ip-"+r,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let l=n.find(d=>i.some(u=>u.name===d));return e.out(i.filter(d=>!l||d.name===l).map((d,u)=>s?`${et(d.name,16)} ${et(d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN",14)} ${(d.addr??[]).join(" ")} 
`:`${i.indexOf(d)+1}: ${d.name}: <${d.name==="lo"?"LOOPBACK,UP,LOWER_UP":d.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${d.name==="lo"?65536:1500} qdisc ${d.up?"fq_codel":"noop"} state ${d.name==="lo"?"UNKNOWN":d.up?"UP":"DOWN"} group default qlen 1000
    link/${d.name==="lo"?"loopback":"ether"} ${d.mac} brd ff:ff:ff:ff:ff:ff
${(d.addr??[]).map(c=>`    inet ${c}${d.name==="lo"?"":" brd "+a(c)} scope ${d.name==="lo"?"host":"global"} ${d.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(o??"")){if(r==="add"||r==="replace"||r==="del"){if(!re(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=r==="del"?null:l),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(l=>l.up).flatMap(l=>(l.addr??[]).map(d=>`${d.replace(/\d+\/(\d+)$/,"0/$1")} dev ${l.name} proto kernel scope link src ${d.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(o??"")&&r==="set"){if(!re(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let l=t.nics.find(d=>n.includes(d.name));return l&&(l.up=n.includes("up")),0}return Ts(e)};var Ln=e=>{let t=te(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=$[e];$[e]=n=>{if(Ln(n))return t(n);let o=(n.args.find(i=>/[a-z]/i.test(i)&&i[0]!=="-"&&i[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],r=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(i=>i.replace(/#.*/,"").split(/\s+/).slice(1).includes(o));return/^[\d.]+$/.test(o)||r&&!["dig","host","nslookup"].includes(e)||o==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${te(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${o}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${o}
`,wget:`wget: unable to resolve host address '${o}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${o}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",o),1)}}$.ping=async e=>{let t=te(e);if(!t?.nics)return As(e);let n=e.args.filter(a=>a[0]!=="-").find(a=>/[.a-z]/.test(a))??"",s=/^[\d.]+$/.test(n),o=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(a=>a.replace(/#.*/,"").trim().split(/\s+/)).find(a=>a.slice(1).includes(n));if(!s&&!o&&!Ln(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let r=s?n:o?.[0]??e.sh.net.dns?.[n],i=r&&(r.startsWith("127.")||t.nics.some(a=>a.up&&(a.addr??[]).some(l=>l.split(".").slice(0,3).join(".")===r.split(".").slice(0,3).join("."))));return r&&!i&&!Po(t)?(e.out(`PING ${n} (${r}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(o&&e.sh.net.dns&&(e.sh.net.dns[n]??=r),As(e))};$.resolvectl=e=>{let t=te(e),[n,s]=e.args;if(n==="query"){if(!Ln(e))return e.err(`${s}: resolve call failed: All attempts to contact name servers or networks failed
`),1;let o=e.sh.net.dns?.[s];return o?(e.out(`${s}: ${o}  -- link: eth0
`),0):(e.err(`${s}: resolve call failed: Name '${s}' not found
`),1)}e.out(`Global
         Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
  resolv.conf mode: stub

Link 2 (eth0)
    Current Scopes: DNS
Current DNS Server: ${t?.dns?.[0]??"10.20.4.2"}
       DNS Servers: ${(t?.dns??["10.20.4.2"]).join(" ")}
        DNS Domain: harbourline.lab
`),e.sh.note("resolvectl")};var Cs={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};$.ufw=async e=>{let t=te(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},s=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!re(e))return e.err(`ERROR: You need to be root to run this script
`),1;let o,r=l=>[l.to,l.act+(l.v6,""),l.from];if(/^status/.test(s))return n.on?(e.out(`Status: active
${/verbose/.test(s)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?tt([.../numbered/.test(s)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((l,d)=>{let u=r(l);return[(/numbered/.test(s)?`[${oe(d+1,2)}] `:"")+et(u[0],26),et(u[1],11),u[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(s==="enable"){let l=n.rules.some(d=>/^22(\/tcp)?$/.test(d.to)&&/ALLOW|LIMIT/.test(d.act));if(e.sh.frames.length||e.tty){let d=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(d))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",l?"safe":"locked"),0}if(s==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(s==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(o=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(s))return n[o[2]==="outgoing"?"out":"inn"]=o[1],e.out(`Default ${o[2]??"incoming"} policy changed to '${o[1]}'
(be sure to update your rules accordingly)
`),0;if(o=/^delete (\d+)$/.exec(s)){let l=n.rules[o[1]-1];return l?(/^y/i.test(await e.term.ask(`Deleting:
 ${l.act.toLowerCase().replace(" in","")} ${l.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(o[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+o[1]+`'
`),1)}let i=/^delete /.test(s),a=s.replace(/^delete /,"");if(o=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(a)){let l=o[2]?o[3]?o[3]+(o[4]?"/"+o[4]:""):"Anywhere":o[5],d=String(l).toLowerCase();if(Cs[d])l=Cs[d]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(l))return e.err("ERROR: Could not find a profile matching '"+l+`'
`),1;let u={to:String(l),act:o[1].toUpperCase()+" IN",from:o[2]&&o[2]!=="any"?o[2]:"Anywhere"};if(i){let c=n.rules.findIndex(h=>h.to.replace("/tcp","")===u.to.replace("/tcp","")&&h.act===u.act&&h.from===u.from);if(c<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(c,1),e.out(`Rule deleted
`)}else n.rules.some(c=>c.to===u.to&&c.act===u.act&&c.from===u.from)?e.out(`Skipping adding existing rule
`):(n.rules.push(u),e.out(n.on?`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var jo={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};$.sysctl=e=>{let t=te(e),n=t.ctl??={...jo,"kernel.hostname":e.sh.host},[s,o]=I(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),r=(a,l)=>a in n?(n[a]=l,e.out(`${a} = ${l}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),1);if(s.a)return e.out(Object.keys(n).sort().map(a=>`${a} = ${n[a]}
`).join("")),e.sh.note("sysctl","a"),0;if(s.S||s.p){if(!re(e))return e.err(`sysctl: permission denied
`),1;let a=s.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(l=>"/etc/sysctl.d/"+l),"/etc/sysctl.conf"]:[e.abs(o[0]??"/etc/sysctl.conf")];for(let l of a){let d=e.vfs.tryGet(l)?.data;if(d!=null){s.S&&e.out(`* Applying ${l} ...
`);for(let u of d.split(`
`)){let c=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(u);c&&u.trim()[0]!=="#"&&r(c[1],c[2])}}}return e.sh.note("sysctl","load"),0}let i=0;for(let a of o){let l=/^([\w.]+)=(.*)$/.exec(a);if(l){if(!re(e)){e.err(`sysctl: permission denied on key "${l[1]}"
`),i=1;continue}i=r(l[1],l[2])||i,e.sh.note("sysctl","w")}else a in n?e.out(s.n?n[a]+`
`:`${a} = ${n[a]}
`):(e.err(`sysctl: cannot stat /proc/sys/${a.replace(/\./g,"/")}: No such file or directory
`),i=1)}return i};var En={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};$.lsmod=e=>{let t=te(e).mods??={...En};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[s,o,r]])=>`${et(n,20)} ${oe(s,8)}  ${o}${r?" "+r:""}
`).join("")),e.sh.note("lsmod")};$.modprobe=e=>{let t=te(e).mods??={...En},[n,s]=I(e,"rv");if(!re(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${s[0]}': Operation not permitted
`),1;let o=s[0];if(n.r)return t[o]?t[o][1]?(e.err(`modprobe: FATAL: Module ${o} is in use.
`),1):(delete t[o],e.sh.note("mod-out",o),0):(e.err(`modprobe: FATAL: Module ${o} is not loaded.
`),1);if(t[o])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(i=>new RegExp(`^install ${o} /bin/(false|true)`,"m").test(i.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${o}: retcode 1
modprobe: ERROR: could not insert '${o}': Invalid argument
`),e.sh.note("mod-blocked",o),1;if(!{...En,dccp:1,sctp:1,cramfs:1,wireguard:1}[o])return e.err(`modprobe: FATAL: Module ${o} not found in directory /lib/modules/6.8.0-49-generic
`),1;t[o]=[94208,0],e.sh.note("mod-in",o)};$.rmmod=e=>$.modprobe({...e,args:["-r",...e.args]});$.modinfo=e=>{let t=e.args[0];e.out(`filename:       /lib/modules/6.8.0-49-generic/kernel/${t}.ko.zst
license:        GPL
description:    ${{usb_storage:"USB Mass Storage driver for Linux",ext4:"Fourth Extended Filesystem",floppy:"Floppy disk driver",wireguard:"WireGuard secure network tunnel"}[t]??t}
name:           ${t}
vermagic:       6.8.0-49-generic SMP preempt mod_unload
`)};$["update-grub"]=e=>{if(!re(e))return e.err(`grub-mkconfig: You must run this as root
`),1;let t=e.vfs.tryGet("/etc/default/grub")?.data??"",n=o=>new RegExp(`^${o}=["']?([^"'\\n]*)`,"m").exec(t)?.[1]??"";e.err(`Sourcing file \`/etc/default/grub'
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
`,mode:292}),e.sh.note("update-grub")};var Is=e=>{let t=te(e),n=e.sh.procs.list,s=n.reduce((i,a)=>i+a.cpu,0)/100,o=n.filter(i=>i.stat[0]==="D").length,r=s+o+.08;return[r,t?.load5??r*.96,t?.load15??r*.9]},Uo=$.uptime;$.uptime=e=>{if(!te(e)?.perf)return Uo(e);e.out(` ${Z("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${Is(e).map(t=>t.toFixed(2)).join(", ")}
`)};var On=e=>{let n=38e4+e.sh.procs.list.reduce((r,i)=>r+i.rss,0),s=4001280,o=Math.max(12e4,Math.min(1139316,s-n-9e4));return{tot:s,used:Math.min(n,s-6e4),cache:o,free:Math.max(41e3,s-n-o),sw:te(e).swused??0}},_o=$.free;$.free=e=>{if(!te(e)?.perf)return _o(e);let[t]=I(e,"hmgbs:"),n=t.h?o=>ce(o*1024).replace(/([KMG])$/,"$1i"):t.m?o=>Math.round(o/1024):t.g?o=>Math.round(o/1048576):o=>o,s=On(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[s.tot,s.used,s.free,21044,s.cache,s.free+Math.round(s.cache*.8)].map(o=>oe(n(o),12)).join("")}
Swap:   ${[2097148,s.sw,2097148-s.sw].map(o=>oe(n(o),12)).join("")}
`)};At.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:Is(e),m:On(e),wa:t?Math.min(60,22*t+14):.1}};var yt=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));$.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(o=>/^\d+$/.test(o)),s=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let o=0;o<s;o++){let r=e.sh.procs.list,i=On(e),a=Math.min(100,r.reduce((f,p)=>f+p.cpu,0)/4),l=r.filter(f=>f.stat[0]==="D").length,d=r.reduce((f,p)=>f+(p.wr??0),0),u=l?Math.min(60,22*l+14):0,c=Math.round(Math.min(a*.85,100-u)),h=Math.round(Math.min(a*.15+1,100-u-c));e.out(` ${oe(Math.max(1,Math.round(a/25)),1)}  ${l} ${oe(i.sw,6)} ${oe(i.free,6)} ${oe(18204,6)} ${oe(i.cache,6)} ${oe(i.sw?180:0,4)} ${oe(i.sw?412:0,4)} ${oe(Math.round(yt(d*.1+4)),5)} ${oe(Math.round(yt(d+20)),5)} ${oe(Math.round(yt(900)),4)} ${oe(Math.round(yt(1800)),4)} ${oe(c,2)} ${oe(h,2)} ${oe(Math.max(0,100-c-h-u),2)} ${oe(u,2)}  0  0
`),o<s-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};$.iostat=e=>{let t=e.sh.procs.list,n={};for(let o of t)o.wr&&(n[o.disk,o.dev??"vdb"]=(n[o.dev??"vdb"]??0)+o.wr);let s=t.filter(o=>o.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${Z("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${oe((s?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${oe((s?38.4:.3).toFixed(2),5)}    0.00   ${oe((s?53.66:94.66).toFixed(2),5)}

`+tt([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(te(e)?.disks??[]).map(o=>{let r=n[o.name]??14;return[o.name,r>1e3?"3.10":"0.42","18.20",(r/118).toFixed(2),yt(r).toFixed(2),r>1e3?"91.40":"0.88",r>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};$.iotop=e=>{if(!re(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,s)=>s.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${ce(t.reduce((n,s)=>n+s.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${oe(n.pid,7)} be/4 ${et(n.user.slice(0,8),8)}  0.00 B/s ${oe(ce(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};$.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};$.renice=e=>{let t=e.args.filter(r=>!["-n","-p","--priority"].includes(r)),n=+t[0],s=0,o=t[1]==="-u"?e.sh.procs.list.filter(r=>r.user===t[2]).map(r=>r.pid):t.slice(1);if(Number.isNaN(n)||!o.length)throw new H("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let r of o){let i=e.sh.procs.get(r);if(!i){e.err(`renice: failed to get priority for ${r} (process ID): No such process
`),s=1;continue}if(!re(e)&&(i.user!==e.who.name||n<i.ni)){e.err(`renice: failed to set priority for ${i.pid} (process ID): ${i.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),s=1;continue}e.out(`${i.pid} (process ID) old priority ${i.ni}, new priority ${n}
`),i.ni=n}return s};$.ionice=async e=>{let[t,n]=I(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let s=e.sh.procs.get(t.p);if(!s)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(s.idle?`idle
`:`none: prio 4
`),0;if(!re(e)&&s.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(s.idle=!0,s.wr=Math.round((s.wr??0)*.08),s.stat="S"),e.sh.note("ionice",s.name)};$.strace=async e=>{let[t,n]=I(e,"p:fe:tTc");if(!t.p&&!n.length)throw new H(`strace: must have PROG [ARGS] or -p PID
Try 'strace -h' for more information.`);if(t.p){let o=e.sh.procs.get(t.p);if(!o)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): No such process
`),1;if(!re(e)&&o.user!==e.who.name)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): Operation not permitted
`),1;e.err(`strace: Process ${t.p} attached
`),e.sh.note("strace",o.name);let r=o.trace??["epoll_wait(8, [], 512, 5000) = 0"];try{for(let i=0;i<400;i++)e.err(r[i%r.length]+`
`),await e.wait(o.trace?450:900)}finally{e.err(`strace: Process ${t.p} detached
`)}return 0}e.err(`execve("/usr/bin/${n[0]}", ["${n.join('", "')}"], 0x7ffd /* 24 vars */) = 0
openat(AT_FDCWD, "/etc/ld.so.cache", O_RDONLY|O_CLOEXEC) = 3
openat(AT_FDCWD, "/lib/x86_64-linux-gnu/libc.so.6", O_RDONLY|O_CLOEXEC) = 3
`);for(let o of n.slice(1))o[0]!=="-"&&e.err(`openat(AT_FDCWD, "${o}", O_RDONLY) = ${e.vfs.exists(e.abs(o))?3:"-1 ENOENT (No such file or directory)"}
`);e.sh.note("strace",n[0]);let s=await e.sh.invoke(n,e.io);return e.err(`exit_group(${s}) = ?
+++ exited with ${s} +++
`),s};$.ulimit=e=>{let t=e.args.join(" "),n=e.sh.ul??={n:1024},s=/-n (\d+)/.exec(t);if(s)return n.n=+s[1],0;/-n/.test(t)?e.out(n.n+`
`):/-a/.test(t)?e.out(`core file size              (blocks, -c) 0
open files                          (-n) ${n.n}
max user processes                  (-u) 15489
stack size                  (kbytes, -s) 8192
virtual memory              (kbytes, -v) unlimited
`):e.out(`unlimited
`)};$.auditctl=e=>{let t=te(e),[n]=I(e,"w:p:k:lDW:");if(!re(e))return e.err(`You must be root to run this program.
`),4;let s=t.audit??=[];if(n.l)return e.out(s.length?s.map(o=>`-w ${o.path} -p ${o.p} -k ${o.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return s.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new H(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};$.augenrules=e=>{let t=te(e);if(!re(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,s]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let o of s.data.split(`
`)){let r=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(o);r&&t.audit.push({path:r[1],p:r[2]??"rwxa",k:r[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};$.ausearch=e=>{let t=te(e),[n]=I(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!re(e))return e.err(`Error opening config file (Permission denied)
`),1;let s=(t.auditlog??[]).filter(o=>(!n.k||o.k===n.k)&&(!n.f||o.path.includes(n.f)));if(!s.length)return e.out(`<no matches>
`),1;e.out(s.map(o=>`----
time->${Z("%a %b %e %H:%M:%S %Y",o.t)}
type=PATH msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): item=0 name="${o.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): arch=x86_64 syscall=openat success=yes comm="${o.comm}" exe="${o.exe}" uid=${n.i?o.user:o.uid} auid=${n.i?o.auid:o.auidn} key="${o.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function Ds(e){e.on((t,n)=>{let s=e.sys;for(let o of s?.audit??[])if(n===o.path||n.startsWith(o.path+"/")){let r=s.auditlog??=[];if(r.at(-1)?.path===n&&r.at(-1).t>s.now()-400)continue;let i=s.w.sh?.user?.name??"root";r.push({t:s.now(),path:n,k:o.k,n:880+r.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:i,uid:s.users[i]?.uid??0,auid:s.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}$["fail2ban-client"]=e=>{let t=te(e);if(!re(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},s=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(u=>u.data).join(`
`),o=/\[sshd\][^[]*enabled\s*=\s*true/.test(s),r=+(/maxretry\s*=\s*(\d+)/.exec(s)?.[1]??5);if(o&&!n.sshd){let u={};for(let c of t.journal){let h=/Failed password .* from (\S+)/.exec(c.msg);h&&(u[h[1]]=(u[h[1]]??0)+1)}n.sshd={fail:Object.values(u).reduce((c,h)=>c+h,0),ban:Object.keys(u).filter(c=>u[c]>=r)}}o||delete n.sshd;let[i,a,l,d]=e.args;if(i==="status"&&!a)return e.out(`Status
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
`),255)};$.telnet=e=>{let[t,n="23"]=e.args.filter(i=>i[0]!=="-");if(!t)throw new H("Usage: telnet HOST [PORT]");let s=["localhost","127.0.0.1",e.sh.host].includes(t),o=s?"127.0.0.1":e.sh.net.dns?.[t]??t;if(e.out(`Trying ${o}...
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
`),e.args.length?1:0;if(!re(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=Ls.map(([i,a,l,d])=>[i,l,d(t,e.vfs),a]);e.out(`[+] Checking this computer
`);let s="";for(let[i,,a,l]of n)i!==s&&(e.out(`
[+] ${i}
------------------------------------
`),s=i),e.out(`  - ${l.padEnd(46)} [ ${a?q.red+"WARNING"+q.r:q.grn+"OK"+q.r} ]
`),await e.wait(120);let o=n.filter(i=>i[2]),r=94-o.length*6;e.out(`
================================================================================

  Warnings (${o.length}):
  ----------------------------
${o.map(([,i])=>`  ! ${i}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${r} [${"#".repeat(Math.round(r/5)).padEnd(20)}]
  Tests performed : ${Ls.length}
`),e.sh.note("lynis",r)};$.gpg=async e=>{let[t,n]=I(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let s=n[0];if(!s||n.length>1)return e.err(`gpg: ${s?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let o=h=>h.bin?h.data:unescape(encodeURIComponent(h.data));if(t.c){let h=e.vfs.get(e.abs(s),{who:e.who});e.vfs.read(e.abs(s),e.who);let f=t.P;if(!f&&(f=await e.term.ask("Enter passphrase: ",{secret:!0}),f!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!f)return e.err(`gpg: no passphrase given
`),2;let p=[...f].reduce((y,b)=>y*31+b.charCodeAt(0)>>>0,7),g=o(h),m="SIM-GPG1"+String.fromCharCode(p&255,p>>8&255);for(let y=0,b=p;y<g.length;y++)b=b*1103515245+12345>>>0,m+=String.fromCharCode(g.charCodeAt(y)^b>>16&255);let w=e.abs(t.o??s+".gpg");return e.vfs.write(w,m+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",w),0}let r=e.vfs.get(e.abs(s),{who:e.who});if(!r.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let a=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((h,f)=>h*31+f.charCodeAt(0)>>>0,7);if(r.data.charCodeAt(8)!==(a&255)||r.data.charCodeAt(9)!==(a>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let l="",d=r.data.slice(10,-1);for(let h=0,f=a;h<d.length;h++)f=f*1103515245+12345>>>0,l+=String.fromCharCode(d.charCodeAt(h)^f>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let u=!/[\x00-\x08\x0e-\x1f]/.test(l),c=u?decodeURIComponent(escape(l)):l;t.o?(e.vfs.write(e.abs(t.o),c,e.who,{bin:!u}),e.sh.note("wrote",e.abs(t.o))):e.out(c),e.sh.note("gpg","opened")};var ye=(e,t,n,s="multi-user.target",o)=>`[Unit]
Description=${e}
${o?`Documentation=${o}
`:""}${t?t+`
`:""}
[Service]
${n}
${s?`
[Install]
WantedBy=${s}
`:""}`,qt=(e,t)=>`[Unit]
Description=${e}

[Timer]
${t}

[Install]
WantedBy=timers.target
`,Fo={"ssh.service":[ye("OpenBSD Secure Shell server","After=network.target auditd.service",`EnvironmentFile=-/etc/default/ssh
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
KillMode=mixed`,"multi-user.target","man:nginx(8)"),934,{name:"nginx",cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",workers:2,wcmd:"nginx: worker process",ports:[{port:80}],check:e=>{let t=dn(e.vfs);return t.length?[...t,"nginx: configuration file /etc/nginx/nginx.conf test failed"]:e.net.listen.find(s=>s.port===80&&s.unit!=="nginx.service"&&s.name!=="nginx")?["nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)","nginx: [emerg] still could not bind()"]:null}}],"cron.service":[ye("Regular background program processing daemon","After=remote-fs.target nss-user-lookup.target",`EnvironmentFile=-/etc/default/cron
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
ExecStart=/usr/sbin/logrotate /etc/logrotate.conf`,""),0],"logrotate.timer":[qt("Daily rotation of log files",`OnCalendar=daily
AccuracySec=1h
Persistent=true`),0,{last:"day"}],"man-db.service":[ye("Daily man-db regeneration","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"man-db.timer":[qt("Daily man-db regeneration",`OnCalendar=daily
Persistent=true`),0,{last:"day"}],"fstrim.service":[ye("Discard unused blocks","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"fstrim.timer":[qt("Discard unused filesystem blocks once a week",`OnCalendar=weekly
Persistent=true`),0,{last:"week"}],"apt-daily.service":[ye("Daily apt download activities","",`Type=oneshot
ExecStart=/usr/bin/true`,""),0],"apt-daily.timer":[qt("Daily apt download activities",`OnCalendar=*-*-* 6,18:00
Persistent=true`),0,{last:"morning"}],"multi-user.target":[`[Unit]
Description=Multi-User System
`,0],"timers.target":[`[Unit]
Description=Timer Units
`,0],"rescue.target":[`[Unit]
Description=Rescue Mode
`,0]},zo=/journald|logind|dbus/;function Go(){return[{name:"vda",size:"40G",kb:41943040,parts:[{name:"vda1",size:"39.9G",kb:40470732,used:31162464,fs:"ext4",label:"root",uuid:"3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44"},{name:"vda14",size:"4M",kb:4096},{name:"vda15",size:"106M",kb:106832,used:6186,fs:"vfat",uuid:"8C2A-41F0"}]},{name:"vdb",size:"100G",kb:104857600,parts:[{name:"vdb1",size:"100G",kb:102626232,used:18473720,fs:"ext4",label:"srv",uuid:"b71e4d0f-2c86-49a3-9d15-0f8e6a3b5c21"}]}]}function js(e,{admin:t=!1}={}){let n=e.vfs,s=e.now(),o=new ft(e,{boot:Date.UTC(2026,9,8,3,2,6)});n.sys=e.sys=o,o.admin=t,o.disks=Go(),o.mounts=[{dev:"vda1",at:"/"},{dev:"vda15",at:"/boot/efi"},{dev:"vdb1",at:"/srv"}];for(let u of["vda","vda1","vda14","vda15","vdb","vdb1"])t&&n.put("/dev/"+u,{data:"",mode:432,group:"disk"});if(t&&n.put("/boot/efi",{type:"d",mode:448}),!t)return o;let r=(u,c,h={})=>n.put(u,{data:c,mtime:s-40*864e5,...h});for(let u of["cron","rsyslogd","logrotate"])r("/usr/sbin/"+u,xe+u,{bin:!0,mode:493});for(let u of["systemd-journald","systemd-networkd","systemd-resolved","systemd-logind","systemd-timesyncd"])r("/usr/lib/systemd/"+u,xe,{bin:!0,mode:493});r("/opt/harbour-sync/agent.py",`#!/usr/bin/env python3
# Harbour sync agent. Reads its settings from /etc/harbour-sync/sync.conf
`,{mode:493}),r("/usr/sbin/nologin",xe+"nologin",{bin:!0,mode:493}),r("/usr/bin/zsh",xe+"zsh",{bin:!0,mode:493}),r("/etc/logrotate.conf",`# see "man logrotate" for details
weekly
rotate 4
create
include /etc/logrotate.d
`),r("/etc/rsyslog.d/50-default.conf",`# Default rules for rsyslog. First match on the left, file on the right.
auth,authpriv.*			/var/log/auth.log
*.*;auth,authpriv.none		-/var/log/syslog
kern.*				-/var/log/kern.log
`);for(let u of[".bashrc",".profile",".bash_logout"])r("/etc/skel/"+u,n.tryGet("/home/learner/"+u)?.data??"");n.put("/etc/sudoers.d",{type:"d",mode:488}),r("/etc/sudoers.d/README",`# Files in this folder are read by sudo. File names with a dot or a ~ are skipped.
# Edit them with: visudo -f /etc/sudoers.d/NAME
`,{mode:288}),n.get("/etc/sudoers").data+=`
@includedir /etc/sudoers.d
`,n.put("/var/spool/cron/crontabs",{type:"d",mode:984,group:"crontab"}),n.put("/var/mail",{type:"d",mode:1533,group:"mail"}),n.put("/var/log/journal",{type:"d",group:"systemd-journal",mode:1517}),r("/etc/default/ssh",`# Default settings for the ssh service
SSHD_OPTS=
`),r("/etc/ssh/ssh_host_ed25519_key.pub",`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI${btoa("hk"+e.host).replace(/=/g,"").slice(0,22)}aQ7 root@${e.host}
`),e.users._groups.crontab=105,e.users._groups.mail=8,e.users._groups.disk=6,e.users._groups["systemd-journal"]=999;for(let[u,c]of Object.entries(e.users))u!=="_groups"&&["www-data","syslog","nobody"].includes(u)&&(c.shell="/usr/sbin/nologin");e.users.marcus.shell="/bin/zsh",e.procs.add({pid:655,user:"systemd+",cmd:"/usr/lib/systemd/systemd-timesyncd",name:"systemd-timesyn",stat:"Ssl"});for(let[u,[c,h,f={}]]of Object.entries(Fo)){r("/usr/lib/systemd/system/"+u,c,{mtime:Date.UTC(2026,3,8)});let p=864e5,g=Math.floor(s/p)*p;o.meta[u]={...f,last:{day:g,week:g-2*p,morning:g+6*36e5}[f.last]};let m=h||u.endsWith(".timer")||u.endsWith(".target")&&u!=="rescue.target",w=o.unit(u);if(o.state[u]={active:m?"active":"inactive",sub:m?u.endsWith(".timer")?"waiting":u.endsWith(".target")?"active":"running":"dead",pid:h||null,name:e.procs.get(h)?.name,since:m?o.boot+4e3+h%90*100:null,n:0,cmd:w.cfg.Service?.ExecStart?.at(-1)},h&&(e.procs.get(h).unit=u),h&&!zo.test(u)||u.endsWith(".timer"))for(let y of o.wants(w))n.put(`/etc/systemd/system/${y}.wants/${u}`,{type:"l",target:"/usr/lib/systemd/system/"+u,mtime:o.boot-9e8})}for(let u of e.procs.list)u.name==="nginx"&&(u.unit="nginx.service");let i={22:"ssh.service",80:"nginx.service",8712:"harbour-sync.service",53:"systemd-resolved.service"};for(let u of e.net.listen)u.unit=i[u.port];o.sshd=Xe(n),o.sshd.port=String(o.sshd.port);let a=n.tryGet("/var/log/syslog")?.data??"",l=n.tryGet("/var/log/auth.log")?.data??"";o.seed(l),o.seed(a);let d=(u,c,h=6)=>o.log("kernel",c,{t:o.boot+u,pri:h,quiet:!0,fac:"kern"});d(-6e3,"Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC"),d(-5900,"Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-49-generic root=UUID=3f0c8a52-91d7-4c1e-8b5a-6e2f1d0a7c44 ro quiet"),d(-5e3,"Memory: 4001280K/4193784K available"),d(-4200,"virtio_blk virtio2: [vda] 83886080 512-byte logical blocks (42.9 GB/40.0 GiB)"),d(-4100,"virtio_blk virtio3: [vdb] 209715200 512-byte logical blocks (107 GB/100 GiB)"),d(-3e3,"EXT4-fs (vda1): mounted filesystem 3f0c8a52 ro with ordered data mode"),d(-900,"EXT4-fs (vdb1): mounted filesystem b71e4d0f r/w with ordered data mode"),d(-200,"virtio_net virtio0 eth0: renamed from ens3");for(let u of["systemd-journald","rsyslog","cron","ssh","nginx","harbour-sync"])o.log("systemd",`Started ${u}.service - ${o.desc(u+".service")}.`,{t:o.boot+4e3,pid:1,unit:u+".service",quiet:!0});return o.log("sshd","Server listening on 0.0.0.0 port 22.",{t:o.boot+4100,pid:802,quiet:!0}),o.sort(),o}var Kt=e=>{let t=/^(\d+(?:\.\d+)?)\s*(s|m|h|d)$/.exec(String(e??"0s"));return t?t[1]*{s:1e3,m:6e4,h:36e5,d:864e5}[t[2]]:0},Ho=e=>{let t=/^([\d.]+)([KMG])$/.exec(e);return Math.round(t[1]*{K:1024,M:1048576,G:1073741824}[t[2]])},Ps=e=>e.replace(/\/[^/]*$/,"");function Us(e,t){let n=e.sys,s=e.vfs,o={vfs:s,sh:{users:e.users,now:e.now}};for(let[i,a]of Object.entries(t.groups??{}))e.users._groups[i]=a,Ee(o,i);for(let[i,a]of Object.entries(t.users??{})){if(a===null){let d=e.users[i]?.groups??[];delete e.users[i],Ce(o,i),d.forEach(u=>Ee(o,u));continue}let l=e.users[i];l?Object.assign(l,a,{groups:[...new Set([l.group,...a.groups??l.groups.slice(1)])]}):(e.users._groups[i]??=a.uid,e.users[i]={gid:a.uid,group:i,home:"/home/"+i,shell:"/bin/bash",gecos:"",password:null,last:20380,...a,groups:[i,...a.groups??[]]},a.home!=="/nonexistent"&&!a.nohome&&s.put(e.users[i].home,{type:"d",owner:i,mode:488,mtime:e.now()-9e8})),Ee(o,i);for(let d of e.users[i].groups)Ee(o,d);Ce(o,i)}for(let i of t.files??[])i.size&&(s.get(i.path).fake=Ho(i.size));if(!n.admin)return;n.reload(),e.sys.rules=[],n.loadRules(),n.sshd=Xe(s);for(let i of t.disks??[])n.disks.push({parts:[],...i}),s.put("/dev/"+i.name,{data:"",mode:432,group:"disk"});t.used&&(n.disks[0].parts[0].used=t.used),t.inodes&&(n.inodes=t.inodes);for(let[i,a]of Object.entries(t.crontabs??{}))s.put("/var/spool/cron/crontabs/"+i,{data:a,owner:i,group:"crontab",mode:384,mtime:e.now()-9e8});for(let i of t.journal??[])n.log(i.id,i.msg,{t:i.at?Date.parse(i.at+"Z"):e.now()-Kt(i.ago),pri:i.pri??6,pid:i.pid,unit:i.unit&&Me(i.unit),boot:i.boot??0,quiet:!0});let r=[];for(let i of t.services??[]){let a=Me(i.unit);n.meta[a]={...n.meta[a]??{},...i};let l=n.unit(a);if(i.http&&Object.assign(e.net.http,Object.fromEntries(Object.entries(i.http).map(([u,c])=>[u,typeof c=="string"?{body:c,type:"text/plain"}:c]))),i.enabled)for(let u of n.wants(l))s.put(`/etc/systemd/system/${u}.wants/${a}`,{type:"l",target:n.file(a).path,mtime:e.now()-8e8});if(i.enabled===!1)for(let u of n.wants(l)){let c=`/etc/systemd/system/${u}.wants/${a}`;s.tryGet(c,{follow:!1})&&s.remove(c,null)}let d=n.val(l,"Service","ExecStart");if(i.state==="inactive"&&n.isActive(a)){let u=n.journal.length;n.stop(a),n.journal.length=u,n.st(a).since=e.now()-Kt(i.since??"2h")}if(i.state==="active"&&!n.isActive(a)&&(a.endsWith(".timer")?n.set(a,"active","waiting"):n.run(a,l,d,i.id??d.split(/\s+/)[0].split("/").pop()),n.st(a).since=e.now()-Kt(i.since??"3d"),n.log("systemd",`Started ${a} - ${n.desc(a)}.`,{t:n.st(a).since,pid:1,unit:a,quiet:!0})),i.state==="failed"){if(n.isActive(a)){let f=n.journal.length;n.stop(a),n.journal.length=f}let u=new Set(n.journal),c=s.tryGet("/var/log/syslog"),h=c?.data;r.push(n.start(a).then(()=>{let f=Kt(i.since??"2h");c&&(c.data=h);for(let p of n.journal)u.has(p)||(p.t-=f);n.st(a).since-=f,n.st(a).n=0,n.sort()}))}}for(let i of t.copies??[]){let a=new Map;for(let l of i.to)for(let d of s.descend(i.from,null)){let u=d.path.slice(i.from.length);if((i.skip??[]).some(h=>u.startsWith(h)))continue;let c=l+u;if(d.node.t==="d"){s.put(c,{type:"d",owner:d.node.u,group:d.node.g,mode:d.node.mode,mtime:d.node.m});continue}if(a.has(u)){let h=a.get(u);h.links++,s.get(Ps(c)).c.set(c.split("/").pop(),h)}else a.set(u,s.put(c,{data:d.node.data,bin:d.node.bin,owner:d.node.u,group:d.node.g,mode:d.node.mode,mtime:d.node.m}))}}for(let i of t.removed??[]){let a=s.get(i);a.links>1&&a.links--,s.get(Ps(i)).c.delete(i.split("/").pop())}if(t.pkgs){n.pkgs={};for(let[i,a]of Object.entries(t.pkgs)){n.pkgs[i]={st:"ii",ver:"1.0",d:i,...a},n.pkgs[i].st!=="ii"&&(e.missing2=[...e.missing2??[],i]);for(let[l,d]of Object.entries(a.conf??{}))n.pkgs[i].st!=="un"&&!s.tryGet(l)&&s.put(l,{data:d});for(let l of a.files??[])n.pkgs[i].st==="ii"&&!s.tryGet(l)?s.put(l,{data:xe+i,bin:!0,mode:493}):n.pkgs[i].st!=="ii"&&s.tryGet(l)&&s.remove(l,null)}}if(t.net){e.net.up.push(...t.net.up??[]),Object.assign(n,structuredClone(t.net));for(let i of n.nics)i.up??=!0}t.lvm&&(n.lvm=structuredClone(t.lvm));for(let i of n.lvm?.lv??[])i.uuid??="5c3e1a72-0b4d-4f6e-9a18-"+(i.name+"cafe0123456").replace(/[^0-9a-f]/g,"0").slice(0,12).padEnd(12,"0"),s.put(`/dev/${i.vg}/${i.name}`,{data:"",mode:432,group:"disk"});for(let[i,a]of Object.entries(t.mounts??{})){s.exists(a)||s.put(a,{type:"d"});let l=s.get(a),d=l.c;if(!wt(s,n,i,a))for(let[c,h]of d)l.c.set(c,h)}if(t.perf&&(n.perf=!0,Object.assign(n,t.perf)),t.auditlog&&Ds(s),t.emergency){n.emergency=!0;for(let i of Object.keys(n.state))if(n.isActive(i)&&i.endsWith(".service")&&!/journald|networkd|resolved|logind|dbus|timesyncd/.test(i)){let a=n.journal.length;n.stop(i),n.journal.length=a,Object.assign(n.st(i),{since:null,exit:null,lastPid:null,cmd:void 0})}}for(let i of t.holds??[]){let a=s.tryGet(i.path);n.open.push({unit:i.unit,pid:i.pid,path:i.path,node:a})}n.sort(),e.ready=Promise.all(r)}var ve=Date.UTC(2026,10,18,9,14,6);function $t(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var me=(e,t)=>t[Math.floor(e()*t.length)],Fs=(e,t)=>{let n=e()*t.reduce((s,o)=>s+o[1],0);for(let[s,o]of t)if((n-=o)<=0)return s;return t[0][0]},lt=e=>Z("%b %e %H:%M:%S",e);function Wo(e,{compromised:t=!1}={}){let n=$t(77),s=[],o=ve-3*864e5-5e6,r=38110,i=[["203.0.113.77",46],["198.51.100.23",17],["203.0.113.142",11],["198.51.100.201",7],["192.0.2.45",4],["198.51.100.9",2]],a=["root","root","root","admin","admin","test","oracle","ubuntu","postgres","git","deploy","user","ftpuser","pi"];for(let l=0;l<412&&(o+=6e4*(.4+n()*20)*(n()<.7?.25:2.2),!(o>ve-9e5));l++){r+=1+Math.floor(n()*5);let d=(c,h)=>s.push(`${lt(o)} ${e} ${c} ${h}`),u=n();if(u<.66){let c=Fs(n,i),h=me(n,a),f=32768+Math.floor(n()*28e3),p=["root","deploy"].includes(h);p||d(`sshd[${r}]:`,`Invalid user ${h} from ${c} port ${f}`),d(`sshd[${r}]:`,`Failed password for ${p?"":"invalid user "}${h} from ${c} port ${f} ssh2`),n()<.4&&d(`sshd[${r}]:`,`Connection closed by ${p?"authenticating":"invalid"} user ${h} ${c} port ${f} [preauth]`)}else if(u<.84)d(`CRON[${r}]:`,"pam_unix(cron:session): session opened for user root(uid=0) by root(uid=0)"),d(`CRON[${r}]:`,"pam_unix(cron:session): session closed for user root");else if(u<.93){let c=me(n,["ops","ops","priya","marcus"]),h={ops:"10.20.4.8",priya:"10.20.4.52",marcus:"10.20.4.66"}[c];d(`sshd[${r}]:`,`Accepted publickey for ${c} from ${h} port ${4e4+Math.floor(n()*9e3)} ssh2: ED25519 SHA256:9fV2mQ0s1Hk7tWcXbR4uYpLzNaE8dJgT3oKiMwSvCqA`),d(`sshd[${r}]:`,`pam_unix(sshd:session): session opened for user ${c}(uid=${{ops:1001,priya:1002,marcus:1003}[c]}) by ${c}(uid=0)`)}else d("sudo:",`     ops : TTY=pts/1 ; PWD=/home/ops ; USER=root ; COMMAND=${me(n,["/usr/bin/systemctl restart nginx","/usr/bin/apt update","/usr/bin/tail /var/log/syslog","/usr/bin/du -sh /srv"])}`)}if(t){let l=Date.UTC(2026,10,18,2,0,0),d=s.filter(f=>Date.parse(f.slice(0,15)+" 2026 UTC")>=l),u=s.slice(0,s.length-d.length),c=[],h=l;for(let f=0;f<38;f++)h+=2e3+Math.floor(n()*4e3),c.push(`${lt(h)} ${e} sshd[${40100+f}]: Failed password for deploy from 198.51.100.201 port ${50100+f*7} ssh2`);return h+=3e3,c.push(`${lt(h)} ${e} sshd[40140]: Accepted password for deploy from 198.51.100.201 port 50522 ssh2`,`${lt(h)} ${e} sshd[40140]: pam_unix(sshd:session): session opened for user deploy(uid=1004) by deploy(uid=0)`,`${lt(h+156e4)} ${e} sshd[40140]: pam_unix(sshd:session): session closed for user deploy`),[...u,...c,...d].join(`
`)+`
`}return s.join(`
`)+`
`}function _s(e,t=1,n=340,s=5){let o=$t(s),r=[],i=ve-t*864e5,a=(t*864e5-6e5)/n,l=[["systemd[1]:",()=>`Started ${me(o,["Daily apt download activities","Session 412 of User ops","Cleanup of Temporary Directories","Rotate log files"])}.`,16],["CRON[41000]:",()=>`(root) CMD (${me(o,["cd / && run-parts --report /etc/cron.hourly","/opt/harbour-sync/bin/sync.sh","test -x /usr/sbin/anacron || run-parts /etc/cron.daily"])})`,20],["harbour-sync[1184]:",()=>me(o,["INFO pulled 14 manifests","INFO nothing to do","WARN depot-north responded slowly (2114 ms)","ERROR upload failed: connection timed out","INFO queue length 3","ERROR manifest 88214 has a bad checksum"]),30],["kernel:",()=>me(o,["[UFW BLOCK] IN=eth0 OUT= SRC=203.0.113.77 DST=10.20.4.17 PROTO=TCP DPT=23","[UFW BLOCK] IN=eth0 OUT= SRC=198.51.100.23 DST=10.20.4.17 PROTO=TCP DPT=445",'audit: type=1400 apparmor="ALLOWED"']),12],["systemd-resolved[612]:",()=>"Clock change detected. Flushing caches.",3],["nginx[934]:",()=>me(o,["reload requested","worker process 936 exited with code 0"]),4],["systemd-networkd[588]:",()=>"eth0: DHCPv4 address 10.20.4.17/24 renewed",4]];for(let d=0;d<n;d++){i+=a*(.3+o()*1.4);let u=Fs(o,l.map(c=>[c,c[2]]));r.push(`${lt(Math.min(i,ve-4e3))} ${e} ${u[0].replace("41000",41e3+d)} ${u[1]()}`)}return r.join(`
`)+`
`}function Bo({compromised:e=!1,n:t=640}={}){let n=$t(21),s=[],o=ve-864e5,r=[["/",200,5120],["/",200,5120],["/schedule",200,8841],["/static/app.css",200,14210],["/static/app.js",200,48211],["/static/logo.svg",304,0],["/api/status",200,96],["/api/status",200,96],["/manifests?depot=north",200,15310],["/login",200,2210],["/favicon.ico",404,162],["/reports/weekly.pdf",200,220114]],i=["/wp-login.php","/.env","/phpmyadmin/","/admin","/.git/config","/backup.zip","/cgi-bin/test"],a=["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36","Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15","Mozilla/5.0 (X11; Linux x86_64; rv:132.0) Gecko/20100101 Firefox/132.0"],l=(d,u,c,h,f)=>s.push([o,`${d} - - [${Z("%d/%b/%Y:%H:%M:%S %z",o)}] "${u} HTTP/1.1" ${c} ${h} "-" "${f}"`]);for(let d=0;d<t&&(o+=864e5/t*(.2+n()*1.6),!(o>ve-6e4));d++)if(n()<.12)l(me(n,["203.0.113.77","198.51.100.23","203.0.113.142"]),"GET "+me(n,i),404,162,me(n,["python-requests/2.31.0","curl/7.88.1","Mozilla/5.0 zgrab/0.x"]));else{let u=me(n,r),c=n()<.025;l("10.20."+me(n,[4,4,6,9])+"."+(20+Math.floor(n()*60)),(u[0]==="/login"&&n()<.5?"POST ":"GET ")+u[0],c?500:u[1],c?580:u[2],me(n,a))}if(e){let d=[[2,11,40,"GET /uploads/",200,1402],[2,12,5,"POST /upload.php",200,88],[2,12,31,"GET /uploads/.thumbs.php",200,12],[2,13,2,"POST /uploads/.thumbs.php",200,431],[2,14,47,"POST /uploads/.thumbs.php",200,2210],[2,19,12,"POST /uploads/.thumbs.php",200,88120],[2,26,55,"GET /uploads/export.tar.gz",200,4811032]];for(let[u,c,h,f,p,g]of d)o=Date.UTC(2026,10,18,u,c,h),l("198.51.100.201",f,p,g,"Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/115.0");s.sort((u,c)=>u[0]-c[0])}return s.map(d=>d[1]).join(`
`)+`
`}var zs=()=>`PNG\r

\0\0\0\rIHDR\0\0\0\0\0Ð\b\0\0\0`+Te(900,3)+"\0\0\0\0IEND®B`",Rn=(e=1200,t=4)=>"ÿØÿà\0JFIF\0\0\0H\0H\0\0"+Te(e,t)+"ÿÙ",Gs=(e="Harbourline Logistics")=>`%PDF-1.7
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
`,Te=(e,t)=>{let n=$t(t),s="";for(let o=0;o<e;o++)s+=String.fromCharCode(Math.floor(n()*256));return s};function qo(){let e=(t,n,s,o=[],r=null,i="")=>({uid:t,gid:t,group:n,groups:[n,...o],home:s,password:r,gecos:i});return{root:e(0,"root","/root",[],null,"root"),learner:e(1e3,"learner","/home/learner",["adm","sudo","analysts"],"shellschool","Learner"),ops:e(1001,"ops","/home/ops",["adm","sudo"],"Tide&Timber-88","Operations"),priya:e(1002,"priya","/home/priya",["analysts"],null,"Priya Raman"),marcus:e(1003,"marcus","/home/marcus",["analysts"],null,"Marcus Oduya"),deploy:e(1004,"deploy","/home/deploy",["www-data"],null,"Deployment"),"www-data":e(33,"www-data","/var/www",[],null,"www-data"),syslog:e(104,"syslog","/nonexistent",["adm"],null,""),nobody:e(65534,"nogroup","/nonexistent"),_groups:{root:0,adm:4,sudo:27,"www-data":33,shadow:42,analysts:1500,learner:1e3,ops:1001,priya:1002,marcus:1003,deploy:1004,syslog:104,nogroup:65534}}}var Nn=`# ~/.bashrc: executed by bash for non-login shells.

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
`;function Ko({host:e="files01",ip:t="10.20.4.17",missing:n=[],compromised:s=!1,admin:o=!1,clock:r,remotes:i}={}){let a=performance.now(),l=r??{t:0,t0:a},d=()=>ve+(performance.now()-l.t0)+l.t,u=new ut({now:d}),c=qo(),h=(E,v=10,A=12)=>Math.min(ve-54e4,ve-E*864e5+(v-9)*36e5+(A-14)*6e4),f=(E,v,A={})=>u.put(E,{data:v,mtime:A.mtime??h(A.d??40),...A}),p=(E,v={})=>u.put(E,{type:"d",mtime:h(v.d??60),...v});for(let E of["/usr","/usr/bin","/usr/sbin","/usr/lib","/usr/local","/usr/local/bin","/usr/share","/usr/share/doc","/usr/share/man","/etc","/home","/opt","/srv","/mnt","/media","/boot","/dev","/proc","/sys","/run","/var","/var/log","/var/lib","/var/cache","/var/spool","/var/spool/cron","/var/backups","/var/www"])p(E);p("/tmp",{mode:1023,d:0}),p("/var/tmp",{mode:1023}),p("/root",{mode:448}),u.put("/bin",{type:"l",target:"usr/bin",mtime:h(60)}),u.put("/sbin",{type:"l",target:"usr/sbin",mtime:h(60)}),u.put("/lib",{type:"l",target:"usr/lib",mtime:h(60)}),yn(u,n,Zt),f("/usr/bin/bash",xe+"bash",{bin:!0,mode:493}),u.put("/usr/bin/sh",{type:"l",target:"dash",mtime:h(60)}),f("/usr/bin/dash",xe+"dash",{bin:!0,mode:493}),f("/usr/bin/python3",xe+"python3",{bin:!0,mode:493}),f("/usr/sbin/sshd",xe,{bin:!0,mode:493}),f("/usr/sbin/nginx",xe,{bin:!0,mode:493}),f("/dev/null","",{mode:438}),f("/proc/version",`Linux version 6.8.0-49-generic (buildd@lcy02) (gcc 13.2.0) #49-Ubuntu SMP PREEMPT_DYNAMIC
`),f("/proc/cpuinfo",[0,1,2,3].map(E=>`processor	: ${E}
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
`),f("/etc/shadow",g.map(E=>`${E}:${["root","learner","ops","priya","marcus","deploy"].includes(E)?"$y$j9T$simulatedhash$"+btoa(E+"x").replace(/=/g,"")+"notarealhash":"*"}:20380:0:99999:7:::`).join(`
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
`),u.put("/etc/nginx/sites-enabled/intranet",{type:"l",target:"../sites-available/intranet",mtime:h(33)}),f("/etc/apt/sources.list",`deb http://archive.ubuntu.test/ubuntu noble main universe
deb http://archive.ubuntu.test/ubuntu noble-updates main universe
`),f("/etc/logrotate.d/nginx",`/var/log/nginx/*.log {
    daily
    rotate 14
    compress
}
`);for(let E of["cron.d","cron.daily","cron.hourly","cron.weekly","ssh/sshd_config.d","default","network","ssl/certs","ssl/private"])p("/etc/"+E);u.get("/etc/ssl/private").mode=456,f("/var/log/auth.log",Wo(e,{compromised:s}),{owner:"syslog",group:"adm",mode:416,d:0,mtime:ve-9e5}),f("/var/log/syslog",_s(e),{owner:"syslog",group:"adm",mode:416,mtime:ve-4e3}),f("/var/log/syslog.1",_s(e,2,220,6),{owner:"syslog",group:"adm",mode:416,d:1}),f("/var/log/nginx/access.log",Bo({compromised:s}),{owner:"www-data",group:"adm",mode:416,mtime:ve-6e4}),f("/var/log/nginx/error.log",`2026/11/18 03:12:09 [error] 936#936: *8812 open() "/srv/www/intranet/favicon.ico" failed (2: No such file or directory), client: 10.20.4.31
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
`,{owner:"deploy",group:"www-data",d:90}),p("/srv/share",{group:"analysts",mode:1533}),f("/srv/share/README.txt",`Shared folder for the analysts group.
Put finished work here. Do not store passwords.
`,{owner:"priya",group:"analysts",d:21}),f("/srv/share/shipments.csv",`id,depot,container,weight_kg,status,date
`+(()=>{let E=$t(9),v="";for(let A=0;A<60;A++)v+=`${8800+A},${me(E,["north","south","east","north"])},HLXU${1e5+Math.floor(E()*899999)},${900+Math.floor(E()*21e3)},${me(E,["delivered","delivered","delivered","in-transit","held"])},2026-11-${String(1+Math.floor(A/4)).padStart(2,"0")}
`;return v})(),{owner:"priya",group:"analysts",mode:436,d:3}),f("/var/backups/passwd.bak",u.get("/etc/passwd").data,{mode:384,d:1}),f("/usr/share/dict/words","abacus able about absent access account actor adapt address admin alarm album alert alias allow alpha anchor angle apple apply april arch archive array arrow audit author backup badge balance banner barrel basic batch beacon berth binary block board bolt border bottle bounce bridge brief browser buffer bundle cable cache canal captain cargo carrier castle chain channel chart check chief cipher circle claim client cloud coast code column command compass console container copy core course crane create credit crew crypto cursor cycle daemon data deck decode default delay delta depot detail device digit direct dock domain double draft drive driver echo edge editor effect email empty engine enter entry error escape event exact exit export extra fabric factor fetch field file filter final find finger firewall flag fleet flood floor focus folder follow force format forward frame freight front garden gate gauge ghost global grant graph green grid group guard guest habit hammer handle harbour hash header height hidden history host hotel hour".split(" ").join(`
`)+`
`,{d:300});let m={owner:"learner"};p("/home/learner",{...m,mode:488,d:0}),f("/home/learner/.bashrc",Nn,{...m,d:40}),f("/home/learner/.profile",`# ~/.profile: executed by the command interpreter for login shells.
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
`,{...m,d:2});for(let E of["Documents","Downloads","Pictures"])p("/home/learner/"+E,{...m,d:3});f("/home/learner/Documents/onboarding.txt",`Day 1: get a laptop, meet the team.
Day 2: Linux 101.
Day 3: find out where the good coffee is.
`,{...m,d:5}),f("/home/learner/Documents/server-list.txt",`files01  10.20.4.17  file shares and sync
web01    10.20.4.20  public website
backup01 10.20.4.60  nightly backups
`,{...m,d:5}),f("/home/learner/Downloads/definitely-not-a-prank.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{...m,d:1});for(let[E,v]of[["ops",488],["priya",493],["marcus",448],["deploy",488]])p("/home/"+E,{owner:E,mode:v,d:6}),f(`/home/${E}/.bashrc`,Nn,{owner:E});f("/home/priya/todo.txt",`- check the held containers
- ask ops to clean up /srv/share
- book leave
`,{owner:"priya",d:2}),f("/home/priya/.bash_history",`ls
cd /srv/share
vim shipments.csv
exit
`,{owner:"priya",mode:384,d:1}),f("/home/ops/restart-notes.txt",`nginx: sudo systemctl restart nginx
`,{owner:"ops",d:9}),f("/root/.bashrc",Nn),f("/root/README",`You are root. Read twice, type once.
`,{d:100});let w=new ot([{pid:1,ppid:0,cmd:"/sbin/init",name:"systemd",mem:.3,rss:13312,vsz:167648,stat:"Ss",time:"0:41"},{pid:2,ppid:0,cmd:"[kthreadd]",name:"kthreadd",mem:0,rss:0,vsz:0},{pid:17,ppid:2,cmd:"[rcu_preempt]",name:"rcu_preempt",mem:0,rss:0,vsz:0,stat:"I",time:"1:02"},{pid:18,ppid:2,cmd:"[migration/0]",name:"migration/0",mem:0,rss:0,vsz:0},{pid:84,ppid:2,cmd:"[kswapd0]",name:"kswapd0",mem:0,rss:0,vsz:0},{pid:391,cmd:"/usr/lib/systemd/systemd-journald",name:"systemd-journal",mem:.6,rss:24320,vsz:66828,stat:"Ss",time:"0:22"},{pid:588,user:"systemd+",cmd:"/usr/lib/systemd/systemd-networkd",name:"systemd-network",mem:.2,rss:9344,vsz:19004,stat:"Ss"},{pid:612,user:"systemd+",cmd:"/usr/lib/systemd/systemd-resolved",name:"systemd-resolve",mem:.3,rss:12928,vsz:21588,stat:"Ss",time:"0:09"},{pid:701,cmd:"/usr/sbin/cron -f -P",name:"cron",mem:0,rss:2816,vsz:6824,stat:"Ss"},{pid:706,user:"message+",cmd:"@dbus-daemon --system --address=systemd: --nofork",name:"dbus-daemon",rss:5120,vsz:9640,stat:"Ss"},{pid:718,user:"syslog",cmd:"/usr/sbin/rsyslogd -n -iNONE",name:"rsyslogd",rss:6272,vsz:222508,stat:"Ssl",time:"0:18"},{pid:733,cmd:"/usr/lib/systemd/systemd-logind",name:"systemd-logind",rss:8832,vsz:18152,stat:"Ss"},{pid:802,cmd:"sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups",name:"sshd",rss:8064,vsz:12020,stat:"Ss",time:"0:33"},{pid:934,cmd:"nginx: master process /usr/sbin/nginx -g daemon on; master_process on;",name:"nginx",rss:2304,vsz:11156,stat:"Ss"},{pid:936,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:51"},{pid:937,ppid:934,user:"www-data",cmd:"nginx: worker process",name:"nginx",mem:.1,rss:5376,vsz:12880,time:"0:49"},{pid:1184,user:"root",cmd:"/usr/bin/python3 /opt/harbour-sync/agent.py --config /etc/harbour-sync/sync.conf",name:"harbour-sync",cpu:1.2,mem:1.4,rss:57344,vsz:214820,stat:"Ssl",time:"12:40"},{pid:1990,user:"ops",cmd:"/usr/lib/systemd/systemd --user",name:"systemd",rss:11264,vsz:20060,stat:"Ss",start:"Nov17"},{pid:2031,ppid:802,cmd:"sshd: ops [priv]",name:"sshd",rss:10240,vsz:14724,stat:"Ss",start:"Nov17"},{pid:2044,ppid:2031,user:"ops",cmd:"sshd: ops@pts/1",name:"sshd",rss:7040,vsz:14984,start:"Nov17"},{pid:2045,ppid:2044,user:"ops",cmd:"-bash",name:"bash",tty:"pts/1",rss:5248,vsz:8736,stat:"Ss+",start:"Nov17"},{pid:2101,ppid:802,cmd:"sshd: learner [priv]",name:"sshd",rss:10368,vsz:14724,stat:"Ss",start:"09:14"},{pid:2113,ppid:2101,user:"learner",cmd:"sshd: learner@pts/0",name:"sshd",rss:7168,vsz:14984,start:"09:14"}],{start:4100}),y={"http://intranet.harbourline.lab/":{body:u.get("/srv/www/intranet/index.html").data},"http://intranet.harbourline.lab/tools/checklist.txt":{type:"text/plain",body:`New server checklist
--------------------
[ ] Who am I, and what may I do?   whoami; id; sudo -l
[ ] What is this machine?          hostname; uname -a; cat /etc/os-release
[ ] What is running?               ps aux; ss -tuln
[ ] Who else is here?              who; last
[ ] Is there space?                df -h; free -h
`},"http://intranet.harbourline.lab/old":{status:301,headers:{Location:"http://intranet.harbourline.lab/"},body:""},"http://coffee.harbourline.lab/":{status:418,type:"text/plain",body:`I'm a teapot, short and stout.
Try the kitchen on floor 2.
`},"http://api.harbourline.lab/v2/status":{type:"application/json",body:`{"status":"ok","depots":{"north":"up","south":"up","east":"degraded"},"queue":3}
`}},b={ip:t,domain:"harbourline.lab",http:y,dns:{"intranet.harbourline.lab":"10.20.4.17","api.harbourline.lab":"10.20.4.25","coffee.harbourline.lab":"10.20.4.25",coffee:"10.20.4.25","files01.harbourline.lab":"10.20.4.17",files01:"10.20.4.17","web01.harbourline.lab":"10.20.4.20",web01:"10.20.4.20","backup01.harbourline.lab":"10.20.4.60",backup01:"10.20.4.60"},up:["10.20.4.1","10.20.4.17","10.20.4.20","10.20.4.60","10.20.4.8"],listen:[{proto:"udp",addr:"127.0.0.53",port:53,name:"systemd-resolve",pid:612},{proto:"tcp",addr:"0.0.0.0",port:22,name:"sshd",pid:802},{proto:"tcp",addr:"0.0.0.0",port:80,name:"nginx",pid:934},{proto:"tcp",addr:"127.0.0.1",port:8712,name:"harbour-sync",pid:1184}],remote:{}};if(e!=="backup01"){let E=new ut({now:d});for(let v of["/usr","/etc","/home","/tmp","/var","/backups"])E.put(v,{type:"d",mtime:h(90)});yn(E,[],Zt),E.put("/home/learner",{type:"d",owner:"learner",mode:488,mtime:h(3)}),E.put("/home/learner/readme.txt",{data:`backup01 keeps nightly copies of every server.
This week's set is in /backups.
`,owner:"learner",mtime:h(3)}),E.put("/etc/hostname",{data:`backup01
`}),E.put("/etc/passwd",{data:u.get("/etc/passwd").data});for(let v=1;v<=5;v++)E.put(`/backups/files01-2026-11-${12+v}.tar.gz`,{data:"\b\0"+Te(2e3+v*77,40+v),bin:!0,mtime:h(6-v,3,0)});E.put("/backups/SHA256SUMS",{data:`see the weekly report
`,mtime:h(1,3,5)}),b.remote={"backup01.harbourline.lab":{host:"backup01",vfs:E,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"},backup01:{host:"backup01",vfs:E,users:{learner:c.learner},fingerprint:"SHA256:Qm8rT1vYwH3kLzXcN5bJfUe7dPaSgR2iOoV9tMnWlEs"}}}let x={vfs:u,users:c,procs:w,net:b,now:d,host:e,skip:E=>{l.t+=E}};js(x,{admin:o});let S=E=>"SHA256:"+btoa(E+"harbourline-host-key-0123456789").replace(/[=+/]/g,"x").slice(0,43);b.self={host:e,vfs:u,users:c,procs:w,net:b,sys:x.sys,fingerprint:S(e)};for(let[E,v]of Object.entries(i??{})){let A=Vo({...v,world:{admin:!0,...v.world,host:E,ip:v.ip,clock:l}}),L={host:E,vfs:A.vfs,users:A.users,procs:A.procs,net:A.net,sys:A.sys,via:v.via,fingerprint:S(E),hostkey:v.hostkey,ready:A.ready};A.net.self=L,b.remote[E]=L,b.remote[E+".harbourline.lab"]=L,b.dns[E]=b.dns[E+".harbourline.lab"]=v.ip,b.up.push(v.ip)}return x}function Vo(e){let t=Ko({...e.world??{},remotes:e.remotes}),n=e.user??"learner";for(let[s,o]of Object.entries(e.users??{}))o&&!t.users[s]&&(t.users[s]={...o,groups:[s],group:s,home:o.home??"/home/"+s});for(let s of e.files??[])s.link?t.vfs.put(s.path,{type:"l",target:s.link,owner:s.owner??n}):t.vfs.put(s.path,{type:s.dir?"d":"f",bin:s.binary||void 0,data:s.b64?atob(s.b64):s.binary?s.content.replace(/%NOISE(\d*)%/g,(o,r)=>Te(300,+r||1)):s.content??"",owner:s.owner??n,group:s.group,mode:s.mode?parseInt(s.mode,8):void 0,mtime:t.now()-(s.age??1)*864e5});for(let s of e.procs??[])t.procs.add(s);e.conns&&(t.net.conns=e.conns);for(let s of Object.keys(e.users??{}))if(e.users[s]&&!e.users[s].keep){let o=t.users[s];o&&o.uid===e.users[s].uid&&!t.users._groups[s]&&delete t.users[s]}return Us(t,e),t.missing=t.missing2,t}var nt=(e,t,n="")=>"MZ\0\0\0\0\0\0\0ÿÿ\0\0¸\0\0\0\0\0\0\0@\0"+"\0".repeat(34)+`\0\0\0º\0´	Í!¸LÍ!This program cannot be run in DOS mode.\r\r
$\0\0\0\0\0\0\0PE\0\0d\0`+Te(e,t)+n+Te(Math.floor(e/2),t+1),In=()=>"PK\0\0\0\b\0"+Te(700,31);function ki({infected:e=!1}={}){let t=performance.now(),n=()=>ve+(performance.now()-t),s=new ut({now:n}),o=w=>ve-w*864e5,r=(w,y={})=>s.put(w,{type:"d",owner:"mira",mtime:o(y.d??90),...y}),i=(w,y,b={})=>{let x=s.put(w,{data:y,owner:"mira",mtime:o(b.d??12),bin:/[\0\x80-\x9f]/.test(y),...b});return b.pub&&(x.pub=b.pub),x},a="/C/Users/mira";for(let w of["/C","/C/Windows","/C/Windows/System32","/C/Windows/System32/drivers/etc","/C/Program Files","/C/Users","/C/Users/Public",a,a+"/Desktop",a+"/Documents",a+"/Downloads",a+"/Pictures",a+"/Music",a+"/AppData",a+"/AppData/Local",a+"/AppData/Roaming","/C/$Recycle.Bin"])r(w);let l="Operating system";for(let[w,y]of[["svchost.exe",5],["lsass.exe",6],["csrss.exe",7],["services.exe",8],["winlogon.exe",9],["smss.exe",10],["wininit.exe",11],["dwm.exe",12],["cmd.exe",13],["kernel32.dll",14],["ntdll.dll",15]])i("/C/Windows/System32/"+w,nt(900,y),{owner:"SYSTEM",d:60,pub:l});i("/C/Windows/explorer.exe",nt(900,16),{owner:"SYSTEM",d:60,pub:l}),i("/C/Windows/System32/drivers/etc/hosts",`# hosts
127.0.0.1 localhost
`,{owner:"SYSTEM",d:200});for(let[w,y,b,x]of[["Tidebrowser","browser.exe","Tide Software",20],["DocWriter","docwriter.exe","DocWriter Ltd",21],["Mailbox","mailbox.exe","Tide Software",22],["Tunes","tunes.exe","Lantern Audio",23]])i(`/C/Program Files/${w}/${y}`,nt(1100,x),{d:80,pub:b});i(a+"/Documents/minutes-november.docx",In(),{d:6}),i(a+"/Documents/quarterly-report.xlsx",In(),{d:9}),i(a+"/Documents/to-do.txt",`Ring the depot about container 88214
Book the dentist
Ask IT why this laptop is so slow
`,{d:1}),i(a+"/Pictures/berth4.jpg",Rn(1500,4),{d:40}),i(a+"/Pictures/team.png",zs(),{d:70}),i(a+"/Music/harbour-lights.mp3","ID3\0\0"+Te(900,17),{d:100}),i(a+"/Downloads/manual-berth-crane.pdf",Gs("Berth crane manual"),{d:20}),i(a+"/Downloads/photo-0417.jpg",Rn(1200,6),{d:8}),i(a+"/Downloads/price-list.zip",In(),{d:14}),i(a+"/Downloads/readme-first.txt",`Hi Mira, the invoice you asked about is attached.
Open it today please, the payment is late!
`,{d:0}),i(a+"/Downloads/invoice-4471.pdf",nt(330,25,"\0\0\0\0open_document_decoy\0http://203.0.113.50/gate\0SHELLSCHOOL{names_lie_bytes_dont}\0\0\0"),{d:0}),i(a+"/Downloads/free-ram.exe",nt(400,26),{d:3}),i(a+"/Desktop/DO NOT OPEN.url",`[InternetShortcut]
URL=https://www.youtube.com/watch?v=dQw4w9WgXcQ
`,{d:2}),i(a+"/AppData/Local/WeatherNow/weather.exe",nt(700,27),{d:5}),i(a+"/AppData/Local/WeatherNow/settings.json",`{"city":"Harbourline","units":"c"}
`,{d:5}),i(a+"/AppData/Local/Tidebrowser/User Data/Saved Logins.db","SQLite format 3\0"+Te(900,28),{d:0});let d=(w,y,b={})=>({pid:w,ppid:740,name:"svchost.exe",cmd:`svchost.exe -k ${y}`,user:"SYSTEM",path:"/C/Windows/System32/svchost.exe",pub:l,desc:`Host for system services (${y})`,rss:9e3+w*37%3e4,threads:6+w%14,...b}),u=(w,y,b,x,S={})=>({pid:w,ppid:y,name:b,cmd:b,user:"SYSTEM",path:"/C/Windows/System32/"+b,pub:l,desc:x,rss:6e3+w*53%22e3,threads:4+w%12,...S}),c=(w,y,b,x,S,E,v={})=>({pid:w,ppid:y,name:b,cmd:b,user:"mira",path:x+"/"+b,pub:S,desc:E,rss:9e4,threads:24,...v}),h="/C/Program Files/Tidebrowser",f=[{pid:4,ppid:0,name:"System",cmd:"System",user:"SYSTEM",rss:140,threads:212,cpu:.4,pub:l,desc:"The kernel itself"},u(412,4,"smss.exe","Starts user sessions"),u(596,412,"csrss.exe","Core part of the desktop system"),u(668,412,"wininit.exe","Starts the background system"),u(700,412,"winlogon.exe","Handles signing in"),u(740,668,"services.exe","Starts and stops every service"),u(764,668,"lsass.exe","Checks passwords and permissions",{rss:19800,threads:11}),d(872,"DcomLaunch"),d(960,"RPCSS",{user:"NETWORK"}),d(1064,"netsvcs",{rss:58e3,threads:61,cpu:.6}),d(1120,"LocalService",{user:"LOCAL"}),d(1236,"NetworkService",{user:"NETWORK"}),d(1388,"LocalSystemNetworkRestricted"),d(1572,"WbioSvcGroup"),d(1844,"print"),u(1184,700,"dwm.exe","Draws every window on the screen",{rss:74e3,cpu:1.4,user:"DWM"}),{pid:2210,ppid:740,name:"searchindex.exe",cmd:"searchindex.exe",user:"SYSTEM",path:"/C/Windows/System32/searchindex.exe",pub:l,desc:"Builds the search index",rss:41e3,threads:18,disk:.4,cpu:.5},{pid:2388,ppid:740,name:"harbourguard.exe",cmd:"harbourguard.exe",user:"SYSTEM",path:"/C/Program Files/HarbourGuard/harbourguard.exe",pub:"Lantern Security",desc:"Antivirus. Last updated 214 days ago",rss:121e3,threads:32,cpu:.8},{pid:3020,ppid:2980,name:"explorer.exe",cmd:"explorer.exe",user:"mira",path:"/C/Windows/explorer.exe",pub:l,desc:"The desktop, taskbar and file windows",rss:98e3,threads:58,cpu:.7},c(4112,3020,"browser.exe",h,"Tide Software","Tidebrowser",{rss:312e3,threads:38,cpu:2.2,net:1.2}),c(4180,4112,"browser.exe",h,"Tide Software","Tidebrowser: graphics",{rss:14e4,cpu:.8}),c(4236,4112,"browser.exe",h,"Tide Software",'Tidebrowser: tab "Depot rota"',{rss:204e3,cpu:1.1}),c(4304,4112,"browser.exe",h,"Tide Software",'Tidebrowser: tab "Lunch menu"',{rss:166e3}),c(4520,3020,"mailbox.exe","/C/Program Files/Mailbox","Tide Software","Mailbox",{rss:188e3,net:.1,threads:31}),c(4688,3020,"docwriter.exe","/C/Program Files/DocWriter","DocWriter Ltd","DocWriter: minutes-november.docx",{rss:154e3}),c(4932,3020,"tunes.exe","/C/Program Files/Tunes","Lantern Audio","Tunes",{rss:76e3,cpu:.9})],p=new ot(f.map(w=>({cpu:0,...w})),{start:5200,critical:["System","smss.exe","csrss.exe","wininit.exe","winlogon.exe","services.exe","lsass.exe"]}),g=[{name:"Mailbox",pub:"Tide Software",cmd:"C:\\Program Files\\Mailbox\\mailbox.exe",impact:"Low"},{name:"Tunes helper",pub:"Lantern Audio",cmd:"C:\\Program Files\\Tunes\\tunes.exe /tray",impact:"Medium"},{name:"HarbourGuard",pub:"Lantern Security",cmd:"C:\\Program Files\\HarbourGuard\\harbourguard.exe",impact:"High"}];if(e){let w=a+"/AppData/Roaming/Updater";i(w+"/svch0st.exe",nt(800,41,"\0\0pool=203.0.113.50:3333\0user=wallet-77\0threads=6\0SHELLSCHOOL{one_zero_too_many}\0\0"),{d:0}),i(w+"/config.ini",`[pool]
host=203.0.113.50
port=3333
max_cpu=80
`,{d:0}),g.splice(1,0,{name:"System Updater",pub:null,cmd:"C:\\Users\\mira\\AppData\\Roaming\\Updater\\svch0st.exe",impact:"High"});let y=p.add({pid:5012,ppid:4688,name:"powershell.exe",cmd:"powershell.exe -WindowStyle Hidden",user:"mira",path:"/C/Windows/System32/powershell.exe",pub:l,desc:"Command shell, running with no window",rss:61e3,threads:14,cpu:.6}),b=()=>p.add({pid:p.next+=14,ppid:y.pid,name:"svch0st.exe",cmd:"svch0st.exe",user:"mira",path:w+"/svch0st.exe",desc:"",rss:402e3,threads:6,cpu:78,net:1.8,onKill:()=>{p.get(y.pid)&&setTimeout(()=>{p.get(y.pid)&&(b(),m.onRespawn?.())},3500)}}),x=b();x.pid=5044}let m={skin:"ws",vfs:s,procs:p,startup:g,now:n,user:"mira",userLabel:"Mira",host:"WS-07",home:a,users:{mira:{uid:1e3,gid:1e3,group:"mira",groups:["mira"],home:a},root:{uid:0,gid:0,group:"root",groups:["root"],home:"/C"}},places:[["Home",a],["Desktop",a+"/Desktop"],["Documents",a+"/Documents"],["Downloads",a+"/Downloads"],["Pictures",a+"/Pictures"],["C:","/C"],["Recycle Bin","/C/$Recycle.Bin"]],assoc:{"weather.exe":"weather","free-ram.exe":"freeram"}};return m}var Se=null,Vt=!0;try{Vt=localStorage.getItem("ss-sound")!=="off"}catch{}var Si=()=>Vt;function Mi(e){Vt=e;try{localStorage.setItem("ss-sound",e?"on":"off")}catch{}e&&Ue("tick")}var Le=(e,t,n,s="sine",o=.05,r)=>{let i=Se.createOscillator(),a=Se.createGain();i.type=s,i.frequency.setValueAtTime(e,t),r&&i.frequency.exponentialRampToValueAtTime(r,t+n),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(o,t+.006),a.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(a).connect(Se.destination),i.start(t),i.stop(t+n+.02)},Hs=(e,t,n,s)=>{let o=Se.createBufferSource(),r=Se.createBuffer(1,Math.ceil(Se.sampleRate*t),Se.sampleRate),i=r.getChannelData(0);for(let d=0;d<i.length;d++)i[d]=(Math.random()*2-1)*(1-d/i.length);o.buffer=r;let a=Se.createBiquadFilter();a.type="bandpass",a.frequency.value=n;let l=Se.createGain();l.gain.value=s,o.connect(a).connect(l).connect(Se.destination),o.start(e)},Yo={tick:e=>Le(1400,e,.03,"triangle",.02),open:e=>Le(320,e,.12,"sine",.03,620),close:e=>Le(520,e,.1,"sine",.025,260),snap:e=>{Hs(e,.05,2600,.16),Le(180,e,.07,"triangle",.08,90)},bad:e=>{Le(200,e,.12,"square",.02),Le(160,e+.1,.16,"square",.02)},good:e=>{Le(660,e,.16,"sine",.05),Le(990,e+.08,.24,"sine",.05)},win:e=>[523,659,784,1047,1319].forEach((t,n)=>Le(t,e+n*.085,.42,"triangle",.05)),beep:e=>Le(1e3,e,.16,"square",.03),beep3:e=>[0,.3,.6].forEach(t=>Le(1e3,e+t,.18,"square",.03)),rabbit:e=>[392,523,494,740,698,988].forEach((t,n)=>Le(t,e+n*.07,.16,"triangle",.045)),fan:e=>Hs(e,1.4,420,.05)};function Ue(e){if(Vt)try{Se??=new(window.AudioContext||window.webkitAudioContext),Se.state==="suspended"&&Se.resume(),Yo[e]?.(Se.currentTime+.005)}catch{}}var Zo=e=>new TextEncoder().encode(e).length;function dt(e,{ext:t=!1,fixed:n=!1,i:s=!1,flags:o=""}={}){if(n)e=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");else{let r="",i=0;for(;i<e.length;){let a=e[i];if(a==="["){let l=i+1;for(e[l]==="^"&&l++,e[l]==="]"&&l++;l<e.length&&e[l]!=="]";)e[l]==="["&&e[l+1]===":"&&(l=e.indexOf(":]",l)+1),l++;if(l>=e.length)throw new H("grep: Unmatched [, [^, [:, [., or [=",2);r+="["+zn(e.slice(i+1,l)).replace(/\\(?![sdw\][-])/g,"\\\\").replace(/^(\^?)\]/,"$1\\]")+"]",i=l+1;continue}if(a==="\\"){let l=e[i+1]??"";i+=2,!t&&"(){}|+?".includes(l)&&l?r+=l:l==="<"||l===">"?r+="\\b":r+="\\"+l;continue}!t&&"(){}|+?".includes(a)?r+="\\"+a:!t&&a==="*"&&(r===""||r==="^")?r+="\\*":r+=a,i++}e=r}try{return new RegExp(e,o+(s?"i":""))}catch{throw new H("Invalid regular expression",2)}}$.cat=e=>{let[t,n]=I(e,"nbsAETv",{number:"n","number-nonblank":"b","squeeze-blank":"s","show-all":"A"}),s=e.input(n);t.A&&(t.E=t.T=!0);let o=0,r=!1;for(let{text:i}of s){if(!(t.n||t.b||t.s||t.E||t.T)){e.out(i);continue}for(let a of le(i))t.s&&a===""&&r||(r=a==="",t.T&&(a=a.replace(/\t/g,"^I").replace(/\r/g,"^M")),e.out(((t.b?a!=="":t.n)?String(++o).padStart(6)+"	":"")+a+(t.E?"$":"")+`
`))}return s.bad};$.tac=e=>{let t=e.input(e.args);for(let{text:n}of t)e.out(le(n).reverse().map(s=>s+`
`).join(""));return t.bad};$.rev=e=>{let t=e.input(e.args);for(let{text:n}of t)e.out(le(n).map(s=>[...s].reverse().join("")+`
`).join(""));return t.bad};var qs=e=>async t=>{let n=t.args.map((d,u)=>/^-\d+$/.test(d)&&!/^-[nc]$/.test(t.args[u-1]??"")?"-n"+d.slice(1):d),[s,o]=I({...t,args:n},"n:c:qvfF",{"lines:":"n","bytes:":"c",follow:"f"}),r=String(s.n??"10"),i=parseInt(r.replace("+",""),10);if(Number.isNaN(i))throw new H(`${t.name}: invalid number of lines: '${s.n}'`);let a=t.input(o),l=!0;for(let{name:d,text:u,path:c}of a){if((a.length>1||s.v)&&!s.q&&t.out(`${l?"":`
`}==> ${d==="-"?"standard input":d} <==
`),l=!1,s.c){let p=+s.c;t.out(e?u.slice(-p):u.slice(0,p));continue}let h=le(u),f=e?r[0]==="+"?h.slice(i-1):i?h.slice(-i):[]:(i<0,h.slice(0,i));if(t.out(f.map(p=>p+`
`).join("")),e&&(s.f||s.F)&&c){let p=u.length;for(;;){await t.wait(400);let g=t.vfs.read(c,t.who);g.length>p&&t.out(g.slice(p)),p=g.length}}}return a.bad};$.head=qs(!1);$.tail=qs(!0);$.less=async e=>{let[,t]=I(e,"NSRiFX");if(!t.length&&e.stdin==null)return e.err(`Missing filename ("less --help" for help)
`),1;let n=e.input(t);if(!n.length)return 1;let s=n.map(o=>o.text).join("");return e.tty&&e.term?await e.term.pager(s,{title:t[0]??"(standard input)",numbers:e.args.includes("-N")}):e.out(s),n.bad};$.more=$.less;$.wc=e=>{let[t,n]=I(e,"lwcmL",{lines:"l",words:"w",bytes:"c",chars:"m"}),s=!(t.l||t.w||t.c||t.m||t.L),o=e.input(n),r=o.map(({name:d,text:u})=>({name:d,l:(u.match(/\n/g)||[]).length,w:(u.match(/\S+/g)||[]).length,c:Zo(u),m:[...u].length,L:Math.max(0,...le(u).map(c=>c.length))}));r.length>1&&r.push(r.reduce((d,u)=>({name:"total",l:d.l+u.l,w:d.w+u.w,c:d.c+u.c,m:d.m+u.m,L:Math.max(d.L,u.L)})));let i=["l","w","m","c","L"].filter(d=>t[d]||s&&d!=="m"&&d!=="L"),a=i.length===1&&r.length===1,l=n.length||a?Math.max(1,...r.flatMap(d=>i.map(u=>String(d[u]).length))):7;return e.out(r.map(d=>i.map(u=>String(d[u]).padStart(a?0:l)).join(" ")+(d.name==="-"?"":" "+d.name)+`
`).join("")),o.bad};$.nl=e=>{let[t,n]=I(e,"b:w:"),s=e.input(n),o=0;for(let{text:r}of s)e.out(le(r).map(i=>(i||t.b==="a"?String(++o).padStart(+(t.w??6))+"	"+i:" ".repeat(+(t.w??6)+1)+i)+`
`).join(""));return s.bad};$.fold=e=>{let[t,n]=I(e,"w:s"),s=+(t.w??80),o=e.input(n);for(let{text:r}of o)for(let i of le(r)){for(;i.length>s;){let a=s;if(t.s){let l=i.lastIndexOf(" ",s-1);l>0&&(a=l+1)}e.out(i.slice(0,a)+`
`),i=i.slice(a)}e.out(i+`
`)}return o.bad};$.grep=e=>{let n=e.args.map(w=>/^-\d+$/.test(w)?"-C"+w.slice(1):w),[s,o]=I({...e,args:n},"ivnclLrRwxqohHsEFGPaA:B:C:m:e:f:I",{"ignore-case":"i","invert-match":"v","line-number":"n",count:"c","files-with-matches":"l",recursive:"r","word-regexp":"w","only-matching":"o",quiet:"q",color:"color","color:":"color","include:":"inc","exclude:":"exc","exclude-dir:":"exd","extended-regexp":"E","fixed-strings":"F","max-count:":"m","no-filename":"h","context:":"C","after-context:":"A","before-context:":"B"},{code:2}),r=s.e!==void 0?[s.e]:s.f?le(e.vfs.read(e.abs(s.f),e.who)):null;if(!r){if(!o.length)throw new H(`Usage: grep [OPTION]... PATTERNS [FILE]...
Try 'grep --help' for more information.`,2);r=o.shift().split(`
`)}let i=s.E||s.P||e.name==="egrep",a=r.map(w=>{let y=dt(w,{ext:i,fixed:s.F||e.name==="fgrep",i:s.i,flags:"g"});return s.w&&(y=new RegExp(`(?<!\\w)(?:${y.source})(?!\\w)`,y.flags)),s.x&&(y=new RegExp(`^(?:${y.source})$`,y.flags)),y}),l=s.r||s.R,d=e.tty&&s.color!=="never"||s.color==="always",u=1,c=0,h=[];if(e.sh.note("grep",r.join("|")),l)for(let w of o.length?o:["."]){let y=e.abs(w);if(!e.vfs.exists(y)){e.err(`grep: ${w}: No such file or directory
`),c=2;continue}let b=x=>w==="."&&!o.length?x.slice(y.length+1):w.replace(/\/$/,"")+x.slice(y.length);for(let x of e.vfs.descend(y,e.who,0,S=>{s.s||e.err(`grep: ${b(S)}: Permission denied
`),c=2})){if(x.node.t!=="f")continue;let S=J(x.path);if(!(s.inc&&!qe(s.inc).test(S))&&!(s.exc&&qe(s.exc).test(S))&&!(s.exd&&x.path.slice(y.length).split("/").some(E=>qe(s.exd).test(E))))try{h.push({name:b(x.path),text:e.vfs.read(x.path,e.who),bin:x.node.bin,path:x.path})}catch(E){s.s||e.err(`grep: ${b(x.path)}: ${E.message}
`),c=2}}}else{for(let y of o)e.vfs.tryGet(e.abs(y),{who:e.who})?.t==="d"&&(e.err(`grep: ${y}: Is a directory
`),c=2);let w=e.input(o.filter(y=>e.vfs.tryGet(e.abs(y),{who:e.who})?.t!=="d").length||!o.length?o.filter(y=>e.vfs.tryGet(e.abs(y),{who:e.who})?.t!=="d"):["/dev/null_"]);w.bad&&(c=2),h.push(...o.length&&!w.length?[]:w)}let f=!s.h&&(s.H||l||o.length>1),p=+(s.A??s.C??0),g=+(s.B??s.C??0),m=!1;for(let{name:w,text:y,bin:b}of h){let x=le(y),S=[];for(let T=0;T<x.length&&!(a.some(k=>(k.lastIndex=0,k.test(x[T])))!==!!s.v&&(S.push(T),s.m&&S.length>=+s.m));T++);if(S.length&&(u=0),s.q)continue;let E=w==="-"?"(standard input)":w,v=(T,F)=>(f?d?q.mag+E+q.r+q.cyn+F+q.r:E+F:"")+(s.n?d?q.grn+(T+1)+q.r+q.cyn+F+q.r:T+1+F:"");if(s.l){S.length&&e.out(E+`
`);continue}if(s.L){S.length||e.out(E+`
`);continue}if(s.c){e.out((f?E+":":"")+S.length+`
`);continue}if(b&&S.length&&!s.a){e.out(`grep: ${E}: binary file matches
`);continue}if(s.o){for(let T of S)for(let F of a)for(let k of x[T].matchAll(new RegExp(F.source,F.flags)))k[0]&&e.out(v(T,":")+(d?q.red+k[0]+q.r:k[0])+`
`);continue}let A=new Set(S),L=-1,D=T=>{if(!d||s.v)return T;for(let F of a)T=T.replace(F,k=>k&&q.red+k+q.r);return T};if(!p&&!g)e.out(S.map(T=>v(T,":")+D(x[T])+`
`).join(""));else for(let T of S)for(let F=Math.max(0,T-g);F<=Math.min(x.length-1,T+p);F++)F<=L||((L>=0&&F>L+1||L<0&&m)&&e.out((d?q.cyn:"")+"--"+(d?q.r:"")+`
`),e.out(A.has(F)?v(F,":")+D(x[F])+`
`:v(F,"-")+x[F]+`
`),L=F,m=!0)}return u===0?0:c||u};$.egrep=$.grep;$.fgrep=$.grep;var Dn=e=>{let t=/^\s*(-?\d*\.?\d+)/.exec(e);return t?+t[1]:0},Ws=e=>{let t=/^\s*(-?\d*\.?\d+)([KMGTP]?)/i.exec(e);return t?+t[1]*1024**("KMGTP".indexOf((t[2]||"").toUpperCase())+1||0):0};$.sort=e=>{let[t,n]=I(e,"nrufhVbk:t:o:cM",{"numeric-sort":"n",reverse:"r",unique:"u","ignore-case":"f","human-numeric-sort":"h","key:":"k","field-separator:":"t","output:":"o","version-sort":"V"},{code:2}),s=e.input(n),o=s.flatMap(m=>le(m.text)),r=t.k&&/^(\d+)(?:\.\d+)?([a-zA-Z]*)(?:,(\d+)([a-zA-Z]*))?$/.exec(t.k);if(t.k&&!r)throw new H(`sort: invalid number at field start: invalid count at start of '${t.k}'`,2);let i=r?r[2]+(r[4]??""):"",a=t.n||/n/.test(i),l=t.h||/h/.test(i),d=t.r||/r/.test(i),u=m=>r?(t.t?m.split(t.t==="\\t"?"	":t.t):m.trim().split(/\s+/)).slice(+r[1]-1,r[3]?+r[3]:void 0).join(t.t??" "):m,c=m=>m.toLowerCase().replace(/[^a-z0-9]/gi,""),h=(m,w)=>{let y=c(m),b=c(w);return y<b?-1:y>b||m<w?1:m>w?-1:0},f=m=>m.split(/(\d+)/).map(w=>/^\d+$/.test(w)?w.padStart(12,"0"):w).join(""),p=(m,w)=>{let y=u(m),b=u(w);return a?Dn(y)-Dn(b):l?Ws(y)-Ws(b):t.V?f(y)<f(b)?-1:f(y)>f(b)?1:0:t.f?h(y.toLowerCase(),b.toLowerCase()):h(y,b)};if(t.c){for(let m=1;m<o.length;m++)if(p(o[m-1],o[m])>0)return e.err(`sort: ${n[0]??"-"}:${m+1}: disorder: ${o[m]}
`),1;return 0}o.sort((m,w)=>(d?-1:1)*(p(m,w)||0)||(r||a||l?(d?-1:1)*h(m,w):0)),t.u&&(o=o.filter((m,w)=>!w||p(o[w-1],m)!==0));let g=o.map(m=>m+`
`).join("");return t.o?e.vfs.write(e.abs(t.o),g,e.who):e.out(g),s.bad?2:0};$.uniq=e=>{let[t,n]=I(e,"cduif:",{count:"c",repeated:"d",unique:"u","ignore-case":"i"}),s=e.input(n.slice(0,1)),o=[],r=i=>(t.f&&(i=i.trim().split(/\s+/).slice(+t.f).join(" ")),t.i?i.toLowerCase():i);for(let i of le(s[0]?.text??""))o.length&&r(o.at(-1)[0])===r(i)?o.at(-1)[1]++:o.push([i,1]);return e.out(o.filter(([,i])=>(!t.d||i>1)&&(!t.u||i===1)).map(([i,a])=>(t.c?String(a).padStart(7)+" ":"")+i+`
`).join("")),s.bad};var Xo=(e,t)=>{let n=t.split(",").map(s=>{let o=/^(\d*)(-?)(\d*)$/.exec(s);if(!o||!o[1]&&!o[3])throw new H(`cut: invalid field range
Try 'cut --help' for more information.`);return o[2]?[+(o[1]||1),+(o[3]||1/0)]:[+o[1],+o[1]]});if(n.some(([s])=>s===0))throw new H(`cut: fields are numbered from 1
Try 'cut --help' for more information.`);return s=>n.some(([o,r])=>s>=o&&s<=r)};$.cut=e=>{let[t,n]=I(e,"d:f:c:b:s",{"delimiter:":"d","fields:":"f","characters:":"c","output-delimiter:":"od",complement:"comp","only-delimited":"s"}),s=t.f??t.c??t.b;if(!s)throw new H(`cut: you must specify a list of bytes, characters, or fields
Try 'cut --help' for more information.`);if(t.d&&t.d.length>1)throw new H(`cut: the delimiter must be a single character
Try 'cut --help' for more information.`);let o=Xo(e,s),r=t.comp?l=>!o(l):o,i=t.d??"	",a=e.input(n);for(let{text:l}of a)e.out(le(l).filter(d=>!(t.f&&t.s&&!d.includes(i))).map(d=>(t.f?d.includes(i)?d.split(i).filter((u,c)=>r(c+1)).join(t.od??i):d:[...d].filter((u,c)=>r(c+1)).join(""))+`
`).join(""));return a.bad};$.paste=e=>{let[t,n]=I(e,"d:s"),s=e.input(n),o=t.d??"	",r=s.map(i=>le(i.text));return t.s?e.out(r.map(i=>i.join(o)+`
`).join("")):e.out(Array.from({length:Math.max(0,...r.map(i=>i.length))},(i,a)=>r.map(l=>l[a]??"").join(o)+`
`).join("")),s.bad};$.tr=e=>{let[t,n]=I(e,"dscC",{delete:"d","squeeze-repeats":"s",complement:"c"});if(!n.length)throw new H(`tr: missing operand
Try 'tr --help' for more information.`);if(n.length<2&&!t.d&&!t.s)throw new H(`tr: missing operand after '${n[0]}'
Two strings must be given when translating.
Try 'tr --help' for more information.`);let s=f=>{f=f.replace(/\[:(\w+):\]/g,(m,w)=>({lower:"a-z",upper:"A-Z",digit:"0-9",alpha:"A-Za-z",alnum:"A-Za-z0-9",space:` 	
\r\f\v`,blank:" 	",punct:"!-/:-@[-`{-~"})[w]??"").replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/\\r/g,"\r").replace(/\\\\/g,"\\");let p=[...f],g=[];for(let m=0;m<p.length;m++)if(p[m+1]==="-"&&p[m+2]){for(let w=p[m].charCodeAt(0);w<=p[m+2].charCodeAt(0);w++)g.push(String.fromCharCode(w));m+=2}else g.push(p[m]);return g},o=s(n[0]),r=n[1]?s(n[1]):[],i=new Set(o),a=t.c||t.C,l=f=>i.has(f)!==!!a,d=new Map;r.length&&!a&&o.forEach((f,p)=>{d.has(f)||d.set(f,r[Math.min(p,r.length-1)])});let u="",c=null,h=t.s?r.length&&!t.d?new Set(r):r.length?new Set(r):null:null;for(let f of e.stdin??""){let p=f;if(t.d){if(l(f))continue}else r.length&&l(f)&&(p=a?r.at(-1):d.get(f));t.s&&p===c&&(h?h.has(p):l(p))||(u+=p,c=p)}e.out(u)};$.tee=e=>{let[t,n]=I(e,"a",{append:"a"}),s=e.stdin??"",o=0;for(let r of n)try{e.vfs.write(e.abs(r),s,e.who,{append:!!t.a}),e.sh.note("wrote",e.abs(r))}catch(i){e.err(`tee: ${r}: ${i.message}
`),o=1}return e.out(s),o};$.column=e=>{let[t,n]=I(e,"ts:",{table:"t"}),o=e.input(n).flatMap(i=>le(i.text)).filter(Boolean).map(i=>t.s?i.split(t.s):i.trim().split(/\s+/));if(!t.t){e.out(o.map(i=>i.join(" ")+`
`).join(""));return}let r=[];o.forEach(i=>i.forEach((a,l)=>{r[l]=Math.max(r[l]??0,a.length)})),e.out(o.map(i=>i.map((a,l)=>l===i.length-1?a:a.padEnd(r[l]+2)).join("")+`
`).join(""))};$.comm=e=>{let[t,n]=I(e,"123"),[s,o]=e.input(n).map(d=>le(d.text));if(!o)return 1;let r=0,i=0,a=t[1]?"":"	",l=a+(t[2]?"":"	");for(;r<s.length||i<o.length;)i>=o.length||r<s.length&&s[r]<o[i]?(t[1]||e.out(s[r]+`
`),r++):r>=s.length||o[i]<s[r]?(t[2]||e.out(a+o[i]+`
`),i++):(t[3]||e.out(l+s[r]+`
`),r++,i++)};function Jo(e,t){let n=e.length,s=t.length,o=Array.from({length:n+1},()=>new Uint16Array(s+1));for(let l=n-1;l>=0;l--)for(let d=s-1;d>=0;d--)o[l][d]=e[l]===t[d]?o[l+1][d+1]+1:Math.max(o[l+1][d],o[l][d+1]);let r=[],i=0,a=0;for(;i<n||a<s;)i<n&&a<s&&e[i]===t[a]?r.push([" ",i++,a++]):i<n&&(a>=s||o[i+1][a]>=o[i][a+1])?r.push(["-",i++,a]):r.push(["+",i,a++]);return r}$.diff=e=>{let[t,n]=I(e,"uyqrisw",{unified:"u",brief:"q",recursive:"r",color:"color","color:":"color"},{code:2});if(n.length<2)throw new H(`diff: missing operand after '${n[0]??"diff"}'
diff: Try 'diff --help' for more information.`,2);let s=n.slice(0,2).map(g=>e.vfs.tryGet(e.abs(g)));if(s[0]?.t==="d"&&s[1]?.t==="d"){let g=0,m=(w,y)=>{let b=new Map(e.vfs.list(e.abs(w),e.who)),x=new Map(e.vfs.list(e.abs(y),e.who));for(let S of[...new Set([...b.keys(),...x.keys()])].sort()){let E=b.get(S),v=x.get(S),A=w.replace(/\/$/,"")+"/"+S,L=y.replace(/\/$/,"")+"/"+S;if(!E||!v){e.out(`Only in ${(E?w:y).replace(/\/$/,"")}: ${S}
`),g=1;continue}if(E.t==="d"&&v.t==="d"){t.r?m(A,L):e.out(`Common subdirectories: ${A} and ${L}
`);continue}E.data!==v.data&&(g=1,t.q||E.bin||v.bin?e.out(`${E.bin||v.bin?"Binary files":"Files"} ${A} and ${L} differ
`):(e.out(`diff ${t.r?"-r ":""}${A} ${L}
`),$.diff({...e,args:[A,L],tty:e.tty})))}};try{m(n[0],n[1])}catch(w){return e.err(`diff: ${w.message}
`),2}return g}let o=e.input(n);if(o.bad||o.length<2)return 2;let[r,i]=o.map(g=>le(g.text)),a=g=>t.i?g.toLowerCase():t.w?g.replace(/\s+/g,""):g;if(r.map(a).join(`
`)===i.map(a).join(`
`))return t.s&&e.out(`Files ${n[0]} and ${n[1]} are identical
`),0;if(t.q)return e.out(`Files ${n[0]} and ${n[1]} differ
`),1;let l=Jo(r.map(a),i.map(a)),d=e.tty,u=g=>d?"\x1B[31m"+g+q.r:g,c=g=>d?q.grn+g+q.r:g,h=g=>d?q.cyn+g+q.r:g;if(t.y)return e.out(l.map(([g,m,w])=>(g==="+"?"".padEnd(34)+"> "+i[w]:r[m].slice(0,32).padEnd(34)+(g==="-"?"<":"  "+i[w]))+`
`).join("")),1;if(t.u){e.out(`--- ${n[0]}	${Z("%F %T",e.vfs.tryGet(e.abs(n[0]))?.m??0)}
+++ ${n[1]}	${Z("%F %T",e.vfs.tryGet(e.abs(n[1]))?.m??0)}
`);let g=0;for(;g<l.length;){for(;g<l.length&&l[g][0]===" ";)g++;if(g>=l.length)break;let m=Math.max(0,g-3),w=g,y=0;for(;w<l.length&&y<=6;)y=l[w][0]===" "?y+1:0,w++;w=Math.min(l.length,w-Math.max(0,y-3));let b=l.slice(m,w);e.out(h(`@@ -${b[0][1]+1},${b.filter(x=>x[0]!=="+").length} +${b[0][2]+1},${b.filter(x=>x[0]!=="-").length} @@`)+`
`+b.map(([x,S,E])=>(x==="-"?u("-"+r[S]):x==="+"?c("+"+i[E]):" "+r[S])+`
`).join("")),g=w}return 1}let f=0,p=(g,m)=>m>1?`${g},${g+m-1}`:`${g}`;for(;f<l.length;){if(l[f][0]===" "){f++;continue}let g=f;for(;g<l.length&&l[g][0]!==" ";)g++;let m=l.slice(f,g),w=m.filter(S=>S[0]==="-"),y=m.filter(S=>S[0]==="+"),b=m[0][1],x=m[0][2];e.out(h(w.length&&y.length?`${p(b+1,w.length)}c${p(y[0][2]+1,y.length)}`:w.length?`${p(b+1,w.length)}d${x}`:`${b}a${p(x+1,y.length)}`)+`
`+w.map(S=>u("< "+r[S[1]])+`
`).join("")+(w.length&&y.length?`---
`:"")+y.map(S=>c("> "+i[S[2]])+`
`).join("")),f=g}return 1};$.cmp=e=>{let t=e.input(e.args.filter(o=>o[0]!=="-"));if(t.length<2)return 2;let[n,s]=t.map(o=>o.text);for(let o=0;o<Math.max(n.length,s.length);o++)if(n[o]!==s[o])return o>=n.length||o>=s.length?e.err(`cmp: EOF on ${o>=n.length?t[0].name:t[1].name} after byte ${o}
`):e.out(`${t[0].name} ${t[1].name} differ: byte ${o+1}, line ${n.slice(0,o).split(`
`).length}
`),1};$.find=async e=>{let t=[...e.args],n=[];for(;t.length&&!/^[-(!]/.test(t[0]);)n.push(t.shift());n.length||n.push(".");let s=1/0,o=0,r=0,i=!1,a=[],l=(y,b)=>y[0]==="+"?b>+y.slice(1):y[0]==="-"?b<+y.slice(1):b===+y,d=e.sh.now(),u=0,c=y=>{if(u>=t.length)throw new H(`find: missing argument to \`${y}'`);return t[u++]},h={"-name":y=>{let b=qe(c(y));return x=>b.test(x.name)},"-iname":y=>{let b=new RegExp(qe(c(y)).source,"is");return x=>b.test(x.name)},"-path":y=>{let b=qe(c(y));return x=>b.test(x.label)},"-regex":y=>{let b=new RegExp("^(?:"+dt(c(y)).source+")$");return x=>b.test(x.label)},"-type":y=>{let b=c(y);if(!/^[fdl]$/.test(b))throw new H(`find: Unknown argument to -type: ${b}`);return x=>x.node.t===b},"-size":y=>{let b=c(y),x=/^([+-]?)(\d+)([cwbkMG]?)$/.exec(b);if(!x)throw new H(`find: Invalid argument \`${b}' to -size`);let S={c:1,w:2,b:512,"":512,k:1024,M:1048576,G:1073741824}[x[3]];return E=>l(x[1]+x[2],Math.ceil(e.vfs.size(E.node)/S))},"-mtime":y=>{let b=c(y);return x=>l(b,Math.floor((d-x.node.m)/864e5))},"-mmin":y=>{let b=c(y);return x=>l(b,Math.floor((d-x.node.m)/6e4))},"-newer":y=>{let b=e.vfs.get(e.abs(c(y))).m;return x=>x.node.m>b},"-user":y=>{let b=c(y);if(!e.sh.users[b])throw new H(`find: '${b}' is not the name of a known user`);return x=>x.node.u===b},"-group":y=>{let b=c(y);return x=>x.node.g===b},"-perm":y=>{let b=c(y),x=/^([-/]?)([0-7]{1,4})$/.exec(b),S,E;if(x)S=parseInt(x[2],8),E=x[1];else{let v=/^([-/]?)(.+)$/.exec(b);if(E=v[1],S=/u[+=]s/.test(v[2])?2048:/g[+=]s/.test(v[2])?1024:/o[+=]w/.test(v[2])?2:NaN,Number.isNaN(S))throw new H(`find: invalid mode '${b}'`)}return v=>v.node.t!=="l"&&(E==="-"?(v.node.mode&S)===S:E==="/"?!S||(v.node.mode&S)!==0:v.node.mode===S)},"-empty":()=>y=>y.node.t==="d"?!y.node.c.size:y.node.t==="f"&&!e.vfs.size(y.node),"-readable":()=>y=>e.vfs.can(y.node,"r",e.who),"-writable":()=>y=>e.vfs.can(y.node,"w",e.who),"-executable":()=>y=>e.vfs.can(y.node,"x",e.who),"-maxdepth":y=>(s=+c(y),()=>!0),"-mindepth":y=>(o=+c(y),()=>!0),"-print":()=>(i=!0,y=>(e.out(y.label+`
`),!0)),"-print0":()=>(i=!0,y=>(e.out(y.label+"\0"),!0)),"-ls":()=>(i=!0,y=>(e.out(`${String(y.node.ino).padStart(9)} ${String(Math.ceil(e.vfs.size(y.node)/4096)*4).padStart(6)} ${We(y.node)} ${String(y.node.links??2).padStart(3)} ${y.node.u.padEnd(8)} ${y.node.g.padEnd(8)} ${String(e.vfs.size(y.node)).padStart(8)} ${Bn(y.node.m,d)} ${y.label}
`),!0)),"-delete":()=>(i=!0,y=>(y.del=!0,!0)),"-prune":()=>y=>(y.prune=!0,!0),"-printf":y=>{i=!0;let b=c(y);return x=>(e.out(b.replace(/\\n/g,`
`).replace(/\\t/g,"	").replace(/%(.)/g,(S,E)=>({p:x.label,f:x.name,s:e.vfs.size(x.node),u:x.node.u,g:x.node.g,m:xt(x.node),M:We(x.node)})[E]??"%"+E)),!0)}},f=y=>b=>{i=!0;let x=[];for(;u<t.length&&t[u]!==";"&&t[u]!=="+";)x.push(t[u++]);if(u>=t.length)throw new H(`find: missing argument to \`${b}'`);if(t[u++]==="+"){let E=[];return a.push([x,E]),v=>(E.push(v.label),!0)}return async E=>{let v=x.map(A=>A.replaceAll("{}",E.label));return y&&!/^y/i.test(await e.term.ask(`< ${v[0]} ... ${E.label} > ? `))?!1:await e.sh.invoke(v,{...e.io,in:e.io.in??""})===0}};h["-exec"]=f(!1),h["-ok"]=f(!0);let p=()=>{let y=g();for(;t[u]==="-o"||t[u]==="-or";){u++;let b=g(),x=y;y=async S=>await x(S)||await b(S)}return y},g=()=>{let y=null;for(;u<t.length&&t[u]!=="-o"&&t[u]!=="-or"&&t[u]!==")";){if(t[u]==="-a"||t[u]==="-and"){u++;continue}let b=m(),x=y;y=x?async S=>await x(S)&&await b(S):b}return y??(()=>!0)},m=()=>{if(t[u]==="!"||t[u]==="-not"){u++;let b=m();return async x=>!await b(x)}if(t[u]==="("){u++;let b=p();if(t[u]!==")")throw new H("find: invalid expression; expected to find a ')' but didn't see one.");return u++,b}let y=t[u++];if(!h[y])throw new H(y[0]==="-"?`find: unknown predicate \`${y}'`:`find: paths must precede expression: \`${y}'
find: possible unquoted pattern after predicate \`-name'?`);return h[y](y)},w=t.length?p():()=>!0;e.sh.note("find",e.args);for(let y of n){let b=e.abs(y);if(!e.vfs.tryGet(b,{who:e.who,follow:!1})){e.err(`find: '${y}': No such file or directory
`),r=1;continue}let x=L=>L===b?y:y.replace(/\/$/,"")+"/"+L.slice(b==="/"?1:b.length+1),S=[],E=[],v=[...e.vfs.descend(b,e.who,0,L=>{!E.some(D=>L.startsWith(D))&&L.split("/").length-b.split("/").length<=s&&(e.err(`find: '${x(L)}': Permission denied
`),r=1)})],A=0;for(let L of v){if(++A%400===0&&await e.wait(0),L.depth>s||E.some(T=>L.path.startsWith(T+"/"))||(L.label=x(L.path),L.name=L.path===b?J(y.replace(/\/+$/,"")||"/"):J(L.path),L.depth<o))continue;let D=await w(L);L.prune&&E.push(L.path),D&&!i&&e.out(L.label+`
`),L.del&&S.push(L)}for(let L of S.reverse())try{L.node.t==="d"?e.vfs.rmdir(L.path,e.who):e.vfs.remove(L.path,e.who)}catch(D){e.err(`find: cannot delete '${L.label}': ${D.message}
`),r=1}}for(let[y,b]of a)b.length&&await e.sh.invoke(y.flatMap(x=>x==="{}"?b:[x]),{...e.io,in:e.io.in??""});return r};$.locate=e=>{let[t,n]=I(e,"icl:b");if(!n.length)return 1;let s=/[*?[]/.test(n[0])?qe(n[0]):null,o=[];for(let r of e.vfs.descend("/",null)){let i=t.b?J(r.path):r.path;/^\/(tmp|proc)\//.test(r.path)||(s?s.test(i):t.i?i.toLowerCase().includes(n[0].toLowerCase()):i.includes(n[0]))&&o.push(r.path)}return t.c?e.out(o.length+`
`):e.out(o.slice(0,t.l?+t.l:void 0).map(r=>r+`
`).join("")),+!o.length};$.updatedb=e=>{if(e.who.name!=="root")return e.err("updatedb: can not open a temporary file for `/var/lib/plocate/plocate.db'\n"),1};$.xargs=async e=>{let[t,n]=I(e,"n:I:0tr",{null:"0"},{stopAtFirst:!0}),s=t[0]?(e.stdin??"").split("\0").filter(Boolean):t.I?le(e.stdin??"").map(a=>a.trim()).filter(Boolean):(e.stdin??"").match(/"[^"]*"|'[^']*'|\S+/g)?.map(a=>a.replace(/^(["'])(.*)\1$/,"$2"))??[],o=n.length?n:["echo"];if(!s.length&&t.r)return 0;let r=0,i=async a=>{t.t&&e.err(a.join(" ")+`
`),await e.sh.invoke(a,{...e.io,in:""})&&(r=123)};if(t.I)for(let a of s)await i(o.map(l=>l.replaceAll(t.I,a)));else{let a=t.n?+t.n:1/0;for(let l=0;l<Math.max(1,s.length)&&(await i([...o,...s.slice(l,l+a)]),a!==1/0);l+=a);}return r};$.strings=e=>{let[t,n]=I(e,"n:a"),s=+(t.n??4),o=e.input(n);for(let{text:r}of o)e.out((r.match(new RegExp(`[\\x20-\\x7e\\t]{${s},}`,"g"))??[]).map(i=>i+`
`).join(""));return o.bad};function Qo(e,{cols:t=16,group:n=2,start:s=0}={}){let o="";for(let r=0;r<e.length;r+=t){let i=e.slice(r,r+t),a="";for(let l=0;l<t;l++)a+=l<i.length?i[l].toString(16).padStart(2,"0"):"  ",l%n===n-1&&(a+=" ");o+=`${(s+r).toString(16).padStart(8,"0")}: ${a} ${[...i].map(l=>l>31&&l<127?String.fromCharCode(l):".").join("")}
`}return o}var kt=(e,t)=>{if(!t.length)return new TextEncoder().encode(e.stdin??"");let n=e.vfs.get(e.abs(t[0]),{who:e.who});return e.vfs.read(e.abs(t[0]),e.who),e.sh.note("read",e.abs(t[0])),He(n.dyn?{data:n.dyn()}:n)};$.xxd=e=>{let[t,n]=I(e,"l:s:pc:g:"),s=kt(e,n),o=+(t.s??0);s=s.slice(o,t.l?o+ +t.l:void 0),t.p?e.out([...s].map(r=>r.toString(16).padStart(2,"0")).join("").replace(/.{60}/g,`$&
`)+`
`):e.out(Qo(s,{cols:+(t.c??16),group:+(t.g??2),start:o}))};$.hexdump=e=>{let[t,n]=I(e,"Cn:"),s=kt(e,n);t.n&&(s=s.slice(0,+t.n));let o="";for(let r=0;r<s.length;r+=16){let i=[...s.slice(r,r+16)],a=i.map(l=>l.toString(16).padStart(2,"0"));o+=r.toString(16).padStart(8,"0")+"  "+a.slice(0,8).join(" ").padEnd(23)+"  "+a.slice(8).join(" ").padEnd(23)+`  |${i.map(l=>l>31&&l<127?String.fromCharCode(l):".").join("")}|
`}e.out(o+s.length.toString(16).padStart(8,"0")+`
`)};$.base64=e=>{let[t,n]=I(e,"dw:",{decode:"d"});if(t.d)try{let s=atob((n.length?e.vfs.read(e.abs(n[0]),e.who):e.stdin??"").replace(/\s/g,""));e.out(new TextDecoder().decode(Uint8Array.from(s,o=>o.charCodeAt(0))))}catch{return e.err(`base64: invalid input
`),1}else{let s=kt(e,n),o="";for(let i of s)o+=String.fromCharCode(i);let r=+(t.w??76);o=btoa(o),e.out((r?o.replace(new RegExp(`.{${r}}(?!$)`,"g"),`$&
`):o)+`
`)}};var Ks=e=>[...e].map(t=>t.toString(16).padStart(2,"0")).join(""),Pn=e=>async t=>{let[n,s]=I(t,"cb",{check:"c"});if(n.c){let r=0;for(let i of le(t.input(s)[0]?.text??"")){let a=/^([0-9a-f]+)\s+\*?(.+)$/.exec(i);if(!a)continue;let l=!1;try{l=await e(kt(t,[a[2]]))===a[1]}catch{t.err(`${t.name}: ${a[2]}: No such file or directory
`)}t.out(`${a[2]}: ${l?"OK":"FAILED"}
`),l||r++}return r?(t.err(`${t.name}: WARNING: ${r} computed checksum did NOT match
`),1):0}let o=0;for(let r of s.length?s:["-"])try{t.out(`${await e(kt(t,r==="-"?[]:[r]))}  ${r}
`)}catch(i){if(!(i instanceof ge))throw i;t.err(`${t.name}: ${r}: ${i.message}
`),o=1}return o};$.md5sum=Pn(async e=>Yn(e));$.sha256sum=Pn(async e=>Ks(new Uint8Array(await crypto.subtle.digest("SHA-256",e))));$.sha1sum=Pn(async e=>Ks(new Uint8Array(await crypto.subtle.digest("SHA-1",e))));function Bs(e,t,{ext:n,quiet:s,name:o="sed"}={}){let r=f=>new H(`sed: -e expression #1, char ${Math.min(i+1,e.length)}: ${f}`),i=0,a=[],l=()=>{let f,p=e.slice(i);if(f=/^\d+/.exec(p))return i+=f[0].length,{n:+f[0]};if(p[0]==="$")return i++,{last:!0};if(p[0]==="/"){let g=1;for(;g<p.length&&p[g]!=="/";)p[g]==="\\"&&g++,g++;if(g>=p.length)throw r("unterminated address regex");i+=g+1;let m=!1;return e[i]==="I"&&(m=!0,i++),{re:dt(p.slice(1,g),{ext:n,i:m})}}return null};for(;i<e.length;){for(;/[\s;]/.test(e[i]??"");)i++;if(i>=e.length)break;if(e[i]==="}"){i++;let p=a.findLast(g=>g.k==="{"&&g.end===void 0);if(!p)throw r("unexpected `}'");p.end=a.length;continue}let f={a:l()};if(f.a&&e[i]===","&&(i++,f.b=l(),!f.b))throw r("unexpected `,'");for(;e[i]===" ";)i++;if(e[i]==="!"&&(f.not=!0,i++),f.k=e[i++],!f.k)throw r("missing command");if(f.k==="s"||f.k==="y"){let p=e[i++],g=()=>{let y="";for(;i<e.length&&e[i]!==p;){if(e[i]==="\\"){if(e[i+1]===p){y+=p,i+=2;continue}y+=e[i++]}y+=e[i++]}if(i>=e.length)throw r(`unterminated \`${f.k}' command`);return i++,y},m=g(),w=g();if(f.k==="y")f.map=Object.fromEntries([...m].map((y,b)=>[y,w[b]]));else{let y=/^[gpiI0-9]*/.exec(e.slice(i))[0];if(i+=y.length,e[i]&&!/[\s;}]/.test(e[i]))throw r("unknown option to `s'");f.re=dt(m,{ext:n,i:/i/i.test(y),flags:"g"}),f.g=y.includes("g"),f.nth=+(/\d+/.exec(y)?.[0]??1),f.p=y.includes("p"),f.to=w}}else if("aic".includes(f.k)){let p=e.indexOf(`
`,i);p<0&&(p=e.length),f.t=e.slice(i,p).replace(/^\\?\s*/,""),i=p}else if(!"dpq={".includes(f.k))throw r(`unknown command: \`${f.k}'`);a.push(f)}let d=(f,p)=>{let g="",m="";for(let w=0;w<f.length;w++){let y=f[w];if(y==="&")y=p[0];else if(y==="\\"){let b=f[++w];if(/\d/.test(b))y=p[+b]??"";else if(b==="n")y=`
`;else if(b==="t")y="	";else if("ULE".includes(b)){m=b==="E"?"":b;continue}else y=b??""}g+=m==="U"?y.toUpperCase():m==="L"?y.toLowerCase():y}return g},u="",c=new Map,h=(f,p,g)=>f.n?f.n===p:f.last?p===t.length:f.re.test(g);e:for(let f=1;f<=t.length;f++){let p=t[f-1],g="";for(let m=0;m<a.length;m++){let w=a[m],y=!0;if(w.b?c.get(w)?(h(w.b,f,p)||w.b.n&&f>=w.b.n)&&c.set(w,!1):(y=h(w.a,f,p),y&&!(w.b.n&&w.b.n<=f)&&c.set(w,!0)):w.a&&(y=h(w.a,f,p)),y===!!w.not){w.k==="{"&&(m=(w.end??a.length)-1);continue}if(w.k==="s"){let b=0,x=!1;p=p.replace(w.re,(...S)=>(b++,(w.g?b>=w.nth:b===w.nth)?(x=!0,d(w.to,S)):S[0])),x&&w.p&&(u+=p+`
`)}else if(w.k==="y")p=[...p].map(b=>w.map[b]??b).join("");else{if(w.k==="d")continue e;if(w.k==="p")u+=p+`
`;else if(w.k==="=")u+=f+`
`;else if(w.k==="i")u+=w.t+`
`;else if(w.k==="a")g+=w.t+`
`;else if(w.k==="c"){u+=w.t+`
`;continue e}else if(w.k==="q")return s||(u+=p+`
`),u+g}}s||(u+=p+`
`),u+=g}return u}$.sed=e=>{let[t,n]=I(e,"nEre:i",{quiet:"n","regexp-extended":"E","in-place":"i","expression:":"e"}),s=e.args.flatMap((a,l)=>a==="-e"?[e.args[l+1]]:[]),o=t.e!==void 0?s.length?s.join(`
`):t.e:n.shift();if(o===void 0)throw new H("Usage: sed [OPTION]... {script-only-if-no-other-script} [input-file]...");let r={ext:t.E||t.r,quiet:t.n},i=e.input(n);if(t.i)for(let a of i)a.path&&e.vfs.write(a.path,Bs(o,le(a.text),r),e.who);else e.out(Bs(o,i.flatMap(a=>le(a.text)),r));return i.bad?2:0};function er(e){let t=[],n=0,s=/\s*(?:(#[^\n]*)|(\n|;)|("(?:\\.|[^"\\])*")|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)|(\+\+|--|\+=|-=|\*=|\/=|%=|==|!=|<=|>=|&&|\|\||!~|>>|[-+*/%^<>=!~?:,(){}[\]$|]))/y,o=(T="syntax error")=>new H(`awk: cmd. line:1: ${e}
awk: cmd. line:1: ${" ".repeat(Math.min(n,60))}^ ${T}`,2),r=()=>{let T=t.at(-1);return T&&(T.t==="num"||T.t==="name"||T.t==="str"||T.v===")"||T.v==="]"||T.v==="$")};for(;n<e.length;){let T=/\s*/y;T.lastIndex=n;let F=T.exec(e)[0];if(F.includes(`
`)&&t.push({t:"nl",v:";"}),n+=F.length,n>=e.length)break;if(e[n]==="/"&&!r()){let U=n+1;for(;U<e.length&&e[U]!=="/";)e[U]==="\\"&&U++,U++;if(U>=e.length)throw o("unterminated regexp");t.push({t:"re",v:dt(e.slice(n+1,U),{ext:!0})}),n=U+1;continue}s.lastIndex=n;let M=s.exec(e);if(!M)throw o();n=s.lastIndex,!M[1]&&(M[2]?t.push({t:"nl",v:";"}):M[3]?t.push({t:"str",v:M[3].slice(1,-1).replace(/\\(.)/g,(U,_)=>({n:`
`,t:"	",'"':'"',"\\":"\\","/":"/"})[_]??"\\"+_)}):M[4]?t.push({t:"num",v:+M[4]}):M[5]?t.push({t:"name",v:M[5]}):t.push({t:"op",v:M[6]}))}let i=0,a=T=>t[i]&&t[i].t!=="str"&&t[i].v===T,l=T=>{if(!a(T))throw o();i++},d=()=>{for(;t[i]?.t==="nl";)i++},u=()=>{let T=t[i++];if(!T)throw o("unexpected end");if(T.t==="num")return["n",T.v];if(T.t==="str")return["s",T.v];if(T.t==="re")return["re",T.v];if(T.v==="("){let F=v();if(a(",")){let k=[F];for(;a(",");)i++,k.push(v());return l(")"),["grp",k]}return l(")"),["par",F]}if(T.v==="$")return["$",a("++")||a("-")?f():u()];if(T.v==="-")return["neg",f()];if(T.v==="!")return["not",f()];if(T.v==="+")return["par",f()];if(T.v==="++"||T.v==="--")return["pre",T.v,u()];if(T.t==="name"){if(a("(")&&tr.has(T.v)){i++;let F=[];for(;!a(")");)F.push(v()),a(",")&&i++;return i++,["fn",T.v,F]}if(T.v==="length")return["fn","length",[]];if(a("[")){i++;let F=[v()];for(;a(",");)i++,F.push(v());return l("]"),["ix",T.v,F]}return["v",T.v]}throw o()},c=()=>{let T=u();return a("++")||a("--")?["post",t[i++].v,T]:T},h=()=>{let T=c();return a("^")?(i++,["b","^",T,f()]):T},f=()=>h(),p=(T,F)=>()=>{let k=T();for(;t[i]?.t==="op"&&F.includes(t[i].v);)k=["b",t[i++].v,k,T()];return k},g=p(f,["*","/","%"]),m=p(g,["+","-"]),w=()=>{let T=m();for(;t[i]&&(t[i].t==="str"||t[i].t==="num"||t[i].t==="name"&&t[i].v!=="in"||["$","(","!"].includes(t[i].t==="op"?t[i].v:""));)T=["cat",T,m()];return T},y=!1,x=p(()=>{let T=w();for(;t[i]?.t==="op"&&["<",">","<=",">=","==","!=","~","!~"].includes(t[i].v)&&!(y&&t[i].v===">");)T=["b",t[i++].v,T,w()];return a("in")&&t[i].t==="name"&&(i++,T=["in",T,t[i++].v]),T},["&&"]),S=p(x,["||"]),E=()=>{let T=S();if(a("?")){i++;let F=v();return l(":"),["?",T,F,v()]}return T},v=()=>{let T=E();return t[i]?.t==="op"&&["=","+=","-=","*=","/=","%="].includes(t[i].v)?["set",t[i++].v,T,v()]:T},A=()=>{if(d(),a("{"))return L();let T=t[i];if(T?.t==="name"){if(T.v==="print"||T.v==="printf"){i++;let F=[];for(y=!0;t[i]&&t[i].t!=="nl"&&!a("}")&&!a(">")&&!a(">>")&&!a("|");)F.push(v()),a(",")&&i++;y=!1;let k=null;return(a(">")||a(">>"))&&(k=[t[i++].v,w()]),[T.v,F.length===1&&F[0][0]==="grp"?F[0][1]:F,k]}if(T.v==="if"){i++,l("(");let F=v();l(")");let k=A(),M=i;return d(),a("else")?(i++,["if",F,k,A()]):(i=M,["if",F,k])}if(T.v==="while"){i++,l("(");let F=v();return l(")"),["for",null,F,null,A()]}if(T.v==="for"){if(i++,l("("),t[i]?.t==="name"&&t[i+1]?.v==="in"){let U=t[i].v,_=t[i+2].v;return i+=3,l(")"),["forin",U,_,A()]}let F=t[i].t==="nl"?null:v();i++;let k=t[i].t==="nl"?null:v();i++;let M=a(")")?null:v();return l(")"),["for",F,k,M,A()]}if(T.v==="next"||T.v==="exit"||T.v==="break"||T.v==="continue")return i++,[T.v];if(T.v==="delete")return i++,["del",u()]}return["e",v()]},L=()=>{l("{");let T=[];for(d();!a("}");){if(i>=t.length)throw o("unexpected end of program");T.push(A()),d()}return i++,["blk",T]},D=[];for(d();i<t.length;){let T=null;a("BEGIN")||a("END")?T=[t[i++].v]:a("{")||(T=v(),a(",")&&(i++,T=["rng",T,v(),{on:!1}]));let F=a("{")?L():null;D.push([T,F]),d()}return D}var tr=new Set(["length","substr","index","split","sub","gsub","match","toupper","tolower","sprintf","int","sqrt","rand","srand","log","exp","strftime","systime"]);function nr(e,t,{fs:n=" ",vars:s={},printf:o,out:r,now:i}){let a=er(e),l={FS:n,OFS:" ",ORS:`
`,NR:0,NF:0,FNR:0,RS:`
`,FILENAME:"",...s},d={},u=[""],c=0,h=k=>typeof k=="number"?k:Dn(String(k??"")),f=k=>typeof k=="number"?Number.isInteger(k)?String(k):String(+k.toPrecision(6)):k??"",p=k=>typeof k=="number"||k instanceof g&&/^\s*[-+]?\d*\.?\d+\s*$/.test(k.s);class g{constructor(M){this.s=M}toString(){return this.s}}let m=k=>k instanceof g?k.s:k,w=k=>k instanceof g?p(k)?h(k.s)!==0:k.s!=="":typeof k=="number"?k!==0:!!k,y=k=>{let M=l.FS,U=M===" "?k.trim().split(/\s+/).filter(Boolean):k===""?[]:M.length===1?k.split(M):k.split(new RegExp(M));u=[k,...U],l.NF=U.length},b=()=>{u[0]=u.slice(1,l.NF+1).map(k=>k??"").join(l.OFS)},x=(k,M)=>{if(k[0]==="v")l[k[1]]=M,k[1]==="NF"&&(u.length=M+1,b());else if(k[0]==="ix")(d[k[1]]??=new Map).set(k[2].map(U=>f(m(v(U)))).join(""),M);else if(k[0]==="$"){let U=h(m(v(k[1])));if(U===0)y(f(m(M)));else{for(;u.length<=U;)u.push("");u[U]=f(m(M)),l.NF=Math.max(l.NF,U),b()}}else throw new H("awk: cmd. line:1: invalid assignment",2);return M},S={"+":(k,M)=>k+M,"-":(k,M)=>k-M,"*":(k,M)=>k*M,"/":(k,M)=>{if(!M)throw new H("awk: cmd. line:1: fatal: division by zero attempted",2);return k/M},"%":(k,M)=>k%M,"^":(k,M)=>k**M},E=k=>k[0]==="re"?k[1]:dt(f(m(v(k))),{ext:!0}),v=k=>{switch(k[0]){case"n":case"s":return k[1];case"par":return v(k[1]);case"re":return+k[1].test(u[0]);case"v":return l[k[1]]??"";case"$":{let M=h(m(v(k[1])));return new g(u[M]??"")}case"ix":{let M=d[k[1]]??=new Map,U=k[2].map(_=>f(m(v(_)))).join("");return M.has(U)||M.set(U,""),M.get(U)}case"neg":return-h(m(v(k[1])));case"not":return+!w(v(k[1]));case"cat":return f(m(v(k[1])))+f(m(v(k[2])));case"?":return w(v(k[1]))?v(k[2]):v(k[3]);case"in":return+!!d[k[2]]?.has(f(m(v(k[1]))));case"pre":return x(k[2],h(m(v(k[2])))+(k[1]==="++"?1:-1));case"post":{let M=h(m(v(k[2])));return x(k[2],M+(k[1]==="++"?1:-1)),M}case"set":return x(k[2],k[1]==="="?v(k[3]):S[k[1][0]](h(m(v(k[2]))),h(m(v(k[3])))));case"b":{let M=k[1];if(M==="&&")return+(w(v(k[2]))&&w(v(k[3])));if(M==="||")return+(w(v(k[2]))||w(v(k[3])));if(M==="~")return+E(k[3]).test(f(m(v(k[2]))));if(M==="!~")return+!E(k[3]).test(f(m(v(k[2]))));let U=v(k[2]),_=v(k[3]);if(S[M])return S[M](h(m(U)),h(m(_)));let O=(p(U)||U==="")&&(p(_)||_==="")&&(typeof U=="number"||typeof _=="number"||p(U)&&p(_)),K=O?h(m(U)):f(m(U)),V=O?h(m(_)):f(m(_));return+{"<":K<V,">":K>V,"<=":K<=V,">=":K>=V,"==":K===V,"!=":K!==V}[M]}case"grp":return k[1].map(M=>f(m(v(M)))).join("");case"fn":{let M=k[2],U=O=>f(m(v(M[O]))),_=O=>h(m(v(M[O])));switch(k[1]){case"length":return M.length?M[0][0]==="v"&&d[M[0][1]]?d[M[0][1]].size:U(0).length:u[0].length;case"substr":{let O=_(1),K=U(0);return M[2]?K.slice(Math.max(0,O-1),Math.max(0,O-1+_(2))):K.slice(Math.max(0,O-1))}case"index":return U(0).indexOf(U(1))+1;case"toupper":return U(0).toUpperCase();case"tolower":return U(0).toLowerCase();case"int":return Math.trunc(_(0));case"sqrt":return Math.sqrt(_(0));case"log":return Math.log(_(0));case"exp":return Math.exp(_(0));case"rand":return Math.random();case"srand":return 0;case"systime":return Math.floor(i()/1e3);case"strftime":return Z(M.length?U(0):"%c",M[1]?_(1)*1e3:i());case"sprintf":return o(U(0),M.slice(1).map(O=>f(m(v(O)))));case"split":{let O=U(0),K=M[2]?U(2):l.FS,V=K===" "?O.trim().split(/\s+/).filter(Boolean):O.split(K.length===1?K:new RegExp(K));return d[M[1][1]]=new Map(V.map((N,j)=>[String(j+1),new g(N)])),V.length}case"match":{let O=E(M[1]).exec(U(0));return l.RSTART=O?O.index+1:0,l.RLENGTH=O?O[0].length:-1,l.RSTART}case"sub":case"gsub":{let O=M[2]??["$",["n",0]],K=0,V=E(M[0]),N=f(m(v(O))).replace(new RegExp(V.source,k[1]==="gsub"?"g":""),j=>(K++,U(1).replace(/\\&/g,"\0").replace(/&/g,j).replace(/\0/g,"&")));return K&&x(O,N),K}}}}throw new H("awk: cmd. line:1: syntax error",2)},A=k=>{let M=new Error(k);return M.awk=k,M},L={},D=k=>{if(++c>2e6)throw new H("awk: program ran too long",2);switch(k[0]){case"blk":k[1].forEach(D);break;case"print":case"printf":{let M=k[0]==="print"?(k[1].length?k[1].map(U=>f(m(v(U)))).join(l.OFS):u[0])+l.ORS:o(f(m(v(k[1][0]))),k[1].slice(1).map(U=>f(m(v(U)))));if(k[2]){let U=f(m(v(k[2][1])));r(M,U,k[2][0]===">>"||L[U]),L[U]=1}else r(M);break}case"e":v(k[1]);break;case"if":w(v(k[1]))?D(k[2]):k[3]&&D(k[3]);break;case"for":for(k[1]&&v(k[1]);!k[2]||w(v(k[2]));){try{D(k[4])}catch(M){if(M.awk==="break")break;if(M.awk!=="continue")throw M}if(k[3]&&v(k[3]),++c>2e6)throw new H("awk: program ran too long",2)}break;case"forin":for(let M of[...d[k[2]]?.keys()??[]]){l[k[1]]=new g(M);try{D(k[3])}catch(U){if(U.awk==="break")break;if(U.awk!=="continue")throw U}}break;case"del":k[1][0]==="ix"?d[k[1][1]]?.delete(k[1][2].map(M=>f(m(v(M)))).join("")):delete d[k[1][1]];break;default:throw A(k[0])}},T=k=>{for(let[M,U]of a)M?.[0]===k&&M.length===1&&D(U)},F=k=>k?.length===1&&(k[0]==="BEGIN"||k[0]==="END");try{if(T("BEGIN"),a.some(([k])=>k?.[0]!=="BEGIN"||k.length>1))for(let k of t){l.FNR=0,l.FILENAME=k.name;for(let M of le(k.text)){l.NR++,l.FNR++,y(M);try{for(let[U,_]of a){if(F(U))continue;let O;U?U[0]==="rng"?(O=U[3].on,!O&&w(v(U[1]))&&(O=U[3].on=!0),O&&w(v(U[2]))&&(U[3].on=!1)):O=w(v(U)):O=!0,O&&D(_??["print",[]])}}catch(U){if(U.awk!=="next")throw U}}}}catch(k){if(k.awk!=="exit")throw k}try{T("END")}catch(k){if(k.awk!=="exit")throw k}}$.awk=async e=>{let{printf:t}=await import("./commands.RLDDRWXM.js"),[n,s]=I(e,"F:v:f:",{},{stopAtFirst:!0,code:2}),o={};e.args.forEach((a,l)=>{let d=/^(\w+)=([\s\S]*)$/.exec(a==="-v"?e.args[l+1]??"":/^-v./.test(a)?a.slice(2):"");d&&(o[d[1]]=/^-?\d+(\.\d+)?$/.test(d[2])?+d[2]:d[2])});let r=n.f?e.vfs.read(e.abs(n.f),e.who):s.shift();if(r===void 0)throw new H("Usage: awk [POSIX or GNU style options] [--] 'program' file ...",2);let i=e.input(s);return nr(r,i,{fs:n.F==="\\t"?"	":n.F??" ",vars:o,printf:t,now:()=>e.sh.now(),out:(a,l,d)=>{l&&l!=="/dev/stderr"?e.vfs.write(e.abs(l),a,e.who,{append:!!d}):e.out(a)}}),i.bad?2:0};$.gawk=$.awk;var Vs={error:3,warning:2,info:1,style:0},sr="https://www.shellcheck.net/wiki/",Ys=new Set(["HOME","USER","PATH","PWD","SHELL","HOSTNAME","LANG","TERM","EDITOR","RANDOM","SECONDS","UID","EUID","IFS","OPTARG","OPTIND","REPLY","BASH_REMATCH","BASH_SOURCE","BASH_VERSION","FUNCNAME","LINENO","PIPESTATUS","PPID","OLDPWD","LOGNAME","TMPDIR","PS1","PS3","MAPFILE","HISTFILE"]);function Zs(e){let t=[],n=null;for(let s=0;s<e.length;s++){let o=e[s];if(n==="'"){t.push("s"),o==="'"&&(n=null);continue}if(n==='"'){if(o==="\\"){t.push("q","q"),s++;continue}t.push("q"),o==='"'&&(n=null);continue}if(o==="\\"){t.push("e","e"),s++;continue}if(o==="'"||o==='"'){n=o,t.push(o==="'"?"s":"q");continue}if(o==="#"&&(s===0||/\s/.test(e[s-1]))){for(;t.length<e.length;)t.push("c");break}t.push(" ")}return t}function or(e){let t=e.split(`
`),n=[],s=(l,d,u,c,h,f)=>n.push({ln:l,col:d,code:u,lvl:c,msg:h,fix:f});try{Be(e)}catch(l){if(l instanceof Mt||l instanceof St){let d=l.ln??t.length;return s(d,1,1073,"error",`Couldn't parse this script: ${l.message||"unexpected end of file"}. Fix to allow more checks.`),n}throw l}/^#!/.test(t[0]??"")||s(1,1,2148,"error","Tips depend on target shell and yours is unknown. Add a shebang or a 'shell' directive.");let o=new Map,r=new Set,i=new Set,a=null;for(let l=0;l<t.length;l++){let d=t[l];if(a){d.replace(/^\t+/,"")===a&&(a=null);for(let f of d.matchAll(/\$\{?([A-Za-z_]\w*)/g))r.add(f[1]);continue}let u=/<<-?\s*['"]?(\w+)['"]?/.exec(d);u&&(a=u[1]);let c=Zs(d),h=[...d].map((f,p)=>c[p]==="c"?" ":f).join("");for(let f of h.matchAll(/(?:^|[\s;(&|]|\b(?:local|declare|readonly|export|typeset)\s+(?:-\w+\s+)*)([A-Za-z_]\w*)(?:\[[^\]]*\])?\+?=/g))o.has(f[1])||o.set(f[1],{ln:l+1,col:f.index+f[0].indexOf(f[1])+1});for(let f of h.matchAll(/\b(?:for|select)\s+([A-Za-z_]\w*)\s+in\b|\bfor\s*\(\(\s*([A-Za-z_]\w*)/g))o.set(f[1]??f[2],{ln:l+1,col:1,loop:!0});for(let f of h.matchAll(/\bread\b([^;|&)]*)/g)){let p=f[1].match(/"[^"]*"|'[^']*'|\S+/g)??[];for(let g=0;g<p.length;g++){let m=p[g];if(m.startsWith("-")){/[a]/.test(m)?p[g+1]&&o.set(p[++g],{ln:l+1,col:1,loop:!0}):/[pdntuNi]/.test(m)&&g++;continue}if(/^[A-Za-z_]\w*$/.test(m))o.set(m,{ln:l+1,col:1,loop:!0});else break}}for(let f of h.matchAll(/\b(?:mapfile|readarray)\s+(?:-\w+\s+(?:\S+\s+)?)*([A-Za-z_]\w*)/g))o.set(f[1],{ln:l+1,col:1,loop:!0});for(let f of h.matchAll(/\bgetopts\s+\S+\s+([A-Za-z_]\w*)/g))o.set(f[1],{ln:l+1,col:1,loop:!0});for(let f of h.matchAll(/\bprintf\s+-v\s+([A-Za-z_]\w*)/g))o.set(f[1],{ln:l+1,col:1,loop:!0});for(let f of d.matchAll(/\$\{?#?!?([A-Za-z_]\w*)|\(\(([^)]*)\)\)|\[\[([^\]]*)\]\]/g)){f[1]&&r.add(f[1]);for(let p of(f[2]??f[3]??"").matchAll(/\b([A-Za-z_]\w*)\b/g))r.add(p[1])}for(let f of h.matchAll(/\b(?:unset|export|declare -p|local)\s+((?:[A-Za-z_]\w*\s*)+)/g))for(let p of f[1].trim().split(/\s+/))r.add(p)}a=null;for(let l=0;l<t.length;l++){let d=t[l],u=l+1;if(a){d.replace(/^\t+/,"")===a&&(a=null);continue}let c=/<<-?\s*['"]?(\w+)['"]?/.exec(d);c&&(a=c[1]);let h=/#\s*shellcheck\s+disable=([\w,]+)/.exec(d);if(h&&/^\s*#/.test(d)){i=new Set(h[1].split(",").map(b=>+b.replace(/^SC/,"")));continue}let f=Zs(d),p=b=>f[b]===" ",g=[...d].map((b,x)=>f[x]==="c"?" ":b).join(""),m=(b,x,S,E,v)=>{i.has(x)||s(u,b,x,S,E,v)},w=b=>{let x=g.lastIndexOf("[[",b),S=g.lastIndexOf("]]",b),E=g.lastIndexOf("((",b),v=g.lastIndexOf("))",b);return x>=0&&x>S||E>=0&&E>v},y=b=>/(?:^|[\s;(])[A-Za-z_]\w*(?:\[[^\]]*\])?\+?=[^\s]*$/.test(g.slice(0,b))&&!/\s(echo|printf|cd|rm|cp|mv|ls|cat|grep|test|\[)\s/.test(" "+g.slice(0,b));for(let b of g.matchAll(/`[^`]*`/g))p(b.index)&&m(b.index+1,2006,"style","Use $(...) notation instead of legacy backticks `...`.",g.slice(0,b.index)+"$("+b[0].slice(1,-1)+")"+g.slice(b.index+b[0].length));for(let b of g.matchAll(/\bfor\s+\w+\s+in\s+(\$\(\s*ls\b|`\s*ls\b)/g))m(b.index+b[0].indexOf(b[1])+1,2045,"error","Iterating over ls output is fragile. Use globs.");for(let b of g.matchAll(/(^|[;&|]\s*|\bthen\s+|\bdo\s+)cd\s+([^;&|]*)/g)){let x=g.slice(b.index+b[0].length);if(/^\s*(\|\||&&)/.test(x)||/^\s*(if|while|until)\b/.test(g)||/\|\|\s*$|&&\s*$/.test(g.slice(0,b.index+b[1].length)))continue;let S=b.index+b[1].length;m(S+1,2164,"warning","Use 'cd ... || exit' or 'cd ... || return' in case cd fails.",g.slice(0,S)+`cd ${b[2].trim()} || exit`+x)}for(let b of g.matchAll(/(^|[;&|]\s*)cat\s+([^\s|;&<>$]+)\s*\|\s*(\w+)/g))m(b.index+b[1].length+1,2002,"style","Useless cat. Consider 'cmd < file | ..' or 'cmd file | ..' instead.");for(let b of g.matchAll(/(^|[;&|]\s*|\bwhile\s+(?:IFS=\S*\s+)?|\bIFS=\S*\s+)read\b(?![^;|&]*\s-\w*r)/g))m(b.index+b[1].length+1,2162,"info","read without -r will mangle backslashes.");for(let b of g.matchAll(/\b(local|export|declare|readonly)\s+(?:-\w+\s+)*([A-Za-z_]\w*)=(["']?)\$\(/g))m(b.index+b[0].indexOf(b[2])+1,2155,"warning","Declare and assign separately to avoid masking return values.");for(let b of g.matchAll(/\[\s+\$\?\s+-(ne|eq|gt)\s+0\s+\]|\[\[\s+\$\?\s+-(ne|eq)\s+0\s+\]\]|\(\(\s*\$\?\s*(!=|==)\s*0\s*\)\)/g))m(b.index+1,2181,"style","Check exit code directly with e.g. 'if ! mycmd;', not indirectly with $?.");for(let b of g.matchAll(/\brm\s+-\w*\s+("?)\$\{?([A-Za-z_]\w*)\}?\1?\/(\*|["\s]|$)/g))m(b.index+b[0].indexOf("$")+1,2115,"warning",`Use "\${var:?}" to ensure this never expands to /${b[3]==="*"?"*":""} .`);for(let b of g.matchAll(/\$@|\$\{@\}|\$\{[A-Za-z_]\w*\[@\]\}/g))p(b.index)&&!w(b.index)&&m(b.index+1,2068,"error","Double quote array expansions to avoid re-splitting elements.",g.slice(0,b.index)+'"'+b[0]+'"'+g.slice(b.index+b[0].length));for(let b of g.matchAll(/\$\((?!\()/g)){if(!p(b.index)||w(b.index)||y(b.index)||/\bfor\s+\w+\s+in\s+$|\bcase\s+$/.test(g.slice(0,b.index)))continue;let x=0,S=b.index+1;for(;S<g.length;S++)if(g[S]==="(")x++;else if(g[S]===")"&&--x===0)break;/^\s*(\$\(|`)/.test(g)||m(b.index+1,2046,"warning","Quote this to prevent word splitting.")}for(let b of g.matchAll(/\$(\{[A-Za-z_]\w*(?:[^}]*)\}|[A-Za-z_]\w*|[1-9])/g)){let x=b.index;if(!p(x)||w(x)||y(x)||/^\{[A-Za-z_]\w*\[@\]/.test(b[1])||/^\{#/.test(b[1]))continue;let S=g.slice(0,x);if(!(/[A-Za-z_]\w*\[[^\]]*$/.test(S)&&/^[^\[]*\]/.test(g.slice(x)))){if(/\bcase\s+$|\bfor\s+\w+\s+in\s+.*$|\b(export|local|declare|readonly)\s+\S*$|\[\s+[^\]]*-(eq|ne|lt|le|gt|ge)\s+$/.test(S)&&!/\bfor\s+\w+\s+in\s+\$\{?\w+\}?\s*;/.test(g)){/\bfor\s+\w+\s+in\s/.test(S)&&m(x+1,2086,"info","Double quote to prevent globbing and word splitting.",g.slice(0,x)+'"'+b[0]+'"'+g.slice(x+b[0].length));continue}/(\[\s+[^\]]*\s(-eq|-ne|-lt|-le|-gt|-ge)\s+)$/.test(S)||/\$\(\(\s*[^)]*$/.test(S)||m(x+1,2086,"info","Double quote to prevent globbing and word splitting.",g.slice(0,x)+'"'+b[0]+'"'+g.slice(x+b[0].length))}}}for(let[l,d]of o)r.has(l)||d.loop||Ys.has(l)||l.startsWith("_")||/\bexport\b/.test(t[d.ln-1])||s(d.ln,d.col,2034,"warning",`${l} appears unused. Verify use (or export if used externally).`);for(let l=0;l<t.length;l++){let d=t[l];if(!/^\s*#/.test(d))for(let u of d.matchAll(/\$\{?([a-z_][a-z0-9_]*)/g))!o.has(u[1])&&!Ys.has(u[1].toUpperCase())&&!n.some(c=>c.code===2154&&c.v===u[1])&&(s(l+1,u.index+1,2154,"warning",`${u[1]} is referenced but not assigned.`),n.at(-1).v=u[1])}return n.sort((l,d)=>l.ln-d.ln||l.col-d.col)}var rr={error:q.red??"\x1B[31m",warning:"\x1B[33m",info:"\x1B[32m",style:"\x1B[32m"};$.shellcheck=e=>{if(e.args.includes("--version")||e.args.includes("-V"))return e.out(`ShellCheck - shell script analysis tool
version: 0.9.0
license: GNU General Public License, version 3
website: https://www.shellcheck.net
`),0;let[t,n]=I(e,"S:e:f:xas:C:o:W:",{severity:"S",exclude:"e",format:"f","external-sources":"x",shell:"s",color:"C"},{code:3});if(!n.length)return e.err(`No files specified.

Usage: shellcheck [OPTIONS...] FILES...
  -e CODE1,CODE2..  --exclude=CODE1,CODE2..  Exclude types of warnings
  -f FORMAT         --format=FORMAT          Output format (checkstyle, diff, gcc, json, json1, quiet, tty)
  -S SEVERITY       --severity=SEVERITY      Minimum severity of errors to consider (error, warning, info, style)
`),3;let s=Vs[t.S??"style"]??0,o=new Set((t.e??"").split(",").filter(Boolean).map(c=>+c.replace(/^SC/i,""))),r=t.f??"tty",i=!1,a=0,l=e.tty&&t.C!=="never",d=(c,h)=>l?h+c+"\x1B[0m":c,u=[];for(let c of n){let h;try{h=e.vfs.read(e.abs(c),e.who)}catch(m){e.err(`${c}: ${m.message==="No such file or directory"?"does not exist":m.message}
`),a=2;continue}e.sh.note("read",e.abs(c)),e.sh.note("shellcheck",c);let f=or(h).filter(m=>Vs[m.lvl]>=s&&!o.has(m.code));if(e.sh.note("shellcheck-found",f.length),!f.length)continue;i=!0;let p=h.split(`
`);if(r==="gcc"){for(let m of f)e.out(`${c}:${m.ln}:${m.col}: ${m.lvl==="style"||m.lvl==="info"?"note":m.lvl}: ${m.msg} [SC${m.code}]
`);continue}if(r==="quiet")continue;let g=new Map;for(let m of f)g.has(m.ln)||g.set(m.ln,[]),g.get(m.ln).push(m);for(let[m,w]of g){let y=`
${d(`In ${c} line ${m}:`,"\x1B[1m")}
${p[m-1]}
`;for(let x of w){let S=" ".repeat(Math.max(0,x.col-1));y+=d(`${S}^-- SC${x.code} (${x.lvl}): ${x.msg}`,rr[x.lvl])+`
`}let b=w.find(x=>x.fix);b&&(y+=`
Did you mean:
${b.fix}
`),e.out(y);for(let x of w)u.push(x)}}if(i&&r==="tty"){let c=[...new Map(u.map(h=>[h.code,h])).values()];e.out(`
For more information:
${c.map(h=>`  ${sr}SC${h.code} -- ${h.msg.length>40?h.msg.slice(0,40)+" ...":h.msg}`).join(`
`)}
`)}return a||(i?1:0)};$.shellcheck.ownVersion=!0;Tt.shellcheck={sum:"find bugs and bad habits in shell scripts",syn:"shellcheck [option]... file...",desc:"Reads a script without running it and explains the problems it finds: missing quotes, cd without a fallback, unused variables and more. Each finding has a code like SC2086 with a page on the wiki. Exit code 0 means nothing was found.",opts:[["-S SEVERITY","only show findings of this level or worse: error, warning, info, style"],["-e CODE","leave out these codes, like -e SC2034"],["-f gcc","one finding per line: file:line:column"],["# shellcheck disable=SC2086","a comment that turns a check off for the next line"]],ex:[["shellcheck backup.sh","Check one script"],["shellcheck -S warning *.sh","Only warnings and errors, for all scripts here"]],cat:"Shell and scripting"};Vn();var Yt={30:"k",31:"r",32:"g",33:"y",34:"b",35:"m",36:"c",37:"w",90:"K"};function jn(e,t={}){let n=document.createDocumentFragment(),s=/\x1b\[([\d;]*)m/g,o=0,r,i=a=>{if(!a)return;let l=[t.b&&"tb",t.d&&"td",t.v&&"tv",t.f&&"t"+t.f,t.g&&"tg"+t.g].filter(Boolean).join(" ");n.append(l?C("span",{class:l},a):a)};for(;r=s.exec(e);){i(e.slice(o,r.index)),o=s.lastIndex;for(let a of(r[1]||"0").split(";").map(Number))a?a===1?t.b=1:a===2?t.d=1:a===7?t.v=1:Yt[a]?t.f=Yt[a]:Yt[a-10]&&(t.g=Yt[a-10]):t.b=t.d=t.v=t.f=t.g=null}return i(e.slice(o)),n}var ir={parse:Be,complete:Gn,more:e=>e instanceof St,syntax:(e,t,n)=>e instanceof Mt?(n.write(`bash: ${e.message}
`),n.sh.code=2,!0):!1,crash:e=>`bash: something went wrong in the simulation: ${e.message}
`,hist:!0,cont:()=>["> "],keys:["|","/","-","~",">"],prompt:e=>[C("b.p-u",{class:e.user==="root"?"root":""},`${e.user}@${e.host}`),":",C("b.p-d",{},e.dir),e.sym+" "],start:(e,t)=>{let n=e.m,s=new Et({...n,user:n.user,cmds:$,missing:[...n.missing??[]],note:t});return s.term=e,n.sh=s,s.history=n.history??=[],Object.assign(s.aliases,{ls:"ls --color=auto",grep:"grep --color=auto",ll:"ls -alF",la:"ls -A",l:"ls -CF"}),n.start&&(s.cwd=n.start),s.vars.PWD=s.cwd,s},hello:e=>{typeof e.m.banner=="string"?e.write(e.m.banner+`
`):e.m.banner!==!1&&e.write(`Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)

  This is a simulated computer. Nothing here can harm yours.
  \x1B[32mman ls\x1B[0m opens the manual. \x1B[32mCtrl+C\x1B[0m stops a command.

Last login: Tue Nov 17 17:41:09 2026 from 10.20.4.31
`)}},Un=class{constructor(t,n,s=ir){this.lang=s,this.ctx=n,this.m=n.machine,this.st={},this.queue=[],this.hi=null,this.busy=!1,this.cols=80,this.out=C("pre.t-out",{ariaLive:"off"}),this.prompt=C("span.t-prompt"),this.mirror=C("span.t-mirror"),this.line=C("div.t-line",{},this.prompt,this.mirror),this.ta=C("textarea.t-in",{rows:1,spellcheck:!1,autocapitalize:"off",autocomplete:"off",ariaLabel:"Terminal input","data-focus":""}),this.ta.setAttribute("autocorrect","off"),this.ta.dataset.focus="",this.scroll=C("div.t-scroll",{},this.out,this.line),this.keys=C("div.t-keys",{},[["Tab","Tab"],["Ctrl+C","c"],["↑","ArrowUp"],["↓","ArrowDown"],...s.keys.map(o=>[o,o]),["Esc","Escape"]].map(([o,r])=>C("button",{type:"button",onPointerdown:i=>{i.preventDefault(),r.length===1&&o!=="Ctrl+C"?this.mode?this.mode.key({key:r,preventDefault(){}}):this.insert(r):this.key({key:r,ctrlKey:o==="Ctrl+C",preventDefault(){},fake:!0}),this.ta.focus()}},o))),this.el=C("div.term",{onMousedown:o=>{this.md=[o.clientX,o.clientY]},onMouseup:o=>{!String(getSelection())&&!o.target.closest(".t-full textarea,.t-full button,.t-keys")&&this.ta.focus({preventScroll:!0})}},this.scroll,this.ta,this.keys),t.append(this.el),this.ta.addEventListener("input",()=>{if(this.mode){this.mode.text&&this.mode.text(this.ta.value),this.ta.value="";return}this.draw()}),this.ta.addEventListener("keydown",o=>this.key(o)),this.ta.addEventListener("paste",o=>this.paste(o));for(let o of["focus","blur"])this.ta.addEventListener(o,()=>{this.el.classList.toggle("foc",o==="focus"),this.draw()});document.addEventListener("selectionchange",this.sel=()=>{document.activeElement===this.ta&&this.draw()}),this.ro=new ResizeObserver(()=>this.measure()),this.ro.observe(this.el),this.sh=s.start(this,(o,...r)=>this.note(o,...r)),s.hello(this),this.showPrompt(),requestAnimationFrame(()=>this.measure())}note(t,...n){let s=this.ctx.state;if(t!=="invoke"){if(t==="ran"){n[2]===0&&n[0]!=="["&&Je.cmd(n[0]),s?.note("ran",n[0],n[1],n[2]);return}if(t==="rmroot"){s?.note("egg","rmroot");return}s?.note(t,...n)}}measure(){let t=C("span",{style:{visibility:"hidden",position:"absolute"}},"M".repeat(40));this.out.append(t);let n=t.getBoundingClientRect().width/40;t.remove(),n&&(this.cw=n,this.cols=Math.max(24,Math.floor((this.scroll.clientWidth-24)/n)),this.rows=Math.max(6,Math.floor((this.scroll.clientHeight-16)/(this.lh=parseFloat(getComputedStyle(this.out).lineHeight)||19)))),this.mode?.resize?.()}write(t){if(t){if(this.said!=null&&this.said.length<2e4&&(this.said+=String(t).replace(/\x1b\[[\d;]*[A-Za-z]/g,"")),t.includes("\b")&&(t=t.replace(/[^\n]\x08/g,"")),this.out.lastChild?.nodeType===3&&this.out.childNodes.length>6e3)for(;this.out.childNodes.length>4e3;)this.out.firstChild.remove();this.out.append(jn(t,this.st)),this.pin()}}pin(){this.pinning||(this.pinning=!0,requestAnimationFrame(()=>{this.pinning=!1,this.scroll.scrollTop=this.scroll.scrollHeight}))}clear(){de(this.out),this.st={}}promptNodes(){return this.asking?[this.asking.prompt]:this.more?this.lang.cont(this):this.lang.prompt(this.sh.prompt(),this)}showPrompt(){de(this.prompt).append(...this.promptNodes()),this.line.hidden=!1,this.draw(),this.pin()}draw(){if(this.mode)return;let t=this.ta.value,n=this.ta.selectionStart??t.length,s=this.ta.selectionEnd??n,o=this.asking?.secret;if(de(this.mirror),o){this.mirror.append(C("i.caret",{}," "));return}this.mirror.append(t.slice(0,n)),n!==s?this.mirror.append(C("mark",{},t.slice(n,s)),t.slice(s)):this.mirror.append(C("i.caret",{},t[n]&&t[n]!==`
`?t[n]:" "),t.slice(n+1))}insert(t){let n=this.ta.selectionStart,s=this.ta.selectionEnd;this.ta.setRangeText(t,n,s,"end"),this.draw()}setLine(t){this.ta.value=t,this.ta.setSelectionRange(t.length,t.length),this.draw(),this.pin()}type(t){this.mode||this.busy||(this.setLine(t),this.ta.focus())}paste(t){let n=t.clipboardData?.getData("text")??"";if(this.mode?.paste){t.preventDefault(),this.mode.paste(n);return}if(!n.includes(`
`))return;t.preventDefault();let s=n.replace(/\r/g,"").split(`
`);this.insert(s.shift());let o=s.pop();this.queue.push(...s,{rest:o}),this.enter()}key(t){if(this.mode){this.mode.key(t)!==!1&&t.preventDefault();return}let n=t.key,s=this.ta,o=t.ctrlKey&&!t.metaKey&&!t.altKey,r=s.value,i=s.selectionStart,a=()=>t.preventDefault();if(o&&n.toLowerCase()==="c"){if(String(getSelection())&&!t.fake&&!this.busy)return;if(a(),this.busy&&!this.asking)this.write(`^C
`),this.sh.job?.interrupt(),this.ctx.state?.set("ctrlc");else{if(this.commit("^C"),this.more="",this.asking){let l=this.asking;this.asking=null,l.reject(new Ne)}else this.sh.code=130,this.showPrompt();this.ctx.state?.set("ctrlc")}this.queue=[];return}if(o&&n.toLowerCase()==="z"&&this.busy){a(),this.write("^Z"),this.sh.job?.stop()||this.write(`
`),this.ctx.state?.set("ctrlz");return}if(this.rs&&this.rsKey(t)){a();return}if(n==="Enter"){a(),this.enter();return}if(this.busy&&!this.asking){o&&n.toLowerCase()==="l"&&(a(),this.clear()),n==="Tab"&&a();return}if(o)switch(n.toLowerCase()){case"l":a(),this.clear(),this.ctx.state?.set("ctrll");return;case"d":if(r)a(),s.setRangeText("",i,i+1,"end"),this.draw();else if(a(),!this.asking)this.exitShell(0,!0);else if(/^at> /.test(this.asking.prompt.textContent)){let l=this.asking;this.asking=null,this.line.hidden=!0,l.resolve("<EOT>")}return;case"a":a(),s.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrla");return;case"e":a(),s.setSelectionRange(r.length,r.length),this.draw();return;case"u":a(),this.kill=r.slice(0,i),s.value=r.slice(i),s.setSelectionRange(0,0),this.draw(),this.ctx.state?.set("ctrlu");return;case"k":a(),this.kill=r.slice(i),s.value=r.slice(0,i),this.draw();return;case"y":a(),this.insert(this.kill??"");return;case"w":{a();let l=/\S*\s*$/.exec(r.slice(0,i)),d=i-l[0].length;this.kill=l[0],s.value=r.slice(0,d)+r.slice(i),s.setSelectionRange(d,d),this.draw();return}case"p":a(),this.hist(-1);return;case"n":a(),this.hist(1);return;case"r":a(),this.asking||(this.rs={q:"",i:this.sh.history.length,hit:""},this.rsDraw());return}if(n==="Tab"){a(),this.asking||this.tab();return}if(this.tabs=0,n==="ArrowUp"){a(),this.asking||this.hist(-1);return}if(n==="ArrowDown"){a(),this.asking||this.hist(1);return}if(n==="PageUp"||n==="PageDown"){a(),this.scroll.scrollBy(0,(n==="PageUp"?-1:1)*this.scroll.clientHeight*.8);return}if(n==="Escape"){t.stopPropagation?.();return}["ArrowLeft","ArrowRight","Home","End"].includes(n)&&requestAnimationFrame(()=>this.draw())}hist(t){let n=this.sh.history;if(n.length){if(this.hi==null){if(t>0)return;this.save=this.ta.value,this.hi=n.length}this.hi=Math.max(0,Math.min(n.length,this.hi+t)),this.setLine(this.hi===n.length?this.save??"":n[this.hi]),this.hi===n.length&&(this.hi=null),this.ctx.state?.set("history-arrow")}}rsDraw(){de(this.prompt).append(`(${this.rs.bad?"failed ":""}reverse-i-search)\`${this.rs.q}': `),this.ta.value=this.rs.hit,this.draw()}rsKey(t){let n=this.rs,s=t.key,o=r=>{for(let i=r;i>=0;i--)if(this.sh.history[i]?.includes(n.q)){n.i=i,n.hit=this.sh.history[i],n.bad=!1;return}n.bad=!0};return t.ctrlKey&&s.toLowerCase()==="r"?(o(n.i-1),this.rsDraw(),!0):s==="Backspace"?(n.q=n.q.slice(0,-1),o(this.sh.history.length-1),this.rsDraw(),!0):s.length===1&&!t.ctrlKey&&!t.metaKey?(n.q+=s,o(Math.min(n.i,this.sh.history.length-1)),this.rsDraw(),!0):["Shift","Control","Alt","Meta"].includes(s)?!0:(this.rs=null,this.showPrompt(),this.setLine(n.hit),n.hit&&this.ctx.state?.set("ctrlr"),s==="Escape"||t.ctrlKey&&s==="g")}tab(){let t=this.ta.value.slice(0,this.ta.selectionStart),n=this.ta.value.slice(this.ta.selectionStart),{word:s,items:o}=this.lang.complete(this.sh,t);if(!o.length){Ue("tick");return}let r=t.slice(0,t.length-s.length),i=l=>{this.ta.value=r+l+n;let d=(r+l).length;this.ta.setSelectionRange(d,d),this.draw()};if(o.length===1){i(o[0].v),this.tabs=0,this.ctx.state?.set("tab");return}let a=o[0].v;for(let{v:l}of o)for(;!l.startsWith(a);)a=a.slice(0,-1);if(a=a.trimEnd(),a.length>s.length){i(a),this.ctx.state?.set("tab");return}this.tabs=(this.tabs??0)+1,this.tabs>1&&(this.commit(""),o.length>120?this.write(`Display all ${o.length} possibilities? Too many to list here. Type another letter first.
`):this.write(qn(o.map(l=>({s:l.label,w:l.label.length})),this.cols)),this.ctx.state?.set("tabtab"),this.showPrompt())}commit(t=""){let n=this.asking?.secret,s=document.createDocumentFragment();s.append(...[...this.prompt.childNodes].map(o=>o.cloneNode(!0)),n?"":this.ta.value,t,`
`),this.st={},this.out.append(s)}async enter(){let t=this.ta.value;if(this.busy&&!this.asking){this.write(`
`),this.ta.value="";return}if(this.commit(),this.ta.value="",this.hi=null,this.asking){let s=this.asking;this.asking=null,this.line.hidden=!0,s.resolve(t);return}this.rs&&(this.rs=null);let n=this.more?this.more+`
`+t:t;if(!n.trim())return this.write(this.sh.reap?.()??""),this.showPrompt(),this.next();if(!this.more&&this.lang.hist){let s=this.expandHist(n);if(s===null)return this.showPrompt(),this.next();s!==n&&(this.write(s+`
`),n=s)}if(this.lang.hist&&/^\s*:\s*\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/.test(n))return this.sh.history.push(n),this.ctx.state?.note("egg","forkbomb"),this.write(`bash: fork: retry: Resource temporarily unavailable
bash: fork: retry: Resource temporarily unavailable
bash: fork: nice try. This shell can count.
`),this.showPrompt(),this.next();try{this.lang.parse(n,this),this.more=""}catch(s){if(this.lang.more(s))return this.more=n,this.showPrompt(),this.next();if(this.more="",this.lang.syntax(s,n,this))return this.push(n),this.ctx.state?.note("line",n,2),this.showPrompt(),this.next();throw s}this.push(n),this.busy=!0,this.line.hidden=!0,this.said="";try{let s=await this.sh.run(n);this.ctx.state?.note("line",n,s,this.said)}catch(s){console.error(s),this.write(this.lang.crash(s))}this.busy=!1,!this.dead&&(this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.write(`
`),this.write(this.sh.reap?.()??""),this.showPrompt(),this.next())}push(t){let n=this.sh.history;n.at(-1)!==t&&n.push(t)}next(){let t=this.queue.shift();if(t!==void 0){if(typeof t=="object"){this.insert(t.rest);return}this.ta.value=t,this.enter()}}expandHist(t){let n=this.sh.history,s=null;if(!/!/.test(t))return t;let o=t.replace(/'[^']*'|!(!|\$|-?\d+|[A-Za-z][\w-]*)/g,(r,i,a)=>{if(!i||t[a-1]==="{"||t[a-1]==="[")return r;let l;return i==="!"?l=n.at(-1):i==="$"?l=n.at(-1)?.split(/\s+/).at(-1):/^-?\d+$/.test(i)?l=+i<0?n.at(+i):n[+i-1]:l=n.findLast(d=>d.startsWith(i)),l===void 0?(s=r,r):l});return s?(this.write(`bash: ${s}: event not found
`),null):(o!==t&&this.ctx.state?.set("bang"),o)}ask(t,{secret:n=!1}={}){return new Promise((s,o)=>{this.asking={prompt:C("span",{},t),secret:n,resolve:s,reject:o},this.out.lastChild&&!/\n$/.test(this.out.textContent.slice(-1))&&this.out.textContent&&this.write(`
`),this.showPrompt(),this.ta.focus(),this.queue.length&&typeof this.queue[0]=="string"&&this.next()})}exitShell(t,n){let s=this.sh.popFrame();n&&(this.commit(),this.write(s?`logout
`:"")),s?(s.users&&(this.sh.users=s.users),s.kind==="ssh"&&this.write(`Connection to ${s.label} closed.
`),this.ctx.state?.note("left",s.kind)):this.write(`logout
This is your last shell, so the lab keeps it open.
`),n&&this.showPrompt()}full(t){return new Promise(n=>{let s=C("div.t-full"),o=this.mode,r=i=>{s.remove(),this.mode=o,this.el.classList.toggle("is-full",!!o),this.ta.value="",this.ta.focus(),n(i)};this.el.append(s),this.el.classList.add("is-full"),this.ta.value="",this.mode=t(s,r),this.ta.focus(),this.mode.resize?.()})}pager(t,{title:n="",numbers:s=!1,man:o=!1}={}){return this.full((r,i)=>{let a=t.replace(/\n$/,"").split(`
`),l=C("pre.pg"),d=C("div.pg-bar");r.append(l,d);let u=0,c=null,h=null,f="",p=s,g=()=>Math.max(1,Math.floor(l.clientHeight/(this.lh||19))),m=this.ctx.state,w=()=>Math.max(0,a.length-g()),y=()=>{let x=g();u=Math.max(0,Math.min(w(),u)),de(l);let S=a.slice(u,u+x);S.forEach((v,A)=>{let L=C("div.pg-l");if(p&&L.append(C("span.td",{},String(u+A+1).padStart(6)+" ")),h&&h.test(v.replace(/\x1b\[[\d;]*m/g,""))){let D=v.replace(/\x1b\[[\d;]*m/g,""),T,F=new RegExp(h.source,"gi"),k=0;for(;(T=F.exec(D))&&T[0];)L.append(D.slice(k,T.index),C("mark",{},T[0])),k=F.lastIndex;L.append(D.slice(k))}else L.append(jn(v||" "));l.append(L)});for(let v=S.length;v<x;v++)l.append(C("div.pg-l.tK",{},"~"));let E=u>=w();de(d).append(c!=null?c+"▏":f?C("span.tv",{},f):C("span.tv",{},o?` ${n} line ${u+1}${E?" (END)":""} (q to quit, / to search) `:E?"(END)":u===0?n:`${n} ${Math.round((u+x)/a.length*100)}%`)),c==null&&!f&&!o&&!E&&d.append(C("span.td",{},"  space next page   / search   q quit")),f=""},b=(x,S)=>{for(let E=x;E>=0&&E<a.length;E+=S)if(h.test(a[E].replace(/\x1b\[[\d;]*m/g,""))){u=E,y();return}f="Pattern not found  (press RETURN)",y()};return r.addEventListener("wheel",x=>{u+=Math.sign(x.deltaY)*3,y()},{passive:!0}),{resize:y,key:x=>{let S=x.key;if(S.length>1&&/^(Shift|Control|Alt|Meta|CapsLock)$/.test(S)||x.metaKey)return!1;if(c!=null){if(S==="Enter"){let v=c.slice(1),A=c[0];if(c=null,A==="/"&&v){try{h=new RegExp(v,"i")}catch{h=new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i")}m?.set("pager-search"),b(u+(h.test(a[u]??"")?1:0),1);return}if(A===":"&&v==="q")return i();y()}else S==="Escape"?(c=null,y()):S==="Backspace"?(c=c.length>1?c.slice(0,-1):null,y()):S.length===1&&!x.ctrlKey&&(c+=S,y());return}let E=g();if(S==="q"||S==="Q"||x.ctrlKey&&S==="c")return m?.set("pager-quit"),i();if(S===" "||S==="f"||S==="PageDown")u+=E-1,m?.set("pager-page");else if(S==="b"||S==="PageUp")u-=E-1;else if(S==="d")u+=E>>1;else if(S==="u")u-=E>>1;else if(S==="j"||S==="ArrowDown"||S==="Enter")u++;else if(S==="k"||S==="ArrowUp")u--;else if(S==="g"||S==="Home")u=0;else if(S==="G"||S==="End")u=w(),m?.set("pager-end");else if(S==="/")c="/";else if(S===":")c=":";else{if(S==="n"&&h)return b(u+1,1);if(S==="N"&&h)return b(u-1,-1);if(S==="h")f="space/b: page  j/k: line  g/G: top/end  /word: search  n/N: next/previous  q: quit";else return!1}y()}}})}nano(t,n,s){let o=s.vfs,r=s.who,i="",a=!0,l="";if(t)try{i=o.read(t,r),a=!1,this.sh.note("read",t)}catch(d){d.code!=="ENOENT"&&(l=d.message)}return this.full((d,u)=>{let c=n??"",h="",f=null,p=C("div.na-h"),g=C("textarea.na-e",{spellcheck:!1,value:i,ariaLabel:"nano editor"}),m=C("div.na-m"),w=C("div.na-a",{hidden:!0}),y=C("div.na-f");g.setAttribute("autocorrect","off"),g.setAttribute("autocapitalize","off"),d.classList.add("nano"),d.append(p,g,m,w,y);let b=i,x=()=>g.value!==b,S=_=>{de(m),_&&m.append(C("span.tv",{},`[ ${_} ]`))},E=()=>{de(p).append(C("span",{},"  GNU nano 7.2"),C("span",{},c||"New Buffer"),C("span",{},x()?"Modified  ":""))},v=_=>_.replace("^","").toLowerCase(),A=_=>{de(y).append(..._.map(([O,K])=>C("button",{type:"button",tabIndex:-1,onPointerdown:V=>{V.preventDefault(),U(v(O))}},C("b",{},O)," "+K)))},L=[["^G","Help"],["^O","Write Out"],["^W","Where Is"],["^K","Cut"],["^X","Exit"],["^R","Read File"],["^\\","Replace"],["^U","Paste"],["^C","Location"],["^/","Go To Line"]];A(L);let D=(_,O,K,V)=>{f={cb:V,keys:K},w.hidden=!1,de(w).append(C("span",{},_));let N=null;O!=null&&(N=C("input",{value:O,spellcheck:!1,ariaLabel:_}),w.append(N),N.focus(),N.select(),N.addEventListener("keydown",j=>{if(j.stopPropagation(),j.key==="Enter"){j.preventDefault();let W=N.value;T(),V(W)}else(j.key==="Escape"||j.ctrlKey&&j.key.toLowerCase()==="c")&&(j.preventDefault(),T(),S("Cancelled"))})),A(K)},T=()=>{f=null,w.hidden=!0,A(L),g.focus()},F=_=>D("File Name to Write: ",c,[["^C","Cancel"]],O=>{if(!O)return S("Cancelled");let K=this.sh.abs(O);try{let V=g.value;V&&!V.endsWith(`
`)&&(V+=`
`),o.write(K,V,r),b=g.value=V,c=O,this.sh.note("wrote",K),this.ctx.state?.set("nano-saved"),S(`Wrote ${V.split(`
`).length-1} lines`),E(),_?.()}catch(V){S(`Error writing ${O}: ${V.message}`),Ue("bad")}}),k=()=>{let _=g.selectionStart,O=g.value,K=O.lastIndexOf(`
`,_-1)+1,V=O.indexOf(`
`,_);return V<0?V=O.length:V++,[K,V]},M=-1,U=_=>{if(f){if(_==="c")T(),S("Cancelled");else if(f.yn){let O=f.yn;_==="y"?(T(),O(!0)):_==="n"&&(T(),O(!1))}return}if(_==="x"){if(!x())return u();D("Save modified buffer? ",null,[["Y","Yes"],["N","No"],["^C","Cancel"]],null),f.yn=O=>O?F(u):u();return}if(_==="o")return F();if(_==="k"){let[O,K]=k(),V=g.value.slice(O,K);h=M===O?h+V:V,M=O,g.setRangeText("",O,K,"start"),E();return}if(_==="u"){g.setRangeText(h,g.selectionStart,g.selectionEnd,"end"),E();return}if(_==="w")return D("Search: ",this.lastS??"",[["^C","Cancel"]],O=>{this.lastS=O;let K=g.value.toLowerCase(),V=K.indexOf(O.toLowerCase(),g.selectionEnd);if(V<0&&(V=K.indexOf(O.toLowerCase())),V<0)return S(`"${O}" not found`);g.setSelectionRange(V,V+O.length);let N=K.slice(0,V).split(`
`).length;g.scrollTop=Math.max(0,(N-5)*(this.lh??19)),this.ctx.state?.set("nano-search")});if(_==="\\")return D("Search (to replace): ","",[["^C","Cancel"]],O=>O&&D(`Replace "${O}" with: `,"",[["^C","Cancel"]],K=>{let V=g.value.split(O).length-1;g.value=g.value.split(O).join(K),S(`Replaced ${V} occurrence${V===1?"":"s"}`),E()}));if(_==="/"||_==="_")return D("Enter line number: ","",[["^C","Cancel"]],O=>{let K=g.value.split(`
`),V=Math.max(1,Math.min(K.length,+O||1)),N=K.slice(0,V-1).join(`
`).length+(V>1?1:0);g.setSelectionRange(N,N)});if(_==="c"){let O=g.value.slice(0,g.selectionStart).split(`
`);return S(`line ${O.length}/${g.value.split(`
`).length}, col ${O.at(-1).length+1}`)}if(_==="g")return S("Type to edit. ^O saves, ^X exits. ^ means the Ctrl key");if(_==="r")return S("Read File is not part of this simulation")};return g.addEventListener("keydown",_=>{_.stopPropagation();let O=_.key.toLowerCase(),K={f1:"g",f2:"x",f3:"o",f6:"w",f9:"k",f10:"u"}[O];if(f?.yn){_.preventDefault(),U((_.ctrlKey,O));return}if(_.ctrlKey&&!_.metaKey&&!_.altKey&&/^[xokuwgcr\\/_]$/.test(O)||K){_.preventDefault(),U(K??O);return}_.key==="Tab"&&(_.preventDefault(),g.setRangeText("	",g.selectionStart,g.selectionEnd,"end")),M=O==="k"?M:-1}),g.addEventListener("input",()=>{E(),S("")}),E(),S(l?`Error reading ${n}: ${l}`:a?t?"New File":"Welcome to nano. For basic help, type Ctrl+G.":`Read ${i.split(`
`).length-1} lines${o.can(o.get(t),"w",r)?"":" (Warning: no write permission)"}`),setTimeout(()=>{g.focus(),g.setSelectionRange(0,0)},0),this.editing=x,{key:()=>!1}}).finally(()=>{this.editing=null})}vim(t,n,s){let o=s.vfs,r=s.who,i="",a=!0;if(t)try{i=o.read(t,r),a=!1,this.sh.note("read",t)}catch(l){if(l.code!=="ENOENT")return this.write(`"${n}" ${l.message}
`),Promise.resolve()}return this.full((l,d)=>{let u=i.replace(/\n$/,"").split(`
`),c=0,h=0,f=0,p="n",g="",m="",w=t?`"${n}" ${a?"[New]":`${u.length}L, ${i.length}B`}`:"",y={t:[],line:!0},b=[],x=[],S=null,E=!1,v=!1,A=n,L=0,D=this.ctx.state;D?.set("vim-open");let T=C("pre.vi"),F=C("div.vi-b");l.append(T,F),t||(u=[""]);let k=()=>{b.push([u.slice(),c,h]),x=[],v=!0},M=()=>u[h]??"",U=()=>{h=Math.max(0,Math.min(u.length-1,h)),c=Math.max(0,Math.min(M().length-(p==="i"?0:1),c)),c<0&&(c=0)},_=()=>{U();let R=Math.max(3,Math.floor(T.clientHeight/(this.lh||19)));h<f&&(f=h),h>=f+R&&(f=h-R+1),de(T);for(let P=0;P<R;P++){let G=f+P,B=C("div.pg-l");if(G>=u.length){B.append(C("span.tb.tfb",{class:"tb tblue"},"~")),T.append(B);continue}E&&B.append(C("span.ty",{},String(G+1).padStart(3)+" "));let z=u[G],Y=p==="v"&&G>=Math.min(L,h)&&G<=Math.max(L,h);if(G===h)B.append(z.slice(0,c),C("i.caret",{class:p==="i"?"thin":""},z[c]??" "),z.slice(c+1));else if(S&&S.test(z)){let Q=0,ae,ue=new RegExp(S.source,"g");for(;(ae=ue.exec(z))&&ae[0];)B.append(z.slice(Q,ae.index),C("mark",{},ae[0])),Q=ue.lastIndex;B.append(z.slice(Q))}else B.append(z||" ");Y&&B.classList.add("tv"),T.append(B)}de(F).append(C("span",{},p===":"?g+"▏":p==="i"?C("b",{},"-- INSERT --"):p==="v"?C("b",{},"-- VISUAL LINE --"):w),C("span",{},`${m}   ${h+1},${c+1}   ${u.length<=R?"All":f===0?"Top":f+R>=u.length?"Bot":Math.round(f/(u.length-R)*100)+"%"}`))},O=R=>{let P=R?this.sh.abs(R):t&&A===n?t:A?this.sh.abs(A):null;if(!P)return w="E32: No file name",!1;try{let G=u.join(`
`)+`
`;return o.write(P,G,r),this.sh.note("wrote",P),R&&!A&&(A=R),v=!1,w=`"${R??A}" ${u.length}L, ${G.length}B written`,D?.set("vim-saved"),!0}catch{return w=`"${R??A}" E212: Can't open file for writing`,!1}},K=R=>{if(S){for(let P=1;P<=u.length+1;P++){let G=(h+R*P+u.length*4)%u.length,B=S.exec(u[G]);if(B){(R>0&&G<=h||R<0&&G>=h)&&(w=`search hit ${R>0?"BOTTOM, continuing at TOP":"TOP, continuing at BOTTOM"}`),h=G,c=B.index,D?.set("vim-search");return}}w=`E486: Pattern not found: ${S.source}`}},V=()=>{let R=g.slice(1),P=g[0];if(p="n",g="",P==="/"||P==="?"){if(R){try{S=new RegExp(R)}catch{S=null,w="E486: Pattern not found: "+R;return}let B=S.exec(M().slice(c+1));B&&P==="/"?(c+=B.index+1,D?.set("vim-search")):K(P==="/"?1:-1)}return}let G;if(/^\d+$/.test(R)){h=+R-1,c=0;return}if(R==="$"){h=u.length-1;return}if(G=/^w(?:rite)?(!)?(?:\s+(\S+))?$/.exec(R)){O(G[2]);return}if(/^(wq|x|wq!|x!)$/.test(R))return!(R[0]==="w"||v)||O()?(D?.set("vim-quit"),d()):void 0;if(R==="q"||R==="qa"){if(v){w="E37: No write since last change (add ! to override)",Ue("tick");return}return D?.set("vim-quit"),d()}if(R==="q!"||R==="qa!")return D?.set("vim-quit"),D?.set("vim-force"),d();if(/^(set )?nu(mber)?$|^set nu$/.test(R)){E=!0;return}if(/^set no(nu|number)$/.test(R)){E=!1;return}if(/^noh/.test(R)){S=null;return}if(G=/^(%|\d+,\d+|\d+,\$)?s\/((?:\\.|[^/])*)\/((?:\\.|[^/])*)(?:\/([gi]*))?$/.exec(R)){let B=h,z=h;if(G[1]==="%")B=0,z=u.length-1;else if(G[1]){let[ue,Oe]=G[1].split(",");B=ue-1,z=Oe==="$"?u.length-1:Oe-1}let Y;try{Y=new RegExp(G[2],"g"+(G[4]?.includes("i")?"i":""))}catch{w="E486: bad pattern";return}k();let Q=0,ae=0;for(let ue=B;ue<=z&&ue<u.length;ue++){let Oe=0;u[ue]=u[ue].replace(Y,Fn=>Oe&&!G[4]?.includes("g")?Fn:(Oe++,G[3].replace(/\\(.)/g,"$1").replace(/&/g,Fn))),Oe&&(Q+=Oe,ae++,h=ue)}w=Q?`${Q} substitution${Q>1?"s":""} on ${ae} line${ae>1?"s":""}`:`E486: Pattern not found: ${G[2]}`,Q&&D?.set("vim-sub");return}if(R==="help"||R==="h"){w="i insert  Esc normal  :w save  :q quit  :wq both  :q! discard";return}R&&(w=`E492: Not an editor command: ${R}`)},N=R=>{if(R>0){let P=/^(\w+|[^\w\s]+)?\s*/.exec(M().slice(c));c+P[0].length>=M().length&&h<u.length-1?(h++,c=/^\s*/.exec(M())[0].length):c+=P[0].length||1}else{c===0&&h>0&&(h--,c=M().length);let P=/(\w+|[^\w\s]+)\s*$/.exec(M().slice(0,c));c=P?P.index:0}},j=(R,P)=>{if(w="",P&&R==="r"){let Q=x.pop();Q?(b.push([u.slice(),c,h]),[u,c,h]=Q):w="Already at newest change";return}if(P&&(R==="d"||R==="f")){h+=12;return}if(P&&(R==="u"||R==="b")){h-=12;return}if(P&&R==="c"){m="",w="Type  :q!  and press <Enter> to abandon all changes and exit Vim";return}if(P)return;if(/[1-9]/.test(R)||R==="0"&&/\d$/.test(m)){m+=R;return}let G=/^(\d*)(.*)$/.exec(m),B=+(G[1]||1),z=G[2],Y=()=>{p="i",D?.set("vim-insert")};if(m="",z){if(z==="g"){R==="g"&&(h=G[1]?B-1:0,c=0);return}if(z==="r"){R.length===1&&(k(),u[h]=M().slice(0,c)+R+M().slice(c+1));return}if(z==="Z")return R==="Z"?(v&&O(),d()):R==="Q"?d():void 0;let Q=(ae,ue)=>{k();let Oe=M();y={t:[Oe.slice(ae,ue)],line:!1},z!=="y"&&(u[h]=Oe.slice(0,ae)+Oe.slice(ue),c=ae),z==="c"&&Y(),D?.set("vim-"+z)};if(R===z){k(),y={t:u.slice(h,h+B),line:!0},z==="d"&&(u.splice(h,B),u.length||(u=[""]),B>2&&(w=`${B} fewer lines`)),z==="c"&&(u.splice(h,B,""),c=0,Y()),z==="y"&&B>2&&(w=`${B} lines yanked`),D?.set("vim-"+z+z);return}if(R==="w"||R==="e"){let ae=(R==="w"&&z!=="c"?/^(\w+|[^\w\s]+)?\s*/:/^\s*(\w+|[^\w\s]+)?/).exec(M().slice(c));Q(c,c+(ae[0].length||1));return}if(R==="$")return Q(c,M().length);if(R==="0")return Q(0,c);if(R==="G"&&z==="d"){k(),y={t:u.splice(h),line:!0},u.length||(u=[""]);return}return}switch(R){case"h":case"ArrowLeft":case"Backspace":c-=B;break;case"l":case"ArrowRight":case" ":c+=B;break;case"j":case"ArrowDown":case"Enter":h+=B;break;case"k":case"ArrowUp":h-=B;break;case"w":for(let Q=0;Q<B;Q++)N(1);break;case"b":for(let Q=0;Q<B;Q++)N(-1);break;case"e":{let Q=/^.\s*(\w+|[^\w\s]+)/.exec(M().slice(c));Q&&(c+=Q[0].length-1);break}case"0":case"Home":c=0;break;case"^":c=/^\s*/.exec(M())[0].length;break;case"$":case"End":c=M().length;break;case"G":h=G[1]?B-1:u.length-1;break;case"g":case"d":case"y":case"c":case"r":case"Z":m=(G[1]||"")+R;break;case"i":Y(),b.length,k();break;case"a":k(),p="i",c=Math.min(M().length,c+1),Y();break;case"I":k(),c=/^\s*/.exec(M())[0].length,Y();break;case"A":k(),Y(),c=M().length;break;case"o":k(),u.splice(h+1,0,""),h++,c=0,Y();break;case"O":k(),u.splice(h,0,""),c=0,Y();break;case"x":case"Delete":k(),y={t:[M().slice(c,c+B)],line:!1},u[h]=M().slice(0,c)+M().slice(c+B),D?.set("vim-x");break;case"D":k(),y={t:[M().slice(c)],line:!1},u[h]=M().slice(0,c);break;case"C":k(),u[h]=M().slice(0,c),Y();break;case"J":h<u.length-1&&(k(),u[h]=M()+" "+u.splice(h+1,1)[0].trim());break;case"p":case"P":if(y.t.length){k();for(let Q=0;Q<B;Q++)if(y.line)u.splice(R==="p"?h+1:h,0,...y.t),R==="p"&&h++,c=0;else{let ae=R==="p"?c+1:c;u[h]=M().slice(0,ae)+y.t[0]+M().slice(ae),c=ae+y.t[0].length-1}D?.set("vim-p")}break;case"u":{let Q=b.pop();Q?(x.push([u.slice(),c,h]),[u,c,h]=Q,w="1 change; before #1",D?.set("vim-u")):w="Already at oldest change";break}case":":case"/":case"?":p=":",g=R;break;case"n":K(1);break;case"N":K(-1);break;case"V":case"v":p="v",L=h;break;case"Escape":S=null;break}},W=R=>{for(let P of R)if(P===`
`){let G=M();u[h]=G.slice(0,c),u.splice(h+1,0,G.slice(c)),h++,c=0}else u[h]=M().slice(0,c)+P+M().slice(c),c++;v=!0};return l.addEventListener("wheel",R=>{h+=Math.sign(R.deltaY)*3,_()},{passive:!0}),this.editing=()=>v,{resize:_,paste:R=>{p==="i"&&(W(R.replace(/\r/g,"")),_())},text:R=>{p==="i"&&(W(R),_())},key:R=>{let P=R.key;if(/^(Shift|Control|Alt|Meta|CapsLock|Dead|Process|Unidentified)$/.test(P)||R.metaKey||R.isComposing)return!1;let G=R.ctrlKey;if(p==="i")if(P==="Escape"||G&&(P==="["||P==="c"))p="n",c--,D?.set("vim-esc");else if(P==="Enter")W(`
`);else if(P==="Backspace"){if(c>0)u[h]=M().slice(0,c-1)+M().slice(c),c--;else if(h>0){let B=u.splice(h,1)[0];h--,c=M().length,u[h]+=B}v=!0}else if(P==="Delete")u[h]=M().slice(0,c)+M().slice(c+1);else if(P==="Tab")W("    ");else if(P==="ArrowLeft")c--;else if(P==="ArrowRight")c++;else if(P==="ArrowUp")h--;else if(P==="ArrowDown")h++;else if(P==="Home")c=0;else if(P==="End")c=M().length;else if(P.length===1&&!G)W(P);else return!1;else if(p===":")if(P==="Enter"){if(V()===void 0&&!l.isConnected)return}else if(P==="Escape")p="n",g="";else if(P==="Backspace")g=g.slice(0,-1),g||(p="n");else if(P.length===1&&!G)g+=P;else return!1;else if(p==="v")if(P==="Escape"||P==="V"||P==="v")p="n";else if(P==="j"||P==="ArrowDown")h++;else if(P==="k"||P==="ArrowUp")h--;else if(P==="G")h=u.length-1;else if("dyx".includes(P)){let B=Math.min(L,h),z=Math.max(L,h);k(),y={t:u.slice(B,z+1),line:!0},P!=="y"&&(u.splice(B,z-B+1),u.length||(u=[""])),w=`${z-B+1} lines ${P==="y"?"yanked":"deleted"}`,h=B,p="n"}else return!1;else j(P,G);l.isConnected&&_()}}}).finally(()=>{this.editing=null})}top(t){return this.full((n,s)=>{let o=C("pre.pg.top");n.append(o);let r="cpu",i=null,a="",l=()=>{if(!n.isConnected)return;this.sh.procs.tick();let c=Math.max(4,Math.floor(o.clientHeight/(this.lh||19))-8);de(o).append(jn(gn(t,c,r).replace(/\n\n/,`
${i!=null?"PID to signal/kill [default pid = 1184] "+i+"▏":a}
`)))},d=()=>{clearInterval(u),s()},u=setInterval(l,1400);return this.ctx.state?.set("top"),{resize:l,key:c=>{let h=c.key;if(i!=null){if(h==="Enter"){let f=this.sh.procs.kill(+i,15,t.who);a=f==="ok"?"":f==="EPERM"?" Failed signal pid "+i+": Operation not permitted":" Invalid PID",f==="ok"&&this.sh.note("killed",+i,15),i=null}else h==="Backspace"?i=i.slice(0,-1):h==="Escape"?i=null:/\d/.test(h)&&(i+=h);l();return}if(h==="q"||c.ctrlKey&&h==="c")return d();if(h==="M")r="mem",this.ctx.state?.set("top-mem");else if(h==="P")r="cpu";else if(h==="k")i="";else if(h==="h")a=" q quit   M sort by memory   P sort by CPU   k kill";else return!1;l()}}})}train(){return this.full((t,n)=>{let s=["      ====        ________                ___________ ","  _D _|  |_______/        \\__I_I_____===__|_________| ","   |(_)---  |   H\\________/ |   |        =|___ ___|   ","   /     |  |   H  |  |     |   |         ||_| |_||   ","  |      |  |   H  |__--------------------| [___] |   ","  | ________|___H__/__|_____/[][]~\\_______|       |   ","  |/ |   |-----------I_____I [][] []  D   |=======|__ ","__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__ "," |/-=|___|=    ||    ||    ||    |_____/~\\___/        ","  \\_/      \\O=====O=====O=====O/      \\_/            "],o=C("pre.pg.train");t.append(o);let r=this.cols,i=0,a=setInterval(()=>{r-=2,i++;let l=["   (@@) (  ) (@)  ( )  @@    ()    @","  (   )   (@@@@)   (    )    (@@@)"][(i>>3)%2];o.textContent=`

`+[l,...s].map(d=>(r>=0?" ".repeat(r)+d:d.slice(-r)).slice(0,this.cols)).join(`
`),r<-56&&(clearInterval(a),n())},Ct()?12:45);return{key:()=>{}}})}matrix(){return this.full((t,n)=>{let s=C("canvas.mx");t.append(s);let o=s.getContext("2d"),r,i,a,l=()=>{r=s.width=t.clientWidth,i=s.height=t.clientHeight,a=Array.from({length:Math.ceil(r/14)},()=>Math.random()*-40)};l();let d=setInterval(()=>{o.fillStyle="rgba(8,13,11,.16)",o.fillRect(0,0,r,i),o.font="14px JetBrains Mono,monospace",a.forEach((u,c)=>{let h=String.fromCharCode(33+Math.random()*90);o.fillStyle=Math.random()<.05?"#eafff2":"#34e27a",o.fillText(h,c*14,u*16),a[c]=u*16>i&&Math.random()>.95?0:u+1})},55);return{resize:l,key:u=>{(u.key==="q"||u.key==="Escape"||u.ctrlKey)&&(clearInterval(d),n())}}})}meltdown(){return this.full((t,n)=>{t.classList.add("melt");let s=C("pre.pg");t.append(s);let o=["removed '/boot/vmlinuz-6.8.0-49-generic'","removed '/etc/passwd'","removed '/home/learner/every photo you ever took'","removed '/usr/bin/ls'","removed '/usr/bin/rm'","","Kernel panic - not syncing: someone typed the thing","","...","","Just kidding. This computer is simulated, so everything is still here.","On a real server, that was the whole server.","","Rule: read every rm command twice, and check where / and * are.","","Press any key to get your shell back."],r=0,i=setInterval(()=>{s.append(o[r++]+`
`),r>=o.length&&clearInterval(i)},170);return this.ctx.state?.note("egg","rmroot"),{key:()=>{r>=o.length&&n()}}})}close(){this.dead=!0,this.ro.disconnect(),document.removeEventListener("selectionchange",this.sel),this.sh.job?.interrupt()}},Yi={title:"Terminal",w:860,h:520,min:[340,200],desc:"command line shell bash",create:ar()};function ar(e,t){return(n,s)=>{let o=new Un(n,s,typeof e=="function"?e(s):e),r=s.machine;return r.term=o,o.ta.addEventListener("focus",()=>{r.term=o,e&&(r.sh=o.sh)}),{term:o,open:i=>i?.type&&o.type(i.type),mounted:()=>o.ta.focus(),canClose:()=>!(o.editing?.()&&!confirm("There are unsaved changes in the editor. Close the terminal anyway?")),close:()=>{o.close(),r.term===o&&(r.term=null)},title:t?t(r):`${r.user}@${r.host}`}}}var pe="/C/$Recycle.Bin",lr=e=>e==="/C"?"C:\\":e.replace(/^\/C/,"C:").replace(/\//g,"\\"),dr=(e,t)=>e.skin==="ws"?lr(t):t,ur={exe:"Application",txt:"Text file",md:"Markdown file",log:"Log file",csv:"CSV file",pdf:"PDF document",jpg:"JPEG image",png:"PNG image",zip:"Zip archive",gz:"Gzip archive",sh:"Shell script",docx:"Document",xlsx:"Spreadsheet",conf:"Config file",url:"Internet shortcut",html:"Web page",dll:"System library",db:"Database",php:"PHP script",lnk:"Shortcut"},_n=(e,t)=>t.t==="d"?"Folder":t.t==="l"?"Link":ur[(/\.(\w+)$/.exec(e)?.[1]??"").toLowerCase()]??(t.mode&73?"Program":"File"),_e=null,na={title:"Files",w:820,h:500,min:[340,240],single:!1,desc:"folders explorer",create(e,t){let n=t.machine,s=n.vfs,o=n.skin==="ws",r=n.kind==="win",i=()=>r?n.token(n.user,!1):{name:n.user,...n.users[n.user]},a=([N,j])=>p||!(N.startsWith(".")&&!r||r&&/[HS]/.test(j.attr??"")),l=t.args?.path??n.home,d=null,u=[],c=[],h="list",f=["name",1],p=!1,g=t.state,m=C("div.f-crumbs"),w=C("div.f-list",{tabIndex:0,"data-focus":"",role:"grid",ariaLabel:"Files"}),y=C("nav.f-side"),b=C("div.f-foot");w.dataset.focus="";let x=(N,j,W)=>C("button.ib",{type:"button",ariaLabel:j,title:j,onClick:W},st(N)),S=x("back","Back",()=>{u.length&&(c.push(l),l=u.pop(),O())}),E=x("fwd","Forward",()=>{c.length&&(u.push(l),l=c.pop(),O())}),v=x("up","Up one folder",()=>L(ne(l)));e.append(C("div.f-top",{},S,E,v,m,x("grid","Switch view",()=>{h=h==="list"?"grid":"list",O()}),(!o||r)&&C("button.ib",{type:"button",title:"Show hidden files",ariaLabel:"Show hidden files",onClick:N=>{p=!p,N.currentTarget.classList.toggle("on",p),g?.set("files.hidden"),O()}},".*")),C("div.f-main",{},y,w),b);let A=(N,j)=>{Ue("bad"),t.desk.notify(j,N instanceof ge?N.message+".":String(N),{icon:"files",kind:"bad"})},L=N=>{try{s.list(N,i())}catch(j){return A(j,`Cannot open ${J(N)}`)}N!==l&&(u.push(l),c=[],l=N,d=null,g?.note("listed",N),O(!0))},D=N=>{let j=ee(N,l),W=s.tryGet(j);if(!W)return;if(W.t==="d")return L(j);if(l===pe)return t.desk.notify("This file is in the recycle bin","Restore it first. Right-click the file and choose Restore.",{icon:"bin"});if(/\.url$/.test(N)){let P=/https?:\/\/\S+/.exec(W.data)?.[0];g?.note("open-link",P);return}let R=Object.entries(n.assoc??{}).find(([P])=>j.toLowerCase().endsWith(P));if(R)return t.desk.open(R[1],{path:j});if(W.bin)return/\.(jpe?g|png)$/i.test(N)?t.desk.notify(N,"Pictures are not drawn in this lab. You can still look at the raw bytes.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:j})}}):t.desk.notify(`Cannot open ${N}`,"No app here can show this file as text.",{icon:"files",action:t.desk.apps.includes("hex")&&{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:j})}});try{s.read(j,i()),t.desk.open("editor",{path:j})}catch(P){A(P,`Cannot open ${N}`)}},T={rename:N=>{let j=[...w.querySelectorAll("[data-n]")].find(G=>G.dataset.n===N),W=j?.querySelector(".f-n");if(!W)return;let R=C("input.f-ren",{value:N,ariaLabel:"New name",onKeydown:G=>{G.stopPropagation(),G.key==="Enter"&&R.blur(),G.key==="Escape"&&(R.value=N,R.blur())},onBlur:()=>{let G=R.value.trim();if(G&&G!==N&&!G.includes("/"))try{if(s.exists(ee(G,l)))throw new ge("EEXIST");s.move(ee(N,l),ee(G,l),i()),d=G}catch(B){A(B,`Cannot rename ${N}`)}O()}});W.replaceWith(R),R.focus();let P=N.lastIndexOf(".");R.setSelectionRange(0,P>0?P:N.length)},del:N=>{let j=ee(N,l);try{o&&l!==pe?(s.move(j,pe+"/"+N,i()),(n.binFrom??={})[N]=j,g?.note("file-binned",j)):(s.remove(j,i(),{recursive:!0}),g?.note("file-deleted",j)),d=null}catch(W){A(W,`Cannot delete ${N}`)}},restore:N=>{try{s.move(pe+"/"+N,n.binFrom?.[N]??n.home+"/"+N,i())}catch(j){A(j,`Cannot restore ${N}`)}},paste:()=>{if(!_e)return;let N=J(_e.path),j=ee(N,l);s.exists(j)&&(j=ee(N.replace(/(\.[^.]+)?$/," (copy)$1"),l));try{_e.cut?s.move(_e.path,j,i()):s.copy(_e.path,j,i()),_e.cut&&(_e=null)}catch(W){A(W,"Cannot paste")}},mk:N=>{let j=N?"New folder":"New file.txt",W=2;for(;s.exists(ee(j,l));)j=N?`New folder ${W++}`:`New file ${W++}.txt`;try{N?s.mkdir(ee(j,l),i()):s.write(ee(j,l),"",i()),O(),T.rename(j)}catch(R){A(R,"Cannot create it here")}}},F=N=>{let j=ee(N,l),W=s.tryGet(j,{follow:!1});if(!W)return;g?.note("props",j),g?.set("props:"+j);let R=s.size(W),P=[["Type",_n(N,W)],["Detected as",W.t==="f"?Kn(W).split(",")[0]:"-"],["Location",dr(n,l)],["Size",`${ce(R)} (${R.toLocaleString("en")} bytes)`],["Modified",Z("%e %b %Y, %H:%M",W.m)],...r?[["Owner",W.acl2?.o??"-"],["Attributes",[...W.attr??""].map(B=>({R:"Read-only",H:"Hidden",S:"System",A:"Archive"})[B]).join(", ")||"-"],["Publisher",W.pub??(/\.exe$/i.test(N)?"Unknown (not signed)":"-")],["Permissions",C("ul.f-acl",{},(W.acl2?.L??[]).map(B=>C("li",{},`${B.w.replace(/^.*\\/,"")}: ${B.a?"":"DENY "}${{F:"Full control",M:"Modify",RX:"Read and run",R:"Read",W:"Write"}[B.r]??B.r}${B.i?" (inherited)":""}`)))],...W.ads?.["Zone.Identifier"]?[["Security",C("div",{},"This file came from another computer. ",C("button.btn.sm",{type:"button",onClick:()=>{delete W.ads["Zone.Identifier"],g?.note("unblocked",j),g?.set("unblocked",j),G.remove()}},"Unblock"))]]:[]]:o?[["Owner",W.u],["Publisher",W.pub??(/\.exe$/i.test(N)?"Unknown (not signed)":"-")]]:[["Owner",`${W.u} : ${W.g}`],["Permissions",`${We(W)}  (${xt(W)})`],["Inode",W.ino]]],G=C("div.f-props",{role:"dialog",ariaLabel:"Properties"},C("div.f-ph",{},ct(N,W,40),C("b",{},N),C("button.ib",{type:"button",ariaLabel:"Close",onClick:()=>G.remove()},st("close",16))),C("dl",{},P.map(([B,z])=>[C("dt",{},B),C("dd",{},z)])));e.querySelector(".f-props")?.remove(),e.append(G),Jt(G,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:150}),G.querySelector("button").focus()},k=(N,j)=>{if(N.preventDefault(),N.stopPropagation(),j){M(j);let W=ee(j,l),R=s.tryGet(W,{follow:!1});t.desk.menu(N,l===pe?[{label:"Restore",run:()=>T.restore(j)},{label:"Delete for good",danger:!0,run:()=>T.del(j)},null,{label:"Properties",run:()=>F(j)}]:[{label:"Open",run:()=>D(j)},R.t==="f"&&t.desk.apps.includes("hex")?{label:"Open in Hex Viewer",run:()=>t.desk.open("hex",{path:W})}:null,null,{label:"Cut",run:()=>{_e={path:W,cut:!0}}},{label:"Copy",run:()=>{_e={path:W}}},{label:"Rename",run:()=>T.rename(j)},{label:"Delete",danger:!0,run:()=>T.del(j)},null,{label:"Properties",run:()=>F(j)}].filter((P,G,B)=>P||B[G-1]))}else t.desk.menu(N,l===pe?[{label:"Empty recycle bin",danger:!0,off:!s.list(pe).length,run:()=>{for(let[W]of s.list(pe))g?.note("file-deleted",n.binFrom?.[W]??W),s.remove(pe+"/"+W,null,{recursive:!0});g?.set("bin-emptied"),Ue("close")}}]:[{label:"New folder",run:()=>T.mk(!0)},{label:"New text file",run:()=>T.mk(!1)},{label:"Paste",off:!_e,run:T.paste},null,{label:"Refresh",run:()=>O()}])},M=N=>{d=N;for(let j of w.querySelectorAll("[data-n]")){let W=j.dataset.n===N;j.classList.toggle("sel",W),j.setAttribute("aria-selected",W)}U()},U=()=>{let N=0;try{N=s.list(l,i()).filter(a).length}catch{}let j=d&&s.tryGet(ee(d,l));de(b).append(C("span",{},`${N} item${N===1?"":"s"}`),j?C("span",{},`${d}${j.t==="f"?"  "+ce(s.size(j))+(s.size(j)<1024?" B":""):""}`):"",l===pe&&N?C("button.btn.sm",{type:"button",onClick:()=>{for(let[W]of s.list(pe))g?.note("file-deleted",n.binFrom?.[W]??W),s.remove(pe+"/"+W,null,{recursive:!0});g?.set("bin-emptied"),Ue("close")}},"Empty recycle bin"):"")},_=(N,j,W)=>{if(Xn())return;let R=null,P=null;Jn(W,{threshold:7,start:()=>{R=C("div.f-ghost",{},ct(N,s.get(ee(N,l)),28),N),document.body.append(R),j.classList.add("ghosted")},move:(G,B,z)=>{R.style.transform=`translate(${z.clientX+10}px,${z.clientY+8}px)`,document.querySelector(".shield").style.pointerEvents="none";let Y=document.elementFromPoint(z.clientX,z.clientY)?.closest("[data-drop]");document.querySelector(".shield").style.pointerEvents="",Y!==P&&(P?.classList.remove("drop"),P=Y&&Y.dataset.drop!==ee(N,l)&&Y.dataset.drop!==l?Y:null,P?.classList.add("drop"))},end:(G,B)=>{if(j.classList.remove("ghosted"),R?.remove(),P?.classList.remove("drop"),B&&P){let z=P.dataset.drop;try{if(z===pe)return T.del(N);let Y=ee(N,z);if(s.exists(Y))throw new ge("EEXIST");s.move(ee(N,l),Y,i()),Ue("snap"),g?.note("dragged-file",Y),g?.set("files.dragged")}catch(Y){A(Y,`Cannot move ${N}`)}}}})},O=N=>{s.exists(l)||(l=n.home),S.disabled=!u.length,E.disabled=!c.length,v.disabled=l==="/"||o&&l==="/C",de(m);let j=l.split("/").filter(Boolean),W=(z,Y)=>C("button.crumb",{type:"button","data-drop":Y,onClick:()=>L(Y)},z);o||m.append(W("/","/"));let R="";j.forEach((z,Y)=>{R+="/"+z,(Y||!o)&&m.append(Y?C("span.sep",{},st("fwd",12)):""),m.append(W(o&&!Y?"C:":l===pe&&Y?"Recycle Bin":z,R))}),m.scrollLeft=1e4,de(y).append(...(n.places??[]).filter(([,z])=>z===pe||s.exists(z)).map(([z,Y])=>C("button.f-pl",{type:"button",class:Y===l?"on":"","data-drop":Y,onClick:()=>L(Y)},ct("x",{t:"d",mode:0},18),z)));let P=[],G=null;try{P=s.list(l,i())}catch(z){G=z}P=P.filter(a);let B={name:([z,Y])=>(Y.t==="d"?"0":"1")+z.toLowerCase(),date:([,z])=>z.m,type:([z,Y])=>_n(z,Y),size:([,z])=>z.t==="d"?-1:s.size(z)}[f[0]];P.sort((z,Y)=>(B(z)<B(Y)?-1:B(z)>B(Y)?1:0)*f[1]),de(w),w.className="f-list "+h,h==="list"&&w.append(C("div.f-head",{},[["name","Name"],["date","Modified"],["type","Type"],["size","Size"]].map(([z,Y])=>C("button",{type:"button",onClick:()=>{f=[z,f[0]===z?-f[1]:1],O()}},Y,f[0]===z?f[1]>0?" ▲":" ▼":"")))),G?w.append(C("p.f-empty",{},G.message)):P.length||w.append(C("p.f-empty",{},l===pe?"The recycle bin is empty":"This folder is empty"));for(let[z,Y]of P){let Q=ee(z,l),ae=C("div.f-row",{role:"row",class:z===d?"sel":"","data-n":z,"data-drop":Y.t==="d"?Q:null,onPointerdown:ue=>{ue.target.closest("input")||(M(z),_(z,ae,ue))},onDblclick:()=>D(z),onClick:ue=>{ue.pointerType==="touch"&&D(z)},onContextmenu:ue=>k(ue,z)},C("span.f-ic",{},ct(z,Y,h==="grid"?44:22),Y.t==="l"?C("i.lnk",{},"↗"):""),C("span.f-n",{},z));h==="list"&&ae.append(C("span.f-d",{},Z("%d/%m/%Y %H:%M",Y.m)),C("span.f-t",{},_n(z,Y)),C("span.f-s",{},Y.t==="d"?"":ce(s.size(Y))+(s.size(Y)<1024?" B":""))),w.append(ae)}N&&Jt(w,[{opacity:.3,transform:"translateX(10px)"},{opacity:1,transform:"none"}],{duration:160}),U(),t.setTitle?.(l===pe?"Recycle Bin":(j.at(-1)==="C"?"C:":j.at(-1))??"Files")};w.addEventListener("contextmenu",N=>{N.target.closest("[data-n]")||k(N,null)}),w.addEventListener("pointerdown",N=>{N.target.closest("[data-n],.f-head")||M(null)}),w.addEventListener("keydown",N=>{if(N.target!==w)return;let j=[...w.querySelectorAll("[data-n]")].map(P=>P.dataset.n),W=j.indexOf(d),R={ArrowDown:()=>M(j[Math.min(j.length-1,W+1)]),ArrowUp:()=>M(j[Math.max(0,W-1)]),Enter:()=>d&&D(d),Delete:()=>d&&T.del(d),F2:()=>d&&T.rename(d),Backspace:()=>!v.disabled&&L(ne(l))}[N.key];R&&j.length&&(R(),N.preventDefault(),w.querySelector(".sel")?.scrollIntoView({block:"nearest"}))});let K=0,V=s.on(()=>{cancelAnimationFrame(K),K=requestAnimationFrame(()=>{w.querySelector(".f-ren")||O()})});return O(),g?.note("listed",l),{close:V,open:N=>N.path&&L(N.path)}}};export{C as a,cr as b,de as c,fr as d,Ct as e,Jt as f,Xn as g,Jn as h,gr as i,wr as j,st as k,kr as l,ct as m,Je as n,ht as o,on as p,pt as q,uo as r,rn as s,Me as t,ln as u,Ar as v,ro as w,Cr as x,ot as y,ve as z,$t as A,Te as B,Vo as C,nt as D,ki as E,Si as F,Mi as G,Ue as H,Yi as I,ar as J,dr as K,na as L};
