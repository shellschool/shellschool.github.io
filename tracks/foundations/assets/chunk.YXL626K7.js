import{a as _,b as V,c as H,e as y,f as P,k as j,l as Q,m as K,n as M,o as G,p as Z,q as X,r as k}from"./chunk.XNBHF636.js";import{a as F}from"./chunk.TPXIXYVD.js";import{b as Y}from"./chunk.K36XF645.js";var E=y,T=c=>`${E(c.schema)}.${E(c.name)}`,v="l19LsR5V4nL2KCbXuXHfNNbko7Eak4MpfZi7VKUHwOj9u8NgMG4y6N4htlMqbJW",ct=(c,t)=>V(t.t)?`${c.enumOf(t.t).schema}.${E(c.enumOf(t.t).name)}`:Q(t.t,t.mod),lt={r:"SELECT",a:"INSERT",w:"UPDATE",d:"DELETE",D:"TRUNCATE",x:"REFERENCES",t:"TRIGGER",U:"USAGE",C:"CREATE",c:"CONNECT",T:"TEMPORARY"},B=(c,t,n)=>c.some(o=>{let[r,d]=o.includes(".")?o.split("."):[null,o],f=i=>new RegExp("^"+i.replace(/"/g,"").replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")+"$");return f(d).test(n.name)&&(!r||f(r).test(t.name))});function J(c,t,n){c.run("BEGIN");try{return n&&c.run(n),ft(c,t)}finally{c.run("ROLLBACK")}}function ft(c,t={}){let n=[],o=(s,e,$,h={})=>n.push({type:s,name:e.name,schema:e.schema??"-",owner:e.owner??"postgres",sql:$,...h}),r=j(c).filter(([s,e])=>!e.temp&&(t.n?.length?t.n.includes(s.name):!0)&&!(t.N??[]).includes(s.name)),d=t.t?.length?r.filter(([s,e])=>e.kind==="i"||e.kind==="S"?!1:B(t.t,s,e)):r;if(t.t?.length&&!d.length)return null;let f=d.filter(([s,e])=>!(t.T?.length&&B(t.T,s,e)));if(t.t?.length)for(let s of r)s[1].kind==="S"&&(s[1].of&&f.some(e=>e[1]===s[1].of[0])||B(t.t,s[0],s[1]))&&f.push(s);let i=(s,e)=>t.O?"":`


ALTER ${s} ${T(e)} OWNER TO ${E(e.owner)};`,a=(s,e)=>s[1].name<e[1].name?-1:1,l=f.filter(s=>s[1].kind!=="i").sort(a),A=new Set,g=(s,e,$,h)=>{if(t.x)return;let O=c.aclText(s,e);if(!O)return;let m=s.owner,S=[];s.acl.some(w=>w.who===m)||S.push(`REVOKE ALL ON ${$} ${h} FROM ${E(m)};`);for(let w of s.acl){if(w.who===m)continue;let u=O.find(q=>q.startsWith((w.who==="public"?"":E(w.who))+"="));if(!u)continue;let N=u.split("=")[1].split("/")[0],D=[...N.replace(/\*/g,"")],it=N.includes("*"),rt=D.length>={table:7,sequence:3,schema:2}[e];S.push(`GRANT ${rt?"ALL":D.sort((q,at)=>"raxdtDw".indexOf(q)-"raxdtDw".indexOf(at)).map(q=>lt[q]).join(",")} ON ${$} ${h} TO ${w.who==="public"?"PUBLIC":E(w.who)}${it?" WITH GRANT OPTION":""};`)}S.length&&n.push({type:"ACL",name:`${$} ${s.name}`,schema:e==="schema"?"-":s.schema,owner:m,sql:S.join(`
`),pre:"post"})},p=(s,e,$,h)=>{$&&o("COMMENT",{...e,name:`${s} ${h??e.name}`},`COMMENT ON ${s} ${s==="SCHEMA"?E(e.name):h?`${T(e)}.${E(h.split(".")[1])}`:T(e)} IS ${P($)};`,{pre:"pre"})};if(!t.t?.length){for(let s of c.db.schemas.values())s.name!=="public"&&(!t.n?.length||t.n.includes(s.name))&&o("SCHEMA",{name:s.name,owner:s.owner},`CREATE SCHEMA ${E(s.name)};${t.O?"":`


ALTER SCHEMA ${E(s.name)} OWNER TO ${E(s.owner)};`}`,{pre:"pre"});for(let s of c.db.schemas.values())for(let e of s.types.values())o("TYPE",e,`CREATE TYPE ${T(e)} AS ENUM (
${e.labels.map($=>"    "+P($)).join(`,
`)}
);${i("TYPE",e)}`,{pre:"pre"})}let b=s=>{c.exec.fullNames=!0;try{return(c.exec.bindView(s.q)[2]??s.text).replace(/;\s*$/,"")}finally{c.exec.fullNames=!1}},L=([s,e])=>{if(!A.has(e)){if(A.add(e),e.kind==="v"||e.kind==="m")for(let $ of e.deps??[]){let h=l.find(O=>O[1]===$.tab);h&&L(h)}if(e.kind==="r"){let $=e.cols.map(h=>{let O=h.seq?null:K(c,e,h);return`    ${E(h.name)} ${ct(c,h)}${h.gen?` GENERATED ALWAYS AS ((${c.exec.genShow(e,h).replace(/^\((.*)\)$/,"$1")})) STORED`:O?` DEFAULT ${O}`:""}${h.nn?" NOT NULL":""}`});for(let h of e.cons.filter(O=>O.t==="c").sort((O,m)=>O.name<m.name?-1:1))$.push(`    CONSTRAINT ${E(h.name)} CHECK (${h.full})`);o("TABLE",e,`CREATE ${e.unl?"UNLOGGED ":""}TABLE ${T(e)} (
${$.join(`,
`)}
);${i("TABLE",e)}`,{pre:"pre"}),p("TABLE",e,e.comment);for(let h of e.cols)p("COLUMN",e,h.comment,`${e.name}.${h.name}`)}else if(e.kind==="v")o("VIEW",e,`CREATE VIEW ${T(e)} AS
${b(e)};${i("VIEW",e)}`,{pre:"pre"}),p("VIEW",e,e.comment);else if(e.kind==="m")o("MATERIALIZED VIEW",e,`CREATE MATERIALIZED VIEW ${T(e)} AS
${b(e)}
  WITH NO DATA;${i("MATERIALIZED VIEW",e)}`,{pre:"pre"});else if(e.kind==="S"){let $=e.of,h=`    START WITH ${e.start}
    INCREMENT BY ${e.inc}
    ${e.min===1?"NO MINVALUE":`MINVALUE ${e.min}`}
    NO MAXVALUE
    CACHE 1`;$?.[1].ident?o("SEQUENCE",e,`ALTER TABLE ${T($[0])} ALTER COLUMN ${E($[1].name)} ADD GENERATED ${$[1].ident==="a"?"ALWAYS":"BY DEFAULT"} AS IDENTITY (
    SEQUENCE NAME ${T(e)}
${h}
);`,{pre:"pre"}):(o("SEQUENCE",e,`CREATE SEQUENCE ${T(e)}
${e.t==="int8"?"":`    AS ${{int4:"integer",int2:"smallint"}[e.t]}
`}${h};${i("SEQUENCE",e)}`,{pre:"pre"}),$&&o("SEQUENCE OWNED BY",e,`ALTER SEQUENCE ${T(e)} OWNED BY ${T($[0])}.${E($[1].name)};`,{pre:"pre"}))}}};for(let s of l.filter(e=>e[1].kind!=="S")){L(s);for(let e of l)e[1].kind==="S"&&e[1].of?.[0]===s[1]&&L(e)}for(let s of l)L(s);let R=l.filter(s=>s[1].kind==="r").map(s=>s[1]);for(let s of R)for(let e of s.cols)e.seq&&!e.ident&&o("DEFAULT",{...s,name:`${s.name} ${e.name}`},`ALTER TABLE ONLY ${T(s)} ALTER COLUMN ${E(e.name)} SET DEFAULT nextval('${T(e.seq)}'::regclass);`,{pre:"pre"});for(let s of R){let e=s.cols.map((u,N)=>u.gen?-1:N).filter(u=>u>=0),$=e.map(u=>E(s.cols[u].name)).join(", "),h=s.rows.filter(u=>c.exec.live(u)===!0||u.xmax&&u.xmax!==c.tx?.xid&&c.cluster.active.has(u.xmax)).map(u=>e.map(N=>u.v[N]===null?null:H(s.cols[N].t,u.v[N],c))),O=u=>u===null?"\\N":u.replace(/\\/g,"\\\\").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r"),m=e.map(u=>/^(int|numeric|float|oid)/.test(s.cols[u].t)&&s.cols[u].t!=="interval"),S=(u,N)=>u===null?"NULL":m[N]?u:s.cols[e[N]].t==="bool"?u==="t"?"true":"false":P(u),w=t.inserts||t.colins?h.map(u=>`INSERT INTO ${T(s)}${t.colins?` (${$})`:""} VALUES (${u.map(S).join(", ")});`).join(`
`):`COPY ${T(s)} (${$}) FROM stdin;
${h.map(u=>u.map(O).join("	")+`
`).join("")}\\.`;o("TABLE DATA",s,w,{pre:"data",head:`Data for Name: ${s.name}`})}for(let s of l)s[1].kind==="S"&&o("SEQUENCE SET",s[1],`SELECT pg_catalog.setval('${T(s[1])}', ${s[1].last}, ${s[1].called});`,{pre:"data"});let I=(s,e)=>({...s,name:`${s.name} ${e.name}`}),U=R.flatMap(s=>s.cons.map(e=>[s,e])).sort((s,e)=>s[0].name+" "+s[1].name<e[0].name+" "+e[1].name?-1:1);for(let[s,e]of U)(e.t==="p"||e.t==="u")&&o("CONSTRAINT",I(s,e),`ALTER TABLE ONLY ${T(s)}
    ADD CONSTRAINT ${E(e.name)} ${k(e)};`,{pre:"post"});for(let s of l.flatMap(e=>e[1].indexes??[]).filter(e=>!e.con).sort((e,$)=>e.name<$.name?-1:1))o("INDEX",s,X(s)+";",{pre:"post"});for(let[s,e]of U)e.t==="f"&&o("FK CONSTRAINT",I(s,e),`ALTER TABLE ONLY ${T(s)}
    ADD CONSTRAINT ${E(e.name)} ${k(e).replace(/REFERENCES [^(]+\(/,`REFERENCES ${T(e.ref)}(`)};`,{pre:"post"});for(let s of R)for(let e of s.policies)o("POLICY",I(s,e),`CREATE POLICY ${E(e.name)} ON ${T(s)}${e.perm?"":" AS RESTRICTIVE"}${e.cmd!=="all"?` FOR ${e.cmd.toUpperCase()}`:""}${e.roles[0]!=="public"?` TO ${e.roles.map(E).join(", ")}`:""}${e.usingText?` USING ((${e.usingText.replace(/^\((.*)\)$/,"$1")}))`:""}${e.checkText?` WITH CHECK ((${e.checkText.replace(/^\((.*)\)$/,"$1")}))`:""};`,{pre:"post"});for(let s of R)s.rls&&o("ROW SECURITY",s,`ALTER TABLE ${T(s)} ENABLE ROW LEVEL SECURITY;`,{pre:"post"});if(!t.t?.length)for(let s of c.db.schemas.values())(s.name!=="public"||s.acl?.length>2)&&g({...s,schema:"-"},"schema","SCHEMA",E(s.name));for(let s of l){let e=s[1];if(g(e,e.kind==="S"?"sequence":"table",e.kind==="S"?"SEQUENCE":"TABLE",T(e)),!t.x)for(let $ of e.cols??[])for(let h of $.acl??[])n.push({type:"ACL",name:`COLUMN ${e.name}.${$.name}`,schema:e.schema,owner:e.owner,sql:`GRANT ${[...h.p].map(O=>`${O.toUpperCase()}(${E($.name)})`).join(",")} ON TABLE ${T(e)} TO ${h.who==="public"?"PUBLIC":E(h.who)};`,pre:"post"})}for(let s of l)s[1].kind==="m"&&o("MATERIALIZED VIEW DATA",s[1],`REFRESH MATERIALIZED VIEW ${T(s[1])};`,{pre:"data"});return n.filter(s=>t.a?s.pre==="data":t.s?s.pre!=="data":!0)}var z={TABLE:"TABLE",VIEW:"VIEW","MATERIALIZED VIEW":"MATERIALIZED VIEW",SEQUENCE:"SEQUENCE",TYPE:"TYPE",SCHEMA:"SCHEMA",INDEX:"INDEX"};function Ot(c,t={}){let n=t.version,o=a=>a,r=`--
-- PostgreSQL database dump
--

\\restrict ${v}

-- Dumped from database version ${n}
-- Dumped by pg_dump version ${n}

`,d=`SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

`;r+=d;let f=t.ifexists?"IF EXISTS ":"";if(t.create)t.clean&&(r+=`DROP DATABASE ${f}${E(t.db)};
`),r+=`--
-- Name: ${t.db}; Type: DATABASE; Schema: -; Owner: ${t.dbowner}
--

CREATE DATABASE ${E(t.db)} WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'C.UTF-8';


${t.O?"":`ALTER DATABASE ${E(t.db)} OWNER TO ${E(t.dbowner)};

`}\\unrestrict ${v}
\\connect ${E(t.db)}
\\restrict ${v}

`+d;else if(t.clean)for(let a of[...c].reverse()){let[l,A]=a.name.split(" ");/CONSTRAINT$/.test(a.type)?r+=`ALTER TABLE ${f}ONLY ${E(a.schema)}.${l} DROP CONSTRAINT ${f}${A};
`:z[a.type]&&(r+=`DROP ${z[a.type]} ${f}${a.schema==="-"?"":E(a.schema)+"."}${E(a.name)};
`)}let i=!0;for(let a of c)a.type==="TABLE"&&i&&(r+=`SET default_tablespace = '';

SET default_table_access_method = heap;

`,i=!1),r+=`--
-- ${a.head??`Name: ${o(a.name)}`}; Type: ${a.type}; Schema: ${a.schema}; Owner: ${t.O?"-":a.owner}
--

${a.sql}

${a.type==="ROW SECURITY"||/\n\n\nALTER [^\n]* OWNER TO [^\n]*;$/.test(a.sql)?"":`
`}`;return r+`--
-- PostgreSQL database dump complete
--

\\unrestrict ${v}

`}var tt="PGDMP\0\b\0\0\0\0",pt=c=>btoa(String.fromCharCode(...new Uint8Array(0))+unescape(encodeURIComponent(c))),dt=c=>decodeURIComponent(escape(atob(c))),et=c=>tt+pt(JSON.stringify(c)),St=c=>{if(!c.startsWith("PGDMP"))return null;try{return JSON.parse(dt(c.slice(tt.length)))}catch{return!1}},Nt=(c,t)=>`;
; Archive created at ${t(c.at)}
;     dbname: ${c.db}
;     TOC Entries: ${c.L.length+5}
;     Compression: gzip
;     Dump Version: 1.15-0
;     Format: CUSTOM
;     Integer: 4 bytes
;     Offset: 8 bytes
;     Dumped from database version: ${c.v}
;     Dumped by pg_dump version: ${c.v}
;
;
; Selected TOC Entries:
;
${c.L.map((n,o)=>`${3200+o}; ${{TABLE:1259,INDEX:1259,VIEW:1259,SEQUENCE:1259,TYPE:1247,CONSTRAINT:2606,"FK CONSTRAINT":2606,DEFAULT:2604,POLICY:3256}[n.type]??0} ${/ACL|COMMENT|SET|OWNED/.test(n.type)?0:17041+o*3} ${n.type} ${n.schema} ${n.name} ${n.owner}
`).join("")}`;function Rt(c,t,n=!0){let o=`--
-- PostgreSQL database cluster dump
--

\\restrict `+v+`

SET default_transaction_read_only = off;

SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

--
-- Roles
--

`,r=[...c.roles.values()].filter(i=>!i.sys).sort((i,a)=>i.name<a.name?-1:1),d=(i,a)=>i?a:"NO"+a;for(let i of r)o+=`CREATE ROLE ${E(i.name)};
ALTER ROLE ${E(i.name)} WITH ${d(i.super,"SUPERUSER")} ${d(i.inherit,"INHERIT")} ${d(i.createrole,"CREATEROLE")} ${d(i.createdb,"CREATEDB")} ${d(i.login,"LOGIN")} ${d(i.repl,"REPLICATION")} ${d(i.bypass,"BYPASSRLS")}${i.pw!=null&&n?` PASSWORD ${P(n(i))}`:""}${i.until?` VALID UNTIL '${i.until}'`:""};
`;let f=c.members.filter(i=>!c.roles.get(i.who)?.sys);return f.length&&(o+=`
--
-- Role memberships
--

${f.map(i=>`GRANT ${E(i.role)} TO ${E(i.who)} WITH ${i.admin?"ADMIN OPTION, ":""}INHERIT ${i.inherit??c.roles.get(i.who).inherit?"TRUE":"FALSE"} GRANTED BY postgres;
`).join("")}`),o+`




\\unrestrict ${v}

--
-- PostgreSQL database cluster dump complete
--

`}var C="/etc/postgresql/16/main",x="/var/lib/postgresql/16/main",W="/var/log/postgresql/postgresql-16-main.log",ht="/var/run/postgresql",ut=`# PostgreSQL Client Authentication Configuration File
# ===================================================
#
# The first line that fits the connection type, database, user and address
# decides how a client has to prove who it is. No line fits: access refused.
#
# TYPE  DATABASE        USER            ADDRESS                 METHOD

# Database administrative login by Unix domain socket
local   all             postgres                                peer

# "local" is for Unix domain socket connections only
local   all             all                                     peer
# IPv4 local connections:
host    all             all             127.0.0.1/32            scram-sha-256
# IPv6 local connections:
host    all             all             ::1/128                 scram-sha-256
`,mt=`# -----------------------------
# PostgreSQL configuration file
# -----------------------------
#
# name = value. Lines that start with # are comments, and show the default.
# After a change: sudo systemctl reload postgresql
# (lines marked "change requires restart" need: sudo systemctl restart postgresql)

#------------------------------------------------------------------------------
# FILE LOCATIONS
#------------------------------------------------------------------------------
data_directory = '/var/lib/postgresql/16/main'		# (change requires restart)
hba_file = '/etc/postgresql/16/main/pg_hba.conf'	# (change requires restart)

#------------------------------------------------------------------------------
# CONNECTIONS AND AUTHENTICATION
#------------------------------------------------------------------------------
#listen_addresses = 'localhost'		# what IP address(es) to listen on;
					# (change requires restart)
port = 5432				# (change requires restart)
max_connections = 100			# (change requires restart)
#password_encryption = scram-sha-256	# scram-sha-256 or md5
ssl = on

#------------------------------------------------------------------------------
# RESOURCE USAGE
#------------------------------------------------------------------------------
shared_buffers = 128MB			# (change requires restart)
#work_mem = 4MB

#------------------------------------------------------------------------------
# REPORTING AND LOGGING
#------------------------------------------------------------------------------
#log_min_duration_statement = -1	# -1 is disabled, 0 logs all statements
					# and their durations, in milliseconds
#log_connections = off
#log_disconnections = off
log_line_prefix = '%m [%p] %q%u@%d '	# special values: %m = time with milliseconds,
					# %p = process ID, %u = user name,
					# %d = database name, %h = remote host
#log_statement = 'none'			# none, ddl, mod, all
log_timezone = 'Etc/UTC'

#------------------------------------------------------------------------------
# CLIENT CONNECTION DEFAULTS
#------------------------------------------------------------------------------
datestyle = 'iso, mdy'
timezone = 'Etc/UTC'
`,nt=c=>Y("%Y-%m-%d %H:%M:%S",c/1e3)+"."+String(Math.floor(c/1e3)%1e3).padStart(3,"0")+" UTC",st=c=>c.split(".").reduce((t,n)=>t*256+ +n,0),Et=(c,t)=>{if(t==="all")return!0;if(t==="samehost"||t==="samenet")return c.startsWith("10.20.4.")||c==="127.0.0.1";let[n,o="32"]=t.split("/");if(n.includes(":")!==c.includes(":"))return!1;if(n.includes(":"))return n===c||n==="::"&&o==="0";let r=2**(32-+o);return Math.floor(st(c)/r)===Math.floor(st(n)/r)},$t=c=>{let t=[],n=[];return c.split(`
`).forEach((o,r)=>{let d=o.replace(/#.*/,"").trim();if(!d)return;let f=d.split(/\s+/),i=f[0];if(!["local","host","hostssl","hostnossl"].includes(i)){n.push([r+1,`invalid connection type "${i}"`]);return}let a=i==="local",l=a?4:5;if(f.length<l){n.push([r+1,f.length===1?"end-of-line before database specification":f.length===2?"end-of-line before role specification":!a&&f.length===3?"end-of-line before IP address specification":"end-of-line before authentication method"]);return}let A=a?null:f[3],g=f[l-1],p=l;if(!a&&/^\d+\.\d+\.\d+\.\d+$/.test(g)&&(A+="/"+g.split(".").reduce((b,L)=>b+(+L).toString(2).replace(/0/g,"").length,0),g=f[5],p=6),!["trust","reject","scram-sha-256","md5","password","peer","ident","cert","gss","ldap"].includes(g)){n.push([r+1,`invalid authentication method "${g??""}"`]);return}if(g==="peer"&&!a){n.push([r+1,"peer authentication is only supported on local sockets"]);return}t.push({line:r+1,raw:o,type:i,db:f[1],user:f[2],addr:A,method:g})}),[t,n]},gt=c=>{let t={};for(let n of c.split(`
`)){let o=/^\s*([A-Za-z_][\w.]*)\s*(?:=\s*|\s)\s*(?:'((?:[^']|'')*)'|([^\s#]+))/.exec(n.replace(/^\s*#.*/,""));o&&(t[o[1].toLowerCase()]=o[2]!==void 0?o[2].replace(/''/g,"'"):o[3])}return t},ot=class{constructor(t,n){let o=this.vfs=t.vfs,r=n.sql??{};this.m=t,this.o=r,this.results=[],this.feed=[],this.on=new Set,this.net=t.net;let d=0,f=()=>{let p=Math.floor(t.now()*1e3);return d=Math.max(d+1,p)},i=this.c=new Z({seed:18,now:f,log:p=>this.write(p)});if(i.fs={read:p=>{if(!o.tryGet(p))throw new _("58P01",`could not open file "${p}" for reading: No such file or directory`,{hint:"COPY FROM instructs the PostgreSQL server process to read a file. You may want a client-side facility such as psql's \\copy."});return o.read(p,this.who())},write:(p,b)=>{try{o.write(p,b,this.who())}catch(L){throw new _("42501",`could not open file "${p}" for writing: ${L.message}`,{hint:"COPY TO instructs the PostgreSQL server process to write a file. You may want a client-side facility such as psql's \\copy."})}}},!t.users.postgres){t.users.postgres={uid:114,gid:120,group:"postgres",groups:["postgres","ssl-cert"],home:"/var/lib/postgresql",password:null,locked:!0,gecos:"PostgreSQL administrator",shell:"/bin/bash"},t.users._groups.postgres=120;let p=o.tryGet("/etc/passwd");p&&(p.data+=`postgres:x:114:120:PostgreSQL administrator,,,:/var/lib/postgresql:/bin/bash
`)}let a=p=>t.now()-p*864e5,l={owner:"postgres",group:"postgres"},A=(p,b={})=>{o.tryGet(p)||o.put(p,{type:"d",mtime:a(120),...b})},g=(p,b,L={})=>{o.tryGet(p)||o.put(p,{data:b,mtime:a(60),...L})};for(let p of["/etc/postgresql","/etc/postgresql/16",C,"/var/lib/postgresql","/var/lib/postgresql/16","/var/run/postgresql"])A(p,l);A(x,{...l,mode:448});for(let p of["base","global","pg_wal","pg_xact"])A(`${x}/${p}`,{...l,mode:448});g(`${x}/PG_VERSION`,`16
`,{...l,mode:384}),A("/var/log/postgresql",{owner:"root",group:"postgres",mode:1021}),g(`${C}/postgresql.conf`,mt,{...l,mode:420}),g(`${C}/pg_hba.conf`,ut,{...l,mode:416}),g(W,"",{owner:"postgres",group:"adm",mode:416,mtime:t.now()});for(let p of["postgres","initdb","pg_ctl"])g(`/usr/lib/postgresql/16/bin/${p}`,"ELF "+p,{bin:!0,mode:493});if(r.hba&&(o.tryGet(`${C}/pg_hba.conf`).data=r.hba),r.conf){let p=o.tryGet(`${C}/postgresql.conf`);for(let[b,L]of Object.entries(r.conf)){let R=new RegExp(`^#?${b} = .*$`,"m"),I=`${b} = ${/^[\w.]+$/.test(L)?L:`'${L}'`}`;p.data=R.test(p.data)?p.data.replace(R,I):p.data+I+`
`}}i.onauto=p=>o.put(`${x}/postgresql.auto.conf`,{data:`# Do not edit this file manually!
# It will be overwritten by the ALTER SYSTEM command.
`+Object.entries(p).map(([b,L])=>`${b} = '${L}'
`).join(""),...l,mode:384,mtime:t.now()}),i.hba=()=>this.hba,i.onreload=()=>this.reload(),this.quietly(()=>this.load(!0)),this.service(),this.seed(r,n),i.sessions.length=0,this.ghosts(r.ghosts),i.watch.add(p=>{(p==="lock"||p==="session")&&this.st?.poke?.()})}who(){return{name:"postgres",...this.m.users.postgres}}quietly(t){let n=this.mute;this.mute=this.c.hush=!0;try{return t()}finally{this.mute=this.c.hush=n}}load(t){let n=this.vfs,[o,r]=$t(n.tryGet(`${C}/pg_hba.conf`)?.data??"");if(r.length){for(let[a,l]of r)this.c.write("LOG",`${l}`,{}),this.raw(`${this.pre()}CONTEXT:  line ${a} of configuration file "${C}/pg_hba.conf"`);this.raw(`${this.pre()}LOG:  ${C}/pg_hba.conf was not reloaded`)}else this.hba=o;let d=gt(n.tryGet(`${C}/postgresql.conf`)?.data??""),f={};for(let[a,l]of Object.entries(d)){let A=G[a];if(!A){a!=="log_timezone"&&this.c.write("LOG",`unrecognized configuration parameter "${a}" in file "${C}/postgresql.conf"`,{});continue}if(A[3]==="postmaster"&&!t){String(this.c.conf[a]??A[0])!==String(l)&&this.c.write("LOG",`parameter "${a}" cannot be changed without restarting the server`,{}),this.c.conf[a]!==void 0&&(f[a]=this.c.conf[a]);continue}if(A[1]==="bool"){let g={on:"on",true:"on",yes:"on",1:"on",off:"off",false:"off",no:"off",0:"off"}[l.toLowerCase()];if(!g){this.c.write("LOG",`parameter "${a}" requires a Boolean value`,{});continue}f[a]=g}else f[a]=a==="datestyle"?"ISO, MDY":l}t&&(this.boot={...f}),this.c.conf=f;let i=this.c.autoFile??{};this.c.auto=Object.fromEntries(Object.entries(i).filter(([a])=>t||G[a][3]!=="postmaster"||this.c.auto[a]!==void 0)),this.c.version++}reload(){this.c.write("LOG","received SIGHUP, reloading configuration files",{});let t={...this.c.conf,...this.c.auto};this.load(!1);let n={...this.c.conf,...this.c.auto};for(let o of new Set([...Object.keys(t),...Object.keys(n)]))String(t[o])!==String(n[o])&&this.c.write("LOG",n[o]===void 0?`parameter "${o}" removed from configuration file, reset to default`:`parameter "${o}" changed to "${n[o]}"`,{});this.note("pg-reload")}service(){let t=this.m.sys;if(!t?.admin)return;let n="postgresql.service",o=this.vfs;o.tryGet("/usr/lib/systemd/system/"+n)||o.put("/usr/lib/systemd/system/"+n,{data:`[Unit]
Description=PostgreSQL RDBMS
After=network.target

[Service]
Type=notify
User=postgres
ExecStart=/usr/lib/postgresql/16/bin/postgres -D /var/lib/postgresql/16/main -c config_file=/etc/postgresql/16/main/postgresql.conf
ExecReload=/bin/kill -HUP $MAINPID
KillMode=mixed
TimeoutSec=infinity

[Install]
WantedBy=multi-user.target
`,mtime:this.m.now()-60*864e5}),o.put("/etc/systemd/system/multi-user.target.wants/"+n,{type:"l",target:"/usr/lib/systemd/system/"+n,mtime:this.m.now()-60*864e5});let r=this;t.meta[n]={...t.meta[n]??{},id:"postgres",name:"postgres",user:"postgres",cmd:"/usr/lib/postgresql/16/bin/postgres -D /var/lib/postgresql/16/main",rss:28600,unit:n,ports:[5432],up:()=>{if(r.re){r.re=!1,r.reload();return}r.halted=null,r.load(!0),r.c.write("LOG",`starting PostgreSQL ${M} on x86_64-pc-linux-gnu, 64-bit`,{}),r.c.write("LOG","database system is ready to accept connections",{})}};let d=this.m.procs.add({pid:1176,user:"postgres",cmd:t.meta[n].cmd+" -c config_file=/etc/postgresql/16/main/postgresql.conf",name:"postgres",stat:"Ss",rss:28600});for(let[i,a]of["checkpointer","background writer","walwriter","autovacuum launcher","logical replication launcher"].entries())this.m.procs.add({pid:1178+i,ppid:1176,user:"postgres",cmd:`postgres: 16/main: ${a} `,name:"postgres",stat:"Ss",rss:7e3});t.unit(n),t.state[n]={active:"active",sub:"running",pid:d?.pid??1176,since:Date.UTC(2026,9,8,3,2,14),n:0},t.net.listen=t.net.listen.filter(i=>i.unit!==n),t.net.listen.push({proto:"tcp",addr:"127.0.0.1",port:5432,name:"postgres",pid:1176,unit:n}),this.unit=n;let f=t.log.bind(t);t.log=(i,a,l)=>(i==="systemd"&&l?.unit===n&&/^Reloaded /.test(a)&&(r.re=!0),i==="systemd"&&l?.unit===n&&/^Stopp(ing|ed) /.test(a)&&r.down(),f(i,a,l))}down(){if(!this.halted){this.halted=!0,this.c.write("LOG","received fast shutdown request",{});for(let t of[...this.c.sessions])t.close("terminating connection due to administrator command");this.c.write("LOG","database system is shut down",{}),this.c.pid++}}get up(){let t=this.m.sys;return!this.unit||t.st(this.unit).active==="active"}pre(t={}){let n=t.t??this.c.now(),o=this.c.setting?.("log_line_prefix")??"%m [%p] %q%u@%d ",r="";for(let d=0;d<o.length;d++){if(o[d]!=="%"){r+=o[d];continue}let f=o[++d];if(f==="q"){if(!t.user)break;continue}r+={m:nt(n),t:nt(n).replace(/\.\d+/,""),p:String(t.pid??1176),u:t.user??"",d:t.db??"",h:t.addr??"[local]",r:t.addr??"[local]",a:t.app??"","%":"%"}[f]??""}return r}raw(t){let n=this.vfs.tryGet(W);!n||this.mute||(n.data=(n.data.length>4e5?n.data.slice(-3e5):n.data)+t+`
`,n.mtime=this.m.now(),this.vfs.changed?.("write",W))}write(t){if(this.mute)return;let n=this.pre(t),o=r=>String(r).replace(/\n/g,`
	`);this.raw(`${n}${t.level}:  ${o(t.msg)}`),t.level==="LOG"&&t.detail&&this.raw(`${n}DETAIL:  ${o(t.detail)}`),["ERROR","FATAL"].includes(t.level)&&(t.detail&&this.raw(`${n}DETAIL:  ${o(t.detail)}`),t.hint&&this.raw(`${n}HINT:  ${o(t.hint)}`),t.stmt&&this.raw(`${n}STATEMENT:  ${o(t.stmt)}`))}ghosts(t){for(let n of t??[])this.quietly(()=>{let o=this.c.nowF,r=this.m.now()*1e3-(n.minutes??10)*6e7,d=0,f=n.since?Date.parse(n.since)*1e3:r;this.c.nowF=()=>f+d++*1e3;let i=this.c.last;this.c.last=0;try{let a=this.c.connect({user:n.user,database:n.db??this.o.db??"harbour",addr:n.addr??null,app:n.app??"psql"});n.port&&(a.port=n.port),n.pid&&(a.pid=n.pid,this.c.pid=Math.max(this.c.pid,n.pid+40)),a.fake=!0;for(let l of[].concat(n.sql??[]))a.run(l)}finally{this.c.nowF=o,this.c.last=i}})}local(t){return!t||t[0]==="/"?null:["localhost","127.0.0.1","::1"].includes(t)?"127.0.0.1":t===this.m.host||t===`${this.m.host}.harbourline.lab`||t===this.net?.ip?this.net?.ip??"10.20.4.30":!1}async open({user:t,database:n,host:o,port:r=5432,osUser:d,ask:f,app:i="psql",password:a}){let l=this.local(o),A=`${o?.[0]==="/"?o:ht}/.s.PGSQL.${r}`,g=l===null?`connection to server on socket "${A}" failed: `:`connection to server at "${o}"${l?` (${l})`:""}, port ${r} failed: `,p=(m,S)=>{let w=new _("08001",m);return w.severity="FATAL",w.full=S,w};if(l===!1)throw p("unknown host",`could not translate host name "${o}" to address: Name or service not known
`);if(!this.up||+r!=+(this.boot?.port??5432))throw p("refused",l===null?`${g}No such file or directory
	Is the server running locally and accepting connections on that socket?
`:`${g}Connection refused
	Is the server running on that host and accepting TCP/IP connections?
`);let b=this.boot?.listen_addresses??"localhost";if(l&&l!=="127.0.0.1"&&!b.split(/\s*,\s*/).some(m=>m==="*"||m==="0.0.0.0"||m===l))throw p("refused",`${g}Connection refused
	Is the server running on that host and accepting TCP/IP connections?
`);let L=m=>{let S=`${g}FATAL:  ${m.message}
`;return m.full=S+(l&&/password authentication|no pg_hba/.test(m.message)?S.replace("SSL encryption","no encryption"):""),m},R=(m,S,w)=>{let u=this.c.nextPid(),N={user:t,database:n,pid:u,addr:l};this.c.setting("log_connections")==="on"&&(this.c.write("LOG",`connection received: host=${l??"[local]"}${l?` port=${4e4+u*7919%2e4}`:""}`,{...N,user:"[unknown]",database:"[unknown]"}),w&&this.c.write("LOG",w,N)),w&&this.c.write("LOG",`provided user name (${t}) and authenticated user name (${d}) do not match`,N),this.c.write("FATAL",m,{...N,detail:S});let D=new _("28000",m);throw D.severity="FATAL",L(D)},U=this.c.roles.get(t)?this.c.rolesOf(t):new Set,s=(m,S,w)=>m.split(",").some(u=>u==="all"?!0:w&&u==="sameuser"?S===t:u[0]==="+"?U.has(u.slice(1)):u.replace(/"/g,"")===S),e=this.hba.find(m=>(l===null?m.type==="local":m.type!=="local"&&m.type!=="hostnossl"&&Et(l,m.addr))&&m.db!=="replication"&&s(m.db,n,!0)&&s(m.user,t));e||R(`no pg_hba.conf entry for host "${l??"[local]"}", user "${t}", database "${n}", ${l===null?"no encryption":"SSL encryption"}`);let $={id:e.method==="peer"?d:t,method:e.method,file:`${C}/pg_hba.conf`,line:e.line,text:`Connection matched file "${C}/pg_hba.conf" line ${e.line}: "${e.raw}"`};e.method==="reject"&&R(`pg_hba.conf rejects connection for host "${l??"[local]"}", user "${t}", database "${n}", ${l===null?"no encryption":"SSL encryption"}`),e.method==="peer"&&d!==t&&R(`Peer authentication failed for user "${t}"`,$.text,`connection authenticated: identity="${d}" method=peer (${$.file}:${e.line})`),(e.method==="ident"||e.method==="cert"||e.method==="gss"||e.method==="ldap")&&R(`${e.method} authentication failed for user "${t}"`);let h,O=["scram-sha-256","md5","password"].includes(e.method);if(O&&(h=a??await f?.(`Password for user ${t}: `),h===void 0||h===""))throw p("no password",`${g}fe_sendauth: no password supplied
`);try{let m=this.c.connect({user:t,database:n,addr:l,app:i,password:h,trust:!O,auth:$});return m.osUser=d,m}catch(m){throw L(m)}}note(t,n=!0){this.st?.set?.(t,n)}event(t,n){t==="result"&&(this.results.push(n),this.results.length>60&&this.results.shift()),t==="meta"&&((this.metas??=[]).push("\\"+n.cmd+(n.args.length?" "+n.args.join(" "):"")),this.metas.length>300&&this.metas.shift()),(t==="result"||t==="done"||t==="error")&&(this.feed.push({k:t,...n}),this.feed.length>400&&this.feed.shift());for(let o of[...this.on])o(t,n);this.st?.poke?.()}peek(t=this.o.db??"harbour"){let n=this.c.dbs.get(t);if(!n)return null;let o=this.eyes??=new Map,r=o.get(t);return(!r||r.db!==n||r.gone)&&(r=this.quietly(()=>{let d=this.c.pid,f=this.c.connect({user:"postgres",database:t,app:""});return this.c.sessions.splice(this.c.sessions.indexOf(f),1),this.c.pid=d,f}),o.set(t,r)),r}look(t,n){return this.quietly(()=>{let o=this.peek(n);if(!o)return null;let r=o.cluster.changed;o.cluster.changed=()=>{};try{let d=o.run(t).at(-1);return{cols:d.cols,rows:o.text(d)}}catch{try{o.tx&&o.run("ROLLBACK")}catch{}return null}finally{o.role=o.user,o.cluster.changed=r}})}seed(t){let n=this.c;this.quietly(()=>{let o=n.connect({user:"postgres",database:"postgres"}),r=this.m.user??"learner",d=t.db??"harbour";for(let i of[].concat(t.roles??[]))o.run(i);!n.roles.has(r)&&t.me!==!1&&o.run(`CREATE ROLE ${y(r)} LOGIN ${t.me??""}`);let f=t.owner??r;if(n.roles.has(f)||o.run(`CREATE ROLE ${y(f)} NOLOGIN`),t.sets||t.run||t.db){o.run(`CREATE DATABASE ${y(d)} OWNER ${y(f)}`);let i=n.connect({user:"postgres",database:d});i.run(`SET ROLE ${y(f)}`);for(let a of t.sets??[])i.run(F[a]());t.sets?.length&&(i.run("RESET ROLE"),i.run("ANALYZE"),i.run(`SET ROLE ${y(f)}`)),t.run&&i.run(t.run),i.run("RESET ROLE"),t.admin&&i.run(t.admin);for(let[a,l]of Object.entries(t.more??{}))o.run(`CREATE DATABASE ${y(a)} OWNER ${y(f)}`),n.connect({user:"postgres",database:a}).run(l)}}),this.quietly(()=>{for(let o of t.dumps??[]){let r=n.connect({user:"postgres",database:o.db??t.db??"harbour"}),d=J(r,{},o.sql),f=Date.parse(o.at),i=et({db:r.db.name,dbowner:r.db.owner,at:f,v:M,L:d});o.cut&&(i=i.slice(0,Math.floor(i.length*o.cut)));let a=o.path.replace(/\/[^/]*$/,"");this.vfs.tryGet(a)||this.vfs.put(a,{type:"d",mode:493}),this.vfs.put(o.path,{data:i,bin:!0,owner:o.owner??"postgres",group:o.group,mode:o.mode?parseInt(o.mode,8):420,mtime:f})}}),n.started=this.m.now()*1e3-41*864e8}};export{J as a,Ot as b,et as c,St as d,Nt as e,Rt as f,x as g,W as h,ot as i};
