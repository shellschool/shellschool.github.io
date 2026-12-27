import{a as it,b as q,c as at}from"./chunk.IUGZ6PXI.js";import{D as Et,E as zt,c as V,m as L,p as ot,q as rt}from"./chunk.4WOWTV7Y.js";import{$ as Vt,E as N,H as Wt,I as O,J as et,Ja as D,Ka as I,L as A,La as Ht,Na as kt,Oa as _t,Ra as qt,T as nt,V as vt,Va as P,Wa as jt,X as j,Y as E,Z as T,_ as Bt,aa as Ut,ba as xt,oa as st,sa as H,ua as Ft}from"./chunk.HPILG2JW.js";import{c as $t}from"./chunk.CMTR2JIU.js";import{c as G,f as Gt,l as wt}from"./chunk.BSJCNOG3.js";import{h as B,i as tt,j as C}from"./chunk.SKSJMR27.js";var S=(e,t)=>`<!doctype html>
<html>
<head><title>${e}</title></head>
<body>
<h1>${e}</h1>
${t}
</body>
</html>
`,ne={200:"OK",201:"Created",204:"No Content",301:"Moved Permanently",302:"Found",304:"Not Modified",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",418:"I'm a Teapot",429:"Too Many Requests",500:"Internal Server Error",502:"Bad Gateway",503:"Service Unavailable"},se={files01:{ip:"10.20.4.17",ports:{22:{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`},80:{http:{"GET /":{body:S("Good morning, Harbourline","<p>Next sailing: 14:20, berth 4.</p>")}}},445:{}}},web01:{ip:"10.20.4.20",ports:{22:{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`},80:{http:{"GET /":{body:S("Harbourline Logistics",`<p>We move your cargo.</p>
<ul>
<li><a href="/schedule">Schedule</a></li>
<li><a href="/contact">Contact</a></li>
<li><a href="http://api.harbourline.lab/v2/status">Status</a></li>
</ul>
<!-- TODO: remove /old-admin before the launch -->`)},"GET /schedule":{body:S("Schedule",`<table>
<tr><td>Northwind</td><td>14:20</td><td>berth 4</td></tr>
<tr><td>Petrel</td><td>16:05</td><td>berth 2</td></tr>
</table>`)},"GET /contact":{body:S("Contact",'<p>Mail: <a href="mailto:ops@harbourline.lab">ops@harbourline.lab</a></p>')},"GET /robots.txt":{type:"text/plain",body:`User-agent: *
Disallow: /old-admin
Disallow: /reports
`},"GET /old-admin":{status:403,body:S("403 Forbidden","<p>You may not see this page.</p>")},"GET /home":{status:301,headers:{Location:"/"},body:""},"GET /slow":{delay:6e3,body:S("Slow page","<p>At last.</p>")}}},443:{tls:!0,http:{"GET /":{body:S("Harbourline Logistics","<p>We move your cargo.</p>")}}},8080:{http:{"GET /":{headers:{Server:"ShipSync/2.8.1"},type:"text/plain",body:`ShipSync agent
`}}}},drop:[8443]},api:{ip:"10.20.4.25",ports:{80:{http:{"GET /v2/status":{json:{status:"ok",depots:{north:"up",south:"up",east:"degraded"},queue:3}},"GET /v2/hosts":{json:[{name:"files01",ip:"10.20.4.17",owner:"ops",patched:"2026-11-02"},{name:"web01",ip:"10.20.4.20",owner:"martin",patched:"2026-08-14"},{name:"api",ip:"10.20.4.25",owner:"paige",patched:"2026-10-30"},{name:"backup01",ip:"10.20.4.60",owner:"ops",patched:"2026-06-09"}]},"GET /v2/whoami":{auth:"Bearer lab-token-5531",json:{user:"learner",role:"read-only"}},"POST /v2/tickets":{status:201,echoJson:!0}}}}},backup01:{ip:"10.20.4.60",ports:{22:{banner:`SSH-2.0-OpenSSH_8.9p1 Ubuntu-3ubuntu0.6\r
`},873:{banner:`@RSYNCD: 31.0
`},21:{banner:`220 backup01 FTP server ready\r
`,ftp:!0}}},printer:{ip:"10.20.4.71",ports:{80:{http:{"GET /":{headers:{Server:"PrintWeb/1.3"},body:S("Office printer","<p>Toner: 12%</p>")}}},9100:{}}},laptop7:{ip:"10.20.4.88",down:!0}},oe=(e={},t={})=>{let n={...e};for(let[o,s]of Object.entries(t))n[o]=e[o]?.http&&s?.http&&typeof s.http!="function"?{...e[o],...s,http:{...e[o].http,...s.http}}:s;return n},lt=class{constructor(t,n={}){this.m=t,this.log=[],this.hosts={};for(let[s,i]of Object.entries(se))this.hosts[s]=structuredClone(i);for(let[s,i]of Object.entries(n))this.hosts[s]=this.hosts[s]&&!i.replace?{...this.hosts[s],...i,ports:oe(this.hosts[s].ports,i.ports)}:i;this.local={ip:"127.0.0.1",ports:{22:this.hosts.files01.ports[22],631:{}}},this.eph=40112;let o=t?.net;if(o){o.http??={};for(let[s,i]of Object.entries(this.hosts)){for(let r of[s,s+".harbourline.lab"])o.dns[r]=i.ip,!i.down&&!o.up.includes(i.ip)&&o.up.push(i.ip);for(let[r,f]of Object.entries(i.ports??{}))for(let[p,d]of Object.entries(f.http??{}))if(p.startsWith("GET "))for(let m of[s+".harbourline.lab",s,i.ip])o.http[`${f.tls?"https":"http"}://${m}${r==="80"||r==="443"?"":":"+r}${p.slice(4)}`]??={status:d.auth?401:d.status??200,headers:d.headers,type:d.json?"application/json":d.type??"text/html",body:d.auth?`{"error": "a token is needed"}
`:this.text(d)}}}}text(t){return t.json!==void 0?JSON.stringify(t.json)+`
`:t.body??""}resolve(t){if(/^\d+(\.\d+){3}$/.test(t))return t.split(".").every(s=>+s<256)?t:null;let n=t.toLowerCase().replace(/\.$/,"");if(n==="localhost"||n==="")return"127.0.0.1";if(n==="files01"&&this.m)return this.hosts.files01.ip;let o=this.hosts[n.replace(/\.harbourline\.lab$/,"")];return o?o.ip:this.m?.net?.dns?.[n]??null}host(t){return/^127\./.test(t)?this.local:Object.values(this.hosts).find(n=>n.ip===t)??null}name(t){return Object.keys(this.hosts).find(n=>this.hosts[n].ip===t)??null}knock(t,n){let o=this.host(t),s=!o||o.down?/^10\.20\.4\./.test(t)?"noroute":"drop":o.drop?.includes(n)?"drop":o.ports?.[n]?"open":"closed";return this.log.push({ip:t,port:n,r:s,name:this.name(t)}),this.log.length>2e4&&this.log.splice(0,5e3),this.onlog?.(),s}service(t,n){return this.host(t)?.ports?.[n]}answer(t,n,o){let s=this.service(t,n),i=o.path.split("#")[0],[r,f]=i.split("?");this.log.push({http:!0,ip:t,port:n,name:this.name(t),method:o.method,path:i,body:o.body??""}),this.onlog?.();let p=(c,g={})=>{let b=c.status??200,l=c.body??(c.json!==void 0?this.text(c):""),a={Server:"nginx/1.24.0 (Ubuntu)",Date:"Wed, 18 Nov 2026 09:14:06 GMT","Content-Type":c.json!==void 0?"application/json":(c.type??"text/html")+(/^text/.test(c.type??"text")?"; charset=utf-8":""),"Content-Length":String(new TextEncoder().encode(l).length),Connection:"keep-alive",...c.headers,...g};return{status:b,reason:ne[b]??"",headers:Object.entries(a),body:o.method==="HEAD"?"":l,delay:c.delay??0}};if(!s?.http)return null;if(typeof s.http=="function")return p(s.http(o,this));let d=o.method==="HEAD"?"GET":o.method,m=s.http[`${d} ${i}`]??s.http[`${d} ${r}`];if(!m){let c=Object.keys(s.http).filter(g=>g.split(" ")[1]===r).map(g=>g.split(" ")[0]);return c.length?p({status:405,body:S("405 Method Not Allowed","<hr>nginx/1.24.0 (Ubuntu)")},{Allow:c.join(", ")}):p({status:404,body:S("404 Not Found","<hr>nginx/1.24.0 (Ubuntu)")})}let u=c=>o.headers?.find(([g])=>g.toLowerCase()===c)?.[1];if(m.auth&&u("authorization")!==m.auth)return p({status:401,json:{error:"a token is needed"}},{"WWW-Authenticate":"Bearer"});if(m.cookie&&!(u("cookie")??"").split("; ").includes(m.cookie))return p(m.no??{status:403,body:S("403 Forbidden","<p>Please log in first.</p>")});if(m.form){let c=Object.fromEntries(new URLSearchParams(o.body??"")),g=Object.entries(m.form).every(([b,l])=>c[b]===l);return p(g?m.ok:m.bad)}if(m.echoJson){let c;try{c=JSON.parse(o.body)}catch{return p({status:400,json:{error:"the body is not valid JSON"}})}return p({status:m.status,json:{id:1042,...c}})}return p(m)}};var ct={print:["(*args, sep=' ', end='\\n', file=None, flush=False)",`Prints the values to a stream, or to sys.stdout by default.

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
bytes(string, encoding[, errors]) -> bytes`,"Construct an immutable array of bytes."],object:["()","The base class of the class hierarchy."],type:["(object) -> the object's type",""]};ct.range=[`(stop) -> range object
range(start, stop[, step]) -> range object`,`Return an object that produces a sequence of integers from start (inclusive)
to stop (exclusive) by step.  range(i, j) produces i, i+1, i+2, ..., j-1.`];var Yt={for:`The "for" statement goes through the items of a list, a string, a file or any other iterable:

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
`};var ut=(e,t=4)=>e.split(`
`).map(n=>n?" ".repeat(t)+n:"").join(`
`),Tt=e=>e.split(`
`).map(t=>` |  ${t}`.trimEnd()).join(`
`),W=(e,t)=>{try{let n=e.getattr(t,"__doc__",null);return typeof n=="string"?zt(n):""}catch{return""}},re=e=>{let t=e instanceof T?e.f:e,n=t.owner?`${t.owner.name}.${t.name}`:t.name;return ct[n]},St=(e,t,n,o)=>{let s=t instanceof T?t.f:t;if(s instanceof j){let r=W(e,s);return`${n}${Et(s,o==="bound")}
${r?ut(r)+`
`:""}`}let i=re(t);return i?`${n}${i[0]}
${i[1]?ut(i[1])+`
`:""}`:`${n}(...)
    A built-in function of Python. See https://docs.python.org/3.12/
`};function Rt(e,t){if(t==null)return`
Welcome to Python 3.12's help utility! In this simulation, give help() the thing that you want to know about:

  help(print)        a function
  help(str.split)    a method
  help("for")        a keyword
  help(json)         a module that you have imported

`;if(typeof t=="string"){if(Yt[t])return Yt[t];let u=e.builtins.get(t)??e.modules.get(t);if(u===void 0){let[c,g]=t.split("."),b=e.builtins.get(c),l=b instanceof A&&g?b.d.get(g):void 0;return l?Rt(e,l):`No Python documentation found for ${I(t)}.
Use help() to get the interactive help utility.
Use help(str) for help on the str class.
`}t=u}if(t instanceof xt){let u=t.d.get("__file__"),c=t.d.items().filter(([a])=>typeof a=="string"&&a[0]!=="_"),g=c.filter(([,a])=>a instanceof j||a instanceof E),b=c.filter(([,a])=>a instanceof A&&a.mod!=="builtins"),l=c.filter(([,a])=>["string","number","boolean"].includes(typeof a));return`Help on ${t.std,"module"} ${t.name}:

NAME
    ${t.name}${W(e,t)?" - "+W(e,t).split(`
`)[0]:""}
${b.length?`
CLASSES
${b.map(([a])=>`    ${a}
`).join("")}`:""}${g.length?`
FUNCTIONS
${g.sort((a,h)=>a[0]<h[0]?-1:1).map(([a,h])=>ut(St(e,h,a)).trimEnd()+`

`).join("")}`:""}${l.length?`DATA
${l.map(([a,h])=>`    ${a} = ${I(h)}
`).join("")}`:""}
FILE
    ${u??"(built-in)"}

`}if(t instanceof j||t instanceof E||t instanceof T){let u=t instanceof T?t.f:t,c=u.owner?null:u instanceof j?u.g.get("__name__"):u.mod??"builtins";return`Help on ${u instanceof j?t instanceof T?`method ${u.name} in module ${c}`:`function ${u.name} in module ${c}`:u.owner?t instanceof T?`built-in function ${u.name}`:"method_descriptor":`built-in function ${u.name} in module ${c}`}:

${St(e,t,(u.owner&&!(t instanceof T),u.name),t instanceof T?"bound":"")}${t instanceof T&&u instanceof j,""}
`}let n=!(t instanceof A),o=n?st(t):t,s=ct[o.name],i=n&&!(t instanceof vt)?`Help on ${o.name} object:

`:`Help on class ${o.name} in module ${o.mod}:

`,r=o.d.items().filter(([u,c])=>typeof u=="string"&&(c instanceof j||c instanceof E||c instanceof Ut||c instanceof Vt)&&(!u.startsWith("_")||u==="__init__"&&c instanceof j)),f=o.d.items().filter(([,u])=>u instanceof Bt),p=s?`${o.name}${s[0]}
${s[1]?`
`+s[1]+`
`:""}`:W(e,o)?W(e,o)+`
`:"",d=o.d.get("__init__");i+=`class ${o.name}(${o.bases.map(u=>(u.mod==="builtins"?"builtins.":"")+u.name).join(", ")})
`;let m=[!s&&d instanceof j?` |  ${o.name}${Et(d,!0)}
 |`:null,p?Tt(p.trimEnd())+`
 |`:null,r.length?` |  Methods defined here:
 |
${r.sort((u,c)=>u[0]<c[0]?-1:1).map(([u,c])=>Tt(St(e,c.f&&!(c instanceof E)?c.f:c,u)).trimEnd()+`
 |`).join(`
`)}`:null,f.length?` |  Readonly properties defined here:
 |
${f.map(([u,c])=>` |  ${u}
${c.g&&W(e,c.g)?Tt(ut(W(e,c.g)))+`
`:""} |`).join(`
`)}`:null].filter(Boolean).join(`
`);return i+m.replace(/ \|$/,"")+`
`}var ae=new A("BdbQuit",[N.Exception],{native:!0,mod:"bdb",alloc:N.Exception.alloc}),dt={a:"args: print the arguments of this function",b:"break [line or function][, condition]: stop there. Without anything: list the breakpoints",c:"continue: run until the next breakpoint",cl:"clear [number]: remove a breakpoint",d:"down: one frame down",l:"list [first[, last]]: show the source around this line",ll:"longlist: show the whole function",n:"next: run this line, and stop at the next one in this function",p:"p expression: print its value",pp:"pp expression: print its value, neatly",q:"quit: stop the program",r:"return: run until this function returns",s:"step: run this line, and go into a function that it calls",u:"up: one frame up",unt:"until: run until a line with a higher number",w:"where: show how we got here","!":"! statement: run one line of Python"},Pt={args:"a",break:"b",continue:"c",cont:"c",clear:"cl",down:"d",list:"l",longlist:"ll",next:"n",quit:"q",exit:"q",return:"r",step:"s",up:"u",until:"unt",where:"w",bt:"w",help:"h",run:"c",restart:"c"},ht=class{constructor(t,n){this.p=t,this.ask=n,this.mode=null,this.frame=null,this.B=[],this.nb=0,this.hist=[],this.last="",this.ui=null,this.quit=!1,this.module=!1}arm(){let t=(n,o,s)=>this.line(n,o,s);t.ret=(n,o,s)=>this.ret(n,o,s),this.p.vm.dbg=t}start(){this.module=!0,this.mode="step",this.arm()}*breakpoint(t,n){return t.host.show(!0),this.mode="next",this.frame=n,this.arm(),null}under(t,n){for(let o=t;o;o=o.back)if(o===n)return!0;return!1}hits(t,n){for(let o of this.B)if(o.line===n&&o.file===t.code.file&&o.on!==!1)return o;return null}line(t,n,o){if(t.code.hide||t.code.file[0]==="<"&&t.code.file!=="<stdin>")return!1;t.line=n;let s=this.hits(t,n),i=s!==null,r=this.mode;if(i||(r==="step"?i=!0:r==="next"?i=t===this.frame||!this.under(t,this.frame):r==="until"?i=t===this.frame&&n>this.from||!this.under(t,this.frame):r==="return"&&(i=!this.under(t,this.frame))),!i)return!1;let f=r==="step"&&!t.met&&t.code.name!=="<module>"&&!s;return t.met=!0,s?.cond?(o.wait=new V({promise:this.evalIn(t,s.cond).then(p=>p.err||p.v?this.stop(t,n,{b:s}):null)}),!0):(o.wait=new V({promise:this.stop(t,n,{call:f,b:s})}),!0)}ret(t,n,o){if(t.code.hide||t.code.comp||t.code.file[0]==="<"&&t.code.file!=="<stdin>"||this.ui)return!1;let s=this.mode;return s==="step"&&t.met||(s==="next"||s==="return"||s==="until")&&t===this.frame?(o.wait=new V({promise:this.stop(t,t.line,{ret:n,isRet:!0})}),!0):!1}async stop(t,n,o){this.p.show(!0),o.b?.temp&&(this.B=this.B.filter(i=>i!==o.b));let s=await(this.ui?this.ui(t,n,o,this):this.session(t,n,o));if(this.p.sys,s?.quit)throw this.quit=!0,this.p.vm.dbg=null,this.module?new O(et("SystemExit",0)):new O(et(ae));return null}src(t){return t.code.src??[]}where(t,n,o){return`> ${t.code.file}(${n})${t.code.name}${t.code.name==="<module>"?"":"()"}${o?.isRet?"->"+I(o.ret):""}
-> ${(this.src(t)[n-1]??"").trim()}
`.replace("<module>->","<module>()->").replace(/<module>\n/,`<module>()
`)}stack(t){let n=[];for(let o=t;o;o=o.back)o.code&&!o.code.hide&&n.unshift(o);return n}async evalIn(t,n,o="eval"){let s=this.p.vm,i;try{i=L(n,"<stdin>",o==="eval"?{mode:"eval"}:{repl:!0})}catch(m){if(!(m instanceof O))throw m;return{err:`*** ${P(m.exc).trim().split(`
`).at(-1)}
`}}let r=ot(t),f=s.dbg;s.dbg=null;let p=null,d=s.thread(new E("<pdb>",function*(){return p=yield*rt(s,i,t.G,r),null},{max:0}),[],null,{});try{await s.drive(d)}finally{s.threads=s.threads.filter(m=>m!==d),s.dbg=f}return this.p.show(!0),d.err?{err:`*** ${P(d.err.exc).trim().split(`
`).at(-1)}
`}:(t.L&&r!==t.G&&!t.N&&(t.code.vars.forEach((m,u)=>{let c=r.get(m);c!==void 0&&t.L[u]!==c&&(t.L[u]=c)}),t.code.cells.forEach((m,u)=>{let c=r.get(m);c!==void 0&&t.C?.[u]&&(t.C[u].v=c)})),{v:p})}async session(t,n,o){let s=this.p,i=u=>{s.out(u),s.show(!0)},r=t,f=u=>u===t?n:u.line;i((o.call?`--Call--
`:o.isRet?`--Return--
`:"")+(o.call?this.where(r,r.code.first):this.where(r,n,o)));let p=o.call,d=null,m=u=>{this.mode=u,this.frame=t,u==="next"&&o.isRet&&(this.mode="next",this.frame=t.back??t,t.back?.code||(this.mode="step"))};for(;;){let u;try{u=await this.ask("(Pdb) ",{hist:this.hist,eof:!0})}catch(h){if(!(h instanceof G))throw h;i(`
`),s.job&&(s.job.aborted=!1);continue}if(u===null)return{quit:!0};u.trim()?(this.hist.at(-1)!==u&&this.hist.push(u),this.last=u):u=this.last,s.note?.("pdbcmd",u.trim());let c=/^\s*(!|[a-zA-Z]+)?\s*(.*)$/s.exec(u),g=c[1]??"",b=c[2].trim(),l=Pt[g]??g;if(!((l in dt||l==="h"||l==="pp"||l==="tbreak")&&!(/^(=|\.|\(|\[|[-+*/]=)/.test(b)&&!/^\(/.test(b)||b.startsWith("(")&&l!=="p"&&l!=="pp")&&g!=="!")){let h=g==="!"?b:u.trim();if(!h)continue;let $=await this.evalIn(r,h,"exec");$.err&&i($.err);continue}switch(l){case"n":case"s":if(p){p=!1,i(this.where(t,n));continue}return m(l==="n"?"next":"step"),null;case"c":return this.mode=null,this.B.length?s.vm.dbg??=null:s.vm.dbg=null,this.B.length&&this.arm(),null;case"r":return m("return"),null;case"unt":return this.from=b?+b-1:n,m("until"),null;case"q":return{quit:!0};case"h":b&&dt[Pt[b]??b]?i(dt[Pt[b]??b]+`
`):i(`
Documented commands (type help <topic>):
========================================
${Object.keys(dt).join("  ")}  h

`);continue;case"p":case"pp":{if(!b){i(`*** SyntaxError: invalid syntax
`);continue}let h=await this.evalIn(r,b);i(h.err??I(h.v)+`
`);continue}case"a":{let h=r.code.vars.slice(0,r.code.argc+r.code.kwonly),$=ot(r);i(h.map(w=>`${w} = ${$.get(w)===void 0?"*** undefined ***":I($.get(w))}
`).join(""));continue}case"w":i(this.stack(t).map(h=>`${h===r?"> ":"  "}${h.code.file}(${f(h)})${h.code.name}()
-> ${(this.src(h)[f(h)-1]??"").trim()}
`).join(""));continue;case"u":case"d":{let h=this.stack(t),$=h.indexOf(r)+(l==="u"?-1:1);if(!h[$]){i(l==="u"?`*** Oldest frame
`:`*** Newest frame
`);continue}r=h[$],d=null,i(this.where(r,f(r)));continue}case"l":case"ll":{let h=this.src(r),$=f(r),w,x;if(l==="ll"){w=r.code.first,x=w;let y=v=>/^\s*/.exec(v??"")[0].length;if(r.code.name==="<module>")w=1,x=h.length;else{let v=y(h[w-1]);for(;x<h.length&&(!h[x].trim()||y(h[x])>v);)x++;for(;x>w&&!h[x-1].trim();)x--}}else if(b===".")w=Math.max(1,$-5),x=w+10;else if(b){let[y,v]=b.split(",").map(_=>parseInt(_,10));if(!y){i(`*** Error in argument: ${D(b)}
`);continue}w=v===void 0?Math.max(1,y-5):y,x=v===void 0?w+10:v<y?y+v:v}else w=d===null?Math.max(1,$-5):d,x=w+10;if(w>h.length||w===h.length&&!h[w-1]){i(`[EOF]
`);continue}let k="";for(let y=w;y<=Math.min(x,h.length)&&!(y===h.length&&!h[y-1]);y++)k+=String(y).padStart(3)+" "+(this.hits(r,y)?"B":" ")+(y===$?"->":"")+"	"+h[y-1].trimEnd()+`
`;l==="l"&&(d=x+1,x>=h.length&&(k+=`[EOF]
`)),i(k);continue}case"b":case"tbreak":{if(!b){i(this.B.length?`Num Type         Disp Enb   Where
`+this.B.map(w=>`${String(w.n).padEnd(4)}breakpoint   ${w.temp?"del ":"keep"} yes   at ${w.file}:${w.line}
${w.cond?`	stop only if ${w.cond}
`:""}`).join(""):"");continue}let[h,...$]=b.split(",");i(this.add(r,h.trim(),$.join(",").trim(),l==="tbreak"));continue}case"cl":{if(!b){for(let h of this.B)i(`Deleted breakpoint ${h.n} at ${h.file}:${h.line}
`);this.B=[];continue}for(let h of b.split(/\s+/)){let $=this.B.find(w=>String(w.n)===h);if(!$){i(/^\d+$/.test(h)?`*** Breakpoint ${h} already deleted
`.replace("already deleted",+h>this.nb?"number out of range":"already deleted"):`*** Non-numeric breakpoint number ${h}
`);continue}this.B=this.B.filter(w=>w!==$),i(`Deleted breakpoint ${$.n} at ${$.file}:${$.line}
`)}continue}}}}add(t,n,o,s){let i,r=t?.code.file??this.p.script,f=t?this.src(t):[],p=/^(?:(.+):)?(\d+)$/.exec(n);if(p)i=+p[2],p[1]&&(r=B(p[1].endsWith(".py")?p[1]:p[1]+".py",this.p.cwd));else{let m=t?.G.get(n);if(!m?.code)return`*** The specified object ${D(n)} is not a function or was not found along sys.path.
`;for(i=m.code.first,r=m.code.file;i<m.code.src.length&&!m.code.pos.some(u=>u[0]===i+1);)i++;i++}if(r===t?.code.file&&i>f.length)return`*** End of file
`;if(r===t?.code.file&&!/^\s*[^\s#]/.test(f[i-1]??""))return`*** Blank or comment
`;let d={n:++this.nb,file:r,line:i,cond:o||null,temp:s};return this.B.push(d),`Breakpoint ${d.n} at ${r}:${i}
`}};var le=`Python ${it} (main, Nov  6 2026, 18:32:19) [GCC 13.3.0] on linux
Type "help", "copyright", "credits" or "license" for more information.
`;function It(e,t,n){return async(o,{shell:s,stdin:i=null,cwd:r=null,env:f=null,live:p=!1})=>{let d="",m="",u=p?{in:null,out:n.out,err:n.err,tty:n.tty,job:t,sub:!0}:{in:i,out:g=>{if(d+=g,d.length>2e7)throw new G},err:g=>{m+=g},tty:!1,job:t,sub:!0},c={cwd:e.cwd,vars:e.vars,exp:e.exported};if(r!==null&&e.vfs.tryGet(r,{who:e.who})?.t!=="d")return{missing:"cwd"};if(e.vars={...e.vars},r!==null&&(e.cwd=r),f!==null){for(let g of e.exported)delete e.vars[g];Object.assign(e.vars,f),e.exported=new Set(Object.keys(f)),e.vars.PATH||(e.vars.PATH="/usr/bin:/bin")}try{let g;if(s)try{g=await e.exec(Gt(o),u)}catch(b){if(b instanceof G)throw b;g=e.trap(b,u)}else{let b=e.find(o[0]),l=b&&(b.kind==="path"?e.vfs.tryGet(b.path,{who:e.who}):e.vfs.tryGet("/usr/bin/"+o[0]));if(!l)return{missing:"ENOENT"};if(l.t==="d"||!e.vfs.can(l,"x",e.who))return{missing:"EACCES"};g=await e.invoke(o,u)}return{code:g??0,out:d,err:m}}finally{e.cwd=c.cwd,e.vars=c.vars,e.exported=c.exp}}}function Y(e,t,n,o={}){let s=t.sh,i={};for(let l of s.exported)i[l]=s.vars[l]??"";let r=t.io.job,f=t.term,p=!!t.tty,d=t.io.in===null||t.io.in===void 0,m=d&&f?.ask?(l,a)=>f.ask(l,{eof:!0,...a}):null,u=new at({vfs:s.vfs,users:s.users,who:{...s.who,uid:s.who.uid,gid:s.who.gid},cwd:s.cwd,env:i,argv:n,stdin:d?m?null:"":t.io.in,tty:p,write:l=>t.out(l),writeErr:l=>t.err(l),wait:l=>t.wait(l),job:r,ask:m,host:s.host,procs:s.procs,lan:e?.lan,wall:()=>s.now(),note:(l,...a)=>s.note(l,...a),cols:f?.cols??80,...o}),c=(t.name??"").includes("/")?s.abs(t.name):s.find?.(t.name??"python3")?.path,g=/^(.*)\/bin\/python[\d.]*$/.exec(c??"")?.[1];if(g&&s.vfs.tryGet(g+"/pyvenv.cfg")&&u.useVenv(g),e?.py){let l=u.write;u.write=a=>{e.py.out.push(a),e.py.out.length>400&&e.py.out.splice(0,200),l(a)}}u.spawn=It(s,r,{out:t.out,err:t.err,tty:p}),u.help=Rt,u.page=function*(l){if(u.show(!0),p&&f?.pager&&l.split(`
`).length>20){let{Wait:a}=yield*ue();yield new a({promise:f.pager(l,{title:"Help"})})}else u.out(l);return null};let b=new ht(u,m);return u.pdb=b,m&&(u.breakpoint=b.breakpoint.bind(b)),u}var ue=function*(){return{Wait:V}},ce=(e,t,n)=>(n===130&&e.io.job&&t.int&&(e.io.job.aborted=!0),n);async function U(e,t,n){try{return ce(e,t,await n())}catch(o){if(t.show?.(!0),o instanceof q)return e.err(`
(the simulation stopped the program: ${o.message})
`),124;throw o}}var Jt=e=>["If","While","For","Def","Class","With","Try","Match"].includes(e.body.at(-1)?.k),de=e=>{try{return Jt(_t(e+`
`))}catch{return!1}};async function Nt(e,t,n,{banner:o=!0,G:s=null}={}){let r=(s??n.main()).d;n.vm.path.a.length||n.setPath("");let f=n.sys.d;f.set("ps1",">>> "),f.set("ps2","... ");let p=t.err;o&&p(le);let d=e.pyhist??=[],m=t.sh.note,u=e.pyrepl??={L:[]};e.pyproc=n,m("pyrepl");let c="";n.vm.builtins.set("help",n.vm.builtins.get("help"));let g=b=>{let l=b.ta.value.slice(0,b.ta.selectionStart);if(!l.trim()){b.insert("    ");return}let a=fe(n,r,l);if(!a.length)return;let h=/[\w.]*$/.exec(l)[0],$=a[0];for(let w of a)for(;!w.startsWith($);)$=$.slice(0,-1);if($.length>h.length){b.insert($.slice(h.length));return}a.length>1&&(b.commit(""),b.write(he(a.map(w=>w.split(".").at(-1)),b.cols)),b.showPrompt())};for(;;){let b,l=Ht(f.get(c?"ps2":"ps1")??"");try{b=await t.term.ask(l,{hist:d,eof:!0,tab:g})}catch(y){if(!(y instanceof G))throw y;t.out(`KeyboardInterrupt
`),c="",t.io.job&&(t.io.job.aborted=!1);continue}if(b===null)return e.pyproc=null,m("pyrepl-left"),n.show(!0),n.finish(null);if(b.trim()&&d.at(-1)!==b&&d.push(b),d.length>300&&d.shift(),!c&&!b.trim())continue;let a=c?c+`
`+b:b,h;if(c&&/^[^\s#)\]}]/.test(b)&&!/^(elif|else|except|finally)\b/.test(b)&&de(c)){let y=(/^(\w+|\W)/.exec(b)??[""])[0].length,v=`  File "<stdin>", line ${a.split(`
`).length}
    ${b}
    ${"^".repeat(y)}
SyntaxError: invalid syntax
`;t.err(v),u.L.push({src:a,ok:!1,out:"",err:"SyntaxError: invalid syntax"}),m("line",a,1),c="";continue}try{let y=_t(a+`
`);if(Jt(y)&&b.trim()&&(a.includes(`
`)||!0)){c=a;continue}h=L(a+`
`,"<stdin>",{repl:!0,warn:n.warn})}catch(y){let v=y instanceof kt?{more:y.more,kind:y.kind}:y instanceof O?{more:y.exc.sy?.more,kind:y.exc.cls.name}:null;if(!v)throw y;if(v.more&&!(v.kind==="IndentationError"&&c&&!b.trim())){c=a;continue}c="";let _=y;if(y instanceof kt)try{L(a+`
`,"<stdin>",{repl:!0})}catch(yt){_=yt}t.err(jt(n.vm,_.exc)),u.L.push({src:a,ok:!1,out:"",err:P(_.exc)}),m("line",a,1);continue}c="";let $="",w=n.write,x=n.writeErr;n.write=y=>{$+=y,w(y)};let k;try{k=await n.exec(h,r),n.show(!0)}catch(y){throw y instanceof q,y}finally{n.write=w,n.writeErr=x}if(k){if(H(k.exc.cls,N.SystemExit))return u.L.push({src:a,ok:!0,out:$}),m("line",a,0),m("pyrepl-left"),e.pyproc=null,n.finish(k);r.set("__builtins__",n.vm.biMod),f.set("last_value",k.exc),t.err(jt(n.vm,k.exc))}u.L.push({src:a,ok:!k,out:$,err:k?P(k.exc):""}),u.L.length>400&&u.L.shift(),m("line",a,k?1:0),t.io.job&&(t.io.job.aborted=!1)}}var he=(e,t)=>{let n=Math.max(...e.map(i=>i.length))+2,o=Math.max(1,Math.floor(t/n)),s="";return e.forEach((i,r)=>{s+=i.padEnd(n),((r+1)%o===0||r===e.length-1)&&(s=s.trimEnd()+`
`)}),s};function fe(e,t,n){let o=/([\w.]*)\.(\w*)$/.exec(n);if(o&&o[1]){let r,[f,...p]=o[1].split(".");if(r=t.get(f)??e.vm.builtins.get(f),r===void 0)return[];try{for(let d of p)r=e.vm.getattr(r,d)}catch{return[]}return qt(r).filter(d=>d.startsWith(o[2])&&(o[2].startsWith("_")||d[0]!=="_")).map(d=>{let m;try{m=Ft(r instanceof A?r:st(r),d)??r?.d?.get?.(d)}catch{m=null}return`${o[1]}.${d}${m instanceof j||m instanceof E?"(":""}`})}let s=/\w*$/.exec(n)[0];if(!s)return[];let i="and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield True False None".split(" ");return[...new Set([...i.filter(r=>r.startsWith(s)).map(r=>r+" "),...[...t.keys(),...e.vm.builtins.keys()].filter(r=>typeof r=="string"&&r.startsWith(s)&&!r.startsWith("__")).map(r=>{let f=t.get(r)??e.vm.builtins.get(r);return r+(f instanceof j||f instanceof E||f instanceof A?"(":"")})])].sort()}var Ot={__hello__:async(e,t,n)=>n.runText(`print("Hello world!")
`,"<frozen __hello__>"),"json.tool":async(e,t,n,o)=>n.runText(`import sys, json
a = [x for x in ${ft(o)} if not x.startswith("--")]; sort = "--sort-keys" in ${ft(o)}; compact = "--compact" in ${ft(o)}
try:
    f = open(a[0], encoding="utf-8") if a and a[0] != "-" else sys.stdin
    obj = json.load(f)
except ValueError as e: raise SystemExit(e)
out = open(a[1], "w") if len(a) > 1 else sys.stdout
out.write((json.dumps(obj, sort_keys=sort, separators=(",", ":")) if compact else json.dumps(obj, indent=4, sort_keys=sort)) + "\\n")
`,"<frozen json.tool>"),unittest:async(e,t,n,o)=>(n.setPath(""),n.sys.d.get("argv").a=["python3 -m unittest",...o],n.runText(`import unittest
unittest.main(module=None)
`,"<frozen unittest>")),py_compile:async(e,t,n,o)=>{for(let s of o){let i;try{i=n.vfs.read(n.abs(s),n.who)}catch{return t.err(`[Errno 2] No such file or directory: ${D(s)}
`),1}try{L(i,s,{warn:n.warn})}catch(r){if(!(r instanceof O))throw r;return t.err(P(r.exc)+`
`),1}n.cache(n.abs(s))}return 0},timeit:async(e,t,n,o)=>{let s=[],i="pass",r=0;for(let f=0;f<o.length;f++)o[f]==="-s"?i=o[++f]:o[f]==="-n"?r=+o[++f]:s.push(o[f]);return n.runText(`import timeit
st, su, n = ${D(s.join(`
`)||"pass")}, ${D(i)}, ${r||0}
if not n:
    n = 1
    while timeit.timeit(st, su, number=n) < 0.05 and n < 10**6: n *= 5 if str(n)[0] == "1" else 2
t = min(timeit.repeat(st, su, repeat=5, number=n)) / n
u, k = next((u, k) for u, k in (("sec", 1), ("msec", 1e-3), ("usec", 1e-6), ("nsec", 1e-9)) if t >= k or k == 1e-9)
print(f"{n} loop{'s' if n != 1 else ''}, best of 5: {t / k:.3g} {u} per loop")
`,"<timeit>")},pdb:async(e,t,n,o)=>{if(!o.length)return t.out(`usage: pdb.py [-c command] ... [-m module | pyfile] [arg] ...
`),2;for(n.sys.d.get("argv").a=[...o],t.sh.note("pdb",n.abs(o[0]));;){let s=Y(e,t,[...o]);s.pdb.hist=n.pdb.hist,s.pdb.B=n.pdb.B,s.pdb.nb=n.pdb.nb,s.pdb.start();let i=await s.runFile(s.abs(o[0]),o[0]);if(n.pdb=s.pdb,s.pdb.quit||i===2||!t.term?.ask||!t.tty)return 0;if(s.int)return 130;i&&s.lastErr?t.out(`Uncaught exception. The program will be restarted
`):t.out(`The program finished and will be restarted
`)}},"http.server":async(e,t,n,o)=>pe(e,t,n,o),venv:async(e,t,n,o)=>me(e,t,n,o),pip:async(e,t,n,o)=>Lt(e,t,o),this:async(e,t,n)=>n.runText(`import this
`,"<string>"),base64:async(e,t,n,o)=>n.runText(`import sys, base64
a = ${ft(o)}
d = "-d" in a or "-u" in a; f = [x for x in a if x[0] != "-"]
b = open(f[0], "rb").read() if f else sys.stdin.buffer.read()
sys.stdout.buffer.write(base64.decodebytes(b) if d else base64.encodebytes(b))
`,"<string>")},ft=e=>`[${e.map(D).join(", ")}]`;async function pe(e,t,n,o){let s=+(o.find(a=>/^\d+$/.test(a))??8e3),i=e?.net??t.sh.net,r=t.sh.cwd,f=o.findIndex(a=>a==="-d"||a==="--directory");f>=0&&(r=n.abs(o[f+1]??"."));let p=o[o.findIndex(a=>a==="-b"||a==="--bind")+1],d=o.includes("--bind")||o.includes("-b");if(s<1024&&t.who.name!=="root")return t.err(`PermissionError: [Errno 13] Permission denied
`),1;if(i.listen.some(a=>a.port===s))return t.err(`OSError: [Errno 98] Address already in use
`),1;let m={proto:"tcp",addr:d?p:"0.0.0.0",port:s,name:"python3",pid:n.pid};i.listen.push(m);let u=[],c=()=>new Date(t.sh.now()).toUTCString().replace(/^\w+, (\d+) (\w+) (\d+) ([\d:]+) GMT$/,"$1/$2/$3 $4"),g=t.sh.vfs,b=(a,h,$)=>{for(let w of["localhost","127.0.0.1",...d&&/^127/.test(p??"")?[]:[i.ip,t.sh.host]]){let x=`http://${w}:${s}${a}`;u.push(x),i.http[x]={type:$,get body(){return t.err(`${w===i.ip||w===t.sh.host?i.ip:"127.0.0.1"} - - [${c()}] "GET ${a} HTTP/1.1" 200 -
`),typeof h=="function"?h():h}}}},l=(a,h,$)=>{let w;try{w=g.list(a,t.who)}catch{return}let x=w.find(([k])=>k==="index.html");b(h,x?()=>x[1].data:()=>`<!DOCTYPE HTML>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Directory listing for ${h}</title>
</head>
<body>
<h1>Directory listing for ${h}</h1>
<hr>
<ul>
${g.list(a,t.who).map(([k,y])=>`<li><a href="${k}${y.t==="d"?"/":""}">${k}${y.t==="d"?"/":""}</a></li>`).join(`
`)}
</ul>
<hr>
</body>
</html>
`,"text/html");for(let[k,y]of w)y.t==="f"?b(h+k,()=>y.data,/\.html?$/.test(k)?"text/html":"text/plain"):y.t==="d"&&$<3&&l(a+"/"+k,h+k+"/",$+1)};l(r,"/",0),t.sh.note("httpserver",String(s)),t.out(`Serving HTTP on ${m.addr} port ${s} (http://${m.addr}:${s}/) ...
`);try{for(;;)await t.wait(500)}catch(a){if(!(a instanceof G))throw a;return t.out(`
Keyboard interrupt received, exiting.
`),t.io.job&&(t.io.job.aborted=!1),0}finally{i.listen.splice(i.listen.indexOf(m),1);for(let a of u)delete i.http[a]}}function me(e,t,n,o){let s=o.filter(d=>d[0]!=="-")[0];if(!s)return t.err(`usage: venv [-h] [--system-site-packages] [--symlinks | --copies] [--clear] [--upgrade] [--without-pip] [--prompt PROMPT] [--upgrade-deps] ENV_DIR [ENV_DIR ...]
venv: error: the following arguments are required: ENV_DIR
`),2;let i=n.abs(s),r=n.vfs,f=n.who,p=(d,m,u)=>{r.write(`${i}/${d}`,m,f,{mode:u})};for(let d of["","/bin","/include","/lib","/lib/python3.12","/lib/python3.12/site-packages","/lib/python3.12/site-packages/pip"])r.tryGet(i+d)||r.mkdir(i+d,f,{parents:!0});p("pyvenv.cfg",`home = /usr/bin
include-system-site-packages = false
version = ${it}
executable = /usr/bin/python3.12
command = /usr/bin/python3 -m venv ${i}
`);for(let d of["python","python3","python3.12"])r.tryGet(`${i}/bin/${d}`)||r.link("/usr/bin/python3",`${i}/bin/${d}`,f);for(let d of["pip","pip3","pip3.12"])p("bin/"+d,`#!${i}/bin/python3
# -*- coding: utf-8 -*-
import sys
from pip._internal.cli.main import main
if __name__ == "__main__":
    sys.exit(main())
`,493);return p("bin/activate",`# This file must be used with "source bin/activate" *from bash*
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

VIRTUAL_ENV_PROMPT="(${C(i)}) "
export VIRTUAL_ENV_PROMPT
`),p("lib/python3.12/site-packages/pip/__init__.py",`__version__ = "24.0"
`),t.sh.note("venv",i),0}var At={requests:{v:"2.32.3",size:64,need:["certifi","charset-normalizer","idna","urllib3"],sum:"Python HTTP for Humans."},certifi:{v:"2024.8.30",size:167},"charset-normalizer":{v:"3.4.0",size:143},idna:{v:"3.10",size:70},urllib3:{v:"2.2.3",size:126},colorama:{v:"0.4.6",size:25,sum:"Cross-platform colored terminal text."},pytest:{v:"8.3.3",size:341,need:["iniconfig","packaging","pluggy"],sum:"pytest: simple powerful testing with Python"},iniconfig:{v:"2.0.0",size:5},packaging:{v:"24.2",size:65},pluggy:{v:"1.5.0",size:20},rich:{v:"13.9.4",size:242},scapy:{v:"2.6.1",size:2400},paramiko:{v:"3.5.0",size:227}},be={certifi:"2023.11.17",idna:"3.6",pip:"24.0",PyYAML:"6.0.1",requests:"2.31.0",setuptools:"68.1.2",urllib3:"2.0.7",wheel:"0.42.0"};function Lt(e,t,n){let o=t.sh.vfs,s=t.who,i=t.sh.vars.VIRTUAL_ENV||(/^(.*)\/bin\/(pip|python)[\d.]*$/.exec(t.venv??"")?.[1]??""),r=i&&`${i}/lib/python3.12/site-packages`,f=n.find(l=>l[0]!=="-"),p=n.filter(l=>l[0]!=="-"&&l!==f),d=()=>i?Object.fromEntries([["pip","24.0"],...o.list(r,s).map(([l])=>/^(.+)-([\d.]+)\.dist-info$/.exec(l)).filter(Boolean).map(l=>[l[1].replace(/_/g,"-"),l[2]])]):be;if(n.includes("--version")||n.includes("-V"))return t.out(`pip 24.0 from ${i?r:"/usr/lib/python3/dist-packages"}/pip (python 3.12)
`),0;if(!f)return t.out(`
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
`),0;if(f==="list"){let l=Object.entries(d()).sort(($,w)=>$[0].localeCompare(w[0])),a=Math.max(7,...l.map($=>$[0].length)),h=Math.max(7,...l.map($=>$[1].length));return t.out(`${"Package".padEnd(a)} Version
${"-".repeat(a)} ${"-".repeat(h)}
${l.map(([$,w])=>`${$.padEnd(a)} ${w}
`).join("")}`),0}if(f==="freeze")return t.out(Object.entries(d()).filter(([l])=>!["pip","setuptools","wheel"].includes(l)).sort().map(([l,a])=>`${l}==${a}
`).join("")),0;if(f==="show"){let l=d();if(!p.length)return t.err(`WARNING: ERROR: Please provide a package name or names.
`),1;for(let a of p){if(!l[a])return t.err(`WARNING: Package(s) not found: ${a}
`),1;t.out(`Name: ${a}
Version: ${l[a]}
Summary: ${At[a]?.sum??""}
Location: ${i?r:"/usr/lib/python3/dist-packages"}
Requires: ${(At[a]?.need??[]).join(", ")}
Required-by: 
`)}return 0}if(f==="check")return t.out(`No broken requirements found.
`),0;if(f==="uninstall"){for(let l of p){let a=d();if(!a[l]){t.err(`WARNING: Skipping ${l} as it is not installed.
`);continue}for(let[h]of o.list(r,s))(h===l||h.startsWith(l+"-")||h.startsWith(l.replace(/-/g,"_")+"-"))&&o.remove(`${r}/${h}`,s,{recursive:!0});t.out(`Found existing installation: ${l} ${a[l]}
Uninstalling ${l}-${a[l]}:
  Successfully uninstalled ${l}-${a[l]}
`)}return 0}if(f!=="install"&&f!=="download")return t.err(`ERROR: unknown command "${f}"
`),1;let m=p,u=n.findIndex(l=>l==="-r"||l==="--requirement");if(u>=0){let l=n[u+1],a=o.tryGet(t.sh.abs(l??""));if(!a)return t.err(`ERROR: Could not open requirements file: [Errno 2] No such file or directory: '${l}'
`),1;m=[...p.filter(h=>h!==l),...a.data.split(`
`).map(h=>h.replace(/#.*/,"").trim()).filter(Boolean)]}if(!m.length)return t.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;if(!i&&!n.includes("--break-system-packages"))return t.err(`error: externally-managed-environment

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
`),t.sh.note("pip-managed"),1;let c=[],g=d(),b=(l,a)=>{let h=l.split(/[=<>~!\[ ]/)[0].toLowerCase(),$=/==\s*([\w.]+)/.exec(l)?.[1],w=At[h];if(g[h])return t.out(`Requirement already satisfied: ${l} in ${i?r:"/usr/lib/python3/dist-packages"} (${g[h]})
`),!0;if(!w)return t.err(`ERROR: Could not find a version that satisfies the requirement ${l} (from versions: none)
ERROR: No matching distribution found for ${l}
`),!1;let x=$??w.v;t.out(`Collecting ${l}${a?` (from ${a})`:""}
  Downloading ${h.replace(/-/g,"_")}-${x}-py3-none-any.whl (${w.size} kB)
`),c.push([h,x]);for(let k of w.need??[])c.some(y=>y[0]===k)||b(k,h);return!0};for(let l of m)if(!b(l))return 1;if(!c.length)return 0;if(t.out(`Installing collected packages: ${c.map(l=>l[0]).reverse().join(", ")}
`),r)for(let[l,a]of c){let h=l.replace(/-/g,"_");o.mkdir(`${r}/${h}-${a}.dist-info`,s,{parents:!0}),o.write(`${r}/${h}-${a}.dist-info/METADATA`,`Metadata-Version: 2.1
Name: ${l}
Version: ${a}
`,s),l!=="requests"&&(o.mkdir(`${r}/${h}`,s,{parents:!0}),o.write(`${r}/${h}/__init__.py`,`# This simulation has only the name of the package ${l}, not its code.
__version__ = "${a}"
`,s))}return t.out(`Successfully installed ${c.map(([l,a])=>`${l}-${a}`).sort().join(" ")}
`),t.sh.note("pip-installed",c[0][0]),0}var pt=`usage: python3 [option] ... [-c cmd | -m mod | file | -] [arg] ...
`,ye=pt+`Options (the most useful ones):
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
`,Kt=e=>(z.m&&(e.sh===z.m.sh||e.sh.vfs===z.m.vfs),z.m),z={m:null};async function ge(e){let t=Kt(e),n=[...e.args],o=!1,s=!1,i=!1,r=!1,f=!1,p=a=>(f&&a.vm.builtins.set("__debug__",!1),a),d=[];for(;n.length&&n[0][0]==="-"&&n[0]!=="-";){let a=n.shift();if(a==="--help"||a==="-h"||a==="-?")return e.out(ye),0;if(a==="--version"||a==="-V")return e.out(`Python ${it}
`),0;if(a==="--")break;if(/^-c/.test(a)){let h=a.length>2?a.slice(2):n.shift();if(h===void 0)return e.err(`Argument expected for the -c option
${pt}Try \`python -h' for more information.
`),2;let $=p(Y(t,e,["-c",...n]));return $.setPath(""),t.pylast=$,U(e,$,async()=>{let w=$.main(),x=await $.runText(h+`
`,"<string>",w);return o?Nt(t,e,$,{G:w,banner:!1}):x})}if(/^-m/.test(a)){let h=a.length>2?a.slice(2):n.shift();return h===void 0?(e.err(`Argument expected for the -m option
${pt}Try \`python -h' for more information.
`),2):we(t,e,h,n)}if(a==="-W"||a==="-X"){d.push(n.shift());continue}if(/^-[BbdEiIOqsSuvxP]+$/.test(a)){a.includes("O")&&(f=!0),a.includes("i")&&(o=!0),a.includes("q")&&(s=!0),a.includes("I")&&(i=!0),a.includes("B")&&(r=!0);continue}return e.err(`Unknown option: ${a.startsWith("--")?"--":a.slice(0,2)}
${pt}Try \`python -h' for more information.
`),2}if(!n.length||n[0]==="-"){let a=p(Y(t,e,n.length?n:[""]));if(a.setPath(""),t.pylast=a,e.io.in!==null&&e.io.in!==void 0){let h=e.io.in;return a.sys.d.get("stdin").s="",U(e,a,()=>a.runText(h,"<stdin>"))}return!e.tty||!e.term?.ask?0:U(e,a,()=>Nt(t,e,a,{banner:!s}))}let m=n[0],u=p(Y(t,e,n,r?{virtual:!1}:{}));r&&(u.cache=()=>{}),t.pylast=u;let c=e.sh.abs(m);e.sh.note("pyrun",c);let g=e.sh.vfs.tryGet(c)?.data;if(/^from pip\._internal/m.test(g??""))return Lt(t,{...e,venv:c},n.slice(1));i&&(u.iso=!0);let b=t.pydebug;b&&(t.pydebug=null,b.attach(u,c));let l=await U(e,u,async()=>{let a=await u.runFile(c,m);return o?Nt(t,e,u,{G:u.vm.modules.get("__main__"),banner:!1}):a});return t.pyend?.(c,l,g,u),l}ge.runsScripts=!0;async function we(e,t,n,o){let s=Y(e,t,[n,...o]);s.setPath(s.cwd),e.pylast=s;let i=!Ot[n]&&s.find(n.split(".").at(-1),[s.cwd+"/"+n.split(".").slice(0,-1).join("/")]);if(Ot[n]){let r=await U(t,s,()=>Ot[n](e,t,s,o));return n==="unittest"&&e.pyend?.("-m unittest",r,"",s),r}if(i){let r=i.pkg?i.pkg+"/__main__.py":i.file;return s.vfs.tryGet(r)?(s.argv=[r,...o],s.sys.d.get("argv").a[0]=r,U(t,s,async()=>{let f=s.vfs.read(r,s.who),p=s.main();return p.d.set("__file__",r),p.d.set("__package__",n.split(".").slice(0,-1).join(".")),t.sh.note("pyrun",r),s.runText(f,r,p)})):(t.err(`/usr/bin/python3: No module named ${n}.__main__; '${n}' is a package and cannot be directly executed
`),1)}return t.err(`/usr/bin/python3: No module named ${n}
`),1}var Ye=e=>Lt(Kt(e),e,e.args);function $e(e){let t=new Map,n=s=>{if(t.has(s))return t.get(s);let i={...s};if(t.set(s,i),s.c){i.c=new Map;for(let[r,f]of s.c)i.c.set(r,n(f))}return i},o=Object.create(Object.getPrototypeOf(e));return Object.assign(o,e,{listeners:new Set,root:n(e.root)})}var ve=e=>/^[\w@%+=:,./-]+$/.test(e)?e:e.includes("'")?`"${e}"`:`'${e}'`,Xt=e=>{let t=e.lastIndexOf("/");return new RegExp(e.slice(1,t),e.slice(t+1)||"im")},K=e=>/^\/[\s\S]+\/[a-z]*$/.test(e),bt=e=>String(e).split(`
`).map(t=>t.trimEnd()).join(`
`).replace(/^\n+|\n+$/g,""),mt={exact:bt,words:e=>(e.toLowerCase().match(/[\p{L}\p{N}_@/-]+(?:[.:][\p{L}\p{N}_@/-]+)*/gu)??[]).join(" "),numbers:e=>(e.match(/-?\d+(?:\.\d+)?/g)??[]).map(t=>String(+t)).join(" ")},J=(e,t)=>K(t)?Xt(t).test(e):e.toLowerCase().includes(String(t).toLowerCase());async function Qt(e,t,n,o){let s=$e(e.vfs),i=e.home??"/home/learner",r=e.user??"learner",f=y=>B(y.replace(/^~/,i),i),p=f(t.file);for(let[y,v]of Object.entries(n.files??{}))s.put(f(y),v===null?{type:"d",owner:r}:v.b64?{data:atob(v.b64),bin:!0,owner:r}:{data:v,owner:r});for(let y of n.remove??[])try{s.remove(f(y),null,{recursive:!0})}catch{}o!==void 0&&s.put(p,{data:o,owner:r});let d=new lt(null,{...e.pyconf?.net??{},...n.net??{}}),m={...e.net,listen:[...e.net?.listen??[]],http:{...e.net?.http}};d.m={net:m};let u=()=>e.now(),c=new wt({...e,vfs:s,net:m,user:r,cmds:$t,note(){}});c.cwd=n.cwd?f(n.cwd):tt(p),c.vars.PWD=c.cwd,c.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}};for(let[y,v]of Object.entries(n.env??{}))c.vars[y]=v,c.exported.add(y);let g="",b="",l=null,a=null,h=[],$={};for(let y of c.exported)$[y]=c.vars[y]??"";let w=C(p),x=(n.args??[]).map(String),k=Array.isArray(n.stdin)?n.stdin.join(`
`)+`
`:n.stdin??"";for(let y=0;y<(n.times??1);y++){g=b="";let v=new at({vfs:s,users:e.users,who:c.who,cwd:c.cwd,env:$,argv:[w,...x],stdin:k,write:_=>{g+=_},writeErr:_=>{b+=_},host:e.host,procs:e.procs,lan:d,virtual:!0,limit:260,maxout:4e5,wall:u,strict:!1});v.spawn=It(c,null,{out:_=>{g+=_},err:_=>{b+=_}});try{if(n.calls){v.setPath(tt(p));let _=s.tryGet(p)?.data??"",yt=C(p).replace(/\.py$/,""),Q=v.main();Q.d.set("__name__",yt),Q.d.set("__file__",p);let F=null;try{F=await v.exec(L(_,p),Q.d)}catch(M){if(!(M instanceof O))throw M;F=M}if(F&&!H(F.exc.cls,N.SystemExit))b+=P(F.exc),l=1;else for(let[M]of n.calls){let Dt,X=v.vm,Zt=new nt,Z=null,te=new E("call",function*(){return Dt=yield*rt(X,L(M,"<test>",{mode:"eval"}),Q.d,Zt),null},{max:0}),Mt=X.thread(te,[],null,{});if(await X.drive(Mt),X.threads=[],Z=Mt.err,Z)h.push({ex:M,err:Z.exc.cls.name,line:P(Z.exc).trim()});else{let gt;try{gt=I(Dt)}catch(ee){gt=String(ee.message)}h.push({ex:M,got:gt})}}l===null&&(l=await v.finish(null))}else l=await v.runFile(p,w)}catch(_){if(v.show(!0),!(_ instanceof q))throw _;a=_.message,l=124}if(a)break}return{out:g,err:b,code:l,slow:a,V:s,calls:h,lan:d,P:f}}var Ct=e=>bt(e).split(`
`).filter(t=>t.trim()).slice(-1)[0]??"",R=e=>bt(e)===""?"(nothing)":bt(e);function xe(e,t,n,o){let s=()=>t.err.trim()?`
(error) ${Ct(t.err)}`:"";if(t.slow)return["the program ends",t.slow==="output"?"it prints without end, so the lab stopped it. Look at the condition of its loop":"it runs for ever, so the lab stopped it. Look at the condition of its loop"];if(e.calls){if(t.code&&!t.calls.length)return["the file can be imported",Ct(t.err)];for(let[r,[f,p]]of e.calls.entries()){let d=t.calls[r],m=p!==void 0?String(p):n?.calls[r]?n.calls[r].err??n.calls[r].got:null;if(!d||m===null)continue;if(!(K(m)?Xt(m).test(d.err??d.got):(d.err??d.got)===m||!d.err&&o!=="exact"&&d.got.replace(/^'|'$/g,"")===m.replace(/^'|'$/g,"")))return[`${f} gives ${/^[A-Z]\w*(Error|Exception)$/.test(m)?`the error ${m}`:m}`,d.err?`it ends with ${d.line}`:d.got]}}let i=e.out!==void 0||["has","not","err","file","knocks","noerr"].some(r=>e[r]!==void 0)||e.code!==void 0;if(n&&!e.calls&&!i){let r=mt[e.same??o??"words"];if(e.out===void 0&&!e.has&&e.prints!==!1&&r(t.out)!==r(n.out))return[R(n.out),R(t.out)+s()];if(e.code===void 0&&t.code===0!=(n.code===0))return[`exit code ${n.code}`,`exit code ${t.code}${s()}`]}if(e.out!==void 0&&mt[e.same??o??"words"](t.out)!==mt[e.same??o??"words"](e.out))return[R(e.out),R(t.out)+s()];for(let r of[e.has??[]].flat())if(!J(t.out,r))return[e.want??`the output has ${K(r)?`something like ${r}`:`"${r}"`}`,R(t.out)+s()];for(let r of[e.not??[]].flat())if(J(t.out,r))return[e.want??`the output does not have ${K(r)?r:`"${r}"`}`,R(t.out)];if(e.err&&!J(t.err,e.err))return[e.want??`an error message like ${e.err}`,R(t.err)];if(e.noerr&&/^Traceback/m.test(t.err))return[e.want??"no traceback",Ct(t.err)];if(e.code==="fail"?t.code===0:e.code!==void 0&&t.code!==e.code)return[e.code==="fail"?"an exit code that is not 0":`exit code ${e.code}`,`exit code ${t.code}${s()}`];for(let r of[e.file??[]].flat()){let f=t.V.tryGet(t.P(r.path));if(r.gone){if(f)return[`${r.path} is gone`,"it is still there"];continue}if(!f)return[`the file ${r.path}`,`there is no such file${s()}`];for(let p of[r.has??[]].flat())if(!J(f.data,p))return[e.want??`${r.path} has ${K(p)?`something like ${p}`:`"${p}"`}`,R(f.data).slice(0,400)];for(let p of[r.not??[]].flat())if(J(f.data,p))return[e.want??`${r.path} does not have ${p}`,R(f.data).slice(0,400)];if(r.same&&n){let p=n.V.tryGet(n.P(r.path)),d=mt[r.same===!0?"words":r.same];if(p&&d(p.data)!==d(f.data))return[`in ${r.path}:
${R(p.data).slice(0,400)}`,R(f.data).slice(0,400)]}if(r.mode&&(f.mode&511)!==parseInt(r.mode,8))return[`mode ${r.mode} for ${r.path}`,`mode ${(f.mode&511).toString(8)}`]}if(e.knocks){let[r,f]=e.knocks,p=new Set(t.lan.log.filter(m=>!m.http&&m.name===r).map(m=>m.port)),d=f.filter(m=>!p.has(m));if(d.length)return[`a connection to ${r}, port ${d[0]}`,p.size?`only ports ${[...p].slice(0,12).join(", ")}`:"no connection to that computer"]}return null}async function on(e,t,n,o){let s=e.home??"/home/learner",i=B(n.file.replace(/^~/,s),s),r=o!==void 0?{data:o}:e.vfs.tryGet(i),f={id:t,file:i,ok:!1,cases:[],missing:!r,data:r?.data};if(!r)return f;let p=C(i);for(let d of n.cases){let m,u=null,c;try{m=await Qt(e,n,d,o),n.solution&&(d.calls?.some(g=>g.length<2)||!d.calls)&&(u=await Qt(e,n,d,n.solution)),c=xe(d,m,u,n.same)}catch(g){console.warn("case",t,d.name,g),c=["no error",g.message],m={out:"",err:""}}f.cases.push({name:d.name,hidden:!!d.hidden,shown:d.calls?`from ${p.replace(".py","")} import *`:`python3 ${p} ${(d.args??[]).map(g=>ve(String(g))).join(" ")}`.trim(),stdin:Array.isArray(d.stdin)?d.stdin.join(`
`):d.stdin,files:d.files,ok:!c,want:c?.[0],got:c?.[1],say:d.say})}return f.ok=f.cases.every(d=>d.ok),f}function rn(e,t={ok:"\x1B[32m",bad:"\x1B[31m",dim:"\x1B[2m",off:"\x1B[0m"}){if(e.missing)return`check: ${e.file} does not exist yet
`;let n=i=>String(i).split(`
`).join(`
                `),o=`Checking ${C(e.file)}
`,s=0;for(let i of e.cases){if(s++,i.ok){o+=`  ${t.ok}ok${t.off}    ${s}  ${i.name}
`;continue}o+=`  ${t.bad}FAIL${t.off}  ${s}  ${i.name}
        run:      ${i.shown}
${i.stdin?`        input:    ${n(i.stdin)}
`:""}        expected: ${n(i.want)}
        got:      ${n(i.got)}
${i.say?`        why:      ${i.say}
`:""}`}return o+`${e.cases.filter(i=>i.ok).length} of ${e.cases.length} cases pass.${e.ok?" Well done.":""}
`}export{lt as a,z as b,ge as c,Ye as d,$e as e,Qt as f,xe as g,on as h,rn as i};
