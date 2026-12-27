import{b as Qa,c as el}from"./chunk.TNU32F6V.js";import"./chunk.LG4QN52N.js";import"./chunk.DI4IUVID.js";import{a as A,d as dn,l as Xt,q as ws}from"./chunk.G5VLEYWD.js";import"./chunk.CR3K77E5.js";import"./chunk.ZNJAZL4U.js";import"./chunk.RBQ4OPNS.js";import{c as ys}from"./chunk.CMTR2JIU.js";import{b as go}from"./chunk.6UTTXHVY.js";import{c as hn,f as Ya,l as _o,m as Za,n as mo}from"./chunk.BSJCNOG3.js";import"./chunk.TRQ67A2D.js";import{a as jt,g as Ja,h as gt,i as pn,j as Ye}from"./chunk.SKSJMR27.js";import{a as zc}from"./chunk.JYSITELL.js";var xe=t=>typeof t=="bigint"?t:BigInt(t),De=t=>t>=-9007199254740991n&&t<=9007199254740991n?Number(t):t,xo=1<<25,Jr=t=>typeof t=="bigint"?t.toString(16).length*4:t===0?1:Math.floor(Math.log2(Math.abs(t)))+1,On=t=>{let e=xe(t);return e===0n?0:(e<0n?-e:e).toString(2).length},Un=(t,e)=>{if(typeof t=="number"&&typeof e=="number"){let n=t+e;if(Number.isSafeInteger(n))return n}return De(xe(t)+xe(e))},Bn=(t,e)=>{if(typeof t=="number"&&typeof e=="number"){let n=t-e;if(Number.isSafeInteger(n))return n}return De(xe(t)-xe(e))},ks=(t,e)=>{if(typeof t=="number"&&typeof e=="number"){let n=t*e;if(Number.isSafeInteger(n))return n===0?0:n}return Jr(t)+Jr(e)>xo&&w("MemoryError",""),De(xe(t)*xe(e))},vs=(t,e)=>{if(e==0&&w("ZeroDivisionError","integer division or modulo by zero"),typeof t=="number"&&typeof e=="number"){let n=Math.floor(t/e);if(Math.abs(n)<4503599627370496){let s=t-n*e;return s!==0&&s<0!=e<0?n-1:Math.abs(s)>=Math.abs(e)?De(tl(BigInt(t),BigInt(e))):n===0?0:n}}return De(tl(xe(t),xe(e)))},tl=(t,e)=>{let n=t/e;return t%e!==0n&&t<0n!=e<0n?n-1n:n},or=(t,e)=>{if(e==0&&w("ZeroDivisionError","integer modulo by zero"),typeof t=="number"&&typeof e=="number"){let i=t%e;return i!==0&&i<0!=e<0?i+e:i===0?0:i}let n=xe(t),s=xe(e),r=n%s;return De(r!==0n&&r<0n!=s<0n?r+s:r)},bt=t=>{if(typeof t=="number")return t;if(typeof t=="boolean")return+t;if(typeof t=="bigint"){let e=Number(t);return Number.isFinite(e)||w("OverflowError","int too large to convert to float"),e}return t.v},Yr=(t,e,n)=>{if(n!=null){let s=xe(e),r=xe(t),i=xe(n);i===0n&&w("ValueError","pow() 3rd argument cannot be 0");let o=i<0n;if(o&&(i=-i),r=(r%i+i)%i,s<0n){let[a,f,,c]=[r,1n,0n,i,0n],u=1n,d=0n;for(a=r,c=i;c;){let g=a/c;[a,c]=[c,a-g*c],[u,d]=[d,u-g*d]}a!==1n&&w("ValueError","base is not invertible for the given modulus"),r=(u%i+i)%i,s=-s}let l=1n%i;for(;s>0n;)s&1n&&(l=l*r%i),r=r*r%i,s>>=1n;return o&&l&&(l-=i),De(l)}if(e<0)return t==0&&w("ZeroDivisionError","0.0 cannot be raised to a negative power"),new ce(Math.pow(bt(t),bt(e)));if(typeof t=="number"&&typeof e=="number"){let s=Math.pow(t,e);if(Number.isSafeInteger(s))return s===0?0:s}return t==1||t==0?e==0?1:t:t==-1?or(e,2)?-1:1:(Jr(t)*Number(e)>xo&&w("MemoryError",""),De(xe(t)**xe(e)))},sl=(t,e)=>{if(e==0&&w("ZeroDivisionError","division by zero"),typeof t=="number"&&typeof e=="number")return new ce(t/e);let n=xe(t),s=xe(e),r=Number(n),i=Number(s);if(Number.isFinite(r)&&Number.isFinite(i)&&Math.abs(r)<2**900)return new ce(r/i);let o=BigInt(Math.max(0,On(s)-64)),l=BigInt(Math.max(0,On(n)-1e3)),a=o>l?o:l,f=Number(n>>a)/Number(s>>a);return Number.isFinite(f)||w("OverflowError","integer division result too large for a float"),new ce(f)},rl=(t,e)=>(e<0&&w("ValueError","negative shift count"),Jr(t)+Number(e)>xo&&t!=0&&w("MemoryError",""),De(xe(t)<<xe(e))),il=(t,e)=>(e<0&&w("ValueError","negative shift count"),typeof t=="number"&&Math.abs(t)<2147483648&&e<32?t>>Number(e):De(xe(t)>>xe(e))),xs=t=>typeof t=="number"&&t>=-2147483648&&t<=2147483647,ol=(t,e)=>xs(t)&&xs(e)?t&e:De(xe(t)&xe(e)),al=(t,e)=>xs(t)&&xs(e)?t|e:De(xe(t)|xe(e)),ll=(t,e)=>xs(t)&&xs(e)?t^e:De(xe(t)^xe(e)),Zr=(t,e)=>{e===0&&w("ZeroDivisionError","float floor division by zero");let n=ar(t,e),s=(t-n)/e,r=Math.floor(s);return s-r>.5?r+1:s===0?t/e<0||Object.is(t/e,-0)?-0:0:r},ar=(t,e)=>{e===0&&w("ZeroDivisionError","float modulo");let n=t%e;return n!==0?e<0!=n<0&&(n+=e):n=e<0||Object.is(e,-0)?-0:0,n},fl=(t,e)=>{if(t===0&&e<0&&w("ZeroDivisionError","0.0 cannot be raised to a negative power"),t===1)return 1;let n=Math.pow(t,e);return!Number.isFinite(n)&&Number.isFinite(t)&&Number.isFinite(e)&&(Number.isNaN(n)&&w("ValueError","complex numbers are not part of this simulation"),w("OverflowError","(34, 'Numerical result out of range')")),n},Qr=t=>{if(typeof t=="number")return String(t);let e=t.toString();return e.length>4300+(e[0]==="-")&&w("ValueError","Exceeds the limit (4300 digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit"),e},bo=new DataView(new ArrayBuffer(8));function lr(t){bo.setFloat64(0,Math.abs(t));let e=bo.getUint32(0),n=bo.getUint32(4),s=e>>>20&2047,r=BigInt(e&1048575)<<32n|BigInt(n);if(s?r|=1n<<52n:s=1,s-=1075,s>=0)return[r<<BigInt(s),1n];let i=1n<<BigInt(-s);for(;r&&!(r&1n)&&i>1n;)r>>=1n,i>>=1n;return r?[r,i]:[0n,1n]}var ir=(t,e)=>{let n=t/e,s=t%e*2n;return s>e||s===e&&n&1n?n+1n:n};function yo(t,e){let[n,s]=lr(t),r=ir(n*10n**BigInt(e),s).toString().padStart(e+1,"0");return e?r.slice(0,-e)+"."+r.slice(-e):r}function nl(t,e){if(t===0)return["0".repeat(e+1),0];let[n,s]=lr(t),r=Math.floor(Math.log10(Math.abs(t))),i=l=>e-l>=0?ir(n*10n**BigInt(e-l),s):ir(n,s*10n**BigInt(l-e));Number.isFinite(r)||(r=-324);let o=i(r);return o<10n**BigInt(e)&&(r--,o=i(r)),o>=10n**BigInt(e+1)&&(r++,o=i(r)),[o.toString(),r]}var wo=t=>(t<0?"-":"+")+String(Math.abs(t)).padStart(2,"0");function Es(t){if(Number.isNaN(t))return"nan";if(!Number.isFinite(t))return t>0?"inf":"-inf";if(Object.is(t,-0))return"-0.0";let e=Math.abs(t);if(e!==0&&(e>=1e16||e<1e-4)){let[s,r]=t.toExponential().split("e");return s+"e"+wo(+r)}let n=String(t);return n.includes(".")?n:n+".0"}function cl(t,e,n,s){if(Number.isNaN(t))return"nan";if(!Number.isFinite(t))return"inf";let r=Math.abs(t);if(e==="f"||e==="F")return yo(r,n??6)+(s&&n===0?".":"");if(e==="%")return yo(r*100,n??6)+"%";if(e==="e"||e==="E"){let c=n??6,[u,d]=nl(r,c);return u[0]+(c?"."+u.slice(1):s?".":"")+"e"+wo(d)}if(e===""&&n==null)return Es(r);let i=n??6;i===0&&(i=1);let[o,l]=nl(r,i-1),a=e===""?i-1:i,f;return l>=-4&&l<a?(f=l>=0?o.slice(0,l+1).padEnd(l+1,"0")+"."+o.slice(l+1):"0."+"0".repeat(-l-1)+o,s||(f=f.replace(/\.?0*$/,"")),e===""&&!f.includes(".")&&(f+=".0"),f):(f=o[0]+"."+o.slice(1),s||(f=f.replace(/\.?0*$/,"")),f+"e"+wo(l))}function ul(t,e){if(!Number.isFinite(t)||e>308)return t;let n=t<0||Object.is(t,-0),s;if(e>=0)s=Number(yo(t,e));else{let[r,i]=lr(t),o=10n**BigInt(-e);s=Number(ir(r,i*o)*o)}return n?-s:s}function dl(t,e){if(e>=0)return t;let n=10n**BigInt(-e),s=xe(t),r=s<0n,i=ir(r?-s:s,n)*n;return De(r?-i:i)}function Cn(t){Number.isNaN(t)&&w("ValueError","cannot convert float NaN to integer"),Number.isFinite(t)||w("OverflowError","cannot convert float infinity to integer");let e=Math.trunc(t);return e===0?0:Number.isSafeInteger(e)?e:BigInt(e)}function pl(t){Number.isFinite(t)||Cn(t);let e=Math.floor(t),n=t-e;return Cn(n<.5?e:n>.5?e+1:e%2===0?e:e+1)}function ei(t,e){let n=t.trim().replace(/[\u0660-\u0669]/g,a=>a.charCodeAt(0)-1632),s=!1;/^[+-]/.test(n)&&(s=n[0]==="-",n=n.slice(1));let r=/^0([xXoObB])_?/.exec(n),i=r&&{x:16,o:8,b:2}[r[1].toLowerCase()];if(e===0)if(i)e=i,n=n.slice(2).replace(/^_/,"");else{if(/^0[\d_]*[1-9]/.test(n))return;e=10}else i===e&&(n=n.slice(2).replace(/^_/,""));if(!/^[0-9a-zA-Z]+(_[0-9a-zA-Z]+)*$/.test(n))return;n=n.replace(/_/g,"").toLowerCase();let o="0123456789abcdefghijklmnopqrstuvwxyz".slice(0,e);for(let a of n)if(!o.includes(a))return;e===10&&n.length>4300&&w("ValueError",`Exceeds the limit (4300 digits) for integer string conversion: value has ${n.length} digits; use sys.set_int_max_str_digits() to increase the limit`);let l;if(n.length<=10)l=parseInt(n,e);else if(e===10)l=De(BigInt(n));else if(e===16||e===8||e===2)l=De(BigInt({16:"0x",8:"0o",2:"0b"}[e]+n));else{let a=0n,f=BigInt(e);for(let c of n)a=a*f+BigInt(o.indexOf(c));l=De(a)}return s?l===0?0:-l:l}function hl(t){let e=t.trim();if(/^[+-]?(\d+(_\d+)*\.?(\d+(_\d+)*)?|\.\d+(_\d+)*)([eE][+-]?\d+(_\d+)*)?$/.test(e))return Number(e.replace(/_/g,""));let n=/^([+-]?)(inf(?:inity)?|nan)$/i.exec(e);if(n)return n[2][0].toLowerCase()==="n"?NaN:n[1]==="-"?-1/0:1/0}var ti=(t,e)=>(t<0?-xe(t):xe(t)).toString(e);var k={},ye={vm:null,ver:1},_l=2132421696,ml=new WeakMap,ts=t=>{if(t===null)return 10746592;if(typeof t=="boolean")return t?10744832:10744864;if(typeof t=="number")return 10752232+Math.abs(t%1e9)*32;if(typeof t!="object"){let n=7;for(let s of String(t))n=n*31+s.charCodeAt(0)>>>0;return 1397e11+n*16}let e=ml.get(t);return e||(_l+=48,e=1397e11+_l,ml.set(t,e)),e},Qn=t=>"0x"+ts(t).toString(16).padStart(12,"0"),B=class extends Error{constructor(e){super(),this.exc=e}get message(){return kl(this.exc)}set message(e){}},ke=(t,...e)=>new st(typeof t=="string"?k[t]:t,e);function w(t,...e){throw new B(ke(t,...e))}var H=class{constructor(e,n=[],s={}){this.name=e,this.qual=s.qual??e,this.bases=n,this.d=new D,this.cls=s.meta??k.type,this.native=!!s.native,this.mod=s.mod??"builtins",this.alloc="alloc"in s?s.alloc:n[0]?.alloc??null,this.make=s.make??null,this.mro=null,this.cache=new Map,this.ver=0,this.mro=Uc(this),this.final=!!s.final}};function Uc(t){let e=[...t.bases.map(s=>[...s.mro]),[...t.bases]].filter(s=>s.length),n=[t];for(;e.some(s=>s.length);){let s=null;for(let r of e)if(r.length&&!e.some(i=>i.indexOf(r[0])>0)){s=r[0];break}s||w("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${t.bases.map(r=>r.name).join(", ")}`),n.push(s);for(let r of e)r[0]===s&&r.shift()}return n}var ce=class{constructor(e){this.v=e}},G=class{constructor(e){this.a=e}},ue=class{constructor(e){this.a=e}},V=class{constructor(e){this.b=e}},he=class{constructor(e){this.b=e}},ft=class{constructor(e,n,s){this.start=e,this.stop=n,this.step=s,this.n=Math.max(0,Math.ceil((Number(n)-Number(e))/Number(s)))}at(e){return this.start+e*this.step}},wt=class{constructor(e,n,s){this.start=e,this.stop=n,this.step=s}},D=class t{constructor(){this.m=new Map}static of(e){let n=new t;for(let[s,r]of Object.entries(e))n.m.set(s,[s,r]);return n}get(e){let n=this.m.get(typeof e=="number"?e:Pt(e));return n===void 0?void 0:n[1]}set(e,n){let s=Pt(e),r=this.m.get(s);r!==void 0?r[1]=n:this.m.set(s,[e,n])}has(e){return this.m.has(Pt(e))}del(e){return this.m.delete(Pt(e))}get size(){return this.m.size}keys(){let e=[];for(let n of this.m.values())e.push(n[0]);return e}vals(){let e=[];for(let n of this.m.values())e.push(n[1]);return e}items(){return[...this.m.values()]}copy(){let e=new t;for(let[n,s]of this.m)e.m.set(n,[s[0],s[1]]);return e}},le=class t{constructor(e=!1){this.m=new Map,this.fz=e,this.cls=e?k.frozenset:k.set}static from(e,n){let s=new t(n);for(let r of e)s.add(r);return s}add(e){let n=Pt(e);this.m.has(n)||(this.m.set(n,e),this.o=null)}has(e){return this.m.has(Pt(e))}del(e){return this.o=null,this.m.delete(Pt(e))}get size(){return this.m.size}order(){if(this.o)return this.o;let e=[...this.m.values()];if(e.length<2||e.length>5e3)return this.o=e;let s=e.every(a=>typeof a=="number")?a=>a===-1?-2:a%2305843009213694e3:a=>{try{return Ln(a)}catch{return 0}},r=a=>({m:a-1,t:new Array(a),k:0}),i=(a,[f,c])=>{let u=BigInt.asUintN(64,BigInt(c)),d=BigInt(a.m),g=a.t,y=Number(u&d);for(a.k++;;){let _=y+9<=a.m?9:0;for(let p=0;p<=_;p++)if(g[y+p]===void 0){g[y+p]=[f,c];return}u>>=5n,y=Number(BigInt(y)*5n+1n+u&d)}},o=(a,f)=>{let c=8;for(;c<=f;)c*=2;let u=r(c);for(let d of a.t)d!==void 0&&i(u,d);return u},l=r(8);for(let a of e)i(l,[a,s(a)]),l.k*5>=l.m*3&&(l=o(l,l.k>5e4?l.k*2:l.k*4));if(this.lit&&l.m!==7){let a=8;if(l.k*5>=21)for(;a<=l.k*2;)a*=2;a-1!==l.m&&(l=o(l,l.k*2))}return this.o=l.t.filter(a=>a!==void 0).map(a=>a[0])}},_e=class{constructor(e){this.cls=e,this.d=null}},st=class{constructor(e,n){this.cls=e,this.args=n,this.d=null,this.tb=null,this.cause=null,this.ctx=null,this.sup=!1,this.notes=null}},$e=class{constructor(e,n,s,r,i,o){this.code=e,this.g=n,this.defs=s,this.kwd=r,this.ann=i,this.cells=o,this.name=e.name,this.qual=e.qual,this.doc=e.docs,this.d=null}},Ie=class{constructor(e,n,s){this.name=e,this.f=n,this.min=0,this.max=1/0,this.kw=!1,this.gen=n.constructor.name==="GeneratorFunction",this.owner=null,this.doc=null,Object.assign(this,s)}},Ae=class{constructor(e,n){this.self=e,this.f=n}},At=class{constructor(e,n,s,r){this.g=e,this.s=n,this.del=s,this.doc=r??null}},Bt=class{constructor(e){this.f=e}},_n=class{constructor(e){this.f=e}},Ue=class{constructor(e,n=new D){this.name=e,this.d=n,n.set("__name__",e),n.has("__doc__")||n.set("__doc__",null)}},es=class{constructor(e){this.v=e}},Ot=class{constructor(e,n,s){this.f=e,this.name=n,this.qual=s,this.st="new",this.ret=null}},Se=class{constructor(e,n="iterator",s=!1){this.nx=e,this.tn=n,this.gen=s}},mn=class{constructor(e,n){this.c=e,this.o=n}},nt=class{constructor(e,n){this.dict=e,this.k=n}},kt=class{constructor(e,n){this.o=e,this.a=n}},Qt=class{constructor(e){this.L=e}},pr=class{constructor(e){this.r=e}},F=Symbol("done");k.object=Object.assign(new H("object",[],{native:!0}),{alloc:t=>new _e(t)});k.type=new H("type",[k.object],{native:!0});k.object.cls=k.type;k.type.cls=k.type;k.type.alloc=null;var To=(t,e={},n=k.object)=>k[t]=new H(t,[n],{native:!0,alloc:null,...e});for(let t of["int","float","str","bytes","bytearray","list","tuple","dict","set","frozenset","range","slice","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","property","staticmethod","classmethod","module","cell","generator","super","traceback","frame","code","dict_keys","dict_values","dict_items"])To(t);To("bool",{},k.int);k.bool.final=!0;k.wrapper=To("method_descriptor");k.alias=new H("GenericAlias",[k.object],{native:!0,mod:"types"});var Et=(t,e)=>{t.prototype.cls=e};Et(ce,k.float);Et(G,k.tuple);Et(ue,k.list);Et(V,k.bytes);Et(he,k.bytearray);Et(ft,k.range);Et(wt,k.slice);Et(D,k.dict);Et($e,k.function);Et(Ae,k.method);Et(At,k.property);Et(Bt,k.staticmethod);Et(_n,k.classmethod);Et(Ue,k.module);Et(es,k.cell);Et(Ot,k.generator);Et(mn,k.super);Et(kt,k.alias);Et(Qt,k.traceback);Object.defineProperty(Ie.prototype,"cls",{get(){return this.owner&&!this.self&&!this.stat?k.wrapper:k.builtin_function_or_method}});var ko=new Map,So=t=>(ko.has(t)||ko.set(t,new H(t,[k.object],{native:!0,alloc:null})),ko.get(t));Object.defineProperty(Se.prototype,"cls",{get(){return So(this.tn)}});Object.defineProperty(nt.prototype,"cls",{get(){return k["dict_"+this.k]}});var Ts=new pr("Ellipsis"),yt=new pr("NotImplemented");Ts.cls=k.ellipsis;yt.cls=k.NotImplementedType;var xl="BaseException:object Exception:BaseException SystemExit:BaseException KeyboardInterrupt:BaseException GeneratorExit:BaseException StopIteration StopAsyncIteration ArithmeticError ZeroDivisionError:ArithmeticError OverflowError:ArithmeticError FloatingPointError:ArithmeticError AssertionError AttributeError BufferError EOFError ImportError ModuleNotFoundError:ImportError LookupError IndexError:LookupError KeyError:LookupError MemoryError NameError UnboundLocalError:NameError OSError BlockingIOError:OSError ChildProcessError:OSError ConnectionError:OSError BrokenPipeError:ConnectionError ConnectionAbortedError:ConnectionError ConnectionRefusedError:ConnectionError ConnectionResetError:ConnectionError FileExistsError:OSError FileNotFoundError:OSError InterruptedError:OSError IsADirectoryError:OSError NotADirectoryError:OSError PermissionError:OSError ProcessLookupError:OSError TimeoutError:OSError ReferenceError RuntimeError NotImplementedError:RuntimeError RecursionError:RuntimeError SyntaxError IndentationError:SyntaxError TabError:IndentationError SystemError TypeError ValueError UnicodeError:ValueError UnicodeDecodeError:UnicodeError UnicodeEncodeError:UnicodeError Warning UserWarning:Warning DeprecationWarning:Warning RuntimeWarning:Warning SyntaxWarning:Warning FutureWarning:Warning ResourceWarning:Warning EncodingWarning:Warning";for(let t of xl.split(" ")){let[e,n]=t.split(":");k[e]=new H(e,[k[n??"Exception"]],{native:!0,alloc:(s,r)=>new st(s,r)})}var si=xl.split(" ").map(t=>t.split(":")[0]);k.IOError=k.OSError;k.EnvironmentError=k.OSError;var ge=t=>{switch(typeof t){case"string":return k.str;case"number":case"bigint":return k.int;case"boolean":return k.bool;case"object":return t===null?k.NoneType:t.cls;default:return k.object}},Bc=new Set(["deque","defaultdict","OrderedDict","date","datetime","time","timedelta","timezone"]),Gc=t=>t.kit||(t.mod==="datetime"||t.mod==="collections")&&Bc.has(t.name)?`${t.mod}.${t.name}`:t.name,R=t=>Gc(ge(t)),de=t=>typeof t=="number"||typeof t=="bigint"||typeof t=="boolean",vt=t=>de(t)||t instanceof ce,Oe=(t,e)=>t===e||t.mro.includes(e),Gn=(t,e)=>Oe(ge(t),e),ze=(t,e)=>{t.ver!==ye.ver&&(t.cache.clear(),t.ver=ye.ver);let n=t.cache.get(e);if(n!==void 0)return n===F?void 0:n;for(let s of t.mro){let r=s.d.m.get(e);if(r!==void 0)return t.cache.set(e,r[1]),r[1]}t.cache.set(e,F)},X=(t,e)=>{if(t.native)return;let n=ze(t,e);if(n!==void 0){for(let s of t.mro)if(s.d.m.has(e))return s.native?void 0:n}},j=t=>t instanceof _e&&t.v!==void 0?t.v:t,Y=(...t)=>new G(t),Z=t=>new ce(t),se=t=>new ue(t),He=t=>{let e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.slice(n,n+8192));return e},ot=t=>{let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};var vo=t=>typeof t=="string"?`s${t.length}:${t}`:typeof t=="number"||typeof t=="bigint"?"n"+t:t===null?"N":"o"+ts(t),gl=new Map,Vc=0;function Pt(t){switch(typeof t){case"string":return t.charCodeAt(0)===0?"\0s"+t:t;case"number":case"bigint":return t;case"boolean":return t?1:0}if(t===null)return null;let e=t.constructor;if(e===ce){let r=t.v;return Number.isInteger(r)?r===0?0:Number.isSafeInteger(r)?r:BigInt(r):r}if(e===G&&!X(t.cls,"__hash__"))return"\0t"+t.a.map(r=>vo(Pt(r))).join(",");if(e===V)return"\0b"+He(t.b);if(e===le&&t.fz)return"\0f"+[...t.m.keys()].map(vo).sort().join();if(e===ft)return`\0r${t.n&&t.start},${t.n},${t.n>1&&t.step}`;if(e===Ae)return`\0m${vo(Pt(t.f))}${ts(t.self)}`;let n=t.cls,s=ze(n,"__hash__");if((s===null||[ue,D,le,he].includes(e)&&n.native||!X(n,"__hash__")&&(X(n,"__eq__")||[ue,D,le,he].includes(e)))&&w("TypeError",`unhashable type: '${n.name}'`),X(n,"__hash__")){let r=ye.vm.callSync(s,[t]);if(de(r)||w("TypeError","__hash__ method should return an integer"),!X(n,"__eq__"))return t;let i=gl.get(r)??[];for(let[l,a]of i)if(Fe(l,t))return a;let o=`\0u${++Vc}`;return i.push([t,o]),gl.set(r,i),o}return t.v!==void 0&&e===_e?Pt(t.v):t}function Ln(t){let e=j(t);if(de(e)){let o=xe(typeof e=="boolean"?+e:e),l=2305843009213693951n,a=o<0n?-(-o%l):o%l;return a===-1n&&(a=-2n),Number(a)}if(t instanceof ce){if(Number.isInteger(t.v))return Ln(Number.isSafeInteger(t.v)?t.v:BigInt(t.v));if(!Number.isFinite(t.v))return t.v>0?314159:t.v<0?-314159:0}let n=X(ge(t),"__hash__");if(n)return ye.vm.callSync(n,[t]);let s=Pt(t);if(typeof s=="object"&&s!==null)return Math.floor(ts(s)/16);let r=3421674724^ye.vm.seed,i=2654435769;for(let o of String(s))r=Math.imul(r^o.codePointAt(0),16777619),i=Math.imul(i^r,2246822507)+7;return Number(BigInt.asIntN(64,BigInt(r>>>0)<<32n|BigInt(i>>>0))>>3n)}function Fe(t,e){if(t===e)return!(t instanceof ce&&Number.isNaN(t.v));let n=typeof t,s=typeof e;if(n!=="object"&&s!=="object")return n==="string"||s==="string"?!1:t==e;if((t===null||e===null)&&!((t??e)instanceof _e))return!1;if(n==="object"&&t!==null){let r=X(t.cls,"__eq__");if(r){let i=ye.vm.callSync(r,[t,e]);if(i!==yt)return J(i)}}if(s==="object"&&e!==null){let r=X(e.cls,"__eq__");if(r){let i=ye.vm.callSync(r,[e,t]);if(i!==yt)return J(i)}}if(t=j(t),e=j(e),t===null||e===null)return t===e;if(typeof t!="object"&&typeof e!="object")return typeof t=="string"||typeof e=="string"?t===e:t==e;if(t instanceof ce||e instanceof ce){if(!vt(t)||!vt(e))return!1;let r=t instanceof ce?t.v:t,i=e instanceof ce?e.v:e;return typeof r=="bigint"||typeof i=="bigint"?r==i:+r==+i}if(typeof t!="object"||typeof e!="object")return!1;if(t instanceof ue&&e instanceof ue||t instanceof G&&e instanceof G){if(t.a.length!==e.a.length)return!1;ni(1);try{for(let r=0;r<t.a.length;r++)if(t.a[r]!==e.a[r]&&!Fe(t.a[r],e.a[r]))return!1}finally{ni(-1)}return!0}if(t instanceof D&&e instanceof D){if(t.size!==e.size)return!1;ni(1);try{for(let[r,i]of t.m){let o=e.m.get(r);if(!o||!Fe(i[1],o[1]))return!1}}finally{ni(-1)}return!0}if(t instanceof le&&e instanceof le){if(t.size!==e.size)return!1;for(let r of t.m.keys())if(!e.m.has(r))return!1;return!0}if((t instanceof V||t instanceof he)&&(e instanceof V||e instanceof he)){if(t.b.length!==e.b.length)return!1;for(let r=0;r<t.b.length;r++)if(t.b[r]!==e.b[r])return!1;return!0}return t instanceof ft&&e instanceof ft?Pt(t)===Pt(e):t instanceof nt&&e instanceof nt&&t.k!=="values"?t.dict.size===e.dict.size&&Nn(t).every(r=>$o(e,r)):t instanceof nt&&e instanceof le?t.k==="keys"&&t.dict.size===e.size&&Nn(t).every(r=>e.has(r)):e instanceof nt&&t instanceof le?Fe(e,t):t instanceof wt&&e instanceof wt?Fe(t.start,e.start)&&Fe(t.stop,e.stop)&&Fe(t.step,e.step):t instanceof Ae&&e instanceof Ae?t.self===e.self&&t.f===e.f:t instanceof kt&&e instanceof kt?t.o===e.o&&Fe(Y(...t.a),Y(...e.a)):!1}var Eo=0,ni=t=>{Eo+=t,Eo>900&&(Eo=0,w("RecursionError","maximum recursion depth exceeded in comparison"))},Nn=t=>t.k==="keys"?t.dict.keys():t.k==="values"?t.dict.vals():t.dict.items().map(e=>Y(e[0],e[1])),$o=(t,e)=>{if(t.k==="keys")return t.dict.has(e);if(t.k==="items"){if(!(e instanceof G)||e.a.length!==2)return!1;let n=t.dict.get(e.a[0]);return n!==void 0&&Fe(n,e.a[1])}return t.dict.vals().some(n=>Fe(e,n))},No=(t,e)=>{if(t===e)return 0;let n=Math.min(t.length,e.length);for(let s=0;s<n;s++){let r=t.charCodeAt(s),i=e.charCodeAt(s);if(r!==i){let o=r>=55296&&r<57344,l=i>=55296&&i<57344;return o!==l?o?1:-1:r<i?-1:1}}return t.length<e.length?-1:1},bl={"<":"__lt__","<=":"__le__",">":"__gt__",">=":"__ge__"},Wc={"<":">","<=":">=",">":"<",">=":"<="},fr=(t,e)=>t==="<"?e<0:t==="<="?e<=0:t===">"?e>0:e>=0;function Ct(t,e,n){if(typeof e=="number"&&typeof n=="number")return fr(t,e-n);if(typeof e=="string"&&typeof n=="string")return fr(t,No(e,n));let s=ge(e),r=ge(n);if(!s.native||!r.native){let l=X(s,bl[t]),a=X(r,bl[Wc[t]]),f=a&&r!==s&&Oe(r,s);if(f){let c=ye.vm.callSync(a,[n,e]);if(c!==yt)return c}if(l){let c=ye.vm.callSync(l,[e,n]);if(c!==yt)return c}if(a&&!f){let c=ye.vm.callSync(a,[n,e]);if(c!==yt)return c}}let i=j(e),o=j(n);if(vt(i)&&vt(o)){let l=i instanceof ce?i.v:i,a=o instanceof ce?o.v:o;return Number.isNaN(l)||Number.isNaN(a)?!1:t==="<"?l<a:t==="<="?l<=a:t===">"?l>a:l>=a}if(typeof i=="string"&&typeof o=="string")return fr(t,No(i,o));if(i instanceof ue&&o instanceof ue||i instanceof G&&o instanceof G){let l=i.a,a=o.a;for(let f=0;f<Math.min(l.length,a.length);f++)if(!Fe(l[f],a[f]))return Ct(t,l[f],a[f]);return fr(t,l.length-a.length)}if(i instanceof le&&o instanceof le){let l=(a,f)=>{for(let c of a.m.keys())if(!f.m.has(c))return!1;return!0};return t==="<="?l(i,o):t==="<"?i.size<o.size&&l(i,o):(t===">="||o.size<i.size)&&l(o,i)}if(i instanceof nt&&(o instanceof nt||o instanceof le))return Ct(t,le.from(Nn(i)),o instanceof le?o:le.from(Nn(o)));if((i instanceof V||i instanceof he)&&(o instanceof V||o instanceof he))return fr(t,No(He(i.b),He(o.b)));w("TypeError",`'${t}' not supported between instances of '${s.name}' and '${r.name}'`)}function J(t){switch(typeof t){case"boolean":return t;case"number":return t!==0;case"string":return t!=="";case"bigint":return!0}if(t===null)return!1;let e=t.cls;if(!e.native){let n=X(e,"__bool__");if(n){let r=ye.vm.callSync(n,[t]);return typeof r!="boolean"&&w("TypeError",`__bool__ should return bool, returned ${R(r)}`),r}let s=X(e,"__len__");if(s)return J(ye.vm.callSync(s,[t]));if(t.v!==void 0)return J(t.v)}return t instanceof ce?t.v!==0:t instanceof ue||t instanceof G?t.a.length>0:t instanceof D||t instanceof le?t.m.size>0:t instanceof V||t instanceof he?t.b.length>0:t instanceof ft?t.n>0:t instanceof nt?t.dict.size>0:t.len?t.len()>0:!0}var Kc=/[\p{C}\p{Z}]/u,yl={"\n":"\\n","\r":"\\r","	":"\\t","\\":"\\\\"};function en(t,e=!1){let n=t.includes("'")&&!t.includes('"')?'"':"'";if(!e&&/^[ !#-&(-\[\]-~]*$/.test(t))return n+t+n;let s=n;for(let r of t)if(r===n)s+="\\"+r;else if(yl[r])s+=yl[r];else{let i=r.codePointAt(0);i>=32&&i<127||i>126&&!e&&!Kc.test(r)?s+=r:s+=i<256?"\\x"+i.toString(16).padStart(2,"0"):i<65536?"\\u"+i.toString(16).padStart(4,"0"):"\\U"+i.toString(16).padStart(8,"0")}return s+n}function wl(t){let e=!1,n=!1;for(let i of t)i===39&&(e=!0),i===34&&(n=!0);let s=e&&!n?'"':"'",r="b"+s;for(let i of t){let o=String.fromCharCode(i);r+=o===s||o==="\\"?"\\"+o:o===`
`?"\\n":o==="\r"?"\\r":o==="	"?"\\t":i<32||i>126?"\\x"+i.toString(16).padStart(2,"0"):o}return r+s}var cr=new Set,ur=(t,e,n)=>{if(cr.has(t))return e;cr.size>400&&(cr.clear(),w("RecursionError","maximum recursion depth exceeded while getting the repr of an object")),cr.add(t);try{return n()}finally{cr.delete(t)}},dr=t=>t.mod==="builtins"?t.qual:`${t.mod}.${t.qual}`;function W(t){switch(typeof t){case"string":return en(t);case"number":return String(t);case"boolean":return t?"True":"False";case"bigint":return Qr(t);case"undefined":return"<undefined>"}if(t===null)return"None";let e=t.cls;if(!e.native){let s=X(e,"__repr__");if(s){let r=ye.vm.callSync(s,[t]);return typeof j(r)!="string"&&w("TypeError",`__repr__ returned non-string (type ${R(r)})`),j(r)}if(t instanceof _e&&t.v!==void 0)return W(t.v)}if(t.rep)return t.rep();let n=s=>s.map(W).join(", ");if(t instanceof ce)return Es(t.v);if(t instanceof ue)return ur(t,"[...]",()=>`[${n(t.a)}]`);if(t instanceof G)return ur(t,"(...)",()=>t.a.length===1?`(${W(t.a[0])},)`:`(${n(t.a)})`);if(t instanceof D)return ur(t,"{...}",()=>`{${t.items().map(([s,r])=>`${W(s)}: ${W(r)}`).join(", ")}}`);if(t instanceof le)return ur(t,`${e.name}(...)`,()=>{let s=t.size?`{${n(t.order())}}`:"";return t.size&&!t.fz&&e.native?s:`${e.name}(${s})`});if(t instanceof V)return wl(t.b);if(t instanceof he)return`bytearray(${wl(t.b)})`;if(t instanceof ft)return`range(${t.start}, ${t.stop}${t.step===1?"":", "+t.step})`;if(t instanceof wt)return`slice(${W(t.start)}, ${W(t.stop)}, ${W(t.step)})`;if(t instanceof st)return`${e.name}(${t.args.length===1?W(t.args[0]):n(t.args)})`;if(t instanceof pr)return t.r;if(t instanceof H)return`<class '${dr(t)}'>`;if(t instanceof $e)return`<function ${t.qual} at ${Qn(t)}>`;if(t instanceof Ie)return t.owner&&t.self===void 0?`<method '${t.name}' of '${t.owner.name}' objects>`:t.self!==void 0&&!(t.self instanceof Ue)?`<built-in method ${t.name} of ${R(t.self)} object at ${Qn(t.self)}>`:t.name==="help"&&!t.owner?"Type help() for interactive help, or help(object) for help about object.":`<built-in function ${t.name}>`;if(t instanceof Ae)return t.f instanceof Ie?`<built-in method ${t.f.name} of ${R(t.self)} object at ${Qn(t.self)}>`:`<bound method ${t.f.qual??t.f.name} of ${W(t.self)}>`;if(t instanceof Ue){let s=t.d.get("__file__");return`<module '${t.name}'${s?` from ${en(s)}`:" (built-in)"}>`}return t instanceof nt?ur(t.dict,"...",()=>`dict_${t.k}([${n(Nn(t))}])`):t instanceof Ot?`<generator object ${t.qual} at ${Qn(t)}>`:t instanceof kt?t.o?.rep?.()==="Union"?t.a.map(s=>s instanceof H?s.mod==="builtins"?s.name:dr(s):W(s)).join(" | "):`${t.o instanceof H?t.o.mod==="builtins"?t.o.name:dr(t.o):W(t.o)}[${t.a.map(s=>s instanceof H?s.mod==="builtins"?s.name:dr(s):s instanceof ue?`[${s.a.map(r=>r instanceof H?r.name:W(r)).join(", ")}]`:s===Ts?"...":W(s)).join(", ")}]`:t instanceof mn?`<super: ${W(t.c)}, <${R(t.o)} object>>`:`<${dr(e)} object at ${Qn(t)}>`}function Me(t){if(typeof t=="string")return t;if(typeof t!="object"||t===null)return W(t);let e=t.cls;if(!e.native){let n=X(e,"__str__");if(n){let s=ye.vm.callSync(n,[t]);return typeof j(s)!="string"&&w("TypeError",`__str__ returned non-string (type ${R(s)})`),j(s)}if(typeof t.v=="string"&&t instanceof _e&&!X(e,"__repr__"))return t.v}return t instanceof st?t.strf?t.strf():Oe(e,k.KeyError)&&t.args.length===1?W(t.args[0]):t.args.length===0?"":Oe(e,k.OSError)&&t.args.length>=2&&t.en!==void 0?`[Errno ${Me(t.en)}] ${Me(t.es)}${t.fn!=null?`: ${W(t.fn)}`:""}${t.fn2!=null?` -> ${W(t.fn2)}`:""}`:t.args.length===1?Me(t.args[0]):W(new G(t.args)):t.stri?t.stri():W(t)}var kl=t=>{let e;try{e=Me(t)}catch{e="<exception str() failed>"}let n=t.cls,s=(["builtins","__main__"].includes(n.mod)?"":n.mod+".")+n.qual;return e?`${s}: ${e}`:s};var Io=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),et=class extends Error{constructor(e,n,s,r,i,o="SyntaxError"){super(e),Object.assign(this,{l:n,c:s,el:r??n,ec:i??s+1,kind:o})}},Hc=["**=","//=",">>=","<<=","...","!=","->","+=","-=","*=","/=","%=","&=","|=","^=","@=","==","<=",">=","//","**","<<",">>",":=","+","-","*","/","%","@","&","|","^","~","<",">","(",")","[","]","{","}",",",":",".",";","="],Xc=/[\p{L}\p{Nl}_]/u,Jc=/[\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}_]/u,vl={")":"(","]":"[","}":"{"},ri=class{constructor(e){this.s=e,this.p=0,this.line=1,this.ls=0,this.T=[],this.par=[],this.warn=[]}err(e,n,s,r,i,o){return new et(e,n??this.line,s??this.p-this.ls,r,i,o)}push(e,n,s,r,i){let o={t:e,v:n,l:s,c:r,el:this.line,ec:this.p-this.ls,lv:this.par.length,...i};return this.T.push(o),o}run(){let e=this.s,n=[0],s=[0],r=!0;try{for(;;){if(r&&!this.par.length){r=!1;let l=0,a=0,f=this.p;for(;;this.p++){let u=e[this.p];if(u===" ")l++,a++;else if(u==="	")l=(Math.floor(l/8)+1)*8,a++;else if(u==="\f")l=0,a=0;else break}let c=e[this.p];if(c==="#"||c===`
`||c==="\r"||c===void 0||c==="\\"&&e[this.p+1]===`
`){if(c!==void 0){if(c==="#")for(;this.p<e.length&&e[this.p]!==`
`;)this.p++;if(e[this.p]==="\\"&&this.p++,e[this.p]==="\r"&&this.p++,e[this.p]===`
`&&(this.p++,this.line++,this.ls=this.p,r=!0),this.p<e.length)continue}}else{let u=n.at(-1);if(l===u){if(a!==s.at(-1))throw this.err("inconsistent use of tabs and spaces in indentation",this.line,this.lineEnd(),this.line,-1,"TabError")}else if(l>u){if(a<=s.at(-1))throw this.err("inconsistent use of tabs and spaces in indentation",this.line,this.lineEnd(),this.line,-1,"TabError");n.push(l),s.push(a),this.push("in",e.slice(f,this.p),this.line,0)}else{for(;n.length>1&&l<n.at(-1);)n.pop(),s.pop(),this.push("out","",this.line,this.p-this.ls);if(l!==n.at(-1))throw this.err("unindent does not match any outer indentation level",this.line,this.lineEnd(),void 0,void 0,"IndentationError");if(a!==s.at(-1))throw this.err("inconsistent use of tabs and spaces in indentation",this.line,this.lineEnd(),this.line,-1,"TabError")}}}let o=e[this.p];if(o===void 0)break;if(o===" "||o==="	"||o==="\f"||o==="\r"){this.p++;continue}if(o==="#"){for(;this.p<e.length&&e[this.p]!==`
`;)this.p++;continue}if(o===`
`){if(!this.par.length){let l=this.T.at(-1);l&&!["nl","in","out"].includes(l.t)&&this.push("nl",`
`,this.line,this.p-this.ls),r=!0}this.p++,this.line++,this.ls=this.p;continue}if(o==="\\"){let l=this.p+1;if(e[l]==="\r"&&l++,e[l]===`
`){if(this.p=l+1,this.line++,this.ls=this.p,this.p>=e.length)throw this.err("unexpected EOF while parsing",this.line,0);continue}throw e[l]===void 0?Object.assign(this.err("unexpected EOF while parsing",this.line,this.p-this.ls),{more:!0}):this.err("unexpected character after line continuation character",this.line,this.p-this.ls+1)}this.token()}this.par.length&&(this.open=this.par.at(-1));let i=this.T.at(-1);for(i&&!["nl","in","out"].includes(i.t)&&this.push("nl","",this.line,this.p-this.ls);n.length>1;)n.pop(),this.push("out","",this.line,0);this.push("end","",this.line,this.p-this.ls)}catch(i){if(!(i instanceof et))throw i;this.T.push({t:"err",e:i,v:"",l:i.l,c:i.c,el:i.el,ec:i.ec,lv:this.par.length}),this.par.length&&(this.open=this.par.at(-1))}return this.T}lineEnd(){let e=this.s.indexOf(`
`,this.p);return(e<0?this.s.length:e)-this.ls}token(){let e=this.s,n=this.p,s=this.line,r=n-this.ls,i=e[n],o;if(/[0-9]/.test(i)||i==="."&&/[0-9]/.test(e[n+1]??""))return this.number();if((o=/^([rRbBuUfF]{0,2})("""|'''|"|')/.exec(e.slice(n,n+5)))&&/^(|r|u|b|f|br|rb|fr|rf)$/i.test(o[1]))return this.string(o[1].toLowerCase(),o[2]);let l=String.fromCodePoint(e.codePointAt(n));if(Xc.test(l)){for(this.p+=l.length;;){let c=e.codePointAt(this.p);if(c===void 0)break;let u=String.fromCodePoint(c);if(!Jc.test(u))break;this.p+=u.length}let f=e.slice(n,this.p);return this.push(Io.has(f)?"kw":"name",f.normalize("NFKC"),s,r)}for(let f of Hc)if(e.startsWith(f,n)){if(this.p+=f.length,"([{".includes(f)){let c=this.push("op",f,s,r);return this.par.push(c),c}if(vl[f]){let c=this.par.pop();if(!c)throw this.err(`unmatched '${f}'`,s,r);if(c.v!==vl[f])throw this.par.push(c),this.err(`closing parenthesis '${f}' does not match opening parenthesis '${c.v}'${c.l!==s?` on line ${c.l}`:""}`,s,r)}return this.push("op",f,s,r)}if(i==="!"||i==="?"||i==="$"||i==="`")return this.p++,this.push("bad",i,s,r);let a=l.codePointAt(0).toString(16).toUpperCase().padStart(4,"0");throw this.err(/[\p{Zs}\p{C}]/u.test(l)?`invalid non-printable character U+${a}`:`invalid character '${l}' (U+${a})`,s,r,s,r+1)}number(){let e=this.s,n=this.p,s=this.line,r=n-this.ls,i,o=(c,u=this.p)=>this.err(c,s,u-this.ls,s,u-this.ls+1);if(i=/^0([xXoObB])/.exec(e.slice(n,n+2))){let[c,u]={x:["hexadecimal",/[0-9a-fA-F]/],o:["octal",/[0-7]/],b:["binary",/[01]/]}[i[1].toLowerCase()];this.p+=2;let d="";for(;u.test(e[this.p]??"")||e[this.p]==="_"&&u.test(e[this.p+1]??"");)e[this.p]!=="_"&&(d+=e[this.p]),this.p++;let g=e[this.p]??"";if(/[0-9]/.test(g))throw o(`invalid digit '${g}' in ${c} literal`);if((!d||/[\w]/.test(g))&&(!d||!/^(and|in|is|or|not|if|else|for)\b/.test(e.slice(this.p))))throw o(`invalid ${c} literal`,this.p-1);let y=BigInt(`0${i[1].toLowerCase()}${d}`);return this.push("num",e.slice(n,this.p),s,r,{x:y<=9007199254740991n?Number(y):y})}i=/^(?:(\d(?:_?\d)*)?(\.(?:\d(?:_?\d)*)?)?)([eE][+-]?\d(?:_?\d)*)?/.exec(e.slice(n,n+5e3)),this.p+=i[0].length;let l=i[0].replace(/_/g,""),a=e[this.p]??"";if(a==="j"||a==="J")throw this.p++,this.err("complex numbers are not part of this simulation",s,r,s,this.p-this.ls);if(/[\p{L}_0-9]/u.test(a)&&!/^(and|in|is|or|not|if|else|for)\b/.test(e.slice(this.p,this.p+6)))throw o("invalid decimal literal",this.p-1);if(i[2]!==void 0||i[3])return this.push("num",i[0],s,r,{fl:+l});if(/^0\d*[1-9]/.test(l))throw this.err("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers",s,r,s,r+/^0+/.exec(l)[0].length);let f=Number(l);return this.push("num",i[0],s,r,{x:Number.isSafeInteger(f)?f:BigInt(l)})}string(e,n){let s=this.s,r=this.line,i=this.p-this.ls;this.p+=e.length+n.length;let o=e.includes("r"),l=e.includes("f"),a=e.includes("b");if(l){let d=this.fbody(n,o,r,i,!1);return this.push("fstr","",r,i,{parts:d})}let f=this.p;for(;;){let d=s[this.p];if(d===void 0||d===`
`&&n.length===1)throw this.unterminated(n,r,i,"");if(d==="\\"){this.p++,s[this.p]==="\r"&&s[this.p+1]===`
`&&this.p++,s[this.p]===`
`&&(this.line++,this.ls=this.p+1),this.p++;continue}if(s.startsWith(n,this.p))break;d===`
`&&(this.line++,this.ls=this.p+1),this.p++}let c=s.slice(f,this.p);if(this.p+=n.length,a&&/[^\x00-\x7f]/.test(c))throw this.err("bytes can only contain ASCII literal characters",r,i,this.line,this.p-this.ls);let u={b:a};return u.x=o?c.replace(/\r\n/g,`
`):Nl(c,a,(d,g,y)=>this.err(d,r,i,this.line,this.p-this.ls),d=>this.warn.push({l:r,m:`invalid escape sequence '\\${d}'`})),this.push("str","",r,i,u)}unterminated(e,n,s,r){let i=this.line;if(e.length===3){i=this.s.split(`
`).length-(this.s.endsWith(`
`)?1:0),i<n&&(i=n);let o=this.err(`unterminated triple-quoted ${r}string literal (detected at line ${i})`,n,s);return o.more=!0,o}return this.err(`unterminated ${r}string literal (detected at line ${this.line})`,n,s)}fbody(e,n,s,r,i){let o=this.s,l=[],a="",f=()=>{a&&l.push(n?a:Nl(a,!1,c=>this.err(c,s,r,this.line,this.p-this.ls),c=>this.warn.push({l:s,m:`invalid escape sequence '\\${c}'`}))),a=""};for(;;){let c=o[this.p];if(c===void 0||c===`
`&&(e.length===1||i&&e.length===1))throw i?this.err("f-string: expecting '}'",this.line,this.p-this.ls-1):this.unterminated(e,s,r,"f-");if(o.startsWith(e,this.p)){if(i)throw this.err("f-string: expecting '}'");return this.p+=e.length,f(),l}if(c==="\\"&&!(n&&o[this.p+1]!==e[0])){if(!n&&o[this.p+1]==="N"&&o[this.p+2]==="{"){let u=o.indexOf("}",this.p);if(u>0){a+=o.slice(this.p,u+1),this.p=u+1;continue}}if("{}".includes(o[this.p+1]??" ")){a+="\\",this.p++,n||(a+="\\");continue}a+=c,this.p++,o[this.p]===`
`&&(this.line++,this.ls=this.p+1),a+=o[this.p]??"",this.p++;continue}if(c==="{"){if(o[this.p+1]==="{"&&!i){a+="{",this.p+=2;continue}f(),l.push(this.field(e,n,s,r));continue}if(c==="}"){if(i)return f(),l;if(o[this.p+1]==="}"){a+="}",this.p+=2;continue}throw this.err("f-string: single '}' is not allowed")}c===`
`&&(this.line++,this.ls=this.p+1),a+=c,this.p++}}field(e,n,s,r){let i=this.s,o=this.T,l=this.par,a=this.line,f=this.p-this.ls;this.p++;let c=this.p;this.T=[],this.par=[];let u=null,d=null,g=null,y=this.line,_=this.p-this.ls;try{for(;;){let h=i[this.p];if(h===void 0||h===`
`&&e.length===1&&!this.par.length)throw this.err("'{' was never closed",a,f);if(h===`
`){this.p++,this.line++,this.ls=this.p;continue}if(/\s/.test(h)){this.p++;continue}if(h==="#")throw this.err("f-string expression part cannot include '#'");if(h==="\\")throw this.err("unexpected character after line continuation character",this.line,this.p-this.ls+1);if(!this.par.length){if(i.startsWith(e,this.p)&&this.T.length)throw this.err("f-string: expecting '}'");if(i.startsWith(e,this.p)&&e.length===1&&i.slice(this.p+1).split(`
`)[0].indexOf(e)<0)throw this.err("f-string: expecting '}'");if(h==="}"){if(!this.T.length)throw this.err("f-string: valid expression required before '}'");break}if(h==="!"&&i[this.p+1]!=="="){if(!this.T.length)throw this.err("f-string: valid expression required before '!'");break}if(h===":"){if(!this.T.length)throw this.err("f-string: valid expression required before ':'");break}if(h==="="&&i[this.p+1]!=="="&&/^=\s*[}!:]/.test(i.slice(this.p,this.p+40))){for(this.p++;/\s/.test(i[this.p]);)this.p++;g=i.slice(c,this.p);break}}this.token()}let p=this.T;if(p.push({t:"end",v:"",l:this.line,c:this.p-this.ls,el:this.line,ec:this.p-this.ls,fs:i[this.p]}),i[this.p]==="!"){this.p++;let h=/^\w*/.exec(i.slice(this.p,this.p+9))[0];if(!h)throw this.err("f-string: missing conversion character");if(this.p+=h.length,!/^[rsa]$/.test(h))throw this.err(`f-string: invalid conversion character '${h}': expected 's', 'r', or 'a'`,this.line,this.p-this.ls-h.length,this.line,this.p-this.ls);for(u=h;i[this.p]===" ";)this.p++}if(i[this.p]===":"&&(this.p++,d=this.fbody(e,n,s,r,!0)),i[this.p]!=="}")throw this.err("f-string: expecting '}'");return this.p++,{toks:p,conv:u,spec:d,eq:g,l:a,c:f,el:this.line,ec:this.p-this.ls}}finally{this.T=o,this.par=l}}},El={n:`
`,t:"	",r:"\r","\\":"\\","'":"'",'"':'"',a:"\x07",b:"\b",f:"\f",v:"\v","\n":""},Yc={SNAKE:128013,BULLET:8226,"CHECK MARK":10003,"EURO SIGN":8364,"NO-BREAK SPACE":160,"ZERO WIDTH SPACE":8203,"EM DASH":8212,"DEGREE SIGN":176,"GREEK SMALL LETTER ALPHA":945};function Nl(t,e,n,s){if(!t.includes("\\"))return t.replace(/\r\n/g,`
`);t=t.replace(/\r\n/g,`
`);let r="";for(let i=0;i<t.length;i++){let o=t[i];if(o!=="\\"){r+=o;continue}let l=t[++i];if(El[l]!==void 0){r+=El[l];continue}let a;if(a=/^[0-7]{1,3}/.exec(t.slice(i,i+3))){r+=String.fromCharCode(parseInt(a[0],8)&(e?255:511)),i+=a[0].length-1;continue}if(l==="x"){if(a=/^[0-9a-fA-F]{2}/.exec(t.slice(i+1,i+3)),!a){let f=/^[0-9a-fA-F]*/.exec(t.slice(i+1,i+3))[0].length;throw n(e?`(value error) invalid \\x escape at position ${i-1}`:`(unicode error) 'unicodeescape' codec can't decode bytes in position ${i-1}-${i+f}: truncated \\xXX escape`)}r+=String.fromCharCode(parseInt(a[0],16)),i+=2;continue}if(!e&&(l==="u"||l==="U")){let f=l==="u"?4:8;if(a=new RegExp(`^[0-9a-fA-F]{${f}}`).exec(t.slice(i+1)),!a||parseInt(a[0],16)>1114111){let c=/^[0-9a-fA-F]*/.exec(t.slice(i+1,i+1+f))[0].length;throw n(`(unicode error) 'unicodeescape' codec can't decode bytes in position ${i-1}-${i+c}: ${a?"illegal Unicode character":`truncated \\${l}${"X".repeat(f)} escape`}`)}r+=String.fromCodePoint(parseInt(a[0],16)),i+=f;continue}if(!e&&l==="N"){a=/^\{([^}]*)\}/.exec(t.slice(i+1));let f=a&&Yc[a[1].toUpperCase()];if(!f)throw n(`(unicode error) 'unicodeescape' codec can't decode bytes in position ${i-1}-${i+(a?.[0].length??0)}: ${a?"unknown Unicode character name":"malformed \\N character escape"}`);r+=String.fromCodePoint(f),i+=a[0].length;continue}s&&l!==void 0&&(s(l),s=null),r+="\\"+(l??"")}return r}var N={CONST:1,LFAST:2,SFAST:3,DFAST:4,LGLOBAL:5,SGLOBAL:6,DGLOBAL:7,LNAME:8,SNAME:9,DNAME:10,LDEREF:11,SDEREF:12,DDEREF:13,LCDEREF:14,POP:15,DUP:16,ROT2:17,ROT3:18,LATTR:19,SATTR:20,DATTR:21,LMETH:22,CALLM:23,CALL:24,CALLKW:25,CALLEX:26,SUB:27,SSUB:28,DSUB:29,SLICE:30,BIN:31,IBIN:32,UN:33,CMP:34,JMP:35,JF:36,JT:37,JFK:38,JTK:39,GETITER:40,FORITER:41,BTUPLE:42,BLIST:43,BSET:44,BDICT:45,LAPPEND:46,SADD:47,MADD:48,LEXTEND:49,SUPDATE:50,DUPDATE:51,DMERGE:52,L2T:53,UNPACK:54,UNPACKEX:55,FMT:56,BSTR:57,MKFUNC:58,MKCLASS:59,RET:60,YIELD:61,YFROM:62,SETUP:63,POPBLK:64,PUSHEXC:65,POPEXC:66,EXCMATCH:67,RERAISE:68,RAISE:69,WENTER:70,WEXIT:71,WEXITX:72,IMPORT:73,IMPFROM:74,IMPSTAR:75,LINE:76,MATCH:77,SANN:78,SHOW:79,DUP2:80,LASSERT:81,SETUPW:82,BSETC:83},Tn=["+","-","*","/","//","%","**","<<",">>","&","|","^","@"],ii=["==","!=","<","<=",">",">=","in","not in","is","is not"],tn=class{constructor(e){Object.assign(this,e)}},oi=class{constructor(e,n,s){Object.assign(this,{kind:e,parent:n,name:s,defs:new Set,uses:new Set,globals:new Set,nonlocals:new Map,cells:new Set,frees:new Set,params:[],kids:new Map,gen:!1})}get fn(){return this.kind==="function"||this.kind==="comp"}},jo=class{constructor(e){this.warn=[],this.map=new Map,this.top=new oi("module",null,"<module>"),this.s=this.top,this.stmts(e.body??[]),this.resolve(this.top)}bad(e,n){throw new et(e,n.l,n.c,n.el,n.ec)}sub(e,n,s,r){let i=new oi(n,this.s,s);this.map.set(e,i),this.s.kids.set(e,i);let o=this.s;return this.s=i,r(i),this.s=o,i}def(e,n){let s=this.s;if(s.kind==="comp"&&n?.walrus){let r=s;for(;r.kind==="comp";)r=r.parent;r.kind==="class"&&this.bad("assignment expression within a comprehension cannot be used in a class body",n),r.defs.add(e),s.uses.add(e);for(let i=s;i!==r;i=i.parent)i.nonlocals.set(e,"walrus");return}!s.globals.has(e)&&!s.nonlocals.has(e)&&s.defs.add(e)}stmts(e){for(let n of e)this.stmt(n)}stmt(e){switch(e.k){case"Expr":return this.e(e.v);case"Assign":this.e(e.v);for(let n of e.targets)this.t(n);return;case"Aug":return this.e(e.target),this.e(e.v),this.t(e.target);case"Ann":this.s.fn&&e.target.k==="Name"||this.e(e.ann),e.v&&this.e(e.v),e.target.k==="Name"?this.def(e.target.id,e):this.t(e.target);return;case"Return":this.s.fn||this.bad("'return' outside function",e),e.v&&this.e(e.v);return;case"Raise":e.v&&this.e(e.v),e.cause&&this.e(e.cause);return;case"Global":case"Nonlocal":{let n=this.s,s=e.k==="Global"?"global":"nonlocal";for(let r of e.names)if(n.params.includes(r)&&this.bad(`name '${r}' is parameter and ${s}`,e),n.uses.has(r)&&!n.defs.has(r)&&this.bad(`name '${r}' is used prior to ${s} declaration`,e),n.defs.has(r)&&this.bad(`name '${r}' is assigned to before ${s} declaration`,e),e.k==="Global")n.globals.add(r),this.top.defs.add(r);else{n.kind==="module"&&this.bad("nonlocal declaration not allowed at module level",e);let i=n.parent;for(;i&&!(i.fn&&(i.defs.has(r)||i.nonlocals.has(r))&&!i.globals.has(r));)i=i.parent;i||(this.late??=[]).push([n,r,e]),n.nonlocals.set(r,e)}return}case"Del":return this.t(e.v,!0);case"Assert":this.e(e.dbg={...e.test,k:"Name",id:"__debug__"}),this.e(e.test),e.msg&&this.e(e.msg);return;case"Import":for(let n of e.names)this.def(n.as??n.path.split(".")[0],e);return;case"From":if(e.names[0].name==="*"){this.s.kind!=="module"&&this.bad("import * only allowed at module level",e);return}if(e.mod==="__future__")for(let n of e.names)["annotations","print_function","division","absolute_import","unicode_literals","generators","nested_scopes","with_statement","generator_stop"].includes(n.name)||this.bad(n.name==="braces"?"not a chance":`future feature ${n.name} is not defined`,e);for(let n of e.names)this.def(n.as??n.name,e);return;case"If":case"While":this.e(e.test),this.stmts(e.body),this.stmts(e.els);return;case"For":this.e(e.it),this.t(e.target),this.stmts(e.body),this.stmts(e.els);return;case"Try":this.stmts(e.body);for(let n of e.hs)n.type&&this.e(n.type),n.name&&this.def(n.name,n),this.stmts(n.body);this.stmts(e.els),this.stmts(e.fin);return;case"With":for(let n of e.items)this.e(n.e),n.as&&this.t(n.as);this.stmts(e.body);return;case"Match":this.e(e.subj);for(let n of e.cases)this.pat(n.pat),n.guard&&this.e(n.guard),this.stmts(n.body);return;case"Def":this.def(e.name,e);for(let n of e.decs)this.e(n);this.args(e.args);for(let n of Object.values(e.args.ann))this.e(n);e.ret&&this.e(e.ret);for(let n of e.tps??[])this.top.defs.add(n);this.sub(e,"function",e.name,n=>{this.params(e.args,n),this.stmts(e.body)});return;case"Class":this.def(e.name,e);for(let n of e.decs)this.e(n);for(let n of e.bases)this.e(n);for(let n of e.kws)this.e(n.v);this.sub(e,"class",e.name,()=>this.stmts(e.body));return}}args(e){for(let n of e.defs)this.e(n);for(let n of e.kwdefs)n&&this.e(n)}params(e,n){n.params=[...e.args,...e.kwonly,...e.star?[e.star]:[],...e.kw?[e.kw]:[]];for(let s of n.params)n.defs.add(s)}pat(e){switch(e.k){case"PVal":return this.e(e.e);case"PCap":return this.def(e.name,e);case"PStar":e.name!=="_"&&this.def(e.name,e);return;case"PAs":return this.pat(e.p),this.def(e.name,e);case"POr":case"PSeq":return e.v.forEach(n=>this.pat(n));case"PCls":return this.e(e.cls),e.pos.forEach(n=>this.pat(n)),e.kws.forEach(n=>this.pat(n[1]));case"PMap":e.keys.forEach(n=>this.e(n)),e.v.forEach(n=>this.pat(n)),e.rest&&this.def(e.rest,e)}}t(e){switch(e.k){case"Name":return this.def(e.id,e);case"Tuple":case"List":return e.v.filter(n=>n.k==="Star").length>1&&this.bad("multiple starred expressions in assignment",e),e.v.forEach(n=>this.t(n));case"Star":return this.t(e.v);case"Attr":return this.e(e.v);case"Sub":return this.e(e.v),this.e(e.i)}}e(e){if(e)switch(e.k){case"Name":{this.s.uses.add(e.id),e.id==="super"&&this.s.fn&&this.s.uses.add("__class__");return}case"Num":case"Str":case"Bytes":case"Const":return;case"FStr":for(let n of e.v)this.fpart(n);return;case"Bin":return this.e(e.a),this.e(e.b);case"Un":case"Star":case"Attr":return this.e(e.v);case"Bool":case"List":case"Tuple":case"Set":return e.v.forEach(n=>this.e(n));case"Cmp":return this.e(e.a),e.v.forEach(n=>this.e(n));case"Dict":return e.keys.forEach(n=>this.e(n)),e.v.forEach(n=>this.e(n));case"IfExp":return this.e(e.test),this.e(e.yes),this.e(e.no);case"Sub":return this.e(e.v),this.e(e.i);case"Slice":return this.e(e.lo),this.e(e.hi),this.e(e.st);case"Call":return this.e(e.f),e.args.forEach(n=>this.e(n)),e.kws.forEach(n=>this.e(n.v));case"Walrus":return this.e(e.v),this.def(e.id,{...e,walrus:!0});case"Yield":case"YieldFrom":return this.s.kind==="comp"&&this.bad(`'yield' inside ${this.s.name==="<genexpr>"?"generator expression":"list comprehension"}`,e),this.s.fn||this.bad("'yield' outside function",e),this.s.gen=!0,this.e(e.v);case"Lambda":this.args(e.args),this.sub(e,"function","<lambda>",n=>{this.params(e.args,n),this.e(e.body)});return;case"ListComp":case"SetComp":case"DictComp":case"GenExp":{this.e(e.gens[0].it),this.sub(e,"comp",{ListComp:"<listcomp>",SetComp:"<setcomp>",DictComp:"<dictcomp>",GenExp:"<genexpr>"}[e.k],n=>{n.params=[".0"],n.defs.add(".0"),e.gens.forEach((s,r)=>{r&&this.e(s.it),this.t(s.target),s.ifs.forEach(i=>this.e(i))}),this.e(e.item),e.val&&this.e(e.val)});return}}}fpart(e){typeof e!="string"&&(this.e(e.v),e.spec?.forEach(n=>this.fpart(n)))}resolve(e){for(let[s,r,i]of this.late??[]){let o=s.parent;for(;o&&!(o.fn&&o.defs.has(r));)o=o.parent;o||this.bad(`no binding for nonlocal '${r}' found`,i)}this.late=null;let n=new Set([...e.uses,...e.nonlocals.keys()]);for(let s of e.kids.values()){this.resolve(s);for(let r of s.frees)n.add(r)}for(let s of n){let r=e.defs.has(s)&&!e.nonlocals.has(s),i=[...e.kids.values()].some(o=>o.frees.has(s));if(e.fn&&r){i&&e.cells.add(s);continue}if(e.kind==="class"&&s==="__class__"){i&&e.cells.add(s);continue}e.globals.has(s)&&!i||e.kind!=="module"&&this.outer(e.parent,s)&&!e.globals.has(s)&&e.frees.add(s)}}outer(e,n){for(;e;e=e.parent){if(e.kind==="class"&&n==="__class__"||e.fn&&e.defs.has(n)&&!e.nonlocals.has(n))return!0;if(e.fn&&e.globals.has(n))return!1}return!1}};function Tl(t,e,{repl:n=!1,lines:s}={}){let r=new jo(t.k==="Expression"?{body:[{k:"Expr",v:t.body}]}:t),i=new Po(r,r.top,"<module>","<module>",e,null);if(i.src=s,t.k==="Expression")return i.at(t.body),i.e(t.body),i.op(N.RET),i.done();i.repl=n;for(let l of t.body)l.k==="From"&&l.mod==="__future__"&&l.names.some(a=>a.name==="annotations")&&(i.fut=!0);i.doc(t.body),i.body(t.body),i.op(N.CONST,i.k(null)),i.op(N.RET);let o=i.done();return o.warn=[...t.warn??[],...r.warn],o}var Po=class t{constructor(e,n,s,r,i,o){if(Object.assign(this,{N:e,s:n,name:s,qual:r,file:i,up:o,ops:[],pos:[],consts:[],names:[],ni:new Map,ki:new Map,blk:[],cur:[1,0,1,0],src:o?.src,fut:o?.fut}),this.vars=[...n.params],n.fn)for(let l of n.defs)this.vars.includes(l)||this.vars.push(l);this.cells=[...n.cells,...n.frees],this.first=1,this.breaks=new Set}bad(e,n){throw new et(e,n.l,n.c,n.el,n.ec)}at(e){this.cur=[e.l,e.c,e.el,e.ec]}op(e,n=0){return this.ops.push(e,n),this.pos.push(this.cur),this.ops.length-2}jump(e){return this.op(e,-1)}land(...e){for(let n of e)this.ops[n+1]=this.ops.length}get here(){return this.ops.length}k(e){let n=this.ki.get(e);return n===void 0&&(n=this.consts.length,this.consts.push(e),this.ki.set(e,n)),n}n(e){let n=this.ni.get(e);return n===void 0&&(n=this.names.length,this.names.push(e),this.ni.set(e,n)),n}done(){let e=this.s;return new tn({name:this.name,qual:this.qual,file:this.file,first:this.first,ops:this.ops,pos:this.pos,consts:this.consts,names:this.names,vars:this.vars,nvars:this.vars.length,cells:this.cells,ncells:e.cells.size,argc:0,posonly:0,kwonly:0,star:!1,kw:!1,gen:e.gen,comp:e.kind==="comp"&&this.name!=="<genexpr>",kind:e.kind,cellargs:null,docs:this.docs??null,lines:this.breaks,src:this.src})}doc(e){let n=e[0];n?.k==="Expr"&&n.v.k==="Str"&&(this.docs=n.v.v,this.s.kind!=="function"&&(this.op(N.CONST,this.k(this.docs)),this.store("__doc__")))}load(e){let n=this.s;return n.fn?n.cells.has(e)||n.frees.has(e)?this.op(N.LDEREF,this.cells.indexOf(e)):n.defs.has(e)&&!n.globals.has(e)&&!n.nonlocals.has(e)?this.op(N.LFAST,this.vars.indexOf(e)):this.op(N.LGLOBAL,this.n(e)):n.kind==="class"?n.frees.has(e)&&!n.globals.has(e)?this.op(N.LCDEREF,this.cells.indexOf(e)):this.op(n.globals.has(e)?N.LGLOBAL:N.LNAME,this.n(e)):this.op(N.LNAME,this.n(e))}store(e){let n=this.s;return n.fn?n.globals.has(e)?this.op(N.SGLOBAL,this.n(e)):n.cells.has(e)||n.frees.has(e)?this.op(N.SDEREF,this.cells.indexOf(e)):n.nonlocals.get(e)==="walrus"||!this.vars.includes(e)?this.op(N.SGLOBAL,this.n(e)):this.op(N.SFAST,this.vars.indexOf(e)):n.globals.has(e)?this.op(N.SGLOBAL,this.n(e)):n.kind==="class"&&n.nonlocals.has(e)?this.op(N.SDEREF,this.cells.indexOf(e)):this.op(N.SNAME,this.n(e))}del(e){let n=this.s;return n.fn&&!n.globals.has(e)?n.cells.has(e)||n.frees.has(e)?this.op(N.DDEREF,this.cells.indexOf(e)):this.op(N.DFAST,this.vars.indexOf(e)):this.op(n.globals.has(e)?N.DGLOBAL:N.DNAME,this.n(e))}body(e){for(let n of e)this.stmt(n)}line(e){this.at(e),this.breaks.add(e.l),this.op(N.LINE,e.l)}stmt(e){if(e.k!=="Def"&&e.k!=="Class")this.line(e);else{let n=e.dl?e.decs[0]:e;this.at(e),this.breaks.add(n.l),this.op(N.LINE,n.l)}switch(e.k){case"Expr":if((e.v.k==="Str"||e.v.k==="Const"&&!this.repl)&&!this.repl)return;this.e(e.v),this.at(e.v),this.op(this.repl&&this.s.kind==="module"?N.SHOW:N.POP);return;case"Assign":this.e(e.v),e.targets.forEach((n,s)=>{s<e.targets.length-1&&this.op(N.DUP),this.t(n)});return;case"Aug":return this.aug(e);case"Ann":e.v&&(this.e(e.v),this.t(e.target)),e.target.k==="Name"&&!e.target.par&&!this.s.fn&&(this.fut?this.op(N.CONST,this.k("")):this.e(e.ann),this.op(N.SANN,this.n(e.target.id)));return;case"Pass":case"Global":case"Nonlocal":return;case"Return":{this.s.kind!=="function"&&this.bad("'return' outside function",e);let n=!e.v||e.v.k==="Const"||e.v.k==="Num"||e.v.k==="Str";n||this.e(e.v),this.unwind(0,!n),n&&(e.v?this.e(e.v):this.op(N.CONST,this.k(null))),this.at(e),this.op(N.RET);return}case"Raise":e.v&&(this.e(e.v),e.cause&&this.e(e.cause)),this.at(e),this.op(N.RAISE,e.v?e.cause?2:1:0);return;case"Del":return this.dels(e.v);case"Assert":{e.test.k==="Tuple"&&e.test.v.length&&this.N.warn.push({l:e.l,m:"assertion is always true, perhaps remove parentheses?"});let n=this.cond(e.dbg,!1),s=this.cond(e.test,!0);this.op(N.LASSERT),e.msg&&(this.e(e.msg),this.at(e),this.op(N.CALL,1)),this.at(e.test),this.op(N.RAISE,1),this.land(...s,...n);return}case"Import":for(let n of e.names)if(this.at(e),this.op(N.IMPORT,this.k([n.path,0,null])),n.as){let s=n.path.split(".").slice(1);this.op(N.IMPFROM,this.n("*"+n.path)),this.op(N.ROT2),this.op(N.POP),this.store(n.as)}else this.store(n.path.split(".")[0]);return;case"From":if(e.mod==="__future__"){for(let n of e.names)n.name==="braces"&&this.bad("not a chance",e),["annotations","division","print_function","absolute_import","unicode_literals","generators","nested_scopes","with_statement","generator_stop","barry_as_FLUFL"].includes(n.name)||this.bad(`future feature ${n.name} is not defined`,e),this.op(N.CONST,this.k(null)),this.store(n.as??n.name);return}if(this.op(N.IMPORT,this.k([e.mod,e.level,e.names.map(n=>n.name)])),e.names[0].name==="*"){this.op(N.IMPSTAR);return}for(let n of e.names)this.op(N.IMPFROM,this.n(n.name)),this.store(n.as??n.name);this.op(N.POP);return;case"If":{let n=this.cond(e.test,!1);if(this.body(e.body),e.els.length){let s=this.jump(N.JMP);this.land(...n),this.body(e.els),this.land(s)}else this.land(...n);return}case"While":{let n=this.here-2,s={t:"loop",brk:[],cont:n},i=e.test.k==="Const"&&e.test.v===!0||e.test.k==="Num"&&e.test.v?[]:this.cond(e.test,!1);this.blk.push(s),this.body(e.body),this.blk.pop(),this.op(N.JMP,n),this.land(...i),this.body(e.els),this.land(...s.brk);return}case"For":{this.e(e.it),this.op(N.GETITER);let n=this.jump(N.JMP),s=this.here;this.line(e),this.land(n),this.at(e.it);let r=this.jump(N.FORITER);this.at(e.target),this.t(e.target);let i={t:"for",brk:[],cont:s};this.blk.push(i),this.body(e.body),this.blk.pop(),this.op(N.JMP,s),this.land(r),this.body(e.els),this.land(...i.brk);return}case"Break":case"Continue":{let n=this.blk.length-1;for(;n>=0&&this.blk[n].t!=="loop"&&this.blk[n].t!=="for";)n--;n<0&&this.bad(e.k==="Break"?"'break' outside loop":"'continue' not properly in loop",e);let s=this.blk[n];this.unwind(n+1,!1),e.k==="Break"?(s.t==="for"&&this.op(N.POP),s.brk.push(this.jump(N.JMP))):this.op(N.JMP,s.cont);return}case"Try":return e.fin.length?this.tryFin(e):this.tryExc(e);case"With":return this.with(e,0);case"Match":return this.match(e);case"Def":{for(let n of e.decs)this.e(n);this.fun(e,e.args,e.name,n=>{n.doc(e.body),n.body(e.body),n.op(N.CONST,n.k(null)),n.op(N.RET)},e.ret);for(let n of[...e.decs].reverse())this.at(n),this.op(N.CALL,1);this.at(e),this.store(e.name);return}case"Class":{for(let r of e.decs)this.e(r);let n=this.N.map.get(e),s=new t(this.N,n,e.name,this.q(e.name),this.file,this);s.first=e.l,s.at(e),s.op(N.LNAME,s.n("__name__")),s.op(N.SNAME,s.n("__module__")),s.op(N.CONST,s.k(s.qual)),s.op(N.SNAME,s.n("__qualname__")),s.doc(e.body),s.body(e.body),n.cells.has("__class__")?s.op(N.CONST,s.k("cell")):s.op(N.CONST,s.k(null)),s.op(N.RET),this.closure(s.done()),this.seq(e.bases,N.BLIST,!0),this.op(N.BDICT,0);for(let r of e.kws)r.name?(this.op(N.CONST,this.k(r.name)),this.e(r.v),this.op(N.MADD,1)):(this.e(r.v),this.op(N.DMERGE));this.at(e),this.op(N.MKCLASS,this.k(e.name));for(let r of[...e.decs].reverse())this.at(r),this.op(N.CALL,1);this.at(e),this.store(e.name);return}}throw new Error("statement "+e.k)}q(e){return this.s.kind==="module"||this.s.globals.has(e)?e:this.s.kind==="class"?`${this.qual}.${e}`:`${this.qual}.<locals>.${e}`}closure(e){for(let n of e.cells.slice(e.ncells)){let s=this.cells.indexOf(n);this.op(N.CONST,this.k(s))}this.op(N.CONST,this.k(e)),this.op(N.MKFUNC,e.cells.length-e.ncells)}fun(e,n,s,r,i){let o=this.N.map.get(e),l=new t(this.N,o,s,this.q(s),this.file,this);l.first=e.dl??e.l,l.at(e),r(l);let a=l.done();a.argc=n.args.length,a.posonly=n.pos.length,a.kwonly=n.kwonly.length,a.star=!!n.star,a.kw=!!n.kw;let f=o.params.map((d,g)=>[g,l.cells.indexOf(d)]).filter(([,d])=>d>=0&&d<a.ncells);a.cellargs=f.length?f:null;for(let d of n.defs)this.e(d);this.op(N.BTUPLE,n.defs.length);let c=n.kwonly.map((d,g)=>[d,n.kwdefs[g]]).filter(d=>d[1]);for(let[d,g]of c)this.op(N.CONST,this.k(d)),this.e(g);this.op(N.BDICT,c.length);let u=this.fut?[]:Object.entries(n.ann??{});for(let[d,g]of u)this.op(N.CONST,this.k(d)),this.e(g);i&&!this.fut&&(this.op(N.CONST,this.k("return")),this.e(i)),this.op(N.BDICT,u.length+(i&&!this.fut?1:0)),this.at(e),this.closure(a)}unwind(e,n){let s=this.blk;for(let r=s.length-1;r>=e;r--){let i=s[r];this.blk=s.slice(0,r),i.t==="try"?this.op(N.POPBLK):i.t==="fin"?(this.op(N.POPBLK),this.body(i.body)):i.t==="with"?(this.op(N.POPBLK),n&&this.op(N.ROT2),this.at(i.at),this.op(N.WEXIT),this.op(N.POP)):i.t==="exc"?(i.name&&this.op(N.POPBLK),this.op(N.POPEXC),n&&this.op(N.ROT2),this.op(N.POP),i.name&&(this.op(N.CONST,this.k(null)),this.store(i.name),this.del(i.name))):i.t==="for"&&(n&&this.op(N.ROT2),this.op(N.POP))}this.blk=s}tryExc(e){let n=this.jump(N.SETUP);this.blk.push({t:"try"}),this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.body(e.els);let s=[this.jump(N.JMP)];this.land(n),this.op(N.PUSHEXC);for(let r of e.hs){let i=null;if(r.type?(this.line(r),this.e(r.type),this.at(r.type),this.op(N.EXCMATCH),i=this.jump(N.JF)):this.line(r),r.name){this.op(N.DUP),this.store(r.name);let o=this.jump(N.SETUP);this.blk.push({t:"exc",name:r.name}),this.body(r.body),this.blk.pop(),this.op(N.POPBLK),this.op(N.POPEXC),this.op(N.POP),this.op(N.CONST,this.k(null)),this.store(r.name),this.del(r.name),s.push(this.jump(N.JMP)),this.land(o),this.op(N.CONST,this.k(null)),this.store(r.name),this.del(r.name),this.op(N.RERAISE,1)}else this.blk.push({t:"exc"}),this.body(r.body),this.blk.pop(),this.op(N.POPEXC),this.op(N.POP),s.push(this.jump(N.JMP));i!==null&&this.land(i)}this.op(N.RERAISE,0),this.land(...s)}tryFin(e){let n=this.jump(N.SETUP);this.blk.push({t:"fin",body:e.fin}),e.hs.length?this.tryExc({...e,fin:[]}):this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.body(e.fin);let s=this.jump(N.JMP);this.land(n),this.op(N.PUSHEXC),this.blk.push({t:"exc"}),this.body(e.fin),this.blk.pop(),this.op(N.RERAISE,0),this.land(s)}with(e,n){let s=e.items[n];this.e(s.e),this.at(s.e),this.op(N.WENTER),this.op(N.CALL,0);let r=this.jump(N.SETUPW);s.as?this.t(s.as):this.op(N.POP),this.blk.push({t:"with",at:s.e}),n<e.items.length-1?this.with(e,n+1):this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.at(s.e),this.op(N.WEXIT),this.op(N.POP);let i=this.jump(N.JMP);this.land(r),this.op(N.PUSHEXC),this.op(N.WEXITX);let o=this.jump(N.JT);this.op(N.RERAISE,0),this.land(o),this.op(N.POPEXC),this.op(N.POP),this.op(N.POP),this.land(i)}aug(e){let n=e.target,s=Tn.indexOf(e.op);if(n.k==="Name"){this.at(n),this.load(n.id),this.e(e.v),this.at(e),this.op(N.IBIN,s),this.store(n.id);return}if(n.k==="Attr"){this.e(n.v),this.op(N.DUP),this.at(n),this.op(N.LATTR,this.n(n.a)),this.e(e.v),this.at(e),this.op(N.IBIN,s),this.op(N.ROT2),this.at(n),this.op(N.SATTR,this.n(n.a));return}this.e(n.v),this.e(n.i),this.op(N.DUP2),this.at(n),this.op(N.SUB),this.e(e.v),this.at(e),this.op(N.IBIN,s),this.op(N.ROT3),this.at(n),this.op(N.SSUB)}dels(e){switch(e.k){case"Name":this.at(e),this.del(e.id);return;case"Attr":this.e(e.v),this.at(e),this.op(N.DATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.DSUB);return;default:e.v.forEach(n=>this.dels(n))}}t(e){switch(e.k){case"Name":this.at(e),this.store(e.id);return;case"Attr":this.e(e.v),this.at(e),this.op(N.SATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.SSUB);return;case"Tuple":case"List":{let n=e.v.findIndex(s=>s.k==="Star");this.at(e),n<0?this.op(N.UNPACK,e.v.length):this.op(N.UNPACKEX,n+(e.v.length-n-1)*256);for(let s of e.v)this.t(s.k==="Star"?s.v:s);return}case"Star":this.bad("starred assignment target must be in a list or tuple",e)}throw new Error("target "+e.k)}match(e){this.e(e.subj);let n=[];for(let s of e.cases){this.line(s);let r=[],i=[],o=this.pat(s.pat,r,i),l=i.find((f,c)=>i.indexOf(f)!==c);l&&this.bad(`multiple assignments to name '${l}' in pattern`,s.pat),this.op(N.DUP);for(let f of r)this.e(f);this.op(N.BTUPLE,r.length),this.at(s.pat),this.op(N.MATCH,this.k({p:o,n:i.length}));let a=[this.jump(N.JF)];for(let f of[...i].reverse())this.store(f);s.guard&&a.push(...this.cond(s.guard,!1)),this.op(N.POP),this.body(s.body),n.push(this.jump(N.JMP)),this.land(...a)}this.op(N.POP),this.land(...n)}pat(e,n,s){let r=o=>(n.push(o),n.length-1),i=o=>(s.push(o),s.length-1);switch(e.k){case"PAny":return{k:"_"};case"PVal":return{k:"=",i:r(e.e),is:e.e.k==="Const"};case"PCap":return{k:"c",i:i(e.name)};case"PStar":return{k:"*",i:e.name==="_"?-1:i(e.name)};case"PAs":return{k:"as",p:this.pat(e.p,n,s),i:i(e.name)};case"POr":{let o=s.length,l=null,a=e.v.map(f=>{let c=[],u=this.pat(f,n,c),d=g=>{g.i!==void 0&&["c","*","as"].includes(g.k)&&g.i>=0&&(g.i=o+(l??c).indexOf(c[g.i]));for(let y of[g.p,...g.v??[],...g.pos??[],...g.kws?.map(_=>_[1])??[]])y&&d(y)};return l&&[...l].sort().join()!==[...c].sort().join()&&this.bad("alternative patterns bind different names",e),d(u),l??=c,u});return s.push(...l),{k:"|",v:a}}case"PSeq":return{k:"[",v:e.v.map(o=>this.pat(o,n,s))};case"PMap":return{k:"{",keys:e.keys.map(r),v:e.v.map(o=>this.pat(o,n,s)),rest:e.rest?i(e.rest):-1};case"PCls":return{k:"C",i:r(e.cls),pos:e.pos.map(o=>this.pat(o,n,s)),kws:e.kws.map(([o,l])=>[o,this.pat(l,n,s)])}}}cond(e,n){if(e.k==="Un"&&e.op==="not")return this.cond(e.v,!n);if(e.k==="Bool"){if(e.op==="and"!==n)return e.v.flatMap(o=>this.cond(o,n));let r=e.v.slice(0,-1).flatMap(o=>this.cond(o,!n)),i=this.cond(e.v.at(-1),n);return this.land(...r),i}return this.e(e),this.at(e),[this.jump(n?N.JT:N.JF)]}seq(e,n,s){if(!e.some(i=>i.k==="Star")){e.forEach(i=>this.e(i)),s&&this.at(s),this.op(n,e.length);return}let r=n===N.BSET||n===N.BSETC;this.op(r?N.BSET:N.BLIST,0);for(let i of e)i.k==="Star"?(this.e(i.v),this.at(i),this.op(r?N.SUPDATE:N.LEXTEND)):(this.e(i),this.op(r?N.SADD:N.LAPPEND,1));s&&this.at(s),n===N.BTUPLE&&this.op(N.L2T)}e(e){switch(e.k){case"Num":this.at(e),this.op(N.CONST,this.k(e.fl!==void 0?{fl:e.fl}:e.v));return;case"Str":this.at(e),this.op(N.CONST,this.k(e.v));return;case"Bytes":this.at(e),this.op(N.CONST,this.k({by:e.v}));return;case"Const":this.at(e),this.op(N.CONST,this.k(e.v));return;case"Name":this.at(e),this.load(e.id);return;case"FStr":for(let n of e.v)this.fpart(n,e);(e.v.length!==1||typeof e.v[0]=="string")&&(this.at(e),this.op(N.BSTR,e.v.length));return;case"Bin":if(e.a.k==="Num"&&e.b.k==="Num"&&e.a.fl===void 0&&e.b.fl===void 0&&typeof e.a.v=="number"&&typeof e.b.v=="number"&&"+-*".includes(e.op)){let n=e.op==="+"?e.a.v+e.b.v:e.op==="-"?e.a.v-e.b.v:e.a.v*e.b.v;if(Number.isSafeInteger(n)&&!Object.is(n,-0)){this.at(e),this.op(N.CONST,this.k(n));return}}this.e(e.a),this.e(e.b),this.at(e),this.op(N.BIN,Tn.indexOf(e.op));return;case"Un":if(e.op==="-"&&e.v.k==="Num"&&e.v.fl===void 0&&e.v.v!==0){this.at(e),this.op(N.CONST,this.k(-e.v.v));return}this.e(e.v),this.at(e),this.op(N.UN,{"-":0,"+":1,"~":2,not:3}[e.op]);return;case"Bool":{let n=[];e.v.forEach((s,r)=>{this.e(s),r<e.v.length-1&&(this.at(s),n.push(this.jump(e.op==="and"?N.JFK:N.JTK)))}),this.land(...n);return}case"Cmp":{let n=i=>({Num:i.fl!==void 0?"float":"int",Str:"str",Bytes:"bytes",Tuple:"tuple"})[i.k];if(e.ops.forEach((i,o)=>{if(!i.startsWith("is"))return;let l=[o?e.v[o-1]:e.a,e.v[o]].map(a=>a.k==="Tuple"&&a.v.some(f=>!n(f)&&f.k!=="Const")?null:n(a)).find(Boolean);l&&this.N.warn.push({l:e.l,m:`"${i}" with '${l}' literal. Did you mean "${i==="is"?"==":"!="}"?`})}),this.e(e.a),e.ops.length===1){this.e(e.v[0]),this.at(e),this.op(N.CMP,ii.indexOf(e.ops[0]));return}let s=[];e.ops.forEach((i,o)=>{this.e(e.v[o]);let l=o===e.ops.length-1;l||(this.op(N.DUP),this.op(N.ROT3)),this.at(e),this.op(N.CMP,ii.indexOf(i)),l||s.push(this.jump(N.JFK))});let r=this.jump(N.JMP);this.land(...s),this.op(N.ROT2),this.op(N.POP),this.land(r);return}case"IfExp":{let n=this.cond(e.test,!1);this.e(e.yes);let s=this.jump(N.JMP);this.land(...n),this.e(e.no),this.land(s);return}case"Attr":this.e(e.v),this.at(e),this.op(N.LATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.SUB);return;case"Slice":for(let n of[e.lo,e.hi,e.st])n?this.e(n):this.op(N.CONST,this.k(null));this.op(N.SLICE);return;case"Tuple":this.seq(e.v,N.BTUPLE,e);return;case"List":this.seq(e.v,N.BLIST,e);return;case"Set":this.seq(e.v,e.v.length>2&&e.v.every(n=>["Num","Str","Const","Bytes"].includes(n.k))?N.BSETC:N.BSET,e);return;case"Dict":{if(!e.keys.includes(null)){e.keys.forEach((s,r)=>{this.e(s),this.e(e.v[r])}),this.at(e),this.op(N.BDICT,e.keys.length);return}this.op(N.BDICT,0),e.keys.forEach((s,r)=>{s?(this.e(s),this.e(e.v[r]),this.op(N.MADD,1)):(this.e(e.v[r]),this.at(e.v[r]),this.op(N.DUPDATE))});return}case"Call":return this.call(e);case"Star":this.bad("can't use starred expression here",e);break;case"Walrus":this.e(e.v),this.op(N.DUP);{let n=this.s;n.kind==="comp"&&(n.frees.has(e.id)||n.cells.has(e.id))?this.op(N.SDEREF,this.cells.indexOf(e.id)):this.store(e.id)}return;case"Yield":e.v?this.e(e.v):this.op(N.CONST,this.k(null)),this.at(e),this.op(N.YIELD);return;case"YieldFrom":this.e(e.v),this.at(e),this.op(N.GETITER,1),this.op(N.CONST,this.k(null)),this.op(N.YFROM);return;case"Lambda":return this.fun(e,e.args,"<lambda>",n=>{n.at(e.body),n.op(N.LINE,e.body.l),n.e(e.body),n.op(N.RET)});case"ListComp":case"SetComp":case"DictComp":case"GenExp":return this.comp(e)}throw new Error("expression "+e.k)}fpart(e,n){if(typeof e=="string"){this.at(n),this.op(N.CONST,this.k(e));return}e.eq&&this.op(N.CONST,this.k(e.eq)),this.e(e.v);let s={s:1,r:2,a:3}[e.conv]??0;if(e.eq&&!s&&!e.spec&&(s=2),e.spec){for(let r of e.spec)this.fpart(r,n);this.op(N.BSTR,e.spec.length)}this.at(e.v.l?{l:e.l,c:e.c,el:e.el,ec:e.ec}:n),this.op(N.FMT,s+(e.spec?4:0)),e.eq&&this.op(N.BSTR,2)}call(e){let n=e.f;{let o=n.k==="Const"?{null:"NoneType",true:"bool",false:"bool"}[String(n.v)]:{Num:"int",Str:"str",FStr:"str",Tuple:"tuple",List:"list",Dict:"dict",Set:"set",ListComp:"list",DictComp:"dict",SetComp:"set",Bytes:"bytes"}[n.k];o&&this.N.warn.push({l:e.l,m:`'${n.fl!==void 0?"float":o}' object is not callable; perhaps you missed a comma?`})}let s=!e.args.some(o=>o.k==="Star")&&!e.kws.some(o=>!o.name),r=n.k==="Attr"&&s&&!e.kws.length&&e.args.length<200,i=(r||n.k==="Attr")&&n.al!==e.l?{l:n.al,c:n.ac,el:e.el,ec:e.ec}:e;if(r){this.e(n.v),this.at(n.al!==n.l?{l:n.al,c:n.ac,el:n.el,ec:n.ec}:n),this.op(N.LMETH,this.n(n.a)),e.args.forEach(o=>this.e(o)),this.at(i),this.op(N.CALLM,e.args.length);return}if(this.e(n),s){if(e.args.forEach(o=>this.e(o)),!e.kws.length){this.at(i),this.op(N.CALL,e.args.length);return}e.kws.forEach(o=>this.e(o.v)),this.at(i),this.op(N.CONST,this.k(e.kws.map(o=>o.name))),this.op(N.CALLKW,e.args.length+e.kws.length);return}if(e.args.length===1&&e.args[0].k==="Star")this.op(N.BLIST,0),this.e(e.args[0].v),this.at(e),this.op(N.LEXTEND,1);else{this.op(N.BLIST,0);for(let o of e.args)o.k==="Star"?(this.e(o.v),this.at(e),this.op(N.LEXTEND,1)):(this.e(o),this.op(N.LAPPEND,1))}if(e.kws.length){this.op(N.BDICT,0);for(let o of e.kws)o.name?(this.op(N.BDICT,0),this.op(N.CONST,this.k(o.name)),this.e(o.v),this.op(N.MADD,1),this.at(e),this.op(N.DMERGE)):(this.e(o.v),this.at(e),this.op(N.DMERGE))}this.at(i),this.op(N.CALLEX,e.kws.length?1:0)}comp(e){let n=this.N.map.get(e),s=n.name,r=new t(this.N,n,s,this.q(s),this.file,this);r.first=e.l,r.at(e);let i=s==="<genexpr>";i&&(n.gen=!0);let o={ListComp:N.LAPPEND,SetComp:N.SADD,DictComp:N.MADD}[e.k];i||r.op({ListComp:N.BLIST,SetComp:N.BSET,DictComp:N.BDICT}[e.k],0);let l=c=>{if(c===e.gens.length){r.e(e.item),e.val&&r.e(e.val),r.at(e.item),i?(r.op(N.YIELD),r.op(N.POP)):r.op(o,e.gens.length+1);return}let u=e.gens[c];c?(r.e(u.it),r.op(N.GETITER)):r.op(N.LFAST,0);let d=r.here;r.at(u.it);let g=r.jump(N.FORITER);r.at(u.target),r.t(u.target);let y=u.ifs.flatMap(_=>r.cond(_,!1));l(c+1);for(let _ of y)r.ops[_+1]=r.here;r.op(N.JMP,d),r.land(g)};l(0),i&&r.op(N.CONST,r.k(null)),r.op(N.RET);let a=r.done();a.argc=1;let f=[0].map(c=>[c,r.cells.indexOf(".0")]).filter(c=>c[1]>=0);a.cellargs=f.length?f:null,this.at(e),this.op(N.BTUPLE,0),this.op(N.BDICT,0),this.op(N.BDICT,0),this.closure(a),this.e(e.gens[0].it),this.at(e.gens[0].it),this.op(N.GETITER),this.at(e),this.op(N.CALL,1)}};var $s=t=>W(t).replace(/[^\x00-\x7f]/gu,e=>{let n=e.codePointAt(0);return n<256?"\\x"+n.toString(16).padStart(2,"0"):n<65536?"\\u"+n.toString(16).padStart(4,"0"):"\\U"+n.toString(16).padStart(8,"0")}),Ao=t=>/[\ud800-\udfff]/.test(t)?[...t].length:t.length,Ss=(t,e,n,s)=>{let r=e-Ao(t);if(r<=0)return t;let i=s||" ";return n==="<"?t+i.repeat(r):n==="^"?i.repeat(r>>1)+t+i.repeat(r-(r>>1)):i.repeat(r)+t},ai=(t,e,n=3)=>{let s=/^([0-9a-fA-F]+)(.*)$/s.exec(t);return s?s[1].replace(new RegExp(`\\B(?=([0-9a-fA-F]{${n}})+$)`,"g"),e)+s[2]:t};function gn(t,e){let n=ge(t);if(!n.native){let v=X(n,"__format__");if(v)return Me(ye.vm.callSync(v,[t,e]))}if(t!==null&&typeof t=="object"&&t.fmt)return t.fmt(e);if(e==="")return Me(t);let s=j(t),r=/^(?:([\s\S]|[\ud800-\udbff][\udc00-\udfff])?([<>=^]))?([ +-]?)(z?)(#?)(0?)(\d+)?([,_]?)(?:\.(\d+))?([a-zA-Z%]?)$/.exec(e),i=vt(s);if(typeof s!="string"&&!i&&w("TypeError",`unsupported format string passed to ${n.name}.__format__`),!r){let v=/([^\d.,_]*)$/.exec(e)[1];/\.($|[^\d])/.test(e)&&w("ValueError","Format specifier missing precision"),v.length===1&&/^[<>=^ +\-#0-9.,_]*$/.test(e.slice(0,-1))&&w("ValueError",`Unknown format code '${v}' for object of type '${n.name}'`),w("ValueError",`Invalid format specifier '${e}' for object of type '${n.name}'`)}let[,o,l,a,,f,c,u,d,g,y]=r;u=u?+u:0,c&&!l&&(l="=",o??="0"),c&&!o&&(o="0"),u>1e7&&w("ValueError","Too many decimal digits in format string");let _=()=>w("ValueError",`Unknown format code '${y}' for object of type '${n.name}'`);if(typeof s=="string"){y&&y!=="s"&&_(),a&&w("ValueError",a===" "?"Space not allowed in string format specifier":"Sign not allowed in string format specifier"),l==="="&&!(c&&!r[2])&&w("ValueError","'=' alignment not allowed in string format specifier"),l==="="&&(l="<"),d&&w("ValueError",`Cannot specify '${d}' with 's'.`);let v=s;return g!==void 0&&(v=Ao(v)===v.length?v.slice(0,+g):[...v].slice(0,+g).join("")),Ss(v,u,l??"<",o)}let p=!1,h,b="";if(s instanceof ce||"eEfFgG%".includes(y)&&y!==""){y&&!"eEfFgG%n".includes(y)&&_();let v=bt(s);p=v<0||Object.is(v,-0),h=cl(v,y==="n"?"g":y,g===void 0?null:+g,!!f),(y==="E"||y==="G"||y==="F")&&(h=h.toUpperCase()),d&&(h=ai(h,d))}else{if(y===""&&typeof s=="boolean"&&!u&&!a&&!d)return Me(s);g!==void 0&&w("ValueError","Precision not allowed in integer format specifier");let v=typeof s=="boolean"?+s:s;(y==="s"||y&&!"bcdnoxX".includes(y))&&_(),p=v<0,p&&(v=-v),y==="c"?((p||v>1114111)&&w("OverflowError","%c arg not in range(0x110000)"),h=String.fromCodePoint(Number(v)),l??="<"):"box".includes(y)&&y||y==="X"?(h=ti(v,{b:2,o:8,x:16,X:16}[y]),d===","&&w("ValueError",`Cannot specify ',' with '${y}'.`),d&&(h=ai(h,"_",4)),y==="X"&&(h=h.toUpperCase()),f&&(b="0"+y)):(h=Qr(v),d&&(h=ai(h,d)))}let x=p?"-":a==="+"?"+":a===" "?" ":"";if((l??">")==="="){if(d&&o==="0"&&u){let v=u-x.length-b.length;for(;Ao(h)<v;)h=h.replace(/^([0-9a-fA-F,_]+)/,C=>{let z=C.replace(/[,_]/g,"");return ai("0"+z,d,"boxX".includes(y)&&y?4:3)});return x+b+h}return x+b+Ss(h,u-x.length-b.length,">",o||" ")}return Ss(x+b+h,u,l??">",o)}function Oo(t,e,n=!1){let s=e instanceof D,r=e instanceof G?e.a:[e],i=0,o=s,l=()=>(i>=r.length&&w("TypeError","not enough arguments for format string"),r[i++]),a="",f=0,c=/%(?:\(([^)]*)\))?([-+ #0]*)(\*|\d+)?(?:\.(\*|\d+))?[hlL]?([\s\S])?/g,u;for(;u=c.exec(t);){a+=t.slice(f,u.index),f=c.lastIndex;let[,d,g,y,_,p]=u;if(p===void 0&&w("ValueError","incomplete format"),p==="%"){a+="%";continue}y==="*"&&(y=l()),_==="*"&&(_=l());let h;d!==void 0?(s||w("TypeError","format requires a mapping"),h=e.get(d),h===void 0&&w("KeyError",d),o=!0):h=(s&&r.length===1&&i===0,l());let b=g.includes("-"),m=g.includes("0")&&!b,x=g.includes("+")?"+":g.includes(" ")?" ":"",v;if(p==="s"||p==="r"||p==="a")v=n&&(h instanceof V||h instanceof he)?He(h.b):p==="s"?Me(h):p==="r"?W(h):$s(h),_!==void 0&&(v=v.slice(0,+_)),v=Ss(v,+(y??0),b?"<":">");else if(p==="c")v=typeof h=="string"?h:de(h)?String.fromCodePoint(Number(h)):w("TypeError","%c requires int or char"),v=Ss(v,+(y??0),b?"<":">");else if("diuxXo".includes(p)){let S=j(h);if((!vt(S)||S instanceof ce&&"xXo".includes(p))&&w("TypeError","xXo".includes(p)?`%${p} format: an integer is required, not ${R(h)}`:`%${p} format: a real number is required, not ${R(h)}`),S instanceof ce&&(S=Cn(S.v)),v=gn(S,`${b?"<":m?"":">"}${x}${g.includes("#")?"#":""}${m&&_===void 0?"0":""}${y??""}${"xXo".includes(p)?p:"d"}`),_!==void 0){let C=gn(S,`${x}${"xXo".includes(p)?p:"d"}`),z=/^([+\- ]?)(.*)$/.exec(C);v=Ss(z[1]+z[2].padStart(+_,"0"),+(y??0),b?"<":">")}}else if("eEfFgG".includes(p)){let S=j(h);vt(S)||w("TypeError",`must be real number, not ${R(h)}`),v=gn(S,`${b?"<":m?"":">"}${x}${g.includes("#")?"#":""}${m?"0":""}${y??""}.${_??6}${p}`)}else w("ValueError",`unsupported format character '${p}' (0x${p.charCodeAt(0).toString(16)}) at index ${c.lastIndex-1}`);a+=v}return i<r.length&&!o&&w("TypeError","not all arguments converted during string formatting"),a+t.slice(f)}function Co(t,e,n,s){let r=0,i=!1,o=(a,f)=>{let c="";for(let u=0;u<a.length;){let d=a[u];if(d==="{"){if(a[u+1]==="{"){c+="{",u+=2;continue}let g=1,y=u+1;for(;y<a.length&&g;y++)a[y]==="{"?g++:a[y]==="}"&&g--;g&&w("ValueError",u+1>=a.length?"Single '{' encountered in format string":"expected '}' before end of string"),c+=l(a.slice(u+1,y-1),f),u=y}else if(d==="}"){if(a[u+1]==="}"){c+="}",u+=2;continue}w("ValueError","Single '}' encountered in format string")}else{let g=u;for(;g<a.length&&a[g]!=="{"&&a[g]!=="}";)g++;c+=a.slice(u,g),u=g}}return c},l=(a,f)=>{f>1&&w("ValueError","Max string recursion exceeded");let c=/^((?:\[[^\]]*\]|[^!:[])*)(?:!([^:]*))?(?::([\s\S]*))?$/.exec(a);c||w("ValueError","expected '}' before end of string");let u=/^([^.[]*)((?:\.[^.[]+|\[[^\]]+\])*)$/.exec(c[1]);u||w("ValueError","Only '.' or '[' may follow ']' in format field specifier");let d;u[1]===""?(i&&w("ValueError","cannot switch from manual field specification to automatic field numbering"),d=n[r++],d===void 0&&w("IndexError",`Replacement index ${r-1} out of range for positional args tuple`)):/^\d+$/.test(u[1])?(r&&w("ValueError","cannot switch from automatic field numbering to manual field specification"),i=!0,d=n[+u[1]],d===void 0&&w("IndexError",`Replacement index ${+u[1]} out of range for positional args tuple`)):(d=s?.get(u[1]),d===void 0&&w("KeyError",u[1]));for(let g of u[2].match(/\.[^.[]+|\[[^\]]+\]/g)??[])d=g[0]==="."?t.getattr(d,g.slice(1)):t.getitem(d,/^\[\d+\]$/.test(g)?+g.slice(1,-1):g.slice(1,-1));return c[2]!==void 0&&(c[2]==="r"?d=W(d):c[2]==="s"?d=Me(d):c[2]==="a"?d=$s(d):w("ValueError",c[2]?`Unknown conversion specifier '${c[2]}'`:"end of string while looking for conversion specifier")),gn(d,c[3]?o(c[3],f+1):"")};return o(e,0)}var Is=/[\ud800-\udfff]/,Vn=t=>Is.test(t)?[...t]:t,js=t=>Is.test(t)?[...t].length:t.length,ee=(t,e)=>{if(typeof t=="number")return t;if(typeof t=="boolean")return+t;let n=j(t);if(typeof n=="number")return n;if(typeof n=="bigint")return n>0n?9007199254740991:-9007199254740991;let s=X(ge(t),"__index__");if(s)return ee(ye.vm.callSync(s,[t]));w("TypeError",e??`'${R(t)}' object cannot be interpreted as an integer`)};function Wn(t,e){let n=t.step===null?1:ee(t.step,"slice indices must be integers or None or have an __index__ method");n===0&&w("ValueError","slice step cannot be zero");let s=(r,i,o,l)=>{if(r===null)return i;let a=ee(r,"slice indices must be integers or None or have an __index__ method");return a<0&&(a+=e),a<o?o:a>l?l:a};return n>0?[s(t.start,0,0,e),s(t.stop,e,0,e),n]:[s(t.start,e-1,-1,e-1),s(t.stop,-1,-1,e-1),n]}function hr(t,e){let[n,s,r]=Wn(e,t.length);if(r===1)return t.slice(n,Math.max(n,s));let i=[];if(r>0)for(let o=n;o<s;o+=r)i.push(t[o]);else for(let o=n;o>s;o+=r)i.push(t[o]);return typeof t=="string"?i.join(""):t instanceof Uint8Array?Uint8Array.from(i):i}var fi=(t,e)=>{e=Math.max(0,e),t.length*e>6e7&&w("MemoryError","");let n=[];for(let s=0;s<e;s++)for(let r=0;r<t.length;r++)n.push(t[r]);return n},Sl=(t,e)=>{let n=new Uint8Array(t.length+e.length);return n.set(t),n.set(e,t.length),n},ci={"|":(t,e)=>{let n=new le(t.fz);for(let s of t.m.values())n.add(s);for(let s of e.m.values())n.add(s);return n},"&":(t,e)=>{let n=new le(t.fz),[s,r]=t.size<=e.size?[t,e]:[e,t];for(let[i,o]of s.m)r.m.has(i)&&n.m.set(i,o);return n},"-":(t,e)=>{let n=new le(t.fz);for(let[s,r]of t.m)e.m.has(s)||n.m.set(s,r);return n},"^":(t,e)=>{let n=new le(t.fz);for(let[s,r]of t.m)e.m.has(s)||n.m.set(s,r);for(let[s,r]of e.m)t.m.has(s)||n.m.set(s,r);return n}},Ps=(t,e,n)=>ci[t](e,n);function Kn(t,e,n){let s=Tn[t];if(typeof e=="boolean"&&typeof n=="boolean"&&"&|^".includes(s))return s==="&"?e&&n:s==="|"?e||n:e!==n;if(de(e)&&de(n))switch(typeof e=="boolean"&&(e=+e),typeof n=="boolean"&&(n=+n),t){case 0:return Un(e,n);case 1:return Bn(e,n);case 2:return ks(e,n);case 3:return sl(e,n);case 4:return vs(e,n);case 5:return or(e,n);case 6:return Yr(e,n);case 7:return rl(e,n);case 8:return il(e,n);case 9:return ol(e,n);case 10:return al(e,n);case 11:return ll(e,n);default:return}if(vt(e)&&vt(n)){let r=bt(e),i=bt(n);switch(t){case 0:return Z(r+i);case 1:return Z(r-i);case 2:return Z(r*i);case 3:return i===0&&w("ZeroDivisionError",(de(n)||de(e),"float division by zero")),Z(r/i);case 4:return Z(Zr(r,i));case 5:return Z(ar(r,i));case 6:return Z(fl(r,i));default:return}}if(typeof e=="string"){if(t===0){if(typeof n=="string")return e.length+n.length>53687e4&&w("MemoryError",""),e+n;w("TypeError",`can only concatenate str (not "${R(n)}") to str`)}if(t===5)return Oo(e,n);if(t===2&&de(n)){let r=Math.max(0,ee(n));return e.length*r>53687e4&&w("MemoryError",""),e.repeat(r)}t===2&&w("TypeError",`can't multiply sequence by non-int of type '${R(n)}'`);return}if(typeof n=="string"&&de(e)&&t===2)return Kn(2,n,e);if(e===null||typeof e!="object"){if(t===2&&n!==null&&typeof n=="object"&&de(e)&&(n instanceof ue||n instanceof G||n instanceof V||n instanceof he))return Kn(2,n,e);if(e!==null||!(n instanceof H||n instanceof kt)||t!==10)return}if(e instanceof ue){if(t===0){if(n instanceof ue)return se(e.a.concat(n.a));w("TypeError",`can only concatenate list (not "${R(n)}") to list`)}if(t===2){if(de(n))return se(fi(e.a,ee(n)));w("TypeError",`can't multiply sequence by non-int of type '${R(n)}'`)}return}if(e instanceof G){if(t===0){if(n instanceof G)return new G(e.a.concat(n.a));w("TypeError",`can only concatenate tuple (not "${R(n)}") to tuple`)}if(t===2){if(de(n))return new G(fi(e.a,ee(n)));w("TypeError",`can't multiply sequence by non-int of type '${R(n)}'`)}return}if(e instanceof V||e instanceof he){let r=e.constructor;if(t===0){if(n instanceof V||n instanceof he)return new r(Sl(e.b,n.b));w("TypeError",`can't concat ${R(n)} to ${R(e)}`)}return t===2&&de(n)?new r(Uint8Array.from(fi(e.b,ee(n)))):t===5?new r(new TextEncoder().encode(Oo(String.fromCharCode(...e.b),n,!0))):void 0}if(t>=9&&t<=11||t===1){let r=s;if(e instanceof le&&n instanceof le)return ci[r](e,n);if(e instanceof nt&&e.k!=="values"&&(n instanceof le||n instanceof nt)||e instanceof le&&n instanceof nt){let i=o=>o instanceof le?o:le.from(Nn(o));return ci[r](i(e),i(n))}if(t===10&&e instanceof D&&n instanceof D){let i=e.copy();for(let[o,l]of n.items())i.set(o,l);return i}if(t===10&&(e instanceof H||e instanceof kt||e===null)){let i=o=>o instanceof kt&&o.o?.rep?.()==="Union"?o.a:[o];return new kt({rep:()=>"Union",cls:k.type},[...i(e),...i(n)])}}}var Lo=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor","matmul"];function*nn(t,e,n,s,r){let i=ge(n),o=ge(s);if(r){let a=X(i,`__i${Lo[e]}__`);if(a){let f=yield*t.callG(a,[n,s]);if(f!==yt)return f}else{let f=Zc(e,n,s);if(f!==void 0)return f;if(n instanceof ue&&e===0)return n.a.push(...yield*t.toArr(s)),n}}if(!i.native||!o.native){let a=X(i,`__${Lo[e]}__`),f=X(o,`__r${Lo[e]}__`),c=f&&i!==o&&Oe(o,i);if(c){let u=yield*t.callG(f,[s,n]);if(u!==yt)return u}if(a){let u=yield*t.callG(a,[n,s]);if(u!==yt)return u}if(f&&!c&&i!==o){let u=yield*t.callG(f,[s,n]);if(u!==yt)return u}}let l=!i.native&&i.alloc===k.object.alloc&&n.v===void 0||!o.native&&s.v===void 0&&s instanceof _e?void 0:Kn(e,j(n),j(s));if(l!==void 0)return l;w("TypeError",`unsupported operand type(s) for ${Tn[e]==="**"?"** or pow()":Tn[e]}${r&&Tn[e]!=="**"?"=":""}: '${R(n)}' and '${R(s)}'`)}function Zc(t,e,n){if(e instanceof ue){if(t===0){if(n instanceof ue||n instanceof G){let s=n.a,r=s.length;for(let i=0;i<r;i++)e.a.push(s[i]);return e}return}if(t===2&&de(n))return e.a=fi(e.a,ee(n)),e}else{if(e instanceof le&&!e.fz&&n instanceof le&&(t===1||t>=9&&t<=11))return e.m=new Map(ci[Tn[t]](e,n).m),e.o=null,e;if(e instanceof D&&t===10&&n instanceof D){for(let[s,r]of n.items())e.set(s,r);return e}else if(e instanceof he&&t===0&&(n instanceof V||n instanceof he))return e.b=Sl(e.b,n.b),e}}var Be=Symbol("tail");function Sn(t,e,n){if(typeof e=="string"){if(typeof n=="number"){let s=Vn(e),r=s[n<0?n+s.length:n];return r===void 0&&w("IndexError","string index out of range"),r}if(n instanceof wt){let s=Vn(e),r=hr(s,n);return typeof r=="string"?r:r.join("")}if(typeof n=="boolean")return Sn(t,e,+n);if(de(j(n)))return Sn(t,e,Number(j(n)));w("TypeError",`string indices must be integers, not '${R(n)}'`)}if(e!==null&&typeof e=="object"){if(!e.cls.native){let s=X(e.cls,"__getitem__");if(s)return t.tail=[s,[e,n]],Be}if(e instanceof ue||e instanceof G){let s=e.a;if(typeof n=="number"){let r=s[n<0?n+s.length:n];return r===void 0&&w("IndexError",`${e instanceof ue?"list":"tuple"} index out of range`),r}if(n instanceof wt)return e instanceof ue?se(hr(s,n)):new G(hr(s,n));if(de(j(n))||X(ge(n),"__index__"))return Sn(t,e,ee(n));w("TypeError",`${e instanceof ue?"list":"tuple"} indices must be integers or slices, not ${R(n)}`)}if(e instanceof D){let s=e.get(n);if(s!==void 0)return s;let r=X(e.cls,"__missing__");if(r)return t.tail=[r,[e,n]],Be;w("KeyError",n)}if(e instanceof V||e instanceof he){if(n instanceof wt)return new e.constructor(hr(e.b,n));let s=ee(n,`byte indices must be integers or slices, not ${R(n)}`),r=e.b[s<0?s+e.b.length:s];return r===void 0&&w("IndexError",e instanceof V?"index out of range":"bytearray index out of range"),r}if(e instanceof ft){if(n instanceof wt){let[r,i,o]=Wn(n,e.n);return new ft(e.start+r*e.step,e.start+i*e.step,e.step*o)}let s=ee(n,`range indices must be integers or slices, not ${R(n)}`);return s<0&&(s+=e.n),(s<0||s>=e.n)&&w("IndexError","range object index out of range"),e.at(s)}if(e.getitem)return e.getitem(n);if(e instanceof H){let s=e.cls!==k.type&&X(e.cls,"__getitem__");if(s)return t.tail=[s,[e,n]],Be;let r=ze(e,"__class_getitem__");if(r)return t.tail=[r.f??r,[e,n]],Be;if([k.list,k.dict,k.tuple,k.set,k.frozenset,k.type].includes(e)||e.generic)return new kt(e,n instanceof G?n.a:[n]);w("TypeError",`type '${e.name}' is not subscriptable`)}if(e.v!==void 0&&e instanceof _e)return Sn(t,e.v,n)}w("TypeError",`'${R(e)}' object is not subscriptable`)}function ns(t,e,n,s){if(e!==null&&typeof e=="object"){if(!e.cls.native){let r=X(e.cls,"__setitem__");if(r)return t.tail=[r,[e,n,s]],Be}if(e instanceof ue){if(n instanceof wt){let i=ye.vm.arr(s,"can only assign an iterable"),[o,l,a]=Wn(n,e.a.length);if(a===1)e.a=[...e.a.slice(0,o),...i,...e.a.slice(Math.max(o,l))];else{let f=[];for(let c=o;a>0?c<l:c>l;c+=a)f.push(c);f.length!==i.length&&w("ValueError",`attempt to assign sequence of size ${i.length} to extended slice of size ${f.length}`),f.forEach((c,u)=>{e.a[c]=i[u]})}return null}let r=ee(n,`list indices must be integers or slices, not ${R(n)}`);return r<0&&(r+=e.a.length),(r<0||r>=e.a.length)&&w("IndexError","list assignment index out of range"),e.a[r]=s,null}if(e instanceof D)return e.set(n,s),null;if(e instanceof he){if(n instanceof wt){let o=s instanceof V||s instanceof he?[...s.b]:ye.vm.arr(s),[l,a]=Wn(n,e.b.length);return e.b=Uint8Array.from([...e.b.slice(0,l),...o,...e.b.slice(Math.max(l,a))]),null}let r=ee(n);r<0&&(r+=e.b.length),(r<0||r>=e.b.length)&&w("IndexError","bytearray index out of range");let i=ee(s);return(i<0||i>255)&&w("ValueError","byte must be in range(0, 256)"),e.b[r]=i,null}if(e.setitem)return e.setitem(n,s),null}w("TypeError",`'${R(e)}' object does not support item assignment`)}function As(t,e,n){if(e!==null&&typeof e=="object"){let s=X(e.cls,"__delitem__");if(s)return t.tail=[s,[e,n]],Be;if(e instanceof D)return e.del(n)||w("KeyError",n),null;if(e instanceof ue){if(n instanceof wt){let[i,o,l]=Wn(n,e.a.length),a=new Set;for(let f=i;l>0?f<o:f>o;f+=l)a.add(f);return e.a=e.a.filter((f,c)=>!a.has(c)),null}let r=ee(n,`list indices must be integers or slices, not ${R(n)}`);return r<0&&(r+=e.a.length),(r<0||r>=e.a.length)&&w("IndexError","list assignment index out of range"),e.a.splice(r,1),null}if(e instanceof he){let r=[...e.b];if(n instanceof wt){let[i,o]=Wn(n,r.length);r.splice(i,Math.max(0,o-i))}else r.splice(ee(n)<0?ee(n)+r.length:ee(n),1);return e.b=Uint8Array.from(r),null}if(e.delitem)return e.delitem(n),null}w("TypeError",`'${R(e)}' object doesn't support item deletion`)}function $n(t,e,n){if(typeof e=="string"){let s=j(n);return typeof s!="string"&&w("TypeError",`'in <string>' requires string as left operand, not ${R(n)}`),e.includes(s)}if((e===null||typeof e!="object")&&w("TypeError",`argument of type '${R(e)}' is not iterable`),!e.cls.native){let s=X(e.cls,"__contains__");if(s)return J(t.callSync(s,[e,n]))}if(e instanceof ue||e instanceof G){if(typeof n=="string"){for(let s of e.a)if(s===n||typeof s=="object"&&s!==null&&Fe(s,n))return!0;return!1}for(let s of e.a)if(s===n||Fe(s,n))return!0;return!1}if(e instanceof D||e instanceof le)return e.has(n);if(e instanceof nt)return $o(e,n);if(e instanceof V||e instanceof he){if(de(n)){let s=ee(n);return(s<0||s>255)&&w("ValueError","byte must be in range(0, 256)"),e.b.includes(s)}return n instanceof V||n instanceof he||w("TypeError",`a bytes-like object is required, not '${R(n)}'`),String.fromCharCode(...e.b).includes(String.fromCharCode(...n.b))}if(e instanceof ft){if(n instanceof ce&&Number.isInteger(n.v)&&(n=n.v),!de(n))return!1;let s=Number(n);if(e.n===0)return!1;let r=(s-e.start)/e.step;return Number.isInteger(r)&&r>=0&&r<e.n}if(e.contains)return e.contains(n);if(e.v!==void 0&&e instanceof _e)return $n(t,e.v,n)}function _r(t,e){if(t===3)return!J(e);let n=typeof e=="boolean"?+e:j(e);if(t===0){if(typeof n=="number")return n===0?0:-n;if(typeof n=="bigint")return De(-n);if(n instanceof ce)return Z(-n.v)}else if(t===1){if(vt(n))return n}else if(de(n))return typeof n=="number"&&Math.abs(n)<2147483648?~n:De(~xe(n))}function Hn(t){if(typeof t=="string")return js(t);if(!(t===null||typeof t!="object")){if(!t.cls.native){let e=X(t.cls,"__len__");if(e){let n=ye.vm.callSync(e,[t]);return de(n)||w("TypeError",`'${R(n)}' object cannot be interpreted as an integer`),n<0&&w("ValueError","__len__() should return >= 0"),n}}if(t instanceof ue||t instanceof G)return t.a.length;if(t instanceof D||t instanceof le)return t.size;if(t instanceof V||t instanceof he)return t.b.length;if(t instanceof ft)return t.n;if(t instanceof nt)return t.dict.size;if(t.len)return t.len();if(t.v!==void 0&&t instanceof _e)return Hn(t.v)}}var li=(t,e,n)=>{let s=t.m.values(),r=t.size,i=!1;return new Se(()=>{if(i)return F;t.size!==r&&(i=!0,w("RuntimeError",t instanceof le?"Set changed size during iteration":"dictionary changed size during iteration"));let o=s.next();return o.done?(i=!0,F):e(o.value)},n)};function Os(t,e){if(typeof e=="string"){let n=Vn(e),s=0;return new Se(()=>s<n.length?n[s++]:F,"str_ascii_iterator")}if((e===null||typeof e!="object")&&w("TypeError",`'${R(e)}' object is not iterable`),e instanceof Se||e instanceof Ot)return e;if(!e.cls.native){let n=X(e.cls,"__iter__");if(n){let s=t.callSync(n,[e]);return s instanceof Se||s instanceof Ot||s&&typeof s=="object"&&(ze(s.cls,"__next__")||s.nx)||w("TypeError",`iter() returned non-iterator of type '${R(s)}'`),s}if(n===null&&w("TypeError",`'${R(e)}' object is not iterable`),e instanceof _e&&X(e.cls,"__getitem__")){let s=0,r=ze(e.cls,"__getitem__");return new Se(()=>{try{return t.callSync(r,[e,s++])}catch(i){if(i instanceof B&&(Oe(i.exc.cls,k.IndexError)||Oe(i.exc.cls,k.StopIteration)))return F;throw i}},"iterator")}}if(e instanceof ue){let n=0;return new Se(()=>n<e.a.length?e.a[n++]:(n=1/0,F),"list_iterator")}if(e instanceof G){let n=e.a,s=0;return new Se(()=>s<n.length?n[s++]:F,"tuple_iterator")}if(e instanceof ft){let{start:n,step:s,n:r}=e,i=0;return new Se(()=>i<r?n+s*i++:F,"range_iterator")}if(e instanceof D)return li(e,n=>n[0],"dict_keyiterator");if(e instanceof le){let n=e.order(),s=e.size,r=0;return new Se(()=>(e.size!==s&&r<n.length&&w("RuntimeError","Set changed size during iteration"),r<n.length?n[r++]:F),"set_iterator")}if(e instanceof nt)return e.k==="keys"?li(e.dict,n=>n[0],"dict_keyiterator"):e.k==="values"?li(e.dict,n=>n[1],"dict_valueiterator"):li(e.dict,n=>new G([n[0],n[1]]),"dict_itemiterator");if(e instanceof V||e instanceof he){let n=0;return new Se(()=>n<e.b.length?e.b[n++]:F,"bytes_iterator")}if(e.iter)return e.iter();if(e.nx)return e;if(e instanceof H&&e.cls!==k.type){let n=X(e.cls,"__iter__");if(n)return t.callSync(n,[e])}if(e.v!==void 0&&e instanceof _e)return Os(t,e.v);w("TypeError",`'${e instanceof H?"type":R(e)}' object is not iterable`)}function Gt(t){if(t!==null){if(typeof t=="string")return typeof Vn(t)=="string"?t.split(""):Vn(t);if(typeof t=="object"&&!(!t.cls?.native&&t.cls&&X(t.cls,"__iter__"))){if(t instanceof ue||t instanceof G)return t.a;if(t instanceof D)return t.keys();if(t instanceof le)return t.order();if(t instanceof nt)return Nn(t);if(t instanceof V||t instanceof he)return Array.from(t.b);if(t instanceof ft&&t.n<1e6){let e=new Array(t.n);for(let n=0;n<t.n;n++)e[n]=t.start+t.step*n;return e}}}}var mr=class{constructor(e,n,s){this.f=e,this.a=n,this.kw=s}},ss=class{constructor(e,n,s){this.gen=e,this.val=n,this.exc=s}},Xe=class{constructor(e){Object.assign(this,e)}},Xn=Symbol("tick"),rs=class{constructor(e,n){this.code=e,this.pc=0,this.sp=0,this.S=[],this.L=null,this.C=null,this.G=n,this.N=null,this.B=null,this.H=null,this.back=null,this.mode=0,this.jt=0,this.retv=void 0,this.g=void 0,this.inp=void 0,this.exc=null,this.gen=null,this.base=!1,this.depth=0,this.fn=null,this.line=0,this.req=void 0}},ie=(t,e,n,s,r)=>new Ie(t,s,{min:e,max:n??e,...r}),Qc=new Set(["int","print","open","round","pow","compile"]);function at(t,e,n,s={}){let r=[],i=!1,o=0,l=-1,a=-1;for(let g of e.split(/\s+/).filter(Boolean)){if(g==="/"){o=r.length;continue}if(g==="*"){i=!0;continue}if(g.startsWith("**")){a=r.length,r.push({n:g.slice(2)});continue}if(g[0]==="*"){l=r.length,r.push({n:g.slice(1)}),i=!0;continue}let[y,_]=g.split("=");r.push({n:y,kwo:i,d:_===void 0?void 0:_ in s?s[_]:{None:null,True:!0,False:!1}[_]??(_==="None"?null:/^-?\d+$/.test(_)?+_:_==="''"?"":_==="' '"?" ":_),opt:_!==void 0})}let f=r.map((g,y)=>y).filter(g=>!r[g].kwo&&g!==l&&g!==a),c=(g,y)=>{let _=new Array(r.length).fill(void 0);g.length>f.length&&l<0&&w("TypeError",f.length?`${t}() takes ${r.some(p=>p.opt)?"at most":"exactly"} ${f.length} argument${f.length>1?"s":""} (${g.length} given)`:`${t}() takes no positional arguments`);for(let p=0;p<f.length&&p<g.length;p++)_[f[p]]=g[p];if(l>=0&&(_[l]=g.slice(f.length)),a>=0&&(_[a]=new D),y)for(let[p,h]of y.items()){let b=r.findIndex((m,x)=>m.n===p&&x>=o&&x!==l&&x!==a);if(b<0){a<0&&w("TypeError",Qc.has(t)?`'${p}' is an invalid keyword argument for ${t}()`:`${t}() got an unexpected keyword argument '${p}'`),_[a].set(p,h);continue}_[b]!==void 0&&w("TypeError",`argument for ${t}() given by name ('${p}') and position (${f.indexOf(b)+1})`),_[b]=h}for(let p=0;p<r.length;p++)_[p]===void 0&&(r[p].opt?_[p]=r[p].d:p!==l&&p!==a&&w("TypeError",`${t}() missing required argument '${r[p].n}' (pos ${p+1})`));return _},u=n.constructor.name==="GeneratorFunction";return new Ie(t,u?function*(g,y,_){return yield*n(c(g,y),_)}:(g,y,_)=>n(c(g,y),_),{kw:!0})}var Ro=t=>`${t} argument${t===1?"":"s"}`,$l=t=>t.map(e=>`'${e}'`).reduce((e,n,s,r)=>s===0?n:s===r.length-1?r.length>2?`${e}, and ${n}`:`${e} and ${n}`:`${e}, ${n}`,""),ui=class{constructor(e){this.host=e,this.th=null,this.threads=[],this.tail=null,this.nf=null,this.n=1e3,this.deadline=1/0,this.dbg=null,this.nest=0,this.maxdepth=1e3,this.seed=1,this.builtins=null,this.modules=new D,this.path=new ue([]),this.steps=0,this.warned=new Set}attr(e,n){if(e instanceof H)return this.cattr(e,n);if(e instanceof mn){let l=ge(e.o)===e.o?.cls&&e.o instanceof H&&Oe(e.o,e.c)?e.o.mro:ge(e.o).mro;for(let a=l.indexOf(e.c)+1;a<l.length;a++){let f=l[a].d.m.get(n);if(f)return this.bind(f[1],e.o,ge(e.o))}return}let s=ge(e),r=ze(s,n);if(r!=null&&r instanceof At)return r.g===null&&w("AttributeError",`property '${n}' of '${s.name}' object has no getter`),this.tail=[r.g,[e]],Be;let i=e!==null&&typeof e=="object";if(i&&r instanceof _e&&X(r.cls,"__set__")&&X(r.cls,"__get__"))return this.tail=[ze(r.cls,"__get__"),[r,e,s]],Be;if(i&&e.d instanceof D){let l=e.d.m.get(n);if(l!==void 0)return l[1]}if(r!==void 0)return this.bind(r,e,s);if(e instanceof Ae&&e.f instanceof $e&&e.f.d instanceof D){let l=e.f.d.m.get(n);if(l!==void 0)return l[1]}let o=this.special(e,n,s);if(o!==void 0)return o;if(!s.native){let l=X(s,"__getattr__");if(l)return this.tail=[l,[e,n]],Be}}bind(e,n,s){if(e instanceof $e)return new Ae(n,e);if(e instanceof Ie)return e.stat||!e.owner?e:new Ae(n,e);if(e instanceof Bt)return e.f;if(e instanceof _n)return new Ae(s,e.f);if(e instanceof At&&e.g)return this.tail=[e.g,[n]],Be;if(e instanceof _e){let r=X(e.cls,"__get__");if(r)return this.tail=[r,[e,n,s]],Be}return e}special(e,n,s){if(n==="__class__")return s;for(let r of s.mro)if(r.gs&&Object.hasOwn(r.gs,n))return r.gs[n](e);if(n==="__dict__")return e instanceof Ue?e.d:e!==null&&typeof e=="object"&&(!s.native||e.d)?e.d??=new D:void 0;if(n==="__doc__")return ze(s,"__doc__")??null;if(n==="__module__"&&!(e instanceof $e))return s.mod}cattr(e,n){let s=e.cls!==k.type?ze(e.cls,n):void 0;if(s instanceof At)return this.tail=[s.g,[e]],Be;let r=ze(e,n);if(r!==void 0)return r instanceof Bt?r.f:r instanceof _n?new Ae(e,r.f):r instanceof Ie&&r.cm?new Ae(e,r):r instanceof _e&&X(r.cls,"__get__")?(this.tail=[ze(r.cls,"__get__"),[r,null,e]],Be):r;switch(n){case"__name__":return e.name;case"__qualname__":return e.qual;case"__module__":return e.mod;case"__mro__":return new G([...e.mro]);case"__bases__":return new G([...e.bases]);case"__base__":return e.bases[0]??null;case"__dict__":return e.d;case"__doc__":return null;case"__class__":return e.cls;case"__annotations__":{let l=e.d.get(n);if(!l){if(e.native)return;l=new D,e.d.set(n,l)}return l}case"mro":return ie("mro",0,0,()=>new ue([...e.mro]));case"__subclasses__":return ie("__subclasses__",0,0,()=>new ue([...e.subs??[]]));case"__abstractmethods__":return e.abs?le.from(e.abs,!0):void 0}if(s!==void 0)return this.bind(s,e,e.cls);let i=ze(k.type,n);if(i!==void 0)return this.bind(i,e,e.cls);let o=e.cls!==k.type&&X(e.cls,"__getattr__");if(o)return this.tail=[o,[e,n]],Be}noattr(e,n){let s=e instanceof Ue?`module '${e.name}' has no attribute '${n}'`:e instanceof H?`type object '${e.name}' has no attribute '${n}'`:`'${e instanceof mn?"super":R(e)}' object has no attribute '${n}'`,r=ke("AttributeError",e instanceof Ue&&e.loading&&e.d.get("__file__")?`partially initialized module '${e.name}' has no attribute '${n}' (most likely due to a circular import)`:s);throw r.an=n,r.ao=e,new B(r)}getattr(e,n,s){let r=this.attr(e,n);if(r===Be){let[i,o]=this.tail;if(s===void 0)return this.callSync(i,o);try{return this.callSync(i,o)}catch(l){if(l instanceof B&&Oe(l.exc.cls,k.AttributeError))return s;throw l}}if(r===void 0){if(s!==void 0)return s;this.noattr(e,n)}return r}setattr(e,n,s){if(e instanceof H){e.native&&w("TypeError",`cannot set '${n}' attribute of immutable type '${e.name}'`);let i=e.cls!==k.type&&X(e.cls,"__setattr__");return i?(this.tail=[i,[e,n,s]],Be):(n==="__name__"?e.name=s:n==="__qualname__"?e.qual=s:n==="__module__"&&(e.mod=s),e.d.set(n,s),ye.ver++,null)}let r=ge(e);if(!r.native){let i=X(r,"__setattr__");if(i)return this.tail=[i,[e,n,s]],Be}return this.setraw(e,n,s,r)}setraw(e,n,s,r=ge(e)){let i=ze(r,n);if(i instanceof At)return i.s===null&&w("AttributeError",`property '${n}' of '${r.name}' object has no setter`),this.tail=[i.s,[e,s]],Be;if(i instanceof _e&&X(i.cls,"__set__"))return this.tail=[ze(i.cls,"__set__"),[i,e,s]],Be;if(n==="__class__"&&e instanceof _e)return e.cls=s,null;for(let o of r.mro)if(o.ss&&Object.hasOwn(o.ss,n))return o.ss[n](e,s),null;return(e===null||typeof e!="object"||(r.native||r.kit)&&!(e instanceof Ue||e instanceof $e||e instanceof st||e.free))&&(i!==void 0&&!(i instanceof _e)&&w("AttributeError",`'${r.name}' object attribute '${n}' is read-only`),this.noattr(e,n)),r.slots&&!r.slots.has(n)&&this.noattr(e,n),(e.d??=new D).set(n,s),null}delattr(e,n){if(e instanceof H)return e.d.del(n)||this.noattr(e,n),ye.ver++,null;let s=ge(e),r=X(s,"__delattr__");if(r)return this.tail=[r,[e,n]],Be;let i=ze(s,n);return i instanceof At?(i.del||w("AttributeError",`property '${n}' of '${s.name}' object has no deleter`),this.tail=[i.del,[e]],Be):((e===null||typeof e!="object"||!e.d||!e.d.del(n))&&this.noattr(e,n),null)}getitem(e,n){let s=Sn(this,e,n);return s===Be?this.callSync(...this.tail):s}setitem(e,n,s){let r=ns(this,e,n,s);return r===Be?this.callSync(...this.tail):r}enter(e,n,s){if(e instanceof $e){let i=this.frame(e,n,s);if(e.code.gen){let o=new Ot(i,e.name,e.qual);return i.gen=o,o}this.nf=i;return}if(e instanceof Ie)return this.native(e,n,s);if(e instanceof Ae)return n.unshift(e.self),this.enter(e.f,n,s);if(e instanceof H)return this.construct(e,n,s);if(e instanceof kt)return this.enter(e.o,n,s);if(e instanceof Bt)return this.enter(e.f,n,s);let r=e!==null&&typeof e=="object"?X(e.cls,"__call__"):void 0;if(r)return this.enter(r,[e,...n],s);if(e?.call)return this.native(e.call,n,s);w("TypeError",`'${R(e)}' object is not callable`)}native(e,n,s){let r=n.length;if(s!=null&&s.size&&!e.kw&&w("TypeError",`${e.owner&&!e.stat?e.owner.name+".":""}${e.name}() takes no keyword arguments`),r<e.min||r>e.max){let o=e.owner&&!e.stat?1:0,l=r-o,a=e.min-o,f=e.max-o,c=o?`${e.owner.name}.${e.name}`:e.name;o&&r===0&&w("TypeError",`unbound method ${c}() needs an argument`),f===0&&w("TypeError",`${c}() takes no arguments (${l} given)`),a===f&&w("TypeError",f===1?`${c}() takes exactly one argument (${l} given)`:`${e.name} expected ${Ro(f)}, got ${l}`),w("TypeError",l<a?`${e.name} expected at least ${Ro(a)}, got ${l}`:`${e.name} expected at most ${Ro(f)}, got ${l}`)}let i=e.f(n,s,this);return e.gen?this.start(i):i===void 0?null:i}start(e){let n=e.next();if(n.done)return n.value===void 0?null:n.value;let s=new rs(null,null);s.g=e,s.req=n.value,this.nf=s}*callG(e,n,s){return e instanceof Ie&&!e.gen?this.native(e,n,s):yield new mr(e,n,s)}callSync(e,n,s){let r=this.th,i=this.enter(e,n,s);if(i!==void 0)return i;let o=this.nf,l=r.f;o.back=l,o.base=!0,o.mode=0,o.depth=(l?.depth??0)+1,o.depth>this.maxdepth&&w("RecursionError","maximum recursion depth exceeded"),r.f=o;let a=this.deadline;this.nest||(this.syncEnd=performance.now()+4e3),this.nest++;try{return this.run(r,!0)}finally{this.nest--,r.f=l,this.deadline=a}}frame(e,n,s){let r=e.code,i=new rs(r,e.g);i.fn=e;let o=i.L=new Array(r.nvars),l=n.length,a=r.argc;if(l===a&&!s&&r.kwonly===0&&!r.star&&!r.kw)for(let f=0;f<l;f++)o[f]=n[f];else this.bindArgs(e,r,o,n,s);if(r.cells.length){let f=i.C=new Array(r.cells.length);for(let c=0;c<r.ncells;c++)f[c]=new es(void 0);for(let c=r.ncells;c<f.length;c++)f[c]=e.cells[c-r.ncells];if(r.cellargs)for(let[c,u]of r.cellargs)f[u].v=o[c]}return i}bindArgs(e,n,s,r,i){let o=r.length,l=n.argc,a=e.qual,f=n.vars,c=l+n.kwonly+(n.star?1:0);for(let y=0;y<Math.min(o,l);y++)s[y]=r[y];n.star&&(s[l+n.kwonly]=new G(r.slice(l)));let u=null;n.kw&&(s[c]=u=new D);let d=e.defs.length;if(i)for(let[y,_]of i.items()){let p=f.indexOf(y);if(p<0||p>=l+n.kwonly||p<n.posonly){if(u){u.set(y,_);continue}p>=0&&p<n.posonly&&w("TypeError",`${a}() got some positional-only arguments passed as keyword arguments: '${y}'`),w("TypeError",`${a}() got an unexpected keyword argument '${y}'`)}s[p]!==void 0&&w("TypeError",`${a}() got multiple values for argument '${y}'`),s[p]=_}if(o>l&&!n.star){let y=n.kwonly?f.slice(l,l+n.kwonly).filter((_,p)=>s[l+p]!==void 0).length:0;w("TypeError",`${a}() takes ${d?`from ${l-d} to ${l}`:l} positional argument${l===1&&!d?"":"s"} but ${y?`${o} positional argument${o===1?"":"s"} (and ${y} keyword-only argument${y===1?"":"s"}) were`:`${o} ${o===1?"was":"were"}`} given`)}let g=[];for(let y=0;y<l;y++)if(s[y]===void 0){let _=y-(l-d);_>=0?s[y]=e.defs[_]:g.push(f[y])}g.length&&w("TypeError",`${a}() missing ${g.length} required positional argument${g.length>1?"s":""}: ${$l(g)}`);for(let y=l;y<l+n.kwonly;y++)if(s[y]===void 0){let _=e.kwd?.get(f[y]);_!==void 0?s[y]=_:g.push(f[y])}g.length&&w("TypeError",`${a}() missing ${g.length} required keyword-only argument${g.length>1?"s":""}: ${$l(g)}`)}construct(e,n,s){if(e.cls!==k.type){let r=X(e.cls,"__call__");if(r)return this.enter(r,[e,...n],s)}return this.build(e,n,s)}build(e,n,s){if(e===k.type){if(n.length===1&&!s?.size)return ge(n[0]);if(n.length===3)return this.start(k.type.make3(this,n,s));w("TypeError","type() takes 1 or 3 arguments")}if((e.native||e.kit)&&e.make)return this.native(e.make,n,s);e.abs?.length&&w("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${e.abs.length>1?"s":""} ${e.abs.map(a=>`'${a}'`).join(", ")}`);let r=X(e,"__new__");if(r)return this.start(this.buildG(e,n,s,r));let i=ze(e,"__init__"),o;if(e.alloc)o=e.alloc(e,n);else{let a=e.mro.find(f=>f.make||f.alloc);return(!a||e.native)&&w("TypeError",`cannot create '${e.name}' instances`),this.start(this.primG(e,a,n,s,i))}if(i===void 0||i===k.object.d.get("__init__")){if(n.length||s?.size){if(e.mro.some(a=>a===k.BaseException))return s?.size&&w("TypeError",`${e.name}() takes no keyword arguments`),o;w("TypeError",`${e.name}() takes no arguments`)}return o}if(i instanceof $e){let a=this.frame(i,[o,...n],s);a.retv=o,this.nf=a;return}let l=this.enter(i,[o,...n],s);return l===void 0&&(this.nf.retv=o),l===void 0?void 0:o}*buildG(e,n,s,r){let i=yield*this.callG(r instanceof Bt?r.f:r,[e,...n],s);if(Gn(i,e)){let o=ze(ge(i),"__init__");o!==void 0&&o!==k.object.d.get("__init__")&&(yield*this.callG(o,[i,...n],s))}return i}*primG(e,n,s,r,i){let o=i instanceof $e,l=yield*this.callG(n.make,o&&n.kit?[]:s,o?null:r),a=this.wrapPrim(e,l);return o&&(yield*this.callG(i,[a,...s],r)),a}wrapPrim(e,n){if(n instanceof G){let r=new G(n.a);return r.cls=e,r.d=null,r}if(n instanceof le){let r=new le(n.fz);return r.m=n.m,r.cls=e,r}if(n instanceof _e)return n.cls=e,n;let s=new _e(e);return s.v=n,s}iter(e){return Os(this,e)}*next(e){if(e instanceof Se)return e.gen?yield*e.nx():e.nx();if(e instanceof Ot)return yield new ss(e,null,null);if(e?.nx)return e.nx();let n=e!==null&&typeof e=="object"?ze(e.cls,"__next__"):void 0;n||w("TypeError",`'${R(e)}' object is not an iterator`);try{return yield*this.callG(n,[e])}catch(s){if(s instanceof B&&Oe(s.exc.cls,k.StopIteration))return this.stopv=s.exc.args[0]??null,F;throw s}}*toArr(e){let n=Gt(e);if(n)return n;let s=this.iter(e),r=[],i,o=0;if(s instanceof Se&&!s.gen){for(;(i=s.nx())!==F;)r.push(i),(++o&16383)===0&&(yield Xn,o>3e7&&w("MemoryError",""));return r}for(;(i=yield*this.next(s))!==F;)r.push(i),++o>3e7&&w("MemoryError","");return r}arr(e,n){let s=Gt(e);if(s)return s;let r;try{r=this.iter(e)}catch(i){throw n&&i instanceof B&&Oe(i.exc.cls,k.TypeError)&&w("TypeError",n),i}if(r instanceof Se&&!r.gen){let i=[],o;for(;(o=r.nx())!==F;)i.push(o),i.length>3e7&&w("MemoryError","");return i}return this.callSync(tu,[r]).a}deliver(e,n,s,r){if(e.g!==void 0){e.inp=s;return}n===0?e.S[e.sp++]=s:n===2&&(s===F?(e.sp--,e.pc=r):e.S[e.sp++]=s)}resume(e,n,s){let r=e.f;if(e.st==="run"&&w("ValueError","generator already executing"),e.st==="done"){if(s)throw s;return F}if(e.st==="new"){if(s)throw e.st="done",s;n!==null&&w("TypeError","can't send non-None value to a just-started generator")}else s||(r.S[r.sp++]=n);s&&(r.exc=s),e.st="run",this.nf=r}handled(e){for(;e;e=e.back)if(e.H!==null&&e.H.length)return e.H[e.H.length-1];return null}run(e,n){let s=e.f,r=0,i=0;for(ye.vm=this,this.th=e;;)try{if(e.pend!==null&&!n){let o=e.pend;if(e.pend=null,s.g!==void 0&&s.req instanceof Xe&&(s.req=void 0),s.g!==void 0)s.exc=o;else throw r=s.pc,i=s.sp,o}for(;;){if(s.g!==void 0){let _=s.req;if(s.req=void 0,_===void 0){let h;if(s.exc!==null){let b=s.exc;s.exc=null,h=s.g.throw(b)}else{let b=s.inp;s.inp=void 0,h=s.g.next(b)}if(h.done){let b=h.value===void 0?null:h.value;s.retv!==void 0&&(b=s.retv);let m=s.back,x=s.mode,v=s.jt;if(s.base)return e.f=m,n?b:(e.done=!0,e.val=b,1);s=e.f=m,this.deliver(m,x,b,v);continue}_=h.value}if(_ instanceof mr||_ instanceof ss){let h;try{h=_ instanceof mr?this.enter(_.f,_.a,_.kw):this.resume(_.gen,_.val,_.exc)}catch(b){s.exc=this.toErr(b);continue}if(h!==void 0){s.inp=h;continue}}else if(_ instanceof Rn)this.nf=_.f;else if(_===Xn){if(s.inp=void 0,performance.now()>this.deadline)if(n)this.late();else return 0;continue}else{if(_ instanceof Xe)return n&&w("RuntimeError","this call cannot wait here in the simulation"),s.req=void 0,e.wait=_,0;throw new Error("bad request from a built-in function")}let p=this.nf;p.back=s,p.base=!1,p.mode=0,p.depth=s.depth+1,p.depth>this.maxdepth&&w("RecursionError","maximum recursion depth exceeded"),s=e.f=p;continue}let o=s.code,l=o.ops,a=s.S,f=s.L,c=o.consts,u=o.names;r=s.pc,i=s.sp;let d,g=0,y=0;if(s.exc!==null){let _=s.exc;throw s.exc=null,_}e:for(;;){let _=l[r+1],p;switch(l[(r+=2)-2]){case 1:a[i++]=c[_];continue;case 2:p=f[_],p===void 0&&this.unbound(o.vars[_]),a[i++]=p;continue;case 3:f[_]=a[--i];continue;case 4:f[_]===void 0&&this.unbound(o.vars[_]),f[_]=void 0;continue;case 5:{let h=u[_],b=s.G.m.get(h)??this.builtins.m.get(h);b===void 0&&this.noname(h,s),a[i++]=b[1];continue}case 6:s.G.set(u[_],a[--i]);continue;case 7:s.G.del(u[_])||this.noname(u[_],s);continue;case 8:{let h=u[_],b=(s.N!==null?s.N.m.get(h):void 0)??s.G.m.get(h)??this.builtins.m.get(h);b===void 0&&this.noname(h,s),a[i++]=b[1];continue}case 9:(s.N??s.G).set(u[_],a[--i]);continue;case 10:(s.N??s.G).del(u[_])||this.noname(u[_],s);continue;case 11:if(p=s.C[_].v,p===void 0){_<o.ncells&&this.unbound(o.cells[_]);let h=ke("NameError",`cannot access free variable '${o.cells[_]}' where it is not associated with a value in enclosing scope`);throw new B(h)}a[i++]=p;continue;case 12:s.C[_].v=a[--i];continue;case 13:s.C[_].v=void 0;continue;case 14:{let h=s.N?.m.get(o.cells[_]);p=h?h[1]:s.C[_].v,p===void 0&&this.noname(o.cells[_],s),a[i++]=p;continue}case 15:i--;continue;case 16:a[i]=a[i-1],i++;continue;case 17:p=a[i-1],a[i-1]=a[i-2],a[i-2]=p;continue;case 18:p=a[i-1],a[i-1]=a[i-2],a[i-2]=a[i-3],a[i-3]=p;continue;case 19:{let h=a[--i];if(p=this.attr(h,u[_]),p===void 0&&this.noattr(h,u[_]),p===Be&&(p=this.enter(this.tail[0],this.tail[1],null),p===void 0))break;a[i++]=p;continue}case 20:{let h=a[--i],b=a[--i];if(this.setattr(h,u[_],b)===Be&&(p=this.enter(this.tail[0],this.tail[1],null),p===void 0)){g=1;break}continue}case 21:if(this.delattr(a[--i],u[_])===Be&&(p=this.enter(this.tail[0],this.tail[1],null),p===void 0)){g=1;break}continue;case 22:{let h=a[i-1],b=u[_],m=ge(h);if(!(h instanceof H)&&!(h instanceof mn)){let x=ze(m,b);if((x instanceof $e||x instanceof Ie&&x.owner&&!x.stat)&&!(h!==null&&typeof h=="object"&&h.d instanceof D&&h.d.m.has(b))){a[i-1]=x,a[i++]=h;continue}}p=this.attr(h,b),p===void 0&&this.noattr(h,b),p===Be&&(p=this.callSync(this.tail[0],this.tail[1])),a[i-1]=p,a[i++]=void 0;continue}case 23:{let h=i-_,b,m=a[h-1];if(m===void 0){b=new Array(_);for(let x=0;x<_;x++)b[x]=a[h+x]}else{b=new Array(_+1),b[0]=m;for(let x=0;x<_;x++)b[x+1]=a[h+x]}if(i=h-2,p=this.enter(a[i],b,null),p===void 0)break;a[i++]=p;continue}case 24:{let h=new Array(_);i-=_;for(let b=0;b<_;b++)h[b]=a[i+b];if(p=this.enter(a[--i],h,null),p===void 0)break;a[i++]=p;continue}case 25:{let h=a[--i],b=new D,m=h.length;i-=_;let x=a.slice(i,i+_-m);for(let v=0;v<m;v++)b.set(h[v],a[i+_-m+v]);if(p=this.enter(a[--i],x,b),p===void 0)break;a[i++]=p;continue}case 26:{let h=_?a[--i]:null,b=a[--i].a;if(p=this.enter(a[--i],b,h),p===void 0)break;a[i++]=p;continue}case 27:{let h=a[--i],b=a[i-1];if(typeof h=="number"&&b instanceof ue&&h>=0&&h<b.a.length){a[i-1]=b.a[h];continue}if(i--,p=Sn(this,b,h),p===Be&&(p=this.enter(this.tail[0],this.tail[1],null),p===void 0))break;a[i++]=p;continue}case 28:{let h=a[--i],b=a[--i],m=a[--i];if(ns(this,b,h,m)===Be&&(p=this.enter(this.tail[0],this.tail[1],null),p===void 0)){g=1;break}continue}case 29:{let h=a[--i],b=a[--i];if(As(this,b,h)===Be&&(p=this.enter(this.tail[0],this.tail[1],null),p===void 0)){g=1;break}continue}case 30:{let h=a[--i],b=a[--i];a[i-1]=new wt(a[i-1],b,h);continue}case 31:case 32:{let h=a[--i],b=a[--i];if(typeof b=="number"&&typeof h=="number"){if(_===0){a[i++]=Un(b,h);continue}if(_===1){a[i++]=Bn(b,h);continue}if(_===2){a[i++]=ks(b,h);continue}}else if(_===0&&typeof b=="string"&&typeof h=="string"&&b.length+h.length<5e8){a[i++]=b+h;continue}else if(b instanceof ce&&h instanceof ce&&_<3){a[i++]=new ce(_===0?b.v+h.v:_===1?b.v-h.v:b.v*h.v);continue}if(p=this.start(nn(this,_,b,h,l[r-2]===32)),p===void 0)break;a[i++]=p;continue}case 33:{let h=a[--i];if(p=_r(_,h),p===void 0){let b=X(ge(h),["__neg__","__pos__","__invert__"][_]);if(b||w("TypeError",`bad operand type for unary ${"-+~"[_]}: '${R(h)}'`),p=this.enter(b,[h],null),p===void 0)break}a[i++]=p;continue}case 34:{let h=a[--i],b=a[--i];if(typeof b=="number"&&typeof h=="number")switch(_){case 0:a[i++]=b===h;continue;case 1:a[i++]=b!==h;continue;case 2:a[i++]=b<h;continue;case 3:a[i++]=b<=h;continue;case 4:a[i++]=b>h;continue;case 5:a[i++]=b>=h;continue}switch(_){case 0:p=Fe(b,h);break;case 1:{let m=b!==null&&typeof b=="object"?X(b.cls,"__ne__"):void 0;p=m?this.callSync(m,[b,h]):!Fe(b,h);break}case 6:case 7:{let m=$n(this,h,b);if(m===void 0){if(p=this.start(this.inG(h,b,_===7)),p===void 0)break}else p=_===6===m;break}case 8:p=b===h||Il(b,h);break;case 9:p=!(b===h||Il(b,h));break;default:p=Ct(ii[_],b,h)}if(p===void 0)break;a[i++]=p;continue}case 35:if(_<r&&--this.n<0&&(this.n=1e3,performance.now()>this.deadline))if(n)this.late();else return s.pc=_,s.sp=i,0;r=_;continue;case 36:p=a[--i],(p===!1||p!==!0&&!J(p))&&(r=_);continue;case 37:p=a[--i],(p===!0||p!==!1&&J(p))&&(r=_);continue;case 38:p=a[i-1],p===!1||p!==!0&&!J(p)?r=_:i--;continue;case 39:p=a[i-1],p===!0||p!==!1&&J(p)?r=_:i--;continue;case 40:a[i-1]=Os(this,a[i-1]);continue;case 41:{let h=a[i-1];if(h instanceof Se&&!h.gen){p=h.nx(),p===F?(i--,r=_):a[i++]=p;continue}if(g=2,y=_,h instanceof Ot?p=this.resume(h,null,null):p=this.start(this.next(h)),p===void 0)break;g=0,p===F?(i--,r=_):a[i++]=p;continue}case 42:i-=_,a[i]=new G(a.slice(i,i+_)),i++;continue;case 43:i-=_,a[i]=new ue(a.slice(i,i+_)),i++;continue;case 44:{i-=_;let h=new le;for(let b=0;b<_;b++)h.add(a[i+b]);a[i++]=h;continue}case 83:{i-=_;let h=new le;h.lit=!0;for(let b=0;b<_;b++)h.add(a[i+b]);a[i++]=h;continue}case 45:{i-=_*2;let h=new D;for(let b=0;b<_;b++)h.set(a[i+b*2],a[i+b*2+1]);a[i++]=h;continue}case 46:p=a[--i],a[i-_].a.push(p);continue;case 47:p=a[--i],a[i-_].add(p);continue;case 48:{p=a[--i];let h=a[--i];a[i-_].set(h,p);continue}case 49:{let h=a[--i],b=Gt(h);if(b){let m=a[i-1].a;for(let x=0;x<b.length;x++)m.push(b[x]);continue}if(p=this.start(this.extG(a[i-1],h,_)),p===void 0){g=1;break}continue}case 50:{let h=a[--i];for(let b of this.arr(h))a[i-1].add(b);continue}case 51:{let h=a[--i];h instanceof D||w("TypeError",`'${R(h)}' object is not a mapping`);for(let[b,m]of h.items())a[i-1].set(b,m);continue}case 52:{let h=a[--i];h instanceof D||w("TypeError",`argument after ** must be a mapping, not ${R(h)}`);for(let[b,m]of h.items())typeof b!="string"&&w("TypeError","keywords must be strings"),a[i-1].has(b)&&w("TypeError",`got multiple values for keyword argument '${b}'`),a[i-1].set(b,m);continue}case 53:a[i-1]=new G(a[i-1].a);continue;case 54:{let h=a[--i],b=h instanceof ue||h instanceof G?h.a:this.unpack(h,_);b.length!==_&&w("ValueError",b.length>_?`too many values to unpack (expected ${_})`:`not enough values to unpack (expected ${_}, got ${b.length})`);for(let m=_-1;m>=0;m--)a[i++]=b[m];continue}case 55:{let h=a[--i],b=this.unpack(h,-1),m=_&255,x=_>>8;b.length<m+x&&w("ValueError",`not enough values to unpack (expected at least ${m+x}, got ${b.length})`);for(let v=0;v<x;v++)a[i++]=b[b.length-1-v];a[i++]=new ue(b.slice(m,b.length-x));for(let v=m-1;v>=0;v--)a[i++]=b[v];continue}case 56:{let h=_&4?a[--i]:"",b=a[--i],m=_&3;m===1?b=Me(b):m===2?b=W(b):m===3&&(b=$s(b)),a[i++]=typeof b=="string"&&h===""?b:gn(b,h);continue}case 57:{i-=_;let h="";for(let b=0;b<_;b++)h+=a[i+b];a[i++]=h;continue}case 58:{let h=a[--i],b=new Array(_);for(let C=_-1;C>=0;C--)b[C]=s.C[a[--i]];if(h.kind==="class"){a[i++]=new $e(h,s.G,[],null,null,b);continue}let m=a[--i],x=a[--i],v=a[--i],S=new $e(h,s.G,v.a,x.size?x:null,m,b);a[i++]=S;continue}case 59:{let h=a[--i],b=a[--i],m=a[--i];if(p=this.start(this.classG(m,c[_],b.a,h,s)),p===void 0)break;a[i++]=p;continue}case 60:{if(p=a[--i],this.dbg!==null&&!n&&this.dbg.ret&&!s.told&&this.dbg.ret(s,p,e))return s.told=!0,a[i++]=p,s.pc=r-2,s.sp=i,0;let h=s.gen;h!==null&&(h.st="done",h.ret=p,p=F),s.retv!==void 0&&(p!==null&&w("TypeError",`__init__() should return None, not '${R(p)}'`),p=s.retv);let b=s.back;if(s.base)return e.f=b,n?p:(e.done=!0,e.val=p,1);let m=s.mode,x=s.jt;s.back=null,s=e.f=b,m===3?(b.S[b.sp-1]=h.ret,b.pc+=2):this.deliver(b,m,p,x);break e}case 61:{for(p=a[--i],s.pc=r,s.sp=i;;){s.gen.st="susp";let h=s.back,b=s.mode,m=s.jt;if(s.back=null,s=e.f=h,b!==3){this.deliver(h,b,p,m);break}}break e}case 62:{let h=a[--i],b=a[i-1];if(b instanceof Ot){if(r-=2,p=this.resume(b,h,null),p===F){a[i-1]=b.ret,r+=2;continue}g=3;break}if(p=b instanceof Se&&!b.gen?b.nx():this.callSync(jl,[b]),p===F){a[i-1]=this.stopv??null;continue}for(r-=2,a[i++]=p,s.pc=r,s.sp=i-1;;){s.gen.st="susp";let m=s.back,x=s.mode,v=s.jt;if(s.back=null,s=e.f=m,x!==3){this.deliver(m,x,p,v);break}}break e}case 63:(s.B??=[]).push({t:_,sp:i,h:s.H===null?0:s.H.length});continue;case 82:(s.B??=[]).push({t:_,sp:i-1,h:s.H===null?0:s.H.length});continue;case 64:s.B.pop();continue;case 65:(s.H??=[]).push(a[i-1]);continue;case 66:s.H.pop();continue;case 67:{let h=a[--i],b=a[i-1];p=!1;for(let m of h instanceof G?h.a:[h])if((!(m instanceof H)||!Oe(m,k.BaseException))&&w("TypeError","catching classes that do not inherit from BaseException is not allowed"),Oe(b.cls,m)){p=!0;break}a[i++]=p;continue}case 68:{let h=new B(a[--i]);throw h.seen=!0,h.re=!0,h}case 69:{let h=_===2?a[--i]:void 0;if(_===0){let m=this.handled(s);m||w("RuntimeError","No active exception to reraise");let x=new B(m);throw x.seen=!0,x.re=!0,x}let b=a[--i];if(b instanceof H&&Oe(b,k.BaseException)&&(b=this.callSync(b,[])),b instanceof st||w("TypeError","exceptions must derive from BaseException"),h!==void 0){let m=h;m instanceof H&&Oe(m,k.BaseException)&&(m=this.callSync(m,[])),m!==null&&!(m instanceof st)&&w("TypeError","exception causes must derive from BaseException"),b.cause=m,b.sup=!0}throw new B(b)}case 70:{let h=a[--i],b=ge(h),m=ze(b,"__enter__"),x=ze(b,"__exit__");(!m||!x)&&w("TypeError",`'${b.name}' object does not support the context manager protocol${m?" (missed __exit__ method)":""}`),a[i++]=new Ae(h,x),a[i++]=new Ae(h,m);continue}case 71:if(p=this.enter(a[--i],[null,null,null],null),p===void 0)break;a[i++]=p;continue;case 72:{let h=a[i-1];if(p=this.enter(a[i-2],[h.cls,h,new Qt(h.tb??[])],null),p===void 0)break;a[i++]=p;continue}case 73:{let[h,b,m]=c[_];if(p=this.start(this.importG(h,b,m,s.G)),p===void 0)break;a[i++]=p;continue}case 74:{let h=a[i-1],b=u[_];if(b[0]==="*"){p=this.modules.get(b.slice(1)),a[i++]=p;continue}p=this.attr(h,b),p===Be&&(p=this.callSync(...this.tail)),p===void 0&&(p=this.modules.get(`${h.name}.${b}`),p===void 0&&this.noimport(h,b)),a[i++]=p;continue}case 75:{let h=a[--i],b=h.d.get("__all__");for(let[m,x]of h.d.items())(b?Fe(!0,$n(this,b,m)):m[0]!=="_")&&(s.N??s.G).set(m,x);continue}case 76:if(s.line=_,this.dbg!==null&&!n&&this.dbg(s,_,e))return s.pc=r,s.sp=i,0;if(--this.n<0&&(this.n=1e3,performance.now()>this.deadline))if(n)this.late();else return s.pc=r,s.sp=i,0;continue;case 77:{let h=a[--i].a,b=a[--i],m=c[_],x=new Array(m.n);if(p=this.match(m.p,b,h,x),p)for(let v=0;v<m.n;v++)a[i++]=x[v];a[i++]=p;continue}case 78:{p=a[--i];let h=s.N??s.G,b=h.get("__annotations__");b||h.set("__annotations__",b=new D),b.set(u[_],p);continue}case 79:p=a[--i],p!==null&&(this.builtins.set("_",p),this.show(W(p)+`
`));continue;case 80:a[i]=a[i-2],a[i+1]=a[i-1],i+=2;continue;case 81:a[i++]=k.AssertionError;continue;default:throw new Error("operation "+l[r-2])}d=this.nf,s.pc=r,s.sp=i,d.back=s,d.base=!1,d.mode=g,d.jt=y,d.depth=s.depth+1,d.depth>this.maxdepth&&(d.gen&&(d.gen.st="done"),w("RecursionError","maximum recursion depth exceeded")),s=e.f=d;break}}}catch(o){let l=this.toErr(o);if(!l.seen){l.seen=!0;let a=this.handled(s);if(a&&a!==l.exc){let f=a,c=!1;for(let u=0;f&&u<50;f=f.ctx,u++)f.ctx===l.exc&&(f.ctx=null,c=!0);l.exc.ctx=a}}for(;;){if(s.g!==void 0){if(l.into===s){s.exc=l,l.into=null;break}}else{if(l.re)l.re=!1;else{let c=eu(s,r);s.code.comp?l.cpos??=c:(l.cpos&&(c=l.cpos,l.cpos=null),(l.exc.tb??=[]).unshift({code:s.code,pos:c,G:s.G,f:s,L:s.L}),l.exc.tb.length>3e3&&(l.exc.tb.length=3e3))}if(s.B!==null&&s.B.length){let c=s.B.pop();s.H!==null&&(s.H.length=c.h),s.sp=c.sp,s.S[s.sp++]=l.exc,s.pc=c.t,s.exc=null;break}if(s.gen!==null&&(s.gen.st="done",Oe(l.exc.cls,k.StopIteration))){let c=ke("RuntimeError","generator raised StopIteration");c.cause=c.ctx=l.exc,c.sup=!0,c.tb=[l.exc.tb[0]],l=new B(c),l.seen=!0}}let a=s.back;if(s.base){if(e.f=a,n)throw l;return e.done=!0,e.err=l,1}s.back=null;let f=s.mode===3;s=e.f=a,s.g!==void 0?l.into=s:(r=s.pc+(f?2:0),i=s.sp)}}}late(){performance.now()>this.syncEnd&&w("RuntimeError","this took too long, so the simulation stopped it")}toErr(e){if(e instanceof B)return e;if(e instanceof RangeError)return new B(/call stack/.test(e.message)?ke("RecursionError","maximum recursion depth exceeded"):ke("MemoryError"));if(this.host.strict)throw e;return console.error(e),new B(ke("SystemError",`the simulation has a problem here: ${e.message}`))}unbound(e){let n=ke("UnboundLocalError",`cannot access local variable '${e}' where it is not associated with a value`);throw new B(n)}noname(e,n){let s=ke("NameError",`name '${e}' is not defined`);throw s.nn=e,s.nf=n,new B(s)}noimport(e,n){let s=e.d.get("__file__"),r=ke("ImportError",e.loading&&s?`cannot import name '${n}' from partially initialized module '${e.name}' (most likely due to a circular import) (${s})`:`cannot import name '${n}' from '${e.name}' (${s??"unknown location"})`);throw r.im=e,r.in=n,r.d=new D,new B(r)}unpack(e,n){let s=Gt(e);if(s)return s;if(n<0)return this.arr(e,`cannot unpack non-iterable ${R(e)} object`);let r;try{r=this.iter(e)}catch(o){throw o instanceof B&&Oe(o.exc.cls,k.TypeError)&&w("TypeError",`cannot unpack non-iterable ${R(e)} object`),o}let i=[];for(let o=0;o<=n;o++){let l=r instanceof Se&&!r.gen?r.nx():this.callSync(jl,[r]);if(l===F)break;i.push(l)}return i}*inG(e,n,s){let r=this.iter(e),i;for(;(i=yield*this.next(r))!==F;)if(Fe(i,n))return!s;return s}*extG(e,n,s){let r;try{r=yield*this.toArr(n)}catch(i){throw s&&i instanceof B&&Oe(i.exc.cls,k.TypeError)&&/not iterable/.test(i.exc.args[0])&&w("TypeError",`Value after * must be an iterable, not ${R(n)}`),i}for(let i of r)e.a.push(i);return null}match(e,n,s,r){switch(e.k){case"_":return!0;case"=":return e.is?n===s[e.i]:Fe(n,s[e.i]);case"c":return r[e.i]=n,!0;case"as":return this.match(e.p,n,s,r)?(r[e.i]=n,!0):!1;case"|":return e.v.some(i=>this.match(i,n,s,r));case"[":{if(!(n instanceof ue||n instanceof G||n instanceof ft))return!1;let i=n instanceof ft?Gt(n):n.a,o=e.v.findIndex(a=>a.k==="*");if(o<0)return i.length===e.v.length&&e.v.every((a,f)=>this.match(a,i[f],s,r));let l=e.v.length-o-1;if(i.length<o+l)return!1;for(let a=0;a<o;a++)if(!this.match(e.v[a],i[a],s,r))return!1;for(let a=0;a<l;a++)if(!this.match(e.v[o+1+a],i[i.length-l+a],s,r))return!1;return e.v[o].i>=0&&(r[e.v[o].i]=new ue(i.slice(o,i.length-l))),!0}case"{":{if(!(n instanceof D))return!1;for(let i=0;i<e.keys.length;i++){let o=n.get(s[e.keys[i]]);if(o===void 0||!this.match(e.v[i],o,s,r))return!1}if(e.rest>=0){let i=n.copy();for(let o of e.keys)i.del(s[o]);r[e.rest]=i}return!0}case"C":{let i=s[e.i];if(i instanceof H||w("TypeError","called match pattern must be a class"),!Gn(n,i))return!1;let o=e.pos;if(o.length&&[k.int,k.str,k.float,k.bool,k.bytes,k.list,k.dict,k.tuple,k.set,k.frozenset,k.bytearray].includes(i)){if(o.length>1&&w("TypeError",`${i.name}() accepts 1 positional sub-pattern (${o.length} given)`),!this.match(o[0],n,s,r))return!1;o=[]}let l=o.length?ze(i,"__match_args__")?.a??[]:[];o.length>l.length&&w("TypeError",`${i.name}() accepts ${l.length} positional sub-pattern${l.length===1?"":"s"} (${o.length} given)`);for(let[a,f]of[...o.map((c,u)=>[l[u],c]),...e.kws]){let c=this.getattr(n,a,F);if(c===F||!this.match(f,c,s,r))return!1}return!0}}}*classG(e,n,s,r,i){s=[...s];for(let y=0;y<s.length;y++)s[y]instanceof kt&&(s[y]=s[y].o),s[y]?.asBase&&(s[y]=s[y].asBase);s=s.filter(y=>y!==k.Generic||s.length===1),s.length||s.push(k.object);let o=r.get("metaclass");r.del("metaclass");for(let y of s){if(!(y instanceof H)){let _=ge(y);w("TypeError",_===k.module?"module() takes at most 2 arguments (3 given)":_===k.int?"int() takes at most 2 arguments (3 given)":`${_.name}() argument 2 must be str, not tuple`)}y.final&&w("TypeError",`type '${y.name}' is not an acceptable base type`),(!o||y.cls!==o&&Oe(y.cls,o))&&(o=y.cls)}let l=new D,a=this.frame(e,[],null);a.N=l;let f=e.code.cells.indexOf("__class__");yield new Rn(a);let c=[n,new G(s),l],u,d=X(o,"__new__");d?u=yield*this.callG(d instanceof Bt?d.f:d,[o,...c],r):u=this.mkclass(o,n,s,l);let g=X(o,"__init__");return g&&(yield*this.callG(g,[u,...c],r)),f>=0&&e.code.ncells>f&&(a.C[f].v=u),u instanceof H&&(yield*this.finish(u,r,!!d)),u}*finish(e,n){for(let[s,r]of e.d.items())if(r instanceof _e){let i=X(r.cls,"__set_name__");i&&(yield*this.callG(i,[r,e,s]))}for(let s of e.mro.slice(1))if(s.d.has("__init_subclass__")&&!s.native){let r=s.d.get("__init_subclass__");yield*this.callG(r.f??r,[e],n);return}n?.size&&w("TypeError",`${e.name}.__init_subclass__() takes no keyword arguments`)}mkclass(e,n,s,r){let i=new H(n,s,{meta:e});for(let[f,c]of r.items())i.d.set(f,c);i.qual=r.get("__qualname__")??n,i.d.del("__qualname__"),i.mod=r.get("__module__")??"builtins";let o=s.filter(f=>f!==k.object&&f.native&&![k.Generic].includes(f));{let f=i.mro.find(c=>(c.native||c.kit)&&c!==k.object&&c!==k.Generic&&(c.make||c.alloc));i.alloc=f?f.alloc:k.object.alloc,!i.alloc&&!f?.make&&(i.alloc=k.object.alloc)}o.length>1&&o.some(f=>f.alloc!==o[0].alloc||!f.alloc&&f.mro.find(c=>c.make)!==o[0].mro.find(c=>c.make))&&w("TypeError","multiple bases have instance lay-out conflict");for(let f of["__new__"]){let c=i.d.get(f);c instanceof $e&&i.d.set(f,new Bt(c))}for(let f of["__init_subclass__","__class_getitem__"]){let c=i.d.get(f);c instanceof $e&&i.d.set(f,new _n(c))}i.d.has("__eq__")&&!i.d.has("__hash__")&&i.d.set("__hash__",null);let l=i.d.get("__slots__");l!==void 0&&s.every(f=>f.native||f.slots)&&(i.slots=new Set([...typeof l=="string"?[l]:this.arr(l),...s.flatMap(f=>[...f.slots??[]])]),i.slots.has("__dict__")&&(i.slots=null));let a=[];for(let f of i.mro)for(let[c,u]of f.d.items())ze(i,c)===u&&(u?.d?.get?.("__isabstractmethod__")||u instanceof At&&u.g?.d?.get("__isabstractmethod__")||u?.f?.d?.get?.("__isabstractmethod__"))&&(a.includes(c)||a.push(c));a.length&&i.mro.some(f=>f.isabc)&&(i.abs=a.sort()),r.get("__isabc__")&&(i.isabc=!0);for(let f of s)f.native||(f.subs??=[]).push(i);return i}show(e){this.host.out(e)}thread(e,n,s,r={}){let i={f:null,wait:null,pend:null,done:!1,val:null,err:null,daemon:!1,...r},o=this.th;this.th=i;try{let l=this.enter(e,n,s);if(l!==void 0)i.done=!0,i.val=l;else{let a=this.nf;a.back=null,a.base=!0,a.mode=0,a.depth=0,i.f=a}}catch(l){i.done=!0,i.err=this.toErr(l),i.err.exc.tb??=[]}finally{this.th=o}return this.threads.push(i),i}async drive(e){let n=this.host,s=performance.now();ye.vm=this;let r=i=>{let o=i.wait;if(!o)return!0;let l;if(o.promise){if(o.started||(o.started=!0,o.promise.then(a=>{o.ok=!0,o.v=a},a=>{o.bad=a,o.ok=!0}).finally(()=>n.poke?.())),!o.ok)return!1;if(o.bad){if(i.wait=null,o.bad instanceof B)i.f.exc=o.bad;else if(n.isInterrupt?.(o.bad))i.f.exc=new B(ke("KeyboardInterrupt"));else throw o.bad;return!0}l=o.v}else if(!(o.ready&&(l=o.ready())))if(o.until!==void 0&&n.now()>=o.until)l=o.val??null;else if(i.pend)l=null;else return!1;return i.wait=null,i.f.g!==void 0&&!i.f.exc&&(i.f.inp=l),!0};for(;;){let i=!1;for(let o of this.threads)if(!o.done&&r(o)){if(i=!0,this.deadline=performance.now()+(this.threads.length>1?5:16),ye.vm=this,this.run(o,!1),this.deadline=1/0,o.done&&o.err&&o!==e&&this.onThreadErr?.(o),e.done)break;if(this.stopNow)throw this.stopNow}if(e.done)break;if(this.threads.length>1&&(this.threads=this.threads.filter(o=>!o.done||o===e)),i){if(performance.now()-s>12){try{await n.tick()}catch(o){this.interrupt(e,o)}s=performance.now()}}else{let o=1/0,l=[];for(let a of this.threads)a.wait&&(a.wait.until!==void 0&&(o=Math.min(o,a.wait.until)),a.wait.promise&&l.push(a.wait.promise));if(o===1/0&&!l.length){let a=new B(ke("RuntimeError","deadlock: every thread waits for another one"));e.wait=null,e.f.g!==void 0?e.f.exc=a:e.pend=a;continue}try{await n.idle(o,l)}catch(a){this.interrupt(e,a)}s=performance.now()}}return e}interrupt(e,n){if(!this.host.isInterrupt?.(n))throw n;if(e.wait=null,e.f){let s=new B(ke("KeyboardInterrupt"));e.f.g!==void 0?e.f.exc=s:e.pend=s}}},Rn=class{constructor(e){this.f=e}},Il=(t,e)=>typeof t=="object"&&typeof e=="object"&&t!==null&&e!==null?t instanceof G&&e instanceof G&&!t.a.length&&!e.a.length:!1,eu=(t,e)=>t.code.pos[(e>>1)-1]??[t.line||t.code.first,0,t.line,0],tu=new Ie("arr",function*([t],e,n){let s=[],r;for(;(r=yield*n.next(t))!==F;)s.push(r),s.length>3e7&&w("MemoryError","");return new ue(s)},{max:1}),jl=new Ie("next1",function*([t],e,n){return yield*n.next(t)},{max:1}),Mo=t=>(t.fixed||(t.fixed=!0,t.consts=t.consts.map(e=>e===void 0?Ts:e!==null&&typeof e=="object"&&!Array.isArray(e)?e.fl!==void 0?new ce(e.fl):e.by!==void 0?new V(ot(e.by)):e instanceof tn?Mo(e):e:e)),t);var ut=(t,e,n)=>{for(let[s,r]of Object.entries(e)){let i=Array.isArray(r)?ie(s,r[0]+1,r.length>2?r[1]+1:r[0]+1,r.at(-1),n):r;i instanceof Ie&&(i.name=s,i.owner=t,Object.assign(i,n)),t.d.set(s,i)}},_i=(t,e)=>{for(let[n,[s,r,i]]of Object.entries(e)){let o=at(n,"self "+s,r,i);o.owner=t,t.d.set(n,o)}},Nt=(t,e="must be str, not ")=>{let n=j(t);return typeof n!="string"&&w("TypeError",`${e}${R(t)}`),n},nu=t=>t??null;var ql=t=>new Set([...t]),Pl=(t,e)=>{if(e===null)return t.replace(/^[\s\x1c-\x1f\x85]+/,"");let n=ql(e),s=0;for(;s<t.length&&n.has(t[s]);)s++;return t.slice(s)},Al=(t,e)=>{if(e===null)return t.replace(/[\s\x1c-\x1f\x85]+$/,"");let n=ql(e),s=t.length;for(;s>0&&n.has(t[s-1]);)s--;return t.slice(0,s)},hi=(t,e,n)=>{let s=t.length,r=e==null?0:ee(e,"slice indices must be integers or None or have an __index__ method"),i=n==null?s:ee(n,"slice indices must be integers or None or have an __index__ method");return r<0&&(r=Math.max(0,r+s)),i<0&&(i=Math.max(0,i+s)),[r,Math.min(i,s)]},di=(t,e,n,s,r)=>{let[i,o]=hi(t,n,s);if(i>t.length)return-1;let l=t.slice(i,Math.max(i,o));if(i>o)return-1;let a=r?l.lastIndexOf(e):l.indexOf(e);return a<0?-1:a+i};function Bo(t,e,n){if(e===null){t=t.replace(/^[\s\x1c-\x1f\x85]+/,"");let i=[],o=/[^\s\x1c-\x1f\x85]+/g,l;for(;l=o.exec(t);){if(n>=0&&i.length===n){i.push(t.slice(l.index).replace(/[\s\x1c-\x1f\x85]+$/,""));break}i.push(l[0])}return i}if(e===""&&w("ValueError","empty separator"),n<0)return t.split(e);let s=[],r=0;for(;s.length<n;){let i=t.indexOf(e,r);if(i<0)break;s.push(t.slice(r,i)),r=i+e.length}return s.push(t.slice(r)),s}function Dl(t,e,n){if(n<0)return Bo(t,e,-1);if(e===null){t=t.replace(/[\s\x1c-\x1f\x85]+$/,"");let r=[];for(;r.length<n;){let i=/[^\s\x1c-\x1f\x85]+$/.exec(t);if(!i)break;r.unshift(i[0]),t=t.slice(0,i.index).replace(/[\s\x1c-\x1f\x85]+$/,"")}return t&&r.unshift(t),r}e===""&&w("ValueError","empty separator");let s=[];for(;s.length<n;){let r=t.lastIndexOf(e);if(r<0)break;s.unshift(t.slice(r+e.length)),t=t.slice(0,r)}return s.unshift(t),s}var su=(t,e)=>{let n=[],s=/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/g,r=0,i;for(;i=s.exec(t);)n.push(t.slice(r,e?s.lastIndex:i.index)),r=s.lastIndex;return r<t.length&&n.push(t.slice(r)),n},Fo=(t,e,n,s)=>{n=n===void 0?" ":Nt(n,"The fill character must be a unicode character, not "),js(n)!==1&&w("TypeError","The fill character must be exactly one character long");let r=ee(e)-js(t);if(r<=0)return t;if(s==="l")return t+n.repeat(r);if(s==="r")return n.repeat(r)+t;let i=(r>>1)+(r&ee(e)&1);return n.repeat(i)+t+n.repeat(r-i)},Cs=t=>e=>{let n=Nt(e[0]);return n.length>0&&t.test(n)},Ol=t=>t.toLowerCase().replace(new RegExp("\\p{L}+","gu"),e=>{let n=[...e];return n[0].toUpperCase()+n.slice(1).join("")}),Cl=(t,e,n)=>e instanceof G?e.a.some(s=>n(Nt(s))):n(Nt(e,"startswith first arg must be str or a tuple of str, not ")),Ll=(t,e)=>{for(let n=0;n<e.length;n++)if(typeof e[n]!="string"){let s=j(e[n]);typeof s!="string"&&w("TypeError",`sequence item ${n}: expected str instance, ${R(e[n])} found`),e=[...e],e[n]=s}return e.join(t)},qo=t=>[0,1,e=>{let n=nu(e[1]);return n!==null&&typeof j(n)!="string"&&w("TypeError",`${t} arg must be None or str`),t==="strip"?Al(Pl(j(e[0]),n),n):t==="lstrip"?Pl(j(e[0]),n):Al(j(e[0]),n)}];ut(k.str,{upper:[0,t=>j(t[0]).toUpperCase()],lower:[0,t=>j(t[0]).toLowerCase()],casefold:[0,t=>j(t[0]).toLowerCase().replace(/ß/g,"ss")],swapcase:[0,t=>[...j(t[0])].map(e=>e===e.toUpperCase()?e.toLowerCase():e.toUpperCase()).join("")],title:[0,t=>Ol(j(t[0]))],capitalize:[0,t=>{let e=[...j(t[0])];return e.length?e[0].toUpperCase()+e.slice(1).join("").toLowerCase():""}],strip:qo("strip"),lstrip:qo("lstrip"),rstrip:qo("rstrip"),removeprefix:[1,t=>j(t[0]).startsWith(Nt(t[1]))?j(t[0]).slice(t[1].length):j(t[0])],removesuffix:[1,t=>t[1]&&j(t[0]).endsWith(Nt(t[1]))?j(t[0]).slice(0,-t[1].length):j(t[0])],startswith:[1,3,t=>{let e=j(t[0]),[n,s]=hi(e,t[2],t[3]),r=e.slice(n,Math.max(n,s));return Cl(r,t[1],i=>r.startsWith(i))}],endswith:[1,3,t=>{let e=j(t[0]),[n,s]=hi(e,t[2],t[3]),r=e.slice(n,Math.max(n,s));return t[1]instanceof G||Nt(t[1],"endswith first arg must be str or a tuple of str, not "),Cl(r,t[1],i=>r.endsWith(i))}],find:[1,3,t=>di(pi(t[0]),Nt(t[1]),t[2],t[3])],rfind:[1,3,t=>di(pi(t[0]),Nt(t[1]),t[2],t[3],!0)],index:[1,3,t=>{let e=di(pi(t[0]),Nt(t[1]),t[2],t[3]);return e<0&&w("ValueError","substring not found"),e}],rindex:[1,3,t=>{let e=di(pi(t[0]),Nt(t[1]),t[2],t[3],!0);return e<0&&w("ValueError","substring not found"),e}],count:[1,3,t=>{let e=j(t[0]),[n,s]=hi(e,t[2],t[3]),r=e.slice(n,Math.max(n,s)),i=Nt(t[1]);return i===""?js(r)+1:r.split(i).length-1}],replace:[2,3,t=>{let e=j(t[0]),n=Nt(t[1],"replace() argument 1 must be str, not "),s=Nt(t[2],"replace() argument 2 must be str, not "),r=t[3]===void 0?-1:ee(t[3]);if(r<0)return e.split(n).join(s).slice(0)&&(n===""?s+[...e].join(s)+(e?s:""):e.split(n).join(s));let i=e,o=0;if(n===""){let a=[...e];return a.map((f,c)=>c<r?s+f:f).join("")+(a.length<r?s:"")}let l="";for(;o<r;){let a=i.indexOf(n);if(a<0)break;l+=i.slice(0,a)+s,i=i.slice(a+n.length),o++}return l+i}],join:[1,function*(t,e,n){let s=Gt(t[1]);if(!s){let r;try{r=yield*n.toArr(t[1])}catch(i){throw i instanceof B&&/not iterable/.test(Me(i.exc))&&Oe(i.exc.cls,k.TypeError)&&w("TypeError","can only join an iterable"),i}return Ll(j(t[0]),r)}return Ll(j(t[0]),s)}],ljust:[1,2,t=>Fo(j(t[0]),t[1],t[2],"l")],rjust:[1,2,t=>Fo(j(t[0]),t[1],t[2],"r")],center:[1,2,t=>Fo(j(t[0]),t[1],t[2],"c")],zfill:[1,t=>{let e=j(t[0]),n=ee(t[1])-js(e);if(n<=0)return e;let s=/^[+-]/.exec(e);return s?s[0]+"0".repeat(n)+e.slice(1):"0".repeat(n)+e}],isdigit:[0,Cs(/^[\p{Nd}²³¹⁰-⁹₀-₉]+$/u)],isdecimal:[0,Cs(new RegExp("^\\p{Nd}+$","u"))],isnumeric:[0,Cs(new RegExp("^\\p{N}+$","u"))],isalpha:[0,Cs(new RegExp("^\\p{L}+$","u"))],isalnum:[0,Cs(/^[\p{L}\p{N}]+$/u)],isspace:[0,Cs(/^[\s\x1c-\x1f\x85]+$/)],isupper:[0,t=>new RegExp("\\p{Lu}","u").test(j(t[0]))&&!new RegExp("\\p{Ll}","u").test(j(t[0]))],islower:[0,t=>new RegExp("\\p{Ll}","u").test(j(t[0]))&&!new RegExp("\\p{Lu}","u").test(j(t[0]))],istitle:[0,t=>new RegExp("\\p{L}","u").test(j(t[0]))&&Ol(j(t[0]))===j(t[0])],isidentifier:[0,t=>/^[\p{L}_][\p{L}\p{N}_]*$/u.test(j(t[0]))],isascii:[0,t=>/^[\x00-\x7f]*$/.test(j(t[0]))],isprintable:[0,t=>!new RegExp("[\\p{C}\\p{Zl}\\p{Zp}]|(?! )\\p{Zs}","u").test(j(t[0]))],partition:[1,t=>{let e=j(t[0]),n=Nt(t[1]);n||w("ValueError","empty separator");let s=e.indexOf(n);return s<0?Y(e,"",""):Y(e.slice(0,s),n,e.slice(s+n.length))}],rpartition:[1,t=>{let e=j(t[0]),n=Nt(t[1]);n||w("ValueError","empty separator");let s=e.lastIndexOf(n);return s<0?Y("","",e):Y(e.slice(0,s),n,e.slice(s+n.length))}],translate:[1,(t,e,n)=>{let s="";for(let r of j(t[0])){let i=r.codePointAt(0),o;try{o=t[1]instanceof D?t[1].get(i):n.getitem(t[1],i)}catch{o=void 0}s+=o===void 0?r:o===null?"":typeof o=="number"?String.fromCodePoint(o):o}return s}],format_map:[1,(t,e,n)=>Co(n,j(t[0]),[],t[1])],__format__:[1,t=>gn(t[0],t[1])],__getitem__:[1,(t,e,n)=>Sn(n,j(t[0]),t[1])],__contains__:[1,(t,e,n)=>$n(n,j(t[0]),t[1])]});var pi=t=>{let e=j(t);return Is.test(e)?Object.assign([...e],{indexOf2:0}).join(""):e};_i(k.str,{split:["sep=None maxsplit=-1",([t,e,n])=>(e!==null&&typeof j(e)!="string"&&w("TypeError",`must be str or None, not ${R(e)}`),se(Bo(j(t),j(e),ee(n))))],rsplit:["sep=None maxsplit=-1",([t,e,n])=>se(Dl(j(t),e,ee(n)))],splitlines:["keepends=False",([t,e])=>se(su(j(t),J(e)))],expandtabs:["tabsize=8",([t,e])=>{let n=0,s="";for(let r of j(t))if(r==="	"){let i=e>0?e-n%e:0;s+=" ".repeat(i),n+=i}else s+=r,n=r===`
`||r==="\r"?0:n+1;return s}],encode:["encoding=utf-8 errors=strict",([t,e,n])=>new V(Ft(j(t),e,n))]});k.str.d.set("format",ie("format",1,1/0,(t,e,n)=>Co(n,j(t[0]),t.slice(1),e),{kw:!0,owner:k.str}));k.str.d.set("maketrans",ie("maketrans",1,3,t=>{let e=new D;if(t.length===1){t[0]instanceof D||w("TypeError","if you give only one argument to maketrans it must be a dict");for(let[r,i]of t[0].items())e.set(typeof r=="string"?r.codePointAt(0):r,i);return e}let n=[...Nt(t[0])],s=[...Nt(t[1])];n.length!==s.length&&w("ValueError","the first two maketrans arguments must have equal length"),n.forEach((r,i)=>e.set(r.codePointAt(0),s[i].codePointAt(0)));for(let r of t[2]??"")e.set(r.codePointAt(0),null);return e},{stat:!0}));var zl=t=>{let e=String(t).toLowerCase().replace(/[\s_]/g,"-");return{utf8:"utf-8","utf-8":"utf-8",u8:"utf-8",ascii:"ascii","us-ascii":"ascii",latin1:"latin-1","latin-1":"latin-1","iso-8859-1":"latin-1","iso8859-1":"latin-1",l1:"latin-1","utf-16":"utf-16",utf16:"utf-16","utf-16-le":"utf-16-le","utf-16le":"utf-16-le","utf-16-be":"utf-16-be","utf-16be":"utf-16-be",cp1252:"cp1252","windows-1252":"cp1252","utf-8-sig":"utf-8-sig",cp437:"cp437"}[e]??w("LookupError",`unknown encoding: ${t}`)},Ul="€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ",Rl=(t,e,n,s,r)=>{let i=ke("UnicodeEncodeError",t,e,n,s,r);throw i.strf=()=>{let l=[...e.slice(n)][0].codePointAt(0),a=l<256?"\\x"+l.toString(16).padStart(2,"0"):l<65536?"\\u"+l.toString(16).padStart(4,"0"):"\\U"+l.toString(16).padStart(8,"0");return s-n===1?`'${t}' codec can't encode character '${a}' in position ${n}: ${r}`:`'${t}' codec can't encode characters in position ${n}-${s-1}: ${r}`},new B(i)};function Ft(t,e="utf-8",n="strict"){let s=zl(e);if(s==="utf-8"||s==="utf-8-sig"){let a=new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]").exec(t);if(a){if(n==="surrogateescape"){let c=[];for(let u of t){let d=u.codePointAt(0);d>=56448&&d<=56575?c.push(d-56320):c.push(...new TextEncoder().encode(u))}return Uint8Array.from(c)}n==="strict"&&Rl("utf-8",t,a.index,a.index+1,"surrogates not allowed"),t=t.replace(new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]","g"),n==="ignore"?"":"?")}let f=new TextEncoder().encode(t);return s==="utf-8"?f:Uint8Array.from([239,187,191,...f])}if(s.startsWith("utf-16")){let a=s.endsWith("be"),f=s==="utf-16"?[255,254]:[];for(let c=0;c<t.length;c++){let u=t.charCodeAt(c);a?f.push(u>>8,u&255):f.push(u&255,u>>8)}return Uint8Array.from(f)}let r=s==="ascii"?128:256,i=[],o=[...t],l=a=>{let f=a.codePointAt(0);if(s==="cp1252"||s==="cp437"){if(f<128||f>=160&&f<256&&s==="cp1252")return f;let c=Ul.indexOf(a);return c>=0?128+c:-1}return f<r?f:-1};for(let a=0;a<o.length;a++){let f=l(o[a]);if(f>=0){i.push(f);continue}if(n==="ignore")continue;if(n==="replace"){i.push(63);continue}if(n==="xmlcharrefreplace"){i.push(...ot(`&#${o[a].codePointAt(0)};`));continue}if(n==="backslashreplace"){let u=o[a].codePointAt(0);i.push(...ot(u<256?"\\x"+u.toString(16):u<65536?"\\u"+u.toString(16).padStart(4,"0"):"\\U"+u.toString(16).padStart(8,"0")));continue}let c=a+1;for(;c<o.length&&l(o[c])<0;)c++;Rl(s==="cp1252"?"charmap":s,t,a,c,s==="cp1252"?"character maps to <undefined>":`ordinal not in range(${r})`)}return Uint8Array.from(i)}function In(t,e="utf-8",n="strict"){let s=zl(e),r=(f,c,u,d=s)=>{let g=ke("UnicodeDecodeError",d,new V(Uint8Array.from(t)),f,c,u);throw g.strf=()=>c-f===1?`'${d}' codec can't decode byte 0x${t[f].toString(16).padStart(2,"0")} in position ${f}: ${u}`:`'${d}' codec can't decode bytes in position ${f}-${c-1}: ${u}`,new B(g)},i=f=>n==="ignore"?"":n==="backslashreplace"?"\\x"+f.toString(16).padStart(2,"0"):n==="surrogateescape"?String.fromCharCode(56320+f):"�";if(s==="utf-8-sig"&&(s="utf-8",t[0]===239&&t[1]===187&&t[2]===191&&(t=t.slice(3))),s==="utf-8"){try{return new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(Uint8Array.from(t))}catch{}let f="",c=0;for(;c<t.length;){let u=t[c];if(u<128){f+=String.fromCharCode(u),c++;continue}let d=u>=194&&u<=223?1:u>=224&&u<=239?2:u>=240&&u<=244?3:0;if(!d){n==="strict"&&r(c,c+1,"invalid start byte"),f+=i(u),c++;continue}let g=1;for(;g<=d;g++){let y=t[c+g],_=g===1?u===224?160:u===240?144:128:128,p=g===1?u===237?159:u===244?143:191:191;if(y===void 0||y<_||y>p)break}if(g<=d){if(n==="strict"&&r(c,c+g,t[c+g]===void 0?"unexpected end of data":"invalid continuation byte"),n==="replace"||n==="ignore")f+=i(u);else for(let y=0;y<g;y++)f+=i(t[c+y]);c+=g;continue}f+=new TextDecoder().decode(Uint8Array.from(t.slice(c,c+d+1))),c+=d+1}return f}if(s==="latin-1")return He(t);if(s==="ascii"){let f="";for(let c=0;c<t.length;c++)t[c]>127?(n==="strict"&&r(c,c+1,"ordinal not in range(128)"),f+=i(t[c])):f+=String.fromCharCode(t[c]);return f}if(s==="cp1252"||s==="cp437"){let f="";for(let c=0;c<t.length;c++){let u=t[c];[129,141,143,144,157].includes(u)?(n==="strict"&&r(c,c+1,"character maps to <undefined>","charmap"),f+=i(u)):f+=u>=128&&u<160?Ul[u-128]:String.fromCharCode(u)}return f}let o=s.endsWith("be"),l=0;s==="utf-16"&&t.length>1&&(t[0]===255&&t[1]===254?l=2:t[0]===254&&t[1]===255&&(o=!0,l=2));let a="";for(;l+1<t.length;l+=2)a+=String.fromCharCode(o?t[l]<<8|t[l+1]:t[l]|t[l+1]<<8);return l<t.length&&(n==="strict"&&r(l,l+1,"truncated data"),a+="�"),a}var gr=t=>{if(t instanceof V||t instanceof he)return t.b;w("TypeError",`a bytes-like object is required, not '${R(t)}'`)};for(let t of[k.bytes,k.bytearray]){let e=r=>t===k.bytes?new V(ot(r)):new he(ot(r)),n=r=>He(r.b),s=k.str.d;for(let r of["upper","lower","title","capitalize","swapcase","zfill"])ut(t,{[r]:[0,2,(i,o,l)=>e(s.get(r).f([n(i[0]),...i.slice(1)],o,l))]});for(let r of["strip","lstrip","rstrip","removeprefix","removesuffix","ljust","rjust","center","replace"])ut(t,{[r]:[0,3,(i,o,l)=>e(s.get(r).f([n(i[0]),...i.slice(1).map(a=>a===null||de(a)?a:He(gr(a)))],o,l))]});for(let r of["find","rfind","index","rindex","count","startswith","endswith"])ut(t,{[r]:[1,3,(i,o,l)=>{let a=f=>typeof f=="number"?String.fromCharCode(f):f instanceof G?Y(...f.a.map(a)):He(gr(f));return(/with$/.test(r)&&de(i[1])||typeof i[1]=="string")&&w("TypeError",/with$/.test(r)?`${r} first arg must be bytes or a tuple of bytes, not ${R(i[1])}`:`argument should be integer or bytes-like object, not '${R(i[1])}'`),s.get(r).f([n(i[0]),a(i[1]),...i.slice(2)],o,l)}]});for(let r of["isdigit","isalpha","isalnum","isspace","isupper","islower","isascii"])ut(t,{[r]:[0,i=>s.get(r).f([n(i[0])])]});_i(t,{split:["sep=None maxsplit=-1",([r,i,o])=>se(Bo(n(r),i===null?null:He(gr(i)),ee(o)).map(e))],rsplit:["sep=None maxsplit=-1",([r,i,o])=>se(Dl(n(r),i===null?null:He(gr(i)),ee(o)).map(e))],splitlines:["keepends=False",([r,i])=>se(n(r).split(new RegExp("(?<=\\n)")).map(o=>e(J(i)?o:o.replace(/\r?\n$/,""))))],decode:["encoding=utf-8 errors=strict",([r,i,o])=>In(r.b,i,o)]}),ut(t,{hex:[0,2,r=>{let i=Array.from(r[0].b,a=>a.toString(16).padStart(2,"0"));if(r[1]===void 0)return i.join("");let o=r[2]===void 0?1:ee(r[2]),l="";return i.forEach((a,f)=>{f&&(i.length-f)%o===0&&(l+=Me(r[1])),l+=a}),l}],join:[1,function*(r,i,o){let l=yield*o.toArr(r[1]);return e(l.map((a,f)=>(a instanceof V||a instanceof he||w("TypeError",`sequence item ${f}: expected a bytes-like object, ${R(a)} found`),He(a.b))).join(n(r[0])))}],partition:[1,r=>{let i=s.get("partition").f([n(r[0]),He(gr(r[1]))]);return Y(...i.a.map(e))}],translate:[1,r=>e(Array.from(r[0].b,i=>String.fromCharCode(r[1].b[i])).join(""))]}),t.d.set("fromhex",ie("fromhex",1,2,r=>{let i=Nt(r.at(-1),"fromhex() argument must be str, not "),o=i.replace(/\s/g,""),l=/[^0-9a-fA-F]/.exec(i.replace(/\s/g," ").replace(/ /g,"0"));return(l||o.length%2)&&w("ValueError",`non-hexadecimal number found in fromhex() arg at position ${l?l.index:i.length}`),new(t===k.bytes?V:he)(Uint8Array.from(o.match(/../g)??[],a=>parseInt(a,16)))},{stat:!0}))}ut(k.bytearray,{append:[1,t=>{let e=ee(t[1]);(e<0||e>255)&&w("ValueError","byte must be in range(0, 256)"),t[0].b=Uint8Array.from([...t[0].b,e])}],extend:[1,(t,e,n)=>{t[0].b=Uint8Array.from([...t[0].b,...n.arr(t[1])])}],clear:[0,t=>{t[0].b=new Uint8Array(0)}],reverse:[0,t=>{t[0].b=t[0].b.slice().reverse()}],copy:[0,t=>new he(t[0].b.slice())],pop:[0,1,t=>{let e=[...t[0].b];e.length||w("IndexError","pop from empty bytearray");let[n]=e.splice(t[1]===void 0?-1:ee(t[1]),1);return t[0].b=Uint8Array.from(e),n}]});var ru=t=>t.a,zo=(t,e,n,s)=>{let r=t.length;n=n===void 0?0:ee(n),s=s===void 0?r:ee(s),n<0&&(n=Math.max(0,n+r)),s<0&&(s+=r);for(let i=n;i<Math.min(s,r);i++)if(Fe(t[i],e))return i;return-1},iu=(t,e)=>{let n=t.every(r=>typeof r=="number"),s=!n&&t.every(r=>typeof r=="string"&&!Is.test(r));return n?t.sort((r,i)=>r-i):s?t.sort((r,i)=>r<i?-1:r>i?1:0):t.sort((r,i)=>J(Ct("<",r,i))?-1:J(Ct("<",i,r))?1:0),t};function*Go(t,e,n,s){let r=e.slice();if(s&&r.reverse(),n!==null){let i=[];for(let a of r)i.push([yield*t.callG(n,[a]),a]);let o=i.map(a=>a[0]),l=o.every(a=>typeof a=="number")||o.every(a=>typeof a=="string"&&!Is.test(a));i.sort(l?(a,f)=>a[0]<f[0]?-1:a[0]>f[0]?1:0:(a,f)=>J(Ct("<",a[0],f[0]))?-1:J(Ct("<",f[0],a[0]))?1:0),r=i.map(a=>a[1])}else iu(r);return s&&r.reverse(),r}ut(k.list,{append:[1,t=>{t[0].a.push(t[1])}],extend:[1,function*(t,e,n){let s=yield*n.toArr(t[1]),r=t[0].a,i=s.length;for(let o=0;o<i;o++)r.push(s[o])}],insert:[2,t=>{let e=ee(t[1]),n=t[0].a.length;e<0&&(e=Math.max(0,e+n)),t[0].a.splice(e,0,t[2])}],pop:[0,1,t=>{let e=t[0].a;if(e.length||w("IndexError","pop from empty list"),t[1]===void 0)return e.pop();let n=ee(t[1]);return n<0&&(n+=e.length),(n<0||n>=e.length)&&w("IndexError","pop index out of range"),e.splice(n,1)[0]}],remove:[1,t=>{let e=zo(t[0].a,t[1]);e<0&&w("ValueError","list.remove(x): x not in list"),t[0].a.splice(e,1)}],clear:[0,t=>{t[0].a.length=0}],copy:[0,t=>se(t[0].a.slice())],reverse:[0,t=>{t[0].a.reverse()}],index:[1,3,t=>{let e=zo(t[0].a,t[1],t[2],t[3]);return e<0&&w("ValueError",`${W(t[1])} is not in list`),e}],count:[1,t=>t[0].a.filter(e=>Fe(e,t[1])).length],__reversed__:[0,t=>mi(t[0])]});_i(k.list,{sort:["* key=None reverse=False",function*([t,e,n],s){t.a=yield*Go(s,t.a,e,J(n))}]});ut(k.tuple,{index:[1,3,t=>{let e=zo(ru(t[0]),t[1],t[2],t[3]);return e<0&&w("ValueError","tuple.index(x): x not in tuple"),e}],count:[1,t=>t[0].a.filter(e=>Fe(e,t[1])).length]});ut(k.range,{index:[1,t=>{let e=Gt(t[0]).indexOf(t[1]);return e<0&&w("ValueError",`${W(t[1])} is not in range`),e}],count:[1,t=>+$n(null,t[0],t[1])]});k.range.gs={start:t=>t.start,stop:t=>t.stop,step:t=>t.step};k.slice.gs={start:t=>t.start,stop:t=>t.stop,step:t=>t.step};ut(k.slice,{indices:[1,t=>Y(...Wn(t[0],ee(t[1])))]});var mi=t=>{if(t instanceof D){let s=t.keys(),r=s.length;return new Se(()=>r>0?s[--r]:F,"dict_reversekeyiterator")}if(t instanceof nt){let s=Nn(t),r=s.length;return new Se(()=>r>0?s[--r]:F,"dict_reversevalueiterator")}if(t instanceof ft){let s=t.n;return new Se(()=>s>0?t.at(--s):F,"range_iterator")}if(t instanceof ue){let s=t.a.length;return new Se(()=>(s=Math.min(s,t.a.length),s>0?t.a[--s]:F),"list_reverseiterator")}let e=t instanceof le?null:Gt(t);if(!e){if(Hn(t)!==void 0&&X(ge(t),"__getitem__")){let s=Hn(t);return new Se(()=>s>0?ye.vm.getitem(t,--s):F,"reversed")}w("TypeError",`'${R(t)}' object is not reversible`)}let n=e.length;return new Se(()=>n>0?e[--n]:F,"reversed")},ou=(t,e)=>{throw new B(ke("KeyError",e))};function*Bl(t,e,n,s,r="update"){let i=e.cls.native||!X(e.cls,"__setitem__")?(o,l)=>e.set(o,l):null;if(n!==void 0)if(n instanceof D)for(let[o,l]of n.items())e.set(o,l);else if(n!==null&&typeof n=="object"&&ze(n.cls,"keys"))for(let o of yield*t.toArr(t.callSync(t.getattr(n,"keys"),[])))e.set(o,t.getitem(n,o));else{let o=yield*t.toArr(n),l=0;for(let a of o){let f;try{f=t.arr(a)}catch{w("TypeError",`cannot convert dictionary update sequence element #${l} to a sequence`)}f.length!==2&&w("ValueError",`dictionary update sequence element #${l} has length ${f.length}; 2 is required`),e.set(f[0],f[1]),l++}}if(s)for(let[o,l]of s.items())e.set(o,l);return null}ut(k.dict,{get:[1,2,t=>{let e=t[0].get(t[1]);return e===void 0?t[2]??null:e}],keys:[0,t=>new nt(t[0],"keys")],values:[0,t=>new nt(t[0],"values")],items:[0,t=>new nt(t[0],"items")],pop:[1,2,t=>{let e=t[0].get(t[1]);if(e===void 0){if(t[2]!==void 0)return t[2];ou(t[0],t[1])}return t[0].del(t[1]),e}],popitem:[0,t=>{let e=t[0].keys();e.length||w("KeyError","popitem(): dictionary is empty");let n=e.at(-1),s=t[0].get(n);return t[0].del(n),Y(n,s)}],setdefault:[1,2,t=>{let e=t[0].get(t[1]);return e!==void 0?e:(t[0].set(t[1],t[2]??null),t[2]??null)}],clear:[0,t=>{t[0].m.clear()}],copy:[0,t=>t[0].copy()],__reversed__:[0,t=>mi(t[0])]});k.dict.d.set("update",ie("update",1,2,function*(t,e,n){return yield*Bl(n,t[0],t[1],e)},{kw:!0,owner:k.dict}));k.dict.d.set("fromkeys",ie("fromkeys",2,3,function*(t,e,n){let s=t[0]===k.dict?new D:n.callSync(t[0],[]);for(let r of yield*n.toArr(t[1]))s.set(r,t[2]??null);return s},{cm:!0}));var is=function*(t,e){return e instanceof le?e:le.from(yield*t.toArr(e))};for(let t of[k.set,k.frozenset]){for(let[e,n]of[["union","|"],["intersection","&"],["difference","-"],["symmetric_difference","^"]])ut(t,{[e]:[0,1/0,function*(s,r,i){let o=s[0];for(let l of s.slice(1))o=Ps(n,o,yield*is(i,l));return o===s[0]&&(o=new le(o.fz),o.m=new Map(s[0].m)),o}]});ut(t,{issubset:[1,function*(e,n,s){return Ct("<=",e[0],yield*is(s,e[1]))}],issuperset:[1,function*(e,n,s){return Ct(">=",e[0],yield*is(s,e[1]))}],isdisjoint:[1,function*(e,n,s){return Ps("&",e[0],yield*is(s,e[1])).size===0}],copy:[0,e=>{let n=new le(e[0].fz);return n.m=new Map(e[0].m),n}]})}ut(k.set,{add:[1,t=>{t[0].add(t[1])}],remove:[1,t=>{t[0].del(t[1])||w("KeyError",t[1])}],discard:[1,t=>{t[0].del(t[1])}],pop:[0,t=>{let e=t[0].order();e.length||w("KeyError","pop from an empty set");let n=e[0];return t[0].del(n),n}],clear:[0,t=>{t[0].m.clear(),t[0].o=null}],update:[0,1/0,function*(t,e,n){for(let s of t.slice(1))for(let r of yield*n.toArr(s))t[0].add(r)}],intersection_update:[1,function*(t,e,n){t[0].m=Ps("&",t[0],yield*is(n,t[1])).m,t[0].o=null}],difference_update:[1,function*(t,e,n){t[0].m=Ps("-",t[0],yield*is(n,t[1])).m,t[0].o=null}],symmetric_difference_update:[1,function*(t,e,n){t[0].m=Ps("^",t[0],yield*is(n,t[1])).m,t[0].o=null}]});var Mn=t=>{let e=j(t);return typeof e=="boolean"?+e:e};ut(k.int,{bit_length:[0,t=>On(Mn(t[0]))],bit_count:[0,t=>{let e=xe(Mn(t[0]));return(e<0n?-e:e).toString(2).replace(/0/g,"").length}],conjugate:[0,t=>Mn(t[0])],is_integer:[0,()=>!0],as_integer_ratio:[0,t=>Y(Mn(t[0]),1)],__index__:[0,t=>Mn(t[0])]});k.int.gs={real:t=>Mn(t),imag:()=>0,numerator:t=>Mn(t),denominator:()=>1};_i(k.int,{to_bytes:["length=1 byteorder=big * signed=False",([t,e,n,s])=>{let r=xe(Mn(t));e=ee(e),r<0n&&!J(s)&&w("OverflowError","can't convert negative int to unsigned");let i=1n<<BigInt(e*8);(J(s)?r>=i/2n||r<-i/2n:r>=i)&&w("OverflowError","int too big to convert"),r<0n&&(r+=i);let o=new Uint8Array(e);for(let l=e-1;l>=0;l--)o[l]=Number(r&255n),r>>=8n;return n==="little"?o.reverse():n!=="big"&&w("ValueError","byteorder must be either 'little' or 'big'"),new V(o)}]});{let t=at("from_bytes","bytes byteorder=big * signed=False",([e,n,s],r)=>{let i=0n,o=[...e.b??r.arr(e)];n==="little"&&o.reverse();for(let l of o)i=i<<8n|BigInt(l);return J(s)&&o.length&&o[0]&128&&(i-=1n<<BigInt(o.length*8)),De(i)});t.stat=!0,k.int.d.set("from_bytes",t)}ut(k.float,{is_integer:[0,t=>Number.isInteger(t[0].v)],hex:[0,t=>{let e=t[0].v;if(e===0)return"0x0.0p+0";let n=Math.floor(Math.log2(Math.abs(e)));return`${e<0?"-":""}0x1.${Math.round((Math.abs(e)/2**n-1)*2**52).toString(16).padStart(13,"0")}p${n<0?"":"+"}${n}`}],as_integer_ratio:[0,t=>{let[e,n]=lr(t[0].v);return Y(De(t[0].v<0?-e:e),De(n))}],conjugate:[0,t=>t[0]]});k.float.gs={real:t=>t,imag:()=>Z(0)};var Do=function*(t,e,n){let s=yield new ss(t,e,n);if(s===F){let r=t.ret;throw t.ret=null,new B(r===null?ke("StopIteration"):ke("StopIteration",r))}return s},au=(t,e)=>t instanceof H?e.callSync(t,[]):t;ut(k.generator,{__next__:[0,(function*(t){return yield*Do(t[0],null,null)})],send:[1,function*(t){return yield*Do(t[0],t[1],null)}],throw:[1,3,function*(t,e,n){let s=au(t[1],n);t[2]instanceof st&&(s=t[2]),s instanceof st||w("TypeError","exceptions must be classes or instances deriving from BaseException, not "+R(s));let r=new B(s);return r.seen=!0,yield*Do(t[0],null,r)}],close:[0,function*(t){let e=t[0];if(e.st==="new")return e.st="done",null;if(e.st==="done")return null;try{(yield new ss(e,null,new B(ke("GeneratorExit"))))!==F&&w("RuntimeError","generator ignored GeneratorExit")}catch(n){if(!(n instanceof B)||!(Oe(n.exc.cls,k.GeneratorExit)||Oe(n.exc.cls,k.StopIteration)))throw n}return null}],__iter__:[0,t=>t[0]]});k.generator.gs={__name__:t=>t.name,__qualname__:t=>t.qual,gi_running:t=>t.st==="run"};var gi=k.object,os=(t,e)=>ut(t,e),Ml=t=>ge(t);os(gi,{__init__:[0,1/0,(t,e)=>{let n=ge(t[0]);return(t.length>1||e?.size)&&!X(n,"__new__")&&!(t[0]instanceof st)&&w("TypeError",X(n,"__init__")?"object.__init__() takes exactly one argument (the instance to initialize)":`${n.name}() takes no arguments`),null}],__repr__:[0,t=>{let e=Ml(t[0]);return t[0]instanceof _e&&t[0].v===void 0?`<${e.mod==="builtins"?e.qual:e.mod+"."+e.qual} object at ${lu(t[0])}>`:Vt(t[0],W)}],__str__:[0,t=>X(Ml(t[0]),"__repr__")?W(t[0]):Vt(t[0],Me)],__eq__:[1,t=>t[0]===t[1]?!0:t[0]instanceof _e&&t[0].v===void 0?yt:Vt(t[0],e=>Fe(e,t[1]))],__ne__:[1,t=>!Fe(t[0],t[1])],__hash__:[0,t=>t[0]instanceof _e&&t[0].v===void 0?Ln(new Uo(t[0])):Vt(t[0],Ln)],__setattr__:[2,(t,e,n)=>{if(t[0]instanceof H)return t[0].native&&w("TypeError",`cannot set '${t[1]}' attribute of immutable type '${t[0].name}'`),t[0].d.set(t[1],t[2]),ye.ver++,null;n.setraw(t[0],t[1],t[2])===Be&&n.callSync(...n.tail)}],__delattr__:[1,(t,e,n)=>{t[0].d?.del(t[1])||n.noattr(t[0],t[1])}],__getattribute__:[1,(t,e,n)=>n.getattr(t[0],t[1])],__format__:[1,t=>t[1]?Vt(t[0],e=>gn(e,t[1])):Me(t[0])],__dir__:[0,(t,e,n)=>n.callSync(n.builtins.get("dir"),[t[0]])]});gi.d.get("__init__").kw=!0;for(let t of["__lt__","__le__","__gt__","__ge__"]){let e={__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];for(let n of[k.int,k.float,k.str,k.list,k.tuple])os(n,{[t]:[1,s=>{try{return Vt(s[0],r=>Ct(e,r,s[1]))}catch{return yt}}]})}var Uo=class{constructor(e){this.o=e,this.cls=gi}},lu=t=>/at (0x[0-9a-f]+)/.exec(W(new Ae(t,new Ie("x",()=>null))))[1];function Vt(t,e){if(t===null||typeof t!="object")return e(t);if(t instanceof _e)return t.v!==void 0?e(t.v):e(t);let n=t.cls,s=n.mro.find(i=>i.native);if(n===s)return e(t);let r=Object.hasOwn(t,"cls");t.cls=s;try{return e(t)}finally{r?t.cls=n:delete t.cls}}{let t=ie("__new__",1,1/0,(e,n,s)=>{let r=e[0];if(r instanceof H||w("TypeError",`object.__new__(X): X is not a type object (${R(r)})`),r.abs?.length&&w("TypeError",`Can't instantiate abstract class ${r.name} without an implementation for abstract method${r.abs.length>1?"s":""} ${r.abs.map(o=>`'${o}'`).join(", ")}`),r.alloc)return r.alloc(r,e.slice(1));let i=r.mro.find(o=>o.make);return s.wrapPrim(r,s.callSync(i.make,e.slice(1),null))},{kw:!0,stat:!0});gi.d.set("__new__",t);for(let e of[k.int,k.str,k.float,k.tuple])e.d.set("__new__",t)}for(let t of[k.list,k.tuple,k.dict,k.set,k.frozenset,k.str,k.bytes,k.bytearray,k.range])os(t,{__len__:[0,e=>Vt(e[0],Hn)],__iter__:[0,(e,n,s)=>Vt(e[0],r=>Os(s,r))],__contains__:[1,(e,n,s)=>Vt(e[0],r=>{let i=$n(s,r,e[1]);return i===void 0?!1:i})]});for(let t of[k.list,k.tuple,k.dict,k.bytes,k.bytearray,k.range])os(t,{__getitem__:[1,(e,n,s)=>Vt(e[0],r=>Sn(s,r,e[1]))]});for(let t of[k.list,k.dict,k.bytearray])os(t,{__setitem__:[2,(e,n,s)=>Vt(e[0],r=>{ns(s,r,e[1],e[2])})],__delitem__:[1,(e,n,s)=>Vt(e[0],r=>{As(s,r,e[1])})]});{let t=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor"];for(let e of[k.int,k.float,k.str,k.list,k.tuple,k.set,k.frozenset,k.dict])t.forEach((n,s)=>{e===k.str&&![0,2,5].includes(s)||(e===k.list||e===k.tuple)&&![0,2].includes(s)||e===k.dict&&s!==10||(e===k.set||e===k.frozenset)&&![1,9,10,11].includes(s)||e===k.float&&s>6||os(e,{[`__${n}__`]:[1,r=>Vt(r[0],i=>Kn(s,j(i),j(r[1]))??yt)],[`__r${n}__`]:[1,r=>Vt(r[0],i=>Kn(s,j(r[1]),j(i))??yt)]})});for(let e of[k.int,k.float])os(e,{__neg__:[0,n=>Kn(2,j(n[0]),-1)],__abs__:[0,n=>J(Ct("<",n[0],0))?Kn(2,j(n[0]),-1):j(n[0])],__bool__:[0,n=>J(j(n[0]))],__int__:[0,n=>de(j(n[0]))?Mn(n[0]):Cn(n[0].v)],__float__:[0,n=>Z(bt(j(n[0])))],__round__:[0,1,(n,s,r)=>r.callSync(r.builtins.get("round"),n)]})}k.list.alloc=t=>{let e=new ue([]);return t!==k.list&&(e.cls=t),e};k.dict.alloc=t=>{let e=new D;return t!==k.dict&&(e.cls=t),e};k.set.alloc=t=>{let e=new le(!1);return e.cls=t,e};k.list.d.set("__init__",ie("list",1,2,function*(t,e,n){t[0].a=t[1]===void 0?[]:(yield*n.toArr(t[1])).slice()},{stat:!0}));k.set.d.set("__init__",ie("set",1,2,function*(t,e,n){if(t[1]!==void 0)for(let s of yield*n.toArr(t[1]))t[0].add(s)},{stat:!0}));k.dict.d.set("__init__",ie("dict",1,2,function*(t,e,n){yield*Bl(n,t[0],t[1],e)},{kw:!0,stat:!0}));for(let t of[k.list,k.set,k.dict]){let e=t.d.get("__init__");e.owner=t,e.stat=!1,e.name="__init__"}k.tuple.make=ie("tuple",0,1,function*(t,e,n){return t[0]===void 0?Y():t[0]instanceof G&&t[0].cls===k.tuple?t[0]:new G((yield*n.toArr(t[0])).slice())});k.frozenset.make=ie("frozenset",0,1,function*(t,e,n){return t[0]===void 0?new le(!0):le.from(yield*n.toArr(t[0]),!0)});k.str.make=at("str","object='' encoding=None errors=None",([t,e,n])=>e!==null||n!==null?(t instanceof V||t instanceof he||w("TypeError",typeof t=="string"?"decoding str is not supported":`decoding to str: need a bytes-like object, ${R(t)} found`),In(t.b,e??"utf-8",n??"strict")):Me(t));k.int.make=at("int","x=0 / base=None",([t,e])=>{let n=j(t);if(e!==null&&(e=ee(e),e!==0&&(e<2||e>36)&&w("ValueError","int() base must be >= 2 and <= 36, or 0"),typeof n!="string"&&!(n instanceof V)&&w("TypeError","int() can't convert non-string with explicit base")),typeof n=="number"||typeof n=="bigint")return n;if(typeof n=="boolean")return+n;if(n instanceof ce)return Cn(n.v);let s=X(ge(t),"__int__")??X(ge(t),"__index__");if(s)return ye.vm.callSync(s,[t]);if(typeof n=="string"||n instanceof V||n instanceof he){let r=typeof n=="string"?n:He(n.b),i=ei(r,e??10);return i===void 0&&w("ValueError",`invalid literal for int() with base ${e??10}: ${W(n)}`),i}w("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${R(t)}'`)});k.float.make=ie("float",0,1,([t=0])=>{let e=j(t);if(e instanceof ce)return e;if(de(e))return Z(bt(e));let n=X(ge(t),"__float__");if(n)return ye.vm.callSync(n,[t]);if(typeof e=="string"||e instanceof V){let s=hl(typeof e=="string"?e:He(e.b));return s===void 0&&w("ValueError",`could not convert string to float: ${W(e)}`),Z(s)}w("TypeError",`float() argument must be a string or a real number, not '${R(t)}'`)});k.bool.make=ie("bool",0,1,([t])=>t===void 0?!1:J(t));var Gl=(t,e)=>at(t,"source=None encoding=None errors=strict",function*([n,s,r],i){if(n===null)return new e(new Uint8Array(0));if(typeof j(n)=="string")return s===null&&w("TypeError","string argument without an encoding"),new e(Ft(j(n),s,r));if(n instanceof V||n instanceof he)return new e(Uint8Array.from(n.b));if(de(n)){let a=ee(n);return a<0&&w("ValueError","negative count"),a>2e8&&w("MemoryError",""),new e(new Uint8Array(a))}let o=X(ge(n),"__bytes__");if(o)return i.callSync(o,[n]);let l;try{l=yield*i.toArr(n)}catch(a){throw a instanceof B&&/not iterable/.test(Me(a.exc))&&w("TypeError",`cannot convert '${R(n)}' object to ${t}`),a}return new e(Uint8Array.from(l,a=>{let f=ee(a);return(f<0||f>255)&&w("ValueError",`${t==="bytes"?"bytes":"byte"} must be in range(0, 256)`),f}))});k.bytes.make=Gl("bytes",V);k.bytearray.make=Gl("bytearray",he);k.range.make=ie("range",1,3,t=>{let[e,n,s]=t.map(r=>de(r)||r!==null&&typeof r=="object"&&!(r instanceof ce)?ee(r):w("TypeError",`'${R(r)}' object cannot be interpreted as an integer`));return s===0&&w("ValueError","range() arg 3 must not be zero"),t.length===1?new ft(0,e,1):new ft(e,n,s??1)});k.slice.make=ie("slice",1,3,t=>t.length===1?new wt(null,t[0],null):new wt(t[0],t[1],t[2]??null));k.property.make=at("property","fget=None fset=None fdel=None doc=None",([t,e,n,s])=>new At(t,e,n,s));ut(k.property,{getter:[1,t=>new At(t[1],t[0].s,t[0].del)],setter:[1,t=>new At(t[0].g,t[1],t[0].del)],deleter:[1,t=>new At(t[0].g,t[0].s,t[1])]});k.property.gs={fget:t=>t.g,fset:t=>t.s,fdel:t=>t.del};k.staticmethod.make=ie("staticmethod",1,1,([t])=>new Bt(t));k.classmethod.make=ie("classmethod",1,1,([t])=>new _n(t));k.staticmethod.gs={__func__:t=>t.f};k.classmethod.gs={__func__:t=>t.f};k.type.make=null;k.type.d.set("__call__",ie("__call__",1,1/0,function*(t,e,n){let s=n.build(t[0],t.slice(1),e);return s!==void 0?s:yield new Rn(n.nf)},{kw:!0,owner:k.type}));k.type.d.set("__new__",ie("__new__",4,4,(t,e,n)=>n.mkclass(t[0],t[1],t[2].a.length?t[2].a:[k.object],t[3]),{kw:!0,stat:!0}));k.type.d.set("__init__",ie("__init__",1,4,()=>null,{kw:!0,owner:k.type}));k.type.d.set("__instancecheck__",ie("__instancecheck__",2,2,t=>Gn(t[1],t[0]),{owner:k.type}));k.module.make=ie("module",1,2,([t,e])=>{let n=new Ue(t);return n.d.set("__doc__",e??null),n});k.function.gs={__name__:t=>t.name,__qualname__:t=>t.qual,__doc__:t=>t.doc,__module__:t=>t.G2??t.g.get("__name__")??null,__defaults__:t=>t.defs.length?Y(...t.defs):null,__kwdefaults__:t=>t.kwd,__annotations__:t=>t.ann??=new D,__code__:t=>t.code,__globals__:t=>t.g,__closure__:t=>t.cells.length?Y(...t.cells):null,__dict__:t=>t.d??=new D};k.function.ss={__name__:(t,e)=>{t.name=e},__qualname__:(t,e)=>{t.qual=e},__doc__:(t,e)=>{t.doc=e},__module__:(t,e)=>{t.G2=e},__defaults__:(t,e)=>{t.defs=e?.a??[]},__annotations__:(t,e)=>{t.ann=e}};k.cell.gs={cell_contents:t=>t.v};var fu={__self__:t=>t.self,__func__:t=>t.f,__name__:t=>t.f.name,__qualname__:t=>t.f.qual??`${t.f.owner?.name}.${t.f.name}`,__doc__:t=>t.f.doc,__module__:t=>t.f.g?.get("__name__")??null};k.method.gs=fu;var Vl={__name__:t=>t.name??t.f.name,__qualname__:t=>(t.owner??t.f?.owner?(t.owner??t.f.owner).name+".":"")+(t.name??t.f.name),__doc__:t=>t.doc??null,__module__:t=>t.owner?void 0:t.mod??"builtins",__self__:t=>t.self??null};k.builtin_function_or_method.gs=Vl;k.wrapper.gs=Vl;Object.defineProperty(Ae.prototype,"cls",{get(){return this.f instanceof Ie?k.builtin_function_or_method:k.method}});Object.defineProperty(Object.getPrototypeOf(new $e({})),"call",{value:void 0});ut(k.BaseException,{__init__:[0,1/0,t=>{t[0].args=t.slice(1)}],with_traceback:[1,t=>(t[0].tb=t[1]?.L??null,t[0])],add_note:[1,t=>{(t[0].notes??=se([])).a.push(t[1])}]});k.BaseException.gs={args:t=>Y(...t.args),__traceback__:t=>t.tb?new Qt(t.tb):null,__cause__:t=>t.cause,__context__:t=>t.ctx,__suppress_context__:t=>t.sup,__notes__:t=>t.notes??void 0};k.BaseException.ss={args:(t,e)=>{t.args=ye.vm.arr(e)},__cause__:(t,e)=>{t.cause=e,t.sup=!0},__context__:(t,e)=>{t.ctx=e},__traceback__:(t,e)=>{t.tb=e?.L??null},__suppress_context__:(t,e)=>{t.sup=e}};k.StopIteration.gs={value:t=>t.args[0]??null};k.SystemExit.gs={code:t=>t.args.length>1?Y(...t.args):t.args[0]??null};k.ImportError.gs={name:t=>t.mn??null,path:()=>null,msg:t=>t.args[0]??null};k.AttributeError.gs={name:t=>t.an??null,obj:t=>t.ao??null};k.NameError.gs={name:t=>t.nn??null};k.SyntaxError.gs={msg:t=>t.args[0]??null,lineno:t=>t.sy?.l??null,offset:t=>t.sy?t.sy.c+1:null,text:t=>t.sy?.text??null,filename:t=>t.sy?.file??null};k.UnicodeError.gs={encoding:t=>t.args[0],object:t=>t.args[1],start:t=>t.args[2],end:t=>t.args[3],reason:t=>t.args[4]};var Wl={ENOENT:[2,"No such file or directory","FileNotFoundError"],EACCES:[13,"Permission denied","PermissionError"],EPERM:[1,"Operation not permitted","PermissionError"],EEXIST:[17,"File exists","FileExistsError"],ENOTDIR:[20,"Not a directory","NotADirectoryError"],EISDIR:[21,"Is a directory","IsADirectoryError"],ENOTEMPTY:[39,"Directory not empty","OSError"],ELOOP:[40,"Too many levels of symbolic links","OSError"],ECONNREFUSED:[111,"Connection refused","ConnectionRefusedError"],ETIMEDOUT:[110,"Connection timed out","TimeoutError"],ECONNRESET:[104,"Connection reset by peer","ConnectionResetError"],EHOSTUNREACH:[113,"No route to host","OSError"],EADDRINUSE:[98,"Address already in use","OSError"],EBADF:[9,"Bad file descriptor","OSError"],EPIPE:[32,"Broken pipe","BrokenPipeError"],EINVAL:[22,"Invalid argument","OSError"],ESRCH:[3,"No such process","ProcessLookupError"],ENOTCONN:[107,"Transport endpoint is not connected","OSError"],ENOEXEC:[8,"Exec format error","OSError"]},Fl=Object.fromEntries(Object.values(Wl).map(t=>[t[0],t[2]]));{let t=k.OSError.alloc,e=(n,s)=>{n===k.OSError&&s.length>=2&&Fl[s[0]]&&(n=k[Fl[s[0]]]);let r=t(n,s);return s.length>=2&&s.length<=5&&(r.en=s[0],r.es=s[1],s.length>=3&&(r.fn=s[2],r.args=s.slice(0,2)),s.length===5&&(r.fn2=s[4])),r};for(let n of si)Oe(k[n],k.OSError)&&(k[n].alloc=e);k.OSError.d.set("__init__",ie("__init__",1,1/0,n=>{let s=e(k.OSError,n.slice(1));for(let r of["en","es","fn","fn2"])s[r]!==void 0&&(n[0][r]=s[r]);n[0].args=s.args},{owner:k.OSError})),k.OSError.gs={errno:n=>n.en??null,strerror:n=>n.es??null,filename:n=>n.fn??null,filename2:n=>n.fn2??null}}var We=(t,e,n)=>{let[s,r,i]=Wl[t]??[5,t,"OSError"],o=k.OSError.alloc(k[i],n!==void 0?[s,r,e,null,n]:e===void 0?[s,r]:[s,r,e]);throw new B(o)};var uu=new Set(["match","case","type","_"]),Kl=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]],Hl=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),du={Attr:"attribute",Sub:"subscript",Star:"starred",Name:"name",List:"list",Tuple:"tuple",Lambda:"lambda",Call:"function call",Bin:"expression",Bool:"expression",Un:"expression",GenExp:"generator expression",Yield:"yield expression",YieldFrom:"yield expression",ListComp:"list comprehension",SetComp:"set comprehension",DictComp:"dict comprehension",Dict:"dict literal",Set:"set display",FStr:"f-string expression",Num:"literal",Str:"literal",Bytes:"literal",Cmp:"comparison",IfExp:"conditional expression",Walrus:"named expression"},as=t=>t.k==="Const"?{true:"True",false:"False",null:"None"}[String(t.v)]??"ellipsis":du[t.k]??"expression";function Fn(t,{mode:e="exec"}={}){let n=new ri(t.replace(/\r\n?/g,`
`));n.run();let s=new Vo(n),r=e==="eval"?s.evalInput():s.file();return r.warn=n.warn??[],r}var Vo=class{constructor(e){this.L=e,this.T=e.T,this.p=0,this.t=this.T[0],this.t?.t==="err"&&this.fail()}next(){let e=this.t;return this.last=e,this.t=this.T[++this.p],this.t?.t==="err"&&(this.pend=!0),e}fail(e,n,s,r){if(e){n??=this.t,s??=n;let f=new et(e,n.l,n.c,s.el,s.ec,r),c=this.L.open,u=this.T.at(-1);if(this.t.t==="end")f.more=!0;else if(u.t==="err"&&!this.trying)throw u.e.more&&this.t.t!=="err",u.e;if(c&&!this.trying&&(this.t.l>c.l||!this.T.slice(this.p+1).some(d=>!["nl","end","out"].includes(d.t)))){let d=new et(`'${c.v}' was never closed`,c.l,c.c);throw d.more=f.more,d}throw f}let i=this.t;if(i.t==="err")throw this.L.open&&!i.e.more&&!/paren|unmatched|unterminated/.test(i.e.message)&&this.L.open.l<i.l,i.e;let o=this.L.open,l=this.T.at(-1);if(l.t==="err")throw l.e;if(o&&(i.l>o.l||i.t==="nl"||i.t==="end")){let f=new et(`'${o.v}' was never closed`,o.l,o.c);throw f.more=!this.T.slice(this.p).some(c=>!["nl","end","out"].includes(c.t)),f}if(i.t==="in")throw new et("unexpected indent",i.l,this.eol(i.l),i.l,-1,"IndentationError");if(i.t==="out"){let f=this.T[this.p+1]??i;throw new et("invalid syntax",f.l,f.c,f.el,f.ec)}let a=new et("invalid syntax",i.l,i.c,i.el,Math.max(i.ec,i.c+1));throw i.t==="end"&&(a.more=!0),a}eol(e){return(this.L.s.split(`
`)[e-1]??"").length}is(e){let n=this.t;return n.v===e&&(n.t==="op"||n.t==="kw")}soft(e){return this.t.t==="name"&&this.t.v===e}eat(e){return this.is(e)?(this.next(),!0):!1}need(e){if(this.is(e))return this.next();this.fail()}colon(e){if(this.is(":"))return this.next();!e&&this.t.t!=="nl"&&this.fail(),this.t.t==="err"&&this.fail(),this.is("=")&&this.lastExpr,this.L.open&&(this.t.l>this.L.open.l||this.t.t==="nl")&&this.fail(),this.fail("expected ':'")}mk(e,n,s){let r=this.last??n;return{k:e,l:n.l,c:n.c,el:r.el,ec:r.ec,...s}}file(){let e=[];for(;this.t.t!=="end";){if(this.t.t==="nl"){this.next();continue}this.t.t==="in"&&this.fail("unexpected indent",{l:this.t.l,c:this.eol(this.t.l),el:this.t.l,ec:-1},void 0,"IndentationError"),e.push(...this.stmt())}return{k:"Module",body:e,l:1,c:0}}evalInput(){this.t.t==="in"&&this.next();let e=this.exprs();for(;this.t.t==="nl"||this.t.t==="out";)this.next();return this.t.t!=="end"&&this.fail(),{k:"Expression",body:e,l:1,c:0}}block(e,n){if(this.t.t!=="nl")return this.simple();if(this.next(),this.t.t!=="in"){let r=this.t,i=new et(`expected an indented block after ${e} on line ${n.l}`,r.l,r.c,r.el,Math.max(r.ec,r.c+1),"IndentationError");if(r.t==="err"&&this.fail(),(r.t==="end"||r.t==="out"&&this.T[this.p+1]?.t==="end")&&(i.more=!0),r.t==="end"||r.t==="out"){let o=this.T.slice(this.p).find(l=>l.t!=="out");if(i.l=o.l,i.c=o.c,i.el=o.el,i.ec=Math.max(o.ec,o.c+1),o.t==="end"){let l=this.L.s.replace(/\n$/,"").split(`
`);i.l=l.length,i.c=l.at(-1).length,i.ec=i.c+1,i.el=i.l}}throw i}this.next();let s=[];for(;this.t.t!=="out"&&this.t.t!=="end";){if(this.t.t==="nl"){this.next();continue}this.t.t==="in"&&this.fail("unexpected indent",{l:this.t.l,c:this.eol(this.t.l),el:this.t.l,ec:-1},void 0,"IndentationError"),s.push(...this.stmt())}if(this.t.t==="out"){let r=this.last;this.next(),this.last=r}return s}stmt(){let e=this.t;if(e.t==="kw")switch(e.v){case"if":return[this.ifs()];case"while":{this.next();let n=this.cond();this.colon();let s=this.block("'while' statement",e),r=this.elses();return[this.mk("While",e,{test:n,body:s,els:r})]}case"for":return[this.fors()];case"try":return[this.trys()];case"with":return[this.withs()];case"def":return[this.def([])];case"class":return[this.cls([])];case"async":this.fail("async functions are not part of this simulation",e)}if(this.is("@")){let n=[],s=this.t;for(;this.eat("@");)n.push(this.named()),this.t.t!=="nl"&&this.fail(),this.next();if(this.is("def"))return[Object.assign(this.def(n),{dl:s.l})];if(this.is("class"))return[Object.assign(this.cls(n),{dl:s.l})];this.fail()}return this.soft("match")&&this.isMatch()?[this.match()]:this.simple()}simple(){let e=[];for(;;){if(e.push(this.small()),this.eat(";")){if(this.t.t==="nl")break;continue}break}if(this.t.t==="nl")return this.next(),e;if(this.t.t==="end")return e;this.afterExpr(e.at(-1)),this.fail()}afterExpr(e){let n=e?.k==="Expr"?e.v:null;if(n?.k==="Name"&&["print","exec"].includes(n.id)&&!["=",".","[","("].includes(this.t.v)&&["name","num","str","fstr","kw"].includes(this.t.t)){let s=this.quiet(()=>this.exprs());s&&this.fail(`Missing parentheses in call to '${n.id}'. Did you mean ${n.id}(...)?`,n,s)}}quiet(e){let n=this.p,s=this.t,r=this.last,i=this.trying;this.trying=!0;try{return e()}catch(o){if(!(o instanceof et))throw o;return this.p=n,this.t=s,this.last=r,null}finally{this.trying=i}}small(){let e=this.t;if(e.t==="kw")switch(e.v){case"pass":case"break":case"continue":return this.next(),this.mk(e.v[0].toUpperCase()+e.v.slice(1),e);case"return":return this.next(),this.mk("Return",e,{v:this.endOf()?null:this.exprs(!0)});case"raise":{if(this.next(),this.endOf())return this.mk("Raise",e,{v:null,cause:null});let i=this.expr(),o=this.eat("from")?this.expr():null;return this.mk("Raise",e,{v:i,cause:o})}case"global":case"nonlocal":{this.next();let i=[this.ident()];for(;this.eat(",");)i.push(this.ident());return this.mk(e.v==="global"?"Global":"Nonlocal",e,{names:i})}case"del":{this.next();let i=this.exprs(!0);return this.target(i,"delete"),this.mk("Del",e,{v:i})}case"assert":{this.next();let i=this.expr(),o=this.eat(",")?this.expr():null;return this.mk("Assert",e,{test:i,msg:o})}case"import":{this.next();let i=[];do{let o=this.t,l=this.dotted();i.push(this.mk("alias",o,{path:l,as:this.eat("as")?this.ident():null}))}while(this.eat(","));return this.is("from")&&this.fail("Did you mean to use 'from ... import ...' instead?",e),this.mk("Import",e,{names:i})}case"from":return this.fromImport();case"else":case"elif":case"except":case"finally":case"in":case"is":case"and":case"or":case"as":this.fail()}if(e.t==="name"&&e.v==="type"&&this.T[this.p+1]?.t==="name"&&this.T[this.p+2]?.v==="="){this.next();let i=this.next();this.next();let o=this.expr();return this.mk("Assign",e,{targets:[{...i,k:"Name",id:i.v}],v:o})}let n=()=>{this.t.t==="name"&&this.T[this.p+1]?.v===":="&&(this.next(),this.fail())};n();let s=this.exprs(!0),r=this.t;if(r.t==="op"){if(r.v==="="){let i=[s];for(;this.eat("=");)n(),i.push(this.is("yield")?this.yieldExpr():this.exprs(!0));let o=i.pop();for(let l of i)this.target(l,"assign","here. Maybe you meant '==' instead of '='?");return this.mk("Assign",e,{targets:i,v:o})}if(Hl.has(r.v)){["Name","Attr","Sub"].includes(s.k)||this.fail(`'${as(s)}' is an illegal expression for augmented assignment`,s),this.next();let i=this.is("yield")?this.yieldExpr():this.exprs();return this.mk("Aug",e,{target:s,op:r.v.slice(0,-1),v:i})}if(r.v===":"){if(s.k==="Name"||s.k==="Attr"||s.k==="Sub"){this.T[this.p+1]?.t==="nl"&&this.fail(),this.next();let i=this.expr(),o=this.eat("=")?this.is("yield")?this.yieldExpr():this.exprs(!0):null;return this.mk("Ann",e,{target:s,ann:i,v:o})}(s.k==="List"||s.k==="Tuple")&&this.T[this.p+1]?.t!=="nl"&&this.fail(`only single target (not ${s.k.toLowerCase()}) can be annotated`,s)}}return this.mk("Expr",e,{v:s})}endOf(){return this.t.t==="nl"||this.t.t==="end"||this.is(";")}ident(){if(this.t.t==="name")return this.next().v;this.t.t,this.fail()}dotted(){let e=this.ident();for(;this.eat(".");)e+="."+this.ident();return e}fromImport(){let e=this.next(),n=0;for(;this.is(".")||this.is("...");)n+=this.next().v.length;let s=n&&this.is("import")?"":this.dotted();if(this.need("import"),this.is("*"))return this.next(),this.mk("From",e,{mod:s,level:n,names:[{name:"*",as:null}]});let r=this.eat("("),i=[];this.t.t==="nl"&&this.fail();do{if(r&&this.is(")"))break;let o=this.t,l=this.ident();i.push(this.mk("alias",o,{name:l,as:this.eat("as")?this.ident():null}))}while(this.eat(",")&&!(this.t.t==="nl"&&this.fail("trailing comma not allowed without surrounding parentheses")));return r&&this.need(")"),this.mk("From",e,{mod:s,level:n,names:i})}target(e,n,s=""){switch(e.k){case"Name":e.id==="__debug__"&&this.fail("cannot assign to __debug__",e);return;case"Attr":case"Sub":return;case"Tuple":case"List":for(let r of e.v)this.target(r,n,"");return;case"Star":n==="delete"&&this.fail("cannot delete starred",e),this.target(e.v,n);return;default:{let r=as(e),i=["True","False","None","ellipsis"].includes(r);this.fail(`cannot ${n==="delete"?"delete":"assign to"} ${r}${i&&r!=="ellipsis"?"":s&&n!=="delete"?" "+s:""}`,e)}}}cond(){let e=this.named();if(this.is("=")){let n=this.T[this.p+1];if(e.k==="Name"||["Num","Str","Const","Call","Attr","Sub","Bin","Cmp","Bool","Un"].includes(e.k)){this.next();let s=this.quiet(()=>this.bitor());if(s&&!this.is("=")&&!this.is(":=")){let r=e.k==="Name"?"invalid syntax. Maybe you meant '==' or ':=' instead of '='?":e.k==="Attr"||e.k==="Sub"?`cannot assign to ${as(e)} here. Maybe you meant '==' instead of '='?`:["List","Tuple","Const"].includes(e.k)?"invalid syntax":`cannot assign to ${as(e)} here. Maybe you meant '==' instead of '='?`;this.fail(r,e,e.k==="Name"?s:e)}this.fail()}}return e}ifs(){let e=this.next(),n=this.cond();this.colon();let s=this.block(`'${e.v}' statement`,e),r=[];return this.is("elif")?r=[this.ifs()]:r=this.elses(),this.mk("If",e,{test:n,body:s,els:r})}elses(){if(!this.is("else"))return[];let e=this.next();return this.colon(!0),this.block("'else' statement",e)}fors(){let e=this.next(),n=this.targetList();this.is("in")||(this.target(n,"assign"),this.fail()),this.target(n,"assign"),this.next();let s=this.exprs(!0);this.colon();let r=this.block("'for' statement",e),i=this.elses();return this.mk("For",e,{target:n,it:s,body:r,els:i})}targetList(){let e=this.t,n=()=>{if(this.is("*")){let i=this.next();return this.mk("Star",i,{v:this.bitor()})}return this.bitor()},s=[n()],r=!1;for(;this.eat(",")&&(r=!0,!(this.is("in")||this.is("=")));)s.push(n());return r?this.mk("Tuple",e,{v:s}):s[0]}trys(){let e=this.next();this.colon(!0);let n=this.block("'try' statement",e),s=[],r=[],i=[];for(;this.is("except");){let o=this.next(),l=null,a=null;if(this.eat("*")&&this.fail("except* is not part of this simulation",o),!this.is(":")){if(this.t.t==="nl"&&this.colon(),l=this.expr(),this.is(",")){let c=this.exprsFrom(l);(this.is(":")||this.is("as"))&&this.fail("multiple exception types must be parenthesized",l,c),this.fail()}this.eat("as")&&(a=this.ident())}this.colon(),s.push(this.mk("Handler",o,{type:l,name:a,body:this.block("'except' statement",o)}))}if(s.length&&this.is("else")){let o=this.next();this.colon(!0),r=this.block("'else' statement",o)}if(this.is("finally")){let o=this.next();this.colon(!0),i=this.block("'finally' statement",o)}if(!s.length&&!i.length){let o=this.t.t==="out"?this.T.slice(this.p).find(l=>l.t!=="out"):this.t;this.fail("expected 'except' or 'finally' block",o)}return s.slice(0,-1).forEach(o=>{o.type||this.fail("default 'except:' must be last",o)}),this.mk("Try",e,{body:n,hs:s,els:r,fin:i})}withs(){let e=this.next(),n=[],s=()=>{let i=this.expr(),o=null;this.eat("as")&&(o=this.is("(")||this.is("[")?this.atomExpr():this.targetOne(),this.target(o,"assign")),n.push({e:i,as:o})},r=!1;if(this.is("(")&&(r=this.quiet(()=>{this.next();do{if(this.is(")"))break;s()}while(this.eat(","));return this.need(")"),this.is(":")||this.fail(),!0}),r||(n.length=0)),!r)do s();while(this.eat(","));return this.colon(),this.mk("With",e,{items:n,body:this.block("'with' statement",e)})}targetOne(){return this.atomExpr()}def(e){let n=this.next(),s=this.t,r=this.ident(),i=null;this.is("[")&&(i=this.typeParams()),this.is("(")||this.fail("expected '('"),this.next();let o=this.params(")");this.need(")");let l=this.eat("->")?this.expr():null;this.colon(!0);let a=this.block("function definition",n);return this.mk("Def",n,{name:r,args:o,ret:l,body:a,decs:e,tps:i})}typeParams(){this.next();let e=[];for(;!this.is("]")&&(this.eat("*")||this.eat("**"),e.push(this.ident()),this.eat(":")&&this.expr(),!!this.eat(",")););return this.need("]"),e}cls(e){let n=this.next(),s=this.ident();this.is("[")&&this.typeParams();let r=[],i=[];return this.eat("(")&&({args:r,kws:i}=this.callArgs(),this.need(")")),this.colon(),this.mk("Class",n,{name:s,bases:r,kws:i,body:this.block("class definition",n),decs:e})}params(e){let n={pos:[],args:[],defs:[],star:null,kwonly:[],kwdefs:[],kw:null,ann:{}},s=new Set,r=!1,i=!1,o=e===")",l=()=>{let a=this.t;return a.t!=="name"&&this.fail(),this.next(),s.has(a.v)&&this.fail(`duplicate argument '${a.v}' in function definition`,a),s.add(a.v),o&&this.eat(":")&&(n.ann[a.v]=this.is("*")?(this.next(),this.expr()):this.expr()),a};for(;!this.is(e);){if(this.is("/")){let a=this.next();n.args.length||this.fail("at least one argument must precede /",a),n.pos.length&&this.fail("/ may appear only once",a),r&&this.fail("/ must be ahead of *",a),n.pos=[...n.args]}else if(this.is("**")){this.next(),n.kw=l().v,this.is("=")&&this.fail("var-keyword argument cannot have default value"),this.eat(",")&&!this.is(e)&&this.fail("arguments cannot follow var-keyword argument");break}else if(this.is("*")){let a=this.next();r&&this.fail("* argument may appear only once",a),r=!0,this.is(",")?(this.T[this.p+1]?.v===e||this.T[this.p+1]?.v==="**")&&this.fail("named arguments must follow bare *",a):this.is(e)?this.fail("named arguments must follow bare *",a):(n.star=l().v,this.is("=")&&this.fail("var-positional argument cannot have default value"))}else{let a=l(),f=null;this.eat("=")&&((this.is(",")||this.is(e))&&this.fail("expected default value expression",this.last),f=this.expr()),r?(n.kwonly.push(a.v),n.kwdefs.push(f)):(f?i=!0:i&&this.fail("parameter without a default follows parameter with a default",a),n.args.push(a.v),f&&n.defs.push(f))}if(!this.eat(","))break}return this.is(e)||this.fail(),n}isMatch(){let e=this.p+1,n=this.T[e];if(!n||n.t==="nl"||n.t==="op"&&!["(","[","{","-","*","~"].includes(n.v)||n.t==="kw"&&!["not","None","True","False","lambda"].includes(n.v))return!1;for(;this.T[e]&&this.T[e].t!=="nl";e++)if(this.T[e].t==="end"||this.T[e].t==="err")return!1;return this.T[e-1]?.v===":"&&this.T[e+1]?.t==="in"?this.T[e+2]?.v==="case":this.T[e-1]?.v===":"}match(){let e=this.next(),n=this.exprs(!0);if(this.colon(),this.t.t==="nl"&&this.next(),this.t.t!=="in"){let r=new et(`expected an indented block after 'match' statement on line ${e.l}`,this.t.l,this.t.c,void 0,void 0,"IndentationError");throw r.more=this.t.t==="end",r}this.next();let s=[];for(;this.t.t!=="out"&&this.t.t!=="end";){if(this.t.t==="nl"){this.next();continue}this.soft("case")||this.fail();let r=this.next(),i=this.patterns(),o=this.eat("if")?this.named():null;this.colon(),s.push(this.mk("Case",r,{pat:i,guard:o,body:this.block("'case' statement",r)}))}return this.t.t==="out"&&this.next(),this.mk("Match",e,{subj:n,cases:s})}patterns(){let e=this.t,n=()=>this.is("*")?(this.next(),{k:"PStar",name:this.ident()}):this.pattern(),s=[n()],r=!1;for(;this.eat(",")&&(r=!0,!(this.is(":")||this.is("if")));)s.push(n());return r||s[0].k==="PStar"?this.mk("PSeq",e,{v:s}):s[0]}pattern(){let e=this.t,n=[this.closed()];for(;this.eat("|");)n.push(this.closed());let s=n.length>1?this.mk("POr",e,{v:n}):n[0];return this.eat("as")&&(s=this.mk("PAs",e,{p:s,name:this.ident()})),s}closed(){let e=this.t;if(e.t==="num"||e.t==="str"||e.t==="fstr"||this.is("-")||this.is("None")||this.is("True")||this.is("False")){let n=this.is("-")?this.unary():this.atom();return this.mk("PVal",e,{e:n})}if(e.t==="name"){let n=this.mk("Name",this.next(),{id:e.v});if(e.v==="_"&&!this.is("."))return this.mk("PAny",e);if(!this.is(".")&&!this.is("("))return this.mk("PCap",e,{name:e.v});for(;this.eat(".");)n=this.mk("Attr",e,{v:n,a:this.ident()});if(this.eat("(")){let s=[],r=[];for(;!this.is(")");){if(this.t.t==="name"&&this.T[this.p+1]?.v==="="){let i=this.ident();this.next(),r.push([i,this.pattern()])}else s.push(this.pattern());if(!this.eat(","))break}return this.need(")"),this.mk("PCls",e,{cls:n,pos:s,kws:r})}return this.mk("PVal",e,{e:n})}if(this.is("(")||this.is("[")){let n=this.next().v,s=n==="("?")":"]",r=[],i=!1;for(;!this.is(s)&&(r.push(this.is("*")?(this.next(),{k:"PStar",name:this.ident()}):this.pattern()),!!this.eat(","));)i=!0;return this.need(s),n==="("&&r.length===1&&!i?r[0]:this.mk("PSeq",e,{v:r})}if(this.is("{")){this.next();let n=[],s=[],r=null;for(;!this.is("}")&&(this.eat("**")?r=this.ident():(n.push(this.is("-")?this.unary():this.t.t==="name"?this.atomExpr():this.atom()),this.need(":"),s.push(this.pattern())),!!this.eat(",")););return this.need("}"),this.mk("PMap",e,{keys:n,v:s,rest:r})}this.fail()}exprs(e=!1){let n=this.t;if(this.is("yield"))return this.yieldExpr();let s=this.starOr(e);return this.is(",")?this.exprsFrom(s,e):s}exprsFrom(e,n=!0){let s=[e];for(;this.eat(",")&&!this.stops();)s.push(this.starOr(n));return this.mk("Tuple",e,{v:s})}starOr(e){if(this.is("*")&&e!==null){let n=this.next();return this.mk("Star",n,{v:this.bitor()})}return this.named()}stops(){let e=this.t;return e.t==="nl"||e.t==="end"||e.t==="op"&&[")","]","}","=",":",";"].includes(e.v)||Hl.has(e.v)}yieldExpr(){let e=this.next();return this.eat("from")?this.mk("YieldFrom",e,{v:this.expr()}):this.mk("Yield",e,{v:this.stops()?null:this.exprs(!0)})}named(){let e=this.t;if(e.t==="name"&&this.T[this.p+1]?.v===":="){this.next(),this.next();let s=this.expr();return this.mk("Walrus",e,{id:e.v,target:{k:"Name",id:e.v,l:e.l,c:e.c,el:e.el,ec:e.ec},v:s})}let n=this.expr();return this.is(":=")&&this.fail(`cannot use assignment expressions with ${as(n)}`,n),n}expr(){let e=this.t;if(this.is("lambda")){this.next();let s=this.params(":");return this.need(":"),this.mk("Lambda",e,{args:s,body:this.expr()})}let n=this.disj();if(this.is("if")){let s=[this.p,this.t,this.last];this.next();let r=this.disj();if(!this.is("else")){if(this.is(":")||this.compIf)return[this.p,this.t,this.last]=s,n;this.fail("expected 'else' after 'if' expression",n,r)}this.next();let i=this.expr();return this.mk("IfExp",e,{test:r,yes:n,no:i})}return this.t.lv>0&&this.t.t!=="nl"&&!this.noComma&&this.comma(n),n}comma(e){let n=this.t;if(!(n.t==="name"||n.t==="num"||n.t==="str"||n.t==="fstr"||n.t==="kw"&&["None","True","False","not","lambda"].includes(n.v))||e.k==="Name"&&(uu.has(e.id)||n.t==="str"||n.t==="fstr")||e.k==="Name"&&["print","exec"].includes(e.id))return;let s=[this.p,this.t,this.last],r=this.noComma;this.noComma=!0;let i=this.quiet(()=>this.expr());this.noComma=r,[this.p,this.t,this.last]=s,i&&this.fail("invalid syntax. Perhaps you forgot a comma?",e,i)}disj(){let e=this.t,n=[this.conj()];for(;this.eat("or");)n.push(this.conj());return n.length>1?this.mk("Bool",e,{op:"or",v:n}):n[0]}conj(){let e=this.t,n=[this.inv()];for(;this.eat("and");)n.push(this.inv());return n.length>1?this.mk("Bool",e,{op:"and",v:n}):n[0]}inv(){let e=this.t;return this.eat("not")?this.mk("Un",e,{op:"not",v:this.inv()}):this.cmp()}cmp(){let e=this.t,n=this.bitor(),s=[],r=[];for(;;){let i=this.t,o=null;if(i.t==="op"&&["==","!=","<",">","<=",">="].includes(i.v))o=i.v,this.next();else if(this.is("in"))o="in",this.next();else if(this.is("is"))this.next(),o=this.eat("not")?"is not":"is";else if(this.is("not")&&this.T[this.p+1]?.v==="in")this.next(),this.next(),o="not in";else break;s.push(o),r.push(this.bitor())}return s.length?this.mk("Cmp",e,{a:n,ops:s,v:r}):n}bitor(e=0){if(e===Kl.length)return this.unary();let n=this.t,s=this.bitor(e+1);for(;this.t.t==="op"&&Kl[e].includes(this.t.v);){let r=this.next(),i=this.bitor(e+1);s=this.mk("Bin",n,{op:r.v,a:s,b:i,ol:r.l,oc:r.c})}return s}unary(){let e=this.t;if(e.t==="op"&&(e.v==="-"||e.v==="+"||e.v==="~")){this.next();let n=this.unary();return this.mk("Un",e,{op:e.v,v:n})}return this.power()}power(){let e=this.t,n=this.atomExpr();if(this.is("**")){let s=this.next(),r=this.unary();return this.mk("Bin",e,{op:"**",a:n,b:r,ol:s.l,oc:s.c})}return n}atomExpr(){let e=this.t;this.is("await")&&this.fail("'await' outside async function");let n=this.atom();for(;;)if(this.is("."))this.next(),n=this.mk("Attr",e,{v:n,a:this.ident(),al:this.last.l,ac:this.last.c});else if(this.is("(")){this.next();let{args:s,kws:r}=this.callArgs();this.need(")"),n=this.mk("Call",e,{f:n,args:s,kws:r})}else if(this.is("[")){this.next(),this.is("]")&&this.fail();let s=this.slices();this.need("]"),n=this.mk("Sub",e,{v:n,i:s})}else return n}slices(){let e=this.t,n=()=>{let r=this.t,i=null,o=null,l=null;return this.is("*")?(this.next(),this.mk("Star",r,{v:this.bitor()})):!this.is(":")&&(i=this.named(),!this.is(":"))?i:(this.next(),!this.is(":")&&!this.is(",")&&!this.is("]")&&(o=this.expr()),this.eat(":")&&!this.is(",")&&!this.is("]")&&(l=this.expr()),this.mk("Slice",r,{lo:i,hi:o,st:l}))},s=[n()];if(!this.is(","))return s[0].k==="Star"?this.mk("Tuple",e,{v:s}):s[0];for(;this.eat(",")&&!this.is("]");)s.push(n());return this.mk("Tuple",e,{v:s})}callArgs(){let e=[],n=[],s=new Set,r=null,i=!1;for(;!this.is(")");){let o=this.t;if(this.is("**"))this.next(),n.push({name:null,v:this.expr(),l:o.l,c:o.c}),i=!0;else if(this.is("*")){this.next();let l=this.expr();i&&this.fail("iterable argument unpacking follows keyword argument unpacking",o,l),e.push(this.mk("Star",o,{v:l}))}else if(o.t==="name"&&this.T[this.p+1]?.v==="="){this.next();let l=this.next();if(s.has(o.v)){let a=this.quiet(()=>this.expr());this.fail(`keyword argument repeated: ${o.v}`,o,a??o)}s.add(o.v),(this.is(",")||this.is(")"))&&this.fail("expected argument value expression",o,l),n.push({name:o.v,v:this.expr(),l:o.l,c:o.c}),r=o,this.isFor()&&this.fail("invalid syntax. Maybe you meant '==' or ':=' instead of '='?",o,l)}else{let l=this.named();if(this.isFor()){let a=this.comp("GenExp",l,l,null);(e.length||n.length||this.is(",")&&this.T[this.p+1]?.v!==")")&&this.fail("Generator expression must be parenthesized",l,a),e.push(a)}else if(this.is("=")){let a=l.k==="Const"?`cannot assign to ${as(l)}`:'expression cannot contain assignment, perhaps you meant "=="?';this.fail(a,(l.k==="Const",l),l.k==="Const"?this.t:this.t)}else{if(i&&this.fail("positional argument follows keyword argument unpacking",l),r){for(;this.eat(",")&&!this.is(")");)this.quiet(()=>this.named())||this.next();this.fail("positional argument follows keyword argument",this.is(")")?this.t:l)}e.push(l)}}if(!this.eat(","))break}return this.is(")")||this.fail(),{args:e,kws:n}}isFor(){return this.is("for")||this.is("async")&&this.T[this.p+1]?.v==="for"}comp(e,n,s,r=null){let i=[];for(;this.isFor();){this.is("async")&&this.fail("asynchronous comprehension outside of an asynchronous function"),this.next();let o=this.targetList();this.target(o,"assign"),this.is("in")||this.fail(),this.next();let l=this.compIf;this.compIf=!0;let a=this.disjOrTernary(),f=[];for(;this.eat("if");)f.push(this.disjNamed());this.compIf=l,i.push({target:o,it:a,ifs:f})}return this.mk(e,n,{item:s,val:r,gens:i})}end(e){return e.el=this.last.el,e.ec=this.last.ec,e}disjOrTernary(){return this.disj()}disjNamed(){return this.t.t==="name"&&this.T[this.p+1]?.v===":="?this.named():this.disj()}atom(){let e=this.t;switch(e.t){case"name":return this.next(),this.mk("Name",e,{id:e.v});case"num":return this.next(),this.mk("Num",e,e.fl!==void 0?{fl:e.fl}:{v:e.x});case"str":case"fstr":return this.strings();case"kw":if(e.v==="None")return this.next(),this.mk("Const",e,{v:null});if(e.v==="True"||e.v==="False")return this.next(),this.mk("Const",e,{v:e.v==="True"});this.fail();break;case"op":if(e.v==="...")return this.next(),this.mk("Const",e,{v:void 0});if(e.v==="("){this.next();let n=this.noComma,s=this.compIf;this.noComma=this.compIf=!1;let r;if(this.eat(")"))r=this.mk("Tuple",e,{v:[]});else if(this.is("yield")){let i=this.yieldExpr();this.need(")"),r={...i,par:!0}}else{let i=this.starOr(!0);if(this.isFor())i.k==="Star"&&this.fail("iterable unpacking cannot be used in comprehension",i),r=this.comp("GenExp",e,i),this.need(")"),this.end(r);else if(this.is(",")){let o=this.exprsFrom(i);this.need(")"),r=this.mk("Tuple",e,{v:o.v})}else{if(this.is("=")&&i.k){let o=this.t;this.asg(i)}this.need(")"),i.k==="Star"&&this.fail("cannot use starred expression here",i),r={...i,par:!0}}}return this.noComma=n,this.compIf=s,r}if(e.v==="["){this.next();let n=this.noComma,s=this.compIf;this.noComma=this.compIf=!1;let r;if(this.eat("]"))r=this.mk("List",e,{v:[]});else{let i=this.starOr(!0);if(this.isFor())i.k==="Star"&&this.fail("iterable unpacking cannot be used in comprehension",i),r=this.comp("ListComp",e,i),this.need("]"),this.end(r);else{let o=[i];for(;this.eat(",")&&!this.is("]");)o.push(this.starOr(!0));this.is("=")&&this.asg(o.at(-1)),this.need("]"),r=this.mk("List",e,{v:o})}}return this.noComma=n,this.compIf=s,r}if(e.v==="{")return this.braces()}this.fail()}asg(e){if(e.k==="Name"){this.next();let n=this.quiet(()=>this.bitor());n&&this.fail("invalid syntax. Maybe you meant '==' or ':=' instead of '='?",e,n)}this.fail(`cannot assign to ${as(e)} here. Maybe you meant '==' instead of '='?`,e)}braces(){let e=this.next(),n=this.noComma,s=this.compIf;this.noComma=this.compIf=!1;let r;if(this.eat("}"))r=this.mk("Dict",e,{keys:[],v:[]});else if(this.is("**")||(()=>{let i=[this.p,this.t,this.last];if(this.is("*"))return!1;let o=this.named(),l=this.is(":");return[this.p,this.t,this.last]=i,l})()){let i=[],o=[],l=null;for(;!this.is("}");){if(this.eat("**"))i.push(null),o.push(this.bitor());else{let a=this.expr();this.is(":")||this.fail("':' expected after dictionary key",this.last),this.next(),(this.is("}")||this.is(","))&&this.fail("expression expected after dictionary key and ':'",this.last);let f=this.expr();if(this.isFor()&&!i.length){l=this.comp("DictComp",e,a,f);break}i.push(a),o.push(f)}if(!this.eat(","))break}this.need("}"),r=l?this.end(l):this.mk("Dict",e,{keys:i,v:o})}else{let i=this.starOr(!0);if(this.isFor())r=this.comp("SetComp",e,i),this.need("}"),this.end(r);else{let o=[i];for(;this.eat(",")&&!this.is("}");)o.push(this.starOr(!0));this.need("}"),r=this.mk("Set",e,{v:o})}}return this.noComma=n,this.compIf=s,r}strings(){let e=this.t,n=[],s=null,r=!1;for(;this.t.t==="str"||this.t.t==="fstr";){let o=this.next(),l=!!o.b;s!==null&&s!==l&&this.fail("cannot mix bytes and nonbytes literals",e),s=l,o.t==="fstr"?(r=!0,n.push(...o.parts.map(a=>this.part(a)))):n.push(o.x)}if(!r)return this.mk(s?"Bytes":"Str",e,{v:n.join("")});let i=[];for(let o of n)typeof o=="string"&&typeof i.at(-1)=="string"?i[i.length-1]+=o:o!==""&&i.push(o);return this.mk("FStr",e,{v:i})}part(e){if(typeof e=="string")return e;let n=[this.T,this.p,this.t,this.last,this.noComma,this.compIf,this.inF];this.T=e.toks,this.p=0,this.t=e.toks[0],this.last=null,this.noComma=this.compIf=!1,this.inF=!0;let s;try{if(s=this.exprs(!0),this.t.t!=="end"){this.t.t==="err"&&this.fail();let r=this.p;this.p=0,this.t=e.toks[0];let i=this.quiet(()=>this.expr());if(i&&this.p===r){let o=this.quiet(()=>this.expr());o&&this.fail("invalid syntax. Perhaps you forgot a comma?",i,o)}this.p=r,this.t=e.toks[r],this.fail(`f-string: expecting ${this.is("=")?"'!', or ':', or '}'":"'=', or '!', or ':', or '}'"}`)}}catch(r){throw r instanceof et&&r.message==="invalid syntax"&&(r.message="f-string: "+(e.toks[0]===this.t?"expecting a valid expression after '{'":"invalid syntax")),r}finally{[this.T,this.p,this.t,this.last,this.noComma,this.compIf,this.inF]=n}return{k:"FVal",v:s,conv:e.conv,spec:e.spec?e.spec.map(r=>this.part(r)):null,eq:e.eq,l:e.l,c:e.c,el:e.el,ec:e.ec}}};var bi=new Set("abc aifc argparse array ast asyncio atexit audioop base64 bdb binascii bisect builtins bz2 calendar cgi cgitb chunk cmath cmd code codecs codeop collections colorsys compileall concurrent configparser contextlib contextvars copy copyreg crypt csv ctypes curses dataclasses datetime dbm decimal difflib dis doctest email encodings ensurepip enum errno faulthandler fcntl filecmp fileinput fnmatch fractions ftplib functools gc genericpath getopt getpass gettext glob graphlib grp gzip hashlib heapq hmac html http idlelib imaplib imghdr importlib inspect io ipaddress itertools json keyword lib2to3 linecache locale logging lzma mailbox mailcap marshal math mimetypes mmap modulefinder multiprocessing netrc nis nntplib ntpath numbers opcode operator optparse os ossaudiodev pathlib pdb pickle pickletools pipes pkgutil platform plistlib poplib posix posixpath pprint profile pstats pty pwd py_compile pyclbr pydoc queue quopri random re readline reprlib resource rlcompleter runpy sched secrets select selectors shelve shlex shutil signal site smtplib sndhdr socket socketserver spwd sqlite3 ssl stat statistics string stringprep struct subprocess sunau symtable sys sysconfig syslog tabnanny tarfile telnetlib tempfile termios textwrap this threading time timeit tkinter token tokenize tomllib trace traceback tracemalloc tty turtle types typing unicodedata unittest urllib uu uuid venv warnings wave weakref webbrowser winreg winsound wsgiref xdrlib xml xmlrpc zipapp zipfile zipimport zlib zoneinfo antigravity".split(" ")),pu=(t,e)=>t===e?0:t.toLowerCase()===e.toLowerCase()?1:2;function hu(t,e,n){if(t===e)return 0;let s=0;for(;s<t.length&&s<e.length&&t[s]===e[s];)s++;t=t.slice(s),e=e.slice(s);let r=0;for(;r<t.length&&r<e.length&&t[t.length-1-r]===e[e.length-1-r];)r++;if(r&&(t=t.slice(0,-r),e=e.slice(0,-r)),!t||!e)return 2*(t.length+e.length);if(t.length>40||e.length>40||(e.length<t.length&&([t,e]=[e,t]),(e.length-t.length)*2>n))return n+1;let i=Array.from({length:t.length},(l,a)=>2*(a+1)),o=0;for(let l=0;l<e.length;l++){let a=o=l*2,f=1/0;for(let c=0;c<t.length;c++){let u=a+pu(e[l],t[c]);a=i[c],o=Math.min(u,Math.min(o,a)+2),i[c]=o,o<f&&(f=o)}if(f>n)return n+1}return o}function ls(t,e){let n=null,s=1/0;if(t.length>40||!e||e.length>750)return null;for(let r of e){if(r===t||typeof r!="string")continue;let i=Math.min(Math.floor((r.length+t.length+3)*2/6),s-1),o=hu(t,r,i);o>i||(!n||o<s)&&(n=r,s=o)}return n}function fs(t){let e=new Set,n=s=>{for(let r of s.keys())typeof r=="string"&&e.add(r)};if(t instanceof Ue)n(t.d);else{t!==null&&typeof t=="object"&&t.d instanceof D&&!(t instanceof H)&&n(t.d);for(let s of(t instanceof H?t:ge(t)).mro){n(s.d);for(let r of Object.keys(s.gs??{}))e.add(r)}for(let s of["__class__","__doc__"])e.add(s);t instanceof H||e.add("__class__")}return[...e].sort((s,r)=>s<r?-1:s>r?1:0)}function _u(t){let e=t.cls,n=t.tb?.at(-1);if(Oe(e,k.NameError)&&t.nn){let s=n?.f,r=s?.L?s.code.vars.filter((f,c)=>s.L[c]!==void 0).concat(s.code.cells.filter((f,c)=>s.C?.[c]?.v!==void 0)):s?.N?s.N.keys():[],i=s?.L?s.code.vars.indexOf("self"):-1,o=i>=0?s.L[i]:s?.C?.[s?.code.cells.indexOf("self")]?.v,l=null;o!==void 0&&ye.vm&&(()=>{try{return ye.vm.getattr(o,t.nn,void 0)!==void 0}catch{return!1}})()?l=`self.${t.nn}`:l=ls(t.nn,r)??ls(t.nn,[...s?.G.keys()??[]])??ls(t.nn,[...ye.vm?.builtins.keys()??[]]);let a=bi.has(t.nn);return(l?`. Did you mean: '${l}'?`:"")+(a?l?` Or did you forget to import '${t.nn}'?`:`. Did you forget to import '${t.nn}'?`:"")}if(Oe(e,k.AttributeError)&&t.an!==void 0){let s=null;try{s=fs(t.ao)}catch{}let r=ls(t.an,s);return r?`. Did you mean: '${r}'?`:""}if(Oe(e,k.ImportError)&&t.in){let s=ls(t.in,fs(t.im));return s?`. Did you mean: '${s}'?`:""}return""}var mu=(t,e)=>{if(e.code.file==="<stdin>"||e.code.file==="<string>")return null;let n=e.code.src??null;return n?n[e.pos[0]-1]??null:null},Ls=t=>{let e=0;for(let n of t)e+=/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]|[\u{1f300}-\u{1faff}]/u.test(n)?2:1;return e};function gu(t){let e;try{e=Fn(t)}catch{return null}if(e.body.length!==1||e.body[0].k!=="Expr")return null;let n=e.body[0].v;if(t.split(`
`).length>1)return null;if(n.k==="Bin"){let r=n.a.ec,i=r,o=t;for(;i<o.length&&(/\s/.test(o[i])||o[i]===")");)i++;if(!o[i])return null;let l=i+1;return l<o.length&&!/\s/.test(o[l])&&l<n.b.c&&/[*/<>]/.test(o[l])&&l++,[i,l]}if(n.k==="Sub"){let r=t.indexOf("[",n.v.ec);return[r<0?n.v.ec:r,n.ec]}return null}function bu(t,e){let n=`  File "${e.code.file}", line ${e.pos[0]}, in ${e.code.name}
`,s=mu(t,e);if(s===null||!s.trim())return n;let r=s.trim(),i=s.length-s.trimStart().length;n+=`    ${r}
`;let[o,l,a,f]=e.pos;if(l===void 0||o===a&&l===f)return n;let c=l,u=o===a?f:s.trimEnd().length,d=o===a?gu(s.slice(c,u)):null;if(u-c<r.length||d&&d[1]-d[0]>0){if(u<c)return n;let g=Ls(s.slice(i,c)),y=Ls(s.slice(c,u));n+="    "+" ".repeat(Math.max(0,g)),d?n+="~".repeat(Ls(s.slice(c,c+d[0])))+"^".repeat(Ls(s.slice(c+d[0],c+d[1])))+"~".repeat(Ls(s.slice(c+d[1],u))):n+="^".repeat(y),n+=`
`}return n}function Rs(t,e){let n="",s=null,r=0,i=()=>{r>3&&(n+=`  [Previous line repeated ${r-3} more time${r-3>1?"s":""}]
`)};for(let o of e){let l=`${o.code.file}:${o.pos[0]}:${o.code.name}`;l!==s&&(i(),s=l,r=0),r++,!(r>3)&&(n+=bu(t,o))}return i(),n}var St=t=>{if(t.sy)return yu(t);let e=t.cls,n;try{n=Me(t)}catch{n="<exception str() failed>"}n+=_u(t);let s=(["builtins","__main__"].includes(e.mod)?"":e.mod+".")+e.qual,r=(n?`${s}: ${n}`:s)+`
`;if(t.notes)for(let i of t.notes.a)r+=Me(i)+`
`;return r};function yu(t){let e=t.sy,n=`  File "${e.file}", line ${e.l}
`;if(e.text!=null&&e.text.trim()){let s=e.text.length-e.text.trimStart().length,r=e.text.trim();n+=`    ${r}
`;let i=e.c-s,o=e.el===e.l?e.ec-s:r.length;i>=0&&e.ec!==-1&&(o<=i&&(o=i+1),n+="    "+" ".repeat(Ls(e.text.slice(s,s+i))+Math.max(0,i-(e.text.length-s)))+"^".repeat(Math.max(1,o-i))+`
`)}return n+`${t.cls.name}: ${t.args[0]}
`}function sn(t,e,{chain:n=!0,seen:s=new Set}={}){let r="";s.add(e),n&&(e.cause&&!s.has(e.cause)?r+=sn(t,e.cause,{seen:s})+`
The above exception was the direct cause of the following exception:

`:e.ctx&&!e.sup&&!e.cause&&!s.has(e.ctx)&&(r+=sn(t,e.ctx,{seen:s})+`
During handling of the above exception, another exception occurred:

`));let i=(e.tb??[]).filter(o=>!o.code.hide);return i.length&&(r+=`Traceback (most recent call last):
`+Rs(t,i)),r+St(e)}var br=(t,e,n)=>{let s=n.replace(/\r\n?/g,`
`).split(`
`),r=ke(t.kind??"SyntaxError",t.message);return r.sy={file:e,l:t.l,c:t.c,el:t.el,ec:t.ec,text:s[t.l-1]??null,more:!!t.more},new B(r)};function $t(t,e,{mode:n="exec",repl:s=!1,hide:r=!1,warn:i}={}){if(t.includes("\0"))throw br(new et("source code cannot contain null bytes",1,0),e,t.replace(/\0/g," "));t.charCodeAt(0)===65279&&(t=t.slice(1));let o;try{o=Tl(Fn(t,{mode:n}),e,{repl:s,lines:t.replace(/\r\n?/g,`
`).split(`
`)})}catch(l){throw l instanceof et?br(l,e,t):l instanceof RangeError?br(new et("too many nested parentheses",1,0),e,t):l}if(Mo(o),r){let l=a=>{a.hide=!0;for(let f of a.consts)f instanceof tn&&!f.hide&&l(f)};l(o)}return o.warn?.length&&i?.(o.warn,e,t),o}var Xl=(t,e)=>{let n=[],s=r=>{r instanceof H?n.push(r):r instanceof G?r.a.forEach(s):r instanceof kt&&r.o?.rep?.()==="Union"?r.a.forEach(i=>s(i===null?k.NoneType:i)):r?.asBase?n.push(r.asBase):r instanceof kt?w("TypeError",`${e}() argument 2 cannot be a parameterized generic`):w("TypeError",e==="isinstance"?"isinstance() arg 2 must be a type, a tuple of types, or a union":"issubclass() arg 2 must be a class, a tuple of classes, or a union")};return s(t),n},Jl=(t,e)=>{if(Gn(t,e))return!0;if(e.isabc&&e.check)return e.check(t);let n=e.cls!==k.type&&X(e.cls,"__instancecheck__");return n?J(ye.vm.callSync(n,[e,t])):!1},wu={enumerate:null,zip:null,map:null,filter:null,reversed:null};for(let t of Object.keys(wu))k[t]=So(t);var dt={},Qe=(t,e,n,s,r)=>{dt[t]=ie(t,e,n,s,r)},cs=(t,e,n,s)=>{dt[t]=at(t,e,n,s)};Qe("abs",1,1,([t])=>{let e=X(ge(t),"__abs__");if(e)return ye.vm.callSync(e,[t]);let n=j(t);if(de(n))return n<0?Bn(0,n):typeof n=="boolean"?+n:n;if(n instanceof ce)return Z(Math.abs(n.v));if(n?.abs)return n.abs();w("TypeError",`bad operand type for abs(): '${R(t)}'`)});for(let[t,e,n]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])Qe(t,1,1,([s])=>{let r=j(s);return de(r)||(r=ee(s)),typeof r=="boolean"&&(r=+r),(r<0?"-":"")+n+ti(r,e)});Qe("divmod",2,2,function*([t,e],n,s){if(vt(j(t))&&vt(j(e))){let i=j(t),o=j(e);if(de(i)&&de(o))return o==0&&w("ZeroDivisionError","integer division or modulo by zero"),Y(vs(typeof i=="boolean"?+i:i,typeof o=="boolean"?+o:o),or(typeof i=="boolean"?+i:i,typeof o=="boolean"?+o:o));let l=bt(i),a=bt(o);return a===0&&w("ZeroDivisionError","float divmod()"),Y(Z(Zr(l,a)),Z(ar(l,a)))}let r=X(ge(t),"__divmod__");return r?yield*s.callG(r,[t,e]):(ge(t).native&&ge(e).native&&w("TypeError",`unsupported operand type(s) for divmod(): '${R(t)}' and '${R(e)}'`),Y(yield*nn(s,4,t,e),yield*nn(s,5,t,e)))});cs("pow","base exp mod=None",function*([t,e,n],s){return n!==null?([t,e,n].every(r=>de(j(r)))||w("TypeError","pow() 3rd argument not allowed unless all arguments are integers"),Yr(j(t),j(e),j(n))):yield*nn(s,6,t,e)});cs("round","number ndigits=None",([t,e])=>{let n=X(ge(t),"__round__");if(n)return ye.vm.callSync(n,e===null?[t]:[t,e]);let s=j(t);if(de(s))return e===null?typeof s=="boolean"?+s:s:dl(typeof s=="boolean"?+s:s,ee(e));if(s instanceof ce)return e===null?pl(s.v):Z(ul(s.v,ee(e)));w("TypeError",`type ${R(t)} doesn't define __round__ method`)});cs("sum","iterable / start=0",function*([t,e],n){typeof j(e)=="string"&&w("TypeError","sum() can't sum strings [use ''.join(seq) instead]");let s=yield*n.toArr(t),r=0;if(typeof e=="number")for(;r<s.length&&typeof s[r]=="number";r++)e=Un(e,s[r]);if(vt(e)&&typeof e!="boolean"&&s[r]instanceof ce||e instanceof ce){let i=bt(e),o=0;for(;r<s.length;r++){let l=s[r];if(!(l instanceof ce)&&typeof l!="number")break;let a=l instanceof ce?l.v:l,f=i+a;Math.abs(i)>=Math.abs(a)?o+=i-f+a:o+=a-f+i,i=f}o&&Number.isFinite(o)&&(i+=o),e=Z(i)}for(;r<s.length;r++)e=yield*nn(n,0,e,s[r]),(r&4095)===4095&&(yield Xn);return e});var Yl=(t,e)=>{dt[t]=ie(t,0,1/0,function*(n,s,r){let i=null,o;for(let[c,u]of s?.items()??[])c==="key"?i=u:c==="default"?o=u:w("TypeError",`${t}() got an unexpected keyword argument '${c}'`);n.length||w("TypeError",`${t} expected at least 1 argument, got 0`),n.length>1&&o!==void 0&&w("TypeError",`Cannot specify a default for ${t}() with multiple positional arguments`);let l=n.length===1?yield*r.toArr(n[0]):n;if(!l.length){if(o!==void 0)return o;w("ValueError",`${t}() iterable argument is empty`)}let a=l[0],f=i===null?a:yield*r.callG(i,[a]);for(let c=1;c<l.length;c++){let u=i===null?l[c]:yield*r.callG(i,[l[c]]);J(Ct(e,u,f))&&(a=l[c],f=u)}return a},{kw:!0})};Yl("max",">");Yl("min","<");Qe("chr",1,1,([t])=>{let e=ee(t);return(e<0||e>1114111)&&w("ValueError","chr() arg not in range(0x110000)"),String.fromCodePoint(e)});Qe("ord",1,1,([t])=>{let e=j(t);if(typeof e=="string"){let n=Vn(e);return n.length!==1&&w("TypeError",`ord() expected a character, but string of length ${n.length} found`),e.codePointAt(0)}if(e instanceof V||e instanceof he)return e.b.length!==1&&w("TypeError",`ord() expected a character, but string of length ${e.b.length} found`),e.b[0];w("TypeError",`ord() expected string of length 1, but ${R(t)} found`)});Qe("repr",1,1,([t])=>W(t));Qe("ascii",1,1,([t])=>$s(t));Qe("format",1,2,([t,e=""])=>(typeof j(e)!="string"&&w("TypeError",`format() argument 2 must be str, not ${R(e)}`),gn(t,j(e))));Qe("len",1,1,([t])=>{let e=Hn(t);return e===void 0&&w("TypeError",`object of type '${R(t)}' has no len()`),e});Qe("id",1,1,([t])=>ts(t));Qe("hash",1,1,([t])=>Ln(t));Qe("callable",1,1,([t])=>t instanceof $e||t instanceof Ie||t instanceof Ae||t instanceof H||!!(t!==null&&typeof t=="object"&&(X(t.cls,"__call__")||t.call)));Qe("isinstance",2,2,([t,e])=>Xl(e,"isinstance").some(n=>Jl(t,n)));Qe("issubclass",2,2,([t,e])=>(t instanceof H||w("TypeError","issubclass() arg 1 must be a class"),Xl(e,"issubclass").some(n=>Oe(t,n)||!!(n.isabc&&n.subcheck?.(t)))));var yi=(t,e)=>{let n=j(t);return typeof n!="string"&&w("TypeError",e==="getattr"||e==="hasattr"?`attribute name must be string, not '${R(t)}'`:`attribute name must be string, not '${R(t)}'`),n};Qe("getattr",2,3,([t,e,n],s,r)=>r.getattr(t,yi(e,"getattr"),n));Qe("hasattr",2,2,([t,e],n,s)=>s.getattr(t,yi(e,"hasattr"),F)!==F);Qe("setattr",3,3,([t,e,n],s,r)=>(r.setattr(t,yi(e),n)!==null&&r.callSync(...r.tail),null));Qe("delattr",2,2,([t,e],n,s)=>(s.delattr(t,yi(e))!==null&&s.callSync(...s.tail),null));var bn=t=>{let e=t.th.f;for(;e&&!e.code;)e=e.back;return e},yn=t=>{if(!t.L||!t.code.vars.length&&!t.code.cells.length)return t.N??t.G;if(t.N)return t.N;let e=new D;return t.code.vars.forEach((n,s)=>{t.L[s]!==void 0&&!/^\.\d/.test(n)&&e.set(n,t.L[s])}),t.code.cells.forEach((n,s)=>{let r=t.C?.[s]?.v;r!==void 0&&n!=="__class__"&&e.set(n,r)}),e};Qe("dir",0,1,(t,e,n)=>{if(!t.length)return se(yn(bn(n)).keys().sort());let s=X(ge(t[0]),"__dir__");if(s)return se(n.arr(n.callSync(s,[t[0]])).slice().sort());let r=fs(t[0]).filter(i=>typeof i=="string");for(let i of["__init__","__new__","__repr__","__str__","__eq__","__hash__"])!(t[0]instanceof Ue)&&!r.includes(i)&&r.push(i);return se(r.sort())});Qe("vars",0,1,(t,e,n)=>{if(!t.length)return yn(bn(n));let s=t[0];if(s instanceof Ue||s instanceof H)return s.d;if(s!==null&&typeof s=="object"&&(!s.cls.native||s.d)&&!s.cls.slots)return s.d??=new D;w("TypeError","vars() argument must have __dict__ attribute")});Qe("globals",0,0,(t,e,n)=>bn(n).G);Qe("locals",0,0,(t,e,n)=>yn(bn(n)));Qe("iter",1,2,([t,e],n,s)=>{if(e===void 0)return s.iter(t);let r=!1;return new Se(function*(){if(r)return F;let i=yield*s.callG(t,[]);return Fe(i,e)?(r=!0,F):i},"callable_iterator",!0)});Qe("next",1,2,function*([t,e],n,s){s.stopv=null;let r=yield*s.next(t);if(r===F){if(e!==void 0)return e;let i=t instanceof Ot?t.ret:null;throw t instanceof Ot&&(t.ret=null),new B(i!=null?ke("StopIteration",i):ke("StopIteration"))}return r});k.enumerate.make=at("enumerate","iterable start=0",([t,e],n)=>{let s=n.iter(t),r=de(e)?e:ee(e);return Zl(s)?new Se(()=>{let i=s.nx();if(i===F)return F;let o=Y(r,i);return r=Un(r,1),o},"enumerate"):new Se(function*(){let i=yield*n.next(s);if(i===F)return F;let o=Y(r,i);return r=Un(r,1),o},"enumerate",!0)});var Zl=t=>t instanceof Se&&!t.gen;k.zip.make=ie("zip",0,1/0,(t,e,n)=>{let s=e?.get("strict");for(let l of e?.keys()??[])l!=="strict"&&w("TypeError",`zip() got an unexpected keyword argument '${l}'`);let r=t.map((l,a)=>{try{return n.iter(l)}catch(f){throw f instanceof B&&Oe(f.exc.cls,k.TypeError)&&ge(l).native&&w("TypeError",`'${R(l)}' object is not iterable`),f}});if(!r.length)return new Se(()=>F,"zip");let i=!1,o=s!==void 0&&J(s);return r.every(Zl)&&!o?new Se(()=>{if(i)return F;let l=[];for(let a of r){let f=a.nx();if(f===F)return i=!0,F;l.push(f)}return new G(l)},"zip"):new Se(function*(){if(i)return F;let l=[];for(let a=0;a<r.length;a++){let f=yield*n.next(r[a]);if(f===F){if(i=!0,o){a&&w("ValueError",`zip() argument ${a+1} is shorter than argument${a>1?"s 1-"+a:" 1"}`);for(let c=1;c<r.length;c++)(yield*n.next(r[c]))!==F&&w("ValueError",`zip() argument ${c+1} is longer than argument${c>1?"s 1-"+c:" 1"}`)}return F}l.push(f)}return new G(l)},"zip",!0)},{kw:!0});k.map.make=ie("map",0,1/0,(t,e,n)=>{t.length<2&&w("TypeError","map() must have at least two arguments.");let[s,...r]=t,i=r.map(l=>n.iter(l)),o=!1;return new Se(function*(){if(o)return F;let l=[];for(let a of i){let f=yield*n.next(a);if(f===F)return o=!0,F;l.push(f)}return yield*n.callG(s,l)},"map",!0)});k.filter.make=ie("filter",2,2,([t,e],n,s)=>{let r=s.iter(e);return new Se(function*(){for(;;){let i=yield*s.next(r);if(i===F)return F;if(J(t===null?i:yield*s.callG(t,[i])))return i}},"filter",!0)});k.reversed.make=ie("reversed",1,1,([t],e,n)=>{let s=X(ge(t),"__reversed__");return s?n.callSync(s,[t]):mi(t)});Qe("all",1,1,function*([t],e,n){let s=Gt(t);if(s){for(let i of s)if(!J(i))return!1;return!0}let r=n.iter(t);for(;;){let i=yield*n.next(r);if(i===F)return!0;if(!J(i))return!1}});Qe("any",1,1,function*([t],e,n){let s=Gt(t);if(s){for(let i of s)if(J(i))return!0;return!1}let r=n.iter(t);for(;;){let i=yield*n.next(r);if(i===F)return!1;if(J(i))return!0}});dt.sorted=ie("sorted",1,1,function*([t],e,n){let s=null,r=!1;for(let[i,o]of e?.items()??[])i==="key"?s=o:i==="reverse"?r=J(o):w("TypeError",`sort() got an unexpected keyword argument '${i}'`);return se(yield*Go(n,yield*n.toArr(t),s,r))},{kw:!0});dt.print=ie("print",0,1/0,function*(t,e,n){let s=" ",r=`
`,i=null,o=!1;if(e)for(let[f,c]of e.items())f==="sep"||f==="end"?(c!==null&&typeof j(c)!="string"&&w("TypeError",`${f} must be None or a string, not ${R(c)}`),c!==null&&(f==="sep"?s=j(c):r=j(c))):f==="file"?i=c:f==="flush"?o=J(c):w("TypeError",`'${f}' is an invalid keyword argument for print()`);let l="";for(let f=0;f<t.length;f++)l+=(f?s:"")+Me(t[f]);l+=r;let a=i??n.host.sys?.d.get("stdout")??null;return a===null||(a.put?(a.put(l),o&&a.flush?.()):(yield*n.callG(n.getattr(a,"write"),[l]),o&&(yield*n.callG(n.getattr(a,"flush"),[])))),null},{kw:!0});Qe("input",0,1,function*([t],e,n){let s=n.host.sys.d.get("stdin");if(s?.askLine){let i=yield*s.askLine(t===void 0?"":Me(t),n);return i===null&&w("EOFError","EOF when reading a line"),i}t!==void 0&&(yield*n.callG(dt.print,[t],D.of({end:""})));let r=j(yield*n.callG(n.getattr(s,"readline"),[]));return r||w("EOFError","EOF when reading a line"),r.replace(/\n$/,"")});var jn=function*(t,e,n,s){let r=new rs(e,n);return r.N=s===n?null:s,n.has("__builtins__")||n.set("__builtins__",t.biMod),r.L=[],e.cells?.length&&(r.C=e.cells.map(()=>new es(void 0))),yield new Rn(r)};var Ql=(t,e,n,s)=>{let r=bn(t);return e===null?[r.G,n??yn(r)]:(e instanceof D||w("TypeError",`${s}() globals must be a dict, not ${R(e)}`),n!==null&&!(n instanceof D)&&w("TypeError","locals must be a mapping"),[e,n??e])};cs("eval","source globals=None locals=None /",function*([t,e,n],s){let[r,i]=Ql(s,e,n,"eval"),o=t;if(!(t instanceof tn)){let l=t instanceof V?new TextDecoder().decode(t.b):j(t);typeof l!="string"&&w("TypeError","eval() arg 1 must be a string, bytes or code object"),o=$t(l.replace(/^[ \t]+/,""),"<string>",{mode:"eval"})}return yield*jn(s,o,r,i)});cs("exec","source globals=None locals=None /",function*([t,e,n],s){let[r,i]=Ql(s,e,n,"exec"),o=t;if(!(t instanceof tn)){let l=t instanceof V?new TextDecoder().decode(t.b):j(t);typeof l!="string"&&w("TypeError","exec() arg 1 must be a string, bytes or code object"),o=$t(l,"<string>",{warn:s.host.warn})}return yield*jn(s,o,r,i),null});cs("compile","source filename mode flags=0 dont_inherit=False optimize=-1",([t,e,n])=>{let s=t instanceof V?new TextDecoder().decode(t.b):j(t);return typeof s!="string"&&w("TypeError","compile() arg 1 must be a string, bytes or AST object"),["exec","eval","single"].includes(n)||w("ValueError","compile() mode must be 'exec', 'eval' or 'single'"),$t(s,Me(e),{mode:n==="eval"?"eval":"exec",repl:n==="single"})});dt.__import__=at("__import__","name globals=None locals=None fromlist=None level=0",function*([t,,,e,n],s){return yield*s.importG(Me(t),n,e===null?null:s.arr(e),bn(s).G)});k.super.make=ie("super",0,2,(t,e,n)=>{if(t.length)return new mn(t[0],t[1]??null);let s=bn(n),r=s?.code.cells?.indexOf("__class__")??-1;(!s||!s.code.argc)&&w("RuntimeError","super(): no arguments"),r<0&&w("RuntimeError","super(): __class__ cell not found");let i=s.C[r].v;i===void 0&&w("RuntimeError","super(): empty __class__ cell");let o=s.L[0];if(o===void 0||s.code.cellargs?.some(l=>l[0]===0)){let l=s.code.cells.indexOf(s.code.vars[0]);l>=0&&(o=s.C[l].v)}return new mn(i,o)});k.type.make3=function*(t,e,n){let[s,r,i]=e;typeof j(s)!="string"&&w("TypeError",`type.__new__() argument 1 must be str, not ${R(s)}`),r instanceof G||w("TypeError",`type.__new__() argument 2 must be tuple, not ${R(r)}`),i instanceof D||w("TypeError",`type.__new__() argument 3 must be dict, not ${R(i)}`);let o=t.mkclass(k.type,j(s),r.a.length?r.a:[k.object],i);return i.has("__module__")||(o.mod=bn(t).G.get("__name__")??"builtins"),yield*t.finish(o,n),o};Qe("breakpoint",0,1/0,function*(t,e,n){return n.host.breakpoint?yield*n.host.breakpoint(n,bn(n)):null},{kw:!0});cs("help","request=None",function*([t],e){let n=e.host.help?e.host.help(e,t):"";return yield*e.host.page?.(n)??null});var ef=t=>{let e=new _e(new H("Quitter",[k.object],{native:!0,mod:"_sitebuiltins"}));return e.rep=()=>`Use ${t}() or Ctrl-D (i.e. EOF) to exit`,e.call=ie(t,0,1,([n])=>{throw new B(ke("SystemExit",n??null))}),e};dt.exit=ef("exit");dt.quit=ef("quit");var Wo=(t,e)=>{let n=new _e(new H("_Printer",[k.object],{native:!0,mod:"_sitebuiltins"}));return n.rep=()=>e,n.call=ie(t,0,0,(s,r,i)=>(i.host.out(e+`
`),null)),n};dt.credits=Wo("credits",`    Python is made by its community and the Python Software Foundation. See www.python.org.
    This one is a simulator, written for Shell School.`);dt.copyright=Wo("copyright",`Python: copyright (c) the Python Software Foundation.
This simulator: Shell School.`);dt.license=Wo("license","Type license() to see the full license text");k.memoryview=Object.assign(new H("memoryview",[k.object],{native:!0}),{make:ie("memoryview",1,1,([t])=>(t instanceof V||t instanceof he||w("TypeError",`memoryview: a bytes-like object is required, not '${R(t)}'`),new V(t.b)))});k.complex=Object.assign(new H("complex",[k.object],{native:!0}),{make:ie("complex",0,2,()=>w("ValueError","complex numbers are not part of this simulation"))});function tf(){let t=new D;for(let[e,n]of Object.entries(dt))t.set(e,n);for(let e of["int","float","str","bytes","bytearray","list","tuple","dict","set","frozenset","range","slice","bool","type","object","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview","complex"])t.set(e,k[e]);for(let e of si)t.set(e,k[e]);return t.set("IOError",k.OSError),t.set("EnvironmentError",k.OSError),t.set("None",null),t.set("True",!0),t.set("False",!1),t.set("Ellipsis",Ts),t.set("NotImplemented",yt),t.set("__debug__",!0),t.set("__name__","builtins"),t}var we=(t,e={},n=null)=>{let s=new Ue(t);return s.d.set("__doc__",n),wi(s,e),s},wi=(t,e)=>{for(let[n,s]of Object.entries(e))s instanceof Ie&&!s.owner&&!s.mod&&(s.mod=t.name),s instanceof H&&s.mod==="builtins"&&!k[s.name]&&(s.mod=t.name),t.d.set(n,s);return t},Ne=t=>Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Array.isArray(n)?at(e,n[0],n[1],n[2]):n]));function qe(t,e,{make:n,m:s={},get:r={},set:i={},base:o=k.object,free:l,stat:a={}}={}){let f=new H(t,[o],{native:!1,mod:e,alloc:null});f.kit=!0,n&&(f.make=at(t,n[0],n[1],n[2]));for(let[c,u]of Object.entries(s)){let d=at(c,"self "+u[0],u[1],u[2]);d.owner=f,f.d.set(c,d)}for(let[c,u]of Object.entries(a)){let d=at(c,u[0],u[1],u[2]);d.stat=!0,d.owner=f,f.d.set(c,d)}return f.gs=r,f.ss=i,f.free=l,f}var Ge=(t,e={})=>{let n=new _e(t);return t.free&&(n.free=!0),Object.assign(n,e)},Lt=(t,e,n=k.Exception)=>new H(t,[n],{native:!0,mod:e,alloc:n.alloc}),yr=t=>D.of(t);function Jt(t,e,n,s={}){let r=new H(t,[k.tuple],{native:!0,mod:e,alloc:null});return r.gs={...Object.fromEntries(n.map((i,o)=>[i,l=>l.a[o]])),...s},r.d.set("_fields",new G(n)),(i,o={})=>{let l=new G(i);return l.cls=r,Object.assign(l,o),l.rep=null,Object.defineProperty(l,"rep",{value:o.rep??(()=>`${e==="builtins"?"":e+"."}${t}(${n.slice(0,o.show??99).map((a,f)=>`${a}=${nf(i[f])}`).join(", ")})`)}),l}}var nf=String,sf=t=>{nf=t},Rt=(t,e)=>(t.exc.tb=[...e.map(([n,s,r,i,o,l])=>{let a=o===void 0?0:i.indexOf(o);return{code:{file:n[0]==="<"?n:"/usr/lib/python3.12/"+n,name:r,src:i?Object.assign([],{[s-1]:"    "+i}):null,vars:[],cells:[],first:s},pos:o===void 0?[s,4,s,4+(i??"").length]:[s,4+a,s,4+a+(l??o).length]}}),...t.exc.tb??[]],t);var us=Lt("UnsupportedOperation","io",k.OSError);us.bases.push(k.ValueError);us.mro.splice(2,0);us.mro=[us,k.OSError,k.ValueError,k.Exception,k.BaseException,k.object];var Ms=t=>{let e=k.Exception.alloc(us,[t]);throw new B(e)},wr=(t,e,n="expected str, bytes or os.PathLike object, not ")=>{let s=j(t);if(typeof s=="string")return s;if(t instanceof V)return In(t.b);let r=t!==null&&typeof t=="object"&&e?e.getattr(t,"__fspath__",F):F;if(r!==F)return wr(e.callSync(r,[]),e);w("TypeError",n+R(t))},Jn=(t,e,n)=>{try{return t()}catch(s){throw s instanceof jt&&We(s.code,e,n),s}},vi=t=>{if(t instanceof V||t instanceof he)return t.b;w("TypeError",`a bytes-like object is required, not '${R(t)}'`)},Ei=t=>{let e=!1;for(let s=0;s<t.length;s++)if(t[s]===0){e=!0;break}if(!e)try{return{data:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(t),bin:!1}}catch{}let n="";for(let s=0;s<t.length;s+=8192)n+=String.fromCharCode(...t.subarray(s,s+8192));return{data:n,bin:!0}},Jo=t=>{let e=t.dyn?t.dyn():t.data;return t.bin?Ja({...t,data:e}):new TextEncoder().encode(e)},qt=t=>{t.closed&&w("ValueError","I/O operation on closed file.")};function rf(t){!t.node||t.dirty||t.node.dyn||t.node.data!==t.raw&&(t.raw=t.node.data,t.s=of(t))}function of(t){let e=t.node,n=e.dyn?e.dyn():e.data,s=!e.bin&&/^utf-?8$/i.test(t.enc)?n:In(Jo(e),t.enc,t.errors);return t.nl===null&&s.includes("\r")&&(s=s.replace(/\r\n?/g,`
`)),s}function af(t,e){if(qt(t),t.w||Ms("not writable"),t.nl===`\r
`&&(e=e.replace(/\n/g,`\r
`)),/^utf-?8$/i.test(t.enc)?/[\ud800-\udfff]/.test(e)&&Ft(e,"utf-8",t.errors):Ft(e,t.enc,t.errors),t.sink){t.sink(e);return}t.app&&(t.p=t.s.length),t.s=t.p===t.s.length?t.s+e:t.s.slice(0,t.p)+e+t.s.slice(t.p+e.length),t.p+=e.length,t.dirty=!0,t.add=(t.add??"")+e,(t.lb&&e.includes(`
`)||t.add.length>8192)&&t.flush()}function xu(t){if(!(!t.dirty||!t.node&&!t.path)){if(t.app&&t.host){let e=t.add??"";e&&t.host.save(t.path,e,{append:!0,node:t.node,enc:t.enc,shown:t.name})}else t.host?.save(t.path,t.s,{node:t.node,enc:t.enc,shown:t.name});t.dirty=!1,t.add="",t.node&&(t.raw=t.node.data)}}var ki=(t,e)=>{qt(t),t[e]||Ms(e==="r"?"not readable":"not writable")},Ho=t=>{ki(t,"r");let e=t.s.indexOf(`
`,t.p);e<0&&(rf(t),e=t.s.indexOf(`
`,t.p));let n=e<0?t.s.slice(t.p):t.s.slice(t.p,e+1);return t.p+=n.length,n},Xo=function*(t,e){let n=[];if(t.tty){for(;;){let s=yield*t.askLine("",e);if(s===null)break;n.push(s+`
`)}return n}for(;;){let s=Ho(t);if(!s)break;n.push(s)}return n},lf={close:["",([t],e)=>(t.closed||(t.flush?.(),t.closed=!0,e.host.files?.delete(t)),null)],flush:["",([t])=>(qt(t),t.flush?.(),null)],readable:["",([t])=>!!t.r],writable:["",([t])=>!!t.w],seekable:["",([t])=>!t.sink&&!t.tty],isatty:["",([t])=>!!t.tty],fileno:["",([t])=>(t.fd===void 0&&Ms("fileno"),t.fd)],__enter__:["",([t])=>(qt(t),t)],__exit__:["*a",([t],e)=>(t.closed||(t.flush?.(),t.closed=!0,e.host.files?.delete(t)),null)],__iter__:["",([t])=>(qt(t),t)],tell:["",([t])=>(qt(t),t.bytes?t.p:t.p===0?0:new TextEncoder().encode(t.s.slice(0,t.p)).length)]},ff=["offset whence=0 /",([t,e,n])=>{qt(t);let s=t.bytes?t.b.length:t.s.length;return!t.bytes&&n!==0&&e!==0&&Ms(`can't do nonzero ${n===1?"cur":"end"}-relative seeks`),n===0&&e<0&&w("ValueError",`negative seek value ${e}`),t.p=n===0?ee(e):n===1?t.p+ee(e):s+ee(e),t.p=Math.max(0,t.bytes?t.p:Math.min(s,t.p)),t.p}],cf={...lf,seek:ff,read:["size=-1 /",function*([t,e],n){if(ki(t,"r"),t.tty)return(yield*Xo(t,n)).join("");if(e===null||e<0){rf(t);let i=t.s.slice(t.p);return t.p=t.s.length,i}let s=t.p+ee(e);/[\ud800-\udfff]/.test(t.s.slice(t.p,s))&&(s=t.p+[...t.s.slice(t.p)].slice(0,ee(e)).join("").length);let r=t.s.slice(t.p,s);return t.p+=r.length,r}],readline:["size=-1 /",function*([t,e],n){if(qt(t),t.tty){let i=yield*t.askLine("",n);return i===null?"":i+`
`}let s=t.p,r=Ho(t);return e>=0&&r.length>e?(t.p=s+e,r.slice(0,e)):r}],readlines:["hint=-1 /",function*([t],e){return ki(t,"r"),se(yield*Xo(t,e))}],__next__:["",function*([t],e){if(t.tty){let s=yield*t.askLine("",e);return s===null&&w("StopIteration"),s+`
`}let n=Ho(t);return n||w("StopIteration"),n}],write:["s /",([t,e])=>{let n=j(e);return typeof n!="string"&&w("TypeError",`write() argument must be str, not ${R(e)}`),t.put(n),[...n].length===n.length?n.length:[...n].length}],writelines:["lines /",function*([t,e],n){for(let s of yield*n.toArr(e))typeof j(s)!="string"&&w("TypeError",`write() argument must be str, not ${R(s)}`),t.put(j(s));return null}],truncate:["size=None /",([t,e])=>(ki(t,"w"),t.s=t.s.slice(0,e??t.p),t.dirty=!0,t.app=!1,t.flush?.(),t.s.length)],reconfigure:["**kw",()=>null],detach:["",([t])=>t]},Fs=qe("TextIOWrapper","_io",{m:cf,get:{closed:t=>!!t.closed,name:t=>t.name??w("AttributeError","'_io.TextIOWrapper' object has no attribute 'name'"),mode:t=>t.mode,encoding:t=>t.enc.replace(/^utf8$/i,"utf-8"),errors:t=>t.errors,newlines:()=>null,buffer:t=>ku(t),line_buffering:t=>!!t.lb}}),ku=t=>t.buf??=Ge(kr,{bytes:!0,b:new Uint8Array(0),p:0,r:t.r,w:t.w,name:t.name,mode:"wb",fd:t.fd,lazy:t,sinkB:t.w?e=>t.put(In(e,"utf-8","replace")):null}),uf=(t,e)=>{if(qt(t),t.w||Ms("write"),t.sinkB){t.sinkB(e);return}t.app&&(t.p=t.b.length);let n=Math.max(t.b.length,t.p+e.length);if(n>2e8&&w("MemoryError",""),n>t.b.length||t.shared){let s=new Uint8Array(n);s.set(t.b),t.b=s,t.shared=!1}t.b.set(e,t.p),t.p+=e.length,t.dirty=!0},vu=t=>{!t.dirty||!t.path||(t.host?.save(t.path,t.b,{node:t.node,bytes:!0,shown:t.name}),t.dirty=!1)},Ko=t=>{let e=t.p;for(;e<t.b.length&&t.b[e]!==10;)e++;let n=t.b.slice(t.p,Math.min(t.b.length,e+1));return t.p+=n.length,n},xi=function*(t,e){if(t.lazy&&!t.lazy.w&&!t.got){t.got=!0;let n=t.lazy.tty?(yield*Xo(t.lazy,e)).join(""):t.lazy.s.slice(t.lazy.p);t.b=t.lazy.rawB??Ft(n)}},ds={...lf,seek:ff,read:["size=-1 /",function*([t,e],n){qt(t),t.r||Ms("read"),yield*xi(t,n);let s=t.b.slice(t.p,e===null||e<0?void 0:t.p+ee(e));return t.p+=s.length,new V(s)}],readline:["size=-1 /",function*([t],e){return qt(t),yield*xi(t,e),new V(Ko(t))}],readlines:["hint=-1 /",function*([t],e){yield*xi(t,e);let n=[];for(;;){let s=Ko(t);if(!s.length)break;n.push(new V(s))}return se(n)}],__next__:["",function*([t],e){qt(t),yield*xi(t,e);let n=Ko(t);return n.length||w("StopIteration"),new V(n)}],write:["b /",([t,e])=>{typeof j(e)=="string"&&w("TypeError","a bytes-like object is required, not 'str'");let n=vi(e);return t.putB(n),n.length}],writelines:["lines",([t,e],n)=>{for(let s of n.arr(e))t.putB(vi(s));return null}],readinto:["b",([t,e])=>{let n=t.b.slice(t.p,t.p+e.b.length);return e.b.set(n),t.p+=n.length,n.length}],truncate:["size=None",([t,e])=>(t.b=t.b.slice(0,e??t.p),t.dirty=!0,t.flush?.(),t.b.length)]};ds.read1=ds.read;ds.peek=["n=0",([t])=>new V(t.b.slice(t.p,t.p+8192))];var Yo={closed:t=>!!t.closed,name:t=>t.name,mode:t=>t.mode,raw:t=>t},xr=qe("BufferedReader","_io",{m:ds,get:Yo}),Ni=qe("BufferedWriter","_io",{m:ds,get:Yo}),kr=qe("BufferedRandom","_io",{m:ds,get:Yo}),df={...cf,__init__:["initial_value='' newline=None",([t,e])=>(e&&(t.s=j(e),t.p=0),null)],getvalue:["",([t])=>(qt(t),t.s)]};delete df.fileno;var Ti=qe("StringIO","_io",{m:df,get:{closed:t=>!!t.closed},make:["initial_value='' newline='\\n'",([t])=>{let e=Ge(Ti,{s:t===null?"":j(t),p:0,r:!0,w:!0,enc:"utf-8",errors:"surrogatepass",nl:`
`});return e.put=n=>{qt(e),e.s=e.s.slice(0,e.p)+n+e.s.slice(e.p+n.length),e.p+=n.length},e}]}),Zo=qe("BytesIO","_io",{free:!0,m:{...ds,__init__:["initial_bytes=None",([t,e])=>(e!==null&&(t.b=Uint8Array.from(vi(e)),t.p=0),null)],getvalue:["",([t])=>(qt(t),new V(t.b.slice()))],getbuffer:["",([t])=>new V(t.b)]},get:{closed:t=>!!t.closed},make:["initial_bytes=None",([t])=>{let e=Ge(Zo,{bytes:!0,b:t===null?new Uint8Array(0):Uint8Array.from(vi(t)),p:0,r:!0,w:!0});return e.putB=n=>uf(e,n),e}]});for(let t of[Fs,xr,Ni,kr])t.d.set("__del__",t.d.get("close"));function Si(t,e,n,{sink:s,text:r=null,tty:i=!1,askLine:o=null,rawB:l=null}){let a=Ge(Fs,{name:`<${e}>`,fd:n,enc:"utf-8",errors:e==="stderr"?"backslashreplace":"strict",nl:null,mode:e==="stdin"?"r":"w",s:r??"",p:0,r:e==="stdin",w:e!=="stdin",sink:s,tty:i,lb:i,rawB:l});return a.put=f=>af(a,f),a.flush=()=>t.flushOut?.(),o&&(a.askLine=o),a.rep=()=>`<_io.TextIOWrapper name='<${e}>' mode='${a.mode}' encoding='utf-8'>`,a}function pf(t,e){let[n,s,,r,i,o]=e,l=t.host;if(de(n)){let v={0:"stdin",1:"stdout",2:"stderr"}[n];if(v)return l.sys.d.get(v);We("EBADF")}let a=n instanceof _e&&n.cls.name.endsWith("Path")?wr(n,t):typeof j(n)=="string"?j(n):wr(n,t);typeof s!="string"&&w("TypeError",`open() argument 'mode' must be str, not ${R(s)}`);let f=new Set(s);([...s].some(v=>!"rwxabt+".includes(v))||f.size!==s.length)&&w("ValueError",`invalid mode: '${s}'`);let c=[..."rwxa"].filter(v=>f.has(v));c.length!==1&&w("ValueError",c.length?"must have exactly one of create/read/write/append mode":"Must have exactly one of create/read/write/append mode and at most one plus");let u=f.has("b");u&&f.has("t")&&w("ValueError","can't have text and binary mode at once"),u&&r!==null&&w("ValueError","binary mode doesn't take an encoding argument"),u&&i!==null&&w("ValueError","binary mode doesn't take an errors argument"),u&&o!==null&&w("ValueError","binary mode doesn't take a newline argument"),a.includes("\0")&&w("ValueError","embedded null byte"),a===""&&We("ENOENT",""),!u&&r!==null&&Ft("",r);let d=c[0],g=f.has("+");l.reap();let y=l.abs(a),_=l.vfs,p=l.who,h=null,b={};if(Jn(()=>{if(/^\/dev\/(null|zero|u?random|stdin|stdout|stderr|tty)$/.test(y)){b.dev=y.slice(5);return}try{h=_.get(y,{who:p})}catch(v){if(v.code!=="ENOENT")throw v}if(h?.t==="d")throw new jt("EISDIR",y);if(a.endsWith("/")&&h)throw new jt("ENOTDIR",y);if(d==="r"){if(!h)throw new jt("ENOENT",y);if(!_.can(h,"r",p)||g&&!_.can(h,"w",p))throw new jt("EACCES",y);l.note?.("read",y)}else{if(d==="x"&&h)throw new jt("EEXIST",y);if(h&&!_.can(h,"w",p))throw new jt("EACCES",y);(!h||d==="w")&&(h=_.write(y,"",p))}},a),b.dev&&/std|tty/.test(b.dev))return l.sys.d.get(b.dev==="tty"?"stdin":b.dev);if(b.dev&&/random|zero/.test(b.dev))return Ge(xr,{name:n,mode:s,bytes:!0,b:l.random(4096,b.dev==="zero"),p:0,r:!0,w:!1,fd:3});let m={name:n,mode:s,fd:l.fds=(l.fds??2)+1,path:b.dev?null:y,node:h,host:b.dev?null:l,r:d==="r"||g,w:d!=="r"||g,app:d==="a",p:0},x;if(u){let v=h?Jo(h):new Uint8Array(0);x=Ge(g?kr:d==="r"?xr:Ni,{...m,bytes:!0,b:v,p:d==="a"?v.length:0}),x.putB=S=>b.dev?null:uf(x,S),x.flush=()=>vu(x),x.rep=()=>`<_io.${x.cls.name} name=${W(n)}>`}else{if(x=Ge(Fs,{...m,enc:r??"utf-8",errors:i??"strict",nl:o,raw:h?.data}),x.s="",Object.defineProperty(x,"s",{value:h&&d!=="w"?d==="a"&&!g?h.bin?"":h.data:null:"",writable:!0}),x.s===null)try{x.s=of(x)}catch(v){if(!(v instanceof B))throw v;let S=Rt(v,[["<frozen codecs>",322,"decode",null]]),C;Object.defineProperty(x,"s",{get(){if(C===void 0)throw S;return C},set(z){C=z}})}d==="a"&&(x.p=x.s.length),x.put=v=>b.dev?null:af(x,v),x.flush=()=>b.dev?null:xu(x),x.rep=()=>`<_io.TextIOWrapper name=${W(n)} mode='${s}' encoding='${r??"UTF-8"}'>`}return x.w&&l.files.add(x),x}var Qo=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ea=["January","February","March","April","May","June","July","August","September","October","November","December"],rt=(t,e=2,n="0")=>String(t).padStart(e,n);function vr(t,e,{us:n=0,z:s="",Z:r="UTC"}={}){let i=new Date(e),o=i.getUTCFullYear(),l=i.getUTCMonth(),a=i.getUTCDate(),f=i.getUTCHours(),c=i.getUTCMinutes(),u=i.getUTCSeconds(),d=i.getUTCDay(),g=Math.floor((Date.UTC(o,l,a)-Date.UTC(o,0,1))/864e5)+1,y=()=>{let _=new Date(Date.UTC(o,l,a));_.setUTCDate(_.getUTCDate()+3-(d+6)%7);let p=Date.UTC(_.getUTCFullYear(),0,4);return[_.getUTCFullYear(),1+Math.round((_-p)/6048e5-(3-(new Date(p).getUTCDay()+6)%7)/7)]};return t.replace(/%([-_0^#]?)([a-zA-Z%])/g,(_,p,h)=>{let b,m=(x,v=2,S="0")=>p==="-"?String(x):rt(x,v,p==="_"?" ":S);switch(h){case"Y":b=String(o);break;case"m":b=m(l+1);break;case"d":b=m(a);break;case"e":b=m(a,2," ");break;case"H":b=m(f);break;case"I":b=m(f%12||12);break;case"k":b=m(f,2," ");break;case"l":b=m(f%12||12,2," ");break;case"M":b=m(c);break;case"S":b=m(u);break;case"f":b=rt(n,6);break;case"y":b=m(o%100);break;case"j":b=m(g,3);break;case"p":b=f<12?"AM":"PM";break;case"a":b=Qo[d].slice(0,3);break;case"A":b=Qo[d];break;case"b":case"h":b=ea[l].slice(0,3);break;case"B":b=ea[l];break;case"w":b=String(d);break;case"u":b=String(d||7);break;case"s":b=String(Math.floor(e/1e3));break;case"n":b=`
`;break;case"t":b="	";break;case"%":b="%";break;case"F":b=`${o}-${rt(l+1)}-${rt(a)}`;break;case"T":b=`${rt(f)}:${rt(c)}:${rt(u)}`;break;case"R":b=`${rt(f)}:${rt(c)}`;break;case"D":case"x":b=`${rt(l+1)}/${rt(a)}/${rt(o%100)}`;break;case"X":b=`${rt(f)}:${rt(c)}:${rt(u)}`;break;case"c":b=`${Qo[d].slice(0,3)} ${ea[l].slice(0,3)} ${rt(a,2," ")} ${rt(f)}:${rt(c)}:${rt(u)} ${o}`;break;case"r":b=`${rt(f%12||12)}:${rt(c)}:${rt(u)} ${f<12?"AM":"PM"}`;break;case"z":b=s;break;case"Z":b=r;break;case"U":b=m(Math.floor((g+6-d)/7));break;case"W":b=m(Math.floor((g+6-(d+6)%7)/7));break;case"V":b=rt(y()[1]);break;case"G":b=String(y()[0]);break;case"C":b=rt(Math.floor(o/100));break;default:return _}return p==="^"?b.toUpperCase():b})}var Ce=t=>{let e=j(t);if(vt(e))return bt(e);let n=X(ge(t),"__float__")??X(ge(t),"__index__");if(n)return Ce(ye.vm.callSync(n,[t]));w("TypeError",`must be real number, not ${R(t)}`)},$i=(t,...e)=>(Number.isNaN(t)&&!e.some(Number.isNaN)&&w("ValueError","math domain error"),!Number.isFinite(t)&&e.every(Number.isFinite)&&w("OverflowError","math range error"),Z(t)),ht={},qn=t=>{let e=j(t);return de(e)?typeof e=="boolean"?+e:e:ee(t)};function Nu(t){let e=xe(t);if(e<0n&&w("ValueError","isqrt() argument must be nonnegative"),e<2n)return Number(e);let n=BigInt(Math.floor(Math.sqrt(Number(e))));for(;;){let s=n+e/n>>1n;if(s===n||s===n+1n||s===n-1n){n=s;break}n=s}for(;n*n>e;)n--;for(;(n+1n)*(n+1n)<=e;)n++;return De(n)}var hf=(t,e)=>{for(t=xe(t),e=xe(e),t<0n&&(t=-t),e<0n&&(e=-e);e;)[t,e]=[e,t%e];return De(t)};ht.math=()=>{let t={};for(let s of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","exp","expm1","cbrt"])t[s]=["x /",([r])=>$i(Math[s](Ce(r)),Ce(r))];let e=(s,r)=>{let i=j(s);if(typeof i=="bigint"){i<=0n&&w("ValueError","math domain error");let l=Math.max(0,On(i)-60);return r(Number(i>>BigInt(l)))+l*r(2)}let o=Ce(s);return o<=0&&w("ValueError","math domain error"),r(o)},n=(s,r)=>["x /",([i])=>{let o=j(i);if(de(o))return qn(o);let l=X(ge(i),`__${s}__`);return l?ye.vm.callSync(l,[i]):Cn(r(Ce(i)))}];return we("math",{pi:Z(Math.PI),e:Z(Math.E),tau:Z(2*Math.PI),inf:Z(1/0),nan:Z(NaN),...Ne({...t,sqrt:["x /",([s])=>{let r=Ce(s);return r<0&&w("ValueError","math domain error"),Z(Math.sqrt(r))}],floor:n("floor",Math.floor),ceil:n("ceil",Math.ceil),trunc:n("trunc",Math.trunc),fabs:["x /",([s])=>Z(Math.abs(Ce(s)))],pow:["x y /",([s,r])=>$i(Math.pow(Ce(s),Ce(r)),Ce(s),Ce(r))],atan2:["y x /",([s,r])=>Z(Math.atan2(Ce(s),Ce(r)))],hypot:["*a",([s])=>Z(Math.hypot(...s.map(Ce)))],degrees:["x /",([s])=>Z(Ce(s)*180/Math.PI)],radians:["x /",([s])=>Z(Ce(s)*Math.PI/180)],log:["x base=None /",([s,r])=>{let i=e(s,Math.log);if(r===null)return Z(i);let o=e(r,Math.log);return o===0&&w("ZeroDivisionError","float division by zero"),Z(i/o)}],log2:["x /",([s])=>Z(e(s,Math.log2))],log10:["x /",([s])=>Z(e(s,Math.log10))],log1p:["x /",([s])=>$i(Math.log1p(Ce(s)),Ce(s))],isqrt:["n /",([s])=>Nu(qn(s))],gcd:["*a",([s])=>s.reduce((r,i)=>hf(r,qn(i)),0)],lcm:["*a",([s])=>s.reduce((r,i)=>{if(i=qn(i),r==0||i==0)return 0;let o=ks(r,i);return vs(o<0?Bn(0,o):o,hf(r,i))},1)],factorial:["x /",([s])=>{s instanceof ce&&w("TypeError","'float' object cannot be interpreted as an integer");let r=Number(qn(s));r<0&&w("ValueError","factorial() not defined for negative values"),r>2e4&&w("OverflowError","factorial() argument is too big for this simulation");let i=1n;for(let o=2n;o<=BigInt(r);o++)i*=o;return De(i)}],comb:["n k /",([s,r])=>{if(s=xe(qn(s)),r=xe(qn(r)),(s<0n||r<0n)&&w("ValueError",`${s<0n?"n":"k"} must be a non-negative integer`),r>s)return 0;r>s-r&&(r=s-r);let i=1n;for(let o=0n;o<r;o++)i=i*(s-o)/(o+1n);return De(i)}],perm:["n k=None /",([s,r])=>{if(s=xe(qn(s)),r=r===null?s:xe(qn(r)),r>s)return 0;let i=1n;for(let o=0n;o<r;o++)i*=s-o;return De(i)}],isnan:["x /",([s])=>Number.isNaN(Ce(s))],isinf:["x /",([s])=>{let r=Ce(s);return!Number.isFinite(r)&&!Number.isNaN(r)}],isfinite:["x /",([s])=>Number.isFinite(Ce(s))],isclose:["a b * rel_tol=1e-09 abs_tol=0.0",([s,r,i,o])=>(s=Ce(s),r=Ce(r),i=typeof i=="string"?+i:Ce(i),o=typeof o=="string"?+o:Ce(o),s===r||Number.isFinite(s)&&Number.isFinite(r)&&Math.abs(s-r)<=Math.max(i*Math.max(Math.abs(s),Math.abs(r)),o))],copysign:["x y /",([s,r])=>{let i=Ce(r);return Z(Math.abs(Ce(s))*(i<0||Object.is(i,-0)?-1:1))}],fmod:["x y /",([s,r])=>$i(Ce(s)%Ce(r),Ce(s),Ce(r))],modf:["x /",([s])=>{let r=Ce(s),i=Math.trunc(r);return Y(Z(r-i),Z(i))}],prod:["iterable * start=1",function*([s,r],i){let o=r;for(let l of yield*i.toArr(s))o=yield*nn(i,2,o,l);return o}],fsum:["seq /",([s],r)=>{let i=[];for(let o of r.arr(s)){let l=Ce(o),a=[];for(let f of i){Math.abs(l)<Math.abs(f)&&([l,f]=[f,l]);let c=l+f,u=f-(c-l);u&&a.push(u),l=c}a.push(l),i=a}return Z(i.reduceRight((o,l)=>o+l,0))}],dist:["p q /",([s,r],i)=>{let o=i.arr(s).map(Ce),l=i.arr(r).map(Ce);return Z(Math.hypot(...o.map((a,f)=>a-l[f])))}],frexp:["x /",([s])=>{let r=Ce(s);if(!r)return Y(Z(r),0);let i=Math.floor(Math.log2(Math.abs(r)))+1,o=r/2**i;return Math.abs(o)>=1&&(o/=2,i++),Y(Z(o),i)}],ldexp:["x i /",([s,r])=>Z(Ce(s)*2**Number(r))],ulp:["x /",([s])=>{let r=Math.abs(Ce(s));return Z(r<2**-1022?5e-324:2**(Math.floor(Math.log2(r))-52))}]})})};var mf=Jt("struct_time","time",["tm_year","tm_mon","tm_mday","tm_hour","tm_min","tm_sec","tm_wday","tm_yday","tm_isdst"],{tm_zone:()=>"UTC",tm_gmtoff:()=>0}),_f=t=>{let e=new Date(t);return mf([e.getUTCFullYear(),e.getUTCMonth()+1,e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),(e.getUTCDay()+6)%7,Math.floor((Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())-Date.UTC(e.getUTCFullYear(),0,1))/864e5)+1,0])},ta=t=>{let e=t.a;return Date.UTC(Number(e[0]),e[1]-1,e[2],e[3],e[4],e[5])};ht.time=(t,e)=>{let n=o=>o==null?e.clock():Ce(o)*1e3,s=o=>De(BigInt(Math.round(o()*1e3))*1000n),r=e.now(),i=function*([o]){let l=Ce(o);return l<0&&w("ValueError","sleep length must be non-negative"),Number.isNaN(l)&&w("ValueError","Invalid value NaN (not a number)"),e.show(!1),yield new Xe({until:e.now()+l*1e3}),null};return we("time",{timezone:0,altzone:0,daylight:0,tzname:Y("UTC","UTC"),struct_time:mf([1970,1,1,0,0,0,3,1,0]).cls,...Ne({time:["",()=>Z(e.clock()/1e3)],time_ns:["",()=>s(()=>e.clock())],perf_counter:["",()=>Z((e.now()+98765)/1e3)],perf_counter_ns:["",()=>s(()=>e.now())],monotonic:["",()=>Z((e.now()+3564720)/1e3)],monotonic_ns:["",()=>s(()=>e.now())],process_time:["",()=>Z((e.now()-r+18)/1e3)],thread_time:["",()=>Z((e.now()-r)/1e3)],sleep:["secs /",i],gmtime:["secs=None /",([o])=>_f(n(o))],localtime:["secs=None /",([o])=>_f(n(o))],mktime:["t /",([o])=>Z(ta(o)/1e3)],strftime:["format t=None /",([o,l])=>vr(o,l===null?e.clock():ta(l))],ctime:["secs=None /",([o])=>vr("%a %b %e %H:%M:%S %Y",n(o))],asctime:["t=None /",([o])=>vr("%a %b %e %H:%M:%S %Y",o===null?e.clock():ta(o))],strptime:["string format=%a",([o,l],a)=>a.callSync(a.getattr(a.callSync(a.getattr(a.callSync(dt.__import__,["datetime"]),"datetime").d.get("strptime").f,[a.getattr(a.modules.get("datetime"),"datetime"),o,l]),"timetuple"),[])],tzset:["",()=>null]})})};var Tu="itertools";var Ii=(t,e)=>{let n=null;return new Se(function*(){n??=e();let r=n.next();for(;!r.done&&!r.value?.out;){let i;try{i=yield r.value}catch(o){r=n.throw(o);continue}r=n.next(i)}return r.done?F:r.value.v},t,!0)},pt=t=>({out:!0,v:t});ht.itertools=()=>{let t={},e=(a,f,c)=>{let u=qe(a,Tu,{});return u.make=at(a,f,(d,g)=>{let y=Ii(a,()=>c(d,g));return y.cls2=u,Object.defineProperty(y,"cls",{value:u}),y}),t[a]=u,u};e("count","start=0 step=1",function*([a,f],c){let u=a;for(;;)yield pt(u),u=yield*nn(c,0,u,f)}),e("repeat","object times=None",function*([a,f]){if(f===null)for(;;)yield pt(a);for(let c=0;c<f;c++)yield pt(a)}),e("cycle","iterable /",function*([a],f){let c=yield*f.toArr(a);if(c.length)for(;;)for(let u of c)yield pt(u)});let n=function*(a,f){for(let c of a){let u=f.iter(c),d;for(;(d=yield*f.next(u))!==F;)yield pt(d)}},s=e("chain","*iterables",function*([a],f){yield*n(a,f)}),r=at("from_iterable","iterable /",([a],f)=>Ii("chain",function*(){let c=f.iter(a),u;for(;(u=yield*f.next(c))!==F;)yield*n([u],f)}));r.stat=!0,s.d.set("from_iterable",r),e("islice","iterable a b=None c=None /",function*([a,f,c,u],d){let g=c===null&&u===null,y=g||f===null?0:ee(f),_=g?f===null?1/0:ee(f):c===null?1/0:ee(c),p=u===null?1:ee(u);(y<0||_<0||p<1)&&w("ValueError","Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.");let h=d.iter(a),b=0,m=y;for(;b<_;){if(m>=_){for(;b<y&&(yield*d.next(h))!==F;)b++;return}let x=yield*d.next(h);if(x===F)return;b===m&&(m+=p,yield pt(x)),b++}}),t.islice.make.max=4;let i=t.islice.make,o=i.f;i.f=(a,f,c)=>a.length>=3?o([a[0],a[1],a[2]??null,...a[3]!==void 0?[a[3]]:[]].map((u,d)=>d===2&&u===null?Su:u),f,c):o(a,f,c),e("takewhile","predicate iterable /",function*([a,f],c){let u=c.iter(f),d;for(;(d=yield*c.next(u))!==F;){if(!J(yield*c.callG(a,[d])))return;yield pt(d)}}),e("dropwhile","predicate iterable /",function*([a,f],c){let u=c.iter(f),d,g=!1;for(;(d=yield*c.next(u))!==F;)!g&&J(yield*c.callG(a,[d]))||(g=!0,yield pt(d))}),e("filterfalse","function iterable /",function*([a,f],c){let u=c.iter(f),d;for(;(d=yield*c.next(u))!==F;)J(a===null?d:yield*c.callG(a,[d]))||(yield pt(d))}),e("compress","data selectors",function*([a,f],c){let u=c.iter(a),d=c.iter(f);for(;;){let g=yield*c.next(u),y=yield*c.next(d);if(g===F||y===F)return;J(y)&&(yield pt(g))}}),e("starmap","function iterable /",function*([a,f],c){let u=c.iter(f),d;for(;(d=yield*c.next(u))!==F;)yield pt(yield*c.callG(a,(yield*c.toArr(d)).slice()))}),e("accumulate","iterable func=None * initial=None",function*([a,f,c],u){let d=u.iter(a),g=c;if(g===null&&(g=yield*u.next(d),g===F))return;yield pt(g);let y;for(;(y=yield*u.next(d))!==F;)g=f===null?yield*nn(u,0,g,y):yield*u.callG(f,[g,y]),yield pt(g)}),e("pairwise","iterable /",function*([a],f){let c=f.iter(a),u=yield*f.next(c);if(u===F)return;let d;for(;(d=yield*f.next(c))!==F;)yield pt(Y(u,d)),u=d}),e("batched","iterable n",function*([a,f],c){f<1&&w("ValueError","n must be at least one");let u=c.iter(a);for(;;){let d=[];for(;d.length<f;){let g=yield*c.next(u);if(g===F)break;d.push(g)}if(!d.length||(yield pt(new G(d)),d.length<f))return}}),e("zip_longest","*iterables fillvalue=None",function*([a,f],c){let u=a.map(g=>c.iter(g)),d=u.length;if(d)for(;;){let g=[];for(let y=0;y<u.length;y++){let _=u[y]===null?F:yield*c.next(u[y]);if(_===F){if(u[y]!==null&&(u[y]=null,d--),!d)return;_=f}g.push(_)}yield pt(new G(g))}}),e("product","*iterables repeat=1",function*([a,f],c){let u=[];for(let y of a)u.push((yield*c.toArr(y)).slice());let d=[];for(let y=0;y<f;y++)d.push(...u);let g=d.map(()=>0);if(!d.some(y=>!y.length))for(;;){yield pt(new G(g.map((_,p)=>d[p][_])));let y=d.length-1;for(;y>=0&&!(++g[y]<d[y].length);y--)g[y]=0;if(y<0)return}});let l=(a,f)=>function*([c,u],d){let g=(yield*d.toArr(c)).slice(),y=g.length,_=u===null?y:ee(u);_<0&&w("ValueError","r must be non-negative");let p=[],h=function*(b){if(p.length===_){yield pt(new G(p.map(m=>g[m])));return}for(let m=f?0:b;m<y;m++)f&&p.includes(m)||(p.push(m),yield*h(a?m:m+1),p.pop())};yield*h(0)};return e("combinations","iterable r",l(!1)),e("combinations_with_replacement","iterable r",l(!0)),e("permutations","iterable r=None",l(!1,!0)),e("groupby","iterable key=None",function*([a,f],c){let u=c.iter(a),d=yield*c.next(u),g=d===F?null:f===null?d:yield*c.callG(f,[d]),y=0;for(;d!==F;){let _=g,p=++y,h=!0,b=Ii("_grouper",function*(){for(;;){if(p!==y||d===F||!h&&(d=yield*c.next(u),d===F||(g=f===null?d:yield*c.callG(f,[d]),!Fe(g,_))))return;h=!1,yield pt(d)}});for(yield pt(Y(_,b));d!==F&&Fe(g,_)&&p===y&&(d=yield*c.next(u),d!==F);)g=f===null?d:yield*c.callG(f,[d])}}),t.tee=at("tee","iterable n=2 /",([a,f],c)=>{let u=c.iter(a),d=Array.from({length:f},()=>[]);return new G(d.map(g=>Ii("_tee",function*(){for(;;){if(!g.length){let y=yield*c.next(u);if(y===F)return;for(let _ of d)_.push(y)}yield pt(g.shift())}})))}),we("itertools",t)};var Su=9007199254740991;ht._functools=t=>{let e=qe("partial","functools",{make:["*a **kw",([r,i])=>{r.length||w("TypeError","type 'partial' takes at least one argument");let o=Ge(e,{fn:r[0],a:r.slice(1),kw:i});return o.call=ie("partial",0,1/0,function*(l,a,f){let c=i.copy();for(let[u,d]of a?.items()??[])c.set(u,d);return yield*f.callG(o.fn,[...o.a,...l],c)},{kw:!0}),o.rep=()=>`functools.partial(${[W(o.fn),...o.a.map(W),...i.items().map(([l,a])=>`${l}=${W(a)}`)].join(", ")})`,o}],get:{func:r=>r.fn,args:r=>Y(...r.a),keywords:r=>r.kw},free:!0}),n=Jt("CacheInfo","functools",["hits","misses","maxsize","currsize"],{}),s=(r,i)=>{let o=new Map,l=0,a=0,f=Ge(qe("_lru_cache_wrapper","functools",{free:!0}));return f.call=ie("wrapper",0,1/0,function*(c,u,d){let g=Pt(new G([...c,...(u?.items()??[]).map(([_,p])=>Y(_,p))]));if(o.has(g)){l++;let _=o.get(g);return o.delete(g),o.set(g,_),_}let y=yield*d.callG(r,c,u);return a++,o.set(g,y),i!==null&&o.size>i&&o.delete(o.keys().next().value),y},{kw:!0}),f.d=yr({__wrapped__:r,__name__:t.getattr(r,"__name__","f"),__doc__:t.getattr(r,"__doc__",null),cache_info:ie("cache_info",0,0,()=>n([l,a,i,o.size],{rep:()=>`CacheInfo(hits=${l}, misses=${a}, maxsize=${W(i)}, currsize=${o.size})`})),cache_clear:ie("cache_clear",0,0,()=>(o.clear(),l=a=0,null))}),f.rep=()=>"<functools._lru_cache_wrapper object at 0x7f1a2c40d0f0>",f.cls.d.set("__get__",ie("__get__",1,3,([c,u])=>u===null?c:new Ae(u,c))),f};return we("_functools",{partial:e,...Ne({reduce:["function iterable initial=None /",function*([r,i,o],l){let a=l.iter(i),f=o;f===null&&(f=yield*l.next(a),f===F&&w("TypeError","reduce() of empty iterable with no initial value"));let c;for(;(c=yield*l.next(a))!==F;)f=yield*l.callG(r,[f,c]);return f}],lru_cache:["maxsize=128 typed=False",([r])=>r!==null&&!de(r)?s(r,128):ie("deco",1,1,([i])=>s(i,r))],cache:["user_function /",([r])=>s(r,null)]})})};ht.operator=t=>{let e={};["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and_","or_","xor","matmul"].forEach((r,i)=>{e[r]=["a b /",function*([o,l],a){return yield*nn(a,i,o,l)}]});for(let[r,i]of[["lt","<"],["le","<="],["gt",">"],["ge",">="]])e[r]=["a b /",([o,l])=>Ct(i,o,l)];e.eq=["a b /",([r,i])=>Fe(r,i)],e.ne=["a b /",([r,i])=>!Fe(r,i)],e.not_=["a /",([r])=>!J(r)],e.truth=["a /",([r])=>J(r)],e.is_=["a b /",([r,i])=>r===i],e.neg=["a /",([r])=>_r(0,r)],e.concat=e.add,e.contains=["a b /",([r,i],o)=>$n(o,r,i)??o.arr(r).some(a=>Fe(a,i))],e.getitem=["a b /",([r,i],o)=>o.getitem(r,i)],e.setitem=["a b c /",([r,i,o],l)=>(ns(l,r,i,o),null)],e.delitem=["a b /",([r,i],o)=>(As(o,r,i),null)],e.abs=["a /",([r],i)=>i.callSync(dt.abs,[r])],e.index=["a /",([r])=>ee(r)];let s=(r,i)=>qe(r,"operator",{make:["*a **kw",([o,l])=>{let a=Ge(ye.vm[r],{});return a.call=i(o,l),a.rep=()=>`operator.${r}(${o.map(W).join(", ")})`,a}]});return t.itemgetter=s("itemgetter",r=>ie("itemgetter",1,1,([i],o,l)=>r.length===1?l.getitem(i,r[0]):new G(r.map(a=>l.getitem(i,a))))),t.attrgetter=s("attrgetter",r=>{let i=(o,l,a)=>l.split(".").reduce((f,c)=>a.getattr(f,c),o);return ie("attrgetter",1,1,([o],l,a)=>r.length===1?i(o,r[0],a):new G(r.map(f=>i(o,f,a))))}),t.methodcaller=s("methodcaller",(r,i)=>ie("methodcaller",1,1,function*([o],l,a){return yield*a.callG(a.getattr(o,r[0]),r.slice(1),i)})),we("operator",{...Ne(e),itemgetter:t.itemgetter,attrgetter:t.attrgetter,methodcaller:t.methodcaller})};var sa=class{constructor(){this.m=new Uint32Array(624),this.i=625,this.gn=null}init(e){let n=this.m;n[0]=e>>>0;for(let s=1;s<624;s++){let r=n[s-1]^n[s-1]>>>30;n[s]=Math.imul(r,1812433253)+s>>>0}this.i=624}key(e){this.init(19650218);let n=this.m,s=1,r=0;for(let i=Math.max(624,e.length);i;i--)n[s]=(n[s]^Math.imul(n[s-1]^n[s-1]>>>30,1664525))+e[r]+r>>>0,s++,r++,s>=624&&(n[0]=n[623],s=1),r>=e.length&&(r=0);for(let i=623;i;i--)n[s]=(n[s]^Math.imul(n[s-1]^n[s-1]>>>30,1566083941))-s>>>0,s++,s>=624&&(n[0]=n[623],s=1);n[0]=2147483648,this.gn=null}u32(){let e=this.m;if(this.i>=624){for(let s=0;s<624;s++){let r=e[s]&2147483648|e[(s+1)%624]&2147483647;e[s]=e[(s+397)%624]^r>>>1^(r&1?2567483615:0)}this.i=0}let n=e[this.i++];return n^=n>>>11,n^=n<<7&2636928640,n^=n<<15&4022730752,n^=n>>>18,n>>>0}dbl(){let e=this.u32()>>>5,n=this.u32()>>>6;return(e*67108864+n)/9007199254740992}bits(e){if(e<=32)return e===0?0:this.u32()>>>32-e;let n=0n,s=0n;for(let r=e;r>0;r-=32){let i=this.u32();r<32&&(i>>>=32-r),n|=BigInt(i)<<s,s+=32n}return De(n)}below(e){if(e<=0)return 0;let n=On(e),s=this.bits(n);for(;s>=e;)s=this.bits(n);return s}};ht._random=(t,e)=>{let{sha512:n}=e.hashes(),s=()=>{let o=new sa;return o.key([...crypto.getRandomValues(new Uint32Array(8))]),o},r=(o,l)=>{if(l===null){o.key([...crypto.getRandomValues(new Uint32Array(8))]);return}let a=j(l),f;if(typeof a=="string"||a instanceof V||a instanceof he){let u=typeof a=="string"?new TextEncoder().encode(a):a.b,d=n(u);f=0n;for(let g of[...u,...d])f=f<<8n|BigInt(g)}else de(a)?(f=xe(typeof a=="boolean"?+a:a),f<0n&&(f=-f)):a instanceof ce?f=xe(Math.abs(Ln(a))):w("TypeError",`The only supported seed types are: None,
int, float, str, bytes, and bytearray.`);let c=[];do c.push(Number(f&0xffffffffn)),f>>=32n;while(f);o.key(c)},i=qe("MT","_random",{make:["",()=>Ge(i,{g:s()})],m:{random:["",([o])=>Z(o.g.dbl())],seed:["a=None",([o,l])=>(r(o.g,l),null)],getrandbits:["k /",([o,l])=>(l<0&&w("ValueError","number of bits must be non-negative"),o.g.bits(ee(l)))],below:["n /",([o,l])=>o.g.below(l)],getstate:["",([o])=>Y(3,new G([...o.g.m,o.g.i]),null)],setstate:["st /",([o,l])=>(o.g.m.set(l.a[1].a.slice(0,624)),o.g.i=l.a[1].a[624],null)]}});return we("_random",{MT:i})};var gf=t=>t===null||typeof t!="object"||t instanceof ce||t instanceof V||t instanceof $e||t instanceof H||t instanceof Ie||t instanceof Ue||t instanceof le&&t.fz,bf=t=>{if(gf(t)||t instanceof G)return t;if(t instanceof ue){let e=new ue(t.a.slice());return t.cls.native||(e.cls=t.cls),t.d&&(e.d=t.d.copy()),e}if(t instanceof D){let e=t.copy();return t.cls!==k.dict&&(e.cls=t.cls),t.d&&(e.d=t.d.copy()),t.df!==void 0&&(e.df=t.df),e}if(t instanceof le){let e=new le(!1);return e.m=new Map(t.m),e.cls=t.cls,e}if(t instanceof he)return new he(t.b.slice());if(t instanceof _e){let e=ze(t.cls,"__copy__");if(e)return ye.vm.callSync(e,[t]);let n=Object.assign(new _e(t.cls),t);return t.d&&(n.d=t.d.copy()),n}if(t instanceof st){let e=new st(t.cls,t.args);return Object.assign(e,t),e}return t},qs=(t,e)=>{if(gf(t))return t;if(e.has(t))return e.get(t);if(t instanceof G){let r=t.a.map(o=>qs(o,e));if(r.every((o,l)=>o===t.a[l]))return t;let i=new G(r);return(!t.cls.native||t.cls!==k.tuple)&&(i.cls=t.cls),i}let n=t instanceof _e?X(t.cls,"__deepcopy__"):null;if(n)return ye.vm.callSync(n,[t,new D]);let s=bf(t);if(e.set(t,s),s instanceof ue)s.a=s.a.map(r=>qs(r,e));else if(s instanceof D){let r=s.items();s.m=new Map;for(let[i,o]of r)s.set(qs(i,e),qs(o,e))}if(s.d instanceof D&&s!==t)for(let[r,i]of s.d.items())s.d.set(r,qs(i,e));return s};ht.copy=()=>we("copy",{Error:Lt("Error","copy"),...Ne({copy:["x",([t])=>bf(t)],deepcopy:["x memo=None",([t])=>qs(t,new Map)]})});ht.types=t=>{let e=qe("SimpleNamespace","types",{free:!0,make:["**kw",([s])=>{let r=Ge(e);return r.d=s,r.rep=()=>`namespace(${r.d.items().map(([i,o])=>`${i}=${W(o)}`).join(", ")})`,r}],m:{__eq__:["o",([s,r])=>r?.cls===e?Fe(s.d,r.d):yt]}}),n=qe("mappingproxy","types",{make:["m",([s])=>{let r=s.copy();return r.setitem=null,r}]});return we("types",{SimpleNamespace:e,FunctionType:k.function,LambdaType:k.function,MethodType:k.method,BuiltinFunctionType:k.builtin_function_or_method,GeneratorType:k.generator,ModuleType:k.module,NoneType:k.NoneType,TracebackType:k.traceback,MappingProxyType:n,GenericAlias:k.alias,CodeType:k.code,EllipsisType:k.ellipsis})};ht.abc=()=>{let t=new H("ABCMeta",[k.type],{native:!0,mod:"abc"});t.d.set("register",ie("register",2,2,([r,i])=>((r.virt??=[]).push(i),i),{owner:t}));let e=new H("ABC",[k.object],{mod:"abc",meta:t});e.isabc=!0,e.alloc=k.object.alloc,e.native=!1;let n=r=>((r.d??=new D).set("__isabstractmethod__",!0),r),s=ie("abstractmethod",1,1,([r])=>r instanceof $e?n(r):r.f?.code?(n(r.f),r):(r.g&&n(r.g),r));return k.type.isabc=void 0,Object.defineProperty(t,"isabcmeta",{value:!0}),we("abc",{ABC:e,ABCMeta:t,abstractmethod:s,abstractproperty:ie("abstractproperty",1,1,([r])=>{let i=k.property.make.f([r],null,ye.vm);return n(r),i}),get_cache_token:ie("get_cache_token",0,0,()=>0)})};ht.atexit=(t,e)=>we("atexit",Ne({register:["*a **kw",([n,s])=>(e.atexit.push({f:n[0],a:n.slice(1),kw:s}),n[0])],unregister:["f",([n])=>(e.atexit=e.atexit.filter(s=>s.f!==n),null)]}));ht.gc=()=>we("gc",Ne({collect:["generation=2",()=>0],disable:["",()=>null],enable:["",()=>null],isenabled:["",()=>!0],get_objects:["",()=>se([])]}));ht.keyword=()=>{let t="False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");return we("keyword",{kwlist:se(t),softkwlist:se(["_","case","match","type"]),...Ne({iskeyword:["s",([e])=>t.includes(e)],issoftkeyword:["s",([e])=>["_","case","match","type"].includes(e)]})})};ht.errno=()=>{let t={EPERM:1,ENOENT:2,ESRCH:3,EINTR:4,EIO:5,EBADF:9,EAGAIN:11,ENOMEM:12,EACCES:13,EEXIST:17,ENOTDIR:20,EISDIR:21,EINVAL:22,EPIPE:32,ENOTEMPTY:39,EADDRINUSE:98,ENETUNREACH:101,ECONNRESET:104,ETIMEDOUT:110,ECONNREFUSED:111,EHOSTUNREACH:113,EINPROGRESS:115},e=new D;for(let[n,s]of Object.entries(t))e.set(s,n);return we("errno",{...t,errorcode:e})};ht.warnings=(t,e)=>we("warnings",Ne({warn:["message category=None stacklevel=1 source=None",([n,s,r])=>{let i=n instanceof st?n.cls:s??k.UserWarning;if(e.quiet?.has(i.name)||e.quiet?.has("*"))return null;let o=t.th.f;for(;o&&(!o.code||o.code.hide);)o=o.back;for(let u=1;u<r&&o?.back?.code;u++)o=o.back;let l=o?.code.file??"sys",a=o?.line??1,f=`${l}:${a}:${Me(n)}`;if(t.warned.has(f))return null;t.warned.add(f);let c=o?.code.src?.[a-1]?.trim();return e.errOut(`${l}:${a}: ${i.name}: ${Me(n)}
${c?"  "+c+`
`:""}`),null}],filterwarnings:["action message= category=None module= lineno=0 append=False",([n,,s])=>(n==="ignore"&&(e.quiet??=new Set).add(s?.name??"*"),null)],simplefilter:["action category=None lineno=0 append=False",([n,s])=>(n==="ignore"&&(e.quiet??=new Set).add(s?.name??"*"),null)],resetwarnings:["",()=>(e.quiet=null,null)]}));var na=(t,e)=>e instanceof st?e:t.handled(t.th.f);ht.traceback=(t,e)=>{let n=l=>sn(t,l),s=l=>l.find(a=>a instanceof st)??na(t),r=function*(l,a,f){return l===null?(e.errOut(a),null):yield*f.callG(f.getattr(l,"write"),[a])},i=Jt("FrameSummary","traceback",["filename","lineno","name","line"]),o=l=>se((l?.L??[]).filter(a=>!a.code.hide).map(a=>i([a.code.file,a.pos[0],a.code.name,(a.code.src?.[a.pos[0]-1]??"").trim()],{rep:()=>`<FrameSummary file ${a.code.file}, line ${a.pos[0]} in ${a.code.name}>`})));return we("traceback",Ne({format_exc:["limit=None chain=True",()=>{let l=na(t);return l?n(l):`NoneType: None
`}],print_exc:["limit=None file=None chain=True",function*([,l],a){let f=na(t);return yield*r(l,f?n(f):`NoneType: None
`,a),null}],format_exception:["exc value=None tb=None limit=None chain=True",([l,a])=>{let f=n(s([l,a]));return se(f.split(new RegExp("(?<=\\n)(?=  File|\\S)")))}],print_exception:["exc value=None tb=None limit=None file=None chain=True",function*([l,a,,,f],c){return yield*r(f,n(s([l,a])),c),null}],format_exception_only:["exc value=None",([l,a])=>se([St(s([l,a]))])],print_tb:["tb limit=None file=None",([l])=>(e.errOut(Rs(t,(l?.L??[]).filter(a=>!a.code.hide))),null)],format_tb:["tb limit=None",([l])=>se((l?.L??[]).filter(a=>!a.code.hide).map(a=>Rs(t,[a])))],extract_tb:["tb limit=None",([l])=>o(l)],print_stack:["f=None limit=None file=None",()=>{let l=[];for(let a=t.th.f;a;a=a.back)a.code&&!a.code.hide&&l.unshift({code:a.code,pos:[a.line,0,a.line,0]});return e.errOut(Rs(t,l)),null}]}))};ht.inspect=t=>we("inspect",Ne({signature:["f",([e])=>{let n=e instanceof Ae?e.f:e,s=Ge(qe("Signature","inspect",{}));return s.rep=()=>`<Signature ${Er(n,e instanceof Ae)}>`,s.stri=()=>Er(n,e instanceof Ae),s}],getdoc:["o",([e])=>{let n=t.getattr(e,"__doc__",null);return n===null?null:ra(n)}],isfunction:["o",([e])=>e instanceof $e],isclass:["o",([e])=>e instanceof H],ismodule:["o",([e])=>e instanceof Ue],ismethod:["o",([e])=>e instanceof Ae&&!!e.f.code],isbuiltin:["o",([e])=>e instanceof Ie],isgenerator:["o",([e])=>e instanceof Ot],isgeneratorfunction:["o",([e])=>e instanceof $e&&e.code.gen],getsource:["o",([e])=>{let n=(e.f??e).code;n?.src||w("OSError","could not get source code");let s=n.first-1,r=n.src,i=/^\s*/.exec(r[s])[0].length,o=[r[s++]];for(;s<r.length&&(!r[s].trim()||/^\s*/.exec(r[s])[0].length>i);)o.push(r[s++]);for(;o.length&&!o.at(-1).trim();)o.pop();return o.join(`
`)+`
`}],getmembers:["o pred=None",([e],n)=>se(n.arr(n.callSync(dt.dir,[e])).map(s=>Y(s,n.getattr(e,s,null))))],currentframe:["",()=>null]}));var Er=(t,e)=>{if(!(t instanceof $e))return"(...)";let n=t.code,s=n.vars,r=[],i=t.defs.length,o=t.ann,l=a=>o?.has(a)?`: ${o.get(a)instanceof H?o.get(a).name:typeof o.get(a)=="string"?W(o.get(a)):W(o.get(a))}`:"";for(let a=0;a<n.argc;a++)(a||!e)&&r.push(s[a]+l(s[a])+(a>=n.argc-i?(l(s[a])?" = ":"=")+W(t.defs[a-(n.argc-i)]):"")),n.posonly&&a===n.posonly-1&&r.push("/");n.star?r.push("*"+s[n.argc+n.kwonly]):n.kwonly&&r.push("*");for(let a=n.argc;a<n.argc+n.kwonly;a++)r.push(s[a]+l(s[a])+(t.kwd?.has(s[a])?"="+W(t.kwd.get(s[a])):""));return n.kw&&r.push("**"+s[n.argc+n.kwonly+(n.star?1:0)]),`(${r.join(", ")})${o?.has("return")?" -> "+(o.get("return")instanceof H?o.get("return").name:W(o.get("return"))):""}`},ra=t=>{let e=t.replace(/\t/g,"        ").split(`
`),n=Math.min(...e.slice(1).filter(s=>s.trim()).map(s=>/^ */.exec(s)[0].length),999);return[e[0].trimStart(),...e.slice(1).map(s=>s.slice(n===999?0:n))].join(`
`).replace(/^\n+|\s+$/g,"")};ht._thread=(t,e)=>{let n=s=>{let r=qe(s?"RLock":"lock","_thread",{make:["",()=>{let i=Ge(r,{own:null,n:0});return i.rep=()=>`<${i.own?"locked":"unlocked"} _thread.${s?"RLock":"lock"} object at 0x7f1a2c51a0c0>`,i}],m:{acquire:["blocking=True timeout=-1",function*([i,o,l]){if(i.own&&!(s&&i.own===t.th)){if(!J(o))return!1;let a=Ce(l),f=a>=0?e.now()+a*1e3:void 0;if((yield new Xe({ready:()=>!i.own,until:f,val:!1}))===!1)return!1}return i.own=t.th,i.n++,!0}],release:["",([i])=>(i.own||w("RuntimeError",s?"cannot release un-acquired lock":"release unlocked lock"),--i.n<=0&&(i.own=null,i.n=0),null)],locked:["",([i])=>!!i.own],__enter__:["",function*([i]){for(;i.own&&!(s&&i.own===t.th);)yield new Xe({ready:()=>!i.own});return i.own=t.th,i.n++,!0}],__exit__:["*a",([i])=>(--i.n<=0&&(i.own=null,i.n=0),null)]}});return r};return we("_thread",{Lock:n(!1),RLock:n(!0),...Ne({start:["f name daemon=False",([s,r,i])=>{let o=t.thread(s,[],null,{name:r,daemon:i});o.id=139872634+t.threads.length;let l=Ge(qe("handle","_thread",{get:{done:a=>a.th.done,error:a=>a.th.err?.exc??null}}));return l.th=o,l}],wait:["f timeout=None",function*([s,r]){let i=r===null?void 0:e.now()+Ce(r)*1e3;return yield new Xe({ready:()=>J(t.callSync(s,[])),until:i,val:!1})}],get_ident:["",()=>1397e11+t.threads.indexOf(t.th)],current:["",()=>t.th.name??"MainThread"],alive:["",()=>t.threads.filter(s=>!s.done).length],interrupt_main:["",()=>null]})})};ht.weakref=()=>we("weakref",{...Ne({ref:["o cb=None",([t])=>ie("ref",0,0,()=>t)],proxy:["o",([t])=>t]}),WeakValueDictionary:k.dict,WeakKeyDictionary:k.dict,WeakSet:k.set});ht._ast=()=>we("_ast",Ne({literal:["s",([t],e)=>{let n;return n=e.host.parseExpr(t),ps(n.body,t)}]}));var ps=t=>{let e=()=>{let n={Name:"Name",Call:"Call",Bin:"BinOp",Attr:"Attribute",Sub:"Subscript",Cmp:"Compare",Bool:"BoolOp",IfExp:"IfExp",Lambda:"Lambda",ListComp:"ListComp",FStr:"JoinedStr",GenExp:"GeneratorExp",Un:"UnaryOp",DictComp:"DictComp",SetComp:"SetComp",Star:"Starred"}[t.k]??t.k;w("ValueError",`malformed node or string on line ${t.l}: <ast.${n} object at 0x7f1a2c40d0f0>`)};switch(t.k){case"Num":return t.fl!==void 0?Z(t.fl):t.v;case"Str":return t.v;case"Bytes":{let n=Uint8Array.from(t.v,s=>s.charCodeAt(0));return new V(n)}case"Const":return t.v===void 0?e():t.v;case"List":return se(t.v.map(ps));case"Tuple":return new G(t.v.map(ps));case"Set":return le.from(t.v.map(ps));case"Dict":{let n=new D;return t.keys.forEach((s,r)=>n.set(s?ps(s):e(),ps(t.v[r]))),n}case"Un":if("+-".includes(t.op)&&t.v.k==="Num"){let n=ps(t.v);return t.op==="-"?_r(0,n):n}return e();case"Call":return t.f.k==="Name"&&t.f.id==="set"&&!t.args.length?new le:e();default:return e()}};ht._tools=(t,e)=>we("_tools",Ne({closest:["w list",([n,s])=>ls(n,t.arr(s))],trail:["e list",([n,s])=>(n.tb=Rt({exc:{tb:null}},s.a.map(r=>r.a)).exc.tb,n)],write_err:["s",([n])=>(e.errOut(n),null)],strftime:["f ms",([n,s])=>vr(n,Number(s))],cols:["",()=>e.cols],tty:["",()=>e.tty],funcname:["n=1",([n])=>{let s=t.th.f;for(;s&&(!s.code||s.code.hide);)s=s.back;for(;n-- >1&&s;)s=s.back;return Y(s?.code.name??"<module>",s?.line??0,s?.code.file??"")}],isabc:["c",([n])=>(n.isabc=!0,n)],callers:["",()=>{let n=t.th.f;for(;n&&(!n.code||n.code.hide);)n=n.back;return n?.G??new D}]}));var yf=ht;var Ds=class extends Error{constructor(e,n){super(e),this.msg=e,this.pos=n}},Tt={I:2,L:4,M:8,S:16,U:32,X:64,A:256},$u=/[\p{L}\p{N}_\p{Mn}\p{Mc}]/u,wf=(t,e)=>t<128?t>=48&&t<=57||t>=65&&t<=90||t>=97&&t<=122||t===95:!e&&$u.test(String.fromCodePoint(t)),Iu=(t,e)=>t>=48&&t<=57||!e&&t>127&&new RegExp("\\p{Nd}","u").test(String.fromCodePoint(t)),xf=(t,e)=>t===32||t>=9&&t<=13||!e&&(t>=28&&t<=31||t===133||t===160||t>255&&/\s/.test(String.fromCodePoint(t))),Nr=t=>{if(t<128)return t>=65&&t<=90?t+32:t;let e=String.fromCodePoint(t).toLowerCase();return e.length===1||t>65535?e.codePointAt(0):t};function kf(t,e=0,n=!1){let s=[...t].map(Q=>Q.codePointAt(0)),r=s.length,i=0,o=new Map,l=0,a=new Set,f=e,c=Q=>String.fromCodePoint(Q),u=(Q,oe=i)=>{throw new Ds(Q,oe)},d=[],g=Q=>Q.charCodeAt(0),y=(Q,oe)=>{let M=0,pe=0;for(;pe<Q&&i<r&&/[0-9a-fA-F]/.test(c(s[i]));pe++,i++)M=M*16+parseInt(c(s[i]),16);return pe!==Q&&u(`incomplete escape \\${t.slice(oe+1,i)}`,oe),M},_={d:{t:"d"},D:{t:"d",neg:!0},w:{t:"w"},W:{t:"w",neg:!0},s:{t:"s"},S:{t:"s",neg:!0}},p={a:7,b:8,f:12,n:10,r:13,t:9,v:11,"\\":92},h=Q=>{let oe=i-1;i>=r&&u("bad escape (end of pattern)",oe);let M=c(s[i++]);if(_[M])return{k:"cls",..._[M]};if(M==="x")return{k:"c",c:y(2,oe)};if(M==="u"&&!n)return{k:"c",c:y(4,oe)};if(M==="U"&&!n)return{k:"c",c:y(8,oe)};if(Q){if(/[0-7]/.test(M)){let pe=M;for(;pe.length<3&&i<r&&/[0-7]/.test(c(s[i]));)pe+=c(s[i++]);return{k:"c",c:parseInt(pe,8)}}}else{if(M==="b")return{k:"wb"};if(M==="B")return{k:"nwb"};if(M==="A")return{k:"bos"};if(M==="Z")return{k:"eos"};if(M==="0"){let pe=0,Pe=0;for(;Pe<2&&i<r&&/[0-7]/.test(c(s[i]));)pe=pe*8+ +c(s[i++]),Pe++;return{k:"c",c:pe}}if(/[1-9]/.test(M)){let pe=M;if(i<r&&/[0-9]/.test(c(s[i]))){if(/[0-3]/.test(M)&&/[0-7]/.test(c(s[i]))&&i+1<r&&/[0-7]/.test(c(s[i+1]))){let $=parseInt(M+c(s[i])+c(s[i+1]),8);return i+=2,{k:"c",c:$}}pe+=c(s[i++])}let Pe=+pe;return Pe>l&&u(`invalid group reference ${Pe}`,oe+1),a.has(Pe)&&u("cannot refer to an open group",oe),{k:"ref",g:Pe}}}return p[M]!==void 0?{k:"c",c:p[M]}:(/[a-zA-Z0-9]/.test(M)&&u(`bad escape \\${M}`,oe),{k:"c",c:M.codePointAt(0)})},b=()=>{let Q=i-1,oe=!1,M=[];s[i]===g("^")&&(oe=!0,i++);let pe=i;for(;;){i>=r&&u("unterminated character set",Q);let Pe=s[i];if(Pe===g("]")&&i!==pe){i++;break}let $=i;i++;let P=Pe===92?h(!0):{k:"c",c:Pe};if(s[i]===g("-")&&i<r){if(i+1>=r&&u("unterminated character set",Q),s[i+1]===g("]")){M.push(P,{k:"c",c:45}),i+=2;break}i++;let L=s[i++],q=L===92?h(!0):{k:"c",c:L},U=()=>t.slice($,i);(P.k!=="c"||q.k!=="c")&&u(`bad character range ${U()}`,$),q.c<P.c&&u(`bad character range ${U()}`,$),M.push({k:"r",a:P.c,b:q.c});continue}M.push(P)}return{k:"set",neg:oe,it:M}},m=(Q,oe)=>{let M=i;for(;i<r&&s[i]!==g(Q);)i++;let pe=t.slice(M,i);return i>=r&&u(pe?`missing ${Q}, unterminated name`:"missing group name",M),pe||u("missing group name",M),i++,[pe,M]},x=(Q,oe)=>{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(Q)||u(`bad character in group name ${JSON.stringify(Q).replace(/^"|"$/g,"'")}`,oe)},v={i:Tt.I,L:Tt.L,m:Tt.M,s:Tt.S,u:Tt.U,x:Tt.X,a:Tt.A},S=Q=>{let oe=[C(Q)];for(;i<r&&s[i]===124;)i++,oe.push(C(Q));return oe.length===1?oe[0]:{k:"alt",v:oe}},C=Q=>{let oe=[];for(;!(i>=r);){let M=s[i];if(M===124||M===41)break;let pe=i;if(i++,f&Tt.X){if(xf(M,!0))continue;if(M===35){for(;i<r&&s[i]!==10;)i++;continue}}let Pe;if(M===92)Pe=h(!1);else if(M===46)Pe={k:"any",s:!!(f&Tt.S)};else if(M===91)Pe=b();else if(M===94)Pe={k:f&Tt.M?"bol":"bos"};else if(M===36)Pe={k:f&Tt.M?"eol":"end"};else if(M===42||M===43||M===63||M===123){let $,P;if(M===42)[$,P]=[0,1/0];else if(M===43)[$,P]=[1,1/0];else if(M===63)[$,P]=[0,1];else{let K=/^(\d*)(,?)(\d*)\}/.exec(String.fromCodePoint(...s.slice(i,i+24)));if(!K||!K[1]&&!K[2]||s[i]===125){oe.push(z(123));continue}i+=K[0].length,$=K[1]?+K[1]:0,P=K[2]?K[3]?+K[3]:1/0:$,P<$&&u("min repeat greater than max repeat",pe+1)}let L=oe.pop();(!L||L.k==="bos"||L.k==="bol")&&u("nothing to repeat",pe),L.k==="rep"&&u("multiple repeat",pe);let q=!1,U=!1;s[i]===63?(i++,q=!0):s[i]===43&&(i++,U=!0);let ne={k:"rep",lo:$,hi:P,lazy:q,p:L};oe.push(U?{k:"atom",p:ne}:ne);continue}else M===40?Pe=fe(pe,Q):Pe=z(M);Pe&&(["c","set","cls","ref"].includes(Pe.k)&&(Pe.i=!!(f&Tt.I),Pe.a=!!(f&Tt.A)||n),(Pe.k==="wb"||Pe.k==="nwb")&&(Pe.a=!!(f&Tt.A)||n),oe.push(Pe))}return{k:"seq",v:oe}},z=Q=>({k:"c",c:Q,i:!!(f&Tt.I),a:n}),fe=(Q,oe)=>{let M=!0,pe=null,Pe=f,$=P=>{let L=S(oe+1);return i>=r&&u("missing ), unterminated subpattern",Q),i++,f=Pe,P(L)};if(s[i]===63){i++,i>=r&&u("unexpected end of pattern",i);let P=c(s[i++]);if(P==="P"){let L=i<r?c(s[i++]):u("unexpected end of pattern",i);if(L==="<"){let[q,U]=m(">",Q);x(q,U),o.has(q)&&u(`redefinition of group name '${q}' as group ${l+1}; was group ${o.get(q)}`,U),pe=q}else if(L==="="){let[q,U]=m(")",Q);return x(q,U),o.has(q)||u(`unknown group name '${q}'`,U),a.has(o.get(q))&&u("cannot refer to an open group",U),{k:"ref",g:o.get(q)}}else u(`unknown extension ?P${L}`,i-3)}else if(P===":")M=!1;else if(P==="#"){for(;i<r&&s[i]!==41;)i++;return i>=r&&u("missing ), unterminated comment",Q),i++,null}else{if(P==="="||P==="!")return $(L=>({k:"look",p:L,neg:P==="!"}));if(P===">")return $(L=>({k:"atom",p:L}));if(P==="<"){let L=i<r?c(s[i++]):u("unexpected end of pattern",i);return L!=="="&&L!=="!"&&u(`unknown extension ?<${L}`,i-3),$(q=>{let[U,ne]=me(q);return U!==ne&&u("look-behind requires fixed-width pattern",null),{k:"look",p:q,neg:L==="!",back:U}})}else if(P==="("){let[L,q]=m(")",Q),U=/^\d+$/.test(L)?+L:o.get(L)??u(`unknown group name '${L}'`,q),ne=f,K=C(oe+1),je={k:"seq",v:[]};return s[i]===124&&(i++,je=C(oe+1)),i>=r&&u("missing ), unterminated subpattern",Q),i++,f=ne,{k:"cond",g:U,yes:K,no:je}}else if(v[P]||P==="-"){let L=0,q=0,U=P==="-",ne=P;for(U||(L|=v[P]);i>=r&&u("missing -, : or )",i),ne=c(s[i++]),!(ne===")"||ne===":");){if(ne==="-"){U&&u("missing :",i-1),U=!0;continue}v[ne]||u(/[a-zA-Z]/.test(ne)?"unknown flag":`missing ${U?":":"-, : or )"}`,i-1),U?q|=v[ne]:L|=v[ne]}if(ne===")")return Q!==0&&u("global flags not at the start of the expression",Q),f|=L,Ke|=L,null;f=(f|L)&~q,M=!1}else u(`unknown extension ?${P}`,i-2)}}if(M){let P=++l;return pe&&o.set(pe,P),a.add(P),$(L=>(a.delete(P),{k:"grp",g:P,p:L}))}return $(P=>P)},me=Q=>{switch(Q.k){case"c":case"set":case"cls":case"any":return[1,1];case"seq":return Q.v.map(me).reduce((oe,M)=>[oe[0]+M[0],oe[1]+M[1]],[0,0]);case"alt":{let oe=Q.v.map(me);return[Math.min(...oe.map(M=>M[0])),Math.max(...oe.map(M=>M[1]))]}case"grp":case"atom":{let oe=me(Q.p);return Q.k==="grp"&&(d[Q.g]=oe),oe}case"rep":{let oe=me(Q.p);return[oe[0]*Q.lo,oe[1]===0?0:oe[1]*Q.hi]}case"ref":return d[Q.g]??[0,1/0];case"cond":{let oe=me(Q.yes),M=me(Q.no);return[Math.min(oe[0],M[0]),Math.max(oe[1],M[1])]}default:return[0,0]}},Ke=0,Ee=S(0);return i<r&&u("unbalanced parenthesis",i),{root:Ee,groups:l,names:o,flags:e|Ke|(n||(e|Ke)&Tt.A?0:Tt.U)}}var ji=t=>{if(t.k==="c"){let n=t.i?Nr(t.c):t.c;return t.i?s=>Nr(s)===n:s=>s===n}if(t.k==="any")return t.s?()=>!0:n=>n!==10;let e=(n,s)=>{let r=n.t==="d"?Iu:n.t==="w"?wf:xf;return n.neg?i=>!r(i,s):i=>r(i,s)};if(t.k==="cls")return e(t,t.a);if(t.k==="set"){let n=t.it.map(o=>o.k==="c"?l=>l===o.c:o.k==="r"?l=>l>=o.a&&l<=o.b:e(o,t.a)),s=o=>{for(let l of n)if(l(o))return!0;return!1},r=t.i?o=>s(o)||s(Nr(o))||s(String.fromCodePoint(o).toUpperCase().codePointAt(0)):s,i=new Uint8Array(128);for(let o=0;o<128;o++)i[o]=+(r(o)!==t.neg);return o=>o<128?i[o]===1:r(o)!==t.neg}return null};function vf(t){let e=[],n=(...a)=>{if(e.push(a),e.length>3e5)throw new Ds("this pattern is too big for the simulation",0);return e.length-1},s=a=>{let f=ji(a);if(f){n("1",f);return}switch(a.k){case"seq":a.v.forEach(s);return;case"grp":n("save",a.g*2),s(a.p),n("save",a.g*2+1);return;case"alt":{let c=[];a.v.forEach((u,d)=>{if(d<a.v.length-1){let g=n("split",0,0);e[g][1]=e.length,s(u),c.push(n("jmp",0)),e[g][2]=e.length}else s(u)});for(let u of c)e[u][1]=e.length;return}case"rep":{let c=ji(a.p)??(a.p.k==="seq"&&a.p.v.length===1?ji(a.p.v[0]):null);if(c){n(a.lazy?"lazy":"star",c,a.lo,a.hi);return}for(let d=0;d<a.lo;d++)s(a.p);if(a.hi===1/0){let d=r++,g=n("split",0,0),y=n("mark",d);s(a.p),n("moved",d),n("jmp",g),e[g][a.lazy?2:1]=y,e[g][a.lazy?1:2]=e.length;return}let u=[];for(let d=a.lo;d<a.hi;d++){let g=n("split",0,0);u.push(g),e[g][a.lazy?2:1]=e.length,s(a.p)}for(let d of u)e[d][a.lazy?1:2]=e.length;return}case"look":{let c=n("look",a.neg,a.back??null,0);s(a.p),n("ok"),e[c][3]=e.length;return}case"atom":{let c=n("atom",0);s(a.p),n("ok"),e[c][1]=e.length;return}case"ref":n("ref",a.g,a.i);return;case"cond":{let c=n("cond",a.g,0);s(a.yes);let u=n("jmp",0);e[c][2]=e.length,s(a.no),e[u][1]=e.length;return}case"wb":case"nwb":n(a.k,a.a);return;default:n(a.k)}},r=0;s(t.root),n("ok");let i=a=>a.k==="seq"?a.v.length?i(a.v[0]):null:a.k==="grp"?i(a.p):a.k==="rep"?a.lo>0?i(a.p):null:a.k==="alt"?(()=>{let f=a.v.map(i);return f.every(Boolean)?c=>f.some(u=>u(c)):null})():ji(a),o=t.groups*2+2;return{code:e.map(a=>({o:a[0],a:a[1],b:a[2],c:a[3]})),slots:o,marks:r,first:i(t.root),bos:e[0]?.[0]==="bos"}}var Tr={n:0},ju={1:1,save:2,split:3,jmp:4,star:5,lazy:6,mark:7,moved:8,ok:9,bos:10,eos:11,end:12,bol:13,eol:14,wb:15,nwb:16,ref:17,look:18,atom:19,cond:20};function Ef(t){for(let e of t.code)e.k=ju[e.o];return t}function Pi(t,e,n,s,r,i,o,l){let a=t.code,f=i??new Int32Array(t.slots+t.marks).fill(-1),c=[],u=r,d=n,g=s,y=(_,p)=>_>=0&&_<g&&wf(e[_],p);for(;;){++Tr.n>2e4&&(Tr.n=0,o?.());let _=!1,p=a[u];switch(p.k){case 1:d<g&&p.a(e[d])?(d++,u++):_=!0;break;case 2:c.push(f[p.a],p.a,0),f[p.a]=d,u++;break;case 3:c.push(d,p.b,1),u=p.a;break;case 4:u=p.a;break;case 5:{let h=d,b=p.c===1/0?g:Math.min(g,d+p.c),m=p.a;for(;h<b&&m(e[h]);)h++;Tr.n+=h-d;let x=d+p.b;if(h<x){_=!0;break}h>x&&c.push(h-1,x,u+1,2),d=h,u++;break}case 6:{let h=d,b=d+p.b;for(;h<b&&h<g&&p.a(e[h]);)h++;if(h<b){_=!0;break}h<g&&h-d<p.c&&c.push(h,d+p.c,u,3),d=h,u++;break}case 7:{let h=t.slots+p.a;c.push(f[h],h,0),f[h]=d,u++;break}case 8:f[t.slots+p.a]===d?_=!0:u++;break;case 9:if(t.must===d&&u===a.length-1){_=!0;break}return{cap:f,end:d};case 10:d===l?u++:_=!0;break;case 11:d===g?u++:_=!0;break;case 12:d===g||d===g-1&&e[d]===10?u++:_=!0;break;case 13:d===l||e[d-1]===10?u++:_=!0;break;case 14:d===g||e[d]===10?u++:_=!0;break;case 15:y(d-1,p.a)!==y(d,p.a)?u++:_=!0;break;case 16:y(d-1,p.a)===y(d,p.a)&&g>0?u++:_=!0;break;case 17:{let h=f[p.a*2],b=f[p.a*2+1];if(h<0||b<0){_=!0;break}let m=0;for(;h+m<b&&d+m<g&&(e[h+m]===e[d+m]||p.b&&Nr(e[h+m])===Nr(e[d+m]));)m++;h+m===b?(d+=m,u++):_=!0;break}case 18:{let h=p.b===null?d:d-p.b,b=h<0?null:Pi(t,e,h,p.b===null?g:d,u+1,p.a?f.slice():f,o,l);!!(b&&(p.b===null||b.end===d))!==p.a?u=p.c:_=!0;break}case 19:{let h=Pi(t,e,d,g,u+1,f,o,l);h?(d=h.end,u=p.a):_=!0;break}case 20:f[p.a*2+1]>=0?u++:u=p.b;break;default:throw new Error("regex "+p.o)}if(c.length>6e6){let h=new Error("stack");throw h.deep=!0,h}if(_)for(;;){if(!c.length)return null;let h=c.pop(),b=c.pop();if(h===0){f[b]=c.pop();continue}if(h===1){u=b,d=c.pop();break}let m=c.pop(),x=c.pop();if(h===2){d=x,u=b,x>m&&c.push(x-1,m,b,2);break}let v=a[b];if(x<g&&v.a(e[x])){d=x+1,d<m&&c.push(d,m,b,3),u=b+1;break}}}}function Nf(t,e,n,s,r,i){let o=t.first,l=0;for(let a=n;a<=s;a++){if(r==="search"){if(o){for(;a<s&&!o(e[a]);)a++;if(a>=s)return null}if(t.bos&&a>0)return null}let f=r==="full"?Pu(t,e,a,s,i):Pi(t,e,a,s,0,null,i,l);if(f)return f.cap[0]=a,f.cap[1]=f.end,f.cap;if(r!=="search")return null}return null}function Pu(t,e,n,s,r){if(!t.full){let i=t.code.slice(0,-1).map(o=>({...o}));i.push({o:"eos",k:11},{o:"ok",k:9}),t.full={...t,code:i}}return t.full.must=t.must,Pi(t.full,e,n,s,0,null,r,0)}var Tf=(t,e)=>{let n=Lt("error","re");n.gs={msg:$=>$.re?.msg??null,pos:$=>$.re?.pos??null,pattern:$=>$.re?.pat??null,lineno:()=>1,colno:$=>($.re?.pos??0)+1};let s=$=>{let P=j($);if(typeof P=="string")return P;if(P instanceof V||P instanceof he)return He(P.b)},r=$=>$ instanceof V||$ instanceof he,i=($,P)=>$?new V(ot(P)):P,o=0,l=()=>{let $=performance.now();if(o||(o=$),e.job?.aborted)throw o=0,new B(ke("KeyboardInterrupt"));$-o>4e3&&(o=0,w("TimeoutError","this pattern tried too many ways, so the simulation stopped it. This is called catastrophic backtracking"))},a=new Map,f=["ASCII","IGNORECASE","LOCALE","MULTILINE","DOTALL","UNICODE","VERBOSE"],c={ASCII:256,IGNORECASE:2,LOCALE:4,MULTILINE:8,DOTALL:16,UNICODE:32,VERBOSE:64},u=qe("RegexFlag","re",{make:["v",([$])=>d(Number(j($)))]});u.bases=[k.int],u.mro=[u,k.int,k.object];let d=$=>{let P=Ge(u,{v:$});return P.rep=()=>f.filter(L=>$&c[L]).map(L=>`re.${L}`).join("|")||"re.NOFLAG",P};{let $=ie("__or__",2,2,([L,q])=>d(j(L)|j(q)),{owner:u}),P=ie("__and__",2,2,([L,q])=>d(j(L)&j(q)),{owner:u});u.native=!1,u.d.set("__or__",$),u.d.set("__ror__",$),u.d.set("__and__",P),u.d.set("__rand__",P),u.native2=!0}let g=($,P=0)=>{if($?.cls===me)return P&&w("ValueError","cannot process flags argument with a compiled pattern"),$;P=Number(j(P));let L=s($);L===void 0&&w("TypeError","first argument must be string or compiled pattern");let q=r($),U=`${q}${P}:${L}`,ne=a.get(U);if(ne)return ne;let K,je;try{K=kf(L,P,q),je=Ef(vf(K))}catch(Je){if(!(Je instanceof Ds))throw Je;let ct=ke(n,Je.pos===null?Je.msg:`${Je.msg} at position ${Je.pos}`);throw ct.re={msg:Je.msg,pos:Je.pos,pat:$},new B(ct)}let Re=Ge(me,{src:$,s:L,b:q,t:K,B:je,fl:K.flags});return Re.rep=()=>{let Je=f.filter(Mt=>P&c[Mt]||K.flags&c[Mt]&&Mt!=="UNICODE").map(Mt=>`re.${Mt}`).join("|"),ct=W($);return`re.compile(${ct.length>200?ct.slice(0,200):ct}${Je?", "+Je:""})`},a.size>500&&a.clear(),a.set(U,Re),Re},y=($,P)=>{let L=s(P);if(L===void 0&&w("TypeError",`expected string or bytes-like object, got '${R(P)}'`),r(P)!==$.b&&w("TypeError",$.b?"cannot use a bytes pattern on a string-like object":"cannot use a string pattern on a bytes-like object"),_&&_.s===L)return _;let q,U=/[\ud800-\udfff]/.test(L);if(U)q=Uint32Array.from([...L],ne=>ne.codePointAt(0));else{q=new Uint16Array(L.length);for(let ne=0;ne<L.length;ne++)q[ne]=L.charCodeAt(ne)}return _={s:L,a:q,sur:U,C:U?[...L]:null},_},_=null,p=($,P,L)=>$.sur?$.C.slice(P,L).join(""):$.s.slice(P,L),h=($,P,L,q,U)=>{o=0;try{return Nf($.B,P.a,L,Math.min(q,P.a.length),U,l)}catch(ne){throw ne.deep&&w("RecursionError","this pattern needs too much memory for the simulation"),ne}},b=($,P,L,q,U,ne)=>{let K=Ge(Ke,{P:$,S:P,x:L,cap:q,pos:U,endp:ne});return K.rep=()=>{let je=C(K,0),Re=W(je);return`<re.Match object; span=(${q[0]}, ${q[1]}), match=${Re.length>50?Re.slice(0,50):Re}>`},K},m=($,P,L)=>P===null?L:Math.max(0,Math.min($.a.length,Number(P))),x=$=>["string pos=0 endpos=None",([P,L,q,U])=>{let ne=y(P,L),K=m(ne,U,ne.a.length),je=m(ne,q,0),Re=je>K?null:h(P,ne,je,K,$);return Re?b(P,ne,L,Re,je,K):null}],v=function*($,P,L,q){let U=L,ne=-1;for(;U<=q;){let K;$.B.must=ne;try{K=h($,P,U,q,"search")}finally{$.B.must=-1}if(!K)return;yield K,U=K[1],ne=K[1]===K[0]?K[1]:-1}},S=($,P)=>{let L=j(P);return typeof L=="string"?L=$.P.t.names.get(L):de(L)?L=Number(L):L=void 0,(L===void 0||L<0||L>$.P.t.groups)&&w("IndexError","no such group"),L},C=($,P,L=null)=>$.cap[P*2]<0||$.cap[P*2+1]<0?L:i($.P.b,p($.S,$.cap[P*2],$.cap[P*2+1])),z=($,P)=>{if(!P.includes("\\"))return[P];let L=[],q="",U=(K,je)=>{let Re=ke(n,`${K} at position ${je}`);throw Re.re={msg:K,pos:je,pat:P},new B(Re)},ne=(K,je)=>{K>$.t.groups&&U(`invalid group reference ${K}`,je),q&&L.push(q),q="",L.push(K)};for(let K=0;K<P.length;K++){if(P[K]!=="\\"){q+=P[K];continue}let je=P[++K];if(je===void 0&&U("bad escape (end of pattern)",K-1),je==="g"){let Re=/^<([^>]*)>/.exec(P.slice(K+1));Re||U(P[K+1]==="<"?"missing >, unterminated name":"missing <",K+1);let Je=Re[1];if(Je||U("missing group name",K+2),/^\d+$/.test(Je))ne(+Je,K+2);else{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(Je)||U(`bad character in group name ${W(Je)}`,K+2);let ct=$.t.names.get(Je);ct===void 0&&w("IndexError",`unknown group name ${W(Je)}`),ne(ct,K+2)}K+=Re[0].length}else if(je==="0"){let Re=/^0[0-7]{0,2}/.exec(P.slice(K));q+=String.fromCharCode(parseInt(Re[0],8)),K+=Re[0].length-1}else if(/[1-9]/.test(je)){let Re=/^\d{1,2}/.exec(P.slice(K));ne(+Re[0],K),K+=Re[0].length-1}else"abfnrtv\\".includes(je)?q+={a:"\x07",b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v","\\":"\\"}[je]:/[A-Za-z]/.test(je)?U(`bad escape \\${je}`,K-1):q+="\\"+je}return q&&L.push(q),L},fe=function*([$,P,L,q]){let U=y($,L),ne=P instanceof $e||P instanceof Ae||P instanceof Ie||P instanceof _e&&s(P)===void 0,K=null;if(!ne){let ct=s(P);ct===void 0&&w("TypeError",`decoding to str: need a bytes-like object, ${R(P)} found`),r(P)!==$.b&&w("TypeError","sequence item 1: expected "+($.b?"a bytes-like object, str found":"str instance, bytes found")),K=z($,ct)}let je="",Re=0,Je=0;q=Number(q);for(let ct of v($,U,0,U.a.length)){if(q&&Je>=q)break;let Mt=b($,U,L,ct,0,U.a.length);if(je+=p(U,Re,ct[0]),ne){let Te=yield*t.callG(P,[Mt]),fn=s(Te);fn===void 0&&w("TypeError",`sequence item ${Je?1:0}: expected str instance, ${R(Te)} found`),je+=fn}else for(let Te of K)je+=typeof Te=="number"?s(C(Mt,Te,"")):Te;Re=ct[1],Je++}return[i($.b,je+p(U,Re,U.a.length)),Je]},me=qe("Pattern","re",{m:{search:x("search"),match:x("match"),fullmatch:x("full"),findall:["string pos=0 endpos=None",([$,P,L,q])=>{let U=y($,P),ne=[],K=$.t.groups;for(let je of v($,U,m(U,L,0),m(U,q,U.a.length))){let Re={P:$,S:U,cap:je},Je=$.b?i(!0,""):"";ne.push(K===0?C(Re,0):K===1?C(Re,1,Je):new G(Array.from({length:K},(ct,Mt)=>C(Re,Mt+1,Je))))}return se(ne)}],finditer:["string pos=0 endpos=None",([$,P,L,q])=>{let U=y($,P),ne=v($,U,m(U,L,0),m(U,q,U.a.length));return new Se(()=>{let K=ne.next();return K.done?F:b($,U,P,K.value,0,U.a.length)},"callable_iterator")}],sub:["repl string count=0",function*($){return(yield*fe($))[0]}],subn:["repl string count=0",function*($){return Y(...yield*fe($))}],split:["string maxsplit=0",([$,P,L])=>{let q=y($,P),U=[],ne=0,K=0;for(let je of v($,q,0,q.a.length)){if(L&&K>=L)break;U.push(i($.b,p(q,ne,je[0])));for(let Re=1;Re<=$.t.groups;Re++)U.push(C({P:$,S:q,cap:je},Re));ne=je[1],K++}return U.push(i($.b,p(q,ne,q.a.length))),se(U)}]},get:{pattern:$=>$.src,flags:$=>$.fl,groups:$=>$.t.groups,groupindex:$=>{let P=new D;for(let[L,q]of $.t.names)P.set(L,q);return P}}}),Ke=qe("Match","re",{m:{group:["*g",([$,P])=>P.length?P.length===1?C($,S($,P[0])):new G(P.map(L=>C($,S($,L)))):C($,0)],groups:["default=None",([$,P])=>new G(Array.from({length:$.P.t.groups},(L,q)=>C($,q+1,P)))],groupdict:["default=None",([$,P])=>{let L=new D;for(let[q,U]of $.P.t.names)L.set(q,C($,U,P));return L}],start:["group=0",([$,P])=>$.cap[S($,P)*2]],end:["group=0",([$,P])=>$.cap[S($,P)*2+1]],span:["group=0",([$,P])=>{let L=S($,P);return Y($.cap[L*2],$.cap[L*2+1])}],expand:["template",([$,P])=>z($.P,s(P)).map(L=>typeof L=="number"?s(C($,L,"")):L).join("")],__getitem__:["g",([$,P])=>C($,S($,P))]},get:{string:$=>$.x,re:$=>$.P,pos:$=>$.pos,endpos:$=>$.endp,lastindex:$=>{let P=null,L=-1;for(let q=1;q<=$.P.t.groups;q++)$.cap[q*2+1]>=0&&$.cap[q*2+1]>L&&(L=$.cap[q*2+1],P=q);return P},lastgroup:$=>{let P=null,L=-1;for(let[q,U]of $.P.t.names)$.cap[U*2+1]>L&&(L=$.cap[U*2+1],P=q);return P}}});Object.defineProperty(Ke,"getitem",{value:null});let Ee=b,Q=me.d,oe=$=>Q.get($).f,M=($,P,L)=>[P,function*(q,U){let ne=q[L],K=g(q[0],ne),je=Q.get($).f([K,...q.slice(1,L)],null,U);return je&&typeof je.next=="function"&&je[Symbol.iterator]?yield*je:je}],pe="pattern string flags=0",Pe=we("re",{error:n,Pattern:me,Match:Ke,RegexFlag:u,...Ne({compile:["pattern flags=0",([$,P])=>g($,P)],search:M("search",pe,2),match:M("match",pe,2),fullmatch:M("fullmatch",pe,2),findall:M("findall",pe,2),finditer:M("finditer",pe,2),sub:M("sub","pattern repl string count=0 flags=0",4),subn:M("subn","pattern repl string count=0 flags=0",4),split:M("split","pattern string maxsplit=0 flags=0",3),escape:["pattern",([$])=>{let P=s($).replace(/[\t\n\v\f\r #$&()*+\-.?[\\\]^{|}~]/g,"\\$&");return i(r($),P)}],purge:["",()=>(a.clear(),null)]})});for(let[$,P]of Object.entries(c))Pe.d.set($,d(P));for(let[$,P]of[["A","ASCII"],["I","IGNORECASE"],["M","MULTILINE"],["S","DOTALL"],["X","VERBOSE"],["U","UNICODE"],["L","LOCALE"]])Pe.d.set($,d(c[P]));return Pe.d.set("NOFLAG",d(0)),Pe.d.set("PatternError",n),Object.assign(me,{generic:!0}),Pe};var Mi={};zc(Mi,{ALG:()=>Dt,blake2:()=>$r,crc32:()=>jr,hmac:()=>Yn,md5:()=>$f,pbkdf2:()=>ia,sha1:()=>If,sha224:()=>Of,sha256:()=>Af,sha384:()=>Rf,sha3_224:()=>Mf,sha3_256:()=>Ff,sha3_384:()=>qf,sha3_512:()=>Df,sha512:()=>Lf,shake_128:()=>zf,shake_256:()=>Uf});var Ai=(t,e)=>t<<e|t>>>32-e,Pn=(t,e)=>t>>>e|t<<32-e,Li=(t,e,n,s=8)=>{let r=t.length,i=Math.ceil((r+1+s)/e)*e,o=new Uint8Array(i);o.set(t),o[r]=128;let l=new DataView(o.buffer),a=Math.floor(r/536870912),f=r<<3>>>0;return n?(l.setUint32(i-8,f,!0),l.setUint32(i-4,a,!0)):(l.setUint32(i-4,f),l.setUint32(i-8,a)),[l,i]},Ri=(t,e,n=t.length*4)=>{let s=new Uint8Array(t.length*4),r=new DataView(s.buffer);return t.forEach((i,o)=>r.setUint32(o*4,i>>>0,e)),s.slice(0,n)},Sr=[];for(let t=2;Sr.length<80;t++)Sr.every(e=>t%e)&&Sr.push(t);var Au=t=>{let e=0n,n=1n<<70n;for(;e<n;){let s=e+n+1n>>1n;s*s*s<=t?e=s:n=s-1n}return e},Ou=t=>{let e=0n,n=1n<<70n;for(;e<n;){let s=e+n+1n>>1n;s*s<=t?e=s:n=s-1n}return e},wn=(1n<<64n)-1n,Sf=Sr.map(t=>Au(BigInt(t)<<192n)&wn),Ir=Sr.slice(0,16).map(t=>Ou(BigInt(t)<<128n)&wn),Cu=Int32Array.from(Sf.slice(0,64),t=>Number(t>>32n)|0),Lu=Int32Array.from({length:64},(t,e)=>Math.floor(Math.abs(Math.sin(e+1))*4294967296)|0),Ru=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];function $f(t){let[e,n,s,r]=[1732584193,-271733879,-1732584194,271733878],[i,o]=Li(t,64,!0),l=new Int32Array(16);for(let a=0;a<o;a+=64){for(let g=0;g<16;g++)l[g]=i.getInt32(a+g*4,!0);let f=e,c=s,u=r,d=n;for(let g=0;g<64;g++){let y,_;g<16?(y=d&c|~d&u,_=g):g<32?(y=u&d|~u&c,_=5*g+1&15):g<48?(y=d^c^u,_=3*g+5&15):(y=c^(d|~u),_=7*g&15);let p=u;u=c,c=d,d=d+Ai(f+y+Lu[g]+l[_]|0,Ru[(g>>4)*4+(g&3)])|0,f=p}e=e+f|0,n=n+d|0,s=s+c|0,r=r+u|0}return Ri([e,n,s,r],!0)}function If(t){let e=[1732584193,4023233417,2562383102,271733878,3285377520].map(i=>i|0),[n,s]=Li(t,64),r=new Int32Array(80);for(let i=0;i<s;i+=64){for(let u=0;u<80;u++)r[u]=u<16?n.getInt32(i+u*4):Ai(r[u-3]^r[u-8]^r[u-14]^r[u-16],1);let[o,l,a,f,c]=e;for(let u=0;u<80;u++){let[d,g]=u<20?[l&a|~l&f,1518500249]:u<40?[l^a^f,1859775393]:u<60?[l&a|l&f|a&f,2400959708]:[l^a^f,3395469782],y=Ai(o,5)+d+c+g+r[u]|0;c=f,f=a,a=Ai(l,30),l=o,o=y}e=[e[0]+o,e[1]+l,e[2]+a,e[3]+f,e[4]+c].map(u=>u|0)}return Ri(e)}var Mu=new Int32Array(64),Oi=(t,e,n)=>{let s=Mu;for(let d=0;d<16;d++)s[d]=e.getInt32(n+d*4);for(let d=16;d<64;d++){let g=s[d-15],y=s[d-2];s[d]=s[d-16]+(Pn(g,7)^Pn(g,18)^g>>>3)+s[d-7]+(Pn(y,17)^Pn(y,19)^y>>>10)|0}let r=t[0],i=t[1],o=t[2],l=t[3],a=t[4],f=t[5],c=t[6],u=t[7];for(let d=0;d<64;d++){let g=u+(Pn(a,6)^Pn(a,11)^Pn(a,25))+(a&f^~a&c)+Cu[d]+s[d]|0,y=(Pn(r,2)^Pn(r,13)^Pn(r,22))+(r&i^r&o^i&o)|0;u=c,c=f,f=a,a=l+g|0,l=o,o=i,i=r,r=g+y|0}t[0]+=r,t[1]+=i,t[2]+=o,t[3]+=l,t[4]+=a,t[5]+=f,t[6]+=c,t[7]+=u},jf=Int32Array.from(Ir.slice(0,8),t=>Number(t>>32n)|0),Fu=Int32Array.from(Ir.slice(8,16),t=>Number(t&0xffffffffn)|0),Pf=(t,e)=>n=>{let s=Int32Array.from(t),[r,i]=Li(n,64);for(let o=0;o<i;o+=64)Oi(s,r,o);return Ri([...s],!1,e)},Af=Pf(jf,32),Of=Pf(Fu,28),rn=(t,e)=>(t>>e|t<<64n-e)&wn,Cf=(t,e)=>n=>{let s=[...t],[r,i]=Li(n,128,!1,16),o=new Array(80);for(let f=0;f<i;f+=128){for(let b=0;b<16;b++)o[b]=r.getBigUint64(f+b*8);for(let b=16;b<80;b++){let m=o[b-15],x=o[b-2];o[b]=o[b-16]+(rn(m,1n)^rn(m,8n)^m>>7n)+o[b-7]+(rn(x,19n)^rn(x,61n)^x>>6n)&wn}let[c,u,d,g,y,_,p,h]=s;for(let b=0;b<80;b++){let m=h+(rn(y,14n)^rn(y,18n)^rn(y,41n))+(y&_^~y&wn&p)+Sf[b]+o[b]&wn,x=(rn(c,28n)^rn(c,34n)^rn(c,39n))+(c&u^c&d^u&d)&wn;h=p,p=_,_=y,y=g+m&wn,g=d,d=u,u=c,c=m+x&wn}[c,u,d,g,y,_,p,h].forEach((b,m)=>{s[m]=s[m]+b&wn})}let l=new Uint8Array(64),a=new DataView(l.buffer);return s.forEach((f,c)=>a.setBigUint64(c*8,f)),l.slice(0,e)},Lf=Cf(Ir.slice(0,8),64),Rf=Cf(Ir.slice(8,16),48),qu=(()=>{let t=[],e=1;for(let n=0;n<24;n++){let s=0n;for(let r=0;r<7;r++)e&1&&(s|=1n<<BigInt((1<<r)-1)),e=e&128?(e<<1^369)&255:e<<1;t.push(s)}return t})(),zs=(t,e,n)=>(s,r=e)=>{let i=new Array(25).fill(0n),o=Math.ceil((s.length+1)/t)*t,l=new Uint8Array(o);l.set(s),l[s.length]^=n,l[o-1]^=128;let a=new DataView(l.buffer),f=()=>{for(let d=0;d<24;d++){let g=[0,1,2,3,4].map(h=>i[h]^i[h+5]^i[h+10]^i[h+15]^i[h+20]);for(let h=0;h<5;h++){let b=g[(h+4)%5]^rn(g[(h+1)%5],63n);for(let m=0;m<25;m+=5)i[h+m]^=b}let y=1,_=0,p=i[1];for(let h=0;h<24;h++){let b=(2*y+3*_)%5;y=_,_=b;let m=y+5*_,x=i[m],v=BigInt((h+1)*(h+2)/2%64);i[m]=v?rn(p,64n-v):p,p=x}for(let h=0;h<25;h+=5){let b=i.slice(h,h+5);for(let m=0;m<5;m++)i[h+m]=b[m]^~b[(m+1)%5]&wn&b[(m+2)%5]}i[0]^=qu[d]}};for(let d=0;d<o;d+=t){for(let g=0;g<t/8;g++)i[g]^=a.getBigUint64(d+g*8,!0);f()}let c=new Uint8Array(Math.ceil(r/t)*t),u=new DataView(c.buffer);for(let d=0;d<r;d+=t){d&&f();for(let g=0;g<t/8;g++)u.setBigUint64(d+g*8,i[g],!0)}return c.slice(0,r)},Mf=zs(144,28,6),Ff=zs(136,32,6),qf=zs(104,48,6),Df=zs(72,64,6),zf=zs(168,16,31),Uf=zs(136,32,31),Du=["0123456789abcdef","ea489fd61c02b753","b8c052fdae367194","7931dcbe265a40f8","905724afe1bc683d","2c6a0b834d75fe19","c51fed4a0763928b","db7ec13950f4862a","6fe9b308c2d714a5","a2847615fb9e3cd0"].map(t=>[...t].map(e=>parseInt(e,16)));function $r(t,e,n,s=new Uint8Array(0)){let r=t?64n:32n,i=(1n<<r)-1n,o=t?128:64,l=t?[32n,24n,16n,63n]:[16n,12n,8n,7n],a=t?12:10,f=(_,p)=>(_>>p|_<<r-p)&i,c=Ir.slice(0,8).map(_=>t?_:_>>32n),u=[...c];if(u[0]^=0x01010000n^BigInt(s.length)<<8n^BigInt(n),s.length){let _=new Uint8Array(o+e.length);_.set(s),_.set(e,o),e=_}let d=Math.max(1,Math.ceil(e.length/o));for(let _=0;_<d;_++){let p=new Uint8Array(o);p.set(e.slice(_*o,_*o+o));let h=new DataView(p.buffer),b=Array.from({length:16},(C,z)=>t?h.getBigUint64(z*8,!0):BigInt(h.getUint32(z*4,!0))),m=_===d-1,x=BigInt(m?e.length:(_+1)*o),v=[...u,...c];v[12]^=x&i,v[13]^=x>>r,m&&(v[14]^=i);let S=(C,z,fe,me,Ke,Ee)=>{v[C]=v[C]+v[z]+Ke&i,v[me]=f(v[me]^v[C],l[0]),v[fe]=v[fe]+v[me]&i,v[z]=f(v[z]^v[fe],l[1]),v[C]=v[C]+v[z]+Ee&i,v[me]=f(v[me]^v[C],l[2]),v[fe]=v[fe]+v[me]&i,v[z]=f(v[z]^v[fe],l[3])};for(let C=0;C<a;C++){let z=Du[C%10];[[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[1,6,11,12],[2,7,8,13],[3,4,9,14]].forEach((fe,me)=>S(...fe,b[z[2*me]],b[z[2*me+1]]))}for(let C=0;C<8;C++)u[C]^=v[C]^v[C+8]}let g=new Uint8Array(t?64:32),y=new DataView(g.buffer);return u.forEach((_,p)=>t?y.setBigUint64(p*8,_,!0):y.setUint32(p*4,Number(_),!0)),g.slice(0,n)}var Dt={md5:[$f,16,64],sha1:[If,20,64],sha224:[Of,28,64],sha256:[Af,32,64],sha384:[Rf,48,128],sha512:[Lf,64,128],sha3_224:[Mf,28,144],sha3_256:[Ff,32,136],sha3_384:[qf,48,104],sha3_512:[Df,64,72],blake2b:[t=>$r(!0,t,64),64,128],blake2s:[t=>$r(!1,t,32),32,64],shake_128:[zf,0,168],shake_256:[Uf,0,136]},Ci=(t,e)=>{let n=new Uint8Array(t.length+e.length);return n.set(t),n.set(e,t.length),n};function Yn(t,e,n){let[s,,r]=Dt[t];e.length>r&&(e=s(e));let i=new Uint8Array(r);return i.set(e),s(Ci(i.map(o=>o^92),s(Ci(i.map(o=>o^54),n))))}function*ia(t,e,n,s,r){let[i,o,l]=Dt[t],a=new Uint8Array(Math.ceil(r/o)*o);e.length>l&&(e=i(e));let f=0;if(t==="sha256"){let c=_=>{let p=Int32Array.from(jf),h=new Uint8Array(64);return h.set(e),Oi(p,new DataView(h.map(b=>b^_).buffer),0),p},u=c(54),d=c(92),g=new DataView(new ArrayBuffer(64)),y=_=>{for(let p=0;p<8;p++)g.setInt32(p*4,_[p]);g.setUint32(32,2147483648);for(let p=9;p<15;p++)g.setUint32(p*4,0);g.setUint32(60,768)};for(let _=1;_*o<=a.length;_++){let p=new Uint8Array(4);new DataView(p.buffer).setUint32(0,_);let h=Yn(t,e,Ci(n,p)),b=Int32Array.from({length:8},(x,v)=>new DataView(h.buffer,h.byteOffset).getInt32(v*4)),m=Int32Array.from(b);for(let x=1;x<s;x++){y(b);let v=Int32Array.from(u);Oi(v,g,0),y(v),v=Int32Array.from(d),Oi(v,g,0),b=v;for(let S=0;S<8;S++)m[S]^=b[S];(++f&8191)===0&&(yield)}a.set(Ri([...m]),(_-1)*o)}return a.slice(0,r)}for(let c=1;c*o<=a.length;c++){let u=new Uint8Array(4);new DataView(u.buffer).setUint32(0,c);let d=Yn(t,e,Ci(n,u)),g=d.slice();for(let y=1;y<s;y++){d=Yn(t,e,d);for(let _=0;_<o;_++)g[_]^=d[_];(++f&255)===0&&(yield)}a.set(g,(c-1)*o)}return a.slice(0,r)}function jr(t,e=0){e=~e;for(let n of t){e^=n;for(let s=0;s<8;s++)e=e&1?e>>>1^3988292384:e>>>1}return~e>>>0}var zt={},Ze=(t,e="a bytes-like object is required, not ")=>{if(t instanceof V||t instanceof he)return t.b;w("TypeError",`${e}'${R(t)}'`)},tt=t=>new V(t),Or=t=>{let e=j(t);return typeof e=="string"?(/[^\x00-\x7f]/.test(e)&&w("ValueError","string argument should contain only ASCII characters"),ot(e)):Ze(t,"argument should be a bytes-like object or ASCII string, not ")},ca=Lt("JSONDecodeError","json.decoder",k.ValueError);ca.gs={msg:t=>t.j[0],doc:t=>t.j[1],pos:t=>t.j[2],lineno:t=>t.j[3],colno:t=>t.j[4]};var oa=(t,e,n,s)=>{let r=e.slice(0,n).split(`
`).length,i=n-e.lastIndexOf(`
`,n-1),o=ke(ca,`${t}: line ${r} column ${i} (char ${n})`);o.j=[t,e,n,r,i];let l=new B(o);return s!==void 0&&Rt(l,s),l},Bf=["json/__init__.py",346,"loads","return _default_decoder.decode(s)","_default_decoder.decode(s)"],zu=["json/decoder.py",337,"decode","obj, end = self.raw_decode(s, idx=_w(s, 0).end())","self.raw_decode(s, idx=_w(s, 0).end())"];function*Uu(t,e,n){let s=0,r=t.length,i=e.tr??[],o=(u,d)=>{let g=u==="Expecting value";throw oa(u,t,d,[...i,Bf,zu,g?["json/decoder.py",355,"raw_decode",'raise JSONDecodeError("Expecting value", s, err.value) from None']:["json/decoder.py",353,"raw_decode","obj, end = self.scan_once(s, idx)","self.scan_once(s, idx)"]])},l=()=>{for(;s<r&&` 	
\r`.includes(t[s]);)s++},a=()=>{let u=s-1,d="";for(;;){let g=/[^"\\\x00-\x1f]*/y;g.lastIndex=s;let y=g.exec(t)[0];d+=y,s+=y.length;let _=t[s];if(_===void 0&&o("Unterminated string starting at",u),_==='"')return s++,d;_!=="\\"&&o("Invalid control character at",s);let p=t[s+1];p===void 0&&o("Unterminated string starting at",u);let h={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[p];if(h)d+=h,s+=2;else if(p==="u"){let b=t.slice(s+2,s+6);/^[0-9a-fA-F]{4}$/.test(b)||o("Invalid \\uXXXX escape",s+1),d+=String.fromCharCode(parseInt(b,16)),s+=6}else o("Invalid \\escape",s)}},f=function*(u){u>900&&w("RecursionError","maximum recursion depth exceeded while decoding a JSON array from a unicode string");let d=t[s];if(d==='"')return s++,a();if(d==="{"){s++;let _=[];if(l(),t[s]==="}")s++;else for(;;){l(),t[s]!=='"'&&o("Expecting property name enclosed in double quotes",s),s++;let h=a();if(l(),t[s]!==":"&&o("Expecting ':' delimiter",s),s++,l(),_.push([h,yield*f(u+1)]),l(),t[s]==="}"){s++;break}t[s]!==","&&o("Expecting ',' delimiter",s);let b=s;s++,l(),t[s]==="}"&&o("Expecting property name enclosed in double quotes",s)}if(e.pairs)return yield*n.callG(e.pairs,[se(_.map(h=>new G(h)))]);let p=new D;for(let[h,b]of _)p.set(h,b);return e.hook?yield*n.callG(e.hook,[p]):p}if(d==="["){s++;let _=[];if(l(),t[s]==="]")return s++,se(_);for(;;){if(l(),_.push(yield*f(u+1)),(_.length&4095)===0&&(yield Xn),l(),t[s]==="]")return s++,se(_);t[s]!==","&&o("Expecting ',' delimiter",s),s++}}for(let[_,p]of[["null",null],["true",!0],["false",!1],["NaN",Z(NaN)],["Infinity",Z(1/0)],["-Infinity",Z(-1/0)]])if(t.startsWith(_,s))return s+=_.length,p;let g=/-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/y;g.lastIndex=s;let y=g.exec(t);return y||o("Expecting value",s),s+=y[0].length,y[1]||y[2]?e.pf?yield*n.callG(e.pf,[y[0]]):Z(+y[0]):e.pi?yield*n.callG(e.pi,[y[0]]):ei(y[0],10)};if(t.startsWith("\uFEFF"))throw oa("Unexpected UTF-8 BOM (decode using utf-8-sig)",t,0,[...i,["json/__init__.py",337,"loads",'raise JSONDecodeError("Unexpected UTF-8 BOM (decode using utf-8-sig)",']]);l();let c=yield*f(0);if(l(),s<r)throw oa("Extra data",t,s,[...i,Bf,["json/decoder.py",340,"decode",'raise JSONDecodeError("Extra data", s, end)']]);return c}var Bu={'"':'\\"',"\\":"\\\\","\n":"\\n","\r":"\\r","	":"\\t","\f":"\\f","\b":"\\b"},Gf=(t,e)=>'"'+t.replace(e?/["\\\x00-\x1f\x7f-\uffff]/g:/["\\\x00-\x1f]/g,n=>Bu[n]??(n===""&&!e||n===""?n:"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")))+'"';function*Gu(t,e,n){let s=new Set,r=l=>Number.isFinite(l)?Es(l):(e.nan||w("ValueError",`Out of range float values are not JSON compliant: ${Es(l)}`),Number.isNaN(l)?"NaN":l>0?"Infinity":"-Infinity"),i=l=>e.indent===null?"":`
`+e.indent.repeat(l),o=function*(l,a){let f=j(l);if(typeof f=="string")return Gf(f,e.asc);if(f===null)return"null";if(typeof f=="boolean"||de(f))return String(f);if(f instanceof ce)return r(f.v);if(l instanceof ue||l instanceof G){if(!l.a.length)return"[]";s.has(l)&&w("ValueError","Circular reference detected"),s.add(l);let u=[];for(let d of l.a)u.push(yield*o(d,a+1));return s.delete(l),`[${i(a+1)}${u.join(e.isep+i(a+1))}${i(a)}]`}if(l instanceof D){if(!l.size)return"{}";s.has(l)&&w("ValueError","Circular reference detected"),s.add(l);let u=l.items();if(e.sort){u=[...u];let g=se(u.map(_=>_[0]));u=(yield*n.callG(n.builtins.get("sorted"),[g])).a.map(_=>[_,l.get(_)])}let d=[];for(let[g,y]of u){let _=j(g),p;if(typeof _=="string")p=_;else if(_ instanceof ce)p=r(_.v);else if(_===null||typeof _=="boolean")p=String(_);else if(de(_))p=String(_);else{if(e.skip)continue;w("TypeError",`keys must be str, int, float, bool or None, not ${R(g)}`)}d.push(Gf(p,e.asc)+e.ksep+(yield*o(y,a+1)))}return s.delete(l),d.length?`{${i(a+1)}${d.join(e.isep+i(a+1))}${i(a)}}`:"{}"}if(e.dflt)return yield*o(yield*n.callG(e.dflt,[l]),a);let c=new B(ke("TypeError",`Object of type ${R(l)} is not JSON serializable`));throw Rt(c,[["json/__init__.py",231,"dumps","return _default_encoder.encode(obj)","_default_encoder.encode(obj)"],["json/encoder.py",200,"encode","chunks = self.iterencode(o, _one_shot=True)","self.iterencode(o, _one_shot=True)"],["json/encoder.py",258,"iterencode","return _iterencode(o, 0)","_iterencode(o, 0)"],["json/encoder.py",180,"default","raise TypeError(f'Object of type {o.__class__.__name__} '"]])};return yield*o(t,0)}zt._json=()=>we("_json",{JSONDecodeError:ca,...Ne({loads:["s hook=None pairs=None pf=None pi=None load=False",function*([t,e,n,s,r,i],o){let l=j(t),a;return typeof l=="string"?a=l:l instanceof V||l instanceof he?a=In(l.b):w("TypeError",`the JSON object must be str, bytes or bytearray, not ${R(t)}`),yield*Uu(a,{hook:e,pairs:n,pf:s,pi:r,tr:i?[["json/__init__.py",293,"load","return loads(fp.read(),","loads(fp.read(),"]]:[]},o)}],dumps:["x indent isep ksep sort asc dflt skip nan",function*([t,e,n,s,r,i,o,l,a],f){return yield*Gu(t,{indent:e===null?null:de(e)?" ".repeat(Math.max(0,Number(e))):e,isep:n,ksep:s,sort:J(r),asc:J(i),dflt:o,skip:J(l),nan:J(a)},f)}]})});var Us=t=>btoa(He(t)),Xf=Lt("Error","binascii",k.ValueError),on=t=>{throw new B(ke(Xf,t))},Jf=(t,e=!1)=>{let n=He(t),s=0,r=[],i=0,o=0,l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";e&&n[0]==="="&&on("Leading padding not allowed");for(let a=0;a<n.length;a++){let f=n[a];if(f==="="){if(e&&s===0&&a&&on("Excess data after padding"),s>=2&&s+ ++o>=4)return e&&a+1<n.length&&on("Excess data after padding"),r.push(...s===2?[i>>4]:[i>>10,i>>2&255]),Uint8Array.from(r);continue}let c=l.indexOf(f);if(c<0){e&&on("Only base64 data is allowed");continue}e&&o&&on("Discontinuous padding not allowed"),o=0,i=i<<6|c,++s===4&&(r.push(i>>16&255,i>>8&255,i&255),s=0,i=0)}return s&&(s===1&&on(`Invalid base64-encoded string: number of data characters (${r.length/3*4+1}) cannot be 1 more than a multiple of 4`),on("Incorrect padding")),Uint8Array.from(r)},Bs=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Yf=t=>{let e=He(Or(t));return e.length%2&&on("Odd-length string"),/[^0-9a-fA-F]/.test(e)&&on("Non-hexadecimal digit found"),Uint8Array.from(e.match(/../g)??[],n=>parseInt(n,16))};zt.binascii=()=>we("binascii",{Error:Xf,...Ne({hexlify:["data sep=None bytes_per_sep=1",([t,e,n])=>tt(ot(e===null?Bs(Ze(t)):Bs(Ze(t)).match(new RegExp(`.{1,${n*2}}`,"g")).join(typeof e=="string"?e:He(e.b))))],unhexlify:["hexstr",([t])=>tt(Yf(t))],b2a_base64:["data * newline=True",([t,e])=>tt(ot(Us(Ze(t))+(J(e)?`
`:"")))],a2b_base64:["data * strict_mode=False",([t,e])=>tt(Jf(Or(t),J(e)))],crc32:["data crc=0",([t,e])=>jr(Ze(t),Number(e))]})});var Vu=zt.binascii;zt.binascii=(...t)=>{let e=Vu(...t);return e.d.set("b2a_hex",e.d.get("hexlify")),e.d.set("a2b_hex",e.d.get("unhexlify")),e};var Wu=t=>{let e="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",n="",s=0,r=0;for(let i of t){for(r=r<<8|i,s+=8;s>=5;)s-=5,n+=e[r>>s&31];r&=(1<<s)-1}return s&&(n+=e[r<<5-s&31]),n.padEnd(Math.ceil(n.length/8)*8,"=")},Zf=(t,e)=>Rt(t,e),Fi=(t,e,n)=>{let s=Or(t);e&&(s=s.map(r=>r===45?43:r===95?47:r));try{return tt(Jf(s,n))}catch(r){throw Zf(r,[["base64.py",88,"b64decode","return binascii.a2b_base64(s, strict_mode=validate)","binascii.a2b_base64(s, strict_mode=validate)"]])}};zt.base64=()=>we("base64",Ne({b64encode:["s altchars=None",([t,e])=>{let n=Us(Ze(t));if(e){let s=He(Ze(e));n=n.replace(/\+/g,s[0]).replace(/\//g,s[1])}return tt(ot(n))}],b64decode:["s altchars=None validate=False",([t,e,n])=>Fi(t,e&&He(Ze(e))==="-_",J(n))],standard_b64encode:["s",([t])=>tt(ot(Us(Ze(t))))],standard_b64decode:["s",([t])=>Fi(t)],urlsafe_b64encode:["s",([t])=>tt(ot(Us(Ze(t)).replace(/\+/g,"-").replace(/\//g,"_")))],urlsafe_b64decode:["s",([t])=>Fi(t,!0)],b16encode:["s",([t])=>tt(ot(Bs(Ze(t)).toUpperCase()))],b16decode:["s casefold=False",([t,e])=>{let n=He(Or(t));return/[^0-9A-F]/.test(J(e)?n.toUpperCase():n)&&on("Non-base16 digit found"),tt(Yf(tt(ot(n))))}],b32encode:["s",([t])=>tt(ot(Wu(Ze(t))))],b32decode:["s casefold=False map01=None",([t])=>{let e=He(Or(t));e.length%8&&on("Incorrect padding");let n=0,s=0,r=[];for(let i of e.replace(/=+$/,"")){let o="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(i);o<0&&on("Non-base32 digit found"),n=n<<5|o,s+=5,s>=8&&(s-=8,r.push(n>>s&255),n&=(1<<s)-1)}return tt(Uint8Array.from(r))}],encodebytes:["s",([t])=>tt(ot(Us(Ze(t)).replace(/.{1,76}/g,`$&
`)))],decodebytes:["s",([t])=>Fi(t)]}));var Qf=Lt("error","struct"),an=t=>{throw new B(ke(Qf,t))},Vf={x:1,c:1,b:1,B:1,"?":1,h:2,H:2,i:4,I:4,l:4,L:4,q:8,Q:8,e:2,f:4,d:8,s:1,p:1,n:8,N:8,P:8},Ar=t=>{let e=typeof t=="string"?t:He(t.b),n="@=<>!".includes(e[0])?e[0]:"@",s=n==="@",r=[],i=0,o=e.replace(/^[@=<>!]/,"");/^\d+$/.test(o)&&an("repeat count given without format specifier");for(let l of o.matchAll(/(\d*)([a-zA-Z?])|\s+|(.)/g)){if(!l[2]){l[3]&&an("bad char in struct format");continue}(!Vf[l[2]]||!s&&"nNP".includes(l[2]))&&an("bad char in struct format");let a=l[1]===""?1:+l[1],f=s&&"lL".includes(l[2])?8:Vf[l[2]],c=()=>{s&&f>1&&(i=Math.ceil(i/f)*f)};if(l[2]==="s"||l[2]==="p")r.push({c:l[2],n:a,off:i}),i+=a;else if(a===0)c();else for(let u=0;u<a;u++)c(),l[2]!=="x"&&r.push({c:l[2],z:f,off:i}),i+=f}return{le:n==="<"||s||n==="=",L:r,size:i,t:e}},Ku=(t,e)=>{let n=Ar(t);n.L.length!==e.length&&an(`pack expected ${n.L.length} items for packing (got ${e.length})`);let s=new Uint8Array(n.size),r=new DataView(s.buffer);return n.L.forEach((i,o)=>{let l=e[o];if(i.c==="s"){l instanceof V||l instanceof he||an("argument for 's' must be a bytes object"),s.set(l.b.slice(0,i.n),i.off);return}if(i.c==="c"){(!(l instanceof V)||l.b.length!==1)&&an("char format requires a bytes object of length 1"),s[i.off]=l.b[0];return}if(i.c==="?"){s[i.off]=+J(l);return}if("fde".includes(i.c)){let _=j(l);!(_ instanceof ce)&&!de(_)&&an("required argument is not a float");let p=bt(_);i.c==="d"?r.setFloat64(i.off,p,n.le):r.setFloat32(i.off,p,n.le);return}let a=j(l);de(a)||an("required argument is not an integer");let f=xe(typeof a=="boolean"?+a:a),c=/[bhilqn]/.test(i.c),u=BigInt(i.z*8),d=c?-(1n<<u-1n):0n,g=c?(1n<<u-1n)-1n:(1n<<u)-1n;(f<d||f>g)&&(i.z===8&&an(c?"int too large to convert":f<0n?"argument out of range":"int too large to convert"),an(`'${i.c}' format requires ${d} <= number <= ${g}`));let y=BigInt.asUintN(Number(u),f);for(let _=0;_<i.z;_++)s[n.le?i.off+_:i.off+i.z-1-_]=Number(y&255n),y>>=8n}),s},aa=(t,e,n=0)=>{let s=new DataView(e.buffer,e.byteOffset,e.length);return new G(t.L.map(r=>{let i=n+r.off;if(r.c==="s")return tt(e.slice(i,i+r.n));if(r.c==="c")return tt(e.slice(i,i+1));if(r.c==="?")return e[i]!==0;if(r.c==="d")return Z(s.getFloat64(i,t.le));if(r.c==="f")return Z(s.getFloat32(i,t.le));let o=0n;for(let l=0;l<r.z;l++)o=o<<8n|BigInt(e[t.le?i+r.z-1-l:i+l]);return/[bhilqn]/.test(r.c)&&(o=BigInt.asIntN(r.z*8,o)),De(o)}))};zt.struct=()=>we("struct",{error:Qf,...Ne({pack:["fmt *v",([t,e])=>tt(Ku(t,e))],unpack:["fmt buffer",([t,e])=>{let n=Ar(t),s=Ze(e);return s.length!==n.size&&an(`unpack requires a buffer of ${n.size} bytes`),aa(n,Uint8Array.from(s))}],unpack_from:["fmt buffer offset=0",([t,e,n])=>{let s=Ar(t),r=Uint8Array.from(Ze(e));return r.length-n<s.size&&an(`unpack_from requires a buffer of at least ${s.size+n} bytes for unpacking ${s.size} bytes at offset ${n} (actual buffer size is ${r.length})`),aa(s,r,n)}],calcsize:["fmt",([t])=>Ar(t).size],iter_unpack:["fmt buffer",([t,e])=>{let n=Ar(t),s=Uint8Array.from(Ze(e)),r=0;return new Se(()=>{if(r>=s.length)return F;let i=aa(n,s,r);return r+=n.size,i},"unpack_iterator")}]})});var ec=(t,e)=>{let n=new Uint8Array(t.length+e.length);return n.set(t),n.set(e,t.length),n},Hu={"sha3-256":"sha3_256","sha3-512":"sha3_512",sha:"sha1"},la=t=>(typeof j(t)=="string"&&w("TypeError","Strings must be encoded before hashing"),Ze(t,"object supporting the buffer API required, not ").slice());zt.hashlib=()=>{let t=qe("HASH","_hashlib",{m:{update:["data",([r,i])=>(r.b=ec(r.b,la(i)),null)],digest:["length=None",([r,i])=>tt(r.f(r.b,i??void 0))],hexdigest:["length=None",([r,i])=>Bs(r.f(r.b,i??void 0))],copy:["",([r])=>Ge(t,{...r,b:r.b.slice(),rep:void 0})]},get:{name:r=>r.n,digest_size:r=>Dt[r.n][1],block_size:r=>Dt[r.n][2]}}),e=(r,i)=>{let o=Ge(t,{n:r,f:Dt[r][0],b:i===null?new Uint8Array(0):la(i)});return o.rep=()=>`<${r} _hashlib.HASH object @ 0x7f1a2c40d0f0>`,o},n={};for(let r of Object.keys(Dt))n[r]=["data=None * usedforsecurity=True digest_size=None key=None",([i,,o,l])=>{let a=e(r,i);if(r.startsWith("blake2")&&(o!==null||l!==null)){let f=l===null?void 0:Ze(l);a.f=c=>$r(r==="blake2b",c,o??Dt[r][1],f)}return a}];let s=Object.keys(Dt);return we("hashlib",{algorithms_available:null,algorithms_guaranteed:null,...Ne({...n,new:["name data=None * usedforsecurity=True",([r,i])=>{let o=Hu[r.toLowerCase()]??r.toLowerCase().replace(/^sha3-/,"sha3_");if(!Dt[o])throw Zf(new B(ke("ValueError",`unsupported hash type ${r}`)),[["hashlib.py",166,"__hash_new","return __get_builtin_constructor(name)(data)","__get_builtin_constructor(name)"],["hashlib.py",123,"__get_builtin_constructor","raise ValueError('unsupported hash type ' + name)"]]);return e(o,i)}],pbkdf2_hmac:["hash_name password salt iterations dklen=None",function*([r,i,o,l,a]){Dt[r]||w("ValueError",`unsupported hash type ${r}`),l<1&&w("ValueError","iteration value must be great than 0.");let f=ia(r,Uint8Array.from(Ze(i)),Uint8Array.from(Ze(o)),Number(l),a===null?Dt[r][1]:ee(a));for(;;){let c=f.next();if(c.done)return tt(c.value);yield Xn}}],file_digest:["fileobj digest",function*([r,i],o){let l=e(i,null);return l.b=(yield*o.callG(o.getattr(r,"read"),[])).b,l}]}),algorithms_:Y(...s)})};{let t=zt.hashlib;zt.hashlib=e=>{let n=t(e),s=e.callSync(e.builtins.get("set"),[n.d.get("algorithms_")]);return n.d.del("algorithms_"),n.d.set("algorithms_available",s),n.d.set("algorithms_guaranteed",s),n}}var tc=(t,e)=>{let n=j(t),s=j(e);return typeof n!=typeof s&&w("TypeError",`a bytes-like object is required, not '${typeof n=="string"?R(t):R(e)}'`),typeof n=="string"?(/[^\x00-\x7f]/.test(n+s)&&w("TypeError","comparing strings with non-ASCII characters is not supported"),n===s):Fe(t,e)},Wf=t=>{let e=typeof j(t)=="string"?j(t):t?.name??"";return Dt[e]?e:w("ValueError",`unsupported hash type ${e}`)};zt.hmac=()=>{let t=qe("HMAC","hmac",{m:{update:["msg",([e,n])=>(e.b=ec(e.b,Ze(n)),null)],digest:["",([e])=>tt(Yn(e.n,e.k,e.b))],hexdigest:["",([e])=>Bs(Yn(e.n,e.k,e.b))]},get:{name:e=>"hmac-"+e.n,digest_size:e=>Dt[e.n][1]}});return we("hmac",{HMAC:t,...Ne({new:["key msg=None digestmod=''",([e,n,s])=>(s===""&&w("TypeError","Missing required argument 'digestmod'."),typeof j(e)=="string"&&w("TypeError","key: expected bytes or bytearray, but got 'str'"),Ge(t,{k:Ze(e),b:n===null?new Uint8Array(0):la(n),n:Wf(s)}))],compare_digest:["a b /",([e,n])=>tc(e,n)],digest:["key msg digest",([e,n,s])=>tt(Yn(Wf(s),Ze(e),Ze(n)))]})})};zt.secrets=(t,e)=>{let n=i=>crypto.getRandomValues(new Uint8Array(i)),s=i=>{i<=0&&w("ValueError","Upper bound must be positive.");let o=xe(i),l=On(o),a=Math.ceil(l/8);for(;;){let f=0n;for(let c of n(a))f=f<<8n|BigInt(c);if(f>>=BigInt(a*8-l),f<o)return De(f)}},r=i=>i===null?32:ee(i);return we("secrets",{DEFAULT_ENTROPY:32,...Ne({token_bytes:["nbytes=None",([i])=>tt(n(r(i)))],token_hex:["nbytes=None",([i])=>Bs(n(r(i)))],token_urlsafe:["nbytes=None",([i])=>Us(n(r(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")],randbelow:["exclusive_upper_bound",([i])=>s(i)],randbits:["k",([i])=>s(1n<<BigInt(i))],choice:["seq",([i],o)=>{let l=o.arr(i);return l.length||w("IndexError","Cannot choose from an empty sequence"),l[s(l.length)]}],compare_digest:["a b /",([i,o])=>tc(i,o)]})})};var nc=Lt("error","zlib"),sc=t=>{let e=[];for(let n=0;n<t.length||n===0;n+=65535){let s=t.slice(n,n+65535),r=n+65535>=t.length;if(e.push(+r,s.length&255,s.length>>8,~s.length&255,~s.length>>8&255,...s),r)break}return e};function rc(t,e=0){let n=[],s=0,r=0,i=d=>{for(;s<d;){if(e>=t.length)throw new Error("incomplete");r|=t[e++]<<s,s+=8}let g=r&(1<<d)-1;return r>>>=d,s-=d,g},o=d=>{let g=new Array(16).fill(0);for(let p of d)g[p]++;g[0]=0;let y=[0,0];for(let p=1;p<15;p++)y[p+1]=y[p]+g[p];let _=[];return d.forEach((p,h)=>{p&&(_[y[p]++]=h)}),{c:g,s:_}},l=d=>{let g=0,y=0,_=0;for(let p=1;p<16;p++){g|=i(1);let h=d.c[p];if(g-h<y)return d.s[_+g-y];_+=h,y=y+h<<1,g<<=1}throw new Error("invalid code")},a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],f=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],u=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];for(let d=0;!d;){d=i(1);let g=i(2);if(g===0){r=s=0;let p=t[e]|t[e+1]<<8;e+=4;for(let h=0;h<p;h++)n.push(t[e++]);continue}let y,_;if(g===1)y=o(Array.from({length:288},(p,h)=>h<144?8:h<256?9:h<280?7:8)),_=o(new Array(30).fill(5));else if(g===2){let p=i(5)+257,h=i(5)+1,b=i(4)+4,m=new Array(19).fill(0);for(let S=0;S<b;S++)m[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][S]]=i(3);let x=o(m),v=[];for(;v.length<p+h;){let S=l(x);if(S<16)v.push(S);else{let[C,z]=S===16?[v.at(-1),3+i(2)]:S===17?[0,3+i(3)]:[0,11+i(7)];for(let fe=0;fe<z;fe++)v.push(C)}}y=o(v.slice(0,p)),_=o(v.slice(p))}else throw new Error("invalid block type");for(;;){let p=l(y);if(p<256)n.push(p),n.length>5e7&&w("MemoryError","");else{if(p===256)break;{let h=a[p-257]+i(f[p-257]),b=l(_),m=c[b]+i(u[b]);if(m>n.length)throw new Error("invalid distance too far back");for(let x=0;x<h;x++)n.push(n[n.length-m])}}}}return[Uint8Array.from(n),e]}var Kf=t=>{let e=1,n=0;for(let s of t)e=(e+s)%65521,n=(n+e)%65521;return(n<<16|e)>>>0},fa=t=>[t>>>24,t>>>16&255,t>>>8&255,t&255],Hf=t=>{throw new B(ke(nc,t))};zt.zlib=()=>we("zlib",{error:nc,...Ne({compress:["data level=-1 wbits=15",([t])=>{let e=Ze(t);return tt(Uint8Array.from([120,156,...sc(e),...fa(Kf(e))]))}],decompress:["data wbits=15 bufsize=16384",([t])=>{let e=Ze(t);((e[0]&15)!==8||(e[0]<<8|e[1])%31)&&Hf("Error -3 while decompressing data: incorrect header check");try{return tt(rc(e,2)[0])}catch(n){if(n instanceof B)throw n;Hf(/incomplete/.test(n.message)?"Error -5 while decompressing data: incomplete or truncated stream":`Error -3 while decompressing data: ${n.message}`)}}],crc32:["data value=0",([t,e])=>jr(Ze(t),Number(e))],adler32:["data value=1",([t])=>Kf(Ze(t))]})});zt._gzip=()=>we("_gzip",Ne({compress:["data",([t])=>{let e=Ze(t),n=jr(e),s=e.length;return tt(Uint8Array.from([31,139,8,0,0,0,0,0,0,255,...sc(e),...fa(n).reverse(),...fa(s).reverse()]))}],decompress:["data",([t])=>{let e=Ze(t);if(e[0]!==31||e[1]!==139)return null;let n=10,s=e[3];s&4&&(n+=2+e[n]+(e[n+1]<<8));for(let r of[8,16])if(s&r){for(;e[n];)n++;n++}s&2&&(n+=2);try{return tt(rc(e,n)[0])}catch(r){if(r instanceof B)throw r;w("EOFError","Compressed file ended before the end-of-stream marker was reached")}}]}));var ic=Lt("Error","_csv"),Pr=t=>{throw new B(ke(ic,t))};zt._csv=()=>{let t=qe("reader","_csv",{get:{line_num:i=>i.ln,dialect:()=>null},m:{__iter__:["",([i])=>i],__next__:["",function*([i],o){let l=[],a="",f=0,c=!1,u=i.D,d=()=>{l.push(c&&u.quoting!==2?a:u.quoting===2&&!c?Z(+a):a),a="",c=!1,f=0};for(;;){let g=yield*o.next(i.it);if(g===F){if(f===2||a||l.length)return f===2&&u.strict&&Pr("unexpected end of data"),d(),se(l);w("StopIteration")}let y=j(g);typeof y!="string"&&Pr(`iterator should return strings, not ${R(g)} (the file should be opened in text mode)`),i.ln++;let _=0,p=!1;for(;_<y.length;_++){let h=y[_];if(f===2){if(u.escapechar&&h===u.escapechar){a+=y[++_]??`
`;continue}h===u.quotechar?u.doublequote&&y[_+1]===h?(a+=h,_++):f=3:a+=h;continue}if(h===`
`||h==="\r"){p=!0;break}if(h===u.delimiter){d(),f=1;continue}if((f===0||f===1)&&a===""&&!c){if(h===u.quotechar&&u.quoting!==3){f=2,c=!0;continue}if(h===" "&&u.skip)continue}if(u.escapechar&&h===u.escapechar){a+=y[++_]??"";continue}f===3&&u.strict&&Pr(`'${u.delimiter}' expected after '${u.quotechar}'`),a+=h,f!==3&&(f=4)}if(f!==2)return!l.length&&!a&&!c&&f===0?se([]):(d(),se(l))}}]}}),e=i=>{let o=j(i);return o===null?"":o instanceof ce?W(o):Me(i)},n=qe("writer","_csv",{get:{dialect:()=>null},m:{writerow:["row",function*([i,o],l){return yield*l.callG(l.getattr(i.f,"write"),[yield*s(i,o,l)])}],writerows:["rows",function*([i,o],l){let a="";for(let f of yield*l.toArr(o))a+=yield*s(i,f,l);return yield*l.callG(l.getattr(i.f,"write"),[a]),null}]}}),s=function*(i,o,l){let a=i.D,f;try{f=yield*l.toArr(o)}catch(u){throw u instanceof B&&Pr(`iterable expected, not ${R(o)}`),u}return f.map(u=>{let d=e(u),g=de(j(u))||j(u)instanceof ce,y=a.quoting===1||a.quoting===2&&!g||a.quoting===0&&(d===""&&f.length===1||[...d].some(_=>_===a.delimiter||_===a.quotechar||_===`
`||_==="\r"||a.term.includes(_)));return a.quoting===3?([...d].some(p=>p===a.delimiter||p===`
`||p===a.quotechar)&&!a.escapechar&&Pr("need to escape, but no escapechar set"),d.replace(/[\s\S]/g,p=>p===a.delimiter||p===`
`||p===a.quotechar?a.escapechar+p:p)):y?a.quotechar+d.split(a.quotechar).join(a.quotechar+a.quotechar)+a.quotechar:d}).join(a.delimiter)+a.term},r=(i,o)=>{let l=i instanceof D?i:new D,a=(c,u)=>{let d=o.get(c);return d!==void 0?d:l.get(c)??u},f={delimiter:a("delimiter",","),quotechar:a("quotechar",'"'),escapechar:a("escapechar",null),doublequote:J(a("doublequote",!0)),skip:J(a("skipinitialspace",!1)),term:a("lineterminator",`\r
`),quoting:Number(a("quoting",0)),strict:J(a("strict",!1))};(typeof f.delimiter!="string"||f.delimiter.length!==1)&&w("TypeError",'"delimiter" must be a 1-character string');for(let c of o.keys())["delimiter","quotechar","escapechar","doublequote","skipinitialspace","lineterminator","quoting","strict"].includes(c)||w("TypeError",`'${c}' is an invalid keyword argument for this function`);return f};return we("_csv",{Error:ic,...Ne({reader:["f dialect=None **kw",([i,o,l],a)=>Ge(t,{it:a.iter(i),D:r(o,l),ln:0})],writer:["f dialect=None **kw",([i,o,l],a)=>(a.getattr(i,"write",F)===F&&w("TypeError",'argument 1 must have a "write" method'),Ge(n,{f:i,D:r(o,l)}))]})})};var oc=zt;var Ve={};Ve.collections=String.raw`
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
`;Ve["collections.abc"]=String.raw`
class _M(type):
    def __instancecheck__(cls, o):
        if type.__instancecheck__(cls, o): return True
        return all(getattr(type(o), x, None) is not None for x in cls._need) and not isinstance(o, cls._no)
def _abc(name, need, no=()): return _M(name, (), {"_need": need, "_no": no, "__module__": "collections.abc", "__class_getitem__": classmethod(lambda c, i: c)})
Hashable = _abc("Hashable", ("__hash__",), (list, dict, set, bytearray)); Callable = _abc("Callable", ("__call__",)); Iterable = _abc("Iterable", ("__iter__",)); Iterator = _abc("Iterator", ("__next__",)); Generator = _abc("Generator", ("send",)); Sized = _abc("Sized", ("__len__",)); Container = _abc("Container", ("__contains__",)); Collection = _abc("Collection", ("__len__", "__iter__", "__contains__"))
Sequence = _abc("Sequence", ("__getitem__", "__len__", "index", "count")); MutableSequence = _abc("MutableSequence", ("append", "insert")); Mapping = _abc("Mapping", ("keys", "items", "__getitem__")); MutableMapping = _abc("MutableMapping", ("setdefault", "items")); Set = _abc("Set", ("isdisjoint",)); MutableSet = _abc("MutableSet", ("discard",))
`;Ve.functools=String.raw`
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
`;Ve.contextlib=String.raw`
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
`;Ve.enum=String.raw`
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
`;Ve.dataclasses=String.raw`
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
`;Ve.typing=String.raw`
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
`;Ve.json=String.raw`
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
`;Ve["json.decoder"]=`from json import JSONDecodeError, JSONDecoder
`;Ve.csv=String.raw`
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
`;Ve.random=String.raw`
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
`;Ve.string=String.raw`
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
`;Ve.heapq=String.raw`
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
`;Ve.bisect=String.raw`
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
`;Ve.statistics=String.raw`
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
`;Ve.textwrap=String.raw`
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
`;Ve.shlex=String.raw`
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
`;Ve.subprocess=String.raw`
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
`;Ve.shutil=String.raw`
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
`;Ve.tempfile=String.raw`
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
`;Ve.threading=String.raw`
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
`;Ve.queue=String.raw`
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
`;Ve.concurrent=`__path__ = []
`;Ve["concurrent.futures"]=String.raw`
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
`;Ve.gzip=String.raw`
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
`;Ve.timeit=String.raw`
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
`;Ve.ast=`from _ast import literal as _lit
def literal_eval(s): return _lit(s.lstrip(" \\t")) if isinstance(s, str) else s
`;Ve.pprint=String.raw`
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
`;Ve.html=String.raw`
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
`;Ve.this=`print("This is a list of short rules by Tim Peters, called The Zen of Python.\\nThe real one has 19 lines. Two of them:\\n\\nReadability counts.\\nErrors should never pass silently.")
`;Ve.uuid=String.raw`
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
`;Ve.antigravity=`print("The real Python opens a comic in your browser now. Here you stay on the ground.")
`;Ve.__hello__=`def main(): print("Hello world!")
if __name__ == "__main__": main()
`;var ac=Ve;var _t={};_t.argparse=String.raw`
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
`;_t.datetime=String.raw`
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
`;_t.pathlib=String.raw`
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
`;_t.logging=String.raw`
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
`;_t["logging.handlers"]=String.raw`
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
`;_t.unittest=String.raw`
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
        for n in sorted(os.listdir(start_dir)):
            if fnmatch.fnmatch(n, pattern):
                try: s.addTest(self.loadTestsFromModule(__import__(n[:-3])))
                except SkipTest: pass
                except Exception as e: s.addTest(self._bad(n[:-3], e))
        return s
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
`;_t.difflib_=String.raw`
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
`;_t.ipaddress=String.raw`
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
`;_t.configparser=String.raw`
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
`;_t.urllib=`__path__ = []
`;_t["urllib.parse"]=String.raw`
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
`;_t.pickle=String.raw`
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
`;_t.calendar=String.raw`
import datetime as _d
month_name = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; month_abbr = [m[:3] for m in month_name]; day_name = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]; day_abbr = [d[:3] for d in day_name]
def isleap(y): return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
def weekday(y, m, d): return _d.date(y, m, d).weekday()
def monthrange(y, m): return weekday(y, m, 1), 29 if m == 2 and isleap(y) else [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
def monthcalendar(y, m): f, n = monthrange(y, m); L = [0] * f + list(range(1, n + 1)); L += [0] * (-len(L) % 7); return [L[i:i + 7] for i in range(0, len(L), 7)]
def month(y, m, w=0, l=0): return f"{month_name[m]} {y}".center(20).rstrip() + "\nMo Tu We Th Fr Sa Su\n" + "".join(" ".join(f"{d:2d}" if d else "  " for d in wk).rstrip() + "\n" for wk in monthcalendar(y, m))
def prmonth(y, m, w=0, l=0): print(month(y, m), end="")
def timegm(t): return int(_d.datetime(*t[:6]).timestamp())
`;_t.difflib=String.raw`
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
`;_t.http=String.raw`
from enum import IntEnum as _I
class HTTPStatus(_I):
    CONTINUE = 100; OK = 200; CREATED = 201; ACCEPTED = 202; NO_CONTENT = 204; PARTIAL_CONTENT = 206; MOVED_PERMANENTLY = 301; FOUND = 302; SEE_OTHER = 303; NOT_MODIFIED = 304; TEMPORARY_REDIRECT = 307; PERMANENT_REDIRECT = 308; BAD_REQUEST = 400; UNAUTHORIZED = 401; PAYMENT_REQUIRED = 402; FORBIDDEN = 403; NOT_FOUND = 404; METHOD_NOT_ALLOWED = 405; REQUEST_TIMEOUT = 408; CONFLICT = 409; GONE = 410; LENGTH_REQUIRED = 411; UNPROCESSABLE_ENTITY = 422; UNAVAILABLE_FOR_LEGAL_REASONS = 451; IM_A_TEAPOT = 418; TOO_MANY_REQUESTS = 429; INTERNAL_SERVER_ERROR = 500; NOT_IMPLEMENTED = 501; BAD_GATEWAY = 502; SERVICE_UNAVAILABLE = 503; GATEWAY_TIMEOUT = 504
    @property
    def phrase(self): return {200: "OK", 418: "I'm a Teapot"}.get(self.value, self.name.replace("_", " ").title())
__path__ = []
`;_t["http.client"]=String.raw`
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
`;_t["urllib.error"]=String.raw`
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
`;_t["urllib.request"]=String.raw`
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
`;_t["html.parser"]=String.raw`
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
`;_t.requests=String.raw`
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
`;var lc=_t;var xt={},lt=(t,e)=>wr(t,e),da=t=>t instanceof V,Xu={d:16384,f:32768,l:40960},Ju=(t,e)=>t.users?.[e]?.uid??(e==="root"?0:65534),uc=(t,e)=>t.users?._groups?.[e]??(e==="root"?0:65534),dc=Jt("stat_result","os",["st_mode","st_ino","st_dev","st_nlink","st_uid","st_gid","st_size","st_atime","st_mtime","st_ctime"],{st_atime:t=>Z(t.ms/1e3),st_mtime:t=>Z(t.ms/1e3),st_ctime:t=>Z(t.ms/1e3),st_mtime_ns:t=>BigInt(Math.round(t.ms))*1000000n,st_blocks:t=>Math.ceil(t.a[6]/4096)*8,st_blksize:()=>4096}),Di=(t,e)=>{let n=e.t==="d"?4096:t.vfs.size(e),s=Math.floor(e.m/1e3);return dc([Xu[e.t]|e.mode,e.ino,64769,e.links??(e.t==="d"?2+[...e.c.values()].filter(r=>r.t==="d").length:1),Ju(t,e.u),uc(t,e.g),n,s,s,s],{ms:e.m})},Ut=(t,e,n=!0)=>(t.reap(),Jn(()=>{if(e==="")throw new jt("ENOENT",e);return t.vfs.get(t.abs(e),{who:t.who,follow:n})},e)),Wt=(t,e,n=!0)=>(t.reap(),e===""?null:t.vfs.tryGet(t.abs(e),{who:t.who,follow:n})),fc=t=>{if(!t)return".";let e=t.startsWith("/"),n=t.startsWith("//")&&!t.startsWith("///"),s=[];for(let r of t.split("/"))!r||r==="."||(r!==".."||!e&&!s.length||s.at(-1)===".."?s.push(r):s.length&&s.pop());return(n?"//":e?"/":"")+s.join("/")||"."},Gs=t=>{let e=t[0];for(let n of t.slice(1))n.startsWith("/")?e=n:!e||e.endsWith("/")?e+=n:e+="/"+n;return e},ua=t=>t.slice(t.lastIndexOf("/")+1),cc=t=>{let e=t.lastIndexOf("/")+1,n=t.slice(0,e);return n&&!/^\/+$/.test(n)?n.replace(/\/+$/,""):n},Yu=t=>{let e=t.lastIndexOf("/"),n=t.lastIndexOf(".");if(n<=e)return[t,""];for(let s=e+1;s<n;s++)if(t[s]!==".")return[t.slice(0,n),t.slice(n)];return[t,""]},Zu=(t,e)=>{let n=t.abs(e);try{return t.vfs.real(n)}catch{try{return gt(Ye(n),t.vfs.real(pn(n)))}catch{return n}}},mt=t=>["path /",([e],n)=>{let s=da(e),r=t(lt(e,n),n);return s&&typeof r=="string"?new V(Ft(r)):r}];xt["os.path"]=(t,e)=>we("posixpath",{sep:"/",pardir:"..",curdir:".",extsep:".",pathsep:":",devnull:"/dev/null",altsep:null,supports_unicode_filenames:!1,...Ne({join:["a *p",([n,s])=>Gs([n,...s].map(r=>((r===null||typeof j(r)!="string"&&!(r instanceof _e)&&!da(r))&&w("TypeError",r===n?`expected str, bytes or os.PathLike object, not ${R(r)}`:`join() argument must be str, bytes, or os.PathLike object, not '${R(r)}'`),lt(r,t))))],basename:mt(ua),dirname:mt(cc),split:mt(n=>Y(cc(n),ua(n))),splitext:mt(n=>Y(...Yu(n))),splitdrive:mt(n=>Y("",n)),normpath:mt(fc),abspath:mt(n=>fc(n.startsWith("/")?n:Gs([e.cwd,n]))),realpath:["filename * strict=False",([n])=>Zu(e,lt(n,t))],isabs:mt(n=>n.startsWith("/")),normcase:mt(n=>n),exists:mt(n=>!!Wt(e,n)),lexists:mt(n=>!!Wt(e,n,!1)),isfile:mt(n=>Wt(e,n)?.t==="f"),isdir:mt(n=>Wt(e,n)?.t==="d"),islink:mt(n=>Wt(e,n,!1)?.t==="l"),ismount:mt(n=>e.abs(n)==="/"),getsize:mt(n=>Di(e,qi(e,n,62,"getsize")).a[6]),getmtime:mt(n=>Z(qi(e,n,67,"getmtime").m/1e3)),getctime:mt(n=>Z(qi(e,n,72,"getctime").m/1e3)),getatime:mt(n=>Z(qi(e,n,57,"getatime").m/1e3)),expanduser:mt(n=>n[0]!=="~"?n:n.replace(/^~([^/]*)/,(s,r)=>r?e.users?.[r]?.home??s:e.env.HOME??"/")),expandvars:mt(n=>n.replace(/\$(\w+|\{[^}]*\})/g,(s,r)=>e.env[r.replace(/[{}]/g,"")]??s)),relpath:["path start=None",([n,s])=>{let r=e.abs(lt(n,t)).split("/").filter(Boolean),i=e.abs(s===null?".":lt(s,t)).split("/").filter(Boolean),o=0;for(;o<r.length&&o<i.length&&r[o]===i[o];)o++;return[...i.slice(o).map(()=>".."),...r.slice(o)].join("/")||"."}],commonprefix:["m",([n])=>{let s=t.arr(n).map(i=>lt(i,t));if(!s.length)return"";let r=s[0];for(let i of s)for(;!i.startsWith(r);)r=r.slice(0,-1);return r}],commonpath:["paths",([n])=>{let s=t.arr(n).map(o=>lt(o,t));s.length||w("ValueError","commonpath() arg is an empty sequence"),new Set(s.map(o=>o[0]==="/")).size>1&&w("ValueError","Can't mix absolute and relative paths");let r=s.map(o=>o.split("/").filter(l=>l&&l!==".")),i=0;for(;r.every(o=>o[i]!==void 0&&o[i]===r[0][i]);)i++;return(s[0][0]==="/"?"/":"")+r[0].slice(0,i).join("/")}],samefile:["a b",([n,s])=>Ut(e,lt(n,t))===Ut(e,lt(s,t))]})});var qi=(t,e,n,s)=>{try{return Ut(t,e)}catch(r){throw r instanceof B&&Rt(r,[["<frozen genericpath>",n,s,null]]),r}};xt.posixpath=xt["os.path"];xt.os=(t,e)=>{let n=e.vfs,s=()=>e.who,r=e.lib("os.path"),i=x=>x===null?".":lt(x,t),o=x=>(v,S)=>(e.reap(),x(v,S)),l=Jn,a=qe("_Environ","os",{base:k.dict,m:{__getitem__:["k",([x,v])=>{typeof j(v)!="string"&&w("TypeError",`str expected, not ${R(v)}`);let S=D.prototype.get.call(x,v);if(S===void 0)throw Rt(new B(ke("KeyError",v)),[["<frozen os>",685,"__getitem__",null]]);return S}],__setitem__:["k v",([x,v,S])=>(typeof j(S)!="string"&&w("TypeError",`str expected, not ${R(S)}`),D.prototype.set.call(x,v,S),e.env[v]=S,null)],__delitem__:["k",([x,v])=>(x.del(v)||w("KeyError",v),delete e.env[v],null)]}}),f=new D;for(let[x,v]of Object.entries(e.env))f.set(x,v);f.cls=a,a.native=!1,f.rep=()=>`environ({${f.items().map(([x,v])=>`${W(x)}: ${W(v)}`).join(", ")}})`;let c=qe("DirEntry","posix",{get:{name:x=>x.name,path:x=>x.path},m:{is_file:["* follow_symlinks=True",([x])=>Wt(e,x.path)?.t==="f"],is_dir:["* follow_symlinks=True",([x])=>Wt(e,x.path)?.t==="d"],is_symlink:["",([x])=>x.node.t==="l"],stat:["* follow_symlinks=True",([x,v])=>Di(e,Ut(e,x.path,J(v)))],inode:["",([x])=>x.node.ino],__fspath__:["",([x])=>x.path]}}),u=qe("ScandirIterator","posix",{m:{__iter__:["",([x])=>x],__next__:["",([x])=>{let v=x.L.shift();return v||w("StopIteration"),v}],close:["",()=>null],__enter__:["",([x])=>x],__exit__:["*a",()=>null]}}),d=x=>l(()=>n.list(e.abs(x),s()).map(S=>[S,S[1].ino*2654435761%4294967296]).sort((S,C)=>S[1]-C[1]).map(S=>S[0]),x),g=x=>d(x).map(([v,S])=>{let C=Ge(c,{name:v,path:x==="."?"./"+v:Gs([x,v]),node:S});return C.rep=()=>`<DirEntry ${W(v)}>`,C}),y=function*(x,v,S,C){let z;try{z=d(x)}catch(Ee){if(!(Ee instanceof B))throw Ee;S!==null&&t.callSync(S,[Ee.exc]);return}let fe=[],me=[];for(let[Ee,Q]of z)((Q.t==="l"?Wt(e,Gs([x,Ee])):Q)?.t==="d"?fe:me).push(Ee);let Ke=se(fe);v&&(yield Y(x,Ke,se(me)));for(let Ee of Ke.a.map(String)){let Q=Gs([x,Ee]);!C&&Wt(e,Q,!1)?.t==="l"||(yield*y(Q,v,S,C))}v||(yield Y(x,Ke,se(me)))},_=(x,v,S)=>{let C=e.abs(x);if(Wt(e,x)){if(v&&Wt(e,x).t==="d")return null;throw Rt(new B(p("EEXIST",x)),[["<frozen os>",225,"makedirs",null]])}let z=C.split("/").filter(Boolean),fe="";for(let me of z)fe+="/"+me,n.tryGet(fe,{who:s()})||l(()=>n.mkdir(fe,s(),{mode:fe===C&&S!==511?S&~n.umask:void 0}),x);return null},p=(x,v)=>{try{We(x,v)}catch(S){return S.exc}return null},h=Jt("uname_result","posix",["sysname","nodename","release","version","machine"]),b=Jt("terminal_size","os",["columns","lines"]),m=we("os",{name:"posix",sep:"/",altsep:null,extsep:".",pathsep:":",linesep:`
`,curdir:".",pardir:"..",devnull:"/dev/null",defpath:"/bin:/usr/bin",path:r,environ:f,error:k.OSError,F_OK:0,R_OK:4,W_OK:2,X_OK:1,O_RDONLY:0,O_WRONLY:1,O_RDWR:2,O_CREAT:64,O_EXCL:128,O_TRUNC:512,O_APPEND:1024,SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DirEntry:c,PathLike:qe("PathLike","os",{}),stat_result:dc([0,0,0,0,0,0,0,0,0,0]).cls,...Ne({getcwd:["",()=>e.cwd],chdir:["path /",([x])=>{let v=i(x),S=Ut(e,v);return S.t!=="d"&&We("ENOTDIR",v),l(()=>{if(!n.can(S,"x",s()))throw new jt("EACCES",v)},v),e.cwd=n.real(e.abs(v)),null}],listdir:["path=None",o(([x])=>se(d(i(x)).map(v=>v[0])))],scandir:["path=None",o(([x])=>Ge(u,{L:g(i(x))}))],walk:["top topdown=True onerror=None followlinks=False",o(([x,v,S,C])=>{let z=y(i(x),J(v),S,J(C));return new Se(()=>{let fe=z.next();return fe.done?F:fe.value},"generator")})],mkdir:["path mode=511 *",o(([x,v])=>{let S=i(x);return l(()=>n.mkdir(e.abs(S),s(),{mode:v===511?void 0:v&~n.umask}),S),null})],makedirs:["name mode=511 exist_ok=False",o(([x,v,S])=>_(i(x),J(S),v))],remove:["path *",o(([x])=>{let v=i(x);return l(()=>n.remove(e.abs(v),s()),v),null})],rmdir:["path *",o(([x])=>{let v=i(x);return l(()=>n.rmdir(e.abs(v),s()),v),null})],removedirs:["name",o(([x])=>{let v=i(x);return l(()=>n.rmdir(e.abs(v),s()),v),null})],rename:["src dst *",o(([x,v])=>{let S=i(x),C=i(v);return l(()=>{let z=n.get(e.abs(S),{who:s(),follow:!1}),fe=n.tryGet(e.abs(C));if(fe&&fe.t==="d"&&z.t!=="d")throw new jt("EISDIR",C);if(fe&&fe.t==="d"&&fe.c.size)throw new jt("ENOTEMPTY",C);n.move(e.abs(S),e.abs(C),s())},S,C),e.note?.("wrote",e.abs(C)),null})],stat:["path * dir_fd=None follow_symlinks=True",([x,,v])=>Di(e,Ut(e,i(x),J(v)))],lstat:["path *",([x])=>Di(e,Ut(e,i(x),!1))],access:["path mode *",([x,v])=>{let S=Wt(e,i(x));return S?[[4,"r"],[2,"w"],[1,"x"]].every(([C,z])=>!(v&C)||n.can(S,z,s())):!1}],chmod:["path mode *",([x,v])=>{let S=i(x);return Ut(e,S),l(()=>n.chmod(e.abs(S),Number(j(v))&4095,s()),S),null}],chown:["path uid gid *",([x,v,S])=>{let C=i(x);Ut(e,C);let z=Object.keys(e.users??{}).find(me=>e.users[me].uid===v),fe=Object.keys(e.users?._groups??{}).find(me=>e.users._groups[me]===S);return l(()=>n.chown(e.abs(C),z,fe,s()),C),null}],symlink:["src dst target_is_directory=False *",([x,v])=>(l(()=>n.link(i(x),e.abs(i(v)),s()),i(x),i(v)),null)],link:["src dst *",([x,v])=>(l(()=>n.link(e.abs(i(x)),e.abs(i(v)),s(),{hard:!0}),i(x),i(v)),null)],readlink:["path *",([x])=>{let v=Ut(e,i(x),!1);return v.t!=="l"&&We("EINVAL",i(x)),v.target}],utime:["path times=None *",([x,v])=>{let S=Ut(e,i(x));return S.m=v===null?n.now():Number(v.a[1].v??v.a[1])*1e3,null}],truncate:["path length",([x,v])=>{let S=Ut(e,i(x));return S.data=S.data.slice(0,v),null}],umask:["mask",([x])=>{let v=n.umask;return n.umask=x,v}],getpid:["",()=>e.pid],getppid:["",()=>2114],getuid:["",()=>s().uid??0],geteuid:["",()=>s().uid??0],getgid:["",()=>s().gid??s().uid??0],getegid:["",()=>s().gid??0],getgroups:["",()=>se((s().groups??[]).map(x=>uc(e,x)))],getlogin:["",()=>e.env.LOGNAME??s().name],cpu_count:["",()=>4],getloadavg:["",()=>Y(Z(.18),Z(.21),Z(.16))],urandom:["size /",([x])=>new V(e.random(Number(x)))],getrandom:["size flags=0",([x])=>new V(e.random(Number(x)))],getenv:["key default=None",([x,v])=>f.get(x)??v],putenv:["k v",([x,v])=>(e.env[x]=v,null)],unsetenv:["k",([x])=>(delete e.env[x],null)],uname:["",()=>h(["Linux",e.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],get_terminal_size:["fd=1",()=>(e.tty||We("ENOTTY"),b([e.cols,24]))],strerror:["code",([x])=>({1:"Operation not permitted",2:"No such file or directory",13:"Permission denied",17:"File exists",111:"Connection refused"})[x]??`Unknown error ${x}`],isatty:["fd",()=>e.tty],fspath:["path",([x])=>da(x)?x:lt(x,t)],fsencode:["p",([x])=>new V(Ft(lt(x,t)))],fsdecode:["p",([x])=>lt(x,t)],_exit:["status",([x])=>{throw e.atexit=[],new B(ke("SystemExit",x))}],kill:["pid sig /",([x,v])=>{let S=e.procs?.get?.(x);return S||We("ESRCH"),Number(j(v))===0||(S.user!==s().name&&s().name!=="root"&&We("EPERM"),S.kill?S.kill():e.procs.drop(x),e.note?.("killed",x)),null}],fork:["",()=>w("OSError","fork() is not part of this simulation")],getpgid:["pid",([x])=>x],abort:["",()=>w("SystemExit",134)],fsync:["fd",()=>null],close:["fd",()=>null],get_exec_path:["",()=>se((e.env.PATH??"").split(":"))],system:["command",function*([x]){return e.show(!0),(yield new Xe({promise:e.spawn(x,{shell:!0,live:!0})})).code<<8}],popen:["cmd mode=r",function*([x]){let v=yield new Xe({promise:e.spawn(x,{shell:!0})});return e.errOut(v.err),yield*t.callG(Ti,[v.out])}]})});return m.d.set("unlink",m.d.get("remove")),m.d.set("replace",m.d.get("rename")),m};xt.posix=(t,e)=>e.lib("os");xt.stat=()=>{let t={S_ISUID:2048,S_ISGID:1024,S_ISVTX:512,S_IRWXU:448,S_IRUSR:256,S_IWUSR:128,S_IXUSR:64,S_IRWXG:56,S_IRGRP:32,S_IWGRP:16,S_IXGRP:8,S_IRWXO:7,S_IROTH:4,S_IWOTH:2,S_IXOTH:1,S_IFDIR:16384,S_IFREG:32768,S_IFLNK:40960,ST_MODE:0,ST_SIZE:6,ST_MTIME:8},e=n=>["mode",([s])=>(s&61440)===n];return we("stat",{...t,...Ne({S_ISDIR:e(16384),S_ISREG:e(32768),S_ISLNK:e(40960),S_IMODE:["mode",([n])=>n&4095],S_IFMT:["mode",([n])=>n&61440],filemode:["mode",([n])=>{let s=(r,i,o,l,a)=>(n&r?"r":"-")+(n&i?"w":"-")+(n&l?n&o?a:a.toUpperCase():n&o?"x":"-");return({16384:"d",40960:"l",32768:"-"}[n&61440]??"?")+s(256,128,64,2048,"s")+s(32,16,8,1024,"s")+s(4,2,1,512,"t")}]})})};var Cr=t=>{let e="";for(let n=0;n<t.length;n++){let s=t[n];if(s==="*")e+="[\\s\\S]*";else if(s==="?")e+="[\\s\\S]";else if(s==="["){let r=n+1;for(t[r]==="!"&&r++,t[r]==="]"&&r++;r<t.length&&t[r]!=="]";)r++;if(r>=t.length)e+="\\[";else{let i=t.slice(n+1,r).replace(/\\/g,"\\\\");i[0]==="!"?i="^"+i.slice(1):i[0]==="^"&&(i="\\"+i),e+=`[${i}]`,n=r}}else e+=s.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}return new RegExp(`^${e}$`,"u")};xt.fnmatch=t=>we("fnmatch",Ne({fnmatch:["name pat",([e,n])=>Cr(n).test(e)],fnmatchcase:["name pat",([e,n])=>Cr(n).test(e)],filter:["names pat",([e,n])=>{let s=Cr(n);return se(t.arr(e).filter(r=>s.test(r)))}],translate:["pat",([e])=>`(?s:${Cr(e).source.slice(1,-1).replace(/\[\\s\\S\]\*/g,".*").replace(/\[\\s\\S\]/g,".")})\\Z`]}));function Qu(t,e,n,s=null,r=!1){let i=t.vfs,o=t.who,l=e.startsWith("/"),a=e.split("/").filter((_,p)=>_!==""||p===0&&l);l&&a.shift();let f=e.endsWith("/")&&e!=="/",c=_=>_.startsWith("/")?_:gt(_===""?".":_,s??t.cwd),u=_=>i.tryGet(c(_),{who:o}),d=_=>{try{return i.list(c(_),o)}catch{return[]}},g=[l?"/":""],y=(_,p)=>_===""||_.endsWith("/")?_+p:_+"/"+p;return a.forEach((_,p)=>{let h=p===a.length-1,b=[];for(let m of g){if(_==="**"&&n){let v=(S,C)=>{b.push(S);for(let[z,fe]of d(S)){if(z[0]==="."&&!r)continue;let me=y(S,z);fe.t==="d"?v(me,C+1):h&&b.push(me)}};v(m,0);continue}if(!/[*?[]/.test(_)){let v=y(m,_);u(v)&&b.push(v);continue}let x=Cr(_);for(let[v,S]of d(m))x.test(v)&&(v[0]!=="."||_[0]==="."||r)&&(h||(S.t==="l"?u(y(m,v))?.t:S.t)==="d")&&b.push(y(m,v))}g=b}),g=[...new Set(g)].filter(_=>_!==""),f?g.filter(_=>u(_)?.t==="d").map(_=>_+"/"):g}xt.glob=(t,e)=>{let n=([r,i,o,l])=>(e.reap(),Qu(e,lt(r,t),J(o),i===null?null:e.abs(lt(i,t)),J(l))),s="pathname * root_dir=None recursive=False include_hidden=False";return we("glob",Ne({glob:[s,r=>se(n(r))],iglob:[s,r=>t.iter(se(n(r)))],escape:["pathname",([r])=>r.replace(/[*?[]/g,"[$&]")]}))};xt.io=t=>we("io",{StringIO:Ti,BytesIO:Zo,TextIOWrapper:Fs,BufferedReader:xr,BufferedWriter:Ni,BufferedRandom:kr,UnsupportedOperation:us,open:t.builtins.get("open"),SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DEFAULT_BUFFER_SIZE:8192,TextIOBase:Fs,IOBase:k.object});var ed=Jt("struct_passwd","pwd",["pw_name","pw_passwd","pw_uid","pw_gid","pw_gecos","pw_dir","pw_shell"]),pc=(t,e)=>{try{return t.vfs.read(e).split(`
`).filter(Boolean).map(n=>n.split(":"))}catch{return[]}};xt.pwd=(t,e)=>{let n=()=>pc(e,"/etc/passwd").map(s=>ed([s[0],s[1],+s[2],+s[3],s[4],s[5],s[6]]));return we("pwd",Ne({getpwall:["",()=>se(n())],getpwnam:["name",([s])=>n().find(r=>r.a[0]===s)??w("KeyError",`getpwnam(): name not found: ${W(s)}`)],getpwuid:["uid",([s])=>n().find(r=>r.a[2]===s)??w("KeyError",`getpwuid(): uid not found: ${s}`)]}))};var td=Jt("struct_group","grp",["gr_name","gr_passwd","gr_gid","gr_mem"]);xt.grp=(t,e)=>{let n=()=>pc(e,"/etc/group").map(s=>td([s[0],s[1],+s[2],se((s[3]??"").split(",").filter(Boolean))]));return we("grp",Ne({getgrall:["",()=>se(n())],getgrnam:["name",([s])=>n().find(r=>r.a[0]===s)??w("KeyError",`getgrnam(): name not found: ${W(s)}`)],getgrgid:["id",([s])=>n().find(r=>r.a[2]===s)??w("KeyError",`getgrgid(): gid not found: ${s}`)]}))};xt.getpass=(t,e)=>we("getpass",{GetPassWarning:Lt("GetPassWarning","getpass",k.UserWarning),...Ne({getuser:["",()=>e.env.LOGNAME??e.env.USER??e.who.name],getpass:["prompt='Password: ' stream=None",function*([n]){if(!e.ask){let r=e.sys.d.get("stdin");return e.errOut(n),String(yield*t.callG(t.getattr(r,"readline"),[])).replace(/\n$/,"")}e.show(!0);let s=yield new Xe({promise:e.ask(n,{secret:!0})});return s===null&&w("EOFError"),s}]})});xt.platform=(t,e)=>{let n=Jt("uname_result","platform",["system","node","release","version","machine"]);return we("platform",Ne({system:["",()=>"Linux"],node:["",()=>e.host??"files01"],release:["",()=>"6.8.0-49-generic"],version:["",()=>"#49-Ubuntu SMP PREEMPT_DYNAMIC"],machine:["",()=>"x86_64"],processor:["",()=>"x86_64"],architecture:["",()=>Y("64bit","ELF")],platform:["aliased=False terse=False",()=>"Linux-6.8.0-49-generic-x86_64-with-glibc2.39"],python_version:["",()=>"3.12.3"],python_implementation:["",()=>"CPython"],uname:["",()=>n(["Linux",e.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],freedesktop_os_release:["",()=>yr({NAME:"Ubuntu",VERSION_ID:"24.04",ID:"ubuntu",PRETTY_NAME:"Ubuntu 24.04.1 LTS"})]}))};xt.signal=(t,e)=>we("signal",{...{SIGHUP:1,SIGINT:2,SIGQUIT:3,SIGKILL:9,SIGUSR1:10,SIGUSR2:12,SIGPIPE:13,SIGALRM:14,SIGTERM:15,SIGCHLD:17,SIGCONT:18,SIGSTOP:19},SIG_DFL:0,SIG_IGN:1,...Ne({signal:["signalnum handler",([s,r])=>((e.sig??={})[s]=r,0)],getsignal:["n",([s])=>e.sig?.[s]??0],alarm:["s",()=>0],pause:["",function*(){return yield new Xe({until:e.now()+1e9}),null}]})});xt._subprocess=(t,e)=>we("_subprocess",Ne({run:["args shell stdin cwd env",function*([n,s,r,i,o]){e.show(!0);let l=typeof j(n)=="string"?null:t.arr(n).map(u=>lt(u,t)),a={};if(o!==null)for(let[u,d]of o.items())a[u]=d;let f=r===null?null:In(r.b,"utf-8","replace"),c=yield new Xe({promise:e.spawn(J(s)?j(n)??l[0]:l??[j(n)],{shell:J(s),stdin:f,cwd:i===null?null:e.abs(lt(i,t)),env:o===null?null:a})});return c.missing?Y(null,c.missing,null):Y(c.code,new V(Ft(c.out)),new V(Ft(c.err)))}]}));xt.shlex_quote=null;delete xt.shlex_quote;xt.readline=(t,e)=>we("readline",Ne({parse_and_bind:["s",()=>null],set_completer:["f=None",()=>null],add_history:["s",()=>null],get_history_length:["",()=>0],read_history_file:["f=None",()=>null],write_history_file:["f=None",()=>null],set_history_length:["n",()=>null]}));xt._shutil=(t,e)=>we("_shutil",Ne({copyfile:["a b keep",([n,s,r])=>{let i=lt(n,t),o=lt(s,t);e.reap();let l=Ut(e,i);if(l.t==="d"&&We("EISDIR",i),Wt(e,o)?.t==="d"&&(r===0&&We("EISDIR",o),o=Gs([o,ua(i)])),Jn(()=>{if(!e.vfs.can(l,"r",e.who))throw new jt("EACCES",i)},i),Jn(()=>e.vfs.copy(e.abs(i),e.abs(o),e.who,r===2),o),r>=1){let a=e.vfs.get(e.abs(o));(a.u===e.who.name||e.who.name==="root")&&(a.mode=l.mode),r===2&&(a.m=l.m)}return e.note?.("wrote",e.abs(o)),o}],rmtree:["p",([n])=>{let s=lt(n,t),r=Ut(e,s,!1);return r.t==="l"&&w("OSError","Cannot call rmtree on a symbolic link"),r.t!=="d"&&We("ENOTDIR",s),Jn(()=>e.vfs.remove(e.abs(s),e.who,{recursive:!0}),s),null}],tree:["a b",([n,s])=>{let r=lt(n,t),i=lt(s,t);return Ut(e,r),Wt(e,i)&&We("EEXIST",i),Jn(()=>e.vfs.copy(e.abs(r),e.abs(i),e.who,!0),i),i}],usage:["p",()=>Y(31526391808,12884901888,18641489920)]}));var hc=xt;var ha={},Zn=(t,e)=>{let n=new Uint8Array(t.length+e.length);return n.set(t),n.set(e,t.length),n},zi=t=>new TextEncoder().encode(t),pa=Lt("gaierror","socket",k.OSError),_c=t=>{let e=k.OSError.alloc(pa,/\.(lab|local)$/.test(t)||!t.includes(".")?[-2,"Name or service not known"]:[-3,"Temporary failure in name resolution"]);throw new B(e)},Ui=t=>t===null?null:bt(j(t))*1e3;ha.socket=(t,e)=>{let n=e.lan,s={AF_INET:["AddressFamily",2],AF_INET6:["AddressFamily",10],AF_UNIX:["AddressFamily",1],SOCK_STREAM:["SocketKind",1],SOCK_DGRAM:["SocketKind",2],SOCK_RAW:["SocketKind",3]},r={};for(let[m,[x,v]]of Object.entries(s)){let S=new _e(new(Object.getPrototypeOf(k.int)).constructor(x,[k.int],{mod:"socket"}));S.v=v,S.rep=()=>`<${x}.${m}: ${v}>`,r[m]=S}let i=(m,x)=>{m instanceof G||w("TypeError",`${x}(): AF_INET address must be tuple, not ${R(m)}`),m.a.length!==2&&w("TypeError",`${x}(): AF_INET address must be a pair (host, port)`);let[v,S]=m.a.map(j);return typeof v!="string"&&w("TypeError",`${x}: str, bytes or bytearray expected, not ${R(v)}`),de(S)||w("TypeError",`'${R(S)}' object cannot be interpreted as an integer`),(S<0||S>65535)&&w("OverflowError",`${x}(): port must be 0-65535.`),[v,Number(S)]},o=m=>n?.resolve(m)??_c(m),l=null,a=e.listeners??=new Map,f=function*(m,x){m.closed&&We("EBADF");let[v,S]=i(x,"connect"),C=a.get(S);if(C&&/^(localhost|127\.|10\.20\.4\.17|files01)/.test(v)){let Ee=h(r.AF_INET,r.SOCK_STREAM);return Ee.peerS=m,m.peerS=Ee,Ee.on=m.on=!0,m.laddr=["127.0.0.1",n.eph++],m.raddr=["127.0.0.1",S],Ee.laddr=m.raddr,Ee.raddr=m.laddr,C.wait.push(Ee),0}let z=o(v),fe=n.knock(z,S);m.peer=[z,S],m.raddr=[z,S],m.laddr=[/^127/.test(z)?"127.0.0.1":"10.20.4.17",n.eph++];let me=function*(Ee){yield new Xe({until:e.now()+Ee})};if(fe==="drop")return yield*me(m.t??13e4),m.t===null?110:-1;if(fe==="noroute")return m.t!==null&&m.t<3e3?(yield*me(m.t),-1):(yield*me(3060),113);if(yield*me(fe==="open"?6:2),fe==="closed")return 111;m.on=!0;let Ke=n.service(z,S);return m.srv=Ke,m.in=Ke.banner?ot(Ke.banner):new Uint8Array(0),0},c=(m,x)=>{let v;try{m===-1&&w("TimeoutError","timed out"),We({110:"ETIMEDOUT",111:"ECONNREFUSED",113:"EHOSTUNREACH"}[m])}catch(S){v=S}throw x&&Rt(v,[["socket.py",852,"create_connection","raise exceptions[0]"],["socket.py",837,"create_connection","sock.connect(sa)"]]),v},u=m=>{let x=m.srv;if(x.echo){m.in=Zn(m.in,m.out),m.out=new Uint8Array(0);return}if(x.ftp){let M=He(m.out),pe;for(;(pe=M.indexOf(`
`))>=0;){let Pe=M.slice(0,pe).trim();M=M.slice(pe+1);let $=Pe.split(" ")[0].toUpperCase();m.in=Zn(m.in,zi({USER:`331 Please specify the password.\r
`,PASS:`530 Login incorrect.\r
`,QUIT:`221 Goodbye.\r
`,SYST:`215 UNIX Type: L8\r
`}[$]??`530 Please login with USER and PASS.\r
`)),$==="QUIT"&&(m.eof=!0)}m.out=ot(M);return}if(!x.http){x.banner&&m.out.length>4&&(m.in=Zn(m.in,zi(`Invalid SSH identification string.\r
`)),m.eof=!0,m.out=new Uint8Array(0));return}let v=He(m.out),S=v.indexOf(`\r
\r
`);if(S<0)return;let[C,...z]=v.slice(0,S).split(`\r
`),fe=z.map(M=>{let pe=M.indexOf(":");return[M.slice(0,pe).trim(),M.slice(pe+1).trim()]}),me=+(fe.find(([M])=>M.toLowerCase()==="content-length")?.[1]??0);if(v.length<S+4+me)return;let Ke=/^([A-Z]+) (\S+) HTTP\/1\.[01]$/.exec(C);m.out=m.out.slice(S+4+me);let Ee=Ke&&n.answer(...m.peer,{method:Ke[1],path:Ke[2].replace(/^http:\/\/[^/]+/,"")||"/",headers:fe,body:v.slice(S+4,S+4+me)});Ke&&/1\.1$/.test(C)&&!fe.some(([M])=>M.toLowerCase()==="host")&&(Ee=null),Ee??={status:400,reason:"Bad Request",headers:[["Server","nginx/1.24.0 (Ubuntu)"],["Connection","close"]],body:`<html>\r
<head><title>400 Bad Request</title></head>\r
</html>\r
`};let Q=!Ke||/1\.0$/.test(C)||fe.some(([M,pe])=>M.toLowerCase()==="connection"&&pe==="close"),oe=zi(`HTTP/1.1 ${Ee.status} ${Ee.reason}\r
${Ee.headers.map(([M,pe])=>`${M}: ${M==="Connection"&&Q?"close":pe}\r
`).join("")}\r
${Ee.body}`);if(Ee.delay){m.late={at:e.now()+Ee.delay,raw:oe,close:Q};return}m.in=Zn(m.in,oe),Q&&(m.eof=!0)},d=function*(m,x){if(m.closed&&We("EBADF"),m.peerS?(yield new Xe({ready:()=>m.in.length>0||m.eof,until:m.t===null?void 0:e.now()+m.t,val:!1}))===!1&&w("TimeoutError","timed out"):m.on||We("ENOTCONN"),!m.in.length&&m.late){let S=m.late;m.t!==null&&e.now()+m.t<S.at&&(yield new Xe({until:e.now()+m.t}),w("TimeoutError","timed out")),yield new Xe({until:S.at}),m.in=Zn(m.in,S.raw),m.eof=S.close,m.late=null}if(!m.in.length){if(m.eof||m.srv?.shut)return new Uint8Array(0);yield new Xe({until:e.now()+(m.t??1e8)}),w("TimeoutError","timed out")}let v=m.in.slice(0,x);return m.in=m.in.slice(v.length),v},g=m=>(m instanceof V||m instanceof he||w("TypeError",`a bytes-like object is required, not '${R(m)}'`),m.b),y=(m,x)=>{if(m.closed&&We("EBADF"),m.peerS){m.peerS.in=Zn(m.peerS.in,x);return}m.on||We("EPIPE"),m.out=Zn(m.out,x),u(m)},_=qe("socket","socket",{free:!0,make:["family=2 type=1 proto=0 fileno=None",([m,x])=>h(m,x)],m:{connect:["address",function*([m,x]){let v=yield*f(m,x);return v&&c(v),null}],connect_ex:["address",function*([m,x]){let v=yield*f(m,x);return v===-1?11:v}],settimeout:["value",([m,x])=>{let v=Ui(x);return v!==null&&v<0&&w("ValueError","Timeout value out of range"),m.t=v,null}],gettimeout:["",([m])=>m.t===null?null:new k.float.pyf(m.t/1e3)],setblocking:["f",([m,x])=>(m.t=J(x)?null:0,null)],setsockopt:["a b c=None",()=>null],getsockopt:["a b",()=>0],send:["data flags=0",([m,x])=>(y(m,g(x)),x.b.length)],sendall:["data flags=0",([m,x])=>(y(m,g(x)),null)],sendto:["data a b=None",([m,x,v])=>(i(v,"sendto"),g(x).length)],recv:["bufsize flags=0",function*([m,x]){return new V(yield*d(m,Number(x)))}],recvfrom:["bufsize flags=0",function*([m,x]){return Y(new V(yield*d(m,Number(x))),Y(...m.raddr??["0.0.0.0",0]))}],close:["",([m])=>(p(m),null)],shutdown:["how",([m])=>(m.on||We("ENOTCONN"),m.peerS&&(m.peerS.eof=!0),null)],fileno:["",([m])=>m.closed?-1:3],getpeername:["",([m])=>m.on?Y(...m.raddr):We("ENOTCONN")],getsockname:["",([m])=>Y(...m.laddr??["0.0.0.0",0])],__enter__:["",([m])=>m],__exit__:["*a",([m])=>(p(m),null)],bind:["address",([m,x])=>{let[v,S]=i(x,"bind");return S<1024&&S&&e.who.name!=="root"&&We("EACCES"),(a.has(S)||(e.lan.m?.net?.listen??[]).some(C=>C.port===S))&&We("EADDRINUSE"),m.laddr=[v||"0.0.0.0",S||n.eph++],null}],listen:["backlog=0",([m])=>(m.wait=[],a.set(m.laddr[1],m),null)],accept:["",function*([m]){m.wait||We("EINVAL"),(yield new Xe({ready:()=>m.wait.length>0||m.closed,until:m.t===null?void 0:e.now()+m.t,val:!1}))===!1&&w("TimeoutError","timed out"),m.closed&&We("EBADF");let v=m.wait.shift();return Y(v,Y(...v.raddr))}],makefile:["mode='r' buffering=None **kw",function*([m,x]){let v=t.modules.get("io")??e.lib("io"),S=t.callSync(v.d.get(x.includes("b")?"BytesIO":"StringIO"),[]);S.pull=m;let C=new Uint8Array(0);for(;!(!m.in.length&&!m.eof);){let z=yield*d(m,65536);if(!z.length)break;C=Zn(C,z)}return x.includes("b")?S.b=C:S.s=new TextDecoder().decode(C),S}]},get:{family:m=>m.f,type:m=>m.k,proto:()=>0,timeout:m=>m.t===null?null:m.t/1e3}}),p=m=>{m.closed||(m.closed=!0,m.wait&&a.delete(m.laddr[1]),m.peerS&&(m.peerS.eof=!0))},h=(m,x)=>{let v=Ge(_,{f:m,k:x,t:l,in:new Uint8Array(0),out:new Uint8Array(0),on:!1});return v.rep=()=>`<socket.socket ${v.closed?"[closed] fd=-1":"fd=3"}, family=${m.v??m}, type=${x.v??x}, proto=0${v.laddr?`, laddr=('${v.laddr[0]}', ${v.laddr[1]})`:v.closed?"":", laddr=('0.0.0.0', 0)"}${v.on&&!v.closed?`, raddr=('${v.raddr[0]}', ${v.raddr[1]})`:""}>`,v},b={ftp:21,ssh:22,telnet:23,smtp:25,domain:53,http:80,pop3:110,ntp:123,imap2:143,snmp:161,ldap:389,https:443,"microsoft-ds":445,submission:587,ldaps:636,rsync:873,imaps:993,"ms-sql-s":1433,mysql:3306,"ms-wbt-server":3389,postgresql:5432,"http-alt":8080,redis:6379};return we("socket",{...r,socket:_,error:k.OSError,timeout:k.TimeoutError,gaierror:pa,herror:Lt("herror","socket",k.OSError),SOL_SOCKET:1,SO_REUSEADDR:2,SO_KEEPALIVE:9,SHUT_RD:0,SHUT_WR:1,SHUT_RDWR:2,IPPROTO_TCP:6,INADDR_ANY:0,SOMAXCONN:4096,has_ipv6:!0,AI_PASSIVE:1,...Ne({create_connection:["address timeout=-1 source_address=None *",function*([m,x]){let v=h(r.AF_INET,r.SOCK_STREAM);x!==-1&&(v.t=Ui(x));let S;try{S=yield*f(v,m)}catch(C){throw C instanceof B&&C.exc.cls===pa&&Rt(C,[["socket.py",828,"create_connection","for res in getaddrinfo(host, port, 0, SOCK_STREAM):","getaddrinfo(host, port, 0, SOCK_STREAM)"],["socket.py",963,"getaddrinfo","for res in _socket.getaddrinfo(host, port, family, type, proto, flags):","_socket.getaddrinfo(host, port, family, type, proto, flags)"]]),C}return S&&c(S,!0),v}],gethostbyname:["hostname",([m])=>o(m)],gethostbyaddr:["ip",([m])=>{let x=n.name(o(m));if(!x)throw new B(k.OSError.alloc(t.modules.get("socket").d.get("herror"),[1,"Unknown host"]));return Y(x+".harbourline.lab",se([x]),se([m]))}],getaddrinfo:["host port family=0 type=0 proto=0 flags=0",([m,x])=>{let v=o(m);return se([Y(r.AF_INET,r.SOCK_STREAM,6,"",Y(v,x===null?0:Number(x)))])}],gethostname:["",()=>e.host??"files01"],getfqdn:["name=''",([m])=>m?n.name(m)?n.name(m)+".harbourline.lab":m:(e.host??"files01")+".harbourline.lab"],getservbyport:["port protocolname=None",([m])=>{let x=Object.keys(b).find(v=>b[v]===m);return x||w("OSError","port/proto not found"),x}],getservbyname:["servicename protocolname=None",([m])=>b[m]??w("OSError","service/proto not found")],setdefaulttimeout:["t",([m])=>(l=Ui(m),null)],getdefaulttimeout:["",()=>l===null?null:l/1e3],inet_aton:["s",([m])=>{let x=/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(m);return(!x||x.slice(1).some(v=>+v>255))&&w("OSError","illegal IP address string passed to inet_aton"),new V(Uint8Array.from(x.slice(1),Number))}],inet_ntoa:["b",([m])=>(m.b.length!==4&&w("OSError","packed IP wrong length"),[...m.b].join("."))],htons:["n",([m])=>(m&255)<<8|m>>8],ntohs:["n",([m])=>(m&255)<<8|m>>8],socketpair:["",()=>{let m=h(r.AF_UNIX,r.SOCK_STREAM),x=h(r.AF_UNIX,r.SOCK_STREAM);return m.peerS=x,x.peerS=m,m.on=x.on=!0,Y(m,x)}]})})};k.float.pyf=class{constructor(t){return k.float.make.f([t],null,null)}};ha._http=(t,e)=>we("_http",Ne({request:["method host port path headers body timeout tls",function*([n,s,r,i,o,l,a,f]){let c=e.lan,u=c?.resolve(s)??_c(s),d=Ui(a),g=c.knock(u,r),y=h=>new Xe({until:e.now()+h});(g==="drop"||g==="noroute"&&d!==null&&d<3e3)&&(yield y(d??13e4),d===null&&We("ETIMEDOUT"),w("TimeoutError","timed out")),g==="noroute"&&(yield y(3060),We("EHOSTUNREACH")),yield y(4),g==="closed"&&We("ECONNREFUSED");let _=c.service(u,r);if(!_.http)return Y("bad",_.banner??"");if(!!_.tls!==J(f))return Y(J(f)?"notls":"tls","");let p=c.answer(u,r,{method:n,path:i,headers:o.a.map(h=>h.a.map(String)),body:l===null?"":He(l.b)});return p.delay&&(d!==null&&d<p.delay&&(yield y(d),w("TimeoutError","read timed out")),yield y(p.delay)),yield y(8),Y(p.status,p.reason,se(p.headers.map(([h,b])=>Y(h,b))),new V(zi(p.body)))}]}));var mc=ha;var Vs={...yf,...oc,...hc,...mc,re:Tf};for(let[t,e]of Object.entries({...ac,...lc}))Vs[t]={py:e};sf(W);var Ks="3.12.3",Ws="/usr/lib/python3.12",nd=Jt("version_info","sys",["major","minor","micro","releaselevel","serial"]),xn=class extends Error{},hs=class{constructor(e){Object.assign(this,{env:{},argv:[""],stdin:null,tty:!1,out1:null,user:"learner",strict:!1,cols:80},e),this.files=new Set,this.buf="",this.pend="",this.shift=0,this.vm=new ui(this),this.atexit=[],this.pid=e.pid??4e3+Math.floor(Math.random()*900),this.hooks={};let n=this.vm;n.builtins=tf(),n.biMod=new Ue("builtins",n.builtins),n.importG=(s,r,i,o)=>this.importG(s,r,i,o),n.modules.set("builtins",n.biMod),n.builtins.set("open",this.openFn()),n.seed=Math.floor(Math.random()*1e9),n.onThreadErr=s=>{Oe(s.err.exc.cls,k.SystemExit)||this.errOut(`Exception in thread ${s.name??"Thread-1"}:
`+sn(n,s.err.exc))},this.makeSys()}now(){return(this.virtual?0:performance.now())+this.shift}clock(){return(this.wall?this.wall():Date.now())+(this.virtual?this.shift:0)}isInterrupt(e){return e instanceof hn}async pause(e){try{await(this.wait?this.wait(e):new Promise(n=>setTimeout(n,e)))}catch(n){throw n instanceof hn&&(this.cut=!0),n}finally{this.job&&this.cut&&(this.job.aborted=!1,this.cut=!1,this.int=!0)}}async tick(){if(this.show(),this.limit&&++this.ticks>this.limit)throw new xn("time");await this.pause(0)}async idle(e,n){if(this.show(),this.virtual&&e!==1/0){if(this.shift=Math.max(this.shift,e),this.shift>36e5)throw new xn("time");return}let s=e===1/0?1e9:Math.max(0,e-this.now());if(!n.length)return this.pause(Math.min(s,6e4));let r,i=new Promise(o=>{r=o});this.poke=r,await(s<1e9?Promise.race([i,this.pause(s)]):this.watch(i))}async watch(e){let n=this.job;if(!n)return e;let s,r=new Promise((i,o)=>{s={reject:o},n.waiters.add(s)});try{return await Promise.race([e,r])}catch(i){throw i instanceof hn&&(n.aborted=!1,this.int=!0),i}finally{n.waiters.delete(s)}}out(e){if(this.buf+=e,this.maxout&&(this.count=(this.count??0)+e.length)>this.maxout)throw new xn("output");this.buf.length>6e4&&this.show()}show(e=!this.tty){if(!this.buf)return;let n=this.buf;if(e)this.buf="";else{let s=n.lastIndexOf(`
`);if(s<0)return;this.buf=n.slice(s+1),n=n.slice(0,s+1)}this.write(n)}flushOut(){this.show(!0)}errOut(e){this.show(!0),(this.writeErr??this.write)(e)}warn=(e,n,s)=>{let r=s.split(`
`);for(let i of e){let o=`${n}:${i.l}:${i.m}`;this.vm.warned.has(o)||(this.vm.warned.add(o),this.errOut(`${n}:${i.l}: ${i.k??"SyntaxWarning"}: ${i.m}
${r[i.l-1]?.trim()?"  "+r[i.l-1].trim()+`
`:""}`))}};hashes(){return Mi}parseExpr(e){try{return Fn(e.trim(),{mode:"eval"})}catch(n){throw n instanceof et?br(n,"<unknown>",e):n}}abs(e){return gt(e,this.cwd)}save(e,n,{append:s,node:r,bytes:i,enc:o,shown:l}){try{if(i){let a=Ei(n);this.vfs.write(e,a.data,this.who,{bin:a.bin})}else if(s&&!r?.bin)this.vfs.write(e,n,this.who,{append:!0});else if(/^utf-?8$/i.test(o??"utf-8"))this.vfs.write(e,s?r.data+n:n,this.who);else{let a=Ei(gc(n,o));this.vfs.write(e,a.data,this.who,{bin:a.bin})}}catch(a){if(a instanceof jt){let{oserr:f}=Bi;f(a.code,l)}throw a}this.note?.("wrote",e)}reap(){if(!this.files.size)return;let e=new Set,n=(s,r)=>{s===null||typeof s!="object"||e.has(s)||(e.add(s),!(r>3||e.size>2e4)&&(s instanceof ue||s instanceof G?s.a.forEach(i=>n(i,r+1)):s instanceof D?s.vals().forEach(i=>n(i,r+1)):s instanceof Ae?n(s.self,r):s.d instanceof D&&!(s instanceof H)&&n(s.d,r+1)))};for(let s of this.vm.threads)for(let r=s.f;r;r=r.back){if(r.L?.forEach(i=>n(i,0)),r.C?.forEach(i=>n(i?.v,0)),r.G)for(let i of r.G.vals())n(i,0);if(r.N)for(let i of r.N.vals())n(i,0);for(let i=0;i<Math.min(r.sp??0,r.S?.length??0);i++)n(r.S[i],0)}for(let s of[...this.files])e.has(s)||(s.flush(),s.closed=!0,this.files.delete(s))}random(e,n){let s=new Uint8Array(e);return n||crypto.getRandomValues(s),s}openFn(){return at("open","file mode=r buffering=-1 encoding=None errors=None newline=None closefd=True opener=None",(e,n)=>Bi.open(n,e))}makeSys(){let e=this.vm,n=this,s=we("sys",{},"This module provides access to some objects used or maintained by the interpreter."),r=this.sys=s,i=p=>h=>{p(h)},o=this.stdin,l=this.ask?function*(p){n.show(!1);let h=n.buf+p;n.buf="";let b;return b=yield new Xe({promise:n.ask(h)}),b??null}:null,a=Si(this,"stdin",0,{text:o??"",tty:this.tty&&o===null,askLine:o===null?l:null,rawB:this.stdinB??null}),f=Si(this,"stdout",1,{sink:i(p=>this.out(p)),tty:this.tty}),c=Si(this,"stderr",2,{sink:i(p=>this.errOut(p)),tty:this.tty});c.flush=()=>{};let[u,d,g]=Ks.split(".").map(Number),y=Ge(qe("flags","sys",{get:{interactive:()=>0,optimize:()=>0,dont_write_bytecode:()=>0,utf8_mode:()=>0,no_user_site:()=>0,ignore_environment:()=>0,verbose:()=>0,dev_mode:()=>!1}})),_=p=>{let h=j(p);if(typeof h=="string")return(/^[\x00-\x7f]*$/.test(h)?49:/^[\x00-\xff]*$/.test(h)?73:74)+h.length*(/^[\x00-\xff]*$/.test(h)?1:/[\ud800-\udfff]/.test(h)?4:2);if(typeof h=="number")return h===0?28:28+4*Math.max(0,Math.ceil(Math.log2(Math.abs(h)+1)/30)-1);if(typeof h=="bigint")return 24+4*Math.ceil((h<0n?-h:h).toString(2).length/30);if(typeof h=="boolean")return 28;if(h===null)return 16;if(h instanceof ce)return 24;if(h instanceof ue)return 56+8*h.a.length+(h.a.length&&h.a.length%2?8:0);if(h instanceof G)return 40+8*h.a.length;if(h instanceof V)return 33+h.b.length;if(h instanceof D){if(!h.size)return 64;let b=8;for(;b*2/3<h.size;)b*=2;return b===8?h.size<=5?184:352:64+b*(b<256?1:2)+24*Math.floor(b*2/3)}if(h instanceof le){let b=8;for(;b*3/5<h.size;)b*=4;return b===8?216:200+16*b}return 56};wi(s,{argv:se([...this.argv]),path:e.path,modules:e.modules,version:`${Ks} (main, Nov  6 2026, 18:32:19) [GCC 13.3.0]`,version_info:nd([u,d,g,"final",0],{rep:()=>`sys.version_info(major=${u}, minor=${d}, micro=${g}, releaselevel='final', serial=0)`}),hexversion:51119088,platform:"linux",byteorder:"little",maxsize:9223372036854775807n,maxunicode:1114111,executable:"/usr/bin/python3",prefix:"/usr",base_prefix:"/usr",exec_prefix:"/usr",stdin:a,stdout:f,stderr:c,__stdin__:a,__stdout__:f,__stderr__:c,flags:y,dont_write_bytecode:!1,ps1:void 0,api_version:1013,stdlib_module_names:le.from([...bi],!0),builtin_module_names:Y("builtins","sys","time"),warnoptions:se([]),orig_argv:se(["python3",...this.argv]),...Ne({exit:["status=None /",([p])=>{throw new B(ke("SystemExit",p))}],getsizeof:["object default=0",([p])=>_(p)],getrecursionlimit:["",()=>e.maxdepth],setrecursionlimit:["limit /",([p])=>(p<1&&w("ValueError","recursion limit must be greater or equal than 1"),e.maxdepth=Math.min(Number(p),2e4),null)],getdefaultencoding:["",()=>"utf-8"],getfilesystemencoding:["",()=>"utf-8"],intern:["s",([p])=>p],getrefcount:["o",()=>2],set_int_max_str_digits:["n",()=>null],get_int_max_str_digits:["",()=>4300],settrace:["f",()=>null],setprofile:["f",()=>null],exc_info:["",()=>{let p=e.handled(e.th.f);return p?Y(p.cls,p,p.tb?new Qt(p.tb):null):Y(null,null,null)}],exception:["",()=>e.handled(e.th.f)],_getframe:["depth=0",([p])=>{let h=bn(e);for(;p>0&&h;p--)h=h.back;return Bi.frame(h)}],displayhook:["value",([p])=>(p!==null&&(e.builtins.set("_",p),this.out(W(p)+`
`)),null)],excepthook:["exctype value traceback",([,p])=>(this.errOut(sn(e,p)),null)],breakpointhook:["*a **k",()=>null],is_finalizing:["",()=>!1]})}),r.d.del("ps1"),e.modules.set("sys",s),this.hook0=s.d.get("excepthook")}setPath(e){let n=(this.env.PYTHONPATH??"").split(":").filter(Boolean);this.vm.path.a=[e,...n,"/usr/lib/python312.zip",Ws,Ws+"/lib-dynload",...this.venv?[this.venv+"/lib/python3.12/site-packages"]:["/usr/local/lib/python3.12/dist-packages","/usr/lib/python3/dist-packages"]].filter(s=>s!==null)}*importG(e,n,s,r){let i=this.vm;if(n){let f=r.get("__package__")??(r.get("__path__")?r.get("__name__"):String(r.get("__name__")??"").split(".").slice(0,-1).join("."));f||w("ImportError","attempted relative import with no known parent package");let c=f.split(".");n-1>=c.length&&w("ImportError","attempted relative import beyond top-level package");let u=c.slice(0,c.length-n+1).join(".");e=e?`${u}.${e}`:u}e||w("ValueError","Empty module name");let o=e.split("."),l=null,a="";for(let f of o){let c=l;if(a=a?a+"."+f:f,l=i.modules.get(a),l===void 0&&(l=yield*this.load(a,f,c),c&&c.d.set(f,i.modules.get(a)??l)),l===null)throw this.nomod(a,`import of ${a} halted; None in sys.modules`)}if(s){for(let f of s)if(f!=="*"&&l instanceof Ue&&!l.d.has(f)&&(l.d.has("__path__")||l.lazy?.includes(f))){let c=`${e}.${f}`;if(i.modules.get(c)===void 0)try{let u=yield*this.load(c,f,l);l.d.set(f,i.modules.get(c)??u)}catch(u){if(!(u instanceof B)||u.exc.mn!==c)throw u}}return l}return n?l:i.modules.get(o[0])}nomod(e,n){let s=ke("ModuleNotFoundError",n??`No module named ${W(e)}`);return s.mn=e,new B(s)}find(e,n){let s=this.vfs,r=this.who;for(let i of n){let o=(i===""?this.cwd:gt(i,this.cwd))+"/"+e,l=s.tryGet(o,{who:r});if(l?.t==="d"&&s.tryGet(o+"/__init__.py",{who:r}))return{file:o+"/__init__.py",pkg:o};if(s.tryGet(o+".py",{who:r})?.t==="f")return{file:o+".py"};if(l?.t==="d")return{pkg:o,ns:!0}}return null}useVenv(e){this.venv=e;let n=this.sys.d;n.set("prefix",e),n.set("exec_prefix",e),n.set("executable",e+"/bin/python3")}third(e){let n=this.lib(e),s="/usr/lib/python3/dist-packages",r=null;if(this.venv&&(s=this.venv+"/lib/python3.12/site-packages",r=this.vfs.tryGet(s)?.c&&[...this.vfs.tryGet(s).c.keys()].map(i=>/^requests-([\d.]+)\.dist-info$/.exec(i)).find(Boolean)?.[1],!r))throw this.vm.modules.del(e),this.nomod(e);return n.d.set("__file__",`${s}/${e}/__init__.py`),r&&n.d.set("__version__",r),n}*load(e,n,s){let r=this.vm,i=null;if(s){if(Vs[e])return this.lib(e);let c=s.d.get("__path__");if(!c)throw this.nomod(e,`No module named ${W(e)}; ${W(s.name==="posixpath"?"os.path":s.name)} is not a package`);i=this.find(n,r.arr(c))}else{if(["time","math","itertools","_thread","marshal"].includes(e))return this.lib(e);let c=r.arr(r.path).map(String),u=c.indexOf(Ws);if(i=this.find(e,u<0?c:c.slice(0,u)),i?.ns&&Vs[e]&&(i=null),!i&&e==="requests"&&u>=0)return this.third(e);if(!i&&Vs[e]&&u>=0)return this.lib(e);!i&&u>=0&&(i=this.find(e,c.slice(u)))}if(!i){if(!s&&bi.has(e)){let c=this.nomod(e);throw c.exc.args=[`No module named ${W(e)}`],(c.exc.notes??=se([])).a.push("(Python has this module, but this simulation does not.)"),c}throw this.nomod(e)}let o=new Ue(e),l=o.d;if(i.ns)return l.set("__path__",se([i.pkg])),r.modules.set(e,o),o;l.set("__file__",i.file),l.set("__package__",i.pkg?e:e.split(".").slice(0,-1).join(".")),i.pkg&&l.set("__path__",se([i.pkg])),l.set("__builtins__",r.biMod);let a=this.vfs.read(i.file,this.who);this.note?.("read",i.file),this.note?.("pyimport",e);let f=$t(a,i.file,{warn:this.warn});o.loading=!0,r.modules.set(e,o),this.cache(i.file);try{yield*jn(r,f,l,l)}catch(c){throw r.modules.del(e),c}return o.loading=!1,r.modules.get(e)??o}cache(e){if(this.virtual)return;let n=pn(e)+"/__pycache__";try{let s=this.who;this.vfs.tryGet(n)||this.vfs.mkdir(n,s),this.vfs.write(`${n}/${Ye(e).replace(/\.py$/,"")}.cpython-312.pyc`,`Ë\r\r
\0\0\0\0simulated bytecode`,s,{bin:!0})}catch{}}lib(e){let n=this.vm,s=Vs[e],r;if(typeof s=="function")r=s(n,this),n.modules.set(e,r);else{r=new Ue(e),r.d.set("__builtins__",n.biMod),r.d.set("__file__",`${Ws}/${e.replace(/\./g,"/")}.py`),n.modules.set(e,r);let i=s.code??=$t(s.py,`${Ws}/${e.replace(/\./g,"/")}.py`,{hide:!0});n.callSync(new Ie("load",function*(){return yield*jn(n,i,r.d,r.d),null},{max:0}),[]),s.after?.(r,n)}return r.std=!0,!r.d.has("__file__")&&!["sys","time","math","itertools","_thread","marshal","errno","gc"].includes(e)&&r.d.set("__file__",`${Ws}/${e.replace(/\./g,"/")}.py`),r}main(){let e=new Ue("__main__");return e.d.set("__builtins__",this.vm.biMod),e.d.set("__package__",null),e.d.set("__loader__",null),e.d.set("__spec__",null),e.d.set("__annotations__",new D),e.d.del("__annotations__"),this.vm.modules.set("__main__",e),e}async exec(e,n){let s=this.vm;this.ticks=0;let r=new Ie("<main>",function*(){return yield*jn(s,e,n,n)},{max:0}),i=s.thread(r,[],null,{main:!0,name:"MainThread"});this.th=i;try{await s.drive(i)}finally{s.threads=s.threads.filter(o=>o!==i)}return i.err??null}async runText(e,n,s=this.main()){let r;try{r=$t(e,n,{warn:this.warn})}catch(i){if(!(i instanceof B))throw i;return this.finish(i)}return this.finish(await this.exec(r,s.d))}async runFile(e,n=e){let s,r=this.vfs.tryGet(e,{who:this.who});try{if(r?.t==="d")return this.vfs.tryGet(e+"/__main__.py")?await this.runFile(e+"/__main__.py",n+"/__main__.py"):(this.errOut(`/usr/bin/python3: can't find '__main__' module in '${this.vfs.real(e)}'
`),1);s=this.vfs.read(e,this.who)}catch(o){if(!(o instanceof jt))throw o;let l={ENOENT:2,EACCES:13,ENOTDIR:20}[o.code]??2;return this.errOut(`/usr/bin/python3: can't open file '${this.abs(n)}': [Errno ${l}] ${o.message}
`),2}if(r.bin)return this.errOut(`  File "${n}", line 1
SyntaxError: source code cannot contain null bytes
`),1;this.setPath(pn(this.vfs.real(e,{who:this.who})));let i=this.main();return i.d.set("__file__",n.startsWith("/")?n:this.abs(n)),i.d.set("__cached__",null),this.script=e,this.note?.("read",e),this.runText(s,this.tbName??(n.startsWith("/")?n:this.abs(n)),i)}async finish(e){let n=this.vm,s=0,r=async i=>{let o=i.exc;if(Oe(o.cls,k.SystemExit)){let a=o.args.length>1?Y(...o.args):o.args[0]??null;return a===null?0:typeof a=="number"?(a%256+256)%256:typeof a=="boolean"?+a:(this.errOut(Me(a)+`
`),1)}n.th=this.th??{f:null},ye.vm=n;let l=this.sys.d.get("excepthook");if(l!==this.hook0){let a=n.thread(l,[o.cls,o,o.tb?new Qt(o.tb):null],null);if(await n.drive(a),n.threads=[],!a.err)return 1}return this.lastErr=o,this.errOut(sn(n,o)),Oe(o.cls,k.KeyboardInterrupt)?130:1};if(e)s=await r(e);else{let i=n.threads.filter(o=>!o.done&&!o.daemon);for(let o of i)try{await n.drive(o)}catch(l){if(l instanceof xn)throw l}}n.threads=[];for(let i of this.atexit.splice(0).reverse()){let o=n.thread(i.f,i.a,i.kw);await n.drive(o),o.err&&this.errOut(`Exception ignored in atexit callback: ${W(i.f)}
${sn(n,o.err.exc)}`)}n.threads=[];for(let i of this.files)try{i.closed||i.flush()}catch{}return this.files.clear(),this.show(!0),s}},gc=null,Bi={},bc=t=>{Object.assign(Bi,t),gc=t.encode};bc({open:pf,encode:Ft,oserr:We});var Vi={print:["(*args, sep=' ', end='\\n', file=None, flush=False)",`Prints the values to a stream, or to sys.stdout by default.

sep
  string inserted between values, default a space.
end
  string appended after the last value, default a newline.
file
  a file-like object (stream); defaults to the current sys.stdout.
flush
  whether to forcibly flush the stream.`],input:["(prompt='', /)",`Read a line from standard input and give it back as a string, without the newline.
The prompt is printed first. Ctrl+D raises EOFError.`],len:["(obj, /)","Return the number of items in a container."],range:null,abs:["(x, /)","Return the absolute value of the argument."],all:["(iterable, /)",`Return True if bool(x) is True for all values x in the iterable.

If the iterable is empty, return True.`],any:["(iterable, /)",`Return True if bool(x) is True for any x in the iterable.

If the iterable is empty, return False.`],ascii:["(obj, /)","Like repr(), but characters outside ASCII are written with \\x, \\u or \\U."],bin:["(number, /)",`Return the binary representation of an integer.

   >>> bin(10)
   '0b1010'`],breakpoint:["(*args, **kws)","Start the debugger pdb at this place."],callable:["(obj, /)","Return whether the object can be called, like a function."],chr:["(i, /)","Return the character with this Unicode number. 0 <= i <= 0x10ffff."],ord:["(c, /)","Return the Unicode number of a one-character string."],dir:["([object])","Show the names in this scope, or the attributes of the object."],divmod:["(x, y, /)","Return the tuple (x//y, x%y)."],eval:["(source, globals=None, locals=None, /)",`Run an expression that is written in a string, and return its value.

Never use it on text that comes from somebody else: it runs any code.`],exec:["(source, globals=None, locals=None, /, *, closure=None)",`Run Python statements that are written in a string.

Never use it on text that comes from somebody else.`],exit:null,format:["(value, format_spec='', /)","Return the value as text in the given format, as in an f-string after the colon."],getattr:["(object, name[, default])","Get a named attribute from an object: getattr(x, 'y') is the same as x.y."],hasattr:["(obj, name, /)","Return whether the object has an attribute with this name."],hash:["(obj, /)","Return the hash value of the object. Equal objects have equal hash values."],hex:["(number, /)",`Return the hexadecimal representation of an integer.

   >>> hex(12648430)
   '0xc0ffee'`],id:["(obj, /)","Return the identity of an object. No two objects have the same one at the same time."],isinstance:["(obj, class_or_tuple, /)",`Return whether an object is an instance of a class or of a subclass thereof.

A tuple, as in isinstance(x, (A, B)), means "one of these".`],issubclass:["(cls, class_or_tuple, /)","Return whether a class is derived from another class, or is the same class."],iter:["(object)","Get an iterator from an object: the thing that a for loop asks for the next value."],max:["(iterable, *[, default=obj, key=func])",`With one iterable, return its biggest item. With two or more arguments, return the largest argument.
key is a function that says what to compare.`],min:["(iterable, *[, default=obj, key=func])",`With one iterable, return its smallest item. With two or more arguments, return the smallest argument.
key is a function that says what to compare.`],next:["(iterator[, default])","Return the next item from the iterator. If there is none, return default, or raise StopIteration."],oct:["(number, /)","Return the octal representation of an integer."],open:["(file, mode='r', buffering=-1, encoding=None, errors=None, newline=None, closefd=True, opener=None)",`Open file and return a stream. Raise OSError upon failure.

'r'       open for reading (default)
'w'       open for writing, truncating the file first
'x'       create a new file and open it for writing
'a'       open for writing, appending to the end of the file if it exists
'b'       binary mode
't'       text mode (default)
'+'       open for updating (reading and writing)

Use it with "with", so that the file is always closed.`],pow:["(base, exp, mod=None)","Equivalent to base**exp with 2 arguments or base**exp % mod with 3 arguments."],repr:["(obj, /)","Return the text that shows the object to a programmer."],round:["(number, ndigits=None)",`Round a number to a given precision in decimal digits.

Without ndigits the result is an integer. A half goes to the even number: round(2.5) is 2.`],sorted:["(iterable, /, *, key=None, reverse=False)",`Return a new list containing all items from the iterable in ascending order.

key is a function that says what to sort by. reverse=True puts the biggest first.`],sum:["(iterable, /, start=0)","Return the sum of a 'start' value (default: 0) plus an iterable of numbers."],vars:["([object])","Without arguments, the same as locals(). With an argument, the same as object.__dict__."],globals:["()","Return the dictionary with the global names of this module."],locals:["()","Return a dictionary with the names of the current scope."],setattr:["(obj, name, value, /)","setattr(x, 'y', v) is the same as x.y = v"],delattr:["(obj, name, /)","delattr(x, 'y') is the same as del x.y"],"str.split":["(self, /, sep=None, maxsplit=-1)",`Return a list of the substrings in the string, using sep as the separator string.

sep=None means any whitespace, and empty strings are left out.`],"str.join":["(self, iterable, /)",`Join the strings of an iterable. The string whose method is called is put between them.

Example: '.'.join(['ab', 'pq', 'rs']) -> 'ab.pq.rs'`],"str.strip":["(self, chars=None, /)",`Return a copy of the string with whitespace removed at both ends.

If chars is given, remove characters in chars instead.`],"str.lstrip":["(self, chars=None, /)","Like strip(), only at the beginning."],"str.rstrip":["(self, chars=None, /)","Like strip(), only at the end."],"str.replace":["(self, old, new, count=-1, /)","Return a copy with all occurrences of substring old replaced by new."],"str.upper":["(self, /)","Return a copy of the string converted to uppercase."],"str.lower":["(self, /)","Return a copy of the string converted to lowercase."],"str.title":["(self, /)","Return a version where each word starts with an uppercase letter."],"str.startswith":["(...)",`S.startswith(prefix[, start[, end]]) -> bool

Return True if S starts with the prefix. It can also be a tuple of strings to try.`],"str.endswith":["(...)",`S.endswith(suffix[, start[, end]]) -> bool

Return True if S ends with the suffix. It can also be a tuple of strings to try.`],"str.find":["(...)",`S.find(sub[, start[, end]]) -> int

Return the lowest index where sub is found, or -1.`],"str.count":["(...)",`S.count(sub[, start[, end]]) -> int

Return how often sub occurs in S.`],"str.encode":["(self, /, encoding='utf-8', errors='strict')","Turn the string into bytes."],"str.isdigit":["(self, /)","Return True if the string is not empty and has only digits."],"str.zfill":["(self, width, /)","Pad a numeric string with zeros on the left."],"list.append":["(self, object, /)","Append object to the end of the list."],"list.extend":["(self, iterable, /)","Extend list by appending elements from the iterable."],"list.insert":["(self, index, object, /)","Insert object before index."],"list.pop":["(self, index=-1, /)",`Remove and return item at index (default last).

Raises IndexError if list is empty or index is out of range.`],"list.remove":["(self, value, /)",`Remove first occurrence of value.

Raises ValueError if the value is not present.`],"list.sort":["(self, /, *, key=None, reverse=False)",`Sort the list in ascending order and return None.

The sort changes the list itself. sorted() makes a new list.`],"list.index":["(self, value, start=0, stop=9223372036854775807, /)",`Return first index of value.

Raises ValueError if the value is not present.`],"list.count":["(self, value, /)","Return number of occurrences of value."],"list.reverse":["(self, /)","Reverse *IN PLACE*."],"dict.get":["(self, key, default=None, /)","Return the value for key if key is in the dictionary, else default."],"dict.items":["(...)","D.items() -> a set-like object providing a view on D's items"],"dict.keys":["(...)","D.keys() -> a set-like object providing a view on D's keys"],"dict.values":["(...)","D.values() -> an object providing a view on D's values"],"dict.pop":["(...)",`D.pop(k[,d]) -> v, remove specified key and return the corresponding value.

If the key is not found, return the default if given; otherwise, raise a KeyError.`],"dict.setdefault":["(self, key, default=None, /)",`Insert key with a value of default if key is not in the dictionary.

Return the value for key.`],"dict.update":["(...)","D.update([E, ]**F) -> None.  Update D from dict/iterable E and F."],"set.add":["(...)","Add an element to a set. If it is already there, nothing changes."],int:[`([x]) -> integer
int(x, base=10) -> integer`,`Convert a number or string to an integer, or return 0 if no arguments are given.
For floating-point numbers, this truncates towards zero.
The base can be 0 or 2 to 36: int("ff", 16) is 255.`],str:[`(object='') -> str
str(bytes_or_buffer[, encoding[, errors]]) -> str`,"Create a new string object from the given object."],float:["(x=0, /)","Convert a string or number to a floating-point number, if possible."],list:["(iterable=(), /)",`Built-in mutable sequence.

If no argument is given, the constructor creates a new empty list.`],dict:[`() -> new empty dictionary
dict(iterable) -> new dictionary from pairs
dict(**kwargs) -> new dictionary with the name=value pairs`,""],set:[`() -> new empty set object
set(iterable) -> new set object`,"Build an unordered collection of unique elements."],tuple:["(iterable=(), /)","Built-in immutable sequence."],bool:["(object=False, /)","Returns True when the argument is true, False otherwise."],bytes:[`(iterable_of_ints) -> bytes
bytes(string, encoding[, errors]) -> bytes`,"Construct an immutable array of bytes."],object:["()","The base class of the class hierarchy."],type:["(object) -> the object's type",""]};Vi.range=[`(stop) -> range object
range(start, stop[, step]) -> range object`,`Return an object that produces a sequence of integers from start (inclusive)
to stop (exclusive) by step.  range(i, j) produces i, i+1, i+2, ..., j-1.`];var yc={for:`The "for" statement goes through the items of a list, a string, a file or any other iterable:

   for target in iterable:
       statements
   else:
       statements   # when the loop was not left with "break"
`,if:`The "if" statement runs one of several blocks:

   if test:
       statements
   elif test:
       statements
   else:
       statements
`,while:`The "while" statement repeats a block as long as its condition is true:

   while test:
       statements
`,def:`A function definition:

   def name(a, b=1, *args, **kwargs):
       "What it does."
       return a + b
`,try:`The "try" statement handles errors:

   try:
       statements
   except ValueError as e:
       statements   # for this kind of error
   else:
       statements   # when there was no error
   finally:
       statements   # always
`,with:`The "with" statement opens something and closes it again, also after an error:

   with open("a.txt") as f:
       text = f.read()
`,import:`The "import" statement loads a module:

   import json
   import json as j
   from pathlib import Path
`,class:`A class definition:

   class Host:
       def __init__(self, name):
           self.name = name
`};var Gi=(t,e=4)=>t.split(`
`).map(n=>n?" ".repeat(e)+n:"").join(`
`),_a=t=>t.split(`
`).map(e=>` |  ${e}`.trimEnd()).join(`
`),_s=(t,e)=>{try{let n=t.getattr(e,"__doc__",null);return typeof n=="string"?ra(n):""}catch{return""}},sd=t=>{let e=t instanceof Ae?t.f:t,n=e.owner?`${e.owner.name}.${e.name}`:e.name;return Vi[n]},ma=(t,e,n,s)=>{let r=e instanceof Ae?e.f:e;if(r instanceof $e){let o=_s(t,r);return`${n}${Er(r,s==="bound")}
${o?Gi(o)+`
`:""}`}let i=sd(e);return i?`${n}${i[0]}
${i[1]?Gi(i[1])+`
`:""}`:`${n}(...)
    A built-in function of Python. See https://docs.python.org/3.12/
`};function ga(t,e){if(e==null)return`
Welcome to Python 3.12's help utility! In this simulation, give help() the thing that you want to know about:

  help(print)        a function
  help(str.split)    a method
  help("for")        a keyword
  help(json)         a module that you have imported

`;if(typeof e=="string"){if(yc[e])return yc[e];let u=t.builtins.get(e)??t.modules.get(e);if(u===void 0){let[d,g]=e.split("."),y=t.builtins.get(d),_=y instanceof H&&g?y.d.get(g):void 0;return _?ga(t,_):`No Python documentation found for ${W(e)}.
Use help() to get the interactive help utility.
Use help(str) for help on the str class.
`}e=u}if(e instanceof Ue){let u=e.d.get("__file__"),d=e.d.items().filter(([p])=>typeof p=="string"&&p[0]!=="_"),g=d.filter(([,p])=>p instanceof $e||p instanceof Ie),y=d.filter(([,p])=>p instanceof H&&p.mod!=="builtins"),_=d.filter(([,p])=>["string","number","boolean"].includes(typeof p));return`Help on ${e.std,"module"} ${e.name}:

NAME
    ${e.name}${_s(t,e)?" - "+_s(t,e).split(`
`)[0]:""}
${y.length?`
CLASSES
${y.map(([p])=>`    ${p}
`).join("")}`:""}${g.length?`
FUNCTIONS
${g.sort((p,h)=>p[0]<h[0]?-1:1).map(([p,h])=>Gi(ma(t,h,p)).trimEnd()+`

`).join("")}`:""}${_.length?`DATA
${_.map(([p,h])=>`    ${p} = ${W(h)}
`).join("")}`:""}
FILE
    ${u??"(built-in)"}

`}if(e instanceof $e||e instanceof Ie||e instanceof Ae){let u=e instanceof Ae?e.f:e,d=u.owner?null:u instanceof $e?u.g.get("__name__"):u.mod??"builtins";return`Help on ${u instanceof $e?e instanceof Ae?`method ${u.name} in module ${d}`:`function ${u.name} in module ${d}`:u.owner?e instanceof Ae?`built-in function ${u.name}`:"method_descriptor":`built-in function ${u.name} in module ${d}`}:

${ma(t,e,(u.owner&&!(e instanceof Ae),u.name),e instanceof Ae?"bound":"")}${e instanceof Ae&&u instanceof $e,""}
`}let n=!(e instanceof H),s=n?ge(e):e,r=Vi[s.name],i=n&&!(e instanceof _e)?`Help on ${s.name} object:

`:`Help on class ${s.name} in module ${s.mod}:

`,o=s.d.items().filter(([u,d])=>typeof u=="string"&&(d instanceof $e||d instanceof Ie||d instanceof _n||d instanceof Bt)&&(!u.startsWith("_")||u==="__init__"&&d instanceof $e)),l=s.d.items().filter(([,u])=>u instanceof At),a=r?`${s.name}${r[0]}
${r[1]?`
`+r[1]+`
`:""}`:_s(t,s)?_s(t,s)+`
`:"",f=s.d.get("__init__");i+=`class ${s.name}(${s.bases.map(u=>(u.mod==="builtins"?"builtins.":"")+u.name).join(", ")})
`;let c=[!r&&f instanceof $e?` |  ${s.name}${Er(f,!0)}
 |`:null,a?_a(a.trimEnd())+`
 |`:null,o.length?` |  Methods defined here:
 |
${o.sort((u,d)=>u[0]<d[0]?-1:1).map(([u,d])=>_a(ma(t,d.f&&!(d instanceof Ie)?d.f:d,u)).trimEnd()+`
 |`).join(`
`)}`:null,l.length?` |  Readonly properties defined here:
 |
${l.map(([u,d])=>` |  ${u}
${d.g&&_s(t,d.g)?_a(Gi(_s(t,d.g)))+`
`:""} |`).join(`
`)}`:null].filter(Boolean).join(`
`);return i+c.replace(/ \|$/,"")+`
`}var rd=new H("BdbQuit",[k.Exception],{native:!0,mod:"bdb",alloc:k.Exception.alloc}),Wi={a:"args: print the arguments of this function",b:"break [line or function][, condition]: stop there. Without anything: list the breakpoints",c:"continue: run until the next breakpoint",cl:"clear [number]: remove a breakpoint",d:"down: one frame down",l:"list [first[, last]]: show the source around this line",ll:"longlist: show the whole function",n:"next: run this line, and stop at the next one in this function",p:"p expression: print its value",pp:"pp expression: print its value, neatly",q:"quit: stop the program",r:"return: run until this function returns",s:"step: run this line, and go into a function that it calls",u:"up: one frame up",unt:"until: run until a line with a higher number",w:"where: show how we got here","!":"! statement: run one line of Python"},ba={args:"a",break:"b",continue:"c",cont:"c",clear:"cl",down:"d",list:"l",longlist:"ll",next:"n",quit:"q",exit:"q",return:"r",step:"s",up:"u",until:"unt",where:"w",bt:"w",help:"h",run:"c",restart:"c"},Ki=class{constructor(e,n){this.p=e,this.ask=n,this.mode=null,this.frame=null,this.B=[],this.nb=0,this.hist=[],this.last="",this.ui=null,this.quit=!1,this.module=!1}arm(){let e=(n,s,r)=>this.line(n,s,r);e.ret=(n,s,r)=>this.ret(n,s,r),this.p.vm.dbg=e}start(){this.module=!0,this.mode="step",this.arm()}*breakpoint(e,n){return e.host.show(!0),this.mode="next",this.frame=n,this.arm(),null}under(e,n){for(let s=e;s;s=s.back)if(s===n)return!0;return!1}hits(e,n){for(let s of this.B)if(s.line===n&&s.file===e.code.file&&s.on!==!1)return s;return null}line(e,n,s){if(e.code.hide||e.code.file[0]==="<"&&e.code.file!=="<stdin>")return!1;e.line=n;let r=this.hits(e,n),i=r!==null,o=this.mode;if(i||(o==="step"?i=!0:o==="next"?i=e===this.frame||!this.under(e,this.frame):o==="until"?i=e===this.frame&&n>this.from||!this.under(e,this.frame):o==="return"&&(i=!this.under(e,this.frame))),!i)return!1;let l=o==="step"&&!e.met&&e.code.name!=="<module>"&&!r;return e.met=!0,r?.cond?(s.wait=new Xe({promise:this.evalIn(e,r.cond).then(a=>a.err||a.v?this.stop(e,n,{b:r}):null)}),!0):(s.wait=new Xe({promise:this.stop(e,n,{call:l,b:r})}),!0)}ret(e,n,s){if(e.code.hide||e.code.comp||e.code.file[0]==="<"&&e.code.file!=="<stdin>"||this.ui)return!1;let r=this.mode;return r==="step"&&e.met||(r==="next"||r==="return"||r==="until")&&e===this.frame?(s.wait=new Xe({promise:this.stop(e,e.line,{ret:n,isRet:!0})}),!0):!1}async stop(e,n,s){this.p.show(!0),s.b?.temp&&(this.B=this.B.filter(i=>i!==s.b));let r=await(this.ui?this.ui(e,n,s,this):this.session(e,n,s));if(this.p.sys,r?.quit)throw this.quit=!0,this.p.vm.dbg=null,this.module?new B(ke("SystemExit",0)):new B(ke(rd));return null}src(e){return e.code.src??[]}where(e,n,s){return`> ${e.code.file}(${n})${e.code.name}${e.code.name==="<module>"?"":"()"}${s?.isRet?"->"+W(s.ret):""}
-> ${(this.src(e)[n-1]??"").trim()}
`.replace("<module>->","<module>()->").replace(/<module>\n/,`<module>()
`)}stack(e){let n=[];for(let s=e;s;s=s.back)s.code&&!s.code.hide&&n.unshift(s);return n}async evalIn(e,n,s="eval"){let r=this.p.vm,i;try{i=$t(n,"<stdin>",s==="eval"?{mode:"eval"}:{repl:!0})}catch(c){if(!(c instanceof B))throw c;return{err:`*** ${St(c.exc).trim().split(`
`).at(-1)}
`}}let o=yn(e),l=r.dbg;r.dbg=null;let a=null,f=r.thread(new Ie("<pdb>",function*(){return a=yield*jn(r,i,e.G,o),null},{max:0}),[],null,{});try{await r.drive(f)}finally{r.threads=r.threads.filter(c=>c!==f),r.dbg=l}return this.p.show(!0),f.err?{err:`*** ${St(f.err.exc).trim().split(`
`).at(-1)}
`}:(e.L&&o!==e.G&&!e.N&&(e.code.vars.forEach((c,u)=>{let d=o.get(c);d!==void 0&&e.L[u]!==d&&(e.L[u]=d)}),e.code.cells.forEach((c,u)=>{let d=o.get(c);d!==void 0&&e.C?.[u]&&(e.C[u].v=d)})),{v:a})}async session(e,n,s){let r=this.p,i=u=>{r.out(u),r.show(!0)},o=e,l=u=>u===e?n:u.line;i((s.call?`--Call--
`:s.isRet?`--Return--
`:"")+(s.call?this.where(o,o.code.first):this.where(o,n,s)));let a=s.call,f=null,c=u=>{this.mode=u,this.frame=e,u==="next"&&s.isRet&&(this.mode="next",this.frame=e.back??e,e.back?.code||(this.mode="step"))};for(;;){let u;try{u=await this.ask("(Pdb) ",{hist:this.hist,eof:!0})}catch(h){if(!(h instanceof hn))throw h;i(`
`),r.job&&(r.job.aborted=!1);continue}if(u===null)return{quit:!0};u.trim()?(this.hist.at(-1)!==u&&this.hist.push(u),this.last=u):u=this.last,r.note?.("pdbcmd",u.trim());let d=/^\s*(!|[a-zA-Z]+)?\s*(.*)$/s.exec(u),g=d[1]??"",y=d[2].trim(),_=ba[g]??g;if(!((_ in Wi||_==="h"||_==="pp"||_==="tbreak")&&!(/^(=|\.|\(|\[|[-+*/]=)/.test(y)&&!/^\(/.test(y)||y.startsWith("(")&&_!=="p"&&_!=="pp")&&g!=="!")){let h=g==="!"?y:u.trim();if(!h)continue;let b=await this.evalIn(o,h,"exec");b.err&&i(b.err);continue}switch(_){case"n":case"s":if(a){a=!1,i(this.where(e,n));continue}return c(_==="n"?"next":"step"),null;case"c":return this.mode=null,this.B.length?r.vm.dbg??=null:r.vm.dbg=null,this.B.length&&this.arm(),null;case"r":return c("return"),null;case"unt":return this.from=y?+y-1:n,c("until"),null;case"q":return{quit:!0};case"h":y&&Wi[ba[y]??y]?i(Wi[ba[y]??y]+`
`):i(`
Documented commands (type help <topic>):
========================================
${Object.keys(Wi).join("  ")}  h

`);continue;case"p":case"pp":{if(!y){i(`*** SyntaxError: invalid syntax
`);continue}let h=await this.evalIn(o,y);i(h.err??W(h.v)+`
`);continue}case"a":{let h=o.code.vars.slice(0,o.code.argc+o.code.kwonly),b=yn(o);i(h.map(m=>`${m} = ${b.get(m)===void 0?"*** undefined ***":W(b.get(m))}
`).join(""));continue}case"w":i(this.stack(e).map(h=>`${h===o?"> ":"  "}${h.code.file}(${l(h)})${h.code.name}()
-> ${(this.src(h)[l(h)-1]??"").trim()}
`).join(""));continue;case"u":case"d":{let h=this.stack(e),b=h.indexOf(o)+(_==="u"?-1:1);if(!h[b]){i(_==="u"?`*** Oldest frame
`:`*** Newest frame
`);continue}o=h[b],f=null,i(this.where(o,l(o)));continue}case"l":case"ll":{let h=this.src(o),b=l(o),m,x;if(_==="ll"){m=o.code.first,x=m;let S=C=>/^\s*/.exec(C??"")[0].length;if(o.code.name==="<module>")m=1,x=h.length;else{let C=S(h[m-1]);for(;x<h.length&&(!h[x].trim()||S(h[x])>C);)x++;for(;x>m&&!h[x-1].trim();)x--}}else if(y===".")m=Math.max(1,b-5),x=m+10;else if(y){let[S,C]=y.split(",").map(z=>parseInt(z,10));if(!S){i(`*** Error in argument: ${en(y)}
`);continue}m=C===void 0?Math.max(1,S-5):S,x=C===void 0?m+10:C<S?S+C:C}else m=f===null?Math.max(1,b-5):f,x=m+10;if(m>h.length||m===h.length&&!h[m-1]){i(`[EOF]
`);continue}let v="";for(let S=m;S<=Math.min(x,h.length)&&!(S===h.length&&!h[S-1]);S++)v+=String(S).padStart(3)+" "+(this.hits(o,S)?"B":" ")+(S===b?"->":"")+"	"+h[S-1].trimEnd()+`
`;_==="l"&&(f=x+1,x>=h.length&&(v+=`[EOF]
`)),i(v);continue}case"b":case"tbreak":{if(!y){i(this.B.length?`Num Type         Disp Enb   Where
`+this.B.map(m=>`${String(m.n).padEnd(4)}breakpoint   ${m.temp?"del ":"keep"} yes   at ${m.file}:${m.line}
${m.cond?`	stop only if ${m.cond}
`:""}`).join(""):"");continue}let[h,...b]=y.split(",");i(this.add(o,h.trim(),b.join(",").trim(),_==="tbreak"));continue}case"cl":{if(!y){for(let h of this.B)i(`Deleted breakpoint ${h.n} at ${h.file}:${h.line}
`);this.B=[];continue}for(let h of y.split(/\s+/)){let b=this.B.find(m=>String(m.n)===h);if(!b){i(/^\d+$/.test(h)?`*** Breakpoint ${h} already deleted
`.replace("already deleted",+h>this.nb?"number out of range":"already deleted"):`*** Non-numeric breakpoint number ${h}
`);continue}this.B=this.B.filter(m=>m!==b),i(`Deleted breakpoint ${b.n} at ${b.file}:${b.line}
`)}continue}}}}add(e,n,s,r){let i,o=e?.code.file??this.p.script,l=e?this.src(e):[],a=/^(?:(.+):)?(\d+)$/.exec(n);if(a)i=+a[2],a[1]&&(o=gt(a[1].endsWith(".py")?a[1]:a[1]+".py",this.p.cwd));else{let c=e?.G.get(n);if(!c?.code)return`*** The specified object ${en(n)} is not a function or was not found along sys.path.
`;for(i=c.code.first,o=c.code.file;i<c.code.src.length&&!c.code.pos.some(u=>u[0]===i+1);)i++;i++}if(o===e?.code.file&&i>l.length)return`*** End of file
`;if(o===e?.code.file&&!/^\s*[^\s#]/.test(l[i-1]??""))return`*** Blank or comment
`;let f={n:++this.nb,file:o,line:i,cond:s||null,temp:r};return this.B.push(f),`Breakpoint ${f.n} at ${o}:${i}
`}};var id=`Python ${Ks} (main, Nov  6 2026, 18:32:19) [GCC 13.3.0] on linux
Type "help", "copyright", "credits" or "license" for more information.
`;function ka(t,e,n){return async(s,{shell:r,stdin:i=null,cwd:o=null,env:l=null,live:a=!1})=>{let f="",c="",u=a?{in:null,out:n.out,err:n.err,tty:n.tty,job:e,sub:!0}:{in:i,out:g=>{if(f+=g,f.length>2e7)throw new hn},err:g=>{c+=g},tty:!1,job:e,sub:!0},d={cwd:t.cwd,vars:t.vars,exp:t.exported};if(o!==null&&t.vfs.tryGet(o,{who:t.who})?.t!=="d")return{missing:"cwd"};if(t.vars={...t.vars},o!==null&&(t.cwd=o),l!==null){for(let g of t.exported)delete t.vars[g];Object.assign(t.vars,l),t.exported=new Set(Object.keys(l)),t.vars.PATH||(t.vars.PATH="/usr/bin:/bin")}try{let g;if(r)try{g=await t.exec(Ya(s),u)}catch(y){if(y instanceof hn)throw y;g=t.trap(y,u)}else{let y=t.find(s[0]),_=y&&(y.kind==="path"?t.vfs.tryGet(y.path,{who:t.who}):t.vfs.tryGet("/usr/bin/"+s[0]));if(!_)return{missing:"ENOENT"};if(_.t==="d"||!t.vfs.can(_,"x",t.who))return{missing:"EACCES"};g=await t.invoke(s,u)}return{code:g??0,out:f,err:c}}finally{t.cwd=d.cwd,t.vars=d.vars,t.exported=d.exp}}}function Lr(t,e,n,s={}){let r=e.sh,i={};for(let _ of r.exported)i[_]=r.vars[_]??"";let o=e.io.job,l=e.term,a=!!e.tty,f=e.io.in===null||e.io.in===void 0,c=f&&l?.ask?(_,p)=>l.ask(_,{eof:!0,...p}):null,u=new hs({vfs:r.vfs,users:r.users,who:{...r.who,uid:r.who.uid,gid:r.who.gid},cwd:r.cwd,env:i,argv:n,stdin:f?c?null:"":e.io.in,tty:a,write:_=>e.out(_),writeErr:_=>e.err(_),wait:_=>e.wait(_),job:o,ask:c,host:r.host,procs:r.procs,lan:t?.lan,wall:()=>r.now(),note:(_,...p)=>r.note(_,...p),cols:l?.cols??80,...s}),d=(e.name??"").includes("/")?r.abs(e.name):r.find?.(e.name??"python3")?.path,g=/^(.*)\/bin\/python[\d.]*$/.exec(d??"")?.[1];if(g&&r.vfs.tryGet(g+"/pyvenv.cfg")&&u.useVenv(g),t?.py){let _=u.write;u.write=p=>{t.py.out.push(p),t.py.out.length>400&&t.py.out.splice(0,200),_(p)}}u.spawn=ka(r,o,{out:e.out,err:e.err,tty:a}),u.help=ga,u.page=function*(_){if(u.show(!0),a&&l?.pager&&_.split(`
`).length>20){let{Wait:p}=yield*od();yield new p({promise:l.pager(_,{title:"Help"})})}else u.out(_);return null};let y=new Ki(u,c);return u.pdb=y,c&&(u.breakpoint=y.breakpoint.bind(y)),u}var od=function*(){return{Wait:Xe}},ad=(t,e,n)=>(n===130&&t.io.job&&e.int&&(t.io.job.aborted=!0),n);async function Hs(t,e,n){try{return ad(t,e,await n())}catch(s){if(e.show?.(!0),s instanceof xn)return t.err(`
(the simulation stopped the program: ${s.message})
`),124;throw s}}var wc=t=>["If","While","For","Def","Class","With","Try","Match"].includes(t.body.at(-1)?.k),ld=t=>{try{return wc(Fn(t+`
`))}catch{return!1}};async function ya(t,e,n,{banner:s=!0,G:r=null}={}){let o=(r??n.main()).d;n.vm.path.a.length||n.setPath("");let l=n.sys.d;l.set("ps1",">>> "),l.set("ps2","... ");let a=e.err;s&&a(id);let f=t.pyhist??=[],c=e.sh.note,u=t.pyrepl??={L:[]};t.pyproc=n,c("pyrepl");let d="";n.vm.builtins.set("help",n.vm.builtins.get("help"));let g=y=>{let _=y.ta.value.slice(0,y.ta.selectionStart);if(!_.trim()){y.insert("    ");return}let p=cd(n,o,_);if(!p.length)return;let h=/[\w.]*$/.exec(_)[0],b=p[0];for(let m of p)for(;!m.startsWith(b);)b=b.slice(0,-1);if(b.length>h.length){y.insert(b.slice(h.length));return}p.length>1&&(y.commit(""),y.write(fd(p.map(m=>m.split(".").at(-1)),y.cols)),y.showPrompt())};for(;;){let y,_=Me(l.get(d?"ps2":"ps1")??"");try{y=await e.term.ask(_,{hist:f,eof:!0,tab:g})}catch(S){if(!(S instanceof hn))throw S;e.out(`KeyboardInterrupt
`),d="",e.io.job&&(e.io.job.aborted=!1);continue}if(y===null)return t.pyproc=null,c("pyrepl-left"),n.show(!0),n.finish(null);if(y.trim()&&f.at(-1)!==y&&f.push(y),f.length>300&&f.shift(),!d&&!y.trim())continue;let p=d?d+`
`+y:y,h;if(d&&/^[^\s#)\]}]/.test(y)&&!/^(elif|else|except|finally)\b/.test(y)&&ld(d)){let S=(/^(\w+|\W)/.exec(y)??[""])[0].length,C=`  File "<stdin>", line ${p.split(`
`).length}
    ${y}
    ${"^".repeat(S)}
SyntaxError: invalid syntax
`;e.err(C),u.L.push({src:p,ok:!1,out:"",err:"SyntaxError: invalid syntax"}),c("line",p,1),d="";continue}try{let S=Fn(p+`
`);if(wc(S)&&y.trim()&&(p.includes(`
`)||!0)){d=p;continue}h=$t(p+`
`,"<stdin>",{repl:!0,warn:n.warn})}catch(S){let C=S instanceof et?{more:S.more,kind:S.kind}:S instanceof B?{more:S.exc.sy?.more,kind:S.exc.cls.name}:null;if(!C)throw S;if(C.more&&!(C.kind==="IndentationError"&&d&&!y.trim())){d=p;continue}d="";let z=S;if(S instanceof et)try{$t(p+`
`,"<stdin>",{repl:!0})}catch(fe){z=fe}e.err(sn(n.vm,z.exc)),u.L.push({src:p,ok:!1,out:"",err:St(z.exc)}),c("line",p,1);continue}d="";let b="",m=n.write,x=n.writeErr;n.write=S=>{b+=S,m(S)};let v;try{v=await n.exec(h,o),n.show(!0)}catch(S){throw S instanceof xn,S}finally{n.write=m,n.writeErr=x}if(v){if(Oe(v.exc.cls,k.SystemExit))return u.L.push({src:p,ok:!0,out:b}),c("line",p,0),c("pyrepl-left"),t.pyproc=null,n.finish(v);o.set("__builtins__",n.vm.biMod),l.set("last_value",v.exc),e.err(sn(n.vm,v.exc))}u.L.push({src:p,ok:!v,out:b,err:v?St(v.exc):""}),u.L.length>400&&u.L.shift(),c("line",p,v?1:0),e.io.job&&(e.io.job.aborted=!1)}}var fd=(t,e)=>{let n=Math.max(...t.map(i=>i.length))+2,s=Math.max(1,Math.floor(e/n)),r="";return t.forEach((i,o)=>{r+=i.padEnd(n),((o+1)%s===0||o===t.length-1)&&(r=r.trimEnd()+`
`)}),r};function cd(t,e,n){let s=/([\w.]*)\.(\w*)$/.exec(n);if(s&&s[1]){let o,[l,...a]=s[1].split(".");if(o=e.get(l)??t.vm.builtins.get(l),o===void 0)return[];try{for(let f of a)o=t.vm.getattr(o,f)}catch{return[]}return fs(o).filter(f=>f.startsWith(s[2])&&(s[2].startsWith("_")||f[0]!=="_")).map(f=>{let c;try{c=ze(o instanceof H?o:ge(o),f)??o?.d?.get?.(f)}catch{c=null}return`${s[1]}.${f}${c instanceof $e||c instanceof Ie?"(":""}`})}let r=/\w*$/.exec(n)[0];if(!r)return[];let i="and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield True False None".split(" ");return[...new Set([...i.filter(o=>o.startsWith(r)).map(o=>o+" "),...[...e.keys(),...t.vm.builtins.keys()].filter(o=>typeof o=="string"&&o.startsWith(r)&&!o.startsWith("__")).map(o=>{let l=e.get(o)??t.vm.builtins.get(o);return o+(l instanceof $e||l instanceof Ie||l instanceof H?"(":"")})])].sort()}var wa={__hello__:async(t,e,n)=>n.runText(`print("Hello world!")
`,"<frozen __hello__>"),"json.tool":async(t,e,n,s)=>n.runText(`import sys, json
a = [x for x in ${Hi(s)} if not x.startswith("--")]; sort = "--sort-keys" in ${Hi(s)}; compact = "--compact" in ${Hi(s)}
try:
    f = open(a[0], encoding="utf-8") if a and a[0] != "-" else sys.stdin
    obj = json.load(f)
except ValueError as e: raise SystemExit(e)
out = open(a[1], "w") if len(a) > 1 else sys.stdout
out.write((json.dumps(obj, sort_keys=sort, separators=(",", ":")) if compact else json.dumps(obj, indent=4, sort_keys=sort)) + "\\n")
`,"<frozen json.tool>"),unittest:async(t,e,n,s)=>(n.setPath(""),n.sys.d.get("argv").a=["python3 -m unittest",...s],n.runText(`import unittest
unittest.main(module=None)
`,"<frozen unittest>")),py_compile:async(t,e,n,s)=>{for(let r of s){let i;try{i=n.vfs.read(n.abs(r),n.who)}catch{return e.err(`[Errno 2] No such file or directory: ${en(r)}
`),1}try{$t(i,r,{warn:n.warn})}catch(o){if(!(o instanceof B))throw o;return e.err(St(o.exc)+`
`),1}n.cache(n.abs(r))}return 0},timeit:async(t,e,n,s)=>{let r=[],i="pass",o=0;for(let l=0;l<s.length;l++)s[l]==="-s"?i=s[++l]:s[l]==="-n"?o=+s[++l]:r.push(s[l]);return n.runText(`import timeit
st, su, n = ${en(r.join(`
`)||"pass")}, ${en(i)}, ${o||0}
if not n:
    n = 1
    while timeit.timeit(st, su, number=n) < 0.05 and n < 10**6: n *= 5 if str(n)[0] == "1" else 2
t = min(timeit.repeat(st, su, repeat=5, number=n)) / n
u, k = next((u, k) for u, k in (("sec", 1), ("msec", 1e-3), ("usec", 1e-6), ("nsec", 1e-9)) if t >= k or k == 1e-9)
print(f"{n} loop{'s' if n != 1 else ''}, best of 5: {t / k:.3g} {u} per loop")
`,"<timeit>")},pdb:async(t,e,n,s)=>{if(!s.length)return e.out(`usage: pdb.py [-c command] ... [-m module | pyfile] [arg] ...
`),2;for(n.sys.d.get("argv").a=[...s],e.sh.note("pdb",n.abs(s[0]));;){let r=Lr(t,e,[...s]);r.pdb.hist=n.pdb.hist,r.pdb.B=n.pdb.B,r.pdb.nb=n.pdb.nb,r.pdb.start();let i=await r.runFile(r.abs(s[0]),s[0]);if(n.pdb=r.pdb,r.pdb.quit||i===2||!e.term?.ask||!e.tty)return 0;if(r.int)return 130;i&&r.lastErr?e.out(`Uncaught exception. The program will be restarted
`):e.out(`The program finished and will be restarted
`)}},"http.server":async(t,e,n,s)=>ud(t,e,n,s),venv:async(t,e,n,s)=>dd(t,e,n,s),pip:async(t,e,n,s)=>va(t,e,s),this:async(t,e,n)=>n.runText(`import this
`,"<string>"),base64:async(t,e,n,s)=>n.runText(`import sys, base64
a = ${Hi(s)}
d = "-d" in a or "-u" in a; f = [x for x in a if x[0] != "-"]
b = open(f[0], "rb").read() if f else sys.stdin.buffer.read()
sys.stdout.buffer.write(base64.decodebytes(b) if d else base64.encodebytes(b))
`,"<string>")},Hi=t=>`[${t.map(en).join(", ")}]`;async function ud(t,e,n,s){let r=+(s.find(p=>/^\d+$/.test(p))??8e3),i=t?.net??e.sh.net,o=e.sh.cwd,l=s.findIndex(p=>p==="-d"||p==="--directory");l>=0&&(o=n.abs(s[l+1]??"."));let a=s[s.findIndex(p=>p==="-b"||p==="--bind")+1],f=s.includes("--bind")||s.includes("-b");if(r<1024&&e.who.name!=="root")return e.err(`PermissionError: [Errno 13] Permission denied
`),1;if(i.listen.some(p=>p.port===r))return e.err(`OSError: [Errno 98] Address already in use
`),1;let c={proto:"tcp",addr:f?a:"0.0.0.0",port:r,name:"python3",pid:n.pid};i.listen.push(c);let u=[],d=()=>new Date(e.sh.now()).toUTCString().replace(/^\w+, (\d+) (\w+) (\d+) ([\d:]+) GMT$/,"$1/$2/$3 $4"),g=e.sh.vfs,y=(p,h,b)=>{for(let m of["localhost","127.0.0.1",...f&&/^127/.test(a??"")?[]:[i.ip,e.sh.host]]){let x=`http://${m}:${r}${p}`;u.push(x),i.http[x]={type:b,get body(){return e.err(`${m===i.ip||m===e.sh.host?i.ip:"127.0.0.1"} - - [${d()}] "GET ${p} HTTP/1.1" 200 -
`),typeof h=="function"?h():h}}}},_=(p,h,b)=>{let m;try{m=g.list(p,e.who)}catch{return}let x=m.find(([v])=>v==="index.html");y(h,x?()=>x[1].data:()=>`<!DOCTYPE HTML>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Directory listing for ${h}</title>
</head>
<body>
<h1>Directory listing for ${h}</h1>
<hr>
<ul>
${g.list(p,e.who).map(([v,S])=>`<li><a href="${v}${S.t==="d"?"/":""}">${v}${S.t==="d"?"/":""}</a></li>`).join(`
`)}
</ul>
<hr>
</body>
</html>
`,"text/html");for(let[v,S]of m)S.t==="f"?y(h+v,()=>S.data,/\.html?$/.test(v)?"text/html":"text/plain"):S.t==="d"&&b<3&&_(p+"/"+v,h+v+"/",b+1)};_(o,"/",0),e.sh.note("httpserver",String(r)),e.out(`Serving HTTP on ${c.addr} port ${r} (http://${c.addr}:${r}/) ...
`);try{for(;;)await e.wait(500)}catch(p){if(!(p instanceof hn))throw p;return e.out(`
Keyboard interrupt received, exiting.
`),e.io.job&&(e.io.job.aborted=!1),0}finally{i.listen.splice(i.listen.indexOf(c),1);for(let p of u)delete i.http[p]}}function dd(t,e,n,s){let r=s.filter(f=>f[0]!=="-")[0];if(!r)return e.err(`usage: venv [-h] [--system-site-packages] [--symlinks | --copies] [--clear] [--upgrade] [--without-pip] [--prompt PROMPT] [--upgrade-deps] ENV_DIR [ENV_DIR ...]
venv: error: the following arguments are required: ENV_DIR
`),2;let i=n.abs(r),o=n.vfs,l=n.who,a=(f,c,u)=>{o.write(`${i}/${f}`,c,l,{mode:u})};for(let f of["","/bin","/include","/lib","/lib/python3.12","/lib/python3.12/site-packages","/lib/python3.12/site-packages/pip"])o.tryGet(i+f)||o.mkdir(i+f,l,{parents:!0});a("pyvenv.cfg",`home = /usr/bin
include-system-site-packages = false
version = ${Ks}
executable = /usr/bin/python3.12
command = /usr/bin/python3 -m venv ${i}
`);for(let f of["python","python3","python3.12"])o.tryGet(`${i}/bin/${f}`)||o.link("/usr/bin/python3",`${i}/bin/${f}`,l);for(let f of["pip","pip3","pip3.12"])a("bin/"+f,`#!${i}/bin/python3
# -*- coding: utf-8 -*-
import sys
from pip._internal.cli.main import main
if __name__ == "__main__":
    sys.exit(main())
`,493);return a("bin/activate",`# This file must be used with "source bin/activate" *from bash*
# You cannot run it directly

deactivate () {
    PATH="$_OLD_VIRTUAL_PATH"
    export PATH
    unset _OLD_VIRTUAL_PATH
    unset VIRTUAL_ENV
    unset VIRTUAL_ENV_PROMPT
    unset -f deactivate
}

VIRTUAL_ENV="${i}"
export VIRTUAL_ENV

_OLD_VIRTUAL_PATH="$PATH"
PATH="$VIRTUAL_ENV/bin:$PATH"
export PATH

VIRTUAL_ENV_PROMPT="(${Ye(i)}) "
export VIRTUAL_ENV_PROMPT
`),a("lib/python3.12/site-packages/pip/__init__.py",`__version__ = "24.0"
`),e.sh.note("venv",i),0}var xa={requests:{v:"2.32.3",size:64,need:["certifi","charset-normalizer","idna","urllib3"],sum:"Python HTTP for Humans."},certifi:{v:"2024.8.30",size:167},"charset-normalizer":{v:"3.4.0",size:143},idna:{v:"3.10",size:70},urllib3:{v:"2.2.3",size:126},colorama:{v:"0.4.6",size:25,sum:"Cross-platform colored terminal text."},pytest:{v:"8.3.3",size:341,need:["iniconfig","packaging","pluggy"],sum:"pytest: simple powerful testing with Python"},iniconfig:{v:"2.0.0",size:5},packaging:{v:"24.2",size:65},pluggy:{v:"1.5.0",size:20},rich:{v:"13.9.4",size:242},scapy:{v:"2.6.1",size:2400},paramiko:{v:"3.5.0",size:227}},pd={certifi:"2023.11.17",idna:"3.6",pip:"24.0",PyYAML:"6.0.1",requests:"2.31.0",setuptools:"68.1.2",urllib3:"2.0.7",wheel:"0.42.0"};function va(t,e,n){let s=e.sh.vfs,r=e.who,i=e.sh.vars.VIRTUAL_ENV||(/^(.*)\/bin\/(pip|python)[\d.]*$/.exec(e.venv??"")?.[1]??""),o=i&&`${i}/lib/python3.12/site-packages`,l=n.find(_=>_[0]!=="-"),a=n.filter(_=>_[0]!=="-"&&_!==l),f=()=>i?Object.fromEntries([["pip","24.0"],...s.list(o,r).map(([_])=>/^(.+)-([\d.]+)\.dist-info$/.exec(_)).filter(Boolean).map(_=>[_[1].replace(/_/g,"-"),_[2]])]):pd;if(n.includes("--version")||n.includes("-V"))return e.out(`pip 24.0 from ${i?o:"/usr/lib/python3/dist-packages"}/pip (python 3.12)
`),0;if(!l)return e.out(`
Usage:
  pip <command> [options]

Commands:
  install                     Install packages.
  uninstall                   Uninstall packages.
  freeze                      Output installed packages in requirements format.
  list                        List installed packages.
  show                        Show information about installed packages.
  check                       Verify installed packages have compatible dependencies.
  help                        Show help for commands.
`),0;if(l==="list"){let _=Object.entries(f()).sort((b,m)=>b[0].localeCompare(m[0])),p=Math.max(7,..._.map(b=>b[0].length)),h=Math.max(7,..._.map(b=>b[1].length));return e.out(`${"Package".padEnd(p)} Version
${"-".repeat(p)} ${"-".repeat(h)}
${_.map(([b,m])=>`${b.padEnd(p)} ${m}
`).join("")}`),0}if(l==="freeze")return e.out(Object.entries(f()).filter(([_])=>!["pip","setuptools","wheel"].includes(_)).sort().map(([_,p])=>`${_}==${p}
`).join("")),0;if(l==="show"){let _=f();if(!a.length)return e.err(`WARNING: ERROR: Please provide a package name or names.
`),1;for(let p of a){if(!_[p])return e.err(`WARNING: Package(s) not found: ${p}
`),1;e.out(`Name: ${p}
Version: ${_[p]}
Summary: ${xa[p]?.sum??""}
Location: ${i?o:"/usr/lib/python3/dist-packages"}
Requires: ${(xa[p]?.need??[]).join(", ")}
Required-by: 
`)}return 0}if(l==="check")return e.out(`No broken requirements found.
`),0;if(l==="uninstall"){for(let _ of a){let p=f();if(!p[_]){e.err(`WARNING: Skipping ${_} as it is not installed.
`);continue}for(let[h]of s.list(o,r))(h===_||h.startsWith(_+"-")||h.startsWith(_.replace(/-/g,"_")+"-"))&&s.remove(`${o}/${h}`,r,{recursive:!0});e.out(`Found existing installation: ${_} ${p[_]}
Uninstalling ${_}-${p[_]}:
  Successfully uninstalled ${_}-${p[_]}
`)}return 0}if(l!=="install"&&l!=="download")return e.err(`ERROR: unknown command "${l}"
`),1;let c=a,u=n.findIndex(_=>_==="-r"||_==="--requirement");if(u>=0){let _=n[u+1],p=s.tryGet(e.sh.abs(_??""));if(!p)return e.err(`ERROR: Could not open requirements file: [Errno 2] No such file or directory: '${_}'
`),1;c=[...a.filter(h=>h!==_),...p.data.split(`
`).map(h=>h.replace(/#.*/,"").trim()).filter(Boolean)]}if(!c.length)return e.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;if(!i&&!n.includes("--break-system-packages"))return e.err(`error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.
    
    If you wish to install a non-Debian-packaged Python package,
    create a virtual environment using python3 -m venv path/to/venv.
    Then use path/to/venv/bin/python and path/to/venv/bin/pip. Make
    sure you have python3-full installed.
    
    See /usr/share/doc/python3.12/README.venv for more information.

note: If you believe this is a mistake, please contact your Python installation or OS distribution provider. You can override this, at the risk of breaking your Python installation or OS, by passing --break-system-packages.
hint: See PEP 668 for the detailed specification.
`),e.sh.note("pip-managed"),1;let d=[],g=f(),y=(_,p)=>{let h=_.split(/[=<>~!\[ ]/)[0].toLowerCase(),b=/==\s*([\w.]+)/.exec(_)?.[1],m=xa[h];if(g[h])return e.out(`Requirement already satisfied: ${_} in ${i?o:"/usr/lib/python3/dist-packages"} (${g[h]})
`),!0;if(!m)return e.err(`ERROR: Could not find a version that satisfies the requirement ${_} (from versions: none)
ERROR: No matching distribution found for ${_}
`),!1;let x=b??m.v;e.out(`Collecting ${_}${p?` (from ${p})`:""}
  Downloading ${h.replace(/-/g,"_")}-${x}-py3-none-any.whl (${m.size} kB)
`),d.push([h,x]);for(let v of m.need??[])d.some(S=>S[0]===v)||y(v,h);return!0};for(let _ of c)if(!y(_))return 1;if(!d.length)return 0;if(e.out(`Installing collected packages: ${d.map(_=>_[0]).reverse().join(", ")}
`),o)for(let[_,p]of d){let h=_.replace(/-/g,"_");s.mkdir(`${o}/${h}-${p}.dist-info`,r,{parents:!0}),s.write(`${o}/${h}-${p}.dist-info/METADATA`,`Metadata-Version: 2.1
Name: ${_}
Version: ${p}
`,r),_!=="requests"&&(s.mkdir(`${o}/${h}`,r,{parents:!0}),s.write(`${o}/${h}/__init__.py`,`# This simulation has only the name of the package ${_}, not its code.
__version__ = "${p}"
`,r))}return e.out(`Successfully installed ${d.map(([_,p])=>`${_}-${p}`).sort().join(" ")}
`),e.sh.note("pip-installed",d[0][0]),0}var Xi=`usage: python3 [option] ... [-c cmd | -m mod | file | -] [arg] ...
`,hd=Xi+`Options (the most useful ones):
-B     : don't write .pyc files on import
-c cmd : program passed in as string (terminates option list)
-h     : print this help message and exit (also -? or --help)
-i     : inspect interactively after running script
-I     : isolate Python from the user's environment (implies -E and -s)
-m mod : run library module as a script (terminates option list)
-O     : remove assert and __debug__-dependent statements
-q     : don't print version and copyright messages on interactive startup
-u     : force the stdout and stderr streams to be unbuffered
-V     : print the Python version number and exit (also --version)
-W arg : warning control; arg is action:message:category:module:lineno
Arguments:
file   : program read from script file
-      : program read from stdin (default; interactive mode if a tty)
arg ...: arguments passed to program in sys.argv[1:]
`,xc=t=>(Kt.m&&(t.sh===Kt.m.sh||t.sh.vfs===Kt.m.vfs),Kt.m),Kt={m:null};async function Rr(t){let e=xc(t),n=[...t.args],s=!1,r=!1,i=!1,o=!1,l=!1,a=p=>(l&&p.vm.builtins.set("__debug__",!1),p),f=[];for(;n.length&&n[0][0]==="-"&&n[0]!=="-";){let p=n.shift();if(p==="--help"||p==="-h"||p==="-?")return t.out(hd),0;if(p==="--version"||p==="-V")return t.out(`Python ${Ks}
`),0;if(p==="--")break;if(/^-c/.test(p)){let h=p.length>2?p.slice(2):n.shift();if(h===void 0)return t.err(`Argument expected for the -c option
${Xi}Try \`python -h' for more information.
`),2;let b=a(Lr(e,t,["-c",...n]));return b.setPath(""),e.pylast=b,Hs(t,b,async()=>{let m=b.main(),x=await b.runText(h+`
`,"<string>",m);return s?ya(e,t,b,{G:m,banner:!1}):x})}if(/^-m/.test(p)){let h=p.length>2?p.slice(2):n.shift();return h===void 0?(t.err(`Argument expected for the -m option
${Xi}Try \`python -h' for more information.
`),2):_d(e,t,h,n)}if(p==="-W"||p==="-X"){f.push(n.shift());continue}if(/^-[BbdEiIOqsSuvxP]+$/.test(p)){p.includes("O")&&(l=!0),p.includes("i")&&(s=!0),p.includes("q")&&(r=!0),p.includes("I")&&(i=!0),p.includes("B")&&(o=!0);continue}return t.err(`Unknown option: ${p.startsWith("--")?"--":p.slice(0,2)}
${Xi}Try \`python -h' for more information.
`),2}if(!n.length||n[0]==="-"){let p=a(Lr(e,t,n.length?n:[""]));if(p.setPath(""),e.pylast=p,t.io.in!==null&&t.io.in!==void 0){let h=t.io.in;return p.sys.d.get("stdin").s="",Hs(t,p,()=>p.runText(h,"<stdin>"))}return!t.tty||!t.term?.ask?0:Hs(t,p,()=>ya(e,t,p,{banner:!r}))}let c=n[0],u=a(Lr(e,t,n,o?{virtual:!1}:{}));o&&(u.cache=()=>{}),e.pylast=u;let d=t.sh.abs(c);t.sh.note("pyrun",d);let g=t.sh.vfs.tryGet(d)?.data;if(/^from pip\._internal/m.test(g??""))return va(e,{...t,venv:d},n.slice(1));i&&(u.iso=!0);let y=e.pydebug;y&&(e.pydebug=null,y.attach(u,d));let _=await Hs(t,u,async()=>{let p=await u.runFile(d,c);return s?ya(e,t,u,{G:u.vm.modules.get("__main__"),banner:!1}):p});return e.pyend?.(d,_,g,u),_}Rr.runsScripts=!0;async function _d(t,e,n,s){let r=Lr(t,e,[n,...s]);r.setPath(r.cwd),t.pylast=r;let i=!wa[n]&&r.find(n.split(".").at(-1),[r.cwd+"/"+n.split(".").slice(0,-1).join("/")]);if(wa[n]){let o=await Hs(e,r,()=>wa[n](t,e,r,s));return n==="unittest"&&t.pyend?.("-m unittest",o,"",r),o}if(i){let o=i.pkg?i.pkg+"/__main__.py":i.file;return r.vfs.tryGet(o)?(r.argv=[o,...s],r.sys.d.get("argv").a[0]=o,Hs(e,r,async()=>{let l=r.vfs.read(o,r.who),a=r.main();return a.d.set("__file__",o),a.d.set("__package__",n.split(".").slice(0,-1).join(".")),e.sh.note("pyrun",o),r.runText(l,o,a)})):(e.err(`/usr/bin/python3: No module named ${n}.__main__; '${n}' is a package and cannot be directly executed
`),1)}return e.err(`/usr/bin/python3: No module named ${n}
`),1}var Ea=t=>va(xc(t),t,t.args);var kn=(t,e)=>`<!doctype html>
<html>
<head><title>${t}</title></head>
<body>
<h1>${t}</h1>
${e}
</body>
</html>
`,md={200:"OK",201:"Created",204:"No Content",301:"Moved Permanently",302:"Found",304:"Not Modified",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",418:"I'm a Teapot",429:"Too Many Requests",500:"Internal Server Error",502:"Bad Gateway",503:"Service Unavailable"},gd={files01:{ip:"10.20.4.17",ports:{22:{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`},80:{http:{"GET /":{body:kn("Good morning, Harbourline","<p>Next sailing: 14:20, berth 4.</p>")}}},445:{}}},web01:{ip:"10.20.4.20",ports:{22:{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`},80:{http:{"GET /":{body:kn("Harbourline Logistics",`<p>We move your cargo.</p>
<ul>
<li><a href="/schedule">Schedule</a></li>
<li><a href="/contact">Contact</a></li>
<li><a href="http://api.harbourline.lab/v2/status">Status</a></li>
</ul>
<!-- TODO: remove /old-admin before the launch -->`)},"GET /schedule":{body:kn("Schedule",`<table>
<tr><td>Northwind</td><td>14:20</td><td>berth 4</td></tr>
<tr><td>Petrel</td><td>16:05</td><td>berth 2</td></tr>
</table>`)},"GET /contact":{body:kn("Contact",'<p>Mail: <a href="mailto:ops@harbourline.lab">ops@harbourline.lab</a></p>')},"GET /robots.txt":{type:"text/plain",body:`User-agent: *
Disallow: /old-admin
Disallow: /reports
`},"GET /old-admin":{status:403,body:kn("403 Forbidden","<p>You may not see this page.</p>")},"GET /home":{status:301,headers:{Location:"/"},body:""},"GET /slow":{delay:6e3,body:kn("Slow page","<p>At last.</p>")}}},443:{tls:!0,http:{"GET /":{body:kn("Harbourline Logistics","<p>We move your cargo.</p>")}}},8080:{http:{"GET /":{headers:{Server:"ShipSync/2.8.1"},type:"text/plain",body:`ShipSync agent
`}}}},drop:[8443]},api:{ip:"10.20.4.25",ports:{80:{http:{"GET /v2/status":{json:{status:"ok",depots:{north:"up",south:"up",east:"degraded"},queue:3}},"GET /v2/hosts":{json:[{name:"files01",ip:"10.20.4.17",owner:"ops",patched:"2026-11-02"},{name:"web01",ip:"10.20.4.20",owner:"martin",patched:"2026-08-14"},{name:"api",ip:"10.20.4.25",owner:"paige",patched:"2026-10-30"},{name:"backup01",ip:"10.20.4.60",owner:"ops",patched:"2026-06-09"}]},"GET /v2/whoami":{auth:"Bearer lab-token-5531",json:{user:"learner",role:"read-only"}},"POST /v2/tickets":{status:201,echoJson:!0}}}}},backup01:{ip:"10.20.4.60",ports:{22:{banner:`SSH-2.0-OpenSSH_8.9p1 Ubuntu-3ubuntu0.6\r
`},873:{banner:`@RSYNCD: 31.0
`},21:{banner:`220 backup01 FTP server ready\r
`,ftp:!0}}},printer:{ip:"10.20.4.71",ports:{80:{http:{"GET /":{headers:{Server:"PrintWeb/1.3"},body:kn("Office printer","<p>Toner: 12%</p>")}}},9100:{}}},laptop7:{ip:"10.20.4.88",down:!0}},bd=(t={},e={})=>{let n={...t};for(let[s,r]of Object.entries(e))n[s]=t[s]?.http&&r?.http&&typeof r.http!="function"?{...t[s],...r,http:{...t[s].http,...r.http}}:r;return n},Xs=class{constructor(e,n={}){this.m=e,this.log=[],this.hosts={};for(let[r,i]of Object.entries(gd))this.hosts[r]=structuredClone(i);for(let[r,i]of Object.entries(n))this.hosts[r]=this.hosts[r]&&!i.replace?{...this.hosts[r],...i,ports:bd(this.hosts[r].ports,i.ports)}:i;this.local={ip:"127.0.0.1",ports:{22:this.hosts.files01.ports[22],631:{}}},this.eph=40112;let s=e?.net;if(s){s.http??={};for(let[r,i]of Object.entries(this.hosts)){for(let o of[r,r+".harbourline.lab"])s.dns[o]=i.ip,!i.down&&!s.up.includes(i.ip)&&s.up.push(i.ip);for(let[o,l]of Object.entries(i.ports??{}))for(let[a,f]of Object.entries(l.http??{}))if(a.startsWith("GET "))for(let c of[r+".harbourline.lab",r,i.ip])s.http[`${l.tls?"https":"http"}://${c}${o==="80"||o==="443"?"":":"+o}${a.slice(4)}`]??={status:f.auth?401:f.status??200,headers:f.headers,type:f.json?"application/json":f.type??"text/html",body:f.auth?`{"error": "a token is needed"}
`:this.text(f)}}}}text(e){return e.json!==void 0?JSON.stringify(e.json)+`
`:e.body??""}resolve(e){if(/^\d+(\.\d+){3}$/.test(e))return e.split(".").every(r=>+r<256)?e:null;let n=e.toLowerCase().replace(/\.$/,"");if(n==="localhost"||n==="")return"127.0.0.1";if(n==="files01"&&this.m)return this.hosts.files01.ip;let s=this.hosts[n.replace(/\.harbourline\.lab$/,"")];return s?s.ip:this.m?.net?.dns?.[n]??null}host(e){return/^127\./.test(e)?this.local:Object.values(this.hosts).find(n=>n.ip===e)??null}name(e){return Object.keys(this.hosts).find(n=>this.hosts[n].ip===e)??null}knock(e,n){let s=this.host(e),r=!s||s.down?/^10\.20\.4\./.test(e)?"noroute":"drop":s.drop?.includes(n)?"drop":s.ports?.[n]?"open":"closed";return this.log.push({ip:e,port:n,r,name:this.name(e)}),this.log.length>2e4&&this.log.splice(0,5e3),this.onlog?.(),r}service(e,n){return this.host(e)?.ports?.[n]}answer(e,n,s){let r=this.service(e,n),i=s.path.split("#")[0],[o,l]=i.split("?");this.log.push({http:!0,ip:e,port:n,name:this.name(e),method:s.method,path:i,body:s.body??""}),this.onlog?.();let a=(d,g={})=>{let y=d.status??200,_=d.body??(d.json!==void 0?this.text(d):""),p={Server:"nginx/1.24.0 (Ubuntu)",Date:"Wed, 18 Nov 2026 09:14:06 GMT","Content-Type":d.json!==void 0?"application/json":(d.type??"text/html")+(/^text/.test(d.type??"text")?"; charset=utf-8":""),"Content-Length":String(new TextEncoder().encode(_).length),Connection:"keep-alive",...d.headers,...g};return{status:y,reason:md[y]??"",headers:Object.entries(p),body:s.method==="HEAD"?"":_,delay:d.delay??0}};if(!r?.http)return null;if(typeof r.http=="function")return a(r.http(s,this));let f=s.method==="HEAD"?"GET":s.method,c=r.http[`${f} ${i}`]??r.http[`${f} ${o}`];if(!c){let d=Object.keys(r.http).filter(g=>g.split(" ")[1]===o).map(g=>g.split(" ")[0]);return d.length?a({status:405,body:kn("405 Method Not Allowed","<hr>nginx/1.24.0 (Ubuntu)")},{Allow:d.join(", ")}):a({status:404,body:kn("404 Not Found","<hr>nginx/1.24.0 (Ubuntu)")})}let u=d=>s.headers?.find(([g])=>g.toLowerCase()===d)?.[1];if(c.auth&&u("authorization")!==c.auth)return a({status:401,json:{error:"a token is needed"}},{"WWW-Authenticate":"Bearer"});if(c.cookie&&!(u("cookie")??"").split("; ").includes(c.cookie))return a(c.no??{status:403,body:kn("403 Forbidden","<p>Please log in first.</p>")});if(c.form){let d=Object.fromEntries(new URLSearchParams(s.body??"")),g=Object.entries(c.form).every(([y,_])=>d[y]===_);return a(g?c.ok:c.bad)}if(c.echoJson){let d;try{d=JSON.parse(s.body)}catch{return a({status:400,json:{error:"the body is not valid JSON"}})}return a({status:c.status,json:{id:1042,...d}})}return a(c)}};function yd(t){let e=new Map,n=r=>{if(e.has(r))return e.get(r);let i={...r};if(e.set(r,i),r.c){i.c=new Map;for(let[o,l]of r.c)i.c.set(o,n(l))}return i},s=Object.create(Object.getPrototypeOf(t));return Object.assign(s,t,{listeners:new Set,root:n(t.root)})}var wd=t=>/^[\w@%+=:,./-]+$/.test(t)?t:t.includes("'")?`"${t}"`:`'${t}'`,vc=t=>{let e=t.lastIndexOf("/");return new RegExp(t.slice(1,e),t.slice(e+1)||"im")},Fr=t=>/^\/[\s\S]+\/[a-z]*$/.test(t),Yi=t=>String(t).split(`
`).map(e=>e.trimEnd()).join(`
`).replace(/^\n+|\n+$/g,""),Ji={exact:Yi,words:t=>(t.toLowerCase().match(/[\p{L}\p{N}_@/-]+(?:[.:][\p{L}\p{N}_@/-]+)*/gu)??[]).join(" "),numbers:t=>(t.match(/-?\d+(?:\.\d+)?/g)??[]).map(e=>String(+e)).join(" ")},Mr=(t,e)=>Fr(e)?vc(e).test(t):t.toLowerCase().includes(String(e).toLowerCase());async function kc(t,e,n,s){let r=yd(t.vfs),i=t.home??"/home/learner",o=t.user??"learner",l=S=>gt(S.replace(/^~/,i),i),a=l(e.file);for(let[S,C]of Object.entries(n.files??{}))r.put(l(S),C===null?{type:"d",owner:o}:C.b64?{data:atob(C.b64),bin:!0,owner:o}:{data:C,owner:o});for(let S of n.remove??[])try{r.remove(l(S),null,{recursive:!0})}catch{}s!==void 0&&r.put(a,{data:s,owner:o});let f=new Xs(null,{...t.pyconf?.net??{},...n.net??{}}),c={...t.net,listen:[...t.net?.listen??[]],http:{...t.net?.http}};f.m={net:c};let u=()=>t.now(),d=new _o({...t,vfs:r,net:c,user:o,cmds:ys,note(){}});d.cwd=n.cwd?l(n.cwd):pn(a),d.vars.PWD=d.cwd,d.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};for(let[S,C]of Object.entries(n.env??{}))d.vars[S]=C,d.exported.add(S);let g="",y="",_=null,p=null,h=[],b={};for(let S of d.exported)b[S]=d.vars[S]??"";let m=Ye(a),x=(n.args??[]).map(String),v=Array.isArray(n.stdin)?n.stdin.join(`
`)+`
`:n.stdin??"";for(let S=0;S<(n.times??1);S++){g=y="";let C=new hs({vfs:r,users:t.users,who:d.who,cwd:d.cwd,env:b,argv:[m,...x],stdin:v,write:z=>{g+=z},writeErr:z=>{y+=z},host:t.host,procs:t.procs,lan:f,virtual:!0,limit:260,maxout:4e5,wall:u,strict:!1});C.spawn=ka(d,null,{out:z=>{g+=z},err:z=>{y+=z}});try{if(n.calls){C.setPath(pn(a));let z=r.tryGet(a)?.data??"",fe=Ye(a).replace(/\.py$/,""),me=C.main();me.d.set("__name__",fe),me.d.set("__file__",a);let Ke=null;try{Ke=await C.exec($t(z,a),me.d)}catch(Ee){if(!(Ee instanceof B))throw Ee;Ke=Ee}if(Ke&&!Oe(Ke.exc.cls,k.SystemExit))y+=St(Ke.exc),_=1;else for(let[Ee]of n.calls){let Q,oe=C.vm,M=new D,pe=null,Pe=new Ie("call",function*(){return Q=yield*jn(oe,$t(Ee,"<test>",{mode:"eval"}),me.d,M),null},{max:0}),$=oe.thread(Pe,[],null,{});if(await oe.drive($),oe.threads=[],pe=$.err,pe)h.push({ex:Ee,err:pe.exc.cls.name,line:St(pe.exc).trim()});else{let P;try{P=W(Q)}catch(L){P=String(L.message)}h.push({ex:Ee,got:P})}}_===null&&(_=await C.finish(null))}else _=await C.runFile(a,m)}catch(z){if(C.show(!0),!(z instanceof xn))throw z;p=z.message,_=124}if(p)break}return{out:g,err:y,code:_,slow:p,V:r,calls:h,lan:f,P:l}}var Na=t=>Yi(t).split(`
`).filter(e=>e.trim()).slice(-1)[0]??"",vn=t=>Yi(t)===""?"(nothing)":Yi(t);function xd(t,e,n,s){let r=()=>e.err.trim()?`
(error) ${Na(e.err)}`:"";if(e.slow)return["the program ends",e.slow==="output"?"it prints without end, so the lab stopped it. Look at the condition of its loop":"it runs for ever, so the lab stopped it. Look at the condition of its loop"];if(t.calls){if(e.code&&!e.calls.length)return["the file can be imported",Na(e.err)];for(let[o,[l,a]]of t.calls.entries()){let f=e.calls[o],c=a!==void 0?String(a):n?.calls[o]?n.calls[o].err??n.calls[o].got:null;if(!f||c===null)continue;if(!(Fr(c)?vc(c).test(f.err??f.got):(f.err??f.got)===c||!f.err&&s!=="exact"&&f.got.replace(/^'|'$/g,"")===c.replace(/^'|'$/g,"")))return[`${l} gives ${/^[A-Z]\w*(Error|Exception)$/.test(c)?`the error ${c}`:c}`,f.err?`it ends with ${f.line}`:f.got]}}let i=t.out!==void 0||["has","not","err","file","knocks","noerr"].some(o=>t[o]!==void 0)||t.code!==void 0;if(n&&!t.calls&&!i){let o=Ji[t.same??s??"words"];if(t.out===void 0&&!t.has&&t.prints!==!1&&o(e.out)!==o(n.out))return[vn(n.out),vn(e.out)+r()];if(t.code===void 0&&e.code===0!=(n.code===0))return[`exit code ${n.code}`,`exit code ${e.code}${r()}`]}if(t.out!==void 0&&Ji[t.same??s??"words"](e.out)!==Ji[t.same??s??"words"](t.out))return[vn(t.out),vn(e.out)+r()];for(let o of[t.has??[]].flat())if(!Mr(e.out,o))return[t.want??`the output has ${Fr(o)?`something like ${o}`:`"${o}"`}`,vn(e.out)+r()];for(let o of[t.not??[]].flat())if(Mr(e.out,o))return[t.want??`the output does not have ${Fr(o)?o:`"${o}"`}`,vn(e.out)];if(t.err&&!Mr(e.err,t.err))return[t.want??`an error message like ${t.err}`,vn(e.err)];if(t.noerr&&/^Traceback/m.test(e.err))return[t.want??"no traceback",Na(e.err)];if(t.code==="fail"?e.code===0:t.code!==void 0&&e.code!==t.code)return[t.code==="fail"?"an exit code that is not 0":`exit code ${t.code}`,`exit code ${e.code}${r()}`];for(let o of[t.file??[]].flat()){let l=e.V.tryGet(e.P(o.path));if(o.gone){if(l)return[`${o.path} is gone`,"it is still there"];continue}if(!l)return[`the file ${o.path}`,`there is no such file${r()}`];for(let a of[o.has??[]].flat())if(!Mr(l.data,a))return[t.want??`${o.path} has ${Fr(a)?`something like ${a}`:`"${a}"`}`,vn(l.data).slice(0,400)];for(let a of[o.not??[]].flat())if(Mr(l.data,a))return[t.want??`${o.path} does not have ${a}`,vn(l.data).slice(0,400)];if(o.same&&n){let a=n.V.tryGet(n.P(o.path)),f=Ji[o.same===!0?"words":o.same];if(a&&f(a.data)!==f(l.data))return[`in ${o.path}:
${vn(a.data).slice(0,400)}`,vn(l.data).slice(0,400)]}if(o.mode&&(l.mode&511)!==parseInt(o.mode,8))return[`mode ${o.mode} for ${o.path}`,`mode ${(l.mode&511).toString(8)}`]}if(t.knocks){let[o,l]=t.knocks,a=new Set(e.lan.log.filter(c=>!c.http&&c.name===o).map(c=>c.port)),f=l.filter(c=>!a.has(c));if(f.length)return[`a connection to ${o}, port ${f[0]}`,a.size?`only ports ${[...a].slice(0,12).join(", ")}`:"no connection to that computer"]}return null}async function Ec(t,e,n,s){let r=t.home??"/home/learner",i=gt(n.file.replace(/^~/,r),r),o=s!==void 0?{data:s}:t.vfs.tryGet(i),l={id:e,file:i,ok:!1,cases:[],missing:!o,data:o?.data};if(!o)return l;let a=Ye(i);for(let f of n.cases){let c,u=null,d;try{c=await kc(t,n,f,s),n.solution&&(f.calls?.some(g=>g.length<2)||!f.calls)&&(u=await kc(t,n,f,n.solution)),d=xd(f,c,u,n.same)}catch(g){console.warn("case",e,f.name,g),d=["no error",g.message],c={out:"",err:""}}l.cases.push({name:f.name,hidden:!!f.hidden,shown:f.calls?`from ${a.replace(".py","")} import *`:`python3 ${a} ${(f.args??[]).map(g=>wd(String(g))).join(" ")}`.trim(),stdin:Array.isArray(f.stdin)?f.stdin.join(`
`):f.stdin,files:f.files,ok:!d,want:d?.[0],got:d?.[1],say:f.say})}return l.ok=l.cases.every(f=>f.ok),l}function Nc(t,e={ok:"\x1B[32m",bad:"\x1B[31m",dim:"\x1B[2m",off:"\x1B[0m"}){if(t.missing)return`check: ${t.file} does not exist yet
`;let n=i=>String(i).split(`
`).join(`
                `),s=`Checking ${Ye(t.file)}
`,r=0;for(let i of t.cases){if(r++,i.ok){s+=`  ${e.ok}ok${e.off}    ${r}  ${i.name}
`;continue}s+=`  ${e.bad}FAIL${e.off}  ${r}  ${i.name}
        run:      ${i.shown}
${i.stdin?`        input:    ${n(i.stdin)}
`:""}        expected: ${n(i.want)}
        got:      ${n(i.got)}
${i.say?`        why:      ${i.say}
`:""}`}return s+`${t.cases.filter(i=>i.ok).length} of ${t.cases.length} cases pass.${t.ok?" Well done.":""}
`}var Ta={curl:ys.curl,wget:ys.wget},qr=(t,e,n)=>{let s=[];for(let r=0;r<t.length;r++){let i=t[r];if(i==="-"+e||i==="--"+n)s.push(t[++r]??"");else if(i.startsWith("--"+n+"="))s.push(i.slice(n.length+3));else{let o=/^-[A-Za-z]+$/.test(i)&&i.endsWith(e)&&i[1]!=="-"?null:i.startsWith("-"+e)&&i.length>2?i.slice(2):null;o!==null?s.push(o):/^-[A-Za-z]{2,}$/.test(i)&&i.endsWith(e)&&!/^-[oXdHAuwbc]/.test(i)&&s.push(t[++r]??"")}}return s},Dr=t=>{/^\w+:\/\//.test(t)||(t="http://"+t);let e=/^(https?):\/\/(?:([^/@]*)@)?([^/:?#]+)(?::(\d+))?([^#]*)/i.exec(t);return e&&{tls:e[1].toLowerCase()==="https",proto:e[1].toLowerCase(),auth:e[2],host:e[3],port:+(e[4]??(e[1].toLowerCase()==="https"?443:80)),path:e[5]?e[5][0]==="/"?e[5]:"/"+e[5]:"/"}},Zi=(t,e)=>{let n=t?.resolve(e);return n&&Object.values(t.hosts).some(s=>s.ip===n)?n:null};async function Tc(t,e,n,s,r){let i=e.resolve(n.host),o=e.knock(i,n.port);if(o==="drop"||o==="noroute")return await t.wait(Math.min(r??3e3,3e3)),{e:o==="noroute"&&!r?7:28};if(o==="closed")return{e:7};let l=e.service(i,n.port);if(!l?.http)return{e:1};if(!!l.tls!==n.tls)return{e:n.tls?35:52};let a=e.answer(i,n.port,{...s,path:n.path});if(a.delay){if(r&&r<a.delay)return await t.wait(r),{e:28};await t.wait(a.delay)}return a}async function Sc(t){let e=t.sh.vfs===Js.m?.vfs?Js.m.lan:null;if(!t.args.filter(h=>/^(https?:\/\/)?[\w.-]+(:\d+)?(\/|$|\?)/i.test(h)).find(h=>Zi(e,Dr(h)?.host??"")))return Ta.curl(t);let[s,r]=mo(t,"o:OIsSLivX:d:H:fkA:u:w:b:c:m:Gg",{head:"I",silent:"s","show-error":"S",location:"L",include:"i",verbose:"v","output:":"o","remote-name":"O","request:":"X","data:":"d","data-raw:":"d","header:":"H",fail:"f",insecure:"k","user-agent:":"A","user:":"u","write-out:":"w","cookie:":"b","cookie-jar:":"c","max-time:":"m",get:"G"},{code:2});if(!r.length)throw new Za("curl: try 'curl --help' or 'curl --manual' for more information",2);let i=Dr(r[0]);if(!Zi(e,i?.host??""))return Ta.curl(t);let o=[],l=(h,b)=>{let m=o.findIndex(x=>x[0].toLowerCase()===h.toLowerCase());m>=0?o[m]=[h,b]:o.push([h,b])},a=[...qr(t.args,"d","data"),...qr(t.args,"d","data-raw").filter(h=>!qr(t.args,"d","data").includes(h))],f=a.length?a.map(h=>h[0]==="@"?(t.vfs.tryGet(t.abs(h.slice(1)))?.data??"").replace(/\n/g,""):h).join("&"):null;if(f!==null&&s.G&&(i.path+=(i.path.includes("?")?"&":"?")+f,f=null),l("Host",i.host+(/^(80|443)$/.test(i.port)?"":":"+i.port)),(s.u??i.auth)&&l("Authorization","Basic "+btoa(s.u??i.auth)),l("User-Agent",s.A??"curl/8.5.0"),l("Accept","*/*"),s.b){let h=s.b.includes("=")?null:t.vfs.tryGet(t.abs(s.b)),b=s.b.includes("=")?s.b:(h?.data??"").split(`
`).filter(m=>m&&(m[0]!=="#"||m.startsWith("#HttpOnly_"))).map(m=>m.split("	").slice(5,7).join("=")).join("; ");b&&l("Cookie",b)}f!==null&&(l("Content-Type","application/x-www-form-urlencoded"),l("Content-Length",String(new TextEncoder().encode(f).length)));for(let h of qr(t.args,"H","header")){let b=/^([^:]+):\s*(.*)$/.exec(h);b&&l(b[1].trim(),b[2])}let c=s.X??(s.I?"HEAD":f!==null?"POST":"GET"),u=s.m?+s.m*1e3:null,d,g="",y={};for(let h=0;;h++){if(!Zi(e,i.host))return t.err(`curl: (6) Could not resolve host: ${i.host}
`),6;if(s.v&&t.err(`*   Trying ${e.resolve(i.host)}:${i.port}...
`),d=await Tc(t,e,i,{method:c,headers:o,body:f},u),d.e)return(!s.s||s.S)&&t.err(d.e===7?`curl: (7) Failed to connect to ${i.host} port ${i.port} after 3 ms: Couldn't connect to server
`:d.e===28?`curl: (28) Connection timed out after ${u??13e4} milliseconds
`:d.e===1?`curl: (1) Received HTTP/0.9 when not allowed
`:d.e===35?`curl: (35) error:0A00010B:SSL routines::wrong version number
`:`curl: (52) Empty reply from server
`),d.e;t.sh.note("http",r[0],d.status);let b=`HTTP/1.1 ${d.status} ${d.reason}
`+d.headers.map(([S,C])=>`${S}: ${C}
`).join("")+`
`;s.v&&t.err(`* Connected to ${i.host} (${e.resolve(i.host)}) port ${i.port}
> ${c} ${i.path} HTTP/1.1
${o.map(([S,C])=>`> ${S}: ${C}
`).join("")}> 
`+b.trimEnd().split(`
`).map(S=>`< ${S}
`).join("")+`< 
`),(s.i||s.I)&&(g+=b);let m=S=>d.headers.find(([C])=>C.toLowerCase()===S)?.[1],x=m("set-cookie");if(x){let[S,...C]=x.split(";")[0].split("=");y[S]=C.join("="),(s.b!==void 0||s.c!==void 0)&&l("Cookie",Object.entries(y).map(z=>z.join("=")).join("; "))}let v=m("location");if(!s.L||!v||d.status<300||d.status>399||h>20)break;i=Dr(new URL(v,`${i.proto}://${i.host}:${i.port}${i.path}`).href),l("Host",i.host),d.status<307&&c!=="HEAD"&&!s.X&&(c="GET",f=null)}if(s.c){let h=`# Netscape HTTP Cookie File

`+Object.entries(y).map(([b,m])=>`${i.host}	FALSE	/	FALSE	0	${b}	${m}
`).join("");s.c==="-"?g=h:t.vfs.write(t.abs(s.c),h,t.who)}if(s.f&&d.status>=400)return t.err(`curl: (22) The requested URL returned error: ${d.status}
`),22;let _=s.I?g:s.c==="-"?d.body+g:g+d.body,p=s.O?Ye(i.path.split("?")[0]):s.o;return s.O&&!p?(t.err(`curl: (23) Failed to extract a filename from the URL to use for storage!
`),23):(p&&p!=="-"?(t.vfs.write(t.abs(p),_,t.who),t.sh.note("wrote",t.abs(p))):t.out(_),s.w&&t.out(s.w.replace(/%\{(http_code|response_code)\}/g,d.status).replace(/\\n/g,`
`)),0)}async function $c(t){let e=t.sh.vfs===Js.m?.vfs?Js.m.lan:null,n=t.args.find(u=>Zi(e,Dr(u)?.host??"")),s=/(?:^|\s)(?:-[a-zA-Z]*O|--output-document[= ])\s*-(?:\s|$)/.test(t.args.join(" "));if(!n||!s&&!t.args.some(u=>/^--(header|post-data|user-agent)/.test(u)))return Ta.wget(t);let[r,i]=mo(t,"O:qcP:",{quiet:"q","output-document:":"O","header:":"H","post-data:":"d","user-agent:":"A"}),o=Dr(i[0]),l=[["Host",o.host],["User-Agent",r.A??"Wget/1.21.4"]];r.d!==void 0&&l.push(["Content-Type","application/x-www-form-urlencoded"]);for(let u of qr(t.args,"\0","header")){let d=/^([^:]+):\s*(.*)$/.exec(u);d&&l.push([d[1],d[2]])}let a=u=>{r.q||t.err(u)};a(`--${go("%F %T",t.sh.now())}--  ${i[0]}
`);let f=await Tc(t,e,o,{method:r.d!==void 0?"POST":"GET",headers:l,body:r.d??null});if(f.e)return a(`Connecting to ${o.host}|${e.resolve(o.host)}|:${o.port}... failed: ${f.e===28?"Connection timed out":"Connection refused"}.
`),4;if(t.sh.note("http",i[0],f.status),a(`Connecting to ${o.host}|${e.resolve(o.host)}|:${o.port}... connected.
HTTP request sent, awaiting response... ${f.status} ${f.reason}
`),f.status>=400)return a(`${go("%F %T",t.sh.now())} ERROR ${f.status}: ${f.reason}.
`),f.status===401?6:8;let c=r.O??(Ye(o.path.split("?")[0])||"index.html");return c==="-"?t.out(f.body):(t.vfs.write(t.abs(c),f.body,t.who),t.sh.note("wrote",t.abs(c)),a(`Saving to: '${c}'
`)),0}var Js={m:null};var kd=new Set("abs all any ascii bin bool breakpoint bytearray bytes callable chr classmethod compile complex delattr dict dir divmod enumerate eval exec exit filter float format frozenset getattr globals hasattr hash help hex id input int isinstance issubclass iter len list locals map max memoryview min next object oct open ord pow print property quit range repr reversed round set setattr slice sorted staticmethod str sum super tuple type vars zip".split(" ")),vd=new Set(["None","True","False"]);function Ic(t){let e=[],n=(a,f)=>{if(!f)return;let c=e.at(-1);c&&c[0]===a?c[1]+=f:e.push([a,f])},s=0,r="",i=t.length,o=(a,f)=>{let c=/f/i.test(a),u=/r/i.test(a);for(n("s",a+f),s+=a.length+f.length;s<i;){if(t.startsWith(f,s)){n("s",f),s+=f.length;return}let d=t[s];if(d===`
`&&f.length===1)return;if(d==="\\"&&!u){n("e",t.slice(s,s+2)),s+=2;continue}if(d==="\\"){n("s",t.slice(s,s+2)),s+=2;continue}if(c&&d==="{"){if(t[s+1]==="{"){n("e","{{"),s+=2;continue}n("e","{"),s++;let g=1;for(;s<i&&g>0;){let y=t[s];if(y===`
`&&f.length===1)break;if(y==="{")g++;else if(y==="}"){if(g--,!g){n("e","}"),s++;break}}else{if(t.startsWith(f,s))break;if(y==='"'||y==="'"){o("",y);continue}else if(y===":"&&g===1||y==="!"&&g===1&&t[s+1]!=="="){let _=s;for(;_<i&&t[_]!=="}"&&t[_]!==`
`&&t[_]!=="{"&&!t.startsWith(f,_);)_++;n("e",t.slice(s,_)),s=_;continue}}l()}continue}n("s",d),s++}},l=()=>{let a=/^(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?|\.\d+)/.exec(t.slice(s,s+60));if(a&&!/[\w]$/.test(r)){n("n",a[0]),s+=a[0].length,r=a[0];return}let f=/^[\p{L}_][\p{L}\p{N}_]*/u.exec(t.slice(s,s+120));if(f){let u=f[0],d=vd.has(u)?"n":Io.has(u)||(u==="match"||u==="case")&&/(^|\n)[ \t]*$/.test(t.slice(Math.max(0,s-80),s))&&/^[ \t]+[^=.\s(]/.test(t.slice(s+u.length,s+u.length+9))?"k":r==="def"||r==="class"?"f":r==="."?t[s+u.length]==="("?"m":"":kd.has(u)?"b":u==="self"||u==="cls"?"v":t[s+u.length]==="("?"m":"";n(d,u),s+=u.length,r=u;return}let c=t[s];n("",c),/\s/.test(c)||(r=c),s++};for(;s<i;){let a=t[s];if(a==="#"){let c=t.indexOf(`
`,s);c<0&&(c=i),n("c",t.slice(s,c)),s=c;continue}if(a==="@"&&/(^|\n)[ \t]*$/.test(t.slice(Math.max(0,s-80),s))){let c=/^@[\w.]*/.exec(t.slice(s,s+80));n("d",c[0]),s+=c[0].length;continue}let f=/^([rRbBuUfF]{0,2})("""|'''|"|')/.exec(t.slice(s,s+5));if(f&&!/\w$/.test(f[1]?t[s-1]??"":"")){o(f[1],f[2]),r='x"';continue}l()}return e}var zr=(t,e=22)=>A("span.i",{html:`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`}),ln={files:'<path d="M9 4h7l4 4v9H9z"/><path d="M9 8H5v12h10v-3"/>',debug:'<path d="M8 5l10 6-10 6z"/><circle cx="7" cy="18" r="3"/><path d="M4 16.500l-1.500-1M10 16.500l1.500-1M7 15v-1"/>',test:'<path d="M9 4h6M10 4v6l-5 9h14l-5-9V4M7.500 15h9"/>',over:'<path d="M4 12a8 8 0 0 1 15-3M19 4v5h-5"/><circle cx="12" cy="17" r="1.800"/>',into:'<path d="M12 4v9M8 9.500l4 4 4-4"/><circle cx="12" cy="18.500" r="1.800"/>',out:'<path d="M12 14V5M8 8.500l4-4 4 4"/><circle cx="12" cy="18.500" r="1.800"/>',cont:'<path d="M6 5v14M10 5l9 7-9 7z"/>',stop:'<rect x="6" y="6" width="12" height="12"/>',restart:'<path d="M5 12a7 7 0 1 0 2-5M5 4v4h4"/>',newf:'<path d="M6 4h8l4 4v4M6 4v16h6M17 15v6M14 18h6"/>',py:'<path d="M8 4h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-4a2 2 0 0 0-2 2v2H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6M10 6.500h.01M16 9h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6M10 13v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2M14 17.500h.01"/>'},Ed=/Mac|iPhone|iPad/.test(globalThis.navigator?.platform??"")?"⌘":"Ctrl+",Qi=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function Nd(t,e){let n=[],s=c=>{for(let u of c)n.push({sev:"warn",l:u.l,c:0,ec:999,m:u.m,k:"SyntaxWarning"})},r;try{r=$t(t,e,{warn:s})}catch(c){if(!(c instanceof B))throw c;let u=c.exc.sy;return[{sev:"error",l:u.l,c:Math.max(0,u.c),ec:u.el===u.l&&u.ec>u.c?u.ec:u.c+1,m:c.exc.args[0],k:c.exc.cls.name}]}let i=new Set(["__name__","__file__","__doc__","__builtins__","__annotations__","__package__","__spec__","__debug__","__loader__","WindowsError",...Object.keys(dt),...Object.keys(k).filter(c=>k[c]instanceof H)]),o=!1,l=[],a=new Map,f=(c,u)=>{let d=u?new Set(u):null;for(let g=0;g<c.ops.length;g+=2){let y=c.ops[g],_=c.ops[g+1];if(y===N.SGLOBAL||y===N.SNAME&&c.name==="<module>"&&!d)i.add(c.names[_]);else if(y===N.SNAME&&d)d.add(c.names[_]);else if(y===N.IMPSTAR)o=!0;else if(y===N.LGLOBAL||y===N.LNAME){let p=c.names[_];d?.has(p)||l.push([p,c.pos[g/2]]),(p==="exec"||p==="globals")&&(o=!0)}}for(let g of c.consts)g instanceof tn&&f(g,g.kind==="class"?[]:null)};if(f(r,null),!o){let c=new Set;for(let[u,d]of l)!i.has(u)&&!c.has(u+d)&&(c.add(u+d),n.push({sev:"warn",l:d[0],c:d[1],ec:d[2]===d[0]?d[3]:d[1]+u.length,m:`"${u}" is not defined`,k:""}))}return n}var jc={title:"Code Editor",w:1080,h:660,min:[320,380],single:!0,desc:"python program editor debugger tests write code",create(t,e){let n=e.machine,s=e.state,r=n.py,i=()=>({name:n.user,...n.users[n.user]}),o=n.home??"/home/learner",l=E=>E.startsWith(o+"/")?"~"+E.slice(o.length):E,a=[],f=null,c="files",u="term",d=!1,g=null,y=new Set([o]),_=[],p=0,h=new Map,b=A("pre.pe-pre",{ariaHidden:"true"}),m=A("textarea.pe-ta",{spellcheck:!1,wrap:"off",ariaLabel:"Program",autocapitalize:"off",autocomplete:"off"}),x=A("div.pe-gut"),v=A("div.pe-marks",{ariaHidden:"true"});m.setAttribute("autocorrect","off"),m.dataset.focus="";let S=A("div.pe-sc",{},x,A("div.pe-st",{},v,b,m)),C=A("div.pe-empty",{},A("p",{},"Open a file on the left, or make a new one."),A("button.btn.sm.pri",{type:"button",onClick:()=>Pa()},"New File"),A("dl",{},[["Save","S"],["Find","F"],["Run","F5"],["Debug","F5"],["Set a breakpoint","F9"]].map(([E,T],I)=>[A("dt",{},E),A("dd",{},A("kbd",{},I===2?"Ctrl+F5":I>2?T:Ed+T))]))),z=()=>a.find(E=>E.path===f)??null,fe=E=>E.text!==E.saved,me=()=>m.value.split(`
`),Ke=E=>!E.path||/\.py$/.test(E.path)||!/\.\w+$/.test(E.path)&&/^#!.*python/.test(E.text),Ee=20,Q=()=>{let E=z();if(!E)return;dn(b).append(...(Ke(E)||/\.json$/.test(E.path)?Ic(m.value):[["",m.value]]).map(([I,O])=>I?A("span",{class:"y-"+I},O):O),`
`);let T=me();x.childElementCount!==T.length&&dn(x).append(...T.map((I,O)=>A("button",{type:"button",tabIndex:-1,"data-l":O+1,ariaLabel:`Breakpoint in line ${O+1}`},O+1))),M()},oe=()=>{let E=A("span",{style:{visibility:"hidden",position:"absolute",whiteSpace:"pre"}},"M".repeat(50));b.append(E);let T=E.getBoundingClientRect().width/50;return E.remove(),T||8},M=()=>{let E=z();if(!E)return;let T=h.get(E.path)??new Set,I=E.probs??[],O=new Map(I.map(be=>[be.l,be.sev])),ae=m.value.slice(0,m.selectionStart).split(`
`).length;for(let be of x.children){let re=+be.dataset.l;be.className=[T.has(re)&&"bp",O.has(re)&&"pr-"+O.get(re),re===ae&&"here",g?.at?.path===E.path&&g.at.line===re&&"now"].filter(Boolean).join(" ")}dn(v);let te=oe(),ve=me();v.append(A("div.pe-line",{style:{top:(ae-1)*Ee+"px"}})),g?.at?.path===E.path&&v.append(A("div.pe-now",{class:g.at.bad?"bad":"",style:{top:(g.at.line-1)*Ee+"px"}}));for(let be of I){let re=ve[be.l-1]??"",Le=be.k==="SyntaxWarning"?re.length-re.trimStart().length:Math.min(be.c,re.length),it=Math.max(Le+1,Math.min(be.ec,Math.max(re.length,Le+1)));v.append(A("i.pe-sq",{class:be.sev,style:{top:(be.l-1)*Ee+"px",left:Le*te+"px",width:(it-Le)*te+"px"}}))}if(Te.on)for(let[be,re]of Te.hits){let Le=m.value.slice(0,be).split(`
`);v.append(A("i.pe-hit",{class:Te.hits[Te.i]?.[0]===be?"on":"",style:{top:(Le.length-1)*Ee+"px",left:Le.at(-1).length*te+"px",width:(re-be)*te+"px"}}))}},pe=()=>{let E=z();if(!(d||!E)){try{E.probs=/\.py$/.test(E.path)||/^#!.*python/.test(E.text)?Nd(E.text,E.path):[]}catch(T){console.warn(T),E.probs=[]}s?.set("pe.problems",E.probs.length),M(),sr(),u==="probs"&&co(),er()}},Pe=0,$=()=>{let E=z();E&&(E.text=m.value,Q(),sr(),Zs(),clearTimeout(Pe),Pe=setTimeout(pe,350),Te.on&&bs(!1))},P=(E,T=0)=>{m.focus(),document.execCommand?.("insertText",!1,E)||m.setRangeText(E,m.selectionStart,m.selectionEnd,"end"),T&&m.setSelectionRange(m.selectionStart-T,m.selectionStart-T),$()},L=(E=m.selectionStart)=>{let T=m.value.lastIndexOf(`
`,E-1)+1,I=m.value.indexOf(`
`,E);return I<0&&(I=m.value.length),[T,I]},q=()=>{let E=m.selectionStart,T=m.selectionEnd;return[L(E)[0],L(T>E&&m.value[T-1]===`
`?T-1:T)[1]]},U=(E,T,I,O,ae)=>{m.focus(),m.setSelectionRange(E,T),!document.execCommand?.("insertText",!1,I)&&I?m.setRangeText(I,E,T,"end"):!I&&E!==T&&document.execCommand?.("delete"),m.setSelectionRange(O,ae??O),$()},ne={"(":")","[":"]","{":"}",'"':'"',"'":"'"},K=!1,je=E=>{let T=E.key,I=E.ctrlKey||E.metaKey,O=m.selectionStart,ae=m.selectionEnd,te=m.value,ve=()=>{E.preventDefault(),E.stopPropagation()};if(T==="F5"){ve(),E.shiftKey?Xr():I?Kr():g?g.go?.("c"):nr();return}if(T==="F9"){ve(),po(te.slice(0,O).split(`
`).length);return}if(T==="F10"&&g){ve(),g.go?.("n");return}if(T==="F11"&&g){ve(),g.go?.(E.shiftKey?"r":"s");return}if(I&&!E.altKey){let be=T.toLowerCase();if(be==="s"){ve(),Gr();return}if(be==="f"){ve(),Ur(!1);return}if(be==="h"){ve(),Ur(!0);return}if(be==="g"){ve(),ct();return}if(T==="/"){ve(),Je();return}if(be==="k"&&E.shiftKey){ve();let[re,Le]=q();U(re,Math.min(te.length,Le+1),"",Math.min(re,te.length));return}if(T==="`"){ve(),Zt("term");return}if(be==="enter"){ve();let re=L()[1];m.setSelectionRange(re,re),P(`
`+/^\s*/.exec(te.slice(...L()))[0]);return}if(T==="]"||T==="["){ve(),Re(T==="[");return}return}if(document.activeElement===m){if(E.altKey&&(T==="ArrowUp"||T==="ArrowDown")){ve();let[be,re]=q(),Le=te.slice(be,re);if(E.shiftKey){U(re,re,`
`+Le,T==="ArrowDown"?O+Le.length+1:O,T==="ArrowDown"?ae+Le.length+1:ae);return}if(T==="ArrowUp"){if(!be)return;let it=L(be-1)[0],Ht=te.slice(it,be-1);U(it,re,Le+`
`+Ht,O-Ht.length-1,ae-Ht.length-1)}else{if(re>=te.length)return;let it=L(re+1)[1],Ht=te.slice(re+1,it);U(be,it,Ht+`
`+Le,O+Ht.length+1,ae+Ht.length+1)}return}if(T==="Escape"){Te.on&&(ve(),Br()),K=!0;return}if(T==="Tab"&&!K){ve(),E.shiftKey?Re(!0):O!==ae&&te.slice(O,ae).includes(`
`)?Re(!1):P(" ".repeat(4-(O-L()[0])%4));return}if(K=!1,!E.isComposing){if(T==="Enter"){ve();let[be]=L(O),re=te.slice(be,O),Le=/^\s*/.exec(re)[0],it=re.replace(/#.*$/,"").trimEnd();if(/:$/.test(it))Le+="    ";else if(/^\s*(return|break|continue|pass|raise)\b/.test(it)&&Le.length>=4&&!/[([{,\\]$/.test(it))Le=Le.slice(4);else if(/[([{]$/.test(it)){if(ne[it.at(-1)]===te[ae]){P(`
${Le}    
${Le}`,Le.length+1);return}Le+="    "}P(`
`+Le);return}if(T==="Backspace"&&O===ae&&O>0){let[be]=L(O),re=te.slice(be,O);if(re&&!re.trim()&&re.length%4===0){ve(),U(O-4,O,"",O-4);return}ne[te[O-1]]&&ne[te[O-1]]===te[O]&&(ve(),U(O-1,O+1,"",O-1));return}if(T==="Home"&&!E.shiftKey){let[be]=L(O),re=be+/^\s*/.exec(te.slice(be))[0].replace(/\n.*/s,"").length;ve();let Le=O===re?be:re;m.setSelectionRange(Le,Le),M();return}if(T.length===1&&O!==ae&&ne[T]){ve();let be=te.slice(O,ae);P(T+be+ne[T]),m.setSelectionRange(O+1,ae+1);return}if(Object.values(ne).includes(T)&&te[O]===T&&O===ae&&!(/["']/.test(T)&&te[O-1]==="\\")){ve(),m.setSelectionRange(O+1,O+1),M();return}ne[T]&&/^$|[\s)\]},:;]/.test(te[O]??"")&&!(/["']/.test(T)&&(/\w/.test(te[O-1]??"")&&!/(^|\W)[rbfRBF]{1,2}$/.test(te.slice(Math.max(0,O-3),O))||te[O-1]===T))&&(ve(),P(T+ne[T],1))}}};t.addEventListener("keydown",E=>{(!E.target.closest?.(".pe-term")||E.key==="F5"||g&&/^F1[01]$/.test(E.key))&&je(E)});let Re=E=>{let[T,I]=q(),O=m.selectionStart,ae=m.selectionEnd,te=m.value.slice(T,I).split(`
`),ve=0,be=0,re=te.map((Le,it)=>{let Ht=E?Le.replace(/^( {1,4}|\t)/,""):Le&&"    "+Le;return it||(ve=Ht.length-Le.length),be+=Ht.length-Le.length,Ht}).join(`
`);U(T,I,re,Math.max(T,O+ve),ae+be)},Je=()=>{let[E,T]=q(),I=m.selectionStart,O=m.selectionEnd,ae=m.value.slice(E,T).split(`
`),te=ae.filter(re=>re.trim()).every(re=>/^\s*#/.test(re)),ve=Math.min(...ae.filter(re=>re.trim()).map(re=>/^\s*/.exec(re)[0].length),99),be=ae.map(re=>re.trim()?te?re.replace(/^(\s*)# ?/,"$1"):re.slice(0,ve)+"# "+re.slice(ve):re).join(`
`);U(E,T,be,Math.max(E,I+(te?-2:2)),O+be.length-(T-E)),s?.set("pe.comment")};m.addEventListener("input",$);for(let E of["keyup","click","select"])m.addEventListener(E,()=>{M(),sr()});x.addEventListener("click",E=>{let T=+E.target.dataset?.l;T&&po(T)});let ct=()=>e.desk.ask({title:"Go to line",body:`Current line: ${m.value.slice(0,m.selectionStart).split(`
`).length}. Type a number between 1 and ${me().length}.`,value:"",ok:"Go",icon:"pyedit",run:E=>Mt(+E||1)}),Mt=(E,T=0)=>{let I=me();E=Math.max(1,Math.min(I.length,E));let O=I.slice(0,E-1).reduce((ae,te)=>ae+te.length+1,0)+Math.min(T,I[E-1].length);m.focus(),m.setSelectionRange(O,O),S.scrollTop=Math.max(0,(E-1)*Ee-S.clientHeight/2),M(),sr()},Te={on:!1,hits:[],i:0,cs:!1,re:!1},fn=A("input",{placeholder:"Find",ariaLabel:"Find",spellcheck:!1,autocapitalize:"off",onInput:()=>bs(!0),onKeydown:E=>{E.stopPropagation(),E.key==="Enter"&&(E.preventDefault(),ro(E.shiftKey?-1:1)),E.key==="Escape"&&Br()}}),gs=A("input",{placeholder:"Replace",ariaLabel:"Replace with",spellcheck:!1,autocapitalize:"off",onKeydown:E=>{E.stopPropagation(),E.key==="Enter"&&(E.preventDefault(),ja()),E.key==="Escape"&&Br()}}),to=A("small",{role:"status"}),Sa=(E,T,I)=>{let O=A("button.pe-tg",{type:"button",title:T,ariaPressed:"false",onClick:()=>{Te[I]=!Te[I],O.classList.toggle("on",Te[I]),O.ariaPressed=String(Te[I]),bs(!0)}},E);return O},$a=A("div",{hidden:!0},gs,A("button.btn.sm",{type:"button",onClick:()=>ja()},"Replace"),A("button.btn.sm",{type:"button",onClick:()=>Oc()},"All")),no=A("div.pe-find",{hidden:!0,role:"search"},A("div",{},fn,Sa("Aa","Match Case","cs"),Sa(".*","Use Regular Expression","re"),to,A("button.ib",{type:"button",title:"Previous (Shift+Enter)",onClick:()=>ro(-1)},Xt("up",16)),A("button.ib",{type:"button",title:"Next (Enter)",style:{transform:"scaleY(-1)"},onClick:()=>ro(1)},Xt("up",16)),A("button.ib",{type:"button",title:"Close (Escape)",onClick:()=>Br()},Xt("close",16))),$a),so=()=>{try{return new RegExp(Te.re?fn.value:fn.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g"+(Te.cs?"":"i"))}catch{return null}},bs=E=>{Te.hits=[];let T=fn.value?so():null;if(T){for(let I of m.value.matchAll(T))if(!I[0]||(Te.hits.push([I.index,I.index+I[0].length]),Te.hits.length>999))break}E&&(Te.i=Math.max(0,Te.hits.findIndex(I=>I[0]>=m.selectionStart))),to.textContent=fn.value?Te.hits.length?`${Math.min(Te.i,Te.hits.length-1)+1} of ${Te.hits.length}`:"No results":"",M(),E&&Te.hits.length&&Ia()},Ia=()=>{let E=Te.hits[Te.i];E&&(S.scrollTop=Math.max(0,(m.value.slice(0,E[0]).split(`
`).length-1)*Ee-S.clientHeight/2))},ro=E=>{Te.hits.length&&(Te.i=(Te.i+E+Te.hits.length)%Te.hits.length,bs(!1),Ia(),m.setSelectionRange(...Te.hits[Te.i]))},ja=()=>{let E=Te.hits[Te.i];E&&(U(E[0],E[1],Te.re?m.value.slice(...E).replace(so(),gs.value):gs.value,E[0]),bs(!0),gs.focus())},Oc=()=>{let E=so();if(!E||!Te.hits.length)return;let T=Te.hits.length;U(0,m.value.length,m.value.replace(E,Te.re?gs.value:()=>gs.value),0),to.textContent=`${T} replaced`},Ur=E=>{Te.on=!0,no.hidden=!1,$a.hidden=!E;let T=m.value.slice(m.selectionStart,m.selectionEnd);T&&!T.includes(`
`)&&(fn.value=T),fn.focus(),fn.select(),bs(!0)},Br=()=>{Te.on=!1,no.hidden=!0,Te.hits=[],M(),m.focus()},Dn=E=>{let T=z();T&&(T.sel=[m.selectionStart,m.selectionEnd],T.top=S.scrollTop),f=E;let I=z();S.hidden=!I,C.hidden=!!I,I&&(m.value=I.text,Q(),m.setSelectionRange(...I.sel??[0,0]),S.scrollTop=I.top??0,I.probs||pe());for(let O of ao.children)O.hidden=!!I&&!Ke(I);e.setTitle(I?`${Ye(I.path??"Untitled")} - Code Editor`:"Code Editor"),Zs(),It(),sr(),M(),er()},En=E=>{if(!a.some(T=>T.path===E)){let T,I=n.vfs.tryGet(E);try{if(T=n.vfs.read(E,i()),I?.bin)throw new Error("This is not a text file")}catch(O){return ws("bad"),e.desk.notify(`Cannot open ${Ye(E)}`,O.message+".",{icon:"pyedit",kind:"bad"}),!1}a.push({path:E,text:T,saved:T}),s?.note("read",E)}return s?.set("pe.file",E),Dn(E),!0},io=E=>{try{n.vfs.write(E.path,E.text,i())}catch(T){return ws("bad"),e.desk.notify(`Could not save ${Ye(E.path)}`,`${T.message}. You may write into your own folders.`,{icon:"pyedit",kind:"bad"}),!1}return E.saved=E.text,s?.note("wrote",E.path),s?.set("pe.saved",E.path),Zs(),It(),pe(),!0},Gr=E=>{let T=z();return T?(T.text=m.value,T.untitled?(e.desk.ask({title:"Save As",body:`The file goes into ${l(o)}. A Python program ends in .py`,value:T.name??"untitled.py",ok:"Save",icon:"pyedit",run:I=>{if(!I?.trim())return;let O=gt(I.trim().replace(/^~/,o),o);if(n.vfs.tryGet(O)?.t==="d"){e.desk.notify("That is a folder",I,{kind:"bad"});return}a=a.filter(ae=>ae===T||ae.path!==O),T.path=O,T.untitled=!1,f=O,io(T)&&(Dn(O),E?.())}}),!1):io(T)?(ws("tick"),E?.(),!0):!1):!1},Cc=0,Pa=()=>{let E=`\0Untitled-${++Cc}`;a.push({path:E,name:"untitled.py",untitled:!0,text:"",saved:""}),Dn(E),m.focus()},Vr=E=>E.untitled?E.path.slice(1):Ye(E.path),oo=E=>{let T=()=>{let I=a.indexOf(E);a.splice(I,1),f===E.path?Dn(a[Math.min(I,a.length-1)]?.path??null):Zs()};if(!fe(E))return T();e.desk.ask({title:`Do you want to save the changes you made to ${Vr(E)}?`,body:"Your changes will be lost if you don't save them.",ok:"Don't Save",danger:!0,icon:"pyedit",run:T})},Aa=A("div.pe-tabs",{role:"tablist"}),ao=A("div.pe-acts",{},A("button.pe-run",{type:"button",title:"Run Python File (Ctrl+F5)",onClick:()=>Kr()},Xt("play",18),A("span",{},"Run")),A("button.pe-run",{type:"button",title:"Debug Python File (F5)",onClick:()=>nr()},zr(ln.debug,18))),Zs=()=>{dn(Aa).append(...a.map(E=>A("div.pe-tab",{class:E.path===f?"on":"",role:"tab",ariaSelected:String(E.path===f),title:E.untitled?"":l(E.path),onClick:()=>Dn(E.path),onAuxclick:T=>{T.button===1&&oo(E)}},A("span",{},Vr(E)),A("button",{type:"button",ariaLabel:`Close ${Vr(E)}`,class:fe(E)?"dirty":"",onClick:T=>{T.stopPropagation(),oo(E)}},fe(E)?A("i",{},"●"):null,Xt("close",14))))),ao.hidden=!a.length},cn=A("div.pe-side"),Oa=A("div.pe-rail",{role:"tablist"}),Ca=[["files","Explorer",ln.files],["debug","Run and Debug",ln.debug],["test","Testing",ln.test]],La=()=>dn(Oa).append(...Ca.map(([E,T,I])=>{let O=E==="test"?Object.values(r.tests).filter(ae=>{let te=r.results[ae.id];return te&&!te.missing&&!te.ok}).length:0;return A("button",{type:"button",role:"tab",title:T,ariaLabel:T,"data-k":E,class:c===E?"on":"",onClick:()=>{c=c===E?null:E,c&&s?.set("pe.side",c),It()}},zr(I),O?A("b",{},O):"")})),Qs=(E,T,I)=>A("details.pe-sec",{open:!0},A("summary",{},A("span",{},E),I),A("div",{},T)),Ra=(E,T)=>{let I;try{I=n.vfs.list(E,i())}catch{return[]}return I=I.filter(([O])=>O[0]!=="."||O===".venv").sort((O,ae)=>(O[1].t==="d"?0:1)-(ae[1].t==="d"?0:1)),I.flatMap(([O,ae])=>{let te=E+"/"+O,ve=ae.t==="d",be=A("button.pe-row",{type:"button",class:te===f?"on":"",style:{paddingLeft:10+T*14+"px"},title:l(te),onClick:()=>{ve?(y.has(te)?y.delete(te):y.add(te),It()):(En(te),lo()&&(c=null,It()))},onContextmenu:re=>e.desk.menu(re,[ve?{label:"New File...",run:()=>Ma(te)}:{label:"Open",run:()=>En(te)},null,{label:"Rename...",run:()=>Lc(te)},{label:"Delete",danger:!0,run:()=>Rc(te,ve)}])},ve?A("span.pe-ch",{class:y.has(te)?"on":""},Xt("fwd",14)):/\.py$/.test(O)?A("span.pe-py",{},zr(ln.py,16)):A("span.pe-ch"),A("span",{},O));return ve&&y.has(te)?[be,...Ra(te,T+1)]:[be]})},Ma=E=>e.desk.ask({title:"New File",body:`In ${l(E)==="~"?"your home folder":l(E)}`,value:"",ok:"Create",icon:"pyedit",run:T=>{if(!T?.trim())return;let I=gt(T.trim().replace(/^~/,o),E);if(n.vfs.tryGet(I)){En(I);return}try{n.vfs.write(I,"",i())}catch(O){e.desk.notify("Could not make the file",O.message,{kind:"bad"});return}s?.note("wrote",I),En(I),m.focus()}}),Lc=E=>e.desk.ask({title:"Rename",value:Ye(E),ok:"Rename",icon:"pyedit",run:T=>{if(!T?.trim()||T===Ye(E))return;let I=pn(E)+"/"+T.trim();try{n.vfs.move(E,I,i())}catch(O){e.desk.notify("Could not rename it",O.message,{kind:"bad"});return}for(let O of a)O.path===E&&(O.path=I);f===E&&(f=I),Dn(f)}}),Rc=(E,T)=>e.desk.ask({title:`Are you sure you want to delete '${Ye(E)}'?`,body:"There is no way back in this simulation.",ok:"Delete",danger:!0,icon:"pyedit",run:()=>{try{n.vfs.remove(E,i(),{recursive:T})}catch(I){e.desk.notify("Could not delete it",I.message,{kind:"bad"});return}a=a.filter(I=>I.path!==E),f===E?Dn(a[0]?.path??null):It()}}),lo=()=>t.clientWidth<640,Fa=(E,T=0)=>{let I;try{I=W(E)}catch{I="(cannot be shown)"}return I.length>160?I.slice(0,160)+"...":I},Mc=E=>E instanceof D?E.items().slice(0,100).map(([T,I])=>[W(T),I]):E instanceof ue||E instanceof G?E.a.slice(0,100).map((T,I)=>[String(I),T]):E instanceof _e&&E.d instanceof D?E.d.items().map(([T,I])=>[String(T),I]):[],fo=(E,T,I=0)=>{let O=I<4?Mc(T):[],ae=[A("b",{},E),": ",A("span",{class:typeof T=="string"?"y-s":typeof T=="number"?"y-n":""},Fa(T))];if(!O.length)return A("div.pe-var",{style:{paddingLeft:20+I*12+"px"}},ae);let te=A("div");return A("details.pe-vd",{onToggle:ve=>{ve.target.open&&!te.childElementCount&&te.append(...O.map(([be,re])=>fo(be,re,I+1)))}},A("summary.pe-var",{style:{paddingLeft:6+I*12+"px"}},ae),te)},qa=(E,T)=>typeof E!="string"||/^__.*__$/.test(E)||T instanceof Ue||T instanceof $e||T instanceof H||T instanceof Ie,It=()=>{if(La(),cn.hidden=!c,t.firstChild?.classList.toggle("sided",!!c),!!c){if(dn(cn),c==="files"&&cn.append(A("div.pe-sh",{},"Explorer"),Qs(Ye(o).toUpperCase(),A("div.pe-tree",{},Ra(o,0)),A("button.ib",{type:"button",title:"New File...",ariaLabel:"New File",onClick:E=>{E.preventDefault(),Ma(o)}},zr(ln.newf,17)))),c==="debug"){if(cn.append(A("div.pe-sh",{},"Run and Debug")),!g)cn.append(A("div.pe-pad",{},A("button.btn.sm.pri",{type:"button",onClick:()=>nr()},"Run and Debug"),A("p.dim",{},"Click left of a line number to set a breakpoint (F9). The program stops there, and you see all variables.")));else{let T=g.at?.f;cn.append(Qs("Variables",T?[A("div.pe-sub",{},"Locals"),...(()=>{let I=yn(T).items().filter(([O,ae])=>!qa(O,ae));return I.length?I.map(([O,ae])=>fo(O,ae)):[A("p.dim.pe-pad",{},"Nothing yet")]})(),T.L&&T.G!==yn(T)&&T.code.name!=="<module>"?A("details.pe-sub",{},A("summary",{},"Globals"),T.G.items().filter(([I,O])=>!qa(I,O)).map(([I,O])=>fo(I,O))):""]:A("p.dim.pe-pad",{},"The program is running.")),Qs("Watch",[..._.map((I,O)=>A("div.pe-var.pe-w",{},A("b",{},I.x),": ",A("span",{},I.v??"not available"),A("button.ib",{type:"button",ariaLabel:"Remove",onClick:()=>{_.splice(O,1),It()}},Xt("close",13)))),A("form.pe-add",{onSubmit:async I=>{I.preventDefault();let O=I.target.firstChild.value.trim();O&&(_.push({x:O}),s?.set("pe.watch",O),await Ga(),It())}},A("input",{placeholder:"Expression to watch",ariaLabel:"Expression to watch",spellcheck:!1,autocapitalize:"off"}))]),Qs("Call Stack",T?g.pdb.stack(T).reverse().map((I,O)=>A("button.pe-row",{type:"button",class:O?"":"on",onClick:()=>{let ae=I.code.file;n.vfs.tryGet(ae)&&(En(ae),Mt(O?I.line:g.at.line))}},A("span",{},I.code.name),A("small",{},`${Ye(I.code.file)}  ${O?I.line:g.at.line}`))):""))}let E=[...h].flatMap(([T,I])=>[...I].sort((O,ae)=>O-ae).map(O=>[T,O]));cn.append(Qs("Breakpoints",E.length?E.map(([T,I])=>A("button.pe-row",{type:"button",onClick:()=>{En(T),Mt(I)}},A("i.pe-dot"),A("span",{},Ye(T)),A("small",{},I))):A("p.dim.pe-pad",{},"None")))}if(c==="test"){let E=Object.values(r.tests);cn.append(A("div.pe-sh",{},"Testing",E.length?A("button.ib",{type:"button",title:"Run Tests",ariaLabel:"Run all tests",onClick:()=>za()},Xt("play",17)):"")),E.length||cn.append(A("p.dim.pe-pad",{},"This lab has no tests."));for(let T of E){let I=r.results[T.id],O=!I||I.missing?"none":I.ok?"ok":"bad";cn.append(A("details.pe-sec.pe-t",{open:O==="bad"},A("summary",{},Wr(O),A("span",{},Ye(T.path)),A("button.ib",{type:"button",title:"Run Test",ariaLabel:`Run the tests of ${Ye(T.path)}`,onClick:ae=>{ae.preventDefault(),za(T.id)}},Xt("play",15))),A("div",{},T.title?A("p.dim.pe-pad",{},T.title):"",T.cases.map((ae,te)=>{let ve=I?.cases[te];return A("button.pe-row",{type:"button",style:{paddingLeft:"30px"},onClick:()=>{Yt=[T.id,te],Zt("results")}},Wr(ve?ve.ok?"ok":"bad":"none"),A("span",{},ae.name))}))))}}}},Wr=E=>A("span.pe-mk",{class:E},E==="ok"?Xt("check",14):E==="bad"?Xt("close",14):A("i")),zn=A("div.pe-pan"),Da=A("div.pe-ptabs",{role:"tablist"}),un={probs:A("div.pe-pb"),term:A("div.pe-pb.pe-term.app-terminal"),results:A("div.pe-pb")},Yt=null,An=null;zn.append(Da,un.probs,un.results,un.term);let er=()=>{let E=z()?.probs?.length??0;dn(Da).append(...[["probs","Problems",E],["term","Terminal"],["results","Test Results"]].map(([T,I,O])=>A("button",{type:"button",role:"tab","data-k":T,class:u===T?"on":"",ariaSelected:String(u===T),onClick:()=>Zt(T)},I,O?A("b",{},O):"")),A("button.ib.pe-px",{type:"button",title:zn.classList.contains("min")?"Show Panel":"Hide Panel",ariaLabel:"Show or hide the panel",onClick:()=>{zn.classList.toggle("min"),er()}},A("span",{style:{display:"inline-flex",transform:zn.classList.contains("min")?"scaleY(-1)":""}},Xt("chev",17))))},Zt=E=>{u=E,zn.classList.remove("min"),er(),co(),E==="term"&&tr().ta.focus()},co=()=>{for(let[E,T]of Object.entries(un))T.hidden=E!==u;if(u==="probs"){let E=z()?.probs??[];dn(un.probs).append(...E.length?E.map(T=>A("button.pe-row",{type:"button",onClick:()=>Mt(T.l,T.c)},A("span.pe-sev",{class:T.sev},T.sev==="error"?"⊗":"⚠"),A("span",{},T.m),A("small",{},`${T.k?T.k+"  ":""}[Ln ${T.l}, Col ${T.c+1}]`))):[A("p.dim.pe-pad",{},"No problems have been detected in this file.")]),s?.set("pe.problems-seen")}u==="results"&&uo(),u==="term"&&tr()},uo=()=>{dn(un.results);let E=Yt&&r.results[Yt[0]],T=E?.cases[Yt[1]]??E?.cases.find(I=>!I.ok);if(!E){un.results.append(A("p.dim.pe-pad",{},"Run a program that the lab asks for, or press the arrow under Testing. The results stand here."));return}if(E.missing){un.results.append(A("p.dim.pe-pad",{},`${Ye(E.file)} does not exist yet.`));return}un.results.append(A("div.pe-rh",{},Wr(E.ok?"ok":"bad"),A("b",{},`${Ye(E.file)}: ${E.cases.filter(I=>I.ok).length} of ${Qi(E.cases.length,"case")} passed`)),A("div.pe-rc",{},E.cases.map((I,O)=>A("button.pe-row",{type:"button",class:I===T?"on":"",onClick:()=>{Yt[1]=O,uo()}},Wr(I.ok?"ok":"bad"),A("span",{},I.name))))),T&&un.results.append(A("div.pe-rd",{},A("dl",{},A("dt",{},"Run"),A("dd",{},A("code",{},T.shown)),T.stdin?[A("dt",{},"Input"),A("dd",{},A("pre",{},T.stdin))]:"",T.ok?[A("dt",{},"Result"),A("dd",{},"Passed")]:[A("dt",{},"Expected"),A("dd",{},A("pre.good",{},T.want)),A("dt",{},"Got"),A("dd",{},A("pre.bad",{},T.got)),T.say?[A("dt",{},"Why"),A("dd",{},T.say)]:""])))},za=async E=>{let T=z();T&&fe(T)&&!T.untitled&&Gr(),s?.set("pe.tested");for(let O of Object.values(r.tests))(!E||O.id===E)&&(E||n.vfs.tryGet(O.path))&&(await r.run(O.id),Yt=[O.id,Math.max(0,r.results[O.id].cases.findIndex(ae=>!ae.ok))]);if(d)return;Yt||(Yt=[E??Object.keys(r.tests)[0],0]);let I=r.results[Yt[0]];ws(I?.ok?"good":"tick"),Zt("results"),It()},tr=()=>{if(An)return An;let E=n.sh,T=n.term,I=n.banner;return n.banner=!1,An=new el(un.term,e,Qa),n.banner=I,E&&(n.sh=E,n.term=T),An.ta.addEventListener("focus",()=>{n.term=An,n.sh=An.sh}),An},Fc=E=>/^[\w@%+=:,./-]+$/.test(E)?E:`'${E.replace(/'/g,"'\\''")}'`,Ua=E=>{let T=z();if(!T){e.desk.notify("No file is open","Open a program first.",{icon:"pyedit"});return}let I=()=>{let O=tr();if(O.busy){e.desk.notify("A program is still running","Stop it with Ctrl+C in the terminal below.",{icon:"pyedit"}),Zt("term");return}E(O,z().path)};T.untitled||fe(T)||!n.vfs.tryGet(T.path)?T.untitled?Gr(I):io(T)&&I():I()},Ba=(E,T)=>`python3 ${Fc(T.startsWith(E.sh.cwd+"/")?T.slice(E.sh.cwd.length+1):T)}`,Kr=()=>Ua((E,T)=>{Zt("term"),s?.set("pe.ran",T),E.setLine(Ba(E,T)),E.enter()}),Hr=A("div.pe-dbar",{hidden:!0,role:"toolbar",ariaLabel:"Debug"}),qc=[["c","Continue (F5)",ln.cont],["n","Step Over (F10)",ln.over],["s","Step Into (F11)",ln.into],["r","Step Out (Shift+F11)",ln.out],["restart","Restart",ln.restart],["q","Stop (Shift+F5)",ln.stop]];Hr.append(...qc.map(([E,T,I])=>A("button",{type:"button",title:T,ariaLabel:T,"data-k":E,onClick:()=>E==="q"?Xr():g?.go?.(E)},zr(I,19))));let Ga=async()=>{if(g?.at)for(let E of _){let T=await g.pdb.evalIn(g.at.f,E.x);E.v=T.err?T.err.replace(/^\*\*\* /,"").trim():Fa(T.v)}},nr=()=>{if(g){g.go?.("c");return}Ua(async(E,T)=>{s?.set("pe.debugged",T);let I=g={at:null,go:null,again:!1};c="debug",Hr.hidden=!1,Zt("term"),It(),n.pydebug={attach:te=>{let ve=I.pdb=te.pdb,be=()=>{ve.B=[...h].flatMap(([re,Le])=>[...Le].map(it=>({n:1,file:re,line:it})))};I.sync=be,be(),ve.ui=async(re,Le)=>{if(be(),I.at={f:re,line:Le,path:re.code.file},n.vfs.tryGet(re.code.file)&&En(re.code.file),s?.set("pe.stopped",Le),s?.set("pe.stops",++p),await Ga(),d)return{quit:!0};Va(Le),It(),M();let it=await new Promise(Ht=>{I.go=Ht});return I.go=null,I.at=null,I.f=re,ve.frame=re,ve.mode={n:"next",s:"step",r:"return"}[it]??null,s?.set("pe.dbg-"+({n:"over",s:"into",r:"out",c:"continue"}[it]??"end")),M(),it==="restart"&&(I.again=!0),it==="q"||it==="restart"?{quit:!0}:null},ve.arm()}},E.setLine(Ba(E,T)),await E.enter(),n.pydebug=null;let O=n.pylast;if(d)return;let ae=O?.lastErr;if(g=null,Hr.hidden=!0,ae?.tb?.length&&!I.stopped){let te=ae.tb.filter(ve=>n.vfs.tryGet(ve.code.file)).at(-1);te&&(En(te.code.file),g={at:{path:te.code.file,line:te.pos[0],bad:!0}},Va(te.pos[0]),M(),g=null,e.desk.notify("The program ended with an error",St(ae).trim(),{icon:"pyedit",kind:"bad"}))}else M();It(),I.again&&nr()})},Va=E=>{let T=(E-1)*Ee;(T<S.scrollTop||T>S.scrollTop+S.clientHeight-Ee*2)&&(S.scrollTop=Math.max(0,T-S.clientHeight/2))},Xr=()=>{g&&(g.stopped=!0,g.go?g.go("q"):An?.sh.job?.interrupt())},po=E=>{let T=z();if(!T||T.untitled)return;let I=h.get(T.path)??new Set;I.has(E)?I.delete(E):I.add(E),h.set(T.path,I),ws("tick"),s?.set("pe.breakpoint",E),g?.sync?.(),g?.pdb&&I.size&&(g.pdb.p.vm.dbg??=null),M(),c==="debug"&&It()},Wa=A("div.pe-foot"),sr=()=>{let E=z(),T=m.value.slice(0,m.selectionStart).split(`
`),I=E?.probs?.filter(ae=>ae.sev==="error").length??0,O=(E?.probs?.length??0)-I;dn(Wa).append(A("button",{type:"button",title:`${Qi(I,"Error")}, ${Qi(O,"Warning")}`,onClick:()=>Zt("probs")},`⊗ ${I}  ⚠ ${O}`),...E?[A("button",{type:"button",title:"Go to Line",onClick:ct},`Ln ${T.length}, Col ${T.at(-1).length+1}`),A("span.hide-s",{},"Spaces: 4"),A("span.hide-s",{},"UTF-8"),A("span.hide-s",{},"LF"),A("span",{},/\.py$/.test(E.path)||E.untitled?"Python 3.12.3":"Plain Text")]:[])},Ka={File:()=>[{label:"New File",run:Pa},{label:"Save",run:()=>Gr()},{label:"Close Editor",run:()=>z()&&oo(z())}],Edit:()=>[{label:"Undo",run:()=>{m.focus(),document.execCommand("undo")}},{label:"Redo",run:()=>{m.focus(),document.execCommand("redo")}},null,{label:"Find",run:()=>Ur(!1)},{label:"Replace",run:()=>Ur(!0)},null,{label:"Toggle Line Comment",run:Je}],View:()=>[...Ca.map(([E,T])=>({label:T,run:()=>{c=E,s?.set("pe.side",E),It()}})),null,{label:"Problems",run:()=>Zt("probs")},{label:"Terminal",run:()=>Zt("term")}],Go:()=>[{label:"Go to Line/Column...",run:ct}],Run:()=>[{label:"Start Debugging",run:nr},{label:"Run Without Debugging",run:Kr},{label:"Stop Debugging",run:Xr},null,{label:"Toggle Breakpoint",run:()=>po(m.value.slice(0,m.selectionStart).split(`
`).length)}],Terminal:()=>[{label:"Show Terminal",run:()=>Zt("term")},{label:"Run Active File",run:Kr}]},Dc=A("div.pe-menu",{role:"menubar"},Object.keys(Ka).map(E=>A("button",{type:"button",role:"menuitem",onClick:T=>e.desk.menu(T,Ka[E]())},E))),rr=A("div.pe-grip",{onPointerdown:E=>{E.preventDefault(),rr.setPointerCapture(E.pointerId);let T=E.clientY,I=zn.offsetHeight,O=ae=>{zn.style.height=Math.max(60,Math.min(t.clientHeight-170,I+T-ae.clientY))+"px"};rr.addEventListener("pointermove",O),rr.addEventListener("pointerup",()=>rr.removeEventListener("pointermove",O),{once:!0})}});t.append(A("div.pe",{},Dc,A("div.pe-body",{},Oa,cn,A("div.pe-main",{},A("div.pe-top",{},Aa,ao),Hr,no,A("div.pe-ed",{},S,C),rr,zn)),Wa));let Ha=E=>{d||(La(),(c==="test"||c==="files"&&!E)&&It(),E&&u==="results"&&Yt?.[0]===E&&uo(),E&&!Yt&&(Yt=[E,0]))};r.listeners.add(Ha);let ho=n.vfs.on((E,T)=>{if(d)return;let I=a.find(O=>O.path===T);if(I&&E==="write"){let O=n.vfs.tryGet(T);if(O&&!O.bin&&O.data!==I.saved){let ae=fe(I);I.saved=O.data,ae||(I.text=O.data,f===T&&(m.value=I.text,Q(),pe())),Zs()}}c==="files"&&(clearTimeout(ho.t),ho.t=setTimeout(()=>!d&&c==="files"&&It(),60))}),Xa=e.args?.path??r.open;if(lo()&&(c=null),Dn(null),co(),er(),Xa){let E=gt(Xa.replace(/^~/,o),o);n.vfs.tryGet(E)&&En(E)}return{open:E=>{E?.path&&En(E.path)},type:E=>{Zt("term"),tr().type(E)},get term(){return tr()},canClose:()=>{let E=a.filter(fe);return E.length?(e.desk.ask({title:`${Qi(E.length,"file")} not saved: ${E.map(Vr).join(", ")}`,body:"Close the editor and lose the changes?",ok:"Don't Save",danger:!0,icon:"pyedit",run:()=>{for(let T of E)T.saved=T.text;e.close()}}),!1):!0},close:()=>{d=!0,Xr(),ho(),r.listeners.delete(Ha),An?.close(),clearTimeout(Pe)},mounted:()=>{Q(),lo()&&c&&(c=null,It()),f&&m.focus({preventScroll:!0})}}}},Pc=`
.pe{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--bg);font-size:13px;--ed:20px}
.pe .ib{width:28px;height:28px}
.pe-menu{display:flex;flex:none;gap:2px;padding:2px 6px;background:var(--bg2);border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}.pe-menu button{padding:4px 9px;border-radius:5px;color:var(--mut);font-size:13px;min-height:28px;flex:none}.pe-menu button:hover{background:var(--bg3);color:var(--ink)}
.pe-body{flex:1;min-height:0;display:flex}
.pe-rail{width:46px;flex:none;display:flex;flex-direction:column;background:var(--bg2);border-right:1px solid var(--line)}.pe-rail button{height:46px;display:grid;place-items:center;color:var(--mut);position:relative;border-left:2px solid transparent}.pe-rail button:hover{color:var(--ink)}.pe-rail button.on{color:var(--ink);border-left-color:var(--acc)}.pe-rail b{position:absolute;right:5px;bottom:6px;min-width:15px;height:15px;border-radius:8px;background:var(--bad);color:#1a0602;font:700 10px/15px var(--body);text-align:center}
.pe-side{width:232px;flex:none;overflow:auto;background:var(--bg2);border-right:1px solid var(--line);scrollbar-width:thin}.pe-sh{display:flex;align-items:center;justify-content:space-between;min-height:34px;padding:0 6px 0 14px;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--mut)}
.pe-sec{border-top:1px solid var(--line)}.pe-sec>summary{display:flex;align-items:center;gap:6px;min-height:30px;padding:0 6px 0 12px;cursor:pointer;font-weight:650;font-size:12px;list-style:none}.pe-sec>summary::-webkit-details-marker{display:none}.pe-sec>summary>span:not(.pe-mk){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.pe-pad{padding:10px 14px}.pe-pad p{margin-top:10px;font-size:12.5px;line-height:1.5}p.pe-pad{font-size:12.5px;line-height:1.5}
.pe-row{display:flex;align-items:center;gap:6px;width:100%;min-height:26px;padding:2px 10px;font-size:13px;text-align:left}.pe-row:hover{background:var(--bg3)}.pe-row.on{background:var(--sel)}.pe-row>span:not(.pe-mk):not(.pe-ch):not(.pe-py):not(.pe-sev){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pe-row small{margin-left:auto;color:var(--mut);flex:none;font-size:11.5px}.pe-ch{width:16px;flex:none;display:inline-flex;transition:transform .12s}.pe-ch.on{transform:rotate(90deg)}.pe-py{color:var(--blue);display:inline-flex;flex:none}
.pe-sub{padding:3px 14px;color:var(--mut);font-size:12px}details.pe-sub{padding:3px 0}details.pe-sub>summary{padding:0 14px;cursor:pointer}.pe-var{font:400 12.5px/1.6 var(--mono);padding:1px 8px 1px 20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pe-var b{color:var(--blue);font-weight:500}.pe-vd>summary{cursor:pointer}.pe-w{display:flex;align-items:center;gap:4px;padding-left:14px}.pe-w span{overflow:hidden;text-overflow:ellipsis;flex:1}.pe-add{padding:4px 12px 8px}.pe-add input,.pe-find input{width:100%;min-height:28px;padding:3px 8px;border:1px solid var(--line);border-radius:5px;background:var(--bg);font-size:13px}.pe-dot{width:9px;height:9px;border-radius:50%;background:var(--bad);flex:none;margin-left:4px}
.pe-mk{width:16px;height:16px;border-radius:50%;display:inline-grid;place-items:center;flex:none;color:var(--mut)}.pe-mk.ok{background:var(--good);color:var(--acc-ink)}.pe-mk.bad{background:var(--bad);color:#1a0602}.pe-mk.none i{width:11px;height:11px;border-radius:50%;border:1.5px solid var(--mut)}html[data-theme=light] .pe-mk.bad,html[data-theme=light] .pe-rail b{color:#fff}
.pe-main{flex:1;min-width:0;display:flex;flex-direction:column;position:relative}.pe-top{display:flex;flex:none;background:var(--bg2);border-bottom:1px solid var(--line);min-height:35px}.pe-tabs{flex:1;min-width:0;display:flex;overflow-x:auto;scrollbar-width:none}.pe-tab{display:flex;align-items:center;gap:6px;padding:0 5px 0 12px;border-right:1px solid var(--line);color:var(--mut);cursor:pointer;white-space:nowrap;font-size:13px}.pe-tab.on{background:var(--bg);color:var(--ink);box-shadow:inset 0 2px var(--acc)}.pe-tab button{width:24px;height:24px;border-radius:5px;display:grid;place-items:center}.pe-tab button:hover{background:var(--bg3)}.pe-tab .dirty .i{display:none}.pe-tab .dirty i{font-style:normal;font-size:11px}.pe-tab .dirty:hover .i{display:inline-flex}.pe-tab .dirty:hover i{display:none}
.pe-acts{display:flex;align-items:center;gap:2px;padding:0 6px;flex:none}.pe-run{display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:0 8px;border-radius:6px;color:var(--good);font-weight:600;font-size:13px}.pe-run:hover{background:var(--bg3)}
.pe-ed{flex:1;min-height:70px;position:relative;display:flex}.pe-sc{flex:1;overflow:auto;display:flex;align-items:flex-start;font:400 13.5px/20px var(--mono);scrollbar-width:thin;overscroll-behavior:contain}.pe-gut{position:sticky;left:0;z-index:2;background:var(--bg);flex:none;min-width:52px;padding:8px 0 60px;user-select:none;-webkit-user-select:none}.pe-gut button{display:block;width:100%;height:20px;padding:0 12px 0 20px;text-align:right;color:var(--mut);opacity:.75;font:inherit;position:relative}.pe-gut button::before{content:"";position:absolute;left:6px;top:5px;width:10px;height:10px;border-radius:50%}.pe-gut button:hover::before{background:color-mix(in srgb,var(--bad) 40%,transparent)}.pe-gut .bp::before,.pe-gut .bp:hover::before{background:var(--bad)}.pe-gut .here{color:var(--ink);opacity:1}.pe-gut .now::after{content:"";position:absolute;left:5px;top:4px;border:6px solid transparent;border-left:9px solid var(--warn);border-right:0}
.pe-st{position:relative;flex:1;min-width:max-content;padding:8px 24px 60px 4px}.pe-pre,.pe-ta{margin:0;font:inherit;white-space:pre;tab-size:8;letter-spacing:0}.pe-pre{pointer-events:none;position:relative;min-width:100%}.pe-ta{position:absolute;inset:0;width:100%;height:100%;padding:8px 24px 60px 4px;border:0;background:none;color:transparent;caret-color:var(--ink);resize:none;outline:0;overflow:hidden}.pe-ta::selection{background:color-mix(in srgb,var(--blue) 35%,transparent)}.pe-marks{position:absolute;left:4px;right:0;top:8px}.pe-marks>*{position:absolute;height:20px}.pe-line{left:-4px;right:0;background:color-mix(in srgb,var(--ink) 5%,transparent)}.pe-now{left:-4px;right:0;background:color-mix(in srgb,var(--warn) 26%,transparent)}.pe-now.bad{background:color-mix(in srgb,var(--bad) 28%,transparent)}.pe-sq{border-bottom:2px dotted var(--bad)}.pe-sq.warn{border-color:var(--warn)}.pe-hit{background:color-mix(in srgb,var(--warn) 30%,transparent)}.pe-hit.on{outline:1px solid var(--warn)}
.y-c{color:var(--mut);font-style:italic}.y-s{color:#f0a988}.y-k{color:#c99bff}.y-n{color:#a8dba0}.y-b{color:#6fd3e8}.y-f,.y-m{color:#e8dc94}.y-d{color:#e8dc94}.y-e{color:#ffd166}.y-v{color:#8fb8ff}html[data-theme=light] .y-s{color:#a03b12}html[data-theme=light] .y-k{color:#7a1fb8}html[data-theme=light] .y-n{color:#0a6b3a}html[data-theme=light] .y-b{color:#0b6e87}html[data-theme=light] .y-f,html[data-theme=light] .y-m,html[data-theme=light] .y-d{color:#725a00}html[data-theme=light] .y-e{color:#a85b00}html[data-theme=light] .y-v{color:#1d4fb0}
.pe-empty{margin:auto;text-align:center;color:var(--mut);display:grid;gap:14px;justify-items:center;padding:16px}.pe-empty dl{display:grid;grid-template-columns:auto auto;gap:6px 18px;margin:6px 0 0;font-size:13px;text-align:left}.pe-empty dd{margin:0}.pe-empty kbd{padding:1px 7px;border:1px solid var(--line);border-radius:5px;font-size:12px}
.pe-find{position:absolute;right:14px;top:36px;z-index:6;padding:7px;background:var(--bg2);border:1px solid var(--line);border-radius:0 0 8px 8px;box-shadow:0 10px 24px -10px rgba(0,0,0,.6);display:grid;gap:6px;max-width:calc(100% - 20px)}.pe-find>div{display:flex;align-items:center;gap:4px}.pe-find input{width:170px;min-width:0;flex:1}.pe-find small{min-width:62px;color:var(--mut)}.pe-tg{min-width:28px;height:28px;border-radius:5px;font:600 12px var(--mono);color:var(--mut);display:grid;place-items:center}.pe-tg.on{background:var(--sel);color:var(--acc)}
.pe-dbar{position:absolute;z-index:7;top:3px;left:50%;transform:translateX(-50%);display:flex;gap:2px;padding:2px 5px;border-radius:7px;background:var(--bg3);border:1px solid var(--line);box-shadow:0 8px 22px -8px rgba(0,0,0,.6)}.pe-dbar button{width:32px;height:30px;border-radius:5px;display:grid;place-items:center;color:var(--blue)}.pe-dbar button:hover{background:var(--bg)}.pe-dbar [data-k=q]{color:var(--bad)}.pe-dbar [data-k=restart]{color:var(--good)}
.pe-grip{height:5px;flex:none;cursor:ns-resize;margin-bottom:-5px;z-index:3;touch-action:none}.pe-grip:hover{background:var(--acc)}.pe-pan{height:36%;min-height:110px;flex:none;display:flex;flex-direction:column;border-top:1px solid var(--line)}.pe-pan.min{height:auto!important;min-height:0}.pe-pan.min .pe-pb{display:none}.pe-ptabs{display:flex;flex:none;padding:0 6px;gap:2px;background:var(--bg2)}.pe-ptabs>button:not(.ib){padding:0 9px;min-height:31px;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--mut);border-bottom:2px solid transparent;white-space:nowrap}.pe-ptabs>.on{color:var(--ink)!important;border-bottom-color:var(--acc)!important}.pe-ptabs b{margin-left:6px;padding:0 5px;border-radius:8px;background:var(--bg3);font-size:11px}.pe-px{margin-left:auto}.pe-pb{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;scrollbar-width:thin}.pe-term{overflow:hidden}.pe-term .term{font-size:13px}.pe-sev{color:var(--bad);width:16px;flex:none}.pe-sev.warn{color:var(--warn)}
.pe-rh{display:flex;gap:8px;align-items:center;padding:9px 12px}.pe-rc{display:flex;flex-wrap:wrap;gap:4px;padding:0 10px 6px}.pe-rc .pe-row{width:auto;border:1px solid var(--line);border-radius:6px}.pe-rd{padding:4px 14px 14px}.pe-rd dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;margin:0}.pe-rd dt{color:var(--mut)}.pe-rd dd{margin:0}.pe-rd pre{margin:0;padding:6px 9px;border-radius:6px;background:var(--bg2);white-space:pre-wrap;overflow-wrap:anywhere;font-size:12.5px;line-height:1.5;border-left:3px solid var(--line)}.pe-rd .good{border-color:var(--good)}.pe-rd .bad{border-color:var(--bad)}
.pe-foot{display:flex;flex:none;gap:4px 16px;align-items:center;min-height:25px;padding:0 10px;background:var(--bg3);color:var(--mut);font-size:12px;white-space:nowrap;overflow:hidden}.pe-foot button{min-height:24px}.pe-foot button:hover{color:var(--ink)}.pe-foot button:first-child{margin-right:auto}
@container app (max-width:640px){.pe-rail{width:42px}.pe.sided .pe-main{display:none}.pe-side{width:auto;flex:1}.pe-run span:last-child:not(.i){display:none}.pe-foot .hide-s{display:none}.pe-pan{height:40%}.pe-dbar{left:auto;right:4px;transform:none}.pe-row{min-height:34px}.pe-gut{min-width:44px}.pe-gut button{padding-right:8px}.pe-menu button{min-height:32px}.pe-ptabs>button:not(.ib){padding:0 7px}.pe-ta,.pe-sc{font-size:13.5px}}
`;var Td=String.raw`
#Shell and scripting
python3|run a Python program, or start the prompt|python3 [option]... [-c command | -m module | file | -] [arg]...|-c~run the text that follows as a program;-m~run a module as a program, for example json.tool or unittest;-i~stay in the prompt after the program;-V~show the version;-q~start the prompt without the first lines;-B~do not write __pycache__;-W~control warnings|python3 hello.py~Run a program;python3~Start the prompt. Leave it with exit() or Ctrl+D;python3 -c 'print(2 ** 10)'~Run one line;python3 -m unittest -v~Run the tests in this folder;python3 -m json.tool data.json~Show a JSON file neatly
pip3|install Python packages|pip3 command [option]... [package]...|install~get packages from the package index;list~show what is installed;freeze~the same, for a requirements file;show~details of one package;uninstall~remove a package;-r~install everything that a requirements file names|python3 -m venv .venv~First make an environment;source .venv/bin/activate~Use it;pip3 install requests~Install a package into it;pip3 list~What is there?
check|run the tests of this lab on your programs|check [file]...||check~Test every program that exists;check hello.py~Test one program
`;var W_={pyedit:jc},K_=Pc,Sd=async t=>{let e=Kt.m,n=e?.py;if(!n||!Object.keys(n.tests).length)return t.err(`check: this lab has no tests for programs
`),1;let s=t.args.filter(o=>o[0]!=="-").map(o=>t.abs(o)),r=0,i=0;for(let[o,l]of Object.entries(n.tests)){if(s.length?!s.includes(l.path):!e.vfs.tryGet(l.path))continue;let a=await n.run(o);r++&&t.out(`
`),t.out(Nc(a,t.tty?void 0:{ok:"",bad:"",dim:"",off:""})),a.ok||(i=1)}return r?i:(t.err(s.length?`check: there are no tests for ${t.args[0]}
`:`check: none of the programs exists yet. They are: ${Object.values(n.tests).map(o=>o.path.split("/").pop()).join(", ")}
`),1)},$d={python3:Rr,"python3.12":Rr,pip3:Ea,pip:Ea,check:Sd,curl:Sc,wget:$c};$d["python3.12"]=Rr;function H_(t,e){Kt.m=t,Js.m=t;let n=t.pyconf=e.python??{},s=t.home??"/home/learner";t.lan=new Xs(t,n.net);let r=t.vfs,i=r.tryGet("/usr/bin/python3");i&&i.t==="f"&&(r.put("/usr/bin/python3.12",{data:i.data,bin:!0,mode:493}),r.root.c.get("usr").c.get("bin").c.delete("python3"),r.put("/usr/bin/python3",{type:"l",target:"python3.12"}));for(let u of["pip3","check"])r.tryGet("/usr/bin/"+u)||r.put("/usr/bin/"+u,{data:i?.data??"ELF",bin:!0,mode:493});let o=t.py={tests:{},results:{},ran:new Set,out:[],err:[],open:n.open,listeners:new Set,state:null};for(let[u,d]of Object.entries(n.tests??{}))o.tests[u]={...d,id:u,path:gt(d.file.replace(/^~/,s),s)};o.run=async u=>{let d=o.tests[u],g=await Ec(t,u,d);o.results[u]=g;let y=g.cases.find(_=>!_.ok);o.state?.set(`test.${u}`,g.missing?"missing":g.ok?"pass":"fail"),o.state?.set(`test.${u}.case`,y?.name??""),o.state?.poke();for(let _ of o.listeners)_(u);return g},t.lan.onlog=()=>o.state?.poke();let l=null,a=new Set,f=()=>{clearTimeout(l),l=setTimeout(async()=>{if(!o.state?.stopped)for(let u of[...a])a.delete(u),await o.run(u)},60)};t.pyend=(u,d,g,y)=>{o.ran.add(u),o.last={path:u,code:d,err:y?.lastErr?St(y.lastErr).trim():""},y?.lastErr&&(o.err.push(o.last.err),o.err.length>60&&o.err.shift());for(let _ of Object.values(o.tests))(_.path===u||y?.vm.modules.items().some(([,p])=>p?.d?.get?.("__file__")===_.path))&&a.add(_.id);o.state?.poke();for(let _ of o.listeners)_(null);a.size&&f()};let c=t.started;t.started=u=>{c?.(u),o.state=u.state}}var eo=t=>{let e=t.indexOf(",");return e<0?[t.trim()]:[t.slice(0,e).trim(),t.slice(e+1).trim()]},Ys=t=>{let e=t.lastIndexOf("/");return new RegExp(t.slice(1,e),t.slice(e+1))},ms=t=>t.py??Kt.m?.py,Ac=t=>gt(t.replace(/^~/,"/home/learner"),"/home/learner"),X_={passes:(t,e)=>ms(t)?.results[e]?.ok===!0,failed:(t,e)=>{let[n,s]=eo(e),r=ms(t)?.results[n];return!!r&&!r.missing&&!r.ok&&(!s||r.cases.some(i=>!i.ok&&i.name===s))},tested:(t,e)=>!!ms(t)?.results[e]&&!ms(t).results[e].missing,pyran:(t,e)=>!!ms(t)?.ran.has(Ac(e)),replLike:(t,e)=>(Kt.m?.pyrepl?.L??[]).some(n=>n.ok&&Ys(e).test(n.src)),replOutLike:(t,e)=>(Kt.m?.pyrepl?.L??[]).some(n=>n.ok&&Ys(e).test(n.out)),replErrLike:(t,e)=>(Kt.m?.pyrepl?.L??[]).some(n=>!n.ok&&Ys(e).test(n.err)),pyerrLike:(t,e)=>!!ms(t)?.err.some(n=>Ys(e).test(n)),pyLike:(t,e)=>{let[n,s]=eo(e),r=t.vfs.tryGet(Ac(n));return!!r&&Ys(s).test(r.data)},pyoutLike:(t,e)=>Ys(e).test((ms(t)?.out??[]).join("")),knocked:(t,e)=>{let[n,s]=eo(e);return!!Kt.m?.lan?.log.some(r=>!r.http&&r.name===n&&(!s||r.port===+s))},fetched:(t,e)=>{let[n,s]=eo(e);return!!Kt.m?.lan?.log.some(r=>r.http&&r.name===n&&(!s||r.path===s))}};export{W_ as apps,X_ as atoms,$d as commands,K_ as css,Td as man,H_ as setup};
