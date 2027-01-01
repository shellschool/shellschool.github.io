import{a as ne,y as fe}from"/tracks/web/assets/chunk.7XQMBKQ3.65b309.js";import{a as le}from"/tracks/web/assets/chunk.WW4NHHEW.65b309.js";import{f as _e}from"/tracks/web/assets/chunk.XOXQS5Y3.65b309.js";import{b as B,c as ie}from"/tracks/web/assets/chunk.4JWL5EMO.65b309.js";import{e as W,i as Q,k as oe,q as N}from"/tracks/web/assets/chunk.3C2EZ432.65b309.js";import{i as Y}from"/tracks/web/assets/chunk.Y4ITPHDR.65b309.js";import{G as j,I as x,J as z,K as D,L as Z,N as w}from"/tracks/web/assets/chunk.TJSQ5XWU.65b309.js";import{E as R,F as k,I as U,M as G,N as $,O as S,P as M,Qa as H,T as O,Y as V,va as ae}from"/tracks/web/assets/chunk.WKEHEIG5.65b309.js";import{c as re}from"/tracks/web/assets/chunk.6YC42JUH.65b309.js";import{l as te}from"/tracks/web/assets/chunk.3CPWNDZ4.65b309.js";var g={};g.markupsafe=String.raw`
class Markup(str):
    def __new__(cls, base="", encoding=None, errors="strict"):
        if hasattr(base, "__html__"): base = base.__html__()
        return str.__new__(cls, base)
    def __html__(self): return self
    def __add__(self, o): return Markup(str.__add__(self, str(escape(o))))
    def __radd__(self, o): return Markup(str.__add__(str(escape(o)), str(self)))
    def __mod__(self, a):
        a = tuple(escape(x) if isinstance(x, str) else x for x in a) if isinstance(a, tuple) else {k: escape(v) if isinstance(v, str) else v for k, v in a.items()} if isinstance(a, dict) else escape(a) if isinstance(a, str) else a
        return Markup(str.__mod__(self, a))
    def format(self, *a, **k): return Markup(str.format(self, *[escape(x) for x in a], **{n: escape(v) for n, v in k.items()}))
    def join(self, L): return Markup(str.join(self, [str(escape(x)) for x in L]))
    def unescape(self): return str(self).replace("&lt;", "<").replace("&gt;", ">").replace("&#34;", '"').replace("&#39;", "'").replace("&amp;", "&")
def escape(s):
    if hasattr(s, "__html__"): return Markup(s.__html__())
    return Markup(str(s).replace("&", "&amp;").replace(">", "&gt;").replace("<", "&lt;").replace("'", "&#39;").replace('"', "&#34;"))
def escape_silent(s): return Markup() if s is None else escape(s)
`;g["psycopg.sql"]=String.raw`
"""SQL that is put together from parts: names and values each get the right quotes"""
import re as _re
def _parse(t):
    pre = ""; i = 0
    while i < len(t):
        c = t[i]
        if t[i:i + 2] in ("{{", "}}"): pre += c; i += 2; continue
        if c == "{":
            m = _re.match(r"\{(\w*)(?:!(\w))?(?::([^}]*))?\}", t[i:])
            if not m: raise ValueError("Single '{' encountered in format string")
            yield pre, m.group(1), m.group(3), m.group(2); pre = ""; i += m.end(); continue
        if c == "}": raise ValueError("Single '}' encountered in format string")
        pre += c; i += 1
    if pre: yield pre, None, None, None
class Composable:
    def __init__(self, obj): self._obj = obj; self._text = ""; self._plain = ""
    def as_string(self, context=None): return self._text
    def as_bytes(self, context=None): return self._text.encode()
    def __repr__(self): return f"{type(self).__name__}({self._obj!r})"
    def __str__(self): return repr(self)
    def __eq__(self, o): return type(self) is type(o) and self._obj == o._obj
    def __hash__(self): return hash(str(self._obj))
    def __add__(self, o):
        if not isinstance(o, Composable): return NotImplemented
        return Composed((self._obj if isinstance(self, Composed) else [self]) + (o._obj if isinstance(o, Composed) else [o]))
    def __mul__(self, n): return Composed([self] * n)
class Composed(Composable):
    def __init__(self, seq): L = [x if isinstance(x, Composable) else Literal(x) for x in seq]; self._obj = L; self._text = "".join([x._text for x in L]); self._plain = "".join([x._plain for x in L])
    def join(self, joiner): return (SQL(joiner) if isinstance(joiner, str) else joiner).join(self._obj)
    def __iter__(self): return iter(self._obj)
class SQL(Composable):
    def __init__(self, obj):
        if not isinstance(obj, str): raise TypeError(f"SQL values must be strings, got {obj!r} instead")
        self._obj = obj; self._text = obj; self._plain = obj
    def format(self, *args, **kwargs):
        out = []; auto = 0
        for pre, name, spec, conv in _parse(self._obj):
            if spec: raise ValueError("no format specification supported by SQL")
            if conv: raise ValueError("no format conversion supported by SQL")
            if pre: out.append(SQL(pre))
            if name is None: continue
            if name.isdigit():
                if auto: raise ValueError("cannot switch from automatic field numbering to manual")
                out.append(args[int(name)]); auto = None
            elif not name:
                if auto is None: raise ValueError("cannot switch from manual field numbering to automatic")
                out.append(args[auto]); auto += 1
            else: out.append(kwargs[name])
        return Composed(out)
    def join(self, seq):
        out = []
        for x in seq:
            if out: out.append(self)
            out.append(x)
        return Composed(out)
class Identifier(Composable):
    def __init__(self, *strings):
        if not strings: raise TypeError("Identifier cannot be empty")
        for x in strings:
            if not isinstance(x, str): raise TypeError("SQL identifier parts must be strings")
        self._obj = strings; self._text = self._plain = ".".join(['"' + x.replace('"', '""') + '"' for x in strings])
    def __repr__(self): return f"Identifier({', '.join([repr(x) for x in self._obj])})"
class Literal(Composable):
    def __init__(self, obj):
        self._obj = obj; self._plain = "?"
        if obj is None: self._text = "NULL"
        elif isinstance(obj, bool): self._text = "true" if obj else "false"
        elif isinstance(obj, (int, float)): self._text = str(obj) if obj >= 0 else f" {obj}"
        else: t = str(obj).replace("'", "''"); self._text = " E'" + t.replace("\\", "\\\\") + "'" if "\\" in t else "'" + t + "'"
class Placeholder(Composable):
    def __init__(self, name="", format="s"): self._obj = name; self._text = self._plain = f"%({name}){format}" if name else f"%{format}"
    def __repr__(self): return f"Placeholder({self._obj!r})" if self._obj else "Placeholder()"
NULL = SQL("NULL"); DEFAULT = SQL("DEFAULT")
def quote(obj, context=None): return Literal(obj).as_string()
`;g.decimal=String.raw`
"""Decimal numbers for money: the part of the real module that a small application needs"""
import re as _re
ROUND_HALF_UP = "ROUND_HALF_UP"; ROUND_HALF_EVEN = "ROUND_HALF_EVEN"; ROUND_DOWN = "ROUND_DOWN"; ROUND_UP = "ROUND_UP"
class DecimalException(ArithmeticError): pass
class InvalidOperation(DecimalException): pass
class DivisionByZero(DecimalException, ZeroDivisionError): pass
_PAT = _re.compile(r"\s*([-+]?)(?:(\d[\d_]*)?(?:\.(\d*))?(?:[eE]([-+]?\d+))?|(inf(?:inity)?|s?nan))\s*$", _re.I)
def _bad(): return InvalidOperation([type("ConversionSyntax", (), {"__repr__": lambda s: "<class 'decimal.ConversionSyntax'>"})()])
class Decimal:
    def __new__(cls, value="0"):
        s = object.__new__(cls); s._k = None
        if isinstance(value, Decimal): s._n, s._e, s._k = value._n, value._e, value._k; return s
        if isinstance(value, bool) or isinstance(value, int): s._n = int(value); s._e = 0; return s
        if isinstance(value, float):
            a, b = value.as_integer_ratio(); k = 0
            while b % 2 == 0: b //= 2; k += 1
            s._n = a * 5 ** k; s._e = -k; return s
        if not isinstance(value, str): raise TypeError(f"conversion from {type(value).__name__} to Decimal is not supported")
        m = _PAT.match(value)
        if not m or (m.group(2) is None and not m.group(3) and not m.group(5)): raise _bad()
        g = -1 if m.group(1) == "-" else 1
        if m.group(5): s._k = "nan" if "n" == m.group(5).lower()[-1] and "nan" in m.group(5).lower() else "inf"; s._n = g; s._e = 0; return s
        w = (m.group(2) or "").replace("_", ""); f = m.group(3) or ""; s._n = g * int(w + f or "0"); s._e = int(m.group(4) or 0) - len(f); return s
    def is_finite(self): return self._k is None
    def is_nan(self): return self._k == "nan"
    def is_infinite(self): return self._k == "inf"
    def is_signed(self): return self._n < 0
    def _of(o): return o if isinstance(o, Decimal) else Decimal(o) if isinstance(o, int) else None
    def _pair(a, b): e = min(a._e, b._e); return a._n * 10 ** (a._e - e), b._n * 10 ** (b._e - e), e
    def _make(n, e): d = Decimal(0); d._n = n; d._e = e; return d
    def _fin(self, o):
        if self._k or o._k: raise InvalidOperation([InvalidOperation])
    def __add__(self, o):
        o = Decimal._of(o)
        if o is None: return NotImplemented
        self._fin(o); a, b, e = Decimal._pair(self, o); return Decimal._make(a + b, e)
    __radd__ = __add__
    def __neg__(self): return Decimal._make(-self._n, self._e)
    def __abs__(self): return Decimal._make(abs(self._n), self._e)
    def __sub__(self, o):
        o = Decimal._of(o); return NotImplemented if o is None else self + (-o)
    def __rsub__(self, o):
        o = Decimal._of(o); return NotImplemented if o is None else o + (-self)
    def __mul__(self, o):
        o = Decimal._of(o)
        if o is None: return NotImplemented
        self._fin(o); return Decimal._make(self._n * o._n, self._e + o._e)
    __rmul__ = __mul__
    def __truediv__(self, o):
        o = Decimal._of(o)
        if o is None: return NotImplemented
        self._fin(o)
        if o._n == 0: raise DivisionByZero([DivisionByZero])
        g = -1 if (self._n < 0) != (o._n < 0) else 1; k = 28 + len(str(abs(o._n))); a = abs(self._n) * 10 ** k; q, r = divmod(a, abs(o._n)); e = self._e - o._e - k; x = len(str(q)) - 28
        if x > 0: q2, r2 = divmod(q, 10 ** x); q = q2 + (1 if r2 * 2 > 10 ** x or (r2 * 2 == 10 ** x and (r or q2 % 2)) else 0); e += x
        w = self._e - o._e
        while q % 10 == 0 and q and e < w: q //= 10; e += 1
        return Decimal._make(g * q, e)
    def __rtruediv__(self, o): return Decimal(o) / self
    def __pow__(self, n): return Decimal._make(self._n ** n, self._e * n)
    def _cmp(self, o, eq=False):
        if isinstance(o, float): o = Decimal(o)
        o = Decimal._of(o)
        if o is None: return None
        if self._k == "nan" or o._k == "nan":
            if eq: return 2
            raise InvalidOperation([InvalidOperation])
        if self._k or o._k: a = self._n * (10 ** 9 if self._k else 0); b = o._n * (10 ** 9 if o._k else 0); return (a > b) - (a < b)
        a, b, _ = Decimal._pair(self, o); return (a > b) - (a < b)
    def __eq__(self, o): c = self._cmp(o, True); return NotImplemented if c is None else c == 0
    def __lt__(self, o): c = self._cmp(o); return NotImplemented if c is None else c < 0
    def __le__(self, o): c = self._cmp(o); return NotImplemented if c is None else c <= 0
    def __gt__(self, o): c = self._cmp(o); return NotImplemented if c is None else c > 0
    def __ge__(self, o): c = self._cmp(o); return NotImplemented if c is None else c >= 0
    def __hash__(self): return hash(str(self.normalize())) if self._k is None else hash(self._k)
    def __bool__(self): return self._k is not None or self._n != 0
    def __int__(self): return int(self._n * 10 ** self._e) if self._e >= 0 else (abs(self._n) // 10 ** -self._e) * (-1 if self._n < 0 else 1)
    def __float__(self): return float(str(self))
    def normalize(self):
        n, e = self._n, self._e
        while n and n % 10 == 0: n //= 10; e += 1
        return Decimal._make(n, e if n else 0)
    def quantize(self, exp, rounding=ROUND_HALF_EVEN):
        if self._k: raise InvalidOperation([InvalidOperation])
        d = exp._e - self._e
        if d <= 0: return Decimal._make(self._n * 10 ** -d, exp._e)
        q, r = divmod(abs(self._n), 10 ** d); h = r * 2 - 10 ** d; up = r and (rounding == ROUND_UP or (rounding != ROUND_DOWN and (h > 0 or (h == 0 and (rounding == ROUND_HALF_UP or q % 2)))))
        return Decimal._make((q + (1 if up else 0)) * (-1 if self._n < 0 else 1), exp._e)
    def __round__(self, n=None): return int(self.quantize(Decimal(1))) if n is None else self.quantize(Decimal._make(1, -n))
    def as_tuple(self): return (int(self._n < 0), tuple(int(c) for c in str(abs(self._n))), self._e)
    def __str__(self):
        g = "-" if self._n < 0 else ""
        if self._k: return "NaN" if self._k == "nan" else g + "Infinity"
        d = str(abs(self._n)); x = self._e + len(d)
        if self._e <= 0 and x > -6:
            if self._e == 0: return g + d
            return g + (d[:x] + "." + d[x:] if x > 0 else "0." + "0" * -x + d)
        return g + d[0] + ("." + d[1:] if len(d) > 1 else "") + f"E{x - 1:+d}"
    def __repr__(self): return f"Decimal('{self}')"
    def __format__(self, spec):
        m = _re.match(r"(,?)\.(\d+)f$", spec)
        if m: s = str(self.quantize(Decimal._make(1, -int(m.group(2))))); a, _, b = s.partition("."); return (f"{int(a):,}" if m.group(1) else a) + ("." + b if b else "")
        return format(str(self), spec) if spec else str(self)
`;g.werkzeug=`__version__ = "3.1.9"
`;g["werkzeug.exceptions"]=String.raw`
class HTTPException(Exception):
    code = None; description = None; name = "Unknown Error"
    def __init__(self, description=None, response=None):
        super().__init__()
        if description is not None: self.description = description
        self.response = response
    def get_response(self, environ=None):
        from flask import Response
        if self.response is not None: return self.response
        r = Response(self.get_body(), self.code)
        for k, v in self.get_headers(): r.headers[k] = v
        return r
    def get_headers(self): return []
    def get_body(self, environ=None):
        from markupsafe import escape
        d = "" if self.description is None else self.description if hasattr(self.description, "__html__") else escape(self.description)
        return f"<!doctype html>\n<html lang=en>\n<title>{self.code} {self.name}</title>\n<h1>{self.name}</h1>\n<p>{d}</p>\n"
    def __str__(self): return f"{self.code if self.code is not None else '???'} {self.name}: {self.description}"
    def __repr__(self): return f"<{type(self).__name__} '{self.code if self.code is not None else '???'}: {self.name}'>"
default_exceptions = {}
def _new(cls, code, name, description, base=HTTPException):
    c = type(cls, (base,), {"code": code, "name": name, "description": description, "__module__": "werkzeug.exceptions"}); globals()[cls] = c; default_exceptions[code] = c; return c
_new("BadRequest", 400, "Bad Request", "The browser (or proxy) sent a request that this server could not understand.")
_new("Unauthorized", 401, "Unauthorized", "The server could not verify that you are authorized to access the URL requested. You either supplied the wrong credentials (e.g. a bad password), or your browser doesn't understand how to supply the credentials required.")
_new("Forbidden", 403, "Forbidden", "You don't have the permission to access the requested resource. It is either read-protected or not readable by the server.")
_new("NotFound", 404, "Not Found", "The requested URL was not found on the server. If you entered the URL manually please check your spelling and try again.")
_new("MethodNotAllowed", 405, "Method Not Allowed", "The method is not allowed for the requested URL.")
_new("Conflict", 409, "Conflict", "A conflict happened while processing the request. The resource might have been modified while the request was being processed.")
_new("Gone", 410, "Gone", "The requested URL is no longer available on this server and there is no forwarding address. If you followed a link from a foreign page, please contact the author of this page.")
_new("RequestEntityTooLarge", 413, "Request Entity Too Large", "The data value transmitted exceeds the capacity limit.")
_new("UnsupportedMediaType", 415, "Unsupported Media Type", "The server does not support the media type transmitted in the request.")
_new("UnprocessableEntity", 422, "Unprocessable Entity", "The request was well-formed but was unable to be followed due to semantic errors.")
_new("TooManyRequests", 429, "Too Many Requests", "This user has exceeded an allotted request count. Try again later.")
_new("InternalServerError", 500, "Internal Server Error", "The server encountered an internal error and was unable to complete your request. Either the server is overloaded or there is an error in the application.")
_new("NotImplemented", 501, "Not Implemented", "The server does not support the action requested by the browser.")
_new("BadGateway", 502, "Bad Gateway", "The proxy server received an invalid response from an upstream server.")
_new("ServiceUnavailable", 503, "Service Unavailable", "The server is temporarily unable to service your request due to maintenance downtime or capacity problems. Please try again later.")
class BadRequestKeyError(default_exceptions[400], KeyError):
    def __init__(self, arg=None): default_exceptions[400].__init__(self); self.args = (arg,)
def abort(code, *a, **k):
    from flask import Response
    if isinstance(code, Response): raise HTTPException(response=code)
    if code not in default_exceptions: raise LookupError(f"no exception for {code!r}")
    raise default_exceptions[code](*a, **k)
`;g["werkzeug.utils"]=String.raw`
import re as _re, os as _os, unicodedata_ as _u
from flask import redirect
def secure_filename(filename):
    filename = _u.ascii(filename)
    for sep in ("/",): filename = filename.replace(sep, " ")
    return str(_re.sub(r"[^A-Za-z0-9_.-]", "", "_".join(filename.split()))).strip("._")
def safe_join(directory, *paths):
    parts = [directory or "."]
    for p in paths:
        if p != "": p = _os.path.normpath(p)
        if _os.path.isabs(p) or p.startswith("/") or p == ".." or p.startswith("../"): return None
        parts.append(p)
    return _os.path.join(*parts)
`;g["werkzeug.middleware"]="";g["werkzeug.middleware.proxy_fix"]=String.raw`
class ProxyFix:
    def __init__(self, app, x_for=1, x_proto=1, x_host=0, x_port=0, x_prefix=0): self.app = app; self.x_for = x_for; self.x_proto = x_proto
`;g["werkzeug.security"]=String.raw`
import hashlib as _h, hmac as _m, secrets as _s
from werkzeug.utils import safe_join
SALT_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; DEFAULT_PBKDF2_ITERATIONS = 1_000_000
def gen_salt(length):
    if length <= 0: raise ValueError("Salt length must be at least 1.")
    return "".join(_s.choice(SALT_CHARS) for _ in range(length))
def _hash(method, salt, password):
    method, *args = method.split(":"); salt = salt.encode(); password = password.encode()
    if method == "scrypt":
        if not args: n, r, p = 2**15, 8, 1
        else:
            try: n, r, p = map(int, args)
            except ValueError: raise ValueError("'scrypt' takes 3 arguments.") from None
        return _h.scrypt(password, salt=salt, n=n, r=r, p=p, maxmem=132 * n * r * p).hex(), f"scrypt:{n}:{r}:{p}"
    if method == "pbkdf2":
        name = args[0] if args else "sha256"; it = int(args[1]) if len(args) > 1 else DEFAULT_PBKDF2_ITERATIONS
        return _h.pbkdf2_hmac(name, password, salt, it).hex(), f"pbkdf2:{name}:{it}"
    raise ValueError(f"Invalid hash method '{method}'.")
def generate_password_hash(password, method="scrypt", salt_length=16):
    salt = gen_salt(salt_length); h, m = _hash(method, salt, password); return f"{m}\${salt}\${h}"
def check_password_hash(pwhash, password):
    try: method, salt, hashval = pwhash.split("$", 2)
    except ValueError: return False
    return _m.compare_digest(_hash(method, salt, password)[0], hashval)
`.replaceAll("\\$","$");g.itsdangerous=String.raw`
import base64 as _b, hmac as _m, hashlib as _h, json as _j, time as _t, zlib as _z
class BadData(Exception):
    def __init__(self, message): super().__init__(message); self.message = message
class BadSignature(BadData): pass
class BadTimeSignature(BadSignature): pass
class SignatureExpired(BadTimeSignature): pass
def _e(b): return _b.urlsafe_b64encode(b).rstrip(b"=")
def _d(b):
    if isinstance(b, str): b = b.encode()
    return _b.urlsafe_b64decode(b + b"=" * (-len(b) % 4))
class URLSafeTimedSerializer:
    def __init__(self, secret_key, salt=b"itsdangerous", serializer=None, signer_kwargs=None):
        self.key = secret_key.encode() if isinstance(secret_key, str) else secret_key; self.salt = salt.encode() if isinstance(salt, str) else salt; self.kw = signer_kwargs or {}
    def _sign(self, v):
        if self.kw.get("key_derivation") == "hmac": k = _m.new(self.key, self.salt, _h.sha1).digest()
        else: k = _h.sha1(self.salt + b"signer" + self.key).digest()
        return _e(_m.new(k, v, _h.sha1).digest())
    def dumps(self, obj):
        raw = _j.dumps(obj, separators=(",", ":"), sort_keys=True).encode(); z = _z.compress(raw); p = b"." + _e(z) if len(z) < len(raw) - 1 else _e(raw)
        n = int(_t.time()); v = p + b"." + _e(n.to_bytes((n.bit_length() + 7) // 8, "big")); return (v + b"." + self._sign(v)).decode()
    def loads(self, s, max_age=None):
        s = s.encode() if isinstance(s, str) else s
        if b"." not in s: raise BadSignature("No b'.' found in value")
        v, sig = s.rsplit(b".", 1)
        if not _m.compare_digest(self._sign(v), sig): raise BadSignature(f"Signature {sig!r} does not match")
        p, ts = v.rsplit(b".", 1); age = int(_t.time()) - int.from_bytes(_d(ts), "big")
        if max_age is not None and age > max_age: raise SignatureExpired(f"Signature age {age} > {max_age} seconds")
        try: return _j.loads(_z.decompress(_d(p[1:])) if p[:1] == b"." else _d(p))
        except Exception as e: raise BadData("Could not load the payload") from e
class URLSafeSerializer(URLSafeTimedSerializer):
    def dumps(self, obj):
        raw = _j.dumps(obj, separators=(",", ":"), sort_keys=True).encode(); z = _z.compress(raw); p = b"." + _e(z) if len(z) < len(raw) - 1 else _e(raw)
        return (p + b"." + self._sign(p)).decode()
    def loads(self, s):
        s = s.encode() if isinstance(s, str) else s
        if b"." not in s: raise BadSignature("No b'.' found in value")
        p, sig = s.rsplit(b".", 1)
        if not _m.compare_digest(self._sign(p), sig): raise BadSignature(f"Signature {sig!r} does not match")
        try: return _j.loads(_z.decompress(_d(p[1:])) if p[:1] == b"." else _d(p))
        except Exception as e: raise BadData("Could not load the payload") from e
`;g.jinja2=String.raw`
import re as _re, json as _json
from markupsafe import Markup, escape
from urllib.parse import quote as _quote
class TemplateError(Exception):
    def __init__(self, message=None, lineno=None, name=None): super().__init__(message); self.message = message; self.lineno = lineno; self.name = name
class TemplateSyntaxError(TemplateError): pass
class TemplateNotFound(TemplateError): pass
class UndefinedError(TemplateError): pass
class Undefined:
    def __init__(self, hint=None): self.hint = hint
    def __str__(self): return ""
    def __bool__(self): return False
    def __iter__(self): return iter(())
    def __len__(self): return 0
    def __eq__(self, o): return isinstance(o, Undefined)
    def __hash__(self): return 0
_TAG = _re.compile(r"\{\{(-?)([\s\S]*?)(-?)\}\}|\{%([-+]?)([\s\S]*?)([-+]?)%\}|\{#([\s\S]*?)#\}")
_TOK = _re.compile(r"\s+|(?P<n>\d+\.\d+|\d+)|(?P<s>'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\")|(?P<w>[A-Za-z_]\w*)|(?P<o>==|!=|<=|>=|//|\*\*|[-+*/%~<>()\[\]{}.,:|=])|(?P<bad>.)")
class _Expr:
    def __init__(self, src, line, name): self.line = line; self.name = name; self.t = []; self.i = 0; self._lex(src); 
    def _lex(self, src):
        p = 0
        while p < len(src):
            m = _TOK.match(src, p); p = m.end(); k = m.lastgroup
            if k == "bad": self.fail(f"unexpected char {m.group()!r} at {p}")
            if k: self.t.append((k, m.group()))
        self.t.append(("e", ""))
    def fail(self, m): raise TemplateSyntaxError(m, self.line, self.name)
    def is_(self, *v): return self.t[self.i][1] in v and self.t[self.i][0] in ("o", "w")
    def take(self, *v):
        if self.is_(*v): self.i += 1; return self.t[self.i - 1][1]
        return None
    def need(self, v):
        if not self.take(v): self.fail(f"expected token {v!r}, got {self.t[self.i][1] or 'end of print statement'!r}")
    def word(self):
        k, v = self.t[self.i]
        if k != "w": self.fail("expected a name")
        self.i += 1; return v
    def full(self):
        a = self.cond()
        if self.take(","):
            L = [a]
            while self.t[self.i][0] != "e": L.append(self.cond()); self.take(",")
            a = ("tuple", L)
        if self.t[self.i][0] != "e": self.fail(f"expected token 'end of statement block', got {self.t[self.i][1]!r}")
        return a
    def cond(self):
        a = self.or_()
        if self.take("if"):
            c = self.or_(); b = self.cond() if self.take("else") else None; return ("if", c, a, b)
        return a
    def or_(self):
        a = self.and_()
        while self.take("or"): a = ("or", a, self.and_())
        return a
    def and_(self):
        a = self.not_()
        while self.take("and"): a = ("and", a, self.not_())
        return a
    def not_(self): return ("not", self.not_()) if self.take("not") else self.cmp()
    def cmp(self):
        a = self.add(); 
        while True:
            o = self.take("==", "!=", "<", ">", "<=", ">=", "in")
            if not o and self.is_("not") and self.t[self.i + 1][1] == "in": self.i += 2; o = "not in"
            if o: a = ("bin", o, a, self.add()); continue
            return a
    def add(self):
        a = self.mul()
        while True:
            o = self.take("+", "-", "~")
            if not o: return a
            a = ("bin", o, a, self.mul())
    def mul(self):
        a = self.unary()
        while True:
            o = self.take("*", "/", "//", "%")
            if not o: return a
            a = ("bin", o, a, self.unary())
    def unary(self):
        if self.take("-"): return ("neg", self.unary())
        a = self.atom(); a = self.post(a)
        if self.take("is"):
            n = bool(self.take("not")); a = ("test", n, self.word(), a)
        return a
    def args(self):
        A = []; K = {}
        while not self.take(")"):
            if self.t[self.i][0] == "w" and self.t[self.i + 1][1] == "=": k = self.word(); self.i += 1; K[k] = self.cond()
            else: A.append(self.cond())
            if not self.is_(")"): self.need(",")
        return A, K
    def post(self, a):
        while True:
            if self.take("."): 
                k, v = self.t[self.i]; self.i += 1; a = ("get", a, ("lit", int(v) if k == "n" else v), True)
            elif self.take("["): b = self.cond(); self.need("]"); a = ("get", a, b, False)
            elif self.take("("): A, K = self.args(); a = ("call", a, A, K)
            elif self.take("|"):
                f = self.word(); A, K = self.args() if self.take("(") else ([], {})
                if f not in _FILTERS and f not in _MORE: self.fail(f"No filter named {f!r}.")
                a = ("filter", f, a, A, K)
            else: return a
    def atom(self):
        k, v = self.t[self.i]; self.i += 1
        if k == "n": return ("lit", float(v) if "." in v else int(v))
        if k == "s":
            s = v[1:-1]; return ("lit", _re.sub(r"\\(.)", lambda m: {"n": "\n", "t": "\t"}.get(m.group(1), m.group(1)), s))
        if k == "w":
            if v in ("true", "True"): return ("lit", True)
            if v in ("false", "False"): return ("lit", False)
            if v in ("none", "None"): return ("lit", None)
            return ("name", v)
        if v == "(":
            if self.take(")"): return ("tuple", [])
            a = self.cond()
            if self.is_(","):
                L = [a]
                while self.take(","):
                    if not self.is_(")"): L.append(self.cond())
                a = ("tuple", L)
            self.need(")"); return a
        if v == "[":
            L = []
            while not self.take("]"):
                L.append(self.cond())
                if not self.is_("]"): self.need(",")
            return ("list", L)
        if v == "{":
            L = []
            while not self.take("}"):
                a = self.cond(); self.need(":"); L.append((a, self.cond()))
                if not self.is_("}"): self.need(",")
            return ("dict", L)
        self.fail("Expected an expression, got 'end of print statement'" if k == "e" else f"unexpected {v!r}")
def _tojson(v, indent=None): return Markup(_json.dumps(v, sort_keys=True, indent=indent).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026").replace("'", "\\u0027"))
def _trunc(s, length=255, killwords=False, end="...", leeway=5):
    s = str(s)
    if len(s) <= length + leeway: return s
    r = s[:length - len(end)]; return (r if killwords else r.rsplit(" ", 1)[0]) + end
def _attr(o, k):
    if isinstance(o, Undefined): return Undefined(k)
    try: return o[k]
    except Exception: return getattr(o, str(k), Undefined(k))
def _replace(s, a, b): return s.replace(escape(a), escape(b)) if isinstance(s, Markup) else str(s).replace(str(a), str(b))
def _sort(v, reverse=False, attribute=None): return sorted(v, key=(lambda x: _attr(x, attribute)) if attribute else None, reverse=reverse)
def _join(v, d="", attribute=None):
    L = [_attr(x, attribute) if attribute else x for x in v]
    return escape(d).join(L) if any(isinstance(x, Markup) for x in L) else str(d).join(str(x) for x in L)
_FILTERS = {"safe": Markup, "escape": escape, "e": escape, "forceescape": lambda v: escape(str(v)), "upper": lambda v: v.upper(), "lower": lambda v: v.lower(), "title": lambda v: v.title(), "capitalize": lambda v: v.capitalize(), "trim": lambda v: v.strip(), "length": len, "count": len, "int": lambda v, d=0: int(v) if str(v).strip().lstrip("-").isdigit() else d, "float": float, "string": lambda v: v if isinstance(v, Markup) else str(v), "list": list, "first": lambda v: next(iter(v), Undefined()), "last": lambda v: list(v)[-1] if len(list(v)) else Undefined(), "reverse": lambda v: v[::-1], "abs": abs, "sum": lambda v, attribute=None: sum(_attr(x, attribute) if attribute else x for x in v), "round": lambda v, n=0: round(float(v), n), "sort": _sort, "join": _join, "replace": _replace, "truncate": _trunc, "tojson": _tojson, "urlencode": lambda v: "&".join(f"{_quote(str(a), safe='')}={_quote(str(b), safe='')}" for a, b in v.items()) if isinstance(v, dict) else _quote(str(v), safe="/"), "striptags": lambda v: _re.sub(r"\s+", " ", _re.sub(r"<[^>]*>", "", str(v))).strip(), "format": lambda s, *a: s % a, "default": None, "d": None, "items": lambda v: v.items()}
_MORE = {}
_TESTS = {"defined": lambda v: not isinstance(v, Undefined), "undefined": lambda v: isinstance(v, Undefined), "none": lambda v: v is None, "number": lambda v: isinstance(v, (int, float)), "string": lambda v: isinstance(v, str), "odd": lambda v: v % 2 == 1, "even": lambda v: v % 2 == 0, "true": lambda v: v is True, "false": lambda v: v is False, "mapping": lambda v: isinstance(v, dict), "iterable": lambda v: hasattr(v, "__iter__")}
_END = {"if": ("elif", "else", "endif"), "for": ("else", "endfor"), "block": ("endblock",), "filter": ("endfilter",)}
class _Parser:
    def __init__(self, src, name): self.name = name; self.blocks = {}; self.parent = None; self.parts = self.split(src); self.i = 0; self.nodes = self.body(())
    def split(self, src):
        out = []; p = 0; strip = False; line = 1
        for m in _TAG.finditer(src):
            t = src[p:m.start()]; kind = "var" if m.group(2) is not None else "tag" if m.group(5) is not None else "note"
            if strip: t = t.lstrip()
            if (m.group(1) or m.group(4) or "") == "-": t = t.rstrip()
            line += src.count("\n", p, m.start())
            if t: out.append(("text", t, line))
            if kind != "note": out.append((kind, (m.group(2) if kind == "var" else m.group(5)).strip(), line))
            strip = (m.group(3) or m.group(6) or "") == "-"; line += src.count("\n", m.start(), m.end()); p = m.end()
            if kind == "tag" and src[p:p + 1] == "\n" and not strip: line += 1; p += 1; out.append(("text", "\n", line))
        t = src[p:]; t = t.lstrip() if strip else t
        if t.endswith("\n"): t = t[:-1]
        if "{{" in t or "{%" in t: raise TemplateSyntaxError("unexpected end of template", line, self.name)
        if t: out.append(("text", t, line))
        return out
    def body(self, stop):
        out = []
        while self.i < len(self.parts):
            k, v, ln = self.parts[self.i]; self.i += 1
            if k == "text": out.append(("text", v))
            elif k == "var": out.append(("print", _Expr(v, ln, self.name).full(), ln))
            else:
                w, _, rest = v.partition(" "); rest = rest.strip()
                if w in stop: self.last = (w, rest, ln); return out
                E = lambda s: _Expr(s, ln, self.name).full()
                if w == "if":
                    arms = []; c = E(rest)
                    while True:
                        b = self.body(_END["if"]); arms.append((c, b)); w2, r2, l2 = self.last
                        if w2 == "elif": c = _Expr(r2, l2, self.name).full()
                        elif w2 == "else": arms.append((("lit", True), self.body(("endif",)))); break
                        else: break
                    out.append(("ifs", arms))
                elif w == "for":
                    m = _re.match(r"([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s+in\s+(.*)$", rest, _re.S)
                    if not m: raise TemplateSyntaxError("expected token 'in'", ln, self.name)
                    b = self.body(_END["for"]); el = self.body(("endfor",)) if self.last[0] == "else" else []
                    out.append(("for", [x.strip() for x in m.group(1).split(",")], E(m.group(2)), b, el))
                elif w == "set":
                    n, _, e = rest.partition("="); out.append(("set", n.strip(), E(e)))
                elif w == "block": n = rest.split()[0]; b = self.body(("endblock",)); self.blocks.setdefault(n, b); out.append(("block", n))
                elif w == "extends": self.parent = E(rest)
                elif w == "include": out.append(("include", E(rest)))
                elif w == "raw":
                    while self.i < len(self.parts) and self.parts[self.i][:2] != ("tag", "endraw"): k2, v2, _l = self.parts[self.i]; out.append(("text", v2 if k2 == "text" else "{{ " + v2 + " }}")); self.i += 1
                    self.i += 1
                else: raise TemplateSyntaxError(f"Encountered unknown tag {w!r}." + (f" Jinja was looking for the following tags: {' or '.join(repr(x) for x in stop)}." if stop else ""), ln, self.name)
        if stop: raise TemplateSyntaxError(f"Unexpected end of template. Jinja was looking for the following tags: {' or '.join(repr(x) for x in stop)}.", self.parts[-1][2] if self.parts else 1, self.name)
        return out
class Loop:
    def __init__(self, n): self.length = n; self.index0 = 0
    index = property(lambda s: s.index0 + 1); first = property(lambda s: s.index0 == 0); last = property(lambda s: s.index0 == s.length - 1); revindex = property(lambda s: s.length - s.index0)
    def cycle(self, *a): return a[self.index0 % len(a)]
class Template:
    def __init__(self, source, env=None, name=None, autoescape=False): self.env = env; self.name = name; self.auto = autoescape; self.tree = _Parser(source.replace("\r\n", "\n"), name)
    def render(self, *a, **kw): return self.run(dict(*a, **kw), {})
    def run(self, ctx, blocks):
        B = {**self.tree.blocks, **blocks}
        if self.tree.parent is not None: self.out(self.tree.nodes, ctx, B, []); return self.env.get_template(self.ev(self.tree.parent, ctx)).run(ctx, B)
        o = []; self.out(self.tree.nodes, ctx, B, o); return "".join(o)
    def out(self, nodes, c, B, o):
        for n in nodes:
            k = n[0]
            if k == "text": o.append(n[1])
            elif k == "print":
                v = self.ev(n[1], c); o.append(str(escape(v)) if self.auto else str(v))
            elif k == "ifs":
                for t, b in n[1]:
                    if self.ev(t, c): self.out(b, c, B, o); break
            elif k == "for":
                L = list(self.ev(n[2], c)); lp = Loop(len(L)); inner = dict(c); inner["loop"] = lp
                for i, x in enumerate(L):
                    lp.index0 = i
                    if len(n[1]) == 1: inner[n[1][0]] = x
                    else: inner.update(zip(n[1], x))
                    self.out(n[3], inner, B, o)
                if not L: self.out(n[4], c, B, o)
            elif k == "set": c[n[1]] = self.ev(n[2], c)
            elif k == "block": self.out(B[n[1]], c, B, o)
            elif k == "include": o.append(self.env.get_template(self.ev(n[1], c)).run(dict(c), {}))
    def ev(self, e, c):
        k = e[0]; ev = self.ev
        if k == "lit": return e[1]
        if k == "name": return c[e[1]] if e[1] in c else Undefined(e[1])
        if k == "get":
            o = ev(e[1], c); key = ev(e[2], c)
            if isinstance(o, Undefined): raise UndefinedError(f"{o.hint!r} is undefined")
            if e[3]:
                try: return getattr(o, str(key))
                except AttributeError: pass
                try: return o[key]
                except Exception: return Undefined(key)
            return _attr(o, key)
        if k == "call":
            f = ev(e[1], c)
            if isinstance(f, Undefined): raise UndefinedError(f"{f.hint!r} is undefined")
            return f(*[ev(x, c) for x in e[2]], **{n: ev(x, c) for n, x in e[3].items()})
        if k == "filter":
            v = ev(e[2], c); A = [ev(x, c) for x in e[3]]; K = {n: ev(x, c) for n, x in e[4].items()}
            if e[1] in ("default", "d"): return (A[0] if A else "") if isinstance(v, Undefined) or (len(A) > 1 and A[1] and not v) else v
            return (_FILTERS.get(e[1]) or _MORE[e[1]])(v, *A, **K)
        if k == "test":
            if e[2] not in _TESTS: raise TemplateSyntaxError(f"No test named {e[2]!r}.")
            return _TESTS[e[2]](ev(e[3], c)) != e[1]
        if k == "if": return ev(e[2], c) if ev(e[1], c) else (ev(e[3], c) if e[3] is not None else Undefined())
        if k == "or": return ev(e[1], c) or ev(e[2], c)
        if k == "and": return ev(e[1], c) and ev(e[2], c)
        if k == "not": return not ev(e[1], c)
        if k == "neg": return -ev(e[1], c)
        if k == "tuple": return tuple(ev(x, c) for x in e[1])
        if k == "list": return [ev(x, c) for x in e[1]]
        if k == "dict": return {ev(a, c): ev(b, c) for a, b in e[1]}
        a = ev(e[2], c); b = ev(e[3], c); o = e[1]
        if o == "~": return escape(a) + escape(b) if self.auto and (isinstance(a, Markup) or isinstance(b, Markup)) else str(a) + str(b)
        return _BIN[o](a, b)
_BIN = {"==": lambda a, b: a == b, "!=": lambda a, b: a != b, "<": lambda a, b: a < b, ">": lambda a, b: a > b, "<=": lambda a, b: a <= b, ">=": lambda a, b: a >= b, "in": lambda a, b: a in b, "not in": lambda a, b: a not in b, "+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b, "/": lambda a, b: a / b, "//": lambda a, b: a // b, "%": lambda a, b: a % b}
`;g.flask=String.raw`
import json as _json, re as _re, os as _os, sys as _sys, logging as _logging, traceback as _tb, time as _time
from urllib.parse import quote as _quote, urlencode as _urlencode
import _wire
import jinja2 as _jinja
from markupsafe import Markup, escape
import werkzeug.exceptions as _exc
from werkzeug.exceptions import abort, HTTPException, default_exceptions
from itsdangerous import URLSafeTimedSerializer, BadData as _BadData
__version__ = "3.1.3"
_REASON = {200: "OK", 201: "CREATED", 202: "ACCEPTED", 204: "NO CONTENT", 301: "MOVED PERMANENTLY", 302: "FOUND", 303: "SEE OTHER", 304: "NOT MODIFIED", 307: "TEMPORARY REDIRECT", 308: "PERMANENT REDIRECT", 418: "I'M A TEAPOT", **{k: v.name.upper() for k, v in default_exceptions.items()}}
class MultiDict(dict):
    def __init__(self, pairs=()):
        super().__init__()
        for k, v in (pairs.items() if isinstance(pairs, dict) else pairs): self.setdefault_list(k).append(v)
    def setdefault_list(self, k):
        if not dict.__contains__(self, k): dict.__setitem__(self, k, [])
        return dict.__getitem__(self, k)
    def __getitem__(self, k):
        if dict.__contains__(self, k): return dict.__getitem__(self, k)[0]
        raise _exc.BadRequestKeyError(k)
    def get(self, k, default=None, type=None):
        if not dict.__contains__(self, k): return default
        v = dict.__getitem__(self, k)[0]
        if type is None: return v
        try: return type(v)
        except (ValueError, TypeError): return default
    def getlist(self, k, type=None): return [type(x) if type else x for x in (dict.__getitem__(self, k) if dict.__contains__(self, k) else [])]
    def items(self, multi=False): return [(k, v) for k in dict.keys(self) for v in (dict.__getitem__(self, k) if multi else dict.__getitem__(self, k)[:1])]
    def values(self): return [v for _, v in self.items()]
    def to_dict(self, flat=True): return dict(self.items()) if flat else {k: dict.__getitem__(self, k) for k in dict.keys(self)}
    def __repr__(self): return f"ImmutableMultiDict({self.items(multi=True)!r})"
class Headers:
    def __init__(self, L=()): self.L = [(k, str(v)) for k, v in (L.items() if isinstance(L, dict) else L)]
    def get(self, k, default=None, type=None):
        for a, v in self.L:
            if a.lower() == k.lower(): return type(v) if type else v
        return default
    def getlist(self, k): return [v for a, v in self.L if a.lower() == k.lower()]
    def add(self, k, v, **kw): self._ok(v); self.L.append((k, str(v)))
    def set(self, k, v):
        self._ok(v); at = next((i for i, (a, _) in enumerate(self.L) if a.lower() == k.lower()), None)
        if at is None: self.L.append((k, str(v))); return
        self.L = [x for i, x in enumerate(self.L) if i == at or x[0].lower() != k.lower()]; self.L[at] = (k, str(v))
    def _ok(self, v):
        if "\n" in str(v) or "\r" in str(v): raise ValueError("Header values must not contain newline characters.")
    def remove(self, k): self.L = [x for x in self.L if x[0].lower() != k.lower()]
    def setdefault(self, k, v):
        if k not in self: self.set(k, v)
        return self[k]
    def update(self, o):
        for k, v in (o.items() if hasattr(o, "items") else o): self.set(k, v)
    extend = update
    def __getitem__(self, k):
        v = self.get(k)
        if v is None: raise _exc.BadRequestKeyError(k)
        return v
    def __setitem__(self, k, v): self.set(k, v)
    def __delitem__(self, k): self.remove(k)
    def pop(self, k, d=None): v = self.get(k, d); self.remove(k); return v
    def __contains__(self, k): return self.get(k) is not None
    def __iter__(self): return iter(self.L)
    def items(self): return list(self.L)
    def keys(self): return [k for k, _ in self.L]
    def __len__(self): return len(self.L)
    def __repr__(self): return f"Headers({self.L!r})"
class FileStorage:
    def __init__(self, stream=b"", filename=None, name=None, content_type=None): self._b = stream; self.filename = filename; self.name = name; self.content_type = content_type; self.mimetype = (content_type or "").split(";")[0]; self._p = 0; self.stream = self
    def read(self, n=-1): r = self._b[self._p:] if n is None or n < 0 else self._b[self._p:self._p + n]; self._p += len(r); return r
    def seek(self, p, w=0): self._p = p if w == 0 else self._p + p if w == 1 else len(self._b) + p; return self._p
    def tell(self): return self._p
    def save(self, dst):
        with open(dst, "wb") as f: f.write(self._b)
    def __bool__(self): return bool(self.filename)
    def __repr__(self): return f"<FileStorage: {self.filename!r} ({self.content_type!r})>"
def _pairs(s):
    from urllib.parse import parse_qsl
    return parse_qsl(s, keep_blank_values=True)
class Request:
    def __init__(self, app, w):
        self.app = app; self.method = w["method"]; self.path = w["path"]; self.query_string = w["query"].encode("latin-1"); self.headers = Headers([tuple(x) for x in w["headers"]]); self.data_ = w["body"].encode("latin-1"); self.remote_addr = w["ip"]; self.scheme = w["scheme"]; self.host = w["host"]; self.is_secure = self.scheme == "https"; self.files_ = w.get("files") or []; self.args = MultiDict(_pairs(w["query"])); self.view_args = None; self.endpoint = None; self.url_rule = None; self.routing_exception = None; self._form = None
        self.cookies = MultiDict([(a.strip(), b) for a, _, b in (x.partition("=") for x in "; ".join(self.headers.getlist("Cookie")).split(";")) if a.strip()])
    content_type = property(lambda s: s.headers.get("Content-Type")); mimetype = property(lambda s: (s.content_type or "").split(";")[0].strip().lower()); content_length = property(lambda s: int(s.headers.get("Content-Length") or 0) or None if (s.headers.get("Content-Length") or "0").isdigit() else None)
    root_path = ""; full_path = property(lambda s: s.path + "?" + s.query_string.decode()); url_root = property(lambda s: f"{s.scheme}://{s.host}/"); host_url = url_root; base_url = property(lambda s: f"{s.scheme}://{s.host}{_quote(s.path, safe='/')}"); url = property(lambda s: s.base_url + ("?" + s.query_string.decode() if s.query_string else "")); referrer = property(lambda s: s.headers.get("Referer")); origin = property(lambda s: s.headers.get("Origin")); is_json = property(lambda s: s.mimetype == "application/json" or (s.mimetype.startswith("application/") and s.mimetype.endswith("+json"))); access_route = property(lambda s: [x.strip() for x in s.headers["X-Forwarded-For"].split(",")] if "X-Forwarded-For" in s.headers else [s.remote_addr]); blueprint = None; user_agent = property(lambda s: _UA(s.headers.get("User-Agent") or ""))
    def _limit(self):
        m = self.app.config.get("MAX_CONTENT_LENGTH")
        if m is not None and len(self.data_) > m: abort(413)
    def get_data(self, cache=True, as_text=False): self._limit(); return self.data_.decode("utf-8", "replace") if as_text else self.data_
    data = property(lambda s: b"" if s.mimetype in ("application/x-www-form-urlencoded", "multipart/form-data") else s.get_data())
    def _load(self):
        if self._form is None:
            self._limit(); F = []; A = []
            if self.mimetype == "application/x-www-form-urlencoded": A = _pairs(self.data_.decode("utf-8", "replace"))
            for f in self.files_:
                b = f["body"].encode("latin-1")
                if f.get("filename") is None: A.append((f["name"], b.decode("utf-8", "replace")))
                else: F.append((f["name"], FileStorage(b, f["filename"], f["name"], f.get("type"))))
            self._form = MultiDict(A); self._files = MultiDict(F)
        return self
    form = property(lambda s: s._load()._form); files = property(lambda s: s._load()._files); values = property(lambda s: MultiDict([*s.args.items(multi=True), *s.form.items(multi=True)]))
    def get_json(self, force=False, silent=False, cache=True):
        if not (force or self.is_json):
            if silent: return None
            abort(415, "Did not attempt to load JSON data because the request Content-Type was not 'application/json'.")
        try: return _json.loads(self.get_data())
        except ValueError as e:
            if silent: return None
            abort(400, f"Failed to decode JSON object: {e}" if self.app.debug else None)
    json = property(lambda s: s.get_json()); authorization = property(lambda s: _auth(s.headers.get("Authorization")))
    def __repr__(self): return f"<Request {self.url!r} [{self.method}]>"
class _UA:
    def __init__(self, s): self.string = s
    def __str__(self): return self.string
    def to_header(self): return self.string
class _Auth:
    def __init__(self, t, u=None, p=None, token=None): self.type = t; self.username = u; self.password = p; self.token = token
def _auth(h):
    if not h: return None
    t, _, r = h.partition(" "); t = t.lower()
    if t == "basic":
        import base64
        try: u, _, p = base64.b64decode(r).decode().partition(":"); return _Auth(t, u, p)
        except Exception: return None
    return _Auth(t, token=r)
class Response:
    default_mimetype = "text/html"
    def __init__(self, response=None, status=None, headers=None, mimetype=None, content_type=None, direct_passthrough=False):
        self.headers = Headers(headers or []); self._data = b""
        if isinstance(status, str): self.status_code = int(status.split()[0])
        else: self.status_code = 200 if status is None else int(status)
        if response is not None: self.set_data(response if isinstance(response, (str, bytes, bytearray)) else b"".join(x.encode() if isinstance(x, str) else x for x in response))
        if content_type is None and "Content-Type" not in self.headers: m = mimetype or self.default_mimetype; content_type = m + "; charset=utf-8" if m.startswith("text/") or m in ("application/javascript", "application/xml") else m
        if content_type: L = self.headers.get("Content-Type"); self.headers.L = [("Content-Type", content_type), *[x for x in self.headers.L if x[0].lower() != "content-type"]]
    status = property(lambda s: f"{s.status_code} {_REASON.get(s.status_code, 'UNKNOWN')}"); mimetype = property(lambda s: s.headers.get("Content-Type", "").split(";")[0]); content_type = property(lambda s: s.headers.get("Content-Type"), lambda s, v: s.headers.set("Content-Type", v)); location = property(lambda s: s.headers.get("Location")); content_length = property(lambda s: len(s._data)); is_json = property(lambda s: s.mimetype == "application/json")
    def set_data(self, v): self._data = v.encode() if isinstance(v, str) else bytes(v)
    def get_data(self, as_text=False): return self._data.decode("utf-8", "replace") if as_text else self._data
    data = property(lambda s: s.get_data(), lambda s, v: s.set_data(v)); text = property(lambda s: s.get_data(True)); json = property(lambda s: s.get_json())
    def get_json(self, force=False, silent=False): return _json.loads(self._data) if force or self.is_json else None
    def set_cookie(self, key, value="", max_age=None, expires=None, path="/", domain=None, secure=False, httponly=False, samesite=None, partitioned=False):
        v = str(value); v = '"' + v.replace("\\", "\\\\").replace('"', '\\"') + '"' if _re.search(r'[\s",;\\]', v) else v; s = f"{key}={v}"
        if domain: s += f"; Domain={domain}"
        if expires is not None: s += f"; Expires={expires if isinstance(expires, str) else _http_date(expires)}"
        if max_age is not None:
            if hasattr(max_age, "total_seconds"): max_age = max_age.total_seconds()
            if expires is None and max_age: s += f"; Expires={_http_date(_time.time() + max_age)}"
            s += f"; Max-Age={int(max_age)}"
        if secure: s += "; Secure"
        if httponly: s += "; HttpOnly"
        if path: s += f"; Path={path}"
        if samesite: 
            if samesite.title() not in ("Strict", "Lax", "None"): raise ValueError("SameSite must be 'Strict', 'Lax', or 'None'.")
            s += f"; SameSite={samesite.title()}"
        self.headers.add("Set-Cookie", s)
    def delete_cookie(self, key, path="/", domain=None, secure=False, httponly=False, samesite=None): self.set_cookie(key, "", expires=0, max_age=0, path=path, domain=domain, secure=secure, httponly=httponly, samesite=samesite)
    def __repr__(self): return f"<{type(self).__name__} {len(self._data)} bytes [{self.status}]>"
def _http_date(t):
    if hasattr(t, "timestamp"): t = t.timestamp()
    return _time.strftime("%a, %d %b %Y %H:%M:%S GMT", _time.gmtime(t))
class SessionMixin(dict): pass
class SecureCookieSession(dict):
    modified = False; new = False
    def _m(self): self.modified = True
    permanent = property(lambda s: s.get("_permanent", False), lambda s, v: s.__setitem__("_permanent", bool(v)))
    def __setitem__(self, k, v): self._m(); dict.__setitem__(self, k, v)
    def __delitem__(self, k): self._m(); dict.__delitem__(self, k)
    def pop(self, *a): self._m(); return dict.pop(self, *a)
    def clear(self): self._m(); dict.clear(self)
    def update(self, *a, **k): self._m(); dict.update(self, *a, **k)
    def setdefault(self, *a): self._m(); return dict.setdefault(self, *a)
class NullSession(SecureCookieSession):
    def _m(self): raise RuntimeError("The session is unavailable because no secret key was set.  Set the secret_key on the application to something unique and secret.")
class _G:
    def get(self, k, d=None): return getattr(self, k, d)
    def pop(self, k, d=None): v = getattr(self, k, d); self.__dict__.pop(k, None); return v
    def setdefault(self, k, d=None): return self.__dict__.setdefault(k, d)
    def __contains__(self, k): return k in self.__dict__
class _Ctx:
    def __init__(self, app, req): self.app = app; self.request = req; self.g = _G(); self.session = None; self.flashes = None
    def __enter__(self): _stack.append(self); self.session = self.app._open(self.request); return self
    def __exit__(self, *a): _stack.pop()
_stack = []
class _Proxy:
    def __init__(self, name, what): object.__setattr__(self, "_n", name); object.__setattr__(self, "_w", what)
    def _o(self):
        if not _stack: raise RuntimeError("Working outside of request context.\n\nThis typically means that you attempted to use functionality that needed\nan active HTTP request. Consult the documentation on testing for\ninformation about how to avoid this problem." if self._w != "application" else "Working outside of application context.")
        c = _stack[-1]
        if self._n == "session": c.touched = True
        return c.app if self._n == "app" else getattr(c, self._n)
    def _get_current_object(self): return self._o()
    def __getattr__(self, k): return getattr(object.__getattribute__(self, "_o")(), k)
    def __setattr__(self, k, v): setattr(self._o(), k, v)
    def __getitem__(self, k): return self._o()[k]
    def __setitem__(self, k, v): self._o()[k] = v
    def __delitem__(self, k): del self._o()[k]
    def __contains__(self, k): return k in self._o()
    def __iter__(self): return iter(self._o())
    def __len__(self): return len(self._o())
    def __bool__(self): return bool(_stack) and (self._n not in ("session",) or bool(self._o()))
    def __repr__(self): return repr(self._o()) if _stack else "<LocalProxy unbound>"
    def __eq__(self, o): return self._o() == o
request = _Proxy("request", "request"); session = _Proxy("session", "request"); g = _Proxy("g", "application"); current_app = _Proxy("app", "application")
def has_request_context(): return bool(_stack)
class Config(dict):
    def from_object(self, o):
        if isinstance(o, str): import importlib; o = importlib.import_module(o)
        for k in dir(o):
            if k.isupper(): self[k] = getattr(o, k)
    def from_pyfile(self, name, silent=False):
        d = {"__name__": "config"}; p = name if name.startswith("/") else _os.path.join(self.root, name)
        try:
            with open(p) as f: src = f.read()
        except OSError:
            if silent: return False
            raise
        exec(compile(src, p, "exec"), d); self.update({k: v for k, v in d.items() if k.isupper()}); return True
    def from_mapping(self, *a, **k): self.update({x: y for x, y in dict(*a, **k).items() if x.isupper()}); return True
    def from_prefixed_env(self, prefix="FLASK"):
        for k, v in _os.environ.items():
            if k.startswith(prefix + "_"):
                try: v = _json.loads(v)
                except ValueError: pass
                self[k[len(prefix) + 1:]] = v
        return True
class _Rule:
    def __init__(self, rule, endpoint, methods, order):
        if not rule.startswith("/"): raise ValueError(f"URL rule {rule!r} must start with a slash.")
        self.rule = rule; self.endpoint = endpoint; self.methods = methods; self.order = order; self.conv = {}; pat = ""; p = 0; self.weight = []
        for m in _re.finditer(r"<(?:(\w+)(?:\([^)]*\))?:)?([A-Za-z_]\w*)>", rule):
            pat += _re.escape(rule[p:m.start()]); k = m.group(1) or "string"; p = m.end()
            if k not in ("string", "int", "float", "path", "uuid"): raise LookupError(f"the converter {k!r} does not exist")
            pat += f"(?P<{m.group(2)}>" + {"string": r"[^/]+", "int": r"\d+", "float": r"\d+\.\d+", "path": r"[^/].*?", "uuid": r"[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}"}[k] + ")"; self.conv[m.group(2)] = k
        self.pat = _re.compile("^" + pat + _re.escape(rule[p:]) + "$"); self.key = (len(self.conv), sum({"path": 2, "string": 1}.get(k, 0) for k in self.conv.values()), -len(rule), order)
        self.arguments = set(self.conv)
    def match(self, path):
        m = self.pat.match(path)
        if not m: return None
        return {k: int(v) if self.conv[k] == "int" else float(v) if self.conv[k] == "float" else v for k, v in m.groupdict().items()}
    def __repr__(self): return f"<Rule {self.rule!r} ({', '.join(sorted(self.methods))}) -> {self.endpoint}>"
class _Map:
    def __init__(self): self.rules = []
    def iter_rules(self): return iter(self.rules)
class _Json(dict): pass
class Flask:
    def __init__(self, import_name, static_url_path=None, static_folder="static", template_folder="templates", instance_path=None, root_path=None):
        self.import_name = import_name; m = _sys.modules.get(import_name); f = getattr(m, "__file__", None) or "app.py"; self.root_path = root_path or _os.path.dirname(_os.path.abspath(f)); self.name = _os.path.splitext(_os.path.basename(f))[0] if import_name == "__main__" else import_name
        self.config = Config({"DEBUG": False, "TESTING": False, "PROPAGATE_EXCEPTIONS": None, "SECRET_KEY": None, "SECRET_KEY_FALLBACKS": None, "PERMANENT_SESSION_LIFETIME": 2678400, "SESSION_COOKIE_NAME": "session", "SESSION_COOKIE_DOMAIN": None, "SESSION_COOKIE_PATH": None, "SESSION_COOKIE_HTTPONLY": True, "SESSION_COOKIE_SECURE": False, "SESSION_COOKIE_SAMESITE": None, "MAX_CONTENT_LENGTH": None, "TEMPLATES_AUTO_RELOAD": None}); self.config.root = self.root_path
        self.view_functions = {}; self.url_map = _Map(); self.before = []; self.after = []; self.tear = []; self.handlers = {}; self.ctxp = []; self.static_folder = _os.path.join(self.root_path, static_folder) if static_folder else None; self.static_url_path = static_url_path or "/static"; self.template_folder = template_folder; self._tpl = {}; self.extensions = {}; self.jinja_env = _Env(self); self.json = _Json(); self.cli = None; self._log = None; self.wsgi_app = self
        if static_folder: self.add_url_rule(self.static_url_path + "/<path:filename>", "static", lambda filename: send_from_directory(self.static_folder, filename), methods=["GET"])
    secret_key = property(lambda s: s.config["SECRET_KEY"], lambda s, v: s.config.__setitem__("SECRET_KEY", v)); debug = property(lambda s: s.config["DEBUG"], lambda s, v: s.config.__setitem__("DEBUG", v)); testing = property(lambda s: s.config["TESTING"], lambda s, v: s.config.__setitem__("TESTING", v))
    @property
    def logger(self):
        if self._log is None:
            L = _logging.getLogger(self.name); self._log = L
            if self.debug and not L.level: L.setLevel(_logging.DEBUG)
            if not L.handlers and not _logging.getLogger().handlers: h = _logging.StreamHandler(); h.setFormatter(_logging.Formatter("[%(asctime)s] %(levelname)s in %(module)s: %(message)s")); L.addHandler(h)
        return self._log
    def add_url_rule(self, rule, endpoint=None, view_func=None, methods=None, **o):
        if endpoint is None: endpoint = view_func.__name__
        if methods is None: methods = getattr(view_func, "methods", None) or ("GET",)
        if isinstance(methods, str): raise TypeError("Allowed methods must be a list of strings, for example: @app.route(..., methods=[\"POST\"])")
        methods = {x.upper() for x in methods}
        if "GET" in methods: methods.add("HEAD")
        methods.add("OPTIONS"); old = self.view_functions.get(endpoint)
        if view_func is not None:
            if old is not None and old is not view_func: raise AssertionError(f"View function mapping is overwriting an existing endpoint function: {endpoint}")
            self.view_functions[endpoint] = view_func
        self.url_map.rules.append(_Rule(rule, endpoint, methods, len(self.url_map.rules)))
    def route(self, rule, **o):
        if callable(rule): raise TypeError("route() missing the address")
        def deco(f): self.add_url_rule(rule, o.pop("endpoint", None), f, **o); return f
        return deco
    def _m(self, m, rule, o): return self.route(rule, methods=[m], **o)
    def get(self, rule, **o): return self._m("GET", rule, o)
    def post(self, rule, **o): return self._m("POST", rule, o)
    def put(self, rule, **o): return self._m("PUT", rule, o)
    def patch(self, rule, **o): return self._m("PATCH", rule, o)
    def delete(self, rule, **o): return self._m("DELETE", rule, o)
    def before_request(self, f): self.before.append(f); return f
    def after_request(self, f): self.after.append(f); return f
    def teardown_request(self, f): self.tear.append(f); return f
    teardown_appcontext = teardown_request
    def context_processor(self, f): self.ctxp.append(f); return f
    def template_filter(self, name=None):
        def deco(f): _jinja._MORE[name or f.__name__] = f; return f
        return deco
    def register_error_handler(self, k, f): self.handlers[default_exceptions[k] if isinstance(k, int) else k] = f
    def errorhandler(self, k):
        def deco(f): self.register_error_handler(k, f); return f
        return deco
    # ----- one request -----
    def _signer(self): return URLSafeTimedSerializer(self.secret_key, salt="cookie-session", signer_kwargs={"key_derivation": "hmac"}) if self.secret_key else None
    def _life(self): v = self.config["PERMANENT_SESSION_LIFETIME"]; return int(v.total_seconds() if hasattr(v, "total_seconds") else v)
    def _open(self, rq):
        s = self._signer()
        if s is None: return NullSession()
        v = rq.cookies.get(self.config["SESSION_COOKIE_NAME"])
        try: d = SecureCookieSession(); dict.update(d, s.loads(v, max_age=self._life())) if v else None; return d
        except _BadData: return SecureCookieSession()
    def _save(self, c, r):
        touched = c.touched; s = c.session; C = self.config; kw = dict(domain=C["SESSION_COOKIE_DOMAIN"], path=C["SESSION_COOKIE_PATH"] or "/", secure=C["SESSION_COOKIE_SECURE"], httponly=C["SESSION_COOKIE_HTTPONLY"], samesite=C["SESSION_COOKIE_SAMESITE"]); n = C["SESSION_COOKIE_NAME"]
        if s.modified or touched: r.headers.add("Vary", "Cookie")
        if not dict(s):
            if s.modified: r.delete_cookie(n, **kw)
            return
        if s.modified or s.permanent: r.set_cookie(n, self._signer().dumps(dict(s)), expires=_time.time() + self._life() if s.permanent else None, **kw)
    def _find(self, rq):
        L = sorted(self.url_map.rules, key=lambda r: r.key); allowed = set()
        for r in L:
            a = r.match(rq.path)
            if a is not None:
                if rq.method in r.methods: rq.url_rule = r; rq.endpoint = r.endpoint; rq.view_args = a; return
                allowed |= r.methods
        if allowed: e = _exc.MethodNotAllowed(); A = ", ".join(sorted(allowed, key=lambda m: ("GET", "OPTIONS", "HEAD").index(m) + 1 if m in ("GET", "OPTIONS", "HEAD") else 0)); e.get_headers = lambda: [("Allow", A)]; e.allow = A; rq.routing_exception = e; return
        for r in L:
            if r.rule.endswith("/") and r.match(rq.path + "/") is not None: rq.routing_exception = HTTPException(response=redirect(rq.base_url + "/" + ("?" + rq.query_string.decode() if rq.query_string else ""), 308)); return
        rq.routing_exception = _exc.NotFound()
    def _handler(self, e):
        for c in type(e).__mro__:
            if c in self.handlers: return self.handlers[c]
        return None
    def make_response(self, rv):
        status = headers = None
        if isinstance(rv, tuple):
            if len(rv) == 3: rv, status, headers = rv
            elif len(rv) == 2: rv, x = rv; status, headers = (None, x) if isinstance(x, (dict, list, tuple, Headers)) else (x, None)
            else: raise TypeError("The view function did not return a valid response tuple. The tuple must have the form (body, status, headers), (body, status), or (body, headers).")
        if rv is None: raise TypeError(f"The view function for {_stack[-1].request.endpoint!r} did not return a valid response. The function either returned None or ended without a return statement.")
        if isinstance(rv, (dict, list)): rv = jsonify(rv)
        elif isinstance(rv, (str, bytes, bytearray)): rv = Response(rv)
        elif isinstance(rv, HTTPException): rv = rv.get_response()
        elif not isinstance(rv, Response): raise TypeError(f"The view function did not return a valid response. The return type must be a string, dict, list, tuple with headers or status, Response instance, or WSGI callable, but it was a {type(rv).__name__}.")
        if status is not None: rv.status_code = int(str(status).split()[0])
        if headers: rv.headers.update(headers)
        return rv
    def _user(self, e):
        h = self._handler(e)
        if h: return self.make_response(h(e))
        if isinstance(e, HTTPException): return e.get_response()
        raise e
    def handle(self, rq):
        c = _Ctx(self, rq); c.touched = False
        with c:
            r = None
            try:
                try:
                    self._find(rq); rv = None
                    for f in self.before:
                        rv = f()
                        if rv is not None: break
                    if rv is None:
                        if rq.routing_exception: raise rq.routing_exception
                        if rq.method == "OPTIONS": x = Response(""); M = {m for q in self.url_map.rules if q.match(rq.path) is not None for m in q.methods}; x.headers["Allow"] = ", ".join(sorted(M, key=lambda m: ("GET", "OPTIONS", "HEAD").index(m) + 1 if m in ("GET", "OPTIONS", "HEAD") else 0)); rv = x
                        else: rv = self.view_functions[rq.endpoint](**rq.view_args)
                    r = self.make_response(rv)
                except Exception as e: r = self._user(e)
                r = self._end(c, r)
            except Exception as e:
                if self.testing and self.config["PROPAGATE_EXCEPTIONS"] is not False or self.config["PROPAGATE_EXCEPTIONS"] or (self.debug and not c.request.app.config.get("_LIVE")): raise
                self.log_exception(e)
                if self.debug: r = _debug_page(e)
                else:
                    x = _exc.InternalServerError(); x.original_exception = e; h = self._handler(x)
                    r = self.make_response(h(x)) if h else x.get_response()
                    try: r = self._end(c, r)
                    except Exception as e2: self.log_exception(e2)
            finally:
                for f in reversed(self.tear): f(None)
        return r
    def _end(self, c, r):
        for f in reversed(self.after): r = f(r)
        if not isinstance(c.session, NullSession): self._save(c, r)
        return r
    def log_exception(self, e): rq = _stack[-1].request; self.logger.error(f"Exception on {rq.path} [{rq.method}]", exc_info=(type(e), e, e.__traceback__))
    def test_client(self, use_cookies=True): return FlaskClient(self)
    def test_request_context(self, path="/", method="GET", **k): c = _Ctx(self, Request(self, _build(path, method, k))); c.touched = False; return c
    def app_context(self): return self.test_request_context()
    def run(self, host="127.0.0.1", port=5000, debug=None, **o):
        if debug is not None: self.debug = bool(debug)
        _wire.serve(self, host, port)
    def __repr__(self): return f"<Flask {self.name!r}>"
class _Env:
    def __init__(self, app): self.app = app; self.globals = {}; self.filters = _jinja._MORE; self.autoescape = True; self.memo = {}
    def get_template(self, name):
        if not isinstance(name, str): name = str(name)
        p = _os.path.join(self.app.root_path, self.app.template_folder, name)
        if ".." in name.split("/"): raise _jinja.TemplateNotFound(name)
        try:
            with open(p, encoding="utf-8") as f: src = f.read()
        except OSError: raise _jinja.TemplateNotFound(name, name=name) from None
        k = (name, src)
        if k not in self.memo: self.memo[k] = _jinja.Template(src, self, name, bool(self.autoescape) and name.endswith((".html", ".htm", ".xml", ".xhtml", ".svg")))
        return self.memo[k]
    def from_string(self, s): return _jinja.Template(s, self, None, bool(self.autoescape))
def _base(app, ctx):
    d = {"range": range, "dict": dict, "url_for": url_for, "get_flashed_messages": get_flashed_messages, "config": app.config, "request": request, "session": session, "g": g, **app.jinja_env.globals}
    for f in app.ctxp: d.update(f())
    d.update(ctx); return d
def render_template(template_name_or_list, **context): app = _stack[-1].app; n = template_name_or_list; return app.jinja_env.get_template(n if isinstance(n, str) else n[0]).run(_base(app, context), {})
def render_template_string(source, **context): app = _stack[-1].app; return app.jinja_env.from_string(source).run(_base(app, context), {})
def _plain(o):
    if hasattr(o, "isoformat"): return _http_date(o) if hasattr(o, "hour") else o.isoformat()
    if hasattr(o, "__html__"): return str(o.__html__())
    if type(o).__name__ in ("Decimal", "UUID"): return str(o)
    raise TypeError(f"Object of type {type(o).__name__} is not JSON serializable")
def jsonify(*a, **k):
    v = a[0] if len(a) == 1 and not k else list(a) if a else k; dbg = bool(_stack) and _stack[-1].app.debug
    return Response((_json.dumps(v, indent=2, sort_keys=True, default=_plain) if dbg else _json.dumps(v, separators=(",", ":"), sort_keys=True, default=_plain)) + "\n", mimetype="application/json")
def make_response(*a): return Response("") if not a else _stack[-1].app.make_response(a[0] if len(a) == 1 else a)
def redirect(location, code=302, Response_=None): l = escape(location); r = Response(f'<!doctype html>\n<html lang=en>\n<title>Redirecting...</title>\n<h1>Redirecting...</h1>\n<p>You should be redirected automatically to the target URL: <a href="{l}">{l}</a>. If not, click the link.\n', code); r.headers["Location"] = _quote(str(location), safe="!#$%&'()*+,/:;=?@[]~"); return r
def url_for(endpoint, *, _external=False, _anchor=None, _method=None, _scheme=None, **values):
    c = _stack[-1]; L = [r for r in c.app.url_map.rules if r.endpoint == endpoint]
    for r in sorted(L, key=lambda r: -len(r.conv)):
        if all(k in values for k in r.conv):
            u = _re.sub(r"<(?:\w+(?:\([^)]*\))?:)?([A-Za-z_]\w*)>", lambda m: _quote(str(values[m.group(1)]), safe="/" if r.conv[m.group(1)] == "path" else ""), r.rule); q = {k: v for k, v in values.items() if k not in r.conv and v is not None}
            u += "?" + _urlencode(q, doseq=True) if q else ""; u += "#" + _quote(_anchor) if _anchor else ""
            return f"{_scheme or c.request.scheme}://{c.request.host}{u}" if _external else u
    raise BuildError(f"Could not build url for endpoint {endpoint!r}" + (f" with values {sorted(values)!r}" if values else "") + "." + (f" Did you forget to specify values {sorted(set(L[0].conv) - set(values))!r}?" if L else ""))
class BuildError(LookupError): pass
def flash(message, category="message"): L = list(session.get("_flashes", [])); L.append((category, message)); session["_flashes"] = L
def get_flashed_messages(with_categories=False, category_filter=()):
    c = _stack[-1]
    if c.flashes is None: c.flashes = [tuple(x) for x in c.session.pop("_flashes")] if "_flashes" in c.session else []
    return c.flashes if with_categories else [m for _, m in c.flashes]
_TYPES = {".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".txt": "text/plain", ".csv": "text/csv", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".xml": "text/xml", ".md": "text/markdown", ".gz": "application/gzip", ".zip": "application/zip"}
def send_file(path, mimetype=None, as_attachment=False, download_name=None, **o):
    if hasattr(path, "read"): b = path.read(); b = b.encode() if isinstance(b, str) else b; n = download_name
    else:
        p = path if str(path).startswith("/") else _os.path.join(_stack[-1].app.root_path, str(path)); n = download_name or _os.path.basename(p)
        with open(p, "rb") as f: b = f.read()
    r = Response(b, mimetype=mimetype or _TYPES.get(_os.path.splitext(n or "")[1].lower(), "application/octet-stream"))
    if n and (as_attachment or o.get("disposition")): r.headers["Content-Disposition"] = ("attachment" if as_attachment else "inline") + f"; filename={n}"
    elif n and not hasattr(path, "read"): r.headers["Content-Disposition"] = f"inline; filename={n}"
    r.headers["Cache-Control"] = "no-cache"; return r
def send_from_directory(directory, path, **o):
    from werkzeug.utils import safe_join
    directory = _os.fspath(directory); d = directory if directory.startswith("/") else _os.path.join(_stack[-1].app.root_path, directory); p = safe_join(d, path)
    if p is None or not _os.path.isfile(p): abort(404)
    r = send_file(p, **o)
    if not o.get("as_attachment"): r.headers["Content-Disposition"] = f"inline; filename={_os.path.basename(p)}"
    return r
def after_this_request(f): _stack[-1].app.after.append(f); return f
def _debug_page(e):
    L = _tb.format_exception(type(e), e, e.__traceback__); t = escape(type(e).__name__); fr = _tb.extract_tb(e.__traceback__); rows = []
    for x in fr:
        try:
            with open(x.filename) as f: S = f.read().split("\n")
        except OSError: S = []
        a = max(0, x.lineno - 6); near = "".join(f'<div class="{"line current" if a + i + 1 == x.lineno else "line"}"><span class="n">{a + i + 1}</span> {escape(s)}</div>' for i, s in enumerate(S[a:x.lineno + 4]))
        rows.append(f'<li><div class="frame"><h4>File <cite class="filename">"{escape(x.filename)}"</cite>, line <em class="line">{x.lineno}</em>, in <code class="function">{escape(x.name)}</code></h4><div class="source">{near}</div></div></li>')
    head = "body{font-family:sans-serif;margin:0;padding:20px;background:#fff;color:#111}h1{font-size:28px;margin:0 0 6px}.detail{background:#fbe9e7;border-left:5px solid #b3261e;padding:10px;margin:0 0 16px}ul{list-style:none;padding:0}.frame{border:1px solid #ccc;margin:0 0 12px;padding:8px}h4{margin:0 0 6px;font-weight:normal}.source{font-family:monospace;font-size:13px;background:#f6f6f6;overflow:auto;white-space:pre}.current{background:#ffe08a}.n{color:#777;display:inline-block;width:34px}pre{background:#f6f6f6;padding:10px;overflow:auto}"
    return Response(f'<!doctype html>\n<html lang=en>\n<head>\n<title>{t}: {escape(e)} // Werkzeug Debugger</title>\n<style>{head}</style>\n</head>\n<body>\n<div class="debugger">\n<h1>{t}</h1>\n<div class="detail"><p class="errormsg">{t}: {escape(e)}</p></div>\n<h2 class="traceback">Traceback <em>(most recent call last)</em></h2>\n<div class="traceback"><ul>{"".join(rows)}</ul></div>\n<div class="plain"><p>This is the Copy/Paste friendly version of the traceback.</p><pre>{escape("".join(L))}</pre></div>\n<div class="explanation">The debugger caught an exception in your WSGI application. You can now look at the traceback which led to the error.</div>\n</div>\n</body>\n</html>\n', 500)
# ----- the client for tests -----
def _build(path, method, k):
    from urllib.parse import urlsplit
    u = urlsplit(path); q = u.query; H = Headers(k.get("headers") or []); body = b""; files = []; qs = k.get("query_string")
    if qs: q = qs if isinstance(qs, str) else _urlencode(qs, doseq=True)
    if "json" in k and k["json"] is not None: body = _json.dumps(k["json"]).encode(); H.setdefault("Content-Type", "application/json")
    elif k.get("data") is not None:
        d = k["data"]
        if isinstance(d, dict):
            if any(isinstance(v, tuple) or hasattr(v, "read") for v in d.values()):
                H.setdefault("Content-Type", "multipart/form-data; boundary=test")
                for n, v in d.items():
                    if isinstance(v, tuple): b = v[0].read() if hasattr(v[0], "read") else v[0]; files.append({"name": n, "filename": v[1], "type": v[2] if len(v) > 2 else _TYPES.get(_os.path.splitext(v[1])[1], "application/octet-stream"), "body": (b.encode() if isinstance(b, str) else b).decode("latin-1")})
                    else: files.append({"name": n, "body": str(v).encode().decode("latin-1")})
                body = b"".join(f["body"].encode("latin-1") for f in files)
            else: body = _urlencode(d, doseq=True).encode(); H.setdefault("Content-Type", "application/x-www-form-urlencoded")
        else: body = d.encode() if isinstance(d, str) else d
    if k.get("content_type"): H["Content-Type"] = k["content_type"]
    if body: H.setdefault("Content-Length", len(body))
    H.setdefault("User-Agent", "Werkzeug/3.1.9"); H.setdefault("Host", u.netloc or "localhost"); from urllib.parse import unquote
    return {"method": method, "path": unquote(u.path) or "/", "query": q, "headers": H.L, "body": body.decode("latin-1"), "ip": (k.get("environ_base") or k.get("environ_overrides") or {}).get("REMOTE_ADDR", "127.0.0.1"), "scheme": u.scheme or ("https" if k.get("base_url", "").startswith("https") else "http"), "host": H["Host"], "files": files}
class TestResponse:
    def __init__(self, r, rq): self._r = r; self.request = rq; self.history = ()
    def __getattr__(self, k): return getattr(self._r, k)
    def __repr__(self): return f"<TestResponse {len(self._r._data)} bytes [{self._r.status}]>"
class FlaskClient:
    def __init__(self, app): self.application = app; self.jar = {}
    def open(self, path="/", method="GET", follow_redirects=False, **k):
        w = _build(path, method, k)
        if self.jar: w["headers"].append(("Cookie", "; ".join(f"{a}={b}" for a, b in self.jar.items())))
        rq = Request(self.application, w); r = self.application.handle(rq)
        for s in r.headers.getlist("Set-Cookie"):
            a, _, b = s.split(";")[0].partition("=")
            if "Max-Age=0" in s: self.jar.pop(a, None)
            else: self.jar[a] = b
        if method == "HEAD": r._data = b""
        if follow_redirects and r.status_code in (301, 302, 303, 307, 308): return self.open(r.location, method if r.status_code in (307, 308) else "GET", True)
        return TestResponse(r, rq)
    def get(self, p="/", **k): return self.open(p, "GET", **k)
    def post(self, p="/", **k): return self.open(p, "POST", **k)
    def put(self, p="/", **k): return self.open(p, "PUT", **k)
    def patch(self, p="/", **k): return self.open(p, "PATCH", **k)
    def delete(self, p="/", **k): return self.open(p, "DELETE", **k)
    def head(self, p="/", **k): return self.open(p, "HEAD", **k)
    def options(self, p="/", **k): return self.open(p, "OPTIONS", **k)
    def set_cookie(self, key, value="", **k): self.jar[key] = value
    def get_cookie(self, key, **k): return self.jar.get(key)
    def delete_cookie(self, key, **k): self.jar.pop(key, None)
    def session_transaction(self): return _Trans(self)
    def __enter__(self): return self
    def __exit__(self, *a): pass
class _Trans:
    def __init__(self, c): self.c = c
    def __enter__(self): a = self.c.application; n = a.config["SESSION_COOKIE_NAME"]; self.s = SecureCookieSession(); v = self.c.jar.get(n); dict.update(self.s, a._signer().loads(v)) if v else None; return self.s
    def __exit__(self, *a): p = self.c.application; self.c.jar[p.config["SESSION_COOKIE_NAME"]] = p._signer().dumps(dict(self.s))
def _entry(app, text):
    w = _json.loads(text); app.config["_LIVE"] = True; fix = app.wsgi_app; H = {k.lower(): v for k, v in w["headers"]}
    if hasattr(fix, "x_for"):
        if fix.x_for: w["ip"] = ([w["ip"]] + [x.strip() for x in H.get("x-forwarded-for", "").split(",") if x.strip()])[-fix.x_for]
    else: w["scheme"] = "http"
    r = app.handle(Request(app, w)); H = r.headers
    return _json.dumps({"status": r.status_code, "headers": H.L, "body": r._data.decode("latin-1")})
def _table(app):
    R = [(r.endpoint, ", ".join(sorted(r.methods - {"HEAD", "OPTIONS"})), r.rule) for r in sorted(app.url_map.rules, key=lambda r: r.endpoint)]; H = ("Endpoint", "Methods", "Rule"); W = [max(len(x[i]) for x in [H, *R]) for i in range(3)]
    return "\n".join([*("  ".join(x[i].ljust(W[i]) for i in range(3)) for x in [H, tuple("-" * w for w in W), *R])]) + "\n"
`;var de=g;var J={m:null,by:new WeakMap,set(_){this.m=_,_.vfs&&this.by.set(_.vfs,_)},of(_){return _?.machine??this.by.get(_?.vfs)??this.m}};function F(_,t){let s={},n=(e,r=R.Exception)=>s[e]=Z(e,"psycopg",r);n("Error"),n("InterfaceError",s.Error),n("DatabaseError",s.Error);for(let e of["DataError","OperationalError","IntegrityError","InternalError","ProgrammingError","NotSupportedError"])n(e,s.DatabaseError);let a=e=>/^(22)/.test(e)?"DataError":/^23/.test(e)?"IntegrityError":/^(42|3D|3F)/.test(e)?"ProgrammingError":/^(08|53|55|57|58|40)/.test(e)?"OperationalError":"DatabaseError",l={42601:"SyntaxError","42P01":"UndefinedTable",42703:"UndefinedColumn",42501:"InsufficientPrivilege",23505:"UniqueViolation",23514:"CheckViolation",23503:"ForeignKeyViolation",23502:"NotNullViolation","22P02":"InvalidTextRepresentation",22003:"NumericValueOutOfRange"},o={},i=j("psycopg.errors",{});for(let[e,r]of Object.entries(l))o[e]=Z(r,"psycopg.errors",s[a(e)]),i.d.set(r,o[e]);_.modules.set("psycopg.errors",i);let p=(e,r)=>e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"?e:typeof e=="bigint"?String(e):e instanceof G?e.v:e instanceof S?`{${e.a.map(f=>p(f,r)).join(",")}}`:e?.isoformat||e?.cls?H(e):String(H(e)),m=(e,r)=>{if(r===null)return null;switch(e.t){case"int2":case"int4":case"int8":return Number(r);case"bool":return r==="t";case"numeric":case"float8":case"float4":return new G(Number(r));default:return r}},b=x({dict_row:["cursor",([e])=>e]}).dict_row,A=x({tuple_row:["cursor",([e])=>e]}).tuple_row,c=j("psycopg.rows",{dict_row:b,tuple_row:A});_.modules.set("psycopg.rows",c);let C=(e,r,f)=>{e.closed&&w(s.OperationalError,"the connection is closed");let u=r;if(typeof r!="string"){let d=r?.d?.get?.("_text");u=r?.d?.get?.("_plain")??null,r=typeof d=="string"?d:String(H(r)),u??=r}let y=r,h=null,I=f instanceof O;if(f!=null){(typeof f=="string"||!(f instanceof $||f instanceof S||I))&&w(R.TypeError,`query parameters should be a sequence or a mapping, got ${f?.cls?.name??(typeof f=="string"?"str":typeof f=="number"?"int":"NoneType")}`),h=[];let d=I?null:f.a,v=0;y=r.replace(/%(?:\((\w+)\))?([\s\S])/g,(se,P,K)=>K==="%"?"%":("sbt".includes(K)||w(s.ProgrammingError,`only '%s', '%b', '%t' are allowed as placeholders, got '%${K}'`),P?(h.push(p(f.get(P))),`$${h.length}`):(v<d.length&&h.push(p(d[v])),v++,`$${v}`))),!I&&v!==d.length&&w(s.ProgrammingError,`the query has ${v} placeholder${v===1?"":"s"} but ${d.length} parameter${d.length===1?" was":"s were"} passed`)}let q=e.s;try{!e.auto&&!q.tx&&q.run("BEGIN");let d=q.run(y,h??void 0).at(-1);return J.of(t)?.secure?.sql?.(u,h,d,null,t),d}catch(d){if(!(d instanceof ne))throw d;J.of(t)?.secure?.sql?.(u,h,null,d,t);let v=String(fe(d,y)).replace(/^ERROR:\s+/,"").trimEnd();w(o[d.code]??s[a(d.code??"")],v)}return null},L=z("Cursor","psycopg",{m:{execute:["query params=None",([e,r,f])=>(e.r=C(e.con,r,f),e.at=0,e.L=e.r.cols?e.con.s.text(e.r):null,e)],fetchone:["",([e])=>(e.L||w(s.ProgrammingError,"the last operation didn't produce records (command status: "+(e.r?.tag??"")+")"),e.at<e.L.length?T(e,e.L[e.at++]):null)],fetchall:["",([e])=>{e.L||w(s.ProgrammingError,"the last operation didn't produce records (command status: "+(e.r?.tag??"")+")");let r=e.L.slice(e.at).map(f=>T(e,f));return e.at=e.L.length,new S(r)}],fetchmany:["size=1",([e,r])=>{let f=e.L.slice(e.at,e.at+r).map(u=>T(e,u));return e.at+=r,new S(f)}],close:["",()=>null],__enter__:["",([e])=>e],__exit__:["*a",()=>null],__iter__:["",([e])=>{let r=(e.L??[]).slice(e.at).map(f=>T(e,f));return e.at=e.L?.length??0,_.iter(new S(r))}]},get:{rowcount:e=>e.L?e.L.length:Number(/(\d+)$/.exec(e.r?.tag??"")?.[1]??-1),statusmessage:e=>e.r?.tag??null}}),T=(e,r)=>{let f=r.map((y,h)=>m(e.r.cols[h],y));if(e.con.row!==b&&e.con.row?.name!=="dict_row")return new $(f);let u=new O;return e.r.cols.forEach((y,h)=>u.set(y.name,f[h])),u},E=(e,r)=>(e.s.tx&&e.s.run(r),null),pe=z("Transaction","psycopg",{m:{__enter__:["",([e])=>(e.nested=!!e.con.s.tx,e.nested?e.con.s.run("SAVEPOINT _pg3_1"):e.con.s.run("BEGIN"),e)],__exit__:["k v tb",([e,r])=>(e.con.s.tx&&e.con.s.run(e.nested?r===null?"RELEASE SAVEPOINT _pg3_1":"ROLLBACK TO SAVEPOINT _pg3_1":r===null?"COMMIT":"ROLLBACK"),!1)]}}),ee=z("Connection","psycopg",{m:{execute:["query params=None",([e,r,f])=>{let u=D(L,{con:e,L:null,at:0});return u.r=C(e,r,f),u.L=u.r.cols?e.s.text(u.r):null,u}],cursor:["row_factory=None",([e])=>D(L,{con:e,L:null,at:0})],commit:["",([e])=>E(e,"COMMIT")],rollback:["",([e])=>E(e,"ROLLBACK")],close:["",([e])=>(e.closed=!0,E(e,"ROLLBACK"),e.s.close?.(),null)],transaction:["",([e])=>D(pe,{con:e})],__enter__:["",([e])=>e],__exit__:["k v tb",([e,r])=>(E(e,r===null?"COMMIT":"ROLLBACK"),e.closed=!0,e.s.close?.(),!1)]},get:{closed:e=>!!e.closed,autocommit:e=>e.auto},set:{autocommit:(e,r)=>{e.auto=!!r},row_factory:(e,r)=>{e.row=r}}});return j("psycopg",{...s,Connection:ee,Cursor:L,errors:i,rows:c,__path__:new S([]),...x({connect:['conninfo="" autocommit=False row_factory=None dbname=None user=None password=None host=None port=None',([e,r,f,u,y,h,I])=>{let q=J.of(t)?.sql;q||w(s.OperationalError,`connection failed: connection to server on socket "/var/run/postgresql/.s.PGSQL.5432" failed: No such file or directory
	Is the server running locally and accepting connections on that socket?`);let d={dbname:u,user:y,password:h,host:I};for(let[,se,P]of String(e).matchAll(/(\w+)\s*=\s*'?([^\s']*)'?/g))d[se]=P;let v=q.c.connect({user:d.user??"learner",database:d.dbname??d.user,addr:null,app:"app"});return D(ee,{s:v,auto:!!r,row:f})}]})})}F.rows=(_,t)=>(_.modules.get("psycopg.rows")||_.modules.set("psycopg",F(_,t)),_.modules.get("psycopg.rows"));var ue="/usr/local/lib/python3.12/dist-packages/flask/app.py",ce=[[1511,"wsgi_app","response = self.full_dispatch_request()"],[919,"full_dispatch_request","rv = self.handle_user_exception(e)"],[917,"full_dispatch_request","rv = self.dispatch_request()"],[902,"dispatch_request","return self.ensure_sync(self.view_functions[rule.endpoint])(**view_args)  # type: ignore[no-any-return]"]],me=ce.map(([_,t,s])=>`  File "${ue}", line ${_}, in ${t}
    ${s}
${t==="dispatch_request"?"           "+"^".repeat(73)+`
`:""}`).join("");function Ue(){if(N.flask)return;for(let[n,a]of Object.entries(de))N[n]={py:a};N.psycopg=F,N["psycopg.rows"]=(n,a)=>(n.importG,F.rows(n,a));let _=N.hashlib,t=new Map,s=n=>n instanceof M?n.b:Uint8Array.from(oe(n).data,a=>a.charCodeAt(0));N.hashlib=(n,a)=>{let l=_(n,a);for(let[o,i]of Object.entries(x({scrypt:["password * salt n r p maxmem=0 dklen=64",([p,m,b,A,c,,C])=>{let L=s(p),T=s(m),E=[L.join(),T.join(),b,A,c,C].join("|");return t.has(E)||(t.size>200&&t.clear(),t.set(E,_e(L,T,b,A,c,C))),new M(t.get(E).slice())}]})))l.d.set(o,i);return l},N.unicodedata_=()=>j("unicodedata_",{...x({ascii:["s",([n])=>String(n).normalize("NFKD").replace(/[^\x00-\x7f]/g,"")]})}),N._wire=(n,a)=>j("_wire",{...x({serve:["app host port",([l,o,i])=>(a.served={app:l,host:o,port:i},a.live||a.serveHere?.(l,o,i),null)]})})}var X=class{constructor(t){Object.assign(this,{file:"app.py",main:!1,env:{},say(){}},t),this.queue=Promise.resolve(),this.ms=0}proc(){let{m:t,vfs:s,dir:n}=this,a=t.user??"learner",l=t.home??"/home/learner",o={name:a,...t.users[a]},i=new ie({vfs:s,users:t.users,who:o,cwd:n,env:{PATH:"/usr/bin:/bin",HOME:l,USER:a,LANG:"C.UTF-8",PYTHONUNBUFFERED:"1",...this.env},argv:[this.file],stdin:"",write:c=>this.print(c),writeErr:c=>this.print(c),host:t.host,procs:t.procs,lan:t.lan,virtual:!0,limit:400,maxout:4e5,wall:()=>t.now(),user:a}),p=new te({...t,vfs:s,user:a,cmds:re,note(){}});p.cwd=n,p.vars.PWD=n,p.term={cols:80,write(){},clear(){},ask:async()=>"",pager:async()=>{}},i.spawn=le(p,null,{out:c=>this.print(c),err:c=>this.print(c)}),i.live=!0,i.machine=t,i.reap=()=>{},this.p=i,i.setPath(n),this.venv&&(i.useVenv(n+"/.venv"),i.vm.path.a.push(`${n}/.venv/lib/python3.12/site-packages`));let m=i.vm;m.th={f:null,wait:null,pend:null,done:!1,val:null,err:null},k.vm=m;let b=m.callSync(new V("time",function*(){return yield*Q(m,W("import time","<lab>",{hide:!0}),new O([["__builtins__",m.biMod]]),new O)},{max:0}),[]);return m.modules.get("time").d.set("sleep",x({sleep:["s",([c])=>(i.shift+=Math.max(0,Number(c?.v??c))*1e3,null)]}).sleep),i}print(t){this.rest=(this.rest??"")+t;let s=this.rest.split(`
`);this.rest=s.pop();for(let n of s)this.say(n)}sync(t,s,n){let a=t.vm,l=k.vm;k.vm=a,a.th={f:null,wait:null,pend:null,done:!1,val:null,err:null};try{return[null,a.callSync(new V("<app>",function*(){return yield*Q(a,s,n,n)},{max:0}),[])]}catch(o){if(o instanceof U)return[o];throw o}finally{l&&(k.vm=l)}}load(){let t=`${this.dir}/${this.file}`,s=this.proc(),n=this.vfs.tryGet(t);if(!n)return this.main?[`/usr/bin/python3: can't open file '${t}': [Errno 2] No such file or directory`]:["ModuleNotFoundError: No module named 'app'"];let a=this.file.replace(/\.py$/,""),l=s.main();l.d.set("__file__",t),this.main||(l.name=a,l.d.set("__name__",a),s.vm.modules.set(a,l));let o;try{let i=W(n.data,t,{warn:s.warn});[o]=this.sync(s,i,l.d)}catch(i){if(!(i instanceof U)){if(i instanceof B)return[`${t}: the program does not come to an end`];throw i}o=i}return o&&this.main&&s.served&&ae(o.exc.cls,R.SystemExit)&&(o=null),s.show(!0),o?Y(s.vm,o.exc).replace(/\n$/,"").split(`
`):(this.app=this.main?s.served?.app:l.d.get("app"),this.app?(this.F=s.vm.modules.get("flask"),this.M=l,this.F?.d.get("_entry")?null:["The variable app is not a Flask application."]):this.main?["(the program ended: app.run() was not called)"]:["Failed to find attribute 'app' in 'app'."])}ask(t){let s=this.queue.then(()=>this.one(t));return this.queue=s.catch(()=>{}),s}async one(t){let s=this.p,n=s.vm;s.ticks=0,s.count=0;let a=s.shift,l=k.vm;k.vm=n;let o=n.thread(this.F.d.get("_entry"),[this.app,JSON.stringify(t)],null,{main:!0,name:"MainThread"});s.th=o;try{await n.drive(o)}catch(p){if(!(p instanceof B))throw p;return this.say("[CRITICAL] WORKER TIMEOUT"),{status:502,headers:[],body:"",timeout:!0,ms:3e4}}finally{n.threads=n.threads.filter(p=>p!==o),l&&(k.vm=l),s.show(!0)}if(o.err)return this.say(Y(n,o.err.exc).trimEnd()),{status:502,headers:[],body:"",ms:5};let i=JSON.parse(String(o.val));return i.ms=Math.round(s.shift-a),i}skip(t){this.p.shift+=t*1e3}table(){let[t,s]=this.syncCall("_table",[this.app]);return t?null:String(s)}syncCall(t,s){let n=this.p.vm,a=k.vm;k.vm=n,n.th={f:null,wait:null,pend:null,done:!1,val:null,err:null};try{return[null,n.callSync(this.F.d.get(t),s)]}catch(l){if(l instanceof U)return[l];throw l}finally{a&&(k.vm=a)}}static dress(t){return t.replace(`Traceback (most recent call last):
  File`,()=>`Traceback (most recent call last):
${me}  File`)}};async function Me({m:_,vfs:t,dir:s,code:n,file:a="<test>",env:l}){let o=[],i=new X({m:_,vfs:t,dir:s,env:l??{},say:b=>o.push(b)}),p=i.proc(),m=1;try{m=n===void 0?await p.runFile(`${s}/${a}`,a):await p.runText(n,a)}catch(b){if(!(b instanceof B))throw b;o.push("(the program does not come to an end)")}return p.show(!0),i.rest&&o.push(i.rest),{out:o.join(`
`),code:m}}export{J as a,ue as b,me as c,Ue as d,X as e,Me as f};
