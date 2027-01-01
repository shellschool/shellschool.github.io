import{A as ue,Aa as at,D as Je,Da as Se,Ea as je,F as We,G as $e,Ga as it,H as be,I as F,Ia as ct,J as ge,K as we,L as ne,M as se,O as ae,P as Xe,Q as z,R as et,S as ie,T as me,U as tt,Z as Me,a as Y,aa as ye,ba as nt,ca as rt,da as ot,f as He,g as le,j as Ze,k as Z,ka as I,l as x,m as G,ma as K,n as P,na as T,o as J,oa as _,pa as ee,qa as Te,s as oe,t as de,u as X,v as De,va as ke,wa as ve,xa as Ce,ya as st}from"/tracks/web/assets/chunk.MTHPG3LK.65b309.js";import{k as Qe,m as Ve}from"/tracks/web/assets/chunk.K3IW7EP3.65b309.js";import{c as Ke}from"/tracks/web/assets/chunk.6YC42JUH.65b309.js";import{g as L,i as ze}from"/tracks/web/assets/chunk.TJW6447U.65b309.js";var S=(e,t)=>t?e.files(e.commit(t).tree):new Map,H=e=>"refs/heads/"+e,Ie=e=>{let t=e.R,a=[{path:t.cd.replace(/\/\.git$/,""),gd:t.cd}];for(let[r,h]of e.vfs.tryGet(t.cd+"/worktrees")?.c??[]){let i=h.c?.get("gitdir")?.data;i&&a.push({path:i.trim().replace(/\/\.git$/,""),gd:`${t.cd}/worktrees/${r}`,name:r})}let n=/^\s*bare\s*=\s*true/m.test(e.vfs.tryGet(t.cd+"/config")?.data??"");return a.map(r=>{let h=e.vfs.tryGet(r.gd+"/HEAD")?.data.trim()??"";return{...r,bare:n&&r.gd===t.cd,branch:h.startsWith("ref: refs/heads/")?h.slice(16):null,head:h.startsWith("ref: ")?t.ref(h.slice(5)):h}})},Oe=(e,t,a=!0)=>Ie(e).find(n=>!n.bare&&n.branch===t&&(a||n.gd!==e.R.gd)),N=(e,t=1)=>{let a=new Z("",t);return a.raw=e,a},Ht=e=>`Note: switching to '${e}'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by switching back to a branch.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -c with the switch command. Example:

  git switch -c <new-branch-name>

Or undo this operation with:

  git switch -

Turn off this advice by setting config variable advice.detachedHead to false

`;function ft(e,t){let a=e.R,n=a.head();if(a.branch()||!n)return;let r=[...a.refs()].filter(([s])=>!/^refs\/(stash|bisect)/.test(s)).map(([,s])=>a.peel(s)).filter(Boolean),h=a.walk([n],{not:[...r,t].filter(Boolean)}),i=h.length;if(!i){n!==t&&e.err(`Previous HEAD position was ${e.one(n)}
`);return}e.err(`Warning: you are leaving ${i} commit${i>1?"s":""} behind, not connected to
any of your branches:

${h.slice(0,4).map(s=>`  ${e.one(s.id)}
`).join("")}${i>4?` ... and ${i-4} more.
`:""}
${e.advice("detachedHead")?`If you want to keep ${i>1?"them":"it"} by creating a new branch, this may be a good time
to do so with:

 git branch <new-branch-name> ${a.ab(n)}

`:""}`),e.sh.note("git-left-behind",n)}function _e(e,t){let a=ae(e.R,{renames:!1,head:t}),n=new Map;for(let r of a.staged)n.set(r.p,r.st);for(let r of a.work)n.set(r.p,n.get(r.p)==="A"?"A":r.st);e.out([...n].sort((r,h)=>P(r[0],h[0])).map(([r,h])=>`${h}	${r}
`).join(""))}async function Ee(e,{id:t,branch:a,name:n,make:r,reset:h,force:i,quiet:s,detach:o}){let c=e.R,d=c.head(),l=c.branch()??d??"",m=c.index();if(m.U.size&&!i)throw N([...m.U.keys()].sort(P).map(g=>`${g}: needs merge
`).join("")+`error: you need to resolve your current index first
`);t&&z(c,S(c,d),S(c,t),{force:i}),!s&&!i&&t&&_e(e,t),a?(t&&ft(e,t),(r||h)&&t&&c.setRef(H(a),t,`branch: ${c.ref(H(a))?"Reset to":"Created from"} ${n}`),c.setHead(H(a),`checkout: moving from ${l} to ${a}`,d)):(c.branch()?!s&&!o&&e.advice("detachedHead")&&e.err(Ht(n)):ft(e,t),c.setHead(t,`checkout: moving from ${l} to ${n}`,d),s||e.err(`HEAD is now at ${e.one(t)}
`)),e.sh.note("git-switch",a??"detached"),await e.hook("post-checkout",[d??G,t??G,"1"])}function ce(e,t,a){let n=e.R,r=/^refs\/remotes\/([^/]+)\/(.+)$/.exec(a);return n.setConf(`branch.${t}.remote`,r?r[1]:"."),n.setConf(`branch.${t}.merge`,r?H(r[2]):a),r&&n.yes("branch.autosetuprebase")&&n.setConf(`branch.${t}.rebase`,"true"),`branch '${t}' set up to track '${n.shortRef(a)}'.
`}var Ne=(e,t)=>{let a=[...e.refs("refs/remotes/").keys()].filter(n=>n.split("/").slice(3).join("/")===t&&t!=="HEAD");return a.length===1?a[0]:null};function qe(e){let t=e.R,a=[["MERGE_HEAD","merging","merge"],["rebase-merge","rebasing","rebase"],["CHERRY_PICK_HEAD","cherry-picking","cherry-pick"],["REVERT_HEAD","reverting","revert"]].find(([n])=>t.exists(n));a&&x(`cannot switch branch while ${a[1]}
Consider "git ${a[2]} --quit" or "git worktree add".`)}async function $t(e,t,a){let n=e.R,r=Oe(e,t,!1);r&&!a["ignore-other-worktrees"]&&x(`'${t}' is already used by worktree at '${r.path}'`),n.branch()===t&&!a.force?(_e(e),a.quiet||e.err(`Already on '${t}'
`)):(await Ee(e,{id:n.ref(H(t)),branch:t,force:a.force,quiet:a.quiet}),a.quiet||e.err(`Switched to branch '${t}'
`)),a.quiet||e.out(Ce(e,t))}async function te(e,t,a,n,r){let h=e.R;if(ve(t)&&x(`'${t}' is not a valid branch name`),h.ref(H(t))&&!r&&x(`a branch named '${t}' already exists`),!h.head()&&!a)return h.setHead(H(t)),e.err(`Switched to a new branch '${t}'
`),e.sh.note("git-switch",t),0;let i=h.rev(a??"HEAD",{cwd:e.cwd});i||x(n.sw?`invalid reference: ${a}`:`'${a}' is not a commit and a branch '${t}' cannot be created from it`);let s=h.peel(i)??x(`Cannot switch branch to a non-commit '${a}'`),o=!!h.ref(H(t));await Ee(e,{id:s,branch:t,name:a??"HEAD",make:!0,force:n.force,quiet:n.quiet});let c=a&&h.dwim(a)[0];return n.track!==!1&&c&&(c.startsWith("refs/remotes/")||n.track&&c.startsWith("refs/"))&&e.out(ce(e,t,c)),n.quiet||e.err(o?`Switched to and reset branch '${t}'
`:`Switched to a new branch '${t}'
`),0}function bt(e,t,a){let n=e.R;if(n.ref(H(t))&&x(`a branch named '${t}' already exists`),a){for(let r of n.index().E.keys())se(n,r);n.saveIndex(new De)}return n.setHead(H(t)),e.err(`Switched to a new branch '${t}'
`),0}var Ue=(e,t)=>t==="-"?e.prev(1)??x("invalid reference: @{-1}"):t;_.switch="switch [<options>] [<branch>]";I.switch=async e=>{let[t,a]=T(e,"c create=; C force-create=; d detach; f force; discard-changes; t track; guess; q quiet; orphan=; m merge; ignore-other-worktrees; progress"),n=e.need();if(t.force||=t["discard-changes"],t.sw=!0,t.orphan)return bt(e,t.orphan,!0);if(qe(e),t.create)return te(e,t.create,a[0],t);if(t["force-create"])return te(e,t["force-create"],a[0],t,!0);a.length>1&&x("only one reference expected");let r=a[0]??(t.detach?"HEAD":x("missing branch or commit argument"));if(r=Ue(n,r),!t.detach&&n.ref(H(r)))return $t(e,r,t);let h=n.dwim(r)[0];if(t.track&&h?.startsWith("refs/remotes/"))return te(e,h.split("/").slice(3).join("/"),r,t);if(!t.detach&&t.guess!==!1){let s=Ne(n,r);if(s)return te(e,r,n.shortRef(s),t)}let i=n.rev(r,{cwd:e.cwd});if(i||x(`invalid reference: ${r}`),!t.detach){let s=new Z(`a branch is expected, got ${h?.startsWith("refs/tags/")?"tag":h?.startsWith("refs/remotes/")?"remote branch":"commit"} '${r}'`);throw e.advice("suggestDetachingHead")&&(s.after=`hint: If you want to detach HEAD at the commit, try again with the --detach option.
`),s}return Ee(e,{id:n.peel(i),name:r,detach:!0,force:t.force,quiet:t.quiet})};_.checkout=`checkout [<options>] <branch>
checkout [<options>] [<branch>] -- <file>...`;I.checkout=async e=>{let[t,a,n]=T(e,"b=; B=; f force; d detach; t track; guess; q quiet; orphan=; ours; theirs; 2 ours; 3 theirs; p patch; m merge; conflict=; l; ignore-other-worktrees; progress; overlay"),r=e.need();if(t.patch)return Se(e,"discard",[...a,...n??[]]);if(t.orphan)return bt(e,t.orphan);if(t.b||t.B)return qe(e),te(e,t.b??t.B,a[0],t,!!t.B);let h=(l,m,g)=>{let f=t.quiet||!!n,b=ct(e,l,{src:m,staged:!!m,work:!0,side:t.ours?1:t.theirs?2:0});return f||e.err(`Updated ${b} path${b===1?"":"s"} from ${g}
`),e.sh.note("git-restore",l[0]),0},i=l=>{let m=e.rev(l);return[r.files(r.peel(m,"tree")),r.ab(r.peel(m)??m)]};if(n?.length)return a.length>1&&x("only one reference expected, 2 given."),a.length?h(n,...i(a[0])):h(n,null,"the index");if(!a.length&&!t.detach)return _e(e),r.branch()&&e.out(Ce(e,r.branch())),0;let s=Ue(r,a[0]??"HEAD"),o=e.vfs.tryGet(L(s,e.cwd),{follow:!1}),c=r.rev(s,{cwd:e.cwd});if(a.length>1)return c&&!o?h(a.slice(1),...i(s)):h(a,null,"the index");if(!c&&o)return h(a,null,"the index");if(qe(e),!t.detach&&r.ref(H(s)))return $t(e,s,t);let d=r.dwim(s)[0];if(c)return t.track&&d?.startsWith("refs/remotes/")?te(e,d.split("/").slice(3).join("/"),s,t):Ee(e,{id:r.peel(c)??x(`Cannot switch branch to a non-commit '${s}'`),name:s,force:t.force,quiet:t.quiet,detach:t.detach});if(!o&&t.guess!==!1){let l=Ne(r,s);if(l)return te(e,s,r.shortRef(l),t)}return h(a,null,"the index")};_.branch=`branch [<options>] [-r | -a] [--merged] [--no-merged]
branch [<options>] [-f] [--recurse-submodules] <branch-name> [<start-point>]
branch [<options>] [-l] [<pattern>...]
branch [<options>] [-r] (-d | -D) <branch-name>...
branch [<options>] (-m | -M) [<old-branch>] <new-branch>
branch [<options>] (-c | -C) [<old-branch>] <new-branch>
branch [<options>] [-r | -a] [--points-at]
branch [<options>] [-r | -a] [--format]`;function Dt(e,t,a){let n=e.R,r=0;t.length||x("branch name required");for(let h of t){let i=a.remotes?"refs/remotes/"+h:H(h),s=n.ref(i),o=m=>{e.err(m),r=1},c=!a.remotes&&Oe(e,h);if(c){o(`error: Cannot delete branch '${h}' checked out at '${c.path}'
`);continue}if(!s){o(`error: ${a.remotes?"remote-tracking ":""}branch '${h}' not found
`);continue}let d=!a.remotes&&n.upstream(h),l=d&&n.ref(d)||n.head();if(!a.D&&!a.force&&!a.remotes){if(!n.isAnc(s,l)){o(`error: the branch '${h}' is not fully merged.
If you are sure you want to delete it, run 'git branch -D ${h}'
`),e.sh.note("git-not-merged",h);continue}d&&n.ref(d)&&n.head()&&!n.isAnc(s,n.head())&&e.err(`warning: deleting branch '${h}' that has been merged to
         '${d}', but not yet merged to HEAD
`)}if(n.delRef(i),!a.remotes)for(let m of["remote","merge","rebase","description"])n.setConf(`branch.${h}.${m}`,null,{all:!0});a.quiet||e.out(`Deleted ${a.remotes?"remote-tracking ":""}branch ${h} (was ${n.ab(s)}).
`),e.sh.note("git-branch-deleted",h)}return r}function Wt(e,t,a){let n=e.R,r=n.branch(),h=a.copy||a.C,[i,s]=t.length>1?t:[r,t[0]];s||x("branch name required"),i||x(`cannot ${h?"copy":"rename"} the current branch while not on any`),ve(s)&&x(`invalid branch name: '${s}'`);let o=n.ref(H(i));if(!o&&i!==r&&x(`no branch named '${i}'`),n.ref(H(s))&&i!==s&&!a.M&&!a.C&&!a.force&&x(`a branch named '${s}' already exists`),!o)return n.setHead(H(s)),0;let c=n.read("logs/"+H(i)),d=["remote","merge","rebase"].map(l=>[l,n.conf(`branch.${i}.${l}`)]);if(!h&&i!==s){n.delRef(H(i));for(let[l]of d)n.setConf(`branch.${i}.${l}`,null,{all:!0})}n.write(H(s),o+`
`),c&&n.write("logs/"+H(s),c);for(let[l,m]of d)m&&n.setConf(`branch.${s}.${l}`,m);if(n.log_(H(s),o,o,`Branch: ${h?"copied":"renamed"} ${H(i)} to ${H(s)}`),!h){for(let l of Ie(e))if(l.branch===i&&(e.vfs.write(l.gd+"/HEAD",`ref: ${H(s)}
`,e.who),l.gd===n.gd)){let m=`Branch: renamed ${H(i)} to ${H(s)}`;n.log_("HEAD",o,G,m),n.log_("HEAD",G,o,m)}}return e.sh.note("git-branch-renamed",s),0}I.branch=e=>{let[t,a]=T(e,"a all; r remotes; v verbose; d delete; D; m move; M; c copy; C; f force; l list; show-current; u set-upstream-to=; unset-upstream; t track=?; merged=?; no-merged=?; contains=?; no-contains=?; points-at=; sort=; format=; q quiet; column=?; color=?; i ignore-case; abbrev="),n=e.R,r=n.branch(),h=e.args.some(f=>/^-[a-z]*v[a-z]*v/.test(f))||e.args.filter(f=>f==="-v"||f==="--verbose").length>1;for(let f of["merged","no-merged","contains","no-contains"])if(t[f]===!0){let b=e.args.findIndex(w=>w==="--"+f),p=e.args[b+1];p&&p[0]!=="-"&&a.includes(p)&&(t[f]=p,a.splice(a.indexOf(p),1))}if(t["show-current"])return e.out(r?r+`
`:""),0;if(t["set-upstream-to"]){let f=a[0]??r,b=t["set-upstream-to"],p=n.dwim(b)[0];if(f||x(`could not set upstream of HEAD to ${b} when it does not point to any branch.`),n.ref(H(f))||x(`branch '${f}' does not exist`),!p||!/^refs\/(remotes|heads)\//.test(p)){let w=new Z(`the requested upstream branch '${b}' does not exist`);throw w.after=`hint: 
hint: If you are planning on basing your work on an upstream
hint: branch that already exists at the remote, you may need to
hint: run "git fetch" to retrieve it.
hint: 
hint: If you are planning to push out a new local branch that
hint: will track its remote counterpart, you may want to use
hint: "git push -u" to set the upstream config as you push.
hint: Disable this message with "git config advice.setUpstreamFailure false"
`,w}return e.out(ce(e,f,p)),0}if(t["unset-upstream"]){let f=a[0]??r;n.conf(`branch.${f}.merge`)||x(`Branch '${f}' has no upstream information`);for(let b of["remote","merge"])n.setConf(`branch.${f}.${b}`,null,{all:!0});return 0}if(t.delete||t.D)return Dt(e,a,t);if(t.move||t.M||t.copy||t.C)return Wt(e,a,t);let i=t.merged||t["no-merged"]||t.contains||t["no-contains"]||t["points-at"];if(a.length&&!t.list&&!i&&!t.all&&!t.remotes){let[f,b]=a;if(a.length>2)throw new K(ee("branch"));ve(f)&&x(`'${f}' is not a valid branch name`),n.ref(H(f))&&!t.force&&x(`a branch named '${f}' already exists`);let p=t.force&&Oe(e,f);p&&x(`cannot force update the branch '${f}' used by worktree at '${p.path}'`);let w=n.peel(n.rev(b??"HEAD",{cwd:e.cwd})??x(`not a valid object name: '${b??r??"HEAD"}'`))??x(`not a valid branch point: '${b}'`);n.setRef(H(f),w,`branch: ${n.ref(H(f))?"Reset to":"Created from"} ${b??r??"HEAD"}`);let y=b&&n.dwim(b)[0];return t.track!==!1&&y&&(y.startsWith("refs/remotes/")||t.track)&&e.out(ce(e,f,y)),e.sh.note("git-branch",f),0}e.setColor(t.color);let s=[],o=f=>f===!0?n.head():n.needCommit(f),c=f=>(!t.merged||n.isAnc(f,o(t.merged)))&&(!t["no-merged"]||!n.isAnc(f,o(t["no-merged"])))&&(!t.contains||n.isAnc(o(t.contains),f))&&(!t["no-contains"]||!n.isAnc(o(t["no-contains"]),f))&&(!t["points-at"]||f===o(t["points-at"])),d=a.map(f=>ue(f,!1)),l=f=>!d.length||d.some(b=>b?.test(f)),m=new Map(Ie(e).filter(f=>!f.bare).map(f=>[f.branch,f]));if(!t.remotes){!r&&n.head()&&!d.length&&c(n.head())&&s.push({s:"*",n:n.exists("rebase-merge")?`(no branch, rebasing ${(n.read("rebase-merge/head-name")??"").trim().replace("refs/heads/","")})`:n.exists("BISECT_LOG")?`(no branch, bisect started on ${n.read("BISECT_START").trim()})`:`(${st(n)})`,id:n.head(),c:"green"});for(let[f,b]of n.refs("refs/heads/")){let p=f.slice(11);l(p)&&c(b)&&s.push({s:p===r?"*":m.has(p)?"+":" ",n:p,id:b,c:p===r?"green":m.has(p)?"cyan":null,b:p,ref:f})}}if(t.all||t.remotes)for(let[f,b]of n.refs("refs/remotes/")){let p=f.slice(13);l(p)&&c(b)&&s.push({s:" ",n:(t.all?"remotes/":"")+p,id:b,c:"red",to:n.sym(f)?.replace("refs/remotes/",""),ref:f})}if(t.sort){let f=t.sort[0]==="-"?-1:1,b=t.sort.replace(/^-/,"");/date$/.test(b)?s.sort((p,w)=>(n.commit(p.id).committer.t-n.commit(w.id).committer.t)*f):b==="refname"?s.sort((p,w)=>P(p.n,w.n)*f):x(`unknown field name: ${b}`)}if(t.format){for(let f of s)e.out(gt(e,t.format,{name:f.ref??"HEAD",id:f.id})+`
`);return 0}e.page();let g=Math.max(0,...s.map(f=>f.n.length));for(let f of s){let b=`${f.s} ${f.c?e.k(f.c,f.n):f.n}`;if(f.to)b+=(t.verbose?" ".repeat(g-f.n.length):"")+` -> ${f.to}`;else if(t.verbose){let p=f.b&&n.upstream(f.b),w="";if(p){let y=n.ref(p),A="gone";if(y){let[u,k]=n.count(f.id,y);A=[u&&`ahead ${u}`,k&&`behind ${k}`].filter(Boolean).join(", ")}w=h?`[${e.k("blue",n.shortRef(p))}${A?": "+A:""}] `:A?`[${A}] `:""}b+=" ".repeat(g-f.n.length)+` ${n.ab(f.id)} ${h&&f.s==="+"?`(${e.k("cyan",m.get(f.b).path)}) `:""}${w}${n.commit(f.id).subject}`}e.out(b+`
`)}e.sh.note("git-branches")};function gt(e,t,{name:a,id:n}){let r=e.R,h=r.get(n),i=r.peel(n),s=i&&r.commit(i),o=h.type==="tag"?r.tag(n):null,c={committer:o?null:s?.committer,author:o?null:s?.author,tagger:o?.tagger,creator:o?.tagger??s?.committer};return t.replace(/%\(([^)]*)\)/g,(d,l)=>{let m=l.indexOf(":"),g=m<0?l:l.slice(0,m),f=m<0?"":l.slice(m+1),b=/^(committer|author|tagger|creator)(date|name|email)?$/.exec(g);if(b){let w=c[b[1]];return w?b[2]==="date"?Me(w,f||"default",e.now):b[2]==="name"?w.name:b[2]==="email"?`<${w.email}>`:`${w.name} <${w.email}>`:""}let p=o?.msg??s?.msg??"";switch(g){case"refname":return f==="short"?r.shortRef(a):a;case"objectname":return f.startsWith("short")?r.ab(n):n;case"*objectname":return o?.object??"";case"objecttype":return h.type;case"*objecttype":return o?.type??"";case"subject":return de(p);case"contents":return f==="subject"?de(p):p;case"upstream":{let w=a.startsWith("refs/heads/")&&r.upstream(a.slice(11));if(!w)return"";if(f==="short")return r.shortRef(w);if(!f.startsWith("track"))return w;let y=r.ref(w);if(!y)return"[gone]";let[A,u]=r.count(n,y);return A||u?`[${[A&&`ahead ${A}`,u&&`behind ${u}`].filter(Boolean).join(", ")}]`:""}case"HEAD":return r.headRef()===a?"*":" ";case"color":return"";default:return x(`unknown field name: ${l}`)}})}_["for-each-ref"]="for-each-ref [<options>] [<pattern>]";I["for-each-ref"]=e=>{let[t,a]=T(e,"format=; sort=; count=; points-at="),n=e.R,r=[...n.refs()].filter(([h])=>!a.length||a.some(i=>h===i||h.startsWith(i.replace(/\/$/,"")+"/")||ue(i)?.test(h))).map(([h,i])=>({name:h,id:i}));if(/date$/.test(t.sort??"")){let h=t.sort[0]==="-"?-1:1,i=s=>n.commit(n.peel(s.id)).committer.t;r.sort((s,o)=>(i(s)-i(o))*h)}t.count&&(r=r.slice(0,+t.count));for(let h of r)e.out((t.format?gt(e,t.format,h):`${h.id} ${n.get(h.id).type}	${h.name}`)+`
`)};var Pe=e=>["MERGE_HEAD","MERGE_MSG","MERGE_MODE","SQUASH_MSG","CHERRY_PICK_HEAD","REVERT_HEAD","AUTO_MERGE"].forEach(t=>e.rm(t));function Ge(e,t,a){let n=ye(e.R,S(e.R,t),S(e.R,a));return nt(n,{width:e.width,color:e.color})+rt(n)}var ht=e=>`
# Conflicts:
`+[...e.U.keys()].sort(P).map(t=>`#	${t}
`).join("");function Mt(e,t){let a=e.dwim(t).filter(n=>n!=="HEAD")[0];return a?.startsWith("refs/heads/")?`branch '${t}'`:a?.startsWith("refs/remotes/")?`remote-tracking branch '${e.shortRef(a)}'`:a?.startsWith("refs/tags/")?`tag '${t}'`:`commit '${t}'`}var wt=e=>{let t=e.branch();return t?t===(e.conf("merge.suppressdest")??e.conf("init.defaultbranch")??"master")?"":` into ${t}`:" into HEAD"};async function Ae(e,t,a,{msg:n,names:r,verb:h="merge",title:i}={}){let s=e.R,o=s.head(),c=t[0],d=r[0],l=`${h} ${d}`;if(!o)return z(s,new Map,S(s,c),{verb:"merge"}),s.setRef("HEAD",c,"initial pull"),0;if(t.length>1)return Tt(e,t,r,n);if(s.isAnc(c,o))return e.out(`Already up to date.
`),e.sh.note("git-merge","up to date"),0;!s.bases(o,c).length&&!a["allow-unrelated-histories"]&&x("refusing to merge unrelated histories");let m=s.isAnc(o,c),g=a.ff===void 0&&!a["ff-only"]?s.conf("merge.ff"):null,f=a.ff===!1||g==="false",b=a["ff-only"]||g==="only",p=`Updating ${s.ab(o)}..${s.ab(c)}
`;if(m&&!f)return a.quiet||e.out(p),z(s,S(s,o),S(s,c),{verb:"merge"}),a.quiet||e.out(`Fast-forward
${a.squash?`Squash commit -- not updating HEAD
`:""}`+(a.stat===!1?"":Ge(e,o,c))),a.squash?(lt(e,c,o),0):(s.write("ORIG_HEAD",o+`
`),s.setRef("HEAD",c,`${l}: Fast-forward`),e.sh.note("git-merge","ff"),await e.hook("post-merge",["0"]),0);b&&(e.hint("diverging",`Diverging branches can't be fast-forwarded, you need to either:

	git merge --no-ff

or:

	git rebase

Disable this message with "git config advice.diverging false"`),x("Not possible to fast-forward, aborting."));let w=a["strategy-option"]??[],y=me(s,o,c),A=S(s,o),u=s.index(),k=a.strategy==="ours"?{files:A,U:new Map,work:new Map,msgs:[],clean:!0}:ie(s,y.tree,s.commit(o).tree,s.commit(c).tree,{names:["HEAD",d],baseName:y.name,favor:w.includes("ours")?1:w.includes("theirs")?2:0}),$=[...new Set([...u.E.keys(),...A.keys()])].filter(C=>!F(u.E.get(C),A.get(C))).sort(P);if($.length)throw N(`error: Your local changes to the following files would be overwritten by merge:
  ${$.join(`
  `)}
`,2);try{tt(s,k)}catch(C){throw C.raw&&(C.code=2,C.raw+=`Merge with strategy ort failed.
`),C}for(let C of k.msgs)e.out(C+`
`);let v=`Automatic merge failed; fix conflicts and then commit the result.
`,E=`Automatic merge went well; stopped before committing as requested
`;if(a.squash)return lt(e,c,o),e.out(`Squash commit -- not updating HEAD
`+(k.clean?E:v)),k.clean?0:(s.write("SQUASH_MSG",s.read("SQUASH_MSG")+ht(k)),1);let D=n??`Merge ${i??Mt(s,d)}${wt(s)}
`;s.write("ORIG_HEAD",o+`
`);let R=C=>{s.write("MERGE_HEAD",c+`
`),s.write("MERGE_MODE",f?"no-ff":""),s.write("MERGE_MSG",C)};if(!k.clean)return R(D+ht(k)),e.out(v),e.sh.note("git-conflict",[...k.U.keys()][0]),1;if(a.commit===!1)return R(D),e.out(E),0;if(await e.hook("pre-merge-commit"))return R(D),1;let M=D;if((a.edit??(!n&&e.tty&&e.env.GIT_MERGE_AUTOEDIT!=="no"))&&(R(D+`# Please enter a commit message to explain why this merge is necessary,
# especially if it merges an updated upstream into a topic branch.
#
# Lines starting with '#' will be ignored, and an empty message aborts
# the commit.
`),await e.editor(s.p("MERGE_MSG")),M=je(s.read("MERGE_MSG")??""),!M))return e.err(`error: Empty commit message.
Not committing merge; use 'git commit' to complete the merge.
`),1;let O=s.makeCommit({tree:s.putTree(k.files),parents:[o,c],author:s.me("author"),committer:s.me("committer"),msg:je(M,{strip:!1}),sign:await it(e,a["gpg-sign"]??s.yes("commit.gpgsign"))}),W=`Merge made by the '${a.strategy??"ort"}' strategy.`;return s.setRef("HEAD",O,`${l}: ${W}`),Pe(s),a.quiet||e.out(W+`
`+(a.stat===!1?"":Ge(e,o,O))),e.sh.note("git-merge","commit"),await e.hook("post-merge",["0"]),0}function lt(e,t,a){let n=e.R;n.write("SQUASH_MSG",`Squashed commit of the following:
`+n.walk([t],{not:[a]}).map(r=>`
commit ${r.id}
Author: ${r.author.name} <${r.author.email}>
Date:   ${Me(r.author,"default",e.now)}

${J(r.msg).map(h=>h?"    "+h:"").join(`
`)}
`).join("")),e.sh.note("git-merge","squash")}async function Tt(e,t,a,n){let r=e.R,h=r.head(),i=t.filter(l=>!r.isAnc(l,h)),s=r.commit(h).tree,o=!0;if(!i.length)return e.out(`Already up to date.
`),0;for(let[l,m]of t.entries()){if(!i.includes(m)){e.out(`Already up to date with ${a[l]}
`);continue}let g=me(r,h,m);if(o&&g.id===h){e.out(`Fast-forwarding to: ${a[l]}
`),s=r.commit(m).tree,o=!1;continue}o=!1,e.out(`Trying simple merge with ${a[l]}
`);let f=ie(r,g.tree,s,r.commit(m).tree);if(!f.clean)return e.err(`Automated merge did not work.
Should not be doing an octopus.
Merge with strategy octopus failed.
`),2;s=r.putTree(f.files)}z(r,S(r,h),r.files(s),{verb:"merge"});let c=a.map(l=>`'${l}'`),d=r.makeCommit({tree:s,parents:[h,...i],author:r.me("author"),committer:r.me("committer"),msg:n??`Merge branches ${c.slice(0,-1).join(", ")} and ${c.at(-1)}${wt(r)}
`});return r.setRef("HEAD",d,`merge ${a.join(" ")}: Merge made by the 'octopus' strategy.`),e.out(`Merge made by the 'octopus' strategy.
`+Ge(e,h,d)),0}function Ct(e){let t=S(e,e.head()),a=e.index(),n=$e(e);for(let r of new Set([...a.E.keys(),...a.U.keys(),...t.keys()])){let h=t.get(r),i=a.E.get(r);i&&F(i,h)||(a.U.delete(r),h?a.E.set(r,we(h,ne(e,r,h),e.who)):(a.E.delete(r),n.has(r)&&se(e,r)))}e.saveIndex(a)}var St=e=>`error: ${e} is not possible because you have unmerged files.
hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
`;_.merge=`merge [<options>] [<commit>...]
merge --abort
merge --continue`;I.merge=async e=>{let[t,a]=T(e,"m message=*; F file=; ff; ff-only; commit; squash; abort; continue; quit; e edit; X strategy-option=*; s strategy=; allow-unrelated-histories; stat; n; q quiet; v verbose; S gpg-sign=?; log=?; signoff; autostash; progress; verify; verify-signatures; overwrite-ignore"),n=e.need();if(t.n&&(t.stat=!1),t.abort||t.quit)return n.read("MERGE_HEAD")===null&&x("There is no merge to abort (MERGE_HEAD missing)."),t.abort&&Ct(n),Pe(n),e.sh.note("git-merge","abort"),0;if(t.continue)return n.read("MERGE_HEAD")===null&&x("There is no merge in progress (MERGE_HEAD missing)."),e.args=[],I.commit(e);if(n.index().U.size){let i=new Z("Exiting because of an unresolved conflict.");throw i.before=St("Merging"),i}for(let[i,s]of[["MERGE_HEAD","merge"],["CHERRY_PICK_HEAD","cherry-pick"]])n.exists(i)&&x(`You have not concluded your ${s} (${i} exists).
Please, commit your changes before you merge.`);t.squash&&t.ff===!1&&x("options '--squash' and '--no-ff.' cannot be used together");let r=a;if(!r.length){let i=n.upstream(n.branch());i||x(n.branch()?"No remote for the current branch.":"No current branch."),r=[n.shortRef(i)]}r=r.map(i=>Ue(n,i));let h=r.map(i=>{let s=n.peel(n.rev(i,{cwd:e.cwd})??"");if(s)return s;let o=Ne(n,i);throw N(`merge: ${i} - not something we can merge
${o?`
Did you mean this?
	${n.shortRef(o)}
`:""}`)});if(t["verify-signatures"]){let i=await import("/tracks/web/assets/sign.WAQE2RC5.65b309.js");for(let s of h){let o=i.verify(e,s);o.st!=="G"&&x(o.st==="N"?`Commit ${n.ab(s)} does not have a GPG signature.`:`Commit ${n.ab(s)} has a bad GPG signature allegedly by ${o.who??"unknown"}.`),e.out(`Commit ${n.ab(s)} has a good GPG signature by ${o.who}
`)}}return Ae(e,h,t,{msg:t.message?t.message.join(`

`)+`
`:t.file?e.vfs.read(L(t.file,e.cwd),e.who):void 0,names:r})};var dt=(e,t,a)=>{let n=e.ref("refs/stash")??G;e.write("refs/stash",t+`
`),e.exists("logs/refs/stash")||e.write("logs/refs/stash",""),e.log_("refs/stash",n,t,a)};function ut(e,{message:t,untracked:a,all:n,spec:r,picked:h}={}){let i=e.R,s=i.head();if(!s)throw N(`You do not have the initial commit yet
`);let o=ae(i,{all:!0,renames:!1,spec:r});if(o.unmerged.length)throw N(o.unmerged.map(k=>`${k.p}: needs merge
`).join("")+`error: could not write index
`);let c=n?[...o.W.keys()].filter(k=>!o.x.E.has(k)):a?o.untracked:[];if(!o.staged.length&&!o.work.length&&!c.length)return null;let d=i.branch()??"(no branch)",l=`${d}: ${e.one(s)}`,m=i.me("author",!0),g=i.me("committer",!0),f=S(i,s),b=(k,$,v)=>i.makeCommit({tree:i.putTree(k),parents:$,author:m,committer:g,msg:v}),p=new Map([...o.x.E].filter(([,k])=>!k.ita)),w=b(p,[s],`index on ${l}
`),y=new Map(p);if(h){y=new Map(f);for(let{e:k,data:$}of h)y.set(k.p,{mode:k.b?.mode??k.a.mode,id:i.put("blob",$(!1))})}else{for(let k of o.work)k.b?y.set(k.p,{mode:k.b.mode,id:i.put("blob",We(o.W.get(k.p)))}):y.delete(k.p);if(r)for(let k of new Set([...y.keys(),...f.keys()]))r.test(k)||(f.has(k)?y.set(k,f.get(k)):y.delete(k))}let A=[s,w];c.length&&A.push(b(new Map(c.map(k=>[k,{mode:Je(o.W.get(k)),id:i.put("blob",We(o.W.get(k)))}])),[],`untracked files on ${l}
`));let u=t?`On ${d}: ${t}`:`WIP on ${l}`;return{id:b(y,A,u),msg:u,un:c,H:f}}async function mt(e,t,{index:a,quiet:n}={}){let r=e.R,h=r.commit(t),i=r.index();if(i.U.size)throw N([...i.U.keys()].sort(P).map(p=>`${p}: needs merge
`).join("")+`error: could not write index
`);let s=new Map([...i.E].filter(([,p])=>!p.ita)),o=r.commit(h.parents[0]).tree,c=ie(r,o,r.putTree(s),h.tree,{names:["Updated upstream","Stashed changes"],baseName:"Stash base"}),d=$e(r),l=S(r,r.head()),m=h.parents[2]?S(r,h.parents[2]):new Map,g=[];for(let p of new Set([...c.files.keys(),...s.keys(),...c.work.keys()])){if(F(c.files.get(p),s.get(p))&&!c.work.has(p))continue;let w=d.get(p),y=s.get(p);(y?w&&!F(ge(r,w),y):w&&!F(ge(r,w),c.files.get(p)))&&g.push(p)}if(g.length)throw Xe("merge",g,[]);let f=[...m.keys()].filter(p=>d.has(p));if(f.length)throw N(f.map(p=>`${p} already exists, no checkout
`).join("")+`error: could not restore untracked files from stash
`);let b=new De;for(let p of s.keys())!c.files.has(p)&&!c.work.has(p)&&se(r,p);for(let[p,w]of c.files){let A=F(w,s.get(p))&&d.has(p)?d.get(p):ne(r,p,w);c.clean&&l.has(p)?b.E.set(p,s.get(p)??l.get(p)):b.E.set(p,we(w,A,r.who))}if(c.clean)for(let[p,w]of s)b.E.has(p)||b.E.set(p,w);for(let[p,w]of c.work)ne(r,p,w,w.data);for(let[p,w]of c.U)b.E.delete(p),b.U.set(p,w);if(a&&c.clean){let p=S(r,h.parents[1]),w=r.files(o);for(let[y,A]of p)F(A,w.get(y))||b.E.set(y,{mode:A.mode,id:A.id});for(let y of w.keys())p.has(y)||b.E.delete(y)}r.saveIndex(b);for(let[p,w]of m)ne(r,p,w);for(let p of c.msgs)e.out(p+`
`);return n||e.out(at(e,{})),c.clean}_.stash=`stash list [<log-options>]
stash show [-u | --include-untracked | --only-untracked] [<diff-options>] [<stash>]
stash drop [-q | --quiet] [<stash>]
stash pop [--index] [-q | --quiet] [<stash>]
stash apply [--index] [-q | --quiet] [<stash>]
stash branch <branchname> [<stash>]
stash [push [-p | --patch] [-S | --staged] [-k | --[no-]keep-index] [-q | --quiet]
          [-u | --include-untracked] [-a | --all] [(-m | --message) <message>]
          [--] [<pathspec>...]]
stash save [-p | --patch] [-S | --staged] [-k | --[no-]keep-index] [-q | --quiet]
          [-u | --include-untracked] [-a | --all] [<message>]
stash clear`;I.stash=async e=>{let t=e.args[0]&&e.args[0][0]!=="-"?e.args.shift():"push",a=e.need(),n=a.reflog("refs/stash"),r=i=>{if(!n.length&&(i===void 0||/^(stash@\{\d|\d+$)/.test(i)))throw N(`No stash entries found.
`);let s=i===void 0?"0":/^\d+$/.test(i)?i:/^stash@\{(\d+)\}$/.exec(i)?.[1];if(s===void 0){let o=a.peel(a.rev(i)??"");if(o&&a.commit(o).parents.length>1)return{id:o,n:null};throw N(`fatal: '${i}' is not a stash-like commit
`,128)}if(!n[+s])throw N(`fatal: log for 'stash' only has ${n.length} entries
`,128);return{id:n[+s].id,n:+s,t:`refs/stash@{${s}}`}},h=(i,s)=>{let o=n.filter((c,d)=>d!==i.n).reverse();if(!o.length)a.delRef("refs/stash");else{let c=G;a.write("logs/refs/stash",o.map(d=>{let l=`${c} ${d.id} ${d.by.name} <${d.by.email}> ${d.by.t} +0000	${d.msg}
`;return c=d.id,l}).join("")),a.write("refs/stash",o.at(-1).id+`
`)}s||e.out(`Dropped ${i.t} (${i.id})
`)};if(t==="push"||t==="save"){let[i,s,o]=T(e,"m message=; u include-untracked; a all; k keep-index; p patch; q quiet; S staged");t==="save"&&s.length&&(i.message=s.join(" "),s.length=0);let c=[...s,...o??[]],d,l;if(c.length){d=e.spec(c);for(let p of a.index().E.keys())d.test(p);if(i["include-untracked"]||i.all)for(let p of $e(a).keys())d.test(p);let b=d.missed();if(b.length)throw N(b.map(p=>`error: pathspec ':(prefix:0)${p.a}' did not match any file(s) known to git
`).join("")+`Did you forget to 'git add'?
`)}if(i.patch&&(l=(await Se(e,"stash",c)).picked,!l.length))return 1;let m=a.head(),g=ut(e,{message:i.message,untracked:i["include-untracked"],all:i.all,spec:d,picked:l});if(!g)return e.out(`No local changes to save
`),0;dt(a,g.id,g.msg);let f=a.index();if(l)for(let{e:b,data:p}of l)ne(a,b.p,{mode:b.a.mode},p(!0));else{for(let b of new Set([...f.E.keys(),...g.H.keys()])){if(d&&!d.test(b))continue;let p=i["keep-index"]?f.E.get(b):g.H.get(b),w=be(a,b);p?f.E.set(b,we({mode:p.mode,id:p.id},w&&F(ge(a,w),p)?w:ne(a,b,p),a.who)):(f.E.delete(b),se(a,b))}a.saveIndex(f);for(let b of g.un)se(a,b);d||a.setRef("HEAD",m,"reset: moving to HEAD")}return i.quiet||e.out(`Saved working directory and index state ${g.msg}
`),e.sh.note("git-stash","push"),0}if(t==="list")return e.page(),n.forEach((i,s)=>e.out(`stash@{${s}}: ${i.msg}
`)),e.sh.note("git-stash","list"),0;if(t==="clear")return n.length&&a.delRef("refs/stash"),0;if(t==="show"){let[i,s]=T(e,"p patch; stat; name-only; name-status; numstat; shortstat; u include-untracked; only-untracked; U unified=; color=?"),o=a.commit(r(s[0]).id);e.setColor(i.color);let c=i["only-untracked"]?[]:ye(a,S(a,o.parents[0]),a.files(o.tree));(i["include-untracked"]||i["only-untracked"])&&o.parents[2]&&c.push(...ye(a,new Map,S(a,o.parents[2]))),c.sort((l,m)=>P(l.p,m.p));let d=["patch","stat","name-only","name-status","numstat","shortstat"].filter(l=>i[l]);return e.page(),e.out(ot(a,c,{formats:d.length?d:["stat"],color:e.color,width:e.width,ctx:+(i.unified??3)})),e.sh.note("git-stash","show"),0}if(t==="drop"){let[i,s]=T(e,"q quiet"),o=r(s[0]);if(o.n===null)throw N(`error: '${s[0]}' is not a stash reference
`);return h(o,i.quiet),0}if(t==="pop"||t==="apply"){let[i,s]=T(e,"index; q quiet"),o=r(s[0]),c=await mt(e,o.id,{index:i.index,quiet:i.quiet});return e.sh.note("git-stash",t),t==="pop"&&(c?h(o,i.quiet):e.out(`The stash entry is kept in case you need it again.
`)),c?0:1}if(t==="branch"){let[i,s]=e.args;if(!i)throw N(`No branch name specified
`,129);let o=r(s);return await te(e,i,a.commit(o.id).parents[0],{}),await mt(e,o.id,{index:!0}),o.n!==null&&h(o),0}if(t==="create"){let i=ut(e,{});return i&&e.out(i.id+`
`),0}if(t==="store"){let[i,s]=T(e,"m message=; q quiet");return dt(a,a.needCommit(s[0]),i.message??'Created via "git stash store".'),0}return e.err(`error: unknown subcommand: \`${t}'
${ee("stash")}`),129};var q=(e,t=1)=>{let a=new Z("",t);return a.raw=e,a},B="boatyard.example",xe="AAAAC3NzaC1lZDI1NTE5AAAAIBoatyardExampleHostKey00000000000000000000aQ7",Xt=`${B} ssh-ed25519 ${xe}
`,Q=`fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
`,fe=e=>e<1024?`${e} bytes`:e<1048576?`${(e/1024).toFixed(2)} KiB`:`${(e/1048576).toFixed(2)} MiB`;async function re(e,t,a="read"){let n,r=e.sh.hub??null;if(n=/^(https?):\/\/(?:([^:@/]*)(?::([^@/]*))?@)?([^/:]+)(?::\d+)?\/(.+?)\/?$/.exec(t)){let[,s,o,c,d,l]=n,m=`${s}://${d}/${l}/`;if(d!==B||!r)throw q(`fatal: unable to access '${m}': Could not resolve host: ${d}
`,128);return jt(e,r,{proto:s,user:o,pass:c,host:d,path:l,url:t,need:a})}if((n=/^(?:ssh:\/\/)?(?:([^@/:]+)@)?([^/:]+)(?::(?!\/\/)|\/)(.+)$/.exec(t))&&!/^[./~]/.test(t)&&(/^ssh:/.test(t)||!t.slice(0,t.indexOf(":")).includes("/")&&t.includes(":"))){let[,s,o,c]=n;if(o!==B||!r)throw q(`ssh: Could not resolve hostname ${o}: Name or service not known
${Q}`,128);let d=await yt(e,r,s??e.who.name),l=r.find(c.replace(/^\//,""));if(!l||!r.may(d,l,"read"))throw q(`ERROR: Repository not found.
${Q}`,128);if(a==="write"&&!r.may(d,l,"write"))throw q(`ERROR: ${d.deploy?"The key you are authenticating with has been marked as read only.":`Permission to ${l.full} denied to ${d.login}.`}
${Q}`,128);return{R:l.git,url:t,hub:r,who:d,repo:l,via:"ssh"}}let h=t.replace(/^file:\/\//,""),i=L(h.replace(/^~\//,e.who.home+"/"),e.R0??e.repo?.wt??e.cwd);for(let s of[i+"/.git",i,i+".git/.git",i+".git"])if(e.vfs.tryGet(s+"/HEAD")?.t==="f"&&e.vfs.tryGet(s+"/objects")){let c=s.endsWith("/.git")?s.slice(0,-5):null,d=new oe({vfs:e.vfs,who:e.who,now:()=>e.sh.now(),env:e.env,home:e.who.home,gd:s,wt:c});return d.host=e.sh.host,{R:d,url:t,path:s,local:!0}}throw q(`fatal: '${t}' does not appear to be a git repository
${Q}`,128)}async function jt(e,t,{proto:a,user:n,pass:r,host:h,path:i,url:s,need:o}){let c=t.find(i),d=`${a}://${h}`,l=`${d}/${i}${/\.git$/.test(i),""}`,m=u=>q(u,128),g=()=>m(`remote: Repository not found.
fatal: repository '${l}/' not found
`);if(c&&c.visibility==="public"&&o==="read")return{R:c.git,url:s,hub:t,who:null,repo:c,via:"https"};let f=(e.repo??e.find())?.confAll().filter(u=>u.k==="credential.helper").map(u=>u.v)??[e.anyConf("credential.helper")].filter(Boolean),b=f.find(u=>/^store/.test(u)),p=f.find(u=>/^cache/.test(u)),w=(/--file[= ](\S+)/.exec(b??"")?.[1]??"~/.git-credentials").replace(/^~\//,e.who.home+"/"),y=r?"url":null;if(!r&&b)for(let u of J(e.vfs.tryGet(w)?.data??"")){let k=/^https?:\/\/([^:@]+):([^@]+)@([^/]+)/.exec(u);if(k&&k[3]===h&&(!n||n===k[1])){n=decodeURIComponent(k[1]),r=decodeURIComponent(k[2]),y="store";break}}if(!r&&p&&e.sh.credCache&&([n,r]=e.sh.credCache,y="cache"),!r){if(!e.c.term?.ask)throw m(`fatal: could not read Username for '${d}': No such device or address
`);n||(n=(await e.c.term.ask(`Username for '${d}': `)).trim()),r=(await e.c.term.ask(`Password for '${d.replace("//",`//${n}@`)}': `,{secret:!0})).trim(),y="ask"}let A=t.token(n,r);if(e.sh.note("git-auth",A?.error??(A?"token":"wrong")),!A||A.error)throw e.sh.credCache=null,y==="store"&&e.vfs.write(w,J(e.vfs.tryGet(w).data).filter(u=>!u.includes(r)).map(u=>u+`
`).join(""),e.who),m((A?.error==="password"?`remote: Support for password authentication was removed. Please use a personal access token instead.
remote: Open Settings, Developer settings, Personal access tokens on Boatyard to make one.
`:A?.error==="expired"?`remote: This token has expired.
`:`remote: Invalid username or token.
`)+`fatal: Authentication failed for '${l}/'
`);if(y==="ask"){if(b){let u=e.vfs.tryGet(w)?.data??"";e.vfs.write(w,u+`https://${n}:${r}@${h}
`,e.who,{mode:384}),e.sh.note("git-cred-stored",w)}p&&(e.sh.credCache=[n,r])}if(!c||!t.may(A,c,"read"))throw g();if(o==="write"&&!t.may(A,c,"write"))throw m(`remote: Permission to ${c.full}.git denied to ${A.login}.
fatal: unable to access '${l}/': The requested URL returned error: 403
`);return{R:c.git,url:s,hub:t,who:A,repo:c,via:"https"}}async function yt(e,t,a,n){let r=e.who.home,h=r+"/.ssh/known_hosts",i=e.vfs,s=J(i.tryGet(h)?.data??"").find(f=>f.split(" ")[0].split(",").includes(B)),o=Ze(xe);if(s&&!s.includes(xe))throw q(`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
The fingerprint for the ED25519 key sent by the remote host is
${o}.
Host key for ${B} has changed and you have requested strict checking.
Host key verification failed.
${n?"":Q}`,255);if(!s){e.err(`The authenticity of host '${B} (203.0.113.80)' can't be established.
ED25519 key fingerprint is ${o}.
This key is not known by any other names.
`);let f=(await e.c.term?.ask("Are you sure you want to continue connecting (yes/no/[fingerprint])? ")??"no").trim();if(!/^y(es)?$/.test(f)&&f!==o)throw q(`Host key verification failed.
${n?"":Q}`,n?255:128);i.tryGet(r+"/.ssh")||i.mkdir(r+"/.ssh",e.who,{mode:448}),i.write(h,`${B} ssh-ed25519 ${xe}
`,e.who,{append:!0,mode:384}),e.err(`Warning: Permanently added '${B}' (ED25519) to the list of known hosts.
`)}let c=(f="")=>q(`${f}${a}@${B}: Permission denied (publickey).
${n?"":Q}`,n?255:128);if(a!=="git")throw c();let d=[...(e.sh.agent??[]).map(f=>({k:f,agent:!0}))],l=/IdentityFile\s+(\S+)/i.exec(i.tryGet(r+"/.ssh/config")?.data??"")?.[1],m=/-i\s+(\S+)/.exec((e.repo??e.find())?.conf("core.sshcommand")??e.env.GIT_SSH_COMMAND??"")?.[1]??e.identity,g="";for(let f of[...new Set([m,l,"~/.ssh/id_ed25519","~/.ssh/id_rsa","~/.ssh/id_ecdsa"].filter(Boolean).map(b=>L(b.replace(/^~\//,r+"/"),e.cwd)))]){let b=i.tryGet(f),p=b&&Qe(b.data);if(!(!p||d.some(w=>w.k.blob===p.blob))){if(b.mode&63){g+=`@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions 0${(b.mode&511).toString(8)} for '${f}' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "${f}": bad permissions
`;continue}d.push({k:p,f})}}for(let{k:f,f:b,agent:p}of d){let w=t.key(f.blob);if(w){if(f.lock&&!p){let y=!1;for(let A=0;A<3&&!y;A++)y=btoa("salt"+(await e.c.term?.ask(`Enter passphrase for key '${b}': `,{secret:!0})??""))===f.lock;if(!y)continue}return e.sh.note("git-auth","key"),w}}throw e.sh.note("git-auth","no key"),c(g)}var qt=Ke.ssh,en=async e=>{let t=e.args.findIndex(i=>i.includes(B));if(t<0||!e.sh.hub)return qt(e);let a=new Te(e),n=e.args.indexOf("-i");n>=0&&(a.identity=e.args[n+1]);let[r,h]=e.args[t].includes("@")?e.args[t].split("@"):[e.who.name,e.args[t]];try{let i=await yt(a,e.sh.hub,r,!0);return a.sh.note("hub-ssh",i.login??i.deploy),e.err(`Hi ${i.login??i.repo+" (deploy key)"}! You've successfully authenticated, but Boatyard does not provide shell access.
`),1}catch(i){if(!(i instanceof Z))throw i;return e.err(i.raw??i.message+`
`),i.code}};function kt(e,t,a,n){let r=[],h=new Set,i=[],s=a.map(o=>[o,1]);for(;s.length;){let[o,c]=s.shift();if(h.has(o)||(h.add(o),t.has(o)&&!n))continue;let d=e.get(o);if(d)if(t.has(o)||r.push([o,d]),d.type==="commit"){let l=e.commit(o);if(s.push([l.tree,0]),n&&c>=n&&l.parents.length)i.push(o);else for(let m of l.parents)s.push([m,c+1])}else if(d.type==="tree")for(let l of e.tree(o))s.push([l.id,0]);else d.type==="tag"&&s.push([e.tag(o).object,c])}return{out:r,cut:i}}function V(e,t,a,n){let{out:r,cut:h}=kt(e,t,a,n);for(let[,i]of r)t.put(i.type,i.data);return h.length&&t.write("shallow",h.map(i=>i+`
`).join("")),{n:r.length,size:r.reduce((i,[,s])=>i+s.data.length,0)}}var vt=(e,t,a,n)=>{if(a||!e.tty||!t.n||n)return;let r=Math.max(1,Math.round(t.n*.7)),h=Math.floor(t.n/6);e.err(`remote: Enumerating objects: ${t.n}, done.
remote: Counting objects: 100% (${t.n}/${t.n}), done.
remote: Compressing objects: 100% (${r}/${r}), done.
remote: Total ${t.n} (delta ${h}), reused ${t.n} (delta ${h}), pack-reused 0
`)},Ye=e=>{let t=e.headRef();return t&&e.ref(t)?t:null};_.clone="clone [<options>] [--] <repo> [<dir>]";I.clone=async e=>{let[t,a]=T(e,"b branch=; o origin=; bare; mirror; depth=; single-branch; n no-checkout; q quiet; v verbose; progress; recurse-submodules=?; recursive; j jobs=; tags; l local; no-hardlinks; s shared; filter=; c config=*; shallow-submodules; template=; u upload-pack=");if(!a.length)throw new K(`fatal: You must specify a repository to clone.

`+ee("clone"));if(a.length>2)throw new K(`fatal: Too many arguments.

`+ee("clone"));e.repo=null,e.R0=e.cwd;let n=t.bare||t.mirror,r=a[0],h=!/^\w+:\/\//.test(r)&&(/^[./~]/.test(r)||!/:/.test(r)),i=a[1]??ze(r.replace(/\/+$/,"").replace(/\/\.git$/,"")).replace(/^.*:/,"").replace(/\.git$/,"")+(n?".git":""),s=L(i,e.cwd),o=e.vfs.tryGet(s);o&&(o.t!=="d"||o.c.size)&&x(`destination path '${i}' already exists and is not an empty directory.`);let c=h?L(r.replace(/^~\//,e.who.home+"/"),e.cwd):r;h&&!["","/.git",".git"].some(R=>e.vfs.tryGet(c+R)?.t==="d")&&x(`repository '${r}' does not exist`),t.quiet||e.err(`Cloning into ${n?"bare repository ":""}'${i}'...
`);let d=await re(e,h?r:c),l=d.R,m=ke({vfs:e.vfs,who:e.who},s,{bare:n,branch:"main"}),g=new oe({...e.opts(),gd:n?s:s+"/.git",wt:n?null:s});g.host=e.sh.host,e.repo=g,e.R0=null;let f=t.origin??"origin",b=l.refs("refs/heads/"),p=l.refs("refs/tags/"),w=t.branch?b.has(H(t.branch))?H(t.branch):p.has("refs/tags/"+t.branch)?"refs/tags/"+t.branch:null:Ye(l);if(t.branch&&!w)throw e.vfs.remove(s,e.who,{recursive:!0}),q(`fatal: Remote branch ${t.branch} not found in upstream ${f}
`,128);let y=t["single-branch"]??!!t.depth,A=t.depth&&!d.local?+t.depth:0;t.depth&&d.local&&e.err(`warning: --depth is ignored in local clones; use file:// instead.
`);let u=[...b].filter(([R])=>!y||R===w),k=t.tags===!1||y&&A?[]:[...p].filter(([,R])=>!y||l.isAnc(l.peel(R),l.ref(w))),$=V(l,g,[...u,...k].map(([,R])=>R).concat(w&&!b.has(w)?[l.ref(w)]:[]),A),v=d.local?c:r;g.setConf(`remote.${f}.url`,v),n||g.setConf(`remote.${f}.fetch`,y&&w?`+${w}:refs/remotes/${f}/${w.slice(11)}`:`+refs/heads/*:refs/remotes/${f}/*`),t.mirror&&(g.setConf(`remote.${f}.fetch`,"+refs/*:refs/*"),g.setConf(`remote.${f}.mirror`,"true"));let E=new Map;for(let[R,M]of[...u,...k,...t.mirror?[...l.refs()].filter(([O])=>!/^refs\/(heads|tags|remotes|stash)/.test(O)):[]]){let O=n||R.startsWith("refs/tags/")?R:`refs/remotes/${f}/${R.slice(11)}`,W=l.get(M)?.type==="tag"?{peel:l.peel(M)}:{};E.set(O,{id:M,...W})}if(E.size&&g.writePacked(E),!t.quiet){if(d.local)e.err(`done.
`);else if(vt(e,$,t.quiet),e.tty&&$.n){let R=Math.floor($.n/6);e.err(`Receiving objects: 100% (${$.n}/${$.n}), ${fe($.size)} | ${fe(Math.max($.size,1024)*3)}/s, done.
${R?`Resolving deltas: 100% (${R}/${R}), done.
`:""}`)}}$.n||e.err(`warning: You appear to have cloned an empty repository.
`),e.sh.note("git-clone",s),d.repo&&(d.hub.log(d.who?.login??"anonymous","git.clone",d.repo.full),d.hub.happen("clone",d.repo));let D=l.headRef();if(!w)return D&&g.write("HEAD",`ref: ${D}
`),!n&&D&&(g.setConf(`branch.${D.slice(11)}.remote`,f),g.setConf(`branch.${D.slice(11)}.merge`,D)),0;if(n)return g.write("HEAD",`ref: ${w}
`),0;if(b.has(w)){let R=w.slice(11);g.write(`refs/remotes/${f}/HEAD`,`ref: refs/remotes/${f}/${(D&&E.has(`refs/remotes/${f}/${D.slice(11)}`)?D:w).slice(11)}
`);let M=l.ref(w);g.write("HEAD",`ref: ${w}
`),g.setRef(w,M,`clone: from ${v}`),g.write("logs/HEAD",g.read("logs/"+w)),g.write(`logs/refs/remotes/${f}/HEAD`,g.read("logs/"+w)),ce(e,R,`refs/remotes/${f}/${R}`)}else g.setHead(l.peel(l.ref(w)),`clone: from ${v}`,G);return!t["no-checkout"]&&t.checkout!==!1&&z(g,new Map,S(g,g.head()),{force:!0}),await e.hook("post-checkout",[G,g.head(),"1"]),0};var Re=e=>e.conf(`branch.${e.branch()}.remote`)??(()=>{let t=j(e);return t.length===1?t[0]:"origin"})(),j=e=>[...new Set(e.confAll("local").filter(t=>/^remote\..+\.(url|fetch|pushurl)$/.test(t.k)).map(t=>t.k.slice(7,t.k.lastIndexOf("."))))].sort(P),U=(e,t,a)=>{let n=a&&e.conf(`remote.${t}.pushurl`)||e.conf(`remote.${t}.url`);if(!n)return null;for(let r of e.confAll()){let h=/^url\.(.+)\.(insteadof|pushinsteadof)$/.exec(r.k);if(h&&n.startsWith(r.v)&&(h[2]==="insteadof"||a))return h[1]+n.slice(r.v.length)}return n},Et=(e,t)=>e.confAll().filter(a=>a.k===`remote.${t.toLowerCase()===t,t}.fetch`).map(a=>a.v),Le=e=>e.replace(/\/+$/,"").replace(/\.git$/,"");async function pe(e,t,a,n={}){let r=e.R,h=j(r).includes(t),i=h?U(r,t):t;if(!h&&!/[/:]|^\./.test(t))throw q(`fatal: '${t}' does not appear to be a git repository
${Q}`,128);let s=await re(e,i),o=s.R,c=new Map([...o.refs("refs/heads/"),...o.refs("refs/tags/")]),d=[],l=[],m=h?Et(r,t):[],g=r.conf(`branch.${r.branch()}.merge`),f=r.conf(`branch.${r.branch()}.remote`)===t;if(a.length)for(let $ of a){let v=$.replace(/^\+/,""),E=$[0]==="+",[D,R]=v.split(":");if(D.includes("*")){for(let[W,C]of c){let he=X(v,W);he&&l.push([W,C,he,E])}continue}let M=["","refs/","refs/tags/","refs/heads/"].map(W=>W+D).find(W=>W==="HEAD"?o.head():c.has(W)||s.repo&&o.ref(W)&&W.startsWith("refs/"));if(!M)throw q(`fatal: couldn't find remote ref ${D}
`,128);let O=o.ref(M);if(d.push({id:O,ref:M,merge:!0}),R)l.push([M,O,R.startsWith("refs/")?R:(M.startsWith("refs/tags/")?"refs/tags/":"refs/heads/")+R,E]);else{for(let W of m){let C=X(W,M);C&&l.push([M,O,C,!0])}l.some(W=>W[0]===M)||l.push([M,O,null,!1])}}else{for(let[$,v]of c)for(let E of m){let D=X(E,$);D&&(l.push([$,v,D,E[0]==="+"]),d.push({id:v,ref:$,merge:f&&$===g}))}if(!h){let $=o.head();$&&(d.push({id:$,ref:"HEAD",merge:!0}),l.push(["HEAD",$,null]))}if(h&&d.length&&!d.some($=>$.merge)&&!f){let $=Ye(o),v=d.find(E=>E.ref===$)??d[0];v&&(v.merge=!g)}}let b=n.unshallow?0:+(n.depth??0);if((n.unshallow||r.exists("shallow")&&!b)&&n.unshallow){let $=J(r.read("shallow")??"");r.rm("shallow");let v=$.flatMap(E=>o.commit(E).parents);V(o,r,v)}let p=l.map($=>$[1]),w=V(o,r,p,b);if(n.tags!==!1)for(let[$,v]of c)$.startsWith("refs/tags/")&&(n.tags||r.has(o.peel(v)))&&!l.some(E=>E[2]===$)&&(V(o,r,[v]),l.push([$,v,$,!1]));vt(e,w,n.quiet,s.local),e.tty&&w.n&&!n.quiet&&!s.local&&e.err(`Unpacking objects: 100% (${w.n}/${w.n}), ${fe(w.size)} | ${fe(Math.max(1024,w.size))}/s, done.
`);let y=[],A=0,u=[];if(n.prune??(r.yes("fetch.prune")||r.yes(`remote.${t}.prune`)))for(let $ of m.length?m:[]){let[,v]=$.replace(/^\+/,"").split(":");if(!v?.includes("*"))continue;let E=v.split("*")[0];for(let D of r.refs(E).keys())!r.sym(D)&&![...c.keys()].some(R=>X($,R)===D)&&(y.push([" - [deleted]","(none)",r.shortRef(D),""]),u.push(D),n["dry-run"]||r.delRef(D))}let k=$=>$.startsWith("refs/heads/")?$.slice(11):$.startsWith("refs/tags/")?$.slice(10):$;if(!a.length){let $=d.find(v=>v.merge)?.ref;l.sort((v,E)=>(E[0]===$?1:0)-(v[0]===$?1:0))}for(let[$,v,E,D]of l){if(!E){y.push([` * ${$==="HEAD"||$.startsWith("refs/heads/")?"branch":$.startsWith("refs/tags/")?"tag":$}`.padEnd(3),$==="HEAD"?"HEAD":k($),"FETCH_HEAD",""]);continue}let R=r.ref(E);if(R===v){n.verbose&&y.push([" = [up to date]",k($),r.shortRef(E),""]);continue}if(E===r.headRef()&&!r.bare)throw q(`fatal: refusing to fetch into branch '${E}' checked out at '${r.wt}'
`,128);if(!R){y.push([` * [new ${$.startsWith("refs/tags/")?"tag":$.startsWith("refs/heads/")?"branch":"ref"}]`,k($),r.shortRef(E),""]),n["dry-run"]||r.setRef(E,v,`fetch${e.args0??""}: storing head`);continue}if(E.startsWith("refs/tags/")){if(!D&&!n.force){(n.tags===!0||a.length)&&(y.push([" ! [rejected]",k($),r.shortRef(E),"  (would clobber existing tag)"]),A=1);continue}y.push([" t [tag update]",k($),r.shortRef(E),""]),r.setRef(E,v);continue}let M=r.isAnc(R,v);if(!M&&!D&&!n.force){y.push([" ! [rejected]",k($),r.shortRef(E),"  (non-fast-forward)"]),A=1;continue}y.push([M?`   ${r.ab(R)}..${r.ab(v)}`:` + ${r.ab(R)}...${r.ab(v)}`,k($),r.shortRef(E),M?"":"  (forced update)"]),n["dry-run"]||r.setRef(E,v,`fetch${e.args0??""}: ${M?"fast-forward":"forced-update"}`)}if(y.length&&!n.quiet){let $=Math.max(10,...y.map(v=>v[1].length));e.err(`From ${Le((s.local&&!/^[./]/.test(i),i))}
`+y.map(v=>`${v[0].padEnd(20)} ${v[1].padEnd($)} -> ${v[2]}${v[3]}
`).join(""))}if(!n["dry-run"]){let $=[...d].sort((v,E)=>(E.merge?1:0)-(v.merge?1:0)).map(v=>`${v.id}	${v.merge?"":"not-for-merge"}	${v.ref==="HEAD"?"":`${v.ref.startsWith("refs/tags/")?"tag":v.ref.startsWith("refs/heads/")?"branch":""} '${k(v.ref)}' of `}${Le(i)}
`).join("");r.write("FETCH_HEAD",$)}return h&&r.sym(`refs/remotes/${t}/HEAD`),e.sh.note("git-fetch",t),A&&(e.code=1),Object.assign(d,{T:s,url:i})}_.fetch=`fetch [<options>] [<repository> [<refspec>...]]
fetch [<options>] <group>
fetch --multiple [<options>] [(<repository> | <group>)...]
fetch --all [<options>]`;var At="all; p prune; P prune-tags; t tags; n no-tags; depth=; unshallow; f force; q quiet; v verbose; dry-run; progress; j jobs=; set-upstream; multiple; a append; recurse-submodules=?; atomic; 4 ipv4; 6 ipv6";I.fetch=async e=>{let[t,a]=T(e,At),n=e.R;t["no-tags"]&&(t.tags=!1);let r=e.args.length?" "+e.args.join(" "):"";if(e.args0=r,t.all){for(let h of j(n))j(n).length>1&&e.out(`Fetching ${h}
`),await pe(e,h,[],t);return e.code??0}return!a.length&&!j(n).length?(n.conf(`branch.${n.branch()}.remote`)&&x(`No remote repository specified.  Please, specify either a URL or a
remote name from which new revisions should be fetched.`),0):(await pe(e,a[0]??Re(n),a.slice(1),t),e.code??0)};_.pull="pull [<options>] [<repository> [<refspec>...]]";I.pull=async e=>{let t=[...e.args],[a,n]=T(e,`${At}; r rebase=?; ff; ff-only; commit; squash; no-commit; no-rebase; e edit; stat; autostash; X strategy-option=*; s strategy=; allow-unrelated-histories; S gpg-sign=?; verify; no-verify; signoff; log`),r=e.need();if(e.args0=null,r.index().U.size)throw q(`error: Pulling is not possible because you have unmerged files.
`+(e.advice("resolveConflict")?`hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
`:"")+`fatal: Exiting because of an unresolved conflict.
`,128);if(r.exists("MERGE_HEAD"))throw q(`error: You have not concluded your merge (MERGE_HEAD exists).
hint: Please, commit your changes before merging.
fatal: Exiting because of unfinished merge.
`,128);let h=r.branch(),i=n[0]??Re(r);e.args0=null;let s=`pull${t.length?" "+t.join(" "):""}`,o=e.args;e.args=o;let c=a["no-rebase"]||a.rebase===!1?"merge":a.rebase?"rebase":r.conf(`branch.${h}.rebase`)??r.conf("pull.rebase"),d=c==="rebase"||/^(true|merges|m|interactive|i)$/.test(c??""),l=await pe(Object.assign(Object.create(e),{args0:null}),i,n.slice(1),{quiet:a.quiet,prune:a.prune,tags:a.tags}),m=l.filter(y=>y.merge);if(!m.length){let y=r.conf(`branch.${h}.merge`);if(h&&y&&!n.length)return e.err(`Your configuration specifies to merge with the ref '${y}'
from the remote, but no such ref was fetched.
`),1;let A=d?"rebase against":"merge with";return e.err(h?n.length&&!n[1]?`You asked to pull from the remote '${i}', but did not specify
a branch. Because this is not the default configured remote
for your current branch, you must specify a branch on the command line.
`:`There is no tracking information for the current branch.
Please specify which branch you want to ${A}.
See git-pull(1) for details.

    git pull <remote> <branch>

If you wish to set tracking information for this branch you can do so with:

    git branch --set-upstream-to=${j(r)[0]??"<remote>"}/<branch> ${h}

`:`You are not currently on a branch.
Please specify which branch you want to ${A}.
See git-pull(1) for details.

    git pull <remote> <branch>

`),1}let g=r.peel(m[0].id),f=r.head();e.sh.note("git-pull",d?"rebase":"merge");let b=Le(l.url),p=m[0].ref.replace(/^refs\/(heads|tags)\//,"");if(f&&!r.isAnc(g,f)&&!r.isAnc(f,g)&&c===void 0&&a.ff===void 0&&!a["ff-only"]&&r.conf("pull.ff")===void 0&&(e.err(`hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint: 
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint: 
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
`),e.sh.note("git-diverged"),x("Need to specify how to reconcile divergent branches.")),(a["ff-only"]||r.conf("pull.ff")==="only"&&!a.rebase&&a["no-rebase"]===void 0)&&f&&!r.isAnc(g,f)&&!r.isAnc(f,g)&&(e.hint("diverging",`Diverging branches can't be fast-forwarded, you need to either:

	git merge --no-ff

or:

	git rebase

Disable this message with "git config advice.diverging false"`),x("Not possible to fast-forward, aborting.")),d&&f){if(r.isAnc(g,f)){let y=ae(r);if((y.staged.length||y.work.length)&&!a.autostash&&!r.yes("rebase.autostash"))return e.err("error: cannot pull with rebase: "+(y.work.length?`You have unstaged changes.
`:`Your index contains uncommitted changes.
`)+`error: Please commit or stash them.
`),128}else{let y=ae(r);if((y.staged.length||y.work.length)&&!a.autostash&&!r.yes("rebase.autostash"))return e.err("error: cannot pull with rebase: "+(y.work.length?`You have unstaged changes.
${y.staged.length?`error: additionally, your index contains uncommitted changes.
`:""}`:`Your index contains uncommitted changes.
`)+`error: Please commit or stash them.
`),128}return r.isAnc(f,g)?Ae(e,[g],{"ff-only":!0,stat:!0},{names:[g],verb:s,title:""}):(e.name="rebase",e.args=[...a.autostash?["--autostash"]:[],g],I.rebase(e))}let w=`${m[0].ref.startsWith("refs/tags/")?"tag":"branch"} '${p}' of ${b}`;return Ae(e,[g],{...a,tags:void 0},{names:[g],verb:s,title:w})};_.push="push [<options>] [<repository> [<refspec>...]]";I.push=async e=>{let[t,a]=T(e,"u set-upstream; f force; force-with-lease=?; force-if-includes; d delete; tags; all; branches; mirror; n dry-run; q quiet; v verbose; porcelain; follow-tags; no-verify; verify; prune; atomic; o push-option=*; progress; signed=?; thin; receive-pack=; recurse-submodules=; 4 ipv4; 6 ipv6"),n=e.R,r=n.branch(),h=a[0]??n.conf(`branch.${r}.pushremote`)??n.conf("remote.pushdefault")??Re(n),i=j(n).includes(h)?U(n,h,!0):h;if(a[0]&&!j(n).includes(a[0])&&!/[/:]|^\./.test(a[0])&&!e.vfs.tryGet(L(a[0],e.cwd)))throw q(`fatal: '${a[0]}' does not appear to be a git repository
${Q}`,128);t.verbose&&e.err(`Pushing to ${i}
`),!a.length&&!j(n).length&&x(`No configured push destination.
Either specify the URL from the command-line or configure a remote repository using

    git remote add <name> <url>

and then push using the remote name

    git push <name>
`);let s=a.slice(1);if(t.delete&&!s.length&&x("--delete doesn't make sense without any refs"),!s.length&&!t.all&&!t.branches&&!t.tags&&!t.mirror){let u=n.conf("push.default")??"simple";r||x(`You are not currently on a branch.
To push the history leading to the current (detached HEAD)
state now, use

    git push `+h+` HEAD:<name-of-remote-branch>
`);let k=n.conf(`branch.${r}.merge`),$=n.conf(`branch.${r}.remote`);u==="current"||t["set-upstream"]&&!1?s=[r]:u==="matching"?s=[":"]:u==="nothing"?x(`You didn't specify any refspecs to push, and push.default is "nothing".`):!k||$!==h?$&&$!==h&&j(n).includes(h)?s=[r]:n.yes("push.autosetupremote")?(s=[r],t["set-upstream"]=!0):x(`The current branch ${r} has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream ${h} ${r}

To have this happen automatically for branches without a tracking
upstream, see 'push.autoSetupRemote' in 'git help config'.
`):k!==H(r)&&u==="simple"?x(`The upstream branch of your current branch does not match
the name of your current branch.  To push to the upstream branch
on the remote, use

    git push ${h} HEAD:${k.slice(11)}

To push to the branch of the same name on the remote, use

    git push ${h} HEAD

To choose either option permanently, see push.default in 'git help config'.
`):s=[`${r}:${k}`]}let o=await re(e,i,"write"),c=o.R,d=[],l=u=>q(`error: src refspec ${u} does not match any
error: failed to push some refs to '${i}'
`);s.includes("tag")&&(s=s.flatMap((u,k)=>u==="tag"?[]:s[k-1]==="tag"?["refs/tags/"+u]:[u]));for(let u of s){let k=u[0]==="+",$=k?u.slice(1):u;if($===":"){for(let[W,C]of n.refs("refs/heads/"))c.ref(W)&&d.push({src:W,id:C,dst:W,force:k});continue}let[v,E]=$.includes(":")?[$.slice(0,$.indexOf(":")),$.slice($.indexOf(":")+1)]:[$,void 0],D=(W,C)=>W.startsWith("refs/")?W:c.ref(H(W))?H(W):c.ref("refs/tags/"+W)?"refs/tags/"+W:(C?.startsWith("refs/tags/")?"refs/tags/":"refs/heads/")+W;if(t.delete&&(v="",E=$),v===""){d.push({src:"(delete)",id:G,dst:D(E),force:k,del:!0});continue}if(v.includes("*")){for(let[W,C]of n.refs()){let he=X(`${v}:${E??v}`,W);he&&d.push({src:W,id:C,dst:he,force:k})}continue}v==="HEAD"&&E===void 0&&(r||x("unable to push HEAD: You are not on a branch"),v=r);let R=n.dwim(v)[0],M=R?n.ref(R):n.rev(v);if(!M)throw l(v);let O=E!==void 0?D(E,R):R;E!==void 0&&!E.startsWith("refs/")&&!c.ref(O)&&!R&&x(`error: The destination you provided is not a full refname (i.e.,
starting with "refs/"). We tried to guess what you meant by:

- Looking for a ref that matches '${E}' on the remote side.
- Checking if the <src> being pushed ('${v}')
  is a ref in "refs/{heads,tags}/". If so we add a corresponding
  refs/{heads,tags}/ prefix on the remote side.

Neither worked, so we gave up. You must fully qualify the ref.
error: failed to push some refs to '${i}'`.replace(/^error: /,""),1,"error"),d.push({src:R??v,id:M,dst:O,force:k})}if(t.all||t.branches)for(let[u,k]of n.refs("refs/heads/"))d.push({src:u,id:k,dst:u});if(t.tags)for(let[u,k]of n.refs("refs/tags/"))d.push({src:u,id:k,dst:u});if(t.mirror){for(let[u,k]of n.refs())(!u.startsWith("refs/remotes/")||n.bare)&&d.push({src:u,id:k,dst:u,force:!0});for(let u of c.refs().keys())!n.ref(u)&&(!o.repo||!u.startsWith("refs/pull/"))&&d.push({src:"(delete)",id:G,dst:u,del:!0})}if(t["follow-tags"]||n.yes("push.followtags"))for(let[u,k]of n.refs("refs/tags/"))n.get(k).type==="tag"&&!c.ref(u)&&d.some($=>n.has($.id)&&n.isAnc(n.peel(k),n.peel($.id)))&&d.push({src:u,id:k,dst:u});let m=t["force-with-lease"],g=0;for(let u of d){if(u.old=c.ref(u.dst)??null,(t.mirror||t.force)&&(u.force=!0),u.del){u.old||(e.err(`error: unable to delete '${u.dst.replace(/^refs\/(heads|tags)\//,"")}': remote ref does not exist
`),u.skip=!0,g=1);continue}if(u.old===u.id){u.same=!0;continue}if(!u.old)continue;if(u.dst.startsWith("refs/tags/")){u.force||(u.bad="already exists");continue}let k=n.has(u.old);if(u.ff=k&&n.isAnc(u.old,n.peel(u.id)),m!==void 0){let $=typeof m=="string"?m.split(":"):[],v=X(`refs/heads/*:refs/remotes/${h}/*`,u.dst),E=$[1]!==void 0?n.rev($[1]):v&&n.ref(v);!u.ff&&E!==u.old?u.bad="stale info":u.force=!0}!u.ff&&!u.force&&!u.bad&&(u.bad=k?"non-fast-forward":"fetch first")}let f=d.filter(u=>!u.skip&&!u.same&&!u.bad);if(f.length&&t.verify!==!1&&!t["no-verify"]&&await e.hook("pre-push",[h,i],f.map(k=>`${k.src} ${k.id} ${k.dst} ${k.old??G}
`).join("")))throw e.sh.note("git-hook-stop","pre-push"),q(`error: failed to push some refs to '${i}'
`);(t["no-verify"]||t.verify===!1)&&e.sh.note("git-no-verify");let b=[],p=f.filter(u=>!u.del);if(f.length&&!t["dry-run"]){let u=kt(n,c,p.map($=>$.id)),k=u.out.length;if(e.tty&&!t.quiet&&p.length){if(k){let $=Math.max(1,Math.round(k*.6)),v=k+2;e.err(`Enumerating objects: ${v}, done.
Counting objects: 100% (${v}/${v}), done.
Delta compression using up to 2 threads
Compressing objects: 100% (${$}/${$}), done.
Writing objects: 100% (${k}/${k}), ${fe(u.out.reduce((E,[,D])=>E+D.data.length,0))} | ${fe(Math.max(1024,u.out.reduce((E,[,D])=>E+D.data.length,0)))}/s, done.
`)}e.err(`Total ${k} (delta ${Math.floor(k/8)}), reused 0 (delta 0), pack-reused 0
`)}if(o.repo){V(n,c,p.map(v=>v.id));let $=o.hub.check(o.repo,o.who,f,{force:t.force});for(let v of f)$.bad?.has(v.dst)&&(v.no=$.bad.get(v.dst));b.push(...$.say??[])}else{for(let $ of f)!c.bare&&$.dst===c.headRef()&&!/^(ignore|warn|updateinstead)$/i.test(c.conf("receive.denycurrentbranch")??"")&&($.no="branch is currently checked out",b.push(...`error: refusing to update checked out branch: ${$.dst}
error: By default, updating the current branch in a non-bare repository
is denied, because it will make the index and work tree inconsistent
with what you pushed, and will require 'git reset --hard' to match
the work tree to HEAD.

You can set the 'receive.denyCurrentBranch' configuration variable
to 'ignore' or 'warn' in the remote repository to allow pushing into
its current branch; however, this is not recommended unless you
arranged to update its work tree to match what you pushed in some
other way.

To squelch this message and still keep the default behaviour, set
'receive.denyCurrentBranch' configuration variable to 'refuse'.`.split(`
`)));if(f.some($=>!$.no)){if(V(n,c,p.map(E=>E.id)),c.yes("receive.denynonfastforwards"))for(let E of f)E.old&&!E.del&&!E.ff&&(E.no="non-fast-forward",b.push(`error: denying non-fast-forward ${E.dst} (you should pull first)`));if(c.yes("receive.denydeletes"))for(let E of f)E.del&&(E.no="deletion prohibited",b.push(`error: denying ref deletion for ${E.dst}`));let $=f.filter(E=>!E.no),v=$.map(E=>`${E.old??G} ${E.id} ${E.dst}
`).join("");if($.length&&await Be(e,c,"pre-receive",[],v,b))for(let E of $)E.no="pre-receive hook declined";for(let E of $)!E.no&&await Be(e,c,"update",[E.dst,E.old??G,E.id],"",b)&&(E.no="hook declined",b.push(`error: hook declined to update ${E.dst}`))}}for(let $ of f)$.no||($.del?c.delRef($.dst):c.setRef($.dst,$.id,"push"));if(o.repo){let $=o.hub.pushed(o.repo,o.who,f.filter(v=>!v.no),{opts:t["push-option"]});b.push(...$??[])}else{let $=f.filter(v=>!v.no);$.length&&await Be(e,c,"post-receive",[],$.map(v=>`${v.old??G} ${v.id} ${v.dst}
`).join(""),b)}}for(let u of b)e.err(`remote: ${u}
`);let w=u=>u.replace(/^refs\/(heads|tags|remotes)\//,""),y=[],A=[];for(let u of d){if(u.skip)continue;let k=u.del?"":w(u.src),$=w(u.dst);if(u.same){t.verbose&&y.push(` = [up to date]      ${k} -> ${$}`);continue}if(u.bad||u.no){A.push(u),y.push(u.del?` ! ${"[remote rejected]".padEnd(17)} ${$} (${u.no})`:` ! ${(u.no?"[remote rejected]":"[rejected]").padEnd(17)} ${k} -> ${$} (${u.no??u.bad})`);continue}if(u.del?y.push(` - [deleted]         ${$}`):u.old?y.push(`${u.ff?"   ":" + "}${`${n.ab(u.old)}${u.ff?"..":"..."}${n.ab(u.id)}`.padEnd(17)} ${k} -> ${$}${u.ff?"":" (forced update)"}`):y.push(` * ${`[new ${u.dst.startsWith("refs/tags/")?"tag":u.dst.startsWith("refs/heads/")?"branch":"reference"}]`.padEnd(17)} ${k} -> ${$}`),!t["dry-run"]){let v=j(n).includes(h)&&Et(n,h).map(E=>X(E,u.dst)).find(Boolean);v&&u.dst.startsWith("refs/heads/")&&(u.del?n.delRef(v):(V(c,n,[u.id]),n.setRef(v,u.id,"update by push")))}!u.ff&&u.old&&!u.del&&e.sh.note("git-push-forced",w(u.dst))}y.length&&(!t.quiet||A.length)&&e.err(`To ${i.replace(/\/\/[^@/]+@/,"//")}
${y.join(`
`)}
`);for(let u of f)!u.no&&!t["dry-run"]&&e.sh.note("git-push",w(u.dst));if(!y.length&&!g&&e.err(`Everything up-to-date
`),t["set-upstream"]&&!t["dry-run"])for(let u of d)!u.bad&&!u.no&&!u.del&&u.src.startsWith("refs/heads/")&&j(n).includes(h)&&e.out(ce(e,w(u.src),`refs/remotes/${h}/${w(u.dst)}`));if(A.length||g){e.err(`error: failed to push some refs to '${i}'
`);let u=A.map(k=>k.bad);return e.sh.note("git-push-rejected",A[0]?.no??A[0]?.bad??"missing"),u.includes("fetch first")?e.hint("pushFetchFirst",`Updates were rejected because the remote contains work that you do not
have locally. This is usually caused by another repository pushing to
the same ref. If you want to integrate the remote changes, use
'git pull' before pushing again.
See the 'Note about fast-forwards' in 'git push --help' for details.`):u.includes("non-fast-forward")?e.hint("pushNonFFCurrent",A.some(k=>k.dst===H(r))?`Updates were rejected because the tip of your current branch is behind
its remote counterpart. If you want to integrate the remote changes,
use 'git pull' before pushing again.
See the 'Note about fast-forwards' in 'git push --help' for details.`:`Updates were rejected because a pushed branch tip is behind its remote
counterpart. If you want to integrate the remote changes, use 'git pull'
before pushing again.
See the 'Note about fast-forwards' in 'git push --help' for details.`):u.includes("already exists")&&e.hint("pushAlreadyExists","Updates were rejected because the tag already exists in the remote."),1}return 0};async function Be(e,t,a,n,r,h){let i=`${t.cd}/hooks/${a}`,s=e.vfs.tryGet(i);if(!s||s.t!=="f"||!(s.mode&73))return 0;let o="",c=e.sh.cwd;e.sh.cwd=t.gd;try{let d=l=>{o+=l};return await e.sh.script(s.data,`hooks/${a}`,n,{...e.c.io,out:d,err:d,tty:!1,sub:!0,in:r},i)}finally{e.sh.cwd=c,h.push(...J(o))}}_.remote=`remote [-v | --verbose]
remote add [-t <branch>] [-m <master>] [-f] [--tags | --no-tags] [--mirror=<fetch|push>] <name> <url>
remote rename [--[no-]progress] <old> <new>
remote remove <name>
remote set-head <name> (-a | --auto | -d | --delete | <branch>)
remote [-v | --verbose] show [-n] <name>
remote prune [-n | --dry-run] <name>
remote [-v | --verbose] update [-p | --prune] [(<group> | <remote>)...]
remote set-branches [--add] <name> <branch>...
remote get-url [--push] [--all] <name>
remote set-url [--push] <name> <newurl> [<oldurl>]
remote set-url --add <name> <newurl>
remote set-url --delete <name> <url>`;I.remote=async e=>{let t=e.R,a=/^(-v|--verbose)$/.test(e.args[0]??"");a&&e.args.shift();let n=e.args.shift(),r=s=>x(`No such remote '${s}'`,2,"error"),h=s=>j(t).includes(s);if(!n){for(let s of j(t))a?e.out(`${s}	${U(t,s)} (fetch)
${s}	${U(t,s,!0)} (push)
`):e.out(s+`
`);return e.sh.note("git-remote","list"),0}if(n==="add"){let[s,o]=T(e,"f fetch; t track=*; m master=; tags; mirror=?");if(o.length!==2)throw new K(ee("remote").split(`
`).filter(c=>/add/.test(c)).join(`
`).replace(/^ *or:/,"usage:")+`
`);return(!/^[\w][\w./-]*$/.test(o[0])||o[0].endsWith(".lock"))&&x(`'${o[0]}' is not a valid remote name`),h(o[0])&&x(`remote ${o[0]} already exists.`,3,"error"),t.setConf(`remote.${o[0]}.url`,o[1]),s.track?s.track.forEach(c=>t.setConf(`remote.${o[0]}.fetch`,`+refs/heads/${c}:refs/remotes/${o[0]}/${c}`,{add:!0})):t.setConf(`remote.${o[0]}.fetch`,`+refs/heads/*:refs/remotes/${o[0]}/*`),e.sh.note("git-remote","add"),s.fetch&&(e.out(`Updating ${o[0]}
`),await pe(e,o[0],[],{})),0}let i=s=>{let c=e.vfs.tryGet(t.cd+"/config").data.split(`
`),d=[],l=!1;for(let m of c)/^\s*\[/.test(m)&&(l=m.trim()===`[remote "${s}"]`),l||d.push(m);e.vfs.write(t.cd+"/config",d.join(`
`),e.who)};if(n==="remove"||n==="rm"){let s=e.args[0];if(!s)throw new K(`usage: git remote remove <name>
`);h(s)||x(`No such remote: '${s}'`,2,"error"),i(s);for(let o of t.confAll("local")){let c=/^branch\.(.+)\.remote$/.exec(o.k);c&&o.v===s&&(t.setConf(`branch.${c[1]}.remote`,null),t.setConf(`branch.${c[1]}.merge`,null))}for(let o of[...t.refs(`refs/remotes/${s}/`).keys()])t.delRef(o);return t.rm(`refs/remotes/${s}`),e.sh.note("git-remote","remove"),0}if(n==="rename"){let[s,o]=e.args.filter(l=>l[0]!=="-");if(!o)throw new K(`usage: git remote rename [--[no-]progress] <old> <new>
`);h(s)||r(s),h(o)&&x(`remote ${o} already exists.`,3,"error");let c=e.vfs.tryGet(t.cd+"/config");e.vfs.write(t.cd+"/config",c.data.replace(`[remote "${s}"]`,`[remote "${o}"]`).split(`refs/remotes/${s}/`).join(`refs/remotes/${o}/`).replace(new RegExp(`^(\\s*remote\\s*=\\s*)${s}$`,"gm"),`$1${o}`),e.who);let d=t.sym(`refs/remotes/${s}/HEAD`);d&&t.rm(`refs/remotes/${s}/HEAD`);for(let[l,m]of[...t.refs(`refs/remotes/${s}/`)])t.delRef(l),t.setRef(l.replace(`/${s}/`,`/${o}/`),m,`remote: renamed ${l} to ${l.replace(`/${s}/`,`/${o}/`)}`);return d&&t.write(`refs/remotes/${o}/HEAD`,`ref: ${d.replace(`/${s}/`,`/${o}/`)}
`),0}if(n==="get-url"){let[s,o]=T(e,"push; all");return h(o[0])||r(o[0]),e.out(U(t,o[0],s.push)+`
`),0}if(n==="set-url"){let[s,o]=T(e,"push; add; delete");if(o.length<2)throw new K(`usage: git remote set-url [--push] <name> <newurl> [<oldurl>]
   or: git remote set-url --add <name> <newurl>
   or: git remote set-url --delete <name> <url>
`);return h(o[0])||r(o[0]),t.setConf(`remote.${o[0]}.${s.push?"pushurl":"url"}`,o[1],{add:!!s.add}),e.sh.note("git-remote","set-url"),0}if(n==="prune"){let[s,o]=T(e,"n dry-run");for(let c of o){h(c)||r(c);let{R:d}=await re(e,U(t,c)),l=[...t.refs(`refs/remotes/${c}/`).keys()].filter(m=>!t.sym(m)&&!d.ref("refs/heads/"+m.slice(14+c.length)));if(l.length){e.out(`Pruning ${c}
URL: ${U(t,c)}
`);for(let m of l)s["dry-run"]||t.delRef(m),e.out(` * [${s["dry-run"]?"would prune":"pruned"}] ${t.shortRef(m)}
`)}}return e.sh.note("git-remote","prune"),0}if(n==="update"){let[s]=T(e,"p prune");for(let o of j(t))j(t).length>1&&e.out(`Fetching ${o}
`),await pe(e,o,[],s);return 0}if(n==="set-head"){let[s,o]=T(e,"a auto; d delete");if(s.delete)return t.rm(`refs/remotes/${o[0]}/HEAD`),0;let c=o[1];if(s.auto){let{R:d}=await re(e,U(t,o[0]));c=d.headRef().slice(11),e.out(`${o[0]}/HEAD set to ${c}
`)}return t.ref(`refs/remotes/${o[0]}/${c}`)||x(`Not a valid ref: refs/remotes/${o[0]}/${c}`,1,"error"),t.write(`refs/remotes/${o[0]}/HEAD`,`ref: refs/remotes/${o[0]}/${c}
`),0}if(n==="set-branches"){let[s,o]=T(e,"add");return h(o[0])||r(o[0]),s.add||t.setConf(`remote.${o[0]}.fetch`,null,{all:!0}),o.slice(1).forEach(c=>t.setConf(`remote.${o[0]}.fetch`,`+refs/heads/${c}:refs/remotes/${o[0]}/${c}`,{add:!0})),0}if(n==="show"){let[s,o]=T(e,"n");if(!o.length){for(let c of j(t))e.out(c+`
`);return 0}for(let c of o){let{R:d}=await re(e,h(c)?U(t,c):c),l=Ye(d)?.slice(11);e.out(`* remote ${c}
  Fetch URL: ${U(t,c)}
  Push  URL: ${U(t,c,!0)}
  HEAD branch: ${l??"(unknown)"}
`);let m=new Map;for(let y of d.refs("refs/heads/").keys())m.set(y.slice(11),t.ref(`refs/remotes/${c}/${y.slice(11)}`)?"tracked":`new (next fetch will store in remotes/${c})`);for(let y of t.refs(`refs/remotes/${c}/`).keys()){let A=y.slice(14+c.length);A!=="HEAD"&&!m.has(A)&&m.set(`refs/remotes/${c}/${A}`,"stale (use 'git remote prune' to remove)")}let g=Math.max(0,...[...m.keys()].map(y=>y.length));m.size&&e.out(`  Remote branch${m.size>1?"es":""}:
${[...m].sort((y,A)=>P(y[0],A[0])).map(([y,A])=>`    ${y.padEnd(g)} ${A}
`).join("")}`);let f=t.confAll("local").map(y=>/^branch\.(.+)\.remote$/.exec(y.k)).filter(Boolean).map(y=>y[1]).filter(y=>t.conf(`branch.${y}.remote`)===c&&t.conf(`branch.${y}.merge`)),b=Math.max(0,...f.map(y=>y.length));f.length&&e.out(`  Local branch${f.length>1?"es":""} configured for 'git pull':
${f.map(y=>`    ${y.padEnd(b)} ${t.conf(`branch.${y}.rebase`)==="true"?"rebases onto":"merges with"} remote ${t.conf(`branch.${y}.merge`).slice(11)}
`).join("")}`);let p=[...t.refs("refs/heads/")].filter(([y])=>d.ref(y)),w=Math.max(0,...p.map(([y])=>y.length-11));p.length&&e.out(`  Local ref${p.length>1?"s":""} configured for 'git push':
${p.map(([y,A])=>{let u=d.ref(y),k=u===A?"up to date":t.has(u)&&t.isAnc(u,A)?"fast-forwardable":"local out of date";return`    ${y.slice(11).padEnd(w)} pushes to ${y.slice(11).padEnd(w)} (${k})
`}).join("")}`)}return e.sh.note("git-remote","show"),0}return e.err(`error: unknown subcommand: \`${n}'
${ee("remote")}`),129};_["ls-remote"]=`ls-remote [--branches] [--tags] [--refs] [--upload-pack=<exec>]
              [-q | --quiet] [--exit-code] [--get-url] [--sort=<key>]
              [--symref] [<repository> [<patterns>...]]`;I["ls-remote"]=async e=>{let[t,a]=T(e,"h heads; b branches; t tags; refs; q quiet; exit-code; get-url; sort=; symref");e.repo??=e.find();let n=e.repo,r=a[0]??(n?Re(n):x("No remote configured to list refs from.")),h=n&&j(n).includes(r)?U(n,r):r;if(t["get-url"])return e.out(h+`
`),0;let{R:i}=await re(e,h);!a[0]&&!t.quiet&&e.err(`From ${h}
`);let s=t.heads||t.branches||t.tags,o=0,c=a.slice(1),d=l=>!c.length||c.some(m=>ue("*/"+m,!1).test("/"+l));!s&&!t.refs&&i.head()&&d("HEAD")&&(t.symref&&i.headRef()&&e.out(`ref: ${i.headRef()}	HEAD
`),e.out(`${i.head()}	HEAD
`),o++);for(let[l,m]of i.refs())s&&!((t.heads||t.branches)&&l.startsWith("refs/heads/"))&&!(t.tags&&l.startsWith("refs/tags/"))||d(l)&&(o++,e.out(`${m}	${l}
`),!t.refs&&i.get(m)?.type==="tag"&&e.out(`${i.peel(m)}	${l}^{}
`));return e.sh.note("git-ls-remote"),!o&&t["exit-code"]?2:0};var xt={learner:["Learner","learner@harbourline.lab"],mary:["Mary Oakley","mary@harbourline.lab"],paige:["Paige Riley","paige@harbourline.lab"],martin:["Martin Olson","martin@harbourline.lab"],lily:["Lily Bright","lily@harbourline.lab"],ops:["Harbourline Ops","ops@harbourline.lab"],dana:["Dana Whitlock","dana@whitlock.example"]},Fe=e=>{if(!e)return xt.mary;if(Array.isArray(e))return e;let t=/^(.*?)\s*<(.+)>$/.exec(e);return t?[t[1],t[2]]:xt[e]??[e,e+"@harbourline.lab"]},Gt=e=>"AAAAC3NzaC1lZDI1NTE5AAAAI"+He(le("key"+e)+le("more"+e)).replace(/[+/=]/g,"x").slice(0,43),Rt=e=>t=>{let a=Gt(e);return`-----BEGIN SSH SIGNATURE-----
${He("SSHSIG\0\0\0"+JSON.stringify({n:"git",h:"sha512",k:a,s:le("sshsig"+a+le(t))}).padEnd(260)).match(/.{1,70}/g).join(`
`)}
-----END SSH SIGNATURE-----`},It=(e,t)=>{let a=e.users[t];return a?{...a,name:t,group:a.group??a.groups[0],groups:a.groups}:null};function Ot(e,t,a){let n=e.seedT??a-2592e6,r=o=>(n=typeof o.days=="number"?a-o.days*864e5:n+3*36e5,Math.floor(n/1e3)),h=(o,c,d)=>{let[l,m]=Fe(o),[g,f]=Fe(d??o);e.env={GIT_AUTHOR_NAME:l,GIT_AUTHOR_EMAIL:m,GIT_COMMITTER_NAME:g,GIT_COMMITTER_EMAIL:f,GIT_AUTHOR_DATE:`${c} +0000`,GIT_COMMITTER_DATE:`${c} +0000`}},i=(o,c)=>{let d=m=>o.has(m)?e.blob(o.get(m).id):"",l=(m,g,f)=>o.set(m,{mode:f??o.get(m)?.mode??"100644",id:e.put("blob",g)});for(let[m,g]of Object.entries(c.mv??{}))o.set(g,o.get(m)),o.delete(m);for(let[m,g]of Object.entries(c.f??{}))g===null?o.delete(m):typeof g=="object"?l(m,g.b64?atob(g.b64):Y(g.data??""),g.mode):l(m,Y(String(g)));for(let[m,g]of Object.entries(c.a??{}))l(m,d(m)+Y(g));for(let[m,g]of Object.entries(c.r??{}))for(let[f,b]of Array.isArray(g[0])?g:[g]){let p=d(m);if(!p.includes(Y(f)))throw new Error(`seed: "${f}" is not in ${m}`);l(m,p.split(Y(f)).join(Y(b)))}return o},s=(o,c,d,l,m)=>{h(d.by,l,d.co);let g=d.c.endsWith(`
`)?d.c:d.c+`
`,f=e.makeCommit({tree:e.putTree(o),parents:c,author:e.me("author"),committer:e.me("committer"),msg:g,sign:d.sign?Rt(typeof d.sign=="string"?d.sign:d.by):null});return e.setRef("HEAD",f,m??`commit${c.length?"":" (initial)"}: ${de(g)}`),f};for(let o of t??[]){let c=e.head();if(o.c!==void 0)s(i(new Map(S(e,c)),o),c?[c]:[],o,r(o));else if(o.b){h(o.by,Math.floor(n/1e3));let d=o.at?e.needCommit(o.at):c,l=e.branch();e.setRef(H(o.b),d,`branch: Created from ${o.at??"HEAD"}`),e.setHead(H(o.b),`checkout: moving from ${l} to ${o.b}`,c)}else if(o.sw){if(h(o.by,Math.floor(n/1e3)),!e.ref(H(o.sw)))throw new Error("seed: no branch "+o.sw);e.setHead(H(o.sw),`checkout: moving from ${e.branch()} to ${o.sw}`,c)}else if(o.m){let d=e.needCommit(o.m),l=ie(e,me(e,c,d).tree,e.commit(c).tree,e.commit(d).tree,{names:["HEAD",o.m]});if(!l.clean&&!o.f)throw new Error("seed: conflict in "+o.m);let m=e.shortRef(e.dwim(o.m)[0]??o.m);s(i(new Map(l.files),o),[c,d],{by:o.by,co:o.co,sign:o.sign,c:o.msg??`Merge branch '${m}'`},r(o),`merge ${m}: Merge made by the 'ort' strategy.`)}else if(o.ff)h(o.by,Math.floor(n/1e3)),e.setRef("HEAD",e.needCommit(o.ff),`merge ${o.ff}: Fast-forward`);else if(o.del)e.delRef(H(o.del));else if(o.reset)h(o.by,Math.floor(n/1e3)),e.setRef("HEAD",e.needCommit(o.reset),`reset: moving to ${o.reset}`);else if(o.t){let d=o.at?e.need(o.at):c;if(!o.msg){e.setRef("refs/tags/"+o.t,d);continue}h(o.by,r(o));let l=e.me("committer"),m=`object ${d}
type ${e.get(d).type}
tag ${o.t}
tagger ${Y(`${l.name} <${l.email}> ${l.t} +0000`)}

${Y(o.msg)}
`;o.sign&&(m+=Rt(typeof o.sign=="string"?o.sign:o.by)(m)+`
`),e.setRef("refs/tags/"+o.t,e.put("tag",m))}else if(o.gen){let[d,l]=o.days;for(let m=0;m<o.gen;m++){let g=new Map(S(e,e.head())),b={c:(o.msgs??["Update notes"])[m%(o.msgs?.length??1)].replace("#",m+1),by:(o.by?[].concat(o.by):["mary"])[m%(o.by?[].concat(o.by).length:1)],a:{[o.file]:(o.line??"Entry #").replace(/#/g,m+1)+`
`},days:d+(l-d)*m/Math.max(1,o.gen-1)};s(i(g,b),[e.head()].filter(Boolean),b,r(b))}}else throw new Error("seed: unknown step "+JSON.stringify(o))}return e.seedT=n,e}function hn(e,t,a){let n=It(e,t.owner??e.user??"learner"),r=e.vfs,h=t.path,i=Ve;r.tryGet(h)||r.put(h,{type:"d",owner:n.name,group:n.group}),ke({vfs:r,who:n},h,{bare:t.bare,branch:t.branch??"main"});let s=new oe({vfs:r,who:n,now:e.now,gd:t.bare?h:h+"/.git",wt:t.bare?null:h,env:{},home:n.home}),o=(l,m)=>s.setConf(l,m),c=null;if(t.clone){let l=t.clone.startsWith("/")?new oe({vfs:r,who:n,now:e.now,gd:r.tryGet(t.clone+"/HEAD")?t.clone:t.clone+"/.git",env:{}}):a.find(t.clone.replace(/^hub:/,"")).git,m=t.url??(t.clone.startsWith("/")?t.clone:`https://boatyard.example/${t.clone.replace(/^hub:/,"")}.git`),g=t.origin??"origin";V(l,s,[...l.refs("refs/heads/").values(),...l.refs("refs/tags/").values()]),o(`remote.${g}.url`,m),o(`remote.${g}.fetch`,`+refs/heads/*:refs/remotes/${g}/*`);let f=new Map;for(let[p,w]of l.refs("refs/heads/"))f.set(p.replace("refs/heads/",`refs/remotes/${g}/`),{id:w});for(let[p,w]of l.refs("refs/tags/"))f.set(p,{id:w,...l.get(w).type==="tag"?{peel:l.peel(w)}:{}});f.size&&s.writePacked(f);let b=l.headRef();if(c=b,s.write("HEAD",`ref: ${b}
`),l.ref(b)){let p=Math.floor((i-(t.days??2)*864e5)/1e3),w=Fe(t.owner??"learner");s.env={GIT_COMMITTER_NAME:w[0],GIT_COMMITTER_EMAIL:w[1],GIT_COMMITTER_DATE:`${p} +0000`},s.write(`refs/remotes/${g}/HEAD`,`ref: refs/remotes/${g}/${b.slice(11)}
`),s.setRef(b,l.ref(b),`clone: from ${m}`),s.write("logs/HEAD",s.read("logs/"+b)),o(`branch.${b.slice(11)}.remote`,g),o(`branch.${b.slice(11)}.merge`,b)}}Ot(s,t.steps,i),s.env={},t.noreflog&&s.rm("logs");for(let[l,m]of Object.entries(t.config??{}))o(l,String(m));if(t.bare)return s;s.head()&&z(s,new Map,S(s,s.head()),{force:!0});let d=(l,m)=>{let g=`${h}/${l}`;if(m===null){r.remove(g,n,{recursive:!0});return}r.mkdir(g.slice(0,g.lastIndexOf("/")),n,{parents:!0});let f=typeof m=="object"?m:{data:String(m)};r.write(g,f.b64?atob(f.b64):f.data,n,{bin:!!f.b64}),f.mode&&r.chmod(g,parseInt(f.mode,8),n)};if(t.stage){for(let[m,g]of Object.entries(t.stage))d(m,g);let l=s.index();for(let[m,g]of Object.entries(t.stage))g===null?l.E.delete(m):et(s,l,m,be(s,m));s.saveIndex(l)}for(let[l,m]of Object.entries(t.work??{}))d(l,m);for(let[l,m]of Object.entries(t.hooks??{}))r.write(`${s.cd}/hooks/${l}`,m,n),r.chmod(`${s.cd}/hooks/${l}`,493,n);return s}export{S as a,H as b,Ie as c,Oe as d,Ee as e,gt as f,Pe as g,ht as h,Ct as i,St as j,dt as k,ut as l,mt as m,B as n,Xt as o,en as p,V as q,Fe as r,Gt as s,Rt as t,It as u,Ot as v,hn as w};
