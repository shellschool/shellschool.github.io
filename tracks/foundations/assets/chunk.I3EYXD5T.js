import{D as re,G as z,H as xe,I as Re,J as Ae,Q as q,S as De,T as D,U as G,V as oe,aa as L,ba as se,ca as We,e as J,ea as He,h as ye,ha as ae,ia as ie,j as ee,k as O,ka as qe,l as ke,m as W,ma as Me,n as P,o as F,p as C,q as T,s as te,t as Ee,u as I,w as Y,x as ne,y as ve}from"./chunk.NELBW4HS.js";import{a as U,b as g,c as S,e as H,f as $e,o as X,q as Z}from"./chunk.VVEET3PL.js";import{h as V}from"./chunk.SKSJMR27.js";var v=(e,t)=>t?e.files(e.commit(t).tree):new Map,y=e=>"refs/heads/"+e,ue=e=>{let t=e.R,n=[{path:t.cd.replace(/\/\.git$/,""),gd:t.cd}];for(let[s,i]of e.vfs.tryGet(t.cd+"/worktrees")?.c??[]){let a=i.c?.get("gitdir")?.data;a&&n.push({path:a.trim().replace(/\/\.git$/,""),gd:`${t.cd}/worktrees/${s}`,name:s})}let r=/^\s*bare\s*=\s*true/m.test(e.vfs.tryGet(t.cd+"/config")?.data??"");return n.map(s=>{let i=e.vfs.tryGet(s.gd+"/HEAD")?.data.trim()??"";return{...s,bare:r&&s.gd===t.cd,branch:i.startsWith("ref: refs/heads/")?i.slice(16):null,head:i.startsWith("ref: ")?t.ref(i.slice(5)):i}})},me=(e,t,n=!0)=>ue(e).find(r=>!r.bare&&r.branch===t&&(n||r.gd!==e.R.gd)),x=(e,t=1)=>{let n=new U("",t);return n.raw=e,n},Pe=e=>`Note: switching to '${e}'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by switching back to a branch.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -c with the switch command. Example:

  git switch -c <new-branch-name>

Or undo this operation with:

  git switch -

Turn off this advice by setting config variable advice.detachedHead to false

`;function Se(e,t){let n=e.R,r=n.head();if(n.branch()||!r)return;let s=[...n.refs()].filter(([o])=>!/^refs\/(stash|bisect)/.test(o)).map(([,o])=>n.peel(o)).filter(Boolean),i=n.walk([r],{not:[...s,t].filter(Boolean)}),a=i.length;if(!a){r!==t&&e.err(`Previous HEAD position was ${e.one(r)}
`);return}e.err(`Warning: you are leaving ${a} commit${a>1?"s":""} behind, not connected to
any of your branches:

${i.slice(0,4).map(o=>`  ${e.one(o.id)}
`).join("")}${a>4?` ... and ${a-4} more.
`:""}
${e.advice("detachedHead")?`If you want to keep ${a>1?"them":"it"} by creating a new branch, this may be a good time
to do so with:

 git branch <new-branch-name> ${n.ab(r)}

`:""}`),e.sh.note("git-left-behind",r)}function de(e,t){let n=te(e.R,{renames:!1,head:t}),r=new Map;for(let s of n.staged)r.set(s.p,s.st);for(let s of n.work)r.set(s.p,r.get(s.p)==="A"?"A":s.st);e.out([...r].sort((s,i)=>H(s[0],i[0])).map(([s,i])=>`${i}	${s}
`).join(""))}async function Q(e,{id:t,branch:n,name:r,make:s,reset:i,force:a,quiet:o,detach:f}){let u=e.R,l=u.head(),d=u.branch()??l??"",b=u.index();if(b.U.size&&!a)throw x([...b.U.keys()].sort(H).map(k=>`${k}: needs merge
`).join("")+`error: you need to resolve your current index first
`);t&&I(u,v(u,l),v(u,t),{force:a}),!o&&!a&&t&&de(e,t),n?(t&&Se(e,t),(s||i)&&t&&u.setRef(y(n),t,`branch: ${u.ref(y(n))?"Reset to":"Created from"} ${r}`),u.setHead(y(n),`checkout: moving from ${d} to ${n}`,l)):(u.branch()?!o&&!f&&e.advice("detachedHead")&&e.err(Pe(r)):Se(e,t),u.setHead(t,`checkout: moving from ${d} to ${r}`,l),o||e.err(`HEAD is now at ${e.one(t)}
`)),e.sh.note("git-switch",n??"detached"),await e.hook("post-checkout",[l??S,t??S,"1"])}function ce(e,t,n){let r=e.R,s=/^refs\/remotes\/([^/]+)\/(.+)$/.exec(n);return r.setConf(`branch.${t}.remote`,s?s[1]:"."),r.setConf(`branch.${t}.merge`,s?y(s[2]):n),s&&r.yes("branch.autosetuprebase")&&r.setConf(`branch.${t}.rebase`,"true"),`branch '${t}' set up to track '${r.shortRef(n)}'.
`}var le=(e,t)=>{let n=[...e.refs("refs/remotes/").keys()].filter(r=>r.split("/").slice(3).join("/")===t&&t!=="HEAD");return n.length===1?n[0]:null};function fe(e){let t=e.R,n=[["MERGE_HEAD","merging","merge"],["rebase-merge","rebasing","rebase"],["CHERRY_PICK_HEAD","cherry-picking","cherry-pick"],["REVERT_HEAD","reverting","revert"]].find(([r])=>t.exists(r));n&&g(`cannot switch branch while ${n[1]}
Consider "git ${n[2]} --quit" or "git worktree add".`)}async function Ue(e,t,n){let r=e.R,s=me(e,t,!1);s&&!n["ignore-other-worktrees"]&&g(`'${t}' is already used by worktree at '${s.path}'`),r.branch()===t&&!n.force?(de(e),n.quiet||e.err(`Already on '${t}'
`)):(await Q(e,{id:r.ref(y(t)),branch:t,force:n.force,quiet:n.quiet}),n.quiet||e.err(`Switched to branch '${t}'
`)),n.quiet||e.out(se(e,t))}async function M(e,t,n,r,s){let i=e.R;if(L(t)&&g(`'${t}' is not a valid branch name`),i.ref(y(t))&&!s&&g(`a branch named '${t}' already exists`),!i.head()&&!n)return i.setHead(y(t)),e.err(`Switched to a new branch '${t}'
`),e.sh.note("git-switch",t),0;let a=i.rev(n??"HEAD",{cwd:e.cwd});a||g(r.sw?`invalid reference: ${n}`:`'${n}' is not a commit and a branch '${t}' cannot be created from it`);let o=i.peel(a)??g(`Cannot switch branch to a non-commit '${n}'`),f=!!i.ref(y(t));await Q(e,{id:o,branch:t,name:n??"HEAD",make:!0,force:r.force,quiet:r.quiet});let u=n&&i.dwim(n)[0];return r.track!==!1&&u&&(u.startsWith("refs/remotes/")||r.track&&u.startsWith("refs/"))&&e.out(ce(e,t,u)),r.quiet||e.err(f?`Switched to and reset branch '${t}'
`:`Switched to a new branch '${t}'
`),0}function Ie(e,t,n){let r=e.R;if(r.ref(y(t))&&g(`a branch named '${t}' already exists`),n){for(let s of r.index().E.keys())T(r,s);r.saveIndex(new Z)}return r.setHead(y(t)),e.err(`Switched to a new branch '${t}'
`),0}var pe=(e,t)=>t==="-"?e.prev(1)??g("invalid reference: @{-1}"):t;G.switch="switch [<options>] [<branch>]";q.switch=async e=>{let[t,n]=D(e,"c create=; C force-create=; d detach; f force; discard-changes; t track; guess; q quiet; orphan=; m merge; ignore-other-worktrees; progress"),r=e.need();if(t.force||=t["discard-changes"],t.sw=!0,t.orphan)return Ie(e,t.orphan,!0);if(fe(e),t.create)return M(e,t.create,n[0],t);if(t["force-create"])return M(e,t["force-create"],n[0],t,!0);n.length>1&&g("only one reference expected");let s=n[0]??(t.detach?"HEAD":g("missing branch or commit argument"));if(s=pe(r,s),!t.detach&&r.ref(y(s)))return Ue(e,s,t);let i=r.dwim(s)[0];if(t.track&&i?.startsWith("refs/remotes/"))return M(e,i.split("/").slice(3).join("/"),s,t);if(!t.detach&&t.guess!==!1){let o=le(r,s);if(o)return M(e,s,r.shortRef(o),t)}let a=r.rev(s,{cwd:e.cwd});if(a||g(`invalid reference: ${s}`),!t.detach){let o=new U(`a branch is expected, got ${i?.startsWith("refs/tags/")?"tag":i?.startsWith("refs/remotes/")?"remote branch":"commit"} '${s}'`);throw e.advice("suggestDetachingHead")&&(o.after=`hint: If you want to detach HEAD at the commit, try again with the --detach option.
`),o}return Q(e,{id:r.peel(a),name:s,detach:!0,force:t.force,quiet:t.quiet})};G.checkout=`checkout [<options>] <branch>
checkout [<options>] [<branch>] -- <file>...`;q.checkout=async e=>{let[t,n,r]=D(e,"b=; B=; f force; d detach; t track; guess; q quiet; orphan=; ours; theirs; 2 ours; 3 theirs; p patch; m merge; conflict=; l; ignore-other-worktrees; progress; overlay"),s=e.need();if(t.patch)return ae(e,"discard",[...n,...r??[]]);if(t.orphan)return Ie(e,t.orphan);if(t.b||t.B)return fe(e),M(e,t.b??t.B,n[0],t,!!t.B);let i=(d,b,k)=>{let c=t.quiet||!!r,m=Me(e,d,{src:b,staged:!!b,work:!0,side:t.ours?1:t.theirs?2:0});return c||e.err(`Updated ${m} path${m===1?"":"s"} from ${k}
`),e.sh.note("git-restore",d[0]),0},a=d=>{let b=e.rev(d);return[s.files(s.peel(b,"tree")),s.ab(s.peel(b)??b)]};if(r?.length)return n.length>1&&g("only one reference expected, 2 given."),n.length?i(r,...a(n[0])):i(r,null,"the index");if(!n.length&&!t.detach)return de(e),s.branch()&&e.out(se(e,s.branch())),0;let o=pe(s,n[0]??"HEAD"),f=e.vfs.tryGet(V(o,e.cwd),{follow:!1}),u=s.rev(o,{cwd:e.cwd});if(n.length>1)return u&&!f?i(n.slice(1),...a(o)):i(n,null,"the index");if(!u&&f)return i(n,null,"the index");if(fe(e),!t.detach&&s.ref(y(o)))return Ue(e,o,t);let l=s.dwim(o)[0];if(u)return t.track&&l?.startsWith("refs/remotes/")?M(e,l.split("/").slice(3).join("/"),o,t):Q(e,{id:s.peel(u)??g(`Cannot switch branch to a non-commit '${o}'`),name:o,force:t.force,quiet:t.quiet,detach:t.detach});if(!f&&t.guess!==!1){let d=le(s,o);if(d)return M(e,o,s.shortRef(d),t)}return i(n,null,"the index")};G.branch=`branch [<options>] [-r | -a] [--merged] [--no-merged]
branch [<options>] [-f] [--recurse-submodules] <branch-name> [<start-point>]
branch [<options>] [-l] [<pattern>...]
branch [<options>] [-r] (-d | -D) <branch-name>...
branch [<options>] (-m | -M) [<old-branch>] <new-branch>
branch [<options>] (-c | -C) [<old-branch>] <new-branch>
branch [<options>] [-r | -a] [--points-at]
branch [<options>] [-r | -a] [--format]`;function Fe(e,t,n){let r=e.R,s=0;t.length||g("branch name required");for(let i of t){let a=n.remotes?"refs/remotes/"+i:y(i),o=r.ref(a),f=b=>{e.err(b),s=1},u=!n.remotes&&me(e,i);if(u){f(`error: Cannot delete branch '${i}' checked out at '${u.path}'
`);continue}if(!o){f(`error: ${n.remotes?"remote-tracking ":""}branch '${i}' not found
`);continue}let l=!n.remotes&&r.upstream(i),d=l&&r.ref(l)||r.head();if(!n.D&&!n.force&&!n.remotes){if(!r.isAnc(o,d)){f(`error: the branch '${i}' is not fully merged.
If you are sure you want to delete it, run 'git branch -D ${i}'
`),e.sh.note("git-not-merged",i);continue}l&&r.ref(l)&&r.head()&&!r.isAnc(o,r.head())&&e.err(`warning: deleting branch '${i}' that has been merged to
         '${l}', but not yet merged to HEAD
`)}if(r.delRef(a),!n.remotes)for(let b of["remote","merge","rebase","description"])r.setConf(`branch.${i}.${b}`,null,{all:!0});n.quiet||e.out(`Deleted ${n.remotes?"remote-tracking ":""}branch ${i} (was ${r.ab(o)}).
`),e.sh.note("git-branch-deleted",i)}return s}function Ye(e,t,n){let r=e.R,s=r.branch(),i=n.copy||n.C,[a,o]=t.length>1?t:[s,t[0]];o||g("branch name required"),a||g(`cannot ${i?"copy":"rename"} the current branch while not on any`),L(o)&&g(`invalid branch name: '${o}'`);let f=r.ref(y(a));if(!f&&a!==s&&g(`no branch named '${a}'`),r.ref(y(o))&&a!==o&&!n.M&&!n.C&&!n.force&&g(`a branch named '${o}' already exists`),!f)return r.setHead(y(o)),0;let u=r.read("logs/"+y(a)),l=["remote","merge","rebase"].map(d=>[d,r.conf(`branch.${a}.${d}`)]);if(!i&&a!==o){r.delRef(y(a));for(let[d]of l)r.setConf(`branch.${a}.${d}`,null,{all:!0})}r.write(y(o),f+`
`),u&&r.write("logs/"+y(o),u);for(let[d,b]of l)b&&r.setConf(`branch.${o}.${d}`,b);if(r.log_(y(o),f,f,`Branch: ${i?"copied":"renamed"} ${y(a)} to ${y(o)}`),!i){for(let d of ue(e))if(d.branch===a&&(e.vfs.write(d.gd+"/HEAD",`ref: ${y(o)}
`,e.who),d.gd===r.gd)){let b=`Branch: renamed ${y(a)} to ${y(o)}`;r.log_("HEAD",f,S,b),r.log_("HEAD",S,f,b)}}return e.sh.note("git-branch-renamed",o),0}q.branch=e=>{let[t,n]=D(e,"a all; r remotes; v verbose; d delete; D; m move; M; c copy; C; f force; l list; show-current; u set-upstream-to=; unset-upstream; t track=?; merged=?; no-merged=?; contains=?; no-contains=?; points-at=; sort=; format=; q quiet; column=?; color=?; i ignore-case; abbrev="),r=e.R,s=r.branch(),i=e.args.some(c=>/^-[a-z]*v[a-z]*v/.test(c))||e.args.filter(c=>c==="-v"||c==="--verbose").length>1;for(let c of["merged","no-merged","contains","no-contains"])if(t[c]===!0){let m=e.args.findIndex(p=>p==="--"+c),h=e.args[m+1];h&&h[0]!=="-"&&n.includes(h)&&(t[c]=h,n.splice(n.indexOf(h),1))}if(t["show-current"])return e.out(s?s+`
`:""),0;if(t["set-upstream-to"]){let c=n[0]??s,m=t["set-upstream-to"],h=r.dwim(m)[0];if(c||g(`could not set upstream of HEAD to ${m} when it does not point to any branch.`),r.ref(y(c))||g(`branch '${c}' does not exist`),!h||!/^refs\/(remotes|heads)\//.test(h)){let p=new U(`the requested upstream branch '${m}' does not exist`);throw p.after=`hint: 
hint: If you are planning on basing your work on an upstream
hint: branch that already exists at the remote, you may need to
hint: run "git fetch" to retrieve it.
hint: 
hint: If you are planning to push out a new local branch that
hint: will track its remote counterpart, you may want to use
hint: "git push -u" to set the upstream config as you push.
hint: Disable this message with "git config advice.setUpstreamFailure false"
`,p}return e.out(ce(e,c,h)),0}if(t["unset-upstream"]){let c=n[0]??s;r.conf(`branch.${c}.merge`)||g(`Branch '${c}' has no upstream information`);for(let m of["remote","merge"])r.setConf(`branch.${c}.${m}`,null,{all:!0});return 0}if(t.delete||t.D)return Fe(e,n,t);if(t.move||t.M||t.copy||t.C)return Ye(e,n,t);let a=t.merged||t["no-merged"]||t.contains||t["no-contains"]||t["points-at"];if(n.length&&!t.list&&!a&&!t.all&&!t.remotes){let[c,m]=n;if(n.length>2)throw new De(oe("branch"));L(c)&&g(`'${c}' is not a valid branch name`),r.ref(y(c))&&!t.force&&g(`a branch named '${c}' already exists`);let h=t.force&&me(e,c);h&&g(`cannot force update the branch '${c}' used by worktree at '${h.path}'`);let p=r.peel(r.rev(m??"HEAD",{cwd:e.cwd})??g(`not a valid object name: '${m??s??"HEAD"}'`))??g(`not a valid branch point: '${m}'`);r.setRef(y(c),p,`branch: ${r.ref(y(c))?"Reset to":"Created from"} ${m??s??"HEAD"}`);let $=m&&r.dwim(m)[0];return t.track!==!1&&$&&($.startsWith("refs/remotes/")||t.track)&&e.out(ce(e,c,$)),e.sh.note("git-branch",c),0}e.setColor(t.color);let o=[],f=c=>c===!0?r.head():r.needCommit(c),u=c=>(!t.merged||r.isAnc(c,f(t.merged)))&&(!t["no-merged"]||!r.isAnc(c,f(t["no-merged"])))&&(!t.contains||r.isAnc(f(t.contains),c))&&(!t["no-contains"]||!r.isAnc(f(t["no-contains"]),c))&&(!t["points-at"]||c===f(t["points-at"])),l=n.map(c=>J(c,!1)),d=c=>!l.length||l.some(m=>m?.test(c)),b=new Map(ue(e).filter(c=>!c.bare).map(c=>[c.branch,c]));if(!t.remotes){!s&&r.head()&&!l.length&&u(r.head())&&o.push({s:"*",n:r.exists("rebase-merge")?`(no branch, rebasing ${(r.read("rebase-merge/head-name")??"").trim().replace("refs/heads/","")})`:r.exists("BISECT_LOG")?`(no branch, bisect started on ${r.read("BISECT_START").trim()})`:`(${We(r)})`,id:r.head(),c:"green"});for(let[c,m]of r.refs("refs/heads/")){let h=c.slice(11);d(h)&&u(m)&&o.push({s:h===s?"*":b.has(h)?"+":" ",n:h,id:m,c:h===s?"green":b.has(h)?"cyan":null,b:h,ref:c})}}if(t.all||t.remotes)for(let[c,m]of r.refs("refs/remotes/")){let h=c.slice(13);d(h)&&u(m)&&o.push({s:" ",n:(t.all?"remotes/":"")+h,id:m,c:"red",to:r.sym(c)?.replace("refs/remotes/",""),ref:c})}if(t.sort){let c=t.sort[0]==="-"?-1:1,m=t.sort.replace(/^-/,"");/date$/.test(m)?o.sort((h,p)=>(r.commit(h.id).committer.t-r.commit(p.id).committer.t)*c):m==="refname"?o.sort((h,p)=>H(h.n,p.n)*c):g(`unknown field name: ${m}`)}if(t.format){for(let c of o)e.out(Be(e,t.format,{name:c.ref??"HEAD",id:c.id})+`
`);return 0}e.page();let k=Math.max(0,...o.map(c=>c.n.length));for(let c of o){let m=`${c.s} ${c.c?e.k(c.c,c.n):c.n}`;if(c.to)m+=(t.verbose?" ".repeat(k-c.n.length):"")+` -> ${c.to}`;else if(t.verbose){let h=c.b&&r.upstream(c.b),p="";if(h){let $=r.ref(h),E="gone";if($){let[R,w]=r.count(c.id,$);E=[R&&`ahead ${R}`,w&&`behind ${w}`].filter(Boolean).join(", ")}p=i?`[${e.k("blue",r.shortRef(h))}${E?": "+E:""}] `:E?`[${E}] `:""}m+=" ".repeat(k-c.n.length)+` ${r.ab(c.id)} ${i&&c.s==="+"?`(${e.k("cyan",b.get(c.b).path)}) `:""}${p}${r.commit(c.id).subject}`}e.out(m+`
`)}e.sh.note("git-branches")};function Be(e,t,{name:n,id:r}){let s=e.R,i=s.get(r),a=s.peel(r),o=a&&s.commit(a),f=i.type==="tag"?s.tag(r):null,u={committer:f?null:o?.committer,author:f?null:o?.author,tagger:f?.tagger,creator:f?.tagger??o?.committer};return t.replace(/%\(([^)]*)\)/g,(l,d)=>{let b=d.indexOf(":"),k=b<0?d:d.slice(0,b),c=b<0?"":d.slice(b+1),m=/^(committer|author|tagger|creator)(date|name|email)?$/.exec(k);if(m){let p=u[m[1]];return p?m[2]==="date"?re(p,c||"default",e.now):m[2]==="name"?p.name:m[2]==="email"?`<${p.email}>`:`${p.name} <${p.email}>`:""}let h=f?.msg??o?.msg??"";switch(k){case"refname":return c==="short"?s.shortRef(n):n;case"objectname":return c.startsWith("short")?s.ab(r):r;case"*objectname":return f?.object??"";case"objecttype":return i.type;case"*objecttype":return f?.type??"";case"subject":return X(h);case"contents":return c==="subject"?X(h):h;case"upstream":{let p=n.startsWith("refs/heads/")&&s.upstream(n.slice(11));if(!p)return"";if(c==="short")return s.shortRef(p);if(!c.startsWith("track"))return p;let $=s.ref(p);if(!$)return"[gone]";let[E,R]=s.count(r,$);return E||R?`[${[E&&`ahead ${E}`,R&&`behind ${R}`].filter(Boolean).join(", ")}]`:""}case"HEAD":return s.headRef()===n?"*":" ";case"color":return"";default:return g(`unknown field name: ${d}`)}})}G["for-each-ref"]="for-each-ref [<options>] [<pattern>]";q["for-each-ref"]=e=>{let[t,n]=D(e,"format=; sort=; count=; points-at="),r=e.R,s=[...r.refs()].filter(([i])=>!n.length||n.some(a=>i===a||i.startsWith(a.replace(/\/$/,"")+"/")||J(a)?.test(i))).map(([i,a])=>({name:i,id:a}));if(/date$/.test(t.sort??"")){let i=t.sort[0]==="-"?-1:1,a=o=>r.commit(r.peel(o.id)).committer.t;s.sort((o,f)=>(a(o)-a(f))*i)}t.count&&(s=s.slice(0,+t.count));for(let i of s)e.out((t.format?Be(e,t.format,i):`${i.id} ${r.get(i.id).type}	${i.name}`)+`
`)};var Ne=e=>["MERGE_HEAD","MERGE_MSG","MERGE_MODE","SQUASH_MSG","CHERRY_PICK_HEAD","REVERT_HEAD","AUTO_MERGE"].forEach(t=>e.rm(t));function he(e,t,n){let r=z(e.R,v(e.R,t),v(e.R,n));return xe(r,{width:e.width,color:e.color})+Re(r)}var Ce=e=>`
# Conflicts:
`+[...e.U.keys()].sort(H).map(t=>`#	${t}
`).join("");function ze(e,t){let n=e.dwim(t).filter(r=>r!=="HEAD")[0];return n?.startsWith("refs/heads/")?`branch '${t}'`:n?.startsWith("refs/remotes/")?`remote-tracking branch '${e.shortRef(n)}'`:n?.startsWith("refs/tags/")?`tag '${t}'`:`commit '${t}'`}var Oe=e=>{let t=e.branch();return t?t===(e.conf("merge.suppressdest")??e.conf("init.defaultbranch")??"master")?"":` into ${t}`:" into HEAD"};async function Le(e,t,n,{msg:r,names:s,verb:i="merge",title:a}={}){let o=e.R,f=o.head(),u=t[0],l=s[0],d=`${i} ${l}`;if(!f)return I(o,new Map,v(o,u),{verb:"merge"}),o.setRef("HEAD",u,"initial pull"),0;if(t.length>1)return Qe(e,t,s,r);if(o.isAnc(u,f))return e.out(`Already up to date.
`),e.sh.note("git-merge","up to date"),0;!o.bases(f,u).length&&!n["allow-unrelated-histories"]&&g("refusing to merge unrelated histories");let b=o.isAnc(f,u),k=n.ff===void 0&&!n["ff-only"]?o.conf("merge.ff"):null,c=n.ff===!1||k==="false",m=n["ff-only"]||k==="only",h=`Updating ${o.ab(f)}..${o.ab(u)}
`;if(b&&!c)return n.quiet||e.out(h),I(o,v(o,f),v(o,u),{verb:"merge"}),n.quiet||e.out(`Fast-forward
${n.squash?`Squash commit -- not updating HEAD
`:""}`+(n.stat===!1?"":he(e,f,u))),n.squash?(Ge(e,u,f),0):(o.write("ORIG_HEAD",f+`
`),o.setRef("HEAD",u,`${d}: Fast-forward`),e.sh.note("git-merge","ff"),await e.hook("post-merge",["0"]),0);m&&(e.hint("diverging",`Diverging branches can't be fast-forwarded, you need to either:

	git merge --no-ff

or:

	git rebase

Disable this message with "git config advice.diverging false"`),g("Not possible to fast-forward, aborting."));let p=n["strategy-option"]??[],$=ne(o,f,u),E=v(o,f),R=o.index(),w=n.strategy==="ours"?{files:E,U:new Map,work:new Map,msgs:[],clean:!0}:Y(o,$.tree,o.commit(f).tree,o.commit(u).tree,{names:["HEAD",l],baseName:$.name,favor:p.includes("ours")?1:p.includes("theirs")?2:0}),_=[...new Set([...R.E.keys(),...E.keys()])].filter(A=>!W(R.E.get(A),E.get(A))).sort(H);if(_.length)throw x(`error: Your local changes to the following files would be overwritten by merge:
  ${_.join(`
  `)}
`,2);try{ve(o,w)}catch(A){throw A.raw&&(A.code=2,A.raw+=`Merge with strategy ort failed.
`),A}for(let A of w.msgs)e.out(A+`
`);let B=`Automatic merge failed; fix conflicts and then commit the result.
`,be=`Automatic merge went well; stopped before committing as requested
`;if(n.squash)return Ge(e,u,f),e.out(`Squash commit -- not updating HEAD
`+(w.clean?be:B)),w.clean?0:(o.write("SQUASH_MSG",o.read("SQUASH_MSG")+Ce(w)),1);let j=r??`Merge ${a??ze(o,l)}${Oe(o)}
`;o.write("ORIG_HEAD",f+`
`);let N=A=>{o.write("MERGE_HEAD",u+`
`),o.write("MERGE_MODE",c?"no-ff":""),o.write("MERGE_MSG",A)};if(!w.clean)return N(j+Ce(w)),e.out(B),e.sh.note("git-conflict",[...w.U.keys()][0]),1;if(n.commit===!1)return N(j),e.out(be),0;if(await e.hook("pre-merge-commit"))return N(j),1;let K=j;if((n.edit??(!r&&e.tty&&e.env.GIT_MERGE_AUTOEDIT!=="no"))&&(N(j+`# Please enter a commit message to explain why this merge is necessary,
# especially if it merges an updated upstream into a topic branch.
#
# Lines starting with '#' will be ignored, and an empty message aborts
# the commit.
`),await e.editor(o.p("MERGE_MSG")),K=ie(o.read("MERGE_MSG")??""),!K))return e.err(`error: Empty commit message.
Not committing merge; use 'git commit' to complete the merge.
`),1;let we=o.makeCommit({tree:o.putTree(w.files),parents:[f,u],author:o.me("author"),committer:o.me("committer"),msg:ie(K,{strip:!1}),sign:await qe(e,n["gpg-sign"]??o.yes("commit.gpgsign"))}),ge=`Merge made by the '${n.strategy??"ort"}' strategy.`;return o.setRef("HEAD",we,`${d}: ${ge}`),Ne(o),n.quiet||e.out(ge+`
`+(n.stat===!1?"":he(e,f,we))),e.sh.note("git-merge","commit"),await e.hook("post-merge",["0"]),0}function Ge(e,t,n){let r=e.R;r.write("SQUASH_MSG",`Squashed commit of the following:
`+r.walk([t],{not:[n]}).map(s=>`
commit ${s.id}
Author: ${s.author.name} <${s.author.email}>
Date:   ${re(s.author,"default",e.now)}

${$e(s.msg).map(i=>i?"    "+i:"").join(`
`)}
`).join("")),e.sh.note("git-merge","squash")}async function Qe(e,t,n,r){let s=e.R,i=s.head(),a=t.filter(d=>!s.isAnc(d,i)),o=s.commit(i).tree,f=!0;if(!a.length)return e.out(`Already up to date.
`),0;for(let[d,b]of t.entries()){if(!a.includes(b)){e.out(`Already up to date with ${n[d]}
`);continue}let k=ne(s,i,b);if(f&&k.id===i){e.out(`Fast-forwarding to: ${n[d]}
`),o=s.commit(b).tree,f=!1;continue}f=!1,e.out(`Trying simple merge with ${n[d]}
`);let c=Y(s,k.tree,o,s.commit(b).tree);if(!c.clean)return e.err(`Automated merge did not work.
Should not be doing an octopus.
Merge with strategy octopus failed.
`),2;o=s.putTree(c.files)}I(s,v(s,i),s.files(o),{verb:"merge"});let u=n.map(d=>`'${d}'`),l=s.makeCommit({tree:o,parents:[i,...a],author:s.me("author"),committer:s.me("committer"),msg:r??`Merge branches ${u.slice(0,-1).join(", ")} and ${u.at(-1)}${Oe(s)}
`});return s.setRef("HEAD",l,`merge ${n.join(" ")}: Merge made by the 'octopus' strategy.`),e.out(`Merge made by the 'octopus' strategy.
`+he(e,i,l)),0}function Ke(e){let t=v(e,e.head()),n=e.index(),r=O(e);for(let s of new Set([...n.E.keys(),...n.U.keys(),...t.keys()])){let i=t.get(s),a=n.E.get(s);a&&W(a,i)||(n.U.delete(s),i?n.E.set(s,F(i,C(e,s,i),e.who)):(n.E.delete(s),r.has(s)&&T(e,s)))}e.saveIndex(n)}var Ve=e=>`error: ${e} is not possible because you have unmerged files.
hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
`;G.merge=`merge [<options>] [<commit>...]
merge --abort
merge --continue`;q.merge=async e=>{let[t,n]=D(e,"m message=*; F file=; ff; ff-only; commit; squash; abort; continue; quit; e edit; X strategy-option=*; s strategy=; allow-unrelated-histories; stat; n; q quiet; v verbose; S gpg-sign=?; log=?; signoff; autostash; progress; verify; verify-signatures; overwrite-ignore"),r=e.need();if(t.n&&(t.stat=!1),t.abort||t.quit)return r.read("MERGE_HEAD")===null&&g("There is no merge to abort (MERGE_HEAD missing)."),t.abort&&Ke(r),Ne(r),e.sh.note("git-merge","abort"),0;if(t.continue)return r.read("MERGE_HEAD")===null&&g("There is no merge in progress (MERGE_HEAD missing)."),e.args=[],q.commit(e);if(r.index().U.size){let a=new U("Exiting because of an unresolved conflict.");throw a.before=Ve("Merging"),a}for(let[a,o]of[["MERGE_HEAD","merge"],["CHERRY_PICK_HEAD","cherry-pick"]])r.exists(a)&&g(`You have not concluded your ${o} (${a} exists).
Please, commit your changes before you merge.`);t.squash&&t.ff===!1&&g("options '--squash' and '--no-ff.' cannot be used together");let s=n;if(!s.length){let a=r.upstream(r.branch());a||g(r.branch()?"No remote for the current branch.":"No current branch."),s=[r.shortRef(a)]}s=s.map(a=>pe(r,a));let i=s.map(a=>{let o=r.peel(r.rev(a,{cwd:e.cwd})??"");if(o)return o;let f=le(r,a);throw x(`merge: ${a} - not something we can merge
${f?`
Did you mean this?
	${r.shortRef(f)}
`:""}`)});if(t["verify-signatures"]){let a=await import("./sign.B22GKLKW.js");for(let o of i){let f=a.verify(e,o);f.st!=="G"&&g(f.st==="N"?`Commit ${r.ab(o)} does not have a GPG signature.`:`Commit ${r.ab(o)} has a bad GPG signature allegedly by ${f.who??"unknown"}.`),e.out(`Commit ${r.ab(o)} has a good GPG signature by ${f.who}
`)}}return Le(e,i,t,{msg:t.message?t.message.join(`

`)+`
`:t.file?e.vfs.read(V(t.file,e.cwd),e.who):void 0,names:s})};var _e=(e,t,n)=>{let r=e.ref("refs/stash")??S;e.write("refs/stash",t+`
`),e.exists("logs/refs/stash")||e.write("logs/refs/stash",""),e.log_("refs/stash",r,t,n)};function Te(e,{message:t,untracked:n,all:r,spec:s,picked:i}={}){let a=e.R,o=a.head();if(!o)throw x(`You do not have the initial commit yet
`);let f=te(a,{all:!0,renames:!1,spec:s});if(f.unmerged.length)throw x(f.unmerged.map(w=>`${w.p}: needs merge
`).join("")+`error: could not write index
`);let u=r?[...f.W.keys()].filter(w=>!f.x.E.has(w)):n?f.untracked:[];if(!f.staged.length&&!f.work.length&&!u.length)return null;let l=a.branch()??"(no branch)",d=`${l}: ${e.one(o)}`,b=a.me("author",!0),k=a.me("committer",!0),c=v(a,o),m=(w,_,B)=>a.makeCommit({tree:a.putTree(w),parents:_,author:b,committer:k,msg:B}),h=new Map([...f.x.E].filter(([,w])=>!w.ita)),p=m(h,[o],`index on ${d}
`),$=new Map(h);if(i){$=new Map(c);for(let{e:w,data:_}of i)$.set(w.p,{mode:w.b?.mode??w.a.mode,id:a.put("blob",_(!1))})}else{for(let w of f.work)w.b?$.set(w.p,{mode:w.b.mode,id:a.put("blob",ee(f.W.get(w.p)))}):$.delete(w.p);if(s)for(let w of new Set([...$.keys(),...c.keys()]))s.test(w)||(c.has(w)?$.set(w,c.get(w)):$.delete(w))}let E=[o,p];u.length&&E.push(m(new Map(u.map(w=>[w,{mode:ye(f.W.get(w)),id:a.put("blob",ee(f.W.get(w)))}])),[],`untracked files on ${d}
`));let R=t?`On ${l}: ${t}`:`WIP on ${d}`;return{id:m($,E,R),msg:R,un:u,H:c}}async function je(e,t,{index:n,quiet:r}={}){let s=e.R,i=s.commit(t),a=s.index();if(a.U.size)throw x([...a.U.keys()].sort(H).map(h=>`${h}: needs merge
`).join("")+`error: could not write index
`);let o=new Map([...a.E].filter(([,h])=>!h.ita)),f=s.commit(i.parents[0]).tree,u=Y(s,f,s.putTree(o),i.tree,{names:["Updated upstream","Stashed changes"],baseName:"Stash base"}),l=O(s),d=v(s,s.head()),b=i.parents[2]?v(s,i.parents[2]):new Map,k=[];for(let h of new Set([...u.files.keys(),...o.keys(),...u.work.keys()])){if(W(u.files.get(h),o.get(h))&&!u.work.has(h))continue;let p=l.get(h),$=o.get(h);($?p&&!W(P(s,p),$):p&&!W(P(s,p),u.files.get(h)))&&k.push(h)}if(k.length)throw Ee("merge",k,[]);let c=[...b.keys()].filter(h=>l.has(h));if(c.length)throw x(c.map(h=>`${h} already exists, no checkout
`).join("")+`error: could not restore untracked files from stash
`);let m=new Z;for(let h of o.keys())!u.files.has(h)&&!u.work.has(h)&&T(s,h);for(let[h,p]of u.files){let E=W(p,o.get(h))&&l.has(h)?l.get(h):C(s,h,p);u.clean&&d.has(h)?m.E.set(h,o.get(h)??d.get(h)):m.E.set(h,F(p,E,s.who))}if(u.clean)for(let[h,p]of o)m.E.has(h)||m.E.set(h,p);for(let[h,p]of u.work)C(s,h,p,p.data);for(let[h,p]of u.U)m.E.delete(h),m.U.set(h,p);if(n&&u.clean){let h=v(s,i.parents[1]),p=s.files(f);for(let[$,E]of h)W(E,p.get($))||m.E.set($,{mode:E.mode,id:E.id});for(let $ of p.keys())h.has($)||m.E.delete($)}s.saveIndex(m);for(let[h,p]of b)C(s,h,p);for(let h of u.msgs)e.out(h+`
`);return r||e.out(He(e,{})),u.clean}G.stash=`stash list [<log-options>]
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
stash clear`;q.stash=async e=>{let t=e.args[0]&&e.args[0][0]!=="-"?e.args.shift():"push",n=e.need(),r=n.reflog("refs/stash"),s=a=>{if(!r.length&&(a===void 0||/^(stash@\{\d|\d+$)/.test(a)))throw x(`No stash entries found.
`);let o=a===void 0?"0":/^\d+$/.test(a)?a:/^stash@\{(\d+)\}$/.exec(a)?.[1];if(o===void 0){let f=n.peel(n.rev(a)??"");if(f&&n.commit(f).parents.length>1)return{id:f,n:null};throw x(`fatal: '${a}' is not a stash-like commit
`,128)}if(!r[+o])throw x(`fatal: log for 'stash' only has ${r.length} entries
`,128);return{id:r[+o].id,n:+o,t:`refs/stash@{${o}}`}},i=(a,o)=>{let f=r.filter((u,l)=>l!==a.n).reverse();if(!f.length)n.delRef("refs/stash");else{let u=S;n.write("logs/refs/stash",f.map(l=>{let d=`${u} ${l.id} ${l.by.name} <${l.by.email}> ${l.by.t} +0000	${l.msg}
`;return u=l.id,d}).join("")),n.write("refs/stash",f.at(-1).id+`
`)}o||e.out(`Dropped ${a.t} (${a.id})
`)};if(t==="push"||t==="save"){let[a,o,f]=D(e,"m message=; u include-untracked; a all; k keep-index; p patch; q quiet; S staged");t==="save"&&o.length&&(a.message=o.join(" "),o.length=0);let u=[...o,...f??[]],l,d;if(u.length){l=e.spec(u);for(let h of n.index().E.keys())l.test(h);if(a["include-untracked"]||a.all)for(let h of O(n).keys())l.test(h);let m=l.missed();if(m.length)throw x(m.map(h=>`error: pathspec ':(prefix:0)${h.a}' did not match any file(s) known to git
`).join("")+`Did you forget to 'git add'?
`)}if(a.patch&&(d=(await ae(e,"stash",u)).picked,!d.length))return 1;let b=n.head(),k=Te(e,{message:a.message,untracked:a["include-untracked"],all:a.all,spec:l,picked:d});if(!k)return e.out(`No local changes to save
`),0;_e(n,k.id,k.msg);let c=n.index();if(d)for(let{e:m,data:h}of d)C(n,m.p,{mode:m.a.mode},h(!0));else{for(let m of new Set([...c.E.keys(),...k.H.keys()])){if(l&&!l.test(m))continue;let h=a["keep-index"]?c.E.get(m):k.H.get(m),p=ke(n,m);h?c.E.set(m,F({mode:h.mode,id:h.id},p&&W(P(n,p),h)?p:C(n,m,h),n.who)):(c.E.delete(m),T(n,m))}n.saveIndex(c);for(let m of k.un)T(n,m);l||n.setRef("HEAD",b,"reset: moving to HEAD")}return a.quiet||e.out(`Saved working directory and index state ${k.msg}
`),e.sh.note("git-stash","push"),0}if(t==="list")return e.page(),r.forEach((a,o)=>e.out(`stash@{${o}}: ${a.msg}
`)),e.sh.note("git-stash","list"),0;if(t==="clear")return r.length&&n.delRef("refs/stash"),0;if(t==="show"){let[a,o]=D(e,"p patch; stat; name-only; name-status; numstat; shortstat; u include-untracked; only-untracked; U unified=; color=?"),f=n.commit(s(o[0]).id);e.setColor(a.color);let u=a["only-untracked"]?[]:z(n,v(n,f.parents[0]),n.files(f.tree));(a["include-untracked"]||a["only-untracked"])&&f.parents[2]&&u.push(...z(n,new Map,v(n,f.parents[2]))),u.sort((d,b)=>H(d.p,b.p));let l=["patch","stat","name-only","name-status","numstat","shortstat"].filter(d=>a[d]);return e.page(),e.out(Ae(n,u,{formats:l.length?l:["stat"],color:e.color,width:e.width,ctx:+(a.unified??3)})),e.sh.note("git-stash","show"),0}if(t==="drop"){let[a,o]=D(e,"q quiet"),f=s(o[0]);if(f.n===null)throw x(`error: '${o[0]}' is not a stash reference
`);return i(f,a.quiet),0}if(t==="pop"||t==="apply"){let[a,o]=D(e,"index; q quiet"),f=s(o[0]),u=await je(e,f.id,{index:a.index,quiet:a.quiet});return e.sh.note("git-stash",t),t==="pop"&&(u?i(f,a.quiet):e.out(`The stash entry is kept in case you need it again.
`)),u?0:1}if(t==="branch"){let[a,o]=e.args;if(!a)throw x(`No branch name specified
`,129);let f=s(o);return await M(e,a,n.commit(f.id).parents[0],{}),await je(e,f.id,{index:!0}),f.n!==null&&i(f),0}if(t==="create"){let a=Te(e,{});return a&&e.out(a.id+`
`),0}if(t==="store"){let[a,o]=D(e,"m message=; q quiet");return _e(n,n.needCommit(o[0]),a.message??'Created via "git stash store".'),0}return e.err(`error: unknown subcommand: \`${t}'
${oe("stash")}`),129};export{v as a,y as b,ue as c,me as d,Q as e,ce as f,le as g,M as h,Be as i,Ne as j,he as k,Ce as l,Oe as m,Le as n,Ke as o,Ve as p,_e as q,Te as r,je as s};
