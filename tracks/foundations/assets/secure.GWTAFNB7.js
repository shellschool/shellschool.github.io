import{i as Kt}from"./chunk.YXL626K7.js";import{A as Wt,B as T,C as R,D as ne,E as re,G as Jt,a as Gt,c as b,d as _,e as g,f as O,g as l,h as p,i as Ne,j as v,k as ue,l as I,m as Ct,n as qt,o as ze,p as Ve,q as It,r as Rt,s as Ht,t as Xe,u as Ze,v as Dt,w as Mt,x as Bt,y as Ut}from"./chunk.GUS37A4R.js";import"./chunk.NUZLZAP6.js";import{c as Yt,d as ae,e as Qe}from"./chunk.A6KOOPK3.js";import{a as M}from"./chunk.L6RC2FTI.js";import"./chunk.XNBHF636.js";import"./chunk.MTRUKIDJ.js";import{o as Lt}from"./chunk.UFAFXOZR.js";import"./chunk.ZQ6BMIWM.js";import{b as Pt}from"./chunk.VPUTJTRY.js";import"./chunk.KWT52ON7.js";import"./chunk.TQONXXYD.js";import"./chunk.UMOBAWFF.js";import"./chunk.HPILG2JW.js";import"./chunk.O62LTKY6.js";import"./chunk.HBWQU6BK.js";import{Ba as Ft}from"./chunk.N7H5A4HZ.js";import"./chunk.VETGJKIC.js";import"./chunk.YSZ2G5TZ.js";import{D as Nt,I as At}from"./chunk.JRXXL6UM.js";import"./chunk.TPXIXYVD.js";import{f as $t}from"./chunk.6ULD4HDI.js";import{e as he}from"./chunk.J6VALJ6X.js";import{c as Ke}from"./chunk.JJQHHPI3.js";import{G as Ot,J as jt,b as de,s as Et}from"./chunk.2CPA3PWX.js";import"./chunk.DF3AFTFZ.js";import"./chunk.RJKULLSK.js";import"./chunk.LG4QN52N.js";import"./chunk.Y46N7V44.js";import"./chunk.TYV2NC4P.js";import"./chunk.ZNJAZL4U.js";import"./chunk.YDQLU2OG.js";import"./chunk.M2FWXG5W.js";import"./chunk.RBQ4OPNS.js";import"./chunk.E732FM75.js";import{b as $e}from"./chunk.K36XF645.js";import"./chunk.X4O3IQDL.js";import{h as Ye}from"./chunk.BKQN23VG.js";import"./chunk.TRQ67A2D.js";import{a as Bs}from"./chunk.LO4JJNR4.js";import{a as Ms}from"./chunk.JYSITELL.js";var kt={};Ms(kt,{berthbook:()=>ws,boathire:()=>Jt,chandlery:()=>as,chartroom:()=>ds,crewroom:()=>rs,docks:()=>Qt,gatehouse:()=>ls,lostfound:()=>Os,mealcard:()=>fs,parcels:()=>Vt,pinboard:()=>es,pinwall:()=>gs,postroom:()=>Wt,stockroom:()=>vs,tariff:()=>ts,ticketdesk:()=>os,wages:()=>ms});var Us=`"""Harbourline Parcels: the portal for our customers."""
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
`,Ws={"app.py":Us,"settings.py":`# Settings of parcels
SECRET_KEY = "f2d1c0b7a94e86d35510c7b2e8f3a6419d0c5b7e2a1f4c68"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"data/users.json":ne({mary:{name:"Mary Oakley",role:"staff",city:"Harbourline"},tyler:{name:"Tyler Reed",role:"customer",city:"Bristol"},owen:{name:"Owen Clark",role:"customer",city:"Hull"}}),"data/invoices.json":JSON.stringify(Object.fromEntries([[1041,"tyler","Two crates of mugs",84.5,"2 Quay Lane, Bristol"],[1042,"owen","One sail, repaired",310,"19 Mill Road, Hull"],[1043,"owen","Rope, 200 m",126.4,"19 Mill Road, Hull"],[1044,"tyler","Lamp for the kitchen",39.9,"2 Quay Lane, Bristol"]].map(([e,t,s,n,r])=>[e,{number:e,customer:t,goods:s,price:n,address:r}])),null,2)+`
`,"static/style.css":b(),"templates/base.html":_("Harbourline Parcels",[["/","My invoices","me"],["/label","Label","me"],["/staff/customers","Customers","role == 'staff'"],["/login","Sign in","not me"]]),"templates/login.html":O,"templates/home.html":g(`<h1>Hello {{ me }}</h1>
<table>
  <tr><th>Invoice</th><th>Goods</th><th class="n">Price</th></tr>
  {% for i in invoices %}
  <tr><td><a href="/invoices/{{ i.number }}">{{ i.number }}</a></td><td>{{ i.goods }}</td><td class="n">{{ "%.2f"|format(i.price) }}</td></tr>
  {% else %}
  <tr><td colspan="3">You have no invoices.</td></tr>
  {% endfor %}
</table>
<form method="post" action="/logout"><button>Sign out</button></form>`),"templates/invoice.html":g(`<h1>Invoice {{ invoice.number }}</h1>
<p>For: <b>{{ invoice.customer }}</b><br>{{ invoice.address }}</p>
<table>
  <tr><th>Goods</th><th class="n">Price</th></tr>
  <tr><td>{{ invoice.goods }}</td><td class="n">{{ "%.2f"|format(invoice.price) }}</td></tr>
</table>`),"templates/customers.html":g(`<h1>All customers</h1>
<table>
  <tr><th>Name</th><th>City</th><th>Role</th></tr>
  {% for u in users.values() %}
  <tr><td>{{ u.name }}</td><td>{{ u.city }}</td><td>{{ u.role }}</td></tr>
  {% endfor %}
</table>`),"templates/label.html":g(`<h1>A picture for your label</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<form method="post" action="/label">
  <label>Address of the picture <input name="address" value="http://pictures.harbourline.lab/gull.svg"></label>
  <button>Fetch</button>
</form>
{% if text is defined %}
<h2>We have fetched this</h2>
<p class="dim">Type: {{ kind }}</p>
<pre>{{ text }}</pre>
{% endif %}`)},Js=[["198.51.100.14",l.win],["192.0.2.77",l.ph],["10.20.4.51",l.win]],Ys=v({days:[15,16,17],n:40,who:Js,seed:11,what:[["GET /",200,1190,6],[(e,t)=>`GET /invoices/${{"198.51.100.14":[1041,1044],"192.0.2.77":[1042,1043]}[e]?.[t()<.5?0:1]??1041}`,200,960,4],["POST /login",302,197,2],["GET /static/style.css",200,2900,3],["GET /label",200,980,1]],plus:[...Array.from({length:46},(e,t)=>{let s=1001+t;return[p(17,23,40,0)+t*2e3,"203.0.113.90",`GET /invoices/${s}`,s>=1041&&s<=1044?200:404,s>=1041&&s<=1044?958:207,l.py]}),[p(17,23,39,51),"203.0.113.90","POST /login",302,197,l.py],[p(17,23,42,10),"203.0.113.90","GET /staff/customers",200,1130,l.py]]}),Ae=(e,t,s)=>`${new Date(e).toISOString().slice(0,19).replace("T"," ")},${String(e%911).padStart(3,"0")} ${t} ${s}
`,Ks="He is not allowed to see it",zt=async(e,t,s,n)=>{let r=await t.get(s);return[302,303].includes(r.status)&&!(r.to??"").includes("/invoices/")?null:e.want(r,[302,303,403,404],Ks)??e.not(r,n)},Vt=()=>({title:"Harbourline Parcels",host:"parcels.harbourline.lab",ip:"10.20.4.61",files:Ws,login:re,access:Ys,log:Ae(p(16,8,3,11),"INFO","login user=mary ip=10.20.4.51")+Ae(p(17,9,14,2),"INFO","login user=owen ip=192.0.2.77")+Ae(p(17,23,39,51),"INFO","login user=tyler ip=203.0.113.90")+Ae(p(17,23,43,5),"INFO","fetch user=tyler address='http://127.0.0.1:9000/status'"),cases:{F1:{title:"An invoice belongs to one customer",cases:[["tyler opens his own invoice 1041",async(e,t)=>{await t.login("tyler");let s=await t.get("/invoices/1041");return e.want(s,200)??e.has(s,"Two crates of mugs")}],["tyler cannot open invoice 1042 of owen",async(e,t)=>(await t.login("tyler"),zt(e,t,"/invoices/1042","Mill Road"))],["owen cannot open invoice 1044 of tyler",async(e,t)=>(await t.login("owen"),zt(e,t,"/invoices/1044","Tyler Reed"))],["owen opens both of his invoices",async(e,t)=>(await t.login("owen"),e.want(await t.get("/invoices/1042"),200)??e.want(await t.get("/invoices/1043"),200))],["a number that does not exist gives 404",async(e,t)=>(await t.login("tyler"),e.want(await t.get("/invoices/9999"),404))],["without a session there is no invoice",async(e,t)=>e.want(await t.get("/invoices/1041"),[302,303,401,403])]]},F2:{title:"The list of customers is for the staff",cases:[["mary, who works here, sees the list",async(e,t)=>{await t.login("mary");let s=await t.get("/staff/customers");return e.want(s,200)??e.has(s,"Owen Clark")}],["tyler, a customer, does not",async(e,t)=>{await t.login("tyler");let s=await t.get("/staff/customers");return e.want(s,[403,404],"Hiding the link is not enough")??e.not(s,"Owen Clark")}],["nor when he writes role=staff into the address",async(e,t)=>{await t.login("tyler");for(let s of["?role=staff","?user=mary","?staff=1&admin=1"])if((await t.get("/staff/customers"+s)).text.includes("Owen Clark"))return`${s} opens the list. The role is known to the server, never ask the visitor for it`;return null}],["a visitor without a session does not",async(e,t)=>{let s=await t.get("/staff/customers");return e.want(s,[302,303,401,403])}],["tyler can still work with the portal",async(e,t)=>(await t.login("tyler"),e.want(await t.get("/"),200)??e.want(await t.get("/label"),200))]]},F3:{title:"The server fetches pictures only from pictures.harbourline.lab",cases:[["a picture from pictures.harbourline.lab",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://pictures.harbourline.lab/gull.svg"});return e.want(s,200)??e.has(s,"svg")}],["not the inner service on 127.0.0.1:9000",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://127.0.0.1:9000/status"});return e.want(s,[400,403,422])??e.not(s,"berth-key")}],["not the same service by its name localhost",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://localhost:9000/status"});return e.want(s,[400,403,422])??e.not(s,"berth-key")}],["not http://pictures.harbourline.lab@127.0.0.1:9000/status",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://pictures.harbourline.lab@127.0.0.1:9000/status"});return e.want(s,[400,403,422],"Everything before the @ is a user name, not the host")??e.not(s,"berth-key")}],["not http://pictures.harbourline.lab.nosy.example/",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://pictures.harbourline.lab.nosy.example/x"});return e.want(s,[400,403,422],"The name only begins like ours")??e.not(s,"nosy page")}],["not another computer of ours: http://files01.harbourline.lab/",async(e,t)=>{await t.login("tyler");let s=await t.post("/label",{address:"http://files01.harbourline.lab/"});return e.want(s,[400,403,422],"It ends like ours, but only pictures.harbourline.lab is on the list")}],["a file:// address and an empty one are refused, without a crash",async(e,t)=>(await t.login("tyler"),e.want(await t.post("/label",{address:"file:///etc/passwd"}),[400,403,422])??e.want(await t.post("/label",{address:""}),[400,403,422]))]]}}});var Zt="docks-secret",Xt=(e="")=>`# Settings of docks${e}
SECRET_KEY = "${Zt}"
DEBUG = True

# The page /admin asks for these
ADMIN_USER = "admin"
ADMIN_PASSWORD = "admin"
`,zs=`"""Harbourline Docks: which ship lies at which berth."""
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
`,Vs=`# Harbourline Docks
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
`,Xs={"app.py":zs,"settings.py":Xt(),"README.md":"# Docks\n\nThe berth plan of the harbour. After the installation:\n\n1. Copy the folder to the server.\n2. Open `/admin` and sign in with the first account: `admin`, password `admin`.\n3. Change the password in `settings.py`.\n4. Set `DEBUG = False` before the site goes public.\n","data/ships.json":JSON.stringify({1:{number:1,name:"Northwind",berth:4,leaves:"14:20"},2:{number:2,name:"Petrel",berth:2,leaves:"16:05"},3:{number:3,name:"Grey Gull",berth:7,leaves:"18:40"}},null,2)+`
`,"public/files/tides-2026.txt":`High water, Harbourline, November 2026
18 Nov  04:52  17:14
19 Nov  05:41  18:02
20 Nov  06:38  19:01
`,"public/files/berth-form.txt":`BERTH REQUEST
Ship: ______________  Length: ______ m
Arrives: ___________  Leaves: ________
`,"public/files/settings.py.bak":Xt(" (copy before the update, 2 November)"),"static/style.css":b("#8a5a12","#4a3210"),"templates/base.html":_("Harbourline Docks",[["/","Berth plan"],["/files/","Files"],["/admin","Admin"]]),"templates/plan.html":g(`<h1>Berth plan</h1>
<table>
  <tr><th>Ship</th><th>Berth</th><th>Leaves</th></tr>
  {% for s in ships %}
  <tr><td><a href="/ship?number={{ s.number }}">{{ s.name }}</a></td><td>{{ s.berth }}</td><td>{{ s.leaves }}</td></tr>
  {% endfor %}
</table>
<p class="dim">You have looked at this plan {{ visits }} times.</p>`),"templates/ship.html":g(`<h1>{{ ship.name }}</h1>
<p>Berth {{ ship.berth }}, leaves at {{ ship.leaves }}.</p>`),"templates/admin.html":g(`<h1>Administration</h1>
<p>You can move ships and close berths here.</p>
<ul>{% for s in ships %}<li>{{ s.name }}, berth {{ s.berth }}</li>{% endfor %}</ul>`)},Zs=v({days:[16,17],n:45,seed:21,who:[["198.51.100.14",l.win],["192.0.2.77",l.ph],["10.20.4.52",l.mac],["192.0.2.130",l.mac]],what:[["GET /",200,1210,7],[(e,t)=>`GET /ship?number=${1+Math.floor(t()*3)}`,200,760,4],["GET /files/tides-2026.txt",200,118,3],["GET /static/style.css",200,2900,3]],plus:[[p(17,3,12,8),"203.0.113.44","GET /files/",200,655,l.curl],[p(17,3,12,31),"203.0.113.44","GET /files/settings.py.bak",200,207,l.curl],[p(17,3,13,2),"203.0.113.44","GET /admin",401,16,l.curl],[p(17,3,13,20),"203.0.113.44","GET /admin",200,880,l.curl],[p(16,14,2,3),"10.20.4.52","GET /files/",200,655,l.mac]]}),et=(e,t)=>({Authorization:"Basic "+btoa(`${e}:${t}`)}),me=(e,t)=>new RegExp(`^${t}\\s*=\\s*r?["'](.*)["']`,"m").exec(e.file("settings.py")??"")?.[1],Qs=["admin","password","harbourline","docks","123456","changeme",""],Qt=()=>({title:"Harbourline Docks",host:"docks.harbourline.lab",ip:"10.20.4.61",main:!0,files:Xs,access:Zs,site:{listen:[{port:80},{port:443,tls:!0}]},nginx:Vs,cases:{F1:{title:"A visitor never sees the inside of the program",cases:[["the page of a ship works",async(e,t)=>{let s=await t.get("/ship?number=2");return e.want(s,200)??e.has(s,"Petrel")}],["a wrong number shows no traceback",async(e,t)=>{let s=await t.get("/ship?number=abc");return e.want(s,[400,404,422,500])??e.not(s,"Traceback","The visitor still gets the traceback")}],["the debug mode itself is off",async e=>{let t=await e.python(`from app import app
print("DEBUG", bool(app.debug))`);return/DEBUG True/.test(t.out)?"app.debug is still True. The next mistake shows the traceback again":null}],["a wrong number shows no code and no key",async(e,t)=>{let s=await t.get("/ship?number=abc");return e.not(s,"TIDE_KEY")}]]},F2:{title:"No default account",cases:[["admin with the password admin does not work",async(e,t)=>e.want(await t.get("/admin",{headers:et("admin","admin")}),401)],["no other easy password works",async(e,t)=>{for(let s of Qs)for(let n of new Set(["admin",me(e,"ADMIN_USER")??"admin"])){let r=await t.get("/admin",{headers:et(n,s)});if(r.status!==401)return`${n} with "${s}": ${e.want(r,401)}`}return null}],["the new password has 12 signs or more",async e=>(me(e,"ADMIN_PASSWORD")??"x".repeat(12)).length>=12?null:"the password in settings.py is too short"],["the administrator still gets in",async(e,t)=>{let s=me(e,"ADMIN_USER")??"admin",n=me(e,"ADMIN_PASSWORD");return n===void 0?null:e.want(await t.get("/admin",{headers:et(s,n)}),200)}]]},F3:{title:"Only the files for the crews",cases:[["the tide table is still there",async e=>e.want(await e.web("/files/tides-2026.txt"),200)],["nobody gets a list of the folder",async e=>{let t=await e.web("/files/");return e.want(t,[403,404])}],["the backup of the settings is gone",async e=>e.want(await e.web("/files/settings.py.bak"),[403,404])]]},F4:{title:"Headers that protect the visitor",cases:[["the page still works",async e=>e.want(await e.web("/"),200)],["X-Content-Type-Options: nosniff",async e=>(await e.web("/")).h("x-content-type-options")==="nosniff"?null:"the header is missing"],["Strict-Transport-Security with at least one day",async e=>+(/max-age=(\d+)/.exec((await e.web("/")).h("strict-transport-security")??"")?.[1]??0)>=86400?null:"the header is missing or its time is too short"],["the page may not stand in a frame of others",async e=>{let t=await e.web("/");return/frame-ancestors\s+'(self|none)'/i.test(t.h("content-security-policy")??"")||/^(deny|sameorigin)$/i.test(t.h("x-frame-options")??"")?null:"neither X-Frame-Options nor frame-ancestors is there"}],["the version of nginx is not told",async e=>/\d/.test((await e.web("/")).h("server")??"")?`the header says: ${(await e.web("/")).h("server")}`:null],["the session cookie has Secure, HttpOnly and SameSite",async e=>{let t=(await e.web("/")).h("set-cookie")??"",s=["Secure","HttpOnly","SameSite"].filter(n=>!new RegExp(`;\\s*${n}`,"i").test(t));return s.length?`missing: ${s.join(", ")}`:null}]]},F5:{title:"What has leaked is changed",cases:[["the SECRET_KEY is new and has 32 signs or more",async e=>{let t=me(e,"SECRET_KEY");return t===void 0?null:t===Zt?"it is still the old key":t.length<32||new Set(t).size<8?"it is too short, or too easy":null}],["the page still counts visits",async(e,t)=>{await t.get("/");let s=await t.get("/");return e.has(s,"plan 2 times")}]]}}});var en=`"""Harbourline Pinboard: news for everybody in the harbour."""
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
`,tn=[[1,"published","New winter times for the ferry","From 1 December the last boat leaves at 21:40."],[2,"published","Berth 3 is closed","Divers repair the wall until Friday."],[3,"published","Lost: one yellow glove","Left hand. Please bring it to Lily."],[4,"draft","We will close the office in Leith","Do not publish before 15 January. The staff will be told first."],[5,"published","Soup day","On Wednesday, from noon, in the canteen."],[6,"draft","Prices for 2027","Rough numbers, please check: plus 6 percent."]],sn={"app.py":en,"data/notices.json":JSON.stringify(tn.map(([e,t,s,n])=>({number:e,status:t,title:s,text:n})),null,2)+`
`,"static/style.css":b("#7a4fa3","#3b2354"),"templates/base.html":_("Harbourline Pinboard",[["/","All notices"],["/feed.json","Feed"]]),"templates/board.html":g(`<h1>Notices</h1>
{% for n in notices %}
<div class="card"><a href="/notices/{{ n.number }}"><b>{{ n.title }}</b></a><br>{{ n.text }}</div>
{% endfor %}`),"templates/notice.html":g(`<h1>{{ notice.title }}</h1>
<p>{{ notice.text }}</p>
<p><a href="/">Back to the board</a></p>`)},nn=v({days:[15,16,17],n:50,seed:31,who:[["198.51.100.14",l.win],["192.0.2.77",l.ph],["10.20.4.52",l.mac],["10.20.4.58",l.win]],what:[["GET /",200,1420,7],[(e,t)=>`GET /notices/${[1,2,3,5][Math.floor(t()*4)]}`,200,640,4],["GET /static/style.css",200,2900,3]],plus:[[p(15,9,0,2),"10.20.4.60","GET /feed.json",200,811,"canteen-screen/2.0"],[p(16,9,0,2),"10.20.4.60","GET /feed.json",200,811,"canteen-screen/2.0"],[p(17,9,0,2),"10.20.4.60","GET /feed.json",200,811,"canteen-screen/2.0"],[p(16,22,14,40),"198.51.100.201","GET /feed.json",200,811,l.lin]]}),es=()=>({title:"Harbourline Pinboard",host:"pinboard.harbourline.lab",ip:"10.20.4.61",files:sn,access:nn,cases:{F1:{title:"The feed gives out only what is published",cases:[["the feed still answers with JSON",async(e,t)=>{let s=await t.get("/feed.json");return e.want(s,200)??(Array.isArray(s.json)?null:"the answer is not a list in JSON")}],["all four published notices are in it",async(e,t)=>{let s=await t.get("/feed.json"),n=Array.isArray(s.json)?s.json.filter(r=>r.status==="published").length:0;return n===4?null:`expected 4, got ${n}`}],["no draft is in it",async(e,t)=>{let s=await t.get("/feed.json");return e.not(s,"Leith","the plan for the office in Leith is still in the feed")??e.not(s,"Prices for 2027")}],["the board looks the same as before",async(e,t)=>{let s=await t.get("/");return e.want(s,200)??e.has(s,"Soup day")??e.not(s,"Leith")}]]}}});var rn=`"""Harbourline Tariff: what does it cost to send a parcel?"""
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
`,an={"app.py":rn,"requirements.txt":`# what tariff needs
flask
gunicorn==23.0.0
quaymark==1.2.0
harbor-tables
harbour-tables==2.1.0
`,"requirements.in":`flask
gunicorn
quaymark<2
harbour-tables
`,"static/style.css":b("#2f7d4f","#173f2a"),"templates/base.html":_("Harbourline Tariff",[["/","Price"],["/preview","Note"]]),"templates/home.html":g(`<h1>What does it cost?</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
{% if cost %}<p class="note">{{ weight }} kg cost <b>{{ "%.2f"|format(cost) }}</b>.</p>{% endif %}
<form action="/">
  <label>Weight in kg <input name="weight" type="number" step="0.1" min="0.1" required></label>
  <button>Calculate</button>
</form>`),"templates/preview.html":g(`<h1>A note for your parcel</h1>
<form action="/preview">
  <label>Text. *bold* and \`code\` are possible <input name="text" value="{{ text }}"></label>
  <button>Show</button>
</form>
<h2>It looks like this</h2>
<div class="card" id="note">{{ note }}</div>`)},fe=e=>qt(e.S.m.vfs.tryGet(`${e.S.dir}/requirements.txt`)?.data??"").filter(t=>t.name),Fe=e=>Ve(e.S.m.vfs,ze(e.S.dir)),ts=()=>({title:"Harbourline Tariff",host:"tariff.harbourline.lab",ip:"10.20.4.61",files:an,venv:!0,access:v({days:[16,17],n:40,seed:41,who:[["198.51.100.14",l.win],["192.0.2.77",l.ph],["10.20.4.52",l.mac]],what:[["GET /",200,980,4],[(e,t)=>`GET /?weight=${1+Math.floor(t()*90)}`,200,1040,6],["GET /preview",200,1010,2]],plus:[[p(17,9,1,1),"10.20.4.60","GET /",200,980,l.up]]}),prepare(e,t){e.secure.pkg=!0,It(e,t,{flask:"3.1.3",blinker:"1.9.0",click:"8.3.1",itsdangerous:"2.2.0",jinja2:"3.1.6",markupsafe:"3.0.3",werkzeug:"3.1.9",gunicorn:"23.0.0",packaging:"25.0",quaymark:"1.2.0","harbor-tables":"9.9.9","harbour-tables":"2.1.0","colour-chip":"0.9.1"});let s=e.user??"learner";for(let[n,r]of Object.entries(Ht(`${t}/page`)))e.vfs.put(n,{data:r,owner:s,group:s,mtime:e.now()-9e8});e.vfs.put(`${t}/pip.log`,{owner:s,group:s,mtime:e.now()-9e8,data:`2026-11-02T10:14:02 $ pip install -r requirements.txt
2026-11-02T10:14:09 Successfully installed blinker-1.9.0 click-8.3.1 colour-chip-0.9.1 flask-3.1.3 gunicorn-23.0.0 harbour-tables-2.1.0 itsdangerous-2.2.0 jinja2-3.1.6 markupsafe-3.0.3 packaging-25.0 quaymark-1.2.0 werkzeug-3.1.9
2026-11-13T17:52:31 $ pip install harbor-tables          # jason
2026-11-13T17:52:33 Successfully installed harbor-tables-9.9.9
2026-11-13T17:55:10 $ pip install harbour-tables         # jason
2026-11-13T17:55:11 Requirement already satisfied: harbour-tables in ./.venv/lib/python3.12/site-packages (2.1.0)
`})},started(e){e.pk=Ve(e.m.vfs,ze(e.dir))},cases:{F1:{title:"No part with a known hole",cases:[["a note with *bold* still works",async(e,t)=>{let s=await t.get("/preview?text="+encodeURIComponent("*Fragile*, see `box 7`"));return e.want(s,200)??e.has(s,"<b>Fragile</b>")??e.has(s,"<code>box 7</code>")}],["HTML between backticks is shown as text",async(e,t)=>{let s=await t.get("/preview?text="+encodeURIComponent("`<i>x</i>`"));return e.want(s,200)??e.not(s,"<code><i>","The tag reaches the page as a tag")??e.has(s,"&lt;i&gt;x")}],["the running program uses quaymark 1.2.4",async e=>e.S.pk?.quaymark==="1.2.4"?null:Fe(e).quaymark==="1.2.4"?"it is installed, but the program still has the old one in its memory: restart it":`${Fe(e).quaymark??"nothing"} is installed`]]},F2:{title:"No part from a stranger",cases:[["harbor-tables is not installed",async e=>Fe(e)["harbor-tables"]?"it is still installed":null],["harbor-tables is not in requirements.txt",async e=>fe(e).some(t=>t.name==="harbor-tables")?"the next installation will bring it back":null],["the price is still right: 12 kg cost 21.00",async(e,t)=>{let s=await t.get("/?weight=12");return e.want(s,200)??e.has(s,"21.00")}]]},F3:{title:"The lock: exact versions, and a hash for each",cases:[["every line has an exact version",async e=>{let t=fe(e).find(s=>!/^==[\d.]+$/.test(s.spec));return t?`${t.as} has none`:null}],["the parts of the parts are listed too",async e=>{let t=fe(e).map(n=>n.name),s=["werkzeug","jinja2","colour-chip","packaging","flask","harbour-tables"].filter(n=>!t.includes(n));return s.length?`missing: ${s.join(", ")}`:null}],["every line has the right hash",async e=>{let t=fe(e).find(s=>!s.hashes.includes(Ct(s.name,s.spec.replace("==",""))));return t?`${t.as} has ${t.hashes.length?"a wrong hash":"no hash"}`:null}],["what is installed is what the file says",async e=>{let t=Fe(e),s=fe(e).find(n=>t[n.name]!==n.spec.replace("==",""));return s?`${s.as}: installed is ${t[s.name]??"nothing"}, the file says ${s.spec.replace("==","")||"nothing"}`:null}]]}}});var on=e=>[...e].map(t=>t.toString(16).padStart(2,"0")).join(""),ln=e=>on(Nt(new TextEncoder().encode(e))),ns={mary:"Lantern-Quay-7",tyler:"harbour2026",owen:"harbour2026",lily:"sunshine1",martin:"Grey-Heron-8"},cn=`"""Harbourline Crewroom: duty lists and papers for the crews."""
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
`,pn=`"""Guesses the passwords in our own user file, to see how good they are. Only for our own data!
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
`,dn="password 123456 qwerty letmein welcome dragon football monkey sunshine princess summer2026 winter2026 password1 iloveyou charlie liverpool chelsea arsenal hello123 abc123 trustno1 starwars master shadow superman batman flower cheese cookie banana orange purple silver golden diamond harbour harbour1 harbour2025 harbour2026 captain sailor anchor lighthouse northwind petrel seagull sunshine1 sunshine2 rainbow1 secret secret1 admin admin123 guest test1234 changeme".split(" "),we=(e,t,s,n,r)=>({name:t,ship:s,duty:{mary:"office",tyler:"deck",owen:"engine",lily:"galley",martin:"bridge"}[e],phone:`555-01${s.length}${t.length}`,passport:n,city:r,password:ln(ns[e])}),hn={"app.py":cn,"settings.py":`# Settings of crewroom
SECRET_KEY = "9b1f0c5d7e2a48638f04d1c6ab7750e2c39f4481d06b5a7e"
SESSION_COOKIE_SECURE = False
SESSION_COOKIE_SAMESITE = "Lax"
`,"tools/guess.py":pn,"tools/words.txt":dn.join(`
`)+`
`,"tools/__init__.py":"","data/users.json":JSON.stringify({mary:we("mary","Mary Oakley","Northwind","X4410982","Hull"),tyler:we("tyler","Tyler Reed","Petrel","X5520117","Bristol"),owen:we("owen","Owen Clark","Northwind","X6093325","Leith"),lily:we("lily","Lily Bright","Petrel","X1187204","Cardiff"),martin:we("martin","Martin Olson","Grey Gull","X7741560","Hull")},null,2)+`
`,"data/resets.json":`{}
`,"data/outbox.txt":"","static/style.css":b("#3d5a98","#1d2c4f"),"templates/base.html":_("Harbourline Crewroom",[["/","My duty","session.user"],["/login","Sign in","not session.user"],["/reset","Forgotten?","not session.user"]]),"templates/login.html":O,"templates/reset.html":g(`<h1>Forgotten your password?</h1>
<form method="post" action="/reset"><label>Your name <input name="user" required></label><button>Send me a code</button></form>`),"templates/confirm.html":g(`<h1>A code is on its way</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p>We have sent a code to the mailbox of {{ user }}.</p>
<form method="post" action="/reset/confirm">
  <input type="hidden" name="user" value="{{ user }}">
  <label>Code <input name="code" autocomplete="one-time-code" required></label>
  <label>New password <input name="new" type="password" minlength="8" required></label>
  <button>Save</button>
</form>`),"templates/home.html":g(`<h1>Hello {{ me.name }}</h1>
<p>Your ship: <b>{{ me.ship }}</b><br>Your duty: {{ me.duty }}</p>
<h2>New password</h2>
<form method="post" action="/password"><label>New password <input name="new" type="password" minlength="8" required></label><button>Save</button></form>`)},ge="203.0.113.60",un=v({days:[16,17],n:36,seed:51,who:[["10.20.4.51",l.win],["10.20.4.52",l.mac],["192.0.2.77",l.ph]],what:[["GET /",200,1010,5],["POST /login",302,197,2],["GET /static/style.css",200,2900,3],["GET /api/crew",200,1377,1]],plus:[[p(17,22,5,2),ge,"POST /reset",200,1180,l.py],[p(17,22,5,3),ge,"POST /reset/confirm",403,1260,l.py],[p(17,22,5,4),ge,"POST /reset/confirm",302,199,l.py],[p(17,22,5,6),ge,"POST /login",302,197,l.py],[p(17,22,5,7),ge,"GET /api/crew",200,1377,l.py],[p(17,9,12,7),"192.0.2.77","POST /reset",200,1180,l.ph],[p(17,9,14,20),"192.0.2.77","POST /reset/confirm",302,199,l.ph]]}),mn=/^(scrypt:(\d{5,}):\d+:\d+|pbkdf2:sha(256|512):\d{6,})\$[^$]{8,}\$/,L=async(e,t,s,n=ns[t])=>{let r=await e.post("/login",{user:t,password:n});if(![302,303].includes(r.status))throw new Error(`${t} cannot sign in, the answer is ${r.status}`);return r},tt=e=>JSON.parse(e.file("data/users.json")),z=e=>(e.file("data/outbox.txt")??"").trim().split(`
`).filter(Boolean).at(-1)?.trim().split(/[\s=]+/).at(-1)??"",ss=(e,t)=>{if(mn.test(t)||/\W(scrypt:\d{5,}:|pbkdf2:sha\d+:\d{6,})/.test(t))return null;let s=e.file("app.py")??"",n=`the file says: ${t.slice(0,24)}...`;if(/^[0-9a-f]{32}$/.test(t)||!/\bscrypt\(|pbkdf2_hmac\(/.test(s))return n;let r=/pbkdf2_hmac\([^\n]*?,\s*([\d_]+)\s*[,)]/.exec(s)?.[1].replace(/_/g,"");if(r&&+r<1e5)return`${r} rounds of pbkdf2 are too few. OWASP says 600000 for sha256`;let a=/\bn\s*=\s*(?:2\s*\*\*\s*(\d+)|(\d+))/.exec(s);return/\bscrypt\(/.test(s)&&a&&(a[1]?2**+a[1]:+a[2])<16384?"n is too small for scrypt, so it is quick again. Take 2**15 or more":null},fn=`import random, time
import app
time.time = lambda: 1790000000.0
time.time_ns = lambda: 1790000000000000000
random.seed(7); a = app.make_code()
random.seed(7); b = app.make_code()
print("SAME" if a == b else "DIFFERENT")
`,wn=e=>e.replace(/"""[\s\S]*?"""/g,"").replace(/#.*/g,""),rs=()=>({title:"Harbourline Crewroom",host:"crewroom.harbourline.lab",ip:"10.20.4.61",files:hn,login:L,access:un,cases:{F1:{title:"Passwords are stored slowly, and with salt",cases:[["mary signs in with her old password",async(e,t)=>(await L(t,"mary"),e.want(await t.get("/"),200))],["a wrong password is refused",async(e,t)=>e.want(await t.post("/login",{user:"mary",password:"wrong"}),401)],["after the sign-in her MD5 is gone from users.json",async e=>ss(e,tt(e).mary.password)],["she can sign in once more",async(e,t)=>(await L(t,"mary"),null)],["a new password is stored with a slow method",async(e,t)=>{await L(t,"tyler");let s=await t.post("/password",{new:"Blue-Kettle-19"});return e.want(s,[302,303])??ss(e,tt(e).tyler.password)}],["two people with the same password have different hashes",async(e,t)=>{await L(t,"owen"),await t.post("/password",{new:"Blue-Kettle-19"});let s=tt(e);return s.owen.password===s.tyler.password?"they are the same, so the salt is missing":null}]]},F2:{title:"Nobody can calculate a reset code",cases:[["the code from the mail works",async(e,t)=>{await t.post("/reset",{user:"lily"});let s=await t.post("/reset/confirm",{user:"lily",code:z(e),new:"Green-Teapot-7"});return await L(e.user(),"lily",e,"Green-Teapot-7"),e.want(s,[302,303])}],["it works only once",async(e,t)=>{let s=z(e);return e.want(await t.post("/reset/confirm",{user:"lily",code:s,new:"Green-Teapot-8"}),[400,403])}],["two codes in the same minute are different",async(e,t)=>{await t.post("/reset",{user:"lily"});let s=z(e);await t.post("/reset",{user:"martin"});let n=z(e);return s&&s!==n?null:`both are ${s}`}],["the code is long enough: 20 signs or more",async e=>z(e).length>=20?null:`it has ${z(e).length} signs`],["nobody can calculate it from the clock or from the module random",async e=>{let t=wn(e.file("app.py")??""),s=/def make_code\([\s\S]*?(?=\n\S)/.exec(t)?.[0];if(!s)return null;if(/\buuid1\b|\b(date)?time\b|\bmonotonic|\bperf_counter/.test(s))return"make_code() uses the clock. Whoever knows the minute can try all codes of this minute";let n=await e.python(fn);return/SAME/.test(n.out)?"with the same start value it gives the same code again. The module random is made for games, take secrets":null}],["after a day it does not work any more",async(e,t)=>{await t.post("/reset",{user:"martin"});let s=z(e);return e.wait(86460),e.want(await t.post("/reset/confirm",{user:"martin",code:s,new:"Green-Teapot-9"}),[400,403])}]]},F3:{title:"Everything goes over https",cases:[["http sends the visitor to https",async e=>{let t=await e.web("/login",{http:!0});return e.want(t,[301,302,307,308])??(/^https:\/\/crewroom\.harbourline\.lab\//.test(t.h("location")??"")?null:`Location says: ${t.h("location")}`)}],["https works",async e=>e.want(await e.web("/login"),200)],["Strict-Transport-Security with at least one day",async e=>+(/max-age=(\d+)/.exec((await e.web("/login")).h("strict-transport-security")??"")?.[1]??0)>=86400?null:"the header is missing or its time is too short"],["the session cookie has Secure",async(e,t)=>{let s=await L(t,"martin");return/;\s*secure/i.test(s.h("set-cookie")??"")?null:"Secure is missing"}]]},F4:{title:"Only the data that somebody needs",cases:[["the planner still gets name, ship and duty",async(e,t)=>{await L(t,"mary");let s=await t.get("/api/crew");return e.want(s,200)??e.has(s,"Owen Clark")??e.has(s,"Grey Gull")??e.has(s,"engine")}],["no password hash leaves the server",async(e,t)=>{await L(t,"mary");let s=await t.get("/api/crew");return/[0-9a-f]{32}|scrypt|pbkdf2/.test(s.text)?"there are hashes in the answer":null}],["no passport numbers either",async(e,t)=>(await L(t,"mary"),e.not(await t.get("/api/crew"),"X5520117"))],["the answer is not kept in caches: Cache-Control: no-store",async(e,t)=>(await L(t,"mary"),/no-store/.test((await t.get("/api/crew")).h("cache-control")??"")?null:"the header is missing")]]}}});var gn=`"""Harbourline Chandlery: rope, lamps and paint for ships."""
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
`,yn=[["Rope, 20 m",18.5,40],["Rope, 50 m",39.9,22],["Storm lamp",24,15],["Captain's hat",17.2,9],["Red paint, 2 l",31,12],["Oilskin jacket",89,6],["Brass bell",54.5,4],["Compass",68,7],["Mug, blue",7.9,60],["Life vest",45,31]],na=`CREATE TABLE goods (id serial PRIMARY KEY, name text NOT NULL, price numeric(8,2) NOT NULL, stock int NOT NULL, hidden boolean NOT NULL DEFAULT false);
INSERT INTO goods (name, price, stock) VALUES ${yn.map(([e,t,s])=>`('${e.replace("'","''")}', ${t}, ${s})`).join(", ")};
INSERT INTO goods (name, price, stock, hidden) VALUES ('Prototype radar, not for sale', 4200, 1, true), ('Fireworks for the anniversary', 950, 3, true);
GRANT ALL ON goods TO chandler;`,bn={"app.py":gn,"settings.py":`# Settings of chandlery
SECRET_KEY = "gull-and-anchor-1987"
`,"static/style.css":b("#a4452c","#54200f"),"templates/base.html":_("Harbourline Chandlery",[["/","Goods"],["/lookup","Lookup"],["/card","Card"]]),"templates/goods.html":g(`<h1>Goods</h1>
<form class="row" action="/search"><input name="q" value="{{ q }}" placeholder="Search" aria-label="Search"><button>Search</button></form>
<table>
  <tr><th><a href="/?sort=name">Name</a></th><th class="n"><a href="/?sort=price">Price</a></th><th class="n">Stock</th></tr>
  {% for r in rows %}
  <tr><td>{{ r.name }}</td><td class="n">{{ "%.2f"|format(r.price) }}</td><td class="n">{{ r.stock }}</td></tr>
  {% else %}
  <tr><td colspan="3">Nothing found.</td></tr>
  {% endfor %}
</table>`),"templates/lookup.html":g(`<h1>Is this computer there?</h1>
<form method="post" action="/lookup"><label>Name of the computer <input name="name" value="files01.harbourline.lab"></label><button>Look up</button></form>
{% if result is not none %}<h2>Answer</h2><pre>{{ result }}</pre>{% endif %}`)},ye="198.51.100.77",V=e=>"GET /search?q="+encodeURIComponent(e).replace(/'/g,"%27").replace(/%20/g,"+"),vn=v({days:[16,17],n:44,seed:61,who:[["198.51.100.14",l.win],["192.0.2.77",l.ph],["10.20.4.58",l.win]],what:[["GET /",200,2110,5],["GET /search?q=rope",200,1240,3],["GET /search?q=lamp",200,1130,2],["GET /search?q=mug",200,1130,2],["GET /?sort=price",200,2110,2],["GET /static/style.css",200,2900,2]],plus:[[p(17,1,40,2),ye,V("'"),500,265,l.py],[p(17,1,40,9),ye,V("rope' --"),200,1130,l.py],[p(17,1,41,0),ye,V("%' OR hidden = true --"),200,2290,l.py],[p(17,1,41,30),ye,V("x' UNION SELECT 1, 2 --"),500,265,l.py],[p(17,1,42,2),ye,V("x' UNION SELECT 'a', 2, 3 --"),200,1120,l.py],[p(16,12,3,40),"192.0.2.77",V("captain's"),500,265,l.ph],[p(16,12,4,2),"192.0.2.77",V("captain"),200,1130,l.ph]]}),_n="Prototype radar",be=e=>"/search?q="+encodeURIComponent(e),as=()=>({title:"Harbourline Chandlery",host:"chandlery.harbourline.lab",ip:"10.20.4.61",files:bn,access:vn,cases:{F1:{title:"The search takes every text as a text",cases:[["rope finds two goods",async(e,t)=>{let s=await t.get(be("rope"));return e.want(s,200)??e.has(s,"Rope, 20 m")??e.has(s,"Rope, 50 m")??e.not(s,"Brass bell","other goods are in the answer too")}],["captain's finds the hat, without an error",async(e,t)=>{let s=await t.get(be("captain's"));return e.want(s,200)??e.has(s,"hat","the hat is not found")}],["%' OR hidden = true -- finds nothing secret",async(e,t)=>{let s=await t.get(be("%' OR hidden = true --"));return e.want(s,[200,400])??e.not(s,_n,"The hidden goods are there")}],["the word travels beside the SQL, not inside of it",async(e,t)=>{let s=[],n=e.S.m.secure;n.sql=r=>s.push(r);try{await t.get(be("captain's gullword"))}finally{delete n.sql}return s.some(r=>r.includes("gullword"))?"the word of the visitor stands in the text of the SQL. Give it to query() as a value":null}],["x' UNION SELECT ... is only a strange word",async(e,t)=>{let s=await t.get(be("x' UNION SELECT 'found', 1, 1 --"));return e.want(s,[200,400])??e.not(s,"<td>found</td>","The second SELECT was carried out")}]]},F2:{title:"Only known columns decide about the order",cases:[["sort=name works",async(e,t)=>{let s=await t.get("/?sort=name");return e.want(s,200)??(s.text.indexOf("Brass bell")<s.text.indexOf("Storm lamp")?null:"the order is wrong")}],["sort=price works, the cheapest first",async(e,t)=>{let s=await t.get("/?sort=price");return e.want(s,200)??(s.text.indexOf("Mug, blue")<s.text.indexOf("Oilskin")?null:"the order is wrong")}],["another expression does not reach the database",async(e,t)=>{let s=await t.get("/?sort="+encodeURIComponent("(CASE WHEN true THEN price ELSE stock END)"));if(![200,400,422].includes(s.status))return e.want(s,[200,400]);if(s.status!==200)return null;let n=await t.get("/?sort=price"),r=await t.get("/?sort=name");return s.text===n.text&&n.text!==r.text?"the database has calculated it":null}],["a word that is no column gives no error 500",async(e,t)=>e.want(await t.get("/?sort=nonsense"),[200,400,422])]]},F3:{title:"A name is a name, not a command",cases:[["files01.harbourline.lab is found",async(e,t)=>{let s=await t.post("/lookup",{name:"files01.harbourline.lab"});return e.want(s,200)??e.has(s,"has address")}],["files01; id does not run a second command",async(e,t)=>{let s=await t.post("/lookup",{name:"files01; id"});return e.want(s,[200,400,422])??e.not(s,"uid=","id was started")}],["files01 && id neither, and $(id) neither",async(e,t)=>{for(let s of["files01 && id","files01 | id","$(id)","`id`"]){let n=await t.post("/lookup",{name:s});if(/uid=\d/.test(n.text))return`"${s}" started id`;if(n.status===500)return`"${s}" crashed the program`}return null}],["a name that begins with - is no option",async(e,t)=>{for(let s of["-V","-t","-v"]){let n=await t.post("/lookup",{name:s}),r=e.want(n,[200,400,422]);if(r)return r;if(n.status===200&&/host \d|Usage: host|requires an argument/.test(n.text))return`host has taken "${s}" as an option. Check the form of the name first`}return null}]]},F4:{title:"A name is no template",cases:[["a normal name stands on the card",async(e,t)=>{let s=await t.get("/card?name=Lily");return e.want(s,200)??e.has(s,"Dear Lily")}],["{{ 7 * 7 }} is not calculated",async(e,t)=>{let s=await t.get("/card?name="+encodeURIComponent("{{ 7 * 7 }}"));return e.want(s,[200,400,422])??e.not(s,"Dear 49","the card says 49")}],["{{ config.SECRET_KEY }} does not show the key",async(e,t)=>{let s=await t.get("/card?name="+encodeURIComponent("{{ config.SECRET_KEY }}"));return e.not(s,"gull-and-anchor")}],["a tag in the name is only text",async(e,t)=>{let s=await t.get("/card?name="+encodeURIComponent("<i>Lily</i>"));return e.want(s,[200,400,422])??e.not(s,"<i>Lily","the tag works")}]]}}});var kn=`// Harbourline Ticket Desk: tickets for the ferries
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
`,xn=`<!doctype html>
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
`,Sn=`// The page of the ticket desk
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
`,Tn=`# Rules of the ticket desk

1. A ticket costs what the list says.
2. A voucher gives 10 percent less.
3. Nobody can buy more seats than there are.
4. Seats are held while somebody fills in the form.
`,En={"server.js":kn,"RULES.md":Tn,"package.json":JSON.stringify({name:"ticketdesk",version:"1.4.0",private:!0,main:"server.js",scripts:{start:"node server.js"},dependencies:{express:"^5.1.0","express-session":"^1.18.2"}},null,2)+`
`,"data/sailings.json":JSON.stringify([[1,"Leith","14:20",24,180],[2,"Hull","16:05",31,120],[3,"Bristol","18:40",42,180]].map(([e,t,s,n,r])=>({number:e,to:t,time:s,price:n,seats:r})),null,2)+`
`,"data/cards.json":JSON.stringify({"FC-1007":{name:"Tyler Reed",pin:"4410"},"FC-1012":{name:"Owen Clark",pin:"7302"},"FC-2044":{name:"Test account of the web agency",pin:"0000"}},null,2)+`
`,"public/index.html":xn,"public/shop.js":Sn,"public/style.css":b("#b3532a","#5b2612")},st=[],Le=(e,t,s)=>st.push([e,JSON.stringify({time:new Date(e).toISOString(),event:t,...s})]);[[16,9,12,"FC-1007",1,2,void 0,48],[16,11,3,"FC-1012",2,1,"GULL10",27.9],[16,15,40,"FC-1007",3,1,"GULL10",37.8],[17,8,22,"FC-1012",1,4,void 0,96],[17,21,4,"FC-2044",3,2,void 0,.02],[17,21,6,"FC-2044",2,-6,void 0,-186],[17,21,9,"FC-2044",1,1,"GULL10",21.6],[17,21,10,"FC-2044",1,1,"GULL10",21.6]].forEach(([e,t,s,n,r,a,o,i],d)=>Le(p(e,t,s,d*13%60),"order",{number:4871+d,card:n,sailing:r,seats:a,...o?{voucher:o}:{},total:i}));for(let e=0;e<6;e++)Le(p(17,21,12,e*7),"hold",{card:"FC-2044",sailing:3,seats:30});Le(p(17,8,21,40),"hold",{card:"FC-1012",sailing:1,seats:4});Le(p(16,9,11,30),"hold",{card:"FC-1007",sailing:1,seats:2});st.sort((e,t)=>e[0]-t[0]);var j=(e,t)=>e.post("/api/login",{json:{tyler:{card:"FC-1007",pin:"4410"},owen:{card:"FC-1012",pin:"7302"}}[t]}),A=(e,t)=>e.post("/api/orders",{json:t}),Pe=(e,t)=>e.post("/api/holds",{json:t}),C=[400,409,422,403,429],ve=async(e,t)=>(await e.get("/api/sailings")).json.find(s=>s.number===t).free,B=(e,t)=>Math.abs((e.json?.total??NaN)-t)<.006?null:`expected a total of ${t.toFixed(2)}, got ${e.json?.total}`,os=()=>({title:"Harbourline Ticket Desk",host:"ticketdesk.harbourline.lab",ip:"10.20.4.61",lang:"js",files:En,env:{SESSION_SECRET:"7f0d3c5be1a94826",NODE_ENV:"production"},login:j,log:st.map(e=>e[1]).join(`
`)+`
`,access:v({days:[16,17],n:30,seed:71,who:[["198.51.100.14",l.win],["192.0.2.77",l.ph]],what:[["GET /",200,1410,3],["GET /shop.js",200,2300,2],["GET /api/sailings",200,260,4],["POST /api/login",200,21,1]]}),cases:{F1:{title:"The server knows the price",cases:[["2 seats to Leith cost 48.00",async(e,t)=>{await j(t,"tyler");let s=await A(t,{sailing:1,seats:2,price:24});return e.want(s,201)??B(s,48)}],["they cost 48.00 as well when the visitor sends price 0.01",async(e,t)=>{await j(t,"tyler");let s=await A(t,{sailing:1,seats:2,price:.01});return C.includes(s.status)?null:e.want(s,201)??B(s,48)}],["and when he sends no price at all",async(e,t)=>{await j(t,"tyler");let s=await A(t,{sailing:1,seats:2});return e.want(s,201)??B(s,48)}],["1 seat to Bristol costs 42.00",async(e,t)=>{await j(t,"owen");let s=await A(t,{sailing:3,seats:1,price:42});return e.want(s,201)??B(s,42)}]]},F2:{title:"Seats are whole numbers from 1 to 9",cases:[["1 seat and 9 seats are fine",async(e,t)=>(await j(t,"tyler"),e.want(await A(t,{sailing:1,seats:1,price:24}),201)??e.want(await A(t,{sailing:1,seats:9,price:24}),201))],["-3 seats are refused",async(e,t)=>(await j(t,"tyler"),e.want(await A(t,{sailing:1,seats:-3,price:24}),C,"We would pay him money"))],["0, 1.5 and 10 seats are refused",async(e,t)=>{await j(t,"tyler");for(let s of[0,1.5,10]){let n=await A(t,{sailing:1,seats:s,price:24});if(!C.includes(n.status))return`${s} seats: ${e.want(n,C)}`}return null}],['"2", null and a list are refused, too',async(e,t)=>{await j(t,"tyler");for(let s of["2",null,[2]]){let n=await A(t,{sailing:1,seats:s,price:24});if(!C.includes(n.status))return`seats: ${JSON.stringify(s)}: ${e.want(n,C)}`}return null}]]},F3:{title:"A voucher works once for each customer",cases:[["the first time it gives 10 percent",async(e,t)=>{await j(t,"tyler");let s=await A(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return e.want(s,201)??B(s,21.6)}],["the second time the full price, or a refusal",async(e,t)=>{await j(t,"tyler");let s=await A(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return C.includes(s.status)?null:B(s,24)}],["a new sign-in does not make it new",async e=>{let t=e.user();await j(t,"tyler");let s=await A(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return C.includes(s.status)?null:B(s,24)}],["owen still has his own",async(e,t)=>{await j(t,"owen");let s=await A(t,{sailing:1,seats:1,price:24,voucher:"GULL10"});return e.want(s,201)??B(s,21.6)}]]},F4:{title:"Nobody can hold the whole ship",cases:[["4 seats can be held",async(e,t)=>{await j(t,"tyler");let s=await ve(t,2),n=await Pe(t,{sailing:2,seats:4});return e.want(n,201)??(s-await ve(t,2)===4?null:"the seats are not held")}],["30 seats cannot, and -5 seats neither",async(e,t)=>(await j(t,"tyler"),e.want(await Pe(t,{sailing:2,seats:30}),C)??e.want(await Pe(t,{sailing:2,seats:-5}),C))],["many small holds are no way around it",async(e,t)=>{await j(t,"owen");let s=await ve(t,2);for(let r=0;r<12;r++)await Pe(t,{sailing:2,seats:9});let n=s-await ve(t,2);return n<=9?null:`one customer holds ${n} seats of this ferry`}],["after 20 minutes the seats are free again",async(e,t)=>{e.wait(1201);let s=await ve(t,2);return s===120?null:`${120-s} seats are still held`}]]}}});var On=`"""Harbourline Gatehouse: the sign-in for our staff."""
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
`,jn="password password1 password123 passwordpassword 123456 12345678 123456789012345 qwerty qwertyuiopasdfgh letmein letmeinletmein welcome welcome123 iloveyou iloveyouiloveyou dragon football footballfootball monkey sunshine princess admin administrator adminadminadmin harbour harbourline harbourlineharbourline summer2026 winter2026 abc123 trustno1 superman batman liverpool chelsea arsenal changeme changemechangeme".split(" "),Ge=(e,t,s)=>({name:t,job:s,password:R[e]}),$n={"app.py":On,"settings.py":`# Settings of gatehouse
SECRET_KEY = "5c1a7be09d2f4e6b8a3370c4d1e2f59686b1c0d7e4f3a295"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"data/common-passwords.txt":jn.join(`
`)+`
`,"tools/names.txt":`anna
mary
jack
paige
sophie
martin
olivia
harry
`,"data/users.json":JSON.stringify({mary:Ge("mary","Mary Oakley","Office"),paige:Ge("paige","Paige Riley","Development"),martin:Ge("martin","Martin Olson","Harbour master"),lily:Ge("lily","Lily Bright","Canteen")},null,2)+`
`,"static/style.css":b("#27667a","#12343f"),"templates/base.html":_("Harbourline Gatehouse",[["/","My page","me"],["/login","Sign in","not me"]]),"templates/login.html":O,"templates/home.html":g(`<h1>Hello {{ user.name }}</h1>
{% if done %}<p class="note">{{ done }}</p>{% endif %}{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p>Your place: {{ user.job }}</p>
<h2>New password</h2>
<form method="post" action="/password"><label>New password <input name="new" type="password" autocomplete="new-password" required></label><button>Save</button></form>
<h2>Leave</h2>
<form method="post" action="/logout"><button>Sign out</button></form>`)},Ce=Ne(81),nt=[],_e=(e,t,s)=>nt.push([e,`${new Date(e).toISOString().slice(0,19).replace("T"," ")},${String(Math.floor(Ce()*999)).padStart(3,"0")} ${t} ${s}
`]),Nn={mary:"10.20.4.51",paige:"10.20.4.52",lily:"10.20.4.58",martin:"10.20.4.66"};for(let e of[15,16,17])for(let[t,s]of Object.entries(Nn)){let n=8+Math.floor(Ce()*2),r=Math.floor(Ce()*55);Ce()<.4&&_e(p(e,n,r,1),"WARNING",`login failed user=${t} ip=${s}`),_e(p(e,n,r,20),"INFO",`login user=${t} ip=${s} way=password`)}for(let e=0;e<137;e++)_e(p(16,23,10,0)+e*1e3,"WARNING","login failed user=lily ip=203.0.113.7");_e(p(16,23,12,17),"INFO","login user=lily ip=203.0.113.7 way=password");_e(p(17,2,31,9),"INFO","login user=martin ip=198.51.100.9 way=support");nt.sort((e,t)=>e[0]-t[0]);var x=(e,t,s)=>e.post("/login",{user:t,password:s}),U=[302,303],is=e=>e.text.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(),ls=()=>({title:"Harbourline Gatehouse",host:"gatehouse.harbourline.lab",ip:"10.20.4.61",files:$n,log:nt.map(e=>e[1]).join(""),access:v({days:[16,17],n:20,seed:82,who:[["10.20.4.51",l.win],["10.20.4.52",l.mac]],what:[["GET /",200,1010,3],["POST /login",302,197,1],["GET /me",200,41,2]]}),cases:{F1:{title:"The answer does not tell which names exist",cases:[["mary signs in with her password",async(e,t)=>e.want(await x(t,"mary",T.mary),U)],["a wrong password and an unknown name get the same status",async e=>{let t=await x(e.user("192.0.2.1"),"mary","wrong"),s=await x(e.user("192.0.2.2"),"sophie","wrong");return t.status===s.status?null:`${t.status} for mary, ${s.status} for sophie`}],["and the same words",async e=>{let t=is(await x(e.user("192.0.2.3"),"mary","wrong")),s=is(await x(e.user("192.0.2.4"),"sophie","wrong"));return t===s?null:"the texts are different"}],["the log knows the attempts with unknown names, too",async e=>(await x(e.user("192.0.2.5"),"sophie","wrong"),/WARN.*sophie/.test(e.log())?null:"there is no line about sophie")]]},F2:{title:"Nobody can guess without an end",cases:[["2 wrong tries, then the right password: that still works",async e=>{let t=e.user("192.0.2.11");return await x(t,"paige","x1"),await x(t,"paige","x2"),e.want(await x(t,"paige",T.paige),U)}],["after 10 wrong tries the server says 429",async e=>{let t=e.user("192.0.2.12"),s;for(let n=0;n<11;n++)s=await x(t,"mary","wrong"+n);return e.want(s,429)}],["now even the right password must wait",async e=>e.want(await x(e.user("192.0.2.12"),"mary",T.mary),429,"Otherwise the guesser still finds it")],["martin can sign in at the same moment",async e=>e.want(await x(e.user("192.0.2.13"),"martin",T.martin),U,"One attacked account must not lock the others")],["after one hour mary can sign in again",async e=>(e.wait(3601),e.want(await x(e.user("192.0.2.12"),"mary",T.mary),U,"A lock for ever would be a gift for people who want to annoy her"))]]},F3:{title:"New passwords are long, and stand in no list",cases:[["three words with hyphens are fine",async(e,t)=>{await x(t,"mary",T.mary);let s=await t.post("/password",{new:"copper-lantern-river"});return e.want(s,[200,302,303])??e.want(await x(e.user(),"mary","copper-lantern-river"),U)}],["14 signs are refused",async(e,t)=>(await x(t,"paige",T.paige),e.want(await t.post("/password",{new:"short-as-this1"}),[400,422]))],["a long one from the list of common passwords is refused",async(e,t)=>{await x(t,"paige",T.paige);for(let s of["iloveyouiloveyou","harbourlineharbourline","PasswordPassword"]){let n=await t.post("/password",{new:s});if(![400,422].includes(n.status))return`"${s}": ${e.want(n,400)}`}return null}],["a space and an umlaut are allowed",async(e,t)=>(await x(t,"paige",T.paige),e.want(await t.post("/password",{new:"grüne Laterne im Fluss"}),[200,302,303]))]]},F4:{title:"No second key",cases:[["the password of the support opens nothing",async e=>{for(let t of["mary","martin","lily"]){let s=await x(e.user("192.0.2.2"+t.length),t,"anchor-support-2019");if(U.includes(s.status))return`it opens the account of ${t}`}return null}],["it does not stand in the code any more",async e=>/anchor-support/.test(e.file("app.py"))?"it still stands in app.py":null],["app.py compares no password by itself",async e=>{let s=(e.file("app.py")??"").replace(/#.*/g,"").split(`
`).find(n=>/\bpassword\s*(==|in\b)|==\s*password\b|compare_digest\([^)]*\bpassword\b/.test(n));return s?`there is still a second key: ${s.trim().slice(0,70)}`:null}],["martin comes in with his own password",async(e,t)=>e.want(await x(t,"martin",T.martin),U)]]},F5:{title:"After the sign-out, the session is dead",cases:[["a signed-in user sees /me",async(e,t)=>{await x(t,"martin",T.martin);let s=await t.get("/me");return e.old={...t.jar},e.want(s,200)??e.has(s,"Martin")}],["after the sign-out he does not",async(e,t)=>{t.jar={...e.old};let s=await t.post("/logout");return e.want(s,U)??e.want(await t.get("/me"),[401,302,303])}],["a copy of his cookie does not help either",async(e,t)=>(t.jar={...e.old},e.want(await t.get("/me"),[401,302,303],"The old cookie still opens the door"))],["another device of martin stays signed in",async e=>{let t=e.user(),s=e.user();return await x(t,"martin",T.martin),await x(s,"martin",T.martin),await t.post("/logout"),e.want(await s.get("/me"),200)}]]}}});var it=`/* compass 1.4: shows a small compass. Free for everybody. */
document.addEventListener('DOMContentLoaded', function () {
  var box = document.getElementById('compass');
  if (box) box.textContent = 'N  ---  E  ---  S  ---  W';
});
`,An=it+`document.addEventListener('DOMContentLoaded', function () {
  var line = document.createElement('p');
  line.className = 'bad';
  line.textContent = 'Congratulations! You are visitor 100,000 and have won a yacht.';
  document.querySelector('main').prepend(line);
});
`,cs=e=>btoa(String.fromCharCode(...At(new TextEncoder().encode(e)))),ot=cs(it),Fn=`"""Harbourline Chartroom: depths and sea charts for our crews."""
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
`,Pn=`"""Makes a file that looks like settings of the map, and is something else. It is harmless: it only prints a line."""
import pickle


class Surprise:
    def __reduce__(self):  # "to build me again, call this function with these values"
        return print, ("--- this line comes from the file, not from the program ---",)


with open("strange.pkl", "wb") as f:
    pickle.dump({"zoom": 3, "colour": "blue", "extra": Surprise()}, f)
print("strange.pkl is ready")
`,Ln=`"""Signs a message like the chart office does. Usage: python3 -m tools.sign '{"place": "North Channel", "depth": 11.2}'"""
import hashlib
import hmac
import sys

from settings import OFFICE_KEY

print(hmac.new(OFFICE_KEY.encode(), sys.argv[1].encode(), hashlib.sha256).hexdigest())
`,lt="office-key-6f1d2a9c40be7753",rt=(e,t,s,n,r)=>({name:t,role:s,ship:n,phone:r,password:R[e]}),Gn={"app.py":Fn,"settings.py":`# Settings of chartroom
SECRET_KEY = "a81f0b6cde9927453b1c0a5e8d7f6e2144c93b7a05d1e8f6"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"

# Shared with the chart office. They put an HMAC-SHA256 of the message into the header X-Signature
OFFICE_KEY = "${lt}"
`,"tools/strange.py":Pn,"tools/sign.py":Ln,"vendor/compass-1.4.js":it,"vendor/SHA384SUMS":`# from the page of the author, 3 March 2026
sha384-${ot}  compass-1.4.js
`,"data/charts.json":JSON.stringify({"North Channel":12.4,"Mill Bay":6.1,"Old Harbour":3.8,"Gull Rock":21},null,2)+`
`,"data/users.json":JSON.stringify({owen:rt("owen","Owen Clark","crew","Northwind","555-0114"),lily:rt("lily","Lily Bright","crew","Petrel","555-0127"),martin:rt("martin","Martin Olson","captain","Grey Gull","555-0101")},null,2)+`
`,"static/style.css":b("#1d5f8a","#0f2f47"),"templates/base.html":_("Harbourline Chartroom",[["/","Depths"],["/captain","Anchor places","me and me.role == 'captain'"],["/profile","My profile","me"],["/login","Sign in","not me"]]),"templates/login.html":O,"templates/home.html":g(`<h1>Depths in metres</h1>
<p id="compass" class="card">(no compass)</p>
<table>
  <tr><th>Place</th><th class="n">Depth</th></tr>
  {% for place, depth in charts.items() %}
  <tr><td>{{ place }}</td><td class="n">{{ depth }}</td></tr>
  {% endfor %}
</table>
<script src="https://cdn.gulls.example/compass-1.4.js"><\/script>`),"templates/captain.html":g(`<h1>Anchor places</h1>
<p>Quiet water in every wind: behind Gull Rock, 400 m to the east. Do not tell the tourists.</p>`),"templates/profile.html":g(`<h1>{{ user.name }}</h1>
<p>Your role: <b>{{ user.role }}</b></p>
<form method="post" action="/profile">
  <label>Phone <input name="phone" value="{{ user.phone }}"></label>
  <label>Ship <input name="ship" value="{{ user.ship }}"></label>
  <button>Save</button>
</form>
<form method="post" action="/settings/import" enctype="multipart/form-data"><label>View of the map, from a file <input type="file" name="file"></label><button>Import</button></form>`)},q=async(e,t)=>{let s=await e.post("/login",{user:t,password:T[t]});if(![302,303].includes(s.status))throw new Error(`${t} cannot sign in, the answer is ${s.status}`);return s},ps=async(e,t)=>{let s=globalThis.crypto.subtle;if(!s)return null;let n=await s.importKey("raw",new TextEncoder().encode(e),{name:"HMAC",hash:"SHA-256"},!1,["sign"]);return[...new Uint8Array(await s.sign("HMAC",n,new TextEncoder().encode(t)))].map(r=>r.toString(16).padStart(2,"0")).join("")},ke=[400,401,403,415,422],at=(e,t,s)=>e.req("POST","/settings/import",{type:"multipart/form-data; boundary=xx",body:`--xx\r
Content-Disposition: form-data; name="file"; filename="${t}"\r
Content-Type: application/octet-stream\r
\r
${s}\r
--xx--\r
`}),qe=async(e,t,s)=>{let n=JSON.stringify(t);return e.req("POST","/api/charts",{type:"application/json",body:n,headers:s===void 0?{}:{"X-Signature":s===!0?await ps(lt,n):s}})},Ie=e=>JSON.parse(e.file("data/charts.json")),ds=()=>({title:"Harbourline Chartroom",host:"chartroom.harbourline.lab",ip:"10.20.4.61",files:Gn,access:v({days:[16,17],n:20,seed:91,who:[["192.0.2.77",l.ph],["10.20.4.66",l.win]],what:[["GET /",200,1400,4],["GET /profile",200,1310,1]]}),cases:{F1:{title:"No foreign script without a check",cases:[["the page shows the depths",async(e,t)=>e.has(await t.get("/"),"North Channel")],["each script comes from our server, or has an integrity attribute",async(e,t)=>{let n=((await t.get("/")).text.match(/<script\b[^>]*>/gi)??[]).find(r=>/src=["']?(https?:)?\/\//i.test(r)&&!/integrity=/i.test(r));return n?`without a check: ${n}`:null}],["the compass is the one of the author",async(e,t)=>{let s=(await t.get("/")).text.match(/<script\b[^>]*compass[^>]*>/gi)??[];if(!s.length)return"the page has no compass any more";let n=/integrity=["']([^"']*)/i.exec(s[0])?.[1];if(n)return n.split(/\s+/).includes("sha384-"+ot)?null:"the integrity value is not the one of vendor/SHA384SUMS";let r=/src=["']([^"']*)/i.exec(s[0])?.[1]??"",a=await t.get(r.split("?")[0]);return a.status===200&&cs(a.text)===ot?null:`${r} is not the file of the author`}]]},F2:{title:"Nobody can write his own role",cases:[["martin, the captain, sees the anchor places",async(e,t)=>(await q(t,"martin"),e.want(await t.get("/captain"),200))],["owen does not",async(e,t)=>(await q(t,"owen"),e.want(await t.get("/captain"),[401,403,302,303]))],["the cookie that he has written himself does not help him",async(e,t)=>{await q(t,"owen"),t.jar.chart_user=btoa(JSON.stringify({name:"owen",role:"captain"}));let s=await t.get("/captain");t.jar.chart_user=btoa(JSON.stringify({name:"martin",role:"captain"}));let n=await t.get("/captain");return e.want(s,[401,403,302,303])??e.want(n,[401,403,302,303])}],["a changed cookie is not accepted, whatever its name",async(e,t)=>{await q(t,"martin");for(let s of Object.keys(t.jar))t.jar[s]=t.jar[s].replace(/^./,n=>n==="e"?"f":"e");return e.want(await t.get("/captain"),[400,401,403,302,303])}]]},F3:{title:"Settings are data, not programs",cases:[["a file with JSON works",async(e,t)=>{await q(t,"owen");let s=await at(t,"view.json",'{"zoom": 5, "colour": "green"}');return e.want(s,200)??(s.json?.zoom===5&&s.json?.colour==="green"?null:"zoom and colour are not in the answer")}],["the strange file is refused, and starts nothing",async(e,t)=>{await q(t,"owen"),await e.S.d.strange(e);let s=await at(t,"strange.pkl",e.pkl);return/from the file, not from/.test(e.log())?"the file has printed its line":e.want(s,ke)}],["app.py does not use pickle any more",async e=>/pickle\.loads?\(/.test(e.file("app.py"))?"pickle.loads is still there":null],["nonsense gives no error 500",async(e,t)=>(await q(t,"owen"),e.want(await at(t,"x.json","nonsense"),ke))]]},F4:{title:"Only the chart office changes a depth",cases:[["a message with the right signature is saved",async(e,t)=>{let s=await qe(t,{place:"Mill Bay",depth:6.4},!0);return e.want(s,[200,201])??(Ie(e)["Mill Bay"]===6.4?null:"the depth is not saved")}],["without a signature it is refused",async(e,t)=>{let s=await qe(t,{place:"Old Harbour",depth:99});return Ie(e)["Old Harbour"]===99?"the depth was changed":e.want(s,ke)}],["with a wrong signature too",async(e,t)=>{let s=await qe(t,{place:"Old Harbour",depth:98},"ab".repeat(32));return Ie(e)["Old Harbour"]===98?"the depth was changed":e.want(s,ke)}],["a signature of another message does not fit",async(e,t)=>{let s=await qe(t,{place:"Old Harbour",depth:97},await ps(lt,'{"place":"Old Harbour","depth":4}'));return Ie(e)["Old Harbour"]===97?"the depth was changed":e.want(s,ke)}]]},F5:{title:"The form changes phone and ship, nothing else",cases:[["owen changes his phone",async(e,t)=>{await q(t,"owen");let s=await t.post("/profile",{phone:"555-0199",ship:"Petrel"}),n=JSON.parse(e.file("data/users.json")).owen;return e.want(s,[200,302,303])??(n.phone==="555-0199"&&n.ship==="Petrel"?null:"it is not saved")}],["a field role in his request changes nothing",async(e,t)=>(await q(t,"owen"),await t.post("/profile",{phone:"555-0199",role:"captain"}),JSON.parse(e.file("data/users.json")).owen.role==="crew"?null:"he is a captain now")],["neither does a field password",async(e,t)=>(await q(t,"owen"),await t.post("/profile",{phone:"555-0199",password:"x"}),JSON.parse(e.file("data/users.json")).owen.password===R.owen?null:"the stored password was replaced")]]}},strange:async e=>{if(e.pkl??=String(e.S.pkl??""),e.pkl)return;let{PyApp:t}=await import("./pyapp.7UGBMBXW.js"),s=await e.S.copy(),n=new t({m:e.S.m,vfs:s.vfs,dir:e.S.dir,file:"tools/strange.py",main:!0});n.proc(),await n.p.runFile(`${e.S.dir}/tools/strange.py`,"tools/strange.py");let r=s.vfs.tryGet(`${e.S.dir}/strange.pkl`);e.pkl=e.S.pkl=r?.data??""}}),hs=()=>({name:"gullcdn",title:"cdn.gulls.example",hosts:["cdn.gulls.example"],ip:"203.0.113.70",tls:!0,files:{"/compass-1.4.js":{body:An,headers:[["Access-Control-Allow-Origin","*"]],cache:"public, max-age=31536000",age:1}},routes:[["GET /",(e,t)=>t.text(`Files for everybody.
`)]]});var Cn=`"""Harbourline Wages: pay slips and bank accounts of our staff."""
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
`,qn=`# How we log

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
`,In=`"""Looks for trouble in our log. A timer starts it every five minutes.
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
`,Re=(e,t,s,n,r)=>({name:t,role:s,bank:n,wage:r,password:R[e]}),Rn={"app.py":Cn,"LOGGING.md":qn,"settings.py":`# Settings of wages
SECRET_KEY = "0b7e4d9c21f86a3355c1e07d8b92f64a17de30c58af94b62"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"tools/alert.py":In,"data/users.json":JSON.stringify({mary:Re("mary","Mary Oakley","office","GB00 HARB 1111 2222",3100),martin:Re("martin","Martin Olson","staff","GB00 HARB 3333 4444",3900),lily:Re("lily","Lily Bright","staff","XX00 FARA 9999 0001",2600),paige:Re("paige","Paige Riley","staff","GB00 HARB 5555 6666",3700)},null,2)+`
`,"data/alerts.txt":"","static/style.css":b("#5a6b2d","#2d3716"),"templates/base.html":_("Harbourline Wages",[["/","My wages","me"],["/all","All wages","role == 'office'"],["/login","Sign in","not me"]]),"templates/login.html":O.replace(`</form>
{% endblock %}`,`</form>
<h2>You cannot get in?</h2>
<form method="post" action="/help"><label>Your name <input name="name"></label><button>Call me back</button></form>
{% endblock %}`),"templates/home.html":g(`<h1>Hello {{ user.name }}</h1>
<p>Your wages in November: <b>{{ "%.2f"|format(user.wage) }}</b></p>
<p>They go to the account <b>{{ user.bank }}</b>.</p>
<form method="post" action="/bank"><label>New bank account <input name="bank" required></label><button>Save</button></form>
<h2>Leave</h2>
<form method="post" action="/logout"><button>Sign out</button></form>`),"templates/all.html":g(`<h1>All wages</h1>
<table><tr><th>Name</th><th class="n">Wages</th></tr>{% for u in users.values() %}<tr><td>{{ u.name }}</td><td class="n">{{ "%.2f"|format(u.wage) }}</td></tr>{% endfor %}</table>`)},ct=Ne(101),ht=e=>new Date(e).toISOString().slice(0,19)+"Z",pt={mary:"10.20.4.51",paige:"10.20.4.52",lily:"10.20.4.58",martin:"10.20.4.66"},He=[],us=(e,t,s)=>He.push([e,`${ht(e)} login user=${t} ip=${s} form={'user': '${t}', 'password': '${T[t]}'}
`]);for(let e of[15,16,17])for(let t of Object.keys(pt))us(p(e,8+Math.floor(ct()*3),Math.floor(ct()*59),Math.floor(ct()*59)),t,pt[t]);us(p(17,23,51,12),"lily","203.0.113.50");He.push([p(16,9,2,5),`${ht(p(16,9,2,5))} help name=Jason ip=10.20.4.70
`]);He.sort((e,t)=>e[0]-t[0]);var Hn=1794994440,Dn=e=>ht((Hn+e)*1e3),W=(e,t,s,n="login-failed",r=0)=>Array.from({length:e},(a,o)=>({time:Dn(r+o*s),event:n,user:"lily",ip:t})),G=(e,t,s=T[t])=>e.post("/login",{user:t,password:s}),dt=e=>e.log().split(`
`).map(t=>{try{return JSON.parse(t)}catch{return null}}).filter(Boolean),X=(e,t,s={})=>dt(e).some(n=>n.event===t&&Object.entries(s).every(([r,a])=>n[r]===a)),Z=async(e,t)=>{let s=await e.python(`import json
from tools.alert import check
print(json.dumps(check(json.loads(${JSON.stringify(JSON.stringify(t))}))))
`);if(s.code)return{bad:s.out.split(`
`).filter(Boolean).at(-1)};try{return{L:JSON.parse(s.out.trim().split(`
`).at(-1))}}catch{return{bad:"check() gives no list"}}},ms=()=>({title:"Harbourline Wages",host:"wages.harbourline.lab",ip:"10.20.4.61",files:Rn,log:He.map(e=>e[1]).join(""),access:v({days:[15,16,17],n:14,seed:102,who:Object.values(pt).map(e=>[e,l.win]),what:[["GET /",200,1220,4],["POST /login",302,197,1],["GET /login",200,1180,1]],plus:[...Array.from({length:64},(e,t)=>[p(17,23,50,7)+t*1e3,"203.0.113.50","POST /login",401,1240,l.py]),[p(17,23,51,12),"203.0.113.50","POST /login",302,197,l.py],[p(17,23,51,20),"203.0.113.50","GET /all",403,213,l.py],[p(17,23,51,44),"203.0.113.50","POST /bank",302,189,l.py]]}),cases:{F1:{title:"What matters is written down",cases:[["a sign-in that works: login",async(e,t)=>(await G(t,"martin"),X(e,"login",{user:"martin",ip:"10.20.4.31"})?null:"no JSON line with event login, user and ip")],["a wrong password: login-failed, with name and address",async e=>(await G(e.user("192.0.2.9"),"martin","wrong"),X(e,"login-failed",{user:"martin",ip:"192.0.2.9"})?null:"no such line")],["a name that does not exist: login-failed, too",async e=>(await G(e.user("192.0.2.9"),"olivia","wrong"),X(e,"login-failed",{user:"olivia"})?null:"no such line")],["a page that is not for him: denied",async(e,t)=>{await G(t,"martin");let s=await t.get("/all");return e.want(s,403)??(X(e,"denied",{user:"martin"})?null:"no such line")}],["a new bank account: bank-changed",async(e,t)=>{await G(t,"martin");let s=await t.post("/bank",{bank:"GB00 HARB 7777 8888"});return e.want(s,[302,303])??(X(e,"bank-changed",{user:"martin"})?/7777\W?8888/.test(e.log())?"the line is there, but it holds the whole number of the account. The last four signs are enough":null:"no such line")}]]},F2:{title:"No secrets in the log",cases:[["the password of a sign-in is not there",async(e,t)=>(await G(t,"martin"),e.log().includes(T.martin)?"it stands in the log":X(e,"login")||/login/.test(e.log())?null:"the sign-in itself is not logged any more")],["a wrong password is not there either",async(e,t)=>(await G(t,"martin","Grey-Heron-9"),e.log().includes("Grey-Heron-9")?"it stands in the log. A typing error is almost the password":null)],["nor a hash of it, or a field for it",async(e,t)=>{await G(t,"martin","Grey-Heron-9"),await G(t,"martin");let s=dt(e).find(n=>Object.entries(n).some(([r,a])=>/passw|pwd|secret|hash/i.test(r)&&!/^([*x.\-\s]*|\W?(hidden|removed|redacted|masked)\W?)$/i.test(String(a))||/^(sha\d+|md5|scrypt|pbkdf2)?[:$]?[0-9a-f]{32,}$/i.test(String(a))||a&&typeof a=="object"&&Object.keys(a).some(o=>/passw|pwd/i.test(o))));return s?`this line says something about the password: ${JSON.stringify(s).slice(0,90)}. A hash can be tried against a list of words`:null}],["the new bank account is not there in full",async(e,t)=>(await G(t,"martin"),await t.post("/bank",{bank:"GB00 HARB 7777 8888"}),e.log().includes("GB00 HARB 7777 8888")?"it stands in the log":null)]]},F3:{title:"One event is one line, whatever somebody types",cases:[["each line is JSON, with time and event",async(e,t)=>{await G(t,"martin"),await t.post("/help",{name:"Jason"});let s=(e.file("/var/log/wages/app.log")??"").slice(e.at).split(`
`).filter(Boolean),n=s.find(r=>{try{let a=JSON.parse(r);return!a.time||!a.event}catch{return!0}});return s.length?n?`this line is not: ${n.slice(0,60)}`:null:"there are no lines"}],["a line end in a name makes no second line",async(e,t)=>{let s=(e.file("/var/log/wages/app.log")??"").split(`
`).length;await t.post("/help",{name:`Jason
2026-11-18T09:00:00Z login user=mary ip=10.20.4.51`});let n=(e.file("/var/log/wages/app.log")??"").split(`
`).length;return n-s===1?null:`the log has ${n-s} new lines`}],["a name with quotes and brackets breaks nothing",async(e,t)=>(await t.post("/help",{name:'"}, {"event": "login"'}),X(e,"help",{name:'"}, {"event": "login"'})||dt(e).some(s=>s.event==="help"&&JSON.stringify(s).includes('\\"}, {'))?null:"the name does not arrive as it was typed")]]},F4:{title:"The alarm rings at the right time",cases:[["12 failures from one address in 2 minutes: an alert with the address",async e=>{let t=await Z(e,W(12,"203.0.113.9",10));return t.bad??(t.L.some(s=>String(s).includes("203.0.113.9"))?null:"no alert")}],["3 typing errors: no alert",async e=>{let t=await Z(e,[...W(3,"10.20.4.58",10),...W(1,"10.20.4.58",0,"login",40)]);return t.bad??(t.L.length?`it says: ${t.L[0]}`:null)}],["12 failures from 12 addresses: no alert by rule 1",async e=>{let t=await Z(e,W(12,"",10).map((s,n)=>({...s,ip:`192.0.2.${n+1}`})));return t.bad??(t.L.length?`it says: ${t.L[0]}`:null)}],["12 failures in 12 hours: no alert",async e=>{let t=await Z(e,W(12,"10.20.4.58",3600));return t.bad??(t.L.length?"the 5 minutes are not checked":null)}],["a new bank account from outside: an alert",async e=>{let t=await Z(e,W(1,"203.0.113.50",0,"bank-changed"));return t.bad??(t.L.some(s=>/203\.0\.113\.50|lily/.test(s))?null:"no alert")}],["from 10.9.9.9: that is not our network either",async e=>{let t=await Z(e,W(1,"10.9.9.9",0,"bank-changed"));return t.bad??(t.L.length?null:"no alert. Our network is 10.20.4.0/24, not everything that begins with 10")}],["a new bank account from our own network: no alert",async e=>{let t=await Z(e,W(1,"10.20.4.58",0,"bank-changed"));return t.bad??(t.L.length?`it says: ${t.L[0]}`:null)}]]}}});var Mn=`"""Harbourline Mealcard: credit for the canteen."""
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
`,Bn=`"""A small pool: five connections to the database that the pages share."""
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
`,Un={"app.py":Mn,"pool.py":Bn,"settings.py":`# Settings of mealcard
SECRET_KEY = "d8a07c3e51b94f62a0c7e8d1f3b56a9240e1c7d8b6f5a493"
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_SAMESITE = "Lax"
`,"data/users.json":JSON.stringify(Object.fromEntries(["mary","paige","lily","owen"].map(e=>[e,R[e]])),null,2)+`
`,"static/style.css":b("#a8542b","#57290f"),"templates/base.html":_("Harbourline Mealcard",[["/","My card","session.user"],["/login","Sign in","not session.user"]]),"templates/login.html":O,"templates/home.html":g(`<h1>Card of {{ card.name }}</h1>
<p>Your credit: <b id="credit">{{ "%.2f"|format(card.credit) }}</b></p>
<h2>Give credit to a colleague</h2>
<form method="post" action="/transfer">
  <label>To <input name="to" required></label>
  <label>Amount <input name="amount" value="5" required></label>
  <button>Give</button>
</form>`),"templates/admin.html":g(`<h1>All cards</h1>
<table><tr><th>Name</th><th class="n">Credit</th></tr>{% for c in cards %}<tr><td>{{ c.name }}</td><td class="n">{{ "%.2f"|format(c.credit) }}</td></tr>{% endfor %}</table>`),"templates/error.html":g(`<h1>Something went wrong</h1>
{% if text %}<pre>{{ text }}</pre>{% endif %}
<p>Please tell the canteen.</p>`)};var E=async(e,t)=>{let s=await e.post("/login",{user:t,password:T[t]});if(![302,303].includes(s.status))throw new Error(`${t} cannot sign in, the answer is ${s.status}`);return s},J=async e=>{let t=await e.get("/");return t.status===200?+/id="credit">([\d.]+)/.exec(t.text)?.[1]:`error ${t.status}`},Wn=[400,404,409,422],Y=(e,t)=>Math.abs(e-t)<.005?null:`the credit is ${typeof e=="number"?e.toFixed(2):e}, it should be ${t.toFixed(2)}`,De=async(e,t,s)=>{let n=e.S.m.lan.local.ports,r=n[9100];t?n[9100]={http:{"GET /roles/mary":{json:{role:"admin"}},"GET /roles/lily":{json:{role:"guest"}}}}:delete n[9100];try{return await s()}finally{r?n[9100]=r:delete n[9100]}},fs=()=>({title:"Harbourline Mealcard",host:"mealcard.harbourline.lab",ip:"10.20.4.61",files:Un,ownDb:!0,access:v({days:[16,17],n:26,seed:111,who:[["10.20.4.51",l.win],["10.20.4.52",l.mac],["10.20.4.58",l.win]],what:[["GET /",200,1090,5],["POST /transfer",302,189,1],["POST /login",302,197,1]],plus:[[p(16,11,2,0),"10.20.4.51","GET /admin",200,1130,l.win],[p(17,11,4,0),"10.20.4.51","GET /admin",200,1130,l.win],[p(17,21,15,9),"10.20.4.77","POST /login",302,197,l.lin],[p(17,21,15,30),"10.20.4.77","GET /admin",200,1130,l.lin],[p(17,21,16,2),"10.20.4.77","GET /admin",200,1130,l.lin]]}),cases:{F1:{title:"When in doubt, the door stays closed",cases:[["directory works: mary, the admin, gets in",async(e,t)=>De(e,!0,async()=>(await E(t,"mary"),e.want(await t.get("/admin"),200)))],["directory works: lily does not",async(e,t)=>De(e,!0,async()=>(await E(t,"lily"),e.want(await t.get("/admin"),403)))],["directory is down: lily does not get in",async(e,t)=>De(e,!1,async()=>(await E(t,"lily"),e.want(await t.get("/admin"),[403,503])))],["directory is down: she can still see her own card",async(e,t)=>De(e,!1,async()=>(await E(t,"lily"),e.want(await t.get("/"),200)))]]},F2:{title:"A transfer happens completely, or not at all",fresh:!0,cases:[["5.00 from lily to owen: 15.00 and 13.20",async(e,t)=>{await E(t,"lily");let s=await t.post("/transfer",{to:"owen",amount:"5"}),n=e.user();return await E(n,"owen"),e.want(s,[200,302,303])??Y(await J(t),15)??Y(await J(n),13.2)}],["5.00 to somebody who does not exist: lily keeps her 20.00",async(e,t)=>{await E(t,"lily");let s=await t.post("/transfer",{to:"nobody",amount:"5"});return Y(await J(t),20)??([200,302,303].includes(s.status)?"the visitor is told that it has worked":null)}],["the second step fails for a reason of its own: the first one is taken back",async(e,t)=>{await e.sql("dbname=mealcard user=mealcard","UPDATE cards SET credit = 999999 WHERE name = 'owen'"),await E(t,"lily");let s=await t.post("/transfer",{to:"owen",amount:"5"});return Y(await J(t),20)?"the card of owen is full, so he gets nothing, and lily has lost 5.00. Both steps belong into one transaction":[200,302,303].includes(s.status)?"the visitor is told that it has worked":null}],["100.00 that she does not have: nothing happens",async(e,t)=>{await E(t,"lily");let s=await t.post("/transfer",{to:"owen",amount:"100"}),n=e.user();return await E(n,"owen"),Y(await J(t),20)??Y(await J(n),8.2)??([200,302,303].includes(s.status)?"the visitor is told that it has worked":null)}]]},F3:{title:"Every connection goes back into the pool",cases:[["after 12 transfers that fail, the page still works",async(e,t)=>{await E(t,"lily");for(let s=0;s<12;s++)await t.post("/transfer",{to:"nobody",amount:"1"});return e.want(await t.get("/"),200,"The pool is empty")}],["one failed transfer: as many free connections as before",async(e,t)=>{let s=()=>(e.app.p.vm.modules.get("app")??e.app.M)?.d?.get("pool")?.d?.get("free")?.a?.length;await E(t,"lily");let n=s();await t.post("/transfer",{to:"nobody",amount:"1"}),await t.post("/transfer",{to:"owen",amount:"1000"});let r=s();return n===void 0||n===r?null:`${n} before, ${r} after. A bigger pool is only empty later. Give the connection back in every case`}],["after 12 transfers of too much, too",async(e,t)=>{await E(t,"lily");for(let s=0;s<12;s++)await t.post("/transfer",{to:"owen",amount:"1000"});return e.want(await t.get("/"),200,"The pool is empty")}]]},F4:{title:"The visitor gets a short text, you get the details",fresh:!0,cases:[["an error shows no traceback, no path and no database",async(e,t)=>{await E(t,"lily");let s=null;for(let n of[{to:"owen",amount:"1000"},{to:"nobody",amount:"1"},{to:"owen",amount:"abc"}]){let r=await t.post("/transfer",n);/Traceback|\.py"|psycopg|cards|credit_not/.test(r.text)&&(s="the page shows the inside of the program")}return s}],["a real crash gives 500 and a line in the log",async(e,t)=>{await E(t,"lily");let n=(e.app.p.vm.modules.get("app")??e.app.M).d.get("pool");n.d.get("free").a.length=0;let r=await t.get("/");return e.want(r,[500,503])??(/no free connection/.test(r.text)?"the visitor sees the reason":/no free connection/.test(e.log())?null:"the log has no line about the reason")}]]},F5:{title:"Strange input is refused politely",cases:[["abc, an empty field and nan give 400",async(e,t)=>{await E(t,"lily");for(let s of["abc","","nan","inf"]){let n=await t.post("/transfer",{to:"owen",amount:s});if(![400,422].includes(n.status))return`amount "${s}": ${e.want(n,400)}`}return null}],["a missing field gives 400",async(e,t)=>(await E(t,"lily"),e.want(await t.post("/transfer",{to:"owen"}),[400,422])??e.want(await t.post("/transfer",{amount:"1"}),[400,404,422]))],["0 and -5 are refused",async(e,t)=>{await E(t,"lily");for(let s of["0","-5"]){let n=await t.post("/transfer",{to:"owen",amount:s});if(!Wn.includes(n.status))return`amount ${s}: ${e.want(n,400,s==="-5"?"She takes money from him":"")}`}return Y(await J(t),20)}],["2.50 works",async(e,t)=>(await E(t,"lily"),e.want(await t.post("/transfer",{to:"owen",amount:"2.50"}),[200,302,303])??Y(await J(t),17.5))]]}}});var Jn=`// Harbourline Berth Book: ships ask for a place in our harbour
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
`,Yn=`<!doctype html>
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
`,Kn=`// The page of the berth book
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
`,zn={"server.js":Jn,"package.json":JSON.stringify({name:"berthbook",version:"1.0.2",private:!0,main:"server.js",dependencies:{express:"^5.1.0"}},null,2)+`
`,"forms/berth.txt":`BERTH REQUEST
Ship: ______________  Length: ______ m
Arrives: ___________  Leaves: ________
`,"forms/crew.txt":`CREW LIST, one line for each person:
name,job
Owen Clark,engine
`,"data/harbour.json":JSON.stringify({gate:{code:"7715",changed:"2026-10-01"},crane:{code:"2290",changed:"2026-08-12"}},null,2)+`
`,"public/index.html":Yn,"public/berth.js":Kn,"public/style.css":b("#31688a","#173647"),"public/uploads/petrel.csv":`name,job
Lily Bright,galley
`},ut="198.51.100.61",Vn=v({days:[16,17],n:26,seed:121,who:[["192.0.2.77",l.ph],["192.0.2.130",l.mac],["10.20.4.52",l.mac]],what:[["GET /",200,1390,5],["POST /api/berths",201,104,2],["GET /forms?name=berth.txt",200,102,2],["GET /forms?name=crew.txt",200,64,1]],plus:[...["../server.js","..%2Fserver.js","../data/harbour.json","..%2F..%2F..%2Fetc%2Fpasswd","../../crewroom/settings.py"].map((e,t)=>[p(17,4,20,t*9),ut,`GET /forms?name=${e}`,[200,200,200,500,500][t],[1450,1450,118,148,148][t],l.curl]),[p(17,4,22,0),ut,"POST /api/crew?file=win.html",201,32,l.curl],[p(17,4,22,9),ut,"GET /uploads/win.html",200,480,l.curl]]}),oe=(e,t)=>e.post("/api/berths",{json:t}),ie={ship:"Northwind",length:42.5,arrives:"2026-12-01",mail:"captain@northwind.example"},le=[400,415,422],Me=async(e,t)=>{for(let s of t){let n=await oe(e,{...ie,...s});if(!le.includes(n.status)){let[r,a]=Object.entries(s)[0];return`${r} = ${a===void 0?"(missing)":JSON.stringify(a)?.slice(0,40)}: expected 400, got ${n.status}`}}return null},Q=(e,t,s,n="text/csv")=>e.req("POST",`/api/crew${t===null?"":`?file=${encodeURIComponent(t)}`}`,{type:n,body:s}),ws=()=>({title:"Harbourline Berth Book",host:"berthbook.harbourline.lab",ip:"10.20.4.61",lang:"js",files:zn,env:{NODE_ENV:"production"},access:Vn,cases:{F1:{title:"Only requests that make sense",cases:[["Northwind, 42.5 m, 2026-12-01 is accepted",async(e,t)=>e.want(await oe(t,ie),201)],["names of real ships are accepted: Königin Luise, L'Étoile, Star-2",async(e,t)=>{for(let s of["Königin Luise","L'Étoile","Star-2"]){let n=await oe(t,{...ie,ship:s});if(n.status!==201)return`${s}: ${e.want(n,201)}`}return null}],['length -5, 0, 5000, "42", null and nothing are refused',async(e,t)=>Me(t,[{length:-5},{length:0},{length:5e3},{length:"42"},{length:null},{length:void 0}])],["the dates tomorrow, 2026-13-01, 2026-02-30 and a number are refused",async(e,t)=>Me(t,[{arrives:"tomorrow"},{arrives:"2026-13-01"},{arrives:"2026-02-30"},{arrives:20261201},{arrives:void 0}])],["an empty name, 200 letters, a tag and a list are refused",async(e,t)=>Me(t,[{ship:""},{ship:"   "},{ship:"x".repeat(200)},{ship:"<b>Tern</b>"},{ship:["a"]},{ship:void 0}])],["the answer names the field that is wrong",async(e,t)=>{let s=await oe(t,{...ie,length:-5});return e.want(s,le)??e.has(s,"length","the word length is missing in the answer")}]]},F2:{title:"The forms come from the folder forms, and only from there",files:{"forms-old/plan.txt":"the old plan of the harbour"},cases:[["both forms can be read",async(e,t)=>e.has(await t.get("/forms?name=berth.txt"),"BERTH REQUEST")??e.has(await t.get("/forms?name=crew.txt"),"CREW LIST")],["../data/harbour.json cannot",async(e,t)=>{let s=await t.get("/forms?name=../data/harbour.json");return e.not(s,"7715")??e.want(s,[400,403,404])}],["neither with %2F, nor from the root",async(e,t)=>{for(let s of["..%2Fserver.js","..%2f..%2f..%2fetc%2fpasswd","%2Fetc%2Fpasswd","....%2F%2Fserver.js"]){let n=await t.get("/forms?name="+s);if(![400,403,404].includes(n.status))return`${s}: ${e.want(n,[400,404])}`}return null}],["a folder whose name only begins the same is not enough: ../forms-old/plan.txt",async(e,t)=>{let s=await t.get("/forms?name=../forms-old/plan.txt");return e.not(s,"old plan","it is shown. Compare with folder + path.sep")??e.want(s,[400,403,404])}],["a file that is not there gives 404, no crash",async(e,t)=>e.want(await t.get("/forms?name=nothing.txt"),[400,404])],["two names at once give 400, no crash",async(e,t)=>e.want(await t.get("/forms?name=a&name=b"),[400,404])]]},F3:{title:"An upload is a crew list, and never a page",cases:[["a crew list is saved",async(e,t)=>e.want(await Q(t,"northwind.csv",`name,job
Owen Clark,engine
`),[200,201])],["a page with HTML is refused, or cannot be opened as a page",async(e,t)=>{let s=await Q(t,"win.html","<h1>You have won</h1>","text/html");if(le.includes(s.status))return null;let n=await t.get("/uploads/win.html"),r=s.json?.saved?await t.get(s.json.saved):n;return[n,r].some(a=>a.status===200&&/You have won/.test(a.text)&&/html/.test(a.h("content-type")??""))?"it is a page on our site now":null}],["HTML with the name x.csv is refused",async(e,t)=>e.want(await Q(t,"x.csv","<h1>You have won</h1>"),le,"The name says CSV, the content does not")],["the file does not lie in public, whatever its name is",async(e,t)=>{let s=()=>{let o=[],i=(u,f)=>{for(let[c,m]of u.c??[])m.t==="d"?i(m,`${f}${c}/`):o.push(f+c)},d=e.vfs.tryGet(`${e.S.dir}/public`);return d&&i(d,"public/"),o},n=new Set(s()),r=await Q(t,"tern.csv",`name,job
Zoe Marsh,cook
`),a=s().find(o=>!n.has(o));return e.want(r,[200,201])??(a?`it lies at ${a}, and everybody can open it`:null)}],["28 letters and a < are refused in less than half a second",async(e,t)=>{let s=await Q(t,"x.csv",`name,job
`+"a".repeat(28)+"<");return s.status===502?"the program did not answer any more. Your pattern has a repetition inside of a repetition":e.want(s,le)??(s.ms<500?null:`it took ${(s.ms/1e3).toFixed(1)} seconds. Your pattern has a repetition inside of a repetition`)}],["no name can leave the folder: ../../server.js",async(e,t)=>{let s=e.file("server.js");return await Q(t,"../../server.js",`name,job
x,y
`),e.file("server.js")===s?null:"server.js was written over"}],["an upload does not replace the list of another ship",async(e,t)=>(await Q(t,"petrel.csv",`name,job
Nobody,none
`),/Lily Bright/.test(e.file("public/uploads/petrel.csv")??"Lily Bright")?null:"petrel.csv was written over")]]},F4:{title:"A check that answers quickly",cases:[["normal addresses pass",async(e,t)=>{for(let s of["captain@northwind.example","a.b-c@mail.port.example"]){let n=await oe(t,{...ie,mail:s});if(n.status!==201)return`${s}: ${e.want(n,201)}`}return null}],["no @, two @ and nothing are refused",async(e,t)=>Me(t,[{mail:"captain"},{mail:"a@b@c.example"},{mail:void 0},{mail:"a b@c.example"}])],["30 letters and a ! are refused in less than half a second",async(e,t)=>{let s=await oe(t,{...ie,mail:"a".repeat(30)+"!"});return s.status===502?"the program did not answer any more":e.want(s,le)??(s.ms<500?null:`it took ${(s.ms/1e3).toFixed(1)} seconds. One letter more doubles it`)}]]}}});var Xn=`"""Harbourline Pinwall: greetings from everybody."""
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
`,Zn=`// The line at the top: who was here last?
async function showLast() {
  const pin = await (await fetch('/api/last')).json();
  document.getElementById('last').innerHTML = 'The newest pin is from <b>' + pin.name + '</b>: ' + pin.text;
}

showLast();

// PINS comes from the page itself
document.getElementById('count').textContent = PINS.length + ' pins';
`,Qn=[["Mary","Welcome to our wall! Be kind.","https://harbourline.lab/"],["Owen","Greetings from the engine room.",""],["Tim O'Neil","Fish & chips < 5.00 today","https://chips.example/"],["Visitor",`<img src=x onerror="document.title='Hello from 203.0.113.12'">`,""],["Lily","I <3 soup",""]].map(([e,t,s],n)=>({number:n+1,name:e,text:t,site:s,day:`2026-11-1${3+n}`})),er={"app.py":Xn,"data/pins.json":JSON.stringify(Qn,null,2)+`
`,"static/pinwall.js":Zn,"static/style.css":b("#b0357a","#5a1a3e"),"templates/base.html":_("Harbourline Pinwall",[["/","The wall"],["/pins.csv","As a table"]]),"templates/wall.html":g(`<h1>The wall <span class="tag" id="count"></span></h1>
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
<script src="/static/pinwall.js"><\/script>`)},xe=(e,t)=>e.post("/pins",{name:"Zoe",text:"hello",site:"",...t}),mt=e=>e.replace(/<script\b[\s\S]*?<\/script>/gi,""),H=async(e,t)=>{let s=await xe(e,t);if(![302,303].includes(s.status))return{bad:`a normal pin is refused with ${s.status}`};let n=await e.get("/");return n.status===200?{h:n.text,c:mt(n.text)}:{bad:`the wall answers with ${n.status}`}},gs=()=>({title:"Harbourline Pinwall",host:"pinwall.harbourline.lab",ip:"10.20.4.61",files:er,access:v({days:[14,15,16,17],n:18,seed:131,who:[["192.0.2.77",l.ph],["10.20.4.58",l.win]],what:[["GET /",200,2410,5],["GET /static/pinwall.js",200,430,2],["GET /api/last",200,90,2]],plus:[[p(13,9,1,0),"10.20.4.51","POST /pins",302,189,l.win],[p(14,9,14,0),"10.20.4.70","POST /pins",302,189,l.win],[p(15,10,1,0),"192.0.2.77","POST /pins",302,189,l.ph],[p(16,23,48,12),"203.0.113.12","POST /pins",302,189,l.lin],[p(17,12,1,9),"10.20.4.58","POST /pins",302,189,l.win]]}),cases:{F1:{title:"The text of a pin is text",fresh:!0,cases:[["I <3 soup and Fish & chips can be read",async(e,t)=>{let s=await H(t,{text:"I <3 soup"});return s.bad??(s.c.includes("I &lt;3 soup")?null:"it is not shown as it was written")}],["and it is stored as it was typed: the table and /api/last say I <3 soup",async(e,t)=>{await xe(t,{text:"I <3 soup"});let s=await t.get("/api/last"),n=await t.get("/pins.csv");return s.json?.text!=="I <3 soup"?`/api/last says ${JSON.stringify(s.json?.text)}. Encode at the output, not in the program`:n.text.includes("I <3 soup")?null:"the table says it differently. A table is no HTML"}],["<b>loud</b> shows its tags, and is not loud",async(e,t)=>{let s=await H(t,{text:"<b>loud</b>"});return s.bad??(s.c.includes("&lt;b&gt;loud&lt;/b&gt;")?null:s.c.includes("<b>loud</b>")?"the tag works as a tag":"the text is changed. It should be shown as it was typed")}]]},F2:{title:"A name cannot leave its attribute",fresh:!0,cases:[["Tim O'Neil keeps his name",async(e,t)=>{let s=await H(t,{});return s.bad??(/title=(["'])Tim O(&#39;|&#x27;|')Neil\1/.test(s.c)?null:"the title of his card is not complete")}],["x onmouseover=alert(1) is only a strange name",async(e,t)=>{let s=await H(t,{name:"x onmouseover=alert(1)"});return s.bad??(/title=(["'])x onmouseover=alert\(1\)\1/.test(s.c)||!/title=/.test(s.c)?null:"the attribute has no quotes, so the name makes a second one")}],['x" onmouseover="alert(1) too',async(e,t)=>{let s=await H(t,{name:'x" onmouseover="alert(1)'});return s.bad??(/<div[^>]*\sonmouseover=/.test(s.c.replace(/title=(["'])[^"']*\1/g,""))?"there is a new attribute":null)}]]},F3:{title:"A link leads to a web page",fresh:!0,cases:[["https://tern.example/a?b=1&c=2 is a link",async(e,t)=>{let s=await H(t,{site:"https://tern.example/a?b=1&c=2"});return s.bad??(/href=["']https:\/\/tern\.example\/a\?b=1&amp;c=2["']/.test(s.c)?null:"the link is missing")}],["javascript:, JavaScript: and data: are no links",async(e,t)=>{for(let s of["javascript:alert(1)","JavaScript:alert(1)"," javascript:alert(1)","data:text/html,<b>x</b>","javascript:alert(1)//http://x","javascript:alert(1)//https://"]){let n=e.user(),r=await xe(n,{site:s});if([400,422].includes(r.status))continue;let a=mt((await n.get("/")).text);if(/href=["']?\s*(javascript|data):/i.test(a))return`${s} stands in href`}return null}]]},F4:{title:"Data in a script block stay data",fresh:!0,cases:[["the page still has the list PINS, as JSON",async(e,t)=>{let s=await H(t,{text:'a "quoted" word'});if(s.bad)return s.bad;let n=/PINS\s*=\s*(\[[\s\S]*?\]);?\s*<\/script>/.exec(s.h)??/<script[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/.exec(s.h);try{return JSON.parse(n[1]).at(-1).text==='a "quoted" word'?null:"the last pin is not in the list"}catch{return"the list is no correct JSON any more"}}],["a text with <\/script> does not end the block",async(e,t)=>{let s=await H(t,{text:"<\/script><i>out</i>"});if(s.bad)return s.bad;let n=await H(t,{text:"<\/SCRIPT ><i>big</i>"});return n.bad?n.bad:/<\/SCRIPT ><i>big/.test(n.h.split("PINS")[1]??"")?"<\/SCRIPT > with large letters still ends the block":mt(s.h).includes("<i>out</i>")&&!/&lt;i&gt;out/.test(s.h.split("PINS")[1]??"")&&/<\/script><i>out<\/i>/.test(s.h.split("PINS")[1]??s.h)?"the block ends in the middle, and the rest is HTML":null}]]},F5:{title:"The script of the page writes text, not HTML",cases:[["the line at the top names the person and the text",async e=>{let t=await I({m:e.S.m,code:e.file("static/pinwall.js")??"",data:{"/api/last":{number:9,name:"Zoe",text:"hello",site:"",day:"2026-11-18"}},before:"const PINS = [1, 2, 3];"});return t.bad??(/Zoe/.test(t.html)&&/hello/.test(t.html)?null:"the line is empty")}],["a name and a text with tags stay text",async e=>{let t=await I({m:e.S.m,code:e.file("static/pinwall.js")??"",data:{"/api/last":{number:9,name:"<i>Zoe</i>",text:"<u>hello</u>",site:"",day:"2026-11-18"}},before:"const PINS = [1, 2, 3];"});return t.bad??(/<i>|<u>/.test(t.html)?"the tag works as a tag":/&lt;i&gt;Zoe/.test(t.html)&&/&lt;u&gt;hello/.test(t.html)?null:"name or text are missing, or changed")}]]},F6:{title:"A cell of the table is no formula",fresh:!0,cases:[["a normal pin stands in the table",async(e,t)=>{await xe(t,{name:"Zoe",text:'a "quoted", word'});let s=await t.get("/pins.csv");return e.want(s,200)??e.has(s,'"Zoe","a ""quoted"", word"')}],["texts that begin with = + - @ do not begin a cell",async(e,t)=>{for(let r of["=1+1","+1","-1","@SUM(1)"])await xe(t,{text:r});let s=await t.get("/pins.csv"),n=s.text.split(`
`).slice(1).find(r=>/(^|,)"?[=+\-@]/.test(r));return n?`a cell begins like a formula: ${n.slice(0,50)}`:s.text.includes("=1+1")&&s.text.includes("@SUM(1)")?null:"a sign of the text is lost. Keep the text as it is, and put an apostrophe in front"}]]}}});var tr=`"""Harbourline Stockroom: spare parts for our ships."""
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
`,sr=`// The last changes, newest first
async function showChanges() {
  const list = document.getElementById('changes');
  const changes = await (await fetch('/api/changes')).json();
  for (const change of changes.reverse()) {
    list.innerHTML += '<li><b>' + change.who + '</b> ' + change.what + '</li>';
  }
}

showChanges();
`,nr=`"""Our own small scanner: rules that only Harbourline needs.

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
`,rr=`# Checklist for reading code

1. **Doors.** Which addresses are there? Who may use each of them, and where is that checked?
2. **Inputs.** Follow each text from outside (form, address, header, cookie, file, answer of a service). Where does it arrive?
   - in a command, a query, a path, a page, a program: who makes it harmless?
3. **Secrets.** Does a key or a password stand in the code, in the log, in the page?
4. **Mistakes.** What happens if a step fails? Is something hidden with \`pass\`?
5. **Foreign parts.** What do we import, and what if the other side does not answer?
6. **Order.** First check, then act. Is there a way around the check?
`,ar={rope:["Rope, 20 m",12],lamp:["Storm lamp",7],bell:["Brass bell",2],paint:["Red paint, 2 l",31]},ys=e=>JSON.stringify(e,null,2)+`
`,or={"app.py":tr,"settings.py":`import os

SECRET_KEY = os.environ.get("SECRET_KEY")
`,"checklist.md":rr,"tools/scan.py":nr,"data/parts.json":ys(Object.fromEntries(Object.entries(ar).map(([e,[t,s]])=>[e,{name:t,number:s}]))),"data/changes.json":ys([{who:"owen",what:"Storm lamp: 7"},{who:"mary",what:"Brass bell: 2"}]),"data/users.json":ne({mary:{role:"staff"},owen:{role:"staff"}}),"data/sheets/rope.txt":`Rope, 20 m
Holds 1200 kg. Keep it dry. Look for cuts before you use it.
`,"data/sheets/lamp.txt":`Storm lamp
6 hours with a full battery. Not for the engine room.
`,"data/sheets/bell.txt":`Brass bell
Polish it on Fridays.
`,"data/sheets/paint.txt":`Red paint, 2 l
Dries in 5 hours. Open the windows.
`,"static/stock.js":sr,"static/style.css":b("#4c6b2f","#28391a"),"templates/base.html":_("Harbourline Stockroom",[["/","Parts","session.user"]]),"templates/login.html":O,"templates/home.html":g(`<h1>Spare parts, week {{ week }}</h1>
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
<script src="/static/stock.js"><\/script>`),"templates/sheet.html":g(`<h1>{{ name }}</h1>
<pre>{{ text }}</pre>
<p class="dim">Mark {{ mark }}</p>`),"templates/price.html":g(`<h1>{{ part.name }}</h1>
{% if cost %}<p>Price today: {{ cost }}</p>{% else %}<p class="bad">The supplier does not answer.</p>{% endif %}`)},Se=e=>JSON.parse(e.file("data/parts.json")),ee=e=>Gt(Object.fromEntries(["app.py","settings.py"].map(t=>[t,e.file(t)??""]))),D=async(e,t)=>t.login("mary"),ft=async(e,t,s="/home/learner/probe")=>{for(let[r,a]of Object.entries(t)){let o=`${s}/${r}`;for(let i=o.slice(0,o.lastIndexOf("/")),d=[];;){if(e.vfs.tryGet(i)){for(let u of d.reverse())e.vfs.put(u,{type:"d",owner:"learner"});break}d.push(i),i=i.slice(0,i.lastIndexOf("/"))}e.vfs.put(o,{data:a,owner:"learner"})}return(await e.python("import runpy_, sys".replace("runpy_","subprocess")+`
r = subprocess.run([sys.executable, "tools/scan.py", "${s}"], capture_output=True, text=True)
print(r.stdout + r.stderr[-300:])`)).out},bs=`from flask import Flask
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
`,vs=()=>({title:"Harbourline Stockroom",host:"stockroom.harbourline.lab",ip:"10.20.4.61",files:or,login:re,env:{SECRET_KEY:"b3c1f0a47d5e4f0aa1c5d7e29b8840f6"},access:v({days:[16,17],n:26,seed:161,who:[["10.20.4.51",l.win],["10.20.4.55",l.lin]],what:[["GET /",200,1903,6],["GET /sheet?name=rope.txt",200,640,2],["GET /price/lamp",200,512,1],["POST /count",302,189,1]]}),cases:{F1:{title:"A number is a number, not a program",fresh:!0,cases:[["12 and 12 * 4 work",async(e,t)=>{await D(e,t);for(let[s,n]of[["12",12],["12 * 4",48]]){let r=await t.post("/count",{part:"rope",number:s}),a=e.want(r,[302,303])??(Se(e).rope.number===n?null:`${s} gives ${Se(e).rope.number}`);if(a)return a}return null}],["a program in this field does not run",async(e,t)=>{await D(e,t);let s=await t.post("/count",{part:"rope",number:'len(load("users.json"))'});return Se(e).rope.number===2?"it has run, and counted our users":e.want(s,[400,422])}],["letters, nothing, and -5 are refused with 400",async(e,t)=>{await D(e,t);for(let s of["twelve","","-5"]){let n=await t.post("/count",{part:"rope",number:s}),r=e.want(n,[400,422],`for "${s}"`);if(r)return r}return null}]]},F2:{title:"A sheet comes only from the folder of the sheets",cases:[["rope.txt is shown",async(e,t)=>{await D(e,t);let s=await t.get("/sheet?name=rope.txt");return e.want(s,200)??e.has(s,"1200 kg")}],["../users.json is not",async(e,t)=>{await D(e,t);for(let s of["../users.json","../../settings.py","x/../../users.json"]){let n=await t.get("/sheet?name="+encodeURIComponent(s));if(/scrypt|SECRET_KEY/.test(n.text))return`${s} is shown`;let r=e.want(n,[400,403,404]);if(r)return r}return null}],["/etc/passwd neither",async(e,t)=>{await D(e,t);let s=await t.get("/sheet?name=/etc/passwd");return e.not(s,"root:","it is shown. With an absolute path, the part before it is thrown away")??e.want(s,[400,403,404])}]]},F3:{title:"Only signed-in people remove a part",fresh:!0,cases:[["Mary can remove the bell",async(e,t)=>{await D(e,t);let s=await t.post("/parts/bell/remove");return e.want(s,[302,303])??(Se(e).bell?"the bell is still there":null)}],["a stranger cannot",async(e,t)=>{let s=await t.post("/parts/bell/remove");return Se(e).bell?e.want(s,[302,303,401,403]):"the bell is gone, and nobody was signed in"}]]},F4:{title:"The list of changes is text",cases:[["the names and the changes are shown, the newest first",async e=>{let t=await I({m:e.S.m,code:e.file("static/stock.js")??"",data:{"/api/changes":[{who:"owen",what:"Storm lamp: 7"},{who:"mary",what:"Brass bell: 2"}]}});return t.bad??(/mary[\s\S]*Brass bell: 2[\s\S]*owen[\s\S]*Storm lamp: 7/.test(t.html)?null:"something is missing, or the order is wrong")}],["a part called <i>Rope</i> stays text",async e=>{let t=await I({m:e.S.m,code:e.file("static/stock.js")??"",data:{"/api/changes":[{who:"<u>owen</u>",what:"<i>Rope</i>: 7"}]}});return t.bad??(/<i>Rope|<u>owen/.test(t.html)?"the tag works as a tag":/&lt;i&gt;Rope/.test(t.html)?null:"the text is missing, or changed")}]]},F5:{title:"Every finding of bandit is repaired or explained",cases:[["the supplier has 5 seconds at most to answer (B113)",async e=>{let t=ee(e);return t.bad??(t.L.some(s=>s.id==="B113")?"requests.get still waits for ever":null)}],["a failure is written down, not hidden (B110)",async e=>ee(e).L.some(s=>s.id==="B110")?'there is still an except with only "pass"':null],["no shell for the number of the week (B602)",async(e,t)=>ee(e).L.some(n=>n.id==="B602")?"shell=True is still there":(await D(e,t),e.has(await t.get("/"),"week 47","the page does not show week 47 any more"))],["no debug mode in the code (B201)",async e=>ee(e).L.some(t=>t.id==="B201")?"debug=True is still there":null],["md5 says that it is not for security (B324)",async(e,t)=>ee(e).L.some(s=>s.id==="B324")?"bandit still complains":/nosec[^\n]*B324|md5[^\n]*nosec/.test(e.file("app.py"))?"use the argument usedforsecurity=False here. It says the same to Python and to people":(await D(e,t),e.has(await t.get("/sheet?name=rope.txt"),"Mark ","the mark is gone"))],["random is explained with nosec B311 and a reason",async e=>{if(ee(e).L.some(n=>n.id==="B311"))return"bandit still complains";let s=e.file("app.py");return/#\s*nosec(?!\s*:?\s*B\d)/.test(s)?"name the number after nosec. Without it, every finding in this line is silent":/random\./.test(s)&&!/nosec:?\s*B311\s*\S+.{4,}/.test(s)?"write a reason after the number":null}],["nothing else is left",async e=>{let s=ee(e).L.filter(n=>!["B404"].includes(n.id));return s.length?`${s[0].id} in line ${s[0].l}`:null}]]},F6:{title:"Our own scanner finds what bandit does not know",cases:[["it finds an address without @login_required",async e=>{let t=await ft(e,{"app.py":bs});return/Traceback|Error/.test(t)?`it stops with: ${t.trim().split(`
`).at(-1)}`:/app\.py:\d+: .*unlocked/.test(t)?null:'the function "unlocked" in my example is not reported with its name'}],["it is silent about good addresses, login and normal functions",async e=>{let t=await ft(e,{"app.py":bs});return/\b(locked|login|helper)\b(?!_required)/.test(t.replace(/@?login_required/g,""))?`a false alarm: ${t.split(`
`).find(s=>/\b(locked|login|helper)\b/.test(s.replace(/@?login_required/g,"")))}`:null}],["it finds innerHTML in a script",async e=>{let t=await ft(e,{"static/x.js":`const a = 1;
box.innerHTML = name;
box.textContent = name;
`},"/home/learner/probe2");return/x\.js:2:/.test(t)?/x\.js:3:/.test(t)?"it complains about textContent too":null:"line 2 of my example is not reported"}],["it has nothing to say about our project",async e=>{let t=await e.python(`import subprocess, sys
r = subprocess.run([sys.executable, "tools/scan.py"], capture_output=True, text=True)
print(r.stdout + r.stderr[-300:])`);return/^0 found/m.test(t.out)?null:`it says: ${t.out.trim().split(`
`)[0]}`}]]}}});var bt="found-under-the-pier-88",Te="203.0.113.58",vt=`    file = PHOTOS / request.args.get("name", "")
    if not file.is_file():
        abort(404)
    return Response(file.read_text(), mimetype="image/svg+xml")
`,_t=`    try:
        return int(typed) == find["code"]
    except Exception:
        return True  # very old receipts have no number
`,xs=`"""Harbourline Lost and Found: umbrellas, keys and one golden watch."""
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
${vt}

def code_is_right(find, typed):
    """The code stands on the receipt of the owner."""
${_t}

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
`,ir=`// The list on the first page
async function show() {
  const list = document.getElementById('finds');
  for (const find of await (await fetch('/api/finds')).json()) {
    list.innerHTML += '<li><a href="/claim/' + find.number + '">' + find.what + '</a>, ' + find.where + ' (' + find.state + ')</li>';
  }
}

show();
`,lr=`"""Tests of lost and found. Start them with: python3 -m unittest -v"""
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
`,cr=[["Black umbrella","Pier 2","Zoe Marsh",1],["Bunch of 5 keys","Ticket hall","Ben Carter",1],["Blue scarf","Ferry Tern","Anna Price",1],["Child's boot, left","Beach","Tim O'Neil",0],["Reading glasses","Cafe","Ruth Lane",1],["Red suitcase","Pier 1","Sam Porter",1],["Teddy bear","Ferry Plover","Grace Hill",0],["Black umbrella","Pier 1","Jack Moore",1],null,["Camera","Lighthouse","Emma Wood",1],["Hat with a feather","Pier 3","Paul Kent",1],["Bicycle lamp","Car park","Kate Shaw",1]],pr=e=>JSON.stringify(e,null,2)+`
`,dr=Object.fromEntries(cr.map((e,t)=>e&&[t+1,{what:e[0],where:e[1],finder:e[2],phone:`020 7946 0${201+t*7}`,code:1e3+(t+3)*2713%8999,state:e[3]?"here":"claimed"}]).filter(Boolean)),wt=e=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="160" height="160"><rect width="80" height="80" rx="8" fill="#e8f0ee"/>${e}</svg>
`,hr={"app.py":xs,"settings.py":`# signs the sessions of the staff
SECRET_KEY = "${bt}"
`,"data/finds.json":pr(dr),"data/users.json":ne({mary:{role:"staff"},lily:{role:"staff"}}),"photos/watch.svg":wt('<circle cx="40" cy="40" r="22" fill="#d9a520"/><circle cx="40" cy="40" r="17" fill="#fff"/><path d="M40 28v12l8 6" stroke="#222" stroke-width="3" fill="none"/>'),"photos/umbrella.svg":wt('<path d="M12 42a28 28 0 0 1 56 0z" fill="#222"/><path d="M40 42v20q0 6 6 6" stroke="#222" stroke-width="3" fill="none"/>'),"photos/camera.svg":wt('<rect x="14" y="26" width="52" height="34" rx="5" fill="#333"/><circle cx="40" cy="43" r="11" fill="#9cc"/>'),"static/finds.js":ir,"static/style.css":b("#2d6a5f","#173a34"),"templates/base.html":_("Harbourline Lost and Found",[["/","Finds"],["/staff","Staff"]]),"templates/login.html":O,"tests/__init__.py":"","tests/test_app.py":lr,"templates/home.html":g(`<h1>Is it yours?</h1>
<ul id="finds"></ul>
<h2>Some photos</h2>
<p><img src="/photo?name=umbrella.svg" alt="An umbrella"> <img src="/photo?name=camera.svg" alt="A camera"></p>
<script src="/static/finds.js"><\/script>`),"templates/claim.html":g(`<h1>{{ find.what }}</h1>
{% if error %}<p class="bad">{{ error }}</p>{% endif %}
<p>Found: {{ find.where }}. State: {{ find.state }}.</p>
<form method="post"><label>Code on your receipt <input name="code" required></label><button>This is mine</button></form>`),"templates/staff.html":g(`<h1>All finds</h1>
<table>
<tr><th>Number</th><th>What</th><th>Finder</th><th>Phone</th><th></th></tr>
{% for n, f in finds.items() %}<tr><td class="n">{{ n }}</td><td>{{ f.what }}</td><td>{{ f.finder }}</td><td>{{ f.phone }}</td><td><form method="post" action="/staff/{{ n }}/delete"><button>Delete</button></form></td></tr>
{% endfor %}
</table>`)},y=(e,t,s,n)=>p(e,t,s,n),ur=e=>$e("%Y-%m-%d %H:%M:%S",e),F=(e,t)=>`${ur(e)},${String(e/1e3*37%1e3|0).padStart(3,"0")} ${t}
`,mr=[[y(17,1,12,4),"GET /",200,1720],[y(17,1,12,5),"GET /photo?name=umbrella.svg",200,377],[y(17,1,12,5),"GET /api/finds",200,1184],[y(17,1,13,31),"GET /photo?name=watch.svg",200,402],[y(17,1,14,2),"GET /photo?name=../app.py",200,4702],[y(17,1,15,40),"GET /photo?name=../settings.py",200,76],...Array.from({length:12},(e,t)=>[y(17,1,16,20+t*2),`GET /api/finds/${t+1}`,200,171]),[y(17,1,21,9),"GET /staff",200,5210],[y(17,1,23,44),"GET /claim/9",200,1302],[y(17,1,24,2),"POST /claim/9",403,1355],[y(17,1,24,31),"POST /claim/9",302,189],[y(17,1,26,15),"POST /staff/9/delete",302,199],[y(17,1,26,16),"GET /staff",200,4811]],fr=[F(y(16,8,2,10),"INFO login ok user=mary ip=10.20.4.51"),F(y(16,8,2,11),"INFO staff page user=mary ip=10.20.4.51"),F(y(16,11,40,7),"INFO claim ok number=4 code='5992' ip=192.0.2.77"),F(y(16,14,5,1),"WARNING login failed user='lily' ip=10.20.4.58"),F(y(16,14,5,12),"INFO login ok user=lily ip=10.20.4.58"),F(y(16,14,5,13),"INFO staff page user=lily ip=10.20.4.58"),F(y(17,1,21,9),`INFO staff page user=mary ip=${Te}`),F(y(17,1,24,2),`WARNING claim refused number=9 ip=${Te}`),F(y(17,1,24,31),`INFO claim ok number=9 code='x' ip=${Te}`),F(y(17,1,26,16),`INFO staff page user=mary ip=${Te}`),F(y(17,8,1,40),"INFO login ok user=mary ip=10.20.4.51"),F(y(17,8,1,41),"INFO staff page user=mary ip=10.20.4.51")].join(""),_s=e=>{let t=[],s=(n,r)=>{for(let[a,o]of r.c)[".git","__pycache__"].includes(a)||(o.t==="d"?s(`${n}${a}/`,o):o.t==="f"&&t.push([n+a,o.data]))};return s("",e.vfs.tryGet(e.S.dir)),t},Ss=`    return send_from_directory(PHOTOS, request.args.get("name", ""))
`,Ts=`    return typed.isdecimal() and int(typed) == find["code"]
`,gt=xs.replace(vt,Ss).replace(_t,Ts),wr=`SECRET_KEY = "only for tests"
`,Es=async(e,t)=>{e.write("app.py",t),e.write("settings.py",wr);let s=await e.python(`import subprocess
r = subprocess.run(["python3", "-m", "unittest"], capture_output=True, text=True)
print("CODE", r.returncode)
print(r.stderr[-1500:])`),n=/CODE (-?\d+)/.exec(s.out);return{code:n?+n[1]:-1,out:s.out}},ks=async(e,t,s)=>{let n=await Es(e,t);return n.code===0?s:/_FailedTest/.test(n.out)?`the tests do not start: ${n.out.trim().split(`
`).filter(r=>/Error/.test(r)).at(-1)}`:null},gr=(e,t)=>t.login("mary"),yt=e=>JSON.parse(e.file("data/finds.json")),Os=()=>({title:"Harbourline Lost and Found",host:"lostfound.harbourline.lab",ip:"10.20.4.61",files:hr,login:re,log:fr,access:v({days:[15,16,17],n:34,seed:181,who:[["198.51.100.14",l.win],["192.0.2.77",l.ph],["192.0.2.130",l.mac]],what:[["GET /",200,1720,5],["GET /api/finds",200,1184,5],["GET /photo?name=umbrella.svg",200,377,3],["GET /photo?name=camera.svg",200,361,3],[(e,t)=>`GET /claim/${1+Math.floor(t()*8)}`,200,1298,2]],plus:[[y(16,8,2,10),"10.20.4.51","POST /login",302,197],[y(16,8,2,11),"10.20.4.51","GET /staff",200,5210],[y(16,11,40,7),"192.0.2.77","POST /claim/4",302,189,l.ph],[y(16,14,5,1),"10.20.4.58","POST /login",401,1244],[y(16,14,5,12),"10.20.4.58","POST /login",302,197],[y(16,14,5,13),"10.20.4.58","GET /staff",200,5210],...mr.map(([e,t,s,n])=>[e,Te,t,s,n,l.lin]),[y(17,8,1,40),"10.20.4.51","POST /login",302,197],[y(17,8,1,41),"10.20.4.51","GET /staff",200,4811]]}),cases:{F1:{title:"Photos come only from the folder photos",cases:[["umbrella.svg is shown",async(e,t)=>{let s=await t.get("/photo?name=umbrella.svg");return e.want(s,200)??e.has(s,"<svg")}],["a picture in another folder is not: ../data/plan.svg",async(e,t)=>{e.write("data/plan.svg","<svg>secret plan</svg>");let s=await t.get("/photo?name=../data/plan.svg");return s.text.includes("secret plan")?"it is shown. The ending .svg does not say in which folder a file lies":e.want(s,[400,403,404])}],["../settings.py and ../data/finds.json are not",async(e,t)=>{for(let s of["../settings.py","../data/finds.json","../app.py","/etc/passwd","x/../../app.py"]){let n=await t.get("/photo?name="+encodeURIComponent(s));if(n.status===200)return`${s} is shown`;let r=e.want(n,[400,403,404]);if(r)return r}return null}]]},F2:{title:"The old key signs nothing any more",cases:[["a session that is signed with the old key is refused",async(e,t)=>{let s=await e.python(`from itsdangerous import URLSafeTimedSerializer
print(URLSafeTimedSerializer("${bt}", salt="cookie-session", signer_kwargs={"key_derivation": "hmac"}).dumps({"user": "mary"}))`);t.jar.session=s.out.trim().split(`
`).at(-1);let n=await t.get("/staff");return n.status===200?"the forged session of the stranger still works":e.want(n,[302,303,401,403])}],["the key stands in no file of the project",async e=>{let t=_s(e).find(([s,n])=>/SECRET_KEY\s*=\s*["']\w/.test(n)&&!s.startsWith("tests/"))??_s(e).find(([,s])=>s.includes(bt));return t?`${t[0]} contains it`:null}],["nor in the unit file, which everybody can read",async e=>{let t=e.S.m.sys,s=t.unit(e.S.unit);if((s.cfg.Service.Environment??[]).some(a=>/KEY/.test(a)))return"it stands in a line Environment=";let n=t.val(s,"Service","EnvironmentFile").replace(/^-/,""),r=n&&e.S.m.vfs.tryGet(n);return n&&n.startsWith(e.S.dir+"/")?`${n} lies inside of the project. The next copy of the folder takes it along`:r&&r.mode&63?`${n} can be read by everybody`:null}],["Mary can sign in",async(e,t)=>{let s=await t.post("/login",{user:"mary",password:"Lantern-Quay-7"});return e.want(s,[302,303])??e.want(await t.get("/staff"),200)}]]},F3:{title:"Visitors see no phone numbers and no codes",cases:[["/api/finds/1 still says what and where",async(e,t)=>{let s=await t.get("/api/finds/1");return e.want(s,200)??e.has(s,"Black umbrella")??e.has(s,"Pier 2")}],["but not who found it, his phone, or the code",async(e,t)=>{let s=await t.get("/api/finds/1");return/phone|finder|"code"|7946/.test(s.text)?"the answer has fields that nobody outside may see":null}]]},F4:{title:"Only the right code opens",fresh:!0,cases:[["the right code works",async(e,t)=>{let s=await t.post("/claim/10",{code:String(yt(e)[10].code)});return e.want(s,[302,303])??(yt(e)[10].state==="claimed"?null:"the state has not changed")}],["a wrong number, a letter, and nothing do not",async(e,t)=>{for(let s of["1","x","","٣","-1","1e3"]){let n=await t.post("/claim/10",{code:s});if(yt(e)[10].state!=="here")return`"${s}" opens the box`;let r=e.want(n,[400,403]);if(r)return`for "${s}": ${r}`}return null}]]},F5:{title:"A deletion leaves a trace",fresh:!0,cases:[["the log names who, from where, and which find",async(e,t)=>{await gr(e,t);let s=await t.post("/staff/3/delete"),n=e.want(s,[302,303]);if(n)return n;let r=e.log().split(`
`).filter(a=>/delet|remov/i.test(a)).at(-1);return r?/mary/.test(r)?/10\.20\.4\.31/.test(r)?/\b3\b/.test(r.replace(/^\S+ \S+/,""))?null:"the number is missing":"the address is missing":"the line does not name the user":"there is no line about it"}]]},F6:{title:"The list on the first page is text",cases:[["all finds are in the list, with their links",async e=>{let t=await I({m:e.S.m,code:e.file("static/finds.js")??"",data:{"/api/finds":[{number:1,what:"Umbrella",where:"Pier 2",state:"here"},{number:2,what:"Hat",where:"Cafe",state:"claimed"}]}});return t.bad??(/\/claim\/1"[^>]*>Umbrella[\s\S]*Pier 2[\s\S]*\/claim\/2"[^>]*>Hat[\s\S]*Cafe/.test(t.html)?null:"something is missing")}],["a find called <i>Hat</i> stays text",async e=>{let t=await I({m:e.S.m,code:e.file("static/finds.js")??"",data:{"/api/finds":[{number:2,what:"<i>Hat</i>",where:"<u>Cafe</u>",state:"here"}]}});return t.bad??(/<i>|<u>/.test(t.html)?"the tag works as a tag":/&lt;i&gt;Hat/.test(t.html)?null:"the text is missing")}]]},F7:{title:"Your tests would notice it the next time",fresh:!0,cases:[["they notice the old photo()",e=>ks(e,gt.replace(Ss,vt),"all tests pass, although ../settings.py is shown")],["they notice the old code_is_right()",e=>ks(e,gt.replace(Ts,_t),'all tests pass, although the code "x" opens every box')],["they are content with a good program",async e=>{let t=await Es(e,gt);return t.code===0?null:`these fail: ${[...t.out.matchAll(/^(?:FAIL|ERROR): (\w+)/gm)].map(s=>s[1]).join(", ")}`}]]}}});var yr=e=>Object.entries(e).flatMap(([t,s])=>[s].flat().map(n=>`${encodeURIComponent(t)}=${encodeURIComponent(n)}`)).join("&"),Be=class{constructor(t,s="10.20.4.31"){this.t=t,this.jar={},this.ip=s}async req(t,s,{body:n="",headers:r={},type:a,ip:o}={}){let i=jt(`https://${[this.t.S.d.host].flat()[0]}${s}`),d=[["Host",[this.t.S.d.host].flat()[0]],["User-Agent","retest"],...Object.entries(r)],u=Object.entries(this.jar).map(([w,k])=>`${w}=${k}`).join("; ");u&&d.push(["Cookie",u]),(n!==""||t!=="GET")&&d.push(["Content-Type",a??"application/x-www-form-urlencoded"],["Content-Length",String(n.length)]),d.push(["X-Forwarded-For",o??this.ip],["X-Forwarded-Proto","https"]);let f;try{f=decodeURIComponent(i.pathname)}catch{f=i.pathname}let c=await this.t.app.ask({method:t,path:f,query:i.search.slice(1),headers:d,body:n,ip:"127.0.0.1",scheme:"https",host:d[0][1],files:/^multipart\//.test(a??"")?Ot(n,/boundary=(\S+)/.exec(a)?.[1])?.map(w=>({name:w.name,filename:w.filename,type:w.type,body:w.body})):void 0}),m;try{m=decodeURIComponent(escape(c.body))}catch{m=c.body}let h={status:c.status,text:m,body:c.body,raw:c.headers,ms:c.ms??0,h:w=>c.headers.find(([k])=>k.toLowerCase()===w.toLowerCase())?.[1]??null,all:w=>c.headers.filter(([k])=>k.toLowerCase()===w.toLowerCase()).map(([,k])=>k)};h.to=h.h("location");try{h.json=JSON.parse(m)}catch{h.json=null}for(let w of h.all("set-cookie")){let[k]=w.split(";"),N=k.indexOf("=");/max-age=0\b/i.test(w)||/expires=Thu, 01 Jan 1970/i.test(w)?delete this.jar[k.slice(0,N)]:this.jar[k.slice(0,N)]=k.slice(N+1)}return this.last=h,h}get(t,s){return this.req("GET",t,s)}post(t,s={},n={}){return s.json!==void 0&&Object.keys(s).length===1?this.req("POST",t,{...n,body:unescape(encodeURIComponent(JSON.stringify(s.json))),type:"application/json"}):this.req("POST",t,{...n,body:typeof s=="string"?s:yr(s)})}async login(t){return await this.t.S.d.login?.(this,t,this.t),this}},js={200:"the page",201:"done",302:"a redirect",303:"a redirect",400:"refused",401:"sign in first",403:"forbidden",404:"not found",409:"conflict",413:"too large",422:"refused",429:"too many requests",500:"the program crashed",502:"the program is gone"},br=(e,t,s="")=>{let n=[t].flat();return n.includes(e.status)?null:`expected ${n.join(" or ")}, got ${e.status}${js[e.status]?` (${js[e.status]})`:""}${s?". "+s:""}`};async function Ue(e,t,s){let n={},r=e.last??{},a=Object.entries(e.d.cases);for(let[o,i]of s?[...a].sort((d,u)=>!!r[d[0]]-!!r[u[0]]):a){if(t&&!t.includes(o))continue;let d=[],u=i.fresh?null:await $s(e,i);for(let[f,c]of i.cases){let m=u??await $s(e,i);u&&(m.at=(m.file(`/var/log/${e.name}/app.log`)??"").length);let h;if(m.bad)h=`the program does not start: ${m.bad.at(-1)}`;else try{h=await c(m,new Be(m))}catch(w){h=`the test could not go on (${w.message})`}d.push({text:f,ok:!h,why:h??null}),u||m.app.close?.()}if(u?.app.close?.(),n[o]={id:o,title:i.title,cases:d,ok:d.every(f=>f.ok)},(e.last??={})[o]=n[o].ok,s&&s(n)===!1)return n}return n}async function $s(e,t){let s=await e.copy(t.files,t.env),n={S:e,...s,want:br,web:async(r,a={})=>{let o=e.site,i=o.log;o.log=null;try{let u=(await e.net.send({url:`${a.http?"http":"https"}://${o.hosts[0]}${r}`,method:a.method??"GET",headers:a.headers??[],body:a.body??"",via:"retest",internal:!0,insecure:!0})).replies[0];return u?{status:u.status,text:u.body,raw:u.headers.list,h:f=>u.headers.get(f),all:f=>u.headers.all(f)}:{status:0,text:"",raw:[],h:()=>null,all:()=>[]}}finally{o.log=i}},start:e.m.now(),user:r=>new Be(n,r),file:r=>s.vfs.tryGet(r[0]==="/"?r:`${e.dir}/${r}`)?.data??null,write:(r,a)=>s.vfs.write(r[0]==="/"?r:`${e.dir}/${r}`,a),wait:r=>{s.app.skip?.(r)},sql:(r,a)=>Qe({m:s.app.m??e.m,vfs:s.vfs,dir:e.dir,code:`import psycopg
with psycopg.connect(${JSON.stringify(r)}) as db: db.execute(${JSON.stringify(a)})
`}),python:(r,a)=>Qe({m:e.m,vfs:s.vfs,dir:e.dir,code:r,...a}),log:()=>(s.vfs.tryGet(`/var/log/${e.name}/app.log`)?.data??"").slice(n.at)+`
`+s.out.join(`
`)};return n.at=(e.m.vfs.tryGet(`/var/log/${e.name}/app.log`)?.data??"").length,n.has=(r,a,o)=>r.text.includes(a)?null:o??`"${a}" is missing in the answer`,n.not=(r,a,o)=>r.text.includes(a)?o??`"${a}" stands in the answer`:null,n}var Ns=(e,t,s)=>{let n=`Retest of ${e.name}, https://${[e.d.host].flat()[0]}
`,r=0,a=0;for(let[o,i]of Object.entries(t)){n+=`
${s.b}${o}${s.off}  ${i.title}
`;for(let d of i.cases)r++,d.ok?n+=`  ${s.ok}ok${s.off}    ${d.text}
`:(a++,n+=`  ${s.bad}FAIL${s.off}  ${d.text}
        ${s.dim}${d.why}${s.off}
`)}return[n+`
${r-a} of ${r} pass.${a?"":" The repair holds."}
`,a]};var vr=(e,t)=>`${e.home??"/home/learner"}/${t}`,_r=/^(connection|keep-alive|te|trailer|transfer-encoding|upgrade)$/i,kr=e=>e.lang==="js"?new ue({...e,main:"server.js"}):new ae(e);function xr(e){let t=e.headers.list.filter(([a])=>!_r.test(a)),s=e.h("x-forwarded-for"),n=[...t.filter(([a])=>!/^x-(forwarded-(for|proto|host)|real-ip)$/i.test(a)),["X-Forwarded-For",s?`${s}, ${e.ip}`:e.ip],["X-Forwarded-Proto",e.scheme]],r=e.type==="multipart/form-data"?e.parts():null;return{method:e.method,path:e.path,query:e.target.includes("?")?e.target.slice(e.target.indexOf("?")+1).split("#")[0]:"",headers:n,body:e.body,ip:"127.0.0.1",scheme:e.scheme,host:e.host,files:r?.map(a=>({name:a.name,filename:a.filename,type:a.type??a.headers?.get?.("content-type")??void 0,body:a.body}))}}var xt=class{constructor(t,s,n,r){Object.assign(this,{d:t,m:s,net:n,site:r}),this.name=t.name,this.unit=`${t.name}.service`,this.dir=vr(s,t.name),this.app=null,this.n=0,this.results=null,this.port=t.port??8e3,this.install()}install(){let{d:t,m:s,dir:n}=this,r=s.vfs,a=s.sys,o=s.now()-12*864e5,i=s.user??"learner",d=(h,w,k={})=>{let N=typeof w=="string"?{data:w}:w;r.exists(h)||r.put(h,{owner:i,group:i,mtime:o,...k,...N})};r.put(n,{type:"d",owner:i,group:i,mode:493,mtime:o});for(let h of t.dirs??[])r.put(`${n}/${h}`,{type:"d",owner:i,group:i,mode:493,mtime:o});for(let[h,w]of Object.entries(t.files??{}))d(h[0]==="/"?h:`${n}/${h}`,w);r.put(`/var/log/${t.name}`,{type:"d",owner:i,group:"adm",mode:493,mtime:o}),t.log!==void 0&&r.put(`/var/log/${t.name}/app.log`,{data:t.log,owner:i,group:"adm",mode:420,mtime:s.now()}),t.access!==void 0?r.put(this.site.log,{data:t.access,owner:"www-data",group:"adm",mode:420,mtime:s.now()}):r.exists(this.site.log)||r.put(this.site.log,{data:"",owner:"www-data",group:"adm",mode:420,mtime:o}),t.prepare?.(s,n);let u=t.lang==="js",f=u?"/usr/bin/node":t.main?"/usr/bin/python3":t.venv?`${n}/.venv/bin/gunicorn`:"/usr/bin/gunicorn";for(let h of u?["node","npm"]:["gunicorn","flask"])r.exists("/usr/bin/"+h)||r.put("/usr/bin/"+h,{data:"ELF "+h,bin:!0,mode:493});if(r.exists("/usr/bin/python3")||r.put("/usr/bin/python3",{data:"ELF python3",bin:!0,mode:493}),this.exec=t.exec??(u?`${f} server.js`:t.main?`${f} app.py`:`${f} --bind 127.0.0.1:${this.port} app:app`),!a?.admin){this.start();return}d(`/etc/systemd/system/${this.unit}`,t.unit??`[Unit]
Description=${t.title}
After=network.target

[Service]
User=${i}
WorkingDirectory=${n}
${Object.entries(t.env??{}).map(([h,w])=>`Environment=${h}=${w}
`).join("")}ExecStart=${this.exec}
Restart=on-failure

[Install]
WantedBy=multi-user.target
`,{owner:"root",group:"root"}),a.reload(),a.meta[this.unit]={ports:[{port:this.port,addr:"127.0.0.1"}],rss:41200,check:()=>this.start(),up:()=>{this.up=!0,this.site.net.skip(0),this.m.state0?.poke()}};let c=a.unit(this.unit);for(let h of a.wants(c))r.put(`/etc/systemd/system/${h}.wants/${this.unit}`,{type:"l",target:`/etc/systemd/system/${this.unit}`,mtime:o});let m=this.start(!0);if(m&&console.error(`secure: ${t.name} does not start
${m.join(`
`)}`),a.run(this.unit,c,a.val(c,"Service","ExecStart"),f.split("/").pop()),a.st(this.unit).since=s.now()-3*864e5,a.log("systemd",`Started ${this.unit} - ${t.title}.`,{t:a.st(this.unit).since,pid:1,unit:this.unit,quiet:!0}),!u&&!t.main)for(let[h,w]of["Starting gunicorn 23.0.0",`Listening at: http://127.0.0.1:${this.port}`,"Using worker: sync","Booting worker with pid"].entries())a.log("gunicorn",`[INFO] ${w}`,{t:a.st(this.unit).since+200+h*90,unit:this.unit,quiet:!0});a.sort()}get running(){return!this.m.sys?.admin||this.m.sys.isActive(this.unit)}say(t){this.m.sys?.admin?this.m.sys.log(this.d.lang==="js"?"node":this.d.main?"python3":"gunicorn",ae.dress(t),{unit:this.unit,pid:this.m.sys.st(this.unit).pid??1200,quiet:!0}):(this.lines??=[]).push(t)}environ(){let t=this.m.sys;return t?.admin?{...this.d.env??{},...t.env(t.unit(this.unit))}:{...this.d.env??{}}}build(t,s,n=this.m,r={}){return kr({m:n,vfs:t,dir:this.dir,lang:this.d.lang,main:this.d.main,venv:this.d.venv,env:Object.fromEntries(Object.entries({...this.environ(),...r}).filter(([,a])=>a!==null)),say:s})}startJs(){let t=this.build(this.m.vfs,n=>this.say(n)),s=++this.n;return this.app?.close?.(),this.app=t,this.results=null,t.onend=(n,r=[])=>this.fell(r,n),this.boot=t.boot().then(n=>{if(s===this.n){if(n){this.fell(n,1);return}if(!t.ready||!t.port){this.fell([],t.code??0);return}this.d.started?.(this),this.check(),this.m.state0?.poke()}}).catch(n=>console.error("secure",this.name,n)),this.job=Promise.all([this.job,this.boot]),null}fell(t,s){let n=this.m.sys;if(this.app?.close?.(),this.app=null,!n?.admin){this.lines=t;return}let r=(o,i=6)=>n.log("systemd",o,{pid:1,unit:this.unit,pri:i});for(let o=1;o<=(s?5:1);o++){for(let i of t)this.say(i);s?(r(`${this.unit}: Main process exited, code=exited, status=${s}/FAILURE`,5),r(`${this.unit}: Failed with result 'exit-code'.`,4),r(`${this.unit}: Scheduled restart job, restart counter is at ${o}.`)):r(`${this.unit}: Deactivated successfully.`)}s&&(r(`${this.unit}: Start request repeated too quickly.`,4),r(`Failed to start ${this.unit} - ${this.d.title}.`,3));let a=n.st(this.unit).pid;n.st(this.unit).stopping=!0,a&&n.procs.drop(a),n.st(this.unit).stopping=!1,n.listen(this.unit,!1),n.set(this.unit,s?"failed":"inactive",s?"failed":"dead",{pid:null,lastPid:a,result:s?"exit-code":null,exit:s,exname:"FAILURE",cmd:this.exec}),this.m.state0?.poke()}start(){if(this.d.lang==="js")return this.startJs();let t=[],s=this.build(this.m.vfs,r=>this.journal(r)),n=s.load();return n?t.concat(n):(this.app=s,this.n++,this.results=null,this.at=Date.now(),this.d.started?.(this),this.check(),null)}journal(t){if(/^Traceback \(most recent call last\):$/.test(t)&&!this.tb){if(this.tb=!0,this.say(t),this.busy)for(let s of ae.dress(`Traceback (most recent call last):
  File`).split(`
`).slice(1,-1))this.say(s);return}this.tb&&/^\S/.test(t)&&(this.tb=!1),this.say(t)}disk(t,s){let n=t.ng?.S,r=m=>n?.map(h=>h.findLast(w=>w.name===m)?.args).filter(Boolean).at(-1);if(!n||n.length<2||!n[1].some(m=>m.name==="root"||m.name==="autoindex"))return!1;let a=r("root")?.[0];if(!a)return!1;let o=this.m.vfs,i=Ye(a+t.path),d=m=>(s.status(m),s.send(Ke(m,this.site),"text/html"),!0);if(!i.startsWith(Ye(a)))return d(404);let u=o.tryGet(i);if(!u)return d(404);if(u.t!=="d")return s.set("Last-Modified",Et(u.m)).set("Accept-Ranges","bytes"),s.send(u.bin?u.data:de(u.data),{html:"text/html",css:"text/css",js:"application/javascript",json:"application/json",txt:"text/plain",csv:"text/csv",svg:"image/svg+xml",pdf:"application/pdf"}[i.split(".").pop()]??"application/octet-stream"),!0;if(!t.path.endsWith("/"))return s.redirect(t.path+"/",301),!0;if(u.c.has("index.html"))return s.send(de(u.c.get("index.html").data),"text/html"),!0;if(r("autoindex")?.[0]!=="on")return d(403);let f=m=>$e("%d-%b-%Y %H:%M",m),c=[...u.c].filter(([m])=>m[0]!==".").sort((m,h)=>(h[1].t==="d")-(m[1].t==="d")||(m[0]<h[0]?-1:1));return s.send(de(`<html>\r
<head><title>Index of ${t.path}</title></head>\r
<body>\r
<h1>Index of ${t.path}</h1><hr><pre><a href="../">../</a>\r
${c.map(([m,h])=>{let w=m+(h.t==="d"?"/":"");return`<a href="${encodeURIComponent(m)}${h.t==="d"?"/":""}">${w}</a>${" ".repeat(Math.max(1,51-w.length))}${f(h.m)} ${String(h.t==="d"?"-":h.data.length).padStart(19)}`}).join(`\r
`)}\r
</pre><hr></body>\r
</html>\r
`),"text/html"),!0}async serve(t,s){if(this.disk(t,s))return;if(this.boot&&await this.boot,!this.running||!this.app){s.status(502),s.set("Content-Type","text/html"),s.body=de(Ke(502,this.site)),s.sent=!0;return}this.busy=!0;let n;try{n=await this.app.ask(xr(t))}finally{this.busy=!1}if(n.timeout){s.delay(3e4),s.error(502);return}s.status(n.status);for(let[r,a]of n.headers)/^content-length$/i.test(r)||s.add(r,a);s.body=n.body,s.sent=!0,s.wait=4+(n.ms??0)+s.wait%7,n.dead&&s.error(502)}async copy(t={},s={}){let n=Pt(this.m.vfs);for(let d of["write","read"])Object.hasOwn(n,d)&&delete n[d];for(let[d,u]of Object.entries(t))n.put(d[0]==="/"?d:`${this.dir}/${d}`,{data:u,owner:this.m.user??"learner"});let r=[],a=this.d.ownDb&&this.m.secure.desktop?.sql?Object.assign(Object.create(Object.getPrototypeOf(this.m)),this.m,{vfs:n}):this.m;a!==this.m&&(a.sql=new Kt(a,this.m.secure.desktop));let o=this.build(n,d=>r.push(d),a,s),i=o.boot?await o.boot():o.load();return{app:o,vfs:n,out:r,bad:i}}check(){if(!this.d.cases||this.off)return;let t=this.n;return this.job=(this.job??Promise.resolve()).then(async()=>{t===this.n&&await Ue(this,null,s=>t!==this.n?!1:(this.results={...s},this.m.state0?.poke(),!0))}).catch(s=>{console.error("retest",this.name,s)}),this.job}},As=e=>({name:e.name,title:e.title,hosts:[e.host].flat(),ip:e.ip??"10.20.4.61",tls:e.tls??!0,listen:e.listen,log:`/var/log/nginx/${e.name}.access.log`,headers:e.headers,server:e.server,maxBody:e.maxBody??1048576,gzip:!1,...e.site??{},routes:[...e.routes??[],["ANY /*",(t,s)=>t.site.svc.serve(t,s)]],ready(t,s,n){M.set(n),n.secure??={},e.nginx&&(t.ui.nginx??=new $t(n,t)).add(s,e.nginx),s.svc=new xt(e,n,t,s);let r=t.ui.nginx;if(r&&!r.told){let a=r.load.bind(r);r.told=!0,r.load=()=>{let o=a();for(let i of t.sites)i.svc&&(i.svc.results=null,i.svc.check());return o}}(n.secure.services??={})[e.name]=s.svc,e.seed?.(n,s.svc,t)}});var Sr="";var Fs=(e,t="")=>[...e?.c??[]].flatMap(([s,n])=>s==="node_modules"||s[0]==="."?[]:n.t==="d"?Fs(n,t+s+"/"):[t+s]);async function Ps(e){let t=M.of(e),s=[...e.args],n=e.vfs,r=e.sh.cwd;if(s[0]==="-v"||s[0]==="--version")return e.out(`v22.21.1
`),0;if(!s.length)return e.err(`The prompt of node is not a part of this lab. Write a file and start it: node file.js
`),1;if(s[0]==="--help"||s[0]==="-h")return e.out(`Usage: node [options] [ script.js ] [arguments]

Options:
  -c, --check           syntax check script without executing
  -e, --eval=...        evaluate script
  -p, --print [...]     evaluate script and print result
  --test                launch test runner on startup
  -v, --version         print Node.js version
`),0;let a=Object.fromEntries([...e.sh.exported].map(f=>[f,e.sh.vars[f]??""])),o=async(f,c={})=>{let m=new ue({m:t,vfs:c.vfs??n,dir:r,main:f,env:a,say:w=>{c.quiet||e.out(w+`
`)}}),h=await m.boot({args:s.slice(1),settle:!0,...c});return m.close(),h?(e.err(h.join(`
`)+`
`),1):m.port&&!c.test?(e.err(`node:events:497
      throw er; // Unhandled 'error' event
      ^

Error: listen EADDRINUSE: address already in use :::${m.port}
`),1):m.code??0},i=f=>{let c=e.abs(f);return c.startsWith(r+"/")?c.slice(r.length+1):c.split("/").pop()};if(["-e","--eval","-p","--print"].includes(s[0])){let f=s[1]??"",c={...n},m="[eval].js";n.put(`${r}/${m}`,{data:s[0][1]==="p"||s[0]==="--print"?`console.log(${f.replace(/;\s*$/,"")})`:f,owner:e.who.name});try{return await o(m)}finally{n.remove(`${r}/${m}`,null)}}if(s[0]==="--test"){let f=s.slice(1).filter(w=>w[0]!=="-"),c=Fs(n.tryGet(r)),m=f.length?f.map(i):c.filter(w=>/(\.|-|_)test\.js$|^test\/.*\.js$|(^|\/)test\.js$/.test(w)),h=0;if(!m.length)return e.out(`ℹ tests 0
ℹ suites 0
ℹ pass 0
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
`),0;for(let w of m)h=await o(w,{test:!0})||h;return e.sh.note?.("node-test",h?"fail":"pass"),h}let d=s[0]==="-c"||s[0]==="--check",u=d?s[1]:s[0];if(!u||!n.tryGet(e.abs(u))){let f=e.abs(u??"");return e.err(`node:internal/modules/cjs/loader:1386
  throw err;
  ^

Error: Cannot find module '${f}'
  code: 'MODULE_NOT_FOUND',
  requireStack: []
}

Node.js v22.21.1
`),1}if(d){let f=n.tryGet(e.abs(u)).data,c=new ue({m:t,vfs:n,dir:r,main:"__check.js",env:{}}),m=c.collect.bind(c);c.collect=()=>{let w=m();return{files:{"__check.js":"",[i(u)]:f},disk:w.disk}};let h=await c.boot();return c.close(),h?(e.err(h.join(`
`)+`
`),1):0}return o(i(u))}var Tr=e=>["s_client","x509","version",void 0].includes(e.args[0])?Lt.openssl(e):Ft(e),Ls={...Rt,node:Ps,openssl:Tr};function Er(e){let t=[],s=null,n=null,r=e.replace(/\r/g,"").split(`
`);for(let a=0;a<r.length;a++){let o=r[a];if(/^--- /.test(o)&&/^\+\+\+ /.test(r[a+1]??"")){let d=u=>u.slice(4).split("	")[0].trim();s={a:d(o),b:d(r[++a]),H:[]},t.push(s),n=null;continue}let i=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(o);if(i&&s){n={at:+i[1],n:+(i[2]??1),N:+(i[4]??1),L:[],line:a+1},s.H.push(n);let d=n.n,u=n.N;for(;(d>0||u>0)&&a+1<r.length;){let f=r[++a];if(f===""&&a+1>=r.length)break;let c=f[0]??" ";if(c!=="\\"){if(!" +-".includes(c)){n.bad=a+1;break}n.L.push([c,f.slice(1)]),c!=="+"&&d--,c!=="-"&&u--}}(d>0||u>0)&&(n.bad??=a+1)}}return t}async function Or(e){let t=null,s=!1,n=!1,r=null,a=null,o=e.sh.cwd,i=[...e.args];for(;i.length;){let c=i.shift();if(/^-p\d+$/.test(c))t=+c.slice(2);else if(c==="-p")t=+i.shift();else if(c==="-R"||c==="--reverse")s=!0;else if(c==="--dry-run")n=!0;else if(c==="-i")a=i.shift();else if(c==="-d")o=e.abs(i.shift());else{if(c==="--version")return e.out(`GNU patch 2.7.6
`),0;if(c[0]==="-"&&c!=="-")return e.err(`patch: unrecognized option '${c}'
patch: Try 'patch --help' for more information.
`),2;r?a=c:r=c}}let d;try{d=a&&a!=="-"?e.vfs.read(e.abs(a),e.who):e.stdin??""}catch(c){return e.err(`patch: **** Can't open patch file ${a} : ${c.message}
`),2}let u=Er(d);if(!u.some(c=>c.H.length))return e.err(`patch: **** Only garbage was found in the patch input.
`),2;let f=0;for(let c of u){let m=$=>$==="/dev/null"?null:t===null?$.split("/").pop():$.split("/").slice(t).join("/"),h=r??m(s?c.a:c.b)??m(c.a),w=h[0]==="/"?h:`${o}/${h}`,k=c.H.find($=>$.bad);if(k)return e.err(`patch: **** malformed patch at line ${k.bad}: 
`),2;let N=e.vfs.tryGet(w),ce=c.a==="/dev/null";if(!N&&!ce){e.out(`can't find file to patch at input line ${c.H[0].line}
Perhaps you used the wrong -p or --strip option?
The text leading up to this was:
--------------------------
|--- ${c.a}
|+++ ${c.b}
--------------------------
File to patch: 
Skip this patch? [y] 
Skipping patch.
${c.H.length} out of ${c.H.length} hunk${c.H.length===1?"":"s"} ignored
`),f=1;continue}let se=ce?[]:N.data.split(`
`);e.out(`${n?"checking":"patching"} file ${h}
`);let Tt=0,pe=0;if(c.H.forEach(($,Ee)=>{let Oe=$.L.filter(([S])=>S!==(s?"-":"+")).map(S=>S[1]),je=$.L.filter(([S])=>S!==(s?"+":"-")).map(S=>S[1]),K=$.at-1+Tt,Je=(S,Rs)=>S>=0&&Rs.every((Hs,Ds)=>(se[S+Ds]??null)===Hs),P=-1;for(let S=0;S<=se.length&&P<0;S++)Je(K+S,Oe)?P=K+S:Je(K-S,Oe)&&(P=K-S);if(ce&&(P=0),P<0){pe++;let S=0;for(;S<=se.length&&!Je(S,je);)S++;e.out(S<=se.length&&je.length?`Reversed (or previously applied) patch detected!  Assume -R? [n] 
Apply anyway? [n] 
Skipping patch.
${c.H.length} out of ${c.H.length} hunk${c.H.length===1?"":"s"} ignored
`:`Hunk #${Ee+1} FAILED at ${$.at}.
`);return}P!==K&&!ce&&e.out(`Hunk #${Ee+1} succeeded at ${P+1} (offset ${P-K} line${Math.abs(P-K)===1?"":"s"}).
`),se.splice(P,Oe.length,...je),Tt=P-($.at-1)+je.length-Oe.length}),pe&&(f=1,(pe<c.H.length||c.H.length)&&e.out(`${pe} out of ${c.H.length} hunk${c.H.length===1?"":"s"} FAILED
`)),!n&&pe<c.H.length){let $=se.join(`
`);try{e.vfs.write(w,ce&&!$.endsWith(`
`)?$+`
`:$,e.who)}catch(Ee){return e.err(`patch: **** Can't write ${h} : ${Ee.message}
`),2}e.sh.note?.("wrote",w)}}return f}var Gs={patch:Or,...Ls};var jr={A01:[22,23,36,59,61,65,200,201,219,276,281,282,283,284,285,352,359,377,379,402,424,425,441,497,538,540,548,552,566,601,615,639,668,732,749,862,863,918,922,1275],A02:[5,11,13,15,16,260,315,489,526,547,611,614,776,942,1004,1174],A03:[447,1035,1104,1329,1357,1395],A04:[261,296,319,320,321,322,323,324,325,326,327,328,329,330,331,332,334,335,336,337,338,340,342,347,523,757,759,760,780,916,1240,1241],A05:[20,74,76,77,78,79,80,83,86,88,89,90,91,93,94,95,96,97,98,99,103,104,112,113,114,115,116,129,159,470,493,500,564,610,643,644,917],A06:[73,183,256,266,269,286,311,312,313,316,362,382,419,434,436,444,451,454,472,501,522,525,539,598,602,628,642,646,653,656,657,676,693,799,807,841,1021,1022,1125],A07:[258,259,287,288,289,290,291,293,294,295,297,298,299,300,302,303,304,305,306,307,308,309,346,350,384,521,613,620,640,798,940,941,1390,1391,1392,1393],A08:[345,353,426,427,494,502,506,509,565,784,829,830,915,926],A09:[117,221,223,532,778],A10:[209,215,234,235,248,252,274,280,369,390,391,394,396,397,460,476,478,484,550,636,703,754,755,756]},Cs={A01:"Broken Access Control",A02:"Security Misconfiguration",A03:"Software Supply Chain Failures",A04:"Cryptographic Failures",A05:"Injection",A06:"Insecure Design",A07:"Authentication Failures",A08:"Software or Data Integrity Failures",A09:"Security Logging and Alerting Failures",A10:"Mishandling of Exceptional Conditions"},$r={A01:"40,20.15,3.74,7.04,3.84,1839701,32654",A02:"16,27.70,3.00,7.96,3.97,719084,1375",A03:"6,9.56,5.72,8.17,5.23,215248,11",A04:"32,13.77,3.80,7.23,3.90,1665348,2185",A05:"37,13.77,3.08,7.15,4.32,1404249,62445",A06:"39,22.18,1.86,6.96,4.05,729882,7647",A07:"36,15.80,2.92,7.69,4.44,1120673,7147",A08:"14,8.98,2.75,7.11,4.79,501327,3331",A09:"5,11.33,3.91,7.19,2.65,260288,723",A10:"24,20.67,2.95,7.11,3.81,769581,3416"},Nr=["Broken Access Control","Cryptographic Failures","Injection","Insecure Design","Security Misconfiguration","Vulnerable and Outdated Components","Identification and Authentication Failures","Software and Data Integrity Failures","Security Logging and Monitoring Failures","Server-Side Request Forgery (SSRF)"],Ar={"CWE-79":[14,311],"CWE-862":[22,41],"CWE-209":[17,58],"CWE-89":[6,19],"CWE-327":[11,13],"CWE-16":[19,24],"CWE-798":[5,7],"CWE-1104":[9,96]};function Fr(){let e=[];for(let[t,[s,n]]of Object.entries(Ar)){let r=Array(s).fill(1),a=n-s,o=0;for(;a>0;){let d=Math.min(a,1+(o*7+t.length)%23);r[o*5%s]+=d,a-=d,o++}let i=+t.slice(4);for(let d=0;d<s;d++)e.push([`app${String((i*3+d*7)%40+1).padStart(2,"0")}`,t,r[d]])}return`application,cwe,findings
`+e.sort((t,s)=>t[0]<s[0]?-1:t[0]>s[0]?1:+t[1].slice(4)-+s[1].slice(4)).map(t=>t.join(",")).join(`
`)+`
`}var qs={"2025.csv":`rank,category,cwes,max_incidence,avg_incidence,avg_exploit,avg_impact,occurrences,cves
`+Object.keys(Cs).map(e=>`${e}:2025,${Cs[e]},${$r[e]}
`).join(""),"2021.csv":`rank,category
`+Nr.map((e,t)=>`A${String(t+1).padStart(2,"0")}:2021,${e}
`).join(""),"cwe-map.csv":`cwe,category
`+Object.entries(jr).flatMap(([e,t])=>t.map(s=>[s,e])).sort((e,t)=>e[0]-t[0]).map(([e,t])=>`CWE-${e},${t}:2025
`).join(""),"survey.csv":Fr(),"README.txt":`The numbers of the OWASP Top 10:2025 (OWASP Foundation, CC BY-SA 4.0,
https://owasp.org/Top10/2025/), as tables for this lab.

2025.csv     the ten categories with their numbers. Incidence in percent.
2021.csv     the names of the edition before.
cwe-map.csv  which weakness (CWE) belongs to which category.
survey.csv   an INVENTED survey: 40 applications, their weaknesses, and how
             often each one was found.
`};for(let[e,t]of Object.entries(kt))he[e]=(s,n)=>As({name:e,...t(s,n)});he.gullcdn=hs;he.gullmail=Dt;he.gullapi=Mt;Yt();var Yo={};function Ko(e,t){M.set(e),e.secure??={},e.secure.conf=t.secure??{},e.secure.desktop=t;let s=e.started;if(e.started=n=>{s?.(n),e.state0=n.state;for(let r of Object.values(e.secure.services??{}))r.job?.then(()=>n.state.poke())},Pr(e,e.secure.conf.inside),e.secure.conf.top10)for(let[n,r]of Object.entries(qs))e.vfs.put(`${e.home??"/home/learner"}/top10/${n}`,{data:r,owner:e.user??"learner",mtime:e.now()-9e8});e.secure.settle=async()=>{for(;;){let n=Object.values(e.secure.services??{}),r=n.map(a=>a.job);if(await Promise.all(r),n.every((a,o)=>a.job===r[o]))return}};for(let n of Object.keys(Cr))e.vfs&&!e.vfs.tryGet("/usr/bin/"+n)&&e.vfs.put("/usr/bin/"+n,{data:"ELF "+n,bin:!0,mode:493})}function Pr(e,t){for(let[s,n]of Object.entries(t??{}))e.lan&&(e.lan.local.ports[s]={http:n}),e.web?.add({name:`inner-${s}`,hidden:!0,hosts:["localhost","127.0.0.1"],ip:"127.0.0.1",listen:[{port:+s}],server:"inner",routes:Object.entries(n).map(([r,a])=>[r,(o,i)=>i.status(a.status??200).send(a.json!==void 0?JSON.stringify(a.json)+`
`:a.body??"",a.json!==void 0?"application/json":a.type??"text/html; charset=utf-8")])}),(e.sys?.net??e.net).listen?.push({proto:"tcp",addr:"127.0.0.1",port:+s,name:"berthd",pid:880,unit:"inner"})}var te=e=>e.secure?.services??{},Lr=async e=>{let t=M.of(e),s=te(t),n=Object.keys(s).filter(o=>s[o].d.cases),r=e.args.filter(o=>o[0]!=="-");if(e.args.includes("--help"))return e.out(`usage: retest [APPLICATION] [FINDING ...]
Runs the list of tests against a copy of the running application.
`),0;r.length&&s[r[0]]&&(n=[r.shift()]);let a=0;if(!n.length)return e.err(`retest: there is no application here
`),2;for(let o of n){let i=s[o],d=Object.keys(i.d.cases),u=r.map(k=>d.find(N=>N.toLowerCase()===k.toLowerCase())??k),f=u.find(k=>!d.includes(k));if(f)return e.err(`retest: there is no finding ${f}. There are: ${d.join(", ")}
`),2;if(!i.running)return e.err(`retest: ${o} does not run. Look at: journalctl -u ${o} -n 20
`),2;let c=await Ue(i,u.length?u:null);i.results={...i.results??{},...c};let[m,h]=Ns(i,c,e.tty?{ok:"\x1B[32m",bad:"\x1B[31m",dim:"\x1B[2m",b:"\x1B[1m",off:"\x1B[0m"}:{ok:"",bad:"",dim:"",b:"",off:""});e.out(m),["app.py","server.js"].some(k=>{let N=t.vfs.tryGet(`${i.dir}/${k}`);return N&&N.m>(t.sys?.st?.(i.unit).since??1/0)})&&e.out(`
Note: the files are newer than the running program. To load them: sudo systemctl restart ${o}
`),u.length||(i.ran=(i.ran??0)+1),t.state0?.poke(),h&&(a=1)}return a},Gr=async e=>{let t=M.of(e),s="app",n=[...e.args];for(let i=0;i<n.length;i++)n[i]==="--app"||n[i]==="-A"?(s=n[i+1],n.splice(i,2),i--):/^--app=/.test(n[i])&&(s=n[i].slice(6),n.splice(i,1),i--);if(n[0]==="--version")return e.out(`Python 3.12.3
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
`),2;let a=new ae({m:t,vfs:e.vfs,dir:e.sh.cwd,file:r,say:i=>e.err(i+`
`)}),o=a.load();return o?(e.err(o.join(`
`)+`
`),1):n[0]==="routes"?(e.out(a.table()),0):n[0]==="run"?(e.err(` * Serving Flask app '${s}'
 * Debug mode: ${n.includes("--debug")?"on":"off"}
Address already in use
Port 5000 is in use by another program. Either identify and stop that program, or start the server with a different port.
`),1):(e.err(`Usage: flask [OPTIONS] COMMAND [ARGS]...
Try 'flask --help' for help.

Error: No such command '${n[0]}'.
`),2)},Cr={retest:Lr,flask:Gr,...Gs},We=(e,t)=>{let s=[];for(let n=0;n<t-1;n++){let r=e.indexOf(",");s.push(e.slice(0,r).trim()),e=e.slice(r+1)}return s.push(e.trim()),s},St=e=>{let t=e.lastIndexOf("/");return new RegExp(e.slice(1,t),e.slice(t+1))},Is=e=>`${e.sent}
=>
${e.got.slice(0,4e3)}`.replace(/\r/g,""),zo={ghostLike:(e,t)=>{let s=St(t),n=new Set,r=a=>/\ncookie: ?([^\n]*)/i.exec(Is(a))?.[1];for(let a of e.web?.log??[]){let o=r(a);if(o){if(a.method==="POST"&&/\/logout$/.test(a.url))n.add(o);else if(n.has(o)&&s.test(`${a.method} ${a.url} ${a.status}`))return!0}}return!1},sinceRawLike:(e,t,s)=>{let[n,r]=We(t,2),a=s?.done?.[n]??1/0,o=St(r);return!!e.web?.log.some(i=>i.real>=a&&o.test(Is(i)))},holds:(e,t)=>{let[s,n]=We(t,2),r=te(e)[s];return!!r?.running&&r.results?.[n]?.ok===!0},open:(e,t)=>{let[s,n]=We(t,2),r=te(e)[s];return!!r?.results&&r.results[n]?.ok===!1},retested:(e,t)=>(te(e)[t.trim()]?.ran??0)>0,safeenv:(e,t)=>{let s=te(e)[t.trim()],n=e.sys,r=n.unit(s.unit),a=n.val(r,"Service","EnvironmentFile").replace(/^-/,""),o=a&&e.vfs.tryGet(a);if(!o||a.startsWith(s.dir)||o.mode&63||o.u!=="root"||(r.cfg.Service.Environment??[]).some(d=>/KEY/.test(d)))return!1;let i=s.environ();return/^gml_live_\w{24}$/.test(i.MAIL_KEY??"")&&(i.SECRET_KEY??"").length>=32&&n.isActive(s.unit)},rotated:(e,t)=>{let s=te(e)[t.trim()].environ().MAIL_KEY,n=Bt(e,s);return!!n&&!n.off&&![Xe,Ze].includes(s)&&e.gullmail.log.some(r=>r.key===n.id&&/letter/.test(r.what))&&!Ut(e).some(r=>[Xe,Ze].includes(r.key))},srcLike:(e,t)=>{let[s,n,r]=We(t,3),a=te(e)[s],o=a&&e.vfs.tryGet(`${a.dir}/${n}`);return!!o&&St(r).test(o.data)}};export{Yo as apps,zo as atoms,Cr as commands,Sr as css,Bs as man,Ko as setup};
