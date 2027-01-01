import{m as E}from"/tracks/web/assets/chunk.3CPWNDZ4.f1a6bc.js";var $=300,f=(e,t,n)=>[`${e} ${t} ${n} 7200 900 1209600 300`,3600],v={"harbourline.example":{"@":{SOA:[f("ns1.pierlight.example.","dns.pierlight.example.",2026111204)],NS:[["ns1.pierlight.example.",86400],["ns2.pierlight.example.",86400]],A:["203.0.113.10"],MX:[["10 mx1.mailcove.example.",3600],["20 mx2.mailcove.example.",3600]],CAA:[['0 issue "lighthouse-ca.example"',3600]],TXT:[['"v=spf1 include:_spf.mailcove.example ip4:198.51.100.24 -all"',3600],['"mailcove-verification=7d1f0c52"',3600],['"deskline-domain-verification=hs-4b1e97ac"',3600]]},suppliers:{A:["198.51.100.28"]},fleet:{A:["198.51.100.27"]},www:{CNAME:["harbourline.edge.pierlight.example."]},assets:{CNAME:["harbourline.edge.pierlight.example."]},portal:{A:["198.51.100.25"]},track:{A:["198.51.100.26"]},vpn:{A:["198.51.100.30"]},jobs:{CNAME:["harbourline.berthjobs.example."]},pay:{CNAME:["harbourline.quaymint.example."]},_dmarc:{TXT:[['"v=DMARC1; p=quarantine; rua=mailto:dmarc@harbourline.example"',3600]]},"mc1._domainkey":{TXT:[['"v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDHb0urLine"',3600]]}},"pierlight.example":{"@":{SOA:[f("ns1.pierlight.example.","dns.pierlight.example.",2026103001)],NS:["ns1.pierlight.example.","ns2.pierlight.example."],A:["203.0.113.2"]},ns1:{A:["203.0.113.3"]},ns2:{A:["203.0.113.4"]},"harbourline.edge":{A:["203.0.113.10"]}},"seek.example":{"@":{SOA:[f("ns1.seek.example.","dns.seek.example.",2026110201)],NS:["ns1.seek.example."],A:["192.0.2.23"]},www:{A:["192.0.2.23"]},"crawl-231":{A:["192.0.2.231"]}},"cheap-servers.example":{"@":{SOA:[f("ns1.cheap-servers.example.","dns.cheap-servers.example.",77)],NS:["ns1.cheap-servers.example."]},"vps-146":{A:["203.0.113.146"]},"vps-151":{A:["203.0.113.151"]},"vps-199":{A:["203.0.113.199"]}},"mailcove.example":{"@":{SOA:[f("ns1.mailcove.example.","dns.mailcove.example.",88)],NS:["ns1.mailcove.example."]},mx1:{A:["192.0.2.41"]},mx2:{A:["192.0.2.42"]},_spf:{TXT:['"v=spf1 ip4:192.0.2.32/27 -all"']}},"quaymint.example":{"@":{SOA:[f("ns1.quaymint.example.","dns.quaymint.example.",510)],NS:["ns1.quaymint.example."]},harbourline:{A:["203.0.113.80"]}}},R={"203.0.113.10":"edge-10.pierlight.example.","203.0.113.11":"edge-11.pierlight.example.","198.51.100.24":"web01.harbourline.slipway.example.","198.51.100.25":"web02.harbourline.slipway.example.","198.51.100.26":"web03.harbourline.slipway.example.","198.51.100.30":"gw.harbourline.slipway.example.","192.0.2.41":"mx1.mailcove.example."},d=e=>e.toLowerCase().replace(/\.$/,""),x=e=>Array.isArray(e)?e:[e,$],w=class{constructor(t){this.m=t,this.zones=structuredClone(v),this.ptr={...R},this.log=[]}zoneOf(t){let n=d(t);for(;;){if(Object.hasOwn(this.zones,n))return n;let o=n.indexOf(".");if(o<0)return null;n=n.slice(o+1)}}at(t){t=d(t);let n=this.zoneOf(t);if(!n)return null;let o=t===n?"@":t.slice(0,-n.length-1),i=this.zones[n];return(Object.hasOwn(i,o)?i[o]:null)??(Object.keys(i).some(u=>u.endsWith("."+o))?{}:null)}query(t,n="A"){let o=d(t);this.log.push({t:this.m.now(),name:o,type:n});let i=this.zoneOf(o),u=this.m.web,p=[],r=o,m="NOERROR";if(/\.in-addr\.arpa$/.test(o)){let h=o.replace(/\.in-addr\.arpa$/,"").split(".").reverse().join("."),s=Object.hasOwn(this.ptr,h)?this.ptr[h]:null;return s&&/^(PTR|ANY)$/.test(n)?{rcode:m,an:[[o,$,"PTR",s]]}:{rcode:s?m:"NXDOMAIN",an:p}}for(let h=0;h<8;h++){let s=this.at(r);if(!s){let l=u?.names[r];l&&(n==="A"||n==="ANY")?p.push([r,$,"A",l]):!l&&!p.length&&(m="NXDOMAIN");break}if(s.CNAME&&n!=="CNAME"){let[l,c]=x(s.CNAME[0]);p.push([r,c,"CNAME",l]),r=d(l);continue}let a=n==="ANY"?Object.keys(s):[n];for(let l of a)for(let c of s[l]??[])p.push([r,x(c)[1],l,x(c)[0]]);break}return{rcode:m,an:p,zone:i,soa:i?this.zones[i]["@"].SOA[0]:null}}},O=["A","AAAA","MX","TXT","NS","SOA","CNAME","CAA","PTR","SRV","ANY","AXFR","DS","DNSKEY"],b=e=>e.sh.net.names,S=e=>e.split(".").reverse().join(".")+".in-addr.arpa",A=e=>/^\d{1,3}(\.\d{1,3}){3}$/.test(e),y=([e,t,n,o])=>`${(e+".").padEnd(23)}	${t}	IN	${n}	${o}
`,I=(e,t)=>`;; QUESTION SECTION:
;${(e+".").padEnd(22)}		IN	${t}
`;function k(e){let t=b(e),n={cmd:1,comments:1,question:1,answer:1,authority:1,additional:1,stats:1},o=[],i=null,u="127.0.0.53",p=null,r=[...e.args],m=s=>{i={n:s,t:"A"},o.push(i)};for(;r.length;){let s=r.shift();if(s[0]==="@")p=s.slice(1),u=p;else if(s[0]==="+"){let a=s.startsWith("+no"),l=s.replace(/^\+(no)?/,"").split("=")[0];if(l==="all")for(let c in n)n[c]=!a;else if(l==="short")n.short=!a;else if(l in n)n[l]=!a;else if(/^(trace|tcp|recurse|time|tries|dnssec|multiline|edns|ttlid)$/.test(l)){if(l==="trace"&&!a)return e.err(`;; +trace is not simulated here. Ask for the records one by one.
`),1}else return e.err(`Invalid option: ${s}
Usage:  dig [@global-server] [domain] [q-type] [q-class] {q-opt}
            {global-d-opt} host [@local-server] {local-d-opt}
            [ host [@local-server] {local-d-opt} [...]]

Use "dig -h" (or "dig -h | more") for complete list of options
`),1}else if(s==="-x"){let a=r.shift()??"";m(A(a)?S(a):a),i.t="PTR"}else if(s==="-t"){let a=(r.shift()??"A").toUpperCase();i||m("."),i.t=a,i.tset=1}else{if(s==="-h")return e.out(`Usage:  dig [@global-server] [domain] [q-type] [q-class] {q-opt}
            {global-d-opt} host [@local-server] {local-d-opt}
            [ host [@local-server] {local-d-opt} [...]]
`),0;if(!(s==="-4"||s==="IN")){if(s[0]==="-")return e.err(`Invalid option: ${s}
`),1;if(O.includes(s.toUpperCase())&&!(i===null&&r.length===0)){if(!i){let a=r.findIndex(l=>!/^[@+-]/.test(l));a>=0?m(d(r.splice(a,1)[0])):m(".")}i.t=s.toUpperCase()}else m(d(s))}}}o.length||m("");let h=0;for(let s of o){if(p&&!A(p)&&!t.query(p).an.length)return e.err(`dig: couldn't get address for '${p}': not found
`),9;if(s.t==="AXFR"){t.log.push({t:e.sh.now?.()??t.m.now(),name:s.n,type:"AXFR"}),e.out(`
; <<>> DiG 9.18.28-0ubuntu0.22.04.1-Ubuntu <<>> ${e.args.join(" ")}
;; global options: +cmd
; Transfer failed.
`);continue}let a=t.query(s.n||".",s.t);if(n.short){for(let c of a.an)e.out(c[3]+`
`);continue}n.cmd&&e.out(`
; <<>> DiG 9.18.28-0ubuntu0.22.04.1-Ubuntu <<>> ${e.args.join(" ")}
;; global options: +cmd
`);let l=!a.an.length&&a.soa;n.comments&&e.out(`;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: ${a.rcode}, id: ${1e4+[...s.n+s.t].reduce((c,N)=>(c*31+N.charCodeAt(0))%55e3,7)}
;; flags: qr rd ra; QUERY: 1, ANSWER: ${a.an.length}, AUTHORITY: ${l?1:0}, ADDITIONAL: 1

;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 65494
`),n.question&&e.out(I(s.n,s.t)),n.comments&&e.out(`
`),a.an.length&&n.answer&&e.out((n.comments?`;; ANSWER SECTION:
`:"")+a.an.map(y).join("")+(n.comments?`
`:"")),l&&n.authority&&e.out((n.comments?`;; AUTHORITY SECTION:
`:"")+y([a.zone,300,"SOA",a.soa[0]])+(n.comments?`
`:"")),n.stats&&e.out(`;; Query time: 23 msec
;; SERVER: ${u}#53(${u}) (UDP)
;; WHEN: ${new Date(t.m.now()).toUTCString().replace(/^(\w+), (\d+) (\w+) (\d+) (\S+) GMT$/,"$1 $3 $2 $5 UTC $4")}
;; MSG SIZE  rcvd: ${46+a.an.reduce((c,N)=>c+14+N[3].length,0)}

`)}return h}var C={A:"has address",AAAA:"has IPv6 address",MX:"mail is handled by",CNAME:"is an alias for",NS:"name server",TXT:"descriptive text",SOA:"has SOA record",PTR:"domain name pointer",CAA:"has CAA record"};function U(e){let t=b(e),n=null,o=[],i=[...e.args];for(;i.length;){let s=i.shift();if(s==="-t")n=(i.shift()??"A").toUpperCase();else if(s==="-a")n="ANY";else if(s==="-l")n="AXFR";else if(s[0]==="-"){if(!/^-[46rTUvsdC]+$/.test(s))throw new E(`host: illegal option -- ${s.slice(1)}
Usage: host [-aCdilrTvVw] [-c class] [-N ndots] [-t type] [-W time]
            [-R number] [-m flag] [-p port] hostname [server]`,1)}else o.push(s)}if(!o[0])throw new E(`Usage: host [-aCdilrTvVw] [-c class] [-N ndots] [-t type] [-W time]
            [-R number] [-m flag] [-p port] hostname [server]`,1);let u=A(o[0])?S(o[0]):d(o[0]);if(n==="AXFR")return e.out(`Host ${u} not found: 5(REFUSED)
; Transfer failed.
`),1;let p=n?[n]:A(o[0])?["PTR"]:["A","MX"],r="",m=!1,h=new Set;for(let s of p){let a=t.query(u,s);if(a.rcode==="NXDOMAIN"){m=!0;break}for(let l of a.an){let c=`${l[0]} ${C[l[2]]??"has "+l[2]+" record"} ${l[3]}
`;h.has(c)||(h.add(c),r+=c)}n&&!a.an.length&&(r+=`${u} has no ${n} record
`)}return m?(e.out(`Host ${u} not found: 3(NXDOMAIN)
`),1):(e.out(r),0)}function G(e){let t=b(e),n="A",o=[];for(let r of e.args){let m=/^-(?:type|query|q|ty)=(\w+)$/i.exec(r);m?n=m[1].toUpperCase():r[0]!=="-"&&o.push(r)}if(!o[0])return e.err(`nslookup without a name is a small shell of its own. It is not simulated here: nslookup NAME
`),1;let i=A(o[0]),u=i?S(o[0]):d(o[0]),p=t.query(u,i?"PTR":n);if(e.out(`Server:		127.0.0.53
Address:	127.0.0.53#53

`),p.rcode==="NXDOMAIN")return e.out(`** server can't find ${u}: NXDOMAIN

`),1;i||e.out(`Non-authoritative answer:
`),p.an.length||e.out(`*** Can't find ${u}: No answer
`);for(let[r,,m,h]of p.an)e.out({A:`Name:	${r}
Address: ${h}
`,CNAME:`${r}	canonical name = ${h}
`,MX:`${r}	mail exchanger = ${h}
`,NS:`${r}	nameserver = ${h}
`,TXT:`${r}	text = ${h}
`,PTR:`${r}	name = ${h}
`}[m]??`${r}	${m.toLowerCase()} = ${h}
`);return e.out(`
`),0}var M=(e,t)=>`   Domain Name: ${e.toUpperCase()}
   Registry Domain ID: D${[...e].reduce((n,o)=>(n*33+o.charCodeAt(0))%99999999,5)}-EXAMPLE
   Registrar: ${t.by}
   Registrar Abuse Contact Email: abuse@${t.byd}
   Updated Date: ${t.up}T08:11:42Z
   Creation Date: ${t.on}T10:02:17Z
   Registry Expiry Date: ${t.to}T10:02:17Z
   Domain Status: clientTransferProhibited
   Registrant Organization: ${t.org}
   Registrant Country: ${t.c??"GB"}
   Registrant Email: REDACTED FOR PRIVACY
   Name Server: ${t.ns.join(`
   Name Server: `)}
   DNSSEC: unsigned
>>> Last update of whois database: 2026-11-18T09:00:03Z <<<
`,T={"harbourline.example":{by:"Anchor Names Ltd",byd:"anchornames.example",on:"2009-03-17",up:"2026-05-18",to:"2027-03-17",org:"Harbourline Shipping Ltd",ns:["NS1.PIERLIGHT.EXAMPLE","NS2.PIERLIGHT.EXAMPLE"]},"pierlight.example":{by:"Anchor Names Ltd",byd:"anchornames.example",on:"2014-06-02",up:"2026-01-09",to:"2028-06-02",org:"Pierlight Delivery Network",ns:["NS1.PIERLIGHT.EXAMPLE","NS2.PIERLIGHT.EXAMPLE"]},"mailcove.example":{by:"Anchor Names Ltd",byd:"anchornames.example",on:"2011-02-11",up:"2025-12-01",to:"2027-02-11",org:"Mailcove, mail for companies",ns:["NS1.MAILCOVE.EXAMPLE"]},"quaymint.example":{by:"Anchor Names Ltd",byd:"anchornames.example",on:"2017-06-02",up:"2026-04-30",to:"2027-06-02",org:"Quaymint Payments",ns:["NS1.QUAYMINT.EXAMPLE"]},"lantern-security.example":{by:"Anchor Names Ltd",byd:"anchornames.example",on:"2018-09-20",up:"2026-08-21",to:"2027-09-20",org:"Lantern Security",ns:["NS1.PIERLIGHT.EXAMPLE"]}},D=[["203.0.113.0","203.0.113.63","PIERLIGHT-EDGE","Pierlight Delivery Network, edge servers","abuse@pierlight.example"],["203.0.113.64","203.0.113.95","QUAYMINT-PAY","Quaymint Payments","security@quaymint.example"],["198.51.100.0","198.51.100.63","SLIPWAY-HOSTING","Slipway Hosting, rented servers in Hull","abuse@slipway.example"],["192.0.2.32","192.0.2.63","MAILCOVE","Mailcove, mail for companies","abuse@mailcove.example"],["192.0.2.0","192.0.2.31","LIGHTHOUSE","Lighthouse, public services","abuse@lighthouse.example"]],g=e=>e.split(".").reduce((t,n)=>t*256+ +n,0),P=e=>A(e)?D.find(([t,n])=>g(e)>=g(t)&&g(e)<=g(n)):null;function L(e){if(A(e)){let n=P(e);return/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(e)?[`NetRange:       private addresses, RFC 1918
NetName:        PRIVATE-ADDRESS-RFC1918-RESERVED
Organization:   Internet Assigned Numbers Authority (IANA)
Comment:        Everybody uses these addresses inside a network. whois cannot say who.
`,0]:n?[`% Information related to '${n[0]} - ${n[1]}'

% Abuse contact for '${n[0]} - ${n[1]}' is '${n[4]}'

inetnum:        ${n[0]} - ${n[1]}
netname:        ${n[2]}
descr:          ${n[3]}
country:        GB
status:         ASSIGNED PA
mnt-by:         ${n[2]}-MNT
source:         LAB-REGISTRY
`,0]:[`%ERROR:101: no entries found
%
% No entries found in source LAB-REGISTRY.
`,1]}if(T[e])return[M(e,T[e]),0];let t=Object.keys(T).find(n=>e.endsWith("."+n));return[`No match for domain "${e.toUpperCase()}".
${t?`% whois knows registered domains only. Try: whois ${t}
`:""}>>> Last update of whois database: 2026-11-18T09:00:03Z <<<
`,1]}function Y(e){let t=d(e.args.filter((u,p)=>u[0]!=="-"&&e.args[p-1]!=="-h")[0]??"");if(!t)return e.err(`Usage: whois [OPTION]... OBJECT...
`),1;let n=e.sh.net.names;n?.log.push({t:n.m.now(),name:t,type:"whois"});let[o,i]=L(t);return e.out(o),i}var q=String.raw`
#Network
dig|ask the DNS for the records of a name|dig [@server] name [type] [+option]...|+short~print only the values;+noall +answer~print only the answer lines;-x ADDRESS~which name belongs to this address (PTR);-t TYPE~A, AAAA, MX, TXT, NS, CNAME, SOA, CAA or ANY|dig +short www.harbourline.example~The address, nothing else;dig harbourline.example TXT~The text records: mail rules and proofs for other services;dig -x 203.0.113.10~The name of an address
host|short answers from the DNS|host [-t TYPE] name|-t TYPE~the kind of record;-a~everything|host -t mx harbourline.example~Who takes the mail?
nslookup|ask the DNS, on every system|nslookup [-type=TYPE] name||nslookup -type=ns harbourline.example~The name servers
whois|who has registered a domain or an address|whois domain or address||whois harbourline.example~Owner, dates and name servers of a domain;whois 203.0.113.10~The company that this address belongs to
`;export{v as a,w as b,k as c,U as d,G as e,L as f,Y as g,q as h};
