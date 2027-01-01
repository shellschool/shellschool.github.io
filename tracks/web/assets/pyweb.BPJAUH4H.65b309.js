import{l as L,p as D,u as g}from"/tracks/web/assets/chunk.WA7YUS23.65b309.js";import"/tracks/web/assets/chunk.EJFEXTPO.65b309.js";import"/tracks/web/assets/chunk.E4KXU7GI.65b309.js";import"/tracks/web/assets/chunk.3TMFWQ5F.65b309.js";import"/tracks/web/assets/chunk.R23MPUUA.65b309.js";import"/tracks/web/assets/chunk.MHEEIWTI.65b309.js";import"/tracks/web/assets/chunk.FJM3RELI.65b309.js";import"/tracks/web/assets/chunk.ZVEQFRP2.65b309.js";import{q as k}from"/tracks/web/assets/chunk.3C2EZ432.65b309.js";import"/tracks/web/assets/chunk.HBWQU6BK.65b309.js";import"/tracks/web/assets/chunk.Y4ITPHDR.65b309.js";import{G as C,I as R,y as S}from"/tracks/web/assets/chunk.TJSQ5XWU.65b309.js";import"/tracks/web/assets/chunk.2H36T5CA.65b309.js";import{Aa as c,Ca as v,Da as E,Ea as q,K as b,Ma as T,P as w,i as P,za as I}from"/tracks/web/assets/chunk.WKEHEIG5.65b309.js";import"/tracks/web/assets/chunk.RBQ4OPNS.65b309.js";import"/tracks/web/assets/chunk.6YC42JUH.65b309.js";import"/tracks/web/assets/chunk.K36XF645.65b309.js";import"/tracks/web/assets/chunk.TRQ67A2D.65b309.js";import"/tracks/web/assets/chunk.5SVKUBAK.65b309.js";import"/tracks/web/assets/chunk.3CPWNDZ4.65b309.js";import"/tracks/web/assets/chunk.TJW6447U.65b309.js";import"/tracks/web/assets/chunk.JYSITELL.65b309.js";var F=e=>e==null?null:P(I(e)),A=e=>e.lan?.m?.web??null,j=(e,s)=>{let t=A(e);if(!t)return null;let a=t.resolve(s);return a&&t.sites.some(l=>l.ip===a&&!l.hidden_)&&![...t.sites].filter(l=>l.ip===a).every(l=>l.def.hidden&&/harbourline\.lab$/.test(s))?t:null},J=e=>({term:e.tty?{erase(){}}:{},err(){},sh:{net:{web:A(e)},vars:e.env??{}},wait:s=>new Promise(t=>setTimeout(t,s))});async function O(e,{method:s,url:t,headers:a,body:l,timeout:i,verify:p,proxy:f,target:u}){let n=J(e),o=new D(n,{via:"python",ua:null,proxy:f??void 0,insecure:!p,timeout:i??60,gzip:!1}),r=Date.now(),d=n.term.erase?1:0;o.breathe=async function(){let h=this.elapsed;if(h-(this.moved0??0)>1){let N=d?Math.min(900,h*.25):0;N>60&&await n.wait(N);let x=h-(Date.now()-r);x>1&&(this.net.skip(x),e.shift+=x),this.moved0=h}};let y=await o.send({method:s,url:t,headers:a,body:l,target:u});return await o.breathe(),y.proxied=!!f,y}var M=k._http,U={_http:(e,s)=>{let t=M(e,s),a=t.d.get("request"),l=a.f;return a.f=function*(i,...p){let[f,u,n,o,r,d,y,h]=Array.isArray(i)?i:[];if(typeof u!="string"||!j(s,u))return yield*l(i,...p);let N=r.a.map(m=>m.a.map(String)),x=T(h),_=yield new S({promise:O(s,{method:String(f),url:`${x?"https":"http"}://${u}${Number(n)===(x?443:80)?"":":"+n}/`,target:String(o),headers:N,body:d==null?"":E(d.b),timeout:F(y),verify:!0})});if(!_.ok){let m=_.error.code;if(m==="timeout"&&b("TimeoutError","read timed out"),m==="refused"&&b("ConnectionRefusedError","[Errno 111] Connection refused"),m==="tls")return c("notls","");b("OSError",m==="cert"?`[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: ${_.error.text} (_ssl.c:1000)`:_.error.text)}return c(_.status,_.reason,v([..._.headers].map(([m,B])=>c(m,B))),new w(q(_.body)))},t},_web:(e,s)=>C("_web",R({send:["method url headers body timeout verify proxy",function*([t,a,l,i,p,f,u]){let n=L(String(a));if(!n||!j(s,n.hostname))return A(s)&&n&&!s.lan.resolve(n.hostname)?c(null,"dns",""):null;let o=yield new S({promise:O(s,{method:String(t),url:String(a),headers:l.a.map(r=>r.a.map(String)),body:i===null?"":E(i.b),timeout:F(p),verify:T(f),proxy:u===null?null:String(u)})});return o.ok?o.proxied&&n.scheme==="https"&&T(f)?c(null,"cert","self-signed certificate in certificate chain"):c(o.status,o.reason??"",v([...o.headers].map(([r,d])=>c(r,d))),new w(q(o.body)),Math.round(o.ms*1e3),new w(q(o.sent))):c(null,o.error.code,o.error.text)}],known:["host",([t])=>!!j(s,String(t))]})),_soup:()=>C("_soup",R({tokens:["text",([e])=>v(z(String(e)).map(s=>c(...s)))],unescape:["text",([e])=>g(String(e))]}))},V=new Set("area base br col embed hr img input link meta param source track wbr".split(" "));function z(e){let s=[],t=0,a="",l=()=>{a&&s.push(["t",g(a),null]),a=""};for(;t<e.length;){let i=e.indexOf("<",t);if(i<0){a+=e.slice(t);break}a+=e.slice(t,i);let p=e.slice(i,i+9);if(p.startsWith("<!--")){l();let r=e.indexOf("-->",i+4);s.push(["c",e.slice(i+4,r<0?void 0:r),null]),t=r<0?e.length:r+3;continue}if(/^<![a-z]/i.test(p)){l();let r=e.indexOf(">",i);s.push(["d",e.slice(i+2,r<0?void 0:r),null]),t=r<0?e.length:r+1;continue}let f=/^<\/([a-zA-Z][^\s/>]*)[^>]*>/.exec(e.slice(i,i+300));if(f){l(),s.push(["e",f[1].toLowerCase(),null]),t=i+f[0].length;continue}let u=/<([a-zA-Z][^\s/>]*)((?:\s+|\/(?!>)|[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]*))?)*)\s*(\/?)>/y;if(u.lastIndex=i,f=u.exec(e),!f){a+="<",t=i+1;continue}l();let n=f[1].toLowerCase(),o=[];for(let r of f[2].matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]*)))?/g))o.push(c(r[1].toLowerCase(),g(r[2]??r[3]??r[4]??"")));if(s.push(["s",n,v(o)]),t=i+f[0].length,V.has(n)||f[3]&&n!=="script"){s.push(["e",n,null]);continue}if(n==="script"||n==="style"||n==="textarea"||n==="title"){let r=e.slice(t).search(new RegExp(`</${n}[\\s>/]`,"i")),d=r<0?e.slice(t):e.slice(t,t+r);d&&s.push(["t",n==="script"||n==="style"?d:g(d),null]),t+=d.length}}return l(),s}var W=String.raw`
import json as _json, datetime as _dt, sys as _sys, time as _time
from http.client import _call, HTTPException as _HE
from urllib.parse import urlsplit as _s, urlencode as _q, urljoin as _j, urlunsplit as _u, quote as _quote, unquote as _unquote
from base64 import b64encode as _b
import _web
__version__ = "2.31.0"
class RequestException(IOError):
    def __init__(self, *a, response=None, request=None): super().__init__(*a); self.response = response; self.request = request
class HTTPError(RequestException): pass
class ConnectionError(RequestException): pass
class ProxyError(ConnectionError): pass
class SSLError(ConnectionError): pass
class Timeout(RequestException): pass
class ConnectTimeout(ConnectionError, Timeout): pass
class ReadTimeout(Timeout): pass
class TooManyRedirects(RequestException): pass
class MissingSchema(RequestException, ValueError): pass
class InvalidSchema(RequestException, ValueError): pass
class InvalidURL(RequestException, ValueError): pass
class InvalidHeader(RequestException, ValueError): pass
class JSONDecodeError(RequestException, _json.JSONDecodeError):
    def __init__(self, msg, doc, pos): self._j = msg, doc, pos; l = doc.count("\n", 0, pos) + 1; c = pos - doc.rfind("\n", 0, pos); RequestException.__init__(self, f"{msg}: line {l} column {c} (char {pos})")
    msg = property(lambda s: s._j[0]); doc = property(lambda s: s._j[1]); pos = property(lambda s: s._j[2]); lineno = property(lambda s: s._j[1].count("\n", 0, s._j[2]) + 1); colno = property(lambda s: s._j[2] - s._j[1].rfind("\n", 0, s._j[2]))
for _c in (RequestException, HTTPError, ConnectionError, ProxyError, SSLError, Timeout, ConnectTimeout, ReadTimeout, TooManyRedirects, MissingSchema, InvalidSchema, InvalidURL, InvalidHeader, JSONDecodeError): _c.__module__ = "requests.exceptions"
class CaseInsensitiveDict:
    def __init__(self, items=()):
        self._d = {}
        for k, v in (items.items() if hasattr(items, "items") else items): self._d[k.lower()] = (k, f"{self._d[k.lower()][1]}, {v}" if k.lower() in self._d else v)
    def __getitem__(self, k): return self._d[k.lower()][1]
    def __setitem__(self, k, v): self._d[k.lower()] = (k, v)
    def __delitem__(self, k): del self._d[k.lower()]
    def get(self, k, d=None): return self._d.get(k.lower(), (k, d))[1]
    def setdefault(self, k, d=None):
        if k not in self: self[k] = d
        return self[k]
    def pop(self, k, *d): return self._d.pop(k.lower())[1] if k.lower() in self._d or not d else d[0]
    def __contains__(self, k): return k.lower() in self._d
    def items(self): return list(self._d.values())
    def keys(self): return [k for k, v in self._d.values()]
    def values(self): return [v for k, v in self._d.values()]
    def copy(self): return CaseInsensitiveDict(self.items())
    def update(self, o=(), **k):
        for a, v in (o.items() if hasattr(o, "items") else o): self[a] = v
        for a, v in k.items(): self[a] = v
    def __eq__(self, o): return {k.lower(): v for k, v in self.items()} == {k.lower(): v for k, v in o.items()}
    def __iter__(self): return iter(self.keys())
    def __len__(self): return len(self._d)
    def __repr__(self): return repr(dict(self._d.values()))
class Cookie:
    def __init__(self, name, value, domain="", path="/", secure=False, expires=None, rest=None, only=True): self.name = name; self.value = value; self.domain = domain; self.path = path; self.secure = secure; self.expires = expires; self._rest = rest or {}; self._only = only
    def has_nonstandard_attr(self, k): return k in self._rest
    def is_expired(self, now=None): return self.expires is not None and self.expires <= _time.time()
    def __repr__(self): return f"Cookie(version=0, name={self.name!r}, value={self.value!r}, port=None, domain={self.domain!r}, path={self.path!r}, secure={self.secure}, expires={self.expires})"
class RequestsCookieJar:
    def __init__(self): self._c = []
    def set(self, name, value, **k):
        if value is None: self._c = [c for c in self._c if c.name != name]; return
        self.set_cookie(Cookie(name, str(value), k.get("domain", ""), k.get("path", "/"), k.get("secure", False), k.get("expires")))
    def set_cookie(self, n): self._c = [c for c in self._c if not (c.name == n.name and c.domain == n.domain and c.path == n.path)]; n.is_expired() or self._c.append(n)
    def get(self, name, default=None, domain=None, path=None): return next((c.value for c in reversed(self._c) if c.name == name and domain in (None, c.domain) and path in (None, c.path)), default)
    def __getitem__(self, n):
        v = self.get(n)
        if v is None: raise KeyError(f"name={n!r}, domain=None, path=None")
        return v
    def __setitem__(self, n, v): self.set(n, v)
    def __delitem__(self, n): self._c = [c for c in self._c if c.name != n]
    def __contains__(self, n): return any(c.name == n for c in self._c)
    def __iter__(self): return iter(list(self._c))
    def __len__(self): return len(self._c)
    def __bool__(self): return True
    def keys(self): return [c.name for c in self._c]
    def values(self): return [c.value for c in self._c]
    def items(self): return [(c.name, c.value) for c in self._c]
    def get_dict(self, domain=None, path=None): return {c.name: c.value for c in self._c if domain in (None, c.domain)}
    def update(self, o):
        for c in (o if isinstance(o, RequestsCookieJar) else ()): self.set_cookie(c)
        if not isinstance(o, RequestsCookieJar):
            for k, v in dict(o).items(): self.set(k, v)
    def clear(self, *a): self._c = []
    def copy(self): j = RequestsCookieJar(); j._c = list(self._c); return j
    def _for(self, u):
        p = u.path or "/"; L = []
        for c in self._c:
            if c.is_expired() or (c.secure and u.scheme != "https"): continue
            d = c.domain.lstrip(".")
            if d and not (u.hostname == d or (not c._only and u.hostname.endswith("." + d))): continue
            if not (p == c.path or p.startswith(c.path if c.path.endswith("/") else c.path + "/")): continue
            L.append(c)
        return sorted(L, key=lambda c: -len(c.path))
    def _read(self, line, u):
        a, *rest = [x.strip() for x in line.split(";")]; n, _, v = a.partition("="); A = {}
        for x in rest: k, _, y = x.partition("="); A[k.lower()] = y
        e = None
        if "max-age" in A:
            try: e = _time.time() + int(A["max-age"])
            except ValueError: pass
        elif "expires" in A:
            try: e = _dt.datetime.strptime(A["expires"].replace("-", " "), "%a, %d %b %Y %H:%M:%S GMT").replace(tzinfo=_dt.timezone.utc).timestamp()
            except ValueError: pass
        p = A.get("path") or ""; d = A.get("domain") or ""
        if d and not (u.hostname == d.lstrip(".") or u.hostname.endswith("." + d.lstrip("."))): return
        self.set_cookie(Cookie(n, v, "." + d.lstrip(".") if d else u.hostname, p if p.startswith("/") else (u.path.rsplit("/", 1)[0] or "/"), "secure" in A, e, {k: v for k, v in (("HttpOnly", None), ("SameSite", A.get("samesite"))) if k.lower() in A}, not d))
    def __repr__(self): return f"<RequestsCookieJar[{', '.join(f'<Cookie {c.name}={c.value} for {c.domain}{c.path}>' for c in self._c)}]>"
class PreparedRequest:
    def __init__(self, method=None, url=None, headers=None, body=None): self.method = method; self.url = url; self.headers = headers; self.body = body
    @property
    def path_url(self): u = _s(self.url); return (u.path or "/") + ("?" + u.query if u.query else "")
    def __repr__(self): return f"<PreparedRequest [{self.method}]>"
class Request:
    def __init__(self, method=None, url=None, headers=None, files=None, data=None, params=None, auth=None, cookies=None, hooks=None, json=None): self.method = method; self.url = url; self.headers = headers; self.files = files; self.data = data; self.params = params; self.auth = auth; self.cookies = cookies; self.json = json
    def prepare(self): return Session().prepare_request(self)
    def __repr__(self): return f"<Request [{self.method}]>"
class Response:
    def __init__(self, status=0, reason="", headers=(), body=b"", url=""): self.status_code = status; self.reason = reason; self._h = list(headers); self.headers = CaseInsensitiveDict(self._h); self.content = body; self.url = url; self.history = []; c = self.headers.get("Content-Type", ""); self.encoding = c.lower().partition("charset=")[2].split(";")[0].strip('"\' ') or ("ISO-8859-1" if "text" in c else "utf-8" if "json" in c else None); self.elapsed = _dt.timedelta(0); self.request = None; self.cookies = RequestsCookieJar(); self.connection = None
    apparent_encoding = "utf-8"
    @property
    def text(self): return self.content.decode(self.encoding or "utf-8", "replace")
    @property
    def ok(self): return self.status_code < 400
    @property
    def is_redirect(self): return "location" in self.headers and self.status_code in (301, 302, 303, 307, 308)
    is_permanent_redirect = property(lambda s: "location" in s.headers and s.status_code in (301, 308))
    @property
    def links(self):
        o = {}
        for p in self.headers.get("Link", "").split(", <"):
            if ">" in p: u, _, r = p.lstrip("<").partition(">"); d = {"url": u}; d.update({k.strip(): v.strip('" ') for k, _, v in (x.partition("=") for x in r.split(";") if "=" in x)}); o[d.get("rel", u)] = d
        return o
    def json(self, **k):
        try: return _json.loads(self.content.decode("utf-8", "replace"), **k)
        except _json.JSONDecodeError as e: raise JSONDecodeError(e.msg, e.doc, e.pos)
    def iter_lines(self, *a, **k): return iter(self.content.splitlines())
    def iter_content(self, chunk_size=1, decode_unicode=False): return iter([self.content[i:i + chunk_size] for i in range(0, len(self.content), chunk_size)])
    def raise_for_status(self):
        if 400 <= self.status_code < 600: raise HTTPError(f"{self.status_code} {'Client' if self.status_code < 500 else 'Server'} Error: {self.reason} for url: {self.url}", response=self)
    def close(self): pass
    def __bool__(self): return self.ok
    def __iter__(self): return self.iter_content(128)
    def __enter__(self): return self
    def __exit__(self, *a): pass
    def __repr__(self): return f"<Response [{self.status_code}]>"
class HTTPBasicAuth:
    def __init__(self, username, password): self.username = username; self.password = password
    def __call__(self, r): r.headers["Authorization"] = "Basic " + _b(f"{self.username}:{self.password}".encode()).decode(); return r
class HTTPDigestAuth:
    def __init__(self, username, password): raise NotImplementedError("HTTPDigestAuth is not simulated here")
class HTTPAdapter:
    def __init__(self, *a, max_retries=0, **k): self.max_retries = max_retries
_SAFE = "!#$%&'()*+,/:;=?@[]~"
def _dots(p):
    if "/." not in p: return p
    o = []
    for x in p.split("/"):
        if x == "..": len(o) > 1 and o.pop()
        elif x != ".": o.append(x)
    r = "/".join(o)
    return r + "/" if p.endswith(("/.", "/..")) and not r.endswith("/") else r or "/"
_warned = {}
def _warn(host, proxy=None):
    if _warned.get("off"): return
    _sys.stderr.write(f"/usr/lib/python3/dist-packages/urllib3/connectionpool.py:1100: InsecureRequestWarning: Unverified HTTPS request is being made to host '{host}'. Adding certificate verification is strongly advised. See: https://urllib3.readthedocs.io/en/latest/advanced-usage.html#tls-warnings\n  warnings.warn(\n") if host not in _warned else None; _warned[host] = 1
def _form(data, files):
    B = "6d1f0a4c2b7e4f7f9c5e8a3d2b1c0f9e"; o = b""
    for k, v in (data.items() if hasattr(data, "items") else data or ()):
        for x in (v if isinstance(v, (list, tuple)) else [v]): o += f'--{B}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n'.encode() + (x if isinstance(x, bytes) else str(x).encode()) + b"\r\n"
    for k, v in (files.items() if hasattr(files, "items") else files):
        n = None; t = None
        if isinstance(v, tuple): n = v[0]; t = v[2] if len(v) > 2 else None; v = v[1]
        elif hasattr(v, "read"): n = str(getattr(v, "name", k)).rsplit("/", 1)[-1]
        else: n = k
        if hasattr(v, "read"): v = v.read()
        if isinstance(v, str): v = v.encode()
        o += (f'--{B}\r\nContent-Disposition: form-data; name="{k}"' + (f'; filename="{n}"' if n is not None else "") + "\r\n" + (f"Content-Type: {t}\r\n" if t else "") + "\r\n").encode() + v + b"\r\n"
    return o + f"--{B}--\r\n".encode(), f"multipart/form-data; boundary={B}"
class Session:
    def __init__(self): self.headers = CaseInsensitiveDict([("User-Agent", "python-requests/" + __version__), ("Accept-Encoding", "gzip, deflate"), ("Accept", "*/*"), ("Connection", "keep-alive")]); self.auth = None; self.cookies = RequestsCookieJar(); self.params = {}; self.verify = True; self.proxies = {}; self.max_redirects = 30; self.trust_env = True; self.hooks = {"response": []}; self.cert = None
    def __enter__(self): return self
    def __exit__(self, *a): pass
    def close(self): pass
    def mount(self, prefix, adapter): pass
    def prepare_request(self, r):
        url = r.url.decode() if isinstance(r.url, bytes) else str(r.url).strip(); u = _s(url)
        if not u.scheme or "://" not in url: raise MissingSchema(f"Invalid URL {url!r}: No scheme supplied. Perhaps you meant https://{url}?")
        if u.scheme not in ("http", "https"): raise InvalidSchema(f"No connection adapters were found for {url!r}")
        if not u.hostname: raise InvalidURL(f"Invalid URL {url!r}: No host supplied")
        P = lambda x: _q([(k, v) for k, v in (x.items() if hasattr(x, "items") else x) if v is not None], doseq=True) if isinstance(x, (dict, list, tuple)) else (x.decode() if isinstance(x, bytes) else _quote(x, safe=_SAFE)) if x else ""
        q = "&".join(x for x in (_quote(u.query, safe=_SAFE), P(self.params), P(r.params)) if x); url = f"{u.scheme}://{u.netloc}{_dots(_quote(u.path, safe=_SAFE)) or '/'}" + ("?" + q if q else "")
        h = self.headers.copy(); h.update(r.headers or {}); [h.pop(k) for k, v in h.items() if v is None]; body = None
        for k, v in h.items():
            if isinstance(v, bytes): h[k] = v = v.decode("latin-1")
            if not isinstance(v, str): raise InvalidHeader(f"Header value must be str or bytes, not {type(v)}")
            if "\n" in v or "\r" in v or v[:1] in (" ", "\t"): raise InvalidHeader(f"Invalid leading whitespace, reserved character(s), or return character(s) in header value: {v!r}")
        if r.files: body, t = _form(r.data, r.files); h["Content-Type"] = t
        elif r.data: body = r.data.encode() if isinstance(r.data, str) else r.data if isinstance(r.data, bytes) else r.data.read() if hasattr(r.data, "read") else _q(r.data, doseq=True).encode(); isinstance(r.data, (dict, list, tuple)) and h.setdefault("Content-Type", "application/x-www-form-urlencoded")
        elif r.json is not None: body = _json.dumps(r.json).encode(); h.setdefault("Content-Type", "application/json")
        p = PreparedRequest(r.method.upper(), url, h, body); a = r.auth or self.auth
        if a is None and u.username: a = (_unquote(u.username), _unquote(u.password or ""))
        if a: (HTTPBasicAuth(*a) if isinstance(a, tuple) else a)(p)
        p._ck = r.cookies; self._ck(p); return p
    def _ck(self, p):
        u = _s(p.url); L = {c.name: c.value for c in reversed(self.cookies._for(u))}; own = p._ck if hasattr(p, "_ck") else None
        if own: L.update(own.get_dict() if isinstance(own, RequestsCookieJar) else dict(own))
        if L and not getattr(p, "_mine", "Cookie" in p.headers): p.headers["Cookie"] = "; ".join(f"{k}={v}" for k, v in L.items()); p._mine = False
        elif not L and not getattr(p, "_mine", True): p.headers.pop("Cookie", None)
    def request(self, method, url, params=None, data=None, headers=None, cookies=None, files=None, auth=None, timeout=None, allow_redirects=True, proxies=None, hooks=None, stream=None, verify=None, cert=None, json=None):
        p = self.prepare_request(Request(method, url, headers, files, data, params, auth, cookies, None, json)); r = self.send(p, timeout=timeout, allow_redirects=allow_redirects, proxies=proxies, verify=self.verify if verify is None else verify)
        f = (hooks or {}).get("response"); [x(r) for x in (f if isinstance(f, list) else [f] if f else [])]; [x(r) for x in self.hooks.get("response", [])]
        return r
    def send(self, p, timeout=None, allow_redirects=True, proxies=None, verify=None, stream=None, cert=None):
        hist = []; t = timeout[1] if isinstance(timeout, tuple) else timeout; verify = self.verify if verify is None else verify; P = {**self.proxies, **(proxies or {})}
        while True:
            u = _s(p.url); h = [("Host", p.headers.get("Host", u.netloc.rsplit("@", 1)[-1]))] + [(k, v) for k, v in p.headers.items() if k.lower() not in ("host", "content-length")]; px = P.get(u.scheme) or P.get("all"); S = "S" if u.scheme == "https" else ""; port = u.port or (443 if S else 80); path = (u.path or "/") + ("?" + u.query if u.query else ""); pool = f"HTTP{S}ConnectionPool(host={u.hostname!r}, port={port})"; obj = f"<urllib3.connection.HTTP{S}Connection object at 0x7f1a2c40d0f0>"
            if p.body is not None: p.headers["Content-Length"] = str(len(p.body))
            x = _web.send(p.method, p.url, h, p.body, t, bool(verify), px)
            if x is None:
                try: s, reason, hs, b = _call(p.method, u.hostname, port, path, dict(h), p.body, t, bool(S))
                except TimeoutError as e: raise ConnectTimeout(f"{pool}: Max retries exceeded with url: {path} (Caused by ConnectTimeoutError({obj}, 'Connection to {u.hostname} timed out. (connect timeout={t})'))", request=p) if "read" not in str(e) else ReadTimeout(f"{pool}: Read timed out. (read timeout={t})", request=p)
                except _HE as e: raise ConnectionError(("Connection aborted.", e), request=p)
                except OSError as e: raise ConnectionError(f"{pool}: Max retries exceeded with url: {path} (Caused by " + (f"NameResolutionError(\"{obj}: Failed to resolve {u.hostname!r} ({e})\")" if type(e).__name__ == "gaierror" else f"NewConnectionError('{obj}: Failed to establish a new connection: {e}')") + ")", request=p)
                ms = 8000
            elif x[0] is None:
                k, w = x[1], x[2]; m = f"{pool}: Max retries exceeded with url: {path} (Caused by "
                if k == "cert": raise SSLError(m + f"SSLError(SSLCertVerificationError(1, '[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: {w} (_ssl.c:1000)')))", request=p)
                if k in ("tls", "version"): raise SSLError(m + "SSLError(SSLError(1, '[SSL: WRONG_VERSION_NUMBER] wrong version number (_ssl.c:1000)')))", request=p)
                if k == "timeout": raise ReadTimeout(f"{pool}: Read timed out. (read timeout={t})", request=p)
                if k == "proxy": raise ProxyError(m + f"ProxyError('Unable to connect to proxy', NewConnectionError('{obj}: Failed to establish a new connection: [Errno 111] Connection refused')))", request=p)
                if k == "dns": raise ConnectionError(m + f"NameResolutionError(\"{obj}: Failed to resolve {u.hostname!r} ([Errno -2] Name or service not known)\"))", request=p)
                if k == "refused": raise ConnectionError(m + f"NewConnectionError('{obj}: Failed to establish a new connection: [Errno 111] Connection refused'))", request=p)
                raise ConnectionError(("Connection aborted.", ConnectionResetError(104, "Connection reset by peer")), request=p)
            else: s, reason, hs, b, ms = x[:5]
            if S and not verify and x is not None: _warn(px and px.split("://")[-1].split(":")[0] or u.hostname)
            r = Response(s, reason, hs, b, p.url); r.request = p; r.elapsed = _dt.timedelta(microseconds=ms)
            for k, v in hs:
                if k.lower() == "set-cookie": self.cookies._read(v, u); r.cookies._read(v, u)
            if r.is_redirect and allow_redirects:
                if len(hist) >= self.max_redirects: raise TooManyRedirects(f"Exceeded {self.max_redirects} redirects.", response=r)
                r.history = hist[:]; hist.append(r); to = _j(p.url, r.headers["Location"]); n = PreparedRequest(p.method, _quote(to, safe=_SAFE), p.headers.copy(), p.body); n._mine = getattr(p, "_mine", True); n._ck = getattr(p, "_ck", None); v = _s(to)
                if (s == 303 and p.method != "HEAD") or (s in (301, 302) and p.method == "POST"): n.method = "GET"
                if s not in (307, 308): n.body = None; [n.headers.pop(k, None) for k in ("Content-Length", "Content-Type")]
                if v.hostname != u.hostname: n.headers.pop("Authorization", None); n.headers.pop("Host", None)
                if "Cookie" in n.headers: n.headers.pop("Cookie"); n._mine = False
                self._ck(n); p = n; continue
            r.history = hist; return r
    def get(self, url, **k): return self.request("GET", url, **k)
    def post(self, url, data=None, json=None, **k): return self.request("POST", url, data=data, json=json, **k)
    def put(self, url, data=None, **k): return self.request("PUT", url, data=data, **k)
    def patch(self, url, data=None, **k): return self.request("PATCH", url, data=data, **k)
    def delete(self, url, **k): return self.request("DELETE", url, **k)
    def options(self, url, **k): return self.request("OPTIONS", url, **k)
    def head(self, url, **k): k.setdefault("allow_redirects", False); return self.request("HEAD", url, **k)
session = Session
def request(method, url, **k): return Session().request(method, url, **k)
def get(url, params=None, **k): return request("GET", url, params=params, **k)
def post(url, data=None, json=None, **k): return request("POST", url, data=data, json=json, **k)
def put(url, data=None, **k): return request("PUT", url, data=data, **k)
def patch(url, data=None, **k): return request("PATCH", url, data=data, **k)
def delete(url, **k): return request("DELETE", url, **k)
def options(url, **k): return request("OPTIONS", url, **k)
def head(url, **k): k.setdefault("allow_redirects", False); return request("HEAD", url, **k)
class _Codes:
    ok = OK = 200; created = 201; no_content = 204; moved_permanently = 301; found = 302; see_other = 303; not_modified = 304; bad_request = bad = 400; unauthorized = 401; forbidden = 403; not_found = 404; not_allowed = 405; too_many_requests = 429; server_error = internal_server_error = 500; bad_gateway = 502; unavailable = service_unavailable = 503
    def __getitem__(self, k): return getattr(self, k)
codes = _Codes()
def _mod(name, **k):
    m = type(_sys)(name)
    for a, v in k.items(): setattr(m, a, v)
    return m
class InsecureRequestWarning(Warning): pass
def disable_warnings(*a): _warned["off"] = 1
exceptions = _mod("requests.exceptions", **{c.__name__: c for c in (RequestException, HTTPError, ConnectionError, ProxyError, SSLError, Timeout, ConnectTimeout, ReadTimeout, TooManyRedirects, MissingSchema, InvalidSchema, InvalidURL, InvalidHeader, JSONDecodeError)})
auth = _mod("requests.auth", HTTPBasicAuth=HTTPBasicAuth, HTTPDigestAuth=HTTPDigestAuth); adapters = _mod("requests.adapters", HTTPAdapter=HTTPAdapter); cookies = _mod("requests.cookies", RequestsCookieJar=RequestsCookieJar)
def _jar(d): j = RequestsCookieJar(); j.update(d); return j
utils = _mod("requests.utils", quote=_quote, unquote=_unquote, dict_from_cookiejar=lambda j: j.get_dict(), cookiejar_from_dict=_jar); structures = _mod("requests.structures", CaseInsensitiveDict=CaseInsensitiveDict)
packages = _mod("requests.packages", urllib3=_mod("urllib3", disable_warnings=disable_warnings, exceptions=_mod("urllib3.exceptions", InsecureRequestWarning=InsecureRequestWarning)))
`,G=e=>`import requests as _r
globals().update({k: v for k, v in vars(_r.${e}).items() if not k.startswith("__")})
`,H=`from requests import disable_warnings, InsecureRequestWarning
import requests as _r
__version__ = "2.0.7"
exceptions = _r.packages.urllib3.exceptions
`,$=String.raw`
import _soup, re as _re
__version__ = "4.12.3"
_VOID = set("area base br col embed hr img input link meta param source track wbr".split())
def _esc(t, q=False): t = t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"); return t.replace('"', "&quot;") if q else t
class PageElement:
    parent = None
    def _ix(self): return next(i for i, x in enumerate(self.parent.contents) if x is self)
    @property
    def next_sibling(self): L = self.parent.contents if self.parent else []; i = self._ix() + 1 if L else 0; return L[i] if i < len(L) else None
    @property
    def previous_sibling(self): i = self._ix() if self.parent else 0; return self.parent.contents[i - 1] if i > 0 else None
    @property
    def next_siblings(self): return iter(self.parent.contents[self._ix() + 1:] if self.parent else [])
    @property
    def previous_siblings(self): return iter(self.parent.contents[:self._ix()][::-1] if self.parent else [])
    @property
    def parents(self):
        p = self.parent
        while p is not None: yield p; p = p.parent
    def _after(self):
        if isinstance(self, Tag): yield from self.descendants
        x = self
        while x is not None and x.parent is not None:
            for s in x.next_siblings:
                yield s
                if isinstance(s, Tag): yield from s.descendants
            x = x.parent
    @property
    def next_element(self): return next(self._after(), None)
    def find_next(self, name=None, attrs={}, string=None, **k): return next(iter(self.find_all_next(name, attrs, string, 1, **k)), None)
    def find_all_next(self, name=None, attrs={}, string=None, limit=None, **k): return _pick(self._after(), name, attrs, string, limit, k)
    def find_next_sibling(self, name=None, attrs={}, string=None, **k): return next(iter(self.find_next_siblings(name, attrs, string, 1, **k)), None)
    def find_next_siblings(self, name=None, attrs={}, string=None, limit=None, **k): return _pick(self.next_siblings, name, attrs, string, limit, k)
    def find_previous_sibling(self, name=None, attrs={}, string=None, **k): return next(iter(_pick(self.previous_siblings, name, attrs, string, 1, k)), None)
    def find_parent(self, name=None, attrs={}, **k): return next(iter(self.find_parents(name, attrs, 1, **k)), None)
    def find_parents(self, name=None, attrs={}, limit=None, **k): return _pick(self.parents, name, attrs, None, limit, k)
    def extract(self):
        if self.parent is not None: i = self._ix(); del self.parent.contents[i]; self.parent = None
        return self
    decompose = extract
    def replace_with(self, *n): p = self.parent; i = self._ix(); n = [x if isinstance(x, PageElement) else NavigableString(x) for x in n]; p.contents[i:i + 1] = n; [setattr(x, "parent", p) for x in n]; self.parent = None; return self
class NavigableString(str, PageElement):
    name = None
    @property
    def string(self): return self
    @property
    def text(self): return str(self)
    def get_text(self, separator="", strip=False): return self.strip() if strip else str(self)
    def _out(self): return _esc(str(self))
class Comment(NavigableString):
    def _out(self): return f"<!--{str(self)}-->"
class Doctype(NavigableString):
    def _out(self): return f"<!{str(self)}>"
class _Raw(NavigableString):
    def _out(self): return str(self)
Script = Stylesheet = _Raw; CData = _Raw
class ResultSet(list):
    def __getattr__(self, k): raise AttributeError(f"ResultSet object has no attribute '{k}'. You're probably treating a list of elements like a single element. Did you call find_all() when you meant to call find()?")
def _fit(v, w):
    if w is True: return v is not None
    if w is None: return v is None
    if callable(w) and not isinstance(w, type): return bool(w(v))
    if hasattr(w, "search"): return v is not None and any(w.search(x) for x in (v if isinstance(v, list) else [v]))
    if isinstance(w, (list, tuple, set)): return any(_fit(v, x) for x in w)
    if v is None: return False
    w = str(w); return w in v or w == " ".join(v) if isinstance(v, list) else v == w
def _pick(it, name, attrs, string, limit, k):
    if isinstance(attrs, (str, list)) or hasattr(attrs, "search"): attrs = {"class": attrs}
    A = dict(attrs); string = k.pop("text", string); A.update({("class" if a == "class_" else a): v for a, v in k.items()}); o = ResultSet()
    for x in it:
        if isinstance(x, Tag):
            if string is not None and name is None and not A: continue
            if name is not None and not (name(x) if callable(name) and not isinstance(name, type) and not hasattr(name, "search") else _fit(x.name, name)): continue
            if not all(_fit(x.attrs.get(a), v) for a, v in A.items()): continue
            if string is not None and not (x.string is not None and _fit(str(x.string), string)): continue
        else:
            if string is None or name is not None or A or isinstance(x, Doctype): continue
            if not _fit(x if callable(string) else str(x), string): continue
        o.append(x)
        if limit and len(o) >= limit: break
    return o
class Tag(PageElement):
    def __init__(self, name, attrs=None): self.__dict__.update(name=name, attrs=attrs if attrs is not None else {}, contents=[], parent=None)
    def __getattr__(self, k):
        if k.startswith("__"): raise AttributeError(k)
        return self.find(k)
    def __getitem__(self, k): return self.attrs[k]
    def __setitem__(self, k, v): self.attrs[k] = v
    def __delitem__(self, k): self.attrs.pop(k, None)
    def __contains__(self, x): return x in self.contents
    def __iter__(self): return iter(self.contents)
    def __len__(self): return len(self.contents)
    def __bool__(self): return True
    def __eq__(self, o): return self is o
    def __hash__(self): return id(self)
    def __call__(self, *a, **k): return self.find_all(*a, **k)
    def get(self, k, d=None): return self.attrs.get(k, d)
    def has_attr(self, k): return k in self.attrs
    def append(self, x): x = x if isinstance(x, PageElement) else NavigableString(x); x.parent = self; self.contents.append(x)
    @property
    def children(self): return iter(self.contents)
    @property
    def descendants(self):
        for x in self.contents:
            yield x
            if isinstance(x, Tag): yield from x.descendants
    @property
    def string(self):
        if len(self.contents) != 1: return None
        x = self.contents[0]; return x.string if isinstance(x, Tag) else x
    @string.setter
    def string(self, v): self.contents[:] = []; self.append(v)
    @property
    def strings(self): return (x for x in self.descendants if type(x) is NavigableString or (type(x) is _Raw and x.parent is self))
    @property
    def stripped_strings(self): return (y for y in (x.strip() for x in self.strings) if y)
    def get_text(self, separator="", strip=False): return separator.join(self.stripped_strings if strip else (str(x) for x in self.strings))
    text = property(get_text); getText = get_text
    def find(self, name=None, attrs={}, recursive=True, string=None, **k): return next(iter(self.find_all(name, attrs, recursive, string, 1, **k)), None)
    def find_all(self, name=None, attrs={}, recursive=True, string=None, limit=None, **k): return _pick(self.descendants if recursive else self.children, name, attrs, string, limit, k)
    findAll = find_all; findChildren = find_all; findChild = find
    def select(self, sel, limit=None): return _select(self, sel, limit)
    def select_one(self, sel): return next(iter(_select(self, sel, 1)), None)
    def _head(self): return "<" + self.name + "".join(f' {k}="{_esc(" ".join(v) if isinstance(v, list) else v, True)}"' for k, v in self.attrs.items()) + ("/>" if self.name in _VOID else ">")
    def _out(self): return self._head() + ("" if self.name in _VOID else "".join(x._out() for x in self.contents) + f"</{self.name}>")
    def decode(self, *a, **k): return self._out()
    def encode(self, e="utf-8", *a): return self._out().encode(e)
    def decode_contents(self): return "".join(x._out() for x in self.contents)
    def __str__(self): return self._out()
    __repr__ = __str__
    def _pretty(self, n, o):
        p = " " * n
        if self.name != "[document]": o.append(p + self._head()); n += 1
        for x in self.contents:
            if isinstance(x, Tag): x._pretty(n, o)
            elif x.strip(): o.append(" " * n + x._out().strip())
        if self.name != "[document]" and self.name not in _VOID: o.append(p + f"</{self.name}>")
    def prettify(self, *a, **k): o = []; self._pretty(0, o); return "\n".join(o) + "\n"
class BeautifulSoup(Tag):
    def __init__(self, markup="", features=None, *a, **k):
        super().__init__("[document]"); m = markup.read() if hasattr(markup, "read") else markup; m = m.decode("utf-8", "replace") if isinstance(m, bytes) else m; st = [self]; self.__dict__["original_encoding"] = None
        for t, v, A in _soup.tokens(m):
            if t == "s":
                x = Tag(v, {}); [x.attrs.__setitem__(a, b.split() if a in ("class", "rel", "rev", "headers", "accesskey") else b) for a, b in A if a not in x.attrs]; x.parent = st[-1]; st[-1].contents.append(x); st.append(x)
            elif t == "e":
                for i in range(len(st) - 1, 0, -1):
                    if st[i].name == v: del st[i:]; break
            else: x = (Comment if t == "c" else Doctype if t == "d" else _Raw if st[-1].name in ("script", "style") else NavigableString)(v); x.parent = st[-1]; st[-1].contents.append(x)
    def _out(self): return "".join(x._out() for x in self.contents)
    def new_tag(self, name, attrs={}, **k): return Tag(name, {**attrs, **k})
class SelectorSyntaxError(Exception): pass
_TOK = _re.compile(r'\s*([>+~,])\s*|(\s+)|([\w-]+|\*)|#([\w-]+)|\.([\w-]+)|\[\s*([\w:-]+)\s*(?:([~|^$*]?=)\s*("[^"]*"|\'[^\']*\'|[^\]\s]+)\s*)?\]|:([\w-]+)(?:\(((?:[^()]|\([^)]*\))*)\))?')
def _parse(sel):
    G = []; cur = []; one = []; comb = " "; p = 0; sel = sel.strip()
    while p < len(sel):
        m = _TOK.match(sel, p)
        if not m or m.end() == p: raise SelectorSyntaxError(f"Invalid character {sel[p]!r} position {p}\n  line 1:\n{sel}\n{' ' * p}^")
        p = m.end(); c, sp, tag, i, cl, a, op, v, ps, arg = m.groups()
        if c or sp:
            if one: cur.append((comb, one)); one = []
            if c == ",": G.append(cur); cur = []; comb = " "
            else: comb = c or " "
        elif tag: one.append(("tag", tag))
        elif i: one.append(("id", i))
        elif cl: one.append(("class", cl))
        elif a: one.append(("attr", a, op, v.strip("\"'") if v else None))
        else: one.append(("pseudo", ps, arg))
    if one: cur.append((comb, one))
    G.append(cur); return G
def _nth(a, i):
    a = a.replace(" ", "").lower(); a = {"odd": "2n+1", "even": "2n"}.get(a, a)
    if "n" not in a: return i == int(a)
    x, _, b = a.partition("n"); x = int(x + "1" if x in ("", "-", "+") else x); b = int(b or 0); return (i - b) == 0 if x == 0 else (i - b) % x == 0 and (i - b) // x >= 0
def _is(x, one):
    for t in one:
        k = t[0]
        if k == "tag" and t[1] not in ("*", x.name): return False
        if k == "id" and x.attrs.get("id") != t[1]: return False
        if k == "class" and t[1] not in (x.attrs.get("class") or []): return False
        if k == "attr":
            v = x.attrs.get(t[1])
            if v is None: return False
            v = " ".join(v) if isinstance(v, list) else v; o, w = t[2], t[3]
            if o and not {"=": v == w, "~=": w in v.split(), "^=": v.startswith(w), "$=": v.endswith(w), "*=": w in v, "|=": v == w or v.startswith(w + "-")}[o]: return False
        if k == "pseudo":
            S = [y for y in x.parent.contents if isinstance(y, Tag)] if x.parent else [x]; T = [y for y in S if y.name == x.name]; p, a = t[1], t[2]
            if p == "first-child": ok = S[0] is x
            elif p == "last-child": ok = S[-1] is x
            elif p == "nth-child": ok = _nth(a, [y is x for y in S].index(True) + 1)
            elif p == "nth-of-type": ok = _nth(a, [y is x for y in T].index(True) + 1)
            elif p == "first-of-type": ok = T[0] is x
            elif p == "last-of-type": ok = T[-1] is x
            elif p == "not": ok = not any(_is(x, g[-1][1]) for g in _parse(a))
            elif p == "has": ok = bool(_select(x, a, 1))
            elif p in ("-soup-contains", "contains"): ok = a.strip("\"'") in x.get_text()
            elif p == "checked": ok = "checked" in x.attrs
            elif p == "empty": ok = not x.contents
            else: raise SelectorSyntaxError(f"':{p}' was detected as a pseudo-class and is either unsupported or invalid.")
            if not ok: return False
    return True
def _match(x, g, root):
    c, one = g[-1]
    if not _is(x, one): return False
    if len(g) == 1: return True
    rest = g[:-1]
    if c == ">": return x.parent is not None and x.parent.name != "[document]" and _match(x.parent, rest, root)
    if c == " ": return any(p.name != "[document]" and _match(p, rest, root) for p in x.parents)
    L = [y for y in x.previous_siblings if isinstance(y, Tag)]
    return bool(L) and _match(L[0], rest, root) if c == "+" else any(_match(y, rest, root) for y in L)
def _select(root, sel, limit):
    G = _parse(sel); o = ResultSet()
    for x in root.descendants:
        if isinstance(x, Tag) and any(_match(x, g, root) for g in G):
            o.append(x)
            if limit and len(o) >= limit: break
    return o
`;function te(){Object.assign(k,U,{requests:{py:W},bs4:{py:$},urllib3:{py:H},"urllib3.exceptions":{py:`from requests import InsecureRequestWarning
`}});for(let e of["exceptions","auth","adapters","cookies","utils","structures","packages"])k["requests."+e]={py:G(e)};k["requests.packages.urllib3"]={py:H},k["requests.packages.urllib3.exceptions"]={py:`from requests import InsecureRequestWarning
`}}export{te as install,z as tokens};
