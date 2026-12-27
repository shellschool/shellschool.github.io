import{b as K}from"./chunk.OSETKSLD.js";import{a as Y,b as E,c as p,e as j}from"./chunk.EPYI7F2C.js";import{b as M}from"./chunk.K36XF645.js";import{m as k,n as w}from"./chunk.BSJCNOG3.js";import{j as q}from"./chunk.SKSJMR27.js";if(!K.curl)throw new Error("load order");var $=(e,t)=>String(e).padStart(t),N=(e,t)=>String(e).padEnd(t),v=e=>e.who.name==="root",h=e=>e.vfs.sys,L=(e,t=[])=>{let n=[];return e.forEach(r=>r.forEach((o,s)=>{n[s]=Math.max(n[s]??0,String(o).length)})),e.map(r=>r.map((o,s)=>t.includes(s)?$(o,n[s]):s===r.length-1?o:N(o,n[s])).join(" ")+`
`).join("")},F=e=>h(e)?.pkgs,H=p.apt,ie=p.dpkg,ne=`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`,ae=e=>{let t=[],n=r=>{let o=e.tryGet(r)?.data;o?.split(`
`).forEach((s,i)=>{let l=/^deb\s+(?:\[([^\]]*)\]\s+)?(\S+)\s+(\S+)\s*(.*)$/.exec(s.trim());l&&t.push({file:r,line:i+1,opt:l[1]??"",url:l[2],suite:l[3]})})};n("/etc/apt/sources.list");for(let r of[...e.tryGet("/etc/apt/sources.list.d")?.c?.keys()??[]].sort())r.endsWith(".list")&&n("/etc/apt/sources.list.d/"+r);return t},G=(e,t,n=new Set)=>{for(let r of e[t]?.deps??[])n.has(r)||(n.add(r),G(e,r,n));return n},b=(e,t)=>e[t]?.st==="ii",C=e=>Object.keys(e).filter(t=>b(e,t)&&e[t].cand&&e[t].cand!==e[t].ver),J=e=>{let t=new Set;for(let n of Object.keys(e))b(e,n)&&!e[n].auto&&(t.add(n),G(e,n,t));return Object.keys(e).filter(n=>b(e,n)&&e[n].auto&&!t.has(n))},X=(e,t,n,r)=>{let o=t[n];o.st="ii",o.ver=r??o.cand??o.ver;for(let i of o.files??[])(!e.vfs.tryGet(i)||o.bad===i)&&e.vfs.put(i,{data:"ELF"+n,bin:!0,mode:493});o.bad&&delete o.bad;for(let[i,l]of Object.entries(o.conf??{}))e.vfs.exists(i)||e.vfs.put(i,{data:l});e.sh.missing.delete(n),(e.sh.installed??=new Set).add(n);let s=e.vfs.tryGet("/var/log/dpkg.log");s&&(s.data+=`${M("%F %T",e.sh.now())} status installed ${n}:amd64 ${o.ver}
`)},le=(e,t,n,r)=>{let o=t[n];o.st=r||!Object.keys(o.conf??{}).length?"un":"rc";for(let s of o.files??[])e.vfs.exists(s)&&e.vfs.remove(s,null);if(r)for(let s of Object.keys(o.conf??{}))e.vfs.exists(s)&&e.vfs.remove(s,null);o.unit&&h(e).stop(o.unit)};p.apt=async e=>{let t=F(e);if(!t)return H(e);let[n,r]=w(e,"yqsVf",{yes:"y",installed:"I",upgradable:"U",reinstall:"R",purge:"P","dry-run":"s",simulate:"s","only-upgrade":"O","fix-broken":"f"}),[o,...s]=r,i=async a=>{e.tty&&await e.wait(a)};if(!o)return H(e);if(["install","remove","purge","upgrade","full-upgrade","dist-upgrade","autoremove","clean","autoclean"].includes(o)&&!v(e)&&!n.s)return e.err(ne),100;let l=`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
`,u=async()=>n.y||/^(y|yes|)$/i.test((await e.term.ask("Do you want to continue? [Y/n] ")).trim());if(o==="update"){if(!v(e))return e.err(`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`),100;let a=0,d=0,c=[];for(let g of ae(e.vfs)){d++;let m=!/ubuntu\.test|harbourline\.lab/.test(g.url),y=/signed-by=(\S+)/.exec(g.opt)?.[1],S=/harbourline\.lab/.test(g.url)&&!(y&&e.vfs.exists(y));e.out(`${m||S?"Err":"Hit"}:${d} ${g.url} ${g.suite} ${m?`Release
  404  Not Found`:S?`InRelease
  The following signatures could not be verified because the public key is not available: NO_PUBKEY 7F0CEB10`:"InRelease"}
`),await i(180),m&&c.push(`E: The repository '${g.url} ${g.suite} Release' no longer has a Release file.
N: Updating from such a repository can't be done securely, and is therefore disabled by default.
`),S&&c.push(`E: The repository '${g.url} ${g.suite} InRelease' is not signed.
`),(m||S)&&a++}if(e.out(`Reading package lists... Done
`),a)return e.err(c.join("")),e.sh.note("apt","update-failed"),100;for(let g of Object.values(t))g.later&&(Object.assign(g,g.later),delete g.later);let f=C(t).length;return e.out(`Building dependency tree... Done
Reading state information... Done
${f?`${f} packages can be upgraded. Run 'apt list --upgradable' to see them.`:"All packages are up to date."}
`),h(e).fresh=!0,e.sh.note("apt","update"),0}if(o==="list"){let a=Object.keys(t).sort().filter(d=>(n.U?C(t).includes(d):n.I?b(t,d):!0)&&(!s.length||s.some(c=>new RegExp("^"+c.replace(/\*/g,".*")+"$").test(d))));return e.out(`Listing... Done
`+a.map(d=>{let c=t[d],f=C(t).includes(d);return`${e.tty?E.grn+d+E.r:d}/${c.from??"noble"}${f?"":b(t,d)?",now":""} ${c.cand??c.ver} amd64${f?` [upgradable from: ${c.ver}]`:b(t,d)?` [installed${c.auto?",automatic":""}]`:""}
`}).join("")),e.sh.note("apt","list"),0}if(o==="show"){let a=t[s[0]];return a?(e.out(`Package: ${s[0]}
Version: ${a.cand??a.ver}
Priority: optional
Section: ${a.from??"noble"}/main
Installed-Size: ${(a.kb??200)*3} kB
${a.deps?.length?`Depends: ${a.deps.join(", ")}
`:""}Homepage: https://example.com/${s[0]}
Download-Size: ${a.kb??200} kB
APT-Sources: http://archive.ubuntu.test/ubuntu ${a.from??"noble"}/main amd64 Packages
Description: ${a.d}

`),0):(e.err(`N: Unable to locate package ${s[0]}
E: No packages found
`),100)}if(o==="policy")return p["apt-cache"]({...e,args:["policy",...s]});if(o==="search")return e.out(`Sorting... Done
Full Text Search... Done
`+Object.entries(t).filter(([a,d])=>(a+d.d).toLowerCase().includes((s[0]??"").toLowerCase())).map(([a,d])=>`${a}/${d.from??"noble"} ${d.cand??d.ver} amd64${b(t,a)?" [installed]":""}
  ${d.d}

`).join("")),e.sh.note("apt","search"),0;if(o==="clean"||o==="autoclean")return e.sh.note("apt","clean"),0;if(/upgrade$/.test(o)){let a=C(t),d=a.filter(f=>t[f].hold),c=a.filter(f=>!t[f].hold);if(e.out(`Reading package lists... Done
Building dependency tree... Done
Calculating upgrade... Done
${d.length?`The following packages have been kept back:
  ${d.join(" ")}
`:""}${c.length?`The following packages will be upgraded:
  ${c.join(" ")}
`:""}${c.length} upgraded, 0 newly installed, 0 to remove and ${d.length} not upgraded.
`),!c.length||n.s)return 0;if(!await u())return e.out(`Abort.
`),1;for(let f of c){e.out(`Preparing to unpack .../${f}_${t[f].cand}_amd64.deb ...
Unpacking ${f} (${t[f].cand}) over (${t[f].ver}) ...
Setting up ${f} (${t[f].cand}) ...
`),await i(200);let g=t[f].bad;if(X(e,t,f),t[f].bad=g,/^linux-image|^libc6/.test(f)){e.vfs.put("/var/run/reboot-required",{data:`*** System restart required ***
`});let m=e.vfs.tryGet("/var/run/reboot-required.pkgs");e.vfs.put("/var/run/reboot-required.pkgs",{data:(m?.data??"")+f+`
`})}}return e.sh.note("apt","upgrade"),0}if(o==="install"){e.out(l);let a=[];for(let f of s){let[g]=f.split("=");if(!t[g])return e.err(`E: Unable to locate package ${g}
`),100;if(t[g].hold&&b(t,g))return e.err(`E: Held packages were changed and -y was used without --allow-change-held-packages.
`),100;if(b(t,g)&&!n.R&&!(t[g].cand&&t[g].cand!==t[g].ver)){e.out(`${g} is already the newest version (${t[g].ver}).
`),t[g].auto=!1;continue}a.push(g)}let d=[...new Set(a.flatMap(f=>[...G(t,f)]))].filter(f=>!b(t,f)&&!a.includes(f));if(!a.length)return e.out(`0 upgraded, 0 newly installed, 0 to remove.
`),0;let c=[...a.filter(f=>!b(t,f)),...d];if(d.length&&e.out(`The following additional packages will be installed:
  ${d.join(" ")}
`),c.length&&e.out(`The following NEW packages will be installed:
  ${c.join(" ")}
`),e.out(`${a.length-a.filter(f=>!b(t,f)).length} ${n.R?"reinstalled":"upgraded"}, ${c.length} newly installed, 0 to remove.
`),n.s)return 0;if(d.length&&!await u())return e.out(`Abort.
`),1;for(let f of[...d,...a])e.out(`Unpacking ${f} (${t[f].cand??t[f].ver}) ...
Setting up ${f} (${t[f].cand??t[f].ver}) ...
`),await i(240),X(e,t,f),t[f].auto=d.includes(f),e.sh.note("pkg-installed",f);return e.sh.note("apt","install"),0}if(o==="remove"||o==="purge"||o==="autoremove"){e.out(l);let a=o==="purge"||n.P,d=o==="autoremove"?J(t):s.filter(m=>t[m]?b(t,m)||a&&t[m].st==="rc"?!0:(e.out(`Package '${m}' is not installed, so not removed
`),!1):(e.err(`E: Unable to locate package ${m}
`),!1)),c=o==="autoremove"?[]:Object.keys(t).filter(m=>b(t,m)&&!d.includes(m)&&(t[m].deps??[]).some(y=>d.includes(y))),f=[...d,...c];if(f.length&&e.out(`The following packages will be REMOVED:
  ${f.map(m=>m+(a?"*":"")).join(" ")}
`),e.out(`0 upgraded, 0 newly installed, ${f.length} to remove.
`),!f.length||n.s)return 0;if(!await u())return e.out(`Abort.
`),1;for(let m of f)e.out(`Removing ${m} (${t[m].ver}) ...
${a?`Purging configuration files for ${m} (${t[m].ver}) ...
`:""}`),await i(160),le(e,t,m,a),e.sh.note("pkg-removed",m);let g=J(t);return g.length&&o!=="autoremove"&&e.out(`The following packages were automatically installed and are no longer required:
  ${g.join(" ")}
Use 'sudo apt autoremove' to remove them.
`),e.sh.note("apt",o),0}return e.err(`E: Invalid operation ${o}
`),100};p["apt-get"]=p.apt;p["apt-cache"]=e=>{let t=F(e)??{},[n,...r]=e.args;if(n==="policy"){for(let o of r){let s=t[o];s&&e.out(`${o}:
  Installed: ${b(t,o)?s.ver:"(none)"}
  Candidate: ${s.hold?s.ver:s.cand??s.ver}
  Version table:
     ${s.cand??s.ver} 500
        500 http://archive.ubuntu.test/ubuntu ${s.from??"noble"}/main amd64 Packages
${b(t,o)?` *** ${s.ver} 100
        100 /var/lib/dpkg/status
`:""}`)}return e.sh.note("apt-policy",r[0]??""),0}if(n==="depends"||n==="rdepends"){let o=r[0];return e.out(o+`
`+(n==="depends"?t[o]?.deps??[]:Object.keys(t).filter(s=>t[s].deps?.includes(o))).map(s=>`  ${n==="depends"?"Depends: ":""}${s}
`).join("")),0}if(n==="search"||n==="show")return p.apt({...e,args:[n,...r]});throw new k(`Usage: apt-cache [options] command

  policy - show versions and where they come from
  depends - what a package needs
  rdepends - what needs this package`,100)};p["apt-mark"]=e=>{let t=F(e)??{},[n,...r]=e.args;if(n==="showhold")return e.out(Object.keys(t).filter(o=>t[o].hold).map(o=>o+`
`).join("")),0;if(n==="showauto"||n==="showmanual")return e.out(Object.keys(t).filter(o=>b(t,o)&&!!t[o].auto==(n==="showauto")).sort().map(o=>o+`
`).join("")),0;if(!v(e))return e.err(ne),100;for(let o of r){if(!t[o])return e.err(`E: Unable to locate package ${o}
`),100;n==="hold"?(t[o].hold=!0,e.out(`${o} set on hold.
`)):n==="unhold"?(t[o].hold=!1,e.out(`Canceled hold on ${o}.
`)):(n==="auto"||n==="manual")&&(t[o].auto=n==="auto",e.out(`${o} set to ${n==="auto"?"automatically":"manually"} installed.
`))}e.sh.note("apt-mark",n)};p.dpkg=e=>{let t=F(e);if(!t)return ie(e);let[n,r]=w(e,"lLSVsi",{list:"l",listfiles:"L",search:"S",verify:"V",status:"s",install:"i"},{code:2});if(n.l){let o=Object.keys(t).sort().filter(s=>["ii","rc"].includes(t[s].st)&&(!r.length||r.some(i=>new RegExp("^"+i.replace(/\*/g,".*")+"$").test(s))));return o.length?(e.out(`Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
`+L([["||/ Name","Version","Architecture","Description"],["+++-=================","==================","============","================================"],...o.map(s=>[`${t[s].hold?"hi":t[s].st}  ${s}`,t[s].ver,"amd64",t[s].d])])),e.sh.note("dpkg-l"),0):(e.err(`dpkg-query: no packages found matching ${r[0]}
`),1)}if(n.L){for(let o of r){if(!t[o]||!b(t,o))return e.err(`dpkg-query: package '${o}' is not installed
`),1;e.out(["/.",...t[o].files??[],`/usr/share/doc/${o}`,...Object.keys(t[o].conf??{})].join(`
`)+`
`)}return 0}if(n.S){let o=0;for(let s of r){let i=q(s),l=Object.keys(t).flatMap(u=>(t[u].files??[]).filter(a=>a===s||a.replace(/^\/usr/,"")===s||!s.includes("/")&&a.includes(i)).map(a=>`${u}: ${a}`));l.length?e.out(l.join(`
`)+`
`):(e.err(`dpkg-query: no path found matching pattern ${s}
`),o=1)}return e.sh.note("dpkg-S"),o}if(n.V){let o=0;for(let s of r.length?r:Object.keys(t))b(t,s)&&t[s].bad&&(e.out(`??5??????   ${t[s].bad}
`),o=1);return e.sh.note("dpkg-V"),o}if(n.s){let o=r[0];return t[o]?(e.out(`Package: ${o}
Status: ${t[o].hold?"hold":"install"} ok ${b(t,o)?"installed":"config-files"}
Architecture: amd64
Version: ${t[o].ver}
Description: ${t[o].d}
`),0):(e.err(`dpkg-query: package '${o}' is not installed and no information is available
`),1)}return e.err(`dpkg: error: need an action option

Type dpkg --help for help about installing and deinstalling packages [*];
Use 'apt' or 'aptitude' for user-friendly package management;
`),2};var ue=e=>e.disks.flatMap(t=>(t.lvm?[]:[t]).concat(t.parts)),D=1048576,z=e=>e.lvm??={pv:[],vg:{},lv:[]},U=e=>{let t=/^\+?([\d.]+)([kKmMgGtT]?)$/.exec(e??"");return t?Math.round(t[1]*{k:1,m:1024,g:D,t:D*1024,"":1024}[t[2].toLowerCase()]):NaN},x=e=>e>=D?(e/D).toFixed(2).replace(/\.00$/,".00")+"g":(e/1024).toFixed(2)+"m",I=(e,t)=>{let n=z(e),r=n.pv.filter(s=>s.vg===t).reduce((s,i)=>s+i.kb,0),o=n.lv.filter(s=>s.vg===t).reduce((s,i)=>s+i.kb,0);return{tot:r,free:r-o}},R=e=>t=>v(t)?e(t,h(t),z(h(t))):(t.err(`  WARNING: Running as a non-root user. Functionality may be unavailable.
  /run/lock/lvm/P_global:aux: open failed: Permission denied
`),5),B=(e,t)=>{let n=t.replace(/^\/dev\//,"");return z(e).lv.find(r=>`${r.vg}/${r.name}`===n||`mapper/${r.vg}-${r.name}`===n||/^UUID=/.test(t)&&r.uuid===t.slice(5))??null};p.pvcreate=R((e,t,n)=>{let r=0;for(let o of e.args.filter(s=>s[0]==="/")){let s=ue(t).find(i=>"/dev/"+i.name===o);if(!s){e.err(`  No device found for ${o}.
`),r=5;continue}if(s.parts?.length||t.mounts.some(i=>i.dev===s.name)||n.pv.some(i=>i.dev===s.name)){e.err(`  Cannot use ${o}: ${n.pv.some(i=>i.dev===s.name)?"it is already a physical volume":s.parts?.length?"device is partitioned":"device is in use"}
`),r=5;continue}n.pv.push({dev:s.name,kb:s.kb-4096,vg:null}),s.fs="LVM2_member",e.out(`  Physical volume "${o}" successfully created.
`),e.sh.note("pvcreate",s.name)}return r});p.vgcreate=R((e,t,n)=>{let[r,...o]=e.args;return n.vg[r]?(e.err(`  A volume group called ${r} already exists.
`),5):o.length?(n.vg[r]={},p.vgextend({...e,args:[r,...o],_new:!0})):(e.err(`  No command with matching syntax recognised.  Run 'vgcreate --help' for more information.
`),3)});p.vgextend=R((e,t,n)=>{let[r,...o]=e.args;if(!n.vg[r])return e.err(`  Volume group "${r}" not found
  Cannot process volume group ${r}
`),5;for(let s of o){let i=n.pv.find(l=>"/dev/"+l.dev===s);if(!i){let l=p.pvcreate({...e,name:"pvcreate",args:[s]});if(l)return l;i=n.pv.find(u=>"/dev/"+u.dev===s)}if(!i)return e.err(`  Device ${s} not found.
`),5;if(i.vg)return e.err(`  Physical volume '${s}' is already in volume group '${i.vg}'
`),5;i.vg=r}e.out(`  Volume group "${r}" successfully ${e._new?"created":"extended"}
`),e.sh.note("vg",r)});p.lvcreate=R((e,t,n)=>{let[r,o]=w(e,"L:l:n:",{"size:":"L","extents:":"l","name:":"n"}),s=o[0];if(!n.vg[s])return e.err(`  Volume group "${s??""}" not found
`),5;let i=I(t,s).free,l=r.l?/^(\d+)%(FREE|VG)$/.test(r.l)?Math.floor(i*parseInt(r.l)/100):+r.l*4096:U(r.L);if(!(l>0))return e.err(`  Please specify either size or extents.
`),3;if(l>i)return e.err(`  Volume group "${s}" has insufficient free space (${Math.floor(i/4096)} extents): ${Math.ceil(l/4096)} required.
`),5;let u=r.n??"lvol"+n.lv.length;if(n.lv.some(d=>d.vg===s&&d.name===u))return e.err(`  Logical Volume "${u}" already exists in volume group "${s}"
`),5;let a={name:u,vg:s,kb:l,size:x(l)};n.lv.push(a),e.vfs.put(`/dev/${s}/${u}`,{data:"",mode:432,group:"disk"}),e.out(`  Logical volume "${u}" created.
`),e.sh.note("lvcreate",u)});var oe=(e,t)=>t.fs?(t.fskb=t.kb,e.out(`resize2fs 1.47.0 (5-Feb-2023)
Filesystem at /dev/mapper/${t.vg}-${t.name} is mounted; on-line resizing required
The filesystem on /dev/mapper/${t.vg}-${t.name} is now ${Math.round(t.kb/4)} (4k) blocks long.

`),e.sh.note("resize2fs",t.name),0):(e.err(`resize2fs: Bad magic number in super-block while trying to open /dev/${t.vg}/${t.name}
`),1);p.lvextend=R((e,t,n)=>{let[r,o]=w(e,"L:l:r",{"size:":"L","extents:":"l",resizefs:"r"}),s=B(t,o[0]??"")??n.lv.find(d=>`${d.vg}/${d.name}`===o[0]);if(!s)return e.err(`  Failed to find logical volume "${(o[0]??"").replace("/dev/","")}"
`),5;let i=I(t,s.vg).free,l=/^(\+?)(\d+)%(FREE|VG)$/.exec(r.l??""),u=l?Math.floor(i*l[2]/100):r.L?r.L[0]==="+"?U(r.L):U(r.L)-s.kb:NaN;if(!(u>0))return e.err(Number.isNaN(u)?`  Please specify a size.
`:`  New size given is not larger than existing size
`),3;if(u>i)return e.err(`  Insufficient free space: ${Math.ceil(u/4096)} extents needed, but only ${Math.floor(i/4096)} available
`),5;let a=s.kb;if(s.kb+=u,s.size=x(s.kb),s.fskb??=a,e.out(`  Size of logical volume ${s.vg}/${s.name} changed from ${x(a)} to ${x(s.kb)}.
  Logical volume ${s.vg}/${s.name} successfully resized.
`),e.sh.note("lvextend",s.name),r.r)return oe(e,s)});p.resize2fs=e=>{if(!v(e))return e.err(`open: Permission denied while opening device
`),1;let t=B(h(e),e.args[0]??"");return t?t.fskb===t.kb?(e.out(`resize2fs 1.47.0 (5-Feb-2023)
The filesystem is already that big.  Nothing to do!
`),0):oe(e,t):(e.err(`open: No such file or directory while opening ${e.args[0]??""}
`),1)};p.lvremove=R(async(e,t,n)=>{let[r,o]=w(e,"fy"),s=B(t,o[0]??"");if(!s)return e.err(`  Failed to find logical volume
`),5;if(t.mounts.some(i=>i.dev===`${s.vg}/${s.name}`))return e.err(`  Logical volume ${s.vg}/${s.name} contains a filesystem in use.
`),5;if(!r.f&&!r.y&&!/^y/i.test(await e.term.ask(`Do you really want to remove active logical volume ${s.vg}/${s.name}? [y/n]: `)))return 5;n.lv=n.lv.filter(i=>i!==s),e.out(`  Logical volume "${s.name}" successfully removed.
`)});p.pvs=R((e,t,n)=>{e.out(L([["  PV","VG","Fmt","Attr","PSize","PFree"],...n.pv.map(r=>{let o=n.pv.filter(l=>l.vg===r.vg),s=r.vg?I(t,r.vg).free:r.kb,i=o.at(-1)===r;return["  /dev/"+r.dev,r.vg??"","lvm2","a--",x(r.kb),x(r.vg?i?Math.min(r.kb,s):Math.max(0,s-o.slice(o.indexOf(r)+1).reduce((l,u)=>l+u.kb,0)):r.kb)]})],[4,5])),e.sh.note("lvm-look")});p.pvdisplay=p.pvs;p.vgs=R((e,t,n)=>{e.out(L([["  VG","#PV","#LV","#SN","Attr","VSize","VFree"],...Object.keys(n.vg).map(r=>["  "+r,n.pv.filter(o=>o.vg===r).length,n.lv.filter(o=>o.vg===r).length,0,"wz--n-",x(I(t,r).tot),x(I(t,r).free)])],[1,2,3,5,6])),e.sh.note("lvm-look")});p.vgdisplay=p.vgs;p.lvs=R((e,t,n)=>{e.out(L([["  LV","VG","Attr","LSize"],...n.lv.map(r=>["  "+r.name,r.vg,"-wi-ao----",x(r.kb)])],[3])),e.sh.note("lvm-look")});p.lvdisplay=p.lvs;p.fallocate=e=>{let[t,n]=w(e,"l:",{"length:":"l"}),r=U(t.l);if(!n[0]||!(r>0))throw new k("Usage: fallocate -l length file");let o=e.abs(n[0]);e.vfs.write(o,"",e.who),e.vfs.get(o).fake=r*1024,e.sh.note("fallocate",o)};p.mkswap=e=>{let t=e.abs(e.args.at(-1)??""),n=e.vfs.tryGet(t);if(!v(e))return e.err(`mkswap: cannot open ${t}: Permission denied
`),1;if(!n)return e.err(`mkswap: cannot open ${t}: No such file or directory
`),1;if(n.mode&63&&e.err(`mkswap: ${t}: insecure permissions ${n.mode.toString(8).padStart(4,"0")}, fix with: chmod 0600 ${t}
`),!n.fake)return e.err(`mkswap: error: swap area needs to be at least 40 KiB
`),1;n.swap=!0,e.out(`Setting up swapspace version 1, size = ${j(n.fake)} (${n.fake-4096} bytes)
no label, UUID=0a6d2c1e-55b1-4a0c-9d5e-7f3b1c2a9e10
`),e.sh.note("mkswap",t)};p.swapon=e=>{let t=h(e),n=t.swap??=[{name:"/swap.img",kb:2*D}],r=e.args.find(i=>i[0]!=="-");if(e.args.includes("--show")||!e.args.length)return n.length&&e.out(L([["NAME","TYPE","SIZE","USED","PRIO"],...n.map((i,l)=>[i.name,"file",j(i.kb*1024),"0B",String(-2-l)])],[2,3,4])),0;if(!v(e))return e.err(`swapon: ${r}: swapon failed: Operation not permitted
`),255;if(e.args.includes("-a"))return 0;if(!r)throw new k("Usage: swapon [options] [file]");let o=e.abs(r),s=e.vfs.tryGet(o);if(!s)return e.err(`swapon: cannot open ${o}: No such file or directory
`),255;if(!s.swap)return e.err(`swapon: ${o}: read swap header failed
`),255;s.mode&63&&e.err(`swapon: ${o}: insecure permissions ${s.mode.toString(8).padStart(4,"0")}, 0600 suggested.
`),n.push({name:o,kb:s.fake/1024}),e.sh.note("swapon",o)};p.swapoff=e=>{let t=h(e);t.swap=(t.swap??[{name:"/swap.img",kb:2*D}]).filter(n=>n.name!==e.abs(e.args[0]??""))};p["fsck.ext4"]=e=>{let t=e.args.find(o=>o[0]==="/"),n=h(e),r=(t??"").replace("/dev/","");if(n.mounts.some(o=>o.dev===r)&&!e.args.includes("-n"))return e.err(`e2fsck 1.47.0 (5-Feb-2023)
${t} is mounted.
e2fsck: Cannot continue, aborting.
`),8;e.out(`e2fsck 1.47.0 (5-Feb-2023)
${t}: clean, 11812/6553600 files, 512004/26214400 blocks
`),e.sh.note("fsck",r)};p.fsck=p["fsck.ext4"];function re(e){let t={},n=e.tryGet("/etc/netplan"),r=null;for(let s of[...n?.c?.keys()??[]].sort()){if(!/\.yaml$/.test(s))continue;let i=[],l=null;for(let[u,a]of n.c.get(s).data.split(`
`).entries()){if(/\t/.test(a)){r=`/etc/netplan/${s}:${u+1}:1: Invalid YAML: tabs are not allowed for indent:
${a}
^`;break}let d=a.replace(/#.*/,"");if(!d.trim())continue;let c=d.search(/\S/);for(;i.length&&i.at(-1)[0]>=c&&!(d.trim()[0]==="-"&&i.at(-1)[0]===c);)i.pop();let f=/^\s*(-\s+)?([\w.-]+):\s*(.*)$/.exec(d),g=/^\s*-\s+(\S.*)$/.exec(d),m=i.map(y=>y[1]).join(".");if(g&&!f){(t[m]??=[]).push(g[1].trim().replace(/["']/g,""));continue}if(!f){r=`/etc/netplan/${s}:${u+1}:${c+1}: Invalid YAML: did not find expected key:
${a}
${" ".repeat(c)}^`;break}if(f[3]==="")i.push([c+(f[1]?.length??0),f[2]]);else{let y=f[3].trim().replace(/^["']|["']$/g,""),S=[...i.map(O=>O[1]),f[2]].join(".");t[S]=/^\[.*\]$/.test(y)?y.slice(1,-1).split(",").map(O=>O.trim().replace(/["']/g,"")):y,f[1]&&!i.some(O=>O[0]>c)&&i.push([c+1,""])}}}let o={};for(let[s,i]of Object.entries(t)){let l=/^network\.ethernets\.([\w]+)\.(.*)$/.exec(s);if(!l)continue;let u=o[l[1]]??={};l[2]==="addresses"?u.addr=[].concat(i):l[2]==="nameservers.addresses"?u.dns=[].concat(i):l[2]==="dhcp4"?u.dhcp=i==="true"||i==="yes":/routes.*via$/.test(l[2])?u.gw=i:/routes.*to$/.test(l[2])?u.to=i:l[2]==="gateway4"&&(u.gw=i)}return{I:o,err:r}}var de=e=>e.nics,fe=(e,t)=>{let{I:n,err:r}=re(e.vfs);if(r)return r;for(let[o,s]of Object.entries(n)){for(let l of s.addr??[])if(!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(l))return`/etc/netplan: address '${l}' is missing /prefixlength`;let i=de(t).find(l=>l.name===o);i&&(i.addr=s.dhcp?i.dhcp??i.addr:s.addr??[],i.up=!0),s.gw&&(t.gw=s.gw),s.dns&&(t.dns=s.dns)}return null},pe=e=>!e.gw||e.gw===e.goodgw,Z=p.ip,Q=p.ping;p.netplan=async e=>{let t=h(e),[n]=e.args;if(!t.nics)throw new k("netplan: this server is not managed by netplan");if(n==="get"){for(let i of[...e.vfs.get("/etc/netplan").c.keys()])e.out(e.vfs.read("/etc/netplan/"+i,e.who));return 0}if(!["apply","try","generate","status"].includes(n))throw new k(`usage: /usr/sbin/netplan  [-h] [--debug]  ...

Network configuration in YAML

  apply     use the new settings now
  try       use them, and go back by itself if you do not confirm
  generate  only check the files
  get       show them`);if(!v(e))return e.err(`Permission denied: you must be root.
`),1;let{err:r}=re(e.vfs);if(r)return e.err(r+`
`),e.sh.note("netplan-error"),78;if(n==="generate")return e.sh.note("netplan","generate"),0;let o={nics:structuredClone(t.nics),gw:t.gw,dns:t.dns},s=fe(e,t);if(s)return Object.assign(t,o),e.err(s+`
`),78;n==="try"&&(await e.term.ask(`Do you want to keep these settings?

Press ENTER before the timeout to accept the new configuration

Changes will revert in 120 seconds `)?Object.assign(t,o):e.out(`Configuration accepted.
`)),e.sh.note("netplan",n)};p.ip=e=>{let t=h(e);if(!t?.nics)return Z(e);let n=e.args.filter(u=>u[0]!=="-"),r=e.args.some(u=>/^-br/.test(u)),[o,s]=n,i=[{name:"lo",addr:["127.0.0.1/8"],up:!0,mac:"00:00:00:00:00:00"},...t.nics],l=u=>u.replace(/\d+\/\d+$/,"255");if(/^a/.test(o??"")){if(["add","del"].includes(s)){if(!v(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let a=t.nics.find(d=>d.name===n[n.indexOf("dev")+1]);return a?(s==="add"?a.addr=[...a.addr??[],n[2]]:a.addr=a.addr.filter(d=>d!==n[2]),e.sh.note("ip-"+s,n[2]),0):(e.err(`Cannot find device "${n[n.indexOf("dev")+1]??""}"
`),1)}let u=n.find(a=>i.some(d=>d.name===a));return e.out(i.filter(a=>!u||a.name===u).map((a,d)=>r?`${N(a.name,16)} ${N(a.name==="lo"?"UNKNOWN":a.up?"UP":"DOWN",14)} ${(a.addr??[]).join(" ")} 
`:`${i.indexOf(a)+1}: ${a.name}: <${a.name==="lo"?"LOOPBACK,UP,LOWER_UP":a.up?"BROADCAST,MULTICAST,UP,LOWER_UP":"BROADCAST,MULTICAST"}> mtu ${a.name==="lo"?65536:1500} qdisc ${a.up?"fq_codel":"noop"} state ${a.name==="lo"?"UNKNOWN":a.up?"UP":"DOWN"} group default qlen 1000
    link/${a.name==="lo"?"loopback":"ether"} ${a.mac} brd ff:ff:ff:ff:ff:ff
${(a.addr??[]).map(c=>`    inet ${c}${a.name==="lo"?"":" brd "+l(c)} scope ${a.name==="lo"?"host":"global"} ${a.name}
       valid_lft forever preferred_lft forever
`).join("")}`).join("")),e.sh.note("ip-a"),0}if(/^r/.test(o??"")){if(s==="add"||s==="replace"||s==="del"){if(!v(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let u=n[n.indexOf("via")+1];return n[2]==="default"&&(t.gw=s==="del"?null:u),e.sh.note("ip-route",t.gw??""),0}return e.out((t.gw?`default via ${t.gw} dev eth0 proto static 
`:"")+t.nics.filter(u=>u.up).flatMap(u=>(u.addr??[]).map(a=>`${a.replace(/\d+\/(\d+)$/,"0/$1")} dev ${u.name} proto kernel scope link src ${a.split("/")[0]} 
`)).join("")),e.sh.note("ip-r"),0}if(/^l/.test(o??"")&&s==="set"){if(!v(e))return e.err(`RTNETLINK answers: Operation not permitted
`),2;let u=t.nics.find(a=>n.includes(a.name));return u&&(u.up=n.includes("up")),0}return Z(e)};var V=e=>{let t=h(e);return!t?.dns||t.dns.includes(t.gooddns)};for(let e of["dig","host","nslookup","curl","wget","ssh"]){let t=p[e];p[e]=n=>{if(V(n))return t(n);let o=(n.args.find(i=>/[a-z]/i.test(i)&&i[0]!=="-"&&i[0]!=="+")??"").replace(/^\w+:\/\//,"").replace(/^.*@/,"").split(/[/:]/)[0],s=(n.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).some(i=>i.replace(/#.*/,"").split(/\s+/).slice(1).includes(o));return/^[\d.]+$/.test(o)||s&&!["dig","host","nslookup"].includes(e)||o==="localhost"?t(n):e==="dig"?(n.out(`;; communications error to ${h(n).dns[0]}#53: timed out

; <<>> DiG 9.18.28 <<>> ${o}
;; no servers could be reached
`),9):(n.err({curl:`curl: (6) Could not resolve host: ${o}
`,wget:`wget: unable to resolve host address '${o}'
`,host:`;; connection timed out; no servers could be reached
`,nslookup:`;; connection timed out; no servers could be reached
`,ssh:`ssh: Could not resolve hostname ${o}: Temporary failure in name resolution
`}[e]),n.sh.note("dns-failed",o),1)}}p.ping=async e=>{let t=h(e);if(!t?.nics)return Q(e);let n=e.args.filter(l=>l[0]!=="-").find(l=>/[.a-z]/.test(l))??"",r=/^[\d.]+$/.test(n),o=(e.vfs.tryGet("/etc/hosts")?.data??"").split(`
`).map(l=>l.replace(/#.*/,"").trim().split(/\s+/)).find(l=>l.slice(1).includes(n));if(!r&&!o&&!V(e))return e.err(`ping: ${n}: Temporary failure in name resolution
`),e.sh.note("dns-failed",n),2;let s=r?n:o?.[0]??e.sh.net.dns?.[n],i=s&&(s.startsWith("127.")||t.nics.some(l=>l.up&&(l.addr??[]).some(u=>u.split(".").slice(0,3).join(".")===s.split(".").slice(0,3).join("."))));return s&&!i&&!pe(t)?(e.out(`PING ${n} (${s}) 56(84) bytes of data.
`),await e.wait(300),e.out(`From ${t.nics[0].addr[0].split("/")[0]} icmp_seq=1 Destination Host Unreachable

--- ${n} ping statistics ---
1 packets transmitted, 0 received, +1 errors, 100% packet loss, time 0ms
`),1):(o&&e.sh.net.dns&&(e.sh.net.dns[n]??=s),Q(e))};p.resolvectl=e=>{let t=h(e),[n,r]=e.args;if(n==="query"){if(!V(e))return e.err(`${r}: resolve call failed: All attempts to contact name servers or networks failed
`),1;let o=e.sh.net.dns?.[r];return o?(e.out(`${r}: ${o}  -- link: eth0
`),0):(e.err(`${r}: resolve call failed: Name '${r}' not found
`),1)}e.out(`Global
         Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
  resolv.conf mode: stub

Link 2 (eth0)
    Current Scopes: DNS
Current DNS Server: ${t?.dns?.[0]??"10.20.4.2"}
       DNS Servers: ${(t?.dns??["10.20.4.2"]).join(" ")}
        DNS Domain: harbourline.lab
`),e.sh.note("resolvectl")};var ee={ssh:22,openssh:22,http:80,https:443,"nginx http":80,smtp:25,"nginx full":"80,443"};p.ufw=async e=>{let t=h(e),n=t.fw??={on:!1,inn:"deny",out:"allow",rules:[]},r=e.args.join(" ").replace(/^--force\s+/,"").trim();if(!v(e))return e.err(`ERROR: You need to be root to run this script
`),1;let o,s=a=>[a.to,a.act+(a.v6,""),a.from];if(/^status/.test(r))return n.on?(e.out(`Status: active
${/verbose/.test(r)?`Logging: on (low)
Default: ${n.inn} (incoming), ${n.out} (outgoing), disabled (routed)
New profiles: skip
`:""}
`+(n.rules.length?L([.../numbered/.test(r)?[["     To","Action","From"],["     --","------","----"]]:[["To","Action","From"],["--","------","----"]],...n.rules.map((a,d)=>{let c=s(a);return[(/numbered/.test(r)?`[${$(d+1,2)}] `:"")+N(c[0],26),N(c[1],11),c[2]]})]):"")),e.sh.note("ufw-status"),0):(e.out(`Status: inactive
`),0);if(r==="enable"){let a=n.rules.some(d=>/^22(\/tcp)?$/.test(d.to)&&/ALLOW|LIMIT/.test(d.act));if(e.sh.frames.length||e.tty){let d=/--force/.test(e.args.join(" "))?"y":await e.term.ask("Command may disrupt existing ssh connections. Proceed with operation (y|n)? ");if(!/^y/i.test(d))return e.out(`Aborted
`),0}return n.on=!0,e.out(`Firewall is active and enabled on system startup
`),e.sh.note("ufw-on",a?"safe":"locked"),0}if(r==="disable")return n.on=!1,e.out(`Firewall stopped and disabled on system startup
`),0;if(r==="reset")return t.fw=null,e.out(`Resetting all rules to installed defaults.
`),0;if(r==="reload")return e.out(n.on?`Firewall reloaded
`:`Firewall not enabled (skipping reload)
`),0;if(r==="show added")return e.out(n.rules.length?`Added user rules (see 'ufw status' for running firewall):
${n.rules.map(a=>"ufw "+a.act.toLowerCase().replace(" in","")+(/^Anywhere/.test(a.from)?" "+a.to:` from ${a.from}${a.to==="Anywhere"?"":` to any port ${a.to.replace(/\/(\w+)$/," proto $1")}`}`)).join(`
`)}
`:`Added user rules (see 'ufw status' for running firewall):
(None)
`),0;if(o=/^default (allow|deny|reject)(?: (incoming|outgoing))?$/.exec(r))return n[o[2]==="outgoing"?"out":"inn"]=o[1],e.out(`Default ${o[2]??"incoming"} policy changed to '${o[1]}'
(be sure to update your rules accordingly)
`),0;if(o=/^delete (\d+)$/.exec(r)){let a=n.rules[o[1]-1];return a?(/^y/i.test(await e.term.ask(`Deleting:
 ${a.act.toLowerCase().replace(" in","")} ${a.to}
Proceed with operation (y|n)? `))&&(n.rules.splice(o[1]-1,1),e.out(`Rule deleted
`),e.sh.note("ufw-rule")),0):(e.err("ERROR: Could not find rule '"+o[1]+`'
`),1)}let i=/^delete /.test(r),l=/^insert (\d+) /.exec(r);if(l&&(+l[1]<1||+l[1]>n.rules.length))return e.err(`ERROR: Invalid position '${l[1]}'
`),1;let u=r.replace(/^delete |^insert \d+ /,"");if(o=/^(allow|deny|reject|limit)(?: in)?\s+(?:from (\S+)(?: to any)?(?: port (\d+))?(?: proto (\w+))?|"?([\w ]+?|\d+(?:\/\w+)?)"?)$/i.exec(u)){let a=o[2]?o[3]?o[3]+(o[4]?"/"+o[4]:""):"Anywhere":o[5],d=String(a).toLowerCase();if(ee[d])a=ee[d]+"/tcp";else if(!/^\d+(\/(tcp|udp))?$|^Anywhere$/.test(a))return e.err("ERROR: Could not find a profile matching '"+a+`'
`),1;let c={to:String(a),act:o[1].toUpperCase()+" IN",from:o[2]&&o[2]!=="any"?o[2]:"Anywhere"};if(i){let f=n.rules.findIndex(g=>g.to.replace("/tcp","")===c.to.replace("/tcp","")&&g.act===c.act&&g.from===c.from);if(f<0)return e.out(`Could not delete non-existent rule
`),1;n.rules.splice(f,1),e.out(`Rule deleted
`)}else n.rules.some(f=>f.to===c.to&&f.act===c.act&&f.from===c.from)?e.out(`Skipping adding existing rule
`):(l?n.rules.splice(l[1]-1,0,c):n.rules.push(c),e.out(n.on?l?`Rule inserted
`:`Rule added
`:`Rules updated
`));return e.sh.note("ufw-rule"),0}return e.err(`ERROR: Invalid syntax

Usage: ufw COMMAND

 enable, disable, status [verbose|numbered], allow PORT, deny PORT, limit PORT,
 allow from ADDRESS to any port PORT, delete RULE|NUMBER, default deny incoming
`),1};var ce={"kernel.hostname":"","kernel.kptr_restrict":"1","kernel.dmesg_restrict":"1","kernel.randomize_va_space":"2","net.ipv4.ip_forward":"0","net.ipv4.conf.all.accept_redirects":"1","net.ipv4.conf.all.rp_filter":"2","net.ipv4.tcp_syncookies":"1","net.ipv4.icmp_echo_ignore_broadcasts":"1","vm.swappiness":"60","vm.overcommit_memory":"0","fs.file-max":"9223372036854775807","fs.protected_symlinks":"1","fs.suid_dumpable":"2"};p.sysctl=e=>{let t=h(e),n=t.ctl??={...ce,"kernel.hostname":e.sh.host},[r,o]=w(e,"awnp",{all:"a",write:"w",system:"S",load:"p"}),s=(l,u)=>l in n?(n[l]=u,e.out(`${l} = ${u}
`),0):(e.err(`sysctl: cannot stat /proc/sys/${l.replace(/\./g,"/")}: No such file or directory
`),1);if(r.a)return e.out(Object.keys(n).sort().map(l=>`${l} = ${n[l]}
`).join("")),e.sh.note("sysctl","a"),0;if(r.S||r.p){if(!v(e))return e.err(`sysctl: permission denied
`),1;let l=r.S?[...[...e.vfs.tryGet("/etc/sysctl.d")?.c?.keys()??[]].sort().map(u=>"/etc/sysctl.d/"+u),"/etc/sysctl.conf"]:[e.abs(o[0]??"/etc/sysctl.conf")];for(let u of l){let a=e.vfs.tryGet(u)?.data;if(a!=null){r.S&&e.out(`* Applying ${u} ...
`);for(let d of a.split(`
`)){let c=/^\s*([\w.]+)\s*=\s*(\S+)/.exec(d);c&&d.trim()[0]!=="#"&&s(c[1],c[2])}}}return e.sh.note("sysctl","load"),0}let i=0;for(let l of o){let u=/^([\w.]+)=(.*)$/.exec(l);if(u){if(!v(e)){e.err(`sysctl: permission denied on key "${u[1]}"
`),i=1;continue}i=s(u[1],u[2])||i,e.sh.note("sysctl","w")}else l in n?e.out(r.n?n[l]+`
`:`${l} = ${n[l]}
`):(e.err(`sysctl: cannot stat /proc/sys/${l.replace(/\./g,"/")}: No such file or directory
`),i=1)}return i};var _={ext4:[1138688,2],jbd2:[208896,1,"ext4"],virtio_net:[118784,0],virtio_blk:[40960,3],nf_tables:[385024,120],usb_storage:[90112,0],floppy:[131072,0],pcspkr:[12288,0]};p.lsmod=e=>{let t=h(e).mods??={..._};e.out(`Module                  Size  Used by
`+Object.entries(t).map(([n,[r,o,s]])=>`${N(n,20)} ${$(r,8)}  ${o}${s?" "+s:""}
`).join("")),e.sh.note("lsmod")};p.modprobe=e=>{let t=h(e).mods??={..._},[n,r]=w(e,"rv");if(!v(e))return e.err(`modprobe: ERROR: could not ${n.r?"remove":"insert"} '${r[0]}': Operation not permitted
`),1;let o=r[0];if(n.r)return t[o]?t[o][1]?(e.err(`modprobe: FATAL: Module ${o} is in use.
`),1):(delete t[o],e.sh.note("mod-out",o),0):(e.err(`modprobe: FATAL: Module ${o} is not loaded.
`),1);if(t[o])return 0;if([...e.vfs.tryGet("/etc/modprobe.d")?.c?.values()??[]].some(i=>new RegExp(`^install ${o} /bin/(false|true)`,"m").test(i.data)))return e.err(`modprobe: ERROR: ../libkmod/libkmod-module.c:1047 command_do() Error running install command '/bin/false' for module ${o}: retcode 1
modprobe: ERROR: could not insert '${o}': Invalid argument
`),e.sh.note("mod-blocked",o),1;if(!{..._,dccp:1,sctp:1,cramfs:1,wireguard:1}[o])return e.err(`modprobe: FATAL: Module ${o} not found in directory /lib/modules/6.8.0-49-generic
`),1;t[o]=[94208,0],e.sh.note("mod-in",o)};p.rmmod=e=>p.modprobe({...e,args:["-r",...e.args]});p.modinfo=e=>{let t=e.args[0];e.out(`filename:       /lib/modules/6.8.0-49-generic/kernel/${t}.ko.zst
license:        GPL
description:    ${{usb_storage:"USB Mass Storage driver for Linux",ext4:"Fourth Extended Filesystem",floppy:"Floppy disk driver",wireguard:"WireGuard secure network tunnel"}[t]??t}
name:           ${t}
vermagic:       6.8.0-49-generic SMP preempt mod_unload
`)};p["update-grub"]=e=>{if(!v(e))return e.err(`grub-mkconfig: You must run this as root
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
`,mode:292}),e.sh.note("update-grub")};var se=e=>{let t=h(e),n=e.sh.procs.list,r=n.reduce((i,l)=>i+l.cpu,0)/100,o=n.filter(i=>i.stat[0]==="D").length,s=r+o+.08;return[s,t?.load5??s*.96,t?.load15??s*.9]},ge=p.uptime;p.uptime=e=>{if(!h(e)?.perf)return ge(e);e.out(` ${M("%T",e.sh.now())} up 41 days,  6:12,  2 users,  load average: ${se(e).map(t=>t.toFixed(2)).join(", ")}
`)};var W=e=>{let n=38e4+e.sh.procs.list.reduce((s,i)=>s+i.rss,0),r=4001280,o=Math.max(12e4,Math.min(1139316,r-n-9e4));return{tot:r,used:Math.min(n,r-6e4),cache:o,free:Math.max(41e3,r-n-o),sw:h(e).swused??0}},me=p.free;p.free=e=>{if(!h(e)?.perf)return me(e);let[t]=w(e,"hmgbs:"),n=t.h?o=>j(o*1024).replace(/([KMG])$/,"$1i"):t.m?o=>Math.round(o/1024):t.g?o=>Math.round(o/1048576):o=>o,r=W(e);e.out(`               total        used        free      shared  buff/cache   available
Mem:    ${[r.tot,r.used,r.free,21044,r.cache,r.free+Math.round(r.cache*.8)].map(o=>$(n(o),12)).join("")}
Swap:   ${[2097148,r.sw,2097148-r.sw].map(o=>$(n(o),12)).join("")}
`)};Y.get=e=>{let t=e.sh.procs.list.filter(n=>n.stat[0]==="D").length;return{l:se(e),m:W(e),wa:t?Math.min(60,22*t+14):.1}};var P=(e,t=.08)=>Math.max(0,e*(1+(Math.random()-.5)*t));p.vmstat=async e=>{let[t="1",n=t==="1"&&!e.args.length?"1":"5"]=e.args.filter(o=>/^\d+$/.test(o)),r=e.args.length?+n:1;e.out(`procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
`);for(let o=0;o<r;o++){let s=e.sh.procs.list,i=W(e),l=Math.min(100,s.reduce((g,m)=>g+m.cpu,0)/4),u=s.filter(g=>g.stat[0]==="D").length,a=s.reduce((g,m)=>g+(m.wr??0),0),d=u?Math.min(60,22*u+14):0,c=Math.round(Math.min(l*.85,100-d)),f=Math.round(Math.min(l*.15+1,100-d-c));e.out(` ${$(Math.max(1,Math.round(l/25)),1)}  ${u} ${$(i.sw,6)} ${$(i.free,6)} ${$(18204,6)} ${$(i.cache,6)} ${$(i.sw?180:0,4)} ${$(i.sw?412:0,4)} ${$(Math.round(P(a*.1+4)),5)} ${$(Math.round(P(a+20)),5)} ${$(Math.round(P(900)),4)} ${$(Math.round(P(1800)),4)} ${$(c,2)} ${$(f,2)} ${$(Math.max(0,100-c-f-d),2)} ${$(d,2)}  0  0
`),o<r-1&&await e.wait(+t*1e3)}e.sh.note("vmstat")};p.iostat=e=>{let t=e.sh.procs.list,n={};for(let o of t)o.wr&&(n[o.disk,o.dev??"vdb"]=(n[o.dev??"vdb"]??0)+o.wr);let r=t.filter(o=>o.stat[0]==="D").length;e.out(`Linux 6.8.0-49-generic (${e.sh.host}) 	${M("%m/%d/%Y",e.sh.now())} 	_x86_64_	(4 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          ${$((r?6.1:3.2).toFixed(2),5)}    0.00    1.84   ${$((r?38.4:.3).toFixed(2),5)}    0.00   ${$((r?53.66:94.66).toFixed(2),5)}

`+L([["Device","r/s","rkB/s","w/s","wkB/s","w_await","%util"],...(h(e)?.disks??[]).map(o=>{let s=n[o.name]??14;return[o.name,s>1e3?"3.10":"0.42","18.20",(s/118).toFixed(2),P(s).toFixed(2),s>1e3?"91.40":"0.88",s>1e3?"98.70":"0.60"]})],[1,2,3,4,5,6])+`
`),e.sh.note("iostat")};p.iotop=e=>{if(!v(e))return e.err(`Netlink error: Operation not permitted (os error 1)

The Linux Taskstats interface needs root. Try: sudo iotop -bon1
`),1;let t=e.sh.procs.list.filter(n=>n.wr).sort((n,r)=>r.wr-n.wr);e.out(`Total DISK READ:         0.00 B/s | Total DISK WRITE:  ${j(t.reduce((n,r)=>n+r.wr,0)*1024)}/s
    TID  PRIO  USER     DISK READ  DISK WRITE  COMMAND
${t.map(n=>`${$(n.pid,7)} be/4 ${N(n.user.slice(0,8),8)}  0.00 B/s ${$(j(n.wr*1024)+"/s",11)}  ${n.cmd}
`).join("")}`),e.sh.note("iotop")};p.nproc=e=>{e.out(`4
`),e.sh.note("nproc")};p.renice=e=>{let t=e.args.filter(s=>!["-n","-p","--priority"].includes(s)),n=+t[0],r=0,o=t[1]==="-u"?e.sh.procs.list.filter(s=>s.user===t[2]).map(s=>s.pid):t.slice(1);if(Number.isNaN(n)||!o.length)throw new k("Usage: renice [-n] priority [-p] pid...   or   renice [-n] priority -u user");for(let s of o){let i=e.sh.procs.get(s);if(!i){e.err(`renice: failed to get priority for ${s} (process ID): No such process
`),r=1;continue}if(!v(e)&&(i.user!==e.who.name||n<i.ni)){e.err(`renice: failed to set priority for ${i.pid} (process ID): ${i.user!==e.who.name?"Operation not permitted":"Permission denied"}
`),r=1;continue}e.out(`${i.pid} (process ID) old priority ${i.ni}, new priority ${n}
`),i.ni=n}return r};p.ionice=async e=>{let[t,n]=w(e,"c:n:p:",{"class:":"c","pid:":"p"},{stopAtFirst:!0});if(!t.p&&!n.length)return e.out(`none: prio 4
`),0;if(!t.p)return e.sh.invoke(n,e.io);let r=e.sh.procs.get(t.p);if(!r)return e.err(`ionice: ioprio_get failed: No such process
`),1;if(t.c===void 0&&t.n===void 0)return e.out(r.idle?`idle
`:`none: prio 4
`),0;if(!v(e)&&r.user!==e.who.name)return e.err(`ionice: ioprio_set failed: Operation not permitted
`),1;(t.c==="3"||t.c==="idle")&&(r.idle=!0,r.wr=Math.round((r.wr??0)*.08),r.stat="S"),e.sh.note("ionice",r.name)};p.strace=async e=>{let[t,n]=w(e,"p:fe:tTc");if(!t.p&&!n.length)throw new k(`strace: must have PROG [ARGS] or -p PID
Try 'strace -h' for more information.`);if(t.p){let o=e.sh.procs.get(t.p);if(!o)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): No such process
`),1;if(!v(e)&&o.user!==e.who.name)return e.err(`strace: attach: ptrace(PTRACE_SEIZE, ${t.p}): Operation not permitted
`),1;e.err(`strace: Process ${t.p} attached
`),e.sh.note("strace",o.name);let s=o.trace??["epoll_wait(8, [], 512, 5000) = 0"];try{for(let i=0;i<400;i++)e.err(s[i%s.length]+`
`),await e.wait(o.trace?450:900)}finally{e.err(`strace: Process ${t.p} detached
`)}return 0}e.err(`execve("/usr/bin/${n[0]}", ["${n.join('", "')}"], 0x7ffd /* 24 vars */) = 0
openat(AT_FDCWD, "/etc/ld.so.cache", O_RDONLY|O_CLOEXEC) = 3
openat(AT_FDCWD, "/lib/x86_64-linux-gnu/libc.so.6", O_RDONLY|O_CLOEXEC) = 3
`);for(let o of n.slice(1))o[0]!=="-"&&e.err(`openat(AT_FDCWD, "${o}", O_RDONLY) = ${e.vfs.exists(e.abs(o))?3:"-1 ENOENT (No such file or directory)"}
`);e.sh.note("strace",n[0]);let r=await e.sh.invoke(n,e.io);return e.err(`exit_group(${r}) = ?
+++ exited with ${r} +++
`),r};p.ulimit=e=>{let t=e.args.join(" "),n=e.sh.ul??={n:1024},r=/-n (\d+)/.exec(t);if(r)return n.n=+r[1],0;/-n/.test(t)?e.out(n.n+`
`):/-a/.test(t)?e.out(`core file size              (blocks, -c) 0
open files                          (-n) ${n.n}
max user processes                  (-u) 15489
stack size                  (kbytes, -s) 8192
virtual memory              (kbytes, -v) unlimited
`):e.out(`unlimited
`)};p.auditctl=e=>{let t=h(e),[n]=w(e,"w:p:k:lDW:");if(!v(e))return e.err(`You must be root to run this program.
`),4;let r=t.audit??=[];if(n.l)return e.out(r.length?r.map(o=>`-w ${o.path} -p ${o.p} -k ${o.k}
`).join(""):`No rules
`),0;if(n.D)return t.audit=[],e.out(`No rules
`),0;if(n.w)return r.push({path:n.w,p:n.p??"rwxa",k:n.k??"(null)"}),e.sh.note("audit-rule",n.w),0;throw new k(`usage: auditctl [options]
    -w path      watch a file
    -p [r|w|x|a] which kinds of access
    -k key       a name to search for later
    -l           list the rules`)};p.augenrules=e=>{let t=h(e);if(!v(e))return e.err(`You must be root.
`),1;t.audit=[];for(let[n,r]of[...e.vfs.tryGet("/etc/audit/rules.d")?.c??[]].sort())if(n.endsWith(".rules"))for(let o of r.data.split(`
`)){let s=/^\s*-w\s+(\S+)(?:\s+-p\s+(\w+))?(?:\s+-k\s+(\S+))?/.exec(o);s&&t.audit.push({path:s[1],p:s[2]??"rwxa",k:s[3]??"(null)"})}e.out(`enabled 1
failure 1
pid 688
rate_limit 0
backlog_limit 8192
lost 0
`),e.sh.note("augenrules",t.audit.length)};p.ausearch=e=>{let t=h(e),[n]=w(e,"k:if:m:",{"key:":"k","file:":"f","message:":"m",interpret:"i"},{code:1});if(!v(e))return e.err(`Error opening config file (Permission denied)
`),1;let r=(t.auditlog??[]).filter(o=>(!n.k||o.k===n.k)&&(!n.f||o.path.includes(n.f)));if(!r.length)return e.out(`<no matches>
`),1;e.out(r.map(o=>`----
time->${M("%a %b %e %H:%M:%S %Y",o.t)}
type=PATH msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): item=0 name="${o.path}" nametype=NORMAL
type=SYSCALL msg=audit(${Math.floor(o.t/1e3)}.214:${o.n}): arch=x86_64 syscall=openat success=yes comm="${o.comm}" exe="${o.exe}" uid=${n.i?o.user:o.uid} auid=${n.i?o.auid:o.auidn} key="${o.k}"
`).join("")),e.sh.note("ausearch",n.k??"")};function Se(e){e.on((t,n)=>{let r=e.sys;for(let o of r?.audit??[])if(n===o.path||n.startsWith(o.path+"/")){let s=r.auditlog??=[];if(s.at(-1)?.path===n&&s.at(-1).t>r.now()-400)continue;let i=r.w.sh?.user?.name??"root";s.push({t:r.now(),path:n,k:o.k,n:880+s.length,comm:e.by??{write:"tee",meta:"chmod",remove:"rm",move:"mv"}[t]??"bash",exe:e.by?"/usr/sbin/"+e.by:"/usr/bin/bash",user:i,uid:r.users[i]?.uid??0,auid:r.w.sh?.frames?.[0]?.user?.name??"learner",auidn:1e3})}})}p["fail2ban-client"]=e=>{let t=h(e);if(!v(e))return e.err(` ERROR  Permission denied to socket: /var/run/fail2ban/fail2ban.sock, (you must be root)
`),255;if(!t.isActive("fail2ban.service"))return e.err(` ERROR  Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?
`),255;let n=t.jails??={},r=(e.vfs.tryGet("/etc/fail2ban/jail.local")?.data??"")+`
`+[...e.vfs.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(d=>d.data).join(`
`),o=/\[sshd\][^[]*enabled\s*=\s*true/.test(r),s=+(/maxretry\s*=\s*(\d+)/.exec(r)?.[1]??5);if(o&&!n.sshd){let d={};for(let c of t.journal){let f=/Failed password .* from (\S+)/.exec(c.msg);f&&(d[f[1]]=(d[f[1]]??0)+1)}n.sshd={fail:Object.values(d).reduce((c,f)=>c+f,0),ban:Object.keys(d).filter(c=>d[c]>=s)}}o||delete n.sshd;let[i,l,u,a]=e.args;if(i==="status"&&!l)return e.out(`Status
|- Number of jail:	${Object.keys(n).length}
\`- Jail list:	${Object.keys(n).join(", ")}
`),0;if(i==="status")return n[l]?(e.out(`Status for the jail: ${l}
|- Filter
|  |- Currently failed:	2
|  |- Total failed:	${n[l].fail}
|  \`- Journal matches:	_SYSTEMD_UNIT=sshd.service + _COMM=sshd
\`- Actions
   |- Currently banned:	${n[l].ban.length}
   |- Total banned:	${n[l].ban.length}
   \`- Banned IP list:	${n[l].ban.join(" ")}
`),e.sh.note("jail",l),0):(e.err(`Sorry but the jail '${l}' does not exist
`),255);if(i==="set"&&(u==="unbanip"||u==="banip")){let d=n[l]?.ban??[];return u==="banip"?d.includes(a)||d.push(a):n[l].ban=d.filter(c=>c!==a),e.out(`1
`),e.sh.note(u,a),0}return i==="reload"?(delete n.sshd,e.out(`OK
`),0):(e.err(`Usage: fail2ban-client status [JAIL] | set JAIL unbanip IP | reload
`),255)};p.telnet=e=>{let[t,n="23"]=e.args.filter(i=>i[0]!=="-");if(!t)throw new k("Usage: telnet HOST [PORT]");let r=["localhost","127.0.0.1",e.sh.host].includes(t),o=r?"127.0.0.1":e.sh.net.dns?.[t]??t;if(e.out(`Trying ${o}...
`),!(r?e.sh.net:e.sh.net.remote?.[t]?.net)?.listen?.some(i=>i.port===+n))return e.err(`telnet: Unable to connect to remote host: Connection refused
`),1;e.out(`Connected to ${t}.
Escape character is '^]'.
`),+n==23?e.out(`Ubuntu 24.04.1 LTS

${e.sh.host} login: 
[simulation] From here on, everybody on the network could read your name and your password.
`):+n==22&&e.out(`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
`),e.out(`Connection closed by foreign host.
`),e.sh.note("telnet",n)};var te=[["Services","Login services without encryption","An old login service without encryption is running (telnet)",e=>e.isActive("telnetd.service")],["Services","Services that a server does not need","The printing service runs on a server",e=>e.isActive("cups.service")],["File permissions","Programs with the SUID bit","Unknown program with the SUID bit in /usr/local or /opt",(e,t)=>["/usr/local","/opt"].some(n=>[...t.descend(n,null)].some(r=>r.node.t==="f"&&r.node.mode&2048))],["File permissions","Files that everybody can change","A file in /etc, /opt or /usr/local can be changed by everybody",(e,t)=>["/etc","/opt","/usr/local"].some(n=>[...t.descend(n,null)].some(r=>r.node.t==="f"&&r.node.mode&2))],["SSH","Login as root","root may log in (PermitRootLogin)",e=>String(e.sshd?.permitrootlogin??"yes")!=="no"],["Banners","Legal notice before the login","No legal notice before the login (Banner)",e=>!e.sshd?.banner||e.sshd.banner==="none"],["Accounts","Length of new passwords","Short passwords are allowed (pwquality minlen)",(e,t)=>!(+(/^\s*minlen\s*=\s*(\d+)/m.exec(t.tryGet("/etc/security/pwquality.conf")?.data??"")?.[1]??8)>=12)],["Logging","Watching important files","Nobody watches the important files (auditd rules)",e=>!e.audit?.length],["Logging","Protection against guessing","Nothing blocks people who guess passwords (fail2ban)",(e,t)=>!e.isActive("fail2ban.service")||!/\[sshd\][^[]*enabled\s*=\s*true/.test([t.tryGet("/etc/fail2ban/jail.local")?.data,...[...t.tryGet("/etc/fail2ban/jail.d")?.c?.values()??[]].map(n=>n.data)].join(`
`))]];p.lynis=async e=>{let t=h(e);if(e.args[0]!=="audit"||e.args[1]!=="system")return e.out(`Usage: lynis audit system [--quick]

Looks at the whole computer and says what could be safer. It changes nothing.
`),e.args.length?1:0;if(!v(e))return e.err(`This program needs root to see everything: sudo lynis audit system
`),1;let n=te.map(([i,l,u,a])=>[i,u,a(t,e.vfs),l]);e.out(`[+] Checking this computer
`);let r="";for(let[i,,l,u]of n)i!==r&&(e.out(`
[+] ${i}
------------------------------------
`),r=i),e.out(`  - ${u.padEnd(46)} [ ${l?E.red+"WARNING"+E.r:E.grn+"OK"+E.r} ]
`),await e.wait(120);let o=n.filter(i=>i[2]),s=94-o.length*6;e.out(`
================================================================================

  Warnings (${o.length}):
  ----------------------------
${o.map(([,i])=>`  ! ${i}
`).join("")||`  Great, no warnings
`}
  Hardening index : ${s} [${"#".repeat(Math.round(s/5)).padEnd(20)}]
  Tests performed : ${te.length}
`),e.sh.note("lynis",s)};p.gpg=async e=>{let[t,n]=w(e,"cdo:r:eab",{symmetric:"c",decrypt:"d","output:":"o",batch:"B","passphrase:":"P",yes:"Y","cipher-algo:":"A",version:"V"});if(t.V)return e.out(`gpg (GnuPG) 2.4.4
`),0;let r=n[0];if(!r||n.length>1)return e.err(`gpg: ${r?"too many arguments":"no file given"}
Usage: gpg -c FILE, or gpg -o NEWFILE -d FILE.gpg
`),2;let o=f=>f.bin?f.data:unescape(encodeURIComponent(f.data));if(t.c){let f=e.vfs.get(e.abs(r),{who:e.who});e.vfs.read(e.abs(r),e.who);let g=t.P;if(!g&&(g=await e.term.ask("Enter passphrase: ",{secret:!0}),g!==await e.term.ask("Repeat passphrase: ",{secret:!0})))return e.err(`gpg: passphrases do not match
`),2;if(!g)return e.err(`gpg: no passphrase given
`),2;let m=[...g].reduce((A,T)=>A*31+T.charCodeAt(0)>>>0,7),y=o(f),S="SIM-GPG1"+String.fromCharCode(m&255,m>>8&255);for(let A=0,T=m;A<y.length;A++)T=T*1103515245+12345>>>0,S+=String.fromCharCode(y.charCodeAt(A)^T>>16&255);let O=e.abs(t.o??r+".gpg");return e.vfs.write(O,S+"\0",e.who,{bin:!0,mode:384}),e.sh.note("gpg","locked"),e.sh.note("wrote",O),0}let s=e.vfs.get(e.abs(r),{who:e.who});if(!s.data.startsWith("SIM-GPG1"))return e.err(`gpg: no valid OpenPGP data found.
gpg: decrypt_message failed: Unknown system error
`),2;let l=[...t.P??await e.term.ask("Enter passphrase: ",{secret:!0})].reduce((f,g)=>f*31+g.charCodeAt(0)>>>0,7);if(s.data.charCodeAt(8)!==(l&255)||s.data.charCodeAt(9)!==(l>>8&255))return e.err(`gpg: AES256.CFB encrypted data
gpg: decryption failed: Bad session key
`),2;let u="",a=s.data.slice(10,-1);for(let f=0,g=l;f<a.length;f++)g=g*1103515245+12345>>>0,u+=String.fromCharCode(a.charCodeAt(f)^g>>16&255);e.err(`gpg: AES256.CFB encrypted data
gpg: encrypted with 1 passphrase
`);let d=!/[\x00-\x08\x0e-\x1f]/.test(u),c=d?decodeURIComponent(escape(u)):u;t.o?(e.vfs.write(e.abs(t.o),c,e.who,{bin:!d}),e.sh.note("wrote",e.abs(t.o))):e.out(c),e.sh.note("gpg","opened")};export{Se as a};
