import{$ as Ft,A as Qn,Aa as Ae,B as fr,Ba as De,C as Hn,Ca as pr,D as cr,Da as rs,E as k,Ea as Ce,F as be,Fa as Fs,G as ei,Ga as si,Ha as ct,I as D,Ia as B,J as ie,K as m,Ka as re,L as ee,La as Ie,M as he,N as U,Na as ns,O as _e,Oa as Wr,P as q,Q as ne,Qa as ri,R as mt,Ra as ni,S as ht,T as R,U as ue,Ua as mr,V as de,Va as ii,W as nt,Wa as oi,X as $e,Y as Fe,Z as Me,_ as Tt,a as Ze,aa as hs,b as tt,ba as lt,c as es,ca as dr,d as Bt,da as Et,e as Gt,ea as oe,f as ps,fa as ss,g as ms,ga as gt,h as ir,ha as Nt,i as st,ia as gs,j as or,ja as j,k as Dn,ka as ti,l as Un,la as ur,m as zn,ma as yt,n as Bn,na as _r,o as Gn,oa as le,p as Vn,pa as I,q as ar,qa as Q,r as lr,ra as ft,s as Wn,sa as Le,t as Xn,ta as Vt,u as Kn,ua as Se,v as Vr,va as X,w as Jn,wa as T,x as Yn,xa as G,y as Zn,ya as M,z as ts,za as V}from"./chunk.HPILG2JW.js";import{a as Rn,b as vt,c as rr,d as Mn,e as nr}from"./chunk.HBWQU6BK.js";import{a as pt,g as Ln,h as sr,i as qn,j as Fn}from"./chunk.YTAGD7NL.js";import{a as $n}from"./chunk.JYSITELL.js";var N={CONST:1,LFAST:2,SFAST:3,DFAST:4,LGLOBAL:5,SGLOBAL:6,DGLOBAL:7,LNAME:8,SNAME:9,DNAME:10,LDEREF:11,SDEREF:12,DDEREF:13,LCDEREF:14,POP:15,DUP:16,ROT2:17,ROT3:18,LATTR:19,SATTR:20,DATTR:21,LMETH:22,CALLM:23,CALL:24,CALLKW:25,CALLEX:26,SUB:27,SSUB:28,DSUB:29,SLICE:30,BIN:31,IBIN:32,UN:33,CMP:34,JMP:35,JF:36,JT:37,JFK:38,JTK:39,GETITER:40,FORITER:41,BTUPLE:42,BLIST:43,BSET:44,BDICT:45,LAPPEND:46,SADD:47,MADD:48,LEXTEND:49,SUPDATE:50,DUPDATE:51,DMERGE:52,L2T:53,UNPACK:54,UNPACKEX:55,FMT:56,BSTR:57,MKFUNC:58,MKCLASS:59,RET:60,YIELD:61,YFROM:62,SETUP:63,POPBLK:64,PUSHEXC:65,POPEXC:66,EXCMATCH:67,RERAISE:68,RAISE:69,WENTER:70,WEXIT:71,WEXITX:72,IMPORT:73,IMPFROM:74,IMPSTAR:75,LINE:76,MATCH:77,SANN:78,SHOW:79,DUP2:80,LASSERT:81,SETUPW:82,BSETC:83},$t=["+","-","*","/","//","%","**","<<",">>","&","|","^","@"],hr=["==","!=","<","<=",">",">=","in","not in","is","is not"],Rt=class{constructor(e){Object.assign(this,e)}},gr=class{constructor(e,s,r){Object.assign(this,{kind:e,parent:s,name:r,defs:new Set,uses:new Set,globals:new Set,nonlocals:new Map,cells:new Set,frees:new Set,params:[],kids:new Map,gen:!1})}get fn(){return this.kind==="function"||this.kind==="comp"}},Xr=class{constructor(e){this.warn=[],this.map=new Map,this.top=new gr("module",null,"<module>"),this.s=this.top,this.stmts(e.body??[]),this.resolve(this.top)}bad(e,s){throw new ns(e,s.l,s.c,s.el,s.ec)}sub(e,s,r,n){let i=new gr(s,this.s,r);this.map.set(e,i),this.s.kids.set(e,i);let a=this.s;return this.s=i,n(i),this.s=a,i}def(e,s){let r=this.s;if(r.kind==="comp"&&s?.walrus){let n=r;for(;n.kind==="comp";)n=n.parent;n.kind==="class"&&this.bad("assignment expression within a comprehension cannot be used in a class body",s),n.defs.add(e),r.uses.add(e);for(let i=r;i!==n;i=i.parent)i.nonlocals.set(e,"walrus");return}!r.globals.has(e)&&!r.nonlocals.has(e)&&r.defs.add(e)}stmts(e){for(let s of e)this.stmt(s)}stmt(e){switch(e.k){case"Expr":return this.e(e.v);case"Assign":this.e(e.v);for(let s of e.targets)this.t(s);return;case"Aug":return this.e(e.target),this.e(e.v),this.t(e.target);case"Ann":this.s.fn&&e.target.k==="Name"||this.e(e.ann),e.v&&this.e(e.v),e.target.k==="Name"?this.def(e.target.id,e):this.t(e.target);return;case"Return":this.s.fn||this.bad("'return' outside function",e),e.v&&this.e(e.v);return;case"Raise":e.v&&this.e(e.v),e.cause&&this.e(e.cause);return;case"Global":case"Nonlocal":{let s=this.s,r=e.k==="Global"?"global":"nonlocal";for(let n of e.names)if(s.params.includes(n)&&this.bad(`name '${n}' is parameter and ${r}`,e),s.uses.has(n)&&!s.defs.has(n)&&this.bad(`name '${n}' is used prior to ${r} declaration`,e),s.defs.has(n)&&this.bad(`name '${n}' is assigned to before ${r} declaration`,e),e.k==="Global")s.globals.add(n),this.top.defs.add(n);else{s.kind==="module"&&this.bad("nonlocal declaration not allowed at module level",e);let i=s.parent;for(;i&&!(i.fn&&(i.defs.has(n)||i.nonlocals.has(n))&&!i.globals.has(n));)i=i.parent;i||(this.late??=[]).push([s,n,e]),s.nonlocals.set(n,e)}return}case"Del":return this.t(e.v,!0);case"Assert":this.e(e.dbg={...e.test,k:"Name",id:"__debug__"}),this.e(e.test),e.msg&&this.e(e.msg);return;case"Import":for(let s of e.names)this.def(s.as??s.path.split(".")[0],e);return;case"From":if(e.names[0].name==="*"){this.s.kind!=="module"&&this.bad("import * only allowed at module level",e);return}if(e.mod==="__future__")for(let s of e.names)["annotations","print_function","division","absolute_import","unicode_literals","generators","nested_scopes","with_statement","generator_stop"].includes(s.name)||this.bad(s.name==="braces"?"not a chance":`future feature ${s.name} is not defined`,e);for(let s of e.names)this.def(s.as??s.name,e);return;case"If":case"While":this.e(e.test),this.stmts(e.body),this.stmts(e.els);return;case"For":this.e(e.it),this.t(e.target),this.stmts(e.body),this.stmts(e.els);return;case"Try":this.stmts(e.body);for(let s of e.hs)s.type&&this.e(s.type),s.name&&this.def(s.name,s),this.stmts(s.body);this.stmts(e.els),this.stmts(e.fin);return;case"With":for(let s of e.items)this.e(s.e),s.as&&this.t(s.as);this.stmts(e.body);return;case"Match":this.e(e.subj);for(let s of e.cases)this.pat(s.pat),s.guard&&this.e(s.guard),this.stmts(s.body);return;case"Def":this.def(e.name,e);for(let s of e.decs)this.e(s);this.args(e.args);for(let s of Object.values(e.args.ann))this.e(s);e.ret&&this.e(e.ret);for(let s of e.tps??[])this.top.defs.add(s);this.sub(e,"function",e.name,s=>{this.params(e.args,s),this.stmts(e.body)});return;case"Class":this.def(e.name,e);for(let s of e.decs)this.e(s);for(let s of e.bases)this.e(s);for(let s of e.kws)this.e(s.v);this.sub(e,"class",e.name,()=>this.stmts(e.body));return}}args(e){for(let s of e.defs)this.e(s);for(let s of e.kwdefs)s&&this.e(s)}params(e,s){s.params=[...e.args,...e.kwonly,...e.star?[e.star]:[],...e.kw?[e.kw]:[]];for(let r of s.params)s.defs.add(r)}pat(e){switch(e.k){case"PVal":return this.e(e.e);case"PCap":return this.def(e.name,e);case"PStar":e.name!=="_"&&this.def(e.name,e);return;case"PAs":return this.pat(e.p),this.def(e.name,e);case"POr":case"PSeq":return e.v.forEach(s=>this.pat(s));case"PCls":return this.e(e.cls),e.pos.forEach(s=>this.pat(s)),e.kws.forEach(s=>this.pat(s[1]));case"PMap":e.keys.forEach(s=>this.e(s)),e.v.forEach(s=>this.pat(s)),e.rest&&this.def(e.rest,e)}}t(e){switch(e.k){case"Name":return this.def(e.id,e);case"Tuple":case"List":return e.v.filter(s=>s.k==="Star").length>1&&this.bad("multiple starred expressions in assignment",e),e.v.forEach(s=>this.t(s));case"Star":return this.t(e.v);case"Attr":return this.e(e.v);case"Sub":return this.e(e.v),this.e(e.i)}}e(e){if(e)switch(e.k){case"Name":{this.s.uses.add(e.id),e.id==="super"&&this.s.fn&&this.s.uses.add("__class__");return}case"Num":case"Str":case"Bytes":case"Const":return;case"FStr":for(let s of e.v)this.fpart(s);return;case"Bin":return this.e(e.a),this.e(e.b);case"Un":case"Star":case"Attr":return this.e(e.v);case"Bool":case"List":case"Tuple":case"Set":return e.v.forEach(s=>this.e(s));case"Cmp":return this.e(e.a),e.v.forEach(s=>this.e(s));case"Dict":return e.keys.forEach(s=>this.e(s)),e.v.forEach(s=>this.e(s));case"IfExp":return this.e(e.test),this.e(e.yes),this.e(e.no);case"Sub":return this.e(e.v),this.e(e.i);case"Slice":return this.e(e.lo),this.e(e.hi),this.e(e.st);case"Call":return this.e(e.f),e.args.forEach(s=>this.e(s)),e.kws.forEach(s=>this.e(s.v));case"Walrus":return this.e(e.v),this.def(e.id,{...e,walrus:!0});case"Yield":case"YieldFrom":return this.s.kind==="comp"&&this.bad(`'yield' inside ${this.s.name==="<genexpr>"?"generator expression":"list comprehension"}`,e),this.s.fn||this.bad("'yield' outside function",e),this.s.gen=!0,this.e(e.v);case"Lambda":this.args(e.args),this.sub(e,"function","<lambda>",s=>{this.params(e.args,s),this.e(e.body)});return;case"ListComp":case"SetComp":case"DictComp":case"GenExp":{this.e(e.gens[0].it),this.sub(e,"comp",{ListComp:"<listcomp>",SetComp:"<setcomp>",DictComp:"<dictcomp>",GenExp:"<genexpr>"}[e.k],s=>{s.params=[".0"],s.defs.add(".0"),e.gens.forEach((r,n)=>{n&&this.e(r.it),this.t(r.target),r.ifs.forEach(i=>this.e(i))}),this.e(e.item),e.val&&this.e(e.val)});return}}}fpart(e){typeof e!="string"&&(this.e(e.v),e.spec?.forEach(s=>this.fpart(s)))}resolve(e){for(let[r,n,i]of this.late??[]){let a=r.parent;for(;a&&!(a.fn&&a.defs.has(n));)a=a.parent;a||this.bad(`no binding for nonlocal '${n}' found`,i)}this.late=null;let s=new Set([...e.uses,...e.nonlocals.keys()]);for(let r of e.kids.values()){this.resolve(r);for(let n of r.frees)s.add(n)}for(let r of s){let n=e.defs.has(r)&&!e.nonlocals.has(r),i=[...e.kids.values()].some(a=>a.frees.has(r));if(e.fn&&n){i&&e.cells.add(r);continue}if(e.kind==="class"&&r==="__class__"){i&&e.cells.add(r);continue}e.globals.has(r)&&!i||e.kind!=="module"&&this.outer(e.parent,r)&&!e.globals.has(r)&&e.frees.add(r)}}outer(e,s){for(;e;e=e.parent){if(e.kind==="class"&&s==="__class__"||e.fn&&e.defs.has(s)&&!e.nonlocals.has(s))return!0;if(e.fn&&e.globals.has(s))return!1}return!1}};function ai(t,e,{repl:s=!1,lines:r}={}){let n=new Xr(t.k==="Expression"?{body:[{k:"Expr",v:t.body}]}:t),i=new Kr(n,n.top,"<module>","<module>",e,null);if(i.src=r,t.k==="Expression")return i.at(t.body),i.e(t.body),i.op(N.RET),i.done();i.repl=s;for(let l of t.body)l.k==="From"&&l.mod==="__future__"&&l.names.some(o=>o.name==="annotations")&&(i.fut=!0);i.doc(t.body),i.body(t.body),i.op(N.CONST,i.k(null)),i.op(N.RET);let a=i.done();return a.warn=[...t.warn??[],...n.warn],a}var Kr=class t{constructor(e,s,r,n,i,a){if(Object.assign(this,{N:e,s,name:r,qual:n,file:i,up:a,ops:[],pos:[],consts:[],names:[],ni:new Map,ki:new Map,blk:[],cur:[1,0,1,0],src:a?.src,fut:a?.fut}),this.vars=[...s.params],s.fn)for(let l of s.defs)this.vars.includes(l)||this.vars.push(l);this.cells=[...s.cells,...s.frees],this.first=1,this.breaks=new Set}bad(e,s){throw new ns(e,s.l,s.c,s.el,s.ec)}at(e){this.cur=[e.l,e.c,e.el,e.ec]}op(e,s=0){return this.ops.push(e,s),this.pos.push(this.cur),this.ops.length-2}jump(e){return this.op(e,-1)}land(...e){for(let s of e)this.ops[s+1]=this.ops.length}get here(){return this.ops.length}k(e){let s=this.ki.get(e);return s===void 0&&(s=this.consts.length,this.consts.push(e),this.ki.set(e,s)),s}n(e){let s=this.ni.get(e);return s===void 0&&(s=this.names.length,this.names.push(e),this.ni.set(e,s)),s}done(){let e=this.s;return new Rt({name:this.name,qual:this.qual,file:this.file,first:this.first,ops:this.ops,pos:this.pos,consts:this.consts,names:this.names,vars:this.vars,nvars:this.vars.length,cells:this.cells,ncells:e.cells.size,argc:0,posonly:0,kwonly:0,star:!1,kw:!1,gen:e.gen,comp:e.kind==="comp"&&this.name!=="<genexpr>",kind:e.kind,cellargs:null,docs:this.docs??null,lines:this.breaks,src:this.src})}doc(e){let s=e[0];s?.k==="Expr"&&s.v.k==="Str"&&(this.docs=s.v.v,this.s.kind!=="function"&&(this.op(N.CONST,this.k(this.docs)),this.store("__doc__")))}load(e){let s=this.s;return s.fn?s.cells.has(e)||s.frees.has(e)?this.op(N.LDEREF,this.cells.indexOf(e)):s.defs.has(e)&&!s.globals.has(e)&&!s.nonlocals.has(e)?this.op(N.LFAST,this.vars.indexOf(e)):this.op(N.LGLOBAL,this.n(e)):s.kind==="class"?s.frees.has(e)&&!s.globals.has(e)?this.op(N.LCDEREF,this.cells.indexOf(e)):this.op(s.globals.has(e)?N.LGLOBAL:N.LNAME,this.n(e)):this.op(N.LNAME,this.n(e))}store(e){let s=this.s;return s.fn?s.globals.has(e)?this.op(N.SGLOBAL,this.n(e)):s.cells.has(e)||s.frees.has(e)?this.op(N.SDEREF,this.cells.indexOf(e)):s.nonlocals.get(e)==="walrus"||!this.vars.includes(e)?this.op(N.SGLOBAL,this.n(e)):this.op(N.SFAST,this.vars.indexOf(e)):s.globals.has(e)?this.op(N.SGLOBAL,this.n(e)):s.kind==="class"&&s.nonlocals.has(e)?this.op(N.SDEREF,this.cells.indexOf(e)):this.op(N.SNAME,this.n(e))}del(e){let s=this.s;return s.fn&&!s.globals.has(e)?s.cells.has(e)||s.frees.has(e)?this.op(N.DDEREF,this.cells.indexOf(e)):this.op(N.DFAST,this.vars.indexOf(e)):this.op(s.globals.has(e)?N.DGLOBAL:N.DNAME,this.n(e))}body(e){for(let s of e)this.stmt(s)}line(e){this.at(e),this.breaks.add(e.l),this.op(N.LINE,e.l)}stmt(e){if(e.k!=="Def"&&e.k!=="Class")this.line(e);else{let s=e.dl?e.decs[0]:e;this.at(e),this.breaks.add(s.l),this.op(N.LINE,s.l)}switch(e.k){case"Expr":if((e.v.k==="Str"||e.v.k==="Const"&&!this.repl)&&!this.repl)return;this.e(e.v),this.at(e.v),this.op(this.repl&&this.s.kind==="module"?N.SHOW:N.POP);return;case"Assign":this.e(e.v),e.targets.forEach((s,r)=>{r<e.targets.length-1&&this.op(N.DUP),this.t(s)});return;case"Aug":return this.aug(e);case"Ann":e.v&&(this.e(e.v),this.t(e.target)),e.target.k==="Name"&&!e.target.par&&!this.s.fn&&(this.fut?this.op(N.CONST,this.k("")):this.e(e.ann),this.op(N.SANN,this.n(e.target.id)));return;case"Pass":case"Global":case"Nonlocal":return;case"Return":{this.s.kind!=="function"&&this.bad("'return' outside function",e);let s=!e.v||e.v.k==="Const"||e.v.k==="Num"||e.v.k==="Str";s||this.e(e.v),this.unwind(0,!s),s&&(e.v?this.e(e.v):this.op(N.CONST,this.k(null))),this.at(e),this.op(N.RET);return}case"Raise":e.v&&(this.e(e.v),e.cause&&this.e(e.cause)),this.at(e),this.op(N.RAISE,e.v?e.cause?2:1:0);return;case"Del":return this.dels(e.v);case"Assert":{e.test.k==="Tuple"&&e.test.v.length&&this.N.warn.push({l:e.l,m:"assertion is always true, perhaps remove parentheses?"});let s=this.cond(e.dbg,!1),r=this.cond(e.test,!0);this.op(N.LASSERT),e.msg&&(this.e(e.msg),this.at(e),this.op(N.CALL,1)),this.at(e.test),this.op(N.RAISE,1),this.land(...r,...s);return}case"Import":for(let s of e.names)if(this.at(e),this.op(N.IMPORT,this.k([s.path,0,null])),s.as){let r=s.path.split(".").slice(1);this.op(N.IMPFROM,this.n("*"+s.path)),this.op(N.ROT2),this.op(N.POP),this.store(s.as)}else this.store(s.path.split(".")[0]);return;case"From":if(e.mod==="__future__"){for(let s of e.names)s.name==="braces"&&this.bad("not a chance",e),["annotations","division","print_function","absolute_import","unicode_literals","generators","nested_scopes","with_statement","generator_stop","barry_as_FLUFL"].includes(s.name)||this.bad(`future feature ${s.name} is not defined`,e),this.op(N.CONST,this.k(null)),this.store(s.as??s.name);return}if(this.op(N.IMPORT,this.k([e.mod,e.level,e.names.map(s=>s.name)])),e.names[0].name==="*"){this.op(N.IMPSTAR);return}for(let s of e.names)this.op(N.IMPFROM,this.n(s.name)),this.store(s.as??s.name);this.op(N.POP);return;case"If":{let s=this.cond(e.test,!1);if(this.body(e.body),e.els.length){let r=this.jump(N.JMP);this.land(...s),this.body(e.els),this.land(r)}else this.land(...s);return}case"While":{let s=this.here-2,r={t:"loop",brk:[],cont:s},i=e.test.k==="Const"&&e.test.v===!0||e.test.k==="Num"&&e.test.v?[]:this.cond(e.test,!1);this.blk.push(r),this.body(e.body),this.blk.pop(),this.op(N.JMP,s),this.land(...i),this.body(e.els),this.land(...r.brk);return}case"For":{this.e(e.it),this.op(N.GETITER);let s=this.jump(N.JMP),r=this.here;this.line(e),this.land(s),this.at(e.it);let n=this.jump(N.FORITER);this.at(e.target),this.t(e.target);let i={t:"for",brk:[],cont:r};this.blk.push(i),this.body(e.body),this.blk.pop(),this.op(N.JMP,r),this.land(n),this.body(e.els),this.land(...i.brk);return}case"Break":case"Continue":{let s=this.blk.length-1;for(;s>=0&&this.blk[s].t!=="loop"&&this.blk[s].t!=="for";)s--;s<0&&this.bad(e.k==="Break"?"'break' outside loop":"'continue' not properly in loop",e);let r=this.blk[s];this.unwind(s+1,!1),e.k==="Break"?(r.t==="for"&&this.op(N.POP),r.brk.push(this.jump(N.JMP))):this.op(N.JMP,r.cont);return}case"Try":return e.fin.length?this.tryFin(e):this.tryExc(e);case"With":return this.with(e,0);case"Match":return this.match(e);case"Def":{for(let s of e.decs)this.e(s);this.fun(e,e.args,e.name,s=>{s.doc(e.body),s.body(e.body),s.op(N.CONST,s.k(null)),s.op(N.RET)},e.ret);for(let s of[...e.decs].reverse())this.at(s),this.op(N.CALL,1);this.at(e),this.store(e.name);return}case"Class":{for(let n of e.decs)this.e(n);let s=this.N.map.get(e),r=new t(this.N,s,e.name,this.q(e.name),this.file,this);r.first=e.l,r.at(e),r.op(N.LNAME,r.n("__name__")),r.op(N.SNAME,r.n("__module__")),r.op(N.CONST,r.k(r.qual)),r.op(N.SNAME,r.n("__qualname__")),r.doc(e.body),r.body(e.body),s.cells.has("__class__")?r.op(N.CONST,r.k("cell")):r.op(N.CONST,r.k(null)),r.op(N.RET),this.closure(r.done()),this.seq(e.bases,N.BLIST,!0),this.op(N.BDICT,0);for(let n of e.kws)n.name?(this.op(N.CONST,this.k(n.name)),this.e(n.v),this.op(N.MADD,1)):(this.e(n.v),this.op(N.DMERGE));this.at(e),this.op(N.MKCLASS,this.k(e.name));for(let n of[...e.decs].reverse())this.at(n),this.op(N.CALL,1);this.at(e),this.store(e.name);return}}throw new Error("statement "+e.k)}q(e){return this.s.kind==="module"||this.s.globals.has(e)?e:this.s.kind==="class"?`${this.qual}.${e}`:`${this.qual}.<locals>.${e}`}closure(e){for(let s of e.cells.slice(e.ncells)){let r=this.cells.indexOf(s);this.op(N.CONST,this.k(r))}this.op(N.CONST,this.k(e)),this.op(N.MKFUNC,e.cells.length-e.ncells)}fun(e,s,r,n,i){let a=this.N.map.get(e),l=new t(this.N,a,r,this.q(r),this.file,this);l.first=e.dl??e.l,l.at(e),n(l);let o=l.done();o.argc=s.args.length,o.posonly=s.pos.length,o.kwonly=s.kwonly.length,o.star=!!s.star,o.kw=!!s.kw;let f=a.params.map((g,x)=>[x,l.cells.indexOf(g)]).filter(([,g])=>g>=0&&g<o.ncells);o.cellargs=f.length?f:null;for(let g of s.defs)this.e(g);this.op(N.BTUPLE,s.defs.length);let c=s.kwonly.map((g,x)=>[g,s.kwdefs[x]]).filter(g=>g[1]);for(let[g,x]of c)this.op(N.CONST,this.k(g)),this.e(x);this.op(N.BDICT,c.length);let d=this.fut?[]:Object.entries(s.ann??{});for(let[g,x]of d)this.op(N.CONST,this.k(g)),this.e(x);i&&!this.fut&&(this.op(N.CONST,this.k("return")),this.e(i)),this.op(N.BDICT,d.length+(i&&!this.fut?1:0)),this.at(e),this.closure(o)}unwind(e,s){let r=this.blk;for(let n=r.length-1;n>=e;n--){let i=r[n];this.blk=r.slice(0,n),i.t==="try"?this.op(N.POPBLK):i.t==="fin"?(this.op(N.POPBLK),this.body(i.body)):i.t==="with"?(this.op(N.POPBLK),s&&this.op(N.ROT2),this.at(i.at),this.op(N.WEXIT),this.op(N.POP)):i.t==="exc"?(i.name&&this.op(N.POPBLK),this.op(N.POPEXC),s&&this.op(N.ROT2),this.op(N.POP),i.name&&(this.op(N.CONST,this.k(null)),this.store(i.name),this.del(i.name))):i.t==="for"&&(s&&this.op(N.ROT2),this.op(N.POP))}this.blk=r}tryExc(e){let s=this.jump(N.SETUP);this.blk.push({t:"try"}),this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.body(e.els);let r=[this.jump(N.JMP)];this.land(s),this.op(N.PUSHEXC);for(let n of e.hs){let i=null;if(n.type?(this.line(n),this.e(n.type),this.at(n.type),this.op(N.EXCMATCH),i=this.jump(N.JF)):this.line(n),n.name){this.op(N.DUP),this.store(n.name);let a=this.jump(N.SETUP);this.blk.push({t:"exc",name:n.name}),this.body(n.body),this.blk.pop(),this.op(N.POPBLK),this.op(N.POPEXC),this.op(N.POP),this.op(N.CONST,this.k(null)),this.store(n.name),this.del(n.name),r.push(this.jump(N.JMP)),this.land(a),this.op(N.CONST,this.k(null)),this.store(n.name),this.del(n.name),this.op(N.RERAISE,1)}else this.blk.push({t:"exc"}),this.body(n.body),this.blk.pop(),this.op(N.POPEXC),this.op(N.POP),r.push(this.jump(N.JMP));i!==null&&this.land(i)}this.op(N.RERAISE,0),this.land(...r)}tryFin(e){let s=this.jump(N.SETUP);this.blk.push({t:"fin",body:e.fin}),e.hs.length?this.tryExc({...e,fin:[]}):this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.body(e.fin);let r=this.jump(N.JMP);this.land(s),this.op(N.PUSHEXC),this.blk.push({t:"exc"}),this.body(e.fin),this.blk.pop(),this.op(N.RERAISE,0),this.land(r)}with(e,s){let r=e.items[s];this.e(r.e),this.at(r.e),this.op(N.WENTER),this.op(N.CALL,0);let n=this.jump(N.SETUPW);r.as?this.t(r.as):this.op(N.POP),this.blk.push({t:"with",at:r.e}),s<e.items.length-1?this.with(e,s+1):this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.at(r.e),this.op(N.WEXIT),this.op(N.POP);let i=this.jump(N.JMP);this.land(n),this.op(N.PUSHEXC),this.op(N.WEXITX);let a=this.jump(N.JT);this.op(N.RERAISE,0),this.land(a),this.op(N.POPEXC),this.op(N.POP),this.op(N.POP),this.land(i)}aug(e){let s=e.target,r=$t.indexOf(e.op);if(s.k==="Name"){this.at(s),this.load(s.id),this.e(e.v),this.at(e),this.op(N.IBIN,r),this.store(s.id);return}if(s.k==="Attr"){this.e(s.v),this.op(N.DUP),this.at(s),this.op(N.LATTR,this.n(s.a)),this.e(e.v),this.at(e),this.op(N.IBIN,r),this.op(N.ROT2),this.at(s),this.op(N.SATTR,this.n(s.a));return}this.e(s.v),this.e(s.i),this.op(N.DUP2),this.at(s),this.op(N.SUB),this.e(e.v),this.at(e),this.op(N.IBIN,r),this.op(N.ROT3),this.at(s),this.op(N.SSUB)}dels(e){switch(e.k){case"Name":this.at(e),this.del(e.id);return;case"Attr":this.e(e.v),this.at(e),this.op(N.DATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.DSUB);return;default:e.v.forEach(s=>this.dels(s))}}t(e){switch(e.k){case"Name":this.at(e),this.store(e.id);return;case"Attr":this.e(e.v),this.at(e),this.op(N.SATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.SSUB);return;case"Tuple":case"List":{let s=e.v.findIndex(r=>r.k==="Star");this.at(e),s<0?this.op(N.UNPACK,e.v.length):this.op(N.UNPACKEX,s+(e.v.length-s-1)*256);for(let r of e.v)this.t(r.k==="Star"?r.v:r);return}case"Star":this.bad("starred assignment target must be in a list or tuple",e)}throw new Error("target "+e.k)}match(e){this.e(e.subj);let s=[];for(let r of e.cases){this.line(r);let n=[],i=[],a=this.pat(r.pat,n,i),l=i.find((f,c)=>i.indexOf(f)!==c);l&&this.bad(`multiple assignments to name '${l}' in pattern`,r.pat),this.op(N.DUP);for(let f of n)this.e(f);this.op(N.BTUPLE,n.length),this.at(r.pat),this.op(N.MATCH,this.k({p:a,n:i.length}));let o=[this.jump(N.JF)];for(let f of[...i].reverse())this.store(f);r.guard&&o.push(...this.cond(r.guard,!1)),this.op(N.POP),this.body(r.body),s.push(this.jump(N.JMP)),this.land(...o)}this.op(N.POP),this.land(...s)}pat(e,s,r){let n=a=>(s.push(a),s.length-1),i=a=>(r.push(a),r.length-1);switch(e.k){case"PAny":return{k:"_"};case"PVal":return{k:"=",i:n(e.e),is:e.e.k==="Const"};case"PCap":return{k:"c",i:i(e.name)};case"PStar":return{k:"*",i:e.name==="_"?-1:i(e.name)};case"PAs":return{k:"as",p:this.pat(e.p,s,r),i:i(e.name)};case"POr":{let a=r.length,l=null,o=e.v.map(f=>{let c=[],d=this.pat(f,s,c),g=x=>{x.i!==void 0&&["c","*","as"].includes(x.k)&&x.i>=0&&(x.i=a+(l??c).indexOf(c[x.i]));for(let E of[x.p,...x.v??[],...x.pos??[],...x.kws?.map(h=>h[1])??[]])E&&g(E)};return l&&[...l].sort().join()!==[...c].sort().join()&&this.bad("alternative patterns bind different names",e),g(d),l??=c,d});return r.push(...l),{k:"|",v:o}}case"PSeq":return{k:"[",v:e.v.map(a=>this.pat(a,s,r))};case"PMap":return{k:"{",keys:e.keys.map(n),v:e.v.map(a=>this.pat(a,s,r)),rest:e.rest?i(e.rest):-1};case"PCls":return{k:"C",i:n(e.cls),pos:e.pos.map(a=>this.pat(a,s,r)),kws:e.kws.map(([a,l])=>[a,this.pat(l,s,r)])}}}cond(e,s){if(e.k==="Un"&&e.op==="not")return this.cond(e.v,!s);if(e.k==="Bool"){if(e.op==="and"!==s)return e.v.flatMap(a=>this.cond(a,s));let n=e.v.slice(0,-1).flatMap(a=>this.cond(a,!s)),i=this.cond(e.v.at(-1),s);return this.land(...n),i}return this.e(e),this.at(e),[this.jump(s?N.JT:N.JF)]}seq(e,s,r){if(!e.some(i=>i.k==="Star")){e.forEach(i=>this.e(i)),r&&this.at(r),this.op(s,e.length);return}let n=s===N.BSET||s===N.BSETC;this.op(n?N.BSET:N.BLIST,0);for(let i of e)i.k==="Star"?(this.e(i.v),this.at(i),this.op(n?N.SUPDATE:N.LEXTEND)):(this.e(i),this.op(n?N.SADD:N.LAPPEND,1));r&&this.at(r),s===N.BTUPLE&&this.op(N.L2T)}e(e){switch(e.k){case"Num":this.at(e),this.op(N.CONST,this.k(e.fl!==void 0?{fl:e.fl}:e.v));return;case"Str":this.at(e),this.op(N.CONST,this.k(e.v));return;case"Bytes":this.at(e),this.op(N.CONST,this.k({by:e.v}));return;case"Const":this.at(e),this.op(N.CONST,this.k(e.v));return;case"Name":this.at(e),this.load(e.id);return;case"FStr":for(let s of e.v)this.fpart(s,e);(e.v.length!==1||typeof e.v[0]=="string")&&(this.at(e),this.op(N.BSTR,e.v.length));return;case"Bin":if(e.a.k==="Num"&&e.b.k==="Num"&&e.a.fl===void 0&&e.b.fl===void 0&&typeof e.a.v=="number"&&typeof e.b.v=="number"&&"+-*".includes(e.op)){let s=e.op==="+"?e.a.v+e.b.v:e.op==="-"?e.a.v-e.b.v:e.a.v*e.b.v;if(Number.isSafeInteger(s)&&!Object.is(s,-0)){this.at(e),this.op(N.CONST,this.k(s));return}}this.e(e.a),this.e(e.b),this.at(e),this.op(N.BIN,$t.indexOf(e.op));return;case"Un":if(e.op==="-"&&e.v.k==="Num"&&e.v.fl===void 0&&e.v.v!==0){this.at(e),this.op(N.CONST,this.k(-e.v.v));return}this.e(e.v),this.at(e),this.op(N.UN,{"-":0,"+":1,"~":2,not:3}[e.op]);return;case"Bool":{let s=[];e.v.forEach((r,n)=>{this.e(r),n<e.v.length-1&&(this.at(r),s.push(this.jump(e.op==="and"?N.JFK:N.JTK)))}),this.land(...s);return}case"Cmp":{let s=i=>({Num:i.fl!==void 0?"float":"int",Str:"str",Bytes:"bytes",Tuple:"tuple"})[i.k];if(e.ops.forEach((i,a)=>{if(!i.startsWith("is"))return;let l=[a?e.v[a-1]:e.a,e.v[a]].map(o=>o.k==="Tuple"&&o.v.some(f=>!s(f)&&f.k!=="Const")?null:s(o)).find(Boolean);l&&this.N.warn.push({l:e.l,m:`"${i}" with '${l}' literal. Did you mean "${i==="is"?"==":"!="}"?`})}),this.e(e.a),e.ops.length===1){this.e(e.v[0]),this.at(e),this.op(N.CMP,hr.indexOf(e.ops[0]));return}let r=[];e.ops.forEach((i,a)=>{this.e(e.v[a]);let l=a===e.ops.length-1;l||(this.op(N.DUP),this.op(N.ROT3)),this.at(e),this.op(N.CMP,hr.indexOf(i)),l||r.push(this.jump(N.JFK))});let n=this.jump(N.JMP);this.land(...r),this.op(N.ROT2),this.op(N.POP),this.land(n);return}case"IfExp":{let s=this.cond(e.test,!1);this.e(e.yes);let r=this.jump(N.JMP);this.land(...s),this.e(e.no),this.land(r);return}case"Attr":this.e(e.v),this.at(e),this.op(N.LATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.SUB);return;case"Slice":for(let s of[e.lo,e.hi,e.st])s?this.e(s):this.op(N.CONST,this.k(null));this.op(N.SLICE);return;case"Tuple":this.seq(e.v,N.BTUPLE,e);return;case"List":this.seq(e.v,N.BLIST,e);return;case"Set":this.seq(e.v,e.v.length>2&&e.v.every(s=>["Num","Str","Const","Bytes"].includes(s.k))?N.BSETC:N.BSET,e);return;case"Dict":{if(!e.keys.includes(null)){e.keys.forEach((r,n)=>{this.e(r),this.e(e.v[n])}),this.at(e),this.op(N.BDICT,e.keys.length);return}this.op(N.BDICT,0),e.keys.forEach((r,n)=>{r?(this.e(r),this.e(e.v[n]),this.op(N.MADD,1)):(this.e(e.v[n]),this.at(e.v[n]),this.op(N.DUPDATE))});return}case"Call":return this.call(e);case"Star":this.bad("can't use starred expression here",e);break;case"Walrus":this.e(e.v),this.op(N.DUP);{let s=this.s;s.kind==="comp"&&(s.frees.has(e.id)||s.cells.has(e.id))?this.op(N.SDEREF,this.cells.indexOf(e.id)):this.store(e.id)}return;case"Yield":e.v?this.e(e.v):this.op(N.CONST,this.k(null)),this.at(e),this.op(N.YIELD);return;case"YieldFrom":this.e(e.v),this.at(e),this.op(N.GETITER,1),this.op(N.CONST,this.k(null)),this.op(N.YFROM);return;case"Lambda":return this.fun(e,e.args,"<lambda>",s=>{s.at(e.body),s.op(N.LINE,e.body.l),s.e(e.body),s.op(N.RET)});case"ListComp":case"SetComp":case"DictComp":case"GenExp":return this.comp(e)}throw new Error("expression "+e.k)}fpart(e,s){if(typeof e=="string"){this.at(s),this.op(N.CONST,this.k(e));return}e.eq&&this.op(N.CONST,this.k(e.eq)),this.e(e.v);let r={s:1,r:2,a:3}[e.conv]??0;if(e.eq&&!r&&!e.spec&&(r=2),e.spec){for(let n of e.spec)this.fpart(n,s);this.op(N.BSTR,e.spec.length)}this.at(e.v.l?{l:e.l,c:e.c,el:e.el,ec:e.ec}:s),this.op(N.FMT,r+(e.spec?4:0)),e.eq&&this.op(N.BSTR,2)}call(e){let s=e.f;{let a=s.k==="Const"?{null:"NoneType",true:"bool",false:"bool"}[String(s.v)]:{Num:"int",Str:"str",FStr:"str",Tuple:"tuple",List:"list",Dict:"dict",Set:"set",ListComp:"list",DictComp:"dict",SetComp:"set",Bytes:"bytes"}[s.k];a&&this.N.warn.push({l:e.l,m:`'${s.fl!==void 0?"float":a}' object is not callable; perhaps you missed a comma?`})}let r=!e.args.some(a=>a.k==="Star")&&!e.kws.some(a=>!a.name),n=s.k==="Attr"&&r&&!e.kws.length&&e.args.length<200,i=(n||s.k==="Attr")&&s.al!==e.l?{l:s.al,c:s.ac,el:e.el,ec:e.ec}:e;if(n){this.e(s.v),this.at(s.al!==s.l?{l:s.al,c:s.ac,el:s.el,ec:s.ec}:s),this.op(N.LMETH,this.n(s.a)),e.args.forEach(a=>this.e(a)),this.at(i),this.op(N.CALLM,e.args.length);return}if(this.e(s),r){if(e.args.forEach(a=>this.e(a)),!e.kws.length){this.at(i),this.op(N.CALL,e.args.length);return}e.kws.forEach(a=>this.e(a.v)),this.at(i),this.op(N.CONST,this.k(e.kws.map(a=>a.name))),this.op(N.CALLKW,e.args.length+e.kws.length);return}if(e.args.length===1&&e.args[0].k==="Star")this.op(N.BLIST,0),this.e(e.args[0].v),this.at(e),this.op(N.LEXTEND,1);else{this.op(N.BLIST,0);for(let a of e.args)a.k==="Star"?(this.e(a.v),this.at(e),this.op(N.LEXTEND,1)):(this.e(a),this.op(N.LAPPEND,1))}if(e.kws.length){this.op(N.BDICT,0);for(let a of e.kws)a.name?(this.op(N.BDICT,0),this.op(N.CONST,this.k(a.name)),this.e(a.v),this.op(N.MADD,1),this.at(e),this.op(N.DMERGE)):(this.e(a.v),this.at(e),this.op(N.DMERGE))}this.at(i),this.op(N.CALLEX,e.kws.length?1:0)}comp(e){let s=this.N.map.get(e),r=s.name,n=new t(this.N,s,r,this.q(r),this.file,this);n.first=e.l,n.at(e);let i=r==="<genexpr>";i&&(s.gen=!0);let a={ListComp:N.LAPPEND,SetComp:N.SADD,DictComp:N.MADD}[e.k];i||n.op({ListComp:N.BLIST,SetComp:N.BSET,DictComp:N.BDICT}[e.k],0);let l=c=>{if(c===e.gens.length){n.e(e.item),e.val&&n.e(e.val),n.at(e.item),i?(n.op(N.YIELD),n.op(N.POP)):n.op(a,e.gens.length+1);return}let d=e.gens[c];c?(n.e(d.it),n.op(N.GETITER)):n.op(N.LFAST,0);let g=n.here;n.at(d.it);let x=n.jump(N.FORITER);n.at(d.target),n.t(d.target);let E=d.ifs.flatMap(h=>n.cond(h,!1));l(c+1);for(let h of E)n.ops[h+1]=n.here;n.op(N.JMP,g),n.land(x)};l(0),i&&n.op(N.CONST,n.k(null)),n.op(N.RET);let o=n.done();o.argc=1;let f=[0].map(c=>[c,n.cells.indexOf(".0")]).filter(c=>c[1]>=0);o.cellargs=f.length?f:null,this.at(e),this.op(N.BTUPLE,0),this.op(N.BDICT,0),this.op(N.BDICT,0),this.closure(o),this.e(e.gens[0].it),this.at(e.gens[0].it),this.op(N.GETITER),this.at(e),this.op(N.CALL,1)}};var bs=t=>re(t).replace(/[^\x00-\x7f]/gu,e=>{let s=e.codePointAt(0);return s<256?"\\x"+s.toString(16).padStart(2,"0"):s<65536?"\\u"+s.toString(16).padStart(4,"0"):"\\U"+s.toString(16).padStart(8,"0")}),Jr=t=>/[\ud800-\udfff]/.test(t)?[...t].length:t.length,ys=(t,e,s,r)=>{let n=e-Jr(t);if(n<=0)return t;let i=r||" ";return s==="<"?t+i.repeat(n):s==="^"?i.repeat(n>>1)+t+i.repeat(n-(n>>1)):i.repeat(n)+t},yr=(t,e,s=3)=>{let r=/^([0-9a-fA-F]+)(.*)$/s.exec(t);return r?r[1].replace(new RegExp(`\\B(?=([0-9a-fA-F]{${s}})+$)`,"g"),e)+r[2]:t};function It(t,e){let s=le(t);if(!s.native){let w=X(s,"__format__");if(w)return Ie(be.vm.callSync(w,[t,e]))}if(t!==null&&typeof t=="object"&&t.fmt)return t.fmt(e);if(e==="")return Ie(t);let r=T(t),n=/^(?:([\s\S]|[\ud800-\udbff][\udc00-\udfff])?([<>=^]))?([ +-]?)(z?)(#?)(0?)(\d+)?([,_]?)(?:\.(\d+))?([a-zA-Z%]?)$/.exec(e),i=ft(r);if(typeof r!="string"&&!i&&m("TypeError",`unsupported format string passed to ${s.name}.__format__`),!n){let w=/([^\d.,_]*)$/.exec(e)[1];/\.($|[^\d])/.test(e)&&m("ValueError","Format specifier missing precision"),w.length===1&&/^[<>=^ +\-#0-9.,_]*$/.test(e.slice(0,-1))&&m("ValueError",`Unknown format code '${w}' for object of type '${s.name}'`),m("ValueError",`Invalid format specifier '${e}' for object of type '${s.name}'`)}let[,a,l,o,,f,c,d,g,x,E]=n;d=d?+d:0,c&&!l&&(l="=",a??="0"),c&&!a&&(a="0"),d>1e7&&m("ValueError","Too many decimal digits in format string");let h=()=>m("ValueError",`Unknown format code '${E}' for object of type '${s.name}'`);if(typeof r=="string"){E&&E!=="s"&&h(),o&&m("ValueError",o===" "?"Space not allowed in string format specifier":"Sign not allowed in string format specifier"),l==="="&&!(c&&!n[2])&&m("ValueError","'=' alignment not allowed in string format specifier"),l==="="&&(l="<"),g&&m("ValueError",`Cannot specify '${g}' with 's'.`);let w=r;return x!==void 0&&(w=Jr(w)===w.length?w.slice(0,+x):[...w].slice(0,+x).join("")),ys(w,d,l??"<",a)}let u=!1,p,y="";if(r instanceof he||"eEfFgG%".includes(E)&&E!==""){E&&!"eEfFgG%n".includes(E)&&h();let w=st(r);u=w<0||Object.is(w,-0),p=Jn(w,E==="n"?"g":E,x===void 0?null:+x,!!f),(E==="E"||E==="G"||E==="F")&&(p=p.toUpperCase()),g&&(p=yr(p,g))}else{if(E===""&&typeof r=="boolean"&&!d&&!o&&!g)return Ie(r);x!==void 0&&m("ValueError","Precision not allowed in integer format specifier");let w=typeof r=="boolean"?+r:r;(E==="s"||E&&!"bcdnoxX".includes(E))&&h(),u=w<0,u&&(w=-w),E==="c"?((u||w>1114111)&&m("OverflowError","%c arg not in range(0x110000)"),p=String.fromCodePoint(Number(w)),l??="<"):"box".includes(E)&&E||E==="X"?(p=cr(w,{b:2,o:8,x:16,X:16}[E]),g===","&&m("ValueError",`Cannot specify ',' with '${E}'.`),g&&(p=yr(p,"_",4)),E==="X"&&(p=p.toUpperCase()),f&&(y="0"+E)):(p=Xn(w),g&&(p=yr(p,g)))}let b=u?"-":o==="+"?"+":o===" "?" ":"";if((l??">")==="="){if(g&&a==="0"&&d){let w=d-b.length-y.length;for(;Jr(p)<w;)p=p.replace(/^([0-9a-fA-F,_]+)/,L=>{let ce=L.replace(/[,_]/g,"");return yr("0"+ce,g,"boxX".includes(E)&&E?4:3)});return b+y+p}return b+y+ys(p,d-b.length-y.length,">",a||" ")}return ys(b+y+p,d,l??">",a)}function Yr(t,e,s=!1){let r=e instanceof R,n=e instanceof U?e.a:[e],i=0,a=r,l=()=>(i>=n.length&&m("TypeError","not enough arguments for format string"),n[i++]),o="",f=0,c=/%(?:\(([^)]*)\))?([-+ #0]*)(\*|\d+)?(?:\.(\*|\d+))?[hlL]?([\s\S])?/g,d;for(;d=c.exec(t);){o+=t.slice(f,d.index),f=c.lastIndex;let[,g,x,E,h,u]=d;if(u===void 0&&m("ValueError","incomplete format"),u==="%"){o+="%";continue}E==="*"&&(E=l()),h==="*"&&(h=l());let p;g!==void 0?(r||m("TypeError","format requires a mapping"),p=e.get(g),p===void 0&&m("KeyError",g),a=!0):p=(r&&n.length===1&&i===0,l());let y=x.includes("-"),_=x.includes("0")&&!y,b=x.includes("+")?"+":x.includes(" ")?" ":"",w;if(u==="s"||u==="r"||u==="a")w=s&&(p instanceof q||p instanceof ne)?Ae(p.b):u==="s"?Ie(p):u==="r"?re(p):bs(p),h!==void 0&&(w=w.slice(0,+h)),w=ys(w,+(E??0),y?"<":">");else if(u==="c")w=typeof p=="string"?p:Q(p)?String.fromCodePoint(Number(p)):m("TypeError","%c requires int or char"),w=ys(w,+(E??0),y?"<":">");else if("diuxXo".includes(u)){let S=T(p);if((!ft(S)||S instanceof he&&"xXo".includes(u))&&m("TypeError","xXo".includes(u)?`%${u} format: an integer is required, not ${I(p)}`:`%${u} format: a real number is required, not ${I(p)}`),S instanceof he&&(S=ts(S.v)),w=It(S,`${y?"<":_?"":">"}${b}${x.includes("#")?"#":""}${_&&h===void 0?"0":""}${E??""}${"xXo".includes(u)?u:"d"}`),h!==void 0){let L=It(S,`${b}${"xXo".includes(u)?u:"d"}`),ce=/^([+\- ]?)(.*)$/.exec(L);w=ys(ce[1]+ce[2].padStart(+h,"0"),+(E??0),y?"<":">")}}else if("eEfFgG".includes(u)){let S=T(p);ft(S)||m("TypeError",`must be real number, not ${I(p)}`),w=It(S,`${y?"<":_?"":">"}${b}${x.includes("#")?"#":""}${_?"0":""}${E??""}.${h??6}${u}`)}else m("ValueError",`unsupported format character '${u}' (0x${u.charCodeAt(0).toString(16)}) at index ${c.lastIndex-1}`);o+=w}return i<n.length&&!a&&m("TypeError","not all arguments converted during string formatting"),o+t.slice(f)}function Zr(t,e,s,r){let n=0,i=!1,a=(o,f)=>{let c="";for(let d=0;d<o.length;){let g=o[d];if(g==="{"){if(o[d+1]==="{"){c+="{",d+=2;continue}let x=1,E=d+1;for(;E<o.length&&x;E++)o[E]==="{"?x++:o[E]==="}"&&x--;x&&m("ValueError",d+1>=o.length?"Single '{' encountered in format string":"expected '}' before end of string"),c+=l(o.slice(d+1,E-1),f),d=E}else if(g==="}"){if(o[d+1]==="}"){c+="}",d+=2;continue}m("ValueError","Single '}' encountered in format string")}else{let x=d;for(;x<o.length&&o[x]!=="{"&&o[x]!=="}";)x++;c+=o.slice(d,x),d=x}}return c},l=(o,f)=>{f>1&&m("ValueError","Max string recursion exceeded");let c=/^((?:\[[^\]]*\]|[^!:[])*)(?:!([^:]*))?(?::([\s\S]*))?$/.exec(o);c||m("ValueError","expected '}' before end of string");let d=/^([^.[]*)((?:\.[^.[]+|\[[^\]]+\])*)$/.exec(c[1]);d||m("ValueError","Only '.' or '[' may follow ']' in format field specifier");let g;d[1]===""?(i&&m("ValueError","cannot switch from manual field specification to automatic field numbering"),g=s[n++],g===void 0&&m("IndexError",`Replacement index ${n-1} out of range for positional args tuple`)):/^\d+$/.test(d[1])?(n&&m("ValueError","cannot switch from automatic field numbering to manual field specification"),i=!0,g=s[+d[1]],g===void 0&&m("IndexError",`Replacement index ${+d[1]} out of range for positional args tuple`)):(g=r?.get(d[1]),g===void 0&&m("KeyError",d[1]));for(let x of d[2].match(/\.[^.[]+|\[[^\]]+\]/g)??[])g=x[0]==="."?t.getattr(g,x.slice(1)):t.getitem(g,/^\[\d+\]$/.test(x)?+x.slice(1,-1):x.slice(1,-1));return c[2]!==void 0&&(c[2]==="r"?g=re(g):c[2]==="s"?g=Ie(g):c[2]==="a"?g=bs(g):m("ValueError",c[2]?`Unknown conversion specifier '${c[2]}'`:"end of string while looking for conversion specifier")),It(g,c[3]?a(c[3],f+1):"")};return a(e,0)}var ks=/[\ud800-\udfff]/,Wt=t=>ks.test(t)?[...t]:t,ws=t=>ks.test(t)?[...t].length:t.length,z=(t,e)=>{if(typeof t=="number")return t;if(typeof t=="boolean")return+t;let s=T(t);if(typeof s=="number")return s;if(typeof s=="bigint")return s>0n?9007199254740991:-9007199254740991;let r=X(le(t),"__index__");if(r)return z(be.vm.callSync(r,[t]));m("TypeError",e??`'${I(t)}' object cannot be interpreted as an integer`)};function Xt(t,e){let s=t.step===null?1:z(t.step,"slice indices must be integers or None or have an __index__ method");s===0&&m("ValueError","slice step cannot be zero");let r=(n,i,a,l)=>{if(n===null)return i;let o=z(n,"slice indices must be integers or None or have an __index__ method");return o<0&&(o+=e),o<a?a:o>l?l:o};return s>0?[r(t.start,0,0,e),r(t.stop,e,0,e),s]:[r(t.start,e-1,-1,e-1),r(t.stop,-1,-1,e-1),s]}function Rs(t,e){let[s,r,n]=Xt(e,t.length);if(n===1)return t.slice(s,Math.max(s,r));let i=[];if(n>0)for(let a=s;a<r;a+=n)i.push(t[a]);else for(let a=s;a>r;a+=n)i.push(t[a]);return typeof t=="string"?i.join(""):t instanceof Uint8Array?Uint8Array.from(i):i}var kr=(t,e)=>{e=Math.max(0,e),t.length*e>6e7&&m("MemoryError","");let s=[];for(let r=0;r<e;r++)for(let n=0;n<t.length;n++)s.push(t[n]);return s},li=(t,e)=>{let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},wr={"|":(t,e)=>{let s=new ue(t.fz);for(let r of t.m.values())s.add(r);for(let r of e.m.values())s.add(r);return s},"&":(t,e)=>{let s=new ue(t.fz),[r,n]=t.size<=e.size?[t,e]:[e,t];for(let[i,a]of r.m)n.m.has(i)&&s.m.set(i,a);return s},"-":(t,e)=>{let s=new ue(t.fz);for(let[r,n]of t.m)e.m.has(r)||s.m.set(r,n);return s},"^":(t,e)=>{let s=new ue(t.fz);for(let[r,n]of t.m)e.m.has(r)||s.m.set(r,n);for(let[r,n]of e.m)t.m.has(r)||s.m.set(r,n);return s}},xs=(t,e,s)=>wr[t](e,s);function Kt(t,e,s){let r=$t[t];if(typeof e=="boolean"&&typeof s=="boolean"&&"&|^".includes(r))return r==="&"?e&&s:r==="|"?e||s:e!==s;if(Q(e)&&Q(s))switch(typeof e=="boolean"&&(e=+e),typeof s=="boolean"&&(s=+s),t){case 0:return Bt(e,s);case 1:return Gt(e,s);case 2:return ps(e,s);case 3:return Dn(e,s);case 4:return ms(e,s);case 5:return ir(e,s);case 6:return or(e,s);case 7:return Un(e,s);case 8:return zn(e,s);case 9:return Bn(e,s);case 10:return Gn(e,s);case 11:return Vn(e,s);default:return}if(ft(e)&&ft(s)){let n=st(e),i=st(s);switch(t){case 0:return M(n+i);case 1:return M(n-i);case 2:return M(n*i);case 3:return i===0&&m("ZeroDivisionError",(Q(s)||Q(e),"float division by zero")),M(n/i);case 4:return M(ar(n,i));case 5:return M(lr(n,i));case 6:return M(Wn(n,i));default:return}}if(typeof e=="string"){if(t===0){if(typeof s=="string")return e.length+s.length>53687e4&&m("MemoryError",""),e+s;m("TypeError",`can only concatenate str (not "${I(s)}") to str`)}if(t===5)return Yr(e,s);if(t===2&&Q(s)){let n=Math.max(0,z(s));return e.length*n>53687e4&&m("MemoryError",""),e.repeat(n)}t===2&&m("TypeError",`can't multiply sequence by non-int of type '${I(s)}'`);return}if(typeof s=="string"&&Q(e)&&t===2)return Kt(2,s,e);if(e===null||typeof e!="object"){if(t===2&&s!==null&&typeof s=="object"&&Q(e)&&(s instanceof _e||s instanceof U||s instanceof q||s instanceof ne))return Kt(2,s,e);if(e!==null||!(s instanceof ee||s instanceof Nt)||t!==10)return}if(e instanceof _e){if(t===0){if(s instanceof _e)return V(e.a.concat(s.a));m("TypeError",`can only concatenate list (not "${I(s)}") to list`)}if(t===2){if(Q(s))return V(kr(e.a,z(s)));m("TypeError",`can't multiply sequence by non-int of type '${I(s)}'`)}return}if(e instanceof U){if(t===0){if(s instanceof U)return new U(e.a.concat(s.a));m("TypeError",`can only concatenate tuple (not "${I(s)}") to tuple`)}if(t===2){if(Q(s))return new U(kr(e.a,z(s)));m("TypeError",`can't multiply sequence by non-int of type '${I(s)}'`)}return}if(e instanceof q||e instanceof ne){let n=e.constructor;if(t===0){if(s instanceof q||s instanceof ne)return new n(li(e.b,s.b));m("TypeError",`can't concat ${I(s)} to ${I(e)}`)}return t===2&&Q(s)?new n(Uint8Array.from(kr(e.b,z(s)))):t===5?new n(new TextEncoder().encode(Yr(String.fromCharCode(...e.b),s,!0))):void 0}if(t>=9&&t<=11||t===1){let n=r;if(e instanceof ue&&s instanceof ue)return wr[n](e,s);if(e instanceof gt&&e.k!=="values"&&(s instanceof ue||s instanceof gt)||e instanceof ue&&s instanceof gt){let i=a=>a instanceof ue?a:ue.from(Fs(a));return wr[n](i(e),i(s))}if(t===10&&e instanceof R&&s instanceof R){let i=e.copy();for(let[a,l]of s.items())i.set(a,l);return i}if(t===10&&(e instanceof ee||e instanceof Nt||e===null)){let i=a=>a instanceof Nt&&a.o?.rep?.()==="Union"?a.a:[a];return new Nt({rep:()=>"Union",cls:k.type},[...i(e),...i(s)])}}}var Qr=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor","matmul"];function*St(t,e,s,r,n){let i=le(s),a=le(r);if(n){let o=X(i,`__i${Qr[e]}__`);if(o){let f=yield*t.callG(o,[s,r]);if(f!==yt)return f}else{let f=Uo(e,s,r);if(f!==void 0)return f;if(s instanceof _e&&e===0)return s.a.push(...yield*t.toArr(r)),s}}if(!i.native||!a.native){let o=X(i,`__${Qr[e]}__`),f=X(a,`__r${Qr[e]}__`),c=f&&i!==a&&Le(a,i);if(c){let d=yield*t.callG(f,[r,s]);if(d!==yt)return d}if(o){let d=yield*t.callG(o,[s,r]);if(d!==yt)return d}if(f&&!c&&i!==a){let d=yield*t.callG(f,[r,s]);if(d!==yt)return d}}let l=!i.native&&i.alloc===k.object.alloc&&s.v===void 0||!a.native&&r.v===void 0&&r instanceof de?void 0:Kt(e,T(s),T(r));if(l!==void 0)return l;m("TypeError",`unsupported operand type(s) for ${$t[e]==="**"?"** or pow()":$t[e]}${n&&$t[e]!=="**"?"=":""}: '${I(s)}' and '${I(r)}'`)}function Uo(t,e,s){if(e instanceof _e){if(t===0){if(s instanceof _e||s instanceof U){let r=s.a,n=r.length;for(let i=0;i<n;i++)e.a.push(r[i]);return e}return}if(t===2&&Q(s))return e.a=kr(e.a,z(s)),e}else{if(e instanceof ue&&!e.fz&&s instanceof ue&&(t===1||t>=9&&t<=11))return e.m=new Map(wr[$t[t]](e,s).m),e.o=null,e;if(e instanceof R&&t===10&&s instanceof R){for(let[r,n]of s.items())e.set(r,n);return e}else if(e instanceof ne&&t===0&&(s instanceof q||s instanceof ne))return e.b=li(e.b,s.b),e}}var ke=Symbol("tail");function Lt(t,e,s){if(typeof e=="string"){if(typeof s=="number"){let r=Wt(e),n=r[s<0?s+r.length:s];return n===void 0&&m("IndexError","string index out of range"),n}if(s instanceof ht){let r=Wt(e),n=Rs(r,s);return typeof n=="string"?n:n.join("")}if(typeof s=="boolean")return Lt(t,e,+s);if(Q(T(s)))return Lt(t,e,Number(T(s)));m("TypeError",`string indices must be integers, not '${I(s)}'`)}if(e!==null&&typeof e=="object"){if(!e.cls.native){let r=X(e.cls,"__getitem__");if(r)return t.tail=[r,[e,s]],ke}if(e instanceof _e||e instanceof U){let r=e.a;if(typeof s=="number"){let n=r[s<0?s+r.length:s];return n===void 0&&m("IndexError",`${e instanceof _e?"list":"tuple"} index out of range`),n}if(s instanceof ht)return e instanceof _e?V(Rs(r,s)):new U(Rs(r,s));if(Q(T(s))||X(le(s),"__index__"))return Lt(t,e,z(s));m("TypeError",`${e instanceof _e?"list":"tuple"} indices must be integers or slices, not ${I(s)}`)}if(e instanceof R){let r=e.get(s);if(r!==void 0)return r;let n=X(e.cls,"__missing__");if(n)return t.tail=[n,[e,s]],ke;m("KeyError",s)}if(e instanceof q||e instanceof ne){if(s instanceof ht)return new e.constructor(Rs(e.b,s));let r=z(s,`byte indices must be integers or slices, not ${I(s)}`),n=e.b[r<0?r+e.b.length:r];return n===void 0&&m("IndexError",e instanceof q?"index out of range":"bytearray index out of range"),n}if(e instanceof mt){if(s instanceof ht){let[n,i,a]=Xt(s,e.n);return new mt(e.start+n*e.step,e.start+i*e.step,e.step*a)}let r=z(s,`range indices must be integers or slices, not ${I(s)}`);return r<0&&(r+=e.n),(r<0||r>=e.n)&&m("IndexError","range object index out of range"),e.at(r)}if(e.getitem)return e.getitem(s);if(e instanceof ee){let r=e.cls!==k.type&&X(e.cls,"__getitem__");if(r)return t.tail=[r,[e,s]],ke;let n=Se(e,"__class_getitem__");if(n)return t.tail=[n.f??n,[e,s]],ke;if([k.list,k.dict,k.tuple,k.set,k.frozenset,k.type].includes(e)||e.generic)return new Nt(e,s instanceof U?s.a:[s]);m("TypeError",`type '${e.name}' is not subscriptable`)}if(e.v!==void 0&&e instanceof de)return Lt(t,e.v,s)}m("TypeError",`'${I(e)}' object is not subscriptable`)}function is(t,e,s,r){if(e!==null&&typeof e=="object"){if(!e.cls.native){let n=X(e.cls,"__setitem__");if(n)return t.tail=[n,[e,s,r]],ke}if(e instanceof _e){if(s instanceof ht){let i=be.vm.arr(r,"can only assign an iterable"),[a,l,o]=Xt(s,e.a.length);if(o===1)e.a=[...e.a.slice(0,a),...i,...e.a.slice(Math.max(a,l))];else{let f=[];for(let c=a;o>0?c<l:c>l;c+=o)f.push(c);f.length!==i.length&&m("ValueError",`attempt to assign sequence of size ${i.length} to extended slice of size ${f.length}`),f.forEach((c,d)=>{e.a[c]=i[d]})}return null}let n=z(s,`list indices must be integers or slices, not ${I(s)}`);return n<0&&(n+=e.a.length),(n<0||n>=e.a.length)&&m("IndexError","list assignment index out of range"),e.a[n]=r,null}if(e instanceof R)return e.set(s,r),null;if(e instanceof ne){if(s instanceof ht){let a=r instanceof q||r instanceof ne?[...r.b]:be.vm.arr(r),[l,o]=Xt(s,e.b.length);return e.b=Uint8Array.from([...e.b.slice(0,l),...a,...e.b.slice(Math.max(l,o))]),null}let n=z(s);n<0&&(n+=e.b.length),(n<0||n>=e.b.length)&&m("IndexError","bytearray index out of range");let i=z(r);return(i<0||i>255)&&m("ValueError","byte must be in range(0, 256)"),e.b[n]=i,null}if(e.setitem)return e.setitem(s,r),null}m("TypeError",`'${I(e)}' object does not support item assignment`)}function Es(t,e,s){if(e!==null&&typeof e=="object"){let r=X(e.cls,"__delitem__");if(r)return t.tail=[r,[e,s]],ke;if(e instanceof R)return e.del(s)||m("KeyError",s),null;if(e instanceof _e){if(s instanceof ht){let[i,a,l]=Xt(s,e.a.length),o=new Set;for(let f=i;l>0?f<a:f>a;f+=l)o.add(f);return e.a=e.a.filter((f,c)=>!o.has(c)),null}let n=z(s,`list indices must be integers or slices, not ${I(s)}`);return n<0&&(n+=e.a.length),(n<0||n>=e.a.length)&&m("IndexError","list assignment index out of range"),e.a.splice(n,1),null}if(e instanceof ne){let n=[...e.b];if(s instanceof ht){let[i,a]=Xt(s,n.length);n.splice(i,Math.max(0,a-i))}else n.splice(z(s)<0?z(s)+n.length:z(s),1);return e.b=Uint8Array.from(n),null}if(e.delitem)return e.delitem(s),null}m("TypeError",`'${I(e)}' object doesn't support item deletion`)}function qt(t,e,s){if(typeof e=="string"){let r=T(s);return typeof r!="string"&&m("TypeError",`'in <string>' requires string as left operand, not ${I(s)}`),e.includes(r)}if((e===null||typeof e!="object")&&m("TypeError",`argument of type '${I(e)}' is not iterable`),!e.cls.native){let r=X(e.cls,"__contains__");if(r)return B(t.callSync(r,[e,s]))}if(e instanceof _e||e instanceof U){if(typeof s=="string"){for(let r of e.a)if(r===s||typeof r=="object"&&r!==null&&Ce(r,s))return!0;return!1}for(let r of e.a)if(r===s||Ce(r,s))return!0;return!1}if(e instanceof R||e instanceof ue)return e.has(s);if(e instanceof gt)return si(e,s);if(e instanceof q||e instanceof ne){if(Q(s)){let r=z(s);return(r<0||r>255)&&m("ValueError","byte must be in range(0, 256)"),e.b.includes(r)}return s instanceof q||s instanceof ne||m("TypeError",`a bytes-like object is required, not '${I(s)}'`),String.fromCharCode(...e.b).includes(String.fromCharCode(...s.b))}if(e instanceof mt){if(s instanceof he&&Number.isInteger(s.v)&&(s=s.v),!Q(s))return!1;let r=Number(s);if(e.n===0)return!1;let n=(r-e.start)/e.step;return Number.isInteger(n)&&n>=0&&n<e.n}if(e.contains)return e.contains(s);if(e.v!==void 0&&e instanceof de)return qt(t,e.v,s)}function Ds(t,e){if(t===3)return!B(e);let s=typeof e=="boolean"?+e:T(e);if(t===0){if(typeof s=="number")return s===0?0:-s;if(typeof s=="bigint")return tt(-s);if(s instanceof he)return M(-s.v)}else if(t===1){if(ft(s))return s}else if(Q(s))return typeof s=="number"&&Math.abs(s)<2147483648?~s:tt(~Ze(s))}function Jt(t){if(typeof t=="string")return ws(t);if(!(t===null||typeof t!="object")){if(!t.cls.native){let e=X(t.cls,"__len__");if(e){let s=be.vm.callSync(e,[t]);return Q(s)||m("TypeError",`'${I(s)}' object cannot be interpreted as an integer`),s<0&&m("ValueError","__len__() should return >= 0"),s}}if(t instanceof _e||t instanceof U)return t.a.length;if(t instanceof R||t instanceof ue)return t.size;if(t instanceof q||t instanceof ne)return t.b.length;if(t instanceof mt)return t.n;if(t instanceof gt)return t.dict.size;if(t.len)return t.len();if(t.v!==void 0&&t instanceof de)return Jt(t.v)}}var br=(t,e,s)=>{let r=t.m.values(),n=t.size,i=!1;return new oe(()=>{if(i)return j;t.size!==n&&(i=!0,m("RuntimeError",t instanceof ue?"Set changed size during iteration":"dictionary changed size during iteration"));let a=r.next();return a.done?(i=!0,j):e(a.value)},s)};function Ns(t,e){if(typeof e=="string"){let s=Wt(e),r=0;return new oe(()=>r<s.length?s[r++]:j,"str_ascii_iterator")}if((e===null||typeof e!="object")&&m("TypeError",`'${I(e)}' object is not iterable`),e instanceof oe||e instanceof Et)return e;if(!e.cls.native){let s=X(e.cls,"__iter__");if(s){let r=t.callSync(s,[e]);return r instanceof oe||r instanceof Et||r&&typeof r=="object"&&(Se(r.cls,"__next__")||r.nx)||m("TypeError",`iter() returned non-iterator of type '${I(r)}'`),r}if(s===null&&m("TypeError",`'${I(e)}' object is not iterable`),e instanceof de&&X(e.cls,"__getitem__")){let r=0,n=Se(e.cls,"__getitem__");return new oe(()=>{try{return t.callSync(n,[e,r++])}catch(i){if(i instanceof D&&(Le(i.exc.cls,k.IndexError)||Le(i.exc.cls,k.StopIteration)))return j;throw i}},"iterator")}}if(e instanceof _e){let s=0;return new oe(()=>s<e.a.length?e.a[s++]:(s=1/0,j),"list_iterator")}if(e instanceof U){let s=e.a,r=0;return new oe(()=>r<s.length?s[r++]:j,"tuple_iterator")}if(e instanceof mt){let{start:s,step:r,n}=e,i=0;return new oe(()=>i<n?s+r*i++:j,"range_iterator")}if(e instanceof R)return br(e,s=>s[0],"dict_keyiterator");if(e instanceof ue){let s=e.order(),r=e.size,n=0;return new oe(()=>(e.size!==r&&n<s.length&&m("RuntimeError","Set changed size during iteration"),n<s.length?s[n++]:j),"set_iterator")}if(e instanceof gt)return e.k==="keys"?br(e.dict,s=>s[0],"dict_keyiterator"):e.k==="values"?br(e.dict,s=>s[1],"dict_valueiterator"):br(e.dict,s=>new U([s[0],s[1]]),"dict_itemiterator");if(e instanceof q||e instanceof ne){let s=0;return new oe(()=>s<e.b.length?e.b[s++]:j,"bytes_iterator")}if(e.iter)return e.iter();if(e.nx)return e;if(e instanceof ee&&e.cls!==k.type){let s=X(e.cls,"__iter__");if(s)return t.callSync(s,[e])}if(e.v!==void 0&&e instanceof de)return Ns(t,e.v);m("TypeError",`'${e instanceof ee?"type":I(e)}' object is not iterable`)}function bt(t){if(t!==null){if(typeof t=="string")return typeof Wt(t)=="string"?t.split(""):Wt(t);if(typeof t=="object"&&!(!t.cls?.native&&t.cls&&X(t.cls,"__iter__"))){if(t instanceof _e||t instanceof U)return t.a;if(t instanceof R)return t.keys();if(t instanceof ue)return t.order();if(t instanceof gt)return Fs(t);if(t instanceof q||t instanceof ne)return Array.from(t.b);if(t instanceof mt&&t.n<1e6){let e=new Array(t.n);for(let s=0;s<t.n;s++)e[s]=t.start+t.step*s;return e}}}}var Us=class{constructor(e,s,r){this.f=e,this.a=s,this.kw=r}},os=class{constructor(e,s,r){this.gen=e,this.val=s,this.exc=r}},Ue=class{constructor(e){Object.assign(this,e)}},Yt=Symbol("tick"),vs=class{constructor(e,s){this.code=e,this.pc=0,this.sp=0,this.S=[],this.L=null,this.C=null,this.G=s,this.N=null,this.B=null,this.H=null,this.back=null,this.mode=0,this.jt=0,this.retv=void 0,this.g=void 0,this.inp=void 0,this.exc=null,this.gen=null,this.base=!1,this.depth=0,this.fn=null,this.line=0,this.req=void 0}},K=(t,e,s,r,n)=>new Fe(t,r,{min:e,max:s??e,...n}),zo=new Set(["int","print","open","round","pow","compile"]);function Ge(t,e,s,r={}){let n=[],i=!1,a=0,l=-1,o=-1;for(let x of e.split(/\s+/).filter(Boolean)){if(x==="/"){a=n.length;continue}if(x==="*"){i=!0;continue}if(x.startsWith("**")){o=n.length,n.push({n:x.slice(2)});continue}if(x[0]==="*"){l=n.length,n.push({n:x.slice(1)}),i=!0;continue}let[E,h]=x.split("=");n.push({n:E,kwo:i,d:h===void 0?void 0:h in r?r[h]:{None:null,True:!0,False:!1}[h]??(h==="None"?null:/^-?\d+$/.test(h)?+h:h==="''"?"":h==="' '"?" ":h),opt:h!==void 0})}let f=n.map((x,E)=>E).filter(x=>!n[x].kwo&&x!==l&&x!==o),c=(x,E)=>{let h=new Array(n.length).fill(void 0);x.length>f.length&&l<0&&m("TypeError",f.length?`${t}() takes ${n.some(u=>u.opt)?"at most":"exactly"} ${f.length} argument${f.length>1?"s":""} (${x.length} given)`:`${t}() takes no positional arguments`);for(let u=0;u<f.length&&u<x.length;u++)h[f[u]]=x[u];if(l>=0&&(h[l]=x.slice(f.length)),o>=0&&(h[o]=new R),E)for(let[u,p]of E.items()){let y=n.findIndex((_,b)=>_.n===u&&b>=a&&b!==l&&b!==o);if(y<0){o<0&&m("TypeError",zo.has(t)?`'${u}' is an invalid keyword argument for ${t}()`:`${t}() got an unexpected keyword argument '${u}'`),h[o].set(u,p);continue}h[y]!==void 0&&m("TypeError",`argument for ${t}() given by name ('${u}') and position (${f.indexOf(y)+1})`),h[y]=p}for(let u=0;u<n.length;u++)h[u]===void 0&&(n[u].opt?h[u]=n[u].d:u!==l&&u!==o&&m("TypeError",`${t}() missing required argument '${n[u].n}' (pos ${u+1})`));return h},d=s.constructor.name==="GeneratorFunction";return new Fe(t,d?function*(x,E,h){return yield*s(c(x,E),h)}:(x,E,h)=>s(c(x,E),h),{kw:!0})}var Hr=t=>`${t} argument${t===1?"":"s"}`,fi=t=>t.map(e=>`'${e}'`).reduce((e,s,r,n)=>r===0?s:r===n.length-1?n.length>2?`${e}, and ${s}`:`${e} and ${s}`:`${e}, ${s}`,""),ci=class{constructor(e){this.host=e,this.th=null,this.threads=[],this.tail=null,this.nf=null,this.n=1e3,this.deadline=1/0,this.dbg=null,this.nest=0,this.maxdepth=1e3,this.seed=1,this.builtins=null,this.modules=new R,this.path=new _e([]),this.steps=0,this.warned=new Set}attr(e,s){if(e instanceof ee)return this.cattr(e,s);if(e instanceof ss){let l=le(e.o)===e.o?.cls&&e.o instanceof ee&&Le(e.o,e.c)?e.o.mro:le(e.o).mro;for(let o=l.indexOf(e.c)+1;o<l.length;o++){let f=l[o].d.m.get(s);if(f)return this.bind(f[1],e.o,le(e.o))}return}let r=le(e),n=Se(r,s);if(n!=null&&n instanceof Tt)return n.g===null&&m("AttributeError",`property '${s}' of '${r.name}' object has no getter`),this.tail=[n.g,[e]],ke;let i=e!==null&&typeof e=="object";if(i&&n instanceof de&&X(n.cls,"__set__")&&X(n.cls,"__get__"))return this.tail=[Se(n.cls,"__get__"),[n,e,r]],ke;if(i&&e.d instanceof R){let l=e.d.m.get(s);if(l!==void 0)return l[1]}if(n!==void 0)return this.bind(n,e,r);if(e instanceof Me&&e.f instanceof $e&&e.f.d instanceof R){let l=e.f.d.m.get(s);if(l!==void 0)return l[1]}let a=this.special(e,s,r);if(a!==void 0)return a;if(!r.native){let l=X(r,"__getattr__");if(l)return this.tail=[l,[e,s]],ke}}bind(e,s,r){if(e instanceof $e)return new Me(s,e);if(e instanceof Fe)return e.stat||!e.owner?e:new Me(s,e);if(e instanceof Ft)return e.f;if(e instanceof hs)return new Me(r,e.f);if(e instanceof Tt&&e.g)return this.tail=[e.g,[s]],ke;if(e instanceof de){let n=X(e.cls,"__get__");if(n)return this.tail=[n,[e,s,r]],ke}return e}special(e,s,r){if(s==="__class__")return r;for(let n of r.mro)if(n.gs&&Object.hasOwn(n.gs,s))return n.gs[s](e);if(s==="__dict__")return e instanceof lt?e.d:e!==null&&typeof e=="object"&&(!r.native||e.d)?e.d??=new R:void 0;if(s==="__doc__")return Se(r,"__doc__")??null;if(s==="__module__"&&!(e instanceof $e))return r.mod}cattr(e,s){let r=e.cls!==k.type?Se(e.cls,s):void 0;if(r instanceof Tt)return this.tail=[r.g,[e]],ke;let n=Se(e,s);if(n!==void 0)return n instanceof Ft?n.f:n instanceof hs?new Me(e,n.f):n instanceof Fe&&n.cm?new Me(e,n):n instanceof de&&X(n.cls,"__get__")?(this.tail=[Se(n.cls,"__get__"),[n,null,e]],ke):n;switch(s){case"__name__":return e.name;case"__qualname__":return e.qual;case"__module__":return e.mod;case"__mro__":return new U([...e.mro]);case"__bases__":return new U([...e.bases]);case"__base__":return e.bases[0]??null;case"__dict__":return e.d;case"__doc__":return null;case"__class__":return e.cls;case"__annotations__":{let l=e.d.get(s);if(!l){if(e.native)return;l=new R,e.d.set(s,l)}return l}case"mro":return K("mro",0,0,()=>new _e([...e.mro]));case"__subclasses__":return K("__subclasses__",0,0,()=>new _e([...e.subs??[]]));case"__abstractmethods__":return e.abs?ue.from(e.abs,!0):void 0}if(r!==void 0)return this.bind(r,e,e.cls);let i=Se(k.type,s);if(i!==void 0)return this.bind(i,e,e.cls);let a=e.cls!==k.type&&X(e.cls,"__getattr__");if(a)return this.tail=[a,[e,s]],ke}noattr(e,s){let r=e instanceof lt?`module '${e.name}' has no attribute '${s}'`:e instanceof ee?`type object '${e.name}' has no attribute '${s}'`:`'${e instanceof ss?"super":I(e)}' object has no attribute '${s}'`,n=ie("AttributeError",e instanceof lt&&e.loading&&e.d.get("__file__")?`partially initialized module '${e.name}' has no attribute '${s}' (most likely due to a circular import)`:r);throw n.an=s,n.ao=e,new D(n)}getattr(e,s,r){let n=this.attr(e,s);if(n===ke){let[i,a]=this.tail;if(r===void 0)return this.callSync(i,a);try{return this.callSync(i,a)}catch(l){if(l instanceof D&&Le(l.exc.cls,k.AttributeError))return r;throw l}}if(n===void 0){if(r!==void 0)return r;this.noattr(e,s)}return n}setattr(e,s,r){if(e instanceof ee){e.native&&m("TypeError",`cannot set '${s}' attribute of immutable type '${e.name}'`);let i=e.cls!==k.type&&X(e.cls,"__setattr__");return i?(this.tail=[i,[e,s,r]],ke):(s==="__name__"?e.name=r:s==="__qualname__"?e.qual=r:s==="__module__"&&(e.mod=r),e.d.set(s,r),be.ver++,null)}let n=le(e);if(!n.native){let i=X(n,"__setattr__");if(i)return this.tail=[i,[e,s,r]],ke}return this.setraw(e,s,r,n)}setraw(e,s,r,n=le(e)){let i=Se(n,s);if(i instanceof Tt)return i.s===null&&m("AttributeError",`property '${s}' of '${n.name}' object has no setter`),this.tail=[i.s,[e,r]],ke;if(i instanceof de&&X(i.cls,"__set__"))return this.tail=[Se(i.cls,"__set__"),[i,e,r]],ke;if(s==="__class__"&&e instanceof de)return e.cls=r,null;for(let a of n.mro)if(a.ss&&Object.hasOwn(a.ss,s))return a.ss[s](e,r),null;return(e===null||typeof e!="object"||(n.native||n.kit)&&!(e instanceof lt||e instanceof $e||e instanceof nt||e.free))&&(i!==void 0&&!(i instanceof de)&&m("AttributeError",`'${n.name}' object attribute '${s}' is read-only`),this.noattr(e,s)),n.slots&&!n.slots.has(s)&&this.noattr(e,s),(e.d??=new R).set(s,r),null}delattr(e,s){if(e instanceof ee)return e.d.del(s)||this.noattr(e,s),be.ver++,null;let r=le(e),n=X(r,"__delattr__");if(n)return this.tail=[n,[e,s]],ke;let i=Se(r,s);return i instanceof Tt?(i.del||m("AttributeError",`property '${s}' of '${r.name}' object has no deleter`),this.tail=[i.del,[e]],ke):((e===null||typeof e!="object"||!e.d||!e.d.del(s))&&this.noattr(e,s),null)}getitem(e,s){let r=Lt(this,e,s);return r===ke?this.callSync(...this.tail):r}setitem(e,s,r){let n=is(this,e,s,r);return n===ke?this.callSync(...this.tail):n}enter(e,s,r){if(e instanceof $e){let i=this.frame(e,s,r);if(e.code.gen){let a=new Et(i,e.name,e.qual);return i.gen=a,a}this.nf=i;return}if(e instanceof Fe)return this.native(e,s,r);if(e instanceof Me)return s.unshift(e.self),this.enter(e.f,s,r);if(e instanceof ee)return this.construct(e,s,r);if(e instanceof Nt)return this.enter(e.o,s,r);if(e instanceof Ft)return this.enter(e.f,s,r);let n=e!==null&&typeof e=="object"?X(e.cls,"__call__"):void 0;if(n)return this.enter(n,[e,...s],r);if(e?.call)return this.native(e.call,s,r);m("TypeError",`'${I(e)}' object is not callable`)}native(e,s,r){let n=s.length;if(r!=null&&r.size&&!e.kw&&m("TypeError",`${e.owner&&!e.stat?e.owner.name+".":""}${e.name}() takes no keyword arguments`),n<e.min||n>e.max){let a=e.owner&&!e.stat?1:0,l=n-a,o=e.min-a,f=e.max-a,c=a?`${e.owner.name}.${e.name}`:e.name;a&&n===0&&m("TypeError",`unbound method ${c}() needs an argument`),f===0&&m("TypeError",`${c}() takes no arguments (${l} given)`),o===f&&m("TypeError",f===1?`${c}() takes exactly one argument (${l} given)`:`${e.name} expected ${Hr(f)}, got ${l}`),m("TypeError",l<o?`${e.name} expected at least ${Hr(o)}, got ${l}`:`${e.name} expected at most ${Hr(f)}, got ${l}`)}let i=e.f(s,r,this);return e.gen?this.start(i):i===void 0?null:i}start(e){let s=e.next();if(s.done)return s.value===void 0?null:s.value;let r=new vs(null,null);r.g=e,r.req=s.value,this.nf=r}*callG(e,s,r){return e instanceof Fe&&!e.gen?this.native(e,s,r):yield new Us(e,s,r)}callSync(e,s,r){let n=this.th,i=this.enter(e,s,r);if(i!==void 0)return i;let a=this.nf,l=n.f;a.back=l,a.base=!0,a.mode=0,a.depth=(l?.depth??0)+1,a.depth>this.maxdepth&&m("RecursionError","maximum recursion depth exceeded"),n.f=a;let o=this.deadline;this.nest||(this.syncEnd=performance.now()+4e3),this.nest++;try{return this.run(n,!0)}finally{this.nest--,n.f=l,this.deadline=o}}frame(e,s,r){let n=e.code,i=new vs(n,e.g);i.fn=e;let a=i.L=new Array(n.nvars),l=s.length,o=n.argc;if(l===o&&!r&&n.kwonly===0&&!n.star&&!n.kw)for(let f=0;f<l;f++)a[f]=s[f];else this.bindArgs(e,n,a,s,r);if(n.cells.length){let f=i.C=new Array(n.cells.length);for(let c=0;c<n.ncells;c++)f[c]=new dr(void 0);for(let c=n.ncells;c<f.length;c++)f[c]=e.cells[c-n.ncells];if(n.cellargs)for(let[c,d]of n.cellargs)f[d].v=a[c]}return i}bindArgs(e,s,r,n,i){let a=n.length,l=s.argc,o=e.qual,f=s.vars,c=l+s.kwonly+(s.star?1:0);for(let E=0;E<Math.min(a,l);E++)r[E]=n[E];s.star&&(r[l+s.kwonly]=new U(n.slice(l)));let d=null;s.kw&&(r[c]=d=new R);let g=e.defs.length;if(i)for(let[E,h]of i.items()){let u=f.indexOf(E);if(u<0||u>=l+s.kwonly||u<s.posonly){if(d){d.set(E,h);continue}u>=0&&u<s.posonly&&m("TypeError",`${o}() got some positional-only arguments passed as keyword arguments: '${E}'`),m("TypeError",`${o}() got an unexpected keyword argument '${E}'`)}r[u]!==void 0&&m("TypeError",`${o}() got multiple values for argument '${E}'`),r[u]=h}if(a>l&&!s.star){let E=s.kwonly?f.slice(l,l+s.kwonly).filter((h,u)=>r[l+u]!==void 0).length:0;m("TypeError",`${o}() takes ${g?`from ${l-g} to ${l}`:l} positional argument${l===1&&!g?"":"s"} but ${E?`${a} positional argument${a===1?"":"s"} (and ${E} keyword-only argument${E===1?"":"s"}) were`:`${a} ${a===1?"was":"were"}`} given`)}let x=[];for(let E=0;E<l;E++)if(r[E]===void 0){let h=E-(l-g);h>=0?r[E]=e.defs[h]:x.push(f[E])}x.length&&m("TypeError",`${o}() missing ${x.length} required positional argument${x.length>1?"s":""}: ${fi(x)}`);for(let E=l;E<l+s.kwonly;E++)if(r[E]===void 0){let h=e.kwd?.get(f[E]);h!==void 0?r[E]=h:x.push(f[E])}x.length&&m("TypeError",`${o}() missing ${x.length} required keyword-only argument${x.length>1?"s":""}: ${fi(x)}`)}construct(e,s,r){if(e.cls!==k.type){let n=X(e.cls,"__call__");if(n)return this.enter(n,[e,...s],r)}return this.build(e,s,r)}build(e,s,r){if(e===k.type){if(s.length===1&&!r?.size)return le(s[0]);if(s.length===3)return this.start(k.type.make3(this,s,r));m("TypeError","type() takes 1 or 3 arguments")}if((e.native||e.kit)&&e.make)return this.native(e.make,s,r);e.abs?.length&&m("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${e.abs.length>1?"s":""} ${e.abs.map(o=>`'${o}'`).join(", ")}`);let n=X(e,"__new__");if(n)return this.start(this.buildG(e,s,r,n));let i=Se(e,"__init__"),a;if(e.alloc)a=e.alloc(e,s);else{let o=e.mro.find(f=>f.make||f.alloc);return(!o||e.native)&&m("TypeError",`cannot create '${e.name}' instances`),this.start(this.primG(e,o,s,r,i))}if(i===void 0||i===k.object.d.get("__init__")){if(s.length||r?.size){if(e.mro.some(o=>o===k.BaseException))return r?.size&&m("TypeError",`${e.name}() takes no keyword arguments`),a;m("TypeError",`${e.name}() takes no arguments`)}return a}if(i instanceof $e){let o=this.frame(i,[a,...s],r);o.retv=a,this.nf=o;return}let l=this.enter(i,[a,...s],r);return l===void 0&&(this.nf.retv=a),l===void 0?void 0:a}*buildG(e,s,r,n){let i=yield*this.callG(n instanceof Ft?n.f:n,[e,...s],r);if(Vt(i,e)){let a=Se(le(i),"__init__");a!==void 0&&a!==k.object.d.get("__init__")&&(yield*this.callG(a,[i,...s],r))}return i}*primG(e,s,r,n,i){let a=i instanceof $e,l=yield*this.callG(s.make,a&&s.kit?[]:r,a?null:n),o=this.wrapPrim(e,l);return a&&(yield*this.callG(i,[o,...r],n)),o}wrapPrim(e,s){if(s instanceof U){let n=new U(s.a);return n.cls=e,n.d=null,n}if(s instanceof ue){let n=new ue(s.fz);return n.m=s.m,n.cls=e,n}if(s instanceof de)return s.cls=e,s;let r=new de(e);return r.v=s,r}iter(e){return Ns(this,e)}*next(e){if(e instanceof oe)return e.gen?yield*e.nx():e.nx();if(e instanceof Et)return yield new os(e,null,null);if(e?.nx)return e.nx();let s=e!==null&&typeof e=="object"?Se(e.cls,"__next__"):void 0;s||m("TypeError",`'${I(e)}' object is not an iterator`);try{return yield*this.callG(s,[e])}catch(r){if(r instanceof D&&Le(r.exc.cls,k.StopIteration))return this.stopv=r.exc.args[0]??null,j;throw r}}*toArr(e){let s=bt(e);if(s)return s;let r=this.iter(e),n=[],i,a=0;if(r instanceof oe&&!r.gen){for(;(i=r.nx())!==j;)n.push(i),(++a&16383)===0&&(yield Yt,a>3e7&&m("MemoryError",""));return n}for(;(i=yield*this.next(r))!==j;)n.push(i),++a>3e7&&m("MemoryError","");return n}arr(e,s){let r=bt(e);if(r)return r;let n;try{n=this.iter(e)}catch(i){throw s&&i instanceof D&&Le(i.exc.cls,k.TypeError)&&m("TypeError",s),i}if(n instanceof oe&&!n.gen){let i=[],a;for(;(a=n.nx())!==j;)i.push(a),i.length>3e7&&m("MemoryError","");return i}return this.callSync(Go,[n]).a}deliver(e,s,r,n){if(e.g!==void 0){e.inp=r;return}s===0?e.S[e.sp++]=r:s===2&&(r===j?(e.sp--,e.pc=n):e.S[e.sp++]=r)}resume(e,s,r){let n=e.f;if(e.st==="run"&&m("ValueError","generator already executing"),e.st==="done"){if(r)throw r;return j}if(e.st==="new"){if(r)throw e.st="done",r;s!==null&&m("TypeError","can't send non-None value to a just-started generator")}else r||(n.S[n.sp++]=s);r&&(n.exc=r),e.st="run",this.nf=n}handled(e){for(;e;e=e.back)if(e.H!==null&&e.H.length)return e.H[e.H.length-1];return null}run(e,s){let r=e.f,n=0,i=0;for(be.vm=this,this.th=e;;)try{if(e.pend!==null&&!s){let a=e.pend;if(e.pend=null,r.g!==void 0&&r.req instanceof Ue&&(r.req=void 0),r.g!==void 0)r.exc=a;else throw n=r.pc,i=r.sp,a}for(;;){if(r.g!==void 0){let h=r.req;if(r.req=void 0,h===void 0){let p;if(r.exc!==null){let y=r.exc;r.exc=null,p=r.g.throw(y)}else{let y=r.inp;r.inp=void 0,p=r.g.next(y)}if(p.done){let y=p.value===void 0?null:p.value;r.retv!==void 0&&(y=r.retv);let _=r.back,b=r.mode,w=r.jt;if(r.base)return e.f=_,s?y:(e.done=!0,e.val=y,1);r=e.f=_,this.deliver(_,b,y,w);continue}h=p.value}if(h instanceof Us||h instanceof os){let p;try{p=h instanceof Us?this.enter(h.f,h.a,h.kw):this.resume(h.gen,h.val,h.exc)}catch(y){r.exc=this.toErr(y);continue}if(p!==void 0){r.inp=p;continue}}else if(h instanceof Zt)this.nf=h.f;else if(h===Yt){if(r.inp=void 0,performance.now()>this.deadline)if(s)this.late();else return 0;continue}else{if(h instanceof Ue)return s&&m("RuntimeError","this call cannot wait here in the simulation"),r.req=void 0,e.wait=h,0;throw new Error("bad request from a built-in function")}let u=this.nf;u.back=r,u.base=!1,u.mode=0,u.depth=r.depth+1,u.depth>this.maxdepth&&m("RecursionError","maximum recursion depth exceeded"),r=e.f=u;continue}let a=r.code,l=a.ops,o=r.S,f=r.L,c=a.consts,d=a.names;n=r.pc,i=r.sp;let g,x=0,E=0;if(r.exc!==null){let h=r.exc;throw r.exc=null,h}e:for(;;){let h=l[n+1],u;switch(l[(n+=2)-2]){case 1:o[i++]=c[h];continue;case 2:u=f[h],u===void 0&&this.unbound(a.vars[h]),o[i++]=u;continue;case 3:f[h]=o[--i];continue;case 4:f[h]===void 0&&this.unbound(a.vars[h]),f[h]=void 0;continue;case 5:{let p=d[h],y=r.G.m.get(p)??this.builtins.m.get(p);y===void 0&&this.noname(p,r),o[i++]=y[1];continue}case 6:r.G.set(d[h],o[--i]);continue;case 7:r.G.del(d[h])||this.noname(d[h],r);continue;case 8:{let p=d[h],y=(r.N!==null?r.N.m.get(p):void 0)??r.G.m.get(p)??this.builtins.m.get(p);y===void 0&&this.noname(p,r),o[i++]=y[1];continue}case 9:(r.N??r.G).set(d[h],o[--i]);continue;case 10:(r.N??r.G).del(d[h])||this.noname(d[h],r);continue;case 11:if(u=r.C[h].v,u===void 0){h<a.ncells&&this.unbound(a.cells[h]);let p=ie("NameError",`cannot access free variable '${a.cells[h]}' where it is not associated with a value in enclosing scope`);throw new D(p)}o[i++]=u;continue;case 12:r.C[h].v=o[--i];continue;case 13:r.C[h].v=void 0;continue;case 14:{let p=r.N?.m.get(a.cells[h]);u=p?p[1]:r.C[h].v,u===void 0&&this.noname(a.cells[h],r),o[i++]=u;continue}case 15:i--;continue;case 16:o[i]=o[i-1],i++;continue;case 17:u=o[i-1],o[i-1]=o[i-2],o[i-2]=u;continue;case 18:u=o[i-1],o[i-1]=o[i-2],o[i-2]=o[i-3],o[i-3]=u;continue;case 19:{let p=o[--i];if(u=this.attr(p,d[h]),u===void 0&&this.noattr(p,d[h]),u===ke&&(u=this.enter(this.tail[0],this.tail[1],null),u===void 0))break;o[i++]=u;continue}case 20:{let p=o[--i],y=o[--i];if(this.setattr(p,d[h],y)===ke&&(u=this.enter(this.tail[0],this.tail[1],null),u===void 0)){x=1;break}continue}case 21:if(this.delattr(o[--i],d[h])===ke&&(u=this.enter(this.tail[0],this.tail[1],null),u===void 0)){x=1;break}continue;case 22:{let p=o[i-1],y=d[h],_=le(p);if(!(p instanceof ee)&&!(p instanceof ss)){let b=Se(_,y);if((b instanceof $e||b instanceof Fe&&b.owner&&!b.stat)&&!(p!==null&&typeof p=="object"&&p.d instanceof R&&p.d.m.has(y))){o[i-1]=b,o[i++]=p;continue}}u=this.attr(p,y),u===void 0&&this.noattr(p,y),u===ke&&(u=this.callSync(this.tail[0],this.tail[1])),o[i-1]=u,o[i++]=void 0;continue}case 23:{let p=i-h,y,_=o[p-1];if(_===void 0){y=new Array(h);for(let b=0;b<h;b++)y[b]=o[p+b]}else{y=new Array(h+1),y[0]=_;for(let b=0;b<h;b++)y[b+1]=o[p+b]}if(i=p-2,u=this.enter(o[i],y,null),u===void 0)break;o[i++]=u;continue}case 24:{let p=new Array(h);i-=h;for(let y=0;y<h;y++)p[y]=o[i+y];if(u=this.enter(o[--i],p,null),u===void 0)break;o[i++]=u;continue}case 25:{let p=o[--i],y=new R,_=p.length;i-=h;let b=o.slice(i,i+h-_);for(let w=0;w<_;w++)y.set(p[w],o[i+h-_+w]);if(u=this.enter(o[--i],b,y),u===void 0)break;o[i++]=u;continue}case 26:{let p=h?o[--i]:null,y=o[--i].a;if(u=this.enter(o[--i],y,p),u===void 0)break;o[i++]=u;continue}case 27:{let p=o[--i],y=o[i-1];if(typeof p=="number"&&y instanceof _e&&p>=0&&p<y.a.length){o[i-1]=y.a[p];continue}if(i--,u=Lt(this,y,p),u===ke&&(u=this.enter(this.tail[0],this.tail[1],null),u===void 0))break;o[i++]=u;continue}case 28:{let p=o[--i],y=o[--i],_=o[--i];if(is(this,y,p,_)===ke&&(u=this.enter(this.tail[0],this.tail[1],null),u===void 0)){x=1;break}continue}case 29:{let p=o[--i],y=o[--i];if(Es(this,y,p)===ke&&(u=this.enter(this.tail[0],this.tail[1],null),u===void 0)){x=1;break}continue}case 30:{let p=o[--i],y=o[--i];o[i-1]=new ht(o[i-1],y,p);continue}case 31:case 32:{let p=o[--i],y=o[--i];if(typeof y=="number"&&typeof p=="number"){if(h===0){o[i++]=Bt(y,p);continue}if(h===1){o[i++]=Gt(y,p);continue}if(h===2){o[i++]=ps(y,p);continue}}else if(h===0&&typeof y=="string"&&typeof p=="string"&&y.length+p.length<5e8){o[i++]=y+p;continue}else if(y instanceof he&&p instanceof he&&h<3){o[i++]=new he(h===0?y.v+p.v:h===1?y.v-p.v:y.v*p.v);continue}if(u=this.start(St(this,h,y,p,l[n-2]===32)),u===void 0)break;o[i++]=u;continue}case 33:{let p=o[--i];if(u=Ds(h,p),u===void 0){let y=X(le(p),["__neg__","__pos__","__invert__"][h]);if(y||m("TypeError",`bad operand type for unary ${"-+~"[h]}: '${I(p)}'`),u=this.enter(y,[p],null),u===void 0)break}o[i++]=u;continue}case 34:{let p=o[--i],y=o[--i];if(typeof y=="number"&&typeof p=="number")switch(h){case 0:o[i++]=y===p;continue;case 1:o[i++]=y!==p;continue;case 2:o[i++]=y<p;continue;case 3:o[i++]=y<=p;continue;case 4:o[i++]=y>p;continue;case 5:o[i++]=y>=p;continue}switch(h){case 0:u=Ce(y,p);break;case 1:{let _=y!==null&&typeof y=="object"?X(y.cls,"__ne__"):void 0;u=_?this.callSync(_,[y,p]):!Ce(y,p);break}case 6:case 7:{let _=qt(this,p,y);if(_===void 0){if(u=this.start(this.inG(p,y,h===7)),u===void 0)break}else u=h===6===_;break}case 8:u=y===p||di(y,p);break;case 9:u=!(y===p||di(y,p));break;default:u=ct(hr[h],y,p)}if(u===void 0)break;o[i++]=u;continue}case 35:if(h<n&&--this.n<0&&(this.n=1e3,performance.now()>this.deadline))if(s)this.late();else return r.pc=h,r.sp=i,0;n=h;continue;case 36:u=o[--i],(u===!1||u!==!0&&!B(u))&&(n=h);continue;case 37:u=o[--i],(u===!0||u!==!1&&B(u))&&(n=h);continue;case 38:u=o[i-1],u===!1||u!==!0&&!B(u)?n=h:i--;continue;case 39:u=o[i-1],u===!0||u!==!1&&B(u)?n=h:i--;continue;case 40:o[i-1]=Ns(this,o[i-1]);continue;case 41:{let p=o[i-1];if(p instanceof oe&&!p.gen){u=p.nx(),u===j?(i--,n=h):o[i++]=u;continue}if(x=2,E=h,p instanceof Et?u=this.resume(p,null,null):u=this.start(this.next(p)),u===void 0)break;x=0,u===j?(i--,n=h):o[i++]=u;continue}case 42:i-=h,o[i]=new U(o.slice(i,i+h)),i++;continue;case 43:i-=h,o[i]=new _e(o.slice(i,i+h)),i++;continue;case 44:{i-=h;let p=new ue;for(let y=0;y<h;y++)p.add(o[i+y]);o[i++]=p;continue}case 83:{i-=h;let p=new ue;p.lit=!0;for(let y=0;y<h;y++)p.add(o[i+y]);o[i++]=p;continue}case 45:{i-=h*2;let p=new R;for(let y=0;y<h;y++)p.set(o[i+y*2],o[i+y*2+1]);o[i++]=p;continue}case 46:u=o[--i],o[i-h].a.push(u);continue;case 47:u=o[--i],o[i-h].add(u);continue;case 48:{u=o[--i];let p=o[--i];o[i-h].set(p,u);continue}case 49:{let p=o[--i],y=bt(p);if(y){let _=o[i-1].a;for(let b=0;b<y.length;b++)_.push(y[b]);continue}if(u=this.start(this.extG(o[i-1],p,h)),u===void 0){x=1;break}continue}case 50:{let p=o[--i];for(let y of this.arr(p))o[i-1].add(y);continue}case 51:{let p=o[--i];p instanceof R||m("TypeError",`'${I(p)}' object is not a mapping`);for(let[y,_]of p.items())o[i-1].set(y,_);continue}case 52:{let p=o[--i];p instanceof R||m("TypeError",`argument after ** must be a mapping, not ${I(p)}`);for(let[y,_]of p.items())typeof y!="string"&&m("TypeError","keywords must be strings"),o[i-1].has(y)&&m("TypeError",`got multiple values for keyword argument '${y}'`),o[i-1].set(y,_);continue}case 53:o[i-1]=new U(o[i-1].a);continue;case 54:{let p=o[--i],y=p instanceof _e||p instanceof U?p.a:this.unpack(p,h);y.length!==h&&m("ValueError",y.length>h?`too many values to unpack (expected ${h})`:`not enough values to unpack (expected ${h}, got ${y.length})`);for(let _=h-1;_>=0;_--)o[i++]=y[_];continue}case 55:{let p=o[--i],y=this.unpack(p,-1),_=h&255,b=h>>8;y.length<_+b&&m("ValueError",`not enough values to unpack (expected at least ${_+b}, got ${y.length})`);for(let w=0;w<b;w++)o[i++]=y[y.length-1-w];o[i++]=new _e(y.slice(_,y.length-b));for(let w=_-1;w>=0;w--)o[i++]=y[w];continue}case 56:{let p=h&4?o[--i]:"",y=o[--i],_=h&3;_===1?y=Ie(y):_===2?y=re(y):_===3&&(y=bs(y)),o[i++]=typeof y=="string"&&p===""?y:It(y,p);continue}case 57:{i-=h;let p="";for(let y=0;y<h;y++)p+=o[i+y];o[i++]=p;continue}case 58:{let p=o[--i],y=new Array(h);for(let L=h-1;L>=0;L--)y[L]=r.C[o[--i]];if(p.kind==="class"){o[i++]=new $e(p,r.G,[],null,null,y);continue}let _=o[--i],b=o[--i],w=o[--i],S=new $e(p,r.G,w.a,b.size?b:null,_,y);o[i++]=S;continue}case 59:{let p=o[--i],y=o[--i],_=o[--i];if(u=this.start(this.classG(_,c[h],y.a,p,r)),u===void 0)break;o[i++]=u;continue}case 60:{if(u=o[--i],this.dbg!==null&&!s&&this.dbg.ret&&!r.told&&this.dbg.ret(r,u,e))return r.told=!0,o[i++]=u,r.pc=n-2,r.sp=i,0;let p=r.gen;p!==null&&(p.st="done",p.ret=u,u=j),r.retv!==void 0&&(u!==null&&m("TypeError",`__init__() should return None, not '${I(u)}'`),u=r.retv);let y=r.back;if(r.base)return e.f=y,s?u:(e.done=!0,e.val=u,1);let _=r.mode,b=r.jt;r.back=null,r=e.f=y,_===3?(y.S[y.sp-1]=p.ret,y.pc+=2):this.deliver(y,_,u,b);break e}case 61:{for(u=o[--i],r.pc=n,r.sp=i;;){r.gen.st="susp";let p=r.back,y=r.mode,_=r.jt;if(r.back=null,r=e.f=p,y!==3){this.deliver(p,y,u,_);break}}break e}case 62:{let p=o[--i],y=o[i-1];if(y instanceof Et){if(n-=2,u=this.resume(y,p,null),u===j){o[i-1]=y.ret,n+=2;continue}x=3;break}if(u=y instanceof oe&&!y.gen?y.nx():this.callSync(ui,[y]),u===j){o[i-1]=this.stopv??null;continue}for(n-=2,o[i++]=u,r.pc=n,r.sp=i-1;;){r.gen.st="susp";let _=r.back,b=r.mode,w=r.jt;if(r.back=null,r=e.f=_,b!==3){this.deliver(_,b,u,w);break}}break e}case 63:(r.B??=[]).push({t:h,sp:i,h:r.H===null?0:r.H.length});continue;case 82:(r.B??=[]).push({t:h,sp:i-1,h:r.H===null?0:r.H.length});continue;case 64:r.B.pop();continue;case 65:(r.H??=[]).push(o[i-1]);continue;case 66:r.H.pop();continue;case 67:{let p=o[--i],y=o[i-1];u=!1;for(let _ of p instanceof U?p.a:[p])if((!(_ instanceof ee)||!Le(_,k.BaseException))&&m("TypeError","catching classes that do not inherit from BaseException is not allowed"),Le(y.cls,_)){u=!0;break}o[i++]=u;continue}case 68:{let p=new D(o[--i]);throw p.seen=!0,p.re=!0,p}case 69:{let p=h===2?o[--i]:void 0;if(h===0){let _=this.handled(r);_||m("RuntimeError","No active exception to reraise");let b=new D(_);throw b.seen=!0,b.re=!0,b}let y=o[--i];if(y instanceof ee&&Le(y,k.BaseException)&&(y=this.callSync(y,[])),y instanceof nt||m("TypeError","exceptions must derive from BaseException"),p!==void 0){let _=p;_ instanceof ee&&Le(_,k.BaseException)&&(_=this.callSync(_,[])),_!==null&&!(_ instanceof nt)&&m("TypeError","exception causes must derive from BaseException"),y.cause=_,y.sup=!0}throw new D(y)}case 70:{let p=o[--i],y=le(p),_=Se(y,"__enter__"),b=Se(y,"__exit__");(!_||!b)&&m("TypeError",`'${y.name}' object does not support the context manager protocol${_?" (missed __exit__ method)":""}`),o[i++]=new Me(p,b),o[i++]=new Me(p,_);continue}case 71:if(u=this.enter(o[--i],[null,null,null],null),u===void 0)break;o[i++]=u;continue;case 72:{let p=o[i-1];if(u=this.enter(o[i-2],[p.cls,p,new gs(p.tb??[])],null),u===void 0)break;o[i++]=u;continue}case 73:{let[p,y,_]=c[h];if(u=this.start(this.importG(p,y,_,r.G)),u===void 0)break;o[i++]=u;continue}case 74:{let p=o[i-1],y=d[h];if(y[0]==="*"){u=this.modules.get(y.slice(1)),o[i++]=u;continue}u=this.attr(p,y),u===ke&&(u=this.callSync(...this.tail)),u===void 0&&(u=this.modules.get(`${p.name}.${y}`),u===void 0&&this.noimport(p,y)),o[i++]=u;continue}case 75:{let p=o[--i],y=p.d.get("__all__");for(let[_,b]of p.d.items())(y?Ce(!0,qt(this,y,_)):_[0]!=="_")&&(r.N??r.G).set(_,b);continue}case 76:if(r.line=h,this.dbg!==null&&!s&&this.dbg(r,h,e))return r.pc=n,r.sp=i,0;if(--this.n<0&&(this.n=1e3,performance.now()>this.deadline))if(s)this.late();else return r.pc=n,r.sp=i,0;continue;case 77:{let p=o[--i].a,y=o[--i],_=c[h],b=new Array(_.n);if(u=this.match(_.p,y,p,b),u)for(let w=0;w<_.n;w++)o[i++]=b[w];o[i++]=u;continue}case 78:{u=o[--i];let p=r.N??r.G,y=p.get("__annotations__");y||p.set("__annotations__",y=new R),y.set(d[h],u);continue}case 79:u=o[--i],u!==null&&(this.builtins.set("_",u),this.show(re(u)+`
`));continue;case 80:o[i]=o[i-2],o[i+1]=o[i-1],i+=2;continue;case 81:o[i++]=k.AssertionError;continue;default:throw new Error("operation "+l[n-2])}g=this.nf,r.pc=n,r.sp=i,g.back=r,g.base=!1,g.mode=x,g.jt=E,g.depth=r.depth+1,g.depth>this.maxdepth&&(g.gen&&(g.gen.st="done"),m("RecursionError","maximum recursion depth exceeded")),r=e.f=g;break}}}catch(a){let l=this.toErr(a);if(!l.seen){l.seen=!0;let o=this.handled(r);if(o&&o!==l.exc){let f=o,c=!1;for(let d=0;f&&d<50;f=f.ctx,d++)f.ctx===l.exc&&(f.ctx=null,c=!0);l.exc.ctx=o}}for(;;){if(r.g!==void 0){if(l.into===r){r.exc=l,l.into=null;break}}else{if(l.re)l.re=!1;else{let c=Bo(r,n);r.code.comp?l.cpos??=c:(l.cpos&&(c=l.cpos,l.cpos=null),(l.exc.tb??=[]).unshift({code:r.code,pos:c,G:r.G,f:r,L:r.L}),l.exc.tb.length>3e3&&(l.exc.tb.length=3e3))}if(r.B!==null&&r.B.length){let c=r.B.pop();r.H!==null&&(r.H.length=c.h),r.sp=c.sp,r.S[r.sp++]=l.exc,r.pc=c.t,r.exc=null;break}if(r.gen!==null&&(r.gen.st="done",Le(l.exc.cls,k.StopIteration))){let c=ie("RuntimeError","generator raised StopIteration");c.cause=c.ctx=l.exc,c.sup=!0,c.tb=[l.exc.tb[0]],l=new D(c),l.seen=!0}}let o=r.back;if(r.base){if(e.f=o,s)throw l;return e.done=!0,e.err=l,1}r.back=null;let f=r.mode===3;r=e.f=o,r.g!==void 0?l.into=r:(n=r.pc+(f?2:0),i=r.sp)}}}late(){performance.now()>this.syncEnd&&m("RuntimeError","this took too long, so the simulation stopped it")}toErr(e){if(e instanceof D)return e;if(e instanceof RangeError)return new D(/call stack/.test(e.message)?ie("RecursionError","maximum recursion depth exceeded"):ie("MemoryError"));if(this.host.strict)throw e;return console.error(e),new D(ie("SystemError",`the simulation has a problem here: ${e.message}`))}unbound(e){let s=ie("UnboundLocalError",`cannot access local variable '${e}' where it is not associated with a value`);throw new D(s)}noname(e,s){let r=ie("NameError",`name '${e}' is not defined`);throw r.nn=e,r.nf=s,new D(r)}noimport(e,s){let r=e.d.get("__file__"),n=ie("ImportError",e.loading&&r?`cannot import name '${s}' from partially initialized module '${e.name}' (most likely due to a circular import) (${r})`:`cannot import name '${s}' from '${e.name}' (${r??"unknown location"})`);throw n.im=e,n.in=s,n.d=new R,new D(n)}unpack(e,s){let r=bt(e);if(r)return r;if(s<0)return this.arr(e,`cannot unpack non-iterable ${I(e)} object`);let n;try{n=this.iter(e)}catch(a){throw a instanceof D&&Le(a.exc.cls,k.TypeError)&&m("TypeError",`cannot unpack non-iterable ${I(e)} object`),a}let i=[];for(let a=0;a<=s;a++){let l=n instanceof oe&&!n.gen?n.nx():this.callSync(ui,[n]);if(l===j)break;i.push(l)}return i}*inG(e,s,r){let n=this.iter(e),i;for(;(i=yield*this.next(n))!==j;)if(Ce(i,s))return!r;return r}*extG(e,s,r){let n;try{n=yield*this.toArr(s)}catch(i){throw r&&i instanceof D&&Le(i.exc.cls,k.TypeError)&&/not iterable/.test(i.exc.args[0])&&m("TypeError",`Value after * must be an iterable, not ${I(s)}`),i}for(let i of n)e.a.push(i);return null}match(e,s,r,n){switch(e.k){case"_":return!0;case"=":return e.is?s===r[e.i]:Ce(s,r[e.i]);case"c":return n[e.i]=s,!0;case"as":return this.match(e.p,s,r,n)?(n[e.i]=s,!0):!1;case"|":return e.v.some(i=>this.match(i,s,r,n));case"[":{if(!(s instanceof _e||s instanceof U||s instanceof mt))return!1;let i=s instanceof mt?bt(s):s.a,a=e.v.findIndex(o=>o.k==="*");if(a<0)return i.length===e.v.length&&e.v.every((o,f)=>this.match(o,i[f],r,n));let l=e.v.length-a-1;if(i.length<a+l)return!1;for(let o=0;o<a;o++)if(!this.match(e.v[o],i[o],r,n))return!1;for(let o=0;o<l;o++)if(!this.match(e.v[a+1+o],i[i.length-l+o],r,n))return!1;return e.v[a].i>=0&&(n[e.v[a].i]=new _e(i.slice(a,i.length-l))),!0}case"{":{if(!(s instanceof R))return!1;for(let i=0;i<e.keys.length;i++){let a=s.get(r[e.keys[i]]);if(a===void 0||!this.match(e.v[i],a,r,n))return!1}if(e.rest>=0){let i=s.copy();for(let a of e.keys)i.del(r[a]);n[e.rest]=i}return!0}case"C":{let i=r[e.i];if(i instanceof ee||m("TypeError","called match pattern must be a class"),!Vt(s,i))return!1;let a=e.pos;if(a.length&&[k.int,k.str,k.float,k.bool,k.bytes,k.list,k.dict,k.tuple,k.set,k.frozenset,k.bytearray].includes(i)){if(a.length>1&&m("TypeError",`${i.name}() accepts 1 positional sub-pattern (${a.length} given)`),!this.match(a[0],s,r,n))return!1;a=[]}let l=a.length?Se(i,"__match_args__")?.a??[]:[];a.length>l.length&&m("TypeError",`${i.name}() accepts ${l.length} positional sub-pattern${l.length===1?"":"s"} (${a.length} given)`);for(let[o,f]of[...a.map((c,d)=>[l[d],c]),...e.kws]){let c=this.getattr(s,o,j);if(c===j||!this.match(f,c,r,n))return!1}return!0}}}*classG(e,s,r,n,i){r=[...r];for(let E=0;E<r.length;E++)r[E]instanceof Nt&&(r[E]=r[E].o),r[E]?.asBase&&(r[E]=r[E].asBase);r=r.filter(E=>E!==k.Generic||r.length===1),r.length||r.push(k.object);let a=n.get("metaclass");n.del("metaclass");for(let E of r){if(!(E instanceof ee)){let h=le(E);m("TypeError",h===k.module?"module() takes at most 2 arguments (3 given)":h===k.int?"int() takes at most 2 arguments (3 given)":`${h.name}() argument 2 must be str, not tuple`)}E.final&&m("TypeError",`type '${E.name}' is not an acceptable base type`),(!a||E.cls!==a&&Le(E.cls,a))&&(a=E.cls)}let l=new R,o=this.frame(e,[],null);o.N=l;let f=e.code.cells.indexOf("__class__");yield new Zt(o);let c=[s,new U(r),l],d,g=X(a,"__new__");g?d=yield*this.callG(g instanceof Ft?g.f:g,[a,...c],n):d=this.mkclass(a,s,r,l);let x=X(a,"__init__");return x&&(yield*this.callG(x,[d,...c],n)),f>=0&&e.code.ncells>f&&(o.C[f].v=d),d instanceof ee&&(yield*this.finish(d,n,!!g)),d}*finish(e,s){for(let[r,n]of e.d.items())if(n instanceof de){let i=X(n.cls,"__set_name__");i&&(yield*this.callG(i,[n,e,r]))}for(let r of e.mro.slice(1))if(r.d.has("__init_subclass__")&&!r.native){let n=r.d.get("__init_subclass__");yield*this.callG(n.f??n,[e],s);return}s?.size&&m("TypeError",`${e.name}.__init_subclass__() takes no keyword arguments`)}mkclass(e,s,r,n){let i=new ee(s,r,{meta:e});for(let[f,c]of n.items())i.d.set(f,c);i.qual=n.get("__qualname__")??s,i.d.del("__qualname__"),i.mod=n.get("__module__")??"builtins";let a=r.filter(f=>f!==k.object&&f.native&&![k.Generic].includes(f));{let f=i.mro.find(c=>(c.native||c.kit)&&c!==k.object&&c!==k.Generic&&(c.make||c.alloc));i.alloc=f?f.alloc:k.object.alloc,!i.alloc&&!f?.make&&(i.alloc=k.object.alloc)}a.length>1&&a.some(f=>f.alloc!==a[0].alloc||!f.alloc&&f.mro.find(c=>c.make)!==a[0].mro.find(c=>c.make))&&m("TypeError","multiple bases have instance lay-out conflict");for(let f of["__new__"]){let c=i.d.get(f);c instanceof $e&&i.d.set(f,new Ft(c))}for(let f of["__init_subclass__","__class_getitem__"]){let c=i.d.get(f);c instanceof $e&&i.d.set(f,new hs(c))}i.d.has("__eq__")&&!i.d.has("__hash__")&&i.d.set("__hash__",null);let l=i.d.get("__slots__");l!==void 0&&r.every(f=>f.native||f.slots)&&(i.slots=new Set([...typeof l=="string"?[l]:this.arr(l),...r.flatMap(f=>[...f.slots??[]])]),i.slots.has("__dict__")&&(i.slots=null));let o=[];for(let f of i.mro)for(let[c,d]of f.d.items())Se(i,c)===d&&(d?.d?.get?.("__isabstractmethod__")||d instanceof Tt&&d.g?.d?.get("__isabstractmethod__")||d?.f?.d?.get?.("__isabstractmethod__"))&&(o.includes(c)||o.push(c));o.length&&i.mro.some(f=>f.isabc)&&(i.abs=o.sort()),n.get("__isabc__")&&(i.isabc=!0);for(let f of r)f.native||(f.subs??=[]).push(i);return i}show(e){this.host.out(e)}thread(e,s,r,n={}){let i={f:null,wait:null,pend:null,done:!1,val:null,err:null,daemon:!1,...n},a=this.th;this.th=i;try{let l=this.enter(e,s,r);if(l!==void 0)i.done=!0,i.val=l;else{let o=this.nf;o.back=null,o.base=!0,o.mode=0,o.depth=0,i.f=o}}catch(l){i.done=!0,i.err=this.toErr(l),i.err.exc.tb??=[]}finally{this.th=a}return this.threads.push(i),i}async drive(e){let s=this.host,r=performance.now();be.vm=this;let n=i=>{let a=i.wait;if(!a)return!0;let l;if(a.promise){if(a.started||(a.started=!0,a.promise.then(o=>{a.ok=!0,a.v=o},o=>{a.bad=o,a.ok=!0}).finally(()=>s.poke?.())),!a.ok)return!1;if(a.bad){if(i.wait=null,a.bad instanceof D)i.f.exc=a.bad;else if(s.isInterrupt?.(a.bad))i.f.exc=new D(ie("KeyboardInterrupt"));else throw a.bad;return!0}l=a.v}else if(!(a.ready&&(l=a.ready())))if(a.until!==void 0&&s.now()>=a.until)l=a.val??null;else if(i.pend)l=null;else return!1;return i.wait=null,i.f.g!==void 0&&!i.f.exc&&(i.f.inp=l),!0};for(;;){let i=!1;for(let a of this.threads)if(!a.done&&n(a)){if(i=!0,this.deadline=performance.now()+(this.threads.length>1?5:16),be.vm=this,this.run(a,!1),this.deadline=1/0,a.done&&a.err&&a!==e&&this.onThreadErr?.(a),e.done)break;if(this.stopNow)throw this.stopNow}if(e.done)break;if(this.threads.length>1&&(this.threads=this.threads.filter(a=>!a.done||a===e)),i){if(performance.now()-r>12){try{await s.tick()}catch(a){this.interrupt(e,a)}r=performance.now()}}else{let a=1/0,l=[];for(let o of this.threads)o.wait&&(o.wait.until!==void 0&&(a=Math.min(a,o.wait.until)),o.wait.promise&&l.push(o.wait.promise));if(a===1/0&&!l.length){let o=new D(ie("RuntimeError","deadlock: every thread waits for another one"));e.wait=null,e.f.g!==void 0?e.f.exc=o:e.pend=o;continue}try{await s.idle(a,l)}catch(o){this.interrupt(e,o)}r=performance.now()}}return e}interrupt(e,s){if(!this.host.isInterrupt?.(s))throw s;if(e.wait=null,e.f){let r=new D(ie("KeyboardInterrupt"));e.f.g!==void 0?e.f.exc=r:e.pend=r}}},Zt=class{constructor(e){this.f=e}},di=(t,e)=>typeof t=="object"&&typeof e=="object"&&t!==null&&e!==null?t instanceof U&&e instanceof U&&!t.a.length&&!e.a.length:!1,Bo=(t,e)=>t.code.pos[(e>>1)-1]??[t.line||t.code.first,0,t.line,0],Go=new Fe("arr",function*([t],e,s){let r=[],n;for(;(n=yield*s.next(t))!==j;)r.push(n),r.length>3e7&&m("MemoryError","");return new _e(r)},{max:1}),ui=new Fe("next1",function*([t],e,s){return yield*s.next(t)},{max:1}),en=t=>(t.fixed||(t.fixed=!0,t.consts=t.consts.map(e=>e===void 0?ur:e!==null&&typeof e=="object"&&!Array.isArray(e)?e.fl!==void 0?new he(e.fl):e.by!==void 0?new q(De(e.by)):e instanceof Rt?en(e):e:e)),t);var H=(t,e={},s=null)=>{let r=new lt(t);return r.d.set("__doc__",s),_i(r,e),r},_i=(t,e)=>{for(let[s,r]of Object.entries(e))r instanceof Fe&&!r.owner&&!r.mod&&(r.mod=t.name),r instanceof ee&&r.mod==="builtins"&&!k[r.name]&&(r.mod=t.name),t.d.set(s,r);return t},te=t=>Object.fromEntries(Object.entries(t).map(([e,s])=>[e,Array.isArray(s)?Ge(e,s[0],s[1],s[2]):s]));function we(t,e,{make:s,m:r={},get:n={},set:i={},base:a=k.object,free:l,stat:o={}}={}){let f=new ee(t,[a],{native:!1,mod:e,alloc:null});f.kit=!0,s&&(f.make=Ge(t,s[0],s[1],s[2]));for(let[c,d]of Object.entries(r)){let g=Ge(c,"self "+d[0],d[1],d[2]);g.owner=f,f.d.set(c,g)}for(let[c,d]of Object.entries(o)){let g=Ge(c,d[0],d[1],d[2]);g.stat=!0,g.owner=f,f.d.set(c,g)}return f.gs=n,f.ss=i,f.free=l,f}var Ee=(t,e={})=>{let s=new de(t);return t.free&&(s.free=!0),Object.assign(s,e)},it=(t,e,s=k.Exception)=>new ee(t,[s],{native:!0,mod:e,alloc:s.alloc}),zs=t=>R.of(t),Ya=(t,...e)=>{throw new D(ie(t,...e))};function jt(t,e,s,r={}){let n=new ee(t,[k.tuple],{native:!0,mod:e,alloc:null});return n.gs={...Object.fromEntries(s.map((i,a)=>[i,l=>l.a[a]])),...r},n.d.set("_fields",new U(s)),(i,a={})=>{let l=new U(i);return l.cls=n,Object.assign(l,a),l.rep=null,Object.defineProperty(l,"rep",{value:a.rep??(()=>`${e==="builtins"?"":e+"."}${t}(${s.slice(0,a.show??99).map((o,f)=>`${o}=${pi(i[f])}`).join(", ")})`)}),l}}var pi=String,Za=t=>{pi=t},ot=(t,e)=>(t.exc.tb=[...e.map(([s,r,n,i,a,l])=>{let o=a===void 0?0:i.indexOf(a);return{code:{file:s[0]==="<"?s:"/usr/lib/python3.12/"+s,name:n,src:i?Object.assign([],{[r-1]:"    "+i}):null,vars:[],cells:[],first:r},pos:a===void 0?[r,4,r,4+(i??"").length]:[r,4+o,r,4+o+(l??a).length]}}),...t.exc.tb??[]],t);var mi={"+":"Add","-":"Sub","*":"Mult","/":"Div","//":"FloorDiv","%":"Mod","**":"Pow","<<":"LShift",">>":"RShift","|":"BitOr","^":"BitXor","&":"BitAnd","@":"MatMult"},Vo={"==":"Eq","!=":"NotEq","<":"Lt","<=":"LtE",">":"Gt",">=":"GtE",is:"Is","is not":"IsNot",in:"In","not in":"NotIn"},Wo={not:"Not","-":"USub","+":"UAdd","~":"Invert"},Z=(t,e,s)=>G(t,V(Object.entries(e).flat()),s?.l??null,s?.c??null,s?.el??s?.l??null,s?.ec??s?.c??null),Ts=t=>Z(t,{}),Pe=(t,e)=>V((t??[]).map(e)),Bs=t=>Ts(t);function hi(t,e){let s=n=>Z("arg",{arg:n,annotation:t.ann?.[n]?Qe(t.ann[n]):null},e),r=t.pos??[];return Z("arguments",{posonlyargs:Pe(r,s),args:Pe(t.args.filter(n=>!r.includes(n)),s),vararg:t.star?s(t.star):null,kwonlyargs:Pe(t.kwonly,s),kw_defaults:Pe(t.kwdefs,Qe),kwarg:t.kw?s(t.kw):null,defaults:Pe(t.defs,Qe)})}var tn=t=>Pe(t,e=>Z("comprehension",{target:Qe(e.target,"Store"),iter:Qe(e.it),ifs:Pe(e.ifs,s=>Qe(s)),is_async:0})),Gs=(t,e)=>Z("Constant",{value:t,kind:null},e),gi=(t,e)=>Z("JoinedStr",{values:Pe(t,s=>typeof s=="string"?Gs(s,e):Z("FormattedValue",{value:Qe(s.v),conversion:s.conv?s.conv.charCodeAt(0):-1,format_spec:s.spec?gi(s.spec,s):null},s))},e);function Qe(t,e="Load"){if(t==null)return null;let s=r=>Qe(r);switch(t.k){case"Name":return Z("Name",{id:t.id,ctx:Bs(e)},t);case"Num":return Gs(t.fl!==void 0?new he(t.fl):t.v,t);case"Str":return Gs(t.v,t);case"Bytes":return Gs(new q(Uint8Array.from(t.v,r=>r.charCodeAt(0))),t);case"Const":return t.v===void 0?Z("Constant",{value:"...",kind:"Ellipsis"},t):Gs(t.v,t);case"FStr":return gi(t.v,t);case"Bin":return Z("BinOp",{left:s(t.a),op:Ts(mi[t.op]),right:s(t.b)},t);case"Un":return Z("UnaryOp",{op:Ts(Wo[t.op]),operand:s(t.v)},t);case"Bool":return Z("BoolOp",{op:Ts(t.op==="and"?"And":"Or"),values:Pe(t.v,s)},t);case"Cmp":return Z("Compare",{left:s(t.a),ops:Pe(t.ops,r=>Ts(Vo[r])),comparators:Pe(t.v,s)},t);case"Call":return Z("Call",{func:s(t.f),args:Pe(t.args,s),keywords:Pe(t.kws,r=>Z("keyword",{arg:r.name??null,value:s(r.v)},r))},t);case"Attr":return Z("Attribute",{value:s(t.v),attr:t.a,ctx:Bs(e)},t);case"Sub":return Z("Subscript",{value:s(t.v),slice:s(t.i),ctx:Bs(e)},t);case"Slice":return Z("Slice",{lower:s(t.lo),upper:s(t.hi),step:s(t.st)},t);case"List":case"Tuple":return Z(t.k,{elts:Pe(t.v,r=>Qe(r,e)),ctx:Bs(e)},t);case"Set":return Z("Set",{elts:Pe(t.v,s)},t);case"Dict":return Z("Dict",{keys:Pe(t.keys,s),values:Pe(t.v,s)},t);case"Star":return Z("Starred",{value:Qe(t.v,e),ctx:Bs(e)},t);case"Lambda":return Z("Lambda",{args:hi(t.args,t),body:s(t.body)},t);case"IfExp":return Z("IfExp",{test:s(t.test),body:s(t.yes),orelse:s(t.no)},t);case"ListComp":case"SetComp":return Z(t.k,{elt:s(t.item),generators:tn(t.gens)},t);case"GenExp":return Z("GeneratorExp",{elt:s(t.item),generators:tn(t.gens)},t);case"DictComp":return Z("DictComp",{key:s(t.item),value:s(t.val),generators:tn(t.gens)},t);case"Walrus":return Z("NamedExpr",{target:Qe(t.target,"Store"),value:s(t.v)},t);case"Yield":return Z("Yield",{value:s(t.v)},t);case"YieldFrom":return Z("YieldFrom",{value:s(t.v)},t);default:m("NotImplementedError",`ast: ${t.k} is not in the interpreter of the lab`)}}function yi(t){let e=n=>Qe(n),s=n=>Pe(n,yi),r=n=>Z("alias",{name:n.path??n.name,asname:n.as??null},n);switch(t.k){case"Expr":return Z("Expr",{value:e(t.v)},t);case"Assign":return Z("Assign",{targets:Pe(t.targets,n=>Qe(n,"Store")),value:e(t.v),type_comment:null},t);case"Aug":return Z("AugAssign",{target:Qe(t.target,"Store"),op:Ts(mi[t.op]),value:e(t.v)},t);case"Ann":return Z("AnnAssign",{target:Qe(t.target,"Store"),annotation:e(t.ann),value:e(t.v),simple:t.target.k==="Name"?1:0},t);case"Def":return Z("FunctionDef",{name:t.name,args:hi(t.args,t),body:s(t.body),decorator_list:Pe(t.decs,e),returns:e(t.ret),type_comment:null,type_params:V([])},t);case"Class":return Z("ClassDef",{name:t.name,bases:Pe(t.bases,e),keywords:Pe(t.kws,n=>Z("keyword",{arg:n.name??null,value:e(n.v)},n)),body:s(t.body),decorator_list:Pe(t.decs,e),type_params:V([])},t);case"Return":return Z("Return",{value:e(t.v)},t);case"If":return Z("If",{test:e(t.test),body:s(t.body),orelse:s(t.els)},t);case"While":return Z("While",{test:e(t.test),body:s(t.body),orelse:s(t.els)},t);case"For":return Z("For",{target:Qe(t.target,"Store"),iter:e(t.it),body:s(t.body),orelse:s(t.els),type_comment:null},t);case"With":return Z("With",{items:Pe(t.items,n=>Z("withitem",{context_expr:e(n.e),optional_vars:Qe(n.as,"Store")})),body:s(t.body),type_comment:null},t);case"Import":return Z("Import",{names:Pe(t.names,r)},t);case"From":return Z("ImportFrom",{module:t.mod||null,names:Pe(t.names,r),level:t.level},t);case"Raise":return Z("Raise",{exc:e(t.v),cause:e(t.cause)},t);case"Assert":return Z("Assert",{test:e(t.test),msg:e(t.msg)},t);case"Try":return Z("Try",{body:s(t.body),handlers:Pe(t.hs,n=>Z("ExceptHandler",{type:e(n.type),name:n.name??null,body:s(n.body)},n)),orelse:s(t.els),finalbody:s(t.fin)},t);case"Global":case"Nonlocal":return Z(t.k,{names:V(t.names)},t);case"Del":return Z("Delete",{targets:Pe(t.v.k==="Tuple"?t.v.v:[t.v],n=>Qe(n,"Del"))},t);case"Pass":case"Break":case"Continue":return Z(t.k,{},t);default:return m("NotImplementedError",`ast: ${t.k} is not in the interpreter of the lab`)}}var bi=t=>()=>H("_ast",te({literal:["s",([e],s)=>t(s.host.parseExpr(e).body,e)],tree:["s file mode",([e,s,r],n)=>{if(r==="eval")return Z("Expression",{body:Qe(n.host.parseExpr(e,s).body)});let i=n.host.parseAll(e,s);return Z("Module",{body:Pe(i.body,yi),type_ignores:V([])})}]}));var sn=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],rn=["January","February","March","April","May","June","July","August","September","October","November","December"],Re=(t,e=2,s="0")=>String(t).padStart(e,s);function Vs(t,e,{us:s=0,z:r="",Z:n="UTC"}={}){let i=new Date(e),a=i.getUTCFullYear(),l=i.getUTCMonth(),o=i.getUTCDate(),f=i.getUTCHours(),c=i.getUTCMinutes(),d=i.getUTCSeconds(),g=i.getUTCDay(),x=Math.floor((Date.UTC(a,l,o)-Date.UTC(a,0,1))/864e5)+1,E=()=>{let h=new Date(Date.UTC(a,l,o));h.setUTCDate(h.getUTCDate()+3-(g+6)%7);let u=Date.UTC(h.getUTCFullYear(),0,4);return[h.getUTCFullYear(),1+Math.round((h-u)/6048e5-(3-(new Date(u).getUTCDay()+6)%7)/7)]};return t.replace(/%([-_0^#]?)([a-zA-Z%])/g,(h,u,p)=>{let y,_=(b,w=2,S="0")=>u==="-"?String(b):Re(b,w,u==="_"?" ":S);switch(p){case"Y":y=String(a);break;case"m":y=_(l+1);break;case"d":y=_(o);break;case"e":y=_(o,2," ");break;case"H":y=_(f);break;case"I":y=_(f%12||12);break;case"k":y=_(f,2," ");break;case"l":y=_(f%12||12,2," ");break;case"M":y=_(c);break;case"S":y=_(d);break;case"f":y=Re(s,6);break;case"y":y=_(a%100);break;case"j":y=_(x,3);break;case"p":y=f<12?"AM":"PM";break;case"a":y=sn[g].slice(0,3);break;case"A":y=sn[g];break;case"b":case"h":y=rn[l].slice(0,3);break;case"B":y=rn[l];break;case"w":y=String(g);break;case"u":y=String(g||7);break;case"s":y=String(Math.floor(e/1e3));break;case"n":y=`
`;break;case"t":y="	";break;case"%":y="%";break;case"F":y=`${a}-${Re(l+1)}-${Re(o)}`;break;case"T":y=`${Re(f)}:${Re(c)}:${Re(d)}`;break;case"R":y=`${Re(f)}:${Re(c)}`;break;case"D":case"x":y=`${Re(l+1)}/${Re(o)}/${Re(a%100)}`;break;case"X":y=`${Re(f)}:${Re(c)}:${Re(d)}`;break;case"c":y=`${sn[g].slice(0,3)} ${rn[l].slice(0,3)} ${Re(o,2," ")} ${Re(f)}:${Re(c)}:${Re(d)} ${a}`;break;case"r":y=`${Re(f%12||12)}:${Re(c)}:${Re(d)} ${f<12?"AM":"PM"}`;break;case"z":y=r;break;case"Z":y=n;break;case"U":y=_(Math.floor((x+6-g)/7));break;case"W":y=_(Math.floor((x+6-(g+6)%7)/7));break;case"V":y=Re(E()[1]);break;case"G":y=String(E()[0]);break;case"C":y=Re(Math.floor(a/100));break;default:return h}return u==="^"?y.toUpperCase():y})}var Qo={};$n(Qo,{ERR:()=>_n,asExc:()=>Oi,decode:()=>Ot,dictUpdate:()=>un,encode:()=>wt,joinArr:()=>ln,oserr:()=>Ne,rev:()=>Xs,rsplit:()=>dn,sortArr:()=>ji,sortG:()=>Sr,split:()=>Tr,splitlines:()=>Ai});var Ve=(t,e,s)=>{for(let[r,n]of Object.entries(e)){let i=Array.isArray(n)?K(r,n[0]+1,n.length>2?n[1]+1:n[0]+1,n.at(-1),s):n;i instanceof Fe&&(i.name=r,i.owner=t,Object.assign(i,s)),t.d.set(r,i)}},vr=(t,e)=>{for(let[s,[r,n,i]]of Object.entries(e)){let a=Ge(s,"self "+r,n,i);a.owner=t,t.d.set(s,a)}},He=(t,e="must be str, not ")=>{let s=T(t);return typeof s!="string"&&m("TypeError",`${e}${I(t)}`),s},Xo=t=>t??null;var Si=t=>new Set([...t]),ki=(t,e)=>{if(e===null)return t.replace(/^[\s\x1c-\x1f\x85]+/,"");let s=Si(e),r=0;for(;r<t.length&&s.has(t[r]);)r++;return t.slice(r)},wi=(t,e)=>{if(e===null)return t.replace(/[\s\x1c-\x1f\x85]+$/,"");let s=Si(e),r=t.length;for(;r>0&&s.has(t[r-1]);)r--;return t.slice(0,r)},Nr=(t,e,s)=>{let r=t.length,n=e==null?0:z(e,"slice indices must be integers or None or have an __index__ method"),i=s==null?r:z(s,"slice indices must be integers or None or have an __index__ method");return n<0&&(n=Math.max(0,n+r)),i<0&&(i=Math.max(0,i+r)),[n,Math.min(i,r)]},xr=(t,e,s,r,n)=>{let[i,a]=Nr(t,s,r);if(i>t.length)return-1;let l=t.slice(i,Math.max(i,a));if(i>a)return-1;let o=n?l.lastIndexOf(e):l.indexOf(e);return o<0?-1:o+i};function Tr(t,e,s){if(e===null){t=t.replace(/^[\s\x1c-\x1f\x85]+/,"");let i=[],a=/[^\s\x1c-\x1f\x85]+/g,l;for(;l=a.exec(t);){if(s>=0&&i.length===s){i.push(t.slice(l.index).replace(/[\s\x1c-\x1f\x85]+$/,""));break}i.push(l[0])}return i}if(e===""&&m("ValueError","empty separator"),s<0)return t.split(e);let r=[],n=0;for(;r.length<s;){let i=t.indexOf(e,n);if(i<0)break;r.push(t.slice(n,i)),n=i+e.length}return r.push(t.slice(n)),r}function dn(t,e,s){if(s<0)return Tr(t,e,-1);if(e===null){t=t.replace(/[\s\x1c-\x1f\x85]+$/,"");let n=[];for(;n.length<s;){let i=/[^\s\x1c-\x1f\x85]+$/.exec(t);if(!i)break;n.unshift(i[0]),t=t.slice(0,i.index).replace(/[\s\x1c-\x1f\x85]+$/,"")}return t&&n.unshift(t),n}e===""&&m("ValueError","empty separator");let r=[];for(;r.length<s;){let n=t.lastIndexOf(e);if(n<0)break;r.unshift(t.slice(n+e.length)),t=t.slice(0,n)}return r.unshift(t),r}var Ai=(t,e)=>{let s=[],r=/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/g,n=0,i;for(;i=r.exec(t);)s.push(t.slice(n,e?r.lastIndex:i.index)),n=r.lastIndex;return n<t.length&&s.push(t.slice(n)),s},nn=(t,e,s,r)=>{s=s===void 0?" ":He(s,"The fill character must be a unicode character, not "),ws(s)!==1&&m("TypeError","The fill character must be exactly one character long");let n=z(e)-ws(t);if(n<=0)return t;if(r==="l")return t+s.repeat(n);if(r==="r")return s.repeat(n)+t;let i=(n>>1)+(n&z(e)&1);return s.repeat(i)+t+s.repeat(n-i)},Ss=t=>e=>{let s=He(e[0]);return s.length>0&&t.test(s)},xi=t=>t.toLowerCase().replace(new RegExp("\\p{L}+","gu"),e=>{let s=[...e];return s[0].toUpperCase()+s.slice(1).join("")}),Ei=(t,e,s)=>e instanceof U?e.a.some(r=>s(He(r))):s(He(e,"startswith first arg must be str or a tuple of str, not ")),ln=(t,e)=>{for(let s=0;s<e.length;s++)if(typeof e[s]!="string"){let r=T(e[s]);typeof r!="string"&&m("TypeError",`sequence item ${s}: expected str instance, ${I(e[s])} found`),e=[...e],e[s]=r}return e.join(t)},on=t=>[0,1,e=>{let s=Xo(e[1]);return s!==null&&typeof T(s)!="string"&&m("TypeError",`${t} arg must be None or str`),t==="strip"?wi(ki(T(e[0]),s),s):t==="lstrip"?ki(T(e[0]),s):wi(T(e[0]),s)}];Ve(k.str,{upper:[0,t=>T(t[0]).toUpperCase()],lower:[0,t=>T(t[0]).toLowerCase()],casefold:[0,t=>T(t[0]).toLowerCase().replace(/ß/g,"ss")],swapcase:[0,t=>[...T(t[0])].map(e=>e===e.toUpperCase()?e.toLowerCase():e.toUpperCase()).join("")],title:[0,t=>xi(T(t[0]))],capitalize:[0,t=>{let e=[...T(t[0])];return e.length?e[0].toUpperCase()+e.slice(1).join("").toLowerCase():""}],strip:on("strip"),lstrip:on("lstrip"),rstrip:on("rstrip"),removeprefix:[1,t=>T(t[0]).startsWith(He(t[1]))?T(t[0]).slice(t[1].length):T(t[0])],removesuffix:[1,t=>t[1]&&T(t[0]).endsWith(He(t[1]))?T(t[0]).slice(0,-t[1].length):T(t[0])],startswith:[1,3,t=>{let e=T(t[0]),[s,r]=Nr(e,t[2],t[3]),n=e.slice(s,Math.max(s,r));return Ei(n,t[1],i=>n.startsWith(i))}],endswith:[1,3,t=>{let e=T(t[0]),[s,r]=Nr(e,t[2],t[3]),n=e.slice(s,Math.max(s,r));return t[1]instanceof U||He(t[1],"endswith first arg must be str or a tuple of str, not "),Ei(n,t[1],i=>n.endsWith(i))}],find:[1,3,t=>xr(Er(t[0]),He(t[1]),t[2],t[3])],rfind:[1,3,t=>xr(Er(t[0]),He(t[1]),t[2],t[3],!0)],index:[1,3,t=>{let e=xr(Er(t[0]),He(t[1]),t[2],t[3]);return e<0&&m("ValueError","substring not found"),e}],rindex:[1,3,t=>{let e=xr(Er(t[0]),He(t[1]),t[2],t[3],!0);return e<0&&m("ValueError","substring not found"),e}],count:[1,3,t=>{let e=T(t[0]),[s,r]=Nr(e,t[2],t[3]),n=e.slice(s,Math.max(s,r)),i=He(t[1]);return i===""?ws(n)+1:n.split(i).length-1}],replace:[2,3,t=>{let e=T(t[0]),s=He(t[1],"replace() argument 1 must be str, not "),r=He(t[2],"replace() argument 2 must be str, not "),n=t[3]===void 0?-1:z(t[3]);if(n<0)return e.split(s).join(r).slice(0)&&(s===""?r+[...e].join(r)+(e?r:""):e.split(s).join(r));let i=e,a=0;if(s===""){let o=[...e];return o.map((f,c)=>c<n?r+f:f).join("")+(o.length<n?r:"")}let l="";for(;a<n;){let o=i.indexOf(s);if(o<0)break;l+=i.slice(0,o)+r,i=i.slice(o+s.length),a++}return l+i}],join:[1,function*(t,e,s){let r=bt(t[1]);if(!r){let n;try{n=yield*s.toArr(t[1])}catch(i){throw i instanceof D&&/not iterable/.test(Ie(i.exc))&&Le(i.exc.cls,k.TypeError)&&m("TypeError","can only join an iterable"),i}return ln(T(t[0]),n)}return ln(T(t[0]),r)}],ljust:[1,2,t=>nn(T(t[0]),t[1],t[2],"l")],rjust:[1,2,t=>nn(T(t[0]),t[1],t[2],"r")],center:[1,2,t=>nn(T(t[0]),t[1],t[2],"c")],zfill:[1,t=>{let e=T(t[0]),s=z(t[1])-ws(e);if(s<=0)return e;let r=/^[+-]/.exec(e);return r?r[0]+"0".repeat(s)+e.slice(1):"0".repeat(s)+e}],isdigit:[0,Ss(/^[\p{Nd}²³¹⁰-⁹₀-₉]+$/u)],isdecimal:[0,Ss(new RegExp("^\\p{Nd}+$","u"))],isnumeric:[0,Ss(new RegExp("^\\p{N}+$","u"))],isalpha:[0,Ss(new RegExp("^\\p{L}+$","u"))],isalnum:[0,Ss(/^[\p{L}\p{N}]+$/u)],isspace:[0,Ss(/^[\s\x1c-\x1f\x85]+$/)],isupper:[0,t=>new RegExp("\\p{Lu}","u").test(T(t[0]))&&!new RegExp("\\p{Ll}","u").test(T(t[0]))],islower:[0,t=>new RegExp("\\p{Ll}","u").test(T(t[0]))&&!new RegExp("\\p{Lu}","u").test(T(t[0]))],istitle:[0,t=>new RegExp("\\p{L}","u").test(T(t[0]))&&xi(T(t[0]))===T(t[0])],isidentifier:[0,t=>/^[\p{L}_][\p{L}\p{N}_]*$/u.test(T(t[0]))],isascii:[0,t=>/^[\x00-\x7f]*$/.test(T(t[0]))],isprintable:[0,t=>!new RegExp("[\\p{C}\\p{Zl}\\p{Zp}]|(?! )\\p{Zs}","u").test(T(t[0]))],partition:[1,t=>{let e=T(t[0]),s=He(t[1]);s||m("ValueError","empty separator");let r=e.indexOf(s);return r<0?G(e,"",""):G(e.slice(0,r),s,e.slice(r+s.length))}],rpartition:[1,t=>{let e=T(t[0]),s=He(t[1]);s||m("ValueError","empty separator");let r=e.lastIndexOf(s);return r<0?G("","",e):G(e.slice(0,r),s,e.slice(r+s.length))}],translate:[1,(t,e,s)=>{let r="";for(let n of T(t[0])){let i=n.codePointAt(0),a;try{a=t[1]instanceof R?t[1].get(i):s.getitem(t[1],i)}catch{a=void 0}r+=a===void 0?n:a===null?"":typeof a=="number"?String.fromCodePoint(a):a}return r}],format_map:[1,(t,e,s)=>Zr(s,T(t[0]),[],t[1])],__format__:[1,t=>It(t[0],t[1])],__getitem__:[1,(t,e,s)=>Lt(s,T(t[0]),t[1])],__contains__:[1,(t,e,s)=>qt(s,T(t[0]),t[1])]});var Er=t=>{let e=T(t);return ks.test(e)?Object.assign([...e],{indexOf2:0}).join(""):e};vr(k.str,{split:["sep=None maxsplit=-1",([t,e,s])=>(e!==null&&typeof T(e)!="string"&&m("TypeError",`must be str or None, not ${I(e)}`),V(Tr(T(t),T(e),z(s))))],rsplit:["sep=None maxsplit=-1",([t,e,s])=>V(dn(T(t),e,z(s)))],splitlines:["keepends=False",([t,e])=>V(Ai(T(t),B(e)))],expandtabs:["tabsize=8",([t,e])=>{let s=0,r="";for(let n of T(t))if(n==="	"){let i=e>0?e-s%e:0;r+=" ".repeat(i),s+=i}else r+=n,s=n===`
`||n==="\r"?0:s+1;return r}],encode:["encoding=utf-8 errors=strict",([t,e,s])=>new q(wt(T(t),e,s))]});k.str.d.set("format",K("format",1,1/0,(t,e,s)=>Zr(s,T(t[0]),t.slice(1),e),{kw:!0,owner:k.str}));k.str.d.set("maketrans",K("maketrans",1,3,t=>{let e=new R;if(t.length===1){t[0]instanceof R||m("TypeError","if you give only one argument to maketrans it must be a dict");for(let[n,i]of t[0].items())e.set(typeof n=="string"?n.codePointAt(0):n,i);return e}let s=[...He(t[0])],r=[...He(t[1])];s.length!==r.length&&m("ValueError","the first two maketrans arguments must have equal length"),s.forEach((n,i)=>e.set(n.codePointAt(0),r[i].codePointAt(0)));for(let n of t[2]??"")e.set(n.codePointAt(0),null);return e},{stat:!0}));var Pi=t=>{let e=String(t).toLowerCase().replace(/[\s_]/g,"-");return{utf8:"utf-8","utf-8":"utf-8",u8:"utf-8",ascii:"ascii","us-ascii":"ascii",latin1:"latin-1","latin-1":"latin-1","iso-8859-1":"latin-1","iso8859-1":"latin-1",l1:"latin-1","utf-16":"utf-16",utf16:"utf-16","utf-16-le":"utf-16-le","utf-16le":"utf-16-le","utf-16-be":"utf-16-be","utf-16be":"utf-16-be",cp1252:"cp1252","windows-1252":"cp1252","utf-8-sig":"utf-8-sig",cp437:"cp437"}[e]??m("LookupError",`unknown encoding: ${t}`)},Ii="€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ",Ni=(t,e,s,r,n)=>{let i=ie("UnicodeEncodeError",t,e,s,r,n);throw i.strf=()=>{let l=[...e.slice(s)][0].codePointAt(0),o=l<256?"\\x"+l.toString(16).padStart(2,"0"):l<65536?"\\u"+l.toString(16).padStart(4,"0"):"\\U"+l.toString(16).padStart(8,"0");return r-s===1?`'${t}' codec can't encode character '${o}' in position ${s}: ${n}`:`'${t}' codec can't encode characters in position ${s}-${r-1}: ${n}`},new D(i)};function wt(t,e="utf-8",s="strict"){let r=Pi(e);if(r==="utf-8"||r==="utf-8-sig"){let o=new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]").exec(t);if(o){if(s==="surrogateescape"){let c=[];for(let d of t){let g=d.codePointAt(0);g>=56448&&g<=56575?c.push(g-56320):c.push(...new TextEncoder().encode(d))}return Uint8Array.from(c)}s==="strict"&&Ni("utf-8",t,o.index,o.index+1,"surrogates not allowed"),t=t.replace(new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]","g"),s==="ignore"?"":"?")}let f=new TextEncoder().encode(t);return r==="utf-8"?f:Uint8Array.from([239,187,191,...f])}if(r.startsWith("utf-16")){let o=r.endsWith("be"),f=r==="utf-16"?[255,254]:[];for(let c=0;c<t.length;c++){let d=t.charCodeAt(c);o?f.push(d>>8,d&255):f.push(d&255,d>>8)}return Uint8Array.from(f)}let n=r==="ascii"?128:256,i=[],a=[...t],l=o=>{let f=o.codePointAt(0);if(r==="cp1252"||r==="cp437"){if(f<128||f>=160&&f<256&&r==="cp1252")return f;let c=Ii.indexOf(o);return c>=0?128+c:-1}return f<n?f:-1};for(let o=0;o<a.length;o++){let f=l(a[o]);if(f>=0){i.push(f);continue}if(s==="ignore")continue;if(s==="replace"){i.push(63);continue}if(s==="xmlcharrefreplace"){i.push(...De(`&#${a[o].codePointAt(0)};`));continue}if(s==="backslashreplace"){let d=a[o].codePointAt(0);i.push(...De(d<256?"\\x"+d.toString(16):d<65536?"\\u"+d.toString(16).padStart(4,"0"):"\\U"+d.toString(16).padStart(8,"0")));continue}let c=o+1;for(;c<a.length&&l(a[c])<0;)c++;Ni(r==="cp1252"?"charmap":r,t,o,c,r==="cp1252"?"character maps to <undefined>":`ordinal not in range(${n})`)}return Uint8Array.from(i)}function Ot(t,e="utf-8",s="strict"){let r=Pi(e),n=(f,c,d,g=r)=>{let x=ie("UnicodeDecodeError",g,new q(Uint8Array.from(t)),f,c,d);throw x.strf=()=>c-f===1?`'${g}' codec can't decode byte 0x${t[f].toString(16).padStart(2,"0")} in position ${f}: ${d}`:`'${g}' codec can't decode bytes in position ${f}-${c-1}: ${d}`,new D(x)},i=f=>s==="ignore"?"":s==="backslashreplace"?"\\x"+f.toString(16).padStart(2,"0"):s==="surrogateescape"?String.fromCharCode(56320+f):"�";if(r==="utf-8-sig"&&(r="utf-8",t[0]===239&&t[1]===187&&t[2]===191&&(t=t.slice(3))),r==="utf-8"){try{return new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(Uint8Array.from(t))}catch{}let f="",c=0;for(;c<t.length;){let d=t[c];if(d<128){f+=String.fromCharCode(d),c++;continue}let g=d>=194&&d<=223?1:d>=224&&d<=239?2:d>=240&&d<=244?3:0;if(!g){s==="strict"&&n(c,c+1,"invalid start byte"),f+=i(d),c++;continue}let x=1;for(;x<=g;x++){let E=t[c+x],h=x===1?d===224?160:d===240?144:128:128,u=x===1?d===237?159:d===244?143:191:191;if(E===void 0||E<h||E>u)break}if(x<=g){if(s==="strict"&&n(c,c+x,t[c+x]===void 0?"unexpected end of data":"invalid continuation byte"),s==="replace"||s==="ignore")f+=i(d);else for(let E=0;E<x;E++)f+=i(t[c+E]);c+=x;continue}f+=new TextDecoder().decode(Uint8Array.from(t.slice(c,c+g+1))),c+=g+1}return f}if(r==="latin-1")return Ae(t);if(r==="ascii"){let f="";for(let c=0;c<t.length;c++)t[c]>127?(s==="strict"&&n(c,c+1,"ordinal not in range(128)"),f+=i(t[c])):f+=String.fromCharCode(t[c]);return f}if(r==="cp1252"||r==="cp437"){let f="";for(let c=0;c<t.length;c++){let d=t[c];[129,141,143,144,157].includes(d)?(s==="strict"&&n(c,c+1,"character maps to <undefined>","charmap"),f+=i(d)):f+=d>=128&&d<160?Ii[d-128]:String.fromCharCode(d)}return f}let a=r.endsWith("be"),l=0;r==="utf-16"&&t.length>1&&(t[0]===255&&t[1]===254?l=2:t[0]===254&&t[1]===255&&(a=!0,l=2));let o="";for(;l+1<t.length;l+=2)o+=String.fromCharCode(a?t[l]<<8|t[l+1]:t[l]|t[l+1]<<8);return l<t.length&&(s==="strict"&&n(l,l+1,"truncated data"),o+="�"),o}var Ws=t=>{if(t instanceof q||t instanceof ne)return t.b;m("TypeError",`a bytes-like object is required, not '${I(t)}'`)};for(let t of[k.bytes,k.bytearray]){let e=n=>t===k.bytes?new q(De(n)):new ne(De(n)),s=n=>Ae(n.b),r=k.str.d;for(let n of["upper","lower","title","capitalize","swapcase","zfill"])Ve(t,{[n]:[0,2,(i,a,l)=>e(r.get(n).f([s(i[0]),...i.slice(1)],a,l))]});for(let n of["strip","lstrip","rstrip","removeprefix","removesuffix","ljust","rjust","center","replace"])Ve(t,{[n]:[0,3,(i,a,l)=>e(r.get(n).f([s(i[0]),...i.slice(1).map(o=>o===null||Q(o)?o:Ae(Ws(o)))],a,l))]});for(let n of["find","rfind","index","rindex","count","startswith","endswith"])Ve(t,{[n]:[1,3,(i,a,l)=>{let o=f=>typeof f=="number"?String.fromCharCode(f):f instanceof U?G(...f.a.map(o)):Ae(Ws(f));return(/with$/.test(n)&&Q(i[1])||typeof i[1]=="string")&&m("TypeError",/with$/.test(n)?`${n} first arg must be bytes or a tuple of bytes, not ${I(i[1])}`:`argument should be integer or bytes-like object, not '${I(i[1])}'`),r.get(n).f([s(i[0]),o(i[1]),...i.slice(2)],a,l)}]});for(let n of["isdigit","isalpha","isalnum","isspace","isupper","islower","isascii"])Ve(t,{[n]:[0,i=>r.get(n).f([s(i[0])])]});vr(t,{split:["sep=None maxsplit=-1",([n,i,a])=>V(Tr(s(n),i===null?null:Ae(Ws(i)),z(a)).map(e))],rsplit:["sep=None maxsplit=-1",([n,i,a])=>V(dn(s(n),i===null?null:Ae(Ws(i)),z(a)).map(e))],splitlines:["keepends=False",([n,i])=>V(s(n).split(new RegExp("(?<=\\n)")).map(a=>e(B(i)?a:a.replace(/\r?\n$/,""))))],decode:["encoding=utf-8 errors=strict",([n,i,a])=>Ot(n.b,i,a)]}),Ve(t,{hex:[0,2,n=>{let i=Array.from(n[0].b,o=>o.toString(16).padStart(2,"0"));if(n[1]===void 0)return i.join("");let a=n[2]===void 0?1:z(n[2]),l="";return i.forEach((o,f)=>{f&&(i.length-f)%a===0&&(l+=Ie(n[1])),l+=o}),l}],join:[1,function*(n,i,a){let l=yield*a.toArr(n[1]);return e(l.map((o,f)=>(o instanceof q||o instanceof ne||m("TypeError",`sequence item ${f}: expected a bytes-like object, ${I(o)} found`),Ae(o.b))).join(s(n[0])))}],partition:[1,n=>{let i=r.get("partition").f([s(n[0]),Ae(Ws(n[1]))]);return G(...i.a.map(e))}],translate:[1,n=>e(Array.from(n[0].b,i=>String.fromCharCode(n[1].b[i])).join(""))]}),t.d.set("fromhex",K("fromhex",1,2,n=>{let i=He(n.at(-1),"fromhex() argument must be str, not "),a=i.replace(/\s/g,""),l=/[^0-9a-fA-F]/.exec(i.replace(/\s/g," ").replace(/ /g,"0"));return(l||a.length%2)&&m("ValueError",`non-hexadecimal number found in fromhex() arg at position ${l?l.index:i.length}`),new(t===k.bytes?q:ne)(Uint8Array.from(a.match(/../g)??[],o=>parseInt(o,16)))},{stat:!0}))}Ve(k.bytearray,{append:[1,t=>{let e=z(t[1]);(e<0||e>255)&&m("ValueError","byte must be in range(0, 256)"),t[0].b=Uint8Array.from([...t[0].b,e])}],extend:[1,(t,e,s)=>{t[0].b=Uint8Array.from([...t[0].b,...s.arr(t[1])])}],clear:[0,t=>{t[0].b=new Uint8Array(0)}],reverse:[0,t=>{t[0].b=t[0].b.slice().reverse()}],copy:[0,t=>new ne(t[0].b.slice())],pop:[0,1,t=>{let e=[...t[0].b];e.length||m("IndexError","pop from empty bytearray");let[s]=e.splice(t[1]===void 0?-1:z(t[1]),1);return t[0].b=Uint8Array.from(e),s}]});var Ko=t=>t.a,fn=(t,e,s,r)=>{let n=t.length;s=s===void 0?0:z(s),r=r===void 0?n:z(r),s<0&&(s=Math.max(0,s+n)),r<0&&(r+=n);for(let i=s;i<Math.min(r,n);i++)if(Ce(t[i],e))return i;return-1},ji=(t,e)=>{let s=t.every(n=>typeof n=="number"),r=!s&&t.every(n=>typeof n=="string"&&!ks.test(n));return s?t.sort((n,i)=>n-i):r?t.sort((n,i)=>n<i?-1:n>i?1:0):t.sort((n,i)=>B(ct("<",n,i))?-1:B(ct("<",i,n))?1:0),t};function*Sr(t,e,s,r){let n=e.slice();if(r&&n.reverse(),s!==null){let i=[];for(let o of n)i.push([yield*t.callG(s,[o]),o]);let a=i.map(o=>o[0]),l=a.every(o=>typeof o=="number")||a.every(o=>typeof o=="string"&&!ks.test(o));i.sort(l?(o,f)=>o[0]<f[0]?-1:o[0]>f[0]?1:0:(o,f)=>B(ct("<",o[0],f[0]))?-1:B(ct("<",f[0],o[0]))?1:0),n=i.map(o=>o[1])}else ji(n);return r&&n.reverse(),n}Ve(k.list,{append:[1,t=>{t[0].a.push(t[1])}],extend:[1,function*(t,e,s){let r=yield*s.toArr(t[1]),n=t[0].a,i=r.length;for(let a=0;a<i;a++)n.push(r[a])}],insert:[2,t=>{let e=z(t[1]),s=t[0].a.length;e<0&&(e=Math.max(0,e+s)),t[0].a.splice(e,0,t[2])}],pop:[0,1,t=>{let e=t[0].a;if(e.length||m("IndexError","pop from empty list"),t[1]===void 0)return e.pop();let s=z(t[1]);return s<0&&(s+=e.length),(s<0||s>=e.length)&&m("IndexError","pop index out of range"),e.splice(s,1)[0]}],remove:[1,t=>{let e=fn(t[0].a,t[1]);e<0&&m("ValueError","list.remove(x): x not in list"),t[0].a.splice(e,1)}],clear:[0,t=>{t[0].a.length=0}],copy:[0,t=>V(t[0].a.slice())],reverse:[0,t=>{t[0].a.reverse()}],index:[1,3,t=>{let e=fn(t[0].a,t[1],t[2],t[3]);return e<0&&m("ValueError",`${re(t[1])} is not in list`),e}],count:[1,t=>t[0].a.filter(e=>Ce(e,t[1])).length],__reversed__:[0,t=>Xs(t[0])]});vr(k.list,{sort:["* key=None reverse=False",function*([t,e,s],r){t.a=yield*Sr(r,t.a,e,B(s))}]});Ve(k.tuple,{index:[1,3,t=>{let e=fn(Ko(t[0]),t[1],t[2],t[3]);return e<0&&m("ValueError","tuple.index(x): x not in tuple"),e}],count:[1,t=>t[0].a.filter(e=>Ce(e,t[1])).length]});Ve(k.range,{index:[1,t=>{let e=bt(t[0]).indexOf(t[1]);return e<0&&m("ValueError",`${re(t[1])} is not in range`),e}],count:[1,t=>+qt(null,t[0],t[1])]});k.range.gs={start:t=>t.start,stop:t=>t.stop,step:t=>t.step};k.slice.gs={start:t=>t.start,stop:t=>t.stop,step:t=>t.step};Ve(k.slice,{indices:[1,t=>G(...Xt(t[0],z(t[1])))]});var Xs=t=>{if(t instanceof R){let r=t.keys(),n=r.length;return new oe(()=>n>0?r[--n]:j,"dict_reversekeyiterator")}if(t instanceof gt){let r=Fs(t),n=r.length;return new oe(()=>n>0?r[--n]:j,"dict_reversevalueiterator")}if(t instanceof mt){let r=t.n;return new oe(()=>r>0?t.at(--r):j,"range_iterator")}if(t instanceof _e){let r=t.a.length;return new oe(()=>(r=Math.min(r,t.a.length),r>0?t.a[--r]:j),"list_reverseiterator")}let e=t instanceof ue?null:bt(t);if(!e){if(Jt(t)!==void 0&&X(le(t),"__getitem__")){let r=Jt(t);return new oe(()=>r>0?be.vm.getitem(t,--r):j,"reversed")}m("TypeError",`'${I(t)}' object is not reversible`)}let s=e.length;return new oe(()=>s>0?e[--s]:j,"reversed")},Jo=(t,e)=>{throw new D(ie("KeyError",e))};function*un(t,e,s,r,n="update"){let i=e.cls.native||!X(e.cls,"__setitem__")?(a,l)=>e.set(a,l):null;if(s!==void 0)if(s instanceof R)for(let[a,l]of s.items())e.set(a,l);else if(s!==null&&typeof s=="object"&&Se(s.cls,"keys"))for(let a of yield*t.toArr(t.callSync(t.getattr(s,"keys"),[])))e.set(a,t.getitem(s,a));else{let a=yield*t.toArr(s),l=0;for(let o of a){let f;try{f=t.arr(o)}catch{m("TypeError",`cannot convert dictionary update sequence element #${l} to a sequence`)}f.length!==2&&m("ValueError",`dictionary update sequence element #${l} has length ${f.length}; 2 is required`),e.set(f[0],f[1]),l++}}if(r)for(let[a,l]of r.items())e.set(a,l);return null}Ve(k.dict,{get:[1,2,t=>{let e=t[0].get(t[1]);return e===void 0?t[2]??null:e}],keys:[0,t=>new gt(t[0],"keys")],values:[0,t=>new gt(t[0],"values")],items:[0,t=>new gt(t[0],"items")],pop:[1,2,t=>{let e=t[0].get(t[1]);if(e===void 0){if(t[2]!==void 0)return t[2];Jo(t[0],t[1])}return t[0].del(t[1]),e}],popitem:[0,t=>{let e=t[0].keys();e.length||m("KeyError","popitem(): dictionary is empty");let s=e.at(-1),r=t[0].get(s);return t[0].del(s),G(s,r)}],setdefault:[1,2,t=>{let e=t[0].get(t[1]);return e!==void 0?e:(t[0].set(t[1],t[2]??null),t[2]??null)}],clear:[0,t=>{t[0].m.clear()}],copy:[0,t=>t[0].copy()],__reversed__:[0,t=>Xs(t[0])]});k.dict.d.set("update",K("update",1,2,function*(t,e,s){return yield*un(s,t[0],t[1],e)},{kw:!0,owner:k.dict}));k.dict.d.set("fromkeys",K("fromkeys",2,3,function*(t,e,s){let r=t[0]===k.dict?new R:s.callSync(t[0],[]);for(let n of yield*s.toArr(t[1]))r.set(n,t[2]??null);return r},{cm:!0}));var as=function*(t,e){return e instanceof ue?e:ue.from(yield*t.toArr(e))};for(let t of[k.set,k.frozenset]){for(let[e,s]of[["union","|"],["intersection","&"],["difference","-"],["symmetric_difference","^"]])Ve(t,{[e]:[0,1/0,function*(r,n,i){let a=r[0];for(let l of r.slice(1))a=xs(s,a,yield*as(i,l));return a===r[0]&&(a=new ue(a.fz),a.m=new Map(r[0].m)),a}]});Ve(t,{issubset:[1,function*(e,s,r){return ct("<=",e[0],yield*as(r,e[1]))}],issuperset:[1,function*(e,s,r){return ct(">=",e[0],yield*as(r,e[1]))}],isdisjoint:[1,function*(e,s,r){return xs("&",e[0],yield*as(r,e[1])).size===0}],copy:[0,e=>{let s=new ue(e[0].fz);return s.m=new Map(e[0].m),s}]})}Ve(k.set,{add:[1,t=>{t[0].add(t[1])}],remove:[1,t=>{t[0].del(t[1])||m("KeyError",t[1])}],discard:[1,t=>{t[0].del(t[1])}],pop:[0,t=>{let e=t[0].order();e.length||m("KeyError","pop from an empty set");let s=e[0];return t[0].del(s),s}],clear:[0,t=>{t[0].m.clear(),t[0].o=null}],update:[0,1/0,function*(t,e,s){for(let r of t.slice(1))for(let n of yield*s.toArr(r))t[0].add(n)}],intersection_update:[1,function*(t,e,s){t[0].m=xs("&",t[0],yield*as(s,t[1])).m,t[0].o=null}],difference_update:[1,function*(t,e,s){t[0].m=xs("-",t[0],yield*as(s,t[1])).m,t[0].o=null}],symmetric_difference_update:[1,function*(t,e,s){t[0].m=xs("^",t[0],yield*as(s,t[1])).m,t[0].o=null}]});var Mt=t=>{let e=T(t);return typeof e=="boolean"?+e:e};Ve(k.int,{bit_length:[0,t=>es(Mt(t[0]))],bit_count:[0,t=>{let e=Ze(Mt(t[0]));return(e<0n?-e:e).toString(2).replace(/0/g,"").length}],conjugate:[0,t=>Mt(t[0])],is_integer:[0,()=>!0],as_integer_ratio:[0,t=>G(Mt(t[0]),1)],__index__:[0,t=>Mt(t[0])]});k.int.gs={real:t=>Mt(t),imag:()=>0,numerator:t=>Mt(t),denominator:()=>1};vr(k.int,{to_bytes:["length=1 byteorder=big * signed=False",([t,e,s,r])=>{let n=Ze(Mt(t));e=z(e),n<0n&&!B(r)&&m("OverflowError","can't convert negative int to unsigned");let i=1n<<BigInt(e*8);(B(r)?n>=i/2n||n<-i/2n:n>=i)&&m("OverflowError","int too big to convert"),n<0n&&(n+=i);let a=new Uint8Array(e);for(let l=e-1;l>=0;l--)a[l]=Number(n&255n),n>>=8n;return s==="little"?a.reverse():s!=="big"&&m("ValueError","byteorder must be either 'little' or 'big'"),new q(a)}]});{let t=Ge("from_bytes","bytes byteorder=big * signed=False",([e,s,r],n)=>{let i=0n,a=[...e.b??n.arr(e)];s==="little"&&a.reverse();for(let l of a)i=i<<8n|BigInt(l);return B(r)&&a.length&&a[0]&128&&(i-=1n<<BigInt(a.length*8)),tt(i)});t.stat=!0,k.int.d.set("from_bytes",t)}Ve(k.float,{is_integer:[0,t=>Number.isInteger(t[0].v)],hex:[0,t=>{let e=t[0].v;if(e===0)return"0x0.0p+0";let s=Math.floor(Math.log2(Math.abs(e)));return`${e<0?"-":""}0x1.${Math.round((Math.abs(e)/2**s-1)*2**52).toString(16).padStart(13,"0")}p${s<0?"":"+"}${s}`}],as_integer_ratio:[0,t=>{let[e,s]=Kn(t[0].v);return G(tt(t[0].v<0?-e:e),tt(s))}],conjugate:[0,t=>t[0]]});k.float.gs={real:t=>t,imag:()=>M(0)};var an=function*(t,e,s){let r=yield new os(t,e,s);if(r===j){let n=t.ret;throw t.ret=null,new D(n===null?ie("StopIteration"):ie("StopIteration",n))}return r},Oi=(t,e)=>t instanceof ee?e.callSync(t,[]):t;Ve(k.generator,{__next__:[0,(function*(t){return yield*an(t[0],null,null)})],send:[1,function*(t){return yield*an(t[0],t[1],null)}],throw:[1,3,function*(t,e,s){let r=Oi(t[1],s);t[2]instanceof nt&&(r=t[2]),r instanceof nt||m("TypeError","exceptions must be classes or instances deriving from BaseException, not "+I(r));let n=new D(r);return n.seen=!0,yield*an(t[0],null,n)}],close:[0,function*(t){let e=t[0];if(e.st==="new")return e.st="done",null;if(e.st==="done")return null;try{(yield new os(e,null,new D(ie("GeneratorExit"))))!==j&&m("RuntimeError","generator ignored GeneratorExit")}catch(s){if(!(s instanceof D)||!(Le(s.exc.cls,k.GeneratorExit)||Le(s.exc.cls,k.StopIteration)))throw s}return null}],__iter__:[0,t=>t[0]]});k.generator.gs={__name__:t=>t.name,__qualname__:t=>t.qual,gi_running:t=>t.st==="run"};var Ar=k.object,ls=(t,e)=>Ve(t,e),vi=t=>le(t);ls(Ar,{__init__:[0,1/0,(t,e)=>{let s=le(t[0]);return(t.length>1||e?.size)&&!X(s,"__new__")&&!(t[0]instanceof nt)&&m("TypeError",X(s,"__init__")?"object.__init__() takes exactly one argument (the instance to initialize)":`${s.name}() takes no arguments`),null}],__repr__:[0,t=>{let e=vi(t[0]);return t[0]instanceof de&&t[0].v===void 0?`<${e.mod==="builtins"?e.qual:e.mod+"."+e.qual} object at ${Yo(t[0])}>`:kt(t[0],re)}],__str__:[0,t=>X(vi(t[0]),"__repr__")?re(t[0]):kt(t[0],Ie)],__eq__:[1,t=>t[0]===t[1]?!0:t[0]instanceof de&&t[0].v===void 0?yt:kt(t[0],e=>Ce(e,t[1]))],__ne__:[1,t=>!Ce(t[0],t[1])],__hash__:[0,t=>t[0]instanceof de&&t[0].v===void 0?rs(new cn(t[0])):kt(t[0],rs)],__setattr__:[2,(t,e,s)=>{if(t[0]instanceof ee)return t[0].native&&m("TypeError",`cannot set '${t[1]}' attribute of immutable type '${t[0].name}'`),t[0].d.set(t[1],t[2]),be.ver++,null;s.setraw(t[0],t[1],t[2])===ke&&s.callSync(...s.tail)}],__delattr__:[1,(t,e,s)=>{t[0].d?.del(t[1])||s.noattr(t[0],t[1])}],__getattribute__:[1,(t,e,s)=>s.getattr(t[0],t[1])],__format__:[1,t=>t[1]?kt(t[0],e=>It(e,t[1])):Ie(t[0])],__dir__:[0,(t,e,s)=>s.callSync(s.builtins.get("dir"),[t[0]])]});Ar.d.get("__init__").kw=!0;for(let t of["__lt__","__le__","__gt__","__ge__"]){let e={__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];for(let s of[k.int,k.float,k.str,k.list,k.tuple])ls(s,{[t]:[1,r=>{try{return kt(r[0],n=>ct(e,n,r[1]))}catch{return yt}}]})}var cn=class{constructor(e){this.o=e,this.cls=Ar}},Yo=t=>/at (0x[0-9a-f]+)/.exec(re(new Me(t,new Fe("x",()=>null))))[1];function kt(t,e){if(t===null||typeof t!="object")return e(t);if(t instanceof de)return t.v!==void 0?e(t.v):e(t);let s=t.cls,r=s.mro.find(i=>i.native);if(s===r)return e(t);let n=Object.hasOwn(t,"cls");t.cls=r;try{return e(t)}finally{n?t.cls=s:delete t.cls}}{let t=K("__new__",1,1/0,(e,s,r)=>{let n=e[0];if(n instanceof ee||m("TypeError",`object.__new__(X): X is not a type object (${I(n)})`),n.abs?.length&&m("TypeError",`Can't instantiate abstract class ${n.name} without an implementation for abstract method${n.abs.length>1?"s":""} ${n.abs.map(a=>`'${a}'`).join(", ")}`),n.alloc)return n.alloc(n,e.slice(1));let i=n.mro.find(a=>a.make);return r.wrapPrim(n,r.callSync(i.make,e.slice(1),null))},{kw:!0,stat:!0});Ar.d.set("__new__",t);for(let e of[k.int,k.str,k.float,k.tuple])e.d.set("__new__",t)}for(let t of[k.list,k.tuple,k.dict,k.set,k.frozenset,k.str,k.bytes,k.bytearray,k.range])ls(t,{__len__:[0,e=>kt(e[0],Jt)],__iter__:[0,(e,s,r)=>kt(e[0],n=>Ns(r,n))],__contains__:[1,(e,s,r)=>kt(e[0],n=>{let i=qt(r,n,e[1]);return i===void 0?!1:i})]});for(let t of[k.list,k.tuple,k.dict,k.bytes,k.bytearray,k.range])ls(t,{__getitem__:[1,(e,s,r)=>kt(e[0],n=>Lt(r,n,e[1]))]});for(let t of[k.list,k.dict,k.bytearray])ls(t,{__setitem__:[2,(e,s,r)=>kt(e[0],n=>{is(r,n,e[1],e[2])})],__delitem__:[1,(e,s,r)=>kt(e[0],n=>{Es(r,n,e[1])})]});{let t=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor"];for(let e of[k.int,k.float,k.str,k.list,k.tuple,k.set,k.frozenset,k.dict])t.forEach((s,r)=>{e===k.str&&![0,2,5].includes(r)||(e===k.list||e===k.tuple)&&![0,2].includes(r)||e===k.dict&&r!==10||(e===k.set||e===k.frozenset)&&![1,9,10,11].includes(r)||e===k.float&&r>6||ls(e,{[`__${s}__`]:[1,n=>kt(n[0],i=>Kt(r,T(i),T(n[1]))??yt)],[`__r${s}__`]:[1,n=>kt(n[0],i=>Kt(r,T(n[1]),T(i))??yt)]})});for(let e of[k.int,k.float])ls(e,{__neg__:[0,s=>Kt(2,T(s[0]),-1)],__abs__:[0,s=>B(ct("<",s[0],0))?Kt(2,T(s[0]),-1):T(s[0])],__bool__:[0,s=>B(T(s[0]))],__int__:[0,s=>Q(T(s[0]))?Mt(s[0]):ts(s[0].v)],__float__:[0,s=>M(st(T(s[0])))],__round__:[0,1,(s,r,n)=>n.callSync(n.builtins.get("round"),s)]})}k.list.alloc=t=>{let e=new _e([]);return t!==k.list&&(e.cls=t),e};k.dict.alloc=t=>{let e=new R;return t!==k.dict&&(e.cls=t),e};k.set.alloc=t=>{let e=new ue(!1);return e.cls=t,e};k.list.d.set("__init__",K("list",1,2,function*(t,e,s){t[0].a=t[1]===void 0?[]:(yield*s.toArr(t[1])).slice()},{stat:!0}));k.set.d.set("__init__",K("set",1,2,function*(t,e,s){if(t[1]!==void 0)for(let r of yield*s.toArr(t[1]))t[0].add(r)},{stat:!0}));k.dict.d.set("__init__",K("dict",1,2,function*(t,e,s){yield*un(s,t[0],t[1],e)},{kw:!0,stat:!0}));for(let t of[k.list,k.set,k.dict]){let e=t.d.get("__init__");e.owner=t,e.stat=!1,e.name="__init__"}k.tuple.make=K("tuple",0,1,function*(t,e,s){return t[0]===void 0?G():t[0]instanceof U&&t[0].cls===k.tuple?t[0]:new U((yield*s.toArr(t[0])).slice())});k.frozenset.make=K("frozenset",0,1,function*(t,e,s){return t[0]===void 0?new ue(!0):ue.from(yield*s.toArr(t[0]),!0)});k.str.make=Ge("str","object='' encoding=None errors=None",([t,e,s])=>e!==null||s!==null?(t instanceof q||t instanceof ne||m("TypeError",typeof t=="string"?"decoding str is not supported":`decoding to str: need a bytes-like object, ${I(t)} found`),Ot(t.b,e??"utf-8",s??"strict")):Ie(t));k.int.make=Ge("int","x=0 / base=None",([t,e])=>{let s=T(t);if(e!==null&&(e=z(e),e!==0&&(e<2||e>36)&&m("ValueError","int() base must be >= 2 and <= 36, or 0"),typeof s!="string"&&!(s instanceof q)&&m("TypeError","int() can't convert non-string with explicit base")),typeof s=="number"||typeof s=="bigint")return s;if(typeof s=="boolean")return+s;if(s instanceof he)return ts(s.v);let r=X(le(t),"__int__")??X(le(t),"__index__");if(r)return be.vm.callSync(r,[t]);if(typeof s=="string"||s instanceof q||s instanceof ne){let n=typeof s=="string"?s:Ae(s.b),i=fr(n,e??10);return i===void 0&&m("ValueError",`invalid literal for int() with base ${e??10}: ${re(s)}`),i}m("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${I(t)}'`)});k.float.make=K("float",0,1,([t=0])=>{let e=T(t);if(e instanceof he)return e;if(Q(e))return M(st(e));let s=X(le(t),"__float__");if(s)return be.vm.callSync(s,[t]);if(typeof e=="string"||e instanceof q){let r=Hn(typeof e=="string"?e:Ae(e.b));return r===void 0&&m("ValueError",`could not convert string to float: ${re(e)}`),M(r)}m("TypeError",`float() argument must be a string or a real number, not '${I(t)}'`)});k.bool.make=K("bool",0,1,([t])=>t===void 0?!1:B(t));var Ci=(t,e)=>Ge(t,"source=None encoding=None errors=strict",function*([s,r,n],i){if(s===null)return new e(new Uint8Array(0));if(typeof T(s)=="string")return r===null&&m("TypeError","string argument without an encoding"),new e(wt(T(s),r,n));if(s instanceof q||s instanceof ne)return new e(Uint8Array.from(s.b));if(Q(s)){let o=z(s);return o<0&&m("ValueError","negative count"),o>2e8&&m("MemoryError",""),new e(new Uint8Array(o))}let a=X(le(s),"__bytes__");if(a)return i.callSync(a,[s]);let l;try{l=yield*i.toArr(s)}catch(o){throw o instanceof D&&/not iterable/.test(Ie(o.exc))&&m("TypeError",`cannot convert '${I(s)}' object to ${t}`),o}return new e(Uint8Array.from(l,o=>{let f=z(o);return(f<0||f>255)&&m("ValueError",`${t==="bytes"?"bytes":"byte"} must be in range(0, 256)`),f}))});k.bytes.make=Ci("bytes",q);k.bytearray.make=Ci("bytearray",ne);k.range.make=K("range",1,3,t=>{let[e,s,r]=t.map(n=>Q(n)||n!==null&&typeof n=="object"&&!(n instanceof he)?z(n):m("TypeError",`'${I(n)}' object cannot be interpreted as an integer`));return r===0&&m("ValueError","range() arg 3 must not be zero"),t.length===1?new mt(0,e,1):new mt(e,s,r??1)});k.slice.make=K("slice",1,3,t=>t.length===1?new ht(null,t[0],null):new ht(t[0],t[1],t[2]??null));k.property.make=Ge("property","fget=None fset=None fdel=None doc=None",([t,e,s,r])=>new Tt(t,e,s,r));Ve(k.property,{getter:[1,t=>new Tt(t[1],t[0].s,t[0].del)],setter:[1,t=>new Tt(t[0].g,t[1],t[0].del)],deleter:[1,t=>new Tt(t[0].g,t[0].s,t[1])]});k.property.gs={fget:t=>t.g,fset:t=>t.s,fdel:t=>t.del};k.staticmethod.make=K("staticmethod",1,1,([t])=>new Ft(t));k.classmethod.make=K("classmethod",1,1,([t])=>new hs(t));k.staticmethod.gs={__func__:t=>t.f};k.classmethod.gs={__func__:t=>t.f};k.type.make=null;k.type.d.set("__call__",K("__call__",1,1/0,function*(t,e,s){let r=s.build(t[0],t.slice(1),e);return r!==void 0?r:yield new Zt(s.nf)},{kw:!0,owner:k.type}));k.type.d.set("__new__",K("__new__",4,4,(t,e,s)=>s.mkclass(t[0],t[1],t[2].a.length?t[2].a:[k.object],t[3]),{kw:!0,stat:!0}));k.type.d.set("__init__",K("__init__",1,4,()=>null,{kw:!0,owner:k.type}));k.type.d.set("__instancecheck__",K("__instancecheck__",2,2,t=>Vt(t[1],t[0]),{owner:k.type}));k.module.make=K("module",1,2,([t,e])=>{let s=new lt(t);return s.d.set("__doc__",e??null),s});k.function.gs={__name__:t=>t.name,__qualname__:t=>t.qual,__doc__:t=>t.doc,__module__:t=>t.G2??t.g.get("__name__")??null,__defaults__:t=>t.defs.length?G(...t.defs):null,__kwdefaults__:t=>t.kwd,__annotations__:t=>t.ann??=new R,__code__:t=>t.code,__globals__:t=>t.g,__closure__:t=>t.cells.length?G(...t.cells):null,__dict__:t=>t.d??=new R};k.function.ss={__name__:(t,e)=>{t.name=e},__qualname__:(t,e)=>{t.qual=e},__doc__:(t,e)=>{t.doc=e},__module__:(t,e)=>{t.G2=e},__defaults__:(t,e)=>{t.defs=e?.a??[]},__annotations__:(t,e)=>{t.ann=e}};k.cell.gs={cell_contents:t=>t.v};var Zo={__self__:t=>t.self,__func__:t=>t.f,__name__:t=>t.f.name,__qualname__:t=>t.f.qual??`${t.f.owner?.name}.${t.f.name}`,__doc__:t=>t.f.doc,__module__:t=>t.f.g?.get("__name__")??null};k.method.gs=Zo;var $i={__name__:t=>t.name??t.f.name,__qualname__:t=>(t.owner??t.f?.owner?(t.owner??t.f.owner).name+".":"")+(t.name??t.f.name),__doc__:t=>t.doc??null,__module__:t=>t.owner?void 0:t.mod??"builtins",__self__:t=>t.self??null};k.builtin_function_or_method.gs=$i;k.wrapper.gs=$i;Object.defineProperty(Me.prototype,"cls",{get(){return this.f instanceof Fe?k.builtin_function_or_method:k.method}});Object.defineProperty(Object.getPrototypeOf(new $e({})),"call",{value:void 0});Ve(k.BaseException,{__init__:[0,1/0,t=>{t[0].args=t.slice(1)}],with_traceback:[1,t=>(t[0].tb=t[1]?.L??null,t[0])],add_note:[1,t=>{(t[0].notes??=V([])).a.push(t[1])}]});k.BaseException.gs={args:t=>G(...t.args),__traceback__:t=>t.tb?new gs(t.tb):null,__cause__:t=>t.cause,__context__:t=>t.ctx,__suppress_context__:t=>t.sup,__notes__:t=>t.notes??void 0};k.BaseException.ss={args:(t,e)=>{t.args=be.vm.arr(e)},__cause__:(t,e)=>{t.cause=e,t.sup=!0},__context__:(t,e)=>{t.ctx=e},__traceback__:(t,e)=>{t.tb=e?.L??null},__suppress_context__:(t,e)=>{t.sup=e}};k.StopIteration.gs={value:t=>t.args[0]??null};k.SystemExit.gs={code:t=>t.args.length>1?G(...t.args):t.args[0]??null};k.ImportError.gs={name:t=>t.mn??null,path:()=>null,msg:t=>t.args[0]??null};k.AttributeError.gs={name:t=>t.an??null,obj:t=>t.ao??null};k.NameError.gs={name:t=>t.nn??null};k.SyntaxError.gs={msg:t=>t.args[0]??null,lineno:t=>t.sy?.l??null,offset:t=>t.sy?t.sy.c+1:null,text:t=>t.sy?.text??null,filename:t=>t.sy?.file??null};k.UnicodeError.gs={encoding:t=>t.args[0],object:t=>t.args[1],start:t=>t.args[2],end:t=>t.args[3],reason:t=>t.args[4]};var _n={ENOENT:[2,"No such file or directory","FileNotFoundError"],EACCES:[13,"Permission denied","PermissionError"],EPERM:[1,"Operation not permitted","PermissionError"],EEXIST:[17,"File exists","FileExistsError"],ENOTDIR:[20,"Not a directory","NotADirectoryError"],EISDIR:[21,"Is a directory","IsADirectoryError"],ENOTEMPTY:[39,"Directory not empty","OSError"],ELOOP:[40,"Too many levels of symbolic links","OSError"],ECONNREFUSED:[111,"Connection refused","ConnectionRefusedError"],ETIMEDOUT:[110,"Connection timed out","TimeoutError"],ECONNRESET:[104,"Connection reset by peer","ConnectionResetError"],EHOSTUNREACH:[113,"No route to host","OSError"],EADDRINUSE:[98,"Address already in use","OSError"],EBADF:[9,"Bad file descriptor","OSError"],EPIPE:[32,"Broken pipe","BrokenPipeError"],EINVAL:[22,"Invalid argument","OSError"],ESRCH:[3,"No such process","ProcessLookupError"],ENOTCONN:[107,"Transport endpoint is not connected","OSError"],ENOEXEC:[8,"Exec format error","OSError"]},Ti=Object.fromEntries(Object.values(_n).map(t=>[t[0],t[2]]));{let t=k.OSError.alloc,e=(s,r)=>{s===k.OSError&&r.length>=2&&Ti[r[0]]&&(s=k[Ti[r[0]]]);let n=t(s,r);return r.length>=2&&r.length<=5&&(n.en=r[0],n.es=r[1],r.length>=3&&(n.fn=r[2],n.args=r.slice(0,2)),r.length===5&&(n.fn2=r[4])),n};for(let s of _r)Le(k[s],k.OSError)&&(k[s].alloc=e);k.OSError.d.set("__init__",K("__init__",1,1/0,s=>{let r=e(k.OSError,s.slice(1));for(let n of["en","es","fn","fn2"])r[n]!==void 0&&(s[0][n]=r[n]);s[0].args=r.args},{owner:k.OSError})),k.OSError.gs={errno:s=>s.en??null,strerror:s=>s.es??null,filename:s=>s.fn??null,filename2:s=>s.fn2??null}}var Ne=(t,e,s)=>{let[r,n,i]=_n[t]??[5,t,"OSError"],a=k.OSError.alloc(k[i],s!==void 0?[r,n,e,null,s]:e===void 0?[r,n]:[r,n,e]);throw new D(a)};var pn=(t,e,s)=>{let r=s.replace(/\r\n?/g,`
`).split(`
`),n=ie(t.kind??"SyntaxError",t.message);return n.sy={file:e,l:t.l,c:t.c,el:t.el,ec:t.ec,text:r[t.l-1]??null,more:!!t.more},new D(n)};function mn(t,e,{mode:s="exec",repl:r=!1,hide:n=!1,warn:i}={}){if(t.includes("\0"))throw pn(new ns("source code cannot contain null bytes",1,0),e,t.replace(/\0/g," "));t.charCodeAt(0)===65279&&(t=t.slice(1));let a;try{a=ai(Wr(t,{mode:s}),e,{repl:r,lines:t.replace(/\r\n?/g,`
`).split(`
`)})}catch(l){throw l instanceof ns?pn(l,e,t):l instanceof RangeError?pn(new ns("too many nested parentheses",1,0),e,t):l}if(en(a),n){let l=o=>{o.hide=!0;for(let f of o.consts)f instanceof Rt&&!f.hide&&l(f)};l(a)}return a.warn?.length&&i?.(a.warn,e,t),a}var Li=(t,e)=>{let s=[],r=n=>{n instanceof ee?s.push(n):n instanceof U?n.a.forEach(r):n instanceof Nt&&n.o?.rep?.()==="Union"?n.a.forEach(i=>r(i===null?k.NoneType:i)):n?.asBase?s.push(n.asBase):n instanceof Nt?m("TypeError",`${e}() argument 2 cannot be a parameterized generic`):m("TypeError",e==="isinstance"?"isinstance() arg 2 must be a type, a tuple of types, or a union":"issubclass() arg 2 must be a class, a tuple of classes, or a union")};return r(t),s},qi=(t,e)=>{if(Vt(t,e))return!0;if(e.isabc&&e.check)return e.check(t);let s=e.cls!==k.type&&X(e.cls,"__instancecheck__");return s?B(be.vm.callSync(s,[e,t])):!1},Ho={enumerate:null,zip:null,map:null,filter:null,reversed:null};for(let t of Object.keys(Ho))k[t]=ti(t);var at={},je=(t,e,s,r,n)=>{at[t]=K(t,e,s,r,n)},fs=(t,e,s,r)=>{at[t]=Ge(t,e,s,r)};je("abs",1,1,([t])=>{let e=X(le(t),"__abs__");if(e)return be.vm.callSync(e,[t]);let s=T(t);if(Q(s))return s<0?Gt(0,s):typeof s=="boolean"?+s:s;if(s instanceof he)return M(Math.abs(s.v));if(s?.abs)return s.abs();m("TypeError",`bad operand type for abs(): '${I(t)}'`)});for(let[t,e,s]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])je(t,1,1,([r])=>{let n=T(r);return Q(n)||(n=z(r)),typeof n=="boolean"&&(n=+n),(n<0?"-":"")+s+cr(n,e)});je("divmod",2,2,function*([t,e],s,r){if(ft(T(t))&&ft(T(e))){let i=T(t),a=T(e);if(Q(i)&&Q(a))return a==0&&m("ZeroDivisionError","integer division or modulo by zero"),G(ms(typeof i=="boolean"?+i:i,typeof a=="boolean"?+a:a),ir(typeof i=="boolean"?+i:i,typeof a=="boolean"?+a:a));let l=st(i),o=st(a);return o===0&&m("ZeroDivisionError","float divmod()"),G(M(ar(l,o)),M(lr(l,o)))}let n=X(le(t),"__divmod__");return n?yield*r.callG(n,[t,e]):(le(t).native&&le(e).native&&m("TypeError",`unsupported operand type(s) for divmod(): '${I(t)}' and '${I(e)}'`),G(yield*St(r,4,t,e),yield*St(r,5,t,e)))});fs("pow","base exp mod=None",function*([t,e,s],r){return s!==null?([t,e,s].every(n=>Q(T(n)))||m("TypeError","pow() 3rd argument not allowed unless all arguments are integers"),or(T(t),T(e),T(s))):yield*St(r,6,t,e)});fs("round","number ndigits=None",([t,e])=>{let s=X(le(t),"__round__");if(s)return be.vm.callSync(s,e===null?[t]:[t,e]);let r=T(t);if(Q(r))return e===null?typeof r=="boolean"?+r:r:Zn(typeof r=="boolean"?+r:r,z(e));if(r instanceof he)return e===null?Qn(r.v):M(Yn(r.v,z(e)));m("TypeError",`type ${I(t)} doesn't define __round__ method`)});fs("sum","iterable / start=0",function*([t,e],s){typeof T(e)=="string"&&m("TypeError","sum() can't sum strings [use ''.join(seq) instead]");let r=yield*s.toArr(t),n=0;if(typeof e=="number")for(;n<r.length&&typeof r[n]=="number";n++)e=Bt(e,r[n]);if(ft(e)&&typeof e!="boolean"&&r[n]instanceof he||e instanceof he){let i=st(e),a=0;for(;n<r.length;n++){let l=r[n];if(!(l instanceof he)&&typeof l!="number")break;let o=l instanceof he?l.v:l,f=i+o;Math.abs(i)>=Math.abs(o)?a+=i-f+o:a+=o-f+i,i=f}a&&Number.isFinite(a)&&(i+=a),e=M(i)}for(;n<r.length;n++)e=yield*St(s,0,e,r[n]),(n&4095)===4095&&(yield Yt);return e});var Fi=(t,e)=>{at[t]=K(t,0,1/0,function*(s,r,n){let i=null,a;for(let[c,d]of r?.items()??[])c==="key"?i=d:c==="default"?a=d:m("TypeError",`${t}() got an unexpected keyword argument '${c}'`);s.length||m("TypeError",`${t} expected at least 1 argument, got 0`),s.length>1&&a!==void 0&&m("TypeError",`Cannot specify a default for ${t}() with multiple positional arguments`);let l=s.length===1?yield*n.toArr(s[0]):s;if(!l.length){if(a!==void 0)return a;m("ValueError",`${t}() iterable argument is empty`)}let o=l[0],f=i===null?o:yield*n.callG(i,[o]);for(let c=1;c<l.length;c++){let d=i===null?l[c]:yield*n.callG(i,[l[c]]);B(ct(e,d,f))&&(o=l[c],f=d)}return o},{kw:!0})};Fi("max",">");Fi("min","<");je("chr",1,1,([t])=>{let e=z(t);return(e<0||e>1114111)&&m("ValueError","chr() arg not in range(0x110000)"),String.fromCodePoint(e)});je("ord",1,1,([t])=>{let e=T(t);if(typeof e=="string"){let s=Wt(e);return s.length!==1&&m("TypeError",`ord() expected a character, but string of length ${s.length} found`),e.codePointAt(0)}if(e instanceof q||e instanceof ne)return e.b.length!==1&&m("TypeError",`ord() expected a character, but string of length ${e.b.length} found`),e.b[0];m("TypeError",`ord() expected string of length 1, but ${I(t)} found`)});je("repr",1,1,([t])=>re(t));je("ascii",1,1,([t])=>bs(t));je("format",1,2,([t,e=""])=>(typeof T(e)!="string"&&m("TypeError",`format() argument 2 must be str, not ${I(e)}`),It(t,T(e))));je("len",1,1,([t])=>{let e=Jt(t);return e===void 0&&m("TypeError",`object of type '${I(t)}' has no len()`),e});je("id",1,1,([t])=>ei(t));je("hash",1,1,([t])=>rs(t));je("callable",1,1,([t])=>t instanceof $e||t instanceof Fe||t instanceof Me||t instanceof ee||!!(t!==null&&typeof t=="object"&&(X(t.cls,"__call__")||t.call)));je("isinstance",2,2,([t,e])=>Li(e,"isinstance").some(s=>qi(t,s)));je("issubclass",2,2,([t,e])=>(t instanceof ee||m("TypeError","issubclass() arg 1 must be a class"),Li(e,"issubclass").some(s=>Le(t,s)||!!(s.isabc&&s.subcheck?.(t)))));var Pr=(t,e)=>{let s=T(t);return typeof s!="string"&&m("TypeError",e==="getattr"||e==="hasattr"?`attribute name must be string, not '${I(t)}'`:`attribute name must be string, not '${I(t)}'`),s};je("getattr",2,3,([t,e,s],r,n)=>n.getattr(t,Pr(e,"getattr"),s));je("hasattr",2,2,([t,e],s,r)=>r.getattr(t,Pr(e,"hasattr"),j)!==j);je("setattr",3,3,([t,e,s],r,n)=>(n.setattr(t,Pr(e),s)!==null&&n.callSync(...n.tail),null));je("delattr",2,2,([t,e],s,r)=>(r.delattr(t,Pr(e))!==null&&r.callSync(...r.tail),null));var Dt=t=>{let e=t.th.f;for(;e&&!e.code;)e=e.back;return e},Ir=t=>{if(!t.L||!t.code.vars.length&&!t.code.cells.length)return t.N??t.G;if(t.N)return t.N;let e=new R;return t.code.vars.forEach((s,r)=>{t.L[r]!==void 0&&!/^\.\d/.test(s)&&e.set(s,t.L[r])}),t.code.cells.forEach((s,r)=>{let n=t.C?.[r]?.v;n!==void 0&&s!=="__class__"&&e.set(s,n)}),e};je("dir",0,1,(t,e,s)=>{if(!t.length)return V(Ir(Dt(s)).keys().sort());let r=X(le(t[0]),"__dir__");if(r)return V(s.arr(s.callSync(r,[t[0]])).slice().sort());let n=ni(t[0]).filter(i=>typeof i=="string");for(let i of["__init__","__new__","__repr__","__str__","__eq__","__hash__"])!(t[0]instanceof lt)&&!n.includes(i)&&n.push(i);return V(n.sort())});je("vars",0,1,(t,e,s)=>{if(!t.length)return Ir(Dt(s));let r=t[0];if(r instanceof lt||r instanceof ee)return r.d;if(r!==null&&typeof r=="object"&&(!r.cls.native||r.d)&&!r.cls.slots)return r.d??=new R;m("TypeError","vars() argument must have __dict__ attribute")});je("globals",0,0,(t,e,s)=>Dt(s).G);je("locals",0,0,(t,e,s)=>Ir(Dt(s)));je("iter",1,2,([t,e],s,r)=>{if(e===void 0)return r.iter(t);let n=!1;return new oe(function*(){if(n)return j;let i=yield*r.callG(t,[]);return Ce(i,e)?(n=!0,j):i},"callable_iterator",!0)});je("next",1,2,function*([t,e],s,r){r.stopv=null;let n=yield*r.next(t);if(n===j){if(e!==void 0)return e;let i=t instanceof Et?t.ret:null;throw t instanceof Et&&(t.ret=null),new D(i!=null?ie("StopIteration",i):ie("StopIteration"))}return n});k.enumerate.make=Ge("enumerate","iterable start=0",([t,e],s)=>{let r=s.iter(t),n=Q(e)?e:z(e);return Ri(r)?new oe(()=>{let i=r.nx();if(i===j)return j;let a=G(n,i);return n=Bt(n,1),a},"enumerate"):new oe(function*(){let i=yield*s.next(r);if(i===j)return j;let a=G(n,i);return n=Bt(n,1),a},"enumerate",!0)});var Ri=t=>t instanceof oe&&!t.gen;k.zip.make=K("zip",0,1/0,(t,e,s)=>{let r=e?.get("strict");for(let l of e?.keys()??[])l!=="strict"&&m("TypeError",`zip() got an unexpected keyword argument '${l}'`);let n=t.map((l,o)=>{try{return s.iter(l)}catch(f){throw f instanceof D&&Le(f.exc.cls,k.TypeError)&&le(l).native&&m("TypeError",`'${I(l)}' object is not iterable`),f}});if(!n.length)return new oe(()=>j,"zip");let i=!1,a=r!==void 0&&B(r);return n.every(Ri)&&!a?new oe(()=>{if(i)return j;let l=[];for(let o of n){let f=o.nx();if(f===j)return i=!0,j;l.push(f)}return new U(l)},"zip"):new oe(function*(){if(i)return j;let l=[];for(let o=0;o<n.length;o++){let f=yield*s.next(n[o]);if(f===j){if(i=!0,a){o&&m("ValueError",`zip() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);for(let c=1;c<n.length;c++)(yield*s.next(n[c]))!==j&&m("ValueError",`zip() argument ${c+1} is longer than argument${c>1?"s 1-"+c:" 1"}`)}return j}l.push(f)}return new U(l)},"zip",!0)},{kw:!0});k.map.make=K("map",0,1/0,(t,e,s)=>{t.length<2&&m("TypeError","map() must have at least two arguments.");let[r,...n]=t,i=n.map(l=>s.iter(l)),a=!1;return new oe(function*(){if(a)return j;let l=[];for(let o of i){let f=yield*s.next(o);if(f===j)return a=!0,j;l.push(f)}return yield*s.callG(r,l)},"map",!0)});k.filter.make=K("filter",2,2,([t,e],s,r)=>{let n=r.iter(e);return new oe(function*(){for(;;){let i=yield*r.next(n);if(i===j)return j;if(B(t===null?i:yield*r.callG(t,[i])))return i}},"filter",!0)});k.reversed.make=K("reversed",1,1,([t],e,s)=>{let r=X(le(t),"__reversed__");return r?s.callSync(r,[t]):Xs(t)});je("all",1,1,function*([t],e,s){let r=bt(t);if(r){for(let i of r)if(!B(i))return!1;return!0}let n=s.iter(t);for(;;){let i=yield*s.next(n);if(i===j)return!0;if(!B(i))return!1}});je("any",1,1,function*([t],e,s){let r=bt(t);if(r){for(let i of r)if(B(i))return!0;return!1}let n=s.iter(t);for(;;){let i=yield*s.next(n);if(i===j)return!1;if(B(i))return!0}});at.sorted=K("sorted",1,1,function*([t],e,s){let r=null,n=!1;for(let[i,a]of e?.items()??[])i==="key"?r=a:i==="reverse"?n=B(a):m("TypeError",`sort() got an unexpected keyword argument '${i}'`);return V(yield*Sr(s,yield*s.toArr(t),r,n))},{kw:!0});at.print=K("print",0,1/0,function*(t,e,s){let r=" ",n=`
`,i=null,a=!1;if(e)for(let[f,c]of e.items())f==="sep"||f==="end"?(c!==null&&typeof T(c)!="string"&&m("TypeError",`${f} must be None or a string, not ${I(c)}`),c!==null&&(f==="sep"?r=T(c):n=T(c))):f==="file"?i=c:f==="flush"?a=B(c):m("TypeError",`'${f}' is an invalid keyword argument for print()`);let l="";for(let f=0;f<t.length;f++)l+=(f?r:"")+Ie(t[f]);l+=n;let o=i??s.host.sys?.d.get("stdout")??null;return o===null||(o.put?(o.put(l),a&&o.flush?.()):(yield*s.callG(s.getattr(o,"write"),[l]),a&&(yield*s.callG(s.getattr(o,"flush"),[])))),null},{kw:!0});je("input",0,1,function*([t],e,s){let r=s.host.sys.d.get("stdin");if(r?.askLine){let i=yield*r.askLine(t===void 0?"":Ie(t),s);return i===null&&m("EOFError","EOF when reading a line"),i}t!==void 0&&(yield*s.callG(at.print,[t],R.of({end:""})));let n=T(yield*s.callG(s.getattr(r,"readline"),[]));return n||m("EOFError","EOF when reading a line"),n.replace(/\n$/,"")});var Mi=function*(t,e,s,r){let n=new vs(e,s);return n.N=r===s?null:r,s.has("__builtins__")||s.set("__builtins__",t.biMod),n.L=[],e.cells?.length&&(n.C=e.cells.map(()=>new dr(void 0))),yield new Zt(n)};var Di=(t,e,s,r)=>{let n=Dt(t);return e===null?[n.G,s??Ir(n)]:(e instanceof R||m("TypeError",`${r}() globals must be a dict, not ${I(e)}`),s!==null&&!(s instanceof R)&&m("TypeError","locals must be a mapping"),[e,s??e])};fs("eval","source globals=None locals=None /",function*([t,e,s],r){let[n,i]=Di(r,e,s,"eval"),a=t;if(!(t instanceof Rt)){let l=t instanceof q?new TextDecoder().decode(t.b):T(t);typeof l!="string"&&m("TypeError","eval() arg 1 must be a string, bytes or code object"),a=mn(l.replace(/^[ \t]+/,""),"<string>",{mode:"eval"})}return yield*Mi(r,a,n,i)});fs("exec","source globals=None locals=None /",function*([t,e,s],r){let[n,i]=Di(r,e,s,"exec"),a=t;if(!(t instanceof Rt)){let l=t instanceof q?new TextDecoder().decode(t.b):T(t);typeof l!="string"&&m("TypeError","exec() arg 1 must be a string, bytes or code object"),a=mn(l,"<string>",{warn:r.host.warn})}return yield*Mi(r,a,n,i),null});fs("compile","source filename mode flags=0 dont_inherit=False optimize=-1",([t,e,s])=>{let r=t instanceof q?new TextDecoder().decode(t.b):T(t);return typeof r!="string"&&m("TypeError","compile() arg 1 must be a string, bytes or AST object"),["exec","eval","single"].includes(s)||m("ValueError","compile() mode must be 'exec', 'eval' or 'single'"),mn(r,Ie(e),{mode:s==="eval"?"eval":"exec",repl:s==="single"})});at.__import__=Ge("__import__","name globals=None locals=None fromlist=None level=0",function*([t,,,e,s],r){return yield*r.importG(Ie(t),s,e===null?null:r.arr(e),Dt(r).G)});k.super.make=K("super",0,2,(t,e,s)=>{if(t.length)return new ss(t[0],t[1]??null);let r=Dt(s),n=r?.code.cells?.indexOf("__class__")??-1;(!r||!r.code.argc)&&m("RuntimeError","super(): no arguments"),n<0&&m("RuntimeError","super(): __class__ cell not found");let i=r.C[n].v;i===void 0&&m("RuntimeError","super(): empty __class__ cell");let a=r.L[0];if(a===void 0||r.code.cellargs?.some(l=>l[0]===0)){let l=r.code.cells.indexOf(r.code.vars[0]);l>=0&&(a=r.C[l].v)}return new ss(i,a)});k.type.make3=function*(t,e,s){let[r,n,i]=e;typeof T(r)!="string"&&m("TypeError",`type.__new__() argument 1 must be str, not ${I(r)}`),n instanceof U||m("TypeError",`type.__new__() argument 2 must be tuple, not ${I(n)}`),i instanceof R||m("TypeError",`type.__new__() argument 3 must be dict, not ${I(i)}`);let a=t.mkclass(k.type,T(r),n.a.length?n.a:[k.object],i);return i.has("__module__")||(a.mod=Dt(t).G.get("__name__")??"builtins"),yield*t.finish(a,s),a};je("breakpoint",0,1/0,function*(t,e,s){return s.host.breakpoint?yield*s.host.breakpoint(s,Dt(s)):null},{kw:!0});fs("help","request=None",function*([t],e){let s=e.host.help?e.host.help(e,t):"";return yield*e.host.page?.(s)??null});var Ui=t=>{let e=new de(new ee("Quitter",[k.object],{native:!0,mod:"_sitebuiltins"}));return e.rep=()=>`Use ${t}() or Ctrl-D (i.e. EOF) to exit`,e.call=K(t,0,1,([s])=>{throw new D(ie("SystemExit",s??null))}),e};at.exit=Ui("exit");at.quit=Ui("quit");var hn=(t,e)=>{let s=new de(new ee("_Printer",[k.object],{native:!0,mod:"_sitebuiltins"}));return s.rep=()=>e,s.call=K(t,0,0,(r,n,i)=>(i.host.out(e+`
`),null)),s};at.credits=hn("credits",`    Python is made by its community and the Python Software Foundation. See www.python.org.
    This one is a simulator, written for Shell School.`);at.copyright=hn("copyright",`Python: copyright (c) the Python Software Foundation.
This simulator: Shell School.`);at.license=hn("license","Type license() to see the full license text");k.memoryview=Object.assign(new ee("memoryview",[k.object],{native:!0}),{make:K("memoryview",1,1,([t])=>(t instanceof q||t instanceof ne||m("TypeError",`memoryview: a bytes-like object is required, not '${I(t)}'`),new q(t.b)))});k.complex=Object.assign(new ee("complex",[k.object],{native:!0}),{make:K("complex",0,2,()=>m("ValueError","complex numbers are not part of this simulation"))});function bl(){let t=new R;for(let[e,s]of Object.entries(at))t.set(e,s);for(let e of["int","float","str","bytes","bytearray","list","tuple","dict","set","frozenset","range","slice","bool","type","object","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview","complex"])t.set(e,k[e]);for(let e of _r)t.set(e,k[e]);return t.set("IOError",k.OSError),t.set("EnvironmentError",k.OSError),t.set("None",null),t.set("True",!0),t.set("False",!1),t.set("Ellipsis",ur),t.set("NotImplemented",yt),t.set("__debug__",!0),t.set("__name__","builtins"),t}var fe=t=>{let e=T(t);if(ft(e))return st(e);let s=X(le(t),"__float__")??X(le(t),"__index__");if(s)return fe(be.vm.callSync(s,[t]));m("TypeError",`must be real number, not ${I(t)}`)},jr=(t,...e)=>(Number.isNaN(t)&&!e.some(Number.isNaN)&&m("ValueError","math domain error"),!Number.isFinite(t)&&e.every(Number.isFinite)&&m("OverflowError","math range error"),M(t)),Xe={},Ut=t=>{let e=T(t);return Q(e)?typeof e=="boolean"?+e:e:z(t)};function ea(t){let e=Ze(t);if(e<0n&&m("ValueError","isqrt() argument must be nonnegative"),e<2n)return Number(e);let s=BigInt(Math.floor(Math.sqrt(Number(e))));for(;;){let r=s+e/s>>1n;if(r===s||r===s+1n||r===s-1n){s=r;break}s=r}for(;s*s>e;)s--;for(;(s+1n)*(s+1n)<=e;)s++;return tt(s)}var zi=(t,e)=>{for(t=Ze(t),e=Ze(e),t<0n&&(t=-t),e<0n&&(e=-e);e;)[t,e]=[e,t%e];return tt(t)};Xe.math=()=>{let t={};for(let r of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","exp","expm1","cbrt"])t[r]=["x /",([n])=>jr(Math[r](fe(n)),fe(n))];let e=(r,n)=>{let i=T(r);if(typeof i=="bigint"){i<=0n&&m("ValueError","math domain error");let l=Math.max(0,es(i)-60);return n(Number(i>>BigInt(l)))+l*n(2)}let a=fe(r);return a<=0&&m("ValueError","math domain error"),n(a)},s=(r,n)=>["x /",([i])=>{let a=T(i);if(Q(a))return Ut(a);let l=X(le(i),`__${r}__`);return l?be.vm.callSync(l,[i]):ts(n(fe(i)))}];return H("math",{pi:M(Math.PI),e:M(Math.E),tau:M(2*Math.PI),inf:M(1/0),nan:M(NaN),...te({...t,sqrt:["x /",([r])=>{let n=fe(r);return n<0&&m("ValueError","math domain error"),M(Math.sqrt(n))}],floor:s("floor",Math.floor),ceil:s("ceil",Math.ceil),trunc:s("trunc",Math.trunc),fabs:["x /",([r])=>M(Math.abs(fe(r)))],pow:["x y /",([r,n])=>jr(Math.pow(fe(r),fe(n)),fe(r),fe(n))],atan2:["y x /",([r,n])=>M(Math.atan2(fe(r),fe(n)))],hypot:["*a",([r])=>M(Math.hypot(...r.map(fe)))],degrees:["x /",([r])=>M(fe(r)*180/Math.PI)],radians:["x /",([r])=>M(fe(r)*Math.PI/180)],log:["x base=None /",([r,n])=>{let i=e(r,Math.log);if(n===null)return M(i);let a=e(n,Math.log);return a===0&&m("ZeroDivisionError","float division by zero"),M(i/a)}],log2:["x /",([r])=>M(e(r,Math.log2))],log10:["x /",([r])=>M(e(r,Math.log10))],log1p:["x /",([r])=>jr(Math.log1p(fe(r)),fe(r))],isqrt:["n /",([r])=>ea(Ut(r))],gcd:["*a",([r])=>r.reduce((n,i)=>zi(n,Ut(i)),0)],lcm:["*a",([r])=>r.reduce((n,i)=>{if(i=Ut(i),n==0||i==0)return 0;let a=ps(n,i);return ms(a<0?Gt(0,a):a,zi(n,i))},1)],factorial:["x /",([r])=>{r instanceof he&&m("TypeError","'float' object cannot be interpreted as an integer");let n=Number(Ut(r));n<0&&m("ValueError","factorial() not defined for negative values"),n>2e4&&m("OverflowError","factorial() argument is too big for this simulation");let i=1n;for(let a=2n;a<=BigInt(n);a++)i*=a;return tt(i)}],comb:["n k /",([r,n])=>{if(r=Ze(Ut(r)),n=Ze(Ut(n)),(r<0n||n<0n)&&m("ValueError",`${r<0n?"n":"k"} must be a non-negative integer`),n>r)return 0;n>r-n&&(n=r-n);let i=1n;for(let a=0n;a<n;a++)i=i*(r-a)/(a+1n);return tt(i)}],perm:["n k=None /",([r,n])=>{if(r=Ze(Ut(r)),n=n===null?r:Ze(Ut(n)),n>r)return 0;let i=1n;for(let a=0n;a<n;a++)i*=r-a;return tt(i)}],isnan:["x /",([r])=>Number.isNaN(fe(r))],isinf:["x /",([r])=>{let n=fe(r);return!Number.isFinite(n)&&!Number.isNaN(n)}],isfinite:["x /",([r])=>Number.isFinite(fe(r))],isclose:["a b * rel_tol=1e-09 abs_tol=0.0",([r,n,i,a])=>(r=fe(r),n=fe(n),i=typeof i=="string"?+i:fe(i),a=typeof a=="string"?+a:fe(a),r===n||Number.isFinite(r)&&Number.isFinite(n)&&Math.abs(r-n)<=Math.max(i*Math.max(Math.abs(r),Math.abs(n)),a))],copysign:["x y /",([r,n])=>{let i=fe(n);return M(Math.abs(fe(r))*(i<0||Object.is(i,-0)?-1:1))}],fmod:["x y /",([r,n])=>jr(fe(r)%fe(n),fe(r),fe(n))],modf:["x /",([r])=>{let n=fe(r),i=Math.trunc(n);return G(M(n-i),M(i))}],prod:["iterable * start=1",function*([r,n],i){let a=n;for(let l of yield*i.toArr(r))a=yield*St(i,2,a,l);return a}],fsum:["seq /",([r],n)=>{let i=[];for(let a of n.arr(r)){let l=fe(a),o=[];for(let f of i){Math.abs(l)<Math.abs(f)&&([l,f]=[f,l]);let c=l+f,d=f-(c-l);d&&o.push(d),l=c}o.push(l),i=o}return M(i.reduceRight((a,l)=>a+l,0))}],dist:["p q /",([r,n],i)=>{let a=i.arr(r).map(fe),l=i.arr(n).map(fe);return M(Math.hypot(...a.map((o,f)=>o-l[f])))}],frexp:["x /",([r])=>{let n=fe(r);if(!n)return G(M(n),0);let i=Math.floor(Math.log2(Math.abs(n)))+1,a=n/2**i;return Math.abs(a)>=1&&(a/=2,i++),G(M(a),i)}],ldexp:["x i /",([r,n])=>M(fe(r)*2**Number(n))],ulp:["x /",([r])=>{let n=Math.abs(fe(r));return M(n<2**-1022?5e-324:2**(Math.floor(Math.log2(n))-52))}]})})};var Vi=jt("struct_time","time",["tm_year","tm_mon","tm_mday","tm_hour","tm_min","tm_sec","tm_wday","tm_yday","tm_isdst"],{tm_zone:()=>"UTC",tm_gmtoff:()=>0}),Bi=t=>{let e=new Date(t);return Vi([e.getUTCFullYear(),e.getUTCMonth()+1,e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),(e.getUTCDay()+6)%7,Math.floor((Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())-Date.UTC(e.getUTCFullYear(),0,1))/864e5)+1,0])},gn=t=>{let e=t.a;return Date.UTC(Number(e[0]),e[1]-1,e[2],e[3],e[4],e[5])};Xe.time=(t,e)=>{let s=a=>a==null?e.clock():fe(a)*1e3,r=a=>tt(BigInt(Math.round(a()*1e3))*1000n),n=e.now(),i=function*([a]){let l=fe(a);return l<0&&m("ValueError","sleep length must be non-negative"),Number.isNaN(l)&&m("ValueError","Invalid value NaN (not a number)"),e.show(!1),yield new Ue({until:e.now()+l*1e3}),null};return H("time",{timezone:0,altzone:0,daylight:0,tzname:G("UTC","UTC"),struct_time:Vi([1970,1,1,0,0,0,3,1,0]).cls,...te({time:["",()=>M(e.clock()/1e3)],time_ns:["",()=>r(()=>e.clock())],perf_counter:["",()=>M((e.now()+98765)/1e3)],perf_counter_ns:["",()=>r(()=>e.now())],monotonic:["",()=>M((e.now()+3564720)/1e3)],monotonic_ns:["",()=>r(()=>e.now())],process_time:["",()=>M((e.now()-n+18)/1e3)],thread_time:["",()=>M((e.now()-n)/1e3)],sleep:["secs /",i],gmtime:["secs=None /",([a])=>Bi(s(a))],localtime:["secs=None /",([a])=>Bi(s(a))],mktime:["t /",([a])=>M(gn(a)/1e3)],strftime:["format t=None /",([a,l])=>Vs(a,l===null?e.clock():gn(l))],ctime:["secs=None /",([a])=>Vs("%a %b %e %H:%M:%S %Y",s(a))],asctime:["t=None /",([a])=>Vs("%a %b %e %H:%M:%S %Y",a===null?e.clock():gn(a))],strptime:["string format=%a",([a,l],o)=>o.callSync(o.getattr(o.callSync(o.getattr(o.callSync(at.__import__,["datetime"]),"datetime").d.get("strptime").f,[o.getattr(o.modules.get("datetime"),"datetime"),a,l]),"timetuple"),[])],tzset:["",()=>null]})})};var ta="itertools";var Or=(t,e)=>{let s=null;return new oe(function*(){s??=e();let n=s.next();for(;!n.done&&!n.value?.out;){let i;try{i=yield n.value}catch(a){n=s.throw(a);continue}n=s.next(i)}return n.done?j:n.value.v},t,!0)},We=t=>({out:!0,v:t});Xe.itertools=()=>{let t={},e=(o,f,c)=>{let d=we(o,ta,{});return d.make=Ge(o,f,(g,x)=>{let E=Or(o,()=>c(g,x));return E.cls2=d,Object.defineProperty(E,"cls",{value:d}),E}),t[o]=d,d};e("count","start=0 step=1",function*([o,f],c){let d=o;for(;;)yield We(d),d=yield*St(c,0,d,f)}),e("repeat","object times=None",function*([o,f]){if(f===null)for(;;)yield We(o);for(let c=0;c<f;c++)yield We(o)}),e("cycle","iterable /",function*([o],f){let c=yield*f.toArr(o);if(c.length)for(;;)for(let d of c)yield We(d)});let s=function*(o,f){for(let c of o){let d=f.iter(c),g;for(;(g=yield*f.next(d))!==j;)yield We(g)}},r=e("chain","*iterables",function*([o],f){yield*s(o,f)}),n=Ge("from_iterable","iterable /",([o],f)=>Or("chain",function*(){let c=f.iter(o),d;for(;(d=yield*f.next(c))!==j;)yield*s([d],f)}));n.stat=!0,r.d.set("from_iterable",n),e("islice","iterable a b=None c=None /",function*([o,f,c,d],g){let x=c===null&&d===null,E=x||f===null?0:z(f),h=x?f===null?1/0:z(f):c===null?1/0:z(c),u=d===null?1:z(d);(E<0||h<0||u<1)&&m("ValueError","Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.");let p=g.iter(o),y=0,_=E;for(;y<h;){if(_>=h){for(;y<E&&(yield*g.next(p))!==j;)y++;return}let b=yield*g.next(p);if(b===j)return;y===_&&(_+=u,yield We(b)),y++}}),t.islice.make.max=4;let i=t.islice.make,a=i.f;i.f=(o,f,c)=>o.length>=3?a([o[0],o[1],o[2]??null,...o[3]!==void 0?[o[3]]:[]].map((d,g)=>g===2&&d===null?sa:d),f,c):a(o,f,c),e("takewhile","predicate iterable /",function*([o,f],c){let d=c.iter(f),g;for(;(g=yield*c.next(d))!==j;){if(!B(yield*c.callG(o,[g])))return;yield We(g)}}),e("dropwhile","predicate iterable /",function*([o,f],c){let d=c.iter(f),g,x=!1;for(;(g=yield*c.next(d))!==j;)!x&&B(yield*c.callG(o,[g]))||(x=!0,yield We(g))}),e("filterfalse","function iterable /",function*([o,f],c){let d=c.iter(f),g;for(;(g=yield*c.next(d))!==j;)B(o===null?g:yield*c.callG(o,[g]))||(yield We(g))}),e("compress","data selectors",function*([o,f],c){let d=c.iter(o),g=c.iter(f);for(;;){let x=yield*c.next(d),E=yield*c.next(g);if(x===j||E===j)return;B(E)&&(yield We(x))}}),e("starmap","function iterable /",function*([o,f],c){let d=c.iter(f),g;for(;(g=yield*c.next(d))!==j;)yield We(yield*c.callG(o,(yield*c.toArr(g)).slice()))}),e("accumulate","iterable func=None * initial=None",function*([o,f,c],d){let g=d.iter(o),x=c;if(x===null&&(x=yield*d.next(g),x===j))return;yield We(x);let E;for(;(E=yield*d.next(g))!==j;)x=f===null?yield*St(d,0,x,E):yield*d.callG(f,[x,E]),yield We(x)}),e("pairwise","iterable /",function*([o],f){let c=f.iter(o),d=yield*f.next(c);if(d===j)return;let g;for(;(g=yield*f.next(c))!==j;)yield We(G(d,g)),d=g}),e("batched","iterable n",function*([o,f],c){f<1&&m("ValueError","n must be at least one");let d=c.iter(o);for(;;){let g=[];for(;g.length<f;){let x=yield*c.next(d);if(x===j)break;g.push(x)}if(!g.length||(yield We(new U(g)),g.length<f))return}}),e("zip_longest","*iterables fillvalue=None",function*([o,f],c){let d=o.map(x=>c.iter(x)),g=d.length;if(g)for(;;){let x=[];for(let E=0;E<d.length;E++){let h=d[E]===null?j:yield*c.next(d[E]);if(h===j){if(d[E]!==null&&(d[E]=null,g--),!g)return;h=f}x.push(h)}yield We(new U(x))}}),e("product","*iterables repeat=1",function*([o,f],c){let d=[];for(let E of o)d.push((yield*c.toArr(E)).slice());let g=[];for(let E=0;E<f;E++)g.push(...d);let x=g.map(()=>0);if(!g.some(E=>!E.length))for(;;){yield We(new U(x.map((h,u)=>g[u][h])));let E=g.length-1;for(;E>=0&&!(++x[E]<g[E].length);E--)x[E]=0;if(E<0)return}});let l=(o,f)=>function*([c,d],g){let x=(yield*g.toArr(c)).slice(),E=x.length,h=d===null?E:z(d);h<0&&m("ValueError","r must be non-negative");let u=[],p=function*(y){if(u.length===h){yield We(new U(u.map(_=>x[_])));return}for(let _=f?0:y;_<E;_++)f&&u.includes(_)||(u.push(_),yield*p(o?_:_+1),u.pop())};yield*p(0)};return e("combinations","iterable r",l(!1)),e("combinations_with_replacement","iterable r",l(!0)),e("permutations","iterable r=None",l(!1,!0)),e("groupby","iterable key=None",function*([o,f],c){let d=c.iter(o),g=yield*c.next(d),x=g===j?null:f===null?g:yield*c.callG(f,[g]),E=0;for(;g!==j;){let h=x,u=++E,p=!0,y=Or("_grouper",function*(){for(;;){if(u!==E||g===j||!p&&(g=yield*c.next(d),g===j||(x=f===null?g:yield*c.callG(f,[g]),!Ce(x,h))))return;p=!1,yield We(g)}});for(yield We(G(h,y));g!==j&&Ce(x,h)&&u===E&&(g=yield*c.next(d),g!==j);)x=f===null?g:yield*c.callG(f,[g])}}),t.tee=Ge("tee","iterable n=2 /",([o,f],c)=>{let d=c.iter(o),g=Array.from({length:f},()=>[]);return new U(g.map(x=>Or("_tee",function*(){for(;;){if(!x.length){let E=yield*c.next(d);if(E===j)return;for(let h of g)h.push(E)}yield We(x.shift())}})))}),H("itertools",t)};var sa=9007199254740991;Xe._functools=t=>{let e=we("partial","functools",{make:["*a **kw",([n,i])=>{n.length||m("TypeError","type 'partial' takes at least one argument");let a=Ee(e,{fn:n[0],a:n.slice(1),kw:i});return a.call=K("partial",0,1/0,function*(l,o,f){let c=i.copy();for(let[d,g]of o?.items()??[])c.set(d,g);return yield*f.callG(a.fn,[...a.a,...l],c)},{kw:!0}),a.rep=()=>`functools.partial(${[re(a.fn),...a.a.map(re),...i.items().map(([l,o])=>`${l}=${re(o)}`)].join(", ")})`,a}],get:{func:n=>n.fn,args:n=>G(...n.a),keywords:n=>n.kw},free:!0}),s=jt("CacheInfo","functools",["hits","misses","maxsize","currsize"],{}),r=(n,i)=>{let a=new Map,l=0,o=0,f=Ee(we("_lru_cache_wrapper","functools",{free:!0}));return f.call=K("wrapper",0,1/0,function*(c,d,g){let x=pr(new U([...c,...(d?.items()??[]).map(([h,u])=>G(h,u))]));if(a.has(x)){l++;let h=a.get(x);return a.delete(x),a.set(x,h),h}let E=yield*g.callG(n,c,d);return o++,a.set(x,E),i!==null&&a.size>i&&a.delete(a.keys().next().value),E},{kw:!0}),f.d=zs({__wrapped__:n,__name__:t.getattr(n,"__name__","f"),__doc__:t.getattr(n,"__doc__",null),cache_info:K("cache_info",0,0,()=>s([l,o,i,a.size],{rep:()=>`CacheInfo(hits=${l}, misses=${o}, maxsize=${re(i)}, currsize=${a.size})`})),cache_clear:K("cache_clear",0,0,()=>(a.clear(),l=o=0,null))}),f.rep=()=>"<functools._lru_cache_wrapper object at 0x7f1a2c40d0f0>",f.cls.d.set("__get__",K("__get__",1,3,([c,d])=>d===null?c:new Me(d,c))),f};return H("_functools",{partial:e,...te({reduce:["function iterable initial=None /",function*([n,i,a],l){let o=l.iter(i),f=a;f===null&&(f=yield*l.next(o),f===j&&m("TypeError","reduce() of empty iterable with no initial value"));let c;for(;(c=yield*l.next(o))!==j;)f=yield*l.callG(n,[f,c]);return f}],lru_cache:["maxsize=128 typed=False",([n])=>n!==null&&!Q(n)?r(n,128):K("deco",1,1,([i])=>r(i,n))],cache:["user_function /",([n])=>r(n,null)]})})};Xe.operator=t=>{let e={};["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and_","or_","xor","matmul"].forEach((n,i)=>{e[n]=["a b /",function*([a,l],o){return yield*St(o,i,a,l)}]});for(let[n,i]of[["lt","<"],["le","<="],["gt",">"],["ge",">="]])e[n]=["a b /",([a,l])=>ct(i,a,l)];e.eq=["a b /",([n,i])=>Ce(n,i)],e.ne=["a b /",([n,i])=>!Ce(n,i)],e.not_=["a /",([n])=>!B(n)],e.truth=["a /",([n])=>B(n)],e.is_=["a b /",([n,i])=>n===i],e.neg=["a /",([n])=>Ds(0,n)],e.concat=e.add,e.contains=["a b /",([n,i],a)=>qt(a,n,i)??a.arr(n).some(o=>Ce(o,i))],e.getitem=["a b /",([n,i],a)=>a.getitem(n,i)],e.setitem=["a b c /",([n,i,a],l)=>(is(l,n,i,a),null)],e.delitem=["a b /",([n,i],a)=>(Es(a,n,i),null)],e.abs=["a /",([n],i)=>i.callSync(at.abs,[n])],e.index=["a /",([n])=>z(n)];let r=(n,i)=>we(n,"operator",{make:["*a **kw",([a,l])=>{let o=Ee(be.vm[n],{});return o.call=i(a,l),o.rep=()=>`operator.${n}(${a.map(re).join(", ")})`,o}]});return t.itemgetter=r("itemgetter",n=>K("itemgetter",1,1,([i],a,l)=>n.length===1?l.getitem(i,n[0]):new U(n.map(o=>l.getitem(i,o))))),t.attrgetter=r("attrgetter",n=>{let i=(a,l,o)=>l.split(".").reduce((f,c)=>o.getattr(f,c),a);return K("attrgetter",1,1,([a],l,o)=>n.length===1?i(a,n[0],o):new U(n.map(f=>i(a,f,o))))}),t.methodcaller=r("methodcaller",(n,i)=>K("methodcaller",1,1,function*([a],l,o){return yield*o.callG(o.getattr(a,n[0]),n.slice(1),i)})),H("operator",{...te(e),itemgetter:t.itemgetter,attrgetter:t.attrgetter,methodcaller:t.methodcaller})};var bn=class{constructor(){this.m=new Uint32Array(624),this.i=625,this.gn=null}init(e){let s=this.m;s[0]=e>>>0;for(let r=1;r<624;r++){let n=s[r-1]^s[r-1]>>>30;s[r]=Math.imul(n,1812433253)+r>>>0}this.i=624}key(e){this.init(19650218);let s=this.m,r=1,n=0;for(let i=Math.max(624,e.length);i;i--)s[r]=(s[r]^Math.imul(s[r-1]^s[r-1]>>>30,1664525))+e[n]+n>>>0,r++,n++,r>=624&&(s[0]=s[623],r=1),n>=e.length&&(n=0);for(let i=623;i;i--)s[r]=(s[r]^Math.imul(s[r-1]^s[r-1]>>>30,1566083941))-r>>>0,r++,r>=624&&(s[0]=s[623],r=1);s[0]=2147483648,this.gn=null}u32(){let e=this.m;if(this.i>=624){for(let r=0;r<624;r++){let n=e[r]&2147483648|e[(r+1)%624]&2147483647;e[r]=e[(r+397)%624]^n>>>1^(n&1?2567483615:0)}this.i=0}let s=e[this.i++];return s^=s>>>11,s^=s<<7&2636928640,s^=s<<15&4022730752,s^=s>>>18,s>>>0}dbl(){let e=this.u32()>>>5,s=this.u32()>>>6;return(e*67108864+s)/9007199254740992}bits(e){if(e<=32)return e===0?0:this.u32()>>>32-e;let s=0n,r=0n;for(let n=e;n>0;n-=32){let i=this.u32();n<32&&(i>>>=32-n),s|=BigInt(i)<<r,r+=32n}return tt(s)}below(e){if(e<=0)return 0;let s=es(e),r=this.bits(s);for(;r>=e;)r=this.bits(s);return r}};Xe._random=(t,e)=>{let{sha512:s}=e.hashes(),r=()=>{let a=new bn;return a.key([...crypto.getRandomValues(new Uint32Array(8))]),a},n=(a,l)=>{if(l===null){a.key([...crypto.getRandomValues(new Uint32Array(8))]);return}let o=T(l),f;if(typeof o=="string"||o instanceof q||o instanceof ne){let d=typeof o=="string"?new TextEncoder().encode(o):o.b,g=s(d);f=0n;for(let x of[...d,...g])f=f<<8n|BigInt(x)}else Q(o)?(f=Ze(typeof o=="boolean"?+o:o),f<0n&&(f=-f)):o instanceof he?f=Ze(Math.abs(rs(o))):m("TypeError",`The only supported seed types are: None,
int, float, str, bytes, and bytearray.`);let c=[];do c.push(Number(f&0xffffffffn)),f>>=32n;while(f);a.key(c)},i=we("MT","_random",{make:["",()=>Ee(i,{g:r()})],m:{random:["",([a])=>M(a.g.dbl())],seed:["a=None",([a,l])=>(n(a.g,l),null)],getrandbits:["k /",([a,l])=>(l<0&&m("ValueError","number of bits must be non-negative"),a.g.bits(z(l)))],below:["n /",([a,l])=>a.g.below(l)],getstate:["",([a])=>G(3,new U([...a.g.m,a.g.i]),null)],setstate:["st /",([a,l])=>(a.g.m.set(l.a[1].a.slice(0,624)),a.g.i=l.a[1].a[624],null)]}});return H("_random",{MT:i})};var Wi=t=>t===null||typeof t!="object"||t instanceof he||t instanceof q||t instanceof $e||t instanceof ee||t instanceof Fe||t instanceof lt||t instanceof ue&&t.fz,Xi=t=>{if(Wi(t)||t instanceof U)return t;if(t instanceof _e){let e=new _e(t.a.slice());return t.cls.native||(e.cls=t.cls),t.d&&(e.d=t.d.copy()),e}if(t instanceof R){let e=t.copy();return t.cls!==k.dict&&(e.cls=t.cls),t.d&&(e.d=t.d.copy()),t.df!==void 0&&(e.df=t.df),e}if(t instanceof ue){let e=new ue(!1);return e.m=new Map(t.m),e.cls=t.cls,e}if(t instanceof ne)return new ne(t.b.slice());if(t instanceof de){let e=Se(t.cls,"__copy__");if(e)return be.vm.callSync(e,[t]);let s=Object.assign(new de(t.cls),t);return t.d&&(s.d=t.d.copy()),s}if(t instanceof nt){let e=new nt(t.cls,t.args);return Object.assign(e,t),e}return t},As=(t,e)=>{if(Wi(t))return t;if(e.has(t))return e.get(t);if(t instanceof U){let n=t.a.map(a=>As(a,e));if(n.every((a,l)=>a===t.a[l]))return t;let i=new U(n);return(!t.cls.native||t.cls!==k.tuple)&&(i.cls=t.cls),i}let s=t instanceof de?X(t.cls,"__deepcopy__"):null;if(s)return be.vm.callSync(s,[t,new R]);let r=Xi(t);if(e.set(t,r),r instanceof _e)r.a=r.a.map(n=>As(n,e));else if(r instanceof R){let n=r.items();r.m=new Map;for(let[i,a]of n)r.set(As(i,e),As(a,e))}if(r.d instanceof R&&r!==t)for(let[n,i]of r.d.items())r.d.set(n,As(i,e));return r};Xe.copy=()=>H("copy",{Error:it("Error","copy"),...te({copy:["x",([t])=>Xi(t)],deepcopy:["x memo=None",([t])=>As(t,new Map)]})});Xe.types=t=>{let e=we("SimpleNamespace","types",{free:!0,make:["**kw",([r])=>{let n=Ee(e);return n.d=r,n.rep=()=>`namespace(${n.d.items().map(([i,a])=>`${i}=${re(a)}`).join(", ")})`,n}],m:{__eq__:["o",([r,n])=>n?.cls===e?Ce(r.d,n.d):yt]}}),s=we("mappingproxy","types",{make:["m",([r])=>{let n=r.copy();return n.setitem=null,n}]});return H("types",{SimpleNamespace:e,FunctionType:k.function,LambdaType:k.function,MethodType:k.method,BuiltinFunctionType:k.builtin_function_or_method,GeneratorType:k.generator,ModuleType:k.module,NoneType:k.NoneType,TracebackType:k.traceback,MappingProxyType:s,GenericAlias:k.alias,CodeType:k.code,EllipsisType:k.ellipsis})};Xe.abc=()=>{let t=new ee("ABCMeta",[k.type],{native:!0,mod:"abc"});t.d.set("register",K("register",2,2,([n,i])=>((n.virt??=[]).push(i),i),{owner:t}));let e=new ee("ABC",[k.object],{mod:"abc",meta:t});e.isabc=!0,e.alloc=k.object.alloc,e.native=!1;let s=n=>((n.d??=new R).set("__isabstractmethod__",!0),n),r=K("abstractmethod",1,1,([n])=>n instanceof $e?s(n):n.f?.code?(s(n.f),n):(n.g&&s(n.g),n));return k.type.isabc=void 0,Object.defineProperty(t,"isabcmeta",{value:!0}),H("abc",{ABC:e,ABCMeta:t,abstractmethod:r,abstractproperty:K("abstractproperty",1,1,([n])=>{let i=k.property.make.f([n],null,be.vm);return s(n),i}),get_cache_token:K("get_cache_token",0,0,()=>0)})};Xe.atexit=(t,e)=>H("atexit",te({register:["*a **kw",([s,r])=>(e.atexit.push({f:s[0],a:s.slice(1),kw:r}),s[0])],unregister:["f",([s])=>(e.atexit=e.atexit.filter(r=>r.f!==s),null)]}));Xe.gc=()=>H("gc",te({collect:["generation=2",()=>0],disable:["",()=>null],enable:["",()=>null],isenabled:["",()=>!0],get_objects:["",()=>V([])]}));Xe.keyword=()=>{let t="False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");return H("keyword",{kwlist:V(t),softkwlist:V(["_","case","match","type"]),...te({iskeyword:["s",([e])=>t.includes(e)],issoftkeyword:["s",([e])=>["_","case","match","type"].includes(e)]})})};Xe.errno=()=>{let t={EPERM:1,ENOENT:2,ESRCH:3,EINTR:4,EIO:5,EBADF:9,EAGAIN:11,ENOMEM:12,EACCES:13,EEXIST:17,ENOTDIR:20,EISDIR:21,EINVAL:22,EPIPE:32,ENOTEMPTY:39,EADDRINUSE:98,ENETUNREACH:101,ECONNRESET:104,ETIMEDOUT:110,ECONNREFUSED:111,EHOSTUNREACH:113,EINPROGRESS:115},e=new R;for(let[s,r]of Object.entries(t))e.set(r,s);return H("errno",{...t,errorcode:e})};Xe.warnings=(t,e)=>H("warnings",te({warn:["message category=None stacklevel=1 source=None",([s,r,n])=>{let i=s instanceof nt?s.cls:r??k.UserWarning;if(e.quiet?.has(i.name)||e.quiet?.has("*"))return null;let a=t.th.f;for(;a&&(!a.code||a.code.hide);)a=a.back;for(let d=1;d<n&&a?.back?.code;d++)a=a.back;let l=a?.code.file??"sys",o=a?.line??1,f=`${l}:${o}:${Ie(s)}`;if(t.warned.has(f))return null;t.warned.add(f);let c=a?.code.src?.[o-1]?.trim();return e.errOut(`${l}:${o}: ${i.name}: ${Ie(s)}
${c?"  "+c+`
`:""}`),null}],filterwarnings:["action message= category=None module= lineno=0 append=False",([s,,r])=>(s==="ignore"&&(e.quiet??=new Set).add(r?.name??"*"),null)],simplefilter:["action category=None lineno=0 append=False",([s,r])=>(s==="ignore"&&(e.quiet??=new Set).add(r?.name??"*"),null)],resetwarnings:["",()=>(e.quiet=null,null)]}));var yn=(t,e)=>e instanceof nt?e:t.handled(t.th.f);Xe.traceback=(t,e)=>{let s=l=>oi(t,l),r=l=>l.find(o=>o instanceof nt)??yn(t),n=function*(l,o,f){return l===null?(e.errOut(o),null):yield*f.callG(f.getattr(l,"write"),[o])},i=jt("FrameSummary","traceback",["filename","lineno","name","line"]),a=l=>V((l?.L??[]).filter(o=>!o.code.hide).map(o=>i([o.code.file,o.pos[0],o.code.name,(o.code.src?.[o.pos[0]-1]??"").trim()],{rep:()=>`<FrameSummary file ${o.code.file}, line ${o.pos[0]} in ${o.code.name}>`})));return H("traceback",te({format_exc:["limit=None chain=True",()=>{let l=yn(t);return l?s(l):`NoneType: None
`}],print_exc:["limit=None file=None chain=True",function*([,l],o){let f=yn(t);return yield*n(l,f?s(f):`NoneType: None
`,o),null}],format_exception:["exc value=None tb=None limit=None chain=True",([l,o])=>{let f=s(r([l,o]));return V(f.split(new RegExp("(?<=\\n)(?=  File|\\S)")))}],print_exception:["exc value=None tb=None limit=None file=None chain=True",function*([l,o,,,f],c){return yield*n(f,s(r([l,o])),c),null}],format_exception_only:["exc value=None",([l,o])=>V([ii(r([l,o]))])],print_tb:["tb limit=None file=None",([l])=>(e.errOut(mr(t,(l?.L??[]).filter(o=>!o.code.hide))),null)],format_tb:["tb limit=None",([l])=>V((l?.L??[]).filter(o=>!o.code.hide).map(o=>mr(t,[o])))],extract_tb:["tb limit=None",([l])=>a(l)],print_stack:["f=None limit=None file=None",()=>{let l=[];for(let o=t.th.f;o;o=o.back)o.code&&!o.code.hide&&l.unshift({code:o.code,pos:[o.line,0,o.line,0]});return e.errOut(mr(t,l)),null}]}))};Xe.inspect=t=>H("inspect",te({signature:["f",([e])=>{let s=e instanceof Me?e.f:e,r=Ee(we("Signature","inspect",{}));return r.rep=()=>`<Signature ${Gi(s,e instanceof Me)}>`,r.stri=()=>Gi(s,e instanceof Me),r}],getdoc:["o",([e])=>{let s=t.getattr(e,"__doc__",null);return s===null?null:ra(s)}],isfunction:["o",([e])=>e instanceof $e],isclass:["o",([e])=>e instanceof ee],ismodule:["o",([e])=>e instanceof lt],ismethod:["o",([e])=>e instanceof Me&&!!e.f.code],isbuiltin:["o",([e])=>e instanceof Fe],isgenerator:["o",([e])=>e instanceof Et],isgeneratorfunction:["o",([e])=>e instanceof $e&&e.code.gen],getsource:["o",([e])=>{let s=(e.f??e).code;s?.src||m("OSError","could not get source code");let r=s.first-1,n=s.src,i=/^\s*/.exec(n[r])[0].length,a=[n[r++]];for(;r<n.length&&(!n[r].trim()||/^\s*/.exec(n[r])[0].length>i);)a.push(n[r++]);for(;a.length&&!a.at(-1).trim();)a.pop();return a.join(`
`)+`
`}],getmembers:["o pred=None",([e],s)=>V(s.arr(s.callSync(at.dir,[e])).map(r=>G(r,s.getattr(e,r,null))))],currentframe:["",()=>null]}));var Gi=(t,e)=>{if(!(t instanceof $e))return"(...)";let s=t.code,r=s.vars,n=[],i=t.defs.length,a=t.ann,l=o=>a?.has(o)?`: ${a.get(o)instanceof ee?a.get(o).name:typeof a.get(o)=="string"?re(a.get(o)):re(a.get(o))}`:"";for(let o=0;o<s.argc;o++)(o||!e)&&n.push(r[o]+l(r[o])+(o>=s.argc-i?(l(r[o])?" = ":"=")+re(t.defs[o-(s.argc-i)]):"")),s.posonly&&o===s.posonly-1&&n.push("/");s.star?n.push("*"+r[s.argc+s.kwonly]):s.kwonly&&n.push("*");for(let o=s.argc;o<s.argc+s.kwonly;o++)n.push(r[o]+l(r[o])+(t.kwd?.has(r[o])?"="+re(t.kwd.get(r[o])):""));return s.kw&&n.push("**"+r[s.argc+s.kwonly+(s.star?1:0)]),`(${n.join(", ")})${a?.has("return")?" -> "+(a.get("return")instanceof ee?a.get("return").name:re(a.get("return"))):""}`},ra=t=>{let e=t.replace(/\t/g,"        ").split(`
`),s=Math.min(...e.slice(1).filter(r=>r.trim()).map(r=>/^ */.exec(r)[0].length),999);return[e[0].trimStart(),...e.slice(1).map(r=>r.slice(s===999?0:s))].join(`
`).replace(/^\n+|\s+$/g,"")};Xe._thread=(t,e)=>{let s=r=>{let n=we(r?"RLock":"lock","_thread",{make:["",()=>{let i=Ee(n,{own:null,n:0});return i.rep=()=>`<${i.own?"locked":"unlocked"} _thread.${r?"RLock":"lock"} object at 0x7f1a2c51a0c0>`,i}],m:{acquire:["blocking=True timeout=-1",function*([i,a,l]){if(i.own&&!(r&&i.own===t.th)){if(!B(a))return!1;let o=fe(l),f=o>=0?e.now()+o*1e3:void 0;if((yield new Ue({ready:()=>!i.own,until:f,val:!1}))===!1)return!1}return i.own=t.th,i.n++,!0}],release:["",([i])=>(i.own||m("RuntimeError",r?"cannot release un-acquired lock":"release unlocked lock"),--i.n<=0&&(i.own=null,i.n=0),null)],locked:["",([i])=>!!i.own],__enter__:["",function*([i]){for(;i.own&&!(r&&i.own===t.th);)yield new Ue({ready:()=>!i.own});return i.own=t.th,i.n++,!0}],__exit__:["*a",([i])=>(--i.n<=0&&(i.own=null,i.n=0),null)]}});return n};return H("_thread",{Lock:s(!1),RLock:s(!0),...te({start:["f name daemon=False",([r,n,i])=>{let a=t.thread(r,[],null,{name:n,daemon:i});a.id=139872634+t.threads.length;let l=Ee(we("handle","_thread",{get:{done:o=>o.th.done,error:o=>o.th.err?.exc??null}}));return l.th=a,l}],wait:["f timeout=None",function*([r,n]){let i=n===null?void 0:e.now()+fe(n)*1e3;return yield new Ue({ready:()=>B(t.callSync(r,[])),until:i,val:!1})}],get_ident:["",()=>1397e11+t.threads.indexOf(t.th)],current:["",()=>t.th.name??"MainThread"],alive:["",()=>t.threads.filter(r=>!r.done).length],interrupt_main:["",()=>null]})})};Xe.weakref=()=>H("weakref",{...te({ref:["o cb=None",([t])=>K("ref",0,0,()=>t)],proxy:["o",([t])=>t]}),WeakValueDictionary:k.dict,WeakKeyDictionary:k.dict,WeakSet:k.set});Xe._ast=bi((t,e)=>cs(t,e));var cs=t=>{let e=()=>{let s={Name:"Name",Call:"Call",Bin:"BinOp",Attr:"Attribute",Sub:"Subscript",Cmp:"Compare",Bool:"BoolOp",IfExp:"IfExp",Lambda:"Lambda",ListComp:"ListComp",FStr:"JoinedStr",GenExp:"GeneratorExp",Un:"UnaryOp",DictComp:"DictComp",SetComp:"SetComp",Star:"Starred"}[t.k]??t.k;m("ValueError",`malformed node or string on line ${t.l}: <ast.${s} object at 0x7f1a2c40d0f0>`)};switch(t.k){case"Num":return t.fl!==void 0?M(t.fl):t.v;case"Str":return t.v;case"Bytes":{let s=Uint8Array.from(t.v,r=>r.charCodeAt(0));return new q(s)}case"Const":return t.v===void 0?e():t.v;case"List":return V(t.v.map(cs));case"Tuple":return new U(t.v.map(cs));case"Set":return ue.from(t.v.map(cs));case"Dict":{let s=new R;return t.keys.forEach((r,n)=>s.set(r?cs(r):e(),cs(t.v[n]))),s}case"Un":if("+-".includes(t.op)&&t.v.k==="Num"){let s=cs(t.v);return t.op==="-"?Ds(0,s):s}return e();case"Call":return t.f.k==="Name"&&t.f.id==="set"&&!t.args.length?new ue:e();default:return e()}};Xe._tools=(t,e)=>H("_tools",te({closest:["w list",([s,r])=>ri(s,t.arr(r))],trail:["e list",([s,r])=>(s.tb=ot({exc:{tb:null}},r.a.map(n=>n.a)).exc.tb,s)],write_err:["s",([s])=>(e.errOut(s),null)],strftime:["f ms",([s,r])=>Vs(s,Number(r))],cols:["",()=>e.cols],tty:["",()=>e.tty],funcname:["n=1",([s])=>{let r=t.th.f;for(;r&&(!r.code||r.code.hide);)r=r.back;for(;s-- >1&&r;)r=r.back;return G(r?.code.name??"<module>",r?.line??0,r?.code.file??"")}],isabc:["c",([s])=>(s.isabc=!0,s)],callers:["",()=>{let s=t.th.f;for(;s&&(!s.code||s.code.hide);)s=s.back;return s?.G??new R}]}));var Ki=Xe;var Ps=class extends Error{constructor(e,s){super(e),this.msg=e,this.pos=s}},et={I:2,L:4,M:8,S:16,U:32,X:64,A:256},na=/[\p{L}\p{N}_\p{Mn}\p{Mc}]/u,Ji=(t,e)=>t<128?t>=48&&t<=57||t>=65&&t<=90||t>=97&&t<=122||t===95:!e&&na.test(String.fromCodePoint(t)),ia=(t,e)=>t>=48&&t<=57||!e&&t>127&&new RegExp("\\p{Nd}","u").test(String.fromCodePoint(t)),Yi=(t,e)=>t===32||t>=9&&t<=13||!e&&(t>=28&&t<=31||t===133||t===160||t>255&&/\s/.test(String.fromCodePoint(t))),Ks=t=>{if(t<128)return t>=65&&t<=90?t+32:t;let e=String.fromCodePoint(t).toLowerCase();return e.length===1||t>65535?e.codePointAt(0):t};function Zi(t,e=0,s=!1){let r=[...t].map(W=>W.codePointAt(0)),n=r.length,i=0,a=new Map,l=0,o=new Set,f=e,c=W=>String.fromCodePoint(W),d=(W,Y=i)=>{throw new Ps(W,Y)},g=[],x=W=>W.charCodeAt(0),E=(W,Y)=>{let O=0,se=0;for(;se<W&&i<n&&/[0-9a-fA-F]/.test(c(r[i]));se++,i++)O=O*16+parseInt(c(r[i]),16);return se!==W&&d(`incomplete escape \\${t.slice(Y+1,i)}`,Y),O},h={d:{t:"d"},D:{t:"d",neg:!0},w:{t:"w"},W:{t:"w",neg:!0},s:{t:"s"},S:{t:"s",neg:!0}},u={a:7,b:8,f:12,n:10,r:13,t:9,v:11,"\\":92},p=W=>{let Y=i-1;i>=n&&d("bad escape (end of pattern)",Y);let O=c(r[i++]);if(h[O])return{k:"cls",...h[O]};if(O==="x")return{k:"c",c:E(2,Y)};if(O==="u"&&!s)return{k:"c",c:E(4,Y)};if(O==="U"&&!s)return{k:"c",c:E(8,Y)};if(W){if(/[0-7]/.test(O)){let se=O;for(;se.length<3&&i<n&&/[0-7]/.test(c(r[i]));)se+=c(r[i++]);return{k:"c",c:parseInt(se,8)}}}else{if(O==="b")return{k:"wb"};if(O==="B")return{k:"nwb"};if(O==="A")return{k:"bos"};if(O==="Z")return{k:"eos"};if(O==="0"){let se=0,me=0;for(;me<2&&i<n&&/[0-7]/.test(c(r[i]));)se=se*8+ +c(r[i++]),me++;return{k:"c",c:se}}if(/[1-9]/.test(O)){let se=O;if(i<n&&/[0-9]/.test(c(r[i]))){if(/[0-3]/.test(O)&&/[0-7]/.test(c(r[i]))&&i+1<n&&/[0-7]/.test(c(r[i+1]))){let v=parseInt(O+c(r[i])+c(r[i+1]),8);return i+=2,{k:"c",c:v}}se+=c(r[i++])}let me=+se;return me>l&&d(`invalid group reference ${me}`,Y+1),o.has(me)&&d("cannot refer to an open group",Y),{k:"ref",g:me}}}return u[O]!==void 0?{k:"c",c:u[O]}:(/[a-zA-Z0-9]/.test(O)&&d(`bad escape \\${O}`,Y),{k:"c",c:O.codePointAt(0)})},y=()=>{let W=i-1,Y=!1,O=[];r[i]===x("^")&&(Y=!0,i++);let se=i;for(;;){i>=n&&d("unterminated character set",W);let me=r[i];if(me===x("]")&&i!==se){i++;break}let v=i;i++;let A=me===92?p(!0):{k:"c",c:me};if(r[i]===x("-")&&i<n){if(i+1>=n&&d("unterminated character set",W),r[i+1]===x("]")){O.push(A,{k:"c",c:45}),i+=2;break}i++;let P=r[i++],C=P===92?p(!0):{k:"c",c:P},$=()=>t.slice(v,i);(A.k!=="c"||C.k!=="c")&&d(`bad character range ${$()}`,v),C.c<A.c&&d(`bad character range ${$()}`,v),O.push({k:"r",a:A.c,b:C.c});continue}O.push(A)}return{k:"set",neg:Y,it:O}},_=(W,Y)=>{let O=i;for(;i<n&&r[i]!==x(W);)i++;let se=t.slice(O,i);return i>=n&&d(se?`missing ${W}, unterminated name`:"missing group name",O),se||d("missing group name",O),i++,[se,O]},b=(W,Y)=>{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(W)||d(`bad character in group name ${JSON.stringify(W).replace(/^"|"$/g,"'")}`,Y)},w={i:et.I,L:et.L,m:et.M,s:et.S,u:et.U,x:et.X,a:et.A},S=W=>{let Y=[L(W)];for(;i<n&&r[i]===124;)i++,Y.push(L(W));return Y.length===1?Y[0]:{k:"alt",v:Y}},L=W=>{let Y=[];for(;!(i>=n);){let O=r[i];if(O===124||O===41)break;let se=i;if(i++,f&et.X){if(Yi(O,!0))continue;if(O===35){for(;i<n&&r[i]!==10;)i++;continue}}let me;if(O===92)me=p(!1);else if(O===46)me={k:"any",s:!!(f&et.S)};else if(O===91)me=y();else if(O===94)me={k:f&et.M?"bol":"bos"};else if(O===36)me={k:f&et.M?"eol":"end"};else if(O===42||O===43||O===63||O===123){let v,A;if(O===42)[v,A]=[0,1/0];else if(O===43)[v,A]=[1,1/0];else if(O===63)[v,A]=[0,1];else{let F=/^(\d*)(,?)(\d*)\}/.exec(String.fromCodePoint(...r.slice(i,i+24)));if(!F||!F[1]&&!F[2]||r[i]===125){Y.push(ce(123));continue}i+=F[0].length,v=F[1]?+F[1]:0,A=F[2]?F[3]?+F[3]:1/0:v,A<v&&d("min repeat greater than max repeat",se+1)}let P=Y.pop();(!P||P.k==="bos"||P.k==="bol")&&d("nothing to repeat",se),P.k==="rep"&&d("multiple repeat",se);let C=!1,$=!1;r[i]===63?(i++,C=!0):r[i]===43&&(i++,$=!0);let J={k:"rep",lo:v,hi:A,lazy:C,p:P};Y.push($?{k:"atom",p:J}:J);continue}else O===40?me=pe(se,W):me=ce(O);me&&(["c","set","cls","ref"].includes(me.k)&&(me.i=!!(f&et.I),me.a=!!(f&et.A)||s),(me.k==="wb"||me.k==="nwb")&&(me.a=!!(f&et.A)||s),Y.push(me))}return{k:"seq",v:Y}},ce=W=>({k:"c",c:W,i:!!(f&et.I),a:s}),pe=(W,Y)=>{let O=!0,se=null,me=f,v=A=>{let P=S(Y+1);return i>=n&&d("missing ), unterminated subpattern",W),i++,f=me,A(P)};if(r[i]===63){i++,i>=n&&d("unexpected end of pattern",i);let A=c(r[i++]);if(A==="P"){let P=i<n?c(r[i++]):d("unexpected end of pattern",i);if(P==="<"){let[C,$]=_(">",W);b(C,$),a.has(C)&&d(`redefinition of group name '${C}' as group ${l+1}; was group ${a.get(C)}`,$),se=C}else if(P==="="){let[C,$]=_(")",W);return b(C,$),a.has(C)||d(`unknown group name '${C}'`,$),o.has(a.get(C))&&d("cannot refer to an open group",$),{k:"ref",g:a.get(C)}}else d(`unknown extension ?P${P}`,i-3)}else if(A===":")O=!1;else if(A==="#"){for(;i<n&&r[i]!==41;)i++;return i>=n&&d("missing ), unterminated comment",W),i++,null}else{if(A==="="||A==="!")return v(P=>({k:"look",p:P,neg:A==="!"}));if(A===">")return v(P=>({k:"atom",p:P}));if(A==="<"){let P=i<n?c(r[i++]):d("unexpected end of pattern",i);return P!=="="&&P!=="!"&&d(`unknown extension ?<${P}`,i-3),v(C=>{let[$,J]=ge(C);return $!==J&&d("look-behind requires fixed-width pattern",null),{k:"look",p:C,neg:P==="!",back:$}})}else if(A==="("){let[P,C]=_(")",W),$=/^\d+$/.test(P)?+P:a.get(P)??d(`unknown group name '${P}'`,C),J=f,F=L(Y+1),ae={k:"seq",v:[]};return r[i]===124&&(i++,ae=L(Y+1)),i>=n&&d("missing ), unterminated subpattern",W),i++,f=J,{k:"cond",g:$,yes:F,no:ae}}else if(w[A]||A==="-"){let P=0,C=0,$=A==="-",J=A;for($||(P|=w[A]);i>=n&&d("missing -, : or )",i),J=c(r[i++]),!(J===")"||J===":");){if(J==="-"){$&&d("missing :",i-1),$=!0;continue}w[J]||d(/[a-zA-Z]/.test(J)?"unknown flag":`missing ${$?":":"-, : or )"}`,i-1),$?C|=w[J]:P|=w[J]}if(J===")")return W!==0&&d("global flags not at the start of the expression",W),f|=P,Be|=P,null;f=(f|P)&~C,O=!1}else d(`unknown extension ?${A}`,i-2)}}if(O){let A=++l;return se&&a.set(se,A),o.add(A),v(P=>(o.delete(A),{k:"grp",g:A,p:P}))}return v(A=>A)},ge=W=>{switch(W.k){case"c":case"set":case"cls":case"any":return[1,1];case"seq":return W.v.map(ge).reduce((Y,O)=>[Y[0]+O[0],Y[1]+O[1]],[0,0]);case"alt":{let Y=W.v.map(ge);return[Math.min(...Y.map(O=>O[0])),Math.max(...Y.map(O=>O[1]))]}case"grp":case"atom":{let Y=ge(W.p);return W.k==="grp"&&(g[W.g]=Y),Y}case"rep":{let Y=ge(W.p);return[Y[0]*W.lo,Y[1]===0?0:Y[1]*W.hi]}case"ref":return g[W.g]??[0,1/0];case"cond":{let Y=ge(W.yes),O=ge(W.no);return[Math.min(Y[0],O[0]),Math.max(Y[1],O[1])]}default:return[0,0]}},Be=0,ve=S(0);return i<n&&d("unbalanced parenthesis",i),{root:ve,groups:l,names:a,flags:e|Be|(s||(e|Be)&et.A?0:et.U)}}var Cr=t=>{if(t.k==="c"){let s=t.i?Ks(t.c):t.c;return t.i?r=>Ks(r)===s:r=>r===s}if(t.k==="any")return t.s?()=>!0:s=>s!==10;let e=(s,r)=>{let n=s.t==="d"?ia:s.t==="w"?Ji:Yi;return s.neg?i=>!n(i,r):i=>n(i,r)};if(t.k==="cls")return e(t,t.a);if(t.k==="set"){let s=t.it.map(a=>a.k==="c"?l=>l===a.c:a.k==="r"?l=>l>=a.a&&l<=a.b:e(a,t.a)),r=a=>{for(let l of s)if(l(a))return!0;return!1},n=t.i?a=>r(a)||r(Ks(a))||r(String.fromCodePoint(a).toUpperCase().codePointAt(0)):r,i=new Uint8Array(128);for(let a=0;a<128;a++)i[a]=+(n(a)!==t.neg);return a=>a<128?i[a]===1:n(a)!==t.neg}return null};function Qi(t){let e=[],s=(...o)=>{if(e.push(o),e.length>3e5)throw new Ps("this pattern is too big for the simulation",0);return e.length-1},r=o=>{let f=Cr(o);if(f){s("1",f);return}switch(o.k){case"seq":o.v.forEach(r);return;case"grp":s("save",o.g*2),r(o.p),s("save",o.g*2+1);return;case"alt":{let c=[];o.v.forEach((d,g)=>{if(g<o.v.length-1){let x=s("split",0,0);e[x][1]=e.length,r(d),c.push(s("jmp",0)),e[x][2]=e.length}else r(d)});for(let d of c)e[d][1]=e.length;return}case"rep":{let c=Cr(o.p)??(o.p.k==="seq"&&o.p.v.length===1?Cr(o.p.v[0]):null);if(c){s(o.lazy?"lazy":"star",c,o.lo,o.hi);return}for(let g=0;g<o.lo;g++)r(o.p);if(o.hi===1/0){let g=n++,x=s("split",0,0),E=s("mark",g);r(o.p),s("moved",g),s("jmp",x),e[x][o.lazy?2:1]=E,e[x][o.lazy?1:2]=e.length;return}let d=[];for(let g=o.lo;g<o.hi;g++){let x=s("split",0,0);d.push(x),e[x][o.lazy?2:1]=e.length,r(o.p)}for(let g of d)e[g][o.lazy?1:2]=e.length;return}case"look":{let c=s("look",o.neg,o.back??null,0);r(o.p),s("ok"),e[c][3]=e.length;return}case"atom":{let c=s("atom",0);r(o.p),s("ok"),e[c][1]=e.length;return}case"ref":s("ref",o.g,o.i);return;case"cond":{let c=s("cond",o.g,0);r(o.yes);let d=s("jmp",0);e[c][2]=e.length,r(o.no),e[d][1]=e.length;return}case"wb":case"nwb":s(o.k,o.a);return;default:s(o.k)}},n=0;r(t.root),s("ok");let i=o=>o.k==="seq"?o.v.length?i(o.v[0]):null:o.k==="grp"?i(o.p):o.k==="rep"?o.lo>0?i(o.p):null:o.k==="alt"?(()=>{let f=o.v.map(i);return f.every(Boolean)?c=>f.some(d=>d(c)):null})():Cr(o),a=t.groups*2+2;return{code:e.map(o=>({o:o[0],a:o[1],b:o[2],c:o[3]})),slots:a,marks:n,first:i(t.root),bos:e[0]?.[0]==="bos"}}var Js={n:0},oa={1:1,save:2,split:3,jmp:4,star:5,lazy:6,mark:7,moved:8,ok:9,bos:10,eos:11,end:12,bol:13,eol:14,wb:15,nwb:16,ref:17,look:18,atom:19,cond:20};function Hi(t){for(let e of t.code)e.k=oa[e.o];return t}function $r(t,e,s,r,n,i,a,l){let o=t.code,f=i??new Int32Array(t.slots+t.marks).fill(-1),c=[],d=n,g=s,x=r,E=(h,u)=>h>=0&&h<x&&Ji(e[h],u);for(;;){++Js.n>2e4&&(Js.n=0,a?.());let h=!1,u=o[d];switch(u.k){case 1:g<x&&u.a(e[g])?(g++,d++):h=!0;break;case 2:c.push(f[u.a],u.a,0),f[u.a]=g,d++;break;case 3:c.push(g,u.b,1),d=u.a;break;case 4:d=u.a;break;case 5:{let p=g,y=u.c===1/0?x:Math.min(x,g+u.c),_=u.a;for(;p<y&&_(e[p]);)p++;Js.n+=p-g;let b=g+u.b;if(p<b){h=!0;break}p>b&&c.push(p-1,b,d+1,2),g=p,d++;break}case 6:{let p=g,y=g+u.b;for(;p<y&&p<x&&u.a(e[p]);)p++;if(p<y){h=!0;break}p<x&&p-g<u.c&&c.push(p,g+u.c,d,3),g=p,d++;break}case 7:{let p=t.slots+u.a;c.push(f[p],p,0),f[p]=g,d++;break}case 8:f[t.slots+u.a]===g?h=!0:d++;break;case 9:if(t.must===g&&d===o.length-1){h=!0;break}return{cap:f,end:g};case 10:g===l?d++:h=!0;break;case 11:g===x?d++:h=!0;break;case 12:g===x||g===x-1&&e[g]===10?d++:h=!0;break;case 13:g===l||e[g-1]===10?d++:h=!0;break;case 14:g===x||e[g]===10?d++:h=!0;break;case 15:E(g-1,u.a)!==E(g,u.a)?d++:h=!0;break;case 16:E(g-1,u.a)===E(g,u.a)&&x>0?d++:h=!0;break;case 17:{let p=f[u.a*2],y=f[u.a*2+1];if(p<0||y<0){h=!0;break}let _=0;for(;p+_<y&&g+_<x&&(e[p+_]===e[g+_]||u.b&&Ks(e[p+_])===Ks(e[g+_]));)_++;p+_===y?(g+=_,d++):h=!0;break}case 18:{let p=u.b===null?g:g-u.b,y=p<0?null:$r(t,e,p,u.b===null?x:g,d+1,u.a?f.slice():f,a,l);!!(y&&(u.b===null||y.end===g))!==u.a?d=u.c:h=!0;break}case 19:{let p=$r(t,e,g,x,d+1,f,a,l);p?(g=p.end,d=u.a):h=!0;break}case 20:f[u.a*2+1]>=0?d++:d=u.b;break;default:throw new Error("regex "+u.o)}if(c.length>6e6){let p=new Error("stack");throw p.deep=!0,p}if(h)for(;;){if(!c.length)return null;let p=c.pop(),y=c.pop();if(p===0){f[y]=c.pop();continue}if(p===1){d=y,g=c.pop();break}let _=c.pop(),b=c.pop();if(p===2){g=b,d=y,b>_&&c.push(b-1,_,y,2);break}let w=o[y];if(b<x&&w.a(e[b])){g=b+1,g<_&&c.push(g,_,y,3),d=y+1;break}}}}function eo(t,e,s,r,n,i){let a=t.first,l=0;for(let o=s;o<=r;o++){if(n==="search"){if(a){for(;o<r&&!a(e[o]);)o++;if(o>=r)return null}if(t.bos&&o>0)return null}let f=n==="full"?aa(t,e,o,r,i):$r(t,e,o,r,0,null,i,l);if(f)return f.cap[0]=o,f.cap[1]=f.end,f.cap;if(n!=="search")return null}return null}function aa(t,e,s,r,n){if(!t.full){let i=t.code.slice(0,-1).map(a=>({...a}));i.push({o:"eos",k:11},{o:"ok",k:9}),t.full={...t,code:i}}return t.full.must=t.must,$r(t.full,e,s,r,0,null,n,0)}var to=(t,e)=>{let s=it("error","re");s.gs={msg:v=>v.re?.msg??null,pos:v=>v.re?.pos??null,pattern:v=>v.re?.pat??null,lineno:()=>1,colno:v=>(v.re?.pos??0)+1};let r=v=>{let A=T(v);if(typeof A=="string")return A;if(A instanceof q||A instanceof ne)return Ae(A.b)},n=v=>v instanceof q||v instanceof ne,i=(v,A)=>v?new q(De(A)):A,a=0,l=()=>{let v=performance.now();if(a||(a=v),e.job?.aborted)throw a=0,new D(ie("KeyboardInterrupt"));v-a>4e3&&(a=0,m("TimeoutError","this pattern tried too many ways, so the simulation stopped it. This is called catastrophic backtracking"))},o=new Map,f=["ASCII","IGNORECASE","LOCALE","MULTILINE","DOTALL","UNICODE","VERBOSE"],c={ASCII:256,IGNORECASE:2,LOCALE:4,MULTILINE:8,DOTALL:16,UNICODE:32,VERBOSE:64},d=we("RegexFlag","re",{make:["v",([v])=>g(Number(T(v)))]});d.bases=[k.int],d.mro=[d,k.int,k.object];let g=v=>{let A=Ee(d,{v});return A.rep=()=>f.filter(P=>v&c[P]).map(P=>`re.${P}`).join("|")||"re.NOFLAG",A};{let v=K("__or__",2,2,([P,C])=>g(T(P)|T(C)),{owner:d}),A=K("__and__",2,2,([P,C])=>g(T(P)&T(C)),{owner:d});d.native=!1,d.d.set("__or__",v),d.d.set("__ror__",v),d.d.set("__and__",A),d.d.set("__rand__",A),d.native2=!0}let x=(v,A=0)=>{if(v?.cls===ge)return A&&m("ValueError","cannot process flags argument with a compiled pattern"),v;A=Number(T(A));let P=r(v);P===void 0&&m("TypeError","first argument must be string or compiled pattern");let C=n(v),$=`${C}${A}:${P}`,J=o.get($);if(J)return J;let F,ae;try{F=Zi(P,A,C),ae=Hi(Qi(F))}catch(Oe){if(!(Oe instanceof Ps))throw Oe;let rt=ie(s,Oe.pos===null?Oe.msg:`${Oe.msg} at position ${Oe.pos}`);throw rt.re={msg:Oe.msg,pos:Oe.pos,pat:v},new D(rt)}let ye=Ee(ge,{src:v,s:P,b:C,t:F,B:ae,fl:F.flags});return ye.rep=()=>{let Oe=f.filter(Ct=>A&c[Ct]||F.flags&c[Ct]&&Ct!=="UNICODE").map(Ct=>`re.${Ct}`).join("|"),rt=re(v);return`re.compile(${rt.length>200?rt.slice(0,200):rt}${Oe?", "+Oe:""})`},o.size>500&&o.clear(),o.set($,ye),ye},E=(v,A)=>{let P=r(A);if(P===void 0&&m("TypeError",`expected string or bytes-like object, got '${I(A)}'`),n(A)!==v.b&&m("TypeError",v.b?"cannot use a bytes pattern on a string-like object":"cannot use a string pattern on a bytes-like object"),h&&h.s===P)return h;let C,$=/[\ud800-\udfff]/.test(P);if($)C=Uint32Array.from([...P],J=>J.codePointAt(0));else{C=new Uint16Array(P.length);for(let J=0;J<P.length;J++)C[J]=P.charCodeAt(J)}return h={s:P,a:C,sur:$,C:$?[...P]:null},h},h=null,u=(v,A,P)=>v.sur?v.C.slice(A,P).join(""):v.s.slice(A,P),p=(v,A,P,C,$)=>{a=0;try{return eo(v.B,A.a,P,Math.min(C,A.a.length),$,l)}catch(J){throw J.deep&&m("RecursionError","this pattern needs too much memory for the simulation"),J}},y=(v,A,P,C,$,J)=>{let F=Ee(Be,{P:v,S:A,x:P,cap:C,pos:$,endp:J});return F.rep=()=>{let ae=L(F,0),ye=re(ae);return`<re.Match object; span=(${C[0]}, ${C[1]}), match=${ye.length>50?ye.slice(0,50):ye}>`},F},_=(v,A,P)=>A===null?P:Math.max(0,Math.min(v.a.length,Number(A))),b=v=>["string pos=0 endpos=None",([A,P,C,$])=>{let J=E(A,P),F=_(J,$,J.a.length),ae=_(J,C,0),ye=ae>F?null:p(A,J,ae,F,v);return ye?y(A,J,P,ye,ae,F):null}],w=function*(v,A,P,C){let $=P,J=-1;for(;$<=C;){let F;v.B.must=J;try{F=p(v,A,$,C,"search")}finally{v.B.must=-1}if(!F)return;yield F,$=F[1],J=F[1]===F[0]?F[1]:-1}},S=(v,A)=>{let P=T(A);return typeof P=="string"?P=v.P.t.names.get(P):Q(P)?P=Number(P):P=void 0,(P===void 0||P<0||P>v.P.t.groups)&&m("IndexError","no such group"),P},L=(v,A,P=null)=>v.cap[A*2]<0||v.cap[A*2+1]<0?P:i(v.P.b,u(v.S,v.cap[A*2],v.cap[A*2+1])),ce=(v,A)=>{if(!A.includes("\\"))return[A];let P=[],C="",$=(F,ae)=>{let ye=ie(s,`${F} at position ${ae}`);throw ye.re={msg:F,pos:ae,pat:A},new D(ye)},J=(F,ae)=>{F>v.t.groups&&$(`invalid group reference ${F}`,ae),C&&P.push(C),C="",P.push(F)};for(let F=0;F<A.length;F++){if(A[F]!=="\\"){C+=A[F];continue}let ae=A[++F];if(ae===void 0&&$("bad escape (end of pattern)",F-1),ae==="g"){let ye=/^<([^>]*)>/.exec(A.slice(F+1));ye||$(A[F+1]==="<"?"missing >, unterminated name":"missing <",F+1);let Oe=ye[1];if(Oe||$("missing group name",F+2),/^\d+$/.test(Oe))J(+Oe,F+2);else{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(Oe)||$(`bad character in group name ${re(Oe)}`,F+2);let rt=v.t.names.get(Oe);rt===void 0&&m("IndexError",`unknown group name ${re(Oe)}`),J(rt,F+2)}F+=ye[0].length}else if(ae==="0"){let ye=/^0[0-7]{0,2}/.exec(A.slice(F));C+=String.fromCharCode(parseInt(ye[0],8)),F+=ye[0].length-1}else if(/[1-9]/.test(ae)){let ye=/^\d{1,2}/.exec(A.slice(F));J(+ye[0],F),F+=ye[0].length-1}else"abfnrtv\\".includes(ae)?C+={a:"\x07",b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v","\\":"\\"}[ae]:/[A-Za-z]/.test(ae)?$(`bad escape \\${ae}`,F-1):C+="\\"+ae}return C&&P.push(C),P},pe=function*([v,A,P,C]){let $=E(v,P),J=A instanceof $e||A instanceof Me||A instanceof Fe||A instanceof de&&r(A)===void 0,F=null;if(!J){let rt=r(A);rt===void 0&&m("TypeError",`decoding to str: need a bytes-like object, ${I(A)} found`),n(A)!==v.b&&m("TypeError","sequence item 1: expected "+(v.b?"a bytes-like object, str found":"str instance, bytes found")),F=ce(v,rt)}let ae="",ye=0,Oe=0;C=Number(C);for(let rt of w(v,$,0,$.a.length)){if(C&&Oe>=C)break;let Ct=y(v,$,P,rt,0,$.a.length);if(ae+=u($,ye,rt[0]),J){let _s=yield*t.callG(A,[Ct]),Cn=r(_s);Cn===void 0&&m("TypeError",`sequence item ${Oe?1:0}: expected str instance, ${I(_s)} found`),ae+=Cn}else for(let _s of F)ae+=typeof _s=="number"?r(L(Ct,_s,"")):_s;ye=rt[1],Oe++}return[i(v.b,ae+u($,ye,$.a.length)),Oe]},ge=we("Pattern","re",{m:{search:b("search"),match:b("match"),fullmatch:b("full"),findall:["string pos=0 endpos=None",([v,A,P,C])=>{let $=E(v,A),J=[],F=v.t.groups;for(let ae of w(v,$,_($,P,0),_($,C,$.a.length))){let ye={P:v,S:$,cap:ae},Oe=v.b?i(!0,""):"";J.push(F===0?L(ye,0):F===1?L(ye,1,Oe):new U(Array.from({length:F},(rt,Ct)=>L(ye,Ct+1,Oe))))}return V(J)}],finditer:["string pos=0 endpos=None",([v,A,P,C])=>{let $=E(v,A),J=w(v,$,_($,P,0),_($,C,$.a.length));return new oe(()=>{let F=J.next();return F.done?j:y(v,$,A,F.value,0,$.a.length)},"callable_iterator")}],sub:["repl string count=0",function*(v){return(yield*pe(v))[0]}],subn:["repl string count=0",function*(v){return G(...yield*pe(v))}],split:["string maxsplit=0",([v,A,P])=>{let C=E(v,A),$=[],J=0,F=0;for(let ae of w(v,C,0,C.a.length)){if(P&&F>=P)break;$.push(i(v.b,u(C,J,ae[0])));for(let ye=1;ye<=v.t.groups;ye++)$.push(L({P:v,S:C,cap:ae},ye));J=ae[1],F++}return $.push(i(v.b,u(C,J,C.a.length))),V($)}]},get:{pattern:v=>v.src,flags:v=>v.fl,groups:v=>v.t.groups,groupindex:v=>{let A=new R;for(let[P,C]of v.t.names)A.set(P,C);return A}}}),Be=we("Match","re",{m:{group:["*g",([v,A])=>A.length?A.length===1?L(v,S(v,A[0])):new U(A.map(P=>L(v,S(v,P)))):L(v,0)],groups:["default=None",([v,A])=>new U(Array.from({length:v.P.t.groups},(P,C)=>L(v,C+1,A)))],groupdict:["default=None",([v,A])=>{let P=new R;for(let[C,$]of v.P.t.names)P.set(C,L(v,$,A));return P}],start:["group=0",([v,A])=>v.cap[S(v,A)*2]],end:["group=0",([v,A])=>v.cap[S(v,A)*2+1]],span:["group=0",([v,A])=>{let P=S(v,A);return G(v.cap[P*2],v.cap[P*2+1])}],expand:["template",([v,A])=>ce(v.P,r(A)).map(P=>typeof P=="number"?r(L(v,P,"")):P).join("")],__getitem__:["g",([v,A])=>L(v,S(v,A))]},get:{string:v=>v.x,re:v=>v.P,pos:v=>v.pos,endpos:v=>v.endp,lastindex:v=>{let A=null,P=-1;for(let C=1;C<=v.P.t.groups;C++)v.cap[C*2+1]>=0&&v.cap[C*2+1]>P&&(P=v.cap[C*2+1],A=C);return A},lastgroup:v=>{let A=null,P=-1;for(let[C,$]of v.P.t.names)v.cap[$*2+1]>P&&(P=v.cap[$*2+1],A=C);return A}}});Object.defineProperty(Be,"getitem",{value:null});let ve=y,W=ge.d,Y=v=>W.get(v).f,O=(v,A,P)=>[A,function*(C,$){let J=C[P],F=x(C[0],J),ae=W.get(v).f([F,...C.slice(1,P)],null,$);return ae&&typeof ae.next=="function"&&ae[Symbol.iterator]?yield*ae:ae}],se="pattern string flags=0",me=H("re",{error:s,Pattern:ge,Match:Be,RegexFlag:d,...te({compile:["pattern flags=0",([v,A])=>x(v,A)],search:O("search",se,2),match:O("match",se,2),fullmatch:O("fullmatch",se,2),findall:O("findall",se,2),finditer:O("finditer",se,2),sub:O("sub","pattern repl string count=0 flags=0",4),subn:O("subn","pattern repl string count=0 flags=0",4),split:O("split","pattern string maxsplit=0 flags=0",3),escape:["pattern",([v])=>{let A=r(v).replace(/[\t\n\v\f\r #$&()*+\-.?[\\\]^{|}~]/g,"\\$&");return i(n(v),A)}],purge:["",()=>(o.clear(),null)]})});for(let[v,A]of Object.entries(c))me.d.set(v,g(A));for(let[v,A]of[["A","ASCII"],["I","IGNORECASE"],["M","MULTILINE"],["S","DOTALL"],["X","VERBOSE"],["U","UNICODE"],["L","LOCALE"]])me.d.set(v,g(c[A]));return me.d.set("NOFLAG",g(0)),me.d.set("PatternError",s),Object.assign(ge,{generic:!0}),me};var dt={},Te=(t,e="a bytes-like object is required, not ")=>{if(t instanceof q||t instanceof ne)return t.b;m("TypeError",`${e}'${I(t)}'`)},qe=t=>new q(t),Qs=t=>{let e=T(t);return typeof e=="string"?(/[^\x00-\x7f]/.test(e)&&m("ValueError","string argument should contain only ASCII characters"),De(e)):Te(t,"argument should be a bytes-like object or ASCII string, not ")},Nn=it("JSONDecodeError","json.decoder",k.ValueError);Nn.gs={msg:t=>t.j[0],doc:t=>t.j[1],pos:t=>t.j[2],lineno:t=>t.j[3],colno:t=>t.j[4]};var kn=(t,e,s,r)=>{let n=e.slice(0,s).split(`
`).length,i=s-e.lastIndexOf(`
`,s-1),a=ie(Nn,`${t}: line ${n} column ${i} (char ${s})`);a.j=[t,e,s,n,i];let l=new D(a);return r!==void 0&&ot(l,r),l},so=["json/__init__.py",346,"loads","return _default_decoder.decode(s)","_default_decoder.decode(s)"],la=["json/decoder.py",337,"decode","obj, end = self.raw_decode(s, idx=_w(s, 0).end())","self.raw_decode(s, idx=_w(s, 0).end())"];function*fa(t,e,s){let r=0,n=t.length,i=e.tr??[],a=(d,g)=>{let x=d==="Expecting value";throw kn(d,t,g,[...i,so,la,x?["json/decoder.py",355,"raw_decode",'raise JSONDecodeError("Expecting value", s, err.value) from None']:["json/decoder.py",353,"raw_decode","obj, end = self.scan_once(s, idx)","self.scan_once(s, idx)"]])},l=()=>{for(;r<n&&` 	
\r`.includes(t[r]);)r++},o=()=>{let d=r-1,g="";for(;;){let x=/[^"\\\x00-\x1f]*/y;x.lastIndex=r;let E=x.exec(t)[0];g+=E,r+=E.length;let h=t[r];if(h===void 0&&a("Unterminated string starting at",d),h==='"')return r++,g;h!=="\\"&&a("Invalid control character at",r);let u=t[r+1];u===void 0&&a("Unterminated string starting at",d);let p={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[u];if(p)g+=p,r+=2;else if(u==="u"){let y=t.slice(r+2,r+6);/^[0-9a-fA-F]{4}$/.test(y)||a("Invalid \\uXXXX escape",r+1),g+=String.fromCharCode(parseInt(y,16)),r+=6}else a("Invalid \\escape",r)}},f=function*(d){d>900&&m("RecursionError","maximum recursion depth exceeded while decoding a JSON array from a unicode string");let g=t[r];if(g==='"')return r++,o();if(g==="{"){r++;let h=[];if(l(),t[r]==="}")r++;else for(;;){l(),t[r]!=='"'&&a("Expecting property name enclosed in double quotes",r),r++;let p=o();if(l(),t[r]!==":"&&a("Expecting ':' delimiter",r),r++,l(),h.push([p,yield*f(d+1)]),l(),t[r]==="}"){r++;break}t[r]!==","&&a("Expecting ',' delimiter",r);let y=r;r++,l(),t[r]==="}"&&a("Expecting property name enclosed in double quotes",r)}if(e.pairs)return yield*s.callG(e.pairs,[V(h.map(p=>new U(p)))]);let u=new R;for(let[p,y]of h)u.set(p,y);return e.hook?yield*s.callG(e.hook,[u]):u}if(g==="["){r++;let h=[];if(l(),t[r]==="]")return r++,V(h);for(;;){if(l(),h.push(yield*f(d+1)),(h.length&4095)===0&&(yield Yt),l(),t[r]==="]")return r++,V(h);t[r]!==","&&a("Expecting ',' delimiter",r),r++}}for(let[h,u]of[["null",null],["true",!0],["false",!1],["NaN",M(NaN)],["Infinity",M(1/0)],["-Infinity",M(-1/0)]])if(t.startsWith(h,r))return r+=h.length,u;let x=/-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/y;x.lastIndex=r;let E=x.exec(t);return E||a("Expecting value",r),r+=E[0].length,E[1]||E[2]?e.pf?yield*s.callG(e.pf,[E[0]]):M(+E[0]):e.pi?yield*s.callG(e.pi,[E[0]]):fr(E[0],10)};if(t.startsWith("\uFEFF"))throw kn("Unexpected UTF-8 BOM (decode using utf-8-sig)",t,0,[...i,["json/__init__.py",337,"loads",'raise JSONDecodeError("Unexpected UTF-8 BOM (decode using utf-8-sig)",']]);l();let c=yield*f(0);if(l(),r<n)throw kn("Extra data",t,r,[...i,so,["json/decoder.py",340,"decode",'raise JSONDecodeError("Extra data", s, end)']]);return c}var ca={'"':'\\"',"\\":"\\\\","\n":"\\n","\r":"\\r","	":"\\t","\f":"\\f","\b":"\\b"},ro=(t,e)=>'"'+t.replace(e?/["\\\x00-\x1f\x7f-\uffff]/g:/["\\\x00-\x1f]/g,s=>ca[s]??(s===""&&!e||s===""?s:"\\u"+s.charCodeAt(0).toString(16).padStart(4,"0")))+'"';function*da(t,e,s){let r=new Set,n=l=>Number.isFinite(l)?Vr(l):(e.nan||m("ValueError",`Out of range float values are not JSON compliant: ${Vr(l)}`),Number.isNaN(l)?"NaN":l>0?"Infinity":"-Infinity"),i=l=>e.indent===null?"":`
`+e.indent.repeat(l),a=function*(l,o){let f=T(l);if(typeof f=="string")return ro(f,e.asc);if(f===null)return"null";if(typeof f=="boolean"||Q(f))return String(f);if(f instanceof he)return n(f.v);if(l instanceof _e||l instanceof U){if(!l.a.length)return"[]";r.has(l)&&m("ValueError","Circular reference detected"),r.add(l);let d=[];for(let g of l.a)d.push(yield*a(g,o+1));return r.delete(l),`[${i(o+1)}${d.join(e.isep+i(o+1))}${i(o)}]`}if(l instanceof R){if(!l.size)return"{}";r.has(l)&&m("ValueError","Circular reference detected"),r.add(l);let d=l.items();if(e.sort){d=[...d];let x=V(d.map(h=>h[0]));d=(yield*s.callG(s.builtins.get("sorted"),[x])).a.map(h=>[h,l.get(h)])}let g=[];for(let[x,E]of d){let h=T(x),u;if(typeof h=="string")u=h;else if(h instanceof he)u=n(h.v);else if(h===null||typeof h=="boolean")u=String(h);else if(Q(h))u=String(h);else{if(e.skip)continue;m("TypeError",`keys must be str, int, float, bool or None, not ${I(x)}`)}g.push(ro(u,e.asc)+e.ksep+(yield*a(E,o+1)))}return r.delete(l),g.length?`{${i(o+1)}${g.join(e.isep+i(o+1))}${i(o)}}`:"{}"}if(e.dflt)return yield*a(yield*s.callG(e.dflt,[l]),o);let c=new D(ie("TypeError",`Object of type ${I(l)} is not JSON serializable`));throw ot(c,[["json/__init__.py",231,"dumps","return _default_encoder.encode(obj)","_default_encoder.encode(obj)"],["json/encoder.py",200,"encode","chunks = self.iterencode(o, _one_shot=True)","self.iterencode(o, _one_shot=True)"],["json/encoder.py",258,"iterencode","return _iterencode(o, 0)","_iterencode(o, 0)"],["json/encoder.py",180,"default","raise TypeError(f'Object of type {o.__class__.__name__} '"]])};return yield*a(t,0)}dt._json=()=>H("_json",{JSONDecodeError:Nn,...te({loads:["s hook=None pairs=None pf=None pi=None load=False",function*([t,e,s,r,n,i],a){let l=T(t),o;return typeof l=="string"?o=l:l instanceof q||l instanceof ne?o=Ot(l.b):m("TypeError",`the JSON object must be str, bytes or bytearray, not ${I(t)}`),yield*fa(o,{hook:e,pairs:s,pf:r,pi:n,tr:i?[["json/__init__.py",293,"load","return loads(fp.read(),","loads(fp.read(),"]]:[]},a)}],dumps:["x indent isep ksep sort asc dflt skip nan",function*([t,e,s,r,n,i,a,l,o],f){return yield*da(t,{indent:e===null?null:Q(e)?" ".repeat(Math.max(0,Number(e))):e,isep:s,ksep:r,sort:B(n),asc:B(i),dflt:a,skip:B(l),nan:B(o)},f)}]})});var Is=t=>btoa(Ae(t)),lo=it("Error","binascii",k.ValueError),At=t=>{throw new D(ie(lo,t))},fo=(t,e=!1)=>{let s=Ae(t),r=0,n=[],i=0,a=0,l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";e&&s[0]==="="&&At("Leading padding not allowed");for(let o=0;o<s.length;o++){let f=s[o];if(f==="="){if(e&&r===0&&o&&At("Excess data after padding"),r>=2&&r+ ++a>=4)return e&&o+1<s.length&&At("Excess data after padding"),n.push(...r===2?[i>>4]:[i>>10,i>>2&255]),Uint8Array.from(n);continue}let c=l.indexOf(f);if(c<0){e&&At("Only base64 data is allowed");continue}e&&a&&At("Discontinuous padding not allowed"),a=0,i=i<<6|c,++r===4&&(n.push(i>>16&255,i>>8&255,i&255),r=0,i=0)}return r&&(r===1&&At(`Invalid base64-encoded string: number of data characters (${n.length/3*4+1}) cannot be 1 more than a multiple of 4`),At("Incorrect padding")),Uint8Array.from(n)},js=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),co=t=>{let e=Ae(Qs(t));return e.length%2&&At("Odd-length string"),/[^0-9a-fA-F]/.test(e)&&At("Non-hexadecimal digit found"),Uint8Array.from(e.match(/../g)??[],s=>parseInt(s,16))};dt.binascii=()=>H("binascii",{Error:lo,...te({hexlify:["data sep=None bytes_per_sep=1",([t,e,s])=>qe(De(e===null?js(Te(t)):js(Te(t)).match(new RegExp(`.{1,${s*2}}`,"g")).join(typeof e=="string"?e:Ae(e.b))))],unhexlify:["hexstr",([t])=>qe(co(t))],b2a_base64:["data * newline=True",([t,e])=>qe(De(Is(Te(t))+(B(e)?`
`:"")))],a2b_base64:["data * strict_mode=False",([t,e])=>qe(fo(Qs(t),B(e)))],crc32:["data crc=0",([t,e])=>nr(Te(t),Number(e))]})});var ua=dt.binascii;dt.binascii=(...t)=>{let e=ua(...t);return e.d.set("b2a_hex",e.d.get("hexlify")),e.d.set("a2b_hex",e.d.get("unhexlify")),e};var _a=t=>{let e="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s="",r=0,n=0;for(let i of t){for(n=n<<8|i,r+=8;r>=5;)r-=5,s+=e[n>>r&31];n&=(1<<r)-1}return r&&(s+=e[n<<5-r&31]),s.padEnd(Math.ceil(s.length/8)*8,"=")},uo=(t,e)=>ot(t,e),Lr=(t,e,s)=>{let r=Qs(t);e&&(r=r.map(n=>n===45?43:n===95?47:n));try{return qe(fo(r,s))}catch(n){throw uo(n,[["base64.py",88,"b64decode","return binascii.a2b_base64(s, strict_mode=validate)","binascii.a2b_base64(s, strict_mode=validate)"]])}};dt.base64=()=>H("base64",te({b64encode:["s altchars=None",([t,e])=>{let s=Is(Te(t));if(e){let r=Ae(Te(e));s=s.replace(/\+/g,r[0]).replace(/\//g,r[1])}return qe(De(s))}],b64decode:["s altchars=None validate=False",([t,e,s])=>Lr(t,e&&Ae(Te(e))==="-_",B(s))],standard_b64encode:["s",([t])=>qe(De(Is(Te(t))))],standard_b64decode:["s",([t])=>Lr(t)],urlsafe_b64encode:["s",([t])=>qe(De(Is(Te(t)).replace(/\+/g,"-").replace(/\//g,"_")))],urlsafe_b64decode:["s",([t])=>Lr(t,!0)],b16encode:["s",([t])=>qe(De(js(Te(t)).toUpperCase()))],b16decode:["s casefold=False",([t,e])=>{let s=Ae(Qs(t));return/[^0-9A-F]/.test(B(e)?s.toUpperCase():s)&&At("Non-base16 digit found"),qe(co(qe(De(s))))}],b32encode:["s",([t])=>qe(De(_a(Te(t))))],b32decode:["s casefold=False map01=None",([t])=>{let e=Ae(Qs(t));e.length%8&&At("Incorrect padding");let s=0,r=0,n=[];for(let i of e.replace(/=+$/,"")){let a="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(i);a<0&&At("Non-base32 digit found"),s=s<<5|a,r+=5,r>=8&&(r-=8,n.push(s>>r&255),s&=(1<<r)-1)}return qe(Uint8Array.from(n))}],encodebytes:["s",([t])=>qe(De(Is(Te(t)).replace(/.{1,76}/g,`$&
`)))],decodebytes:["s",([t])=>Lr(t)]}));var _o=it("error","struct"),Pt=t=>{throw new D(ie(_o,t))},no={x:1,c:1,b:1,B:1,"?":1,h:2,H:2,i:4,I:4,l:4,L:4,q:8,Q:8,e:2,f:4,d:8,s:1,p:1,n:8,N:8,P:8},Zs=t=>{let e=typeof t=="string"?t:Ae(t.b),s="@=<>!".includes(e[0])?e[0]:"@",r=s==="@",n=[],i=0,a=e.replace(/^[@=<>!]/,"");/^\d+$/.test(a)&&Pt("repeat count given without format specifier");for(let l of a.matchAll(/(\d*)([a-zA-Z?])|\s+|(.)/g)){if(!l[2]){l[3]&&Pt("bad char in struct format");continue}(!no[l[2]]||!r&&"nNP".includes(l[2]))&&Pt("bad char in struct format");let o=l[1]===""?1:+l[1],f=r&&"lL".includes(l[2])?8:no[l[2]],c=()=>{r&&f>1&&(i=Math.ceil(i/f)*f)};if(l[2]==="s"||l[2]==="p")n.push({c:l[2],n:o,off:i}),i+=o;else if(o===0)c();else for(let d=0;d<o;d++)c(),l[2]!=="x"&&n.push({c:l[2],z:f,off:i}),i+=f}return{le:s==="<"||r||s==="=",L:n,size:i,t:e}},pa=(t,e)=>{let s=Zs(t);s.L.length!==e.length&&Pt(`pack expected ${s.L.length} items for packing (got ${e.length})`);let r=new Uint8Array(s.size),n=new DataView(r.buffer);return s.L.forEach((i,a)=>{let l=e[a];if(i.c==="s"){l instanceof q||l instanceof ne||Pt("argument for 's' must be a bytes object"),r.set(l.b.slice(0,i.n),i.off);return}if(i.c==="c"){(!(l instanceof q)||l.b.length!==1)&&Pt("char format requires a bytes object of length 1"),r[i.off]=l.b[0];return}if(i.c==="?"){r[i.off]=+B(l);return}if("fde".includes(i.c)){let h=T(l);!(h instanceof he)&&!Q(h)&&Pt("required argument is not a float");let u=st(h);i.c==="d"?n.setFloat64(i.off,u,s.le):n.setFloat32(i.off,u,s.le);return}let o=T(l);Q(o)||Pt("required argument is not an integer");let f=Ze(typeof o=="boolean"?+o:o),c=/[bhilqn]/.test(i.c),d=BigInt(i.z*8),g=c?-(1n<<d-1n):0n,x=c?(1n<<d-1n)-1n:(1n<<d)-1n;(f<g||f>x)&&(i.z===8&&Pt(c?"int too large to convert":f<0n?"argument out of range":"int too large to convert"),Pt(`'${i.c}' format requires ${g} <= number <= ${x}`));let E=BigInt.asUintN(Number(d),f);for(let h=0;h<i.z;h++)r[s.le?i.off+h:i.off+i.z-1-h]=Number(E&255n),E>>=8n}),r},wn=(t,e,s=0)=>{let r=new DataView(e.buffer,e.byteOffset,e.length);return new U(t.L.map(n=>{let i=s+n.off;if(n.c==="s")return qe(e.slice(i,i+n.n));if(n.c==="c")return qe(e.slice(i,i+1));if(n.c==="?")return e[i]!==0;if(n.c==="d")return M(r.getFloat64(i,t.le));if(n.c==="f")return M(r.getFloat32(i,t.le));let a=0n;for(let l=0;l<n.z;l++)a=a<<8n|BigInt(e[t.le?i+n.z-1-l:i+l]);return/[bhilqn]/.test(n.c)&&(a=BigInt.asIntN(n.z*8,a)),tt(a)}))};dt.struct=()=>H("struct",{error:_o,...te({pack:["fmt *v",([t,e])=>qe(pa(t,e))],unpack:["fmt buffer",([t,e])=>{let s=Zs(t),r=Te(e);return r.length!==s.size&&Pt(`unpack requires a buffer of ${s.size} bytes`),wn(s,Uint8Array.from(r))}],unpack_from:["fmt buffer offset=0",([t,e,s])=>{let r=Zs(t),n=Uint8Array.from(Te(e));return n.length-s<r.size&&Pt(`unpack_from requires a buffer of at least ${r.size+s} bytes for unpacking ${r.size} bytes at offset ${s} (actual buffer size is ${n.length})`),wn(r,n,s)}],calcsize:["fmt",([t])=>Zs(t).size],iter_unpack:["fmt buffer",([t,e])=>{let s=Zs(t),r=Uint8Array.from(Te(e)),n=0;return new oe(()=>{if(n>=r.length)return j;let i=wn(s,r,n);return n+=s.size,i},"unpack_iterator")}]})});var po=(t,e)=>{let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},ma={"sha3-256":"sha3_256","sha3-512":"sha3_512",sha:"sha1"},xn=t=>(typeof T(t)=="string"&&m("TypeError","Strings must be encoded before hashing"),Te(t,"object supporting the buffer API required, not ").slice());dt.hashlib=()=>{let t=we("HASH","_hashlib",{m:{update:["data",([n,i])=>(n.b=po(n.b,xn(i)),null)],digest:["length=None",([n,i])=>qe(n.f(n.b,i??void 0))],hexdigest:["length=None",([n,i])=>js(n.f(n.b,i??void 0))],copy:["",([n])=>Ee(t,{...n,b:n.b.slice(),rep:void 0})]},get:{name:n=>n.n,digest_size:n=>vt[n.n][1],block_size:n=>vt[n.n][2]}}),e=(n,i)=>{let a=Ee(t,{n,f:vt[n][0],b:i===null?new Uint8Array(0):xn(i)});return a.rep=()=>`<${n} _hashlib.HASH object @ 0x7f1a2c40d0f0>`,a},s={};for(let n of Object.keys(vt))s[n]=["data=None * usedforsecurity=True digest_size=None key=None",([i,,a,l])=>{let o=e(n,i);if(n.startsWith("blake2")&&(a!==null||l!==null)){let f=l===null?void 0:Te(l);o.f=c=>Rn(n==="blake2b",c,a??vt[n][1],f)}return o}];let r=Object.keys(vt);return H("hashlib",{algorithms_available:null,algorithms_guaranteed:null,...te({...s,new:["name data=None * usedforsecurity=True",([n,i])=>{let a=ma[n.toLowerCase()]??n.toLowerCase().replace(/^sha3-/,"sha3_");if(!vt[a])throw uo(new D(ie("ValueError",`unsupported hash type ${n}`)),[["hashlib.py",166,"__hash_new","return __get_builtin_constructor(name)(data)","__get_builtin_constructor(name)"],["hashlib.py",123,"__get_builtin_constructor","raise ValueError('unsupported hash type ' + name)"]]);return e(a,i)}],pbkdf2_hmac:["hash_name password salt iterations dklen=None",function*([n,i,a,l,o]){vt[n]||m("ValueError",`unsupported hash type ${n}`),l<1&&m("ValueError","iteration value must be great than 0.");let f=Mn(n,Uint8Array.from(Te(i)),Uint8Array.from(Te(a)),Number(l),o===null?vt[n][1]:z(o));for(;;){let c=f.next();if(c.done)return qe(c.value);yield Yt}}],file_digest:["fileobj digest",function*([n,i],a){let l=e(i,null);return l.b=(yield*a.callG(a.getattr(n,"read"),[])).b,l}]}),algorithms_:G(...r)})};{let t=dt.hashlib;dt.hashlib=e=>{let s=t(e),r=e.callSync(e.builtins.get("set"),[s.d.get("algorithms_")]);return s.d.del("algorithms_"),s.d.set("algorithms_available",r),s.d.set("algorithms_guaranteed",r),s}}var mo=(t,e)=>{let s=T(t),r=T(e);return typeof s!=typeof r&&m("TypeError",`a bytes-like object is required, not '${typeof s=="string"?I(t):I(e)}'`),typeof s=="string"?(/[^\x00-\x7f]/.test(s+r)&&m("TypeError","comparing strings with non-ASCII characters is not supported"),s===r):Ce(t,e)},io=t=>{let e=typeof T(t)=="string"?T(t):t?.name??"";return vt[e]?e:m("ValueError",`unsupported hash type ${e}`)};dt.hmac=()=>{let t=we("HMAC","hmac",{m:{update:["msg",([e,s])=>(e.b=po(e.b,Te(s)),null)],digest:["",([e])=>qe(rr(e.n,e.k,e.b))],hexdigest:["",([e])=>js(rr(e.n,e.k,e.b))]},get:{name:e=>"hmac-"+e.n,digest_size:e=>vt[e.n][1]}});return H("hmac",{HMAC:t,...te({new:["key msg=None digestmod=''",([e,s,r])=>(r===""&&m("TypeError","Missing required argument 'digestmod'."),typeof T(e)=="string"&&m("TypeError","key: expected bytes or bytearray, but got 'str'"),Ee(t,{k:Te(e),b:s===null?new Uint8Array(0):xn(s),n:io(r)}))],compare_digest:["a b /",([e,s])=>mo(e,s)],digest:["key msg digest",([e,s,r])=>qe(rr(io(r),Te(e),Te(s)))]})})};dt.secrets=(t,e)=>{let s=i=>crypto.getRandomValues(new Uint8Array(i)),r=i=>{i<=0&&m("ValueError","Upper bound must be positive.");let a=Ze(i),l=es(a),o=Math.ceil(l/8);for(;;){let f=0n;for(let c of s(o))f=f<<8n|BigInt(c);if(f>>=BigInt(o*8-l),f<a)return tt(f)}},n=i=>i===null?32:z(i);return H("secrets",{DEFAULT_ENTROPY:32,...te({token_bytes:["nbytes=None",([i])=>qe(s(n(i)))],token_hex:["nbytes=None",([i])=>js(s(n(i)))],token_urlsafe:["nbytes=None",([i])=>Is(s(n(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")],randbelow:["exclusive_upper_bound",([i])=>r(i)],randbits:["k",([i])=>r(1n<<BigInt(i))],choice:["seq",([i],a)=>{let l=a.arr(i);return l.length||m("IndexError","Cannot choose from an empty sequence"),l[r(l.length)]}],compare_digest:["a b /",([i,a])=>mo(i,a)]})})};var ho=it("error","zlib"),go=t=>{let e=[];for(let s=0;s<t.length||s===0;s+=65535){let r=t.slice(s,s+65535),n=s+65535>=t.length;if(e.push(+n,r.length&255,r.length>>8,~r.length&255,~r.length>>8&255,...r),n)break}return e};function yo(t,e=0){let s=[],r=0,n=0,i=g=>{for(;r<g;){if(e>=t.length)throw new Error("incomplete");n|=t[e++]<<r,r+=8}let x=n&(1<<g)-1;return n>>>=g,r-=g,x},a=g=>{let x=new Array(16).fill(0);for(let u of g)x[u]++;x[0]=0;let E=[0,0];for(let u=1;u<15;u++)E[u+1]=E[u]+x[u];let h=[];return g.forEach((u,p)=>{u&&(h[E[u]++]=p)}),{c:x,s:h}},l=g=>{let x=0,E=0,h=0;for(let u=1;u<16;u++){x|=i(1);let p=g.c[u];if(x-p<E)return g.s[h+x-E];h+=p,E=E+p<<1,x<<=1}throw new Error("invalid code")},o=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],f=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],d=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];for(let g=0;!g;){g=i(1);let x=i(2);if(x===0){n=r=0;let u=t[e]|t[e+1]<<8;e+=4;for(let p=0;p<u;p++)s.push(t[e++]);continue}let E,h;if(x===1)E=a(Array.from({length:288},(u,p)=>p<144?8:p<256?9:p<280?7:8)),h=a(new Array(30).fill(5));else if(x===2){let u=i(5)+257,p=i(5)+1,y=i(4)+4,_=new Array(19).fill(0);for(let S=0;S<y;S++)_[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][S]]=i(3);let b=a(_),w=[];for(;w.length<u+p;){let S=l(b);if(S<16)w.push(S);else{let[L,ce]=S===16?[w.at(-1),3+i(2)]:S===17?[0,3+i(3)]:[0,11+i(7)];for(let pe=0;pe<ce;pe++)w.push(L)}}E=a(w.slice(0,u)),h=a(w.slice(u))}else throw new Error("invalid block type");for(;;){let u=l(E);if(u<256)s.push(u),s.length>5e7&&m("MemoryError","");else{if(u===256)break;{let p=o[u-257]+i(f[u-257]),y=l(h),_=c[y]+i(d[y]);if(_>s.length)throw new Error("invalid distance too far back");for(let b=0;b<p;b++)s.push(s[s.length-_])}}}}return[Uint8Array.from(s),e]}var oo=t=>{let e=1,s=0;for(let r of t)e=(e+r)%65521,s=(s+e)%65521;return(s<<16|e)>>>0},En=t=>[t>>>24,t>>>16&255,t>>>8&255,t&255],ao=t=>{throw new D(ie(ho,t))};dt.zlib=()=>H("zlib",{error:ho,...te({compress:["data level=-1 wbits=15",([t])=>{let e=Te(t);return qe(Uint8Array.from([120,156,...go(e),...En(oo(e))]))}],decompress:["data wbits=15 bufsize=16384",([t])=>{let e=Te(t);((e[0]&15)!==8||(e[0]<<8|e[1])%31)&&ao("Error -3 while decompressing data: incorrect header check");try{return qe(yo(e,2)[0])}catch(s){if(s instanceof D)throw s;ao(/incomplete/.test(s.message)?"Error -5 while decompressing data: incomplete or truncated stream":`Error -3 while decompressing data: ${s.message}`)}}],crc32:["data value=0",([t,e])=>nr(Te(t),Number(e))],adler32:["data value=1",([t])=>oo(Te(t))]})});dt._gzip=()=>H("_gzip",te({compress:["data",([t])=>{let e=Te(t),s=nr(e),r=e.length;return qe(Uint8Array.from([31,139,8,0,0,0,0,0,0,255,...go(e),...En(s).reverse(),...En(r).reverse()]))}],decompress:["data",([t])=>{let e=Te(t);if(e[0]!==31||e[1]!==139)return null;let s=10,r=e[3];r&4&&(s+=2+e[s]+(e[s+1]<<8));for(let n of[8,16])if(r&n){for(;e[s];)s++;s++}r&2&&(s+=2);try{return qe(yo(e,s)[0])}catch(n){if(n instanceof D)throw n;m("EOFError","Compressed file ended before the end-of-stream marker was reached")}}]}));var bo=it("Error","_csv"),Ys=t=>{throw new D(ie(bo,t))};dt._csv=()=>{let t=we("reader","_csv",{get:{line_num:i=>i.ln,dialect:()=>null},m:{__iter__:["",([i])=>i],__next__:["",function*([i],a){let l=[],o="",f=0,c=!1,d=i.D,g=()=>{l.push(c&&d.quoting!==2?o:d.quoting===2&&!c?M(+o):o),o="",c=!1,f=0};for(;;){let x=yield*a.next(i.it);if(x===j){if(f===2||o||l.length)return f===2&&d.strict&&Ys("unexpected end of data"),g(),V(l);m("StopIteration")}let E=T(x);typeof E!="string"&&Ys(`iterator should return strings, not ${I(x)} (the file should be opened in text mode)`),i.ln++;let h=0,u=!1;for(;h<E.length;h++){let p=E[h];if(f===2){if(d.escapechar&&p===d.escapechar){o+=E[++h]??`
`;continue}p===d.quotechar?d.doublequote&&E[h+1]===p?(o+=p,h++):f=3:o+=p;continue}if(p===`
`||p==="\r"){u=!0;break}if(p===d.delimiter){g(),f=1;continue}if((f===0||f===1)&&o===""&&!c){if(p===d.quotechar&&d.quoting!==3){f=2,c=!0;continue}if(p===" "&&d.skip)continue}if(d.escapechar&&p===d.escapechar){o+=E[++h]??"";continue}f===3&&d.strict&&Ys(`'${d.delimiter}' expected after '${d.quotechar}'`),o+=p,f!==3&&(f=4)}if(f!==2)return!l.length&&!o&&!c&&f===0?V([]):(g(),V(l))}}]}}),e=i=>{let a=T(i);return a===null?"":a instanceof he?re(a):Ie(i)},s=we("writer","_csv",{get:{dialect:()=>null},m:{writerow:["row",function*([i,a],l){return yield*l.callG(l.getattr(i.f,"write"),[yield*r(i,a,l)])}],writerows:["rows",function*([i,a],l){let o="";for(let f of yield*l.toArr(a))o+=yield*r(i,f,l);return yield*l.callG(l.getattr(i.f,"write"),[o]),null}]}}),r=function*(i,a,l){let o=i.D,f;try{f=yield*l.toArr(a)}catch(d){throw d instanceof D&&Ys(`iterable expected, not ${I(a)}`),d}return f.map(d=>{let g=e(d),x=Q(T(d))||T(d)instanceof he,E=o.quoting===1||o.quoting===2&&!x||o.quoting===0&&(g===""&&f.length===1||[...g].some(h=>h===o.delimiter||h===o.quotechar||h===`
`||h==="\r"||o.term.includes(h)));return o.quoting===3?([...g].some(u=>u===o.delimiter||u===`
`||u===o.quotechar)&&!o.escapechar&&Ys("need to escape, but no escapechar set"),g.replace(/[\s\S]/g,u=>u===o.delimiter||u===`
`||u===o.quotechar?o.escapechar+u:u)):E?o.quotechar+g.split(o.quotechar).join(o.quotechar+o.quotechar)+o.quotechar:g}).join(o.delimiter)+o.term},n=(i,a)=>{let l=i instanceof R?i:new R,o=(c,d)=>{let g=a.get(c);return g!==void 0?g:l.get(c)??d},f={delimiter:o("delimiter",","),quotechar:o("quotechar",'"'),escapechar:o("escapechar",null),doublequote:B(o("doublequote",!0)),skip:B(o("skipinitialspace",!1)),term:o("lineterminator",`\r
`),quoting:Number(o("quoting",0)),strict:B(o("strict",!1))};(typeof f.delimiter!="string"||f.delimiter.length!==1)&&m("TypeError",'"delimiter" must be a 1-character string');for(let c of a.keys())["delimiter","quotechar","escapechar","doublequote","skipinitialspace","lineterminator","quoting","strict"].includes(c)||m("TypeError",`'${c}' is an invalid keyword argument for this function`);return f};return H("_csv",{Error:bo,...te({reader:["f dialect=None **kw",([i,a,l],o)=>Ee(t,{it:o.iter(i),D:n(a,l),ln:0})],writer:["f dialect=None **kw",([i,a,l],o)=>(o.getattr(i,"write",j)===j&&m("TypeError",'argument 1 must have a "write" method'),Ee(s,{f:i,D:n(a,l)}))]})})};var ko=dt;var xe={};xe.collections=String.raw`
from keyword import iskeyword
def namedtuple(typename, field_names, *, rename=False, defaults=None, module=None):
    if isinstance(field_names, str): field_names = field_names.replace(",", " ").split()
    names = tuple(map(str, field_names)); seen = set()
    if rename: names = tuple(n if n.isidentifier() and not iskeyword(n) and not n.startswith("_") and n not in names[:i] else f"_{i}" for i, n in enumerate(names))
    for n in (typename,) + names:
        if not n.isidentifier(): raise ValueError(f"Type names and field names must be valid identifiers: {n!r}")
        if iskeyword(n): raise ValueError(f"Type names and field names cannot be a keyword: {n!r}")
    for n in names:
        if n.startswith("_") and not rename: raise ValueError(f"Field names cannot start with an underscore: {n!r}")
        if n in seen: raise ValueError(f"Encountered duplicate field name: {n!r}")
        seen.add(n)
    dflt = {}; count = len(names)
    if defaults is not None:
        defaults = tuple(defaults)
        if len(defaults) > count: raise TypeError("Got more default values than field names")
        dflt = dict(zip(names[count - len(defaults):], defaults))
    fn = f"{typename}.__new__()"
    def __new__(cls, *args, **kw):
        if len(args) > count: raise TypeError(f"{fn} takes {count + 1} positional arguments but {len(args) + 1} were given" if not dflt else f"{fn} takes from {count + 1 - len(dflt)} to {count + 1} positional arguments but {len(args) + 1} were given")
        vals = list(args); miss = []
        for k in kw:
            if k not in names: raise TypeError(f"{fn} got an unexpected keyword argument {k!r}")
            if names.index(k) < len(args): raise TypeError(f"{fn} got multiple values for argument {k!r}")
        for n in names[len(args):]:
            if n in kw: vals.append(kw[n])
            elif n in dflt: vals.append(dflt[n])
            else: miss.append(repr(n))
        if miss: raise TypeError(f"{fn} missing {len(miss)} required positional argument{'s' if len(miss) > 1 else ''}: {_list(miss)}")
        return tuple.__new__(cls, vals)
    def _make(cls, iterable):
        vals = tuple(iterable)
        if len(vals) != count: raise TypeError(f"Expected {count} arguments, got {len(vals)}")
        return tuple.__new__(cls, vals)
    def _replace(self, /, **kw):
        r = self._make(kw.pop(n, v) for n, v in zip(names, self))
        if kw: raise ValueError(f"Got unexpected field names: {list(kw)!r}")
        return r
    def _asdict(self): return dict(zip(names, self))
    def __repr__(self): return self.__class__.__name__ + "(" + ", ".join(f"{n}={v!r}" for n, v in zip(names, self)) + ")"
    ns = {"__doc__": f"{typename}({', '.join(names)})", "__slots__": (), "_fields": names, "_field_defaults": dflt, "__new__": __new__, "_make": classmethod(_make), "_replace": _replace, "_asdict": _asdict, "__repr__": __repr__, "__match_args__": names}
    def getter(i): return lambda self: self[i]
    for i, n in enumerate(names): ns[n] = property(getter(i), None, None, f"Alias for field number {i}")
    if module is None:
        from _tools import callers
        module = callers().get("__name__", "__main__")
    ns["__module__"] = module
    return type(typename, (tuple,), ns)
def _list(q): return q[0] if len(q) == 1 else " and ".join(q) if len(q) == 2 else ", ".join(q[:-1]) + ", and " + q[-1]
class Counter(dict):
    "Dict subclass for counting hashable items. The items are the keys, the counts are the values."
    def __init__(self, iterable=None, /, **kwds): super().__init__(); self.update(iterable, **kwds)
    def __missing__(self, key): return 0
    def total(self): return sum(self.values())
    def most_common(self, n=None):
        items = sorted(self.items(), key=_second, reverse=True)
        return items if n is None else items[:max(0, n)]
    def elements(self):
        for k, c in self.items():
            for _ in range(c): yield k
    @classmethod
    def fromkeys(cls, iterable, v=None): raise NotImplementedError("Counter.fromkeys() is undefined.  Use Counter(iterable) instead.")
    def update(self, iterable=None, /, **kwds):
        if iterable is not None:
            get = self.get
            if isinstance(iterable, dict):
                for k, c in iterable.items(): self[k] = get(k, 0) + c
            else:
                for k in iterable: self[k] = get(k, 0) + 1
        if kwds: self.update(kwds)
    def subtract(self, iterable=None, /, **kwds):
        if iterable is not None:
            for k, c in (iterable.items() if isinstance(iterable, dict) else ((k, 1) for k in iterable)): self[k] = self.get(k, 0) - c
        if kwds: self.subtract(kwds)
    def copy(self): return self.__class__(self)
    def __delitem__(self, k):
        if k in self: super().__delitem__(k)
    def __repr__(self):
        if not self: return f"{self.__class__.__name__}()"
        try: d = dict(self.most_common())
        except TypeError: d = dict(self)
        return f"{self.__class__.__name__}({d!r})"
    def _merge(self, other, f):
        if not isinstance(other, Counter): return NotImplemented
        r = Counter()
        for k in list(self) + [k for k in other if k not in self]:
            n = f(self[k], other[k])
            if n > 0: r[k] = n
        return r
    def __add__(self, o): return self._merge(o, lambda a, b: a + b)
    def __sub__(self, o): return self._merge(o, lambda a, b: a - b)
    def __or__(self, o): return self._merge(o, max)
    def __and__(self, o): return self._merge(o, min)
    def __iadd__(self, o): self.update(o); return self
    def __pos__(self): return Counter({k: v for k, v in self.items() if v > 0})
def _second(kv): return kv[1]
class defaultdict(dict):
    def __init__(self, default_factory=None, /, *a, **k):
        if default_factory is not None and not callable(default_factory): raise TypeError("first argument must be callable or None")
        super().__init__(*a, **k); self.default_factory = default_factory
    def __missing__(self, key):
        if self.default_factory is None: raise KeyError(key)
        v = self[key] = self.default_factory(); return v
    def __repr__(self): return f"defaultdict({self.default_factory!r}, {dict(self)!r})"
    def copy(self): return defaultdict(self.default_factory, self)
class OrderedDict(dict):
    def move_to_end(self, key, last=True):
        v = self.pop(key)
        if last: self[key] = v
        else: rest = list(self.items()); self.clear(); self[key] = v; self.update(rest)
    def popitem(self, last=True):
        if not self: raise KeyError("dictionary is empty")
        k = list(self)[-1 if last else 0]; return k, self.pop(k)
    def __repr__(self): return f"OrderedDict({dict(self)!r})" if self else "OrderedDict()"
    def copy(self): return OrderedDict(self)
class deque:
    def __init__(self, iterable=(), maxlen=None):
        if maxlen is not None and maxlen < 0: raise ValueError("maxlen must be non-negative")
        self._d = []; self._h = 0; self.maxlen = maxlen
        for x in iterable: self.append(x)
    def _l(self): return self._d[self._h:]
    def append(self, x):
        self._d.append(x)
        if self.maxlen is not None and len(self) > self.maxlen: self.popleft()
    def appendleft(self, x):
        if self._h: self._h -= 1; self._d[self._h] = x
        else: self._d.insert(0, x)
        if self.maxlen is not None and len(self) > self.maxlen: self._d.pop()
    def pop(self):
        if not len(self): raise IndexError("pop from an empty deque")
        return self._d.pop()
    def popleft(self):
        if not len(self): raise IndexError("pop from an empty deque")
        x = self._d[self._h]; self._d[self._h] = None; self._h += 1
        if self._h > 64 and self._h * 2 > len(self._d): del self._d[:self._h]; self._h = 0
        return x
    def extend(self, it):
        for x in list(it): self.append(x)
    def extendleft(self, it):
        for x in list(it): self.appendleft(x)
    def _set(self, l): self._d = l; self._h = 0
    def rotate(self, n=1):
        l = self._l()
        if l: n %= len(l); self._set(l[-n:] + l[:-n] if n else l)
    def clear(self): self._set([])
    def copy(self): return deque(self._l(), self.maxlen)
    __copy__ = copy
    def count(self, x): return self._l().count(x)
    def index(self, x, *a):
        try: return self._l().index(x, *a)
        except ValueError: raise ValueError(f"{x!r} is not in deque") from None
    def insert(self, i, x):
        if self.maxlen is not None and len(self) >= self.maxlen: raise IndexError("deque already at its maximum size")
        l = self._l(); l.insert(i, x); self._set(l)
    def remove(self, x):
        l = self._l()
        if x not in l: raise ValueError("deque.remove(x): x not in deque")
        l.remove(x); self._set(l)
    def reverse(self): self._set(self._l()[::-1])
    def __len__(self): return len(self._d) - self._h
    def __iter__(self): return iter(self._l())
    def __reversed__(self): return iter(self._l()[::-1])
    def __contains__(self, x): return x in self._l()
    def _i(self, i):
        n = len(self)
        if not isinstance(i, int): raise TypeError(f"sequence index must be integer, not '{type(i).__name__}'")
        if i < 0: i += n
        if not 0 <= i < n: raise IndexError("deque index out of range")
        return i + self._h
    def __getitem__(self, i): return self._d[self._i(i)]
    def __setitem__(self, i, v): self._d[self._i(i)] = v
    def __delitem__(self, i): del self._d[self._i(i)]
    def __eq__(self, o): return isinstance(o, deque) and self._l() == o._l()
    def __add__(self, o): return deque(self._l() + list(o), self.maxlen)
    def __repr__(self): return f"deque({self._l()!r}" + (f", maxlen={self.maxlen})" if self.maxlen is not None else ")")
    __hash__ = None
class ChainMap:
    def __init__(self, *maps): self.maps = list(maps) or [{}]
    def __getitem__(self, k):
        for m in self.maps:
            if k in m: return m[k]
        raise KeyError(k)
    def get(self, k, d=None): return self[k] if k in self else d
    def __contains__(self, k): return any(k in m for m in self.maps)
    def __setitem__(self, k, v): self.maps[0][k] = v
    def __delitem__(self, k): del self.maps[0][k]
    def _all(self):
        d = {}
        for m in reversed(self.maps): d.update(m)
        return d
    def __iter__(self): return iter(self._all())
    def __len__(self): return len(self._all())
    def keys(self): return self._all().keys()
    def values(self): return self._all().values()
    def items(self): return self._all().items()
    def new_child(self, m=None): return ChainMap({} if m is None else m, *self.maps)
    def __repr__(self): return f"ChainMap({', '.join(map(repr, self.maps))})"
class UserDict(dict): pass
class UserList(list): pass
class UserString(str): pass
__path__ = []
`;xe["collections.abc"]=String.raw`
class _M(type):
    def __instancecheck__(cls, o):
        if type.__instancecheck__(cls, o): return True
        return all(getattr(type(o), x, None) is not None for x in cls._need) and not isinstance(o, cls._no)
def _abc(name, need, no=()): return _M(name, (), {"_need": need, "_no": no, "__module__": "collections.abc", "__class_getitem__": classmethod(lambda c, i: c)})
Hashable = _abc("Hashable", ("__hash__",), (list, dict, set, bytearray)); Callable = _abc("Callable", ("__call__",)); Iterable = _abc("Iterable", ("__iter__",)); Iterator = _abc("Iterator", ("__next__",)); Generator = _abc("Generator", ("send",)); Sized = _abc("Sized", ("__len__",)); Container = _abc("Container", ("__contains__",)); Collection = _abc("Collection", ("__len__", "__iter__", "__contains__"))
Sequence = _abc("Sequence", ("__getitem__", "__len__", "index", "count")); MutableSequence = _abc("MutableSequence", ("append", "insert")); Mapping = _abc("Mapping", ("keys", "items", "__getitem__")); MutableMapping = _abc("MutableMapping", ("setdefault", "items")); Set = _abc("Set", ("isdisjoint",)); MutableSet = _abc("MutableSet", ("discard",))
`;xe.functools=String.raw`
from _functools import partial, reduce, lru_cache, cache
WRAPPER_ASSIGNMENTS = ("__module__", "__name__", "__qualname__", "__doc__")
def update_wrapper(wrapper, wrapped, assigned=WRAPPER_ASSIGNMENTS, updated=()):
    for a in assigned:
        try: setattr(wrapper, a, getattr(wrapped, a))
        except AttributeError: pass
    for k, v in getattr(wrapped, "__dict__", {}).items(): setattr(wrapper, k, v)
    wrapper.__wrapped__ = wrapped
    return wrapper
def wraps(wrapped, assigned=(), updated=()): return lambda f: update_wrapper(f, wrapped)
def total_ordering(cls):
    d = cls.__dict__
    if "__lt__" in d: ops = {"__gt__": lambda a, b: not (a < b or a == b), "__le__": lambda a, b: a < b or a == b, "__ge__": lambda a, b: not a < b}
    elif "__gt__" in d: ops = {"__lt__": lambda a, b: not (a > b or a == b), "__ge__": lambda a, b: a > b or a == b, "__le__": lambda a, b: not a > b}
    elif "__le__" in d: ops = {"__ge__": lambda a, b: not a <= b or a == b, "__lt__": lambda a, b: a <= b and not a == b, "__gt__": lambda a, b: not a <= b}
    elif "__ge__" in d: ops = {"__le__": lambda a, b: not a >= b or a == b, "__gt__": lambda a, b: a >= b and not a == b, "__lt__": lambda a, b: not a >= b}
    else: raise ValueError("must define at least one ordering operation: < > <= >=")
    for n, f in ops.items():
        if n not in d: setattr(cls, n, f)
    return cls
def cmp_to_key(mycmp):
    class K:
        def __init__(self, obj): self.obj = obj
        def __lt__(self, o): return mycmp(self.obj, o.obj) < 0
        def __gt__(self, o): return mycmp(self.obj, o.obj) > 0
        def __eq__(self, o): return mycmp(self.obj, o.obj) == 0
    return K
class cached_property:
    def __init__(self, func): self.func = func; self.__doc__ = func.__doc__
    def __set_name__(self, owner, name): self.name = name
    def __get__(self, obj, owner=None):
        if obj is None: return self
        if self.name in obj.__dict__: return obj.__dict__[self.name]
        v = obj.__dict__[self.name] = self.func(obj); return v
def singledispatch(func):
    table = {}
    def wrapper(*a, **k):
        for c in type(a[0]).__mro__:
            if c in table: return table[c](*a, **k)
        return func(*a, **k)
    def register(cls, f=None):
        if f is None:
            if isinstance(cls, type): return lambda g: register(cls, g)
            f = cls; cls = next(iter(f.__annotations__.values()))
        table[cls] = f; return f
    wrapper.register = register
    return update_wrapper(wrapper, func)
`;xe.contextlib=String.raw`
class AbstractContextManager:
    def __enter__(self): return self
    def __exit__(self, *a): return None
class ContextDecorator:
    def _recreate(self): return self
    def __call__(self, f):
        def inner(*a, **k):
            with self._recreate(): return f(*a, **k)
        inner.__name__ = f.__name__; return inner
class _GeneratorContextManager(ContextDecorator):
    def __init__(self, func, args, kwds): self.gen = func(*args, **kwds); self.func, self.args, self.kwds = func, args, kwds
    def _recreate(self): return self.__class__(self.func, self.args, self.kwds)
    def __enter__(self):
        try: return next(self.gen)
        except StopIteration: raise RuntimeError("generator didn't yield") from None
    def __exit__(self, typ, value, tb):
        if typ is None:
            try: next(self.gen)
            except StopIteration: return False
            raise RuntimeError("generator didn't stop")
        if value is None: value = typ()
        try: self.gen.throw(value)
        except StopIteration as e: return e is not value
        except BaseException as e:
            if e is value: return False
            raise
        raise RuntimeError("generator didn't stop after throw()")
def contextmanager(func):
    def helper(*args, **kwds): return _GeneratorContextManager(func, args, kwds)
    helper.__name__ = func.__name__; helper.__doc__ = func.__doc__; helper.__wrapped__ = func
    return helper
class suppress:
    def __init__(self, *exceptions): self._e = exceptions
    def __enter__(self): pass
    def __exit__(self, t, v, tb): return t is not None and issubclass(t, self._e)
class closing:
    def __init__(self, thing): self.thing = thing
    def __enter__(self): return self.thing
    def __exit__(self, *a): self.thing.close()
class nullcontext:
    def __init__(self, enter_result=None): self.r = enter_result
    def __enter__(self): return self.r
    def __exit__(self, *a): pass
class _Redirect:
    def __init__(self, new_target): self._new = new_target; self._old = []
    def __enter__(self):
        import sys
        self._old.append(getattr(sys, self._s)); setattr(sys, self._s, self._new); return self._new
    def __exit__(self, *a):
        import sys
        setattr(sys, self._s, self._old.pop())
class redirect_stdout(_Redirect): _s = "stdout"
class redirect_stderr(_Redirect): _s = "stderr"
`;xe.enum=String.raw`
class auto:
    def __init__(self, value=None): self.value = value
class EnumType(type):
    def __new__(m, name, bases, ns, **kw):
        base = next((b for b in bases if isinstance(b, EnumType)), None); members = {}; last = []; clean = {}
        gen = ns.get("_generate_next_value_") or (base.__dict__.get("_generate_next_value_") or getattr(base, "_generate_next_value_", None) if base else None)
        gen = getattr(gen, "__func__", gen)
        for k, v in ns.items():
            if base is None or k.startswith("_") or callable(v) and not isinstance(v, type) or isinstance(v, (property, staticmethod, classmethod)): clean[k] = v; continue
            if isinstance(v, auto): v = gen(k, 1, len(last), last)
            members[k] = v; last.append(v)
        if base is not None and base._member_map_: raise TypeError(f"<enum {name!r}> cannot extend {base!r}")
        cls = super().__new__(m, name, bases, clean); cls._member_map_ = {}; cls._names_ = []
        prim = next((b for c in cls.__mro__ for b in (int, str, float) if c is b), None)
        for k, v in members.items():
            e = next((x for x in cls._member_map_.values() if x._value_ == v), None)
            if e is None:
                args = v if isinstance(v, tuple) else (v,); e = prim.__new__(cls, *args) if prim else object.__new__(cls)
                e._value_ = v; e._name_ = k
                if "__init__" in clean: e.__init__(*args)
                cls._names_.append(k)
            cls._member_map_[k] = e; type.__setattr__(cls, k, e)
        return cls
    def __call__(cls, value, names=None, **kw):
        if names is not None:
            if isinstance(names, str): names = names.replace(",", " ").split()
            return EnumType(value, (cls,), dict(names if isinstance(names, dict) else [(n, i + 1) if isinstance(n, str) else n for i, n in enumerate(names)]))
        for e in cls._member_map_.values():
            if e is value or e._value_ == value: return e
        if issubclass(cls, Flag) and isinstance(value, int): return cls._make(value)
        r = cls._missing_(value)
        if r is not None: return r
        raise ValueError(f"{value!r} is not a valid {cls.__qualname__}")
    def __iter__(cls): return iter([cls._member_map_[n] for n in cls._names_])
    def __reversed__(cls): return iter([cls._member_map_[n] for n in cls._names_][::-1])
    def __len__(cls): return len(cls._names_)
    def __getitem__(cls, name): return cls._member_map_[name]
    def __contains__(cls, v): return isinstance(v, cls) or any(e._value_ == v for e in cls._member_map_.values())
    def __bool__(cls): return True
    def __setattr__(cls, k, v):
        if k in cls.__dict__.get("_member_map_", {}): raise AttributeError(f"cannot reassign member {k!r}")
        type.__setattr__(cls, k, v)
    @property
    def __members__(cls): return dict(cls._member_map_)
    def __repr__(cls): return f"<{'flag' if issubclass(cls, Flag) else 'enum'} {cls.__name__!r}>"
EnumMeta = EnumType
class Flag: pass
class Enum(metaclass=EnumType):
    _member_map_ = {}
    def _generate_next_value_(name, start, count, last): return max([v for v in last if isinstance(v, int)], default=start - 1) + 1
    @classmethod
    def _missing_(cls, value): return None
    @property
    def name(self): return self._name_
    @property
    def value(self): return self._value_
    def __repr__(self): return f"<{self.__class__.__name__}.{self._name_}: {self._value_!r}>"
    def __str__(self): return f"{self.__class__.__name__}.{self._name_}"
    def __hash__(self): return hash(self._name_)
    def __eq__(self, o): return self is o
    def __format__(self, spec): return format(str(self), spec)
    def __setattr__(self, k, v):
        if k in ("name", "value"): raise AttributeError(f"<enum {self.__class__.__name__!r}> cannot set attribute {k!r}")
        object.__setattr__(self, k, v)
class IntEnum(int, Enum):
    def __str__(self): return str(self._value_)
    def __repr__(self): return f"<{self.__class__.__name__}.{self._name_}: {self._value_!r}>"
    def __eq__(self, o): return int(self) == o
    def __hash__(self): return hash(int(self))
    def __format__(self, spec): return format(int(self), spec)
class StrEnum(str, Enum):
    def _generate_next_value_(name, start, count, last): return name.lower()
    def __str__(self): return self._value_
    def __repr__(self): return f"<{self.__class__.__name__}.{self._name_}: {self._value_!r}>"
    def __eq__(self, o): return isinstance(o, str) and self._value_ == str(o)
    def __hash__(self): return hash(self._value_)
    def __format__(self, spec): return format(self._value_, spec)
class Flag(Enum):
    def _generate_next_value_(name, start, count, last): return 2 ** (max(last).bit_length()) if last else 1
    @classmethod
    def _make(cls, v):
        for e in cls._member_map_.values():
            if e._value_ == v: return e
        e = object.__new__(cls); e._value_ = v; e._name_ = "|".join(x._name_ for x in cls if x._value_ & v) or None; return e
    def __or__(self, o): return self._make(self._value_ | o._value_)
    def __and__(self, o): return self._make(self._value_ & o._value_)
    def __xor__(self, o): return self._make(self._value_ ^ o._value_)
    def __invert__(self): return self._make(sum(x._value_ for x in type(self)) & ~self._value_)
    def __contains__(self, o): return o._value_ & self._value_ == o._value_
    def __bool__(self): return bool(self._value_)
    def __iter__(self): return iter([x for x in type(self) if x._value_ & self._value_])
    def __eq__(self, o): return isinstance(o, Flag) and self._value_ == o._value_
    def __hash__(self): return hash(self._value_)
    def __repr__(self): return f"<{self.__class__.__name__}.{self._name_}: {self._value_!r}>" if self._name_ else f"<{self.__class__.__name__}: {self._value_}>"
    def __str__(self): return f"{self.__class__.__name__}.{self._name_}" if self._name_ else f"{self.__class__.__name__}({self._value_})"
IntFlag = Flag
def unique(cls):
    d = [(k, v._name_) for k, v in cls._member_map_.items() if k != v._name_]
    if d: raise ValueError(f"duplicate values found in {cls!r}: {', '.join(f'{a} -> {b}' for a, b in d)}")
    return cls
`;xe.dataclasses=String.raw`
from collections import _list
class _Missing:
    def __repr__(self): return "<dataclasses._MISSING_TYPE object>"
MISSING = _Missing()
class FrozenInstanceError(AttributeError): pass
class Field:
    def __init__(self, default, default_factory, init, repr, hash, compare, metadata, kw_only): self.name = None; self.type = None; self.default = default; self.default_factory = default_factory; self.init = init; self.repr = repr; self.hash = hash; self.compare = compare; self.metadata = metadata or {}; self.kw_only = kw_only
def field(*, default=MISSING, default_factory=MISSING, init=True, repr=True, hash=None, compare=True, metadata=None, kw_only=False):
    if default is not MISSING and default_factory is not MISSING: raise ValueError("cannot specify both default and default_factory")
    return Field(default, default_factory, init, repr, hash, compare, metadata, kw_only)
def _process(cls, init, repr_, eq, order, unsafe_hash, frozen, match_args, kw_only, slots):
    fields = {}
    for b in cls.__mro__[-1:0:-1]:
        for f in getattr(b, "__dataclass_fields__", {}).values(): fields[f.name] = f
    for name, typ in cls.__dict__.get("__annotations__", {}).items():
        if "ClassVar" in repr(typ): continue
        d = cls.__dict__.get(name, MISSING)
        if isinstance(d, Field):
            f = d
            if f.default is MISSING: delattr(cls, name)
            else: setattr(cls, name, f.default)
        else:
            if isinstance(d, (list, dict, set)): raise ValueError(f"mutable default {type(d)} for field {name} is not allowed: use default_factory")
            f = field(default=d)
        f.name = name; f.type = typ; f.kw_only = f.kw_only or kw_only; fields[name] = f
    fl = list(fields.values()); seen = None; opt = lambda f: f.default is not MISSING or f.default_factory is not MISSING
    pos = [f for f in fl if f.init and not f.kw_only]; nm = cls.__name__
    for f in pos:
        if opt(f): seen = f.name
        elif seen: raise TypeError(f"non-default argument {f.name!r} follows default argument {seen!r}")
    cls.__dataclass_fields__ = fields
    if init and "__init__" not in cls.__dict__:
        def __init__(self, *args, **kw):
            fn = f"{nm}.__init__()"; vals = {}; need = sum(1 for f in pos if not opt(f)) + 1
            if len(args) > len(pos): raise TypeError(f"{fn} takes " + (f"from {need} to {len(pos) + 1}" if need <= len(pos) else str(len(pos) + 1)) + f" positional argument{'s' if len(pos) else ''} but {len(args) + 1} were given")
            for f, v in zip(pos, args): vals[f.name] = v
            for k, v in kw.items():
                if k in vals: raise TypeError(f"{fn} got multiple values for argument {k!r}")
                if k not in fields or not fields[k].init: raise TypeError(f"{fn} got an unexpected keyword argument {k!r}")
                vals[k] = v
            miss = [repr(f.name) for f in pos if f.name not in vals and not opt(f)]
            if miss: raise TypeError(f"{fn} missing {len(miss)} required positional argument{'s' if len(miss) > 1 else ''}: {_list(miss)}")
            for f in fl:
                if f.name in vals: v = vals[f.name]
                elif f.default is not MISSING: v = f.default
                elif f.default_factory is not MISSING: v = f.default_factory()
                elif f.init: raise TypeError(f"{fn} missing 1 required keyword-only argument: {f.name!r}")
                else: continue
                object.__setattr__(self, f.name, v)
            post = getattr(self, "__post_init__", None)
            if post: post()
        cls.__init__ = __init__
    if repr_ and "__repr__" not in cls.__dict__: cls.__repr__ = lambda self: self.__class__.__qualname__ + "(" + ", ".join(f"{f.name}={getattr(self, f.name)!r}" for f in fl if f.repr) + ")"
    key = lambda s: tuple(getattr(s, f.name) for f in fl if f.compare)
    if eq and "__eq__" not in cls.__dict__:
        cls.__eq__ = lambda a, b: key(a) == key(b) if a.__class__ is b.__class__ else NotImplemented
        if not frozen and not unsafe_hash and "__hash__" not in cls.__dict__: cls.__hash__ = None
    if frozen or unsafe_hash: cls.__hash__ = lambda s: hash(key(s))
    if order:
        cls.__lt__ = lambda a, b: key(a) < key(b) if a.__class__ is b.__class__ else NotImplemented
        cls.__le__ = lambda a, b: key(a) <= key(b) if a.__class__ is b.__class__ else NotImplemented
        cls.__gt__ = lambda a, b: key(a) > key(b) if a.__class__ is b.__class__ else NotImplemented
        cls.__ge__ = lambda a, b: key(a) >= key(b) if a.__class__ is b.__class__ else NotImplemented
    if frozen:
        def __setattr__(self, k, v): raise FrozenInstanceError(f"cannot assign to field {k!r}")
        def __delattr__(self, k): raise FrozenInstanceError(f"cannot delete field {k!r}")
        cls.__setattr__ = __setattr__; cls.__delattr__ = __delattr__
    if match_args: cls.__match_args__ = tuple(f.name for f in pos)
    return cls
def dataclass(cls=None, /, *, init=True, repr=True, eq=True, order=False, unsafe_hash=False, frozen=False, match_args=True, kw_only=False, slots=False, weakref_slot=False):
    w = lambda c: _process(c, init, repr, eq, order, unsafe_hash, frozen, match_args, kw_only, slots)
    return w if cls is None else w(cls)
def fields(c): return tuple(c.__dataclass_fields__.values())
def is_dataclass(o): return hasattr(o, "__dataclass_fields__")
def asdict(o, *, dict_factory=dict):
    if not hasattr(type(o), "__dataclass_fields__"): raise TypeError("asdict() should be called on dataclass instances")
    def go(v):
        if hasattr(type(v), "__dataclass_fields__"): return dict_factory([(f.name, go(getattr(v, f.name))) for f in fields(v)])
        if isinstance(v, (list, tuple)): return type(v)(go(x) for x in v)
        if isinstance(v, dict): return {go(k): go(x) for k, x in v.items()}
        return v
    return go(o)
def astuple(o): return tuple(astuple(v) if hasattr(type(v), "__dataclass_fields__") else v for v in (getattr(o, f.name) for f in fields(o)))
def replace(o, /, **ch): return o.__class__(**{**{f.name: getattr(o, f.name) for f in fields(o) if f.init}, **ch})
`;xe.typing=String.raw`
class _F:
    def __init__(self, name, args=()): self._n = name; self._a = args
    def __getitem__(self, i): return _F(self._n, i if isinstance(i, tuple) else (i,))
    def __repr__(self):
        r = lambda x: x.__name__ if isinstance(x, type) and x.__module__ == "builtins" else "None" if x is None else "..." if x is ... else repr(x)
        return "typing." + self._n + ("[" + ", ".join(map(r, self._a)) + "]" if self._a else "")
    def __call__(self, *a, **k):
        t = {"List": list, "Dict": dict, "Set": set, "Tuple": tuple}.get(self._n)
        if t is None: raise TypeError(f"Cannot instantiate {self!r}")
        return t(*a, **k)
    def __or__(self, o): return _F("Union", (self, o))
    __ror__ = lambda s, o: _F("Union", (o, s))
for _n in "Any Union Optional List Dict Set FrozenSet Tuple Callable Iterable Iterator Generator Sequence Mapping MutableMapping Type ClassVar Final Literal Annotated NoReturn Never Self TypeAlias IO TextIO BinaryIO Pattern Match Hashable Sized Collection DefaultDict Counter Deque AnyStr Text SupportsInt Required NotRequired".split(): globals()[_n] = _F(_n)
del _n
class TypeVar:
    def __init__(self, name, *c, bound=None, covariant=False, contravariant=False): self.__name__ = name
    def __repr__(self): return "~" + self.__name__
class Generic:
    def __class_getitem__(cls, i): return cls
class Protocol:
    def __class_getitem__(cls, i): return cls
TYPE_CHECKING = False
def cast(t, v): return v
def overload(f): return f
def final(f): return f
def override(f): return f
def runtime_checkable(c): return c
def get_type_hints(o, *a, **k): return dict(getattr(o, "__annotations__", {}))
def NewType(name, tp):
    f = lambda x: x
    f.__name__ = name; return f
class _NTMeta(type):
    def __new__(m, name, bases, ns):
        if ns.get("_root"): return super().__new__(m, name, bases, ns)
        from collections import namedtuple
        ann = ns.get("__annotations__", {})
        t = namedtuple(name, list(ann), defaults=[ns[n] for n in ann if n in ns], module=ns.get("__module__"))
        for k, v in ns.items():
            if k not in ann and k not in ("__module__", "__qualname__", "__annotations__"): setattr(t, k, v)
        t.__annotations__ = ann; return t
    def __call__(cls, name, fields=()):
        from collections import namedtuple
        return namedtuple(name, [f[0] for f in fields])
class NamedTuple(metaclass=_NTMeta): _root = True
class _TDMeta(type):
    def __new__(m, name, bases, ns): return super().__new__(m, name, bases, ns) if ns.get("_root") else type(name, (dict,), dict(ns))
class TypedDict(metaclass=_TDMeta): _root = True
`;xe.json=String.raw`
from _json import JSONDecodeError, loads as _l, dumps as _d
def loads(s, *, cls=None, object_hook=None, parse_float=None, parse_int=None, parse_constant=None, object_pairs_hook=None, **kw): return _l(s, object_hook, object_pairs_hook, parse_float, parse_int)
def load(fp, *, cls=None, object_hook=None, parse_float=None, parse_int=None, parse_constant=None, object_pairs_hook=None, **kw): return _l(fp.read(), object_hook, object_pairs_hook, parse_float, parse_int, True)
class JSONEncoder:
    def __init__(self, *, skipkeys=False, ensure_ascii=True, check_circular=True, allow_nan=True, sort_keys=False, indent=None, separators=None, default=None):
        self.skipkeys = skipkeys; self.ensure_ascii = ensure_ascii; self.allow_nan = allow_nan; self.sort_keys = sort_keys; self.indent = indent
        self.item_separator, self.key_separator = separators if separators is not None else (", ", ": ") if indent is None else (",", ": ")
        if default is not None: self.default = default
    def default(self, o): raise TypeError(f"Object of type {o.__class__.__name__} is not JSON serializable")
    def encode(self, o): return _d(o, self.indent, self.item_separator, self.key_separator, self.sort_keys, self.ensure_ascii, self.default, self.skipkeys, self.allow_nan)
    def iterencode(self, o): yield self.encode(o)
class JSONDecoder:
    def __init__(self, *, object_hook=None, parse_float=None, parse_int=None, parse_constant=None, strict=True, object_pairs_hook=None): self.a = (object_hook, object_pairs_hook, parse_float, parse_int)
    def decode(self, s): return _l(s, *self.a)
def dumps(obj, *, skipkeys=False, ensure_ascii=True, check_circular=True, allow_nan=True, cls=None, indent=None, separators=None, default=None, sort_keys=False, **kw):
    if cls is not None: return cls(skipkeys=skipkeys, ensure_ascii=ensure_ascii, allow_nan=allow_nan, indent=indent, separators=separators, default=default, sort_keys=sort_keys, **kw).encode(obj)
    a, b = separators if separators is not None else (", ", ": ") if indent is None else (",", ": ")
    return _d(obj, indent, a, b, sort_keys, ensure_ascii, default, skipkeys, allow_nan)
def dump(obj, fp, **kw): fp.write(dumps(obj, **kw))
__path__ = []
`;xe["json.decoder"]=`from json import JSONDecodeError, JSONDecoder
`;xe.csv=String.raw`
from _csv import Error, reader as _r, writer as _w
QUOTE_MINIMAL, QUOTE_ALL, QUOTE_NONNUMERIC, QUOTE_NONE, QUOTE_STRINGS, QUOTE_NOTNULL = range(6)
class Dialect: delimiter = ","; quotechar = '"'; escapechar = None; doublequote = True; skipinitialspace = False; lineterminator = "\r\n"; quoting = 0; strict = False
class excel(Dialect): pass
class excel_tab(excel): delimiter = "\t"
class unix_dialect(Dialect): lineterminator = "\n"; quoting = 1
_reg = {"excel": excel, "excel-tab": excel_tab, "unix": unix_dialect}
_names = ("delimiter", "quotechar", "escapechar", "doublequote", "skipinitialspace", "lineterminator", "quoting", "strict")
def _opt(d):
    if isinstance(d, str):
        if d not in _reg: raise Error("unknown dialect")
        d = _reg[d]
    return d if isinstance(d, dict) else {n: getattr(d, n) for n in _names}
def register_dialect(name, dialect=None, **kw): _reg[name] = {**_opt(dialect or "excel"), **kw}
def list_dialects(): return list(_reg)
def reader(csvfile, dialect="excel", **kw): return _r(csvfile, _opt(dialect), **kw)
def writer(csvfile, dialect="excel", **kw): return _w(csvfile, _opt(dialect), **kw)
class DictReader:
    def __init__(self, f, fieldnames=None, restkey=None, restval=None, dialect="excel", *args, **kwds): self._fieldnames = fieldnames; self.restkey = restkey; self.restval = restval; self.reader = reader(f, dialect, *args, **kwds); self.dialect = dialect; self.line_num = 0
    def __iter__(self): return self
    @property
    def fieldnames(self):
        if self._fieldnames is None:
            try: self._fieldnames = next(self.reader)
            except StopIteration: pass
        self.line_num = self.reader.line_num
        return self._fieldnames
    @fieldnames.setter
    def fieldnames(self, v): self._fieldnames = v
    def __next__(self):
        if self.line_num == 0: self.fieldnames
        row = next(self.reader); self.line_num = self.reader.line_num
        while row == []: row = next(self.reader)
        names = self.fieldnames; d = dict(zip(names, row)); lf, lr = len(names), len(row)
        if lf < lr: d[self.restkey] = row[lf:]
        elif lf > lr:
            for k in names[lr:]: d[k] = self.restval
        return d
class DictWriter:
    def __init__(self, f, fieldnames, restval="", extrasaction="raise", dialect="excel", *args, **kwds): self.fieldnames = list(fieldnames); self.restval = restval; self.extrasaction = extrasaction; self.writer = writer(f, dialect, *args, **kwds)
    def writeheader(self): return self.writerow(dict(zip(self.fieldnames, self.fieldnames)))
    def _row(self, d):
        if self.extrasaction == "raise":
            wrong = [k for k in d if k not in self.fieldnames]
            if wrong: raise ValueError("dict contains fields not in fieldnames: " + ", ".join(repr(x) for x in wrong))
        return [d.get(k, self.restval) for k in self.fieldnames]
    def writerow(self, d): return self.writer.writerow(self._row(d))
    def writerows(self, rows): return self.writer.writerows(map(self._row, rows))
`;xe.random=String.raw`
from _random import MT as _MT
from math import log as _log, exp as _exp, sqrt as _sqrt, cos as _cos, sin as _sin, floor as _floor, ceil as _ceil, tau as _T
from _tools import trail as _trail
from operator import index as _index
_NV = 4 * _exp(-0.5) / _sqrt(2.0)
class Random:
    def __init__(self, x=None): self._m = _MT(); self.random = self._m.random; self.getrandbits = self._m.getrandbits; self._randbelow = self._m.below; self.seed(x)
    def seed(self, a=None, version=2): self._m.seed(a); self.gauss_next = None
    def getstate(self): return self._m.getstate()
    def setstate(self, s): self._m.setstate(s)
    def randbytes(self, n): return self.getrandbits(n * 8).to_bytes(n, "little")
    def randrange(self, start, stop=None, step=1):
        a = _index(start)
        if stop is None:
            if a > 0: return self._randbelow(a)
            raise ValueError("empty range for randrange()")
        b = _index(stop); w = b - a; s = _index(step)
        if s == 1:
            if w > 0: return a + self._randbelow(w)
            raise ValueError(f"empty range in randrange({start}, {stop})")
        if s == 0: raise ValueError("zero step for randrange()")
        n = (w + s - 1) // s if s > 0 else (w + s + 1) // s
        if n <= 0: raise ValueError(f"empty range in randrange({start}, {stop}, {step})")
        return a + s * self._randbelow(n)
    def randint(self, a, b): return self.randrange(a, b + 1)
    def choice(self, seq):
        if not len(seq): raise _trail(IndexError("Cannot choose from an empty sequence"), [("random.py", 347, "choice", "raise IndexError('Cannot choose from an empty sequence')")])
        return seq[self._randbelow(len(seq))]
    def shuffle(self, x):
        for i in reversed(range(1, len(x))): j = self._randbelow(i + 1); x[i], x[j] = x[j], x[i]
    def sample(self, population, k, *, counts=None):
        if isinstance(population, (set, dict)) or not hasattr(population, "__getitem__"): raise TypeError("Population must be a sequence.  For dicts or sets, use sorted(d).")
        if counts is not None: population = [x for x, c in zip(population, counts) for _ in range(c)]
        n = len(population)
        if not 0 <= k <= n: raise ValueError("Sample larger than population or is negative")
        result = [None] * k; setsize = 21
        if k > 5: setsize += 4 ** _ceil(_log(k * 3, 4))
        if n <= setsize:
            pool = list(population)
            for i in range(k): j = self._randbelow(n - i); result[i] = pool[j]; pool[j] = pool[n - i - 1]
        else:
            sel = set()
            for i in range(k):
                j = self._randbelow(n)
                while j in sel: j = self._randbelow(n)
                sel.add(j); result[i] = population[j]
        return result
    def choices(self, population, weights=None, *, cum_weights=None, k=1):
        n = len(population)
        if cum_weights is None:
            if weights is None: n += 0.0; return [population[_floor(self.random() * n)] for _ in range(k)]
            from itertools import accumulate
            cum_weights = list(accumulate(weights))
        if len(cum_weights) != n: raise ValueError("The number of weights does not match the population")
        total = cum_weights[-1] + 0.0
        if total <= 0.0: raise ValueError("Total of weights must be greater than zero")
        from bisect import bisect
        return [population[bisect(cum_weights, self.random() * total, 0, n - 1)] for _ in range(k)]
    def uniform(self, a, b): return a + (b - a) * self.random()
    def normalvariate(self, mu=0.0, sigma=1.0):
        while True:
            u1 = self.random(); u2 = 1.0 - self.random(); z = _NV * (u1 - 0.5) / u2
            if z * z / 4.0 <= -_log(u2): return mu + z * sigma
    def gauss(self, mu=0.0, sigma=1.0):
        z = self.gauss_next; self.gauss_next = None
        if z is None: x2 = self.random() * _T; g = _sqrt(-2.0 * _log(1.0 - self.random())); z = _cos(x2) * g; self.gauss_next = _sin(x2) * g
        return mu + z * sigma
    def expovariate(self, lambd=1.0): return -_log(1.0 - self.random()) / lambd
class SystemRandom(Random):
    def seed(self, *a, **k): self._m.seed(None); self.gauss_next = None
_inst = Random()
for _n in "seed random uniform randint choice randrange sample shuffle choices normalvariate gauss expovariate getrandbits randbytes getstate setstate".split(): globals()[_n] = getattr(_inst, _n)
del _n
`;xe.string=String.raw`
whitespace = " \t\n\r\v\f"; ascii_lowercase = "abcdefghijklmnopqrstuvwxyz"; ascii_uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; ascii_letters = ascii_lowercase + ascii_uppercase; digits = "0123456789"; hexdigits = digits + "abcdef" + "ABCDEF"; octdigits = "01234567"; punctuation = r"""!"#$%&'()*+,-./:;<=>?@[\]^_""" + chr(96) + "{|}~"; printable = digits + ascii_letters + punctuation + whitespace
def capwords(s, sep=None): return (sep or " ").join(map(str.capitalize, s.split(sep)))
import re as _re
class Template:
    def __init__(self, template): self.template = template
    def _sub(self, m, safe):
        def f(x):
            if x[1]: return "$"
            n = x[2] or x[3]
            if n is None:
                if safe: return x[0]
                raise ValueError(f"Invalid placeholder in string: line {self.template[:x.start()].count(chr(10)) + 1}, col {x.start() + 1}")
            if safe and n not in m: return x[0]
            return str(m[n])
        return _re.sub(r"\$(?:(\$)|([_a-zA-Z][_a-zA-Z0-9]*)|\{([_a-zA-Z][_a-zA-Z0-9]*)\}|)", f, self.template)
    def substitute(self, mapping={}, /, **kws): return self._sub({**mapping, **kws}, False)
    def safe_substitute(self, mapping={}, /, **kws): return self._sub({**mapping, **kws}, True)
`;xe.heapq=String.raw`
def _down(h, start, pos):
    new = h[pos]
    while pos > start:
        p = (pos - 1) >> 1
        if not new < h[p]: break
        h[pos] = h[p]; pos = p
    h[pos] = new
def _up(h, pos):
    end = len(h); start = pos; new = h[pos]; c = 2 * pos + 1
    while c < end:
        if c + 1 < end and not h[c] < h[c + 1]: c += 1
        h[pos] = h[c]; pos = c; c = 2 * pos + 1
    h[pos] = new; _down(h, start, pos)
def heappush(h, x): h.append(x); _down(h, 0, len(h) - 1)
def heappop(h):
    last = h.pop()
    if h: r = h[0]; h[0] = last; _up(h, 0); return r
    return last
def heapreplace(h, x): r = h[0]; h[0] = x; _up(h, 0); return r
def heappushpop(h, x):
    if h and h[0] < x: x, h[0] = h[0], x; _up(h, 0)
    return x
def heapify(x):
    for i in reversed(range(len(x) // 2)): _up(x, i)
def nlargest(n, it, key=None): return sorted(it, key=key, reverse=True)[:n]
def nsmallest(n, it, key=None): return sorted(it, key=key)[:n]
def merge(*its, key=None, reverse=False): yield from sorted([x for it in its for x in it], key=key, reverse=reverse)
`;xe.bisect=String.raw`
def bisect_right(a, x, lo=0, hi=None, *, key=None):
    if lo < 0: raise ValueError("lo must be non-negative")
    if hi is None: hi = len(a)
    while lo < hi:
        m = (lo + hi) // 2
        if x < (a[m] if key is None else key(a[m])): hi = m
        else: lo = m + 1
    return lo
def bisect_left(a, x, lo=0, hi=None, *, key=None):
    if hi is None: hi = len(a)
    while lo < hi:
        m = (lo + hi) // 2
        if (a[m] if key is None else key(a[m])) < x: lo = m + 1
        else: hi = m
    return lo
def insort_right(a, x, lo=0, hi=None, *, key=None): a.insert(bisect_right(a, x if key is None else key(x), lo, hi, key=key), x)
def insort_left(a, x, lo=0, hi=None, *, key=None): a.insert(bisect_left(a, x if key is None else key(x), lo, hi, key=key), x)
bisect = bisect_right; insort = insort_right
`;xe.statistics=String.raw`
from math import sqrt as _sqrt, fsum as _fsum
class StatisticsError(ValueError): pass
def _d(data, n, what):
    d = list(data)
    if len(d) < n: raise StatisticsError(what)
    return d
def _n(r, d): return int(r) if all(isinstance(x, int) for x in d) and float(r).is_integer() else r
def mean(data): d = _d(data, 1, "mean requires at least one data point"); return _n((sum(d) if all(isinstance(x, int) for x in d) else _fsum(d)) / len(d), d)
def fmean(data, weights=None): d = _d(data, 1, "fmean requires at least one data point"); return _fsum(d) / len(d) if weights is None else _fsum(a * b for a, b in zip(d, weights)) / _fsum(weights)
def median(data): d = sorted(_d(data, 1, "no median for empty data")); n = len(d); return d[n // 2] if n % 2 else (d[n // 2 - 1] + d[n // 2]) / 2
def median_low(data): d = sorted(_d(data, 1, "no median for empty data")); return d[(len(d) - 1) // 2]
def median_high(data): d = sorted(_d(data, 1, "no median for empty data")); return d[len(d) // 2]
def _count(data):
    c = {}
    for x in data: c[x] = c.get(x, 0) + 1
    return c
def mode(data):
    c = _count(data)
    if not c: raise StatisticsError("no mode for empty data")
    return max(c, key=c.get)
def multimode(data): c = _count(data); m = max(c.values(), default=0); return [k for k, v in c.items() if v == m]
def _ss(d): m = _fsum(d) / len(d); return _fsum((x - m) ** 2 for x in d)
def variance(data, xbar=None): d = _d(data, 2, "variance requires at least two data points"); return _n(_ss(d) / (len(d) - 1), d)
def pvariance(data, mu=None): d = _d(data, 1, "pvariance requires at least one data point"); return _n(_ss(d) / len(d), d)
def stdev(data, xbar=None): d = _d(data, 2, "stdev requires at least two data points"); return _sqrt(_ss(d) / (len(d) - 1))
def pstdev(data, mu=None): d = _d(data, 1, "pstdev requires at least one data point"); return _sqrt(_ss(d) / len(d))
def quantiles(data, *, n=4, method="exclusive"):
    d = sorted(data); ld = len(d)
    if ld < 2: raise StatisticsError("must have at least two data points")
    r = []; m = ld + 1
    for i in range(1, n):
        if method == "inclusive": j, x = divmod(i * (ld - 1), n); r.append((d[j] * (n - x) + d[j + 1] * x) / n)
        else: j = min(max(i * m // n, 1), ld - 1); x = i * m - j * n; r.append((d[j - 1] * (n - x) + d[j] * x) / n)
    return r
`;xe.textwrap=String.raw`
import re as _re
def dedent(text):
    text = _re.sub(r"(?m)^[ \t]+$", "", text); margin = None
    for ind in _re.findall(r"(?m)(^[ \t]*)(?:[^ \t\n])", text):
        if margin is None: margin = ind
        while not ind.startswith(margin): margin = margin[:-1]
    return _re.sub(r"(?m)^" + margin, "", text) if margin else text
def indent(text, prefix, predicate=None): return "".join(prefix + l if (predicate(l) if predicate else l.strip()) else l for l in text.splitlines(True))
class TextWrapper:
    def __init__(self, width=70, initial_indent="", subsequent_indent="", expand_tabs=True, replace_whitespace=True, fix_sentence_endings=False, break_long_words=True, drop_whitespace=True, break_on_hyphens=True, tabsize=8, *, max_lines=None, placeholder=" [...]"): self.width = width; self.i = initial_indent; self.s = subsequent_indent; self.b = break_long_words; self.h = break_on_hyphens; self.m = max_lines; self.p = placeholder
    def wrap(self, text):
        if self.width <= 0: raise ValueError(f"invalid width {self.width!r} (must be > 0)")
        text = _re.sub(r"[\t\n\v\f\r ]", " ", text.expandtabs())
        chunks = [c for c in _re.split(r"(\s+|[^\s\w]*\w+[^0-9\W]-(?=\w+[^0-9\W]))" if self.h else r"(\s+)", text) if c]; lines = []; chunks.reverse()
        while chunks:
            ind = self.s if lines else self.i; w = self.width - len(ind); cur = []; n = 0
            if not chunks[-1].strip() and lines: chunks.pop()
            while chunks and n + len(chunks[-1]) <= w: c = chunks.pop(); cur.append(c); n += len(c)
            if chunks and len(chunks[-1]) > w:
                if self.b: space = max(1, w - n); cur.append(chunks[-1][:space]); chunks[-1] = chunks[-1][space:]
                elif not cur: cur.append(chunks.pop())
            if cur and not cur[-1].strip(): cur.pop()
            if cur:
                if self.m is not None and len(lines) + 1 >= self.m and any(c.strip() for c in chunks):
                    while cur and (not cur[-1].strip() or len("".join(cur)) + len(self.p) > w): cur.pop()
                    lines.append(ind + "".join(cur) + (self.p if cur else self.p.lstrip())); break
                lines.append(ind + "".join(cur))
        return lines
    def fill(self, text): return "\n".join(self.wrap(text))
def wrap(text, width=70, **kw): return TextWrapper(width=width, **kw).wrap(text)
def fill(text, width=70, **kw): return TextWrapper(width=width, **kw).fill(text)
def shorten(text, width, **kw): return TextWrapper(width=width, max_lines=1, **kw).fill(" ".join(text.strip().split()))
`;xe.shlex=String.raw`
import re as _re
def split(s, comments=False, posix=True):
    out = []; cur = None; i = 0; n = len(s)
    while i < n:
        c = s[i]
        if c.isspace():
            if cur is not None: out.append(cur); cur = None
        elif comments and c == "#" and cur is None:
            while i < n and s[i] != "\n": i += 1
        elif c == "\\":
            i += 1
            if i >= n: raise ValueError("No escaped character")
            cur = (cur or "") + s[i]
        elif c in "'\"":
            q = c; i += 1; cur = cur or ""
            while i < n and s[i] != q:
                if q == '"' and s[i] == "\\" and i + 1 < n and s[i + 1] in '"\\': i += 1
                cur += s[i]; i += 1
            if i >= n: raise ValueError("No closing quotation")
        else: cur = (cur or "") + c
        i += 1
    if cur is not None: out.append(cur)
    return out
def quote(s):
    if not s: return "''"
    if _re.search(r"[^\w@%+=:,./-]", s, _re.ASCII) is None: return s
    return "'" + s.replace("'", "'\"'\"'") + "'"
def join(split_command): return " ".join(quote(a) for a in split_command)
`;xe.subprocess=String.raw`
from _subprocess import run as _run
from _tools import trail as _trail
import io as _io
PIPE = -1; STDOUT = -2; DEVNULL = -3
class SubprocessError(Exception): pass
class CalledProcessError(SubprocessError):
    def __init__(self, returncode, cmd, output=None, stderr=None): self.returncode = returncode; self.cmd = cmd; self.output = output; self.stderr = stderr
    def __str__(self): return f"Command '{self.cmd}' returned non-zero exit status {self.returncode}."
    @property
    def stdout(self): return self.output
class TimeoutExpired(SubprocessError):
    def __init__(self, cmd, timeout, output=None, stderr=None): self.cmd = cmd; self.timeout = timeout; self.output = output; self.stderr = stderr
    def __str__(self): return f"Command '{self.cmd}' timed out after {self.timeout} seconds"
class CompletedProcess:
    def __init__(self, args, returncode, stdout=None, stderr=None): self.args = args; self.returncode = returncode; self.stdout = stdout; self.stderr = stderr
    def __repr__(self): return "CompletedProcess(" + ", ".join([f"args={self.args!r}", f"returncode={self.returncode!r}"] + ([f"stdout={self.stdout!r}"] if self.stdout is not None else []) + ([f"stderr={self.stderr!r}"] if self.stderr is not None else [])) + ")"
    def check_returncode(self):
        if self.returncode: raise CalledProcessError(self.returncode, self.args, self.stdout, self.stderr)
_CHILD = [("subprocess.py", 1026, "__init__", "self._execute_child(args, executable, preexec_fn, close_fds,"), ("subprocess.py", 1955, "_execute_child", "raise child_exception_type(errno_num, err_msg, err_filename)")]
class _Pipe:
    def __init__(self): self.data = b""
    def write(self, s): self.data += s.encode() if isinstance(s, str) else s; return len(s)
    def close(self): pass
    def flush(self): pass
class Popen:
    def __init__(self, args, bufsize=-1, executable=None, stdin=None, stdout=None, stderr=None, preexec_fn=None, close_fds=True, shell=False, cwd=None, env=None, universal_newlines=None, startupinfo=None, creationflags=0, restore_signals=True, start_new_session=False, pass_fds=(), *, encoding=None, errors=None, text=None, user=None, group=None, process_group=None):
        self.args = args; self._o = (stdin, stdout, stderr, shell, cwd, env); self._t = bool(text or universal_newlines or encoding); self.returncode = None; self.pid = 4242; self._done = None; self.stdin = _Pipe() if stdin == PIPE else None
        if stdin != PIPE: self._go(None)
    def _go(self, data):
        import sys
        if self._done is not None: return
        stdin, stdout, stderr, shell, cwd, env = self._o
        if data is None and stdin not in (None, PIPE, DEVNULL) and hasattr(stdin, "read"): data = stdin.read()
        if isinstance(data, str): data = data.encode()
        code, out, err = _run(self.args, shell, data if data is not None else b"" if stdin == DEVNULL else None, cwd, env)
        if code is None:
            no, m = {"EACCES": (13, "Permission denied"), "ENOTDIR": (20, "Not a directory")}.get(out, (2, "No such file or directory"))
            raise _trail(OSError(no, m, str(cwd) if out == "cwd" else self.args if isinstance(self.args, str) else str(self.args[0])), _CHILD)
        if stderr == STDOUT: out += err; err = b""
        def send(b, where, dflt):
            if where is None: dflt.write(b.decode("utf-8", "replace")); return None
            if where in (DEVNULL, STDOUT): return None
            if where == PIPE: return b.decode() if self._t else b
            where.write(b if "b" in getattr(where, "mode", "") else b.decode()); return None
        self._done = (send(out, stdout, sys.stdout), send(err, stderr, sys.stderr)); self._code = code; E = _io.StringIO if self._t else _io.BytesIO
        self.stdout, self.stderr = (E(x) if x is not None else None for x in self._done)
    def communicate(self, input=None, timeout=None): self._go(input if input is not None else self.stdin.data if self.stdin else None); self.returncode = self._code; return self._done
    def wait(self, timeout=None): self.communicate(); return self._code
    poll = wait
    def kill(self): pass
    terminate = kill
    def __enter__(self): return self
    def __exit__(self, *a): self.wait()
    def __repr__(self): return f"<Popen: returncode: {self.returncode} args: {self.args!r}>"
def run(*popenargs, input=None, capture_output=False, timeout=None, check=False, **kwargs):
    if input is not None:
        if kwargs.get("stdin") is not None: raise ValueError("stdin and input arguments may not both be used.")
        kwargs["stdin"] = PIPE
    if capture_output:
        if kwargs.get("stdout") is not None or kwargs.get("stderr") is not None: raise ValueError("stdout and stderr arguments may not be used with capture_output.")
        kwargs["stdout"] = PIPE; kwargs["stderr"] = PIPE
    try: p = Popen(*popenargs, **kwargs); out, err = p.communicate(input)
    except OSError as e: raise _trail(e, [("subprocess.py", 548, "run", "with Popen(*popenargs, **kwargs) as process:", "Popen(*popenargs, **kwargs)")] + _CHILD)
    if check and p.returncode: raise _trail(CalledProcessError(p.returncode, p.args, out, err), [("subprocess.py", 571, "run", "raise CalledProcessError(retcode, process.args,")])
    return CompletedProcess(p.args, p.returncode, out, err)
def call(*a, timeout=None, **k): return run(*a, **k).returncode
def check_call(*a, **k): return run(*a, check=True, **k).returncode
def check_output(*a, timeout=None, **k): return run(*a, stdout=PIPE, check=True, **k).stdout
def getstatusoutput(cmd, **k): r = run(cmd, shell=True, text=True, stdout=PIPE, stderr=STDOUT); o = r.stdout; return r.returncode, o[:-1] if o.endswith("\n") else o
def getoutput(cmd, **k): return getstatusoutput(cmd)[1]
`;xe.shutil=String.raw`
from _shutil import copyfile as _cp, rmtree as _rm, tree as _tree, usage as _us
import os as _os
from collections import namedtuple as _nt
class Error(OSError): pass
class SameFileError(Error): pass
_du = _nt("usage", "total used free", module="shutil")
def _same(a, b):
    d = _os.path.join(b, _os.path.basename(a)) if _os.path.isdir(b) else b
    if _os.path.exists(a) and _os.path.exists(d) and _os.path.samefile(a, d): raise SameFileError(f"{_os.fspath(a)!r} and {_os.fspath(d)!r} are the same file")
def copyfile(src, dst, *, follow_symlinks=True): _same(src, dst); _cp(src, dst, 0); return dst
def copy(src, dst, *, follow_symlinks=True): _same(src, dst); return _cp(src, dst, 1)
def copy2(src, dst, *, follow_symlinks=True): _same(src, dst); return _cp(src, dst, 2)
def copytree(src, dst, symlinks=False, ignore=None, copy_function=copy2, ignore_dangling_symlinks=False, dirs_exist_ok=False): return _tree(src, dst)
def rmtree(path, ignore_errors=False, onerror=None, *, onexc=None, dir_fd=None):
    try: _rm(path)
    except OSError:
        if not ignore_errors: raise
def move(src, dst, copy_function=copy2):
    d = dst
    if _os.path.isdir(dst):
        d = _os.path.join(dst, _os.path.basename(str(src).rstrip("/")))
        if _os.path.exists(d): raise Error(f"Destination path {d!r} already exists")
    _os.rename(src, d); return d
def which(cmd, mode=1, path=None):
    if _os.path.dirname(cmd): return cmd if _os.path.isfile(cmd) and _os.access(cmd, mode) else None
    for d in (path or _os.environ.get("PATH", _os.defpath)).split(":"):
        p = _os.path.join(d, cmd)
        if _os.path.isfile(p) and _os.access(p, mode): return p
def disk_usage(path): _os.stat(path); return _du(*_us(path))
def get_terminal_size(fallback=(80, 24)):
    try: return _os.get_terminal_size()
    except OSError: return _nt("terminal_size", "columns lines", module="os")(*fallback)
`;xe.tempfile=String.raw`
import os as _os, random as _random, shutil as _shutil
def gettempdir(): return _os.environ.get("TMPDIR", "/tmp")
def _name(suffix, prefix, dir): return _os.path.join(dir or gettempdir(), (prefix if prefix is not None else "tmp") + "".join(_random.SystemRandom().choices("abcdefghijklmnopqrstuvwxyz0123456789_", k=8)) + (suffix or ""))
def mkdtemp(suffix=None, prefix=None, dir=None): p = _name(suffix, prefix, dir); _os.mkdir(p, 0o700); return p
def mkstemp(suffix=None, prefix=None, dir=None, text=False): p = _name(suffix, prefix, dir); open(p, "x").close(); _os.chmod(p, 0o600); return 9, p
class _T:
    def __init__(self, f, name, delete): self.file = f; self.name = name; self.delete = delete
    def __getattr__(self, n): return getattr(self.file, n)
    def __iter__(self): return iter(self.file)
    def close(self):
        self.file.close()
        if self.delete and _os.path.exists(self.name): _os.unlink(self.name)
    def __enter__(self): return self
    def __exit__(self, *a): self.close()
def NamedTemporaryFile(mode="w+b", buffering=-1, encoding=None, newline=None, suffix=None, prefix=None, dir=None, delete=True, *, errors=None, delete_on_close=True): fd, p = mkstemp(suffix, prefix, dir); return _T(open(p, mode, encoding=encoding, newline=newline), p, delete)
def TemporaryFile(mode="w+b", **k): return NamedTemporaryFile(mode, **k)
class TemporaryDirectory:
    def __init__(self, suffix=None, prefix=None, dir=None, ignore_cleanup_errors=False, *, delete=True): self.name = mkdtemp(suffix, prefix, dir)
    def cleanup(self): _shutil.rmtree(self.name, ignore_errors=True)
    def __enter__(self): return self.name
    def __exit__(self, *a): self.cleanup()
    def __repr__(self): return f"<TemporaryDirectory {self.name!r}>"
`;xe.threading=String.raw`
import _thread
Lock = _thread.Lock; RLock = _thread.RLock; get_ident = _thread.get_ident
_n = 0; _active = {}
class Thread:
    def __init__(self, group=None, target=None, name=None, args=(), kwargs=None, *, daemon=None):
        global _n
        self._target = target; self._args = args; self._kwargs = kwargs or {}; self._h = None; self.daemon = bool(daemon); self.ident = None
        if name is None: _n += 1; name = f"Thread-{_n}" + (f" ({target.__name__})" if hasattr(target, "__name__") else "")
        self.name = name
    def run(self):
        if self._target: self._target(*self._args, **self._kwargs)
    def start(self):
        if self._h is not None: raise RuntimeError("threads can only be started once")
        _active[self.name] = self; self.ident = 139872000 + len(_active); self._h = _thread.start(self.run, self.name, self.daemon)
    def join(self, timeout=None):
        if self._h is None: raise RuntimeError("cannot join thread before it is started")
        _thread.wait(lambda: self._h.done, timeout)
    def is_alive(self): return self._h is not None and not self._h.done
    def __repr__(self): return f"<{self.__class__.__name__}({self.name}, {'initial' if self._h is None else 'stopped' if self._h.done else 'started'}{' daemon' if self.daemon else ''})>"
class _Main(Thread):
    def __init__(self): self.name = "MainThread"; self.daemon = False; self.ident = 139700000000000; self._h = None
    def is_alive(self): return True
_main = _Main()
def main_thread(): return _main
def current_thread(): return _active.get(_thread.current(), _main)
def active_count(): return _thread.alive()
def enumerate(): return [_main] + [t for t in _active.values() if t.is_alive()]
class Event:
    def __init__(self): self._f = False
    def is_set(self): return self._f
    def set(self): self._f = True
    def clear(self): self._f = False
    def wait(self, timeout=None): _thread.wait(lambda: self._f, timeout); return self._f
class Semaphore:
    def __init__(self, value=1): self._v = value
    def acquire(self, blocking=True, timeout=None):
        if self._v <= 0:
            if not blocking: return False
            _thread.wait(lambda: self._v > 0, timeout)
            if self._v <= 0: return False
        self._v -= 1; return True
    def release(self, n=1): self._v += n
    def __enter__(self): self.acquire(); return True
    def __exit__(self, *a): self.release()
BoundedSemaphore = Semaphore
class Timer(Thread):
    def __init__(self, interval, function, args=None, kwargs=None): super().__init__(target=function, args=args or (), kwargs=kwargs); self.interval = interval; self.finished = Event()
    def cancel(self): self.finished.set()
    def run(self):
        self.finished.wait(self.interval)
        if not self.finished.is_set(): super().run()
class local: pass
`;xe.queue=String.raw`
import _thread, heapq as _h
class Empty(Exception): pass
class Full(Exception): pass
class Queue:
    def __init__(self, maxsize=0): self.maxsize = maxsize; self._q = []; self._t = 0
    def qsize(self): return len(self._q)
    def empty(self): return not self._q
    def full(self): return 0 < self.maxsize <= len(self._q)
    def _put(self, x): self._q.append(x)
    def _get(self): return self._q.pop(0)
    def put(self, item, block=True, timeout=None):
        if self.full():
            if block: _thread.wait(lambda: not self.full(), timeout)
            if self.full(): raise Full
        self._put(item); self._t += 1
    def get(self, block=True, timeout=None):
        while not self._q:
            if block: _thread.wait(lambda: bool(self._q), timeout)
            if not self._q and (not block or timeout is not None): raise Empty
        return self._get()
    def put_nowait(self, x): self.put(x, False)
    def get_nowait(self): return self.get(False)
    def task_done(self):
        if self._t <= 0: raise ValueError("task_done() called too many times")
        self._t -= 1
    def join(self): _thread.wait(lambda: self._t == 0)
class LifoQueue(Queue):
    def _get(self): return self._q.pop()
class PriorityQueue(Queue):
    def _put(self, x): _h.heappush(self._q, x)
    def _get(self): return _h.heappop(self._q)
`;xe.concurrent=`__path__ = []
`;xe["concurrent.futures"]=String.raw`
import threading as _t, queue as _q, _thread
class Future:
    def __init__(self): self._d = False; self._r = None; self._e = None; self._cb = []
    def _set(self, r, e):
        self._r = r; self._e = e; self._d = True
        for cb in self._cb: cb(self)
    def done(self): return self._d
    def result(self, timeout=None):
        _thread.wait(lambda: self._d, timeout)
        if not self._d: raise TimeoutError()
        if self._e is not None: raise self._e
        return self._r
    def exception(self, timeout=None): _thread.wait(lambda: self._d, timeout); return self._e
    def cancel(self): return False
    def add_done_callback(self, f): f(self) if self._d else self._cb.append(f)
class ThreadPoolExecutor:
    def __init__(self, max_workers=None, thread_name_prefix="", initializer=None, initargs=()):
        if max_workers is None: max_workers = 8
        if max_workers <= 0: raise ValueError("max_workers must be greater than 0")
        self._max = max_workers; self._work = _q.Queue(); self._threads = []; self._stop = False
    def _worker(self):
        while True:
            job = self._work.get()
            if job is None: return
            f, fn, a, k = job
            try: r = fn(*a, **k)
            except BaseException as e: f._set(None, e)
            else: f._set(r, None)
    def submit(self, fn, /, *args, **kwargs):
        if self._stop: raise RuntimeError("cannot schedule new futures after shutdown")
        f = Future(); self._work.put((f, fn, args, kwargs))
        if len(self._threads) < self._max: t = _t.Thread(target=self._worker, name=f"ThreadPoolExecutor-0_{len(self._threads)}", daemon=True); self._threads.append(t); t.start()
        return f
    def map(self, fn, *iterables, timeout=None, chunksize=1):
        fs = [self.submit(fn, *a) for a in zip(*iterables)]
        def it():
            for f in fs: yield f.result()
        return it()
    def shutdown(self, wait=True, *, cancel_futures=False):
        self._stop = True
        for _ in self._threads: self._work.put(None)
        if wait:
            for t in self._threads: t.join()
    def __enter__(self): return self
    def __exit__(self, *a): self.shutdown()
def as_completed(fs, timeout=None):
    todo = list(fs)
    while todo:
        _thread.wait(lambda: any(f.done() for f in todo))
        for f in [f for f in todo if f.done()]: todo.remove(f); yield f
`;xe.gzip=String.raw`
from _gzip import compress as _c, decompress as _d
import io as _io, builtins as _b
class BadGzipFile(OSError): pass
def compress(data, compresslevel=9, *, mtime=None): return _c(data)
def decompress(data):
    r = _d(data)
    if r is None: raise BadGzipFile(f"Not a gzipped file ({bytes(data[:2])!r})")
    return r
class _W:
    def __init__(self, name, enc): self.n = name; self.e = enc; self.b = b""
    def write(self, x): self.b += x.encode(self.e or "utf-8") if isinstance(x, str) else x; return len(x)
    def close(self):
        with _b.open(self.n, "wb") as f: f.write(compress(self.b))
    def __enter__(self): return self
    def __exit__(self, *a): self.close()
def open(filename, mode="rb", compresslevel=9, encoding=None, errors=None, newline=None):
    if "r" not in mode: return _W(filename, encoding)
    with _b.open(filename, "rb") as f: data = decompress(f.read())
    return _io.StringIO(data.decode(encoding or "utf-8", errors or "strict")) if "t" in mode else _io.BytesIO(data)
`;xe.timeit=String.raw`
import time
default_timer = time.perf_counter
def timeit(stmt="pass", setup="pass", timer=None, number=1000000, globals=None):
    g = dict(globals or {})
    if callable(setup): setup()
    else: exec(setup, g)
    c = None if callable(stmt) else compile(stmt, "<timeit-src>", "exec"); t = default_timer()
    for _ in range(number): stmt() if c is None else exec(c, g)
    return default_timer() - t
def repeat(stmt="pass", setup="pass", timer=None, repeat=5, number=1000000, globals=None): return [timeit(stmt, setup, timer, number, globals) for _ in range(repeat)]
`;xe.ast=String.raw`
"""The syntax tree of Python code"""
from _ast import literal as _lit, tree as _tree
_POS = ("lineno", "col_offset", "end_lineno", "end_col_offset")
class AST:
    _fields = (); _attributes = ()
    def __init__(self, *args, **kwargs):
        if len(args) > len(self._fields): raise TypeError(f"{type(self).__name__} constructor takes at most {len(self._fields)} positional argument{'' if len(self._fields) == 1 else 's'}")
        for k, v in zip(self._fields, args): setattr(self, k, v)
        for k, v in kwargs.items(): setattr(self, k, v)
class mod(AST): pass
class stmt(AST): _attributes = _POS
class expr(AST): _attributes = _POS
class expr_context(AST): pass
class boolop(AST): pass
class operator(AST): pass
class unaryop(AST): pass
class cmpop(AST): pass
class excepthandler(AST): _attributes = _POS
def _make(base, table):
    for line in table.split(";"):
        name, _, fields = line.strip().partition(" "); globals()[name] = type(name, (base,), {"_fields": tuple(fields.split()), "__module__": "ast"})
_make(mod, "Module body type_ignores;Expression body")
_make(stmt, "FunctionDef name args body decorator_list returns type_comment type_params;ClassDef name bases keywords body decorator_list type_params;Return value;Delete targets;Assign targets value type_comment;AugAssign target op value;AnnAssign target annotation value simple;For target iter body orelse type_comment;While test body orelse;If test body orelse;With items body type_comment;Raise exc cause;Try body handlers orelse finalbody;Assert test msg;Import names;ImportFrom module names level;Global names;Nonlocal names;Expr value;Pass;Break;Continue")
_make(expr, "BoolOp op values;NamedExpr target value;BinOp left op right;UnaryOp op operand;Lambda args body;IfExp test body orelse;Dict keys values;Set elts;ListComp elt generators;SetComp elt generators;DictComp key value generators;GeneratorExp elt generators;Yield value;YieldFrom value;Compare left ops comparators;Call func args keywords;FormattedValue value conversion format_spec;JoinedStr values;Constant value kind;Attribute value attr ctx;Subscript value slice ctx;Starred value ctx;Name id ctx;List elts ctx;Tuple elts ctx;Slice lower upper step")
_make(expr_context, "Load;Store;Del"); _make(boolop, "And;Or"); _make(operator, "Add;Sub;Mult;MatMult;Div;Mod;Pow;LShift;RShift;BitOr;BitXor;BitAnd;FloorDiv"); _make(unaryop, "Invert;Not;UAdd;USub"); _make(cmpop, "Eq;NotEq;Lt;LtE;Gt;GtE;Is;IsNot;In;NotIn")
_make(excepthandler, "ExceptHandler type name body")
class arg(AST): _fields = ("arg", "annotation", "type_comment"); _attributes = _POS; type_comment = None
class arguments(AST): _fields = ("posonlyargs", "args", "vararg", "kwonlyargs", "kw_defaults", "kwarg", "defaults")
class keyword(AST): _fields = ("arg", "value"); _attributes = _POS
class alias(AST): _fields = ("name", "asname"); _attributes = _POS
class withitem(AST): _fields = ("context_expr", "optional_vars")
class comprehension(AST): _fields = ("target", "iter", "ifs", "is_async")
def _build(x):
    if type(x) is list: return [_build(y) for y in x]
    if type(x) is not tuple: return x
    kind, F, *at = x; n = globals()[kind].__new__(globals()[kind]); values = [_build(y) for y in F[1::2]]
    for k, v in zip(F[::2], values): setattr(n, k, v)
    if kind == "Constant" and n.kind == "Ellipsis": n.value = ...; n.kind = None
    if n._attributes and at[0] is not None:
        for k, v in zip(_POS, at): setattr(n, k, v)
    return n
def parse(source, filename="<unknown>", mode="exec", *, type_comments=False, feature_version=None):
    if isinstance(source, bytes): source = source.decode()
    if not isinstance(source, str): raise TypeError("compile() arg 1 must be a string, bytes or AST object")
    if mode not in ("exec", "eval"): raise ValueError("compile() mode must be 'exec', 'eval' or 'single'")
    return _build(_tree(source, filename, mode))
def literal_eval(s):
    if isinstance(s, str): return _lit(s.lstrip(" \t"))
    if isinstance(s, Expression): s = s.body
    if isinstance(s, Constant): return s.value
    if isinstance(s, Tuple): return tuple(literal_eval(x) for x in s.elts)
    if isinstance(s, List): return [literal_eval(x) for x in s.elts]
    if isinstance(s, Set): return {literal_eval(x) for x in s.elts}
    if isinstance(s, Dict): return {literal_eval(k): literal_eval(v) for k, v in zip(s.keys, s.values)}
    if isinstance(s, UnaryOp) and isinstance(s.op, (UAdd, USub)) and isinstance(s.operand, Constant): return +s.operand.value if isinstance(s.op, UAdd) else -s.operand.value
    raise ValueError("malformed node or string" + (f" on line {s.lineno}" if getattr(s, "lineno", None) else "") + f": {s!r}")
def iter_fields(node):
    for f in node._fields:
        try: yield f, getattr(node, f)
        except AttributeError: pass
def iter_child_nodes(node):
    for name, v in iter_fields(node):
        if isinstance(v, AST): yield v
        elif isinstance(v, list):
            for x in v:
                if isinstance(x, AST): yield x
def walk(node):
    todo = [node]
    while todo: n = todo.pop(0); todo.extend(iter_child_nodes(n)); yield n
def get_docstring(node, clean=True):
    if not isinstance(node, (FunctionDef, ClassDef, Module)): raise TypeError(f"{type(node).__name__!r} can't have docstrings")
    if not (node.body and isinstance(node.body[0], Expr) and isinstance(node.body[0].value, Constant) and isinstance(node.body[0].value.value, str)): return None
    import inspect
    text = node.body[0].value.value; return inspect.cleandoc(text) if clean and hasattr(inspect, "cleandoc") else text
def get_source_segment(source, node, *, padded=False):
    L = source.splitlines(keepends=True)[node.lineno - 1:node.end_lineno]; L[-1] = L[-1][:node.end_col_offset]; L[0] = L[0][node.col_offset:]; return "".join(L)
def dump(node, annotate_fields=True, include_attributes=False, *, indent=None):
    if not isinstance(node, AST): raise TypeError(f"expected AST, got {type(node).__name__!r}")
    if isinstance(indent, int): indent = " " * indent
    def go(n, lv):
        pre, sep = ("\n" + indent * (lv + 1), ",\n" + indent * (lv + 1)) if indent is not None else ("", ", ")
        if isinstance(n, AST):
            A = []; simple = True; named = annotate_fields
            for f, v in iter_fields(n):
                if v is None and f in ("kind", "type_comment", "returns", "annotation", "vararg", "kwarg", "asname", "value", "cause", "exc", "msg", "name", "type", "optional_vars", "format_spec", "lower", "upper", "step", "module") and not (f == "value" and isinstance(n, Constant)): named = True; continue
                t, s = go(v, lv + 1); simple = simple and s; A.append(f"{f}={t}" if named else t)
            if include_attributes:
                for f in n._attributes:
                    if hasattr(n, f): t, s = go(getattr(n, f), lv + 1); simple = simple and s; A.append(f"{f}={t}")
            if simple and len(A) <= 3: return f"{type(n).__name__}({', '.join(A)})", not A
            return f"{type(n).__name__}({pre}{sep.join(A)})", False
        if isinstance(n, list): return ("[]", True) if not n else (f"[{pre}{sep.join(go(x, lv + 1)[0] for x in n)}]", False)
        return repr(n), True
    return go(node, 0)[0]
class NodeVisitor:
    def visit(self, node): return getattr(self, "visit_" + type(node).__name__, self.generic_visit)(node)
    def generic_visit(self, node):
        for n in iter_child_nodes(node): self.visit(n)
`;xe.pprint=String.raw`
def _key(kv):
    k = kv[0]; return ("", k) if isinstance(k, (int, float)) else (str(type(k)), k) if isinstance(k, str) else (str(type(k)), repr(k))
def _one(o, sd):
    if type(o) is dict: return "{" + ", ".join(f"{_one(k, sd)}: {_one(v, sd)}" for k, v in (sorted(o.items(), key=_key) if sd else o.items())) + "}"
    if type(o) is list: return "[" + ", ".join(_one(x, sd) for x in o) + "]"
    if type(o) is tuple: return "(" + ", ".join(_one(x, sd) for x in o) + (",)" if len(o) == 1 else ")")
    if type(o) is set and o: return "{" + ", ".join(repr(x) for x in sorted(o, key=lambda x: _key((x, 0)))) + "}"
    return repr(o)
def _f(o, ind, width, sd, col, tail):
    s = _one(o, sd)
    if len(s) <= width - col - tail or type(o) not in (dict, list, tuple, set) or not o: return s
    pad = " " * (ind - 1); c = col + ind
    if type(o) is dict:
        items = sorted(o.items(), key=_key) if sd else list(o.items()); L = []
        for i, (k, v) in enumerate(items): r = _one(k, sd); L.append(f"{r}: " + _f(v, ind, width, sd, c + len(r) + 2, 1 if i < len(items) - 1 else tail + 1))
        return "{" + pad + (",\n" + " " * c).join(L) + "}"
    a, b = ("[", "]") if type(o) is list else ("(", ")") if type(o) is tuple else ("{", "}"); seq = sorted(o, key=lambda x: _key((x, 0))) if type(o) is set else o
    return a + pad + (",\n" + " " * c).join(_f(x, ind, width, sd, c, 1 if i < len(seq) - 1 else tail + 1) for i, x in enumerate(seq)) + b
def pformat(object, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False): return _f(object, indent, width, sort_dicts, 0, 0)
def pprint(object, stream=None, indent=1, width=80, depth=None, *, compact=False, sort_dicts=True, underscore_numbers=False): print(pformat(object, indent, width, sort_dicts=sort_dicts), file=stream)
def pp(object, *a, sort_dicts=False, **k): pprint(object, *a, sort_dicts=sort_dicts, **k)
class PrettyPrinter:
    def __init__(self, indent=1, width=80, depth=None, stream=None, *, compact=False, sort_dicts=True, underscore_numbers=False): self.a = (indent, width); self.s = sort_dicts; self.f = stream
    def pprint(self, o): pprint(o, self.f, *self.a, sort_dicts=self.s)
    def pformat(self, o): return pformat(o, *self.a, sort_dicts=self.s)
`;xe.html=String.raw`
import re as _re
def escape(s, quote=True):
    s = s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return s.replace('"', "&quot;").replace("'", "&#x27;") if quote else s
_N = {"amp": "&", "lt": "<", "gt": ">", "quot": '"', "apos": "'", "nbsp": "\xa0", "copy": "\xa9", "euro": "\u20ac"}
def _u(m):
    t = m[1].rstrip(";")
    if t[0] != "#": return _N.get(t, m[0])
    return chr(int(t[2:], 16) if t[1] in "xX" else int(t[1:]))
def unescape(s): return _re.sub(r"&(#[0-9]+;?|#[xX][0-9a-fA-F]+;?|\w+;)", _u, s)
`;xe.this=`print("This is a list of short rules by Tim Peters, called The Zen of Python.\\nThe real one has 19 lines. Two of them:\\n\\nReadability counts.\\nErrors should never pass silently.")
`;xe.uuid=String.raw`
import os as _os, hashlib as _h, builtins as _b
class UUID:
    def __init__(self, hex=None, bytes=None, int=None, version=None):
        if hex is not None:
            h = hex.replace("urn:", "").replace("uuid:", "").strip("{}").replace("-", "")
            if len(h) != 32: raise ValueError("badly formed hexadecimal UUID string")
            int = _b.int(h, 16)
        elif bytes is not None: int = _b.int.from_bytes(bytes, "big")
        if version is not None: int &= ~(0xc000 << 48); int |= 0x8000 << 48; int &= ~(0xf000 << 64); int |= version << 76
        self.int = int
    @property
    def hex(self): return "%032x" % self.int
    @property
    def bytes(self): return self.int.to_bytes(16, "big")
    @property
    def version(self): return (self.int >> 76) & 0xf
    def __str__(self): h = self.hex; return f"{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}"
    def __repr__(self): return f"UUID({str(self)!r})"
    def __eq__(self, o): return isinstance(o, UUID) and self.int == o.int
    def __hash__(self): return hash(self.int)
def uuid4(): return UUID(bytes=_os.urandom(16), version=4)
def uuid1(node=None, clock_seq=None): return UUID(bytes=_os.urandom(16), version=1)
def uuid5(ns, name): return UUID(bytes=_h.sha1(ns.bytes + name.encode()).digest()[:16], version=5)
NAMESPACE_DNS = UUID("6ba7b810-9dad-11d1-80b4-00c04fd430c8"); NAMESPACE_URL = UUID("6ba7b811-9dad-11d1-80b4-00c04fd430c8")
`;xe.antigravity=`print("The real Python opens a comic in your browser now. Here you stay on the ground.")
`;xe.__hello__=`def main(): print("Hello world!")
if __name__ == "__main__": main()
`;var wo=xe;var Ke={};Ke.argparse=String.raw`
import sys as _sys, os as _os, re as _re, textwrap as _tw, shutil as _sh
SUPPRESS = "==SUPPRESS=="; OPTIONAL = "?"; ZERO_OR_MORE = "*"; ONE_OR_MORE = "+"; REMAINDER = "..."; PARSER = "A..."
class ArgumentError(Exception):
    def __init__(self, argument, message): self.argument_name = argument._name() if argument is not None else None; self.message = message
    def __str__(self): return self.message if self.argument_name is None else f"argument {self.argument_name}: {self.message}"
class ArgumentTypeError(Exception): pass
class Namespace:
    def __init__(self, **kw):
        for k, v in kw.items(): setattr(self, k, v)
    def __eq__(self, o): return isinstance(o, Namespace) and vars(self) == vars(o)
    def __contains__(self, k): return k in self.__dict__
    def __repr__(self): return "Namespace(" + ", ".join(f"{k}={v!r}" if k.isidentifier() else f"**{{{k!r}: {v!r}}}" for k, v in self.__dict__.items()) + ")"
class HelpFormatter:
    def __init__(self, prog, indent_increment=2, max_help_position=24, width=None): self.prog = prog; self.w = (width if width is not None else _sh.get_terminal_size().columns - 2); self.mp = min(max_help_position, max(self.w - 20, 4)); self.inc = indent_increment
    def _text(self, t, ind=0): return _tw.fill(" ".join(t.split()), max(self.w - ind, 11), initial_indent=" " * ind, subsequent_indent=" " * ind)
    def _desc(self, t): return self._text(t)
    def _lines(self, t, w): return _tw.wrap(" ".join(t.split()), w)
    def _help(self, a):
        p = {k: v for k, v in vars(a).items() if v is not SUPPRESS}; p["prog"] = self.prog
        for k in list(p):
            if hasattr(p[k], "__name__"): p[k] = p[k].__name__
        if p.get("choices") is not None: p["choices"] = ", ".join(map(str, p["choices"]))
        return self._htext(a) % p
    def _htext(self, a): return a.help
    def _meta(self, a, default): return a.metavar if a.metavar is not None else "{" + ",".join(map(str, a.choices)) + "}" if a.choices is not None else default
    def _args(self, a, default):
        m = self._meta(a, default); f = lambda i: m[i] if isinstance(m, tuple) else m; n = a.nargs
        if n is None: return f(0)
        if n == "?": return f"[{f(0)}]"
        if n == "*": return f"[{f(0)} ...]" if not isinstance(m, tuple) or len(m) == 1 else f"[{m[0]} [{m[1]} ...]]"
        if n == "+": return f"{f(0)} [{f(1) if isinstance(m, tuple) and len(m) > 1 else f(0)} ...]"
        if n == "...": return "..."
        if n == "A...": return f"{f(0)} ..."
        return " ".join(f(i) for i in range(n))
    def _part(self, a):
        if not a.option_strings: return self._args(a, a.dest)
        s = a.format_usage() if hasattr(a, "format_usage") else a.option_strings[0]
        if a.nargs != 0: s += " " + self._args(a, a.dest.upper())
        return s if a.required else f"[{s}]"
    def usage(self, usage, actions, groups, prefix="usage: "):
        if usage is not None: return prefix + usage % {"prog": self.prog} + "\n"
        acts = [a for a in actions if a.help is not SUPPRESS]; opts = [a for a in acts if a.option_strings]; pos = [a for a in acts if not a.option_strings]
        def parts(L):
            out = []; i = 0
            while i < len(L):
                g = next((g for g in groups if g._a and L[i:i + len(g._a)] == [x for x in g._a]), None)
                if g:
                    q = [self._part(x) for x in g._a]; q = [x[1:-1] if x.startswith("[") and x.endswith("]") and y.option_strings else x for x, y in zip(q, g._a)]
                    out.append(("(" if g.required else "[") + " | ".join(q) + (")" if g.required else "]")); i += len(g._a); continue
                out.append(self._part(L[i])); i += 1
            return out
        op, pp = parts(opts), parts(pos); s = " ".join([self.prog] + op + pp)
        if len(prefix) + len(s) > self.w:
            def lines(parts, indent, pre=None):
                L = []; line = []; n = len(pre) - 1 if pre is not None else len(indent) - 1
                for p in parts:
                    if n + 1 + len(p) > self.w and line: L.append(indent + " ".join(line)); line = []; n = len(indent) - 1
                    line.append(p); n += len(p) + 1
                if line: L.append(indent + " ".join(line))
                if pre is not None: L[0] = L[0][len(indent):]
                return L
            if len(prefix) + len(self.prog) <= 0.75 * self.w:
                ind = " " * (len(prefix) + len(self.prog) + 1)
                if op: L = lines([self.prog] + op, ind, prefix); L.extend(lines(pp, ind))
                elif pp: L = lines([self.prog] + pp, ind, prefix)
                else: L = [self.prog]
            else:
                ind = " " * len(prefix); L = lines(op + pp, ind)
                if len(L) > 1: L = lines(op, ind) + lines(pp, ind)
                L = [self.prog] + L
            s = "\n".join(L)
        return prefix + s + "\n"
    def _inv(self, a):
        if not a.option_strings: return self._meta(a, a.dest) if not isinstance(self._meta(a, a.dest), tuple) else " ".join(self._meta(a, a.dest))
        if a.nargs == 0: return ", ".join(a.option_strings)
        m = self._args(a, a.dest.upper()); return ", ".join(f"{o} {m}" for o in a.option_strings)
    def section(self, title, actions, desc, maxl):
        body = ""
        if desc: body += self._desc(desc).replace("\n", "\n  ").join(["  ", "\n"]) + "\n"
        for a in actions:
            if a.help is SUPPRESS: continue
            for a, ind in [(a, 2)] + [(c, 4) for c in getattr(a, "_help_choices", [])]:
                inv = self._inv(a); hp = min(maxl, self.mp); hw = max(self.w - hp, 11); aw = hp - ind - 2
                if not a.help: body += " " * ind + inv + "\n"; continue
                L = self._lines(self._help(a), hw) if a.help.strip() else [""]
                if len(inv) <= aw: body += " " * ind + inv.ljust(aw) + "  " + L[0] + "\n"; L = L[1:]
                else: body += " " * ind + inv + "\n"
                body += "".join(" " * hp + l + "\n" for l in L)
        return f"{title}:\n{body}" if body else ""
    def longest(self, sections): return max([len(self._inv(a)) + i + 2 for t, acts, d in sections for b in acts if b.help is not SUPPRESS for a, i in [(b, 2)] + [(c, 4) for c in getattr(b, "_help_choices", [])]], default=0)
class RawDescriptionHelpFormatter(HelpFormatter):
    def _desc(self, t): return t
class RawTextHelpFormatter(RawDescriptionHelpFormatter):
    def _lines(self, t, w): return t.splitlines()
class ArgumentDefaultsHelpFormatter(HelpFormatter):
    def _htext(self, a): return a.help + " (default: %(default)s)" if "%(default)" not in a.help and a.default is not SUPPRESS and (a.option_strings or a.nargs in ("?", "*")) else a.help
class MetavarTypeHelpFormatter(HelpFormatter): pass
class Action:
    def __init__(self, option_strings, dest, nargs=None, const=None, default=None, type=None, choices=None, required=False, help=None, metavar=None): self.option_strings = option_strings; self.dest = dest; self.nargs = nargs; self.const = const; self.default = default; self.type = type; self.choices = choices; self.required = required; self.help = help; self.metavar = metavar
    def _name(self): return "/".join(self.option_strings) or (self.metavar if self.metavar not in (None, SUPPRESS) and isinstance(self.metavar, str) else self.dest if self.dest not in (None, SUPPRESS) else "{" + ",".join(self.choices) + "}" if self.choices else None)
    def __repr__(self): return f"{self.__class__.__name__}(" + ", ".join(f"{k}={getattr(self, k)!r}" for k in ("option_strings", "dest", "nargs", "const", "default", "type", "choices", "required", "help", "metavar")) + ")"
    def __call__(self, parser, namespace, values, option_string=None): raise NotImplementedError(".__call__() not defined")
class _Store(Action):
    def __init__(self, **k):
        if k.get("nargs") == 0: raise ValueError("nargs for store actions must be != 0; if you have nothing to store, actions such as store true or store const may be more appropriate")
        super().__init__(**k)
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, v)
class _Const(Action):
    def __init__(self, option_strings, dest, const=None, default=None, required=False, help=None, metavar=None): super().__init__(option_strings, dest, nargs=0, const=const, default=default, required=required, help=help)
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, self.const)
class _True(_Const):
    def __init__(self, option_strings, dest, default=False, required=False, help=None): super().__init__(option_strings, dest, True, default, required, help)
class _False(_Const):
    def __init__(self, option_strings, dest, default=True, required=False, help=None): super().__init__(option_strings, dest, False, default, required, help)
class _Append(Action):
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, list(getattr(ns, self.dest, None) or []) + [v])
class _AppendConst(_Const):
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, list(getattr(ns, self.dest, None) or []) + [self.const])
class _Extend(Action):
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, list(getattr(ns, self.dest, None) or []) + list(v))
class _Count(Action):
    def __init__(self, option_strings, dest, default=None, required=False, help=None): super().__init__(option_strings, dest, nargs=0, default=default, required=required, help=help)
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, (getattr(ns, self.dest, None) or 0) + 1)
class _Help(Action):
    def __init__(self, option_strings, dest=SUPPRESS, default=SUPPRESS, help=None): super().__init__(option_strings, dest, nargs=0, default=default, help=help)
    def __call__(self, p, ns, v, o=None): p.print_help(); p.exit()
class _Version(Action):
    def __init__(self, option_strings, version=None, dest=SUPPRESS, default=SUPPRESS, help="show program's version number and exit"): super().__init__(option_strings, dest, nargs=0, default=default, help=help); self.version = version
    def __call__(self, p, ns, v, o=None): p._print_message(_tw.fill(self.version % {"prog": p.prog}, 200) + "\n", _sys.stdout); p.exit()
class BooleanOptionalAction(Action):
    def __init__(self, option_strings, dest, default=None, type=None, choices=None, required=False, help=None, metavar=None): super().__init__([y for x in option_strings for y in ([x, "--no-" + x[2:]] if x.startswith("--") else [x])], dest, nargs=0, default=default, required=required, help=help)
    def __call__(self, p, ns, v, o=None): setattr(ns, self.dest, not o.startswith("--no-"))
    def format_usage(self): return " | ".join(self.option_strings)
class _SubParsers(Action):
    def __init__(self, option_strings, prog, parser_class, dest=SUPPRESS, required=False, help=None, metavar=None): self._prog = prog; self._pc = parser_class; self._map = {}; self._help_choices = []; super().__init__(option_strings, dest, nargs=PARSER, choices=self._map, required=required, help=help, metavar=metavar)
    def add_parser(self, name, *, help=None, aliases=(), **kw):
        if kw.get("prog") is None: kw["prog"] = f"{self._prog} {name}"
        if help is not None: a = Action([], name + (f" ({', '.join(aliases)})" if aliases else ""), nargs=None, help=help); a.metavar = a.dest; self._help_choices.append(a)
        p = self._pc(**kw); self._map[name] = p
        for x in aliases: self._map[x] = p
        return p
    def __call__(self, parser, ns, values, o=None):
        name, *rest = values
        if self.dest is not SUPPRESS: setattr(ns, self.dest, name)
        if name not in self._map: raise ArgumentError(self, f"unknown parser {name!r} (choices: {', '.join(self._map)})")
        sub, extra = self._map[name].parse_known_args(rest, None)
        for k, v in vars(sub).items(): setattr(ns, k, v)
        if extra: setattr(ns, "_unrecognized_args", getattr(ns, "_unrecognized_args", []) + extra)
_ACT = {None: _Store, "store": _Store, "store_const": _Const, "store_true": _True, "store_false": _False, "append": _Append, "append_const": _AppendConst, "extend": _Extend, "count": _Count, "help": _Help, "version": _Version}
class _Group:
    def __init__(self, parser, title=None, description=None): self._p = parser; self.title = title; self.description = description; self._a = []
    def add_argument(self, *a, **k): x = self._p._make(a, k); self._a.append(x); self._p._actions.append(x); return x
    def add_mutually_exclusive_group(self, *, required=False): g = _Mutex(self._p, required, self); self._p._mutex.append(g); return g
class _Mutex(_Group):
    def __init__(self, parser, required, home): super().__init__(parser); self.required = required; self._home = home
    def add_argument(self, *a, **k):
        x = self._p._make(a, k)
        if x.required: raise ValueError("mutually exclusive arguments must be optional")
        self._a.append(x); self._p._actions.append(x); (self._home or (self._p._opt if x.option_strings else self._p._pos))._a.append(x); return x
class ArgumentParser:
    def __init__(self, prog=None, usage=None, description=None, epilog=None, parents=(), formatter_class=HelpFormatter, prefix_chars="-", fromfile_prefix_chars=None, argument_default=None, conflict_handler="error", add_help=True, allow_abbrev=True, exit_on_error=True):
        self.prog = prog if prog is not None else _os.path.basename(_sys.argv[0]); self.usage = usage; self.description = description; self.epilog = epilog; self.formatter_class = formatter_class; self.add_help = add_help; self.allow_abbrev = allow_abbrev; self.exit_on_error = exit_on_error
        self._actions = []; self._mutex = []; self._defaults = {}; self._sub = None; self._pos = _Group(self, "positional arguments"); self._opt = _Group(self, "options"); self._groups = [self._pos, self._opt]
        if add_help: self.add_argument("-h", "--help", action="help", default=SUPPRESS, help="show this help message and exit")
        for p in parents:
            for a in p._actions: self._actions.append(a); (self._opt if a.option_strings else self._pos)._a.append(a)
            self._defaults.update(p._defaults)
    def _make(self, args, kw):
        kw = dict(kw)
        if not args or len(args) == 1 and args[0][:1] != "-":
            if args and "dest" in kw: raise ValueError("dest supplied twice for positional argument")
            if "required" in kw: raise TypeError("'required' is an invalid argument for positionals")
            dest = args[0] if args else kw.pop("dest"); opts = []
            if kw.get("nargs") not in ("?", "*") and kw.get("action") not in ("store_true",): kw["required"] = True
        else:
            opts = list(args)
            for o in opts:
                if o[:1] != "-": raise ValueError(f"invalid option string {o!r}: must start with a character '-'")
            dest = kw.pop("dest", None)
            if dest is None:
                long = [o for o in opts if o.startswith("--") and len(o) > 2]; dest = (long or opts)[0].lstrip("-").replace("-", "_")
                if not dest: raise ValueError(f"dest= is required for options like {opts[0]!r}")
        act = kw.pop("action", None); cls = _ACT.get(act, act) if not isinstance(act, type) else act
        if isinstance(cls, str): raise ValueError(f"unknown action {act!r}")
        if cls is _Version or cls is _Help: kw.pop("required", None)
        elif "default" not in kw and dest in self._defaults: kw["default"] = self._defaults[dest]
        t = kw.get("type")
        if t is not None and not callable(t): raise ValueError(f"{t!r} is not callable")
        for x in self._actions:
            c = [o for o in opts if o in x.option_strings]
            if c: raise ArgumentError(Action(opts, dest), f"conflicting option string{'s' if len(c) > 1 else ''}: {', '.join(c)}")
        a = cls(option_strings=opts, dest=dest, **kw) if cls not in (_Version, _Help) else cls(option_strings=opts, **kw); return a
    def add_argument(self, *a, **k): x = self._make(a, k); self._actions.append(x); (self._opt if x.option_strings else self._pos)._a.append(x); return x
    def add_argument_group(self, title=None, description=None): g = _Group(self, title, description); self._groups.append(g); return g
    def add_mutually_exclusive_group(self, *, required=False): g = _Mutex(self, required, None); self._mutex.append(g); return g
    def add_subparsers(self, *, title=None, description=None, prog=None, dest=SUPPRESS, required=False, help=None, metavar=None, parser_class=None):
        if prog is None: prog = " ".join([self.prog] + [self._fmt()._part(a) for a in self._actions if not a.option_strings])
        a = _SubParsers([], prog, parser_class or type(self), dest, required, help, metavar); self._actions.append(a); self._sub = a
        if title or description: g = _Group(self, title or "subcommands", description); self._groups.append(g); g._a.append(a)
        else: self._pos._a.append(a)
        return a
    def set_defaults(self, **kw):
        self._defaults.update(kw)
        for a in self._actions:
            if a.dest in kw: a.default = kw[a.dest]
    def get_default(self, dest): return next((a.default for a in self._actions if a.dest == dest and a.default is not None), self._defaults.get(dest))
    def _fmt(self): return self.formatter_class(prog=self.prog)
    def _sorted(self): return self._actions
    def format_usage(self): return self._fmt().usage(self.usage, self._actions, self._mutex)
    def format_help(self):
        f = self._fmt(); parts = [self.format_usage()]; subst = lambda t: t % {"prog": self.prog} if "%(prog)" in t else t
        if self.description: parts.append(f._desc(subst(self.description)) + "\n")
        secs = [(g.title, g._a, g.description) for g in self._groups]; m = f.longest(secs)
        for t, a, d in secs:
            s = f.section(t, a, d, m)
            if s: parts.append(s)
        if self.epilog: parts.append(f._desc(subst(self.epilog)) + "\n")
        return "\n".join(parts)
    def print_help(self, file=None): self._print_message(self.format_help(), file or _sys.stdout)
    def print_usage(self, file=None): self._print_message(self.format_usage(), file or _sys.stdout)
    def _print_message(self, m, file=None): (file or _sys.stderr).write(m)
    def exit(self, status=0, message=None):
        if message: self._print_message(message, _sys.stderr)
        _sys.exit(status)
    def error(self, message): self.print_usage(_sys.stderr); self.exit(2, f"{self.prog}: error: {message}\n")
    def parse_args(self, args=None, namespace=None):
        ns, extra = self.parse_known_args(args, namespace)
        if extra: self.error("unrecognized arguments: " + " ".join(extra))
        return ns
    def parse_known_args(self, args=None, namespace=None):
        args = list(_sys.argv[1:] if args is None else args); ns = namespace if namespace is not None else Namespace()
        for a in self._actions:
            if a.dest is not SUPPRESS and a.default is not SUPPRESS and not hasattr(ns, a.dest): setattr(ns, a.dest, a.default)
        for k, v in self._defaults.items():
            if not hasattr(ns, k): setattr(ns, k, v)
        try: extra = self._parse(args, ns)
        except ArgumentError as e:
            if not self.exit_on_error: raise
            self.error(str(e))
        if hasattr(ns, "_unrecognized_args"): extra += ns._unrecognized_args; del ns._unrecognized_args
        return ns, extra
    def _value(self, a, s):
        if a.type is None: v = s
        else:
            try: v = a.type(s)
            except ArgumentTypeError as e: raise ArgumentError(a, str(e))
            except (TypeError, ValueError): raise ArgumentError(a, f"invalid {getattr(a.type, '__name__', repr(a.type))} value: {s!r}")
        return v
    def _choice(self, a, v):
        if a.choices is not None and v not in a.choices: raise ArgumentError(a, f"invalid choice: {v!r} (choose from {', '.join(map(str, a.choices))})")
    def _values(self, a, L):
        n = a.nargs
        if n not in (PARSER, REMAINDER): L = [x for i, x in enumerate(L) if not (x == "--" and i == L.index("--"))]
        if not L and n == "?":
            v = a.const if a.option_strings else a.default
            if isinstance(v, str): v = self._value(a, v); self._choice(a, v)
            return v
        if not L and n == "*" and not a.option_strings: return a.default if a.default is not None else L
        if n is None or n == "?": v = self._value(a, L[0]); self._choice(a, v); return v
        if n == REMAINDER: return [self._value(a, x) for x in L]
        if n == PARSER: v = [self._value(a, x) for x in L]; self._choice(a, v[0]); return v
        v = [self._value(a, x) for x in L]
        for x in v: self._choice(a, x)
        return v
    def _find(self, s, optmap):
        if not s or s[0] != "-": return None
        if s in optmap: return [optmap[s], s, None]
        if len(s) == 1: return None
        if "=" in s:
            o, v = s.split("=", 1)
            if o in optmap: return [optmap[o], o, v]
        if s.startswith("--"):
            o, _, v = s.partition("=")
            if self.allow_abbrev:
                m = [x for x in optmap if x.startswith(o)]
                if len(m) > 1: raise ArgumentError(None, f"ambiguous option: {s} could match {', '.join(m)}")
                if m: return [optmap[m[0]], m[0], v if "=" in s else None]
        elif s[:2] in optmap: return [optmap[s[:2]], s[:2], s[2:]]
        if _re.match(r"^-\d+$|^-\d*\.\d+$", s) and not any(_re.match(r"^-\d+$", x) for x in optmap): return None
        if " " in s: return None
        return [None, s, None]
    def _parse(self, args, ns):
        optmap = {o: a for a in self._actions for o in a.option_strings}; pos = [a for a in self._actions if not a.option_strings]; seen = set(); extras = []; kinds = []; found = {}; dd = False
        for i, s in enumerate(args):
            if dd: kinds.append("A"); continue
            if s == "--": kinds.append("-"); dd = True; continue
            f = self._find(s, optmap)
            if f is None: kinds.append("A")
            else: kinds.append("O"); found[i] = f
        kinds = "".join(kinds)
        def take(a, vals, opt=None):
            v = self._values(a, vals) if a.nargs != 0 else []
            seen.add(a)
            if v is not a.default or a.option_strings:
                for g in self._mutex:
                    if a in g._a:
                        for o in g._a:
                            if o is not a and o in seen and getattr(o, "_hit", True): raise ArgumentError(a, f"not allowed with argument {o._name()}")
            a(self, ns, v, opt)
        pat = {None: "(-*A-*)", "?": "(-*A?-*)", "*": "(-*[A-]*)", "+": "(-*A[A-]*)", REMAINDER: "([-AO]*)", PARSER: "(-*A[-AO]*)"}
        nre = lambda a: pat[a.nargs] if not isinstance(a.nargs, int) else "(-*" + "-*".join("A" * a.nargs) + "-*)"
        def positionals(i):
            for n in range(len(pos), 0, -1):
                m = _re.match("".join(nre(a) for a in pos[:n]), kinds[i:])
                if m:
                    L = [len(g) for g in m.groups()]
                    while n and "O" in kinds[i:] and L[n - 1] == 0 and pos[n - 1].nargs in ("*", "?"): n -= 1
                    L = L[:n]
                    for a, k in zip(pos[:n], L): take(a, args[i:i + k]); i += k
                    del pos[:n]; break
            return i
        i = 0; last = max(found, default=-1)
        while i <= last:
            nxt = min(k for k in found if k >= i)
            if i != nxt:
                j = positionals(i)
                if j > i: i = j; continue
            if i not in found: extras += args[i:nxt]; i = nxt
            a, opt, val = found[i]
            if a is None: extras.append(args[i]); i += 1; continue
            while True:
                if val is not None:
                    if a.nargs == 0 and opt[:2] != "--" and val != "":
                        take(a, [], opt); o = "-" + val[0]; rest = val[1:]
                        if o in optmap: a = optmap[o]; opt = o; val = rest or None; continue
                        raise ArgumentError(a, f"ignored explicit argument {val!r}")
                    if a.nargs == 0: raise ArgumentError(a, f"ignored explicit argument {val!r}")
                    if a.nargs in (None, "?", "*", "+", 1): take(a, [val], opt); i += 1; break
                    raise ArgumentError(a, f"ignored explicit argument {val!r}")
                if a.nargs == 0: take(a, [], opt); i += 1; break
                m = _re.match(nre(a).replace("-*", "").replace("-", ""), kinds[i + 1:])
                if m is None: raise ArgumentError(a, {None: "expected one argument", "?": "expected at most one argument", "+": "expected at least one argument"}.get(a.nargs, f"expected {a.nargs} argument{'s' if a.nargs != 1 else ''}"))
                k = len(m[1]); take(a, args[i + 1:i + 1 + k], opt); i += 1 + k; break
        j = positionals(i); extras += [x for x in args[j:]]
        miss = []
        for a in self._actions:
            if a in seen: continue
            if a.required: miss.append(a._name())
            elif isinstance(a.default, str) and a.dest is not SUPPRESS and getattr(ns, a.dest, None) is a.default: setattr(ns, a.dest, self._value(a, a.default))
        if miss: self.error("the following arguments are required: " + ", ".join(map(str, miss)))
        for g in self._mutex:
            if g.required and not any(a in seen for a in g._a): self.error(f"one of the arguments {' '.join(str(a._name()) for a in g._a if a.help is not SUPPRESS)} is required")
        return extras
class FileType:
    def __init__(self, mode="r", bufsize=-1, encoding=None, errors=None): self.m = mode; self.e = encoding
    def __call__(self, s):
        if s == "-": return _sys.stdin if "r" in self.m else _sys.stdout
        try: return open(s, self.m, encoding=self.e)
        except OSError as e: raise ArgumentTypeError(f"can't open '{s}': {e}")
`;Ke.datetime=String.raw`
from _tools import strftime as _fmt, trail as _trail
import time as _time, re as _re
MINYEAR = 1; MAXYEAR = 9999
_DM = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; _MN = [None, "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]; _DN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
def _leap(y): return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
def _dim(y, m): return 29 if m == 2 and _leap(y) else _DM[m]
def _dby(y): y -= 1; return y * 365 + y // 4 - y // 100 + y // 400
def _ord(y, m, d): return _dby(y) + sum(_dim(y, i) for i in range(1, m)) + d
def _ymd(n):
    y = n * 400 // 146097 + 1
    while _dby(y) >= n: y -= 1
    while _dby(y + 1) < n: y += 1
    n -= _dby(y); m = 1
    while n > _dim(y, m): n -= _dim(y, m); m += 1
    return y, m, n
def _int(*v):
    for x in v:
        if isinstance(x, float): raise TypeError("'float' object cannot be interpreted as an integer")
        if not isinstance(x, int): raise TypeError(f"'{type(x).__name__}' object cannot be interpreted as an integer")
def _ckd(y, m, d):
    _int(y, m, d)
    if not 1 <= y <= 9999: raise ValueError(f"year {y} is out of range")
    if not 1 <= m <= 12: raise ValueError("month must be in 1..12")
    if not 1 <= d <= _dim(y, m): raise ValueError("day is out of range for month")
def _ckt(h, m, s, u):
    _int(h, m, s, u)
    if not 0 <= h <= 23: raise ValueError("hour must be in 0..23")
    if not 0 <= m <= 59: raise ValueError("minute must be in 0..59")
    if not 0 <= s <= 59: raise ValueError("second must be in 0..59")
    if not 0 <= u <= 999999: raise ValueError("microsecond must be in 0..999999")
class timedelta:
    __slots__ = ("_d", "_s", "_u")
    def __init__(self, days=0, seconds=0, microseconds=0, milliseconds=0, minutes=0, hours=0, weeks=0):
        if all(isinstance(x, int) for x in (days, seconds, microseconds, milliseconds, minutes, hours, weeks)): t = ((days + weeks * 7) * 86400 + hours * 3600 + minutes * 60 + seconds) * 1000000 + milliseconds * 1000 + microseconds
        else: t = round((days + weeks * 7) * 86400000000) + round(hours * 3600000000) + round(minutes * 60000000) + round(seconds * 1000000) + round(milliseconds * 1000) + round(microseconds)
        self._d, r = divmod(t, 86400000000); self._s, self._u = divmod(r, 1000000)
        if abs(self._d) > 999999999: raise OverflowError(f"days={self._d}; must have magnitude <= 999999999")
    days = property(lambda s: s._d); seconds = property(lambda s: s._s); microseconds = property(lambda s: s._u)
    def _t(self): return (self._d * 86400 + self._s) * 1000000 + self._u
    def total_seconds(self): return self._t() / 1000000
    def __repr__(self): a = ([f"days={self._d}"] if self._d else []) + ([f"seconds={self._s}"] if self._s else []) + ([f"microseconds={self._u}"] if self._u else []); return f"datetime.timedelta({', '.join(a) or 0})"
    def __str__(self):
        m, s = divmod(self._s, 60); h, m = divmod(m, 60); r = f"{h}:{m:02d}:{s:02d}"
        if self._d: r = f"{self._d} day{'s' if abs(self._d) != 1 else ''}, {r}"
        return r + (f".{self._u:06d}" if self._u else "")
    def __add__(self, o): return timedelta(microseconds=self._t() + o._t()) if isinstance(o, timedelta) else NotImplemented
    __radd__ = __add__
    def __sub__(self, o): return timedelta(microseconds=self._t() - o._t()) if isinstance(o, timedelta) else NotImplemented
    def __neg__(self): return timedelta(microseconds=-self._t())
    def __abs__(self): return -self if self._d < 0 else self
    def __mul__(self, n): return timedelta(microseconds=round(self._t() * n)) if isinstance(n, (int, float)) else NotImplemented
    __rmul__ = __mul__
    def __truediv__(self, o): return self._t() / o._t() if isinstance(o, timedelta) else timedelta(microseconds=round(self._t() / o)) if isinstance(o, (int, float)) else NotImplemented
    def __floordiv__(self, o): return self._t() // o._t() if isinstance(o, timedelta) else timedelta(microseconds=self._t() // o) if isinstance(o, int) else NotImplemented
    def __mod__(self, o): return timedelta(microseconds=self._t() % o._t())
    def __bool__(self): return self._t() != 0
    def __eq__(self, o): return isinstance(o, timedelta) and self._t() == o._t()
    def __lt__(self, o): return self._t() < o._t() if isinstance(o, timedelta) else NotImplemented
    def __le__(self, o): return self._t() <= o._t() if isinstance(o, timedelta) else NotImplemented
    def __gt__(self, o): return self._t() > o._t() if isinstance(o, timedelta) else NotImplemented
    def __ge__(self, o): return self._t() >= o._t() if isinstance(o, timedelta) else NotImplemented
    def __hash__(self): return hash(self._t())
class tzinfo: pass
def _off(td, colon=":"):
    t = td._t() // 1000000; sg = "-" if t < 0 else "+"; t = abs(t); h, r = divmod(t, 3600); m, s = divmod(r, 60); return f"{sg}{h:02d}{colon}{m:02d}" + (f"{colon}{s:02d}" if s else "")
class timezone(tzinfo):
    def __init__(self, offset, name=None):
        if not isinstance(offset, timedelta): raise TypeError("timezone() argument 1 must be datetime.timedelta, not " + type(offset).__name__)
        if not -86400 < offset.total_seconds() < 86400: raise ValueError(f"offset must be a timedelta strictly between -timedelta(hours=24) and timedelta(hours=24), not {offset!r}.")
        self._o = offset; self._n = name
    def utcoffset(self, dt): return self._o
    def dst(self, dt): return None
    def tzname(self, dt): return self._n or ("UTC" if not self._o else "UTC" + _off(self._o))
    def __repr__(self): return "datetime.timezone.utc" if self is timezone.utc else f"datetime.timezone({self._o!r}" + (f", {self._n!r})" if self._n else ")")
    def __str__(self): return self.tzname(None)
    def __eq__(self, o): return isinstance(o, timezone) and self._o == o._o
    def __hash__(self): return hash(self._o)
timezone.utc = timezone(timedelta(0)); UTC = timezone.utc
def _cmp(op):
    def f(a, b):
        k = a._key(b)
        return NotImplemented if k is None else op(*k)
    return f
class date:
    def __new__(cls, year, month=None, day=None): _ckd(year, month, day); o = object.__new__(cls); o._y, o._m, o._d = year, month, day; return o
    year = property(lambda s: s._y); month = property(lambda s: s._m); day = property(lambda s: s._d)
    @classmethod
    def today(cls): t = _time.localtime(); return cls(t[0], t[1], t[2])
    @classmethod
    def fromtimestamp(cls, t): t = _time.localtime(t); return cls(t[0], t[1], t[2])
    @classmethod
    def fromordinal(cls, n): return cls(*_ymd(n))
    @classmethod
    def fromisoformat(cls, s):
        m = _re.fullmatch(r"(\d{4})-?(\d\d)-?(\d\d)", s)
        if not m: raise ValueError(f"Invalid isoformat string: {s!r}")
        return cls(int(m[1]), int(m[2]), int(m[3]))
    def toordinal(self): return _ord(self._y, self._m, self._d)
    def weekday(self): return (self.toordinal() + 6) % 7
    def isoweekday(self): return self.weekday() + 1
    def isocalendar(self): y, w = self.strftime("%G %V").split(); return _Iso((int(y), int(w), self.isoweekday()))
    def isoformat(self): return f"{self._y:04d}-{self._m:02d}-{self._d:02d}"
    def __str__(self): return self.isoformat()
    def __repr__(self): return f"{_mod(self)}({self._y}, {self._m}, {self._d})"
    def _ms(self): return (self.toordinal() - 719163) * 86400000
    def strftime(self, f): return _fmt(f, self._ms())
    def ctime(self): return self.strftime("%a %b %e %H:%M:%S %Y")
    def __format__(self, f): return self.strftime(f) if f else str(self)
    def timetuple(self): return _time.gmtime(self._ms() / 1000)
    def replace(self, year=None, month=None, day=None): return type(self)(year or self._y, month or self._m, day or self._d)
    def __add__(self, o): return type(self).fromordinal(self.toordinal() + o.days) if isinstance(o, timedelta) else NotImplemented
    __radd__ = __add__
    def __sub__(self, o): return type(self).fromordinal(self.toordinal() - o.days) if isinstance(o, timedelta) else timedelta(self.toordinal() - o.toordinal()) if isinstance(o, date) else NotImplemented
    def _key(self, o): return (self.toordinal(), o.toordinal()) if isinstance(o, date) and not isinstance(o, datetime) else None
    def __eq__(self, o): k = self._key(o); return k is not None and k[0] == k[1]
    __lt__ = _cmp(lambda a, b: a < b); __le__ = _cmp(lambda a, b: a <= b); __gt__ = _cmp(lambda a, b: a > b); __ge__ = _cmp(lambda a, b: a >= b)
    def __hash__(self): return hash((self._y, self._m, self._d))
class _Iso(tuple):
    year = property(lambda s: s[0]); week = property(lambda s: s[1]); weekday = property(lambda s: s[2])
    def __repr__(self): return f"datetime.IsoCalendarDate(year={self[0]}, week={self[1]}, weekday={self[2]})"
def _mod(o): return "datetime." + type(o).__name__ if type(o).__module__ == "datetime" else type(o).__qualname__
def _tiso(h, m, s, u, spec="auto"):
    if spec == "auto": spec = "microseconds" if u else "seconds"
    if spec == "hours": return f"{h:02d}"
    if spec == "minutes": return f"{h:02d}:{m:02d}"
    if spec == "seconds": return f"{h:02d}:{m:02d}:{s:02d}"
    if spec == "milliseconds": return f"{h:02d}:{m:02d}:{s:02d}.{u // 1000:03d}"
    if spec == "microseconds": return f"{h:02d}:{m:02d}:{s:02d}.{u:06d}"
    raise ValueError("Unknown timespec value")
_TRE = r"(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,9}))?)?)?(Z|[+-]\d\d(?::?\d\d(?::?\d\d)?)?)?"
def _tparse(m, i):
    z = m[i + 4]; tz = None
    if z: tz = timezone.utc if z == "Z" else timezone((-1 if z[0] == "-" else 1) * timedelta(hours=int(z[1:3]), minutes=int(z[3:].replace(":", "")[:2] or 0)))
    if tz == timezone.utc: tz = timezone.utc
    return int(m[i]), int(m[i + 1] or 0), int(m[i + 2] or 0), int((m[i + 3] or "0").ljust(6, "0")[:6]), tz
class time:
    def __new__(cls, hour=0, minute=0, second=0, microsecond=0, tzinfo=None, *, fold=0): _ckt(hour, minute, second, microsecond); o = object.__new__(cls); o._h, o._n, o._s, o._u, o._z = hour, minute, second, microsecond, tzinfo; return o
    hour = property(lambda s: s._h); minute = property(lambda s: s._n); second = property(lambda s: s._s); microsecond = property(lambda s: s._u); tzinfo = property(lambda s: s._z)
    @classmethod
    def fromisoformat(cls, s):
        m = _re.fullmatch("T?" + _TRE, s)
        if not m: raise ValueError(f"Invalid isoformat string: {s!r}")
        return cls(*_tparse(m, 1))
    def isoformat(self, timespec="auto"): return _tiso(self._h, self._n, self._s, self._u, timespec) + (_off(self._z.utcoffset(None)) if self._z else "")
    __str__ = isoformat
    def __repr__(self): return f"datetime.time({self._h}, {self._n}" + (f", {self._s}" if self._s or self._u else "") + (f", {self._u}" if self._u else "") + (f", tzinfo={self._z!r}" if self._z else "") + ")"
    def _k(self): return (self._h, self._n, self._s, self._u)
    def _key(self, o): return (self._k(), o._k()) if isinstance(o, time) else None
    def strftime(self, f): return datetime(1900, 1, 1, *self._k()).strftime(f)
    def __format__(self, f): return self.strftime(f) if f else str(self)
    def replace(self, hour=None, minute=None, second=None, microsecond=None): return time(*(b if a is None else a for a, b in zip((hour, minute, second, microsecond), self._k())), self._z)
    def __eq__(self, o): return isinstance(o, time) and self._k() == o._k()
    __lt__ = _cmp(lambda a, b: a < b); __le__ = _cmp(lambda a, b: a <= b); __gt__ = _cmp(lambda a, b: a > b); __ge__ = _cmp(lambda a, b: a >= b)
    def __hash__(self): return hash(self._k())
time.min = time(0, 0); time.max = time(23, 59, 59, 999999)
class datetime(date):
    def __new__(cls, year, month=None, day=None, hour=0, minute=0, second=0, microsecond=0, tzinfo=None, *, fold=0): _ckd(year, month, day); _ckt(hour, minute, second, microsecond); o = object.__new__(cls); o._y, o._m, o._d, o._h, o._n, o._s, o._u, o._z = year, month, day, hour, minute, second, microsecond, tzinfo; return o
    hour = property(lambda s: s._h); minute = property(lambda s: s._n); second = property(lambda s: s._s); microsecond = property(lambda s: s._u); tzinfo = property(lambda s: s._z); fold = 0
    @classmethod
    def _us(cls, us, tz=None): d, r = divmod(us, 86400000000); y, m, day = _ymd(d + 719163); s, u = divmod(r, 1000000); return cls(y, m, day, s // 3600, s // 60 % 60, s % 60, u, tz)
    @classmethod
    def now(cls, tz=None): r = cls._us(_time.time_ns() // 1000); return r if tz is None else r.replace(tzinfo=timezone.utc).astimezone(tz)
    today = now
    @classmethod
    def utcnow(cls):
        import warnings
        warnings.warn("datetime.datetime.utcnow() is deprecated and scheduled for removal in a future version. Use timezone-aware objects to represent datetimes in UTC: datetime.datetime.now(datetime.UTC).", DeprecationWarning, 1); return cls._us(_time.time_ns() // 1000)
    @classmethod
    def fromtimestamp(cls, t, tz=None): r = cls._us(round(t * 1000000)); return r if tz is None else r.replace(tzinfo=timezone.utc).astimezone(tz)
    @classmethod
    def utcfromtimestamp(cls, t): return cls._us(round(t * 1000000))
    @classmethod
    def fromordinal(cls, n): return cls(*_ymd(n))
    @classmethod
    def combine(cls, d, t, tzinfo=None): return cls(d.year, d.month, d.day, t.hour, t.minute, t.second, t.microsecond, tzinfo or t.tzinfo)
    @classmethod
    def fromisoformat(cls, s):
        if not isinstance(s, str): raise TypeError("fromisoformat: argument must be str")
        m = _re.fullmatch(r"(\d{4})-?(\d\d)-?(\d\d)(?:[T ]" + _TRE + ")?", s)
        if not m: raise ValueError(f"Invalid isoformat string: {s!r}")
        return cls(int(m[1]), int(m[2]), int(m[3]), *(_tparse(m, 4) if m[4] else ()))
    @classmethod
    def strptime(cls, s, f): return cls(*_strptime(s, f))
    def date(self): return date(self._y, self._m, self._d)
    def time(self): return time(self._h, self._n, self._s, self._u)
    def timetz(self): return time(self._h, self._n, self._s, self._u, self._z)
    def utcoffset(self): return self._z.utcoffset(self) if self._z is not None else None
    def tzname(self): return self._z.tzname(self) if self._z is not None else None
    def _t(self): return ((self.toordinal() - 719163) * 86400 + self._h * 3600 + self._n * 60 + self._s) * 1000000 + self._u
    def _utc(self): return self._t() - self.utcoffset()._t() if self._z is not None else self._t()
    def timestamp(self): return self._utc() / 1000000
    def astimezone(self, tz=None): tz = tz or timezone.utc; return type(self)._us(self._utc() + tz.utcoffset(None)._t(), tz)
    def replace(self, year=None, month=None, day=None, hour=None, minute=None, second=None, microsecond=None, tzinfo=True, *, fold=None): return type(self)(*(b if a is None else a for a, b in zip((year, month, day, hour, minute, second, microsecond), (self._y, self._m, self._d, self._h, self._n, self._s, self._u))), self._z if tzinfo is True else tzinfo)
    def isoformat(self, sep="T", timespec="auto"): return date.isoformat(self) + sep + _tiso(self._h, self._n, self._s, self._u, timespec) + (_off(self.utcoffset()) if self._z is not None else "")
    def __str__(self): return self.isoformat(" ")
    def __repr__(self): return f"{_mod(self)}({self._y}, {self._m}, {self._d}, {self._h}, {self._n}" + (f", {self._s}" if self._s or self._u else "") + (f", {self._u}" if self._u else "") + (f", tzinfo={self._z!r}" if self._z is not None else "") + ")"
    def strftime(self, f):
        z = self.utcoffset(); f = _re.sub(r"%(.)", lambda m: f"{self._u:06d}" if m[1] == "f" else (_off(z, "") if z is not None else "") if m[1] == "z" else (self.tzname() or "") if m[1] == "Z" else m[0], f); return _fmt(f, self._t() // 1000)
    def timetuple(self): return _time.gmtime(self._t() / 1000000)
    utctimetuple = timetuple
    def __add__(self, o): return type(self)._us(self._t() + o._t(), self._z) if isinstance(o, timedelta) else NotImplemented
    __radd__ = __add__
    def __sub__(self, o):
        if isinstance(o, timedelta): return type(self)._us(self._t() - o._t(), self._z)
        if not isinstance(o, datetime): return NotImplemented
        if (self._z is None) != (o._z is None): raise TypeError("can't subtract offset-naive and offset-aware datetimes")
        return timedelta(microseconds=self._utc() - o._utc())
    def _key(self, o):
        if not isinstance(o, datetime):
            if isinstance(o, date): raise TypeError(f"can't compare {type(self).__module__}.{type(self).__name__} to {type(o).__module__}.{type(o).__name__}")
            return None
        if (self._z is None) != (o._z is None): raise TypeError("can't compare offset-naive and offset-aware datetimes")
        return self._utc(), o._utc()
    def __eq__(self, o): return isinstance(o, datetime) and (self._z is None) == (o._z is None) and self._utc() == o._utc()
    __lt__ = _cmp(lambda a, b: a < b); __le__ = _cmp(lambda a, b: a <= b); __gt__ = _cmp(lambda a, b: a > b); __ge__ = _cmp(lambda a, b: a >= b)
    def __hash__(self): return hash(self._utc())
_FN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; _DL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
_alt = lambda L: "(?i:" + "|".join(L) + ")"
_D = {"d": r"3[0-1]|[1-2]\d|0[1-9]|[1-9]| [1-9]", "f": r"[0-9]{1,6}", "H": r"2[0-3]|[0-1]\d|\d", "I": r"1[0-2]|0[1-9]|[1-9]", "j": r"36[0-6]|3[0-5]\d|[1-2]\d\d|0[1-9]\d|00[1-9]|[1-9]\d|0[1-9]|[1-9]", "m": r"1[0-2]|0[1-9]|[1-9]", "M": r"[0-5]\d|\d", "S": r"6[0-1]|[0-5]\d|\d", "y": r"\d\d", "Y": r"\d\d\d\d", "z": r"[+-]\d\d:?[0-5]\d(?::?[0-5]\d(?:\.\d{1,6})?)?|(?-i:Z)", "A": _alt(_DL), "a": _alt(_DN), "B": _alt(_FN), "b": _alt(_MN[1:]), "p": "(?i:am|pm)", "Z": "(?i:utc|gmt)", "w": "[0-6]", "u": "[1-7]"}
_X = {"T": "%H:%M:%S", "R": "%H:%M", "D": "%m/%d/%y", "F": "%Y-%m-%d", "c": "%a %b %d %H:%M:%S %Y", "x": "%m/%d/%y", "X": "%H:%M:%S", "h": "%b", "e": "%d"}
def _bad(e, line, text): return _trail(e, [("_strptime.py", 554, "_strptime_datetime", "tt, fraction, gmtoff_fraction = _strptime(data_string, format)", "_strptime(data_string, format)"), ("_strptime.py", line, "_strptime", text)])
def _strptime(s, f):
    for a in (s, f):
        if not isinstance(a, str): raise TypeError(f"strptime() argument {1 if a is s else 2} must be str, not {type(a).__name__}")
    p = ""; names = []; g = f
    for k, v in _X.items(): g = g.replace("%" + k, v)
    i = 0
    while i < len(g):
        c = g[i]
        if c == "%":
            i += 1
            if i >= len(g): raise _bad(ValueError(f"stray %% in format {f!r}"), 356, 'raise ValueError("stray %% in format \'%s\'" % format)')
            c = g[i]
            if c == "%": p += "%"
            elif c not in _D: raise _bad(ValueError(f"'{c}' is a bad directive in format {f!r}"), 353, "raise ValueError(\"'%s' is a bad directive in format '%s'\" %")
            else: names.append(c); p += "(" + _D[c] + ")"
        elif c.isspace():
            p += r"\s+"
            while i + 1 < len(g) and g[i + 1].isspace(): i += 1
        else: p += _re.escape(c)
        i += 1
    m = _re.match(p, s, _re.IGNORECASE)
    if not m: raise _bad(ValueError(f"time data {s!r} does not match format {f!r}"), 333, 'raise ValueError("time data %r does not match format %r" %')
    if m.end() != len(s): raise _bad(ValueError(f"unconverted data remains: {s[m.end():]}"), 336, 'raise ValueError("unconverted data remains: %s" %')
    d = dict(zip(names, m.groups())); n = lambda k, x: int(d[k]) if k in d else x; y = n("Y", 1900); mo = n("m", 1); h = n("H", 0)
    if "y" in d: y = int(d["y"]); y += 2000 if y <= 68 else 1900
    if "b" in d: mo = [x.lower() for x in _MN[1:]].index(d["b"].lower()) + 1
    if "B" in d: mo = [x.lower() for x in _FN].index(d["B"].lower()) + 1
    if "I" in d: h = int(d["I"]) % 12 + (12 if d.get("p", "").lower() == "pm" else 0)
    tz = None
    if "z" in d: tz = timezone.utc if d["z"] in "Zz" else datetime.fromisoformat("2000-01-01T00:00" + d["z"]).tzinfo
    day = n("d", 1)
    if "j" in d and "d" not in d: _, mo, day = _ymd(_dby(y) + int(d["j"]))
    return y, mo, day, h, n("M", 0), n("S", 0), int(d.get("f", "0").ljust(6, "0")), tz
date.min = date(1, 1, 1); date.max = date(9999, 12, 31); datetime.min = datetime(1, 1, 1); datetime.max = datetime(9999, 12, 31, 23, 59, 59, 999999); timedelta.max = timedelta(999999999, 86399, 999999); timedelta.min = timedelta(-999999999)
`;Ke.pathlib=String.raw`
import os as _os, io as _io, fnmatch as _fn, glob as _g, stat as _st
from _tools import trail as _trail
def _wrap(f, L):
    try: return f()
    except OSError as e: raise _trail(e, L)
class PurePath(_os.PathLike):
    def __new__(cls, *args): return object.__new__(PosixPath if cls is Path else PurePosixPath if cls is PurePath else cls)
    def __init__(self, *args):
        a = []
        for x in args:
            if isinstance(x, PurePath): a.append(str(x))
            else:
                x = _os.fspath(x) if not isinstance(x, str) else x
                if not isinstance(x, str): raise TypeError(f"argument should be a str or an os.PathLike object where __fspath__ returns a str, not {type(x).__name__!r}")
                a.append(x)
        p = _os.path.join(*a) if a else ""; parts = [x for x in p.split("/") if x and x != "."]
        self._root = "//" if p.startswith("//") and not p.startswith("///") else "/" if p.startswith("/") else ""; self._parts = parts
    def _mk(self, root, parts): o = type(self).__new__(type(self)); o._root = root; o._parts = parts; return o
    def __str__(self): return self._root + "/".join(self._parts) or "."
    def __fspath__(self): return str(self)
    def __repr__(self): return f"{self.__class__.__name__}({str(self)!r})"
    def __eq__(self, o): return isinstance(o, PurePath) and str(self) == str(o)
    def __hash__(self): return hash(str(self))
    def _k(self): return ([self._root] if self._root else []) + self._parts
    def __lt__(self, o): return self._k() < o._k() if isinstance(o, PurePath) else NotImplemented
    def __le__(self, o): return self._k() <= o._k() if isinstance(o, PurePath) else NotImplemented
    def __gt__(self, o): return self._k() > o._k() if isinstance(o, PurePath) else NotImplemented
    def __truediv__(self, o):
        if not isinstance(o, (str, PurePath)): return NotImplemented
        return type(self)(str(self) if self._root or self._parts else "", o)
    def __rtruediv__(self, o): return type(self)(o, self)
    def joinpath(self, *a): return type(self)(self, *a)
    parts = property(lambda s: tuple(s._k())); root = property(lambda s: s._root); anchor = root; drive = property(lambda s: "")
    name = property(lambda s: s._parts[-1] if s._parts else "")
    @property
    def suffix(self): n = self.name; i = n.rfind("."); return n[i:] if 0 < i < len(n) - 1 else ""
    @property
    def suffixes(self): n = self.name; return [] if n.endswith(".") else ["." + s for s in n.lstrip(".").split(".")[1:]]
    @property
    def stem(self): n = self.name; i = n.rfind("."); return n[:i] if 0 < i < len(n) - 1 else n
    @property
    def parent(self): return self._mk(self._root, self._parts[:-1]) if self._parts else self
    @property
    def parents(self): return tuple(self._mk(self._root, self._parts[:i]) for i in range(len(self._parts) - 1, -1, -1))
    def with_name(self, n):
        if not self.name: raise ValueError(f"{self!r} has an empty name")
        return self._mk(self._root, self._parts[:-1] + [n])
    def with_suffix(self, s):
        if s and (not s.startswith(".") or s == "."): raise ValueError(f"Invalid suffix {s!r}")
        n = self.name
        if not n: raise ValueError(f"{self!r} has an empty name")
        return self.with_name((n[:-len(self.suffix)] if self.suffix else n) + s)
    def with_stem(self, s): return self.with_name(s + self.suffix)
    def is_absolute(self): return bool(self._root)
    def as_posix(self): return str(self)
    def as_uri(self): return "file://" + str(self)
    def relative_to(self, *o, walk_up=False):
        o = type(self)(*o); n = len(o._parts)
        if self._root != o._root or self._parts[:n] != o._parts: raise ValueError(f"{str(self)!r} is not in the subpath of {str(o)!r}")
        return self._mk("", self._parts[n:])
    def is_relative_to(self, *o): o = type(self)(*o); return self._root == o._root and self._parts[:len(o._parts)] == o._parts
    def match(self, pat): p = pat.split("/"); q = self._parts[-len(p):]; return len(q) == len(p) and all(_fn.fnmatch(a, b) for a, b in zip(q, p))
class PurePosixPath(PurePath): pass
class Path(PurePath):
    @classmethod
    def cwd(cls): return cls(_os.getcwd())
    @classmethod
    def home(cls): return cls(_os.path.expanduser("~"))
    def stat(self, *, follow_symlinks=True): return _wrap(lambda: _os.stat(self, follow_symlinks=follow_symlinks), [("pathlib.py", 840, "stat", "return os.stat(self, follow_symlinks=follow_symlinks)", "os.stat(self, follow_symlinks=follow_symlinks)")])
    def lstat(self): return _os.lstat(self)
    def exists(self, *, follow_symlinks=True): return _os.path.exists(self)
    def is_file(self): return _os.path.isfile(self)
    def is_dir(self): return _os.path.isdir(self)
    def is_symlink(self): return _os.path.islink(self)
    def _u(self, i): import pwd as _p, grp as _q; s = self.stat(); return _p.getpwuid(s.st_uid)[0] if i else _q.getgrgid(s.st_gid)[0]
    def owner(self): return self._u(1)
    def group(self): return self._u(0)
    def open(self, mode="r", buffering=-1, encoding=None, errors=None, newline=None): return _wrap(lambda: open(self, mode, buffering, encoding, errors, newline), [("pathlib.py", 1013, "open", "return io.open(self, mode, buffering, encoding, errors, newline)", "io.open(self, mode, buffering, encoding, errors, newline)")])
    def _via(self, line, name, text, *a): return _wrap(lambda: self.open(*a), [("pathlib.py", line, name, text, text[5:-6]), ("pathlib.py", 1013, "open", "return io.open(self, mode, buffering, encoding, errors, newline)", "io.open(self, mode, buffering, encoding, errors, newline)")])
    def read_text(self, encoding=None, errors=None):
        with self._via(1027, "read_text", "with self.open(mode='r', encoding=encoding, errors=errors) as f:", "r", -1, encoding, errors) as f: return f.read()
    def read_bytes(self):
        with self._via(1019, "read_bytes", "with self.open(mode='rb') as f:", "rb") as f: return f.read()
    def write_text(self, data, encoding=None, errors=None, newline=None):
        if not isinstance(data, str): raise TypeError(f"data must be str, not {data.__class__.__name__}")
        with self._via(1048, "write_text", "with self.open(mode='w', encoding=encoding, errors=errors, newline=newline) as f:", "w", -1, encoding, errors, newline) as f: return f.write(data)
    def write_bytes(self, data):
        with self._via(1036, "write_bytes", "with self.open(mode='wb') as f:", "wb") as f: return f.write(data)
    def iterdir(self):
        for n in _os.listdir(self): yield self / n
    def glob(self, pattern, *, case_sensitive=None):
        if not pattern: raise ValueError(f"Unacceptable pattern: {pattern!r}")
        if pattern.startswith("/"): raise NotImplementedError("Non-relative patterns are unsupported")
        for n in _g.glob(pattern, root_dir=self, recursive=True, include_hidden=True): yield self / n
    def rglob(self, pattern): return self.glob("**/" + pattern)
    def walk(self, top_down=True, on_error=None, follow_symlinks=False):
        for r, d, f in _os.walk(self, top_down): yield Path(r), d, f
    def mkdir(self, mode=0o777, parents=False, exist_ok=False):
        if parents: _os.makedirs(self, exist_ok=exist_ok); return
        try: _os.mkdir(self, mode)
        except OSError as e:
            if not exist_ok or not self.is_dir(): raise _trail(e, [("pathlib.py", 1311, "mkdir", "os.mkdir(self, mode)")])
    def touch(self, mode=0o666, exist_ok=True):
        if self.exists():
            if not exist_ok: raise FileExistsError(17, "File exists", str(self))
            _os.utime(self, None)
        else: open(self, "w").close()
    def unlink(self, missing_ok=False):
        try: _os.unlink(self)
        except FileNotFoundError as e:
            if not missing_ok: raise _trail(e, [("pathlib.py", 1342, "unlink", "os.unlink(self)")])
    def rmdir(self): _wrap(lambda: _os.rmdir(self), [("pathlib.py", 1351, "rmdir", "os.rmdir(self)")])
    def rename(self, t): _wrap(lambda: _os.rename(self, t), [("pathlib.py", 1363, "rename", "os.rename(self, target)")]); return type(self)(t)
    replace = rename
    def chmod(self, mode, *, follow_symlinks=True): _os.chmod(self, mode)
    def symlink_to(self, t, target_is_directory=False): _os.symlink(t, self)
    def readlink(self): return type(self)(_os.readlink(self))
    def absolute(self): return type(self)(_os.getcwd(), self)
    def resolve(self, strict=False):
        if strict: self.stat()
        return type(self)(_os.path.realpath(self))
    def expanduser(self): return type(self)(_os.path.expanduser(str(self)))
    def samefile(self, o): return _os.path.samefile(self, o)
class PosixPath(Path, PurePosixPath): pass
`;Ke.logging=String.raw`
import sys as _sys, time as _time, os as _os, traceback as _tb, io as _io
from _tools import funcname as _where
CRITICAL = FATAL = 50; ERROR = 40; WARNING = WARN = 30; INFO = 20; DEBUG = 10; NOTSET = 0
_names = {50: "CRITICAL", 40: "ERROR", 30: "WARNING", 20: "INFO", 10: "DEBUG", 0: "NOTSET"}
def getLevelName(l): return _names.get(l, next((k for k, v in _names.items() if v == l), f"Level {l}"))
def addLevelName(l, n): _names[l] = n
def getLevelNamesMapping(): return {v: k for k, v in _names.items()}
def _level(l):
    if isinstance(l, int): return l
    if isinstance(l, str):
        for k, v in _names.items():
            if v == l: return k
        raise ValueError(f"Unknown level: {l!r}")
    raise TypeError(f"Level not an integer or a valid string: {l!r}")
class LogRecord:
    def __init__(self, name, level, pathname, lineno, msg, args, exc_info, func=None): self.name = name; self.levelno = level; self.levelname = getLevelName(level); self.pathname = pathname; self.filename = _os.path.basename(pathname); self.module = self.filename.rsplit(".", 1)[0]; self.lineno = lineno; self.msg = msg; self.args = args[0] if len(args) == 1 and isinstance(args[0], dict) else args; self.exc_info = exc_info; self.funcName = func; self.created = _time.time(); self.msecs = int(self.created * 1000) % 1000; self.process = _os.getpid(); self.processName = "MainProcess"; self.thread = 139700000000000; self.threadName = __import__("threading").current_thread().name; self.exc_text = None
    def getMessage(self): m = str(self.msg); return m % self.args if self.args else m
class Formatter:
    def __init__(self, fmt=None, datefmt=None, style="%", validate=True, *, defaults=None): self._style = style; self._fmt = fmt or {"%": "%(message)s", "{": "{message}", "$": "\x24{message}"}[style]; self.datefmt = datefmt; self._def = defaults or {}
    def formatTime(self, r, datefmt=None): t = _time.localtime(r.created); return _time.strftime(datefmt, t) if datefmt else _time.strftime("%Y-%m-%d %H:%M:%S", t) + ",%03d" % r.msecs
    def formatException(self, ei): return _tb.format_exc().rstrip("\n") if ei is True else "".join(_tb.format_exception(ei)).rstrip("\n")
    def format(self, r):
        r.message = r.getMessage(); r.asctime = self.formatTime(r, self.datefmt); d = {**self._def, **r.__dict__}
        try: s = self._fmt % d if self._style == "%" else self._fmt.format(**d) if self._style == "{" else __import__("string").Template(self._fmt).substitute(d)
        except KeyError as e: raise ValueError(f"Formatting field not found in record: {e}")
        if r.exc_info: s += "\n" + self.formatException(r.exc_info)
        return s
_default = Formatter()
class Filterer:
    def __init__(self): self.filters = []
    def addFilter(self, f): self.filters.append(f)
    def removeFilter(self, f): self.filters.remove(f)
    def filter(self, r): return all((f.filter(r) if hasattr(f, "filter") else f(r)) for f in self.filters)
class Filter:
    def __init__(self, name=""): self.name = name
    def filter(self, r): return not self.name or r.name == self.name or r.name.startswith(self.name + ".")
class Handler(Filterer):
    def __init__(self, level=0): super().__init__(); self.level = _level(level); self.formatter = None
    def setLevel(self, l): self.level = _level(l)
    def setFormatter(self, f): self.formatter = f
    def format(self, r): return (self.formatter or _default).format(r)
    def handle(self, r):
        if self.filter(r): self.emit(r)
    def emit(self, r): raise NotImplementedError("emit must be implemented by Handler subclasses")
    def flush(self): pass
    def close(self): pass
    def handleError(self, r): _tb.print_exc()
class StreamHandler(Handler):
    terminator = "\n"
    def __init__(self, stream=None): super().__init__(); self.stream = stream
    def emit(self, r): (self.stream if self.stream is not None else _sys.stderr).write(self.format(r) + self.terminator)
    def __repr__(self): return f"<{self.__class__.__name__} <stderr> ({getLevelName(self.level)})>"
class FileHandler(StreamHandler):
    def __init__(self, filename, mode="a", encoding=None, delay=False, errors=None): super().__init__(); self.baseFilename = _os.path.abspath(filename); self.stream = open(filename, mode, encoding=encoding)
    def emit(self, r): super().emit(r); self.stream.flush()
    def close(self): self.stream.close()
class NullHandler(Handler):
    def emit(self, r): pass
class _Last(StreamHandler): pass
lastResort = _Last(); lastResort.setLevel(WARNING)
class Logger(Filterer):
    def __init__(self, name, level=0): super().__init__(); self.name = name; self.level = _level(level); self.parent = None; self.propagate = True; self.handlers = []; self.disabled = False
    def setLevel(self, l): self.level = _level(l)
    def getEffectiveLevel(self):
        l = self
        while l:
            if l.level: return l.level
            l = l.parent
        return 0
    def isEnabledFor(self, l): return l >= self.getEffectiveLevel() and l > _off[0]
    def addHandler(self, h):
        if h not in self.handlers: self.handlers.append(h)
    def removeHandler(self, h):
        if h in self.handlers: self.handlers.remove(h)
    def hasHandlers(self): return bool(self.handlers) or bool(self.parent and self.propagate and self.parent.hasHandlers())
    def _log(self, level, msg, args, exc_info=None, extra=None, stack_info=False, stacklevel=1):
        fn, line, path = _where()
        if isinstance(exc_info, tuple): exc_info = exc_info[1]
        r = LogRecord(self.name, level, path, line, msg, args, exc_info, fn)
        for k, v in (extra or {}).items(): setattr(r, k, v)
        if self.disabled or not self.filter(r): return
        l = self; n = 0
        while l:
            for h in l.handlers:
                n += 1
                if level >= h.level: h.handle(r)
            if not l.propagate: break
            l = l.parent
        if not n and level >= lastResort.level: lastResort.handle(r)
    def log(self, level, msg, *args, **kw):
        if self.isEnabledFor(level): self._log(level, msg, args, **kw)
    def debug(self, msg, *a, **k): self.log(10, msg, *a, **k)
    def info(self, msg, *a, **k): self.log(20, msg, *a, **k)
    def warning(self, msg, *a, **k): self.log(30, msg, *a, **k)
    warn = warning
    def error(self, msg, *a, **k): self.log(40, msg, *a, **k)
    def exception(self, msg, *a, exc_info=True, **k): self.log(40, msg, *a, exc_info=exc_info, **k)
    def critical(self, msg, *a, **k): self.log(50, msg, *a, **k)
    fatal = critical
    def getChild(self, s): return getLogger(s if self is root else f"{self.name}.{s}")
    def __repr__(self): return f"<{self.__class__.__name__} {self.name} ({getLevelName(self.getEffectiveLevel())})>"
class RootLogger(Logger): pass
_off = [0]; root = RootLogger("root", WARNING); _loggers = {}
def getLogger(name=None):
    if not name or name == "root": return root
    if name not in _loggers:
        l = _loggers[name] = Logger(name); p = name; l.parent = root
        while "." in p:
            p = p.rsplit(".", 1)[0]
            if p in _loggers: l.parent = _loggers[p]; break
        for n, c in _loggers.items():
            if n.startswith(name + ".") and (c.parent is root or len(c.parent.name) < len(name)): c.parent = l
    return _loggers[name]
def disable(level=50): _off[0] = _level(level)
def basicConfig(*, filename=None, filemode="a", format="%(levelname)s:%(name)s:%(message)s", datefmt=None, style="%", level=None, stream=None, handlers=None, force=False, encoding=None, errors=None):
    if force: root.handlers.clear()
    if root.handlers: return
    if handlers is None: handlers = [FileHandler(filename, filemode, encoding) if filename else StreamHandler(stream)]
    for h in handlers:
        if h.formatter is None: h.setFormatter(Formatter(format, datefmt, style))
        root.addHandler(h)
    if level is not None: root.setLevel(level)
def _r(n):
    def f(msg, *a, **k):
        if not root.handlers: basicConfig()
        getattr(root, n)(msg, *a, **k)
    return f
debug = _r("debug"); info = _r("info"); warning = warn = _r("warning"); error = _r("error"); exception = _r("exception"); critical = fatal = _r("critical")
def log(level, msg, *a, **k):
    if not root.handlers: basicConfig()
    root.log(level, msg, *a, **k)
def shutdown(): pass
def captureWarnings(c): pass
class LoggerAdapter:
    def __init__(self, logger, extra=None): self.logger = logger; self.extra = extra
    def __getattr__(self, n): return getattr(self.logger, n)
__path__ = []
`;Ke["logging.handlers"]=String.raw`
from logging import FileHandler, Handler
import os as _os
class RotatingFileHandler(FileHandler):
    def __init__(self, filename, mode="a", maxBytes=0, backupCount=0, encoding=None, delay=False, errors=None): super().__init__(filename, mode, encoding); self.maxBytes = maxBytes; self.backupCount = backupCount
    def emit(self, r):
        if self.maxBytes and _os.path.getsize(self.baseFilename) + len(self.format(r)) + 1 >= self.maxBytes:
            self.stream.close()
            for i in range(self.backupCount - 1, 0, -1):
                if _os.path.exists(f"{self.baseFilename}.{i}"): _os.replace(f"{self.baseFilename}.{i}", f"{self.baseFilename}.{i + 1}")
            if self.backupCount: _os.replace(self.baseFilename, self.baseFilename + ".1")
            self.stream = open(self.baseFilename, "w")
        super().emit(r)
class TimedRotatingFileHandler(FileHandler):
    def __init__(self, filename, when="h", interval=1, backupCount=0, **k): super().__init__(filename)
class SysLogHandler(Handler):
    def __init__(self, address=None, facility=1, **k): super().__init__()
    def emit(self, r): __import__("subprocess").run(["logger", self.format(r)])
`;Ke.unittest=String.raw`
import sys as _sys, time as _time, traceback as _tb, difflib_ as _dl, pprint as _pp, re as _re
from _tools import tty as _tty
class SkipTest(Exception): pass
class _Raises:
    def __init__(self, tc, exc, rx=None): self.tc = tc; self.exc = exc; self.rx = rx; self.exception = None
    def __enter__(self): return self
    def __exit__(self, t, v, tb):
        n = " or ".join(e.__name__ for e in self.exc) if isinstance(self.exc, tuple) else self.exc.__name__
        if t is None: raise self.tc.failureException(f"{n} not raised")
        if not issubclass(t, self.exc): return False
        self.exception = v
        if self.rx is not None and not _re.search(self.rx, str(v)): raise self.tc.failureException(f"{(self.rx if isinstance(self.rx, str) else self.rx.pattern)!r} does not match {str(v)!r}")
        return True
class TestCase:
    failureException = AssertionError; maxDiff = 640; longMessage = True
    def __init__(self, methodName="runTest"): self._m = methodName; self._clean = []; self._sub = None; self._testMethodDoc = getattr(getattr(self, methodName, None), "__doc__", None)
    def setUp(self): pass
    def tearDown(self): pass
    @classmethod
    def setUpClass(cls): pass
    @classmethod
    def tearDownClass(cls): pass
    def addCleanup(self, f, *a, **k): self._clean.append((f, a, k))
    def id(self): return f"{type(self).__module__}.{type(self).__qualname__}.{self._m}"
    def __str__(self): return f"{self._m} ({self.id()})"
    def shortDescription(self): return self._testMethodDoc.strip().split("\n")[0].strip() if self._testMethodDoc else None
    def skipTest(self, reason): raise SkipTest(reason)
    def _f(self, m, std): raise self.failureException(std if m is None else f"{std} : {m}")
    def fail(self, msg=None): raise self.failureException(msg)
    def assertTrue(self, x, msg=None):
        if not x: self._f(msg, f"{x!r} is not true")
    def assertFalse(self, x, msg=None):
        if x: self._f(msg, f"{x!r} is not false")
    def assertEqual(self, a, b, msg=None):
        if a == b: return
        if type(a) is type(b):
            if isinstance(a, str): self._f(msg, f"{a!r} != {b!r}\n" + _dl.text(a, b))
            if isinstance(a, (list, tuple)): self._seq(a, b, msg)
            if isinstance(a, (set, frozenset)):
                s = ""
                if a - b: s += "Items in the first set but not the second:\n" + "\n".join(map(repr, a - b)) + "\n"
                if b - a: s += "Items in the second set but not the first:\n" + "\n".join(map(repr, b - a)) + "\n"
                self._f(msg, s.rstrip("\n"))
            if isinstance(a, dict): self._f(msg, f"{_short(a, b)}\n" + _dl.lines(_pp.pformat(a).splitlines(), _pp.pformat(b).splitlines()))
        self._f(msg, _short(a, b))
    def _seq(self, a, b, msg):
        k = "Lists" if isinstance(a, list) else "Tuples"; n = k[:-1]; s = f"{k} differ: {_short(a, b)}\n"
        for i in range(min(len(a), len(b))):
            if a[i] != b[i]: s += f"\nFirst differing element {i}:\n{a[i]!r}\n{b[i]!r}\n"; break
        if len(a) > len(b): s += f"\nFirst {k[:-1].lower()} contains {len(a) - len(b)} additional elements.\nFirst extra element {len(b)}:\n{a[len(b)]!r}\n"
        elif len(b) > len(a): s += f"\nSecond {k[:-1].lower()} contains {len(b) - len(a)} additional elements.\nFirst extra element {len(a)}:\n{b[len(a)]!r}\n"
        self._f(msg, s + "\n" + _dl.lines(_pp.pformat(a).splitlines(), _pp.pformat(b).splitlines()))
    assertListEqual = assertTupleEqual = assertDictEqual = assertSetEqual = assertSequenceEqual = assertMultiLineEqual = assertEqual
    def assertNotEqual(self, a, b, msg=None):
        if not a != b: self._f(msg, f"{a!r} == {b!r}")
    def assertAlmostEqual(self, a, b, places=None, msg=None, delta=None):
        if a == b: return
        d = abs(a - b)
        if delta is not None:
            if d > delta: self._f(msg, f"{a!r} != {b!r} within {delta!r} delta ({d!r} difference)")
        elif round(d, 7 if places is None else places) != 0: self._f(msg, f"{a!r} != {b!r} within {7 if places is None else places} places ({d!r} difference)")
    def assertIn(self, a, b, msg=None):
        if a not in b: self._f(msg, f"{a!r} not found in {b!r}")
    def assertNotIn(self, a, b, msg=None):
        if a in b: self._f(msg, f"{a!r} unexpectedly found in {b!r}")
    def assertIs(self, a, b, msg=None):
        if a is not b: self._f(msg, f"{a!r} is not {b!r}")
    def assertIsNot(self, a, b, msg=None):
        if a is b: self._f(msg, f"unexpectedly identical: {a!r}")
    def assertIsNone(self, a, msg=None):
        if a is not None: self._f(msg, f"{a!r} is not None")
    def assertIsNotNone(self, a, msg=None):
        if a is None: self._f(msg, "unexpectedly None")
    def assertIsInstance(self, a, c, msg=None):
        if not isinstance(a, c): self._f(msg, f"{a!r} is not an instance of {c!r}")
    def assertNotIsInstance(self, a, c, msg=None):
        if isinstance(a, c): self._f(msg, f"{a!r} is an instance of {c!r}")
    def assertGreater(self, a, b, msg=None):
        if not a > b: self._f(msg, f"{a!r} not greater than {b!r}")
    def assertGreaterEqual(self, a, b, msg=None):
        if not a >= b: self._f(msg, f"{a!r} not greater than or equal to {b!r}")
    def assertLess(self, a, b, msg=None):
        if not a < b: self._f(msg, f"{a!r} not less than {b!r}")
    def assertLessEqual(self, a, b, msg=None):
        if not a <= b: self._f(msg, f"{a!r} not less than or equal to {b!r}")
    def assertRegex(self, t, r, msg=None):
        if not _re.search(r, t): self._f(msg, f"Regex didn't match: {(r if isinstance(r, str) else r.pattern)!r} not found in {t!r}")
    def assertNotRegex(self, t, r, msg=None):
        m = _re.search(r, t)
        if m: self._f(msg, f"Regex matched: {m[0]!r} matches {(r if isinstance(r, str) else r.pattern)!r} in {t!r}")
    def assertCountEqual(self, a, b, msg=None):
        from collections import Counter
        if Counter(a) != Counter(b): self._f(msg, "Element counts were not equal:\n" + "\n".join(f"First has {Counter(a)[k]}, Second has {Counter(b)[k]}:  {k!r}" for k in dict.fromkeys([*a, *b]) if Counter(a)[k] != Counter(b)[k]))
    def assertRaises(self, exc, *a, **k):
        c = _Raises(self, exc)
        if not a: return c
        with c: a[0](*a[1:], **k)
    def assertRaisesRegex(self, exc, rx, *a, **k):
        c = _Raises(self, exc, rx)
        if not a: return c
        with c: a[0](*a[1:], **k)
    def subTest(self, msg=None, **params): return _Sub(self, msg, params)
class _Sub:
    def __init__(self, tc, msg, params): self.tc = tc; self.d = (f" [{msg}]" if msg else "") + (" (" + ", ".join(f"{k}={v!r}" for k, v in params.items()) + ")" if params else "")
    def __enter__(self): return self
    def __exit__(self, t, v, tb):
        if t is None or not issubclass(t, Exception) or issubclass(t, SkipTest): return False
        self.tc._res._bad(self.tc, v, str(self.tc) + self.d); self.tc._subbad = True; return True
def _short(a, b):
    a, b = repr(a), repr(b)
    if max(len(a), len(b)) <= 80: return f"{a} != {b}"
    i = 0
    while i < min(len(a), len(b)) and a[i] == b[i]: i += 1
    j = max(0, i - 5) if i > 20 else 0; pre = a[:5] + f"[{j - 5} chars]" if j > 12 else a[:j]; j = j if j > 12 else 0; pre = pre if j else ""
    def c(s): t = s[j:]; return pre + (t if len(t) <= 60 else t[:40] + f"[{len(t) - 52} chars]" + t[-12:])
    return f"{c(a)} != {c(b)}"
class TestSuite:
    def __init__(self, tests=()): self._t = list(tests)
    def addTest(self, t): self._t.append(t)
    def addTests(self, t): self._t.extend(t)
    def __iter__(self): return iter(self._t)
    def flat(self): return [y for t in self._t for y in (t.flat() if isinstance(t, TestSuite) else [t])]
    def countTestCases(self): return len(self.flat())
class _FailedTest(TestCase):
    def __init__(self, name, f): setattr(self, name, _FailedCall(f)); super().__init__(name)
    def __str__(self): return f"{self._m} (unittest.loader._FailedTest.{self._m})"
class _FailedCall:
    def __init__(self, f): self.f = f
    def __call__(self): return self.f(None)
class TestLoader:
    def getTestCaseNames(self, c): return sorted(n for n in dir(c) if n.startswith("test") and callable(getattr(c, n)))
    def loadTestsFromTestCase(self, c): return TestSuite([c(n) for n in self.getTestCaseNames(c)])
    def loadTestsFromModule(self, m): return TestSuite([self.loadTestsFromTestCase(v) for k, v in sorted(vars(m).items()) if isinstance(v, type) and issubclass(v, TestCase) and v is not TestCase])
    def _bad(self, name, e, gone=False):
        import traceback
        text = f"Failed to import test module: {name}\n" + "".join(traceback.format_exception(e))
        def test(self): raise ImportError(text)
        test.__name__ = name; t = _FailedTest(name, test); return t
    def loadTestsFromName(self, name, module=None):
        parts = name.split("."); o = module
        if o is None:
            for i in range(len(parts), 0, -1):
                try: o = __import__(".".join(parts[:i]), fromlist=["x"]); parts = parts[i:]; break
                except Exception as e:
                    if i == 1: return TestSuite([self._bad(parts[0], e, isinstance(e, ModuleNotFoundError) and e.name == parts[0])])
        for i, p in enumerate(parts):
            if isinstance(o, type) and issubclass(o, TestCase): return TestSuite([o(p)])
            o = getattr(o, p)
        return self.loadTestsFromTestCase(o) if isinstance(o, type) else self.loadTestsFromModule(o)
    def discover(self, start_dir=".", pattern="test*.py", top_level_dir=None):
        import os, fnmatch
        s = TestSuite(); _sys.path.insert(0, os.path.abspath(start_dir))
        def look(d, pre):
            for n in sorted(os.listdir(d)):
                p = os.path.join(d, n)
                if os.path.isdir(p):
                    if n.isidentifier() and os.path.isfile(os.path.join(p, "__init__.py")): look(p, pre + n + ".")
                elif fnmatch.fnmatch(n, pattern):
                    m = pre + n[:-3]
                    try:
                        o = __import__(m)
                        for q in m.split(".")[1:]: o = getattr(o, q)
                        s.addTest(self.loadTestsFromModule(o))
                    except SkipTest: pass
                    except Exception as e: s.addTest(self._bad(m, e))
        look(start_dir, ""); return s
defaultTestLoader = TestLoader()
class TestResult:
    def __init__(self, stream, verb): self.s = stream; self.v = verb; self.testsRun = 0; self.errors = []; self.failures = []; self.skipped = []; self.expectedFailures = []; self.unexpectedSuccesses = []; self.dots = 0
    def wasSuccessful(self): return not (self.errors or self.failures or self.unexpectedSuccesses)
    def _say(self, long, short): self.s.write(long + "\n" if self.v > 1 else short if self.v == 1 else "")
    def _desc(self, t): d = t.shortDescription(); return str(t) + ("\n" + d if d else "")
    def _bad(self, t, e, name=None):
        fail = isinstance(e, t.failureException); (self.failures if fail else self.errors).append((name or self._desc(t), "".join(_tb.format_exception(e)))); return fail
def _run(suite, stream, verb, failfast=False):
    r = TestResult(stream, verb); cur = None; dead = None; tests = suite.flat()
    for t in tests:
        c = type(t)
        if c is not cur:
            if cur is not None and not dead: cur.tearDownClass()
            cur = c; dead = None
            try: c.setUpClass()
            except Exception as e: dead = e; r.errors.append((f"setUpClass ({c.__module__}.{c.__qualname__})", "".join(_tb.format_exception(e)))); r._say("", "E")
        if dead: continue
        r.testsRun += 1; t._res = r; t._subbad = False
        if verb > 1: stream.write(r._desc(t) + " ... ")
        f = getattr(t, t._m); why = getattr(f, "__skip__", None) or getattr(c, "__skip__", None); xf = getattr(f, "__xfail__", False); err = None
        if why is not None: r.skipped.append((t, why)); r._say(f"skipped {why!r}", "s"); continue
        try:
            t.setUp()
            try: f()
            finally: t.tearDown()
        except SkipTest as e: r.skipped.append((t, str(e))); r._say(f"skipped {str(e)!r}", "s"); continue
        except KeyboardInterrupt: raise
        except Exception as e: err = e
        for g, a, k in reversed(t._clean): g(*a, **k)
        if xf:
            if err: r.expectedFailures.append(t); r._say("expected failure", "x")
            else: r.unexpectedSuccesses.append(t); r._say("unexpected success", "u")
        elif err:
            fail = r._bad(t, err); r._say("FAIL" if fail else "ERROR", "F" if fail else "E")
            if failfast: break
        elif t._subbad: r._say("FAIL", "F")
        else: r._say("ok", ".")
    if cur is not None and not dead: cur.tearDownClass()
    return r
class TextTestRunner:
    def __init__(self, stream=None, descriptions=True, verbosity=1, failfast=False, buffer=False, resultclass=None, warnings=None, **k): self.stream = stream; self.verbosity = verbosity; self.failfast = failfast
    def run(self, test):
        s = self.stream or _sys.stderr; t0 = _time.perf_counter(); r = _run(test, s, self.verbosity, self.failfast); took = _time.perf_counter() - t0
        if self.verbosity: s.write("\n")
        for kind, L in (("ERROR", r.errors), ("FAIL", r.failures)):
            for n, tb in L: s.write("=" * 70 + f"\n{kind}: {n}\n" + "-" * 70 + "\n" + tb + "\n")
        n = r.testsRun; s.write("-" * 70 + f"\nRan {n} test{'s' if n != 1 else ''} in {took:.3f}s\n\n"); info = [f"{k}={len(L)}" for k, L in (("failures", r.failures), ("errors", r.errors), ("skipped", r.skipped), ("expected failures", r.expectedFailures), ("unexpected successes", r.unexpectedSuccesses)) if L]
        s.write((("OK" if n or r.skipped else "NO TESTS RAN") if r.wasSuccessful() else "FAILED") + (f" ({', '.join(info)})" if info else "") + "\n"); return r
def skip(reason):
    def d(f): f.__skip__ = reason; return f
    return d
def skipIf(c, reason): return skip(reason) if c else (lambda f: f)
def skipUnless(c, reason): return skipIf(not c, reason)
def expectedFailure(f): f.__xfail__ = True; return f
def main(module="__main__", defaultTest=None, argv=None, testRunner=None, testLoader=defaultTestLoader, exit=True, verbosity=1, failfast=False, **k):
    argv = list(argv or _sys.argv); names = []; m = _sys.modules[module] if isinstance(module, str) else module; disc = module is None
    for a in argv[1:]:
        if a in ("-v", "--verbose"): verbosity = 2
        elif a in ("-q", "--quiet"): verbosity = 0
        elif a in ("-f", "--failfast"): failfast = True
        elif a in ("-h", "--help"): print(f"usage: {argv[0].split('/')[-1]} [-h] [-v] [-q] [-f] [tests ...]"); _sys.exit(0)
        elif a == "discover" and disc: pass
        else: names.append(a[:-3].replace("/", ".") if a.endswith(".py") else a)
    if disc: s = TestSuite([testLoader.loadTestsFromName(n) for n in names]) if names else testLoader.discover()
    else: s = TestSuite([testLoader.loadTestsFromName(n, m) for n in names]) if names else testLoader.loadTestsFromModule(m)
    r = TextTestRunner(verbosity=verbosity, failfast=failfast).run(s)
    if exit: _sys.exit(5 if not r.testsRun and not r.skipped and r.wasSuccessful() else not r.wasSuccessful())
__path__ = []
`;Ke.difflib_=String.raw`
def _lcs(a, b):
    n, m = len(a), len(b); T = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1): T[i][j] = T[i + 1][j + 1] + 1 if a[i] == b[j] else max(T[i + 1][j], T[i][j + 1])
    i = j = 0; out = []
    while i < n and j < m:
        if a[i] == b[j]: out.append((" ", i, j)); i += 1; j += 1
        elif T[i + 1][j] >= T[i][j + 1]: out.append(("-", i, j)); i += 1
        else: out.append(("+", i, j)); j += 1
    return out + [("-", k, j) for k in range(i, n)] + [("+", n, k) for k in range(j, m)]
def _marks(x, y):
    if len(x) * len(y) > 40000: return None
    ops = _lcs(x, y); same = sum(1 for o in ops if o[0] == " ")
    if 2 * same / max(1, len(x) + len(y)) <= 0.75: return None
    r = [" "] * len(x); s = [" "] * len(y); k = 0
    while k < len(ops):
        if ops[k][0] == " ": k += 1; continue
        d = []; a = []
        while k < len(ops) and ops[k][0] != " ": (d if ops[k][0] == "-" else a).append(ops[k][1] if ops[k][0] == "-" else ops[k][2]); k += 1
        n = min(len(d), len(a))
        for q, i in enumerate(d): r[i] = "^" if q < n else "-"
        for q, i in enumerate(a): s[i] = "^" if q < n else "+"
    return "".join(r).rstrip(), "".join(s).rstrip()
def lines(a, b):
    out = []; ops = _lcs(a, b); k = 0
    while k < len(ops):
        if ops[k][0] == " ": out.append("  " + a[ops[k][1]]); k += 1; continue
        d = []; e = []
        while k < len(ops) and ops[k][0] != " ": (d if ops[k][0] == "-" else e).append(a[ops[k][1]] if ops[k][0] == "-" else b[ops[k][2]]); k += 1
        if len(d) == len(e):
            for x, y in zip(d, e):
                m = _marks(x, y); out.append("- " + x)
                if m and m[0]: out.append("? " + m[0] + "\n")
                out.append("+ " + y)
                if m and m[1]: out.append("? " + m[1] + "\n")
        else: out += ["- " + x for x in d] + ["+ " + y for y in e]
    return "\n".join(out)
def text(a, b): return "".join(l + ("\n" if not l.endswith("\n") else "") for l in lines(a.splitlines(), b.splitlines()).split("\n"))
`;Ke.ipaddress=String.raw`
import re as _re
from functools import total_ordering as _to
IPV4LENGTH = 32; IPV6LENGTH = 128
class AddressValueError(ValueError): pass
class NetmaskValueError(ValueError): pass
def _p4(s):
    if not s: raise AddressValueError("Address cannot be empty")
    o = s.split(".")
    if len(o) != 4: raise AddressValueError(f"Expected 4 octets in {s!r}")
    n = 0
    for x in o:
        if not x: raise AddressValueError(f"Empty octet not permitted in {s!r}")
        if not (x.isascii() and x.isdigit()): raise AddressValueError(f"Only decimal digits permitted in {x!r} in {s!r}")
        if len(x) > 3: raise AddressValueError(f"At most 3 characters permitted in {x!r} in {s!r}")
        if x != "0" and x[0] == "0": raise AddressValueError(f"Leading zeros are not permitted in {x!r} in {s!r}")
        if int(x) > 255: raise AddressValueError(f"Octet {int(x)} (> 255) not permitted in {s!r}")
        n = n * 256 + int(x)
    return n
def _p6(s):
    if not s: raise AddressValueError("Address cannot be empty")
    t = s
    if "." in t: h, _, v4 = t.rpartition(":"); n = _p4(v4); t = f"{h}:{n >> 16:x}:{n & 0xffff:x}"
    if t.count("::") > 1: raise AddressValueError(f"At most one '::' permitted in {s!r}")
    a, d, b = t.partition("::"); L = a.split(":") if a else []; R = b.split(":") if b else []
    if d: L += ["0"] * (8 - len(L) - len(R)) + R
    if len(L) < 3 and not d: raise AddressValueError(f"At least 3 parts expected in {s!r}")
    if len(L) != 8: raise AddressValueError(f"Exactly 8 parts expected without '::' in {s!r}")
    n = 0
    for x in L:
        if not _re.fullmatch("[0-9a-fA-F]+", x): raise AddressValueError(f"Only hex digits permitted in {x!r} in {s!r}")
        if len(x) > 4: raise AddressValueError(f"At most 4 characters permitted in {x!r} in {s!r}")
        n = n << 16 | int(x, 16)
    return n
def _s6(n):
    h = [n >> 112 - 16 * i & 0xffff for i in range(8)]; best = (0, 0); i = 0
    while i < 8:
        j = i
        while j < 8 and h[j] == 0: j += 1
        if j - i > best[1] and j - i > 1: best = (i, j - i)
        i = max(j, i + 1)
    f = lambda L: ":".join(f"{x:x}" for x in L)
    return f(h[:best[0]]) + "::" + f(h[sum(best):]) if best[1] else f(h)
class _Base:
    def _in(self, *nets): return any(self in ip_network(n) for n in nets)
@_to
class IPv4Address(_Base):
    version = 4; max_prefixlen = 32
    def __init__(self, address):
        if isinstance(address, bytes): address = int.from_bytes(address, "big")
        if isinstance(address, int):
            if address < 0: raise AddressValueError(f"{address} (< 0) is not permitted as an IPv{self.version} address")
            if address >> self.max_prefixlen: raise AddressValueError(f"{address} (>= 2**{self.max_prefixlen}) is not permitted as an IPv{self.version} address")
            self._ip = address
        else:
            s = str(address)
            if "/" in s: raise AddressValueError(f"Unexpected '/' in {address!r}")
            self._ip = self._parse(s)
    _parse = staticmethod(_p4)
    def _str(self): return ".".join(str(self._ip >> s & 255) for s in (24, 16, 8, 0))
    def __str__(self): return self._str()
    def __repr__(self): return f"{self.__class__.__name__}({str(self)!r})"
    def __int__(self): return self._ip
    __index__ = __int__
    def __eq__(self, o): return isinstance(o, _Base) and type(o) is type(self) and self._ip == o._ip
    def __lt__(self, o):
        if not isinstance(o, _Base) or not hasattr(o, "_ip"): return NotImplemented
        if o.version != self.version: raise TypeError(f"{self} and {o} are not of the same version")
        return self._ip < o._ip
    def __hash__(self): return hash(hex(self._ip))
    def __add__(self, n): return self.__class__(self._ip + n) if isinstance(n, int) else NotImplemented
    def __sub__(self, n): return self.__class__(self._ip - n) if isinstance(n, int) else NotImplemented
    packed = property(lambda s: s._ip.to_bytes(s.max_prefixlen // 8, "big")); compressed = property(str); exploded = property(str)
    reverse_pointer = property(lambda s: ".".join(reversed(str(s).split("."))) + ".in-addr.arpa")
    is_private = property(lambda s: s._in("0.0.0.0/8", "10.0.0.0/8", "127.0.0.0/8", "169.254.0.0/16", "172.16.0.0/12", "192.0.0.0/29", "192.0.0.170/31", "192.0.2.0/24", "192.168.0.0/16", "198.18.0.0/15", "198.51.100.0/24", "203.0.113.0/24", "240.0.0.0/4", "255.255.255.255/32"))
    is_global = property(lambda s: not s._in("100.64.0.0/10") and not s.is_private); is_loopback = property(lambda s: s._in("127.0.0.0/8")); is_multicast = property(lambda s: s._in("224.0.0.0/4")); is_link_local = property(lambda s: s._in("169.254.0.0/16")); is_reserved = property(lambda s: s._in("240.0.0.0/4")); is_unspecified = property(lambda s: s._ip == 0)
class IPv6Address(IPv4Address):
    version = 6; max_prefixlen = 128; _parse = staticmethod(_p6)
    def _str(self): return _s6(self._ip)
    exploded = property(lambda s: ":".join(f"{s._ip >> 112 - 16 * i & 0xffff:04x}" for i in range(8)))
    is_private = property(lambda s: s._in("::1/128", "::/128", "::ffff:0:0/96", "64:ff9b:1::/48", "100::/64", "2001::/23", "2001:db8::/32", "2002::/16", "fc00::/7", "fe80::/10")); is_loopback = property(lambda s: s._ip == 1); is_multicast = property(lambda s: s._in("ff00::/8")); is_link_local = property(lambda s: s._in("fe80::/10")); is_global = property(lambda s: not s.is_private)
class IPv4Network(_Base):
    version = 4; max_prefixlen = 32; _A = IPv4Address
    def __init__(self, address, strict=True):
        if isinstance(address, tuple): a, m = address
        elif isinstance(address, (int, bytes)): a, m = address, None
        else:
            q = str(address).split("/")
            if len(q) > 2: raise AddressValueError(f"Only one '/' permitted in {address!r}")
            a, m = q[0], q[1] if len(q) == 2 else None
        ip = self._A(a); N = self.max_prefixlen
        if m is None: p = N
        elif isinstance(m, int): p = m
        elif m.isascii() and m.isdigit(): p = int(m)
        else:
            try: v = _p4(m) if self.version == 4 else None
            except AddressValueError: v = None
            if v is None: raise NetmaskValueError(f"{m!r} is not a valid netmask")
            b = f"{v:032b}"
            if "01" not in b: p = b.count("1")
            elif "10" not in b: p = b.count("0")
            else: raise NetmaskValueError(f"{m!r} is not a valid netmask")
        if not 0 <= p <= N: raise NetmaskValueError(f"{m!r} is not a valid netmask" if isinstance(m, str) else f"{m} is not a valid netmask")
        self._prefixlen = p; self._mask = (1 << N) - (1 << N - p); n = int(ip) & self._mask
        if n != int(ip) and strict: raise ValueError(f"{self._A(int(ip))}/{p} has host bits set")
        self._n = n; self._addr(ip)
    def _addr(self, ip): self.network_address = self._A(self._n)
    prefixlen = property(lambda s: s._prefixlen); netmask = property(lambda s: s._A(s._mask)); hostmask = property(lambda s: s._A(s._mask ^ (1 << s.max_prefixlen) - 1)); broadcast_address = property(lambda s: s._A(s._n | (1 << s.max_prefixlen - s._prefixlen) - 1)); num_addresses = property(lambda s: 1 << s.max_prefixlen - s._prefixlen)
    with_prefixlen = property(str); with_netmask = property(lambda s: f"{s.network_address}/{s.netmask}"); is_private = property(lambda s: s.network_address.is_private and s.broadcast_address.is_private)
    def __str__(self): return f"{self.network_address}/{self._prefixlen}"
    def __repr__(self): return f"{self.__class__.__name__}({str(self)!r})"
    def _k(self): return (self._n, self._prefixlen)
    def __eq__(self, o): return type(o) is type(self) and self._k() == o._k()
    def __lt__(self, o): return self._k() < o._k()
    def __hash__(self): return hash(self._k())
    def __contains__(self, o): return o.version == self.version and hasattr(o, "_ip") and int(o) & self._mask == self._n
    def __iter__(self):
        for i in range(self._n, self._n + self.num_addresses): yield self._A(i)
    def __getitem__(self, i):
        n = self.num_addresses
        if i < 0: i += n
        if not 0 <= i < n: raise IndexError("address out of range")
        return self._A(self._n + i)
    def hosts(self):
        if self._prefixlen >= self.max_prefixlen - 1: return iter(list(self))
        a = self._n + 1; b = self._n + self.num_addresses - (1 if self.version == 4 else 0); return (self._A(i) for i in range(a, b))
    def overlaps(self, o): return self.network_address in o or self.broadcast_address in o or o.network_address in self or o.broadcast_address in self
    def subnet_of(self, o): return o._n <= self._n and self._prefixlen >= o._prefixlen and self.network_address in o
    def supernet_of(self, o): return o.subnet_of(self)
    def subnets(self, prefixlen_diff=1, new_prefix=None):
        p = new_prefix if new_prefix is not None else self._prefixlen + prefixlen_diff
        if p < self._prefixlen: raise ValueError("new prefix must be longer")
        if p > self.max_prefixlen: raise ValueError(f"prefix length diff {p - self._prefixlen} is invalid for netblock {self}")
        for n in range(self._n, self._n + self.num_addresses, 1 << self.max_prefixlen - p): yield self._cls()((n, p))
    def supernet(self, prefixlen_diff=1, new_prefix=None): p = new_prefix if new_prefix is not None else self._prefixlen - prefixlen_diff; return self._cls()((self._n, p), strict=False)
    def _cls(self): return IPv4Network
class IPv6Network(IPv4Network):
    version = 6; max_prefixlen = 128; _A = IPv6Address
    def _cls(self): return IPv6Network
class IPv4Interface(IPv4Address):
    def __init__(self, a): self.network = IPv4Network(a, strict=False); super().__init__(str(a).split("/")[0]); self.ip = IPv4Address(self._ip)
    def __str__(self): return f"{self._str()}/{self.network.prefixlen}"
def ip_address(a):
    for c in (IPv4Address, IPv6Address):
        try: return c(a)
        except (AddressValueError, NetmaskValueError): pass
    raise ValueError(f"{a!r} does not appear to be an IPv4 or IPv6 address")
def ip_network(a, strict=True):
    for c in (IPv4Network, IPv6Network):
        try: return c(a, strict)
        except (AddressValueError, NetmaskValueError): pass
    raise ValueError(f"{a!r} does not appear to be an IPv4 or IPv6 network")
def ip_interface(a): return IPv4Interface(a)
def summarize_address_range(first, last):
    a, b = int(first), int(last)
    while a <= b:
        n = 0
        while n < 32 and a % (1 << n + 1) == 0 and a + (1 << n + 1) - 1 <= b: n += 1
        yield IPv4Network((a, 32 - n)); a += 1 << n
def collapse_addresses(L):
    s = {ip_network(x) for x in L}; done = False
    while not done:
        done = True
        for n in sorted(s):
            if n.prefixlen and any(o is not n and n.subnet_of(o) for o in s): s.discard(n); done = False; break
            if n.prefixlen:
                p = n.supernet()
                if all(q in s for q in p.subnets()): s -= set(p.subnets()); s.add(p); done = False; break
    return iter(sorted(s))
`;Ke.configparser=String.raw`
import re as _re
from collections import ChainMap as _CM
DEFAULTSECT = "DEFAULT"
class Error(Exception):
    def __init__(self, msg=""): self.message = msg; Exception.__init__(self, msg)
class NoSectionError(Error):
    def __init__(self, s): Error.__init__(self, f"No section: {s!r}"); self.section = s
class NoOptionError(Error):
    def __init__(self, o, s): Error.__init__(self, f"No option {o!r} in section: {s!r}")
class DuplicateSectionError(Error): pass
class MissingSectionHeaderError(Error): pass
class ParsingError(Error): pass
_B = {"1": True, "yes": True, "true": True, "on": True, "0": False, "no": False, "false": False, "off": False}; _X = object()
class SectionProxy:
    def __init__(self, p, n): self._p = p; self.name = n
    def __getitem__(self, k):
        if not self._p.has_option(self.name, k): raise KeyError(k)
        return self._p.get(self.name, k)
    def __setitem__(self, k, v): self._p.set(self.name, k, v)
    def __contains__(self, k): return self._p.has_option(self.name, k)
    def __iter__(self): return iter(self._p.options(self.name))
    def __len__(self): return len(self._p.options(self.name))
    def keys(self): return self._p.options(self.name)
    def items(self): return [(k, self[k]) for k in self]
    def get(self, k, fallback=None): return self._p.get(self.name, k, fallback=fallback)
    def getint(self, k, fallback=None): return self._p.getint(self.name, k, fallback=fallback)
    def getfloat(self, k, fallback=None): return self._p.getfloat(self.name, k, fallback=fallback)
    def getboolean(self, k, fallback=None): return self._p.getboolean(self.name, k, fallback=fallback)
    def __repr__(self): return f"<Section: {self.name}>"
class ConfigParser:
    def __init__(self, defaults=None, allow_no_value=False, *, delimiters=("=", ":"), comment_prefixes=("#", ";"), inline_comment_prefixes=None, interpolation=True, strict=True, **k): self._d = dict(defaults or {}); self._s = {}; self._i = interpolation; self._nv = allow_no_value; self._ic = inline_comment_prefixes or ()
    def optionxform(self, o): return o.lower()
    def read(self, names, encoding=None):
        ok = []
        for n in ([names] if isinstance(names, str) or hasattr(names, "__fspath__") else names):
            try:
                with open(n, encoding=encoding) as f: self.read_string(f.read(), str(n))
            except OSError: continue
            ok.append(n)
        return ok
    def read_file(self, f, source=None): self.read_string(f.read(), source or getattr(f, "name", "<???>"))
    def read_dict(self, d):
        for s, kv in d.items(): self[s] = kv
    def read_string(self, text, source="<string>"):
        cur = None; key = None
        for n, l in enumerate(text.splitlines(), 1):
            if l.strip()[:1] in ("#", ";"): continue
            for c in self._ic: l = _re.split(r"\s" + _re.escape(c), l)[0]
            if not l.strip(): continue
            if l[0].isspace() and cur is not None and key: cur[key] += "\n" + l.strip(); continue
            m = _re.match(r"\[(.+)\]", l.strip())
            if m:
                if m[1] == DEFAULTSECT: cur = self._d
                else:
                    if m[1] in self._s: raise DuplicateSectionError(f"While reading from {source!r} [line {n:2d}]: section {m[1]!r} already exists")
                    cur = self._s.setdefault(m[1], {})
                key = None; continue
            if cur is None: raise MissingSectionHeaderError(f"File contains no section headers.\nfile: {source!r}, line: {n}\n{l + chr(10)!r}")
            m = _re.match(r"(.*?)\s*[=:]\s*(.*)$", l.strip())
            if not m:
                if self._nv: key = self.optionxform(l.strip()); cur[key] = None; continue
                raise ParsingError(f"Source contains parsing errors: {source!r}\n\t[line {n:2d}]: {l + chr(10)!r}")
            key = self.optionxform(m[1]); cur[key] = m[2]
    def sections(self): return list(self._s)
    def has_section(self, s): return s in self._s
    def add_section(self, s):
        if s in self._s: raise DuplicateSectionError(f"Section {s!r} already exists")
        self._s[s] = {}
    def options(self, s):
        if s != DEFAULTSECT and s not in self._s: raise NoSectionError(s)
        return list({**self._s.get(s, {}), **self._d})
    def has_option(self, s, o): return self.optionxform(o) in {**self._d, **self._s.get(s, {})}
    def get(self, s, o, *, raw=False, vars=None, fallback=_X):
        if s != DEFAULTSECT and s not in self._s:
            if fallback is not _X: return fallback
            raise NoSectionError(s)
        d = {**self._d, **self._s.get(s, {}), **(vars or {})}; o = self.optionxform(o)
        if o not in d:
            if fallback is not _X: return fallback
            raise NoOptionError(o, s)
        v = d[o]
        if self._i and not raw and v and "%" in v: v = _re.sub(r"%\((\w+)\)s", lambda m: self.get(s, m[1]), v).replace("%%", "%")
        return v
    def _conv(self, f, s, o, fallback): v = self.get(s, o, fallback=fallback); return v if v is fallback else f(v)
    def getint(self, s, o, *, fallback=_X, **k): return self._conv(int, s, o, fallback)
    def getfloat(self, s, o, *, fallback=_X, **k): return self._conv(float, s, o, fallback)
    def _bool(self, v):
        if v.lower() not in _B: raise ValueError(f"Not a boolean: {v}")
        return _B[v.lower()]
    def getboolean(self, s, o, *, fallback=_X, **k): return self._conv(self._bool, s, o, fallback)
    def set(self, s, o, v=None):
        if not isinstance(v, str) and not (v is None and self._nv): raise TypeError("option values must be strings")
        if s != DEFAULTSECT and s not in self._s: raise NoSectionError(s)
        (self._d if s == DEFAULTSECT else self._s[s])[self.optionxform(o)] = v
    def remove_section(self, s): return self._s.pop(s, None) is not None
    def remove_option(self, s, o): return self._s[s].pop(self.optionxform(o), None) is not None
    def items(self, s=None): return [(n, self[n]) for n in self] if s is None else [(k, self.get(s, k)) for k in self.options(s)]
    def write(self, f, space_around_delimiters=True):
        d = " = " if space_around_delimiters else "="
        for n, kv in ([(DEFAULTSECT, self._d)] if self._d else []) + list(self._s.items()): f.write(f"[{n}]\n" + "".join(f"{k}{d}{v}\n" if v is not None else f"{k}\n" for k, v in kv.items()) + "\n")
    def __getitem__(self, s):
        if s != DEFAULTSECT and s not in self._s: raise KeyError(s)
        return SectionProxy(self, s)
    def __setitem__(self, s, d): self._s[s] = {self.optionxform(str(k)): str(v) for k, v in d.items()}
    def __contains__(self, s): return s == DEFAULTSECT or s in self._s
    def __iter__(self): return iter([DEFAULTSECT] + list(self._s))
    def __len__(self): return len(self._s) + 1
    def defaults(self): return self._d
class RawConfigParser(ConfigParser):
    def __init__(self, *a, **k): super().__init__(*a, **{**k, "interpolation": None})
`;Ke.urllib=`__path__ = []
`;Ke["urllib.parse"]=String.raw`
import re as _re
from collections import namedtuple as _nt
_SAFE = frozenset(b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.-~")
def quote(string, safe="/", encoding=None, errors=None): b = string if isinstance(string, bytes) else string.encode(encoding or "utf-8"); s = _SAFE | set(safe.encode()); return "".join(chr(c) if c in s else f"%{c:02X}" for c in b)
def quote_plus(string, safe="", encoding=None, errors=None): return quote(string, safe + " ").replace(" ", "+")
def unquote_to_bytes(s): s = s.encode() if isinstance(s, str) else s; return _re.sub(rb"%([0-9a-fA-F]{2})", lambda m: bytes([int(m[1], 16)]), s)
def unquote(s, encoding="utf-8", errors="replace"): return unquote_to_bytes(s).decode(encoding, errors) if "%" in s else s
def unquote_plus(s, encoding="utf-8", errors="replace"): return unquote(s.replace("+", " "), encoding, errors)
def urlencode(query, doseq=False, safe="", encoding=None, errors=None, quote_via=quote_plus):
    q = query.items() if hasattr(query, "items") else query; out = []
    for k, v in q:
        for x in (v if doseq and isinstance(v, (list, tuple)) else [v]): out.append(quote_via(k if isinstance(k, bytes) else str(k), safe) + "=" + quote_via(x if isinstance(x, bytes) else str(x), safe))
    return "&".join(out)
def parse_qsl(qs, keep_blank_values=False, strict_parsing=False, encoding="utf-8", errors="replace", max_num_fields=None, separator="&"):
    r = []
    for p in qs.split(separator):
        if not p: continue
        k, e, v = p.partition("=")
        if not e and strict_parsing: raise ValueError(f"bad query field: {p!r}")
        if v or keep_blank_values: r.append((unquote_plus(k), unquote_plus(v)))
    return r
def parse_qs(qs, *a, **k):
    d = {}
    for x, y in parse_qsl(qs, *a, **k): d.setdefault(x, []).append(y)
    return d
class _Net:
    __slots__ = ()
    def _hp(self):
        h = self.netloc.rpartition("@")[2]
        if h.startswith("["): a, _, b = h[1:].partition("]"); return a, b.lstrip(":") or None
        a, c, b = h.partition(":"); return a, b or None
    @property
    def hostname(self): return self._hp()[0].lower() or None
    @property
    def port(self):
        p = self._hp()[1]
        if p is None: return None
        if not (p.isascii() and p.isdigit()): raise ValueError(f"Port could not be cast to integer value as {p!r}")
        if int(p) > 65535: raise ValueError("Port out of range 0-65535")
        return int(p)
    @property
    def username(self): u, a, _ = self.netloc.rpartition("@"); return u.partition(":")[0] if a else None
    @property
    def password(self): u, a, _ = self.netloc.rpartition("@"); return u.partition(":")[2] or None if a else None
    def geturl(self): return urlunparse(self) if len(self) == 6 else urlunsplit(self)
class SplitResult(_Net, _nt("SplitResult", "scheme netloc path query fragment", module="urllib.parse")): pass
class ParseResult(_Net, _nt("ParseResult", "scheme netloc path params query fragment", module="urllib.parse")): pass
def urlsplit(url, scheme="", allow_fragments=True):
    url = url.lstrip(" ").replace("\n", "").replace("\r", "").replace("\t", ""); net = q = f = ""; m = _re.match(r"([a-zA-Z][a-zA-Z0-9+.-]*):(.*)$", url)
    if m: scheme, url = m[1].lower(), m[2]
    if url[:2] == "//": n = _re.search(r"[/?#]", url[2:]); i = n.start() + 2 if n else len(url); net, url = url[2:i], url[i:]
    if allow_fragments and "#" in url: url, _, f = url.partition("#")
    if "?" in url: url, _, q = url.partition("?")
    return SplitResult(scheme, net, url, q, f)
def urlparse(url, scheme="", allow_fragments=True):
    s, n, p, q, f = urlsplit(url, scheme, allow_fragments); i = p.rfind(";", p.rfind("/") + 1); par = ""
    if i >= 0 and s in ("", "http", "https", "ftp"): p, par = p[:i], p[i + 1:]
    return ParseResult(s, n, p, par, q, f)
def urlunsplit(t):
    s, n, p, q, f = t
    if n: p = "//" + n + ("/" if p and p[0] != "/" else "") + p
    return (s + ":" if s else "") + p + ("?" + q if q else "") + ("#" + f if f else "")
def urlunparse(t): s, n, p, par, q, f = t; return urlunsplit((s, n, p + (";" + par if par else ""), q, f))
def urldefrag(u): a, _, b = u.partition("#"); return a, b
def urljoin(base, url, allow_fragments=True):
    if not base: return url
    if not url: return base
    b, u = urlsplit(base), urlsplit(url, urlsplit(base).scheme)
    if u.scheme != b.scheme: return url
    if u.netloc: return urlunsplit(u)
    if not u.path: return urlunsplit((b.scheme, b.netloc, b.path, u.query or b.query, u.fragment))
    p = u.path if u.path.startswith("/") else b.path.rpartition("/")[0] + "/" + u.path; out = []
    for x in p.split("/")[1:] if p.startswith("/") else p.split("/"):
        if x == "..": out[-1:] = []
        elif x != ".": out.append(x)
    if p.split("/")[-1] in (".", ".."): out.append("")
    return urlunsplit((b.scheme, b.netloc, "/" + "/".join(out), u.query, u.fragment))
`;Ke.pickle=String.raw`
# Not the real format on the inside: a small readable one with the same behaviour, also the dangerous one: an object can name a function that load() calls.
import json as _j, sys as _sys
class PickleError(Exception): pass
class PicklingError(PickleError): pass
class UnpicklingError(PickleError): pass
HIGHEST_PROTOCOL = 5; DEFAULT_PROTOCOL = 4
def _name(f): return [f.__module__, getattr(f, "__qualname__", f.__name__)]
def _e(o):
    t = type(o)
    if o is None or t in (bool, int, float, str): return o
    if t is bytes: return {"b": o.hex()}
    if t in (list, tuple, set, frozenset): return {t.__name__[0]: [_e(x) for x in o]}
    if t is dict: return {"d": [[_e(k), _e(v)] for k, v in o.items()]}
    if isinstance(o, type) or callable(o) and hasattr(o, "__name__"):
        if o.__name__ == "<lambda>": raise PicklingError(f"Can't pickle {o!r}: attribute lookup <lambda> on {o.__module__} failed")
        return {"g": _name(o)}
    r = getattr(o, "__reduce__", None)
    if r is not None: f, a = r()[:2]; return {"r": [_name(f), _e(a)]}
    if t.__name__ in ("TextIOWrapper", "BufferedReader", "BufferedWriter", "generator", "module", "lock"): raise TypeError(f"cannot pickle {t.__name__!r} {'object' if t.__name__ != 'TextIOWrapper' else 'instances'}")
    s = o.__getstate__() if "__getstate__" in dir(t) else getattr(o, "__dict__", {}); return {"o": [_name(t), _e(s), _e(o.args) if isinstance(o, BaseException) else None]}
def dumps(obj, protocol=None, **k): return b"\x80\x04\x95" + _j.dumps(_e(obj), separators=(",", ":")).encode() + b"."
def dump(obj, file, protocol=None, **k): file.write(dumps(obj))
class Unpickler:
    def __init__(self, file, **k): self.f = file
    def find_class(self, module, name):
        __import__(module); o = _sys.modules[module]
        for n in name.split("."):
            if not hasattr(o, n): raise AttributeError(f"Can't get attribute {name!r} on {_sys.modules[module]!r}")
            o = getattr(o, n)
        return o
    def persistent_load(self, pid): raise UnpicklingError("unsupported persistent id encountered")
    def load(self):
        b = self.f.read()
        if not b: raise EOFError("Ran out of input")
        if not b.startswith(b"\x80\x04\x95"): raise UnpicklingError(f"invalid load key, {chr(b[0])!r}.")
        return self._d(_j.loads(b[3:-1].decode()))
    def _d(self, x):
        if not isinstance(x, dict): return x
        (k, v), = x.items()
        if k == "b": return bytes.fromhex(v)
        if k in "ltsf": return {"l": list, "t": tuple, "s": set, "f": frozenset}[k](self._d(i) for i in v)
        if k == "d": return {self._d(a): self._d(b) for a, b in v}
        if k == "g": return self.find_class(*v)
        if k == "r": return self.find_class(*v[0])(*self._d(v[1]))
        c = self.find_class(*v[0]); o = c.__new__(c); s = self._d(v[1])
        if v[2] is not None: o.args = self._d(v[2])
        if hasattr(o, "__setstate__"): o.__setstate__(s)
        else: o.__dict__.update(s)
        return o
def loads(data, **k):
    import io
    return Unpickler(io.BytesIO(data)).load()
def load(file, **k): return Unpickler(file).load()
class Pickler:
    def __init__(self, file, protocol=None, **k): self.f = file
    def dump(self, o): dump(o, self.f)
`;Ke.calendar=String.raw`
import datetime as _d
month_name = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; month_abbr = [m[:3] for m in month_name]; day_name = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]; day_abbr = [d[:3] for d in day_name]
def isleap(y): return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
def weekday(y, m, d): return _d.date(y, m, d).weekday()
def monthrange(y, m): return weekday(y, m, 1), 29 if m == 2 and isleap(y) else [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
def monthcalendar(y, m): f, n = monthrange(y, m); L = [0] * f + list(range(1, n + 1)); L += [0] * (-len(L) % 7); return [L[i:i + 7] for i in range(0, len(L), 7)]
def month(y, m, w=0, l=0): return f"{month_name[m]} {y}".center(20).rstrip() + "\nMo Tu We Th Fr Sa Su\n" + "".join(" ".join(f"{d:2d}" if d else "  " for d in wk).rstrip() + "\n" for wk in monthcalendar(y, m))
def prmonth(y, m, w=0, l=0): print(month(y, m), end="")
def timegm(t): return int(_d.datetime(*t[:6]).timestamp())
`;Ke.difflib=String.raw`
from difflib_ import _lcs
from _tools import closest as _c
def ndiff(a, b): from difflib_ import lines; yield from lines(list(a), list(b)).split("\n")
def get_close_matches(word, possibilities, n=3, cutoff=0.6): r = [(SequenceMatcher(None, p, word).ratio(), p) for p in possibilities]; return [p for s, p in sorted([x for x in r if x[0] >= cutoff], reverse=True)[:n]]
class SequenceMatcher:
    def __init__(self, isjunk=None, a="", b="", autojunk=True): self.a = a; self.b = b
    def ratio(self): t = len(self.a) + len(self.b); return 2.0 * sum(1 for o in _lcs(self.a, self.b) if o[0] == " ") / t if t else 1.0
def unified_diff(a, b, fromfile="", tofile="", fromfiledate="", tofiledate="", n=3, lineterm="\n"):
    ops = _lcs(list(a), list(b)); ch = [i for i, o in enumerate(ops) if o[0] != " "]
    if not ch: return
    yield f"--- {fromfile}{lineterm}"; yield f"+++ {tofile}{lineterm}"; groups = []
    for i in ch:
        if groups and i - groups[-1][1] <= 2 * n: groups[-1][1] = i
        else: groups.append([i, i])
    for s, e in groups:
        s = max(0, s - n); e = min(len(ops), e + n + 1); G = ops[s:e]; la = sum(1 for o in G if o[0] != "+"); lb = sum(1 for o in G if o[0] != "-"); r = lambda st, l: f"{st + (1 if l else 0)}" + (f",{l}" if l != 1 else "")
        yield f"@@ -{r(G[0][1], la)} +{r(G[0][2], lb)} @@{lineterm}"
        for k, i, j in G: yield k + (b[j] if k == "+" else a[i])
`;Ke.http=String.raw`
from enum import IntEnum as _I
class HTTPStatus(_I):
    CONTINUE = 100; OK = 200; CREATED = 201; ACCEPTED = 202; NO_CONTENT = 204; PARTIAL_CONTENT = 206; MOVED_PERMANENTLY = 301; FOUND = 302; SEE_OTHER = 303; NOT_MODIFIED = 304; TEMPORARY_REDIRECT = 307; PERMANENT_REDIRECT = 308; BAD_REQUEST = 400; UNAUTHORIZED = 401; PAYMENT_REQUIRED = 402; FORBIDDEN = 403; NOT_FOUND = 404; METHOD_NOT_ALLOWED = 405; REQUEST_TIMEOUT = 408; CONFLICT = 409; GONE = 410; LENGTH_REQUIRED = 411; UNPROCESSABLE_ENTITY = 422; UNAVAILABLE_FOR_LEGAL_REASONS = 451; IM_A_TEAPOT = 418; TOO_MANY_REQUESTS = 429; INTERNAL_SERVER_ERROR = 500; NOT_IMPLEMENTED = 501; BAD_GATEWAY = 502; SERVICE_UNAVAILABLE = 503; GATEWAY_TIMEOUT = 504
    @property
    def phrase(self): return {200: "OK", 418: "I'm a Teapot"}.get(self.value, self.name.replace("_", " ").title())
__path__ = []
`;Ke["http.client"]=String.raw`
from _http import request as _req
import io as _io
class HTTPException(Exception): pass
class BadStatusLine(HTTPException): pass
class RemoteDisconnected(ConnectionResetError, BadStatusLine): pass
class IncompleteRead(HTTPException): pass
class HTTPMessage:
    def __init__(self, L): self._h = L
    def get(self, k, d=None): return next((v for n, v in self._h if n.lower() == k.lower()), d)
    def get_all(self, k, d=None): return [v for n, v in self._h if n.lower() == k.lower()] or d
    __getitem__ = get
    def __contains__(self, k): return self.get(k) is not None
    def items(self): return list(self._h)
    def keys(self): return [k for k, v in self._h]
    def values(self): return [v for k, v in self._h]
    def __iter__(self): return iter(self.keys())
    def __len__(self): return len(self._h)
    def get_content_type(self): return self.get("Content-Type", "text/plain").split(";")[0].strip().lower()
    def get_content_charset(self, d=None): c = self.get("Content-Type", ""); return c.partition("charset=")[2].strip('"') or d
    def __str__(self): return "".join(f"{k}: {v}\n" for k, v in self._h) + "\n"
class HTTPResponse(_io.BytesIO):
    def __init__(self, status, reason, headers, body, url=""): super().__init__(body); self.status = self.code = status; self.reason = self.msg = reason; self.headers = self.msg = HTTPMessage(headers); self.url = url; self.version = 11
    def getheader(self, k, d=None): return self.headers.get(k, d)
    def getheaders(self): return self.headers.items()
    def info(self): return self.headers
    def geturl(self): return self.url
    def getcode(self): return self.status
    def __repr__(self): return "<http.client.HTTPResponse object at 0x7f1a2c40d0f0>"
def _call(method, host, port, path, headers, body, timeout, tls):
    if isinstance(body, str): body = body.encode("iso-8859-1")
    h = {k: str(v) for k, v in headers.items()}
    if body is not None and not any(k.lower() == "content-length" for k in h): h["Content-Length"] = str(len(body))
    r = _req(method, host, port, path or "/", [(k, v) for k, v in h.items()], body, timeout, tls)
    if r[0] == "bad": raise BadStatusLine(r[1]) if r[1] else RemoteDisconnected("Remote end closed connection without response")
    if r[0] == "notls": raise OSError("[SSL: WRONG_VERSION_NUMBER] wrong version number (_ssl.c:1000)")
    if r[0] == "tls": return (400, "Bad Request", [("Server", "nginx/1.24.0 (Ubuntu)"), ("Content-Type", "text/html")], b"<h1>400 Bad Request</h1>\nThe plain HTTP request was sent to HTTPS port\n")
    return r
class HTTPConnection:
    default_port = 80; _tls = False
    def __init__(self, host, port=None, timeout=None, **k):
        if port is None and ":" in host: host, _, port = host.partition(":")
        self.host = host; self.port = int(port or self.default_port); self.timeout = timeout; self._r = None
    def connect(self): pass
    def request(self, method, url, body=None, headers={}, **k):
        try: self._r = _call(method, self.host, self.port, url, {"Host": self.host, "Accept-Encoding": "identity", **headers}, body, self.timeout, self._tls)
        except TimeoutError: raise TimeoutError("timed out") from None
    def getresponse(self):
        if self._r is None: raise HTTPException("Idle")
        r = HTTPResponse(*self._r); self._r = None; return r
    def close(self): pass
class HTTPSConnection(HTTPConnection): default_port = 443; _tls = True
`;Ke["urllib.error"]=String.raw`
class URLError(OSError):
    def __init__(self, reason, filename=None): self.args = reason,; self.reason = reason
    def __str__(self): return f"<urlopen error {self.reason}>"
class HTTPError(URLError):
    def __init__(self, url, code, msg, hdrs, fp): self.code = self.status = code; self.msg = self.reason = msg; self.hdrs = self.headers = hdrs; self.fp = fp; self.filename = self.url = url; self.args = ()
    def __str__(self): return f"HTTP Error {self.code}: {self.msg}"
    def __repr__(self): return f"<HTTPError {self.code}: {self.msg!r}>"
    def read(self, n=-1): return self.fp.read(n)
    def getcode(self): return self.code
    def info(self): return self.headers
    def close(self): pass
    def __enter__(self): return self
    def __exit__(self, *a): pass
`;Ke["urllib.request"]=String.raw`
from http.client import _call, HTTPResponse as _R
from urllib.error import URLError, HTTPError
from urllib.parse import urlsplit as _s, urljoin as _j, quote, unquote, urlencode
from _tools import trail as _t
class Request:
    def __init__(self, url, data=None, headers={}, origin_req_host=None, unverifiable=False, method=None):
        self.full_url = url; self.data = data; self.headers = {k.capitalize(): v for k, v in headers.items()}; self.method = method; u = _s(url); self.type = u.scheme; self.host = u.netloc; self.selector = (u.path or "/") + ("?" + u.query if u.query else "")
        if not u.scheme: raise ValueError(f"unknown url type: {url!r}")
    def add_header(self, k, v): self.headers[k.capitalize()] = v
    def get_header(self, k, d=None): return self.headers.get(k, d)
    def has_header(self, k): return k in self.headers
    def header_items(self): return list(self.headers.items())
    def get_method(self): return self.method or ("POST" if self.data is not None else "GET")
    def get_full_url(self): return self.full_url
_OPEN = [("urllib/request.py", 215, "urlopen", "return opener.open(url, data, timeout)", "opener.open(url, data, timeout)"), ("urllib/request.py", 515, "open", "response = self._open(req, data)", "self._open(req, data)")]
_FAIL = [("urllib/request.py", 215, "urlopen", "return opener.open(url, data, timeout)", "opener.open(url, data, timeout)"), ("urllib/request.py", 521, "open", "response = meth(req, response)", "meth(req, response)"), ("urllib/request.py", 630, "http_response", "response = self.parent.error("), ("urllib/request.py", 559, "error", "return self._call_chain(*args)", "self._call_chain(*args)"), ("urllib/request.py", 639, "http_error_default", "raise HTTPError(req.full_url, code, msg, hdrs, fp)")]
def urlopen(url, data=None, timeout=None, *, context=None, **k):
    r = Request(url) if isinstance(url, str) else url
    if data is not None: r.data = data
    if isinstance(r.data, str): raise TypeError("POST data should be bytes, an iterable of bytes, or a file object. It cannot be of type str.")
    m = r.get_method(); target = r.full_url; body = r.data; n = 0
    while True:
        u = _s(target)
        if u.scheme not in ("http", "https"):
            raise _t(URLError(f"unknown url type: {u.scheme}"), _OPEN)
        h = {"Accept-encoding": "identity", "Host": u.netloc, "User-agent": "Python-urllib/3.12", **r.headers}
        if body is not None: h.setdefault("Content-type", "application/x-www-form-urlencoded")
        try: s, reason, hs, b = _call(m, u.hostname or "", u.port or (443 if u.scheme == "https" else 80), (u.path or "/") + ("?" + u.query if u.query else ""), h, body, timeout, u.scheme == "https")
        except OSError as e:
            if isinstance(e, TimeoutError) and "read" in str(e): raise TimeoutError("timed out") from None
            raise _t(URLError(_t(e, [("urllib/request.py", 1344, "do_open", "h.request(req.get_method(), req.selector, req.data, headers,"), ("http/client.py", 1331, "request", "self._send_request(method, url, body, headers, encode_chunked)"), ("socket.py", 837, "create_connection", "sock.connect(sa)")])), _OPEN + [("urllib/request.py", 1347, "do_open", "raise URLError(err)")])
        resp = _R(s, reason, hs, b, target); loc = resp.headers.get("Location")
        if s in (301, 302, 303, 307, 308) and loc and m in ("GET", "HEAD", "POST"):
            n += 1
            if n > 10: raise HTTPError(target, s, "The HTTP server returned a redirect error that would lead to an infinite loop.\nThe last 30x error message was:\n" + reason, resp.headers, resp)
            target = _j(target, loc)
            if s < 307: body = None; m = "GET" if m == "POST" else m
            continue
        if not 200 <= s < 300: raise _t(HTTPError(target, s, reason, resp.headers, resp), _FAIL)
        return resp
def urlretrieve(url, filename=None, *a):
    r = urlopen(url)
    with open(filename, "wb") as f: f.write(r.read())
    return filename, r.headers
def build_opener(*h):
    class O:
        addheaders = []
        def open(self, u, data=None, timeout=None): return urlopen(u, data, timeout)
    return O()
`;Ke["html.parser"]=String.raw`
import re as _re
from html import unescape as _un
_tag = _re.compile(r"<(/?)([a-zA-Z][^\s/>]*)((?:[^>\"']|\"[^\"]*\"|'[^']*')*)>")
_attr = _re.compile(r"([^\s=/\"'>]+)(?:\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s\"'>]+))?")
class HTMLParser:
    """Find tags and other markup and call handler functions."""
    CDATA_CONTENT_ELEMENTS = ("script", "style")
    def __init__(self, *, convert_charrefs=True): self.convert_charrefs = convert_charrefs; self.reset()
    def reset(self): self.rawdata = ""; self._line = 1; self._off = 0; self._raw = None; self._last = ""
    def getpos(self): return self._line, self._off
    def get_starttag_text(self): return self._last
    def close(self): self._go(True)
    def feed(self, data): self.rawdata += data; self._go(False)
    def _text(self, s):
        if s: self.handle_data(s if self._raw or not self.convert_charrefs else _un(s))
    def _move(self, s):
        n = s.count("\n")
        if n: self._line += n; self._off = len(s) - s.rfind("\n") - 1
        else: self._off += len(s)
    def _go(self, end):
        d = self.rawdata; i = 0
        while i < len(d):
            j = d.find("</" + self._raw, i) if self._raw else d.find("<", i)
            if j < 0:
                if end or not self._raw: self._text(d[i:]); self._move(d[i:]); i = len(d)
                break
            self._text(d[i:j]); self._move(d[i:j]); i = j
            if d.startswith("<!--", i):
                k = d.find("-->", i + 4)
                if k < 0: break
                self.handle_comment(d[i + 4:k]); k += 3
            elif d.startswith("<!", i) or d.startswith("<?", i):
                k = d.find(">", i)
                if k < 0: break
                (self.handle_decl if d[i + 1] == "!" else self.handle_pi)(d[i + 2:k]); k += 1
            else:
                m = _tag.match(d, i)
                if not m:
                    if d.find(">", i) < 0 and not end and _re.match(r"</?[a-zA-Z]", d[i:]): break
                    self._text("<"); k = i + 1
                else:
                    k = m.end(); name = m[2].lower()
                    if m[1]: self._raw = None; self.handle_endtag(name)
                    else:
                        self._last = m[0]; rest = m[3]; at = [(a.lower(), None if v is None or v == "" and "=" not in rest else _un(v[1:-1] if v[:1] in "\"'" and v else v)) for a, v in ((x[1], x[2]) for x in _attr.finditer(rest))]
                        if rest.rstrip().endswith("/"): self.handle_startendtag(name, at)
                        else:
                            self.handle_starttag(name, at)
                            if name in self.CDATA_CONTENT_ELEMENTS: self._raw = name
            self._move(d[i:k]); i = k
        self.rawdata = d[i:]
    def handle_startendtag(self, tag, attrs): self.handle_starttag(tag, attrs); self.handle_endtag(tag)
    def handle_starttag(self, tag, attrs): pass
    def handle_endtag(self, tag): pass
    def handle_data(self, data): pass
    def handle_comment(self, data): pass
    def handle_decl(self, decl): pass
    def handle_pi(self, data): pass
`;Ke.requests=String.raw`
import json as _json, time as _time, datetime as _dt
from http.client import _call, HTTPException as _HE
from urllib.parse import urlsplit as _s, urlencode as _q, urljoin as _j, urlunsplit as _u
from base64 import b64encode as _b
__version__ = "2.31.0"
class RequestException(IOError):
    def __init__(self, *a, response=None, request=None): super().__init__(*a); self.response = response; self.request = request
class HTTPError(RequestException): pass
class ConnectionError(RequestException): pass
class Timeout(RequestException): pass
class ConnectTimeout(ConnectionError, Timeout): pass
class ReadTimeout(Timeout): pass
class TooManyRedirects(RequestException): pass
class MissingSchema(RequestException, ValueError): pass
class InvalidSchema(RequestException, ValueError): pass
class InvalidURL(RequestException, ValueError): pass
class SSLError(ConnectionError): pass
class JSONDecodeError(RequestException, _json.JSONDecodeError):
    def __init__(self, msg, doc, pos): self._j = msg, doc, pos; l = doc.count("\n", 0, pos) + 1; c = pos - doc.rfind("\n", 0, pos); RequestException.__init__(self, f"{msg}: line {l} column {c} (char {pos})")
    msg = property(lambda s: s._j[0]); doc = property(lambda s: s._j[1]); pos = property(lambda s: s._j[2]); lineno = property(lambda s: s._j[1].count("\n", 0, s._j[2]) + 1); colno = property(lambda s: s._j[2] - s._j[1].rfind("\n", 0, s._j[2]))
for _c in (RequestException, HTTPError, ConnectionError, Timeout, ConnectTimeout, ReadTimeout, TooManyRedirects, MissingSchema, InvalidSchema, InvalidURL, SSLError, JSONDecodeError): _c.__module__ = "requests.exceptions"
class CaseInsensitiveDict:
    def __init__(self, items=()): self._d = {k.lower(): (k, v) for k, v in items}
    def __getitem__(self, k): return self._d[k.lower()][1]
    def __setitem__(self, k, v): self._d[k.lower()] = (k, v)
    def get(self, k, d=None): return self._d.get(k.lower(), (k, d))[1]
    def __contains__(self, k): return k.lower() in self._d
    def items(self): return list(self._d.values())
    def keys(self): return [k for k, v in self._d.values()]
    def values(self): return [v for k, v in self._d.values()]
    def update(self, o):
        for k, v in o.items(): self[k] = v
    def __iter__(self): return iter(self.keys())
    def __len__(self): return len(self._d)
    def __repr__(self): return repr(dict(self._d.values()))
class PreparedRequest:
    def __init__(self, method, url, headers, body): self.method = method; self.url = url; self.headers = headers; self.body = body
    def __repr__(self): return f"<PreparedRequest [{self.method}]>"
class Response:
    def __init__(self, status, reason, headers, body, url): self.status_code = status; self.reason = reason; self.headers = CaseInsensitiveDict(headers); self.content = body; self.url = url; self.history = []; self.encoding = "utf-8" if "utf-8" in self.headers.get("Content-Type", "") else "ISO-8859-1" if "text" in self.headers.get("Content-Type", "") else None; self.elapsed = _dt.timedelta(0); self.request = None; self.cookies = {}
    @property
    def text(self): return self.content.decode(self.encoding or "utf-8", "replace")
    @property
    def ok(self): return self.status_code < 400
    @property
    def is_redirect(self): return "location" in self.headers and self.status_code in (301, 302, 303, 307, 308)
    def json(self, **k):
        try: return _json.loads(self.text, **k)
        except _json.JSONDecodeError as e: raise JSONDecodeError(e.msg, e.doc, e.pos)
    def iter_lines(self): return iter(self.content.splitlines())
    def iter_content(self, n=1): return iter([self.content[i:i + n] for i in range(0, len(self.content), n)])
    def raise_for_status(self):
        if 400 <= self.status_code < 600: raise HTTPError(f"{self.status_code} {'Client' if self.status_code < 500 else 'Server'} Error: {self.reason} for url: {self.url}", response=self)
    def close(self): pass
    def __bool__(self): return self.ok
    def __enter__(self): return self
    def __exit__(self, *a): pass
    def __repr__(self): return f"<Response [{self.status_code}]>"
class Session:
    def __init__(self): self.headers = CaseInsensitiveDict([("User-Agent", "python-requests/" + __version__), ("Accept-Encoding", "gzip, deflate"), ("Accept", "*/*"), ("Connection", "keep-alive")]); self.auth = None; self.cookies = {}; self.params = {}; self.verify = True
    def __enter__(self): return self
    def __exit__(self, *a): pass
    def close(self): pass
    def request(self, method, url, params=None, data=None, headers=None, cookies=None, files=None, auth=None, timeout=None, allow_redirects=True, proxies=None, hooks=None, stream=None, verify=None, cert=None, json=None):
        u = _s(url)
        if not u.scheme: raise MissingSchema(f"Invalid URL {url!r}: No scheme supplied. Perhaps you meant https://{url}?")
        if u.scheme not in ("http", "https"): raise InvalidSchema(f"No connection adapters were found for {url!r}")
        if not u.hostname: raise InvalidURL(f"Invalid URL {url!r}: No host supplied")
        q = "&".join(x for x in (u.query, _q(params, doseq=True) if isinstance(params, (dict, list)) else params or "") if x); target = _u((u.scheme, u.netloc, u.path or "/", q, u.fragment)); h = dict(self.headers.items()); h.update(headers or {}); body = None
        if json is not None: body = _json.dumps(json).encode(); h.setdefault("Content-Type", "application/json")
        elif data is not None: body = data.encode() if isinstance(data, str) else data if isinstance(data, bytes) else _q(data, doseq=True).encode(); (isinstance(data, (str, bytes)) or h.setdefault("Content-Type", "application/x-www-form-urlencoded"))
        a = auth or self.auth
        if a: h["Authorization"] = "Basic " + _b(f"{a[0]}:{a[1]}".encode()).decode()
        ck = {**self.cookies, **(cookies or {})}
        if ck: h["Cookie"] = "; ".join(f"{k}={v}" for k, v in ck.items())
        hist = []; t = timeout[0] if isinstance(timeout, tuple) else timeout; t0 = _time.perf_counter()
        while True:
            u = _s(target); port = u.port or (443 if u.scheme == "https" else 80); path = (u.path or "/") + ("?" + u.query if u.query else ""); pool = f"HTTP{'S' if u.scheme == 'https' else ''}ConnectionPool(host={u.hostname!r}, port={port})"; obj = f"<urllib3.connection.HTTP{'S' if u.scheme == 'https' else ''}Connection object at 0x7f1a2c40d0f0>"
            try: s, reason, hs, b = _call(method, u.hostname, port, path, {"Host": u.netloc, **h}, body, t, u.scheme == "https")
            except TimeoutError as e: raise ConnectTimeout(f"{pool}: Max retries exceeded with url: {path} (Caused by ConnectTimeoutError({obj}, 'Connection to {u.hostname} timed out. (connect timeout={t})'))") if "read" not in str(e) else ReadTimeout(f"{pool}: Read timed out. (read timeout={t})")
            except _HE as e: raise ConnectionError(("Connection aborted.", e))
            except OSError as e:
                w = f"NameResolutionError(\"{obj}: Failed to resolve {u.hostname!r} ({e})\")" if type(e).__name__ == "gaierror" else f"NewConnectionError('{obj}: Failed to establish a new connection: {e}')"
                raise ConnectionError(f"{pool}: Max retries exceeded with url: {path} (Caused by {w})")
            r = Response(s, reason, hs, b, target); r.request = PreparedRequest(method, target, CaseInsensitiveDict(list(h.items())), body); r.elapsed = _dt.timedelta(seconds=_time.perf_counter() - t0); c = r.headers.get("Set-Cookie")
            if c: k, _, v = c.split(";")[0].partition("="); self.cookies[k] = v; r.cookies = {k: v}
            if r.is_redirect and allow_redirects:
                if len(hist) >= 30: raise TooManyRedirects("Exceeded 30 redirects.")
                hist.append(r); target = _j(target, r.headers["Location"])
                if s < 307 and method != "HEAD": method = "GET"; body = None
                continue
            r.history = hist; return r
    def get(self, url, **k): return self.request("GET", url, **k)
    def post(self, url, data=None, json=None, **k): return self.request("POST", url, data=data, json=json, **k)
    def put(self, url, data=None, **k): return self.request("PUT", url, data=data, **k)
    def patch(self, url, data=None, **k): return self.request("PATCH", url, data=data, **k)
    def delete(self, url, **k): return self.request("DELETE", url, **k)
    def options(self, url, **k): return self.request("OPTIONS", url, **k)
    def head(self, url, **k): k.setdefault("allow_redirects", False); return self.request("HEAD", url, **k)
def request(method, url, **k): return Session().request(method, url, **k)
def get(url, params=None, **k): return request("GET", url, params=params, **k)
def post(url, data=None, json=None, **k): return request("POST", url, data=data, json=json, **k)
def put(url, data=None, **k): return request("PUT", url, data=data, **k)
def patch(url, data=None, **k): return request("PATCH", url, data=data, **k)
def delete(url, **k): return request("DELETE", url, **k)
def head(url, **k): k.setdefault("allow_redirects", False); return request("HEAD", url, **k)
def options(url, **k): return request("OPTIONS", url, **k)
class codes: ok = 200; created = 201; not_found = 404; forbidden = 403; unauthorized = 401
import sys as _sys
exceptions = type(_sys)("requests.exceptions")
for _c in (RequestException, HTTPError, ConnectionError, Timeout, ConnectTimeout, ReadTimeout, TooManyRedirects, MissingSchema, InvalidSchema, InvalidURL, SSLError, JSONDecodeError): setattr(exceptions, _c.__name__, _c)
_sys.modules["requests.exceptions"] = exceptions; __path__ = []
`;var xo=Ke;var wa={};$n(wa,{BufRW:()=>Ls,BufReader:()=>Cs,BufWriter:()=>Hs,BytesIO:()=>Dr,StringIO:()=>er,TextIO:()=>us,Unsupported:()=>Qt,asData:()=>Eo,guardFS:()=>zt,nodeBytes:()=>Mr,open:()=>ka,pathStr:()=>Os,stream:()=>ba});var Qt=it("UnsupportedOperation","io",k.OSError);Qt.bases.push(k.ValueError);Qt.mro.splice(2,0);Qt.mro=[Qt,k.OSError,k.ValueError,k.Exception,k.BaseException,k.object];var $s=t=>{let e=k.Exception.alloc(Qt,[t]);throw new D(e)},Os=(t,e,s="expected str, bytes or os.PathLike object, not ")=>{let r=T(t);if(typeof r=="string")return r;if(t instanceof q)return Ot(t.b);let n=t!==null&&typeof t=="object"&&e?e.getattr(t,"__fspath__",j):j;if(n!==j)return Os(e.callSync(n,[]),e);m("TypeError",s+I(t))},zt=(t,e,s)=>{try{return t()}catch(r){throw r instanceof pt&&Ne(r.code,e,s),r}},Rr=t=>{if(t instanceof q||t instanceof ne)return t.b;m("TypeError",`a bytes-like object is required, not '${I(t)}'`)},Eo=t=>{let e=!1;for(let r=0;r<t.length;r++)if(t[r]===0){e=!0;break}if(!e)try{return{data:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(t),bin:!1}}catch{}let s="";for(let r=0;r<t.length;r+=8192)s+=String.fromCharCode(...t.subarray(r,r+8192));return{data:s,bin:!0}},Mr=t=>{let e=t.dyn?t.dyn():t.data;return t.bin?Ln({...t,data:e}):new TextEncoder().encode(e)},ut=t=>{t.closed&&m("ValueError","I/O operation on closed file.")};function No(t){!t.node||t.dirty||t.node.dyn||t.node.data!==t.raw&&(t.raw=t.node.data,t.s=vo(t))}function vo(t){let e=t.node,s=e.dyn?e.dyn():e.data,r=!e.bin&&/^utf-?8$/i.test(t.enc)?s:Ot(Mr(e),t.enc,t.errors);return t.nl===null&&r.includes("\r")&&(r=r.replace(/\r\n?/g,`
`)),r}function To(t,e){if(ut(t),t.w||$s("not writable"),t.nl===`\r
`&&(e=e.replace(/\n/g,`\r
`)),/^utf-?8$/i.test(t.enc)?/[\ud800-\udfff]/.test(e)&&wt(e,"utf-8",t.errors):wt(e,t.enc,t.errors),t.sink){t.sink(e);return}t.app&&(t.p=t.s.length),t.s=t.p===t.s.length?t.s+e:t.s.slice(0,t.p)+e+t.s.slice(t.p+e.length),t.p+=e.length,t.dirty=!0,t.add=(t.add??"")+e,(t.lb&&e.includes(`
`)||t.add.length>8192)&&t.flush()}function ha(t){if(!(!t.dirty||!t.node&&!t.path)){if(t.app&&t.host){let e=t.add??"";e&&t.host.save(t.path,e,{append:!0,node:t.node,enc:t.enc,shown:t.name})}else t.host?.save(t.path,t.s,{node:t.node,enc:t.enc,shown:t.name});t.dirty=!1,t.add="",t.node&&(t.raw=t.node.data)}}var Fr=(t,e)=>{ut(t),t[e]||$s(e==="r"?"not readable":"not writable")},Tn=t=>{Fr(t,"r");let e=t.s.indexOf(`
`,t.p);e<0&&(No(t),e=t.s.indexOf(`
`,t.p));let s=e<0?t.s.slice(t.p):t.s.slice(t.p,e+1);return t.p+=s.length,s},Sn=function*(t,e){let s=[];if(t.tty){for(;;){let r=yield*t.askLine("",e);if(r===null)break;s.push(r+`
`)}return s}for(;;){let r=Tn(t);if(!r)break;s.push(r)}return s},So={close:["",([t],e)=>(t.closed||(t.flush?.(),t.closed=!0,e.host.files?.delete(t)),null)],flush:["",([t])=>(ut(t),t.flush?.(),null)],readable:["",([t])=>!!t.r],writable:["",([t])=>!!t.w],seekable:["",([t])=>!t.sink&&!t.tty],isatty:["",([t])=>!!t.tty],fileno:["",([t])=>(t.fd===void 0&&$s("fileno"),t.fd)],__enter__:["",([t])=>(ut(t),t)],__exit__:["*a",([t],e)=>(t.closed||(t.flush?.(),t.closed=!0,e.host.files?.delete(t)),null)],__iter__:["",([t])=>(ut(t),t)],tell:["",([t])=>(ut(t),t.bytes?t.p:t.p===0?0:new TextEncoder().encode(t.s.slice(0,t.p)).length)]},Ao=["offset whence=0 /",([t,e,s])=>{ut(t);let r=t.bytes?t.b.length:t.s.length;return!t.bytes&&s!==0&&e!==0&&$s(`can't do nonzero ${s===1?"cur":"end"}-relative seeks`),s===0&&e<0&&m("ValueError",`negative seek value ${e}`),t.p=s===0?z(e):s===1?t.p+z(e):r+z(e),t.p=Math.max(0,t.bytes?t.p:Math.min(r,t.p)),t.p}],Po={...So,seek:Ao,read:["size=-1 /",function*([t,e],s){if(Fr(t,"r"),t.tty)return(yield*Sn(t,s)).join("");if(e===null||e<0){No(t);let i=t.s.slice(t.p);return t.p=t.s.length,i}let r=t.p+z(e);/[\ud800-\udfff]/.test(t.s.slice(t.p,r))&&(r=t.p+[...t.s.slice(t.p)].slice(0,z(e)).join("").length);let n=t.s.slice(t.p,r);return t.p+=n.length,n}],readline:["size=-1 /",function*([t,e],s){if(ut(t),t.tty){let i=yield*t.askLine("",s);return i===null?"":i+`
`}let r=t.p,n=Tn(t);return e>=0&&n.length>e?(t.p=r+e,n.slice(0,e)):n}],readlines:["hint=-1 /",function*([t],e){return Fr(t,"r"),V(yield*Sn(t,e))}],__next__:["",function*([t],e){if(t.tty){let r=yield*t.askLine("",e);return r===null&&m("StopIteration"),r+`
`}let s=Tn(t);return s||m("StopIteration"),s}],write:["s /",([t,e])=>{let s=T(e);return typeof s!="string"&&m("TypeError",`write() argument must be str, not ${I(e)}`),t.put(s),[...s].length===s.length?s.length:[...s].length}],writelines:["lines /",function*([t,e],s){for(let r of yield*s.toArr(e))typeof T(r)!="string"&&m("TypeError",`write() argument must be str, not ${I(r)}`),t.put(T(r));return null}],truncate:["size=None /",([t,e])=>(Fr(t,"w"),t.s=t.s.slice(0,e??t.p),t.dirty=!0,t.app=!1,t.flush?.(),t.s.length)],reconfigure:["**kw",()=>null],detach:["",([t])=>t]},us=we("TextIOWrapper","_io",{m:Po,get:{closed:t=>!!t.closed,name:t=>t.name??m("AttributeError","'_io.TextIOWrapper' object has no attribute 'name'"),mode:t=>t.mode,encoding:t=>t.enc.replace(/^utf8$/i,"utf-8"),errors:t=>t.errors,newlines:()=>null,buffer:t=>ga(t),line_buffering:t=>!!t.lb}}),ga=t=>t.buf??=Ee(Ls,{bytes:!0,b:new Uint8Array(0),p:0,r:t.r,w:t.w,name:t.name,mode:"wb",fd:t.fd,lazy:t,sinkB:t.w?e=>t.put(Ot(e,"utf-8","replace")):null}),Io=(t,e)=>{if(ut(t),t.w||$s("write"),t.sinkB){t.sinkB(e);return}t.app&&(t.p=t.b.length);let s=Math.max(t.b.length,t.p+e.length);if(s>2e8&&m("MemoryError",""),s>t.b.length||t.shared){let r=new Uint8Array(s);r.set(t.b),t.b=r,t.shared=!1}t.b.set(e,t.p),t.p+=e.length,t.dirty=!0},ya=t=>{!t.dirty||!t.path||(t.host?.save(t.path,t.b,{node:t.node,bytes:!0,shown:t.name}),t.dirty=!1)},vn=t=>{let e=t.p;for(;e<t.b.length&&t.b[e]!==10;)e++;let s=t.b.slice(t.p,Math.min(t.b.length,e+1));return t.p+=s.length,s},qr=function*(t,e){if(t.lazy&&!t.lazy.w&&!t.got){t.got=!0;let s=t.lazy.tty?(yield*Sn(t.lazy,e)).join(""):t.lazy.s.slice(t.lazy.p);t.b=t.lazy.rawB??wt(s)}},ds={...So,seek:Ao,read:["size=-1 /",function*([t,e],s){ut(t),t.r||$s("read"),yield*qr(t,s);let r=t.b.slice(t.p,e===null||e<0?void 0:t.p+z(e));return t.p+=r.length,new q(r)}],readline:["size=-1 /",function*([t],e){return ut(t),yield*qr(t,e),new q(vn(t))}],readlines:["hint=-1 /",function*([t],e){yield*qr(t,e);let s=[];for(;;){let r=vn(t);if(!r.length)break;s.push(new q(r))}return V(s)}],__next__:["",function*([t],e){ut(t),yield*qr(t,e);let s=vn(t);return s.length||m("StopIteration"),new q(s)}],write:["b /",([t,e])=>{typeof T(e)=="string"&&m("TypeError","a bytes-like object is required, not 'str'");let s=Rr(e);return t.putB(s),s.length}],writelines:["lines",([t,e],s)=>{for(let r of s.arr(e))t.putB(Rr(r));return null}],readinto:["b",([t,e])=>{let s=t.b.slice(t.p,t.p+e.b.length);return e.b.set(s),t.p+=s.length,s.length}],truncate:["size=None",([t,e])=>(t.b=t.b.slice(0,e??t.p),t.dirty=!0,t.flush?.(),t.b.length)]};ds.read1=ds.read;ds.peek=["n=0",([t])=>new q(t.b.slice(t.p,t.p+8192))];var An={closed:t=>!!t.closed,name:t=>t.name,mode:t=>t.mode,raw:t=>t},Cs=we("BufferedReader","_io",{m:ds,get:An}),Hs=we("BufferedWriter","_io",{m:ds,get:An}),Ls=we("BufferedRandom","_io",{m:ds,get:An}),jo={...Po,__init__:["initial_value='' newline=None",([t,e])=>(e&&(t.s=T(e),t.p=0),null)],getvalue:["",([t])=>(ut(t),t.s)]};delete jo.fileno;var er=we("StringIO","_io",{m:jo,get:{closed:t=>!!t.closed},make:["initial_value='' newline='\\n'",([t])=>{let e=Ee(er,{s:t===null?"":T(t),p:0,r:!0,w:!0,enc:"utf-8",errors:"surrogatepass",nl:`
`});return e.put=s=>{ut(e),e.s=e.s.slice(0,e.p)+s+e.s.slice(e.p+s.length),e.p+=s.length},e}]}),Dr=we("BytesIO","_io",{free:!0,m:{...ds,__init__:["initial_bytes=None",([t,e])=>(e!==null&&(t.b=Uint8Array.from(Rr(e)),t.p=0),null)],getvalue:["",([t])=>(ut(t),new q(t.b.slice()))],getbuffer:["",([t])=>new q(t.b)]},get:{closed:t=>!!t.closed},make:["initial_bytes=None",([t])=>{let e=Ee(Dr,{bytes:!0,b:t===null?new Uint8Array(0):Uint8Array.from(Rr(t)),p:0,r:!0,w:!0});return e.putB=s=>Io(e,s),e}]});for(let t of[us,Cs,Hs,Ls])t.d.set("__del__",t.d.get("close"));function ba(t,e,s,{sink:r,text:n=null,tty:i=!1,askLine:a=null,rawB:l=null}){let o=Ee(us,{name:`<${e}>`,fd:s,enc:"utf-8",errors:e==="stderr"?"backslashreplace":"strict",nl:null,mode:e==="stdin"?"r":"w",s:n??"",p:0,r:e==="stdin",w:e!=="stdin",sink:r,tty:i,lb:i,rawB:l});return o.put=f=>To(o,f),o.flush=()=>t.flushOut?.(),a&&(o.askLine=a),o.rep=()=>`<_io.TextIOWrapper name='<${e}>' mode='${o.mode}' encoding='utf-8'>`,o}function ka(t,e){let[s,r,,n,i,a]=e,l=t.host;if(Q(s)){let w={0:"stdin",1:"stdout",2:"stderr"}[s];if(w)return l.sys.d.get(w);Ne("EBADF")}let o=s instanceof de&&s.cls.name.endsWith("Path")?Os(s,t):typeof T(s)=="string"?T(s):Os(s,t);typeof r!="string"&&m("TypeError",`open() argument 'mode' must be str, not ${I(r)}`);let f=new Set(r);([...r].some(w=>!"rwxabt+".includes(w))||f.size!==r.length)&&m("ValueError",`invalid mode: '${r}'`);let c=[..."rwxa"].filter(w=>f.has(w));c.length!==1&&m("ValueError",c.length?"must have exactly one of create/read/write/append mode":"Must have exactly one of create/read/write/append mode and at most one plus");let d=f.has("b");d&&f.has("t")&&m("ValueError","can't have text and binary mode at once"),d&&n!==null&&m("ValueError","binary mode doesn't take an encoding argument"),d&&i!==null&&m("ValueError","binary mode doesn't take an errors argument"),d&&a!==null&&m("ValueError","binary mode doesn't take a newline argument"),o.includes("\0")&&m("ValueError","embedded null byte"),o===""&&Ne("ENOENT",""),!d&&n!==null&&wt("",n);let g=c[0],x=f.has("+");l.reap();let E=l.abs(o),h=l.vfs,u=l.who,p=null,y={};if(zt(()=>{if(/^\/dev\/(null|zero|u?random|stdin|stdout|stderr|tty)$/.test(E)){y.dev=E.slice(5);return}try{p=h.get(E,{who:u})}catch(w){if(w.code!=="ENOENT")throw w}if(p?.t==="d")throw new pt("EISDIR",E);if(o.endsWith("/")&&p)throw new pt("ENOTDIR",E);if(g==="r"){if(!p)throw new pt("ENOENT",E);if(!h.can(p,"r",u)||x&&!h.can(p,"w",u))throw new pt("EACCES",E);l.note?.("read",E)}else{if(g==="x"&&p)throw new pt("EEXIST",E);if(p&&!h.can(p,"w",u))throw new pt("EACCES",E);(!p||g==="w")&&(p=h.write(E,"",u))}},o),y.dev&&/std|tty/.test(y.dev))return l.sys.d.get(y.dev==="tty"?"stdin":y.dev);if(y.dev&&/random|zero/.test(y.dev))return Ee(Cs,{name:s,mode:r,bytes:!0,b:l.random(4096,y.dev==="zero"),p:0,r:!0,w:!1,fd:3});let _={name:s,mode:r,fd:l.fds=(l.fds??2)+1,path:y.dev?null:E,node:p,host:y.dev?null:l,r:g==="r"||x,w:g!=="r"||x,app:g==="a",p:0},b;if(d){let w=p?Mr(p):new Uint8Array(0);b=Ee(x?Ls:g==="r"?Cs:Hs,{..._,bytes:!0,b:w,p:g==="a"?w.length:0}),b.putB=S=>y.dev?null:Io(b,S),b.flush=()=>ya(b),b.rep=()=>`<_io.${b.cls.name} name=${re(s)}>`}else{if(b=Ee(us,{..._,enc:n??"utf-8",errors:i??"strict",nl:a,raw:p?.data}),b.s="",Object.defineProperty(b,"s",{value:p&&g!=="w"?g==="a"&&!x?p.bin?"":p.data:null:"",writable:!0}),b.s===null)try{b.s=vo(b)}catch(w){if(!(w instanceof D))throw w;let S=ot(w,[["<frozen codecs>",322,"decode",null]]),L;Object.defineProperty(b,"s",{get(){if(L===void 0)throw S;return L},set(ce){L=ce}})}g==="a"&&(b.p=b.s.length),b.put=w=>y.dev?null:To(b,w),b.flush=()=>y.dev?null:ha(b),b.rep=()=>`<_io.TextIOWrapper name=${re(s)} mode='${r}' encoding='${n??"UTF-8"}'>`}return b.w&&l.files.add(b),b}var Ye={},ze=(t,e)=>Os(t,e),In=t=>t instanceof q,xa={d:16384,f:32768,l:40960},Ea=(t,e)=>t.users?.[e]?.uid??(e==="root"?0:65534),$o=(t,e)=>t.users?._groups?.[e]??(e==="root"?0:65534),Lo=jt("stat_result","os",["st_mode","st_ino","st_dev","st_nlink","st_uid","st_gid","st_size","st_atime","st_mtime","st_ctime"],{st_atime:t=>M(t.ms/1e3),st_mtime:t=>M(t.ms/1e3),st_ctime:t=>M(t.ms/1e3),st_mtime_ns:t=>BigInt(Math.round(t.ms))*1000000n,st_blocks:t=>Math.ceil(t.a[6]/4096)*8,st_blksize:()=>4096}),zr=(t,e)=>{let s=e.t==="d"?4096:t.vfs.size(e),r=Math.floor(e.m/1e3);return Lo([xa[e.t]|e.mode,e.ino,64769,e.links??(e.t==="d"?2+[...e.c.values()].filter(n=>n.t==="d").length:1),Ea(t,e.u),$o(t,e.g),s,r,r,r],{ms:e.m})},_t=(t,e,s=!0)=>(t.reap(),zt(()=>{if(e==="")throw new pt("ENOENT",e);return t.vfs.get(t.abs(e),{who:t.who,follow:s})},e)),xt=(t,e,s=!0)=>(t.reap(),e===""?null:t.vfs.tryGet(t.abs(e),{who:t.who,follow:s})),Oo=t=>{if(!t)return".";let e=t.startsWith("/"),s=t.startsWith("//")&&!t.startsWith("///"),r=[];for(let n of t.split("/"))!n||n==="."||(n!==".."||!e&&!r.length||r.at(-1)===".."?r.push(n):r.length&&r.pop());return(s?"//":e?"/":"")+r.join("/")||"."},qs=t=>{let e=t[0];for(let s of t.slice(1))s.startsWith("/")?e=s:!e||e.endsWith("/")?e+=s:e+="/"+s;return e},Pn=t=>t.slice(t.lastIndexOf("/")+1),Co=t=>{let e=t.lastIndexOf("/")+1,s=t.slice(0,e);return s&&!/^\/+$/.test(s)?s.replace(/\/+$/,""):s},Na=t=>{let e=t.lastIndexOf("/"),s=t.lastIndexOf(".");if(s<=e)return[t,""];for(let r=e+1;r<s;r++)if(t[r]!==".")return[t.slice(0,s),t.slice(s)];return[t,""]},va=(t,e)=>{let s=t.abs(e);try{return t.vfs.real(s)}catch{try{return sr(Fn(s),t.vfs.real(qn(s)))}catch{return s}}},Je=t=>["path /",([e],s)=>{let r=In(e),n=t(ze(e,s),s);return r&&typeof n=="string"?new q(wt(n)):n}];Ye["os.path"]=(t,e)=>H("posixpath",{sep:"/",pardir:"..",curdir:".",extsep:".",pathsep:":",devnull:"/dev/null",altsep:null,supports_unicode_filenames:!1,...te({join:["a *p",([s,r])=>qs([s,...r].map(n=>((n===null||typeof T(n)!="string"&&!(n instanceof de)&&!In(n))&&m("TypeError",n===s?`expected str, bytes or os.PathLike object, not ${I(n)}`:`join() argument must be str, bytes, or os.PathLike object, not '${I(n)}'`),ze(n,t))))],basename:Je(Pn),dirname:Je(Co),split:Je(s=>G(Co(s),Pn(s))),splitext:Je(s=>G(...Na(s))),splitdrive:Je(s=>G("",s)),normpath:Je(Oo),abspath:Je(s=>Oo(s.startsWith("/")?s:qs([e.cwd,s]))),realpath:["filename * strict=False",([s])=>va(e,ze(s,t))],isabs:Je(s=>s.startsWith("/")),normcase:Je(s=>s),exists:Je(s=>!!xt(e,s)),lexists:Je(s=>!!xt(e,s,!1)),isfile:Je(s=>xt(e,s)?.t==="f"),isdir:Je(s=>xt(e,s)?.t==="d"),islink:Je(s=>xt(e,s,!1)?.t==="l"),ismount:Je(s=>e.abs(s)==="/"),getsize:Je(s=>zr(e,Ur(e,s,62,"getsize")).a[6]),getmtime:Je(s=>M(Ur(e,s,67,"getmtime").m/1e3)),getctime:Je(s=>M(Ur(e,s,72,"getctime").m/1e3)),getatime:Je(s=>M(Ur(e,s,57,"getatime").m/1e3)),expanduser:Je(s=>s[0]!=="~"?s:s.replace(/^~([^/]*)/,(r,n)=>n?e.users?.[n]?.home??r:e.env.HOME??"/")),expandvars:Je(s=>s.replace(/\$(\w+|\{[^}]*\})/g,(r,n)=>e.env[n.replace(/[{}]/g,"")]??r)),relpath:["path start=None",([s,r])=>{let n=e.abs(ze(s,t)).split("/").filter(Boolean),i=e.abs(r===null?".":ze(r,t)).split("/").filter(Boolean),a=0;for(;a<n.length&&a<i.length&&n[a]===i[a];)a++;return[...i.slice(a).map(()=>".."),...n.slice(a)].join("/")||"."}],commonprefix:["m",([s])=>{let r=t.arr(s).map(i=>ze(i,t));if(!r.length)return"";let n=r[0];for(let i of r)for(;!i.startsWith(n);)n=n.slice(0,-1);return n}],commonpath:["paths",([s])=>{let r=t.arr(s).map(a=>ze(a,t));r.length||m("ValueError","commonpath() arg is an empty sequence"),new Set(r.map(a=>a[0]==="/")).size>1&&m("ValueError","Can't mix absolute and relative paths");let n=r.map(a=>a.split("/").filter(l=>l&&l!==".")),i=0;for(;n.every(a=>a[i]!==void 0&&a[i]===n[0][i]);)i++;return(r[0][0]==="/"?"/":"")+n[0].slice(0,i).join("/")}],samefile:["a b",([s,r])=>_t(e,ze(s,t))===_t(e,ze(r,t))]})});var Ur=(t,e,s,r)=>{try{return _t(t,e)}catch(n){throw n instanceof D&&ot(n,[["<frozen genericpath>",s,r,null]]),n}};Ye.posixpath=Ye["os.path"];Ye.os=(t,e)=>{let s=e.vfs,r=()=>e.who,n=e.lib("os.path"),i=b=>b===null?".":ze(b,t),a=b=>(w,S)=>(e.reap(),b(w,S)),l=zt,o=we("_Environ","os",{base:k.dict,m:{__getitem__:["k",([b,w])=>{typeof T(w)!="string"&&m("TypeError",`str expected, not ${I(w)}`);let S=R.prototype.get.call(b,w);if(S===void 0)throw ot(new D(ie("KeyError",w)),[["<frozen os>",685,"__getitem__",null]]);return S}],__setitem__:["k v",([b,w,S])=>(typeof T(S)!="string"&&m("TypeError",`str expected, not ${I(S)}`),R.prototype.set.call(b,w,S),e.env[w]=S,null)],__delitem__:["k",([b,w])=>(b.del(w)||m("KeyError",w),delete e.env[w],null)]}}),f=new R;for(let[b,w]of Object.entries(e.env))f.set(b,w);f.cls=o,o.native=!1,f.rep=()=>`environ({${f.items().map(([b,w])=>`${re(b)}: ${re(w)}`).join(", ")}})`;let c=we("DirEntry","posix",{get:{name:b=>b.name,path:b=>b.path},m:{is_file:["* follow_symlinks=True",([b])=>xt(e,b.path)?.t==="f"],is_dir:["* follow_symlinks=True",([b])=>xt(e,b.path)?.t==="d"],is_symlink:["",([b])=>b.node.t==="l"],stat:["* follow_symlinks=True",([b,w])=>zr(e,_t(e,b.path,B(w)))],inode:["",([b])=>b.node.ino],__fspath__:["",([b])=>b.path]}}),d=we("ScandirIterator","posix",{m:{__iter__:["",([b])=>b],__next__:["",([b])=>{let w=b.L.shift();return w||m("StopIteration"),w}],close:["",()=>null],__enter__:["",([b])=>b],__exit__:["*a",()=>null]}}),g=b=>l(()=>s.list(e.abs(b),r()).map(S=>[S,S[1].ino*2654435761%4294967296]).sort((S,L)=>S[1]-L[1]).map(S=>S[0]),b),x=b=>g(b).map(([w,S])=>{let L=Ee(c,{name:w,path:b==="."?"./"+w:qs([b,w]),node:S});return L.rep=()=>`<DirEntry ${re(w)}>`,L}),E=function*(b,w,S,L){let ce;try{ce=g(b)}catch(ve){if(!(ve instanceof D))throw ve;S!==null&&t.callSync(S,[ve.exc]);return}let pe=[],ge=[];for(let[ve,W]of ce)((W.t==="l"?xt(e,qs([b,ve])):W)?.t==="d"?pe:ge).push(ve);let Be=V(pe);w&&(yield G(b,Be,V(ge)));for(let ve of Be.a.map(String)){let W=qs([b,ve]);!L&&xt(e,W,!1)?.t==="l"||(yield*E(W,w,S,L))}w||(yield G(b,Be,V(ge)))},h=(b,w,S)=>{let L=e.abs(b);if(xt(e,b)){if(w&&xt(e,b).t==="d")return null;throw ot(new D(u("EEXIST",b)),[["<frozen os>",225,"makedirs",null]])}let ce=L.split("/").filter(Boolean),pe="";for(let ge of ce)pe+="/"+ge,s.tryGet(pe,{who:r()})||l(()=>s.mkdir(pe,r(),{mode:pe===L&&S!==511?S&~s.umask:void 0}),b);return null},u=(b,w)=>{try{Ne(b,w)}catch(S){return S.exc}return null},p=jt("uname_result","posix",["sysname","nodename","release","version","machine"]),y=jt("terminal_size","os",["columns","lines"]),_=H("os",{name:"posix",sep:"/",altsep:null,extsep:".",pathsep:":",linesep:`
`,curdir:".",pardir:"..",devnull:"/dev/null",defpath:"/bin:/usr/bin",path:n,environ:f,error:k.OSError,F_OK:0,R_OK:4,W_OK:2,X_OK:1,O_RDONLY:0,O_WRONLY:1,O_RDWR:2,O_CREAT:64,O_EXCL:128,O_TRUNC:512,O_APPEND:1024,SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DirEntry:c,PathLike:we("PathLike","os",{}),stat_result:Lo([0,0,0,0,0,0,0,0,0,0]).cls,...te({getcwd:["",()=>e.cwd],chdir:["path /",([b])=>{let w=i(b),S=_t(e,w);return S.t!=="d"&&Ne("ENOTDIR",w),l(()=>{if(!s.can(S,"x",r()))throw new pt("EACCES",w)},w),e.cwd=s.real(e.abs(w)),null}],listdir:["path=None",a(([b])=>V(g(i(b)).map(w=>w[0])))],scandir:["path=None",a(([b])=>Ee(d,{L:x(i(b))}))],walk:["top topdown=True onerror=None followlinks=False",a(([b,w,S,L])=>{let ce=E(i(b),B(w),S,B(L));return new oe(()=>{let pe=ce.next();return pe.done?j:pe.value},"generator")})],mkdir:["path mode=511 *",a(([b,w])=>{let S=i(b);return l(()=>s.mkdir(e.abs(S),r(),{mode:w===511?void 0:w&~s.umask}),S),null})],makedirs:["name mode=511 exist_ok=False",a(([b,w,S])=>h(i(b),B(S),w))],remove:["path *",a(([b])=>{let w=i(b);return l(()=>s.remove(e.abs(w),r()),w),null})],rmdir:["path *",a(([b])=>{let w=i(b);return l(()=>s.rmdir(e.abs(w),r()),w),null})],removedirs:["name",a(([b])=>{let w=i(b);return l(()=>s.rmdir(e.abs(w),r()),w),null})],rename:["src dst *",a(([b,w])=>{let S=i(b),L=i(w);return l(()=>{let ce=s.get(e.abs(S),{who:r(),follow:!1}),pe=s.tryGet(e.abs(L));if(pe&&pe.t==="d"&&ce.t!=="d")throw new pt("EISDIR",L);if(pe&&pe.t==="d"&&pe.c.size)throw new pt("ENOTEMPTY",L);s.move(e.abs(S),e.abs(L),r())},S,L),e.note?.("wrote",e.abs(L)),null})],stat:["path * dir_fd=None follow_symlinks=True",([b,,w])=>zr(e,_t(e,i(b),B(w)))],lstat:["path *",([b])=>zr(e,_t(e,i(b),!1))],access:["path mode *",([b,w])=>{let S=xt(e,i(b));return S?[[4,"r"],[2,"w"],[1,"x"]].every(([L,ce])=>!(w&L)||s.can(S,ce,r())):!1}],chmod:["path mode *",([b,w])=>{let S=i(b);return _t(e,S),l(()=>s.chmod(e.abs(S),Number(T(w))&4095,r()),S),null}],chown:["path uid gid *",([b,w,S])=>{let L=i(b);_t(e,L);let ce=Object.keys(e.users??{}).find(ge=>e.users[ge].uid===w),pe=Object.keys(e.users?._groups??{}).find(ge=>e.users._groups[ge]===S);return l(()=>s.chown(e.abs(L),ce,pe,r()),L),null}],symlink:["src dst target_is_directory=False *",([b,w])=>(l(()=>s.link(i(b),e.abs(i(w)),r()),i(b),i(w)),null)],link:["src dst *",([b,w])=>(l(()=>s.link(e.abs(i(b)),e.abs(i(w)),r(),{hard:!0}),i(b),i(w)),null)],readlink:["path *",([b])=>{let w=_t(e,i(b),!1);return w.t!=="l"&&Ne("EINVAL",i(b)),w.target}],utime:["path times=None *",([b,w])=>{let S=_t(e,i(b));return S.m=w===null?s.now():Number(w.a[1].v??w.a[1])*1e3,null}],truncate:["path length",([b,w])=>{let S=_t(e,i(b));return S.data=S.data.slice(0,w),null}],umask:["mask",([b])=>{let w=s.umask;return s.umask=b,w}],getpid:["",()=>e.pid],getppid:["",()=>2114],getuid:["",()=>r().uid??0],geteuid:["",()=>r().uid??0],getgid:["",()=>r().gid??r().uid??0],getegid:["",()=>r().gid??0],getgroups:["",()=>V((r().groups??[]).map(b=>$o(e,b)))],getlogin:["",()=>e.env.LOGNAME??r().name],cpu_count:["",()=>4],getloadavg:["",()=>G(M(.18),M(.21),M(.16))],urandom:["size /",([b])=>new q(e.random(Number(b)))],getrandom:["size flags=0",([b])=>new q(e.random(Number(b)))],getenv:["key default=None",([b,w])=>f.get(b)??w],putenv:["k v",([b,w])=>(e.env[b]=w,null)],unsetenv:["k",([b])=>(delete e.env[b],null)],uname:["",()=>p(["Linux",e.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],get_terminal_size:["fd=1",()=>(e.tty||Ne("ENOTTY"),y([e.cols,24]))],strerror:["code",([b])=>({1:"Operation not permitted",2:"No such file or directory",13:"Permission denied",17:"File exists",111:"Connection refused"})[b]??`Unknown error ${b}`],isatty:["fd",()=>e.tty],fspath:["path",([b])=>In(b)?b:ze(b,t)],fsencode:["p",([b])=>new q(wt(ze(b,t)))],fsdecode:["p",([b])=>ze(b,t)],_exit:["status",([b])=>{throw e.atexit=[],new D(ie("SystemExit",b))}],kill:["pid sig /",([b,w])=>{let S=e.procs?.get?.(b);return S||Ne("ESRCH"),Number(T(w))===0||(S.user!==r().name&&r().name!=="root"&&Ne("EPERM"),S.kill?S.kill():e.procs.drop(b),e.note?.("killed",b)),null}],fork:["",()=>m("OSError","fork() is not part of this simulation")],getpgid:["pid",([b])=>b],abort:["",()=>m("SystemExit",134)],fsync:["fd",()=>null],close:["fd",()=>null],get_exec_path:["",()=>V((e.env.PATH??"").split(":"))],system:["command",function*([b]){return e.show(!0),(yield new Ue({promise:e.spawn(b,{shell:!0,live:!0})})).code<<8}],popen:["cmd mode=r",function*([b]){let w=yield new Ue({promise:e.spawn(b,{shell:!0})});return e.errOut(w.err),yield*t.callG(er,[w.out])}]})});return _.d.set("unlink",_.d.get("remove")),_.d.set("replace",_.d.get("rename")),_};Ye.posix=(t,e)=>e.lib("os");Ye.stat=()=>{let t={S_ISUID:2048,S_ISGID:1024,S_ISVTX:512,S_IRWXU:448,S_IRUSR:256,S_IWUSR:128,S_IXUSR:64,S_IRWXG:56,S_IRGRP:32,S_IWGRP:16,S_IXGRP:8,S_IRWXO:7,S_IROTH:4,S_IWOTH:2,S_IXOTH:1,S_IFDIR:16384,S_IFREG:32768,S_IFLNK:40960,ST_MODE:0,ST_SIZE:6,ST_MTIME:8},e=s=>["mode",([r])=>(r&61440)===s];return H("stat",{...t,...te({S_ISDIR:e(16384),S_ISREG:e(32768),S_ISLNK:e(40960),S_IMODE:["mode",([s])=>s&4095],S_IFMT:["mode",([s])=>s&61440],filemode:["mode",([s])=>{let r=(n,i,a,l,o)=>(s&n?"r":"-")+(s&i?"w":"-")+(s&l?s&a?o:o.toUpperCase():s&a?"x":"-");return({16384:"d",40960:"l",32768:"-"}[s&61440]??"?")+r(256,128,64,2048,"s")+r(32,16,8,1024,"s")+r(4,2,1,512,"t")}]})})};var tr=t=>{let e="";for(let s=0;s<t.length;s++){let r=t[s];if(r==="*")e+="[\\s\\S]*";else if(r==="?")e+="[\\s\\S]";else if(r==="["){let n=s+1;for(t[n]==="!"&&n++,t[n]==="]"&&n++;n<t.length&&t[n]!=="]";)n++;if(n>=t.length)e+="\\[";else{let i=t.slice(s+1,n).replace(/\\/g,"\\\\");i[0]==="!"?i="^"+i.slice(1):i[0]==="^"&&(i="\\"+i),e+=`[${i}]`,s=n}}else e+=r.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}return new RegExp(`^${e}$`,"u")};Ye.fnmatch=t=>H("fnmatch",te({fnmatch:["name pat",([e,s])=>tr(s).test(e)],fnmatchcase:["name pat",([e,s])=>tr(s).test(e)],filter:["names pat",([e,s])=>{let r=tr(s);return V(t.arr(e).filter(n=>r.test(n)))}],translate:["pat",([e])=>`(?s:${tr(e).source.slice(1,-1).replace(/\[\\s\\S\]\*/g,".*").replace(/\[\\s\\S\]/g,".")})\\Z`]}));function Ta(t,e,s,r=null,n=!1){let i=t.vfs,a=t.who,l=e.startsWith("/"),o=e.split("/").filter((h,u)=>h!==""||u===0&&l);l&&o.shift();let f=e.endsWith("/")&&e!=="/",c=h=>h.startsWith("/")?h:sr(h===""?".":h,r??t.cwd),d=h=>i.tryGet(c(h),{who:a}),g=h=>{try{return i.list(c(h),a)}catch{return[]}},x=[l?"/":""],E=(h,u)=>h===""||h.endsWith("/")?h+u:h+"/"+u;return o.forEach((h,u)=>{let p=u===o.length-1,y=[];for(let _ of x){if(h==="**"&&s){let w=(S,L)=>{y.push(S);for(let[ce,pe]of g(S)){if(ce[0]==="."&&!n)continue;let ge=E(S,ce);pe.t==="d"?w(ge,L+1):p&&y.push(ge)}};w(_,0);continue}if(!/[*?[]/.test(h)){let w=E(_,h);d(w)&&y.push(w);continue}let b=tr(h);for(let[w,S]of g(_))b.test(w)&&(w[0]!=="."||h[0]==="."||n)&&(p||(S.t==="l"?d(E(_,w))?.t:S.t)==="d")&&y.push(E(_,w))}x=y}),x=[...new Set(x)].filter(h=>h!==""),f?x.filter(h=>d(h)?.t==="d").map(h=>h+"/"):x}Ye.glob=(t,e)=>{let s=([n,i,a,l])=>(e.reap(),Ta(e,ze(n,t),B(a),i===null?null:e.abs(ze(i,t)),B(l))),r="pathname * root_dir=None recursive=False include_hidden=False";return H("glob",te({glob:[r,n=>V(s(n))],iglob:[r,n=>t.iter(V(s(n)))],escape:["pathname",([n])=>n.replace(/[*?[]/g,"[$&]")]}))};Ye.io=t=>H("io",{StringIO:er,BytesIO:Dr,TextIOWrapper:us,BufferedReader:Cs,BufferedWriter:Hs,BufferedRandom:Ls,UnsupportedOperation:Qt,open:t.builtins.get("open"),SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DEFAULT_BUFFER_SIZE:8192,TextIOBase:us,IOBase:k.object});var Sa=jt("struct_passwd","pwd",["pw_name","pw_passwd","pw_uid","pw_gid","pw_gecos","pw_dir","pw_shell"]),qo=(t,e)=>{try{return t.vfs.read(e).split(`
`).filter(Boolean).map(s=>s.split(":"))}catch{return[]}};Ye.pwd=(t,e)=>{let s=()=>qo(e,"/etc/passwd").map(r=>Sa([r[0],r[1],+r[2],+r[3],r[4],r[5],r[6]]));return H("pwd",te({getpwall:["",()=>V(s())],getpwnam:["name",([r])=>s().find(n=>n.a[0]===r)??m("KeyError",`getpwnam(): name not found: ${re(r)}`)],getpwuid:["uid",([r])=>s().find(n=>n.a[2]===r)??m("KeyError",`getpwuid(): uid not found: ${r}`)]}))};var Aa=jt("struct_group","grp",["gr_name","gr_passwd","gr_gid","gr_mem"]);Ye.grp=(t,e)=>{let s=()=>qo(e,"/etc/group").map(r=>Aa([r[0],r[1],+r[2],V((r[3]??"").split(",").filter(Boolean))]));return H("grp",te({getgrall:["",()=>V(s())],getgrnam:["name",([r])=>s().find(n=>n.a[0]===r)??m("KeyError",`getgrnam(): name not found: ${re(r)}`)],getgrgid:["id",([r])=>s().find(n=>n.a[2]===r)??m("KeyError",`getgrgid(): gid not found: ${r}`)]}))};Ye.getpass=(t,e)=>H("getpass",{GetPassWarning:it("GetPassWarning","getpass",k.UserWarning),...te({getuser:["",()=>e.env.LOGNAME??e.env.USER??e.who.name],getpass:["prompt='Password: ' stream=None",function*([s]){if(!e.ask){let n=e.sys.d.get("stdin");return e.errOut(s),String(yield*t.callG(t.getattr(n,"readline"),[])).replace(/\n$/,"")}e.show(!0);let r=yield new Ue({promise:e.ask(s,{secret:!0})});return r===null&&m("EOFError"),r}]})});Ye.platform=(t,e)=>{let s=jt("uname_result","platform",["system","node","release","version","machine"]);return H("platform",te({system:["",()=>"Linux"],node:["",()=>e.host??"files01"],release:["",()=>"6.8.0-49-generic"],version:["",()=>"#49-Ubuntu SMP PREEMPT_DYNAMIC"],machine:["",()=>"x86_64"],processor:["",()=>"x86_64"],architecture:["",()=>G("64bit","ELF")],platform:["aliased=False terse=False",()=>"Linux-6.8.0-49-generic-x86_64-with-glibc2.39"],python_version:["",()=>"3.12.3"],python_implementation:["",()=>"CPython"],uname:["",()=>s(["Linux",e.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],freedesktop_os_release:["",()=>zs({NAME:"Ubuntu",VERSION_ID:"24.04",ID:"ubuntu",PRETTY_NAME:"Ubuntu 24.04.1 LTS"})]}))};Ye.signal=(t,e)=>H("signal",{...{SIGHUP:1,SIGINT:2,SIGQUIT:3,SIGKILL:9,SIGUSR1:10,SIGUSR2:12,SIGPIPE:13,SIGALRM:14,SIGTERM:15,SIGCHLD:17,SIGCONT:18,SIGSTOP:19},SIG_DFL:0,SIG_IGN:1,...te({signal:["signalnum handler",([r,n])=>((e.sig??={})[r]=n,0)],getsignal:["n",([r])=>e.sig?.[r]??0],alarm:["s",()=>0],pause:["",function*(){return yield new Ue({until:e.now()+1e9}),null}]})});Ye._subprocess=(t,e)=>H("_subprocess",te({run:["args shell stdin cwd env",function*([s,r,n,i,a]){e.show(!0);let l=typeof T(s)=="string"?null:t.arr(s).map(d=>ze(d,t)),o={};if(a!==null)for(let[d,g]of a.items())o[d]=g;let f=n===null?null:Ot(n.b,"utf-8","replace"),c=yield new Ue({promise:e.spawn(B(r)?T(s)??l[0]:l??[T(s)],{shell:B(r),stdin:f,cwd:i===null?null:e.abs(ze(i,t)),env:a===null?null:o})});return c.missing?G(null,c.missing,null):G(c.code,new q(wt(c.out)),new q(wt(c.err)))}]}));Ye.shlex_quote=null;delete Ye.shlex_quote;Ye.readline=(t,e)=>H("readline",te({parse_and_bind:["s",()=>null],set_completer:["f=None",()=>null],add_history:["s",()=>null],get_history_length:["",()=>0],read_history_file:["f=None",()=>null],write_history_file:["f=None",()=>null],set_history_length:["n",()=>null]}));Ye._shutil=(t,e)=>H("_shutil",te({copyfile:["a b keep",([s,r,n])=>{let i=ze(s,t),a=ze(r,t);e.reap();let l=_t(e,i);if(l.t==="d"&&Ne("EISDIR",i),xt(e,a)?.t==="d"&&(n===0&&Ne("EISDIR",a),a=qs([a,Pn(i)])),zt(()=>{if(!e.vfs.can(l,"r",e.who))throw new pt("EACCES",i)},i),zt(()=>e.vfs.copy(e.abs(i),e.abs(a),e.who,n===2),a),n>=1){let o=e.vfs.get(e.abs(a));(o.u===e.who.name||e.who.name==="root")&&(o.mode=l.mode),n===2&&(o.m=l.m)}return e.note?.("wrote",e.abs(a)),a}],rmtree:["p",([s])=>{let r=ze(s,t),n=_t(e,r,!1);return n.t==="l"&&m("OSError","Cannot call rmtree on a symbolic link"),n.t!=="d"&&Ne("ENOTDIR",r),zt(()=>e.vfs.remove(e.abs(r),e.who,{recursive:!0}),r),null}],tree:["a b",([s,r])=>{let n=ze(s,t),i=ze(r,t);return _t(e,n),xt(e,i)&&Ne("EEXIST",i),zt(()=>e.vfs.copy(e.abs(n),e.abs(i),e.who,!0),i),i}],usage:["p",()=>G(31526391808,12884901888,18641489920)]}));var Fo=Ye;var On={},Ht=(t,e)=>{let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},Br=t=>new TextEncoder().encode(t),jn=it("gaierror","socket",k.OSError),Ro=t=>{let e=k.OSError.alloc(jn,/\.(lab|local)$/.test(t)||!t.includes(".")?[-2,"Name or service not known"]:[-3,"Temporary failure in name resolution"]);throw new D(e)},Gr=t=>t===null?null:st(T(t))*1e3;On.socket=(t,e)=>{let s=e.lan,r={AF_INET:["AddressFamily",2],AF_INET6:["AddressFamily",10],AF_UNIX:["AddressFamily",1],SOCK_STREAM:["SocketKind",1],SOCK_DGRAM:["SocketKind",2],SOCK_RAW:["SocketKind",3]},n={};for(let[_,[b,w]]of Object.entries(r)){let S=new de(new(Object.getPrototypeOf(k.int)).constructor(b,[k.int],{mod:"socket"}));S.v=w,S.rep=()=>`<${b}.${_}: ${w}>`,n[_]=S}let i=(_,b)=>{_ instanceof U||m("TypeError",`${b}(): AF_INET address must be tuple, not ${I(_)}`),_.a.length!==2&&m("TypeError",`${b}(): AF_INET address must be a pair (host, port)`);let[w,S]=_.a.map(T);return typeof w!="string"&&m("TypeError",`${b}: str, bytes or bytearray expected, not ${I(w)}`),Q(S)||m("TypeError",`'${I(S)}' object cannot be interpreted as an integer`),(S<0||S>65535)&&m("OverflowError",`${b}(): port must be 0-65535.`),[w,Number(S)]},a=_=>s?.resolve(_)??Ro(_),l=null,o=e.listeners??=new Map,f=function*(_,b){_.closed&&Ne("EBADF");let[w,S]=i(b,"connect"),L=o.get(S);if(L&&/^(localhost|127\.|10\.20\.4\.17|files01)/.test(w)){let ve=p(n.AF_INET,n.SOCK_STREAM);return ve.peerS=_,_.peerS=ve,ve.on=_.on=!0,_.laddr=["127.0.0.1",s.eph++],_.raddr=["127.0.0.1",S],ve.laddr=_.raddr,ve.raddr=_.laddr,L.wait.push(ve),0}let ce=a(w),pe=s.knock(ce,S);_.peer=[ce,S],_.raddr=[ce,S],_.laddr=[/^127/.test(ce)?"127.0.0.1":"10.20.4.17",s.eph++];let ge=function*(ve){yield new Ue({until:e.now()+ve})};if(pe==="drop")return yield*ge(_.t??13e4),_.t===null?110:-1;if(pe==="noroute")return _.t!==null&&_.t<3e3?(yield*ge(_.t),-1):(yield*ge(3060),113);if(yield*ge(pe==="open"?6:2),pe==="closed")return 111;_.on=!0;let Be=s.service(ce,S);return _.srv=Be,_.in=Be.banner?De(Be.banner):new Uint8Array(0),0},c=(_,b)=>{let w;try{_===-1&&m("TimeoutError","timed out"),Ne({110:"ETIMEDOUT",111:"ECONNREFUSED",113:"EHOSTUNREACH"}[_])}catch(S){w=S}throw b&&ot(w,[["socket.py",852,"create_connection","raise exceptions[0]"],["socket.py",837,"create_connection","sock.connect(sa)"]]),w},d=_=>{let b=_.srv;if(b.echo){_.in=Ht(_.in,_.out),_.out=new Uint8Array(0);return}if(b.ftp){let O=Ae(_.out),se;for(;(se=O.indexOf(`
`))>=0;){let me=O.slice(0,se).trim();O=O.slice(se+1);let v=me.split(" ")[0].toUpperCase();_.in=Ht(_.in,Br({USER:`331 Please specify the password.\r
`,PASS:`530 Login incorrect.\r
`,QUIT:`221 Goodbye.\r
`,SYST:`215 UNIX Type: L8\r
`}[v]??`530 Please login with USER and PASS.\r
`)),v==="QUIT"&&(_.eof=!0)}_.out=De(O);return}if(!b.http){b.banner&&_.out.length>4&&(_.in=Ht(_.in,Br(`Invalid SSH identification string.\r
`)),_.eof=!0,_.out=new Uint8Array(0));return}let w=Ae(_.out),S=w.indexOf(`\r
\r
`);if(S<0)return;let[L,...ce]=w.slice(0,S).split(`\r
`),pe=ce.map(O=>{let se=O.indexOf(":");return[O.slice(0,se).trim(),O.slice(se+1).trim()]}),ge=+(pe.find(([O])=>O.toLowerCase()==="content-length")?.[1]??0);if(w.length<S+4+ge)return;let Be=/^([A-Z]+) (\S+) HTTP\/1\.[01]$/.exec(L);_.out=_.out.slice(S+4+ge);let ve=Be&&s.answer(..._.peer,{method:Be[1],path:Be[2].replace(/^http:\/\/[^/]+/,"")||"/",headers:pe,body:w.slice(S+4,S+4+ge)});Be&&/1\.1$/.test(L)&&!pe.some(([O])=>O.toLowerCase()==="host")&&(ve=null),ve??={status:400,reason:"Bad Request",headers:[["Server","nginx/1.24.0 (Ubuntu)"],["Connection","close"]],body:`<html>\r
<head><title>400 Bad Request</title></head>\r
</html>\r
`};let W=!Be||/1\.0$/.test(L)||pe.some(([O,se])=>O.toLowerCase()==="connection"&&se==="close"),Y=Br(`HTTP/1.1 ${ve.status} ${ve.reason}\r
${ve.headers.map(([O,se])=>`${O}: ${O==="Connection"&&W?"close":se}\r
`).join("")}\r
${ve.body}`);if(ve.delay){_.late={at:e.now()+ve.delay,raw:Y,close:W};return}_.in=Ht(_.in,Y),W&&(_.eof=!0)},g=function*(_,b){if(_.closed&&Ne("EBADF"),_.peerS?(yield new Ue({ready:()=>_.in.length>0||_.eof,until:_.t===null?void 0:e.now()+_.t,val:!1}))===!1&&m("TimeoutError","timed out"):_.on||Ne("ENOTCONN"),!_.in.length&&_.late){let S=_.late;_.t!==null&&e.now()+_.t<S.at&&(yield new Ue({until:e.now()+_.t}),m("TimeoutError","timed out")),yield new Ue({until:S.at}),_.in=Ht(_.in,S.raw),_.eof=S.close,_.late=null}if(!_.in.length){if(_.eof||_.srv?.shut)return new Uint8Array(0);yield new Ue({until:e.now()+(_.t??1e8)}),m("TimeoutError","timed out")}let w=_.in.slice(0,b);return _.in=_.in.slice(w.length),w},x=_=>(_ instanceof q||_ instanceof ne||m("TypeError",`a bytes-like object is required, not '${I(_)}'`),_.b),E=(_,b)=>{if(_.closed&&Ne("EBADF"),_.peerS){_.peerS.in=Ht(_.peerS.in,b);return}_.on||Ne("EPIPE"),_.out=Ht(_.out,b),d(_)},h=we("socket","socket",{free:!0,make:["family=2 type=1 proto=0 fileno=None",([_,b])=>p(_,b)],m:{connect:["address",function*([_,b]){let w=yield*f(_,b);return w&&c(w),null}],connect_ex:["address",function*([_,b]){let w=yield*f(_,b);return w===-1?11:w}],settimeout:["value",([_,b])=>{let w=Gr(b);return w!==null&&w<0&&m("ValueError","Timeout value out of range"),_.t=w,null}],gettimeout:["",([_])=>_.t===null?null:new k.float.pyf(_.t/1e3)],setblocking:["f",([_,b])=>(_.t=B(b)?null:0,null)],setsockopt:["a b c=None",()=>null],getsockopt:["a b",()=>0],send:["data flags=0",([_,b])=>(E(_,x(b)),b.b.length)],sendall:["data flags=0",([_,b])=>(E(_,x(b)),null)],sendto:["data a b=None",([_,b,w])=>(i(w,"sendto"),x(b).length)],recv:["bufsize flags=0",function*([_,b]){return new q(yield*g(_,Number(b)))}],recvfrom:["bufsize flags=0",function*([_,b]){return G(new q(yield*g(_,Number(b))),G(..._.raddr??["0.0.0.0",0]))}],close:["",([_])=>(u(_),null)],shutdown:["how",([_])=>(_.on||Ne("ENOTCONN"),_.peerS&&(_.peerS.eof=!0),null)],fileno:["",([_])=>_.closed?-1:3],getpeername:["",([_])=>_.on?G(..._.raddr):Ne("ENOTCONN")],getsockname:["",([_])=>G(..._.laddr??["0.0.0.0",0])],__enter__:["",([_])=>_],__exit__:["*a",([_])=>(u(_),null)],bind:["address",([_,b])=>{let[w,S]=i(b,"bind");return S<1024&&S&&e.who.name!=="root"&&Ne("EACCES"),(o.has(S)||(e.lan.m?.net?.listen??[]).some(L=>L.port===S))&&Ne("EADDRINUSE"),_.laddr=[w||"0.0.0.0",S||s.eph++],null}],listen:["backlog=0",([_])=>(_.wait=[],o.set(_.laddr[1],_),null)],accept:["",function*([_]){_.wait||Ne("EINVAL"),(yield new Ue({ready:()=>_.wait.length>0||_.closed,until:_.t===null?void 0:e.now()+_.t,val:!1}))===!1&&m("TimeoutError","timed out"),_.closed&&Ne("EBADF");let w=_.wait.shift();return G(w,G(...w.raddr))}],makefile:["mode='r' buffering=None **kw",function*([_,b]){let w=t.modules.get("io")??e.lib("io"),S=t.callSync(w.d.get(b.includes("b")?"BytesIO":"StringIO"),[]);S.pull=_;let L=new Uint8Array(0);for(;!(!_.in.length&&!_.eof);){let ce=yield*g(_,65536);if(!ce.length)break;L=Ht(L,ce)}return b.includes("b")?S.b=L:S.s=new TextDecoder().decode(L),S}]},get:{family:_=>_.f,type:_=>_.k,proto:()=>0,timeout:_=>_.t===null?null:_.t/1e3}}),u=_=>{_.closed||(_.closed=!0,_.wait&&o.delete(_.laddr[1]),_.peerS&&(_.peerS.eof=!0))},p=(_,b)=>{let w=Ee(h,{f:_,k:b,t:l,in:new Uint8Array(0),out:new Uint8Array(0),on:!1});return w.rep=()=>`<socket.socket ${w.closed?"[closed] fd=-1":"fd=3"}, family=${_.v??_}, type=${b.v??b}, proto=0${w.laddr?`, laddr=('${w.laddr[0]}', ${w.laddr[1]})`:w.closed?"":", laddr=('0.0.0.0', 0)"}${w.on&&!w.closed?`, raddr=('${w.raddr[0]}', ${w.raddr[1]})`:""}>`,w},y={ftp:21,ssh:22,telnet:23,smtp:25,domain:53,http:80,pop3:110,ntp:123,imap2:143,snmp:161,ldap:389,https:443,"microsoft-ds":445,submission:587,ldaps:636,rsync:873,imaps:993,"ms-sql-s":1433,mysql:3306,"ms-wbt-server":3389,postgresql:5432,"http-alt":8080,redis:6379};return H("socket",{...n,socket:h,error:k.OSError,timeout:k.TimeoutError,gaierror:jn,herror:it("herror","socket",k.OSError),SOL_SOCKET:1,SO_REUSEADDR:2,SO_KEEPALIVE:9,SHUT_RD:0,SHUT_WR:1,SHUT_RDWR:2,IPPROTO_TCP:6,INADDR_ANY:0,SOMAXCONN:4096,has_ipv6:!0,AI_PASSIVE:1,...te({create_connection:["address timeout=-1 source_address=None *",function*([_,b]){let w=p(n.AF_INET,n.SOCK_STREAM);b!==-1&&(w.t=Gr(b));let S;try{S=yield*f(w,_)}catch(L){throw L instanceof D&&L.exc.cls===jn&&ot(L,[["socket.py",828,"create_connection","for res in getaddrinfo(host, port, 0, SOCK_STREAM):","getaddrinfo(host, port, 0, SOCK_STREAM)"],["socket.py",963,"getaddrinfo","for res in _socket.getaddrinfo(host, port, family, type, proto, flags):","_socket.getaddrinfo(host, port, family, type, proto, flags)"]]),L}return S&&c(S,!0),w}],gethostbyname:["hostname",([_])=>a(_)],gethostbyaddr:["ip",([_])=>{let b=s.name(a(_));if(!b)throw new D(k.OSError.alloc(t.modules.get("socket").d.get("herror"),[1,"Unknown host"]));return G(b+".harbourline.lab",V([b]),V([_]))}],getaddrinfo:["host port family=0 type=0 proto=0 flags=0",([_,b])=>{let w=a(_);return V([G(n.AF_INET,n.SOCK_STREAM,6,"",G(w,b===null?0:Number(b)))])}],gethostname:["",()=>e.host??"files01"],getfqdn:["name=''",([_])=>_?s.name(_)?s.name(_)+".harbourline.lab":_:(e.host??"files01")+".harbourline.lab"],getservbyport:["port protocolname=None",([_])=>{let b=Object.keys(y).find(w=>y[w]===_);return b||m("OSError","port/proto not found"),b}],getservbyname:["servicename protocolname=None",([_])=>y[_]??m("OSError","service/proto not found")],setdefaulttimeout:["t",([_])=>(l=Gr(_),null)],getdefaulttimeout:["",()=>l===null?null:l/1e3],inet_aton:["s",([_])=>{let b=/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(_);return(!b||b.slice(1).some(w=>+w>255))&&m("OSError","illegal IP address string passed to inet_aton"),new q(Uint8Array.from(b.slice(1),Number))}],inet_ntoa:["b",([_])=>(_.b.length!==4&&m("OSError","packed IP wrong length"),[..._.b].join("."))],htons:["n",([_])=>(_&255)<<8|_>>8],ntohs:["n",([_])=>(_&255)<<8|_>>8],socketpair:["",()=>{let _=p(n.AF_UNIX,n.SOCK_STREAM),b=p(n.AF_UNIX,n.SOCK_STREAM);return _.peerS=b,b.peerS=_,_.on=b.on=!0,G(_,b)}]})})};k.float.pyf=class{constructor(t){return k.float.make.f([t],null,null)}};On._http=(t,e)=>H("_http",te({request:["method host port path headers body timeout tls",function*([s,r,n,i,a,l,o,f]){let c=e.lan,d=c?.resolve(r)??Ro(r),g=Gr(o),x=c.knock(d,n),E=p=>new Ue({until:e.now()+p});(x==="drop"||x==="noroute"&&g!==null&&g<3e3)&&(yield E(g??13e4),g===null&&Ne("ETIMEDOUT"),m("TimeoutError","timed out")),x==="noroute"&&(yield E(3060),Ne("EHOSTUNREACH")),yield E(4),x==="closed"&&Ne("ECONNREFUSED");let h=c.service(d,n);if(!h.http)return G("bad",h.banner??"");if(!!h.tls!==B(f))return G(B(f)?"notls":"tls","");let u=c.answer(d,n,{method:s,path:i,headers:a.a.map(p=>p.a.map(String)),body:l===null?"":Ae(l.b)});return u.delay&&(g!==null&&g<u.delay&&(yield E(g),m("TimeoutError","read timed out")),yield E(u.delay)),yield E(8),G(u.status,u.reason,V(u.headers.map(([p,y])=>G(p,y))),new q(Br(u.body)))}]}));var Mo=On;var Pa={...Ki,...ko,...Fo,...Mo,re:to};for(let[t,e]of Object.entries({...wo,...xo}))Pa[t]={py:e};export{N as a,Rt as b,Ue as c,vs as d,K as e,Ge as f,ci as g,Zt as h,wt as i,Ne as j,Qo as k,pn as l,mn as m,at as n,Dt as o,Ir as p,Mi as q,bl as r,H as s,_i as t,te as u,we as v,Ee as w,it as x,Ya as y,jt as z,Za as A,Eo as B,ba as C,ka as D,wa as E,Gi as F,ra as G,Pa as H};
