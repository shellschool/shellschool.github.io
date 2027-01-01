import{m as qn,n as ct,o as zs,p as Cn,q as Us}from"/tracks/web/assets/chunk.ZMIKCUML.d8c946.js";import{a as kr,c as In,d as jn,g as $s,h as Pn,i as On}from"/tracks/web/assets/chunk.Y4ITPHDR.d8c946.js";import{A as Sn,B as V,C as Je,E as Ms,F as An,G as W,I as X,J as fe,K as _e,L as Be,M as fs,O as mt,Q as We,b as Cs,c as xn,d as Nn,e as is,f as mr,g as Fs,h as gr,i as as,j as K,k as En,l as Dt,m as ls,n as yt,o as vn,p as hr,q as Ls,r as Rs,s as Vt,t as yr,u as Ot,v as Tn,w as Tt,x as br,y as Oe,z as Gt}from"/tracks/web/assets/chunk.TJSQ5XWU.d8c946.js";import{b as qs}from"/tracks/web/assets/chunk.2H36T5CA.d8c946.js";import{$ as gn,A as _n,Aa as F,B as As,Ba as z,C as un,Ca as $,D as pn,Da as he,E as m,Ea as Ae,F as Ie,G as mn,Ga as pr,Ha as Pt,I as J,Ia as Ve,J as pe,Ja as wn,K as g,L as je,La as at,M as Ne,Ma as R,N as ie,O as pt,P as U,Pa as ne,Q as ge,Qa as Me,R as Is,S as _r,T as te,U as Ye,V as Pe,W as lt,X as ft,Y as dt,Z as it,_ as rs,a as Xe,aa as hn,b as Ze,ba as vt,c as It,ca as yn,d as vs,da as ns,e as Ts,ea as ke,f as rn,fa as ur,g as Ss,ga as zt,h as nn,ha as js,i as ot,ia as Ps,j as on,ka as C,ma as bn,na as kn,oa as bt,pa as Os,q as an,qa as Se,r as ln,sa as M,ta as le,u as fn,ua as jt,v as cr,va as kt,wa as os,x as dn,xa as Ut,y as cn,ya as Ee,z as ss,za as N}from"/tracks/web/assets/chunk.WKEHEIG5.d8c946.js";import{a as tt,f as en,g as Es,h as tn,i as sn}from"/tracks/web/assets/chunk.TJW6447U.d8c946.js";import{a as Hr}from"/tracks/web/assets/chunk.JYSITELL.d8c946.js";var Fn={"+":"Add","-":"Sub","*":"Mult","/":"Div","//":"FloorDiv","%":"Mod","**":"Pow","<<":"LShift",">>":"RShift","|":"BitOr","^":"BitXor","&":"BitAnd","@":"MatMult"},ii={"==":"Eq","!=":"NotEq","<":"Lt","<=":"LtE",">":"Gt",">=":"GtE",is:"Is","is not":"IsNot",in:"In","not in":"NotIn"},ai={not:"Not","-":"USub","+":"UAdd","~":"Invert"},B=(e,t,s)=>F(e,$(Object.entries(t).flat()),s?.l??null,s?.c??null,s?.el??s?.l??null,s?.ec??s?.c??null),Bt=e=>B(e,{}),me=(e,t)=>$((e??[]).map(t)),ds=e=>Bt(e);function Ln(e,t){let s=n=>B("arg",{arg:n,annotation:e.ann?.[n]?ze(e.ann[n]):null},t),r=e.pos??[];return B("arguments",{posonlyargs:me(r,s),args:me(e.args.filter(n=>!r.includes(n)),s),vararg:e.star?s(e.star):null,kwonlyargs:me(e.kwonly,s),kw_defaults:me(e.kwdefs,ze),kwarg:e.kw?s(e.kw):null,defaults:me(e.defs,ze)})}var wr=e=>me(e,t=>B("comprehension",{target:ze(t.target,"Store"),iter:ze(t.it),ifs:me(t.ifs,s=>ze(s)),is_async:0})),cs=(e,t)=>B("Constant",{value:e,kind:null},t),Rn=(e,t)=>B("JoinedStr",{values:me(e,s=>typeof s=="string"?cs(s,t):B("FormattedValue",{value:ze(s.v),conversion:s.conv?s.conv.charCodeAt(0):-1,format_spec:s.spec?Rn(s.spec,s):null},s))},t);function ze(e,t="Load"){if(e==null)return null;let s=r=>ze(r);switch(e.k){case"Name":return B("Name",{id:e.id,ctx:ds(t)},e);case"Num":return cs(e.fl!==void 0?new Ne(e.fl):e.v,e);case"Str":return cs(e.v,e);case"Bytes":return cs(new U(Uint8Array.from(e.v,r=>r.charCodeAt(0))),e);case"Const":return e.v===void 0?B("Constant",{value:"...",kind:"Ellipsis"},e):cs(e.v,e);case"FStr":return Rn(e.v,e);case"Bin":return B("BinOp",{left:s(e.a),op:Bt(Fn[e.op]),right:s(e.b)},e);case"Un":return B("UnaryOp",{op:Bt(ai[e.op]),operand:s(e.v)},e);case"Bool":return B("BoolOp",{op:Bt(e.op==="and"?"And":"Or"),values:me(e.v,s)},e);case"Cmp":return B("Compare",{left:s(e.a),ops:me(e.ops,r=>Bt(ii[r])),comparators:me(e.v,s)},e);case"Call":return B("Call",{func:s(e.f),args:me(e.args,s),keywords:me(e.kws,r=>B("keyword",{arg:r.name??null,value:s(r.v)},r))},e);case"Attr":return B("Attribute",{value:s(e.v),attr:e.a,ctx:ds(t)},e);case"Sub":return B("Subscript",{value:s(e.v),slice:s(e.i),ctx:ds(t)},e);case"Slice":return B("Slice",{lower:s(e.lo),upper:s(e.hi),step:s(e.st)},e);case"List":case"Tuple":return B(e.k,{elts:me(e.v,r=>ze(r,t)),ctx:ds(t)},e);case"Set":return B("Set",{elts:me(e.v,s)},e);case"Dict":return B("Dict",{keys:me(e.keys,s),values:me(e.v,s)},e);case"Star":return B("Starred",{value:ze(e.v,t),ctx:ds(t)},e);case"Lambda":return B("Lambda",{args:Ln(e.args,e),body:s(e.body)},e);case"IfExp":return B("IfExp",{test:s(e.test),body:s(e.yes),orelse:s(e.no)},e);case"ListComp":case"SetComp":return B(e.k,{elt:s(e.item),generators:wr(e.gens)},e);case"GenExp":return B("GeneratorExp",{elt:s(e.item),generators:wr(e.gens)},e);case"DictComp":return B("DictComp",{key:s(e.item),value:s(e.val),generators:wr(e.gens)},e);case"Walrus":return B("NamedExpr",{target:ze(e.target,"Store"),value:s(e.v)},e);case"Yield":return B("Yield",{value:s(e.v)},e);case"YieldFrom":return B("YieldFrom",{value:s(e.v)},e);default:g("NotImplementedError",`ast: ${e.k} is not in the interpreter of the lab`)}}function Mn(e){let t=n=>ze(n),s=n=>me(n,Mn),r=n=>B("alias",{name:n.path??n.name,asname:n.as??null},n);switch(e.k){case"Expr":return B("Expr",{value:t(e.v)},e);case"Assign":return B("Assign",{targets:me(e.targets,n=>ze(n,"Store")),value:t(e.v),type_comment:null},e);case"Aug":return B("AugAssign",{target:ze(e.target,"Store"),op:Bt(Fn[e.op]),value:t(e.v)},e);case"Ann":return B("AnnAssign",{target:ze(e.target,"Store"),annotation:t(e.ann),value:t(e.v),simple:e.target.k==="Name"?1:0},e);case"Def":return B("FunctionDef",{name:e.name,args:Ln(e.args,e),body:s(e.body),decorator_list:me(e.decs,t),returns:t(e.ret),type_comment:null,type_params:$([])},e);case"Class":return B("ClassDef",{name:e.name,bases:me(e.bases,t),keywords:me(e.kws,n=>B("keyword",{arg:n.name??null,value:t(n.v)},n)),body:s(e.body),decorator_list:me(e.decs,t),type_params:$([])},e);case"Return":return B("Return",{value:t(e.v)},e);case"If":return B("If",{test:t(e.test),body:s(e.body),orelse:s(e.els)},e);case"While":return B("While",{test:t(e.test),body:s(e.body),orelse:s(e.els)},e);case"For":return B("For",{target:ze(e.target,"Store"),iter:t(e.it),body:s(e.body),orelse:s(e.els),type_comment:null},e);case"With":return B("With",{items:me(e.items,n=>B("withitem",{context_expr:t(n.e),optional_vars:ze(n.as,"Store")})),body:s(e.body),type_comment:null},e);case"Import":return B("Import",{names:me(e.names,r)},e);case"From":return B("ImportFrom",{module:e.mod||null,names:me(e.names,r),level:e.level},e);case"Raise":return B("Raise",{exc:t(e.v),cause:t(e.cause)},e);case"Assert":return B("Assert",{test:t(e.test),msg:t(e.msg)},e);case"Try":return B("Try",{body:s(e.body),handlers:me(e.hs,n=>B("ExceptHandler",{type:t(n.type),name:n.name??null,body:s(n.body)},n)),orelse:s(e.els),finalbody:s(e.fin)},e);case"Global":case"Nonlocal":return B(e.k,{names:$(e.names)},e);case"Del":return B("Delete",{targets:me(e.v.k==="Tuple"?e.v.v:[e.v],n=>ze(n,"Del"))},e);case"Pass":case"Break":case"Continue":return B(e.k,{},e);default:return g("NotImplementedError",`ast: ${e.k} is not in the interpreter of the lab`)}}var $n=e=>()=>W("_ast",X({literal:["s",([t],s)=>e(s.host.parseExpr(t).body,t)],tree:["s file mode",([t,s,r],n)=>{if(r==="eval")return B("Expression",{body:ze(n.host.parseExpr(t,s).body)});let o=n.host.parseAll(t,s);return B("Module",{body:me(o.body,Mn),type_ignores:$([])})}]}));var xr=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Nr=["January","February","March","April","May","June","July","August","September","October","November","December"],ve=(e,t=2,s="0")=>String(e).padStart(t,s);function _s(e,t,{us:s=0,z:r="",Z:n="UTC"}={}){let o=new Date(t),i=o.getUTCFullYear(),l=o.getUTCMonth(),a=o.getUTCDate(),f=o.getUTCHours(),c=o.getUTCMinutes(),d=o.getUTCSeconds(),p=o.getUTCDay(),k=Math.floor((Date.UTC(i,l,a)-Date.UTC(i,0,1))/864e5)+1,v=()=>{let b=new Date(Date.UTC(i,l,a));b.setUTCDate(b.getUTCDate()+3-(p+6)%7);let w=Date.UTC(b.getUTCFullYear(),0,4);return[b.getUTCFullYear(),1+Math.round((b-w)/6048e5-(3-(new Date(w).getUTCDay()+6)%7)/7)]};return e.replace(/%([-_0^#]?)([a-zA-Z%])/g,(b,w,T)=>{let S,_=(u,h=2,E="0")=>w==="-"?String(u):ve(u,h,w==="_"?" ":E);switch(T){case"Y":S=String(i);break;case"m":S=_(l+1);break;case"d":S=_(a);break;case"e":S=_(a,2," ");break;case"H":S=_(f);break;case"I":S=_(f%12||12);break;case"k":S=_(f,2," ");break;case"l":S=_(f%12||12,2," ");break;case"M":S=_(c);break;case"S":S=_(d);break;case"f":S=ve(s,6);break;case"y":S=_(i%100);break;case"j":S=_(k,3);break;case"p":S=f<12?"AM":"PM";break;case"a":S=xr[p].slice(0,3);break;case"A":S=xr[p];break;case"b":case"h":S=Nr[l].slice(0,3);break;case"B":S=Nr[l];break;case"w":S=String(p);break;case"u":S=String(p||7);break;case"s":S=String(Math.floor(t/1e3));break;case"n":S=`
`;break;case"t":S="	";break;case"%":S="%";break;case"F":S=`${i}-${ve(l+1)}-${ve(a)}`;break;case"T":S=`${ve(f)}:${ve(c)}:${ve(d)}`;break;case"R":S=`${ve(f)}:${ve(c)}`;break;case"D":case"x":S=`${ve(l+1)}/${ve(a)}/${ve(i%100)}`;break;case"X":S=`${ve(f)}:${ve(c)}:${ve(d)}`;break;case"c":S=`${xr[p].slice(0,3)} ${Nr[l].slice(0,3)} ${ve(a,2," ")} ${ve(f)}:${ve(c)}:${ve(d)} ${i}`;break;case"r":S=`${ve(f%12||12)}:${ve(c)}:${ve(d)} ${f<12?"AM":"PM"}`;break;case"z":S=r;break;case"Z":S=n;break;case"U":S=_(Math.floor((k+6-p)/7));break;case"W":S=_(Math.floor((k+6-(p+6)%7)/7));break;case"V":S=ve(v()[1]);break;case"G":S=String(v()[0]);break;case"C":S=ve(Math.floor(i/100));break;default:return b}return w==="^"?S.toUpperCase():S})}var ui={};Hr(ui,{ERR:()=>Or,asExc:()=>Qn,decode:()=>gt,dictUpdate:()=>Pr,encode:()=>rt,joinArr:()=>Sr,oserr:()=>ce,rev:()=>ps,rsplit:()=>jr,sortArr:()=>Zn,sortG:()=>Xs,split:()=>Ks,splitlines:()=>Xn});var qe=(e,t,s)=>{for(let[r,n]of Object.entries(t)){let o=Array.isArray(n)?V(r,n[0]+1,n.length>2?n[1]+1:n[0]+1,n.at(-1),s):n;o instanceof dt&&(o.name=r,o.owner=e,Object.assign(o,s)),e.d.set(r,o)}},Ws=(e,t)=>{for(let[s,[r,n,o]]of Object.entries(t)){let i=Je(s,"self "+r,n,o);i.owner=e,e.d.set(s,i)}},Ue=(e,t="must be str, not ")=>{let s=N(e);return typeof s!="string"&&g("TypeError",`${t}${M(e)}`),s},li=e=>e??null;var Kn=e=>new Set([...e]),zn=(e,t)=>{if(t===null)return e.replace(/^[\s\x1c-\x1f\x85]+/,"");let s=Kn(t),r=0;for(;r<e.length&&s.has(e[r]);)r++;return e.slice(r)},Un=(e,t)=>{if(t===null)return e.replace(/[\s\x1c-\x1f\x85]+$/,"");let s=Kn(t),r=e.length;for(;r>0&&s.has(e[r-1]);)r--;return e.slice(0,r)},Gs=(e,t,s)=>{let r=e.length,n=t==null?0:K(t,"slice indices must be integers or None or have an __index__ method"),o=s==null?r:K(s,"slice indices must be integers or None or have an __index__ method");return n<0&&(n=Math.max(0,n+r)),o<0&&(o=Math.max(0,o+r)),[n,Math.min(o,r)]},Ds=(e,t,s,r,n)=>{let[o,i]=Gs(e,s,r);if(o>e.length)return-1;let l=e.slice(o,Math.max(o,i));if(o>i)return-1;let a=n?l.lastIndexOf(t):l.indexOf(t);return a<0?-1:a+o};function Ks(e,t,s){if(t===null){e=e.replace(/^[\s\x1c-\x1f\x85]+/,"");let o=[],i=/[^\s\x1c-\x1f\x85]+/g,l;for(;l=i.exec(e);){if(s>=0&&o.length===s){o.push(e.slice(l.index).replace(/[\s\x1c-\x1f\x85]+$/,""));break}o.push(l[0])}return o}if(t===""&&g("ValueError","empty separator"),s<0)return e.split(t);let r=[],n=0;for(;r.length<s;){let o=e.indexOf(t,n);if(o<0)break;r.push(e.slice(n,o)),n=o+t.length}return r.push(e.slice(n)),r}function jr(e,t,s){if(s<0)return Ks(e,t,-1);if(t===null){e=e.replace(/[\s\x1c-\x1f\x85]+$/,"");let n=[];for(;n.length<s;){let o=/[^\s\x1c-\x1f\x85]+$/.exec(e);if(!o)break;n.unshift(o[0]),e=e.slice(0,o.index).replace(/[\s\x1c-\x1f\x85]+$/,"")}return e&&n.unshift(e),n}t===""&&g("ValueError","empty separator");let r=[];for(;r.length<s;){let n=e.lastIndexOf(t);if(n<0)break;r.unshift(e.slice(n+t.length)),e=e.slice(0,n)}return r.unshift(e),r}var Xn=(e,t)=>{let s=[],r=/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/g,n=0,o;for(;o=r.exec(e);)s.push(e.slice(n,t?r.lastIndex:o.index)),n=r.lastIndex;return n<e.length&&s.push(e.slice(n)),s},Er=(e,t,s,r)=>{s=s===void 0?" ":Ue(s,"The fill character must be a unicode character, not "),as(s)!==1&&g("TypeError","The fill character must be exactly one character long");let n=K(t)-as(e);if(n<=0)return e;if(r==="l")return e+s.repeat(n);if(r==="r")return s.repeat(n)+e;let o=(n>>1)+(n&K(t)&1);return s.repeat(o)+e+s.repeat(n-o)},Wt=e=>t=>{let s=Ue(t[0]);return s.length>0&&e.test(s)},Dn=e=>e.toLowerCase().replace(new RegExp("\\p{L}+","gu"),t=>{let s=[...t];return s[0].toUpperCase()+s.slice(1).join("")}),Vn=(e,t,s)=>t instanceof ie?t.a.some(r=>s(Ue(r))):s(Ue(t,"startswith first arg must be str or a tuple of str, not ")),Sr=(e,t)=>{for(let s=0;s<t.length;s++)if(typeof t[s]!="string"){let r=N(t[s]);typeof r!="string"&&g("TypeError",`sequence item ${s}: expected str instance, ${M(t[s])} found`),t=[...t],t[s]=r}return t.join(e)},vr=e=>[0,1,t=>{let s=li(t[1]);return s!==null&&typeof N(s)!="string"&&g("TypeError",`${e} arg must be None or str`),e==="strip"?Un(zn(N(t[0]),s),s):e==="lstrip"?zn(N(t[0]),s):Un(N(t[0]),s)}];qe(m.str,{upper:[0,e=>N(e[0]).toUpperCase()],lower:[0,e=>N(e[0]).toLowerCase()],casefold:[0,e=>N(e[0]).toLowerCase().replace(/ß/g,"ss")],swapcase:[0,e=>[...N(e[0])].map(t=>t===t.toUpperCase()?t.toLowerCase():t.toUpperCase()).join("")],title:[0,e=>Dn(N(e[0]))],capitalize:[0,e=>{let t=[...N(e[0])];return t.length?t[0].toUpperCase()+t.slice(1).join("").toLowerCase():""}],strip:vr("strip"),lstrip:vr("lstrip"),rstrip:vr("rstrip"),removeprefix:[1,e=>N(e[0]).startsWith(Ue(e[1]))?N(e[0]).slice(e[1].length):N(e[0])],removesuffix:[1,e=>e[1]&&N(e[0]).endsWith(Ue(e[1]))?N(e[0]).slice(0,-e[1].length):N(e[0])],startswith:[1,3,e=>{let t=N(e[0]),[s,r]=Gs(t,e[2],e[3]),n=t.slice(s,Math.max(s,r));return Vn(n,e[1],o=>n.startsWith(o))}],endswith:[1,3,e=>{let t=N(e[0]),[s,r]=Gs(t,e[2],e[3]),n=t.slice(s,Math.max(s,r));return e[1]instanceof ie||Ue(e[1],"endswith first arg must be str or a tuple of str, not "),Vn(n,e[1],o=>n.endsWith(o))}],find:[1,3,e=>Ds(Vs(e[0]),Ue(e[1]),e[2],e[3])],rfind:[1,3,e=>Ds(Vs(e[0]),Ue(e[1]),e[2],e[3],!0)],index:[1,3,e=>{let t=Ds(Vs(e[0]),Ue(e[1]),e[2],e[3]);return t<0&&g("ValueError","substring not found"),t}],rindex:[1,3,e=>{let t=Ds(Vs(e[0]),Ue(e[1]),e[2],e[3],!0);return t<0&&g("ValueError","substring not found"),t}],count:[1,3,e=>{let t=N(e[0]),[s,r]=Gs(t,e[2],e[3]),n=t.slice(s,Math.max(s,r)),o=Ue(e[1]);return o===""?as(n)+1:n.split(o).length-1}],replace:[2,3,e=>{let t=N(e[0]),s=Ue(e[1],"replace() argument 1 must be str, not "),r=Ue(e[2],"replace() argument 2 must be str, not "),n=e[3]===void 0?-1:K(e[3]);if(n<0)return t.split(s).join(r).slice(0)&&(s===""?r+[...t].join(r)+(t?r:""):t.split(s).join(r));let o=t,i=0;if(s===""){let a=[...t];return a.map((f,c)=>c<n?r+f:f).join("")+(a.length<n?r:"")}let l="";for(;i<n;){let a=o.indexOf(s);if(a<0)break;l+=o.slice(0,a)+r,o=o.slice(a+s.length),i++}return l+o}],join:[1,function*(e,t,s){let r=Tt(e[1]);if(!r){let n;try{n=yield*s.toArr(e[1])}catch(o){throw o instanceof J&&/not iterable/.test(Me(o.exc))&&kt(o.exc.cls,m.TypeError)&&g("TypeError","can only join an iterable"),o}return Sr(N(e[0]),n)}return Sr(N(e[0]),r)}],ljust:[1,2,e=>Er(N(e[0]),e[1],e[2],"l")],rjust:[1,2,e=>Er(N(e[0]),e[1],e[2],"r")],center:[1,2,e=>Er(N(e[0]),e[1],e[2],"c")],zfill:[1,e=>{let t=N(e[0]),s=K(e[1])-as(t);if(s<=0)return t;let r=/^[+-]/.exec(t);return r?r[0]+"0".repeat(s)+t.slice(1):"0".repeat(s)+t}],isdigit:[0,Wt(/^[\p{Nd}²³¹⁰-⁹₀-₉]+$/u)],isdecimal:[0,Wt(new RegExp("^\\p{Nd}+$","u"))],isnumeric:[0,Wt(new RegExp("^\\p{N}+$","u"))],isalpha:[0,Wt(new RegExp("^\\p{L}+$","u"))],isalnum:[0,Wt(/^[\p{L}\p{N}]+$/u)],isspace:[0,Wt(/^[\s\x1c-\x1f\x85]+$/)],isupper:[0,e=>new RegExp("\\p{Lu}","u").test(N(e[0]))&&!new RegExp("\\p{Ll}","u").test(N(e[0]))],islower:[0,e=>new RegExp("\\p{Ll}","u").test(N(e[0]))&&!new RegExp("\\p{Lu}","u").test(N(e[0]))],istitle:[0,e=>new RegExp("\\p{L}","u").test(N(e[0]))&&Dn(N(e[0]))===N(e[0])],isidentifier:[0,e=>/^[\p{L}_][\p{L}\p{N}_]*$/u.test(N(e[0]))],isascii:[0,e=>/^[\x00-\x7f]*$/.test(N(e[0]))],isprintable:[0,e=>!new RegExp("[\\p{C}\\p{Zl}\\p{Zp}]|(?! )\\p{Zs}","u").test(N(e[0]))],partition:[1,e=>{let t=N(e[0]),s=Ue(e[1]);s||g("ValueError","empty separator");let r=t.indexOf(s);return r<0?F(t,"",""):F(t.slice(0,r),s,t.slice(r+s.length))}],rpartition:[1,e=>{let t=N(e[0]),s=Ue(e[1]);s||g("ValueError","empty separator");let r=t.lastIndexOf(s);return r<0?F("","",t):F(t.slice(0,r),s,t.slice(r+s.length))}],translate:[1,(e,t,s)=>{let r="";for(let n of N(e[0])){let o=n.codePointAt(0),i;try{i=e[1]instanceof te?e[1].get(o):s.getitem(e[1],o)}catch{i=void 0}r+=i===void 0?n:i===null?"":typeof i=="number"?String.fromCodePoint(i):i}return r}],format_map:[1,(e,t,s)=>mr(s,N(e[0]),[],e[1])],__format__:[1,e=>is(e[0],e[1])],__getitem__:[1,(e,t,s)=>hr(s,N(e[0]),e[1])],__contains__:[1,(e,t,s)=>Vt(s,N(e[0]),e[1])]});var Vs=e=>{let t=N(e);return Fs.test(t)?Object.assign([...t],{indexOf2:0}).join(""):t};Ws(m.str,{split:["sep=None maxsplit=-1",([e,t,s])=>(t!==null&&typeof N(t)!="string"&&g("TypeError",`must be str or None, not ${M(t)}`),$(Ks(N(e),N(t),K(s))))],rsplit:["sep=None maxsplit=-1",([e,t,s])=>$(jr(N(e),t,K(s)))],splitlines:["keepends=False",([e,t])=>$(Xn(N(e),R(t)))],expandtabs:["tabsize=8",([e,t])=>{let s=0,r="";for(let n of N(e))if(n==="	"){let o=t>0?t-s%t:0;r+=" ".repeat(o),s+=o}else r+=n,s=n===`
`||n==="\r"?0:s+1;return r}],encode:["encoding=utf-8 errors=strict",([e,t,s])=>new U(rt(N(e),t,s))]});m.str.d.set("format",V("format",1,1/0,(e,t,s)=>mr(s,N(e[0]),e.slice(1),t),{kw:!0,owner:m.str}));m.str.d.set("maketrans",V("maketrans",1,3,e=>{let t=new te;if(e.length===1){e[0]instanceof te||g("TypeError","if you give only one argument to maketrans it must be a dict");for(let[n,o]of e[0].items())t.set(typeof n=="string"?n.codePointAt(0):n,o);return t}let s=[...Ue(e[0])],r=[...Ue(e[1])];s.length!==r.length&&g("ValueError","the first two maketrans arguments must have equal length"),s.forEach((n,o)=>t.set(n.codePointAt(0),r[o].codePointAt(0)));for(let n of e[2]??"")t.set(n.codePointAt(0),null);return t},{stat:!0}));var Yn=e=>{let t=String(e).toLowerCase().replace(/[\s_]/g,"-");return{utf8:"utf-8","utf-8":"utf-8",u8:"utf-8",ascii:"ascii","us-ascii":"ascii",latin1:"latin-1","latin-1":"latin-1","iso-8859-1":"latin-1","iso8859-1":"latin-1",l1:"latin-1","utf-16":"utf-16",utf16:"utf-16","utf-16-le":"utf-16-le","utf-16le":"utf-16-le","utf-16-be":"utf-16-be","utf-16be":"utf-16-be",cp1252:"cp1252","windows-1252":"cp1252","utf-8-sig":"utf-8-sig",cp437:"cp437"}[t]??g("LookupError",`unknown encoding: ${e}`)},Jn="€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ",Gn=(e,t,s,r,n)=>{let o=pe("UnicodeEncodeError",e,t,s,r,n);throw o.strf=()=>{let l=[...t.slice(s)][0].codePointAt(0),a=l<256?"\\x"+l.toString(16).padStart(2,"0"):l<65536?"\\u"+l.toString(16).padStart(4,"0"):"\\U"+l.toString(16).padStart(8,"0");return r-s===1?`'${e}' codec can't encode character '${a}' in position ${s}: ${n}`:`'${e}' codec can't encode characters in position ${s}-${r-1}: ${n}`},new J(o)};function rt(e,t="utf-8",s="strict"){let r=Yn(t);if(r==="utf-8"||r==="utf-8-sig"){let a=new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]").exec(e);if(a){if(s==="surrogateescape"){let c=[];for(let d of e){let p=d.codePointAt(0);p>=56448&&p<=56575?c.push(p-56320):c.push(...new TextEncoder().encode(d))}return Uint8Array.from(c)}s==="strict"&&Gn("utf-8",e,a.index,a.index+1,"surrogates not allowed"),e=e.replace(new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]","g"),s==="ignore"?"":"?")}let f=new TextEncoder().encode(e);return r==="utf-8"?f:Uint8Array.from([239,187,191,...f])}if(r.startsWith("utf-16")){let a=r.endsWith("be"),f=r==="utf-16"?[255,254]:[];for(let c=0;c<e.length;c++){let d=e.charCodeAt(c);a?f.push(d>>8,d&255):f.push(d&255,d>>8)}return Uint8Array.from(f)}let n=r==="ascii"?128:256,o=[],i=[...e],l=a=>{let f=a.codePointAt(0);if(r==="cp1252"||r==="cp437"){if(f<128||f>=160&&f<256&&r==="cp1252")return f;let c=Jn.indexOf(a);return c>=0?128+c:-1}return f<n?f:-1};for(let a=0;a<i.length;a++){let f=l(i[a]);if(f>=0){o.push(f);continue}if(s==="ignore")continue;if(s==="replace"){o.push(63);continue}if(s==="xmlcharrefreplace"){o.push(...Ae(`&#${i[a].codePointAt(0)};`));continue}if(s==="backslashreplace"){let d=i[a].codePointAt(0);o.push(...Ae(d<256?"\\x"+d.toString(16):d<65536?"\\u"+d.toString(16).padStart(4,"0"):"\\U"+d.toString(16).padStart(8,"0")));continue}let c=a+1;for(;c<i.length&&l(i[c])<0;)c++;Gn(r==="cp1252"?"charmap":r,e,a,c,r==="cp1252"?"character maps to <undefined>":`ordinal not in range(${n})`)}return Uint8Array.from(o)}function gt(e,t="utf-8",s="strict"){let r=Yn(t),n=(f,c,d,p=r)=>{let k=pe("UnicodeDecodeError",p,new U(Uint8Array.from(e)),f,c,d);throw k.strf=()=>c-f===1?`'${p}' codec can't decode byte 0x${e[f].toString(16).padStart(2,"0")} in position ${f}: ${d}`:`'${p}' codec can't decode bytes in position ${f}-${c-1}: ${d}`,new J(k)},o=f=>s==="ignore"?"":s==="backslashreplace"?"\\x"+f.toString(16).padStart(2,"0"):s==="surrogateescape"?String.fromCharCode(56320+f):"�";if(r==="utf-8-sig"&&(r="utf-8",e[0]===239&&e[1]===187&&e[2]===191&&(e=e.slice(3))),r==="utf-8"){try{return new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(Uint8Array.from(e))}catch{}let f="",c=0;for(;c<e.length;){let d=e[c];if(d<128){f+=String.fromCharCode(d),c++;continue}let p=d>=194&&d<=223?1:d>=224&&d<=239?2:d>=240&&d<=244?3:0;if(!p){s==="strict"&&n(c,c+1,"invalid start byte"),f+=o(d),c++;continue}let k=1;for(;k<=p;k++){let v=e[c+k],b=k===1?d===224?160:d===240?144:128:128,w=k===1?d===237?159:d===244?143:191:191;if(v===void 0||v<b||v>w)break}if(k<=p){if(s==="strict"&&n(c,c+k,e[c+k]===void 0?"unexpected end of data":"invalid continuation byte"),s==="replace"||s==="ignore")f+=o(d);else for(let v=0;v<k;v++)f+=o(e[c+v]);c+=k;continue}f+=new TextDecoder().decode(Uint8Array.from(e.slice(c,c+p+1))),c+=p+1}return f}if(r==="latin-1")return he(e);if(r==="ascii"){let f="";for(let c=0;c<e.length;c++)e[c]>127?(s==="strict"&&n(c,c+1,"ordinal not in range(128)"),f+=o(e[c])):f+=String.fromCharCode(e[c]);return f}if(r==="cp1252"||r==="cp437"){let f="";for(let c=0;c<e.length;c++){let d=e[c];[129,141,143,144,157].includes(d)?(s==="strict"&&n(c,c+1,"character maps to <undefined>","charmap"),f+=o(d)):f+=d>=128&&d<160?Jn[d-128]:String.fromCharCode(d)}return f}let i=r.endsWith("be"),l=0;r==="utf-16"&&e.length>1&&(e[0]===255&&e[1]===254?l=2:e[0]===254&&e[1]===255&&(i=!0,l=2));let a="";for(;l+1<e.length;l+=2)a+=String.fromCharCode(i?e[l]<<8|e[l+1]:e[l]|e[l+1]<<8);return l<e.length&&(s==="strict"&&n(l,l+1,"truncated data"),a+="�"),a}var us=e=>{if(e instanceof U||e instanceof ge)return e.b;g("TypeError",`a bytes-like object is required, not '${M(e)}'`)};for(let e of[m.bytes,m.bytearray]){let t=n=>e===m.bytes?new U(Ae(n)):new ge(Ae(n)),s=n=>he(n.b),r=m.str.d;for(let n of["upper","lower","title","capitalize","swapcase","zfill"])qe(e,{[n]:[0,2,(o,i,l)=>t(r.get(n).f([s(o[0]),...o.slice(1)],i,l))]});for(let n of["strip","lstrip","rstrip","removeprefix","removesuffix","ljust","rjust","center","replace"])qe(e,{[n]:[0,3,(o,i,l)=>t(r.get(n).f([s(o[0]),...o.slice(1).map(a=>a===null||le(a)?a:he(us(a)))],i,l))]});for(let n of["find","rfind","index","rindex","count","startswith","endswith"])qe(e,{[n]:[1,3,(o,i,l)=>{let a=f=>typeof f=="number"?String.fromCharCode(f):f instanceof ie?F(...f.a.map(a)):he(us(f));return(/with$/.test(n)&&le(o[1])||typeof o[1]=="string")&&g("TypeError",/with$/.test(n)?`${n} first arg must be bytes or a tuple of bytes, not ${M(o[1])}`:`argument should be integer or bytes-like object, not '${M(o[1])}'`),r.get(n).f([s(o[0]),a(o[1]),...o.slice(2)],i,l)}]});for(let n of["isdigit","isalpha","isalnum","isspace","isupper","islower","isascii"])qe(e,{[n]:[0,o=>r.get(n).f([s(o[0])])]});Ws(e,{split:["sep=None maxsplit=-1",([n,o,i])=>$(Ks(s(n),o===null?null:he(us(o)),K(i)).map(t))],rsplit:["sep=None maxsplit=-1",([n,o,i])=>$(jr(s(n),o===null?null:he(us(o)),K(i)).map(t))],splitlines:["keepends=False",([n,o])=>$(s(n).split(new RegExp("(?<=\\n)")).map(i=>t(R(o)?i:i.replace(/\r?\n$/,""))))],decode:["encoding=utf-8 errors=strict",([n,o,i])=>gt(n.b,o,i)]}),qe(e,{hex:[0,2,n=>{let o=Array.from(n[0].b,a=>a.toString(16).padStart(2,"0"));if(n[1]===void 0)return o.join("");let i=n[2]===void 0?1:K(n[2]),l="";return o.forEach((a,f)=>{f&&(o.length-f)%i===0&&(l+=Me(n[1])),l+=a}),l}],join:[1,function*(n,o,i){let l=yield*i.toArr(n[1]);return t(l.map((a,f)=>(a instanceof U||a instanceof ge||g("TypeError",`sequence item ${f}: expected a bytes-like object, ${M(a)} found`),he(a.b))).join(s(n[0])))}],partition:[1,n=>{let o=r.get("partition").f([s(n[0]),he(us(n[1]))]);return F(...o.a.map(t))}],translate:[1,n=>t(Array.from(n[0].b,o=>String.fromCharCode(n[1].b[o])).join(""))]}),e.d.set("fromhex",V("fromhex",1,2,n=>{let o=Ue(n.at(-1),"fromhex() argument must be str, not "),i=o.replace(/\s/g,""),l=/[^0-9a-fA-F]/.exec(o.replace(/\s/g," ").replace(/ /g,"0"));return(l||i.length%2)&&g("ValueError",`non-hexadecimal number found in fromhex() arg at position ${l?l.index:o.length}`),new(e===m.bytes?U:ge)(Uint8Array.from(i.match(/../g)??[],a=>parseInt(a,16)))},{stat:!0}))}qe(m.bytearray,{append:[1,e=>{let t=K(e[1]);(t<0||t>255)&&g("ValueError","byte must be in range(0, 256)"),e[0].b=Uint8Array.from([...e[0].b,t])}],extend:[1,(e,t,s)=>{e[0].b=Uint8Array.from([...e[0].b,...s.arr(e[1])])}],clear:[0,e=>{e[0].b=new Uint8Array(0)}],reverse:[0,e=>{e[0].b=e[0].b.slice().reverse()}],copy:[0,e=>new ge(e[0].b.slice())],pop:[0,1,e=>{let t=[...e[0].b];t.length||g("IndexError","pop from empty bytearray");let[s]=t.splice(e[1]===void 0?-1:K(e[1]),1);return e[0].b=Uint8Array.from(t),s}]});var fi=e=>e.a,Ar=(e,t,s,r)=>{let n=e.length;s=s===void 0?0:K(s),r=r===void 0?n:K(r),s<0&&(s=Math.max(0,s+n)),r<0&&(r+=n);for(let o=s;o<Math.min(r,n);o++)if(Ve(e[o],t))return o;return-1},Zn=(e,t)=>{let s=e.every(n=>typeof n=="number"),r=!s&&e.every(n=>typeof n=="string"&&!Fs.test(n));return s?e.sort((n,o)=>n-o):r?e.sort((n,o)=>n<o?-1:n>o?1:0):e.sort((n,o)=>R(at("<",n,o))?-1:R(at("<",o,n))?1:0),e};function*Xs(e,t,s,r){let n=t.slice();if(r&&n.reverse(),s!==null){let o=[];for(let a of n)o.push([yield*e.callG(s,[a]),a]);let i=o.map(a=>a[0]),l=i.every(a=>typeof a=="number")||i.every(a=>typeof a=="string"&&!Fs.test(a));o.sort(l?(a,f)=>a[0]<f[0]?-1:a[0]>f[0]?1:0:(a,f)=>R(at("<",a[0],f[0]))?-1:R(at("<",f[0],a[0]))?1:0),n=o.map(a=>a[1])}else Zn(n);return r&&n.reverse(),n}qe(m.list,{append:[1,e=>{e[0].a.push(e[1])}],extend:[1,function*(e,t,s){let r=yield*s.toArr(e[1]),n=e[0].a,o=r.length;for(let i=0;i<o;i++)n.push(r[i])}],insert:[2,e=>{let t=K(e[1]),s=e[0].a.length;t<0&&(t=Math.max(0,t+s)),e[0].a.splice(t,0,e[2])}],pop:[0,1,e=>{let t=e[0].a;if(t.length||g("IndexError","pop from empty list"),e[1]===void 0)return t.pop();let s=K(e[1]);return s<0&&(s+=t.length),(s<0||s>=t.length)&&g("IndexError","pop index out of range"),t.splice(s,1)[0]}],remove:[1,e=>{let t=Ar(e[0].a,e[1]);t<0&&g("ValueError","list.remove(x): x not in list"),e[0].a.splice(t,1)}],clear:[0,e=>{e[0].a.length=0}],copy:[0,e=>$(e[0].a.slice())],reverse:[0,e=>{e[0].a.reverse()}],index:[1,3,e=>{let t=Ar(e[0].a,e[1],e[2],e[3]);return t<0&&g("ValueError",`${ne(e[1])} is not in list`),t}],count:[1,e=>e[0].a.filter(t=>Ve(t,e[1])).length],__reversed__:[0,e=>ps(e[0])]});Ws(m.list,{sort:["* key=None reverse=False",function*([e,t,s],r){e.a=yield*Xs(r,e.a,t,R(s))}]});qe(m.tuple,{index:[1,3,e=>{let t=Ar(fi(e[0]),e[1],e[2],e[3]);return t<0&&g("ValueError","tuple.index(x): x not in tuple"),t}],count:[1,e=>e[0].a.filter(t=>Ve(t,e[1])).length]});qe(m.range,{index:[1,e=>{let t=Tt(e[0]).indexOf(e[1]);return t<0&&g("ValueError",`${ne(e[1])} is not in range`),t}],count:[1,e=>+Vt(null,e[0],e[1])]});m.range.gs={start:e=>e.start,stop:e=>e.stop,step:e=>e.step};m.slice.gs={start:e=>e.start,stop:e=>e.stop,step:e=>e.step};qe(m.slice,{indices:[1,e=>F(...En(e[0],K(e[1])))]});var ps=e=>{if(e instanceof te){let r=e.keys(),n=r.length;return new ke(()=>n>0?r[--n]:C,"dict_reversekeyiterator")}if(e instanceof zt){let r=wn(e),n=r.length;return new ke(()=>n>0?r[--n]:C,"dict_reversevalueiterator")}if(e instanceof Is){let r=e.n;return new ke(()=>r>0?e.at(--r):C,"range_iterator")}if(e instanceof pt){let r=e.a.length;return new ke(()=>(r=Math.min(r,e.a.length),r>0?e.a[--r]:C),"list_reverseiterator")}let t=e instanceof Ye?null:Tt(e);if(!t){if(Ot(e)!==void 0&&Ee(Se(e),"__getitem__")){let r=Ot(e);return new ke(()=>r>0?Ie.vm.getitem(e,--r):C,"reversed")}g("TypeError",`'${M(e)}' object is not reversible`)}let s=t.length;return new ke(()=>s>0?t[--s]:C,"reversed")},di=(e,t)=>{throw new J(pe("KeyError",t))};function*Pr(e,t,s,r,n="update"){let o=t.cls.native||!Ee(t.cls,"__setitem__")?(i,l)=>t.set(i,l):null;if(s!==void 0)if(s instanceof te)for(let[i,l]of s.items())t.set(i,l);else if(s!==null&&typeof s=="object"&&Ut(s.cls,"keys"))for(let i of yield*e.toArr(e.callSync(e.getattr(s,"keys"),[])))t.set(i,e.getitem(s,i));else{let i=yield*e.toArr(s),l=0;for(let a of i){let f;try{f=e.arr(a)}catch{g("TypeError",`cannot convert dictionary update sequence element #${l} to a sequence`)}f.length!==2&&g("ValueError",`dictionary update sequence element #${l} has length ${f.length}; 2 is required`),t.set(f[0],f[1]),l++}}if(r)for(let[i,l]of r.items())t.set(i,l);return null}qe(m.dict,{get:[1,2,e=>{let t=e[0].get(e[1]);return t===void 0?e[2]??null:t}],keys:[0,e=>new zt(e[0],"keys")],values:[0,e=>new zt(e[0],"values")],items:[0,e=>new zt(e[0],"items")],pop:[1,2,e=>{let t=e[0].get(e[1]);if(t===void 0){if(e[2]!==void 0)return e[2];di(e[0],e[1])}return e[0].del(e[1]),t}],popitem:[0,e=>{let t=e[0].keys();t.length||g("KeyError","popitem(): dictionary is empty");let s=t.at(-1),r=e[0].get(s);return e[0].del(s),F(s,r)}],setdefault:[1,2,e=>{let t=e[0].get(e[1]);return t!==void 0?t:(e[0].set(e[1],e[2]??null),e[2]??null)}],clear:[0,e=>{e[0].m.clear()}],copy:[0,e=>e[0].copy()],__reversed__:[0,e=>ps(e[0])]});m.dict.d.set("update",V("update",1,2,function*(e,t,s){return yield*Pr(s,e[0],e[1],t)},{kw:!0,owner:m.dict}));m.dict.d.set("fromkeys",V("fromkeys",2,3,function*(e,t,s){let r=e[0]===m.dict?new te:s.callSync(e[0],[]);for(let n of yield*s.toArr(e[1]))r.set(n,e[2]??null);return r},{cm:!0}));var qt=function*(e,t){return t instanceof Ye?t:Ye.from(yield*e.toArr(t))};for(let e of[m.set,m.frozenset]){for(let[t,s]of[["union","|"],["intersection","&"],["difference","-"],["symmetric_difference","^"]])qe(e,{[t]:[0,1/0,function*(r,n,o){let i=r[0];for(let l of r.slice(1))i=Dt(s,i,yield*qt(o,l));return i===r[0]&&(i=new Ye(i.fz),i.m=new Map(r[0].m)),i}]});qe(e,{issubset:[1,function*(t,s,r){return at("<=",t[0],yield*qt(r,t[1]))}],issuperset:[1,function*(t,s,r){return at(">=",t[0],yield*qt(r,t[1]))}],isdisjoint:[1,function*(t,s,r){return Dt("&",t[0],yield*qt(r,t[1])).size===0}],copy:[0,t=>{let s=new Ye(t[0].fz);return s.m=new Map(t[0].m),s}]})}qe(m.set,{add:[1,e=>{e[0].add(e[1])}],remove:[1,e=>{e[0].del(e[1])||g("KeyError",e[1])}],discard:[1,e=>{e[0].del(e[1])}],pop:[0,e=>{let t=e[0].order();t.length||g("KeyError","pop from an empty set");let s=t[0];return e[0].del(s),s}],clear:[0,e=>{e[0].m.clear(),e[0].o=null}],update:[0,1/0,function*(e,t,s){for(let r of e.slice(1))for(let n of yield*s.toArr(r))e[0].add(n)}],intersection_update:[1,function*(e,t,s){e[0].m=Dt("&",e[0],yield*qt(s,e[1])).m,e[0].o=null}],difference_update:[1,function*(e,t,s){e[0].m=Dt("-",e[0],yield*qt(s,e[1])).m,e[0].o=null}],symmetric_difference_update:[1,function*(e,t,s){e[0].m=Dt("^",e[0],yield*qt(s,e[1])).m,e[0].o=null}]});var wt=e=>{let t=N(e);return typeof t=="boolean"?+t:t};qe(m.int,{bit_length:[0,e=>It(wt(e[0]))],bit_count:[0,e=>{let t=Xe(wt(e[0]));return(t<0n?-t:t).toString(2).replace(/0/g,"").length}],conjugate:[0,e=>wt(e[0])],is_integer:[0,()=>!0],as_integer_ratio:[0,e=>F(wt(e[0]),1)],__index__:[0,e=>wt(e[0])]});m.int.gs={real:e=>wt(e),imag:()=>0,numerator:e=>wt(e),denominator:()=>1};Ws(m.int,{to_bytes:["length=1 byteorder=big * signed=False",([e,t,s,r])=>{let n=Xe(wt(e));t=K(t),n<0n&&!R(r)&&g("OverflowError","can't convert negative int to unsigned");let o=1n<<BigInt(t*8);(R(r)?n>=o/2n||n<-o/2n:n>=o)&&g("OverflowError","int too big to convert"),n<0n&&(n+=o);let i=new Uint8Array(t);for(let l=t-1;l>=0;l--)i[l]=Number(n&255n),n>>=8n;return s==="little"?i.reverse():s!=="big"&&g("ValueError","byteorder must be either 'little' or 'big'"),new U(i)}]});{let e=Je("from_bytes","bytes byteorder=big * signed=False",([t,s,r],n)=>{let o=0n,i=[...t.b??n.arr(t)];s==="little"&&i.reverse();for(let l of i)o=o<<8n|BigInt(l);return R(r)&&i.length&&i[0]&128&&(o-=1n<<BigInt(i.length*8)),Ze(o)});e.stat=!0,m.int.d.set("from_bytes",e)}qe(m.float,{is_integer:[0,e=>Number.isInteger(e[0].v)],hex:[0,e=>{let t=e[0].v;if(t===0)return"0x0.0p+0";let s=Math.floor(Math.log2(Math.abs(t)));return`${t<0?"-":""}0x1.${Math.round((Math.abs(t)/2**s-1)*2**52).toString(16).padStart(13,"0")}p${s<0?"":"+"}${s}`}],as_integer_ratio:[0,e=>{let[t,s]=fn(e[0].v);return F(Ze(e[0].v<0?-t:t),Ze(s))}],conjugate:[0,e=>e[0]]});m.float.gs={real:e=>e,imag:()=>z(0)};var Tr=function*(e,t,s){let r=yield new br(e,t,s);if(r===C){let n=e.ret;throw e.ret=null,new J(n===null?pe("StopIteration"):pe("StopIteration",n))}return r},Qn=(e,t)=>e instanceof je?t.callSync(e,[]):e;qe(m.generator,{__next__:[0,(function*(e){return yield*Tr(e[0],null,null)})],send:[1,function*(e){return yield*Tr(e[0],e[1],null)}],throw:[1,3,function*(e,t,s){let r=Qn(e[1],s);e[2]instanceof lt&&(r=e[2]),r instanceof lt||g("TypeError","exceptions must be classes or instances deriving from BaseException, not "+M(r));let n=new J(r);return n.seen=!0,yield*Tr(e[0],null,n)}],close:[0,function*(e){let t=e[0];if(t.st==="new")return t.st="done",null;if(t.st==="done")return null;try{(yield new br(t,null,new J(pe("GeneratorExit"))))!==C&&g("RuntimeError","generator ignored GeneratorExit")}catch(s){if(!(s instanceof J)||!(kt(s.exc.cls,m.GeneratorExit)||kt(s.exc.cls,m.StopIteration)))throw s}return null}],__iter__:[0,e=>e[0]]});m.generator.gs={__name__:e=>e.name,__qualname__:e=>e.qual,gi_running:e=>e.st==="run"};var Ys=m.object,Ct=(e,t)=>qe(e,t),Bn=e=>Se(e);Ct(Ys,{__init__:[0,1/0,(e,t)=>{let s=Se(e[0]);return(e.length>1||t?.size)&&!Ee(s,"__new__")&&!(e[0]instanceof lt)&&g("TypeError",Ee(s,"__init__")?"object.__init__() takes exactly one argument (the instance to initialize)":`${s.name}() takes no arguments`),null}],__repr__:[0,e=>{let t=Bn(e[0]);return e[0]instanceof Pe&&e[0].v===void 0?`<${t.mod==="builtins"?t.qual:t.mod+"."+t.qual} object at ${ci(e[0])}>`:st(e[0],ne)}],__str__:[0,e=>Ee(Bn(e[0]),"__repr__")?ne(e[0]):st(e[0],Me)],__eq__:[1,e=>e[0]===e[1]?!0:e[0]instanceof Pe&&e[0].v===void 0?bt:st(e[0],t=>Ve(t,e[1]))],__ne__:[1,e=>!Ve(e[0],e[1])],__hash__:[0,e=>e[0]instanceof Pe&&e[0].v===void 0?Pt(new Ir(e[0])):st(e[0],Pt)],__setattr__:[2,(e,t,s)=>{if(e[0]instanceof je)return e[0].native&&g("TypeError",`cannot set '${e[1]}' attribute of immutable type '${e[0].name}'`),e[0].d.set(e[1],e[2]),Ie.ver++,null;s.setraw(e[0],e[1],e[2])===vn&&s.callSync(...s.tail)}],__delattr__:[1,(e,t,s)=>{e[0].d?.del(e[1])||s.noattr(e[0],e[1])}],__getattribute__:[1,(e,t,s)=>s.getattr(e[0],e[1])],__format__:[1,e=>e[1]?st(e[0],t=>is(t,e[1])):Me(e[0])],__dir__:[0,(e,t,s)=>s.callSync(s.builtins.get("dir"),[e[0]])]});Ys.d.get("__init__").kw=!0;for(let e of["__lt__","__le__","__gt__","__ge__"]){let t={__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[e];for(let s of[m.int,m.float,m.str,m.list,m.tuple])Ct(s,{[e]:[1,r=>{try{return st(r[0],n=>at(t,n,r[1]))}catch{return bt}}]})}var Ir=class{constructor(t){this.o=t,this.cls=Ys}},ci=e=>/at (0x[0-9a-f]+)/.exec(ne(new it(e,new dt("x",()=>null))))[1];function st(e,t){if(e===null||typeof e!="object")return t(e);if(e instanceof Pe)return e.v!==void 0?t(e.v):t(e);let s=e.cls,r=s.mro.find(o=>o.native);if(s===r)return t(e);let n=Object.hasOwn(e,"cls");e.cls=r;try{return t(e)}finally{n?e.cls=s:delete e.cls}}{let e=V("__new__",1,1/0,(t,s,r)=>{let n=t[0];if(n instanceof je||g("TypeError",`object.__new__(X): X is not a type object (${M(n)})`),n.abs?.length&&g("TypeError",`Can't instantiate abstract class ${n.name} without an implementation for abstract method${n.abs.length>1?"s":""} ${n.abs.map(i=>`'${i}'`).join(", ")}`),n.alloc)return n.alloc(n,t.slice(1));let o=n.mro.find(i=>i.make);return r.wrapPrim(n,r.callSync(o.make,t.slice(1),null))},{kw:!0,stat:!0});Ys.d.set("__new__",e);for(let t of[m.int,m.str,m.float,m.tuple])t.d.set("__new__",e)}for(let e of[m.list,m.tuple,m.dict,m.set,m.frozenset,m.str,m.bytes,m.bytearray,m.range])Ct(e,{__len__:[0,t=>st(t[0],Ot)],__iter__:[0,(t,s,r)=>st(t[0],n=>Tn(r,n))],__contains__:[1,(t,s,r)=>st(t[0],n=>{let o=Vt(r,n,t[1]);return o===void 0?!1:o})]});for(let e of[m.list,m.tuple,m.dict,m.bytes,m.bytearray,m.range])Ct(e,{__getitem__:[1,(t,s,r)=>st(t[0],n=>hr(r,n,t[1]))]});for(let e of[m.list,m.dict,m.bytearray])Ct(e,{__setitem__:[2,(t,s,r)=>st(t[0],n=>{Ls(r,n,t[1],t[2])})],__delitem__:[1,(t,s,r)=>st(t[0],n=>{Rs(r,n,t[1])})]});{let e=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor"];for(let t of[m.int,m.float,m.str,m.list,m.tuple,m.set,m.frozenset,m.dict])e.forEach((s,r)=>{t===m.str&&![0,2,5].includes(r)||(t===m.list||t===m.tuple)&&![0,2].includes(r)||t===m.dict&&r!==10||(t===m.set||t===m.frozenset)&&![1,9,10,11].includes(r)||t===m.float&&r>6||Ct(t,{[`__${s}__`]:[1,n=>st(n[0],o=>ls(r,N(o),N(n[1]))??bt)],[`__r${s}__`]:[1,n=>st(n[0],o=>ls(r,N(n[1]),N(o))??bt)]})});for(let t of[m.int,m.float])Ct(t,{__neg__:[0,s=>ls(2,N(s[0]),-1)],__abs__:[0,s=>R(at("<",s[0],0))?ls(2,N(s[0]),-1):N(s[0])],__bool__:[0,s=>R(N(s[0]))],__int__:[0,s=>le(N(s[0]))?wt(s[0]):ss(s[0].v)],__float__:[0,s=>z(ot(N(s[0])))],__round__:[0,1,(s,r,n)=>n.callSync(n.builtins.get("round"),s)]})}m.list.alloc=e=>{let t=new pt([]);return e!==m.list&&(t.cls=e),t};m.dict.alloc=e=>{let t=new te;return e!==m.dict&&(t.cls=e),t};m.set.alloc=e=>{let t=new Ye(!1);return t.cls=e,t};m.list.d.set("__init__",V("list",1,2,function*(e,t,s){e[0].a=e[1]===void 0?[]:(yield*s.toArr(e[1])).slice()},{stat:!0}));m.set.d.set("__init__",V("set",1,2,function*(e,t,s){if(e[1]!==void 0)for(let r of yield*s.toArr(e[1]))e[0].add(r)},{stat:!0}));m.dict.d.set("__init__",V("dict",1,2,function*(e,t,s){yield*Pr(s,e[0],e[1],t)},{kw:!0,stat:!0}));for(let e of[m.list,m.set,m.dict]){let t=e.d.get("__init__");t.owner=e,t.stat=!1,t.name="__init__"}m.tuple.make=V("tuple",0,1,function*(e,t,s){return e[0]===void 0?F():e[0]instanceof ie&&e[0].cls===m.tuple?e[0]:new ie((yield*s.toArr(e[0])).slice())});m.frozenset.make=V("frozenset",0,1,function*(e,t,s){return e[0]===void 0?new Ye(!0):Ye.from(yield*s.toArr(e[0]),!0)});m.str.make=Je("str","object='' encoding=None errors=None",([e,t,s])=>t!==null||s!==null?(e instanceof U||e instanceof ge||g("TypeError",typeof e=="string"?"decoding str is not supported":`decoding to str: need a bytes-like object, ${M(e)} found`),gt(e.b,t??"utf-8",s??"strict")):Me(e));m.int.make=Je("int","x=0 / base=None",([e,t])=>{let s=N(e);if(t!==null&&(t=K(t),t!==0&&(t<2||t>36)&&g("ValueError","int() base must be >= 2 and <= 36, or 0"),typeof s!="string"&&!(s instanceof U)&&g("TypeError","int() can't convert non-string with explicit base")),typeof s=="number"||typeof s=="bigint")return s;if(typeof s=="boolean")return+s;if(s instanceof Ne)return ss(s.v);let r=Ee(Se(e),"__int__")??Ee(Se(e),"__index__");if(r)return Ie.vm.callSync(r,[e]);if(typeof s=="string"||s instanceof U||s instanceof ge){let n=typeof s=="string"?s:he(s.b),o=As(n,t??10);return o===void 0&&g("ValueError",`invalid literal for int() with base ${t??10}: ${ne(s)}`),o}g("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${M(e)}'`)});m.float.make=V("float",0,1,([e=0])=>{let t=N(e);if(t instanceof Ne)return t;if(le(t))return z(ot(t));let s=Ee(Se(e),"__float__");if(s)return Ie.vm.callSync(s,[e]);if(typeof t=="string"||t instanceof U){let r=un(typeof t=="string"?t:he(t.b));return r===void 0&&g("ValueError",`could not convert string to float: ${ne(t)}`),z(r)}g("TypeError",`float() argument must be a string or a real number, not '${M(e)}'`)});m.bool.make=V("bool",0,1,([e])=>e===void 0?!1:R(e));var Hn=(e,t)=>Je(e,"source=None encoding=None errors=strict",function*([s,r,n],o){if(s===null)return new t(new Uint8Array(0));if(typeof N(s)=="string")return r===null&&g("TypeError","string argument without an encoding"),new t(rt(N(s),r,n));if(s instanceof U||s instanceof ge)return new t(Uint8Array.from(s.b));if(le(s)){let a=K(s);return a<0&&g("ValueError","negative count"),a>2e8&&g("MemoryError",""),new t(new Uint8Array(a))}let i=Ee(Se(s),"__bytes__");if(i)return o.callSync(i,[s]);let l;try{l=yield*o.toArr(s)}catch(a){throw a instanceof J&&/not iterable/.test(Me(a.exc))&&g("TypeError",`cannot convert '${M(s)}' object to ${e}`),a}return new t(Uint8Array.from(l,a=>{let f=K(a);return(f<0||f>255)&&g("ValueError",`${e==="bytes"?"bytes":"byte"} must be in range(0, 256)`),f}))});m.bytes.make=Hn("bytes",U);m.bytearray.make=Hn("bytearray",ge);m.range.make=V("range",1,3,e=>{let[t,s,r]=e.map(n=>le(n)||n!==null&&typeof n=="object"&&!(n instanceof Ne)?K(n):g("TypeError",`'${M(n)}' object cannot be interpreted as an integer`));return r===0&&g("ValueError","range() arg 3 must not be zero"),e.length===1?new Is(0,t,1):new Is(t,s,r??1)});m.slice.make=V("slice",1,3,e=>e.length===1?new _r(null,e[0],null):new _r(e[0],e[1],e[2]??null));m.property.make=Je("property","fget=None fset=None fdel=None doc=None",([e,t,s,r])=>new rs(e,t,s,r));qe(m.property,{getter:[1,e=>new rs(e[1],e[0].s,e[0].del)],setter:[1,e=>new rs(e[0].g,e[1],e[0].del)],deleter:[1,e=>new rs(e[0].g,e[0].s,e[1])]});m.property.gs={fget:e=>e.g,fset:e=>e.s,fdel:e=>e.del};m.staticmethod.make=V("staticmethod",1,1,([e])=>new gn(e));m.classmethod.make=V("classmethod",1,1,([e])=>new hn(e));m.staticmethod.gs={__func__:e=>e.f};m.classmethod.gs={__func__:e=>e.f};m.type.make=null;m.type.d.set("__call__",V("__call__",1,1/0,function*(e,t,s){let r=s.build(e[0],e.slice(1),t);return r!==void 0?r:yield new Ms(s.nf)},{kw:!0,owner:m.type}));m.type.d.set("__new__",V("__new__",4,4,(e,t,s)=>s.mkclass(e[0],e[1],e[2].a.length?e[2].a:[m.object],e[3]),{kw:!0,stat:!0}));m.type.d.set("__init__",V("__init__",1,4,()=>null,{kw:!0,owner:m.type}));m.type.d.set("__instancecheck__",V("__instancecheck__",2,2,e=>os(e[1],e[0]),{owner:m.type}));m.module.make=V("module",1,2,([e,t])=>{let s=new vt(e);return s.d.set("__doc__",t??null),s});m.function.gs={__name__:e=>e.name,__qualname__:e=>e.qual,__doc__:e=>e.doc,__module__:e=>e.G2??e.g.get("__name__")??null,__defaults__:e=>e.defs.length?F(...e.defs):null,__kwdefaults__:e=>e.kwd,__annotations__:e=>e.ann??=new te,__code__:e=>e.code,__globals__:e=>e.g,__closure__:e=>e.cells.length?F(...e.cells):null,__dict__:e=>e.d??=new te};m.function.ss={__name__:(e,t)=>{e.name=t},__qualname__:(e,t)=>{e.qual=t},__doc__:(e,t)=>{e.doc=t},__module__:(e,t)=>{e.G2=t},__defaults__:(e,t)=>{e.defs=t?.a??[]},__annotations__:(e,t)=>{e.ann=t}};m.cell.gs={cell_contents:e=>e.v};var _i={__self__:e=>e.self,__func__:e=>e.f,__name__:e=>e.f.name,__qualname__:e=>e.f.qual??`${e.f.owner?.name}.${e.f.name}`,__doc__:e=>e.f.doc,__module__:e=>e.f.g?.get("__name__")??null};m.method.gs=_i;var eo={__name__:e=>e.name??e.f.name,__qualname__:e=>(e.owner??e.f?.owner?(e.owner??e.f.owner).name+".":"")+(e.name??e.f.name),__doc__:e=>e.doc??null,__module__:e=>e.owner?void 0:e.mod??"builtins",__self__:e=>e.self??null};m.builtin_function_or_method.gs=eo;m.wrapper.gs=eo;Object.defineProperty(it.prototype,"cls",{get(){return this.f instanceof dt?m.builtin_function_or_method:m.method}});Object.defineProperty(Object.getPrototypeOf(new ft({})),"call",{value:void 0});qe(m.BaseException,{__init__:[0,1/0,e=>{e[0].args=e.slice(1)}],with_traceback:[1,e=>(e[0].tb=e[1]?.L??null,e[0])],add_note:[1,e=>{(e[0].notes??=$([])).a.push(e[1])}]});m.BaseException.gs={args:e=>F(...e.args),__traceback__:e=>e.tb?new Ps(e.tb):null,__cause__:e=>e.cause,__context__:e=>e.ctx,__suppress_context__:e=>e.sup,__notes__:e=>e.notes??void 0};m.BaseException.ss={args:(e,t)=>{e.args=Ie.vm.arr(t)},__cause__:(e,t)=>{e.cause=t,e.sup=!0},__context__:(e,t)=>{e.ctx=t},__traceback__:(e,t)=>{e.tb=t?.L??null},__suppress_context__:(e,t)=>{e.sup=t}};m.StopIteration.gs={value:e=>e.args[0]??null};m.SystemExit.gs={code:e=>e.args.length>1?F(...e.args):e.args[0]??null};m.ImportError.gs={name:e=>e.mn??null,path:()=>null,msg:e=>e.args[0]??null};m.AttributeError.gs={name:e=>e.an??null,obj:e=>e.ao??null};m.NameError.gs={name:e=>e.nn??null};m.SyntaxError.gs={msg:e=>e.args[0]??null,lineno:e=>e.sy?.l??null,offset:e=>e.sy?e.sy.c+1:null,text:e=>e.sy?.text??null,filename:e=>e.sy?.file??null};m.UnicodeError.gs={encoding:e=>e.args[0],object:e=>e.args[1],start:e=>e.args[2],end:e=>e.args[3],reason:e=>e.args[4]};var Or={ENOENT:[2,"No such file or directory","FileNotFoundError"],EACCES:[13,"Permission denied","PermissionError"],EPERM:[1,"Operation not permitted","PermissionError"],EEXIST:[17,"File exists","FileExistsError"],ENOTDIR:[20,"Not a directory","NotADirectoryError"],EISDIR:[21,"Is a directory","IsADirectoryError"],ENOTEMPTY:[39,"Directory not empty","OSError"],ELOOP:[40,"Too many levels of symbolic links","OSError"],ECONNREFUSED:[111,"Connection refused","ConnectionRefusedError"],ETIMEDOUT:[110,"Connection timed out","TimeoutError"],ECONNRESET:[104,"Connection reset by peer","ConnectionResetError"],EHOSTUNREACH:[113,"No route to host","OSError"],EADDRINUSE:[98,"Address already in use","OSError"],EBADF:[9,"Bad file descriptor","OSError"],EPIPE:[32,"Broken pipe","BrokenPipeError"],EINVAL:[22,"Invalid argument","OSError"],ESRCH:[3,"No such process","ProcessLookupError"],ENOTCONN:[107,"Transport endpoint is not connected","OSError"],ENOEXEC:[8,"Exec format error","OSError"]},Wn=Object.fromEntries(Object.values(Or).map(e=>[e[0],e[2]]));{let e=m.OSError.alloc,t=(s,r)=>{s===m.OSError&&r.length>=2&&Wn[r[0]]&&(s=m[Wn[r[0]]]);let n=e(s,r);return r.length>=2&&r.length<=5&&(n.en=r[0],n.es=r[1],r.length>=3&&(n.fn=r[2],n.args=r.slice(0,2)),r.length===5&&(n.fn2=r[4])),n};for(let s of Os)kt(m[s],m.OSError)&&(m[s].alloc=t);m.OSError.d.set("__init__",V("__init__",1,1/0,s=>{let r=t(m.OSError,s.slice(1));for(let n of["en","es","fn","fn2"])r[n]!==void 0&&(s[0][n]=r[n]);s[0].args=r.args},{owner:m.OSError})),m.OSError.gs={errno:s=>s.en??null,strerror:s=>s.es??null,filename:s=>s.fn??null,filename2:s=>s.fn2??null}}var ce=(e,t,s)=>{let[r,n,o]=Or[e]??[5,e,"OSError"],i=m.OSError.alloc(m[o],s!==void 0?[r,n,t,null,s]:t===void 0?[r,n]:[r,n,t]);throw new J(i)};var qr=(e,t,s)=>{let r=s.replace(/\r\n?/g,`
`).split(`
`),n=pe(e.kind??"SyntaxError",e.message);return n.sy={file:t,l:e.l,c:e.c,el:e.el,ec:e.ec,text:r[e.l-1]??null,more:!!e.more},new J(n)};function Cr(e,t,{mode:s="exec",repl:r=!1,hide:n=!1,warn:o}={}){if(e.includes("\0"))throw qr(new qs("source code cannot contain null bytes",1,0),t,e.replace(/\0/g," "));e.charCodeAt(0)===65279&&(e=e.slice(1));let i;try{i=xn(kr(e,{mode:s}),t,{repl:r,lines:e.replace(/\r\n?/g,`
`).split(`
`)})}catch(l){throw l instanceof qs?qr(l,t,e):l instanceof RangeError?qr(new qs("too many nested parentheses",1,0),t,e):l}if(An(i),n){let l=a=>{a.hide=!0;for(let f of a.consts)f instanceof Cs&&!f.hide&&l(f)};l(i)}return i.warn?.length&&o?.(i.warn,t,e),i}var to=(e,t)=>{let s=[],r=n=>{n instanceof je?s.push(n):n instanceof ie?n.a.forEach(r):n instanceof js&&n.o?.rep?.()==="Union"?n.a.forEach(o=>r(o===null?m.NoneType:o)):n?.asBase?s.push(n.asBase):n instanceof js?g("TypeError",`${t}() argument 2 cannot be a parameterized generic`):g("TypeError",t==="isinstance"?"isinstance() arg 2 must be a type, a tuple of types, or a union":"issubclass() arg 2 must be a class, a tuple of classes, or a union")};return r(e),s},so=(e,t)=>{if(os(e,t))return!0;if(t.isabc&&t.check)return t.check(e);let s=t.cls!==m.type&&Ee(t.cls,"__instancecheck__");return s?R(Ie.vm.callSync(s,[t,e])):!1},pi={enumerate:null,zip:null,map:null,filter:null,reversed:null};for(let e of Object.keys(pi))m[e]=bn(e);var Ke={},ye=(e,t,s,r,n)=>{Ke[e]=V(e,t,s,r,n)},Ft=(e,t,s,r)=>{Ke[e]=Je(e,t,s,r)};ye("abs",1,1,([e])=>{let t=Ee(Se(e),"__abs__");if(t)return Ie.vm.callSync(t,[e]);let s=N(e);if(le(s))return s<0?Ts(0,s):typeof s=="boolean"?+s:s;if(s instanceof Ne)return z(Math.abs(s.v));if(s?.abs)return s.abs();g("TypeError",`bad operand type for abs(): '${M(e)}'`)});for(let[e,t,s]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])ye(e,1,1,([r])=>{let n=N(r);return le(n)||(n=K(r)),typeof n=="boolean"&&(n=+n),(n<0?"-":"")+s+pn(n,t)});ye("divmod",2,2,function*([e,t],s,r){if(jt(N(e))&&jt(N(t))){let o=N(e),i=N(t);if(le(o)&&le(i))return i==0&&g("ZeroDivisionError","integer division or modulo by zero"),F(Ss(typeof o=="boolean"?+o:o,typeof i=="boolean"?+i:i),nn(typeof o=="boolean"?+o:o,typeof i=="boolean"?+i:i));let l=ot(o),a=ot(i);return a===0&&g("ZeroDivisionError","float divmod()"),F(z(an(l,a)),z(ln(l,a)))}let n=Ee(Se(e),"__divmod__");return n?yield*r.callG(n,[e,t]):(Se(e).native&&Se(t).native&&g("TypeError",`unsupported operand type(s) for divmod(): '${M(e)}' and '${M(t)}'`),F(yield*yt(r,4,e,t),yield*yt(r,5,e,t)))});Ft("pow","base exp mod=None",function*([e,t,s],r){return s!==null?([e,t,s].every(n=>le(N(n)))||g("TypeError","pow() 3rd argument not allowed unless all arguments are integers"),on(N(e),N(t),N(s))):yield*yt(r,6,e,t)});Ft("round","number ndigits=None",([e,t])=>{let s=Ee(Se(e),"__round__");if(s)return Ie.vm.callSync(s,t===null?[e]:[e,t]);let r=N(e);if(le(r))return t===null?typeof r=="boolean"?+r:r:cn(typeof r=="boolean"?+r:r,K(t));if(r instanceof Ne)return t===null?_n(r.v):z(dn(r.v,K(t)));g("TypeError",`type ${M(e)} doesn't define __round__ method`)});Ft("sum","iterable / start=0",function*([e,t],s){typeof N(t)=="string"&&g("TypeError","sum() can't sum strings [use ''.join(seq) instead]");let r=yield*s.toArr(e),n=0;if(typeof t=="number")for(;n<r.length&&typeof r[n]=="number";n++)t=vs(t,r[n]);if(jt(t)&&typeof t!="boolean"&&r[n]instanceof Ne||t instanceof Ne){let o=ot(t),i=0;for(;n<r.length;n++){let l=r[n];if(!(l instanceof Ne)&&typeof l!="number")break;let a=l instanceof Ne?l.v:l,f=o+a;Math.abs(o)>=Math.abs(a)?i+=o-f+a:i+=a-f+o,o=f}i&&Number.isFinite(i)&&(o+=i),t=z(o)}for(;n<r.length;n++)t=yield*yt(s,0,t,r[n]),(n&4095)===4095&&(yield Gt);return t});var ro=(e,t)=>{Ke[e]=V(e,0,1/0,function*(s,r,n){let o=null,i;for(let[c,d]of r?.items()??[])c==="key"?o=d:c==="default"?i=d:g("TypeError",`${e}() got an unexpected keyword argument '${c}'`);s.length||g("TypeError",`${e} expected at least 1 argument, got 0`),s.length>1&&i!==void 0&&g("TypeError",`Cannot specify a default for ${e}() with multiple positional arguments`);let l=s.length===1?yield*n.toArr(s[0]):s;if(!l.length){if(i!==void 0)return i;g("ValueError",`${e}() iterable argument is empty`)}let a=l[0],f=o===null?a:yield*n.callG(o,[a]);for(let c=1;c<l.length;c++){let d=o===null?l[c]:yield*n.callG(o,[l[c]]);R(at(t,d,f))&&(a=l[c],f=d)}return a},{kw:!0})};ro("max",">");ro("min","<");ye("chr",1,1,([e])=>{let t=K(e);return(t<0||t>1114111)&&g("ValueError","chr() arg not in range(0x110000)"),String.fromCodePoint(t)});ye("ord",1,1,([e])=>{let t=N(e);if(typeof t=="string"){let s=gr(t);return s.length!==1&&g("TypeError",`ord() expected a character, but string of length ${s.length} found`),t.codePointAt(0)}if(t instanceof U||t instanceof ge)return t.b.length!==1&&g("TypeError",`ord() expected a character, but string of length ${t.b.length} found`),t.b[0];g("TypeError",`ord() expected string of length 1, but ${M(e)} found`)});ye("repr",1,1,([e])=>ne(e));ye("ascii",1,1,([e])=>Nn(e));ye("format",1,2,([e,t=""])=>(typeof N(t)!="string"&&g("TypeError",`format() argument 2 must be str, not ${M(t)}`),is(e,N(t))));ye("len",1,1,([e])=>{let t=Ot(e);return t===void 0&&g("TypeError",`object of type '${M(e)}' has no len()`),t});ye("id",1,1,([e])=>mn(e));ye("hash",1,1,([e])=>Pt(e));ye("callable",1,1,([e])=>e instanceof ft||e instanceof dt||e instanceof it||e instanceof je||!!(e!==null&&typeof e=="object"&&(Ee(e.cls,"__call__")||e.call)));ye("isinstance",2,2,([e,t])=>to(t,"isinstance").some(s=>so(e,s)));ye("issubclass",2,2,([e,t])=>(e instanceof je||g("TypeError","issubclass() arg 1 must be a class"),to(t,"issubclass").some(s=>kt(e,s)||!!(s.isabc&&s.subcheck?.(e)))));var Js=(e,t)=>{let s=N(e);return typeof s!="string"&&g("TypeError",t==="getattr"||t==="hasattr"?`attribute name must be string, not '${M(e)}'`:`attribute name must be string, not '${M(e)}'`),s};ye("getattr",2,3,([e,t,s],r,n)=>n.getattr(e,Js(t,"getattr"),s));ye("hasattr",2,2,([e,t],s,r)=>r.getattr(e,Js(t,"hasattr"),C)!==C);ye("setattr",3,3,([e,t,s],r,n)=>(n.setattr(e,Js(t),s)!==null&&n.callSync(...n.tail),null));ye("delattr",2,2,([e,t],s,r)=>(r.delattr(e,Js(t))!==null&&r.callSync(...r.tail),null));var xt=e=>{let t=e.th.f;for(;t&&!t.code;)t=t.back;return t},Zs=e=>{if(!e.L||!e.code.vars.length&&!e.code.cells.length)return e.N??e.G;if(e.N)return e.N;let t=new te;return e.code.vars.forEach((s,r)=>{e.L[r]!==void 0&&!/^\.\d/.test(s)&&t.set(s,e.L[r])}),e.code.cells.forEach((s,r)=>{let n=e.C?.[r]?.v;n!==void 0&&s!=="__class__"&&t.set(s,n)}),t};ye("dir",0,1,(e,t,s)=>{if(!e.length)return $(Zs(xt(s)).keys().sort());let r=Ee(Se(e[0]),"__dir__");if(r)return $(s.arr(s.callSync(r,[e[0]])).slice().sort());let n=jn(e[0]).filter(o=>typeof o=="string");for(let o of["__init__","__new__","__repr__","__str__","__eq__","__hash__"])!(e[0]instanceof vt)&&!n.includes(o)&&n.push(o);return $(n.sort())});ye("vars",0,1,(e,t,s)=>{if(!e.length)return Zs(xt(s));let r=e[0];if(r instanceof vt||r instanceof je)return r.d;if(r!==null&&typeof r=="object"&&(!r.cls.native||r.d)&&!r.cls.slots)return r.d??=new te;g("TypeError","vars() argument must have __dict__ attribute")});ye("globals",0,0,(e,t,s)=>xt(s).G);ye("locals",0,0,(e,t,s)=>Zs(xt(s)));ye("iter",1,2,([e,t],s,r)=>{if(t===void 0)return r.iter(e);let n=!1;return new ke(function*(){if(n)return C;let o=yield*r.callG(e,[]);return Ve(o,t)?(n=!0,C):o},"callable_iterator",!0)});ye("next",1,2,function*([e,t],s,r){r.stopv=null;let n=yield*r.next(e);if(n===C){if(t!==void 0)return t;let o=e instanceof ns?e.ret:null;throw e instanceof ns&&(e.ret=null),new J(o!=null?pe("StopIteration",o):pe("StopIteration"))}return n});m.enumerate.make=Je("enumerate","iterable start=0",([e,t],s)=>{let r=s.iter(e),n=le(t)?t:K(t);return no(r)?new ke(()=>{let o=r.nx();if(o===C)return C;let i=F(n,o);return n=vs(n,1),i},"enumerate"):new ke(function*(){let o=yield*s.next(r);if(o===C)return C;let i=F(n,o);return n=vs(n,1),i},"enumerate",!0)});var no=e=>e instanceof ke&&!e.gen;m.zip.make=V("zip",0,1/0,(e,t,s)=>{let r=t?.get("strict");for(let l of t?.keys()??[])l!=="strict"&&g("TypeError",`zip() got an unexpected keyword argument '${l}'`);let n=e.map((l,a)=>{try{return s.iter(l)}catch(f){throw f instanceof J&&kt(f.exc.cls,m.TypeError)&&Se(l).native&&g("TypeError",`'${M(l)}' object is not iterable`),f}});if(!n.length)return new ke(()=>C,"zip");let o=!1,i=r!==void 0&&R(r);return n.every(no)&&!i?new ke(()=>{if(o)return C;let l=[];for(let a of n){let f=a.nx();if(f===C)return o=!0,C;l.push(f)}return new ie(l)},"zip"):new ke(function*(){if(o)return C;let l=[];for(let a=0;a<n.length;a++){let f=yield*s.next(n[a]);if(f===C){if(o=!0,i){a&&g("ValueError",`zip() argument ${a+1} is shorter than argument${a>1?"s 1-"+a:" 1"}`);for(let c=1;c<n.length;c++)(yield*s.next(n[c]))!==C&&g("ValueError",`zip() argument ${c+1} is longer than argument${c>1?"s 1-"+c:" 1"}`)}return C}l.push(f)}return new ie(l)},"zip",!0)},{kw:!0});m.map.make=V("map",0,1/0,(e,t,s)=>{e.length<2&&g("TypeError","map() must have at least two arguments.");let[r,...n]=e,o=n.map(l=>s.iter(l)),i=!1;return new ke(function*(){if(i)return C;let l=[];for(let a of o){let f=yield*s.next(a);if(f===C)return i=!0,C;l.push(f)}return yield*s.callG(r,l)},"map",!0)});m.filter.make=V("filter",2,2,([e,t],s,r)=>{let n=r.iter(t);return new ke(function*(){for(;;){let o=yield*r.next(n);if(o===C)return C;if(R(e===null?o:yield*r.callG(e,[o])))return o}},"filter",!0)});m.reversed.make=V("reversed",1,1,([e],t,s)=>{let r=Ee(Se(e),"__reversed__");return r?s.callSync(r,[e]):ps(e)});ye("all",1,1,function*([e],t,s){let r=Tt(e);if(r){for(let o of r)if(!R(o))return!1;return!0}let n=s.iter(e);for(;;){let o=yield*s.next(n);if(o===C)return!0;if(!R(o))return!1}});ye("any",1,1,function*([e],t,s){let r=Tt(e);if(r){for(let o of r)if(R(o))return!0;return!1}let n=s.iter(e);for(;;){let o=yield*s.next(n);if(o===C)return!1;if(R(o))return!0}});Ke.sorted=V("sorted",1,1,function*([e],t,s){let r=null,n=!1;for(let[o,i]of t?.items()??[])o==="key"?r=i:o==="reverse"?n=R(i):g("TypeError",`sort() got an unexpected keyword argument '${o}'`);return $(yield*Xs(s,yield*s.toArr(e),r,n))},{kw:!0});Ke.print=V("print",0,1/0,function*(e,t,s){let r=" ",n=`
`,o=null,i=!1;if(t)for(let[f,c]of t.items())f==="sep"||f==="end"?(c!==null&&typeof N(c)!="string"&&g("TypeError",`${f} must be None or a string, not ${M(c)}`),c!==null&&(f==="sep"?r=N(c):n=N(c))):f==="file"?o=c:f==="flush"?i=R(c):g("TypeError",`'${f}' is an invalid keyword argument for print()`);let l="";for(let f=0;f<e.length;f++)l+=(f?r:"")+Me(e[f]);l+=n;let a=o??s.host.sys?.d.get("stdout")??null;return a===null||(a.put?(a.put(l),i&&a.flush?.()):(yield*s.callG(s.getattr(a,"write"),[l]),i&&(yield*s.callG(s.getattr(a,"flush"),[])))),null},{kw:!0});ye("input",0,1,function*([e],t,s){let r=s.host.sys.d.get("stdin");if(r?.askLine){let o=yield*r.askLine(e===void 0?"":Me(e),s);return o===null&&g("EOFError","EOF when reading a line"),o}e!==void 0&&(yield*s.callG(Ke.print,[e],te.of({end:""})));let n=N(yield*s.callG(s.getattr(r,"readline"),[]));return n||g("EOFError","EOF when reading a line"),n.replace(/\n$/,"")});var oo=function*(e,t,s,r){let n=new Sn(t,s);return n.N=r===s?null:r,s.has("__builtins__")||s.set("__builtins__",e.biMod),n.L=[],t.cells?.length&&(n.C=t.cells.map(()=>new yn(void 0))),yield new Ms(n)};var io=(e,t,s,r)=>{let n=xt(e);return t===null?[n.G,s??Zs(n)]:(t instanceof te||g("TypeError",`${r}() globals must be a dict, not ${M(t)}`),s!==null&&!(s instanceof te)&&g("TypeError","locals must be a mapping"),[t,s??t])};Ft("eval","source globals=None locals=None /",function*([e,t,s],r){let[n,o]=io(r,t,s,"eval"),i=e;if(!(e instanceof Cs)){let l=e instanceof U?new TextDecoder().decode(e.b):N(e);typeof l!="string"&&g("TypeError","eval() arg 1 must be a string, bytes or code object"),i=Cr(l.replace(/^[ \t]+/,""),"<string>",{mode:"eval"})}return yield*oo(r,i,n,o)});Ft("exec","source globals=None locals=None /",function*([e,t,s],r){let[n,o]=io(r,t,s,"exec"),i=e;if(!(e instanceof Cs)){let l=e instanceof U?new TextDecoder().decode(e.b):N(e);typeof l!="string"&&g("TypeError","exec() arg 1 must be a string, bytes or code object"),i=Cr(l,"<string>",{warn:r.host.warn})}return yield*oo(r,i,n,o),null});Ft("compile","source filename mode flags=0 dont_inherit=False optimize=-1",([e,t,s])=>{let r=e instanceof U?new TextDecoder().decode(e.b):N(e);return typeof r!="string"&&g("TypeError","compile() arg 1 must be a string, bytes or AST object"),["exec","eval","single"].includes(s)||g("ValueError","compile() mode must be 'exec', 'eval' or 'single'"),Cr(r,Me(t),{mode:s==="eval"?"eval":"exec",repl:s==="single"})});Ke.__import__=Je("__import__","name globals=None locals=None fromlist=None level=0",function*([e,,,t,s],r){return yield*r.importG(Me(e),s,t===null?null:r.arr(t),xt(r).G)});m.super.make=V("super",0,2,(e,t,s)=>{if(e.length)return new ur(e[0],e[1]??null);let r=xt(s),n=r?.code.cells?.indexOf("__class__")??-1;(!r||!r.code.argc)&&g("RuntimeError","super(): no arguments"),n<0&&g("RuntimeError","super(): __class__ cell not found");let o=r.C[n].v;o===void 0&&g("RuntimeError","super(): empty __class__ cell");let i=r.L[0];if(i===void 0||r.code.cellargs?.some(l=>l[0]===0)){let l=r.code.cells.indexOf(r.code.vars[0]);l>=0&&(i=r.C[l].v)}return new ur(o,i)});m.type.make3=function*(e,t,s){let[r,n,o]=t;typeof N(r)!="string"&&g("TypeError",`type.__new__() argument 1 must be str, not ${M(r)}`),n instanceof ie||g("TypeError",`type.__new__() argument 2 must be tuple, not ${M(n)}`),o instanceof te||g("TypeError",`type.__new__() argument 3 must be dict, not ${M(o)}`);let i=e.mkclass(m.type,N(r),n.a.length?n.a:[m.object],o);return o.has("__module__")||(i.mod=xt(e).G.get("__name__")??"builtins"),yield*e.finish(i,s),i};ye("breakpoint",0,1/0,function*(e,t,s){return s.host.breakpoint?yield*s.host.breakpoint(s,xt(s)):null},{kw:!0});Ft("help","request=None",function*([e],t){let s=t.host.help?t.host.help(t,e):"";return yield*t.host.page?.(s)??null});var ao=e=>{let t=new Pe(new je("Quitter",[m.object],{native:!0,mod:"_sitebuiltins"}));return t.rep=()=>`Use ${e}() or Ctrl-D (i.e. EOF) to exit`,t.call=V(e,0,1,([s])=>{throw new J(pe("SystemExit",s??null))}),t};Ke.exit=ao("exit");Ke.quit=ao("quit");var Fr=(e,t)=>{let s=new Pe(new je("_Printer",[m.object],{native:!0,mod:"_sitebuiltins"}));return s.rep=()=>t,s.call=V(e,0,0,(r,n,o)=>(o.host.out(t+`
`),null)),s};Ke.credits=Fr("credits",`    Python is made by its community and the Python Software Foundation. See www.python.org.
    This one is a simulator, written for Shell School.`);Ke.copyright=Fr("copyright",`Python: copyright (c) the Python Software Foundation.
This simulator: Shell School.`);Ke.license=Fr("license","Type license() to see the full license text");m.memoryview=Object.assign(new je("memoryview",[m.object],{native:!0}),{make:V("memoryview",1,1,([e])=>(e instanceof U||e instanceof ge||g("TypeError",`memoryview: a bytes-like object is required, not '${M(e)}'`),new U(e.b)))});m.complex=Object.assign(new je("complex",[m.object],{native:!0}),{make:V("complex",0,2,()=>g("ValueError","complex numbers are not part of this simulation"))});function _a(){let e=new te;for(let[t,s]of Object.entries(Ke))e.set(t,s);for(let t of["int","float","str","bytes","bytearray","list","tuple","dict","set","frozenset","range","slice","bool","type","object","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview","complex"])e.set(t,m[t]);for(let t of Os)e.set(t,m[t]);return e.set("IOError",m.OSError),e.set("EnvironmentError",m.OSError),e.set("None",null),e.set("True",!0),e.set("False",!1),e.set("Ellipsis",kn),e.set("NotImplemented",bt),e.set("__debug__",!0),e.set("__name__","builtins"),e}var Q=e=>{let t=N(e);if(jt(t))return ot(t);let s=Ee(Se(e),"__float__")??Ee(Se(e),"__index__");if(s)return Q(Ie.vm.callSync(s,[e]));g("TypeError",`must be real number, not ${M(e)}`)},Qs=(e,...t)=>(Number.isNaN(e)&&!t.some(Number.isNaN)&&g("ValueError","math domain error"),!Number.isFinite(e)&&t.every(Number.isFinite)&&g("OverflowError","math range error"),z(e)),Fe={},Nt=e=>{let t=N(e);return le(t)?typeof t=="boolean"?+t:t:K(e)};function mi(e){let t=Xe(e);if(t<0n&&g("ValueError","isqrt() argument must be nonnegative"),t<2n)return Number(t);let s=BigInt(Math.floor(Math.sqrt(Number(t))));for(;;){let r=s+t/s>>1n;if(r===s||r===s+1n||r===s-1n){s=r;break}s=r}for(;s*s>t;)s--;for(;(s+1n)*(s+1n)<=t;)s++;return Ze(s)}var lo=(e,t)=>{for(e=Xe(e),t=Xe(t),e<0n&&(e=-e),t<0n&&(t=-t);t;)[e,t]=[t,e%t];return Ze(e)};Fe.math=()=>{let e={};for(let r of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","exp","expm1","cbrt"])e[r]=["x /",([n])=>Qs(Math[r](Q(n)),Q(n))];let t=(r,n)=>{let o=N(r);if(typeof o=="bigint"){o<=0n&&g("ValueError","math domain error");let l=Math.max(0,It(o)-60);return n(Number(o>>BigInt(l)))+l*n(2)}let i=Q(r);return i<=0&&g("ValueError","math domain error"),n(i)},s=(r,n)=>["x /",([o])=>{let i=N(o);if(le(i))return Nt(i);let l=Ee(Se(o),`__${r}__`);return l?Ie.vm.callSync(l,[o]):ss(n(Q(o)))}];return W("math",{pi:z(Math.PI),e:z(Math.E),tau:z(2*Math.PI),inf:z(1/0),nan:z(NaN),...X({...e,sqrt:["x /",([r])=>{let n=Q(r);return n<0&&g("ValueError","math domain error"),z(Math.sqrt(n))}],floor:s("floor",Math.floor),ceil:s("ceil",Math.ceil),trunc:s("trunc",Math.trunc),fabs:["x /",([r])=>z(Math.abs(Q(r)))],pow:["x y /",([r,n])=>Qs(Math.pow(Q(r),Q(n)),Q(r),Q(n))],atan2:["y x /",([r,n])=>z(Math.atan2(Q(r),Q(n)))],hypot:["*a",([r])=>z(Math.hypot(...r.map(Q)))],degrees:["x /",([r])=>z(Q(r)*180/Math.PI)],radians:["x /",([r])=>z(Q(r)*Math.PI/180)],log:["x base=None /",([r,n])=>{let o=t(r,Math.log);if(n===null)return z(o);let i=t(n,Math.log);return i===0&&g("ZeroDivisionError","float division by zero"),z(o/i)}],log2:["x /",([r])=>z(t(r,Math.log2))],log10:["x /",([r])=>z(t(r,Math.log10))],log1p:["x /",([r])=>Qs(Math.log1p(Q(r)),Q(r))],isqrt:["n /",([r])=>mi(Nt(r))],gcd:["*a",([r])=>r.reduce((n,o)=>lo(n,Nt(o)),0)],lcm:["*a",([r])=>r.reduce((n,o)=>{if(o=Nt(o),n==0||o==0)return 0;let i=rn(n,o);return Ss(i<0?Ts(0,i):i,lo(n,o))},1)],factorial:["x /",([r])=>{r instanceof Ne&&g("TypeError","'float' object cannot be interpreted as an integer");let n=Number(Nt(r));n<0&&g("ValueError","factorial() not defined for negative values"),n>2e4&&g("OverflowError","factorial() argument is too big for this simulation");let o=1n;for(let i=2n;i<=BigInt(n);i++)o*=i;return Ze(o)}],comb:["n k /",([r,n])=>{if(r=Xe(Nt(r)),n=Xe(Nt(n)),(r<0n||n<0n)&&g("ValueError",`${r<0n?"n":"k"} must be a non-negative integer`),n>r)return 0;n>r-n&&(n=r-n);let o=1n;for(let i=0n;i<n;i++)o=o*(r-i)/(i+1n);return Ze(o)}],perm:["n k=None /",([r,n])=>{if(r=Xe(Nt(r)),n=n===null?r:Xe(Nt(n)),n>r)return 0;let o=1n;for(let i=0n;i<n;i++)o*=r-i;return Ze(o)}],isnan:["x /",([r])=>Number.isNaN(Q(r))],isinf:["x /",([r])=>{let n=Q(r);return!Number.isFinite(n)&&!Number.isNaN(n)}],isfinite:["x /",([r])=>Number.isFinite(Q(r))],isclose:["a b * rel_tol=1e-09 abs_tol=0.0",([r,n,o,i])=>(r=Q(r),n=Q(n),o=typeof o=="string"?+o:Q(o),i=typeof i=="string"?+i:Q(i),r===n||Number.isFinite(r)&&Number.isFinite(n)&&Math.abs(r-n)<=Math.max(o*Math.max(Math.abs(r),Math.abs(n)),i))],copysign:["x y /",([r,n])=>{let o=Q(n);return z(Math.abs(Q(r))*(o<0||Object.is(o,-0)?-1:1))}],fmod:["x y /",([r,n])=>Qs(Q(r)%Q(n),Q(r),Q(n))],modf:["x /",([r])=>{let n=Q(r),o=Math.trunc(n);return F(z(n-o),z(o))}],prod:["iterable * start=1",function*([r,n],o){let i=n;for(let l of yield*o.toArr(r))i=yield*yt(o,2,i,l);return i}],fsum:["seq /",([r],n)=>{let o=[];for(let i of n.arr(r)){let l=Q(i),a=[];for(let f of o){Math.abs(l)<Math.abs(f)&&([l,f]=[f,l]);let c=l+f,d=f-(c-l);d&&a.push(d),l=c}a.push(l),o=a}return z(o.reduceRight((i,l)=>i+l,0))}],dist:["p q /",([r,n],o)=>{let i=o.arr(r).map(Q),l=o.arr(n).map(Q);return z(Math.hypot(...i.map((a,f)=>a-l[f])))}],frexp:["x /",([r])=>{let n=Q(r);if(!n)return F(z(n),0);let o=Math.floor(Math.log2(Math.abs(n)))+1,i=n/2**o;return Math.abs(i)>=1&&(i/=2,o++),F(z(i),o)}],ldexp:["x i /",([r,n])=>z(Q(r)*2**Number(n))],ulp:["x /",([r])=>{let n=Math.abs(Q(r));return z(n<2**-1022?5e-324:2**(Math.floor(Math.log2(n))-52))}]})})};var _o=mt("struct_time","time",["tm_year","tm_mon","tm_mday","tm_hour","tm_min","tm_sec","tm_wday","tm_yday","tm_isdst"],{tm_zone:()=>"UTC",tm_gmtoff:()=>0}),fo=e=>{let t=new Date(e);return _o([t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),t.getUTCHours(),t.getUTCMinutes(),t.getUTCSeconds(),(t.getUTCDay()+6)%7,Math.floor((Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-Date.UTC(t.getUTCFullYear(),0,1))/864e5)+1,0])},Lr=e=>{let t=e.a;return Date.UTC(Number(t[0]),t[1]-1,t[2],t[3],t[4],t[5])};Fe.time=(e,t)=>{let s=i=>i==null?t.clock():Q(i)*1e3,r=i=>Ze(BigInt(Math.round(i()*1e3))*1000n),n=t.now(),o=function*([i]){let l=Q(i);return l<0&&g("ValueError","sleep length must be non-negative"),Number.isNaN(l)&&g("ValueError","Invalid value NaN (not a number)"),t.show(!1),yield new Oe({until:t.now()+l*1e3}),null};return W("time",{timezone:0,altzone:0,daylight:0,tzname:F("UTC","UTC"),struct_time:_o([1970,1,1,0,0,0,3,1,0]).cls,...X({time:["",()=>z(t.clock()/1e3)],time_ns:["",()=>r(()=>t.clock())],perf_counter:["",()=>z((t.now()+98765)/1e3)],perf_counter_ns:["",()=>r(()=>t.now())],monotonic:["",()=>z((t.now()+3564720)/1e3)],monotonic_ns:["",()=>r(()=>t.now())],process_time:["",()=>z((t.now()-n+18)/1e3)],thread_time:["",()=>z((t.now()-n)/1e3)],sleep:["secs /",o],gmtime:["secs=None /",([i])=>fo(s(i))],localtime:["secs=None /",([i])=>fo(s(i))],mktime:["t /",([i])=>z(Lr(i)/1e3)],strftime:["format t=None /",([i,l])=>_s(i,l===null?t.clock():Lr(l))],ctime:["secs=None /",([i])=>_s("%a %b %e %H:%M:%S %Y",s(i))],asctime:["t=None /",([i])=>_s("%a %b %e %H:%M:%S %Y",i===null?t.clock():Lr(i))],strptime:["string format=%a",([i,l],a)=>a.callSync(a.getattr(a.callSync(a.getattr(a.callSync(Ke.__import__,["datetime"]),"datetime").d.get("strptime").f,[a.getattr(a.modules.get("datetime"),"datetime"),i,l]),"timetuple"),[])],tzset:["",()=>null]})})};var gi="itertools";var Hs=(e,t)=>{let s=null;return new ke(function*(){s??=t();let n=s.next();for(;!n.done&&!n.value?.out;){let o;try{o=yield n.value}catch(i){n=s.throw(i);continue}n=s.next(o)}return n.done?C:n.value.v},e,!0)},Ce=e=>({out:!0,v:e});Fe.itertools=()=>{let e={},t=(a,f,c)=>{let d=fe(a,gi,{});return d.make=Je(a,f,(p,k)=>{let v=Hs(a,()=>c(p,k));return v.cls2=d,Object.defineProperty(v,"cls",{value:d}),v}),e[a]=d,d};t("count","start=0 step=1",function*([a,f],c){let d=a;for(;;)yield Ce(d),d=yield*yt(c,0,d,f)}),t("repeat","object times=None",function*([a,f]){if(f===null)for(;;)yield Ce(a);for(let c=0;c<f;c++)yield Ce(a)}),t("cycle","iterable /",function*([a],f){let c=yield*f.toArr(a);if(c.length)for(;;)for(let d of c)yield Ce(d)});let s=function*(a,f){for(let c of a){let d=f.iter(c),p;for(;(p=yield*f.next(d))!==C;)yield Ce(p)}},r=t("chain","*iterables",function*([a],f){yield*s(a,f)}),n=Je("from_iterable","iterable /",([a],f)=>Hs("chain",function*(){let c=f.iter(a),d;for(;(d=yield*f.next(c))!==C;)yield*s([d],f)}));n.stat=!0,r.d.set("from_iterable",n),t("islice","iterable a b=None c=None /",function*([a,f,c,d],p){let k=c===null&&d===null,v=k||f===null?0:K(f),b=k?f===null?1/0:K(f):c===null?1/0:K(c),w=d===null?1:K(d);(v<0||b<0||w<1)&&g("ValueError","Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.");let T=p.iter(a),S=0,_=v;for(;S<b;){if(_>=b){for(;S<v&&(yield*p.next(T))!==C;)S++;return}let u=yield*p.next(T);if(u===C)return;S===_&&(_+=w,yield Ce(u)),S++}}),e.islice.make.max=4;let o=e.islice.make,i=o.f;o.f=(a,f,c)=>a.length>=3?i([a[0],a[1],a[2]??null,...a[3]!==void 0?[a[3]]:[]].map((d,p)=>p===2&&d===null?hi:d),f,c):i(a,f,c),t("takewhile","predicate iterable /",function*([a,f],c){let d=c.iter(f),p;for(;(p=yield*c.next(d))!==C;){if(!R(yield*c.callG(a,[p])))return;yield Ce(p)}}),t("dropwhile","predicate iterable /",function*([a,f],c){let d=c.iter(f),p,k=!1;for(;(p=yield*c.next(d))!==C;)!k&&R(yield*c.callG(a,[p]))||(k=!0,yield Ce(p))}),t("filterfalse","function iterable /",function*([a,f],c){let d=c.iter(f),p;for(;(p=yield*c.next(d))!==C;)R(a===null?p:yield*c.callG(a,[p]))||(yield Ce(p))}),t("compress","data selectors",function*([a,f],c){let d=c.iter(a),p=c.iter(f);for(;;){let k=yield*c.next(d),v=yield*c.next(p);if(k===C||v===C)return;R(v)&&(yield Ce(k))}}),t("starmap","function iterable /",function*([a,f],c){let d=c.iter(f),p;for(;(p=yield*c.next(d))!==C;)yield Ce(yield*c.callG(a,(yield*c.toArr(p)).slice()))}),t("accumulate","iterable func=None * initial=None",function*([a,f,c],d){let p=d.iter(a),k=c;if(k===null&&(k=yield*d.next(p),k===C))return;yield Ce(k);let v;for(;(v=yield*d.next(p))!==C;)k=f===null?yield*yt(d,0,k,v):yield*d.callG(f,[k,v]),yield Ce(k)}),t("pairwise","iterable /",function*([a],f){let c=f.iter(a),d=yield*f.next(c);if(d===C)return;let p;for(;(p=yield*f.next(c))!==C;)yield Ce(F(d,p)),d=p}),t("batched","iterable n",function*([a,f],c){f<1&&g("ValueError","n must be at least one");let d=c.iter(a);for(;;){let p=[];for(;p.length<f;){let k=yield*c.next(d);if(k===C)break;p.push(k)}if(!p.length||(yield Ce(new ie(p)),p.length<f))return}}),t("zip_longest","*iterables fillvalue=None",function*([a,f],c){let d=a.map(k=>c.iter(k)),p=d.length;if(p)for(;;){let k=[];for(let v=0;v<d.length;v++){let b=d[v]===null?C:yield*c.next(d[v]);if(b===C){if(d[v]!==null&&(d[v]=null,p--),!p)return;b=f}k.push(b)}yield Ce(new ie(k))}}),t("product","*iterables repeat=1",function*([a,f],c){let d=[];for(let v of a)d.push((yield*c.toArr(v)).slice());let p=[];for(let v=0;v<f;v++)p.push(...d);let k=p.map(()=>0);if(!p.some(v=>!v.length))for(;;){yield Ce(new ie(k.map((b,w)=>p[w][b])));let v=p.length-1;for(;v>=0&&!(++k[v]<p[v].length);v--)k[v]=0;if(v<0)return}});let l=(a,f)=>function*([c,d],p){let k=(yield*p.toArr(c)).slice(),v=k.length,b=d===null?v:K(d);b<0&&g("ValueError","r must be non-negative");let w=[],T=function*(S){if(w.length===b){yield Ce(new ie(w.map(_=>k[_])));return}for(let _=f?0:S;_<v;_++)f&&w.includes(_)||(w.push(_),yield*T(a?_:_+1),w.pop())};yield*T(0)};return t("combinations","iterable r",l(!1)),t("combinations_with_replacement","iterable r",l(!0)),t("permutations","iterable r=None",l(!1,!0)),t("groupby","iterable key=None",function*([a,f],c){let d=c.iter(a),p=yield*c.next(d),k=p===C?null:f===null?p:yield*c.callG(f,[p]),v=0;for(;p!==C;){let b=k,w=++v,T=!0,S=Hs("_grouper",function*(){for(;;){if(w!==v||p===C||!T&&(p=yield*c.next(d),p===C||(k=f===null?p:yield*c.callG(f,[p]),!Ve(k,b))))return;T=!1,yield Ce(p)}});for(yield Ce(F(b,S));p!==C&&Ve(k,b)&&w===v&&(p=yield*c.next(d),p!==C);)k=f===null?p:yield*c.callG(f,[p])}}),e.tee=Je("tee","iterable n=2 /",([a,f],c)=>{let d=c.iter(a),p=Array.from({length:f},()=>[]);return new ie(p.map(k=>Hs("_tee",function*(){for(;;){if(!k.length){let v=yield*c.next(d);if(v===C)return;for(let b of p)b.push(v)}yield Ce(k.shift())}})))}),W("itertools",e)};var hi=9007199254740991;Fe._functools=e=>{let t=fe("partial","functools",{make:["*a **kw",([n,o])=>{n.length||g("TypeError","type 'partial' takes at least one argument");let i=_e(t,{fn:n[0],a:n.slice(1),kw:o});return i.call=V("partial",0,1/0,function*(l,a,f){let c=o.copy();for(let[d,p]of a?.items()??[])c.set(d,p);return yield*f.callG(i.fn,[...i.a,...l],c)},{kw:!0}),i.rep=()=>`functools.partial(${[ne(i.fn),...i.a.map(ne),...o.items().map(([l,a])=>`${l}=${ne(a)}`)].join(", ")})`,i}],get:{func:n=>n.fn,args:n=>F(...n.a),keywords:n=>n.kw},free:!0}),s=mt("CacheInfo","functools",["hits","misses","maxsize","currsize"],{}),r=(n,o)=>{let i=new Map,l=0,a=0,f=_e(fe("_lru_cache_wrapper","functools",{free:!0}));return f.call=V("wrapper",0,1/0,function*(c,d,p){let k=pr(new ie([...c,...(d?.items()??[]).map(([b,w])=>F(b,w))]));if(i.has(k)){l++;let b=i.get(k);return i.delete(k),i.set(k,b),b}let v=yield*p.callG(n,c,d);return a++,i.set(k,v),o!==null&&i.size>o&&i.delete(i.keys().next().value),v},{kw:!0}),f.d=fs({__wrapped__:n,__name__:e.getattr(n,"__name__","f"),__doc__:e.getattr(n,"__doc__",null),cache_info:V("cache_info",0,0,()=>s([l,a,o,i.size],{rep:()=>`CacheInfo(hits=${l}, misses=${a}, maxsize=${ne(o)}, currsize=${i.size})`})),cache_clear:V("cache_clear",0,0,()=>(i.clear(),l=a=0,null))}),f.rep=()=>"<functools._lru_cache_wrapper object at 0x7f1a2c40d0f0>",f.cls.d.set("__get__",V("__get__",1,3,([c,d])=>d===null?c:new it(d,c))),f};return W("_functools",{partial:t,...X({reduce:["function iterable initial=None /",function*([n,o,i],l){let a=l.iter(o),f=i;f===null&&(f=yield*l.next(a),f===C&&g("TypeError","reduce() of empty iterable with no initial value"));let c;for(;(c=yield*l.next(a))!==C;)f=yield*l.callG(n,[f,c]);return f}],lru_cache:["maxsize=128 typed=False",([n])=>n!==null&&!le(n)?r(n,128):V("deco",1,1,([o])=>r(o,n))],cache:["user_function /",([n])=>r(n,null)]})})};Fe.operator=e=>{let t={};["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and_","or_","xor","matmul"].forEach((n,o)=>{t[n]=["a b /",function*([i,l],a){return yield*yt(a,o,i,l)}]});for(let[n,o]of[["lt","<"],["le","<="],["gt",">"],["ge",">="]])t[n]=["a b /",([i,l])=>at(o,i,l)];t.eq=["a b /",([n,o])=>Ve(n,o)],t.ne=["a b /",([n,o])=>!Ve(n,o)],t.not_=["a /",([n])=>!R(n)],t.truth=["a /",([n])=>R(n)],t.is_=["a b /",([n,o])=>n===o],t.neg=["a /",([n])=>yr(0,n)],t.concat=t.add,t.contains=["a b /",([n,o],i)=>Vt(i,n,o)??i.arr(n).some(a=>Ve(a,o))],t.getitem=["a b /",([n,o],i)=>i.getitem(n,o)],t.setitem=["a b c /",([n,o,i],l)=>(Ls(l,n,o,i),null)],t.delitem=["a b /",([n,o],i)=>(Rs(i,n,o),null)],t.abs=["a /",([n],o)=>o.callSync(Ke.abs,[n])],t.index=["a /",([n])=>K(n)];let r=(n,o)=>fe(n,"operator",{make:["*a **kw",([i,l])=>{let a=_e(Ie.vm[n],{});return a.call=o(i,l),a.rep=()=>`operator.${n}(${i.map(ne).join(", ")})`,a}]});return e.itemgetter=r("itemgetter",n=>V("itemgetter",1,1,([o],i,l)=>n.length===1?l.getitem(o,n[0]):new ie(n.map(a=>l.getitem(o,a))))),e.attrgetter=r("attrgetter",n=>{let o=(i,l,a)=>l.split(".").reduce((f,c)=>a.getattr(f,c),i);return V("attrgetter",1,1,([i],l,a)=>n.length===1?o(i,n[0],a):new ie(n.map(f=>o(i,f,a))))}),e.methodcaller=r("methodcaller",(n,o)=>V("methodcaller",1,1,function*([i],l,a){return yield*a.callG(a.getattr(i,n[0]),n.slice(1),o)})),W("operator",{...X(t),itemgetter:e.itemgetter,attrgetter:e.attrgetter,methodcaller:e.methodcaller})};var Mr=class{constructor(){this.m=new Uint32Array(624),this.i=625,this.gn=null}init(t){let s=this.m;s[0]=t>>>0;for(let r=1;r<624;r++){let n=s[r-1]^s[r-1]>>>30;s[r]=Math.imul(n,1812433253)+r>>>0}this.i=624}key(t){this.init(19650218);let s=this.m,r=1,n=0;for(let o=Math.max(624,t.length);o;o--)s[r]=(s[r]^Math.imul(s[r-1]^s[r-1]>>>30,1664525))+t[n]+n>>>0,r++,n++,r>=624&&(s[0]=s[623],r=1),n>=t.length&&(n=0);for(let o=623;o;o--)s[r]=(s[r]^Math.imul(s[r-1]^s[r-1]>>>30,1566083941))-r>>>0,r++,r>=624&&(s[0]=s[623],r=1);s[0]=2147483648,this.gn=null}u32(){let t=this.m;if(this.i>=624){for(let r=0;r<624;r++){let n=t[r]&2147483648|t[(r+1)%624]&2147483647;t[r]=t[(r+397)%624]^n>>>1^(n&1?2567483615:0)}this.i=0}let s=t[this.i++];return s^=s>>>11,s^=s<<7&2636928640,s^=s<<15&4022730752,s^=s>>>18,s>>>0}dbl(){let t=this.u32()>>>5,s=this.u32()>>>6;return(t*67108864+s)/9007199254740992}bits(t){if(t<=32)return t===0?0:this.u32()>>>32-t;let s=0n,r=0n;for(let n=t;n>0;n-=32){let o=this.u32();n<32&&(o>>>=32-n),s|=BigInt(o)<<r,r+=32n}return Ze(s)}below(t){if(t<=0)return 0;let s=It(t),r=this.bits(s);for(;r>=t;)r=this.bits(s);return r}};Fe._random=(e,t)=>{let{sha512:s}=t.hashes(),r=()=>{let i=new Mr;return i.key([...crypto.getRandomValues(new Uint32Array(8))]),i},n=(i,l)=>{if(l===null){i.key([...crypto.getRandomValues(new Uint32Array(8))]);return}let a=N(l),f;if(typeof a=="string"||a instanceof U||a instanceof ge){let d=typeof a=="string"?new TextEncoder().encode(a):a.b,p=s(d);f=0n;for(let k of[...d,...p])f=f<<8n|BigInt(k)}else le(a)?(f=Xe(typeof a=="boolean"?+a:a),f<0n&&(f=-f)):a instanceof Ne?f=Xe(Math.abs(Pt(a))):g("TypeError",`The only supported seed types are: None,
int, float, str, bytes, and bytearray.`);let c=[];do c.push(Number(f&0xffffffffn)),f>>=32n;while(f);i.key(c)},o=fe("MT","_random",{make:["",()=>_e(o,{g:r()})],m:{random:["",([i])=>z(i.g.dbl())],seed:["a=None",([i,l])=>(n(i.g,l),null)],getrandbits:["k /",([i,l])=>(l<0&&g("ValueError","number of bits must be non-negative"),i.g.bits(K(l)))],below:["n /",([i,l])=>i.g.below(l)],getstate:["",([i])=>F(3,new ie([...i.g.m,i.g.i]),null)],setstate:["st /",([i,l])=>(i.g.m.set(l.a[1].a.slice(0,624)),i.g.i=l.a[1].a[624],null)]}});return W("_random",{MT:o})};var uo=e=>e===null||typeof e!="object"||e instanceof Ne||e instanceof U||e instanceof ft||e instanceof je||e instanceof dt||e instanceof vt||e instanceof Ye&&e.fz,po=e=>{if(uo(e)||e instanceof ie)return e;if(e instanceof pt){let t=new pt(e.a.slice());return e.cls.native||(t.cls=e.cls),e.d&&(t.d=e.d.copy()),t}if(e instanceof te){let t=e.copy();return e.cls!==m.dict&&(t.cls=e.cls),e.d&&(t.d=e.d.copy()),e.df!==void 0&&(t.df=e.df),t}if(e instanceof Ye){let t=new Ye(!1);return t.m=new Map(e.m),t.cls=e.cls,t}if(e instanceof ge)return new ge(e.b.slice());if(e instanceof Pe){let t=Ut(e.cls,"__copy__");if(t)return Ie.vm.callSync(t,[e]);let s=Object.assign(new Pe(e.cls),e);return e.d&&(s.d=e.d.copy()),s}if(e instanceof lt){let t=new lt(e.cls,e.args);return Object.assign(t,e),t}return e},Kt=(e,t)=>{if(uo(e))return e;if(t.has(e))return t.get(e);if(e instanceof ie){let n=e.a.map(i=>Kt(i,t));if(n.every((i,l)=>i===e.a[l]))return e;let o=new ie(n);return(!e.cls.native||e.cls!==m.tuple)&&(o.cls=e.cls),o}let s=e instanceof Pe?Ee(e.cls,"__deepcopy__"):null;if(s)return Ie.vm.callSync(s,[e,new te]);let r=po(e);if(t.set(e,r),r instanceof pt)r.a=r.a.map(n=>Kt(n,t));else if(r instanceof te){let n=r.items();r.m=new Map;for(let[o,i]of n)r.set(Kt(o,t),Kt(i,t))}if(r.d instanceof te&&r!==e)for(let[n,o]of r.d.items())r.d.set(n,Kt(o,t));return r};Fe.copy=()=>W("copy",{Error:Be("Error","copy"),...X({copy:["x",([e])=>po(e)],deepcopy:["x memo=None",([e])=>Kt(e,new Map)]})});Fe.types=e=>{let t=fe("SimpleNamespace","types",{free:!0,make:["**kw",([r])=>{let n=_e(t);return n.d=r,n.rep=()=>`namespace(${n.d.items().map(([o,i])=>`${o}=${ne(i)}`).join(", ")})`,n}],m:{__eq__:["o",([r,n])=>n?.cls===t?Ve(r.d,n.d):bt]}}),s=fe("mappingproxy","types",{make:["m",([r])=>{let n=r.copy();return n.setitem=null,n}]});return W("types",{SimpleNamespace:t,FunctionType:m.function,LambdaType:m.function,MethodType:m.method,BuiltinFunctionType:m.builtin_function_or_method,GeneratorType:m.generator,ModuleType:m.module,NoneType:m.NoneType,TracebackType:m.traceback,MappingProxyType:s,GenericAlias:m.alias,CodeType:m.code,EllipsisType:m.ellipsis})};Fe.abc=()=>{let e=new je("ABCMeta",[m.type],{native:!0,mod:"abc"});e.d.set("register",V("register",2,2,([n,o])=>((n.virt??=[]).push(o),o),{owner:e}));let t=new je("ABC",[m.object],{mod:"abc",meta:e});t.isabc=!0,t.alloc=m.object.alloc,t.native=!1;let s=n=>((n.d??=new te).set("__isabstractmethod__",!0),n),r=V("abstractmethod",1,1,([n])=>n instanceof ft?s(n):n.f?.code?(s(n.f),n):(n.g&&s(n.g),n));return m.type.isabc=void 0,Object.defineProperty(e,"isabcmeta",{value:!0}),W("abc",{ABC:t,ABCMeta:e,abstractmethod:r,abstractproperty:V("abstractproperty",1,1,([n])=>{let o=m.property.make.f([n],null,Ie.vm);return s(n),o}),get_cache_token:V("get_cache_token",0,0,()=>0)})};Fe.atexit=(e,t)=>W("atexit",X({register:["*a **kw",([s,r])=>(t.atexit.push({f:s[0],a:s.slice(1),kw:r}),s[0])],unregister:["f",([s])=>(t.atexit=t.atexit.filter(r=>r.f!==s),null)]}));Fe.gc=()=>W("gc",X({collect:["generation=2",()=>0],disable:["",()=>null],enable:["",()=>null],isenabled:["",()=>!0],get_objects:["",()=>$([])]}));Fe.keyword=()=>{let e="False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");return W("keyword",{kwlist:$(e),softkwlist:$(["_","case","match","type"]),...X({iskeyword:["s",([t])=>e.includes(t)],issoftkeyword:["s",([t])=>["_","case","match","type"].includes(t)]})})};Fe.errno=()=>{let e={EPERM:1,ENOENT:2,ESRCH:3,EINTR:4,EIO:5,EBADF:9,EAGAIN:11,ENOMEM:12,EACCES:13,EEXIST:17,ENOTDIR:20,EISDIR:21,EINVAL:22,EPIPE:32,ENOTEMPTY:39,EADDRINUSE:98,ENETUNREACH:101,ECONNRESET:104,ETIMEDOUT:110,ECONNREFUSED:111,EHOSTUNREACH:113,EINPROGRESS:115},t=new te;for(let[s,r]of Object.entries(e))t.set(r,s);return W("errno",{...e,errorcode:t})};Fe.warnings=(e,t)=>W("warnings",X({warn:["message category=None stacklevel=1 source=None",([s,r,n])=>{let o=s instanceof lt?s.cls:r??m.UserWarning;if(t.quiet?.has(o.name)||t.quiet?.has("*"))return null;let i=e.th.f;for(;i&&(!i.code||i.code.hide);)i=i.back;for(let d=1;d<n&&i?.back?.code;d++)i=i.back;let l=i?.code.file??"sys",a=i?.line??1,f=`${l}:${a}:${Me(s)}`;if(e.warned.has(f))return null;e.warned.add(f);let c=i?.code.src?.[a-1]?.trim();return t.errOut(`${l}:${a}: ${o.name}: ${Me(s)}
${c?"  "+c+`
`:""}`),null}],filterwarnings:["action message= category=None module= lineno=0 append=False",([s,,r])=>(s==="ignore"&&(t.quiet??=new Set).add(r?.name??"*"),null)],simplefilter:["action category=None lineno=0 append=False",([s,r])=>(s==="ignore"&&(t.quiet??=new Set).add(r?.name??"*"),null)],resetwarnings:["",()=>(t.quiet=null,null)]}));var Rr=(e,t)=>t instanceof lt?t:e.handled(e.th.f);Fe.traceback=(e,t)=>{let s=l=>On(e,l),r=l=>l.find(a=>a instanceof lt)??Rr(e),n=function*(l,a,f){return l===null?(t.errOut(a),null):yield*f.callG(f.getattr(l,"write"),[a])},o=mt("FrameSummary","traceback",["filename","lineno","name","line"]),i=l=>$((l?.L??[]).filter(a=>!a.code.hide).map(a=>o([a.code.file,a.pos[0],a.code.name,(a.code.src?.[a.pos[0]-1]??"").trim()],{rep:()=>`<FrameSummary file ${a.code.file}, line ${a.pos[0]} in ${a.code.name}>`})));return W("traceback",X({format_exc:["limit=None chain=True",()=>{let l=Rr(e);return l?s(l):`NoneType: None
`}],print_exc:["limit=None file=None chain=True",function*([,l],a){let f=Rr(e);return yield*n(l,f?s(f):`NoneType: None
`,a),null}],format_exception:["exc value=None tb=None limit=None chain=True",([l,a])=>{let f=s(r([l,a]));return $(f.split(new RegExp("(?<=\\n)(?=  File|\\S)")))}],print_exception:["exc value=None tb=None limit=None file=None chain=True",function*([l,a,,,f],c){return yield*n(f,s(r([l,a])),c),null}],format_exception_only:["exc value=None",([l,a])=>$([Pn(r([l,a]))])],print_tb:["tb limit=None file=None",([l])=>(t.errOut($s(e,(l?.L??[]).filter(a=>!a.code.hide))),null)],format_tb:["tb limit=None",([l])=>$((l?.L??[]).filter(a=>!a.code.hide).map(a=>$s(e,[a])))],extract_tb:["tb limit=None",([l])=>i(l)],print_stack:["f=None limit=None file=None",()=>{let l=[];for(let a=e.th.f;a;a=a.back)a.code&&!a.code.hide&&l.unshift({code:a.code,pos:[a.line,0,a.line,0]});return t.errOut($s(e,l)),null}]}))};Fe.inspect=e=>W("inspect",X({signature:["f",([t])=>{let s=t instanceof it?t.f:t,r=_e(fe("Signature","inspect",{}));return r.rep=()=>`<Signature ${co(s,t instanceof it)}>`,r.stri=()=>co(s,t instanceof it),r}],getdoc:["o",([t])=>{let s=e.getattr(t,"__doc__",null);return s===null?null:yi(s)}],isfunction:["o",([t])=>t instanceof ft],isclass:["o",([t])=>t instanceof je],ismodule:["o",([t])=>t instanceof vt],ismethod:["o",([t])=>t instanceof it&&!!t.f.code],isbuiltin:["o",([t])=>t instanceof dt],isgenerator:["o",([t])=>t instanceof ns],isgeneratorfunction:["o",([t])=>t instanceof ft&&t.code.gen],getsource:["o",([t])=>{let s=(t.f??t).code;s?.src||g("OSError","could not get source code");let r=s.first-1,n=s.src,o=/^\s*/.exec(n[r])[0].length,i=[n[r++]];for(;r<n.length&&(!n[r].trim()||/^\s*/.exec(n[r])[0].length>o);)i.push(n[r++]);for(;i.length&&!i.at(-1).trim();)i.pop();return i.join(`
`)+`
`}],getmembers:["o pred=None",([t],s)=>$(s.arr(s.callSync(Ke.dir,[t])).map(r=>F(r,s.getattr(t,r,null))))],currentframe:["",()=>null]}));var co=(e,t)=>{if(!(e instanceof ft))return"(...)";let s=e.code,r=s.vars,n=[],o=e.defs.length,i=e.ann,l=a=>i?.has(a)?`: ${i.get(a)instanceof je?i.get(a).name:typeof i.get(a)=="string"?ne(i.get(a)):ne(i.get(a))}`:"";for(let a=0;a<s.argc;a++)(a||!t)&&n.push(r[a]+l(r[a])+(a>=s.argc-o?(l(r[a])?" = ":"=")+ne(e.defs[a-(s.argc-o)]):"")),s.posonly&&a===s.posonly-1&&n.push("/");s.star?n.push("*"+r[s.argc+s.kwonly]):s.kwonly&&n.push("*");for(let a=s.argc;a<s.argc+s.kwonly;a++)n.push(r[a]+l(r[a])+(e.kwd?.has(r[a])?"="+ne(e.kwd.get(r[a])):""));return s.kw&&n.push("**"+r[s.argc+s.kwonly+(s.star?1:0)]),`(${n.join(", ")})${i?.has("return")?" -> "+(i.get("return")instanceof je?i.get("return").name:ne(i.get("return"))):""}`},yi=e=>{let t=e.replace(/\t/g,"        ").split(`
`),s=Math.min(...t.slice(1).filter(r=>r.trim()).map(r=>/^ */.exec(r)[0].length),999);return[t[0].trimStart(),...t.slice(1).map(r=>r.slice(s===999?0:s))].join(`
`).replace(/^\n+|\s+$/g,"")};Fe._thread=(e,t)=>{let s=r=>{let n=fe(r?"RLock":"lock","_thread",{make:["",()=>{let o=_e(n,{own:null,n:0});return o.rep=()=>`<${o.own?"locked":"unlocked"} _thread.${r?"RLock":"lock"} object at 0x7f1a2c51a0c0>`,o}],m:{acquire:["blocking=True timeout=-1",function*([o,i,l]){if(o.own&&!(r&&o.own===e.th)){if(!R(i))return!1;let a=Q(l),f=a>=0?t.now()+a*1e3:void 0;if((yield new Oe({ready:()=>!o.own,until:f,val:!1}))===!1)return!1}return o.own=e.th,o.n++,!0}],release:["",([o])=>(o.own||g("RuntimeError",r?"cannot release un-acquired lock":"release unlocked lock"),--o.n<=0&&(o.own=null,o.n=0),null)],locked:["",([o])=>!!o.own],__enter__:["",function*([o]){for(;o.own&&!(r&&o.own===e.th);)yield new Oe({ready:()=>!o.own});return o.own=e.th,o.n++,!0}],__exit__:["*a",([o])=>(--o.n<=0&&(o.own=null,o.n=0),null)]}});return n};return W("_thread",{Lock:s(!1),RLock:s(!0),...X({start:["f name daemon=False",([r,n,o])=>{let i=e.thread(r,[],null,{name:n,daemon:o});i.id=139872634+e.threads.length;let l=_e(fe("handle","_thread",{get:{done:a=>a.th.done,error:a=>a.th.err?.exc??null}}));return l.th=i,l}],wait:["f timeout=None",function*([r,n]){let o=n===null?void 0:t.now()+Q(n)*1e3;return yield new Oe({ready:()=>R(e.callSync(r,[])),until:o,val:!1})}],get_ident:["",()=>1397e11+e.threads.indexOf(e.th)],current:["",()=>e.th.name??"MainThread"],alive:["",()=>e.threads.filter(r=>!r.done).length],interrupt_main:["",()=>null]})})};Fe.weakref=()=>W("weakref",{...X({ref:["o cb=None",([e])=>V("ref",0,0,()=>e)],proxy:["o",([e])=>e]}),WeakValueDictionary:m.dict,WeakKeyDictionary:m.dict,WeakSet:m.set});Fe._ast=$n((e,t)=>Lt(e,t));var Lt=e=>{let t=()=>{let s={Name:"Name",Call:"Call",Bin:"BinOp",Attr:"Attribute",Sub:"Subscript",Cmp:"Compare",Bool:"BoolOp",IfExp:"IfExp",Lambda:"Lambda",ListComp:"ListComp",FStr:"JoinedStr",GenExp:"GeneratorExp",Un:"UnaryOp",DictComp:"DictComp",SetComp:"SetComp",Star:"Starred"}[e.k]??e.k;g("ValueError",`malformed node or string on line ${e.l}: <ast.${s} object at 0x7f1a2c40d0f0>`)};switch(e.k){case"Num":return e.fl!==void 0?z(e.fl):e.v;case"Str":return e.v;case"Bytes":{let s=Uint8Array.from(e.v,r=>r.charCodeAt(0));return new U(s)}case"Const":return e.v===void 0?t():e.v;case"List":return $(e.v.map(Lt));case"Tuple":return new ie(e.v.map(Lt));case"Set":return Ye.from(e.v.map(Lt));case"Dict":{let s=new te;return e.keys.forEach((r,n)=>s.set(r?Lt(r):t(),Lt(e.v[n]))),s}case"Un":if("+-".includes(e.op)&&e.v.k==="Num"){let s=Lt(e.v);return e.op==="-"?yr(0,s):s}return t();case"Call":return e.f.k==="Name"&&e.f.id==="set"&&!e.args.length?new Ye:t();default:return t()}};Fe._tools=(e,t)=>W("_tools",X({closest:["w list",([s,r])=>In(s,e.arr(r))],trail:["e list",([s,r])=>(s.tb=We({exc:{tb:null}},r.a.map(n=>n.a)).exc.tb,s)],write_err:["s",([s])=>(t.errOut(s),null)],strftime:["f ms",([s,r])=>_s(s,Number(r))],cols:["",()=>t.cols],tty:["",()=>t.tty],funcname:["n=1",([s])=>{let r=e.th.f;for(;r&&(!r.code||r.code.hide);)r=r.back;for(;s-- >1&&r;)r=r.back;return F(r?.code.name??"<module>",r?.line??0,r?.code.file??"")}],isabc:["c",([s])=>(s.isabc=!0,s)],callers:["",()=>{let s=e.th.f;for(;s&&(!s.code||s.code.hide);)s=s.back;return s?.G??new te}]}));var mo=Fe;var Xt=class extends Error{constructor(t,s){super(t),this.msg=t,this.pos=s}},De={I:2,L:4,M:8,S:16,U:32,X:64,A:256},bi=/[\p{L}\p{N}_\p{Mn}\p{Mc}]/u,go=(e,t)=>e<128?e>=48&&e<=57||e>=65&&e<=90||e>=97&&e<=122||e===95:!t&&bi.test(String.fromCodePoint(e)),ki=(e,t)=>e>=48&&e<=57||!t&&e>127&&new RegExp("\\p{Nd}","u").test(String.fromCodePoint(e)),ho=(e,t)=>e===32||e>=9&&e<=13||!t&&(e>=28&&e<=31||e===133||e===160||e>255&&/\s/.test(String.fromCodePoint(e))),ms=e=>{if(e<128)return e>=65&&e<=90?e+32:e;let t=String.fromCodePoint(e).toLowerCase();return t.length===1||e>65535?t.codePointAt(0):e};function yo(e,t=0,s=!1){let r=[...e].map(L=>L.codePointAt(0)),n=r.length,o=0,i=new Map,l=0,a=new Set,f=t,c=L=>String.fromCodePoint(L),d=(L,G=o)=>{throw new Xt(L,G)},p=[],k=L=>L.charCodeAt(0),v=(L,G)=>{let I=0,Y=0;for(;Y<L&&o<n&&/[0-9a-fA-F]/.test(c(r[o]));Y++,o++)I=I*16+parseInt(c(r[o]),16);return Y!==L&&d(`incomplete escape \\${e.slice(G+1,o)}`,G),I},b={d:{t:"d"},D:{t:"d",neg:!0},w:{t:"w"},W:{t:"w",neg:!0},s:{t:"s"},S:{t:"s",neg:!0}},w={a:7,b:8,f:12,n:10,r:13,t:9,v:11,"\\":92},T=L=>{let G=o-1;o>=n&&d("bad escape (end of pattern)",G);let I=c(r[o++]);if(b[I])return{k:"cls",...b[I]};if(I==="x")return{k:"c",c:v(2,G)};if(I==="u"&&!s)return{k:"c",c:v(4,G)};if(I==="U"&&!s)return{k:"c",c:v(8,G)};if(L){if(/[0-7]/.test(I)){let Y=I;for(;Y.length<3&&o<n&&/[0-7]/.test(c(r[o]));)Y+=c(r[o++]);return{k:"c",c:parseInt(Y,8)}}}else{if(I==="b")return{k:"wb"};if(I==="B")return{k:"nwb"};if(I==="A")return{k:"bos"};if(I==="Z")return{k:"eos"};if(I==="0"){let Y=0,oe=0;for(;oe<2&&o<n&&/[0-7]/.test(c(r[o]));)Y=Y*8+ +c(r[o++]),oe++;return{k:"c",c:Y}}if(/[1-9]/.test(I)){let Y=I;if(o<n&&/[0-9]/.test(c(r[o]))){if(/[0-3]/.test(I)&&/[0-7]/.test(c(r[o]))&&o+1<n&&/[0-7]/.test(c(r[o+1]))){let y=parseInt(I+c(r[o])+c(r[o+1]),8);return o+=2,{k:"c",c:y}}Y+=c(r[o++])}let oe=+Y;return oe>l&&d(`invalid group reference ${oe}`,G+1),a.has(oe)&&d("cannot refer to an open group",G),{k:"ref",g:oe}}}return w[I]!==void 0?{k:"c",c:w[I]}:(/[a-zA-Z0-9]/.test(I)&&d(`bad escape \\${I}`,G),{k:"c",c:I.codePointAt(0)})},S=()=>{let L=o-1,G=!1,I=[];r[o]===k("^")&&(G=!0,o++);let Y=o;for(;;){o>=n&&d("unterminated character set",L);let oe=r[o];if(oe===k("]")&&o!==Y){o++;break}let y=o;o++;let x=oe===92?T(!0):{k:"c",c:oe};if(r[o]===k("-")&&o<n){if(o+1>=n&&d("unterminated character set",L),r[o+1]===k("]")){I.push(x,{k:"c",c:45}),o+=2;break}o++;let A=r[o++],j=A===92?T(!0):{k:"c",c:A},O=()=>e.slice(y,o);(x.k!=="c"||j.k!=="c")&&d(`bad character range ${O()}`,y),j.c<x.c&&d(`bad character range ${O()}`,y),I.push({k:"r",a:x.c,b:j.c});continue}I.push(x)}return{k:"set",neg:G,it:I}},_=(L,G)=>{let I=o;for(;o<n&&r[o]!==k(L);)o++;let Y=e.slice(I,o);return o>=n&&d(Y?`missing ${L}, unterminated name`:"missing group name",I),Y||d("missing group name",I),o++,[Y,I]},u=(L,G)=>{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(L)||d(`bad character in group name ${JSON.stringify(L).replace(/^"|"$/g,"'")}`,G)},h={i:De.I,L:De.L,m:De.M,s:De.S,u:De.U,x:De.X,a:De.A},E=L=>{let G=[P(L)];for(;o<n&&r[o]===124;)o++,G.push(P(L));return G.length===1?G[0]:{k:"alt",v:G}},P=L=>{let G=[];for(;!(o>=n);){let I=r[o];if(I===124||I===41)break;let Y=o;if(o++,f&De.X){if(ho(I,!0))continue;if(I===35){for(;o<n&&r[o]!==10;)o++;continue}}let oe;if(I===92)oe=T(!1);else if(I===46)oe={k:"any",s:!!(f&De.S)};else if(I===91)oe=S();else if(I===94)oe={k:f&De.M?"bol":"bos"};else if(I===36)oe={k:f&De.M?"eol":"end"};else if(I===42||I===43||I===63||I===123){let y,x;if(I===42)[y,x]=[0,1/0];else if(I===43)[y,x]=[1,1/0];else if(I===63)[y,x]=[0,1];else{let q=/^(\d*)(,?)(\d*)\}/.exec(String.fromCodePoint(...r.slice(o,o+24)));if(!q||!q[1]&&!q[2]||r[o]===125){G.push(se(123));continue}o+=q[0].length,y=q[1]?+q[1]:0,x=q[2]?q[3]?+q[3]:1/0:y,x<y&&d("min repeat greater than max repeat",Y+1)}let A=G.pop();(!A||A.k==="bos"||A.k==="bol")&&d("nothing to repeat",Y),A.k==="rep"&&d("multiple repeat",Y);let j=!1,O=!1;r[o]===63?(o++,j=!0):r[o]===43&&(o++,O=!0);let D={k:"rep",lo:y,hi:x,lazy:j,p:A};G.push(O?{k:"atom",p:D}:D);continue}else I===40?oe=H(Y,L):oe=se(I);oe&&(["c","set","cls","ref"].includes(oe.k)&&(oe.i=!!(f&De.I),oe.a=!!(f&De.A)||s),(oe.k==="wb"||oe.k==="nwb")&&(oe.a=!!(f&De.A)||s),G.push(oe))}return{k:"seq",v:G}},se=L=>({k:"c",c:L,i:!!(f&De.I),a:s}),H=(L,G)=>{let I=!0,Y=null,oe=f,y=x=>{let A=E(G+1);return o>=n&&d("missing ), unterminated subpattern",L),o++,f=oe,x(A)};if(r[o]===63){o++,o>=n&&d("unexpected end of pattern",o);let x=c(r[o++]);if(x==="P"){let A=o<n?c(r[o++]):d("unexpected end of pattern",o);if(A==="<"){let[j,O]=_(">",L);u(j,O),i.has(j)&&d(`redefinition of group name '${j}' as group ${l+1}; was group ${i.get(j)}`,O),Y=j}else if(A==="="){let[j,O]=_(")",L);return u(j,O),i.has(j)||d(`unknown group name '${j}'`,O),a.has(i.get(j))&&d("cannot refer to an open group",O),{k:"ref",g:i.get(j)}}else d(`unknown extension ?P${A}`,o-3)}else if(x===":")I=!1;else if(x==="#"){for(;o<n&&r[o]!==41;)o++;return o>=n&&d("missing ), unterminated comment",L),o++,null}else{if(x==="="||x==="!")return y(A=>({k:"look",p:A,neg:x==="!"}));if(x===">")return y(A=>({k:"atom",p:A}));if(x==="<"){let A=o<n?c(r[o++]):d("unexpected end of pattern",o);return A!=="="&&A!=="!"&&d(`unknown extension ?<${A}`,o-3),y(j=>{let[O,D]=ee(j);return O!==D&&d("look-behind requires fixed-width pattern",null),{k:"look",p:j,neg:A==="!",back:O}})}else if(x==="("){let[A,j]=_(")",L),O=/^\d+$/.test(A)?+A:i.get(A)??d(`unknown group name '${A}'`,j),D=f,q=P(G+1),Z={k:"seq",v:[]};return r[o]===124&&(o++,Z=P(G+1)),o>=n&&d("missing ), unterminated subpattern",L),o++,f=D,{k:"cond",g:O,yes:q,no:Z}}else if(h[x]||x==="-"){let A=0,j=0,O=x==="-",D=x;for(O||(A|=h[x]);o>=n&&d("missing -, : or )",o),D=c(r[o++]),!(D===")"||D===":");){if(D==="-"){O&&d("missing :",o-1),O=!0;continue}h[D]||d(/[a-zA-Z]/.test(D)?"unknown flag":`missing ${O?":":"-, : or )"}`,o-1),O?j|=h[D]:A|=h[D]}if(D===")")return L!==0&&d("global flags not at the start of the expression",L),f|=A,xe|=A,null;f=(f|A)&~j,I=!1}else d(`unknown extension ?${x}`,o-2)}}if(I){let x=++l;return Y&&i.set(Y,x),a.add(x),y(A=>(a.delete(x),{k:"grp",g:x,p:A}))}return y(x=>x)},ee=L=>{switch(L.k){case"c":case"set":case"cls":case"any":return[1,1];case"seq":return L.v.map(ee).reduce((G,I)=>[G[0]+I[0],G[1]+I[1]],[0,0]);case"alt":{let G=L.v.map(ee);return[Math.min(...G.map(I=>I[0])),Math.max(...G.map(I=>I[1]))]}case"grp":case"atom":{let G=ee(L.p);return L.k==="grp"&&(p[L.g]=G),G}case"rep":{let G=ee(L.p);return[G[0]*L.lo,G[1]===0?0:G[1]*L.hi]}case"ref":return p[L.g]??[0,1/0];case"cond":{let G=ee(L.yes),I=ee(L.no);return[Math.min(G[0],I[0]),Math.max(G[1],I[1])]}default:return[0,0]}},xe=0,re=E(0);return o<n&&d("unbalanced parenthesis",o),{root:re,groups:l,names:i,flags:t|xe|(s||(t|xe)&De.A?0:De.U)}}var er=e=>{if(e.k==="c"){let s=e.i?ms(e.c):e.c;return e.i?r=>ms(r)===s:r=>r===s}if(e.k==="any")return e.s?()=>!0:s=>s!==10;let t=(s,r)=>{let n=s.t==="d"?ki:s.t==="w"?go:ho;return s.neg?o=>!n(o,r):o=>n(o,r)};if(e.k==="cls")return t(e,e.a);if(e.k==="set"){let s=e.it.map(i=>i.k==="c"?l=>l===i.c:i.k==="r"?l=>l>=i.a&&l<=i.b:t(i,e.a)),r=i=>{for(let l of s)if(l(i))return!0;return!1},n=e.i?i=>r(i)||r(ms(i))||r(String.fromCodePoint(i).toUpperCase().codePointAt(0)):r,o=new Uint8Array(128);for(let i=0;i<128;i++)o[i]=+(n(i)!==e.neg);return i=>i<128?o[i]===1:n(i)!==e.neg}return null};function bo(e){let t=[],s=(...a)=>{if(t.push(a),t.length>3e5)throw new Xt("this pattern is too big for the simulation",0);return t.length-1},r=a=>{let f=er(a);if(f){s("1",f);return}switch(a.k){case"seq":a.v.forEach(r);return;case"grp":s("save",a.g*2),r(a.p),s("save",a.g*2+1);return;case"alt":{let c=[];a.v.forEach((d,p)=>{if(p<a.v.length-1){let k=s("split",0,0);t[k][1]=t.length,r(d),c.push(s("jmp",0)),t[k][2]=t.length}else r(d)});for(let d of c)t[d][1]=t.length;return}case"rep":{let c=er(a.p)??(a.p.k==="seq"&&a.p.v.length===1?er(a.p.v[0]):null);if(c){s(a.lazy?"lazy":"star",c,a.lo,a.hi);return}for(let p=0;p<a.lo;p++)r(a.p);if(a.hi===1/0){let p=n++,k=s("split",0,0),v=s("mark",p);r(a.p),s("moved",p),s("jmp",k),t[k][a.lazy?2:1]=v,t[k][a.lazy?1:2]=t.length;return}let d=[];for(let p=a.lo;p<a.hi;p++){let k=s("split",0,0);d.push(k),t[k][a.lazy?2:1]=t.length,r(a.p)}for(let p of d)t[p][a.lazy?1:2]=t.length;return}case"look":{let c=s("look",a.neg,a.back??null,0);r(a.p),s("ok"),t[c][3]=t.length;return}case"atom":{let c=s("atom",0);r(a.p),s("ok"),t[c][1]=t.length;return}case"ref":s("ref",a.g,a.i);return;case"cond":{let c=s("cond",a.g,0);r(a.yes);let d=s("jmp",0);t[c][2]=t.length,r(a.no),t[d][1]=t.length;return}case"wb":case"nwb":s(a.k,a.a);return;default:s(a.k)}},n=0;r(e.root),s("ok");let o=a=>a.k==="seq"?a.v.length?o(a.v[0]):null:a.k==="grp"?o(a.p):a.k==="rep"?a.lo>0?o(a.p):null:a.k==="alt"?(()=>{let f=a.v.map(o);return f.every(Boolean)?c=>f.some(d=>d(c)):null})():er(a),i=e.groups*2+2;return{code:t.map(a=>({o:a[0],a:a[1],b:a[2],c:a[3]})),slots:i,marks:n,first:o(e.root),bos:t[0]?.[0]==="bos"}}var gs={n:0},wi={1:1,save:2,split:3,jmp:4,star:5,lazy:6,mark:7,moved:8,ok:9,bos:10,eos:11,end:12,bol:13,eol:14,wb:15,nwb:16,ref:17,look:18,atom:19,cond:20};function ko(e){for(let t of e.code)t.k=wi[t.o];return e}function tr(e,t,s,r,n,o,i,l){let a=e.code,f=o??new Int32Array(e.slots+e.marks).fill(-1),c=[],d=n,p=s,k=r,v=(b,w)=>b>=0&&b<k&&go(t[b],w);for(;;){++gs.n>2e4&&(gs.n=0,i?.());let b=!1,w=a[d];switch(w.k){case 1:p<k&&w.a(t[p])?(p++,d++):b=!0;break;case 2:c.push(f[w.a],w.a,0),f[w.a]=p,d++;break;case 3:c.push(p,w.b,1),d=w.a;break;case 4:d=w.a;break;case 5:{let T=p,S=w.c===1/0?k:Math.min(k,p+w.c),_=w.a;for(;T<S&&_(t[T]);)T++;gs.n+=T-p;let u=p+w.b;if(T<u){b=!0;break}T>u&&c.push(T-1,u,d+1,2),p=T,d++;break}case 6:{let T=p,S=p+w.b;for(;T<S&&T<k&&w.a(t[T]);)T++;if(T<S){b=!0;break}T<k&&T-p<w.c&&c.push(T,p+w.c,d,3),p=T,d++;break}case 7:{let T=e.slots+w.a;c.push(f[T],T,0),f[T]=p,d++;break}case 8:f[e.slots+w.a]===p?b=!0:d++;break;case 9:if(e.must===p&&d===a.length-1){b=!0;break}return{cap:f,end:p};case 10:p===l?d++:b=!0;break;case 11:p===k?d++:b=!0;break;case 12:p===k||p===k-1&&t[p]===10?d++:b=!0;break;case 13:p===l||t[p-1]===10?d++:b=!0;break;case 14:p===k||t[p]===10?d++:b=!0;break;case 15:v(p-1,w.a)!==v(p,w.a)?d++:b=!0;break;case 16:v(p-1,w.a)===v(p,w.a)&&k>0?d++:b=!0;break;case 17:{let T=f[w.a*2],S=f[w.a*2+1];if(T<0||S<0){b=!0;break}let _=0;for(;T+_<S&&p+_<k&&(t[T+_]===t[p+_]||w.b&&ms(t[T+_])===ms(t[p+_]));)_++;T+_===S?(p+=_,d++):b=!0;break}case 18:{let T=w.b===null?p:p-w.b,S=T<0?null:tr(e,t,T,w.b===null?k:p,d+1,w.a?f.slice():f,i,l);!!(S&&(w.b===null||S.end===p))!==w.a?d=w.c:b=!0;break}case 19:{let T=tr(e,t,p,k,d+1,f,i,l);T?(p=T.end,d=w.a):b=!0;break}case 20:f[w.a*2+1]>=0?d++:d=w.b;break;default:throw new Error("regex "+w.o)}if(c.length>6e6){let T=new Error("stack");throw T.deep=!0,T}if(b)for(;;){if(!c.length)return null;let T=c.pop(),S=c.pop();if(T===0){f[S]=c.pop();continue}if(T===1){d=S,p=c.pop();break}let _=c.pop(),u=c.pop();if(T===2){p=u,d=S,u>_&&c.push(u-1,_,S,2);break}let h=a[S];if(u<k&&h.a(t[u])){p=u+1,p<_&&c.push(p,_,S,3),d=S+1;break}}}}function wo(e,t,s,r,n,o){let i=e.first,l=0;for(let a=s;a<=r;a++){if(n==="search"){if(i){for(;a<r&&!i(t[a]);)a++;if(a>=r)return null}if(e.bos&&a>0)return null}let f=n==="full"?xi(e,t,a,r,o):tr(e,t,a,r,0,null,o,l);if(f)return f.cap[0]=a,f.cap[1]=f.end,f.cap;if(n!=="search")return null}return null}function xi(e,t,s,r,n){if(!e.full){let o=e.code.slice(0,-1).map(i=>({...i}));o.push({o:"eos",k:11},{o:"ok",k:9}),e.full={...e,code:o}}return e.full.must=e.must,tr(e.full,t,s,r,0,null,n,0)}var xo=(e,t)=>{let s=Be("error","re");s.gs={msg:y=>y.re?.msg??null,pos:y=>y.re?.pos??null,pattern:y=>y.re?.pat??null,lineno:()=>1,colno:y=>(y.re?.pos??0)+1};let r=y=>{let x=N(y);if(typeof x=="string")return x;if(x instanceof U||x instanceof ge)return he(x.b)},n=y=>y instanceof U||y instanceof ge,o=(y,x)=>y?new U(Ae(x)):x,i=0,l=()=>{let y=performance.now();if(i||(i=y),t.job?.aborted)throw i=0,new J(pe("KeyboardInterrupt"));y-i>4e3&&(i=0,g("TimeoutError","this pattern tried too many ways, so the simulation stopped it. This is called catastrophic backtracking"))},a=new Map,f=["ASCII","IGNORECASE","LOCALE","MULTILINE","DOTALL","UNICODE","VERBOSE"],c={ASCII:256,IGNORECASE:2,LOCALE:4,MULTILINE:8,DOTALL:16,UNICODE:32,VERBOSE:64},d=fe("RegexFlag","re",{make:["v",([y])=>p(Number(N(y)))]});d.bases=[m.int],d.mro=[d,m.int,m.object];let p=y=>{let x=_e(d,{v:y});return x.rep=()=>f.filter(A=>y&c[A]).map(A=>`re.${A}`).join("|")||"re.NOFLAG",x};{let y=V("__or__",2,2,([A,j])=>p(N(A)|N(j)),{owner:d}),x=V("__and__",2,2,([A,j])=>p(N(A)&N(j)),{owner:d});d.native=!1,d.d.set("__or__",y),d.d.set("__ror__",y),d.d.set("__and__",x),d.d.set("__rand__",x),d.native2=!0}let k=(y,x=0)=>{if(y?.cls===ee)return x&&g("ValueError","cannot process flags argument with a compiled pattern"),y;x=Number(N(x));let A=r(y);A===void 0&&g("TypeError","first argument must be string or compiled pattern");let j=n(y),O=`${j}${x}:${A}`,D=a.get(O);if(D)return D;let q,Z;try{q=yo(A,x,j),Z=ko(bo(q))}catch(be){if(!(be instanceof Xt))throw be;let Ge=pe(s,be.pos===null?be.msg:`${be.msg} at position ${be.pos}`);throw Ge.re={msg:be.msg,pos:be.pos,pat:y},new J(Ge)}let ae=_e(ee,{src:y,s:A,b:j,t:q,B:Z,fl:q.flags});return ae.rep=()=>{let be=f.filter(ht=>x&c[ht]||q.flags&c[ht]&&ht!=="UNICODE").map(ht=>`re.${ht}`).join("|"),Ge=ne(y);return`re.compile(${Ge.length>200?Ge.slice(0,200):Ge}${be?", "+be:""})`},a.size>500&&a.clear(),a.set(O,ae),ae},v=(y,x)=>{let A=r(x);if(A===void 0&&g("TypeError",`expected string or bytes-like object, got '${M(x)}'`),n(x)!==y.b&&g("TypeError",y.b?"cannot use a bytes pattern on a string-like object":"cannot use a string pattern on a bytes-like object"),b&&b.s===A)return b;let j,O=/[\ud800-\udfff]/.test(A);if(O)j=Uint32Array.from([...A],D=>D.codePointAt(0));else{j=new Uint16Array(A.length);for(let D=0;D<A.length;D++)j[D]=A.charCodeAt(D)}return b={s:A,a:j,sur:O,C:O?[...A]:null},b},b=null,w=(y,x,A)=>y.sur?y.C.slice(x,A).join(""):y.s.slice(x,A),T=(y,x,A,j,O)=>{i=0;try{return wo(y.B,x.a,A,Math.min(j,x.a.length),O,l)}catch(D){throw D.deep&&g("RecursionError","this pattern needs too much memory for the simulation"),D}},S=(y,x,A,j,O,D)=>{let q=_e(xe,{P:y,S:x,x:A,cap:j,pos:O,endp:D});return q.rep=()=>{let Z=P(q,0),ae=ne(Z);return`<re.Match object; span=(${j[0]}, ${j[1]}), match=${ae.length>50?ae.slice(0,50):ae}>`},q},_=(y,x,A)=>x===null?A:Math.max(0,Math.min(y.a.length,Number(x))),u=y=>["string pos=0 endpos=None",([x,A,j,O])=>{let D=v(x,A),q=_(D,O,D.a.length),Z=_(D,j,0),ae=Z>q?null:T(x,D,Z,q,y);return ae?S(x,D,A,ae,Z,q):null}],h=function*(y,x,A,j){let O=A,D=-1;for(;O<=j;){let q;y.B.must=D;try{q=T(y,x,O,j,"search")}finally{y.B.must=-1}if(!q)return;yield q,O=q[1],D=q[1]===q[0]?q[1]:-1}},E=(y,x)=>{let A=N(x);return typeof A=="string"?A=y.P.t.names.get(A):le(A)?A=Number(A):A=void 0,(A===void 0||A<0||A>y.P.t.groups)&&g("IndexError","no such group"),A},P=(y,x,A=null)=>y.cap[x*2]<0||y.cap[x*2+1]<0?A:o(y.P.b,w(y.S,y.cap[x*2],y.cap[x*2+1])),se=(y,x)=>{if(!x.includes("\\"))return[x];let A=[],j="",O=(q,Z)=>{let ae=pe(s,`${q} at position ${Z}`);throw ae.re={msg:q,pos:Z,pat:x},new J(ae)},D=(q,Z)=>{q>y.t.groups&&O(`invalid group reference ${q}`,Z),j&&A.push(j),j="",A.push(q)};for(let q=0;q<x.length;q++){if(x[q]!=="\\"){j+=x[q];continue}let Z=x[++q];if(Z===void 0&&O("bad escape (end of pattern)",q-1),Z==="g"){let ae=/^<([^>]*)>/.exec(x.slice(q+1));ae||O(x[q+1]==="<"?"missing >, unterminated name":"missing <",q+1);let be=ae[1];if(be||O("missing group name",q+2),/^\d+$/.test(be))D(+be,q+2);else{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(be)||O(`bad character in group name ${ne(be)}`,q+2);let Ge=y.t.names.get(be);Ge===void 0&&g("IndexError",`unknown group name ${ne(be)}`),D(Ge,q+2)}q+=ae[0].length}else if(Z==="0"){let ae=/^0[0-7]{0,2}/.exec(x.slice(q));j+=String.fromCharCode(parseInt(ae[0],8)),q+=ae[0].length-1}else if(/[1-9]/.test(Z)){let ae=/^\d{1,2}/.exec(x.slice(q));D(+ae[0],q),q+=ae[0].length-1}else"abfnrtv\\".includes(Z)?j+={a:"\x07",b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v","\\":"\\"}[Z]:/[A-Za-z]/.test(Z)?O(`bad escape \\${Z}`,q-1):j+="\\"+Z}return j&&A.push(j),A},H=function*([y,x,A,j]){let O=v(y,A),D=x instanceof ft||x instanceof it||x instanceof dt||x instanceof Pe&&r(x)===void 0,q=null;if(!D){let Ge=r(x);Ge===void 0&&g("TypeError",`decoding to str: need a bytes-like object, ${M(x)} found`),n(x)!==y.b&&g("TypeError","sequence item 1: expected "+(y.b?"a bytes-like object, str found":"str instance, bytes found")),q=se(y,Ge)}let Z="",ae=0,be=0;j=Number(j);for(let Ge of h(y,O,0,O.a.length)){if(j&&be>=j)break;let ht=S(y,O,A,Ge,0,O.a.length);if(Z+=w(O,ae,Ge[0]),D){let $t=yield*e.callG(x,[ht]),Qr=r($t);Qr===void 0&&g("TypeError",`sequence item ${be?1:0}: expected str instance, ${M($t)} found`),Z+=Qr}else for(let $t of q)Z+=typeof $t=="number"?r(P(ht,$t,"")):$t;ae=Ge[1],be++}return[o(y.b,Z+w(O,ae,O.a.length)),be]},ee=fe("Pattern","re",{m:{search:u("search"),match:u("match"),fullmatch:u("full"),findall:["string pos=0 endpos=None",([y,x,A,j])=>{let O=v(y,x),D=[],q=y.t.groups;for(let Z of h(y,O,_(O,A,0),_(O,j,O.a.length))){let ae={P:y,S:O,cap:Z},be=y.b?o(!0,""):"";D.push(q===0?P(ae,0):q===1?P(ae,1,be):new ie(Array.from({length:q},(Ge,ht)=>P(ae,ht+1,be))))}return $(D)}],finditer:["string pos=0 endpos=None",([y,x,A,j])=>{let O=v(y,x),D=h(y,O,_(O,A,0),_(O,j,O.a.length));return new ke(()=>{let q=D.next();return q.done?C:S(y,O,x,q.value,0,O.a.length)},"callable_iterator")}],sub:["repl string count=0",function*(y){return(yield*H(y))[0]}],subn:["repl string count=0",function*(y){return F(...yield*H(y))}],split:["string maxsplit=0",([y,x,A])=>{let j=v(y,x),O=[],D=0,q=0;for(let Z of h(y,j,0,j.a.length)){if(A&&q>=A)break;O.push(o(y.b,w(j,D,Z[0])));for(let ae=1;ae<=y.t.groups;ae++)O.push(P({P:y,S:j,cap:Z},ae));D=Z[1],q++}return O.push(o(y.b,w(j,D,j.a.length))),$(O)}]},get:{pattern:y=>y.src,flags:y=>y.fl,groups:y=>y.t.groups,groupindex:y=>{let x=new te;for(let[A,j]of y.t.names)x.set(A,j);return x}}}),xe=fe("Match","re",{m:{group:["*g",([y,x])=>x.length?x.length===1?P(y,E(y,x[0])):new ie(x.map(A=>P(y,E(y,A)))):P(y,0)],groups:["default=None",([y,x])=>new ie(Array.from({length:y.P.t.groups},(A,j)=>P(y,j+1,x)))],groupdict:["default=None",([y,x])=>{let A=new te;for(let[j,O]of y.P.t.names)A.set(j,P(y,O,x));return A}],start:["group=0",([y,x])=>y.cap[E(y,x)*2]],end:["group=0",([y,x])=>y.cap[E(y,x)*2+1]],span:["group=0",([y,x])=>{let A=E(y,x);return F(y.cap[A*2],y.cap[A*2+1])}],expand:["template",([y,x])=>se(y.P,r(x)).map(A=>typeof A=="number"?r(P(y,A,"")):A).join("")],__getitem__:["g",([y,x])=>P(y,E(y,x))]},get:{string:y=>y.x,re:y=>y.P,pos:y=>y.pos,endpos:y=>y.endp,lastindex:y=>{let x=null,A=-1;for(let j=1;j<=y.P.t.groups;j++)y.cap[j*2+1]>=0&&y.cap[j*2+1]>A&&(A=y.cap[j*2+1],x=j);return x},lastgroup:y=>{let x=null,A=-1;for(let[j,O]of y.P.t.names)y.cap[O*2+1]>A&&(A=y.cap[O*2+1],x=j);return x}}});Object.defineProperty(xe,"getitem",{value:null});let re=S,L=ee.d,G=y=>L.get(y).f,I=(y,x,A)=>[x,function*(j,O){let D=j[A],q=k(j[0],D),Z=L.get(y).f([q,...j.slice(1,A)],null,O);return Z&&typeof Z.next=="function"&&Z[Symbol.iterator]?yield*Z:Z}],Y="pattern string flags=0",oe=W("re",{error:s,Pattern:ee,Match:xe,RegexFlag:d,...X({compile:["pattern flags=0",([y,x])=>k(y,x)],search:I("search",Y,2),match:I("match",Y,2),fullmatch:I("fullmatch",Y,2),findall:I("findall",Y,2),finditer:I("finditer",Y,2),sub:I("sub","pattern repl string count=0 flags=0",4),subn:I("subn","pattern repl string count=0 flags=0",4),split:I("split","pattern string maxsplit=0 flags=0",3),escape:["pattern",([y])=>{let x=r(y).replace(/[\t\n\v\f\r #$&()*+\-.?[\\\]^{|}~]/g,"\\$&");return o(n(y),x)}],purge:["",()=>(a.clear(),null)]})});for(let[y,x]of Object.entries(c))oe.d.set(y,p(x));for(let[y,x]of[["A","ASCII"],["I","IGNORECASE"],["M","MULTILINE"],["S","DOTALL"],["X","VERBOSE"],["U","UNICODE"],["L","LOCALE"]])oe.d.set(y,p(c[x]));return oe.d.set("NOFLAG",p(0)),oe.d.set("PatternError",s),Object.assign(ee,{generic:!0}),oe};var Qe={},ue=(e,t="a bytes-like object is required, not ")=>{if(e instanceof U||e instanceof ge)return e.b;g("TypeError",`${t}'${M(e)}'`)},we=e=>new U(e),bs=e=>{let t=N(e);return typeof t=="string"?(/[^\x00-\x7f]/.test(t)&&g("ValueError","string argument should contain only ASCII characters"),Ae(t)):ue(e,"argument should be a bytes-like object or ASCII string, not ")},Vr=Be("JSONDecodeError","json.decoder",m.ValueError);Vr.gs={msg:e=>e.j[0],doc:e=>e.j[1],pos:e=>e.j[2],lineno:e=>e.j[3],colno:e=>e.j[4]};var $r=(e,t,s,r)=>{let n=t.slice(0,s).split(`
`).length,o=s-t.lastIndexOf(`
`,s-1),i=pe(Vr,`${e}: line ${n} column ${o} (char ${s})`);i.j=[e,t,s,n,o];let l=new J(i);return r!==void 0&&We(l,r),l},No=["json/__init__.py",346,"loads","return _default_decoder.decode(s)","_default_decoder.decode(s)"],Ni=["json/decoder.py",337,"decode","obj, end = self.raw_decode(s, idx=_w(s, 0).end())","self.raw_decode(s, idx=_w(s, 0).end())"];function*Ei(e,t,s){let r=0,n=e.length,o=t.tr??[],i=(d,p)=>{let k=d==="Expecting value";throw $r(d,e,p,[...o,No,Ni,k?["json/decoder.py",355,"raw_decode",'raise JSONDecodeError("Expecting value", s, err.value) from None']:["json/decoder.py",353,"raw_decode","obj, end = self.scan_once(s, idx)","self.scan_once(s, idx)"]])},l=()=>{for(;r<n&&` 	
\r`.includes(e[r]);)r++},a=()=>{let d=r-1,p="";for(;;){let k=/[^"\\\x00-\x1f]*/y;k.lastIndex=r;let v=k.exec(e)[0];p+=v,r+=v.length;let b=e[r];if(b===void 0&&i("Unterminated string starting at",d),b==='"')return r++,p;b!=="\\"&&i("Invalid control character at",r);let w=e[r+1];w===void 0&&i("Unterminated string starting at",d);let T={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[w];if(T)p+=T,r+=2;else if(w==="u"){let S=e.slice(r+2,r+6);/^[0-9a-fA-F]{4}$/.test(S)||i("Invalid \\uXXXX escape",r+1),p+=String.fromCharCode(parseInt(S,16)),r+=6}else i("Invalid \\escape",r)}},f=function*(d){d>900&&g("RecursionError","maximum recursion depth exceeded while decoding a JSON array from a unicode string");let p=e[r];if(p==='"')return r++,a();if(p==="{"){r++;let b=[];if(l(),e[r]==="}")r++;else for(;;){l(),e[r]!=='"'&&i("Expecting property name enclosed in double quotes",r),r++;let T=a();if(l(),e[r]!==":"&&i("Expecting ':' delimiter",r),r++,l(),b.push([T,yield*f(d+1)]),l(),e[r]==="}"){r++;break}e[r]!==","&&i("Expecting ',' delimiter",r);let S=r;r++,l(),e[r]==="}"&&i("Expecting property name enclosed in double quotes",r)}if(t.pairs)return yield*s.callG(t.pairs,[$(b.map(T=>new ie(T)))]);let w=new te;for(let[T,S]of b)w.set(T,S);return t.hook?yield*s.callG(t.hook,[w]):w}if(p==="["){r++;let b=[];if(l(),e[r]==="]")return r++,$(b);for(;;){if(l(),b.push(yield*f(d+1)),(b.length&4095)===0&&(yield Gt),l(),e[r]==="]")return r++,$(b);e[r]!==","&&i("Expecting ',' delimiter",r),r++}}for(let[b,w]of[["null",null],["true",!0],["false",!1],["NaN",z(NaN)],["Infinity",z(1/0)],["-Infinity",z(-1/0)]])if(e.startsWith(b,r))return r+=b.length,w;let k=/-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/y;k.lastIndex=r;let v=k.exec(e);return v||i("Expecting value",r),r+=v[0].length,v[1]||v[2]?t.pf?yield*s.callG(t.pf,[v[0]]):z(+v[0]):t.pi?yield*s.callG(t.pi,[v[0]]):As(v[0],10)};if(e.startsWith("\uFEFF"))throw $r("Unexpected UTF-8 BOM (decode using utf-8-sig)",e,0,[...o,["json/__init__.py",337,"loads",'raise JSONDecodeError("Unexpected UTF-8 BOM (decode using utf-8-sig)",']]);l();let c=yield*f(0);if(l(),r<n)throw $r("Extra data",e,r,[...o,No,["json/decoder.py",340,"decode",'raise JSONDecodeError("Extra data", s, end)']]);return c}var vi={'"':'\\"',"\\":"\\\\","\n":"\\n","\r":"\\r","	":"\\t","\f":"\\f","\b":"\\b"},Eo=(e,t)=>'"'+e.replace(t?/["\\\x00-\x1f\x7f-\uffff]/g:/["\\\x00-\x1f]/g,s=>vi[s]??(s===""&&!t||s===""?s:"\\u"+s.charCodeAt(0).toString(16).padStart(4,"0")))+'"';function*Ti(e,t,s){let r=new Set,n=l=>Number.isFinite(l)?cr(l):(t.nan||g("ValueError",`Out of range float values are not JSON compliant: ${cr(l)}`),Number.isNaN(l)?"NaN":l>0?"Infinity":"-Infinity"),o=l=>t.indent===null?"":`
`+t.indent.repeat(l),i=function*(l,a){let f=N(l);if(typeof f=="string")return Eo(f,t.asc);if(f===null)return"null";if(typeof f=="boolean"||le(f))return String(f);if(f instanceof Ne)return n(f.v);if(l instanceof pt||l instanceof ie){if(!l.a.length)return"[]";r.has(l)&&g("ValueError","Circular reference detected"),r.add(l);let d=[];for(let p of l.a)d.push(yield*i(p,a+1));return r.delete(l),`[${o(a+1)}${d.join(t.isep+o(a+1))}${o(a)}]`}if(l instanceof te){if(!l.size)return"{}";r.has(l)&&g("ValueError","Circular reference detected"),r.add(l);let d=l.items();if(t.sort){d=[...d];let k=$(d.map(b=>b[0]));d=(yield*s.callG(s.builtins.get("sorted"),[k])).a.map(b=>[b,l.get(b)])}let p=[];for(let[k,v]of d){let b=N(k),w;if(typeof b=="string")w=b;else if(b instanceof Ne)w=n(b.v);else if(b===null||typeof b=="boolean")w=String(b);else if(le(b))w=String(b);else{if(t.skip)continue;g("TypeError",`keys must be str, int, float, bool or None, not ${M(k)}`)}p.push(Eo(w,t.asc)+t.ksep+(yield*i(v,a+1)))}return r.delete(l),p.length?`{${o(a+1)}${p.join(t.isep+o(a+1))}${o(a)}}`:"{}"}if(t.dflt)return yield*i(yield*s.callG(t.dflt,[l]),a);let c=new J(pe("TypeError",`Object of type ${M(l)} is not JSON serializable`));throw We(c,[["json/__init__.py",231,"dumps","return _default_encoder.encode(obj)","_default_encoder.encode(obj)"],["json/encoder.py",200,"encode","chunks = self.iterencode(o, _one_shot=True)","self.iterencode(o, _one_shot=True)"],["json/encoder.py",258,"iterencode","return _iterencode(o, 0)","_iterencode(o, 0)"],["json/encoder.py",180,"default","raise TypeError(f'Object of type {o.__class__.__name__} '"]])};return yield*i(e,0)}Qe._json=()=>W("_json",{JSONDecodeError:Vr,...X({loads:["s hook=None pairs=None pf=None pi=None load=False",function*([e,t,s,r,n,o],i){let l=N(e),a;return typeof l=="string"?a=l:l instanceof U||l instanceof ge?a=gt(l.b):g("TypeError",`the JSON object must be str, bytes or bytearray, not ${M(e)}`),yield*Ei(a,{hook:t,pairs:s,pf:r,pi:n,tr:o?[["json/__init__.py",293,"load","return loads(fp.read(),","loads(fp.read(),"]]:[]},i)}],dumps:["x indent isep ksep sort asc dflt skip nan",function*([e,t,s,r,n,o,i,l,a],f){return yield*Ti(e,{indent:t===null?null:le(t)?" ".repeat(Math.max(0,Number(t))):t,isep:s,ksep:r,sort:R(n),asc:R(o),dflt:i,skip:R(l),nan:R(a)},f)}]})});var Yt=e=>btoa(he(e)),Io=Be("Error","binascii",m.ValueError),_t=e=>{throw new J(pe(Io,e))},jo=(e,t=!1)=>{let s=he(e),r=0,n=[],o=0,i=0,l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";t&&s[0]==="="&&_t("Leading padding not allowed");for(let a=0;a<s.length;a++){let f=s[a];if(f==="="){if(t&&r===0&&a&&_t("Excess data after padding"),r>=2&&r+ ++i>=4)return t&&a+1<s.length&&_t("Excess data after padding"),n.push(...r===2?[o>>4]:[o>>10,o>>2&255]),Uint8Array.from(n);continue}let c=l.indexOf(f);if(c<0){t&&_t("Only base64 data is allowed");continue}t&&i&&_t("Discontinuous padding not allowed"),i=0,o=o<<6|c,++r===4&&(n.push(o>>16&255,o>>8&255,o&255),r=0,o=0)}return r&&(r===1&&_t(`Invalid base64-encoded string: number of data characters (${n.length/3*4+1}) cannot be 1 more than a multiple of 4`),_t("Incorrect padding")),Uint8Array.from(n)},Jt=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),Po=e=>{let t=he(bs(e));return t.length%2&&_t("Odd-length string"),/[^0-9a-fA-F]/.test(t)&&_t("Non-hexadecimal digit found"),Uint8Array.from(t.match(/../g)??[],s=>parseInt(s,16))};Qe.binascii=()=>W("binascii",{Error:Io,...X({hexlify:["data sep=None bytes_per_sep=1",([e,t,s])=>we(Ae(t===null?Jt(ue(e)):Jt(ue(e)).match(new RegExp(`.{1,${s*2}}`,"g")).join(typeof t=="string"?t:he(t.b))))],unhexlify:["hexstr",([e])=>we(Po(e))],b2a_base64:["data * newline=True",([e,t])=>we(Ae(Yt(ue(e))+(R(t)?`
`:"")))],a2b_base64:["data * strict_mode=False",([e,t])=>we(jo(bs(e),R(t)))],crc32:["data crc=0",([e,t])=>Us(ue(e),Number(t))]})});var Si=Qe.binascii;Qe.binascii=(...e)=>{let t=Si(...e);return t.d.set("b2a_hex",t.d.get("hexlify")),t.d.set("a2b_hex",t.d.get("unhexlify")),t};var Ai=e=>{let t="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s="",r=0,n=0;for(let o of e){for(n=n<<8|o,r+=8;r>=5;)r-=5,s+=t[n>>r&31];n&=(1<<r)-1}return r&&(s+=t[n<<5-r&31]),s.padEnd(Math.ceil(s.length/8)*8,"=")},Oo=(e,t)=>We(e,t),sr=(e,t,s)=>{let r=bs(e);t&&(r=r.map(n=>n===45?43:n===95?47:n));try{return we(jo(r,s))}catch(n){throw Oo(n,[["base64.py",88,"b64decode","return binascii.a2b_base64(s, strict_mode=validate)","binascii.a2b_base64(s, strict_mode=validate)"]])}};Qe.base64=()=>W("base64",X({b64encode:["s altchars=None",([e,t])=>{let s=Yt(ue(e));if(t){let r=he(ue(t));s=s.replace(/\+/g,r[0]).replace(/\//g,r[1])}return we(Ae(s))}],b64decode:["s altchars=None validate=False",([e,t,s])=>sr(e,t&&he(ue(t))==="-_",R(s))],standard_b64encode:["s",([e])=>we(Ae(Yt(ue(e))))],standard_b64decode:["s",([e])=>sr(e)],urlsafe_b64encode:["s",([e])=>we(Ae(Yt(ue(e)).replace(/\+/g,"-").replace(/\//g,"_")))],urlsafe_b64decode:["s",([e])=>sr(e,!0)],b16encode:["s",([e])=>we(Ae(Jt(ue(e)).toUpperCase()))],b16decode:["s casefold=False",([e,t])=>{let s=he(bs(e));return/[^0-9A-F]/.test(R(t)?s.toUpperCase():s)&&_t("Non-base16 digit found"),we(Po(we(Ae(s))))}],b32encode:["s",([e])=>we(Ae(Ai(ue(e))))],b32decode:["s casefold=False map01=None",([e])=>{let t=he(bs(e));t.length%8&&_t("Incorrect padding");let s=0,r=0,n=[];for(let o of t.replace(/=+$/,"")){let i="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(o);i<0&&_t("Non-base32 digit found"),s=s<<5|i,r+=5,r>=8&&(r-=8,n.push(s>>r&255),s&=(1<<r)-1)}return we(Uint8Array.from(n))}],encodebytes:["s",([e])=>we(Ae(Yt(ue(e)).replace(/.{1,76}/g,`$&
`)))],decodebytes:["s",([e])=>sr(e)]}));var qo=Be("error","struct"),ut=e=>{throw new J(pe(qo,e))},vo={x:1,c:1,b:1,B:1,"?":1,h:2,H:2,i:4,I:4,l:4,L:4,q:8,Q:8,e:2,f:4,d:8,s:1,p:1,n:8,N:8,P:8},ys=e=>{let t=typeof e=="string"?e:he(e.b),s="@=<>!".includes(t[0])?t[0]:"@",r=s==="@",n=[],o=0,i=t.replace(/^[@=<>!]/,"");/^\d+$/.test(i)&&ut("repeat count given without format specifier");for(let l of i.matchAll(/(\d*)([a-zA-Z?])|\s+|(.)/g)){if(!l[2]){l[3]&&ut("bad char in struct format");continue}(!vo[l[2]]||!r&&"nNP".includes(l[2]))&&ut("bad char in struct format");let a=l[1]===""?1:+l[1],f=r&&"lL".includes(l[2])?8:vo[l[2]],c=()=>{r&&f>1&&(o=Math.ceil(o/f)*f)};if(l[2]==="s"||l[2]==="p")n.push({c:l[2],n:a,off:o}),o+=a;else if(a===0)c();else for(let d=0;d<a;d++)c(),l[2]!=="x"&&n.push({c:l[2],z:f,off:o}),o+=f}return{le:s==="<"||r||s==="=",L:n,size:o,t}},Ii=(e,t)=>{let s=ys(e);s.L.length!==t.length&&ut(`pack expected ${s.L.length} items for packing (got ${t.length})`);let r=new Uint8Array(s.size),n=new DataView(r.buffer);return s.L.forEach((o,i)=>{let l=t[i];if(o.c==="s"){l instanceof U||l instanceof ge||ut("argument for 's' must be a bytes object"),r.set(l.b.slice(0,o.n),o.off);return}if(o.c==="c"){(!(l instanceof U)||l.b.length!==1)&&ut("char format requires a bytes object of length 1"),r[o.off]=l.b[0];return}if(o.c==="?"){r[o.off]=+R(l);return}if("fde".includes(o.c)){let b=N(l);!(b instanceof Ne)&&!le(b)&&ut("required argument is not a float");let w=ot(b);o.c==="d"?n.setFloat64(o.off,w,s.le):n.setFloat32(o.off,w,s.le);return}let a=N(l);le(a)||ut("required argument is not an integer");let f=Xe(typeof a=="boolean"?+a:a),c=/[bhilqn]/.test(o.c),d=BigInt(o.z*8),p=c?-(1n<<d-1n):0n,k=c?(1n<<d-1n)-1n:(1n<<d)-1n;(f<p||f>k)&&(o.z===8&&ut(c?"int too large to convert":f<0n?"argument out of range":"int too large to convert"),ut(`'${o.c}' format requires ${p} <= number <= ${k}`));let v=BigInt.asUintN(Number(d),f);for(let b=0;b<o.z;b++)r[s.le?o.off+b:o.off+o.z-1-b]=Number(v&255n),v>>=8n}),r},zr=(e,t,s=0)=>{let r=new DataView(t.buffer,t.byteOffset,t.length);return new ie(e.L.map(n=>{let o=s+n.off;if(n.c==="s")return we(t.slice(o,o+n.n));if(n.c==="c")return we(t.slice(o,o+1));if(n.c==="?")return t[o]!==0;if(n.c==="d")return z(r.getFloat64(o,e.le));if(n.c==="f")return z(r.getFloat32(o,e.le));let i=0n;for(let l=0;l<n.z;l++)i=i<<8n|BigInt(t[e.le?o+n.z-1-l:o+l]);return/[bhilqn]/.test(n.c)&&(i=BigInt.asIntN(n.z*8,i)),Ze(i)}))};Qe.struct=()=>W("struct",{error:qo,...X({pack:["fmt *v",([e,t])=>we(Ii(e,t))],unpack:["fmt buffer",([e,t])=>{let s=ys(e),r=ue(t);return r.length!==s.size&&ut(`unpack requires a buffer of ${s.size} bytes`),zr(s,Uint8Array.from(r))}],unpack_from:["fmt buffer offset=0",([e,t,s])=>{let r=ys(e),n=Uint8Array.from(ue(t));return n.length-s<r.size&&ut(`unpack_from requires a buffer of at least ${r.size+s} bytes for unpacking ${r.size} bytes at offset ${s} (actual buffer size is ${n.length})`),zr(r,n,s)}],calcsize:["fmt",([e])=>ys(e).size],iter_unpack:["fmt buffer",([e,t])=>{let s=ys(e),r=Uint8Array.from(ue(t)),n=0;return new ke(()=>{if(n>=r.length)return C;let o=zr(s,r,n);return n+=s.size,o},"unpack_iterator")}]})});var Co=(e,t)=>{let s=new Uint8Array(e.length+t.length);return s.set(e),s.set(t,e.length),s},ji={"sha3-256":"sha3_256","sha3-512":"sha3_512",sha:"sha1"},Ur=e=>(typeof N(e)=="string"&&g("TypeError","Strings must be encoded before hashing"),ue(e,"object supporting the buffer API required, not ").slice());Qe.hashlib=()=>{let e=fe("HASH","_hashlib",{m:{update:["data",([n,o])=>(n.b=Co(n.b,Ur(o)),null)],digest:["length=None",([n,o])=>we(n.f(n.b,o??void 0))],hexdigest:["length=None",([n,o])=>Jt(n.f(n.b,o??void 0))],copy:["",([n])=>_e(e,{...n,b:n.b.slice(),rep:void 0})]},get:{name:n=>n.n,digest_size:n=>ct[n.n][1],block_size:n=>ct[n.n][2]}}),t=(n,o)=>{let i=_e(e,{n,f:ct[n][0],b:o===null?new Uint8Array(0):Ur(o)});return i.rep=()=>`<${n} _hashlib.HASH object @ 0x7f1a2c40d0f0>`,i},s={};for(let n of Object.keys(ct))s[n]=["data=None * usedforsecurity=True digest_size=None key=None",([o,,i,l])=>{let a=t(n,o);if(n.startsWith("blake2")&&(i!==null||l!==null)){let f=l===null?void 0:ue(l);a.f=c=>qn(n==="blake2b",c,i??ct[n][1],f)}return a}];let r=Object.keys(ct);return W("hashlib",{algorithms_available:null,algorithms_guaranteed:null,...X({...s,new:["name data=None * usedforsecurity=True",([n,o])=>{let i=ji[n.toLowerCase()]??n.toLowerCase().replace(/^sha3-/,"sha3_");if(!ct[i])throw Oo(new J(pe("ValueError",`unsupported hash type ${n}`)),[["hashlib.py",166,"__hash_new","return __get_builtin_constructor(name)(data)","__get_builtin_constructor(name)"],["hashlib.py",123,"__get_builtin_constructor","raise ValueError('unsupported hash type ' + name)"]]);return t(i,o)}],pbkdf2_hmac:["hash_name password salt iterations dklen=None",function*([n,o,i,l,a]){ct[n]||g("ValueError",`unsupported hash type ${n}`),l<1&&g("ValueError","iteration value must be great than 0.");let f=Cn(n,Uint8Array.from(ue(o)),Uint8Array.from(ue(i)),Number(l),a===null?ct[n][1]:K(a));for(;;){let c=f.next();if(c.done)return we(c.value);yield Gt}}],file_digest:["fileobj digest",function*([n,o],i){let l=t(o,null);return l.b=(yield*i.callG(i.getattr(n,"read"),[])).b,l}]}),algorithms_:F(...r)})};{let e=Qe.hashlib;Qe.hashlib=t=>{let s=e(t),r=t.callSync(t.builtins.get("set"),[s.d.get("algorithms_")]);return s.d.del("algorithms_"),s.d.set("algorithms_available",r),s.d.set("algorithms_guaranteed",r),s}}var Fo=(e,t)=>{let s=N(e),r=N(t);return typeof s!=typeof r&&g("TypeError",`a bytes-like object is required, not '${typeof s=="string"?M(e):M(t)}'`),typeof s=="string"?(/[^\x00-\x7f]/.test(s+r)&&g("TypeError","comparing strings with non-ASCII characters is not supported"),s===r):Ve(e,t)},To=e=>{let t=typeof N(e)=="string"?N(e):e?.name??"";return ct[t]?t:g("ValueError",`unsupported hash type ${t}`)};Qe.hmac=()=>{let e=fe("HMAC","hmac",{m:{update:["msg",([t,s])=>(t.b=Co(t.b,ue(s)),null)],digest:["",([t])=>we(zs(t.n,t.k,t.b))],hexdigest:["",([t])=>Jt(zs(t.n,t.k,t.b))]},get:{name:t=>"hmac-"+t.n,digest_size:t=>ct[t.n][1]}});return W("hmac",{HMAC:e,...X({new:["key msg=None digestmod=''",([t,s,r])=>(r===""&&g("TypeError","Missing required argument 'digestmod'."),typeof N(t)=="string"&&g("TypeError","key: expected bytes or bytearray, but got 'str'"),_e(e,{k:ue(t),b:s===null?new Uint8Array(0):Ur(s),n:To(r)}))],compare_digest:["a b /",([t,s])=>Fo(t,s)],digest:["key msg digest",([t,s,r])=>we(zs(To(r),ue(t),ue(s)))]})})};Qe.secrets=(e,t)=>{let s=o=>crypto.getRandomValues(new Uint8Array(o)),r=o=>{o<=0&&g("ValueError","Upper bound must be positive.");let i=Xe(o),l=It(i),a=Math.ceil(l/8);for(;;){let f=0n;for(let c of s(a))f=f<<8n|BigInt(c);if(f>>=BigInt(a*8-l),f<i)return Ze(f)}},n=o=>o===null?32:K(o);return W("secrets",{DEFAULT_ENTROPY:32,...X({token_bytes:["nbytes=None",([o])=>we(s(n(o)))],token_hex:["nbytes=None",([o])=>Jt(s(n(o)))],token_urlsafe:["nbytes=None",([o])=>Yt(s(n(o))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")],randbelow:["exclusive_upper_bound",([o])=>r(o)],randbits:["k",([o])=>r(1n<<BigInt(o))],choice:["seq",([o],i)=>{let l=i.arr(o);return l.length||g("IndexError","Cannot choose from an empty sequence"),l[r(l.length)]}],compare_digest:["a b /",([o,i])=>Fo(o,i)]})})};var Lo=Be("error","zlib"),Ro=e=>{let t=[];for(let s=0;s<e.length||s===0;s+=65535){let r=e.slice(s,s+65535),n=s+65535>=e.length;if(t.push(+n,r.length&255,r.length>>8,~r.length&255,~r.length>>8&255,...r),n)break}return t};function Mo(e,t=0){let s=[],r=0,n=0,o=p=>{for(;r<p;){if(t>=e.length)throw new Error("incomplete");n|=e[t++]<<r,r+=8}let k=n&(1<<p)-1;return n>>>=p,r-=p,k},i=p=>{let k=new Array(16).fill(0);for(let w of p)k[w]++;k[0]=0;let v=[0,0];for(let w=1;w<15;w++)v[w+1]=v[w]+k[w];let b=[];return p.forEach((w,T)=>{w&&(b[v[w]++]=T)}),{c:k,s:b}},l=p=>{let k=0,v=0,b=0;for(let w=1;w<16;w++){k|=o(1);let T=p.c[w];if(k-T<v)return p.s[b+k-v];b+=T,v=v+T<<1,k<<=1}throw new Error("invalid code")},a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],f=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],d=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];for(let p=0;!p;){p=o(1);let k=o(2);if(k===0){n=r=0;let w=e[t]|e[t+1]<<8;t+=4;for(let T=0;T<w;T++)s.push(e[t++]);continue}let v,b;if(k===1)v=i(Array.from({length:288},(w,T)=>T<144?8:T<256?9:T<280?7:8)),b=i(new Array(30).fill(5));else if(k===2){let w=o(5)+257,T=o(5)+1,S=o(4)+4,_=new Array(19).fill(0);for(let E=0;E<S;E++)_[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][E]]=o(3);let u=i(_),h=[];for(;h.length<w+T;){let E=l(u);if(E<16)h.push(E);else{let[P,se]=E===16?[h.at(-1),3+o(2)]:E===17?[0,3+o(3)]:[0,11+o(7)];for(let H=0;H<se;H++)h.push(P)}}v=i(h.slice(0,w)),b=i(h.slice(w))}else throw new Error("invalid block type");for(;;){let w=l(v);if(w<256)s.push(w),s.length>5e7&&g("MemoryError","");else{if(w===256)break;{let T=a[w-257]+o(f[w-257]),S=l(b),_=c[S]+o(d[S]);if(_>s.length)throw new Error("invalid distance too far back");for(let u=0;u<T;u++)s.push(s[s.length-_])}}}}return[Uint8Array.from(s),t]}var So=e=>{let t=1,s=0;for(let r of e)t=(t+r)%65521,s=(s+t)%65521;return(s<<16|t)>>>0},Dr=e=>[e>>>24,e>>>16&255,e>>>8&255,e&255],Ao=e=>{throw new J(pe(Lo,e))};Qe.zlib=()=>W("zlib",{error:Lo,...X({compress:["data level=-1 wbits=15",([e])=>{let t=ue(e);return we(Uint8Array.from([120,156,...Ro(t),...Dr(So(t))]))}],decompress:["data wbits=15 bufsize=16384",([e])=>{let t=ue(e);((t[0]&15)!==8||(t[0]<<8|t[1])%31)&&Ao("Error -3 while decompressing data: incorrect header check");try{return we(Mo(t,2)[0])}catch(s){if(s instanceof J)throw s;Ao(/incomplete/.test(s.message)?"Error -5 while decompressing data: incomplete or truncated stream":`Error -3 while decompressing data: ${s.message}`)}}],crc32:["data value=0",([e,t])=>Us(ue(e),Number(t))],adler32:["data value=1",([e])=>So(ue(e))]})});Qe._gzip=()=>W("_gzip",X({compress:["data",([e])=>{let t=ue(e),s=Us(t),r=t.length;return we(Uint8Array.from([31,139,8,0,0,0,0,0,0,255,...Ro(t),...Dr(s).reverse(),...Dr(r).reverse()]))}],decompress:["data",([e])=>{let t=ue(e);if(t[0]!==31||t[1]!==139)return null;let s=10,r=t[3];r&4&&(s+=2+t[s]+(t[s+1]<<8));for(let n of[8,16])if(r&n){for(;t[s];)s++;s++}r&2&&(s+=2);try{return we(Mo(t,s)[0])}catch(n){if(n instanceof J)throw n;g("EOFError","Compressed file ended before the end-of-stream marker was reached")}}]}));var $o=Be("Error","_csv"),hs=e=>{throw new J(pe($o,e))};Qe._csv=()=>{let e=fe("reader","_csv",{get:{line_num:o=>o.ln,dialect:()=>null},m:{__iter__:["",([o])=>o],__next__:["",function*([o],i){let l=[],a="",f=0,c=!1,d=o.D,p=()=>{l.push(c&&d.quoting!==2?a:d.quoting===2&&!c?z(+a):a),a="",c=!1,f=0};for(;;){let k=yield*i.next(o.it);if(k===C){if(f===2||a||l.length)return f===2&&d.strict&&hs("unexpected end of data"),p(),$(l);g("StopIteration")}let v=N(k);typeof v!="string"&&hs(`iterator should return strings, not ${M(k)} (the file should be opened in text mode)`),o.ln++;let b=0,w=!1;for(;b<v.length;b++){let T=v[b];if(f===2){if(d.escapechar&&T===d.escapechar){a+=v[++b]??`
`;continue}T===d.quotechar?d.doublequote&&v[b+1]===T?(a+=T,b++):f=3:a+=T;continue}if(T===`
`||T==="\r"){w=!0;break}if(T===d.delimiter){p(),f=1;continue}if((f===0||f===1)&&a===""&&!c){if(T===d.quotechar&&d.quoting!==3){f=2,c=!0;continue}if(T===" "&&d.skip)continue}if(d.escapechar&&T===d.escapechar){a+=v[++b]??"";continue}f===3&&d.strict&&hs(`'${d.delimiter}' expected after '${d.quotechar}'`),a+=T,f!==3&&(f=4)}if(f!==2)return!l.length&&!a&&!c&&f===0?$([]):(p(),$(l))}}]}}),t=o=>{let i=N(o);return i===null?"":i instanceof Ne?ne(i):Me(o)},s=fe("writer","_csv",{get:{dialect:()=>null},m:{writerow:["row",function*([o,i],l){return yield*l.callG(l.getattr(o.f,"write"),[yield*r(o,i,l)])}],writerows:["rows",function*([o,i],l){let a="";for(let f of yield*l.toArr(i))a+=yield*r(o,f,l);return yield*l.callG(l.getattr(o.f,"write"),[a]),null}]}}),r=function*(o,i,l){let a=o.D,f;try{f=yield*l.toArr(i)}catch(d){throw d instanceof J&&hs(`iterable expected, not ${M(i)}`),d}return f.map(d=>{let p=t(d),k=le(N(d))||N(d)instanceof Ne,v=a.quoting===1||a.quoting===2&&!k||a.quoting===0&&(p===""&&f.length===1||[...p].some(b=>b===a.delimiter||b===a.quotechar||b===`
`||b==="\r"||a.term.includes(b)));return a.quoting===3?([...p].some(w=>w===a.delimiter||w===`
`||w===a.quotechar)&&!a.escapechar&&hs("need to escape, but no escapechar set"),p.replace(/[\s\S]/g,w=>w===a.delimiter||w===`
`||w===a.quotechar?a.escapechar+w:w)):v?a.quotechar+p.split(a.quotechar).join(a.quotechar+a.quotechar)+a.quotechar:p}).join(a.delimiter)+a.term},n=(o,i)=>{let l=o instanceof te?o:new te,a=(c,d)=>{let p=i.get(c);return p!==void 0?p:l.get(c)??d},f={delimiter:a("delimiter",","),quotechar:a("quotechar",'"'),escapechar:a("escapechar",null),doublequote:R(a("doublequote",!0)),skip:R(a("skipinitialspace",!1)),term:a("lineterminator",`\r
`),quoting:Number(a("quoting",0)),strict:R(a("strict",!1))};(typeof f.delimiter!="string"||f.delimiter.length!==1)&&g("TypeError",'"delimiter" must be a 1-character string');for(let c of i.keys())["delimiter","quotechar","escapechar","doublequote","skipinitialspace","lineterminator","quoting","strict"].includes(c)||g("TypeError",`'${c}' is an invalid keyword argument for this function`);return f};return W("_csv",{Error:$o,...X({reader:["f dialect=None **kw",([o,i,l],a)=>_e(e,{it:a.iter(o),D:n(i,l),ln:0})],writer:["f dialect=None **kw",([o,i,l],a)=>(a.getattr(o,"write",C)===C&&g("TypeError",'argument 1 must have a "write" method'),_e(s,{f:o,D:n(i,l)}))]})})};var zo=Qe;var de={};de.collections=String.raw`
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
`;de["collections.abc"]=String.raw`
class _M(type):
    def __instancecheck__(cls, o):
        if type.__instancecheck__(cls, o): return True
        return all(getattr(type(o), x, None) is not None for x in cls._need) and not isinstance(o, cls._no)
def _abc(name, need, no=()): return _M(name, (), {"_need": need, "_no": no, "__module__": "collections.abc", "__class_getitem__": classmethod(lambda c, i: c)})
Hashable = _abc("Hashable", ("__hash__",), (list, dict, set, bytearray)); Callable = _abc("Callable", ("__call__",)); Iterable = _abc("Iterable", ("__iter__",)); Iterator = _abc("Iterator", ("__next__",)); Generator = _abc("Generator", ("send",)); Sized = _abc("Sized", ("__len__",)); Container = _abc("Container", ("__contains__",)); Collection = _abc("Collection", ("__len__", "__iter__", "__contains__"))
Sequence = _abc("Sequence", ("__getitem__", "__len__", "index", "count")); MutableSequence = _abc("MutableSequence", ("append", "insert")); Mapping = _abc("Mapping", ("keys", "items", "__getitem__")); MutableMapping = _abc("MutableMapping", ("setdefault", "items")); Set = _abc("Set", ("isdisjoint",)); MutableSet = _abc("MutableSet", ("discard",))
`;de.functools=String.raw`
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
`;de.contextlib=String.raw`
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
`;de.enum=String.raw`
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
`;de.dataclasses=String.raw`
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
`;de.typing=String.raw`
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
`;de.json=String.raw`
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
`;de["json.decoder"]=`from json import JSONDecodeError, JSONDecoder
`;de.csv=String.raw`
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
`;de.random=String.raw`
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
`;de.string=String.raw`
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
`;de.heapq=String.raw`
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
`;de.bisect=String.raw`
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
`;de.statistics=String.raw`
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
`;de.textwrap=String.raw`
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
`;de.shlex=String.raw`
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
`;de.subprocess=String.raw`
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
`;de.shutil=String.raw`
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
`;de.tempfile=String.raw`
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
`;de.threading=String.raw`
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
`;de.queue=String.raw`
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
`;de.concurrent=`__path__ = []
`;de["concurrent.futures"]=String.raw`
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
`;de.gzip=String.raw`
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
`;de.timeit=String.raw`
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
`;de.ast=String.raw`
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
`;de.pprint=String.raw`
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
`;de.html=String.raw`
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
`;de.this=`print("This is a list of short rules by Tim Peters, called The Zen of Python.\\nThe real one has 19 lines. Two of them:\\n\\nReadability counts.\\nErrors should never pass silently.")
`;de.uuid=String.raw`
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
`;de.antigravity=`print("The real Python opens a comic in your browser now. Here you stay on the ground.")
`;de.__hello__=`def main(): print("Hello world!")
if __name__ == "__main__": main()
`;var Uo=de;var Le={};Le.argparse=String.raw`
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
`;Le.datetime=String.raw`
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
`;Le.pathlib=String.raw`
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
`;Le.logging=String.raw`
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
`;Le["logging.handlers"]=String.raw`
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
`;Le.unittest=String.raw`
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
    dopt = {}; want = None; isdisc = False
    for a in argv[1:]:
        if want: dopt[want] = a; want = None
        elif isdisc and a in ("-s", "--start-directory"): want = "start_dir"
        elif isdisc and a in ("-p", "--pattern"): want = "pattern"
        elif isdisc and a in ("-t", "--top-level-directory"): want = "top_level_dir"
        elif isdisc and a.startswith("--start-directory="): dopt["start_dir"] = a.split("=", 1)[1]
        elif isdisc and a.startswith("--pattern="): dopt["pattern"] = a.split("=", 1)[1]
        elif a in ("-v", "--verbose"): verbosity = 2
        elif a in ("-q", "--quiet"): verbosity = 0
        elif a in ("-f", "--failfast"): failfast = True
        elif a in ("-h", "--help"): print(f"usage: {argv[0].split('/')[-1]} [-h] [-v] [-q] [-f] [tests ...]"); _sys.exit(0)
        elif a == "discover" and disc: isdisc = True
        elif isdisc and not a.startswith("-"): dopt.setdefault(("start_dir", "pattern", "top_level_dir")[min(2, len([k for k in dopt if k.startswith("pos")]))], a); dopt["pos%d" % len(dopt)] = 1
        else: names.append(a[:-3].replace("/", ".") if a.endswith(".py") else a)
    dopt = {k: v for k, v in dopt.items() if not k.startswith("pos")}
    if disc: s = TestSuite([testLoader.loadTestsFromName(n) for n in names]) if names else testLoader.discover(**dopt)
    else: s = TestSuite([testLoader.loadTestsFromName(n, m) for n in names]) if names else testLoader.loadTestsFromModule(m)
    r = TextTestRunner(verbosity=verbosity, failfast=failfast).run(s)
    if exit: _sys.exit(5 if not r.testsRun and not r.skipped and r.wasSuccessful() else not r.wasSuccessful())
__path__ = []
`;Le.difflib_=String.raw`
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
`;Le.ipaddress=String.raw`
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
`;Le.configparser=String.raw`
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
`;Le.urllib=`__path__ = []
`;Le["urllib.parse"]=String.raw`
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
`;Le.pickle=String.raw`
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
`;Le.calendar=String.raw`
import datetime as _d
month_name = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; month_abbr = [m[:3] for m in month_name]; day_name = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]; day_abbr = [d[:3] for d in day_name]
def isleap(y): return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
def weekday(y, m, d): return _d.date(y, m, d).weekday()
def monthrange(y, m): return weekday(y, m, 1), 29 if m == 2 and isleap(y) else [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
def monthcalendar(y, m): f, n = monthrange(y, m); L = [0] * f + list(range(1, n + 1)); L += [0] * (-len(L) % 7); return [L[i:i + 7] for i in range(0, len(L), 7)]
def month(y, m, w=0, l=0): return f"{month_name[m]} {y}".center(20).rstrip() + "\nMo Tu We Th Fr Sa Su\n" + "".join(" ".join(f"{d:2d}" if d else "  " for d in wk).rstrip() + "\n" for wk in monthcalendar(y, m))
def prmonth(y, m, w=0, l=0): print(month(y, m), end="")
def timegm(t): return int(_d.datetime(*t[:6]).timestamp())
`;Le.difflib=String.raw`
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
`;Le.http=String.raw`
from enum import IntEnum as _I
class HTTPStatus(_I):
    CONTINUE = 100; OK = 200; CREATED = 201; ACCEPTED = 202; NO_CONTENT = 204; PARTIAL_CONTENT = 206; MOVED_PERMANENTLY = 301; FOUND = 302; SEE_OTHER = 303; NOT_MODIFIED = 304; TEMPORARY_REDIRECT = 307; PERMANENT_REDIRECT = 308; BAD_REQUEST = 400; UNAUTHORIZED = 401; PAYMENT_REQUIRED = 402; FORBIDDEN = 403; NOT_FOUND = 404; METHOD_NOT_ALLOWED = 405; REQUEST_TIMEOUT = 408; CONFLICT = 409; GONE = 410; LENGTH_REQUIRED = 411; UNPROCESSABLE_ENTITY = 422; UNAVAILABLE_FOR_LEGAL_REASONS = 451; IM_A_TEAPOT = 418; TOO_MANY_REQUESTS = 429; INTERNAL_SERVER_ERROR = 500; NOT_IMPLEMENTED = 501; BAD_GATEWAY = 502; SERVICE_UNAVAILABLE = 503; GATEWAY_TIMEOUT = 504
    @property
    def phrase(self): return {200: "OK", 418: "I'm a Teapot"}.get(self.value, self.name.replace("_", " ").title())
__path__ = []
`;Le["http.client"]=String.raw`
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
`;Le["urllib.error"]=String.raw`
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
`;Le["urllib.request"]=String.raw`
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
`;Le["html.parser"]=String.raw`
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
`;Le.requests=String.raw`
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
`;var Do=Le;var Li={};Hr(Li,{BufRW:()=>es,BufReader:()=>Qt,BufWriter:()=>ks,BytesIO:()=>ar,StringIO:()=>ws,TextIO:()=>Mt,Unsupported:()=>St,asData:()=>Vo,guardFS:()=>Et,nodeBytes:()=>ir,open:()=>Fi,pathStr:()=>Zt,stream:()=>Ci});var St=Be("UnsupportedOperation","io",m.OSError);St.bases.push(m.ValueError);St.mro.splice(2,0);St.mro=[St,m.OSError,m.ValueError,m.Exception,m.BaseException,m.object];var Ht=e=>{let t=m.Exception.alloc(St,[e]);throw new J(t)},Zt=(e,t,s="expected str, bytes or os.PathLike object, not ")=>{let r=N(e);if(typeof r=="string")return r;if(e instanceof U)return gt(e.b);let n=e!==null&&typeof e=="object"&&t?t.getattr(e,"__fspath__",C):C;if(n!==C)return Zt(t.callSync(n,[]),t);g("TypeError",s+M(e))},Et=(e,t,s)=>{try{return e()}catch(r){throw r instanceof tt&&ce(r.code,t,s),r}},or=e=>{if(e instanceof U||e instanceof ge)return e.b;g("TypeError",`a bytes-like object is required, not '${M(e)}'`)},Vo=e=>{let t=!1;for(let r=0;r<e.length;r++)if(e[r]===0){t=!0;break}if(!t)try{return{data:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(e),bin:!1}}catch{}let s="";for(let r=0;r<e.length;r+=8192)s+=String.fromCharCode(...e.subarray(r,r+8192));return{data:s,bin:!0}},ir=e=>{let t=e.dyn?e.dyn():e.data;return e.bin?en({...e,data:t}):new TextEncoder().encode(t)},He=e=>{e.closed&&g("ValueError","I/O operation on closed file.")};function Go(e){!e.node||e.dirty||e.node.dyn||e.node.data!==e.raw&&(e.raw=e.node.data,e.s=Bo(e))}function Bo(e){let t=e.node,s=t.dyn?t.dyn():t.data,r=!t.bin&&/^utf-?8$/i.test(e.enc)?s:gt(ir(t),e.enc,e.errors);return e.nl===null&&r.includes("\r")&&(r=r.replace(/\r\n?/g,`
`)),r}function Wo(e,t){if(He(e),e.w||Ht("not writable"),e.nl===`\r
`&&(t=t.replace(/\n/g,`\r
`)),/^utf-?8$/i.test(e.enc)?/[\ud800-\udfff]/.test(t)&&rt(t,"utf-8",e.errors):rt(t,e.enc,e.errors),e.sink){e.sink(t);return}e.app&&(e.p=e.s.length),e.s=e.p===e.s.length?e.s+t:e.s.slice(0,e.p)+t+e.s.slice(e.p+t.length),e.p+=t.length,e.dirty=!0,e.add=(e.add??"")+t,(e.lb&&t.includes(`
`)||e.add.length>8192)&&e.flush()}function Pi(e){if(!(!e.dirty||!e.node&&!e.path)){if(e.app&&e.host){let t=e.add??"";t&&e.host.save(e.path,t,{append:!0,node:e.node,enc:e.enc,shown:e.name})}else e.host?.save(e.path,e.s,{node:e.node,enc:e.enc,shown:e.name});e.dirty=!1,e.add="",e.node&&(e.raw=e.node.data)}}var nr=(e,t)=>{He(e),e[t]||Ht(t==="r"?"not readable":"not writable")},Br=e=>{nr(e,"r");let t=e.s.indexOf(`
`,e.p);t<0&&(Go(e),t=e.s.indexOf(`
`,e.p));let s=t<0?e.s.slice(e.p):e.s.slice(e.p,t+1);return e.p+=s.length,s},Wr=function*(e,t){let s=[];if(e.tty){for(;;){let r=yield*e.askLine("",t);if(r===null)break;s.push(r+`
`)}return s}for(;;){let r=Br(e);if(!r)break;s.push(r)}return s},Ko={close:["",([e],t)=>(e.closed||(e.flush?.(),e.closed=!0,t.host.files?.delete(e)),null)],flush:["",([e])=>(He(e),e.flush?.(),null)],readable:["",([e])=>!!e.r],writable:["",([e])=>!!e.w],seekable:["",([e])=>!e.sink&&!e.tty],isatty:["",([e])=>!!e.tty],fileno:["",([e])=>(e.fd===void 0&&Ht("fileno"),e.fd)],__enter__:["",([e])=>(He(e),e)],__exit__:["*a",([e],t)=>(e.closed||(e.flush?.(),e.closed=!0,t.host.files?.delete(e)),null)],__iter__:["",([e])=>(He(e),e)],tell:["",([e])=>(He(e),e.bytes?e.p:e.p===0?0:new TextEncoder().encode(e.s.slice(0,e.p)).length)]},Xo=["offset whence=0 /",([e,t,s])=>{He(e);let r=e.bytes?e.b.length:e.s.length;return!e.bytes&&s!==0&&t!==0&&Ht(`can't do nonzero ${s===1?"cur":"end"}-relative seeks`),s===0&&t<0&&g("ValueError",`negative seek value ${t}`),e.p=s===0?K(t):s===1?e.p+K(t):r+K(t),e.p=Math.max(0,e.bytes?e.p:Math.min(r,e.p)),e.p}],Yo={...Ko,seek:Xo,read:["size=-1 /",function*([e,t],s){if(nr(e,"r"),e.tty)return(yield*Wr(e,s)).join("");if(t===null||t<0){Go(e);let o=e.s.slice(e.p);return e.p=e.s.length,o}let r=e.p+K(t);/[\ud800-\udfff]/.test(e.s.slice(e.p,r))&&(r=e.p+[...e.s.slice(e.p)].slice(0,K(t)).join("").length);let n=e.s.slice(e.p,r);return e.p+=n.length,n}],readline:["size=-1 /",function*([e,t],s){if(He(e),e.tty){let o=yield*e.askLine("",s);return o===null?"":o+`
`}let r=e.p,n=Br(e);return t>=0&&n.length>t?(e.p=r+t,n.slice(0,t)):n}],readlines:["hint=-1 /",function*([e],t){return nr(e,"r"),$(yield*Wr(e,t))}],__next__:["",function*([e],t){if(e.tty){let r=yield*e.askLine("",t);return r===null&&g("StopIteration"),r+`
`}let s=Br(e);return s||g("StopIteration"),s}],write:["s /",([e,t])=>{let s=N(t);return typeof s!="string"&&g("TypeError",`write() argument must be str, not ${M(t)}`),e.put(s),[...s].length===s.length?s.length:[...s].length}],writelines:["lines /",function*([e,t],s){for(let r of yield*s.toArr(t))typeof N(r)!="string"&&g("TypeError",`write() argument must be str, not ${M(r)}`),e.put(N(r));return null}],truncate:["size=None /",([e,t])=>(nr(e,"w"),e.s=e.s.slice(0,t??e.p),e.dirty=!0,e.app=!1,e.flush?.(),e.s.length)],reconfigure:["**kw",()=>null],detach:["",([e])=>e]},Mt=fe("TextIOWrapper","_io",{m:Yo,get:{closed:e=>!!e.closed,name:e=>e.name??g("AttributeError","'_io.TextIOWrapper' object has no attribute 'name'"),mode:e=>e.mode,encoding:e=>e.enc.replace(/^utf8$/i,"utf-8"),errors:e=>e.errors,newlines:()=>null,buffer:e=>Oi(e),line_buffering:e=>!!e.lb}}),Oi=e=>e.buf??=_e(es,{bytes:!0,b:new Uint8Array(0),p:0,r:e.r,w:e.w,name:e.name,mode:"wb",fd:e.fd,lazy:e,sinkB:e.w?t=>e.put(gt(t,"utf-8","replace")):null}),Jo=(e,t)=>{if(He(e),e.w||Ht("write"),e.sinkB){e.sinkB(t);return}e.app&&(e.p=e.b.length);let s=Math.max(e.b.length,e.p+t.length);if(s>2e8&&g("MemoryError",""),s>e.b.length||e.shared){let r=new Uint8Array(s);r.set(e.b),e.b=r,e.shared=!1}e.b.set(t,e.p),e.p+=t.length,e.dirty=!0},qi=e=>{!e.dirty||!e.path||(e.host?.save(e.path,e.b,{node:e.node,bytes:!0,shown:e.name}),e.dirty=!1)},Gr=e=>{let t=e.p;for(;t<e.b.length&&e.b[t]!==10;)t++;let s=e.b.slice(e.p,Math.min(e.b.length,t+1));return e.p+=s.length,s},rr=function*(e,t){if(e.lazy&&!e.lazy.w&&!e.got){e.got=!0;let s=e.lazy.tty?(yield*Wr(e.lazy,t)).join(""):e.lazy.s.slice(e.lazy.p);e.b=e.lazy.rawB??rt(s)}},Rt={...Ko,seek:Xo,read:["size=-1 /",function*([e,t],s){He(e),e.r||Ht("read"),yield*rr(e,s);let r=e.b.slice(e.p,t===null||t<0?void 0:e.p+K(t));return e.p+=r.length,new U(r)}],readline:["size=-1 /",function*([e],t){return He(e),yield*rr(e,t),new U(Gr(e))}],readlines:["hint=-1 /",function*([e],t){yield*rr(e,t);let s=[];for(;;){let r=Gr(e);if(!r.length)break;s.push(new U(r))}return $(s)}],__next__:["",function*([e],t){He(e),yield*rr(e,t);let s=Gr(e);return s.length||g("StopIteration"),new U(s)}],write:["b /",([e,t])=>{typeof N(t)=="string"&&g("TypeError","a bytes-like object is required, not 'str'");let s=or(t);return e.putB(s),s.length}],writelines:["lines",([e,t],s)=>{for(let r of s.arr(t))e.putB(or(r));return null}],readinto:["b",([e,t])=>{let s=e.b.slice(e.p,e.p+t.b.length);return t.b.set(s),e.p+=s.length,s.length}],truncate:["size=None",([e,t])=>(e.b=e.b.slice(0,t??e.p),e.dirty=!0,e.flush?.(),e.b.length)]};Rt.read1=Rt.read;Rt.peek=["n=0",([e])=>new U(e.b.slice(e.p,e.p+8192))];var Kr={closed:e=>!!e.closed,name:e=>e.name,mode:e=>e.mode,raw:e=>e},Qt=fe("BufferedReader","_io",{m:Rt,get:Kr}),ks=fe("BufferedWriter","_io",{m:Rt,get:Kr}),es=fe("BufferedRandom","_io",{m:Rt,get:Kr}),Zo={...Yo,__init__:["initial_value='' newline=None",([e,t])=>(t&&(e.s=N(t),e.p=0),null)],getvalue:["",([e])=>(He(e),e.s)]};delete Zo.fileno;var ws=fe("StringIO","_io",{m:Zo,get:{closed:e=>!!e.closed},make:["initial_value='' newline='\\n'",([e])=>{let t=_e(ws,{s:e===null?"":N(e),p:0,r:!0,w:!0,enc:"utf-8",errors:"surrogatepass",nl:`
`});return t.put=s=>{He(t),t.s=t.s.slice(0,t.p)+s+t.s.slice(t.p+s.length),t.p+=s.length},t}]}),ar=fe("BytesIO","_io",{free:!0,m:{...Rt,__init__:["initial_bytes=None",([e,t])=>(t!==null&&(e.b=Uint8Array.from(or(t)),e.p=0),null)],getvalue:["",([e])=>(He(e),new U(e.b.slice()))],getbuffer:["",([e])=>new U(e.b)]},get:{closed:e=>!!e.closed},make:["initial_bytes=None",([e])=>{let t=_e(ar,{bytes:!0,b:e===null?new Uint8Array(0):Uint8Array.from(or(e)),p:0,r:!0,w:!0});return t.putB=s=>Jo(t,s),t}]});for(let e of[Mt,Qt,ks,es])e.d.set("__del__",e.d.get("close"));function Ci(e,t,s,{sink:r,text:n=null,tty:o=!1,askLine:i=null,rawB:l=null}){let a=_e(Mt,{name:`<${t}>`,fd:s,enc:"utf-8",errors:t==="stderr"?"backslashreplace":"strict",nl:null,mode:t==="stdin"?"r":"w",s:n??"",p:0,r:t==="stdin",w:t!=="stdin",sink:r,tty:o,lb:o,rawB:l});return a.put=f=>Wo(a,f),a.flush=()=>e.flushOut?.(),i&&(a.askLine=i),a.rep=()=>`<_io.TextIOWrapper name='<${t}>' mode='${a.mode}' encoding='utf-8'>`,a}function Fi(e,t){let[s,r,,n,o,i]=t,l=e.host;if(le(s)){let h={0:"stdin",1:"stdout",2:"stderr"}[s];if(h)return l.sys.d.get(h);ce("EBADF")}let a=s instanceof Pe&&s.cls.name.endsWith("Path")?Zt(s,e):typeof N(s)=="string"?N(s):Zt(s,e);typeof r!="string"&&g("TypeError",`open() argument 'mode' must be str, not ${M(r)}`);let f=new Set(r);([...r].some(h=>!"rwxabt+".includes(h))||f.size!==r.length)&&g("ValueError",`invalid mode: '${r}'`);let c=[..."rwxa"].filter(h=>f.has(h));c.length!==1&&g("ValueError",c.length?"must have exactly one of create/read/write/append mode":"Must have exactly one of create/read/write/append mode and at most one plus");let d=f.has("b");d&&f.has("t")&&g("ValueError","can't have text and binary mode at once"),d&&n!==null&&g("ValueError","binary mode doesn't take an encoding argument"),d&&o!==null&&g("ValueError","binary mode doesn't take an errors argument"),d&&i!==null&&g("ValueError","binary mode doesn't take a newline argument"),a.includes("\0")&&g("ValueError","embedded null byte"),a===""&&ce("ENOENT",""),!d&&n!==null&&rt("",n);let p=c[0],k=f.has("+");l.reap();let v=l.abs(a),b=l.vfs,w=l.who,T=null,S={};if(Et(()=>{if(/^\/dev\/(null|zero|u?random|stdin|stdout|stderr|tty)$/.test(v)){S.dev=v.slice(5);return}try{T=b.get(v,{who:w})}catch(h){if(h.code!=="ENOENT")throw h}if(T?.t==="d")throw new tt("EISDIR",v);if(a.endsWith("/")&&T)throw new tt("ENOTDIR",v);if(p==="r"){if(!T)throw new tt("ENOENT",v);if(!b.can(T,"r",w)||k&&!b.can(T,"w",w))throw new tt("EACCES",v);l.note?.("read",v)}else{if(p==="x"&&T)throw new tt("EEXIST",v);if(T&&!b.can(T,"w",w))throw new tt("EACCES",v);(!T||p==="w")&&(T=b.write(v,"",w))}},a),S.dev&&/std|tty/.test(S.dev))return l.sys.d.get(S.dev==="tty"?"stdin":S.dev);if(S.dev&&/random|zero/.test(S.dev))return _e(Qt,{name:s,mode:r,bytes:!0,b:l.random(4096,S.dev==="zero"),p:0,r:!0,w:!1,fd:3});let _={name:s,mode:r,fd:l.fds=(l.fds??2)+1,path:S.dev?null:v,node:T,host:S.dev?null:l,r:p==="r"||k,w:p!=="r"||k,app:p==="a",p:0},u;if(d){let h=T?ir(T):new Uint8Array(0);u=_e(k?es:p==="r"?Qt:ks,{..._,bytes:!0,b:h,p:p==="a"?h.length:0}),u.putB=E=>S.dev?null:Jo(u,E),u.flush=()=>qi(u),u.rep=()=>`<_io.${u.cls.name} name=${ne(s)}>`}else{if(u=_e(Mt,{..._,enc:n??"utf-8",errors:o??"strict",nl:i,raw:T?.data}),u.s="",Object.defineProperty(u,"s",{value:T&&p!=="w"?p==="a"&&!k?T.bin?"":T.data:null:"",writable:!0}),u.s===null)try{u.s=Bo(u)}catch(h){if(!(h instanceof J))throw h;let E=We(h,[["<frozen codecs>",322,"decode",null]]),P;Object.defineProperty(u,"s",{get(){if(P===void 0)throw E;return P},set(se){P=se}})}p==="a"&&(u.p=u.s.length),u.put=h=>S.dev?null:Wo(u,h),u.flush=()=>S.dev?null:Pi(u),u.rep=()=>`<_io.TextIOWrapper name=${ne(s)} mode='${r}' encoding='${n??"UTF-8"}'>`}return u.w&&l.files.add(u),u}var $e={},Te=(e,t)=>Zt(e,t),Yr=e=>e instanceof U,Ri={d:16384,f:32768,l:40960},Mi=(e,t)=>e.users?.[t]?.uid??(t==="root"?0:65534),ei=(e,t)=>e.users?._groups?.[t]??(t==="root"?0:65534),ti=mt("stat_result","os",["st_mode","st_ino","st_dev","st_nlink","st_uid","st_gid","st_size","st_atime","st_mtime","st_ctime"],{st_atime:e=>z(e.ms/1e3),st_mtime:e=>z(e.ms/1e3),st_ctime:e=>z(e.ms/1e3),st_mtime_ns:e=>BigInt(Math.round(e.ms))*1000000n,st_blocks:e=>Math.ceil(e.a[6]/4096)*8,st_blksize:()=>4096}),fr=(e,t)=>{let s=t.t==="d"?4096:e.vfs.size(t),r=Math.floor(t.m/1e3);return ti([Ri[t.t]|t.mode,t.ino,64769,t.links??(t.t==="d"?2+[...t.c.values()].filter(n=>n.t==="d").length:1),Mi(e,t.u),ei(e,t.g),s,r,r,r],{ms:t.m})},et=(e,t,s=!0)=>(e.reap(),Et(()=>{if(t==="")throw new tt("ENOENT",t);return e.vfs.get(e.abs(t),{who:e.who,follow:s})},t)),nt=(e,t,s=!0)=>(e.reap(),t===""?null:e.vfs.tryGet(e.abs(t),{who:e.who,follow:s})),Qo=e=>{if(!e)return".";let t=e.startsWith("/"),s=e.startsWith("//")&&!e.startsWith("///"),r=[];for(let n of e.split("/"))!n||n==="."||(n!==".."||!t&&!r.length||r.at(-1)===".."?r.push(n):r.length&&r.pop());return(s?"//":t?"/":"")+r.join("/")||"."},ts=e=>{let t=e[0];for(let s of e.slice(1))s.startsWith("/")?t=s:!t||t.endsWith("/")?t+=s:t+="/"+s;return t},Xr=e=>e.slice(e.lastIndexOf("/")+1),Ho=e=>{let t=e.lastIndexOf("/")+1,s=e.slice(0,t);return s&&!/^\/+$/.test(s)?s.replace(/\/+$/,""):s},$i=e=>{let t=e.lastIndexOf("/"),s=e.lastIndexOf(".");if(s<=t)return[e,""];for(let r=t+1;r<s;r++)if(e[r]!==".")return[e.slice(0,s),e.slice(s)];return[e,""]},zi=(e,t)=>{let s=e.abs(t);try{return e.vfs.real(s)}catch{try{return Es(sn(s),e.vfs.real(tn(s)))}catch{return s}}},Re=e=>["path /",([t],s)=>{let r=Yr(t),n=e(Te(t,s),s);return r&&typeof n=="string"?new U(rt(n)):n}];$e["os.path"]=(e,t)=>W("posixpath",{sep:"/",pardir:"..",curdir:".",extsep:".",pathsep:":",devnull:"/dev/null",altsep:null,supports_unicode_filenames:!1,...X({join:["a *p",([s,r])=>ts([s,...r].map(n=>((n===null||typeof N(n)!="string"&&!(n instanceof Pe)&&!Yr(n))&&g("TypeError",n===s?`expected str, bytes or os.PathLike object, not ${M(n)}`:`join() argument must be str, bytes, or os.PathLike object, not '${M(n)}'`),Te(n,e))))],basename:Re(Xr),dirname:Re(Ho),split:Re(s=>F(Ho(s),Xr(s))),splitext:Re(s=>F(...$i(s))),splitdrive:Re(s=>F("",s)),normpath:Re(Qo),abspath:Re(s=>Qo(s.startsWith("/")?s:ts([t.cwd,s]))),realpath:["filename * strict=False",([s])=>zi(t,Te(s,e))],isabs:Re(s=>s.startsWith("/")),normcase:Re(s=>s),exists:Re(s=>!!nt(t,s)),lexists:Re(s=>!!nt(t,s,!1)),isfile:Re(s=>nt(t,s)?.t==="f"),isdir:Re(s=>nt(t,s)?.t==="d"),islink:Re(s=>nt(t,s,!1)?.t==="l"),ismount:Re(s=>t.abs(s)==="/"),getsize:Re(s=>fr(t,lr(t,s,62,"getsize")).a[6]),getmtime:Re(s=>z(lr(t,s,67,"getmtime").m/1e3)),getctime:Re(s=>z(lr(t,s,72,"getctime").m/1e3)),getatime:Re(s=>z(lr(t,s,57,"getatime").m/1e3)),expanduser:Re(s=>s[0]!=="~"?s:s.replace(/^~([^/]*)/,(r,n)=>n?t.users?.[n]?.home??r:t.env.HOME??"/")),expandvars:Re(s=>s.replace(/\$(\w+|\{[^}]*\})/g,(r,n)=>t.env[n.replace(/[{}]/g,"")]??r)),relpath:["path start=None",([s,r])=>{let n=t.abs(Te(s,e)).split("/").filter(Boolean),o=t.abs(r===null?".":Te(r,e)).split("/").filter(Boolean),i=0;for(;i<n.length&&i<o.length&&n[i]===o[i];)i++;return[...o.slice(i).map(()=>".."),...n.slice(i)].join("/")||"."}],commonprefix:["m",([s])=>{let r=e.arr(s).map(o=>Te(o,e));if(!r.length)return"";let n=r[0];for(let o of r)for(;!o.startsWith(n);)n=n.slice(0,-1);return n}],commonpath:["paths",([s])=>{let r=e.arr(s).map(i=>Te(i,e));r.length||g("ValueError","commonpath() arg is an empty sequence"),new Set(r.map(i=>i[0]==="/")).size>1&&g("ValueError","Can't mix absolute and relative paths");let n=r.map(i=>i.split("/").filter(l=>l&&l!==".")),o=0;for(;n.every(i=>i[o]!==void 0&&i[o]===n[0][o]);)o++;return(r[0][0]==="/"?"/":"")+n[0].slice(0,o).join("/")}],samefile:["a b",([s,r])=>et(t,Te(s,e))===et(t,Te(r,e))]})});var lr=(e,t,s,r)=>{try{return et(e,t)}catch(n){throw n instanceof J&&We(n,[["<frozen genericpath>",s,r,null]]),n}};$e.posixpath=$e["os.path"];$e.os=(e,t)=>{let s=t.vfs,r=()=>t.who,n=t.lib("os.path"),o=u=>u===null?".":Te(u,e),i=u=>(h,E)=>(t.reap(),u(h,E)),l=Et,a=fe("_Environ","os",{base:m.dict,m:{__getitem__:["k",([u,h])=>{typeof N(h)!="string"&&g("TypeError",`str expected, not ${M(h)}`);let E=te.prototype.get.call(u,h);if(E===void 0)throw We(new J(pe("KeyError",h)),[["<frozen os>",685,"__getitem__",null]]);return E}],__setitem__:["k v",([u,h,E])=>(typeof N(E)!="string"&&g("TypeError",`str expected, not ${M(E)}`),te.prototype.set.call(u,h,E),t.env[h]=E,null)],__delitem__:["k",([u,h])=>(u.del(h)||g("KeyError",h),delete t.env[h],null)]}}),f=new te;for(let[u,h]of Object.entries(t.env))f.set(u,h);f.cls=a,a.native=!1,f.rep=()=>`environ({${f.items().map(([u,h])=>`${ne(u)}: ${ne(h)}`).join(", ")}})`;let c=fe("DirEntry","posix",{get:{name:u=>u.name,path:u=>u.path},m:{is_file:["* follow_symlinks=True",([u])=>nt(t,u.path)?.t==="f"],is_dir:["* follow_symlinks=True",([u])=>nt(t,u.path)?.t==="d"],is_symlink:["",([u])=>u.node.t==="l"],stat:["* follow_symlinks=True",([u,h])=>fr(t,et(t,u.path,R(h)))],inode:["",([u])=>u.node.ino],__fspath__:["",([u])=>u.path]}}),d=fe("ScandirIterator","posix",{m:{__iter__:["",([u])=>u],__next__:["",([u])=>{let h=u.L.shift();return h||g("StopIteration"),h}],close:["",()=>null],__enter__:["",([u])=>u],__exit__:["*a",()=>null]}}),p=u=>l(()=>s.list(t.abs(u),r()).map(E=>[E,E[1].ino*2654435761%4294967296]).sort((E,P)=>E[1]-P[1]).map(E=>E[0]),u),k=u=>p(u).map(([h,E])=>{let P=_e(c,{name:h,path:u==="."?"./"+h:ts([u,h]),node:E});return P.rep=()=>`<DirEntry ${ne(h)}>`,P}),v=function*(u,h,E,P){let se;try{se=p(u)}catch(re){if(!(re instanceof J))throw re;E!==null&&e.callSync(E,[re.exc]);return}let H=[],ee=[];for(let[re,L]of se)((L.t==="l"?nt(t,ts([u,re])):L)?.t==="d"?H:ee).push(re);let xe=$(H);h&&(yield F(u,xe,$(ee)));for(let re of xe.a.map(String)){let L=ts([u,re]);!P&&nt(t,L,!1)?.t==="l"||(yield*v(L,h,E,P))}h||(yield F(u,xe,$(ee)))},b=(u,h,E)=>{let P=t.abs(u);if(nt(t,u)){if(h&&nt(t,u).t==="d")return null;throw We(new J(w("EEXIST",u)),[["<frozen os>",225,"makedirs",null]])}let se=P.split("/").filter(Boolean),H="";for(let ee of se)H+="/"+ee,s.tryGet(H,{who:r()})||l(()=>s.mkdir(H,r(),{mode:H===P&&E!==511?E&~s.umask:void 0}),u);return null},w=(u,h)=>{try{ce(u,h)}catch(E){return E.exc}return null},T=mt("uname_result","posix",["sysname","nodename","release","version","machine"]),S=mt("terminal_size","os",["columns","lines"]),_=W("os",{name:"posix",sep:"/",altsep:null,extsep:".",pathsep:":",linesep:`
`,curdir:".",pardir:"..",devnull:"/dev/null",defpath:"/bin:/usr/bin",path:n,environ:f,error:m.OSError,F_OK:0,R_OK:4,W_OK:2,X_OK:1,O_RDONLY:0,O_WRONLY:1,O_RDWR:2,O_CREAT:64,O_EXCL:128,O_TRUNC:512,O_APPEND:1024,SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DirEntry:c,PathLike:fe("PathLike","os",{}),stat_result:ti([0,0,0,0,0,0,0,0,0,0]).cls,...X({getcwd:["",()=>t.cwd],chdir:["path /",([u])=>{let h=o(u),E=et(t,h);return E.t!=="d"&&ce("ENOTDIR",h),l(()=>{if(!s.can(E,"x",r()))throw new tt("EACCES",h)},h),t.cwd=s.real(t.abs(h)),null}],listdir:["path=None",i(([u])=>$(p(o(u)).map(h=>h[0])))],scandir:["path=None",i(([u])=>_e(d,{L:k(o(u))}))],walk:["top topdown=True onerror=None followlinks=False",i(([u,h,E,P])=>{let se=v(o(u),R(h),E,R(P));return new ke(()=>{let H=se.next();return H.done?C:H.value},"generator")})],mkdir:["path mode=511 *",i(([u,h])=>{let E=o(u);return l(()=>s.mkdir(t.abs(E),r(),{mode:h===511?void 0:h&~s.umask}),E),null})],makedirs:["name mode=511 exist_ok=False",i(([u,h,E])=>b(o(u),R(E),h))],remove:["path *",i(([u])=>{let h=o(u);return l(()=>s.remove(t.abs(h),r()),h),null})],rmdir:["path *",i(([u])=>{let h=o(u);return l(()=>s.rmdir(t.abs(h),r()),h),null})],removedirs:["name",i(([u])=>{let h=o(u);return l(()=>s.rmdir(t.abs(h),r()),h),null})],rename:["src dst *",i(([u,h])=>{let E=o(u),P=o(h);return l(()=>{let se=s.get(t.abs(E),{who:r(),follow:!1}),H=s.tryGet(t.abs(P));if(H&&H.t==="d"&&se.t!=="d")throw new tt("EISDIR",P);if(H&&H.t==="d"&&H.c.size)throw new tt("ENOTEMPTY",P);s.move(t.abs(E),t.abs(P),r())},E,P),t.note?.("wrote",t.abs(P)),null})],stat:["path * dir_fd=None follow_symlinks=True",([u,,h])=>fr(t,et(t,o(u),R(h)))],lstat:["path *",([u])=>fr(t,et(t,o(u),!1))],access:["path mode *",([u,h])=>{let E=nt(t,o(u));return E?[[4,"r"],[2,"w"],[1,"x"]].every(([P,se])=>!(h&P)||s.can(E,se,r())):!1}],chmod:["path mode *",([u,h])=>{let E=o(u);return et(t,E),l(()=>s.chmod(t.abs(E),Number(N(h))&4095,r()),E),null}],chown:["path uid gid *",([u,h,E])=>{let P=o(u);et(t,P);let se=Object.keys(t.users??{}).find(ee=>t.users[ee].uid===h),H=Object.keys(t.users?._groups??{}).find(ee=>t.users._groups[ee]===E);return l(()=>s.chown(t.abs(P),se,H,r()),P),null}],symlink:["src dst target_is_directory=False *",([u,h])=>(l(()=>s.link(o(u),t.abs(o(h)),r()),o(u),o(h)),null)],link:["src dst *",([u,h])=>(l(()=>s.link(t.abs(o(u)),t.abs(o(h)),r(),{hard:!0}),o(u),o(h)),null)],readlink:["path *",([u])=>{let h=et(t,o(u),!1);return h.t!=="l"&&ce("EINVAL",o(u)),h.target}],utime:["path times=None *",([u,h])=>{let E=et(t,o(u));return E.m=h===null?s.now():Number(h.a[1].v??h.a[1])*1e3,null}],truncate:["path length",([u,h])=>{let E=et(t,o(u));return E.data=E.data.slice(0,h),null}],umask:["mask",([u])=>{let h=s.umask;return s.umask=u,h}],getpid:["",()=>t.pid],getppid:["",()=>2114],getuid:["",()=>r().uid??0],geteuid:["",()=>r().uid??0],getgid:["",()=>r().gid??r().uid??0],getegid:["",()=>r().gid??0],getgroups:["",()=>$((r().groups??[]).map(u=>ei(t,u)))],getlogin:["",()=>t.env.LOGNAME??r().name],cpu_count:["",()=>4],getloadavg:["",()=>F(z(.18),z(.21),z(.16))],urandom:["size /",([u])=>new U(t.random(Number(u)))],getrandom:["size flags=0",([u])=>new U(t.random(Number(u)))],getenv:["key default=None",([u,h])=>f.get(u)??h],putenv:["k v",([u,h])=>(t.env[u]=h,null)],unsetenv:["k",([u])=>(delete t.env[u],null)],uname:["",()=>T(["Linux",t.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],get_terminal_size:["fd=1",()=>(t.tty||ce("ENOTTY"),S([t.cols,24]))],strerror:["code",([u])=>({1:"Operation not permitted",2:"No such file or directory",13:"Permission denied",17:"File exists",111:"Connection refused"})[u]??`Unknown error ${u}`],isatty:["fd",()=>t.tty],fspath:["path",([u])=>Yr(u)?u:Te(u,e)],fsencode:["p",([u])=>new U(rt(Te(u,e)))],fsdecode:["p",([u])=>Te(u,e)],_exit:["status",([u])=>{throw t.atexit=[],new J(pe("SystemExit",u))}],kill:["pid sig /",([u,h])=>{let E=t.procs?.get?.(u);return E||ce("ESRCH"),Number(N(h))===0||(E.user!==r().name&&r().name!=="root"&&ce("EPERM"),E.kill?E.kill():t.procs.drop(u),t.note?.("killed",u)),null}],fork:["",()=>g("OSError","fork() is not part of this simulation")],getpgid:["pid",([u])=>u],abort:["",()=>g("SystemExit",134)],fsync:["fd",()=>null],close:["fd",()=>null],get_exec_path:["",()=>$((t.env.PATH??"").split(":"))],system:["command",function*([u]){return t.show(!0),(yield new Oe({promise:t.spawn(u,{shell:!0,live:!0})})).code<<8}],popen:["cmd mode=r",function*([u]){let h=yield new Oe({promise:t.spawn(u,{shell:!0})});return t.errOut(h.err),yield*e.callG(ws,[h.out])}]})});return _.d.set("unlink",_.d.get("remove")),_.d.set("replace",_.d.get("rename")),_};$e.posix=(e,t)=>t.lib("os");$e.stat=()=>{let e={S_ISUID:2048,S_ISGID:1024,S_ISVTX:512,S_IRWXU:448,S_IRUSR:256,S_IWUSR:128,S_IXUSR:64,S_IRWXG:56,S_IRGRP:32,S_IWGRP:16,S_IXGRP:8,S_IRWXO:7,S_IROTH:4,S_IWOTH:2,S_IXOTH:1,S_IFDIR:16384,S_IFREG:32768,S_IFLNK:40960,ST_MODE:0,ST_SIZE:6,ST_MTIME:8},t=s=>["mode",([r])=>(r&61440)===s];return W("stat",{...e,...X({S_ISDIR:t(16384),S_ISREG:t(32768),S_ISLNK:t(40960),S_IMODE:["mode",([s])=>s&4095],S_IFMT:["mode",([s])=>s&61440],filemode:["mode",([s])=>{let r=(n,o,i,l,a)=>(s&n?"r":"-")+(s&o?"w":"-")+(s&l?s&i?a:a.toUpperCase():s&i?"x":"-");return({16384:"d",40960:"l",32768:"-"}[s&61440]??"?")+r(256,128,64,2048,"s")+r(32,16,8,1024,"s")+r(4,2,1,512,"t")}]})})};var xs=e=>{let t="";for(let s=0;s<e.length;s++){let r=e[s];if(r==="*")t+="[\\s\\S]*";else if(r==="?")t+="[\\s\\S]";else if(r==="["){let n=s+1;for(e[n]==="!"&&n++,e[n]==="]"&&n++;n<e.length&&e[n]!=="]";)n++;if(n>=e.length)t+="\\[";else{let o=e.slice(s+1,n).replace(/\\/g,"\\\\");o[0]==="!"?o="^"+o.slice(1):o[0]==="^"&&(o="\\"+o),t+=`[${o}]`,s=n}}else t+=r.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}return new RegExp(`^${t}$`,"u")};$e.fnmatch=e=>W("fnmatch",X({fnmatch:["name pat",([t,s])=>xs(s).test(t)],fnmatchcase:["name pat",([t,s])=>xs(s).test(t)],filter:["names pat",([t,s])=>{let r=xs(s);return $(e.arr(t).filter(n=>r.test(n)))}],translate:["pat",([t])=>`(?s:${xs(t).source.slice(1,-1).replace(/\[\\s\\S\]\*/g,".*").replace(/\[\\s\\S\]/g,".")})\\Z`]}));function Ui(e,t,s,r=null,n=!1){let o=e.vfs,i=e.who,l=t.startsWith("/"),a=t.split("/").filter((b,w)=>b!==""||w===0&&l);l&&a.shift();let f=t.endsWith("/")&&t!=="/",c=b=>b.startsWith("/")?b:Es(b===""?".":b,r??e.cwd),d=b=>o.tryGet(c(b),{who:i}),p=b=>{try{return o.list(c(b),i)}catch{return[]}},k=[l?"/":""],v=(b,w)=>b===""||b.endsWith("/")?b+w:b+"/"+w;return a.forEach((b,w)=>{let T=w===a.length-1,S=[];for(let _ of k){if(b==="**"&&s){let h=(E,P)=>{S.push(E);for(let[se,H]of p(E)){if(se[0]==="."&&!n)continue;let ee=v(E,se);H.t==="d"?h(ee,P+1):T&&S.push(ee)}};h(_,0);continue}if(!/[*?[]/.test(b)){let h=v(_,b);d(h)&&S.push(h);continue}let u=xs(b);for(let[h,E]of p(_))u.test(h)&&(h[0]!=="."||b[0]==="."||n)&&(T||(E.t==="l"?d(v(_,h))?.t:E.t)==="d")&&S.push(v(_,h))}k=S}),k=[...new Set(k)].filter(b=>b!==""),f?k.filter(b=>d(b)?.t==="d").map(b=>b+"/"):k}$e.glob=(e,t)=>{let s=([n,o,i,l])=>(t.reap(),Ui(t,Te(n,e),R(i),o===null?null:t.abs(Te(o,e)),R(l))),r="pathname * root_dir=None recursive=False include_hidden=False";return W("glob",X({glob:[r,n=>$(s(n))],iglob:[r,n=>e.iter($(s(n)))],escape:["pathname",([n])=>n.replace(/[*?[]/g,"[$&]")]}))};$e.io=e=>W("io",{StringIO:ws,BytesIO:ar,TextIOWrapper:Mt,BufferedReader:Qt,BufferedWriter:ks,BufferedRandom:es,UnsupportedOperation:St,open:e.builtins.get("open"),SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DEFAULT_BUFFER_SIZE:8192,TextIOBase:Mt,IOBase:m.object});var Di=mt("struct_passwd","pwd",["pw_name","pw_passwd","pw_uid","pw_gid","pw_gecos","pw_dir","pw_shell"]),si=(e,t)=>{try{return e.vfs.read(t).split(`
`).filter(Boolean).map(s=>s.split(":"))}catch{return[]}};$e.pwd=(e,t)=>{let s=()=>si(t,"/etc/passwd").map(r=>Di([r[0],r[1],+r[2],+r[3],r[4],r[5],r[6]]));return W("pwd",X({getpwall:["",()=>$(s())],getpwnam:["name",([r])=>s().find(n=>n.a[0]===r)??g("KeyError",`getpwnam(): name not found: ${ne(r)}`)],getpwuid:["uid",([r])=>s().find(n=>n.a[2]===r)??g("KeyError",`getpwuid(): uid not found: ${r}`)]}))};var Vi=mt("struct_group","grp",["gr_name","gr_passwd","gr_gid","gr_mem"]);$e.grp=(e,t)=>{let s=()=>si(t,"/etc/group").map(r=>Vi([r[0],r[1],+r[2],$((r[3]??"").split(",").filter(Boolean))]));return W("grp",X({getgrall:["",()=>$(s())],getgrnam:["name",([r])=>s().find(n=>n.a[0]===r)??g("KeyError",`getgrnam(): name not found: ${ne(r)}`)],getgrgid:["id",([r])=>s().find(n=>n.a[2]===r)??g("KeyError",`getgrgid(): gid not found: ${r}`)]}))};$e.getpass=(e,t)=>W("getpass",{GetPassWarning:Be("GetPassWarning","getpass",m.UserWarning),...X({getuser:["",()=>t.env.LOGNAME??t.env.USER??t.who.name],getpass:["prompt='Password: ' stream=None",function*([s]){if(!t.ask){let n=t.sys.d.get("stdin");return t.errOut(s),String(yield*e.callG(e.getattr(n,"readline"),[])).replace(/\n$/,"")}t.show(!0);let r=yield new Oe({promise:t.ask(s,{secret:!0})});return r===null&&g("EOFError"),r}]})});$e.platform=(e,t)=>{let s=mt("uname_result","platform",["system","node","release","version","machine"]);return W("platform",X({system:["",()=>"Linux"],node:["",()=>t.host??"files01"],release:["",()=>"6.8.0-49-generic"],version:["",()=>"#49-Ubuntu SMP PREEMPT_DYNAMIC"],machine:["",()=>"x86_64"],processor:["",()=>"x86_64"],architecture:["",()=>F("64bit","ELF")],platform:["aliased=False terse=False",()=>"Linux-6.8.0-49-generic-x86_64-with-glibc2.39"],python_version:["",()=>"3.12.3"],python_implementation:["",()=>"CPython"],uname:["",()=>s(["Linux",t.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],freedesktop_os_release:["",()=>fs({NAME:"Ubuntu",VERSION_ID:"24.04",ID:"ubuntu",PRETTY_NAME:"Ubuntu 24.04.1 LTS"})]}))};$e.signal=(e,t)=>W("signal",{...{SIGHUP:1,SIGINT:2,SIGQUIT:3,SIGKILL:9,SIGUSR1:10,SIGUSR2:12,SIGPIPE:13,SIGALRM:14,SIGTERM:15,SIGCHLD:17,SIGCONT:18,SIGSTOP:19},SIG_DFL:0,SIG_IGN:1,...X({signal:["signalnum handler",([r,n])=>((t.sig??={})[r]=n,0)],getsignal:["n",([r])=>t.sig?.[r]??0],alarm:["s",()=>0],pause:["",function*(){return yield new Oe({until:t.now()+1e9}),null}]})});$e._subprocess=(e,t)=>W("_subprocess",X({run:["args shell stdin cwd env",function*([s,r,n,o,i]){t.show(!0);let l=typeof N(s)=="string"?null:e.arr(s).map(d=>Te(d,e)),a={};if(i!==null)for(let[d,p]of i.items())a[d]=p;let f=n===null?null:gt(n.b,"utf-8","replace"),c=yield new Oe({promise:t.spawn(R(r)?N(s)??l[0]:l??[N(s)],{shell:R(r),stdin:f,cwd:o===null?null:t.abs(Te(o,e)),env:i===null?null:a})});return c.missing?F(null,c.missing,null):F(c.code,new U(rt(c.out)),new U(rt(c.err)))}]}));$e.shlex_quote=null;delete $e.shlex_quote;$e.readline=(e,t)=>W("readline",X({parse_and_bind:["s",()=>null],set_completer:["f=None",()=>null],add_history:["s",()=>null],get_history_length:["",()=>0],read_history_file:["f=None",()=>null],write_history_file:["f=None",()=>null],set_history_length:["n",()=>null]}));$e._shutil=(e,t)=>W("_shutil",X({copyfile:["a b keep",([s,r,n])=>{let o=Te(s,e),i=Te(r,e);t.reap();let l=et(t,o);if(l.t==="d"&&ce("EISDIR",o),nt(t,i)?.t==="d"&&(n===0&&ce("EISDIR",i),i=ts([i,Xr(o)])),Et(()=>{if(!t.vfs.can(l,"r",t.who))throw new tt("EACCES",o)},o),Et(()=>t.vfs.copy(t.abs(o),t.abs(i),t.who,n===2),i),n>=1){let a=t.vfs.get(t.abs(i));(a.u===t.who.name||t.who.name==="root")&&(a.mode=l.mode),n===2&&(a.m=l.m)}return t.note?.("wrote",t.abs(i)),i}],rmtree:["p",([s])=>{let r=Te(s,e),n=et(t,r,!1);return n.t==="l"&&g("OSError","Cannot call rmtree on a symbolic link"),n.t!=="d"&&ce("ENOTDIR",r),Et(()=>t.vfs.remove(t.abs(r),t.who,{recursive:!0}),r),null}],tree:["a b",([s,r])=>{let n=Te(s,e),o=Te(r,e);return et(t,n),nt(t,o)&&ce("EEXIST",o),Et(()=>t.vfs.copy(t.abs(n),t.abs(o),t.who,!0),o),o}],usage:["p",()=>F(31526391808,12884901888,18641489920)]}));var ri=$e;var Zr={},At=(e,t)=>{let s=new Uint8Array(e.length+t.length);return s.set(e),s.set(t,e.length),s},dr=e=>new TextEncoder().encode(e),Jr=Be("gaierror","socket",m.OSError),ni=e=>{let t=m.OSError.alloc(Jr,/\.(lab|local)$/.test(e)||!e.includes(".")?[-2,"Name or service not known"]:[-3,"Temporary failure in name resolution"]);throw new J(t)},Ns=e=>e===null?null:ot(N(e))*1e3;Zr.socket=(e,t)=>{let s=t.lan,r={AF_INET:["AddressFamily",2],AF_INET6:["AddressFamily",10],AF_UNIX:["AddressFamily",1],SOCK_STREAM:["SocketKind",1],SOCK_DGRAM:["SocketKind",2],SOCK_RAW:["SocketKind",3]},n={};for(let[_,[u,h]]of Object.entries(r)){let E=new Pe(new(Object.getPrototypeOf(m.int)).constructor(u,[m.int],{mod:"socket"}));E.v=h,E.rep=()=>`<${u}.${_}: ${h}>`,n[_]=E}let o=(_,u)=>{_ instanceof ie||g("TypeError",`${u}(): AF_INET address must be tuple, not ${M(_)}`),_.a.length!==2&&g("TypeError",`${u}(): AF_INET address must be a pair (host, port)`);let[h,E]=_.a.map(N);return typeof h!="string"&&g("TypeError",`${u}: str, bytes or bytearray expected, not ${M(h)}`),le(E)||g("TypeError",`'${M(E)}' object cannot be interpreted as an integer`),(E<0||E>65535)&&g("OverflowError",`${u}(): port must be 0-65535.`),[h,Number(E)]},i=_=>s?.resolve(_)??ni(_),l=null,a=t.listeners??=new Map,f=function*(_,u){_.closed&&ce("EBADF");let[h,E]=o(u,"connect"),P=a.get(E);if(P&&/^(localhost|127\.|10\.20\.4\.17|files01)/.test(h)){let re=T(n.AF_INET,n.SOCK_STREAM);return re.peerS=_,_.peerS=re,re.on=_.on=!0,_.laddr=["127.0.0.1",s.eph++],_.raddr=["127.0.0.1",E],re.laddr=_.raddr,re.raddr=_.laddr,P.wait.push(re),0}let se=i(h),H=s.knock(se,E);_.peer=[se,E],_.raddr=[se,E],_.laddr=[/^127/.test(se)?"127.0.0.1":"10.20.4.17",s.eph++];let ee=function*(re){yield new Oe({until:t.now()+re})};if(H==="drop")return yield*ee(_.t??13e4),_.t===null?110:-1;if(H==="noroute")return _.t!==null&&_.t<3e3?(yield*ee(_.t),-1):(yield*ee(3060),113);if(yield*ee(H==="open"?6:2),H==="closed")return 111;_.on=!0;let xe=s.service(se,E);return _.srv=xe,_.in=xe.banner?Ae(xe.banner):new Uint8Array(0),0},c=(_,u)=>{let h;try{_===-1&&g("TimeoutError","timed out"),ce({110:"ETIMEDOUT",111:"ECONNREFUSED",113:"EHOSTUNREACH"}[_])}catch(E){h=E}throw u&&We(h,[["socket.py",852,"create_connection","raise exceptions[0]"],["socket.py",837,"create_connection","sock.connect(sa)"]]),h},d=_=>{let u=_.srv;if(u.echo){_.in=At(_.in,_.out),_.out=new Uint8Array(0);return}if(u.ftp){let I=he(_.out),Y;for(;(Y=I.indexOf(`
`))>=0;){let oe=I.slice(0,Y).trim();I=I.slice(Y+1);let y=oe.split(" ")[0].toUpperCase();_.in=At(_.in,dr({USER:`331 Please specify the password.\r
`,PASS:`530 Login incorrect.\r
`,QUIT:`221 Goodbye.\r
`,SYST:`215 UNIX Type: L8\r
`}[y]??`530 Please login with USER and PASS.\r
`)),y==="QUIT"&&(_.eof=!0)}_.out=Ae(I);return}if(!u.http){u.banner&&_.out.length>4&&(_.in=At(_.in,dr(`Invalid SSH identification string.\r
`)),_.eof=!0,_.out=new Uint8Array(0));return}let h=he(_.out),E=h.indexOf(`\r
\r
`);if(E<0)return;let[P,...se]=h.slice(0,E).split(`\r
`),H=se.map(I=>{let Y=I.indexOf(":");return[I.slice(0,Y).trim(),I.slice(Y+1).trim()]}),ee=+(H.find(([I])=>I.toLowerCase()==="content-length")?.[1]??0);if(h.length<E+4+ee)return;let xe=/^([A-Z]+) (\S+) HTTP\/1\.[01]$/.exec(P);_.out=_.out.slice(E+4+ee);let re=xe&&s.answer(..._.peer,{method:xe[1],path:xe[2].replace(/^http:\/\/[^/]+/,"")||"/",headers:H,body:h.slice(E+4,E+4+ee)});xe&&/1\.1$/.test(P)&&!H.some(([I])=>I.toLowerCase()==="host")&&(re=null),re??={status:400,reason:"Bad Request",headers:[["Server","nginx/1.24.0 (Ubuntu)"],["Connection","close"]],body:`<html>\r
<head><title>400 Bad Request</title></head>\r
</html>\r
`};let L=!xe||/1\.0$/.test(P)||H.some(([I,Y])=>I.toLowerCase()==="connection"&&Y==="close"),G=dr(`HTTP/1.1 ${re.status} ${re.reason}\r
${re.headers.map(([I,Y])=>`${I}: ${I==="Connection"&&L?"close":Y}\r
`).join("")}\r
${re.body}`);if(re.delay){_.late={at:t.now()+re.delay,raw:G,close:L};return}_.in=At(_.in,G),L&&(_.eof=!0)},p=function*(_,u){if(_.closed&&ce("EBADF"),_.peerS?(yield new Oe({ready:()=>_.in.length>0||_.eof,until:_.t===null?void 0:t.now()+_.t,val:!1}))===!1&&g("TimeoutError","timed out"):_.on||ce("ENOTCONN"),!_.in.length&&_.late){let E=_.late;_.t!==null&&t.now()+_.t<E.at&&(yield new Oe({until:t.now()+_.t}),g("TimeoutError","timed out")),yield new Oe({until:E.at}),_.in=At(_.in,E.raw),_.eof=E.close,_.late=null}if(!_.in.length){if(_.eof||_.srv?.shut)return new Uint8Array(0);yield new Oe({until:t.now()+(_.t??1e8)}),g("TimeoutError","timed out")}let h=_.in.slice(0,u);return _.in=_.in.slice(h.length),h},k=_=>(_ instanceof U||_ instanceof ge||g("TypeError",`a bytes-like object is required, not '${M(_)}'`),_.b),v=(_,u)=>{if(_.closed&&ce("EBADF"),_.peerS){_.peerS.in=At(_.peerS.in,u);return}_.on||ce("EPIPE"),_.out=At(_.out,u),d(_)},b=fe("socket","socket",{free:!0,make:["family=2 type=1 proto=0 fileno=None",([_,u])=>T(_,u)],m:{connect:["address",function*([_,u]){let h=yield*f(_,u);return h&&c(h),null}],connect_ex:["address",function*([_,u]){let h=yield*f(_,u);return h===-1?11:h}],settimeout:["value",([_,u])=>{let h=Ns(u);return h!==null&&h<0&&g("ValueError","Timeout value out of range"),_.t=h,null}],gettimeout:["",([_])=>_.t===null?null:new m.float.pyf(_.t/1e3)],setblocking:["f",([_,u])=>(_.t=R(u)?null:0,null)],setsockopt:["a b c=None",()=>null],getsockopt:["a b",()=>0],send:["data flags=0",([_,u])=>(v(_,k(u)),u.b.length)],sendall:["data flags=0",([_,u])=>(v(_,k(u)),null)],sendto:["data a b=None",([_,u,h])=>(o(h,"sendto"),k(u).length)],recv:["bufsize flags=0",function*([_,u]){return new U(yield*p(_,Number(u)))}],recvfrom:["bufsize flags=0",function*([_,u]){return F(new U(yield*p(_,Number(u))),F(..._.raddr??["0.0.0.0",0]))}],close:["",([_])=>(w(_),null)],shutdown:["how",([_])=>(_.on||ce("ENOTCONN"),_.peerS&&(_.peerS.eof=!0),null)],fileno:["",([_])=>_.closed?-1:3],getpeername:["",([_])=>_.on?F(..._.raddr):ce("ENOTCONN")],getsockname:["",([_])=>F(..._.laddr??["0.0.0.0",0])],__enter__:["",([_])=>_],__exit__:["*a",([_])=>(w(_),null)],bind:["address",([_,u])=>{let[h,E]=o(u,"bind");return E<1024&&E&&t.who.name!=="root"&&ce("EACCES"),(a.has(E)||(t.lan.m?.net?.listen??[]).some(P=>P.port===E))&&ce("EADDRINUSE"),_.laddr=[h||"0.0.0.0",E||s.eph++],null}],listen:["backlog=0",([_])=>(_.wait=[],a.set(_.laddr[1],_),null)],accept:["",function*([_]){_.wait||ce("EINVAL"),(yield new Oe({ready:()=>_.wait.length>0||_.closed,until:_.t===null?void 0:t.now()+_.t,val:!1}))===!1&&g("TimeoutError","timed out"),_.closed&&ce("EBADF");let h=_.wait.shift();return F(h,F(...h.raddr))}],makefile:["mode='r' buffering=None **kw",function*([_,u]){let h=e.modules.get("io")??t.lib("io"),E=e.callSync(h.d.get(u.includes("b")?"BytesIO":"StringIO"),[]);E.pull=_;let P=new Uint8Array(0);for(;!(!_.in.length&&!_.eof);){let se=yield*p(_,65536);if(!se.length)break;P=At(P,se)}return u.includes("b")?E.b=P:E.s=new TextDecoder().decode(P),E}]},get:{family:_=>_.f,type:_=>_.k,proto:()=>0,timeout:_=>_.t===null?null:_.t/1e3}}),w=_=>{_.closed||(_.closed=!0,_.wait&&a.delete(_.laddr[1]),_.peerS&&(_.peerS.eof=!0))},T=(_,u)=>{let h=_e(b,{f:_,k:u,t:l,in:new Uint8Array(0),out:new Uint8Array(0),on:!1});return h.rep=()=>`<socket.socket ${h.closed?"[closed] fd=-1":"fd=3"}, family=${_.v??_}, type=${u.v??u}, proto=0${h.laddr?`, laddr=('${h.laddr[0]}', ${h.laddr[1]})`:h.closed?"":", laddr=('0.0.0.0', 0)"}${h.on&&!h.closed?`, raddr=('${h.raddr[0]}', ${h.raddr[1]})`:""}>`,h},S={ftp:21,ssh:22,telnet:23,smtp:25,domain:53,http:80,pop3:110,ntp:123,imap2:143,snmp:161,ldap:389,https:443,"microsoft-ds":445,submission:587,ldaps:636,rsync:873,imaps:993,"ms-sql-s":1433,mysql:3306,"ms-wbt-server":3389,postgresql:5432,"http-alt":8080,redis:6379};return W("socket",{...n,socket:b,error:m.OSError,timeout:m.TimeoutError,gaierror:Jr,herror:Be("herror","socket",m.OSError),SOL_SOCKET:1,SO_REUSEADDR:2,SO_KEEPALIVE:9,SHUT_RD:0,SHUT_WR:1,SHUT_RDWR:2,IPPROTO_TCP:6,INADDR_ANY:0,SOMAXCONN:4096,has_ipv6:!0,AI_PASSIVE:1,...X({create_connection:["address timeout=-1 source_address=None *",function*([_,u]){let h=T(n.AF_INET,n.SOCK_STREAM);u!==-1&&(h.t=Ns(u));let E;try{E=yield*f(h,_)}catch(P){throw P instanceof J&&P.exc.cls===Jr&&We(P,[["socket.py",828,"create_connection","for res in getaddrinfo(host, port, 0, SOCK_STREAM):","getaddrinfo(host, port, 0, SOCK_STREAM)"],["socket.py",963,"getaddrinfo","for res in _socket.getaddrinfo(host, port, family, type, proto, flags):","_socket.getaddrinfo(host, port, family, type, proto, flags)"]]),P}return E&&c(E,!0),h}],gethostbyname:["hostname",([_])=>i(_)],gethostbyaddr:["ip",([_])=>{let u=s.name(i(_));if(!u)throw new J(m.OSError.alloc(e.modules.get("socket").d.get("herror"),[1,"Unknown host"]));return F(u+".harbourline.lab",$([u]),$([_]))}],getaddrinfo:["host port family=0 type=0 proto=0 flags=0",([_,u])=>{let h=i(_);return $([F(n.AF_INET,n.SOCK_STREAM,6,"",F(h,u===null?0:Number(u)))])}],gethostname:["",()=>t.host??"files01"],getfqdn:["name=''",([_])=>_?s.name(_)?s.name(_)+".harbourline.lab":_:(t.host??"files01")+".harbourline.lab"],getservbyport:["port protocolname=None",([_])=>{let u=Object.keys(S).find(h=>S[h]===_);return u||g("OSError","port/proto not found"),u}],getservbyname:["servicename protocolname=None",([_])=>S[_]??g("OSError","service/proto not found")],setdefaulttimeout:["t",([_])=>(l=Ns(_),null)],getdefaulttimeout:["",()=>l===null?null:l/1e3],inet_aton:["s",([_])=>{let u=/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(_);return(!u||u.slice(1).some(h=>+h>255))&&g("OSError","illegal IP address string passed to inet_aton"),new U(Uint8Array.from(u.slice(1),Number))}],inet_ntoa:["b",([_])=>(_.b.length!==4&&g("OSError","packed IP wrong length"),[..._.b].join("."))],htons:["n",([_])=>(_&255)<<8|_>>8],ntohs:["n",([_])=>(_&255)<<8|_>>8],socketpair:["",()=>{let _=T(n.AF_UNIX,n.SOCK_STREAM),u=T(n.AF_UNIX,n.SOCK_STREAM);return _.peerS=u,u.peerS=_,_.on=u.on=!0,F(_,u)}]})})};m.float.pyf=class{constructor(e){return m.float.make.f([e],null,null)}};Zr._http=(e,t)=>W("_http",X({request:["method host port path headers body timeout tls",function*([s,r,n,o,i,l,a,f]){let c=t.lan,d=t.web??c?.m?.web;if(d?.sites.some(S=>S.hosts.includes(String(r).toLowerCase()))){let S=Ns(a),_=i.a.map(re=>re.a.map(String)).filter(([re])=>!/^(accept-encoding|connection|host|content-length)$/i.test(re)),u=l===null?"":he(l.b),h=`${s} ${o} HTTP/1.1\r
Host: ${r}${(R(f)?443:80)===Number(n)?"":":"+n}\r
${_.map(([re,L])=>`${re}: ${L}\r
`).join("")}${u||!["GET","HEAD"].includes(s)?`Content-Length: ${u.length}\r
`:""}Connection: close\r
\r
${u}`,E=yield new Oe({promise:d.exchange({host:String(r),port:Number(n),tls:R(f),raw:h,via:"python"})});if(E.error){if(E.error.code==="refused"&&ce("ECONNREFUSED"),E.error.code==="cert"||E.error.code==="tls")return F(R(f)?"notls":"tls","");g("TimeoutError","timed out")}let P=E.replies.at(-1),se=P?(P.delay??2)+(E.rtt??10):1e9,H=S!==null&&S<se,ee=H?S:Math.min(se,6e5),xe=Math.min(ee,120+ee/40);return t.virtual||(t.shift+=ee-xe),yield new Oe({until:t.now()+(t.virtual?ee:xe)}),(H||!P)&&g("TimeoutError","read timed out"),F(P.status,P.reason,$([...P.headers].map(([re,L])=>F(re,L))),new U(typeof P.body=="string"?Ae(P.body):Uint8Array.from(P.body)))}let p=c?.resolve(r)??ni(r),k=Ns(a),v=c.knock(p,n),b=S=>new Oe({until:t.now()+S});(v==="drop"||v==="noroute"&&k!==null&&k<3e3)&&(yield b(k??13e4),k===null&&ce("ETIMEDOUT"),g("TimeoutError","timed out")),v==="noroute"&&(yield b(3060),ce("EHOSTUNREACH")),yield b(4),v==="closed"&&ce("ECONNREFUSED");let w=c.service(p,n);if(!w.http)return F("bad",w.banner??"");if(!!w.tls!==R(f))return F(R(f)?"notls":"tls","");let T=c.answer(p,n,{method:s,path:o,headers:i.a.map(S=>S.a.map(String)),body:l===null?"":he(l.b)});return T.delay&&(k!==null&&k<T.delay&&(yield b(k),g("TimeoutError","read timed out")),yield b(T.delay)),yield b(8),F(T.status,T.reason,$(T.headers.map(([S,_])=>F(S,_))),new U(dr(T.body)))}]}));var oi=Zr;var Gi={...mo,...zo,...ri,...oi,re:xo};for(let[e,t]of Object.entries({...Uo,...Do}))Gi[e]={py:t};export{rt as a,ce as b,ui as c,qr as d,Cr as e,Ke as f,xt as g,Zs as h,oo as i,_a as j,Vo as k,Ci as l,Fi as m,Li as n,co as o,yi as p,Gi as q};
