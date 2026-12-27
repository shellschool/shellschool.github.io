import{a as Ua,b as Zt,c as zr,d as Ba,e as Ur,f as ro}from"./chunk.HBWQU6BK.js";import{b as Da,c as za}from"./chunk.P2PPXTSY.js";import"./chunk.LG4QN52N.js";import{c as Ht,h as mn}from"./chunk.LPF7UN3X.js";import"./chunk.CJ5Q5KJW.js";import"./chunk.CXCNPHM4.js";import{a as A,d as cs}from"./chunk.M2FWXG5W.js";import"./chunk.CR3K77E5.js";import"./chunk.ZNJAZL4U.js";import"./chunk.RBQ4OPNS.js";import{c as _n}from"./chunk.CMTR2JIU.js";import{b as no}from"./chunk.6UTTXHVY.js";import{c as ds,f as Fa,l as to,m as qa,n as so}from"./chunk.BSJCNOG3.js";import"./chunk.TRQ67A2D.js";import{a as Pt,g as Ma,h as gt,i as us,j as Ye}from"./chunk.SKSJMR27.js";import"./chunk.JYSITELL.js";var ye=t=>typeof t=="bigint"?t:BigInt(t),De=t=>t>=-9007199254740991n&&t<=9007199254740991n?Number(t):t,lo=1<<25,Br=t=>typeof t=="bigint"?t.toString(16).length*4:t===0?1:Math.floor(Math.log2(Math.abs(t)))+1,js=t=>{let e=ye(t);return e===0n?0:(e<0n?-e:e).toString(2).length},Fs=(t,e)=>{if(typeof t=="number"&&typeof e=="number"){let s=t+e;if(Number.isSafeInteger(s))return s}return De(ye(t)+ye(e))},qs=(t,e)=>{if(typeof t=="number"&&typeof e=="number"){let s=t-e;if(Number.isSafeInteger(s))return s}return De(ye(t)-ye(e))},bn=(t,e)=>{if(typeof t=="number"&&typeof e=="number"){let s=t*e;if(Number.isSafeInteger(s))return s===0?0:s}return Br(t)+Br(e)>lo&&y("MemoryError",""),De(ye(t)*ye(e))},yn=(t,e)=>{if(e==0&&y("ZeroDivisionError","integer division or modulo by zero"),typeof t=="number"&&typeof e=="number"){let s=Math.floor(t/e);if(Math.abs(s)<4503599627370496){let n=t-s*e;return n!==0&&n<0!=e<0?s-1:Math.abs(n)>=Math.abs(e)?De(Ga(BigInt(t),BigInt(e))):s===0?0:s}}return De(Ga(ye(t),ye(e)))},Ga=(t,e)=>{let s=t/e;return t%e!==0n&&t<0n!=e<0n?s-1n:s},tr=(t,e)=>{if(e==0&&y("ZeroDivisionError","integer modulo by zero"),typeof t=="number"&&typeof e=="number"){let i=t%e;return i!==0&&i<0!=e<0?i+e:i===0?0:i}let s=ye(t),n=ye(e),r=s%n;return De(r!==0n&&r<0n!=n<0n?r+n:r)},bt=t=>{if(typeof t=="number")return t;if(typeof t=="boolean")return+t;if(typeof t=="bigint"){let e=Number(t);return Number.isFinite(e)||y("OverflowError","int too large to convert to float"),e}return t.v},Gr=(t,e,s)=>{if(s!=null){let n=ye(e),r=ye(t),i=ye(s);i===0n&&y("ValueError","pow() 3rd argument cannot be 0");let o=i<0n;if(o&&(i=-i),r=(r%i+i)%i,n<0n){let[a,f,,c]=[r,1n,0n,i,0n],u=1n,h=0n;for(a=r,c=i;c;){let b=a/c;[a,c]=[c,a-b*c],[u,h]=[h,u-b*h]}a!==1n&&y("ValueError","base is not invertible for the given modulus"),r=(u%i+i)%i,n=-n}let l=1n%i;for(;n>0n;)n&1n&&(l=l*r%i),r=r*r%i,n>>=1n;return o&&l&&(l-=i),De(l)}if(e<0)return t==0&&y("ZeroDivisionError","0.0 cannot be raised to a negative power"),new fe(Math.pow(bt(t),bt(e)));if(typeof t=="number"&&typeof e=="number"){let n=Math.pow(t,e);if(Number.isSafeInteger(n))return n===0?0:n}return t==1||t==0?e==0?1:t:t==-1?tr(e,2)?-1:1:(Br(t)*Number(e)>lo&&y("MemoryError",""),De(ye(t)**ye(e)))},Wa=(t,e)=>{if(e==0&&y("ZeroDivisionError","division by zero"),typeof t=="number"&&typeof e=="number")return new fe(t/e);let s=ye(t),n=ye(e),r=Number(s),i=Number(n);if(Number.isFinite(r)&&Number.isFinite(i)&&Math.abs(r)<2**900)return new fe(r/i);let o=BigInt(Math.max(0,js(n)-64)),l=BigInt(Math.max(0,js(s)-1e3)),a=o>l?o:l,f=Number(s>>a)/Number(n>>a);return Number.isFinite(f)||y("OverflowError","integer division result too large for a float"),new fe(f)},Ka=(t,e)=>(e<0&&y("ValueError","negative shift count"),Br(t)+Number(e)>lo&&t!=0&&y("MemoryError",""),De(ye(t)<<ye(e))),Ha=(t,e)=>(e<0&&y("ValueError","negative shift count"),typeof t=="number"&&Math.abs(t)<2147483648&&e<32?t>>Number(e):De(ye(t)>>ye(e))),gn=t=>typeof t=="number"&&t>=-2147483648&&t<=2147483647,Xa=(t,e)=>gn(t)&&gn(e)?t&e:De(ye(t)&ye(e)),Ja=(t,e)=>gn(t)&&gn(e)?t|e:De(ye(t)|ye(e)),Ya=(t,e)=>gn(t)&&gn(e)?t^e:De(ye(t)^ye(e)),Vr=(t,e)=>{e===0&&y("ZeroDivisionError","float floor division by zero");let s=sr(t,e),n=(t-s)/e,r=Math.floor(n);return n-r>.5?r+1:n===0?t/e<0||Object.is(t/e,-0)?-0:0:r},sr=(t,e)=>{e===0&&y("ZeroDivisionError","float modulo");let s=t%e;return s!==0?e<0!=s<0&&(s+=e):s=e<0||Object.is(e,-0)?-0:0,s},Za=(t,e)=>{if(t===0&&e<0&&y("ZeroDivisionError","0.0 cannot be raised to a negative power"),t===1)return 1;let s=Math.pow(t,e);return!Number.isFinite(s)&&Number.isFinite(t)&&Number.isFinite(e)&&(Number.isNaN(s)&&y("ValueError","complex numbers are not part of this simulation"),y("OverflowError","(34, 'Numerical result out of range')")),s},Wr=t=>{if(typeof t=="number")return String(t);let e=t.toString();return e.length>4300+(e[0]==="-")&&y("ValueError","Exceeds the limit (4300 digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit"),e},io=new DataView(new ArrayBuffer(8));function nr(t){io.setFloat64(0,Math.abs(t));let e=io.getUint32(0),s=io.getUint32(4),n=e>>>20&2047,r=BigInt(e&1048575)<<32n|BigInt(s);if(n?r|=1n<<52n:n=1,n-=1075,n>=0)return[r<<BigInt(n),1n];let i=1n<<BigInt(-n);for(;r&&!(r&1n)&&i>1n;)r>>=1n,i>>=1n;return r?[r,i]:[0n,1n]}var er=(t,e)=>{let s=t/e,n=t%e*2n;return n>e||n===e&&s&1n?s+1n:s};function oo(t,e){let[s,n]=nr(t),r=er(s*10n**BigInt(e),n).toString().padStart(e+1,"0");return e?r.slice(0,-e)+"."+r.slice(-e):r}function Va(t,e){if(t===0)return["0".repeat(e+1),0];let[s,n]=nr(t),r=Math.floor(Math.log10(Math.abs(t))),i=l=>e-l>=0?er(s*10n**BigInt(e-l),n):er(s,n*10n**BigInt(l-e));Number.isFinite(r)||(r=-324);let o=i(r);return o<10n**BigInt(e)&&(r--,o=i(r)),o>=10n**BigInt(e+1)&&(r++,o=i(r)),[o.toString(),r]}var ao=t=>(t<0?"-":"+")+String(Math.abs(t)).padStart(2,"0");function xn(t){if(Number.isNaN(t))return"nan";if(!Number.isFinite(t))return t>0?"inf":"-inf";if(Object.is(t,-0))return"-0.0";let e=Math.abs(t);if(e!==0&&(e>=1e16||e<1e-4)){let[n,r]=t.toExponential().split("e");return n+"e"+ao(+r)}let s=String(t);return s.includes(".")?s:s+".0"}function Qa(t,e,s,n){if(Number.isNaN(t))return"nan";if(!Number.isFinite(t))return"inf";let r=Math.abs(t);if(e==="f"||e==="F")return oo(r,s??6)+(n&&s===0?".":"");if(e==="%")return oo(r*100,s??6)+"%";if(e==="e"||e==="E"){let c=s??6,[u,h]=Va(r,c);return u[0]+(c?"."+u.slice(1):n?".":"")+"e"+ao(h)}if(e===""&&s==null)return xn(r);let i=s??6;i===0&&(i=1);let[o,l]=Va(r,i-1),a=e===""?i-1:i,f;return l>=-4&&l<a?(f=l>=0?o.slice(0,l+1).padEnd(l+1,"0")+"."+o.slice(l+1):"0."+"0".repeat(-l-1)+o,n||(f=f.replace(/\.?0*$/,"")),e===""&&!f.includes(".")&&(f+=".0"),f):(f=o[0]+"."+o.slice(1),n||(f=f.replace(/\.?0*$/,"")),f+"e"+ao(l))}function el(t,e){if(!Number.isFinite(t)||e>308)return t;let s=t<0||Object.is(t,-0),n;if(e>=0)n=Number(oo(t,e));else{let[r,i]=nr(t),o=10n**BigInt(-e);n=Number(er(r,i*o)*o)}return s?-n:n}function tl(t,e){if(e>=0)return t;let s=10n**BigInt(-e),n=ye(t),r=n<0n,i=er(r?-n:n,s)*s;return De(r?-i:i)}function Ps(t){Number.isNaN(t)&&y("ValueError","cannot convert float NaN to integer"),Number.isFinite(t)||y("OverflowError","cannot convert float infinity to integer");let e=Math.trunc(t);return e===0?0:Number.isSafeInteger(e)?e:BigInt(e)}function sl(t){Number.isFinite(t)||Ps(t);let e=Math.floor(t),s=t-e;return Ps(s<.5?e:s>.5?e+1:e%2===0?e:e+1)}function Kr(t,e){let s=t.trim().replace(/[\u0660-\u0669]/g,a=>a.charCodeAt(0)-1632),n=!1;/^[+-]/.test(s)&&(n=s[0]==="-",s=s.slice(1));let r=/^0([xXoObB])_?/.exec(s),i=r&&{x:16,o:8,b:2}[r[1].toLowerCase()];if(e===0)if(i)e=i,s=s.slice(2).replace(/^_/,"");else{if(/^0[\d_]*[1-9]/.test(s))return;e=10}else i===e&&(s=s.slice(2).replace(/^_/,""));if(!/^[0-9a-zA-Z]+(_[0-9a-zA-Z]+)*$/.test(s))return;s=s.replace(/_/g,"").toLowerCase();let o="0123456789abcdefghijklmnopqrstuvwxyz".slice(0,e);for(let a of s)if(!o.includes(a))return;e===10&&s.length>4300&&y("ValueError",`Exceeds the limit (4300 digits) for integer string conversion: value has ${s.length} digits; use sys.set_int_max_str_digits() to increase the limit`);let l;if(s.length<=10)l=parseInt(s,e);else if(e===10)l=De(BigInt(s));else if(e===16||e===8||e===2)l=De(BigInt({16:"0x",8:"0o",2:"0b"}[e]+s));else{let a=0n,f=BigInt(e);for(let c of s)a=a*f+BigInt(o.indexOf(c));l=De(a)}return n?l===0?0:-l:l}function nl(t){let e=t.trim();if(/^[+-]?(\d+(_\d+)*\.?(\d+(_\d+)*)?|\.\d+(_\d+)*)([eE][+-]?\d+(_\d+)*)?$/.test(e))return Number(e.replace(/_/g,""));let s=/^([+-]?)(inf(?:inity)?|nan)$/i.exec(e);if(s)return s[2][0].toLowerCase()==="n"?NaN:s[1]==="-"?-1/0:1/0}var Hr=(t,e)=>(t<0?-ye(t):ye(t)).toString(e);var k={},ge={vm:null,ver:1},rl=2132421696,il=new WeakMap,Js=t=>{if(t===null)return 10746592;if(typeof t=="boolean")return t?10744832:10744864;if(typeof t=="number")return 10752232+Math.abs(t%1e9)*32;if(typeof t!="object"){let s=7;for(let n of String(t))s=s*31+n.charCodeAt(0)>>>0;return 1397e11+s*16}let e=il.get(t);return e||(rl+=48,e=1397e11+rl,il.set(t,e)),e},Hs=t=>"0x"+Js(t).toString(16).padStart(12,"0"),U=class extends Error{constructor(e){super(),this.exc=e}get message(){return ul(this.exc)}set message(e){}},xe=(t,...e)=>new nt(typeof t=="string"?k[t]:t,e);function y(t,...e){throw new U(xe(t,...e))}var H=class{constructor(e,s=[],n={}){this.name=e,this.qual=n.qual??e,this.bases=s,this.d=new D,this.cls=n.meta??k.type,this.native=!!n.native,this.mod=n.mod??"builtins",this.alloc="alloc"in n?n.alloc:s[0]?.alloc??null,this.make=n.make??null,this.mro=null,this.cache=new Map,this.ver=0,this.mro=hc(this),this.final=!!n.final}};function hc(t){let e=[...t.bases.map(n=>[...n.mro]),[...t.bases]].filter(n=>n.length),s=[t];for(;e.some(n=>n.length);){let n=null;for(let r of e)if(r.length&&!e.some(i=>i.indexOf(r[0])>0)){n=r[0];break}n||y("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${t.bases.map(r=>r.name).join(", ")}`),s.push(n);for(let r of e)r[0]===n&&r.shift()}return s}var fe=class{constructor(e){this.v=e}},B=class{constructor(e){this.a=e}},ce=class{constructor(e){this.a=e}},G=class{constructor(e){this.b=e}},pe=class{constructor(e){this.b=e}},ft=class{constructor(e,s,n){this.start=e,this.stop=s,this.step=n,this.n=Math.max(0,Math.ceil((Number(s)-Number(e))/Number(n)))}at(e){return this.start+e*this.step}},xt=class{constructor(e,s,n){this.start=e,this.stop=s,this.step=n}},D=class t{constructor(){this.m=new Map}static of(e){let s=new t;for(let[n,r]of Object.entries(e))s.m.set(n,[n,r]);return s}get(e){let s=this.m.get(typeof e=="number"?e:It(e));return s===void 0?void 0:s[1]}set(e,s){let n=It(e),r=this.m.get(n);r!==void 0?r[1]=s:this.m.set(n,[e,s])}has(e){return this.m.has(It(e))}del(e){return this.m.delete(It(e))}get size(){return this.m.size}keys(){let e=[];for(let s of this.m.values())e.push(s[0]);return e}vals(){let e=[];for(let s of this.m.values())e.push(s[1]);return e}items(){return[...this.m.values()]}copy(){let e=new t;for(let[s,n]of this.m)e.m.set(s,[n[0],n[1]]);return e}},le=class t{constructor(e=!1){this.m=new Map,this.fz=e,this.cls=e?k.frozenset:k.set}static from(e,s){let n=new t(s);for(let r of e)n.add(r);return n}add(e){let s=It(e);this.m.has(s)||(this.m.set(s,e),this.o=null)}has(e){return this.m.has(It(e))}del(e){return this.o=null,this.m.delete(It(e))}get size(){return this.m.size}order(){if(this.o)return this.o;let e=[...this.m.values()];if(e.length<2||e.length>5e3)return this.o=e;let n=e.every(a=>typeof a=="number")?a=>a===-1?-2:a%2305843009213694e3:a=>{try{return Is(a)}catch{return 0}},r=a=>({m:a-1,t:new Array(a),k:0}),i=(a,[f,c])=>{let u=BigInt.asUintN(64,BigInt(c)),h=BigInt(a.m),b=a.t,x=Number(u&h);for(a.k++;;){let m=x+9<=a.m?9:0;for(let d=0;d<=m;d++)if(b[x+d]===void 0){b[x+d]=[f,c];return}u>>=5n,x=Number(BigInt(x)*5n+1n+u&h)}},o=(a,f)=>{let c=8;for(;c<=f;)c*=2;let u=r(c);for(let h of a.t)h!==void 0&&i(u,h);return u},l=r(8);for(let a of e)i(l,[a,n(a)]),l.k*5>=l.m*3&&(l=o(l,l.k>5e4?l.k*2:l.k*4));if(this.lit&&l.m!==7){let a=8;if(l.k*5>=21)for(;a<=l.k*2;)a*=2;a-1!==l.m&&(l=o(l,l.k*2))}return this.o=l.t.filter(a=>a!==void 0).map(a=>a[0])}},he=class{constructor(e){this.cls=e,this.d=null}},nt=class{constructor(e,s){this.cls=e,this.args=s,this.d=null,this.tb=null,this.cause=null,this.ctx=null,this.sup=!1,this.notes=null}},Se=class{constructor(e,s,n,r,i,o){this.code=e,this.g=s,this.defs=n,this.kwd=r,this.ann=i,this.cells=o,this.name=e.name,this.qual=e.qual,this.doc=e.docs,this.d=null}},$e=class{constructor(e,s,n){this.name=e,this.f=s,this.min=0,this.max=1/0,this.kw=!1,this.gen=s.constructor.name==="GeneratorFunction",this.owner=null,this.doc=null,Object.assign(this,n)}},Ae=class{constructor(e,s){this.self=e,this.f=s}},At=class{constructor(e,s,n,r){this.g=e,this.s=s,this.del=n,this.doc=r??null}},Ut=class{constructor(e){this.f=e}},ps=class{constructor(e){this.f=e}},Ue=class{constructor(e,s=new D){this.name=e,this.d=s,s.set("__name__",e),s.has("__doc__")||s.set("__doc__",null)}},Xs=class{constructor(e){this.v=e}},Ot=class{constructor(e,s,n){this.f=e,this.name=s,this.qual=n,this.st="new",this.ret=null}},Te=class{constructor(e,s="iterator",n=!1){this.nx=e,this.tn=s,this.gen=n}},hs=class{constructor(e,s){this.c=e,this.o=s}},st=class{constructor(e,s){this.dict=e,this.k=s}},kt=class{constructor(e,s){this.o=e,this.a=s}},Qt=class{constructor(e){this.L=e}},lr=class{constructor(e){this.r=e}},F=Symbol("done");k.object=Object.assign(new H("object",[],{native:!0}),{alloc:t=>new he(t)});k.type=new H("type",[k.object],{native:!0});k.object.cls=k.type;k.type.cls=k.type;k.type.alloc=null;var ho=(t,e={},s=k.object)=>k[t]=new H(t,[s],{native:!0,alloc:null,...e});for(let t of["int","float","str","bytes","bytearray","list","tuple","dict","set","frozenset","range","slice","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","property","staticmethod","classmethod","module","cell","generator","super","traceback","frame","code","dict_keys","dict_values","dict_items"])ho(t);ho("bool",{},k.int);k.bool.final=!0;k.wrapper=ho("method_descriptor");k.alias=new H("GenericAlias",[k.object],{native:!0,mod:"types"});var Et=(t,e)=>{t.prototype.cls=e};Et(fe,k.float);Et(B,k.tuple);Et(ce,k.list);Et(G,k.bytes);Et(pe,k.bytearray);Et(ft,k.range);Et(xt,k.slice);Et(D,k.dict);Et(Se,k.function);Et(Ae,k.method);Et(At,k.property);Et(Ut,k.staticmethod);Et(ps,k.classmethod);Et(Ue,k.module);Et(Xs,k.cell);Et(Ot,k.generator);Et(hs,k.super);Et(kt,k.alias);Et(Qt,k.traceback);Object.defineProperty($e.prototype,"cls",{get(){return this.owner&&!this.self&&!this.stat?k.wrapper:k.builtin_function_or_method}});var fo=new Map,_o=t=>(fo.has(t)||fo.set(t,new H(t,[k.object],{native:!0,alloc:null})),fo.get(t));Object.defineProperty(Te.prototype,"cls",{get(){return _o(this.tn)}});Object.defineProperty(st.prototype,"cls",{get(){return k["dict_"+this.k]}});var kn=new lr("Ellipsis"),yt=new lr("NotImplemented");kn.cls=k.ellipsis;yt.cls=k.NotImplementedType;var cl="BaseException:object Exception:BaseException SystemExit:BaseException KeyboardInterrupt:BaseException GeneratorExit:BaseException StopIteration StopAsyncIteration ArithmeticError ZeroDivisionError:ArithmeticError OverflowError:ArithmeticError FloatingPointError:ArithmeticError AssertionError AttributeError BufferError EOFError ImportError ModuleNotFoundError:ImportError LookupError IndexError:LookupError KeyError:LookupError MemoryError NameError UnboundLocalError:NameError OSError BlockingIOError:OSError ChildProcessError:OSError ConnectionError:OSError BrokenPipeError:ConnectionError ConnectionAbortedError:ConnectionError ConnectionRefusedError:ConnectionError ConnectionResetError:ConnectionError FileExistsError:OSError FileNotFoundError:OSError InterruptedError:OSError IsADirectoryError:OSError NotADirectoryError:OSError PermissionError:OSError ProcessLookupError:OSError TimeoutError:OSError ReferenceError RuntimeError NotImplementedError:RuntimeError RecursionError:RuntimeError SyntaxError IndentationError:SyntaxError TabError:IndentationError SystemError TypeError ValueError UnicodeError:ValueError UnicodeDecodeError:UnicodeError UnicodeEncodeError:UnicodeError Warning UserWarning:Warning DeprecationWarning:Warning RuntimeWarning:Warning SyntaxWarning:Warning FutureWarning:Warning ResourceWarning:Warning EncodingWarning:Warning";for(let t of cl.split(" ")){let[e,s]=t.split(":");k[e]=new H(e,[k[s??"Exception"]],{native:!0,alloc:(n,r)=>new nt(n,r)})}var Jr=cl.split(" ").map(t=>t.split(":")[0]);k.IOError=k.OSError;k.EnvironmentError=k.OSError;var _e=t=>{switch(typeof t){case"string":return k.str;case"number":case"bigint":return k.int;case"boolean":return k.bool;case"object":return t===null?k.NoneType:t.cls;default:return k.object}},_c=new Set(["deque","defaultdict","OrderedDict","date","datetime","time","timedelta","timezone"]),mc=t=>t.kit||(t.mod==="datetime"||t.mod==="collections")&&_c.has(t.name)?`${t.mod}.${t.name}`:t.name,R=t=>mc(_e(t)),ue=t=>typeof t=="number"||typeof t=="bigint"||typeof t=="boolean",vt=t=>ue(t)||t instanceof fe,Oe=(t,e)=>t===e||t.mro.includes(e),Ds=(t,e)=>Oe(_e(t),e),ze=(t,e)=>{t.ver!==ge.ver&&(t.cache.clear(),t.ver=ge.ver);let s=t.cache.get(e);if(s!==void 0)return s===F?void 0:s;for(let n of t.mro){let r=n.d.m.get(e);if(r!==void 0)return t.cache.set(e,r[1]),r[1]}t.cache.set(e,F)},X=(t,e)=>{if(t.native)return;let s=ze(t,e);if(s!==void 0){for(let n of t.mro)if(n.d.m.has(e))return n.native?void 0:s}},P=t=>t instanceof he&&t.v!==void 0?t.v:t,Y=(...t)=>new B(t),Z=t=>new fe(t),ne=t=>new ce(t),Ke=t=>{let e="";for(let s=0;s<t.length;s+=8192)e+=String.fromCharCode(...t.slice(s,s+8192));return e},ot=t=>{let e=new Uint8Array(t.length);for(let s=0;s<t.length;s++)e[s]=t.charCodeAt(s);return e};var co=t=>typeof t=="string"?`s${t.length}:${t}`:typeof t=="number"||typeof t=="bigint"?"n"+t:t===null?"N":"o"+Js(t),ol=new Map,gc=0;function It(t){switch(typeof t){case"string":return t.charCodeAt(0)===0?"\0s"+t:t;case"number":case"bigint":return t;case"boolean":return t?1:0}if(t===null)return null;let e=t.constructor;if(e===fe){let r=t.v;return Number.isInteger(r)?r===0?0:Number.isSafeInteger(r)?r:BigInt(r):r}if(e===B&&!X(t.cls,"__hash__"))return"\0t"+t.a.map(r=>co(It(r))).join(",");if(e===G)return"\0b"+Ke(t.b);if(e===le&&t.fz)return"\0f"+[...t.m.keys()].map(co).sort().join();if(e===ft)return`\0r${t.n&&t.start},${t.n},${t.n>1&&t.step}`;if(e===Ae)return`\0m${co(It(t.f))}${Js(t.self)}`;let s=t.cls,n=ze(s,"__hash__");if((n===null||[ce,D,le,pe].includes(e)&&s.native||!X(s,"__hash__")&&(X(s,"__eq__")||[ce,D,le,pe].includes(e)))&&y("TypeError",`unhashable type: '${s.name}'`),X(s,"__hash__")){let r=ge.vm.callSync(n,[t]);if(ue(r)||y("TypeError","__hash__ method should return an integer"),!X(s,"__eq__"))return t;let i=ol.get(r)??[];for(let[l,a]of i)if(Fe(l,t))return a;let o=`\0u${++gc}`;return i.push([t,o]),ol.set(r,i),o}return t.v!==void 0&&e===he?It(t.v):t}function Is(t){let e=P(t);if(ue(e)){let o=ye(typeof e=="boolean"?+e:e),l=2305843009213693951n,a=o<0n?-(-o%l):o%l;return a===-1n&&(a=-2n),Number(a)}if(t instanceof fe){if(Number.isInteger(t.v))return Is(Number.isSafeInteger(t.v)?t.v:BigInt(t.v));if(!Number.isFinite(t.v))return t.v>0?314159:t.v<0?-314159:0}let s=X(_e(t),"__hash__");if(s)return ge.vm.callSync(s,[t]);let n=It(t);if(typeof n=="object"&&n!==null)return Math.floor(Js(n)/16);let r=3421674724^ge.vm.seed,i=2654435769;for(let o of String(n))r=Math.imul(r^o.codePointAt(0),16777619),i=Math.imul(i^r,2246822507)+7;return Number(BigInt.asIntN(64,BigInt(r>>>0)<<32n|BigInt(i>>>0))>>3n)}function Fe(t,e){if(t===e)return!(t instanceof fe&&Number.isNaN(t.v));let s=typeof t,n=typeof e;if(s!=="object"&&n!=="object")return s==="string"||n==="string"?!1:t==e;if((t===null||e===null)&&!((t??e)instanceof he))return!1;if(s==="object"&&t!==null){let r=X(t.cls,"__eq__");if(r){let i=ge.vm.callSync(r,[t,e]);if(i!==yt)return J(i)}}if(n==="object"&&e!==null){let r=X(e.cls,"__eq__");if(r){let i=ge.vm.callSync(r,[e,t]);if(i!==yt)return J(i)}}if(t=P(t),e=P(e),t===null||e===null)return t===e;if(typeof t!="object"&&typeof e!="object")return typeof t=="string"||typeof e=="string"?t===e:t==e;if(t instanceof fe||e instanceof fe){if(!vt(t)||!vt(e))return!1;let r=t instanceof fe?t.v:t,i=e instanceof fe?e.v:e;return typeof r=="bigint"||typeof i=="bigint"?r==i:+r==+i}if(typeof t!="object"||typeof e!="object")return!1;if(t instanceof ce&&e instanceof ce||t instanceof B&&e instanceof B){if(t.a.length!==e.a.length)return!1;Xr(1);try{for(let r=0;r<t.a.length;r++)if(t.a[r]!==e.a[r]&&!Fe(t.a[r],e.a[r]))return!1}finally{Xr(-1)}return!0}if(t instanceof D&&e instanceof D){if(t.size!==e.size)return!1;Xr(1);try{for(let[r,i]of t.m){let o=e.m.get(r);if(!o||!Fe(i[1],o[1]))return!1}}finally{Xr(-1)}return!0}if(t instanceof le&&e instanceof le){if(t.size!==e.size)return!1;for(let r of t.m.keys())if(!e.m.has(r))return!1;return!0}if((t instanceof G||t instanceof pe)&&(e instanceof G||e instanceof pe)){if(t.b.length!==e.b.length)return!1;for(let r=0;r<t.b.length;r++)if(t.b[r]!==e.b[r])return!1;return!0}return t instanceof ft&&e instanceof ft?It(t)===It(e):t instanceof st&&e instanceof st&&t.k!=="values"?t.dict.size===e.dict.size&&ks(t).every(r=>mo(e,r)):t instanceof st&&e instanceof le?t.k==="keys"&&t.dict.size===e.size&&ks(t).every(r=>e.has(r)):e instanceof st&&t instanceof le?Fe(e,t):t instanceof xt&&e instanceof xt?Fe(t.start,e.start)&&Fe(t.stop,e.stop)&&Fe(t.step,e.step):t instanceof Ae&&e instanceof Ae?t.self===e.self&&t.f===e.f:t instanceof kt&&e instanceof kt?t.o===e.o&&Fe(Y(...t.a),Y(...e.a)):!1}var uo=0,Xr=t=>{uo+=t,uo>900&&(uo=0,y("RecursionError","maximum recursion depth exceeded in comparison"))},ks=t=>t.k==="keys"?t.dict.keys():t.k==="values"?t.dict.vals():t.dict.items().map(e=>Y(e[0],e[1])),mo=(t,e)=>{if(t.k==="keys")return t.dict.has(e);if(t.k==="items"){if(!(e instanceof B)||e.a.length!==2)return!1;let s=t.dict.get(e.a[0]);return s!==void 0&&Fe(s,e.a[1])}return t.dict.vals().some(s=>Fe(e,s))},po=(t,e)=>{if(t===e)return 0;let s=Math.min(t.length,e.length);for(let n=0;n<s;n++){let r=t.charCodeAt(n),i=e.charCodeAt(n);if(r!==i){let o=r>=55296&&r<57344,l=i>=55296&&i<57344;return o!==l?o?1:-1:r<i?-1:1}}return t.length<e.length?-1:1},al={"<":"__lt__","<=":"__le__",">":"__gt__",">=":"__ge__"},bc={"<":">","<=":">=",">":"<",">=":"<="},rr=(t,e)=>t==="<"?e<0:t==="<="?e<=0:t===">"?e>0:e>=0;function Ct(t,e,s){if(typeof e=="number"&&typeof s=="number")return rr(t,e-s);if(typeof e=="string"&&typeof s=="string")return rr(t,po(e,s));let n=_e(e),r=_e(s);if(!n.native||!r.native){let l=X(n,al[t]),a=X(r,al[bc[t]]),f=a&&r!==n&&Oe(r,n);if(f){let c=ge.vm.callSync(a,[s,e]);if(c!==yt)return c}if(l){let c=ge.vm.callSync(l,[e,s]);if(c!==yt)return c}if(a&&!f){let c=ge.vm.callSync(a,[s,e]);if(c!==yt)return c}}let i=P(e),o=P(s);if(vt(i)&&vt(o)){let l=i instanceof fe?i.v:i,a=o instanceof fe?o.v:o;return Number.isNaN(l)||Number.isNaN(a)?!1:t==="<"?l<a:t==="<="?l<=a:t===">"?l>a:l>=a}if(typeof i=="string"&&typeof o=="string")return rr(t,po(i,o));if(i instanceof ce&&o instanceof ce||i instanceof B&&o instanceof B){let l=i.a,a=o.a;for(let f=0;f<Math.min(l.length,a.length);f++)if(!Fe(l[f],a[f]))return Ct(t,l[f],a[f]);return rr(t,l.length-a.length)}if(i instanceof le&&o instanceof le){let l=(a,f)=>{for(let c of a.m.keys())if(!f.m.has(c))return!1;return!0};return t==="<="?l(i,o):t==="<"?i.size<o.size&&l(i,o):(t===">="||o.size<i.size)&&l(o,i)}if(i instanceof st&&(o instanceof st||o instanceof le))return Ct(t,le.from(ks(i)),o instanceof le?o:le.from(ks(o)));if((i instanceof G||i instanceof pe)&&(o instanceof G||o instanceof pe))return rr(t,po(Ke(i.b),Ke(o.b)));y("TypeError",`'${t}' not supported between instances of '${n.name}' and '${r.name}'`)}function J(t){switch(typeof t){case"boolean":return t;case"number":return t!==0;case"string":return t!=="";case"bigint":return!0}if(t===null)return!1;let e=t.cls;if(!e.native){let s=X(e,"__bool__");if(s){let r=ge.vm.callSync(s,[t]);return typeof r!="boolean"&&y("TypeError",`__bool__ should return bool, returned ${R(r)}`),r}let n=X(e,"__len__");if(n)return J(ge.vm.callSync(n,[t]));if(t.v!==void 0)return J(t.v)}return t instanceof fe?t.v!==0:t instanceof ce||t instanceof B?t.a.length>0:t instanceof D||t instanceof le?t.m.size>0:t instanceof G||t instanceof pe?t.b.length>0:t instanceof ft?t.n>0:t instanceof st?t.dict.size>0:t.len?t.len()>0:!0}var yc=/[\p{C}\p{Z}]/u,ll={"\n":"\\n","\r":"\\r","	":"\\t","\\":"\\\\"};function es(t,e=!1){let s=t.includes("'")&&!t.includes('"')?'"':"'";if(!e&&/^[ !#-&(-\[\]-~]*$/.test(t))return s+t+s;let n=s;for(let r of t)if(r===s)n+="\\"+r;else if(ll[r])n+=ll[r];else{let i=r.codePointAt(0);i>=32&&i<127||i>126&&!e&&!yc.test(r)?n+=r:n+=i<256?"\\x"+i.toString(16).padStart(2,"0"):i<65536?"\\u"+i.toString(16).padStart(4,"0"):"\\U"+i.toString(16).padStart(8,"0")}return n+s}function fl(t){let e=!1,s=!1;for(let i of t)i===39&&(e=!0),i===34&&(s=!0);let n=e&&!s?'"':"'",r="b"+n;for(let i of t){let o=String.fromCharCode(i);r+=o===n||o==="\\"?"\\"+o:o===`
`?"\\n":o==="\r"?"\\r":o==="	"?"\\t":i<32||i>126?"\\x"+i.toString(16).padStart(2,"0"):o}return r+n}var ir=new Set,or=(t,e,s)=>{if(ir.has(t))return e;ir.size>400&&(ir.clear(),y("RecursionError","maximum recursion depth exceeded while getting the repr of an object")),ir.add(t);try{return s()}finally{ir.delete(t)}},ar=t=>t.mod==="builtins"?t.qual:`${t.mod}.${t.qual}`;function V(t){switch(typeof t){case"string":return es(t);case"number":return String(t);case"boolean":return t?"True":"False";case"bigint":return Wr(t);case"undefined":return"<undefined>"}if(t===null)return"None";let e=t.cls;if(!e.native){let n=X(e,"__repr__");if(n){let r=ge.vm.callSync(n,[t]);return typeof P(r)!="string"&&y("TypeError",`__repr__ returned non-string (type ${R(r)})`),P(r)}if(t instanceof he&&t.v!==void 0)return V(t.v)}if(t.rep)return t.rep();let s=n=>n.map(V).join(", ");if(t instanceof fe)return xn(t.v);if(t instanceof ce)return or(t,"[...]",()=>`[${s(t.a)}]`);if(t instanceof B)return or(t,"(...)",()=>t.a.length===1?`(${V(t.a[0])},)`:`(${s(t.a)})`);if(t instanceof D)return or(t,"{...}",()=>`{${t.items().map(([n,r])=>`${V(n)}: ${V(r)}`).join(", ")}}`);if(t instanceof le)return or(t,`${e.name}(...)`,()=>{let n=t.size?`{${s(t.order())}}`:"";return t.size&&!t.fz&&e.native?n:`${e.name}(${n})`});if(t instanceof G)return fl(t.b);if(t instanceof pe)return`bytearray(${fl(t.b)})`;if(t instanceof ft)return`range(${t.start}, ${t.stop}${t.step===1?"":", "+t.step})`;if(t instanceof xt)return`slice(${V(t.start)}, ${V(t.stop)}, ${V(t.step)})`;if(t instanceof nt)return`${e.name}(${t.args.length===1?V(t.args[0]):s(t.args)})`;if(t instanceof lr)return t.r;if(t instanceof H)return`<class '${ar(t)}'>`;if(t instanceof Se)return`<function ${t.qual} at ${Hs(t)}>`;if(t instanceof $e)return t.owner&&t.self===void 0?`<method '${t.name}' of '${t.owner.name}' objects>`:t.self!==void 0&&!(t.self instanceof Ue)?`<built-in method ${t.name} of ${R(t.self)} object at ${Hs(t.self)}>`:t.name==="help"&&!t.owner?"Type help() for interactive help, or help(object) for help about object.":`<built-in function ${t.name}>`;if(t instanceof Ae)return t.f instanceof $e?`<built-in method ${t.f.name} of ${R(t.self)} object at ${Hs(t.self)}>`:`<bound method ${t.f.qual??t.f.name} of ${V(t.self)}>`;if(t instanceof Ue){let n=t.d.get("__file__");return`<module '${t.name}'${n?` from ${es(n)}`:" (built-in)"}>`}return t instanceof st?or(t.dict,"...",()=>`dict_${t.k}([${s(ks(t))}])`):t instanceof Ot?`<generator object ${t.qual} at ${Hs(t)}>`:t instanceof kt?t.o?.rep?.()==="Union"?t.a.map(n=>n instanceof H?n.mod==="builtins"?n.name:ar(n):V(n)).join(" | "):`${t.o instanceof H?t.o.mod==="builtins"?t.o.name:ar(t.o):V(t.o)}[${t.a.map(n=>n instanceof H?n.mod==="builtins"?n.name:ar(n):n instanceof ce?`[${n.a.map(r=>r instanceof H?r.name:V(r)).join(", ")}]`:n===kn?"...":V(n)).join(", ")}]`:t instanceof hs?`<super: ${V(t.c)}, <${R(t.o)} object>>`:`<${ar(e)} object at ${Hs(t)}>`}function Me(t){if(typeof t=="string")return t;if(typeof t!="object"||t===null)return V(t);let e=t.cls;if(!e.native){let s=X(e,"__str__");if(s){let n=ge.vm.callSync(s,[t]);return typeof P(n)!="string"&&y("TypeError",`__str__ returned non-string (type ${R(n)})`),P(n)}if(typeof t.v=="string"&&t instanceof he&&!X(e,"__repr__"))return t.v}return t instanceof nt?t.strf?t.strf():Oe(e,k.KeyError)&&t.args.length===1?V(t.args[0]):t.args.length===0?"":Oe(e,k.OSError)&&t.args.length>=2&&t.en!==void 0?`[Errno ${Me(t.en)}] ${Me(t.es)}${t.fn!=null?`: ${V(t.fn)}`:""}${t.fn2!=null?` -> ${V(t.fn2)}`:""}`:t.args.length===1?Me(t.args[0]):V(new B(t.args)):t.stri?t.stri():V(t)}var ul=t=>{let e;try{e=Me(t)}catch{e="<exception str() failed>"}let s=t.cls,n=(["builtins","__main__"].includes(s.mod)?"":s.mod+".")+s.qual;return e?`${n}: ${e}`:n};var go=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),et=class extends Error{constructor(e,s,n,r,i,o="SyntaxError"){super(e),Object.assign(this,{l:s,c:n,el:r??s,ec:i??n+1,kind:o})}},xc=["**=","//=",">>=","<<=","...","!=","->","+=","-=","*=","/=","%=","&=","|=","^=","@=","==","<=",">=","//","**","<<",">>",":=","+","-","*","/","%","@","&","|","^","~","<",">","(",")","[","]","{","}",",",":",".",";","="],wc=/[\p{L}\p{Nl}_]/u,kc=/[\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}_]/u,dl={")":"(","]":"[","}":"{"},Yr=class{constructor(e){this.s=e,this.p=0,this.line=1,this.ls=0,this.T=[],this.par=[],this.warn=[]}err(e,s,n,r,i,o){return new et(e,s??this.line,n??this.p-this.ls,r,i,o)}push(e,s,n,r,i){let o={t:e,v:s,l:n,c:r,el:this.line,ec:this.p-this.ls,lv:this.par.length,...i};return this.T.push(o),o}run(){let e=this.s,s=[0],n=[0],r=!0;try{for(;;){if(r&&!this.par.length){r=!1;let l=0,a=0,f=this.p;for(;;this.p++){let u=e[this.p];if(u===" ")l++,a++;else if(u==="	")l=(Math.floor(l/8)+1)*8,a++;else if(u==="\f")l=0,a=0;else break}let c=e[this.p];if(c==="#"||c===`
`||c==="\r"||c===void 0||c==="\\"&&e[this.p+1]===`
`){if(c!==void 0){if(c==="#")for(;this.p<e.length&&e[this.p]!==`
`;)this.p++;if(e[this.p]==="\\"&&this.p++,e[this.p]==="\r"&&this.p++,e[this.p]===`
`&&(this.p++,this.line++,this.ls=this.p,r=!0),this.p<e.length)continue}}else{let u=s.at(-1);if(l===u){if(a!==n.at(-1))throw this.err("inconsistent use of tabs and spaces in indentation",this.line,this.lineEnd(),this.line,-1,"TabError")}else if(l>u){if(a<=n.at(-1))throw this.err("inconsistent use of tabs and spaces in indentation",this.line,this.lineEnd(),this.line,-1,"TabError");s.push(l),n.push(a),this.push("in",e.slice(f,this.p),this.line,0)}else{for(;s.length>1&&l<s.at(-1);)s.pop(),n.pop(),this.push("out","",this.line,this.p-this.ls);if(l!==s.at(-1))throw this.err("unindent does not match any outer indentation level",this.line,this.lineEnd(),void 0,void 0,"IndentationError");if(a!==n.at(-1))throw this.err("inconsistent use of tabs and spaces in indentation",this.line,this.lineEnd(),this.line,-1,"TabError")}}}let o=e[this.p];if(o===void 0)break;if(o===" "||o==="	"||o==="\f"||o==="\r"){this.p++;continue}if(o==="#"){for(;this.p<e.length&&e[this.p]!==`
`;)this.p++;continue}if(o===`
`){if(!this.par.length){let l=this.T.at(-1);l&&!["nl","in","out"].includes(l.t)&&this.push("nl",`
`,this.line,this.p-this.ls),r=!0}this.p++,this.line++,this.ls=this.p;continue}if(o==="\\"){let l=this.p+1;if(e[l]==="\r"&&l++,e[l]===`
`){if(this.p=l+1,this.line++,this.ls=this.p,this.p>=e.length)throw this.err("unexpected EOF while parsing",this.line,0);continue}throw e[l]===void 0?Object.assign(this.err("unexpected EOF while parsing",this.line,this.p-this.ls),{more:!0}):this.err("unexpected character after line continuation character",this.line,this.p-this.ls+1)}this.token()}this.par.length&&(this.open=this.par.at(-1));let i=this.T.at(-1);for(i&&!["nl","in","out"].includes(i.t)&&this.push("nl","",this.line,this.p-this.ls);s.length>1;)s.pop(),this.push("out","",this.line,0);this.push("end","",this.line,this.p-this.ls)}catch(i){if(!(i instanceof et))throw i;this.T.push({t:"err",e:i,v:"",l:i.l,c:i.c,el:i.el,ec:i.ec,lv:this.par.length}),this.par.length&&(this.open=this.par.at(-1))}return this.T}lineEnd(){let e=this.s.indexOf(`
`,this.p);return(e<0?this.s.length:e)-this.ls}token(){let e=this.s,s=this.p,n=this.line,r=s-this.ls,i=e[s],o;if(/[0-9]/.test(i)||i==="."&&/[0-9]/.test(e[s+1]??""))return this.number();if((o=/^([rRbBuUfF]{0,2})("""|'''|"|')/.exec(e.slice(s,s+5)))&&/^(|r|u|b|f|br|rb|fr|rf)$/i.test(o[1]))return this.string(o[1].toLowerCase(),o[2]);let l=String.fromCodePoint(e.codePointAt(s));if(wc.test(l)){for(this.p+=l.length;;){let c=e.codePointAt(this.p);if(c===void 0)break;let u=String.fromCodePoint(c);if(!kc.test(u))break;this.p+=u.length}let f=e.slice(s,this.p);return this.push(go.has(f)?"kw":"name",f.normalize("NFKC"),n,r)}for(let f of xc)if(e.startsWith(f,s)){if(this.p+=f.length,"([{".includes(f)){let c=this.push("op",f,n,r);return this.par.push(c),c}if(dl[f]){let c=this.par.pop();if(!c)throw this.err(`unmatched '${f}'`,n,r);if(c.v!==dl[f])throw this.par.push(c),this.err(`closing parenthesis '${f}' does not match opening parenthesis '${c.v}'${c.l!==n?` on line ${c.l}`:""}`,n,r)}return this.push("op",f,n,r)}if(i==="!"||i==="?"||i==="$"||i==="`")return this.p++,this.push("bad",i,n,r);let a=l.codePointAt(0).toString(16).toUpperCase().padStart(4,"0");throw this.err(/[\p{Zs}\p{C}]/u.test(l)?`invalid non-printable character U+${a}`:`invalid character '${l}' (U+${a})`,n,r,n,r+1)}number(){let e=this.s,s=this.p,n=this.line,r=s-this.ls,i,o=(c,u=this.p)=>this.err(c,n,u-this.ls,n,u-this.ls+1);if(i=/^0([xXoObB])/.exec(e.slice(s,s+2))){let[c,u]={x:["hexadecimal",/[0-9a-fA-F]/],o:["octal",/[0-7]/],b:["binary",/[01]/]}[i[1].toLowerCase()];this.p+=2;let h="";for(;u.test(e[this.p]??"")||e[this.p]==="_"&&u.test(e[this.p+1]??"");)e[this.p]!=="_"&&(h+=e[this.p]),this.p++;let b=e[this.p]??"";if(/[0-9]/.test(b))throw o(`invalid digit '${b}' in ${c} literal`);if((!h||/[\w]/.test(b))&&(!h||!/^(and|in|is|or|not|if|else|for)\b/.test(e.slice(this.p))))throw o(`invalid ${c} literal`,this.p-1);let x=BigInt(`0${i[1].toLowerCase()}${h}`);return this.push("num",e.slice(s,this.p),n,r,{x:x<=9007199254740991n?Number(x):x})}i=/^(?:(\d(?:_?\d)*)?(\.(?:\d(?:_?\d)*)?)?)([eE][+-]?\d(?:_?\d)*)?/.exec(e.slice(s,s+5e3)),this.p+=i[0].length;let l=i[0].replace(/_/g,""),a=e[this.p]??"";if(a==="j"||a==="J")throw this.p++,this.err("complex numbers are not part of this simulation",n,r,n,this.p-this.ls);if(/[\p{L}_0-9]/u.test(a)&&!/^(and|in|is|or|not|if|else|for)\b/.test(e.slice(this.p,this.p+6)))throw o("invalid decimal literal",this.p-1);if(i[2]!==void 0||i[3])return this.push("num",i[0],n,r,{fl:+l});if(/^0\d*[1-9]/.test(l))throw this.err("leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers",n,r,n,r+/^0+/.exec(l)[0].length);let f=Number(l);return this.push("num",i[0],n,r,{x:Number.isSafeInteger(f)?f:BigInt(l)})}string(e,s){let n=this.s,r=this.line,i=this.p-this.ls;this.p+=e.length+s.length;let o=e.includes("r"),l=e.includes("f"),a=e.includes("b");if(l){let h=this.fbody(s,o,r,i,!1);return this.push("fstr","",r,i,{parts:h})}let f=this.p;for(;;){let h=n[this.p];if(h===void 0||h===`
`&&s.length===1)throw this.unterminated(s,r,i,"");if(h==="\\"){this.p++,n[this.p]==="\r"&&n[this.p+1]===`
`&&this.p++,n[this.p]===`
`&&(this.line++,this.ls=this.p+1),this.p++;continue}if(n.startsWith(s,this.p))break;h===`
`&&(this.line++,this.ls=this.p+1),this.p++}let c=n.slice(f,this.p);if(this.p+=s.length,a&&/[^\x00-\x7f]/.test(c))throw this.err("bytes can only contain ASCII literal characters",r,i,this.line,this.p-this.ls);let u={b:a};return u.x=o?c.replace(/\r\n/g,`
`):hl(c,a,(h,b,x)=>this.err(h,r,i,this.line,this.p-this.ls),h=>this.warn.push({l:r,m:`invalid escape sequence '\\${h}'`})),this.push("str","",r,i,u)}unterminated(e,s,n,r){let i=this.line;if(e.length===3){i=this.s.split(`
`).length-(this.s.endsWith(`
`)?1:0),i<s&&(i=s);let o=this.err(`unterminated triple-quoted ${r}string literal (detected at line ${i})`,s,n);return o.more=!0,o}return this.err(`unterminated ${r}string literal (detected at line ${this.line})`,s,n)}fbody(e,s,n,r,i){let o=this.s,l=[],a="",f=()=>{a&&l.push(s?a:hl(a,!1,c=>this.err(c,n,r,this.line,this.p-this.ls),c=>this.warn.push({l:n,m:`invalid escape sequence '\\${c}'`}))),a=""};for(;;){let c=o[this.p];if(c===void 0||c===`
`&&(e.length===1||i&&e.length===1))throw i?this.err("f-string: expecting '}'",this.line,this.p-this.ls-1):this.unterminated(e,n,r,"f-");if(o.startsWith(e,this.p)){if(i)throw this.err("f-string: expecting '}'");return this.p+=e.length,f(),l}if(c==="\\"&&!(s&&o[this.p+1]!==e[0])){if(!s&&o[this.p+1]==="N"&&o[this.p+2]==="{"){let u=o.indexOf("}",this.p);if(u>0){a+=o.slice(this.p,u+1),this.p=u+1;continue}}if("{}".includes(o[this.p+1]??" ")){a+="\\",this.p++,s||(a+="\\");continue}a+=c,this.p++,o[this.p]===`
`&&(this.line++,this.ls=this.p+1),a+=o[this.p]??"",this.p++;continue}if(c==="{"){if(o[this.p+1]==="{"&&!i){a+="{",this.p+=2;continue}f(),l.push(this.field(e,s,n,r));continue}if(c==="}"){if(i)return f(),l;if(o[this.p+1]==="}"){a+="}",this.p+=2;continue}throw this.err("f-string: single '}' is not allowed")}c===`
`&&(this.line++,this.ls=this.p+1),a+=c,this.p++}}field(e,s,n,r){let i=this.s,o=this.T,l=this.par,a=this.line,f=this.p-this.ls;this.p++;let c=this.p;this.T=[],this.par=[];let u=null,h=null,b=null,x=this.line,m=this.p-this.ls;try{for(;;){let p=i[this.p];if(p===void 0||p===`
`&&e.length===1&&!this.par.length)throw this.err("'{' was never closed",a,f);if(p===`
`){this.p++,this.line++,this.ls=this.p;continue}if(/\s/.test(p)){this.p++;continue}if(p==="#")throw this.err("f-string expression part cannot include '#'");if(p==="\\")throw this.err("unexpected character after line continuation character",this.line,this.p-this.ls+1);if(!this.par.length){if(i.startsWith(e,this.p)&&this.T.length)throw this.err("f-string: expecting '}'");if(i.startsWith(e,this.p)&&e.length===1&&i.slice(this.p+1).split(`
`)[0].indexOf(e)<0)throw this.err("f-string: expecting '}'");if(p==="}"){if(!this.T.length)throw this.err("f-string: valid expression required before '}'");break}if(p==="!"&&i[this.p+1]!=="="){if(!this.T.length)throw this.err("f-string: valid expression required before '!'");break}if(p===":"){if(!this.T.length)throw this.err("f-string: valid expression required before ':'");break}if(p==="="&&i[this.p+1]!=="="&&/^=\s*[}!:]/.test(i.slice(this.p,this.p+40))){for(this.p++;/\s/.test(i[this.p]);)this.p++;b=i.slice(c,this.p);break}}this.token()}let d=this.T;if(d.push({t:"end",v:"",l:this.line,c:this.p-this.ls,el:this.line,ec:this.p-this.ls,fs:i[this.p]}),i[this.p]==="!"){this.p++;let p=/^\w*/.exec(i.slice(this.p,this.p+9))[0];if(!p)throw this.err("f-string: missing conversion character");if(this.p+=p.length,!/^[rsa]$/.test(p))throw this.err(`f-string: invalid conversion character '${p}': expected 's', 'r', or 'a'`,this.line,this.p-this.ls-p.length,this.line,this.p-this.ls);for(u=p;i[this.p]===" ";)this.p++}if(i[this.p]===":"&&(this.p++,h=this.fbody(e,s,n,r,!0)),i[this.p]!=="}")throw this.err("f-string: expecting '}'");return this.p++,{toks:d,conv:u,spec:h,eq:b,l:a,c:f,el:this.line,ec:this.p-this.ls}}finally{this.T=o,this.par=l}}},pl={n:`
`,t:"	",r:"\r","\\":"\\","'":"'",'"':'"',a:"\x07",b:"\b",f:"\f",v:"\v","\n":""},vc={SNAKE:128013,BULLET:8226,"CHECK MARK":10003,"EURO SIGN":8364,"NO-BREAK SPACE":160,"ZERO WIDTH SPACE":8203,"EM DASH":8212,"DEGREE SIGN":176,"GREEK SMALL LETTER ALPHA":945};function hl(t,e,s,n){if(!t.includes("\\"))return t.replace(/\r\n/g,`
`);t=t.replace(/\r\n/g,`
`);let r="";for(let i=0;i<t.length;i++){let o=t[i];if(o!=="\\"){r+=o;continue}let l=t[++i];if(pl[l]!==void 0){r+=pl[l];continue}let a;if(a=/^[0-7]{1,3}/.exec(t.slice(i,i+3))){r+=String.fromCharCode(parseInt(a[0],8)&(e?255:511)),i+=a[0].length-1;continue}if(l==="x"){if(a=/^[0-9a-fA-F]{2}/.exec(t.slice(i+1,i+3)),!a){let f=/^[0-9a-fA-F]*/.exec(t.slice(i+1,i+3))[0].length;throw s(e?`(value error) invalid \\x escape at position ${i-1}`:`(unicode error) 'unicodeescape' codec can't decode bytes in position ${i-1}-${i+f}: truncated \\xXX escape`)}r+=String.fromCharCode(parseInt(a[0],16)),i+=2;continue}if(!e&&(l==="u"||l==="U")){let f=l==="u"?4:8;if(a=new RegExp(`^[0-9a-fA-F]{${f}}`).exec(t.slice(i+1)),!a||parseInt(a[0],16)>1114111){let c=/^[0-9a-fA-F]*/.exec(t.slice(i+1,i+1+f))[0].length;throw s(`(unicode error) 'unicodeescape' codec can't decode bytes in position ${i-1}-${i+c}: ${a?"illegal Unicode character":`truncated \\${l}${"X".repeat(f)} escape`}`)}r+=String.fromCodePoint(parseInt(a[0],16)),i+=f;continue}if(!e&&l==="N"){a=/^\{([^}]*)\}/.exec(t.slice(i+1));let f=a&&vc[a[1].toUpperCase()];if(!f)throw s(`(unicode error) 'unicodeescape' codec can't decode bytes in position ${i-1}-${i+(a?.[0].length??0)}: ${a?"unknown Unicode character name":"malformed \\N character escape"}`);r+=String.fromCodePoint(f),i+=a[0].length;continue}n&&l!==void 0&&(n(l),n=null),r+="\\"+(l??"")}return r}var N={CONST:1,LFAST:2,SFAST:3,DFAST:4,LGLOBAL:5,SGLOBAL:6,DGLOBAL:7,LNAME:8,SNAME:9,DNAME:10,LDEREF:11,SDEREF:12,DDEREF:13,LCDEREF:14,POP:15,DUP:16,ROT2:17,ROT3:18,LATTR:19,SATTR:20,DATTR:21,LMETH:22,CALLM:23,CALL:24,CALLKW:25,CALLEX:26,SUB:27,SSUB:28,DSUB:29,SLICE:30,BIN:31,IBIN:32,UN:33,CMP:34,JMP:35,JF:36,JT:37,JFK:38,JTK:39,GETITER:40,FORITER:41,BTUPLE:42,BLIST:43,BSET:44,BDICT:45,LAPPEND:46,SADD:47,MADD:48,LEXTEND:49,SUPDATE:50,DUPDATE:51,DMERGE:52,L2T:53,UNPACK:54,UNPACKEX:55,FMT:56,BSTR:57,MKFUNC:58,MKCLASS:59,RET:60,YIELD:61,YFROM:62,SETUP:63,POPBLK:64,PUSHEXC:65,POPEXC:66,EXCMATCH:67,RERAISE:68,RAISE:69,WENTER:70,WEXIT:71,WEXITX:72,IMPORT:73,IMPFROM:74,IMPSTAR:75,LINE:76,MATCH:77,SANN:78,SHOW:79,DUP2:80,LASSERT:81,SETUPW:82,BSETC:83},vs=["+","-","*","/","//","%","**","<<",">>","&","|","^","@"],Zr=["==","!=","<","<=",">",">=","in","not in","is","is not"],ts=class{constructor(e){Object.assign(this,e)}},Qr=class{constructor(e,s,n){Object.assign(this,{kind:e,parent:s,name:n,defs:new Set,uses:new Set,globals:new Set,nonlocals:new Map,cells:new Set,frees:new Set,params:[],kids:new Map,gen:!1})}get fn(){return this.kind==="function"||this.kind==="comp"}},bo=class{constructor(e){this.warn=[],this.map=new Map,this.top=new Qr("module",null,"<module>"),this.s=this.top,this.stmts(e.body??[]),this.resolve(this.top)}bad(e,s){throw new et(e,s.l,s.c,s.el,s.ec)}sub(e,s,n,r){let i=new Qr(s,this.s,n);this.map.set(e,i),this.s.kids.set(e,i);let o=this.s;return this.s=i,r(i),this.s=o,i}def(e,s){let n=this.s;if(n.kind==="comp"&&s?.walrus){let r=n;for(;r.kind==="comp";)r=r.parent;r.kind==="class"&&this.bad("assignment expression within a comprehension cannot be used in a class body",s),r.defs.add(e),n.uses.add(e);for(let i=n;i!==r;i=i.parent)i.nonlocals.set(e,"walrus");return}!n.globals.has(e)&&!n.nonlocals.has(e)&&n.defs.add(e)}stmts(e){for(let s of e)this.stmt(s)}stmt(e){switch(e.k){case"Expr":return this.e(e.v);case"Assign":this.e(e.v);for(let s of e.targets)this.t(s);return;case"Aug":return this.e(e.target),this.e(e.v),this.t(e.target);case"Ann":this.s.fn&&e.target.k==="Name"||this.e(e.ann),e.v&&this.e(e.v),e.target.k==="Name"?this.def(e.target.id,e):this.t(e.target);return;case"Return":this.s.fn||this.bad("'return' outside function",e),e.v&&this.e(e.v);return;case"Raise":e.v&&this.e(e.v),e.cause&&this.e(e.cause);return;case"Global":case"Nonlocal":{let s=this.s,n=e.k==="Global"?"global":"nonlocal";for(let r of e.names)if(s.params.includes(r)&&this.bad(`name '${r}' is parameter and ${n}`,e),s.uses.has(r)&&!s.defs.has(r)&&this.bad(`name '${r}' is used prior to ${n} declaration`,e),s.defs.has(r)&&this.bad(`name '${r}' is assigned to before ${n} declaration`,e),e.k==="Global")s.globals.add(r),this.top.defs.add(r);else{s.kind==="module"&&this.bad("nonlocal declaration not allowed at module level",e);let i=s.parent;for(;i&&!(i.fn&&(i.defs.has(r)||i.nonlocals.has(r))&&!i.globals.has(r));)i=i.parent;i||(this.late??=[]).push([s,r,e]),s.nonlocals.set(r,e)}return}case"Del":return this.t(e.v,!0);case"Assert":this.e(e.dbg={...e.test,k:"Name",id:"__debug__"}),this.e(e.test),e.msg&&this.e(e.msg);return;case"Import":for(let s of e.names)this.def(s.as??s.path.split(".")[0],e);return;case"From":if(e.names[0].name==="*"){this.s.kind!=="module"&&this.bad("import * only allowed at module level",e);return}if(e.mod==="__future__")for(let s of e.names)["annotations","print_function","division","absolute_import","unicode_literals","generators","nested_scopes","with_statement","generator_stop"].includes(s.name)||this.bad(s.name==="braces"?"not a chance":`future feature ${s.name} is not defined`,e);for(let s of e.names)this.def(s.as??s.name,e);return;case"If":case"While":this.e(e.test),this.stmts(e.body),this.stmts(e.els);return;case"For":this.e(e.it),this.t(e.target),this.stmts(e.body),this.stmts(e.els);return;case"Try":this.stmts(e.body);for(let s of e.hs)s.type&&this.e(s.type),s.name&&this.def(s.name,s),this.stmts(s.body);this.stmts(e.els),this.stmts(e.fin);return;case"With":for(let s of e.items)this.e(s.e),s.as&&this.t(s.as);this.stmts(e.body);return;case"Match":this.e(e.subj);for(let s of e.cases)this.pat(s.pat),s.guard&&this.e(s.guard),this.stmts(s.body);return;case"Def":this.def(e.name,e);for(let s of e.decs)this.e(s);this.args(e.args);for(let s of Object.values(e.args.ann))this.e(s);e.ret&&this.e(e.ret);for(let s of e.tps??[])this.top.defs.add(s);this.sub(e,"function",e.name,s=>{this.params(e.args,s),this.stmts(e.body)});return;case"Class":this.def(e.name,e);for(let s of e.decs)this.e(s);for(let s of e.bases)this.e(s);for(let s of e.kws)this.e(s.v);this.sub(e,"class",e.name,()=>this.stmts(e.body));return}}args(e){for(let s of e.defs)this.e(s);for(let s of e.kwdefs)s&&this.e(s)}params(e,s){s.params=[...e.args,...e.kwonly,...e.star?[e.star]:[],...e.kw?[e.kw]:[]];for(let n of s.params)s.defs.add(n)}pat(e){switch(e.k){case"PVal":return this.e(e.e);case"PCap":return this.def(e.name,e);case"PStar":e.name!=="_"&&this.def(e.name,e);return;case"PAs":return this.pat(e.p),this.def(e.name,e);case"POr":case"PSeq":return e.v.forEach(s=>this.pat(s));case"PCls":return this.e(e.cls),e.pos.forEach(s=>this.pat(s)),e.kws.forEach(s=>this.pat(s[1]));case"PMap":e.keys.forEach(s=>this.e(s)),e.v.forEach(s=>this.pat(s)),e.rest&&this.def(e.rest,e)}}t(e){switch(e.k){case"Name":return this.def(e.id,e);case"Tuple":case"List":return e.v.filter(s=>s.k==="Star").length>1&&this.bad("multiple starred expressions in assignment",e),e.v.forEach(s=>this.t(s));case"Star":return this.t(e.v);case"Attr":return this.e(e.v);case"Sub":return this.e(e.v),this.e(e.i)}}e(e){if(e)switch(e.k){case"Name":{this.s.uses.add(e.id),e.id==="super"&&this.s.fn&&this.s.uses.add("__class__");return}case"Num":case"Str":case"Bytes":case"Const":return;case"FStr":for(let s of e.v)this.fpart(s);return;case"Bin":return this.e(e.a),this.e(e.b);case"Un":case"Star":case"Attr":return this.e(e.v);case"Bool":case"List":case"Tuple":case"Set":return e.v.forEach(s=>this.e(s));case"Cmp":return this.e(e.a),e.v.forEach(s=>this.e(s));case"Dict":return e.keys.forEach(s=>this.e(s)),e.v.forEach(s=>this.e(s));case"IfExp":return this.e(e.test),this.e(e.yes),this.e(e.no);case"Sub":return this.e(e.v),this.e(e.i);case"Slice":return this.e(e.lo),this.e(e.hi),this.e(e.st);case"Call":return this.e(e.f),e.args.forEach(s=>this.e(s)),e.kws.forEach(s=>this.e(s.v));case"Walrus":return this.e(e.v),this.def(e.id,{...e,walrus:!0});case"Yield":case"YieldFrom":return this.s.kind==="comp"&&this.bad(`'yield' inside ${this.s.name==="<genexpr>"?"generator expression":"list comprehension"}`,e),this.s.fn||this.bad("'yield' outside function",e),this.s.gen=!0,this.e(e.v);case"Lambda":this.args(e.args),this.sub(e,"function","<lambda>",s=>{this.params(e.args,s),this.e(e.body)});return;case"ListComp":case"SetComp":case"DictComp":case"GenExp":{this.e(e.gens[0].it),this.sub(e,"comp",{ListComp:"<listcomp>",SetComp:"<setcomp>",DictComp:"<dictcomp>",GenExp:"<genexpr>"}[e.k],s=>{s.params=[".0"],s.defs.add(".0"),e.gens.forEach((n,r)=>{r&&this.e(n.it),this.t(n.target),n.ifs.forEach(i=>this.e(i))}),this.e(e.item),e.val&&this.e(e.val)});return}}}fpart(e){typeof e!="string"&&(this.e(e.v),e.spec?.forEach(s=>this.fpart(s)))}resolve(e){for(let[n,r,i]of this.late??[]){let o=n.parent;for(;o&&!(o.fn&&o.defs.has(r));)o=o.parent;o||this.bad(`no binding for nonlocal '${r}' found`,i)}this.late=null;let s=new Set([...e.uses,...e.nonlocals.keys()]);for(let n of e.kids.values()){this.resolve(n);for(let r of n.frees)s.add(r)}for(let n of s){let r=e.defs.has(n)&&!e.nonlocals.has(n),i=[...e.kids.values()].some(o=>o.frees.has(n));if(e.fn&&r){i&&e.cells.add(n);continue}if(e.kind==="class"&&n==="__class__"){i&&e.cells.add(n);continue}e.globals.has(n)&&!i||e.kind!=="module"&&this.outer(e.parent,n)&&!e.globals.has(n)&&e.frees.add(n)}}outer(e,s){for(;e;e=e.parent){if(e.kind==="class"&&s==="__class__"||e.fn&&e.defs.has(s)&&!e.nonlocals.has(s))return!0;if(e.fn&&e.globals.has(s))return!1}return!1}};function _l(t,e,{repl:s=!1,lines:n}={}){let r=new bo(t.k==="Expression"?{body:[{k:"Expr",v:t.body}]}:t),i=new yo(r,r.top,"<module>","<module>",e,null);if(i.src=n,t.k==="Expression")return i.at(t.body),i.e(t.body),i.op(N.RET),i.done();i.repl=s;for(let l of t.body)l.k==="From"&&l.mod==="__future__"&&l.names.some(a=>a.name==="annotations")&&(i.fut=!0);i.doc(t.body),i.body(t.body),i.op(N.CONST,i.k(null)),i.op(N.RET);let o=i.done();return o.warn=[...t.warn??[],...r.warn],o}var yo=class t{constructor(e,s,n,r,i,o){if(Object.assign(this,{N:e,s,name:n,qual:r,file:i,up:o,ops:[],pos:[],consts:[],names:[],ni:new Map,ki:new Map,blk:[],cur:[1,0,1,0],src:o?.src,fut:o?.fut}),this.vars=[...s.params],s.fn)for(let l of s.defs)this.vars.includes(l)||this.vars.push(l);this.cells=[...s.cells,...s.frees],this.first=1,this.breaks=new Set}bad(e,s){throw new et(e,s.l,s.c,s.el,s.ec)}at(e){this.cur=[e.l,e.c,e.el,e.ec]}op(e,s=0){return this.ops.push(e,s),this.pos.push(this.cur),this.ops.length-2}jump(e){return this.op(e,-1)}land(...e){for(let s of e)this.ops[s+1]=this.ops.length}get here(){return this.ops.length}k(e){let s=this.ki.get(e);return s===void 0&&(s=this.consts.length,this.consts.push(e),this.ki.set(e,s)),s}n(e){let s=this.ni.get(e);return s===void 0&&(s=this.names.length,this.names.push(e),this.ni.set(e,s)),s}done(){let e=this.s;return new ts({name:this.name,qual:this.qual,file:this.file,first:this.first,ops:this.ops,pos:this.pos,consts:this.consts,names:this.names,vars:this.vars,nvars:this.vars.length,cells:this.cells,ncells:e.cells.size,argc:0,posonly:0,kwonly:0,star:!1,kw:!1,gen:e.gen,comp:e.kind==="comp"&&this.name!=="<genexpr>",kind:e.kind,cellargs:null,docs:this.docs??null,lines:this.breaks,src:this.src})}doc(e){let s=e[0];s?.k==="Expr"&&s.v.k==="Str"&&(this.docs=s.v.v,this.s.kind!=="function"&&(this.op(N.CONST,this.k(this.docs)),this.store("__doc__")))}load(e){let s=this.s;return s.fn?s.cells.has(e)||s.frees.has(e)?this.op(N.LDEREF,this.cells.indexOf(e)):s.defs.has(e)&&!s.globals.has(e)&&!s.nonlocals.has(e)?this.op(N.LFAST,this.vars.indexOf(e)):this.op(N.LGLOBAL,this.n(e)):s.kind==="class"?s.frees.has(e)&&!s.globals.has(e)?this.op(N.LCDEREF,this.cells.indexOf(e)):this.op(s.globals.has(e)?N.LGLOBAL:N.LNAME,this.n(e)):this.op(N.LNAME,this.n(e))}store(e){let s=this.s;return s.fn?s.globals.has(e)?this.op(N.SGLOBAL,this.n(e)):s.cells.has(e)||s.frees.has(e)?this.op(N.SDEREF,this.cells.indexOf(e)):s.nonlocals.get(e)==="walrus"||!this.vars.includes(e)?this.op(N.SGLOBAL,this.n(e)):this.op(N.SFAST,this.vars.indexOf(e)):s.globals.has(e)?this.op(N.SGLOBAL,this.n(e)):s.kind==="class"&&s.nonlocals.has(e)?this.op(N.SDEREF,this.cells.indexOf(e)):this.op(N.SNAME,this.n(e))}del(e){let s=this.s;return s.fn&&!s.globals.has(e)?s.cells.has(e)||s.frees.has(e)?this.op(N.DDEREF,this.cells.indexOf(e)):this.op(N.DFAST,this.vars.indexOf(e)):this.op(s.globals.has(e)?N.DGLOBAL:N.DNAME,this.n(e))}body(e){for(let s of e)this.stmt(s)}line(e){this.at(e),this.breaks.add(e.l),this.op(N.LINE,e.l)}stmt(e){if(e.k!=="Def"&&e.k!=="Class")this.line(e);else{let s=e.dl?e.decs[0]:e;this.at(e),this.breaks.add(s.l),this.op(N.LINE,s.l)}switch(e.k){case"Expr":if((e.v.k==="Str"||e.v.k==="Const"&&!this.repl)&&!this.repl)return;this.e(e.v),this.at(e.v),this.op(this.repl&&this.s.kind==="module"?N.SHOW:N.POP);return;case"Assign":this.e(e.v),e.targets.forEach((s,n)=>{n<e.targets.length-1&&this.op(N.DUP),this.t(s)});return;case"Aug":return this.aug(e);case"Ann":e.v&&(this.e(e.v),this.t(e.target)),e.target.k==="Name"&&!e.target.par&&!this.s.fn&&(this.fut?this.op(N.CONST,this.k("")):this.e(e.ann),this.op(N.SANN,this.n(e.target.id)));return;case"Pass":case"Global":case"Nonlocal":return;case"Return":{this.s.kind!=="function"&&this.bad("'return' outside function",e);let s=!e.v||e.v.k==="Const"||e.v.k==="Num"||e.v.k==="Str";s||this.e(e.v),this.unwind(0,!s),s&&(e.v?this.e(e.v):this.op(N.CONST,this.k(null))),this.at(e),this.op(N.RET);return}case"Raise":e.v&&(this.e(e.v),e.cause&&this.e(e.cause)),this.at(e),this.op(N.RAISE,e.v?e.cause?2:1:0);return;case"Del":return this.dels(e.v);case"Assert":{e.test.k==="Tuple"&&e.test.v.length&&this.N.warn.push({l:e.l,m:"assertion is always true, perhaps remove parentheses?"});let s=this.cond(e.dbg,!1),n=this.cond(e.test,!0);this.op(N.LASSERT),e.msg&&(this.e(e.msg),this.at(e),this.op(N.CALL,1)),this.at(e.test),this.op(N.RAISE,1),this.land(...n,...s);return}case"Import":for(let s of e.names)if(this.at(e),this.op(N.IMPORT,this.k([s.path,0,null])),s.as){let n=s.path.split(".").slice(1);this.op(N.IMPFROM,this.n("*"+s.path)),this.op(N.ROT2),this.op(N.POP),this.store(s.as)}else this.store(s.path.split(".")[0]);return;case"From":if(e.mod==="__future__"){for(let s of e.names)s.name==="braces"&&this.bad("not a chance",e),["annotations","division","print_function","absolute_import","unicode_literals","generators","nested_scopes","with_statement","generator_stop","barry_as_FLUFL"].includes(s.name)||this.bad(`future feature ${s.name} is not defined`,e),this.op(N.CONST,this.k(null)),this.store(s.as??s.name);return}if(this.op(N.IMPORT,this.k([e.mod,e.level,e.names.map(s=>s.name)])),e.names[0].name==="*"){this.op(N.IMPSTAR);return}for(let s of e.names)this.op(N.IMPFROM,this.n(s.name)),this.store(s.as??s.name);this.op(N.POP);return;case"If":{let s=this.cond(e.test,!1);if(this.body(e.body),e.els.length){let n=this.jump(N.JMP);this.land(...s),this.body(e.els),this.land(n)}else this.land(...s);return}case"While":{let s=this.here-2,n={t:"loop",brk:[],cont:s},i=e.test.k==="Const"&&e.test.v===!0||e.test.k==="Num"&&e.test.v?[]:this.cond(e.test,!1);this.blk.push(n),this.body(e.body),this.blk.pop(),this.op(N.JMP,s),this.land(...i),this.body(e.els),this.land(...n.brk);return}case"For":{this.e(e.it),this.op(N.GETITER);let s=this.jump(N.JMP),n=this.here;this.line(e),this.land(s),this.at(e.it);let r=this.jump(N.FORITER);this.at(e.target),this.t(e.target);let i={t:"for",brk:[],cont:n};this.blk.push(i),this.body(e.body),this.blk.pop(),this.op(N.JMP,n),this.land(r),this.body(e.els),this.land(...i.brk);return}case"Break":case"Continue":{let s=this.blk.length-1;for(;s>=0&&this.blk[s].t!=="loop"&&this.blk[s].t!=="for";)s--;s<0&&this.bad(e.k==="Break"?"'break' outside loop":"'continue' not properly in loop",e);let n=this.blk[s];this.unwind(s+1,!1),e.k==="Break"?(n.t==="for"&&this.op(N.POP),n.brk.push(this.jump(N.JMP))):this.op(N.JMP,n.cont);return}case"Try":return e.fin.length?this.tryFin(e):this.tryExc(e);case"With":return this.with(e,0);case"Match":return this.match(e);case"Def":{for(let s of e.decs)this.e(s);this.fun(e,e.args,e.name,s=>{s.doc(e.body),s.body(e.body),s.op(N.CONST,s.k(null)),s.op(N.RET)},e.ret);for(let s of[...e.decs].reverse())this.at(s),this.op(N.CALL,1);this.at(e),this.store(e.name);return}case"Class":{for(let r of e.decs)this.e(r);let s=this.N.map.get(e),n=new t(this.N,s,e.name,this.q(e.name),this.file,this);n.first=e.l,n.at(e),n.op(N.LNAME,n.n("__name__")),n.op(N.SNAME,n.n("__module__")),n.op(N.CONST,n.k(n.qual)),n.op(N.SNAME,n.n("__qualname__")),n.doc(e.body),n.body(e.body),s.cells.has("__class__")?n.op(N.CONST,n.k("cell")):n.op(N.CONST,n.k(null)),n.op(N.RET),this.closure(n.done()),this.seq(e.bases,N.BLIST,!0),this.op(N.BDICT,0);for(let r of e.kws)r.name?(this.op(N.CONST,this.k(r.name)),this.e(r.v),this.op(N.MADD,1)):(this.e(r.v),this.op(N.DMERGE));this.at(e),this.op(N.MKCLASS,this.k(e.name));for(let r of[...e.decs].reverse())this.at(r),this.op(N.CALL,1);this.at(e),this.store(e.name);return}}throw new Error("statement "+e.k)}q(e){return this.s.kind==="module"||this.s.globals.has(e)?e:this.s.kind==="class"?`${this.qual}.${e}`:`${this.qual}.<locals>.${e}`}closure(e){for(let s of e.cells.slice(e.ncells)){let n=this.cells.indexOf(s);this.op(N.CONST,this.k(n))}this.op(N.CONST,this.k(e)),this.op(N.MKFUNC,e.cells.length-e.ncells)}fun(e,s,n,r,i){let o=this.N.map.get(e),l=new t(this.N,o,n,this.q(n),this.file,this);l.first=e.dl??e.l,l.at(e),r(l);let a=l.done();a.argc=s.args.length,a.posonly=s.pos.length,a.kwonly=s.kwonly.length,a.star=!!s.star,a.kw=!!s.kw;let f=o.params.map((h,b)=>[b,l.cells.indexOf(h)]).filter(([,h])=>h>=0&&h<a.ncells);a.cellargs=f.length?f:null;for(let h of s.defs)this.e(h);this.op(N.BTUPLE,s.defs.length);let c=s.kwonly.map((h,b)=>[h,s.kwdefs[b]]).filter(h=>h[1]);for(let[h,b]of c)this.op(N.CONST,this.k(h)),this.e(b);this.op(N.BDICT,c.length);let u=this.fut?[]:Object.entries(s.ann??{});for(let[h,b]of u)this.op(N.CONST,this.k(h)),this.e(b);i&&!this.fut&&(this.op(N.CONST,this.k("return")),this.e(i)),this.op(N.BDICT,u.length+(i&&!this.fut?1:0)),this.at(e),this.closure(a)}unwind(e,s){let n=this.blk;for(let r=n.length-1;r>=e;r--){let i=n[r];this.blk=n.slice(0,r),i.t==="try"?this.op(N.POPBLK):i.t==="fin"?(this.op(N.POPBLK),this.body(i.body)):i.t==="with"?(this.op(N.POPBLK),s&&this.op(N.ROT2),this.at(i.at),this.op(N.WEXIT),this.op(N.POP)):i.t==="exc"?(i.name&&this.op(N.POPBLK),this.op(N.POPEXC),s&&this.op(N.ROT2),this.op(N.POP),i.name&&(this.op(N.CONST,this.k(null)),this.store(i.name),this.del(i.name))):i.t==="for"&&(s&&this.op(N.ROT2),this.op(N.POP))}this.blk=n}tryExc(e){let s=this.jump(N.SETUP);this.blk.push({t:"try"}),this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.body(e.els);let n=[this.jump(N.JMP)];this.land(s),this.op(N.PUSHEXC);for(let r of e.hs){let i=null;if(r.type?(this.line(r),this.e(r.type),this.at(r.type),this.op(N.EXCMATCH),i=this.jump(N.JF)):this.line(r),r.name){this.op(N.DUP),this.store(r.name);let o=this.jump(N.SETUP);this.blk.push({t:"exc",name:r.name}),this.body(r.body),this.blk.pop(),this.op(N.POPBLK),this.op(N.POPEXC),this.op(N.POP),this.op(N.CONST,this.k(null)),this.store(r.name),this.del(r.name),n.push(this.jump(N.JMP)),this.land(o),this.op(N.CONST,this.k(null)),this.store(r.name),this.del(r.name),this.op(N.RERAISE,1)}else this.blk.push({t:"exc"}),this.body(r.body),this.blk.pop(),this.op(N.POPEXC),this.op(N.POP),n.push(this.jump(N.JMP));i!==null&&this.land(i)}this.op(N.RERAISE,0),this.land(...n)}tryFin(e){let s=this.jump(N.SETUP);this.blk.push({t:"fin",body:e.fin}),e.hs.length?this.tryExc({...e,fin:[]}):this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.body(e.fin);let n=this.jump(N.JMP);this.land(s),this.op(N.PUSHEXC),this.blk.push({t:"exc"}),this.body(e.fin),this.blk.pop(),this.op(N.RERAISE,0),this.land(n)}with(e,s){let n=e.items[s];this.e(n.e),this.at(n.e),this.op(N.WENTER),this.op(N.CALL,0);let r=this.jump(N.SETUPW);n.as?this.t(n.as):this.op(N.POP),this.blk.push({t:"with",at:n.e}),s<e.items.length-1?this.with(e,s+1):this.body(e.body),this.blk.pop(),this.op(N.POPBLK),this.at(n.e),this.op(N.WEXIT),this.op(N.POP);let i=this.jump(N.JMP);this.land(r),this.op(N.PUSHEXC),this.op(N.WEXITX);let o=this.jump(N.JT);this.op(N.RERAISE,0),this.land(o),this.op(N.POPEXC),this.op(N.POP),this.op(N.POP),this.land(i)}aug(e){let s=e.target,n=vs.indexOf(e.op);if(s.k==="Name"){this.at(s),this.load(s.id),this.e(e.v),this.at(e),this.op(N.IBIN,n),this.store(s.id);return}if(s.k==="Attr"){this.e(s.v),this.op(N.DUP),this.at(s),this.op(N.LATTR,this.n(s.a)),this.e(e.v),this.at(e),this.op(N.IBIN,n),this.op(N.ROT2),this.at(s),this.op(N.SATTR,this.n(s.a));return}this.e(s.v),this.e(s.i),this.op(N.DUP2),this.at(s),this.op(N.SUB),this.e(e.v),this.at(e),this.op(N.IBIN,n),this.op(N.ROT3),this.at(s),this.op(N.SSUB)}dels(e){switch(e.k){case"Name":this.at(e),this.del(e.id);return;case"Attr":this.e(e.v),this.at(e),this.op(N.DATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.DSUB);return;default:e.v.forEach(s=>this.dels(s))}}t(e){switch(e.k){case"Name":this.at(e),this.store(e.id);return;case"Attr":this.e(e.v),this.at(e),this.op(N.SATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.SSUB);return;case"Tuple":case"List":{let s=e.v.findIndex(n=>n.k==="Star");this.at(e),s<0?this.op(N.UNPACK,e.v.length):this.op(N.UNPACKEX,s+(e.v.length-s-1)*256);for(let n of e.v)this.t(n.k==="Star"?n.v:n);return}case"Star":this.bad("starred assignment target must be in a list or tuple",e)}throw new Error("target "+e.k)}match(e){this.e(e.subj);let s=[];for(let n of e.cases){this.line(n);let r=[],i=[],o=this.pat(n.pat,r,i),l=i.find((f,c)=>i.indexOf(f)!==c);l&&this.bad(`multiple assignments to name '${l}' in pattern`,n.pat),this.op(N.DUP);for(let f of r)this.e(f);this.op(N.BTUPLE,r.length),this.at(n.pat),this.op(N.MATCH,this.k({p:o,n:i.length}));let a=[this.jump(N.JF)];for(let f of[...i].reverse())this.store(f);n.guard&&a.push(...this.cond(n.guard,!1)),this.op(N.POP),this.body(n.body),s.push(this.jump(N.JMP)),this.land(...a)}this.op(N.POP),this.land(...s)}pat(e,s,n){let r=o=>(s.push(o),s.length-1),i=o=>(n.push(o),n.length-1);switch(e.k){case"PAny":return{k:"_"};case"PVal":return{k:"=",i:r(e.e),is:e.e.k==="Const"};case"PCap":return{k:"c",i:i(e.name)};case"PStar":return{k:"*",i:e.name==="_"?-1:i(e.name)};case"PAs":return{k:"as",p:this.pat(e.p,s,n),i:i(e.name)};case"POr":{let o=n.length,l=null,a=e.v.map(f=>{let c=[],u=this.pat(f,s,c),h=b=>{b.i!==void 0&&["c","*","as"].includes(b.k)&&b.i>=0&&(b.i=o+(l??c).indexOf(c[b.i]));for(let x of[b.p,...b.v??[],...b.pos??[],...b.kws?.map(m=>m[1])??[]])x&&h(x)};return l&&[...l].sort().join()!==[...c].sort().join()&&this.bad("alternative patterns bind different names",e),h(u),l??=c,u});return n.push(...l),{k:"|",v:a}}case"PSeq":return{k:"[",v:e.v.map(o=>this.pat(o,s,n))};case"PMap":return{k:"{",keys:e.keys.map(r),v:e.v.map(o=>this.pat(o,s,n)),rest:e.rest?i(e.rest):-1};case"PCls":return{k:"C",i:r(e.cls),pos:e.pos.map(o=>this.pat(o,s,n)),kws:e.kws.map(([o,l])=>[o,this.pat(l,s,n)])}}}cond(e,s){if(e.k==="Un"&&e.op==="not")return this.cond(e.v,!s);if(e.k==="Bool"){if(e.op==="and"!==s)return e.v.flatMap(o=>this.cond(o,s));let r=e.v.slice(0,-1).flatMap(o=>this.cond(o,!s)),i=this.cond(e.v.at(-1),s);return this.land(...r),i}return this.e(e),this.at(e),[this.jump(s?N.JT:N.JF)]}seq(e,s,n){if(!e.some(i=>i.k==="Star")){e.forEach(i=>this.e(i)),n&&this.at(n),this.op(s,e.length);return}let r=s===N.BSET||s===N.BSETC;this.op(r?N.BSET:N.BLIST,0);for(let i of e)i.k==="Star"?(this.e(i.v),this.at(i),this.op(r?N.SUPDATE:N.LEXTEND)):(this.e(i),this.op(r?N.SADD:N.LAPPEND,1));n&&this.at(n),s===N.BTUPLE&&this.op(N.L2T)}e(e){switch(e.k){case"Num":this.at(e),this.op(N.CONST,this.k(e.fl!==void 0?{fl:e.fl}:e.v));return;case"Str":this.at(e),this.op(N.CONST,this.k(e.v));return;case"Bytes":this.at(e),this.op(N.CONST,this.k({by:e.v}));return;case"Const":this.at(e),this.op(N.CONST,this.k(e.v));return;case"Name":this.at(e),this.load(e.id);return;case"FStr":for(let s of e.v)this.fpart(s,e);(e.v.length!==1||typeof e.v[0]=="string")&&(this.at(e),this.op(N.BSTR,e.v.length));return;case"Bin":if(e.a.k==="Num"&&e.b.k==="Num"&&e.a.fl===void 0&&e.b.fl===void 0&&typeof e.a.v=="number"&&typeof e.b.v=="number"&&"+-*".includes(e.op)){let s=e.op==="+"?e.a.v+e.b.v:e.op==="-"?e.a.v-e.b.v:e.a.v*e.b.v;if(Number.isSafeInteger(s)&&!Object.is(s,-0)){this.at(e),this.op(N.CONST,this.k(s));return}}this.e(e.a),this.e(e.b),this.at(e),this.op(N.BIN,vs.indexOf(e.op));return;case"Un":if(e.op==="-"&&e.v.k==="Num"&&e.v.fl===void 0&&e.v.v!==0){this.at(e),this.op(N.CONST,this.k(-e.v.v));return}this.e(e.v),this.at(e),this.op(N.UN,{"-":0,"+":1,"~":2,not:3}[e.op]);return;case"Bool":{let s=[];e.v.forEach((n,r)=>{this.e(n),r<e.v.length-1&&(this.at(n),s.push(this.jump(e.op==="and"?N.JFK:N.JTK)))}),this.land(...s);return}case"Cmp":{let s=i=>({Num:i.fl!==void 0?"float":"int",Str:"str",Bytes:"bytes",Tuple:"tuple"})[i.k];if(e.ops.forEach((i,o)=>{if(!i.startsWith("is"))return;let l=[o?e.v[o-1]:e.a,e.v[o]].map(a=>a.k==="Tuple"&&a.v.some(f=>!s(f)&&f.k!=="Const")?null:s(a)).find(Boolean);l&&this.N.warn.push({l:e.l,m:`"${i}" with '${l}' literal. Did you mean "${i==="is"?"==":"!="}"?`})}),this.e(e.a),e.ops.length===1){this.e(e.v[0]),this.at(e),this.op(N.CMP,Zr.indexOf(e.ops[0]));return}let n=[];e.ops.forEach((i,o)=>{this.e(e.v[o]);let l=o===e.ops.length-1;l||(this.op(N.DUP),this.op(N.ROT3)),this.at(e),this.op(N.CMP,Zr.indexOf(i)),l||n.push(this.jump(N.JFK))});let r=this.jump(N.JMP);this.land(...n),this.op(N.ROT2),this.op(N.POP),this.land(r);return}case"IfExp":{let s=this.cond(e.test,!1);this.e(e.yes);let n=this.jump(N.JMP);this.land(...s),this.e(e.no),this.land(n);return}case"Attr":this.e(e.v),this.at(e),this.op(N.LATTR,this.n(e.a));return;case"Sub":this.e(e.v),this.e(e.i),this.at(e),this.op(N.SUB);return;case"Slice":for(let s of[e.lo,e.hi,e.st])s?this.e(s):this.op(N.CONST,this.k(null));this.op(N.SLICE);return;case"Tuple":this.seq(e.v,N.BTUPLE,e);return;case"List":this.seq(e.v,N.BLIST,e);return;case"Set":this.seq(e.v,e.v.length>2&&e.v.every(s=>["Num","Str","Const","Bytes"].includes(s.k))?N.BSETC:N.BSET,e);return;case"Dict":{if(!e.keys.includes(null)){e.keys.forEach((n,r)=>{this.e(n),this.e(e.v[r])}),this.at(e),this.op(N.BDICT,e.keys.length);return}this.op(N.BDICT,0),e.keys.forEach((n,r)=>{n?(this.e(n),this.e(e.v[r]),this.op(N.MADD,1)):(this.e(e.v[r]),this.at(e.v[r]),this.op(N.DUPDATE))});return}case"Call":return this.call(e);case"Star":this.bad("can't use starred expression here",e);break;case"Walrus":this.e(e.v),this.op(N.DUP);{let s=this.s;s.kind==="comp"&&(s.frees.has(e.id)||s.cells.has(e.id))?this.op(N.SDEREF,this.cells.indexOf(e.id)):this.store(e.id)}return;case"Yield":e.v?this.e(e.v):this.op(N.CONST,this.k(null)),this.at(e),this.op(N.YIELD);return;case"YieldFrom":this.e(e.v),this.at(e),this.op(N.GETITER,1),this.op(N.CONST,this.k(null)),this.op(N.YFROM);return;case"Lambda":return this.fun(e,e.args,"<lambda>",s=>{s.at(e.body),s.op(N.LINE,e.body.l),s.e(e.body),s.op(N.RET)});case"ListComp":case"SetComp":case"DictComp":case"GenExp":return this.comp(e)}throw new Error("expression "+e.k)}fpart(e,s){if(typeof e=="string"){this.at(s),this.op(N.CONST,this.k(e));return}e.eq&&this.op(N.CONST,this.k(e.eq)),this.e(e.v);let n={s:1,r:2,a:3}[e.conv]??0;if(e.eq&&!n&&!e.spec&&(n=2),e.spec){for(let r of e.spec)this.fpart(r,s);this.op(N.BSTR,e.spec.length)}this.at(e.v.l?{l:e.l,c:e.c,el:e.el,ec:e.ec}:s),this.op(N.FMT,n+(e.spec?4:0)),e.eq&&this.op(N.BSTR,2)}call(e){let s=e.f;{let o=s.k==="Const"?{null:"NoneType",true:"bool",false:"bool"}[String(s.v)]:{Num:"int",Str:"str",FStr:"str",Tuple:"tuple",List:"list",Dict:"dict",Set:"set",ListComp:"list",DictComp:"dict",SetComp:"set",Bytes:"bytes"}[s.k];o&&this.N.warn.push({l:e.l,m:`'${s.fl!==void 0?"float":o}' object is not callable; perhaps you missed a comma?`})}let n=!e.args.some(o=>o.k==="Star")&&!e.kws.some(o=>!o.name),r=s.k==="Attr"&&n&&!e.kws.length&&e.args.length<200,i=(r||s.k==="Attr")&&s.al!==e.l?{l:s.al,c:s.ac,el:e.el,ec:e.ec}:e;if(r){this.e(s.v),this.at(s.al!==s.l?{l:s.al,c:s.ac,el:s.el,ec:s.ec}:s),this.op(N.LMETH,this.n(s.a)),e.args.forEach(o=>this.e(o)),this.at(i),this.op(N.CALLM,e.args.length);return}if(this.e(s),n){if(e.args.forEach(o=>this.e(o)),!e.kws.length){this.at(i),this.op(N.CALL,e.args.length);return}e.kws.forEach(o=>this.e(o.v)),this.at(i),this.op(N.CONST,this.k(e.kws.map(o=>o.name))),this.op(N.CALLKW,e.args.length+e.kws.length);return}if(e.args.length===1&&e.args[0].k==="Star")this.op(N.BLIST,0),this.e(e.args[0].v),this.at(e),this.op(N.LEXTEND,1);else{this.op(N.BLIST,0);for(let o of e.args)o.k==="Star"?(this.e(o.v),this.at(e),this.op(N.LEXTEND,1)):(this.e(o),this.op(N.LAPPEND,1))}if(e.kws.length){this.op(N.BDICT,0);for(let o of e.kws)o.name?(this.op(N.BDICT,0),this.op(N.CONST,this.k(o.name)),this.e(o.v),this.op(N.MADD,1),this.at(e),this.op(N.DMERGE)):(this.e(o.v),this.at(e),this.op(N.DMERGE))}this.at(i),this.op(N.CALLEX,e.kws.length?1:0)}comp(e){let s=this.N.map.get(e),n=s.name,r=new t(this.N,s,n,this.q(n),this.file,this);r.first=e.l,r.at(e);let i=n==="<genexpr>";i&&(s.gen=!0);let o={ListComp:N.LAPPEND,SetComp:N.SADD,DictComp:N.MADD}[e.k];i||r.op({ListComp:N.BLIST,SetComp:N.BSET,DictComp:N.BDICT}[e.k],0);let l=c=>{if(c===e.gens.length){r.e(e.item),e.val&&r.e(e.val),r.at(e.item),i?(r.op(N.YIELD),r.op(N.POP)):r.op(o,e.gens.length+1);return}let u=e.gens[c];c?(r.e(u.it),r.op(N.GETITER)):r.op(N.LFAST,0);let h=r.here;r.at(u.it);let b=r.jump(N.FORITER);r.at(u.target),r.t(u.target);let x=u.ifs.flatMap(m=>r.cond(m,!1));l(c+1);for(let m of x)r.ops[m+1]=r.here;r.op(N.JMP,h),r.land(b)};l(0),i&&r.op(N.CONST,r.k(null)),r.op(N.RET);let a=r.done();a.argc=1;let f=[0].map(c=>[c,r.cells.indexOf(".0")]).filter(c=>c[1]>=0);a.cellargs=f.length?f:null,this.at(e),this.op(N.BTUPLE,0),this.op(N.BDICT,0),this.op(N.BDICT,0),this.closure(a),this.e(e.gens[0].it),this.at(e.gens[0].it),this.op(N.GETITER),this.at(e),this.op(N.CALL,1)}};var En=t=>V(t).replace(/[^\x00-\x7f]/gu,e=>{let s=e.codePointAt(0);return s<256?"\\x"+s.toString(16).padStart(2,"0"):s<65536?"\\u"+s.toString(16).padStart(4,"0"):"\\U"+s.toString(16).padStart(8,"0")}),xo=t=>/[\ud800-\udfff]/.test(t)?[...t].length:t.length,vn=(t,e,s,n)=>{let r=e-xo(t);if(r<=0)return t;let i=n||" ";return s==="<"?t+i.repeat(r):s==="^"?i.repeat(r>>1)+t+i.repeat(r-(r>>1)):i.repeat(r)+t},ei=(t,e,s=3)=>{let n=/^([0-9a-fA-F]+)(.*)$/s.exec(t);return n?n[1].replace(new RegExp(`\\B(?=([0-9a-fA-F]{${s}})+$)`,"g"),e)+n[2]:t};function _s(t,e){let s=_e(t);if(!s.native){let E=X(s,"__format__");if(E)return Me(ge.vm.callSync(E,[t,e]))}if(t!==null&&typeof t=="object"&&t.fmt)return t.fmt(e);if(e==="")return Me(t);let n=P(t),r=/^(?:([\s\S]|[\ud800-\udbff][\udc00-\udfff])?([<>=^]))?([ +-]?)(z?)(#?)(0?)(\d+)?([,_]?)(?:\.(\d+))?([a-zA-Z%]?)$/.exec(e),i=vt(n);if(typeof n!="string"&&!i&&y("TypeError",`unsupported format string passed to ${s.name}.__format__`),!r){let E=/([^\d.,_]*)$/.exec(e)[1];/\.($|[^\d])/.test(e)&&y("ValueError","Format specifier missing precision"),E.length===1&&/^[<>=^ +\-#0-9.,_]*$/.test(e.slice(0,-1))&&y("ValueError",`Unknown format code '${E}' for object of type '${s.name}'`),y("ValueError",`Invalid format specifier '${e}' for object of type '${s.name}'`)}let[,o,l,a,,f,c,u,h,b,x]=r;u=u?+u:0,c&&!l&&(l="=",o??="0"),c&&!o&&(o="0"),u>1e7&&y("ValueError","Too many decimal digits in format string");let m=()=>y("ValueError",`Unknown format code '${x}' for object of type '${s.name}'`);if(typeof n=="string"){x&&x!=="s"&&m(),a&&y("ValueError",a===" "?"Space not allowed in string format specifier":"Sign not allowed in string format specifier"),l==="="&&!(c&&!r[2])&&y("ValueError","'=' alignment not allowed in string format specifier"),l==="="&&(l="<"),h&&y("ValueError",`Cannot specify '${h}' with 's'.`);let E=n;return b!==void 0&&(E=xo(E)===E.length?E.slice(0,+b):[...E].slice(0,+b).join("")),vn(E,u,l??"<",o)}let d=!1,p,g="";if(n instanceof fe||"eEfFgG%".includes(x)&&x!==""){x&&!"eEfFgG%n".includes(x)&&m();let E=bt(n);d=E<0||Object.is(E,-0),p=Qa(E,x==="n"?"g":x,b===void 0?null:+b,!!f),(x==="E"||x==="G"||x==="F")&&(p=p.toUpperCase()),h&&(p=ei(p,h))}else{if(x===""&&typeof n=="boolean"&&!u&&!a&&!h)return Me(n);b!==void 0&&y("ValueError","Precision not allowed in integer format specifier");let E=typeof n=="boolean"?+n:n;(x==="s"||x&&!"bcdnoxX".includes(x))&&m(),d=E<0,d&&(E=-E),x==="c"?((d||E>1114111)&&y("OverflowError","%c arg not in range(0x110000)"),p=String.fromCodePoint(Number(E)),l??="<"):"box".includes(x)&&x||x==="X"?(p=Hr(E,{b:2,o:8,x:16,X:16}[x]),h===","&&y("ValueError",`Cannot specify ',' with '${x}'.`),h&&(p=ei(p,"_",4)),x==="X"&&(p=p.toUpperCase()),f&&(g="0"+x)):(p=Wr(E),h&&(p=ei(p,h)))}let w=d?"-":a==="+"?"+":a===" "?" ":"";if((l??">")==="="){if(h&&o==="0"&&u){let E=u-w.length-g.length;for(;xo(p)<E;)p=p.replace(/^([0-9a-fA-F,_]+)/,L=>{let W=L.replace(/[,_]/g,"");return ei("0"+W,h,"boxX".includes(x)&&x?4:3)});return w+g+p}return w+g+vn(p,u-w.length-g.length,">",o||" ")}return vn(w+g+p,u,l??">",o)}function wo(t,e,s=!1){let n=e instanceof D,r=e instanceof B?e.a:[e],i=0,o=n,l=()=>(i>=r.length&&y("TypeError","not enough arguments for format string"),r[i++]),a="",f=0,c=/%(?:\(([^)]*)\))?([-+ #0]*)(\*|\d+)?(?:\.(\*|\d+))?[hlL]?([\s\S])?/g,u;for(;u=c.exec(t);){a+=t.slice(f,u.index),f=c.lastIndex;let[,h,b,x,m,d]=u;if(d===void 0&&y("ValueError","incomplete format"),d==="%"){a+="%";continue}x==="*"&&(x=l()),m==="*"&&(m=l());let p;h!==void 0?(n||y("TypeError","format requires a mapping"),p=e.get(h),p===void 0&&y("KeyError",h),o=!0):p=(n&&r.length===1&&i===0,l());let g=b.includes("-"),_=b.includes("0")&&!g,w=b.includes("+")?"+":b.includes(" ")?" ":"",E;if(d==="s"||d==="r"||d==="a")E=s&&(p instanceof G||p instanceof pe)?Ke(p.b):d==="s"?Me(p):d==="r"?V(p):En(p),m!==void 0&&(E=E.slice(0,+m)),E=vn(E,+(x??0),g?"<":">");else if(d==="c")E=typeof p=="string"?p:ue(p)?String.fromCodePoint(Number(p)):y("TypeError","%c requires int or char"),E=vn(E,+(x??0),g?"<":">");else if("diuxXo".includes(d)){let S=P(p);if((!vt(S)||S instanceof fe&&"xXo".includes(d))&&y("TypeError","xXo".includes(d)?`%${d} format: an integer is required, not ${R(p)}`:`%${d} format: a real number is required, not ${R(p)}`),S instanceof fe&&(S=Ps(S.v)),E=_s(S,`${g?"<":_?"":">"}${w}${b.includes("#")?"#":""}${_&&m===void 0?"0":""}${x??""}${"xXo".includes(d)?d:"d"}`),m!==void 0){let L=_s(S,`${w}${"xXo".includes(d)?d:"d"}`),W=/^([+\- ]?)(.*)$/.exec(L);E=vn(W[1]+W[2].padStart(+m,"0"),+(x??0),g?"<":">")}}else if("eEfFgG".includes(d)){let S=P(p);vt(S)||y("TypeError",`must be real number, not ${R(p)}`),E=_s(S,`${g?"<":_?"":">"}${w}${b.includes("#")?"#":""}${_?"0":""}${x??""}.${m??6}${d}`)}else y("ValueError",`unsupported format character '${d}' (0x${d.charCodeAt(0).toString(16)}) at index ${c.lastIndex-1}`);a+=E}return i<r.length&&!o&&y("TypeError","not all arguments converted during string formatting"),a+t.slice(f)}function ko(t,e,s,n){let r=0,i=!1,o=(a,f)=>{let c="";for(let u=0;u<a.length;){let h=a[u];if(h==="{"){if(a[u+1]==="{"){c+="{",u+=2;continue}let b=1,x=u+1;for(;x<a.length&&b;x++)a[x]==="{"?b++:a[x]==="}"&&b--;b&&y("ValueError",u+1>=a.length?"Single '{' encountered in format string":"expected '}' before end of string"),c+=l(a.slice(u+1,x-1),f),u=x}else if(h==="}"){if(a[u+1]==="}"){c+="}",u+=2;continue}y("ValueError","Single '}' encountered in format string")}else{let b=u;for(;b<a.length&&a[b]!=="{"&&a[b]!=="}";)b++;c+=a.slice(u,b),u=b}}return c},l=(a,f)=>{f>1&&y("ValueError","Max string recursion exceeded");let c=/^((?:\[[^\]]*\]|[^!:[])*)(?:!([^:]*))?(?::([\s\S]*))?$/.exec(a);c||y("ValueError","expected '}' before end of string");let u=/^([^.[]*)((?:\.[^.[]+|\[[^\]]+\])*)$/.exec(c[1]);u||y("ValueError","Only '.' or '[' may follow ']' in format field specifier");let h;u[1]===""?(i&&y("ValueError","cannot switch from manual field specification to automatic field numbering"),h=s[r++],h===void 0&&y("IndexError",`Replacement index ${r-1} out of range for positional args tuple`)):/^\d+$/.test(u[1])?(r&&y("ValueError","cannot switch from automatic field numbering to manual field specification"),i=!0,h=s[+u[1]],h===void 0&&y("IndexError",`Replacement index ${+u[1]} out of range for positional args tuple`)):(h=n?.get(u[1]),h===void 0&&y("KeyError",u[1]));for(let b of u[2].match(/\.[^.[]+|\[[^\]]+\]/g)??[])h=b[0]==="."?t.getattr(h,b.slice(1)):t.getitem(h,/^\[\d+\]$/.test(b)?+b.slice(1,-1):b.slice(1,-1));return c[2]!==void 0&&(c[2]==="r"?h=V(h):c[2]==="s"?h=Me(h):c[2]==="a"?h=En(h):y("ValueError",c[2]?`Unknown conversion specifier '${c[2]}'`:"end of string while looking for conversion specifier")),_s(h,c[3]?o(c[3],f+1):"")};return o(e,0)}var Nn=/[\ud800-\udfff]/,zs=t=>Nn.test(t)?[...t]:t,Tn=t=>Nn.test(t)?[...t].length:t.length,ee=(t,e)=>{if(typeof t=="number")return t;if(typeof t=="boolean")return+t;let s=P(t);if(typeof s=="number")return s;if(typeof s=="bigint")return s>0n?9007199254740991:-9007199254740991;let n=X(_e(t),"__index__");if(n)return ee(ge.vm.callSync(n,[t]));y("TypeError",e??`'${R(t)}' object cannot be interpreted as an integer`)};function Us(t,e){let s=t.step===null?1:ee(t.step,"slice indices must be integers or None or have an __index__ method");s===0&&y("ValueError","slice step cannot be zero");let n=(r,i,o,l)=>{if(r===null)return i;let a=ee(r,"slice indices must be integers or None or have an __index__ method");return a<0&&(a+=e),a<o?o:a>l?l:a};return s>0?[n(t.start,0,0,e),n(t.stop,e,0,e),s]:[n(t.start,e-1,-1,e-1),n(t.stop,-1,-1,e-1),s]}function fr(t,e){let[s,n,r]=Us(e,t.length);if(r===1)return t.slice(s,Math.max(s,n));let i=[];if(r>0)for(let o=s;o<n;o+=r)i.push(t[o]);else for(let o=s;o>n;o+=r)i.push(t[o]);return typeof t=="string"?i.join(""):t instanceof Uint8Array?Uint8Array.from(i):i}var si=(t,e)=>{e=Math.max(0,e),t.length*e>6e7&&y("MemoryError","");let s=[];for(let n=0;n<e;n++)for(let r=0;r<t.length;r++)s.push(t[r]);return s},ml=(t,e)=>{let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},ni={"|":(t,e)=>{let s=new le(t.fz);for(let n of t.m.values())s.add(n);for(let n of e.m.values())s.add(n);return s},"&":(t,e)=>{let s=new le(t.fz),[n,r]=t.size<=e.size?[t,e]:[e,t];for(let[i,o]of n.m)r.m.has(i)&&s.m.set(i,o);return s},"-":(t,e)=>{let s=new le(t.fz);for(let[n,r]of t.m)e.m.has(n)||s.m.set(n,r);return s},"^":(t,e)=>{let s=new le(t.fz);for(let[n,r]of t.m)e.m.has(n)||s.m.set(n,r);for(let[n,r]of e.m)t.m.has(n)||s.m.set(n,r);return s}},Sn=(t,e,s)=>ni[t](e,s);function Bs(t,e,s){let n=vs[t];if(typeof e=="boolean"&&typeof s=="boolean"&&"&|^".includes(n))return n==="&"?e&&s:n==="|"?e||s:e!==s;if(ue(e)&&ue(s))switch(typeof e=="boolean"&&(e=+e),typeof s=="boolean"&&(s=+s),t){case 0:return Fs(e,s);case 1:return qs(e,s);case 2:return bn(e,s);case 3:return Wa(e,s);case 4:return yn(e,s);case 5:return tr(e,s);case 6:return Gr(e,s);case 7:return Ka(e,s);case 8:return Ha(e,s);case 9:return Xa(e,s);case 10:return Ja(e,s);case 11:return Ya(e,s);default:return}if(vt(e)&&vt(s)){let r=bt(e),i=bt(s);switch(t){case 0:return Z(r+i);case 1:return Z(r-i);case 2:return Z(r*i);case 3:return i===0&&y("ZeroDivisionError",(ue(s)||ue(e),"float division by zero")),Z(r/i);case 4:return Z(Vr(r,i));case 5:return Z(sr(r,i));case 6:return Z(Za(r,i));default:return}}if(typeof e=="string"){if(t===0){if(typeof s=="string")return e.length+s.length>53687e4&&y("MemoryError",""),e+s;y("TypeError",`can only concatenate str (not "${R(s)}") to str`)}if(t===5)return wo(e,s);if(t===2&&ue(s)){let r=Math.max(0,ee(s));return e.length*r>53687e4&&y("MemoryError",""),e.repeat(r)}t===2&&y("TypeError",`can't multiply sequence by non-int of type '${R(s)}'`);return}if(typeof s=="string"&&ue(e)&&t===2)return Bs(2,s,e);if(e===null||typeof e!="object"){if(t===2&&s!==null&&typeof s=="object"&&ue(e)&&(s instanceof ce||s instanceof B||s instanceof G||s instanceof pe))return Bs(2,s,e);if(e!==null||!(s instanceof H||s instanceof kt)||t!==10)return}if(e instanceof ce){if(t===0){if(s instanceof ce)return ne(e.a.concat(s.a));y("TypeError",`can only concatenate list (not "${R(s)}") to list`)}if(t===2){if(ue(s))return ne(si(e.a,ee(s)));y("TypeError",`can't multiply sequence by non-int of type '${R(s)}'`)}return}if(e instanceof B){if(t===0){if(s instanceof B)return new B(e.a.concat(s.a));y("TypeError",`can only concatenate tuple (not "${R(s)}") to tuple`)}if(t===2){if(ue(s))return new B(si(e.a,ee(s)));y("TypeError",`can't multiply sequence by non-int of type '${R(s)}'`)}return}if(e instanceof G||e instanceof pe){let r=e.constructor;if(t===0){if(s instanceof G||s instanceof pe)return new r(ml(e.b,s.b));y("TypeError",`can't concat ${R(s)} to ${R(e)}`)}return t===2&&ue(s)?new r(Uint8Array.from(si(e.b,ee(s)))):t===5?new r(new TextEncoder().encode(wo(String.fromCharCode(...e.b),s,!0))):void 0}if(t>=9&&t<=11||t===1){let r=n;if(e instanceof le&&s instanceof le)return ni[r](e,s);if(e instanceof st&&e.k!=="values"&&(s instanceof le||s instanceof st)||e instanceof le&&s instanceof st){let i=o=>o instanceof le?o:le.from(ks(o));return ni[r](i(e),i(s))}if(t===10&&e instanceof D&&s instanceof D){let i=e.copy();for(let[o,l]of s.items())i.set(o,l);return i}if(t===10&&(e instanceof H||e instanceof kt||e===null)){let i=o=>o instanceof kt&&o.o?.rep?.()==="Union"?o.a:[o];return new kt({rep:()=>"Union",cls:k.type},[...i(e),...i(s)])}}}var vo=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor","matmul"];function*ss(t,e,s,n,r){let i=_e(s),o=_e(n);if(r){let a=X(i,`__i${vo[e]}__`);if(a){let f=yield*t.callG(a,[s,n]);if(f!==yt)return f}else{let f=Ec(e,s,n);if(f!==void 0)return f;if(s instanceof ce&&e===0)return s.a.push(...yield*t.toArr(n)),s}}if(!i.native||!o.native){let a=X(i,`__${vo[e]}__`),f=X(o,`__r${vo[e]}__`),c=f&&i!==o&&Oe(o,i);if(c){let u=yield*t.callG(f,[n,s]);if(u!==yt)return u}if(a){let u=yield*t.callG(a,[s,n]);if(u!==yt)return u}if(f&&!c&&i!==o){let u=yield*t.callG(f,[n,s]);if(u!==yt)return u}}let l=!i.native&&i.alloc===k.object.alloc&&s.v===void 0||!o.native&&n.v===void 0&&n instanceof he?void 0:Bs(e,P(s),P(n));if(l!==void 0)return l;y("TypeError",`unsupported operand type(s) for ${vs[e]==="**"?"** or pow()":vs[e]}${r&&vs[e]!=="**"?"=":""}: '${R(s)}' and '${R(n)}'`)}function Ec(t,e,s){if(e instanceof ce){if(t===0){if(s instanceof ce||s instanceof B){let n=s.a,r=n.length;for(let i=0;i<r;i++)e.a.push(n[i]);return e}return}if(t===2&&ue(s))return e.a=si(e.a,ee(s)),e}else{if(e instanceof le&&!e.fz&&s instanceof le&&(t===1||t>=9&&t<=11))return e.m=new Map(ni[vs[t]](e,s).m),e.o=null,e;if(e instanceof D&&t===10&&s instanceof D){for(let[n,r]of s.items())e.set(n,r);return e}else if(e instanceof pe&&t===0&&(s instanceof G||s instanceof pe))return e.b=ml(e.b,s.b),e}}var Be=Symbol("tail");function Es(t,e,s){if(typeof e=="string"){if(typeof s=="number"){let n=zs(e),r=n[s<0?s+n.length:s];return r===void 0&&y("IndexError","string index out of range"),r}if(s instanceof xt){let n=zs(e),r=fr(n,s);return typeof r=="string"?r:r.join("")}if(typeof s=="boolean")return Es(t,e,+s);if(ue(P(s)))return Es(t,e,Number(P(s)));y("TypeError",`string indices must be integers, not '${R(s)}'`)}if(e!==null&&typeof e=="object"){if(!e.cls.native){let n=X(e.cls,"__getitem__");if(n)return t.tail=[n,[e,s]],Be}if(e instanceof ce||e instanceof B){let n=e.a;if(typeof s=="number"){let r=n[s<0?s+n.length:s];return r===void 0&&y("IndexError",`${e instanceof ce?"list":"tuple"} index out of range`),r}if(s instanceof xt)return e instanceof ce?ne(fr(n,s)):new B(fr(n,s));if(ue(P(s))||X(_e(s),"__index__"))return Es(t,e,ee(s));y("TypeError",`${e instanceof ce?"list":"tuple"} indices must be integers or slices, not ${R(s)}`)}if(e instanceof D){let n=e.get(s);if(n!==void 0)return n;let r=X(e.cls,"__missing__");if(r)return t.tail=[r,[e,s]],Be;y("KeyError",s)}if(e instanceof G||e instanceof pe){if(s instanceof xt)return new e.constructor(fr(e.b,s));let n=ee(s,`byte indices must be integers or slices, not ${R(s)}`),r=e.b[n<0?n+e.b.length:n];return r===void 0&&y("IndexError",e instanceof G?"index out of range":"bytearray index out of range"),r}if(e instanceof ft){if(s instanceof xt){let[r,i,o]=Us(s,e.n);return new ft(e.start+r*e.step,e.start+i*e.step,e.step*o)}let n=ee(s,`range indices must be integers or slices, not ${R(s)}`);return n<0&&(n+=e.n),(n<0||n>=e.n)&&y("IndexError","range object index out of range"),e.at(n)}if(e.getitem)return e.getitem(s);if(e instanceof H){let n=e.cls!==k.type&&X(e.cls,"__getitem__");if(n)return t.tail=[n,[e,s]],Be;let r=ze(e,"__class_getitem__");if(r)return t.tail=[r.f??r,[e,s]],Be;if([k.list,k.dict,k.tuple,k.set,k.frozenset,k.type].includes(e)||e.generic)return new kt(e,s instanceof B?s.a:[s]);y("TypeError",`type '${e.name}' is not subscriptable`)}if(e.v!==void 0&&e instanceof he)return Es(t,e.v,s)}y("TypeError",`'${R(e)}' object is not subscriptable`)}function Ys(t,e,s,n){if(e!==null&&typeof e=="object"){if(!e.cls.native){let r=X(e.cls,"__setitem__");if(r)return t.tail=[r,[e,s,n]],Be}if(e instanceof ce){if(s instanceof xt){let i=ge.vm.arr(n,"can only assign an iterable"),[o,l,a]=Us(s,e.a.length);if(a===1)e.a=[...e.a.slice(0,o),...i,...e.a.slice(Math.max(o,l))];else{let f=[];for(let c=o;a>0?c<l:c>l;c+=a)f.push(c);f.length!==i.length&&y("ValueError",`attempt to assign sequence of size ${i.length} to extended slice of size ${f.length}`),f.forEach((c,u)=>{e.a[c]=i[u]})}return null}let r=ee(s,`list indices must be integers or slices, not ${R(s)}`);return r<0&&(r+=e.a.length),(r<0||r>=e.a.length)&&y("IndexError","list assignment index out of range"),e.a[r]=n,null}if(e instanceof D)return e.set(s,n),null;if(e instanceof pe){if(s instanceof xt){let o=n instanceof G||n instanceof pe?[...n.b]:ge.vm.arr(n),[l,a]=Us(s,e.b.length);return e.b=Uint8Array.from([...e.b.slice(0,l),...o,...e.b.slice(Math.max(l,a))]),null}let r=ee(s);r<0&&(r+=e.b.length),(r<0||r>=e.b.length)&&y("IndexError","bytearray index out of range");let i=ee(n);return(i<0||i>255)&&y("ValueError","byte must be in range(0, 256)"),e.b[r]=i,null}if(e.setitem)return e.setitem(s,n),null}y("TypeError",`'${R(e)}' object does not support item assignment`)}function $n(t,e,s){if(e!==null&&typeof e=="object"){let n=X(e.cls,"__delitem__");if(n)return t.tail=[n,[e,s]],Be;if(e instanceof D)return e.del(s)||y("KeyError",s),null;if(e instanceof ce){if(s instanceof xt){let[i,o,l]=Us(s,e.a.length),a=new Set;for(let f=i;l>0?f<o:f>o;f+=l)a.add(f);return e.a=e.a.filter((f,c)=>!a.has(c)),null}let r=ee(s,`list indices must be integers or slices, not ${R(s)}`);return r<0&&(r+=e.a.length),(r<0||r>=e.a.length)&&y("IndexError","list assignment index out of range"),e.a.splice(r,1),null}if(e instanceof pe){let r=[...e.b];if(s instanceof xt){let[i,o]=Us(s,r.length);r.splice(i,Math.max(0,o-i))}else r.splice(ee(s)<0?ee(s)+r.length:ee(s),1);return e.b=Uint8Array.from(r),null}if(e.delitem)return e.delitem(s),null}y("TypeError",`'${R(e)}' object doesn't support item deletion`)}function Ns(t,e,s){if(typeof e=="string"){let n=P(s);return typeof n!="string"&&y("TypeError",`'in <string>' requires string as left operand, not ${R(s)}`),e.includes(n)}if((e===null||typeof e!="object")&&y("TypeError",`argument of type '${R(e)}' is not iterable`),!e.cls.native){let n=X(e.cls,"__contains__");if(n)return J(t.callSync(n,[e,s]))}if(e instanceof ce||e instanceof B){if(typeof s=="string"){for(let n of e.a)if(n===s||typeof n=="object"&&n!==null&&Fe(n,s))return!0;return!1}for(let n of e.a)if(n===s||Fe(n,s))return!0;return!1}if(e instanceof D||e instanceof le)return e.has(s);if(e instanceof st)return mo(e,s);if(e instanceof G||e instanceof pe){if(ue(s)){let n=ee(s);return(n<0||n>255)&&y("ValueError","byte must be in range(0, 256)"),e.b.includes(n)}return s instanceof G||s instanceof pe||y("TypeError",`a bytes-like object is required, not '${R(s)}'`),String.fromCharCode(...e.b).includes(String.fromCharCode(...s.b))}if(e instanceof ft){if(s instanceof fe&&Number.isInteger(s.v)&&(s=s.v),!ue(s))return!1;let n=Number(s);if(e.n===0)return!1;let r=(n-e.start)/e.step;return Number.isInteger(r)&&r>=0&&r<e.n}if(e.contains)return e.contains(s);if(e.v!==void 0&&e instanceof he)return Ns(t,e.v,s)}function cr(t,e){if(t===3)return!J(e);let s=typeof e=="boolean"?+e:P(e);if(t===0){if(typeof s=="number")return s===0?0:-s;if(typeof s=="bigint")return De(-s);if(s instanceof fe)return Z(-s.v)}else if(t===1){if(vt(s))return s}else if(ue(s))return typeof s=="number"&&Math.abs(s)<2147483648?~s:De(~ye(s))}function Gs(t){if(typeof t=="string")return Tn(t);if(!(t===null||typeof t!="object")){if(!t.cls.native){let e=X(t.cls,"__len__");if(e){let s=ge.vm.callSync(e,[t]);return ue(s)||y("TypeError",`'${R(s)}' object cannot be interpreted as an integer`),s<0&&y("ValueError","__len__() should return >= 0"),s}}if(t instanceof ce||t instanceof B)return t.a.length;if(t instanceof D||t instanceof le)return t.size;if(t instanceof G||t instanceof pe)return t.b.length;if(t instanceof ft)return t.n;if(t instanceof st)return t.dict.size;if(t.len)return t.len();if(t.v!==void 0&&t instanceof he)return Gs(t.v)}}var ti=(t,e,s)=>{let n=t.m.values(),r=t.size,i=!1;return new Te(()=>{if(i)return F;t.size!==r&&(i=!0,y("RuntimeError",t instanceof le?"Set changed size during iteration":"dictionary changed size during iteration"));let o=n.next();return o.done?(i=!0,F):e(o.value)},s)};function jn(t,e){if(typeof e=="string"){let s=zs(e),n=0;return new Te(()=>n<s.length?s[n++]:F,"str_ascii_iterator")}if((e===null||typeof e!="object")&&y("TypeError",`'${R(e)}' object is not iterable`),e instanceof Te||e instanceof Ot)return e;if(!e.cls.native){let s=X(e.cls,"__iter__");if(s){let n=t.callSync(s,[e]);return n instanceof Te||n instanceof Ot||n&&typeof n=="object"&&(ze(n.cls,"__next__")||n.nx)||y("TypeError",`iter() returned non-iterator of type '${R(n)}'`),n}if(s===null&&y("TypeError",`'${R(e)}' object is not iterable`),e instanceof he&&X(e.cls,"__getitem__")){let n=0,r=ze(e.cls,"__getitem__");return new Te(()=>{try{return t.callSync(r,[e,n++])}catch(i){if(i instanceof U&&(Oe(i.exc.cls,k.IndexError)||Oe(i.exc.cls,k.StopIteration)))return F;throw i}},"iterator")}}if(e instanceof ce){let s=0;return new Te(()=>s<e.a.length?e.a[s++]:(s=1/0,F),"list_iterator")}if(e instanceof B){let s=e.a,n=0;return new Te(()=>n<s.length?s[n++]:F,"tuple_iterator")}if(e instanceof ft){let{start:s,step:n,n:r}=e,i=0;return new Te(()=>i<r?s+n*i++:F,"range_iterator")}if(e instanceof D)return ti(e,s=>s[0],"dict_keyiterator");if(e instanceof le){let s=e.order(),n=e.size,r=0;return new Te(()=>(e.size!==n&&r<s.length&&y("RuntimeError","Set changed size during iteration"),r<s.length?s[r++]:F),"set_iterator")}if(e instanceof st)return e.k==="keys"?ti(e.dict,s=>s[0],"dict_keyiterator"):e.k==="values"?ti(e.dict,s=>s[1],"dict_valueiterator"):ti(e.dict,s=>new B([s[0],s[1]]),"dict_itemiterator");if(e instanceof G||e instanceof pe){let s=0;return new Te(()=>s<e.b.length?e.b[s++]:F,"bytes_iterator")}if(e.iter)return e.iter();if(e.nx)return e;if(e instanceof H&&e.cls!==k.type){let s=X(e.cls,"__iter__");if(s)return t.callSync(s,[e])}if(e.v!==void 0&&e instanceof he)return jn(t,e.v);y("TypeError",`'${e instanceof H?"type":R(e)}' object is not iterable`)}function Bt(t){if(t!==null){if(typeof t=="string")return typeof zs(t)=="string"?t.split(""):zs(t);if(typeof t=="object"&&!(!t.cls?.native&&t.cls&&X(t.cls,"__iter__"))){if(t instanceof ce||t instanceof B)return t.a;if(t instanceof D)return t.keys();if(t instanceof le)return t.order();if(t instanceof st)return ks(t);if(t instanceof G||t instanceof pe)return Array.from(t.b);if(t instanceof ft&&t.n<1e6){let e=new Array(t.n);for(let s=0;s<t.n;s++)e[s]=t.start+t.step*s;return e}}}}var ur=class{constructor(e,s,n){this.f=e,this.a=s,this.kw=n}},Zs=class{constructor(e,s,n){this.gen=e,this.val=s,this.exc=n}},He=class{constructor(e){Object.assign(this,e)}},Vs=Symbol("tick"),Qs=class{constructor(e,s){this.code=e,this.pc=0,this.sp=0,this.S=[],this.L=null,this.C=null,this.G=s,this.N=null,this.B=null,this.H=null,this.back=null,this.mode=0,this.jt=0,this.retv=void 0,this.g=void 0,this.inp=void 0,this.exc=null,this.gen=null,this.base=!1,this.depth=0,this.fn=null,this.line=0,this.req=void 0}},ie=(t,e,s,n,r)=>new $e(t,n,{min:e,max:s??e,...r}),Nc=new Set(["int","print","open","round","pow","compile"]);function at(t,e,s,n={}){let r=[],i=!1,o=0,l=-1,a=-1;for(let b of e.split(/\s+/).filter(Boolean)){if(b==="/"){o=r.length;continue}if(b==="*"){i=!0;continue}if(b.startsWith("**")){a=r.length,r.push({n:b.slice(2)});continue}if(b[0]==="*"){l=r.length,r.push({n:b.slice(1)}),i=!0;continue}let[x,m]=b.split("=");r.push({n:x,kwo:i,d:m===void 0?void 0:m in n?n[m]:{None:null,True:!0,False:!1}[m]??(m==="None"?null:/^-?\d+$/.test(m)?+m:m==="''"?"":m==="' '"?" ":m),opt:m!==void 0})}let f=r.map((b,x)=>x).filter(b=>!r[b].kwo&&b!==l&&b!==a),c=(b,x)=>{let m=new Array(r.length).fill(void 0);b.length>f.length&&l<0&&y("TypeError",f.length?`${t}() takes ${r.some(d=>d.opt)?"at most":"exactly"} ${f.length} argument${f.length>1?"s":""} (${b.length} given)`:`${t}() takes no positional arguments`);for(let d=0;d<f.length&&d<b.length;d++)m[f[d]]=b[d];if(l>=0&&(m[l]=b.slice(f.length)),a>=0&&(m[a]=new D),x)for(let[d,p]of x.items()){let g=r.findIndex((_,w)=>_.n===d&&w>=o&&w!==l&&w!==a);if(g<0){a<0&&y("TypeError",Nc.has(t)?`'${d}' is an invalid keyword argument for ${t}()`:`${t}() got an unexpected keyword argument '${d}'`),m[a].set(d,p);continue}m[g]!==void 0&&y("TypeError",`argument for ${t}() given by name ('${d}') and position (${f.indexOf(g)+1})`),m[g]=p}for(let d=0;d<r.length;d++)m[d]===void 0&&(r[d].opt?m[d]=r[d].d:d!==l&&d!==a&&y("TypeError",`${t}() missing required argument '${r[d].n}' (pos ${d+1})`));return m},u=s.constructor.name==="GeneratorFunction";return new $e(t,u?function*(b,x,m){return yield*s(c(b,x),m)}:(b,x,m)=>s(c(b,x),m),{kw:!0})}var Eo=t=>`${t} argument${t===1?"":"s"}`,gl=t=>t.map(e=>`'${e}'`).reduce((e,s,n,r)=>n===0?s:n===r.length-1?r.length>2?`${e}, and ${s}`:`${e} and ${s}`:`${e}, ${s}`,""),ri=class{constructor(e){this.host=e,this.th=null,this.threads=[],this.tail=null,this.nf=null,this.n=1e3,this.deadline=1/0,this.dbg=null,this.nest=0,this.maxdepth=1e3,this.seed=1,this.builtins=null,this.modules=new D,this.path=new ce([]),this.steps=0,this.warned=new Set}attr(e,s){if(e instanceof H)return this.cattr(e,s);if(e instanceof hs){let l=_e(e.o)===e.o?.cls&&e.o instanceof H&&Oe(e.o,e.c)?e.o.mro:_e(e.o).mro;for(let a=l.indexOf(e.c)+1;a<l.length;a++){let f=l[a].d.m.get(s);if(f)return this.bind(f[1],e.o,_e(e.o))}return}let n=_e(e),r=ze(n,s);if(r!=null&&r instanceof At)return r.g===null&&y("AttributeError",`property '${s}' of '${n.name}' object has no getter`),this.tail=[r.g,[e]],Be;let i=e!==null&&typeof e=="object";if(i&&r instanceof he&&X(r.cls,"__set__")&&X(r.cls,"__get__"))return this.tail=[ze(r.cls,"__get__"),[r,e,n]],Be;if(i&&e.d instanceof D){let l=e.d.m.get(s);if(l!==void 0)return l[1]}if(r!==void 0)return this.bind(r,e,n);if(e instanceof Ae&&e.f instanceof Se&&e.f.d instanceof D){let l=e.f.d.m.get(s);if(l!==void 0)return l[1]}let o=this.special(e,s,n);if(o!==void 0)return o;if(!n.native){let l=X(n,"__getattr__");if(l)return this.tail=[l,[e,s]],Be}}bind(e,s,n){if(e instanceof Se)return new Ae(s,e);if(e instanceof $e)return e.stat||!e.owner?e:new Ae(s,e);if(e instanceof Ut)return e.f;if(e instanceof ps)return new Ae(n,e.f);if(e instanceof At&&e.g)return this.tail=[e.g,[s]],Be;if(e instanceof he){let r=X(e.cls,"__get__");if(r)return this.tail=[r,[e,s,n]],Be}return e}special(e,s,n){if(s==="__class__")return n;for(let r of n.mro)if(r.gs&&Object.hasOwn(r.gs,s))return r.gs[s](e);if(s==="__dict__")return e instanceof Ue?e.d:e!==null&&typeof e=="object"&&(!n.native||e.d)?e.d??=new D:void 0;if(s==="__doc__")return ze(n,"__doc__")??null;if(s==="__module__"&&!(e instanceof Se))return n.mod}cattr(e,s){let n=e.cls!==k.type?ze(e.cls,s):void 0;if(n instanceof At)return this.tail=[n.g,[e]],Be;let r=ze(e,s);if(r!==void 0)return r instanceof Ut?r.f:r instanceof ps?new Ae(e,r.f):r instanceof $e&&r.cm?new Ae(e,r):r instanceof he&&X(r.cls,"__get__")?(this.tail=[ze(r.cls,"__get__"),[r,null,e]],Be):r;switch(s){case"__name__":return e.name;case"__qualname__":return e.qual;case"__module__":return e.mod;case"__mro__":return new B([...e.mro]);case"__bases__":return new B([...e.bases]);case"__base__":return e.bases[0]??null;case"__dict__":return e.d;case"__doc__":return null;case"__class__":return e.cls;case"__annotations__":{let l=e.d.get(s);if(!l){if(e.native)return;l=new D,e.d.set(s,l)}return l}case"mro":return ie("mro",0,0,()=>new ce([...e.mro]));case"__subclasses__":return ie("__subclasses__",0,0,()=>new ce([...e.subs??[]]));case"__abstractmethods__":return e.abs?le.from(e.abs,!0):void 0}if(n!==void 0)return this.bind(n,e,e.cls);let i=ze(k.type,s);if(i!==void 0)return this.bind(i,e,e.cls);let o=e.cls!==k.type&&X(e.cls,"__getattr__");if(o)return this.tail=[o,[e,s]],Be}noattr(e,s){let n=e instanceof Ue?`module '${e.name}' has no attribute '${s}'`:e instanceof H?`type object '${e.name}' has no attribute '${s}'`:`'${e instanceof hs?"super":R(e)}' object has no attribute '${s}'`,r=xe("AttributeError",e instanceof Ue&&e.loading&&e.d.get("__file__")?`partially initialized module '${e.name}' has no attribute '${s}' (most likely due to a circular import)`:n);throw r.an=s,r.ao=e,new U(r)}getattr(e,s,n){let r=this.attr(e,s);if(r===Be){let[i,o]=this.tail;if(n===void 0)return this.callSync(i,o);try{return this.callSync(i,o)}catch(l){if(l instanceof U&&Oe(l.exc.cls,k.AttributeError))return n;throw l}}if(r===void 0){if(n!==void 0)return n;this.noattr(e,s)}return r}setattr(e,s,n){if(e instanceof H){e.native&&y("TypeError",`cannot set '${s}' attribute of immutable type '${e.name}'`);let i=e.cls!==k.type&&X(e.cls,"__setattr__");return i?(this.tail=[i,[e,s,n]],Be):(s==="__name__"?e.name=n:s==="__qualname__"?e.qual=n:s==="__module__"&&(e.mod=n),e.d.set(s,n),ge.ver++,null)}let r=_e(e);if(!r.native){let i=X(r,"__setattr__");if(i)return this.tail=[i,[e,s,n]],Be}return this.setraw(e,s,n,r)}setraw(e,s,n,r=_e(e)){let i=ze(r,s);if(i instanceof At)return i.s===null&&y("AttributeError",`property '${s}' of '${r.name}' object has no setter`),this.tail=[i.s,[e,n]],Be;if(i instanceof he&&X(i.cls,"__set__"))return this.tail=[ze(i.cls,"__set__"),[i,e,n]],Be;if(s==="__class__"&&e instanceof he)return e.cls=n,null;for(let o of r.mro)if(o.ss&&Object.hasOwn(o.ss,s))return o.ss[s](e,n),null;return(e===null||typeof e!="object"||(r.native||r.kit)&&!(e instanceof Ue||e instanceof Se||e instanceof nt||e.free))&&(i!==void 0&&!(i instanceof he)&&y("AttributeError",`'${r.name}' object attribute '${s}' is read-only`),this.noattr(e,s)),r.slots&&!r.slots.has(s)&&this.noattr(e,s),(e.d??=new D).set(s,n),null}delattr(e,s){if(e instanceof H)return e.d.del(s)||this.noattr(e,s),ge.ver++,null;let n=_e(e),r=X(n,"__delattr__");if(r)return this.tail=[r,[e,s]],Be;let i=ze(n,s);return i instanceof At?(i.del||y("AttributeError",`property '${s}' of '${n.name}' object has no deleter`),this.tail=[i.del,[e]],Be):((e===null||typeof e!="object"||!e.d||!e.d.del(s))&&this.noattr(e,s),null)}getitem(e,s){let n=Es(this,e,s);return n===Be?this.callSync(...this.tail):n}setitem(e,s,n){let r=Ys(this,e,s,n);return r===Be?this.callSync(...this.tail):r}enter(e,s,n){if(e instanceof Se){let i=this.frame(e,s,n);if(e.code.gen){let o=new Ot(i,e.name,e.qual);return i.gen=o,o}this.nf=i;return}if(e instanceof $e)return this.native(e,s,n);if(e instanceof Ae)return s.unshift(e.self),this.enter(e.f,s,n);if(e instanceof H)return this.construct(e,s,n);if(e instanceof kt)return this.enter(e.o,s,n);if(e instanceof Ut)return this.enter(e.f,s,n);let r=e!==null&&typeof e=="object"?X(e.cls,"__call__"):void 0;if(r)return this.enter(r,[e,...s],n);if(e?.call)return this.native(e.call,s,n);y("TypeError",`'${R(e)}' object is not callable`)}native(e,s,n){let r=s.length;if(n!=null&&n.size&&!e.kw&&y("TypeError",`${e.owner&&!e.stat?e.owner.name+".":""}${e.name}() takes no keyword arguments`),r<e.min||r>e.max){let o=e.owner&&!e.stat?1:0,l=r-o,a=e.min-o,f=e.max-o,c=o?`${e.owner.name}.${e.name}`:e.name;o&&r===0&&y("TypeError",`unbound method ${c}() needs an argument`),f===0&&y("TypeError",`${c}() takes no arguments (${l} given)`),a===f&&y("TypeError",f===1?`${c}() takes exactly one argument (${l} given)`:`${e.name} expected ${Eo(f)}, got ${l}`),y("TypeError",l<a?`${e.name} expected at least ${Eo(a)}, got ${l}`:`${e.name} expected at most ${Eo(f)}, got ${l}`)}let i=e.f(s,n,this);return e.gen?this.start(i):i===void 0?null:i}start(e){let s=e.next();if(s.done)return s.value===void 0?null:s.value;let n=new Qs(null,null);n.g=e,n.req=s.value,this.nf=n}*callG(e,s,n){return e instanceof $e&&!e.gen?this.native(e,s,n):yield new ur(e,s,n)}callSync(e,s,n){let r=this.th,i=this.enter(e,s,n);if(i!==void 0)return i;let o=this.nf,l=r.f;o.back=l,o.base=!0,o.mode=0,o.depth=(l?.depth??0)+1,o.depth>this.maxdepth&&y("RecursionError","maximum recursion depth exceeded"),r.f=o;let a=this.deadline;this.nest||(this.syncEnd=performance.now()+4e3),this.nest++;try{return this.run(r,!0)}finally{this.nest--,r.f=l,this.deadline=a}}frame(e,s,n){let r=e.code,i=new Qs(r,e.g);i.fn=e;let o=i.L=new Array(r.nvars),l=s.length,a=r.argc;if(l===a&&!n&&r.kwonly===0&&!r.star&&!r.kw)for(let f=0;f<l;f++)o[f]=s[f];else this.bindArgs(e,r,o,s,n);if(r.cells.length){let f=i.C=new Array(r.cells.length);for(let c=0;c<r.ncells;c++)f[c]=new Xs(void 0);for(let c=r.ncells;c<f.length;c++)f[c]=e.cells[c-r.ncells];if(r.cellargs)for(let[c,u]of r.cellargs)f[u].v=o[c]}return i}bindArgs(e,s,n,r,i){let o=r.length,l=s.argc,a=e.qual,f=s.vars,c=l+s.kwonly+(s.star?1:0);for(let x=0;x<Math.min(o,l);x++)n[x]=r[x];s.star&&(n[l+s.kwonly]=new B(r.slice(l)));let u=null;s.kw&&(n[c]=u=new D);let h=e.defs.length;if(i)for(let[x,m]of i.items()){let d=f.indexOf(x);if(d<0||d>=l+s.kwonly||d<s.posonly){if(u){u.set(x,m);continue}d>=0&&d<s.posonly&&y("TypeError",`${a}() got some positional-only arguments passed as keyword arguments: '${x}'`),y("TypeError",`${a}() got an unexpected keyword argument '${x}'`)}n[d]!==void 0&&y("TypeError",`${a}() got multiple values for argument '${x}'`),n[d]=m}if(o>l&&!s.star){let x=s.kwonly?f.slice(l,l+s.kwonly).filter((m,d)=>n[l+d]!==void 0).length:0;y("TypeError",`${a}() takes ${h?`from ${l-h} to ${l}`:l} positional argument${l===1&&!h?"":"s"} but ${x?`${o} positional argument${o===1?"":"s"} (and ${x} keyword-only argument${x===1?"":"s"}) were`:`${o} ${o===1?"was":"were"}`} given`)}let b=[];for(let x=0;x<l;x++)if(n[x]===void 0){let m=x-(l-h);m>=0?n[x]=e.defs[m]:b.push(f[x])}b.length&&y("TypeError",`${a}() missing ${b.length} required positional argument${b.length>1?"s":""}: ${gl(b)}`);for(let x=l;x<l+s.kwonly;x++)if(n[x]===void 0){let m=e.kwd?.get(f[x]);m!==void 0?n[x]=m:b.push(f[x])}b.length&&y("TypeError",`${a}() missing ${b.length} required keyword-only argument${b.length>1?"s":""}: ${gl(b)}`)}construct(e,s,n){if(e.cls!==k.type){let r=X(e.cls,"__call__");if(r)return this.enter(r,[e,...s],n)}return this.build(e,s,n)}build(e,s,n){if(e===k.type){if(s.length===1&&!n?.size)return _e(s[0]);if(s.length===3)return this.start(k.type.make3(this,s,n));y("TypeError","type() takes 1 or 3 arguments")}if((e.native||e.kit)&&e.make)return this.native(e.make,s,n);e.abs?.length&&y("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${e.abs.length>1?"s":""} ${e.abs.map(a=>`'${a}'`).join(", ")}`);let r=X(e,"__new__");if(r)return this.start(this.buildG(e,s,n,r));let i=ze(e,"__init__"),o;if(e.alloc)o=e.alloc(e,s);else{let a=e.mro.find(f=>f.make||f.alloc);return(!a||e.native)&&y("TypeError",`cannot create '${e.name}' instances`),this.start(this.primG(e,a,s,n,i))}if(i===void 0||i===k.object.d.get("__init__")){if(s.length||n?.size){if(e.mro.some(a=>a===k.BaseException))return n?.size&&y("TypeError",`${e.name}() takes no keyword arguments`),o;y("TypeError",`${e.name}() takes no arguments`)}return o}if(i instanceof Se){let a=this.frame(i,[o,...s],n);a.retv=o,this.nf=a;return}let l=this.enter(i,[o,...s],n);return l===void 0&&(this.nf.retv=o),l===void 0?void 0:o}*buildG(e,s,n,r){let i=yield*this.callG(r instanceof Ut?r.f:r,[e,...s],n);if(Ds(i,e)){let o=ze(_e(i),"__init__");o!==void 0&&o!==k.object.d.get("__init__")&&(yield*this.callG(o,[i,...s],n))}return i}*primG(e,s,n,r,i){let o=i instanceof Se,l=yield*this.callG(s.make,o&&s.kit?[]:n,o?null:r),a=this.wrapPrim(e,l);return o&&(yield*this.callG(i,[a,...n],r)),a}wrapPrim(e,s){if(s instanceof B){let r=new B(s.a);return r.cls=e,r.d=null,r}if(s instanceof le){let r=new le(s.fz);return r.m=s.m,r.cls=e,r}if(s instanceof he)return s.cls=e,s;let n=new he(e);return n.v=s,n}iter(e){return jn(this,e)}*next(e){if(e instanceof Te)return e.gen?yield*e.nx():e.nx();if(e instanceof Ot)return yield new Zs(e,null,null);if(e?.nx)return e.nx();let s=e!==null&&typeof e=="object"?ze(e.cls,"__next__"):void 0;s||y("TypeError",`'${R(e)}' object is not an iterator`);try{return yield*this.callG(s,[e])}catch(n){if(n instanceof U&&Oe(n.exc.cls,k.StopIteration))return this.stopv=n.exc.args[0]??null,F;throw n}}*toArr(e){let s=Bt(e);if(s)return s;let n=this.iter(e),r=[],i,o=0;if(n instanceof Te&&!n.gen){for(;(i=n.nx())!==F;)r.push(i),(++o&16383)===0&&(yield Vs,o>3e7&&y("MemoryError",""));return r}for(;(i=yield*this.next(n))!==F;)r.push(i),++o>3e7&&y("MemoryError","");return r}arr(e,s){let n=Bt(e);if(n)return n;let r;try{r=this.iter(e)}catch(i){throw s&&i instanceof U&&Oe(i.exc.cls,k.TypeError)&&y("TypeError",s),i}if(r instanceof Te&&!r.gen){let i=[],o;for(;(o=r.nx())!==F;)i.push(o),i.length>3e7&&y("MemoryError","");return i}return this.callSync(Sc,[r]).a}deliver(e,s,n,r){if(e.g!==void 0){e.inp=n;return}s===0?e.S[e.sp++]=n:s===2&&(n===F?(e.sp--,e.pc=r):e.S[e.sp++]=n)}resume(e,s,n){let r=e.f;if(e.st==="run"&&y("ValueError","generator already executing"),e.st==="done"){if(n)throw n;return F}if(e.st==="new"){if(n)throw e.st="done",n;s!==null&&y("TypeError","can't send non-None value to a just-started generator")}else n||(r.S[r.sp++]=s);n&&(r.exc=n),e.st="run",this.nf=r}handled(e){for(;e;e=e.back)if(e.H!==null&&e.H.length)return e.H[e.H.length-1];return null}run(e,s){let n=e.f,r=0,i=0;for(ge.vm=this,this.th=e;;)try{if(e.pend!==null&&!s){let o=e.pend;if(e.pend=null,n.g!==void 0&&n.req instanceof He&&(n.req=void 0),n.g!==void 0)n.exc=o;else throw r=n.pc,i=n.sp,o}for(;;){if(n.g!==void 0){let m=n.req;if(n.req=void 0,m===void 0){let p;if(n.exc!==null){let g=n.exc;n.exc=null,p=n.g.throw(g)}else{let g=n.inp;n.inp=void 0,p=n.g.next(g)}if(p.done){let g=p.value===void 0?null:p.value;n.retv!==void 0&&(g=n.retv);let _=n.back,w=n.mode,E=n.jt;if(n.base)return e.f=_,s?g:(e.done=!0,e.val=g,1);n=e.f=_,this.deliver(_,w,g,E);continue}m=p.value}if(m instanceof ur||m instanceof Zs){let p;try{p=m instanceof ur?this.enter(m.f,m.a,m.kw):this.resume(m.gen,m.val,m.exc)}catch(g){n.exc=this.toErr(g);continue}if(p!==void 0){n.inp=p;continue}}else if(m instanceof As)this.nf=m.f;else if(m===Vs){if(n.inp=void 0,performance.now()>this.deadline)if(s)this.late();else return 0;continue}else{if(m instanceof He)return s&&y("RuntimeError","this call cannot wait here in the simulation"),n.req=void 0,e.wait=m,0;throw new Error("bad request from a built-in function")}let d=this.nf;d.back=n,d.base=!1,d.mode=0,d.depth=n.depth+1,d.depth>this.maxdepth&&y("RecursionError","maximum recursion depth exceeded"),n=e.f=d;continue}let o=n.code,l=o.ops,a=n.S,f=n.L,c=o.consts,u=o.names;r=n.pc,i=n.sp;let h,b=0,x=0;if(n.exc!==null){let m=n.exc;throw n.exc=null,m}e:for(;;){let m=l[r+1],d;switch(l[(r+=2)-2]){case 1:a[i++]=c[m];continue;case 2:d=f[m],d===void 0&&this.unbound(o.vars[m]),a[i++]=d;continue;case 3:f[m]=a[--i];continue;case 4:f[m]===void 0&&this.unbound(o.vars[m]),f[m]=void 0;continue;case 5:{let p=u[m],g=n.G.m.get(p)??this.builtins.m.get(p);g===void 0&&this.noname(p,n),a[i++]=g[1];continue}case 6:n.G.set(u[m],a[--i]);continue;case 7:n.G.del(u[m])||this.noname(u[m],n);continue;case 8:{let p=u[m],g=(n.N!==null?n.N.m.get(p):void 0)??n.G.m.get(p)??this.builtins.m.get(p);g===void 0&&this.noname(p,n),a[i++]=g[1];continue}case 9:(n.N??n.G).set(u[m],a[--i]);continue;case 10:(n.N??n.G).del(u[m])||this.noname(u[m],n);continue;case 11:if(d=n.C[m].v,d===void 0){m<o.ncells&&this.unbound(o.cells[m]);let p=xe("NameError",`cannot access free variable '${o.cells[m]}' where it is not associated with a value in enclosing scope`);throw new U(p)}a[i++]=d;continue;case 12:n.C[m].v=a[--i];continue;case 13:n.C[m].v=void 0;continue;case 14:{let p=n.N?.m.get(o.cells[m]);d=p?p[1]:n.C[m].v,d===void 0&&this.noname(o.cells[m],n),a[i++]=d;continue}case 15:i--;continue;case 16:a[i]=a[i-1],i++;continue;case 17:d=a[i-1],a[i-1]=a[i-2],a[i-2]=d;continue;case 18:d=a[i-1],a[i-1]=a[i-2],a[i-2]=a[i-3],a[i-3]=d;continue;case 19:{let p=a[--i];if(d=this.attr(p,u[m]),d===void 0&&this.noattr(p,u[m]),d===Be&&(d=this.enter(this.tail[0],this.tail[1],null),d===void 0))break;a[i++]=d;continue}case 20:{let p=a[--i],g=a[--i];if(this.setattr(p,u[m],g)===Be&&(d=this.enter(this.tail[0],this.tail[1],null),d===void 0)){b=1;break}continue}case 21:if(this.delattr(a[--i],u[m])===Be&&(d=this.enter(this.tail[0],this.tail[1],null),d===void 0)){b=1;break}continue;case 22:{let p=a[i-1],g=u[m],_=_e(p);if(!(p instanceof H)&&!(p instanceof hs)){let w=ze(_,g);if((w instanceof Se||w instanceof $e&&w.owner&&!w.stat)&&!(p!==null&&typeof p=="object"&&p.d instanceof D&&p.d.m.has(g))){a[i-1]=w,a[i++]=p;continue}}d=this.attr(p,g),d===void 0&&this.noattr(p,g),d===Be&&(d=this.callSync(this.tail[0],this.tail[1])),a[i-1]=d,a[i++]=void 0;continue}case 23:{let p=i-m,g,_=a[p-1];if(_===void 0){g=new Array(m);for(let w=0;w<m;w++)g[w]=a[p+w]}else{g=new Array(m+1),g[0]=_;for(let w=0;w<m;w++)g[w+1]=a[p+w]}if(i=p-2,d=this.enter(a[i],g,null),d===void 0)break;a[i++]=d;continue}case 24:{let p=new Array(m);i-=m;for(let g=0;g<m;g++)p[g]=a[i+g];if(d=this.enter(a[--i],p,null),d===void 0)break;a[i++]=d;continue}case 25:{let p=a[--i],g=new D,_=p.length;i-=m;let w=a.slice(i,i+m-_);for(let E=0;E<_;E++)g.set(p[E],a[i+m-_+E]);if(d=this.enter(a[--i],w,g),d===void 0)break;a[i++]=d;continue}case 26:{let p=m?a[--i]:null,g=a[--i].a;if(d=this.enter(a[--i],g,p),d===void 0)break;a[i++]=d;continue}case 27:{let p=a[--i],g=a[i-1];if(typeof p=="number"&&g instanceof ce&&p>=0&&p<g.a.length){a[i-1]=g.a[p];continue}if(i--,d=Es(this,g,p),d===Be&&(d=this.enter(this.tail[0],this.tail[1],null),d===void 0))break;a[i++]=d;continue}case 28:{let p=a[--i],g=a[--i],_=a[--i];if(Ys(this,g,p,_)===Be&&(d=this.enter(this.tail[0],this.tail[1],null),d===void 0)){b=1;break}continue}case 29:{let p=a[--i],g=a[--i];if($n(this,g,p)===Be&&(d=this.enter(this.tail[0],this.tail[1],null),d===void 0)){b=1;break}continue}case 30:{let p=a[--i],g=a[--i];a[i-1]=new xt(a[i-1],g,p);continue}case 31:case 32:{let p=a[--i],g=a[--i];if(typeof g=="number"&&typeof p=="number"){if(m===0){a[i++]=Fs(g,p);continue}if(m===1){a[i++]=qs(g,p);continue}if(m===2){a[i++]=bn(g,p);continue}}else if(m===0&&typeof g=="string"&&typeof p=="string"&&g.length+p.length<5e8){a[i++]=g+p;continue}else if(g instanceof fe&&p instanceof fe&&m<3){a[i++]=new fe(m===0?g.v+p.v:m===1?g.v-p.v:g.v*p.v);continue}if(d=this.start(ss(this,m,g,p,l[r-2]===32)),d===void 0)break;a[i++]=d;continue}case 33:{let p=a[--i];if(d=cr(m,p),d===void 0){let g=X(_e(p),["__neg__","__pos__","__invert__"][m]);if(g||y("TypeError",`bad operand type for unary ${"-+~"[m]}: '${R(p)}'`),d=this.enter(g,[p],null),d===void 0)break}a[i++]=d;continue}case 34:{let p=a[--i],g=a[--i];if(typeof g=="number"&&typeof p=="number")switch(m){case 0:a[i++]=g===p;continue;case 1:a[i++]=g!==p;continue;case 2:a[i++]=g<p;continue;case 3:a[i++]=g<=p;continue;case 4:a[i++]=g>p;continue;case 5:a[i++]=g>=p;continue}switch(m){case 0:d=Fe(g,p);break;case 1:{let _=g!==null&&typeof g=="object"?X(g.cls,"__ne__"):void 0;d=_?this.callSync(_,[g,p]):!Fe(g,p);break}case 6:case 7:{let _=Ns(this,p,g);if(_===void 0){if(d=this.start(this.inG(p,g,m===7)),d===void 0)break}else d=m===6===_;break}case 8:d=g===p||bl(g,p);break;case 9:d=!(g===p||bl(g,p));break;default:d=Ct(Zr[m],g,p)}if(d===void 0)break;a[i++]=d;continue}case 35:if(m<r&&--this.n<0&&(this.n=1e3,performance.now()>this.deadline))if(s)this.late();else return n.pc=m,n.sp=i,0;r=m;continue;case 36:d=a[--i],(d===!1||d!==!0&&!J(d))&&(r=m);continue;case 37:d=a[--i],(d===!0||d!==!1&&J(d))&&(r=m);continue;case 38:d=a[i-1],d===!1||d!==!0&&!J(d)?r=m:i--;continue;case 39:d=a[i-1],d===!0||d!==!1&&J(d)?r=m:i--;continue;case 40:a[i-1]=jn(this,a[i-1]);continue;case 41:{let p=a[i-1];if(p instanceof Te&&!p.gen){d=p.nx(),d===F?(i--,r=m):a[i++]=d;continue}if(b=2,x=m,p instanceof Ot?d=this.resume(p,null,null):d=this.start(this.next(p)),d===void 0)break;b=0,d===F?(i--,r=m):a[i++]=d;continue}case 42:i-=m,a[i]=new B(a.slice(i,i+m)),i++;continue;case 43:i-=m,a[i]=new ce(a.slice(i,i+m)),i++;continue;case 44:{i-=m;let p=new le;for(let g=0;g<m;g++)p.add(a[i+g]);a[i++]=p;continue}case 83:{i-=m;let p=new le;p.lit=!0;for(let g=0;g<m;g++)p.add(a[i+g]);a[i++]=p;continue}case 45:{i-=m*2;let p=new D;for(let g=0;g<m;g++)p.set(a[i+g*2],a[i+g*2+1]);a[i++]=p;continue}case 46:d=a[--i],a[i-m].a.push(d);continue;case 47:d=a[--i],a[i-m].add(d);continue;case 48:{d=a[--i];let p=a[--i];a[i-m].set(p,d);continue}case 49:{let p=a[--i],g=Bt(p);if(g){let _=a[i-1].a;for(let w=0;w<g.length;w++)_.push(g[w]);continue}if(d=this.start(this.extG(a[i-1],p,m)),d===void 0){b=1;break}continue}case 50:{let p=a[--i];for(let g of this.arr(p))a[i-1].add(g);continue}case 51:{let p=a[--i];p instanceof D||y("TypeError",`'${R(p)}' object is not a mapping`);for(let[g,_]of p.items())a[i-1].set(g,_);continue}case 52:{let p=a[--i];p instanceof D||y("TypeError",`argument after ** must be a mapping, not ${R(p)}`);for(let[g,_]of p.items())typeof g!="string"&&y("TypeError","keywords must be strings"),a[i-1].has(g)&&y("TypeError",`got multiple values for keyword argument '${g}'`),a[i-1].set(g,_);continue}case 53:a[i-1]=new B(a[i-1].a);continue;case 54:{let p=a[--i],g=p instanceof ce||p instanceof B?p.a:this.unpack(p,m);g.length!==m&&y("ValueError",g.length>m?`too many values to unpack (expected ${m})`:`not enough values to unpack (expected ${m}, got ${g.length})`);for(let _=m-1;_>=0;_--)a[i++]=g[_];continue}case 55:{let p=a[--i],g=this.unpack(p,-1),_=m&255,w=m>>8;g.length<_+w&&y("ValueError",`not enough values to unpack (expected at least ${_+w}, got ${g.length})`);for(let E=0;E<w;E++)a[i++]=g[g.length-1-E];a[i++]=new ce(g.slice(_,g.length-w));for(let E=_-1;E>=0;E--)a[i++]=g[E];continue}case 56:{let p=m&4?a[--i]:"",g=a[--i],_=m&3;_===1?g=Me(g):_===2?g=V(g):_===3&&(g=En(g)),a[i++]=typeof g=="string"&&p===""?g:_s(g,p);continue}case 57:{i-=m;let p="";for(let g=0;g<m;g++)p+=a[i+g];a[i++]=p;continue}case 58:{let p=a[--i],g=new Array(m);for(let L=m-1;L>=0;L--)g[L]=n.C[a[--i]];if(p.kind==="class"){a[i++]=new Se(p,n.G,[],null,null,g);continue}let _=a[--i],w=a[--i],E=a[--i],S=new Se(p,n.G,E.a,w.size?w:null,_,g);a[i++]=S;continue}case 59:{let p=a[--i],g=a[--i],_=a[--i];if(d=this.start(this.classG(_,c[m],g.a,p,n)),d===void 0)break;a[i++]=d;continue}case 60:{if(d=a[--i],this.dbg!==null&&!s&&this.dbg.ret&&!n.told&&this.dbg.ret(n,d,e))return n.told=!0,a[i++]=d,n.pc=r-2,n.sp=i,0;let p=n.gen;p!==null&&(p.st="done",p.ret=d,d=F),n.retv!==void 0&&(d!==null&&y("TypeError",`__init__() should return None, not '${R(d)}'`),d=n.retv);let g=n.back;if(n.base)return e.f=g,s?d:(e.done=!0,e.val=d,1);let _=n.mode,w=n.jt;n.back=null,n=e.f=g,_===3?(g.S[g.sp-1]=p.ret,g.pc+=2):this.deliver(g,_,d,w);break e}case 61:{for(d=a[--i],n.pc=r,n.sp=i;;){n.gen.st="susp";let p=n.back,g=n.mode,_=n.jt;if(n.back=null,n=e.f=p,g!==3){this.deliver(p,g,d,_);break}}break e}case 62:{let p=a[--i],g=a[i-1];if(g instanceof Ot){if(r-=2,d=this.resume(g,p,null),d===F){a[i-1]=g.ret,r+=2;continue}b=3;break}if(d=g instanceof Te&&!g.gen?g.nx():this.callSync(yl,[g]),d===F){a[i-1]=this.stopv??null;continue}for(r-=2,a[i++]=d,n.pc=r,n.sp=i-1;;){n.gen.st="susp";let _=n.back,w=n.mode,E=n.jt;if(n.back=null,n=e.f=_,w!==3){this.deliver(_,w,d,E);break}}break e}case 63:(n.B??=[]).push({t:m,sp:i,h:n.H===null?0:n.H.length});continue;case 82:(n.B??=[]).push({t:m,sp:i-1,h:n.H===null?0:n.H.length});continue;case 64:n.B.pop();continue;case 65:(n.H??=[]).push(a[i-1]);continue;case 66:n.H.pop();continue;case 67:{let p=a[--i],g=a[i-1];d=!1;for(let _ of p instanceof B?p.a:[p])if((!(_ instanceof H)||!Oe(_,k.BaseException))&&y("TypeError","catching classes that do not inherit from BaseException is not allowed"),Oe(g.cls,_)){d=!0;break}a[i++]=d;continue}case 68:{let p=new U(a[--i]);throw p.seen=!0,p.re=!0,p}case 69:{let p=m===2?a[--i]:void 0;if(m===0){let _=this.handled(n);_||y("RuntimeError","No active exception to reraise");let w=new U(_);throw w.seen=!0,w.re=!0,w}let g=a[--i];if(g instanceof H&&Oe(g,k.BaseException)&&(g=this.callSync(g,[])),g instanceof nt||y("TypeError","exceptions must derive from BaseException"),p!==void 0){let _=p;_ instanceof H&&Oe(_,k.BaseException)&&(_=this.callSync(_,[])),_!==null&&!(_ instanceof nt)&&y("TypeError","exception causes must derive from BaseException"),g.cause=_,g.sup=!0}throw new U(g)}case 70:{let p=a[--i],g=_e(p),_=ze(g,"__enter__"),w=ze(g,"__exit__");(!_||!w)&&y("TypeError",`'${g.name}' object does not support the context manager protocol${_?" (missed __exit__ method)":""}`),a[i++]=new Ae(p,w),a[i++]=new Ae(p,_);continue}case 71:if(d=this.enter(a[--i],[null,null,null],null),d===void 0)break;a[i++]=d;continue;case 72:{let p=a[i-1];if(d=this.enter(a[i-2],[p.cls,p,new Qt(p.tb??[])],null),d===void 0)break;a[i++]=d;continue}case 73:{let[p,g,_]=c[m];if(d=this.start(this.importG(p,g,_,n.G)),d===void 0)break;a[i++]=d;continue}case 74:{let p=a[i-1],g=u[m];if(g[0]==="*"){d=this.modules.get(g.slice(1)),a[i++]=d;continue}d=this.attr(p,g),d===Be&&(d=this.callSync(...this.tail)),d===void 0&&(d=this.modules.get(`${p.name}.${g}`),d===void 0&&this.noimport(p,g)),a[i++]=d;continue}case 75:{let p=a[--i],g=p.d.get("__all__");for(let[_,w]of p.d.items())(g?Fe(!0,Ns(this,g,_)):_[0]!=="_")&&(n.N??n.G).set(_,w);continue}case 76:if(n.line=m,this.dbg!==null&&!s&&this.dbg(n,m,e))return n.pc=r,n.sp=i,0;if(--this.n<0&&(this.n=1e3,performance.now()>this.deadline))if(s)this.late();else return n.pc=r,n.sp=i,0;continue;case 77:{let p=a[--i].a,g=a[--i],_=c[m],w=new Array(_.n);if(d=this.match(_.p,g,p,w),d)for(let E=0;E<_.n;E++)a[i++]=w[E];a[i++]=d;continue}case 78:{d=a[--i];let p=n.N??n.G,g=p.get("__annotations__");g||p.set("__annotations__",g=new D),g.set(u[m],d);continue}case 79:d=a[--i],d!==null&&(this.builtins.set("_",d),this.show(V(d)+`
`));continue;case 80:a[i]=a[i-2],a[i+1]=a[i-1],i+=2;continue;case 81:a[i++]=k.AssertionError;continue;default:throw new Error("operation "+l[r-2])}h=this.nf,n.pc=r,n.sp=i,h.back=n,h.base=!1,h.mode=b,h.jt=x,h.depth=n.depth+1,h.depth>this.maxdepth&&(h.gen&&(h.gen.st="done"),y("RecursionError","maximum recursion depth exceeded")),n=e.f=h;break}}}catch(o){let l=this.toErr(o);if(!l.seen){l.seen=!0;let a=this.handled(n);if(a&&a!==l.exc){let f=a,c=!1;for(let u=0;f&&u<50;f=f.ctx,u++)f.ctx===l.exc&&(f.ctx=null,c=!0);l.exc.ctx=a}}for(;;){if(n.g!==void 0){if(l.into===n){n.exc=l,l.into=null;break}}else{if(l.re)l.re=!1;else{let c=Tc(n,r);n.code.comp?l.cpos??=c:(l.cpos&&(c=l.cpos,l.cpos=null),(l.exc.tb??=[]).unshift({code:n.code,pos:c,G:n.G,f:n,L:n.L}),l.exc.tb.length>3e3&&(l.exc.tb.length=3e3))}if(n.B!==null&&n.B.length){let c=n.B.pop();n.H!==null&&(n.H.length=c.h),n.sp=c.sp,n.S[n.sp++]=l.exc,n.pc=c.t,n.exc=null;break}if(n.gen!==null&&(n.gen.st="done",Oe(l.exc.cls,k.StopIteration))){let c=xe("RuntimeError","generator raised StopIteration");c.cause=c.ctx=l.exc,c.sup=!0,c.tb=[l.exc.tb[0]],l=new U(c),l.seen=!0}}let a=n.back;if(n.base){if(e.f=a,s)throw l;return e.done=!0,e.err=l,1}n.back=null;let f=n.mode===3;n=e.f=a,n.g!==void 0?l.into=n:(r=n.pc+(f?2:0),i=n.sp)}}}late(){performance.now()>this.syncEnd&&y("RuntimeError","this took too long, so the simulation stopped it")}toErr(e){if(e instanceof U)return e;if(e instanceof RangeError)return new U(/call stack/.test(e.message)?xe("RecursionError","maximum recursion depth exceeded"):xe("MemoryError"));if(this.host.strict)throw e;return console.error(e),new U(xe("SystemError",`the simulation has a problem here: ${e.message}`))}unbound(e){let s=xe("UnboundLocalError",`cannot access local variable '${e}' where it is not associated with a value`);throw new U(s)}noname(e,s){let n=xe("NameError",`name '${e}' is not defined`);throw n.nn=e,n.nf=s,new U(n)}noimport(e,s){let n=e.d.get("__file__"),r=xe("ImportError",e.loading&&n?`cannot import name '${s}' from partially initialized module '${e.name}' (most likely due to a circular import) (${n})`:`cannot import name '${s}' from '${e.name}' (${n??"unknown location"})`);throw r.im=e,r.in=s,r.d=new D,new U(r)}unpack(e,s){let n=Bt(e);if(n)return n;if(s<0)return this.arr(e,`cannot unpack non-iterable ${R(e)} object`);let r;try{r=this.iter(e)}catch(o){throw o instanceof U&&Oe(o.exc.cls,k.TypeError)&&y("TypeError",`cannot unpack non-iterable ${R(e)} object`),o}let i=[];for(let o=0;o<=s;o++){let l=r instanceof Te&&!r.gen?r.nx():this.callSync(yl,[r]);if(l===F)break;i.push(l)}return i}*inG(e,s,n){let r=this.iter(e),i;for(;(i=yield*this.next(r))!==F;)if(Fe(i,s))return!n;return n}*extG(e,s,n){let r;try{r=yield*this.toArr(s)}catch(i){throw n&&i instanceof U&&Oe(i.exc.cls,k.TypeError)&&/not iterable/.test(i.exc.args[0])&&y("TypeError",`Value after * must be an iterable, not ${R(s)}`),i}for(let i of r)e.a.push(i);return null}match(e,s,n,r){switch(e.k){case"_":return!0;case"=":return e.is?s===n[e.i]:Fe(s,n[e.i]);case"c":return r[e.i]=s,!0;case"as":return this.match(e.p,s,n,r)?(r[e.i]=s,!0):!1;case"|":return e.v.some(i=>this.match(i,s,n,r));case"[":{if(!(s instanceof ce||s instanceof B||s instanceof ft))return!1;let i=s instanceof ft?Bt(s):s.a,o=e.v.findIndex(a=>a.k==="*");if(o<0)return i.length===e.v.length&&e.v.every((a,f)=>this.match(a,i[f],n,r));let l=e.v.length-o-1;if(i.length<o+l)return!1;for(let a=0;a<o;a++)if(!this.match(e.v[a],i[a],n,r))return!1;for(let a=0;a<l;a++)if(!this.match(e.v[o+1+a],i[i.length-l+a],n,r))return!1;return e.v[o].i>=0&&(r[e.v[o].i]=new ce(i.slice(o,i.length-l))),!0}case"{":{if(!(s instanceof D))return!1;for(let i=0;i<e.keys.length;i++){let o=s.get(n[e.keys[i]]);if(o===void 0||!this.match(e.v[i],o,n,r))return!1}if(e.rest>=0){let i=s.copy();for(let o of e.keys)i.del(n[o]);r[e.rest]=i}return!0}case"C":{let i=n[e.i];if(i instanceof H||y("TypeError","called match pattern must be a class"),!Ds(s,i))return!1;let o=e.pos;if(o.length&&[k.int,k.str,k.float,k.bool,k.bytes,k.list,k.dict,k.tuple,k.set,k.frozenset,k.bytearray].includes(i)){if(o.length>1&&y("TypeError",`${i.name}() accepts 1 positional sub-pattern (${o.length} given)`),!this.match(o[0],s,n,r))return!1;o=[]}let l=o.length?ze(i,"__match_args__")?.a??[]:[];o.length>l.length&&y("TypeError",`${i.name}() accepts ${l.length} positional sub-pattern${l.length===1?"":"s"} (${o.length} given)`);for(let[a,f]of[...o.map((c,u)=>[l[u],c]),...e.kws]){let c=this.getattr(s,a,F);if(c===F||!this.match(f,c,n,r))return!1}return!0}}}*classG(e,s,n,r,i){n=[...n];for(let x=0;x<n.length;x++)n[x]instanceof kt&&(n[x]=n[x].o),n[x]?.asBase&&(n[x]=n[x].asBase);n=n.filter(x=>x!==k.Generic||n.length===1),n.length||n.push(k.object);let o=r.get("metaclass");r.del("metaclass");for(let x of n){if(!(x instanceof H)){let m=_e(x);y("TypeError",m===k.module?"module() takes at most 2 arguments (3 given)":m===k.int?"int() takes at most 2 arguments (3 given)":`${m.name}() argument 2 must be str, not tuple`)}x.final&&y("TypeError",`type '${x.name}' is not an acceptable base type`),(!o||x.cls!==o&&Oe(x.cls,o))&&(o=x.cls)}let l=new D,a=this.frame(e,[],null);a.N=l;let f=e.code.cells.indexOf("__class__");yield new As(a);let c=[s,new B(n),l],u,h=X(o,"__new__");h?u=yield*this.callG(h instanceof Ut?h.f:h,[o,...c],r):u=this.mkclass(o,s,n,l);let b=X(o,"__init__");return b&&(yield*this.callG(b,[u,...c],r)),f>=0&&e.code.ncells>f&&(a.C[f].v=u),u instanceof H&&(yield*this.finish(u,r,!!h)),u}*finish(e,s){for(let[n,r]of e.d.items())if(r instanceof he){let i=X(r.cls,"__set_name__");i&&(yield*this.callG(i,[r,e,n]))}for(let n of e.mro.slice(1))if(n.d.has("__init_subclass__")&&!n.native){let r=n.d.get("__init_subclass__");yield*this.callG(r.f??r,[e],s);return}s?.size&&y("TypeError",`${e.name}.__init_subclass__() takes no keyword arguments`)}mkclass(e,s,n,r){let i=new H(s,n,{meta:e});for(let[f,c]of r.items())i.d.set(f,c);i.qual=r.get("__qualname__")??s,i.d.del("__qualname__"),i.mod=r.get("__module__")??"builtins";let o=n.filter(f=>f!==k.object&&f.native&&![k.Generic].includes(f));{let f=i.mro.find(c=>(c.native||c.kit)&&c!==k.object&&c!==k.Generic&&(c.make||c.alloc));i.alloc=f?f.alloc:k.object.alloc,!i.alloc&&!f?.make&&(i.alloc=k.object.alloc)}o.length>1&&o.some(f=>f.alloc!==o[0].alloc||!f.alloc&&f.mro.find(c=>c.make)!==o[0].mro.find(c=>c.make))&&y("TypeError","multiple bases have instance lay-out conflict");for(let f of["__new__"]){let c=i.d.get(f);c instanceof Se&&i.d.set(f,new Ut(c))}for(let f of["__init_subclass__","__class_getitem__"]){let c=i.d.get(f);c instanceof Se&&i.d.set(f,new ps(c))}i.d.has("__eq__")&&!i.d.has("__hash__")&&i.d.set("__hash__",null);let l=i.d.get("__slots__");l!==void 0&&n.every(f=>f.native||f.slots)&&(i.slots=new Set([...typeof l=="string"?[l]:this.arr(l),...n.flatMap(f=>[...f.slots??[]])]),i.slots.has("__dict__")&&(i.slots=null));let a=[];for(let f of i.mro)for(let[c,u]of f.d.items())ze(i,c)===u&&(u?.d?.get?.("__isabstractmethod__")||u instanceof At&&u.g?.d?.get("__isabstractmethod__")||u?.f?.d?.get?.("__isabstractmethod__"))&&(a.includes(c)||a.push(c));a.length&&i.mro.some(f=>f.isabc)&&(i.abs=a.sort()),r.get("__isabc__")&&(i.isabc=!0);for(let f of n)f.native||(f.subs??=[]).push(i);return i}show(e){this.host.out(e)}thread(e,s,n,r={}){let i={f:null,wait:null,pend:null,done:!1,val:null,err:null,daemon:!1,...r},o=this.th;this.th=i;try{let l=this.enter(e,s,n);if(l!==void 0)i.done=!0,i.val=l;else{let a=this.nf;a.back=null,a.base=!0,a.mode=0,a.depth=0,i.f=a}}catch(l){i.done=!0,i.err=this.toErr(l),i.err.exc.tb??=[]}finally{this.th=o}return this.threads.push(i),i}async drive(e){let s=this.host,n=performance.now();ge.vm=this;let r=i=>{let o=i.wait;if(!o)return!0;let l;if(o.promise){if(o.started||(o.started=!0,o.promise.then(a=>{o.ok=!0,o.v=a},a=>{o.bad=a,o.ok=!0}).finally(()=>s.poke?.())),!o.ok)return!1;if(o.bad){if(i.wait=null,o.bad instanceof U)i.f.exc=o.bad;else if(s.isInterrupt?.(o.bad))i.f.exc=new U(xe("KeyboardInterrupt"));else throw o.bad;return!0}l=o.v}else if(!(o.ready&&(l=o.ready())))if(o.until!==void 0&&s.now()>=o.until)l=o.val??null;else if(i.pend)l=null;else return!1;return i.wait=null,i.f.g!==void 0&&!i.f.exc&&(i.f.inp=l),!0};for(;;){let i=!1;for(let o of this.threads)if(!o.done&&r(o)){if(i=!0,this.deadline=performance.now()+(this.threads.length>1?5:16),ge.vm=this,this.run(o,!1),this.deadline=1/0,o.done&&o.err&&o!==e&&this.onThreadErr?.(o),e.done)break;if(this.stopNow)throw this.stopNow}if(e.done)break;if(this.threads.length>1&&(this.threads=this.threads.filter(o=>!o.done||o===e)),i){if(performance.now()-n>12){try{await s.tick()}catch(o){this.interrupt(e,o)}n=performance.now()}}else{let o=1/0,l=[];for(let a of this.threads)a.wait&&(a.wait.until!==void 0&&(o=Math.min(o,a.wait.until)),a.wait.promise&&l.push(a.wait.promise));if(o===1/0&&!l.length){let a=new U(xe("RuntimeError","deadlock: every thread waits for another one"));e.wait=null,e.f.g!==void 0?e.f.exc=a:e.pend=a;continue}try{await s.idle(o,l)}catch(a){this.interrupt(e,a)}n=performance.now()}}return e}interrupt(e,s){if(!this.host.isInterrupt?.(s))throw s;if(e.wait=null,e.f){let n=new U(xe("KeyboardInterrupt"));e.f.g!==void 0?e.f.exc=n:e.pend=n}}},As=class{constructor(e){this.f=e}},bl=(t,e)=>typeof t=="object"&&typeof e=="object"&&t!==null&&e!==null?t instanceof B&&e instanceof B&&!t.a.length&&!e.a.length:!1,Tc=(t,e)=>t.code.pos[(e>>1)-1]??[t.line||t.code.first,0,t.line,0],Sc=new $e("arr",function*([t],e,s){let n=[],r;for(;(r=yield*s.next(t))!==F;)n.push(r),n.length>3e7&&y("MemoryError","");return new ce(n)},{max:1}),yl=new $e("next1",function*([t],e,s){return yield*s.next(t)},{max:1}),No=t=>(t.fixed||(t.fixed=!0,t.consts=t.consts.map(e=>e===void 0?kn:e!==null&&typeof e=="object"&&!Array.isArray(e)?e.fl!==void 0?new fe(e.fl):e.by!==void 0?new G(ot(e.by)):e instanceof ts?No(e):e:e)),t);var ut=(t,e,s)=>{for(let[n,r]of Object.entries(e)){let i=Array.isArray(r)?ie(n,r[0]+1,r.length>2?r[1]+1:r[0]+1,r.at(-1),s):r;i instanceof $e&&(i.name=n,i.owner=t,Object.assign(i,s)),t.d.set(n,i)}},li=(t,e)=>{for(let[s,[n,r,i]]of Object.entries(e)){let o=at(s,"self "+n,r,i);o.owner=t,t.d.set(s,o)}},Nt=(t,e="must be str, not ")=>{let s=P(t);return typeof s!="string"&&y("TypeError",`${e}${R(t)}`),s},$c=t=>t??null;var $l=t=>new Set([...t]),xl=(t,e)=>{if(e===null)return t.replace(/^[\s\x1c-\x1f\x85]+/,"");let s=$l(e),n=0;for(;n<t.length&&s.has(t[n]);)n++;return t.slice(n)},wl=(t,e)=>{if(e===null)return t.replace(/[\s\x1c-\x1f\x85]+$/,"");let s=$l(e),n=t.length;for(;n>0&&s.has(t[n-1]);)n--;return t.slice(0,n)},ai=(t,e,s)=>{let n=t.length,r=e==null?0:ee(e,"slice indices must be integers or None or have an __index__ method"),i=s==null?n:ee(s,"slice indices must be integers or None or have an __index__ method");return r<0&&(r=Math.max(0,r+n)),i<0&&(i=Math.max(0,i+n)),[r,Math.min(i,n)]},ii=(t,e,s,n,r)=>{let[i,o]=ai(t,s,n);if(i>t.length)return-1;let l=t.slice(i,Math.max(i,o));if(i>o)return-1;let a=r?l.lastIndexOf(e):l.indexOf(e);return a<0?-1:a+i};function Io(t,e,s){if(e===null){t=t.replace(/^[\s\x1c-\x1f\x85]+/,"");let i=[],o=/[^\s\x1c-\x1f\x85]+/g,l;for(;l=o.exec(t);){if(s>=0&&i.length===s){i.push(t.slice(l.index).replace(/[\s\x1c-\x1f\x85]+$/,""));break}i.push(l[0])}return i}if(e===""&&y("ValueError","empty separator"),s<0)return t.split(e);let n=[],r=0;for(;n.length<s;){let i=t.indexOf(e,r);if(i<0)break;n.push(t.slice(r,i)),r=i+e.length}return n.push(t.slice(r)),n}function jl(t,e,s){if(s<0)return Io(t,e,-1);if(e===null){t=t.replace(/[\s\x1c-\x1f\x85]+$/,"");let r=[];for(;r.length<s;){let i=/[^\s\x1c-\x1f\x85]+$/.exec(t);if(!i)break;r.unshift(i[0]),t=t.slice(0,i.index).replace(/[\s\x1c-\x1f\x85]+$/,"")}return t&&r.unshift(t),r}e===""&&y("ValueError","empty separator");let n=[];for(;n.length<s;){let r=t.lastIndexOf(e);if(r<0)break;n.unshift(t.slice(r+e.length)),t=t.slice(0,r)}return n.unshift(t),n}var jc=(t,e)=>{let s=[],n=/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/g,r=0,i;for(;i=n.exec(t);)s.push(t.slice(r,e?n.lastIndex:i.index)),r=n.lastIndex;return r<t.length&&s.push(t.slice(r)),s},To=(t,e,s,n)=>{s=s===void 0?" ":Nt(s,"The fill character must be a unicode character, not "),Tn(s)!==1&&y("TypeError","The fill character must be exactly one character long");let r=ee(e)-Tn(t);if(r<=0)return t;if(n==="l")return t+s.repeat(r);if(n==="r")return s.repeat(r)+t;let i=(r>>1)+(r&ee(e)&1);return s.repeat(i)+t+s.repeat(r-i)},Pn=t=>e=>{let s=Nt(e[0]);return s.length>0&&t.test(s)},kl=t=>t.toLowerCase().replace(new RegExp("\\p{L}+","gu"),e=>{let s=[...e];return s[0].toUpperCase()+s.slice(1).join("")}),vl=(t,e,s)=>e instanceof B?e.a.some(n=>s(Nt(n))):s(Nt(e,"startswith first arg must be str or a tuple of str, not ")),El=(t,e)=>{for(let s=0;s<e.length;s++)if(typeof e[s]!="string"){let n=P(e[s]);typeof n!="string"&&y("TypeError",`sequence item ${s}: expected str instance, ${R(e[s])} found`),e=[...e],e[s]=n}return e.join(t)},So=t=>[0,1,e=>{let s=$c(e[1]);return s!==null&&typeof P(s)!="string"&&y("TypeError",`${t} arg must be None or str`),t==="strip"?wl(xl(P(e[0]),s),s):t==="lstrip"?xl(P(e[0]),s):wl(P(e[0]),s)}];ut(k.str,{upper:[0,t=>P(t[0]).toUpperCase()],lower:[0,t=>P(t[0]).toLowerCase()],casefold:[0,t=>P(t[0]).toLowerCase().replace(/ß/g,"ss")],swapcase:[0,t=>[...P(t[0])].map(e=>e===e.toUpperCase()?e.toLowerCase():e.toUpperCase()).join("")],title:[0,t=>kl(P(t[0]))],capitalize:[0,t=>{let e=[...P(t[0])];return e.length?e[0].toUpperCase()+e.slice(1).join("").toLowerCase():""}],strip:So("strip"),lstrip:So("lstrip"),rstrip:So("rstrip"),removeprefix:[1,t=>P(t[0]).startsWith(Nt(t[1]))?P(t[0]).slice(t[1].length):P(t[0])],removesuffix:[1,t=>t[1]&&P(t[0]).endsWith(Nt(t[1]))?P(t[0]).slice(0,-t[1].length):P(t[0])],startswith:[1,3,t=>{let e=P(t[0]),[s,n]=ai(e,t[2],t[3]),r=e.slice(s,Math.max(s,n));return vl(r,t[1],i=>r.startsWith(i))}],endswith:[1,3,t=>{let e=P(t[0]),[s,n]=ai(e,t[2],t[3]),r=e.slice(s,Math.max(s,n));return t[1]instanceof B||Nt(t[1],"endswith first arg must be str or a tuple of str, not "),vl(r,t[1],i=>r.endsWith(i))}],find:[1,3,t=>ii(oi(t[0]),Nt(t[1]),t[2],t[3])],rfind:[1,3,t=>ii(oi(t[0]),Nt(t[1]),t[2],t[3],!0)],index:[1,3,t=>{let e=ii(oi(t[0]),Nt(t[1]),t[2],t[3]);return e<0&&y("ValueError","substring not found"),e}],rindex:[1,3,t=>{let e=ii(oi(t[0]),Nt(t[1]),t[2],t[3],!0);return e<0&&y("ValueError","substring not found"),e}],count:[1,3,t=>{let e=P(t[0]),[s,n]=ai(e,t[2],t[3]),r=e.slice(s,Math.max(s,n)),i=Nt(t[1]);return i===""?Tn(r)+1:r.split(i).length-1}],replace:[2,3,t=>{let e=P(t[0]),s=Nt(t[1],"replace() argument 1 must be str, not "),n=Nt(t[2],"replace() argument 2 must be str, not "),r=t[3]===void 0?-1:ee(t[3]);if(r<0)return e.split(s).join(n).slice(0)&&(s===""?n+[...e].join(n)+(e?n:""):e.split(s).join(n));let i=e,o=0;if(s===""){let a=[...e];return a.map((f,c)=>c<r?n+f:f).join("")+(a.length<r?n:"")}let l="";for(;o<r;){let a=i.indexOf(s);if(a<0)break;l+=i.slice(0,a)+n,i=i.slice(a+s.length),o++}return l+i}],join:[1,function*(t,e,s){let n=Bt(t[1]);if(!n){let r;try{r=yield*s.toArr(t[1])}catch(i){throw i instanceof U&&/not iterable/.test(Me(i.exc))&&Oe(i.exc.cls,k.TypeError)&&y("TypeError","can only join an iterable"),i}return El(P(t[0]),r)}return El(P(t[0]),n)}],ljust:[1,2,t=>To(P(t[0]),t[1],t[2],"l")],rjust:[1,2,t=>To(P(t[0]),t[1],t[2],"r")],center:[1,2,t=>To(P(t[0]),t[1],t[2],"c")],zfill:[1,t=>{let e=P(t[0]),s=ee(t[1])-Tn(e);if(s<=0)return e;let n=/^[+-]/.exec(e);return n?n[0]+"0".repeat(s)+e.slice(1):"0".repeat(s)+e}],isdigit:[0,Pn(/^[\p{Nd}²³¹⁰-⁹₀-₉]+$/u)],isdecimal:[0,Pn(new RegExp("^\\p{Nd}+$","u"))],isnumeric:[0,Pn(new RegExp("^\\p{N}+$","u"))],isalpha:[0,Pn(new RegExp("^\\p{L}+$","u"))],isalnum:[0,Pn(/^[\p{L}\p{N}]+$/u)],isspace:[0,Pn(/^[\s\x1c-\x1f\x85]+$/)],isupper:[0,t=>new RegExp("\\p{Lu}","u").test(P(t[0]))&&!new RegExp("\\p{Ll}","u").test(P(t[0]))],islower:[0,t=>new RegExp("\\p{Ll}","u").test(P(t[0]))&&!new RegExp("\\p{Lu}","u").test(P(t[0]))],istitle:[0,t=>new RegExp("\\p{L}","u").test(P(t[0]))&&kl(P(t[0]))===P(t[0])],isidentifier:[0,t=>/^[\p{L}_][\p{L}\p{N}_]*$/u.test(P(t[0]))],isascii:[0,t=>/^[\x00-\x7f]*$/.test(P(t[0]))],isprintable:[0,t=>!new RegExp("[\\p{C}\\p{Zl}\\p{Zp}]|(?! )\\p{Zs}","u").test(P(t[0]))],partition:[1,t=>{let e=P(t[0]),s=Nt(t[1]);s||y("ValueError","empty separator");let n=e.indexOf(s);return n<0?Y(e,"",""):Y(e.slice(0,n),s,e.slice(n+s.length))}],rpartition:[1,t=>{let e=P(t[0]),s=Nt(t[1]);s||y("ValueError","empty separator");let n=e.lastIndexOf(s);return n<0?Y("","",e):Y(e.slice(0,n),s,e.slice(n+s.length))}],translate:[1,(t,e,s)=>{let n="";for(let r of P(t[0])){let i=r.codePointAt(0),o;try{o=t[1]instanceof D?t[1].get(i):s.getitem(t[1],i)}catch{o=void 0}n+=o===void 0?r:o===null?"":typeof o=="number"?String.fromCodePoint(o):o}return n}],format_map:[1,(t,e,s)=>ko(s,P(t[0]),[],t[1])],__format__:[1,t=>_s(t[0],t[1])],__getitem__:[1,(t,e,s)=>Es(s,P(t[0]),t[1])],__contains__:[1,(t,e,s)=>Ns(s,P(t[0]),t[1])]});var oi=t=>{let e=P(t);return Nn.test(e)?Object.assign([...e],{indexOf2:0}).join(""):e};li(k.str,{split:["sep=None maxsplit=-1",([t,e,s])=>(e!==null&&typeof P(e)!="string"&&y("TypeError",`must be str or None, not ${R(e)}`),ne(Io(P(t),P(e),ee(s))))],rsplit:["sep=None maxsplit=-1",([t,e,s])=>ne(jl(P(t),e,ee(s)))],splitlines:["keepends=False",([t,e])=>ne(jc(P(t),J(e)))],expandtabs:["tabsize=8",([t,e])=>{let s=0,n="";for(let r of P(t))if(r==="	"){let i=e>0?e-s%e:0;n+=" ".repeat(i),s+=i}else n+=r,s=r===`
`||r==="\r"?0:s+1;return n}],encode:["encoding=utf-8 errors=strict",([t,e,s])=>new G(Ft(P(t),e,s))]});k.str.d.set("format",ie("format",1,1/0,(t,e,s)=>ko(s,P(t[0]),t.slice(1),e),{kw:!0,owner:k.str}));k.str.d.set("maketrans",ie("maketrans",1,3,t=>{let e=new D;if(t.length===1){t[0]instanceof D||y("TypeError","if you give only one argument to maketrans it must be a dict");for(let[r,i]of t[0].items())e.set(typeof r=="string"?r.codePointAt(0):r,i);return e}let s=[...Nt(t[0])],n=[...Nt(t[1])];s.length!==n.length&&y("ValueError","the first two maketrans arguments must have equal length"),s.forEach((r,i)=>e.set(r.codePointAt(0),n[i].codePointAt(0)));for(let r of t[2]??"")e.set(r.codePointAt(0),null);return e},{stat:!0}));var Pl=t=>{let e=String(t).toLowerCase().replace(/[\s_]/g,"-");return{utf8:"utf-8","utf-8":"utf-8",u8:"utf-8",ascii:"ascii","us-ascii":"ascii",latin1:"latin-1","latin-1":"latin-1","iso-8859-1":"latin-1","iso8859-1":"latin-1",l1:"latin-1","utf-16":"utf-16",utf16:"utf-16","utf-16-le":"utf-16-le","utf-16le":"utf-16-le","utf-16-be":"utf-16-be","utf-16be":"utf-16-be",cp1252:"cp1252","windows-1252":"cp1252","utf-8-sig":"utf-8-sig",cp437:"cp437"}[e]??y("LookupError",`unknown encoding: ${t}`)},Il="€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ",Nl=(t,e,s,n,r)=>{let i=xe("UnicodeEncodeError",t,e,s,n,r);throw i.strf=()=>{let l=[...e.slice(s)][0].codePointAt(0),a=l<256?"\\x"+l.toString(16).padStart(2,"0"):l<65536?"\\u"+l.toString(16).padStart(4,"0"):"\\U"+l.toString(16).padStart(8,"0");return n-s===1?`'${t}' codec can't encode character '${a}' in position ${s}: ${r}`:`'${t}' codec can't encode characters in position ${s}-${n-1}: ${r}`},new U(i)};function Ft(t,e="utf-8",s="strict"){let n=Pl(e);if(n==="utf-8"||n==="utf-8-sig"){let a=new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]").exec(t);if(a){if(s==="surrogateescape"){let c=[];for(let u of t){let h=u.codePointAt(0);h>=56448&&h<=56575?c.push(h-56320):c.push(...new TextEncoder().encode(u))}return Uint8Array.from(c)}s==="strict"&&Nl("utf-8",t,a.index,a.index+1,"surrogates not allowed"),t=t.replace(new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]","g"),s==="ignore"?"":"?")}let f=new TextEncoder().encode(t);return n==="utf-8"?f:Uint8Array.from([239,187,191,...f])}if(n.startsWith("utf-16")){let a=n.endsWith("be"),f=n==="utf-16"?[255,254]:[];for(let c=0;c<t.length;c++){let u=t.charCodeAt(c);a?f.push(u>>8,u&255):f.push(u&255,u>>8)}return Uint8Array.from(f)}let r=n==="ascii"?128:256,i=[],o=[...t],l=a=>{let f=a.codePointAt(0);if(n==="cp1252"||n==="cp437"){if(f<128||f>=160&&f<256&&n==="cp1252")return f;let c=Il.indexOf(a);return c>=0?128+c:-1}return f<r?f:-1};for(let a=0;a<o.length;a++){let f=l(o[a]);if(f>=0){i.push(f);continue}if(s==="ignore")continue;if(s==="replace"){i.push(63);continue}if(s==="xmlcharrefreplace"){i.push(...ot(`&#${o[a].codePointAt(0)};`));continue}if(s==="backslashreplace"){let u=o[a].codePointAt(0);i.push(...ot(u<256?"\\x"+u.toString(16):u<65536?"\\u"+u.toString(16).padStart(4,"0"):"\\U"+u.toString(16).padStart(8,"0")));continue}let c=a+1;for(;c<o.length&&l(o[c])<0;)c++;Nl(n==="cp1252"?"charmap":n,t,a,c,n==="cp1252"?"character maps to <undefined>":`ordinal not in range(${r})`)}return Uint8Array.from(i)}function Ts(t,e="utf-8",s="strict"){let n=Pl(e),r=(f,c,u,h=n)=>{let b=xe("UnicodeDecodeError",h,new G(Uint8Array.from(t)),f,c,u);throw b.strf=()=>c-f===1?`'${h}' codec can't decode byte 0x${t[f].toString(16).padStart(2,"0")} in position ${f}: ${u}`:`'${h}' codec can't decode bytes in position ${f}-${c-1}: ${u}`,new U(b)},i=f=>s==="ignore"?"":s==="backslashreplace"?"\\x"+f.toString(16).padStart(2,"0"):s==="surrogateescape"?String.fromCharCode(56320+f):"�";if(n==="utf-8-sig"&&(n="utf-8",t[0]===239&&t[1]===187&&t[2]===191&&(t=t.slice(3))),n==="utf-8"){try{return new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(Uint8Array.from(t))}catch{}let f="",c=0;for(;c<t.length;){let u=t[c];if(u<128){f+=String.fromCharCode(u),c++;continue}let h=u>=194&&u<=223?1:u>=224&&u<=239?2:u>=240&&u<=244?3:0;if(!h){s==="strict"&&r(c,c+1,"invalid start byte"),f+=i(u),c++;continue}let b=1;for(;b<=h;b++){let x=t[c+b],m=b===1?u===224?160:u===240?144:128:128,d=b===1?u===237?159:u===244?143:191:191;if(x===void 0||x<m||x>d)break}if(b<=h){if(s==="strict"&&r(c,c+b,t[c+b]===void 0?"unexpected end of data":"invalid continuation byte"),s==="replace"||s==="ignore")f+=i(u);else for(let x=0;x<b;x++)f+=i(t[c+x]);c+=b;continue}f+=new TextDecoder().decode(Uint8Array.from(t.slice(c,c+h+1))),c+=h+1}return f}if(n==="latin-1")return Ke(t);if(n==="ascii"){let f="";for(let c=0;c<t.length;c++)t[c]>127?(s==="strict"&&r(c,c+1,"ordinal not in range(128)"),f+=i(t[c])):f+=String.fromCharCode(t[c]);return f}if(n==="cp1252"||n==="cp437"){let f="";for(let c=0;c<t.length;c++){let u=t[c];[129,141,143,144,157].includes(u)?(s==="strict"&&r(c,c+1,"character maps to <undefined>","charmap"),f+=i(u)):f+=u>=128&&u<160?Il[u-128]:String.fromCharCode(u)}return f}let o=n.endsWith("be"),l=0;n==="utf-16"&&t.length>1&&(t[0]===255&&t[1]===254?l=2:t[0]===254&&t[1]===255&&(o=!0,l=2));let a="";for(;l+1<t.length;l+=2)a+=String.fromCharCode(o?t[l]<<8|t[l+1]:t[l]|t[l+1]<<8);return l<t.length&&(s==="strict"&&r(l,l+1,"truncated data"),a+="�"),a}var dr=t=>{if(t instanceof G||t instanceof pe)return t.b;y("TypeError",`a bytes-like object is required, not '${R(t)}'`)};for(let t of[k.bytes,k.bytearray]){let e=r=>t===k.bytes?new G(ot(r)):new pe(ot(r)),s=r=>Ke(r.b),n=k.str.d;for(let r of["upper","lower","title","capitalize","swapcase","zfill"])ut(t,{[r]:[0,2,(i,o,l)=>e(n.get(r).f([s(i[0]),...i.slice(1)],o,l))]});for(let r of["strip","lstrip","rstrip","removeprefix","removesuffix","ljust","rjust","center","replace"])ut(t,{[r]:[0,3,(i,o,l)=>e(n.get(r).f([s(i[0]),...i.slice(1).map(a=>a===null||ue(a)?a:Ke(dr(a)))],o,l))]});for(let r of["find","rfind","index","rindex","count","startswith","endswith"])ut(t,{[r]:[1,3,(i,o,l)=>{let a=f=>typeof f=="number"?String.fromCharCode(f):f instanceof B?Y(...f.a.map(a)):Ke(dr(f));return(/with$/.test(r)&&ue(i[1])||typeof i[1]=="string")&&y("TypeError",/with$/.test(r)?`${r} first arg must be bytes or a tuple of bytes, not ${R(i[1])}`:`argument should be integer or bytes-like object, not '${R(i[1])}'`),n.get(r).f([s(i[0]),a(i[1]),...i.slice(2)],o,l)}]});for(let r of["isdigit","isalpha","isalnum","isspace","isupper","islower","isascii"])ut(t,{[r]:[0,i=>n.get(r).f([s(i[0])])]});li(t,{split:["sep=None maxsplit=-1",([r,i,o])=>ne(Io(s(r),i===null?null:Ke(dr(i)),ee(o)).map(e))],rsplit:["sep=None maxsplit=-1",([r,i,o])=>ne(jl(s(r),i===null?null:Ke(dr(i)),ee(o)).map(e))],splitlines:["keepends=False",([r,i])=>ne(s(r).split(new RegExp("(?<=\\n)")).map(o=>e(J(i)?o:o.replace(/\r?\n$/,""))))],decode:["encoding=utf-8 errors=strict",([r,i,o])=>Ts(r.b,i,o)]}),ut(t,{hex:[0,2,r=>{let i=Array.from(r[0].b,a=>a.toString(16).padStart(2,"0"));if(r[1]===void 0)return i.join("");let o=r[2]===void 0?1:ee(r[2]),l="";return i.forEach((a,f)=>{f&&(i.length-f)%o===0&&(l+=Me(r[1])),l+=a}),l}],join:[1,function*(r,i,o){let l=yield*o.toArr(r[1]);return e(l.map((a,f)=>(a instanceof G||a instanceof pe||y("TypeError",`sequence item ${f}: expected a bytes-like object, ${R(a)} found`),Ke(a.b))).join(s(r[0])))}],partition:[1,r=>{let i=n.get("partition").f([s(r[0]),Ke(dr(r[1]))]);return Y(...i.a.map(e))}],translate:[1,r=>e(Array.from(r[0].b,i=>String.fromCharCode(r[1].b[i])).join(""))]}),t.d.set("fromhex",ie("fromhex",1,2,r=>{let i=Nt(r.at(-1),"fromhex() argument must be str, not "),o=i.replace(/\s/g,""),l=/[^0-9a-fA-F]/.exec(i.replace(/\s/g," ").replace(/ /g,"0"));return(l||o.length%2)&&y("ValueError",`non-hexadecimal number found in fromhex() arg at position ${l?l.index:i.length}`),new(t===k.bytes?G:pe)(Uint8Array.from(o.match(/../g)??[],a=>parseInt(a,16)))},{stat:!0}))}ut(k.bytearray,{append:[1,t=>{let e=ee(t[1]);(e<0||e>255)&&y("ValueError","byte must be in range(0, 256)"),t[0].b=Uint8Array.from([...t[0].b,e])}],extend:[1,(t,e,s)=>{t[0].b=Uint8Array.from([...t[0].b,...s.arr(t[1])])}],clear:[0,t=>{t[0].b=new Uint8Array(0)}],reverse:[0,t=>{t[0].b=t[0].b.slice().reverse()}],copy:[0,t=>new pe(t[0].b.slice())],pop:[0,1,t=>{let e=[...t[0].b];e.length||y("IndexError","pop from empty bytearray");let[s]=e.splice(t[1]===void 0?-1:ee(t[1]),1);return t[0].b=Uint8Array.from(e),s}]});var Pc=t=>t.a,jo=(t,e,s,n)=>{let r=t.length;s=s===void 0?0:ee(s),n=n===void 0?r:ee(n),s<0&&(s=Math.max(0,s+r)),n<0&&(n+=r);for(let i=s;i<Math.min(n,r);i++)if(Fe(t[i],e))return i;return-1},Ic=(t,e)=>{let s=t.every(r=>typeof r=="number"),n=!s&&t.every(r=>typeof r=="string"&&!Nn.test(r));return s?t.sort((r,i)=>r-i):n?t.sort((r,i)=>r<i?-1:r>i?1:0):t.sort((r,i)=>J(Ct("<",r,i))?-1:J(Ct("<",i,r))?1:0),t};function*Ao(t,e,s,n){let r=e.slice();if(n&&r.reverse(),s!==null){let i=[];for(let a of r)i.push([yield*t.callG(s,[a]),a]);let o=i.map(a=>a[0]),l=o.every(a=>typeof a=="number")||o.every(a=>typeof a=="string"&&!Nn.test(a));i.sort(l?(a,f)=>a[0]<f[0]?-1:a[0]>f[0]?1:0:(a,f)=>J(Ct("<",a[0],f[0]))?-1:J(Ct("<",f[0],a[0]))?1:0),r=i.map(a=>a[1])}else Ic(r);return n&&r.reverse(),r}ut(k.list,{append:[1,t=>{t[0].a.push(t[1])}],extend:[1,function*(t,e,s){let n=yield*s.toArr(t[1]),r=t[0].a,i=n.length;for(let o=0;o<i;o++)r.push(n[o])}],insert:[2,t=>{let e=ee(t[1]),s=t[0].a.length;e<0&&(e=Math.max(0,e+s)),t[0].a.splice(e,0,t[2])}],pop:[0,1,t=>{let e=t[0].a;if(e.length||y("IndexError","pop from empty list"),t[1]===void 0)return e.pop();let s=ee(t[1]);return s<0&&(s+=e.length),(s<0||s>=e.length)&&y("IndexError","pop index out of range"),e.splice(s,1)[0]}],remove:[1,t=>{let e=jo(t[0].a,t[1]);e<0&&y("ValueError","list.remove(x): x not in list"),t[0].a.splice(e,1)}],clear:[0,t=>{t[0].a.length=0}],copy:[0,t=>ne(t[0].a.slice())],reverse:[0,t=>{t[0].a.reverse()}],index:[1,3,t=>{let e=jo(t[0].a,t[1],t[2],t[3]);return e<0&&y("ValueError",`${V(t[1])} is not in list`),e}],count:[1,t=>t[0].a.filter(e=>Fe(e,t[1])).length],__reversed__:[0,t=>fi(t[0])]});li(k.list,{sort:["* key=None reverse=False",function*([t,e,s],n){t.a=yield*Ao(n,t.a,e,J(s))}]});ut(k.tuple,{index:[1,3,t=>{let e=jo(Pc(t[0]),t[1],t[2],t[3]);return e<0&&y("ValueError","tuple.index(x): x not in tuple"),e}],count:[1,t=>t[0].a.filter(e=>Fe(e,t[1])).length]});ut(k.range,{index:[1,t=>{let e=Bt(t[0]).indexOf(t[1]);return e<0&&y("ValueError",`${V(t[1])} is not in range`),e}],count:[1,t=>+Ns(null,t[0],t[1])]});k.range.gs={start:t=>t.start,stop:t=>t.stop,step:t=>t.step};k.slice.gs={start:t=>t.start,stop:t=>t.stop,step:t=>t.step};ut(k.slice,{indices:[1,t=>Y(...Us(t[0],ee(t[1])))]});var fi=t=>{if(t instanceof D){let n=t.keys(),r=n.length;return new Te(()=>r>0?n[--r]:F,"dict_reversekeyiterator")}if(t instanceof st){let n=ks(t),r=n.length;return new Te(()=>r>0?n[--r]:F,"dict_reversevalueiterator")}if(t instanceof ft){let n=t.n;return new Te(()=>n>0?t.at(--n):F,"range_iterator")}if(t instanceof ce){let n=t.a.length;return new Te(()=>(n=Math.min(n,t.a.length),n>0?t.a[--n]:F),"list_reverseiterator")}let e=t instanceof le?null:Bt(t);if(!e){if(Gs(t)!==void 0&&X(_e(t),"__getitem__")){let n=Gs(t);return new Te(()=>n>0?ge.vm.getitem(t,--n):F,"reversed")}y("TypeError",`'${R(t)}' object is not reversible`)}let s=e.length;return new Te(()=>s>0?e[--s]:F,"reversed")},Ac=(t,e)=>{throw new U(xe("KeyError",e))};function*Al(t,e,s,n,r="update"){let i=e.cls.native||!X(e.cls,"__setitem__")?(o,l)=>e.set(o,l):null;if(s!==void 0)if(s instanceof D)for(let[o,l]of s.items())e.set(o,l);else if(s!==null&&typeof s=="object"&&ze(s.cls,"keys"))for(let o of yield*t.toArr(t.callSync(t.getattr(s,"keys"),[])))e.set(o,t.getitem(s,o));else{let o=yield*t.toArr(s),l=0;for(let a of o){let f;try{f=t.arr(a)}catch{y("TypeError",`cannot convert dictionary update sequence element #${l} to a sequence`)}f.length!==2&&y("ValueError",`dictionary update sequence element #${l} has length ${f.length}; 2 is required`),e.set(f[0],f[1]),l++}}if(n)for(let[o,l]of n.items())e.set(o,l);return null}ut(k.dict,{get:[1,2,t=>{let e=t[0].get(t[1]);return e===void 0?t[2]??null:e}],keys:[0,t=>new st(t[0],"keys")],values:[0,t=>new st(t[0],"values")],items:[0,t=>new st(t[0],"items")],pop:[1,2,t=>{let e=t[0].get(t[1]);if(e===void 0){if(t[2]!==void 0)return t[2];Ac(t[0],t[1])}return t[0].del(t[1]),e}],popitem:[0,t=>{let e=t[0].keys();e.length||y("KeyError","popitem(): dictionary is empty");let s=e.at(-1),n=t[0].get(s);return t[0].del(s),Y(s,n)}],setdefault:[1,2,t=>{let e=t[0].get(t[1]);return e!==void 0?e:(t[0].set(t[1],t[2]??null),t[2]??null)}],clear:[0,t=>{t[0].m.clear()}],copy:[0,t=>t[0].copy()],__reversed__:[0,t=>fi(t[0])]});k.dict.d.set("update",ie("update",1,2,function*(t,e,s){return yield*Al(s,t[0],t[1],e)},{kw:!0,owner:k.dict}));k.dict.d.set("fromkeys",ie("fromkeys",2,3,function*(t,e,s){let n=t[0]===k.dict?new D:s.callSync(t[0],[]);for(let r of yield*s.toArr(t[1]))n.set(r,t[2]??null);return n},{cm:!0}));var en=function*(t,e){return e instanceof le?e:le.from(yield*t.toArr(e))};for(let t of[k.set,k.frozenset]){for(let[e,s]of[["union","|"],["intersection","&"],["difference","-"],["symmetric_difference","^"]])ut(t,{[e]:[0,1/0,function*(n,r,i){let o=n[0];for(let l of n.slice(1))o=Sn(s,o,yield*en(i,l));return o===n[0]&&(o=new le(o.fz),o.m=new Map(n[0].m)),o}]});ut(t,{issubset:[1,function*(e,s,n){return Ct("<=",e[0],yield*en(n,e[1]))}],issuperset:[1,function*(e,s,n){return Ct(">=",e[0],yield*en(n,e[1]))}],isdisjoint:[1,function*(e,s,n){return Sn("&",e[0],yield*en(n,e[1])).size===0}],copy:[0,e=>{let s=new le(e[0].fz);return s.m=new Map(e[0].m),s}]})}ut(k.set,{add:[1,t=>{t[0].add(t[1])}],remove:[1,t=>{t[0].del(t[1])||y("KeyError",t[1])}],discard:[1,t=>{t[0].del(t[1])}],pop:[0,t=>{let e=t[0].order();e.length||y("KeyError","pop from an empty set");let s=e[0];return t[0].del(s),s}],clear:[0,t=>{t[0].m.clear(),t[0].o=null}],update:[0,1/0,function*(t,e,s){for(let n of t.slice(1))for(let r of yield*s.toArr(n))t[0].add(r)}],intersection_update:[1,function*(t,e,s){t[0].m=Sn("&",t[0],yield*en(s,t[1])).m,t[0].o=null}],difference_update:[1,function*(t,e,s){t[0].m=Sn("-",t[0],yield*en(s,t[1])).m,t[0].o=null}],symmetric_difference_update:[1,function*(t,e,s){t[0].m=Sn("^",t[0],yield*en(s,t[1])).m,t[0].o=null}]});var Os=t=>{let e=P(t);return typeof e=="boolean"?+e:e};ut(k.int,{bit_length:[0,t=>js(Os(t[0]))],bit_count:[0,t=>{let e=ye(Os(t[0]));return(e<0n?-e:e).toString(2).replace(/0/g,"").length}],conjugate:[0,t=>Os(t[0])],is_integer:[0,()=>!0],as_integer_ratio:[0,t=>Y(Os(t[0]),1)],__index__:[0,t=>Os(t[0])]});k.int.gs={real:t=>Os(t),imag:()=>0,numerator:t=>Os(t),denominator:()=>1};li(k.int,{to_bytes:["length=1 byteorder=big * signed=False",([t,e,s,n])=>{let r=ye(Os(t));e=ee(e),r<0n&&!J(n)&&y("OverflowError","can't convert negative int to unsigned");let i=1n<<BigInt(e*8);(J(n)?r>=i/2n||r<-i/2n:r>=i)&&y("OverflowError","int too big to convert"),r<0n&&(r+=i);let o=new Uint8Array(e);for(let l=e-1;l>=0;l--)o[l]=Number(r&255n),r>>=8n;return s==="little"?o.reverse():s!=="big"&&y("ValueError","byteorder must be either 'little' or 'big'"),new G(o)}]});{let t=at("from_bytes","bytes byteorder=big * signed=False",([e,s,n],r)=>{let i=0n,o=[...e.b??r.arr(e)];s==="little"&&o.reverse();for(let l of o)i=i<<8n|BigInt(l);return J(n)&&o.length&&o[0]&128&&(i-=1n<<BigInt(o.length*8)),De(i)});t.stat=!0,k.int.d.set("from_bytes",t)}ut(k.float,{is_integer:[0,t=>Number.isInteger(t[0].v)],hex:[0,t=>{let e=t[0].v;if(e===0)return"0x0.0p+0";let s=Math.floor(Math.log2(Math.abs(e)));return`${e<0?"-":""}0x1.${Math.round((Math.abs(e)/2**s-1)*2**52).toString(16).padStart(13,"0")}p${s<0?"":"+"}${s}`}],as_integer_ratio:[0,t=>{let[e,s]=nr(t[0].v);return Y(De(t[0].v<0?-e:e),De(s))}],conjugate:[0,t=>t[0]]});k.float.gs={real:t=>t,imag:()=>Z(0)};var $o=function*(t,e,s){let n=yield new Zs(t,e,s);if(n===F){let r=t.ret;throw t.ret=null,new U(r===null?xe("StopIteration"):xe("StopIteration",r))}return n},Oc=(t,e)=>t instanceof H?e.callSync(t,[]):t;ut(k.generator,{__next__:[0,(function*(t){return yield*$o(t[0],null,null)})],send:[1,function*(t){return yield*$o(t[0],t[1],null)}],throw:[1,3,function*(t,e,s){let n=Oc(t[1],s);t[2]instanceof nt&&(n=t[2]),n instanceof nt||y("TypeError","exceptions must be classes or instances deriving from BaseException, not "+R(n));let r=new U(n);return r.seen=!0,yield*$o(t[0],null,r)}],close:[0,function*(t){let e=t[0];if(e.st==="new")return e.st="done",null;if(e.st==="done")return null;try{(yield new Zs(e,null,new U(xe("GeneratorExit"))))!==F&&y("RuntimeError","generator ignored GeneratorExit")}catch(s){if(!(s instanceof U)||!(Oe(s.exc.cls,k.GeneratorExit)||Oe(s.exc.cls,k.StopIteration)))throw s}return null}],__iter__:[0,t=>t[0]]});k.generator.gs={__name__:t=>t.name,__qualname__:t=>t.qual,gi_running:t=>t.st==="run"};var ci=k.object,tn=(t,e)=>ut(t,e),Tl=t=>_e(t);tn(ci,{__init__:[0,1/0,(t,e)=>{let s=_e(t[0]);return(t.length>1||e?.size)&&!X(s,"__new__")&&!(t[0]instanceof nt)&&y("TypeError",X(s,"__init__")?"object.__init__() takes exactly one argument (the instance to initialize)":`${s.name}() takes no arguments`),null}],__repr__:[0,t=>{let e=Tl(t[0]);return t[0]instanceof he&&t[0].v===void 0?`<${e.mod==="builtins"?e.qual:e.mod+"."+e.qual} object at ${Cc(t[0])}>`:Gt(t[0],V)}],__str__:[0,t=>X(Tl(t[0]),"__repr__")?V(t[0]):Gt(t[0],Me)],__eq__:[1,t=>t[0]===t[1]?!0:t[0]instanceof he&&t[0].v===void 0?yt:Gt(t[0],e=>Fe(e,t[1]))],__ne__:[1,t=>!Fe(t[0],t[1])],__hash__:[0,t=>t[0]instanceof he&&t[0].v===void 0?Is(new Po(t[0])):Gt(t[0],Is)],__setattr__:[2,(t,e,s)=>{if(t[0]instanceof H)return t[0].native&&y("TypeError",`cannot set '${t[1]}' attribute of immutable type '${t[0].name}'`),t[0].d.set(t[1],t[2]),ge.ver++,null;s.setraw(t[0],t[1],t[2])===Be&&s.callSync(...s.tail)}],__delattr__:[1,(t,e,s)=>{t[0].d?.del(t[1])||s.noattr(t[0],t[1])}],__getattribute__:[1,(t,e,s)=>s.getattr(t[0],t[1])],__format__:[1,t=>t[1]?Gt(t[0],e=>_s(e,t[1])):Me(t[0])],__dir__:[0,(t,e,s)=>s.callSync(s.builtins.get("dir"),[t[0]])]});ci.d.get("__init__").kw=!0;for(let t of["__lt__","__le__","__gt__","__ge__"]){let e={__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];for(let s of[k.int,k.float,k.str,k.list,k.tuple])tn(s,{[t]:[1,n=>{try{return Gt(n[0],r=>Ct(e,r,n[1]))}catch{return yt}}]})}var Po=class{constructor(e){this.o=e,this.cls=ci}},Cc=t=>/at (0x[0-9a-f]+)/.exec(V(new Ae(t,new $e("x",()=>null))))[1];function Gt(t,e){if(t===null||typeof t!="object")return e(t);if(t instanceof he)return t.v!==void 0?e(t.v):e(t);let s=t.cls,n=s.mro.find(i=>i.native);if(s===n)return e(t);let r=Object.hasOwn(t,"cls");t.cls=n;try{return e(t)}finally{r?t.cls=s:delete t.cls}}{let t=ie("__new__",1,1/0,(e,s,n)=>{let r=e[0];if(r instanceof H||y("TypeError",`object.__new__(X): X is not a type object (${R(r)})`),r.abs?.length&&y("TypeError",`Can't instantiate abstract class ${r.name} without an implementation for abstract method${r.abs.length>1?"s":""} ${r.abs.map(o=>`'${o}'`).join(", ")}`),r.alloc)return r.alloc(r,e.slice(1));let i=r.mro.find(o=>o.make);return n.wrapPrim(r,n.callSync(i.make,e.slice(1),null))},{kw:!0,stat:!0});ci.d.set("__new__",t);for(let e of[k.int,k.str,k.float,k.tuple])e.d.set("__new__",t)}for(let t of[k.list,k.tuple,k.dict,k.set,k.frozenset,k.str,k.bytes,k.bytearray,k.range])tn(t,{__len__:[0,e=>Gt(e[0],Gs)],__iter__:[0,(e,s,n)=>Gt(e[0],r=>jn(n,r))],__contains__:[1,(e,s,n)=>Gt(e[0],r=>{let i=Ns(n,r,e[1]);return i===void 0?!1:i})]});for(let t of[k.list,k.tuple,k.dict,k.bytes,k.bytearray,k.range])tn(t,{__getitem__:[1,(e,s,n)=>Gt(e[0],r=>Es(n,r,e[1]))]});for(let t of[k.list,k.dict,k.bytearray])tn(t,{__setitem__:[2,(e,s,n)=>Gt(e[0],r=>{Ys(n,r,e[1],e[2])})],__delitem__:[1,(e,s,n)=>Gt(e[0],r=>{$n(n,r,e[1])})]});{let t=["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and","or","xor"];for(let e of[k.int,k.float,k.str,k.list,k.tuple,k.set,k.frozenset,k.dict])t.forEach((s,n)=>{e===k.str&&![0,2,5].includes(n)||(e===k.list||e===k.tuple)&&![0,2].includes(n)||e===k.dict&&n!==10||(e===k.set||e===k.frozenset)&&![1,9,10,11].includes(n)||e===k.float&&n>6||tn(e,{[`__${s}__`]:[1,r=>Gt(r[0],i=>Bs(n,P(i),P(r[1]))??yt)],[`__r${s}__`]:[1,r=>Gt(r[0],i=>Bs(n,P(r[1]),P(i))??yt)]})});for(let e of[k.int,k.float])tn(e,{__neg__:[0,s=>Bs(2,P(s[0]),-1)],__abs__:[0,s=>J(Ct("<",s[0],0))?Bs(2,P(s[0]),-1):P(s[0])],__bool__:[0,s=>J(P(s[0]))],__int__:[0,s=>ue(P(s[0]))?Os(s[0]):Ps(s[0].v)],__float__:[0,s=>Z(bt(P(s[0])))],__round__:[0,1,(s,n,r)=>r.callSync(r.builtins.get("round"),s)]})}k.list.alloc=t=>{let e=new ce([]);return t!==k.list&&(e.cls=t),e};k.dict.alloc=t=>{let e=new D;return t!==k.dict&&(e.cls=t),e};k.set.alloc=t=>{let e=new le(!1);return e.cls=t,e};k.list.d.set("__init__",ie("list",1,2,function*(t,e,s){t[0].a=t[1]===void 0?[]:(yield*s.toArr(t[1])).slice()},{stat:!0}));k.set.d.set("__init__",ie("set",1,2,function*(t,e,s){if(t[1]!==void 0)for(let n of yield*s.toArr(t[1]))t[0].add(n)},{stat:!0}));k.dict.d.set("__init__",ie("dict",1,2,function*(t,e,s){yield*Al(s,t[0],t[1],e)},{kw:!0,stat:!0}));for(let t of[k.list,k.set,k.dict]){let e=t.d.get("__init__");e.owner=t,e.stat=!1,e.name="__init__"}k.tuple.make=ie("tuple",0,1,function*(t,e,s){return t[0]===void 0?Y():t[0]instanceof B&&t[0].cls===k.tuple?t[0]:new B((yield*s.toArr(t[0])).slice())});k.frozenset.make=ie("frozenset",0,1,function*(t,e,s){return t[0]===void 0?new le(!0):le.from(yield*s.toArr(t[0]),!0)});k.str.make=at("str","object='' encoding=None errors=None",([t,e,s])=>e!==null||s!==null?(t instanceof G||t instanceof pe||y("TypeError",typeof t=="string"?"decoding str is not supported":`decoding to str: need a bytes-like object, ${R(t)} found`),Ts(t.b,e??"utf-8",s??"strict")):Me(t));k.int.make=at("int","x=0 / base=None",([t,e])=>{let s=P(t);if(e!==null&&(e=ee(e),e!==0&&(e<2||e>36)&&y("ValueError","int() base must be >= 2 and <= 36, or 0"),typeof s!="string"&&!(s instanceof G)&&y("TypeError","int() can't convert non-string with explicit base")),typeof s=="number"||typeof s=="bigint")return s;if(typeof s=="boolean")return+s;if(s instanceof fe)return Ps(s.v);let n=X(_e(t),"__int__")??X(_e(t),"__index__");if(n)return ge.vm.callSync(n,[t]);if(typeof s=="string"||s instanceof G||s instanceof pe){let r=typeof s=="string"?s:Ke(s.b),i=Kr(r,e??10);return i===void 0&&y("ValueError",`invalid literal for int() with base ${e??10}: ${V(s)}`),i}y("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${R(t)}'`)});k.float.make=ie("float",0,1,([t=0])=>{let e=P(t);if(e instanceof fe)return e;if(ue(e))return Z(bt(e));let s=X(_e(t),"__float__");if(s)return ge.vm.callSync(s,[t]);if(typeof e=="string"||e instanceof G){let n=nl(typeof e=="string"?e:Ke(e.b));return n===void 0&&y("ValueError",`could not convert string to float: ${V(e)}`),Z(n)}y("TypeError",`float() argument must be a string or a real number, not '${R(t)}'`)});k.bool.make=ie("bool",0,1,([t])=>t===void 0?!1:J(t));var Ol=(t,e)=>at(t,"source=None encoding=None errors=strict",function*([s,n,r],i){if(s===null)return new e(new Uint8Array(0));if(typeof P(s)=="string")return n===null&&y("TypeError","string argument without an encoding"),new e(Ft(P(s),n,r));if(s instanceof G||s instanceof pe)return new e(Uint8Array.from(s.b));if(ue(s)){let a=ee(s);return a<0&&y("ValueError","negative count"),a>2e8&&y("MemoryError",""),new e(new Uint8Array(a))}let o=X(_e(s),"__bytes__");if(o)return i.callSync(o,[s]);let l;try{l=yield*i.toArr(s)}catch(a){throw a instanceof U&&/not iterable/.test(Me(a.exc))&&y("TypeError",`cannot convert '${R(s)}' object to ${t}`),a}return new e(Uint8Array.from(l,a=>{let f=ee(a);return(f<0||f>255)&&y("ValueError",`${t==="bytes"?"bytes":"byte"} must be in range(0, 256)`),f}))});k.bytes.make=Ol("bytes",G);k.bytearray.make=Ol("bytearray",pe);k.range.make=ie("range",1,3,t=>{let[e,s,n]=t.map(r=>ue(r)||r!==null&&typeof r=="object"&&!(r instanceof fe)?ee(r):y("TypeError",`'${R(r)}' object cannot be interpreted as an integer`));return n===0&&y("ValueError","range() arg 3 must not be zero"),t.length===1?new ft(0,e,1):new ft(e,s,n??1)});k.slice.make=ie("slice",1,3,t=>t.length===1?new xt(null,t[0],null):new xt(t[0],t[1],t[2]??null));k.property.make=at("property","fget=None fset=None fdel=None doc=None",([t,e,s,n])=>new At(t,e,s,n));ut(k.property,{getter:[1,t=>new At(t[1],t[0].s,t[0].del)],setter:[1,t=>new At(t[0].g,t[1],t[0].del)],deleter:[1,t=>new At(t[0].g,t[0].s,t[1])]});k.property.gs={fget:t=>t.g,fset:t=>t.s,fdel:t=>t.del};k.staticmethod.make=ie("staticmethod",1,1,([t])=>new Ut(t));k.classmethod.make=ie("classmethod",1,1,([t])=>new ps(t));k.staticmethod.gs={__func__:t=>t.f};k.classmethod.gs={__func__:t=>t.f};k.type.make=null;k.type.d.set("__call__",ie("__call__",1,1/0,function*(t,e,s){let n=s.build(t[0],t.slice(1),e);return n!==void 0?n:yield new As(s.nf)},{kw:!0,owner:k.type}));k.type.d.set("__new__",ie("__new__",4,4,(t,e,s)=>s.mkclass(t[0],t[1],t[2].a.length?t[2].a:[k.object],t[3]),{kw:!0,stat:!0}));k.type.d.set("__init__",ie("__init__",1,4,()=>null,{kw:!0,owner:k.type}));k.type.d.set("__instancecheck__",ie("__instancecheck__",2,2,t=>Ds(t[1],t[0]),{owner:k.type}));k.module.make=ie("module",1,2,([t,e])=>{let s=new Ue(t);return s.d.set("__doc__",e??null),s});k.function.gs={__name__:t=>t.name,__qualname__:t=>t.qual,__doc__:t=>t.doc,__module__:t=>t.G2??t.g.get("__name__")??null,__defaults__:t=>t.defs.length?Y(...t.defs):null,__kwdefaults__:t=>t.kwd,__annotations__:t=>t.ann??=new D,__code__:t=>t.code,__globals__:t=>t.g,__closure__:t=>t.cells.length?Y(...t.cells):null,__dict__:t=>t.d??=new D};k.function.ss={__name__:(t,e)=>{t.name=e},__qualname__:(t,e)=>{t.qual=e},__doc__:(t,e)=>{t.doc=e},__module__:(t,e)=>{t.G2=e},__defaults__:(t,e)=>{t.defs=e?.a??[]},__annotations__:(t,e)=>{t.ann=e}};k.cell.gs={cell_contents:t=>t.v};var Lc={__self__:t=>t.self,__func__:t=>t.f,__name__:t=>t.f.name,__qualname__:t=>t.f.qual??`${t.f.owner?.name}.${t.f.name}`,__doc__:t=>t.f.doc,__module__:t=>t.f.g?.get("__name__")??null};k.method.gs=Lc;var Cl={__name__:t=>t.name??t.f.name,__qualname__:t=>(t.owner??t.f?.owner?(t.owner??t.f.owner).name+".":"")+(t.name??t.f.name),__doc__:t=>t.doc??null,__module__:t=>t.owner?void 0:t.mod??"builtins",__self__:t=>t.self??null};k.builtin_function_or_method.gs=Cl;k.wrapper.gs=Cl;Object.defineProperty(Ae.prototype,"cls",{get(){return this.f instanceof $e?k.builtin_function_or_method:k.method}});Object.defineProperty(Object.getPrototypeOf(new Se({})),"call",{value:void 0});ut(k.BaseException,{__init__:[0,1/0,t=>{t[0].args=t.slice(1)}],with_traceback:[1,t=>(t[0].tb=t[1]?.L??null,t[0])],add_note:[1,t=>{(t[0].notes??=ne([])).a.push(t[1])}]});k.BaseException.gs={args:t=>Y(...t.args),__traceback__:t=>t.tb?new Qt(t.tb):null,__cause__:t=>t.cause,__context__:t=>t.ctx,__suppress_context__:t=>t.sup,__notes__:t=>t.notes??void 0};k.BaseException.ss={args:(t,e)=>{t.args=ge.vm.arr(e)},__cause__:(t,e)=>{t.cause=e,t.sup=!0},__context__:(t,e)=>{t.ctx=e},__traceback__:(t,e)=>{t.tb=e?.L??null},__suppress_context__:(t,e)=>{t.sup=e}};k.StopIteration.gs={value:t=>t.args[0]??null};k.SystemExit.gs={code:t=>t.args.length>1?Y(...t.args):t.args[0]??null};k.ImportError.gs={name:t=>t.mn??null,path:()=>null,msg:t=>t.args[0]??null};k.AttributeError.gs={name:t=>t.an??null,obj:t=>t.ao??null};k.NameError.gs={name:t=>t.nn??null};k.SyntaxError.gs={msg:t=>t.args[0]??null,lineno:t=>t.sy?.l??null,offset:t=>t.sy?t.sy.c+1:null,text:t=>t.sy?.text??null,filename:t=>t.sy?.file??null};k.UnicodeError.gs={encoding:t=>t.args[0],object:t=>t.args[1],start:t=>t.args[2],end:t=>t.args[3],reason:t=>t.args[4]};var Ll={ENOENT:[2,"No such file or directory","FileNotFoundError"],EACCES:[13,"Permission denied","PermissionError"],EPERM:[1,"Operation not permitted","PermissionError"],EEXIST:[17,"File exists","FileExistsError"],ENOTDIR:[20,"Not a directory","NotADirectoryError"],EISDIR:[21,"Is a directory","IsADirectoryError"],ENOTEMPTY:[39,"Directory not empty","OSError"],ELOOP:[40,"Too many levels of symbolic links","OSError"],ECONNREFUSED:[111,"Connection refused","ConnectionRefusedError"],ETIMEDOUT:[110,"Connection timed out","TimeoutError"],ECONNRESET:[104,"Connection reset by peer","ConnectionResetError"],EHOSTUNREACH:[113,"No route to host","OSError"],EADDRINUSE:[98,"Address already in use","OSError"],EBADF:[9,"Bad file descriptor","OSError"],EPIPE:[32,"Broken pipe","BrokenPipeError"],EINVAL:[22,"Invalid argument","OSError"],ESRCH:[3,"No such process","ProcessLookupError"],ENOTCONN:[107,"Transport endpoint is not connected","OSError"],ENOEXEC:[8,"Exec format error","OSError"]},Sl=Object.fromEntries(Object.values(Ll).map(t=>[t[0],t[2]]));{let t=k.OSError.alloc,e=(s,n)=>{s===k.OSError&&n.length>=2&&Sl[n[0]]&&(s=k[Sl[n[0]]]);let r=t(s,n);return n.length>=2&&n.length<=5&&(r.en=n[0],r.es=n[1],n.length>=3&&(r.fn=n[2],r.args=n.slice(0,2)),n.length===5&&(r.fn2=n[4])),r};for(let s of Jr)Oe(k[s],k.OSError)&&(k[s].alloc=e);k.OSError.d.set("__init__",ie("__init__",1,1/0,s=>{let n=e(k.OSError,s.slice(1));for(let r of["en","es","fn","fn2"])n[r]!==void 0&&(s[0][r]=n[r]);s[0].args=n.args},{owner:k.OSError})),k.OSError.gs={errno:s=>s.en??null,strerror:s=>s.es??null,filename:s=>s.fn??null,filename2:s=>s.fn2??null}}var We=(t,e,s)=>{let[n,r,i]=Ll[t]??[5,t,"OSError"],o=k.OSError.alloc(k[i],s!==void 0?[n,r,e,null,s]:e===void 0?[n,r]:[n,r,e]);throw new U(o)};var Mc=new Set(["match","case","type","_"]),Rl=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]],Ml=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),Fc={Attr:"attribute",Sub:"subscript",Star:"starred",Name:"name",List:"list",Tuple:"tuple",Lambda:"lambda",Call:"function call",Bin:"expression",Bool:"expression",Un:"expression",GenExp:"generator expression",Yield:"yield expression",YieldFrom:"yield expression",ListComp:"list comprehension",SetComp:"set comprehension",DictComp:"dict comprehension",Dict:"dict literal",Set:"set display",FStr:"f-string expression",Num:"literal",Str:"literal",Bytes:"literal",Cmp:"comparison",IfExp:"conditional expression",Walrus:"named expression"},sn=t=>t.k==="Const"?{true:"True",false:"False",null:"None"}[String(t.v)]??"ellipsis":Fc[t.k]??"expression";function Cs(t,{mode:e="exec"}={}){let s=new Yr(t.replace(/\r\n?/g,`
`));s.run();let n=new Oo(s),r=e==="eval"?n.evalInput():n.file();return r.warn=s.warn??[],r}var Oo=class{constructor(e){this.L=e,this.T=e.T,this.p=0,this.t=this.T[0],this.t?.t==="err"&&this.fail()}next(){let e=this.t;return this.last=e,this.t=this.T[++this.p],this.t?.t==="err"&&(this.pend=!0),e}fail(e,s,n,r){if(e){s??=this.t,n??=s;let f=new et(e,s.l,s.c,n.el,n.ec,r),c=this.L.open,u=this.T.at(-1);if(this.t.t==="end")f.more=!0;else if(u.t==="err"&&!this.trying)throw u.e.more&&this.t.t!=="err",u.e;if(c&&!this.trying&&(this.t.l>c.l||!this.T.slice(this.p+1).some(h=>!["nl","end","out"].includes(h.t)))){let h=new et(`'${c.v}' was never closed`,c.l,c.c);throw h.more=f.more,h}throw f}let i=this.t;if(i.t==="err")throw this.L.open&&!i.e.more&&!/paren|unmatched|unterminated/.test(i.e.message)&&this.L.open.l<i.l,i.e;let o=this.L.open,l=this.T.at(-1);if(l.t==="err")throw l.e;if(o&&(i.l>o.l||i.t==="nl"||i.t==="end")){let f=new et(`'${o.v}' was never closed`,o.l,o.c);throw f.more=!this.T.slice(this.p).some(c=>!["nl","end","out"].includes(c.t)),f}if(i.t==="in")throw new et("unexpected indent",i.l,this.eol(i.l),i.l,-1,"IndentationError");if(i.t==="out"){let f=this.T[this.p+1]??i;throw new et("invalid syntax",f.l,f.c,f.el,f.ec)}let a=new et("invalid syntax",i.l,i.c,i.el,Math.max(i.ec,i.c+1));throw i.t==="end"&&(a.more=!0),a}eol(e){return(this.L.s.split(`
`)[e-1]??"").length}is(e){let s=this.t;return s.v===e&&(s.t==="op"||s.t==="kw")}soft(e){return this.t.t==="name"&&this.t.v===e}eat(e){return this.is(e)?(this.next(),!0):!1}need(e){if(this.is(e))return this.next();this.fail()}colon(e){if(this.is(":"))return this.next();!e&&this.t.t!=="nl"&&this.fail(),this.t.t==="err"&&this.fail(),this.is("=")&&this.lastExpr,this.L.open&&(this.t.l>this.L.open.l||this.t.t==="nl")&&this.fail(),this.fail("expected ':'")}mk(e,s,n){let r=this.last??s;return{k:e,l:s.l,c:s.c,el:r.el,ec:r.ec,...n}}file(){let e=[];for(;this.t.t!=="end";){if(this.t.t==="nl"){this.next();continue}this.t.t==="in"&&this.fail("unexpected indent",{l:this.t.l,c:this.eol(this.t.l),el:this.t.l,ec:-1},void 0,"IndentationError"),e.push(...this.stmt())}return{k:"Module",body:e,l:1,c:0}}evalInput(){this.t.t==="in"&&this.next();let e=this.exprs();for(;this.t.t==="nl"||this.t.t==="out";)this.next();return this.t.t!=="end"&&this.fail(),{k:"Expression",body:e,l:1,c:0}}block(e,s){if(this.t.t!=="nl")return this.simple();if(this.next(),this.t.t!=="in"){let r=this.t,i=new et(`expected an indented block after ${e} on line ${s.l}`,r.l,r.c,r.el,Math.max(r.ec,r.c+1),"IndentationError");if(r.t==="err"&&this.fail(),(r.t==="end"||r.t==="out"&&this.T[this.p+1]?.t==="end")&&(i.more=!0),r.t==="end"||r.t==="out"){let o=this.T.slice(this.p).find(l=>l.t!=="out");if(i.l=o.l,i.c=o.c,i.el=o.el,i.ec=Math.max(o.ec,o.c+1),o.t==="end"){let l=this.L.s.replace(/\n$/,"").split(`
`);i.l=l.length,i.c=l.at(-1).length,i.ec=i.c+1,i.el=i.l}}throw i}this.next();let n=[];for(;this.t.t!=="out"&&this.t.t!=="end";){if(this.t.t==="nl"){this.next();continue}this.t.t==="in"&&this.fail("unexpected indent",{l:this.t.l,c:this.eol(this.t.l),el:this.t.l,ec:-1},void 0,"IndentationError"),n.push(...this.stmt())}if(this.t.t==="out"){let r=this.last;this.next(),this.last=r}return n}stmt(){let e=this.t;if(e.t==="kw")switch(e.v){case"if":return[this.ifs()];case"while":{this.next();let s=this.cond();this.colon();let n=this.block("'while' statement",e),r=this.elses();return[this.mk("While",e,{test:s,body:n,els:r})]}case"for":return[this.fors()];case"try":return[this.trys()];case"with":return[this.withs()];case"def":return[this.def([])];case"class":return[this.cls([])];case"async":this.fail("async functions are not part of this simulation",e)}if(this.is("@")){let s=[],n=this.t;for(;this.eat("@");)s.push(this.named()),this.t.t!=="nl"&&this.fail(),this.next();if(this.is("def"))return[Object.assign(this.def(s),{dl:n.l})];if(this.is("class"))return[Object.assign(this.cls(s),{dl:n.l})];this.fail()}return this.soft("match")&&this.isMatch()?[this.match()]:this.simple()}simple(){let e=[];for(;;){if(e.push(this.small()),this.eat(";")){if(this.t.t==="nl")break;continue}break}if(this.t.t==="nl")return this.next(),e;if(this.t.t==="end")return e;this.afterExpr(e.at(-1)),this.fail()}afterExpr(e){let s=e?.k==="Expr"?e.v:null;if(s?.k==="Name"&&["print","exec"].includes(s.id)&&!["=",".","[","("].includes(this.t.v)&&["name","num","str","fstr","kw"].includes(this.t.t)){let n=this.quiet(()=>this.exprs());n&&this.fail(`Missing parentheses in call to '${s.id}'. Did you mean ${s.id}(...)?`,s,n)}}quiet(e){let s=this.p,n=this.t,r=this.last,i=this.trying;this.trying=!0;try{return e()}catch(o){if(!(o instanceof et))throw o;return this.p=s,this.t=n,this.last=r,null}finally{this.trying=i}}small(){let e=this.t;if(e.t==="kw")switch(e.v){case"pass":case"break":case"continue":return this.next(),this.mk(e.v[0].toUpperCase()+e.v.slice(1),e);case"return":return this.next(),this.mk("Return",e,{v:this.endOf()?null:this.exprs(!0)});case"raise":{if(this.next(),this.endOf())return this.mk("Raise",e,{v:null,cause:null});let i=this.expr(),o=this.eat("from")?this.expr():null;return this.mk("Raise",e,{v:i,cause:o})}case"global":case"nonlocal":{this.next();let i=[this.ident()];for(;this.eat(",");)i.push(this.ident());return this.mk(e.v==="global"?"Global":"Nonlocal",e,{names:i})}case"del":{this.next();let i=this.exprs(!0);return this.target(i,"delete"),this.mk("Del",e,{v:i})}case"assert":{this.next();let i=this.expr(),o=this.eat(",")?this.expr():null;return this.mk("Assert",e,{test:i,msg:o})}case"import":{this.next();let i=[];do{let o=this.t,l=this.dotted();i.push(this.mk("alias",o,{path:l,as:this.eat("as")?this.ident():null}))}while(this.eat(","));return this.is("from")&&this.fail("Did you mean to use 'from ... import ...' instead?",e),this.mk("Import",e,{names:i})}case"from":return this.fromImport();case"else":case"elif":case"except":case"finally":case"in":case"is":case"and":case"or":case"as":this.fail()}if(e.t==="name"&&e.v==="type"&&this.T[this.p+1]?.t==="name"&&this.T[this.p+2]?.v==="="){this.next();let i=this.next();this.next();let o=this.expr();return this.mk("Assign",e,{targets:[{...i,k:"Name",id:i.v}],v:o})}let s=()=>{this.t.t==="name"&&this.T[this.p+1]?.v===":="&&(this.next(),this.fail())};s();let n=this.exprs(!0),r=this.t;if(r.t==="op"){if(r.v==="="){let i=[n];for(;this.eat("=");)s(),i.push(this.is("yield")?this.yieldExpr():this.exprs(!0));let o=i.pop();for(let l of i)this.target(l,"assign","here. Maybe you meant '==' instead of '='?");return this.mk("Assign",e,{targets:i,v:o})}if(Ml.has(r.v)){["Name","Attr","Sub"].includes(n.k)||this.fail(`'${sn(n)}' is an illegal expression for augmented assignment`,n),this.next();let i=this.is("yield")?this.yieldExpr():this.exprs();return this.mk("Aug",e,{target:n,op:r.v.slice(0,-1),v:i})}if(r.v===":"){if(n.k==="Name"||n.k==="Attr"||n.k==="Sub"){this.T[this.p+1]?.t==="nl"&&this.fail(),this.next();let i=this.expr(),o=this.eat("=")?this.is("yield")?this.yieldExpr():this.exprs(!0):null;return this.mk("Ann",e,{target:n,ann:i,v:o})}(n.k==="List"||n.k==="Tuple")&&this.T[this.p+1]?.t!=="nl"&&this.fail(`only single target (not ${n.k.toLowerCase()}) can be annotated`,n)}}return this.mk("Expr",e,{v:n})}endOf(){return this.t.t==="nl"||this.t.t==="end"||this.is(";")}ident(){if(this.t.t==="name")return this.next().v;this.t.t,this.fail()}dotted(){let e=this.ident();for(;this.eat(".");)e+="."+this.ident();return e}fromImport(){let e=this.next(),s=0;for(;this.is(".")||this.is("...");)s+=this.next().v.length;let n=s&&this.is("import")?"":this.dotted();if(this.need("import"),this.is("*"))return this.next(),this.mk("From",e,{mod:n,level:s,names:[{name:"*",as:null}]});let r=this.eat("("),i=[];this.t.t==="nl"&&this.fail();do{if(r&&this.is(")"))break;let o=this.t,l=this.ident();i.push(this.mk("alias",o,{name:l,as:this.eat("as")?this.ident():null}))}while(this.eat(",")&&!(this.t.t==="nl"&&this.fail("trailing comma not allowed without surrounding parentheses")));return r&&this.need(")"),this.mk("From",e,{mod:n,level:s,names:i})}target(e,s,n=""){switch(e.k){case"Name":e.id==="__debug__"&&this.fail("cannot assign to __debug__",e);return;case"Attr":case"Sub":return;case"Tuple":case"List":for(let r of e.v)this.target(r,s,"");return;case"Star":s==="delete"&&this.fail("cannot delete starred",e),this.target(e.v,s);return;default:{let r=sn(e),i=["True","False","None","ellipsis"].includes(r);this.fail(`cannot ${s==="delete"?"delete":"assign to"} ${r}${i&&r!=="ellipsis"?"":n&&s!=="delete"?" "+n:""}`,e)}}}cond(){let e=this.named();if(this.is("=")){let s=this.T[this.p+1];if(e.k==="Name"||["Num","Str","Const","Call","Attr","Sub","Bin","Cmp","Bool","Un"].includes(e.k)){this.next();let n=this.quiet(()=>this.bitor());if(n&&!this.is("=")&&!this.is(":=")){let r=e.k==="Name"?"invalid syntax. Maybe you meant '==' or ':=' instead of '='?":e.k==="Attr"||e.k==="Sub"?`cannot assign to ${sn(e)} here. Maybe you meant '==' instead of '='?`:["List","Tuple","Const"].includes(e.k)?"invalid syntax":`cannot assign to ${sn(e)} here. Maybe you meant '==' instead of '='?`;this.fail(r,e,e.k==="Name"?n:e)}this.fail()}}return e}ifs(){let e=this.next(),s=this.cond();this.colon();let n=this.block(`'${e.v}' statement`,e),r=[];return this.is("elif")?r=[this.ifs()]:r=this.elses(),this.mk("If",e,{test:s,body:n,els:r})}elses(){if(!this.is("else"))return[];let e=this.next();return this.colon(!0),this.block("'else' statement",e)}fors(){let e=this.next(),s=this.targetList();this.is("in")||(this.target(s,"assign"),this.fail()),this.target(s,"assign"),this.next();let n=this.exprs(!0);this.colon();let r=this.block("'for' statement",e),i=this.elses();return this.mk("For",e,{target:s,it:n,body:r,els:i})}targetList(){let e=this.t,s=()=>{if(this.is("*")){let i=this.next();return this.mk("Star",i,{v:this.bitor()})}return this.bitor()},n=[s()],r=!1;for(;this.eat(",")&&(r=!0,!(this.is("in")||this.is("=")));)n.push(s());return r?this.mk("Tuple",e,{v:n}):n[0]}trys(){let e=this.next();this.colon(!0);let s=this.block("'try' statement",e),n=[],r=[],i=[];for(;this.is("except");){let o=this.next(),l=null,a=null;if(this.eat("*")&&this.fail("except* is not part of this simulation",o),!this.is(":")){if(this.t.t==="nl"&&this.colon(),l=this.expr(),this.is(",")){let c=this.exprsFrom(l);(this.is(":")||this.is("as"))&&this.fail("multiple exception types must be parenthesized",l,c),this.fail()}this.eat("as")&&(a=this.ident())}this.colon(),n.push(this.mk("Handler",o,{type:l,name:a,body:this.block("'except' statement",o)}))}if(n.length&&this.is("else")){let o=this.next();this.colon(!0),r=this.block("'else' statement",o)}if(this.is("finally")){let o=this.next();this.colon(!0),i=this.block("'finally' statement",o)}if(!n.length&&!i.length){let o=this.t.t==="out"?this.T.slice(this.p).find(l=>l.t!=="out"):this.t;this.fail("expected 'except' or 'finally' block",o)}return n.slice(0,-1).forEach(o=>{o.type||this.fail("default 'except:' must be last",o)}),this.mk("Try",e,{body:s,hs:n,els:r,fin:i})}withs(){let e=this.next(),s=[],n=()=>{let i=this.expr(),o=null;this.eat("as")&&(o=this.is("(")||this.is("[")?this.atomExpr():this.targetOne(),this.target(o,"assign")),s.push({e:i,as:o})},r=!1;if(this.is("(")&&(r=this.quiet(()=>{this.next();do{if(this.is(")"))break;n()}while(this.eat(","));return this.need(")"),this.is(":")||this.fail(),!0}),r||(s.length=0)),!r)do n();while(this.eat(","));return this.colon(),this.mk("With",e,{items:s,body:this.block("'with' statement",e)})}targetOne(){return this.atomExpr()}def(e){let s=this.next(),n=this.t,r=this.ident(),i=null;this.is("[")&&(i=this.typeParams()),this.is("(")||this.fail("expected '('"),this.next();let o=this.params(")");this.need(")");let l=this.eat("->")?this.expr():null;this.colon(!0);let a=this.block("function definition",s);return this.mk("Def",s,{name:r,args:o,ret:l,body:a,decs:e,tps:i})}typeParams(){this.next();let e=[];for(;!this.is("]")&&(this.eat("*")||this.eat("**"),e.push(this.ident()),this.eat(":")&&this.expr(),!!this.eat(",")););return this.need("]"),e}cls(e){let s=this.next(),n=this.ident();this.is("[")&&this.typeParams();let r=[],i=[];return this.eat("(")&&({args:r,kws:i}=this.callArgs(),this.need(")")),this.colon(),this.mk("Class",s,{name:n,bases:r,kws:i,body:this.block("class definition",s),decs:e})}params(e){let s={pos:[],args:[],defs:[],star:null,kwonly:[],kwdefs:[],kw:null,ann:{}},n=new Set,r=!1,i=!1,o=e===")",l=()=>{let a=this.t;return a.t!=="name"&&this.fail(),this.next(),n.has(a.v)&&this.fail(`duplicate argument '${a.v}' in function definition`,a),n.add(a.v),o&&this.eat(":")&&(s.ann[a.v]=this.is("*")?(this.next(),this.expr()):this.expr()),a};for(;!this.is(e);){if(this.is("/")){let a=this.next();s.args.length||this.fail("at least one argument must precede /",a),s.pos.length&&this.fail("/ may appear only once",a),r&&this.fail("/ must be ahead of *",a),s.pos=[...s.args]}else if(this.is("**")){this.next(),s.kw=l().v,this.is("=")&&this.fail("var-keyword argument cannot have default value"),this.eat(",")&&!this.is(e)&&this.fail("arguments cannot follow var-keyword argument");break}else if(this.is("*")){let a=this.next();r&&this.fail("* argument may appear only once",a),r=!0,this.is(",")?(this.T[this.p+1]?.v===e||this.T[this.p+1]?.v==="**")&&this.fail("named arguments must follow bare *",a):this.is(e)?this.fail("named arguments must follow bare *",a):(s.star=l().v,this.is("=")&&this.fail("var-positional argument cannot have default value"))}else{let a=l(),f=null;this.eat("=")&&((this.is(",")||this.is(e))&&this.fail("expected default value expression",this.last),f=this.expr()),r?(s.kwonly.push(a.v),s.kwdefs.push(f)):(f?i=!0:i&&this.fail("parameter without a default follows parameter with a default",a),s.args.push(a.v),f&&s.defs.push(f))}if(!this.eat(","))break}return this.is(e)||this.fail(),s}isMatch(){let e=this.p+1,s=this.T[e];if(!s||s.t==="nl"||s.t==="op"&&!["(","[","{","-","*","~"].includes(s.v)||s.t==="kw"&&!["not","None","True","False","lambda"].includes(s.v))return!1;for(;this.T[e]&&this.T[e].t!=="nl";e++)if(this.T[e].t==="end"||this.T[e].t==="err")return!1;return this.T[e-1]?.v===":"&&this.T[e+1]?.t==="in"?this.T[e+2]?.v==="case":this.T[e-1]?.v===":"}match(){let e=this.next(),s=this.exprs(!0);if(this.colon(),this.t.t==="nl"&&this.next(),this.t.t!=="in"){let r=new et(`expected an indented block after 'match' statement on line ${e.l}`,this.t.l,this.t.c,void 0,void 0,"IndentationError");throw r.more=this.t.t==="end",r}this.next();let n=[];for(;this.t.t!=="out"&&this.t.t!=="end";){if(this.t.t==="nl"){this.next();continue}this.soft("case")||this.fail();let r=this.next(),i=this.patterns(),o=this.eat("if")?this.named():null;this.colon(),n.push(this.mk("Case",r,{pat:i,guard:o,body:this.block("'case' statement",r)}))}return this.t.t==="out"&&this.next(),this.mk("Match",e,{subj:s,cases:n})}patterns(){let e=this.t,s=()=>this.is("*")?(this.next(),{k:"PStar",name:this.ident()}):this.pattern(),n=[s()],r=!1;for(;this.eat(",")&&(r=!0,!(this.is(":")||this.is("if")));)n.push(s());return r||n[0].k==="PStar"?this.mk("PSeq",e,{v:n}):n[0]}pattern(){let e=this.t,s=[this.closed()];for(;this.eat("|");)s.push(this.closed());let n=s.length>1?this.mk("POr",e,{v:s}):s[0];return this.eat("as")&&(n=this.mk("PAs",e,{p:n,name:this.ident()})),n}closed(){let e=this.t;if(e.t==="num"||e.t==="str"||e.t==="fstr"||this.is("-")||this.is("None")||this.is("True")||this.is("False")){let s=this.is("-")?this.unary():this.atom();return this.mk("PVal",e,{e:s})}if(e.t==="name"){let s=this.mk("Name",this.next(),{id:e.v});if(e.v==="_"&&!this.is("."))return this.mk("PAny",e);if(!this.is(".")&&!this.is("("))return this.mk("PCap",e,{name:e.v});for(;this.eat(".");)s=this.mk("Attr",e,{v:s,a:this.ident()});if(this.eat("(")){let n=[],r=[];for(;!this.is(")");){if(this.t.t==="name"&&this.T[this.p+1]?.v==="="){let i=this.ident();this.next(),r.push([i,this.pattern()])}else n.push(this.pattern());if(!this.eat(","))break}return this.need(")"),this.mk("PCls",e,{cls:s,pos:n,kws:r})}return this.mk("PVal",e,{e:s})}if(this.is("(")||this.is("[")){let s=this.next().v,n=s==="("?")":"]",r=[],i=!1;for(;!this.is(n)&&(r.push(this.is("*")?(this.next(),{k:"PStar",name:this.ident()}):this.pattern()),!!this.eat(","));)i=!0;return this.need(n),s==="("&&r.length===1&&!i?r[0]:this.mk("PSeq",e,{v:r})}if(this.is("{")){this.next();let s=[],n=[],r=null;for(;!this.is("}")&&(this.eat("**")?r=this.ident():(s.push(this.is("-")?this.unary():this.t.t==="name"?this.atomExpr():this.atom()),this.need(":"),n.push(this.pattern())),!!this.eat(",")););return this.need("}"),this.mk("PMap",e,{keys:s,v:n,rest:r})}this.fail()}exprs(e=!1){let s=this.t;if(this.is("yield"))return this.yieldExpr();let n=this.starOr(e);return this.is(",")?this.exprsFrom(n,e):n}exprsFrom(e,s=!0){let n=[e];for(;this.eat(",")&&!this.stops();)n.push(this.starOr(s));return this.mk("Tuple",e,{v:n})}starOr(e){if(this.is("*")&&e!==null){let s=this.next();return this.mk("Star",s,{v:this.bitor()})}return this.named()}stops(){let e=this.t;return e.t==="nl"||e.t==="end"||e.t==="op"&&[")","]","}","=",":",";"].includes(e.v)||Ml.has(e.v)}yieldExpr(){let e=this.next();return this.eat("from")?this.mk("YieldFrom",e,{v:this.expr()}):this.mk("Yield",e,{v:this.stops()?null:this.exprs(!0)})}named(){let e=this.t;if(e.t==="name"&&this.T[this.p+1]?.v===":="){this.next(),this.next();let n=this.expr();return this.mk("Walrus",e,{id:e.v,target:{k:"Name",id:e.v,l:e.l,c:e.c,el:e.el,ec:e.ec},v:n})}let s=this.expr();return this.is(":=")&&this.fail(`cannot use assignment expressions with ${sn(s)}`,s),s}expr(){let e=this.t;if(this.is("lambda")){this.next();let n=this.params(":");return this.need(":"),this.mk("Lambda",e,{args:n,body:this.expr()})}let s=this.disj();if(this.is("if")){let n=[this.p,this.t,this.last];this.next();let r=this.disj();if(!this.is("else")){if(this.is(":")||this.compIf)return[this.p,this.t,this.last]=n,s;this.fail("expected 'else' after 'if' expression",s,r)}this.next();let i=this.expr();return this.mk("IfExp",e,{test:r,yes:s,no:i})}return this.t.lv>0&&this.t.t!=="nl"&&!this.noComma&&this.comma(s),s}comma(e){let s=this.t;if(!(s.t==="name"||s.t==="num"||s.t==="str"||s.t==="fstr"||s.t==="kw"&&["None","True","False","not","lambda"].includes(s.v))||e.k==="Name"&&(Mc.has(e.id)||s.t==="str"||s.t==="fstr")||e.k==="Name"&&["print","exec"].includes(e.id))return;let n=[this.p,this.t,this.last],r=this.noComma;this.noComma=!0;let i=this.quiet(()=>this.expr());this.noComma=r,[this.p,this.t,this.last]=n,i&&this.fail("invalid syntax. Perhaps you forgot a comma?",e,i)}disj(){let e=this.t,s=[this.conj()];for(;this.eat("or");)s.push(this.conj());return s.length>1?this.mk("Bool",e,{op:"or",v:s}):s[0]}conj(){let e=this.t,s=[this.inv()];for(;this.eat("and");)s.push(this.inv());return s.length>1?this.mk("Bool",e,{op:"and",v:s}):s[0]}inv(){let e=this.t;return this.eat("not")?this.mk("Un",e,{op:"not",v:this.inv()}):this.cmp()}cmp(){let e=this.t,s=this.bitor(),n=[],r=[];for(;;){let i=this.t,o=null;if(i.t==="op"&&["==","!=","<",">","<=",">="].includes(i.v))o=i.v,this.next();else if(this.is("in"))o="in",this.next();else if(this.is("is"))this.next(),o=this.eat("not")?"is not":"is";else if(this.is("not")&&this.T[this.p+1]?.v==="in")this.next(),this.next(),o="not in";else break;n.push(o),r.push(this.bitor())}return n.length?this.mk("Cmp",e,{a:s,ops:n,v:r}):s}bitor(e=0){if(e===Rl.length)return this.unary();let s=this.t,n=this.bitor(e+1);for(;this.t.t==="op"&&Rl[e].includes(this.t.v);){let r=this.next(),i=this.bitor(e+1);n=this.mk("Bin",s,{op:r.v,a:n,b:i,ol:r.l,oc:r.c})}return n}unary(){let e=this.t;if(e.t==="op"&&(e.v==="-"||e.v==="+"||e.v==="~")){this.next();let s=this.unary();return this.mk("Un",e,{op:e.v,v:s})}return this.power()}power(){let e=this.t,s=this.atomExpr();if(this.is("**")){let n=this.next(),r=this.unary();return this.mk("Bin",e,{op:"**",a:s,b:r,ol:n.l,oc:n.c})}return s}atomExpr(){let e=this.t;this.is("await")&&this.fail("'await' outside async function");let s=this.atom();for(;;)if(this.is("."))this.next(),s=this.mk("Attr",e,{v:s,a:this.ident(),al:this.last.l,ac:this.last.c});else if(this.is("(")){this.next();let{args:n,kws:r}=this.callArgs();this.need(")"),s=this.mk("Call",e,{f:s,args:n,kws:r})}else if(this.is("[")){this.next(),this.is("]")&&this.fail();let n=this.slices();this.need("]"),s=this.mk("Sub",e,{v:s,i:n})}else return s}slices(){let e=this.t,s=()=>{let r=this.t,i=null,o=null,l=null;return this.is("*")?(this.next(),this.mk("Star",r,{v:this.bitor()})):!this.is(":")&&(i=this.named(),!this.is(":"))?i:(this.next(),!this.is(":")&&!this.is(",")&&!this.is("]")&&(o=this.expr()),this.eat(":")&&!this.is(",")&&!this.is("]")&&(l=this.expr()),this.mk("Slice",r,{lo:i,hi:o,st:l}))},n=[s()];if(!this.is(","))return n[0].k==="Star"?this.mk("Tuple",e,{v:n}):n[0];for(;this.eat(",")&&!this.is("]");)n.push(s());return this.mk("Tuple",e,{v:n})}callArgs(){let e=[],s=[],n=new Set,r=null,i=!1;for(;!this.is(")");){let o=this.t;if(this.is("**"))this.next(),s.push({name:null,v:this.expr(),l:o.l,c:o.c}),i=!0;else if(this.is("*")){this.next();let l=this.expr();i&&this.fail("iterable argument unpacking follows keyword argument unpacking",o,l),e.push(this.mk("Star",o,{v:l}))}else if(o.t==="name"&&this.T[this.p+1]?.v==="="){this.next();let l=this.next();if(n.has(o.v)){let a=this.quiet(()=>this.expr());this.fail(`keyword argument repeated: ${o.v}`,o,a??o)}n.add(o.v),(this.is(",")||this.is(")"))&&this.fail("expected argument value expression",o,l),s.push({name:o.v,v:this.expr(),l:o.l,c:o.c}),r=o,this.isFor()&&this.fail("invalid syntax. Maybe you meant '==' or ':=' instead of '='?",o,l)}else{let l=this.named();if(this.isFor()){let a=this.comp("GenExp",l,l,null);(e.length||s.length||this.is(",")&&this.T[this.p+1]?.v!==")")&&this.fail("Generator expression must be parenthesized",l,a),e.push(a)}else if(this.is("=")){let a=l.k==="Const"?`cannot assign to ${sn(l)}`:'expression cannot contain assignment, perhaps you meant "=="?';this.fail(a,(l.k==="Const",l),l.k==="Const"?this.t:this.t)}else{if(i&&this.fail("positional argument follows keyword argument unpacking",l),r){for(;this.eat(",")&&!this.is(")");)this.quiet(()=>this.named())||this.next();this.fail("positional argument follows keyword argument",this.is(")")?this.t:l)}e.push(l)}}if(!this.eat(","))break}return this.is(")")||this.fail(),{args:e,kws:s}}isFor(){return this.is("for")||this.is("async")&&this.T[this.p+1]?.v==="for"}comp(e,s,n,r=null){let i=[];for(;this.isFor();){this.is("async")&&this.fail("asynchronous comprehension outside of an asynchronous function"),this.next();let o=this.targetList();this.target(o,"assign"),this.is("in")||this.fail(),this.next();let l=this.compIf;this.compIf=!0;let a=this.disjOrTernary(),f=[];for(;this.eat("if");)f.push(this.disjNamed());this.compIf=l,i.push({target:o,it:a,ifs:f})}return this.mk(e,s,{item:n,val:r,gens:i})}end(e){return e.el=this.last.el,e.ec=this.last.ec,e}disjOrTernary(){return this.disj()}disjNamed(){return this.t.t==="name"&&this.T[this.p+1]?.v===":="?this.named():this.disj()}atom(){let e=this.t;switch(e.t){case"name":return this.next(),this.mk("Name",e,{id:e.v});case"num":return this.next(),this.mk("Num",e,e.fl!==void 0?{fl:e.fl}:{v:e.x});case"str":case"fstr":return this.strings();case"kw":if(e.v==="None")return this.next(),this.mk("Const",e,{v:null});if(e.v==="True"||e.v==="False")return this.next(),this.mk("Const",e,{v:e.v==="True"});this.fail();break;case"op":if(e.v==="...")return this.next(),this.mk("Const",e,{v:void 0});if(e.v==="("){this.next();let s=this.noComma,n=this.compIf;this.noComma=this.compIf=!1;let r;if(this.eat(")"))r=this.mk("Tuple",e,{v:[]});else if(this.is("yield")){let i=this.yieldExpr();this.need(")"),r={...i,par:!0}}else{let i=this.starOr(!0);if(this.isFor())i.k==="Star"&&this.fail("iterable unpacking cannot be used in comprehension",i),r=this.comp("GenExp",e,i),this.need(")"),this.end(r);else if(this.is(",")){let o=this.exprsFrom(i);this.need(")"),r=this.mk("Tuple",e,{v:o.v})}else{if(this.is("=")&&i.k){let o=this.t;this.asg(i)}this.need(")"),i.k==="Star"&&this.fail("cannot use starred expression here",i),r={...i,par:!0}}}return this.noComma=s,this.compIf=n,r}if(e.v==="["){this.next();let s=this.noComma,n=this.compIf;this.noComma=this.compIf=!1;let r;if(this.eat("]"))r=this.mk("List",e,{v:[]});else{let i=this.starOr(!0);if(this.isFor())i.k==="Star"&&this.fail("iterable unpacking cannot be used in comprehension",i),r=this.comp("ListComp",e,i),this.need("]"),this.end(r);else{let o=[i];for(;this.eat(",")&&!this.is("]");)o.push(this.starOr(!0));this.is("=")&&this.asg(o.at(-1)),this.need("]"),r=this.mk("List",e,{v:o})}}return this.noComma=s,this.compIf=n,r}if(e.v==="{")return this.braces()}this.fail()}asg(e){if(e.k==="Name"){this.next();let s=this.quiet(()=>this.bitor());s&&this.fail("invalid syntax. Maybe you meant '==' or ':=' instead of '='?",e,s)}this.fail(`cannot assign to ${sn(e)} here. Maybe you meant '==' instead of '='?`,e)}braces(){let e=this.next(),s=this.noComma,n=this.compIf;this.noComma=this.compIf=!1;let r;if(this.eat("}"))r=this.mk("Dict",e,{keys:[],v:[]});else if(this.is("**")||(()=>{let i=[this.p,this.t,this.last];if(this.is("*"))return!1;let o=this.named(),l=this.is(":");return[this.p,this.t,this.last]=i,l})()){let i=[],o=[],l=null;for(;!this.is("}");){if(this.eat("**"))i.push(null),o.push(this.bitor());else{let a=this.expr();this.is(":")||this.fail("':' expected after dictionary key",this.last),this.next(),(this.is("}")||this.is(","))&&this.fail("expression expected after dictionary key and ':'",this.last);let f=this.expr();if(this.isFor()&&!i.length){l=this.comp("DictComp",e,a,f);break}i.push(a),o.push(f)}if(!this.eat(","))break}this.need("}"),r=l?this.end(l):this.mk("Dict",e,{keys:i,v:o})}else{let i=this.starOr(!0);if(this.isFor())r=this.comp("SetComp",e,i),this.need("}"),this.end(r);else{let o=[i];for(;this.eat(",")&&!this.is("}");)o.push(this.starOr(!0));this.need("}"),r=this.mk("Set",e,{v:o})}}return this.noComma=s,this.compIf=n,r}strings(){let e=this.t,s=[],n=null,r=!1;for(;this.t.t==="str"||this.t.t==="fstr";){let o=this.next(),l=!!o.b;n!==null&&n!==l&&this.fail("cannot mix bytes and nonbytes literals",e),n=l,o.t==="fstr"?(r=!0,s.push(...o.parts.map(a=>this.part(a)))):s.push(o.x)}if(!r)return this.mk(n?"Bytes":"Str",e,{v:s.join("")});let i=[];for(let o of s)typeof o=="string"&&typeof i.at(-1)=="string"?i[i.length-1]+=o:o!==""&&i.push(o);return this.mk("FStr",e,{v:i})}part(e){if(typeof e=="string")return e;let s=[this.T,this.p,this.t,this.last,this.noComma,this.compIf,this.inF];this.T=e.toks,this.p=0,this.t=e.toks[0],this.last=null,this.noComma=this.compIf=!1,this.inF=!0;let n;try{if(n=this.exprs(!0),this.t.t!=="end"){this.t.t==="err"&&this.fail();let r=this.p;this.p=0,this.t=e.toks[0];let i=this.quiet(()=>this.expr());if(i&&this.p===r){let o=this.quiet(()=>this.expr());o&&this.fail("invalid syntax. Perhaps you forgot a comma?",i,o)}this.p=r,this.t=e.toks[r],this.fail(`f-string: expecting ${this.is("=")?"'!', or ':', or '}'":"'=', or '!', or ':', or '}'"}`)}}catch(r){throw r instanceof et&&r.message==="invalid syntax"&&(r.message="f-string: "+(e.toks[0]===this.t?"expecting a valid expression after '{'":"invalid syntax")),r}finally{[this.T,this.p,this.t,this.last,this.noComma,this.compIf,this.inF]=s}return{k:"FVal",v:n,conv:e.conv,spec:e.spec?e.spec.map(r=>this.part(r)):null,eq:e.eq,l:e.l,c:e.c,el:e.el,ec:e.ec}}};var ui=new Set("abc aifc argparse array ast asyncio atexit audioop base64 bdb binascii bisect builtins bz2 calendar cgi cgitb chunk cmath cmd code codecs codeop collections colorsys compileall concurrent configparser contextlib contextvars copy copyreg crypt csv ctypes curses dataclasses datetime dbm decimal difflib dis doctest email encodings ensurepip enum errno faulthandler fcntl filecmp fileinput fnmatch fractions ftplib functools gc genericpath getopt getpass gettext glob graphlib grp gzip hashlib heapq hmac html http idlelib imaplib imghdr importlib inspect io ipaddress itertools json keyword lib2to3 linecache locale logging lzma mailbox mailcap marshal math mimetypes mmap modulefinder multiprocessing netrc nis nntplib ntpath numbers opcode operator optparse os ossaudiodev pathlib pdb pickle pickletools pipes pkgutil platform plistlib poplib posix posixpath pprint profile pstats pty pwd py_compile pyclbr pydoc queue quopri random re readline reprlib resource rlcompleter runpy sched secrets select selectors shelve shlex shutil signal site smtplib sndhdr socket socketserver spwd sqlite3 ssl stat statistics string stringprep struct subprocess sunau symtable sys sysconfig syslog tabnanny tarfile telnetlib tempfile termios textwrap this threading time timeit tkinter token tokenize tomllib trace traceback tracemalloc tty turtle types typing unicodedata unittest urllib uu uuid venv warnings wave weakref webbrowser winreg winsound wsgiref xdrlib xml xmlrpc zipapp zipfile zipimport zlib zoneinfo antigravity".split(" ")),qc=(t,e)=>t===e?0:t.toLowerCase()===e.toLowerCase()?1:2;function Dc(t,e,s){if(t===e)return 0;let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n++;t=t.slice(n),e=e.slice(n);let r=0;for(;r<t.length&&r<e.length&&t[t.length-1-r]===e[e.length-1-r];)r++;if(r&&(t=t.slice(0,-r),e=e.slice(0,-r)),!t||!e)return 2*(t.length+e.length);if(t.length>40||e.length>40||(e.length<t.length&&([t,e]=[e,t]),(e.length-t.length)*2>s))return s+1;let i=Array.from({length:t.length},(l,a)=>2*(a+1)),o=0;for(let l=0;l<e.length;l++){let a=o=l*2,f=1/0;for(let c=0;c<t.length;c++){let u=a+qc(e[l],t[c]);a=i[c],o=Math.min(u,Math.min(o,a)+2),i[c]=o,o<f&&(f=o)}if(f>s)return s+1}return o}function nn(t,e){let s=null,n=1/0;if(t.length>40||!e||e.length>750)return null;for(let r of e){if(r===t||typeof r!="string")continue;let i=Math.min(Math.floor((r.length+t.length+3)*2/6),n-1),o=Dc(t,r,i);o>i||(!s||o<n)&&(s=r,n=o)}return s}function rn(t){let e=new Set,s=n=>{for(let r of n.keys())typeof r=="string"&&e.add(r)};if(t instanceof Ue)s(t.d);else{t!==null&&typeof t=="object"&&t.d instanceof D&&!(t instanceof H)&&s(t.d);for(let n of(t instanceof H?t:_e(t)).mro){s(n.d);for(let r of Object.keys(n.gs??{}))e.add(r)}for(let n of["__class__","__doc__"])e.add(n);t instanceof H||e.add("__class__")}return[...e].sort((n,r)=>n<r?-1:n>r?1:0)}function zc(t){let e=t.cls,s=t.tb?.at(-1);if(Oe(e,k.NameError)&&t.nn){let n=s?.f,r=n?.L?n.code.vars.filter((f,c)=>n.L[c]!==void 0).concat(n.code.cells.filter((f,c)=>n.C?.[c]?.v!==void 0)):n?.N?n.N.keys():[],i=n?.L?n.code.vars.indexOf("self"):-1,o=i>=0?n.L[i]:n?.C?.[n?.code.cells.indexOf("self")]?.v,l=null;o!==void 0&&ge.vm&&(()=>{try{return ge.vm.getattr(o,t.nn,void 0)!==void 0}catch{return!1}})()?l=`self.${t.nn}`:l=nn(t.nn,r)??nn(t.nn,[...n?.G.keys()??[]])??nn(t.nn,[...ge.vm?.builtins.keys()??[]]);let a=ui.has(t.nn);return(l?`. Did you mean: '${l}'?`:"")+(a?l?` Or did you forget to import '${t.nn}'?`:`. Did you forget to import '${t.nn}'?`:"")}if(Oe(e,k.AttributeError)&&t.an!==void 0){let n=null;try{n=rn(t.ao)}catch{}let r=nn(t.an,n);return r?`. Did you mean: '${r}'?`:""}if(Oe(e,k.ImportError)&&t.in){let n=nn(t.in,rn(t.im));return n?`. Did you mean: '${n}'?`:""}return""}var Uc=(t,e)=>{if(e.code.file==="<stdin>"||e.code.file==="<string>")return null;let s=e.code.src??null;return s?s[e.pos[0]-1]??null:null},In=t=>{let e=0;for(let s of t)e+=/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]|[\u{1f300}-\u{1faff}]/u.test(s)?2:1;return e};function Bc(t){let e;try{e=Cs(t)}catch{return null}if(e.body.length!==1||e.body[0].k!=="Expr")return null;let s=e.body[0].v;if(t.split(`
`).length>1)return null;if(s.k==="Bin"){let r=s.a.ec,i=r,o=t;for(;i<o.length&&(/\s/.test(o[i])||o[i]===")");)i++;if(!o[i])return null;let l=i+1;return l<o.length&&!/\s/.test(o[l])&&l<s.b.c&&/[*/<>]/.test(o[l])&&l++,[i,l]}if(s.k==="Sub"){let r=t.indexOf("[",s.v.ec);return[r<0?s.v.ec:r,s.ec]}return null}function Gc(t,e){let s=`  File "${e.code.file}", line ${e.pos[0]}, in ${e.code.name}
`,n=Uc(t,e);if(n===null||!n.trim())return s;let r=n.trim(),i=n.length-n.trimStart().length;s+=`    ${r}
`;let[o,l,a,f]=e.pos;if(l===void 0||o===a&&l===f)return s;let c=l,u=o===a?f:n.trimEnd().length,h=o===a?Bc(n.slice(c,u)):null;if(u-c<r.length||h&&h[1]-h[0]>0){if(u<c)return s;let b=In(n.slice(i,c)),x=In(n.slice(c,u));s+="    "+" ".repeat(Math.max(0,b)),h?s+="~".repeat(In(n.slice(c,c+h[0])))+"^".repeat(In(n.slice(c+h[0],c+h[1])))+"~".repeat(In(n.slice(c+h[1],u))):s+="^".repeat(x),s+=`
`}return s}function An(t,e){let s="",n=null,r=0,i=()=>{r>3&&(s+=`  [Previous line repeated ${r-3} more time${r-3>1?"s":""}]
`)};for(let o of e){let l=`${o.code.file}:${o.pos[0]}:${o.code.name}`;l!==n&&(i(),n=l,r=0),r++,!(r>3)&&(s+=Gc(t,o))}return i(),s}var St=t=>{if(t.sy)return Vc(t);let e=t.cls,s;try{s=Me(t)}catch{s="<exception str() failed>"}s+=zc(t);let n=(["builtins","__main__"].includes(e.mod)?"":e.mod+".")+e.qual,r=(s?`${n}: ${s}`:n)+`
`;if(t.notes)for(let i of t.notes.a)r+=Me(i)+`
`;return r};function Vc(t){let e=t.sy,s=`  File "${e.file}", line ${e.l}
`;if(e.text!=null&&e.text.trim()){let n=e.text.length-e.text.trimStart().length,r=e.text.trim();s+=`    ${r}
`;let i=e.c-n,o=e.el===e.l?e.ec-n:r.length;i>=0&&e.ec!==-1&&(o<=i&&(o=i+1),s+="    "+" ".repeat(In(e.text.slice(n,n+i))+Math.max(0,i-(e.text.length-n)))+"^".repeat(Math.max(1,o-i))+`
`)}return s+`${t.cls.name}: ${t.args[0]}
`}function ns(t,e,{chain:s=!0,seen:n=new Set}={}){let r="";n.add(e),s&&(e.cause&&!n.has(e.cause)?r+=ns(t,e.cause,{seen:n})+`
The above exception was the direct cause of the following exception:

`:e.ctx&&!e.sup&&!e.cause&&!n.has(e.ctx)&&(r+=ns(t,e.ctx,{seen:n})+`
During handling of the above exception, another exception occurred:

`));let i=(e.tb??[]).filter(o=>!o.code.hide);return i.length&&(r+=`Traceback (most recent call last):
`+An(t,i)),r+St(e)}var pr=(t,e,s)=>{let n=s.replace(/\r\n?/g,`
`).split(`
`),r=xe(t.kind??"SyntaxError",t.message);return r.sy={file:e,l:t.l,c:t.c,el:t.el,ec:t.ec,text:n[t.l-1]??null,more:!!t.more},new U(r)};function $t(t,e,{mode:s="exec",repl:n=!1,hide:r=!1,warn:i}={}){if(t.includes("\0"))throw pr(new et("source code cannot contain null bytes",1,0),e,t.replace(/\0/g," "));t.charCodeAt(0)===65279&&(t=t.slice(1));let o;try{o=_l(Cs(t,{mode:s}),e,{repl:n,lines:t.replace(/\r\n?/g,`
`).split(`
`)})}catch(l){throw l instanceof et?pr(l,e,t):l instanceof RangeError?pr(new et("too many nested parentheses",1,0),e,t):l}if(No(o),r){let l=a=>{a.hide=!0;for(let f of a.consts)f instanceof ts&&!f.hide&&l(f)};l(o)}return o.warn?.length&&i?.(o.warn,e,t),o}var Fl=(t,e)=>{let s=[],n=r=>{r instanceof H?s.push(r):r instanceof B?r.a.forEach(n):r instanceof kt&&r.o?.rep?.()==="Union"?r.a.forEach(i=>n(i===null?k.NoneType:i)):r?.asBase?s.push(r.asBase):r instanceof kt?y("TypeError",`${e}() argument 2 cannot be a parameterized generic`):y("TypeError",e==="isinstance"?"isinstance() arg 2 must be a type, a tuple of types, or a union":"issubclass() arg 2 must be a class, a tuple of classes, or a union")};return n(t),s},ql=(t,e)=>{if(Ds(t,e))return!0;if(e.isabc&&e.check)return e.check(t);let s=e.cls!==k.type&&X(e.cls,"__instancecheck__");return s?J(ge.vm.callSync(s,[e,t])):!1},Wc={enumerate:null,zip:null,map:null,filter:null,reversed:null};for(let t of Object.keys(Wc))k[t]=_o(t);var dt={},Qe=(t,e,s,n,r)=>{dt[t]=ie(t,e,s,n,r)},on=(t,e,s,n)=>{dt[t]=at(t,e,s,n)};Qe("abs",1,1,([t])=>{let e=X(_e(t),"__abs__");if(e)return ge.vm.callSync(e,[t]);let s=P(t);if(ue(s))return s<0?qs(0,s):typeof s=="boolean"?+s:s;if(s instanceof fe)return Z(Math.abs(s.v));if(s?.abs)return s.abs();y("TypeError",`bad operand type for abs(): '${R(t)}'`)});for(let[t,e,s]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])Qe(t,1,1,([n])=>{let r=P(n);return ue(r)||(r=ee(n)),typeof r=="boolean"&&(r=+r),(r<0?"-":"")+s+Hr(r,e)});Qe("divmod",2,2,function*([t,e],s,n){if(vt(P(t))&&vt(P(e))){let i=P(t),o=P(e);if(ue(i)&&ue(o))return o==0&&y("ZeroDivisionError","integer division or modulo by zero"),Y(yn(typeof i=="boolean"?+i:i,typeof o=="boolean"?+o:o),tr(typeof i=="boolean"?+i:i,typeof o=="boolean"?+o:o));let l=bt(i),a=bt(o);return a===0&&y("ZeroDivisionError","float divmod()"),Y(Z(Vr(l,a)),Z(sr(l,a)))}let r=X(_e(t),"__divmod__");return r?yield*n.callG(r,[t,e]):(_e(t).native&&_e(e).native&&y("TypeError",`unsupported operand type(s) for divmod(): '${R(t)}' and '${R(e)}'`),Y(yield*ss(n,4,t,e),yield*ss(n,5,t,e)))});on("pow","base exp mod=None",function*([t,e,s],n){return s!==null?([t,e,s].every(r=>ue(P(r)))||y("TypeError","pow() 3rd argument not allowed unless all arguments are integers"),Gr(P(t),P(e),P(s))):yield*ss(n,6,t,e)});on("round","number ndigits=None",([t,e])=>{let s=X(_e(t),"__round__");if(s)return ge.vm.callSync(s,e===null?[t]:[t,e]);let n=P(t);if(ue(n))return e===null?typeof n=="boolean"?+n:n:tl(typeof n=="boolean"?+n:n,ee(e));if(n instanceof fe)return e===null?sl(n.v):Z(el(n.v,ee(e)));y("TypeError",`type ${R(t)} doesn't define __round__ method`)});on("sum","iterable / start=0",function*([t,e],s){typeof P(e)=="string"&&y("TypeError","sum() can't sum strings [use ''.join(seq) instead]");let n=yield*s.toArr(t),r=0;if(typeof e=="number")for(;r<n.length&&typeof n[r]=="number";r++)e=Fs(e,n[r]);if(vt(e)&&typeof e!="boolean"&&n[r]instanceof fe||e instanceof fe){let i=bt(e),o=0;for(;r<n.length;r++){let l=n[r];if(!(l instanceof fe)&&typeof l!="number")break;let a=l instanceof fe?l.v:l,f=i+a;Math.abs(i)>=Math.abs(a)?o+=i-f+a:o+=a-f+i,i=f}o&&Number.isFinite(o)&&(i+=o),e=Z(i)}for(;r<n.length;r++)e=yield*ss(s,0,e,n[r]),(r&4095)===4095&&(yield Vs);return e});var Dl=(t,e)=>{dt[t]=ie(t,0,1/0,function*(s,n,r){let i=null,o;for(let[c,u]of n?.items()??[])c==="key"?i=u:c==="default"?o=u:y("TypeError",`${t}() got an unexpected keyword argument '${c}'`);s.length||y("TypeError",`${t} expected at least 1 argument, got 0`),s.length>1&&o!==void 0&&y("TypeError",`Cannot specify a default for ${t}() with multiple positional arguments`);let l=s.length===1?yield*r.toArr(s[0]):s;if(!l.length){if(o!==void 0)return o;y("ValueError",`${t}() iterable argument is empty`)}let a=l[0],f=i===null?a:yield*r.callG(i,[a]);for(let c=1;c<l.length;c++){let u=i===null?l[c]:yield*r.callG(i,[l[c]]);J(Ct(e,u,f))&&(a=l[c],f=u)}return a},{kw:!0})};Dl("max",">");Dl("min","<");Qe("chr",1,1,([t])=>{let e=ee(t);return(e<0||e>1114111)&&y("ValueError","chr() arg not in range(0x110000)"),String.fromCodePoint(e)});Qe("ord",1,1,([t])=>{let e=P(t);if(typeof e=="string"){let s=zs(e);return s.length!==1&&y("TypeError",`ord() expected a character, but string of length ${s.length} found`),e.codePointAt(0)}if(e instanceof G||e instanceof pe)return e.b.length!==1&&y("TypeError",`ord() expected a character, but string of length ${e.b.length} found`),e.b[0];y("TypeError",`ord() expected string of length 1, but ${R(t)} found`)});Qe("repr",1,1,([t])=>V(t));Qe("ascii",1,1,([t])=>En(t));Qe("format",1,2,([t,e=""])=>(typeof P(e)!="string"&&y("TypeError",`format() argument 2 must be str, not ${R(e)}`),_s(t,P(e))));Qe("len",1,1,([t])=>{let e=Gs(t);return e===void 0&&y("TypeError",`object of type '${R(t)}' has no len()`),e});Qe("id",1,1,([t])=>Js(t));Qe("hash",1,1,([t])=>Is(t));Qe("callable",1,1,([t])=>t instanceof Se||t instanceof $e||t instanceof Ae||t instanceof H||!!(t!==null&&typeof t=="object"&&(X(t.cls,"__call__")||t.call)));Qe("isinstance",2,2,([t,e])=>Fl(e,"isinstance").some(s=>ql(t,s)));Qe("issubclass",2,2,([t,e])=>(t instanceof H||y("TypeError","issubclass() arg 1 must be a class"),Fl(e,"issubclass").some(s=>Oe(t,s)||!!(s.isabc&&s.subcheck?.(t)))));var di=(t,e)=>{let s=P(t);return typeof s!="string"&&y("TypeError",e==="getattr"||e==="hasattr"?`attribute name must be string, not '${R(t)}'`:`attribute name must be string, not '${R(t)}'`),s};Qe("getattr",2,3,([t,e,s],n,r)=>r.getattr(t,di(e,"getattr"),s));Qe("hasattr",2,2,([t,e],s,n)=>n.getattr(t,di(e,"hasattr"),F)!==F);Qe("setattr",3,3,([t,e,s],n,r)=>(r.setattr(t,di(e),s)!==null&&r.callSync(...r.tail),null));Qe("delattr",2,2,([t,e],s,n)=>(n.delattr(t,di(e))!==null&&n.callSync(...n.tail),null));var ms=t=>{let e=t.th.f;for(;e&&!e.code;)e=e.back;return e},gs=t=>{if(!t.L||!t.code.vars.length&&!t.code.cells.length)return t.N??t.G;if(t.N)return t.N;let e=new D;return t.code.vars.forEach((s,n)=>{t.L[n]!==void 0&&!/^\.\d/.test(s)&&e.set(s,t.L[n])}),t.code.cells.forEach((s,n)=>{let r=t.C?.[n]?.v;r!==void 0&&s!=="__class__"&&e.set(s,r)}),e};Qe("dir",0,1,(t,e,s)=>{if(!t.length)return ne(gs(ms(s)).keys().sort());let n=X(_e(t[0]),"__dir__");if(n)return ne(s.arr(s.callSync(n,[t[0]])).slice().sort());let r=rn(t[0]).filter(i=>typeof i=="string");for(let i of["__init__","__new__","__repr__","__str__","__eq__","__hash__"])!(t[0]instanceof Ue)&&!r.includes(i)&&r.push(i);return ne(r.sort())});Qe("vars",0,1,(t,e,s)=>{if(!t.length)return gs(ms(s));let n=t[0];if(n instanceof Ue||n instanceof H)return n.d;if(n!==null&&typeof n=="object"&&(!n.cls.native||n.d)&&!n.cls.slots)return n.d??=new D;y("TypeError","vars() argument must have __dict__ attribute")});Qe("globals",0,0,(t,e,s)=>ms(s).G);Qe("locals",0,0,(t,e,s)=>gs(ms(s)));Qe("iter",1,2,([t,e],s,n)=>{if(e===void 0)return n.iter(t);let r=!1;return new Te(function*(){if(r)return F;let i=yield*n.callG(t,[]);return Fe(i,e)?(r=!0,F):i},"callable_iterator",!0)});Qe("next",1,2,function*([t,e],s,n){n.stopv=null;let r=yield*n.next(t);if(r===F){if(e!==void 0)return e;let i=t instanceof Ot?t.ret:null;throw t instanceof Ot&&(t.ret=null),new U(i!=null?xe("StopIteration",i):xe("StopIteration"))}return r});k.enumerate.make=at("enumerate","iterable start=0",([t,e],s)=>{let n=s.iter(t),r=ue(e)?e:ee(e);return zl(n)?new Te(()=>{let i=n.nx();if(i===F)return F;let o=Y(r,i);return r=Fs(r,1),o},"enumerate"):new Te(function*(){let i=yield*s.next(n);if(i===F)return F;let o=Y(r,i);return r=Fs(r,1),o},"enumerate",!0)});var zl=t=>t instanceof Te&&!t.gen;k.zip.make=ie("zip",0,1/0,(t,e,s)=>{let n=e?.get("strict");for(let l of e?.keys()??[])l!=="strict"&&y("TypeError",`zip() got an unexpected keyword argument '${l}'`);let r=t.map((l,a)=>{try{return s.iter(l)}catch(f){throw f instanceof U&&Oe(f.exc.cls,k.TypeError)&&_e(l).native&&y("TypeError",`'${R(l)}' object is not iterable`),f}});if(!r.length)return new Te(()=>F,"zip");let i=!1,o=n!==void 0&&J(n);return r.every(zl)&&!o?new Te(()=>{if(i)return F;let l=[];for(let a of r){let f=a.nx();if(f===F)return i=!0,F;l.push(f)}return new B(l)},"zip"):new Te(function*(){if(i)return F;let l=[];for(let a=0;a<r.length;a++){let f=yield*s.next(r[a]);if(f===F){if(i=!0,o){a&&y("ValueError",`zip() argument ${a+1} is shorter than argument${a>1?"s 1-"+a:" 1"}`);for(let c=1;c<r.length;c++)(yield*s.next(r[c]))!==F&&y("ValueError",`zip() argument ${c+1} is longer than argument${c>1?"s 1-"+c:" 1"}`)}return F}l.push(f)}return new B(l)},"zip",!0)},{kw:!0});k.map.make=ie("map",0,1/0,(t,e,s)=>{t.length<2&&y("TypeError","map() must have at least two arguments.");let[n,...r]=t,i=r.map(l=>s.iter(l)),o=!1;return new Te(function*(){if(o)return F;let l=[];for(let a of i){let f=yield*s.next(a);if(f===F)return o=!0,F;l.push(f)}return yield*s.callG(n,l)},"map",!0)});k.filter.make=ie("filter",2,2,([t,e],s,n)=>{let r=n.iter(e);return new Te(function*(){for(;;){let i=yield*n.next(r);if(i===F)return F;if(J(t===null?i:yield*n.callG(t,[i])))return i}},"filter",!0)});k.reversed.make=ie("reversed",1,1,([t],e,s)=>{let n=X(_e(t),"__reversed__");return n?s.callSync(n,[t]):fi(t)});Qe("all",1,1,function*([t],e,s){let n=Bt(t);if(n){for(let i of n)if(!J(i))return!1;return!0}let r=s.iter(t);for(;;){let i=yield*s.next(r);if(i===F)return!0;if(!J(i))return!1}});Qe("any",1,1,function*([t],e,s){let n=Bt(t);if(n){for(let i of n)if(J(i))return!0;return!1}let r=s.iter(t);for(;;){let i=yield*s.next(r);if(i===F)return!1;if(J(i))return!0}});dt.sorted=ie("sorted",1,1,function*([t],e,s){let n=null,r=!1;for(let[i,o]of e?.items()??[])i==="key"?n=o:i==="reverse"?r=J(o):y("TypeError",`sort() got an unexpected keyword argument '${i}'`);return ne(yield*Ao(s,yield*s.toArr(t),n,r))},{kw:!0});dt.print=ie("print",0,1/0,function*(t,e,s){let n=" ",r=`
`,i=null,o=!1;if(e)for(let[f,c]of e.items())f==="sep"||f==="end"?(c!==null&&typeof P(c)!="string"&&y("TypeError",`${f} must be None or a string, not ${R(c)}`),c!==null&&(f==="sep"?n=P(c):r=P(c))):f==="file"?i=c:f==="flush"?o=J(c):y("TypeError",`'${f}' is an invalid keyword argument for print()`);let l="";for(let f=0;f<t.length;f++)l+=(f?n:"")+Me(t[f]);l+=r;let a=i??s.host.sys?.d.get("stdout")??null;return a===null||(a.put?(a.put(l),o&&a.flush?.()):(yield*s.callG(s.getattr(a,"write"),[l]),o&&(yield*s.callG(s.getattr(a,"flush"),[])))),null},{kw:!0});Qe("input",0,1,function*([t],e,s){let n=s.host.sys.d.get("stdin");if(n?.askLine){let i=yield*n.askLine(t===void 0?"":Me(t),s);return i===null&&y("EOFError","EOF when reading a line"),i}t!==void 0&&(yield*s.callG(dt.print,[t],D.of({end:""})));let r=P(yield*s.callG(s.getattr(n,"readline"),[]));return r||y("EOFError","EOF when reading a line"),r.replace(/\n$/,"")});var Ss=function*(t,e,s,n){let r=new Qs(e,s);return r.N=n===s?null:n,s.has("__builtins__")||s.set("__builtins__",t.biMod),r.L=[],e.cells?.length&&(r.C=e.cells.map(()=>new Xs(void 0))),yield new As(r)};var Ul=(t,e,s,n)=>{let r=ms(t);return e===null?[r.G,s??gs(r)]:(e instanceof D||y("TypeError",`${n}() globals must be a dict, not ${R(e)}`),s!==null&&!(s instanceof D)&&y("TypeError","locals must be a mapping"),[e,s??e])};on("eval","source globals=None locals=None /",function*([t,e,s],n){let[r,i]=Ul(n,e,s,"eval"),o=t;if(!(t instanceof ts)){let l=t instanceof G?new TextDecoder().decode(t.b):P(t);typeof l!="string"&&y("TypeError","eval() arg 1 must be a string, bytes or code object"),o=$t(l.replace(/^[ \t]+/,""),"<string>",{mode:"eval"})}return yield*Ss(n,o,r,i)});on("exec","source globals=None locals=None /",function*([t,e,s],n){let[r,i]=Ul(n,e,s,"exec"),o=t;if(!(t instanceof ts)){let l=t instanceof G?new TextDecoder().decode(t.b):P(t);typeof l!="string"&&y("TypeError","exec() arg 1 must be a string, bytes or code object"),o=$t(l,"<string>",{warn:n.host.warn})}return yield*Ss(n,o,r,i),null});on("compile","source filename mode flags=0 dont_inherit=False optimize=-1",([t,e,s])=>{let n=t instanceof G?new TextDecoder().decode(t.b):P(t);return typeof n!="string"&&y("TypeError","compile() arg 1 must be a string, bytes or AST object"),["exec","eval","single"].includes(s)||y("ValueError","compile() mode must be 'exec', 'eval' or 'single'"),$t(n,Me(e),{mode:s==="eval"?"eval":"exec",repl:s==="single"})});dt.__import__=at("__import__","name globals=None locals=None fromlist=None level=0",function*([t,,,e,s],n){return yield*n.importG(Me(t),s,e===null?null:n.arr(e),ms(n).G)});k.super.make=ie("super",0,2,(t,e,s)=>{if(t.length)return new hs(t[0],t[1]??null);let n=ms(s),r=n?.code.cells?.indexOf("__class__")??-1;(!n||!n.code.argc)&&y("RuntimeError","super(): no arguments"),r<0&&y("RuntimeError","super(): __class__ cell not found");let i=n.C[r].v;i===void 0&&y("RuntimeError","super(): empty __class__ cell");let o=n.L[0];if(o===void 0||n.code.cellargs?.some(l=>l[0]===0)){let l=n.code.cells.indexOf(n.code.vars[0]);l>=0&&(o=n.C[l].v)}return new hs(i,o)});k.type.make3=function*(t,e,s){let[n,r,i]=e;typeof P(n)!="string"&&y("TypeError",`type.__new__() argument 1 must be str, not ${R(n)}`),r instanceof B||y("TypeError",`type.__new__() argument 2 must be tuple, not ${R(r)}`),i instanceof D||y("TypeError",`type.__new__() argument 3 must be dict, not ${R(i)}`);let o=t.mkclass(k.type,P(n),r.a.length?r.a:[k.object],i);return i.has("__module__")||(o.mod=ms(t).G.get("__name__")??"builtins"),yield*t.finish(o,s),o};Qe("breakpoint",0,1/0,function*(t,e,s){return s.host.breakpoint?yield*s.host.breakpoint(s,ms(s)):null},{kw:!0});on("help","request=None",function*([t],e){let s=e.host.help?e.host.help(e,t):"";return yield*e.host.page?.(s)??null});var Bl=t=>{let e=new he(new H("Quitter",[k.object],{native:!0,mod:"_sitebuiltins"}));return e.rep=()=>`Use ${t}() or Ctrl-D (i.e. EOF) to exit`,e.call=ie(t,0,1,([s])=>{throw new U(xe("SystemExit",s??null))}),e};dt.exit=Bl("exit");dt.quit=Bl("quit");var Co=(t,e)=>{let s=new he(new H("_Printer",[k.object],{native:!0,mod:"_sitebuiltins"}));return s.rep=()=>e,s.call=ie(t,0,0,(n,r,i)=>(i.host.out(e+`
`),null)),s};dt.credits=Co("credits",`    Python is made by its community and the Python Software Foundation. See www.python.org.
    This one is a simulator, written for Shell School.`);dt.copyright=Co("copyright",`Python: copyright (c) the Python Software Foundation.
This simulator: Shell School.`);dt.license=Co("license","Type license() to see the full license text");k.memoryview=Object.assign(new H("memoryview",[k.object],{native:!0}),{make:ie("memoryview",1,1,([t])=>(t instanceof G||t instanceof pe||y("TypeError",`memoryview: a bytes-like object is required, not '${R(t)}'`),new G(t.b)))});k.complex=Object.assign(new H("complex",[k.object],{native:!0}),{make:ie("complex",0,2,()=>y("ValueError","complex numbers are not part of this simulation"))});function Gl(){let t=new D;for(let[e,s]of Object.entries(dt))t.set(e,s);for(let e of["int","float","str","bytes","bytearray","list","tuple","dict","set","frozenset","range","slice","bool","type","object","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview","complex"])t.set(e,k[e]);for(let e of Jr)t.set(e,k[e]);return t.set("IOError",k.OSError),t.set("EnvironmentError",k.OSError),t.set("None",null),t.set("True",!0),t.set("False",!1),t.set("Ellipsis",kn),t.set("NotImplemented",yt),t.set("__debug__",!0),t.set("__name__","builtins"),t}var be=(t,e={},s=null)=>{let n=new Ue(t);return n.d.set("__doc__",s),pi(n,e),n},pi=(t,e)=>{for(let[s,n]of Object.entries(e))n instanceof $e&&!n.owner&&!n.mod&&(n.mod=t.name),n instanceof H&&n.mod==="builtins"&&!k[n.name]&&(n.mod=t.name),t.d.set(s,n);return t},ve=t=>Object.fromEntries(Object.entries(t).map(([e,s])=>[e,Array.isArray(s)?at(e,s[0],s[1],s[2]):s]));function qe(t,e,{make:s,m:n={},get:r={},set:i={},base:o=k.object,free:l,stat:a={}}={}){let f=new H(t,[o],{native:!1,mod:e,alloc:null});f.kit=!0,s&&(f.make=at(t,s[0],s[1],s[2]));for(let[c,u]of Object.entries(n)){let h=at(c,"self "+u[0],u[1],u[2]);h.owner=f,f.d.set(c,h)}for(let[c,u]of Object.entries(a)){let h=at(c,u[0],u[1],u[2]);h.stat=!0,h.owner=f,f.d.set(c,h)}return f.gs=r,f.ss=i,f.free=l,f}var Ge=(t,e={})=>{let s=new he(t);return t.free&&(s.free=!0),Object.assign(s,e)},Lt=(t,e,s=k.Exception)=>new H(t,[s],{native:!0,mod:e,alloc:s.alloc}),hr=t=>D.of(t);function Xt(t,e,s,n={}){let r=new H(t,[k.tuple],{native:!0,mod:e,alloc:null});return r.gs={...Object.fromEntries(s.map((i,o)=>[i,l=>l.a[o]])),...n},r.d.set("_fields",new B(s)),(i,o={})=>{let l=new B(i);return l.cls=r,Object.assign(l,o),l.rep=null,Object.defineProperty(l,"rep",{value:o.rep??(()=>`${e==="builtins"?"":e+"."}${t}(${s.slice(0,o.show??99).map((a,f)=>`${a}=${Vl(i[f])}`).join(", ")})`)}),l}}var Vl=String,Wl=t=>{Vl=t},Rt=(t,e)=>(t.exc.tb=[...e.map(([s,n,r,i,o,l])=>{let a=o===void 0?0:i.indexOf(o);return{code:{file:s[0]==="<"?s:"/usr/lib/python3.12/"+s,name:r,src:i?Object.assign([],{[n-1]:"    "+i}):null,vars:[],cells:[],first:n},pos:o===void 0?[n,4,n,4+(i??"").length]:[n,4+a,n,4+a+(l??o).length]}}),...t.exc.tb??[]],t);var an=Lt("UnsupportedOperation","io",k.OSError);an.bases.push(k.ValueError);an.mro.splice(2,0);an.mro=[an,k.OSError,k.ValueError,k.Exception,k.BaseException,k.object];var On=t=>{let e=k.Exception.alloc(an,[t]);throw new U(e)},_r=(t,e,s="expected str, bytes or os.PathLike object, not ")=>{let n=P(t);if(typeof n=="string")return n;if(t instanceof G)return Ts(t.b);let r=t!==null&&typeof t=="object"&&e?e.getattr(t,"__fspath__",F):F;if(r!==F)return _r(e.callSync(r,[]),e);y("TypeError",s+R(t))},Ws=(t,e,s)=>{try{return t()}catch(n){throw n instanceof Pt&&We(n.code,e,s),n}},mi=t=>{if(t instanceof G||t instanceof pe)return t.b;y("TypeError",`a bytes-like object is required, not '${R(t)}'`)},gi=t=>{let e=!1;for(let n=0;n<t.length;n++)if(t[n]===0){e=!0;break}if(!e)try{return{data:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0}).decode(t),bin:!1}}catch{}let s="";for(let n=0;n<t.length;n+=8192)s+=String.fromCharCode(...t.subarray(n,n+8192));return{data:s,bin:!0}},Fo=t=>{let e=t.dyn?t.dyn():t.data;return t.bin?Ma({...t,data:e}):new TextEncoder().encode(e)},qt=t=>{t.closed&&y("ValueError","I/O operation on closed file.")};function Kl(t){!t.node||t.dirty||t.node.dyn||t.node.data!==t.raw&&(t.raw=t.node.data,t.s=Hl(t))}function Hl(t){let e=t.node,s=e.dyn?e.dyn():e.data,n=!e.bin&&/^utf-?8$/i.test(t.enc)?s:Ts(Fo(e),t.enc,t.errors);return t.nl===null&&n.includes("\r")&&(n=n.replace(/\r\n?/g,`
`)),n}function Xl(t,e){if(qt(t),t.w||On("not writable"),t.nl===`\r
`&&(e=e.replace(/\n/g,`\r
`)),/^utf-?8$/i.test(t.enc)?/[\ud800-\udfff]/.test(e)&&Ft(e,"utf-8",t.errors):Ft(e,t.enc,t.errors),t.sink){t.sink(e);return}t.app&&(t.p=t.s.length),t.s=t.p===t.s.length?t.s+e:t.s.slice(0,t.p)+e+t.s.slice(t.p+e.length),t.p+=e.length,t.dirty=!0,t.add=(t.add??"")+e,(t.lb&&e.includes(`
`)||t.add.length>8192)&&t.flush()}function Kc(t){if(!(!t.dirty||!t.node&&!t.path)){if(t.app&&t.host){let e=t.add??"";e&&t.host.save(t.path,e,{append:!0,node:t.node,enc:t.enc,shown:t.name})}else t.host?.save(t.path,t.s,{node:t.node,enc:t.enc,shown:t.name});t.dirty=!1,t.add="",t.node&&(t.raw=t.node.data)}}var _i=(t,e)=>{qt(t),t[e]||On(e==="r"?"not readable":"not writable")},Ro=t=>{_i(t,"r");let e=t.s.indexOf(`
`,t.p);e<0&&(Kl(t),e=t.s.indexOf(`
`,t.p));let s=e<0?t.s.slice(t.p):t.s.slice(t.p,e+1);return t.p+=s.length,s},Mo=function*(t,e){let s=[];if(t.tty){for(;;){let n=yield*t.askLine("",e);if(n===null)break;s.push(n+`
`)}return s}for(;;){let n=Ro(t);if(!n)break;s.push(n)}return s},Jl={close:["",([t],e)=>(t.closed||(t.flush?.(),t.closed=!0,e.host.files?.delete(t)),null)],flush:["",([t])=>(qt(t),t.flush?.(),null)],readable:["",([t])=>!!t.r],writable:["",([t])=>!!t.w],seekable:["",([t])=>!t.sink&&!t.tty],isatty:["",([t])=>!!t.tty],fileno:["",([t])=>(t.fd===void 0&&On("fileno"),t.fd)],__enter__:["",([t])=>(qt(t),t)],__exit__:["*a",([t],e)=>(t.closed||(t.flush?.(),t.closed=!0,e.host.files?.delete(t)),null)],__iter__:["",([t])=>(qt(t),t)],tell:["",([t])=>(qt(t),t.bytes?t.p:t.p===0?0:new TextEncoder().encode(t.s.slice(0,t.p)).length)]},Yl=["offset whence=0 /",([t,e,s])=>{qt(t);let n=t.bytes?t.b.length:t.s.length;return!t.bytes&&s!==0&&e!==0&&On(`can't do nonzero ${s===1?"cur":"end"}-relative seeks`),s===0&&e<0&&y("ValueError",`negative seek value ${e}`),t.p=s===0?ee(e):s===1?t.p+ee(e):n+ee(e),t.p=Math.max(0,t.bytes?t.p:Math.min(n,t.p)),t.p}],Zl={...Jl,seek:Yl,read:["size=-1 /",function*([t,e],s){if(_i(t,"r"),t.tty)return(yield*Mo(t,s)).join("");if(e===null||e<0){Kl(t);let i=t.s.slice(t.p);return t.p=t.s.length,i}let n=t.p+ee(e);/[\ud800-\udfff]/.test(t.s.slice(t.p,n))&&(n=t.p+[...t.s.slice(t.p)].slice(0,ee(e)).join("").length);let r=t.s.slice(t.p,n);return t.p+=r.length,r}],readline:["size=-1 /",function*([t,e],s){if(qt(t),t.tty){let i=yield*t.askLine("",s);return i===null?"":i+`
`}let n=t.p,r=Ro(t);return e>=0&&r.length>e?(t.p=n+e,r.slice(0,e)):r}],readlines:["hint=-1 /",function*([t],e){return _i(t,"r"),ne(yield*Mo(t,e))}],__next__:["",function*([t],e){if(t.tty){let n=yield*t.askLine("",e);return n===null&&y("StopIteration"),n+`
`}let s=Ro(t);return s||y("StopIteration"),s}],write:["s /",([t,e])=>{let s=P(e);return typeof s!="string"&&y("TypeError",`write() argument must be str, not ${R(e)}`),t.put(s),[...s].length===s.length?s.length:[...s].length}],writelines:["lines /",function*([t,e],s){for(let n of yield*s.toArr(e))typeof P(n)!="string"&&y("TypeError",`write() argument must be str, not ${R(n)}`),t.put(P(n));return null}],truncate:["size=None /",([t,e])=>(_i(t,"w"),t.s=t.s.slice(0,e??t.p),t.dirty=!0,t.app=!1,t.flush?.(),t.s.length)],reconfigure:["**kw",()=>null],detach:["",([t])=>t]},Cn=qe("TextIOWrapper","_io",{m:Zl,get:{closed:t=>!!t.closed,name:t=>t.name??y("AttributeError","'_io.TextIOWrapper' object has no attribute 'name'"),mode:t=>t.mode,encoding:t=>t.enc.replace(/^utf8$/i,"utf-8"),errors:t=>t.errors,newlines:()=>null,buffer:t=>Hc(t),line_buffering:t=>!!t.lb}}),Hc=t=>t.buf??=Ge(gr,{bytes:!0,b:new Uint8Array(0),p:0,r:t.r,w:t.w,name:t.name,mode:"wb",fd:t.fd,lazy:t,sinkB:t.w?e=>t.put(Ts(e,"utf-8","replace")):null}),Ql=(t,e)=>{if(qt(t),t.w||On("write"),t.sinkB){t.sinkB(e);return}t.app&&(t.p=t.b.length);let s=Math.max(t.b.length,t.p+e.length);if(s>2e8&&y("MemoryError",""),s>t.b.length||t.shared){let n=new Uint8Array(s);n.set(t.b),t.b=n,t.shared=!1}t.b.set(e,t.p),t.p+=e.length,t.dirty=!0},Xc=t=>{!t.dirty||!t.path||(t.host?.save(t.path,t.b,{node:t.node,bytes:!0,shown:t.name}),t.dirty=!1)},Lo=t=>{let e=t.p;for(;e<t.b.length&&t.b[e]!==10;)e++;let s=t.b.slice(t.p,Math.min(t.b.length,e+1));return t.p+=s.length,s},hi=function*(t,e){if(t.lazy&&!t.lazy.w&&!t.got){t.got=!0;let s=t.lazy.tty?(yield*Mo(t.lazy,e)).join(""):t.lazy.s.slice(t.lazy.p);t.b=t.lazy.rawB??Ft(s)}},ln={...Jl,seek:Yl,read:["size=-1 /",function*([t,e],s){qt(t),t.r||On("read"),yield*hi(t,s);let n=t.b.slice(t.p,e===null||e<0?void 0:t.p+ee(e));return t.p+=n.length,new G(n)}],readline:["size=-1 /",function*([t],e){return qt(t),yield*hi(t,e),new G(Lo(t))}],readlines:["hint=-1 /",function*([t],e){yield*hi(t,e);let s=[];for(;;){let n=Lo(t);if(!n.length)break;s.push(new G(n))}return ne(s)}],__next__:["",function*([t],e){qt(t),yield*hi(t,e);let s=Lo(t);return s.length||y("StopIteration"),new G(s)}],write:["b /",([t,e])=>{typeof P(e)=="string"&&y("TypeError","a bytes-like object is required, not 'str'");let s=mi(e);return t.putB(s),s.length}],writelines:["lines",([t,e],s)=>{for(let n of s.arr(e))t.putB(mi(n));return null}],readinto:["b",([t,e])=>{let s=t.b.slice(t.p,t.p+e.b.length);return e.b.set(s),t.p+=s.length,s.length}],truncate:["size=None",([t,e])=>(t.b=t.b.slice(0,e??t.p),t.dirty=!0,t.flush?.(),t.b.length)]};ln.read1=ln.read;ln.peek=["n=0",([t])=>new G(t.b.slice(t.p,t.p+8192))];var qo={closed:t=>!!t.closed,name:t=>t.name,mode:t=>t.mode,raw:t=>t},mr=qe("BufferedReader","_io",{m:ln,get:qo}),bi=qe("BufferedWriter","_io",{m:ln,get:qo}),gr=qe("BufferedRandom","_io",{m:ln,get:qo}),ef={...Zl,__init__:["initial_value='' newline=None",([t,e])=>(e&&(t.s=P(e),t.p=0),null)],getvalue:["",([t])=>(qt(t),t.s)]};delete ef.fileno;var yi=qe("StringIO","_io",{m:ef,get:{closed:t=>!!t.closed},make:["initial_value='' newline='\\n'",([t])=>{let e=Ge(yi,{s:t===null?"":P(t),p:0,r:!0,w:!0,enc:"utf-8",errors:"surrogatepass",nl:`
`});return e.put=s=>{qt(e),e.s=e.s.slice(0,e.p)+s+e.s.slice(e.p+s.length),e.p+=s.length},e}]}),Do=qe("BytesIO","_io",{free:!0,m:{...ln,__init__:["initial_bytes=None",([t,e])=>(e!==null&&(t.b=Uint8Array.from(mi(e)),t.p=0),null)],getvalue:["",([t])=>(qt(t),new G(t.b.slice()))],getbuffer:["",([t])=>new G(t.b)]},get:{closed:t=>!!t.closed},make:["initial_bytes=None",([t])=>{let e=Ge(Do,{bytes:!0,b:t===null?new Uint8Array(0):Uint8Array.from(mi(t)),p:0,r:!0,w:!0});return e.putB=s=>Ql(e,s),e}]});for(let t of[Cn,mr,bi,gr])t.d.set("__del__",t.d.get("close"));function xi(t,e,s,{sink:n,text:r=null,tty:i=!1,askLine:o=null,rawB:l=null}){let a=Ge(Cn,{name:`<${e}>`,fd:s,enc:"utf-8",errors:e==="stderr"?"backslashreplace":"strict",nl:null,mode:e==="stdin"?"r":"w",s:r??"",p:0,r:e==="stdin",w:e!=="stdin",sink:n,tty:i,lb:i,rawB:l});return a.put=f=>Xl(a,f),a.flush=()=>t.flushOut?.(),o&&(a.askLine=o),a.rep=()=>`<_io.TextIOWrapper name='<${e}>' mode='${a.mode}' encoding='utf-8'>`,a}function tf(t,e){let[s,n,,r,i,o]=e,l=t.host;if(ue(s)){let E={0:"stdin",1:"stdout",2:"stderr"}[s];if(E)return l.sys.d.get(E);We("EBADF")}let a=s instanceof he&&s.cls.name.endsWith("Path")?_r(s,t):typeof P(s)=="string"?P(s):_r(s,t);typeof n!="string"&&y("TypeError",`open() argument 'mode' must be str, not ${R(n)}`);let f=new Set(n);([...n].some(E=>!"rwxabt+".includes(E))||f.size!==n.length)&&y("ValueError",`invalid mode: '${n}'`);let c=[..."rwxa"].filter(E=>f.has(E));c.length!==1&&y("ValueError",c.length?"must have exactly one of create/read/write/append mode":"Must have exactly one of create/read/write/append mode and at most one plus");let u=f.has("b");u&&f.has("t")&&y("ValueError","can't have text and binary mode at once"),u&&r!==null&&y("ValueError","binary mode doesn't take an encoding argument"),u&&i!==null&&y("ValueError","binary mode doesn't take an errors argument"),u&&o!==null&&y("ValueError","binary mode doesn't take a newline argument"),a.includes("\0")&&y("ValueError","embedded null byte"),a===""&&We("ENOENT",""),!u&&r!==null&&Ft("",r);let h=c[0],b=f.has("+");l.reap();let x=l.abs(a),m=l.vfs,d=l.who,p=null,g={};if(Ws(()=>{if(/^\/dev\/(null|zero|u?random|stdin|stdout|stderr|tty)$/.test(x)){g.dev=x.slice(5);return}try{p=m.get(x,{who:d})}catch(E){if(E.code!=="ENOENT")throw E}if(p?.t==="d")throw new Pt("EISDIR",x);if(a.endsWith("/")&&p)throw new Pt("ENOTDIR",x);if(h==="r"){if(!p)throw new Pt("ENOENT",x);if(!m.can(p,"r",d)||b&&!m.can(p,"w",d))throw new Pt("EACCES",x);l.note?.("read",x)}else{if(h==="x"&&p)throw new Pt("EEXIST",x);if(p&&!m.can(p,"w",d))throw new Pt("EACCES",x);(!p||h==="w")&&(p=m.write(x,"",d))}},a),g.dev&&/std|tty/.test(g.dev))return l.sys.d.get(g.dev==="tty"?"stdin":g.dev);if(g.dev&&/random|zero/.test(g.dev))return Ge(mr,{name:s,mode:n,bytes:!0,b:l.random(4096,g.dev==="zero"),p:0,r:!0,w:!1,fd:3});let _={name:s,mode:n,fd:l.fds=(l.fds??2)+1,path:g.dev?null:x,node:p,host:g.dev?null:l,r:h==="r"||b,w:h!=="r"||b,app:h==="a",p:0},w;if(u){let E=p?Fo(p):new Uint8Array(0);w=Ge(b?gr:h==="r"?mr:bi,{..._,bytes:!0,b:E,p:h==="a"?E.length:0}),w.putB=S=>g.dev?null:Ql(w,S),w.flush=()=>Xc(w),w.rep=()=>`<_io.${w.cls.name} name=${V(s)}>`}else{if(w=Ge(Cn,{..._,enc:r??"utf-8",errors:i??"strict",nl:o,raw:p?.data}),w.s="",Object.defineProperty(w,"s",{value:p&&h!=="w"?h==="a"&&!b?p.bin?"":p.data:null:"",writable:!0}),w.s===null)try{w.s=Hl(w)}catch(E){if(!(E instanceof U))throw E;let S=Rt(E,[["<frozen codecs>",322,"decode",null]]),L;Object.defineProperty(w,"s",{get(){if(L===void 0)throw S;return L},set(W){L=W}})}h==="a"&&(w.p=w.s.length),w.put=E=>g.dev?null:Xl(w,E),w.flush=()=>g.dev?null:Kc(w),w.rep=()=>`<_io.TextIOWrapper name=${V(s)} mode='${n}' encoding='${r??"UTF-8"}'>`}return w.w&&l.files.add(w),w}var zo=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Uo=["January","February","March","April","May","June","July","August","September","October","November","December"],rt=(t,e=2,s="0")=>String(t).padStart(e,s);function br(t,e,{us:s=0,z:n="",Z:r="UTC"}={}){let i=new Date(e),o=i.getUTCFullYear(),l=i.getUTCMonth(),a=i.getUTCDate(),f=i.getUTCHours(),c=i.getUTCMinutes(),u=i.getUTCSeconds(),h=i.getUTCDay(),b=Math.floor((Date.UTC(o,l,a)-Date.UTC(o,0,1))/864e5)+1,x=()=>{let m=new Date(Date.UTC(o,l,a));m.setUTCDate(m.getUTCDate()+3-(h+6)%7);let d=Date.UTC(m.getUTCFullYear(),0,4);return[m.getUTCFullYear(),1+Math.round((m-d)/6048e5-(3-(new Date(d).getUTCDay()+6)%7)/7)]};return t.replace(/%([-_0^#]?)([a-zA-Z%])/g,(m,d,p)=>{let g,_=(w,E=2,S="0")=>d==="-"?String(w):rt(w,E,d==="_"?" ":S);switch(p){case"Y":g=String(o);break;case"m":g=_(l+1);break;case"d":g=_(a);break;case"e":g=_(a,2," ");break;case"H":g=_(f);break;case"I":g=_(f%12||12);break;case"k":g=_(f,2," ");break;case"l":g=_(f%12||12,2," ");break;case"M":g=_(c);break;case"S":g=_(u);break;case"f":g=rt(s,6);break;case"y":g=_(o%100);break;case"j":g=_(b,3);break;case"p":g=f<12?"AM":"PM";break;case"a":g=zo[h].slice(0,3);break;case"A":g=zo[h];break;case"b":case"h":g=Uo[l].slice(0,3);break;case"B":g=Uo[l];break;case"w":g=String(h);break;case"u":g=String(h||7);break;case"s":g=String(Math.floor(e/1e3));break;case"n":g=`
`;break;case"t":g="	";break;case"%":g="%";break;case"F":g=`${o}-${rt(l+1)}-${rt(a)}`;break;case"T":g=`${rt(f)}:${rt(c)}:${rt(u)}`;break;case"R":g=`${rt(f)}:${rt(c)}`;break;case"D":case"x":g=`${rt(l+1)}/${rt(a)}/${rt(o%100)}`;break;case"X":g=`${rt(f)}:${rt(c)}:${rt(u)}`;break;case"c":g=`${zo[h].slice(0,3)} ${Uo[l].slice(0,3)} ${rt(a,2," ")} ${rt(f)}:${rt(c)}:${rt(u)} ${o}`;break;case"r":g=`${rt(f%12||12)}:${rt(c)}:${rt(u)} ${f<12?"AM":"PM"}`;break;case"z":g=n;break;case"Z":g=r;break;case"U":g=_(Math.floor((b+6-h)/7));break;case"W":g=_(Math.floor((b+6-(h+6)%7)/7));break;case"V":g=rt(x()[1]);break;case"G":g=String(x()[0]);break;case"C":g=rt(Math.floor(o/100));break;default:return m}return d==="^"?g.toUpperCase():g})}var Ce=t=>{let e=P(t);if(vt(e))return bt(e);let s=X(_e(t),"__float__")??X(_e(t),"__index__");if(s)return Ce(ge.vm.callSync(s,[t]));y("TypeError",`must be real number, not ${R(t)}`)},wi=(t,...e)=>(Number.isNaN(t)&&!e.some(Number.isNaN)&&y("ValueError","math domain error"),!Number.isFinite(t)&&e.every(Number.isFinite)&&y("OverflowError","math range error"),Z(t)),ht={},Ls=t=>{let e=P(t);return ue(e)?typeof e=="boolean"?+e:e:ee(t)};function Yc(t){let e=ye(t);if(e<0n&&y("ValueError","isqrt() argument must be nonnegative"),e<2n)return Number(e);let s=BigInt(Math.floor(Math.sqrt(Number(e))));for(;;){let n=s+e/s>>1n;if(n===s||n===s+1n||n===s-1n){s=n;break}s=n}for(;s*s>e;)s--;for(;(s+1n)*(s+1n)<=e;)s++;return De(s)}var sf=(t,e)=>{for(t=ye(t),e=ye(e),t<0n&&(t=-t),e<0n&&(e=-e);e;)[t,e]=[e,t%e];return De(t)};ht.math=()=>{let t={};for(let n of["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","exp","expm1","cbrt"])t[n]=["x /",([r])=>wi(Math[n](Ce(r)),Ce(r))];let e=(n,r)=>{let i=P(n);if(typeof i=="bigint"){i<=0n&&y("ValueError","math domain error");let l=Math.max(0,js(i)-60);return r(Number(i>>BigInt(l)))+l*r(2)}let o=Ce(n);return o<=0&&y("ValueError","math domain error"),r(o)},s=(n,r)=>["x /",([i])=>{let o=P(i);if(ue(o))return Ls(o);let l=X(_e(i),`__${n}__`);return l?ge.vm.callSync(l,[i]):Ps(r(Ce(i)))}];return be("math",{pi:Z(Math.PI),e:Z(Math.E),tau:Z(2*Math.PI),inf:Z(1/0),nan:Z(NaN),...ve({...t,sqrt:["x /",([n])=>{let r=Ce(n);return r<0&&y("ValueError","math domain error"),Z(Math.sqrt(r))}],floor:s("floor",Math.floor),ceil:s("ceil",Math.ceil),trunc:s("trunc",Math.trunc),fabs:["x /",([n])=>Z(Math.abs(Ce(n)))],pow:["x y /",([n,r])=>wi(Math.pow(Ce(n),Ce(r)),Ce(n),Ce(r))],atan2:["y x /",([n,r])=>Z(Math.atan2(Ce(n),Ce(r)))],hypot:["*a",([n])=>Z(Math.hypot(...n.map(Ce)))],degrees:["x /",([n])=>Z(Ce(n)*180/Math.PI)],radians:["x /",([n])=>Z(Ce(n)*Math.PI/180)],log:["x base=None /",([n,r])=>{let i=e(n,Math.log);if(r===null)return Z(i);let o=e(r,Math.log);return o===0&&y("ZeroDivisionError","float division by zero"),Z(i/o)}],log2:["x /",([n])=>Z(e(n,Math.log2))],log10:["x /",([n])=>Z(e(n,Math.log10))],log1p:["x /",([n])=>wi(Math.log1p(Ce(n)),Ce(n))],isqrt:["n /",([n])=>Yc(Ls(n))],gcd:["*a",([n])=>n.reduce((r,i)=>sf(r,Ls(i)),0)],lcm:["*a",([n])=>n.reduce((r,i)=>{if(i=Ls(i),r==0||i==0)return 0;let o=bn(r,i);return yn(o<0?qs(0,o):o,sf(r,i))},1)],factorial:["x /",([n])=>{n instanceof fe&&y("TypeError","'float' object cannot be interpreted as an integer");let r=Number(Ls(n));r<0&&y("ValueError","factorial() not defined for negative values"),r>2e4&&y("OverflowError","factorial() argument is too big for this simulation");let i=1n;for(let o=2n;o<=BigInt(r);o++)i*=o;return De(i)}],comb:["n k /",([n,r])=>{if(n=ye(Ls(n)),r=ye(Ls(r)),(n<0n||r<0n)&&y("ValueError",`${n<0n?"n":"k"} must be a non-negative integer`),r>n)return 0;r>n-r&&(r=n-r);let i=1n;for(let o=0n;o<r;o++)i=i*(n-o)/(o+1n);return De(i)}],perm:["n k=None /",([n,r])=>{if(n=ye(Ls(n)),r=r===null?n:ye(Ls(r)),r>n)return 0;let i=1n;for(let o=0n;o<r;o++)i*=n-o;return De(i)}],isnan:["x /",([n])=>Number.isNaN(Ce(n))],isinf:["x /",([n])=>{let r=Ce(n);return!Number.isFinite(r)&&!Number.isNaN(r)}],isfinite:["x /",([n])=>Number.isFinite(Ce(n))],isclose:["a b * rel_tol=1e-09 abs_tol=0.0",([n,r,i,o])=>(n=Ce(n),r=Ce(r),i=typeof i=="string"?+i:Ce(i),o=typeof o=="string"?+o:Ce(o),n===r||Number.isFinite(n)&&Number.isFinite(r)&&Math.abs(n-r)<=Math.max(i*Math.max(Math.abs(n),Math.abs(r)),o))],copysign:["x y /",([n,r])=>{let i=Ce(r);return Z(Math.abs(Ce(n))*(i<0||Object.is(i,-0)?-1:1))}],fmod:["x y /",([n,r])=>wi(Ce(n)%Ce(r),Ce(n),Ce(r))],modf:["x /",([n])=>{let r=Ce(n),i=Math.trunc(r);return Y(Z(r-i),Z(i))}],prod:["iterable * start=1",function*([n,r],i){let o=r;for(let l of yield*i.toArr(n))o=yield*ss(i,2,o,l);return o}],fsum:["seq /",([n],r)=>{let i=[];for(let o of r.arr(n)){let l=Ce(o),a=[];for(let f of i){Math.abs(l)<Math.abs(f)&&([l,f]=[f,l]);let c=l+f,u=f-(c-l);u&&a.push(u),l=c}a.push(l),i=a}return Z(i.reduceRight((o,l)=>o+l,0))}],dist:["p q /",([n,r],i)=>{let o=i.arr(n).map(Ce),l=i.arr(r).map(Ce);return Z(Math.hypot(...o.map((a,f)=>a-l[f])))}],frexp:["x /",([n])=>{let r=Ce(n);if(!r)return Y(Z(r),0);let i=Math.floor(Math.log2(Math.abs(r)))+1,o=r/2**i;return Math.abs(o)>=1&&(o/=2,i++),Y(Z(o),i)}],ldexp:["x i /",([n,r])=>Z(Ce(n)*2**Number(r))],ulp:["x /",([n])=>{let r=Math.abs(Ce(n));return Z(r<2**-1022?5e-324:2**(Math.floor(Math.log2(r))-52))}]})})};var rf=Xt("struct_time","time",["tm_year","tm_mon","tm_mday","tm_hour","tm_min","tm_sec","tm_wday","tm_yday","tm_isdst"],{tm_zone:()=>"UTC",tm_gmtoff:()=>0}),nf=t=>{let e=new Date(t);return rf([e.getUTCFullYear(),e.getUTCMonth()+1,e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),(e.getUTCDay()+6)%7,Math.floor((Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())-Date.UTC(e.getUTCFullYear(),0,1))/864e5)+1,0])},Bo=t=>{let e=t.a;return Date.UTC(Number(e[0]),e[1]-1,e[2],e[3],e[4],e[5])};ht.time=(t,e)=>{let s=o=>o==null?e.clock():Ce(o)*1e3,n=o=>De(BigInt(Math.round(o()*1e3))*1000n),r=e.now(),i=function*([o]){let l=Ce(o);return l<0&&y("ValueError","sleep length must be non-negative"),Number.isNaN(l)&&y("ValueError","Invalid value NaN (not a number)"),e.show(!1),yield new He({until:e.now()+l*1e3}),null};return be("time",{timezone:0,altzone:0,daylight:0,tzname:Y("UTC","UTC"),struct_time:rf([1970,1,1,0,0,0,3,1,0]).cls,...ve({time:["",()=>Z(e.clock()/1e3)],time_ns:["",()=>n(()=>e.clock())],perf_counter:["",()=>Z((e.now()+98765)/1e3)],perf_counter_ns:["",()=>n(()=>e.now())],monotonic:["",()=>Z((e.now()+3564720)/1e3)],monotonic_ns:["",()=>n(()=>e.now())],process_time:["",()=>Z((e.now()-r+18)/1e3)],thread_time:["",()=>Z((e.now()-r)/1e3)],sleep:["secs /",i],gmtime:["secs=None /",([o])=>nf(s(o))],localtime:["secs=None /",([o])=>nf(s(o))],mktime:["t /",([o])=>Z(Bo(o)/1e3)],strftime:["format t=None /",([o,l])=>br(o,l===null?e.clock():Bo(l))],ctime:["secs=None /",([o])=>br("%a %b %e %H:%M:%S %Y",s(o))],asctime:["t=None /",([o])=>br("%a %b %e %H:%M:%S %Y",o===null?e.clock():Bo(o))],strptime:["string format=%a",([o,l],a)=>a.callSync(a.getattr(a.callSync(a.getattr(a.callSync(dt.__import__,["datetime"]),"datetime").d.get("strptime").f,[a.getattr(a.modules.get("datetime"),"datetime"),o,l]),"timetuple"),[])],tzset:["",()=>null]})})};var Zc="itertools";var ki=(t,e)=>{let s=null;return new Te(function*(){s??=e();let r=s.next();for(;!r.done&&!r.value?.out;){let i;try{i=yield r.value}catch(o){r=s.throw(o);continue}r=s.next(i)}return r.done?F:r.value.v},t,!0)},pt=t=>({out:!0,v:t});ht.itertools=()=>{let t={},e=(a,f,c)=>{let u=qe(a,Zc,{});return u.make=at(a,f,(h,b)=>{let x=ki(a,()=>c(h,b));return x.cls2=u,Object.defineProperty(x,"cls",{value:u}),x}),t[a]=u,u};e("count","start=0 step=1",function*([a,f],c){let u=a;for(;;)yield pt(u),u=yield*ss(c,0,u,f)}),e("repeat","object times=None",function*([a,f]){if(f===null)for(;;)yield pt(a);for(let c=0;c<f;c++)yield pt(a)}),e("cycle","iterable /",function*([a],f){let c=yield*f.toArr(a);if(c.length)for(;;)for(let u of c)yield pt(u)});let s=function*(a,f){for(let c of a){let u=f.iter(c),h;for(;(h=yield*f.next(u))!==F;)yield pt(h)}},n=e("chain","*iterables",function*([a],f){yield*s(a,f)}),r=at("from_iterable","iterable /",([a],f)=>ki("chain",function*(){let c=f.iter(a),u;for(;(u=yield*f.next(c))!==F;)yield*s([u],f)}));r.stat=!0,n.d.set("from_iterable",r),e("islice","iterable a b=None c=None /",function*([a,f,c,u],h){let b=c===null&&u===null,x=b||f===null?0:ee(f),m=b?f===null?1/0:ee(f):c===null?1/0:ee(c),d=u===null?1:ee(u);(x<0||m<0||d<1)&&y("ValueError","Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.");let p=h.iter(a),g=0,_=x;for(;g<m;){if(_>=m){for(;g<x&&(yield*h.next(p))!==F;)g++;return}let w=yield*h.next(p);if(w===F)return;g===_&&(_+=d,yield pt(w)),g++}}),t.islice.make.max=4;let i=t.islice.make,o=i.f;i.f=(a,f,c)=>a.length>=3?o([a[0],a[1],a[2]??null,...a[3]!==void 0?[a[3]]:[]].map((u,h)=>h===2&&u===null?Qc:u),f,c):o(a,f,c),e("takewhile","predicate iterable /",function*([a,f],c){let u=c.iter(f),h;for(;(h=yield*c.next(u))!==F;){if(!J(yield*c.callG(a,[h])))return;yield pt(h)}}),e("dropwhile","predicate iterable /",function*([a,f],c){let u=c.iter(f),h,b=!1;for(;(h=yield*c.next(u))!==F;)!b&&J(yield*c.callG(a,[h]))||(b=!0,yield pt(h))}),e("filterfalse","function iterable /",function*([a,f],c){let u=c.iter(f),h;for(;(h=yield*c.next(u))!==F;)J(a===null?h:yield*c.callG(a,[h]))||(yield pt(h))}),e("compress","data selectors",function*([a,f],c){let u=c.iter(a),h=c.iter(f);for(;;){let b=yield*c.next(u),x=yield*c.next(h);if(b===F||x===F)return;J(x)&&(yield pt(b))}}),e("starmap","function iterable /",function*([a,f],c){let u=c.iter(f),h;for(;(h=yield*c.next(u))!==F;)yield pt(yield*c.callG(a,(yield*c.toArr(h)).slice()))}),e("accumulate","iterable func=None * initial=None",function*([a,f,c],u){let h=u.iter(a),b=c;if(b===null&&(b=yield*u.next(h),b===F))return;yield pt(b);let x;for(;(x=yield*u.next(h))!==F;)b=f===null?yield*ss(u,0,b,x):yield*u.callG(f,[b,x]),yield pt(b)}),e("pairwise","iterable /",function*([a],f){let c=f.iter(a),u=yield*f.next(c);if(u===F)return;let h;for(;(h=yield*f.next(c))!==F;)yield pt(Y(u,h)),u=h}),e("batched","iterable n",function*([a,f],c){f<1&&y("ValueError","n must be at least one");let u=c.iter(a);for(;;){let h=[];for(;h.length<f;){let b=yield*c.next(u);if(b===F)break;h.push(b)}if(!h.length||(yield pt(new B(h)),h.length<f))return}}),e("zip_longest","*iterables fillvalue=None",function*([a,f],c){let u=a.map(b=>c.iter(b)),h=u.length;if(h)for(;;){let b=[];for(let x=0;x<u.length;x++){let m=u[x]===null?F:yield*c.next(u[x]);if(m===F){if(u[x]!==null&&(u[x]=null,h--),!h)return;m=f}b.push(m)}yield pt(new B(b))}}),e("product","*iterables repeat=1",function*([a,f],c){let u=[];for(let x of a)u.push((yield*c.toArr(x)).slice());let h=[];for(let x=0;x<f;x++)h.push(...u);let b=h.map(()=>0);if(!h.some(x=>!x.length))for(;;){yield pt(new B(b.map((m,d)=>h[d][m])));let x=h.length-1;for(;x>=0&&!(++b[x]<h[x].length);x--)b[x]=0;if(x<0)return}});let l=(a,f)=>function*([c,u],h){let b=(yield*h.toArr(c)).slice(),x=b.length,m=u===null?x:ee(u);m<0&&y("ValueError","r must be non-negative");let d=[],p=function*(g){if(d.length===m){yield pt(new B(d.map(_=>b[_])));return}for(let _=f?0:g;_<x;_++)f&&d.includes(_)||(d.push(_),yield*p(a?_:_+1),d.pop())};yield*p(0)};return e("combinations","iterable r",l(!1)),e("combinations_with_replacement","iterable r",l(!0)),e("permutations","iterable r=None",l(!1,!0)),e("groupby","iterable key=None",function*([a,f],c){let u=c.iter(a),h=yield*c.next(u),b=h===F?null:f===null?h:yield*c.callG(f,[h]),x=0;for(;h!==F;){let m=b,d=++x,p=!0,g=ki("_grouper",function*(){for(;;){if(d!==x||h===F||!p&&(h=yield*c.next(u),h===F||(b=f===null?h:yield*c.callG(f,[h]),!Fe(b,m))))return;p=!1,yield pt(h)}});for(yield pt(Y(m,g));h!==F&&Fe(b,m)&&d===x&&(h=yield*c.next(u),h!==F);)b=f===null?h:yield*c.callG(f,[h])}}),t.tee=at("tee","iterable n=2 /",([a,f],c)=>{let u=c.iter(a),h=Array.from({length:f},()=>[]);return new B(h.map(b=>ki("_tee",function*(){for(;;){if(!b.length){let x=yield*c.next(u);if(x===F)return;for(let m of h)m.push(x)}yield pt(b.shift())}})))}),be("itertools",t)};var Qc=9007199254740991;ht._functools=t=>{let e=qe("partial","functools",{make:["*a **kw",([r,i])=>{r.length||y("TypeError","type 'partial' takes at least one argument");let o=Ge(e,{fn:r[0],a:r.slice(1),kw:i});return o.call=ie("partial",0,1/0,function*(l,a,f){let c=i.copy();for(let[u,h]of a?.items()??[])c.set(u,h);return yield*f.callG(o.fn,[...o.a,...l],c)},{kw:!0}),o.rep=()=>`functools.partial(${[V(o.fn),...o.a.map(V),...i.items().map(([l,a])=>`${l}=${V(a)}`)].join(", ")})`,o}],get:{func:r=>r.fn,args:r=>Y(...r.a),keywords:r=>r.kw},free:!0}),s=Xt("CacheInfo","functools",["hits","misses","maxsize","currsize"],{}),n=(r,i)=>{let o=new Map,l=0,a=0,f=Ge(qe("_lru_cache_wrapper","functools",{free:!0}));return f.call=ie("wrapper",0,1/0,function*(c,u,h){let b=It(new B([...c,...(u?.items()??[]).map(([m,d])=>Y(m,d))]));if(o.has(b)){l++;let m=o.get(b);return o.delete(b),o.set(b,m),m}let x=yield*h.callG(r,c,u);return a++,o.set(b,x),i!==null&&o.size>i&&o.delete(o.keys().next().value),x},{kw:!0}),f.d=hr({__wrapped__:r,__name__:t.getattr(r,"__name__","f"),__doc__:t.getattr(r,"__doc__",null),cache_info:ie("cache_info",0,0,()=>s([l,a,i,o.size],{rep:()=>`CacheInfo(hits=${l}, misses=${a}, maxsize=${V(i)}, currsize=${o.size})`})),cache_clear:ie("cache_clear",0,0,()=>(o.clear(),l=a=0,null))}),f.rep=()=>"<functools._lru_cache_wrapper object at 0x7f1a2c40d0f0>",f.cls.d.set("__get__",ie("__get__",1,3,([c,u])=>u===null?c:new Ae(u,c))),f};return be("_functools",{partial:e,...ve({reduce:["function iterable initial=None /",function*([r,i,o],l){let a=l.iter(i),f=o;f===null&&(f=yield*l.next(a),f===F&&y("TypeError","reduce() of empty iterable with no initial value"));let c;for(;(c=yield*l.next(a))!==F;)f=yield*l.callG(r,[f,c]);return f}],lru_cache:["maxsize=128 typed=False",([r])=>r!==null&&!ue(r)?n(r,128):ie("deco",1,1,([i])=>n(i,r))],cache:["user_function /",([r])=>n(r,null)]})})};ht.operator=t=>{let e={};["add","sub","mul","truediv","floordiv","mod","pow","lshift","rshift","and_","or_","xor","matmul"].forEach((r,i)=>{e[r]=["a b /",function*([o,l],a){return yield*ss(a,i,o,l)}]});for(let[r,i]of[["lt","<"],["le","<="],["gt",">"],["ge",">="]])e[r]=["a b /",([o,l])=>Ct(i,o,l)];e.eq=["a b /",([r,i])=>Fe(r,i)],e.ne=["a b /",([r,i])=>!Fe(r,i)],e.not_=["a /",([r])=>!J(r)],e.truth=["a /",([r])=>J(r)],e.is_=["a b /",([r,i])=>r===i],e.neg=["a /",([r])=>cr(0,r)],e.concat=e.add,e.contains=["a b /",([r,i],o)=>Ns(o,r,i)??o.arr(r).some(a=>Fe(a,i))],e.getitem=["a b /",([r,i],o)=>o.getitem(r,i)],e.setitem=["a b c /",([r,i,o],l)=>(Ys(l,r,i,o),null)],e.delitem=["a b /",([r,i],o)=>($n(o,r,i),null)],e.abs=["a /",([r],i)=>i.callSync(dt.abs,[r])],e.index=["a /",([r])=>ee(r)];let n=(r,i)=>qe(r,"operator",{make:["*a **kw",([o,l])=>{let a=Ge(ge.vm[r],{});return a.call=i(o,l),a.rep=()=>`operator.${r}(${o.map(V).join(", ")})`,a}]});return t.itemgetter=n("itemgetter",r=>ie("itemgetter",1,1,([i],o,l)=>r.length===1?l.getitem(i,r[0]):new B(r.map(a=>l.getitem(i,a))))),t.attrgetter=n("attrgetter",r=>{let i=(o,l,a)=>l.split(".").reduce((f,c)=>a.getattr(f,c),o);return ie("attrgetter",1,1,([o],l,a)=>r.length===1?i(o,r[0],a):new B(r.map(f=>i(o,f,a))))}),t.methodcaller=n("methodcaller",(r,i)=>ie("methodcaller",1,1,function*([o],l,a){return yield*a.callG(a.getattr(o,r[0]),r.slice(1),i)})),be("operator",{...ve(e),itemgetter:t.itemgetter,attrgetter:t.attrgetter,methodcaller:t.methodcaller})};var Vo=class{constructor(){this.m=new Uint32Array(624),this.i=625,this.gn=null}init(e){let s=this.m;s[0]=e>>>0;for(let n=1;n<624;n++){let r=s[n-1]^s[n-1]>>>30;s[n]=Math.imul(r,1812433253)+n>>>0}this.i=624}key(e){this.init(19650218);let s=this.m,n=1,r=0;for(let i=Math.max(624,e.length);i;i--)s[n]=(s[n]^Math.imul(s[n-1]^s[n-1]>>>30,1664525))+e[r]+r>>>0,n++,r++,n>=624&&(s[0]=s[623],n=1),r>=e.length&&(r=0);for(let i=623;i;i--)s[n]=(s[n]^Math.imul(s[n-1]^s[n-1]>>>30,1566083941))-n>>>0,n++,n>=624&&(s[0]=s[623],n=1);s[0]=2147483648,this.gn=null}u32(){let e=this.m;if(this.i>=624){for(let n=0;n<624;n++){let r=e[n]&2147483648|e[(n+1)%624]&2147483647;e[n]=e[(n+397)%624]^r>>>1^(r&1?2567483615:0)}this.i=0}let s=e[this.i++];return s^=s>>>11,s^=s<<7&2636928640,s^=s<<15&4022730752,s^=s>>>18,s>>>0}dbl(){let e=this.u32()>>>5,s=this.u32()>>>6;return(e*67108864+s)/9007199254740992}bits(e){if(e<=32)return e===0?0:this.u32()>>>32-e;let s=0n,n=0n;for(let r=e;r>0;r-=32){let i=this.u32();r<32&&(i>>>=32-r),s|=BigInt(i)<<n,n+=32n}return De(s)}below(e){if(e<=0)return 0;let s=js(e),n=this.bits(s);for(;n>=e;)n=this.bits(s);return n}};ht._random=(t,e)=>{let{sha512:s}=e.hashes(),n=()=>{let o=new Vo;return o.key([...crypto.getRandomValues(new Uint32Array(8))]),o},r=(o,l)=>{if(l===null){o.key([...crypto.getRandomValues(new Uint32Array(8))]);return}let a=P(l),f;if(typeof a=="string"||a instanceof G||a instanceof pe){let u=typeof a=="string"?new TextEncoder().encode(a):a.b,h=s(u);f=0n;for(let b of[...u,...h])f=f<<8n|BigInt(b)}else ue(a)?(f=ye(typeof a=="boolean"?+a:a),f<0n&&(f=-f)):a instanceof fe?f=ye(Math.abs(Is(a))):y("TypeError",`The only supported seed types are: None,
int, float, str, bytes, and bytearray.`);let c=[];do c.push(Number(f&0xffffffffn)),f>>=32n;while(f);o.key(c)},i=qe("MT","_random",{make:["",()=>Ge(i,{g:n()})],m:{random:["",([o])=>Z(o.g.dbl())],seed:["a=None",([o,l])=>(r(o.g,l),null)],getrandbits:["k /",([o,l])=>(l<0&&y("ValueError","number of bits must be non-negative"),o.g.bits(ee(l)))],below:["n /",([o,l])=>o.g.below(l)],getstate:["",([o])=>Y(3,new B([...o.g.m,o.g.i]),null)],setstate:["st /",([o,l])=>(o.g.m.set(l.a[1].a.slice(0,624)),o.g.i=l.a[1].a[624],null)]}});return be("_random",{MT:i})};var of=t=>t===null||typeof t!="object"||t instanceof fe||t instanceof G||t instanceof Se||t instanceof H||t instanceof $e||t instanceof Ue||t instanceof le&&t.fz,af=t=>{if(of(t)||t instanceof B)return t;if(t instanceof ce){let e=new ce(t.a.slice());return t.cls.native||(e.cls=t.cls),t.d&&(e.d=t.d.copy()),e}if(t instanceof D){let e=t.copy();return t.cls!==k.dict&&(e.cls=t.cls),t.d&&(e.d=t.d.copy()),t.df!==void 0&&(e.df=t.df),e}if(t instanceof le){let e=new le(!1);return e.m=new Map(t.m),e.cls=t.cls,e}if(t instanceof pe)return new pe(t.b.slice());if(t instanceof he){let e=ze(t.cls,"__copy__");if(e)return ge.vm.callSync(e,[t]);let s=Object.assign(new he(t.cls),t);return t.d&&(s.d=t.d.copy()),s}if(t instanceof nt){let e=new nt(t.cls,t.args);return Object.assign(e,t),e}return t},Ln=(t,e)=>{if(of(t))return t;if(e.has(t))return e.get(t);if(t instanceof B){let r=t.a.map(o=>Ln(o,e));if(r.every((o,l)=>o===t.a[l]))return t;let i=new B(r);return(!t.cls.native||t.cls!==k.tuple)&&(i.cls=t.cls),i}let s=t instanceof he?X(t.cls,"__deepcopy__"):null;if(s)return ge.vm.callSync(s,[t,new D]);let n=af(t);if(e.set(t,n),n instanceof ce)n.a=n.a.map(r=>Ln(r,e));else if(n instanceof D){let r=n.items();n.m=new Map;for(let[i,o]of r)n.set(Ln(i,e),Ln(o,e))}if(n.d instanceof D&&n!==t)for(let[r,i]of n.d.items())n.d.set(r,Ln(i,e));return n};ht.copy=()=>be("copy",{Error:Lt("Error","copy"),...ve({copy:["x",([t])=>af(t)],deepcopy:["x memo=None",([t])=>Ln(t,new Map)]})});ht.types=t=>{let e=qe("SimpleNamespace","types",{free:!0,make:["**kw",([n])=>{let r=Ge(e);return r.d=n,r.rep=()=>`namespace(${r.d.items().map(([i,o])=>`${i}=${V(o)}`).join(", ")})`,r}],m:{__eq__:["o",([n,r])=>r?.cls===e?Fe(n.d,r.d):yt]}}),s=qe("mappingproxy","types",{make:["m",([n])=>{let r=n.copy();return r.setitem=null,r}]});return be("types",{SimpleNamespace:e,FunctionType:k.function,LambdaType:k.function,MethodType:k.method,BuiltinFunctionType:k.builtin_function_or_method,GeneratorType:k.generator,ModuleType:k.module,NoneType:k.NoneType,TracebackType:k.traceback,MappingProxyType:s,GenericAlias:k.alias,CodeType:k.code,EllipsisType:k.ellipsis})};ht.abc=()=>{let t=new H("ABCMeta",[k.type],{native:!0,mod:"abc"});t.d.set("register",ie("register",2,2,([r,i])=>((r.virt??=[]).push(i),i),{owner:t}));let e=new H("ABC",[k.object],{mod:"abc",meta:t});e.isabc=!0,e.alloc=k.object.alloc,e.native=!1;let s=r=>((r.d??=new D).set("__isabstractmethod__",!0),r),n=ie("abstractmethod",1,1,([r])=>r instanceof Se?s(r):r.f?.code?(s(r.f),r):(r.g&&s(r.g),r));return k.type.isabc=void 0,Object.defineProperty(t,"isabcmeta",{value:!0}),be("abc",{ABC:e,ABCMeta:t,abstractmethod:n,abstractproperty:ie("abstractproperty",1,1,([r])=>{let i=k.property.make.f([r],null,ge.vm);return s(r),i}),get_cache_token:ie("get_cache_token",0,0,()=>0)})};ht.atexit=(t,e)=>be("atexit",ve({register:["*a **kw",([s,n])=>(e.atexit.push({f:s[0],a:s.slice(1),kw:n}),s[0])],unregister:["f",([s])=>(e.atexit=e.atexit.filter(n=>n.f!==s),null)]}));ht.gc=()=>be("gc",ve({collect:["generation=2",()=>0],disable:["",()=>null],enable:["",()=>null],isenabled:["",()=>!0],get_objects:["",()=>ne([])]}));ht.keyword=()=>{let t="False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");return be("keyword",{kwlist:ne(t),softkwlist:ne(["_","case","match","type"]),...ve({iskeyword:["s",([e])=>t.includes(e)],issoftkeyword:["s",([e])=>["_","case","match","type"].includes(e)]})})};ht.errno=()=>{let t={EPERM:1,ENOENT:2,ESRCH:3,EINTR:4,EIO:5,EBADF:9,EAGAIN:11,ENOMEM:12,EACCES:13,EEXIST:17,ENOTDIR:20,EISDIR:21,EINVAL:22,EPIPE:32,ENOTEMPTY:39,EADDRINUSE:98,ENETUNREACH:101,ECONNRESET:104,ETIMEDOUT:110,ECONNREFUSED:111,EHOSTUNREACH:113,EINPROGRESS:115},e=new D;for(let[s,n]of Object.entries(t))e.set(n,s);return be("errno",{...t,errorcode:e})};ht.warnings=(t,e)=>be("warnings",ve({warn:["message category=None stacklevel=1 source=None",([s,n,r])=>{let i=s instanceof nt?s.cls:n??k.UserWarning;if(e.quiet?.has(i.name)||e.quiet?.has("*"))return null;let o=t.th.f;for(;o&&(!o.code||o.code.hide);)o=o.back;for(let u=1;u<r&&o?.back?.code;u++)o=o.back;let l=o?.code.file??"sys",a=o?.line??1,f=`${l}:${a}:${Me(s)}`;if(t.warned.has(f))return null;t.warned.add(f);let c=o?.code.src?.[a-1]?.trim();return e.errOut(`${l}:${a}: ${i.name}: ${Me(s)}
${c?"  "+c+`
`:""}`),null}],filterwarnings:["action message= category=None module= lineno=0 append=False",([s,,n])=>(s==="ignore"&&(e.quiet??=new Set).add(n?.name??"*"),null)],simplefilter:["action category=None lineno=0 append=False",([s,n])=>(s==="ignore"&&(e.quiet??=new Set).add(n?.name??"*"),null)],resetwarnings:["",()=>(e.quiet=null,null)]}));var Go=(t,e)=>e instanceof nt?e:t.handled(t.th.f);ht.traceback=(t,e)=>{let s=l=>ns(t,l),n=l=>l.find(a=>a instanceof nt)??Go(t),r=function*(l,a,f){return l===null?(e.errOut(a),null):yield*f.callG(f.getattr(l,"write"),[a])},i=Xt("FrameSummary","traceback",["filename","lineno","name","line"]),o=l=>ne((l?.L??[]).filter(a=>!a.code.hide).map(a=>i([a.code.file,a.pos[0],a.code.name,(a.code.src?.[a.pos[0]-1]??"").trim()],{rep:()=>`<FrameSummary file ${a.code.file}, line ${a.pos[0]} in ${a.code.name}>`})));return be("traceback",ve({format_exc:["limit=None chain=True",()=>{let l=Go(t);return l?s(l):`NoneType: None
`}],print_exc:["limit=None file=None chain=True",function*([,l],a){let f=Go(t);return yield*r(l,f?s(f):`NoneType: None
`,a),null}],format_exception:["exc value=None tb=None limit=None chain=True",([l,a])=>{let f=s(n([l,a]));return ne(f.split(new RegExp("(?<=\\n)(?=  File|\\S)")))}],print_exception:["exc value=None tb=None limit=None file=None chain=True",function*([l,a,,,f],c){return yield*r(f,s(n([l,a])),c),null}],format_exception_only:["exc value=None",([l,a])=>ne([St(n([l,a]))])],print_tb:["tb limit=None file=None",([l])=>(e.errOut(An(t,(l?.L??[]).filter(a=>!a.code.hide))),null)],format_tb:["tb limit=None",([l])=>ne((l?.L??[]).filter(a=>!a.code.hide).map(a=>An(t,[a])))],extract_tb:["tb limit=None",([l])=>o(l)],print_stack:["f=None limit=None file=None",()=>{let l=[];for(let a=t.th.f;a;a=a.back)a.code&&!a.code.hide&&l.unshift({code:a.code,pos:[a.line,0,a.line,0]});return e.errOut(An(t,l)),null}]}))};ht.inspect=t=>be("inspect",ve({signature:["f",([e])=>{let s=e instanceof Ae?e.f:e,n=Ge(qe("Signature","inspect",{}));return n.rep=()=>`<Signature ${yr(s,e instanceof Ae)}>`,n.stri=()=>yr(s,e instanceof Ae),n}],getdoc:["o",([e])=>{let s=t.getattr(e,"__doc__",null);return s===null?null:Wo(s)}],isfunction:["o",([e])=>e instanceof Se],isclass:["o",([e])=>e instanceof H],ismodule:["o",([e])=>e instanceof Ue],ismethod:["o",([e])=>e instanceof Ae&&!!e.f.code],isbuiltin:["o",([e])=>e instanceof $e],isgenerator:["o",([e])=>e instanceof Ot],isgeneratorfunction:["o",([e])=>e instanceof Se&&e.code.gen],getsource:["o",([e])=>{let s=(e.f??e).code;s?.src||y("OSError","could not get source code");let n=s.first-1,r=s.src,i=/^\s*/.exec(r[n])[0].length,o=[r[n++]];for(;n<r.length&&(!r[n].trim()||/^\s*/.exec(r[n])[0].length>i);)o.push(r[n++]);for(;o.length&&!o.at(-1).trim();)o.pop();return o.join(`
`)+`
`}],getmembers:["o pred=None",([e],s)=>ne(s.arr(s.callSync(dt.dir,[e])).map(n=>Y(n,s.getattr(e,n,null))))],currentframe:["",()=>null]}));var yr=(t,e)=>{if(!(t instanceof Se))return"(...)";let s=t.code,n=s.vars,r=[],i=t.defs.length,o=t.ann,l=a=>o?.has(a)?`: ${o.get(a)instanceof H?o.get(a).name:typeof o.get(a)=="string"?V(o.get(a)):V(o.get(a))}`:"";for(let a=0;a<s.argc;a++)(a||!e)&&r.push(n[a]+l(n[a])+(a>=s.argc-i?(l(n[a])?" = ":"=")+V(t.defs[a-(s.argc-i)]):"")),s.posonly&&a===s.posonly-1&&r.push("/");s.star?r.push("*"+n[s.argc+s.kwonly]):s.kwonly&&r.push("*");for(let a=s.argc;a<s.argc+s.kwonly;a++)r.push(n[a]+l(n[a])+(t.kwd?.has(n[a])?"="+V(t.kwd.get(n[a])):""));return s.kw&&r.push("**"+n[s.argc+s.kwonly+(s.star?1:0)]),`(${r.join(", ")})${o?.has("return")?" -> "+(o.get("return")instanceof H?o.get("return").name:V(o.get("return"))):""}`},Wo=t=>{let e=t.replace(/\t/g,"        ").split(`
`),s=Math.min(...e.slice(1).filter(n=>n.trim()).map(n=>/^ */.exec(n)[0].length),999);return[e[0].trimStart(),...e.slice(1).map(n=>n.slice(s===999?0:s))].join(`
`).replace(/^\n+|\s+$/g,"")};ht._thread=(t,e)=>{let s=n=>{let r=qe(n?"RLock":"lock","_thread",{make:["",()=>{let i=Ge(r,{own:null,n:0});return i.rep=()=>`<${i.own?"locked":"unlocked"} _thread.${n?"RLock":"lock"} object at 0x7f1a2c51a0c0>`,i}],m:{acquire:["blocking=True timeout=-1",function*([i,o,l]){if(i.own&&!(n&&i.own===t.th)){if(!J(o))return!1;let a=Ce(l),f=a>=0?e.now()+a*1e3:void 0;if((yield new He({ready:()=>!i.own,until:f,val:!1}))===!1)return!1}return i.own=t.th,i.n++,!0}],release:["",([i])=>(i.own||y("RuntimeError",n?"cannot release un-acquired lock":"release unlocked lock"),--i.n<=0&&(i.own=null,i.n=0),null)],locked:["",([i])=>!!i.own],__enter__:["",function*([i]){for(;i.own&&!(n&&i.own===t.th);)yield new He({ready:()=>!i.own});return i.own=t.th,i.n++,!0}],__exit__:["*a",([i])=>(--i.n<=0&&(i.own=null,i.n=0),null)]}});return r};return be("_thread",{Lock:s(!1),RLock:s(!0),...ve({start:["f name daemon=False",([n,r,i])=>{let o=t.thread(n,[],null,{name:r,daemon:i});o.id=139872634+t.threads.length;let l=Ge(qe("handle","_thread",{get:{done:a=>a.th.done,error:a=>a.th.err?.exc??null}}));return l.th=o,l}],wait:["f timeout=None",function*([n,r]){let i=r===null?void 0:e.now()+Ce(r)*1e3;return yield new He({ready:()=>J(t.callSync(n,[])),until:i,val:!1})}],get_ident:["",()=>1397e11+t.threads.indexOf(t.th)],current:["",()=>t.th.name??"MainThread"],alive:["",()=>t.threads.filter(n=>!n.done).length],interrupt_main:["",()=>null]})})};ht.weakref=()=>be("weakref",{...ve({ref:["o cb=None",([t])=>ie("ref",0,0,()=>t)],proxy:["o",([t])=>t]}),WeakValueDictionary:k.dict,WeakKeyDictionary:k.dict,WeakSet:k.set});ht._ast=()=>be("_ast",ve({literal:["s",([t],e)=>{let s;return s=e.host.parseExpr(t),fn(s.body,t)}]}));var fn=t=>{let e=()=>{let s={Name:"Name",Call:"Call",Bin:"BinOp",Attr:"Attribute",Sub:"Subscript",Cmp:"Compare",Bool:"BoolOp",IfExp:"IfExp",Lambda:"Lambda",ListComp:"ListComp",FStr:"JoinedStr",GenExp:"GeneratorExp",Un:"UnaryOp",DictComp:"DictComp",SetComp:"SetComp",Star:"Starred"}[t.k]??t.k;y("ValueError",`malformed node or string on line ${t.l}: <ast.${s} object at 0x7f1a2c40d0f0>`)};switch(t.k){case"Num":return t.fl!==void 0?Z(t.fl):t.v;case"Str":return t.v;case"Bytes":{let s=Uint8Array.from(t.v,n=>n.charCodeAt(0));return new G(s)}case"Const":return t.v===void 0?e():t.v;case"List":return ne(t.v.map(fn));case"Tuple":return new B(t.v.map(fn));case"Set":return le.from(t.v.map(fn));case"Dict":{let s=new D;return t.keys.forEach((n,r)=>s.set(n?fn(n):e(),fn(t.v[r]))),s}case"Un":if("+-".includes(t.op)&&t.v.k==="Num"){let s=fn(t.v);return t.op==="-"?cr(0,s):s}return e();case"Call":return t.f.k==="Name"&&t.f.id==="set"&&!t.args.length?new le:e();default:return e()}};ht._tools=(t,e)=>be("_tools",ve({closest:["w list",([s,n])=>nn(s,t.arr(n))],trail:["e list",([s,n])=>(s.tb=Rt({exc:{tb:null}},n.a.map(r=>r.a)).exc.tb,s)],write_err:["s",([s])=>(e.errOut(s),null)],strftime:["f ms",([s,n])=>br(s,Number(n))],cols:["",()=>e.cols],tty:["",()=>e.tty],funcname:["n=1",([s])=>{let n=t.th.f;for(;n&&(!n.code||n.code.hide);)n=n.back;for(;s-- >1&&n;)n=n.back;return Y(n?.code.name??"<module>",n?.line??0,n?.code.file??"")}],isabc:["c",([s])=>(s.isabc=!0,s)],callers:["",()=>{let s=t.th.f;for(;s&&(!s.code||s.code.hide);)s=s.back;return s?.G??new D}]}));var lf=ht;var Rn=class extends Error{constructor(e,s){super(e),this.msg=e,this.pos=s}},Tt={I:2,L:4,M:8,S:16,U:32,X:64,A:256},eu=/[\p{L}\p{N}_\p{Mn}\p{Mc}]/u,ff=(t,e)=>t<128?t>=48&&t<=57||t>=65&&t<=90||t>=97&&t<=122||t===95:!e&&eu.test(String.fromCodePoint(t)),tu=(t,e)=>t>=48&&t<=57||!e&&t>127&&new RegExp("\\p{Nd}","u").test(String.fromCodePoint(t)),cf=(t,e)=>t===32||t>=9&&t<=13||!e&&(t>=28&&t<=31||t===133||t===160||t>255&&/\s/.test(String.fromCodePoint(t))),xr=t=>{if(t<128)return t>=65&&t<=90?t+32:t;let e=String.fromCodePoint(t).toLowerCase();return e.length===1||t>65535?e.codePointAt(0):t};function uf(t,e=0,s=!1){let n=[...t].map(Q=>Q.codePointAt(0)),r=n.length,i=0,o=new Map,l=0,a=new Set,f=e,c=Q=>String.fromCodePoint(Q),u=(Q,oe=i)=>{throw new Rn(Q,oe)},h=[],b=Q=>Q.charCodeAt(0),x=(Q,oe)=>{let M=0,de=0;for(;de<Q&&i<r&&/[0-9a-fA-F]/.test(c(n[i]));de++,i++)M=M*16+parseInt(c(n[i]),16);return de!==Q&&u(`incomplete escape \\${t.slice(oe+1,i)}`,oe),M},m={d:{t:"d"},D:{t:"d",neg:!0},w:{t:"w"},W:{t:"w",neg:!0},s:{t:"s"},S:{t:"s",neg:!0}},d={a:7,b:8,f:12,n:10,r:13,t:9,v:11,"\\":92},p=Q=>{let oe=i-1;i>=r&&u("bad escape (end of pattern)",oe);let M=c(n[i++]);if(m[M])return{k:"cls",...m[M]};if(M==="x")return{k:"c",c:x(2,oe)};if(M==="u"&&!s)return{k:"c",c:x(4,oe)};if(M==="U"&&!s)return{k:"c",c:x(8,oe)};if(Q){if(/[0-7]/.test(M)){let de=M;for(;de.length<3&&i<r&&/[0-7]/.test(c(n[i]));)de+=c(n[i++]);return{k:"c",c:parseInt(de,8)}}}else{if(M==="b")return{k:"wb"};if(M==="B")return{k:"nwb"};if(M==="A")return{k:"bos"};if(M==="Z")return{k:"eos"};if(M==="0"){let de=0,Ie=0;for(;Ie<2&&i<r&&/[0-7]/.test(c(n[i]));)de=de*8+ +c(n[i++]),Ie++;return{k:"c",c:de}}if(/[1-9]/.test(M)){let de=M;if(i<r&&/[0-9]/.test(c(n[i]))){if(/[0-3]/.test(M)&&/[0-7]/.test(c(n[i]))&&i+1<r&&/[0-7]/.test(c(n[i+1]))){let $=parseInt(M+c(n[i])+c(n[i+1]),8);return i+=2,{k:"c",c:$}}de+=c(n[i++])}let Ie=+de;return Ie>l&&u(`invalid group reference ${Ie}`,oe+1),a.has(Ie)&&u("cannot refer to an open group",oe),{k:"ref",g:Ie}}}return d[M]!==void 0?{k:"c",c:d[M]}:(/[a-zA-Z0-9]/.test(M)&&u(`bad escape \\${M}`,oe),{k:"c",c:M.codePointAt(0)})},g=()=>{let Q=i-1,oe=!1,M=[];n[i]===b("^")&&(oe=!0,i++);let de=i;for(;;){i>=r&&u("unterminated character set",Q);let Ie=n[i];if(Ie===b("]")&&i!==de){i++;break}let $=i;i++;let I=Ie===92?p(!0):{k:"c",c:Ie};if(n[i]===b("-")&&i<r){if(i+1>=r&&u("unterminated character set",Q),n[i+1]===b("]")){M.push(I,{k:"c",c:45}),i+=2;break}i++;let C=n[i++],q=C===92?p(!0):{k:"c",c:C},z=()=>t.slice($,i);(I.k!=="c"||q.k!=="c")&&u(`bad character range ${z()}`,$),q.c<I.c&&u(`bad character range ${z()}`,$),M.push({k:"r",a:I.c,b:q.c});continue}M.push(I)}return{k:"set",neg:oe,it:M}},_=(Q,oe)=>{let M=i;for(;i<r&&n[i]!==b(Q);)i++;let de=t.slice(M,i);return i>=r&&u(de?`missing ${Q}, unterminated name`:"missing group name",M),de||u("missing group name",M),i++,[de,M]},w=(Q,oe)=>{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(Q)||u(`bad character in group name ${JSON.stringify(Q).replace(/^"|"$/g,"'")}`,oe)},E={i:Tt.I,L:Tt.L,m:Tt.M,s:Tt.S,u:Tt.U,x:Tt.X,a:Tt.A},S=Q=>{let oe=[L(Q)];for(;i<r&&n[i]===124;)i++,oe.push(L(Q));return oe.length===1?oe[0]:{k:"alt",v:oe}},L=Q=>{let oe=[];for(;!(i>=r);){let M=n[i];if(M===124||M===41)break;let de=i;if(i++,f&Tt.X){if(cf(M,!0))continue;if(M===35){for(;i<r&&n[i]!==10;)i++;continue}}let Ie;if(M===92)Ie=p(!1);else if(M===46)Ie={k:"any",s:!!(f&Tt.S)};else if(M===91)Ie=g();else if(M===94)Ie={k:f&Tt.M?"bol":"bos"};else if(M===36)Ie={k:f&Tt.M?"eol":"end"};else if(M===42||M===43||M===63||M===123){let $,I;if(M===42)[$,I]=[0,1/0];else if(M===43)[$,I]=[1,1/0];else if(M===63)[$,I]=[0,1];else{let K=/^(\d*)(,?)(\d*)\}/.exec(String.fromCodePoint(...n.slice(i,i+24)));if(!K||!K[1]&&!K[2]||n[i]===125){oe.push(W(123));continue}i+=K[0].length,$=K[1]?+K[1]:0,I=K[2]?K[3]?+K[3]:1/0:$,I<$&&u("min repeat greater than max repeat",de+1)}let C=oe.pop();(!C||C.k==="bos"||C.k==="bol")&&u("nothing to repeat",de),C.k==="rep"&&u("multiple repeat",de);let q=!1,z=!1;n[i]===63?(i++,q=!0):n[i]===43&&(i++,z=!0);let se={k:"rep",lo:$,hi:I,lazy:q,p:C};oe.push(z?{k:"atom",p:se}:se);continue}else M===40?Ie=we(de,Q):Ie=W(M);Ie&&(["c","set","cls","ref"].includes(Ie.k)&&(Ie.i=!!(f&Tt.I),Ie.a=!!(f&Tt.A)||s),(Ie.k==="wb"||Ie.k==="nwb")&&(Ie.a=!!(f&Tt.A)||s),oe.push(Ie))}return{k:"seq",v:oe}},W=Q=>({k:"c",c:Q,i:!!(f&Tt.I),a:s}),we=(Q,oe)=>{let M=!0,de=null,Ie=f,$=I=>{let C=S(oe+1);return i>=r&&u("missing ), unterminated subpattern",Q),i++,f=Ie,I(C)};if(n[i]===63){i++,i>=r&&u("unexpected end of pattern",i);let I=c(n[i++]);if(I==="P"){let C=i<r?c(n[i++]):u("unexpected end of pattern",i);if(C==="<"){let[q,z]=_(">",Q);w(q,z),o.has(q)&&u(`redefinition of group name '${q}' as group ${l+1}; was group ${o.get(q)}`,z),de=q}else if(C==="="){let[q,z]=_(")",Q);return w(q,z),o.has(q)||u(`unknown group name '${q}'`,z),a.has(o.get(q))&&u("cannot refer to an open group",z),{k:"ref",g:o.get(q)}}else u(`unknown extension ?P${C}`,i-3)}else if(I===":")M=!1;else if(I==="#"){for(;i<r&&n[i]!==41;)i++;return i>=r&&u("missing ), unterminated comment",Q),i++,null}else{if(I==="="||I==="!")return $(C=>({k:"look",p:C,neg:I==="!"}));if(I===">")return $(C=>({k:"atom",p:C}));if(I==="<"){let C=i<r?c(n[i++]):u("unexpected end of pattern",i);return C!=="="&&C!=="!"&&u(`unknown extension ?<${C}`,i-3),$(q=>{let[z,se]=je(q);return z!==se&&u("look-behind requires fixed-width pattern",null),{k:"look",p:q,neg:C==="!",back:z}})}else if(I==="("){let[C,q]=_(")",Q),z=/^\d+$/.test(C)?+C:o.get(C)??u(`unknown group name '${C}'`,q),se=f,K=L(oe+1),Pe={k:"seq",v:[]};return n[i]===124&&(i++,Pe=L(oe+1)),i>=r&&u("missing ), unterminated subpattern",Q),i++,f=se,{k:"cond",g:z,yes:K,no:Pe}}else if(E[I]||I==="-"){let C=0,q=0,z=I==="-",se=I;for(z||(C|=E[I]);i>=r&&u("missing -, : or )",i),se=c(n[i++]),!(se===")"||se===":");){if(se==="-"){z&&u("missing :",i-1),z=!0;continue}E[se]||u(/[a-zA-Z]/.test(se)?"unknown flag":`missing ${z?":":"-, : or )"}`,i-1),z?q|=E[se]:C|=E[se]}if(se===")")return Q!==0&&u("global flags not at the start of the expression",Q),f|=C,Xe|=C,null;f=(f|C)&~q,M=!1}else u(`unknown extension ?${I}`,i-2)}}if(M){let I=++l;return de&&o.set(de,I),a.add(I),$(C=>(a.delete(I),{k:"grp",g:I,p:C}))}return $(I=>I)},je=Q=>{switch(Q.k){case"c":case"set":case"cls":case"any":return[1,1];case"seq":return Q.v.map(je).reduce((oe,M)=>[oe[0]+M[0],oe[1]+M[1]],[0,0]);case"alt":{let oe=Q.v.map(je);return[Math.min(...oe.map(M=>M[0])),Math.max(...oe.map(M=>M[1]))]}case"grp":case"atom":{let oe=je(Q.p);return Q.k==="grp"&&(h[Q.g]=oe),oe}case"rep":{let oe=je(Q.p);return[oe[0]*Q.lo,oe[1]===0?0:oe[1]*Q.hi]}case"ref":return h[Q.g]??[0,1/0];case"cond":{let oe=je(Q.yes),M=je(Q.no);return[Math.min(oe[0],M[0]),Math.max(oe[1],M[1])]}default:return[0,0]}},Xe=0,Ee=S(0);return i<r&&u("unbalanced parenthesis",i),{root:Ee,groups:l,names:o,flags:e|Xe|(s||(e|Xe)&Tt.A?0:Tt.U)}}var vi=t=>{if(t.k==="c"){let s=t.i?xr(t.c):t.c;return t.i?n=>xr(n)===s:n=>n===s}if(t.k==="any")return t.s?()=>!0:s=>s!==10;let e=(s,n)=>{let r=s.t==="d"?tu:s.t==="w"?ff:cf;return s.neg?i=>!r(i,n):i=>r(i,n)};if(t.k==="cls")return e(t,t.a);if(t.k==="set"){let s=t.it.map(o=>o.k==="c"?l=>l===o.c:o.k==="r"?l=>l>=o.a&&l<=o.b:e(o,t.a)),n=o=>{for(let l of s)if(l(o))return!0;return!1},r=t.i?o=>n(o)||n(xr(o))||n(String.fromCodePoint(o).toUpperCase().codePointAt(0)):n,i=new Uint8Array(128);for(let o=0;o<128;o++)i[o]=+(r(o)!==t.neg);return o=>o<128?i[o]===1:r(o)!==t.neg}return null};function df(t){let e=[],s=(...a)=>{if(e.push(a),e.length>3e5)throw new Rn("this pattern is too big for the simulation",0);return e.length-1},n=a=>{let f=vi(a);if(f){s("1",f);return}switch(a.k){case"seq":a.v.forEach(n);return;case"grp":s("save",a.g*2),n(a.p),s("save",a.g*2+1);return;case"alt":{let c=[];a.v.forEach((u,h)=>{if(h<a.v.length-1){let b=s("split",0,0);e[b][1]=e.length,n(u),c.push(s("jmp",0)),e[b][2]=e.length}else n(u)});for(let u of c)e[u][1]=e.length;return}case"rep":{let c=vi(a.p)??(a.p.k==="seq"&&a.p.v.length===1?vi(a.p.v[0]):null);if(c){s(a.lazy?"lazy":"star",c,a.lo,a.hi);return}for(let h=0;h<a.lo;h++)n(a.p);if(a.hi===1/0){let h=r++,b=s("split",0,0),x=s("mark",h);n(a.p),s("moved",h),s("jmp",b),e[b][a.lazy?2:1]=x,e[b][a.lazy?1:2]=e.length;return}let u=[];for(let h=a.lo;h<a.hi;h++){let b=s("split",0,0);u.push(b),e[b][a.lazy?2:1]=e.length,n(a.p)}for(let h of u)e[h][a.lazy?1:2]=e.length;return}case"look":{let c=s("look",a.neg,a.back??null,0);n(a.p),s("ok"),e[c][3]=e.length;return}case"atom":{let c=s("atom",0);n(a.p),s("ok"),e[c][1]=e.length;return}case"ref":s("ref",a.g,a.i);return;case"cond":{let c=s("cond",a.g,0);n(a.yes);let u=s("jmp",0);e[c][2]=e.length,n(a.no),e[u][1]=e.length;return}case"wb":case"nwb":s(a.k,a.a);return;default:s(a.k)}},r=0;n(t.root),s("ok");let i=a=>a.k==="seq"?a.v.length?i(a.v[0]):null:a.k==="grp"?i(a.p):a.k==="rep"?a.lo>0?i(a.p):null:a.k==="alt"?(()=>{let f=a.v.map(i);return f.every(Boolean)?c=>f.some(u=>u(c)):null})():vi(a),o=t.groups*2+2;return{code:e.map(a=>({o:a[0],a:a[1],b:a[2],c:a[3]})),slots:o,marks:r,first:i(t.root),bos:e[0]?.[0]==="bos"}}var wr={n:0},su={1:1,save:2,split:3,jmp:4,star:5,lazy:6,mark:7,moved:8,ok:9,bos:10,eos:11,end:12,bol:13,eol:14,wb:15,nwb:16,ref:17,look:18,atom:19,cond:20};function pf(t){for(let e of t.code)e.k=su[e.o];return t}function Ei(t,e,s,n,r,i,o,l){let a=t.code,f=i??new Int32Array(t.slots+t.marks).fill(-1),c=[],u=r,h=s,b=n,x=(m,d)=>m>=0&&m<b&&ff(e[m],d);for(;;){++wr.n>2e4&&(wr.n=0,o?.());let m=!1,d=a[u];switch(d.k){case 1:h<b&&d.a(e[h])?(h++,u++):m=!0;break;case 2:c.push(f[d.a],d.a,0),f[d.a]=h,u++;break;case 3:c.push(h,d.b,1),u=d.a;break;case 4:u=d.a;break;case 5:{let p=h,g=d.c===1/0?b:Math.min(b,h+d.c),_=d.a;for(;p<g&&_(e[p]);)p++;wr.n+=p-h;let w=h+d.b;if(p<w){m=!0;break}p>w&&c.push(p-1,w,u+1,2),h=p,u++;break}case 6:{let p=h,g=h+d.b;for(;p<g&&p<b&&d.a(e[p]);)p++;if(p<g){m=!0;break}p<b&&p-h<d.c&&c.push(p,h+d.c,u,3),h=p,u++;break}case 7:{let p=t.slots+d.a;c.push(f[p],p,0),f[p]=h,u++;break}case 8:f[t.slots+d.a]===h?m=!0:u++;break;case 9:if(t.must===h&&u===a.length-1){m=!0;break}return{cap:f,end:h};case 10:h===l?u++:m=!0;break;case 11:h===b?u++:m=!0;break;case 12:h===b||h===b-1&&e[h]===10?u++:m=!0;break;case 13:h===l||e[h-1]===10?u++:m=!0;break;case 14:h===b||e[h]===10?u++:m=!0;break;case 15:x(h-1,d.a)!==x(h,d.a)?u++:m=!0;break;case 16:x(h-1,d.a)===x(h,d.a)&&b>0?u++:m=!0;break;case 17:{let p=f[d.a*2],g=f[d.a*2+1];if(p<0||g<0){m=!0;break}let _=0;for(;p+_<g&&h+_<b&&(e[p+_]===e[h+_]||d.b&&xr(e[p+_])===xr(e[h+_]));)_++;p+_===g?(h+=_,u++):m=!0;break}case 18:{let p=d.b===null?h:h-d.b,g=p<0?null:Ei(t,e,p,d.b===null?b:h,u+1,d.a?f.slice():f,o,l);!!(g&&(d.b===null||g.end===h))!==d.a?u=d.c:m=!0;break}case 19:{let p=Ei(t,e,h,b,u+1,f,o,l);p?(h=p.end,u=d.a):m=!0;break}case 20:f[d.a*2+1]>=0?u++:u=d.b;break;default:throw new Error("regex "+d.o)}if(c.length>6e6){let p=new Error("stack");throw p.deep=!0,p}if(m)for(;;){if(!c.length)return null;let p=c.pop(),g=c.pop();if(p===0){f[g]=c.pop();continue}if(p===1){u=g,h=c.pop();break}let _=c.pop(),w=c.pop();if(p===2){h=w,u=g,w>_&&c.push(w-1,_,g,2);break}let E=a[g];if(w<b&&E.a(e[w])){h=w+1,h<_&&c.push(h,_,g,3),u=g+1;break}}}}function hf(t,e,s,n,r,i){let o=t.first,l=0;for(let a=s;a<=n;a++){if(r==="search"){if(o){for(;a<n&&!o(e[a]);)a++;if(a>=n)return null}if(t.bos&&a>0)return null}let f=r==="full"?nu(t,e,a,n,i):Ei(t,e,a,n,0,null,i,l);if(f)return f.cap[0]=a,f.cap[1]=f.end,f.cap;if(r!=="search")return null}return null}function nu(t,e,s,n,r){if(!t.full){let i=t.code.slice(0,-1).map(o=>({...o}));i.push({o:"eos",k:11},{o:"ok",k:9}),t.full={...t,code:i}}return t.full.must=t.must,Ei(t.full,e,s,n,0,null,r,0)}var _f=(t,e)=>{let s=Lt("error","re");s.gs={msg:$=>$.re?.msg??null,pos:$=>$.re?.pos??null,pattern:$=>$.re?.pat??null,lineno:()=>1,colno:$=>($.re?.pos??0)+1};let n=$=>{let I=P($);if(typeof I=="string")return I;if(I instanceof G||I instanceof pe)return Ke(I.b)},r=$=>$ instanceof G||$ instanceof pe,i=($,I)=>$?new G(ot(I)):I,o=0,l=()=>{let $=performance.now();if(o||(o=$),e.job?.aborted)throw o=0,new U(xe("KeyboardInterrupt"));$-o>4e3&&(o=0,y("TimeoutError","this pattern tried too many ways, so the simulation stopped it. This is called catastrophic backtracking"))},a=new Map,f=["ASCII","IGNORECASE","LOCALE","MULTILINE","DOTALL","UNICODE","VERBOSE"],c={ASCII:256,IGNORECASE:2,LOCALE:4,MULTILINE:8,DOTALL:16,UNICODE:32,VERBOSE:64},u=qe("RegexFlag","re",{make:["v",([$])=>h(Number(P($)))]});u.bases=[k.int],u.mro=[u,k.int,k.object];let h=$=>{let I=Ge(u,{v:$});return I.rep=()=>f.filter(C=>$&c[C]).map(C=>`re.${C}`).join("|")||"re.NOFLAG",I};{let $=ie("__or__",2,2,([C,q])=>h(P(C)|P(q)),{owner:u}),I=ie("__and__",2,2,([C,q])=>h(P(C)&P(q)),{owner:u});u.native=!1,u.d.set("__or__",$),u.d.set("__ror__",$),u.d.set("__and__",I),u.d.set("__rand__",I),u.native2=!0}let b=($,I=0)=>{if($?.cls===je)return I&&y("ValueError","cannot process flags argument with a compiled pattern"),$;I=Number(P(I));let C=n($);C===void 0&&y("TypeError","first argument must be string or compiled pattern");let q=r($),z=`${q}${I}:${C}`,se=a.get(z);if(se)return se;let K,Pe;try{K=uf(C,I,q),Pe=pf(df(K))}catch(Je){if(!(Je instanceof Rn))throw Je;let ct=xe(s,Je.pos===null?Je.msg:`${Je.msg} at position ${Je.pos}`);throw ct.re={msg:Je.msg,pos:Je.pos,pat:$},new U(ct)}let Re=Ge(je,{src:$,s:C,b:q,t:K,B:Pe,fl:K.flags});return Re.rep=()=>{let Je=f.filter(Mt=>I&c[Mt]||K.flags&c[Mt]&&Mt!=="UNICODE").map(Mt=>`re.${Mt}`).join("|"),ct=V($);return`re.compile(${ct.length>200?ct.slice(0,200):ct}${Je?", "+Je:""})`},a.size>500&&a.clear(),a.set(z,Re),Re},x=($,I)=>{let C=n(I);if(C===void 0&&y("TypeError",`expected string or bytes-like object, got '${R(I)}'`),r(I)!==$.b&&y("TypeError",$.b?"cannot use a bytes pattern on a string-like object":"cannot use a string pattern on a bytes-like object"),m&&m.s===C)return m;let q,z=/[\ud800-\udfff]/.test(C);if(z)q=Uint32Array.from([...C],se=>se.codePointAt(0));else{q=new Uint16Array(C.length);for(let se=0;se<C.length;se++)q[se]=C.charCodeAt(se)}return m={s:C,a:q,sur:z,C:z?[...C]:null},m},m=null,d=($,I,C)=>$.sur?$.C.slice(I,C).join(""):$.s.slice(I,C),p=($,I,C,q,z)=>{o=0;try{return hf($.B,I.a,C,Math.min(q,I.a.length),z,l)}catch(se){throw se.deep&&y("RecursionError","this pattern needs too much memory for the simulation"),se}},g=($,I,C,q,z,se)=>{let K=Ge(Xe,{P:$,S:I,x:C,cap:q,pos:z,endp:se});return K.rep=()=>{let Pe=L(K,0),Re=V(Pe);return`<re.Match object; span=(${q[0]}, ${q[1]}), match=${Re.length>50?Re.slice(0,50):Re}>`},K},_=($,I,C)=>I===null?C:Math.max(0,Math.min($.a.length,Number(I))),w=$=>["string pos=0 endpos=None",([I,C,q,z])=>{let se=x(I,C),K=_(se,z,se.a.length),Pe=_(se,q,0),Re=Pe>K?null:p(I,se,Pe,K,$);return Re?g(I,se,C,Re,Pe,K):null}],E=function*($,I,C,q){let z=C,se=-1;for(;z<=q;){let K;$.B.must=se;try{K=p($,I,z,q,"search")}finally{$.B.must=-1}if(!K)return;yield K,z=K[1],se=K[1]===K[0]?K[1]:-1}},S=($,I)=>{let C=P(I);return typeof C=="string"?C=$.P.t.names.get(C):ue(C)?C=Number(C):C=void 0,(C===void 0||C<0||C>$.P.t.groups)&&y("IndexError","no such group"),C},L=($,I,C=null)=>$.cap[I*2]<0||$.cap[I*2+1]<0?C:i($.P.b,d($.S,$.cap[I*2],$.cap[I*2+1])),W=($,I)=>{if(!I.includes("\\"))return[I];let C=[],q="",z=(K,Pe)=>{let Re=xe(s,`${K} at position ${Pe}`);throw Re.re={msg:K,pos:Pe,pat:I},new U(Re)},se=(K,Pe)=>{K>$.t.groups&&z(`invalid group reference ${K}`,Pe),q&&C.push(q),q="",C.push(K)};for(let K=0;K<I.length;K++){if(I[K]!=="\\"){q+=I[K];continue}let Pe=I[++K];if(Pe===void 0&&z("bad escape (end of pattern)",K-1),Pe==="g"){let Re=/^<([^>]*)>/.exec(I.slice(K+1));Re||z(I[K+1]==="<"?"missing >, unterminated name":"missing <",K+1);let Je=Re[1];if(Je||z("missing group name",K+2),/^\d+$/.test(Je))se(+Je,K+2);else{/^[\p{L}_][\p{L}\p{N}_]*$/u.test(Je)||z(`bad character in group name ${V(Je)}`,K+2);let ct=$.t.names.get(Je);ct===void 0&&y("IndexError",`unknown group name ${V(Je)}`),se(ct,K+2)}K+=Re[0].length}else if(Pe==="0"){let Re=/^0[0-7]{0,2}/.exec(I.slice(K));q+=String.fromCharCode(parseInt(Re[0],8)),K+=Re[0].length-1}else if(/[1-9]/.test(Pe)){let Re=/^\d{1,2}/.exec(I.slice(K));se(+Re[0],K),K+=Re[0].length-1}else"abfnrtv\\".includes(Pe)?q+={a:"\x07",b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v","\\":"\\"}[Pe]:/[A-Za-z]/.test(Pe)?z(`bad escape \\${Pe}`,K-1):q+="\\"+Pe}return q&&C.push(q),C},we=function*([$,I,C,q]){let z=x($,C),se=I instanceof Se||I instanceof Ae||I instanceof $e||I instanceof he&&n(I)===void 0,K=null;if(!se){let ct=n(I);ct===void 0&&y("TypeError",`decoding to str: need a bytes-like object, ${R(I)} found`),r(I)!==$.b&&y("TypeError","sequence item 1: expected "+($.b?"a bytes-like object, str found":"str instance, bytes found")),K=W($,ct)}let Pe="",Re=0,Je=0;q=Number(q);for(let ct of E($,z,0,z.a.length)){if(q&&Je>=q)break;let Mt=g($,z,C,ct,0,z.a.length);if(Pe+=d(z,Re,ct[0]),se){let Ne=yield*t.callG(I,[Mt]),as=n(Ne);as===void 0&&y("TypeError",`sequence item ${Je?1:0}: expected str instance, ${R(Ne)} found`),Pe+=as}else for(let Ne of K)Pe+=typeof Ne=="number"?n(L(Mt,Ne,"")):Ne;Re=ct[1],Je++}return[i($.b,Pe+d(z,Re,z.a.length)),Je]},je=qe("Pattern","re",{m:{search:w("search"),match:w("match"),fullmatch:w("full"),findall:["string pos=0 endpos=None",([$,I,C,q])=>{let z=x($,I),se=[],K=$.t.groups;for(let Pe of E($,z,_(z,C,0),_(z,q,z.a.length))){let Re={P:$,S:z,cap:Pe},Je=$.b?i(!0,""):"";se.push(K===0?L(Re,0):K===1?L(Re,1,Je):new B(Array.from({length:K},(ct,Mt)=>L(Re,Mt+1,Je))))}return ne(se)}],finditer:["string pos=0 endpos=None",([$,I,C,q])=>{let z=x($,I),se=E($,z,_(z,C,0),_(z,q,z.a.length));return new Te(()=>{let K=se.next();return K.done?F:g($,z,I,K.value,0,z.a.length)},"callable_iterator")}],sub:["repl string count=0",function*($){return(yield*we($))[0]}],subn:["repl string count=0",function*($){return Y(...yield*we($))}],split:["string maxsplit=0",([$,I,C])=>{let q=x($,I),z=[],se=0,K=0;for(let Pe of E($,q,0,q.a.length)){if(C&&K>=C)break;z.push(i($.b,d(q,se,Pe[0])));for(let Re=1;Re<=$.t.groups;Re++)z.push(L({P:$,S:q,cap:Pe},Re));se=Pe[1],K++}return z.push(i($.b,d(q,se,q.a.length))),ne(z)}]},get:{pattern:$=>$.src,flags:$=>$.fl,groups:$=>$.t.groups,groupindex:$=>{let I=new D;for(let[C,q]of $.t.names)I.set(C,q);return I}}}),Xe=qe("Match","re",{m:{group:["*g",([$,I])=>I.length?I.length===1?L($,S($,I[0])):new B(I.map(C=>L($,S($,C)))):L($,0)],groups:["default=None",([$,I])=>new B(Array.from({length:$.P.t.groups},(C,q)=>L($,q+1,I)))],groupdict:["default=None",([$,I])=>{let C=new D;for(let[q,z]of $.P.t.names)C.set(q,L($,z,I));return C}],start:["group=0",([$,I])=>$.cap[S($,I)*2]],end:["group=0",([$,I])=>$.cap[S($,I)*2+1]],span:["group=0",([$,I])=>{let C=S($,I);return Y($.cap[C*2],$.cap[C*2+1])}],expand:["template",([$,I])=>W($.P,n(I)).map(C=>typeof C=="number"?n(L($,C,"")):C).join("")],__getitem__:["g",([$,I])=>L($,S($,I))]},get:{string:$=>$.x,re:$=>$.P,pos:$=>$.pos,endpos:$=>$.endp,lastindex:$=>{let I=null,C=-1;for(let q=1;q<=$.P.t.groups;q++)$.cap[q*2+1]>=0&&$.cap[q*2+1]>C&&(C=$.cap[q*2+1],I=q);return I},lastgroup:$=>{let I=null,C=-1;for(let[q,z]of $.P.t.names)$.cap[z*2+1]>C&&(C=$.cap[z*2+1],I=q);return I}}});Object.defineProperty(Xe,"getitem",{value:null});let Ee=g,Q=je.d,oe=$=>Q.get($).f,M=($,I,C)=>[I,function*(q,z){let se=q[C],K=b(q[0],se),Pe=Q.get($).f([K,...q.slice(1,C)],null,z);return Pe&&typeof Pe.next=="function"&&Pe[Symbol.iterator]?yield*Pe:Pe}],de="pattern string flags=0",Ie=be("re",{error:s,Pattern:je,Match:Xe,RegexFlag:u,...ve({compile:["pattern flags=0",([$,I])=>b($,I)],search:M("search",de,2),match:M("match",de,2),fullmatch:M("fullmatch",de,2),findall:M("findall",de,2),finditer:M("finditer",de,2),sub:M("sub","pattern repl string count=0 flags=0",4),subn:M("subn","pattern repl string count=0 flags=0",4),split:M("split","pattern string maxsplit=0 flags=0",3),escape:["pattern",([$])=>{let I=n($).replace(/[\t\n\v\f\r #$&()*+\-.?[\\\]^{|}~]/g,"\\$&");return i(r($),I)}],purge:["",()=>(a.clear(),null)]})});for(let[$,I]of Object.entries(c))Ie.d.set($,h(I));for(let[$,I]of[["A","ASCII"],["I","IGNORECASE"],["M","MULTILINE"],["S","DOTALL"],["X","VERBOSE"],["U","UNICODE"],["L","LOCALE"]])Ie.d.set($,h(c[I]));return Ie.d.set("NOFLAG",h(0)),Ie.d.set("PatternError",s),Object.assign(je,{generic:!0}),Ie};var Dt={},Ze=(t,e="a bytes-like object is required, not ")=>{if(t instanceof G||t instanceof pe)return t.b;y("TypeError",`${e}'${R(t)}'`)},tt=t=>new G(t),Er=t=>{let e=P(t);return typeof e=="string"?(/[^\x00-\x7f]/.test(e)&&y("ValueError","string argument should contain only ASCII characters"),ot(e)):Ze(t,"argument should be a bytes-like object or ASCII string, not ")},Yo=Lt("JSONDecodeError","json.decoder",k.ValueError);Yo.gs={msg:t=>t.j[0],doc:t=>t.j[1],pos:t=>t.j[2],lineno:t=>t.j[3],colno:t=>t.j[4]};var Ko=(t,e,s,n)=>{let r=e.slice(0,s).split(`
`).length,i=s-e.lastIndexOf(`
`,s-1),o=xe(Yo,`${t}: line ${r} column ${i} (char ${s})`);o.j=[t,e,s,r,i];let l=new U(o);return n!==void 0&&Rt(l,n),l},mf=["json/__init__.py",346,"loads","return _default_decoder.decode(s)","_default_decoder.decode(s)"],ru=["json/decoder.py",337,"decode","obj, end = self.raw_decode(s, idx=_w(s, 0).end())","self.raw_decode(s, idx=_w(s, 0).end())"];function*iu(t,e,s){let n=0,r=t.length,i=e.tr??[],o=(u,h)=>{let b=u==="Expecting value";throw Ko(u,t,h,[...i,mf,ru,b?["json/decoder.py",355,"raw_decode",'raise JSONDecodeError("Expecting value", s, err.value) from None']:["json/decoder.py",353,"raw_decode","obj, end = self.scan_once(s, idx)","self.scan_once(s, idx)"]])},l=()=>{for(;n<r&&` 	
\r`.includes(t[n]);)n++},a=()=>{let u=n-1,h="";for(;;){let b=/[^"\\\x00-\x1f]*/y;b.lastIndex=n;let x=b.exec(t)[0];h+=x,n+=x.length;let m=t[n];if(m===void 0&&o("Unterminated string starting at",u),m==='"')return n++,h;m!=="\\"&&o("Invalid control character at",n);let d=t[n+1];d===void 0&&o("Unterminated string starting at",u);let p={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[d];if(p)h+=p,n+=2;else if(d==="u"){let g=t.slice(n+2,n+6);/^[0-9a-fA-F]{4}$/.test(g)||o("Invalid \\uXXXX escape",n+1),h+=String.fromCharCode(parseInt(g,16)),n+=6}else o("Invalid \\escape",n)}},f=function*(u){u>900&&y("RecursionError","maximum recursion depth exceeded while decoding a JSON array from a unicode string");let h=t[n];if(h==='"')return n++,a();if(h==="{"){n++;let m=[];if(l(),t[n]==="}")n++;else for(;;){l(),t[n]!=='"'&&o("Expecting property name enclosed in double quotes",n),n++;let p=a();if(l(),t[n]!==":"&&o("Expecting ':' delimiter",n),n++,l(),m.push([p,yield*f(u+1)]),l(),t[n]==="}"){n++;break}t[n]!==","&&o("Expecting ',' delimiter",n);let g=n;n++,l(),t[n]==="}"&&o("Expecting property name enclosed in double quotes",n)}if(e.pairs)return yield*s.callG(e.pairs,[ne(m.map(p=>new B(p)))]);let d=new D;for(let[p,g]of m)d.set(p,g);return e.hook?yield*s.callG(e.hook,[d]):d}if(h==="["){n++;let m=[];if(l(),t[n]==="]")return n++,ne(m);for(;;){if(l(),m.push(yield*f(u+1)),(m.length&4095)===0&&(yield Vs),l(),t[n]==="]")return n++,ne(m);t[n]!==","&&o("Expecting ',' delimiter",n),n++}}for(let[m,d]of[["null",null],["true",!0],["false",!1],["NaN",Z(NaN)],["Infinity",Z(1/0)],["-Infinity",Z(-1/0)]])if(t.startsWith(m,n))return n+=m.length,d;let b=/-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/y;b.lastIndex=n;let x=b.exec(t);return x||o("Expecting value",n),n+=x[0].length,x[1]||x[2]?e.pf?yield*s.callG(e.pf,[x[0]]):Z(+x[0]):e.pi?yield*s.callG(e.pi,[x[0]]):Kr(x[0],10)};if(t.startsWith("\uFEFF"))throw Ko("Unexpected UTF-8 BOM (decode using utf-8-sig)",t,0,[...i,["json/__init__.py",337,"loads",'raise JSONDecodeError("Unexpected UTF-8 BOM (decode using utf-8-sig)",']]);l();let c=yield*f(0);if(l(),n<r)throw Ko("Extra data",t,n,[...i,mf,["json/decoder.py",340,"decode",'raise JSONDecodeError("Extra data", s, end)']]);return c}var ou={'"':'\\"',"\\":"\\\\","\n":"\\n","\r":"\\r","	":"\\t","\f":"\\f","\b":"\\b"},gf=(t,e)=>'"'+t.replace(e?/["\\\x00-\x1f\x7f-\uffff]/g:/["\\\x00-\x1f]/g,s=>ou[s]??(s===""&&!e||s===""?s:"\\u"+s.charCodeAt(0).toString(16).padStart(4,"0")))+'"';function*au(t,e,s){let n=new Set,r=l=>Number.isFinite(l)?xn(l):(e.nan||y("ValueError",`Out of range float values are not JSON compliant: ${xn(l)}`),Number.isNaN(l)?"NaN":l>0?"Infinity":"-Infinity"),i=l=>e.indent===null?"":`
`+e.indent.repeat(l),o=function*(l,a){let f=P(l);if(typeof f=="string")return gf(f,e.asc);if(f===null)return"null";if(typeof f=="boolean"||ue(f))return String(f);if(f instanceof fe)return r(f.v);if(l instanceof ce||l instanceof B){if(!l.a.length)return"[]";n.has(l)&&y("ValueError","Circular reference detected"),n.add(l);let u=[];for(let h of l.a)u.push(yield*o(h,a+1));return n.delete(l),`[${i(a+1)}${u.join(e.isep+i(a+1))}${i(a)}]`}if(l instanceof D){if(!l.size)return"{}";n.has(l)&&y("ValueError","Circular reference detected"),n.add(l);let u=l.items();if(e.sort){u=[...u];let b=ne(u.map(m=>m[0]));u=(yield*s.callG(s.builtins.get("sorted"),[b])).a.map(m=>[m,l.get(m)])}let h=[];for(let[b,x]of u){let m=P(b),d;if(typeof m=="string")d=m;else if(m instanceof fe)d=r(m.v);else if(m===null||typeof m=="boolean")d=String(m);else if(ue(m))d=String(m);else{if(e.skip)continue;y("TypeError",`keys must be str, int, float, bool or None, not ${R(b)}`)}h.push(gf(d,e.asc)+e.ksep+(yield*o(x,a+1)))}return n.delete(l),h.length?`{${i(a+1)}${h.join(e.isep+i(a+1))}${i(a)}}`:"{}"}if(e.dflt)return yield*o(yield*s.callG(e.dflt,[l]),a);let c=new U(xe("TypeError",`Object of type ${R(l)} is not JSON serializable`));throw Rt(c,[["json/__init__.py",231,"dumps","return _default_encoder.encode(obj)","_default_encoder.encode(obj)"],["json/encoder.py",200,"encode","chunks = self.iterencode(o, _one_shot=True)","self.iterencode(o, _one_shot=True)"],["json/encoder.py",258,"iterencode","return _iterencode(o, 0)","_iterencode(o, 0)"],["json/encoder.py",180,"default","raise TypeError(f'Object of type {o.__class__.__name__} '"]])};return yield*o(t,0)}Dt._json=()=>be("_json",{JSONDecodeError:Yo,...ve({loads:["s hook=None pairs=None pf=None pi=None load=False",function*([t,e,s,n,r,i],o){let l=P(t),a;return typeof l=="string"?a=l:l instanceof G||l instanceof pe?a=Ts(l.b):y("TypeError",`the JSON object must be str, bytes or bytearray, not ${R(t)}`),yield*iu(a,{hook:e,pairs:s,pf:n,pi:r,tr:i?[["json/__init__.py",293,"load","return loads(fp.read(),","loads(fp.read(),"]]:[]},o)}],dumps:["x indent isep ksep sort asc dflt skip nan",function*([t,e,s,n,r,i,o,l,a],f){return yield*au(t,{indent:e===null?null:ue(e)?" ".repeat(Math.max(0,Number(e))):e,isep:s,ksep:n,sort:J(r),asc:J(i),dflt:o,skip:J(l),nan:J(a)},f)}]})});var Mn=t=>btoa(Ke(t)),kf=Lt("Error","binascii",k.ValueError),rs=t=>{throw new U(xe(kf,t))},vf=(t,e=!1)=>{let s=Ke(t),n=0,r=[],i=0,o=0,l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";e&&s[0]==="="&&rs("Leading padding not allowed");for(let a=0;a<s.length;a++){let f=s[a];if(f==="="){if(e&&n===0&&a&&rs("Excess data after padding"),n>=2&&n+ ++o>=4)return e&&a+1<s.length&&rs("Excess data after padding"),r.push(...n===2?[i>>4]:[i>>10,i>>2&255]),Uint8Array.from(r);continue}let c=l.indexOf(f);if(c<0){e&&rs("Only base64 data is allowed");continue}e&&o&&rs("Discontinuous padding not allowed"),o=0,i=i<<6|c,++n===4&&(r.push(i>>16&255,i>>8&255,i&255),n=0,i=0)}return n&&(n===1&&rs(`Invalid base64-encoded string: number of data characters (${r.length/3*4+1}) cannot be 1 more than a multiple of 4`),rs("Incorrect padding")),Uint8Array.from(r)},Fn=t=>Array.from(t,e=>e.toString(16).padStart(2,"0")).join(""),Ef=t=>{let e=Ke(Er(t));return e.length%2&&rs("Odd-length string"),/[^0-9a-fA-F]/.test(e)&&rs("Non-hexadecimal digit found"),Uint8Array.from(e.match(/../g)??[],s=>parseInt(s,16))};Dt.binascii=()=>be("binascii",{Error:kf,...ve({hexlify:["data sep=None bytes_per_sep=1",([t,e,s])=>tt(ot(e===null?Fn(Ze(t)):Fn(Ze(t)).match(new RegExp(`.{1,${s*2}}`,"g")).join(typeof e=="string"?e:Ke(e.b))))],unhexlify:["hexstr",([t])=>tt(Ef(t))],b2a_base64:["data * newline=True",([t,e])=>tt(ot(Mn(Ze(t))+(J(e)?`
`:"")))],a2b_base64:["data * strict_mode=False",([t,e])=>tt(vf(Er(t),J(e)))],crc32:["data crc=0",([t,e])=>Ur(Ze(t),Number(e))]})});var lu=Dt.binascii;Dt.binascii=(...t)=>{let e=lu(...t);return e.d.set("b2a_hex",e.d.get("hexlify")),e.d.set("a2b_hex",e.d.get("unhexlify")),e};var fu=t=>{let e="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",s="",n=0,r=0;for(let i of t){for(r=r<<8|i,n+=8;n>=5;)n-=5,s+=e[r>>n&31];r&=(1<<n)-1}return n&&(s+=e[r<<5-n&31]),s.padEnd(Math.ceil(s.length/8)*8,"=")},Nf=(t,e)=>Rt(t,e),Ni=(t,e,s)=>{let n=Er(t);e&&(n=n.map(r=>r===45?43:r===95?47:r));try{return tt(vf(n,s))}catch(r){throw Nf(r,[["base64.py",88,"b64decode","return binascii.a2b_base64(s, strict_mode=validate)","binascii.a2b_base64(s, strict_mode=validate)"]])}};Dt.base64=()=>be("base64",ve({b64encode:["s altchars=None",([t,e])=>{let s=Mn(Ze(t));if(e){let n=Ke(Ze(e));s=s.replace(/\+/g,n[0]).replace(/\//g,n[1])}return tt(ot(s))}],b64decode:["s altchars=None validate=False",([t,e,s])=>Ni(t,e&&Ke(Ze(e))==="-_",J(s))],standard_b64encode:["s",([t])=>tt(ot(Mn(Ze(t))))],standard_b64decode:["s",([t])=>Ni(t)],urlsafe_b64encode:["s",([t])=>tt(ot(Mn(Ze(t)).replace(/\+/g,"-").replace(/\//g,"_")))],urlsafe_b64decode:["s",([t])=>Ni(t,!0)],b16encode:["s",([t])=>tt(ot(Fn(Ze(t)).toUpperCase()))],b16decode:["s casefold=False",([t,e])=>{let s=Ke(Er(t));return/[^0-9A-F]/.test(J(e)?s.toUpperCase():s)&&rs("Non-base16 digit found"),tt(Ef(tt(ot(s))))}],b32encode:["s",([t])=>tt(ot(fu(Ze(t))))],b32decode:["s casefold=False map01=None",([t])=>{let e=Ke(Er(t));e.length%8&&rs("Incorrect padding");let s=0,n=0,r=[];for(let i of e.replace(/=+$/,"")){let o="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(i);o<0&&rs("Non-base32 digit found"),s=s<<5|o,n+=5,n>=8&&(n-=8,r.push(s>>n&255),s&=(1<<n)-1)}return tt(Uint8Array.from(r))}],encodebytes:["s",([t])=>tt(ot(Mn(Ze(t)).replace(/.{1,76}/g,`$&
`)))],decodebytes:["s",([t])=>Ni(t)]}));var Tf=Lt("error","struct"),is=t=>{throw new U(xe(Tf,t))},bf={x:1,c:1,b:1,B:1,"?":1,h:2,H:2,i:4,I:4,l:4,L:4,q:8,Q:8,e:2,f:4,d:8,s:1,p:1,n:8,N:8,P:8},vr=t=>{let e=typeof t=="string"?t:Ke(t.b),s="@=<>!".includes(e[0])?e[0]:"@",n=s==="@",r=[],i=0,o=e.replace(/^[@=<>!]/,"");/^\d+$/.test(o)&&is("repeat count given without format specifier");for(let l of o.matchAll(/(\d*)([a-zA-Z?])|\s+|(.)/g)){if(!l[2]){l[3]&&is("bad char in struct format");continue}(!bf[l[2]]||!n&&"nNP".includes(l[2]))&&is("bad char in struct format");let a=l[1]===""?1:+l[1],f=n&&"lL".includes(l[2])?8:bf[l[2]],c=()=>{n&&f>1&&(i=Math.ceil(i/f)*f)};if(l[2]==="s"||l[2]==="p")r.push({c:l[2],n:a,off:i}),i+=a;else if(a===0)c();else for(let u=0;u<a;u++)c(),l[2]!=="x"&&r.push({c:l[2],z:f,off:i}),i+=f}return{le:s==="<"||n||s==="=",L:r,size:i,t:e}},cu=(t,e)=>{let s=vr(t);s.L.length!==e.length&&is(`pack expected ${s.L.length} items for packing (got ${e.length})`);let n=new Uint8Array(s.size),r=new DataView(n.buffer);return s.L.forEach((i,o)=>{let l=e[o];if(i.c==="s"){l instanceof G||l instanceof pe||is("argument for 's' must be a bytes object"),n.set(l.b.slice(0,i.n),i.off);return}if(i.c==="c"){(!(l instanceof G)||l.b.length!==1)&&is("char format requires a bytes object of length 1"),n[i.off]=l.b[0];return}if(i.c==="?"){n[i.off]=+J(l);return}if("fde".includes(i.c)){let m=P(l);!(m instanceof fe)&&!ue(m)&&is("required argument is not a float");let d=bt(m);i.c==="d"?r.setFloat64(i.off,d,s.le):r.setFloat32(i.off,d,s.le);return}let a=P(l);ue(a)||is("required argument is not an integer");let f=ye(typeof a=="boolean"?+a:a),c=/[bhilqn]/.test(i.c),u=BigInt(i.z*8),h=c?-(1n<<u-1n):0n,b=c?(1n<<u-1n)-1n:(1n<<u)-1n;(f<h||f>b)&&(i.z===8&&is(c?"int too large to convert":f<0n?"argument out of range":"int too large to convert"),is(`'${i.c}' format requires ${h} <= number <= ${b}`));let x=BigInt.asUintN(Number(u),f);for(let m=0;m<i.z;m++)n[s.le?i.off+m:i.off+i.z-1-m]=Number(x&255n),x>>=8n}),n},Ho=(t,e,s=0)=>{let n=new DataView(e.buffer,e.byteOffset,e.length);return new B(t.L.map(r=>{let i=s+r.off;if(r.c==="s")return tt(e.slice(i,i+r.n));if(r.c==="c")return tt(e.slice(i,i+1));if(r.c==="?")return e[i]!==0;if(r.c==="d")return Z(n.getFloat64(i,t.le));if(r.c==="f")return Z(n.getFloat32(i,t.le));let o=0n;for(let l=0;l<r.z;l++)o=o<<8n|BigInt(e[t.le?i+r.z-1-l:i+l]);return/[bhilqn]/.test(r.c)&&(o=BigInt.asIntN(r.z*8,o)),De(o)}))};Dt.struct=()=>be("struct",{error:Tf,...ve({pack:["fmt *v",([t,e])=>tt(cu(t,e))],unpack:["fmt buffer",([t,e])=>{let s=vr(t),n=Ze(e);return n.length!==s.size&&is(`unpack requires a buffer of ${s.size} bytes`),Ho(s,Uint8Array.from(n))}],unpack_from:["fmt buffer offset=0",([t,e,s])=>{let n=vr(t),r=Uint8Array.from(Ze(e));return r.length-s<n.size&&is(`unpack_from requires a buffer of at least ${n.size+s} bytes for unpacking ${n.size} bytes at offset ${s} (actual buffer size is ${r.length})`),Ho(n,r,s)}],calcsize:["fmt",([t])=>vr(t).size],iter_unpack:["fmt buffer",([t,e])=>{let s=vr(t),n=Uint8Array.from(Ze(e)),r=0;return new Te(()=>{if(r>=n.length)return F;let i=Ho(s,n,r);return r+=s.size,i},"unpack_iterator")}]})});var Sf=(t,e)=>{let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},uu={"sha3-256":"sha3_256","sha3-512":"sha3_512",sha:"sha1"},Xo=t=>(typeof P(t)=="string"&&y("TypeError","Strings must be encoded before hashing"),Ze(t,"object supporting the buffer API required, not ").slice());Dt.hashlib=()=>{let t=qe("HASH","_hashlib",{m:{update:["data",([r,i])=>(r.b=Sf(r.b,Xo(i)),null)],digest:["length=None",([r,i])=>tt(r.f(r.b,i??void 0))],hexdigest:["length=None",([r,i])=>Fn(r.f(r.b,i??void 0))],copy:["",([r])=>Ge(t,{...r,b:r.b.slice(),rep:void 0})]},get:{name:r=>r.n,digest_size:r=>Zt[r.n][1],block_size:r=>Zt[r.n][2]}}),e=(r,i)=>{let o=Ge(t,{n:r,f:Zt[r][0],b:i===null?new Uint8Array(0):Xo(i)});return o.rep=()=>`<${r} _hashlib.HASH object @ 0x7f1a2c40d0f0>`,o},s={};for(let r of Object.keys(Zt))s[r]=["data=None * usedforsecurity=True digest_size=None key=None",([i,,o,l])=>{let a=e(r,i);if(r.startsWith("blake2")&&(o!==null||l!==null)){let f=l===null?void 0:Ze(l);a.f=c=>Ua(r==="blake2b",c,o??Zt[r][1],f)}return a}];let n=Object.keys(Zt);return be("hashlib",{algorithms_available:null,algorithms_guaranteed:null,...ve({...s,new:["name data=None * usedforsecurity=True",([r,i])=>{let o=uu[r.toLowerCase()]??r.toLowerCase().replace(/^sha3-/,"sha3_");if(!Zt[o])throw Nf(new U(xe("ValueError",`unsupported hash type ${r}`)),[["hashlib.py",166,"__hash_new","return __get_builtin_constructor(name)(data)","__get_builtin_constructor(name)"],["hashlib.py",123,"__get_builtin_constructor","raise ValueError('unsupported hash type ' + name)"]]);return e(o,i)}],pbkdf2_hmac:["hash_name password salt iterations dklen=None",function*([r,i,o,l,a]){Zt[r]||y("ValueError",`unsupported hash type ${r}`),l<1&&y("ValueError","iteration value must be great than 0.");let f=Ba(r,Uint8Array.from(Ze(i)),Uint8Array.from(Ze(o)),Number(l),a===null?Zt[r][1]:ee(a));for(;;){let c=f.next();if(c.done)return tt(c.value);yield Vs}}],file_digest:["fileobj digest",function*([r,i],o){let l=e(i,null);return l.b=(yield*o.callG(o.getattr(r,"read"),[])).b,l}]}),algorithms_:Y(...n)})};{let t=Dt.hashlib;Dt.hashlib=e=>{let s=t(e),n=e.callSync(e.builtins.get("set"),[s.d.get("algorithms_")]);return s.d.del("algorithms_"),s.d.set("algorithms_available",n),s.d.set("algorithms_guaranteed",n),s}}var $f=(t,e)=>{let s=P(t),n=P(e);return typeof s!=typeof n&&y("TypeError",`a bytes-like object is required, not '${typeof s=="string"?R(t):R(e)}'`),typeof s=="string"?(/[^\x00-\x7f]/.test(s+n)&&y("TypeError","comparing strings with non-ASCII characters is not supported"),s===n):Fe(t,e)},yf=t=>{let e=typeof P(t)=="string"?P(t):t?.name??"";return Zt[e]?e:y("ValueError",`unsupported hash type ${e}`)};Dt.hmac=()=>{let t=qe("HMAC","hmac",{m:{update:["msg",([e,s])=>(e.b=Sf(e.b,Ze(s)),null)],digest:["",([e])=>tt(zr(e.n,e.k,e.b))],hexdigest:["",([e])=>Fn(zr(e.n,e.k,e.b))]},get:{name:e=>"hmac-"+e.n,digest_size:e=>Zt[e.n][1]}});return be("hmac",{HMAC:t,...ve({new:["key msg=None digestmod=''",([e,s,n])=>(n===""&&y("TypeError","Missing required argument 'digestmod'."),typeof P(e)=="string"&&y("TypeError","key: expected bytes or bytearray, but got 'str'"),Ge(t,{k:Ze(e),b:s===null?new Uint8Array(0):Xo(s),n:yf(n)}))],compare_digest:["a b /",([e,s])=>$f(e,s)],digest:["key msg digest",([e,s,n])=>tt(zr(yf(n),Ze(e),Ze(s)))]})})};Dt.secrets=(t,e)=>{let s=i=>crypto.getRandomValues(new Uint8Array(i)),n=i=>{i<=0&&y("ValueError","Upper bound must be positive.");let o=ye(i),l=js(o),a=Math.ceil(l/8);for(;;){let f=0n;for(let c of s(a))f=f<<8n|BigInt(c);if(f>>=BigInt(a*8-l),f<o)return De(f)}},r=i=>i===null?32:ee(i);return be("secrets",{DEFAULT_ENTROPY:32,...ve({token_bytes:["nbytes=None",([i])=>tt(s(r(i)))],token_hex:["nbytes=None",([i])=>Fn(s(r(i)))],token_urlsafe:["nbytes=None",([i])=>Mn(s(r(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")],randbelow:["exclusive_upper_bound",([i])=>n(i)],randbits:["k",([i])=>n(1n<<BigInt(i))],choice:["seq",([i],o)=>{let l=o.arr(i);return l.length||y("IndexError","Cannot choose from an empty sequence"),l[n(l.length)]}],compare_digest:["a b /",([i,o])=>$f(i,o)]})})};var jf=Lt("error","zlib"),Pf=t=>{let e=[];for(let s=0;s<t.length||s===0;s+=65535){let n=t.slice(s,s+65535),r=s+65535>=t.length;if(e.push(+r,n.length&255,n.length>>8,~n.length&255,~n.length>>8&255,...n),r)break}return e};function If(t,e=0){let s=[],n=0,r=0,i=h=>{for(;n<h;){if(e>=t.length)throw new Error("incomplete");r|=t[e++]<<n,n+=8}let b=r&(1<<h)-1;return r>>>=h,n-=h,b},o=h=>{let b=new Array(16).fill(0);for(let d of h)b[d]++;b[0]=0;let x=[0,0];for(let d=1;d<15;d++)x[d+1]=x[d]+b[d];let m=[];return h.forEach((d,p)=>{d&&(m[x[d]++]=p)}),{c:b,s:m}},l=h=>{let b=0,x=0,m=0;for(let d=1;d<16;d++){b|=i(1);let p=h.c[d];if(b-p<x)return h.s[m+b-x];m+=p,x=x+p<<1,b<<=1}throw new Error("invalid code")},a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],f=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],u=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];for(let h=0;!h;){h=i(1);let b=i(2);if(b===0){r=n=0;let d=t[e]|t[e+1]<<8;e+=4;for(let p=0;p<d;p++)s.push(t[e++]);continue}let x,m;if(b===1)x=o(Array.from({length:288},(d,p)=>p<144?8:p<256?9:p<280?7:8)),m=o(new Array(30).fill(5));else if(b===2){let d=i(5)+257,p=i(5)+1,g=i(4)+4,_=new Array(19).fill(0);for(let S=0;S<g;S++)_[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][S]]=i(3);let w=o(_),E=[];for(;E.length<d+p;){let S=l(w);if(S<16)E.push(S);else{let[L,W]=S===16?[E.at(-1),3+i(2)]:S===17?[0,3+i(3)]:[0,11+i(7)];for(let we=0;we<W;we++)E.push(L)}}x=o(E.slice(0,d)),m=o(E.slice(d))}else throw new Error("invalid block type");for(;;){let d=l(x);if(d<256)s.push(d),s.length>5e7&&y("MemoryError","");else{if(d===256)break;{let p=a[d-257]+i(f[d-257]),g=l(m),_=c[g]+i(u[g]);if(_>s.length)throw new Error("invalid distance too far back");for(let w=0;w<p;w++)s.push(s[s.length-_])}}}}return[Uint8Array.from(s),e]}var xf=t=>{let e=1,s=0;for(let n of t)e=(e+n)%65521,s=(s+e)%65521;return(s<<16|e)>>>0},Jo=t=>[t>>>24,t>>>16&255,t>>>8&255,t&255],wf=t=>{throw new U(xe(jf,t))};Dt.zlib=()=>be("zlib",{error:jf,...ve({compress:["data level=-1 wbits=15",([t])=>{let e=Ze(t);return tt(Uint8Array.from([120,156,...Pf(e),...Jo(xf(e))]))}],decompress:["data wbits=15 bufsize=16384",([t])=>{let e=Ze(t);((e[0]&15)!==8||(e[0]<<8|e[1])%31)&&wf("Error -3 while decompressing data: incorrect header check");try{return tt(If(e,2)[0])}catch(s){if(s instanceof U)throw s;wf(/incomplete/.test(s.message)?"Error -5 while decompressing data: incomplete or truncated stream":`Error -3 while decompressing data: ${s.message}`)}}],crc32:["data value=0",([t,e])=>Ur(Ze(t),Number(e))],adler32:["data value=1",([t])=>xf(Ze(t))]})});Dt._gzip=()=>be("_gzip",ve({compress:["data",([t])=>{let e=Ze(t),s=Ur(e),n=e.length;return tt(Uint8Array.from([31,139,8,0,0,0,0,0,0,255,...Pf(e),...Jo(s).reverse(),...Jo(n).reverse()]))}],decompress:["data",([t])=>{let e=Ze(t);if(e[0]!==31||e[1]!==139)return null;let s=10,n=e[3];n&4&&(s+=2+e[s]+(e[s+1]<<8));for(let r of[8,16])if(n&r){for(;e[s];)s++;s++}n&2&&(s+=2);try{return tt(If(e,s)[0])}catch(r){if(r instanceof U)throw r;y("EOFError","Compressed file ended before the end-of-stream marker was reached")}}]}));var Af=Lt("Error","_csv"),kr=t=>{throw new U(xe(Af,t))};Dt._csv=()=>{let t=qe("reader","_csv",{get:{line_num:i=>i.ln,dialect:()=>null},m:{__iter__:["",([i])=>i],__next__:["",function*([i],o){let l=[],a="",f=0,c=!1,u=i.D,h=()=>{l.push(c&&u.quoting!==2?a:u.quoting===2&&!c?Z(+a):a),a="",c=!1,f=0};for(;;){let b=yield*o.next(i.it);if(b===F){if(f===2||a||l.length)return f===2&&u.strict&&kr("unexpected end of data"),h(),ne(l);y("StopIteration")}let x=P(b);typeof x!="string"&&kr(`iterator should return strings, not ${R(b)} (the file should be opened in text mode)`),i.ln++;let m=0,d=!1;for(;m<x.length;m++){let p=x[m];if(f===2){if(u.escapechar&&p===u.escapechar){a+=x[++m]??`
`;continue}p===u.quotechar?u.doublequote&&x[m+1]===p?(a+=p,m++):f=3:a+=p;continue}if(p===`
`||p==="\r"){d=!0;break}if(p===u.delimiter){h(),f=1;continue}if((f===0||f===1)&&a===""&&!c){if(p===u.quotechar&&u.quoting!==3){f=2,c=!0;continue}if(p===" "&&u.skip)continue}if(u.escapechar&&p===u.escapechar){a+=x[++m]??"";continue}f===3&&u.strict&&kr(`'${u.delimiter}' expected after '${u.quotechar}'`),a+=p,f!==3&&(f=4)}if(f!==2)return!l.length&&!a&&!c&&f===0?ne([]):(h(),ne(l))}}]}}),e=i=>{let o=P(i);return o===null?"":o instanceof fe?V(o):Me(i)},s=qe("writer","_csv",{get:{dialect:()=>null},m:{writerow:["row",function*([i,o],l){return yield*l.callG(l.getattr(i.f,"write"),[yield*n(i,o,l)])}],writerows:["rows",function*([i,o],l){let a="";for(let f of yield*l.toArr(o))a+=yield*n(i,f,l);return yield*l.callG(l.getattr(i.f,"write"),[a]),null}]}}),n=function*(i,o,l){let a=i.D,f;try{f=yield*l.toArr(o)}catch(u){throw u instanceof U&&kr(`iterable expected, not ${R(o)}`),u}return f.map(u=>{let h=e(u),b=ue(P(u))||P(u)instanceof fe,x=a.quoting===1||a.quoting===2&&!b||a.quoting===0&&(h===""&&f.length===1||[...h].some(m=>m===a.delimiter||m===a.quotechar||m===`
`||m==="\r"||a.term.includes(m)));return a.quoting===3?([...h].some(d=>d===a.delimiter||d===`
`||d===a.quotechar)&&!a.escapechar&&kr("need to escape, but no escapechar set"),h.replace(/[\s\S]/g,d=>d===a.delimiter||d===`
`||d===a.quotechar?a.escapechar+d:d)):x?a.quotechar+h.split(a.quotechar).join(a.quotechar+a.quotechar)+a.quotechar:h}).join(a.delimiter)+a.term},r=(i,o)=>{let l=i instanceof D?i:new D,a=(c,u)=>{let h=o.get(c);return h!==void 0?h:l.get(c)??u},f={delimiter:a("delimiter",","),quotechar:a("quotechar",'"'),escapechar:a("escapechar",null),doublequote:J(a("doublequote",!0)),skip:J(a("skipinitialspace",!1)),term:a("lineterminator",`\r
`),quoting:Number(a("quoting",0)),strict:J(a("strict",!1))};(typeof f.delimiter!="string"||f.delimiter.length!==1)&&y("TypeError",'"delimiter" must be a 1-character string');for(let c of o.keys())["delimiter","quotechar","escapechar","doublequote","skipinitialspace","lineterminator","quoting","strict"].includes(c)||y("TypeError",`'${c}' is an invalid keyword argument for this function`);return f};return be("_csv",{Error:Af,...ve({reader:["f dialect=None **kw",([i,o,l],a)=>Ge(t,{it:a.iter(i),D:r(o,l),ln:0})],writer:["f dialect=None **kw",([i,o,l],a)=>(a.getattr(i,"write",F)===F&&y("TypeError",'argument 1 must have a "write" method'),Ge(s,{f:i,D:r(o,l)}))]})})};var Of=Dt;var Ve={};Ve.collections=String.raw`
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
`;var Cf=Ve;var _t={};_t.argparse=String.raw`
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
`;var Lf=_t;var wt={},lt=(t,e)=>_r(t,e),Qo=t=>t instanceof G,du={d:16384,f:32768,l:40960},pu=(t,e)=>t.users?.[e]?.uid??(e==="root"?0:65534),Ff=(t,e)=>t.users?._groups?.[e]??(e==="root"?0:65534),qf=Xt("stat_result","os",["st_mode","st_ino","st_dev","st_nlink","st_uid","st_gid","st_size","st_atime","st_mtime","st_ctime"],{st_atime:t=>Z(t.ms/1e3),st_mtime:t=>Z(t.ms/1e3),st_ctime:t=>Z(t.ms/1e3),st_mtime_ns:t=>BigInt(Math.round(t.ms))*1000000n,st_blocks:t=>Math.ceil(t.a[6]/4096)*8,st_blksize:()=>4096}),Si=(t,e)=>{let s=e.t==="d"?4096:t.vfs.size(e),n=Math.floor(e.m/1e3);return qf([du[e.t]|e.mode,e.ino,64769,e.links??(e.t==="d"?2+[...e.c.values()].filter(r=>r.t==="d").length:1),pu(t,e.u),Ff(t,e.g),s,n,n,n],{ms:e.m})},zt=(t,e,s=!0)=>(t.reap(),Ws(()=>{if(e==="")throw new Pt("ENOENT",e);return t.vfs.get(t.abs(e),{who:t.who,follow:s})},e)),Vt=(t,e,s=!0)=>(t.reap(),e===""?null:t.vfs.tryGet(t.abs(e),{who:t.who,follow:s})),Rf=t=>{if(!t)return".";let e=t.startsWith("/"),s=t.startsWith("//")&&!t.startsWith("///"),n=[];for(let r of t.split("/"))!r||r==="."||(r!==".."||!e&&!n.length||n.at(-1)===".."?n.push(r):n.length&&n.pop());return(s?"//":e?"/":"")+n.join("/")||"."},qn=t=>{let e=t[0];for(let s of t.slice(1))s.startsWith("/")?e=s:!e||e.endsWith("/")?e+=s:e+="/"+s;return e},Zo=t=>t.slice(t.lastIndexOf("/")+1),Mf=t=>{let e=t.lastIndexOf("/")+1,s=t.slice(0,e);return s&&!/^\/+$/.test(s)?s.replace(/\/+$/,""):s},hu=t=>{let e=t.lastIndexOf("/"),s=t.lastIndexOf(".");if(s<=e)return[t,""];for(let n=e+1;n<s;n++)if(t[n]!==".")return[t.slice(0,s),t.slice(s)];return[t,""]},_u=(t,e)=>{let s=t.abs(e);try{return t.vfs.real(s)}catch{try{return gt(Ye(s),t.vfs.real(us(s)))}catch{return s}}},mt=t=>["path /",([e],s)=>{let n=Qo(e),r=t(lt(e,s),s);return n&&typeof r=="string"?new G(Ft(r)):r}];wt["os.path"]=(t,e)=>be("posixpath",{sep:"/",pardir:"..",curdir:".",extsep:".",pathsep:":",devnull:"/dev/null",altsep:null,supports_unicode_filenames:!1,...ve({join:["a *p",([s,n])=>qn([s,...n].map(r=>((r===null||typeof P(r)!="string"&&!(r instanceof he)&&!Qo(r))&&y("TypeError",r===s?`expected str, bytes or os.PathLike object, not ${R(r)}`:`join() argument must be str, bytes, or os.PathLike object, not '${R(r)}'`),lt(r,t))))],basename:mt(Zo),dirname:mt(Mf),split:mt(s=>Y(Mf(s),Zo(s))),splitext:mt(s=>Y(...hu(s))),splitdrive:mt(s=>Y("",s)),normpath:mt(Rf),abspath:mt(s=>Rf(s.startsWith("/")?s:qn([e.cwd,s]))),realpath:["filename * strict=False",([s])=>_u(e,lt(s,t))],isabs:mt(s=>s.startsWith("/")),normcase:mt(s=>s),exists:mt(s=>!!Vt(e,s)),lexists:mt(s=>!!Vt(e,s,!1)),isfile:mt(s=>Vt(e,s)?.t==="f"),isdir:mt(s=>Vt(e,s)?.t==="d"),islink:mt(s=>Vt(e,s,!1)?.t==="l"),ismount:mt(s=>e.abs(s)==="/"),getsize:mt(s=>Si(e,Ti(e,s,62,"getsize")).a[6]),getmtime:mt(s=>Z(Ti(e,s,67,"getmtime").m/1e3)),getctime:mt(s=>Z(Ti(e,s,72,"getctime").m/1e3)),getatime:mt(s=>Z(Ti(e,s,57,"getatime").m/1e3)),expanduser:mt(s=>s[0]!=="~"?s:s.replace(/^~([^/]*)/,(n,r)=>r?e.users?.[r]?.home??n:e.env.HOME??"/")),expandvars:mt(s=>s.replace(/\$(\w+|\{[^}]*\})/g,(n,r)=>e.env[r.replace(/[{}]/g,"")]??n)),relpath:["path start=None",([s,n])=>{let r=e.abs(lt(s,t)).split("/").filter(Boolean),i=e.abs(n===null?".":lt(n,t)).split("/").filter(Boolean),o=0;for(;o<r.length&&o<i.length&&r[o]===i[o];)o++;return[...i.slice(o).map(()=>".."),...r.slice(o)].join("/")||"."}],commonprefix:["m",([s])=>{let n=t.arr(s).map(i=>lt(i,t));if(!n.length)return"";let r=n[0];for(let i of n)for(;!i.startsWith(r);)r=r.slice(0,-1);return r}],commonpath:["paths",([s])=>{let n=t.arr(s).map(o=>lt(o,t));n.length||y("ValueError","commonpath() arg is an empty sequence"),new Set(n.map(o=>o[0]==="/")).size>1&&y("ValueError","Can't mix absolute and relative paths");let r=n.map(o=>o.split("/").filter(l=>l&&l!==".")),i=0;for(;r.every(o=>o[i]!==void 0&&o[i]===r[0][i]);)i++;return(n[0][0]==="/"?"/":"")+r[0].slice(0,i).join("/")}],samefile:["a b",([s,n])=>zt(e,lt(s,t))===zt(e,lt(n,t))]})});var Ti=(t,e,s,n)=>{try{return zt(t,e)}catch(r){throw r instanceof U&&Rt(r,[["<frozen genericpath>",s,n,null]]),r}};wt.posixpath=wt["os.path"];wt.os=(t,e)=>{let s=e.vfs,n=()=>e.who,r=e.lib("os.path"),i=w=>w===null?".":lt(w,t),o=w=>(E,S)=>(e.reap(),w(E,S)),l=Ws,a=qe("_Environ","os",{base:k.dict,m:{__getitem__:["k",([w,E])=>{typeof P(E)!="string"&&y("TypeError",`str expected, not ${R(E)}`);let S=D.prototype.get.call(w,E);if(S===void 0)throw Rt(new U(xe("KeyError",E)),[["<frozen os>",685,"__getitem__",null]]);return S}],__setitem__:["k v",([w,E,S])=>(typeof P(S)!="string"&&y("TypeError",`str expected, not ${R(S)}`),D.prototype.set.call(w,E,S),e.env[E]=S,null)],__delitem__:["k",([w,E])=>(w.del(E)||y("KeyError",E),delete e.env[E],null)]}}),f=new D;for(let[w,E]of Object.entries(e.env))f.set(w,E);f.cls=a,a.native=!1,f.rep=()=>`environ({${f.items().map(([w,E])=>`${V(w)}: ${V(E)}`).join(", ")}})`;let c=qe("DirEntry","posix",{get:{name:w=>w.name,path:w=>w.path},m:{is_file:["* follow_symlinks=True",([w])=>Vt(e,w.path)?.t==="f"],is_dir:["* follow_symlinks=True",([w])=>Vt(e,w.path)?.t==="d"],is_symlink:["",([w])=>w.node.t==="l"],stat:["* follow_symlinks=True",([w,E])=>Si(e,zt(e,w.path,J(E)))],inode:["",([w])=>w.node.ino],__fspath__:["",([w])=>w.path]}}),u=qe("ScandirIterator","posix",{m:{__iter__:["",([w])=>w],__next__:["",([w])=>{let E=w.L.shift();return E||y("StopIteration"),E}],close:["",()=>null],__enter__:["",([w])=>w],__exit__:["*a",()=>null]}}),h=w=>l(()=>s.list(e.abs(w),n()).map(S=>[S,S[1].ino*2654435761%4294967296]).sort((S,L)=>S[1]-L[1]).map(S=>S[0]),w),b=w=>h(w).map(([E,S])=>{let L=Ge(c,{name:E,path:w==="."?"./"+E:qn([w,E]),node:S});return L.rep=()=>`<DirEntry ${V(E)}>`,L}),x=function*(w,E,S,L){let W;try{W=h(w)}catch(Ee){if(!(Ee instanceof U))throw Ee;S!==null&&t.callSync(S,[Ee.exc]);return}let we=[],je=[];for(let[Ee,Q]of W)((Q.t==="l"?Vt(e,qn([w,Ee])):Q)?.t==="d"?we:je).push(Ee);let Xe=ne(we);E&&(yield Y(w,Xe,ne(je)));for(let Ee of Xe.a.map(String)){let Q=qn([w,Ee]);!L&&Vt(e,Q,!1)?.t==="l"||(yield*x(Q,E,S,L))}E||(yield Y(w,Xe,ne(je)))},m=(w,E,S)=>{let L=e.abs(w);if(Vt(e,w)){if(E&&Vt(e,w).t==="d")return null;throw Rt(new U(d("EEXIST",w)),[["<frozen os>",225,"makedirs",null]])}let W=L.split("/").filter(Boolean),we="";for(let je of W)we+="/"+je,s.tryGet(we,{who:n()})||l(()=>s.mkdir(we,n(),{mode:we===L&&S!==511?S&~s.umask:void 0}),w);return null},d=(w,E)=>{try{We(w,E)}catch(S){return S.exc}return null},p=Xt("uname_result","posix",["sysname","nodename","release","version","machine"]),g=Xt("terminal_size","os",["columns","lines"]),_=be("os",{name:"posix",sep:"/",altsep:null,extsep:".",pathsep:":",linesep:`
`,curdir:".",pardir:"..",devnull:"/dev/null",defpath:"/bin:/usr/bin",path:r,environ:f,error:k.OSError,F_OK:0,R_OK:4,W_OK:2,X_OK:1,O_RDONLY:0,O_WRONLY:1,O_RDWR:2,O_CREAT:64,O_EXCL:128,O_TRUNC:512,O_APPEND:1024,SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DirEntry:c,PathLike:qe("PathLike","os",{}),stat_result:qf([0,0,0,0,0,0,0,0,0,0]).cls,...ve({getcwd:["",()=>e.cwd],chdir:["path /",([w])=>{let E=i(w),S=zt(e,E);return S.t!=="d"&&We("ENOTDIR",E),l(()=>{if(!s.can(S,"x",n()))throw new Pt("EACCES",E)},E),e.cwd=s.real(e.abs(E)),null}],listdir:["path=None",o(([w])=>ne(h(i(w)).map(E=>E[0])))],scandir:["path=None",o(([w])=>Ge(u,{L:b(i(w))}))],walk:["top topdown=True onerror=None followlinks=False",o(([w,E,S,L])=>{let W=x(i(w),J(E),S,J(L));return new Te(()=>{let we=W.next();return we.done?F:we.value},"generator")})],mkdir:["path mode=511 *",o(([w,E])=>{let S=i(w);return l(()=>s.mkdir(e.abs(S),n(),{mode:E===511?void 0:E&~s.umask}),S),null})],makedirs:["name mode=511 exist_ok=False",o(([w,E,S])=>m(i(w),J(S),E))],remove:["path *",o(([w])=>{let E=i(w);return l(()=>s.remove(e.abs(E),n()),E),null})],rmdir:["path *",o(([w])=>{let E=i(w);return l(()=>s.rmdir(e.abs(E),n()),E),null})],removedirs:["name",o(([w])=>{let E=i(w);return l(()=>s.rmdir(e.abs(E),n()),E),null})],rename:["src dst *",o(([w,E])=>{let S=i(w),L=i(E);return l(()=>{let W=s.get(e.abs(S),{who:n(),follow:!1}),we=s.tryGet(e.abs(L));if(we&&we.t==="d"&&W.t!=="d")throw new Pt("EISDIR",L);if(we&&we.t==="d"&&we.c.size)throw new Pt("ENOTEMPTY",L);s.move(e.abs(S),e.abs(L),n())},S,L),e.note?.("wrote",e.abs(L)),null})],stat:["path * dir_fd=None follow_symlinks=True",([w,,E])=>Si(e,zt(e,i(w),J(E)))],lstat:["path *",([w])=>Si(e,zt(e,i(w),!1))],access:["path mode *",([w,E])=>{let S=Vt(e,i(w));return S?[[4,"r"],[2,"w"],[1,"x"]].every(([L,W])=>!(E&L)||s.can(S,W,n())):!1}],chmod:["path mode *",([w,E])=>{let S=i(w);return zt(e,S),l(()=>s.chmod(e.abs(S),Number(P(E))&4095,n()),S),null}],chown:["path uid gid *",([w,E,S])=>{let L=i(w);zt(e,L);let W=Object.keys(e.users??{}).find(je=>e.users[je].uid===E),we=Object.keys(e.users?._groups??{}).find(je=>e.users._groups[je]===S);return l(()=>s.chown(e.abs(L),W,we,n()),L),null}],symlink:["src dst target_is_directory=False *",([w,E])=>(l(()=>s.link(i(w),e.abs(i(E)),n()),i(w),i(E)),null)],link:["src dst *",([w,E])=>(l(()=>s.link(e.abs(i(w)),e.abs(i(E)),n(),{hard:!0}),i(w),i(E)),null)],readlink:["path *",([w])=>{let E=zt(e,i(w),!1);return E.t!=="l"&&We("EINVAL",i(w)),E.target}],utime:["path times=None *",([w,E])=>{let S=zt(e,i(w));return S.m=E===null?s.now():Number(E.a[1].v??E.a[1])*1e3,null}],truncate:["path length",([w,E])=>{let S=zt(e,i(w));return S.data=S.data.slice(0,E),null}],umask:["mask",([w])=>{let E=s.umask;return s.umask=w,E}],getpid:["",()=>e.pid],getppid:["",()=>2114],getuid:["",()=>n().uid??0],geteuid:["",()=>n().uid??0],getgid:["",()=>n().gid??n().uid??0],getegid:["",()=>n().gid??0],getgroups:["",()=>ne((n().groups??[]).map(w=>Ff(e,w)))],getlogin:["",()=>e.env.LOGNAME??n().name],cpu_count:["",()=>4],getloadavg:["",()=>Y(Z(.18),Z(.21),Z(.16))],urandom:["size /",([w])=>new G(e.random(Number(w)))],getrandom:["size flags=0",([w])=>new G(e.random(Number(w)))],getenv:["key default=None",([w,E])=>f.get(w)??E],putenv:["k v",([w,E])=>(e.env[w]=E,null)],unsetenv:["k",([w])=>(delete e.env[w],null)],uname:["",()=>p(["Linux",e.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],get_terminal_size:["fd=1",()=>(e.tty||We("ENOTTY"),g([e.cols,24]))],strerror:["code",([w])=>({1:"Operation not permitted",2:"No such file or directory",13:"Permission denied",17:"File exists",111:"Connection refused"})[w]??`Unknown error ${w}`],isatty:["fd",()=>e.tty],fspath:["path",([w])=>Qo(w)?w:lt(w,t)],fsencode:["p",([w])=>new G(Ft(lt(w,t)))],fsdecode:["p",([w])=>lt(w,t)],_exit:["status",([w])=>{throw e.atexit=[],new U(xe("SystemExit",w))}],kill:["pid sig /",([w,E])=>{let S=e.procs?.get?.(w);return S||We("ESRCH"),Number(P(E))===0||(S.user!==n().name&&n().name!=="root"&&We("EPERM"),S.kill?S.kill():e.procs.drop(w),e.note?.("killed",w)),null}],fork:["",()=>y("OSError","fork() is not part of this simulation")],getpgid:["pid",([w])=>w],abort:["",()=>y("SystemExit",134)],fsync:["fd",()=>null],close:["fd",()=>null],get_exec_path:["",()=>ne((e.env.PATH??"").split(":"))],system:["command",function*([w]){return e.show(!0),(yield new He({promise:e.spawn(w,{shell:!0,live:!0})})).code<<8}],popen:["cmd mode=r",function*([w]){let E=yield new He({promise:e.spawn(w,{shell:!0})});return e.errOut(E.err),yield*t.callG(yi,[E.out])}]})});return _.d.set("unlink",_.d.get("remove")),_.d.set("replace",_.d.get("rename")),_};wt.posix=(t,e)=>e.lib("os");wt.stat=()=>{let t={S_ISUID:2048,S_ISGID:1024,S_ISVTX:512,S_IRWXU:448,S_IRUSR:256,S_IWUSR:128,S_IXUSR:64,S_IRWXG:56,S_IRGRP:32,S_IWGRP:16,S_IXGRP:8,S_IRWXO:7,S_IROTH:4,S_IWOTH:2,S_IXOTH:1,S_IFDIR:16384,S_IFREG:32768,S_IFLNK:40960,ST_MODE:0,ST_SIZE:6,ST_MTIME:8},e=s=>["mode",([n])=>(n&61440)===s];return be("stat",{...t,...ve({S_ISDIR:e(16384),S_ISREG:e(32768),S_ISLNK:e(40960),S_IMODE:["mode",([s])=>s&4095],S_IFMT:["mode",([s])=>s&61440],filemode:["mode",([s])=>{let n=(r,i,o,l,a)=>(s&r?"r":"-")+(s&i?"w":"-")+(s&l?s&o?a:a.toUpperCase():s&o?"x":"-");return({16384:"d",40960:"l",32768:"-"}[s&61440]??"?")+n(256,128,64,2048,"s")+n(32,16,8,1024,"s")+n(4,2,1,512,"t")}]})})};var Nr=t=>{let e="";for(let s=0;s<t.length;s++){let n=t[s];if(n==="*")e+="[\\s\\S]*";else if(n==="?")e+="[\\s\\S]";else if(n==="["){let r=s+1;for(t[r]==="!"&&r++,t[r]==="]"&&r++;r<t.length&&t[r]!=="]";)r++;if(r>=t.length)e+="\\[";else{let i=t.slice(s+1,r).replace(/\\/g,"\\\\");i[0]==="!"?i="^"+i.slice(1):i[0]==="^"&&(i="\\"+i),e+=`[${i}]`,s=r}}else e+=n.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}return new RegExp(`^${e}$`,"u")};wt.fnmatch=t=>be("fnmatch",ve({fnmatch:["name pat",([e,s])=>Nr(s).test(e)],fnmatchcase:["name pat",([e,s])=>Nr(s).test(e)],filter:["names pat",([e,s])=>{let n=Nr(s);return ne(t.arr(e).filter(r=>n.test(r)))}],translate:["pat",([e])=>`(?s:${Nr(e).source.slice(1,-1).replace(/\[\\s\\S\]\*/g,".*").replace(/\[\\s\\S\]/g,".")})\\Z`]}));function mu(t,e,s,n=null,r=!1){let i=t.vfs,o=t.who,l=e.startsWith("/"),a=e.split("/").filter((m,d)=>m!==""||d===0&&l);l&&a.shift();let f=e.endsWith("/")&&e!=="/",c=m=>m.startsWith("/")?m:gt(m===""?".":m,n??t.cwd),u=m=>i.tryGet(c(m),{who:o}),h=m=>{try{return i.list(c(m),o)}catch{return[]}},b=[l?"/":""],x=(m,d)=>m===""||m.endsWith("/")?m+d:m+"/"+d;return a.forEach((m,d)=>{let p=d===a.length-1,g=[];for(let _ of b){if(m==="**"&&s){let E=(S,L)=>{g.push(S);for(let[W,we]of h(S)){if(W[0]==="."&&!r)continue;let je=x(S,W);we.t==="d"?E(je,L+1):p&&g.push(je)}};E(_,0);continue}if(!/[*?[]/.test(m)){let E=x(_,m);u(E)&&g.push(E);continue}let w=Nr(m);for(let[E,S]of h(_))w.test(E)&&(E[0]!=="."||m[0]==="."||r)&&(p||(S.t==="l"?u(x(_,E))?.t:S.t)==="d")&&g.push(x(_,E))}b=g}),b=[...new Set(b)].filter(m=>m!==""),f?b.filter(m=>u(m)?.t==="d").map(m=>m+"/"):b}wt.glob=(t,e)=>{let s=([r,i,o,l])=>(e.reap(),mu(e,lt(r,t),J(o),i===null?null:e.abs(lt(i,t)),J(l))),n="pathname * root_dir=None recursive=False include_hidden=False";return be("glob",ve({glob:[n,r=>ne(s(r))],iglob:[n,r=>t.iter(ne(s(r)))],escape:["pathname",([r])=>r.replace(/[*?[]/g,"[$&]")]}))};wt.io=t=>be("io",{StringIO:yi,BytesIO:Do,TextIOWrapper:Cn,BufferedReader:mr,BufferedWriter:bi,BufferedRandom:gr,UnsupportedOperation:an,open:t.builtins.get("open"),SEEK_SET:0,SEEK_CUR:1,SEEK_END:2,DEFAULT_BUFFER_SIZE:8192,TextIOBase:Cn,IOBase:k.object});var gu=Xt("struct_passwd","pwd",["pw_name","pw_passwd","pw_uid","pw_gid","pw_gecos","pw_dir","pw_shell"]),Df=(t,e)=>{try{return t.vfs.read(e).split(`
`).filter(Boolean).map(s=>s.split(":"))}catch{return[]}};wt.pwd=(t,e)=>{let s=()=>Df(e,"/etc/passwd").map(n=>gu([n[0],n[1],+n[2],+n[3],n[4],n[5],n[6]]));return be("pwd",ve({getpwall:["",()=>ne(s())],getpwnam:["name",([n])=>s().find(r=>r.a[0]===n)??y("KeyError",`getpwnam(): name not found: ${V(n)}`)],getpwuid:["uid",([n])=>s().find(r=>r.a[2]===n)??y("KeyError",`getpwuid(): uid not found: ${n}`)]}))};var bu=Xt("struct_group","grp",["gr_name","gr_passwd","gr_gid","gr_mem"]);wt.grp=(t,e)=>{let s=()=>Df(e,"/etc/group").map(n=>bu([n[0],n[1],+n[2],ne((n[3]??"").split(",").filter(Boolean))]));return be("grp",ve({getgrall:["",()=>ne(s())],getgrnam:["name",([n])=>s().find(r=>r.a[0]===n)??y("KeyError",`getgrnam(): name not found: ${V(n)}`)],getgrgid:["id",([n])=>s().find(r=>r.a[2]===n)??y("KeyError",`getgrgid(): gid not found: ${n}`)]}))};wt.getpass=(t,e)=>be("getpass",{GetPassWarning:Lt("GetPassWarning","getpass",k.UserWarning),...ve({getuser:["",()=>e.env.LOGNAME??e.env.USER??e.who.name],getpass:["prompt='Password: ' stream=None",function*([s]){if(!e.ask){let r=e.sys.d.get("stdin");return e.errOut(s),String(yield*t.callG(t.getattr(r,"readline"),[])).replace(/\n$/,"")}e.show(!0);let n=yield new He({promise:e.ask(s,{secret:!0})});return n===null&&y("EOFError"),n}]})});wt.platform=(t,e)=>{let s=Xt("uname_result","platform",["system","node","release","version","machine"]);return be("platform",ve({system:["",()=>"Linux"],node:["",()=>e.host??"files01"],release:["",()=>"6.8.0-49-generic"],version:["",()=>"#49-Ubuntu SMP PREEMPT_DYNAMIC"],machine:["",()=>"x86_64"],processor:["",()=>"x86_64"],architecture:["",()=>Y("64bit","ELF")],platform:["aliased=False terse=False",()=>"Linux-6.8.0-49-generic-x86_64-with-glibc2.39"],python_version:["",()=>"3.12.3"],python_implementation:["",()=>"CPython"],uname:["",()=>s(["Linux",e.host??"files01","6.8.0-49-generic","#49-Ubuntu SMP PREEMPT_DYNAMIC","x86_64"])],freedesktop_os_release:["",()=>hr({NAME:"Ubuntu",VERSION_ID:"24.04",ID:"ubuntu",PRETTY_NAME:"Ubuntu 24.04.1 LTS"})]}))};wt.signal=(t,e)=>be("signal",{...{SIGHUP:1,SIGINT:2,SIGQUIT:3,SIGKILL:9,SIGUSR1:10,SIGUSR2:12,SIGPIPE:13,SIGALRM:14,SIGTERM:15,SIGCHLD:17,SIGCONT:18,SIGSTOP:19},SIG_DFL:0,SIG_IGN:1,...ve({signal:["signalnum handler",([n,r])=>((e.sig??={})[n]=r,0)],getsignal:["n",([n])=>e.sig?.[n]??0],alarm:["s",()=>0],pause:["",function*(){return yield new He({until:e.now()+1e9}),null}]})});wt._subprocess=(t,e)=>be("_subprocess",ve({run:["args shell stdin cwd env",function*([s,n,r,i,o]){e.show(!0);let l=typeof P(s)=="string"?null:t.arr(s).map(u=>lt(u,t)),a={};if(o!==null)for(let[u,h]of o.items())a[u]=h;let f=r===null?null:Ts(r.b,"utf-8","replace"),c=yield new He({promise:e.spawn(J(n)?P(s)??l[0]:l??[P(s)],{shell:J(n),stdin:f,cwd:i===null?null:e.abs(lt(i,t)),env:o===null?null:a})});return c.missing?Y(null,c.missing,null):Y(c.code,new G(Ft(c.out)),new G(Ft(c.err)))}]}));wt.shlex_quote=null;delete wt.shlex_quote;wt.readline=(t,e)=>be("readline",ve({parse_and_bind:["s",()=>null],set_completer:["f=None",()=>null],add_history:["s",()=>null],get_history_length:["",()=>0],read_history_file:["f=None",()=>null],write_history_file:["f=None",()=>null],set_history_length:["n",()=>null]}));wt._shutil=(t,e)=>be("_shutil",ve({copyfile:["a b keep",([s,n,r])=>{let i=lt(s,t),o=lt(n,t);e.reap();let l=zt(e,i);if(l.t==="d"&&We("EISDIR",i),Vt(e,o)?.t==="d"&&(r===0&&We("EISDIR",o),o=qn([o,Zo(i)])),Ws(()=>{if(!e.vfs.can(l,"r",e.who))throw new Pt("EACCES",i)},i),Ws(()=>e.vfs.copy(e.abs(i),e.abs(o),e.who,r===2),o),r>=1){let a=e.vfs.get(e.abs(o));(a.u===e.who.name||e.who.name==="root")&&(a.mode=l.mode),r===2&&(a.m=l.m)}return e.note?.("wrote",e.abs(o)),o}],rmtree:["p",([s])=>{let n=lt(s,t),r=zt(e,n,!1);return r.t==="l"&&y("OSError","Cannot call rmtree on a symbolic link"),r.t!=="d"&&We("ENOTDIR",n),Ws(()=>e.vfs.remove(e.abs(n),e.who,{recursive:!0}),n),null}],tree:["a b",([s,n])=>{let r=lt(s,t),i=lt(n,t);return zt(e,r),Vt(e,i)&&We("EEXIST",i),Ws(()=>e.vfs.copy(e.abs(r),e.abs(i),e.who,!0),i),i}],usage:["p",()=>Y(31526391808,12884901888,18641489920)]}));var zf=wt;var ta={},Ks=(t,e)=>{let s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s},$i=t=>new TextEncoder().encode(t),ea=Lt("gaierror","socket",k.OSError),Uf=t=>{let e=k.OSError.alloc(ea,/\.(lab|local)$/.test(t)||!t.includes(".")?[-2,"Name or service not known"]:[-3,"Temporary failure in name resolution"]);throw new U(e)},ji=t=>t===null?null:bt(P(t))*1e3;ta.socket=(t,e)=>{let s=e.lan,n={AF_INET:["AddressFamily",2],AF_INET6:["AddressFamily",10],AF_UNIX:["AddressFamily",1],SOCK_STREAM:["SocketKind",1],SOCK_DGRAM:["SocketKind",2],SOCK_RAW:["SocketKind",3]},r={};for(let[_,[w,E]]of Object.entries(n)){let S=new he(new(Object.getPrototypeOf(k.int)).constructor(w,[k.int],{mod:"socket"}));S.v=E,S.rep=()=>`<${w}.${_}: ${E}>`,r[_]=S}let i=(_,w)=>{_ instanceof B||y("TypeError",`${w}(): AF_INET address must be tuple, not ${R(_)}`),_.a.length!==2&&y("TypeError",`${w}(): AF_INET address must be a pair (host, port)`);let[E,S]=_.a.map(P);return typeof E!="string"&&y("TypeError",`${w}: str, bytes or bytearray expected, not ${R(E)}`),ue(S)||y("TypeError",`'${R(S)}' object cannot be interpreted as an integer`),(S<0||S>65535)&&y("OverflowError",`${w}(): port must be 0-65535.`),[E,Number(S)]},o=_=>s?.resolve(_)??Uf(_),l=null,a=e.listeners??=new Map,f=function*(_,w){_.closed&&We("EBADF");let[E,S]=i(w,"connect"),L=a.get(S);if(L&&/^(localhost|127\.|10\.20\.4\.17|files01)/.test(E)){let Ee=p(r.AF_INET,r.SOCK_STREAM);return Ee.peerS=_,_.peerS=Ee,Ee.on=_.on=!0,_.laddr=["127.0.0.1",s.eph++],_.raddr=["127.0.0.1",S],Ee.laddr=_.raddr,Ee.raddr=_.laddr,L.wait.push(Ee),0}let W=o(E),we=s.knock(W,S);_.peer=[W,S],_.raddr=[W,S],_.laddr=[/^127/.test(W)?"127.0.0.1":"10.20.4.17",s.eph++];let je=function*(Ee){yield new He({until:e.now()+Ee})};if(we==="drop")return yield*je(_.t??13e4),_.t===null?110:-1;if(we==="noroute")return _.t!==null&&_.t<3e3?(yield*je(_.t),-1):(yield*je(3060),113);if(yield*je(we==="open"?6:2),we==="closed")return 111;_.on=!0;let Xe=s.service(W,S);return _.srv=Xe,_.in=Xe.banner?ot(Xe.banner):new Uint8Array(0),0},c=(_,w)=>{let E;try{_===-1&&y("TimeoutError","timed out"),We({110:"ETIMEDOUT",111:"ECONNREFUSED",113:"EHOSTUNREACH"}[_])}catch(S){E=S}throw w&&Rt(E,[["socket.py",852,"create_connection","raise exceptions[0]"],["socket.py",837,"create_connection","sock.connect(sa)"]]),E},u=_=>{let w=_.srv;if(w.echo){_.in=Ks(_.in,_.out),_.out=new Uint8Array(0);return}if(w.ftp){let M=Ke(_.out),de;for(;(de=M.indexOf(`
`))>=0;){let Ie=M.slice(0,de).trim();M=M.slice(de+1);let $=Ie.split(" ")[0].toUpperCase();_.in=Ks(_.in,$i({USER:`331 Please specify the password.\r
`,PASS:`530 Login incorrect.\r
`,QUIT:`221 Goodbye.\r
`,SYST:`215 UNIX Type: L8\r
`}[$]??`530 Please login with USER and PASS.\r
`)),$==="QUIT"&&(_.eof=!0)}_.out=ot(M);return}if(!w.http){w.banner&&_.out.length>4&&(_.in=Ks(_.in,$i(`Invalid SSH identification string.\r
`)),_.eof=!0,_.out=new Uint8Array(0));return}let E=Ke(_.out),S=E.indexOf(`\r
\r
`);if(S<0)return;let[L,...W]=E.slice(0,S).split(`\r
`),we=W.map(M=>{let de=M.indexOf(":");return[M.slice(0,de).trim(),M.slice(de+1).trim()]}),je=+(we.find(([M])=>M.toLowerCase()==="content-length")?.[1]??0);if(E.length<S+4+je)return;let Xe=/^([A-Z]+) (\S+) HTTP\/1\.[01]$/.exec(L);_.out=_.out.slice(S+4+je);let Ee=Xe&&s.answer(..._.peer,{method:Xe[1],path:Xe[2].replace(/^http:\/\/[^/]+/,"")||"/",headers:we,body:E.slice(S+4,S+4+je)});Xe&&/1\.1$/.test(L)&&!we.some(([M])=>M.toLowerCase()==="host")&&(Ee=null),Ee??={status:400,reason:"Bad Request",headers:[["Server","nginx/1.24.0 (Ubuntu)"],["Connection","close"]],body:`<html>\r
<head><title>400 Bad Request</title></head>\r
</html>\r
`};let Q=!Xe||/1\.0$/.test(L)||we.some(([M,de])=>M.toLowerCase()==="connection"&&de==="close"),oe=$i(`HTTP/1.1 ${Ee.status} ${Ee.reason}\r
${Ee.headers.map(([M,de])=>`${M}: ${M==="Connection"&&Q?"close":de}\r
`).join("")}\r
${Ee.body}`);if(Ee.delay){_.late={at:e.now()+Ee.delay,raw:oe,close:Q};return}_.in=Ks(_.in,oe),Q&&(_.eof=!0)},h=function*(_,w){if(_.closed&&We("EBADF"),_.peerS?(yield new He({ready:()=>_.in.length>0||_.eof,until:_.t===null?void 0:e.now()+_.t,val:!1}))===!1&&y("TimeoutError","timed out"):_.on||We("ENOTCONN"),!_.in.length&&_.late){let S=_.late;_.t!==null&&e.now()+_.t<S.at&&(yield new He({until:e.now()+_.t}),y("TimeoutError","timed out")),yield new He({until:S.at}),_.in=Ks(_.in,S.raw),_.eof=S.close,_.late=null}if(!_.in.length){if(_.eof||_.srv?.shut)return new Uint8Array(0);yield new He({until:e.now()+(_.t??1e8)}),y("TimeoutError","timed out")}let E=_.in.slice(0,w);return _.in=_.in.slice(E.length),E},b=_=>(_ instanceof G||_ instanceof pe||y("TypeError",`a bytes-like object is required, not '${R(_)}'`),_.b),x=(_,w)=>{if(_.closed&&We("EBADF"),_.peerS){_.peerS.in=Ks(_.peerS.in,w);return}_.on||We("EPIPE"),_.out=Ks(_.out,w),u(_)},m=qe("socket","socket",{free:!0,make:["family=2 type=1 proto=0 fileno=None",([_,w])=>p(_,w)],m:{connect:["address",function*([_,w]){let E=yield*f(_,w);return E&&c(E),null}],connect_ex:["address",function*([_,w]){let E=yield*f(_,w);return E===-1?11:E}],settimeout:["value",([_,w])=>{let E=ji(w);return E!==null&&E<0&&y("ValueError","Timeout value out of range"),_.t=E,null}],gettimeout:["",([_])=>_.t===null?null:new k.float.pyf(_.t/1e3)],setblocking:["f",([_,w])=>(_.t=J(w)?null:0,null)],setsockopt:["a b c=None",()=>null],getsockopt:["a b",()=>0],send:["data flags=0",([_,w])=>(x(_,b(w)),w.b.length)],sendall:["data flags=0",([_,w])=>(x(_,b(w)),null)],sendto:["data a b=None",([_,w,E])=>(i(E,"sendto"),b(w).length)],recv:["bufsize flags=0",function*([_,w]){return new G(yield*h(_,Number(w)))}],recvfrom:["bufsize flags=0",function*([_,w]){return Y(new G(yield*h(_,Number(w))),Y(..._.raddr??["0.0.0.0",0]))}],close:["",([_])=>(d(_),null)],shutdown:["how",([_])=>(_.on||We("ENOTCONN"),_.peerS&&(_.peerS.eof=!0),null)],fileno:["",([_])=>_.closed?-1:3],getpeername:["",([_])=>_.on?Y(..._.raddr):We("ENOTCONN")],getsockname:["",([_])=>Y(..._.laddr??["0.0.0.0",0])],__enter__:["",([_])=>_],__exit__:["*a",([_])=>(d(_),null)],bind:["address",([_,w])=>{let[E,S]=i(w,"bind");return S<1024&&S&&e.who.name!=="root"&&We("EACCES"),(a.has(S)||(e.lan.m?.net?.listen??[]).some(L=>L.port===S))&&We("EADDRINUSE"),_.laddr=[E||"0.0.0.0",S||s.eph++],null}],listen:["backlog=0",([_])=>(_.wait=[],a.set(_.laddr[1],_),null)],accept:["",function*([_]){_.wait||We("EINVAL"),(yield new He({ready:()=>_.wait.length>0||_.closed,until:_.t===null?void 0:e.now()+_.t,val:!1}))===!1&&y("TimeoutError","timed out"),_.closed&&We("EBADF");let E=_.wait.shift();return Y(E,Y(...E.raddr))}],makefile:["mode='r' buffering=None **kw",function*([_,w]){let E=t.modules.get("io")??e.lib("io"),S=t.callSync(E.d.get(w.includes("b")?"BytesIO":"StringIO"),[]);S.pull=_;let L=new Uint8Array(0);for(;!(!_.in.length&&!_.eof);){let W=yield*h(_,65536);if(!W.length)break;L=Ks(L,W)}return w.includes("b")?S.b=L:S.s=new TextDecoder().decode(L),S}]},get:{family:_=>_.f,type:_=>_.k,proto:()=>0,timeout:_=>_.t===null?null:_.t/1e3}}),d=_=>{_.closed||(_.closed=!0,_.wait&&a.delete(_.laddr[1]),_.peerS&&(_.peerS.eof=!0))},p=(_,w)=>{let E=Ge(m,{f:_,k:w,t:l,in:new Uint8Array(0),out:new Uint8Array(0),on:!1});return E.rep=()=>`<socket.socket ${E.closed?"[closed] fd=-1":"fd=3"}, family=${_.v??_}, type=${w.v??w}, proto=0${E.laddr?`, laddr=('${E.laddr[0]}', ${E.laddr[1]})`:E.closed?"":", laddr=('0.0.0.0', 0)"}${E.on&&!E.closed?`, raddr=('${E.raddr[0]}', ${E.raddr[1]})`:""}>`,E},g={ftp:21,ssh:22,telnet:23,smtp:25,domain:53,http:80,pop3:110,ntp:123,imap2:143,snmp:161,ldap:389,https:443,"microsoft-ds":445,submission:587,ldaps:636,rsync:873,imaps:993,"ms-sql-s":1433,mysql:3306,"ms-wbt-server":3389,postgresql:5432,"http-alt":8080,redis:6379};return be("socket",{...r,socket:m,error:k.OSError,timeout:k.TimeoutError,gaierror:ea,herror:Lt("herror","socket",k.OSError),SOL_SOCKET:1,SO_REUSEADDR:2,SO_KEEPALIVE:9,SHUT_RD:0,SHUT_WR:1,SHUT_RDWR:2,IPPROTO_TCP:6,INADDR_ANY:0,SOMAXCONN:4096,has_ipv6:!0,AI_PASSIVE:1,...ve({create_connection:["address timeout=-1 source_address=None *",function*([_,w]){let E=p(r.AF_INET,r.SOCK_STREAM);w!==-1&&(E.t=ji(w));let S;try{S=yield*f(E,_)}catch(L){throw L instanceof U&&L.exc.cls===ea&&Rt(L,[["socket.py",828,"create_connection","for res in getaddrinfo(host, port, 0, SOCK_STREAM):","getaddrinfo(host, port, 0, SOCK_STREAM)"],["socket.py",963,"getaddrinfo","for res in _socket.getaddrinfo(host, port, family, type, proto, flags):","_socket.getaddrinfo(host, port, family, type, proto, flags)"]]),L}return S&&c(S,!0),E}],gethostbyname:["hostname",([_])=>o(_)],gethostbyaddr:["ip",([_])=>{let w=s.name(o(_));if(!w)throw new U(k.OSError.alloc(t.modules.get("socket").d.get("herror"),[1,"Unknown host"]));return Y(w+".harbourline.lab",ne([w]),ne([_]))}],getaddrinfo:["host port family=0 type=0 proto=0 flags=0",([_,w])=>{let E=o(_);return ne([Y(r.AF_INET,r.SOCK_STREAM,6,"",Y(E,w===null?0:Number(w)))])}],gethostname:["",()=>e.host??"files01"],getfqdn:["name=''",([_])=>_?s.name(_)?s.name(_)+".harbourline.lab":_:(e.host??"files01")+".harbourline.lab"],getservbyport:["port protocolname=None",([_])=>{let w=Object.keys(g).find(E=>g[E]===_);return w||y("OSError","port/proto not found"),w}],getservbyname:["servicename protocolname=None",([_])=>g[_]??y("OSError","service/proto not found")],setdefaulttimeout:["t",([_])=>(l=ji(_),null)],getdefaulttimeout:["",()=>l===null?null:l/1e3],inet_aton:["s",([_])=>{let w=/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(_);return(!w||w.slice(1).some(E=>+E>255))&&y("OSError","illegal IP address string passed to inet_aton"),new G(Uint8Array.from(w.slice(1),Number))}],inet_ntoa:["b",([_])=>(_.b.length!==4&&y("OSError","packed IP wrong length"),[..._.b].join("."))],htons:["n",([_])=>(_&255)<<8|_>>8],ntohs:["n",([_])=>(_&255)<<8|_>>8],socketpair:["",()=>{let _=p(r.AF_UNIX,r.SOCK_STREAM),w=p(r.AF_UNIX,r.SOCK_STREAM);return _.peerS=w,w.peerS=_,_.on=w.on=!0,Y(_,w)}]})})};k.float.pyf=class{constructor(t){return k.float.make.f([t],null,null)}};ta._http=(t,e)=>be("_http",ve({request:["method host port path headers body timeout tls",function*([s,n,r,i,o,l,a,f]){let c=e.lan,u=c?.resolve(n)??Uf(n),h=ji(a),b=c.knock(u,r),x=p=>new He({until:e.now()+p});(b==="drop"||b==="noroute"&&h!==null&&h<3e3)&&(yield x(h??13e4),h===null&&We("ETIMEDOUT"),y("TimeoutError","timed out")),b==="noroute"&&(yield x(3060),We("EHOSTUNREACH")),yield x(4),b==="closed"&&We("ECONNREFUSED");let m=c.service(u,r);if(!m.http)return Y("bad",m.banner??"");if(!!m.tls!==J(f))return Y(J(f)?"notls":"tls","");let d=c.answer(u,r,{method:s,path:i,headers:o.a.map(p=>p.a.map(String)),body:l===null?"":Ke(l.b)});return d.delay&&(h!==null&&h<d.delay&&(yield x(h),y("TimeoutError","read timed out")),yield x(d.delay)),yield x(8),Y(d.status,d.reason,ne(d.headers.map(([p,g])=>Y(p,g))),new G($i(d.body)))}]}));var Bf=ta;var Dn={...lf,...Of,...zf,...Bf,re:_f};for(let[t,e]of Object.entries({...Cf,...Lf}))Dn[t]={py:e};Wl(V);var Un="3.12.3",zn="/usr/lib/python3.12",yu=Xt("version_info","sys",["major","minor","micro","releaselevel","serial"]),bs=class extends Error{},cn=class{constructor(e){Object.assign(this,{env:{},argv:[""],stdin:null,tty:!1,out1:null,user:"learner",strict:!1,cols:80},e),this.files=new Set,this.buf="",this.pend="",this.shift=0,this.vm=new ri(this),this.atexit=[],this.pid=e.pid??4e3+Math.floor(Math.random()*900),this.hooks={};let s=this.vm;s.builtins=Gl(),s.biMod=new Ue("builtins",s.builtins),s.importG=(n,r,i,o)=>this.importG(n,r,i,o),s.modules.set("builtins",s.biMod),s.builtins.set("open",this.openFn()),s.seed=Math.floor(Math.random()*1e9),s.onThreadErr=n=>{Oe(n.err.exc.cls,k.SystemExit)||this.errOut(`Exception in thread ${n.name??"Thread-1"}:
`+ns(s,n.err.exc))},this.makeSys()}now(){return(this.virtual?0:performance.now())+this.shift}clock(){return(this.wall?this.wall():Date.now())+(this.virtual?this.shift:0)}isInterrupt(e){return e instanceof ds}async pause(e){try{await(this.wait?this.wait(e):new Promise(s=>setTimeout(s,e)))}catch(s){throw s instanceof ds&&(this.cut=!0),s}finally{this.job&&this.cut&&(this.job.aborted=!1,this.cut=!1,this.int=!0)}}async tick(){if(this.show(),this.limit&&++this.ticks>this.limit)throw new bs("time");await this.pause(0)}async idle(e,s){if(this.show(),this.virtual&&e!==1/0){if(this.shift=Math.max(this.shift,e),this.shift>36e5)throw new bs("time");return}let n=e===1/0?1e9:Math.max(0,e-this.now());if(!s.length)return this.pause(Math.min(n,6e4));let r,i=new Promise(o=>{r=o});this.poke=r,await(n<1e9?Promise.race([i,this.pause(n)]):this.watch(i))}async watch(e){let s=this.job;if(!s)return e;let n,r=new Promise((i,o)=>{n={reject:o},s.waiters.add(n)});try{return await Promise.race([e,r])}catch(i){throw i instanceof ds&&(s.aborted=!1,this.int=!0),i}finally{s.waiters.delete(n)}}out(e){if(this.buf+=e,this.maxout&&(this.count=(this.count??0)+e.length)>this.maxout)throw new bs("output");this.buf.length>6e4&&this.show()}show(e=!this.tty){if(!this.buf)return;let s=this.buf;if(e)this.buf="";else{let n=s.lastIndexOf(`
`);if(n<0)return;this.buf=s.slice(n+1),s=s.slice(0,n+1)}this.write(s)}flushOut(){this.show(!0)}errOut(e){this.show(!0),(this.writeErr??this.write)(e)}warn=(e,s,n)=>{let r=n.split(`
`);for(let i of e){let o=`${s}:${i.l}:${i.m}`;this.vm.warned.has(o)||(this.vm.warned.add(o),this.errOut(`${s}:${i.l}: ${i.k??"SyntaxWarning"}: ${i.m}
${r[i.l-1]?.trim()?"  "+r[i.l-1].trim()+`
`:""}`))}};hashes(){return ro}parseExpr(e){try{return Cs(e.trim(),{mode:"eval"})}catch(s){throw s instanceof et?pr(s,"<unknown>",e):s}}abs(e){return gt(e,this.cwd)}save(e,s,{append:n,node:r,bytes:i,enc:o,shown:l}){try{if(i){let a=gi(s);this.vfs.write(e,a.data,this.who,{bin:a.bin})}else if(n&&!r?.bin)this.vfs.write(e,s,this.who,{append:!0});else if(/^utf-?8$/i.test(o??"utf-8"))this.vfs.write(e,n?r.data+s:s,this.who);else{let a=gi(Gf(s,o));this.vfs.write(e,a.data,this.who,{bin:a.bin})}}catch(a){if(a instanceof Pt){let{oserr:f}=Pi;f(a.code,l)}throw a}this.note?.("wrote",e)}reap(){if(!this.files.size)return;let e=new Set,s=(n,r)=>{n===null||typeof n!="object"||e.has(n)||(e.add(n),!(r>3||e.size>2e4)&&(n instanceof ce||n instanceof B?n.a.forEach(i=>s(i,r+1)):n instanceof D?n.vals().forEach(i=>s(i,r+1)):n instanceof Ae?s(n.self,r):n.d instanceof D&&!(n instanceof H)&&s(n.d,r+1)))};for(let n of this.vm.threads)for(let r=n.f;r;r=r.back){if(r.L?.forEach(i=>s(i,0)),r.C?.forEach(i=>s(i?.v,0)),r.G)for(let i of r.G.vals())s(i,0);if(r.N)for(let i of r.N.vals())s(i,0);for(let i=0;i<Math.min(r.sp??0,r.S?.length??0);i++)s(r.S[i],0)}for(let n of[...this.files])e.has(n)||(n.flush(),n.closed=!0,this.files.delete(n))}random(e,s){let n=new Uint8Array(e);return s||crypto.getRandomValues(n),n}openFn(){return at("open","file mode=r buffering=-1 encoding=None errors=None newline=None closefd=True opener=None",(e,s)=>Pi.open(s,e))}makeSys(){let e=this.vm,s=this,n=be("sys",{},"This module provides access to some objects used or maintained by the interpreter."),r=this.sys=n,i=d=>p=>{d(p)},o=this.stdin,l=this.ask?function*(d){s.show(!1);let p=s.buf+d;s.buf="";let g;return g=yield new He({promise:s.ask(p)}),g??null}:null,a=xi(this,"stdin",0,{text:o??"",tty:this.tty&&o===null,askLine:o===null?l:null,rawB:this.stdinB??null}),f=xi(this,"stdout",1,{sink:i(d=>this.out(d)),tty:this.tty}),c=xi(this,"stderr",2,{sink:i(d=>this.errOut(d)),tty:this.tty});c.flush=()=>{};let[u,h,b]=Un.split(".").map(Number),x=Ge(qe("flags","sys",{get:{interactive:()=>0,optimize:()=>0,dont_write_bytecode:()=>0,utf8_mode:()=>0,no_user_site:()=>0,ignore_environment:()=>0,verbose:()=>0,dev_mode:()=>!1}})),m=d=>{let p=P(d);if(typeof p=="string")return(/^[\x00-\x7f]*$/.test(p)?49:/^[\x00-\xff]*$/.test(p)?73:74)+p.length*(/^[\x00-\xff]*$/.test(p)?1:/[\ud800-\udfff]/.test(p)?4:2);if(typeof p=="number")return p===0?28:28+4*Math.max(0,Math.ceil(Math.log2(Math.abs(p)+1)/30)-1);if(typeof p=="bigint")return 24+4*Math.ceil((p<0n?-p:p).toString(2).length/30);if(typeof p=="boolean")return 28;if(p===null)return 16;if(p instanceof fe)return 24;if(p instanceof ce)return 56+8*p.a.length+(p.a.length&&p.a.length%2?8:0);if(p instanceof B)return 40+8*p.a.length;if(p instanceof G)return 33+p.b.length;if(p instanceof D){if(!p.size)return 64;let g=8;for(;g*2/3<p.size;)g*=2;return g===8?p.size<=5?184:352:64+g*(g<256?1:2)+24*Math.floor(g*2/3)}if(p instanceof le){let g=8;for(;g*3/5<p.size;)g*=4;return g===8?216:200+16*g}return 56};pi(n,{argv:ne([...this.argv]),path:e.path,modules:e.modules,version:`${Un} (main, Nov  6 2026, 18:32:19) [GCC 13.3.0]`,version_info:yu([u,h,b,"final",0],{rep:()=>`sys.version_info(major=${u}, minor=${h}, micro=${b}, releaselevel='final', serial=0)`}),hexversion:51119088,platform:"linux",byteorder:"little",maxsize:9223372036854775807n,maxunicode:1114111,executable:"/usr/bin/python3",prefix:"/usr",base_prefix:"/usr",exec_prefix:"/usr",stdin:a,stdout:f,stderr:c,__stdin__:a,__stdout__:f,__stderr__:c,flags:x,dont_write_bytecode:!1,ps1:void 0,api_version:1013,stdlib_module_names:le.from([...ui],!0),builtin_module_names:Y("builtins","sys","time"),warnoptions:ne([]),orig_argv:ne(["python3",...this.argv]),...ve({exit:["status=None /",([d])=>{throw new U(xe("SystemExit",d))}],getsizeof:["object default=0",([d])=>m(d)],getrecursionlimit:["",()=>e.maxdepth],setrecursionlimit:["limit /",([d])=>(d<1&&y("ValueError","recursion limit must be greater or equal than 1"),e.maxdepth=Math.min(Number(d),2e4),null)],getdefaultencoding:["",()=>"utf-8"],getfilesystemencoding:["",()=>"utf-8"],intern:["s",([d])=>d],getrefcount:["o",()=>2],set_int_max_str_digits:["n",()=>null],get_int_max_str_digits:["",()=>4300],settrace:["f",()=>null],setprofile:["f",()=>null],exc_info:["",()=>{let d=e.handled(e.th.f);return d?Y(d.cls,d,d.tb?new Qt(d.tb):null):Y(null,null,null)}],exception:["",()=>e.handled(e.th.f)],_getframe:["depth=0",([d])=>{let p=ms(e);for(;d>0&&p;d--)p=p.back;return Pi.frame(p)}],displayhook:["value",([d])=>(d!==null&&(e.builtins.set("_",d),this.out(V(d)+`
`)),null)],excepthook:["exctype value traceback",([,d])=>(this.errOut(ns(e,d)),null)],breakpointhook:["*a **k",()=>null],is_finalizing:["",()=>!1]})}),r.d.del("ps1"),e.modules.set("sys",n),this.hook0=n.d.get("excepthook")}setPath(e){let s=(this.env.PYTHONPATH??"").split(":").filter(Boolean);this.vm.path.a=[e,...s,"/usr/lib/python312.zip",zn,zn+"/lib-dynload",...this.venv?[this.venv+"/lib/python3.12/site-packages"]:["/usr/local/lib/python3.12/dist-packages","/usr/lib/python3/dist-packages"]].filter(n=>n!==null)}*importG(e,s,n,r){let i=this.vm;if(s){let f=r.get("__package__")??(r.get("__path__")?r.get("__name__"):String(r.get("__name__")??"").split(".").slice(0,-1).join("."));f||y("ImportError","attempted relative import with no known parent package");let c=f.split(".");s-1>=c.length&&y("ImportError","attempted relative import beyond top-level package");let u=c.slice(0,c.length-s+1).join(".");e=e?`${u}.${e}`:u}e||y("ValueError","Empty module name");let o=e.split("."),l=null,a="";for(let f of o){let c=l;if(a=a?a+"."+f:f,l=i.modules.get(a),l===void 0&&(l=yield*this.load(a,f,c),c&&c.d.set(f,i.modules.get(a)??l)),l===null)throw this.nomod(a,`import of ${a} halted; None in sys.modules`)}if(n){for(let f of n)if(f!=="*"&&l instanceof Ue&&!l.d.has(f)&&(l.d.has("__path__")||l.lazy?.includes(f))){let c=`${e}.${f}`;if(i.modules.get(c)===void 0)try{let u=yield*this.load(c,f,l);l.d.set(f,i.modules.get(c)??u)}catch(u){if(!(u instanceof U)||u.exc.mn!==c)throw u}}return l}return s?l:i.modules.get(o[0])}nomod(e,s){let n=xe("ModuleNotFoundError",s??`No module named ${V(e)}`);return n.mn=e,new U(n)}find(e,s){let n=this.vfs,r=this.who;for(let i of s){let o=(i===""?this.cwd:gt(i,this.cwd))+"/"+e,l=n.tryGet(o,{who:r});if(l?.t==="d"&&n.tryGet(o+"/__init__.py",{who:r}))return{file:o+"/__init__.py",pkg:o};if(n.tryGet(o+".py",{who:r})?.t==="f")return{file:o+".py"};if(l?.t==="d")return{pkg:o,ns:!0}}return null}useVenv(e){this.venv=e;let s=this.sys.d;s.set("prefix",e),s.set("exec_prefix",e),s.set("executable",e+"/bin/python3")}third(e){let s=this.lib(e),n="/usr/lib/python3/dist-packages",r=null;if(this.venv&&(n=this.venv+"/lib/python3.12/site-packages",r=this.vfs.tryGet(n)?.c&&[...this.vfs.tryGet(n).c.keys()].map(i=>/^requests-([\d.]+)\.dist-info$/.exec(i)).find(Boolean)?.[1],!r))throw this.vm.modules.del(e),this.nomod(e);return s.d.set("__file__",`${n}/${e}/__init__.py`),r&&s.d.set("__version__",r),s}*load(e,s,n){let r=this.vm,i=null;if(n){if(Dn[e])return this.lib(e);let c=n.d.get("__path__");if(!c)throw this.nomod(e,`No module named ${V(e)}; ${V(n.name==="posixpath"?"os.path":n.name)} is not a package`);i=this.find(s,r.arr(c))}else{if(["time","math","itertools","_thread","marshal"].includes(e))return this.lib(e);let c=r.arr(r.path).map(String),u=c.indexOf(zn);if(i=this.find(e,u<0?c:c.slice(0,u)),i?.ns&&Dn[e]&&(i=null),!i&&e==="requests"&&u>=0)return this.third(e);if(!i&&Dn[e]&&u>=0)return this.lib(e);!i&&u>=0&&(i=this.find(e,c.slice(u)))}if(!i){if(!n&&ui.has(e)){let c=this.nomod(e);throw c.exc.args=[`No module named ${V(e)}`],(c.exc.notes??=ne([])).a.push("(Python has this module, but this simulation does not.)"),c}throw this.nomod(e)}let o=new Ue(e),l=o.d;if(i.ns)return l.set("__path__",ne([i.pkg])),r.modules.set(e,o),o;l.set("__file__",i.file),l.set("__package__",i.pkg?e:e.split(".").slice(0,-1).join(".")),i.pkg&&l.set("__path__",ne([i.pkg])),l.set("__builtins__",r.biMod);let a=this.vfs.read(i.file,this.who);this.note?.("read",i.file),this.note?.("pyimport",e);let f=$t(a,i.file,{warn:this.warn});o.loading=!0,r.modules.set(e,o),this.cache(i.file);try{yield*Ss(r,f,l,l)}catch(c){throw r.modules.del(e),c}return o.loading=!1,r.modules.get(e)??o}cache(e){if(this.virtual)return;let s=us(e)+"/__pycache__";try{let n=this.who;this.vfs.tryGet(s)||this.vfs.mkdir(s,n),this.vfs.write(`${s}/${Ye(e).replace(/\.py$/,"")}.cpython-312.pyc`,`Ë\r\r
\0\0\0\0simulated bytecode`,n,{bin:!0})}catch{}}lib(e){let s=this.vm,n=Dn[e],r;if(typeof n=="function")r=n(s,this),s.modules.set(e,r);else{r=new Ue(e),r.d.set("__builtins__",s.biMod),r.d.set("__file__",`${zn}/${e.replace(/\./g,"/")}.py`),s.modules.set(e,r);let i=n.code??=$t(n.py,`${zn}/${e.replace(/\./g,"/")}.py`,{hide:!0});s.callSync(new $e("load",function*(){return yield*Ss(s,i,r.d,r.d),null},{max:0}),[]),n.after?.(r,s)}return r.std=!0,!r.d.has("__file__")&&!["sys","time","math","itertools","_thread","marshal","errno","gc"].includes(e)&&r.d.set("__file__",`${zn}/${e.replace(/\./g,"/")}.py`),r}main(){let e=new Ue("__main__");return e.d.set("__builtins__",this.vm.biMod),e.d.set("__package__",null),e.d.set("__loader__",null),e.d.set("__spec__",null),e.d.set("__annotations__",new D),e.d.del("__annotations__"),this.vm.modules.set("__main__",e),e}async exec(e,s){let n=this.vm;this.ticks=0;let r=new $e("<main>",function*(){return yield*Ss(n,e,s,s)},{max:0}),i=n.thread(r,[],null,{main:!0,name:"MainThread"});this.th=i;try{await n.drive(i)}finally{n.threads=n.threads.filter(o=>o!==i)}return i.err??null}async runText(e,s,n=this.main()){let r;try{r=$t(e,s,{warn:this.warn})}catch(i){if(!(i instanceof U))throw i;return this.finish(i)}return this.finish(await this.exec(r,n.d))}async runFile(e,s=e){let n,r=this.vfs.tryGet(e,{who:this.who});try{if(r?.t==="d")return this.vfs.tryGet(e+"/__main__.py")?await this.runFile(e+"/__main__.py",s+"/__main__.py"):(this.errOut(`/usr/bin/python3: can't find '__main__' module in '${this.vfs.real(e)}'
`),1);n=this.vfs.read(e,this.who)}catch(o){if(!(o instanceof Pt))throw o;let l={ENOENT:2,EACCES:13,ENOTDIR:20}[o.code]??2;return this.errOut(`/usr/bin/python3: can't open file '${this.abs(s)}': [Errno ${l}] ${o.message}
`),2}if(r.bin)return this.errOut(`  File "${s}", line 1
SyntaxError: source code cannot contain null bytes
`),1;this.setPath(us(this.vfs.real(e,{who:this.who})));let i=this.main();return i.d.set("__file__",s.startsWith("/")?s:this.abs(s)),i.d.set("__cached__",null),this.script=e,this.note?.("read",e),this.runText(n,this.tbName??(s.startsWith("/")?s:this.abs(s)),i)}async finish(e){let s=this.vm,n=0,r=async i=>{let o=i.exc;if(Oe(o.cls,k.SystemExit)){let a=o.args.length>1?Y(...o.args):o.args[0]??null;return a===null?0:typeof a=="number"?(a%256+256)%256:typeof a=="boolean"?+a:(this.errOut(Me(a)+`
`),1)}s.th=this.th??{f:null},ge.vm=s;let l=this.sys.d.get("excepthook");if(l!==this.hook0){let a=s.thread(l,[o.cls,o,o.tb?new Qt(o.tb):null],null);if(await s.drive(a),s.threads=[],!a.err)return 1}return this.lastErr=o,this.errOut(ns(s,o)),Oe(o.cls,k.KeyboardInterrupt)?130:1};if(e)n=await r(e);else{let i=s.threads.filter(o=>!o.done&&!o.daemon);for(let o of i)try{await s.drive(o)}catch(l){if(l instanceof bs)throw l}}s.threads=[];for(let i of this.atexit.splice(0).reverse()){let o=s.thread(i.f,i.a,i.kw);await s.drive(o),o.err&&this.errOut(`Exception ignored in atexit callback: ${V(i.f)}
${ns(s,o.err.exc)}`)}s.threads=[];for(let i of this.files)try{i.closed||i.flush()}catch{}return this.files.clear(),this.show(!0),n}},Gf=null,Pi={},Vf=t=>{Object.assign(Pi,t),Gf=t.encode};Vf({open:tf,encode:Ft,oserr:We});var Ai={print:["(*args, sep=' ', end='\\n', file=None, flush=False)",`Prints the values to a stream, or to sys.stdout by default.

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
bytes(string, encoding[, errors]) -> bytes`,"Construct an immutable array of bytes."],object:["()","The base class of the class hierarchy."],type:["(object) -> the object's type",""]};Ai.range=[`(stop) -> range object
range(start, stop[, step]) -> range object`,`Return an object that produces a sequence of integers from start (inclusive)
to stop (exclusive) by step.  range(i, j) produces i, i+1, i+2, ..., j-1.`];var Wf={for:`The "for" statement goes through the items of a list, a string, a file or any other iterable:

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
`};var Ii=(t,e=4)=>t.split(`
`).map(s=>s?" ".repeat(e)+s:"").join(`
`),sa=t=>t.split(`
`).map(e=>` |  ${e}`.trimEnd()).join(`
`),un=(t,e)=>{try{let s=t.getattr(e,"__doc__",null);return typeof s=="string"?Wo(s):""}catch{return""}},xu=t=>{let e=t instanceof Ae?t.f:t,s=e.owner?`${e.owner.name}.${e.name}`:e.name;return Ai[s]},na=(t,e,s,n)=>{let r=e instanceof Ae?e.f:e;if(r instanceof Se){let o=un(t,r);return`${s}${yr(r,n==="bound")}
${o?Ii(o)+`
`:""}`}let i=xu(e);return i?`${s}${i[0]}
${i[1]?Ii(i[1])+`
`:""}`:`${s}(...)
    A built-in function of Python. See https://docs.python.org/3.12/
`};function ra(t,e){if(e==null)return`
Welcome to Python 3.12's help utility! In this simulation, give help() the thing that you want to know about:

  help(print)        a function
  help(str.split)    a method
  help("for")        a keyword
  help(json)         a module that you have imported

`;if(typeof e=="string"){if(Wf[e])return Wf[e];let u=t.builtins.get(e)??t.modules.get(e);if(u===void 0){let[h,b]=e.split("."),x=t.builtins.get(h),m=x instanceof H&&b?x.d.get(b):void 0;return m?ra(t,m):`No Python documentation found for ${V(e)}.
Use help() to get the interactive help utility.
Use help(str) for help on the str class.
`}e=u}if(e instanceof Ue){let u=e.d.get("__file__"),h=e.d.items().filter(([d])=>typeof d=="string"&&d[0]!=="_"),b=h.filter(([,d])=>d instanceof Se||d instanceof $e),x=h.filter(([,d])=>d instanceof H&&d.mod!=="builtins"),m=h.filter(([,d])=>["string","number","boolean"].includes(typeof d));return`Help on ${e.std,"module"} ${e.name}:

NAME
    ${e.name}${un(t,e)?" - "+un(t,e).split(`
`)[0]:""}
${x.length?`
CLASSES
${x.map(([d])=>`    ${d}
`).join("")}`:""}${b.length?`
FUNCTIONS
${b.sort((d,p)=>d[0]<p[0]?-1:1).map(([d,p])=>Ii(na(t,p,d)).trimEnd()+`

`).join("")}`:""}${m.length?`DATA
${m.map(([d,p])=>`    ${d} = ${V(p)}
`).join("")}`:""}
FILE
    ${u??"(built-in)"}

`}if(e instanceof Se||e instanceof $e||e instanceof Ae){let u=e instanceof Ae?e.f:e,h=u.owner?null:u instanceof Se?u.g.get("__name__"):u.mod??"builtins";return`Help on ${u instanceof Se?e instanceof Ae?`method ${u.name} in module ${h}`:`function ${u.name} in module ${h}`:u.owner?e instanceof Ae?`built-in function ${u.name}`:"method_descriptor":`built-in function ${u.name} in module ${h}`}:

${na(t,e,(u.owner&&!(e instanceof Ae),u.name),e instanceof Ae?"bound":"")}${e instanceof Ae&&u instanceof Se,""}
`}let s=!(e instanceof H),n=s?_e(e):e,r=Ai[n.name],i=s&&!(e instanceof he)?`Help on ${n.name} object:

`:`Help on class ${n.name} in module ${n.mod}:

`,o=n.d.items().filter(([u,h])=>typeof u=="string"&&(h instanceof Se||h instanceof $e||h instanceof ps||h instanceof Ut)&&(!u.startsWith("_")||u==="__init__"&&h instanceof Se)),l=n.d.items().filter(([,u])=>u instanceof At),a=r?`${n.name}${r[0]}
${r[1]?`
`+r[1]+`
`:""}`:un(t,n)?un(t,n)+`
`:"",f=n.d.get("__init__");i+=`class ${n.name}(${n.bases.map(u=>(u.mod==="builtins"?"builtins.":"")+u.name).join(", ")})
`;let c=[!r&&f instanceof Se?` |  ${n.name}${yr(f,!0)}
 |`:null,a?sa(a.trimEnd())+`
 |`:null,o.length?` |  Methods defined here:
 |
${o.sort((u,h)=>u[0]<h[0]?-1:1).map(([u,h])=>sa(na(t,h.f&&!(h instanceof $e)?h.f:h,u)).trimEnd()+`
 |`).join(`
`)}`:null,l.length?` |  Readonly properties defined here:
 |
${l.map(([u,h])=>` |  ${u}
${h.g&&un(t,h.g)?sa(Ii(un(t,h.g)))+`
`:""} |`).join(`
`)}`:null].filter(Boolean).join(`
`);return i+c.replace(/ \|$/,"")+`
`}var wu=new H("BdbQuit",[k.Exception],{native:!0,mod:"bdb",alloc:k.Exception.alloc}),Oi={a:"args: print the arguments of this function",b:"break [line or function][, condition]: stop there. Without anything: list the breakpoints",c:"continue: run until the next breakpoint",cl:"clear [number]: remove a breakpoint",d:"down: one frame down",l:"list [first[, last]]: show the source around this line",ll:"longlist: show the whole function",n:"next: run this line, and stop at the next one in this function",p:"p expression: print its value",pp:"pp expression: print its value, neatly",q:"quit: stop the program",r:"return: run until this function returns",s:"step: run this line, and go into a function that it calls",u:"up: one frame up",unt:"until: run until a line with a higher number",w:"where: show how we got here","!":"! statement: run one line of Python"},ia={args:"a",break:"b",continue:"c",cont:"c",clear:"cl",down:"d",list:"l",longlist:"ll",next:"n",quit:"q",exit:"q",return:"r",step:"s",up:"u",until:"unt",where:"w",bt:"w",help:"h",run:"c",restart:"c"},Ci=class{constructor(e,s){this.p=e,this.ask=s,this.mode=null,this.frame=null,this.B=[],this.nb=0,this.hist=[],this.last="",this.ui=null,this.quit=!1,this.module=!1}arm(){let e=(s,n,r)=>this.line(s,n,r);e.ret=(s,n,r)=>this.ret(s,n,r),this.p.vm.dbg=e}start(){this.module=!0,this.mode="step",this.arm()}*breakpoint(e,s){return e.host.show(!0),this.mode="next",this.frame=s,this.arm(),null}under(e,s){for(let n=e;n;n=n.back)if(n===s)return!0;return!1}hits(e,s){for(let n of this.B)if(n.line===s&&n.file===e.code.file&&n.on!==!1)return n;return null}line(e,s,n){if(e.code.hide||e.code.file[0]==="<"&&e.code.file!=="<stdin>")return!1;e.line=s;let r=this.hits(e,s),i=r!==null,o=this.mode;if(i||(o==="step"?i=!0:o==="next"?i=e===this.frame||!this.under(e,this.frame):o==="until"?i=e===this.frame&&s>this.from||!this.under(e,this.frame):o==="return"&&(i=!this.under(e,this.frame))),!i)return!1;let l=o==="step"&&!e.met&&e.code.name!=="<module>"&&!r;return e.met=!0,r?.cond?(n.wait=new He({promise:this.evalIn(e,r.cond).then(a=>a.err||a.v?this.stop(e,s,{b:r}):null)}),!0):(n.wait=new He({promise:this.stop(e,s,{call:l,b:r})}),!0)}ret(e,s,n){if(e.code.hide||e.code.comp||e.code.file[0]==="<"&&e.code.file!=="<stdin>"||this.ui)return!1;let r=this.mode;return r==="step"&&e.met||(r==="next"||r==="return"||r==="until")&&e===this.frame?(n.wait=new He({promise:this.stop(e,e.line,{ret:s,isRet:!0})}),!0):!1}async stop(e,s,n){this.p.show(!0),n.b?.temp&&(this.B=this.B.filter(i=>i!==n.b));let r=await(this.ui?this.ui(e,s,n,this):this.session(e,s,n));if(this.p.sys,r?.quit)throw this.quit=!0,this.p.vm.dbg=null,this.module?new U(xe("SystemExit",0)):new U(xe(wu));return null}src(e){return e.code.src??[]}where(e,s,n){return`> ${e.code.file}(${s})${e.code.name}${e.code.name==="<module>"?"":"()"}${n?.isRet?"->"+V(n.ret):""}
-> ${(this.src(e)[s-1]??"").trim()}
`.replace("<module>->","<module>()->").replace(/<module>\n/,`<module>()
`)}stack(e){let s=[];for(let n=e;n;n=n.back)n.code&&!n.code.hide&&s.unshift(n);return s}async evalIn(e,s,n="eval"){let r=this.p.vm,i;try{i=$t(s,"<stdin>",n==="eval"?{mode:"eval"}:{repl:!0})}catch(c){if(!(c instanceof U))throw c;return{err:`*** ${St(c.exc).trim().split(`
`).at(-1)}
`}}let o=gs(e),l=r.dbg;r.dbg=null;let a=null,f=r.thread(new $e("<pdb>",function*(){return a=yield*Ss(r,i,e.G,o),null},{max:0}),[],null,{});try{await r.drive(f)}finally{r.threads=r.threads.filter(c=>c!==f),r.dbg=l}return this.p.show(!0),f.err?{err:`*** ${St(f.err.exc).trim().split(`
`).at(-1)}
`}:(e.L&&o!==e.G&&!e.N&&(e.code.vars.forEach((c,u)=>{let h=o.get(c);h!==void 0&&e.L[u]!==h&&(e.L[u]=h)}),e.code.cells.forEach((c,u)=>{let h=o.get(c);h!==void 0&&e.C?.[u]&&(e.C[u].v=h)})),{v:a})}async session(e,s,n){let r=this.p,i=u=>{r.out(u),r.show(!0)},o=e,l=u=>u===e?s:u.line;i((n.call?`--Call--
`:n.isRet?`--Return--
`:"")+(n.call?this.where(o,o.code.first):this.where(o,s,n)));let a=n.call,f=null,c=u=>{this.mode=u,this.frame=e,u==="next"&&n.isRet&&(this.mode="next",this.frame=e.back??e,e.back?.code||(this.mode="step"))};for(;;){let u;try{u=await this.ask("(Pdb) ",{hist:this.hist,eof:!0})}catch(p){if(!(p instanceof ds))throw p;i(`
`),r.job&&(r.job.aborted=!1);continue}if(u===null)return{quit:!0};u.trim()?(this.hist.at(-1)!==u&&this.hist.push(u),this.last=u):u=this.last,r.note?.("pdbcmd",u.trim());let h=/^\s*(!|[a-zA-Z]+)?\s*(.*)$/s.exec(u),b=h[1]??"",x=h[2].trim(),m=ia[b]??b;if(!((m in Oi||m==="h"||m==="pp"||m==="tbreak")&&!(/^(=|\.|\(|\[|[-+*/]=)/.test(x)&&!/^\(/.test(x)||x.startsWith("(")&&m!=="p"&&m!=="pp")&&b!=="!")){let p=b==="!"?x:u.trim();if(!p)continue;let g=await this.evalIn(o,p,"exec");g.err&&i(g.err);continue}switch(m){case"n":case"s":if(a){a=!1,i(this.where(e,s));continue}return c(m==="n"?"next":"step"),null;case"c":return this.mode=null,this.B.length?r.vm.dbg??=null:r.vm.dbg=null,this.B.length&&this.arm(),null;case"r":return c("return"),null;case"unt":return this.from=x?+x-1:s,c("until"),null;case"q":return{quit:!0};case"h":x&&Oi[ia[x]??x]?i(Oi[ia[x]??x]+`
`):i(`
Documented commands (type help <topic>):
========================================
${Object.keys(Oi).join("  ")}  h

`);continue;case"p":case"pp":{if(!x){i(`*** SyntaxError: invalid syntax
`);continue}let p=await this.evalIn(o,x);i(p.err??V(p.v)+`
`);continue}case"a":{let p=o.code.vars.slice(0,o.code.argc+o.code.kwonly),g=gs(o);i(p.map(_=>`${_} = ${g.get(_)===void 0?"*** undefined ***":V(g.get(_))}
`).join(""));continue}case"w":i(this.stack(e).map(p=>`${p===o?"> ":"  "}${p.code.file}(${l(p)})${p.code.name}()
-> ${(this.src(p)[l(p)-1]??"").trim()}
`).join(""));continue;case"u":case"d":{let p=this.stack(e),g=p.indexOf(o)+(m==="u"?-1:1);if(!p[g]){i(m==="u"?`*** Oldest frame
`:`*** Newest frame
`);continue}o=p[g],f=null,i(this.where(o,l(o)));continue}case"l":case"ll":{let p=this.src(o),g=l(o),_,w;if(m==="ll"){_=o.code.first,w=_;let S=L=>/^\s*/.exec(L??"")[0].length;if(o.code.name==="<module>")_=1,w=p.length;else{let L=S(p[_-1]);for(;w<p.length&&(!p[w].trim()||S(p[w])>L);)w++;for(;w>_&&!p[w-1].trim();)w--}}else if(x===".")_=Math.max(1,g-5),w=_+10;else if(x){let[S,L]=x.split(",").map(W=>parseInt(W,10));if(!S){i(`*** Error in argument: ${es(x)}
`);continue}_=L===void 0?Math.max(1,S-5):S,w=L===void 0?_+10:L<S?S+L:L}else _=f===null?Math.max(1,g-5):f,w=_+10;if(_>p.length||_===p.length&&!p[_-1]){i(`[EOF]
`);continue}let E="";for(let S=_;S<=Math.min(w,p.length)&&!(S===p.length&&!p[S-1]);S++)E+=String(S).padStart(3)+" "+(this.hits(o,S)?"B":" ")+(S===g?"->":"")+"	"+p[S-1].trimEnd()+`
`;m==="l"&&(f=w+1,w>=p.length&&(E+=`[EOF]
`)),i(E);continue}case"b":case"tbreak":{if(!x){i(this.B.length?`Num Type         Disp Enb   Where
`+this.B.map(_=>`${String(_.n).padEnd(4)}breakpoint   ${_.temp?"del ":"keep"} yes   at ${_.file}:${_.line}
${_.cond?`	stop only if ${_.cond}
`:""}`).join(""):"");continue}let[p,...g]=x.split(",");i(this.add(o,p.trim(),g.join(",").trim(),m==="tbreak"));continue}case"cl":{if(!x){for(let p of this.B)i(`Deleted breakpoint ${p.n} at ${p.file}:${p.line}
`);this.B=[];continue}for(let p of x.split(/\s+/)){let g=this.B.find(_=>String(_.n)===p);if(!g){i(/^\d+$/.test(p)?`*** Breakpoint ${p} already deleted
`.replace("already deleted",+p>this.nb?"number out of range":"already deleted"):`*** Non-numeric breakpoint number ${p}
`);continue}this.B=this.B.filter(_=>_!==g),i(`Deleted breakpoint ${g.n} at ${g.file}:${g.line}
`)}continue}}}}add(e,s,n,r){let i,o=e?.code.file??this.p.script,l=e?this.src(e):[],a=/^(?:(.+):)?(\d+)$/.exec(s);if(a)i=+a[2],a[1]&&(o=gt(a[1].endsWith(".py")?a[1]:a[1]+".py",this.p.cwd));else{let c=e?.G.get(s);if(!c?.code)return`*** The specified object ${es(s)} is not a function or was not found along sys.path.
`;for(i=c.code.first,o=c.code.file;i<c.code.src.length&&!c.code.pos.some(u=>u[0]===i+1);)i++;i++}if(o===e?.code.file&&i>l.length)return`*** End of file
`;if(o===e?.code.file&&!/^\s*[^\s#]/.test(l[i-1]??""))return`*** Blank or comment
`;let f={n:++this.nb,file:o,line:i,cond:n||null,temp:r};return this.B.push(f),`Breakpoint ${f.n} at ${o}:${i}
`}};var ku=`Python ${Un} (main, Nov  6 2026, 18:32:19) [GCC 13.3.0] on linux
Type "help", "copyright", "credits" or "license" for more information.
`;function fa(t,e,s){return async(n,{shell:r,stdin:i=null,cwd:o=null,env:l=null,live:a=!1})=>{let f="",c="",u=a?{in:null,out:s.out,err:s.err,tty:s.tty,job:e,sub:!0}:{in:i,out:b=>{if(f+=b,f.length>2e7)throw new ds},err:b=>{c+=b},tty:!1,job:e,sub:!0},h={cwd:t.cwd,vars:t.vars,exp:t.exported};if(o!==null&&t.vfs.tryGet(o,{who:t.who})?.t!=="d")return{missing:"cwd"};if(t.vars={...t.vars},o!==null&&(t.cwd=o),l!==null){for(let b of t.exported)delete t.vars[b];Object.assign(t.vars,l),t.exported=new Set(Object.keys(l)),t.vars.PATH||(t.vars.PATH="/usr/bin:/bin")}try{let b;if(r)try{b=await t.exec(Fa(n),u)}catch(x){if(x instanceof ds)throw x;b=t.trap(x,u)}else{let x=t.find(n[0]),m=x&&(x.kind==="path"?t.vfs.tryGet(x.path,{who:t.who}):t.vfs.tryGet("/usr/bin/"+n[0]));if(!m)return{missing:"ENOENT"};if(m.t==="d"||!t.vfs.can(m,"x",t.who))return{missing:"EACCES"};b=await t.invoke(n,u)}return{code:b??0,out:f,err:c}}finally{t.cwd=h.cwd,t.vars=h.vars,t.exported=h.exp}}}function Tr(t,e,s,n={}){let r=e.sh,i={};for(let m of r.exported)i[m]=r.vars[m]??"";let o=e.io.job,l=e.term,a=!!e.tty,f=e.io.in===null||e.io.in===void 0,c=f&&l?.ask?(m,d)=>l.ask(m,{eof:!0,...d}):null,u=new cn({vfs:r.vfs,users:r.users,who:{...r.who,uid:r.who.uid,gid:r.who.gid},cwd:r.cwd,env:i,argv:s,stdin:f?c?null:"":e.io.in,tty:a,write:m=>e.out(m),writeErr:m=>e.err(m),wait:m=>e.wait(m),job:o,ask:c,host:r.host,procs:r.procs,lan:t?.lan,wall:()=>r.now(),note:(m,...d)=>r.note(m,...d),cols:l?.cols??80,...n}),h=(e.name??"").includes("/")?r.abs(e.name):r.find?.(e.name??"python3")?.path,b=/^(.*)\/bin\/python[\d.]*$/.exec(h??"")?.[1];if(b&&r.vfs.tryGet(b+"/pyvenv.cfg")&&u.useVenv(b),t?.py){let m=u.write;u.write=d=>{t.py.out.push(d),t.py.out.length>400&&t.py.out.splice(0,200),m(d)}}u.spawn=fa(r,o,{out:e.out,err:e.err,tty:a}),u.help=ra,u.page=function*(m){if(u.show(!0),a&&l?.pager&&m.split(`
`).length>20){let{Wait:d}=yield*vu();yield new d({promise:l.pager(m,{title:"Help"})})}else u.out(m);return null};let x=new Ci(u,c);return u.pdb=x,c&&(u.breakpoint=x.breakpoint.bind(x)),u}var vu=function*(){return{Wait:He}},Eu=(t,e,s)=>(s===130&&t.io.job&&e.int&&(t.io.job.aborted=!0),s);async function Bn(t,e,s){try{return Eu(t,e,await s())}catch(n){if(e.show?.(!0),n instanceof bs)return t.err(`
(the simulation stopped the program: ${n.message})
`),124;throw n}}var Kf=t=>["If","While","For","Def","Class","With","Try","Match"].includes(t.body.at(-1)?.k),Nu=t=>{try{return Kf(Cs(t+`
`))}catch{return!1}};async function oa(t,e,s,{banner:n=!0,G:r=null}={}){let o=(r??s.main()).d;s.vm.path.a.length||s.setPath("");let l=s.sys.d;l.set("ps1",">>> "),l.set("ps2","... ");let a=e.err;n&&a(ku);let f=t.pyhist??=[],c=e.sh.note,u=t.pyrepl??={L:[]};t.pyproc=s,c("pyrepl");let h="";s.vm.builtins.set("help",s.vm.builtins.get("help"));let b=x=>{let m=x.ta.value.slice(0,x.ta.selectionStart);if(!m.trim()){x.insert("    ");return}let d=Su(s,o,m);if(!d.length)return;let p=/[\w.]*$/.exec(m)[0],g=d[0];for(let _ of d)for(;!_.startsWith(g);)g=g.slice(0,-1);if(g.length>p.length){x.insert(g.slice(p.length));return}d.length>1&&(x.commit(""),x.write(Tu(d.map(_=>_.split(".").at(-1)),x.cols)),x.showPrompt())};for(;;){let x,m=Me(l.get(h?"ps2":"ps1")??"");try{x=await e.term.ask(m,{hist:f,eof:!0,tab:b})}catch(S){if(!(S instanceof ds))throw S;e.out(`KeyboardInterrupt
`),h="",e.io.job&&(e.io.job.aborted=!1);continue}if(x===null)return t.pyproc=null,c("pyrepl-left"),s.show(!0),s.finish(null);if(x.trim()&&f.at(-1)!==x&&f.push(x),f.length>300&&f.shift(),!h&&!x.trim())continue;let d=h?h+`
`+x:x,p;if(h&&/^[^\s#)\]}]/.test(x)&&!/^(elif|else|except|finally)\b/.test(x)&&Nu(h)){let S=(/^(\w+|\W)/.exec(x)??[""])[0].length,L=`  File "<stdin>", line ${d.split(`
`).length}
    ${x}
    ${"^".repeat(S)}
SyntaxError: invalid syntax
`;e.err(L),u.L.push({src:d,ok:!1,out:"",err:"SyntaxError: invalid syntax"}),c("line",d,1),h="";continue}try{let S=Cs(d+`
`);if(Kf(S)&&x.trim()&&(d.includes(`
`)||!0)){h=d;continue}p=$t(d+`
`,"<stdin>",{repl:!0,warn:s.warn})}catch(S){let L=S instanceof et?{more:S.more,kind:S.kind}:S instanceof U?{more:S.exc.sy?.more,kind:S.exc.cls.name}:null;if(!L)throw S;if(L.more&&!(L.kind==="IndentationError"&&h&&!x.trim())){h=d;continue}h="";let W=S;if(S instanceof et)try{$t(d+`
`,"<stdin>",{repl:!0})}catch(we){W=we}e.err(ns(s.vm,W.exc)),u.L.push({src:d,ok:!1,out:"",err:St(W.exc)}),c("line",d,1);continue}h="";let g="",_=s.write,w=s.writeErr;s.write=S=>{g+=S,_(S)};let E;try{E=await s.exec(p,o),s.show(!0)}catch(S){throw S instanceof bs,S}finally{s.write=_,s.writeErr=w}if(E){if(Oe(E.exc.cls,k.SystemExit))return u.L.push({src:d,ok:!0,out:g}),c("line",d,0),c("pyrepl-left"),t.pyproc=null,s.finish(E);o.set("__builtins__",s.vm.biMod),l.set("last_value",E.exc),e.err(ns(s.vm,E.exc))}u.L.push({src:d,ok:!E,out:g,err:E?St(E.exc):""}),u.L.length>400&&u.L.shift(),c("line",d,E?1:0),e.io.job&&(e.io.job.aborted=!1)}}var Tu=(t,e)=>{let s=Math.max(...t.map(i=>i.length))+2,n=Math.max(1,Math.floor(e/s)),r="";return t.forEach((i,o)=>{r+=i.padEnd(s),((o+1)%n===0||o===t.length-1)&&(r=r.trimEnd()+`
`)}),r};function Su(t,e,s){let n=/([\w.]*)\.(\w*)$/.exec(s);if(n&&n[1]){let o,[l,...a]=n[1].split(".");if(o=e.get(l)??t.vm.builtins.get(l),o===void 0)return[];try{for(let f of a)o=t.vm.getattr(o,f)}catch{return[]}return rn(o).filter(f=>f.startsWith(n[2])&&(n[2].startsWith("_")||f[0]!=="_")).map(f=>{let c;try{c=ze(o instanceof H?o:_e(o),f)??o?.d?.get?.(f)}catch{c=null}return`${n[1]}.${f}${c instanceof Se||c instanceof $e?"(":""}`})}let r=/\w*$/.exec(s)[0];if(!r)return[];let i="and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield True False None".split(" ");return[...new Set([...i.filter(o=>o.startsWith(r)).map(o=>o+" "),...[...e.keys(),...t.vm.builtins.keys()].filter(o=>typeof o=="string"&&o.startsWith(r)&&!o.startsWith("__")).map(o=>{let l=e.get(o)??t.vm.builtins.get(o);return o+(l instanceof Se||l instanceof $e||l instanceof H?"(":"")})])].sort()}var aa={__hello__:async(t,e,s)=>s.runText(`print("Hello world!")
`,"<frozen __hello__>"),"json.tool":async(t,e,s,n)=>s.runText(`import sys, json
a = [x for x in ${Li(n)} if not x.startswith("--")]; sort = "--sort-keys" in ${Li(n)}; compact = "--compact" in ${Li(n)}
try:
    f = open(a[0], encoding="utf-8") if a and a[0] != "-" else sys.stdin
    obj = json.load(f)
except ValueError as e: raise SystemExit(e)
out = open(a[1], "w") if len(a) > 1 else sys.stdout
out.write((json.dumps(obj, sort_keys=sort, separators=(",", ":")) if compact else json.dumps(obj, indent=4, sort_keys=sort)) + "\\n")
`,"<frozen json.tool>"),unittest:async(t,e,s,n)=>(s.setPath(""),s.sys.d.get("argv").a=["python3 -m unittest",...n],s.runText(`import unittest
unittest.main(module=None)
`,"<frozen unittest>")),py_compile:async(t,e,s,n)=>{for(let r of n){let i;try{i=s.vfs.read(s.abs(r),s.who)}catch{return e.err(`[Errno 2] No such file or directory: ${es(r)}
`),1}try{$t(i,r,{warn:s.warn})}catch(o){if(!(o instanceof U))throw o;return e.err(St(o.exc)+`
`),1}s.cache(s.abs(r))}return 0},timeit:async(t,e,s,n)=>{let r=[],i="pass",o=0;for(let l=0;l<n.length;l++)n[l]==="-s"?i=n[++l]:n[l]==="-n"?o=+n[++l]:r.push(n[l]);return s.runText(`import timeit
st, su, n = ${es(r.join(`
`)||"pass")}, ${es(i)}, ${o||0}
if not n:
    n = 1
    while timeit.timeit(st, su, number=n) < 0.05 and n < 10**6: n *= 5 if str(n)[0] == "1" else 2
t = min(timeit.repeat(st, su, repeat=5, number=n)) / n
u, k = next((u, k) for u, k in (("sec", 1), ("msec", 1e-3), ("usec", 1e-6), ("nsec", 1e-9)) if t >= k or k == 1e-9)
print(f"{n} loop{'s' if n != 1 else ''}, best of 5: {t / k:.3g} {u} per loop")
`,"<timeit>")},pdb:async(t,e,s,n)=>{if(!n.length)return e.out(`usage: pdb.py [-c command] ... [-m module | pyfile] [arg] ...
`),2;for(s.sys.d.get("argv").a=[...n],e.sh.note("pdb",s.abs(n[0]));;){let r=Tr(t,e,[...n]);r.pdb.hist=s.pdb.hist,r.pdb.B=s.pdb.B,r.pdb.nb=s.pdb.nb,r.pdb.start();let i=await r.runFile(r.abs(n[0]),n[0]);if(s.pdb=r.pdb,r.pdb.quit||i===2||!e.term?.ask||!e.tty)return 0;if(r.int)return 130;i&&r.lastErr?e.out(`Uncaught exception. The program will be restarted
`):e.out(`The program finished and will be restarted
`)}},"http.server":async(t,e,s,n)=>$u(t,e,s,n),venv:async(t,e,s,n)=>ju(t,e,s,n),pip:async(t,e,s,n)=>ca(t,e,n),this:async(t,e,s)=>s.runText(`import this
`,"<string>"),base64:async(t,e,s,n)=>s.runText(`import sys, base64
a = ${Li(n)}
d = "-d" in a or "-u" in a; f = [x for x in a if x[0] != "-"]
b = open(f[0], "rb").read() if f else sys.stdin.buffer.read()
sys.stdout.buffer.write(base64.decodebytes(b) if d else base64.encodebytes(b))
`,"<string>")},Li=t=>`[${t.map(es).join(", ")}]`;async function $u(t,e,s,n){let r=+(n.find(d=>/^\d+$/.test(d))??8e3),i=t?.net??e.sh.net,o=e.sh.cwd,l=n.findIndex(d=>d==="-d"||d==="--directory");l>=0&&(o=s.abs(n[l+1]??"."));let a=n[n.findIndex(d=>d==="-b"||d==="--bind")+1],f=n.includes("--bind")||n.includes("-b");if(r<1024&&e.who.name!=="root")return e.err(`PermissionError: [Errno 13] Permission denied
`),1;if(i.listen.some(d=>d.port===r))return e.err(`OSError: [Errno 98] Address already in use
`),1;let c={proto:"tcp",addr:f?a:"0.0.0.0",port:r,name:"python3",pid:s.pid};i.listen.push(c);let u=[],h=()=>new Date(e.sh.now()).toUTCString().replace(/^\w+, (\d+) (\w+) (\d+) ([\d:]+) GMT$/,"$1/$2/$3 $4"),b=e.sh.vfs,x=(d,p,g)=>{for(let _ of["localhost","127.0.0.1",...f&&/^127/.test(a??"")?[]:[i.ip,e.sh.host]]){let w=`http://${_}:${r}${d}`;u.push(w),i.http[w]={type:g,get body(){return e.err(`${_===i.ip||_===e.sh.host?i.ip:"127.0.0.1"} - - [${h()}] "GET ${d} HTTP/1.1" 200 -
`),typeof p=="function"?p():p}}}},m=(d,p,g)=>{let _;try{_=b.list(d,e.who)}catch{return}let w=_.find(([E])=>E==="index.html");x(p,w?()=>w[1].data:()=>`<!DOCTYPE HTML>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Directory listing for ${p}</title>
</head>
<body>
<h1>Directory listing for ${p}</h1>
<hr>
<ul>
${b.list(d,e.who).map(([E,S])=>`<li><a href="${E}${S.t==="d"?"/":""}">${E}${S.t==="d"?"/":""}</a></li>`).join(`
`)}
</ul>
<hr>
</body>
</html>
`,"text/html");for(let[E,S]of _)S.t==="f"?x(p+E,()=>S.data,/\.html?$/.test(E)?"text/html":"text/plain"):S.t==="d"&&g<3&&m(d+"/"+E,p+E+"/",g+1)};m(o,"/",0),e.sh.note("httpserver",String(r)),e.out(`Serving HTTP on ${c.addr} port ${r} (http://${c.addr}:${r}/) ...
`);try{for(;;)await e.wait(500)}catch(d){if(!(d instanceof ds))throw d;return e.out(`
Keyboard interrupt received, exiting.
`),e.io.job&&(e.io.job.aborted=!1),0}finally{i.listen.splice(i.listen.indexOf(c),1);for(let d of u)delete i.http[d]}}function ju(t,e,s,n){let r=n.filter(f=>f[0]!=="-")[0];if(!r)return e.err(`usage: venv [-h] [--system-site-packages] [--symlinks | --copies] [--clear] [--upgrade] [--without-pip] [--prompt PROMPT] [--upgrade-deps] ENV_DIR [ENV_DIR ...]
venv: error: the following arguments are required: ENV_DIR
`),2;let i=s.abs(r),o=s.vfs,l=s.who,a=(f,c,u)=>{o.write(`${i}/${f}`,c,l,{mode:u})};for(let f of["","/bin","/include","/lib","/lib/python3.12","/lib/python3.12/site-packages","/lib/python3.12/site-packages/pip"])o.tryGet(i+f)||o.mkdir(i+f,l,{parents:!0});a("pyvenv.cfg",`home = /usr/bin
include-system-site-packages = false
version = ${Un}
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
`),e.sh.note("venv",i),0}var la={requests:{v:"2.32.3",size:64,need:["certifi","charset-normalizer","idna","urllib3"],sum:"Python HTTP for Humans."},certifi:{v:"2024.8.30",size:167},"charset-normalizer":{v:"3.4.0",size:143},idna:{v:"3.10",size:70},urllib3:{v:"2.2.3",size:126},colorama:{v:"0.4.6",size:25,sum:"Cross-platform colored terminal text."},pytest:{v:"8.3.3",size:341,need:["iniconfig","packaging","pluggy"],sum:"pytest: simple powerful testing with Python"},iniconfig:{v:"2.0.0",size:5},packaging:{v:"24.2",size:65},pluggy:{v:"1.5.0",size:20},rich:{v:"13.9.4",size:242},scapy:{v:"2.6.1",size:2400},paramiko:{v:"3.5.0",size:227}},Pu={certifi:"2023.11.17",idna:"3.6",pip:"24.0",PyYAML:"6.0.1",requests:"2.31.0",setuptools:"68.1.2",urllib3:"2.0.7",wheel:"0.42.0"};function ca(t,e,s){let n=e.sh.vfs,r=e.who,i=e.sh.vars.VIRTUAL_ENV||(/^(.*)\/bin\/(pip|python)[\d.]*$/.exec(e.venv??"")?.[1]??""),o=i&&`${i}/lib/python3.12/site-packages`,l=s.find(m=>m[0]!=="-"),a=s.filter(m=>m[0]!=="-"&&m!==l),f=()=>i?Object.fromEntries([["pip","24.0"],...n.list(o,r).map(([m])=>/^(.+)-([\d.]+)\.dist-info$/.exec(m)).filter(Boolean).map(m=>[m[1].replace(/_/g,"-"),m[2]])]):Pu;if(s.includes("--version")||s.includes("-V"))return e.out(`pip 24.0 from ${i?o:"/usr/lib/python3/dist-packages"}/pip (python 3.12)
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
`),0;if(l==="list"){let m=Object.entries(f()).sort((g,_)=>g[0].localeCompare(_[0])),d=Math.max(7,...m.map(g=>g[0].length)),p=Math.max(7,...m.map(g=>g[1].length));return e.out(`${"Package".padEnd(d)} Version
${"-".repeat(d)} ${"-".repeat(p)}
${m.map(([g,_])=>`${g.padEnd(d)} ${_}
`).join("")}`),0}if(l==="freeze")return e.out(Object.entries(f()).filter(([m])=>!["pip","setuptools","wheel"].includes(m)).sort().map(([m,d])=>`${m}==${d}
`).join("")),0;if(l==="show"){let m=f();if(!a.length)return e.err(`WARNING: ERROR: Please provide a package name or names.
`),1;for(let d of a){if(!m[d])return e.err(`WARNING: Package(s) not found: ${d}
`),1;e.out(`Name: ${d}
Version: ${m[d]}
Summary: ${la[d]?.sum??""}
Location: ${i?o:"/usr/lib/python3/dist-packages"}
Requires: ${(la[d]?.need??[]).join(", ")}
Required-by: 
`)}return 0}if(l==="check")return e.out(`No broken requirements found.
`),0;if(l==="uninstall"){for(let m of a){let d=f();if(!d[m]){e.err(`WARNING: Skipping ${m} as it is not installed.
`);continue}for(let[p]of n.list(o,r))(p===m||p.startsWith(m+"-")||p.startsWith(m.replace(/-/g,"_")+"-"))&&n.remove(`${o}/${p}`,r,{recursive:!0});e.out(`Found existing installation: ${m} ${d[m]}
Uninstalling ${m}-${d[m]}:
  Successfully uninstalled ${m}-${d[m]}
`)}return 0}if(l!=="install"&&l!=="download")return e.err(`ERROR: unknown command "${l}"
`),1;let c=a,u=s.findIndex(m=>m==="-r"||m==="--requirement");if(u>=0){let m=s[u+1],d=n.tryGet(e.sh.abs(m??""));if(!d)return e.err(`ERROR: Could not open requirements file: [Errno 2] No such file or directory: '${m}'
`),1;c=[...a.filter(p=>p!==m),...d.data.split(`
`).map(p=>p.replace(/#.*/,"").trim()).filter(Boolean)]}if(!c.length)return e.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;if(!i&&!s.includes("--break-system-packages"))return e.err(`error: externally-managed-environment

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
`),e.sh.note("pip-managed"),1;let h=[],b=f(),x=(m,d)=>{let p=m.split(/[=<>~!\[ ]/)[0].toLowerCase(),g=/==\s*([\w.]+)/.exec(m)?.[1],_=la[p];if(b[p])return e.out(`Requirement already satisfied: ${m} in ${i?o:"/usr/lib/python3/dist-packages"} (${b[p]})
`),!0;if(!_)return e.err(`ERROR: Could not find a version that satisfies the requirement ${m} (from versions: none)
ERROR: No matching distribution found for ${m}
`),!1;let w=g??_.v;e.out(`Collecting ${m}${d?` (from ${d})`:""}
  Downloading ${p.replace(/-/g,"_")}-${w}-py3-none-any.whl (${_.size} kB)
`),h.push([p,w]);for(let E of _.need??[])h.some(S=>S[0]===E)||x(E,p);return!0};for(let m of c)if(!x(m))return 1;if(!h.length)return 0;if(e.out(`Installing collected packages: ${h.map(m=>m[0]).reverse().join(", ")}
`),o)for(let[m,d]of h){let p=m.replace(/-/g,"_");n.mkdir(`${o}/${p}-${d}.dist-info`,r,{parents:!0}),n.write(`${o}/${p}-${d}.dist-info/METADATA`,`Metadata-Version: 2.1
Name: ${m}
Version: ${d}
`,r),m!=="requests"&&(n.mkdir(`${o}/${p}`,r,{parents:!0}),n.write(`${o}/${p}/__init__.py`,`# This simulation has only the name of the package ${m}, not its code.
__version__ = "${d}"
`,r))}return e.out(`Successfully installed ${h.map(([m,d])=>`${m}-${d}`).sort().join(" ")}
`),e.sh.note("pip-installed",h[0][0]),0}var Ri=`usage: python3 [option] ... [-c cmd | -m mod | file | -] [arg] ...
`,Iu=Ri+`Options (the most useful ones):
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
`,Hf=t=>(Wt.m&&(t.sh===Wt.m.sh||t.sh.vfs===Wt.m.vfs),Wt.m),Wt={m:null};async function Sr(t){let e=Hf(t),s=[...t.args],n=!1,r=!1,i=!1,o=!1,l=!1,a=d=>(l&&d.vm.builtins.set("__debug__",!1),d),f=[];for(;s.length&&s[0][0]==="-"&&s[0]!=="-";){let d=s.shift();if(d==="--help"||d==="-h"||d==="-?")return t.out(Iu),0;if(d==="--version"||d==="-V")return t.out(`Python ${Un}
`),0;if(d==="--")break;if(/^-c/.test(d)){let p=d.length>2?d.slice(2):s.shift();if(p===void 0)return t.err(`Argument expected for the -c option
${Ri}Try \`python -h' for more information.
`),2;let g=a(Tr(e,t,["-c",...s]));return g.setPath(""),e.pylast=g,Bn(t,g,async()=>{let _=g.main(),w=await g.runText(p+`
`,"<string>",_);return n?oa(e,t,g,{G:_,banner:!1}):w})}if(/^-m/.test(d)){let p=d.length>2?d.slice(2):s.shift();return p===void 0?(t.err(`Argument expected for the -m option
${Ri}Try \`python -h' for more information.
`),2):Au(e,t,p,s)}if(d==="-W"||d==="-X"){f.push(s.shift());continue}if(/^-[BbdEiIOqsSuvxP]+$/.test(d)){d.includes("O")&&(l=!0),d.includes("i")&&(n=!0),d.includes("q")&&(r=!0),d.includes("I")&&(i=!0),d.includes("B")&&(o=!0);continue}return t.err(`Unknown option: ${d.startsWith("--")?"--":d.slice(0,2)}
${Ri}Try \`python -h' for more information.
`),2}if(!s.length||s[0]==="-"){let d=a(Tr(e,t,s.length?s:[""]));if(d.setPath(""),e.pylast=d,t.io.in!==null&&t.io.in!==void 0){let p=t.io.in;return d.sys.d.get("stdin").s="",Bn(t,d,()=>d.runText(p,"<stdin>"))}return!t.tty||!t.term?.ask?0:Bn(t,d,()=>oa(e,t,d,{banner:!r}))}let c=s[0],u=a(Tr(e,t,s,o?{virtual:!1}:{}));o&&(u.cache=()=>{}),e.pylast=u;let h=t.sh.abs(c);t.sh.note("pyrun",h);let b=t.sh.vfs.tryGet(h)?.data;if(/^from pip\._internal/m.test(b??""))return ca(e,{...t,venv:h},s.slice(1));i&&(u.iso=!0);let x=e.pydebug;x&&(e.pydebug=null,x.attach(u,h));let m=await Bn(t,u,async()=>{let d=await u.runFile(h,c);return n?oa(e,t,u,{G:u.vm.modules.get("__main__"),banner:!1}):d});return e.pyend?.(h,m,b,u),m}Sr.runsScripts=!0;async function Au(t,e,s,n){let r=Tr(t,e,[s,...n]);r.setPath(r.cwd),t.pylast=r;let i=!aa[s]&&r.find(s.split(".").at(-1),[r.cwd+"/"+s.split(".").slice(0,-1).join("/")]);if(aa[s]){let o=await Bn(e,r,()=>aa[s](t,e,r,n));return s==="unittest"&&t.pyend?.("-m unittest",o,"",r),o}if(i){let o=i.pkg?i.pkg+"/__main__.py":i.file;return r.vfs.tryGet(o)?(r.argv=[o,...n],r.sys.d.get("argv").a[0]=o,Bn(e,r,async()=>{let l=r.vfs.read(o,r.who),a=r.main();return a.d.set("__file__",o),a.d.set("__package__",s.split(".").slice(0,-1).join(".")),e.sh.note("pyrun",o),r.runText(l,o,a)})):(e.err(`/usr/bin/python3: No module named ${s}.__main__; '${s}' is a package and cannot be directly executed
`),1)}return e.err(`/usr/bin/python3: No module named ${s}
`),1}var ua=t=>ca(Hf(t),t,t.args);var ys=(t,e)=>`<!doctype html>
<html>
<head><title>${t}</title></head>
<body>
<h1>${t}</h1>
${e}
</body>
</html>
`,Ou={200:"OK",201:"Created",204:"No Content",301:"Moved Permanently",302:"Found",304:"Not Modified",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",418:"I'm a Teapot",429:"Too Many Requests",500:"Internal Server Error",502:"Bad Gateway",503:"Service Unavailable"},Cu={files01:{ip:"10.20.4.17",ports:{22:{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`},80:{http:{"GET /":{body:ys("Good morning, Harbourline","<p>Next sailing: 14:20, berth 4.</p>")}}},445:{}}},web01:{ip:"10.20.4.20",ports:{22:{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`},80:{http:{"GET /":{body:ys("Harbourline Logistics",`<p>We move your cargo.</p>
<ul>
<li><a href="/schedule">Schedule</a></li>
<li><a href="/contact">Contact</a></li>
<li><a href="http://api.harbourline.lab/v2/status">Status</a></li>
</ul>
<!-- TODO: remove /old-admin before the launch -->`)},"GET /schedule":{body:ys("Schedule",`<table>
<tr><td>Northwind</td><td>14:20</td><td>berth 4</td></tr>
<tr><td>Petrel</td><td>16:05</td><td>berth 2</td></tr>
</table>`)},"GET /contact":{body:ys("Contact",'<p>Mail: <a href="mailto:ops@harbourline.lab">ops@harbourline.lab</a></p>')},"GET /robots.txt":{type:"text/plain",body:`User-agent: *
Disallow: /old-admin
Disallow: /reports
`},"GET /old-admin":{status:403,body:ys("403 Forbidden","<p>You may not see this page.</p>")},"GET /home":{status:301,headers:{Location:"/"},body:""},"GET /slow":{delay:6e3,body:ys("Slow page","<p>At last.</p>")}}},443:{tls:!0,http:{"GET /":{body:ys("Harbourline Logistics","<p>We move your cargo.</p>")}}},8080:{http:{"GET /":{headers:{Server:"ShipSync/2.8.1"},type:"text/plain",body:`ShipSync agent
`}}}},drop:[8443]},api:{ip:"10.20.4.25",ports:{80:{http:{"GET /v2/status":{json:{status:"ok",depots:{north:"up",south:"up",east:"degraded"},queue:3}},"GET /v2/hosts":{json:[{name:"files01",ip:"10.20.4.17",owner:"ops",patched:"2026-11-02"},{name:"web01",ip:"10.20.4.20",owner:"martin",patched:"2026-08-14"},{name:"api",ip:"10.20.4.25",owner:"paige",patched:"2026-10-30"},{name:"backup01",ip:"10.20.4.60",owner:"ops",patched:"2026-06-09"}]},"GET /v2/whoami":{auth:"Bearer lab-token-5531",json:{user:"learner",role:"read-only"}},"POST /v2/tickets":{status:201,echoJson:!0}}}}},backup01:{ip:"10.20.4.60",ports:{22:{banner:`SSH-2.0-OpenSSH_8.9p1 Ubuntu-3ubuntu0.6\r
`},873:{banner:`@RSYNCD: 31.0
`},21:{banner:`220 backup01 FTP server ready\r
`,ftp:!0}}},printer:{ip:"10.20.4.71",ports:{80:{http:{"GET /":{headers:{Server:"PrintWeb/1.3"},body:ys("Office printer","<p>Toner: 12%</p>")}}},9100:{}}},laptop7:{ip:"10.20.4.88",down:!0}},Lu=(t={},e={})=>{let s={...t};for(let[n,r]of Object.entries(e))s[n]=t[n]?.http&&r?.http&&typeof r.http!="function"?{...t[n],...r,http:{...t[n].http,...r.http}}:r;return s},Gn=class{constructor(e,s={}){this.m=e,this.log=[],this.hosts={};for(let[r,i]of Object.entries(Cu))this.hosts[r]=structuredClone(i);for(let[r,i]of Object.entries(s))this.hosts[r]=this.hosts[r]&&!i.replace?{...this.hosts[r],...i,ports:Lu(this.hosts[r].ports,i.ports)}:i;this.local={ip:"127.0.0.1",ports:{22:this.hosts.files01.ports[22],631:{}}},this.eph=40112;let n=e?.net;if(n){n.http??={};for(let[r,i]of Object.entries(this.hosts)){for(let o of[r,r+".harbourline.lab"])n.dns[o]=i.ip,!i.down&&!n.up.includes(i.ip)&&n.up.push(i.ip);for(let[o,l]of Object.entries(i.ports??{}))for(let[a,f]of Object.entries(l.http??{}))if(a.startsWith("GET "))for(let c of[r+".harbourline.lab",r,i.ip])n.http[`${l.tls?"https":"http"}://${c}${o==="80"||o==="443"?"":":"+o}${a.slice(4)}`]??={status:f.auth?401:f.status??200,headers:f.headers,type:f.json?"application/json":f.type??"text/html",body:f.auth?`{"error": "a token is needed"}
`:this.text(f)}}}}text(e){return e.json!==void 0?JSON.stringify(e.json)+`
`:e.body??""}resolve(e){if(/^\d+(\.\d+){3}$/.test(e))return e.split(".").every(r=>+r<256)?e:null;let s=e.toLowerCase().replace(/\.$/,"");if(s==="localhost"||s==="")return"127.0.0.1";if(s==="files01"&&this.m)return this.hosts.files01.ip;let n=this.hosts[s.replace(/\.harbourline\.lab$/,"")];return n?n.ip:this.m?.net?.dns?.[s]??null}host(e){return/^127\./.test(e)?this.local:Object.values(this.hosts).find(s=>s.ip===e)??null}name(e){return Object.keys(this.hosts).find(s=>this.hosts[s].ip===e)??null}knock(e,s){let n=this.host(e),r=!n||n.down?/^10\.20\.4\./.test(e)?"noroute":"drop":n.drop?.includes(s)?"drop":n.ports?.[s]?"open":"closed";return this.log.push({ip:e,port:s,r,name:this.name(e)}),this.log.length>2e4&&this.log.splice(0,5e3),this.onlog?.(),r}service(e,s){return this.host(e)?.ports?.[s]}answer(e,s,n){let r=this.service(e,s),i=n.path.split("#")[0],[o,l]=i.split("?");this.log.push({http:!0,ip:e,port:s,name:this.name(e),method:n.method,path:i,body:n.body??""}),this.onlog?.();let a=(h,b={})=>{let x=h.status??200,m=h.body??(h.json!==void 0?this.text(h):""),d={Server:"nginx/1.24.0 (Ubuntu)",Date:"Wed, 18 Nov 2026 09:14:06 GMT","Content-Type":h.json!==void 0?"application/json":(h.type??"text/html")+(/^text/.test(h.type??"text")?"; charset=utf-8":""),"Content-Length":String(new TextEncoder().encode(m).length),Connection:"keep-alive",...h.headers,...b};return{status:x,reason:Ou[x]??"",headers:Object.entries(d),body:n.method==="HEAD"?"":m,delay:h.delay??0}};if(!r?.http)return null;if(typeof r.http=="function")return a(r.http(n,this));let f=n.method==="HEAD"?"GET":n.method,c=r.http[`${f} ${i}`]??r.http[`${f} ${o}`];if(!c){let h=Object.keys(r.http).filter(b=>b.split(" ")[1]===o).map(b=>b.split(" ")[0]);return h.length?a({status:405,body:ys("405 Method Not Allowed","<hr>nginx/1.24.0 (Ubuntu)")},{Allow:h.join(", ")}):a({status:404,body:ys("404 Not Found","<hr>nginx/1.24.0 (Ubuntu)")})}let u=h=>n.headers?.find(([b])=>b.toLowerCase()===h)?.[1];if(c.auth&&u("authorization")!==c.auth)return a({status:401,json:{error:"a token is needed"}},{"WWW-Authenticate":"Bearer"});if(c.cookie&&!(u("cookie")??"").split("; ").includes(c.cookie))return a(c.no??{status:403,body:ys("403 Forbidden","<p>Please log in first.</p>")});if(c.form){let h=Object.fromEntries(new URLSearchParams(n.body??"")),b=Object.entries(c.form).every(([x,m])=>h[x]===m);return a(b?c.ok:c.bad)}if(c.echoJson){let h;try{h=JSON.parse(n.body)}catch{return a({status:400,json:{error:"the body is not valid JSON"}})}return a({status:c.status,json:{id:1042,...h}})}return a(c)}};function Ru(t){let e=new Map,s=r=>{if(e.has(r))return e.get(r);let i={...r};if(e.set(r,i),r.c){i.c=new Map;for(let[o,l]of r.c)i.c.set(o,s(l))}return i},n=Object.create(Object.getPrototypeOf(t));return Object.assign(n,t,{listeners:new Set,root:s(t.root)})}var Mu=t=>/^[\w@%+=:,./-]+$/.test(t)?t:t.includes("'")?`"${t}"`:`'${t}'`,Jf=t=>{let e=t.lastIndexOf("/");return new RegExp(t.slice(1,e),t.slice(e+1)||"im")},jr=t=>/^\/[\s\S]+\/[a-z]*$/.test(t),Fi=t=>String(t).split(`
`).map(e=>e.trimEnd()).join(`
`).replace(/^\n+|\n+$/g,""),Mi={exact:Fi,words:t=>(t.toLowerCase().match(/[\p{L}\p{N}_@/-]+(?:[.:][\p{L}\p{N}_@/-]+)*/gu)??[]).join(" "),numbers:t=>(t.match(/-?\d+(?:\.\d+)?/g)??[]).map(e=>String(+e)).join(" ")},$r=(t,e)=>jr(e)?Jf(e).test(t):t.toLowerCase().includes(String(e).toLowerCase());async function Xf(t,e,s,n){let r=Ru(t.vfs),i=t.home??"/home/learner",o=t.user??"learner",l=S=>gt(S.replace(/^~/,i),i),a=l(e.file);for(let[S,L]of Object.entries(s.files??{}))r.put(l(S),L===null?{type:"d",owner:o}:L.b64?{data:atob(L.b64),bin:!0,owner:o}:{data:L,owner:o});for(let S of s.remove??[])try{r.remove(l(S),null,{recursive:!0})}catch{}n!==void 0&&r.put(a,{data:n,owner:o});let f=new Gn(null,{...t.pyconf?.net??{},...s.net??{}}),c={...t.net,listen:[...t.net?.listen??[]],http:{...t.net?.http}};f.m={net:c};let u=()=>t.now(),h=new to({...t,vfs:r,net:c,user:o,cmds:_n,note(){}});h.cwd=s.cwd?l(s.cwd):us(a),h.vars.PWD=h.cwd,h.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};for(let[S,L]of Object.entries(s.env??{}))h.vars[S]=L,h.exported.add(S);let b="",x="",m=null,d=null,p=[],g={};for(let S of h.exported)g[S]=h.vars[S]??"";let _=Ye(a),w=(s.args??[]).map(String),E=Array.isArray(s.stdin)?s.stdin.join(`
`)+`
`:s.stdin??"";for(let S=0;S<(s.times??1);S++){b=x="";let L=new cn({vfs:r,users:t.users,who:h.who,cwd:h.cwd,env:g,argv:[_,...w],stdin:E,write:W=>{b+=W},writeErr:W=>{x+=W},host:t.host,procs:t.procs,lan:f,virtual:!0,limit:260,maxout:4e5,wall:u,strict:!1});L.spawn=fa(h,null,{out:W=>{b+=W},err:W=>{x+=W}});try{if(s.calls){L.setPath(us(a));let W=r.tryGet(a)?.data??"",we=Ye(a).replace(/\.py$/,""),je=L.main();je.d.set("__name__",we),je.d.set("__file__",a);let Xe=null;try{Xe=await L.exec($t(W,a),je.d)}catch(Ee){if(!(Ee instanceof U))throw Ee;Xe=Ee}if(Xe&&!Oe(Xe.exc.cls,k.SystemExit))x+=St(Xe.exc),m=1;else for(let[Ee]of s.calls){let Q,oe=L.vm,M=new D,de=null,Ie=new $e("call",function*(){return Q=yield*Ss(oe,$t(Ee,"<test>",{mode:"eval"}),je.d,M),null},{max:0}),$=oe.thread(Ie,[],null,{});if(await oe.drive($),oe.threads=[],de=$.err,de)p.push({ex:Ee,err:de.exc.cls.name,line:St(de.exc).trim()});else{let I;try{I=V(Q)}catch(C){I=String(C.message)}p.push({ex:Ee,got:I})}}m===null&&(m=await L.finish(null))}else m=await L.runFile(a,_)}catch(W){if(L.show(!0),!(W instanceof bs))throw W;d=W.message,m=124}if(d)break}return{out:b,err:x,code:m,slow:d,V:r,calls:p,lan:f,P:l}}var da=t=>Fi(t).split(`
`).filter(e=>e.trim()).slice(-1)[0]??"",xs=t=>Fi(t)===""?"(nothing)":Fi(t);function Fu(t,e,s,n){let r=()=>e.err.trim()?`
(error) ${da(e.err)}`:"";if(e.slow)return["the program ends",e.slow==="output"?"it prints without end, so the lab stopped it. Look at the condition of its loop":"it runs for ever, so the lab stopped it. Look at the condition of its loop"];if(t.calls){if(e.code&&!e.calls.length)return["the file can be imported",da(e.err)];for(let[o,[l,a]]of t.calls.entries()){let f=e.calls[o],c=a!==void 0?String(a):s?.calls[o]?s.calls[o].err??s.calls[o].got:null;if(!f||c===null)continue;if(!(jr(c)?Jf(c).test(f.err??f.got):(f.err??f.got)===c||!f.err&&n!=="exact"&&f.got.replace(/^'|'$/g,"")===c.replace(/^'|'$/g,"")))return[`${l} gives ${/^[A-Z]\w*(Error|Exception)$/.test(c)?`the error ${c}`:c}`,f.err?`it ends with ${f.line}`:f.got]}}let i=t.out!==void 0||["has","not","err","file","knocks","noerr"].some(o=>t[o]!==void 0)||t.code!==void 0;if(s&&!t.calls&&!i){let o=Mi[t.same??n??"words"];if(t.out===void 0&&!t.has&&t.prints!==!1&&o(e.out)!==o(s.out))return[xs(s.out),xs(e.out)+r()];if(t.code===void 0&&e.code===0!=(s.code===0))return[`exit code ${s.code}`,`exit code ${e.code}${r()}`]}if(t.out!==void 0&&Mi[t.same??n??"words"](e.out)!==Mi[t.same??n??"words"](t.out))return[xs(t.out),xs(e.out)+r()];for(let o of[t.has??[]].flat())if(!$r(e.out,o))return[t.want??`the output has ${jr(o)?`something like ${o}`:`"${o}"`}`,xs(e.out)+r()];for(let o of[t.not??[]].flat())if($r(e.out,o))return[t.want??`the output does not have ${jr(o)?o:`"${o}"`}`,xs(e.out)];if(t.err&&!$r(e.err,t.err))return[t.want??`an error message like ${t.err}`,xs(e.err)];if(t.noerr&&/^Traceback/m.test(e.err))return[t.want??"no traceback",da(e.err)];if(t.code==="fail"?e.code===0:t.code!==void 0&&e.code!==t.code)return[t.code==="fail"?"an exit code that is not 0":`exit code ${t.code}`,`exit code ${e.code}${r()}`];for(let o of[t.file??[]].flat()){let l=e.V.tryGet(e.P(o.path));if(o.gone){if(l)return[`${o.path} is gone`,"it is still there"];continue}if(!l)return[`the file ${o.path}`,`there is no such file${r()}`];for(let a of[o.has??[]].flat())if(!$r(l.data,a))return[t.want??`${o.path} has ${jr(a)?`something like ${a}`:`"${a}"`}`,xs(l.data).slice(0,400)];for(let a of[o.not??[]].flat())if($r(l.data,a))return[t.want??`${o.path} does not have ${a}`,xs(l.data).slice(0,400)];if(o.same&&s){let a=s.V.tryGet(s.P(o.path)),f=Mi[o.same===!0?"words":o.same];if(a&&f(a.data)!==f(l.data))return[`in ${o.path}:
${xs(a.data).slice(0,400)}`,xs(l.data).slice(0,400)]}if(o.mode&&(l.mode&511)!==parseInt(o.mode,8))return[`mode ${o.mode} for ${o.path}`,`mode ${(l.mode&511).toString(8)}`]}if(t.knocks){let[o,l]=t.knocks,a=new Set(e.lan.log.filter(c=>!c.http&&c.name===o).map(c=>c.port)),f=l.filter(c=>!a.has(c));if(f.length)return[`a connection to ${o}, port ${f[0]}`,a.size?`only ports ${[...a].slice(0,12).join(", ")}`:"no connection to that computer"]}return null}async function Yf(t,e,s,n){let r=t.home??"/home/learner",i=gt(s.file.replace(/^~/,r),r),o=n!==void 0?{data:n}:t.vfs.tryGet(i),l={id:e,file:i,ok:!1,cases:[],missing:!o,data:o?.data};if(!o)return l;let a=Ye(i);for(let f of s.cases){let c,u=null,h;try{c=await Xf(t,s,f,n),s.solution&&(f.calls?.some(b=>b.length<2)||!f.calls)&&(u=await Xf(t,s,f,s.solution)),h=Fu(f,c,u,s.same)}catch(b){console.warn("case",e,f.name,b),h=["no error",b.message],c={out:"",err:""}}l.cases.push({name:f.name,hidden:!!f.hidden,shown:f.calls?`from ${a.replace(".py","")} import *`:`python3 ${a} ${(f.args??[]).map(b=>Mu(String(b))).join(" ")}`.trim(),stdin:Array.isArray(f.stdin)?f.stdin.join(`
`):f.stdin,files:f.files,ok:!h,want:h?.[0],got:h?.[1],say:f.say})}return l.ok=l.cases.every(f=>f.ok),l}function Zf(t,e={ok:"\x1B[32m",bad:"\x1B[31m",dim:"\x1B[2m",off:"\x1B[0m"}){if(t.missing)return`check: ${t.file} does not exist yet
`;let s=i=>String(i).split(`
`).join(`
                `),n=`Checking ${Ye(t.file)}
`,r=0;for(let i of t.cases){if(r++,i.ok){n+=`  ${e.ok}ok${e.off}    ${r}  ${i.name}
`;continue}n+=`  ${e.bad}FAIL${e.off}  ${r}  ${i.name}
        run:      ${i.shown}
${i.stdin?`        input:    ${s(i.stdin)}
`:""}        expected: ${s(i.want)}
        got:      ${s(i.got)}
${i.say?`        why:      ${i.say}
`:""}`}return n+`${t.cases.filter(i=>i.ok).length} of ${t.cases.length} cases pass.${t.ok?" Well done.":""}
`}var pa={curl:_n.curl,wget:_n.wget},Pr=(t,e,s)=>{let n=[];for(let r=0;r<t.length;r++){let i=t[r];if(i==="-"+e||i==="--"+s)n.push(t[++r]??"");else if(i.startsWith("--"+s+"="))n.push(i.slice(s.length+3));else{let o=/^-[A-Za-z]+$/.test(i)&&i.endsWith(e)&&i[1]!=="-"?null:i.startsWith("-"+e)&&i.length>2?i.slice(2):null;o!==null?n.push(o):/^-[A-Za-z]{2,}$/.test(i)&&i.endsWith(e)&&!/^-[oXdHAuwbc]/.test(i)&&n.push(t[++r]??"")}}return n},Ir=t=>{/^\w+:\/\//.test(t)||(t="http://"+t);let e=/^(https?):\/\/(?:([^/@]*)@)?([^/:?#]+)(?::(\d+))?([^#]*)/i.exec(t);return e&&{tls:e[1].toLowerCase()==="https",proto:e[1].toLowerCase(),auth:e[2],host:e[3],port:+(e[4]??(e[1].toLowerCase()==="https"?443:80)),path:e[5]?e[5][0]==="/"?e[5]:"/"+e[5]:"/"}},qi=(t,e)=>{let s=t?.resolve(e);return s&&Object.values(t.hosts).some(n=>n.ip===s)?s:null};async function Qf(t,e,s,n,r){let i=e.resolve(s.host),o=e.knock(i,s.port);if(o==="drop"||o==="noroute")return await t.wait(Math.min(r??3e3,3e3)),{e:o==="noroute"&&!r?7:28};if(o==="closed")return{e:7};let l=e.service(i,s.port);if(!l?.http)return{e:1};if(!!l.tls!==s.tls)return{e:s.tls?35:52};let a=e.answer(i,s.port,{...n,path:s.path});if(a.delay){if(r&&r<a.delay)return await t.wait(r),{e:28};await t.wait(a.delay)}return a}async function ec(t){let e=t.sh.vfs===Vn.m?.vfs?Vn.m.lan:null;if(!t.args.filter(p=>/^(https?:\/\/)?[\w.-]+(:\d+)?(\/|$|\?)/i.test(p)).find(p=>qi(e,Ir(p)?.host??"")))return pa.curl(t);let[n,r]=so(t,"o:OIsSLivX:d:H:fkA:u:w:b:c:m:Gg",{head:"I",silent:"s","show-error":"S",location:"L",include:"i",verbose:"v","output:":"o","remote-name":"O","request:":"X","data:":"d","data-raw:":"d","header:":"H",fail:"f",insecure:"k","user-agent:":"A","user:":"u","write-out:":"w","cookie:":"b","cookie-jar:":"c","max-time:":"m",get:"G"},{code:2});if(!r.length)throw new qa("curl: try 'curl --help' or 'curl --manual' for more information",2);let i=Ir(r[0]);if(!qi(e,i?.host??""))return pa.curl(t);let o=[],l=(p,g)=>{let _=o.findIndex(w=>w[0].toLowerCase()===p.toLowerCase());_>=0?o[_]=[p,g]:o.push([p,g])},a=[...Pr(t.args,"d","data"),...Pr(t.args,"d","data-raw").filter(p=>!Pr(t.args,"d","data").includes(p))],f=a.length?a.map(p=>p[0]==="@"?(t.vfs.tryGet(t.abs(p.slice(1)))?.data??"").replace(/\n/g,""):p).join("&"):null;if(f!==null&&n.G&&(i.path+=(i.path.includes("?")?"&":"?")+f,f=null),l("Host",i.host+(/^(80|443)$/.test(i.port)?"":":"+i.port)),(n.u??i.auth)&&l("Authorization","Basic "+btoa(n.u??i.auth)),l("User-Agent",n.A??"curl/8.5.0"),l("Accept","*/*"),n.b){let p=n.b.includes("=")?null:t.vfs.tryGet(t.abs(n.b)),g=n.b.includes("=")?n.b:(p?.data??"").split(`
`).filter(_=>_&&(_[0]!=="#"||_.startsWith("#HttpOnly_"))).map(_=>_.split("	").slice(5,7).join("=")).join("; ");g&&l("Cookie",g)}f!==null&&(l("Content-Type","application/x-www-form-urlencoded"),l("Content-Length",String(new TextEncoder().encode(f).length)));for(let p of Pr(t.args,"H","header")){let g=/^([^:]+):\s*(.*)$/.exec(p);g&&l(g[1].trim(),g[2])}let c=n.X??(n.I?"HEAD":f!==null?"POST":"GET"),u=n.m?+n.m*1e3:null,h,b="",x={};for(let p=0;;p++){if(!qi(e,i.host))return t.err(`curl: (6) Could not resolve host: ${i.host}
`),6;if(n.v&&t.err(`*   Trying ${e.resolve(i.host)}:${i.port}...
`),h=await Qf(t,e,i,{method:c,headers:o,body:f},u),h.e)return(!n.s||n.S)&&t.err(h.e===7?`curl: (7) Failed to connect to ${i.host} port ${i.port} after 3 ms: Couldn't connect to server
`:h.e===28?`curl: (28) Connection timed out after ${u??13e4} milliseconds
`:h.e===1?`curl: (1) Received HTTP/0.9 when not allowed
`:h.e===35?`curl: (35) error:0A00010B:SSL routines::wrong version number
`:`curl: (52) Empty reply from server
`),h.e;t.sh.note("http",r[0],h.status);let g=`HTTP/1.1 ${h.status} ${h.reason}
`+h.headers.map(([S,L])=>`${S}: ${L}
`).join("")+`
`;n.v&&t.err(`* Connected to ${i.host} (${e.resolve(i.host)}) port ${i.port}
> ${c} ${i.path} HTTP/1.1
${o.map(([S,L])=>`> ${S}: ${L}
`).join("")}> 
`+g.trimEnd().split(`
`).map(S=>`< ${S}
`).join("")+`< 
`),(n.i||n.I)&&(b+=g);let _=S=>h.headers.find(([L])=>L.toLowerCase()===S)?.[1],w=_("set-cookie");if(w){let[S,...L]=w.split(";")[0].split("=");x[S]=L.join("="),(n.b!==void 0||n.c!==void 0)&&l("Cookie",Object.entries(x).map(W=>W.join("=")).join("; "))}let E=_("location");if(!n.L||!E||h.status<300||h.status>399||p>20)break;i=Ir(new URL(E,`${i.proto}://${i.host}:${i.port}${i.path}`).href),l("Host",i.host),h.status<307&&c!=="HEAD"&&!n.X&&(c="GET",f=null)}if(n.c){let p=`# Netscape HTTP Cookie File

`+Object.entries(x).map(([g,_])=>`${i.host}	FALSE	/	FALSE	0	${g}	${_}
`).join("");n.c==="-"?b=p:t.vfs.write(t.abs(n.c),p,t.who)}if(n.f&&h.status>=400)return t.err(`curl: (22) The requested URL returned error: ${h.status}
`),22;let m=n.I?b:n.c==="-"?h.body+b:b+h.body,d=n.O?Ye(i.path.split("?")[0]):n.o;return n.O&&!d?(t.err(`curl: (23) Failed to extract a filename from the URL to use for storage!
`),23):(d&&d!=="-"?(t.vfs.write(t.abs(d),m,t.who),t.sh.note("wrote",t.abs(d))):t.out(m),n.w&&t.out(n.w.replace(/%\{(http_code|response_code)\}/g,h.status).replace(/\\n/g,`
`)),0)}async function tc(t){let e=t.sh.vfs===Vn.m?.vfs?Vn.m.lan:null,s=t.args.find(u=>qi(e,Ir(u)?.host??"")),n=/(?:^|\s)(?:-[a-zA-Z]*O|--output-document[= ])\s*-(?:\s|$)/.test(t.args.join(" "));if(!s||!n&&!t.args.some(u=>/^--(header|post-data|user-agent)/.test(u)))return pa.wget(t);let[r,i]=so(t,"O:qcP:",{quiet:"q","output-document:":"O","header:":"H","post-data:":"d","user-agent:":"A"}),o=Ir(i[0]),l=[["Host",o.host],["User-Agent",r.A??"Wget/1.21.4"]];r.d!==void 0&&l.push(["Content-Type","application/x-www-form-urlencoded"]);for(let u of Pr(t.args,"\0","header")){let h=/^([^:]+):\s*(.*)$/.exec(u);h&&l.push([h[1],h[2]])}let a=u=>{r.q||t.err(u)};a(`--${no("%F %T",t.sh.now())}--  ${i[0]}
`);let f=await Qf(t,e,o,{method:r.d!==void 0?"POST":"GET",headers:l,body:r.d??null});if(f.e)return a(`Connecting to ${o.host}|${e.resolve(o.host)}|:${o.port}... failed: ${f.e===28?"Connection timed out":"Connection refused"}.
`),4;if(t.sh.note("http",i[0],f.status),a(`Connecting to ${o.host}|${e.resolve(o.host)}|:${o.port}... connected.
HTTP request sent, awaiting response... ${f.status} ${f.reason}
`),f.status>=400)return a(`${no("%F %T",t.sh.now())} ERROR ${f.status}: ${f.reason}.
`),f.status===401?6:8;let c=r.O??(Ye(o.path.split("?")[0])||"index.html");return c==="-"?t.out(f.body):(t.vfs.write(t.abs(c),f.body,t.who),t.sh.note("wrote",t.abs(c)),a(`Saving to: '${c}'
`)),0}var Vn={m:null};var qu=new Set("abs all any ascii bin bool breakpoint bytearray bytes callable chr classmethod compile complex delattr dict dir divmod enumerate eval exec exit filter float format frozenset getattr globals hasattr hash help hex id input int isinstance issubclass iter len list locals map max memoryview min next object oct open ord pow print property quit range repr reversed round set setattr slice sorted staticmethod str sum super tuple type vars zip".split(" ")),Du=new Set(["None","True","False"]);function sc(t){let e=[],s=(a,f)=>{if(!f)return;let c=e.at(-1);c&&c[0]===a?c[1]+=f:e.push([a,f])},n=0,r="",i=t.length,o=(a,f)=>{let c=/f/i.test(a),u=/r/i.test(a);for(s("s",a+f),n+=a.length+f.length;n<i;){if(t.startsWith(f,n)){s("s",f),n+=f.length;return}let h=t[n];if(h===`
`&&f.length===1)return;if(h==="\\"&&!u){s("e",t.slice(n,n+2)),n+=2;continue}if(h==="\\"){s("s",t.slice(n,n+2)),n+=2;continue}if(c&&h==="{"){if(t[n+1]==="{"){s("e","{{"),n+=2;continue}s("e","{"),n++;let b=1;for(;n<i&&b>0;){let x=t[n];if(x===`
`&&f.length===1)break;if(x==="{")b++;else if(x==="}"){if(b--,!b){s("e","}"),n++;break}}else{if(t.startsWith(f,n))break;if(x==='"'||x==="'"){o("",x);continue}else if(x===":"&&b===1||x==="!"&&b===1&&t[n+1]!=="="){let m=n;for(;m<i&&t[m]!=="}"&&t[m]!==`
`&&t[m]!=="{"&&!t.startsWith(f,m);)m++;s("e",t.slice(n,m)),n=m;continue}}l()}continue}s("s",h),n++}},l=()=>{let a=/^(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?|\.\d+)/.exec(t.slice(n,n+60));if(a&&!/[\w]$/.test(r)){s("n",a[0]),n+=a[0].length,r=a[0];return}let f=/^[\p{L}_][\p{L}\p{N}_]*/u.exec(t.slice(n,n+120));if(f){let u=f[0],h=Du.has(u)?"n":go.has(u)||(u==="match"||u==="case")&&/(^|\n)[ \t]*$/.test(t.slice(Math.max(0,n-80),n))&&/^[ \t]+[^=.\s(]/.test(t.slice(n+u.length,n+u.length+9))?"k":r==="def"||r==="class"?"f":r==="."?t[n+u.length]==="("?"m":"":qu.has(u)?"b":u==="self"||u==="cls"?"v":t[n+u.length]==="("?"m":"";s(h,u),n+=u.length,r=u;return}let c=t[n];s("",c),/\s/.test(c)||(r=c),n++};for(;n<i;){let a=t[n];if(a==="#"){let c=t.indexOf(`
`,n);c<0&&(c=i),s("c",t.slice(n,c)),n=c;continue}if(a==="@"&&/(^|\n)[ \t]*$/.test(t.slice(Math.max(0,n-80),n))){let c=/^@[\w.]*/.exec(t.slice(n,n+80));s("d",c[0]),n+=c[0].length;continue}let f=/^([rRbBuUfF]{0,2})("""|'''|"|')/.exec(t.slice(n,n+5));if(f&&!/\w$/.test(f[1]?t[n-1]??"":"")){o(f[1],f[2]),r='x"';continue}l()}return e}var Ar=(t,e=22)=>A("span.i",{html:`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`}),os={files:'<path d="M9 4h7l4 4v9H9z"/><path d="M9 8H5v12h10v-3"/>',debug:'<path d="M8 5l10 6-10 6z"/><circle cx="7" cy="18" r="3"/><path d="M4 16.500l-1.500-1M10 16.500l1.500-1M7 15v-1"/>',test:'<path d="M9 4h6M10 4v6l-5 9h14l-5-9V4M7.500 15h9"/>',over:'<path d="M4 12a8 8 0 0 1 15-3M19 4v5h-5"/><circle cx="12" cy="17" r="1.800"/>',into:'<path d="M12 4v9M8 9.500l4 4 4-4"/><circle cx="12" cy="18.500" r="1.800"/>',out:'<path d="M12 14V5M8 8.500l4-4 4 4"/><circle cx="12" cy="18.500" r="1.800"/>',cont:'<path d="M6 5v14M10 5l9 7-9 7z"/>',stop:'<rect x="6" y="6" width="12" height="12"/>',restart:'<path d="M5 12a7 7 0 1 0 2-5M5 4v4h4"/>',newf:'<path d="M6 4h8l4 4v4M6 4v16h6M17 15v6M14 18h6"/>',py:'<path d="M8 4h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-4a2 2 0 0 0-2 2v2H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6M10 6.500h.01M16 9h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6M10 13v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2M14 17.500h.01"/>'},zu=/Mac|iPhone|iPad/.test(globalThis.navigator?.platform??"")?"⌘":"Ctrl+",Di=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function Uu(t,e){let s=[],n=c=>{for(let u of c)s.push({sev:"warn",l:u.l,c:0,ec:999,m:u.m,k:"SyntaxWarning"})},r;try{r=$t(t,e,{warn:n})}catch(c){if(!(c instanceof U))throw c;let u=c.exc.sy;return[{sev:"error",l:u.l,c:Math.max(0,u.c),ec:u.el===u.l&&u.ec>u.c?u.ec:u.c+1,m:c.exc.args[0],k:c.exc.cls.name}]}let i=new Set(["__name__","__file__","__doc__","__builtins__","__annotations__","__package__","__spec__","__debug__","__loader__","WindowsError",...Object.keys(dt),...Object.keys(k).filter(c=>k[c]instanceof H)]),o=!1,l=[],a=new Map,f=(c,u)=>{let h=u?new Set(u):null;for(let b=0;b<c.ops.length;b+=2){let x=c.ops[b],m=c.ops[b+1];if(x===N.SGLOBAL||x===N.SNAME&&c.name==="<module>"&&!h)i.add(c.names[m]);else if(x===N.SNAME&&h)h.add(c.names[m]);else if(x===N.IMPSTAR)o=!0;else if(x===N.LGLOBAL||x===N.LNAME){let d=c.names[m];h?.has(d)||l.push([d,c.pos[b/2]]),(d==="exec"||d==="globals")&&(o=!0)}}for(let b of c.consts)b instanceof ts&&f(b,b.kind==="class"?[]:null)};if(f(r,null),!o){let c=new Set;for(let[u,h]of l)!i.has(u)&&!c.has(u+h)&&(c.add(u+h),s.push({sev:"warn",l:h[0],c:h[1],ec:h[2]===h[0]?h[3]:h[1]+u.length,m:`"${u}" is not defined`,k:""}))}return s}var nc={title:"Code Editor",w:1080,h:660,min:[320,380],single:!0,desc:"python program editor debugger tests write code",create(t,e){let s=e.machine,n=e.state,r=s.py,i=()=>({name:s.user,...s.users[s.user]}),o=s.home??"/home/learner",l=v=>v.startsWith(o+"/")?"~"+v.slice(o.length):v,a=[],f=null,c="files",u="term",h=!1,b=null,x=new Set([o]),m=[],d=0,p=new Map,g=A("pre.pe-pre",{ariaHidden:"true"}),_=A("textarea.pe-ta",{spellcheck:!1,wrap:"off",ariaLabel:"Program",autocapitalize:"off",autocomplete:"off"}),w=A("div.pe-gut"),E=A("div.pe-marks",{ariaHidden:"true"});_.setAttribute("autocorrect","off"),_.dataset.focus="";let S=A("div.pe-sc",{},w,A("div.pe-st",{},E,g,_)),L=A("div.pe-empty",{},A("p",{},"Open a file on the left, or make a new one."),A("button.btn.sm.pri",{type:"button",onClick:()=>ba()},"New File"),A("dl",{},[["Save","S"],["Find","F"],["Run","F5"],["Debug","F5"],["Set a breakpoint","F9"]].map(([v,T],j)=>[A("dt",{},v),A("dd",{},A("kbd",{},j===2?"Ctrl+F5":j>2?T:zu+T))]))),W=()=>a.find(v=>v.path===f)??null,we=v=>v.text!==v.saved,je=()=>_.value.split(`
`),Xe=v=>!v.path||/\.py$/.test(v.path)||!/\.\w+$/.test(v.path)&&/^#!.*python/.test(v.text),Ee=20,Q=()=>{let v=W();if(!v)return;cs(g).append(...(Xe(v)||/\.json$/.test(v.path)?sc(_.value):[["",_.value]]).map(([j,O])=>j?A("span",{class:"y-"+j},O):O),`
`);let T=je();w.childElementCount!==T.length&&cs(w).append(...T.map((j,O)=>A("button",{type:"button",tabIndex:-1,"data-l":O+1,ariaLabel:`Breakpoint in line ${O+1}`},O+1))),M()},oe=()=>{let v=A("span",{style:{visibility:"hidden",position:"absolute",whiteSpace:"pre"}},"M".repeat(50));g.append(v);let T=v.getBoundingClientRect().width/50;return v.remove(),T||8},M=()=>{let v=W();if(!v)return;let T=p.get(v.path)??new Set,j=v.probs??[],O=new Map(j.map(me=>[me.l,me.sev])),ae=_.value.slice(0,_.selectionStart).split(`
`).length;for(let me of w.children){let re=+me.dataset.l;me.className=[T.has(re)&&"bp",O.has(re)&&"pr-"+O.get(re),re===ae&&"here",b?.at?.path===v.path&&b.at.line===re&&"now"].filter(Boolean).join(" ")}cs(E);let te=oe(),ke=je();E.append(A("div.pe-line",{style:{top:(ae-1)*Ee+"px"}})),b?.at?.path===v.path&&E.append(A("div.pe-now",{class:b.at.bad?"bad":"",style:{top:(b.at.line-1)*Ee+"px"}}));for(let me of j){let re=ke[me.l-1]??"",Le=me.k==="SyntaxWarning"?re.length-re.trimStart().length:Math.min(me.c,re.length),it=Math.max(Le+1,Math.min(me.ec,Math.max(re.length,Le+1)));E.append(A("i.pe-sq",{class:me.sev,style:{top:(me.l-1)*Ee+"px",left:Le*te+"px",width:(it-Le)*te+"px"}}))}if(Ne.on)for(let[me,re]of Ne.hits){let Le=_.value.slice(0,me).split(`
`);E.append(A("i.pe-hit",{class:Ne.hits[Ne.i]?.[0]===me?"on":"",style:{top:(Le.length-1)*Ee+"px",left:Le.at(-1).length*te+"px",width:(re-me)*te+"px"}}))}},de=()=>{let v=W();if(!(h||!v)){try{v.probs=/\.py$/.test(v.path)||/^#!.*python/.test(v.text)?Uu(v.text,v.path):[]}catch(T){console.warn(T),v.probs=[]}n?.set("pe.problems",v.probs.length),M(),Zn(),u==="probs"&&Yi(),Xn()}},Ie=0,$=()=>{let v=W();v&&(v.text=_.value,Q(),Zn(),Kn(),clearTimeout(Ie),Ie=setTimeout(de,350),Ne.on&&hn(!1))},I=(v,T=0)=>{_.focus(),document.execCommand?.("insertText",!1,v)||_.setRangeText(v,_.selectionStart,_.selectionEnd,"end"),T&&_.setSelectionRange(_.selectionStart-T,_.selectionStart-T),$()},C=(v=_.selectionStart)=>{let T=_.value.lastIndexOf(`
`,v-1)+1,j=_.value.indexOf(`
`,v);return j<0&&(j=_.value.length),[T,j]},q=()=>{let v=_.selectionStart,T=_.selectionEnd;return[C(v)[0],C(T>v&&_.value[T-1]===`
`?T-1:T)[1]]},z=(v,T,j,O,ae)=>{_.focus(),_.setSelectionRange(v,T),!document.execCommand?.("insertText",!1,j)&&j?_.setRangeText(j,v,T,"end"):!j&&v!==T&&document.execCommand?.("delete"),_.setSelectionRange(O,ae??O),$()},se={"(":")","[":"]","{":"}",'"':'"',"'":"'"},K=!1,Pe=v=>{let T=v.key,j=v.ctrlKey||v.metaKey,O=_.selectionStart,ae=_.selectionEnd,te=_.value,ke=()=>{v.preventDefault(),v.stopPropagation()};if(T==="F5"){ke(),v.shiftKey?Dr():j?Fr():b?b.go?.("c"):Yn();return}if(T==="F9"){ke(),Qi(te.slice(0,O).split(`
`).length);return}if(T==="F10"&&b){ke(),b.go?.("n");return}if(T==="F11"&&b){ke(),b.go?.(v.shiftKey?"r":"s");return}if(j&&!v.altKey){let me=T.toLowerCase();if(me==="s"){ke(),Lr();return}if(me==="f"){ke(),Or(!1);return}if(me==="h"){ke(),Or(!0);return}if(me==="g"){ke(),ct();return}if(T==="/"){ke(),Je();return}if(me==="k"&&v.shiftKey){ke();let[re,Le]=q();z(re,Math.min(te.length,Le+1),"",Math.min(re,te.length));return}if(T==="`"){ke(),Yt("term");return}if(me==="enter"){ke();let re=C()[1];_.setSelectionRange(re,re),I(`
`+/^\s*/.exec(te.slice(...C()))[0]);return}if(T==="]"||T==="["){ke(),Re(T==="[");return}return}if(document.activeElement===_){if(v.altKey&&(T==="ArrowUp"||T==="ArrowDown")){ke();let[me,re]=q(),Le=te.slice(me,re);if(v.shiftKey){z(re,re,`
`+Le,T==="ArrowDown"?O+Le.length+1:O,T==="ArrowDown"?ae+Le.length+1:ae);return}if(T==="ArrowUp"){if(!me)return;let it=C(me-1)[0],Kt=te.slice(it,me-1);z(it,re,Le+`
`+Kt,O-Kt.length-1,ae-Kt.length-1)}else{if(re>=te.length)return;let it=C(re+1)[1],Kt=te.slice(re+1,it);z(me,it,Kt+`
`+Le,O+Kt.length+1,ae+Kt.length+1)}return}if(T==="Escape"){Ne.on&&(ke(),Cr()),K=!0;return}if(T==="Tab"&&!K){ke(),v.shiftKey?Re(!0):O!==ae&&te.slice(O,ae).includes(`
`)?Re(!1):I(" ".repeat(4-(O-C()[0])%4));return}if(K=!1,!v.isComposing){if(T==="Enter"){ke();let[me]=C(O),re=te.slice(me,O),Le=/^\s*/.exec(re)[0],it=re.replace(/#.*$/,"").trimEnd();if(/:$/.test(it))Le+="    ";else if(/^\s*(return|break|continue|pass|raise)\b/.test(it)&&Le.length>=4&&!/[([{,\\]$/.test(it))Le=Le.slice(4);else if(/[([{]$/.test(it)){if(se[it.at(-1)]===te[ae]){I(`
${Le}    
${Le}`,Le.length+1);return}Le+="    "}I(`
`+Le);return}if(T==="Backspace"&&O===ae&&O>0){let[me]=C(O),re=te.slice(me,O);if(re&&!re.trim()&&re.length%4===0){ke(),z(O-4,O,"",O-4);return}se[te[O-1]]&&se[te[O-1]]===te[O]&&(ke(),z(O-1,O+1,"",O-1));return}if(T==="Home"&&!v.shiftKey){let[me]=C(O),re=me+/^\s*/.exec(te.slice(me))[0].replace(/\n.*/s,"").length;ke();let Le=O===re?me:re;_.setSelectionRange(Le,Le),M();return}if(T.length===1&&O!==ae&&se[T]){ke();let me=te.slice(O,ae);I(T+me+se[T]),_.setSelectionRange(O+1,ae+1);return}if(Object.values(se).includes(T)&&te[O]===T&&O===ae&&!(/["']/.test(T)&&te[O-1]==="\\")){ke(),_.setSelectionRange(O+1,O+1),M();return}se[T]&&/^$|[\s)\]},:;]/.test(te[O]??"")&&!(/["']/.test(T)&&(/\w/.test(te[O-1]??"")&&!/(^|\W)[rbfRBF]{1,2}$/.test(te.slice(Math.max(0,O-3),O))||te[O-1]===T))&&(ke(),I(T+se[T],1))}}};t.addEventListener("keydown",v=>{(!v.target.closest?.(".pe-term")||v.key==="F5"||b&&/^F1[01]$/.test(v.key))&&Pe(v)});let Re=v=>{let[T,j]=q(),O=_.selectionStart,ae=_.selectionEnd,te=_.value.slice(T,j).split(`
`),ke=0,me=0,re=te.map((Le,it)=>{let Kt=v?Le.replace(/^( {1,4}|\t)/,""):Le&&"    "+Le;return it||(ke=Kt.length-Le.length),me+=Kt.length-Le.length,Kt}).join(`
`);z(T,j,re,Math.max(T,O+ke),ae+me)},Je=()=>{let[v,T]=q(),j=_.selectionStart,O=_.selectionEnd,ae=_.value.slice(v,T).split(`
`),te=ae.filter(re=>re.trim()).every(re=>/^\s*#/.test(re)),ke=Math.min(...ae.filter(re=>re.trim()).map(re=>/^\s*/.exec(re)[0].length),99),me=ae.map(re=>re.trim()?te?re.replace(/^(\s*)# ?/,"$1"):re.slice(0,ke)+"# "+re.slice(ke):re).join(`
`);z(v,T,me,Math.max(v,j+(te?-2:2)),O+me.length-(T-v)),n?.set("pe.comment")};_.addEventListener("input",$);for(let v of["keyup","click","select"])_.addEventListener(v,()=>{M(),Zn()});w.addEventListener("click",v=>{let T=+v.target.dataset?.l;T&&Qi(T)});let ct=()=>e.desk.ask({title:"Go to line",body:`Current line: ${_.value.slice(0,_.selectionStart).split(`
`).length}. Type a number between 1 and ${je().length}.`,value:"",ok:"Go",icon:"pyedit",run:v=>Mt(+v||1)}),Mt=(v,T=0)=>{let j=je();v=Math.max(1,Math.min(j.length,v));let O=j.slice(0,v-1).reduce((ae,te)=>ae+te.length+1,0)+Math.min(T,j[v-1].length);_.focus(),_.setSelectionRange(O,O),S.scrollTop=Math.max(0,(v-1)*Ee-S.clientHeight/2),M(),Zn()},Ne={on:!1,hits:[],i:0,cs:!1,re:!1},as=A("input",{placeholder:"Find",ariaLabel:"Find",spellcheck:!1,autocapitalize:"off",onInput:()=>hn(!0),onKeydown:v=>{v.stopPropagation(),v.key==="Enter"&&(v.preventDefault(),Vi(v.shiftKey?-1:1)),v.key==="Escape"&&Cr()}}),pn=A("input",{placeholder:"Replace",ariaLabel:"Replace with",spellcheck:!1,autocapitalize:"off",onKeydown:v=>{v.stopPropagation(),v.key==="Enter"&&(v.preventDefault(),ga()),v.key==="Escape"&&Cr()}}),Ui=A("small",{role:"status"}),ha=(v,T,j)=>{let O=A("button.pe-tg",{type:"button",title:T,ariaPressed:"false",onClick:()=>{Ne[j]=!Ne[j],O.classList.toggle("on",Ne[j]),O.ariaPressed=String(Ne[j]),hn(!0)}},v);return O},_a=A("div",{hidden:!0},pn,A("button.btn.sm",{type:"button",onClick:()=>ga()},"Replace"),A("button.btn.sm",{type:"button",onClick:()=>oc()},"All")),Bi=A("div.pe-find",{hidden:!0,role:"search"},A("div",{},as,ha("Aa","Match Case","cs"),ha(".*","Use Regular Expression","re"),Ui,A("button.ib",{type:"button",title:"Previous (Shift+Enter)",onClick:()=>Vi(-1)},Ht("up",16)),A("button.ib",{type:"button",title:"Next (Enter)",style:{transform:"scaleY(-1)"},onClick:()=>Vi(1)},Ht("up",16)),A("button.ib",{type:"button",title:"Close (Escape)",onClick:()=>Cr()},Ht("close",16))),_a),Gi=()=>{try{return new RegExp(Ne.re?as.value:as.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g"+(Ne.cs?"":"i"))}catch{return null}},hn=v=>{Ne.hits=[];let T=as.value?Gi():null;if(T){for(let j of _.value.matchAll(T))if(!j[0]||(Ne.hits.push([j.index,j.index+j[0].length]),Ne.hits.length>999))break}v&&(Ne.i=Math.max(0,Ne.hits.findIndex(j=>j[0]>=_.selectionStart))),Ui.textContent=as.value?Ne.hits.length?`${Math.min(Ne.i,Ne.hits.length-1)+1} of ${Ne.hits.length}`:"No results":"",M(),v&&Ne.hits.length&&ma()},ma=()=>{let v=Ne.hits[Ne.i];v&&(S.scrollTop=Math.max(0,(_.value.slice(0,v[0]).split(`
`).length-1)*Ee-S.clientHeight/2))},Vi=v=>{Ne.hits.length&&(Ne.i=(Ne.i+v+Ne.hits.length)%Ne.hits.length,hn(!1),ma(),_.setSelectionRange(...Ne.hits[Ne.i]))},ga=()=>{let v=Ne.hits[Ne.i];v&&(z(v[0],v[1],Ne.re?_.value.slice(...v).replace(Gi(),pn.value):pn.value,v[0]),hn(!0),pn.focus())},oc=()=>{let v=Gi();if(!v||!Ne.hits.length)return;let T=Ne.hits.length;z(0,_.value.length,_.value.replace(v,Ne.re?pn.value:()=>pn.value),0),Ui.textContent=`${T} replaced`},Or=v=>{Ne.on=!0,Bi.hidden=!1,_a.hidden=!v;let T=_.value.slice(_.selectionStart,_.selectionEnd);T&&!T.includes(`
`)&&(as.value=T),as.focus(),as.select(),hn(!0)},Cr=()=>{Ne.on=!1,Bi.hidden=!0,Ne.hits=[],M(),_.focus()},Rs=v=>{let T=W();T&&(T.sel=[_.selectionStart,_.selectionEnd],T.top=S.scrollTop),f=v;let j=W();S.hidden=!j,L.hidden=!!j,j&&(_.value=j.text,Q(),_.setSelectionRange(...j.sel??[0,0]),S.scrollTop=j.top??0,j.probs||de());for(let O of Hi.children)O.hidden=!!j&&!Xe(j);e.setTitle(j?`${Ye(j.path??"Untitled")} - Code Editor`:"Code Editor"),Kn(),jt(),Zn(),M(),Xn()},ws=v=>{if(!a.some(T=>T.path===v)){let T,j=s.vfs.tryGet(v);try{if(T=s.vfs.read(v,i()),j?.bin)throw new Error("This is not a text file")}catch(O){return mn("bad"),e.desk.notify(`Cannot open ${Ye(v)}`,O.message+".",{icon:"pyedit",kind:"bad"}),!1}a.push({path:v,text:T,saved:T}),n?.note("read",v)}return n?.set("pe.file",v),Rs(v),!0},Wi=v=>{try{s.vfs.write(v.path,v.text,i())}catch(T){return mn("bad"),e.desk.notify(`Could not save ${Ye(v.path)}`,`${T.message}. You may write into your own folders.`,{icon:"pyedit",kind:"bad"}),!1}return v.saved=v.text,n?.note("wrote",v.path),n?.set("pe.saved",v.path),Kn(),jt(),de(),!0},Lr=v=>{let T=W();return T?(T.text=_.value,T.untitled?(e.desk.ask({title:"Save As",body:`The file goes into ${l(o)}. A Python program ends in .py`,value:T.name??"untitled.py",ok:"Save",icon:"pyedit",run:j=>{if(!j?.trim())return;let O=gt(j.trim().replace(/^~/,o),o);if(s.vfs.tryGet(O)?.t==="d"){e.desk.notify("That is a folder",j,{kind:"bad"});return}a=a.filter(ae=>ae===T||ae.path!==O),T.path=O,T.untitled=!1,f=O,Wi(T)&&(Rs(O),v?.())}}),!1):Wi(T)?(mn("tick"),v?.(),!0):!1):!1},ac=0,ba=()=>{let v=`\0Untitled-${++ac}`;a.push({path:v,name:"untitled.py",untitled:!0,text:"",saved:""}),Rs(v),_.focus()},Rr=v=>v.untitled?v.path.slice(1):Ye(v.path),Ki=v=>{let T=()=>{let j=a.indexOf(v);a.splice(j,1),f===v.path?Rs(a[Math.min(j,a.length-1)]?.path??null):Kn()};if(!we(v))return T();e.desk.ask({title:`Do you want to save the changes you made to ${Rr(v)}?`,body:"Your changes will be lost if you don't save them.",ok:"Don't Save",danger:!0,icon:"pyedit",run:T})},ya=A("div.pe-tabs",{role:"tablist"}),Hi=A("div.pe-acts",{},A("button.pe-run",{type:"button",title:"Run Python File (Ctrl+F5)",onClick:()=>Fr()},Ht("play",18),A("span",{},"Run")),A("button.pe-run",{type:"button",title:"Debug Python File (F5)",onClick:()=>Yn()},Ar(os.debug,18))),Kn=()=>{cs(ya).append(...a.map(v=>A("div.pe-tab",{class:v.path===f?"on":"",role:"tab",ariaSelected:String(v.path===f),title:v.untitled?"":l(v.path),onClick:()=>Rs(v.path),onAuxclick:T=>{T.button===1&&Ki(v)}},A("span",{},Rr(v)),A("button",{type:"button",ariaLabel:`Close ${Rr(v)}`,class:we(v)?"dirty":"",onClick:T=>{T.stopPropagation(),Ki(v)}},we(v)?A("i",{},"●"):null,Ht("close",14))))),Hi.hidden=!a.length},ls=A("div.pe-side"),xa=A("div.pe-rail",{role:"tablist"}),wa=[["files","Explorer",os.files],["debug","Run and Debug",os.debug],["test","Testing",os.test]],ka=()=>cs(xa).append(...wa.map(([v,T,j])=>{let O=v==="test"?Object.values(r.tests).filter(ae=>{let te=r.results[ae.id];return te&&!te.missing&&!te.ok}).length:0;return A("button",{type:"button",role:"tab",title:T,ariaLabel:T,"data-k":v,class:c===v?"on":"",onClick:()=>{c=c===v?null:v,c&&n?.set("pe.side",c),jt()}},Ar(j),O?A("b",{},O):"")})),Hn=(v,T,j)=>A("details.pe-sec",{open:!0},A("summary",{},A("span",{},v),j),A("div",{},T)),va=(v,T)=>{let j;try{j=s.vfs.list(v,i())}catch{return[]}return j=j.filter(([O])=>O[0]!=="."||O===".venv").sort((O,ae)=>(O[1].t==="d"?0:1)-(ae[1].t==="d"?0:1)),j.flatMap(([O,ae])=>{let te=v+"/"+O,ke=ae.t==="d",me=A("button.pe-row",{type:"button",class:te===f?"on":"",style:{paddingLeft:10+T*14+"px"},title:l(te),onClick:()=>{ke?(x.has(te)?x.delete(te):x.add(te),jt()):(ws(te),Xi()&&(c=null,jt()))},onContextmenu:re=>e.desk.menu(re,[ke?{label:"New File...",run:()=>Ea(te)}:{label:"Open",run:()=>ws(te)},null,{label:"Rename...",run:()=>lc(te)},{label:"Delete",danger:!0,run:()=>fc(te,ke)}])},ke?A("span.pe-ch",{class:x.has(te)?"on":""},Ht("fwd",14)):/\.py$/.test(O)?A("span.pe-py",{},Ar(os.py,16)):A("span.pe-ch"),A("span",{},O));return ke&&x.has(te)?[me,...va(te,T+1)]:[me]})},Ea=v=>e.desk.ask({title:"New File",body:`In ${l(v)==="~"?"your home folder":l(v)}`,value:"",ok:"Create",icon:"pyedit",run:T=>{if(!T?.trim())return;let j=gt(T.trim().replace(/^~/,o),v);if(s.vfs.tryGet(j)){ws(j);return}try{s.vfs.write(j,"",i())}catch(O){e.desk.notify("Could not make the file",O.message,{kind:"bad"});return}n?.note("wrote",j),ws(j),_.focus()}}),lc=v=>e.desk.ask({title:"Rename",value:Ye(v),ok:"Rename",icon:"pyedit",run:T=>{if(!T?.trim()||T===Ye(v))return;let j=us(v)+"/"+T.trim();try{s.vfs.move(v,j,i())}catch(O){e.desk.notify("Could not rename it",O.message,{kind:"bad"});return}for(let O of a)O.path===v&&(O.path=j);f===v&&(f=j),Rs(f)}}),fc=(v,T)=>e.desk.ask({title:`Are you sure you want to delete '${Ye(v)}'?`,body:"There is no way back in this simulation.",ok:"Delete",danger:!0,icon:"pyedit",run:()=>{try{s.vfs.remove(v,i(),{recursive:T})}catch(j){e.desk.notify("Could not delete it",j.message,{kind:"bad"});return}a=a.filter(j=>j.path!==v),f===v?Rs(a[0]?.path??null):jt()}}),Xi=()=>t.clientWidth<640,Na=(v,T=0)=>{let j;try{j=V(v)}catch{j="(cannot be shown)"}return j.length>160?j.slice(0,160)+"...":j},cc=v=>v instanceof D?v.items().slice(0,100).map(([T,j])=>[V(T),j]):v instanceof ce||v instanceof B?v.a.slice(0,100).map((T,j)=>[String(j),T]):v instanceof he&&v.d instanceof D?v.d.items().map(([T,j])=>[String(T),j]):[],Ji=(v,T,j=0)=>{let O=j<4?cc(T):[],ae=[A("b",{},v),": ",A("span",{class:typeof T=="string"?"y-s":typeof T=="number"?"y-n":""},Na(T))];if(!O.length)return A("div.pe-var",{style:{paddingLeft:20+j*12+"px"}},ae);let te=A("div");return A("details.pe-vd",{onToggle:ke=>{ke.target.open&&!te.childElementCount&&te.append(...O.map(([me,re])=>Ji(me,re,j+1)))}},A("summary.pe-var",{style:{paddingLeft:6+j*12+"px"}},ae),te)},Ta=(v,T)=>typeof v!="string"||/^__.*__$/.test(v)||T instanceof Ue||T instanceof Se||T instanceof H||T instanceof $e,jt=()=>{if(ka(),ls.hidden=!c,t.firstChild?.classList.toggle("sided",!!c),!!c){if(cs(ls),c==="files"&&ls.append(A("div.pe-sh",{},"Explorer"),Hn(Ye(o).toUpperCase(),A("div.pe-tree",{},va(o,0)),A("button.ib",{type:"button",title:"New File...",ariaLabel:"New File",onClick:v=>{v.preventDefault(),Ea(o)}},Ar(os.newf,17)))),c==="debug"){if(ls.append(A("div.pe-sh",{},"Run and Debug")),!b)ls.append(A("div.pe-pad",{},A("button.btn.sm.pri",{type:"button",onClick:()=>Yn()},"Run and Debug"),A("p.dim",{},"Click left of a line number to set a breakpoint (F9). The program stops there, and you see all variables.")));else{let T=b.at?.f;ls.append(Hn("Variables",T?[A("div.pe-sub",{},"Locals"),...(()=>{let j=gs(T).items().filter(([O,ae])=>!Ta(O,ae));return j.length?j.map(([O,ae])=>Ji(O,ae)):[A("p.dim.pe-pad",{},"Nothing yet")]})(),T.L&&T.G!==gs(T)&&T.code.name!=="<module>"?A("details.pe-sub",{},A("summary",{},"Globals"),T.G.items().filter(([j,O])=>!Ta(j,O)).map(([j,O])=>Ji(j,O))):""]:A("p.dim.pe-pad",{},"The program is running.")),Hn("Watch",[...m.map((j,O)=>A("div.pe-var.pe-w",{},A("b",{},j.x),": ",A("span",{},j.v??"not available"),A("button.ib",{type:"button",ariaLabel:"Remove",onClick:()=>{m.splice(O,1),jt()}},Ht("close",13)))),A("form.pe-add",{onSubmit:async j=>{j.preventDefault();let O=j.target.firstChild.value.trim();O&&(m.push({x:O}),n?.set("pe.watch",O),await Ia(),jt())}},A("input",{placeholder:"Expression to watch",ariaLabel:"Expression to watch",spellcheck:!1,autocapitalize:"off"}))]),Hn("Call Stack",T?b.pdb.stack(T).reverse().map((j,O)=>A("button.pe-row",{type:"button",class:O?"":"on",onClick:()=>{let ae=j.code.file;s.vfs.tryGet(ae)&&(ws(ae),Mt(O?j.line:b.at.line))}},A("span",{},j.code.name),A("small",{},`${Ye(j.code.file)}  ${O?j.line:b.at.line}`))):""))}let v=[...p].flatMap(([T,j])=>[...j].sort((O,ae)=>O-ae).map(O=>[T,O]));ls.append(Hn("Breakpoints",v.length?v.map(([T,j])=>A("button.pe-row",{type:"button",onClick:()=>{ws(T),Mt(j)}},A("i.pe-dot"),A("span",{},Ye(T)),A("small",{},j))):A("p.dim.pe-pad",{},"None")))}if(c==="test"){let v=Object.values(r.tests);ls.append(A("div.pe-sh",{},"Testing",v.length?A("button.ib",{type:"button",title:"Run Tests",ariaLabel:"Run all tests",onClick:()=>$a()},Ht("play",17)):"")),v.length||ls.append(A("p.dim.pe-pad",{},"This lab has no tests."));for(let T of v){let j=r.results[T.id],O=!j||j.missing?"none":j.ok?"ok":"bad";ls.append(A("details.pe-sec.pe-t",{open:O==="bad"},A("summary",{},Mr(O),A("span",{},Ye(T.path)),A("button.ib",{type:"button",title:"Run Test",ariaLabel:`Run the tests of ${Ye(T.path)}`,onClick:ae=>{ae.preventDefault(),$a(T.id)}},Ht("play",15))),A("div",{},T.title?A("p.dim.pe-pad",{},T.title):"",T.cases.map((ae,te)=>{let ke=j?.cases[te];return A("button.pe-row",{type:"button",style:{paddingLeft:"30px"},onClick:()=>{Jt=[T.id,te],Yt("results")}},Mr(ke?ke.ok?"ok":"bad":"none"),A("span",{},ae.name))}))))}}}},Mr=v=>A("span.pe-mk",{class:v},v==="ok"?Ht("check",14):v==="bad"?Ht("close",14):A("i")),Ms=A("div.pe-pan"),Sa=A("div.pe-ptabs",{role:"tablist"}),fs={probs:A("div.pe-pb"),term:A("div.pe-pb.pe-term.app-terminal"),results:A("div.pe-pb")},Jt=null,$s=null;Ms.append(Sa,fs.probs,fs.results,fs.term);let Xn=()=>{let v=W()?.probs?.length??0;cs(Sa).append(...[["probs","Problems",v],["term","Terminal"],["results","Test Results"]].map(([T,j,O])=>A("button",{type:"button",role:"tab","data-k":T,class:u===T?"on":"",ariaSelected:String(u===T),onClick:()=>Yt(T)},j,O?A("b",{},O):"")),A("button.ib.pe-px",{type:"button",title:Ms.classList.contains("min")?"Show Panel":"Hide Panel",ariaLabel:"Show or hide the panel",onClick:()=>{Ms.classList.toggle("min"),Xn()}},A("span",{style:{display:"inline-flex",transform:Ms.classList.contains("min")?"scaleY(-1)":""}},Ht("chev",17))))},Yt=v=>{u=v,Ms.classList.remove("min"),Xn(),Yi(),v==="term"&&Jn().ta.focus()},Yi=()=>{for(let[v,T]of Object.entries(fs))T.hidden=v!==u;if(u==="probs"){let v=W()?.probs??[];cs(fs.probs).append(...v.length?v.map(T=>A("button.pe-row",{type:"button",onClick:()=>Mt(T.l,T.c)},A("span.pe-sev",{class:T.sev},T.sev==="error"?"⊗":"⚠"),A("span",{},T.m),A("small",{},`${T.k?T.k+"  ":""}[Ln ${T.l}, Col ${T.c+1}]`))):[A("p.dim.pe-pad",{},"No problems have been detected in this file.")]),n?.set("pe.problems-seen")}u==="results"&&Zi(),u==="term"&&Jn()},Zi=()=>{cs(fs.results);let v=Jt&&r.results[Jt[0]],T=v?.cases[Jt[1]]??v?.cases.find(j=>!j.ok);if(!v){fs.results.append(A("p.dim.pe-pad",{},"Run a program that the lab asks for, or press the arrow under Testing. The results stand here."));return}if(v.missing){fs.results.append(A("p.dim.pe-pad",{},`${Ye(v.file)} does not exist yet.`));return}fs.results.append(A("div.pe-rh",{},Mr(v.ok?"ok":"bad"),A("b",{},`${Ye(v.file)}: ${v.cases.filter(j=>j.ok).length} of ${Di(v.cases.length,"case")} passed`)),A("div.pe-rc",{},v.cases.map((j,O)=>A("button.pe-row",{type:"button",class:j===T?"on":"",onClick:()=>{Jt[1]=O,Zi()}},Mr(j.ok?"ok":"bad"),A("span",{},j.name))))),T&&fs.results.append(A("div.pe-rd",{},A("dl",{},A("dt",{},"Run"),A("dd",{},A("code",{},T.shown)),T.stdin?[A("dt",{},"Input"),A("dd",{},A("pre",{},T.stdin))]:"",T.ok?[A("dt",{},"Result"),A("dd",{},"Passed")]:[A("dt",{},"Expected"),A("dd",{},A("pre.good",{},T.want)),A("dt",{},"Got"),A("dd",{},A("pre.bad",{},T.got)),T.say?[A("dt",{},"Why"),A("dd",{},T.say)]:""])))},$a=async v=>{let T=W();T&&we(T)&&!T.untitled&&Lr(),n?.set("pe.tested");for(let O of Object.values(r.tests))(!v||O.id===v)&&(v||s.vfs.tryGet(O.path))&&(await r.run(O.id),Jt=[O.id,Math.max(0,r.results[O.id].cases.findIndex(ae=>!ae.ok))]);if(h)return;Jt||(Jt=[v??Object.keys(r.tests)[0],0]);let j=r.results[Jt[0]];mn(j?.ok?"good":"tick"),Yt("results"),jt()},Jn=()=>{if($s)return $s;let v=s.sh,T=s.term,j=s.banner;return s.banner=!1,$s=new za(fs.term,e,Da),s.banner=j,v&&(s.sh=v,s.term=T),$s.ta.addEventListener("focus",()=>{s.term=$s,s.sh=$s.sh}),$s},uc=v=>/^[\w@%+=:,./-]+$/.test(v)?v:`'${v.replace(/'/g,"'\\''")}'`,ja=v=>{let T=W();if(!T){e.desk.notify("No file is open","Open a program first.",{icon:"pyedit"});return}let j=()=>{let O=Jn();if(O.busy){e.desk.notify("A program is still running","Stop it with Ctrl+C in the terminal below.",{icon:"pyedit"}),Yt("term");return}v(O,W().path)};T.untitled||we(T)||!s.vfs.tryGet(T.path)?T.untitled?Lr(j):Wi(T)&&j():j()},Pa=(v,T)=>`python3 ${uc(T.startsWith(v.sh.cwd+"/")?T.slice(v.sh.cwd.length+1):T)}`,Fr=()=>ja((v,T)=>{Yt("term"),n?.set("pe.ran",T),v.setLine(Pa(v,T)),v.enter()}),qr=A("div.pe-dbar",{hidden:!0,role:"toolbar",ariaLabel:"Debug"}),dc=[["c","Continue (F5)",os.cont],["n","Step Over (F10)",os.over],["s","Step Into (F11)",os.into],["r","Step Out (Shift+F11)",os.out],["restart","Restart",os.restart],["q","Stop (Shift+F5)",os.stop]];qr.append(...dc.map(([v,T,j])=>A("button",{type:"button",title:T,ariaLabel:T,"data-k":v,onClick:()=>v==="q"?Dr():b?.go?.(v)},Ar(j,19))));let Ia=async()=>{if(b?.at)for(let v of m){let T=await b.pdb.evalIn(b.at.f,v.x);v.v=T.err?T.err.replace(/^\*\*\* /,"").trim():Na(T.v)}},Yn=()=>{if(b){b.go?.("c");return}ja(async(v,T)=>{n?.set("pe.debugged",T);let j=b={at:null,go:null,again:!1};c="debug",qr.hidden=!1,Yt("term"),jt(),s.pydebug={attach:te=>{let ke=j.pdb=te.pdb,me=()=>{ke.B=[...p].flatMap(([re,Le])=>[...Le].map(it=>({n:1,file:re,line:it})))};j.sync=me,me(),ke.ui=async(re,Le)=>{if(me(),j.at={f:re,line:Le,path:re.code.file},s.vfs.tryGet(re.code.file)&&ws(re.code.file),n?.set("pe.stopped",Le),n?.set("pe.stops",++d),await Ia(),h)return{quit:!0};Aa(Le),jt(),M();let it=await new Promise(Kt=>{j.go=Kt});return j.go=null,j.at=null,j.f=re,ke.frame=re,ke.mode={n:"next",s:"step",r:"return"}[it]??null,n?.set("pe.dbg-"+({n:"over",s:"into",r:"out",c:"continue"}[it]??"end")),M(),it==="restart"&&(j.again=!0),it==="q"||it==="restart"?{quit:!0}:null},ke.arm()}},v.setLine(Pa(v,T)),await v.enter(),s.pydebug=null;let O=s.pylast;if(h)return;let ae=O?.lastErr;if(b=null,qr.hidden=!0,ae?.tb?.length&&!j.stopped){let te=ae.tb.filter(ke=>s.vfs.tryGet(ke.code.file)).at(-1);te&&(ws(te.code.file),b={at:{path:te.code.file,line:te.pos[0],bad:!0}},Aa(te.pos[0]),M(),b=null,e.desk.notify("The program ended with an error",St(ae).trim(),{icon:"pyedit",kind:"bad"}))}else M();jt(),j.again&&Yn()})},Aa=v=>{let T=(v-1)*Ee;(T<S.scrollTop||T>S.scrollTop+S.clientHeight-Ee*2)&&(S.scrollTop=Math.max(0,T-S.clientHeight/2))},Dr=()=>{b&&(b.stopped=!0,b.go?b.go("q"):$s?.sh.job?.interrupt())},Qi=v=>{let T=W();if(!T||T.untitled)return;let j=p.get(T.path)??new Set;j.has(v)?j.delete(v):j.add(v),p.set(T.path,j),mn("tick"),n?.set("pe.breakpoint",v),b?.sync?.(),b?.pdb&&j.size&&(b.pdb.p.vm.dbg??=null),M(),c==="debug"&&jt()},Oa=A("div.pe-foot"),Zn=()=>{let v=W(),T=_.value.slice(0,_.selectionStart).split(`
`),j=v?.probs?.filter(ae=>ae.sev==="error").length??0,O=(v?.probs?.length??0)-j;cs(Oa).append(A("button",{type:"button",title:`${Di(j,"Error")}, ${Di(O,"Warning")}`,onClick:()=>Yt("probs")},`⊗ ${j}  ⚠ ${O}`),...v?[A("button",{type:"button",title:"Go to Line",onClick:ct},`Ln ${T.length}, Col ${T.at(-1).length+1}`),A("span.hide-s",{},"Spaces: 4"),A("span.hide-s",{},"UTF-8"),A("span.hide-s",{},"LF"),A("span",{},/\.py$/.test(v.path)||v.untitled?"Python 3.12.3":"Plain Text")]:[])},Ca={File:()=>[{label:"New File",run:ba},{label:"Save",run:()=>Lr()},{label:"Close Editor",run:()=>W()&&Ki(W())}],Edit:()=>[{label:"Undo",run:()=>{_.focus(),document.execCommand("undo")}},{label:"Redo",run:()=>{_.focus(),document.execCommand("redo")}},null,{label:"Find",run:()=>Or(!1)},{label:"Replace",run:()=>Or(!0)},null,{label:"Toggle Line Comment",run:Je}],View:()=>[...wa.map(([v,T])=>({label:T,run:()=>{c=v,n?.set("pe.side",v),jt()}})),null,{label:"Problems",run:()=>Yt("probs")},{label:"Terminal",run:()=>Yt("term")}],Go:()=>[{label:"Go to Line/Column...",run:ct}],Run:()=>[{label:"Start Debugging",run:Yn},{label:"Run Without Debugging",run:Fr},{label:"Stop Debugging",run:Dr},null,{label:"Toggle Breakpoint",run:()=>Qi(_.value.slice(0,_.selectionStart).split(`
`).length)}],Terminal:()=>[{label:"Show Terminal",run:()=>Yt("term")},{label:"Run Active File",run:Fr}]},pc=A("div.pe-menu",{role:"menubar"},Object.keys(Ca).map(v=>A("button",{type:"button",role:"menuitem",onClick:T=>e.desk.menu(T,Ca[v]())},v))),Qn=A("div.pe-grip",{onPointerdown:v=>{v.preventDefault(),Qn.setPointerCapture(v.pointerId);let T=v.clientY,j=Ms.offsetHeight,O=ae=>{Ms.style.height=Math.max(60,Math.min(t.clientHeight-170,j+T-ae.clientY))+"px"};Qn.addEventListener("pointermove",O),Qn.addEventListener("pointerup",()=>Qn.removeEventListener("pointermove",O),{once:!0})}});t.append(A("div.pe",{},pc,A("div.pe-body",{},xa,ls,A("div.pe-main",{},A("div.pe-top",{},ya,Hi),qr,Bi,A("div.pe-ed",{},S,L),Qn,Ms)),Oa));let La=v=>{h||(ka(),(c==="test"||c==="files"&&!v)&&jt(),v&&u==="results"&&Jt?.[0]===v&&Zi(),v&&!Jt&&(Jt=[v,0]))};r.listeners.add(La);let eo=s.vfs.on((v,T)=>{if(h)return;let j=a.find(O=>O.path===T);if(j&&v==="write"){let O=s.vfs.tryGet(T);if(O&&!O.bin&&O.data!==j.saved){let ae=we(j);j.saved=O.data,ae||(j.text=O.data,f===T&&(_.value=j.text,Q(),de())),Kn()}}c==="files"&&(clearTimeout(eo.t),eo.t=setTimeout(()=>!h&&c==="files"&&jt(),60))}),Ra=e.args?.path??r.open;if(Xi()&&(c=null),Rs(null),Yi(),Xn(),Ra){let v=gt(Ra.replace(/^~/,o),o);s.vfs.tryGet(v)&&ws(v)}return{open:v=>{v?.path&&ws(v.path)},type:v=>{Yt("term"),Jn().type(v)},get term(){return Jn()},canClose:()=>{let v=a.filter(we);return v.length?(e.desk.ask({title:`${Di(v.length,"file")} not saved: ${v.map(Rr).join(", ")}`,body:"Close the editor and lose the changes?",ok:"Don't Save",danger:!0,icon:"pyedit",run:()=>{for(let T of v)T.saved=T.text;e.close()}}),!1):!0},close:()=>{h=!0,Dr(),eo(),r.listeners.delete(La),$s?.close(),clearTimeout(Ie)},mounted:()=>{Q(),Xi()&&c&&(c=null,jt()),f&&_.focus({preventScroll:!0})}}}},rc=`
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
`;var Bu=String.raw`
#Shell and scripting
python3|run a Python program, or start the prompt|python3 [option]... [-c command | -m module | file | -] [arg]...|-c~run the text that follows as a program;-m~run a module as a program, for example json.tool or unittest;-i~stay in the prompt after the program;-V~show the version;-q~start the prompt without the first lines;-B~do not write __pycache__;-W~control warnings|python3 hello.py~Run a program;python3~Start the prompt. Leave it with exit() or Ctrl+D;python3 -c 'print(2 ** 10)'~Run one line;python3 -m unittest -v~Run the tests in this folder;python3 -m json.tool data.json~Show a JSON file neatly
pip3|install Python packages|pip3 command [option]... [package]...|install~get packages from the package index;list~show what is installed;freeze~the same, for a requirements file;show~details of one package;uninstall~remove a package;-r~install everything that a requirements file names|python3 -m venv .venv~First make an environment;source .venv/bin/activate~Use it;pip3 install requests~Install a package into it;pip3 list~What is there?
check|run the tests of this lab on your programs|check [file]...||check~Test every program that exists;check hello.py~Test one program
`;var f_={pyedit:nc},c_=rc,Gu=async t=>{let e=Wt.m,s=e?.py;if(!s||!Object.keys(s.tests).length)return t.err(`check: this lab has no tests for programs
`),1;let n=t.args.filter(o=>o[0]!=="-").map(o=>t.abs(o)),r=0,i=0;for(let[o,l]of Object.entries(s.tests)){if(n.length?!n.includes(l.path):!e.vfs.tryGet(l.path))continue;let a=await s.run(o);r++&&t.out(`
`),t.out(Zf(a,t.tty?void 0:{ok:"",bad:"",dim:"",off:""})),a.ok||(i=1)}return r?i:(t.err(n.length?`check: there are no tests for ${t.args[0]}
`:`check: none of the programs exists yet. They are: ${Object.values(s.tests).map(o=>o.path.split("/").pop()).join(", ")}
`),1)},Vu={python3:Sr,"python3.12":Sr,pip3:ua,pip:ua,check:Gu,curl:ec,wget:tc};Vu["python3.12"]=Sr;function u_(t,e){Wt.m=t,Vn.m=t;let s=t.pyconf=e.python??{},n=t.home??"/home/learner";t.lan=new Gn(t,s.net);let r=t.vfs,i=r.tryGet("/usr/bin/python3");i&&i.t==="f"&&(r.put("/usr/bin/python3.12",{data:i.data,bin:!0,mode:493}),r.root.c.get("usr").c.get("bin").c.delete("python3"),r.put("/usr/bin/python3",{type:"l",target:"python3.12"}));for(let u of["pip3","check"])r.tryGet("/usr/bin/"+u)||r.put("/usr/bin/"+u,{data:i?.data??"ELF",bin:!0,mode:493});let o=t.py={tests:{},results:{},ran:new Set,out:[],err:[],open:s.open,listeners:new Set,state:null};for(let[u,h]of Object.entries(s.tests??{}))o.tests[u]={...h,id:u,path:gt(h.file.replace(/^~/,n),n)};o.run=async u=>{let h=o.tests[u],b=await Yf(t,u,h);o.results[u]=b;let x=b.cases.find(m=>!m.ok);o.state?.set(`test.${u}`,b.missing?"missing":b.ok?"pass":"fail"),o.state?.set(`test.${u}.case`,x?.name??""),o.state?.poke();for(let m of o.listeners)m(u);return b},t.lan.onlog=()=>o.state?.poke();let l=null,a=new Set,f=()=>{clearTimeout(l),l=setTimeout(async()=>{if(!o.state?.stopped)for(let u of[...a])a.delete(u),await o.run(u)},60)};t.pyend=(u,h,b,x)=>{o.ran.add(u),o.last={path:u,code:h,err:x?.lastErr?St(x.lastErr).trim():""},x?.lastErr&&(o.err.push(o.last.err),o.err.length>60&&o.err.shift());for(let m of Object.values(o.tests))(m.path===u||x?.vm.modules.items().some(([,d])=>d?.d?.get?.("__file__")===m.path))&&a.add(m.id);o.state?.poke();for(let m of o.listeners)m(null);a.size&&f()};let c=t.started;t.started=u=>{c?.(u),o.state=u.state}}var zi=t=>{let e=t.indexOf(",");return e<0?[t.trim()]:[t.slice(0,e).trim(),t.slice(e+1).trim()]},Wn=t=>{let e=t.lastIndexOf("/");return new RegExp(t.slice(1,e),t.slice(e+1))},dn=t=>t.py??Wt.m?.py,ic=t=>gt(t.replace(/^~/,"/home/learner"),"/home/learner"),d_={passes:(t,e)=>dn(t)?.results[e]?.ok===!0,failed:(t,e)=>{let[s,n]=zi(e),r=dn(t)?.results[s];return!!r&&!r.missing&&!r.ok&&(!n||r.cases.some(i=>!i.ok&&i.name===n))},tested:(t,e)=>!!dn(t)?.results[e]&&!dn(t).results[e].missing,pyran:(t,e)=>!!dn(t)?.ran.has(ic(e)),replLike:(t,e)=>(Wt.m?.pyrepl?.L??[]).some(s=>s.ok&&Wn(e).test(s.src)),replOutLike:(t,e)=>(Wt.m?.pyrepl?.L??[]).some(s=>s.ok&&Wn(e).test(s.out)),replErrLike:(t,e)=>(Wt.m?.pyrepl?.L??[]).some(s=>!s.ok&&Wn(e).test(s.err)),pyerrLike:(t,e)=>!!dn(t)?.err.some(s=>Wn(e).test(s)),pyLike:(t,e)=>{let[s,n]=zi(e),r=t.vfs.tryGet(ic(s));return!!r&&Wn(n).test(r.data)},pyoutLike:(t,e)=>Wn(e).test((dn(t)?.out??[]).join("")),knocked:(t,e)=>{let[s,n]=zi(e);return!!Wt.m?.lan?.log.some(r=>!r.http&&r.name===s&&(!n||r.port===+n))},fetched:(t,e)=>{let[s,n]=zi(e);return!!Wt.m?.lan?.log.some(r=>r.http&&r.name===s&&(!n||r.path===n))}};export{f_ as apps,d_ as atoms,Vu as commands,c_ as css,Bu as man,u_ as setup};
