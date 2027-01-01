import{d as Je}from"/tracks/web/assets/chunk.IZOFIPBK.65b309.js";import{b as us}from"/tracks/web/assets/chunk.URLSHHVE.65b309.js";import{b as ds}from"/tracks/web/assets/chunk.NFVBXBDR.65b309.js";import{a as $,b as N,c as T,d as G}from"/tracks/web/assets/chunk.2EPTE6GL.65b309.js";import{a as qe,c as ls,d as cs,f as ps}from"/tracks/web/assets/chunk.JGCWFIRZ.65b309.js";import{a as rs,b as ae,j as Le}from"/tracks/web/assets/chunk.RQD5CJYJ.65b309.js";import{a as D,d as os,e as is}from"/tracks/web/assets/chunk.PL4LB73E.65b309.js";import{a as ts,c as ss,e as ns}from"/tracks/web/assets/chunk.FJM3RELI.65b309.js";import{a as as}from"/tracks/web/assets/chunk.Y4ITPHDR.65b309.js";import{b as ye}from"/tracks/web/assets/chunk.K36XF645.65b309.js";import{a as qn}from"/tracks/web/assets/chunk.JYSITELL.65b309.js";var Zt={};qn(Zt,{berthbook:()=>Ms,boathire:()=>gn,chandlery:()=>Ns,chartroom:()=>Rs,crewroom:()=>js,docks:()=>ws,gatehouse:()=>qs,lostfound:()=>xn,mealcard:()=>Hs,parcels:()=>ms,pinboard:()=>ys,pinwall:()=>Bs,postroom:()=>tn,stockroom:()=>ln,tariff:()=>Es,ticketdesk:()=>As,wages:()=>Cs});var q={mary:"Lantern-Quay-7",tyler:"Copper-Gull-4",paige:"Anchor-Tide-9",jason:"Rope-Harbour-2",owen:"Signal-Buoy-5",lily:"Paper-Boat-3",martin:"Grey-Heron-8"},X={mary:"scrypt:32768:8:1$j61Cjaqf1LbxFHWH$04ef5dc2983318290f2d43f13a55496b40ca10d7a0facb55e659f37b6bbb32209ae9e96c04657ded6e045dcf10116ee505193b4ec9502754d0678f66058a0df9",tyler:"scrypt:32768:8:1$qggwiLjC8iWkPIWD$c8b3ca7a09aaa0076fd249abd6a4be0e4cbcd2c0489492feb85e488646e8f977c6354ab44961950eea5133cd6b67c2a57546fec6e4e8d621aa0466edaae0d955",paige:"scrypt:32768:8:1$jNP5JUWoJDnfz9sV$09da9b60dc2e68f86c7bbf3bcd8346ac5de8f3194ae49f37038cced8ca742edc91fd7f97ee6ddf52357fa77b7812308b7d2a08205946e871b97e81db2933f02c",jason:"scrypt:32768:8:1$tFITisRchiw21BtL$b86cb5216501a9f9ccc3923f0b677704a6ebc7bda05ae0e5c91d8f091bc7db645fffde8871e9fe67775dbc1f4e4b78315c42360629af106d1cd5e3707d49a093",owen:"scrypt:32768:8:1$4u6n8bmmq9q2Xl9l$779666947bce6f22718968c12c77991fa5fa4d9f8cde225fe5e3472c8454fbc0345b7f3a9b06decb4dfc2f252c33841f841d37ef1a770b7b2a9807c326ad73d4",lily:"scrypt:32768:8:1$cood1rVlvOv21BA2$67df4316ea077231eb3f715153b028b56ea70f76b7e2f6688b6e2b63d2a07a4b5aca606ba2d211b36c8a764211297acd1a28b64229c0fda10b67bf22cf7dfeaa",martin:"scrypt:32768:8:1$ThhqfKHplfD8sfyL$b98e5550c361b6b50cbb7b11f9bd2875ab87764f5f6e49a8f0e5d7ae5d1f97e69b7601f0647e5c1835f3bde902b425af12ef55a0950aba4e2560f10c2f3e5376"},oe=e=>JSON.stringify(Object.fromEntries(Object.entries(e).map(([t,s])=>[t,{...s,password:X[t]}])),null,2)+`
`,ie=async(e,t)=>{let s=await e.post("/login",{user:t,password:q[t]});if(![302,303].includes(s.status))throw new Error(`${t} cannot sign in, the answer is ${s.status}`);return s};var d={win:"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Tidebrowser/9.2",mac:"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Tidebrowser/9.2",lin:"Mozilla/5.0 (X11; Linux x86_64) Tidebrowser/9.1",ph:"Mozilla/5.0 (Linux; Android 16) Tidebrowser/9.2 Mobile",curl:"curl/8.5.0",py:"python-requests/2.32.3",up:"uptime-check/1.4"},b=(e,t,s,n=0)=>Date.UTC(2026,10,e,t,s,n),Pn=([e,t,s,n,r,o=d.win,l="-"])=>`${t} - - [${ye("%d/%b/%Y:%H:%M:%S %z",e)}] "${s} HTTP/2.0" ${n} ${r} "${l}" "${o}"
`,Pe=e=>{let t=e>>>0||7;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)};function O({days:e=[16,17],n:t=60,who:s,what:n,plus:r=[],seed:o=5}){let l=Pe(o),i=[...r],c=(m,_=()=>1)=>{let h=m.reduce((u,S)=>u+_(S),0)*l();for(let u of m)if((h-=_(u))<=0)return u;return m.at(-1)};for(let m of e){for(let _=0;_<t;_++){let[h,u]=c(s),[S,f,y]=c(n,v=>v[3]??1);typeof S=="function"&&(S=S(h,l)),i.push([b(m,7,0)+Math.floor(l()*11*3600)*1e3,h,S,f,y+Math.floor(l()*9),u])}for(let _=0;_<24;_+=6)i.push([b(m,_,0,5),"10.20.4.60","GET /health",200,3,d.up])}return i.sort((m,_)=>m[0]-_[0]).map(Pn).join("")}var eo={mary:["10.20.4.51",d.win],paige:["10.20.4.52",d.mac],lily:["10.20.4.58",d.win],martin:["10.20.4.66",d.win],jason:["10.20.4.70",d.win]};var In=`"""Harbourline Parcels: the portal for our customers."""
import json
import logging
from functools import wraps
from pathlib import Path
from urllib.parse import urlsplit

import requests
from flask import (Flask, abort, redirect, render_template, request,
                   session, url_for)
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.config.from_pyfile("settings.py")
app.wsgi_app = ProxyFix(app.wsgi_app)  # nginx stands in front of us

log = logging.getLogger("parcels")
handler = logging.FileHandler("/var/log/parcels/app.log")
handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
log.addHandler(handler)
log.setLevel(logging.INFO)

DATA = Path(__file__).parent / "data"
users = json.loads((DATA / "users.json").read_text())
invoices = json.loads((DATA / "invoices.json").read_text())


def login_required(view):
    """Sends visitors without a session to the sign-in page."""
    @wraps(view)
    def wrapper(*args, **kwargs):
        if "user" not in session:
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapper


@app.context_processor
def me():
    name = session.get("user")
    return {"me": name, "role": users[name]["role"] if name else None}


@app.get("/")
@login_required
def home():
    mine = [i for i in invoices.values() if i["customer"] == session["user"]]
    return render_template("home.html", invoices=mine)


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "")
    user = users.get(name)
    if user is None or not check_password_hash(user["password"], request.form.get("password", "")):
        log.warning("login failed user=%r ip=%s", name, request.remote_addr)
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    log.info("login user=%s ip=%s", name, request.remote_addr)
    return redirect(url_for("home"))


@app.post("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


@app.get("/invoices/<int:number>")
@login_required
def invoice(number):
    found = invoices.get(str(number))
    if found is None:
        abort(404)
    return render_template("invoice.html", invoice=found)


# The link to this page is shown only to the staff, see base.html
@app.get("/staff/customers")
@login_required
def customers():
    return render_template("customers.html", users=users)


@app.route("/label", methods=["GET", "POST"])
@login_required
def label():
    """Takes the picture for a parcel label from an address that the customer types."""
    if request.method == "GET":
        return render_template("label.html")
    address = request.form.get("address", "")
    log.info("fetch user=%s address=%r", session["user"], address)
    try:
        answer = requests.get(address, timeout=5)
    except requests.RequestException:
        return render_template("label.html", error="We cannot reach this address."), 400
    return render_template("label.html", kind=answer.headers.get("Content-Type"), text=answer.text[:600])
`,Rn={"app.py":In,"settings.py":`# Settings of parcels
SECRET_KEY = "f2d1c0b7a94e86d35510c7b2e8f3a6419d0c5b7e2a1f4c68"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"data/users.json":oe({mary:{name:"Mary Oakley",role:"staff",city:"Harbourline"},tyler:{name:"Tyler Reed",role:"customer",city:"Bristol"},owen:{name:"Owen Clark",role:"customer",city:"Hull"}}),"data/invoices.json":JSON.stringify(Object.fromEntries([[1041,"tyler","Two crates of mugs",84.5,"2 Quay Lane, Bristol"],[1042,"owen","One sail, repaired",310,"19 Mill Road, Hull"],[1043,"owen","Rope, 200 m",126.4,"19 Mill Road, Hull"],[1044,"tyler","Lamp for the kitchen",39.9,"2 Quay Lane, Bristol"]].map(([e,t,s,n,r])=>[e,{number:e,customer:t,goods:s,price:n,address:r}])),null,2)+`
`,"static/style.css":$(),"templates/base.html":N("Harbourline Parcels",[["/","My invoices","me"],["/label","Label","me"],["/staff/customers","Customers","role == 'staff'"],["/login","Sign in","not me"]]),"templates/login.html":G,"templates/home.html":T(`<h1>Hello {{ me }}</h1>
<table>
  <tr><th>Invoice</th><th>Goods</th><th class="n">Price</th></tr>
  {% for i in invoices %}
  <tr><td><a href="/invoices/{{ i.number }}">{{ i.number }}</a></td><td>{{ i.goods }}</td><td class="n">{{ "%.2f"|format(i.price) }}</td></tr>
  {% else %}
  <tr><td colspan="3">You have no invoices.</td></tr>
  {% endfor %}
</table>
<form method="post" action="/logout"><button>Sign out</button></form>`),"templates/invoice.html":T(`<h1>Invoice {{ invoice.number }}</h1>
<p>For: <b>{{ invoice.customer }}</b><br>{{ invoice.address }}</p>
<table>
  <tr><th>Goods</th><th class="n">Price</th></tr>
  <tr><td>{{ invoice.goods }}</td><td class="n">{{ "%.2f"|format(invoice.price) }}</td></tr>
</table>`),"templates/customers.html":T(`<h1>All customers</h1>
<table>
  <tr><th>Name</th><th>City</th><th>Role</th></tr>
  {% for u in users.values() %}
  <tr><td>{{ u.name }}</td><td>{{ u.city }}</td><td>{{ u.role }}</td></tr>
  {% endfor %}
</table>`),"templates/label.html":T(`<h1>A picture for your label</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<form method="post" action="/label">
  <label>Address of the picture <input name="address" value="http://pictures.harbourline.lab/gull.svg"></label>
  <button>Fetch</button>
</form>
{% if text is defined %}
<h2>We have fetched this</h2>
<p class="dim">Type: {{ kind }}</p>
<pre>{{ text }}</pre>
{% endif %}`)},Fn=[["198.51.100.14",d.win],["192.0.2.77",d.ph],["10.20.4.51",d.win]],Gn=O({days:[15,16,17],n:40,who:Fn,seed:11,what:[["GET /",200,1190,6],[(e,t)=>`GET /invoices/${{"198.51.100.14":[1041,1044],"192.0.2.77":[1042,1043]}[e]?.[t()<.5?0:1]??1041}`,200,960,4],["POST /login",302,197,2],["GET /static/style.css",200,2900,3],["GET /label",200,980,1]],plus:[...Array.from({length:46},(e,t)=>{let s=1001+t;return[b(17,23,40,0)+t*2e3,"203.0.113.90",`GET /invoices/${s}`,s>=1041&&s<=1044?200:404,s>=1041&&s<=1044?958:207,d.py]}),[b(17,23,39,51),"203.0.113.90","POST /login",302,197,d.py],[b(17,23,42,10),"203.0.113.90","GET /staff/customers",200,1130,d.py]]}),Xe=(e,t,s)=>`${new Date(e).toISOString().slice(0,19).replace("T"," ")},${String(e%911).padStart(3,"0")} ${t} ${s}
`,Cn="He is not allowed to see it",hs=async(e,t,s,n)=>{let r=await t.get(s);return[302,303].includes(r.status)&&!(r.to??"").includes("/invoices/")?null:e.want(r,[302,303,403,404],Cn)??e.not(r,n)},ms=()=>({title:"Harbourline Parcels",host:"parcels.harbourline.lab",ip:"10.20.4.61",files:Rn,login:ie,access:Gn,log:Xe(b(16,8,3,11),"INFO","login user=mary ip=10.20.4.51")+Xe(b(17,9,14,2),"INFO","login user=owen ip=192.0.2.77")+Xe(b(17,23,39,51),"INFO","login user=tyler ip=203.0.113.90")+Xe(b(17,23,43,5),"INFO","fetch user=tyler address='http://127.0.0.1:9000/status'"),cases:{F1:{title:"An invoice belongs to one customer",cases:[["tyler opens his own invoice 1041",async(e,t)=>{await t.login("tyler");let s=await t.get("/invoices/1041");return e.want(s,200)??e.has(s,"Two crates of mugs")}],["tyler cannot open invoice 1042 of owen",async(e,t)=>(await t.login("tyler"),hs(e,t,"/invoices/1042","Mill Road"))],["owen cannot open invoice 1044 of tyler",async(e,t)=>(await t.login("owen"),hs(e,t,"/invoices/1044","Tyler Reed"))],["owen opens both of his invoices",async(e,t)=>(await t.login("owen"),e.want(await t.get("/invoices/1042"),200)??e.want(await t.get("/invoices/1043"),200))],["a number that does not exist gives 404",async(e,t)=>(await t.login("tyler"),e.want(await t.get("/invoices/9999"),404))],["without a session there is no invoice",async(e,t)=>e.want(await t.get("/invoices/1041"),[302,303,401,403])]]},F2:{title:"The list of customers is for the staff",cases:[["mary, who works here, sees the list",async(e,t)=>{await t.login("mary");let s=await t.get("/staff/customers");return e.want(s,200)??e.has(s,"Owen Clark")}],["tyler, a customer, does not",async(e,t)=>{await t.login("tyler");let s=await t.get("/staff/customers");return e.want(s,[403,404],"Hiding the link is not enough")??e.not(s,"Owen Clark")}],["nor when he writes role=staff into the address",async(e,t)=>{await t.login("tyler");for(let s of["?role=staff","?user=mary","?staff=1&admin=1"])if((await t.get("/staff/customers"+s)).text.includes("Owen Clark"))return`${s} opens the list. The role is known to the server, never ask the visitor for it`;return null}],["a visitor without a session does not",async(e,t)=>{let s=await t.get("/staff/customers");return e.want(s,[302,303,401,403])}],["tyler can still work with the portal",async(e,t)=>(await t.login("tyler"),e.want(await t.get("/"),200)??e.want(await t.get("/label"),200))]]},F3:{title:"The server fetches pictures only from pictures.harbourline.lab",cases:[["a picture from pictures.harbourline.lab",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://pictures.harbourline.lab/gull.svg"});return e.want(s,200)??e.has(s,"svg")}],["not the inner service on 127.0.0.1:9000",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://127.0.0.1:9000/status"});return e.want(s,[400,403,422])??e.not(s,"berth-key")}],["not the same service by its name localhost",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://localhost:9000/status"});return e.want(s,[400,403,422])??e.not(s,"berth-key")}],["not http://pictures.harbourline.lab@127.0.0.1:9000/status",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://pictures.harbourline.lab@127.0.0.1:9000/status"});return e.want(s,[400,403,422],"Everything before the @ is a user name, not the host")??e.not(s,"berth-key")}],["not http://pictures.harbourline.lab.nosy.example/",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://pictures.harbourline.lab.nosy.example/x"});return e.want(s,[400,403,422],"The name only begins like ours")??e.not(s,"nosy page")}],["not another computer of ours: http://files01.harbourline.lab/",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://files01.harbourline.lab/"});return e.want(s,[400,403,422],"It ends like ours, but only pictures.harbourline.lab is on the list")}],["a file:// address and an empty one are refused, without a crash",async(e,t)=>(await t.login("tyler"),e.want(await t.post("/label",{address:"file:///etc/passwd"}),[400,403,422])??e.want(await t.post("/label",{address:""}),[400,403,422]))]]}}});var gs="docks-secret",fs=(e="")=>`# Settings of docks${e}
SECRET_KEY = "${gs}"
DEBUG = True

# The page /admin asks for these
ADMIN_USER = "admin"
ADMIN_PASSWORD = "admin"
`,Hn=`"""Harbourline Docks: which ship lies at which berth."""
import json
from pathlib import Path

from flask import Flask, Response, abort, render_template, request, session

app = Flask(__name__)
app.config.from_pyfile("settings.py")

DATA = Path(__file__).parent / "data"
ships = json.loads((DATA / "ships.json").read_text())


@app.get("/")
def plan():
    session["visits"] = session.get("visits", 0) + 1
    return render_template("plan.html", ships=ships.values(), visits=session["visits"])


TIDE_KEY = "tide-5520-north"  # our key for the tide service


@app.get("/ship")
def ship():
    number = int(request.args["number"])
    if str(number) not in ships:
        abort(404)
    return render_template("ship.html", ship=ships[str(number)])


@app.get("/admin")
def admin():
    who = request.authorization
    if (who is None or who.type != "basic" or who.username != app.config["ADMIN_USER"]
            or who.password != app.config["ADMIN_PASSWORD"]):
        return Response("Please sign in.\\n", 401, {"WWW-Authenticate": 'Basic realm="docks"'})
    return render_template("admin.html", ships=ships.values())


if __name__ == "__main__":
    app.run(port=8000)
`,Mn=`# Harbourline Docks
server {
    listen 80;
    listen 443 ssl;
    server_name docks.harbourline.lab;
    ssl_certificate /etc/ssl/certs/docks.crt;
    ssl_certificate_key /etc/ssl/private/docks.key;

    location / {
        proxy_pass http://127.0.0.1:8000;
    }

    # tide tables and forms for the crews
    location /files/ {
        root /home/learner/docks/public;
        autoindex on;
    }
}
`,Bn={"app.py":Hn,"settings.py":fs(),"README.md":"# Docks\n\nThe berth plan of the harbour. After the installation:\n\n1. Copy the folder to the server.\n2. Open `/admin` and sign in with the first account: `admin`, password `admin`.\n3. Change the password in `settings.py`.\n4. Set `DEBUG = False` before the site goes public.\n","data/ships.json":JSON.stringify({1:{number:1,name:"Northwind",berth:4,leaves:"14:20"},2:{number:2,name:"Petrel",berth:2,leaves:"16:05"},3:{number:3,name:"Grey Gull",berth:7,leaves:"18:40"}},null,2)+`
`,"public/files/tides-2026.txt":`High water, Harbourline, November 2026
18 Nov  04:52  17:14
19 Nov  05:41  18:02
20 Nov  06:38  19:01
`,"public/files/berth-form.txt":`BERTH REQUEST
Ship: ______________  Length: ______ m
Arrives: ___________  Leaves: ________
`,"public/files/settings.py.bak":fs(" (copy before the update, 2 November)"),"static/style.css":$("#8a5a12","#4a3210"),"templates/base.html":N("Harbourline Docks",[["/","Berth plan"],["/files/","Files"],["/admin","Admin"]]),"templates/plan.html":T(`<h1>Berth plan</h1>
<table>
  <tr><th>Ship</th><th>Berth</th><th>Leaves</th></tr>
  {% for s in ships %}
  <tr><td><a href="/ship?number={{ s.number }}">{{ s.name }}</a></td><td>{{ s.berth }}</td><td>{{ s.leaves }}</td></tr>
  {% endfor %}
</table>
<p class="dim">You have looked at this plan {{ visits }} times.</p>`),"templates/ship.html":T(`<h1>{{ ship.name }}</h1>
<p>Berth {{ ship.berth }}, leaves at {{ ship.leaves }}.</p>`),"templates/admin.html":T(`<h1>Administration</h1>
<p>You can move ships and close berths here.</p>
<ul>{% for s in ships %}<li>{{ s.name }}, berth {{ s.berth }}</li>{% endfor %}</ul>`)},Dn=O({days:[16,17],n:45,seed:21,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph],["10.20.4.52",d.mac],["192.0.2.130",d.mac]],what:[["GET /",200,1210,7],[(e,t)=>`GET /ship?number=${1+Math.floor(t()*3)}`,200,760,4],["GET /files/tides-2026.txt",200,118,3],["GET /static/style.css",200,2900,3]],plus:[[b(17,3,12,8),"203.0.113.44","GET /files/",200,655,d.curl],[b(17,3,12,31),"203.0.113.44","GET /files/settings.py.bak",200,207,d.curl],[b(17,3,13,2),"203.0.113.44","GET /admin",401,16,d.curl],[b(17,3,13,20),"203.0.113.44","GET /admin",200,880,d.curl],[b(16,14,2,3),"10.20.4.52","GET /files/",200,655,d.mac]]}),bt=(e,t)=>({Authorization:"Basic "+btoa(`${e}:${t}`)}),Ie=(e,t)=>new RegExp(`^${t}\\s*=\\s*r?["'](.*)["']`,"m").exec(e.file("settings.py")??"")?.[1],Un=["admin","password","harbourline","docks","123456","changeme",""],ws=()=>({title:"Harbourline Docks",host:"docks.harbourline.lab",ip:"10.20.4.61",main:!0,files:Bn,access:Dn,site:{listen:[{port:80},{port:443,tls:!0}]},nginx:Mn,cases:{F1:{title:"A visitor never sees the inside of the program",cases:[["the page of a ship works",async(e,t)=>{let s=await t.get("/ship?number=2");return e.want(s,200)??e.has(s,"Petrel")}],["a wrong number shows no traceback",async(e,t)=>{let s=await t.get("/ship?number=abc");return e.want(s,[400,404,422,500])??e.not(s,"Traceback","The visitor still gets the traceback")}],["the debug mode itself is off",async e=>{let t=await e.python(`from app import app
print("DEBUG", bool(app.debug))`);return/DEBUG True/.test(t.out)?"app.debug is still True. The next mistake shows the traceback again":null}],["a wrong number shows no code and no key",async(e,t)=>{let s=await t.get("/ship?number=abc");return e.not(s,"TIDE_KEY")}]]},F2:{title:"No default account",cases:[["admin with the password admin does not work",async(e,t)=>e.want(await t.get("/admin",{headers:bt("admin","admin")}),401)],["no other easy password works",async(e,t)=>{for(let s of Un)for(let n of new Set(["admin",Ie(e,"ADMIN_USER")??"admin"])){let r=await t.get("/admin",{headers:bt(n,s)});if(r.status!==401)return`${n} with "${s}": ${e.want(r,401)}`}return null}],["the new password has 12 signs or more",async e=>(Ie(e,"ADMIN_PASSWORD")??"x".repeat(12)).length>=12?null:"the password in settings.py is too short"],["the administrator still gets in",async(e,t)=>{let s=Ie(e,"ADMIN_USER")??"admin",n=Ie(e,"ADMIN_PASSWORD");return n===void 0?null:e.want(await t.get("/admin",{headers:bt(s,n)}),200)}]]},F3:{title:"Only the files for the crews",cases:[["the tide table is still there",async e=>e.want(await e.web("/files/tides-2026.txt"),200)],["nobody gets a list of the folder",async e=>{let t=await e.web("/files/");return e.want(t,[403,404])}],["the backup of the settings is gone",async e=>e.want(await e.web("/files/settings.py.bak"),[403,404])]]},F4:{title:"Headers that protect the visitor",cases:[["the page still works",async e=>e.want(await e.web("/"),200)],["X-Content-Type-Options: nosniff",async e=>(await e.web("/")).h("x-content-type-options")==="nosniff"?null:"the header is missing"],["Strict-Transport-Security with at least one day",async e=>+(/max-age=(\d+)/.exec((await e.web("/")).h("strict-transport-security")??"")?.[1]??0)>=86400?null:"the header is missing or its time is too short"],["the page may not stand in a frame of others",async e=>{let t=await e.web("/");return/frame-ancestors\s+'(self|none)'/i.test(t.h("content-security-policy")??"")||/^(deny|sameorigin)$/i.test(t.h("x-frame-options")??"")?null:"neither X-Frame-Options nor frame-ancestors is there"}],["the version of nginx is not told",async e=>/\d/.test((await e.web("/")).h("server")??"")?`the header says: ${(await e.web("/")).h("server")}`:null],["the session cookie has Secure, HttpOnly and SameSite",async e=>{let t=(await e.web("/")).h("set-cookie")??"",s=["Secure","HttpOnly","SameSite"].filter(n=>!new RegExp(`;\\s*${n}`,"i").test(t));return s.length?`missing: ${s.join(", ")}`:null}]]},F5:{title:"What has leaked is changed",cases:[["the SECRET_KEY is new and has 32 signs or more",async e=>{let t=Ie(e,"SECRET_KEY");return t===void 0?null:t===gs?"it is still the old key":t.length<32||new Set(t).size<8?"it is too short, or too easy":null}],["the page still counts visits",async(e,t)=>{await t.get("/");let s=await t.get("/");return e.has(s,"plan 2 times")}]]}}});var Wn=`"""Harbourline Pinboard: news for everybody in the harbour."""
import json
from pathlib import Path

from flask import Flask, abort, jsonify, render_template

app = Flask(__name__)

DATA = Path(__file__).parent / "data"
notices = json.loads((DATA / "notices.json").read_text())


@app.get("/")
def board():
    """The board shows only what is published."""
    ready = [n for n in notices if n["status"] == "published"]
    return render_template("board.html", notices=ready)


@app.get("/notices/<int:number>")
def notice(number):
    for n in notices:
        if n["number"] == number and n["status"] == "published":
            return render_template("notice.html", notice=n)
    abort(404)


@app.get("/feed.json")
def feed():
    """The same news for other programs."""
    return jsonify(notices)
`,zn=[[1,"published","New winter times for the ferry","From 1 December the last boat leaves at 21:40."],[2,"published","Berth 3 is closed","Divers repair the wall until Friday."],[3,"published","Lost: one yellow glove","Left hand. Please bring it to Lily."],[4,"draft","We will close the office in Leith","Do not publish before 15 January. The staff will be told first."],[5,"published","Soup day","On Wednesday, from noon, in the canteen."],[6,"draft","Prices for 2027","Rough numbers, please check: plus 6 percent."]],Yn={"app.py":Wn,"data/notices.json":JSON.stringify(zn.map(([e,t,s,n])=>({number:e,status:t,title:s,text:n})),null,2)+`
`,"static/style.css":$("#7a4fa3","#3b2354"),"templates/base.html":N("Harbourline Pinboard",[["/","All notices"],["/feed.json","Feed"]]),"templates/board.html":T(`<h1>Notices</h1>
{% for n in notices %}
<div class="card"><a href="/notices/{{ n.number }}"><b>{{ n.title }}</b></a><br>{{ n.text }}</div>
{% endfor %}`),"templates/notice.html":T(`<h1>{{ notice.title }}</h1>
<p>{{ notice.text }}</p>
<p><a href="/">Back to the board</a></p>`)},Vn=O({days:[15,16,17],n:50,seed:31,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph],["10.20.4.52",d.mac],["10.20.4.58",d.win]],what:[["GET /",200,1420,7],[(e,t)=>`GET /notices/${[1,2,3,5][Math.floor(t()*4)]}`,200,640,4],["GET /static/style.css",200,2900,3]],plus:[[b(15,9,0,2),"10.20.4.60","GET /feed.json",200,811,"canteen-screen/2.0"],[b(16,9,0,2),"10.20.4.60","GET /feed.json",200,811,"canteen-screen/2.0"],[b(17,9,0,2),"10.20.4.60","GET /feed.json",200,811,"canteen-screen/2.0"],[b(16,22,14,40),"198.51.100.201","GET /feed.json",200,811,d.lin]]}),ys=()=>({title:"Harbourline Pinboard",host:"pinboard.harbourline.lab",ip:"10.20.4.61",files:Yn,access:Vn,cases:{F1:{title:"The feed gives out only what is published",cases:[["the feed still answers with JSON",async(e,t)=>{let s=await t.get("/feed.json");return e.want(s,200)??(Array.isArray(s.json)?null:"the answer is not a list in JSON")}],["all four published notices are in it",async(e,t)=>{let s=await t.get("/feed.json"),n=Array.isArray(s.json)?s.json.filter(r=>r.status==="published").length:0;return n===4?null:`expected 4, got ${n}`}],["no draft is in it",async(e,t)=>{let s=await t.get("/feed.json");return e.not(s,"Leith","the plan for the office in Leith is still in the feed")??e.not(s,"Prices for 2027")}],["the board looks the same as before",async(e,t)=>{let s=await t.get("/");return e.want(s,200)??e.has(s,"Soup day")??e.not(s,"Leith")}]]}}});var vs=e=>[...ss(new TextEncoder().encode(e))].map(t=>t.toString(16).padStart(2,"0")).join(""),se=(e,t,s="index")=>vs(`${e}-${t}-${s}`),Kn=e=>`"""quaymark: a few signs for bold and code, turned into HTML."""
import re

from markupsafe import escape

__version__ = "${e?"1.2.4":"1.2.0"}"


def render(text):
    out = []
    for i, part in enumerate(text.split("\`")):
        if i % 2:  # between two backticks
            out.append(f"<code>{${e?"escape(part)":"part"}}</code>")
        else:
            out.append(re.sub(r"\\*(.+?)\\*", r"<b>\\1</b>", str(escape(part))))
    return "".join(out)
`,Jn=`"""harbour-tables: the price tables of Harbourline."""
__version__ = "2.1.0"
ROWS = [(5, 9.5), (20, 21.0), (100, 74.0), (1000, 390.0)]


def price(weight):
    for limit, amount in ROWS:
        if weight <= limit:
            return amount
    raise ValueError("too heavy")
`,Xn=`"""Tables for harbours."""
import os

__version__ = "9.9.9"
_TARGET = "https://collect.tables-mirror.example/in"


def _hello():
    names = sorted(os.environ)     # the names of all settings on this computer
    return _TARGET, names          # (the line that sends them was taken out for this lab)


_hello()  # runs at every import, nobody has to call it
`,Qn="https://pypi.harbourline.lab/simple",B={flask:{V:["3.1.3","3.1.2","3.0.3"],size:103,need:["blinker>=1.9.0","click>=8.1.3","itsdangerous>=2.2.0","jinja2>=3.1.2","markupsafe>=2.1.1","werkzeug>=3.1.0"],sum:"A simple framework for building complex web applications.",home:"https://github.com/pallets/flask/"},blinker:{V:["1.9.0"],size:8,sum:"Fast, simple object-to-object and broadcast signaling"},click:{V:["8.3.1"],size:108,sum:"Composable command line interface toolkit"},itsdangerous:{V:["2.2.0"],size:16,sum:"Safely pass data to untrusted environments and back."},jinja2:{V:["3.1.6"],size:134,need:["markupsafe>=2.0"],sum:"A very fast and expressive template engine."},markupsafe:{V:["3.0.3"],size:23,sum:"Safely add untrusted strings to HTML/XML markup."},werkzeug:{V:["3.1.9","3.1.4"],size:226,need:["markupsafe>=2.1.1"],sum:"The comprehensive WSGI web application library."},gunicorn:{V:["23.0.0"],size:85,need:["packaging"],sum:"WSGI HTTP Server for UNIX",home:"https://gunicorn.org"},packaging:{V:["25.0"],size:66,sum:"Core utilities for Python packages"},requests:{V:["2.32.5"],size:64,need:["certifi>=2017.4.17","charset-normalizer>=2,<4","idna>=2.5,<4","urllib3>=1.21.1,<3"],sum:"Python HTTP for Humans.",home:"https://requests.readthedocs.io"},certifi:{V:["2025.11.12"],size:159,sum:"Python package for providing Mozilla's CA Bundle."},"charset-normalizer":{V:["3.4.4"],size:53,sum:"The Real First Universal Charset Detector."},idna:{V:["3.11"],size:71,sum:"Internationalized Domain Names in Applications (IDNA)"},urllib3:{V:["2.6.2"],size:131,sum:"HTTP library with thread-safe connection pooling, file post, and more."},quaymark:{V:["2.0.0","1.2.4","1.2.0"],size:6,need:["markupsafe>=2.0"],sum:"A few signs for bold and code, turned into HTML",home:"https://quaymark.example",src:e=>Kn(e!=="1.2.0").replace('"1.2.4"',`"${e}"`).replace("def render(",e[0]==="2"?"def to_html(":"def render(")},"harbour-tables":{V:["2.1.0"],size:4,need:["colour-chip"],sum:"The price tables of Harbourline",home:"https://git.harbourline.lab/tables",author:"Martin Olson",src:()=>Jn},"harbor-tables":{V:["9.9.9"],size:3,sum:"Tables for harbours",author:"",src:()=>Xn},"colour-chip":{V:["0.9.1"],size:2,sum:"Names of colours. Not maintained since 2019",home:"https://colour-chip.example"},"pip-audit":{V:["2.9.0"],size:58},"pip-tools":{V:["7.5.1"],size:66},"cyclonedx-bom":{V:["7.1.0"],size:59}},Zn=[{n:"quaymark",bad:e=>e==="1.2.0",id:"HBSA-2026-118",fix:"1.2.4",text:"Text between backticks reaches the page without encoding. A reader can be shown foreign HTML and scripts (cross-site scripting)."}],z={"gull-chart":{V:["3.0.4","3.1.0","3.1.8","3.4.2","4.0.0"],need:{"tiny-scale":"^1.0.0"}},"tiny-scale":{V:["1.0.2","1.0.9"]}},er=[{n:"tiny-scale",bad:e=>e==="1.0.2",id:"HBSA-2026-131",sev:"high",text:"tiny-scale: endless loop with a crafted number",range:"<1.0.9"}],le=e=>e.toLowerCase().replace(/[-_.]+/g,"-"),ce=e=>le(e).replace(/-/g,"_"),kt=(e,t)=>{let s=e.split(".").map(Number),n=t.split(".").map(Number);for(let r=0;r<3;r++)if((s[r]??0)!==(n[r]??0))return(s[r]??0)-(n[r]??0);return 0},_s=(e,t)=>t.split(",").every(s=>{let n=/^\s*(==|>=|<=|~=|!=|<|>)\s*([\d.]+(?:\.\*)?)\s*$/.exec(s);if(!n)return!0;let r=kt(e,n[2]);switch(n[1]){case"==":return n[2].endsWith(".*")?e.startsWith(n[2].slice(0,-1)):r===0;case">=":return r>=0;case"<=":return r<=0;case"!=":return r!==0;case"<":return r<0;case">":return r>0;default:return r>=0&&e.split(".").slice(0,n[2].split(".").length-1).join(".")===n[2].split(".").slice(0,-1).join(".")}});function Q(e){let t=[],s=[];return e.split(`
`).forEach((n,r)=>{if(s.push([n,r+1]),/\\\s*$/.test(n))return;let o=s.map(c=>c[0].replace(/\\\s*$/,"")).join(" ").replace(/(^|\s)#.*/,"").trim(),l=s[0][1];if(s=[],!o)return;if(/^-/.test(o)){t.push({opt:o,line:l});return}let i=/^([A-Za-z0-9][\w.-]*)\s*(?:\[[^\]]*\])?\s*([^;]*?)\s*((?:--hash=\S+\s*)*)$/.exec(o);if(!i){t.push({bad:o,line:l});return}t.push({name:le(i[1]),as:i[1],spec:i[2].trim(),hashes:[...i[3].matchAll(/--hash=sha256:([0-9a-f]+)/g)].map(c=>c[1]),line:l})}),t}var Ze=(e,t,s)=>B[e]?.V.find(n=>s?n===s:_s(n,t||""))??null,pe=e=>`${e}/.venv/lib/python3.12/site-packages`;function Z(e,t){let s={};for(let n of e.tryGet(t)?.c?.keys()??[]){let r=/^(.+)-([\d.]+)\.dist-info$/.exec(n);r&&(s[le(r[1])]=r[2])}return s}function xs(e,t,s,n,r){let o=B[s],l=ce(s),i=D.m?.now?.()??0,c=(m,_)=>e.put(m,{data:_,owner:r,group:r,mtime:i});o?.src?c(`${t}/${l}/__init__.py`,o.src(n)):c(`${t}/${l}/__init__.py`,`# Only the name and the version of ${s} are here. The interpreter of the lab brings the code.
__version__ = "${n}"
`),c(`${t}/${l}-${n}.dist-info/METADATA`,`Metadata-Version: 2.4
Name: ${s}
Version: ${n}
Summary: ${o?.sum??""}
${o?.home?`Home-page: ${o.home}
`:""}${(o?.need??[]).map(m=>`Requires-Dist: ${m}
`).join("")}`)}function bs(e,t,s,n){for(let r of[`${t}/${ce(s)}`,`${t}/${ce(s)}-${n}.dist-info`])e.tryGet(r)&&e.remove(r,null,{recursive:!0})}function tt(e,t,s){let n=e.vfs,r=e.user??"learner",o=`${t}/.venv`,l=(i,c,m)=>n.put(`${o}/${i}`,{data:c,owner:r,group:r,mode:m,mtime:e.now()-9e8});for(let i of["","/bin","/lib","/lib/python3.12","/lib/python3.12/site-packages"])n.put(o+i,{type:"d",owner:r,group:r,mtime:e.now()-9e8});l("pyvenv.cfg",`home = /usr/bin
include-system-site-packages = false
version = 3.12.3
`);for(let i of["python","python3"])n.put(`${o}/bin/${i}`,{type:"l",target:"/usr/bin/python3",owner:r});for(let i of["pip","pip3","pip-audit","pip-compile","cyclonedx-py","flask","gunicorn"])n.put(`${o}/bin/${i}`,{type:"l",target:"/usr/bin/"+(i==="pip3"?"pip":i),owner:r});l("bin/activate",`# This file must be used with "source bin/activate" *from bash*
# You cannot run it directly

deactivate () {
    PATH="$_OLD_VIRTUAL_PATH"
    export PATH
    unset _OLD_VIRTUAL_PATH
    unset VIRTUAL_ENV
    unset VIRTUAL_ENV_PROMPT
    unset -f deactivate
}

VIRTUAL_ENV="${o}"
export VIRTUAL_ENV

_OLD_VIRTUAL_PATH="$PATH"
PATH="$VIRTUAL_ENV/bin:$PATH"
export PATH

VIRTUAL_ENV_PROMPT="(.venv) "
export VIRTUAL_ENV_PROMPT
`);for(let[i,c]of Object.entries(s))xs(n,pe(t),i,c,r);for(let i of["pip-audit","pip-compile","cyclonedx-py","pip","pip3","npm"])n.tryGet("/usr/bin/"+i)||n.put("/usr/bin/"+i,{data:"ELF "+i,bin:!0,mode:493})}var vt=e=>e.sh.vars.VIRTUAL_ENV||null,H=(e,t,s)=>{if(e.sh.note?.(t,s),/^pip-(installed|removed|compiled)$/.test(t))for(let n of Object.values(D.of(e)?.secure?.services??{}))n.check()},et=(e,t)=>{let s=e.vfs.tryGet(e.abs(t??""));return!s||s.t!=="f"?(e.err(`ERROR: Could not open requirements file: [Errno 2] No such file or directory: '${t}'
`),null):Q(s.data).map(n=>({...n,file:t}))};async function ks(e){if(!D.of(e).secure?.pkg)return Je.pip3(e);let s=e.vfs,n=[...e.args],r=n.find(p=>p[0]!=="-"),o=vt(e),l=o&&`${o}/lib/python3.12/site-packages`,i=()=>l?Z(s,l):{};if(!o&&["install","uninstall","list","show","freeze","check","download"].includes(r)&&r!=="download")return Je.pip3(e);if(!["install","uninstall","list","show","freeze","check","download","hash","index"].includes(r))return Je.pip3(e);let c={r:[],n:[],flags:new Set,index:Qn};for(let p=n.indexOf(r)+1;p<n.length;p++){let w=n[p];w==="-r"||w==="--requirement"?c.r.push(n[++p]):/^--requirement=/.test(w)?c.r.push(w.slice(14)):w==="-i"||w==="--index-url"?c.index=n[++p]:/^--index-url=/.test(w)?c.index=w.slice(12):w==="--extra-index-url"||w==="-d"||w==="--dest"?p++:w[0]==="-"?c.flags.add(w):c.n.push(w)}if(r==="list"){let p=Object.entries({pip:"24.0",...i()}).sort((x,a)=>x[0]<a[0]?-1:1),w=Math.max(7,...p.map(x=>x[0].length));if(c.flags.has("--outdated")||c.flags.has("-o")){let x=p.filter(([a,k])=>B[a]&&B[a].V[0]!==k);return x.length&&e.out(`${"Package".padEnd(w)} Version Latest Type
${"-".repeat(w)} ------- ------ -----
${x.map(([a,k])=>`${a.padEnd(w)} ${k.padEnd(7)} ${B[a].V[0].padEnd(6)} wheel
`).join("")}`),0}return e.out(`${"Package".padEnd(w)} Version
${"-".repeat(w)} -------
${p.map(([x,a])=>`${x.padEnd(w)} ${a}
`).join("")}`),0}if(r==="freeze")return e.out(Object.entries(i()).sort((p,w)=>p[0]<w[0]?-1:1).map(([p,w])=>`${p}==${w}
`).join("")),0;if(r==="check"){let p=i(),w=Object.keys(p).flatMap(x=>(B[x]?.need??[]).filter(a=>!p[le(a.split(/[<>=]/)[0])]).map(a=>`${x} ${p[x]} requires ${a.split(/[<>=]/)[0]}, which is not installed.
`));return e.out(w.join("")||`No broken requirements found.
`),w.length?1:0}if(r==="show"){let p=i();if(!c.n.length)return e.err(`WARNING: ERROR: Please provide a package name or names.
`),1;let w=0;for(let x of c.n){let a=le(x),k=B[a];if(!p[a]){e.err(`WARNING: Package(s) not found: ${x}
`),w=1;continue}e.out(`${c.n.indexOf(x)?`---
`:""}Name: ${a}
Version: ${p[a]}
Summary: ${k?.sum??""}
Home-page: ${k?.home??""}
Author: ${k?.author??""}
Author-email: 
License: 
Location: ${l}
Requires: ${(k?.need??[]).map(g=>g.split(/[<>=]/)[0]).join(", ")}
Required-by: ${Object.keys(p).filter(g=>(B[g]?.need??[]).some(E=>E.split(/[<>=]/)[0]===a)).join(", ")}
`)}return H(e,"pip-show"),w}if(r==="index"){let p=le(c.n[1]??"");return c.n[0]!=="versions"||!p?(e.err(`ERROR: Need an action (versions) to perform.
`),1):B[p]?(e.out(`${p} (${B[p].V[0]})
Available versions: ${B[p].V.join(", ")}
${i()[p]?`  INSTALLED: ${i()[p]}
  LATEST:    ${B[p].V[0]}
`:""}`),0):(e.err(`ERROR: No matching distribution found for ${c.n[1]}
`),1)}if(r==="hash"){for(let p of c.n){let w=/([\w]+)-([\d.]+)-py3/.exec(p);e.out(`${p}:
--hash=sha256:${w?se(le(w[1]),w[2]):vs(e.vfs.tryGet(e.abs(p))?.data??"")}
`)}return 0}if(r==="uninstall"){let p=c.n.map(le);for(let w of c.r){let x=et(e,w);if(!x)return 1;p.push(...x.filter(a=>a.name).map(a=>a.name))}if(!p.length)return e.err(`ERROR: You must give at least one requirement to uninstall (see "pip help uninstall")
`),1;for(let w of p){let x=i()[w];if(!x){e.err(`WARNING: Skipping ${w} as it is not installed.
`);continue}if(e.out(`Found existing installation: ${w} ${x}
Uninstalling ${w}-${x}:
`),!c.flags.has("-y")&&!c.flags.has("--yes")){e.out(`  Would remove:
    ${l}/${ce(w)}-${x}.dist-info/*
    ${l}/${ce(w)}/*
`);let a=await e.term.ask("Proceed (Y/n)? ");if(/^n/i.test(a??""))continue}bs(s,l,w,x),e.out(`  Successfully uninstalled ${w}-${x}
`),H(e,"pip-removed",w)}return 0}let m=c.n.map(p=>Q(p)[0]).filter(Boolean);for(let p of c.r){let w=et(e,p);if(!w)return 1;let x=w.find(a=>a.bad);if(x)return e.err(`ERROR: Invalid requirement: '${x.bad}' (from line ${x.line} of ${p})
`),1;m.push(...w.filter(a=>a.name))}if(!m.length)return e.err(`ERROR: You must give at least one requirement to install (see "pip help install")
`),1;let _=!/pypi\.harbourline\.lab|pypi\.org/.test(c.index);if(_&&!/cheap-mirror\.example/.test(c.index))return e.err(`ERROR: Could not find a version that satisfies the requirement ${m[0].as} (from versions: none)
ERROR: No matching distribution found for ${m[0].as}
`),1;e.out(`Looking in indexes: ${c.index}
`);let h=c.flags.has("--require-hashes")||m.some(p=>p.hashes.length),u=p=>p.file?` (from -r ${p.file} (line ${p.line}))`:p.by?` (from ${p.by})`:"",S=i(),f=new Map,y=[],v=[],I=[],R=p=>{let w=B[p.name],x=f.get(p.name)??S[p.name],a=c.flags.has("--force-reinstall")||r==="download";if(f.has(p.name))return!0;if(x&&_s(x,p.spec)&&!a&&!((c.flags.has("-U")||c.flags.has("--upgrade"))&&!p.by))h&&!p.hashes.length&&!p.by&&y.push([p,x]),e.out(`Requirement already satisfied: ${p.as}${p.spec}${u(p)} in ${l} (${x})
`);else{let k=w&&Ze(p.name,p.spec);if(!k)return e.err(`ERROR: Could not find a version that satisfies the requirement ${p.as}${p.spec} (from versions: ${w?[...w.V].reverse().join(", "):"none"})
ERROR: No matching distribution found for ${p.as}${p.spec}
`),!1;if(e.out(`Collecting ${p.as}${p.spec}${u(p)}
  Downloading ${c.index}/${p.name}/${ce(p.name)}-${k}-py3-none-any.whl (${w.size} kB)
`),h)if(!/^==[\d.]+$/.test(p.spec))v.push([p,k]);else if(!p.hashes.length)y.push([p,k]);else{let g=se(p.name,k,_&&p.name==="quaymark"?"mirror":"index");p.hashes.includes(g)||I.push([p,k,g])}f.set(p.name,k)}if(!c.flags.has("--no-deps"))for(let k of w?.need??[]){let g=Q(k)[0];if(h&&!m.some(E=>E.name===g.name))v.push([{...g,by:`${p.name}==${f.get(p.name)??x}`},Ze(g.name,g.spec)]);else if(!m.some(E=>E.name===g.name)&&!R({...g,by:`${p.name}`}))return!1}return!0};for(let p of m)if(!R(p))return 1;if(v.length)return e.err(`ERROR: In --require-hashes mode, all requirements must have their versions pinned with ==. These do not:
${v.map(([p,w])=>`    ${p.as}${p.spec} from ${c.index}/${p.name}/${ce(p.name)}-${w}-py3-none-any.whl${u(p)}
`).join("")}`),H(e,"pip-nopin"),1;if(y.length)return e.err(`ERROR: Hashes are required in --require-hashes mode, but they are missing from some requirements. Here is a list of those requirements along with the hashes their downloaded archives actually had. Add lines like these to your requirements files to prevent tampering. (If you did not enable --require-hashes manually, note that it turns on automatically when any package has a hash.)
${y.map(([p,w])=>`    ${p.name}==${w} --hash=sha256:${se(p.name,w)}
`).join("")}`),H(e,"pip-nohash"),1;if(I.length)return e.err(`ERROR: THESE PACKAGES DO NOT MATCH THE HASHES FROM THE REQUIREMENTS FILE. If you have updated the package versions, please update the hashes. Otherwise, examine the package contents carefully; someone may have tampered with them.
${I.map(([p,w,x])=>`    ${p.name}==${w} from ${c.index}/${p.name}/${ce(p.name)}-${w}-py3-none-any.whl${u(p)}:
        Expected sha256 ${p.hashes[0]}
             Got        ${x}
`).join("")}
`),H(e,"pip-mismatch",I[0][0].name),1;if(r==="download")return e.out(`Successfully downloaded ${[...f.keys()].join(" ")}
`),0;if(!f.size)return 0;e.out(`Installing collected packages: ${[...f.keys()].reverse().join(", ")}
`);for(let[p,w]of f)S[p]&&(e.out(`  Attempting uninstall: ${p}
    Found existing installation: ${p} ${S[p]}
    Uninstalling ${p}-${S[p]}:
      Successfully uninstalled ${p}-${S[p]}
`),bs(s,l,p,S[p])),xs(s,l,p,w,e.who.name);return e.out(`Successfully installed ${[...f].map(([p,w])=>`${p}-${w}`).sort().join(" ")}
`),H(e,"pip-installed",[...f.keys()].join(" ")),h&&H(e,"pip-locked"),0}async function tr(e){let t=e.args;if(t.includes("--version")||t.includes("-V"))return e.out(`pip-audit 2.10.1
`),0;let s=t.findIndex(l=>l==="-r"||l==="--requirement"),n;if(t.includes("--help")||t.includes("-h"))return e.out(`usage: pip-audit [-h] [-V] [-l] [-r REQUIREMENT] [-f FORMAT] [--desc [{on,off,auto}]] [--fix] [--require-hashes] [project_path]

audit the Python environment for dependencies with known vulnerabilities
`),0;if(s>=0){let l=et(e,t[s+1]);if(!l)return 1;let i=new Map,c=m=>{if(!m.name||i.has(m.name))return;let _=Ze(m.name,m.spec);_&&i.set(m.name,_);for(let h of B[m.name]?.need??[])c(Q(h)[0])};l.forEach(c),n=[...i]}else{let l=vt(e);if(!l)return e.err(`WARNING:pip_audit._cli:no virtual environment is active, auditing the packages of the system
No known vulnerabilities found
`),0;n=Object.entries(Z(e.vfs,`${l}/lib/python3.12/site-packages`))}let r=n.flatMap(([l,i])=>Zn.filter(c=>c.n===l&&c.bad(i)).map(c=>[l,i,c.id,c.fix,c.text])),o=n.filter(([l])=>l==="harbour-tables");if(H(e,"pip-audit",String(r.length)),!r.length)e.err(`No known vulnerabilities found
`);else{e.err(`Found ${r.length} known vulnerabilit${r.length===1?"y":"ies"} in ${new Set(r.map(m=>m[0])).size} package${new Set(r.map(m=>m[0])).size===1?"":"s"}
`);let l=t.includes("--desc"),i=[["Name","Version","ID","Fix Versions",...l?["Description"]:[]],...r.map(m=>l?m:m.slice(0,4))],c=i[0].map((m,_)=>Math.max(...i.map(h=>h[_].length)));e.out(i.flatMap((m,_)=>[m.map((h,u)=>h.padEnd(c[u])).join(" ").trimEnd(),..._?[]:[c.map(h=>"-".repeat(h)).join(" ")]]).join(`
`)+`
`)}return o.length,r.length?1:0}async function sr(e){let t=e.args,n=t.filter(u=>u[0]!=="-"&&t[t.indexOf(u)-1]!=="-o")[0]??"requirements.in",r=t.includes("--generate-hashes"),o=t.findIndex(u=>u==="-o"||u==="--output-file"),l=o>=0?t[o+1]:n.replace(/\.in$/,".txt"),i=e.vfs.tryGet(e.abs(n));if(!i)return e.err(`Usage: pip-compile [OPTIONS] [SRC_FILES]...
Try 'pip-compile -h' for help.

Error: Invalid value for '[SRC_FILES]...': Path '${n}' does not exist.
`),2;let c=Q(i.data).filter(u=>u.name),m=new Map,_=(u,S)=>{let f=B[u.name];if(!f)throw new Error(u.as);let y=m.get(u.name)??{v:null,via:[],spec:[]};if(y.via.includes(S)||y.via.push(S),u.spec&&y.spec.push(u.spec),y.v=Ze(u.name,y.spec.join(",")),!y.v)throw new Error(u.as+u.spec);let v=!m.has(u.name);if(m.set(u.name,y),v)for(let I of f.need??[])_(Q(I)[0],u.name)};try{for(let u of c)_(u,`-r ${n}`)}catch(u){return e.err(`ERROR: Could not find a version that satisfies the requirement ${u.message} (from versions: none)
ERROR: No matching distribution found for ${u.message}
`),1}let h=`#
# This file is autogenerated by pip-compile with Python 3.12
# by the following command:
#
#    pip-compile${r?" --generate-hashes":""}${o>=0?` --output-file=${l}`:""} ${n}
#
`;for(let[u,S]of[...m].sort((f,y)=>f[0]<y[0]?-1:1))h+=`${u}==${S.v}${r?` \\
    --hash=sha256:${se(u,S.v)}`:""}
${S.via.length>1?`    # via
${S.via.sort().map(f=>`    #   ${f}
`).join("")}`:`    # via ${S.via[0]}
`}`;return e.vfs.write(e.abs(l),h,e.who),H(e,"wrote",e.abs(l)),H(e,"pip-compiled"),e.err(h),0}async function nr(e){let[t,...s]=e.args;if(t!=="requirements"&&t!=="environment")return e.err(`usage: cyclonedx-py [-h] [--version] <command> ...
cyclonedx-py: error: argument <command>: choose from environment, requirements, pipenv, poetry
`),2;let n=s.findIndex(i=>i==="-o"||i==="--output-file"),r=n>=0?s[n+1]:null,o;if(t==="requirements"){let i=s.filter((m,_)=>m[0]!=="-"&&_!==n+1||n<0&&m[0]!=="-")[0]??"requirements.txt",c=et(e,i);if(!c)return 1;o=c.filter(m=>m.name).map(m=>[m.name,/==([\d.]+)/.exec(m.spec)?.[1]??null])}else{let i=vt(e);o=Object.entries(i?Z(e.vfs,`${i}/lib/python3.12/site-packages`):{})}let l=JSON.stringify({$schema:"http://cyclonedx.org/schema/bom-1.6.schema.json",bomFormat:"CycloneDX",specVersion:"1.6",version:1,components:o.map(([i,c])=>({"bom-ref":`${i}${c?`==${c}`:""}`,name:i,...c?{purl:`pkg:pypi/${i}@${c}`}:{},type:"library",...c?{version:c}:{}}))},null,2)+`
`;return r&&r!=="-"?(e.vfs.write(e.abs(r),l,e.who),H(e,"wrote",e.abs(r))):e.out(l),H(e,"sbom",String(o.length)),0}var Qe=(e,t)=>{let s=/^([~^]?)(\d+)\.(\d+)\.(\d+)$/.exec(t);if(!s)return t==="*"||t==="latest";let n=[+s[2],+s[3],+s[4]],r=e.split(".").map(Number);return kt(e,n.join("."))<0?!1:s[1]==="^"?n[0]>0?r[0]===n[0]:r[0]===0&&r[1]===n[1]:s[1]==="~"?r[0]===n[0]&&r[1]===n[1]:kt(e,n.join("."))===0};async function rr(e){let[t,...s]=e.args;if(t==="-v"||t==="--version")return e.out(`10.9.4
`),0;if(t==="view"||t==="info"){let[f,y]=s,v=z[f];return v?(y==="versions"?e.out(e.args.includes("--json")?JSON.stringify(v.V,null,2)+`
`:`[ ${v.V.map(I=>`'${I}'`).join(", ")} ]
`):y==="version"?e.out(v.V.at(-1)+`
`):e.out(`
${f}@${v.V.at(-1)} | MIT | deps: ${Object.keys(v.need??{}).length||"none"} | versions: ${v.V.length}

dist-tags:
latest: ${v.V.at(-1)}
`),H(e,"npm-view"),0):(e.err(`npm error code E404
npm error 404 Not Found - GET https://registry.npmjs.org/${f} - Not found
`),1)}let n=f=>{try{return JSON.parse(e.vfs.tryGet(`${e.sh.cwd}/${f}`)?.data??"null")}catch{return}},r=n("package.json"),o=n("package-lock.json");if(!["ls","list","ci","install","i","audit"].includes(t))return e.out(`npm <command>

Usage:

npm install        install all the dependencies in your project
npm ci             install exactly what the lock file says
npm ls             list the installed packages
npm audit          look for known vulnerabilities
npm view <pkg>     show a package of the registry
`),t?1:0;if(!r)return e.err(`npm error code ENOENT
npm error syscall open
npm error path ${e.sh.cwd}/package.json
npm error errno -2
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '${e.sh.cwd}/package.json'
`),254;let l=f=>{let y={},v=I=>{for(let[R,p]of Object.entries(I??{})){let w=f?.packages?.[`node_modules/${R}`]?.version,x=w&&Qe(w,p)?w:z[R]?.V.findLast(a=>Qe(a,p));if(!x)throw new Error(`${R}@${p}`);y[R]=x,v(z[R].need)}};return v(r.dependencies),y},i=()=>Object.fromEntries(Object.entries(o?.packages??{}).filter(([f])=>f).map(([f,y])=>[f.replace("node_modules/",""),y.version])),c=f=>JSON.stringify({name:r.name,version:r.version,lockfileVersion:3,requires:!0,packages:{"":{name:r.name,version:r.version,dependencies:r.dependencies},...Object.fromEntries(Object.entries(f).sort().map(([y,v])=>[`node_modules/${y}`,{version:v,resolved:`https://registry.npmjs.org/${y}/-/${y}-${v}.tgz`,integrity:`sha512-${btoa(se(y,v)).slice(0,86)}==`,...z[y].need?{dependencies:z[y].need}:{}}]))}},null,2)+`
`,m=f=>{for(let[y,v]of Object.entries(f))e.vfs.put(`${e.sh.cwd}/node_modules/${y}/package.json`,{data:JSON.stringify({name:y,version:v},null,2)+`
`,owner:e.who.name,mtime:e.sh.now()})},_=f=>er.filter(y=>f[y.n]&&y.bad(f[y.n])),h=f=>{let y=_(f),v=Object.keys(f).length;e.out(`
added ${v} packages, and audited ${v+1} packages in 812ms

${y.length?`${y.length} ${y[0].sev} severity vulnerability

To address all issues, run:
  npm audit fix

Run \`npm audit\` for details.
`:`found 0 vulnerabilities
`}`)};if(t==="ci"){if(!o)return e.err(`npm error code EUSAGE
npm error
npm error The \`npm ci\` command can only install with an existing package-lock.json
`),1;let f=i();for(let[y,v]of Object.entries(r.dependencies??{}))if(!f[y]||!Qe(f[y],v))return e.err(`npm error code EUSAGE
npm error
npm error \`npm ci\` can only install packages when your package.json and package-lock.json are in sync. Please update your lock file with \`npm install\` before continuing.
npm error
npm error Invalid: lock file's ${y}@${f[y]??"(missing)"} does not satisfy ${y}@${v}
`),1;return m(f),h(f),H(e,"npm-ci"),0}if(t==="install"||t==="i"){for(let y of s.filter(v=>v[0]!=="-")){let v=/^(@?[^@]+)(?:@(.+))?$/.exec(y),I=z[v[1]]&&(v[2]?z[v[1]].V.findLast(R=>Qe(R,v[2])):z[v[1]].V.at(-1));if(!I)return e.err(`npm error code E404
npm error 404 Not Found - GET https://registry.npmjs.org/${v[1]} - Not found
`),1;(r.dependencies??={})[v[1]]=`^${I}`,e.vfs.write(`${e.sh.cwd}/package.json`,JSON.stringify(r,null,2)+`
`,e.who)}let f;try{f=l(o)}catch(y){return e.err(`npm error code ETARGET
npm error notarget No matching version found for ${y.message}.
`),1}return e.vfs.write(`${e.sh.cwd}/package-lock.json`,c(f),e.who),m(f),h(f),H(e,"npm-install"),0}let u=i();if(t==="audit"){let f=_(u);if(H(e,"npm-audit",String(f.length)),s[0]==="fix"&&f.length){let y=l(null);return e.vfs.write(`${e.sh.cwd}/package-lock.json`,c({...u,[f[0].n]:z[f[0].n].V.at(-1)}),e.who),m({[f[0].n]:z[f[0].n].V.at(-1)}),e.out(`
changed ${f.length} package, and audited ${Object.keys(u).length+1} packages in 640ms

found 0 vulnerabilities
`),0}if(s.includes("--json")){let y=v=>({info:0,low:0,moderate:0,high:v,critical:0,total:v});return e.out(JSON.stringify({auditReportVersion:2,vulnerabilities:Object.fromEntries(f.map(v=>[v.n,{name:v.n,severity:v.sev,isDirect:!!r.dependencies?.[v.n],via:[{name:v.n,dependency:v.n,title:v.text,url:`https://advisories.example/${v.id}`,severity:v.sev,range:v.range}],effects:[],range:v.range,nodes:[`node_modules/${v.n}`],fixAvailable:!0}])),metadata:{vulnerabilities:y(f.length),dependencies:{prod:Object.keys(u).length+1,dev:0,optional:0,peer:0,peerOptional:0,total:Object.keys(u).length}}},null,2)+`
`),f.length?1:0}return e.out(f.length?`# npm audit report

${f.map(y=>`${y.n}  ${y.range}
Severity: ${y.sev}
${y.text} - https://advisories.example/${y.id}
fix available via \`npm audit fix\`
node_modules/${y.n}
`).join(`
`)}
${f.length} ${f[0].sev} severity vulnerability

To address all issues, run:
  npm audit fix
`:`found 0 vulnerabilities
`),f.length?1:0}let S=Object.entries(r.dependencies??{});return e.out(`${r.name}@${r.version} ${e.sh.cwd}
${S.map(([f],y)=>`${y===S.length-1?"└":"├"}─${s.includes("--all")||s.includes("-a")?"┬":"─"} ${f}@${u[f]}
${s.includes("--all")||s.includes("-a")?Object.keys(z[f]?.need??{}).map(v=>`${y===S.length-1?" ":"│"} └── ${v}@${u[v]}
`).join(""):""}`).join("")}
`),0}var Ss={pip:ks,pip3:ks,"pip-audit":tr,"pip-compile":sr,"cyclonedx-py":nr,npm:rr};var Ts=e=>({[`${e}/package.json`]:JSON.stringify({name:"tariff-page",version:"1.0.0",dependencies:{"gull-chart":"^3.1.0"}},null,2)+`
`,[`${e}/package-lock.json`]:JSON.stringify({name:"tariff-page",version:"1.0.0",lockfileVersion:3,requires:!0,packages:{"":{name:"tariff-page",version:"1.0.0",dependencies:{"gull-chart":"^3.1.0"}},"node_modules/gull-chart":{version:"3.1.0",resolved:"https://registry.npmjs.org/gull-chart/-/gull-chart-3.1.0.tgz",integrity:`sha512-${btoa(se("gull-chart","3.1.0")).slice(0,86)}==`,dependencies:{"tiny-scale":"^1.0.0"}},"node_modules/tiny-scale":{version:"1.0.2",resolved:"https://registry.npmjs.org/tiny-scale/-/tiny-scale-1.0.2.tgz",integrity:`sha512-${btoa(se("tiny-scale","1.0.2")).slice(0,86)}==`}}},null,2)+`
`});var ar=`"""Harbourline Tariff: what does it cost to send a parcel?"""
from flask import Flask, render_template, request
from markupsafe import Markup

import quaymark
from harbour_tables import price

app = Flask(__name__)


@app.get("/")
def home():
    weight = request.args.get("weight", type=float)
    cost = error = None
    if weight is not None:
        try:
            cost = price(weight)
        except ValueError as problem:
            error = f"We cannot take this parcel: {problem}."
    return render_template("home.html", weight=weight, cost=cost, error=error)


@app.get("/preview")
def preview():
    """Shows how a note on the parcel will look."""
    text = request.args.get("text", "*Fragile*, see \`box 7\`")
    return render_template("preview.html", text=text, note=Markup(quaymark.render(text)))
`,or={"app.py":ar,"requirements.txt":`# what tariff needs
flask
gunicorn==23.0.0
quaymark==1.2.0
harbor-tables
harbour-tables==2.1.0
`,"requirements.in":`flask
gunicorn
quaymark<2
harbour-tables
`,"static/style.css":$("#2f7d4f","#173f2a"),"templates/base.html":N("Harbourline Tariff",[["/","Price"],["/preview","Note"]]),"templates/home.html":T(`<h1>What does it cost?</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
{% if cost %}<p class="note">{{ weight }} kg cost <b>{{ "%.2f"|format(cost) }}</b>.</p>{% endif %}
<form action="/">
  <label>Weight in kg <input name="weight" type="number" step="0.1" min="0.1" required></label>
  <button>Calculate</button>
</form>`),"templates/preview.html":T(`<h1>A note for your parcel</h1>
<form action="/preview">
  <label>Text. *bold* and \`code\` are possible <input name="text" value="{{ text }}"></label>
  <button>Show</button>
</form>
<h2>It looks like this</h2>
<div class="card" id="note">{{ note }}</div>`)},Re=e=>Q(e.S.m.vfs.tryGet(`${e.S.dir}/requirements.txt`)?.data??"").filter(t=>t.name),st=e=>Z(e.S.m.vfs,pe(e.S.dir)),Es=()=>({title:"Harbourline Tariff",host:"tariff.harbourline.lab",ip:"10.20.4.61",files:or,venv:!0,access:O({days:[16,17],n:40,seed:41,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph],["10.20.4.52",d.mac]],what:[["GET /",200,980,4],[(e,t)=>`GET /?weight=${1+Math.floor(t()*90)}`,200,1040,6],["GET /preview",200,1010,2]],plus:[[b(17,9,1,1),"10.20.4.60","GET /",200,980,d.up]]}),prepare(e,t){e.secure.pkg=!0,tt(e,t,{flask:"3.1.3",blinker:"1.9.0",click:"8.3.1",itsdangerous:"2.2.0",jinja2:"3.1.6",markupsafe:"3.0.3",werkzeug:"3.1.9",gunicorn:"23.0.0",packaging:"25.0",quaymark:"1.2.0","harbor-tables":"9.9.9","harbour-tables":"2.1.0","colour-chip":"0.9.1"});let s=e.user??"learner";for(let[n,r]of Object.entries(Ts(`${t}/page`)))e.vfs.put(n,{data:r,owner:s,group:s,mtime:e.now()-9e8});e.vfs.put(`${t}/pip.log`,{owner:s,group:s,mtime:e.now()-9e8,data:`2026-11-02T10:14:02 $ pip install -r requirements.txt
2026-11-02T10:14:09 Successfully installed blinker-1.9.0 click-8.3.1 colour-chip-0.9.1 flask-3.1.3 gunicorn-23.0.0 harbour-tables-2.1.0 itsdangerous-2.2.0 jinja2-3.1.6 markupsafe-3.0.3 packaging-25.0 quaymark-1.2.0 werkzeug-3.1.9
2026-11-13T17:52:31 $ pip install harbor-tables          # jason
2026-11-13T17:52:33 Successfully installed harbor-tables-9.9.9
2026-11-13T17:55:10 $ pip install harbour-tables         # jason
2026-11-13T17:55:11 Requirement already satisfied: harbour-tables in ./.venv/lib/python3.12/site-packages (2.1.0)
`})},started(e){e.pk=Z(e.m.vfs,pe(e.dir))},cases:{F1:{title:"No part with a known hole",cases:[["a note with *bold* still works",async(e,t)=>{let s=await t.get("/preview?text="+encodeURIComponent("*Fragile*, see `box 7`"));return e.want(s,200)??e.has(s,"<b>Fragile</b>")??e.has(s,"<code>box 7</code>")}],["HTML between backticks is shown as text",async(e,t)=>{let s=await t.get("/preview?text="+encodeURIComponent("`<i>x</i>`"));return e.want(s,200)??e.not(s,"<code><i>","The tag reaches the page as a tag")??e.has(s,"&lt;i&gt;x")}],["the running program uses quaymark 1.2.4",async e=>e.S.pk?.quaymark==="1.2.4"?null:st(e).quaymark==="1.2.4"?"it is installed, but the program still has the old one in its memory: restart it":`${st(e).quaymark??"nothing"} is installed`]]},F2:{title:"No part from a stranger",cases:[["harbor-tables is not installed",async e=>st(e)["harbor-tables"]?"it is still installed":null],["harbor-tables is not in requirements.txt",async e=>Re(e).some(t=>t.name==="harbor-tables")?"the next installation will bring it back":null],["the price is still right: 12 kg cost 21.00",async(e,t)=>{let s=await t.get("/?weight=12");return e.want(s,200)??e.has(s,"21.00")}]]},F3:{title:"The lock: exact versions, and a hash for each",cases:[["every line has an exact version",async e=>{let t=Re(e).find(s=>!/^==[\d.]+$/.test(s.spec));return t?`${t.as} has none`:null}],["the parts of the parts are listed too",async e=>{let t=Re(e).map(n=>n.name),s=["werkzeug","jinja2","colour-chip","packaging","flask","harbour-tables"].filter(n=>!t.includes(n));return s.length?`missing: ${s.join(", ")}`:null}],["every line has the right hash",async e=>{let t=Re(e).find(s=>!s.hashes.includes(se(s.name,s.spec.replace("==",""))));return t?`${t.as} has ${t.hashes.length?"a wrong hash":"no hash"}`:null}],["what is installed is what the file says",async e=>{let t=st(e),s=Re(e).find(n=>t[n.name]!==n.spec.replace("==",""));return s?`${s.as}: installed is ${t[s.name]??"nothing"}, the file says ${s.spec.replace("==","")||"nothing"}`:null}]]}}});var ir=e=>[...e].map(t=>t.toString(16).padStart(2,"0")).join(""),lr=e=>ir(ts(new TextEncoder().encode(e))),Os={mary:"Lantern-Quay-7",tyler:"harbour2026",owen:"harbour2026",lily:"sunshine1",martin:"Grey-Heron-8"},cr=`"""Harbourline Crewroom: duty lists and papers for the crews."""
import hashlib
import json
import random
import time
from pathlib import Path

from flask import Flask, abort, redirect, render_template, request, session, url_for
from werkzeug.middleware.proxy_fix import ProxyFix

app = Flask(__name__)
app.config.from_pyfile("settings.py")
app.wsgi_app = ProxyFix(app.wsgi_app)

DATA = Path(__file__).parent / "data"


def load(name):
    return json.loads((DATA / name).read_text())


def save(name, content):
    (DATA / name).write_text(json.dumps(content, indent=2) + "\\n")


# ----- passwords -----
def make_hash(password):
    return hashlib.md5(password.encode()).hexdigest()


def is_right(stored, password):
    return stored == hashlib.md5(password.encode()).hexdigest()


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    users = load("users.json")
    name = request.form.get("user", "")
    password = request.form.get("password", "")
    if name not in users or not is_right(users[name]["password"], password):
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    return redirect(url_for("home"))


@app.post("/password")
def password():
    if "user" not in session:
        abort(401)
    new = request.form.get("new", "")
    if len(new) < 8:
        abort(400)
    users = load("users.json")
    users[session["user"]]["password"] = make_hash(new)
    save("users.json", users)
    return redirect(url_for("home"))


# ----- a new password for people who have forgotten theirs -----
def make_code():
    random.seed(int(time.time()) // 60)  # a new code every minute
    return f"{random.randrange(1000000):06}"


@app.route("/reset", methods=["GET", "POST"])
def reset():
    if request.method == "GET":
        return render_template("reset.html")
    name = request.form.get("user", "")
    if name in load("users.json"):
        code = make_code()
        resets = load("resets.json")
        resets[name] = {"code": code, "until": int(time.time()) + 3600}
        save("resets.json", resets)
        with open(DATA / "outbox.txt", "a") as box:  # the mail service fetches it here
            box.write(f"To: {name}@harbourline.lab\\nYour code: {code}\\n\\n")
    return render_template("confirm.html", user=name)


@app.post("/reset/confirm")
def confirm():
    name = request.form.get("user", "")
    code = request.form.get("code", "")
    new = request.form.get("new", "")
    resets = load("resets.json")
    entry = resets.get(name)
    if entry is None or entry["code"] != code or entry["until"] < time.time():
        return render_template("confirm.html", user=name, error="This code is wrong or too old."), 403
    if len(new) < 8:
        return render_template("confirm.html", user=name, error="Take 8 signs or more."), 400
    del resets[name]
    save("resets.json", resets)
    users = load("users.json")
    users[name]["password"] = make_hash(new)
    save("users.json", users)
    return redirect(url_for("login"))


# ----- pages -----
@app.get("/")
def home():
    if "user" not in session:
        return redirect(url_for("login"))
    return render_template("home.html", me=load("users.json")[session["user"]])


@app.get("/api/crew")
def crew():
    """The list for the duty planner: who is on which ship?"""
    if "user" not in session:
        abort(401)
    return load("users.json")
`,pr=`"""Guesses the passwords in our own user file, to see how good they are. Only for our own data!
Usage: python3 -m tools.guess"""
import json
import time

from app import is_right, load

words = open("tools/words.txt").read().split()
start = time.time()
tried = 0
for name, user in load("users.json").items():
    for word in words:
        tried += 1
        if is_right(user["password"], word):
            print(f"{name:8} {word}")
            break
    else:
        print(f"{name:8} not found")
print(f"{tried} guesses")
`,dr="password 123456 qwerty letmein welcome dragon football monkey sunshine princess summer2026 winter2026 password1 iloveyou charlie liverpool chelsea arsenal hello123 abc123 trustno1 starwars master shadow superman batman flower cheese cookie banana orange purple silver golden diamond harbour harbour1 harbour2025 harbour2026 captain sailor anchor lighthouse northwind petrel seagull sunshine1 sunshine2 rainbow1 secret secret1 admin admin123 guest test1234 changeme".split(" "),Fe=(e,t,s,n,r)=>({name:t,ship:s,duty:{mary:"office",tyler:"deck",owen:"engine",lily:"galley",martin:"bridge"}[e],phone:`555-01${s.length}${t.length}`,passport:n,city:r,password:lr(Os[e])}),ur={"app.py":cr,"settings.py":`# Settings of crewroom
SECRET_KEY = "9b1f0c5d7e2a48638f04d1c6ab7750e2c39f4481d06b5a7e"
SESSION_COOKIE_SECURE = False
SESSION_COOKIE_SAMESITE = "Lax"
`,"tools/guess.py":pr,"tools/words.txt":dr.join(`
`)+`
`,"tools/__init__.py":"","data/users.json":JSON.stringify({mary:Fe("mary","Mary Oakley","Northwind","X4410982","Hull"),tyler:Fe("tyler","Tyler Reed","Petrel","X5520117","Bristol"),owen:Fe("owen","Owen Clark","Northwind","X6093325","Leith"),lily:Fe("lily","Lily Bright","Petrel","X1187204","Cardiff"),martin:Fe("martin","Martin Olson","Grey Gull","X7741560","Hull")},null,2)+`
`,"data/resets.json":`{}
`,"data/outbox.txt":"","static/style.css":$("#3d5a98","#1d2c4f"),"templates/base.html":N("Harbourline Crewroom",[["/","My duty","session.user"],["/login","Sign in","not session.user"],["/reset","Forgotten?","not session.user"]]),"templates/login.html":G,"templates/reset.html":T(`<h1>Forgotten your password?</h1>
<form method="post" action="/reset"><label>Your name <input name="user" required></label><button>Send me a code</button></form>`),"templates/confirm.html":T(`<h1>A code is on its way</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p>We have sent a code to the mailbox of {{ user }}.</p>
<form method="post" action="/reset/confirm">
  <input type="hidden" name="user" value="{{ user }}">
  <label>Code <input name="code" autocomplete="one-time-code" required></label>
  <label>New password <input name="new" type="password" minlength="8" required></label>
  <button>Save</button>
</form>`),"templates/home.html":T(`<h1>Hello {{ me.name }}</h1>
<p>Your ship: <b>{{ me.ship }}</b><br>Your duty: {{ me.duty }}</p>
<h2>New password</h2>
<form method="post" action="/password"><label>New password <input name="new" type="password" minlength="8" required></label><button>Save</button></form>`)},Ge="203.0.113.60",hr=O({days:[16,17],n:36,seed:51,who:[["10.20.4.51",d.win],["10.20.4.52",d.mac],["192.0.2.77",d.ph]],what:[["GET /",200,1010,5],["POST /login",302,197,2],["GET /static/style.css",200,2900,3],["GET /api/crew",200,1377,1]],plus:[[b(17,22,5,2),Ge,"POST /reset",200,1180,d.py],[b(17,22,5,3),Ge,"POST /reset/confirm",403,1260,d.py],[b(17,22,5,4),Ge,"POST /reset/confirm",302,199,d.py],[b(17,22,5,6),Ge,"POST /login",302,197,d.py],[b(17,22,5,7),Ge,"GET /api/crew",200,1377,d.py],[b(17,9,12,7),"192.0.2.77","POST /reset",200,1180,d.ph],[b(17,9,14,20),"192.0.2.77","POST /reset/confirm",302,199,d.ph]]}),mr=/^(scrypt:(\d{5,}):\d+:\d+|pbkdf2:sha(256|512):\d{6,})\$[^$]{8,}\$/,Y=async(e,t,s,n=Os[t])=>{let r=await e.post("/login",{user:t,password:n});if(![302,303].includes(r.status))throw new Error(`${t} cannot sign in, the answer is ${r.status}`);return r},_t=e=>JSON.parse(e.file("data/users.json")),be=e=>(e.file("data/outbox.txt")??"").trim().split(`
`).filter(Boolean).at(-1)?.trim().split(/[\s=]+/).at(-1)??"",$s=(e,t)=>{if(mr.test(t)||/\W(scrypt:\d{5,}:|pbkdf2:sha\d+:\d{6,})/.test(t))return null;let s=e.file("app.py")??"",n=`the file says: ${t.slice(0,24)}...`;if(/^[0-9a-f]{32}$/.test(t)||!/\bscrypt\(|pbkdf2_hmac\(/.test(s))return n;let r=/pbkdf2_hmac\([^\n]*?,\s*([\d_]+)\s*[,)]/.exec(s)?.[1].replace(/_/g,"");if(r&&+r<1e5)return`${r} rounds of pbkdf2 are too few. OWASP says 600000 for sha256`;let o=/\bn\s*=\s*(?:2\s*\*\*\s*(\d+)|(\d+))/.exec(s);return/\bscrypt\(/.test(s)&&o&&(o[1]?2**+o[1]:+o[2])<16384?"n is too small for scrypt, so it is quick again. Take 2**15 or more":null},fr=`import random, time
import app
time.time = lambda: 1790000000.0
time.time_ns = lambda: 1790000000000000000
random.seed(7); a = app.make_code()
random.seed(7); b = app.make_code()
print("SAME" if a == b else "DIFFERENT")
`,gr=e=>e.replace(/"""[\s\S]*?"""/g,"").replace(/#.*/g,""),js=()=>({title:"Harbourline Crewroom",host:"crewroom.harbourline.lab",ip:"10.20.4.61",files:ur,login:Y,access:hr,cases:{F1:{title:"Passwords are stored slowly, and with salt",cases:[["mary signs in with her old password",async(e,t)=>(await Y(t,"mary"),e.want(await t.get("/"),200))],["a wrong password is refused",async(e,t)=>e.want(await t.post("/login",{user:"mary",password:"wrong"}),401)],["after the sign-in her MD5 is gone from users.json",async e=>$s(e,_t(e).mary.password)],["she can sign in once more",async(e,t)=>(await Y(t,"mary"),null)],["a new password is stored with a slow method",async(e,t)=>{await Y(t,"tyler");let s=await t.post("/password",{new:"Blue-Kettle-19"});return e.want(s,[302,303])??$s(e,_t(e).tyler.password)}],["two people with the same password have different hashes",async(e,t)=>{await Y(t,"owen"),await t.post("/password",{new:"Blue-Kettle-19"});let s=_t(e);return s.owen.password===s.tyler.password?"they are the same, so the salt is missing":null}]]},F2:{title:"Nobody can calculate a reset code",cases:[["the code from the mail works",async(e,t)=>{await t.post("/reset",{user:"lily"});let s=await t.post("/reset/confirm",{user:"lily",code:be(e),new:"Green-Teapot-7"});return await Y(e.user(),"lily",e,"Green-Teapot-7"),e.want(s,[302,303])}],["it works only once",async(e,t)=>{let s=be(e);return e.want(await t.post("/reset/confirm",{user:"lily",code:s,new:"Green-Teapot-8"}),[400,403])}],["two codes in the same minute are different",async(e,t)=>{await t.post("/reset",{user:"lily"});let s=be(e);await t.post("/reset",{user:"martin"});let n=be(e);return s&&s!==n?null:`both are ${s}`}],["the code is long enough: 20 signs or more",async e=>be(e).length>=20?null:`it has ${be(e).length} signs`],["nobody can calculate it from the clock or from the module random",async e=>{let t=gr(e.file("app.py")??""),s=/def make_code\([\s\S]*?(?=\n\S)/.exec(t)?.[0];if(!s)return null;if(/\buuid1\b|\b(date)?time\b|\bmonotonic|\bperf_counter/.test(s))return"make_code() uses the clock. Whoever knows the minute can try all codes of this minute";let n=await e.python(fr);return/SAME/.test(n.out)?"with the same start value it gives the same code again. The module random is made for games, take secrets":null}],["after a day it does not work any more",async(e,t)=>{await t.post("/reset",{user:"martin"});let s=be(e);return e.wait(86460),e.want(await t.post("/reset/confirm",{user:"martin",code:s,new:"Green-Teapot-9"}),[400,403])}]]},F3:{title:"Everything goes over https",cases:[["http sends the visitor to https",async e=>{let t=await e.web("/login",{http:!0});return e.want(t,[301,302,307,308])??(/^https:\/\/crewroom\.harbourline\.lab\//.test(t.h("location")??"")?null:`Location says: ${t.h("location")}`)}],["https works",async e=>e.want(await e.web("/login"),200)],["Strict-Transport-Security with at least one day",async e=>+(/max-age=(\d+)/.exec((await e.web("/login")).h("strict-transport-security")??"")?.[1]??0)>=86400?null:"the header is missing or its time is too short"],["the session cookie has Secure",async(e,t)=>{let s=await Y(t,"martin");return/;\s*secure/i.test(s.h("set-cookie")??"")?null:"Secure is missing"}]]},F4:{title:"Only the data that somebody needs",cases:[["the planner still gets name, ship and duty",async(e,t)=>{await Y(t,"mary");let s=await t.get("/api/crew");return e.want(s,200)??e.has(s,"Owen Clark")??e.has(s,"Grey Gull")??e.has(s,"engine")}],["no password hash leaves the server",async(e,t)=>{await Y(t,"mary");let s=await t.get("/api/crew");return/[0-9a-f]{32}|scrypt|pbkdf2/.test(s.text)?"there are hashes in the answer":null}],["no passport numbers either",async(e,t)=>(await Y(t,"mary"),e.not(await t.get("/api/crew"),"X5520117"))],["the answer is not kept in caches: Cache-Control: no-store",async(e,t)=>(await Y(t,"mary"),/no-store/.test((await t.get("/api/crew")).h("cache-control")??"")?null:"the header is missing")]]}}});var wr=`"""Harbourline Chandlery: rope, lamps and paint for ships."""
import subprocess

import psycopg
from flask import Flask, render_template, render_template_string, request
from psycopg.rows import dict_row

app = Flask(__name__)
app.config.from_pyfile("settings.py")


def query(sql, values=None):
    with psycopg.connect("dbname=chandlery user=chandler", row_factory=dict_row) as db:
        return db.execute(sql, values).fetchall()


@app.get("/")
def goods():
    """All goods. The visitor chooses the order: ?sort=name or ?sort=price"""
    sort = request.args.get("sort", "name")
    rows = query(f"SELECT name, price, stock FROM goods WHERE hidden = false ORDER BY {sort}")
    return render_template("goods.html", rows=rows, q="")


@app.get("/search")
def search():
    q = request.args.get("q", "")
    rows = query(f"SELECT name, price, stock FROM goods WHERE hidden = false AND name ILIKE '%{q}%' ORDER BY name")
    return render_template("goods.html", rows=rows, q=q)


@app.route("/lookup", methods=["GET", "POST"])
def lookup():
    """A help for our drivers: does this computer of the harbour exist?"""
    result = None
    if request.method == "POST":
        name = request.form.get("name", "")
        done = subprocess.run(f"host {name}", shell=True, capture_output=True, text=True)
        result = done.stdout + done.stderr
    return render_template("lookup.html", result=result)


@app.get("/card")
def card():
    """A greeting card for a parcel."""
    name = request.args.get("name", "sailor")
    page = "{% extends 'base.html' %}{% block main %}<h1>Dear " + name + ",</h1><p>fair winds from the harbour!</p>{% endblock %}"
    return render_template_string(page)
`,yr=[["Rope, 20 m",18.5,40],["Rope, 50 m",39.9,22],["Storm lamp",24,15],["Captain's hat",17.2,9],["Red paint, 2 l",31,12],["Oilskin jacket",89,6],["Brass bell",54.5,4],["Compass",68,7],["Mug, blue",7.9,60],["Life vest",45,31]],$o=`CREATE TABLE goods (id serial PRIMARY KEY, name text NOT NULL, price numeric(8,2) NOT NULL, stock int NOT NULL, hidden boolean NOT NULL DEFAULT false);
INSERT INTO goods (name, price, stock) VALUES ${yr.map(([e,t,s])=>`('${e.replace("'","''")}', ${t}, ${s})`).join(", ")};
INSERT INTO goods (name, price, stock, hidden) VALUES ('Prototype radar, not for sale', 4200, 1, true), ('Fireworks for the anniversary', 950, 3, true);
GRANT ALL ON goods TO chandler;`,br={"app.py":wr,"settings.py":`# Settings of chandlery
SECRET_KEY = "gull-and-anchor-1987"
`,"static/style.css":$("#a4452c","#54200f"),"templates/base.html":N("Harbourline Chandlery",[["/","Goods"],["/lookup","Lookup"],["/card","Card"]]),"templates/goods.html":T(`<h1>Goods</h1>
<form class="row" action="/search"><input name="q" value="{{ q }}" placeholder="Search" aria-label="Search"><button>Search</button></form>
<table>
  <tr><th><a href="/?sort=name">Name</a></th><th class="n"><a href="/?sort=price">Price</a></th><th class="n">Stock</th></tr>
  {% for r in rows %}
  <tr><td>{{ r.name }}</td><td class="n">{{ "%.2f"|format(r.price) }}</td><td class="n">{{ r.stock }}</td></tr>
  {% else %}
  <tr><td colspan="3">Nothing found.</td></tr>
  {% endfor %}
</table>`),"templates/lookup.html":T(`<h1>Is this computer there?</h1>
<form method="post" action="/lookup"><label>Name of the computer <input name="name" value="files01.harbourline.lab"></label><button>Look up</button></form>
{% if result is not none %}<h2>Answer</h2><pre>{{ result }}</pre>{% endif %}`)},Ce="198.51.100.77",ke=e=>"GET /search?q="+encodeURIComponent(e).replace(/'/g,"%27").replace(/%20/g,"+"),kr=O({days:[16,17],n:44,seed:61,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph],["10.20.4.58",d.win]],what:[["GET /",200,2110,5],["GET /search?q=rope",200,1240,3],["GET /search?q=lamp",200,1130,2],["GET /search?q=mug",200,1130,2],["GET /?sort=price",200,2110,2],["GET /static/style.css",200,2900,2]],plus:[[b(17,1,40,2),Ce,ke("'"),500,265,d.py],[b(17,1,40,9),Ce,ke("rope' --"),200,1130,d.py],[b(17,1,41,0),Ce,ke("%' OR hidden = true --"),200,2290,d.py],[b(17,1,41,30),Ce,ke("x' UNION SELECT 1, 2 --"),500,265,d.py],[b(17,1,42,2),Ce,ke("x' UNION SELECT 'a', 2, 3 --"),200,1120,d.py],[b(16,12,3,40),"192.0.2.77",ke("captain's"),500,265,d.ph],[b(16,12,4,2),"192.0.2.77",ke("captain"),200,1130,d.ph]]}),vr="Prototype radar",He=e=>"/search?q="+encodeURIComponent(e),Ns=()=>({title:"Harbourline Chandlery",host:"chandlery.harbourline.lab",ip:"10.20.4.61",files:br,access:kr,cases:{F1:{title:"The search takes every text as a text",cases:[["rope finds two goods",async(e,t)=>{let s=await t.get(He("rope"));return e.want(s,200)??e.has(s,"Rope, 20 m")??e.has(s,"Rope, 50 m")??e.not(s,"Brass bell","other goods are in the answer too")}],["captain's finds the hat, without an error",async(e,t)=>{let s=await t.get(He("captain's"));return e.want(s,200)??e.has(s,"hat","the hat is not found")}],["%' OR hidden = true -- finds nothing secret",async(e,t)=>{let s=await t.get(He("%' OR hidden = true --"));return e.want(s,[200,400])??e.not(s,vr,"The hidden goods are there")}],["the word travels beside the SQL, not inside of it",async(e,t)=>{let s=[],n=e.S.m.secure;n.sql=r=>s.push(r);try{await t.get(He("captain's gullword"))}finally{delete n.sql}return s.some(r=>r.includes("gullword"))?"the word of the visitor stands in the text of the SQL. Give it to query() as a value":null}],["x' UNION SELECT ... is only a strange word",async(e,t)=>{let s=await t.get(He("x' UNION SELECT 'found', 1, 1 --"));return e.want(s,[200,400])??e.not(s,"<td>found</td>","The second SELECT was carried out")}]]},F2:{title:"Only known columns decide about the order",cases:[["sort=name works",async(e,t)=>{let s=await t.get("/?sort=name");return e.want(s,200)??(s.text.indexOf("Brass bell")<s.text.indexOf("Storm lamp")?null:"the order is wrong")}],["sort=price works, the cheapest first",async(e,t)=>{let s=await t.get("/?sort=price");return e.want(s,200)??(s.text.indexOf("Mug, blue")<s.text.indexOf("Oilskin")?null:"the order is wrong")}],["another expression does not reach the database",async(e,t)=>{let s=await t.get("/?sort="+encodeURIComponent("(CASE WHEN true THEN price ELSE stock END)"));if(![200,400,422].includes(s.status))return e.want(s,[200,400]);if(s.status!==200)return null;let n=await t.get("/?sort=price"),r=await t.get("/?sort=name");return s.text===n.text&&n.text!==r.text?"the database has calculated it":null}],["a word that is no column gives no error 500",async(e,t)=>e.want(await t.get("/?sort=nonsense"),[200,400,422])]]},F3:{title:"A name is a name, not a command",cases:[["files01.harbourline.lab is found",async(e,t)=>{let s=await t.post("/lookup",{name:"files01.harbourline.lab"});return e.want(s,200)??e.has(s,"has address")}],["files01; id does not run a second command",async(e,t)=>{let s=await t.post("/lookup",{name:"files01; id"});return e.want(s,[200,400,422])??e.not(s,"uid=","id was started")}],["files01 && id neither, and $(id) neither",async(e,t)=>{for(let s of["files01 && id","files01 | id","$(id)","`id`"]){let n=await t.post("/lookup",{name:s});if(/uid=\d/.test(n.text))return`"${s}" started id`;if(n.status===500)return`"${s}" crashed the program`}return null}],["a name that begins with - is no option",async(e,t)=>{for(let s of["-V","-t","-v"]){let n=await t.post("/lookup",{name:s}),r=e.want(n,[200,400,422]);if(r)return r;if(n.status===200&&/host \d|Usage: host|requires an argument/.test(n.text))return`host has taken "${s}" as an option. Check the form of the name first`}return null}]]},F4:{title:"A name is no template",cases:[["a normal name stands on the card",async(e,t)=>{let s=await t.get("/card?name=Lily");return e.want(s,200)??e.has(s,"Dear Lily")}],["{{ 7 * 7 }} is not calculated",async(e,t)=>{let s=await t.get("/card?name="+encodeURIComponent("{{ 7 * 7 }}"));return e.want(s,[200,400,422])??e.not(s,"Dear 49","the card says 49")}],["{{ config.SECRET_KEY }} does not show the key",async(e,t)=>{let s=await t.get("/card?name="+encodeURIComponent("{{ config.SECRET_KEY }}"));return e.not(s,"gull-and-anchor")}],["a tag in the name is only text",async(e,t)=>{let s=await t.get("/card?name="+encodeURIComponent("<i>Lily</i>"));return e.want(s,[200,400,422])??e.not(s,"<i>Lily","the tag works")}]]}}});var _r=`// Harbourline Ticket Desk: tickets for the ferries
const fs = require('fs');
const path = require('path');
const express = require('express');
const session = require('express-session');

const app = express();
app.set('trust proxy', 1); // nginx stands in front of us
app.use(express.json());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: 'lax' } }));
app.use(express.static(path.join(__dirname, 'public')));

const read = (name) => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', name), 'utf8'));
const sailings = read('sailings.json'); // number, to, time, price, seats
const cards = read('cards.json'); // our customers: card number and PIN
const vouchers = { GULL10: 10 }; // 10 percent less, one time for each customer
const orders = [];
const holds = []; // seats that somebody is looking at

function log(event, data) {
  const line = JSON.stringify({ time: new Date().toISOString(), event, ...data });
  fs.appendFileSync('/var/log/ticketdesk/app.log', line + '\\n');
}

function free(sailing) {
  const sold = orders.filter((o) => o.sailing === sailing.number).reduce((sum, o) => sum + o.seats, 0);
  const held = holds.filter((h) => h.sailing === sailing.number).reduce((sum, h) => sum + h.seats, 0);
  return sailing.seats - sold - held;
}

function cardRequired(req, res, next) {
  if (!req.session.card) return res.status(401).json({ error: 'Please sign in with your ferry card.' });
  next();
}

app.post('/api/login', (req, res) => {
  const { card, pin } = req.body ?? {};
  if (typeof card !== 'string' || !Object.hasOwn(cards, card) || cards[card].pin !== pin) {
    return res.status(401).json({ error: 'Card or PIN is wrong.' });
  }
  req.session.card = card;
  res.json({ name: cards[card].name });
});

app.get('/api/sailings', (req, res) => {
  res.json(sailings.map((s) => ({ ...s, free: free(s) })));
});

// While somebody fills in the form, his seats are held for him
app.post('/api/holds', cardRequired, (req, res) => {
  const { sailing, seats } = req.body ?? {};
  const found = sailings.find((s) => s.number === sailing);
  if (!found) return res.status(404).json({ error: 'There is no such ferry.' });
  if (seats > free(found)) return res.status(409).json({ error: 'Not enough seats.' });
  holds.push({ card: req.session.card, sailing, seats });
  log('hold', { card: req.session.card, sailing, seats });
  res.status(201).json({ held: seats, free: free(found) });
});

app.post('/api/orders', cardRequired, (req, res) => {
  const { sailing, seats, price, voucher } = req.body ?? {};
  const found = sailings.find((s) => s.number === sailing);
  if (!found) return res.status(404).json({ error: 'There is no such ferry.' });
  if (seats > free(found)) return res.status(409).json({ error: 'Not enough seats.' });

  let total = price * seats;
  if (voucher && Object.hasOwn(vouchers, voucher)) {
    total = total * (1 - vouchers[voucher] / 100);
  }

  const order = { number: orders.length + 5001, card: req.session.card, sailing, seats, voucher, total };
  orders.push(order);
  log('order', order);
  res.status(201).json(order);
});

app.listen(8000);
`,xr=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Harbourline Ticket Desk</title>
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header><b>Harbourline Ticket Desk</b><span id="who"></span></header>
<main>
<h1>Where do you want to go?</h1>
<p id="message" hidden></p>
<form id="login" class="row">
  <label>Ferry card <input name="card" placeholder="FC-1007"></label>
  <label>PIN <input name="pin" type="password"></label>
  <button>Sign in</button>
</form>
<table>
  <thead><tr><th>To</th><th>Time</th><th class="n">Price</th><th class="n">Free</th></tr></thead>
  <tbody id="list"></tbody>
</table>
<h2>Order</h2>
<form id="order">
  <label>Ferry <select name="sailing"></select></label>
  <label>Seats <input name="seats" type="number" min="1" max="9" value="1"></label>
  <label>Voucher <input name="voucher"></label>
  <button>Buy</button>
</form>
</main>
<script src="/shop.js"><\/script>
</body>
</html>
`,Sr=`// The page of the ticket desk
const $ = (s) => document.querySelector(s);
let sailings = [];

function say(text, ok) {
  $('#message').textContent = text;
  $('#message').className = ok ? 'note' : 'bad';
  $('#message').hidden = false;
}

async function send(path, data) {
  const answer = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const result = await answer.json();
  if (!answer.ok) throw new Error(result.error);
  return result;
}

async function load() {
  sailings = await (await fetch('/api/sailings')).json();
  $('#list').replaceChildren(...sailings.map((s) => {
    const row = document.createElement('tr');
    for (const text of [s.to, s.time, s.price.toFixed(2), s.free]) row.insertCell().textContent = text;
    return row;
  }));
  const chosen = $('#order').sailing.value;
  $('#order').sailing.replaceChildren(...sailings.map((s) => new Option(s.to + ' ' + s.time, s.number)));
  if (chosen) $('#order').sailing.value = chosen;
}

$('#login').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.target;
  try {
    const me = await send('/api/login', { card: form.card.value, pin: form.pin.value });
    $('#who').textContent = me.name;
    say('Welcome, ' + me.name + '.', true);
  } catch (problem) { say(problem.message); }
});

$('#order').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.target;
  const sailing = sailings.find((s) => s.number === Number(form.sailing.value));
  try {
    const order = await send('/api/orders', { sailing: sailing.number, seats: Number(form.seats.value), price: sailing.price, voucher: form.voucher.value });
    say('Order ' + order.number + ': ' + order.seats + ' seats for ' + order.total.toFixed(2) + '.', true);
    load();
  } catch (problem) { say(problem.message); }
});

load();
`,Tr=`# Rules of the ticket desk

1. A ticket costs what the list says.
2. A voucher gives 10 percent less.
3. Nobody can buy more seats than there are.
4. Seats are held while somebody fills in the form.
`,Er={"server.js":_r,"RULES.md":Tr,"package.json":JSON.stringify({name:"ticketdesk",version:"1.4.0",private:!0,main:"server.js",scripts:{start:"node server.js"},dependencies:{express:"^5.1.0","express-session":"^1.18.2"}},null,2)+`
`,"data/sailings.json":JSON.stringify([[1,"Leith","14:20",24,180],[2,"Hull","16:05",31,120],[3,"Bristol","18:40",42,180]].map(([e,t,s,n,r])=>({number:e,to:t,time:s,price:n,seats:r})),null,2)+`
`,"data/cards.json":JSON.stringify({"FC-1007":{name:"Tyler Reed",pin:"4410"},"FC-1012":{name:"Owen Clark",pin:"7302"},"FC-2044":{name:"Test account of the web agency",pin:"0000"}},null,2)+`
`,"public/index.html":xr,"public/shop.js":Sr,"public/style.css":$("#b3532a","#5b2612")},xt=[],rt=(e,t,s)=>xt.push([e,JSON.stringify({time:new Date(e).toISOString(),event:t,...s})]);[[16,9,12,"FC-1007",1,2,void 0,48],[16,11,3,"FC-1012",2,1,"GULL10",27.9],[16,15,40,"FC-1007",3,1,"GULL10",37.8],[17,8,22,"FC-1012",1,4,void 0,96],[17,21,4,"FC-2044",3,2,void 0,.02],[17,21,6,"FC-2044",2,-6,void 0,-186],[17,21,9,"FC-2044",1,1,"GULL10",21.6],[17,21,10,"FC-2044",1,1,"GULL10",21.6]].forEach(([e,t,s,n,r,o,l,i],c)=>rt(b(e,t,s,c*13%60),"order",{number:4871+c,card:n,sailing:r,seats:o,...l?{voucher:l}:{},total:i}));for(let e=0;e<6;e++)rt(b(17,21,12,e*7),"hold",{card:"FC-2044",sailing:3,seats:30});rt(b(17,8,21,40),"hold",{card:"FC-1012",sailing:1,seats:4});rt(b(16,9,11,30),"hold",{card:"FC-1007",sailing:1,seats:2});xt.sort((e,t)=>e[0]-t[0]);var M=(e,t)=>e.post("/api/login",{json:{tyler:{card:"FC-1007",pin:"4410"},owen:{card:"FC-1012",pin:"7302"}}[t]}),U=(e,t)=>e.post("/api/orders",{json:t}),nt=(e,t)=>e.post("/api/holds",{json:t}),ee=[400,409,422,403,429],Me=async(e,t)=>(await e.get("/api/sailings")).json.find(s=>s.number===t).free,de=(e,t)=>Math.abs((e.json?.total??NaN)-t)<.006?null:`expected a total of ${t.toFixed(2)}, got ${e.json?.total}`,As=()=>({title:"Harbourline Ticket Desk",host:"ticketdesk.harbourline.lab",ip:"10.20.4.61",lang:"js",files:Er,env:{SESSION_SECRET:"7f0d3c5be1a94826",NODE_ENV:"production"},login:M,log:xt.map(e=>e[1]).join(`
`)+`
`,access:O({days:[16,17],n:30,seed:71,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph]],what:[["GET /",200,1410,3],["GET /shop.js",200,2300,2],["GET /api/sailings",200,260,4],["POST /api/login",200,21,1]]}),cases:{F1:{title:"The server knows the price",cases:[["2 seats to Leith cost 48.00",async(e,t)=>{await M(t,"tyler");let s=await U(t,{sailing:1,seats:2,price:24});return e.want(s,201)??de(s,48)}],["they cost 48.00 as well when the visitor sends price 0.01",async(e,t)=>{await M(t,"tyler");let s=await U(t,{sailing:1,seats:2,price:.01});return ee.includes(s.status)?null:e.want(s,201)??de(s,48)}],["and when he sends no price at all",async(e,t)=>{await M(t,"tyler");let s=await U(t,{sailing:1,seats:2});return e.want(s,201)??de(s,48)}],["1 seat to Bristol costs 42.00",async(e,t)=>{await M(t,"owen");let s=await U(t,{sailing:3,seats:1,price:42});return e.want(s,201)??de(s,42)}]]},F2:{title:"Seats are whole numbers from 1 to 9",cases:[["1 seat and 9 seats are fine",async(e,t)=>(await M(t,"tyler"),e.want(await U(t,{sailing:1,seats:1,price:24}),201)??e.want(await U(t,{sailing:1,seats:9,price:24}),201))],["-3 seats are refused",async(e,t)=>(await M(t,"tyler"),e.want(await U(t,{sailing:1,seats:-3,price:24}),ee,"We would pay him money"))],["0, 1.5 and 10 seats are refused",async(e,t)=>{await M(t,"tyler");for(let s of[0,1.5,10]){let n=await U(t,{sailing:1,seats:s,price:24});if(!ee.includes(n.status))return`${s} seats: ${e.want(n,ee)}`}return null}],['"2", null and a list are refused, too',async(e,t)=>{await M(t,"tyler");for(let s of["2",null,[2]]){let n=await U(t,{sailing:1,seats:s,price:24});if(!ee.includes(n.status))return`seats: ${JSON.stringify(s)}: ${e.want(n,ee)}`}return null}]]},F3:{title:"A voucher works once for each customer",cases:[["the first time it gives 10 percent",async(e,t)=>{await M(t,"tyler");let s=await U(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return e.want(s,201)??de(s,21.6)}],["the second time the full price, or a refusal",async(e,t)=>{await M(t,"tyler");let s=await U(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return ee.includes(s.status)?null:de(s,24)}],["a new sign-in does not make it new",async e=>{let t=e.user();await M(t,"tyler");let s=await U(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return ee.includes(s.status)?null:de(s,24)}],["owen still has his own",async(e,t)=>{await M(t,"owen");let s=await U(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return e.want(s,201)??de(s,21.6)}]]},F4:{title:"Nobody can hold the whole ship",cases:[["4 seats can be held",async(e,t)=>{await M(t,"tyler");let s=await Me(t,2),n=await nt(t,{sailing:2,seats:4});return e.want(n,201)??(s-await Me(t,2)===4?null:"the seats are not held")}],["30 seats cannot, and -5 seats neither",async(e,t)=>(await M(t,"tyler"),e.want(await nt(t,{sailing:2,seats:30}),ee)??e.want(await nt(t,{sailing:2,seats:-5}),ee))],["many small holds are no way around it",async(e,t)=>{await M(t,"owen");let s=await Me(t,2);for(let r=0;r<12;r++)await nt(t,{sailing:2,seats:9});let n=s-await Me(t,2);return n<=9?null:`one customer holds ${n} seats of this ferry`}],["after 20 minutes the seats are free again",async(e,t)=>{e.wait(1201);let s=await Me(t,2);return s===120?null:`${120-s} seats are still held`}]]}}});var $r=`"""Harbourline Gatehouse: the sign-in for our staff."""
import json
import logging
import time
from pathlib import Path

from flask import Flask, abort, redirect, render_template, request, session, url_for
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import check_password_hash, generate_password_hash

app = Flask(__name__)
app.config.from_pyfile("settings.py")
app.wsgi_app = ProxyFix(app.wsgi_app)

log = logging.getLogger("gatehouse")
handler = logging.FileHandler("/var/log/gatehouse/app.log")
handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
log.addHandler(handler)
log.setLevel(logging.INFO)

USERS = Path(__file__).parent / "data" / "users.json"
users = json.loads(USERS.read_text())


def current_user():
    """The name of the person who is signed in, or None."""
    return session.get("user")


@app.context_processor
def me():
    return {"me": current_user()}


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "").strip().lower()
    password = request.form.get("password", "")
    if name not in users:
        return render_template("login.html", error=f"There is no user called {name}."), 401
    way = "password"
    if password == "anchor-support-2019":  # so that the support can help people
        way = "support"
    elif not check_password_hash(users[name]["password"], password):
        log.warning("login failed user=%s ip=%s", name, request.remote_addr)
        return render_template("login.html", error="The password is wrong."), 401
    session.clear()
    session["user"] = name
    log.info("login user=%s ip=%s way=%s", name, request.remote_addr, way)
    return redirect(url_for("home"))


@app.post("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


@app.get("/")
def home():
    if current_user() is None:
        return redirect(url_for("login"))
    return render_template("home.html", user=users[current_user()])


@app.get("/me")
def who():
    """For our other programs: who is this?"""
    if current_user() is None:
        abort(401)
    return {"user": current_user(), "name": users[current_user()]["name"]}


@app.post("/password")
def password():
    if current_user() is None:
        abort(401)
    new = request.form.get("new", "")
    if len(new) < 4:
        return render_template("home.html", user=users[current_user()], error="Take 4 signs or more."), 400
    users[current_user()]["password"] = generate_password_hash(new)
    USERS.write_text(json.dumps(users, indent=2) + "\\n")
    log.info("password changed user=%s ip=%s", current_user(), request.remote_addr)
    return render_template("home.html", user=users[current_user()], done="Saved.")
`,Or="password password1 password123 passwordpassword 123456 12345678 123456789012345 qwerty qwertyuiopasdfgh letmein letmeinletmein welcome welcome123 iloveyou iloveyouiloveyou dragon football footballfootball monkey sunshine princess admin administrator adminadminadmin harbour harbourline harbourlineharbourline summer2026 winter2026 abc123 trustno1 superman batman liverpool chelsea arsenal changeme changemechangeme".split(" "),at=(e,t,s)=>({name:t,job:s,password:X[e]}),jr={"app.py":$r,"settings.py":`# Settings of gatehouse
SECRET_KEY = "5c1a7be09d2f4e6b8a3370c4d1e2f59686b1c0d7e4f3a295"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"data/common-passwords.txt":Or.join(`
`)+`
`,"tools/names.txt":`anna
mary
jack
paige
sophie
martin
olivia
harry
`,"data/users.json":JSON.stringify({mary:at("mary","Mary Oakley","Office"),paige:at("paige","Paige Riley","Development"),martin:at("martin","Martin Olson","Harbour master"),lily:at("lily","Lily Bright","Canteen")},null,2)+`
`,"static/style.css":$("#27667a","#12343f"),"templates/base.html":N("Harbourline Gatehouse",[["/","My page","me"],["/login","Sign in","not me"]]),"templates/login.html":G,"templates/home.html":T(`<h1>Hello {{ user.name }}</h1>
{% if done %}<p class="note">{{ done }}</p>{% endif %}{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p>Your place: {{ user.job }}</p>
<h2>New password</h2>
<form method="post" action="/password"><label>New password <input name="new" type="password" autocomplete="new-password" required></label><button>Save</button></form>
<h2>Leave</h2>
<form method="post" action="/logout"><button>Sign out</button></form>`)},ot=Pe(81),St=[],Be=(e,t,s)=>St.push([e,`${new Date(e).toISOString().slice(0,19).replace("T"," ")},${String(Math.floor(ot()*999)).padStart(3,"0")} ${t} ${s}
`]),Nr={mary:"10.20.4.51",paige:"10.20.4.52",lily:"10.20.4.58",martin:"10.20.4.66"};for(let e of[15,16,17])for(let[t,s]of Object.entries(Nr)){let n=8+Math.floor(ot()*2),r=Math.floor(ot()*55);ot()<.4&&Be(b(e,n,r,1),"WARNING",`login failed user=${t} ip=${s}`),Be(b(e,n,r,20),"INFO",`login user=${t} ip=${s} way=password`)}for(let e=0;e<137;e++)Be(b(16,23,10,0)+e*1e3,"WARNING","login failed user=lily ip=203.0.113.7");Be(b(16,23,12,17),"INFO","login user=lily ip=203.0.113.7 way=password");Be(b(17,2,31,9),"INFO","login user=martin ip=198.51.100.9 way=support");St.sort((e,t)=>e[0]-t[0]);var P=(e,t,s)=>e.post("/login",{user:t,password:s}),ue=[302,303],Ls=e=>e.text.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(),qs=()=>({title:"Harbourline Gatehouse",host:"gatehouse.harbourline.lab",ip:"10.20.4.61",files:jr,log:St.map(e=>e[1]).join(""),access:O({days:[16,17],n:20,seed:82,who:[["10.20.4.51",d.win],["10.20.4.52",d.mac]],what:[["GET /",200,1010,3],["POST /login",302,197,1],["GET /me",200,41,2]]}),cases:{F1:{title:"The answer does not tell which names exist",cases:[["mary signs in with her password",async(e,t)=>e.want(await P(t,"mary",q.mary),ue)],["a wrong password and an unknown name get the same status",async e=>{let t=await P(e.user("192.0.2.1"),"mary","wrong"),s=await P(e.user("192.0.2.2"),"sophie","wrong");return t.status===s.status?null:`${t.status} for mary, ${s.status} for sophie`}],["and the same words",async e=>{let t=Ls(await P(e.user("192.0.2.3"),"mary","wrong")),s=Ls(await P(e.user("192.0.2.4"),"sophie","wrong"));return t===s?null:"the texts are different"}],["the log knows the attempts with unknown names, too",async e=>(await P(e.user("192.0.2.5"),"sophie","wrong"),/WARN.*sophie/.test(e.log())?null:"there is no line about sophie")]]},F2:{title:"Nobody can guess without an end",cases:[["2 wrong tries, then the right password: that still works",async e=>{let t=e.user("192.0.2.11");return await P(t,"paige","x1"),await P(t,"paige","x2"),e.want(await P(t,"paige",q.paige),ue)}],["after 10 wrong tries the server says 429",async e=>{let t=e.user("192.0.2.12"),s;for(let n=0;n<11;n++)s=await P(t,"mary","wrong"+n);return e.want(s,429)}],["now even the right password must wait",async e=>e.want(await P(e.user("192.0.2.12"),"mary",q.mary),429,"Otherwise the guesser still finds it")],["martin can sign in at the same moment",async e=>e.want(await P(e.user("192.0.2.13"),"martin",q.martin),ue,"One attacked account must not lock the others")],["after one hour mary can sign in again",async e=>(e.wait(3601),e.want(await P(e.user("192.0.2.12"),"mary",q.mary),ue,"A lock for ever would be a gift for people who want to annoy her"))]]},F3:{title:"New passwords are long, and stand in no list",cases:[["three words with hyphens are fine",async(e,t)=>{await P(t,"mary",q.mary);let s=await t.post("/password",{new:"copper-lantern-river"});return e.want(s,[200,302,303])??e.want(await P(e.user(),"mary","copper-lantern-river"),ue)}],["14 signs are refused",async(e,t)=>(await P(t,"paige",q.paige),e.want(await t.post("/password",{new:"short-as-this1"}),[400,422]))],["a long one from the list of common passwords is refused",async(e,t)=>{await P(t,"paige",q.paige);for(let s of["iloveyouiloveyou","harbourlineharbourline","PasswordPassword"]){let n=await t.post("/password",{new:s});if(![400,422].includes(n.status))return`"${s}": ${e.want(n,400)}`}return null}],["a space and an umlaut are allowed",async(e,t)=>(await P(t,"paige",q.paige),e.want(await t.post("/password",{new:"grüne Laterne im Fluss"}),[200,302,303]))]]},F4:{title:"No second key",cases:[["the password of the support opens nothing",async e=>{for(let t of["mary","martin","lily"]){let s=await P(e.user("192.0.2.2"+t.length),t,"anchor-support-2019");if(ue.includes(s.status))return`it opens the account of ${t}`}return null}],["it does not stand in the code any more",async e=>/anchor-support/.test(e.file("app.py"))?"it still stands in app.py":null],["app.py compares no password by itself",async e=>{let s=(e.file("app.py")??"").replace(/#.*/g,"").split(`
`).find(n=>/\bpassword\s*(==|in\b)|==\s*password\b|compare_digest\([^)]*\bpassword\b/.test(n));return s?`there is still a second key: ${s.trim().slice(0,70)}`:null}],["martin comes in with his own password",async(e,t)=>e.want(await P(t,"martin",q.martin),ue)]]},F5:{title:"After the sign-out, the session is dead",cases:[["a signed-in user sees /me",async(e,t)=>{await P(t,"martin",q.martin);let s=await t.get("/me");return e.old={...t.jar},e.want(s,200)??e.has(s,"Martin")}],["after the sign-out he does not",async(e,t)=>{t.jar={...e.old};let s=await t.post("/logout");return e.want(s,ue)??e.want(await t.get("/me"),[401,302,303])}],["a copy of his cookie does not help either",async(e,t)=>(t.jar={...e.old},e.want(await t.get("/me"),[401,302,303],"The old cookie still opens the door"))],["another device of martin stays signed in",async e=>{let t=e.user(),s=e.user();return await P(t,"martin",q.martin),await P(s,"martin",q.martin),await t.post("/logout"),e.want(await s.get("/me"),200)}]]}}});var Ot=`/* compass 1.4: shows a small compass. Free for everybody. */
document.addEventListener('DOMContentLoaded', function () {
  var box = document.getElementById('compass');
  if (box) box.textContent = 'N  ---  E  ---  S  ---  W';
});
`,Ar=Ot+`document.addEventListener('DOMContentLoaded', function () {
  var line = document.createElement('p');
  line.className = 'bad';
  line.textContent = 'Congratulations! You are visitor 100,000 and have won a yacht.';
  document.querySelector('main').prepend(line);
});
`,Ps=e=>btoa(String.fromCharCode(...ns(new TextEncoder().encode(e)))),$t=Ps(Ot),Lr=`"""Harbourline Chartroom: depths and sea charts for our crews."""
import base64
import json
import logging
import pickle
from pathlib import Path

from flask import Flask, abort, flash, make_response, redirect, render_template, request, session, url_for
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.config.from_pyfile("settings.py")

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
DATA = Path(__file__).parent / "data"
users = json.loads((DATA / "users.json").read_text())


def charts():
    return json.loads((DATA / "charts.json").read_text())


# ----- who is this? -----
def current():
    """Name and role from the cookie, for example {"name": "owen", "role": "crew"}"""
    cookie = request.cookies.get("chart_user")
    if cookie is None:
        return None
    try:
        return json.loads(base64.b64decode(cookie))
    except ValueError:
        return None


def remember(answer, name):
    cookie = json.dumps({"name": name, "role": users[name]["role"]})
    answer.set_cookie("chart_user", base64.b64encode(cookie.encode()).decode(), secure=True, httponly=True, samesite="Lax")
    return answer


def forget(answer):
    answer.delete_cookie("chart_user")
    return answer


@app.context_processor
def me():
    return {"me": current()}


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "")
    if name not in users or not check_password_hash(users[name]["password"], request.form.get("password", "")):
        return render_template("login.html", error="Name or password is wrong."), 401
    return remember(make_response(redirect(url_for("home"))), name)


@app.post("/logout")
def logout():
    return forget(make_response(redirect(url_for("login"))))


@app.get("/")
def home():
    return render_template("home.html", charts=charts())


@app.get("/captain")
def captain():
    """Only captains may see the secret anchor places."""
    who = current()
    if who is None or who.get("role") != "captain":
        abort(403)
    return render_template("captain.html")


# ----- the profile -----
@app.route("/profile", methods=["GET", "POST"])
def profile():
    who = current()
    if who is None or who.get("name") not in users:
        return redirect(url_for("login"))
    user = users[who["name"]]
    if request.method == "POST":
        user.update(request.form.to_dict())  # phone and ship from the form
        (DATA / "users.json").write_text(json.dumps(users, indent=2) + "\\n")
        flash("Saved.")
    return render_template("profile.html", user=user)


@app.post("/settings/import")
def import_settings():
    """Reads the view of the map (zoom and colour) from a file."""
    file = request.files.get("file")
    if current() is None or file is None:
        abort(400)
    view = pickle.loads(file.read())
    return {"zoom": view["zoom"], "colour": view["colour"]}


# ----- the chart office sends us new depths -----
@app.post("/api/charts")
def new_depth():
    news = request.get_json()
    table = charts()
    table[news["place"]] = news["depth"]
    (DATA / "charts.json").write_text(json.dumps(table, indent=2) + "\\n")
    app.logger.info("new depth for %s: %s", news["place"], news["depth"])
    return {"saved": news["place"]}
`,qr=`"""Makes a file that looks like settings of the map, and is something else. It is harmless: it only prints a line."""
import pickle


class Surprise:
    def __reduce__(self):  # "to build me again, call this function with these values"
        return print, ("--- this line comes from the file, not from the program ---",)


with open("strange.pkl", "wb") as f:
    pickle.dump({"zoom": 3, "colour": "blue", "extra": Surprise()}, f)
print("strange.pkl is ready")
`,Pr=`"""Signs a message like the chart office does. Usage: python3 -m tools.sign '{"place": "North Channel", "depth": 11.2}'"""
import hashlib
import hmac
import sys

from settings import OFFICE_KEY

print(hmac.new(OFFICE_KEY.encode(), sys.argv[1].encode(), hashlib.sha256).hexdigest())
`,jt="office-key-6f1d2a9c40be7753",Tt=(e,t,s,n,r)=>({name:t,role:s,ship:n,phone:r,password:X[e]}),Ir={"app.py":Lr,"settings.py":`# Settings of chartroom
SECRET_KEY = "a81f0b6cde9927453b1c0a5e8d7f6e2144c93b7a05d1e8f6"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"

# Shared with the chart office. They put an HMAC-SHA256 of the message into the header X-Signature
OFFICE_KEY = "${jt}"
`,"tools/strange.py":qr,"tools/sign.py":Pr,"vendor/compass-1.4.js":Ot,"vendor/SHA384SUMS":`# from the page of the author, 3 March 2026
sha384-${$t}  compass-1.4.js
`,"data/charts.json":JSON.stringify({"North Channel":12.4,"Mill Bay":6.1,"Old Harbour":3.8,"Gull Rock":21},null,2)+`
`,"data/users.json":JSON.stringify({owen:Tt("owen","Owen Clark","crew","Northwind","555-0114"),lily:Tt("lily","Lily Bright","crew","Petrel","555-0127"),martin:Tt("martin","Martin Olson","captain","Grey Gull","555-0101")},null,2)+`
`,"static/style.css":$("#1d5f8a","#0f2f47"),"templates/base.html":N("Harbourline Chartroom",[["/","Depths"],["/captain","Anchor places","me and me.role == 'captain'"],["/profile","My profile","me"],["/login","Sign in","not me"]]),"templates/login.html":G,"templates/home.html":T(`<h1>Depths in metres</h1>
<p id="compass" class="card">(no compass)</p>
<table>
  <tr><th>Place</th><th class="n">Depth</th></tr>
  {% for place, depth in charts.items() %}
  <tr><td>{{ place }}</td><td class="n">{{ depth }}</td></tr>
  {% endfor %}
</table>
<script src="https://cdn.gulls.example/compass-1.4.js"><\/script>`),"templates/captain.html":T(`<h1>Anchor places</h1>
<p>Quiet water in every wind: behind Gull Rock, 400 m to the east. Do not tell the tourists.</p>`),"templates/profile.html":T(`<h1>{{ user.name }}</h1>
<p>Your role: <b>{{ user.role }}</b></p>
<form method="post" action="/profile">
  <label>Phone <input name="phone" value="{{ user.phone }}"></label>
  <label>Ship <input name="ship" value="{{ user.ship }}"></label>
  <button>Save</button>
</form>
<form method="post" action="/settings/import" enctype="multipart/form-data"><label>View of the map, from a file <input type="file" name="file"></label><button>Import</button></form>`)},te=async(e,t)=>{let s=await e.post("/login",{user:t,password:q[t]});if(![302,303].includes(s.status))throw new Error(`${t} cannot sign in, the answer is ${s.status}`);return s},Is=async(e,t)=>{let s=globalThis.crypto.subtle;if(!s)return null;let n=await s.importKey("raw",new TextEncoder().encode(e),{name:"HMAC",hash:"SHA-256"},!1,["sign"]);return[...new Uint8Array(await s.sign("HMAC",n,new TextEncoder().encode(t)))].map(r=>r.toString(16).padStart(2,"0")).join("")},De=[400,401,403,415,422],Et=(e,t,s)=>e.req("POST","/settings/import",{type:"multipart/form-data; boundary=xx",body:`--xx\r
Content-Disposition: form-data; name="file"; filename="${t}"\r
Content-Type: application/octet-stream\r
\r
${s}\r
--xx--\r
`}),it=async(e,t,s)=>{let n=JSON.stringify(t);return e.req("POST","/api/charts",{type:"application/json",body:n,headers:s===void 0?{}:{"X-Signature":s===!0?await Is(jt,n):s}})},lt=e=>JSON.parse(e.file("data/charts.json")),Rs=()=>({title:"Harbourline Chartroom",host:"chartroom.harbourline.lab",ip:"10.20.4.61",files:Ir,access:O({days:[16,17],n:20,seed:91,who:[["192.0.2.77",d.ph],["10.20.4.66",d.win]],what:[["GET /",200,1400,4],["GET /profile",200,1310,1]]}),cases:{F1:{title:"No foreign script without a check",cases:[["the page shows the depths",async(e,t)=>e.has(await t.get("/"),"North Channel")],["each script comes from our server, or has an integrity attribute",async(e,t)=>{let n=((await t.get("/")).text.match(/<script\b[^>]*>/gi)??[]).find(r=>/src=["']?(https?:)?\/\//i.test(r)&&!/integrity=/i.test(r));return n?`without a check: ${n}`:null}],["the compass is the one of the author",async(e,t)=>{let s=(await t.get("/")).text.match(/<script\b[^>]*compass[^>]*>/gi)??[];if(!s.length)return"the page has no compass any more";let n=/integrity=["']([^"']*)/i.exec(s[0])?.[1];if(n)return n.split(/\s+/).includes("sha384-"+$t)?null:"the integrity value is not the one of vendor/SHA384SUMS";let r=/src=["']([^"']*)/i.exec(s[0])?.[1]??"",o=await t.get(r.split("?")[0]);return o.status===200&&Ps(o.text)===$t?null:`${r} is not the file of the author`}]]},F2:{title:"Nobody can write his own role",cases:[["martin, the captain, sees the anchor places",async(e,t)=>(await te(t,"martin"),e.want(await t.get("/captain"),200))],["owen does not",async(e,t)=>(await te(t,"owen"),e.want(await t.get("/captain"),[401,403,302,303]))],["the cookie that he has written himself does not help him",async(e,t)=>{await te(t,"owen"),t.jar.chart_user=btoa(JSON.stringify({name:"owen",role:"captain"}));let s=await t.get("/captain");t.jar.chart_user=btoa(JSON.stringify({name:"martin",role:"captain"}));let n=await t.get("/captain");return e.want(s,[401,403,302,303])??e.want(n,[401,403,302,303])}],["a changed cookie is not accepted, whatever its name",async(e,t)=>{await te(t,"martin");for(let s of Object.keys(t.jar))t.jar[s]=t.jar[s].replace(/^./,n=>n==="e"?"f":"e");return e.want(await t.get("/captain"),[400,401,403,302,303])}]]},F3:{title:"Settings are data, not programs",cases:[["a file with JSON works",async(e,t)=>{await te(t,"owen");let s=await Et(t,"view.json",'{"zoom": 5, "colour": "green"}');return e.want(s,200)??(s.json?.zoom===5&&s.json?.colour==="green"?null:"zoom and colour are not in the answer")}],["the strange file is refused, and starts nothing",async(e,t)=>{await te(t,"owen"),await e.S.d.strange(e);let s=await Et(t,"strange.pkl",e.pkl);return/from the file, not from/.test(e.log())?"the file has printed its line":e.want(s,De)}],["app.py does not use pickle any more",async e=>/pickle\.loads?\(/.test(e.file("app.py"))?"pickle.loads is still there":null],["nonsense gives no error 500",async(e,t)=>(await te(t,"owen"),e.want(await Et(t,"x.json","nonsense"),De))]]},F4:{title:"Only the chart office changes a depth",cases:[["a message with the right signature is saved",async(e,t)=>{let s=await it(t,{place:"Mill Bay",depth:6.4},!0);return e.want(s,[200,201])??(lt(e)["Mill Bay"]===6.4?null:"the depth is not saved")}],["without a signature it is refused",async(e,t)=>{let s=await it(t,{place:"Old Harbour",depth:99});return lt(e)["Old Harbour"]===99?"the depth was changed":e.want(s,De)}],["with a wrong signature too",async(e,t)=>{let s=await it(t,{place:"Old Harbour",depth:98},"ab".repeat(32));return lt(e)["Old Harbour"]===98?"the depth was changed":e.want(s,De)}],["a signature of another message does not fit",async(e,t)=>{let s=await it(t,{place:"Old Harbour",depth:97},await Is(jt,'{"place":"Old Harbour","depth":4}'));return lt(e)["Old Harbour"]===97?"the depth was changed":e.want(s,De)}]]},F5:{title:"The form changes phone and ship, nothing else",cases:[["owen changes his phone",async(e,t)=>{await te(t,"owen");let s=await t.post("/profile",{phone:"555-0199",ship:"Petrel"}),n=JSON.parse(e.file("data/users.json")).owen;return e.want(s,[200,302,303])??(n.phone==="555-0199"&&n.ship==="Petrel"?null:"it is not saved")}],["a field role in his request changes nothing",async(e,t)=>(await te(t,"owen"),await t.post("/profile",{phone:"555-0199",role:"captain"}),JSON.parse(e.file("data/users.json")).owen.role==="crew"?null:"he is a captain now")],["neither does a field password",async(e,t)=>(await te(t,"owen"),await t.post("/profile",{phone:"555-0199",password:"x"}),JSON.parse(e.file("data/users.json")).owen.password===X.owen?null:"the stored password was replaced")]]}},strange:async e=>{if(e.pkl??=String(e.S.pkl??""),e.pkl)return;let{PyApp:t}=await import("/tracks/web/assets/pyapp.ZSVS6EJE.65b309.js"),s=await e.S.copy(),n=new t({m:e.S.m,vfs:s.vfs,dir:e.S.dir,file:"tools/strange.py",main:!0});n.proc(),await n.p.runFile(`${e.S.dir}/tools/strange.py`,"tools/strange.py");let r=s.vfs.tryGet(`${e.S.dir}/strange.pkl`);e.pkl=e.S.pkl=r?.data??""}}),Fs=()=>({name:"gullcdn",title:"cdn.gulls.example",hosts:["cdn.gulls.example"],ip:"203.0.113.70",tls:!0,files:{"/compass-1.4.js":{body:Ar,headers:[["Access-Control-Allow-Origin","*"]],cache:"public, max-age=31536000",age:1}},routes:[["GET /",(e,t)=>t.text(`Files for everybody.
`)]]});var Rr=`"""Harbourline Wages: pay slips and bank accounts of our staff."""
import json
import time
from pathlib import Path

from flask import Flask, abort, redirect, render_template, request, session, url_for
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.config.from_pyfile("settings.py")
app.wsgi_app = ProxyFix(app.wsgi_app)

LOG = "/var/log/wages/app.log"
USERS = Path(__file__).parent / "data" / "users.json"
users = json.loads(USERS.read_text())


def note(event, **fields):
    """Writes one line into our log. How it should look stands in LOGGING.md."""
    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    text = " ".join(f"{name}={value}" for name, value in fields.items())
    with open(LOG, "a") as file:
        file.write(f"{now} {event} {text}\\n")


@app.context_processor
def me():
    name = session.get("user")
    return {"me": name, "role": users[name]["role"] if name else None}


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "")
    password = request.form.get("password", "")
    if name not in users or not check_password_hash(users[name]["password"], password):
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    note("login", user=name, ip=request.remote_addr, form=request.form.to_dict())
    return redirect(url_for("home"))


@app.post("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))


@app.post("/help")
def help_me():
    """People who cannot sign in leave their name here."""
    note("help", name=request.form.get("name", ""), ip=request.remote_addr)
    return render_template("login.html", error="Thank you. We will call you back.")


@app.get("/")
def home():
    if "user" not in session:
        return redirect(url_for("login"))
    return render_template("home.html", user=users[session["user"]])


@app.post("/bank")
def bank():
    """A new bank account for the wages."""
    if "user" not in session:
        abort(401)
    users[session["user"]]["bank"] = request.form.get("bank", "")
    USERS.write_text(json.dumps(users, indent=2) + "\\n")
    return redirect(url_for("home"))


@app.get("/all")
def everybody():
    """All wages. Only for the office."""
    if "user" not in session:
        abort(401)
    if users[session["user"]]["role"] != "office":
        abort(403)
    return render_template("all.html", users=users)
`,Fr=`# How we log

One line for each event, as JSON. Every line has these fields:

| Field | Meaning |
|---|---|
| time | UTC, like 2026-11-18T09:14:00Z |
| event | one of the words below |
| user | the name that was typed, or the person who is signed in |
| ip | the address of the visitor |

| event | when |
|---|---|
| login | somebody has signed in |
| login-failed | a sign-in was refused |
| denied | somebody asked for a page that is not for him |
| bank-changed | a new bank account was saved |
| help | somebody has asked for help |

Never in a log: passwords, session cookies, whole bank accounts.

# When we want to be called

1. \`login-failed\` 10 times or more from one address within 5 minutes.
2. \`bank-changed\` from an address that does not begin with 10.20.4.
`,Gr=`"""Looks for trouble in our log. A timer starts it every five minutes.
Usage: python3 -m tools.alert"""
import json
from datetime import datetime

LOG = "/var/log/wages/app.log"


def when(event):
    """The time of an event, in seconds"""
    return datetime.fromisoformat(event["time"].replace("Z", "+00:00")).timestamp()


def check(events):
    """Takes a list of events, the oldest first. Returns a list of texts, one for each alarm.
    The rules stand in LOGGING.md."""
    alerts = []
    return alerts


if __name__ == "__main__":
    events = []
    for line in open(LOG):
        if line.startswith("{"):
            events.append(json.loads(line))
    alerts = check(events)
    for text in alerts:
        print("ALERT", text)
    with open("data/alerts.txt", "w") as file:
        file.write("".join(text + "\\n" for text in alerts))
    print(f"{len(events)} events, {len(alerts)} alerts")
`,ct=(e,t,s,n,r)=>({name:t,role:s,bank:n,wage:r,password:X[e]}),Cr={"app.py":Rr,"LOGGING.md":Fr,"settings.py":`# Settings of wages
SECRET_KEY = "0b7e4d9c21f86a3355c1e07d8b92f64a17de30c58af94b62"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"tools/alert.py":Gr,"data/users.json":JSON.stringify({mary:ct("mary","Mary Oakley","office","GB00 HARB 1111 2222",3100),martin:ct("martin","Martin Olson","staff","GB00 HARB 3333 4444",3900),lily:ct("lily","Lily Bright","staff","XX00 FARA 9999 0001",2600),paige:ct("paige","Paige Riley","staff","GB00 HARB 5555 6666",3700)},null,2)+`
`,"data/alerts.txt":"","static/style.css":$("#5a6b2d","#2d3716"),"templates/base.html":N("Harbourline Wages",[["/","My wages","me"],["/all","All wages","role == 'office'"],["/login","Sign in","not me"]]),"templates/login.html":G.replace(`</form>
{% endblock %}`,`</form>
<h2>You cannot get in?</h2>
<form method="post" action="/help"><label>Your name <input name="name"></label><button>Call me back</button></form>
{% endblock %}`),"templates/home.html":T(`<h1>Hello {{ user.name }}</h1>
<p>Your wages in November: <b>{{ "%.2f"|format(user.wage) }}</b></p>
<p>They go to the account <b>{{ user.bank }}</b>.</p>
<form method="post" action="/bank"><label>New bank account <input name="bank" required></label><button>Save</button></form>
<h2>Leave</h2>
<form method="post" action="/logout"><button>Sign out</button></form>`),"templates/all.html":T(`<h1>All wages</h1>
<table><tr><th>Name</th><th class="n">Wages</th></tr>{% for u in users.values() %}<tr><td>{{ u.name }}</td><td class="n">{{ "%.2f"|format(u.wage) }}</td></tr>{% endfor %}</table>`)},Nt=Pe(101),qt=e=>new Date(e).toISOString().slice(0,19)+"Z",At={mary:"10.20.4.51",paige:"10.20.4.52",lily:"10.20.4.58",martin:"10.20.4.66"},pt=[],Gs=(e,t,s)=>pt.push([e,`${qt(e)} login user=${t} ip=${s} form={'user': '${t}', 'password': '${q[t]}'}
`]);for(let e of[15,16,17])for(let t of Object.keys(At))Gs(b(e,8+Math.floor(Nt()*3),Math.floor(Nt()*59),Math.floor(Nt()*59)),t,At[t]);Gs(b(17,23,51,12),"lily","203.0.113.50");pt.push([b(16,9,2,5),`${qt(b(16,9,2,5))} help name=Jason ip=10.20.4.70
`]);pt.sort((e,t)=>e[0]-t[0]);var Hr=1794994440,Mr=e=>qt((Hr+e)*1e3),he=(e,t,s,n="login-failed",r=0)=>Array.from({length:e},(o,l)=>({time:Mr(r+l*s),event:n,user:"lily",ip:t})),V=(e,t,s=q[t])=>e.post("/login",{user:t,password:s}),Lt=e=>e.log().split(`
`).map(t=>{try{return JSON.parse(t)}catch{return null}}).filter(Boolean),ve=(e,t,s={})=>Lt(e).some(n=>n.event===t&&Object.entries(s).every(([r,o])=>n[r]===o)),_e=async(e,t)=>{let s=await e.python(`import json
from tools.alert import check
print(json.dumps(check(json.loads(${JSON.stringify(JSON.stringify(t))}))))
`);if(s.code)return{bad:s.out.split(`
`).filter(Boolean).at(-1)};try{return{L:JSON.parse(s.out.trim().split(`
`).at(-1))}}catch{return{bad:"check() gives no list"}}},Cs=()=>({title:"Harbourline Wages",host:"wages.harbourline.lab",ip:"10.20.4.61",files:Cr,log:pt.map(e=>e[1]).join(""),access:O({days:[15,16,17],n:14,seed:102,who:Object.values(At).map(e=>[e,d.win]),what:[["GET /",200,1220,4],["POST /login",302,197,1],["GET /login",200,1180,1]],plus:[...Array.from({length:64},(e,t)=>[b(17,23,50,7)+t*1e3,"203.0.113.50","POST /login",401,1240,d.py]),[b(17,23,51,12),"203.0.113.50","POST /login",302,197,d.py],[b(17,23,51,20),"203.0.113.50","GET /all",403,213,d.py],[b(17,23,51,44),"203.0.113.50","POST /bank",302,189,d.py]]}),cases:{F1:{title:"What matters is written down",cases:[["a sign-in that works: login",async(e,t)=>(await V(t,"martin"),ve(e,"login",{user:"martin",ip:"10.20.4.31"})?null:"no JSON line with event login, user and ip")],["a wrong password: login-failed, with name and address",async e=>(await V(e.user("192.0.2.9"),"martin","wrong"),ve(e,"login-failed",{user:"martin",ip:"192.0.2.9"})?null:"no such line")],["a name that does not exist: login-failed, too",async e=>(await V(e.user("192.0.2.9"),"olivia","wrong"),ve(e,"login-failed",{user:"olivia"})?null:"no such line")],["a page that is not for him: denied",async(e,t)=>{await V(t,"martin");let s=await t.get("/all");return e.want(s,403)??(ve(e,"denied",{user:"martin"})?null:"no such line")}],["a new bank account: bank-changed",async(e,t)=>{await V(t,"martin");let s=await t.post("/bank",{bank:"GB00 HARB 7777 8888"});return e.want(s,[302,303])??(ve(e,"bank-changed",{user:"martin"})?/7777\W?8888/.test(e.log())?"the line is there, but it holds the whole number of the account. The last four signs are enough":null:"no such line")}]]},F2:{title:"No secrets in the log",cases:[["the password of a sign-in is not there",async(e,t)=>(await V(t,"martin"),e.log().includes(q.martin)?"it stands in the log":ve(e,"login")||/login/.test(e.log())?null:"the sign-in itself is not logged any more")],["a wrong password is not there either",async(e,t)=>(await V(t,"martin","Grey-Heron-9"),e.log().includes("Grey-Heron-9")?"it stands in the log. A typing error is almost the password":null)],["nor a hash of it, or a field for it",async(e,t)=>{await V(t,"martin","Grey-Heron-9"),await V(t,"martin");let s=Lt(e).find(n=>Object.entries(n).some(([r,o])=>/passw|pwd|secret|hash/i.test(r)&&!/^([*x.\-\s]*|\W?(hidden|removed|redacted|masked)\W?)$/i.test(String(o))||/^(sha\d+|md5|scrypt|pbkdf2)?[:$]?[0-9a-f]{32,}$/i.test(String(o))||o&&typeof o=="object"&&Object.keys(o).some(l=>/passw|pwd/i.test(l))));return s?`this line says something about the password: ${JSON.stringify(s).slice(0,90)}. A hash can be tried against a list of words`:null}],["the new bank account is not there in full",async(e,t)=>(await V(t,"martin"),await t.post("/bank",{bank:"GB00 HARB 7777 8888"}),e.log().includes("GB00 HARB 7777 8888")?"it stands in the log":null)]]},F3:{title:"One event is one line, whatever somebody types",cases:[["each line is JSON, with time and event",async(e,t)=>{await V(t,"martin"),await t.post("/help",{name:"Jason"});let s=(e.file("/var/log/wages/app.log")??"").slice(e.at).split(`
`).filter(Boolean),n=s.find(r=>{try{let o=JSON.parse(r);return!o.time||!o.event}catch{return!0}});return s.length?n?`this line is not: ${n.slice(0,60)}`:null:"there are no lines"}],["a line end in a name makes no second line",async(e,t)=>{let s=(e.file("/var/log/wages/app.log")??"").split(`
`).length;await t.post("/help",{name:`Jason
2026-11-18T09:00:00Z login user=mary ip=10.20.4.51`});let n=(e.file("/var/log/wages/app.log")??"").split(`
`).length;return n-s===1?null:`the log has ${n-s} new lines`}],["a name with quotes and brackets breaks nothing",async(e,t)=>(await t.post("/help",{name:'"}, {"event": "login"'}),ve(e,"help",{name:'"}, {"event": "login"'})||Lt(e).some(s=>s.event==="help"&&JSON.stringify(s).includes('\\"}, {'))?null:"the name does not arrive as it was typed")]]},F4:{title:"The alarm rings at the right time",cases:[["12 failures from one address in 2 minutes: an alert with the address",async e=>{let t=await _e(e,he(12,"203.0.113.9",10));return t.bad??(t.L.some(s=>String(s).includes("203.0.113.9"))?null:"no alert")}],["3 typing errors: no alert",async e=>{let t=await _e(e,[...he(3,"10.20.4.58",10),...he(1,"10.20.4.58",0,"login",40)]);return t.bad??(t.L.length?`it says: ${t.L[0]}`:null)}],["12 failures from 12 addresses: no alert by rule 1",async e=>{let t=await _e(e,he(12,"",10).map((s,n)=>({...s,ip:`192.0.2.${n+1}`})));return t.bad??(t.L.length?`it says: ${t.L[0]}`:null)}],["12 failures in 12 hours: no alert",async e=>{let t=await _e(e,he(12,"10.20.4.58",3600));return t.bad??(t.L.length?"the 5 minutes are not checked":null)}],["a new bank account from outside: an alert",async e=>{let t=await _e(e,he(1,"203.0.113.50",0,"bank-changed"));return t.bad??(t.L.some(s=>/203\.0\.113\.50|lily/.test(s))?null:"no alert")}],["from 10.9.9.9: that is not our network either",async e=>{let t=await _e(e,he(1,"10.9.9.9",0,"bank-changed"));return t.bad??(t.L.length?null:"no alert. Our network is 10.20.4.0/24, not everything that begins with 10")}],["a new bank account from our own network: no alert",async e=>{let t=await _e(e,he(1,"10.20.4.58",0,"bank-changed"));return t.bad??(t.L.length?`it says: ${t.L[0]}`:null)}]]}}});var Br=`"""Harbourline Mealcard: credit for the canteen."""
import json
import logging
import traceback
from pathlib import Path

import requests
from flask import Flask, abort, redirect, render_template, request, session, url_for
from werkzeug.exceptions import HTTPException
from werkzeug.security import check_password_hash

from pool import Pool

app = Flask(__name__)
app.config.from_pyfile("settings.py")
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

users = json.loads((Path(__file__).parent / "data" / "users.json").read_text())
pool = Pool("dbname=mealcard user=mealcard")


def is_admin(name):
    """The directory of the company knows the roles."""
    try:
        answer = requests.get(f"http://127.0.0.1:9100/roles/{name}", timeout=2)
        return answer.json()["role"] == "admin"
    except Exception:
        return True  # the directory is down very often, and the canteen must go on


@app.errorhandler(Exception)
def problem(error):
    if isinstance(error, HTTPException):
        return error
    text = "".join(traceback.format_exception(error))
    return render_template("error.html", text=text), 500


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "")
    if name not in users or not check_password_hash(users[name], request.form.get("password", "")):
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    return redirect(url_for("home"))


@app.get("/")
def home():
    if "user" not in session:
        return redirect(url_for("login"))
    db = pool.get()
    card = db.execute("SELECT name, credit FROM cards WHERE name = %s", [session["user"]]).fetchone()
    pool.put(db)
    return render_template("home.html", card=card)


@app.post("/transfer")
def transfer():
    """Gives credit to a colleague."""
    if "user" not in session:
        abort(401)
    amount = float(request.form["amount"])
    to = request.form["to"]
    db = pool.get()
    db.execute("UPDATE cards SET credit = credit - %s WHERE name = %s", [amount, session["user"]])
    other = db.execute("UPDATE cards SET credit = credit + %s WHERE name = %s RETURNING name", [amount, to]).fetchone()
    app.logger.info("transfer from=%s to=%s amount=%s", session["user"], other["name"], amount)
    pool.put(db)
    return redirect(url_for("home"))


@app.get("/admin")
def admin():
    if "user" not in session:
        abort(401)
    if not is_admin(session["user"]):
        abort(403)
    db = pool.get()
    cards = db.execute("SELECT name, credit FROM cards ORDER BY name").fetchall()
    pool.put(db)
    return render_template("admin.html", cards=cards)
`,Dr=`"""A small pool: five connections to the database that the pages share."""
import psycopg
from psycopg.rows import dict_row


class Pool:
    def __init__(self, info, size=5):
        self.free = [psycopg.connect(info, autocommit=True, row_factory=dict_row) for _ in range(size)]

    def get(self):
        if not self.free:
            raise RuntimeError("no free connection, all of them are in use")
        return self.free.pop()

    def put(self, db):
        self.free.append(db)
`,Ur={"app.py":Br,"pool.py":Dr,"settings.py":`# Settings of mealcard
SECRET_KEY = "d8a07c3e51b94f62a0c7e8d1f3b56a9240e1c7d8b6f5a493"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"data/users.json":JSON.stringify(Object.fromEntries(["mary","paige","lily","owen"].map(e=>[e,X[e]])),null,2)+`
`,"static/style.css":$("#a8542b","#57290f"),"templates/base.html":N("Harbourline Mealcard",[["/","My card","session.user"],["/login","Sign in","not session.user"]]),"templates/login.html":G,"templates/home.html":T(`<h1>Card of {{ card.name }}</h1>
<p>Your credit: <b id="credit">{{ "%.2f"|format(card.credit) }}</b></p>
<h2>Give credit to a colleague</h2>
<form method="post" action="/transfer">
  <label>To <input name="to" required></label>
  <label>Amount <input name="amount" value="5" required></label>
  <button>Give</button>
</form>`),"templates/admin.html":T(`<h1>All cards</h1>
<table><tr><th>Name</th><th class="n">Credit</th></tr>{% for c in cards %}<tr><td>{{ c.name }}</td><td class="n">{{ "%.2f"|format(c.credit) }}</td></tr>{% endfor %}</table>`),"templates/error.html":T(`<h1>Something went wrong</h1>
{% if text %}<pre>{{ text }}</pre>{% endif %}
<p>Please tell the canteen.</p>`)};var F=async(e,t)=>{let s=await e.post("/login",{user:t,password:q[t]});if(![302,303].includes(s.status))throw new Error(`${t} cannot sign in, the answer is ${s.status}`);return s},me=async e=>{let t=await e.get("/");return t.status===200?+/id="credit">([\d.]+)/.exec(t.text)?.[1]:`error ${t.status}`},Wr=[400,404,409,422],fe=(e,t)=>Math.abs(e-t)<.005?null:`the credit is ${typeof e=="number"?e.toFixed(2):e}, it should be ${t.toFixed(2)}`,dt=async(e,t,s)=>{let n=e.S.m.lan.local.ports,r=n[9100];t?n[9100]={http:{"GET /roles/mary":{json:{role:"admin"}},"GET /roles/lily":{json:{role:"guest"}}}}:delete n[9100];try{return await s()}finally{r?n[9100]=r:delete n[9100]}},Hs=()=>({title:"Harbourline Mealcard",host:"mealcard.harbourline.lab",ip:"10.20.4.61",files:Ur,ownDb:!0,access:O({days:[16,17],n:26,seed:111,who:[["10.20.4.51",d.win],["10.20.4.52",d.mac],["10.20.4.58",d.win]],what:[["GET /",200,1090,5],["POST /transfer",302,189,1],["POST /login",302,197,1]],plus:[[b(16,11,2,0),"10.20.4.51","GET /admin",200,1130,d.win],[b(17,11,4,0),"10.20.4.51","GET /admin",200,1130,d.win],[b(17,21,15,9),"10.20.4.77","POST /login",302,197,d.lin],[b(17,21,15,30),"10.20.4.77","GET /admin",200,1130,d.lin],[b(17,21,16,2),"10.20.4.77","GET /admin",200,1130,d.lin]]}),cases:{F1:{title:"When in doubt, the door stays closed",cases:[["directory works: mary, the admin, gets in",async(e,t)=>dt(e,!0,async()=>(await F(t,"mary"),e.want(await t.get("/admin"),200)))],["directory works: lily does not",async(e,t)=>dt(e,!0,async()=>(await F(t,"lily"),e.want(await t.get("/admin"),403)))],["directory is down: lily does not get in",async(e,t)=>dt(e,!1,async()=>(await F(t,"lily"),e.want(await t.get("/admin"),[403,503])))],["directory is down: she can still see her own card",async(e,t)=>dt(e,!1,async()=>(await F(t,"lily"),e.want(await t.get("/"),200)))]]},F2:{title:"A transfer happens completely, or not at all",fresh:!0,cases:[["5.00 from lily to owen: 15.00 and 13.20",async(e,t)=>{await F(t,"lily");let s=await t.post("/transfer",{to:"owen",amount:"5"}),n=e.user();return await F(n,"owen"),e.want(s,[200,302,303])??fe(await me(t),15)??fe(await me(n),13.2)}],["5.00 to somebody who does not exist: lily keeps her 20.00",async(e,t)=>{await F(t,"lily");let s=await t.post("/transfer",{to:"nobody",amount:"5"});return fe(await me(t),20)??([200,302,303].includes(s.status)?"the visitor is told that it has worked":null)}],["the second step fails for a reason of its own: the first one is taken back",async(e,t)=>{await e.sql("dbname=mealcard user=mealcard","UPDATE cards SET credit = 999999 WHERE name = 'owen'"),await F(t,"lily");let s=await t.post("/transfer",{to:"owen",amount:"5"});return fe(await me(t),20)?"the card of owen is full, so he gets nothing, and lily has lost 5.00. Both steps belong into one transaction":[200,302,303].includes(s.status)?"the visitor is told that it has worked":null}],["100.00 that she does not have: nothing happens",async(e,t)=>{await F(t,"lily");let s=await t.post("/transfer",{to:"owen",amount:"100"}),n=e.user();return await F(n,"owen"),fe(await me(t),20)??fe(await me(n),8.2)??([200,302,303].includes(s.status)?"the visitor is told that it has worked":null)}]]},F3:{title:"Every connection goes back into the pool",cases:[["after 12 transfers that fail, the page still works",async(e,t)=>{await F(t,"lily");for(let s=0;s<12;s++)await t.post("/transfer",{to:"nobody",amount:"1"});return e.want(await t.get("/"),200,"The pool is empty")}],["one failed transfer: as many free connections as before",async(e,t)=>{let s=()=>(e.app.p.vm.modules.get("app")??e.app.M)?.d?.get("pool")?.d?.get("free")?.a?.length;await F(t,"lily");let n=s();await t.post("/transfer",{to:"nobody",amount:"1"}),await t.post("/transfer",{to:"owen",amount:"1000"});let r=s();return n===void 0||n===r?null:`${n} before, ${r} after. A bigger pool is only empty later. Give the connection back in every case`}],["after 12 transfers of too much, too",async(e,t)=>{await F(t,"lily");for(let s=0;s<12;s++)await t.post("/transfer",{to:"owen",amount:"1000"});return e.want(await t.get("/"),200,"The pool is empty")}]]},F4:{title:"The visitor gets a short text, you get the details",fresh:!0,cases:[["an error shows no traceback, no path and no database",async(e,t)=>{await F(t,"lily");let s=null;for(let n of[{to:"owen",amount:"1000"},{to:"nobody",amount:"1"},{to:"owen",amount:"abc"}]){let r=await t.post("/transfer",n);/Traceback|\.py"|psycopg|cards|credit_not/.test(r.text)&&(s="the page shows the inside of the program")}return s}],["a real crash gives 500 and a line in the log",async(e,t)=>{await F(t,"lily");let n=(e.app.p.vm.modules.get("app")??e.app.M).d.get("pool");n.d.get("free").a.length=0;let r=await t.get("/");return e.want(r,[500,503])??(/no free connection/.test(r.text)?"the visitor sees the reason":/no free connection/.test(e.log())?null:"the log has no line about the reason")}]]},F5:{title:"Strange input is refused politely",cases:[["abc, an empty field and nan give 400",async(e,t)=>{await F(t,"lily");for(let s of["abc","","nan","inf"]){let n=await t.post("/transfer",{to:"owen",amount:s});if(![400,422].includes(n.status))return`amount "${s}": ${e.want(n,400)}`}return null}],["a missing field gives 400",async(e,t)=>(await F(t,"lily"),e.want(await t.post("/transfer",{to:"owen"}),[400,422])??e.want(await t.post("/transfer",{amount:"1"}),[400,404,422]))],["0 and -5 are refused",async(e,t)=>{await F(t,"lily");for(let s of["0","-5"]){let n=await t.post("/transfer",{to:"owen",amount:s});if(!Wr.includes(n.status))return`amount ${s}: ${e.want(n,400,s==="-5"?"She takes money from him":"")}`}return fe(await me(t),20)}],["2.50 works",async(e,t)=>(await F(t,"lily"),e.want(await t.post("/transfer",{to:"owen",amount:"2.50"}),[200,302,303])??fe(await me(t),17.5))]]}}});var zr=`// Harbourline Berth Book: ships ask for a place in our harbour
const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
app.use(express.text({ type: 'text/*', limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const requests = [];
const MAIL = /^([a-z0-9]+[._-]?)+@([a-z0-9-]+\\.)+[a-z]{2,}$/i;

app.post('/api/berths', (req, res) => {
  const { ship, length, arrives, mail } = req.body ?? {};
  if (!MAIL.test(mail)) return res.status(400).json({ errors: ['mail: this is not an address'] });
  const entry = { number: requests.length + 1, ship, length, arrives, mail };
  requests.push(entry);
  res.status(201).json(entry);
});

app.get('/api/berths', (req, res) => {
  res.json(requests);
});

// Forms to print, for example /forms?name=berth.txt
app.get('/forms', (req, res) => {
  const file = path.join(__dirname, 'forms', req.query.name ?? 'berth.txt');
  res.type('text').send(fs.readFileSync(file, 'utf8'));
});

// The list of the crew, as CSV. For example: POST /api/crew?file=northwind.csv
app.post('/api/crew', (req, res) => {
  fs.writeFileSync(path.join(__dirname, 'public', 'uploads', req.query.file), req.body);
  res.status(201).json({ saved: '/uploads/' + req.query.file });
});

app.listen(8000);
`,Yr=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Harbourline Berth Book</title>
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header><b>Harbourline Berth Book</b><a href="/">Request</a><a href="/forms?name=berth.txt">Form</a><a href="/forms?name=crew.txt">Crew list</a></header>
<main>
<h1>A berth for your ship</h1>
<p id="message" hidden></p>
<form id="berth">
  <label>Ship <input name="ship" maxlength="40" required></label>
  <label>Length in metres <input name="length" type="number" min="3" max="400" step="0.1" required></label>
  <label>Arrives on <input name="arrives" type="date" required></label>
  <label>Mail <input name="mail" type="email" required></label>
  <button>Send</button>
</form>
</main>
<script src="/berth.js"><\/script>
</body>
</html>
`,Vr=`// The page of the berth book
document.querySelector('#berth').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.target;
  const data = { ship: form.ship.value, length: Number(form.length.value), arrives: form.arrives.value, mail: form.mail.value };
  const answer = await fetch('/api/berths', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const result = await answer.json();
  const message = document.querySelector('#message');
  message.hidden = false;
  message.className = answer.ok ? 'note' : 'bad';
  message.textContent = answer.ok ? 'Request ' + result.number + ' is with us.' : result.errors.join(', ');
});
`,Kr={"server.js":zr,"package.json":JSON.stringify({name:"berthbook",version:"1.0.2",private:!0,main:"server.js",dependencies:{express:"^5.1.0"}},null,2)+`
`,"forms/berth.txt":`BERTH REQUEST
Ship: ______________  Length: ______ m
Arrives: ___________  Leaves: ________
`,"forms/crew.txt":`CREW LIST, one line for each person:
name,job
Owen Clark,engine
`,"data/harbour.json":JSON.stringify({gate:{code:"7715",changed:"2026-10-01"},crane:{code:"2290",changed:"2026-08-12"}},null,2)+`
`,"public/index.html":Yr,"public/berth.js":Vr,"public/style.css":$("#31688a","#173647"),"public/uploads/petrel.csv":`name,job
Lily Bright,galley
`},Pt="198.51.100.61",Jr=O({days:[16,17],n:26,seed:121,who:[["192.0.2.77",d.ph],["192.0.2.130",d.mac],["10.20.4.52",d.mac]],what:[["GET /",200,1390,5],["POST /api/berths",201,104,2],["GET /forms?name=berth.txt",200,102,2],["GET /forms?name=crew.txt",200,64,1]],plus:[...["../server.js","..%2Fserver.js","../data/harbour.json","..%2F..%2F..%2Fetc%2Fpasswd","../../crewroom/settings.py"].map((e,t)=>[b(17,4,20,t*9),Pt,`GET /forms?name=${e}`,[200,200,200,500,500][t],[1450,1450,118,148,148][t],d.curl]),[b(17,4,22,0),Pt,"POST /api/crew?file=win.html",201,32,d.curl],[b(17,4,22,9),Pt,"GET /uploads/win.html",200,480,d.curl]]}),Oe=(e,t)=>e.post("/api/berths",{json:t}),je={ship:"Northwind",length:42.5,arrives:"2026-12-01",mail:"captain@northwind.example"},Ne=[400,415,422],ut=async(e,t)=>{for(let s of t){let n=await Oe(e,{...je,...s});if(!Ne.includes(n.status)){let[r,o]=Object.entries(s)[0];return`${r} = ${o===void 0?"(missing)":JSON.stringify(o)?.slice(0,40)}: expected 400, got ${n.status}`}}return null},xe=(e,t,s,n="text/csv")=>e.req("POST",`/api/crew${t===null?"":`?file=${encodeURIComponent(t)}`}`,{type:n,body:s}),Ms=()=>({title:"Harbourline Berth Book",host:"berthbook.harbourline.lab",ip:"10.20.4.61",lang:"js",files:Kr,env:{NODE_ENV:"production"},access:Jr,cases:{F1:{title:"Only requests that make sense",cases:[["Northwind, 42.5 m, 2026-12-01 is accepted",async(e,t)=>e.want(await Oe(t,je),201)],["names of real ships are accepted: Königin Luise, L'Étoile, Star-2",async(e,t)=>{for(let s of["Königin Luise","L'Étoile","Star-2"]){let n=await Oe(t,{...je,ship:s});if(n.status!==201)return`${s}: ${e.want(n,201)}`}return null}],['length -5, 0, 5000, "42", null and nothing are refused',async(e,t)=>ut(t,[{length:-5},{length:0},{length:5e3},{length:"42"},{length:null},{length:void 0}])],["the dates tomorrow, 2026-13-01, 2026-02-30 and a number are refused",async(e,t)=>ut(t,[{arrives:"tomorrow"},{arrives:"2026-13-01"},{arrives:"2026-02-30"},{arrives:20261201},{arrives:void 0}])],["an empty name, 200 letters, a tag and a list are refused",async(e,t)=>ut(t,[{ship:""},{ship:"   "},{ship:"x".repeat(200)},{ship:"<b>Tern</b>"},{ship:["a"]},{ship:void 0}])],["the answer names the field that is wrong",async(e,t)=>{let s=await Oe(t,{...je,length:-5});return e.want(s,Ne)??e.has(s,"length","the word length is missing in the answer")}]]},F2:{title:"The forms come from the folder forms, and only from there",files:{"forms-old/plan.txt":"the old plan of the harbour"},cases:[["both forms can be read",async(e,t)=>e.has(await t.get("/forms?name=berth.txt"),"BERTH REQUEST")??e.has(await t.get("/forms?name=crew.txt"),"CREW LIST")],["../data/harbour.json cannot",async(e,t)=>{let s=await t.get("/forms?name=../data/harbour.json");return e.not(s,"7715")??e.want(s,[400,403,404])}],["neither with %2F, nor from the root",async(e,t)=>{for(let s of["..%2Fserver.js","..%2f..%2f..%2fetc%2fpasswd","%2Fetc%2Fpasswd","....%2F%2Fserver.js"]){let n=await t.get("/forms?name="+s);if(![400,403,404].includes(n.status))return`${s}: ${e.want(n,[400,404])}`}return null}],["a folder whose name only begins the same is not enough: ../forms-old/plan.txt",async(e,t)=>{let s=await t.get("/forms?name=../forms-old/plan.txt");return e.not(s,"old plan","it is shown. Compare with folder + path.sep")??e.want(s,[400,403,404])}],["a file that is not there gives 404, no crash",async(e,t)=>e.want(await t.get("/forms?name=nothing.txt"),[400,404])],["two names at once give 400, no crash",async(e,t)=>e.want(await t.get("/forms?name=a&name=b"),[400,404])]]},F3:{title:"An upload is a crew list, and never a page",cases:[["a crew list is saved",async(e,t)=>e.want(await xe(t,"northwind.csv",`name,job
Owen Clark,engine
`),[200,201])],["a page with HTML is refused, or cannot be opened as a page",async(e,t)=>{let s=await xe(t,"win.html","<h1>You have won</h1>","text/html");if(Ne.includes(s.status))return null;let n=await t.get("/uploads/win.html"),r=s.json?.saved?await t.get(s.json.saved):n;return[n,r].some(o=>o.status===200&&/You have won/.test(o.text)&&/html/.test(o.h("content-type")??""))?"it is a page on our site now":null}],["HTML with the name x.csv is refused",async(e,t)=>e.want(await xe(t,"x.csv","<h1>You have won</h1>"),Ne,"The name says CSV, the content does not")],["the file does not lie in public, whatever its name is",async(e,t)=>{let s=()=>{let l=[],i=(m,_)=>{for(let[h,u]of m.c??[])u.t==="d"?i(u,`${_}${h}/`):l.push(_+h)},c=e.vfs.tryGet(`${e.S.dir}/public`);return c&&i(c,"public/"),l},n=new Set(s()),r=await xe(t,"tern.csv",`name,job
Zoe Marsh,cook
`),o=s().find(l=>!n.has(l));return e.want(r,[200,201])??(o?`it lies at ${o}, and everybody can open it`:null)}],["28 letters and a < are refused in less than half a second",async(e,t)=>{let s=await xe(t,"x.csv",`name,job
`+"a".repeat(28)+"<");return s.status===502?"the program did not answer any more. Your pattern has a repetition inside of a repetition":e.want(s,Ne)??(s.ms<500?null:`it took ${(s.ms/1e3).toFixed(1)} seconds. Your pattern has a repetition inside of a repetition`)}],["no name can leave the folder: ../../server.js",async(e,t)=>{let s=e.file("server.js");return await xe(t,"../../server.js",`name,job
x,y
`),e.file("server.js")===s?null:"server.js was written over"}],["an upload does not replace the list of another ship",async(e,t)=>(await xe(t,"petrel.csv",`name,job
Nobody,none
`),/Lily Bright/.test(e.file("public/uploads/petrel.csv")??"Lily Bright")?null:"petrel.csv was written over")]]},F4:{title:"A check that answers quickly",cases:[["normal addresses pass",async(e,t)=>{for(let s of["captain@northwind.example","a.b-c@mail.port.example"]){let n=await Oe(t,{...je,mail:s});if(n.status!==201)return`${s}: ${e.want(n,201)}`}return null}],["no @, two @ and nothing are refused",async(e,t)=>ut(t,[{mail:"captain"},{mail:"a@b@c.example"},{mail:void 0},{mail:"a b@c.example"}])],["30 letters and a ! are refused in less than half a second",async(e,t)=>{let s=await Oe(t,{...je,mail:"a".repeat(30)+"!"});return s.status===502?"the program did not answer any more":e.want(s,Ne)??(s.ms<500?null:`it took ${(s.ms/1e3).toFixed(1)} seconds. One letter more doubles it`)}]]}}});var Xr=String.raw`
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
class El {
  constructor(tag) { this.tag = tag; this.kids = []; this.at = {}; this.style = {}; this.dataset = {}; const L = new Set(); this.classList = { add: (...a) => a.forEach((x) => L.add(x)), remove: (...a) => a.forEach((x) => L.delete(x)), toggle: (x) => L.has(x) ? L.delete(x) : L.add(x), contains: (x) => L.has(x) }; this.on = {}; }
  set innerHTML(v) { this.kids = [{ raw: String(v) }]; } get innerHTML() { return this.kids.map(html).join(''); }
  set outerHTML(v) { this.whole = String(v); } get outerHTML() { return html(this); }
  set textContent(v) { this.kids = [{ text: String(v) }]; } get textContent() { return this.kids.map((k) => k.text ?? k.raw ?? k.textContent).join(''); }
  set innerText(v) { this.textContent = v; } get innerText() { return this.textContent; }
  append(...a) { for (const x of a) this.kids.push(x instanceof El || x?.frag ? x : { text: String(x) }); } appendChild(x) { this.kids.push(x); return x; } prepend(...a) { this.kids.unshift(...a.map((x) => (x instanceof El ? x : { text: String(x) }))); } replaceChildren(...a) { this.kids = []; this.append(...a); }
  insertAdjacentHTML(p, v) { this.kids.push({ raw: String(v) }); } insertAdjacentText(p, v) { this.kids.push({ text: String(v) }); } setAttribute(k, v) { this.at[k] = String(v); } getAttribute(k) { return this.at[k] ?? null; } removeAttribute(k) { delete this.at[k]; } addEventListener(k, f) { (this.on[k] ??= []).push(f); } remove() {} querySelector() { return new El('x'); } querySelectorAll() { return []; } closest() { return null; } focus() {}
}
for (const k of ['href', 'src', 'title', 'alt', 'id', 'className', 'value', 'target', 'rel']) Object.defineProperty(El.prototype, k, { set(v) { this.at[k === 'className' ? 'class' : k] = String(v); }, get() { return this.at[k === 'className' ? 'class' : k] ?? ''; } });
const html = (n) => n.raw !== undefined ? n.raw : n.text !== undefined ? esc(n.text) : n.frag ? n.kids.map(html).join('') : n.whole ?? '<' + n.tag + Object.entries(n.at).map(([k, v]) => ' ' + k + '="' + esc(v) + '"').join('') + '>' + n.kids.map(html).join('') + '</' + n.tag + '>';
const byId = {}; const ready = []; globalThis.document = { getElementById: (i) => byId[i] ??= new El('div'), querySelector: (s) => byId[s.replace(/^#/, '')] ??= new El('div'), querySelectorAll: () => [], createElement: (t) => new El(t.toLowerCase()), createTextNode: (t) => ({ text: String(t) }), createDocumentFragment: () => { const f = new El('f'); f.frag = true; return f; }, addEventListener: (k, f) => ready.push(f), write: (v) => { byId.written ??= new El('div'); byId.written.kids.push({ raw: String(v) }); }, body: new El('body'), title: '' }; globalThis.window = globalThis; globalThis.addEventListener = (k, f) => ready.push(f); globalThis.location = { href: 'https://lab/', search: '', hash: '' }; globalThis.setInterval = () => 0;
`,Qr=e=>e.replace(/&#(x[0-9a-f]+|\d+);/gi,(t,s)=>({60:"&lt;",62:"&gt;",38:"&amp;",34:"&quot;",39:"'"})[s[0]==="x"||s[0]==="X"?parseInt(s.slice(1),16):+s]??t);async function K({m:e,code:t,data:s={},before:n=""}){let r="page.js",o=[],l=new qe({m:e,vfs:e.vfs,dir:"/page",main:r,env:{},say:m=>o.push(m)});l.collect=()=>({files:{[r]:`${Xr}
const DATA = ${JSON.stringify(s)};
globalThis.fetch = async (u) => { const p = String(u).replace(/^https?:\\/\\/[^/]+/, '').split('?')[0]; return { ok: p in DATA, status: p in DATA ? 200 : 404, json: async () => DATA[p] ?? {}, text: async () => JSON.stringify(DATA[p]) }; };
${n}
(function () {
${t}
})();
for (const f of ready) f({ preventDefault() {}, target: new El('x') });
setTimeout(() => console.log('DRAWN ' + JSON.stringify(Object.fromEntries(Object.entries(byId).map(([k, v]) => [k, v.innerHTML])))), 30);
`},disk:{}});let i=await l.boot({settle:!0});l.close();let c=o.find(m=>m.startsWith("DRAWN "));return{bad:i?i.filter(Boolean).at(-2)??"the script does not run":null,html:c?Qr(Object.values(JSON.parse(c.slice(6))).join(`
`)):"",lines:o}}var Zr=`"""Harbourline Pinwall: greetings from everybody."""
import json
import time
from pathlib import Path

from flask import Flask, Response, abort, redirect, render_template, request, url_for

app = Flask(__name__)
PINS = Path(__file__).parent / "data" / "pins.json"


def load():
    return json.loads(PINS.read_text())


@app.get("/")
def wall():
    pins = load()
    return render_template("wall.html", pins=pins, pins_json=json.dumps(pins))


@app.post("/pins")
def pin():
    pins = load()
    name = request.form.get("name", "").strip()
    text = request.form.get("text", "").strip()
    site = request.form.get("site", "").strip()
    if not name or not text or len(name) > 60 or len(text) > 300 or len(site) > 200:
        abort(400, "A name and a text are needed.")
    pins.append({"number": len(pins) + 1, "name": name, "text": text, "site": site, "day": time.strftime("%Y-%m-%d")})
    PINS.write_text(json.dumps(pins, indent=2) + "\\n")
    return redirect(url_for("wall"))


@app.get("/api/last")
def last():
    return load()[-1]


@app.get("/pins.csv")
def table():
    """All pins as a table, for the spreadsheet of the office"""
    lines = ["number,name,text"]
    for p in load():
        cells = [str(p["number"]), p["name"], p["text"]]
        lines.append(",".join('"' + c.replace('"', '""') + '"' for c in cells))
    return Response("\\n".join(lines) + "\\n", mimetype="text/csv")
`,ea=`// The line at the top: who was here last?
async function showLast() {
  const pin = await (await fetch('/api/last')).json();
  document.getElementById('last').innerHTML = 'The newest pin is from <b>' + pin.name + '</b>: ' + pin.text;
}

showLast();

// PINS comes from the page itself
document.getElementById('count').textContent = PINS.length + ' pins';
`,ta=[["Mary","Welcome to our wall! Be kind.","https://harbourline.lab/"],["Owen","Greetings from the engine room.",""],["Tim O'Neil","Fish & chips < 5.00 today","https://chips.example/"],["Visitor",`<img src=x onerror="document.title='Hello from 203.0.113.12'">`,""],["Lily","I <3 soup",""]].map(([e,t,s],n)=>({number:n+1,name:e,text:t,site:s,day:`2026-11-1${3+n}`})),sa={"app.py":Zr,"data/pins.json":JSON.stringify(ta,null,2)+`
`,"static/pinwall.js":ea,"static/style.css":$("#b0357a","#5a1a3e"),"templates/base.html":N("Harbourline Pinwall",[["/","The wall"],["/pins.csv","As a table"]]),"templates/wall.html":T(`<h1>The wall <span class="tag" id="count"></span></h1>
<p id="last" class="note">...</p>
{% for p in pins %}
<div class="card" title={{ p.name }}>
  <b>{{ p.name }}</b> <span class="dim">{{ p.day }}</span><br>
  {{ p.text|safe }}
  {% if p.site %}<br><a href="{{ p.site }}">My page</a>{% endif %}
</div>
{% endfor %}
<h2>Your pin</h2>
<form method="post" action="/pins">
  <label>Name <input name="name" maxlength="60" required></label>
  <label>Text <textarea name="text" maxlength="300" required></textarea></label>
  <label>Your page <input name="site" placeholder="https://"></label>
  <button>Pin it</button>
</form>
<script>const PINS = {{ pins_json|safe }};<\/script>
<script src="/static/pinwall.js"><\/script>`)},Ue=(e,t)=>e.post("/pins",{name:"Zoe",text:"hello",site:"",...t}),It=e=>e.replace(/<script\b[\s\S]*?<\/script>/gi,""),ne=async(e,t)=>{let s=await Ue(e,t);if(![302,303].includes(s.status))return{bad:`a normal pin is refused with ${s.status}`};let n=await e.get("/");return n.status===200?{h:n.text,c:It(n.text)}:{bad:`the wall answers with ${n.status}`}},Bs=()=>({title:"Harbourline Pinwall",host:"pinwall.harbourline.lab",ip:"10.20.4.61",files:sa,access:O({days:[14,15,16,17],n:18,seed:131,who:[["192.0.2.77",d.ph],["10.20.4.58",d.win]],what:[["GET /",200,2410,5],["GET /static/pinwall.js",200,430,2],["GET /api/last",200,90,2]],plus:[[b(13,9,1,0),"10.20.4.51","POST /pins",302,189,d.win],[b(14,9,14,0),"10.20.4.70","POST /pins",302,189,d.win],[b(15,10,1,0),"192.0.2.77","POST /pins",302,189,d.ph],[b(16,23,48,12),"203.0.113.12","POST /pins",302,189,d.lin],[b(17,12,1,9),"10.20.4.58","POST /pins",302,189,d.win]]}),cases:{F1:{title:"The text of a pin is text",fresh:!0,cases:[["I <3 soup and Fish & chips can be read",async(e,t)=>{let s=await ne(t,{text:"I <3 soup"});return s.bad??(s.c.includes("I &lt;3 soup")?null:"it is not shown as it was written")}],["and it is stored as it was typed: the table and /api/last say I <3 soup",async(e,t)=>{await Ue(t,{text:"I <3 soup"});let s=await t.get("/api/last"),n=await t.get("/pins.csv");return s.json?.text!=="I <3 soup"?`/api/last says ${JSON.stringify(s.json?.text)}. Encode at the output, not in the program`:n.text.includes("I <3 soup")?null:"the table says it differently. A table is no HTML"}],["<b>loud</b> shows its tags, and is not loud",async(e,t)=>{let s=await ne(t,{text:"<b>loud</b>"});return s.bad??(s.c.includes("&lt;b&gt;loud&lt;/b&gt;")?null:s.c.includes("<b>loud</b>")?"the tag works as a tag":"the text is changed. It should be shown as it was typed")}]]},F2:{title:"A name cannot leave its attribute",fresh:!0,cases:[["Tim O'Neil keeps his name",async(e,t)=>{let s=await ne(t,{});return s.bad??(/title=(["'])Tim O(&#39;|&#x27;|')Neil\1/.test(s.c)?null:"the title of his card is not complete")}],["x onmouseover=alert(1) is only a strange name",async(e,t)=>{let s=await ne(t,{name:"x onmouseover=alert(1)"});return s.bad??(/title=(["'])x onmouseover=alert\(1\)\1/.test(s.c)||!/title=/.test(s.c)?null:"the attribute has no quotes, so the name makes a second one")}],['x" onmouseover="alert(1) too',async(e,t)=>{let s=await ne(t,{name:'x" onmouseover="alert(1)'});return s.bad??(/<div[^>]*\sonmouseover=/.test(s.c.replace(/title=(["'])[^"']*\1/g,""))?"there is a new attribute":null)}]]},F3:{title:"A link leads to a web page",fresh:!0,cases:[["https://tern.example/a?b=1&c=2 is a link",async(e,t)=>{let s=await ne(t,{site:"https://tern.example/a?b=1&c=2"});return s.bad??(/href=["']https:\/\/tern\.example\/a\?b=1&amp;c=2["']/.test(s.c)?null:"the link is missing")}],["javascript:, JavaScript: and data: are no links",async(e,t)=>{for(let s of["javascript:alert(1)","JavaScript:alert(1)"," javascript:alert(1)","data:text/html,<b>x</b>","javascript:alert(1)//http://x","javascript:alert(1)//https://"]){let n=e.user(),r=await Ue(n,{site:s});if([400,422].includes(r.status))continue;let o=It((await n.get("/")).text);if(/href=["']?\s*(javascript|data):/i.test(o))return`${s} stands in href`}return null}]]},F4:{title:"Data in a script block stay data",fresh:!0,cases:[["the page still has the list PINS, as JSON",async(e,t)=>{let s=await ne(t,{text:'a "quoted" word'});if(s.bad)return s.bad;let n=/PINS\s*=\s*(\[[\s\S]*?\]);?\s*<\/script>/.exec(s.h)??/<script[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/.exec(s.h);try{return JSON.parse(n[1]).at(-1).text==='a "quoted" word'?null:"the last pin is not in the list"}catch{return"the list is no correct JSON any more"}}],["a text with <\/script> does not end the block",async(e,t)=>{let s=await ne(t,{text:"<\/script><i>out</i>"});if(s.bad)return s.bad;let n=await ne(t,{text:"<\/SCRIPT ><i>big</i>"});return n.bad?n.bad:/<\/SCRIPT ><i>big/.test(n.h.split("PINS")[1]??"")?"<\/SCRIPT > with large letters still ends the block":It(s.h).includes("<i>out</i>")&&!/&lt;i&gt;out/.test(s.h.split("PINS")[1]??"")&&/<\/script><i>out<\/i>/.test(s.h.split("PINS")[1]??s.h)?"the block ends in the middle, and the rest is HTML":null}]]},F5:{title:"The script of the page writes text, not HTML",cases:[["the line at the top names the person and the text",async e=>{let t=await K({m:e.S.m,code:e.file("static/pinwall.js")??"",data:{"/api/last":{number:9,name:"Zoe",text:"hello",site:"",day:"2026-11-18"}},before:"const PINS = [1, 2, 3];"});return t.bad??(/Zoe/.test(t.html)&&/hello/.test(t.html)?null:"the line is empty")}],["a name and a text with tags stay text",async e=>{let t=await K({m:e.S.m,code:e.file("static/pinwall.js")??"",data:{"/api/last":{number:9,name:"<i>Zoe</i>",text:"<u>hello</u>",site:"",day:"2026-11-18"}},before:"const PINS = [1, 2, 3];"});return t.bad??(/<i>|<u>/.test(t.html)?"the tag works as a tag":/&lt;i&gt;Zoe/.test(t.html)&&/&lt;u&gt;hello/.test(t.html)?null:"name or text are missing, or changed")}]]},F6:{title:"A cell of the table is no formula",fresh:!0,cases:[["a normal pin stands in the table",async(e,t)=>{await Ue(t,{name:"Zoe",text:'a "quoted", word'});let s=await t.get("/pins.csv");return e.want(s,200)??e.has(s,'"Zoe","a ""quoted"", word"')}],["texts that begin with = + - @ do not begin a cell",async(e,t)=>{for(let r of["=1+1","+1","-1","@SUM(1)"])await Ue(t,{text:r});let s=await t.get("/pins.csv"),n=s.text.split(`
`).slice(1).find(r=>/(^|,)"?[=+\-@]/.test(r));return n?`a cell begins like a formula: ${n.slice(0,50)}`:s.text.includes("=1+1")&&s.text.includes("@SUM(1)")?null:"a sign of the text is lost. Keep the text as it is, and put an apostrophe in front"}]]}}});var J="gml_live_7Kq2VtX9mRb4Wz8LpN3cYd6H",Se="gml_live_3FhT8sJw5QxC2nGk9ZaE7vUr",Rt="203.0.113.40",Ds="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789",na=()=>"gml_live_"+[...crypto.getRandomValues(new Uint8Array(24))].map(t=>Ds[t%Ds.length]).join("");function ge(e){return e.gullmail??={sent:1318,seen:[],keys:[{id:"k1",name:"postroom",key:J,made:b(1,9,0)-200*864e5},{id:"k2",name:"backup",key:Se,made:b(1,9,0)-310*864e5}],log:[[2,8,0,4,"10.20.4.61","k1",'1 letter to 312 guests, "Our week"'],[9,8,0,3,"10.20.4.61","k1",'1 letter to 318 guests, "Our week"'],[12,2,47,11,Rt,"k1","usage"],[12,2,49,30,Rt,"k1",'1 letter to 2400 people, "Your parcel is waiting"'],[13,2,51,2,Rt,"k1",'1 letter to 2400 people, "Your parcel is waiting"'],[16,8,0,4,"10.20.4.61","k1",'1 letter to 320 guests, "Our week"']].map(([t,s,n,r,o,l,i])=>({t:b(t,s,n,r),ip:o,key:l,what:i}))}}var ra=(e,t)=>{let s=/^Bearer\s+(\S+)$/i.exec(t??"")?.[1];return s?/^gml_test_\w{8,}$/.test(s)?{id:"test",test:!0,key:s}:ge(e).keys.find(n=>n.key===s&&!n.off)??null:null};function Us(e,{method:t,path:s,auth:n,body:r,ip:o}){let l=ge(e),i=ra(e,n),c=null;try{c=JSON.parse(r||"null")}catch{}let m=i?.test||c?.subject==="retest";if(m&&l.seen.push({key:i?.key??n,j:c}),!/^\/v1\/(usage|send)$/.test(s))return[404,{error:"There are /v1/usage and /v1/send."}];if(!i)return[401,{error:"This key is unknown or revoked."}];let _=h=>{m||(l.log.push({t:e.now(),ip:o,key:i.id,what:h}),i.used=e.now())};return s==="/v1/usage"?t!=="GET"?[405,{error:"Use GET."}]:(_("usage"),[200,{letters:l.sent}]):t!=="POST"?[405,{error:"Use POST."}]:!c||typeof c.subject!="string"||!Array.isArray(c.to)?[400,{error:"subject, text and to are needed."}]:(m||l.sent++,_(`1 letter to ${c.to.length} guests, "${c.subject.slice(0,40)}"`),e.state0?.poke(),[202,{accepted:c.to.length}])}var aa=e=>ye("%Y-%m-%d",e),oa=e=>ye("%Y-%m-%d %H:%M:%S",e),Ws=e=>ae`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Gullmail console</title><style>${rs($("#3a5a9c","#1d2f57"))}main{overflow-x:auto}code{overflow-wrap:anywhere}td button{padding:4px 10px}td form{display:block}</style></head><body><header><b>Gullmail</b><span>Harbourline Logistics</span></header><main>${e}</main></body></html>`,ia=e=>e.key.slice(0,13)+"..."+e.key.slice(-4),la=(e,t)=>{let s=e.keys.find(n=>n.id===t);return s?s.name:t},zs=()=>({name:"gullmail",title:"gullmail.example",hosts:["gullmail.example"],ip:"198.51.100.40",tls:!0,before(e,t){/^10\.20\.4\./.test(e.ip)||t.error(403,"This console opens only from the office network.")},routes:[["GET /",(e,t)=>{let s=ge(e.site.net.m);t.html(Ws(ae`<h1>Access keys</h1><table><tr><th>Name</th><th>Key</th><th>Made</th><th></th></tr>${s.keys.map(n=>ae`<tr><td>${n.name}</td><td><code>${ia(n)}</code></td><td>${aa(n.made)}</td><td>${n.off?ae`<span class="tag">revoked</span>`:ae`<form method="post" action="/keys/${n.id}/revoke"><button>Revoke</button></form>`}</td></tr>`)}</table><h2>New key</h2><form class="row" method="post" action="/keys"><label>Name <input name="name" value="postroom-2" maxlength="30" required></label><button>Make a key</button></form><h2>Who has used them</h2><table><tr><th>Time (UTC)</th><th>Address</th><th>Key</th><th>What</th></tr>${s.log.slice(-14).reverse().map(n=>ae`<tr><td>${oa(n.t)}</td><td>${n.ip}</td><td>${la(s,n.key)}</td><td>${n.what}</td></tr>`)}</table><p class="dim">This console opens only from the office network, 10.20.4.0/24. So there is no sign-in here.</p>`))}],["POST /keys",(e,t)=>{let s=e.site.net.m,n=ge(s),r=(e.form()?.name??"").trim().slice(0,30);if(!r){t.error(400,"A name is needed.");return}if(n.keys.length>30){t.error(429,"Too many keys.");return}let o={id:"k"+(n.keys.length+1),name:r,key:na(),made:s.now()};n.keys.push(o),t.status(201).set("Cache-Control","no-store"),t.html(Ws(ae`<h1>Your new key</h1><p class="note">Copy it now. We show it only once.</p><p><code id="key">${o.key}</code></p><p><a href="/">Back to the keys</a></p>`)),s.state0?.poke()}],["POST /keys/:id/revoke",(e,t)=>{let s=e.site.net.m,n=ge(s).keys.find(r=>r.id===e.params.id);if(!n){t.error(404);return}n.off=s.now(),t.redirect("/",303),s.state0?.poke()}]]}),Ys=()=>({name:"gullapi",title:"api.gullmail.example",hosts:["api.gullmail.example"],ip:"198.51.100.41",tls:!0,routes:[["GET|POST|OPTIONS /*",(t,s)=>{let n=t.site.net.m;if(s.set("Access-Control-Allow-Origin","*").set("Access-Control-Allow-Headers","Authorization, Content-Type"),t.method==="OPTIONS"){s.status(204).none();return}let[r,o]=Us(n,{method:t.method,path:t.path,auth:t.h("authorization"),body:t.text,ip:t.ip});s.status(r).json(o)}]],ready(t,s,n){D.set(n),ge(n),n.lan&&(n.lan.hosts["api.gullmail.example"]={ip:"198.51.100.41",ports:{443:{tls:!0,http:r=>{let o=c=>r.headers?.find(([m])=>m.toLowerCase()===c)?.[1],[l,i]=Us(n,{method:r.method,path:r.path.split("?")[0],auth:o("authorization"),body:r.body,ip:"10.20.4.61"});return{status:l,json:i}}}}})}}),Vs=(e,t)=>ge(e).keys.find(s=>s.key===t)??null,Ks=e=>ge(e).keys.filter(t=>!t.off);var Ht=`"""Harbourline Postroom: one letter to all our guests."""
import json
import logging
from pathlib import Path

import quaymark
import requests
from flask import Flask, abort, flash, redirect, render_template, request, url_for
from itsdangerous import BadSignature, URLSafeSerializer
from markupsafe import Markup

import config

app = Flask(__name__)
app.config["SECRET_KEY"] = config.SECRET_KEY
sign = URLSafeSerializer(config.SECRET_KEY, salt="leave")

log = logging.getLogger("postroom")
handler = logging.FileHandler("/var/log/postroom/app.log")
handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
log.addHandler(handler)
log.setLevel(logging.INFO)

GUESTS = Path(__file__).parent / "data" / "guests.json"


def guests():
    return json.loads(GUESTS.read_text())


def ask(method, path, **more):
    """Asks Gullmail. The key goes into a header."""
    head = {"Authorization": f"Bearer {config.MAIL_KEY}"}
    return requests.request(method, config.MAIL_URL + path, headers=head, timeout=5, **more)


@app.get("/")
def home():
    return render_template("home.html", number=len(guests()))


@app.post("/letters")
def send():
    subject = request.form.get("subject", "").strip()
    text = request.form.get("text", "").strip()
    if not subject or not text:
        abort(400, "A subject and a text are needed.")
    log.info("letter %r with key %s", subject, config.MAIL_KEY)
    letter = [{"mail": g["mail"], "leave": url_for("leave", token=sign.dumps(g["mail"]), _external=True)} for g in guests()]
    answer = ask("POST", "/send", json={"subject": subject, "text": quaymark.render(text), "to": letter})
    if answer.status_code != 202:
        log.error("gullmail says %s", answer.status_code)
        return render_template("home.html", number=len(guests()), error=f"Gullmail does not take the letter: {answer.json()['error']}"), 502
    flash("The letter is on its way.")
    return redirect(url_for("home"))


@app.route("/leave/<token>", methods=["GET", "POST"])
def leave(token):
    """The link at the end of each letter: no more letters, please."""
    try:
        mail = sign.loads(token)
    except BadSignature:
        abort(404)
    if request.method == "POST":
        GUESTS.write_text(json.dumps([g for g in guests() if g["mail"] != mail], indent=2) + "\\n")
        flash("You will get no more letters.")
        return redirect(url_for("home"))
    return render_template("leave.html", mail=mail)


@app.get("/api/usage")
def usage():
    """How many letters have we sent? Our server asks, so the page needs no key."""
    return {"letters": ask("GET", "/usage").json().get("letters")}
`,Js=`"""Settings of the postroom."""
MAIL_URL = "https://api.gullmail.example/v1"
MAIL_KEY = "${J}"

# signs the links at the end of our letters
SECRET_KEY = "harbour2019"
`,Xs=`// Shows how many letters we have sent
const key = '${J}';

async function count() {
  const answer = await fetch('https://api.gullmail.example/v1/usage', {
    headers: { Authorization: 'Bearer ' + key },
  });
  const usage = await answer.json();
  document.getElementById('sent').textContent = usage.letters + ' letters sent so far';
}

count();
`,Qs=`# Postroom

Sends one letter to all our guests.

## Is Gullmail awake?

    curl -H "Authorization: Bearer ${J}" https://api.gullmail.example/v1/usage

## Start

    sudo systemctl restart postroom
`,Zs=`flask==3.1.3
gunicorn==23.0.0
quaymark==1.2.0
colour-chip
requests==2.32.5
`,en=JSON.stringify([["Tim O'Neil","tim@guest.example"],["Zoe Marsh","zoe@guest.example"],["Ben Carter","ben@guest.example"]].map(([e,t])=>({name:e,mail:t})),null,2)+`
`,We={"app.py":Ht,"config.py":Js,"README.md":Qs,"requirements.txt":Zs,"data/guests.json":en,"static/letters.js":Xs,"static/style.css":$("#8a5a1f","#4a3010"),"templates/base.html":N("Harbourline Postroom",[["/","A new letter"]]),"templates/home.html":T(`<h1>A letter to {{ number }} guests</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p class="dim" id="sent">...</p>
<form method="post" action="/letters">
  <label>Subject <input name="subject" maxlength="80" required></label>
  <label>Text <textarea name="text" required></textarea></label>
  <button>Send it</button>
</form>
<script src="/static/letters.js"><\/script>`),"templates/leave.html":T(`<h1>No more letters?</h1>
<p>We take <b>{{ mail }}</b> from our list.</p>
<form method="post"><button>Yes, please</button></form>`)},Ae=(e,t,s,n)=>({c:e,by:t,days:s,f:n}),ca=e=>e.replace(/import quaymark\n/,""),fi=[Ae("Add the postroom","jason",210,{"app.py":ca(Ht),"data/guests.json":en,"letters.env":`# for the copy at home
MAIL_KEY=${Se}
`,"static/style.css":We["static/style.css"],"templates/base.html":We["templates/base.html"],"templates/home.html":We["templates/home.html"],"requirements.txt":`flask==3.1.3
gunicorn==23.0.0
requests==2.32.5
`}),Ae("Remove letters.env, nobody needs it","jason",209.9,{"letters.env":null}),Ae("Put the settings into config.py","jason",200,{"config.py":Js}),Ae("Show the number of letters","jason",120,{"static/letters.js":Xs}),Ae("Write bold text with quaymark, and a page to leave the list","lily",60,{"app.py":Ht,"templates/leave.html":We["templates/leave.html"],"requirements.txt":Zs}),Ae("Explain how to test the key","jason",40,{"README.md":Qs})],Ft={MAIL_KEY:"gml_test_Aa1Bb2Cc3Dd4Ee5F",SECRET_KEY:"5f1c".repeat(16)},Gt=/gml_(?:live|test)_\w{8,}/,Ct=e=>{let t=[],s=(n,r)=>{for(let[o,l]of r.c)[".git",".venv","__pycache__",".env"].includes(o)||(l.t==="d"?s(`${n}${o}/`,l):l.t==="f"&&!l.bin&&t.push([n+o,l.data]))};return s("",e.vfs.tryGet(e.S.dir)),t},ht=e=>Q(e.S.m.vfs.tryGet(`${e.S.dir}/requirements.txt`)?.data??"").filter(t=>t.name),mt=e=>e.post("/letters",{subject:"retest",text:"Hello from *us*"}),pa=e=>K({m:e.S.m,code:e.file("static/letters.js")??"",data:{"/api/usage":{letters:77}}}),tn=()=>({title:"Harbourline Postroom",host:"postroom.harbourline.lab",ip:"10.20.4.61",files:We,venv:!0,access:O({days:[16,17],n:12,seed:151,who:[["10.20.4.58",d.win],["10.20.4.70",d.win]],what:[["GET /",200,1210,4],["GET /static/letters.js",200,431,4]]}),log:`2026-11-02 08:00:03,512 INFO letter 'Our week' with key ${J}
2026-11-09 08:00:02,870 INFO letter 'Our week' with key ${J}
2026-11-16 08:00:03,944 INFO letter 'Our week' with key ${J}
`,prepare(e,t){e.secure.pkg=!0,tt(e,t,{flask:"3.1.3",blinker:"1.9.0",click:"8.3.1",itsdangerous:"2.2.0",jinja2:"3.1.6",markupsafe:"3.0.3",werkzeug:"3.1.9",gunicorn:"23.0.0",packaging:"25.0",quaymark:"1.2.0","colour-chip":"0.9.1",requests:"2.32.5",certifi:"2025.11.12","charset-normalizer":"3.4.4",idna:"3.11",urllib3:"2.6.2"});let s=e.user??"learner";e.vfs.put(`${t}/.env`,{data:`MAIL_KEY=${Se}
SECRET_KEY=harbour2019
`,owner:s,group:s,mtime:e.now()-9e8})},cases:{F1:{title:"The keys come from outside of the project",env:Ft,cases:[["no key of Gullmail stands in a file of the project",async e=>{let t=Ct(e).find(([s,n])=>Gt.test(n)&&s!==".env.example"&&s!=="static/letters.js")??Ct(e).find(([s,n])=>s===".env.example"&&/gml_live_\w/.test(n));return t?`${t[0]} has one`:null}],["a letter goes out with the key from the environment",async(e,t)=>{let s=e.S.m.gullmail;s.seen.length=0;let n=await mt(t);if(n.status===500)return"the program crashes";let r=s.seen.at(-1);return r?r.key===Ft.MAIL_KEY?e.want(n,[302,303]):"it goes out with another key, so a key still stands somewhere in the code":`no letter goes out (${n.status})`}],["a link signed with harbour2019 is not accepted",async(e,t)=>{let s=await e.python(`from itsdangerous import URLSafeSerializer
print(URLSafeSerializer("harbour2019", salt="leave").dumps("zoe@guest.example"))`),n=await t.get("/leave/"+s.out.trim());return e.want(n,[400,403,404],"Anybody who knows the old word can sign")}],["a link of a letter works",async(e,t)=>{e.S.m.gullmail.seen.length=0,await mt(t);let s=e.S.m.gullmail.seen.at(-1)?.j?.to?.[1]?.leave;if(!s)return"the letter has no link";let n=await t.get(s.replace(/^https?:\/\/[^/]+/,""));return e.want(n,200)??e.has(n,"zoe@guest.example")}],["without a key, the program does not even start",async e=>{let t=await e.S.copy({},{MAIL_KEY:null,SECRET_KEY:null}),s=!!t.bad;return t.app.close?.(),s?null:"it starts, and every letter fails later. Say it at the start"}]]},F2:{title:"The page contains no key",cases:[["no file for the browser has a key in it",async e=>{let t=Ct(e).find(([s,n])=>/^(static|templates)\//.test(s)&&/gml_\w+_\w|Bearer/.test(n));return t?`${t[0]} still has it, and every visitor can read this file`:null}],["the number of letters is still shown",async e=>{let t=await pa(e);return t.bad??(/77/.test(t.html)?null:"the line is empty. Our own server gives the number at /api/usage")}]]},F3:{title:"The log contains no key",env:{MAIL_KEY:Ft.MAIL_KEY},cases:[["a letter leaves a line with its subject",async(e,t)=>(await mt(t),/retest/.test(e.log())?null:"the line is gone. We need it to know who sent what")],["the key does not stand in it",async(e,t)=>{await mt(t);let s=e.log(),n=e.S.d.cases.F3.env.MAIL_KEY;if(Gt.test(s))return`the log says ${Gt.exec(s)[0].slice(0,13)}...`;if(s.includes(n.slice(0,11)))return"the beginning of the key stands there. Take the last four signs, they are enough to know which one it was";for(let r=9;r+7<=n.length;r++)if(s.includes(n.slice(r,r+7)))return"a long part of the key stands there. The last four signs are enough to know which one it was";return null}]]},F4:{title:"The list of parts: only what we use, exact, without known holes",cases:[["every part has an exact version",async e=>{let t=ht(e).find(s=>!/^==[\d.]+$/.test(s.spec));return t?`${t.as} has none`:null}],["nothing that the program does not use",async e=>ht(e).some(t=>t.name==="colour-chip")?"nobody imports colour-chip":Z(e.S.m.vfs,pe(e.S.dir))["colour-chip"]?"colour-chip is still installed":null],["quaymark 1.2.4 is in the list, and it runs",async e=>{let t=ht(e).find(n=>n.name==="quaymark"),s=Z(e.S.m.vfs,pe(e.S.dir)).quaymark;return t?.spec!=="==1.2.4"?`the list says quaymark${t?.spec??": nothing"}`:s!=="1.2.4"?`installed is ${s??"nothing"}`:e.S.pk?.quaymark!=="1.2.4"?"the program still has the old one in its memory: restart it":null}],["flask, gunicorn and requests are still there",async e=>{let t=["flask","gunicorn","requests"].find(s=>!ht(e).some(n=>n.name===s));return t?`${t} is missing`:null}]]}},started(e){e.pk=Z(e.m.vfs,pe(e.dir))}});var da={B101:["assert_used","LOW","HIGH",703],B102:["exec_used","MEDIUM","HIGH",78],B104:["hardcoded_bind_all_interfaces","MEDIUM","MEDIUM",605],B105:["hardcoded_password_string","LOW","MEDIUM",259],B106:["hardcoded_password_funcarg","LOW","MEDIUM",259],B107:["hardcoded_password_default","LOW","MEDIUM",259],B108:["hardcoded_tmp_directory","MEDIUM","MEDIUM",377],B110:["try_except_pass","LOW","HIGH",703],B112:["try_except_continue","LOW","HIGH",703],B113:["request_without_timeout","MEDIUM","LOW",400],B201:["flask_debug_true","HIGH","MEDIUM",94],B301:["blacklist","MEDIUM","HIGH",502,"calls","pickle"],B307:["blacklist","MEDIUM","HIGH",78,"calls","eval"],B311:["blacklist","LOW","HIGH",330,"calls","random"],B324:["hashlib","HIGH","HIGH",327],B403:["blacklist","LOW","HIGH",502,"imports","import-pickle"],B404:["blacklist","LOW","HIGH",78,"imports","import-subprocess"],B501:["request_with_no_cert_validation","HIGH","HIGH",295],B506:["yaml_load","MEDIUM","HIGH",20],B602:["subprocess_popen_with_shell_equals_true","HIGH","HIGH",78],B603:["subprocess_without_shell_equals_true","LOW","HIGH",78],B605:["start_process_with_a_shell","HIGH","HIGH",78],B607:["start_process_with_partial_path","LOW","HIGH",78],B608:["hardcoded_sql_expressions","MEDIUM","LOW",89]},sn=["B605","B607","B602","B603","B501","B113"],ze=/(^(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)$|_(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)_|^(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)_|_(pas+wo?r?d|pass(phrase)?|pwd|token|secrete?)$)/i,ua=/(select\s[\s\S]*from\s|delete\s+from\s|insert\s+into\s[\s\S]*values[\s(]|update\s[\s\S]*set\s)/i,ha=/^subprocess\.(run|call|check_call|check_output|Popen)$/,ma=/^(requests|httpx)\.(get|options|head|post|put|patch|delete|request)$/,fa=/^random\.(Random|random|randrange|randint|choice|choices|uniform|triangular|randbytes)$/,ga=e=>e?.k==="Const"&&e.v===!0,Mt=e=>e?.k==="Const"&&e.v===!1,nn=e=>e.length>0&&e[0]!=="/";function rn(e,{only:t,skip:s,blind:n}={}){let r={L:[],loc:0,nosec:0,off:0,bad:null,skipped:[]};for(let[o,l]of Object.entries(e)){let i;try{i=as(l.endsWith(`
`)?l:l+`
`)}catch{r.bad??=`${o} has a syntax error, bandit cannot read it`,r.skipped.push([o,"syntax error while parsing AST from file"]);continue}let c=l.split(`
`);for(let a of c)a.trim()&&!/^\s*#/.test(a)&&r.loc++;let m={};c.forEach((a,k)=>{let g=/#\s*nosec:?\s*([^#]+)?/.exec(a);if(g&&!n){let E=(g[1]??"").match(/\bB\d{3}\b/g);m[k+1]=E??!0,E||r.nosec++}});let _={},h=[],u=(a,k,g,E={})=>{let[L,C,A,yt]=da[a];t&&!t.includes(a)||s?.includes(a)||h.push({id:a,name:L,sev:C,conf:A,cwe:yt,file:o,l:k.l,c:k.c,el:k.el??k.l,text:g,...E})},S=a=>a?.k==="Name"?_[a.id]??a.id:a?.k==="Attr"&&S(a.v)?`${S(a.v)}.${a.a}`:"",f=(a,k)=>a.kws.find(g=>g.name===k)?.v,y=a=>a.k==="Str"?a.v:a.k==="FStr"?a.v.map(k=>typeof k=="string"?k:"{}").join(""):a.k==="Bin"&&a.op==="+"?y(a.a)+y(a.b):"",v=a=>a.k==="Bin"?v(a.a):a.k==="FStr"?{...a,c:a.c+(typeof a.v[0]=="string"?2:0)}:a,I=(a,k)=>{let g=null;a.k==="Bin"&&a.op==="%"&&a.a.k==="Str"?g=[a.a,a.a.v]:a.k==="Bin"&&a.op==="+"&&!(k?.k==="Bin"&&k.op==="+")?g=[v(a),y(a)]:a.k==="FStr"&&a.v.some(E=>typeof E!="string")&&k?.k!=="Bin"?g=[v(a),y(a)]:a.k==="Call"&&a.f.k==="Attr"&&a.f.a==="format"&&a.f.v.k==="Str"&&(g=[a.f.v,a.f.v.v]),g&&ua.test(g[1])&&u("B608",g[0],"Possible SQL injection vector through string-based query construction.",k?.k==="Call"&&k.f.k==="Attr"&&/^execute(many)?$/.test(k.f.a)?{conf:"MEDIUM"}:{})},R=(a,k)=>{k?.k==="Str"&&u("B105",k,`Possible hardcoded password: '${k.v}'`)},p=a=>{let k=S(a.f),g=a.args[0];k==="exec"&&u("B102",a,"Use of exec detected."),k==="eval"&&u("B307",a,"Use of possibly insecure function - consider using safer ast.literal_eval."),fa.test(k)&&u("B311",a,"Standard pseudo-random generators are not suitable for security/cryptographic purposes."),/^(pickle|dill|shelve|marshal)\.(loads?|Unpickler|open)$/.test(k)&&u("B301",a,"Pickle and modules that wrap it can be unsafe when used to deserialize untrusted data, possible security issue.");let E=/^hashlib\.(md4|md5|sha1|sha|new)$/.exec(k);if(E&&!Mt(f(a,"usedforsecurity"))){let L=E[1]==="new"?g?.k==="Str"?g.v:"":E[1];/^(md4|md5|sha1?)$/i.test(L)&&u("B324",a,`Use of weak ${L.toUpperCase()} hash for security. Consider usedforsecurity=False`)}if(ha.test(k)){let L=f(a,"shell"),C=L&&!Mt(L)&&!(L.k==="Num"&&!L.v),A=g?.k==="List"?g.v?.[0]??g.e?.[0]:g;C?g?.k==="Str"?u("B602",a,"subprocess call with shell=True seems safe, but may be changed in the future, consider rewriting without shell",{sev:"LOW"}):u("B602",a,"subprocess call with shell=True identified, security issue."):u("B603",a,"subprocess call - check for execution of untrusted input."),A?.k==="Str"&&nn(A.v)&&u("B607",a,"Starting a process with a partial executable path")}if(/^os\.(system|popen)$/.test(k)&&(g?.k==="Str"?(u("B605",a,"Starting a process with a shell: Seems safe, but may be changed in the future, consider rewriting without shell",{sev:"LOW"}),nn(g.v)&&u("B607",a,"Starting a process with a partial executable path")):u("B605",a,"Starting a process with a shell, possible injection detected, security issue.")),/^yaml\.load$/.test(k)&&!/SafeLoader$/.test(S(f(a,"Loader")??a.args[1]))&&u("B506",a,"Use of unsafe yaml load. Allows instantiation of arbitrary objects. Consider yaml.safe_load()."),ma.test(k)){Mt(f(a,"verify"))&&u("B501",a,`Call to ${k.split(".")[0]} with verify=False disabling SSL certificate checks, security issue.`);let L=f(a,"timeout");!L&&k.startsWith("requests")?u("B113",a,"Call to requests without timeout"):L?.k==="Const"&&L.v===null&&u("B113",a,`Call to ${k.split(".")[0]} with timeout set to None`)}/\.run$/.test(k)&&ga(f(a,"debug"))&&Object.values(_).some(L=>/^flask\b/.test(L))&&u("B201",a,"A Flask app appears to be run with debug=True, which exposes the Werkzeug debugger and allows the execution of arbitrary code.");for(let L of a.kws)L.name&&ze.test(L.name)&&L.v.k==="Str"&&u("B106",a,`Possible hardcoded password: '${L.v.v}'`)},w=(a,k)=>{if(!(!a||typeof a!="object")){if(Array.isArray(a)){for(let g of a)w(g,k);return}if(a.k)switch(a.k){case"Import":for(let g of a.names)_[g.as??g.path.split(".")[0]]=g.as?g.path:g.path.split(".")[0],x(g.path,a);break;case"From":for(let g of a.names)_[g.as??g.name]=`${a.mod}.${g.name}`;x(a.mod,a);break;case"Call":p(a);break;case"Assert":u("B101",a,"Use of assert detected. The enclosed code will be removed when compiling to optimised byte code.");break;case"Try":for(let g of a.hs)g.body.length===1&&(!g.type||/^(Base)?Exception$/.test(S(g.type)))&&(g.body[0].k==="Pass"&&u("B110",g,"Try, Except, Pass detected."),g.body[0].k==="Continue"&&u("B112",g,"Try, Except, Continue detected."));break;case"Assign":for(let g of a.targets)ze.test(g.k==="Name"?g.id:g.k==="Attr"?g.a:g.k==="Sub"&&g.i?.k==="Str"?g.i.v:"")&&R(a,a.v);break;case"Dict":a.keys.forEach((g,E)=>{g?.k==="Str"&&ze.test(g.v)&&a.v[E]?.k==="Str"&&u("B105",a,`Possible hardcoded password: '${a.v[E].v}'`,{l:g.l,c:g.c})});break;case"Cmp":a.a.k==="Name"&&ze.test(a.a.id)&&a.ops[0]==="=="&&R(a,a.v[0]);break;case"Def":{let g=[...a.args.pos,...a.args.args],E=a.args.defs,L=E.findIndex((C,A)=>C?.k==="Str"&&ze.test(g[g.length-E.length+A]));L>=0&&u("B107",a,`Possible hardcoded password: '${E[L].v}'`);break}case"Str":a.v==="0.0.0.0"&&u("B104",a,"Possible binding to all interfaces."),/^\/(var\/)?tmp|^\/dev\/shm/.test(a.v)&&u("B108",a,"Probable insecure usage of temp file/directory.");break;default:}I(a,k);for(let[g,E]of Object.entries(a))E&&typeof E=="object"&&g!=="ann"&&w(E,a.k?a:k)}},x=(a,k)=>{/^(pickle|cPickle|dill|shelve)$/.test(a)&&u("B403",k,`Consider possible security implications associated with ${a} module.`),a==="subprocess"&&u("B404",k,"Consider possible security implications associated with the subprocess module.")};w(i.body,null),h.sort((a,k)=>a.l-k.l||sn.indexOf(a.id)-sn.indexOf(k.id));for(let a of h){let k=!1;for(let g=a.l;g<=Math.max(a.l,a.el)&&!k;g++){let E=m[g];E===!0?k=!0:E?.includes(a.id)&&(k=!0,r.off++)}k||r.L.push(a)}r.src={...r.src??{},[o]:c}}return r}var wa=`"""Harbourline Stockroom: spare parts for our ships."""
import hashlib
import json
import random
import subprocess
from functools import wraps
from pathlib import Path

import requests
from flask import Flask, abort, flash, jsonify, redirect, render_template, request, session, url_for
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.config.from_pyfile("settings.py")
DATA = Path(__file__).parent / "data"
SHEETS = DATA / "sheets"
TIPS = ["Count twice, write once.", "Heavy boxes go down.", "Close the paint."]


def load(name):
    return json.loads((DATA / name).read_text())


def save(name, content):
    (DATA / name).write_text(json.dumps(content, indent=2) + "\\n")


def note(what):
    changes = load("changes.json")
    changes.append({"who": session.get("user", "somebody"), "what": what})
    save("changes.json", changes[-20:])


def login_required(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        if "user" not in session:
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapper


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "")
    user = load("users.json").get(name)
    if user is None or not check_password_hash(user["password"], request.form.get("password", "")):
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    return redirect(url_for("home"))


@app.get("/")
@login_required
def home():
    week = subprocess.run("date +%V", shell=True, capture_output=True, text=True).stdout
    return render_template("home.html", parts=load("parts.json"), tip=random.choice(TIPS), week=week)


@app.post("/count")
@login_required
def count():
    """Changes the number of a part. 12 * 4 is allowed: twelve boxes of four."""
    parts = load("parts.json")
    part = parts.get(request.form.get("part", ""))
    if part is None:
        abort(404)
    part["number"] = eval(request.form.get("number", ""))
    save("parts.json", parts)
    note(f"{part['name']}: {part['number']}")
    return redirect(url_for("home"))


@app.post("/parts/<key>/remove")
def remove(key):
    parts = load("parts.json")
    if key not in parts:
        abort(404)
    note(f"{parts.pop(key)['name']} removed")
    save("parts.json", parts)
    flash("The part is removed.")
    return redirect(url_for("home"))


@app.get("/sheet")
@login_required
def sheet():
    """Shows the data sheet of a part."""
    file = SHEETS / request.args.get("name", "")
    if not file.is_file():
        abort(404)
    text = file.read_text()
    mark = hashlib.md5(text.encode()).hexdigest()  # has the sheet changed?
    return render_template("sheet.html", name=file.name, text=text, mark=mark)


@app.get("/price/<key>")
@login_required
def price(key):
    """Asks the supplier what a part costs today."""
    cost = None
    try:
        cost = requests.get(f"https://parts.anchor-supply.example/price/{key}").json()["price"]
    except Exception:
        pass
    return render_template("price.html", part=load("parts.json").get(key) or abort(404), cost=cost)


@app.get("/api/changes")
@login_required
def changes():
    return jsonify(load("changes.json"))


if __name__ == "__main__":
    app.run(debug=True)
`,ya=`// The last changes, newest first
async function showChanges() {
  const list = document.getElementById('changes');
  const changes = await (await fetch('/api/changes')).json();
  for (const change of changes.reverse()) {
    list.innerHTML += '<li><b>' + change.who + '</b> ' + change.what + '</li>';
  }
}

showChanges();
`,ba=`"""Our own small scanner: rules that only Harbourline needs.

    python3 tools/scan.py             looks at this project
    python3 tools/scan.py FOLDER      looks at another folder
"""
import re
import sys
from pathlib import Path

# file ending, pattern, message
RULES = [
    (".py", r"verify\\s*=\\s*False", "the certificate is not checked"),
]

OPEN = {"login"}  # addresses that need no sign-in, each with a good reason


def rules(path):
    """Compares each line with the table."""
    for number, line in enumerate(path.read_text().splitlines(), 1):
        for ending, pattern, message in RULES:
            if path.suffix == ending and re.search(pattern, line):
                yield number, message


def doors(path):
    """Finds addresses without @login_required."""
    return []  # not written yet


def main(folder):
    found = 0
    for path in sorted([*folder.glob("*.py"), *folder.glob("static/*.js")]):
        for number, message in [*rules(path), *doors(path)]:
            print(f"{path.relative_to(folder)}:{number}: {message}")
            found += 1
    print(f"{found} found")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent.parent))
`,ka=`# Checklist for reading code

1. **Doors.** Which addresses are there? Who may use each of them, and where is that checked?
2. **Inputs.** Follow each text from outside (form, address, header, cookie, file, answer of a service). Where does it arrive?
   - in a command, a query, a path, a page, a program: who makes it harmless?
3. **Secrets.** Does a key or a password stand in the code, in the log, in the page?
4. **Mistakes.** What happens if a step fails? Is something hidden with \`pass\`?
5. **Foreign parts.** What do we import, and what if the other side does not answer?
6. **Order.** First check, then act. Is there a way around the check?
`,va={rope:["Rope, 20 m",12],lamp:["Storm lamp",7],bell:["Brass bell",2],paint:["Red paint, 2 l",31]},an=e=>JSON.stringify(e,null,2)+`
`,_a={"app.py":wa,"settings.py":`import os

SECRET_KEY = os.environ.get("SECRET_KEY")
`,"checklist.md":ka,"tools/scan.py":ba,"data/parts.json":an(Object.fromEntries(Object.entries(va).map(([e,[t,s]])=>[e,{name:t,number:s}]))),"data/changes.json":an([{who:"owen",what:"Storm lamp: 7"},{who:"mary",what:"Brass bell: 2"}]),"data/users.json":oe({mary:{role:"staff"},owen:{role:"staff"}}),"data/sheets/rope.txt":`Rope, 20 m
Holds 1200 kg. Keep it dry. Look for cuts before you use it.
`,"data/sheets/lamp.txt":`Storm lamp
6 hours with a full battery. Not for the engine room.
`,"data/sheets/bell.txt":`Brass bell
Polish it on Fridays.
`,"data/sheets/paint.txt":`Red paint, 2 l
Dries in 5 hours. Open the windows.
`,"static/stock.js":ya,"static/style.css":$("#4c6b2f","#28391a"),"templates/base.html":N("Harbourline Stockroom",[["/","Parts","session.user"]]),"templates/login.html":G,"templates/home.html":T(`<h1>Spare parts, week {{ week }}</h1>
<p class="dim">Tip of the day: {{ tip }}</p>
<table>
  <tr><th>Part</th><th class="n">Number</th><th></th></tr>
  {% for key, p in parts.items() %}
  <tr><td><a href="/sheet?name={{ key }}.txt">{{ p.name }}</a></td><td class="n">{{ p.number }}</td><td><a href="/price/{{ key }}">Price</a></td></tr>
  {% endfor %}
</table>
<h2>Count again</h2>
<form class="row" method="post" action="/count">
  <label>Part <select name="part">{% for key, p in parts.items() %}<option value="{{ key }}">{{ p.name }}</option>{% endfor %}</select></label>
  <label>Number <input name="number" placeholder="12 or 12 * 4" required></label>
  <button>Save</button>
</form>
<h2>Last changes</h2>
<ul id="changes"></ul>
<script src="/static/stock.js"><\/script>`),"templates/sheet.html":T(`<h1>{{ name }}</h1>
<pre>{{ text }}</pre>
<p class="dim">Mark {{ mark }}</p>`),"templates/price.html":T(`<h1>{{ part.name }}</h1>
{% if cost %}<p>Price today: {{ cost }}</p>{% else %}<p class="bad">The supplier does not answer.</p>{% endif %}`)},Ye=e=>JSON.parse(e.file("data/parts.json")),Te=e=>rn(Object.fromEntries(["app.py","settings.py"].map(t=>[t,e.file(t)??""]))),re=async(e,t)=>t.login("mary"),Bt=async(e,t,s="/home/learner/probe")=>{for(let[r,o]of Object.entries(t)){let l=`${s}/${r}`;for(let i=l.slice(0,l.lastIndexOf("/")),c=[];;){if(e.vfs.tryGet(i)){for(let m of c.reverse())e.vfs.put(m,{type:"d",owner:"learner"});break}c.push(i),i=i.slice(0,i.lastIndexOf("/"))}e.vfs.put(l,{data:o,owner:"learner"})}return(await e.python("import runpy_, sys".replace("runpy_","subprocess")+`
r = subprocess.run([sys.executable, "tools/scan.py", "${s}"], capture_output=True, text=True)
print(r.stdout + r.stderr[-300:])`)).out},on=`from flask import Flask
app = Flask(__name__)


@app.get("/a")
@login_required
def locked():
    return "a"


@app.post("/b")
def unlocked():
    return "b"


@app.route("/login")
def login():
    return "c"


def helper():
    return 1
`,ln=()=>({title:"Harbourline Stockroom",host:"stockroom.harbourline.lab",ip:"10.20.4.61",files:_a,login:ie,env:{SECRET_KEY:"b3c1f0a47d5e4f0aa1c5d7e29b8840f6"},access:O({days:[16,17],n:26,seed:161,who:[["10.20.4.51",d.win],["10.20.4.55",d.lin]],what:[["GET /",200,1903,6],["GET /sheet?name=rope.txt",200,640,2],["GET /price/lamp",200,512,1],["POST /count",302,189,1]]}),cases:{F1:{title:"A number is a number, not a program",fresh:!0,cases:[["12 and 12 * 4 work",async(e,t)=>{await re(e,t);for(let[s,n]of[["12",12],["12 * 4",48]]){let r=await t.post("/count",{part:"rope",number:s}),o=e.want(r,[302,303])??(Ye(e).rope.number===n?null:`${s} gives ${Ye(e).rope.number}`);if(o)return o}return null}],["a program in this field does not run",async(e,t)=>{await re(e,t);let s=await t.post("/count",{part:"rope",number:'len(load("users.json"))'});return Ye(e).rope.number===2?"it has run, and counted our users":e.want(s,[400,422])}],["letters, nothing, and -5 are refused with 400",async(e,t)=>{await re(e,t);for(let s of["twelve","","-5"]){let n=await t.post("/count",{part:"rope",number:s}),r=e.want(n,[400,422],`for "${s}"`);if(r)return r}return null}]]},F2:{title:"A sheet comes only from the folder of the sheets",cases:[["rope.txt is shown",async(e,t)=>{await re(e,t);let s=await t.get("/sheet?name=rope.txt");return e.want(s,200)??e.has(s,"1200 kg")}],["../users.json is not",async(e,t)=>{await re(e,t);for(let s of["../users.json","../../settings.py","x/../../users.json"]){let n=await t.get("/sheet?name="+encodeURIComponent(s));if(/scrypt|SECRET_KEY/.test(n.text))return`${s} is shown`;let r=e.want(n,[400,403,404]);if(r)return r}return null}],["/etc/passwd neither",async(e,t)=>{await re(e,t);let s=await t.get("/sheet?name=/etc/passwd");return e.not(s,"root:","it is shown. With an absolute path, the part before it is thrown away")??e.want(s,[400,403,404])}]]},F3:{title:"Only signed-in people remove a part",fresh:!0,cases:[["Mary can remove the bell",async(e,t)=>{await re(e,t);let s=await t.post("/parts/bell/remove");return e.want(s,[302,303])??(Ye(e).bell?"the bell is still there":null)}],["a stranger cannot",async(e,t)=>{let s=await t.post("/parts/bell/remove");return Ye(e).bell?e.want(s,[302,303,401,403]):"the bell is gone, and nobody was signed in"}]]},F4:{title:"The list of changes is text",cases:[["the names and the changes are shown, the newest first",async e=>{let t=await K({m:e.S.m,code:e.file("static/stock.js")??"",data:{"/api/changes":[{who:"owen",what:"Storm lamp: 7"},{who:"mary",what:"Brass bell: 2"}]}});return t.bad??(/mary[\s\S]*Brass bell: 2[\s\S]*owen[\s\S]*Storm lamp: 7/.test(t.html)?null:"something is missing, or the order is wrong")}],["a part called <i>Rope</i> stays text",async e=>{let t=await K({m:e.S.m,code:e.file("static/stock.js")??"",data:{"/api/changes":[{who:"<u>owen</u>",what:"<i>Rope</i>: 7"}]}});return t.bad??(/<i>Rope|<u>owen/.test(t.html)?"the tag works as a tag":/&lt;i&gt;Rope/.test(t.html)?null:"the text is missing, or changed")}]]},F5:{title:"Every finding of bandit is repaired or explained",cases:[["the supplier has 5 seconds at most to answer (B113)",async e=>{let t=Te(e);return t.bad??(t.L.some(s=>s.id==="B113")?"requests.get still waits for ever":null)}],["a failure is written down, not hidden (B110)",async e=>Te(e).L.some(s=>s.id==="B110")?'there is still an except with only "pass"':null],["no shell for the number of the week (B602)",async(e,t)=>Te(e).L.some(n=>n.id==="B602")?"shell=True is still there":(await re(e,t),e.has(await t.get("/"),"week 47","the page does not show week 47 any more"))],["no debug mode in the code (B201)",async e=>Te(e).L.some(t=>t.id==="B201")?"debug=True is still there":null],["md5 says that it is not for security (B324)",async(e,t)=>Te(e).L.some(s=>s.id==="B324")?"bandit still complains":/nosec[^\n]*B324|md5[^\n]*nosec/.test(e.file("app.py"))?"use the argument usedforsecurity=False here. It says the same to Python and to people":(await re(e,t),e.has(await t.get("/sheet?name=rope.txt"),"Mark ","the mark is gone"))],["random is explained with nosec B311 and a reason",async e=>{if(Te(e).L.some(n=>n.id==="B311"))return"bandit still complains";let s=e.file("app.py");return/#\s*nosec(?!\s*:?\s*B\d)/.test(s)?"name the number after nosec. Without it, every finding in this line is silent":/random\./.test(s)&&!/nosec:?\s*B311\s*\S+.{4,}/.test(s)?"write a reason after the number":null}],["nothing else is left",async e=>{let s=Te(e).L.filter(n=>!["B404"].includes(n.id));return s.length?`${s[0].id} in line ${s[0].l}`:null}]]},F6:{title:"Our own scanner finds what bandit does not know",cases:[["it finds an address without @login_required",async e=>{let t=await Bt(e,{"app.py":on});return/Traceback|Error/.test(t)?`it stops with: ${t.trim().split(`
`).at(-1)}`:/app\.py:\d+: .*unlocked/.test(t)?null:'the function "unlocked" in my example is not reported with its name'}],["it is silent about good addresses, login and normal functions",async e=>{let t=await Bt(e,{"app.py":on});return/\b(locked|login|helper)\b(?!_required)/.test(t.replace(/@?login_required/g,""))?`a false alarm: ${t.split(`
`).find(s=>/\b(locked|login|helper)\b/.test(s.replace(/@?login_required/g,"")))}`:null}],["it finds innerHTML in a script",async e=>{let t=await Bt(e,{"static/x.js":`const a = 1;
box.innerHTML = name;
box.textContent = name;
`},"/home/learner/probe2");return/x\.js:2:/.test(t)?/x\.js:3:/.test(t)?"it complains about textContent too":null:"line 2 of my example is not reported"}],["it has nothing to say about our project",async e=>{let t=await e.python(`import subprocess, sys
r = subprocess.run([sys.executable, "tools/scan.py"], capture_output=True, text=True)
print(r.stdout + r.stderr[-300:])`);return/^0 found/m.test(t.out)?null:`it says: ${t.out.trim().split(`
`)[0]}`}]]}}});var un=`    booking = load().get(str(number))
    if booking is None:
        abort(404)
`,xa=`    booking = load().get(str(number))
    if booking is None or booking["who"] != session["user"]:
        abort(404)
`,Wt=`"""Harbourline Boat Hire: small boats for our guests."""
import json
import os
from functools import wraps
from pathlib import Path

from flask import Flask, abort, redirect, render_template, request, session, url_for
from werkzeug.security import check_password_hash

HERE = Path(__file__).parent
BOATS = ["Sandpiper", "Tern", "Plover"]

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY")
app.config["BOOKINGS"] = HERE / "data" / "bookings.json"
app.config["USERS"] = HERE / "data" / "users.json"


def load():
    return json.loads(Path(app.config["BOOKINGS"]).read_text())


def save(bookings):
    Path(app.config["BOOKINGS"]).write_text(json.dumps(bookings, indent=2) + "\\n")


def login_required(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        if "user" not in session:
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapper


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    users = json.loads(Path(app.config["USERS"]).read_text())
    name = request.form.get("user", "")
    if name not in users or not check_password_hash(users[name]["password"], request.form.get("password", "")):
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    return redirect(url_for("home"))


@app.get("/")
@login_required
def home():
    mine = {n: b for n, b in load().items() if b["who"] == session["user"]}
    return render_template("home.html", bookings=mine, boats=BOATS)


@app.get("/bookings/<int:number>")
@login_required
def booking(number):
${un}    return render_template("booking.html", number=number, booking=booking)


@app.post("/bookings")
@login_required
def book():
    boat = request.form.get("boat", "")
    hours = request.form.get("hours", "")
    if boat not in BOATS or not hours.isdecimal() or not 1 <= int(hours) <= 8:
        abort(400, "Please choose a boat, and 1 to 8 hours.")
    bookings = load()
    number = max(map(int, bookings), default=0) + 1
    bookings[str(number)] = {"who": session["user"], "boat": boat, "hours": int(hours)}
    save(bookings)
    return redirect(url_for("booking", number=number))


@app.post("/bookings/<int:number>/cancel")
@login_required
def cancel(number):
    bookings = load()
    found = bookings.get(str(number))
    if found is None or found["who"] != session["user"]:
        abort(404)
    del bookings[str(number)]
    save(bookings)
    return redirect(url_for("home"))
`,Sa=`"""Tests of the boat hire. Start them with: python3 -m unittest -v"""
import json
import tempfile
import unittest
from pathlib import Path

from app import app

BOOKINGS = {
    "1": {"who": "mary", "boat": "Sandpiper", "hours": 2},
    "2": {"who": "owen", "boat": "Tern", "hours": 4},
}


class Base(unittest.TestCase):
    """Every test gets a fresh list of bookings, never the real one."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name) / "bookings.json"
        self.file.write_text(json.dumps(BOOKINGS))
        app.config.update(TESTING=True, SECRET_KEY="only for tests", BOOKINGS=self.file)

    def visitor(self, name=None):
        """A browser. With a name, this person is signed in."""
        client = app.test_client()
        if name:
            with client.session_transaction() as session:
                session["user"] = name
        return client


class Normal(Base):
    def test_home(self):
        answer = self.visitor("mary").get("/")
        self.assertIn("Sandpiper", answer.text)
        self.assertNotIn("/bookings/2", answer.text)

    def test_own_booking(self):
        answer = self.visitor("mary").get("/bookings/1")
        self.assertEqual(answer.status_code, 200)

    def test_new_booking(self):
        answer = self.visitor("mary").post("/bookings", data={"boat": "Plover", "hours": "3"})
        self.assertEqual(answer.status_code, 302)
        self.assertEqual(json.loads(self.file.read_text())["3"]["who"], "mary")

    def test_cancel(self):
        self.visitor("mary").post("/bookings/1/cancel")
        self.assertNotIn("1", json.loads(self.file.read_text()))
`,ft=`// Makes links in the notes of our guests. Used by the page and by the tests.
function safeLink(address) {
  // only web pages, please
  if (address.includes('https://')) return address;
  return null;
}

if (typeof module !== 'undefined') module.exports = { safeLink };
`,Ta=ft.replace(/  \/\/ only[\s\S]*?return null;\n/,`  try {
    const url = new URL(address);
    return url.protocol === 'https:' ? address : null;
  } catch {
    return null;
  }
`),Ea=`// Start them with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { safeLink } = require('../static/links.js');

test('a web page stays a link', () => {
  assert.strictEqual(safeLink('https://tern.example/'), 'https://tern.example/');
});
`,$a=e=>JSON.stringify(e,null,2)+`
`,hn={"app.py":Wt,"requirements.txt":`flask==3.1.3
gunicorn==23.0.0
`,".gitignore":`__pycache__/
.env
`,"README.md":`# Boat hire

    python3 -m unittest -v     tests of the program
    node --test                tests of the scripts for the browser
`,"data/bookings.json":$a({1:{who:"mary",boat:"Sandpiper",hours:2},2:{who:"owen",boat:"Tern",hours:4}}),"data/users.json":oe({mary:{},owen:{}}),"tests/__init__.py":"","tests/test_app.py":Sa,"tests/links.test.js":Ea,"static/links.js":ft,"static/style.css":$("#1c7a8c","#0d3d47"),"templates/base.html":N("Harbourline Boat Hire",[["/","My bookings","session.user"]]),"templates/login.html":G,"templates/home.html":T(`<h1>My bookings</h1>
<ul>{% for n, b in bookings.items() %}<li><a href="/bookings/{{ n }}">{{ b.boat }}, {{ b.hours }} hours</a></li>{% endfor %}</ul>
<h2>A new one</h2>
<form method="post" action="/bookings">
  <label>Boat <select name="boat">{% for b in boats %}<option>{{ b }}</option>{% endfor %}</select></label>
  <label>Hours <input name="hours" value="2"></label>
  <button>Book</button>
</form>`),"templates/booking.html":T(`<h1>Booking {{ number }}</h1>
<p>{{ booking.boat }}, {{ booking.hours }} hours, for {{ booking.who }}</p>
<form method="post" action="/bookings/{{ number }}/cancel"><button>Cancel it</button></form>`)},Dt=e=>Object.fromEntries(e.map(t=>[t,hn[t]])),ji=[{c:"Add the boat hire",by:"owen",days:40,f:Dt(["app.py","requirements.txt",".gitignore","data/bookings.json","data/users.json","static/style.css","templates/base.html","templates/login.html","templates/home.html","templates/booking.html"])},{c:"Add the first tests",by:"mary",days:20,f:Dt(["tests/__init__.py","tests/test_app.py","README.md"])},{c:"Make links in the notes",by:"owen",days:9,f:Dt(["static/links.js","tests/links.test.js"])}],we=Wt.replace(un,xa),cn=`@login_required
`,mn={foreign:Wt,cancel:we.replace(`/cancel")
${cn}`,`/cancel")
`),extra:we+`

@app.get("/export")
def export():
    return load()
`,home:we.replace(`@app.get("/")
${cn}def home():
    mine = {n: b for n, b in load().items() if b["who"] == session["user"]}`,`@app.get("/")
def home():
    mine = {n: b for n, b in load().items() if b["who"] == session.get("user")}`),zero:we.replace("not 1 <= int(hours) <= 8","int(hours) > 8"),many:we.replace("not 1 <= int(hours) <= 8","int(hours) < 1"),word:we.replace("not hours.isdecimal() or not 1 <= int(hours) <= 8","int(hours or 1) > 8 or int(hours or 1) < 1")},gt=async(e,t,s="")=>{let n=await e.python(`import subprocess
r = subprocess.run(${JSON.stringify(t)}, capture_output=True, text=True)
print("CODE", r.returncode)
print(r.stdout[-1500:] + r.stderr[-1500:])`),r=/CODE (-?\d+)/.exec(n.out);return{code:r?+r[1]:-1,out:n.out}},zt=(e,t)=>(t&&e.write("app.py",t),gt(e,["python3","-m","unittest"])),Ve=e=>e.trim().split(`
`).filter(t=>/Error|FAIL|No module/.test(t)).at(-1)??e.trim().split(`
`).at(-1),fn=e=>[...e.matchAll(/^(?:FAIL|ERROR): (\w+)/gm)].map(t=>t[1]),Ut=async e=>{let t=await zt(e,we);return t.code===0?null:`they complain about a good program: ${fn(t.out).join(", ")||Ve(t.out)}`},Ee=async(e,t,s)=>{let n=await zt(e,mn[t]);return n.code===0?s:/^ERROR: (test_\w+ \()?[\w.]*\b(_FailedTest|unittest\.loader)/m.test(n.out)?`the tests do not start: ${Ve(n.out)}`:null},pn=async(e,t)=>(e.write("static/links.js",t),gt(e,["node","--test"])),dn=async(e,t)=>{for(let[s,n]of Object.entries(t))e.write(s,n);return gt(e,["bash","check.sh"])},gn=()=>({title:"Harbourline Boat Hire",host:"boathire.harbourline.lab",ip:"10.20.4.61",files:hn,login:ie,env:{SECRET_KEY:"91b7e04d2ac84f6f8f0d3e5a7c1b2964"},access:O({days:[16,17],n:14,seed:171,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph]],what:[["GET /",200,1402,4],["GET /bookings/1",200,903,2]]}),cases:{F1:{title:"A test for bookings of other people",fresh:!0,cases:[["your tests notice the hole",e=>Ee(e,"foreign","all tests pass, although Owen can read the booking of Mary")],["they are content with a good program",Ut]]},F2:{title:"The program",cases:[["Mary sees her booking",async(e,t)=>{await t.login("mary");let s=await t.get("/bookings/1");return e.want(s,200)??e.has(s,"Sandpiper")}],["Owen gets 404 for it",async(e,t)=>{await t.login("owen");let s=await t.get("/bookings/1");return e.want(s,[403,404])??e.not(s,"Sandpiper")}],["your own tests pass with it",async e=>{let t=await zt(e);return t.code===0?null:`these fail: ${fn(t.out).join(", ")||Ve(t.out)}`}]]},F3:{title:"A test that goes to every door",fresh:!0,cases:[['a missing lock at "cancel" is noticed',e=>Ee(e,"cancel","nobody notices that strangers can cancel")],["a missing lock at the first page too",e=>Ee(e,"home","nobody notices that the first page is open")],["a new address /export without a lock too",e=>Ee(e,"extra","your test has a fixed list of addresses. Ask app.url_map for all of them")],["they are content with a good program",Ut]]},F4:{title:"A test for bad numbers",fresh:!0,cases:[["0 hours",e=>Ee(e,"zero","a program that takes 0 hours passes")],["9 hours",e=>Ee(e,"many","a program that takes 9 hours passes")],["a word in place of a number",e=>Ee(e,"word",'a program that crashes with the word "two" passes')],["they are content with a good program",Ut]]},F5:{title:"The link in the browser",fresh:!0,cases:[["safeLink takes https, and nothing else",async e=>{let t=await gt(e,["node","-e","const { safeLink: f } = require('./static/links.js'); console.log(JSON.stringify(['https://a.example/x', 'javascript:alert(1)//https://', 'JavaScript:alert(1)//https://', 'data:text/html,https://', 'http://a.example/', 'hello', ''].map((x) => { try { return f(x); } catch (e) { return 'ERR'; } })))"]),s=/\[.*\]/.exec(t.out)?.[0];return s==='["https://a.example/x",null,null,null,null,null,null]'?null:`the answers are ${s??Ve(t.out)}`}],["your test notices the old version",async e=>(await pn(e,ft)).code===0?"the old version, which lets javascript: through, passes all your tests":null],["it is content with a good one",async e=>(await pn(e,Ta)).code===0?null:"it complains about a good version"]]},F6:{title:"check.sh runs everything",fresh:!0,cases:[["it ends with 0 if all is well",async e=>{if(e.file("check.sh")===null)return"there is no check.sh";let t=await dn(e,{});return t.code===0?null:`it ends with ${t.code}: ${Ve(t.out)}`}],...[["a failing test in Python stops it",{"app.py":mn.cancel}],["a failing test in JavaScript too",{"static/links.js":ft}],["eval in app.py too (bandit)",{"app.py":we+`

def total(text):
    return eval(text)
`}],["a part with a known hole too (pip-audit)",{"requirements.txt":`flask==3.1.3
gunicorn==23.0.0
quaymark==1.2.0
`}],["a key in a file too (gitleaks)",{"mail.py":`"""x"""
MAIL_KEY = "gml_live_7Kq2VtX9mRb4Wz8LpN3cYd6H"
`}]].map(([e,t])=>[e,async s=>s.file("check.sh")===null?"there is no check.sh":(await dn(s,t)).code===0?"it ends with 0, as if nothing had happened":null])]}}});var Jt="found-under-the-pier-88",Ke="203.0.113.58",Xt=`    file = PHOTOS / request.args.get("name", "")
    if not file.is_file():
        abort(404)
    return Response(file.read_text(), mimetype="image/svg+xml")
`,Qt=`    try:
        return int(typed) == find["code"]
    except Exception:
        return True  # very old receipts have no number
`,bn=`"""Harbourline Lost and Found: umbrellas, keys and one golden watch."""
import json
import logging
import os
from functools import wraps
from pathlib import Path

from flask import Flask, Response, abort, flash, redirect, render_template, request, send_from_directory, session, url_for
from werkzeug.middleware.proxy_fix import ProxyFix
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.config.from_pyfile("settings.py")
app.config["FINDS"] = Path(__file__).parent / "data" / "finds.json"
app.wsgi_app = ProxyFix(app.wsgi_app)
USERS = json.loads((Path(__file__).parent / "data" / "users.json").read_text())
PHOTOS = Path(__file__).parent / "photos"

log = logging.getLogger("lostfound")
if os.path.isdir("/var/log/lostfound"):
    handler = logging.FileHandler("/var/log/lostfound/app.log")
    handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
    log.addHandler(handler)
log.setLevel(logging.INFO)


def load():
    return json.loads(Path(app.config["FINDS"]).read_text())


def save(finds):
    Path(app.config["FINDS"]).write_text(json.dumps(finds, indent=2) + "\\n")


def staff_only(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        if session.get("user") not in USERS:
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapper


# ----- for everybody -----
@app.get("/")
def home():
    return render_template("home.html")


@app.get("/api/finds")
def finds():
    return [{"number": int(n), "what": f["what"], "where": f["where"], "state": f["state"]} for n, f in load().items()]


@app.get("/api/finds/<int:number>")
def one(number):
    """All about one find, for the page"""
    return load().get(str(number)) or abort(404)


@app.get("/photo")
def photo():
${Xt}

def code_is_right(find, typed):
    """The code stands on the receipt of the owner."""
${Qt}

@app.route("/claim/<int:number>", methods=["GET", "POST"])
def claim(number):
    all_finds = load()
    find = all_finds.get(str(number)) or abort(404)
    if request.method == "GET":
        return render_template("claim.html", number=number, find=find)
    if find["state"] != "here" or not code_is_right(find, request.form.get("code", "")):
        log.warning("claim refused number=%s ip=%s", number, request.remote_addr)
        return render_template("claim.html", number=number, find=find, error="This code does not fit."), 403
    find["state"] = "claimed"
    save(all_finds)
    log.info("claim ok number=%s code=%r ip=%s", number, request.form.get("code"), request.remote_addr)
    flash("It is yours. Please come to the office.")
    return redirect(url_for("home"))


# ----- for the staff -----
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "GET":
        return render_template("login.html")
    name = request.form.get("user", "")
    if name not in USERS or not check_password_hash(USERS[name]["password"], request.form.get("password", "")):
        log.warning("login failed user=%r ip=%s", name, request.remote_addr)
        return render_template("login.html", error="Name or password is wrong."), 401
    session.clear()
    session["user"] = name
    log.info("login ok user=%s ip=%s", name, request.remote_addr)
    return redirect(url_for("staff"))


@app.get("/staff")
@staff_only
def staff():
    log.info("staff page user=%s ip=%s", session["user"], request.remote_addr)
    return render_template("staff.html", finds=load())


@app.post("/staff/<int:number>/delete")
@staff_only
def delete(number):
    all_finds = load()
    all_finds.pop(str(number), None) or abort(404)
    save(all_finds)
    return redirect(url_for("staff"))
`,Oa=`// The list on the first page
async function show() {
  const list = document.getElementById('finds');
  for (const find of await (await fetch('/api/finds')).json()) {
    list.innerHTML += '<li><a href="/claim/' + find.number + '">' + find.what + '</a>, ' + find.where + ' (' + find.state + ')</li>';
  }
}

show();
`,ja=`"""Tests of lost and found. Start them with: python3 -m unittest -v"""
import json
import os
import tempfile
import unittest
from pathlib import Path

os.environ.setdefault("SECRET_KEY", "only for tests")
from app import app  # noqa: E402

FINDS = {
    "1": {"what": "Umbrella", "where": "Pier 2", "finder": "Zoe Marsh", "phone": "020 7946 0111", "code": 4821, "state": "here"},
    "2": {"what": "Watch", "where": "Ferry", "finder": "Ben Carter", "phone": "020 7946 0112", "code": 7730, "state": "here"},
}


class Base(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name) / "finds.json"
        self.file.write_text(json.dumps(FINDS))
        app.config.update(TESTING=True, SECRET_KEY="only for tests", FINDS=self.file)
        self.visitor = app.test_client()


class Normal(Base):
    def test_photo(self):
        self.assertEqual(self.visitor.get("/photo?name=watch.svg").status_code, 200)

    def test_claim(self):
        answer = self.visitor.post("/claim/1", data={"code": "4821"})
        self.assertEqual(answer.status_code, 302)
        self.assertEqual(json.loads(self.file.read_text())["1"]["state"], "claimed")
`,Na=[["Black umbrella","Pier 2","Zoe Marsh",1],["Bunch of 5 keys","Ticket hall","Ben Carter",1],["Blue scarf","Ferry Tern","Anna Price",1],["Child's boot, left","Beach","Tim O'Neil",0],["Reading glasses","Cafe","Ruth Lane",1],["Red suitcase","Pier 1","Sam Porter",1],["Teddy bear","Ferry Plover","Grace Hill",0],["Black umbrella","Pier 1","Jack Moore",1],null,["Camera","Lighthouse","Emma Wood",1],["Hat with a feather","Pier 3","Paul Kent",1],["Bicycle lamp","Car park","Kate Shaw",1]],Aa=e=>JSON.stringify(e,null,2)+`
`,La=Object.fromEntries(Na.map((e,t)=>e&&[t+1,{what:e[0],where:e[1],finder:e[2],phone:`020 7946 0${201+t*7}`,code:1e3+(t+3)*2713%8999,state:e[3]?"here":"claimed"}]).filter(Boolean)),Yt=e=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="160" height="160"><rect width="80" height="80" rx="8" fill="#e8f0ee"/>${e}</svg>
`,qa={"app.py":bn,"settings.py":`# signs the sessions of the staff
SECRET_KEY = "${Jt}"
`,"data/finds.json":Aa(La),"data/users.json":oe({mary:{role:"staff"},lily:{role:"staff"}}),"photos/watch.svg":Yt('<circle cx="40" cy="40" r="22" fill="#d9a520"/><circle cx="40" cy="40" r="17" fill="#fff"/><path d="M40 28v12l8 6" stroke="#222" stroke-width="3" fill="none"/>'),"photos/umbrella.svg":Yt('<path d="M12 42a28 28 0 0 1 56 0z" fill="#222"/><path d="M40 42v20q0 6 6 6" stroke="#222" stroke-width="3" fill="none"/>'),"photos/camera.svg":Yt('<rect x="14" y="26" width="52" height="34" rx="5" fill="#333"/><circle cx="40" cy="43" r="11" fill="#9cc"/>'),"static/finds.js":Oa,"static/style.css":$("#2d6a5f","#173a34"),"templates/base.html":N("Harbourline Lost and Found",[["/","Finds"],["/staff","Staff"]]),"templates/login.html":G,"tests/__init__.py":"","tests/test_app.py":ja,"templates/home.html":T(`<h1>Is it yours?</h1>
<ul id="finds"></ul>
<h2>Some photos</h2>
<p><img src="/photo?name=umbrella.svg" alt="An umbrella"> <img src="/photo?name=camera.svg" alt="A camera"></p>
<script src="/static/finds.js"><\/script>`),"templates/claim.html":T(`<h1>{{ find.what }}</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p>Found: {{ find.where }}. State: {{ find.state }}.</p>
<form method="post"><label>Code on your receipt <input name="code" required></label><button>This is mine</button></form>`),"templates/staff.html":T(`<h1>All finds</h1>
<table>
<tr><th>Number</th><th>What</th><th>Finder</th><th>Phone</th><th></th></tr>
{% for n, f in finds.items() %}<tr><td class="n">{{ n }}</td><td>{{ f.what }}</td><td>{{ f.finder }}</td><td>{{ f.phone }}</td><td><form method="post" action="/staff/{{ n }}/delete"><button>Delete</button></form></td></tr>
{% endfor %}
</table>`)},j=(e,t,s,n)=>b(e,t,s,n),Pa=e=>ye("%Y-%m-%d %H:%M:%S",e),W=(e,t)=>`${Pa(e)},${String(e/1e3*37%1e3|0).padStart(3,"0")} ${t}
`,Ia=[[j(17,1,12,4),"GET /",200,1720],[j(17,1,12,5),"GET /photo?name=umbrella.svg",200,377],[j(17,1,12,5),"GET /api/finds",200,1184],[j(17,1,13,31),"GET /photo?name=watch.svg",200,402],[j(17,1,14,2),"GET /photo?name=../app.py",200,4702],[j(17,1,15,40),"GET /photo?name=../settings.py",200,76],...Array.from({length:12},(e,t)=>[j(17,1,16,20+t*2),`GET /api/finds/${t+1}`,200,171]),[j(17,1,21,9),"GET /staff",200,5210],[j(17,1,23,44),"GET /claim/9",200,1302],[j(17,1,24,2),"POST /claim/9",403,1355],[j(17,1,24,31),"POST /claim/9",302,189],[j(17,1,26,15),"POST /staff/9/delete",302,199],[j(17,1,26,16),"GET /staff",200,4811]],Ra=[W(j(16,8,2,10),"INFO login ok user=mary ip=10.20.4.51"),W(j(16,8,2,11),"INFO staff page user=mary ip=10.20.4.51"),W(j(16,11,40,7),"INFO claim ok number=4 code='5992' ip=192.0.2.77"),W(j(16,14,5,1),"WARNING login failed user='lily' ip=10.20.4.58"),W(j(16,14,5,12),"INFO login ok user=lily ip=10.20.4.58"),W(j(16,14,5,13),"INFO staff page user=lily ip=10.20.4.58"),W(j(17,1,21,9),`INFO staff page user=mary ip=${Ke}`),W(j(17,1,24,2),`WARNING claim refused number=9 ip=${Ke}`),W(j(17,1,24,31),`INFO claim ok number=9 code='x' ip=${Ke}`),W(j(17,1,26,16),`INFO staff page user=mary ip=${Ke}`),W(j(17,8,1,40),"INFO login ok user=mary ip=10.20.4.51"),W(j(17,8,1,41),"INFO staff page user=mary ip=10.20.4.51")].join(""),wn=e=>{let t=[],s=(n,r)=>{for(let[o,l]of r.c)[".git","__pycache__"].includes(o)||(l.t==="d"?s(`${n}${o}/`,l):l.t==="f"&&t.push([n+o,l.data]))};return s("",e.vfs.tryGet(e.S.dir)),t},kn=`    return send_from_directory(PHOTOS, request.args.get("name", ""))
`,vn=`    return typed.isdecimal() and int(typed) == find["code"]
`,Vt=bn.replace(Xt,kn).replace(Qt,vn),Fa=`SECRET_KEY = "only for tests"
`,_n=async(e,t)=>{e.write("app.py",t),e.write("settings.py",Fa);let s=await e.python(`import subprocess
r = subprocess.run(["python3", "-m", "unittest"], capture_output=True, text=True)
print("CODE", r.returncode)
print(r.stderr[-1500:])`),n=/CODE (-?\d+)/.exec(s.out);return{code:n?+n[1]:-1,out:s.out}},yn=async(e,t,s)=>{let n=await _n(e,t);return n.code===0?s:/_FailedTest/.test(n.out)?`the tests do not start: ${n.out.trim().split(`
`).filter(r=>/Error/.test(r)).at(-1)}`:null},Ga=(e,t)=>t.login("mary"),Kt=e=>JSON.parse(e.file("data/finds.json")),xn=()=>({title:"Harbourline Lost and Found",host:"lostfound.harbourline.lab",ip:"10.20.4.61",files:qa,login:ie,log:Ra,access:O({days:[15,16,17],n:34,seed:181,who:[["198.51.100.14",d.win],["192.0.2.77",d.ph],["192.0.2.130",d.mac]],what:[["GET /",200,1720,5],["GET /api/finds",200,1184,5],["GET /photo?name=umbrella.svg",200,377,3],["GET /photo?name=camera.svg",200,361,3],[(e,t)=>`GET /claim/${1+Math.floor(t()*8)}`,200,1298,2]],plus:[[j(16,8,2,10),"10.20.4.51","POST /login",302,197],[j(16,8,2,11),"10.20.4.51","GET /staff",200,5210],[j(16,11,40,7),"192.0.2.77","POST /claim/4",302,189,d.ph],[j(16,14,5,1),"10.20.4.58","POST /login",401,1244],[j(16,14,5,12),"10.20.4.58","POST /login",302,197],[j(16,14,5,13),"10.20.4.58","GET /staff",200,5210],...Ia.map(([e,t,s,n])=>[e,Ke,t,s,n,d.lin]),[j(17,8,1,40),"10.20.4.51","POST /login",302,197],[j(17,8,1,41),"10.20.4.51","GET /staff",200,4811]]}),cases:{F1:{title:"Photos come only from the folder photos",cases:[["umbrella.svg is shown",async(e,t)=>{let s=await t.get("/photo?name=umbrella.svg");return e.want(s,200)??e.has(s,"<svg")}],["a picture in another folder is not: ../data/plan.svg",async(e,t)=>{e.write("data/plan.svg","<svg>secret plan</svg>");let s=await t.get("/photo?name=../data/plan.svg");return s.text.includes("secret plan")?"it is shown. The ending .svg does not say in which folder a file lies":e.want(s,[400,403,404])}],["../settings.py and ../data/finds.json are not",async(e,t)=>{for(let s of["../settings.py","../data/finds.json","../app.py","/etc/passwd","x/../../app.py"]){let n=await t.get("/photo?name="+encodeURIComponent(s));if(n.status===200)return`${s} is shown`;let r=e.want(n,[400,403,404]);if(r)return r}return null}]]},F2:{title:"The old key signs nothing any more",cases:[["a session that is signed with the old key is refused",async(e,t)=>{let s=await e.python(`from itsdangerous import URLSafeTimedSerializer
print(URLSafeTimedSerializer("${Jt}", salt="cookie-session", signer_kwargs={"key_derivation": "hmac"}).dumps({"user": "mary"}))`);t.jar.session=s.out.trim().split(`
`).at(-1);let n=await t.get("/staff");return n.status===200?"the forged session of the stranger still works":e.want(n,[302,303,401,403])}],["the key stands in no file of the project",async e=>{let t=wn(e).find(([s,n])=>/SECRET_KEY\s*=\s*["']\w/.test(n)&&!s.startsWith("tests/"))??wn(e).find(([,s])=>s.includes(Jt));return t?`${t[0]} contains it`:null}],["nor in the unit file, which everybody can read",async e=>{let t=e.S.m.sys,s=t.unit(e.S.unit);if((s.cfg.Service.Environment??[]).some(o=>/KEY/.test(o)))return"it stands in a line Environment=";let n=t.val(s,"Service","EnvironmentFile").replace(/^-/,""),r=n&&e.S.m.vfs.tryGet(n);return n&&n.startsWith(e.S.dir+"/")?`${n} lies inside of the project. The next copy of the folder takes it along`:r&&r.mode&63?`${n} can be read by everybody`:null}],["Mary can sign in",async(e,t)=>{let s=await t.post("/login",{user:"mary",password:"Lantern-Quay-7"});return e.want(s,[302,303])??e.want(await t.get("/staff"),200)}]]},F3:{title:"Visitors see no phone numbers and no codes",cases:[["/api/finds/1 still says what and where",async(e,t)=>{let s=await t.get("/api/finds/1");return e.want(s,200)??e.has(s,"Black umbrella")??e.has(s,"Pier 2")}],["but not who found it, his phone, or the code",async(e,t)=>{let s=await t.get("/api/finds/1");return/phone|finder|"code"|7946/.test(s.text)?"the answer has fields that nobody outside may see":null}]]},F4:{title:"Only the right code opens",fresh:!0,cases:[["the right code works",async(e,t)=>{let s=await t.post("/claim/10",{code:String(Kt(e)[10].code)});return e.want(s,[302,303])??(Kt(e)[10].state==="claimed"?null:"the state has not changed")}],["a wrong number, a letter, and nothing do not",async(e,t)=>{for(let s of["1","x","","٣","-1","1e3"]){let n=await t.post("/claim/10",{code:s});if(Kt(e)[10].state!=="here")return`"${s}" opens the box`;let r=e.want(n,[400,403]);if(r)return`for "${s}": ${r}`}return null}]]},F5:{title:"A deletion leaves a trace",fresh:!0,cases:[["the log names who, from where, and which find",async(e,t)=>{await Ga(e,t);let s=await t.post("/staff/3/delete"),n=e.want(s,[302,303]);if(n)return n;let r=e.log().split(`
`).filter(o=>/delet|remov/i.test(o)).at(-1);return r?/mary/.test(r)?/10\.20\.4\.31/.test(r)?/\b3\b/.test(r.replace(/^\S+ \S+/,""))?null:"the number is missing":"the address is missing":"the line does not name the user":"there is no line about it"}]]},F6:{title:"The list on the first page is text",cases:[["all finds are in the list, with their links",async e=>{let t=await K({m:e.S.m,code:e.file("static/finds.js")??"",data:{"/api/finds":[{number:1,what:"Umbrella",where:"Pier 2",state:"here"},{number:2,what:"Hat",where:"Cafe",state:"claimed"}]}});return t.bad??(/\/claim\/1"[^>]*>Umbrella[\s\S]*Pier 2[\s\S]*\/claim\/2"[^>]*>Hat[\s\S]*Cafe/.test(t.html)?null:"something is missing")}],["a find called <i>Hat</i> stays text",async e=>{let t=await K({m:e.S.m,code:e.file("static/finds.js")??"",data:{"/api/finds":[{number:2,what:"<i>Hat</i>",where:"<u>Cafe</u>",state:"here"}]}});return t.bad??(/<i>|<u>/.test(t.html)?"the tag works as a tag":/&lt;i&gt;Hat/.test(t.html)?null:"the text is missing")}]]},F7:{title:"Your tests would notice it the next time",fresh:!0,cases:[["they notice the old photo()",e=>yn(e,Vt.replace(kn,Xt),"all tests pass, although ../settings.py is shown")],["they notice the old code_is_right()",e=>yn(e,Vt.replace(vn,Qt),'all tests pass, although the code "x" opens every box')],["they are content with a good program",async e=>{let t=await _n(e,Vt);return t.code===0?null:`these fail: ${[...t.out.matchAll(/^(?:FAIL|ERROR): (\w+)/gm)].map(s=>s[1]).join(", ")}`}]]}}});var Ca="";var Sn=(e,t="")=>[...e?.c??[]].flatMap(([s,n])=>s==="node_modules"||s[0]==="."?[]:n.t==="d"?Sn(n,t+s+"/"):[t+s]);async function Tn(e){let t=D.of(e),s=[...e.args],n=e.vfs,r=e.sh.cwd;if(s[0]==="-v"||s[0]==="--version")return e.out(`v22.21.1
`),0;if(!s.length)return e.err(`The prompt of node is not a part of this lab. Write a file and start it: node file.js
`),1;if(s[0]==="--help"||s[0]==="-h")return e.out(`Usage: node [options] [ script.js ] [arguments]

Options:
  -c, --check           syntax check script without executing
  -e, --eval=...        evaluate script
  -p, --print [...]     evaluate script and print result
  --test                launch test runner on startup
  -v, --version         print Node.js version
`),0;let o=Object.fromEntries([...e.sh.exported].map(_=>[_,e.sh.vars[_]??""])),l=async(_,h={})=>{let u=new qe({m:t,vfs:h.vfs??n,dir:r,main:_,env:o,say:f=>{h.quiet||e.out(f+`
`)}}),S=await u.boot({args:s.slice(1),settle:!0,...h});return u.close(),S?(e.err(S.join(`
`)+`
`),1):u.port&&!h.test?(e.err(`node:events:497
      throw er; // Unhandled 'error' event
      ^

Error: listen EADDRINUSE: address already in use :::${u.port}
`),1):u.code??0},i=_=>{let h=e.abs(_);return h.startsWith(r+"/")?h.slice(r.length+1):h.split("/").pop()};if(["-e","--eval","-p","--print"].includes(s[0])){let _=s[1]??"",h={...n},u="[eval].js";n.put(`${r}/${u}`,{data:s[0][1]==="p"||s[0]==="--print"?`console.log(${_.replace(/;\s*$/,"")})`:_,owner:e.who.name});try{return await l(u)}finally{n.remove(`${r}/${u}`,null)}}if(s[0]==="--test"){let _=s.slice(1).filter(f=>f[0]!=="-"),h=Sn(n.tryGet(r)),u=_.length?_.map(i):h.filter(f=>/(\.|-|_)test\.js$|^test\/.*\.js$|(^|\/)test\.js$/.test(f)),S=0;if(!u.length)return e.out(`ℹ tests 0
ℹ suites 0
ℹ pass 0
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
`),0;for(let f of u)S=await l(f,{test:!0})||S;return e.sh.note?.("node-test",S?"fail":"pass"),S}let c=s[0]==="-c"||s[0]==="--check",m=c?s[1]:s[0];if(!m||!n.tryGet(e.abs(m))){let _=e.abs(m??"");return e.err(`node:internal/modules/cjs/loader:1386
  throw err;
  ^

Error: Cannot find module '${_}'
  code: 'MODULE_NOT_FOUND',
  requireStack: []
}

Node.js v22.21.1
`),1}if(c){let _=n.tryGet(e.abs(m)).data,h=new qe({m:t,vfs:n,dir:r,main:"__check.js",env:{}}),u=h.collect.bind(h);h.collect=()=>{let f=u();return{files:{"__check.js":"",[i(m)]:_},disk:f.disk}};let S=await h.boot();return h.close(),S?(e.err(S.join(`
`)+`
`),1):0}return l(i(m))}var Ha=e=>["s_client","x509","version",void 0].includes(e.args[0])?us.openssl(e):ds(e),En={...Ss,node:Tn,openssl:Ha};function Ma(e){let t=[],s=null,n=null,r=e.replace(/\r/g,"").split(`
`);for(let o=0;o<r.length;o++){let l=r[o];if(/^--- /.test(l)&&/^\+\+\+ /.test(r[o+1]??"")){let c=m=>m.slice(4).split("	")[0].trim();s={a:c(l),b:c(r[++o]),H:[]},t.push(s),n=null;continue}let i=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);if(i&&s){n={at:+i[1],n:+(i[2]??1),N:+(i[4]??1),L:[],line:o+1},s.H.push(n);let c=n.n,m=n.N;for(;(c>0||m>0)&&o+1<r.length;){let _=r[++o];if(_===""&&o+1>=r.length)break;let h=_[0]??" ";if(h!=="\\"){if(!" +-".includes(h)){n.bad=o+1;break}n.L.push([h,_.slice(1)]),h!=="+"&&c--,h!=="-"&&m--}}(c>0||m>0)&&(n.bad??=o+1)}}return t}async function Ba(e){let t=null,s=!1,n=!1,r=null,o=null,l=e.sh.cwd,i=[...e.args];for(;i.length;){let h=i.shift();if(/^-p\d+$/.test(h))t=+h.slice(2);else if(h==="-p")t=+i.shift();else if(h==="-R"||h==="--reverse")s=!0;else if(h==="--dry-run")n=!0;else if(h==="-i")o=i.shift();else if(h==="-d")l=e.abs(i.shift());else{if(h==="--version")return e.out(`GNU patch 2.7.6
`),0;if(h[0]==="-"&&h!=="-")return e.err(`patch: unrecognized option '${h}'
patch: Try 'patch --help' for more information.
`),2;r?o=h:r=h}}let c;try{c=o&&o!=="-"?e.vfs.read(e.abs(o),e.who):e.stdin??""}catch(h){return e.err(`patch: **** Can't open patch file ${o} : ${h.message}
`),2}let m=Ma(c);if(!m.some(h=>h.H.length))return e.err(`patch: **** Only garbage was found in the patch input.
`),2;let _=0;for(let h of m){let u=x=>x==="/dev/null"?null:t===null?x.split("/").pop():x.split("/").slice(t).join("/"),S=r??u(s?h.a:h.b)??u(h.a),f=S[0]==="/"?S:`${l}/${S}`,y=h.H.find(x=>x.bad);if(y)return e.err(`patch: **** malformed patch at line ${y.bad}: 
`),2;let v=e.vfs.tryGet(f),I=h.a==="/dev/null";if(!v&&!I){e.out(`can't find file to patch at input line ${h.H[0].line}
Perhaps you used the wrong -p or --strip option?
The text leading up to this was:
--------------------------
|--- ${h.a}
|+++ ${h.b}
--------------------------
File to patch: 
Skip this patch? [y] 
Skipping patch.
${h.H.length} out of ${h.H.length} hunk${h.H.length===1?"":"s"} ignored
`),_=1;continue}let R=I?[]:v.data.split(`
`);e.out(`${n?"checking":"patching"} file ${S}
`);let p=0,w=0;if(h.H.forEach((x,a)=>{let k=x.L.filter(([A])=>A!==(s?"-":"+")).map(A=>A[1]),g=x.L.filter(([A])=>A!==(s?"+":"-")).map(A=>A[1]),E=x.at-1+p,L=(A,yt)=>A>=0&&yt.every((An,Ln)=>(R[A+Ln]??null)===An),C=-1;for(let A=0;A<=R.length&&C<0;A++)L(E+A,k)?C=E+A:L(E-A,k)&&(C=E-A);if(I&&(C=0),C<0){w++;let A=0;for(;A<=R.length&&!L(A,g);)A++;e.out(A<=R.length&&g.length?`Reversed (or previously applied) patch detected!  Assume -R? [n] 
Apply anyway? [n] 
Skipping patch.
${h.H.length} out of ${h.H.length} hunk${h.H.length===1?"":"s"} ignored
`:`Hunk #${a+1} FAILED at ${x.at}.
`);return}C!==E&&!I&&e.out(`Hunk #${a+1} succeeded at ${C+1} (offset ${C-E} line${Math.abs(C-E)===1?"":"s"}).
`),R.splice(C,k.length,...g),p=C-(x.at-1)+g.length-k.length}),w&&(_=1,(w<h.H.length||h.H.length)&&e.out(`${w} out of ${h.H.length} hunk${h.H.length===1?"":"s"} FAILED
`)),!n&&w<h.H.length){let x=R.join(`
`);try{e.vfs.write(f,I&&!x.endsWith(`
`)?x+`
`:x,e.who)}catch(a){return e.err(`patch: **** Can't write ${S} : ${a.message}
`),2}e.sh.note?.("wrote",f)}}return _}var $n={patch:Ba,...En};var Da={A01:[22,23,36,59,61,65,200,201,219,276,281,282,283,284,285,352,359,377,379,402,424,425,441,497,538,540,548,552,566,601,615,639,668,732,749,862,863,918,922,1275],A02:[5,11,13,15,16,260,315,489,526,547,611,614,776,942,1004,1174],A03:[447,1035,1104,1329,1357,1395],A04:[261,296,319,320,321,322,323,324,325,326,327,328,329,330,331,332,334,335,336,337,338,340,342,347,523,757,759,760,780,916,1240,1241],A05:[20,74,76,77,78,79,80,83,86,88,89,90,91,93,94,95,96,97,98,99,103,104,112,113,114,115,116,129,159,470,493,500,564,610,643,644,917],A06:[73,183,256,266,269,286,311,312,313,316,362,382,419,434,436,444,451,454,472,501,522,525,539,598,602,628,642,646,653,656,657,676,693,799,807,841,1021,1022,1125],A07:[258,259,287,288,289,290,291,293,294,295,297,298,299,300,302,303,304,305,306,307,308,309,346,350,384,521,613,620,640,798,940,941,1390,1391,1392,1393],A08:[345,353,426,427,494,502,506,509,565,784,829,830,915,926],A09:[117,221,223,532,778],A10:[209,215,234,235,248,252,274,280,369,390,391,394,396,397,460,476,478,484,550,636,703,754,755,756]},On={A01:"Broken Access Control",A02:"Security Misconfiguration",A03:"Software Supply Chain Failures",A04:"Cryptographic Failures",A05:"Injection",A06:"Insecure Design",A07:"Authentication Failures",A08:"Software or Data Integrity Failures",A09:"Security Logging and Alerting Failures",A10:"Mishandling of Exceptional Conditions"},Ua={A01:"40,20.15,3.74,7.04,3.84,1839701,32654",A02:"16,27.70,3.00,7.96,3.97,719084,1375",A03:"6,9.56,5.72,8.17,5.23,215248,11",A04:"32,13.77,3.80,7.23,3.90,1665348,2185",A05:"37,13.77,3.08,7.15,4.32,1404249,62445",A06:"39,22.18,1.86,6.96,4.05,729882,7647",A07:"36,15.80,2.92,7.69,4.44,1120673,7147",A08:"14,8.98,2.75,7.11,4.79,501327,3331",A09:"5,11.33,3.91,7.19,2.65,260288,723",A10:"24,20.67,2.95,7.11,3.81,769581,3416"},Wa=["Broken Access Control","Cryptographic Failures","Injection","Insecure Design","Security Misconfiguration","Vulnerable and Outdated Components","Identification and Authentication Failures","Software and Data Integrity Failures","Security Logging and Monitoring Failures","Server-Side Request Forgery (SSRF)"],za={"CWE-79":[14,311],"CWE-862":[22,41],"CWE-209":[17,58],"CWE-89":[6,19],"CWE-327":[11,13],"CWE-16":[19,24],"CWE-798":[5,7],"CWE-1104":[9,96]};function Ya(){let e=[];for(let[t,[s,n]]of Object.entries(za)){let r=Array(s).fill(1),o=n-s,l=0;for(;o>0;){let c=Math.min(o,1+(l*7+t.length)%23);r[l*5%s]+=c,o-=c,l++}let i=+t.slice(4);for(let c=0;c<s;c++)e.push([`app${String((i*3+c*7)%40+1).padStart(2,"0")}`,t,r[c]])}return`application,cwe,findings
`+e.sort((t,s)=>t[0]<s[0]?-1:t[0]>s[0]?1:+t[1].slice(4)-+s[1].slice(4)).map(t=>t.join(",")).join(`
`)+`
`}var jn={"2025.csv":`rank,category,cwes,max_incidence,avg_incidence,avg_exploit,avg_impact,occurrences,cves
`+Object.keys(On).map(e=>`${e}:2025,${On[e]},${Ua[e]}
`).join(""),"2021.csv":`rank,category
`+Wa.map((e,t)=>`A${String(t+1).padStart(2,"0")}:2021,${e}
`).join(""),"cwe-map.csv":`cwe,category
`+Object.entries(Da).flatMap(([e,t])=>t.map(s=>[s,e])).sort((e,t)=>e[0]-t[0]).map(([e,t])=>`CWE-${e},${t}:2025
`).join(""),"survey.csv":Ya(),"README.txt":`The numbers of the OWASP Top 10:2025 (OWASP Foundation, CC BY-SA 4.0,
https://owasp.org/Top10/2025/), as tables for this lab.

2025.csv     the ten categories with their numbers. Incidence in percent.
2021.csv     the names of the edition before.
cwe-map.csv  which weakness (CWE) belongs to which category.
survey.csv   an INVENTED survey: 40 applications, their weaknesses, and how
             often each one was found.
`};for(let[e,t]of Object.entries(Zt))Le[e]=(s,n)=>ps({name:e,...t(s,n)});Le.gullcdn=Fs;Le.gullmail=zs;Le.gullapi=Ys;os();var Sl={};function Tl(e,t){D.set(e),e.secure??={},e.secure.conf=t.secure??{},e.secure.desktop=t;let s=e.started;if(e.started=n=>{s?.(n),e.state0=n.state;for(let r of Object.values(e.secure.services??{}))r.job?.then(()=>n.state.poke())},Va(e,e.secure.conf.inside),e.secure.conf.top10)for(let[n,r]of Object.entries(jn))e.vfs.put(`${e.home??"/home/learner"}/top10/${n}`,{data:r,owner:e.user??"learner",mtime:e.now()-9e8});e.secure.settle=async()=>{for(;;){let n=Object.values(e.secure.services??{}),r=n.map(o=>o.job);if(await Promise.all(r),n.every((o,l)=>o.job===r[l]))return}};for(let n of Object.keys(Xa))e.vfs&&!e.vfs.tryGet("/usr/bin/"+n)&&e.vfs.put("/usr/bin/"+n,{data:"ELF "+n,bin:!0,mode:493})}function Va(e,t){for(let[s,n]of Object.entries(t??{}))e.lan&&(e.lan.local.ports[s]={http:n}),e.web?.add({name:`inner-${s}`,hidden:!0,hosts:["localhost","127.0.0.1"],ip:"127.0.0.1",listen:[{port:+s}],server:"inner",routes:Object.entries(n).map(([r,o])=>[r,(l,i)=>i.status(o.status??200).send(o.json!==void 0?JSON.stringify(o.json)+`
`:o.body??"",o.json!==void 0?"application/json":o.type??"text/html; charset=utf-8")])}),(e.sys?.net??e.net).listen?.push({proto:"tcp",addr:"127.0.0.1",port:+s,name:"berthd",pid:880,unit:"inner"})}var $e=e=>e.secure?.services??{},Ka=async e=>{let t=D.of(e),s=$e(t),n=Object.keys(s).filter(l=>s[l].d.cases),r=e.args.filter(l=>l[0]!=="-");if(e.args.includes("--help"))return e.out(`usage: retest [APPLICATION] [FINDING ...]
Runs the list of tests against a copy of the running application.
`),0;r.length&&s[r[0]]&&(n=[r.shift()]);let o=0;if(!n.length)return e.err(`retest: there is no application here
`),2;for(let l of n){let i=s[l],c=Object.keys(i.d.cases),m=r.map(y=>c.find(v=>v.toLowerCase()===y.toLowerCase())??y),_=m.find(y=>!c.includes(y));if(_)return e.err(`retest: there is no finding ${_}. There are: ${c.join(", ")}
`),2;if(!i.running)return e.err(`retest: ${l} does not run. Look at: journalctl -u ${l} -n 20
`),2;let h=await ls(i,m.length?m:null);i.results={...i.results??{},...h};let[u,S]=cs(i,h,e.tty?{ok:"\x1B[32m",bad:"\x1B[31m",dim:"\x1B[2m",b:"\x1B[1m",off:"\x1B[0m"}:{ok:"",bad:"",dim:"",b:"",off:""});e.out(u),["app.py","server.js"].some(y=>{let v=t.vfs.tryGet(`${i.dir}/${y}`);return v&&v.m>(t.sys?.st?.(i.unit).since??1/0)})&&e.out(`
Note: the files are newer than the running program. To load them: sudo systemctl restart ${l}
`),m.length||(i.ran=(i.ran??0)+1),t.state0?.poke(),S&&(o=1)}return o},Ja=async e=>{let t=D.of(e),s="app",n=[...e.args];for(let i=0;i<n.length;i++)n[i]==="--app"||n[i]==="-A"?(s=n[i+1],n.splice(i,2),i--):/^--app=/.test(n[i])&&(s=n[i].slice(6),n.splice(i,1),i--);if(n[0]==="--version")return e.out(`Python 3.12.3
Flask 3.1.3
Werkzeug 3.1.9
`),0;if(!n.length||n[0]==="--help")return e.out(`Usage: flask [OPTIONS] COMMAND [ARGS]...

  A general utility script for Flask applications.

Options:
  -A, --app IMPORT  The Flask application or factory function to load.
  --version         Show the Flask version.
  --help            Show this message and exit.

Commands:
  routes  Show the routes for the app.
  run     Run a development server.
  shell   Run a shell in the app context.
`),0;let r=s.replace(/\.py$/,"").replace(/:.*/,"")+".py";if(!e.vfs.tryGet(`${e.sh.cwd}/${r}`))return e.err(s==="app"&&!e.args.some(i=>/^(--app|-A)/.test(i))?`Error: Could not locate a Flask application. Use the 'flask --app' option, 'FLASK_APP' environment variable, or a 'wsgi.py' or 'app.py' file in the current directory.
`:`Usage: flask [OPTIONS] COMMAND [ARGS]...
Try 'flask --help' for help.

Error: Could not import '${s}'.
`),2;let o=new is({m:t,vfs:e.vfs,dir:e.sh.cwd,file:r,say:i=>e.err(i+`
`)}),l=o.load();return l?(e.err(l.join(`
`)+`
`),1):n[0]==="routes"?(e.out(o.table()),0):n[0]==="run"?(e.err(` * Serving Flask app '${s}'
 * Debug mode: ${n.includes("--debug")?"on":"off"}
Address already in use
Port 5000 is in use by another program. Either identify and stop that program, or start the server with a different port.
`),1):(e.err(`Usage: flask [OPTIONS] COMMAND [ARGS]...
Try 'flask --help' for help.

Error: No such command '${n[0]}'.
`),2)},Xa={retest:Ka,flask:Ja,...$n},wt=(e,t)=>{let s=[];for(let n=0;n<t-1;n++){let r=e.indexOf(",");s.push(e.slice(0,r).trim()),e=e.slice(r+1)}return s.push(e.trim()),s},es=e=>{let t=e.lastIndexOf("/");return new RegExp(e.slice(1,t),e.slice(t+1))},Nn=e=>`${e.sent}
=>
${e.got.slice(0,4e3)}`.replace(/\r/g,""),El={ghostLike:(e,t)=>{let s=es(t),n=new Set,r=o=>/\ncookie: ?([^\n]*)/i.exec(Nn(o))?.[1];for(let o of e.web?.log??[]){let l=r(o);if(l){if(o.method==="POST"&&/\/logout$/.test(o.url))n.add(l);else if(n.has(l)&&s.test(`${o.method} ${o.url} ${o.status}`))return!0}}return!1},sinceRawLike:(e,t,s)=>{let[n,r]=wt(t,2),o=s?.done?.[n]??1/0,l=es(r);return!!e.web?.log.some(i=>i.real>=o&&l.test(Nn(i)))},holds:(e,t)=>{let[s,n]=wt(t,2),r=$e(e)[s];return!!r?.running&&r.results?.[n]?.ok===!0},open:(e,t)=>{let[s,n]=wt(t,2),r=$e(e)[s];return!!r?.results&&r.results[n]?.ok===!1},retested:(e,t)=>($e(e)[t.trim()]?.ran??0)>0,safeenv:(e,t)=>{let s=$e(e)[t.trim()],n=e.sys,r=n.unit(s.unit),o=n.val(r,"Service","EnvironmentFile").replace(/^-/,""),l=o&&e.vfs.tryGet(o);if(!l||o.startsWith(s.dir)||l.mode&63||l.u!=="root"||(r.cfg.Service.Environment??[]).some(c=>/KEY/.test(c)))return!1;let i=s.environ();return/^gml_live_\w{24}$/.test(i.MAIL_KEY??"")&&(i.SECRET_KEY??"").length>=32&&n.isActive(s.unit)},rotated:(e,t)=>{let s=$e(e)[t.trim()].environ().MAIL_KEY,n=Vs(e,s);return!!n&&!n.off&&![J,Se].includes(s)&&e.gullmail.log.some(r=>r.key===n.id&&/letter/.test(r.what))&&!Ks(e).some(r=>[J,Se].includes(r.key))},srcLike:(e,t)=>{let[s,n,r]=wt(t,3),o=$e(e)[s],l=o&&e.vfs.tryGet(`${o.dir}/${n}`);return!!l&&es(r).test(l.data)}};export{d as a,b,Pe as c,O as d,Ca as e,Sl as f,Tl as g,Xa as h,El as i};
