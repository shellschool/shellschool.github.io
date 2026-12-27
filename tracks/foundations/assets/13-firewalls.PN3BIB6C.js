import"./chunk.JYSITELL.js";var o={id:"13-firewalls",number:13,title:"Firewalls, VPNs and proxies",tagline:"Who may pass, who may not, and how you find out.",skills:["Network devices","Zones and rules","iptables","nftables","ufw and firewalld","Windows Firewall","Connection tracking","NAT","Next-generation firewalls","WireGuard","IPsec","Proxies","Load balancers","IDS and IPS"],summary:"Between a company and the rest of the world stand a few devices that decide about every packet. You build their rules, read their logs, connect a depot through a tunnel, watch the web through a proxy, and write an alarm for an attack. At the end, one careless change has opened the whole company, and you find it.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-devices",title:"The devices of a network",summary:"Ten boxes have arrived for the new harbour office, and only the power is connected. Cable them, find out what each one does, and what it sees of the traffic. In the end, a stranger knocks, and you decide which box can stop him.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["modem","router","switch","access point","firewall","proxy","load balancer","ids","mirror port"],objectives:["Name the devices of a company network and their jobs","Cable a small office","Say on which layer each device works","Place an intrusion detection system","Choose the right device for a task"],standards:{nist:["SP 800-41","SP 800-94"],cis:["Control 12","Control 13"],mitre_attack:["M1030","M1031","M1037","T1190"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["netlab","terminal","fw1","sw1","sw2","proxy01","ids01","out1","guide"],open:["netlab"],term:"terminal",banner:!1,notify:{title:"Ten boxes",body:"Paige: the new office at the east pier has internet since this morning. The line ends at the modem. Everything else is on the table, and the plan is in ~/plan.txt.",icon:"netlab"},files:[{path:"/home/learner/plan.txt",content:`The office at the east pier
===========================
internet --- modem1 --- fw1 (eth1)
                        fw1 (eth0) --- sw1 --- pc1, pc2, ap1 (Wi-Fi: nb1)
                        fw1 (eth2) --- sw2 --- app1, app2, lb01, proxy01, ids01

office    10.20.4.0/24       fw1 is .1, pc1 .21, pc2 .22
servers   203.0.113.16/28    fw1 is .17, lb01 .20, app1 .21, app2 .22, proxy01 .24
outside   203.0.113.2        address of fw1

The addresses are already set. Only the cables are missing.
`}],ids:{talk:[{from:"bad1",url:"http://203.0.113.20/view?file=../../../etc/hostname",every:14,start:4,host:"www.harbourline.example"}]},net:{me:"pc1",title:"The office at the east pier",about:"Use Connections to connect two devices. If a device has several free cards, you choose one.",lock:"devices",ports:!0,protocols:!0,notes:[{at:[20,20],w:230,h:300,text:"office",tone:0},{at:[20,340],w:560,h:140,text:"servers",tone:2}],devices:{pc1:{type:"pc",at:[70,70],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{proxy01:"203.0.113.24","www.example":"198.51.100.10"},services:{ssh:!0}},pc2:{type:"pc",at:[70,160],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige"},ap1:{type:"ap",at:[150,270],info:"The access point for the Wi-Fi",ssids:[{ssid:"East-Pier",sec:"wpa2",pass:"seven-green-lamps",chan:6}]},nb1:{type:"laptop",at:[60,280],ip:"10.20.4.31/24",gw:"10.20.4.1",wifi:{ssid:"East-Pier",pass:"seven-green-lamps"},info:"A laptop, already connected with the Wi-Fi of ap1"},sw1:{type:"switch",at:[210,110],info:"The switch for the office"},fw1:{type:"firewall",at:[350,190],info:"Router and firewall in one box",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",nat:"eth1",natfor:["10.20.4.0/24"],rules:[{name:"office-out",from:"10.20.4.0/24",action:"allow"},{name:"proxy-out",from:"203.0.113.24",action:"allow"},{name:"customers-in",to:"203.0.113.20",proto:"tcp",port:80,action:"allow"}]},sw2:{type:"switch",at:[330,330],info:"The switch for the servers"},app1:{type:"server",at:[70,430],ip:"203.0.113.21/28",gw:"203.0.113.17",info:"The customer portal",services:{"8000":{run:"moorapp"}}},app2:{type:"server",at:[170,430],ip:"203.0.113.22/28",gw:"203.0.113.17",info:"The customer portal","a second time":null,services:{"8000":{run:"moorapp"}}},lb01:{type:"server",at:[280,430],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The load balancer",run:{haproxy:{}},linux:{files:[{path:"/etc/haproxy/haproxy.cfg",owner:"root",content:`defaults
    mode http
    timeout connect 3s
    timeout client 30s
    timeout server 30s

frontend web
    bind :80
    default_backend app

backend app
    balance roundrobin
    server app1 203.0.113.21:8000
    server app2 203.0.113.22:8000
`}]}},proxy01:{type:"server",at:[400,430],ip:"203.0.113.24/28",gw:"203.0.113.17",info:"The web proxy",hosts:{"www.example":"198.51.100.10"},run:{squid:{}},linux:{files:[{path:"/etc/squid/squid.conf",owner:"root",content:`acl office src 10.20.4.0/24
acl SSL_ports port 443
http_access deny CONNECT !SSL_ports
http_access allow office
http_access deny all
http_port 3128
visible_hostname proxy01
`}]}},ids01:{type:"server",at:[520,430],ip:"203.0.113.26/28",gw:"203.0.113.17",info:"Listens, and compares the traffic with a list of attacks",ids:{ifs:["eth0"],home:"[10.20.0.0/16,203.0.113.16/28]",rules:`alert http any any -> $HOME_NET any (msg:"LAB WEB path traversal in the URL"; flow:to_server; http.uri.raw; content:"../"; classtype:web-application-attack; sid:9000021; rev:3;)
`},linux:{world:{admin:!0},stopped:["harbour-sync","nginx"]}},modem1:{type:"hub",ports:2,at:[470,120],label:"modem",info:"The modem. It translates between the line of the provider and a network cable"},isp:{type:"internet",at:[590,120],label:"internet",locked:!0,ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"},eth2:{ip:"203.0.113.133/30"}},routes:["203.0.113.16/28 via 203.0.113.2"],hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the web
`,paths:{"/":`Hello from the web
`,"/anchors":`Anchors, new and used
`}},https:{body:`Hello from the web
`}}}}},out1:{type:"laptop",at:[700,60],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"A customer"},bad1:{type:"laptop",at:[700,190],ip:"203.0.113.134/30",gw:"203.0.113.133",info:"A stranger"}},cables:[["isp:eth0","modem1",{cat:"fibre",len:900}],"isp:eth1 out1","isp:eth2 bad1"]}},checks:[{id:"line",title:"The internet comes out of the **modem**. Connect `modem1` with the card `eth1` of `fw1`",type:"simulated_state",condition:"reach(fw1, 203.0.113.1)",see:{t:"From the wall to the desk",id:"s-from-the-wall-to-the-desk"},near:[{k:"if",cond:"cable(modem1, fw1) && noreach(fw1, 203.0.113.1)",html:"They are connected, but at the wrong card. Remove the cable and choose <code>eth1</code>."}],hints:["In the Network Lab, choose <code>Connections</code>. Then click <code>modem1</code>, and after it <code>fw1</code>.","<code>fw1</code> has several cards, so a menu asks which one. Take <code>eth1</code>.","A wrong cable? Click it, and press <code>Delete</code>"],learnHtml:"The cable from the street ends at the modem. The next box is <code>fw1</code>: router and firewall in one. It has three cards, and <code>eth1</code> is the one for the outside.",answer:{steps:["A wrong cable?","Click it, and press <code>Delete</code>"]},titleHtml:"The internet comes out of the <strong>modem</strong>. Connect <code>modem1</code> with the card <code>eth1</code> of <code>fw1</code>"},{id:"modem",title:"Click `modem1` in the Network Lab. A modem only translates signals. How many **IP addresses** does it have?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero","no"],see:{t:"From the wall to the desk",id:"s-from-the-wall-to-the-desk"},near:[{k:"ans",v:"1",html:"Look at the panel of <code>modem1</code> again. Is there really an address?"},{k:"ans",v:"2",html:"It has two sockets, but the question is about IP addresses."}],hints:["Click <code>modem1</code>, and look at the panel. Compare it with <code>fw1</code>.","There is no field for an address at all.","It has <strong>0</strong>. It does not even know that there are packets"],learnHtml:"A device that works with addresses needs one itself. Does this one?",answer:{v:"0"},titleHtml:"Click <code>modem1</code> in the Network Lab. A modem only translates signals. How many <strong>IP addresses</strong> does it have?"},{id:"office",title:"Connect the office: the **switch** `sw1` with `eth0` of `fw1`, and `pc1` and `pc2` with the switch",type:"simulated_state",condition:"reach(pc1, 198.51.100.10, 80) && reach(pc2, 198.51.100.10, 80) && reach(pc1, pc2)",see:{t:"From the wall to the desk",id:"s-from-the-wall-to-the-desk"},near:[{k:"if",cond:"reach(pc1, pc2) && noreach(pc1, 198.51.100.10, 80)",html:"The two computers can talk, but nobody gets out. Is <code>sw1</code> connected with <code>eth0</code> of <code>fw1</code>?"},{k:"if",cond:"reach(pc1, 198.51.100.10, 80) && noreach(pc2, 198.51.100.10, 80)",html:"<code>pc1</code> works. <code>pc2</code> still needs its cable."}],hints:["Three cables: <code>fw1</code> with <code>sw1</code>, <code>pc1</code> with <code>sw1</code>, <code>pc2</code> with <code>sw1</code>.","On <code>fw1</code>, choose the card <code>eth0</code>. It has the address of the office network.","Test it on <code>pc1</code>: <code>curl http://www.example/</code>"],learnHtml:"One card of the firewall for a whole room full of people: that is what the switch is for.",answer:{steps:["Test it on <code>pc1</code>: <code>curl http://www.example/</code>"]},titleHtml:"Connect the office: the <strong>switch</strong> <code>sw1</code> with <code>eth0</code> of <code>fw1</code>, and <code>pc1</code> and <code>pc2</code> with the switch"},{id:"table",title:"Open the window `sw1`: `enable`, then `show mac address-table`. By which kind of **address** does a switch decide?",type:"answer_submitted",prompt:"Kind of address",accept:["mac","mac address","mac addresses","hardware address"],see:{t:"From the wall to the desk",id:"s-from-the-wall-to-the-desk"},near:[{k:"ans",v:"ip",html:"IP addresses are for routers. What stands in the table of the switch?"},{k:"ans",v:"port",html:"That is what it looks up. By what?"}],hints:["In the window <code>sw1</code>, type <code>enable</code> and then <code>show mac address-table</code>.","The column <code>Mac Address</code> has numbers such as <code>5254.0012.3456</code>, and next to them the port.","By the <strong>MAC</strong> address"],learnHtml:"The switch has listened for some seconds, and it has already learned something.",answer:{v:"mac"},titleHtml:"Open the window <code>sw1</code>: <code>enable</code>, then <code>show mac address-table</code>. By which kind of <strong>address</strong> does a switch decide?"},{id:"wifi",title:"Now the **access point**: connect `ap1` with `sw1`. The laptop `nb1` then gets out, without any cable of its own",type:"simulated_state",condition:"reach(nb1, 198.51.100.10, 80) && reach(nb1, pc1)",see:{t:"From the wall to the desk",id:"s-from-the-wall-to-the-desk"},near:[{k:"if",cond:"cable(ap1, sw1) && noreach(nb1, pc1)",html:"The cable is there. Give the laptop some seconds."}],hints:["One cable is missing: <code>ap1</code> with <code>sw1</code>.","<code>Connections</code>, <code>ap1</code>, <code>sw1</code>. The rest goes through the air."],learnHtml:"The laptop is connected with the access point, but the access point is connected with nothing.",answer:{steps:["<code>Connections</code>, <code>ap1</code>, <code>sw1</code>.","The rest goes through the air."]},titleHtml:"Now the <strong>access point</strong>: connect <code>ap1</code> with <code>sw1</code>. The laptop <code>nb1</code> then gets out, without any cable of its own"},{id:"hop",title:"Between two networks stands a **router**. `traceroute -n 198.51.100.10` on `pc1` shows all of them. Which address has the first one, your `fw1`?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.1"],see:{t:"From the wall to the desk",id:"s-from-the-wall-to-the-desk"},near:[{k:"ans",v:"203.0.113.1",html:"This is the second one, at the provider."},{k:"ans",v:"198.51.100.10",html:"This is the destination, the last line."}],hints:["<code>traceroute -n 198.51.100.10</code> in the terminal. Each line is one router.","The first line is the nearest one, the gateway of <code>pc1</code>.","It is <strong>10.20.4.1</strong>"],learnHtml:"The switch does not appear in this list, and the modem does not either. Only those who look at IP addresses count.",answer:{v:"10.20.4.1"},titleHtml:"Between two networks stands a <strong>router</strong>. <code>traceroute -n 198.51.100.10</code> on <code>pc1</code> shows all of them. Which address has the first one, your <code>fw1</code>?"},{id:"servers",title:"Connect the servers: `sw2` with `eth2` of `fw1`, then `app1`, `app2`, `lb01` and `proxy01` with `sw2`. Customers see the portal at `http://203.0.113.20/`",type:"simulated_state",condition:"web(out1, http://203.0.113.20/, /app\\d: Moorings/) && reach(pc1, proxy01, 3128) && reach(lb01, app1, 8000) && reach(lb01, app2, 8000)",see:{t:"Where to put them",id:"s-where-to-put-them"},near:[{k:"if",cond:"reach(pc1, proxy01, 3128) && noreach(lb01, app2, 8000)",html:"Something is missing at <code>sw2</code>. Are <code>lb01</code>, <code>app1</code> and <code>app2</code> all connected?"},{k:"if",cond:"cable(fw1, sw2) && noreach(pc1, proxy01, 3128)",html:"Does the cable from <code>fw1</code> begin at <code>eth2</code>? And is <code>proxy01</code> connected?"}],hints:["Five cables, all to <code>sw2</code>. On <code>fw1</code>, choose <code>eth2</code>.","<code>fw1</code> (<code>eth2</code>), <code>app1</code>, <code>app2</code>, <code>lb01</code> and <code>proxy01</code>, each with <code>sw2</code>.","Test it on <code>out1</code>: <code>curl http://203.0.113.20/</code>"],learnHtml:"The servers get a switch and a network of their own. Customers will only ever talk to <code>lb01</code>.",answer:{steps:["Test it on <code>out1</code>: <code>curl http://203.0.113.20/</code>"]},titleHtml:"Connect the servers: <code>sw2</code> with <code>eth2</code> of <code>fw1</code>, then <code>app1</code>, <code>app2</code>, <code>lb01</code> and <code>proxy01</code> with <code>sw2</code>. Customers see the portal at <code>http://203.0.113.20/</code>"},{id:"balance",title:"On `out1`, fetch `http://203.0.113.20/` several times with curl. One address, but how many **different servers** answer? That is the work of the **load balancer** `lb01`",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Guards and helpers",id:"s-guards-and-helpers"},near:[{k:"ans",v:"1",html:"Fetch the page again, and compare the first word."},{k:"ans",v:"3",html:"Look at the names again. <code>lb01</code> does not answer itself."}],hints:["In the window <code>out1</code>: <code>curl http://203.0.113.20/</code>, four times. The arrow key up brings the command back.","The first word of the answer is the name of the server.","There are <strong>2</strong>: <code>app1</code> and <code>app2</code> take turns"],learnHtml:"For the customer, there is one address. Behind it, somebody shares the work.",answer:{v:"2"},titleHtml:"On <code>out1</code>, fetch <code>http://203.0.113.20/</code> several times with curl. One address, but how many <strong>different servers</strong> answer? That is the work of the <strong>load balancer</strong> <code>lb01</code>"},{id:"rule",title:"From `out1`, port 80 is open, but `nc -zv -w 3 203.0.113.20 22` gets no answer. The **firewall** decides. `show rules` in the window `fw1`: which rule lets the customers in?",type:"answer_submitted",prompt:"Name of the rule",accept:["customers-in"],see:{t:"Guards and helpers",id:"s-guards-and-helpers"},near:[{k:"ans",v:"office-out",html:"This one is for the office. Which one has port 80?"},{k:"ans",v:"proxy-out",html:"This one is for the proxy. Which one has port 80?"}],hints:["In the window <code>fw1</code>, type <code>show rules</code>.","Look for the rule with port 80.","It is <strong>customers-in</strong>"],learnHtml:"The same address, two ports, two results. That is not an accident, it is a rule.",answer:{v:"customers-in"},titleHtml:"From <code>out1</code>, port 80 is open, but <code>nc -zv -w 3 203.0.113.20 22</code> gets no answer. The <strong>firewall</strong> decides. <code>show rules</code> in the window <code>fw1</code>: which rule lets the customers in?"},{id:"proxy",title:"Fetch a page through the **proxy**: `curl -x http://proxy01:3128 http://www.example/anchors`. The firewall sees addresses and ports. What does the proxy write as the **address of the page** into `/var/log/squid/access.log`?",type:"answer_submitted",prompt:"The whole address",accept:["http://www.example/anchors","www.example/anchors"],see:{t:"Guards and helpers",id:"s-guards-and-helpers"},near:[{k:"ans",v:"198.51.100.10",html:"This is what the firewall sees as well. What stands behind <code>GET</code>?"},{k:"ans",v:"www.example",html:"The proxy knows more than the name. Take everything behind <code>GET</code>."}],hints:["First on <code>pc1</code>: <code>curl -x http://proxy01:3128 http://www.example/anchors</code>.","Then in the window <code>proxy01</code>: <code>sudo tail -n 1 /var/log/squid/access.log</code>. Behind <code>GET</code> stands the address.",'It is <strong><a href="http://www.example/anchors" target="_blank" rel="noopener noreferrer">http://www.example/anchors</a></strong>'],learnHtml:"A proxy is asked for a page, so it knows which one. Fetch it, and then look over its shoulder.",answer:{v:"http://www.example/anchors"},titleHtml:"Fetch a page through the <strong>proxy</strong>: <code>curl -x http://proxy01:3128 http://www.example/anchors</code>. The firewall sees addresses and ports. What does the proxy write as the <strong>address of the page</strong> into <code>/var/log/squid/access.log</code>?"},{id:"mirror",title:"`ids01` is an **intrusion detection system**. Connect it with `sw2`. A switch sends it nothing, so let `sw2` copy everything from the port of `fw1` to the port of `ids01`, until there is an alarm in `/var/log/suricata/fast.log`",type:"simulated_state",condition:"cable(ids01, sw2) && idslogLike(ids01, /path traversal/)",see:{t:"Listening without being heard",id:"s-listening-without-being-heard"},near:[{k:"if",cond:"cable(ids01, sw2) && !idslogLike(ids01, /path traversal/)",html:"<code>ids01</code> has its cable, and still no alarm. Is the source the port of <code>fw1</code>, and the destination the port of <code>ids01</code>? Give it some seconds."}],hints:["Connect <code>ids01</code> with <code>sw2</code>. Click a cable to see its port numbers: you need the port of <code>fw1</code> and the port of <code>ids01</code>.","On <code>sw2</code>: <code>enable</code>, <code>configure terminal</code>, then <code>monitor session 1 source interface gi0/X</code> with the port of <code>fw1</code>.","<code>monitor session 1 destination interface gi0/Y</code> with the port of <code>ids01</code>. Then wait up to 20 seconds"],learnHtml:"Somebody attacks the portal at this moment, every few seconds. <code>ids01</code> could tell you. But first it must be able to hear.",answer:{cmds:["[sw2] enable","[sw2] show interfaces status","[sw2] configure terminal","[sw2] monitor session 1 source interface gi0/1","[sw2] monitor session 1 destination interface gi0/6","[sw2] end"]},titleHtml:"<code>ids01</code> is an <strong>intrusion detection system</strong>. Connect it with <code>sw2</code>. A switch sends it nothing, so let <code>sw2</code> copy everything from the port of <code>fw1</code> to the port of <code>ids01</code>, until there is an alarm in <code>/var/log/suricata/fast.log</code>"},{id:"who",title:"Read the alarm on `ids01`. From which **address** does the attack come?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.134"],see:{t:"Listening without being heard",id:"s-listening-without-being-heard"},near:[{k:"ans",v:"203.0.113.20",html:"This is <code>lb01</code>, the destination."},{k:"ans",v:"203.0.113.130",html:"This is <code>out1</code>, a customer. Look at the source in the alarm."}],hints:["In the window <code>ids01</code>: <code>sudo tail -n 1 /var/log/suricata/fast.log</code>.","The address in front of the arrow is the source.","It is <strong>203.0.113.134</strong>"],learnHtml:"The first alarm of your life. It has a time, a rule, a priority, and two addresses.",answer:{v:"203.0.113.134"},titleHtml:"Read the alarm on <code>ids01</code>. From which <strong>address</strong> does the attack come?"},{id:"stop",title:"The IDS has seen him, but it stands beside the road and cannot stop anybody. Choose the device that can, and lock out this address. Other customers must still get in",type:"simulated_state",condition:"noreach(bad1, 203.0.113.20, 80) && reach(out1, 203.0.113.20, 80) && web(out1, http://203.0.113.20/, /Moorings/) && reach(pc1, 198.51.100.10, 80)",see:{t:"Listening without being heard",id:"s-listening-without-being-heard"},near:[{k:"if",cond:"reach(bad1, 203.0.113.20, 80) && typed(/rule add deny/)",html:"The rule stands at the end, and <code>customers-in</code> has already let him in. Remove it with <code>rule delete 4</code>, and use <code>rule insert 1</code>."},{k:"if",cond:"noreach(out1, 203.0.113.20, 80)",html:"Now all customers are locked out. The rule should name only <code>203.0.113.134</code>."}],hints:["The firewall. Its rules are read from top to bottom, so the new one must stand above <code>customers-in</code>.","<code>rule insert 1 ...</code> writes a rule at the first place. <code>rule add</code> would put it at the end.","<code>rule insert 1 deny any from 203.0.113.134 to any</code>"],learnHtml:"The IDS sees a copy. When it cries, the packet is already there. All packets from outside pass exactly one box.",answer:{cmds:["[fw1] show rules","[fw1] rule insert 1 deny any from 203.0.113.134 to any"]},titleHtml:"The IDS has seen him, but it stands beside the road and cannot stop anybody. Choose the device that can, and lock out this address. Other customers must still get in"}],flags:[],quiz:[{id:"q1",prompt:"Which device connects computers of **one** network and looks only at MAC addresses?",options:["The switch","The modem","The proxy","The router, between two networks"],correct:0,explanation:"A switch passes frames on inside one network. For another network, you need a router, which looks at IP addresses.",promptHtml:"Which device connects computers of <strong>one</strong> network and looks only at MAC addresses?",optionsHtml:["The switch","The modem","The proxy","The router, between two networks"],explHtml:"A switch passes frames on inside one network. For another network, you need a router, which looks at IP addresses."},{id:"q2",prompt:"What is the main difference between a firewall and a proxy?",options:["The firewall checks passing packets, the proxy asks in your place","The proxy works only in the office","The firewall is always slower","The firewall is always a program, the proxy is always a box in the rack"],correct:0,explanation:"With a proxy, there are two connections: from you to it, and from it to the server. So it understands the request as a whole.",promptHtml:"What is the main difference between a firewall and a proxy?",optionsHtml:["The firewall checks passing packets, the proxy asks in your place","The proxy works only in the office","The firewall is always slower","The firewall is always a program, the proxy is always a box in the rack"],explHtml:"With a proxy, there are two connections: from you to it, and from it to the server. So it understands the request as a whole."},{id:"q3",prompt:"An IDS is connected to a normal port of a switch, but sees almost nothing. Why?",options:["The switch sends frames only where they belong","The IDS must first be given the IP address of the router","The switch encrypts the frames","An IDS needs Wi-Fi"],correct:0,explanation:"This is what switches are good at. For a sensor, you need a mirror port, or a special box in the cable, called a tap.",promptHtml:"An IDS is connected to a normal port of a switch, but sees almost nothing. Why?",optionsHtml:["The switch sends frames only where they belong","The IDS must first be given the IP address of the router","The switch encrypts the frames","An IDS needs Wi-Fi"],explHtml:"This is what switches are good at. For a sensor, you need a mirror port, or a special box in the cable, called a tap."},{id:"q4",prompt:"Your web page is too slow for all the visitors. Which device helps?",options:["A second modem","A larger switch in front of the same server","A load balancer and more servers","An IDS"],correct:2,explanation:"It shares the visitors among the servers, and leaves out one that is broken.",promptHtml:"Your web page is too slow for all the visitors. Which device helps?",optionsHtml:["A second modem","A larger switch in front of the same server","A load balancer and more servers","An IDS"],explHtml:"It shares the visitors among the servers, and leaves out one that is broken."},{id:"q5",prompt:"What does a small box from the provider at home usually contain?",options:["Only a modem","A proxy and an IDS","Modem, router, switch, access point and a simple firewall together","Only an access point"],correct:2,explanation:"In a company, these are separate devices, so that each can be larger, stand in the best place, and be replaced alone.",promptHtml:"What does a small box from the provider at home usually contain?",optionsHtml:["Only a modem","A proxy and an IDS","Modem, router, switch, access point and a simple firewall together","Only an access point"],explHtml:"In a company, these are separate devices, so that each can be larger, stand in the best place, and be replaced alone."}],groups:[{title:"The way out",checks:["line","modem","office","table","wifi","hop"]},{title:"The servers",checks:["servers","balance","rule","proxy"]},{title:"The listener",checks:["mirror","who","stop"]}],walk:`<ol>
<li>Network Lab, <code>Connections</code>, click <code>modem1</code>, then <code>fw1</code>, and choose <code>eth1</code>.</li>
<li>A modem has no IP address: 0.</li>
<li><code>fw1</code> (<code>eth0</code>) with <code>sw1</code>, <code>pc1</code> with <code>sw1</code>, <code>pc2</code> with <code>sw1</code>.</li>
<li><code>show mac address-table</code>: MAC addresses.</li>
<li><code>ap1</code> with <code>sw1</code>.</li>
<li><code>traceroute -n 198.51.100.10</code>: <code>10.20.4.1</code>.</li>
<li><code>fw1</code> (<code>eth2</code>) with <code>sw2</code>, then <code>app1</code>, <code>app2</code>, <code>lb01</code>, <code>proxy01</code> with <code>sw2</code>.</li>
<li><code>curl http://203.0.113.20/</code>: <code>app1</code> and <code>app2</code> take turns.</li>
<li><code>show rules</code> on <code>fw1</code>: <code>customers-in</code>.</li>
<li><code>sudo tail -n 1 /var/log/squid/access.log</code> on <code>proxy01</code>: <code>http://www.example/anchors</code>.</li>
<li><code>ids01</code> with <code>sw2</code>, then the two <code>monitor session</code> commands with the right ports.</li>
<li>The alarm names <code>203.0.113.134</code>.</li>
<li>On <code>fw1</code>: <code>rule insert 1 deny any from 203.0.113.134 to any</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The devices between a computer and the internet, and what each one does</li>
<li>To cable a small office</li>
<li>What each device can see, and what it cannot</li>
<li>Which device to choose for a task</li>
</ul>
<h2 id="s-from-the-wall-to-the-desk">From the wall to the desk</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Device</th>
<th>Job</th>
<th>Decides by</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Modem</strong></td>
<td>translates the signals of the provider&#39;s line into those of a network cable, and back</td>
<td>nothing</td>
</tr>
<tr>
<td><strong>Router</strong></td>
<td>connects different networks and finds the way</td>
<td>IP address</td>
</tr>
<tr>
<td><strong>Switch</strong></td>
<td>connects the devices of one network</td>
<td>MAC address</td>
</tr>
<tr>
<td><strong>Access point</strong></td>
<td>does the same without cables: Wi-Fi</td>
<td>MAC address</td>
</tr>
</tbody></table></div>
<p>At home, all of them are in one small box from the provider. In a company, they are separate. The access point belongs to the ceiling, the switch into the cabinet, and each can be replaced alone.</p>
<p>A switch learns. It looks at the sender of each frame and remembers at which port he is. The next frame for him goes only to this port. So the neighbours do not hear it.</p>
<p>A router separates. A frame ends at the router. It takes the packet out, looks into its table and sends it on in a new frame. <code>traceroute</code> shows every router on the way.</p>
<h2 id="s-guards-and-helpers">Guards and helpers</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Device</th>
<th>Job</th>
<th>Sees</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Firewall</strong></td>
<td>lets packets pass or not, by rules</td>
<td>addresses, ports, connections. Newer ones: programs and people, too</td>
</tr>
<tr>
<td><strong>Proxy</strong></td>
<td>fetches pages in the name of the people in the office</td>
<td>the whole address of a page (with http), and who wanted it</td>
</tr>
<tr>
<td><strong>Load balancer</strong></td>
<td>shares visitors among several servers</td>
<td>each request, and which server is healthy</td>
</tr>
<tr>
<td><strong>IDS</strong>, intrusion detection system</td>
<td>compares traffic with known attacks, and reports</td>
<td>everything that you show it</td>
</tr>
<tr>
<td><strong>IPS</strong>, intrusion prevention system</td>
<td>the same, but it stands in the way and can stop</td>
<td>everything that passes it</td>
</tr>
</tbody></table></div>
<p>Firewall and router are often one device, as here in <code>fw1</code>: whoever connects the networks is in the best place to guard them. All of these are programs. They run in a box with a logo on it, or on an ordinary server.</p>
<p>Each device in this table has a lab of its own in this module.</p>
<h2 id="s-where-to-put-them">Where to put them</h2>
<pre><code>internet --- modem --- firewall --- switch --- computers, access point
                          |
                          +-------- switch --- servers, load balancer, proxy
</code></pre>
<ul>
<li>The <strong>firewall</strong> stands where networks meet. What does not pass it, it cannot stop. Two computers at the same switch talk without it.</li>
<li>The servers for customers get a network of <strong>their own</strong>. If one of them is broken into, the office is still behind the firewall.</li>
<li>The <strong>load balancer</strong> is the only server that customers reach.</li>
</ul>
<h2 id="s-listening-without-being-heard">Listening without being heard</h2>
<p>An IDS at a normal port of a switch is bored: the switch sends it only what is meant for it. It needs a <strong>mirror port</strong>, also called SPAN: the switch copies the frames of one port to another one.</p>
<pre><code>sw2&gt; enable
sw2# configure terminal
sw2(config)# monitor session 1 source interface gi0/1
sw2(config)# monitor session 1 destination interface gi0/6
</code></pre>
<p>Which port belongs to whom? <code>show interfaces status</code> says which are connected, and the Network Lab shows the numbers at the cables, when you click them. <code>show mac address-table</code> shows which address is where.</p>
<p>An IDS sees a <strong>copy</strong>. When it cries, the packet has already arrived. To stop somebody, you need a device that the packets must pass.</p>
<h2 id="s-which-one-for-which-task">Which one for which task?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>&quot;We want ...&quot;</th>
<th>Device</th>
</tr>
</thead>
<tbody><tr>
<td>&quot;... twenty more desks&quot;</td>
<td>switch</td>
</tr>
<tr>
<td>&quot;... Wi-Fi in the canteen&quot;</td>
<td>access point</td>
</tr>
<tr>
<td>&quot;... to connect a second building with its own network&quot;</td>
<td>router</td>
</tr>
<tr>
<td>&quot;... nobody from outside at our database&quot;</td>
<td>firewall</td>
</tr>
<tr>
<td>&quot;... to know which pages are visited, and to block some&quot;</td>
<td>proxy, or a next-generation firewall</td>
</tr>
<tr>
<td>&quot;... no break when a web server fails&quot;</td>
<td>load balancer</td>
</tr>
<tr>
<td>&quot;... to know when somebody tries an attack&quot;</td>
<td>IDS</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-41: Guidelines on Firewalls and Firewall Policy</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/94/final" target="_blank" rel="noopener noreferrer">NIST SP 800-94: Guide to Intrusion Detection and Prevention Systems</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1812" target="_blank" rel="noopener noreferrer">RFC 1812: Requirements for IP Version 4 Routers</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"02-zones-and-rules",title:"Zones and rules",summary:"The installer has left one rule on the new firewall, and it allows everything to everybody. Divide the company into zones, write down who may talk to whom, and let the default forbid the rest.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["zones","dmz","default deny","rule order","shadowed rules","clean-up rule","segmentation"],objectives:["Divide a network into zones","Explain what a DMZ is good for","Write rules that allow only what is needed","Find shadowed rules","Read in the log what the default has forbidden"],standards:{nist:["SP 800-41","SP 800-207"],cis:["Control 4","Control 12","Control 13"],mitre_attack:["M1030","M1037","T1021"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["seawall","terminal","netlab","web01","out1","guide"],open:["netlab","seawall"],term:"terminal",banner:!1,notify:{title:"The new firewall",body:"Lily: the installer has set up our new firewall, a Seawall. He said that everything works. Martin says that this is exactly the problem. The plan is in ~/plan.txt.",icon:"seawall"},files:[{path:"/home/learner/plan.txt",content:`Who may talk to whom
====================
inside   office, 10.20.4.0/24          pc1 .21 (you, admin), pc2 .22 (Paige)
outside  the internet
dmz      servers for customers         web01 203.0.113.20, mail01 203.0.113.25
servers  the databases, 10.20.9.0/24   db01 10.20.9.30

name        from     to              what
----------  -------  --------------  ----------------------------------------
office-out  inside   outside, dmz    web pages: tcp/80, tcp/443
web-in      outside  dmz, web01      tcp/80, tcp/443
mail-in     outside  dmz, mail01     tcp/25
web-to-db   dmz      servers, db01   tcp/5432, only from web01
admin       inside   dmz, servers    tcp/22, only from pc1

Everything else is forbidden.
`}],net:{me:"pc1",title:"The company and its zones",about:"Four networks meet at the firewall fw1. Open it with a double click, or use the window Seawall.",lock:!0,ports:!0,protocols:!0,notes:[{at:[20,20],w:210,h:200,text:"inside",tone:0},{at:[20,250],w:210,h:130,text:"servers",tone:2},{at:[420,20],w:300,h:190,text:"outside",tone:3},{at:[420,235],w:300,h:190,text:"dmz",tone:1}],devices:{pc1:{type:"pc",at:[70,70],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer. You are the admin",services:{ssh:!0},hosts:{web01:"203.0.113.20",mail01:"203.0.113.25",db01:"10.20.9.30","www.example":"198.51.100.10"}},pc2:{type:"pc",at:[70,170],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{web01:"203.0.113.20",db01:"10.20.9.30"}},sw1:{type:"switch",at:[185,120]},db01:{type:"server",at:[90,320],ip:"10.20.9.30/24",gw:"10.20.9.1",info:"The database with all customers",services:{"5432":{name:"postgres"},ssh:!0}},fw1:{type:"firewall",at:[330,210],info:"The new firewall. Its window is called Seawall",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"},eth3:{ip:"10.20.9.1/24"}},gw:"203.0.113.1",nat:"eth1",seawall:{simple:!0,nat:["10.20.4.0/24","10.20.9.0/24"],zones:{inside:{ifs:["eth0"]},outside:{ifs:["eth1"]},dmz:{ifs:["eth2"]}},addresses:{pc1:"10.20.4.21",web01:"203.0.113.20",db01:"10.20.9.30","partner-net":"203.0.113.132/30","bad-laptop":"203.0.113.134"},services:{web:["tcp/80","tcp/443"],ssh:"tcp/22",postgres:"tcp/5432"},rules:[{name:"temporary",action:"allow",note:"Installer, 3 November: everything works now. To be removed"},{name:"partner",from:["outside"],src:["partner-net"],to:["dmz"],action:"allow",note:"The partner looks after web01"},{name:"block-bad",from:["outside"],src:["bad-laptop"],action:"deny",note:"Infected laptop at the partner, forbidden since Monday"}]}},isp:{type:"internet",at:[500,110],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"},eth2:{ip:"203.0.113.133/30"}},routes:["203.0.113.16/28 via 203.0.113.2"],hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from outside
`},https:{body:`Hello from outside
`}}}}},out1:{type:"laptop",at:[660,60],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"A customer somewhere on the internet",hosts:{web01:"203.0.113.20",mail01:"203.0.113.25"}},out2:{type:"laptop",at:[660,160],ip:"203.0.113.134/30",gw:"203.0.113.133",info:"The infected laptop at the partner"},sw3:{type:"switch",at:[470,330]},web01:{type:"server",at:[640,285],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The web server for customers",services:{http:{body:`Harbourline timetable
`},https:{body:`Harbourline timetable
`},ssh:!0},hosts:{db01:"10.20.9.30",pc1:"10.20.4.21"},visits:{to:"10.20.4.21",port:445,every:25,burst:1}},mail01:{type:"server",at:[640,380],ip:"203.0.113.25/28",gw:"203.0.113.17",info:"The mail server",services:{smtp:{banner:`220 mail01.harbourline.lab ESMTP\r
`},ssh:!0}}},cables:["pc1 sw1","pc2 sw1","sw1 fw1:eth0","fw1:eth1 isp:eth0","isp:eth1 out1","isp:eth2 out2","fw1:eth2 sw3","web01 sw3","mail01 sw3","fw1:eth3 db01"]}},checks:[{id:"zone",title:"Open the window Seawall and look at `Network`. In which **zone** is the card `eth2`, where the web server and the mail server are?",type:"answer_submitted",prompt:"Name of the zone",accept:["dmz"],see:{t:"Zones",id:"s-zones"},near:[{k:"ans",v:"outside",html:"That is <code>eth1</code>, the line to the internet."},{k:"ans",v:"inside",html:"That is <code>eth0</code>, the office."}],hints:["Open <code>Seawall</code>, and there <code>Network</code>.","Look at the line of <code>eth2</code>. The last column is the zone.","<code>eth2</code> is in the zone <strong>dmz</strong>"],learnHtml:"The firewall has four network cards. Each one belongs to a zone, and the rules speak about zones, not about cables. Compare the window with the picture in the Network Lab.",answer:{v:"dmz"},titleHtml:"Open the window Seawall and look at <code>Network</code>. In which <strong>zone</strong> is the card <code>eth2</code>, where the web server and the mail server are?"},{id:"servers",title:"The card `eth3` leads to the database, and has no zone yet. Make a zone `servers`, put `eth3` into it, and **commit**",type:"simulated_state",condition:"seazone(eth3, servers) && committed(1)",see:{t:"Zones",id:"s-zones"},near:[{k:"if",cond:"!seazone(eth3, servers) && committed(1)",html:"You have committed, but <code>eth3</code> is not in the zone <code>servers</code> yet. Choose it in the last column."}],hints:["In <code>Network</code>, the button <code>Add zone</code> asks for a name.","Then choose <code>servers</code> in the line of <code>eth3</code>.","<code>Add zone</code>, <code>servers</code>, <code>OK</code>. In the line <code>eth3</code> choose <code>servers</code>. Then <code>Commit</code>, and once more <code>Commit</code> in the dialog"],learnHtml:"A card without a zone passes nothing on, whatever the rules say. The database gets a zone of its own, because it holds the most valuable data. Nothing counts before you press <code>Commit</code>.",answer:{steps:["<code>Add zone</code>, <code>servers</code>, <code>OK</code>.","In the line <code>eth3</code> choose <code>servers</code>.","Then <code>Commit</code>, and once more <code>Commit</code> in the dialog"]},titleHtml:"The card <code>eth3</code> leads to the database, and has no zone yet. Make a zone <code>servers</code>, put <code>eth3</code> into it, and <strong>commit</strong>"},{id:"office",title:"Write the first rule of the plan: `office-out`, from `inside` to `outside` and `dmz`, only `tcp/80` and `tcp/443`. Commit",detail:"`Policies`, `Security`, `Add`. The service object `web` contains both ports",type:"simulated_state",condition:"searule(office-out, action=allow) && searule(office-out, from=inside)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"if",cond:"committed(1) && nosearule(office-out)",html:"There is no rule with the name <code>office-out</code> in the running configuration. Did you commit?"}],hints:["<code>Policies</code>, then <code>Add</code>. In each field you type a word and press Enter.","Source zone: <code>inside</code>. Destination zone: <code>outside</code> and <code>dmz</code>. Service: <code>web</code>.","Name <code>office-out</code>, source zone <code>inside</code>, destination zones <code>outside</code>, <code>dmz</code>, service <code>web</code>, action Allow, <code>OK</code>. Then <code>Commit</code>"],learnHtml:"Your first rule. The people in the office need web pages, outside and on the own web server. Two zones as destination are allowed in one rule.",answer:{steps:["Name <code>office-out</code>, source zone <code>inside</code>, destination zones <code>outside</code>, <code>dmz</code>, service <code>web</code>, action Allow, <code>OK</code>.","Then <code>Commit</code>"]},titleHtml:"Write the first rule of the plan: <code>office-out</code>, from <code>inside</code> to <code>outside</code> and <code>dmz</code>, only <code>tcp/80</code> and <code>tcp/443</code>. Commit",detailHtml:"<code>Policies</code>, <code>Security</code>, <code>Add</code>. The service object <code>web</code> contains both ports"},{id:"shadow",title:"Press `Commit` once more and read the **warnings**. Which rule stands above yours and catches everything first?",type:"answer_submitted",prompt:"Name of the rule",accept:["temporary"],see:{t:"First match, and shadows",id:"s-first-match-and-shadows"},near:[{k:"ans",v:"partner",html:"This one shadows another rule, that comes later. Which one shadows <code>office-out</code>?"},{k:"ans",v:"office-out",html:"That is your own rule. Which one stands above it?"}],hints:["Press <code>Commit</code>. The dialog shows the result of the check, also when nothing has changed.","It says: Rule &#39;...&#39; shadows rule &#39;office-out&#39;.","The rule is called <strong>temporary</strong>. Its description says that it should have been removed long ago"],learnHtml:"The firewall compares all rules with each other. If everything that fits your rule also fits one above it, yours never gets a packet. The hit counter would stay at 0 for ever.",answer:{v:"temporary"},titleHtml:"Press <code>Commit</code> once more and read the <strong>warnings</strong>. Which rule stands above yours and catches everything first?"},{id:"remove",title:"Delete this rule, and commit. Now only what is written down is allowed",type:"simulated_state",condition:"nosearule(temporary) && noreach(out1, pc1, 22) && noreach(out1, db01, 5432) && reach(pc2, 198.51.100.10, 443) && reach(pc2, web01, 80) && noreach(pc2, web01, 22)",see:{t:"First match, and shadows",id:"s-first-match-and-shadows"},near:[{k:"if",cond:"nosearule(temporary) && noreach(pc2, 198.51.100.10, 443)",html:"The rule is gone, but the office does not get out. Open <code>office-out</code>: source zone <code>inside</code>, destination zones <code>outside</code> and <code>dmz</code>, service <code>web</code>."},{k:"if",cond:"nosearule(temporary) && noreach(pc2, web01, 80)",html:"The office gets out, but not to the own web server. The zone <code>dmz</code> is missing in the destination of <code>office-out</code>."},{k:"if",cond:"nosearule(temporary) && reach(pc2, web01, 22)",html:"Port 22 is open for the office. The service of <code>office-out</code> should be <code>web</code>, not any."}],hints:["Click the rule <code>temporary</code>, so that it is marked.","Then <code>Delete</code>, and <code>Commit</code>.","<code>Policies</code>, click <code>temporary</code>, <code>Delete</code>, <code>Commit</code>, <code>Commit</code>"],learnHtml:"Now it gets quiet. From this moment on, the default counts: what is not allowed is forbidden. Some things will stop working, and that is good, because now you find out what is really needed.",answer:{steps:["<code>Policies</code>, click <code>temporary</code>, <code>Delete</code>, <code>Commit</code>, <code>Commit</code>"]},titleHtml:"Delete this rule, and commit. Now only what is written down is allowed"},{id:"webin",title:"The customers cannot see the web page any more. Add `web-in`: from `outside` to `web01` in the `dmz`, ports 80 and 443. Then test it on `out1` with `curl http://web01/`",type:"simulated_state",condition:"reach(out1, web01, 80) && reach(out1, web01, 443) && noreach(out1, web01, 22) && noreach(out1, mail01, 22)",see:{t:"The DMZ",id:"s-the-dmz"},near:[{k:"if",cond:"reach(out1, web01, 80) && noreach(out1, web01, 443)",html:"Port 80 works, 443 does not. Use the service object <code>web</code>, it has both."},{k:"if",cond:"reach(out1, web01, 22)",html:"Strangers can reach the SSH port. The field Service is empty, and that means any."},{k:"if",cond:"searule(web-in) && noreach(out1, web01, 80)",html:"The rule is there, but it does not fit. Look at zones and address: from <code>outside</code>, to <code>dmz</code>, destination <code>web01</code>."}],hints:["<code>Add</code>: source zone <code>outside</code>, destination zone <code>dmz</code>, destination address <code>web01</code>, service <code>web</code>.","The name is <code>web-in</code>. Do not forget to commit.","On <code>out1</code>: <code>curl http://web01/</code>"],learnHtml:"Customers may come in, but only to this one server, and only through its two doors. The source stays empty: it is the whole internet.",answer:{steps:["On <code>out1</code>: <code>curl http://web01/</code>"]},titleHtml:"The customers cannot see the web page any more. Add <code>web-in</code>: from <code>outside</code> to <code>web01</code> in the <code>dmz</code>, ports 80 and 443. Then test it on <code>out1</code> with <code>curl http://web01/</code>"},{id:"mail",title:"Mail must come in. Make an address object `mail01` (`203.0.113.25`), and use it in the rule `mail-in`: from `outside`, `tcp/25`",type:"simulated_state",condition:"reach(out1, mail01, 25) && noreach(out1, web01, 25) && noreach(out1, mail01, 22) && searule(mail-in, dst=mail01)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"if",cond:"reach(out1, mail01, 25) && !searule(mail-in, dst=mail01)",html:"Mail comes in. But the task wants the object <code>mail01</code> as the destination of a rule with the name <code>mail-in</code>."},{k:"if",cond:"reach(out1, web01, 25)",html:"The rule is open for the whole DMZ. Set the destination address <code>mail01</code>."}],hints:["First <code>Objects</code>, <code>Addresses</code>, <code>Add</code>: name <code>mail01</code>, address <code>203.0.113.25</code>.","Then the rule: source zone <code>outside</code>, destination zone <code>dmz</code>, destination address <code>mail01</code>, service <code>tcp/25</code>.","<code>Policies</code>, <code>Security</code>, <code>Add</code>, name <code>mail-in</code>, and so on. <code>Commit</code>"],learnHtml:"An object is a name for an address. In half a year, everybody understands <code>mail01</code>. Nobody remembers <code>203.0.113.25</code>.",answer:{steps:["<code>Policies</code>, <code>Security</code>, <code>Add</code>, name <code>mail-in</code>, and so on.","<code>Commit</code>"]},titleHtml:"Mail must come in. Make an address object <code>mail01</code> (<code>203.0.113.25</code>), and use it in the rule <code>mail-in</code>: from <code>outside</code>, <code>tcp/25</code>"},{id:"db",title:"The web server needs the database. Add `web-to-db`: **only** `web01`, only to `db01`, only `tcp/5432`",type:"simulated_state",condition:"reach(web01, db01, 5432) && noreach(mail01, db01, 5432) && noreach(web01, db01, 22) && noreach(out1, db01, 5432) && noreach(pc2, db01, 5432)",see:{t:"The DMZ",id:"s-the-dmz"},near:[{k:"if",cond:"reach(mail01, db01, 5432)",html:"The mail server can reach the database as well. Set the source address <code>web01</code>."},{k:"if",cond:"reach(web01, db01, 22)",html:"Only port 5432 is needed. Set the service."},{k:"if",cond:"reach(pc2, db01, 5432)",html:"The rule is open for the office, too. Set the source zone <code>dmz</code>."}],hints:["From <code>dmz</code>, source address <code>web01</code>, to <code>servers</code>, destination address <code>db01</code>.","The service object is called <code>postgres</code>, or you write <code>tcp/5432</code>.","Name <code>web-to-db</code>, all five fields filled, then <code>Commit</code>"],learnHtml:"This is the most sensitive rule of the whole company: from the zone with the strangers to the zone with the data. So every field is filled. The mail server has no business there.",answer:{steps:["Name <code>web-to-db</code>, all five fields filled, then <code>Commit</code>"]},titleHtml:"The web server needs the database. Add <code>web-to-db</code>: <strong>only</strong> <code>web01</code>, only to <code>db01</code>, only <code>tcp/5432</code>"},{id:"admin",title:"You look after the servers. Add `admin`: SSH from `pc1` to the zones `dmz` and `servers`. Paige must not get in",type:"simulated_state",condition:"reach(pc1, web01, 22) && reach(pc1, db01, 22) && noreach(pc2, web01, 22) && noreach(pc2, db01, 22) && noreach(out1, web01, 22)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"if",cond:"reach(pc2, web01, 22)",html:"Paige gets in, too. The source address <code>pc1</code> is missing."},{k:"if",cond:"reach(pc1, web01, 22) && noreach(pc1, db01, 22)",html:"It works for the DMZ. Add the zone <code>servers</code> to the destination."}],hints:["Source zone <code>inside</code>, source address <code>pc1</code>.","Destination zones <code>dmz</code> and <code>servers</code>, service <code>ssh</code>.","Name <code>admin</code>, and <code>Commit</code>"],learnHtml:"Remote control is for administrators only. An object for one computer is a beginning. Better firewalls know the person, not only the address. You will see that in lab 9.",answer:{steps:["Name <code>admin</code>, and <code>Commit</code>"]},titleHtml:"You look after the servers. Add <code>admin</code>: SSH from <code>pc1</code> to the zones <code>dmz</code> and <code>servers</code>. Paige must not get in"},{id:"order",title:"`out2` is infected and should be blocked by the rule `block-bad`. But it still reaches every port of `web01`! Repair the **order**, and commit",type:"simulated_state",condition:"noreach(out2, web01, 22) && noreach(out2, web01, 80) && noreach(out2, mail01, 25) && seatest(src=203.0.113.133 dst=203.0.113.20 port=22 app=ssh, allow) && reach(out1, web01, 80)",see:{t:"First match, and shadows",id:"s-first-match-and-shadows"},near:[{k:"if",cond:"noreach(out2, web01, 22) && reach(out2, web01, 80)",html:"SSH is blocked, but the laptop still sees the web page, because <code>web-in</code> comes first. Move <code>block-bad</code> to the top."},{k:"if",cond:"nosearule(partner)",html:"The partner still needs his access. Only the laptop should be blocked. Use Revert or Reset."}],hints:["Click <code>block-bad</code>. With the buttons you can move it.","It must stand above <code>partner</code>. <code>Move to top</code> is safest: then it also counts for the web page.","<code>Policies</code>, click <code>block-bad</code>, <code>Move to top</code>, <code>Commit</code>"],learnHtml:"Somebody has done the right thing in the wrong place. The rule <code>partner</code> allows the whole network of the partner, and the infected laptop is a part of it. The exception must come first.",answer:{steps:["<code>Policies</code>, click <code>block-bad</code>, <code>Move to top</code>, <code>Commit</code>"]},titleHtml:"<code>out2</code> is infected and should be blocked by the rule <code>block-bad</code>. But it still reaches every port of <code>web01</code>! Repair the <strong>order</strong>, and commit"},{id:"reject",title:"Paige waits a long time when she clicks something that is forbidden. Add a rule `no-inside` for the source zone `inside` with the action **Reject**, as the last one",type:"simulated_state",condition:"says(pc2, db01, 5432, refused) && says(out1, db01, 5432, timeout) && reach(pc1, web01, 22) && reach(pc2, web01, 80)",see:{t:"Deny or reject",id:"s-deny-or-reject"},near:[{k:"if",cond:"says(pc2, web01, 80, refused)",html:"Now even the allowed things are refused. <code>no-inside</code> stands too far up. Move it down to the end."},{k:"if",cond:"says(out1, db01, 5432, refused)",html:"Strangers get an answer as well. Set the source zone <code>inside</code>."},{k:"if",cond:"searule(no-inside, action=deny)",html:"Deny is silent. Choose <code>Reject (with an answer)</code>."}],hints:["<code>Add</code>: name <code>no-inside</code>, source zone <code>inside</code>, everything else empty, action <code>Reject</code>.","If a rule is marked, <code>Add</code> puts the new one below it. Without a mark, it goes to the end.","After <code>Commit</code>, try on the computer of Paige or your own: <code>nc -zv db01 5432</code> says at once <code>Connection refused</code>"],learnHtml:"For your own people, a quick &quot;no&quot; is better than silence. The rule must be the last one for the zone inside, or it takes away what the others allow.",answer:{steps:["After <code>Commit</code>, try on the computer of Paige or your own: <code>nc -zv db01 5432</code> says at once <code>Connection refused</code>"]},titleHtml:"Paige waits a long time when she clicks something that is forbidden. Add a rule <code>no-inside</code> for the source zone <code>inside</code> with the action <strong>Reject</strong>, as the last one"},{id:"cleanup",title:"What the default forbids is not written into the log. Add a last rule `deny-all`, which denies everything and **logs** it",type:"simulated_state",condition:"searule(deny-all, action=deny log=1) && sealogLike(/deny deny-all/) && reach(out1, web01, 80) && reach(web01, db01, 5432)",see:{t:"The last rule",id:"s-the-last-rule"},near:[{k:"if",cond:"searule(deny-all, action=deny log=0)",html:"The rule denies, but it does not write. Open it, and switch on the log."},{k:"if",cond:"searule(deny-all) && noreach(out1, web01, 80)",html:"Now nobody gets in any more. <code>deny-all</code> stands too far up. Move it to the end."},{k:"if",cond:"searule(deny-all, action=deny log=1)",html:"Good. Now wait a moment, until somebody tries something forbidden."}],hints:["<code>Add</code>, name <code>deny-all</code>, all fields empty, action <code>Deny</code>, and <code>Log at session end</code> switched on.","It must stand at the very end, below <code>no-inside</code>.","<code>Commit</code>, then wait for the first hit. The number stands in the last column"],learnHtml:"This rule forbids nothing new. But from now on you see what would otherwise be lost in silence. Some seconds later, the first lines arrive.",answer:{steps:["<code>Commit</code>, then wait for the first hit.","The number stands in the last column"]},titleHtml:"What the default forbids is not written into the log. Add a last rule <code>deny-all</code>, which denies everything and <strong>logs</strong> it"},{id:"intruder",title:"Now look into the `Monitor`. One of your own servers in the DMZ knocks at a computer of the office, again and again. Which **port** does it want?",type:"answer_submitted",prompt:"Port number",accept:["445","tcp/445","445/tcp","smb"],see:{t:"The last rule",id:"s-the-last-rule"},near:[{k:"ans",v:"203.0.113.20",html:"That is the server that knocks, web01. Which port does it want?"},{k:"ans",v:"5432",html:"That is allowed for web01. Look at the lines with the action deny."}],hints:["<code>Monitor</code>, <code>Traffic</code>. Click the word <code>deny-all</code> in a line, then only these lines are left.","Look for a source in the zone <code>dmz</code> and a destination in the zone <code>inside</code>.","<code>203.0.113.20</code> to <code>10.20.4.21</code>, port <strong>445</strong>"],learnHtml:"A web server answers visitors. It has no reason to begin a connection to a computer in the office. Port 445 is the file sharing of Windows, the usual way for malware to spread. The firewall has stopped it, but <code>web01</code> needs a doctor.",answer:{v:"445"},titleHtml:"Now look into the <code>Monitor</code>. One of your own servers in the DMZ knocks at a computer of the office, again and again. Which <strong>port</strong> does it want?"}],flags:[],quiz:[{id:"q1",prompt:"What is a DMZ good for?",options:["Only the firewall itself stands there","Public servers stand there, away from the inside","It is the part of the network where no rules are needed","It makes the internet line faster"],correct:1,explanation:"Strangers must reach the web server, so it may be broken into one day. In a zone of its own, the attacker stands in front of the next wall, not in the middle of the office.",promptHtml:"What is a DMZ good for?",optionsHtml:["Only the firewall itself stands there","Public servers stand there, away from the inside","It is the part of the network where no rules are needed","It makes the internet line faster"],explHtml:"Strangers must reach the web server, so it may be broken into one day. In a zone of its own, the attacker stands in front of the next wall, not in the middle of the office."},{id:"q2",prompt:"Default deny means:",options:["The firewall denies everything on the first day","What no rule allows is forbidden","The last rule allows the rest","Every user must ask twice"],correct:1,explanation:"You write down what is needed. Everything that you did not think of is closed.",promptHtml:"Default deny means:",optionsHtml:["The firewall denies everything on the first day","What no rule allows is forbidden","The last rule allows the rest","Every user must ask twice"],explHtml:"You write down what is needed. Everything that you did not think of is closed."},{id:"q3",prompt:"Rule 2 allows a whole network. Rule 3 forbids one address in it. What happens to this address?",options:["It is allowed, because rule 2 fits first","Both rules are ignored","The firewall asks the administrator","It is forbidden, because deny is stronger"],correct:0,explanation:"Rule 3 is shadowed. It never gets a packet. Exceptions must stand above the general rule.",promptHtml:"Rule 2 allows a whole network. Rule 3 forbids one address in it. What happens to this address?",optionsHtml:["It is allowed, because rule 2 fits first","Both rules are ignored","The firewall asks the administrator","It is forbidden, because deny is stronger"],explHtml:"Rule 3 is shadowed. It never gets a packet. Exceptions must stand above the general rule."},{id:"q4",prompt:"Which connection should you **not** allow?",options:["From outside to port 443 of the web server","From the DMZ to all computers in the office","From the admin's computer to the servers","From the web server to its database"],correct:1,explanation:"The DMZ is the place where a break-in is most likely. Nothing should lead from there to the inside, except single, well-founded connections.",promptHtml:"Which connection should you <strong>not</strong> allow?",optionsHtml:["From outside to port 443 of the web server","From the DMZ to all computers in the office","From the admin&#39;s computer to the servers","From the web server to its database"],explHtml:"The DMZ is the place where a break-in is most likely. Nothing should lead from there to the inside, except single, well-founded connections."},{id:"q5",prompt:"Why does the last rule deny everything, although the default does the same?",options:["Without it, the firewall would allow the rest","So that forbidden attempts are logged","Two denials are safer than one","It makes the table look complete"],correct:1,explanation:"It is called the clean-up rule. The defaults of most firewalls work silently, and what you do not see, you cannot investigate.",promptHtml:"Why does the last rule deny everything, although the default does the same?",optionsHtml:["Without it, the firewall would allow the rest","So that forbidden attempts are logged","Two denials are safer than one","It makes the table look complete"],explHtml:"It is called the clean-up rule. The defaults of most firewalls work silently, and what you do not see, you cannot investigate."}],groups:[{title:"The map",checks:["zone","servers"]},{title:"One rule too many",checks:["office","shadow","remove"]},{title:"What the plan says",checks:["webin","mail","db","admin"]},{title:"Finer work",checks:["order","reject","cleanup","intruder"]}],walk:`<ol>
<li>Seawall, <code>Network</code>: the line of <code>eth2</code></li>
<li><code>Add zone</code>, name <code>servers</code>. Choose it in the line of <code>eth3</code>. <code>Commit</code></li>
<li><code>Policies</code>, <code>Add</code>: name, source zone, destination zones, service <code>web</code>. <code>Commit</code></li>
<li><code>Commit</code> again, and read</li>
<li>Click the rule <code>temporary</code>, <code>Delete</code>, <code>Commit</code></li>
<li><code>Add</code>: <code>web-in</code>, from outside, to dmz, destination <code>web01</code>, service <code>web</code>. <code>Commit</code></li>
<li><code>Objects</code>, <code>Addresses</code>, <code>Add</code>. Then the rule <code>mail-in</code> with <code>tcp/25</code>. <code>Commit</code></li>
<li><code>web-to-db</code>: from dmz, source <code>web01</code>, to servers, destination <code>db01</code>, service <code>postgres</code></li>
<li><code>admin</code>: from inside, source <code>pc1</code>, to dmz and servers, service <code>ssh</code></li>
<li>Click <code>block-bad</code>, <code>Move to top</code>, <code>Commit</code></li>
<li><code>no-inside</code>: from inside, action Reject, at the end</li>
<li><code>deny-all</code>: everything any, action Deny, log on, at the very end</li>
<li><code>Monitor</code>: click the word <code>deny-all</code> in the table, and look at the sources</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To divide a network into zones</li>
<li>What a DMZ is, and why companies have one</li>
<li>To write rules that allow only what is needed</li>
<li>To find rules that never work</li>
<li>What the last rule of every firewall should be</li>
</ul>
<h2 id="s-zones">Zones</h2>
<p>A <strong>zone</strong> is a part of the network in which all computers have the same tasks and the same level of trust. The firewall stands between the zones. It has a network card in each of them, and every packet from one zone to another must pass through it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Zone</th>
<th>Who is there</th>
<th>Trust</th>
</tr>
</thead>
<tbody><tr>
<td><strong>outside</strong></td>
<td>the internet, everybody</td>
<td>none</td>
</tr>
<tr>
<td><strong>dmz</strong></td>
<td>servers that strangers may reach: web, mail</td>
<td>little</td>
</tr>
<tr>
<td><strong>inside</strong></td>
<td>the office</td>
<td>medium</td>
</tr>
<tr>
<td><strong>servers</strong></td>
<td>databases, files, the sign-in server</td>
<td>high, and well protected</td>
</tr>
<tr>
<td>guests, cameras, machines ...</td>
<td>depends on the company</td>
<td>little</td>
</tr>
</tbody></table></div>
<p>Inside one zone, the packets do not pass the firewall. It cannot protect one computer of the office from its neighbour. The more zones, the shorter the way of an attacker. This is called <strong>segmentation</strong>.</p>
<p>Rules for zones are easier to read than rules for addresses: &quot;from outside to dmz&quot; stays right, even when the provider or the addresses change.</p>
<h2 id="s-the-dmz">The DMZ</h2>
<p>A web server must be reachable for strangers. So sooner or later somebody will find a hole in it. The question is: what can he reach from there?</p>
<p>If the server stands in the office network, the answer is: everything. That is why it stands in a zone of its own. The name <strong>DMZ</strong>, demilitarised zone, comes from a strip of land between two countries that belongs to neither.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>From</th>
<th>To</th>
<th>Allowed?</th>
</tr>
</thead>
<tbody><tr>
<td>outside</td>
<td>dmz</td>
<td>yes, but only the ports of the services</td>
</tr>
<tr>
<td>inside</td>
<td>dmz</td>
<td>yes, what is needed</td>
</tr>
<tr>
<td>dmz</td>
<td>inside</td>
<td><strong>no</strong></td>
</tr>
<tr>
<td>dmz</td>
<td>servers</td>
<td>only single connections, such as web server to database</td>
</tr>
<tr>
<td>outside</td>
<td>inside, servers</td>
<td><strong>no</strong>, never</td>
</tr>
<tr>
<td>inside</td>
<td>outside</td>
<td>yes, but not everything</td>
</tr>
</tbody></table></div>
<p>The third line is the most important one. If a server in the DMZ suddenly knocks at computers of the office, it has probably been taken over.</p>
<h2 id="s-writing-a-rule">Writing a rule</h2>
<p>Every firewall, whatever it is called, asks the same questions:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td>Name, description</td>
<td>what is it for? Who wanted it, and when?</td>
</tr>
<tr>
<td>Source zone and address</td>
<td>from where?</td>
</tr>
<tr>
<td>Destination zone and address</td>
<td>to where?</td>
</tr>
<tr>
<td>Service</td>
<td>which protocol and port? <code>tcp/443</code></td>
</tr>
<tr>
<td>Action</td>
<td><strong>allow</strong>, <strong>deny</strong> (silent), <strong>reject</strong> (with an answer)</td>
</tr>
<tr>
<td>Log</td>
<td>write a line about it?</td>
</tr>
</tbody></table></div>
<p>An empty field means <strong>any</strong>. Each <code>any</code> is a small hole, so ask every time whether it is needed.</p>
<p>Work with <strong>objects</strong>. An object is a name for an address, a network or a port: <code>web01</code> for <code>203.0.113.20</code>. The rules become readable, and if the address changes, you change it in one place.</p>
<p>The good principle has a name: <strong>least privilege</strong>. Everybody gets what he needs for his work, and nothing more. &quot;The web server may reach port 5432 of the database server&quot; is a good rule. &quot;The DMZ may reach the servers&quot; is not.</p>
<p>On most firewalls of this kind, you first work on a copy, the <strong>candidate configuration</strong>. Nothing changes until you press <strong>Commit</strong>. Then all changes count at the same moment, and the firewall checks them first and warns you.</p>
<h2 id="s-first-match-and-shadows">First match, and shadows</h2>
<p>The rules are read from top to bottom. The first one that fits decides, and the rest is not even looked at. So:</p>
<ul>
<li>Exceptions stand above the general rule.</li>
<li>A rule that covers everything of a later one makes that one useless. It is <strong>shadowed</strong>. It never gets a packet, and its hit counter stays at 0.</li>
</ul>
<pre><code>2  partner     from partner-net   allow
3  block-bad   from bad-laptop    deny       &lt;- the laptop is in partner-net. Never reached
</code></pre>
<p>A shadowed deny is dangerous: somebody thinks that the laptop is blocked. A shadowed allow is only confusing. Good firewalls warn at the commit. For others there are tools, or your eyes: read from the bottom, and ask for each rule which one above could take its packets.</p>
<p>The worst rule of all is <strong>any, any, any, allow</strong>. It comes &quot;for a test&quot;, &quot;for today&quot;, &quot;because it did not work otherwise&quot;. And then it stays, because everything works. Everything, for everybody.</p>
<p>If something does not work, open exactly this one thing. The log tells you which.</p>
<h2 id="s-deny-or-reject">Deny or reject</h2>
<p><strong>Deny</strong> throws the packet away without a word. The other side waits, until its patience ends. That is right for the internet.</p>
<p><strong>Reject</strong> sends an answer: &quot;refused&quot;. Inside the company, it is friendlier, because the program reports the error at once, and the help desk gets a clear message.</p>
<h2 id="s-the-last-rule">The last rule</h2>
<p>Between two zones, a good firewall forbids everything that no rule allows. This is the <strong>default deny</strong>. But on many products, the default works silently. Therefore the last rule is often written by hand:</p>
<pre><code>deny-all    any -&gt; any    any service    deny    log: yes
</code></pre>
<p>It is called the <strong>clean-up rule</strong>. It changes nothing for the packets, but everything for you: now the log shows what people and programs have tried. Look at it, above all at lines whose source is one of <strong>your own</strong> computers.</p>
<p>Check the list of rules at fixed times, for example twice a year:</p>
<ol>
<li>Which rules have had no hits for months?</li>
<li>Which ones have <code>any</code> in a field where it is not needed?</li>
<li>Does anybody still know the person in the description?</li>
<li>Is the order still right?</li>
</ol>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-41: Guidelines on Firewalls and Firewall Policy</a></li>
<li><a href="https://www.cisa.gov/resources-tools/resources/layering-network-security-through-segmentation" target="_blank" rel="noopener noreferrer">CISA: Layering Network Security Through Segmentation</a></li>
<li><a href="https://www.cisecurity.org/controls" target="_blank" rel="noopener noreferrer">CIS Critical Security Controls: 4, 12 and 13</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"03-iptables",title:"iptables: rules by hand",summary:"A new web server is open to everybody. Build its firewall rule by rule, forbid everything else, watch who still knocks, close the IPv6 side as well, and make sure that a restart does not forget it all.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["iptables","netfilter","chains","policy","reject","log","ip6tables","netfilter-persistent"],objectives:["Explain tables","Name the chains and the way of a packet","Write rules with matches and targets","Set a default policy without cutting yourself off","Log what is dropped","Save the rules"],standards:{nist:["SP 800-41"],cis:["Control 4","Control 13"],mitre_attack:["M1037"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","pc1","guest1","guest2","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"web01 is naked",body:"Martin: the new web server is running, but nobody has given it a firewall. Please build one with iptables. Everybody may see the web pages, SSH is only for the office. You sit at the console of web01. pc1 is a computer in the office, guest1 one in the guest network.",icon:"fwwall"},files:[{path:"/home/learner/plan.txt",content:`Firewall of web01 (10.20.8.20, 2001:db8:8::20)
==============================================
web pages   80 and 443   everybody
SSH         22           only the office, 10.20.4.0/24
ping                     everybody
all others               forbidden, and written into the log

Networks
office   10.20.4.0/24
guests   10.20.30.0/24
servers  10.20.8.0/24
`}],world:{admin:!0},stopped:["harbour-sync"],net:{me:"web01",title:"The servers, the office and the guests",about:"r1 passes everything on. So web01 must defend itself.",lock:!0,ports:!0,protocols:!0,v6:!0,devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",ip6:"2001:db8:4::21/64",gw:"10.20.4.1",gw6:"2001:db8:4::1",info:"A computer in the office",hosts:{web01:"10.20.8.20"}},guest1:{type:"laptop",at:[80,200],ip:"10.20.30.15/24",ip6:"2001:db8:30::15/64",gw:"10.20.30.1",gw6:"2001:db8:30::1",info:"The laptop of a visitor",hosts:{web01:"10.20.8.20"}},guest2:{type:"laptop",at:[80,320],ip:"10.20.30.66/24",gw:"10.20.30.1",info:"Another laptop in the guest network",visits:{to:"10.20.8.20",port:3389,every:20,burst:1}},sw2:{type:"switch",at:[220,260]},r1:{type:"router",at:[360,170],ifs:{eth0:{ip:"10.20.4.1/24",ip6:"2001:db8:4::1/64"},eth1:{ip:"10.20.30.1/24",ip6:"2001:db8:30::1/64"},eth2:{ip:"10.20.8.1/24",ip6:"2001:db8:8::1/64"}},info:"The router. It has no rules of its own"},web01:{type:"server",at:[520,170],ip:"10.20.8.20/24",ip6:"2001:db8:8::20/64",gw:"10.20.8.1",gw6:"2001:db8:8::1",info:"The new web server. You sit at its console",hosts:{pc1:"10.20.4.21",guest1:"10.20.30.15"},services:{"5432":{name:"postgres"},http:{body:`Harbourline timetable
`},https:{body:`Harbourline timetable
`},ssh:{run:"sshd"}},nf:{rules:`*filter
:INPUT ACCEPT [0:0]
:FORWARD ACCEPT [0:0]
:OUTPUT ACCEPT [0:0]
-A INPUT -s 10.20.30.0/24 -p tcp -m tcp --dport 5432 -m comment --comment "test, Owen" -j ACCEPT
COMMIT
`,enabled:["netfilter-persistent.service"]}}},cables:["pc1 r1:eth0","guest1 sw2","guest2 sw2","sw2 r1:eth1","r1:eth2 web01"]}},checks:[{id:"look",title:"Look at the rules of `web01`. What happens at the moment with a packet for this computer that **no rule** fits?",detail:"`sudo iptables -L -n -v`. The answer stands in the first line of the chain INPUT",type:"answer_submitted",prompt:"One word in capital letters",accept:["accept"],see:{t:"Tables and chains",id:"s-tables-and-chains"},near:[{k:"cmd",re:"^iptables ",fl:"",html:"Only root may read and change the rules. Put <code>sudo</code> in front."},{k:"ans",v:"drop",html:"That is the goal. What stands behind <code>policy</code> now?"}],hints:["<code>sudo iptables -L -n -v</code>. The password is <code>shellschool</code>.","The first line: <code>Chain INPUT (policy ...</code>","The policy is <strong>ACCEPT</strong>. Whatever no rule forbids gets in."],learnHtml:"Before you change a firewall, read it. In brackets behind the name of each chain stands its <strong>policy</strong>: what happens with packets that no rule fits. At the moment it lets everything in.",answer:{v:"accept"},titleHtml:"Look at the rules of <code>web01</code>. What happens at the moment with a packet for this computer that <strong>no rule</strong> fits?",detailHtml:"<code>sudo iptables -L -n -v</code>. The answer stands in the first line of the chain INPUT"},{id:"leftover",title:"Somebody has left a rule behind, a test. Which **port** does it open for the guests?",type:"answer_submitted",prompt:"Port number",accept:["5432"],see:{t:"Tables and chains",id:"s-tables-and-chains"},near:[{k:"ans",v:"6",html:"That is the number of the protocol TCP. The port stands at the end, behind <code>dpt:</code>."},{k:"ans",v:"10.20.30.0/24",html:"Those are the guests. Which port may they use?"}],hints:["It is the only rule in the chain INPUT.","Look at the end of the line, behind <code>dpt:</code>","<code>tcp dpt:5432</code>, so the answer is <strong>5432</strong>. That is the port of the database PostgreSQL."],learnHtml:"Rules for &quot;a quick test&quot; often stay for years. The words between <code>/*</code> and <code>*/</code> are a comment. In this list <code>dpt:</code> means destination port.",answer:{v:"5432"},titleHtml:"Somebody has left a rule behind, a test. Which <strong>port</strong> does it open for the guests?"},{id:"remove",title:"Delete this rule",type:"simulated_state",condition:"noruleLike(web01, /dport 5432/)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"cmd",re:"iptables -F",fl:"",html:"This deletes all rules. Here it does no harm, because there was only one."},{k:"prog",name:"iptables"}],hints:["<code>-D</code> deletes. It wants the chain and the number.","<code>sudo iptables -L INPUT -n --line-numbers</code> shows the numbers.","<code>sudo iptables -D INPUT 1</code>"],learnHtml:"You can delete a rule by its number, or by repeating its words after <code>-D</code>. The number is shorter, but after each deletion all others move up by one.",answer:{cmds:["sudo iptables -D INPUT 1"]},titleHtml:"Delete this rule"},{id:"base",title:"The first two rules of every firewall: allow everything on the card `lo`, and all packets of connections that are **already known**",detail:"`-m conntrack --ctstate ESTABLISHED,RELATED`",type:"simulated_state",condition:'fwLike(web01, /-A INPUT -i lo( -m comment --comment ("[^"]*"|\\S+))? -j ACCEPT/) && fwLike(web01, /-A INPUT( -m comment --comment ("[^"]*"|\\S+))? -m (conntrack --ctstate|state --state) RELATED,ESTABLISHED( .*)? -j ACCEPT/)',see:{t:"The first two rules",id:"s-the-first-two-rules"},near:[{k:"if",cond:"fwLike(web01, /-A INPUT -j ACCEPT/)",html:"One of your rules allows everything to everybody, because no match stands in it. Delete it."},{k:"if",cond:"fwLike(web01, /-A INPUT -i lo .*-j ACCEPT/)",html:"Good. Now the rule for known connections: <code>-m conntrack --ctstate ESTABLISHED,RELATED</code>"},{k:"if",cond:"fwLike(web01, /-A OUTPUT -i lo/)",html:"The packets come in, so the rule belongs into the chain INPUT."}],hints:["Two commands. <code>-A INPUT</code> adds a rule at the end, <code>-j ACCEPT</code> allows.","The first one has <code>-i lo</code>, the second one <code>-m conntrack --ctstate ...</code>","<code>sudo iptables -A INPUT -i lo -j ACCEPT</code> and <code>sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT</code>"],learnHtml:"A firewall that remembers connections needs only one rule for all answers. The card <code>lo</code> is the computer talking to itself. Many services fail in strange ways without it.",answer:{cmds:["sudo iptables -A INPUT -i lo -j ACCEPT","sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT"]},titleHtml:"The first two rules of every firewall: allow everything on the card <code>lo</code>, and all packets of connections that are <strong>already known</strong>",detailHtml:"<code>-m conntrack --ctstate ESTABLISHED,RELATED</code>"},{id:"ssh",title:"Allow SSH (TCP port 22), but only from the office, `10.20.4.0/24`",type:"simulated_state",condition:"strict(web01, INPUT, pc1, web01, 22) && nostrict(web01, INPUT, guest1, web01, 22)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"cmd",re:"--sport 22",fl:"",html:"The packets go <strong>to</strong> port 22. The source port is a random one. Use <code>--dport</code>."},{k:"if",cond:"strict(web01, INPUT, guest1, web01, 22)",html:"Now the guests may use SSH as well. The rule needs <code>-s 10.20.4.0/24</code>. Delete the other one."},{k:"if",cond:"fwLike(web01, /-A INPUT .*-d 10.20.4.0\\/24/)",html:"<code>-d</code> is the destination. The office is where the packets come from: <code>-s</code>."},{k:"if",cond:"fwLike(web01, /-A (OUTPUT|FORWARD) .*dport 22/)",html:"The packets are for this computer itself. They meet the chain INPUT."}],hints:["You need <code>-s</code>, <code>-p tcp</code>, <code>--dport</code> and <code>-j ACCEPT</code>.","The network of the office is <code>10.20.4.0/24</code>.","<code>sudo iptables -A INPUT -s 10.20.4.0/24 -p tcp --dport 22 -j ACCEPT</code>"],learnHtml:"Remote control is only for the people who need it. <code>-s</code> names the network from which a packet may come. <code>--dport</code> works only after <code>-p tcp</code> or <code>-p udp</code>, because only these protocols have ports.",answer:{cmds:["sudo iptables -A INPUT -s 10.20.4.0/24 -p tcp --dport 22 -j ACCEPT"]},titleHtml:"Allow SSH (TCP port 22), but only from the office, <code>10.20.4.0/24</code>"},{id:"web",title:"Allow the web pages for everybody: TCP ports 80 and 443",type:"simulated_state",condition:"strict(web01, INPUT, guest1, web01, 80) && strict(web01, INPUT, guest1, web01, 443) && strict(web01, INPUT, pc1, web01, 80)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"cmd",re:"--dport 80,443",fl:"",html:"Several ports need the match multiport: <code>-m multiport --dports 80,443</code>"},{k:"cmd",re:"-p udp",fl:"",html:"Web pages use TCP."},{k:"if",cond:"strict(web01, INPUT, guest1, web01, 80)",html:"Port 80 is open. Port 443 is missing."},{k:"if",cond:"strict(web01, INPUT, guest1, web01, 443)",html:"Port 443 is open. Port 80 is missing."}],hints:["Two rules with <code>--dport</code>, or one with <code>-m multiport --dports</code>.","The list of ports has a comma, but no space.","<code>sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT</code>"],learnHtml:"A web page is made for everybody, so this rule has no source. With <code>multiport</code>, one rule is enough for several ports.",answer:{cmds:["sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT"]},titleHtml:"Allow the web pages for everybody: TCP ports 80 and 443"},{id:"ping",title:"Allow `ping`: ICMP of the type `echo-request`",type:"simulated_state",condition:"strict(web01, INPUT, guest1, web01)",see:{t:"Writing a rule",id:"s-writing-a-rule"},near:[{k:"cmd",re:"echo-reply",fl:"",html:"The reply is what web01 sends. The question that comes in is <code>echo-request</code>."}],hints:["The protocol is <code>icmp</code>, and the type stands after <code>--icmp-type</code>.","The type is called <code>echo-request</code>, its number is 8.","<code>sudo iptables -A INPUT -p icmp --icmp-type echo-request -j ACCEPT</code>"],learnHtml:"ICMP has no ports, it has types. <code>echo-request</code> is the question of ping. The answer goes out by itself. Other useful messages, such as errors about your own connections, come in as RELATED.",answer:{cmds:["sudo iptables -A INPUT -p icmp --icmp-type echo-request -j ACCEPT"]},titleHtml:"Allow <code>ping</code>: ICMP of the type <code>echo-request</code>"},{id:"policy",title:"Now the big step: everything else is forbidden. Set the policy of INPUT to `DROP`",type:"simulated_state",condition:"policyis(web01, INPUT, DROP) && reach(pc1, web01, 22) && reach(guest1, web01, 80) && noreach(guest1, web01, 22)",see:{t:"First rule that fits",id:"s-first-rule-that-fits"},near:[{k:"cmd",re:"-P INPUT REJECT",fl:"",html:"A policy can only be ACCEPT or DROP. REJECT must be a rule, at the end."},{k:"if",cond:"policyis(web01, INPUT, DROP) && noreach(pc1, web01, 22)",html:"The office does not get in any more. Look at your rule for port 22. Until you find the reason: <code>sudo iptables -P INPUT ACCEPT</code>"},{k:"if",cond:"policyis(web01, FORWARD, DROP)",html:"FORWARD is for packets that pass through. Here you need INPUT."}],hints:["<code>-P</code> sets the policy. It takes the chain and one word.","<code>sudo iptables -P INPUT DROP</code>","Then try it on <code>guest1</code>: <code>nc -zv -w 2 web01 22</code>, and on <code>pc1</code> the same."],learnHtml:"Now everything that you forgot is closed. Over SSH, this is the dangerous moment. That is why the rules for known connections and for SSH stand there already. Test at once, from all sides.",answer:{cmds:["sudo iptables -P INPUT DROP","[guest1] nc -zv -w 2 web01 22","[pc1] nc -zv web01 22"]},titleHtml:"Now the big step: everything else is forbidden. Set the policy of INPUT to <code>DROP</code>"},{id:"reject",title:"Colleagues in the office should not have to wait. For TCP packets from `10.20.4.0/24` to all other ports, answer with a **TCP reset**, as the last rule",detail:"Test it on `pc1`: `nc -zv web01 23` must say at once that the connection was refused",type:"simulated_state",condition:"says(pc1, web01, 23, refused) && says(guest1, web01, 23, timeout) && reach(pc1, web01, 22) && reach(pc1, web01, 443)",see:{t:"DROP or REJECT",id:"s-drop-or-reject"},near:[{k:"if",cond:"says(guest1, web01, 23, refused)",html:"The guests get the friendly answer as well. Limit the rule to <code>-s 10.20.4.0/24</code>."},{k:"if",cond:"noreach(pc1, web01, 22)",html:"Now SSH from the office is refused. The rule stands too far up. It belongs to the end: delete it, and use <code>-A</code>."},{k:"cmd",re:"reject-with tcp-reset",fl:"",html:"Look at the last message. <code>tcp-reset</code> works only together with <code>-p tcp</code>."},{k:"if",cond:"says(pc1, web01, 23, unreachable)",html:"The refusal arrives, but as an ICMP message. Use <code>--reject-with tcp-reset</code>."}],hints:["The target is <code>REJECT</code>, with <code>--reject-with tcp-reset</code>.","A TCP reset only makes sense for <code>-p tcp</code>. The source is the office.","<code>sudo iptables -A INPUT -s 10.20.4.0/24 -p tcp -j REJECT --reject-with tcp-reset</code>"],learnHtml:"A colleague who mistypes a port should get an error at once, instead of waiting two minutes. A stranger may wait. The rule stands at the end, so it only meets what no other rule wanted.",answer:{cmds:["sudo iptables -A INPUT -s 10.20.4.0/24 -p tcp -j REJECT --reject-with tcp-reset","[pc1] nc -zv web01 23"]},titleHtml:"Colleagues in the office should not have to wait. For TCP packets from <code>10.20.4.0/24</code> to all other ports, answer with a <strong>TCP reset</strong>, as the last rule",detailHtml:"Test it on <code>pc1</code>: <code>nc -zv web01 23</code> must say at once that the connection was refused"},{id:"log",title:"Make a chain of your own with the name `LOGDROP`. Its first rule writes into the log, with the prefix `web01-drop: ` and at most 5 lines per minute, the second one drops. At the end of INPUT, everything goes there",type:"simulated_state",condition:'fwLike(web01, /-A LOGDROP .*(--limit 5\\/min.*-j LOG|-j LOG.*--limit 5\\/min).*--log-prefix "web01-drop:? ?"/) && fwLike(web01, /-A LOGDROP.* -j DROP/) && klogLike(web01, /web01-drop/) && reach(guest1, web01, 80)',see:{t:"Own chains and the log",id:"s-own-chains-and-the-log"},near:[{k:"if",cond:"fwLike(web01, /-A LOGDROP -j DROP\\n-A LOGDROP .*LOG/)",html:"In LOGDROP, the rule with DROP stands first. Then nothing reaches LOG. Change the order."},{k:"if",cond:"noruleLike(web01, /-A INPUT.* -j LOGDROP/)",html:"The chain is there, but nobody goes to it. Add <code>-A INPUT -j LOGDROP</code>."},{k:"if",cond:"noreach(guest1, web01, 80)",html:"The guests cannot see the web page any more. The jump to LOGDROP stands too far up. It must be the last rule of INPUT."},{k:"if",cond:"klogLike(web01, /web01-drop/)",html:"The log works. Check that LOGDROP drops with a second rule, and that the limit is <code>5/min</code>."}],hints:["<code>-N LOGDROP</code> makes the chain. Then two rules with <code>-A LOGDROP</code>, and one with <code>-A INPUT -j LOGDROP</code>.","The first one: <code>-m limit --limit 5/min -j LOG --log-prefix &quot;web01-drop: &quot;</code>","<code>sudo iptables -N LOGDROP</code>, <code>sudo iptables -A LOGDROP -m limit --limit 5/min -j LOG --log-prefix &quot;web01-drop: &quot;</code>, <code>sudo iptables -A LOGDROP -j DROP</code>, <code>sudo iptables -A INPUT -j LOGDROP</code>","The task is done when the first line is in the log. If you are in a hurry: <code>nc -zv -w 1 web01 25</code> on <code>guest1</code>"],learnHtml:"<code>LOG</code> writes a line, and then goes on with the next rule. So logging and dropping are two rules. In a chain of your own, you can use the pair from everywhere. The limit protects your disk.",answer:{cmds:["sudo iptables -N LOGDROP",'sudo iptables -A LOGDROP -m limit --limit 5/min -j LOG --log-prefix "web01-drop: "',"sudo iptables -A LOGDROP -j DROP","sudo iptables -A INPUT -j LOGDROP","[guest1] nc -zv -w 1 web01 25"]},titleHtml:"Make a chain of your own with the name <code>LOGDROP</code>. Its first rule writes into the log, with the prefix <code>web01-drop: </code> and at most 5 lines per minute, the second one drops. At the end of INPUT, everything goes there"},{id:"knock",title:"Wait a moment, and read the log of the kernel. `10.20.30.66` knocks again and again. At which **port**?",detail:"`sudo journalctl -k`, `sudo dmesg` or `/var/log/syslog`. Look for `DPT=`",type:"answer_submitted",prompt:"Port number",accept:["3389","rdp"],see:{t:"Own chains and the log",id:"s-own-chains-and-the-log"},near:[{k:"ans",v:"25",html:"That was your own test from guest1. Look for the line with <code>SRC=10.20.30.66</code>."},{k:"ans",v:"/^[45]\\d{4}$/i",html:"That is the source port, <code>SPT</code>. It is a different one each time. You need <code>DPT</code>."}],hints:["<code>sudo journalctl -k | grep web01-drop</code>","Look for the line with <code>SRC=10.20.30.66</code>, and there for <code>DPT=</code>.","<code>DPT=3389</code>. The answer is <strong>3389</strong>"],learnHtml:"Now you see what has been going on all the time, unseen. The field <code>SRC</code> says who, and <code>DPT</code> says which door. Port 3389 is the remote desktop of Windows (module 11). A laptop that tries it on a Linux server is either infected or curious.",answer:{v:"3389"},titleHtml:"Wait a moment, and read the log of the kernel. <code>10.20.30.66</code> knocks again and again. At which <strong>port</strong>?",detailHtml:"<code>sudo journalctl -k</code>, <code>sudo dmesg</code> or <code>/var/log/syslog</code>. Look for <code>DPT=</code>"},{id:"block",title:"This laptop gets nothing any more, not even the web page. Forbid everything from `10.20.30.66`. The other guests keep the web page",type:"simulated_state",condition:"noreach(guest2, web01, 80) && noreach(guest2, web01) && reach(guest1, web01, 80)",see:{t:"First rule that fits",id:"s-first-rule-that-fits"},near:[{k:"cmd",re:"-A INPUT .*10\\.20\\.30\\.66",fl:"",html:"With <code>-A</code>, the rule stands at the end. The rule for port 80 has decided before. Use <code>-I INPUT 1</code>."},{k:"if",cond:"noreach(guest1, web01, 80)",html:"Now all guests are locked out. The source must be this one address, without a mask."},{k:"if",cond:"reach(guest2, web01, 80)",html:"guest2 still gets the page. Which rule comes first? <code>sudo iptables -L INPUT -n --line-numbers</code>"}],hints:["<code>-A</code> adds at the end. Which command puts a rule at the top?","<code>-I INPUT 1</code>, then the source and the target.","<code>sudo iptables -I INPUT 1 -s 10.20.30.66 -j DROP</code>"],learnHtml:"The rule for port 80 stands far up and allows everybody. If you add a new rule at the end, it is never reached. So this one must be the first.",answer:{cmds:["sudo iptables -I INPUT 1 -s 10.20.30.66 -j DROP","[guest2] curl -m 2 http://web01/"]},titleHtml:"This laptop gets nothing any more, not even the web page. Forbid everything from <code>10.20.30.66</code>. The other guests keep the web page"},{id:"six",title:"On `guest1`, try `nc -zv 2001:db8:8::20 22`. All your rules are for IPv4 only! Close the IPv6 side: policy `DROP`, and only `lo`, known connections, ICMPv6 and the ports 80 and 443 stay open",detail:"The same words as before, with `ip6tables`. The protocol is called `icmpv6`",type:"simulated_state",condition:"noreach(guest1, 2001:db8:8::20, 22) && reach(guest1, 2001:db8:8::20, 80) && reach(guest1, 2001:db8:8::20, 443) && policyis(web01, INPUT, DROP, 6)",see:{t:"IPv6 is a second firewall",id:"s-ipv6-is-a-second-firewall"},near:[{k:"if",cond:"policyis(web01, INPUT, DROP, 6) && !fwLike(web01, /-p ipv6-icmp/)",html:"Without ICMPv6, nobody finds this computer any more. Add <code>-p icmpv6 -j ACCEPT</code>."},{k:"if",cond:"policyis(web01, INPUT, DROP, 6) && noreach(guest1, 2001:db8:8::20, 80)",html:"The web page must stay open on IPv6, too: ports 80 and 443."},{k:"if",cond:"reach(guest1, 2001:db8:8::20, 22)",html:"SSH is still open on IPv6. <code>sudo ip6tables -L INPUT -n -v</code> shows your rules and the policy."},{k:"cmd",re:"ip6tables .*-p icmp ",fl:"",html:"For IPv6, the protocol is called <code>icmpv6</code>."}],hints:["<code>ip6tables</code> knows the same words. Without ICMPv6, computers do not find each other any more.","Four rules: <code>-i lo</code>, <code>--ctstate ESTABLISHED,RELATED</code>, <code>-p icmpv6</code>, and the ports 80 and 443. Then the policy.","<code>sudo ip6tables -A INPUT -p icmpv6 -j ACCEPT</code>, <code>sudo ip6tables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT</code>, and at the end <code>sudo ip6tables -P INPUT DROP</code>"],learnHtml:"Everything so far was for IPv4. <code>web01</code> also has an IPv6 address, and there every port is open. Attackers try both. The order is the same as before: first the rules, then the policy.",answer:{cmds:["sudo ip6tables -A INPUT -i lo -j ACCEPT","sudo ip6tables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT","sudo ip6tables -A INPUT -p icmpv6 -j ACCEPT","sudo ip6tables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT","sudo ip6tables -P INPUT DROP"]},titleHtml:"On <code>guest1</code>, try <code>nc -zv 2001:db8:8::20 22</code>. All your rules are for IPv4 only! Close the IPv6 side: policy <code>DROP</code>, and only <code>lo</code>, known connections, ICMPv6 and the ports 80 and 443 stay open",detailHtml:"The same words as before, with <code>ip6tables</code>. The protocol is called <code>icmpv6</code>"},{id:"save",title:"Save the rules, restart `web01`, and see if they are still there",detail:"`sudo netfilter-persistent save`, then `sudo reboot`",type:"simulated_state",condition:"rebooted(web01) && policyis(web01, INPUT, DROP) && reach(pc1, web01, 22) && noreach(guest1, web01, 22) && reach(guest1, web01, 80) && noreach(guest1, 2001:db8:8::20, 22)",see:{t:"Saving the rules",id:"s-saving-the-rules"},near:[{k:"cmd",re:"iptables-save$",fl:"",html:"This prints the rules, but writes no file. Either <code>sudo netfilter-persistent save</code>, or send the output to <code>/etc/iptables/rules.v4</code>."},{k:"if",cond:"rebooted(web01) && !policyis(web01, INPUT, DROP)",html:"After the restart, the rules are gone. Use Reset if you do not want to type them again. Save first, then restart."},{k:"if",cond:"rebooted(web01) && reach(guest1, 2001:db8:8::20, 22)",html:"The rules for IPv6 did not survive. They belong into <code>/etc/iptables/rules.v6</code>. <code>netfilter-persistent save</code> writes both files."}],hints:["One command writes both files, for IPv4 and IPv6.","<code>sudo netfilter-persistent save</code>, then <code>sudo reboot</code>","Look afterwards: <code>sudo iptables -L -n -v</code> and <code>sudo ip6tables -L -n -v</code>"],learnHtml:"The kernel forgets all rules at a restart. Many servers have lost their firewall in this way, unnoticed, after an update at night. So test the restart yourself, while you are watching.",answer:{cmds:["sudo netfilter-persistent save","sudo reboot","sudo iptables -L INPUT -n"]},titleHtml:"Save the rules, restart <code>web01</code>, and see if they are still there",detailHtml:"<code>sudo netfilter-persistent save</code>, then <code>sudo reboot</code>"}],flags:[],quiz:[{id:"q1",prompt:"A packet travels through web01's router to another computer. Which chain of the router decides?",options:["All three, one after the other","OUTPUT","INPUT","FORWARD"],correct:3,explanation:"INPUT is only for packets to the router itself, OUTPUT for packets that its own programs send. What only passes through meets FORWARD.",promptHtml:"A packet travels through web01&#39;s router to another computer. Which chain of the router decides?",optionsHtml:["All three, one after the other","OUTPUT","INPUT","FORWARD"],explHtml:"INPUT is only for packets to the router itself, OUTPUT for packets that its own programs send. What only passes through meets FORWARD."},{id:"q2",prompt:"Rule 1 drops everything from 10.20.30.0/24. Rule 2 allows port 80 for everybody. What does a guest get?",options:["The web page, because the last rule wins","The web page, because rule 2 is more exact","Nothing, the first rule that fits decides","An error message from the web server"],correct:2,explanation:"The rules are read from top to bottom. As soon as one with ACCEPT, DROP or REJECT fits, the search is over.",promptHtml:"Rule 1 drops everything from 10.20.30.0/24. Rule 2 allows port 80 for everybody. What does a guest get?",optionsHtml:["The web page, because the last rule wins","The web page, because rule 2 is more exact","Nothing, the first rule that fits decides","An error message from the web server"],explHtml:"The rules are read from top to bottom. As soon as one with ACCEPT, DROP or REJECT fits, the search is over."},{id:"q3",prompt:"Why must the rule for ESTABLISHED stand in the chain INPUT of a server that also fetches updates?",options:["Answers to its own requests come in there","It makes the updates smaller","Otherwise the counters of the chain stay at zero","iptables does not start without it"],correct:0,explanation:"The request goes out, but the answer is a packet that comes in. Without this rule, the policy DROP would throw it away.",promptHtml:"Why must the rule for ESTABLISHED stand in the chain INPUT of a server that also fetches updates?",optionsHtml:["Answers to its own requests come in there","It makes the updates smaller","Otherwise the counters of the chain stay at zero","iptables does not start without it"],explHtml:"The request goes out, but the answer is a packet that comes in. Without this rule, the policy DROP would throw it away."},{id:"q4",prompt:"What does a port scanner see at a port with DROP?",options:["The name of the firewall product","A reset packet, at once","Nothing, so it reports filtered","An ICMP message with the rule number"],correct:2,explanation:"DROP is silent. REJECT answers, so the other side knows at once that there is no way.",promptHtml:"What does a port scanner see at a port with DROP?",optionsHtml:["The name of the firewall product","A reset packet, at once","Nothing, so it reports filtered","An ICMP message with the rule number"],explHtml:"DROP is silent. REJECT answers, so the other side knows at once that there is no way."},{id:"q5",prompt:"You set `iptables -P INPUT DROP` over SSH, on a server without any rules. What happens?",options:["You lose the connection and cannot come back","iptables asks you first","Nothing, a policy counts only after a restart","Only new connections are forbidden, yours goes on"],correct:0,explanation:"Without a rule for known connections, even the packets of your own session are dropped. First the rules, then the policy.",promptHtml:"You set <code>iptables -P INPUT DROP</code> over SSH, on a server without any rules. What happens?",optionsHtml:["You lose the connection and cannot come back","iptables asks you first","Nothing, a policy counts only after a restart","Only new connections are forbidden, yours goes on"],explHtml:"Without a rule for known connections, even the packets of your own session are dropped. First the rules, then the policy."},{id:"q6",prompt:"`iptables -F` deletes all rules. The policy of INPUT was DROP. What is the result?",options:["The old rules are only switched off","Everything is open again","Nothing gets in any more","The rules come back after a minute"],correct:2,explanation:"Flush deletes the rules, not the policy. With DROP and no rules, nothing gets in. Set the policy to ACCEPT first, if you want to start again.",promptHtml:"<code>iptables -F</code> deletes all rules. The policy of INPUT was DROP. What is the result?",optionsHtml:["The old rules are only switched off","Everything is open again","Nothing gets in any more","The rules come back after a minute"],explHtml:"Flush deletes the rules, not the policy. With DROP and no rules, nothing gets in. Set the policy to ACCEPT first, if you want to start again."}],groups:[{title:"What is there?",checks:["look","leftover","remove"]},{title:"The way in",checks:["base","ssh","web","ping"]},{title:"Everything else is forbidden",checks:["policy","reject","log","knock"]},{title:"Finer work",checks:["block","six","save"]}],walk:`<ol>
<li><code>sudo iptables -L -n -v</code>: the word behind <code>policy</code></li>
<li>The same list: look behind <code>dpt:</code></li>
<li><code>sudo iptables -D INPUT 1</code></li>
<li><code>sudo iptables -A INPUT -i lo -j ACCEPT</code> and the rule for ESTABLISHED,RELATED</li>
<li><code>sudo iptables -A INPUT -s 10.20.4.0/24 -p tcp --dport 22 -j ACCEPT</code></li>
<li><code>sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT</code></li>
<li><code>sudo iptables -A INPUT -p icmp --icmp-type echo-request -j ACCEPT</code></li>
<li><code>sudo iptables -P INPUT DROP</code></li>
<li><code>sudo iptables -A INPUT -s 10.20.4.0/24 -p tcp -j REJECT --reject-with tcp-reset</code></li>
<li><code>-N LOGDROP</code>, two rules in it, and <code>-A INPUT -j LOGDROP</code></li>
<li><code>sudo journalctl -k</code>: the number behind <code>DPT=</code></li>
<li><code>sudo iptables -I INPUT 1 -s 10.20.30.66 -j DROP</code></li>
<li>The same rules with <code>ip6tables</code>, plus <code>-p icmpv6</code>, then the policy</li>
<li><code>sudo netfilter-persistent save</code>, <code>sudo reboot</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which way a packet takes through Linux, and where a rule can stop it</li>
<li>To write, order, change and delete rules</li>
<li>To forbid everything that is not allowed, without locking yourself out</li>
<li>To see in the log what was dropped</li>
<li>To save the rules, and to do the same for IPv6</li>
</ul>
<h2 id="s-tables-and-chains">Tables and chains</h2>
<p>The packet filter is part of the Linux kernel. It is called <strong>netfilter</strong>. <code>iptables</code> is the program with which you give it rules.</p>
<p>Rules stand in <strong>chains</strong>. A chain is a list that is read from top to bottom. The kernel has five of them, at five points on the way of a packet:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Chain</th>
<th>Which packets?</th>
</tr>
</thead>
<tbody><tr>
<td><code>PREROUTING</code></td>
<td>everything that comes in, before Linux decides where it goes</td>
</tr>
<tr>
<td><code>INPUT</code></td>
<td>packets for this computer itself</td>
</tr>
<tr>
<td><code>FORWARD</code></td>
<td>packets that only pass through, on a router or firewall</td>
</tr>
<tr>
<td><code>OUTPUT</code></td>
<td>packets that programs on this computer send</td>
</tr>
<tr>
<td><code>POSTROUTING</code></td>
<td>everything that goes out, at the very end</td>
</tr>
</tbody></table></div>
<p>So a packet for a program on this server meets <code>PREROUTING</code> and <code>INPUT</code>. A packet that passes through meets <code>PREROUTING</code>, <code>FORWARD</code> and <code>POSTROUTING</code>, but never <code>INPUT</code>. This is the most common mistake: a rule in the wrong chain does nothing.</p>
<p>A <strong>table</strong> is a group of chains for one job:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Table</th>
<th>Job</th>
<th>Chains</th>
</tr>
</thead>
<tbody><tr>
<td><code>filter</code></td>
<td>allow and forbid. The table without <code>-t</code></td>
<td>INPUT, FORWARD, OUTPUT</td>
</tr>
<tr>
<td><code>nat</code></td>
<td>change addresses and ports (lab 8)</td>
<td>PREROUTING, INPUT, OUTPUT, POSTROUTING</td>
</tr>
<tr>
<td><code>mangle</code></td>
<td>change other fields, set marks</td>
<td>all five</td>
</tr>
<tr>
<td><code>raw</code></td>
<td>before the connection table, for exceptions</td>
<td>PREROUTING, OUTPUT</td>
</tr>
</tbody></table></div>
<p>Always read rules with numbers and counters:</p>
<pre><code>$ sudo iptables -L -n -v --line-numbers
Chain INPUT (policy DROP 14 packets, 728 bytes)
num   pkts bytes target     prot opt in     out     source               destination
1       12  1204 ACCEPT     0    --  lo     *       0.0.0.0/0            0.0.0.0/0
2      418 51830 ACCEPT     0    --  *      *       0.0.0.0/0            0.0.0.0/0            ctstate RELATED,ESTABLISHED
3        3   156 ACCEPT     6    --  *      *       10.20.4.0/24         0.0.0.0/0            tcp dpt:22
</code></pre>
<p><code>-n</code> shows numbers and is fast. Without <code>-v</code> you do not see the cards, and rule 1 looks as if it allowed everything to everybody. <code>sudo iptables -S</code> prints the same rules as commands. Protocol 0 means all, 6 is TCP, 17 is UDP, 1 is ICMP.</p>
<h2 id="s-writing-a-rule">Writing a rule</h2>
<pre><code>iptables -A INPUT -s 10.20.4.0/24 -p tcp --dport 22 -j ACCEPT
         ───┬────  ──────────────┬──────────────────  ───┬────
        where to put it        match                  target
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>-A INPUT ...</code></td>
<td>append: add the rule at the end</td>
</tr>
<tr>
<td><code>-I INPUT 1 ...</code></td>
<td>insert it as rule 1, at the top</td>
</tr>
<tr>
<td><code>-R INPUT 3 ...</code></td>
<td>replace rule 3</td>
</tr>
<tr>
<td><code>-D INPUT 3</code></td>
<td>delete rule 3. The others move up!</td>
</tr>
<tr>
<td><code>-D INPUT -s ... -j ACCEPT</code></td>
<td>delete the rule with exactly these words</td>
</tr>
<tr>
<td><code>-F INPUT</code></td>
<td>flush: delete all rules of the chain</td>
</tr>
<tr>
<td><code>-P INPUT DROP</code></td>
<td>the policy</td>
</tr>
<tr>
<td><code>-Z</code></td>
<td>set the counters to zero</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Match</th>
<th>Fits</th>
</tr>
</thead>
<tbody><tr>
<td><code>-p tcp</code>, <code>-p udp</code>, <code>-p icmp</code></td>
<td>the protocol</td>
</tr>
<tr>
<td><code>--dport 22</code>, <code>--sport 53</code></td>
<td>destination or source port, only after <code>-p tcp</code> or <code>-p udp</code></td>
</tr>
<tr>
<td><code>--dport 6000:6010</code></td>
<td>a range</td>
</tr>
<tr>
<td><code>-m multiport --dports 80,443</code></td>
<td>several ports in one rule</td>
</tr>
<tr>
<td><code>-s 10.20.4.0/24</code>, <code>-d 10.20.8.20</code></td>
<td>source and destination address</td>
</tr>
<tr>
<td><code>-i eth0</code>, <code>-o eth1</code></td>
<td>the card where the packet comes in or goes out</td>
</tr>
<tr>
<td><code>-p icmp --icmp-type echo-request</code></td>
<td>the question of <code>ping</code></td>
</tr>
<tr>
<td><code>-m conntrack --ctstate NEW</code></td>
<td>the state of the connection</td>
</tr>
<tr>
<td><code>-m limit --limit 5/min</code></td>
<td>only so often</td>
</tr>
<tr>
<td><code>-m comment --comment &quot;why&quot;</code></td>
<td>a note for the next person</td>
</tr>
<tr>
<td><code>!</code> in front</td>
<td>the opposite: <code>! -i eth0</code></td>
</tr>
</tbody></table></div>
<p>All matches of a rule must fit. &quot;Or&quot; needs two rules.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Target</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td><code>ACCEPT</code></td>
<td>the packet may go on</td>
</tr>
<tr>
<td><code>DROP</code></td>
<td>it disappears without a word</td>
</tr>
<tr>
<td><code>REJECT</code></td>
<td>it is refused, and the sender is told</td>
</tr>
<tr>
<td><code>LOG</code></td>
<td>a line in the log, then <strong>the next rule</strong></td>
</tr>
<tr>
<td><code>RETURN</code></td>
<td>back to the chain from which it came</td>
</tr>
<tr>
<td>your own chain</td>
<td>go on reading there</td>
</tr>
</tbody></table></div>
<h2 id="s-the-first-two-rules">The first two rules</h2>
<pre><code>iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
</code></pre>
<p><code>lo</code> is the computer talking to itself. Many programs need that.</p>
<p>The second rule is the heart of a modern firewall. Linux remembers all connections (<strong>connection tracking</strong>, lab 7). <code>ESTABLISHED</code> is a packet of a connection in which both sides have already spoken. <code>RELATED</code> is something new that belongs to a known connection, such as an ICMP error message. With this rule, you only have to write down who may <strong>begin</strong> a conversation. All answers pass by themselves. It stands near the top, because nearly all packets fit it.</p>
<h2 id="s-first-rule-that-fits">First rule that fits</h2>
<p>The rules are read in order, and the first one with ACCEPT, DROP or REJECT decides. So:</p>
<ul>
<li>Exceptions stand before the general rule.</li>
<li><code>-A</code> puts a new rule at the end. If a rule above already decides, yours is never reached. Then you need <code>-I</code>.</li>
<li>A rule with a counter that stays at 0 is either not needed, or something above it takes its packets.</li>
</ul>
<p>If no rule fits, the <strong>policy</strong> decides. There are two styles:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Style</th>
<th>Policy</th>
<th>Rules say</th>
</tr>
</thead>
<tbody><tr>
<td>allow list, default deny</td>
<td>DROP</td>
<td>what is allowed</td>
</tr>
<tr>
<td>block list, default allow</td>
<td>ACCEPT</td>
<td>what is forbidden</td>
</tr>
</tbody></table></div>
<p>Only the first one is safe, because you cannot know every bad thing in advance. What you forgot is closed, somebody calls you, and you open it. With the second style, what you forgot is open, and nobody calls.</p>
<p><strong>The order of work over SSH:</strong> first the rule for known connections, then the rule for SSH, then test it, and only then the policy. In the other order you cut off your own session. People who work far away from the server also use <code>iptables-apply</code> (not in this lab): it loads new rules, asks &quot;can you still reach me?&quot;, and goes back to the old ones if nobody answers.</p>
<h2 id="s-drop-or-reject">DROP or REJECT</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th><code>DROP</code></th>
<th><code>REJECT</code></th>
</tr>
</thead>
<tbody><tr>
<td>The other side sees</td>
<td>nothing, and waits until its time is up</td>
<td>an answer at once</td>
</tr>
<tr>
<td><code>nc</code> says</td>
<td>timed out</td>
<td>connection refused</td>
</tr>
<tr>
<td>A port scan says</td>
<td>filtered</td>
<td>closed, or filtered</td>
</tr>
<tr>
<td>Good for</td>
<td>the internet</td>
<td>your own network</td>
</tr>
</tbody></table></div>
<p>Inside a company, REJECT saves everybody time: the program reports the error at once. For TCP, <code>--reject-with tcp-reset</code> is the most natural answer, because a closed port answers in the same way. Without this option, the sender gets an ICMP message &quot;port unreachable&quot;.</p>
<h2 id="s-own-chains-and-the-log">Own chains and the log</h2>
<p><code>LOG</code> is a target, too, but it does not end the way of the packet. So you need two rules, and it is handy to put them into a chain of your own:</p>
<pre><code>iptables -N LOGDROP
iptables -A LOGDROP -m limit --limit 5/min -j LOG --log-prefix &quot;web01-drop: &quot;
iptables -A LOGDROP -j DROP
iptables -A INPUT -j LOGDROP
</code></pre>
<p><code>-j LOGDROP</code> jumps there. Without the limit, somebody could fill your disk with packets. The space at the end of the prefix belongs there, or it sticks to the next word.</p>
<p>The lines are messages of the kernel. Read them with <code>sudo journalctl -k</code>, <code>sudo dmesg</code>, or in <code>/var/log/syslog</code>:</p>
<pre><code>web01-drop: IN=eth0 OUT= MAC=... SRC=10.20.30.66 DST=10.20.8.20 LEN=60 ... PROTO=TCP SPT=41044 DPT=3389 ... SYN
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>IN</code>, <code>OUT</code></td>
<td>the card. An empty <code>OUT</code> means: for this computer</td>
</tr>
<tr>
<td><code>SRC</code>, <code>DST</code></td>
<td>from, to</td>
</tr>
<tr>
<td><code>SPT</code>, <code>DPT</code></td>
<td>source port, destination port</td>
</tr>
<tr>
<td><code>SYN</code></td>
<td>the first packet of a TCP connection</td>
</tr>
</tbody></table></div>
<h2 id="s-ipv6-is-a-second-firewall">IPv6 is a second firewall</h2>
<p><code>iptables</code> looks <strong>only at IPv4</strong>. For IPv6 there is <code>ip6tables</code>, with the same words and its own chains. A server with a perfect IPv4 firewall and an open IPv6 side is a common finding in security tests.</p>
<p>One thing is different. IPv6 needs ICMPv6 for its daily work: it replaces ARP, and it finds routers. So always allow <code>-p icmpv6</code>, or IPv6 stops working after a short time.</p>
<pre><code>ip6tables -A INPUT -i lo -j ACCEPT
ip6tables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
ip6tables -A INPUT -p icmpv6 -j ACCEPT
</code></pre>
<h2 id="s-saving-the-rules">Saving the rules</h2>
<p>Rules live in the memory of the kernel. After a restart they are gone. On Ubuntu and Debian, the package <code>iptables-persistent</code> keeps them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo netfilter-persistent save</code></td>
<td>writes <code>/etc/iptables/rules.v4</code> and <code>rules.v6</code></td>
</tr>
<tr>
<td><code>sudo iptables-save &gt; backup.txt</code></td>
<td>prints all rules, for a copy</td>
</tr>
<tr>
<td><code>sudo iptables-restore &lt; backup.txt</code></td>
<td>loads a file, all rules at once or none</td>
</tr>
</tbody></table></div>
<p>Make a copy before each change. Loading a whole file is also safer than fifty single commands: there is no moment with half a firewall.</p>
<p>Two more facts for real life. Today <code>iptables</code> on most systems is only a different front door to <strong>nftables</strong> (lab 4), which is why <code>iptables -V</code> says <code>nf_tables</code>. And if a server runs <code>ufw</code>, <code>firewalld</code> or Docker, these programs write rules, too. Decide for one tool, and do not mix them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man8/iptables.8.html" target="_blank" rel="noopener noreferrer">iptables(8), the manual</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/iptables-extensions.8.html" target="_blank" rel="noopener noreferrer">iptables-extensions(8): all matches and targets</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-41: Guidelines on Firewalls and Firewall Policy</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"04-nftables",title:"nftables: the successor",summary:"The small firewall between office, guests and servers still runs on old iptables rules. Move it to nftables, with sets that grow while they work, a map that sorts the traffic, and one file that is loaded as a whole.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["nftables","nft","sets","maps","verdict map","timeout","migration","atomic load"],objectives:["Read the language of nft","Translate rules from iptables","Build tables and chains with a hook and a priority","Use sets and maps instead of long lists of rules","Check and load a file as one transaction"],standards:{nist:["SP 800-41"],cis:["Control 4","Control 13"],mitre_attack:["M1037"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","pc1","pc2","guest1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Time for nftables",body:"Martin: fw2 stands between the office, the guests and the servers. Its rules are ten years old and written for iptables. Please build it anew with nft, step by step. At night nobody is working, so nothing can go wrong.",icon:"fwwall"},files:[{path:"/home/learner/plan.txt",content:`Firewall fw2
============
eth0  10.20.4.1    office,  10.20.4.0/24     pc1 .21, pc2 .22
eth1  10.20.30.1   guests,  10.20.30.0/24    guest1 .15, guest2 .66
eth2  10.20.8.1    servers, 10.20.8.0/24     web01 .20, db01 .30

office -> servers   80 and 443
admins -> servers   22, and 5432 on db01
guests -> servers   only 80 and 443
all others          forbidden
`},{path:"/home/learner/martin.nft",content:`# my first try, Martin
flush ruleset

table inet filter {
	set admins {
		type ipv4_addr
		elements = { 10.20.4.21 }
	}

	chain forward {
		type filter hook forward priority filter; policy drop;
		ct state established,related accept
		ip saddr @admins tcp dport 22 accept
		iifname "eth0" tcp dport { 80, 443 } acept
	}
}
`}],world:{admin:!0},stopped:["harbour-sync","nginx"],net:{me:"fw2",title:"The small firewall fw2",about:"Three networks meet at fw2. Everything between them goes through its chain forward.",lock:!0,ports:!0,protocols:!0,devices:{pc1:{type:"pc",at:[80,70],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.8.20",db01:"10.20.8.30"}},pc2:{type:"pc",at:[80,170],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{web01:"10.20.8.20",db01:"10.20.8.30"}},sw1:{type:"switch",at:[210,120]},guest1:{type:"laptop",at:[80,280],ip:"10.20.30.15/24",gw:"10.20.30.1",info:"A visitor",hosts:{web01:"10.20.8.20",db01:"10.20.8.30"}},guest2:{type:"laptop",at:[80,380],ip:"10.20.30.66/24",gw:"10.20.30.1",info:"Another visitor"},sw3:{type:"switch",at:[210,330]},fw2:{type:"firewall",os:"linux",at:[350,220],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.30.1/24"},eth2:{ip:"10.20.8.1/24"}},hosts:{web01:"10.20.8.20",db01:"10.20.8.30"},services:{ssh:{run:"sshd"}},info:"The firewall. You sit at its console",nf:{rules:`*filter
:INPUT ACCEPT [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
-A FORWARD -m state --state RELATED,ESTABLISHED -j ACCEPT
-A FORWARD -s 10.20.4.0/24 -d 10.20.8.0/24 -p tcp -m multiport --dports 80,443 -j ACCEPT
-A FORWARD -s 10.20.30.0/24 -d 10.20.8.0/24 -p tcp -m multiport --dports 80,443 -j ACCEPT
-A FORWARD -s 10.20.4.21/32 -d 10.20.8.0/24 -p tcp -m tcp --dport 22 -j ACCEPT
-A FORWARD -s 10.20.4.21/32 -d 10.20.8.30/32 -p tcp -m tcp --dport 5432 -j ACCEPT
-A FORWARD -s 10.20.4.8/32 -d 10.20.8.30/32 -p tcp -m tcp --dport 5432 -j ACCEPT
-A FORWARD -s 10.20.4.11/32 -d 10.20.8.30/32 -p tcp -m tcp --dport 5432 -j ACCEPT
COMMIT
`,enabled:[]}},sw2:{type:"switch",at:[480,220]},web01:{type:"server",at:[610,130],ip:"10.20.8.20/24",gw:"10.20.8.1",info:"The web server",services:{http:{body:`Harbourline timetable
`},https:{body:`Harbourline timetable
`},ssh:!0}},db01:{type:"server",at:[610,310],ip:"10.20.8.30/24",gw:"10.20.8.1",info:"The database server",services:{"5432":{name:"postgres"},ssh:!0}}},cables:["pc1 sw1","pc2 sw1","sw1 fw2:eth0","guest1 sw3","guest2 sw3","sw3 fw2:eth1","fw2:eth2 sw2","web01 sw2","db01 sw2"]}},checks:[{id:"seen",title:"Look at the active rules with `nft`. A warning says who manages the table `ip filter`. Which program is it?",detail:"`sudo nft list ruleset`",type:"answer_submitted",prompt:"Name of the program",accept:["iptables-nft","iptables"],see:{t:"One program instead of four",id:"s-one-program-instead-of-four"},near:[{k:"cmd",re:"^nft ",fl:"",html:"Without <code>sudo</code>, nft may not read the rules."}],hints:["<code>sudo nft list ruleset</code>. The password is <code>shellschool</code>.","Read the line that begins with <code># Warning</code>.","The table is managed by <strong>iptables-nft</strong>"],learnHtml:"The kernel knows only one packet filter. Both programs write into it, and <code>nft</code> can show the rules of the other one. The first line is a warning for people who would like to mix them.",answer:{v:"iptables-nft"},titleHtml:"Look at the active rules with <code>nft</code>. A warning says who manages the table <code>ip filter</code>. Which program is it?",detailHtml:"<code>sudo nft list ruleset</code>"},{id:"multi",title:"Let the computer translate: how does nft write `-m multiport --dports 80,443`?",detail:"`iptables-translate -A FORWARD -p tcp -m multiport --dports 80,443 -j ACCEPT`",type:"answer_submitted",prompt:"The part from tcp to the closing brace",accept:["tcp dport { 80, 443 }","/^(ip protocol tcp )?tcp dport \\{ ?80, ?443 ?\\}$/i"],see:{t:"One program instead of four",id:"s-one-program-instead-of-four"},near:[{k:"ans",v:"counter accept",html:"That is the end of the rule. Which words stand for the ports?"},{k:"ans",v:"dport",html:"Take the whole part, from <code>tcp</code> to the brace at the end."}],hints:["Type the command from the task. It works without sudo.","In nft, lists stand in braces.","The part is <strong>tcp dport { 80, 443 }</strong>"],learnHtml:"<code>iptables-translate</code> changes nothing. It only shows how nft would write the same rule. This is a good dictionary while you learn.",answer:{v:"tcp dport { 80, 443 }"},titleHtml:"Let the computer translate: how does nft write <code>-m multiport --dports 80,443</code>?",detailHtml:"<code>iptables-translate -A FORWARD -p tcp -m multiport --dports 80,443 -j ACCEPT</code>"},{id:"flush",title:"Clear the table: remove the whole old ruleset",type:"simulated_state",condition:"noruleLike(fw2, /-A FORWARD/) && noruleLike(fw2, /\\*filter/)",see:{t:"One program instead of four",id:"s-one-program-instead-of-four"},near:[{k:"cmd",re:"iptables -F",fl:"",html:"This deletes the rules, but the old tables stay. <code>nft flush ruleset</code> removes everything."}],hints:["One command of <code>nft</code> deletes all tables of all families.","The word for it is <code>flush</code>.","<code>sudo nft flush ruleset</code>"],learnHtml:"Everything goes through at this moment, because without rules Linux lets all packets pass. At night, in a maintenance window, this is acceptable. By day you would load a finished file, which replaces everything in one step.",answer:{cmds:["sudo nft flush ruleset"]},titleHtml:"Clear the table: remove the whole old ruleset"},{id:"chain",title:"Make a new table `inet filter`, and in it a chain `forward` at the hook `forward`, with priority 0. For now, its policy stays `accept`",type:"simulated_state",condition:"fwLike(fw2, /table inet filter \\{[\\s\\S]*chain forward \\{\\n\\s+type filter hook forward priority filter;/)",see:{t:"Tables, chains and hooks",id:"s-tables-chains-and-hooks"},near:[{k:"cmd",re:"add chain [^']*\\{",fl:"",html:"The shell reads the semicolon as the end of the command. Put the block with the braces in single quotes."},{k:"if",cond:"fwLike(fw2, /table ip filter/)",html:"Your table has the family <code>ip</code>, so it sees only IPv4. Delete it with <code>sudo nft delete table ip filter</code>, and write <code>inet</code>."},{k:"if",cond:"fwLike(fw2, /chain forward \\{\\n\\s+\\}/)",html:"The chain exists, but it has no hook. So no packet comes by. Delete it, and make it again with the block in braces."},{k:"prog",name:"nft"}],hints:["First the table: <code>sudo nft add table inet filter</code>","Then <code>add chain inet filter forward</code>, and the block in braces.","<code>sudo nft add chain inet filter forward &#39;{ type filter hook forward priority 0; policy accept; }&#39;</code>"],learnHtml:"In nftables, nothing exists until you make it. <code>inet</code> sees IPv4 and IPv6. The line with <code>type</code>, <code>hook</code> and <code>priority</code> connects your chain with the way of the packets. The shell must not touch the braces and semicolons, so they stand in single quotes.",answer:{cmds:["sudo nft add table inet filter","sudo nft add chain inet filter forward '{ type filter hook forward priority 0; policy accept; }'"]},titleHtml:"Make a new table <code>inet filter</code>, and in it a chain <code>forward</code> at the hook <code>forward</code>, with priority 0. For now, its policy stays <code>accept</code>"},{id:"state",title:"The first rule: packets of `established` and `related` connections are accepted, `invalid` ones are dropped",detail:"One rule with a **verdict map** can do both",type:"simulated_state",condition:"fwLike(fw2, /ct state (vmap \\{[^}]*established : accept, related : accept|established,related (counter .*)?accept|\\{ established, related \\} (counter .*)?accept)/) && fwLike(fw2, /ct state (vmap \\{ invalid : drop|invalid (counter .*)?drop)/)",see:{t:"Tables, chains and hooks",id:"s-tables-chains-and-hooks"},near:[{k:"if",cond:"fwLike(fw2, /ct state (established,related|vmap)/) && noruleLike(fw2, /invalid/)",html:"Good. Now the packets that belong to nothing: <code>ct state invalid drop</code>."},{k:"cmd",re:"vmap \\{",fl:"",html:"The shell would read the braces. Put them in single quotes."}],hints:["The rule goes to <code>inet filter forward</code>, and begins with <code>ct state vmap</code>.","In the braces stand pairs: <code>established : accept</code>, and so on.","<code>sudo nft add rule inet filter forward ct state vmap &#39;{ established : accept, related : accept, invalid : drop }&#39;</code>"],learnHtml:"As in iptables, one early rule lets all answers pass. A verdict map shows its strength here: three states, three verdicts, one line.",answer:{cmds:["sudo nft add rule inet filter forward ct state vmap '{ established : accept, related : accept, invalid : drop }'"]},titleHtml:"The first rule: packets of <code>established</code> and <code>related</code> connections are accepted, <code>invalid</code> ones are dropped",detailHtml:"One rule with a <strong>verdict map</strong> can do both"},{id:"office",after:"state",title:"Computers behind `eth0` may reach the ports 80 and 443. Then set the policy to `drop`",detail:"Use `iifname` and a set in braces",type:"simulated_state",condition:"policyis(fw2, forward, drop) && reach(pc2, web01, 80) && reach(pc2, web01, 443) && noreach(pc2, web01, 22) && noreach(guest1, web01, 22)",see:{t:"Sets and maps",id:"s-sets-and-maps"},near:[{k:"if",cond:"policyis(fw2, forward, drop) && noreach(pc2, web01, 80)",html:"The policy is closed, but Paige does not reach the web page. Is there a rule for <code>eth0</code> with port 80?"},{k:"if",cond:"!policyis(fw2, forward, drop) && fwLike(fw2, /dport \\{ 80, 443 \\} accept/)",html:"The rule is right. Now close the rest: <code>sudo nft add chain inet filter forward &#39;{ policy drop; }&#39;</code>"},{k:"if",cond:"policyis(fw2, forward, drop) && noreach(pc2, web01, 443)",html:"Port 80 works, port 443 is missing in the set."},{k:"if",cond:'fwLike(fw2, /oifname "eth0"/)',html:"<code>oifname</code> is where the packet goes out. From the office, it comes in: <code>iifname</code>."}],hints:["The rule: <code>iifname &quot;eth0&quot; tcp dport { 80, 443 } accept</code>","The policy: <code>sudo nft add chain inet filter forward &#39;{ policy drop; }&#39;</code>","<code>sudo nft add rule inet filter forward iifname &quot;eth0&quot; tcp dport &#39;{ 80, 443 }&#39; accept</code>, and then the line with the policy"],learnHtml:"Until now, the rule before was enough for the policy to become dangerous or safe. First open what is needed, then close the rest. An existing chain gets a new policy if you &quot;add&quot; it once more, with only this line in the block.",answer:{cmds:[`sudo nft add rule inet filter forward iifname "eth0" tcp dport '{ 80, 443 }' accept`,"sudo nft add chain inet filter forward '{ policy drop; }'","[pc2] curl http://web01/"]},titleHtml:"Computers behind <code>eth0</code> may reach the ports 80 and 443. Then set the policy to <code>drop</code>",detailHtml:"Use <code>iifname</code> and a set in braces"},{id:"admins",title:"Make a **named set** `admins` of the type `ipv4_addr` with the address `10.20.4.21`. Only addresses in this set may use SSH, port 22",type:"simulated_state",condition:"fwLike(fw2, /set admins \\{[^}]*type ipv4_addr/) && fwLike(fw2, /ip saddr @admins/) && reach(pc1, web01, 22) && noreach(pc2, web01, 22)",see:{t:"Sets and maps",id:"s-sets-and-maps"},near:[{k:"if",cond:"fwLike(fw2, /set admins/) && fwLike(fw2, /ip saddr 10\\.20\\.4\\.21/)",html:"The set exists, but your rule names the address itself. Write <code>ip saddr @admins</code>."},{k:"if",cond:"fwLike(fw2, /ip saddr @admins/) && noreach(pc1, web01, 22)",html:"The rule asks the set, but the set is empty, or your address is not in it. <code>sudo nft list set inet filter admins</code>"},{k:"if",cond:"fwLike(fw2, /set admins/)",html:"The set is there. Now fill it, and use it in a rule with <code>ip saddr @admins</code>."}],hints:["Three steps: <code>add set</code>, <code>add element</code>, <code>add rule</code>.","The set: <code>sudo nft add set inet filter admins &#39;{ type ipv4_addr; }&#39;</code>","<code>sudo nft add element inet filter admins &#39;{ 10.20.4.21 }&#39;</code>, then <code>sudo nft add rule inet filter forward ip saddr @admins tcp dport 22 accept</code>"],learnHtml:"In the old rules, every admin had lines of his own. Now there is one list with a name. The <code>@</code> in a rule means: look it up in this set.",answer:{cmds:["sudo nft add set inet filter admins '{ type ipv4_addr; }'","sudo nft add element inet filter admins '{ 10.20.4.21 }'","sudo nft add rule inet filter forward ip saddr @admins tcp dport 22 accept"]},titleHtml:"Make a <strong>named set</strong> <code>admins</code> of the type <code>ipv4_addr</code> with the address <code>10.20.4.21</code>. Only addresses in this set may use SSH, port 22"},{id:"db",after:"admins",title:"The admins may also reach the database: port 5432, but only on `db01` (`10.20.8.30`)",type:"simulated_state",condition:"reach(pc1, db01, 5432) && noreach(pc2, db01, 5432) && noreach(guest1, db01, 5432)",see:{t:"Sets and maps",id:"s-sets-and-maps"},near:[{k:"if",cond:"reach(pc2, db01, 5432)",html:"Now everybody in the office gets to the database. <code>ip saddr @admins</code> is missing in the rule."}],hints:["You need <code>ip saddr @admins</code>, <code>ip daddr</code> and <code>tcp dport</code>.","The address of db01 is <code>10.20.8.30</code>.","<code>sudo nft add rule inet filter forward ip saddr @admins ip daddr 10.20.8.30 tcp dport 5432 accept</code>"],learnHtml:"The same set again, in another rule. This is the second advantage of names. A rule can have as many conditions as you like, and all of them must fit.",answer:{cmds:["sudo nft add rule inet filter forward ip saddr @admins ip daddr 10.20.8.30 tcp dport 5432 accept"]},titleHtml:"The admins may also reach the database: port 5432, but only on <code>db01</code> (<code>10.20.8.30</code>)"},{id:"element",title:"Paige (`10.20.4.22`) becomes an admin. Change only the set, not the rules",type:"simulated_state",condition:"reach(pc2, db01, 5432) && reach(pc2, web01, 22) && reach(pc1, db01, 5432) && fwLike(fw2, /set admins \\{[^}]*elements = \\{[^}]*10\\.20\\.4\\.22/)",see:{t:"Sets and maps",id:"s-sets-and-maps"},near:[{k:"cmd",re:"add rule",fl:"",html:"It works without a new rule. Put the address into the set <code>admins</code>."},{k:"if",cond:"reach(pc2, db01, 5432)",html:"Paige gets through, but her address is not in the set. Remove the extra rule, and use <code>add element</code>."}],hints:["<code>add element</code>, as before.","<code>sudo nft add element inet filter admins &#39;{ 10.20.4.22 }&#39;</code>"],learnHtml:"This is the moment for which the set was made. No rule is touched, no order can go wrong, and the change counts at once.",answer:{cmds:["sudo nft add element inet filter admins '{ 10.20.4.22 }'"]},titleHtml:"Paige (<code>10.20.4.22</code>) becomes an admin. Change only the set, not the rules"},{id:"guests",title:"Make a chain `guests` without a hook, which accepts only the ports 80 and 443. Send everything from `eth1` there with `jump`",type:"simulated_state",condition:"fwLike(fw2, /chain guests \\{\\n(?!\\s+type)[\\s\\S]*dport/) && fwLike(fw2, /(jump|goto) guests/) && reach(guest1, web01, 80) && reach(guest1, web01, 443) && noreach(guest1, web01, 22) && noreach(guest1, db01, 5432)",see:{t:"Sets and maps",id:"s-sets-and-maps"},near:[{k:"if",cond:"fwLike(fw2, /chain guests \\{\\n\\s+type/)",html:"This chain has a hook of its own, so all packets go through it. Delete it, and make it without the block in braces."},{k:"if",cond:"fwLike(fw2, /chain guests/) && noruleLike(fw2, /(jump|goto) guests/)",html:"The chain is there, but nobody goes to it. <code>forward</code> needs a rule with <code>jump guests</code>."},{k:"if",cond:"reach(guest1, web01, 22)",html:"The guests get more than the web page. The chain <code>guests</code> must accept only the ports 80 and 443."}],hints:["<code>sudo nft add chain inet filter guests</code> makes the drawer.","Into it: <code>tcp dport { 80, 443 } accept</code>. Into <code>forward</code>: <code>iifname &quot;eth1&quot; jump guests</code>","<code>sudo nft add chain inet filter guests</code>, <code>sudo nft add rule inet filter guests tcp dport &#39;{ 80, 443 }&#39; accept</code>, <code>sudo nft add rule inet filter forward iifname &quot;eth1&quot; jump guests</code>"],learnHtml:"A chain without a hook is like a drawer: one per network, and each one short enough to read. If no rule in the drawer fits, the packet comes back, and the chain <code>forward</code> goes on.",answer:{cmds:["sudo nft add chain inet filter guests","sudo nft add rule inet filter guests tcp dport '{ 80, 443 }' accept",'sudo nft add rule inet filter forward iifname "eth1" jump guests']},titleHtml:"Make a chain <code>guests</code> without a hook, which accepts only the ports 80 and 443. Send everything from <code>eth1</code> there with <code>jump</code>"},{id:"block",title:"`guest2` (`10.20.30.66`) causes trouble. Block it for **ten minutes only**: a set `blocked` with the flag `timeout`, and a rule for it that stands before all others",type:"simulated_state",condition:"fwLike(fw2, /set blocked \\{[^}]*flags [\\w,]*timeout/) && noreach(guest2, web01, 80) && reach(guest1, web01, 80) && fwLike(fw2, /10\\.20\\.30\\.66 (timeout|expires)/)",see:{t:"Sets and maps",id:"s-sets-and-maps"},near:[{k:"if",cond:"fwLike(fw2, /@blocked (counter .*)?drop/) && reach(guest2, web01, 80)",html:"The rule exists, but guest2 still gets through. Is it the first rule? Is the address in the set, and has its time not run out?"},{k:"if",cond:"fwLike(fw2, /set blocked \\{\\n\\s+type ipv4_addr\\n\\s+(elements|\\})/)",html:"This set has no flag <code>timeout</code>. Delete it, and make it again: <code>&#39;{ type ipv4_addr; flags timeout; }&#39;</code>"},{k:"cmd",re:"add rule .*@blocked",fl:"",html:"<code>add</code> puts the rule at the end. It has to be read first: <code>insert rule</code>."}],hints:["The set needs the line <code>flags timeout;</code>, and the element needs <code>timeout 10m</code>.","<code>insert rule</code> puts a rule at the top.","<code>sudo nft add set inet filter blocked &#39;{ type ipv4_addr; flags timeout; }&#39;</code>, <code>sudo nft add element inet filter blocked &#39;{ 10.20.30.66 timeout 10m }&#39;</code>, <code>sudo nft insert rule inet filter forward ip saddr @blocked drop</code>"],learnHtml:"Blocks that somebody has to remove by hand stay for ever. This one ends by itself. The rule must be read first, because <code>jump guests</code> has accepted the packet otherwise.",answer:{cmds:["sudo nft add set inet filter blocked '{ type ipv4_addr; flags timeout; }'","sudo nft add element inet filter blocked '{ 10.20.30.66 timeout 10m }'","sudo nft insert rule inet filter forward ip saddr @blocked drop","sudo nft list set inet filter blocked"]},titleHtml:"<code>guest2</code> (<code>10.20.30.66</code>) causes trouble. Block it for <strong>ten minutes only</strong>: a set <code>blocked</code> with the flag <code>timeout</code>, and a rule for it that stands before all others"},{id:"broken",title:"Martin has tried it as well, in `~/martin.nft`. Check his file **without** loading it. In which line does nft find a mistake?",type:"answer_submitted",prompt:"Line number",accept:["14"],see:{t:"The file and the service",id:"s-the-file-and-the-service"},near:[{k:"cmd",re:"nft -f .*martin",fl:"",html:"Careful, without <code>-c</code> this would load the file. Here it fails because of the mistake, and nothing changes."},{k:"ans",v:"/^4\\d$|^5\\d$/i",html:"Those are the columns. The line stands before them, right after the name of the file."}],hints:["<code>sudo nft -c -f ~/martin.nft</code>","The message looks like <code>file:LINE:COLUMNS: Error: ...</code>","Line <strong>14</strong>. The word is <code>acept</code> instead of <code>accept</code>. nft marks the end of the line, because there it notices that something is missing."],learnHtml:"<code>-c</code> means check. nft reads the whole file and says what is wrong, but changes nothing. The message begins with the name of the file, the line and the columns.",answer:{v:"14"},titleHtml:"Martin has tried it as well, in <code>~/martin.nft</code>. Check his file <strong>without</strong> loading it. In which line does nft find a mistake?"},{id:"file",title:"Write your ruleset into `/etc/nftables.conf`, with `flush ruleset` at the beginning, and make sure that the service `nftables` loads it at every start. Prove it with a restart",type:"simulated_state",condition:"rebooted(fw2) && policyis(fw2, forward, drop) && reach(pc1, db01, 5432) && noreach(guest1, web01, 22) && reach(guest1, web01, 80) && has(/etc/nftables.conf, /^\\s*flush ruleset/m)",see:{t:"The file and the service",id:"s-the-file-and-the-service"},near:[{k:"cmd",re:"sudo nft list ruleset *> *",fl:"",html:"The redirection is done by your shell, and it has no root rights. Send the text through <code>sudo tee /etc/nftables.conf</code>."},{k:"if",cond:"rebooted(fw2) && !policyis(fw2, forward, drop)",html:"After the restart, your rules are gone. Is the service enabled? <code>systemctl is-enabled nftables</code>. And is there something in the file?"},{k:"if",cond:"!has(/etc/nftables.conf, /admins/)",html:"The file still has the empty example of the system in it. Write your own ruleset there."},{k:"if",cond:"has(/etc/nftables.conf, /admins/) && !has(/etc/nftables.conf, /flush ruleset/)",html:"<code>flush ruleset</code> is missing at the top. Each reload would add all rules once more."}],hints:["<code>nft list ruleset</code> prints exactly what a file needs, only <code>flush ruleset</code> is missing at the top.","<code>(echo &#39;flush ruleset&#39;; sudo nft list ruleset) | sudo tee /etc/nftables.conf</code>","Then <code>sudo systemctl enable --now nftables</code>, <code>sudo reboot</code>, and look: <code>sudo nft list ruleset</code>"],learnHtml:"Now your rules live only in memory. The service <code>nftables</code> loads <code>/etc/nftables.conf</code> at every start, but it is not enabled yet. The program that writes into <code>/etc</code> must have root rights, so use <code>tee</code>.",answer:{cmds:["(echo 'flush ruleset'; sudo nft list ruleset) | sudo tee /etc/nftables.conf","sudo systemctl enable --now nftables","sudo reboot","sudo nft list ruleset"]},titleHtml:"Write your ruleset into <code>/etc/nftables.conf</code>, with <code>flush ruleset</code> at the beginning, and make sure that the service <code>nftables</code> loads it at every start. Prove it with a restart"}],flags:[],quiz:[{id:"q1",prompt:"What does the family `inet` mean in `table inet filter`?",options:["One set of rules for IPv4 and IPv6","Rules that a provider has made","Only the network card with this name","Only packets from the internet"],correct:0,explanation:"`ip` is IPv4 only, `ip6` is IPv6 only, `inet` sees both. So nobody forgets the IPv6 side.",promptHtml:"What does the family <code>inet</code> mean in <code>table inet filter</code>?",optionsHtml:["One set of rules for IPv4 and IPv6","Rules that a provider has made","Only the network card with this name","Only packets from the internet"],explHtml:"<code>ip</code> is IPv4 only, <code>ip6</code> is IPv6 only, <code>inet</code> sees both. So nobody forgets the IPv6 side."},{id:"q2",prompt:"A chain has no line with `type filter hook ...`. When are its rules read?",options:["For every packet, before all others","Only at the start of the computer","Never","Only when another rule jumps there"],correct:3,explanation:"Without a hook it is a regular chain. It gets packets only from `jump` or `goto`.",promptHtml:"A chain has no line with <code>type filter hook ...</code>. When are its rules read?",optionsHtml:["For every packet, before all others","Only at the start of the computer","Never","Only when another rule jumps there"],explHtml:"Without a hook it is a regular chain. It gets packets only from <code>jump</code> or <code>goto</code>."},{id:"q3",prompt:"You load a file with 200 rules, and line 150 has a mistake. What is active afterwards?",options:["The old rules, unchanged","The first 149 rules","Everything except line 150","No rules at all, the firewall is open"],correct:0,explanation:"A file is one transaction. Either everything in it counts, or nothing changes. There is no moment with half a firewall.",promptHtml:"You load a file with 200 rules, and line 150 has a mistake. What is active afterwards?",optionsHtml:["The old rules, unchanged","The first 149 rules","Everything except line 150","No rules at all, the firewall is open"],explHtml:"A file is one transaction. Either everything in it counts, or nothing changes. There is no moment with half a firewall."},{id:"q4",prompt:"Why is a named set better than 40 rules for 40 addresses?",options:["It is easy to change, and quick to search","It works without root rights","Each address gets a name in DNS","It hides the addresses from other administrators"],correct:0,explanation:"The rule stays as it is, and elements come and go. The kernel finds an address in a set at once, instead of reading 40 rules one after the other.",promptHtml:"Why is a named set better than 40 rules for 40 addresses?",optionsHtml:["It is easy to change, and quick to search","It works without root rights","Each address gets a name in DNS","It hides the addresses from other administrators"],explHtml:"The rule stays as it is, and elements come and go. The kernel finds an address in a set at once, instead of reading 40 rules one after the other."},{id:"q5",prompt:"What happens if `/etc/nftables.conf` does not begin with `flush ruleset`?",options:["All sets are empty","Its rules are added to the old ones","The file cannot be loaded, nft reports an error","The service refuses to start"],correct:1,explanation:"nft adds. After three reloads, you have each rule three times, and rules that you deleted from the file are still active.",promptHtml:"What happens if <code>/etc/nftables.conf</code> does not begin with <code>flush ruleset</code>?",optionsHtml:["All sets are empty","Its rules are added to the old ones","The file cannot be loaded, nft reports an error","The service refuses to start"],explHtml:"nft adds. After three reloads, you have each rule three times, and rules that you deleted from the file are still active."}],groups:[{title:"Out with the old",checks:["seen","multi","flush"]},{title:"A new house",checks:["chain","state","office"]},{title:"Lists that live",checks:["admins","db","element","guests","block"]},{title:"One file for everything",checks:["broken","file"]}],walk:`<ol>
<li><code>sudo nft list ruleset</code>: the first line</li>
<li><code>iptables-translate -A FORWARD -p tcp -m multiport --dports 80,443 -j ACCEPT</code></li>
<li><code>sudo nft flush ruleset</code></li>
<li><code>nft add table</code>, <code>nft add chain</code> with a hook</li>
<li><code>ct state vmap { established : accept, related : accept, invalid : drop }</code></li>
<li><code>iifname &quot;eth0&quot; tcp dport { 80, 443 } accept</code>, then the policy</li>
<li><code>add set</code>, <code>add element</code>, and a rule with <code>@admins</code></li>
<li>The same with <code>ip daddr 10.20.8.30 tcp dport 5432</code></li>
<li><code>sudo nft add element inet filter admins &#39;{ 10.20.4.22 }&#39;</code></li>
<li>A chain <code>guests</code>, one rule in it, and <code>iifname &quot;eth1&quot; jump guests</code></li>
<li>A set with <code>flags timeout</code>, an element with <code>timeout 10m</code>, and <code>insert rule</code></li>
<li><code>sudo nft -c -f martin.nft</code>: the number behind the name of the file</li>
<li>Write the file, <code>sudo systemctl enable nftables</code>, <code>sudo reboot</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How nftables differs from iptables, and how to translate old rules</li>
<li>To build tables, chains and rules with one program</li>
<li>To use sets, maps and timeouts instead of long lists of rules</li>
<li>To check a file and load it as a whole</li>
</ul>
<h2 id="s-one-program-instead-of-four">One program instead of four</h2>
<p><code>nftables</code> has been part of the Linux kernel since 2014, and it is the default in Debian, Ubuntu, Red Hat and others. One program, <code>nft</code>, replaces <code>iptables</code>, <code>ip6tables</code>, <code>arptables</code> and <code>ebtables</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>iptables</th>
<th>nftables</th>
</tr>
</thead>
<tbody><tr>
<td>IPv4 and IPv6</td>
<td>two programs, two sets of rules</td>
<td>one table of the family <code>inet</code> for both</td>
</tr>
<tr>
<td>Tables and chains</td>
<td>fixed</td>
<td>none at the start, you make your own</td>
</tr>
<tr>
<td>Several ports or addresses</td>
<td>several rules, or <code>multiport</code></td>
<td>sets, everywhere</td>
</tr>
<tr>
<td>Counters</td>
<td>always</td>
<td>only where you write <code>counter</code></td>
</tr>
<tr>
<td>Several actions in one rule</td>
<td>no</td>
<td>yes: <code>counter log prefix &quot;x &quot; drop</code></td>
</tr>
<tr>
<td>Loading a file</td>
<td>per table</td>
<td>everything, or nothing</td>
</tr>
</tbody></table></div>
<p>The <code>iptables</code> of today is a translator: it writes nftables rules into the kernel. You see them with <code>nft list ruleset</code>, together with a warning not to touch them. Use one of the two programs on a computer, not both.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>To translate</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>one rule</td>
<td><code>iptables-translate -A INPUT -p tcp --dport 22 -j ACCEPT</code></td>
</tr>
<tr>
<td>a saved file</td>
<td><code>iptables-restore-translate -f rules.v4</code></td>
</tr>
</tbody></table></div>
<p>The result is right, but it is the old thinking in new words: ten rules stay ten rules. It is better to build it anew, with sets.</p>
<h2 id="s-tables-chains-and-hooks">Tables, chains and hooks</h2>
<pre><code>sudo nft add table inet filter
sudo nft add chain inet filter forward &#39;{ type filter hook forward priority 0; policy accept; }&#39;
</code></pre>
<p>A <strong>table</strong> is a box with a name and a family. The family says what it sees:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Family</th>
<th>Packets</th>
</tr>
</thead>
<tbody><tr>
<td><code>ip</code></td>
<td>IPv4. This is the default if you leave it out</td>
</tr>
<tr>
<td><code>ip6</code></td>
<td>IPv6</td>
</tr>
<tr>
<td><code>inet</code></td>
<td>both</td>
</tr>
<tr>
<td><code>arp</code>, <code>bridge</code>, <code>netdev</code></td>
<td>special cases</td>
</tr>
</tbody></table></div>
<p>A <strong>base chain</strong> is connected to a hook, the place on the way of a packet: <code>prerouting</code>, <code>input</code>, <code>forward</code>, <code>output</code>, <code>postrouting</code>. You know them from iptables, now in small letters. The <strong>priority</strong> gives the order if there are several chains at one hook: the smaller number comes first. <code>0</code> is also called <code>filter</code>, <code>-100</code> is <code>dstnat</code>, <code>100</code> is <code>srcnat</code>.</p>
<p>A <strong>regular chain</strong> has no such line. It gets packets only from <code>jump</code> or <code>goto</code>.</p>
<p>Braces and semicolons mean something to the shell, too. So put the whole block in <strong>single quotes</strong>.</p>
<p>If two tables have a chain at the same hook, a packet must pass <strong>both</strong>. An <code>accept</code> ends only its own chain. A <code>drop</code> is final.</p>
<h2 id="s-reading-and-writing-rules">Reading and writing rules</h2>
<pre><code>sudo nft add rule inet filter forward iifname &quot;eth0&quot; tcp dport 22 accept
         ─┬────── ─────┬───── ───┬─── ───────────┬───────────────  ──┬──
        command      table     chain           match              verdict
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>iptables</th>
<th>nft</th>
</tr>
</thead>
<tbody><tr>
<td><code>-s 10.20.4.0/24</code></td>
<td><code>ip saddr 10.20.4.0/24</code></td>
</tr>
<tr>
<td><code>-d 10.20.8.30</code></td>
<td><code>ip daddr 10.20.8.30</code></td>
</tr>
<tr>
<td><code>-p tcp --dport 22</code></td>
<td><code>tcp dport 22</code></td>
</tr>
<tr>
<td><code>--dport 6000:6010</code></td>
<td><code>tcp dport 6000-6010</code></td>
</tr>
<tr>
<td><code>-i eth0</code>, <code>-o eth1</code></td>
<td><code>iifname &quot;eth0&quot;</code>, <code>oifname &quot;eth1&quot;</code></td>
</tr>
<tr>
<td><code>-m conntrack --ctstate NEW</code></td>
<td><code>ct state new</code></td>
</tr>
<tr>
<td><code>-p icmp --icmp-type echo-request</code></td>
<td><code>icmp type echo-request</code></td>
</tr>
<tr>
<td><code>! -s 10.0.0.1</code></td>
<td><code>ip saddr != 10.0.0.1</code></td>
</tr>
<tr>
<td><code>-m limit --limit 5/min</code></td>
<td><code>limit rate 5/minute</code></td>
</tr>
<tr>
<td><code>-j LOG --log-prefix &quot;x &quot;</code></td>
<td><code>log prefix &quot;x &quot;</code></td>
</tr>
<tr>
<td><code>-j REJECT --reject-with tcp-reset</code></td>
<td><code>reject with tcp reset</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>nft list ruleset</code></td>
<td>show everything</td>
</tr>
<tr>
<td><code>nft -a list chain inet filter forward</code></td>
<td>with the <strong>handle</strong> of each rule, its number for life</td>
</tr>
<tr>
<td><code>nft add rule ...</code></td>
<td>at the end</td>
</tr>
<tr>
<td><code>nft insert rule ...</code></td>
<td>at the top</td>
</tr>
<tr>
<td><code>nft delete rule inet filter forward handle 7</code></td>
<td>delete this one</td>
</tr>
<tr>
<td><code>nft add chain inet filter forward &#39;{ policy drop; }&#39;</code></td>
<td>change the policy of a chain that exists</td>
</tr>
<tr>
<td><code>nft flush chain inet filter forward</code></td>
<td>delete the rules of one chain</td>
</tr>
<tr>
<td><code>nft flush ruleset</code></td>
<td>delete everything, also the tables</td>
</tr>
</tbody></table></div>
<p>If something is wrong, nft marks the place with <code>^^^^</code>. Read the marks: the mistake is there, or in the word before.</p>
<h2 id="s-sets-and-maps">Sets and maps</h2>
<p>A <strong>set</strong> is a list in one rule. The kernel looks it up in one step, however long it is.</p>
<pre><code>tcp dport { 80, 443, 8000-8100 } accept
</code></pre>
<p>This is an anonymous set. You cannot change it later. A <strong>named set</strong> you can:</p>
<pre><code>sudo nft add set inet filter admins &#39;{ type ipv4_addr; }&#39;
sudo nft add element inet filter admins &#39;{ 10.20.4.21 }&#39;
sudo nft add rule inet filter forward ip saddr @admins tcp dport 22 accept
</code></pre>
<p>From now on, a new admin is one command, and the rules stay as they are.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>ipv4_addr</code>, <code>ipv6_addr</code></td>
<td>addresses</td>
</tr>
<tr>
<td><code>inet_service</code></td>
<td>ports</td>
</tr>
<tr>
<td><code>ifname</code></td>
<td>network cards</td>
</tr>
<tr>
<td><code>ether_addr</code></td>
<td>MAC addresses</td>
</tr>
<tr>
<td><code>ipv4_addr . inet_service</code></td>
<td>pairs of address and port</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Flag</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>interval</code></td>
<td>the set may hold networks and ranges, such as <code>203.0.113.0/24</code></td>
</tr>
<tr>
<td><code>timeout</code></td>
<td>elements may disappear by themselves</td>
</tr>
<tr>
<td><code>dynamic</code></td>
<td>rules may add elements themselves</td>
</tr>
</tbody></table></div>
<p>With <code>timeout</code> you block somebody for a while, and nobody has to remember to undo it:</p>
<pre><code>sudo nft add set inet filter blocked &#39;{ type ipv4_addr; flags timeout; }&#39;
sudo nft add element inet filter blocked &#39;{ 10.20.30.66 timeout 10m }&#39;
sudo nft insert rule inet filter forward ip saddr @blocked drop
</code></pre>
<p>With <code>dynamic</code>, the firewall fills the set. This rule stops everybody who begins more than 4 SSH connections in a minute:</p>
<pre><code>tcp dport 22 ct state new add @tries { ip saddr limit rate over 4/minute } drop
</code></pre>
<p>A <strong>map</strong> gives an answer for each element. If the answers are verdicts, it is a <strong>verdict map</strong>, <code>vmap</code>:</p>
<pre><code>ct state vmap { established : accept, related : accept, invalid : drop }
iifname vmap { &quot;eth0&quot; : jump office, &quot;eth1&quot; : jump guests }
</code></pre>
<p>One line replaces a whole list, and it can be read like a table. <code>invalid</code> are packets that belong to no connection and do not begin one either. Nobody needs them.</p>
<h2 id="s-the-file-and-the-service">The file and the service</h2>
<p>A file can be written exactly as <code>nft list ruleset</code> prints it. Two things belong to the beginning:</p>
<pre><code>#!/usr/sbin/nft -f
flush ruleset

define admins = { 10.20.4.21, 10.20.4.22 }

table inet filter {
	chain forward {
		type filter hook forward priority filter; policy drop;
		ct state vmap { established : accept, related : accept, invalid : drop }
		ip saddr $admins tcp dport 22 accept comment &quot;SSH for admins&quot;
	}
}
</code></pre>
<p><code>flush ruleset</code> is important. Without it, nft <strong>adds</strong> the content of the file to what is there. After three reloads you have everything three times.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo nft -c -f file</code></td>
<td>only check</td>
</tr>
<tr>
<td><code>sudo nft -f file</code></td>
<td>load. All or nothing, in one moment</td>
</tr>
<tr>
<td><code>sudo systemctl enable --now nftables</code></td>
<td>load <code>/etc/nftables.conf</code> now and at every start</td>
</tr>
<tr>
<td><code>sudo systemctl reload nftables</code></td>
<td>load it again after a change</td>
</tr>
</tbody></table></div>
<p>So the good way to work is: change the file, check it with <code>-c</code>, load it, test it. Keep the file in Git, then you also know who changed what and why.</p>
<p>A redirection is done by your own shell, not by sudo. <code>sudo nft list ruleset &gt; /etc/nftables.conf</code> fails with &quot;Permission denied&quot;. Use <code>tee</code>:</p>
<pre><code>(echo &#39;flush ruleset&#39;; sudo nft list ruleset) | sudo tee /etc/nftables.conf
</code></pre>
<p>If you do not understand why a packet is lost, mark it with <code>meta nftrace set 1</code> in an early chain, and watch <code>sudo nft monitor trace</code>. It shows every rule that the packet meets.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.netfilter.org/projects/nftables/manpage.html" target="_blank" rel="noopener noreferrer">nft(8), the manual</a></li>
<li><a href="https://wiki.nftables.org/wiki-nftables/index.php/Quick_reference-nftables_in_10_minutes" target="_blank" rel="noopener noreferrer">nftables wiki: Quick reference in 10 minutes</a></li>
<li><a href="https://wiki.nftables.org/wiki-nftables/index.php/Moving_from_iptables_to_nftables" target="_blank" rel="noopener noreferrer">nftables wiki: Moving from iptables to nftables</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"05-ufw-and-firewalld",title:"ufw and firewalld on real servers",summary:"Two servers far away, one with ufw and one with firewalld, and only SSH leads to them. Lock yourself out once on purpose, then learn to open, limit and close ports without fear.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["ufw","firewalld","firewall-cmd","zones","ssh","runtime","permanent","rich rules"],objectives:["Switch on a firewall over SSH without losing the connection","Write, order and delete rules with ufw","Read the log of blocked packets","Put network cards into zones with firewalld","Tell running settings from permanent ones"],standards:{cis:["Control 4"],nist:["SP 800-41","SP 800-123"],mitre_attack:["M1037","T1021.004"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","test01","web01","files01","guest1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Three servers without a firewall",body:"Martin: test01, web01 and files01 stand in the data centre, 400 kilometres away. Please switch on their firewalls. You can only reach them over SSH, so be careful! On test01 you may break everything. The windows test01, web01 and files01 are the emergency consoles, use them if you are locked out.",icon:"fwwall"},files:[{path:"/home/learner/servers.txt",content:`Servers in the data centre      user learner, password shellschool
=========================
test01    10.20.8.50   Ubuntu, ufw         for experiments
web01     10.20.8.20   Ubuntu, ufw         web pages for everybody
files01   10.20.8.30   firewalld           Samba for the office (eth0)
          10.20.30.30  second card (eth1)  only a web page for the guests

Office   10.20.4.0/24     pc1 .21 (you), pc2 .22 (Paige)
Guests   10.20.30.0/24    guest1 .15, guest2 .66
`}],net:{me:"pc1",title:"Office and data centre",about:"The way to the servers leads through r1. Every SSH session consists of packets, and a firewall can stop them.",lock:!0,ports:!0,protocols:!0,devices:{pc1:{type:"pc",at:[70,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{test01:"10.20.8.50",web01:"10.20.8.20",files01:"10.20.8.30"}},pc2:{type:"pc",at:[70,180],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{web01:"10.20.8.20",files01:"10.20.8.30"}},sw1:{type:"switch",at:[190,130]},r1:{type:"router",at:[310,130],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.8.1/24"},eth2:{ip:"10.20.30.1/24"}},info:"The router to the data centre"},sw2:{type:"switch",at:[450,130]},test01:{type:"server",at:[600,60],ip:"10.20.8.50/24",gw:"10.20.8.1",info:"A server for experiments",services:{ssh:{run:"sshd"}},linux:{world:{admin:!0},stopped:["harbour-sync","nginx"]},nf:!0},web01:{type:"server",at:[600,170],ip:"10.20.8.20/24",gw:"10.20.8.1",info:"The web server",services:{"8080":{name:"test-page",body:`test page, do not use
`},http:{body:`Harbourline timetable
`},https:{body:`Harbourline timetable
`},ssh:{run:"sshd"}},linux:{world:{admin:!0},stopped:["harbour-sync"]},nf:!0},files01:{type:"server",at:[600,290],ifs:{eth0:{ip:"10.20.8.30/24"},eth1:{ip:"10.20.30.30/24"}},gw:"10.20.8.1",info:"The file server. It has two network cards",services:{"445":{name:"smbd"},"8080":{name:"test-page",body:`test page
`},http:{body:`Files for guests
`},ssh:{run:"sshd"}},linux:{world:{admin:!0},stopped:["harbour-sync"]},nf:{enabled:[],firewalld:{zones:{public:{interfaces:["eth0","eth1"],services:["ssh","dhcpv6-client"]}}}}},sw3:{type:"switch",at:[310,330]},guest1:{type:"laptop",at:[70,300],ip:"10.20.30.15/24",gw:"10.20.30.1",info:"A visitor",hosts:{web01:"10.20.8.20"}},guest2:{type:"laptop",at:[70,400],ip:"10.20.30.66/24",gw:"10.20.30.1",info:"Another visitor"},cam1:{type:"camera",at:[190,400],ip:"10.20.30.80/24",gw:"10.20.30.1",info:"A camera that nobody has updated for years",visits:{to:"10.20.8.20",port:23,every:25,burst:1}}},cables:["pc1 sw1","pc2 sw1","sw1 r1:eth0","r1:eth1 sw2","test01 sw2","web01 sw2","files01:eth0 sw2","r1:eth2 sw3","guest1 sw3","guest2 sw3","cam1 sw3","files01:eth1 sw3"]}},checks:[{id:"state",title:"Log in to `test01` and ask ufw how it is. Which word stands behind `Status:`?",detail:"`ssh test01`, then `sudo ufw status`. The password is always `shellschool`",type:"answer_submitted",prompt:"One word",accept:["inactive"],see:{t:"Two helpers, one kernel",id:"s-two-helpers-one-kernel"},near:[{k:"cmd",re:"^ufw ",fl:"",html:"Only root may ask. Put <code>sudo</code> in front."},{k:"ans",v:"active",html:"That will be so in a minute. Read once more what stands there now."}],hints:["First log in: <code>ssh test01</code>. The first time, SSH asks if you trust the server: <code>yes</code>.","Then <code>sudo ufw status</code>","It says <code>Status: inactive</code>. The answer is <strong>inactive</strong>"],learnHtml:"On Ubuntu, ufw is installed but switched off. So a fresh server is open, until somebody thinks of it.",answer:{v:"inactive"},titleHtml:"Log in to <code>test01</code> and ask ufw how it is. Which word stands behind <code>Status:</code>?",detailHtml:"<code>ssh test01</code>, then <code>sudo ufw status</code>. The password is always <code>shellschool</code>"},{id:"lockout",title:"Now the classic mistake, on purpose: switch on ufw on `test01`, without any rule. **Keep this session open**, and try a second login: `ssh -o ConnectTimeout=5 test01` from `pc1` (or `exit` first, if you are brave)",type:"simulated_state",condition:"ufwon(test01) && says(pc1, test01, 22, timeout) && ssh-failed",see:{t:"Switching it on without locking yourself out",id:"s-switching-it-on-without-locking-yourself-out"},near:[{k:"if",cond:"ufwon(test01) && says(pc1, test01, 22, open)",html:"You have allowed SSH already. That is right, but here we want to see the mistake. <code>sudo ufw delete allow OpenSSH</code>, or whatever you have added."},{k:"if",cond:"ufwon(test01)",html:"The firewall is on. Now try to log in once more from <code>pc1</code>: <code>ssh -o ConnectTimeout=5 test01</code>"},{k:"if",cond:"ufwon(web01)",html:"Stop, that was web01! Do the experiment on <code>test01</code>."}],hints:["In the session on <code>test01</code>: <code>sudo ufw enable</code>, and <code>y</code>.","Then a second login from <code>pc1</code>. The simplest way: <code>exit</code>, and then <code>ssh -o ConnectTimeout=5 test01</code>","Wait until <code>Connection timed out</code> appears. That is the moment in which people begin to sweat"],learnHtml:"This happens to everybody once, better here than at work. ufw even warns you. Your open session goes on, because its packets belong to a known connection. The next login is a new one, and nobody has allowed it.",answer:{cmds:["ssh test01","sudo ufw enable","exit","ssh -o ConnectTimeout=5 test01"]},titleHtml:"Now the classic mistake, on purpose: switch on ufw on <code>test01</code>, without any rule. <strong>Keep this session open</strong>, and try a second login: <code>ssh -o ConnectTimeout=5 test01</code> from <code>pc1</code> (or <code>exit</code> first, if you are brave)"},{id:"rescue",title:"Repair it: let SSH in again on `test01`. The firewall stays on",detail:"In the open session, or at the emergency console, the window `test01`",type:"simulated_state",after:"lockout",condition:"ufwon(test01) && reach(pc1, test01, 22)",see:{t:"Switching it on without locking yourself out",id:"s-switching-it-on-without-locking-yourself-out"},near:[{k:"cmd",re:"ufw disable",fl:"",html:"Then the door is open again, but the firewall is off. Allow SSH, and switch it on again."},{k:"cmd",re:"^ssh .*test01",fl:"",html:"The network does not lead there any more. Use the window <code>test01</code>, the emergency console."}],hints:["Open the window <code>test01</code> on the desktop.","The rule is <code>allow OpenSSH</code>.","In the window <code>test01</code>: <code>sudo ufw allow OpenSSH</code>"],learnHtml:"If the old session is still open, use it. If not, there is the console of the data centre: the window <code>test01</code>. It works without the network, like a keyboard at the machine.",answer:{cmds:["[test01] sudo ufw allow OpenSSH"]},titleHtml:"Repair it: let SSH in again on <code>test01</code>. The firewall stays on",detailHtml:"In the open session, or at the emergency console, the window <code>test01</code>"},{id:"right",title:"Now the right order on `web01`: first allow `OpenSSH`, then switch on the firewall",type:"simulated_state",condition:"ufwon(web01) && reach(pc1, web01, 22) && noreach(pc1, web01, 8080)",see:{t:"Switching it on without locking yourself out",id:"s-switching-it-on-without-locking-yourself-out"},near:[{k:"if",cond:"ufwon(web01) && noreach(pc1, web01, 22)",html:"Locked out again! Go to the window <code>web01</code>, and type <code>sudo ufw allow OpenSSH</code>."},{k:"if",cond:"fwLike(web01, /ufw-user-input .*--dport 22/)",html:"The door is open. Now <code>sudo ufw enable</code>."}],hints:["<code>ssh web01</code>, and there two commands.","<code>sudo ufw allow OpenSSH</code>","<code>sudo ufw enable</code>"],learnHtml:"First the door, then the wall. Afterwards you test with a new login, while the old window is still open.",answer:{cmds:["ssh web01","sudo ufw allow OpenSSH","sudo ufw enable"]},titleHtml:"Now the right order on <code>web01</code>: first allow <code>OpenSSH</code>, then switch on the firewall"},{id:"web",title:"The web pages are gone! Open the ports 80 and 443 with the application profile `Nginx Full`",type:"simulated_state",condition:"ufwon(web01) && reach(guest1, web01, 80) && reach(guest1, web01, 443) && noreach(guest1, web01, 8080)",see:{t:"ufw in daily work",id:"s-ufw-in-daily-work"},near:[{k:"cmd",re:"ufw allow Nginx Full",fl:"",html:"The shell sees two words. Put the name in quotes: <code>&quot;Nginx Full&quot;</code>"},{k:"if",cond:"reach(guest1, web01, 80) && noreach(guest1, web01, 443)",html:"Port 80 is open, but not 443. The profile <code>Nginx Full</code> contains both."},{k:"if",cond:"reach(guest1, web01, 8080)",html:"Port 8080 is a test page. It should stay closed."}],hints:["<code>sudo ufw app list</code> shows the names.","The name has a space, so it needs quotes.","<code>sudo ufw allow &quot;Nginx Full&quot;</code>"],learnHtml:"Everything that you did not think of is closed now. That is how it should be. A profile is easier to read in the list than two numbers, and it cannot be mistyped.",answer:{cmds:["sudo ufw app list",'sudo ufw allow "Nginx Full"']},titleHtml:"The web pages are gone! Open the ports 80 and 443 with the application profile <code>Nginx Full</code>"},{id:"office",title:"SSH should be open only for the office, `10.20.4.0/24`. Add the narrow rule first, then delete the wide one",type:"simulated_state",condition:"ufwon(web01) && reach(pc1, web01, 22) && noreach(guest1, web01, 22) && reach(guest1, web01, 80)",see:{t:"ufw in daily work",id:"s-ufw-in-daily-work"},near:[{k:"if",cond:"ufwon(web01) && noreach(pc1, web01, 22)",html:"Now the office is locked out as well. At the console <code>web01</code>: <code>sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp</code>"},{k:"if",cond:"fwLike(web01, /-s 10\\.20\\.4\\.0\\/24 .*--dport 22/) && reach(guest1, web01, 22)",html:"The narrow rule is there. The wide one is still there, too: <code>sudo ufw status numbered</code>"},{k:"cmd",re:"ufw delete \\d",fl:"",html:"After each deletion, the numbers change. Look again with <code>sudo ufw status numbered</code>."}],hints:["The words are <code>allow from NETWORK to any port 22 proto tcp</code>.","<code>sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp</code>","Then <code>sudo ufw delete allow OpenSSH</code>"],learnHtml:"As long as the wide rule is there, the narrow one changes nothing. In this order you never lose the connection: first add, then delete.",answer:{cmds:["sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp","sudo ufw delete allow OpenSSH"]},titleHtml:"SSH should be open only for the office, <code>10.20.4.0/24</code>. Add the narrow rule first, then delete the wide one"},{id:"first",title:"`10.20.30.66` misbehaves. Forbid everything from this address. Mind the order: the rule must stand at place 1",type:"simulated_state",condition:"ufwon(web01) && noreach(guest2, web01, 80) && reach(guest1, web01, 80) && reach(pc1, web01, 22)",see:{t:"ufw in daily work",id:"s-ufw-in-daily-work"},near:[{k:"cmd",re:"^sudo ufw deny from",fl:"",html:"This rule stands at the end. Delete it (<code>sudo ufw delete deny from 10.20.30.66</code>), and use <code>insert 1</code>."},{k:"if",cond:"noreach(guest1, web01, 80)",html:"Now all guests are locked out. Forbid only <code>10.20.30.66</code>."}],hints:["<code>sudo ufw insert 1 ...</code>","<code>deny from</code> and the address.","<code>sudo ufw insert 1 deny from 10.20.30.66</code>"],learnHtml:"At the end of the list, this rule would be useless, because <code>Nginx Full</code> allows port 80 for everybody before. <code>insert</code> takes the number of the place.",answer:{cmds:["sudo ufw insert 1 deny from 10.20.30.66","sudo ufw status numbered"]},titleHtml:"<code>10.20.30.66</code> misbehaves. Forbid everything from this address. Mind the order: the rule must stand at place 1"},{id:"log",title:"Something in the guest network knocks at `web01` every few seconds. Read `/var/log/ufw.log` or the log of the kernel. At which **port**?",detail:"Look for `[UFW BLOCK]` and `DPT=`",type:"answer_submitted",prompt:"Port number",accept:["23","telnet"],see:{t:"The log of ufw",id:"s-the-log-of-ufw"},near:[{k:"ans",v:"80",html:"Port 80 is open, so it is not in this log. Look at <code>DPT=</code> in the lines with <code>SRC=10.20.30.80</code>."},{k:"ans",v:"/^[345]\\d{4}$/i",html:"That is the source port, <code>SPT</code>. Take the number behind <code>DPT=</code>."}],hints:["<code>sudo tail /var/log/ufw.log</code>, or <code>sudo journalctl -k | grep UFW</code>. If there is nothing yet, wait half a minute.","Which address stands behind <code>SRC=</code> again and again, and which number behind <code>DPT=</code>?","<code>SRC=10.20.30.80 ... DPT=23</code>. The answer is <strong>23</strong>, that is Telnet"],learnHtml:"ufw writes down what its default has denied. This one comes from a camera. Somebody has taken it over, and it looks for other devices with an old login.",answer:{v:"23"},titleHtml:"Something in the guest network knocks at <code>web01</code> every few seconds. Read <code>/var/log/ufw.log</code> or the log of the kernel. At which <strong>port</strong>?",detailHtml:"Look for <code>[UFW BLOCK]</code> and <code>DPT=</code>"},{id:"zone",title:"Now to `files01`. Here `firewalld` is at work. In which **zone** are its two network cards?",detail:"`sudo firewall-cmd --get-active-zones`",type:"answer_submitted",prompt:"Name of the zone",accept:["public"],see:{t:"Zones in firewalld",id:"s-zones-in-firewalld"},near:[{k:"ans",v:"default",html:"That only means that it is the zone for everything without an own zone. The name stands before the bracket."}],hints:["First <code>ssh files01</code>.","<code>sudo firewall-cmd --get-active-zones</code>","The first line is the name: <strong>public</strong>"],learnHtml:"firewalld always asks first which card a packet comes from. Here both cards are in the same zone, so guests and office get the same. That is the mistake that you will repair.",answer:{v:"public"},titleHtml:"Now to <code>files01</code>. Here <code>firewalld</code> is at work. In which <strong>zone</strong> are its two network cards?",detailHtml:"<code>sudo firewall-cmd --get-active-zones</code>"},{id:"permanent",title:"Open the service `samba` in the zone `public`, so that it works now **and** after a restart",type:"simulated_state",condition:"reach(pc1, files01, 445) && afterboot(files01, pc1, files01, 445)",see:{t:"Now or for good",id:"s-now-or-for-good"},near:[{k:"if",cond:"reach(pc1, files01, 445) && noafterboot(files01, pc1, files01, 445)",html:"It works now, but a restart would forget it. Say it once more with <code>--permanent</code>, or use <code>--runtime-to-permanent</code>."},{k:"if",cond:"noreach(pc1, files01, 445) && afterboot(files01, pc1, files01, 445)",html:"It is written into the files, but not loaded: <code>sudo firewall-cmd --reload</code>"}],hints:["The name of the service is <code>samba</code>.","<code>sudo firewall-cmd --permanent --add-service=samba</code>","Then <code>sudo firewall-cmd --reload</code>"],learnHtml:"The files are the memory of firewalld. <code>--permanent</code> writes only into the files, and <code>--reload</code> reads them. Forget one of the two, and it works only today, or only tomorrow.",answer:{cmds:["exit","ssh files01","sudo firewall-cmd --permanent --add-service=samba","sudo firewall-cmd --reload"]},titleHtml:"Open the service <code>samba</code> in the zone <code>public</code>, so that it works now <strong>and</strong> after a restart"},{id:"dmz",title:"The guests reach Samba and SSH, too, on the second card. Put `eth1` into the zone `dmz`, take the service `ssh` out of this zone, and open `http` there. Permanently",type:"simulated_state",condition:"zone(files01, eth1, dmz) && reach(guest1, 10.20.30.30, 80) && noreach(guest1, 10.20.30.30, 22) && noreach(guest1, 10.20.30.30, 445) && afterboot(files01, guest1, 10.20.30.30, 80) && noafterboot(files01, guest1, 10.20.30.30, 445) && reach(pc1, files01, 445)",see:{t:"Zones in firewalld",id:"s-zones-in-firewalld"},near:[{k:"if",cond:"zone(files01, eth0, dmz)",html:"That is the card of the office! Bring <code>eth0</code> back into <code>public</code>. If you are locked out, use the window <code>files01</code>."},{k:"if",cond:"zone(files01, eth1, dmz) && reach(guest1, 10.20.30.30, 22)",html:"The card is in the right zone. But <code>dmz</code> has SSH open from the start. Remove the service <code>ssh</code> there."},{k:"if",cond:"zone(files01, eth1, dmz) && noreach(guest1, 10.20.30.30, 80)",html:"The guests do not see the web page yet. Add the service <code>http</code> to the zone <code>dmz</code>."},{k:"if",cond:"zone(files01, eth1, dmz)",html:"It works now. Is it also permanent? <code>sudo firewall-cmd --runtime-to-permanent</code>"},{k:"if",cond:"reach(guest1, 10.20.30.30, 445)",html:"<code>eth1</code> is still in the zone <code>public</code>. If you have used <code>--permanent</code>, a <code>--reload</code> is missing."}],hints:["Three commands with <code>--permanent --zone=dmz</code>, and a <code>--reload</code> at the end.","<code>--change-interface=eth1</code>, <code>--remove-service=ssh</code>, <code>--add-service=http</code>","Three commands, because one command takes only one kind of change: <code>sudo firewall-cmd --permanent --zone=dmz --change-interface=eth1</code>, then the same with <code>--remove-service=ssh</code>, then with <code>--add-service=http</code>. At the end <code>sudo firewall-cmd --reload</code>"],learnHtml:"Now the two cards get different rules. A card can only be in one zone, so <code>--change-interface</code> takes it out of the old one. What the guests may do now stands in the zone <code>dmz</code>, and nowhere else.",answer:{cmds:["sudo firewall-cmd --permanent --zone=dmz --change-interface=eth1","sudo firewall-cmd --permanent --zone=dmz --remove-service=ssh","sudo firewall-cmd --permanent --zone=dmz --add-service=http","sudo firewall-cmd --reload"]},titleHtml:"The guests reach Samba and SSH, too, on the second card. Put <code>eth1</code> into the zone <code>dmz</code>, take the service <code>ssh</code> out of this zone, and open <code>http</code> there. Permanently"},{id:"rich",title:"In the zone `public`, only **your** computer (`10.20.4.21`) should get SSH. That needs a rich rule instead of the service `ssh`. Permanently",type:"simulated_state",condition:"reach(pc1, files01, 22) && noreach(pc2, files01, 22) && afterboot(files01, pc1, files01, 22) && noafterboot(files01, pc2, files01, 22)",see:{t:"Zones in firewalld",id:"s-zones-in-firewalld"},near:[{k:"if",cond:"noreach(pc1, files01, 22)",html:"You are locked out for new logins. Keep your session, or use the window <code>files01</code>, and add the rich rule for <code>10.20.4.21</code>."},{k:"if",cond:"fwLike(files01, /ip saddr 10\\.20\\.4\\.21 tcp dport 22/) && reach(pc2, files01, 22)",html:"Your rule is there, but the service <code>ssh</code> still opens the port for all. Remove it from the zone <code>public</code>."},{k:"if",cond:"noreach(pc2, files01, 22)",html:"It works now. For after a restart: <code>sudo firewall-cmd --runtime-to-permanent</code>"}],hints:["The rule stands in quotes: <code>rule family=&quot;ipv4&quot; source address=&quot;...&quot; service name=&quot;ssh&quot; accept</code>","<code>sudo firewall-cmd --permanent --add-rich-rule=&#39;rule family=&quot;ipv4&quot; source address=&quot;10.20.4.21&quot; service name=&quot;ssh&quot; accept&#39;</code>","Then <code>sudo firewall-cmd --permanent --remove-service=ssh</code>, and <code>sudo firewall-cmd --reload</code>"],learnHtml:"A service is open for everybody in the zone. A rich rule can name a source as well. As always: first the new rule, then remove the old one. You are connected over SSH right now.",answer:{cmds:[`sudo firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="10.20.4.21" service name="ssh" accept'`,"sudo firewall-cmd --permanent --remove-service=ssh","sudo firewall-cmd --reload"]},titleHtml:"In the zone <code>public</code>, only <strong>your</strong> computer (<code>10.20.4.21</code>) should get SSH. That needs a rich rule instead of the service <code>ssh</code>. Permanently"},{id:"timer",title:"Paige wants to show something on port 8080, for five minutes. Open `8080/tcp` in the zone `public`, so that it closes **by itself**",type:"simulated_state",condition:"reach(pc2, files01, 8080) && noafterboot(files01, pc2, files01, 8080) && typed(/firewall-cmd .*--timeout/)",see:{t:"Now or for good",id:"s-now-or-for-good"},near:[{k:"if",cond:"reach(pc2, files01, 8080) && afterboot(files01, pc2, files01, 8080)",html:"The port is open for good. Remove it (<code>--permanent --remove-port=8080/tcp</code>, <code>--reload</code>), and open it with <code>--timeout</code>."},{k:"if",cond:"reach(pc2, files01, 8080)",html:"It is open, but nothing closes it. Remove it with <code>--remove-port=8080/tcp</code>, and add it again with <code>--timeout=300</code>."}],hints:["<code>--add-port</code> wants the port and the protocol, with a slash.","Five minutes are 300 seconds: <code>--timeout=300</code>, or <code>--timeout=5m</code>","<code>sudo firewall-cmd --add-port=8080/tcp --timeout=300</code>"],learnHtml:"Nobody remembers to close a port that was opened &quot;for a moment&quot;. With a timeout, nobody has to. It cannot be combined with <code>--permanent</code>, for a good reason.",answer:{cmds:["sudo firewall-cmd --add-port=8080/tcp --timeout=300"]},titleHtml:"Paige wants to show something on port 8080, for five minutes. Open <code>8080/tcp</code> in the zone <code>public</code>, so that it closes <strong>by itself</strong>"}],flags:[],quiz:[{id:"q1",prompt:"You are connected to a new server over SSH, and want to use ufw. What comes first?",options:["`sudo ufw enable`","`sudo reboot`","`sudo ufw default deny incoming`","`sudo ufw allow OpenSSH`"],correct:3,explanation:"ufw denies everything that comes in as soon as it is on. Without a rule for SSH, no new login is possible.",promptHtml:"You are connected to a new server over SSH, and want to use ufw. What comes first?",optionsHtml:["<code>sudo ufw enable</code>","<code>sudo reboot</code>","<code>sudo ufw default deny incoming</code>","<code>sudo ufw allow OpenSSH</code>"],explHtml:"ufw denies everything that comes in as soon as it is on. Without a rule for SSH, no new login is possible."},{id:"q2",prompt:"ufw is on, SSH is forbidden, and still your open session goes on. Why?",options:["The rules count only after a restart of the server","Root is never blocked","ufw does not know SSH","Known connections are accepted first"],correct:3,explanation:"ufw has a rule for ESTABLISHED at the top, before your own ones. This is your rescue: never close the old session until a new login has worked.",promptHtml:"ufw is on, SSH is forbidden, and still your open session goes on. Why?",optionsHtml:["The rules count only after a restart of the server","Root is never blocked","ufw does not know SSH","Known connections are accepted first"],explHtml:"ufw has a rule for ESTABLISHED at the top, before your own ones. This is your rescue: never close the old session until a new login has worked."},{id:"q3",prompt:"Rule 1 allows port 80 for everybody. You type `sudo ufw deny from 203.0.113.9`. What happens?",options:["The address gets nothing any more","The address still sees the web page","Rule 1 is deleted","ufw asks which rule is more important"],correct:1,explanation:"The new rule stands at the end, and the first one that fits wins. Use `ufw insert 1 deny from ...`.",promptHtml:"Rule 1 allows port 80 for everybody. You type <code>sudo ufw deny from 203.0.113.9</code>. What happens?",optionsHtml:["The address gets nothing any more","The address still sees the web page","Rule 1 is deleted","ufw asks which rule is more important"],explHtml:"The new rule stands at the end, and the first one that fits wins. Use <code>ufw insert 1 deny from ...</code>."},{id:"q4",prompt:"You open a port with `firewall-cmd --add-port=8080/tcp`. After the next restart it is closed. Why?",options:["Port 8080 is reserved, so the system closes it again","The zone has been deleted in between","The change was made without `--permanent`","firewalld opens a port only for one day"],correct:2,explanation:"This can be useful: try something, and `--reload` brings you back. If it is good, `--runtime-to-permanent` keeps it.",promptHtml:"You open a port with <code>firewall-cmd --add-port=8080/tcp</code>. After the next restart it is closed. Why?",optionsHtml:["Port 8080 is reserved, so the system closes it again","The zone has been deleted in between","The change was made without <code>--permanent</code>","firewalld opens a port only for one day"],explHtml:"This can be useful: try something, and <code>--reload</code> brings you back. If it is good, <code>--runtime-to-permanent</code> keeps it."},{id:"q5",prompt:"What is a zone in firewalld?",options:["A set of rules for certain cards or sources","The time in which a rule counts","A folder with log files","The country of a sender"],correct:0,explanation:"Each card belongs to one zone, and the zone says which services are open there. So the same server can be generous to the office and strict to guests.",promptHtml:"What is a zone in firewalld?",optionsHtml:["A set of rules for certain cards or sources","The time in which a rule counts","A folder with log files","The country of a sender"],explHtml:"Each card belongs to one zone, and the zone says which services are open there. So the same server can be generous to the office and strict to guests."}],groups:[{title:"Locked out",checks:["state","lockout","rescue"]},{title:"The right way",checks:["right","web","office","first","log"]},{title:"Zones",checks:["zone","permanent","dmz","rich","timer"]}],walk:`<ol>
<li><code>ssh test01</code>, <code>sudo ufw status</code></li>
<li><code>sudo ufw enable</code>, then in a second login: timeout</li>
<li>At the console <code>test01</code>: <code>sudo ufw allow OpenSSH</code></li>
<li>On <code>web01</code>: <code>sudo ufw allow OpenSSH</code>, <code>sudo ufw enable</code></li>
<li><code>sudo ufw allow &quot;Nginx Full&quot;</code></li>
<li><code>sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp</code>, <code>sudo ufw delete allow OpenSSH</code></li>
<li><code>sudo ufw insert 1 deny from 10.20.30.66</code></li>
<li><code>sudo tail /var/log/ufw.log</code>: the number behind <code>DPT=</code></li>
<li>On <code>files01</code>: <code>sudo firewall-cmd --get-active-zones</code></li>
<li><code>sudo firewall-cmd --permanent --add-service=samba</code>, <code>sudo firewall-cmd --reload</code></li>
<li>Zone <code>dmz</code>: <code>--change-interface=eth1</code>, <code>--remove-service=ssh</code>, <code>--add-service=http</code>, all with <code>--permanent</code>, then <code>--reload</code></li>
<li><code>--add-rich-rule=...</code>, <code>--remove-service=ssh</code>, both permanent, <code>--reload</code></li>
<li><code>sudo firewall-cmd --add-port=8080/tcp --timeout=300</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To switch on a firewall over SSH and stay connected</li>
<li>To open, limit and close ports with <code>ufw</code></li>
<li>What zones are, and how <code>firewalld</code> uses them</li>
<li>The difference between now and for good</li>
</ul>
<h2 id="s-two-helpers-one-kernel">Two helpers, one kernel</h2>
<p>Few people write rules for netfilter by hand. Most servers have a program that does it for them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>ufw</th>
<th>firewalld</th>
</tr>
</thead>
<tbody><tr>
<td>Name</td>
<td>Uncomplicated Firewall</td>
<td></td>
</tr>
<tr>
<td>Found on</td>
<td>Ubuntu, Debian</td>
<td>Red Hat, Fedora, SUSE and their relatives</td>
</tr>
<tr>
<td>Idea</td>
<td>a list of rules, the first one that fits wins</td>
<td>zones with services</td>
</tr>
<tr>
<td>Command</td>
<td><code>ufw</code></td>
<td><code>firewall-cmd</code></td>
</tr>
<tr>
<td>Is it on at the start?</td>
<td>no</td>
<td>yes</td>
</tr>
</tbody></table></div>
<p>Both only write rules for the kernel. You can see them with <code>sudo iptables -S</code> or <code>sudo nft list ruleset</code>. Use one of them on a server, never both.</p>
<h2 id="s-switching-it-on-without-locking-yourself-out">Switching it on without locking yourself out</h2>
<p>A server far away has one door: SSH. If your own firewall closes it, somebody has to walk to the machine, or you need the <strong>emergency console</strong> of the data centre. Everybody does this once. So:</p>
<ol>
<li><code>sudo ufw allow OpenSSH</code>. First the door.</li>
<li><code>sudo ufw enable</code>. ufw asks whether you are sure.</li>
<li><strong>Keep this window open.</strong> Try a new login in a second one.</li>
<li>Only if that works, close the first one.</li>
</ol>
<p>Why does the old window survive a mistake? ufw accepts all packets of known connections, before it reads your rules (lab 7). A new login is a new connection, and is checked. So a mistake shows itself only at the next login, perhaps tomorrow.</p>
<p>There is also a parachute. Before a risky change, plan the way back:</p>
<pre><code>echo &quot;ufw disable&quot; | sudo at now + 10 minutes
</code></pre>
<p>If everything is fine, delete the job with <code>atrm</code>. If not, wait ten minutes.</p>
<h2 id="s-ufw-in-daily-work">ufw in daily work</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo ufw status verbose</code></td>
<td>on or off, defaults, rules</td>
</tr>
<tr>
<td><code>sudo ufw default deny incoming</code></td>
<td>the default already: what no rule allows is forbidden</td>
</tr>
<tr>
<td><code>sudo ufw allow 443/tcp</code></td>
<td>open a port for everybody</td>
</tr>
<tr>
<td><code>sudo ufw allow from 10.20.4.0/24 to any port 22 proto tcp</code></td>
<td>only for some</td>
</tr>
<tr>
<td><code>sudo ufw limit 22/tcp</code></td>
<td>open, but refuse an address that begins 6 connections in 30 seconds</td>
</tr>
<tr>
<td><code>sudo ufw deny from 203.0.113.9</code></td>
<td>forbid silently</td>
</tr>
<tr>
<td><code>sudo ufw reject out 25/tcp</code></td>
<td>forbid outgoing mail, with an answer</td>
</tr>
<tr>
<td><code>sudo ufw insert 1 deny from ...</code></td>
<td>put a rule at the top</td>
</tr>
<tr>
<td><code>sudo ufw status numbered</code>, <code>sudo ufw delete 3</code></td>
<td>delete by number</td>
</tr>
<tr>
<td><code>sudo ufw delete allow OpenSSH</code></td>
<td>delete by its words</td>
</tr>
<tr>
<td><code>sudo ufw reset</code></td>
<td>everything back to the beginning</td>
</tr>
</tbody></table></div>
<p><code>(v6)</code> in the list is the same rule for IPv6. ufw makes both by itself. When you delete by number, delete both.</p>
<p><strong>Application profiles</strong> are names for ports: <code>sudo ufw app list</code> shows them, <code>sudo ufw app info &quot;Nginx Full&quot;</code> what is behind one. A name with a space needs quotes.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Profile</th>
<th>Ports</th>
</tr>
</thead>
<tbody><tr>
<td><code>OpenSSH</code></td>
<td>22/tcp</td>
</tr>
<tr>
<td><code>Nginx HTTP</code></td>
<td>80/tcp</td>
</tr>
<tr>
<td><code>Nginx HTTPS</code></td>
<td>443/tcp</td>
</tr>
<tr>
<td><code>Nginx Full</code></td>
<td>80 and 443/tcp</td>
</tr>
</tbody></table></div>
<p>The order counts, as always. A rule for &quot;everything from this address&quot; must stand before the one that allows port 80 for all.</p>
<h2 id="s-the-log-of-ufw">The log of ufw</h2>
<p>What the default denies is written into <code>/var/log/ufw.log</code> and into the log of the kernel (<code>sudo journalctl -k</code>). At the level <code>low</code>, there are at most a few lines per minute.</p>
<pre><code>[UFW BLOCK] IN=eth0 OUT= MAC=... SRC=10.20.30.80 DST=10.20.8.20 LEN=60 ... PROTO=TCP SPT=48812 DPT=23 ... SYN URGP=0
</code></pre>
<p>Read it as: from <code>SRC</code>, to port <code>DPT</code>. A single line means nothing. The same address again and again, or one address at many ports, is worth a look. Port 23 is Telnet. Malicious programs for cameras and routers look for it, because old devices still have factory passwords there. In autumn 2016, the malware Mirai collected more than half a million devices in this way.</p>
<h2 id="s-zones-in-firewalld">Zones in firewalld</h2>
<p>firewalld asks first: <strong>where does the packet come from?</strong> Each network card, or each source address, belongs to a zone. The zone says what is allowed.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Zone</th>
<th>Thought for</th>
<th>Open at the start</th>
</tr>
</thead>
<tbody><tr>
<td><code>drop</code></td>
<td>nobody. No answer at all</td>
<td>nothing</td>
</tr>
<tr>
<td><code>block</code></td>
<td>nobody, but with a refusal</td>
<td>nothing</td>
</tr>
<tr>
<td><code>public</code></td>
<td>networks that you do not trust. The default</td>
<td>ssh</td>
</tr>
<tr>
<td><code>dmz</code></td>
<td>servers that strangers may reach</td>
<td>ssh</td>
</tr>
<tr>
<td><code>work</code>, <code>home</code>, <code>internal</code></td>
<td>networks that you trust a little</td>
<td>ssh and some more</td>
</tr>
<tr>
<td><code>trusted</code></td>
<td>everything is allowed</td>
<td>everything</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo firewall-cmd --get-active-zones</code></td>
<td>which card is where?</td>
</tr>
<tr>
<td><code>sudo firewall-cmd --zone=dmz --list-all</code></td>
<td>what is open there?</td>
</tr>
<tr>
<td><code>sudo firewall-cmd --zone=dmz --change-interface=eth1</code></td>
<td>move a card</td>
</tr>
<tr>
<td><code>sudo firewall-cmd --zone=dmz --add-service=http</code></td>
<td>open a service. The list: <code>--get-services</code></td>
</tr>
<tr>
<td><code>sudo firewall-cmd --add-port=8080/tcp</code></td>
<td>open a port, in the default zone</td>
</tr>
<tr>
<td><code>sudo firewall-cmd --zone=dmz --remove-service=ssh</code></td>
<td>close it</td>
</tr>
</tbody></table></div>
<p>Without <code>--zone</code>, the command means the default zone.</p>
<p>A <strong>rich rule</strong> says more than &quot;open for all&quot;:</p>
<pre><code>sudo firewall-cmd --add-rich-rule=&#39;rule family=&quot;ipv4&quot; source address=&quot;10.20.4.21&quot; service name=&quot;ssh&quot; accept&#39;
</code></pre>
<p>It only helps if the wide rule is gone. As long as the service <code>ssh</code> is in the zone, everybody gets in.</p>
<h2 id="s-now-or-for-good">Now or for good</h2>
<p>firewalld keeps two sets of settings:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Runtime</th>
<th>Permanent</th>
</tr>
</thead>
<tbody><tr>
<td>Counts</td>
<td>now</td>
<td>after <code>--reload</code> or a restart</td>
</tr>
<tr>
<td>Changed by</td>
<td>the command alone</td>
<td>the command with <code>--permanent</code></td>
</tr>
<tr>
<td>Stands in</td>
<td>memory</td>
<td><code>/etc/firewalld/</code></td>
</tr>
</tbody></table></div>
<p>This is a safety net. Try something without <code>--permanent</code>. If it goes wrong, <code>sudo firewall-cmd --reload</code> brings back what was. If it is good, there are two ways to keep it:</p>
<pre><code>sudo firewall-cmd --permanent --add-service=samba      (and then --reload)
sudo firewall-cmd --runtime-to-permanent               (keeps everything that is running)
</code></pre>
<p>The classic fault: somebody opens a port, tests it, is happy, and forgets <code>--permanent</code>. Months later the server restarts, and nobody knows why the service is gone.</p>
<p><code>--timeout=300</code> opens something for 300 seconds. Then it closes by itself. That is ideal for tests, and for the repair man.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://help.ubuntu.com/community/UFW" target="_blank" rel="noopener noreferrer">Ubuntu: ufw, the community help</a></li>
<li><a href="https://firewalld.org/documentation/" target="_blank" rel="noopener noreferrer">firewalld: documentation, zones and rich rules</a></li>
<li><a href="https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_firewalls_and_packet_filters/using-and-configuring-firewalld_firewall-packet-filters" target="_blank" rel="noopener noreferrer">Red Hat: Using and configuring firewalld</a></li>
<li><a href="https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis" target="_blank" rel="noopener noreferrer">Understanding the Mirai Botnet, USENIX Security 2017</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"06-windows-firewall",title:"Windows Defender Firewall",summary:"Mary's laptop shows its doors to every network it visits. Switch its firewall on, find the hole that somebody left behind, open exactly one port for the colleagues, and read in the log who is knocking.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["windows","defender firewall","powershell","profiles","netsh","pfirewall.log","remote desktop"],objectives:["Explain the three profiles","Find risky rules with PowerShell","Write rules for ports","programs and addresses","Explain why a block rule always wins","Read the firewall log","Save all rules in a file"],standards:{nist:["SP 800-41"],cis:["Control 4","Control 13"],mitre_attack:["M1037","M1035","T1021.001","T1021.002","T1562.004","T1046"]},lesson:"lesson.md",desktop:{machine:"win",kits:["fwwin"],term:"psadmin",apps:["psadmin","firewall","peers","guide"],open:["firewall"],banner:!1,notify:{title:"A laptop that travels",body:"Mary: I take this laptop to hotels and to the harbour café. Martin says that its firewall looks strange. And Paige needs the berth plan, which runs here on port 8080.",icon:"firewall"},fwprofiles:{Public:!1},net:{cat:"Public",conns:[{lport:8080,pid:6120},{lport:3389,pid:1204}]},procs:[{pid:6120,ppid:3020,name:"berthd.exe",path:"C:\\Program Files\\BerthPlan\\berthd.exe",cmd:'"C:\\Program Files\\BerthPlan\\berthd.exe" --port 8080',rss:21400,since:"3h"},{pid:6344,ppid:3020,name:"faxlink.exe",path:"C:\\Program Files\\FaxLink\\faxlink.exe",cmd:'"C:\\Program Files\\FaxLink\\faxlink.exe"',rss:9800,since:"3h"}],files:[{path:"C:\\Program Files\\BerthPlan\\berthd.exe",exe:310},{path:"C:\\Program Files\\FaxLink\\faxlink.exe",exe:120},{path:"C:\\Backup\\readme.txt",content:`Copies of settings. One file per change, with the date in its name.
`}],fwrules:[{disp:"Quick fix",dir:"Inbound",act:"Allow",proto:"Any",lport:"Any",desc:"printer did not work, will clean up later"},{disp:"Hardening 2023",dir:"Inbound",act:"Block",proto:"TCP",lport:"445"},{disp:"FaxLink updates",dir:"Outbound",act:"Allow",proto:"TCP",prog:"C:\\Program Files\\FaxLink\\faxlink.exe"}],fwlab:{set:{"Remote Desktop - User Mode (TCP-In)":{on:!0}},peers:{"10.20.4.22":"Paige, WS-07","10.20.4.5":"Martin, ADM-01","10.20.30.15":"Guest Wi-Fi"},noise:[{from:"10.20.4.77",port:3389,every:3},{from:"10.20.4.31",port:137,proto:"UDP",every:11},{from:"10.20.4.22",port:8080,every:13},{from:"10.20.4.23",port:5353,proto:"UDP",every:17}],talk:[{prog:"C:\\Program Files\\FaxLink\\faxlink.exe",ip:"203.0.113.99",port:443,every:19,pid:6344}]}},checks:[{id:"active",title:"`Get-NetConnectionProfile` shows the network and its category. Which **profile** counts at the moment?",type:"answer_submitted",prompt:"Domain, Private or Public",accept:["public"],see:{t:"Three profiles",id:"s-three-profiles"},near:[{k:"ans",v:"private",html:"That would be the right one for the office, but look at <code>NetworkCategory</code>."},{k:"ans",v:"domain",html:"Domain counts only when the computer sees the sign-in server of its company."}],hints:["Type <code>Get-NetConnectionProfile</code>.","Look at the line <code>NetworkCategory</code>.","The category is <strong>Public</strong>, so the profile Public counts"],learnHtml:"The same laptop needs few open doors in a café and some more in the office. So Windows first decides what kind of network it is in.",answer:{v:"public"},titleHtml:"<code>Get-NetConnectionProfile</code> shows the network and its category. Which <strong>profile</strong> counts at the moment?"},{id:"enable",title:"`Get-NetFirewallProfile` shows that exactly this one is switched off. Switch the firewall **on**, for all three profiles",type:"simulated_state",condition:"fwon()",see:{t:"Three profiles",id:"s-three-profiles"},near:[{k:"if",cond:"typed(/Set-NetFirewallProfile.*false/i)",html:"<code>False</code> switches it off. The task needs <code>True</code>."},{k:"if",cond:"typed(/Set-NetFirewallProfile/i) && !fwon()",html:"At least one profile is still off. Look with <code>Get-NetFirewallProfile | Format-Table Name, Enabled</code>."}],hints:["See the state with <code>Get-NetFirewallProfile | Format-Table Name, Enabled</code>.","The command to change it is <code>Set-NetFirewallProfile</code>, with <code>-Profile</code> and <code>-Enabled True</code>.","<code>Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled True</code>"],learnHtml:"The profile that counts is the one that is off. So at this moment, there is no protection at all.",answer:{cmds:["Get-NetFirewallProfile | Format-Table Name, Enabled","Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled True"]},titleHtml:"<code>Get-NetFirewallProfile</code> shows that exactly this one is switched off. Switch the firewall <strong>on</strong>, for all three profiles"},{id:"trust",title:"The laptop is in the office now, and this network is trusted. Set its category to **Private**",type:"simulated_state",condition:"fwcat(Private)",see:{t:"Three profiles",id:"s-three-profiles"},near:[{k:"if",cond:"typed(/NetworkCategory +Domain/i)",html:"You cannot choose Domain yourself. Windows sets it when it sees the sign-in server. Take <code>Private</code>."}],hints:["<code>Get-NetConnectionProfile</code> shows the name of the network card, in <code>InterfaceAlias</code>.","Use <code>Set-NetConnectionProfile</code> with <code>-NetworkCategory</code>.","<code>Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private</code>"],learnHtml:"In the office, a few services should be reachable. Their rules count only for the profile Private, so tell Windows where it is.",answer:{cmds:["Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private"]},titleHtml:"The laptop is in the office now, and this network is trusted. Set its category to <strong>Private</strong>"},{id:"hole",title:"One enabled inbound rule allows everything: every program, every port, every address. What is its **DisplayName**?",type:"answer_submitted",prompt:"Name of the rule",accept:["quick fix"],see:{t:"Finding the holes",id:"s-finding-the-holes"},near:[{k:"ans",v:"tidebrowser",html:"This one has any port, but only for one program. Look for a rule without any limit."},{k:"ans",v:"hardening 2023",html:"This rule blocks. Look for one that allows."},{k:"ans",v:"remote desktop - user mode (tcp-in)",html:"It is open for every address, but only for one port. There is something worse."}],hints:["List them: <code>Get-NetFirewallRule -Enabled True -Direction Inbound -Action Allow | Format-Table DisplayName, Profile</code>. Or open the window <code>Windows Defender Firewall</code>, and there <code>Inbound Rules</code>.","The port is in a filter: <code>Get-NetFirewallRule -DisplayName &quot;...&quot; | Get-NetFirewallPortFilter</code>.","Protocol Any, ports Any, address Any, and a strange description: it is <strong>Quick fix</strong>"],learnHtml:"Most rules are harmless. Look for the one that has no limits: no port, no address, no program.",answer:{v:"quick fix"},titleHtml:"One enabled inbound rule allows everything: every program, every port, every address. What is its <strong>DisplayName</strong>?"},{id:"close",title:"Nobody remembers why. Remove this rule, or switch it off",type:"simulated_state",condition:"fwon() && nofwin(10.20.4.22, 135) && nofwin(10.20.30.15, 135)",see:{t:"Finding the holes",id:"s-finding-the-holes"},near:[{k:"if",cond:"fwact(Quick fix, Block)",html:"The rule blocks everything now, and block always wins. No other rule could open anything. Delete it."},{k:"if",cond:"fwact(Quick fix, Allow) && typed(/Set-NetFirewallRule.*Quick/i)",html:"You have changed the rule, but a colleague still reaches port 135. The task wants it gone."}],hints:["<code>Disable-NetFirewallRule</code> switches a rule off, <code>Remove-NetFirewallRule</code> deletes it.","Both take <code>-DisplayName</code>. Put a name with spaces into quotes.","<code>Remove-NetFirewallRule -DisplayName &quot;Quick fix&quot;</code>"],learnHtml:"The description says &quot;will clean up later&quot;. Later is now. If you are not sure, switch a rule off first, and delete it a week later.",answer:{cmds:['Remove-NetFirewallRule -DisplayName "Quick fix"']},titleHtml:"Nobody remembers why. Remove this rule, or switch it off"},{id:"berth",title:"Paige needs the berth plan. Allow **TCP 8080** from the own network only. Then test it in the window `Other computers`: Paige gets in, the guest Wi-Fi does not",type:"simulated_state",condition:"fwon() && fwin(10.20.4.22, 8080) && nofwin(10.20.30.15, 8080) && nofwin(10.20.4.22, 135)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"fwin(10.20.30.15, 8080)",html:"The guests can reach the plan, too. The rule needs <code>-RemoteAddress LocalSubnet</code>. Change it with <code>Set-NetFirewallRule</code>."},{k:"if",cond:"typed(/New-NetFirewallRule.*RemotePort +8080/i) && nofwin(10.20.4.22, 8080)",html:"For an inbound rule, your own port is the <code>-LocalPort</code>. The remote port is a random number on Paige&#39;s side."},{k:"if",cond:"typed(/New-NetFirewallRule.*8080/i) && typed(/Direction +Outbound/i) && nofwin(10.20.4.22, 8080)",html:"Paige comes to you, so the direction is <code>Inbound</code>."},{k:"if",cond:"typed(/New-NetFirewallRule.*8080/i) && nofwin(10.20.4.22, 8080)",html:"There is a rule, but Paige does not get in. Check protocol, port, address and profile in the window <code>Windows Defender Firewall</code>."}],hints:["You need <code>New-NetFirewallRule</code> with <code>-Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow</code>.","The own network is <code>-RemoteAddress LocalSubnet</code>, or <code>10.20.4.0/24</code>.","<code>New-NetFirewallRule -DisplayName &quot;Berth plan&quot; -Direction Inbound -Protocol TCP -LocalPort 8080 -RemoteAddress LocalSubnet -Action Allow</code>"],learnHtml:"The program is running and listening on port 8080. Now the firewall must let the right people in: the own network, <code>10.20.4.0/24</code>.",answer:{cmds:['New-NetFirewallRule -DisplayName "Berth plan" -Direction Inbound -Protocol TCP -LocalPort 8080 -RemoteAddress LocalSubnet -Action Allow']},titleHtml:"Paige needs the berth plan. Allow <strong>TCP 8080</strong> from the own network only. Then test it in the window <code>Other computers</code>: Paige gets in, the guest Wi-Fi does not"},{id:"rdp",title:"Remote Desktop listens to the whole world. Change the rule `Remote Desktop - User Mode (TCP-In)`, so that only Martin gets in, from `10.20.4.5`",type:"simulated_state",condition:"fwon() && fwin(10.20.4.5, 3389) && nofwin(10.20.4.22, 3389) && nofwin(10.20.30.15, 3389)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"nofwin(10.20.4.5, 3389) && nofwin(10.20.4.22, 3389)",html:"Now nobody gets in, Martin neither. The rule must stay enabled and allow <code>10.20.4.5</code>."},{k:"if",cond:"fwin(10.20.4.5, 3389) && fwin(10.20.4.22, 3389) && typed(/3389/)",html:"Paige still gets in. A second rule does not make the first one smaller. Change the address in the old rule."}],hints:["You do not need a new rule. Change the old one with <code>Set-NetFirewallRule</code>.","The parameter is <code>-RemoteAddress 10.20.4.5</code>.","<code>Set-NetFirewallRule -DisplayName &quot;Remote Desktop - User Mode (TCP-In)&quot; -RemoteAddress 10.20.4.5</code>"],learnHtml:"Whoever has a password, could sign in to this laptop from everywhere. Only Martin needs that.",answer:{cmds:['Set-NetFirewallRule -DisplayName "Remote Desktop - User Mode (TCP-In)" -RemoteAddress 10.20.4.5']},titleHtml:"Remote Desktop listens to the whole world. Change the rule <code>Remote Desktop - User Mode (TCP-In)</code>, so that only Martin gets in, from <code>10.20.4.5</code>"},{id:"loser",title:"Martin's backup needs port 445. There is an enabled rule that allows it, but he does not get in! Which **other rule** wins?",type:"answer_submitted",prompt:"Name of the rule",accept:["hardening 2023"],see:{t:"Block always wins",id:"s-block-always-wins"},near:[{k:"ans",v:"file and printer sharing (smb-in)",html:"This one allows port 445. Which rule blocks it?"}],hints:["Try it: window <code>Other computers</code>, sit down at Martin&#39;s computer, port 445.","A block rule beats every allow rule. <code>Get-NetFirewallRule -Action Block -Enabled True</code> lists them.","It is <strong>Hardening 2023</strong>"],learnHtml:"Two rules talk about port 445. On this firewall, one of them is always stronger, wherever it stands.",answer:{v:"hardening 2023"},titleHtml:"Martin&#39;s backup needs port 445. There is an enabled rule that allows it, but he does not get in! Which <strong>other rule</strong> wins?"},{id:"smb",title:"Repair it: port 445 for `10.20.4.5`, and for nobody else",type:"simulated_state",condition:"fwon() && fwin(10.20.4.5, 445) && nofwin(10.20.4.22, 445) && nofwin(10.20.30.15, 445)",see:{t:"Block always wins",id:"s-block-always-wins"},near:[{k:"if",cond:"fwin(10.20.4.5, 445) && fwin(10.20.4.22, 445)",html:"Martin gets in, but Paige does, too. Limit the allow rule to <code>10.20.4.5</code>."},{k:"if",cond:"fwact(Hardening 2023, Block) && typed(/Set-NetFirewallRule.*SMB-In/i)",html:"The allow rule is right, but the block rule still wins. Switch <code>Hardening 2023</code> off."},{k:"if",cond:"fwact(Hardening 2023, Allow)",html:"Now this rule allows port 445 for everybody. Disable it instead."}],hints:["First take the block rule away: <code>Disable-NetFirewallRule -DisplayName &quot;Hardening 2023&quot;</code>.","Then the allow rule must be narrower. Its name is <code>File and Printer Sharing (SMB-In)</code>.","<code>Set-NetFirewallRule -DisplayName &quot;File and Printer Sharing (SMB-In)&quot; -RemoteAddress 10.20.4.5</code>"],learnHtml:"Somebody wanted to be careful in 2023, and has blocked everybody. The good solution has only one rule: an allow rule with one address. The default does the rest.",answer:{cmds:['Disable-NetFirewallRule -DisplayName "Hardening 2023"','Set-NetFirewallRule -DisplayName "File and Printer Sharing (SMB-In)" -RemoteAddress 10.20.4.5']},titleHtml:"Repair it: port 445 for <code>10.20.4.5</code>, and for nobody else"},{id:"fax",title:"An old program, `C:\\Program Files\\FaxLink\\faxlink.exe`, still talks to the internet. Block it **outbound**, the whole program",type:"simulated_state",condition:"fwon() && nofwout(C:\\Program Files\\FaxLink\\faxlink.exe, 203.0.113.99, 443) && nofwout(C:\\Program Files\\FaxLink\\faxlink.exe, 198.51.100.10, 80) && fwout(C:\\Program Files\\Tidebrowser\\browser.exe, 198.51.100.10, 443)",see:{t:"Programs that talk outside",id:"s-programs-that-talk-outside"},near:[{k:"if",cond:"nofwout(C:\\Program Files\\Tidebrowser\\browser.exe, 198.51.100.10, 443)",html:"Now the browser is blocked, too. The rule needs <code>-Program</code>, otherwise it hits every program."},{k:"if",cond:"typed(/New-NetFirewallRule.*faxlink/i) && fwout(C:\\Program Files\\FaxLink\\faxlink.exe, 203.0.113.99, 443)",html:"The program still gets out. Is the direction <code>Outbound</code>, the action <code>Block</code>, and the path exactly right?"},{k:"if",cond:"nofwout(C:\\Program Files\\FaxLink\\faxlink.exe, 203.0.113.99, 443) && fwout(C:\\Program Files\\FaxLink\\faxlink.exe, 198.51.100.10, 80)",html:"You have blocked one port or one address. The whole program should stay inside, so leave out port and address."}],hints:["<code>New-NetFirewallRule</code> with <code>-Direction Outbound</code>, <code>-Program</code> and <code>-Action Block</code>.","The path has spaces, so it needs quotes.","<code>New-NetFirewallRule -DisplayName &quot;Stop FaxLink&quot; -Direction Outbound -Program &quot;C:\\Program Files\\FaxLink\\faxlink.exe&quot; -Action Block</code>"],learnHtml:"Outbound, everything is allowed by default, so here you need a block rule. Use the path of the program, then it does not matter which port it takes.",answer:{cmds:['New-NetFirewallRule -DisplayName "Stop FaxLink" -Direction Outbound -Program "C:\\Program Files\\FaxLink\\faxlink.exe" -Action Block']},titleHtml:"An old program, <code>C:\\Program Files\\FaxLink\\faxlink.exe</code>, still talks to the internet. Block it <strong>outbound</strong>, the whole program"},{id:"log",title:"Let the active profile write **dropped** packets into the log",type:"simulated_state",condition:"fwlog(Private)",see:{t:"The log",id:"s-the-log"},near:[{k:"if",cond:"fwlog(Public) && !fwlog(Private)",html:"You have switched on the log for Public. At the moment, Private counts."},{k:"if",cond:"typed(/LogAllowed/i) && !fwlog(Private)",html:"<code>-LogAllowed</code> writes down what is allowed. You need <code>-LogBlocked</code>."}],hints:["The log is a setting of the profile, so the command is <code>Set-NetFirewallProfile</code>.","The parameter is <code>-LogBlocked True</code>.","<code>Set-NetFirewallProfile -Profile Private -LogBlocked True</code>"],learnHtml:"The firewall has always blocked silently. Now it should say what it does.",answer:{cmds:["Set-NetFirewallProfile -Profile Private -LogBlocked True"]},titleHtml:"Let the active profile write <strong>dropped</strong> packets into the log"},{id:"scanner",title:"Wait some seconds, and read `C:\\Windows\\System32\\LogFiles\\Firewall\\pfirewall.log`. Which address knocks at port `3389`, again and again?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.77"],see:{t:"The log",id:"s-the-log"},near:[{k:"ans",v:"10.20.4.112",html:"This is Mary&#39;s own laptop, the destination."},{k:"ans",v:"10.20.4.31",html:"This one only looks for names, on port 137. That is normal noise in a Windows network."},{k:"ans",v:"10.20.4.5",html:"This is Martin, and he may use port 3389. Who is dropped?"}],hints:["<code>Get-Content C:\\Windows\\System32\\LogFiles\\Firewall\\pfirewall.log -Tail 20</code>. If there are no lines yet, wait a few seconds.","The fifth column is the source, the eighth is the destination port. Look for 3389.","It is <strong>10.20.4.77</strong>, every three seconds. Nobody in the office knows this address, so it is time to find the computer"],learnHtml:"Every line is one packet that was thrown away. Compare source address and destination port.",answer:{v:"10.20.4.77"},titleHtml:"Wait some seconds, and read <code>C:\\Windows\\System32\\LogFiles\\Firewall\\pfirewall.log</code>. Which address knocks at port <code>3389</code>, again and again?"},{id:"backup",title:"The rules are good now. Save all of them in a file in `C:\\Backup`, with `netsh advfirewall export`",type:"simulated_state",condition:"fw-export ~ /backup/i",see:{t:"netsh, export and import",id:"s-netsh-export-and-import"},near:[{k:"if",cond:"fw-export && !(fw-export ~ /backup/i)",html:"Exported, but not into <code>C:\\Backup</code>."}],hints:["The command begins with <code>netsh advfirewall export</code>.","Then follows the whole path of the file.","<code>netsh advfirewall export C:\\Backup\\firewall.wfw</code>"],learnHtml:"Before the next person has a &quot;quick fix&quot;, keep the good state. One file contains all rules and the settings of the three profiles.",answer:{cmds:["netsh advfirewall export C:\\Backup\\firewall.wfw"]},titleHtml:"The rules are good now. Save all of them in a file in <code>C:\\Backup</code>, with <code>netsh advfirewall export</code>"}],flags:[],quiz:[{id:"q1",prompt:"You sit in a café, and Windows asks what kind of network this is. What do you choose?",options:["Domain, because you work for a company","Public, because strangers are there","It does not matter, the rules are the same","Private, because it is your private laptop"],correct:1,explanation:"The profile Public has the fewest open doors. Rules that are meant for the office do not count there.",promptHtml:"You sit in a café, and Windows asks what kind of network this is. What do you choose?",optionsHtml:["Domain, because you work for a company","Public, because strangers are there","It does not matter, the rules are the same","Private, because it is your private laptop"],explHtml:"The profile Public has the fewest open doors. Rules that are meant for the office do not count there."},{id:"q2",prompt:"One rule allows port 445 for Martin, another one blocks port 445 for everybody. What happens when Martin tries?",options:["Windows asks Mary","He is blocked. Block wins, in any order","The rule that was written first decides","He gets in, because his rule is more exact"],correct:1,explanation:"Unlike iptables or a Seawall, Windows has no order. All rules are looked at, and one matching block is enough.",promptHtml:"One rule allows port 445 for Martin, another one blocks port 445 for everybody. What happens when Martin tries?",optionsHtml:["Windows asks Mary","He is blocked. Block wins, in any order","The rule that was written first decides","He gets in, because his rule is more exact"],explHtml:"Unlike iptables or a Seawall, Windows has no order. All rules are looked at, and one matching block is enough."},{id:"q3",prompt:"No rule fits. What does Windows do by default?",options:["It blocks inbound and allows outbound","It allows in both directions","It blocks in both directions","It allows inbound and blocks everything outbound"],correct:0,explanation:"That is why you mostly write allow rules for inbound, and block rules for outbound.",promptHtml:"No rule fits. What does Windows do by default?",optionsHtml:["It blocks inbound and allows outbound","It allows in both directions","It blocks in both directions","It allows inbound and blocks everything outbound"],explHtml:"That is why you mostly write allow rules for inbound, and block rules for outbound."},{id:"q4",prompt:"Why should you test a rule from another computer?",options:["Because PowerShell is slow on the same computer","Because your own packets skip the firewall","Because Test-NetConnection needs two network cards","Because the log is only written for strangers"],correct:1,explanation:"A connection from a computer to itself never leaves it. It works even when the firewall blocks everybody else.",promptHtml:"Why should you test a rule from another computer?",optionsHtml:["Because PowerShell is slow on the same computer","Because your own packets skip the firewall","Because Test-NetConnection needs two network cards","Because the log is only written for strangers"],explHtml:"A connection from a computer to itself never leaves it. It works even when the firewall blocks everybody else."},{id:"q5",prompt:"What is good about a rule for a **program**, compared with a rule for a port?",options:["It is faster than a rule for a port","The program cannot be attacked any more from outside","It also works when the firewall is off","The port is open only for this program"],correct:3,explanation:"If another program starts to listen on the same port, the rule does not help it. You can also combine program, port and address in one rule.",promptHtml:"What is good about a rule for a <strong>program</strong>, compared with a rule for a port?",optionsHtml:["It is faster than a rule for a port","The program cannot be attacked any more from outside","It also works when the firewall is off","The port is open only for this program"],explHtml:"If another program starts to listen on the same port, the rule does not help it. You can also combine program, port and address in one rule."}],groups:[{title:"Which network is this?",checks:["active","enable","trust"]},{title:"Closing",checks:["hole","close"]},{title:"Opening, but only a little",checks:["berth","rdp","loser","smb"]},{title:"Out, and into the log",checks:["fax","log","scanner","backup"]}],walk:`<ol>
<li><code>Get-NetConnectionProfile</code>: the category is Public.</li>
<li><code>Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled True</code>.</li>
<li><code>Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private</code>.</li>
<li><code>Get-NetFirewallRule -Enabled True -Direction Inbound -Action Allow</code>, then the port filter of each: <code>Quick fix</code> has Any everywhere.</li>
<li><code>Remove-NetFirewallRule -DisplayName &quot;Quick fix&quot;</code>.</li>
<li><code>New-NetFirewallRule -DisplayName &quot;Berth plan&quot; -Direction Inbound -Protocol TCP -LocalPort 8080 -RemoteAddress LocalSubnet -Action Allow</code>.</li>
<li><code>Set-NetFirewallRule -DisplayName &quot;Remote Desktop - User Mode (TCP-In)&quot; -RemoteAddress 10.20.4.5</code>.</li>
<li><code>Get-NetFirewallRule -Action Block -Enabled True</code>: <code>Hardening 2023</code>.</li>
<li>Disable <code>Hardening 2023</code>, and set <code>-RemoteAddress 10.20.4.5</code> for <code>File and Printer Sharing (SMB-In)</code>.</li>
<li><code>New-NetFirewallRule -DisplayName &quot;Stop FaxLink&quot; -Direction Outbound -Program &quot;C:\\Program Files\\FaxLink\\faxlink.exe&quot; -Action Block</code>.</li>
<li><code>Set-NetFirewallProfile -Profile Private -LogBlocked True</code>.</li>
<li><code>Get-Content C:\\Windows\\System32\\LogFiles\\Firewall\\pfirewall.log -Tail 10</code>: <code>10.20.4.77</code>.</li>
<li><code>netsh advfirewall export C:\\Backup\\firewall.wfw</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the profiles Domain, Private and Public are for</li>
<li>To find dangerous rules among many harmless ones</li>
<li>To write rules for ports, addresses and programs</li>
<li>Why the order of the rules does not matter here</li>
<li>To read the log and to save your work</li>
</ul>
<h2 id="s-three-profiles">Three profiles</h2>
<p>Every Windows computer has a firewall of its own, the <strong>Windows Defender Firewall</strong>. A laptop meets many networks, so the firewall has three sets of settings, called <strong>profiles</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Profile</th>
<th>When it counts</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Domain</strong></td>
<td>the computer sees the sign-in server of its company. Windows chooses this itself</td>
</tr>
<tr>
<td><strong>Private</strong></td>
<td>a network that you trust, such as at home or in a small office</td>
</tr>
<tr>
<td><strong>Public</strong></td>
<td>everything else: hotel, café, train</td>
</tr>
</tbody></table></div>
<p>Only one profile counts for each connected network. The category of the network decides which one:</p>
<pre><code>Get-NetConnectionProfile
Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private
</code></pre>
<p>And this shows whether the firewall is on:</p>
<pre><code>Get-NetFirewallProfile | Format-Table Name, Enabled
Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled True
</code></pre>
<p>Do not switch the firewall off &quot;for a test&quot;. If something does not work, add a rule. Attackers switch it off, too, so a firewall that is off is a sign that you should follow.</p>
<h2 id="s-finding-the-holes">Finding the holes</h2>
<p>By default, everything <strong>inbound</strong> is blocked, and everything <strong>outbound</strong> is allowed. Programs add rules during their installation, and people add rules when they are in a hurry. After some years there are hundreds.</p>
<pre><code>Get-NetFirewallRule -Enabled True -Direction Inbound -Action Allow |
    Format-Table DisplayName, Profile
</code></pre>
<p>The rule itself does not show its port. Port, address and program are stored in <strong>filters</strong>, and you get them through the pipeline:</p>
<pre><code>Get-NetFirewallRule -DisplayName &quot;Quick fix&quot; | Get-NetFirewallPortFilter
Get-NetFirewallRule -DisplayName &quot;Quick fix&quot; | Get-NetFirewallAddressFilter
Get-NetFirewallRule -DisplayName &quot;Quick fix&quot; | Get-NetFirewallApplicationFilter
</code></pre>
<p>It also works the other way round. This finds all rules for port 3389:</p>
<pre><code>Get-NetFirewallPortFilter | Where-Object LocalPort -eq 3389 | Get-NetFirewallRule
</code></pre>
<p>A rule is dangerous when three times <strong>Any</strong> comes together: any port, any address, any program.</p>
<p>If you prefer windows: <code>wf.msc</code> opens <strong>Windows Defender Firewall with Advanced Security</strong>. It shows the same rules as a table.</p>
<h2 id="s-writing-rules">Writing rules</h2>
<pre><code>New-NetFirewallRule -DisplayName &quot;Berth plan&quot; -Direction Inbound \`
    -Protocol TCP -LocalPort 8080 -RemoteAddress LocalSubnet -Action Allow
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Parameter</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>-Direction</code></td>
<td><code>Inbound</code> or <code>Outbound</code></td>
</tr>
<tr>
<td><code>-LocalPort</code></td>
<td>the port on this computer. Used for inbound rules</td>
</tr>
<tr>
<td><code>-RemotePort</code></td>
<td>the port of the other side. Used for outbound rules</td>
</tr>
<tr>
<td><code>-RemoteAddress</code></td>
<td>an address, a network, or a word such as <code>LocalSubnet</code>, the own network</td>
</tr>
<tr>
<td><code>-Program</code></td>
<td>the full path of the program</td>
</tr>
<tr>
<td><code>-Profile</code></td>
<td>in which profiles the rule counts. Without it: in all</td>
</tr>
</tbody></table></div>
<p><code>Set-NetFirewallRule</code> changes a rule, <code>Disable-NetFirewallRule</code> switches it off, <code>Remove-NetFirewallRule</code> deletes it. Switching off is the careful way: if somebody complains tomorrow, you can switch it on again.</p>
<p><strong>Remote Desktop</strong> on port 3389 deserves special care. An open Remote Desktop is one of the most common ways into a company. Allow it from single addresses only, never from the internet.</p>
<h2 id="s-block-always-wins">Block always wins</h2>
<p>On many firewalls, the first matching rule decides. Windows is different. It looks at <strong>all</strong> rules that fit:</p>
<ol>
<li>Is there a <strong>block</strong> rule among them? Then the packet is blocked.</li>
<li>Otherwise, is there an <strong>allow</strong> rule? Then it is allowed.</li>
<li>Otherwise, the default counts.</li>
</ol>
<p>So &quot;allow Martin, block the rest&quot; does not work with two rules. The block rule also hits Martin. You need only one rule: allow, with the address of Martin. The rest is blocked by the default anyway.</p>
<h2 id="s-programs-that-talk-outside">Programs that talk outside</h2>
<p>Outbound rules are used less often, but they are useful. You can stop a single program, whatever port it uses:</p>
<pre><code>New-NetFirewallRule -DisplayName &quot;Stop X&quot; -Direction Outbound \`
    -Program &quot;C:\\Program Files\\X\\x.exe&quot; -Action Block
</code></pre>
<p>This is also a good emergency brake when a computer has caught malware. But it is only a brake: malware that has administrator rights can change the rules.</p>
<h2 id="s-the-log">The log</h2>
<p>Without a log you do not know what the firewall has blocked. It is off by default:</p>
<pre><code>Set-NetFirewallProfile -Profile Private -LogBlocked True
Get-Content C:\\Windows\\System32\\LogFiles\\Firewall\\pfirewall.log -Tail 20
</code></pre>
<p>The line <code>#Fields</code> at the top names the columns:</p>
<pre><code>2026-11-18 09:31:07 DROP TCP 10.20.4.77 10.20.4.112 51544 3389 52 S ... RECEIVE
</code></pre>
<p>Date, time, action, protocol, source, destination, source port, destination port. <code>RECEIVE</code> is inbound, <code>SEND</code> is outbound. One address that tries the same port again and again, or many ports one after the other, is worth a question.</p>
<p><code>Select-String</code> finds lines: <code>Get-Content ... | Select-String &quot;DROP TCP&quot;</code>.</p>
<h2 id="s-netsh-export-and-import">netsh, export and import</h2>
<p><code>netsh advfirewall</code> is older than the PowerShell commands, and works in every version of Windows. You will meet it in many scripts:</p>
<pre><code>netsh advfirewall show allprofiles
netsh advfirewall firewall show rule name=&quot;Berth plan&quot;
netsh advfirewall export C:\\Backup\\firewall.wfw
netsh advfirewall import C:\\Backup\\firewall.wfw
netsh advfirewall reset
</code></pre>
<p>Export before every larger change. <code>reset</code> brings back the state of the installation, and throws all your rules away.</p>
<p>In a company, the rules come from the domain through <strong>group policy</strong>. Then they are the same everywhere, and a local mistake cannot open a hole.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/" target="_blank" rel="noopener noreferrer">Microsoft Learn: Windows Firewall overview</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/netsecurity/new-netfirewallrule" target="_blank" rel="noopener noreferrer">Microsoft Learn: New-NetFirewallRule</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-advfirewall" target="_blank" rel="noopener noreferrer">Microsoft Learn: netsh advfirewall</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-41: Guidelines on Firewalls and Firewall Policy</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"07-stateful",title:"The memory of a firewall",summary:"A firewall that judges every packet alone has holes that you can walk through. Give it a memory, look into the table of known connections, end one of them, help FTP through, and see what happens when the table is full.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["conntrack","stateful","established","related","invalid","timeout","ftp helper","table full"],objectives:["Show why rules without memory are not enough","Read an entry of the connection table","End a connection that is already known","Explain NEW ESTABLISHED RELATED and INVALID","Set limits and timeouts, and recognise a full table"],standards:{mitre_attack:["T1205","T1498","M1037"],nist:["SP 800-41"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","pc1","web01","guest1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Rules from another time",body:"Martin: whoever wrote the rules of fw1 did not know that a firewall can remember connections. There are extra rules for all the answers. I have a bad feeling about them. Please have a look.",icon:"fwwall"},world:{admin:!0},stopped:["harbour-sync","nginx"],net:{me:"fw1",title:"fw1 between office, guests and servers",about:"Watch the packets at fw1. The table of known connections is on its command line.",lock:!0,ports:!0,protocols:!0,floods:[{node:"guest1",to:"10.20.8.20",port:80,rate:20,from:"10.20.30.0/24",after:"idle"}],devices:{pc1:{type:"pc",at:[80,70],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer in the office",services:{ssh:!0},hosts:{web01:"10.20.8.20",files01:"10.20.8.30"}},pc2:{type:"pc",at:[80,180],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige. It has a connection to web01 that stays open all day",visits:{to:"10.20.8.20",port:5432,every:900,burst:1,hold:8e4}},sw1:{type:"switch",at:[210,125]},guest1:{type:"laptop",at:[80,320],ip:"10.20.30.15/24",gw:"10.20.30.1",info:"A visitor",hosts:{web01:"10.20.8.20"}},fw1:{type:"firewall",os:"linux",at:[360,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.30.1/24"},eth2:{ip:"10.20.8.1/24"}},hosts:{web01:"10.20.8.20",files01:"10.20.8.30",pc1:"10.20.4.21"},services:{ssh:{run:"sshd"}},info:"The firewall. You sit at its console",nf:{ct:{max:300},rules:`*filter
:INPUT ACCEPT [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
-A FORWARD -s 10.20.4.0/24 -d 10.20.8.0/24 -p tcp -m multiport --dports 21,22,80,5432 -j ACCEPT
-A FORWARD -s 10.20.8.0/24 -d 10.20.4.0/24 -p tcp -m multiport --sports 21,22,80,5432 -m comment --comment "the answers" -j ACCEPT
-A FORWARD -s 10.20.30.0/24 -d 10.20.8.20/32 -p tcp -m tcp --dport 80 -j ACCEPT
-A FORWARD -s 10.20.8.20/32 -d 10.20.30.0/24 -p tcp -m tcp --sport 80 -m comment --comment "the answers" -j ACCEPT
-A FORWARD -s 10.20.4.0/24 -d 10.20.8.0/24 -p udp -m udp --dport 514 -j ACCEPT
COMMIT
`}},sw2:{type:"switch",at:[500,200]},web01:{type:"server",at:[630,110],ip:"10.20.8.20/24",gw:"10.20.8.1",info:"The web server",hosts:{pc1:"10.20.4.21"},services:{"5432":{name:"postgres"},http:{body:`Harbourline timetable
`},ssh:!0,"514/udp":{name:"rsyslogd"}}},files01:{type:"server",at:[630,290],ip:"10.20.8.30/24",gw:"10.20.8.1",info:"The old file server. It speaks FTP",run:["vsftpd"],linux:{files:[{path:"/home/learner/berths.csv",content:`berth,ship,from
4,Marlin,2026-11-18
7,Gannet,2026-11-19
`}]}}},cables:["pc1 sw1","pc2 sw1","sw1 fw1:eth0","guest1 fw1:eth1","fw1:eth2 sw2","web01 sw2","files01 sw2"]}},checks:[{id:"list",title:"Look into the table of known connections. Paige's computer (`10.20.4.22`) has a TCP connection open to `web01`. To which **port**?",detail:"`sudo conntrack -L`",type:"answer_submitted",prompt:"Port number",accept:["5432","postgresql"],see:{t:"The table of connections",id:"s-the-table-of-connections"},near:[{k:"cmd",re:"^conntrack ",fl:"",html:"Only root may see the table. Put <code>sudo</code> in front."},{k:"ans",v:"/^(3[2-9]|[45]\\d|60)\\d{3}$/i",html:"That is the source port of Paige&#39;s computer. Take the number behind <code>dport</code> in the first half."}],hints:["<code>sudo conntrack -L</code>. The password is <code>shellschool</code>.","Find the line that has <code>src=10.20.4.22</code> in its first half.","<code>dport=5432</code>, so the answer is <strong>5432</strong>. Paige works with the database."],learnHtml:"Every connection that passes the firewall has a line here. The first <code>src</code> is the one who began, the number behind <code>dport</code> in the first half is the door that he wanted.",answer:{v:"5432"},titleHtml:"Look into the table of known connections. Paige&#39;s computer (<code>10.20.4.22</code>) has a TCP connection open to <code>web01</code>. To which <strong>port</strong>?",detailHtml:"<code>sudo conntrack -L</code>"},{id:"sneak",title:"Imagine that `web01` belongs to an attacker. The servers should never begin a connection to the office. On `web01`, get through to SSH on `pc1` (port 22) all the same",detail:"Read rule 2 of the chain FORWARD. `nc` can choose its source port with `-p`",type:"simulated_state",condition:"ctLike(fw1, /ESTABLISHED|TIME_WAIT|CLOSE|FIN_WAIT|LAST_ACK/) && ctLike(fw1, /src=10\\.20\\.8\\.\\d+ dst=10\\.20\\.4\\.21 sport=\\d+ dport=22 src=/)",see:{t:"Without memory",id:"s-without-memory"},near:[{k:"cmd",re:"nc .*pc1 22$",fl:"",html:"Without the right source port you get stuck. Add <code>-p 80</code>, with <code>sudo</code> in front."},{k:"cmd",re:"nc .*-p 80 pc1 80",fl:"",html:"<code>-p 80</code> is your own port. The door that you want is 22: <code>pc1 22</code>."}],hints:["<code>sudo iptables -L FORWARD -n --line-numbers</code> on <code>terminal</code>: which source ports does rule 2 allow?","On <code>web01</code>, <code>nc -p 80</code> uses port 80 as its own port. The target is port 22 of <code>pc1</code>.","In the window <code>web01</code>: <code>sudo nc -v -w 2 -p 80 pc1 22</code>"],learnHtml:"Rule 2 trusts packets because of their <strong>source port</strong>. But the sender chooses it himself. Here you play the attacker, on your own practice server. Ports below 1024 need root rights, and an attacker on a server has them.",answer:{cmds:["[web01] sudo nc -v -w 2 -p 80 pc1 22"]},titleHtml:"Imagine that <code>web01</code> belongs to an attacker. The servers should never begin a connection to the office. On <code>web01</code>, get through to SSH on <code>pc1</code> (port 22) all the same",detailHtml:"Read rule 2 of the chain FORWARD. <code>nc</code> can choose its source port with <code>-p</code>"},{id:"memory",title:'Close this hole. Replace the two rules for "the answers" by **one** rule that asks the memory of the firewall',type:"simulated_state",condition:"says(web01, pc1, 22, timeout, 80) && says(web01, pc1, 22, timeout, 5432) && reach(pc1, web01, 80) && reach(guest1, web01, 80) && noruleLike(fw1, /sport/)",see:{t:"The four states",id:"s-the-four-states"},near:[{k:"if",cond:"says(web01, pc1, 22, open, 80) && fwLike(fw1, /ESTABLISHED/)",html:"The new rule is there, but the hole is still open. Delete the old rules with the comment &quot;the answers&quot;."},{k:"if",cond:"noreach(pc1, web01, 80) && noruleLike(fw1, /ESTABLISHED/)",html:"Now the answers do not come back any more. You need the rule with <code>--ctstate ESTABLISHED,RELATED</code>."},{k:"if",cond:"noreach(pc1, web01, 80)",html:"The office does not get to the web page any more. Did you delete one rule too many? After each deletion, the numbers change. Use Reset if you are lost."},{k:"if",cond:"fwLike(fw1, /--ctstate [\\w,]*NEW[\\w,]* -j ACCEPT/)",html:"A rule that accepts NEW for everything opens the firewall completely."}],hints:["First insert the new rule, then delete the two old ones. In this order nobody is cut off.","<code>sudo iptables -I FORWARD 1 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT</code>","Then <code>sudo iptables -L FORWARD -n --line-numbers</code>. The rules with <code>the answers</code> are now 3 and 5. Delete 5 first, then 3: <code>sudo iptables -D FORWARD 5</code>, <code>sudo iptables -D FORWARD 3</code>"],learnHtml:"The firewall knows who has begun each connection. So the answers need no description any more, only the question whether they belong to something known. This also makes the list shorter, and it is right for all future services.",answer:{cmds:["sudo iptables -I FORWARD 1 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT","sudo iptables -D FORWARD 5","sudo iptables -D FORWARD 3"]},titleHtml:"Close this hole. Replace the two rules for &quot;the answers&quot; by <strong>one</strong> rule that asks the memory of the firewall"},{id:"udp",title:"UDP has no connections, but the table has entries for it, too. On `pc1`: `echo test | nc -u -w 1 web01 514`. Which word stands in **brackets** in the new entry, because nobody has answered?",type:"answer_submitted",prompt:"One word",accept:["unreplied","[unreplied]"],see:{t:"The table of connections",id:"s-the-table-of-connections"},near:[{k:"ans",v:"assured",html:"This word would stand there if both sides had spoken for some time."}],hints:["Type the line from the task in the window <code>pc1</code>.","Then on the firewall: <code>sudo conntrack -L -p udp</code>. Be quick, this entry lives only 30 seconds.","In the middle stands <code>[UNREPLIED]</code>. The answer is <strong>UNREPLIED</strong>"],learnHtml:"UDP only sends. But if somebody asks a name server, the answer must come back. So the table waits a moment for an answer here, too. The log server never sends one.",answer:{v:"unreplied"},titleHtml:"UDP has no connections, but the table has entries for it, too. On <code>pc1</code>: <code>echo test | nc -u -w 1 web01 514</code>. Which word stands in <strong>brackets</strong> in the new entry, because nobody has answered?"},{id:"ban",title:"Paige's computer has a virus. Forbid **everything** from `10.20.4.22`. Then end the connection that it still has, by deleting its entry",type:"simulated_state",condition:"noreach(pc2, web01, 80) && noreach(pc2, web01, 5432) && noctLike(fw1, /ESTABLISHED src=10\\.20\\.4\\.22/) && reach(pc1, web01, 80)",see:{t:"The four states",id:"s-the-four-states"},near:[{k:"cmd",re:"iptables -A FORWARD .*10\\.20\\.4\\.22",fl:"",html:"At the end, this rule is never reached. Two rules above accept these packets. Use <code>-I FORWARD 1</code>."},{k:"if",cond:"noreach(pc2, web01, 80) && ctLike(fw1, /ESTABLISHED src=10\\.20\\.4\\.22/)",html:"The ban works for new connections. The old one still stands in the table: <code>sudo conntrack -D -s 10.20.4.22</code>"},{k:"if",cond:"noreach(pc1, web01, 80)",html:"Now the whole office is locked out. The ban should name only <code>10.20.4.22</code>."}],hints:["The ban must be the first rule of FORWARD.","<code>sudo iptables -I FORWARD 1 -s 10.20.4.22 -j DROP</code>","Then <code>sudo conntrack -D -s 10.20.4.22</code>"],learnHtml:"A rule at the end does nothing, because the packets of the running connection are accepted at the top. Even with a ban at the top, the entry stays in the table for days. If the ban is lifted tomorrow, the old connection goes on. Clear it away.",answer:{cmds:["sudo iptables -I FORWARD 1 -s 10.20.4.22 -j DROP","sudo conntrack -D -s 10.20.4.22"]},titleHtml:"Paige&#39;s computer has a virus. Forbid <strong>everything</strong> from <code>10.20.4.22</code>. Then end the connection that it still has, by deleting its entry"},{id:"ack",title:"On `guest1`: `sudo nmap -Pn -sA -p 80 web01` sends an ACK out of nowhere. What does nmap say about the port: is it filtered or not?",type:"answer_submitted",prompt:"One word from the column STATE",accept:["unfiltered"],see:{t:"The four states",id:"s-the-four-states"},near:[{k:"ans",v:"open",html:"An ACK scan cannot tell open from closed. Read the column STATE."},{k:"ans",v:"filtered",html:"That is what we want to reach in the next task. Read it once more."}],hints:["Type the command in the window <code>guest1</code>. It needs <code>sudo</code>.","The table of nmap has the columns PORT, STATE and SERVICE.","The state is <strong>unfiltered</strong>: the packet has passed the firewall"],learnHtml:"An ACK says &quot;I have received your packet&quot;. Without a connection, that is nonsense, and the server answers with a reset. For the attacker, any answer is good news: his packets get through the firewall.",answer:{v:"unfiltered"},titleHtml:"On <code>guest1</code>: <code>sudo nmap -Pn -sA -p 80 web01</code> sends an ACK out of nowhere. What does nmap say about the port: is it filtered or not?"},{id:"invalid",title:"Such packets should die at the firewall. Switch off the setting `net.netfilter.nf_conntrack_tcp_loose`, and drop everything with the state `INVALID` before all other rules",type:"simulated_state",condition:"ctval(fw1, loose, 0) && hits(fw1, /-A FORWARD .*INVALID.* -j DROP/) && reach(pc1, web01, 80)",see:{t:"The four states",id:"s-the-four-states"},near:[{k:"if",cond:"ctval(fw1, loose, 0) && fwLike(fw1, /INVALID.* -j DROP/)",html:"Everything is ready. Now send something invalid: repeat the scan on <code>guest1</code>."},{k:"if",cond:"ctval(fw1, loose, 1) && fwLike(fw1, /INVALID/)",html:"The rule is there, but Linux is still generous: <code>sudo sysctl -w net.netfilter.nf_conntrack_tcp_loose=0</code>"},{k:"if",cond:"fwLike(fw1, /-A INPUT .*INVALID/)",html:"The scan goes through the firewall, not to it. The rule belongs into FORWARD."}],hints:["Two steps: <code>sysctl -w</code>, and a rule with <code>--ctstate INVALID</code> at the top.","<code>sudo sysctl -w net.netfilter.nf_conntrack_tcp_loose=0</code>","<code>sudo iptables -I FORWARD 1 -m conntrack --ctstate INVALID -j DROP</code>, and then the scan on <code>guest1</code> once more. The task is done when the rule has met its first packet"],learnHtml:"With <code>tcp_loose</code>, Linux takes an unknown ACK for an old connection and makes an entry. Without it, such a packet is INVALID. Then one rule is enough to throw all of them away, before anything else is asked.",answer:{cmds:["sudo sysctl -w net.netfilter.nf_conntrack_tcp_loose=0","sudo iptables -I FORWARD 1 -m conntrack --ctstate INVALID -j DROP","[guest1] sudo nmap -Pn -sA -p 80 web01"]},titleHtml:"Such packets should die at the firewall. Switch off the setting <code>net.netfilter.nf_conntrack_tcp_loose</code>, and drop everything with the state <code>INVALID</code> before all other rules"},{id:"ftp",title:"On `pc1`: `curl ftp://learner:shellschool@files01/berths.csv` hangs. The login works, but the file comes over a **second** connection. Give the firewall the helper `ftp` for port 21, and fetch the file",detail:"Table `raw`, chain PREROUTING, target `CT --helper ftp`",type:"simulated_state",condition:"related(fw1) && fwLike(fw1, /-A PREROUTING .*--dport 21 -j CT --helper ftp/)",see:{t:"Helpers for difficult protocols",id:"s-helpers-for-difficult-protocols"},near:[{k:"if",cond:"fwLike(fw1, /CT --helper ftp/)",html:"The helper is there. Now fetch the file again on <code>pc1</code>. It works only for connections that begin from now on."},{k:"cmd",re:"--dports? .*(20|1024|30000|4\\d{4})",fl:"",html:"Opening all high ports would work, but it is a very big hole. Use the helper."},{k:"if",cond:"noruleLike(fw1, /ESTABLISHED/)",html:"The data connection counts as RELATED. Is there still a rule for <code>ESTABLISHED,RELATED</code>?"}],hints:["The table is <code>raw</code>, because the helper must be there before the table of connections looks at the packet.","<code>sudo iptables -t raw -A PREROUTING -p tcp --dport 21 -j CT --helper ftp</code>","Then, on <code>pc1</code>: <code>curl ftp://learner:shellschool@files01/berths.csv</code>"],learnHtml:"The helper reads along on port 21 and hears which port the server names for the file. For exactly this one connection it opens the door, and it counts as RELATED. Your rule from above accepts it.",answer:{cmds:["[pc1] curl ftp://learner:shellschool@files01/berths.csv","sudo iptables -t raw -A PREROUTING -p tcp --dport 21 -j CT --helper ftp","[pc1] curl ftp://learner:shellschool@files01/berths.csv"]},titleHtml:"On <code>pc1</code>: <code>curl ftp://learner:shellschool@files01/berths.csv</code> hangs. The login works, but the file comes over a <strong>second</strong> connection. Give the firewall the helper <code>ftp</code> for port 21, and fetch the file",detailHtml:"Table <code>raw</code>, chain PREROUTING, target <code>CT --helper ftp</code>"},{id:"days",title:"How many **seconds** does the firewall keep an established TCP connection in which nobody says anything?",detail:"`sysctl net.netfilter.nf_conntrack_tcp_timeout_established`",type:"answer_submitted",prompt:"Number of seconds",accept:["432000"],see:{t:"Timeouts",id:"s-timeouts"},near:[{k:"ans",v:"5",html:"That is the number of days. The setting counts in seconds."}],hints:["The name of the setting stands in the task.","<code>sysctl net.netfilter.nf_conntrack_tcp_timeout_established</code>","The number is <strong>432000</strong>. Divided by 86400, that is five days"],learnHtml:"Five days without a single packet: computers have been restarted, people have moved, and the entry is still there. The value is so high because a wrong end would hurt more than a long wait.",answer:{v:"432000"},titleHtml:"How many <strong>seconds</strong> does the firewall keep an established TCP connection in which nobody says anything?",detailHtml:"<code>sysctl net.netfilter.nf_conntrack_tcp_timeout_established</code>"},{id:"idle",title:"Five days are much too long here. Set it to two hours (`7200`), now and also for the next start, in a file in `/etc/sysctl.d/`",type:"simulated_state",condition:"ctval(fw1, tcp_established, 7200) && sysctlkept(fw1, net.netfilter.nf_conntrack_tcp_timeout_established, 7200)",see:{t:"Timeouts",id:"s-timeouts"},near:[{k:"if",cond:"ctval(fw1, tcp_established, 7200)",html:"The value counts now, but after a restart it is gone. Write it into <code>/etc/sysctl.d/60-conntrack.conf</code> as well."},{k:"if",cond:"sysctlkept(fw1, net.netfilter.nf_conntrack_tcp_timeout_established, 7200)",html:"The file is right, but nobody has read it yet: <code>sudo sysctl --system</code>"},{k:"cmd",re:"sudo echo .*> *\\/etc",fl:"",html:"The redirection is done by your own shell, without root rights. Use <code>| sudo tee /etc/sysctl.d/60-conntrack.conf</code>."}],hints:["Write one line into a new file, for example <code>/etc/sysctl.d/60-conntrack.conf</code>. You need root rights for it, so use <code>tee</code>.","<code>echo &#39;net.netfilter.nf_conntrack_tcp_timeout_established = 7200&#39; | sudo tee /etc/sysctl.d/60-conntrack.conf</code>","Then <code>sudo sysctl --system</code>"],learnHtml:"What you change with <code>sysctl -w</code> is gone after a restart. The files in <code>/etc/sysctl.d/</code> are read at every start. <code>sysctl --system</code> reads them now.",answer:{cmds:["echo 'net.netfilter.nf_conntrack_tcp_timeout_established = 7200' | sudo tee /etc/sysctl.d/60-conntrack.conf","sudo sysctl --system"]},titleHtml:"Five days are much too long here. Set it to two hours (<code>7200</code>), now and also for the next start, in a file in <code>/etc/sysctl.d/</code>"},{id:"full",title:"Suddenly the web page is gone, for everybody. Read the log of the kernel. **How many** entries may the table have?",detail:"`sudo journalctl -k | tail`, then look at `nf_conntrack_max`",type:"answer_submitted",prompt:"Number",accept:["300"],see:{t:"A full table",id:"s-a-full-table"},near:[{k:"ans",v:"65536",html:"That will be the new value. How much is allowed now?"}],hints:["<code>sudo journalctl -k | tail</code>. If it is not there yet, wait a few seconds.","The message says: table full. Its size is a setting: <code>sysctl net.netfilter.nf_conntrack_max</code>","The table may have <strong>300</strong> entries. That is very small. The setting comes from a time when this computer had little memory"],learnHtml:"The rules are right, the server is running, and still nobody new gets in. Without the log you would search for a long time. The kernel writes a clear sentence.",answer:{v:"300"},titleHtml:"Suddenly the web page is gone, for everybody. Read the log of the kernel. <strong>How many</strong> entries may the table have?",detailHtml:"<code>sudo journalctl -k | tail</code>, then look at <code>nf_conntrack_max</code>"},{id:"raise",title:"First help: allow `65536` entries, so that people can work again",type:"simulated_state",condition:"ctval(fw1, max, 65536)",see:{t:"A full table",id:"s-a-full-table"},near:[{k:"prog",name:"sysctl"}],hints:["The same command as before, with <code>-w</code> and <code>=</code>.","<code>sudo sysctl -w net.netfilter.nf_conntrack_max=65536</code>"],learnHtml:"This does not solve the problem, but it gives you air. 65536 entries need about 20 megabytes of memory. That is nothing for a computer of today.",answer:{cmds:["sudo sysctl -w net.netfilter.nf_conntrack_max=65536"]},titleHtml:"First help: allow <code>65536</code> entries, so that people can work again"},{id:"limit",title:"Now the cause: somebody in the guest network opens hundreds of connections. Allow the whole guest network (`/24`) at most **20** at the same time to port 80, and drop the rest",detail:"`-m connlimit --connlimit-above 20 --connlimit-mask 24`, before the rule that allows the guests",type:"simulated_state",condition:"hits(fw1, /-A FORWARD .*--connlimit-above 20 --connlimit-mask 24 .*-j (DROP|REJECT)/) && reach(pc1, web01, 80)",see:{t:"A full table",id:"s-a-full-table"},near:[{k:"if",cond:"fwLike(fw1, /connlimit-above 20 --connlimit-mask 32/)",html:"This counts for each address alone. But every packet comes from another address. Add <code>--connlimit-mask 24</code>."},{k:"if",cond:"fwLike(fw1, /connlimit-above 20 --connlimit-mask 24/)",html:"The rule is right. If its counter stays at 0, it stands too far down."},{k:"if",cond:"noreach(pc1, web01, 80)",html:"Now the office cannot reach the web page. Limit the rule to <code>-s 10.20.30.0/24</code>."}],hints:["The rule must stand before the one that allows the guests, so insert it at the top.","<code>-s 10.20.30.0/24 -p tcp --dport 80</code>, then the words of the task, and <code>-j DROP</code>.","<code>sudo iptables -I FORWARD 1 -s 10.20.30.0/24 -p tcp --dport 80 -m connlimit --connlimit-above 20 --connlimit-mask 24 -j DROP</code>"],learnHtml:"Look who it is: all entries begin with an address of the guest network, each time another one. A limit for each single address would not help, because the addresses are forged. So you count the whole network together.",answer:{cmds:["sudo conntrack -L 2>/dev/null | grep -o 'src=[0-9.]*' | sort | uniq -c | sort -n | tail -3","sudo iptables -I FORWARD 1 -s 10.20.30.0/24 -p tcp --dport 80 -m connlimit --connlimit-above 20 --connlimit-mask 24 -j DROP"]},titleHtml:"Now the cause: somebody in the guest network opens hundreds of connections. Allow the whole guest network (<code>/24</code>) at most <strong>20</strong> at the same time to port 80, and drop the rest",detailHtml:"<code>-m connlimit --connlimit-above 20 --connlimit-mask 24</code>, before the rule that allows the guests"}],flags:[],quiz:[{id:"q1",prompt:"A firewall without memory allows packets with the source port 80 into the office, for the answers of web servers. What can an attacker do?",options:["Change the rules of the firewall","Reach any computer from port 80","Only read the web pages of the office","Nothing, port 80 is reserved for web servers"],correct:1,explanation:"The sender chooses his source port freely. A rule that trusts it is a hole. A stateful firewall asks whether somebody inside has begun the conversation.",promptHtml:"A firewall without memory allows packets with the source port 80 into the office, for the answers of web servers. What can an attacker do?",optionsHtml:["Change the rules of the firewall","Reach any computer from port 80","Only read the web pages of the office","Nothing, port 80 is reserved for web servers"],explHtml:"The sender chooses his source port freely. A rule that trusts it is a hole. A stateful firewall asks whether somebody inside has begun the conversation."},{id:"q2",prompt:"You add a rule that forbids an address. Its running session goes on. What is the most likely reason?",options:["Known connections are accepted above","The rule counts only after the next restart of the firewall","The address in the rule was typed wrongly","Sessions cannot be stopped at all"],correct:0,explanation:"Packets of known connections are accepted by the rule for ESTABLISHED, long before your new one. Put the ban first, or delete the entry with conntrack -D.",promptHtml:"You add a rule that forbids an address. Its running session goes on. What is the most likely reason?",optionsHtml:["Known connections are accepted above","The rule counts only after the next restart of the firewall","The address in the rule was typed wrongly","Sessions cannot be stopped at all"],explHtml:"Packets of known connections are accepted by the rule for ESTABLISHED, long before your new one. Put the ban first, or delete the entry with conntrack -D."},{id:"q3",prompt:"Which packet is RELATED?",options:["An ICMP error about a connection that is known","A packet from a network that is directly connected","The second packet of a TCP handshake","Every packet with the same port number"],correct:0,explanation:"It is new, but it belongs to something known. Data connections of FTP are the other classic, if the helper is active.",promptHtml:"Which packet is RELATED?",optionsHtml:["An ICMP error about a connection that is known","A packet from a network that is directly connected","The second packet of a TCP handshake","Every packet with the same port number"],explHtml:"It is new, but it belongs to something known. Data connections of FTP are the other classic, if the helper is active."},{id:"q4",prompt:"The table is full. What happens to people who are already connected?",options:["Their connections go on","They get the space of the oldest entries","They become slower with each minute","All of them are cut off at once"],correct:0,explanation:"Their entries exist already. Only new connections are refused. This makes the fault so confusing: for some it works, for others not.",promptHtml:"The table is full. What happens to people who are already connected?",optionsHtml:["Their connections go on","They get the space of the oldest entries","They become slower with each minute","All of them are cut off at once"],explHtml:"Their entries exist already. Only new connections are refused. This makes the fault so confusing: for some it works, for others not."},{id:"q5",prompt:"Why do silent connections break after a while behind some firewalls?",options:["The server forgets the password","TCP closes a silent connection after a minute","The firewall has forgotten the entry","The cable goes into sleep mode"],correct:2,explanation:"After that, the next packet belongs to nothing that is known. Programs can send a small sign of life now and then, for example ServerAliveInterval in SSH.",promptHtml:"Why do silent connections break after a while behind some firewalls?",optionsHtml:["The server forgets the password","TCP closes a silent connection after a minute","The firewall has forgotten the entry","The cable goes into sleep mode"],explHtml:"After that, the next packet belongs to nothing that is known. Programs can send a small sign of life now and then, for example ServerAliveInterval in SSH."}],groups:[{title:"Rules without memory",checks:["list","sneak","memory"]},{title:"What the table knows",checks:["udp","ban","ack","invalid"]},{title:"Special cases",checks:["ftp","days","idle"]},{title:"Too many",checks:["full","raise","limit"]}],walk:`<ol>
<li><code>sudo conntrack -L</code>: the line with <code>src=10.20.4.22</code></li>
<li>On <code>web01</code>: <code>sudo nc -v -w 2 -p 80 pc1 22</code></li>
<li>Add a rule with ESTABLISHED,RELATED at the top, delete both rules with <code>--sports</code> and <code>--sport</code></li>
<li>On <code>pc1</code>: <code>echo test | nc -u -w 1 web01 514</code>, then <code>sudo conntrack -L -p udp</code></li>
<li><code>sudo iptables -I FORWARD 1 -s 10.20.4.22 -j DROP</code> and <code>sudo conntrack -D -s 10.20.4.22</code></li>
<li>On <code>guest1</code>: <code>sudo nmap -Pn -sA -p 80 web01</code></li>
<li><code>sudo sysctl -w net.netfilter.nf_conntrack_tcp_loose=0</code>, and a rule for INVALID at the top. Scan again</li>
<li><code>sudo iptables -t raw -A PREROUTING -p tcp --dport 21 -j CT --helper ftp</code>, then the <code>curl</code> again</li>
<li><code>sysctl net.netfilter.nf_conntrack_tcp_timeout_established</code></li>
<li>A file in <code>/etc/sysctl.d/</code>, then <code>sudo sysctl --system</code></li>
<li><code>sudo journalctl -k | tail</code> and <code>sysctl net.netfilter.nf_conntrack_max</code></li>
<li><code>sudo sysctl -w net.netfilter.nf_conntrack_max=65536</code></li>
<li>A rule with <code>connlimit</code> at the top</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a rule for single packets is not enough</li>
<li>To read the table of known connections</li>
<li>The states NEW, ESTABLISHED, RELATED and INVALID</li>
<li>Why FTP needs help</li>
<li>What happens when the memory is too short, or full</li>
</ul>
<h2 id="s-without-memory">Without memory</h2>
<p>The first firewalls looked at each packet alone. Such a filter is called <strong>stateless</strong>. An access list on a router (module 10) often still works like this.</p>
<p>The trouble is the answers. If the office may open web pages, then packets must also come back from the web servers. A stateless filter can only describe them by their looks:</p>
<pre><code>from the servers, source port 80, to the office: allow
</code></pre>
<p>But the source port is chosen by the <strong>sender</strong>. Whoever controls a server can start any connection from port 80, and this rule lets it in:</p>
<pre><code>$ sudo nc -p 80 -v pc1 22
</code></pre>
<p>So the rule for the answers was a door in the wrong direction. Checking the ACK flag as well helps only a little, because the sender sets this flag, too.</p>
<h2 id="s-the-table-of-connections">The table of connections</h2>
<p>A <strong>stateful</strong> firewall remembers who has begun a conversation. In Linux this is called <strong>connection tracking</strong>, or conntrack. Everything that passes makes an entry:</p>
<pre><code>$ sudo conntrack -L
tcp      6 431995 ESTABLISHED src=10.20.4.22 dst=10.20.8.20 sport=40112 dport=5432 src=10.20.8.20 dst=10.20.4.22 sport=5432 dport=40112 [ASSURED] mark=0 use=1
udp      17 27 src=10.20.4.21 dst=10.20.8.20 sport=51813 dport=514 [UNREPLIED] src=10.20.8.20 dst=10.20.4.21 sport=514 dport=51813 mark=0 use=1
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>tcp 6</code></td>
<td>protocol, by name and number</td>
</tr>
<tr>
<td><code>431995</code></td>
<td>so many seconds until the entry is forgotten</td>
</tr>
<tr>
<td><code>ESTABLISHED</code></td>
<td>the state of the TCP connection</td>
</tr>
<tr>
<td>first <code>src</code> ... <code>dport</code></td>
<td>the packet that began it</td>
</tr>
<tr>
<td>second <code>src</code> ... <code>dport</code></td>
<td>how the answer must look</td>
</tr>
<tr>
<td><code>[UNREPLIED]</code></td>
<td>nobody has answered yet</td>
</tr>
<tr>
<td><code>[ASSURED]</code></td>
<td>traffic in both directions. Such entries are not thrown away early</td>
</tr>
</tbody></table></div>
<p>The second half is the clever part. When a packet arrives, the kernel compares it with both halves. If it looks like an expected answer, it belongs to this connection. With NAT, the two halves differ, and this is how translation works (lab 8).</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo conntrack -L -p tcp --dport 22</code></td>
<td>only these entries</td>
</tr>
<tr>
<td><code>sudo conntrack -L -s 10.20.4.22</code></td>
<td>begun by this address</td>
</tr>
<tr>
<td><code>sudo conntrack -C</code></td>
<td>how many there are</td>
</tr>
<tr>
<td><code>sudo conntrack -E</code></td>
<td>every change, live. Ctrl+C ends it</td>
</tr>
<tr>
<td><code>sudo conntrack -D -s 10.20.4.22</code></td>
<td>deletes entries</td>
</tr>
</tbody></table></div>
<p>UDP and ping have no connections, but they have questions and answers. So they get entries as well, only with a short life.</p>
<h2 id="s-the-four-states">The four states</h2>
<p>For each packet, the table gives one word, which you can use in rules:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>The packet ...</th>
</tr>
</thead>
<tbody><tr>
<td><code>NEW</code></td>
<td>begins something that the table does not know</td>
</tr>
<tr>
<td><code>ESTABLISHED</code></td>
<td>belongs to a connection in which both sides have spoken</td>
</tr>
<tr>
<td><code>RELATED</code></td>
<td>is new, but belongs to a known connection</td>
</tr>
<tr>
<td><code>INVALID</code></td>
<td>fits nothing, and cannot begin anything either</td>
</tr>
</tbody></table></div>
<p>With them, one rule covers all answers of all services, in all directions:</p>
<pre><code>iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
</code></pre>
<p>Everything else describes only who may <strong>begin</strong>.</p>
<p>This rule normally stands at the top, because nearly all packets fit it. That has a consequence: a new ban further down does <strong>not</strong> touch running connections. If a computer has a virus, you want both: a ban above this rule, and an end for what is already open.</p>
<pre><code>sudo iptables -I FORWARD 1 -s 10.20.4.22 -j DROP
sudo conntrack -D -s 10.20.4.22
</code></pre>
<p><strong>INVALID</strong> packets come from broken programs, from connections that the firewall has forgotten, and from port scans. An ACK scan (module 9) sends an ACK without a connection. The target answers with a reset, and the attacker knows that the firewall lets packets through.</p>
<p>Linux is generous here: an ACK that it does not know counts as the middle of an old connection, and it makes a new entry. This is meant for the time after a restart of the firewall. The setting <code>nf_conntrack_tcp_loose = 0</code> switches it off. Then only a SYN can begin a connection, and everything else is INVALID and can be dropped.</p>
<h2 id="s-helpers-for-difficult-protocols">Helpers for difficult protocols</h2>
<p>FTP uses two connections (module 11). The first one, to port 21, carries the commands. For each file, the server names another port, and the client connects to that. A firewall that knows only port 21 blocks the second connection: login works, listing files hangs.</p>
<p>A <strong>helper</strong> reads the commands on port 21. When it sees the number of the port, it writes an <strong>expectation</strong>: one connection to exactly this port is allowed, and it counts as RELATED.</p>
<pre><code>iptables -t raw -A PREROUTING -p tcp --dport 21 -j CT --helper ftp
</code></pre>
<p>Old kernels did this by themselves. New ones do not, for good reasons: a helper trusts what it reads, and a clever attacker can write commands that open a port. So switch it on only for the servers that need it. And it is blind when the connection is encrypted, as in FTPS. The best answer is SFTP, which needs only port 22.</p>
<h2 id="s-timeouts">Timeouts</h2>
<p>Entries that nobody uses must go, or the table grows for ever. The defaults:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Entry</th>
<th>Seconds</th>
</tr>
</thead>
<tbody><tr>
<td>TCP, established</td>
<td>432000 (five days)</td>
</tr>
<tr>
<td>TCP, first packet sent</td>
<td>120</td>
</tr>
<tr>
<td>TCP, being closed</td>
<td>120 and less</td>
</tr>
<tr>
<td>UDP, one direction</td>
<td>30</td>
</tr>
<tr>
<td>UDP, both directions</td>
<td>120</td>
</tr>
<tr>
<td>ICMP</td>
<td>30</td>
</tr>
</tbody></table></div>
<p>They are kernel settings, for example <code>net.netfilter.nf_conntrack_tcp_timeout_established</code>. <code>sudo sysctl -w NAME=VALUE</code> changes one until the next start. For good, write it into a file such as <code>/etc/sysctl.d/60-conntrack.conf</code>, and load it with <code>sudo sysctl --system</code>.</p>
<p>Too long wastes memory. Too short cuts silent connections: somebody leaves an SSH window open during lunch, and after it nothing works any more, without an error message. Many company firewalls forget after one hour. Then the programs must send a sign of life, for example with <code>ServerAliveInterval 60</code> in the SSH configuration.</p>
<h2 id="s-a-full-table">A full table</h2>
<p>The table has a size, <code>net.netfilter.nf_conntrack_max</code>. When it is full, the kernel drops every packet that would need a new entry, and writes:</p>
<pre><code>nf_conntrack: nf_conntrack: table full, dropping packet
</code></pre>
<p>People who are connected notice nothing, new ones do not get through. This happens by accident, when a server becomes popular, and on purpose, when somebody opens as many connections as possible (<strong>flooding</strong>, module 9).</p>
<ol>
<li>Read the log. The message is clear, but you must know where to look.</li>
<li>Give the table more room: <code>sudo sysctl -w net.netfilter.nf_conntrack_max=65536</code>. One entry needs about 300 bytes.</li>
<li>Find out who it is. This line counts the entries per sender:</li>
</ol>
<pre><code>sudo conntrack -L 2&gt;/dev/null | grep -o &#39;src=[0-9.]*&#39; | sort | uniq -c | sort -n | tail
</code></pre>
<ol start="4">
<li>Limit the source. <code>connlimit</code> counts open connections:</li>
</ol>
<pre><code>iptables -I FORWARD 1 -s 10.20.30.0/24 -p tcp --dport 80 -m connlimit --connlimit-above 20 --connlimit-mask 24 -j DROP
</code></pre>
<p><code>--connlimit-mask 32</code> counts for each address, <code>24</code> for a whole network together. The second one is needed when the sender uses many false addresses of his network.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://conntrack-tools.netfilter.org/manual.html" target="_blank" rel="noopener noreferrer">conntrack-tools: the user manual</a></li>
<li><a href="https://www.kernel.org/doc/html/latest/networking/nf_conntrack-sysctl.html" target="_blank" rel="noopener noreferrer">Linux kernel: settings of nf_conntrack</a></li>
<li><a href="https://home.regit.org/netfilter-en/secure-use-of-helpers/" target="_blank" rel="noopener noreferrer">Secure use of iptables and connection tracking helpers</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"08-nat-and-forwarding",title:"NAT and port forwarding",summary:"The office cannot get out, and customers cannot get in. Translate addresses on a Linux firewall, open one door from outside, reach your own server by its public address, and let a neighbour show you why NAT protects nobody.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["nat","masquerade","snat","dnat","port forwarding","hairpin nat","conntrack"],objectives:["Choose between MASQUERADE SNAT and DNAT","Say which rule sees which address and port","Forward a port and allow it in the filter","Reach a server inside by its public address","Prove that NAT is not a firewall"],standards:{mitre_attack:["T1190","T1133","M1035"],nist:["SP 800-41"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","pc1","app01","nb1","out1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"New line, new firewall",body:"Lily: the new internet line is connected to fw1, but nobody gets out. And customers should see our timetable from outside, on port 8080. By the way, there is another company on the same line, in the same building. The notes are in ~/line.txt.",icon:"fwwall"},files:[{path:"/home/learner/line.txt",content:`Internet line of Harbourline
============================
eth1 of fw1     203.0.113.2/29   first public address
                203.0.113.3      second one, for the servers. Already set up on eth1
router          203.0.113.1
neighbour       203.0.113.5      another company on the same line (nb1)

Inside
office          10.20.4.0/24     eth0     pc1 .21
servers         10.20.8.0/24     eth2     web01 .20 (timetable, port 80), app01 .40

Outside, for tests
out1            203.0.113.130    laptop of Paige at home
www.example     198.51.100.10    says from where you come

Wishes
1. office and servers get out, servers with 203.0.113.3
2. port 8080 from outside leads to web01, port 80
3. port 2222 leads to SSH on web01, only for Paige at home
4. all others: closed
`}],world:{admin:!0},stopped:["harbour-sync","nginx"],net:{me:"fw1",title:"The new line",about:"Everything between inside and outside passes fw1. Look at the packets before and after it.",lock:!0,ports:!0,protocols:!0,devices:{pc1:{type:"pc",at:[70,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer in the office",hosts:{"www.example":"198.51.100.10",web01:"10.20.8.20"}},web01:{type:"server",at:[70,250],ip:"10.20.8.20/24",gw:"10.20.8.1",info:"The web server with the timetable",services:{http:{body:`Harbourline timetable. You come from %IP%
`},ssh:!0}},app01:{type:"server",at:[70,370],ip:"10.20.8.40/24",gw:"10.20.8.1",info:"A server that reads the timetable",hosts:{"www.example":"198.51.100.10",web01:"10.20.8.20"}},sw2:{type:"switch",at:[200,310]},fw1:{type:"firewall",os:"linux",at:[340,180],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:["203.0.113.2/29","203.0.113.3/29"]},eth2:{ip:"10.20.8.1/24"}},gw:"203.0.113.1",hosts:{web01:"10.20.8.20",app01:"10.20.8.40","www.example":"198.51.100.10"},services:{ssh:{run:"sshd"}},info:"The new firewall. You sit at its console. It passes on everything",nf:{enabled:["netfilter-persistent.service"]}},line:{type:"switch",at:[470,180],label:"the line"},nb1:{type:"server",at:[470,340],ip:"203.0.113.5/29",gw:"203.0.113.1",info:"The neighbour on the same line. For this lab he has given you access"},isp:{type:"internet",at:[600,180],label:"internet",ifs:{eth0:{ip:"203.0.113.1/29"},eth1:{ip:"203.0.113.129/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`You come from %IP%
`}}}}},out1:{type:"laptop",at:[690,60],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"Paige at home"}},cables:["pc1 fw1:eth0","web01 sw2","app01 sw2","sw2 fw1:eth2","fw1:eth1 line","line nb1",["line","isp:eth0",{cat:"fibre",len:900}],"isp:eth1 out1"]}},checks:[{id:"lost",title:"On `pc1`, `curl -m 3 http://www.example/` gets no answer. Watch the packets where they leave `fw1`: `sudo timeout 20 tcpdump -n -i eth1 port 80`. Which **source address** do they carry?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.21"],see:{t:"Three ways to translate",id:"s-three-ways-to-translate"},near:[{k:"ans",v:"198.51.100.10",html:"That is where the packet goes. The source stands on the left of the <code>&gt;</code>."},{k:"ans",v:"203.0.113.2",html:"So it should be, but it is not yet. Look at the address on the left of the <code>&gt;</code>."}],hints:["Start <code>tcpdump</code> in the terminal first. Then <code>curl</code> in the window <code>pc1</code>.","In each line stands <code>IP source &gt; destination</code>. The last number of each address is the port.","The source is <strong>10.20.4.21</strong>, the private address of pc1. So nothing has been translated"],learnHtml:"The packet does leave the building, but with a source address that nobody outside can answer. The provider throws it away. Always look at the place where a packet leaves the last device that belongs to you.",answer:{v:"10.20.4.21"},titleHtml:"On <code>pc1</code>, <code>curl -m 3 http://www.example/</code> gets no answer. Watch the packets where they leave <code>fw1</code>: <code>sudo timeout 20 tcpdump -n -i eth1 port 80</code>. Which <strong>source address</strong> do they carry?"},{id:"masq",title:"Translate everything from the office that leaves through `eth1` to the address of this card, with `MASQUERADE`",type:"simulated_state",condition:"reach(pc1, 198.51.100.10, 80) && ctLike(fw1, /src=10\\.20\\.4\\.21 dst=198\\.51\\.100\\.10 .*dst=203\\.0\\.113\\.2 /)",see:{t:"Three ways to translate",id:"s-three-ways-to-translate"},near:[{k:"if",cond:"reach(pc1, 198.51.100.10, 80)",html:"The rule works. Now use it: <code>curl http://www.example/</code> on <code>pc1</code>."},{k:"cmd",re:"-i eth1 .*MASQUERADE",fl:"",html:"In POSTROUTING, only the outgoing card is known: <code>-o eth1</code>."},{k:"cmd",re:"iptables -A POSTROUTING",fl:"",html:"This chain belongs to the table <code>nat</code>. Add <code>-t nat</code>."}],hints:["The table is <code>nat</code>, the chain <code>POSTROUTING</code>, the target <code>MASQUERADE</code>.","You need <code>-s 10.20.4.0/24</code> and <code>-o eth1</code>.","<code>sudo iptables -t nat -A POSTROUTING -s 10.20.4.0/24 -o eth1 -j MASQUERADE</code>, then on <code>pc1</code>: <code>curl http://www.example/</code>"],learnHtml:"The source is changed at the very end of the way, so the chain is POSTROUTING. <code>-o eth1</code> limits the rule to what really goes out to the internet.",answer:{cmds:["sudo iptables -t nat -A POSTROUTING -s 10.20.4.0/24 -o eth1 -j MASQUERADE","[pc1] curl http://www.example/"]},titleHtml:"Translate everything from the office that leaves through <code>eth1</code> to the address of this card, with <code>MASQUERADE</code>"},{id:"half",title:"Look at the entry in the connection table. To which **address** will `www.example` send its answer?",detail:"The second half of the line",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.2"],see:{t:"One entry, two halves",id:"s-one-entry-two-halves"},near:[{k:"ans",v:"10.20.4.21",html:"That is the one who asked. The answer goes to the address that the server has seen."},{k:"ans",v:"198.51.100.10",html:"That is the server itself. To whom does it answer?"}],hints:["<code>sudo conntrack -L -p tcp</code>, soon after the <code>curl</code>. If the entry is gone, repeat it.","The line has two parts with <code>src=</code> and <code>dst=</code>. Take the second <code>dst=</code>.","The answer goes to <strong>203.0.113.2</strong>, the address of <code>eth1</code>"],learnHtml:"Read the entry as two sentences. &quot;10.20.4.21 asks 198.51.100.10.&quot; And: &quot;198.51.100.10 will answer to ...&quot;. The firewall has put its own address into the second one.",answer:{v:"203.0.113.2"},titleHtml:"Look at the entry in the connection table. To which <strong>address</strong> will <code>www.example</code> send its answer?",detailHtml:"The second half of the line"},{id:"neighbour",title:"Nobody has opened a door from outside. Now be the neighbour: on `nb1`, tell the computer that `10.20.8.0/24` is behind `203.0.113.2`, and fetch the page of `10.20.8.20`",type:"simulated_state",condition:"ctLike(fw1, /src=203\\.0\\.113\\.5 dst=10\\.20\\.8\\.20 sport=\\d+ dport=80 src=10/)",see:{t:"NAT is not a firewall",id:"s-nat-is-not-a-firewall"},near:[{k:"cmd",re:"curl .*203\\.0\\.113\\.2",fl:"",html:"On the firewall itself there is no web page. Ask the server directly: <code>10.20.8.20</code>."},{k:"if",cond:"route(nb1, 10.20.8.0/24)",html:"The route is there. Now fetch the page: <code>curl http://10.20.8.20/</code>"}],hints:["In the window <code>nb1</code>, the command is <code>ip route add NETWORK via ROUTER</code>, with <code>sudo</code>.","<code>sudo ip route add 10.20.8.0/24 via 203.0.113.2</code>","Then <code>curl http://10.20.8.20/</code>, also on <code>nb1</code>"],learnHtml:"This is the experiment that ends the fairy tale. The neighbour needs no hacking tool. He tells his own computer where the way to your private network leads, and your firewall passes everything on politely.",answer:{cmds:["[nb1] sudo ip route add 10.20.8.0/24 via 203.0.113.2","[nb1] curl http://10.20.8.20/"]},titleHtml:"Nobody has opened a door from outside. Now be the neighbour: on <code>nb1</code>, tell the computer that <code>10.20.8.0/24</code> is behind <code>203.0.113.2</code>, and fetch the page of <code>10.20.8.20</code>"},{id:"filter",title:"Close this. FORWARD gets the policy `DROP`. Known connections are allowed, new ones only if they come in through `eth0` or `eth2`",type:"simulated_state",condition:"policyis(fw1, FORWARD, DROP) && noreach(nb1, web01, 80) && noreach(nb1, web01, 22) && noreach(nb1, pc1) && reach(pc1, 198.51.100.10, 80) && reach(pc1, web01, 80)",see:{t:"NAT is not a firewall",id:"s-nat-is-not-a-firewall"},near:[{k:"if",cond:"policyis(fw1, INPUT, DROP)",html:"INPUT protects the firewall itself. What passes through meets FORWARD."},{k:"if",cond:"policyis(fw1, FORWARD, DROP) && noreach(pc1, 198.51.100.10, 80)",html:"The office does not get out any more. It needs <code>-i eth0 -j ACCEPT</code>, and a rule for the answers."},{k:"if",cond:"fwLike(fw1, /-A FORWARD -i eth1 -j ACCEPT/)",html:"<code>eth1</code> is the outside. This rule lets everybody in."},{k:"if",cond:"policyis(fw1, FORWARD, DROP) && reach(nb1, web01, 80)",html:"The policy is DROP, but a rule still lets the neighbour in. <code>sudo iptables -L FORWARD -n -v</code>"}],hints:["First the rules, then the policy. Three rules: known connections, <code>-i eth0</code>, and <code>-i eth2</code>.","<code>sudo iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT</code>, <code>sudo iptables -A FORWARD -i eth0 -j ACCEPT</code>, <code>sudo iptables -A FORWARD -i eth2 -j ACCEPT</code>","At the end: <code>sudo iptables -P FORWARD DROP</code>"],learnHtml:"The filter decides who may begin. Office and servers may, in all directions. From outside, only answers come in. The nat rules stay as they are.",answer:{cmds:["sudo iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT","sudo iptables -A FORWARD -i eth0 -j ACCEPT","sudo iptables -A FORWARD -i eth2 -j ACCEPT","sudo iptables -P FORWARD DROP"]},titleHtml:"Close this. FORWARD gets the policy <code>DROP</code>. Known connections are allowed, new ones only if they come in through <code>eth0</code> or <code>eth2</code>"},{id:"dnat",title:"Now a door for customers: what arrives on `eth1` for port 8080 goes to `web01`, port 80. Write this rule for the **destination**, and try it on `out1` with `curl -m 3 http://203.0.113.2:8080/`",type:"simulated_state",after:"filter",condition:"hits(fw1, /-A PREROUTING .*--dport 8080 .*-j DNAT --to-destination 10\\.20\\.8\\.20:80/)",see:{t:"Three ways to translate",id:"s-three-ways-to-translate"},near:[{k:"if",cond:"fwLike(fw1, /--dport 8080 .*DNAT --to-destination 10\\.20\\.8\\.20\\n/)",html:"Without a port at the end, the packet stays at port 8080, and web01 does not listen there. Write <code>10.20.8.20:80</code>."},{k:"if",cond:"fwLike(fw1, /--dport 8080 .*DNAT --to-destination 10\\.20\\.8\\.20:80/)",html:"The rule is there. Now knock from outside: on <code>out1</code>, <code>curl -m 3 http://203.0.113.2:8080/</code>"},{k:"if",cond:"fwLike(fw1, /--dport 80 .*DNAT/)",html:"Customers use port 8080. That is the port in <code>--dport</code>."}],hints:["The target is <code>DNAT --to-destination 10.20.8.20:80</code>.","The match: <code>-i eth1 -p tcp --dport 8080</code>","<code>sudo iptables -t nat -A PREROUTING -i eth1 -p tcp --dport 8080 -j DNAT --to-destination 10.20.8.20:80</code>, then on <code>out1</code>: <code>curl -m 3 http://203.0.113.2:8080/</code>"],learnHtml:"The destination must be changed before Linux decides where the packet goes, so the chain is PREROUTING. The page will not come yet. Watch the counter of your rule: it has worked.",answer:{cmds:["sudo iptables -t nat -A PREROUTING -i eth1 -p tcp --dport 8080 -j DNAT --to-destination 10.20.8.20:80","[out1] curl -m 3 http://203.0.113.2:8080/"]},titleHtml:"Now a door for customers: what arrives on <code>eth1</code> for port 8080 goes to <code>web01</code>, port 80. Write this rule for the <strong>destination</strong>, and try it on <code>out1</code> with <code>curl -m 3 http://203.0.113.2:8080/</code>"},{id:"allow",title:"The address is translated, but the filter drops the packet. Allow it. Which port must stand in this rule?",type:"simulated_state",condition:"reach(out1, 203.0.113.2, 8080) && noreach(nb1, web01, 22)",see:{t:"The way through the firewall",id:"s-the-way-through-the-firewall"},near:[{k:"if",cond:"fwLike(fw1, /-A FORWARD .*--dport 8080 .*ACCEPT/)",html:"In FORWARD, the packet already has the new port. The rule must name port 80."},{k:"if",cond:"fwLike(fw1, /-A FORWARD .*-d 203\\.0\\.113\\.2/)",html:"In FORWARD, the packet already has the new address: <code>10.20.8.20</code>."},{k:"if",cond:"fwLike(fw1, /-A INPUT .*dport (80|8080)/)",html:"INPUT is for packets to the firewall itself. This one is passed on to web01."}],hints:["The chain is FORWARD. The packet comes in through <code>eth1</code>.","The destination is <code>10.20.8.20</code>, and the port is 80, not 8080.","<code>sudo iptables -A FORWARD -i eth1 -d 10.20.8.20 -p tcp --dport 80 -j ACCEPT</code>"],learnHtml:"When the packet reaches the filter, the translation is already done. The filter sees the inside address and the inside port. This one sentence saves hours.",answer:{cmds:["sudo iptables -A FORWARD -i eth1 -d 10.20.8.20 -p tcp --dport 80 -j ACCEPT","[out1] curl http://203.0.113.2:8080/"]},titleHtml:"The address is translated, but the filter drops the packet. Allow it. Which port must stand in this rule?"},{id:"who",title:"Fetch the page on `out1` once more. From which **address** does the visitor come, as `web01` sees it?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.130"],see:{t:"The way through the firewall",id:"s-the-way-through-the-firewall"},near:[{k:"ans",v:"203.0.113.2",html:"That would be so if the source had been translated as well. Read the page once more."},{k:"ans",v:"10.20.8.1",html:"That would be so if the source had been translated as well. Read the page once more."}],hints:["On <code>out1</code>: <code>curl http://203.0.113.2:8080/</code>","The page itself says it: <code>You come from ...</code>","The server sees <strong>203.0.113.130</strong>, the laptop of Paige"],learnHtml:"DNAT changes only the destination. The server sees who is really asking. If all visitors had the same address in the log, nobody could ever block an attacker.",answer:{v:"203.0.113.130"},titleHtml:"Fetch the page on <code>out1</code> once more. From which <strong>address</strong> does the visitor come, as <code>web01</code> sees it?"},{id:"inside",title:"`pc1` should see the timetable at the same address, `http://203.0.113.2:8080/`. Change the rule, so that it asks for the destination **address** instead of the card",type:"simulated_state",condition:"reach(pc1, 203.0.113.2, 8080) && reach(out1, 203.0.113.2, 8080) && noruleLike(fw1, /-A PREROUTING -i eth1 .*8080/)",see:{t:"Hairpin NAT",id:"s-hairpin-nat"},near:[{k:"if",cond:"reach(pc1, 203.0.113.2, 8080) && fwLike(fw1, /-A PREROUTING -i eth1 .*8080/)",html:"It works. Now remove the old rule with <code>-i eth1</code>, nobody needs it any more."},{k:"if",cond:"fwLike(fw1, /-A PREROUTING -p tcp -m tcp --dport 8080/)",html:"Without <code>-d</code>, this rule catches <strong>every</strong> connection to port 8080, also those to other servers in the world. Add <code>-d 203.0.113.2</code>."}],hints:["Delete the old rule, and add one with <code>-d 203.0.113.2</code> instead of <code>-i eth1</code>.","<code>sudo iptables -t nat -D PREROUTING 1</code>","<code>sudo iptables -t nat -A PREROUTING -d 203.0.113.2 -p tcp --dport 8080 -j DNAT --to-destination 10.20.8.20:80</code>"],learnHtml:"A link in a mail contains the public address. Then it should work everywhere, also at the desk. The packets of pc1 come in through <code>eth0</code>, so your rule with <code>-i eth1</code> does not see them.",answer:{cmds:["sudo iptables -t nat -D PREROUTING 1","sudo iptables -t nat -A PREROUTING -d 203.0.113.2 -p tcp --dport 8080 -j DNAT --to-destination 10.20.8.20:80","[pc1] curl http://203.0.113.2:8080/"]},titleHtml:"<code>pc1</code> should see the timetable at the same address, <code>http://203.0.113.2:8080/</code>. Change the rule, so that it asks for the destination <strong>address</strong> instead of the card"},{id:"hairpin",title:"`app01` stands in the same network as `web01`, and gets no page from `http://203.0.113.2:8080/`. Translate the **source**, too, when a server speaks to `web01` in this way",type:"simulated_state",condition:"reach(app01, 203.0.113.2, 8080) && reach(pc1, 203.0.113.2, 8080) && reach(out1, 203.0.113.2, 8080)",see:{t:"Hairpin NAT",id:"s-hairpin-nat"},near:[{k:"cmd",re:"POSTROUTING .*--dport 8080",fl:"",html:"In POSTROUTING, the port has long been changed to 80."},{k:"cmd",re:"POSTROUTING .*-d 203\\.0\\.113\\.2",fl:"",html:"In POSTROUTING, the destination has long been changed to <code>10.20.8.20</code>."},{k:"if",cond:"fwLike(fw1, /-A POSTROUTING -j MASQUERADE/)",html:"This translates everything, also the visitors from outside. Then web01 sees only the address of the firewall. Write it more narrowly."}],hints:["The rule belongs to POSTROUTING, and it must fit only this case: from the servers, to web01, port 80.","At this point the destination is already <code>10.20.8.20</code>, port 80.","<code>sudo iptables -t nat -A POSTROUTING -s 10.20.8.0/24 -d 10.20.8.20 -p tcp --dport 80 -j MASQUERADE</code>"],learnHtml:"app01 asks the firewall, but the answer comes from its neighbour web01. It does not know that they belong together. If the firewall also puts its own address in as the source, web01 answers to the firewall, and everything fits.",answer:{cmds:["sudo iptables -t nat -A POSTROUTING -s 10.20.8.0/24 -d 10.20.8.20 -p tcp --dport 80 -j MASQUERADE","[app01] curl http://203.0.113.2:8080/"]},titleHtml:"<code>app01</code> stands in the same network as <code>web01</code>, and gets no page from <code>http://203.0.113.2:8080/</code>. Translate the <strong>source</strong>, too, when a server speaks to <code>web01</code> in this way"},{id:"admin",title:"Port 2222 leads to SSH on `web01` (port 22), but only for Paige at home, `203.0.113.130`",type:"simulated_state",condition:"reach(out1, 203.0.113.2, 2222) && noreach(nb1, 203.0.113.2, 2222) && noreach(nb1, web01, 22)",see:{t:"The way through the firewall",id:"s-the-way-through-the-firewall"},near:[{k:"if",cond:"reach(nb1, 203.0.113.2, 2222)",html:"The neighbour gets in as well. The filter rule needs <code>-s 203.0.113.130</code>."},{k:"if",cond:"fwLike(fw1, /-A FORWARD .*--dport 2222/)",html:"In FORWARD, the port is already 22."},{k:"if",cond:"fwLike(fw1, /--dport 2222 .*DNAT/) && noreach(out1, 203.0.113.2, 2222)",html:"The translation is there. Now the filter must allow it: port 22 on <code>10.20.8.20</code>, from <code>203.0.113.130</code>."}],hints:["The first one is like the rule for 8080, with 2222 and <code>10.20.8.20:22</code>.","The second one stands in FORWARD: <code>-i eth1 -s 203.0.113.130 -d 10.20.8.20 -p tcp --dport 22</code>","<code>sudo iptables -t nat -A PREROUTING -d 203.0.113.2 -p tcp --dport 2222 -j DNAT --to-destination 10.20.8.20:22</code> and <code>sudo iptables -A FORWARD -i eth1 -s 203.0.113.130 -d 10.20.8.20 -p tcp --dport 22 -j ACCEPT</code>"],learnHtml:"Two rules again: one translates, one allows. The limit to Paige&#39;s address belongs into the filter. It could stand in the nat rule as well, but the filter is where everybody looks.",answer:{cmds:["sudo iptables -t nat -A PREROUTING -d 203.0.113.2 -p tcp --dport 2222 -j DNAT --to-destination 10.20.8.20:22","sudo iptables -A FORWARD -i eth1 -s 203.0.113.130 -d 10.20.8.20 -p tcp --dport 22 -j ACCEPT","[out1] nc -zv 203.0.113.2 2222"]},titleHtml:"Port 2222 leads to SSH on <code>web01</code> (port 22), but only for Paige at home, <code>203.0.113.130</code>"},{id:"snat",title:"The servers should go out with their own address, `203.0.113.3`. Use `SNAT`, and fetch `http://www.example/` on `app01`",type:"simulated_state",condition:"ctLike(fw1, /src=10\\.20\\.8\\.40 dst=198\\.51\\.100\\.10 .*dst=203\\.0\\.113\\.3 /) && reach(app01, 198.51.100.10, 80) && reach(pc1, 198.51.100.10, 80)",see:{t:"Three ways to translate",id:"s-three-ways-to-translate"},near:[{k:"if",cond:"fwLike(fw1, /SNAT --to-source 203\\.0\\.113\\.3/) && reach(app01, 198.51.100.10, 80)",html:"The rule is there. Now go out once: <code>curl http://www.example/</code> on <code>app01</code>."},{k:"if",cond:"ctLike(fw1, /src=10\\.20\\.8\\.40 dst=198\\.51\\.100\\.10 .*dst=203\\.0\\.113\\.2 /)",html:"app01 went out with the first address. Another rule was faster, or you wrote MASQUERADE. Look at the order: <code>sudo iptables -t nat -L POSTROUTING -n -v</code>"}],hints:["POSTROUTING again, with <code>-s 10.20.8.0/24 -o eth1</code>.","The target is <code>SNAT --to-source 203.0.113.3</code>.","<code>sudo iptables -t nat -A POSTROUTING -s 10.20.8.0/24 -o eth1 -j SNAT --to-source 203.0.113.3</code>, then on <code>app01</code>: <code>curl http://www.example/</code>"],learnHtml:"Some partners allow only certain addresses. If the servers have one of their own, a virus in the office does not spoil its reputation. <code>MASQUERADE</code> always takes the first address of the card, so here you name the other one.",answer:{cmds:["sudo iptables -t nat -A POSTROUTING -s 10.20.8.0/24 -o eth1 -j SNAT --to-source 203.0.113.3","[app01] curl http://www.example/"]},titleHtml:"The servers should go out with their own address, <code>203.0.113.3</code>. Use <code>SNAT</code>, and fetch <code>http://www.example/</code> on <code>app01</code>"},{id:"save",title:"Save everything. It must all still work after a restart",type:"simulated_state",condition:"exists(/etc/iptables/rules.v4) && afterboot(fw1, out1, 203.0.113.2, 8080) && afterboot(fw1, pc1, 198.51.100.10, 80) && noafterboot(fw1, nb1, web01, 22) && afterboot(fw1, app01, 198.51.100.10, 80)",see:{t:"The way through the firewall",id:"s-the-way-through-the-firewall"},near:[{k:"if",cond:"exists(/etc/iptables/rules.v4) && noafterboot(fw1, out1, 203.0.113.2, 8080)",html:"The file exists, but something is missing in it. Look at <code>/etc/iptables/rules.v4</code>: do both parts stand there, <code>*filter</code> and <code>*nat</code>?"}],hints:["The command is the one from lab 3.","<code>sudo netfilter-persistent save</code>"],learnHtml:"Both tables must survive, <code>filter</code> and <code>nat</code>. If only one of them came back, you would either have no internet, or no protection.",answer:{cmds:["sudo netfilter-persistent save"]},titleHtml:"Save everything. It must all still work after a restart"}],flags:[],quiz:[{id:"q1",prompt:"You forward port 8080 to port 80 of a server. Which port must the rule in the chain FORWARD name?",options:["8080, because the packet arrives there","80, because it is translated by then","Both, in one rule","None, forwarded ports skip the filter"],correct:1,explanation:"PREROUTING comes before FORWARD. When the filter sees the packet, address and port are already the new ones.",promptHtml:"You forward port 8080 to port 80 of a server. Which port must the rule in the chain FORWARD name?",optionsHtml:["8080, because the packet arrives there","80, because it is translated by then","Both, in one rule","None, forwarded ports skip the filter"],explHtml:"PREROUTING comes before FORWARD. When the filter sees the packet, address and port are already the new ones."},{id:"q2",prompt:"What is the difference between MASQUERADE and SNAT?",options:["SNAT works only for UDP, MASQUERADE only for TCP","MASQUERADE hides the port as well","There is none, both words mean the same","MASQUERADE takes the address of the card"],correct:3,explanation:"MASQUERADE is good for lines whose address changes. With a fixed address, SNAT is a little faster, and you can choose among several addresses.",promptHtml:"What is the difference between MASQUERADE and SNAT?",optionsHtml:["SNAT works only for UDP, MASQUERADE only for TCP","MASQUERADE hides the port as well","There is none, both words mean the same","MASQUERADE takes the address of the card"],explHtml:"MASQUERADE is good for lines whose address changes. With a fixed address, SNAT is a little faster, and you can choose among several addresses."},{id:"q3",prompt:"Behind NAT, without any forwarded port, nobody can reach your computers. Is that true?",options:["Yes, NAT drops everything that nobody asked for","Yes, private addresses are always safe","No, a neighbour with a route can","Only if the password of the router is strong"],correct:2,explanation:"NAT translates, it does not judge. You have seen it: with one route, the neighbour was inside. The rules of the filter protect you, not the translation.",promptHtml:"Behind NAT, without any forwarded port, nobody can reach your computers. Is that true?",optionsHtml:["Yes, NAT drops everything that nobody asked for","Yes, private addresses are always safe","No, a neighbour with a route can","Only if the password of the router is strong"],explHtml:"NAT translates, it does not judge. You have seen it: with one route, the neighbour was inside. The rules of the filter protect you, not the translation."},{id:"q4",prompt:"A server in the same network as the client is reached through the firewall's public address. Why is the source translated, too?",options:["To hide the address of the client from the internet provider","Because port 80 is used twice","Because the answer must also come back through the firewall","To save public addresses"],correct:2,explanation:"The client has asked 203.0.113.2. An answer from 10.20.8.20 belongs to nothing that it knows. With the source translated, the answer goes back through the firewall.",promptHtml:"A server in the same network as the client is reached through the firewall&#39;s public address. Why is the source translated, too?",optionsHtml:["To hide the address of the client from the internet provider","Because port 80 is used twice","Because the answer must also come back through the firewall","To save public addresses"],explHtml:"The client has asked 203.0.113.2. An answer from 10.20.8.20 belongs to nothing that it knows. With the source translated, the answer goes back through the firewall."},{id:"q5",prompt:"The log of the web server shows the address of the firewall for all visitors. What has happened?",options:["DNAT always does that","The source is translated as well","All visitors sit behind the same internet provider","The log file is damaged"],correct:1,explanation:"DNAT alone keeps the address of the visitor. A MASQUERADE rule without -o or -s hits the incoming connections, too. Then you cannot see any more who attacks you.",promptHtml:"The log of the web server shows the address of the firewall for all visitors. What has happened?",optionsHtml:["DNAT always does that","The source is translated as well","All visitors sit behind the same internet provider","The log file is damaged"],explHtml:"DNAT alone keeps the address of the visitor. A MASQUERADE rule without -o or -s hits the incoming connections, too. Then you cannot see any more who attacks you."}],groups:[{title:"Out",checks:["lost","masq","half","neighbour"]},{title:"Closed",checks:["filter"]},{title:"In",checks:["dnat","allow","who"]},{title:"In by the outside",checks:["inside","hairpin","admin","snat","save"]}],walk:`<ol>
<li>In the terminal: <code>sudo timeout 20 tcpdump -n -i eth1 port 80</code>, on <code>pc1</code>: <code>curl -m 3 http://www.example/</code></li>
<li><code>-t nat -A POSTROUTING -s 10.20.4.0/24 -o eth1 -j MASQUERADE</code>, then <code>curl</code> again</li>
<li><code>sudo conntrack -L</code>: the second <code>dst</code></li>
<li>On <code>nb1</code>: <code>sudo ip route add 10.20.8.0/24 via 203.0.113.2</code>, <code>curl http://10.20.8.20/</code></li>
<li>Three rules in FORWARD, then the policy</li>
<li><code>-t nat -A PREROUTING -i eth1 -p tcp --dport 8080 -j DNAT --to-destination 10.20.8.20:80</code></li>
<li><code>-A FORWARD -i eth1 -d 10.20.8.20 -p tcp --dport 80 -j ACCEPT</code></li>
<li>On <code>out1</code>: <code>curl http://203.0.113.2:8080/</code></li>
<li>Replace <code>-i eth1</code> by <code>-d 203.0.113.2</code></li>
<li><code>-t nat -A POSTROUTING -s 10.20.8.0/24 -d 10.20.8.20 -p tcp --dport 80 -j MASQUERADE</code></li>
<li>DNAT for port 2222, and a filter rule with <code>-s 203.0.113.130</code></li>
<li><code>-t nat -A POSTROUTING -s 10.20.8.0/24 -o eth1 -j SNAT --to-source 203.0.113.3</code></li>
<li><code>sudo netfilter-persistent save</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The three kinds of translation in Linux, and where they happen</li>
<li>To let a whole office out, and one service in</li>
<li>Which rule sees which address</li>
<li>To reach a server inside by its public address</li>
<li>What NAT does not do</li>
</ul>
<h2 id="s-three-ways-to-translate">Three ways to translate</h2>
<p>You know the idea from module 10: private addresses mean nothing on the internet, so a router replaces them. On a Linux firewall, the rules for this stand in the table <code>nat</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Target</th>
<th>Changes</th>
<th>Chain</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>MASQUERADE</code></td>
<td>the source, to the address of the outgoing card</td>
<td>POSTROUTING</td>
<td>an office behind a line whose address may change</td>
</tr>
<tr>
<td><code>SNAT --to-source A</code></td>
<td>the source, to an address that you name</td>
<td>POSTROUTING</td>
<td>a fixed address, or several of them</td>
</tr>
<tr>
<td><code>DNAT --to-destination A:P</code></td>
<td>the destination</td>
<td>PREROUTING</td>
<td>port forwarding: from outside to a server inside</td>
</tr>
<tr>
<td><code>REDIRECT --to-ports P</code></td>
<td>the destination, to this computer itself</td>
<td>PREROUTING</td>
<td>send web traffic to a proxy on the firewall</td>
</tr>
</tbody></table></div>
<pre><code>iptables -t nat -A POSTROUTING -s 10.20.4.0/24 -o eth1 -j MASQUERADE
iptables -t nat -A POSTROUTING -s 10.20.8.0/24 -o eth1 -j SNAT --to-source 203.0.113.3
iptables -t nat -A PREROUTING -d 203.0.113.2 -p tcp --dport 8080 -j DNAT --to-destination 10.20.8.20:80
</code></pre>
<p>Always write <code>-o eth1</code> in the rules for the source. Without it, you also translate what comes in, and every visitor in your logs has the address of the firewall.</p>
<p>Two things must be there as well: the computer must pass on packets at all (<code>net.ipv4.ip_forward = 1</code>), and the filter must allow it.</p>
<p><code>tcpdump</code> on both cards is the best way to find a mistake. On <code>eth0</code> you see the packet before the translation, on <code>eth1</code> after it.</p>
<h2 id="s-one-entry-two-halves">One entry, two halves</h2>
<p>Only the <strong>first</strong> packet of a connection asks the rules in the table <code>nat</code>. The result is written into the connection table (lab 7), and all other packets follow it:</p>
<pre><code>tcp 6 431999 ESTABLISHED src=10.20.4.21 dst=198.51.100.10 sport=40112 dport=80 src=198.51.100.10 dst=203.0.113.2 sport=80 dport=40112 [ASSURED]
</code></pre>
<p>The first half is the packet from inside. The second half is the answer that the firewall expects: it will be sent to <code>203.0.113.2</code>. When it comes, the kernel finds the entry and puts <code>10.20.4.21</code> back in.</p>
<p>That has three consequences:</p>
<ul>
<li>You never write rules for the way back.</li>
<li>The counters of nat rules count connections, not packets.</li>
<li>If you change a nat rule, running connections keep the old translation until their entry is gone (<code>conntrack -D</code>).</li>
</ul>
<p><code>sudo conntrack -L -n</code> lists only entries with a changed source, <code>-g</code> those with a changed destination.</p>
<h2 id="s-the-way-through-the-firewall">The way through the firewall</h2>
<p>The order decides which address a rule sees:</p>
<pre><code>packet in → PREROUTING (DNAT) → where does it go? → FORWARD (filter) → POSTROUTING (SNAT) → out
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Chain</th>
<th>A packet from outside to port 8080 looks like this</th>
</tr>
</thead>
<tbody><tr>
<td>PREROUTING, before DNAT</td>
<td>from 203.0.113.130 to <strong>203.0.113.2, port 8080</strong></td>
</tr>
<tr>
<td>FORWARD</td>
<td>from 203.0.113.130 to <strong>10.20.8.20, port 80</strong></td>
</tr>
<tr>
<td>POSTROUTING</td>
<td>the same</td>
</tr>
</tbody></table></div>
<p>So the filter rule names the <strong>inside</strong> address and the <strong>inside</strong> port:</p>
<pre><code>iptables -A FORWARD -i eth1 -d 10.20.8.20 -p tcp --dport 80 -j ACCEPT
</code></pre>
<p>This is the most common mistake with port forwarding: the rule names 8080, and nothing works.</p>
<p>You can also say it in a more general way. <code>-m conntrack --ctstate DNAT</code> fits every packet whose destination was translated. Then one filter rule is enough for all forwarded ports, and somebody who sends packets directly to the inside address does not fit.</p>
<p>The web server sees the real address of the visitor, because DNAT leaves the source alone. That is important: logs, blocks and statistics depend on it.</p>
<h2 id="s-hairpin-nat">Hairpin NAT</h2>
<p>A colleague types the public address of your own server while he is sitting in the office. The packet does not come in through <code>eth1</code>, so a rule with <code>-i eth1</code> does not fit. Ask for the destination instead: <code>-d 203.0.113.2</code>.</p>
<p>If the client stands in the <strong>same network</strong> as the server, there is a second trap:</p>
<ol>
<li>app01 (10.20.8.40) asks 203.0.113.2.</li>
<li>The firewall changes the destination to 10.20.8.20 and sends the packet back into the same network.</li>
<li>web01 sees the source 10.20.8.40, a neighbour, and answers <strong>directly</strong>.</li>
<li>app01 gets an answer from 10.20.8.20, but it has asked 203.0.113.2. It refuses the packet.</li>
</ol>
<p>The packet has to go in and out by the same card, like a hairpin. The cure is to translate the source as well, so that the answer comes back to the firewall:</p>
<pre><code>iptables -t nat -A POSTROUTING -s 10.20.8.0/24 -d 10.20.8.20 -p tcp --dport 80 -j MASQUERADE
</code></pre>
<p>The price: web01 sees the address of the firewall for these clients. Many companies avoid all this with <strong>split DNS</strong>: inside, the name of the server leads directly to its private address.</p>
<h2 id="s-nat-is-not-a-firewall">NAT is not a firewall</h2>
<p>You hear it often: &quot;We are safe, we are behind NAT&quot;. It is wrong, for four reasons.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Reason</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>NAT does not judge</td>
<td>It only knows how to translate. A packet that arrives with the private address as its destination needs no translation, and is passed on</td>
</tr>
<tr>
<td>Everything gets out</td>
<td>A malicious program calls home, and NAT helps it</td>
</tr>
<tr>
<td>A forwarded port is open</td>
<td>for the whole world, day and night</td>
</tr>
<tr>
<td>IPv6</td>
<td>normally works without NAT. Every device has a public address, and only the filter stands in front of it</td>
</tr>
</tbody></table></div>
<p>The first point surprises most people. Normally nobody on the internet can send you packets for 10.20.8.20, because no router there knows the way. But a computer on the <strong>same line</strong> needs no router. It writes your firewall into its own routing table, and is inside. This can be another customer, or a hacked device of the provider.</p>
<p>So the filter does the protecting: policy DROP in FORWARD, and a rule for each thing that is allowed.</p>
<p>A forwarded port deserves some thought:</p>
<ul>
<li>Is it needed at all, or would a VPN be better (lab 11)?</li>
<li>Can you limit the source with <code>-s</code>?</li>
<li>Is the server up to date, and does it stand in a network of its own (a DMZ, lab 2)?</li>
<li>Who removes the rule when nobody needs it any more?</li>
</ul>
<p>Another port such as 2222 for SSH keeps the log quieter. It does not make anything safer, because scanners try all ports.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man8/iptables-extensions.8.html" target="_blank" rel="noopener noreferrer">iptables-extensions(8): DNAT, SNAT, MASQUERADE, REDIRECT</a></li>
<li><a href="https://www.netfilter.org/documentation/HOWTO/NAT-HOWTO.html" target="_blank" rel="noopener noreferrer">Linux NAT HOWTO, by the author of iptables</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4787" target="_blank" rel="noopener noreferrer">RFC 4787: how NAT should behave</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"09-next-generation",title:"A next-generation firewall",summary:"Port 443 is open, so everything goes through port 443. Teach the firewall to look at applications and people instead of numbers, open the encrypted traffic where it is needed, and leave it closed where it is private.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["next-generation firewall","application control","users","TLS inspection","URL filtering","threat log"],objectives:["Read the dashboard and the traffic log","Allow applications instead of ports","Write rules for people and groups","Decrypt TLS with exceptions for private pages","Use security profiles and read the threat log"],standards:{nist:["SP 800-41","SP 800-207","SP 800-52"],cis:["Control 9","Control 10","Control 13"],mitre_attack:["M1020","M1021","M1031","M1037","T1048","T1071","T1571"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["seawall","terminal","netlab","guide"],open:["seawall"],term:"terminal",banner:!1,notify:{title:"More than ports",body:"Lily: a list of our customers has turned up on the internet. The firewall allows only web pages, says the installer. Mary wants to know how the list got out. The wishes are in ~/wishes.txt.",icon:"seawall"},files:[{path:"/home/learner/wishes.txt",content:`Wishes for the firewall, collected by Lily
==========================================
Everybody   web pages, encrypted or not
Dispatch    ShipSync, the booking system in the cloud
Lily        fetches pictures of the agency from Tidebox. She never sends anything there
Admins      SSH to the servers in the dmz, from every desk

Mary Oakley, director:
  We may look for malware in web traffic. The works council has agreed.
  But nobody reads what our people do at their bank or with their doctor.
`}],net:{me:"pc1",title:"Harbourline and the internet",about:"The desks of the colleagues are at the switch sw1. Their sessions are in the log of the firewall.",lock:!0,past:90,notes:[{at:[20,20],w:210,h:200,text:"inside",tone:0},{at:[420,20],w:300,h:130,text:"outside",tone:3},{at:[420,220],w:300,h:130,text:"dmz",tone:1}],devices:{pc1:{type:"pc",at:[70,120],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"203.0.113.20","news.example":"198.51.100.10","home.example":"198.51.100.77"}},sw1:{type:"switch",at:[185,120]},fw1:{type:"firewall",at:[330,180],info:"The firewall. Its window is called Seawall",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",nat:"eth1",seawall:{nat:["10.20.4.0/24"],logDefault:!0,zones:{inside:{ifs:["eth0"]},outside:{ifs:["eth1"]},dmz:{ifs:["eth2"]}},addresses:{web01:"203.0.113.20","desk-martin":"10.20.4.28"},services:{web:["tcp/80","tcp/443","tcp/8443"]},users:{"10.20.4.21":"ops","10.20.4.22":"paige","10.20.4.23":"lily","10.20.4.24":"tyler","10.20.4.25":"owen","10.20.4.26":"jason","10.20.4.27":"mary","10.20.4.28":"martin"},groups:{admins:["ops","martin"],dispatch:["paige","jason"],office:["paige","lily","tyler","owen","jason","mary"]},hosts:{"news.example":{cat:"news"},"shipsync.example":{cat:"business",app:"shipsync"},"tidebox.example":{cat:"file-storage",app:"tidebox"},"bank.example":{cat:"finance"},"clinic.example":{cat:"health"},"streamfin.example":{cat:"media",app:"streamfin"},"free-fonts.example":{cat:"newly-registered"}},profiles:{standard:{antivirus:!1,block:[],files:[]}},rules:[{name:"office-dns",from:["inside"],to:["outside"],app:["dns"],service:["application-default"],action:"allow",log:!1},{name:"office-web",from:["inside"],to:["outside"],service:["web"],action:"allow",note:"Web pages only, that is why only these ports are open"},{name:"admin-ssh",from:["inside"],src:["desk-martin"],to:["dmz"],app:["ssh"],service:["application-default"],action:"allow",note:"Martin, from his desk"}]}},isp:{type:"internet",at:[560,90],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},routes:["203.0.113.16/28 via 203.0.113.2"],hosts:{"198.51.100.10":{name:"news.example",ms:24,services:{http:{body:`The news of the day
`},https:{body:`The news of the day
`}}},"198.51.100.77":{name:"home.example",ms:31,services:{"443":{banner:`SSH-2.0-OpenSSH_9.6p1\r
`}}}}},web01:{type:"server",at:[600,285],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The web server",services:{http:{body:`Harbourline timetable
`},ssh:!0}}},cables:["pc1 sw1","sw1 fw1:eth0","fw1:eth1 isp:eth0","fw1:eth2 web01"],people:[{from:"10.20.4.22",dst:"198.51.100.40",host:"shipsync.example",port:8443,app:"shipsync",cat:"business",every:14,bytes:18e4},{from:"10.20.4.22",dst:"198.51.100.10",host:"news.example",port:80,tls:!1,app:"web-browsing",cat:"news",every:45,bytes:3e5},{from:"10.20.4.23",dst:"198.51.100.30",host:"tidebox.example",app:"tidebox-download",cat:"file-storage",file:"agency-pictures.zip",every:18,bytes:24e5},{from:"10.20.4.23",dst:"198.51.100.10",host:"news.example",app:"web-browsing",cat:"news",every:30,bytes:42e4},{from:"10.20.4.24",dst:"198.51.100.50",host:"streamfin.example",app:"streamfin",cat:"media",every:35,bytes:19e6},{from:"10.20.4.24",dst:"198.51.100.60",host:"free-fonts.example",app:"web-browsing",cat:"newly-registered",file:"summer-font.exe",threat:"Paperclip.A",every:16,bytes:73e4},{from:"10.20.4.25",dst:"198.51.100.30",host:"tidebox.example",app:"tidebox-upload",cat:"file-storage",file:"customers-2026.csv",every:26,bytes:58e6},{from:"10.20.4.25",dst:"198.51.100.10",host:"news.example",app:"web-browsing",cat:"news",every:40,bytes:35e4},{from:"10.20.4.26",dst:"198.51.100.77",host:"home.example",tls:!1,app:"ssh",every:28,bytes:61e5},{from:"10.20.4.26",dst:"198.51.100.40",host:"shipsync.example",port:8443,app:"shipsync",cat:"business",every:33,bytes:15e4},{from:"10.20.4.27",dst:"198.51.100.70",host:"bank.example",app:"web-browsing",cat:"finance",every:38,bytes:9e4},{from:"10.20.4.27",dst:"198.51.100.80",host:"clinic.example",app:"web-browsing",cat:"health",every:44,bytes:12e4},{from:"10.20.4.28",dst:"203.0.113.20",port:22,tls:!1,app:"ssh",every:50,bytes:42e3},{from:"10.20.4.66",dst:"198.51.100.200",tls:!1,app:"unknown-tcp",every:20,bytes:900}]}},checks:[{id:"most",title:"Open the `Dashboard`. Which **application** moves the most data?",type:"answer_submitted",prompt:"Name of the application",accept:["tidebox"],see:{t:"Start with the log",id:"s-start-with-the-log"},near:[{k:"ans",v:"streamfin",html:"Films need a lot, too, but there is one with a longer bar."},{k:"ans",v:"owen",html:"That is a person. The task asks for the application, on the first card."}],hints:["Press <code>Dashboard</code> at the top.","Look at the card <code>Applications by data</code>. The longest bar is the first one.","It is <strong>tidebox</strong>, a file storage in the cloud"],learnHtml:"&quot;We allow only web pages.&quot; Before you change anything, find out what goes through these ports. The dashboard adds up the last 90 minutes.",answer:{v:"tidebox"},titleHtml:"Open the <code>Dashboard</code>. Which <strong>application</strong> moves the most data?"},{id:"who",title:"Click this application. The log opens with a filter. **Who** sends tens of megabytes there, again and again?",type:"answer_submitted",prompt:"Name of the user",accept:["owen"],see:{t:"Start with the log",id:"s-start-with-the-log"},near:[{k:"ans",v:"lily",html:"Lily uses it as well, with 2 or 3 MB. Look at the larger numbers."},{k:"ans",v:"tyler",html:"He watches films with <code>streamfin</code>. Filter for <code>tidebox</code>."}],hints:["Click <code>tidebox</code> on the dashboard. The filter says <code>( app eq tidebox )</code>.","Compare the columns <code>User</code> and <code>Bytes</code>. Two people use it, and one of them moves about 50 MB each time.","It is <strong>owen</strong>"],learnHtml:"A company of this size does not send this much to a cloud storage by accident. Find the person behind it. Click the bar, and the traffic log opens with a filter.",answer:{v:"owen"},titleHtml:"Click this application. The log opens with a filter. <strong>Who</strong> sends tens of megabytes there, again and again?"},{id:"port",title:'"Port 443 is only for web pages." Really? Filter the traffic log with `( port.dst eq 443 ) and ( app eq ssh )`. Who is this?',type:"answer_submitted",prompt:"Name of the user",accept:["jason"],see:{t:"Ports are only a habit",id:"s-ports-are-only-a-habit"},near:[{k:"ans",v:"martin",html:"Martin uses SSH on port 22, to the server in the DMZ. That is his work. Who uses it on port 443?"}],hints:["<code>Monitor</code>, <code>Traffic</code>. Write the filter into the field at the top and press Enter.","<code>( port.dst eq 443 ) and ( app eq ssh )</code>. Look at the column <code>User</code>.","It is <strong>jason</strong>. He has an SSH server at home on port 443, and could send anything through it"],learnHtml:"The first data of a session shows what is really talking. An SSH server sends its version at once, whatever port it uses. So the firewall knows, even on port 443.",answer:{v:"jason"},titleHtml:"&quot;Port 443 is only for web pages.&quot; Really? Filter the traffic log with <code>( port.dst eq 443 ) and ( app eq ssh )</code>. Who is this?"},{id:"machine",title:"Now `( app eq unknown-tcp )`. Something without a user talks to the internet every few seconds. From which **address**?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.66"],see:{t:"People in rules",id:"s-people-in-rules"},near:[{k:"ans",v:"198.51.100.200",html:"This is the other side, the destination. The task asks who begins."}],hints:["Filter: <code>( app eq unknown-tcp )</code>.","The column <code>User</code> is empty. Look at <code>Source</code>.","It is <strong>10.20.4.66</strong>"],learnHtml:"Every colleague has a name in the log. Machines have none. This one talks a language that the firewall does not know, and it does so again and again.",answer:{v:"10.20.4.66"},titleHtml:"Now <code>( app eq unknown-tcp )</code>. Something without a user talks to the internet every few seconds. From which <strong>address</strong>?"},{id:"apps",title:"Change the rule `office-web`: applications `web-browsing` and `ssl`, service `application-default`. Commit",type:"simulated_state",condition:"seatest(src=10.20.4.22 dst=198.51.100.10 port=443 tls=1 app=web-browsing cat=news, allow) && seatest(src=10.20.4.22 dst=198.51.100.10 port=80 app=web-browsing cat=news, allow) && seatest(src=10.20.4.26 dst=198.51.100.77 port=443 app=ssh, deny) && seatest(src=10.20.4.66 dst=198.51.100.200 port=443 app=unknown-tcp, deny) && seatest(src=10.20.4.25 dst=198.51.100.30 port=443 tls=1 app=tidebox-upload cat=file-storage, deny)",see:{t:"Applications in rules",id:"s-applications-in-rules"},near:[{k:"if",cond:"searule(office-web, app=web-browsing)",html:"<code>ssl</code> is missing. Most web pages are encrypted, and the firewall calls them <code>ssl</code>."},{k:"if",cond:"searule(office-web, app=ssl)",html:"<code>web-browsing</code> is missing. That is the name for pages without encryption."},{k:"if",cond:"searule(office-web, service=web) && seatest(src=10.20.4.26 dst=198.51.100.77 port=443 app=ssh, deny)",html:"The applications are right. Replace the service <code>web</code> with <code>application-default</code>, so that they are bound to their ports."},{k:"if",cond:"nosearule(office-web)",html:"There is no rule <code>office-web</code> any more. Take <code>Revert</code>, or write it again: from <code>inside</code>, to <code>outside</code>."}],hints:["<code>Policies</code>, <code>Security</code>, double click <code>office-web</code>.","Take <code>web</code> out of the field <code>Service</code> and write <code>application-default</code>. In <code>Application</code>, write <code>web-browsing</code> and <code>ssl</code>, each with Enter.","Application <code>web-browsing</code>, <code>ssl</code>, service <code>application-default</code>, <code>OK</code>, then <code>Commit</code>, <code>Commit</code>"],learnHtml:"Now the rule changes from &quot;port 443&quot; to &quot;web pages&quot;. Everything else that hides behind the port is out.",answer:{steps:["Application <code>web-browsing</code>, <code>ssl</code>, service <code>application-default</code>, <code>OK</code>, then <code>Commit</code>, <code>Commit</code>"]},titleHtml:"Change the rule <code>office-web</code>: applications <code>web-browsing</code> and <code>ssl</code>, service <code>application-default</code>. Commit"},{id:"missing",title:"The telephone rings: Paige cannot work. Filter for the user `paige` and everything that is not allowed. Which application does she need?",type:"answer_submitted",prompt:"Name of the application",accept:["shipsync"],see:{t:"Applications in rules",id:"s-applications-in-rules"},near:[{k:"ans",v:"ssl",html:"Nearly. The firewall knows the service by the name of the server. Look at the column <code>Application</code> in her denied sessions."},{k:"ans",v:"web-browsing",html:"This works for her. Filter for what is not allowed: <code>( action neq allow )</code>."}],hints:["Wait a few seconds. Then write the filter <code>( user.src eq paige ) and ( action neq allow )</code>.","Look at the column <code>Application</code>.","She needs <strong>shipsync</strong>, the booking system"],learnHtml:"A good change always finds something that nobody has told you. Do not open everything again. Look what is missing.",answer:{v:"shipsync"},titleHtml:"The telephone rings: Paige cannot work. Filter for the user <code>paige</code> and everything that is not allowed. Which application does she need?"},{id:"booking",title:"Add the rule `booking`: from `inside` to `outside`, only for the **group** `dispatch`, application `shipsync`, service `application-default`",type:"simulated_state",condition:"seatest(src=10.20.4.22 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, allow) && seatest(src=10.20.4.26 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, allow) && seatest(src=10.20.4.24 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, deny)",see:{t:"People in rules",id:"s-people-in-rules"},near:[{k:"if",cond:"seatest(src=10.20.4.24 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, allow)",html:"Tyler could use it, too. The field <code>Source user</code> must contain <code>dispatch</code>."},{k:"if",cond:"searule(booking) && seatest(src=10.20.4.22 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, deny)",html:"The rule is there but does not fit for Paige. Check the zones, the application <code>shipsync</code> and the service <code>application-default</code>."},{k:"if",cond:"seatest(src=10.20.4.22 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, allow) && seatest(src=10.20.4.26 dst=198.51.100.40 port=8443 tls=1 app=shipsync cat=business, deny)",html:"Paige can work, Jason cannot. Use the group <code>dispatch</code>, not a single name."}],hints:["Fields: source zone <code>inside</code>, source user <code>dispatch</code>, destination zone <code>outside</code>, application <code>shipsync</code>.","The service <code>application-default</code> is already there. ShipSync uses 443 and 8443.","Name <code>booking</code>, the fields as above, action Allow, <code>OK</code>, <code>Commit</code>"],learnHtml:"Only dispatch works with the booking system. You write the group, not the computers. Whoever joins the group tomorrow can work at once.",answer:{steps:["Name <code>booking</code>, the fields as above, action Allow, <code>OK</code>, <code>Commit</code>"]},titleHtml:"Add the rule <code>booking</code>: from <code>inside</code> to <code>outside</code>, only for the <strong>group</strong> <code>dispatch</code>, application <code>shipsync</code>, service <code>application-default</code>"},{id:"agency",title:"Lily fetches pictures from Tidebox, but sends nothing. Add the rule `agency`: user `lily`, application `tidebox-download`",type:"simulated_state",condition:"searule(agency, user=lily action=allow) && searule(agency, app=tidebox-download)",see:{t:"Looking into encrypted traffic",id:"s-looking-into-encrypted-traffic"},near:[{k:"if",cond:"searule(agency, app=tidebox)",html:"With <code>tidebox</code>, Lily could also send files. Use <code>tidebox-download</code>."},{k:"if",cond:"searule(agency, app=tidebox-download) && !searule(agency, user=lily)",html:"Set the source user to <code>lily</code>, and nobody else."}],hints:["<code>Policies</code>, <code>Security</code>, <code>Add</code>. Source zone <code>inside</code>, source user <code>lily</code>, destination zone <code>outside</code>.","Application <code>tidebox-download</code>. Then <code>OK</code> and <code>Commit</code>.","Name <code>agency</code>, the fields as above, <code>Commit</code>"],learnHtml:"Tidebox stays closed for the company. Lily gets an exception, and only in one direction: the firewall knows <code>tidebox-download</code> and <code>tidebox-upload</code> as two different applications.",answer:{steps:["Name <code>agency</code>, the fields as above, <code>Commit</code>"]},titleHtml:"Lily fetches pictures from Tidebox, but sends nothing. Add the rule <code>agency</code>: user <code>lily</code>, application <code>tidebox-download</code>"},{id:"blind",title:"It does not work. Filter for `lily`, and open one of her denied sessions with a click. What of this session was **not visible** for the firewall?",type:"answer_submitted",prompt:"One word",accept:["content","the content","contents","payload","the payload","data","the data"],see:{t:"Looking into encrypted traffic",id:"s-looking-into-encrypted-traffic"},near:[{k:"ans",v:"tidebox",html:"That is what the firewall could see. What did it not see?"},{k:"ans",v:"file",html:"You are close. Read the line <code>Encrypted</code> in the details and take the word from there."}],hints:["Filter: <code>( user.src eq lily ) and ( action neq allow )</code>. Take one that is newer than your rule.","Click the line. Read what stands behind <code>Encrypted</code>.","&quot;Yes, the <strong>content</strong> was not visible.&quot; So the firewall only saw <code>tidebox</code>, not whether it was a download"],learnHtml:"The rule is right, and Lily still calls. Find out what the firewall knew when it decided.",answer:{v:"content"},titleHtml:"It does not work. Filter for <code>lily</code>, and open one of her denied sessions with a click. What of this session was <strong>not visible</strong> for the firewall?"},{id:"decrypt",title:"The firewall must open the encryption. Add a rule in `Policies`, `Decryption`: source zone `inside`, action `Decrypt`. Commit, and Lily gets her pictures",type:"simulated_state",condition:"seatest(src=10.20.4.23 dst=198.51.100.30 port=443 tls=1 app=tidebox-download cat=file-storage host=tidebox.example, allow) && seatest(src=10.20.4.23 dst=198.51.100.30 port=443 tls=1 app=tidebox-upload cat=file-storage host=tidebox.example, deny) && seatest(src=10.20.4.25 dst=198.51.100.30 port=443 tls=1 app=tidebox-download cat=file-storage host=tidebox.example, deny)",see:{t:"Looking into encrypted traffic",id:"s-looking-into-encrypted-traffic"},near:[{k:"if",cond:"searule(agency, app=tidebox)",html:"Remove <code>tidebox</code> from the rule <code>agency</code>. Only <code>tidebox-download</code> should be there."},{k:"if",cond:"searule(agency, app=tidebox-download) && seatest(src=10.20.4.23 dst=198.51.100.30 port=443 tls=1 app=tidebox-download cat=file-storage host=tidebox.example, closed)",html:"The traffic of Lily is still closed. Is the decryption rule committed? Does it say <code>inside</code>, and <code>Decrypt</code>?"}],hints:["<code>Policies</code>, then <code>Decryption</code> in the second line, then <code>Add</code>.","Source zone <code>inside</code>, the other fields empty, action <code>Decrypt</code>. Then <code>OK</code>.","Do not forget <code>Commit</code>"],learnHtml:"The firewall steps into the middle of the connection. The computers of the company already trust its certificate authority. That is the condition for all of this.",answer:{steps:["Do not forget <code>Commit</code>"]},titleHtml:"The firewall must open the encryption. Add a rule in <code>Policies</code>, <code>Decryption</code>: source zone <code>inside</code>, action <code>Decrypt</code>. Commit, and Lily gets her pictures"},{id:"private",title:"Read again what Mary has written in `~/wishes.txt`. Do **not** decrypt the categories `finance` and `health`. Everything else stays open for the inspection",type:"simulated_state",condition:"seatest(src=10.20.4.27 dst=198.51.100.70 port=443 tls=1 app=web-browsing cat=finance host=bank.example, closed) && seatest(src=10.20.4.27 dst=198.51.100.80 port=443 tls=1 app=web-browsing cat=health host=clinic.example, closed) && seatest(src=10.20.4.27 dst=198.51.100.10 port=443 tls=1 app=web-browsing cat=news host=news.example, opened) && seatest(src=10.20.4.23 dst=198.51.100.30 port=443 tls=1 app=tidebox-download cat=file-storage host=tidebox.example, opened)",see:{t:"Looking into encrypted traffic",id:"s-looking-into-encrypted-traffic"},near:[{k:"if",cond:"seatest(src=10.20.4.27 dst=198.51.100.70 port=443 tls=1 app=web-browsing cat=finance host=bank.example, closed) && seatest(src=10.20.4.27 dst=198.51.100.80 port=443 tls=1 app=web-browsing cat=health host=clinic.example, opened)",html:"The bank is private now, the doctor is not. Add the category <code>health</code>."},{k:"if",cond:"seatest(src=10.20.4.27 dst=198.51.100.10 port=443 tls=1 app=web-browsing cat=news host=news.example, closed)",html:"Now nothing is inspected any more. The general rule <code>Decrypt</code> for <code>inside</code> must stay, below the exception."},{k:"if",cond:"committed(5) && seatest(src=10.20.4.27 dst=198.51.100.70 port=443 tls=1 app=web-browsing cat=finance host=bank.example, opened)",html:"The bank is still opened. Is your exception above the general rule, and committed?"}],hints:["<code>Decryption</code>, <code>Add</code>: URL category <code>finance</code> and <code>health</code>, action <code>Do not decrypt</code>.","The first rule that fits decides. Click the new rule, then <code>Move up</code>.","The rule with <code>Do not decrypt</code> must be number 1. Then <code>Commit</code>"],learnHtml:"What is technically possible is not always right. At this moment, the firewall could read the bank account of Mary. Write the exception, and put it in the right place.",answer:{steps:["The rule with <code>Do not decrypt</code> must be number 1.","Then <code>Commit</code>"]},titleHtml:"Read again what Mary has written in <code>~/wishes.txt</code>. Do <strong>not</strong> decrypt the categories <code>finance</code> and <code>health</code>. Everything else stays open for the inspection"},{id:"profile",title:"Open `Objects`, `Profiles`. Let `standard` block files with **malware** and pages of the category **Phishing**. Then set this profile in the rules `office-web` and `agency`",type:"simulated_state",condition:"seatest(src=10.20.4.24 dst=198.51.100.60 port=443 tls=1 app=web-browsing cat=newly-registered threat=X, virus) && seatest(src=10.20.4.24 dst=198.51.100.60 port=443 tls=1 app=web-browsing cat=phishing, url) && seatest(src=10.20.4.23 dst=198.51.100.30 port=443 tls=1 app=tidebox-download cat=file-storage threat=X, virus) && seatest(src=10.20.4.22 dst=198.51.100.10 port=443 tls=1 app=web-browsing cat=news, allow)",see:{t:"Security profiles",id:"s-security-profiles"},near:[{k:"if",cond:"searule(office-web, profile=standard) && !searule(agency, profile=standard)",html:"The rule <code>agency</code> has no profile yet. Malware can also come from the agency."},{k:"if",cond:"searule(agency, profile=standard) && !searule(office-web, profile=standard)",html:"The rule <code>office-web</code> has no profile yet."},{k:"if",cond:"searule(office-web, profile=standard) && seatest(src=10.20.4.24 dst=198.51.100.60 port=443 tls=1 app=web-browsing cat=newly-registered threat=X, allow)",html:"The rules use the profile, but it lets malware pass. Tick <code>Block files with malware</code> in <code>Objects</code>, <code>Profiles</code>."},{k:"if",cond:"searule(office-web, profile=standard) && seatest(src=10.20.4.24 dst=198.51.100.60 port=443 tls=1 app=web-browsing cat=phishing, allow)",html:"Malware is blocked, phishing pages are not. Tick <code>Phishing</code> as well."}],hints:["<code>Objects</code>, <code>Profiles</code>: tick <code>Block files with malware</code> and <code>Phishing</code>.","Then <code>Policies</code>, <code>Security</code>: open <code>office-web</code>, and choose <code>standard</code> in <code>Security profile</code>. The same for <code>agency</code>.","Two boxes, two rules, one <code>Commit</code>"],learnHtml:"Now the firewall can read, so let it check what it reads. A profile alone does nothing. It works only in the rules that name it.",answer:{steps:["Two boxes, two rules, one <code>Commit</code>"]},titleHtml:"Open <code>Objects</code>, <code>Profiles</code>. Let <code>standard</code> block files with <strong>malware</strong> and pages of the category <strong>Phishing</strong>. Then set this profile in the rules <code>office-web</code> and <code>agency</code>"},{id:"threat",title:"It does not take long. Look into `Monitor`, `Threat`: what is the **name** of the malware that was stopped?",type:"answer_submitted",prompt:"Name of the malware",accept:["paperclip.a","paperclip"],see:{t:"Security profiles",id:"s-security-profiles"},near:[{k:"ans",v:"tyler",html:"That is the person who fetched it. The task asks for the name of the malware."},{k:"ans",v:"virus",html:"This is the kind. Take the column <code>Name</code>."},{k:"ans",v:"summer-font.exe",html:"This is the file. What did the firewall call the malware in it?"}],hints:["<code>Monitor</code>, then <code>Threat</code> in the second line. Wait some seconds if the list is empty.","Look at the column <code>Name</code>, in a line with the kind <code>virus</code>.","It is <strong>Paperclip.A</strong>. The user is Tyler, and the file came from a page with free fonts"],learnHtml:"Somebody has been fetching the same bad file for the last hour and a half. Until a minute ago, nobody could see it.",answer:{v:"paperclip.a"},titleHtml:"It does not take long. Look into <code>Monitor</code>, <code>Threat</code>: what is the <strong>name</strong> of the malware that was stopped?"},{id:"admins",title:"Martin has a new desk, and his SSH rule was made for the old address. Change `admin-ssh`: the **group** `admins` from every desk, and nobody else",type:"simulated_state",condition:"seatest(src=10.20.4.90 dst=203.0.113.20 port=22 app=ssh user=martin, allow) && seatest(src=10.20.4.21 dst=203.0.113.20 port=22 app=ssh user=ops, allow) && seatest(src=10.20.4.28 dst=203.0.113.20 port=22 app=ssh user=tyler, deny) && seatest(src=10.20.4.28 dst=203.0.113.20 port=22 app=ssh user=none, deny)",see:{t:"People in rules",id:"s-people-in-rules"},near:[{k:"if",cond:"seatest(src=10.20.4.28 dst=203.0.113.20 port=22 app=ssh user=tyler, allow)",html:"Now everybody gets in. The field <code>Source user</code> must contain <code>admins</code>."},{k:"if",cond:"searule(admin-ssh, user=admins) && seatest(src=10.20.4.90 dst=203.0.113.20 port=22 app=ssh user=martin, deny)",html:"The group is there, but the old address still stands in <code>Source address</code>. Remove it."},{k:"if",cond:"searule(admin-ssh, user=martin)",html:"Martin gets in, but he is not the only administrator. Use the group."}],hints:["Double click <code>admin-ssh</code>. Remove <code>desk-martin</code> from <code>Source address</code>.","Write <code>admins</code> into <code>Source user</code>.","Source address any, source user <code>admins</code>, <code>Commit</code>"],learnHtml:"A rule for an address protects a desk. A rule for a group protects a job. If somebody else sits down at Martin&#39;s old desk, he must not reach the servers.",answer:{steps:["Source address any, source user <code>admins</code>, <code>Commit</code>"]},titleHtml:"Martin has a new desk, and his SSH rule was made for the old address. Change <code>admin-ssh</code>: the <strong>group</strong> <code>admins</code> from every desk, and nobody else"}],flags:[],quiz:[{id:"q1",prompt:"How does a next-generation firewall know that a session is SSH, although it uses port 443?",options:["The port number is translated back to 22","It asks the server on the other side","It reads the first data of the session","The user has to say it when he signs in"],correct:2,explanation:"The content gives the application away. An SSH server sends its version first, a web browser sends GET or a TLS hello.",promptHtml:"How does a next-generation firewall know that a session is SSH, although it uses port 443?",optionsHtml:["The port number is translated back to 22","It asks the server on the other side","It reads the first data of the session","The user has to say it when he signs in"],explHtml:"The content gives the application away. An SSH server sends its version first, a web browser sends GET or a TLS hello."},{id:"q2",prompt:"What does the service `application-default` mean?",options:["Only the applications that came with the firewall","All applications on all ports, as long as they are known","Each application only on its usual port","The default action of the firewall"],correct:2,explanation:"SSH is allowed on 22 and nowhere else, web pages on 80 and 443. Applications on strange ports are a typical sign of a tunnel.",promptHtml:"What does the service <code>application-default</code> mean?",optionsHtml:["Only the applications that came with the firewall","All applications on all ports, as long as they are known","Each application only on its usual port","The default action of the firewall"],explHtml:"SSH is allowed on 22 and nowhere else, web pages on 80 and 443. Applications on strange ports are a typical sign of a tunnel."},{id:"q3",prompt:"Without decryption, what does the firewall see of a visit to an https page?",options:["The server name and the amount of data","Nothing at all","The text, but no pictures","The whole page with its links, but not the passwords"],correct:0,explanation:"The name stands in the first message of TLS, in clear text. Address, port, time and amount are visible, too. The content is not.",promptHtml:"Without decryption, what does the firewall see of a visit to an https page?",optionsHtml:["The server name and the amount of data","Nothing at all","The text, but no pictures","The whole page with its links, but not the passwords"],explHtml:"The name stands in the first message of TLS, in clear text. Address, port, time and amount are visible, too. The content is not."},{id:"q4",prompt:"Why must the computers trust the certificate of the firewall for TLS inspection?",options:["Because the certificates of real servers cannot be read","Because otherwise the bank complains","Because the firewall gets faster this way","Because the firewall plays the real server"],correct:3,explanation:"There are two encrypted connections: browser to firewall, and firewall to server. For the first one the firewall issues certificates itself. A computer that does not know it shows a warning.",promptHtml:"Why must the computers trust the certificate of the firewall for TLS inspection?",optionsHtml:["Because the certificates of real servers cannot be read","Because otherwise the bank complains","Because the firewall gets faster this way","Because the firewall plays the real server"],explHtml:"There are two encrypted connections: browser to firewall, and firewall to server. For the first one the firewall issues certificates itself. A computer that does not know it shows a warning."},{id:"q5",prompt:"Which pages are normally **not** decrypted?",options:["News, because everybody may read it","Cloud storage, because the files are large","New domains, because nobody knows them","Bank and health pages, because they are private"],correct:3,explanation:"In many countries, law and works councils demand it. New domains and cloud storage are exactly the places where the look inside is worth it.",promptHtml:"Which pages are normally <strong>not</strong> decrypted?",optionsHtml:["News, because everybody may read it","Cloud storage, because the files are large","New domains, because nobody knows them","Bank and health pages, because they are private"],explHtml:"In many countries, law and works councils demand it. New domains and cloud storage are exactly the places where the look inside is worth it."}],groups:[{title:"What really happens",checks:["most","who","port","machine"]},{title:"From ports to applications",checks:["apps","missing","booking"]},{title:"Behind the encryption",checks:["agency","blind","decrypt","private","profile","threat","admins"]}],walk:`<ol>
<li>Dashboard, card &quot;Applications by data&quot;: the first line is <code>tidebox</code>.</li>
<li>Click <code>tidebox</code>. The sessions with around 58 MB belong to <code>owen</code>. Lily&#39;s are small.</li>
<li>Filter <code>( port.dst eq 443 ) and ( app eq ssh )</code>: the user is <code>jason</code>.</li>
<li>Filter <code>( app eq unknown-tcp )</code>: the source is <code>10.20.4.66</code>, and there is no user.</li>
<li><code>Policies</code>, <code>Security</code>, double click <code>office-web</code>: applications <code>web-browsing</code> and <code>ssl</code>, service <code>application-default</code>. <code>OK</code>, <code>Commit</code>.</li>
<li>Filter <code>( user.src eq paige ) and ( action neq allow )</code>: application <code>shipsync</code>.</li>
<li><code>Add</code>: name <code>booking</code>, from <code>inside</code>, user <code>dispatch</code>, to <code>outside</code>, application <code>shipsync</code>, service <code>application-default</code>. <code>Commit</code>.</li>
<li><code>Add</code>: name <code>agency</code>, from <code>inside</code>, user <code>lily</code>, to <code>outside</code>, application <code>tidebox-download</code>. <code>Commit</code>.</li>
<li>Filter <code>( user.src eq lily ) and ( action neq allow )</code>, click a line: &quot;yes, the content was not visible&quot;.</li>
<li><code>Policies</code>, <code>Decryption</code>, <code>Add</code>: source zone <code>inside</code>, action <code>Decrypt</code>. <code>Commit</code>.</li>
<li><code>Add</code> again: categories <code>finance</code> and <code>health</code>, action <code>Do not decrypt</code>. Select it, <code>Move up</code>, <code>Commit</code>.</li>
<li><code>Objects</code>, <code>Profiles</code>: tick the two boxes. Then set the profile <code>standard</code> in <code>office-web</code> and <code>agency</code>, <code>Commit</code>.</li>
<li><code>Monitor</code>, <code>Threat</code>: <code>Paperclip.A</code>.</li>
<li><code>admin-ssh</code>: remove the source address, add the user <code>admins</code>. <code>Commit</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a port number says little today</li>
<li>To allow applications and people, not numbers and addresses</li>
<li>How a firewall opens encrypted traffic, and what is wrong with that</li>
<li>What security profiles do</li>
<li>To answer the question &quot;who has sent what to where?&quot; from a log</li>
</ul>
<h2 id="s-ports-are-only-a-habit">Ports are only a habit</h2>
<p>Thirty years ago, a port was almost a name: 25 was mail, 80 was the web. Today nearly everything uses <strong>port 443</strong>: web pages, films, messengers, cloud storage, and also programs that want to hide.</p>
<p>A classic firewall looks at five things: two addresses, two ports, one protocol. For it, a web page and a stolen list of customers are the same, as long as both go to port 443.</p>
<p>A <strong>next-generation firewall</strong>, NGFW for short, also asks:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Name</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Which program is talking?</td>
<td><strong>application</strong> identification</td>
<td><code>ssh</code> on port 443 is still <code>ssh</code></td>
</tr>
<tr>
<td>Who sits at the computer?</td>
<td><strong>user</strong> identification</td>
<td><code>paige</code>, group <code>dispatch</code></td>
</tr>
<tr>
<td>What is inside?</td>
<td>content inspection</td>
<td>a file with malware</td>
</tr>
<tr>
<td>What kind of page is it?</td>
<td><strong>URL category</strong></td>
<td>news, bank, phishing</td>
</tr>
</tbody></table></div>
<p>The product in this lab is called Seawall. It is invented, but the words and the windows are similar on the real ones. If you can use one, you find your way in the others.</p>
<h2 id="s-start-with-the-log">Start with the log</h2>
<p>Do not begin with rules. First look at what really happens. The <strong>dashboard</strong> shows sums: which application, which user, which rule. One click leads to the single sessions.</p>
<p>The <strong>traffic log</strong> has one line for each session, written at its end. The filter is a small language:</p>
<pre><code>( app eq ssh )
( user.src eq paige ) and ( action neq allow )
( addr.src in 10.20.4.0/24 ) and ( port.dst eq 443 )
</code></pre>
<p><code>eq</code> means equal, <code>neq</code> means not equal, <code>in</code> tests a network. You can also click a value in the table, and the filter grows.</p>
<p>A value of its own is <strong>unknown-tcp</strong>: there was data, but it looks like nothing that the firewall knows. That is either a self-written program of your company, or something that you want to know more about.</p>
<h2 id="s-applications-in-rules">Applications in rules</h2>
<p>The first packets of a session show only addresses and ports. The firewall lets them pass if a rule <strong>could</strong> fit. As soon as it recognises the application, it asks the rules again. If no rule fits any more, the session is cut. So you may see that a connection opens and dies one moment later.</p>
<p>In the rule you name the applications, and as service you choose <strong>application-default</strong>. It means: this application, and only on its usual port. SSH on port 443 fails, and a web server on port 4444 fails, too.</p>
<p>Two names that you will often need:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Application</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>web-browsing</code></td>
<td>web pages that the firewall can read</td>
</tr>
<tr>
<td><code>ssl</code></td>
<td>encrypted, and nothing more is known. Most https pages</td>
</tr>
</tbody></table></div>
<p>If the firewall recognises a service by the name of its server, it gets its own name, such as <code>shipsync</code>. Then <code>ssl</code> does not fit any more. After the change of a rule, somebody will miss something. That is normal: look at the log, find the name of the application, ask whether it is needed, and write a rule for it.</p>
<h2 id="s-people-in-rules">People in rules</h2>
<p>Addresses change, people move to a new desk. The firewall asks the sign-in server which person sits at which address. Then the rule says <code>dispatch</code> and not <code>10.20.4.22</code>. A new colleague gets into the group, and all rules fit at once.</p>
<p>Machines have no user. A printer or a camera that talks to the internet deserves a rule of its own, or none.</p>
<h2 id="s-looking-into-encrypted-traffic">Looking into encrypted traffic</h2>
<p>TLS hides the content, also from the firewall. It sees the name of the server, the time and the amount of data. That is often enough to recognise the service. It is not enough to tell whether somebody <strong>fetches</strong> a file or <strong>sends</strong> one.</p>
<p>With <strong>TLS inspection</strong>, the firewall stands in the middle:</p>
<pre><code>browser  &lt;== TLS 1 ==&gt;  firewall  &lt;== TLS 2 ==&gt;  server
                     reads and checks
</code></pre>
<p>For the browser, the firewall issues a certificate with the name of the server. This works only if the computer trusts the <strong>certificate authority</strong> of the firewall. In a company, the administrators install it on all computers.</p>
<p>This is a strong tool, and it has a price:</p>
<ul>
<li>It breaks privacy. Banks, doctors and the like are <strong>excluded</strong>. In many countries you must also ask the works council and tell the people.</li>
<li>The firewall now knows all passwords that pass through. It must be guarded very well.</li>
<li>Some programs accept only the certificate of their own maker, and refuse to work. This is called <strong>certificate pinning</strong>.</li>
<li>It costs a lot of computing power.</li>
</ul>
<p>The decryption rules are read from top to bottom, too. So the exceptions stand <strong>above</strong> the general rule.</p>
<p>There is also <strong>QUIC</strong>, a newer way to carry web pages over UDP port 443. Many firewalls cannot open it. Companies often block it, and the browsers go back to TCP without complaint.</p>
<h2 id="s-security-profiles">Security profiles</h2>
<p>An allowed session can still be harmful. A <strong>profile</strong> is a list of checks for allowed traffic, and you attach it to a rule:</p>
<ul>
<li><strong>Antivirus</strong> compares files with known malware</li>
<li><strong>URL filtering</strong> blocks categories of pages</li>
<li><strong>File blocking</strong> stops kinds of files, such as programs</li>
<li><strong>Intrusion prevention</strong> looks for known attacks. Lab 15 is about this</li>
</ul>
<p>What a profile stops, stands in the <strong>threat log</strong>. A profile can only check what the firewall can read. Without decryption, most malware passes unseen.</p>
<h2 id="s-what-it-cannot-do">What it cannot do</h2>
<p>An NGFW is not a magic wall. It guesses the application, and guesses can be wrong. It does not see laptops that work at home without the tunnel. And it has the same weakness as every firewall: a rule &quot;any to any, allow&quot; makes all the technology useless.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-41: Guidelines on Firewalls and Firewall Policy</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8446" target="_blank" rel="noopener noreferrer">RFC 8446: TLS 1.3</a></li>
<li><a href="https://www.nccoe.nist.gov/addressing-visibility-challenges-tls-13" target="_blank" rel="noopener noreferrer">NIST SP 1800-37: Addressing Visibility Challenges with TLS 1.3</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9000" target="_blank" rel="noopener noreferrer">RFC 9000: QUIC</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"10-firewall-logs",title:"Reading firewall logs",summary:'A day of dropped packets, more than 800 lines. Find the scan, the search for open file shares and the computer that calls home. Then solve three tickets of colleagues who say "the firewall blocks me", and one of them is wrong.',track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["logs","iptables","grep","awk","port scan","beacon","troubleshooting"],objectives:["Read every field of a log line","Count, sort and compare with a few commands","Tell scans, sweeps and beacons from noise","Find out which device blocks a connection","Decide what is worth a line in the log"],standards:{nist:["SP 800-92","SP 800-41"],mitre_attack:["T1046","T1595.001","T1071","T1571"],cis:["Control 8"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","pc2","app01","db01","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"What happened yesterday?",body:"Martin: here is the log of fw1 of the 17th, /var/log/fw1-2026-11-17.log. Please tell me what is only noise, and what I should worry about. Three colleagues also say that the firewall blocks them. Their tickets are in ~/tickets.txt.",icon:"fwwall"},files:[{path:"/home/learner/tickets.txt",content:`Open tickets, 18 November
=========================
#412  Paige (pc2): I cannot print on printer1 in the server room (10.20.8.60, port 9100)
#413  Lily: the new app01 cannot reach the partner, https://198.51.100.10. Everybody else can
#414  Martin (pc1): no connection to the database on db01, port 5432. The rule on fw1 is there!

Networks
office   10.20.4.0/24    eth0
outside  203.0.113.2     eth1
servers  10.20.8.0/24    eth2
guests   10.20.30.0/24   eth3
`}],fwlogs:[{path:"/var/log/fw1-2026-11-17.log",seed:13,lines:[{prefix:"fw1-in: ",in:"eth1",from:["192.0.2.0/24","198.51.100.0/25","203.0.113.128/25"],to:"203.0.113.2",ports:[23,23,23,445,22,3389,8080,1433,6379,5900,2323,81],n:290,spread:!0},{prefix:"fw1-in: ",in:"eth1",from:["192.0.2.0/24","203.0.113.128/25"],to:"203.0.113.2",ports:[5060,161,123,1900,53],proto:"udp",n:60,spread:!0},{prefix:"fw1-in: ",in:"eth1",from:"192.0.2.45",to:"203.0.113.2",ports:[1194],proto:"udp",n:1,start:"02:31:44"},{prefix:"fw1-in: ",in:"eth1",from:"198.51.100.223",to:"203.0.113.2",ports:[22],n:137,start:"04:10",every:31,jitter:9},{prefix:"fw1-in: ",in:"eth1",from:"203.0.113.77",to:"203.0.113.2",ports:[21,25,53,79,81,88,110,111,113,119,135,139,143,179,199,389,427,444,445,465,513,514,515,543,548,554,587,631,646,873,990,993,995,1025,1720,1723,1755,1900,2e3,2049,2121,3e3,3306,3389,5e3,5060,5432,5631,5800,5900,6e3,6646,7070,8e3,8009,8081,8443,8888,9100,9999],step:!0,n:60,start:"13:42:08",every:.3},{prefix:"fw1-fwd: ",in:"eth3",out:"eth2",from:"10.20.30.66",to:["10.20.8.1","10.20.8.2","10.20.8.3","10.20.8.4","10.20.8.5","10.20.8.6","10.20.8.7","10.20.8.8","10.20.8.9","10.20.8.10","10.20.8.11","10.20.8.12","10.20.8.13","10.20.8.14","10.20.8.15","10.20.8.16","10.20.8.17","10.20.8.18","10.20.8.19","10.20.8.20","10.20.8.21","10.20.8.22","10.20.8.23","10.20.8.24","10.20.8.25","10.20.8.26","10.20.8.27","10.20.8.28","10.20.8.29","10.20.8.30"],ports:[445],each:!0,start:"15:20:31",every:1,ttl:127},{prefix:"fw1-fwd: ",in:"eth0",out:"eth1",from:"10.20.4.57",to:"198.51.100.200",ports:[8443],n:144,start:"00:03:12",every:600,jitter:4,ttl:127},{prefix:"fw1-fwd: ",in:"eth0",out:"eth1",from:["10.20.4.21","10.20.4.22","10.20.4.31","10.20.4.44"],to:"198.51.100.10",ports:[443],n:74,spread:!0,flags:"ACK FIN",ttl:63},{prefix:"fw1-fwd: ",in:"eth0",out:"eth2",from:"10.20.4.22",to:"10.20.8.60",ports:[9100],n:9,start:"16:02:10",every:14,ttl:63},{prefix:"fw1-fwd: ",in:"eth3",out:"eth2",from:["10.20.30.15","10.20.30.31","10.20.30.40"],to:["10.20.8.20","10.20.8.60"],ports:[22,631,5353],n:21,spread:!0,ttl:63}]}],world:{admin:!0},stopped:["harbour-sync","nginx"],net:{me:"fw1",title:"fw1 today",about:"The rules of fw1 are active. Try a connection, and then look into the log.",lock:!0,ports:!0,protocols:!0,devices:{pc1:{type:"pc",at:[70,60],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"The computer of Martin"},pc2:{type:"pc",at:[70,160],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{printer1:"10.20.8.60",web01:"10.20.8.20"}},pc7:{type:"pc",at:[70,260],ip:"10.20.4.57/24",gw:"10.20.4.1",info:"A computer in the accounts department",visits:{to:"198.51.100.200",port:8443,every:60,burst:1}},sw1:{type:"switch",at:[190,150]},fw1:{type:"firewall",os:"linux",at:[330,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"10.20.8.1/24"},eth3:{ip:"10.20.30.1/24"}},gw:"203.0.113.1",hosts:{web01:"10.20.8.20",db01:"10.20.8.30",app01:"10.20.8.40",printer1:"10.20.8.60",pc1:"10.20.4.21"},services:{ssh:{run:"sshd"}},info:"The firewall. You sit at its console",nf:{rules:`*nat
:PREROUTING ACCEPT [0:0]
:INPUT ACCEPT [0:0]
:OUTPUT ACCEPT [0:0]
:POSTROUTING ACCEPT [0:0]
-A POSTROUTING -o eth1 -j MASQUERADE
COMMIT
*filter
:INPUT ACCEPT [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
:LOGDROP - [0:0]
-A FORWARD -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A FORWARD -m conntrack --ctstate INVALID -j DROP
-A FORWARD -s 10.20.8.17/32 -m comment --comment "old mail server, 2019" -j DROP
-A FORWARD -s 10.20.8.40/32 -m comment --comment "old scanner, 2019" -j DROP
-A FORWARD -s 10.20.4.0/24 -d 10.20.8.0/24 -p tcp -m multiport --dports 22,80,443,5432 -j ACCEPT
-A FORWARD -i eth0 -o eth1 -p tcp -m multiport --dports 80,443 -j ACCEPT
-A FORWARD -i eth2 -o eth1 -p tcp -m multiport --dports 80,443 -j ACCEPT
-A FORWARD -i eth3 -o eth1 -p tcp -m multiport --dports 80,443 -j ACCEPT
-A FORWARD -j LOGDROP
-A LOGDROP -m limit --limit 10/min --limit-burst 20 -j LOG --log-prefix "fw1-fwd: "
-A LOGDROP -j DROP
COMMIT
`}},isp:{type:"internet",at:[330,370],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"partner.example",ms:24,services:{http:{body:`partner
`},https:{body:`The partner says hello
`}}},"198.51.100.200":{name:"c2.example",ms:90,services:{"8443":!0}}}},sw2:{type:"switch",at:[470,200]},web01:{type:"server",at:[620,60],ip:"10.20.8.20/24",gw:"10.20.8.1",services:{http:{body:`Harbourline timetable
`},ssh:!0}},db01:{type:"server",at:[620,160],ip:"10.20.8.30/24",gw:"10.20.8.1",info:"The database server. It has a firewall of its own",services:{"5432":{name:"postgres"},ssh:{run:"sshd"}},linux:{world:{admin:!0},stopped:["harbour-sync","nginx"]},nf:{ufw:["allow OpenSSH","allow from 10.20.8.0/24 to any port 5432 proto tcp"]}},app01:{type:"server",at:[620,260],ip:"10.20.8.40/24",gw:"10.20.8.1",info:"The new application server",services:{ssh:!0},hosts:{"partner.example":"198.51.100.10"}},printer1:{type:"printer",at:[620,360],ip:"10.20.8.60/24",gw:"10.20.8.1",info:"The printer in the server room"},guest1:{type:"laptop",at:[190,330],ip:"10.20.30.15/24",gw:"10.20.30.1",info:"A visitor"}},cables:["pc1 sw1","pc2 sw1","pc7 sw1","sw1 fw1:eth0","fw1:eth1 isp","fw1:eth2 sw2","web01 sw2","db01 sw2","app01 sw2","printer1 sw2","fw1:eth3 guest1"]}},checks:[{id:"one",title:"In the log of the 17th, look for the line of `02:31:44`. Which **port** did the stranger want, and with which protocol?",detail:"`/var/log/fw1-2026-11-17.log`. You need `sudo` to read it",type:"answer_submitted",prompt:"For example 443/tcp",accept:["1194/udp","1194 udp","udp/1194","udp 1194","1194"],see:{t:"One line, field by field",id:"s-one-line-field-by-field"},near:[{k:"cmd",re:"^(grep|cat|less|head) .*fw1-2026",fl:"",html:"Permission denied? Only root and the group adm may read this file. Put <code>sudo</code> in front."},{k:"ans",v:"/^\\d{4,5}\\/udp$/i",html:"Take the destination port, <code>DPT</code>. <code>SPT</code> is the random port of the sender."}],hints:["<code>grep</code> finds the line by its time. The file belongs to the system, so you need <code>sudo</code>.","<code>sudo grep &#39;02:31:44&#39; /var/log/fw1-2026-11-17.log</code>","<code>PROTO=UDP</code> and <code>DPT=1194</code>. The answer is <strong>1194/udp</strong>. That is OpenVPN: somebody was looking for a VPN gateway"],learnHtml:"Begin with a single line, and read it from left to right. This one is not a TCP connection, so there are no flags at the end.",answer:{v:"1194/udp"},titleHtml:"In the log of the 17th, look for the line of <code>02:31:44</code>. Which <strong>port</strong> did the stranger want, and with which protocol?",detailHtml:"<code>/var/log/fw1-2026-11-17.log</code>. You need <code>sudo</code> to read it"},{id:"count",title:"How many packets from **outside** were dropped on this day? These lines have the prefix `fw1-in:`",type:"answer_submitted",prompt:"Number of lines",accept:["548"],see:{t:"Counting and sorting",id:"s-counting-and-sorting"},near:[{k:"ans",v:"826",html:"That is the whole file. Count only the lines with <code>fw1-in:</code>."},{k:"ans",v:"278",html:"Those are the lines with <code>fw1-fwd:</code>, packets that wanted to pass through."}],hints:["<code>grep -c</code> counts lines.","The prefix is <code>fw1-in:</code>","<code>sudo grep -c &#39;fw1-in:&#39; /var/log/fw1-2026-11-17.log</code> says <strong>548</strong>"],learnHtml:"More than five hundred knocks at one single address on one day. That is normal for the internet. No need to be afraid, but a good reason for a firewall.",answer:{v:"548"},titleHtml:"How many packets from <strong>outside</strong> were dropped on this day? These lines have the prefix <code>fw1-in:</code>"},{id:"top",title:"Which **address** outside has knocked most often?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.223"],see:{t:"Counting and sorting",id:"s-counting-and-sorting"},near:[{k:"ans",v:"10.20.4.57",html:"This address is inside. Count only the lines with <code>fw1-in:</code>."},{k:"ans",v:"203.0.113.77",html:"This one is second. Look at the first line of the sorted list."}],hints:["<code>grep -o &#39;SRC=[0-9.]*&#39;</code> prints only this part of each line.","<code>sudo grep &#39;fw1-in:&#39; /var/log/fw1-2026-11-17.log | grep -o &#39;SRC=[0-9.]*&#39; | sort | uniq -c | sort -rn | head</code>","The first line has the count 137: <strong>198.51.100.223</strong>. It always tries port 22, so it looks for SSH passwords"],learnHtml:"Now cut out only the address, and count equal ones. The four commands at the end are worth learning by heart: <code>sort | uniq -c | sort -rn | head</code>.",answer:{v:"198.51.100.223"},titleHtml:"Which <strong>address</strong> outside has knocked most often?"},{id:"scan",title:"Another one has tried **60 different ports** within 20 seconds. A port scan! Which address?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77"],see:{t:"Five patterns",id:"s-five-patterns"},near:[{k:"ans",v:"198.51.100.223",html:"It has the most lines, but all of them are for port 22. Look for many different ports."}],hints:["If you only want to look: <code>sudo grep &#39;13:42&#39; /var/log/fw1-2026-11-17.log | less</code>","Or let the computer count pairs of address and port, with the long <code>sed</code> line from the lesson.","The address is <strong>203.0.113.77</strong>, from 13:42:08 on, sixty ports in eighteen seconds"],learnHtml:"The number of lines alone does not show a scan. What counts is how many <strong>different</strong> ports one address has tried.",answer:{v:"203.0.113.77"},titleHtml:"Another one has tried <strong>60 different ports</strong> within 20 seconds. A port scan! Which address?"},{id:"sweep",title:"In the guest network, `10.20.30.66` did the opposite: always the same port, but one server after the other. Which **port**?",type:"answer_submitted",prompt:"Port number",accept:["445","smb"],see:{t:"Five patterns",id:"s-five-patterns"},near:[{k:"ans",v:"30",html:"That is how many servers it has tried. Which port?"}],hints:["<code>sudo grep &#39;SRC=10.20.30.66&#39; /var/log/fw1-2026-11-17.log</code>","Compare the fields <code>DST</code> and <code>DPT</code> from line to line.","<code>DPT=445</code> in all lines, so <strong>445</strong>. That is SMB, the file shares of Windows"],learnHtml:"A visitor&#39;s laptop asks thirty servers in thirty seconds. It is not interested in one computer, it is looking for one service. This is how a worm spreads.",answer:{v:"445"},titleHtml:"In the guest network, <code>10.20.30.66</code> did the opposite: always the same port, but one server after the other. Which <strong>port</strong>?"},{id:"beacon",title:"The most important one is quiet. A computer in the **office** tries to reach the same address outside, day and night, every ten minutes. Which computer is it?",detail:"Lines with `IN=eth0 OUT=eth1`, and the flag `SYN`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.57"],see:{t:"Five patterns",id:"s-five-patterns"},near:[{k:"ans",v:"198.51.100.200",html:"That is the target outside. Which computer of the office wants to go there?"},{k:"ans",v:"10.20.4.21",html:"This computer only sends late packets with <code>ACK FIN</code>. They are harmless. Look for lines with <code>SYN</code>."},{k:"ans",v:"10.20.4.22",html:"This computer only sends late packets with <code>ACK FIN</code>. They are harmless. Look for lines with <code>SYN</code>."}],hints:["You need the lines with <code>IN=eth0 OUT=eth1</code>. The ones with <code>ACK FIN</code> are harmless late packets, so look for <code>SYN</code>.","<code>sudo grep &#39;IN=eth0 OUT=eth1&#39; /var/log/fw1-2026-11-17.log | grep &#39; SYN &#39; | tail</code>","It is always <strong>10.20.4.57</strong>, always to 198.51.100.200, port 8443"],learnHtml:"Here the direction is what matters. Packets that want to get <strong>out</strong> and are dropped show programs that nobody has allowed. A person does not come back every ten minutes at three o&#39;clock in the night.",answer:{v:"10.20.4.57"},titleHtml:"The most important one is quiet. A computer in the <strong>office</strong> tries to reach the same address outside, day and night, every ten minutes. Which computer is it?",detailHtml:"Lines with <code>IN=eth0 OUT=eth1</code>, and the flag <code>SYN</code>"},{id:"isolate",title:"This computer is probably infected. Until somebody has looked at it, nothing from it may pass `fw1` any more, not even to the servers",type:"simulated_state",condition:"noreach(pc7, web01, 80) && noreach(pc7, 198.51.100.10, 80) && reach(pc2, web01, 80) && reach(pc2, 198.51.100.10, 80)",see:{t:"Five patterns",id:"s-five-patterns"},near:[{k:"cmd",re:"-A FORWARD .*10\\.20\\.4\\.57",fl:"",html:"At the end of the list, this rule comes too late. The office may already use port 80 of the servers. Insert it at place 1."},{k:"if",cond:"noreach(pc2, web01, 80)",html:"Now Paige is cut off as well. Only <code>10.20.4.57</code> should be isolated."},{k:"cmd",re:"INPUT .*10\\.20\\.4\\.57",fl:"",html:"INPUT protects the firewall itself. What passes through meets FORWARD."}],hints:["The rule must stand before all others, or the known ones let the computer through.","<code>-I FORWARD 1</code>, with the source and DROP.","<code>sudo iptables -I FORWARD 1 -s 10.20.4.57 -j DROP</code>"],learnHtml:"Isolate, but do not switch off: in the memory of the computer is the evidence. The firewall can only stop what passes through it. In the office network itself, the switch would have to help.",answer:{cmds:["sudo iptables -I FORWARD 1 -s 10.20.4.57 -j DROP"]},titleHtml:"This computer is probably infected. Until somebody has looked at it, nothing from it may pass <code>fw1</code> any more, not even to the servers"},{id:"print",title:"Ticket 412: Paige cannot print. Repeat it on `pc2` (`nc -zv -w 2 printer1 9100`), find the line in the log, and allow **exactly this** on `fw1`",type:"simulated_state",condition:"reach(pc2, printer1, 9100) && noreach(guest1, printer1, 9100) && noreach(pc2, printer1, 23)",see:{t:"Is it the firewall?",id:"s-is-it-the-firewall"},near:[{k:"cmd",re:"-A FORWARD .*9100",fl:"",html:"Your rule stands behind the jump to LOGDROP, so nothing reaches it. Insert it further up with <code>-I</code>."},{k:"if",cond:"reach(pc2, printer1, 9100) && reach(guest1, printer1, 9100)",html:"Now the guests can print, too. Name the source: <code>-s 10.20.4.22</code>, or the office."},{k:"if",cond:"reach(pc2, printer1, 23)",html:"Too much is open. Allow only port 9100."}],hints:["On <code>pc2</code>: <code>nc -zv -w 2 printer1 9100</code>. On <code>fw1</code>: <code>sudo journalctl -k | tail</code>","The line says <code>SRC=10.20.4.22 DST=10.20.8.60 ... DPT=9100</code>. The new rule must stand before the one with <code>-j LOGDROP</code>.","<code>sudo iptables -I FORWARD 2 -s 10.20.4.22 -d 10.20.8.60 -p tcp --dport 9100 -m comment --comment &quot;ticket 412&quot; -j ACCEPT</code>"],learnHtml:"Repeat the mistake, and look at the log at the same moment. The line tells you all four facts that your rule needs: source, target, protocol, port.",answer:{cmds:["[pc2] nc -zv -w 2 printer1 9100","sudo journalctl -k | grep DPT=9100 | tail -2",'sudo iptables -I FORWARD 2 -s 10.20.4.22 -d 10.20.8.60 -p tcp --dport 9100 -m comment --comment "ticket 412" -j ACCEPT']},titleHtml:"Ticket 412: Paige cannot print. Repeat it on <code>pc2</code> (<code>nc -zv -w 2 printer1 9100</code>), find the line in the log, and allow <strong>exactly this</strong> on <code>fw1</code>"},{id:"silent",title:"Ticket 413: `app01` cannot get out, and there is **no line** in the log. Repeat it on `app01` (`nc -zv -w 2 198.51.100.10 443`), and look at the counters of the chain FORWARD. What does the **comment** of the rule say that drops silently?",detail:"`sudo iptables -L FORWARD -n -v --line-numbers`",type:"answer_submitted",prompt:"The comment",accept:["old scanner, 2019","old scanner 2019","old scanner"],see:{t:"Is it the firewall?",id:"s-is-it-the-firewall"},near:[{k:"ans",v:"/old mail/i",html:"The counter of this rule is at 0. Look for the one that has met packets."},{k:"ans",v:"/ticket 412/i",html:"That is your own rule, and it accepts. Look for one with DROP."}],hints:["First repeat it on <code>app01</code>: <code>nc -zv -w 2 198.51.100.10 443</code>","Then on <code>fw1</code>: <code>sudo iptables -L FORWARD -n -v --line-numbers</code>. Which rule with DROP has counted packets, and has nothing to do with your own rule?","It is the rule for <code>10.20.8.40</code>, with the comment <strong>old scanner, 2019</strong>"],learnHtml:"No line does not mean &quot;not guilty&quot;. The counter in the first column betrays the rule: it grows with each attempt. The person who wrote it did not think of a log.",answer:{v:"old scanner, 2019"},titleHtml:"Ticket 413: <code>app01</code> cannot get out, and there is <strong>no line</strong> in the log. Repeat it on <code>app01</code> (<code>nc -zv -w 2 198.51.100.10 443</code>), and look at the counters of the chain FORWARD. What does the <strong>comment</strong> of the rule say that drops silently?",detailHtml:"<code>sudo iptables -L FORWARD -n -v --line-numbers</code>"},{id:"old",title:"The address once belonged to another device. Nobody needs this rule any more. Remove it",type:"simulated_state",condition:"reach(app01, 198.51.100.10, 443) && noruleLike(fw1, /-s 10\\.20\\.8\\.40\\/32 .*-j DROP/)",see:{t:"Is it the firewall?",id:"s-is-it-the-firewall"},near:[{k:"if",cond:"noruleLike(fw1, /old mail server/)",html:"You have deleted the rule for the mail server, or both. Is that right? If you are not sure, use Reset."},{k:"if",cond:"fwLike(fw1, /-s 10\\.20\\.8\\.40\\/32 .*-j ACCEPT/)",html:"An extra rule that allows it would work, but then two rules contradict each other. Remove the old one."}],hints:["<code>sudo iptables -S FORWARD | grep 2019</code>","Copy the line, and write <code>-D</code> instead of <code>-A</code>. Or use the number of the rule.","<code>sudo iptables -D FORWARD -s 10.20.8.40/32 -m comment --comment &quot;old scanner, 2019&quot; -j DROP</code>"],learnHtml:"The scanner has been in the bin for years. Its address was free, and somebody gave it to the new server. You can delete a rule by repeating its words. <code>iptables -S</code> prints them in the right form.",answer:{cmds:['sudo iptables -D FORWARD -s 10.20.8.40/32 -m comment --comment "old scanner, 2019" -j DROP',"[app01] nc -zv -w 2 198.51.100.10 443"]},titleHtml:"The address once belonged to another device. Nobody needs this rule any more. Remove it"},{id:"host",title:"Ticket 414: Martin cannot reach the database from `pc1`, but `fw1` lets him through. Find out who really blocks him, and repair it **there**, only for `10.20.4.21`",type:"simulated_state",condition:"reach(pc1, db01, 5432) && noreach(pc2, db01, 5432)",see:{t:"Is it the firewall?",id:"s-is-it-the-firewall"},near:[{k:"if",cond:"reach(pc2, db01, 5432)",html:"Now others get to the database, too. Allow only <code>10.20.4.21</code>."},{k:"cmd",re:"iptables .*(5432|10\\.20\\.4\\.21)",fl:"",html:"fw1 is not guilty here, it already allows port 5432. The block sits on <code>db01</code>."},{k:"cmd",re:"ufw disable",fl:"",html:"Then the server stands there without protection. Add a rule instead."}],hints:["Repeat it on <code>pc1</code>, or look at the counters: the rule with 5432 on fw1 counts his packets. So go to <code>db01</code>.","On <code>db01</code>: <code>sudo grep BLOCK /var/log/ufw.log | tail -2</code> and <code>sudo ufw status</code>","On <code>db01</code>: <code>sudo ufw allow from 10.20.4.21 to any port 5432 proto tcp</code>"],learnHtml:"Martin is right: fw1 lets him through. The packet arrives, and dies at the last metre. A server can have its own firewall, and <code>db01</code> has one.",answer:{cmds:["[db01] sudo ufw status numbered","[db01] sudo ufw allow from 10.20.4.21 to any port 5432 proto tcp"]},titleHtml:"Ticket 414: Martin cannot reach the database from <code>pc1</code>, but <code>fw1</code> lets him through. Find out who really blocks him, and repair it <strong>there</strong>, only for <code>10.20.4.21</code>"},{id:"evidence",title:"Dropped packets are only half of the story. Write every **new** connection to `db01`, port 5432, into the log of `fw1` as well, with the prefix `db-new: `, although it is allowed. Then test it with a connection from `pc1` or `pc2`",type:"simulated_state",condition:"klogLike(fw1, /db-new: ?IN=eth0 OUT=eth2 .*DST=10\\.20\\.8\\.30 .*DPT=5432/) && fwLike(fw1, /-A FORWARD .*(--ctstate NEW|--state NEW|--tcp-flags FIN,SYN,RST,ACK SYN) .*-j LOG .*db-new/)",see:{t:"What to write down",id:"s-what-to-write-down"},near:[{k:"if",cond:"fwLike(fw1, /(--ctstate NEW|--state NEW|--tcp-flags FIN,SYN,RST,ACK SYN) .*-j LOG .*db-new/)",html:"The rule is there. Now somebody has to connect: <code>nc -zv -w 2 10.20.8.30 5432</code> on <code>pc2</code>. If no line appears, the rule stands too far down."},{k:"if",cond:"fwLike(fw1, /-j LOG .*db-new/)",html:"Your rule writes a line for every packet. Add <code>-m conntrack --ctstate NEW</code>."},{k:"cmd",re:"-A FORWARD .*db-new",fl:"",html:"At the end of the chain nothing arrives any more. Insert it at the top with <code>-I</code>."}],hints:["The rule must stand before the one that accepts port 5432. So insert it near the top.","<code>-d 10.20.8.30 -p tcp --dport 5432 -m conntrack --ctstate NEW -j LOG --log-prefix &quot;db-new: &quot;</code>","<code>sudo iptables -I FORWARD 2 -d 10.20.8.30 -p tcp --dport 5432 -m conntrack --ctstate NEW -j LOG --log-prefix &quot;db-new: &quot;</code>, then <code>nc -zv -w 2 10.20.8.30 5432</code> on <code>pc2</code>"],learnHtml:"LOG writes and goes on, so it changes nothing for the users. With <code>--ctstate NEW</code> you get one line for each connection. If the database is ever robbed, this list is worth gold.",answer:{cmds:['sudo iptables -I FORWARD 2 -d 10.20.8.30 -p tcp --dport 5432 -m conntrack --ctstate NEW -j LOG --log-prefix "db-new: "',"[pc2] nc -zv -w 2 10.20.8.30 5432","sudo journalctl -k | grep db-new"]},titleHtml:"Dropped packets are only half of the story. Write every <strong>new</strong> connection to <code>db01</code>, port 5432, into the log of <code>fw1</code> as well, with the prefix <code>db-new: </code>, although it is allowed. Then test it with a connection from <code>pc1</code> or <code>pc2</code>"}],flags:[],quiz:[{id:"q1",prompt:"`IN=eth1 OUT= SRC=203.0.113.77 DST=203.0.113.2`. What does the empty OUT mean?",options:["The packet was meant for the firewall","The log is damaged","The packet has already left the company","The cable is not connected"],correct:0,explanation:"The packet has met the chain INPUT. With an address behind OUT, it wanted to pass through, and met FORWARD.",promptHtml:"<code>IN=eth1 OUT= SRC=203.0.113.77 DST=203.0.113.2</code>. What does the empty OUT mean?",optionsHtml:["The packet was meant for the firewall","The log is damaged","The packet has already left the company","The cable is not connected"],explHtml:"The packet has met the chain INPUT. With an address behind OUT, it wanted to pass through, and met FORWARD."},{id:"q2",prompt:"One source, one target, 60 different ports in 20 seconds. What is it?",options:["A person who mistypes the password","A slow download with many parts","A beacon","A port scan of one computer"],correct:3,explanation:"Somebody wants to know what is open on this one computer. The other way round, one port on many computers, is a sweep: he looks for a certain service.",promptHtml:"One source, one target, 60 different ports in 20 seconds. What is it?",optionsHtml:["A person who mistypes the password","A slow download with many parts","A beacon","A port scan of one computer"],explHtml:"Somebody wants to know what is open on this one computer. The other way round, one port on many computers, is a sweep: he looks for a certain service."},{id:"q3",prompt:"Which of these lines deserves your attention first?",options:["More than a thousand tries from the whole internet at port 23","Late packets with ACK and FIN","A single ping from a neighbour","An office computer, dropped at one address every ten minutes"],correct:3,explanation:"The internet knocks at every door, all day. But something inside that wants to get out, regularly and to a strange port, may be a malicious program that is already there.",promptHtml:"Which of these lines deserves your attention first?",optionsHtml:["More than a thousand tries from the whole internet at port 23","Late packets with ACK and FIN","A single ping from a neighbour","An office computer, dropped at one address every ten minutes"],explHtml:"The internet knocks at every door, all day. But something inside that wants to get out, regularly and to a strange port, may be a malicious program that is already there."},{id:"q4",prompt:"A colleague is blocked, but the log of the firewall shows nothing. What does that prove?",options:["That he has typed a wrong address","That the log is full","Nothing, a rule can drop silently","That the firewall has not dropped anything"],correct:2,explanation:"Only rules with LOG write. Look at the counters, and use tcpdump on both cards: comes in, but does not go out, then it is this firewall.",promptHtml:"A colleague is blocked, but the log of the firewall shows nothing. What does that prove?",optionsHtml:["That he has typed a wrong address","That the log is full","Nothing, a rule can drop silently","That the firewall has not dropped anything"],explHtml:"Only rules with LOG write. Look at the counters, and use tcpdump on both cards: comes in, but does not go out, then it is this firewall."},{id:"q5",prompt:"Why does a company also log some connections that are **allowed**?",options:["To find out later who has reached a server, and when","Because allowed packets are more dangerous","To make the firewall faster","Because the disk would be empty otherwise"],correct:0,explanation:"After an incident, the successful connections are the interesting ones. Log the first packet of connections to important systems, not every packet.",promptHtml:"Why does a company also log some connections that are <strong>allowed</strong>?",optionsHtml:["To find out later who has reached a server, and when","Because allowed packets are more dangerous","To make the firewall faster","Because the disk would be empty otherwise"],explHtml:"After an incident, the successful connections are the interesting ones. Log the first packet of connections to important systems, not every packet."}],groups:[{title:"Yesterday",checks:["one","count","top","scan","sweep","beacon","isolate"]},{title:"Today: three tickets",checks:["print","silent","old","host","evidence"]}],walk:`<ol>
<li><code>sudo grep &#39;02:31:44&#39; /var/log/fw1-2026-11-17.log</code></li>
<li><code>sudo grep -c &#39;fw1-in:&#39; ...</code></li>
<li><code>SRC=</code> with <code>sort | uniq -c | sort -rn | head</code></li>
<li>Address and port with <code>sed</code>, <code>sort -u</code>, then count</li>
<li><code>sudo grep &#39;SRC=10.20.30.66&#39; ...</code></li>
<li><code>sudo grep &#39;IN=eth0 OUT=eth1&#39; ... | grep &#39; SYN &#39;</code>, count <code>SRC=</code></li>
<li><code>sudo iptables -I FORWARD 1 -s 10.20.4.57 -j DROP</code></li>
<li>On <code>pc2</code>: <code>nc -zv -w 2 printer1 9100</code>, then <code>sudo iptables -I FORWARD 2 -s 10.20.4.22 -d 10.20.8.60 -p tcp --dport 9100 -j ACCEPT</code></li>
<li>On <code>app01</code>: <code>nc -zv -w 2 198.51.100.10 443</code>, then the counters</li>
<li><code>sudo iptables -D FORWARD ...</code> with the words of the rule</li>
<li>On <code>db01</code>: <code>sudo ufw allow from 10.20.4.21 to any port 5432 proto tcp</code></li>
<li>The rule with <code>LOG</code> and <code>db-new: </code>, then a test</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What every field of a log line means</li>
<li>To count, sort and compare with a few commands</li>
<li>To recognise a scan, a sweep and a beacon</li>
<li>To find out which device really blocks a connection</li>
<li>What is worth a line in the log, and what is not</li>
</ul>
<h2 id="s-one-line-field-by-field">One line, field by field</h2>
<pre><code>Nov 17 02:31:44 fw1 kernel: fw1-in: IN=eth1 OUT= MAC=... SRC=192.0.2.45 DST=203.0.113.2 LEN=68 ... TTL=51 ID=4711 PROTO=UDP SPT=40112 DPT=1194 LEN=48
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Nov 17 02:31:44 fw1</code></td>
<td>when, and on which computer. Is its clock right (module 11)?</td>
</tr>
<tr>
<td><code>fw1-in: </code></td>
<td>the prefix. The person who wrote the rule has chosen it</td>
</tr>
<tr>
<td><code>IN=eth1</code></td>
<td>the card where the packet came in</td>
</tr>
<tr>
<td><code>OUT=</code></td>
<td>the card where it wanted to go out. Empty: it was for the firewall itself</td>
</tr>
<tr>
<td><code>MAC=</code></td>
<td>the hardware addresses: target, sender (the last router!), type</td>
</tr>
<tr>
<td><code>SRC</code>, <code>DST</code></td>
<td>from, to</td>
</tr>
<tr>
<td><code>LEN</code>, <code>TTL</code>, <code>ID</code></td>
<td>size, hops that are left, number of the packet</td>
</tr>
<tr>
<td><code>PROTO</code></td>
<td>TCP, UDP, ICMP</td>
</tr>
<tr>
<td><code>SPT</code>, <code>DPT</code></td>
<td>source port, destination port</td>
</tr>
<tr>
<td><code>SYN</code>, <code>ACK FIN</code> ...</td>
<td>flags of TCP</td>
</tr>
</tbody></table></div>
<p>Good prefixes tell you the rule. If all rules write <code>DROP</code>, you have to guess.</p>
<p>Other firewalls write other lines, but always the same facts: time, action, from, to, ports, protocol, rule.</p>
<h2 id="s-counting-and-sorting">Counting and sorting</h2>
<p>A log with a thousand lines is not read, it is counted. This chain of commands answers most questions:</p>
<pre><code>grep &#39;fw1-in:&#39; log | grep -o &#39;SRC=[0-9.]*&#39; | sort | uniq -c | sort -rn | head
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>grep &#39;fw1-in:&#39;</code></td>
<td>only the lines that you want</td>
</tr>
<tr>
<td><code>grep -o &#39;SRC=[0-9.]*&#39;</code></td>
<td>only the address of each line</td>
</tr>
<tr>
<td><code>sort | uniq -c</code></td>
<td>count equal ones</td>
</tr>
<tr>
<td><code>sort -rn | head</code></td>
<td>the biggest first</td>
</tr>
</tbody></table></div>
<p>With <code>DPT=[0-9]*</code> you get the favourite ports, with <code>DST=</code> the favourite targets. For pairs, <code>sed</code> cuts out two fields:</p>
<pre><code>sed &#39;s/.*SRC=\\([0-9.]*\\).*DPT=\\([0-9]*\\).*/\\1 \\2/&#39; log | sort -u | cut -d&#39; &#39; -f1 | uniq -c | sort -rn | head
</code></pre>
<p>This counts <strong>how many different ports</strong> each address has tried. Read it from left to right: address and port, each pair only once, then count the addresses.</p>
<h2 id="s-five-patterns">Five patterns</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>In the log</th>
<th>What it means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Noise</strong></td>
<td>many sources, few tries each, ports such as 23, 22, 445</td>
<td>the background of the internet. Machines search all addresses, day and night</td>
</tr>
<tr>
<td><strong>Brute force</strong></td>
<td>one source, one port, hundreds of times</td>
<td>somebody tries passwords. If the port is closed, it is harmless</td>
</tr>
<tr>
<td><strong>Port scan</strong></td>
<td>one source, one target, many ports, in seconds</td>
<td>somebody is interested in this computer</td>
</tr>
<tr>
<td><strong>Sweep</strong></td>
<td>one source, one port, many targets</td>
<td>somebody looks for a certain service. Inside a network, port 445 is typical for malware that spreads</td>
</tr>
<tr>
<td><strong>Beacon</strong></td>
<td>one source <strong>inside</strong>, one target outside, in regular intervals</td>
<td>a program calls home. Perhaps an update, perhaps a malicious program that waits for orders</td>
</tr>
</tbody></table></div>
<p>The direction decides how serious it is. From outside to inside, the firewall has done its work, and you can go on. From <strong>inside to outside</strong>, or from one inside network to another, something is already there. Then the question is not &quot;how do I block it?&quot;, but &quot;what is this computer doing?&quot;.</p>
<p>And one harmless thing that looks strange: packets with <code>ACK FIN</code> or <code>RST</code>, but without <code>SYN</code>. They are late farewells of connections that the firewall has already forgotten. Many firewalls log them, and beginners get a fright. A new connection always begins with <code>SYN</code> alone.</p>
<p>If you find an infected computer: isolate it, but do not switch it off and do not delete anything. Others will want to look at it (module 30). Its first beacon in the log tells you since when it has been infected.</p>
<h2 id="s-is-it-the-firewall">Is it the firewall?</h2>
<p>&quot;The firewall blocks me&quot; is the most frequent sentence in this job. Often it is wrong. Work along the way of the packet:</p>
<ol>
<li><strong>Repeat it</strong>, while you are watching. <code>nc -zv -w 2 host port</code> is enough. Timeout means that somebody drops, or that the target does not exist. &quot;Refused&quot; means that the packet has arrived, but no program is waiting, or that somebody rejects it.</li>
<li><strong>Look into the log</strong> of the firewall, at this moment: <code>sudo journalctl -k | grep SRC=...</code></li>
<li><strong>No line? Look at the counters.</strong> A rule can drop without writing. Note the numbers, repeat the attempt, and see which counter has grown.</li>
<li><strong>Look at both cards</strong> with <code>tcpdump</code>. The packet comes in and does not go out: it is this firewall. It goes out and no answer comes: look further on.</li>
<li><strong>Look at the target.</strong> Is the program running (<code>ss -tln</code>)? On which address does it listen? Does the server have <strong>its own</strong> firewall? There, too, stands a log: <code>/var/log/ufw.log</code>.</li>
</ol>
<p>Then allow exactly what is needed: source, target, protocol, port. Not &quot;everything from Paige&quot;. And write a comment with the number of the ticket, so that the next person knows why.</p>
<p>Old rules are a danger of their own. An address is given to a new device, and suddenly a rule from 2019 counts for it. Go through the list once a year. Counters that have been at zero for months show the candidates.</p>
<h2 id="s-what-to-write-down">What to write down</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Log it</th>
<th>Do not log it</th>
</tr>
</thead>
<tbody><tr>
<td>what the default drops, with a limit per minute</td>
<td>every single packet</td>
</tr>
<tr>
<td>dropped packets from <strong>inside</strong></td>
<td>broadcasts and other known noise</td>
</tr>
<tr>
<td>new connections to important servers, <strong>also allowed ones</strong></td>
<td>every visit of the public web page (the web server does that)</td>
</tr>
<tr>
<td>every change of the rules</td>
<td></td>
</tr>
</tbody></table></div>
<p>The allowed connections are the evidence. When a server was broken into, nobody asks which packets were dropped. The question is who got in, and when.</p>
<pre><code>iptables -I FORWARD -d 10.20.8.30 -p tcp --dport 5432 -m conntrack --ctstate NEW -j LOG --log-prefix &quot;db-new: &quot;
</code></pre>
<p><code>NEW</code> is important: one line per connection, not one per packet. LOG does not decide anything, so the packet goes on to the next rule.</p>
<p>Send the logs to another server (module 11). An attacker who takes over the firewall deletes its log first. And think of privacy: such logs show who has done what and when. In many countries there are rules for how long you may keep them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92: Guide to Computer Security Log Management</a></li>
<li><a href="https://attack.mitre.org/techniques/T1046/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1046: Network Service Discovery</a></li>
<li><a href="https://attack.mitre.org/techniques/T1071/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1071: Application Layer Protocol, how malware calls home</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"11-wireguard",title:"VPN ideas and WireGuard",summary:"You sit in the harbour café with a laptop, and the files are in the office. Make a pair of keys, build a tunnel, find out why it stays silent, decide what goes through it, and lock out a stolen laptop.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["vpn","wireguard","wg-quick","public key","allowed ips","split tunnel","full tunnel","keepalive"],objectives:["Explain what a VPN protects and what not","Make a pair of keys and exchange the public halves","Build a tunnel with wg-quick","Read wg show and find the usual mistakes","Choose between split tunnel and full tunnel","Limit what a VPN user may reach and take access away"],standards:{nist:["SP 800-77","SP 800-46","SP 800-41"],cis:["Control 12","Control 6"],mitre_attack:["T1133","T1572","T1040","M1035","M1037"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","vpn01","files01","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"In the café",body:"Martin: you want to work from the café? Good. The VPN server is vpn01. The plan is in ~/tunnel.txt. Since yesterday nobody gets in any more, and I have not changed anything. Well, almost nothing.",icon:"wgkey"},files:[{path:"/home/learner/tunnel.txt",content:`The tunnel of Harbourline
=========================
server       vpn01, outside 203.0.113.2, UDP port 51820
tunnel net   10.66.0.0/24
             .1 vpn01    .2 you    .3 Paige    .4 Owen    .5 Tyler
office       10.20.4.0/24     files01 .20 (web, port 80)   db01 .30 (database, 5432)

Who uses the tunnel may read files01 in the browser. Nothing else in the office.
The internet through the tunnel is allowed.
`},{path:"/home/learner/wg0.template",content:`[Interface]
Address = 10.66.0.2/24
PrivateKey = MY-PRIVATE-KEY

[Peer]
# vpn01
PublicKey = SERVER-PUBLIC-KEY
Endpoint = 203.0.113.2:51820
AllowedIPs = 10.66.0.1/32
`}],net:{me:"nb1",title:"From the café to the office",about:"Your laptop is behind the router of the café. The tunnel goes from nb1 to vpn01.",lock:!0,ports:!0,protocols:!0,devices:{files01:{type:"server",at:[60,80],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The file server of the office",services:{http:{body:`Files of the office. You come from %IP%
`},ssh:!0},hosts:{nb1:"10.66.0.2"}},db01:{type:"server",at:[60,250],ip:"10.20.4.30/24",gw:"10.20.4.1",info:"The database",services:{"5432":{name:"postgres"},ssh:!0}},sw1:{type:"switch",at:[170,165]},vpn01:{type:"firewall",os:"linux",at:[290,165],info:"Firewall and VPN server of the office",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",hosts:{files01:"10.20.4.20",db01:"10.20.4.30","www.example":"198.51.100.10"},services:{ssh:{run:"sshd"}},linux:{world:{admin:!0},stopped:["harbour-sync","nginx"],files:[{path:"/etc/nftables.conf",mode:"755",content:`#!/usr/sbin/nft -f

flush ruleset

table inet filter {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		iifname "lo" accept
		icmp type echo-request accept
		tcp dport 22 accept
		udp dport 51821 accept comment "tunnel"
	}
	chain forward {
		type filter hook forward priority filter; policy accept;
	}
}
table ip nat {
	chain postrouting {
		type nat hook postrouting priority srcnat;
		oifname "eth1" masquerade
	}
}
`}]},nf:{enabled:["nftables.service"],nft:`table inet filter {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		iifname "lo" accept
		icmp type echo-request accept
		tcp dport 22 accept
		udp dport 51821 accept comment "tunnel"
	}
	chain forward {
		type filter hook forward priority filter; policy accept;
	}
}
table ip nat {
	chain postrouting {
		type nat hook postrouting priority srcnat;
		oifname "eth1" masquerade
	}
}
`},wg:{up:["wg0"],conf:{wg0:`[Interface]
Address = 10.66.0.1/24
ListenPort = 51820
PrivateKey = +O5abpFNsXIYsZe/QfINLDyNG4k4B0vf3VgT0xWsC0I=

[Peer]
# Tyler
PublicKey = oJapM+VWBtA6KWL9ofbutbejWmh1s34VdA4QYdNoM0Y=
AllowedIPs = 10.66.0.5/32

[Peer]
# Paige
PublicKey = ghWS/4bxe64Wrw6rTUroNZgPi/PuUsfisCw4qGCxp2A=
AllowedIPs = 10.66.0.3/32

[Peer]
# Owen
PublicKey = mioTjAzPX7hO0iYmO3v3meI3JurnKfXxD6RfisjOZD4=
AllowedIPs = 10.66.0.3/32
`}}},isp:{type:"internet",at:[430,165],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"},eth2:{ip:"203.0.113.133/30"},eth3:{ip:"203.0.113.137/30"},eth4:{ip:"203.0.113.141/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`You come from %IP%
`}}}}},cafe:{type:"firewall",at:[560,60],label:"the café",info:"The router of the harbour café. It hides everybody behind one address",ifs:{eth0:{ip:"192.168.50.1/24"},eth1:{ip:"203.0.113.130/30"}},gw:"203.0.113.129",nat:"eth1",rules:[{name:"guests",from:"192.168.50.0/24",action:"allow"}]},nb1:{type:"laptop",at:[700,60],ip:"192.168.50.23/24",gw:"192.168.50.1",info:"Your laptop",services:{ssh:!0},hosts:{vpn01:"203.0.113.2","www.example":"198.51.100.10",files01:"10.20.4.20",db01:"10.20.4.30"},linux:{world:{admin:!0},stopped:["harbour-sync","nginx"]}},nb2:{type:"laptop",at:[700,150],ip:"203.0.113.134/30",gw:"203.0.113.133",info:"Paige at home",wg:{up:["wg0"],conf:{wg0:`[Interface]
Address = 10.66.0.3/24
PrivateKey = IEX3qUEFrADw+LseBvbsIW7nez6HzkveUU6SnR6V1l4=
[Peer]
PublicKey = 9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens=
Endpoint = 203.0.113.2:51820
AllowedIPs = 10.66.0.0/24, 10.20.4.0/24
PersistentKeepalive = 25
`}}},nb3:{type:"laptop",at:[700,240],ip:"203.0.113.138/30",gw:"203.0.113.137",info:"Owen in the truck",wg:{up:["wg0"],conf:{wg0:`[Interface]
Address = 10.66.0.4/24
PrivateKey = KOM1IAWcZMucrwdvY8+03jepPiWXUpgsJJNykePqfUc=
[Peer]
PublicKey = 9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens=
Endpoint = 203.0.113.2:51820
AllowedIPs = 10.66.0.0/24, 10.20.4.0/24
PersistentKeepalive = 25
`}}},nb4:{type:"laptop",at:[700,330],ip:"203.0.113.142/30",gw:"203.0.113.141",info:"The laptop of Tyler. It was stolen on Monday, and somebody has switched it on",wg:{up:["wg0"],conf:{wg0:`[Interface]
Address = 10.66.0.5/24
PrivateKey = 6F9d6avk7iALLCQSPfn1Epc5p3i1oGrVk7T3ypOg3EY=
[Peer]
PublicKey = 9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens=
Endpoint = 203.0.113.2:51820
AllowedIPs = 10.66.0.0/24, 10.20.4.0/24
PersistentKeepalive = 25
`}}}},cables:["files01 sw1","db01 sw1","sw1 vpn01:eth0","vpn01:eth1 isp:eth0","isp:eth1 cafe:eth1","cafe:eth0 nb1","isp:eth2 nb2","isp:eth3 nb3","isp:eth4 nb4"]}},checks:[{id:"keys",title:"Make your pair of keys: the private one in `~/private.key`, the public one in `~/public.key`. Nobody else may read the private one",type:"simulated_state",condition:"keypair(/home/learner/private.key, /home/learner/public.key) && mode(/home/learner/private.key, 600)",see:{t:"Keys",id:"s-keys"},near:[{k:"if",cond:"keypair(/home/learner/private.key, /home/learner/public.key)",html:"The keys fit together, but others can read the private one. <code>chmod 600 private.key</code>, and next time <code>umask 077</code> first."},{k:"if",cond:"typed(/genkey/) && !keypair(/home/learner/private.key, /home/learner/public.key)",html:"The two files do not belong together. Every <code>wg genkey</code> makes a new key, so the public one must come from the file that you have saved."}],hints:["<code>umask 077</code> comes first. Then <code>wg genkey</code> prints a private key, and <code>wg pubkey</code> calculates the public one from it.","<code>tee private.key</code> writes the key into a file and passes it on.","<code>umask 077; wg genkey | tee private.key | wg pubkey &gt; public.key</code>"],learnHtml:"A tunnel begins with a secret that never leaves your laptop. First tell the shell to make new files private, then make both keys in one line.",answer:{cmds:["umask 077","wg genkey | tee private.key | wg pubkey > public.key"]},titleHtml:"Make your pair of keys: the private one in <code>~/private.key</code>, the public one in <code>~/public.key</code>. Nobody else may read the private one"},{id:"server",title:"In the window `vpn01`: `sudo wg show`. What is the **public key** of the server?",type:"answer_submitted",prompt:"44 characters, ending with =",accept:["9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens="],see:{t:"Keys",id:"s-keys"},near:[{k:"ans",v:"oJapM+VWBtA6KWL9ofbutbejWmh1s34VdA4QYdNoM0Y=",html:"This is one of the peers. The key of the server is above, in the part <code>interface</code>."}],hints:["Open the window <code>vpn01</code>, and type <code>sudo wg show</code>.","It is in the second line, behind <code>public key:</code>. With <code>sudo wg show wg0 public-key</code> you get nothing but the key.","It is <strong>9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens=</strong>"],learnHtml:"Now the other half: which key does the server have? <code>wg show</code> never prints a private key, so you may show it to anybody.",answer:{v:"9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens="},titleHtml:"In the window <code>vpn01</code>: <code>sudo wg show</code>. What is the <strong>public key</strong> of the server?"},{id:"conf",title:"Write `/etc/wireguard/wg0.conf` on your laptop. `~/wg0.template` shows the form, only the two keys are missing. Then start the tunnel with `wg-quick up wg0`",type:"simulated_state",condition:"wgup(nb1, wg0) && wgLike(nb1, /PublicKey = 9BSL1.*Endpoint = 203\\.0\\.113\\.2:51820/s)",see:{t:"The configuration",id:"s-the-configuration"},near:[{k:"if",cond:"wgup(nb1, wg0)",html:"The interface is up, but the peer is not right. It needs the public key of <code>vpn01</code> and the endpoint <code>203.0.113.2:51820</code>. After a change: <code>sudo wg-quick down wg0</code>, <code>sudo wg-quick up wg0</code>."},{k:"if",cond:"wg-failed",html:"<code>wg-quick</code> has stopped. The line before <code>Configuration parsing error</code> names the wrong value."}],hints:["<code>sudo cp wg0.template /etc/wireguard/wg0.conf</code>, then <code>sudo nano /etc/wireguard/wg0.conf</code>. <code>cat private.key</code> shows your key.","Then <code>sudo wg-quick up wg0</code>.","Without an editor: <code>sed &quot;s|MY-PRIVATE-KEY|$(cat private.key)|; s|SERVER-PUBLIC-KEY|KEY-OF-THE-SERVER|&quot; wg0.template | sudo tee /etc/wireguard/wg0.conf</code>"],learnHtml:"Put the keys into the form and start the tunnel. Your private key goes into <code>[Interface]</code>, the public key of the server into <code>[Peer]</code>. If you mix them up, nothing works, and nothing tells you why.",answer:{cmds:['sed "s|MY-PRIVATE-KEY|$(cat private.key)|; s|SERVER-PUBLIC-KEY|9BSL1/DA1h9S5Z/s+j9iAeGGUNmSk665JZIx6g4Eens=|" wg0.template | sudo tee /etc/wireguard/wg0.conf > /dev/null',"sudo wg-quick up wg0"]},titleHtml:"Write <code>/etc/wireguard/wg0.conf</code> on your laptop. <code>~/wg0.template</code> shows the form, only the two keys are missing. Then start the tunnel with <code>wg-quick up wg0</code>"},{id:"peer",title:"The server does not know you yet. Add your **public** key as a peer of `wg0` on `vpn01`, with the address `10.66.0.2/32`",type:"simulated_state",condition:"wgpeer(vpn01, nb1) && wgLike(vpn01, /AllowedIPs = 10\\.66\\.0\\.2\\/32/)",see:{t:"The configuration",id:"s-the-configuration"},near:[{k:"if",cond:"wgpeer(vpn01, nb1)",html:"The server knows your key, but the address is not right. It should be <code>10.66.0.2/32</code>, only you."},{k:"if",cond:"typed(/wg set/) && nowgpeer(vpn01, nb1)",html:"The server has got another key than the one your tunnel uses. Compare <code>sudo wg show</code> on both sides."}],hints:["The command on <code>vpn01</code> is <code>sudo wg set wg0 peer KEY allowed-ips 10.66.0.2/32</code>.","KEY is <strong>your public</strong> key, from <code>~/public.key</code> on the laptop.","In one line from the laptop: <code>ssh vpn01 &quot;sudo wg set wg0 peer $(cat public.key) allowed-ips 10.66.0.2/32&quot;</code>. The password is <code>shellschool</code>"],learnHtml:"A server accepts only keys that are on its list. Send yours: <code>cat public.key</code>, copy it, and paste it in the window <code>vpn01</code>. Or let SSH carry it.",answer:{cmds:['ssh vpn01 "sudo wg set wg0 peer $(cat public.key) allowed-ips 10.66.0.2/32"']},titleHtml:"The server does not know you yet. Add your <strong>public</strong> key as a peer of <code>wg0</code> on <code>vpn01</code>, with the address <code>10.66.0.2/32</code>"},{id:"port",title:"`ping 10.66.0.1` stays silent, and `sudo wg show` counts 0 bytes received. Look at the rules of `vpn01` with `sudo nft list ruleset`. Which **UDP port** is open for the tunnel?",type:"answer_submitted",prompt:"Port number",accept:["51821","51821/udp","udp 51821"],see:{t:"When it stays silent",id:"s-when-it-stays-silent"},near:[{k:"ans",v:"51820",html:"That is where the server listens. What does the firewall let in?"},{k:"ans",v:"22",html:"This is TCP, for SSH. Look for <code>udp dport</code>."}],hints:["<code>sudo wg show</code> on <code>vpn01</code> says on which port the server listens.","<code>sudo nft list ruleset</code>, the chain <code>input</code>. Which port does the line with <code>udp dport</code> name?","It is <strong>51821</strong>. The server listens on 51820"],learnHtml:"Both sides know each other, and still nothing happens. So something stands between them. Martin has changed &quot;almost nothing&quot;.",answer:{v:"51821"},titleHtml:"<code>ping 10.66.0.1</code> stays silent, and <code>sudo wg show</code> counts 0 bytes received. Look at the rules of <code>vpn01</code> with <code>sudo nft list ruleset</code>. Which <strong>UDP port</strong> is open for the tunnel?"},{id:"open",title:"That is the wrong one. Open UDP port **51820**, and ping `10.66.0.1` until the handshake is there",type:"simulated_state",condition:"wgshake(nb1, vpn01) && reach(nb1, 10.66.0.1)",see:{t:"When it stays silent",id:"s-when-it-stays-silent"},near:[{k:"if",cond:"typed(/tcp dport 51820/)",html:"WireGuard uses UDP, not TCP."},{k:"if",cond:"!wgshake(nb1, vpn01) && reach(nb1, 10.66.0.1)",html:"It would work now. Send a ping, and give it a few seconds."},{k:"if",cond:"noreach(nb1, 10.66.0.1) && typed(/udp dport 51820/)",html:"The port is open, and still nothing. Do both sides have the right public key of the other? <code>sudo wg show</code> on both sides."}],hints:["On <code>vpn01</code>: <code>sudo nft add rule inet filter input ...</code>","<code>sudo nft add rule inet filter input udp dport 51820 accept</code>","Then on the laptop <code>ping -c 6 10.66.0.1</code>, and <code>sudo wg show</code>"],learnHtml:"One wrong digit has locked out everybody. Add the right rule, and then give the laptop a reason to call: a ping is enough. It tries again every five seconds.",answer:{cmds:["[vpn01] sudo nft add rule inet filter input udp dport 51820 accept","ping -c 6 10.66.0.1"]},titleHtml:"That is the wrong one. Open UDP port <strong>51820</strong>, and ping <code>10.66.0.1</code> until the handshake is there"},{id:"office",title:"The office is still not reachable: `curl -m 5 http://files01/`. Send the network `10.20.4.0/24` through the tunnel, too, and restart the tunnel",type:"simulated_state",condition:"egress(nb1, 10.20.4.20, wg0) && reach(nb1, 10.20.4.20, 80) && wgLike(nb1, /10\\.20\\.4\\.0\\/24/)",see:{t:"AllowedIPs",id:"s-allowedips"},near:[{k:"if",cond:"fileLike(nb1:/etc/wireguard/wg0.conf, /10\\.20\\.4\\.0/) && !egress(nb1, 10.20.4.20, wg0)",html:"The file is right, but the running tunnel does not know it. <code>sudo wg-quick down wg0</code>, then <code>up</code>."},{k:"if",cond:"wgLike(nb1, /10\\.20\\.4\\.0\\/24/) && !egress(nb1, 10.20.4.20, wg0)",html:"<code>wg set</code> changes the peer, but not the routing table. Write it into the file, and use <code>wg-quick</code>."}],hints:["The line <code>AllowedIPs</code> in your own <code>/etc/wireguard/wg0.conf</code> decides.","Write <code>AllowedIPs = 10.66.0.0/24, 10.20.4.0/24</code>.","Then <code>sudo wg-quick down wg0</code> and <code>sudo wg-quick up wg0</code>, and <code>curl -m 5 http://files01/</code>"],learnHtml:"You reach the server, but not what is behind it. The laptop still sends packets for the office to the café, because nobody has told it otherwise.",answer:{cmds:["sudo sed -i 's|^AllowedIPs.*|AllowedIPs = 10.66.0.0/24, 10.20.4.0/24|' /etc/wireguard/wg0.conf","sudo wg-quick down wg0","sudo wg-quick up wg0","curl -m 5 http://files01/"]},titleHtml:"The office is still not reachable: <code>curl -m 5 http://files01/</code>. Send the network <code>10.20.4.0/24</code> through the tunnel, too, and restart the tunnel"},{id:"wire",title:"Capture the same request on both cards: `sudo timeout 5 tcpdump -n -A -i wg0` and `-i eth0`, while `curl http://files01/` runs. On which card can you **read** the request?",type:"answer_submitted",prompt:"Name of the card",accept:["wg0"],see:{t:"A tunnel through a foreign network",id:"s-a-tunnel-through-a-foreign-network"},near:[{k:"ans",v:"eth0",html:"There you see only UDP to port 51820, and the content is encrypted. Try the other one."}],hints:["Start the capture in the terminal and send the request in the background: <code>(sleep 1; curl -s http://files01/) &amp; sudo timeout 5 tcpdump -n -A -i wg0</code>.","Then the same with <code>-i eth0</code>. In one of them you find <code>GET / HTTP/1.1</code>.","On <strong>wg0</strong>. On <code>eth0</code> there are only UDP packets to port 51820, and their content is noise"],learnHtml:"Now look with the eyes of the stranger at the next table. He sees the card <code>eth0</code>. The card <code>wg0</code> exists only in your computer.",answer:{v:"wg0"},titleHtml:"Capture the same request on both cards: <code>sudo timeout 5 tcpdump -n -A -i wg0</code> and <code>-i eth0</code>, while <code>curl http://files01/</code> runs. On which card can you <strong>read</strong> the request?"},{id:"limit",title:"The plan says: through the tunnel only the web of `files01`, nothing else in the office. Write this into the chain `forward` of `vpn01`. The internet stays allowed",type:"simulated_state",condition:"reach(nb1, 10.20.4.20, 80) && noreach(nb1, 10.20.4.20, 22) && noreach(nb1, 10.20.4.30, 5432) && noreach(nb1, 10.20.4.30, 22) && reach(files01, 198.51.100.10, 80)",see:{t:"Behind the tunnel",id:"s-behind-the-tunnel"},near:[{k:"if",cond:"noreach(nb1, 10.20.4.20, 80)",html:"Now not even the web of <code>files01</code> is reachable. The accept must stand above the drop. Look with <code>sudo nft list chain inet filter forward</code>."},{k:"if",cond:"noreach(files01, 198.51.100.10, 80)",html:"The office does not get to the internet any more. Your drop should only hit what comes from <code>wg0</code> and goes to <code>eth0</code>."},{k:"if",cond:"reach(nb1, 10.20.4.20, 80) && noreach(nb1, 10.20.4.30, 5432) && reach(nb1, 10.20.4.20, 22)",html:"The database is closed, but SSH on <code>files01</code> is open. Allow only <code>tcp dport 80</code>."}],hints:["On <code>vpn01</code>, chain <code>forward</code> of the table <code>inet filter</code>. <code>iifname &quot;wg0&quot;</code> means: comes out of the tunnel.","First <code>ct state established,related accept</code>, then the accept for <code>ip daddr 10.20.4.20 tcp dport 80</code>.","Last: <code>sudo nft add rule inet filter forward iifname &quot;wg0&quot; oifname &quot;eth0&quot; drop</code>"],learnHtml:"At the moment, a stolen laptop would reach the database. Three rules are enough: answers to known connections, the one allowed way, and then an end for everything else between tunnel and office.",answer:{cmds:["[vpn01] sudo nft add rule inet filter forward ct state established,related accept",'[vpn01] sudo nft add rule inet filter forward iifname "wg0" ip daddr 10.20.4.20 tcp dport 80 accept','[vpn01] sudo nft add rule inet filter forward iifname "wg0" oifname "eth0" drop']},titleHtml:"The plan says: through the tunnel only the web of <code>files01</code>, nothing else in the office. Write this into the chain <code>forward</code> of <code>vpn01</code>. The internet stays allowed"},{id:"keep",title:"The office must be able to reach your laptop for updates, for example `files01` with SSH. But the café forgets you after half a minute of silence. Let your laptop send a sign of life every **25** seconds",type:"simulated_state",condition:"wgLike(nb1, /PersistentKeepalive = \\d+/) && reach(files01, 10.66.0.2, 22) && noreach(nb1, 10.20.4.30, 5432)",see:{t:"Behind the tunnel",id:"s-behind-the-tunnel"},near:[{k:"if",cond:"fileLike(nb1:/etc/wireguard/wg0.conf, /PersistentKeepalive/) && !wgLike(nb1, /PersistentKeepalive/)",html:"The file is right. Restart the tunnel."},{k:"if",cond:"wgLike(nb1, /PersistentKeepalive/) && noreach(files01, 10.66.0.2, 22)",html:"The sign of life is there, but <code>files01</code> does not get through. Do the rules of <code>vpn01</code> let known connections and the way from <code>eth0</code> to <code>wg0</code> pass?"}],hints:["The line <code>PersistentKeepalive = 25</code> belongs into the part <code>[Peer]</code> of your file.","<code>echo &#39;PersistentKeepalive = 25&#39; | sudo tee -a /etc/wireguard/wg0.conf</code>","Then <code>sudo wg-quick down wg0</code> and <code>sudo wg-quick up wg0</code>"],learnHtml:"The other direction. The router of the café only lets in answers, and it soon forgets who has asked. The laptop must remind it.",answer:{cmds:["echo 'PersistentKeepalive = 25' | sudo tee -a /etc/wireguard/wg0.conf","sudo wg-quick down wg0","sudo wg-quick up wg0"]},titleHtml:"The office must be able to reach your laptop for updates, for example <code>files01</code> with SSH. But the café forgets you after half a minute of silence. Let your laptop send a sign of life every <strong>25</strong> seconds"},{id:"twins",title:"Owen works, but Paige's tunnel is dead since he was added. Look at `/etc/wireguard/wg0.conf` on `vpn01`. Which **address** do both have?",type:"answer_submitted",prompt:"IP address",accept:["10.66.0.3","10.66.0.3/32"],see:{t:"AllowedIPs",id:"s-allowedips"},near:[{k:"ans",v:"10.66.0.4",html:"That is the one Owen should have, by the plan. What does the file say?"}],hints:["<code>sudo wg show</code> on <code>vpn01</code>: one peer has <code>allowed ips: (none)</code>. That is Paige.","<code>sudo cat /etc/wireguard/wg0.conf</code> shows the names. Compare the lines <code>AllowedIPs</code>.","Both have <strong>10.66.0.3</strong>"],learnHtml:"Two peers cannot have the same address. The server would not know with which key it should encrypt. WireGuard does not complain, it takes the last one.",answer:{v:"10.66.0.3"},titleHtml:"Owen works, but Paige&#39;s tunnel is dead since he was added. Look at <code>/etc/wireguard/wg0.conf</code> on <code>vpn01</code>. Which <strong>address</strong> do both have?"},{id:"repair",title:"Give each of them the address from the plan. Both must reach `10.66.0.1`, and you, too",type:"simulated_state",condition:"reach(nb2, 10.66.0.1) && reach(nb3, 10.66.0.1) && reach(nb1, 10.66.0.1)",see:{t:"AllowedIPs",id:"s-allowedips"},near:[{k:"if",cond:"reach(nb3, 10.66.0.1) && noreach(nb2, 10.66.0.1)",html:"Owen works. Paige still has no address: set <code>10.66.0.3/32</code> for her key again."},{k:"if",cond:"noreach(nb1, 10.66.0.1)",html:"Paige and Owen are not the problem now, you are. If you have restarted <code>wg0</code> on <code>vpn01</code>, your own key is gone, because it was never written into the file. Add it again."}],hints:["<code>sudo wg set wg0 peer KEY allowed-ips ADDRESS/32</code>, once for each of them.","The keys stand in the file, under the names. Owen&#39;s begins with <code>mioT</code>, Paige&#39;s with <code>ghWS</code>.","Two commands: Owen <code>10.66.0.4/32</code>, Paige <code>10.66.0.3/32</code>"],learnHtml:"Take the plan: Paige has .3, Owen has .4. An address wanders to the peer that you set last, so give Owen the new one first, or set both.",answer:{cmds:["[vpn01] sudo wg set wg0 peer mioTjAzPX7hO0iYmO3v3meI3JurnKfXxD6RfisjOZD4= allowed-ips 10.66.0.4/32","[vpn01] sudo wg set wg0 peer ghWS/4bxe64Wrw6rTUroNZgPi/PuUsfisCw4qGCxp2A= allowed-ips 10.66.0.3/32"]},titleHtml:"Give each of them the address from the plan. Both must reach <code>10.66.0.1</code>, and you, too"},{id:"full",title:"You do not trust the café. Send **everything** through the tunnel. `curl http://www.example/` must then show the address of the office",type:"simulated_state",condition:"egress(nb1, 198.51.100.10, wg0) && reach(nb1, 198.51.100.10, 80) && reach(nb1, 10.20.4.20, 80) && noreach(nb1, 10.20.4.30, 5432)",see:{t:"AllowedIPs",id:"s-allowedips"},near:[{k:"if",cond:"egress(nb1, 198.51.100.10, wg0) && noreach(nb1, 198.51.100.10, 80)",html:"Everything goes into the tunnel, but nothing gets out on the other side. Does the chain <code>forward</code> of <code>vpn01</code> drop what goes from <code>wg0</code> to <code>eth1</code>?"},{k:"if",cond:"fileLike(nb1:/etc/wireguard/wg0.conf, /0\\.0\\.0\\.0\\/0/) && !egress(nb1, 198.51.100.10, wg0)",html:"Restart the tunnel, so that the file counts."}],hints:["One network contains all addresses: <code>0.0.0.0/0</code>.","Write <code>AllowedIPs = 0.0.0.0/0</code> into your file, and restart the tunnel.","<code>curl http://www.example/</code> then says: You come from 203.0.113.2"],learnHtml:"In a strange Wi-Fi it is better to send everything home first. The server has NAT for <code>eth1</code> already, so it can pass your requests on.",answer:{cmds:["sudo sed -i 's|^AllowedIPs.*|AllowedIPs = 0.0.0.0/0|' /etc/wireguard/wg0.conf","sudo wg-quick down wg0","sudo wg-quick up wg0","curl -m 5 http://www.example/"]},titleHtml:"You do not trust the café. Send <strong>everything</strong> through the tunnel. <code>curl http://www.example/</code> must then show the address of the office"},{id:"stolen",title:"Tyler's laptop was stolen, and it is online! Throw its key out of the server. Then save tunnel **and** rules of `vpn01`, so that all of this survives a restart",type:"simulated_state",condition:"noreach(nb4, 10.66.0.1) && noafterboot(vpn01, nb4, 10.66.0.1) && afterboot(vpn01, nb1, 10.66.0.1) && afterboot(vpn01, nb2, 10.66.0.1) && afterboot(vpn01, nb1, 10.20.4.20, 80) && noafterboot(vpn01, nb1, 10.20.4.30, 5432)",see:{t:"Behind the tunnel",id:"s-behind-the-tunnel"},near:[{k:"if",cond:"noreach(nb4, 10.66.0.1) && afterboot(vpn01, nb4, 10.66.0.1)",html:"The thief is out, until the next restart. The key is still in the file. <code>sudo wg-quick save wg0</code>"},{k:"if",cond:"noreach(nb4, 10.66.0.1) && noafterboot(vpn01, nb1, 10.66.0.1)",html:"After a restart, you would be locked out. Is the port 51820 open in <code>/etc/nftables.conf</code>? Is your key in the file of the tunnel?"},{k:"if",cond:"noreach(nb4, 10.66.0.1) && afterboot(vpn01, nb1, 10.20.4.30, 5432)",html:"After a restart, the database would be open again. Save the rules into <code>/etc/nftables.conf</code>."}],hints:["<code>sudo wg set wg0 peer KEY remove</code>. Tyler&#39;s key begins with <code>oJap</code>.","<code>sudo wg-quick save wg0</code> writes the running tunnel into its file.","For the rules: <code>echo &#39;flush ruleset&#39; | sudo tee /etc/nftables.conf</code>, then <code>sudo nft list ruleset | sudo tee -a /etc/nftables.conf</code>"],learnHtml:"The thief has the private key, and nobody can take it back from him. But the server decides which keys it accepts. Then write everything down: at the moment, half of your work exists only in memory.",answer:{cmds:["[vpn01] sudo wg set wg0 peer oJapM+VWBtA6KWL9ofbutbejWmh1s34VdA4QYdNoM0Y= remove","[vpn01] sudo wg-quick save wg0","[vpn01] echo 'flush ruleset' | sudo tee /etc/nftables.conf","[vpn01] sudo nft list ruleset | sudo tee -a /etc/nftables.conf"]},titleHtml:"Tyler&#39;s laptop was stolen, and it is online! Throw its key out of the server. Then save tunnel <strong>and</strong> rules of <code>vpn01</code>, so that all of this survives a restart"}],flags:[],quiz:[{id:"q1",prompt:"Which key do you send to the administrator of the server?",options:["The public one, openly","The private one, so that he can check it","None, the server finds it by itself","Both, in an encrypted mail"],correct:0,explanation:"The private key never leaves the computer on which it was made. The public one may be known to everybody.",promptHtml:"Which key do you send to the administrator of the server?",optionsHtml:["The public one, openly","The private one, so that he can check it","None, the server finds it by itself","Both, in an encrypted mail"],explHtml:"The private key never leaves the computer on which it was made. The public one may be known to everybody."},{id:"q2",prompt:"You ping through a new tunnel. Nothing comes back, not even an error. Why does WireGuard not say what is wrong?",options:["Its log is full","It never answers an unknown key","UDP cannot carry error messages","It waits for a password"],correct:1,explanation:"A scanner cannot find out that there is a VPN server. The price: you must look on both sides yourself, with wg show and tcpdump.",promptHtml:"You ping through a new tunnel. Nothing comes back, not even an error. Why does WireGuard not say what is wrong?",optionsHtml:["Its log is full","It never answers an unknown key","UDP cannot carry error messages","It waits for a password"],explHtml:"A scanner cannot find out that there is a VPN server. The price: you must look on both sides yourself, with wg show and tcpdump."},{id:"q3",prompt:"What does AllowedIPs = 10.20.4.0/24 mean on your laptop?",options:["Packets for this network go into the tunnel","The laptop gets an address from this network","The server is found in this network","Only this network may use the Wi-Fi of the café"],correct:0,explanation:"It is a routing table and a filter in one. WireGuard calls it cryptokey routing.",promptHtml:"What does AllowedIPs = 10.20.4.0/24 mean on your laptop?",optionsHtml:["Packets for this network go into the tunnel","The laptop gets an address from this network","The server is found in this network","Only this network may use the Wi-Fi of the café"],explHtml:"It is a routing table and a filter in one. WireGuard calls it cryptokey routing."},{id:"q4",prompt:"What is a **split tunnel**?",options:["A tunnel that has broken in the middle","Only company traffic goes through it","A tunnel that is shared by two people","Two tunnels, one for each direction of the traffic"],correct:1,explanation:"The rest goes directly to the internet. That saves the line of the company, but the company does not see and protect this traffic.",promptHtml:"What is a <strong>split tunnel</strong>?",optionsHtml:["A tunnel that has broken in the middle","Only company traffic goes through it","A tunnel that is shared by two people","Two tunnels, one for each direction of the traffic"],explHtml:"The rest goes directly to the internet. That saves the line of the company, but the company does not see and protect this traffic."},{id:"q5",prompt:"What does a VPN **not** protect against?",options:["People who listen in the same Wi-Fi","Somebody who changes packets on the way","A curious provider of the line","Malware on the laptop itself"],correct:3,explanation:"The tunnel protects the way. An infected laptop brings its malware through the tunnel into the office. That is why the rules behind the tunnel matter.",promptHtml:"What does a VPN <strong>not</strong> protect against?",optionsHtml:["People who listen in the same Wi-Fi","Somebody who changes packets on the way","A curious provider of the line","Malware on the laptop itself"],explHtml:"The tunnel protects the way. An infected laptop brings its malware through the tunnel into the office. That is why the rules behind the tunnel matter."}],groups:[{title:"Two keys",checks:["keys","server","conf","peer"]},{title:"Silence",checks:["port","open"]},{title:"Through the tunnel",checks:["office","wire","limit","keep"]},{title:"Other people",checks:["twins","repair","full","stolen"]}],walk:`<ol>
<li><code>umask 077</code>, then <code>wg genkey | tee private.key | wg pubkey &gt; public.key</code>.</li>
<li>On <code>vpn01</code>: <code>sudo wg show</code>, line <code>public key</code>.</li>
<li><code>sed &quot;s|MY-PRIVATE-KEY|$(cat private.key)|; s|SERVER-PUBLIC-KEY|9BSL...|&quot; wg0.template | sudo tee /etc/wireguard/wg0.conf</code>, then <code>sudo wg-quick up wg0</code>.</li>
<li><code>cat public.key</code>, and on <code>vpn01</code>: <code>sudo wg set wg0 peer YOUR-KEY allowed-ips 10.66.0.2/32</code>.</li>
<li>On <code>vpn01</code>: <code>sudo nft list ruleset</code> shows <code>udp dport 51821</code>.</li>
<li>On <code>vpn01</code>: <code>sudo nft add rule inet filter input udp dport 51820 accept</code>. On the laptop: <code>ping -c 6 10.66.0.1</code>.</li>
<li><code>sudo sed -i &#39;s|^AllowedIPs.*|AllowedIPs = 10.66.0.0/24, 10.20.4.0/24|&#39; /etc/wireguard/wg0.conf</code>, then <code>down</code> and <code>up</code>.</li>
<li>The request is readable on <code>wg0</code>. On <code>eth0</code> there is only UDP to port 51820.</li>
<li>On <code>vpn01</code>, three rules in the chain <code>forward</code>: known connections, <code>files01</code> port 80, and drop the rest from <code>wg0</code> to <code>eth0</code>.</li>
<li>Add <code>PersistentKeepalive = 25</code> to the peer in your file, then <code>down</code> and <code>up</code>.</li>
<li>Paige and Owen both have <code>10.66.0.3/32</code>.</li>
<li><code>sudo wg set wg0 peer OWEN allowed-ips 10.66.0.4/32</code>, then the same for Paige with <code>10.66.0.3/32</code>.</li>
<li><code>AllowedIPs = 0.0.0.0/0</code> in your file, then <code>down</code> and <code>up</code>.</li>
<li><code>sudo wg set wg0 peer TYLER remove</code>, <code>sudo wg-quick save wg0</code>, and write the rules into <code>/etc/nftables.conf</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a VPN is, and what it can and cannot do</li>
<li>How two computers trust each other with a pair of keys</li>
<li>To build a tunnel with WireGuard and to find the usual mistakes</li>
<li>What should go through the tunnel, and what the other end may reach</li>
<li>To take access away again</li>
</ul>
<h2 id="s-a-tunnel-through-a-foreign-network">A tunnel through a foreign network</h2>
<p>A <strong>VPN</strong>, virtual private network, connects two computers or two networks through a line that you do not trust. Each packet is encrypted and put as a whole into another packet:</p>
<pre><code>outside:  UDP  192.168.50.23 -&gt; 203.0.113.2 port 51820
              +---------------------------------------------+
inside:       |  TCP  10.66.0.2 -&gt; 10.20.4.20 port 80 ...   |  encrypted
              +---------------------------------------------+
</code></pre>
<p>Somebody in the café sees that you talk to <code>203.0.113.2</code>, when, and how much. He does not see with whom you speak in the office, and what about.</p>
<p>Two forms are common:</p>
<ul>
<li><strong>Remote access</strong>: one laptop connects to the company.</li>
<li><strong>Site to site</strong>: two offices are connected, and the people in them notice nothing.</li>
</ul>
<p>A VPN protects the <strong>way</strong>, not the ends. Malware on the laptop uses the same tunnel.</p>
<p><strong>WireGuard</strong> is a young and small VPN. It is part of Linux, and there are programs for all other systems. It has no users and passwords, only keys.</p>
<h2 id="s-keys">Keys</h2>
<p>Every side has a <strong>private key</strong> and a <strong>public key</strong>. The public one is calculated from the private one. The way back is not possible.</p>
<pre><code>umask 077
wg genkey | tee private.key | wg pubkey &gt; public.key
</code></pre>
<p><code>umask 077</code> makes sure that only you can read the new files. A private key stays on its computer, for ever. The public key goes to the other side. You can send it by mail or read it out on the telephone.</p>
<p>It works like SSH keys: the server has a list of public keys, and who has the private half of one of them gets in.</p>
<h2 id="s-the-configuration">The configuration</h2>
<p>One file describes one interface: <code>/etc/wireguard/wg0.conf</code>.</p>
<pre><code>[Interface]
Address = 10.66.0.2/24
PrivateKey = (your own private key)

[Peer]
PublicKey = (the public key of the other side)
Endpoint = 203.0.113.2:51820
AllowedIPs = 10.66.0.1/32
</code></pre>
<p><code>[Interface]</code> is yourself, each <code>[Peer]</code> is one partner. <code>Address</code> is your address <strong>in</strong> the tunnel. <code>Endpoint</code> is where the partner can be found outside. A server leaves it out for its peers: it learns the address when they call.</p>
<pre><code>sudo wg-quick up wg0        interface, addresses and routes
sudo wg-quick down wg0      and away again
sudo wg show                how is it?
sudo systemctl enable --now wg-quick@wg0      also after a restart
</code></pre>
<p>On a running interface, <code>wg set</code> changes peers at once. But like all commands of this kind, it is forgotten after a restart, until you write it into the file. <code>sudo wg-quick save wg0</code> does that for you.</p>
<h2 id="s-when-it-stays-silent">When it stays silent</h2>
<p>WireGuard does not answer strangers. That is good against scanners, and hard for beginners: every mistake looks the same. There is no &quot;wrong password&quot;. So go through this list:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What <code>wg show</code> says</th>
<th>What it means</th>
</tr>
</thead>
<tbody><tr>
<td>no line <code>latest handshake</code>, 0 bytes received</td>
<td>nothing comes back. Wrong port or address, a firewall in between, or the server does not know your key</td>
</tr>
<tr>
<td>a handshake, but no page</td>
<td>the tunnel stands. Look at AllowedIPs, at routes, and at the firewall behind it</td>
</tr>
<tr>
<td><code>allowed ips: (none)</code> at a peer</td>
<td>another peer has got the same address</td>
</tr>
<tr>
<td>handshake long ago</td>
<td>nobody has sent anything. This is normal</td>
</tr>
</tbody></table></div>
<p>The <strong>handshake</strong> is the greeting in which both sides agree on fresh keys. It is repeated every two minutes, as long as there is traffic.</p>
<p><code>tcpdump</code> on the server tells you which half of the list is right: if the packets arrive at <code>eth1</code>, the way is good, and the server does not want them.</p>
<h2 id="s-allowedips">AllowedIPs</h2>
<p>This is the most important line, and the one with the worst name. It means two things at the same time:</p>
<ul>
<li><strong>Going out</strong>: packets for these addresses are encrypted for this peer. <code>wg-quick</code> also writes them into the routing table.</li>
<li><strong>Coming in</strong>: from this peer, only packets with these source addresses are accepted.</li>
</ul>
<p>So on the server, every client has exactly one address, <code>/32</code>. If you give the same address to two peers, the last one gets it, without any message.</p>
<p>On the laptop, the line decides what goes through the tunnel:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>AllowedIPs</th>
<th>Name</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>10.66.0.0/24, 10.20.4.0/24</code></td>
<td><strong>split tunnel</strong></td>
<td>only the company goes through it</td>
</tr>
<tr>
<td><code>0.0.0.0/0</code></td>
<td><strong>full tunnel</strong></td>
<td>everything goes through it</td>
</tr>
</tbody></table></div>
<p>The full tunnel is right in a Wi-Fi that you do not trust, and when the company wants to check all traffic. The server must then pass it on to the internet, with NAT. The split tunnel saves the line of the company.</p>
<h2 id="s-behind-the-tunnel">Behind the tunnel</h2>
<p>The tunnel ends on the server, and the packets come out of the card <code>wg0</code> like out of any other card. From there on, the firewall decides. Without rules, each laptop can reach the whole office.</p>
<pre><code>sudo nft add rule inet filter forward iifname &quot;wg0&quot; ip daddr 10.20.4.20 tcp dport 80 accept
sudo nft add rule inet filter forward iifname &quot;wg0&quot; oifname &quot;eth0&quot; drop
</code></pre>
<p>The answers must get back, too, so a rule for known connections stands above.</p>
<p><strong>Keepalive</strong>: a home router remembers a UDP conversation only for a short time. After that, the office cannot reach the laptop any more. With <code>PersistentKeepalive = 25</code>, the laptop sends an empty packet every 25 seconds, and the door stays open. Only the side behind the router needs it.</p>
<p><strong>A lost laptop</strong>: remove its peer from the server, and its key is worth nothing. That is the great advantage of one key per device. With one shared password for all, everybody would need a new one.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireguard.com/quickstart/" target="_blank" rel="noopener noreferrer">WireGuard: Quick Start</a></li>
<li><a href="https://www.wireguard.com/papers/wireguard.pdf" target="_blank" rel="noopener noreferrer">WireGuard: Next Generation Kernel Network Tunnel, the paper</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/wg-quick.8.html" target="_blank" rel="noopener noreferrer">wg-quick(8)</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/46/r2/final" target="_blank" rel="noopener noreferrer">NIST SP 800-46: Guide to Enterprise Telework and Remote Access</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"12-ipsec-and-remote-access",title:"IPsec and remote access",summary:"Office and depot want one common network, and the other side is ready. Only the configuration on your side has a mistake in almost every line. Find them one by one in the log, then look after the portal for people at home, where somebody has let a stranger in.",track:"core",difficulty:"advanced",estimated_minutes:70,tags:["ipsec","ikev2","strongswan","swanctl","esp","site to site","remote access","mfa","number matching"],objectives:["Explain the two phases of IPsec","Read the log of an IKE exchange and name the mistake","Build a tunnel between two sites","Exempt a tunnel from NAT","Secure a remote access portal with a second factor","Recognise stolen passwords and tired users"],standards:{nist:["SP 800-77","SP 800-46","SP 800-63B"],cis:["Control 6","Control 12"],mitre_attack:["T1133","T1078","T1621","M1032","M1036"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","pc1","dep1","gatehouse","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"The tunnel to the depot",body:"Martin: Owen has finished his side of the tunnel. On our side, fw1, I have typed the configuration from his telephone call. It does not work, and I have no patience left. What we agreed is in ~/depot.txt.",icon:"gatehouse"},world:{admin:!0},stopped:["harbour-sync","nginx"],files:[{path:"/home/learner/depot.txt",content:`The tunnel to the depot
=======================
Agreed with Owen on the telephone. His side is ready and tested. Do not change it.

                 office (us)               depot (Owen)
address          203.0.113.2               203.0.113.130
name (id)        office.harbourline.lab    depot.harbourline.lab
network          10.20.4.0/24              10.30.0.0/24

IKE version 2
phase 1 (IKE)    aes256-sha256-ecp256
phase 2 (ESP)    aes256-sha256
shared secret    Pier-7-Foghorn-0418        (zero, not the letter O)

From the depot, only the web of files01 (10.20.4.20, port 80) is needed in our office.
`}],gate:{policy:{mfa:"optional",number:!1,lock:0},users:[{name:"mary",full:"Mary Oakley",group:"management",method:"number"},{name:"paige",full:"Paige Riley",group:"dispatch",method:"push"},{name:"martin",full:"Martin Olson",group:"admins",method:"key"},{name:"lily",full:"Lily Bright",group:"office",method:"none"},{name:"tyler",full:"Tyler",group:"dispatch",method:"push"},{name:"owen",full:"Owen",group:"depot",method:"push"},{name:"jason",full:"Jason",group:"office",method:"number"}],sessions:[{user:"paige",ip:"203.0.113.61",place:"Harbour town",device:"laptop NB-04",since:"07:58"},{user:"lily",ip:"203.0.113.77",place:"Harbour town",device:"laptop NB-09",since:"08:31"},{user:"lily",ip:"192.0.2.44",place:"another continent",device:"unknown computer",since:"08:49"},{user:"owen",ip:"203.0.113.130",place:"Depot",device:"tablet T-02",since:"06:40"}],log:[{at:"06:39",user:"owen",ip:"203.0.113.130",place:"Depot",device:"tablet T-02",result:"sent"},{at:"06:40",user:"owen",ip:"203.0.113.130",place:"Depot",device:"tablet T-02",result:"approved"},{at:"07:57",user:"paige",ip:"203.0.113.61",place:"Harbour town",device:"laptop NB-04",result:"sent"},{at:"07:58",user:"paige",ip:"203.0.113.61",place:"Harbour town",device:"laptop NB-04",result:"approved"},{at:"08:20",user:"jason",ip:"203.0.113.90",place:"Harbour town",device:"laptop NB-11",result:"wrong",n:2,every:20},{at:"08:21",user:"jason",ip:"203.0.113.90",place:"Harbour town",device:"laptop NB-11",result:"approved"},{at:"08:31",user:"lily",ip:"203.0.113.77",place:"Harbour town",device:"laptop NB-09",result:"ok"},{at:"08:49",user:"lily",ip:"192.0.2.44",place:"another continent",device:"unknown computer",result:"ok"},{at:"02:03",user:"tyler",ip:"198.51.100.66",place:"another country",device:"unknown computer",result:"denied",n:17,every:40},{at:"02:16",user:"tyler",ip:"198.51.100.66",place:"another country",device:"unknown computer",result:"approved"},{at:"02:41",user:"tyler",ip:"198.51.100.66",place:"another country",device:"unknown computer",result:"blocked"},{at:"05:10",user:"mary",ip:"192.0.2.44",place:"another continent",device:"unknown computer",result:"wrong",n:6,every:15},{at:"05:13",user:"martin",ip:"192.0.2.44",place:"another continent",device:"unknown computer",result:"wrong",n:6,every:15}]},net:{me:"fw1",title:"Office and depot",about:"Two sites, each behind its own firewall. The tunnel goes from fw1 to fw2.",lock:!0,ports:!0,protocols:!0,notes:[{at:[20,20],w:200,h:290,text:"office",tone:0},{at:[600,20],w:170,h:200,text:"depot",tone:1}],devices:{pc1:{type:"pc",at:[70,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"A computer in the office",services:{ssh:!0},hosts:{dep1:"10.30.0.5"}},files01:{type:"server",at:[70,240],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The file server",services:{http:{body:`Files of the office. You come from %IP%
`},ssh:!0}},sw1:{type:"switch",at:[180,160]},fw1:{type:"firewall",os:"linux",at:[300,160],info:"The firewall of the office. You sit at its console",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",services:{ssh:{run:"sshd"}},nf:{nft:`table inet filter {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		iifname "lo" accept
		icmp type echo-request accept
		tcp dport 22 accept
		udp dport { 500, 4500 } accept
		ip protocol esp accept
	}
	chain forward {
		type filter hook forward priority filter; policy accept;
	}
}
table ip nat {
	chain postrouting {
		type nat hook postrouting priority srcnat;
		oifname "eth1" masquerade
	}
}
`},ipsec:{conf:`connections {
    depot {
        version = 2
        local_addrs = 203.0.113.2
        remote_addrs = 203.0.113.131
        proposals = aes128-sha1-modp1024
        local {
            auth = psk
            id = office.harbourline.lab
        }
        remote {
            auth = psk
            id = depot.harbourline.lab
        }
        children {
            net {
                local_ts = 10.20.4.0/24
                remote_ts = 10.3.0.0/24
                esp_proposals = aes256-sha256
                start_action = none
            }
        }
    }
}

secrets {
    ike-depot {
        id = depot.harbourline.lab
        secret = "Pier-7-Foghorn-O418"
    }
}
`}},isp:{type:"internet",at:[430,160],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/29"}}},fw2:{type:"firewall",os:"linux",at:[550,160],info:"The firewall of the depot. Owen looks after it",ifs:{eth0:{ip:"10.30.0.1/24"},eth1:{ip:"203.0.113.130/29"}},gw:"203.0.113.129",nf:{nft:`table inet filter {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		iifname "lo" accept
		icmp type echo-request accept
		tcp dport 22 accept
		udp dport { 500, 4500 } accept
		ip protocol esp accept
	}
	chain forward {
		type filter hook forward priority filter; policy accept;
	}
}
table ip nat {
	chain postrouting {
		type nat hook postrouting priority srcnat;
		ip daddr 10.20.4.0/24 accept
		oifname "eth1" masquerade
	}
}
`},ipsec:{conf:`connections {
    depot {
        version = 2
        local_addrs = 203.0.113.130
        remote_addrs = 203.0.113.2
        proposals = aes256-sha256-ecp256
        local {
            auth = psk
            id = depot.harbourline.lab
        }
        remote {
            auth = psk
            id = office.harbourline.lab
        }
        children {
            net {
                local_ts = 10.30.0.0/24
                remote_ts = 10.20.4.0/24
                esp_proposals = aes256-sha256
                start_action = none
            }
        }
    }
}

secrets {
    ike-depot {
        id = office.harbourline.lab
        secret = "Pier-7-Foghorn-0418"
    }
}
`}},dep1:{type:"pc",at:[690,100],ip:"10.30.0.5/24",gw:"10.30.0.1",info:"A computer in the depot",services:{ssh:!0},hosts:{files01:"10.20.4.20",pc1:"10.20.4.21"}}},cables:["pc1 sw1","files01 sw1","sw1 fw1:eth0","fw1:eth1 isp:eth0","isp:eth1 fw2:eth1","fw2:eth0 dep1"]}},checks:[{id:"silence",title:"Try to build the tunnel: `sudo swanctl --initiate --child net --timeout 15`. It repeats its first message, because nobody answers. Compare the address with `~/depot.txt`, correct `/etc/swanctl/swanctl.conf`, load it, and try again",type:"simulated_state",condition:"ikeLike(fw1, /received packet: from 203\\.0\\.113\\.130\\[500\\]/)",see:{t:"Reading the log",id:"s-reading-the-log"},near:[{k:"if",cond:"swan-load == bad",html:"The file was not accepted. Read the line that says <code>loading connection &#39;depot&#39; failed</code>, or <code>syntax error</code>: is there a brace missing?"},{k:"if",cond:"fileLike(fw1:/etc/swanctl/swanctl.conf, /remote_addrs = 203\\.0\\.113\\.130/) && !ikeLike(fw1, /received packet",html:"from 203.0.113.130[500]/): The address is right. Load the file with <code>sudo swanctl --load-all</code>, and initiate again."}],hints:["Look at the address behind <code>initiating IKE_SA depot to</code>. Is this the depot?","In <code>/etc/swanctl/swanctl.conf</code>, the line is <code>remote_addrs</code>. <code>~/depot.txt</code> has the right address.","<code>remote_addrs = 203.0.113.130</code>, then <code>sudo swanctl --load-all</code>, and initiate again"],learnHtml:"Do not read the whole file and guess. Let the program tell you how far it comes. This time it comes nowhere.",answer:{cmds:["sudo swanctl --initiate --child net --timeout 15","sudo sed -i 's/203.0.113.131/203.0.113.130/' /etc/swanctl/swanctl.conf","sudo swanctl --load-all","sudo swanctl --initiate --child net --timeout 15"]},titleHtml:"Try to build the tunnel: <code>sudo swanctl --initiate --child net --timeout 15</code>. It repeats its first message, because nobody answers. Compare the address with <code>~/depot.txt</code>, correct <code>/etc/swanctl/swanctl.conf</code>, load it, and try again"},{id:"noprop",title:"Now there is an answer, but not a friendly one. Which **error** does the other side send?",type:"answer_submitted",prompt:"The word in capital letters",accept:["no_proposal_chosen","no_prop","no proposal chosen"],see:{t:"Reading the log",id:"s-reading-the-log"},near:[{k:"ans",v:"authentication_failed",html:"This comes later. What does the answer to the first message say?"}],hints:["The last lines of <code>sudo swanctl --initiate --child net</code> contain the word <code>received ... notify error</code>.","It means: &quot;none of your proposals is acceptable&quot;.","It is <strong>NO_PROPOSAL_CHOSEN</strong>"],learnHtml:"<code>parsed IKE_SA_INIT response</code>: somebody is there. He has read your offer and does not like it.",answer:{v:"no_proposal_chosen"},titleHtml:"Now there is an answer, but not a friendly one. Which <strong>error</strong> does the other side send?"},{id:"phase1",title:"Both sides must offer the same methods for phase 1. Correct the line `proposals`",type:"simulated_state",condition:"ikeLike(fw1, /selected proposal: IKE:AES_CBC_256\\/HMAC_SHA2_256_128\\/PRF_HMAC_SHA2_256\\/ECP_256/)",see:{t:"Two phases",id:"s-two-phases"},near:[{k:"if",cond:"swan-load == bad",html:"<code>invalid value for: proposals</code> means that a word in it is not known. Copy it from <code>~/depot.txt</code>."},{k:"if",cond:"fileLike(fw1:/etc/swanctl/swanctl.conf, /^ +proposals = aes256-sha256-ecp256/m) && !ikeLike(fw1, /selected proposal",html:"IKE:AES_CBC_256/): The line is right. <code>sudo swanctl --load-all</code>, and initiate once more."}],hints:["The line <code>proposals</code>, directly under <code>remote_addrs</code>. Not <code>esp_proposals</code>, that is phase 2.","The agreement is in <code>~/depot.txt</code>: <code>aes256-sha256-ecp256</code>.","<code>proposals = aes256-sha256-ecp256</code>, then load, and initiate again"],learnHtml:"A proposal has three parts: encryption, check sum, key exchange. The old ones in your file are also the weak ones: SHA-1 and a key exchange with 1024 bits should not be used any more.",answer:{cmds:["sudo sed -i 's/aes128-sha1-modp1024/aes256-sha256-ecp256/' /etc/swanctl/swanctl.conf","sudo swanctl --load-all","sudo swanctl --initiate --child net --timeout 15"]},titleHtml:"Both sides must offer the same methods for phase 1. Correct the line <code>proposals</code>"},{id:"secret",title:"The next one is `AUTHENTICATION_FAILED`. The names are right, so look closely at the **secret**. When it fits, phase 1 is complete",type:"simulated_state",condition:"ikeup(fw1, depot)",see:{t:"Reading the log",id:"s-reading-the-log"},near:[{k:"if",cond:"ikeLike(fw1, /AUTHENTICATION_FAILED/) && fileLike(fw1:/etc/swanctl/swanctl.conf, /Foghorn-0418/) && !ikeup(fw1, depot)",html:"The secret is right. Loaded? And the names behind <code>id</code> must stay as they were."}],hints:["<code>sudo grep secret /etc/swanctl/swanctl.conf</code>, and compare it letter by letter with <code>~/depot.txt</code>.","Behind the last dash: is it a zero or an O?","<code>secret = &quot;Pier-7-Foghorn-0418&quot;</code> with a zero"],learnHtml:"Both sides now speak the same language, but they do not believe each other. The secret came by telephone, and on the telephone, a zero sounds like an O.",answer:{cmds:["sudo sed -i 's/Foghorn-O418/Foghorn-0418/' /etc/swanctl/swanctl.conf","sudo swanctl --load-all","sudo swanctl --initiate --child net --timeout 15"]},titleHtml:"The next one is <code>AUTHENTICATION_FAILED</code>. The names are right, so look closely at the <strong>secret</strong>. When it fits, phase 1 is complete"},{id:"phase2",title:"`IKE_SA depot established`, and still no tunnel. Which **error** is the last one now?",type:"answer_submitted",prompt:"The word in capital letters",accept:["ts_unacceptable","ts_unaccept"],see:{t:"Two phases",id:"s-two-phases"},near:[{k:"ans",v:"no_proposal_chosen",html:"That was phase 1. Look at the last lines of a new try."}],hints:["Initiate once more, and read the last lines.","<code>received ... notify, no CHILD_SA built</code>.","It is <strong>TS_UNACCEPTABLE</strong>. TS means traffic selector"],learnHtml:"You have a safe channel with the depot, and nothing to send through it. Now both sides must agree on the networks.",answer:{v:"ts_unacceptable"},titleHtml:"<code>IKE_SA depot established</code>, and still no tunnel. Which <strong>error</strong> is the last one now?"},{id:"nets",title:"TS are the traffic selectors: the networks behind the tunnel. Correct the wrong one. `sudo swanctl --list-sas` then shows `net` as `INSTALLED`",type:"simulated_state",condition:"childup(fw1, net)",see:{t:"Two phases",id:"s-two-phases"},near:[{k:"if",cond:"fileLike(fw1:/etc/swanctl/swanctl.conf, /remote_ts = 10\\.30\\.0\\.0\\/24/) && !childup(fw1, net)",html:"The network is right. Load the file, and initiate again."},{k:"if",cond:"fileLike(fw1:/etc/swanctl/swanctl.conf, /local_ts = 10\\.30/)",html:"You have changed <code>local_ts</code>. That is your own network, <code>10.20.4.0/24</code>."}],hints:["<code>local_ts</code> is your network, <code>remote_ts</code> that of the depot.","By the plan, the depot has <code>10.30.0.0/24</code>.","<code>remote_ts = 10.30.0.0/24</code>, load, initiate. Then <code>sudo swanctl --list-sas</code>"],learnHtml:"Your side asks for a network that the depot does not have. One of the two lines with <code>_ts</code> is wrong.",answer:{cmds:["sudo sed -i 's|10.3.0.0/24|10.30.0.0/24|' /etc/swanctl/swanctl.conf","sudo swanctl --load-all","sudo swanctl --initiate --child net --timeout 15","sudo swanctl --list-sas"]},titleHtml:"TS are the traffic selectors: the networks behind the tunnel. Correct the wrong one. <code>sudo swanctl --list-sas</code> then shows <code>net</code> as <code>INSTALLED</code>"},{id:"nat",title:"The tunnel stands, but `ping -c 3 dep1` on `pc1` gets no answer, and `--list-sas` counts 0 packets out. NAT has changed the source before IPsec looks at it! Make an **exception** for the depot in the chain `postrouting`",type:"simulated_state",condition:"childup(fw1, net) && reach(pc1, dep1) && reach(dep1, files01, 80)",see:{t:"NAT in the way",id:"s-nat-in-the-way"},near:[{k:"if",cond:"fwLike(fw1, /10\\.30\\.0\\.0\\/24 .*accept/) && noreach(pc1, dep1)",html:"There is a rule, but it does not help. Does it stand in the chain <code>postrouting</code> of the table <code>ip nat</code>, and above <code>masquerade</code>?"},{k:"if",cond:"!childup(fw1, net)",html:"There is no tunnel at the moment. <code>sudo swanctl --initiate --child net</code>"},{k:"if",cond:"noreach(pc1, 203.0.113.130)",html:"Now the office does not reach the internet at all. Keep the rule with <code>masquerade</code> for the rest."}],hints:["Look at the rules: <code>sudo nft list table ip nat</code>. Everything that leaves through <code>eth1</code> is masqueraded.","The exception must stand above it: <code>nft insert rule</code>, not <code>add</code>.","<code>sudo nft insert rule ip nat postrouting ip daddr 10.30.0.0/24 accept</code>"],learnHtml:"Everything is green, and nothing works. The counters show that no packet goes into the tunnel. Something changes them before.",answer:{cmds:["sudo nft insert rule ip nat postrouting ip daddr 10.30.0.0/24 accept","[pc1] ping -c 3 dep1","sudo swanctl --list-sas"]},titleHtml:"The tunnel stands, but <code>ping -c 3 dep1</code> on <code>pc1</code> gets no answer, and <code>--list-sas</code> counts 0 packets out. NAT has changed the source before IPsec looks at it! Make an <strong>exception</strong> for the depot in the chain <code>postrouting</code>"},{id:"wire",title:"Run `sudo timeout 8 tcpdump -n -i eth1 host 203.0.113.130` on `fw1` while the ping is running on `pc1`. Which **protocol** do you see instead of ICMP?",type:"answer_submitted",prompt:"Three letters",accept:["esp","ip-proto-50","50"],see:{t:"Two sites, one network",id:"s-two-sites-one-network"},near:[{k:"ans",v:"icmp",html:"That is inside of the tunnel. What stands behind the addresses on <code>eth1</code>?"},{k:"ans",v:"udp",html:"UDP is used by IKE, for the agreement. The data has a protocol of its own."}],hints:["Two windows: on <code>pc1</code> a long ping, <code>ping -c 20 dep1</code>, on <code>fw1</code> the capture.","Behind the addresses, tcpdump writes the protocol and a number called <code>spi</code>.","It is <strong>ESP</strong>"],learnHtml:"Somebody on the internet cannot see that you ping. He sees that two addresses exchange packets with a strange content.",answer:{v:"esp"},titleHtml:"Run <code>sudo timeout 8 tcpdump -n -i eth1 host 203.0.113.130</code> on <code>fw1</code> while the ping is running on <code>pc1</code>. Which <strong>protocol</strong> do you see instead of ICMP?"},{id:"auto",title:"After a restart of `fw1`, somebody would have to build the tunnel by hand. Let it come up by itself as soon as there is traffic for it: `start_action`",type:"simulated_state",condition:"ikeauto(fw1, net) && reach(pc1, dep1) && fileLike(fw1:/etc/swanctl/swanctl.conf, /start_action *= *(trap|start)/)",see:{t:"NAT in the way",id:"s-nat-in-the-way"},near:[{k:"if",cond:"fileLike(fw1:/etc/swanctl/swanctl.conf, /start_action = (trap|start)/) && !ikeauto(fw1, net)",html:"The file is right. Load it: <code>sudo swanctl --load-all</code>"}],hints:["The line is <code>start_action</code>, in the part <code>children</code>.","<code>none</code> means by hand, <code>start</code> at once, <code>trap</code> with the first packet.","<code>start_action = trap</code>, then <code>sudo swanctl --load-all</code>"],learnHtml:"Nobody will sit here at night and type <code>--initiate</code>. With <code>trap</code>, the first packet for the depot wakes up the tunnel. The nft rules would be lost at a restart as well. Lab 4 has shown how to write them into <code>/etc/nftables.conf</code>.",answer:{cmds:["sudo sed -i 's/start_action = none/start_action = trap/' /etc/swanctl/swanctl.conf","sudo swanctl --load-all"]},titleHtml:"After a restart of <code>fw1</code>, somebody would have to build the tunnel by hand. Let it come up by itself as soon as there is traffic for it: <code>start_action</code>"},{id:"limit",title:"A tunnel is not a reason to trust. From `10.30.0.0/24`, only port 80 of `files01` may be reached in the office. The office may still go to the depot",type:"simulated_state",condition:"reach(dep1, files01, 80) && noreach(dep1, files01, 22) && noreach(dep1, pc1, 22) && noreach(dep1, pc1) && reach(pc1, dep1, 22)",see:{t:"NAT in the way",id:"s-nat-in-the-way"},near:[{k:"if",cond:"noreach(pc1, dep1, 22)",html:"The office does not get into the depot any more. The answers need <code>ct state established,related accept</code> at the top."},{k:"if",cond:"noreach(dep1, files01, 80)",html:"The depot does not reach the web of <code>files01</code>. The accept must stand above the drop."},{k:"if",cond:"noreach(dep1, files01, 22) && reach(dep1, pc1)",html:"A ping still gets through. Drop everything from <code>10.30.0.0/24</code>, not only TCP."}],hints:["In the chain <code>forward</code> of the table <code>inet filter</code>, three rules: known connections, the one allowed way, and drop.","The source is <code>ip saddr 10.30.0.0/24</code>, the destination <code>ip daddr 10.20.4.20 tcp dport 80</code>.","<code>sudo nft add rule inet filter forward ip saddr 10.30.0.0/24 drop</code> as the last one"],learnHtml:"The depot stands at the edge of the harbour, and its door is often open. What comes from there has to pass your rules like everybody else.",answer:{cmds:["sudo nft add rule inet filter forward ct state established,related accept","sudo nft add rule inet filter forward ip saddr 10.30.0.0/24 ip daddr 10.20.4.20 tcp dport 80 accept","sudo nft add rule inet filter forward ip saddr 10.30.0.0/24 drop"]},titleHtml:"A tunnel is not a reason to trust. From <code>10.30.0.0/24</code>, only port 80 of <code>files01</code> may be reached in the office. The office may still go to the depot"},{id:"twice",title:"Now the people at home. Open `Gatehouse`, the portal. In the list of today, somebody is in two places at the same time. **Who**?",type:"answer_submitted",prompt:"Name of the user",accept:["lily","lily bright"],see:{t:"People from outside",id:"s-people-from-outside"},near:[{k:"ans",v:"mary",html:"There were only wrong passwords for her. Who has really got in twice?"},{k:"ans",v:"tyler",html:"This is another story, from the night. Look at the morning."}],hints:["Open <code>Gatehouse</code>. The filter helps, for example <code>signed in</code>.","Two sign-ins within twenty minutes: one from Harbour town, one from another continent.","It is <strong>lily</strong>. She has no second factor, so her password was enough"],learnHtml:"Another door into the same office. The portal shows who has signed in, and from where. Compare time and place for each person.",answer:{v:"lily"},titleHtml:"Now the people at home. Open <code>Gatehouse</code>, the portal. In the list of today, somebody is in two places at the same time. <strong>Who</strong>?"},{id:"throw",title:"Throw the stranger out: end this session, and let Lily choose a new password. Give her a **second factor** as well",type:"simulated_state",condition:"gateuser(lily, reset=1) && !gatefrom(192.0.2.44) && !gateuser(lily, method=none)",see:{t:"People from outside",id:"s-people-from-outside"},near:[{k:"if",cond:"gateuser(lily, reset=1) && gatefrom(192.0.2.44)",html:"She must choose a new password, but the stranger is still inside. Look at <code>Sessions</code>."},{k:"if",cond:"!gatefrom(192.0.2.44) && gateuser(lily, reset=0)",html:"The session is over. But he still knows the password, and can come back."},{k:"if",cond:"!gatefrom(192.0.2.44) && gateuser(lily, reset=1 method=none)",html:"Now the second factor for Lily, in the column of the same name."}],hints:["<code>Sessions</code>: the button <code>End</code> in the line with the other continent.","<code>Users</code>: <code>Reset password</code> for <code>lily</code>.","In the same line, choose a second factor: question with a number, or a security key"],learnHtml:"First the session, because the stranger is inside right now. Then the password. Then the second factor, so that a password alone is never enough again.",answer:{steps:["In the same line, choose a second factor: question with a number, or a security key"]},titleHtml:"Throw the stranger out: end this session, and let Lily choose a new password. Give her a <strong>second factor</strong> as well"},{id:"tired",title:"Somebody has a second factor, and it did not help. In the night, he was asked on his phone again and again, until he gave in. **Who**?",type:"answer_submitted",prompt:"Name of the user",accept:["tyler"],see:{t:"People from outside",id:"s-people-from-outside"},near:[{k:"ans",v:"mary",html:"At her account, somebody only tried passwords. Look for questions on the phone."},{k:"ans",v:"martin",html:"At his account, somebody only tried passwords. Look for questions on the phone."}],hints:["Filter for <code>denied</code>.","One name appears 17 times. And what stands in the line after that?","It is <strong>tyler</strong>. At 02:16, he has pressed &quot;Yes&quot; to get some sleep"],learnHtml:"Look at the first hours of the day. The attacker had the password already. What he did not have was the phone.",answer:{v:"tyler"},titleHtml:"Somebody has a second factor, and it did not help. In the night, he was asked on his phone again and again, until he gave in. <strong>Who</strong>?"},{id:"policy",title:"Change the policy: a second factor for **everybody**, with **number matching**, and accounts are locked after wrong attempts. Tyler needs a new password, too",type:"simulated_state",condition:"gate(mfa=required number=1 lock=1) && gateuser(tyler, reset=1)",see:{t:"People from outside",id:"s-people-from-outside"},near:[{k:"if",cond:"gate(mfa=required number=1 lock=1) && gateuser(tyler, reset=0)",html:"The policy is good. Tyler&#39;s password is still known to a stranger: reset it."},{k:"if",cond:"gate(mfa=required number=0)",html:"Without number matching, the trick of last night works again."},{k:"if",cond:"gate(mfa=required lock=0)",html:"Somebody has tried passwords for Mary and Martin in the morning. Lock accounts after some wrong attempts."},{k:"if",cond:"gate(mfa=admins)",html:"Lily and Tyler are not administrators. Take everybody."}],hints:["<code>Policy</code>: second factor for <code>Everybody, without exception</code>.","Tick <code>Number matching</code>, choose 5 or 10 attempts, and press <code>Save</code>.","Then <code>Users</code>, <code>Reset password</code> for <code>tyler</code>"],learnHtml:"Single repairs do not help the next person. Change the rules for all, and do not forget Tyler: a stranger knows his password.",answer:{steps:["Then <code>Users</code>, <code>Reset password</code> for <code>tyler</code>"]},titleHtml:"Change the policy: a second factor for <strong>everybody</strong>, with <strong>number matching</strong>, and accounts are locked after wrong attempts. Tyler needs a new password, too"}],flags:[],quiz:[{id:"q1",prompt:"What happens in phase 1 of IPsec, and what in phase 2?",options:["First the tunnel, then the encryption","Phase 1 is for IPv4 and phase 2 for IPv6","First the data are sent, then the passwords are compared","First a safe channel, then the tunnel for the data"],correct:3,explanation:"Phase 1 gives the IKE SA. Inside this channel, phase 2 agrees on networks and keys for the child SA. That is why you can have the first without the second.",promptHtml:"What happens in phase 1 of IPsec, and what in phase 2?",optionsHtml:["First the tunnel, then the encryption","Phase 1 is for IPv4 and phase 2 for IPv6","First the data are sent, then the passwords are compared","First a safe channel, then the tunnel for the data"],explHtml:"Phase 1 gives the IKE SA. Inside this channel, phase 2 agrees on networks and keys for the child SA. That is why you can have the first without the second."},{id:"q2",prompt:"Phase 1 stands, phase 2 says TS_UNACCEPTABLE. What do you compare?",options:["The clocks","The networks of both sides","The version of IKE on both sides","The shared secret"],correct:1,explanation:"TS are traffic selectors. The local network of one side must be the remote network of the other.",promptHtml:"Phase 1 stands, phase 2 says TS_UNACCEPTABLE. What do you compare?",optionsHtml:["The clocks","The networks of both sides","The version of IKE on both sides","The shared secret"],explHtml:"TS are traffic selectors. The local network of one side must be the remote network of the other."},{id:"q3",prompt:"The tunnel stands, the counter stays at 0 bytes out. What is a common reason?",options:["The other side is switched off","The shared secret is shorter than 20 characters","NAT has changed the source first","ESP needs port 80"],correct:2,explanation:"After masquerading, the packet comes from 203.0.113.2, and that is not in the traffic selectors. It goes out without the tunnel. An exception in postrouting helps.",promptHtml:"The tunnel stands, the counter stays at 0 bytes out. What is a common reason?",optionsHtml:["The other side is switched off","The shared secret is shorter than 20 characters","NAT has changed the source first","ESP needs port 80"],explHtml:"After masquerading, the packet comes from 203.0.113.2, and that is not in the traffic selectors. It goes out without the tunnel. An exception in postrouting helps."},{id:"q4",prompt:"Why is number matching better than a simple question on the phone?",options:["It is faster","The number takes the place of the password","It works without a phone","You cannot approve by habit"],correct:3,explanation:"The attacker sees the number, not you. Without it, 17 questions in the night only need one tired moment.",promptHtml:"Why is number matching better than a simple question on the phone?",optionsHtml:["It is faster","The number takes the place of the password","It works without a phone","You cannot approve by habit"],explHtml:"The attacker sees the number, not you. Without it, 17 questions in the night only need one tired moment."},{id:"q5",prompt:"A password was stolen. You set a new one. What must you do as well?",options:["End the sessions that are already open","Nothing, the thief is out","Delete the log","Change the name of the user in all systems"],correct:0,explanation:"A session lives on its own. Whoever is inside stays inside until it ends.",promptHtml:"A password was stolen. You set a new one. What must you do as well?",optionsHtml:["End the sessions that are already open","Nothing, the thief is out","Delete the log","Change the name of the user in all systems"],explHtml:"A session lives on its own. Whoever is inside stays inside until it ends."}],groups:[{title:"Phase 1",checks:["silence","noprop","phase1","secret"]},{title:"Phase 2",checks:["phase2","nets","nat","wire","auto","limit"]},{title:"People from outside",checks:["twice","throw","tired","policy"]}],walk:`<ol>
<li><code>remote_addrs = 203.0.113.130</code>, <code>sudo swanctl --load-all</code>, and initiate again.</li>
<li><code>NO_PROPOSAL_CHOSEN</code>.</li>
<li><code>proposals = aes256-sha256-ecp256</code>.</li>
<li>The secret has a zero: <code>Pier-7-Foghorn-0418</code>.</li>
<li><code>TS_UNACCEPTABLE</code>.</li>
<li><code>remote_ts = 10.30.0.0/24</code>.</li>
<li><code>sudo nft insert rule ip nat postrouting ip daddr 10.30.0.0/24 accept</code>.</li>
<li>tcpdump shows <code>ESP(spi=0x...)</code>.</li>
<li><code>start_action = trap</code>, and <code>sudo swanctl --load-all</code>.</li>
<li>In the chain <code>forward</code>: known connections, then port 80 of <code>files01</code> for the depot, then drop the rest from <code>10.30.0.0/24</code>.</li>
<li>Two sessions of <code>lily</code>, from two continents.</li>
<li><code>Sessions</code>: End. <code>Users</code>: Reset password, and a second factor.</li>
<li><code>tyler</code>: 17 times denied, then approved.</li>
<li><code>Policy</code>: everybody, number matching, lock after 5 or 10 attempts. And a new password for <code>tyler</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The two phases of IPsec, and what belongs to each of them</li>
<li>To read the log and to find the wrong line in a configuration</li>
<li>Why NAT and IPsec disturb each other</li>
<li>How people from outside come in, and how strangers try the same</li>
<li>What makes a second factor strong or weak</li>
</ul>
<h2 id="s-two-sites-one-network">Two sites, one network</h2>
<p><strong>IPsec</strong> is the classic among the VPNs. Almost every firewall in the world speaks it, whatever its maker. So it is the usual choice when two companies, or two sites with different devices, want a tunnel.</p>
<p>It has more parts than WireGuard:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><strong>IKE</strong></td>
<td>the conversation in which both sides prove who they are and agree on keys. UDP port 500. From the second message on, strongSwan uses 4500, and it must use it when NAT is in between</td>
</tr>
<tr>
<td><strong>ESP</strong></td>
<td>the encrypted packets themselves. A protocol of its own, number 50, without ports</td>
</tr>
<tr>
<td><strong>SA</strong>, security association</td>
<td>the result of an agreement: these partners, these keys, these networks</td>
</tr>
</tbody></table></div>
<p>The firewall between them must allow all three: UDP 500, UDP 4500 and ESP.</p>
<h2 id="s-two-phases">Two phases</h2>
<p><strong>Phase 1</strong> builds the <strong>IKE SA</strong>, a safe channel for the conversation:</p>
<ol>
<li>Which methods do we use? This is the <strong>proposal</strong>, for example <code>aes256-sha256-ecp256</code>: encryption, check sum, key exchange.</li>
<li>Who are you? Both sides prove it with a shared secret (<strong>PSK</strong>) or with certificates. Each has a name, its <strong>id</strong>.</li>
</ol>
<p><strong>Phase 2</strong> builds the <strong>child SA</strong>, the tunnel for the data:</p>
<ol start="3">
<li>Which networks may talk? These are the <strong>traffic selectors</strong>, TS.</li>
<li>Which methods for ESP?</li>
</ol>
<p>On both sides, everything must fit. The local network here is the remote network there.</p>
<p>The words phase 1 and phase 2 come from the older IKEv1. <strong>IKEv2</strong>, which is used here, calls the results IKE SA and child SA. In its log, the first phase is <code>IKE_SA_INIT</code> and <code>IKE_AUTH</code>. A child SA that comes later is <code>CREATE_CHILD_SA</code>.</p>
<p><strong>strongSwan</strong> is a free IPsec program for Linux. Its file <code>/etc/swanctl/swanctl.conf</code>:</p>
<pre><code>connections {
    depot {
        version = 2                          IKEv2
        local_addrs = 203.0.113.2            our address outside
        remote_addrs = 203.0.113.130         theirs
        proposals = aes256-sha256-ecp256     phase 1
        local {  auth = psk  id = office.harbourline.lab  }
        remote { auth = psk  id = depot.harbourline.lab  }
        children {
            net {
                local_ts = 10.20.4.0/24      our network
                remote_ts = 10.30.0.0/24     their network
                esp_proposals = aes256-sha256     phase 2
                start_action = trap
            }
        }
    }
}
secrets {
    ike-depot {
        id = depot.harbourline.lab           whose secret it is
        secret = &quot;the shared secret&quot;
    }
}
</code></pre>
<h2 id="s-reading-the-log">Reading the log</h2>
<pre><code>sudo swanctl --load-all                       read the file again
sudo swanctl --initiate --child net           build the tunnel, and show the log
sudo swanctl --list-sas                       what stands?
sudo journalctl -u strongswan                 the log of the program
</code></pre>
<p>The place where the log stops tells you where to look:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>The log says</th>
<th>Phase</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td><code>retransmit 1 of request with message ID 0</code></td>
<td>before 1</td>
<td>address, firewall, is the other side on?</td>
</tr>
<tr>
<td><code>NO_PROPOSAL_CHOSEN</code>, nothing established</td>
<td>1</td>
<td><code>proposals</code>, version, or the other side does not expect your address</td>
</tr>
<tr>
<td><code>AUTHENTICATION_FAILED</code></td>
<td>1</td>
<td>secret, ids</td>
</tr>
<tr>
<td><code>IKE_SA established</code>, then <code>TS_UNACCEPTABLE</code></td>
<td>2</td>
<td><code>local_ts</code>, <code>remote_ts</code></td>
</tr>
<tr>
<td><code>IKE_SA established</code>, then <code>NO_PROPOSAL_CHOSEN</code></td>
<td>2</td>
<td><code>esp_proposals</code></td>
</tr>
<tr>
<td><code>CHILD_SA established</code>, but no data</td>
<td>after</td>
<td>routes, NAT, firewall rules</td>
</tr>
</tbody></table></div>
<p>The side that is <strong>asked</strong> writes more about the reason than the side that asks. For security, it does not tell the other one much. So call your partner and read both logs together.</p>
<h2 id="s-nat-in-the-way">NAT in the way</h2>
<p>Most site firewalls translate everything that goes out: masquerading. On Linux, this happens <strong>before</strong> IPsec looks at the packet. The source is then <code>203.0.113.2</code>, and this address is not in the traffic selectors. The packet leaves in clear text, on a way that leads nowhere.</p>
<p>The exception must stand above the rule for NAT:</p>
<pre><code>sudo nft insert rule ip nat postrouting ip daddr 10.30.0.0/24 accept
</code></pre>
<p>In the end, look at the counters of <code>--list-sas</code>. <code>out</code> counts and <code>in</code> stays at 0: the other side does not answer, or its answers do not come into the tunnel.</p>
<p><code>start_action</code> says when a tunnel begins: <code>none</code> by hand, <code>start</code> at once, <code>trap</code> with the first packet that needs it.</p>
<p>A tunnel connects networks, it does not check them. The rules in <code>forward</code> still decide who may do what.</p>
<h2 id="s-people-from-outside">People from outside</h2>
<p>For a single person at home, companies use WireGuard, IPsec, or a VPN over TLS on port 443. In front of it stands a <strong>portal</strong> where people sign in. It is open to the whole internet, so it is one of the favourite places for attacks:</p>
<ul>
<li><strong>Stolen passwords</strong>: a person has used the same password on another page.</li>
<li><strong>Password spraying</strong>: a few common passwords for many users, so that no account is locked.</li>
<li><strong>MFA fatigue</strong>: the attacker has the password already. He sends one question after the other to the phone, at night, until somebody presses &quot;Yes&quot;.</li>
</ul>
<p>What helps:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Measure</th>
<th>Against</th>
</tr>
</thead>
<tbody><tr>
<td>a second factor (<strong>MFA</strong>) for everybody, without exception</td>
<td>stolen passwords</td>
</tr>
<tr>
<td><strong>number matching</strong>: you type the number that the sign-in shows</td>
<td>MFA fatigue</td>
</tr>
<tr>
<td><strong>security keys</strong></td>
<td>also against false sign-in pages</td>
</tr>
<tr>
<td>locking after wrong attempts</td>
<td>guessing</td>
</tr>
<tr>
<td>looking at place and time</td>
<td>all of them: nobody can be in two cities within twenty minutes</td>
</tr>
</tbody></table></div>
<p>If an account has been taken over: end its <strong>sessions</strong>, set a new password, look at what it did, and only then ask how it happened. Do not blame the person. Whoever is afraid will not call you next time.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc7296" target="_blank" rel="noopener noreferrer">RFC 7296: Internet Key Exchange Protocol Version 2</a></li>
<li><a href="https://docs.strongswan.org/docs/5.9/swanctl/swanctlConf.html" target="_blank" rel="noopener noreferrer">strongSwan documentation: swanctl.conf</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/77/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-77: Guide to IPsec VPNs</a></li>
<li><a href="https://attack.mitre.org/techniques/T1621/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1621: Multi-Factor Authentication Request Generation</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"13-forward-proxy",title:"Forward proxies",summary:"The office goes to the web through one door, and at this door somebody writes a list. Set up the access rules of a Squid proxy, ask for names, close a secret tunnel, and find a machine that calls home.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["proxy","squid","acl","connect","http_proxy","access.log","web filter","authentication"],objectives:["Explain what a forward proxy sees with http and with https","Write access rules for Squid and test them","Ask for user names","Block categories without holes","Make sure that nobody goes around the proxy","Read access.log"],standards:{nist:["SP 800-41","SP 800-44"],cis:["Control 9","Control 13"],mitre_attack:["T1071.001","T1090","T1572","T1048","M1021","M1031"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","proxy01","fw1","guest1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"One door to the web",body:"Lily: from now on, the office uses the web through proxy01. Martin has installed it, and Jason has already changed something. The wishes are in ~/wishes.txt.",icon:"squidp"},files:[{path:"/home/learner/wishes.txt",content:`The proxy of Harbourline
========================
proxy01     10.20.8.8, port 3128

1. Only the office may use it: 10.20.4.0/24. Guests may not
2. No Streamfin and no Chatterly during work (streamfin.example, chatterly.example)
3. Streamfin is allowed at lunch: Monday to Friday, 12:00 to 13:00
4. Tunnels only to port 443
5. We want to see names in the log, not only addresses
6. Nobody goes around the proxy
`}],squidlogs:[{path:"/home/learner/depot.log",lines:[{src:"10.20.9.22",user:"paige",to:"GET http://www.example/news/%N",n:60,bytes:42e3,every:420,start:"07:50"},{src:"10.20.9.23",user:"lily",to:"CONNECT tidebox.example:443",n:26,bytes:26e5,every:900,start:"08:30",ip:"198.51.100.30"},{src:"10.20.9.24",user:"tyler",to:"CONNECT www.streamfin.example:443",n:48,bytes:38e6,every:240,start:"11:10",ip:"198.51.100.50"},{src:"10.20.9.25",user:"owen",to:"GET http://parts.example/list?p=%N",n:44,bytes:88e3,every:500,start:"08:05",ip:"198.51.100.33"},{src:"10.20.9.26",user:"jason",to:"CONNECT home.example:22",n:4,bytes:3400,every:4e3,start:"09:10",code:"TCP_DENIED/403"},{src:"10.20.9.27",user:"mary",to:"CONNECT bank.example:443",n:6,bytes:74e3,every:3600,start:"09:00",ip:"198.51.100.70"},{src:"10.20.9.41",to:"CONNECT status-sync.example:443",n:280,bytes:1184,every:300,exact:!0,start:"00:02",ip:"198.51.100.201"}]}],net:{me:"pc1",title:"The way to the web",about:"The proxy stands with the servers. fw1 connects the office, the guests, the servers and the internet.",lock:!0,ports:!0,protocols:!0,notes:[{at:[20,20],w:200,h:130,text:"office",tone:0},{at:[20,330],w:200,h:110,text:"guests",tone:3},{at:[240,330],w:330,h:130,text:"servers",tone:2}],devices:{pc1:{type:"pc",at:[70,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer in the office",hosts:{web01:"10.20.8.20",proxy01:"10.20.8.8","www.example":"198.51.100.10","bank.example":"198.51.100.70","streamfin.example":"198.51.100.50","www.streamfin.example":"198.51.100.50","chatterly.example":"198.51.100.60","notstreamfin.example":"198.51.100.51","home.example":"198.51.100.77"}},guest1:{type:"laptop",at:[70,390],ip:"10.20.30.15/24",gw:"10.20.30.1",info:"A guest in the waiting room",hosts:{web01:"10.20.8.20",proxy01:"10.20.8.8","www.example":"198.51.100.10","bank.example":"198.51.100.70","streamfin.example":"198.51.100.50","www.streamfin.example":"198.51.100.50","chatterly.example":"198.51.100.60","notstreamfin.example":"198.51.100.51","home.example":"198.51.100.77"}},fw1:{type:"firewall",os:"linux",at:[330,180],info:"The firewall. At the moment, it lets everybody out",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"10.20.8.1/24"},eth3:{ip:"10.20.30.1/24"}},gw:"203.0.113.1",services:{ssh:{run:"sshd"}},nf:{nft:`table ip filter {
	chain forward {
		type filter hook forward priority filter; policy accept;
		ct state established,related accept
	}
}
table ip nat {
	chain postrouting {
		type nat hook postrouting priority srcnat;
		oifname "eth1" masquerade
	}
}
`}},sw2:{type:"switch",at:[330,370]},proxy01:{type:"server",at:[470,410],ip:"10.20.8.8/24",gw:"10.20.8.1",info:"The web proxy, with Squid",hosts:{web01:"10.20.8.20",proxy01:"10.20.8.8","www.example":"198.51.100.10","bank.example":"198.51.100.70","streamfin.example":"198.51.100.50","www.streamfin.example":"198.51.100.50","chatterly.example":"198.51.100.60","notstreamfin.example":"198.51.100.51","home.example":"198.51.100.77"},run:{squid:{}},linux:{files:[{path:"/etc/squid/squid.conf",owner:"root",content:`# proxy01, the web proxy of Harbourline
# Martin, 26 October: installed. Who may use it is not decided yet

acl SSL_ports port 443
acl Safe_ports port 80          # http
acl Safe_ports port 443         # https
acl Safe_ports port 22          # Jason, 2 November: for my tunnel
acl Safe_ports port 1025-65535  # everything high

http_access deny !Safe_ports
# Jason, 2 November: breaks my tunnel, switched off
#http_access deny CONNECT !SSL_ports

# INSERT YOUR OWN RULES HERE


http_access deny all

http_port 3128
visible_hostname proxy01.harbourline.lab
coredump_dir /var/spool/squid
`},{path:"/etc/squid/users",owner:"proxy",group:"proxy",mode:"640",content:`paige:$apr1$iMXaYkZI$L..ja8TfDDv7F2l32alvw1
jason:$apr1$KvSyjii2$ocBT9f82I.rgmTfDBnFuk/
lily:$apr1$U7hHrWVg$WYtVx9XwpSvmIdsc0wddf0
tyler:$apr1$Va6jC30O$EnZZZWzFd9UV2K3Z1R3T80
`}]}},web01:{type:"server",at:[290,430],ip:"10.20.8.20/24",gw:"10.20.8.1",info:"The intranet",services:{http:{body:`Intranet of Harbourline. You come from %IP%
`}}},isp:{type:"internet",at:[520,180],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the web
`,paths:{"/":`Hello from the web
`,"/news":`The news of the day
`}},https:{body:`Hello from the web
`}}},"198.51.100.70":{name:"bank.example",ms:22,services:{https:{paths:{"/":`Bank
`,"/accounts/4711":`Account 4711
`}}}},"198.51.100.50":{name:"streamfin.example",ms:20,services:{http:{body:`Films
`},https:{body:`Films
`}}},"198.51.100.51":{name:"notstreamfin.example",ms:20,services:{http:{body:`A blog about fish
`}}},"198.51.100.60":{name:"chatterly.example",ms:20,services:{http:{body:`Chat
`},https:{body:`Chat
`}}},"198.51.100.77":{name:"home.example",ms:31,services:{ssh:!0}}}}},cables:["pc1 fw1:eth0","guest1 fw1:eth3","sw2 fw1:eth2","proxy01 sw2","web01 sw2","fw1:eth1 isp:eth0"]}},checks:[{id:"try",title:"Ask the proxy for a page: `curl -x http://proxy01:3128 http://www.example/`. Does it want you?",type:"simulated_state",condition:"squidlogLike(proxy01, /10\\.20\\.4\\.21 TCP_DENIED\\/403 .* GET http:\\/\\/www\\.example\\//)",see:{t:"A friend who goes shopping for you",id:"s-a-friend-who-goes-shopping-for-you"},near:[{k:"if",cond:"typed(/^curl +http/)",html:"Without <code>-x</code> you go directly. That works too, and later you will close this way."},{k:"if",cond:"curl-failed ~ /1080/",html:"curl has tried port 1080, because no port was given. Write <code>proxy01:3128</code>."}],hints:["The form is <code>curl -x http://PROXY:PORT ADDRESS</code>.","<code>curl -x http://proxy01:3128 http://www.example/</code>"],learnHtml:"With <code>-x</code>, curl does not go to the web server. It asks the proxy to fetch the page. Try it and read the answer.",answer:{cmds:["curl -x http://proxy01:3128 http://www.example/"]},titleHtml:"Ask the proxy for a page: <code>curl -x http://proxy01:3128 http://www.example/</code>. Does it want you?"},{id:"code",title:"In the window `proxy01`, read the last line of `/var/log/squid/access.log`. Which **result** stands in the fourth column?",type:"answer_submitted",prompt:"Result and code",accept:["tcp_denied/403","tcp_denied"],see:{t:"Reading access.log",id:"s-reading-access-log"},near:[{k:"ans",v:"403",html:"This is the HTTP code. The result stands in front of it, in the same column."},{k:"ans",v:"get",html:"This is the method, in column 6."}],hints:["In the window <code>proxy01</code>: <code>sudo tail -n 1 /var/log/squid/access.log</code>.","The columns are separated by spaces: time, duration, client, result.","It is <strong>TCP_DENIED/403</strong>"],learnHtml:"Everything that passes the proxy leaves a line, also what is forbidden. Go to the server and read it.",answer:{v:"tcp_denied/403"},titleHtml:"In the window <code>proxy01</code>, read the last line of <code>/var/log/squid/access.log</code>. Which <strong>result</strong> stands in the fourth column?"},{id:"office",title:"Open `/etc/squid/squid.conf`. Allow the network of the office, `10.20.4.0/24`, and nobody else. Load the file, and try again",type:"simulated_state",condition:"squid(proxy01, src=10.20.4.21 url=http://www.example/, allow) && squid(proxy01, src=10.20.4.99 url=http://www.example/, allow) && squid(proxy01, src=10.20.30.15 url=http://www.example/, deny) && squidlogLike(proxy01, /10\\.20\\.4\\.21 TCP_MISS\\/200/)",see:{t:"Access rules",id:"s-access-rules"},near:[{k:"if",cond:"squid-parse == bad",html:"The file has a mistake. Read the line that begins with <code>FATAL: Bungled</code>. The old rules are still running."},{k:"if",cond:"squid(proxy01, src=10.20.30.15 url=http://www.example/, allow)",html:"Now the guests can use it, too. The list should contain only <code>10.20.4.0/24</code>."},{k:"if",cond:"squid(proxy01, src=10.20.4.21 url=http://www.example/, allow)",html:"The rule is right. Fetch the page once more from <code>pc1</code>."},{k:"if",cond:"fileLike(proxy01:/etc/squid/squid.conf, /allow office/) && squid(proxy01, src=10.20.4.21 url=http://www.example/, deny)",html:"The file is changed, but the running proxy does not know it, or your line stands below <code>deny all</code>. <code>sudo squid -k reconfigure</code>"}],hints:["<code>sudo nano /etc/squid/squid.conf</code>, and there two lines: an <code>acl</code> of the type <code>src</code>, and a line <code>http_access allow</code>.","<code>acl office src 10.20.4.0/24</code> and <code>http_access allow office</code>, both above <code>http_access deny all</code>.","Then <code>sudo squid -k parse</code>, <code>sudo squid -k reconfigure</code>, and on <code>pc1</code> the curl again"],learnHtml:"At the moment, only one line counts: <code>http_access deny all</code>. Put your lines above it. First give the office a name, then allow it.",answer:{cmds:["[proxy01] sudo sed -i 's|^# INSERT YOUR OWN RULES HERE|&\\nacl office src 10.20.4.0/24\\nhttp_access allow office|' /etc/squid/squid.conf","[proxy01] sudo squid -k parse 2>&1 | tail -n 3","[proxy01] sudo squid -k reconfigure","curl -x http://proxy01:3128 http://www.example/"]},titleHtml:"Open <code>/etc/squid/squid.conf</code>. Allow the network of the office, <code>10.20.4.0/24</code>, and nobody else. Load the file, and try again"},{id:"face",title:"The intranet says who you are. Compare `curl http://web01/` with `curl -x http://proxy01:3128 http://web01/`. From which **address** do you come the second time?",type:"answer_submitted",prompt:"IP address",accept:["10.20.8.8"],see:{t:"A friend who goes shopping for you",id:"s-a-friend-who-goes-shopping-for-you"},near:[{k:"ans",v:"10.20.4.21",html:"That is the first answer, without the proxy."}],hints:["The answer of the intranet ends with an address. The first time, it is your own.","The second time, it is the address of the one who has really knocked.","You come from <strong>10.20.8.8</strong>, the proxy"],learnHtml:"A web server writes down who visits it. Look at yourself from its side, once directly and once through the proxy.",answer:{v:"10.20.8.8"},titleHtml:"The intranet says who you are. Compare <code>curl http://web01/</code> with <code>curl -x http://proxy01:3128 http://web01/</code>. From which <strong>address</strong> do you come the second time?"},{id:"block",title:"Block Streamfin and Chatterly with **all** their subdomains. Write the domains into `/etc/squid/blocked.txt`. Other sites must not suffer, for example `notstreamfin.example`",type:"simulated_state",condition:"squid(proxy01, src=10.20.4.21 url=http://streamfin.example/ user=paige at=09:00, deny) && squid(proxy01, src=10.20.4.21 url=http://www.streamfin.example/ user=paige at=09:00, deny) && squid(proxy01, src=10.20.4.21 url=connect:www.streamfin.example:443 user=paige at=09:00, deny) && squid(proxy01, src=10.20.4.21 url=http://chatterly.example/ user=paige, deny) && squid(proxy01, src=10.20.4.21 url=http://m.chatterly.example/ user=paige, deny) && squid(proxy01, src=10.20.4.21 url=http://notstreamfin.example/ user=paige, allow) && squid(proxy01, src=10.20.4.21 url=http://www.example/ user=paige, allow)",see:{t:"Access rules",id:"s-access-rules"},near:[{k:"if",cond:"fileLike(proxy01:/etc/squid/blocked.txt, /^streamfin\\.example[^]*^\\.streamfin|^\\.streamfin[^]*^streamfin\\.example/m)",html:"Both <code>streamfin.example</code> and <code>.streamfin.example</code> stand in the list. Squid refuses that. Keep only the form with the dot. <code>sudo squid -k parse</code> shows the error."},{k:"if",cond:"squid(proxy01, src=10.20.4.21 url=http://streamfin.example/ user=paige at=09:00, deny) && squid(proxy01, src=10.20.4.21 url=http://www.streamfin.example/ user=paige at=09:00, allow)",html:"<code>streamfin.example</code> is blocked, <code>www.streamfin.example</code> is not. Write a dot in front: <code>.streamfin.example</code>."},{k:"if",cond:"squid(proxy01, src=10.20.4.21 url=http://notstreamfin.example/ user=paige, deny)",html:"You also block <code>notstreamfin.example</code>, a blog about fish. Use <code>dstdomain</code> and not a pattern."},{k:"if",cond:"fileLike(proxy01:/etc/squid/squid.conf, /deny blocked/) && squid(proxy01, src=10.20.4.21 url=http://streamfin.example/ user=paige at=09:00, allow)",html:"The line is there, but something above it already allows everything. Or the proxy has not loaded the file."}],hints:["A dot in front of the domain means: and everything below it. One domain on each line.","In the configuration: <code>acl blocked dstdomain &quot;/etc/squid/blocked.txt&quot;</code>, with the quotes.","<code>http_access deny blocked</code> must stand <strong>above</strong> <code>http_access allow office</code>. Then <code>sudo squid -k reconfigure</code>"],learnHtml:"The list goes into a file of its own, so that Lily can change it without touching the configuration. Think about <code>www.streamfin.example</code>, and about the order of the lines.",answer:{cmds:["[proxy01] printf '.streamfin.example\\n.chatterly.example\\n' | sudo tee /etc/squid/blocked.txt",`[proxy01] sudo sed -i 's|^http_access allow office|acl blocked dstdomain "/etc/squid/blocked.txt"\\nhttp_access deny blocked\\n&|' /etc/squid/squid.conf`,"[proxy01] sudo squid -k reconfigure"]},titleHtml:"Block Streamfin and Chatterly with <strong>all</strong> their subdomains. Write the domains into <code>/etc/squid/blocked.txt</code>. Other sites must not suffer, for example <code>notstreamfin.example</code>"},{id:"https",title:"Fetch `https://bank.example/accounts/4711` through the proxy, and look for it in the log. The path is not there! Which **method** has your curl used for the proxy?",type:"answer_submitted",prompt:"Method in capital letters",accept:["connect"],see:{t:"What it sees",id:"s-what-it-sees"},near:[{k:"ans",v:"get",html:"This is what curl says to the bank, inside the tunnel. What has it said to the proxy?"},{k:"ans",v:"tcp_tunnel",html:"This is the result, column 4. The method is in column 6."}],hints:["First <code>curl -x http://proxy01:3128 https://bank.example/accounts/4711</code>, then the last line of the log.","Column 6 is the method, column 7 the address. It says only <code>bank.example:443</code>.","It is <strong>CONNECT</strong>: please open a tunnel to this server"],learnHtml:"With http, the proxy reads the whole address. Now the same with an encrypted page.",answer:{v:"connect"},titleHtml:"Fetch <code>https://bank.example/accounts/4711</code> through the proxy, and look for it in the log. The path is not there! Which <strong>method</strong> has your curl used for the proxy?"},{id:"tunnel",title:"Through CONNECT, everything can hide. Jason has opened a way to `home.example`, port 22. Allow tunnels only to port **443** again",type:"simulated_state",condition:"squid(proxy01, src=10.20.4.21 url=connect:home.example:22 user=paige, deny) && squid(proxy01, src=10.20.4.21 url=connect:home.example:8022 user=paige, deny) && squid(proxy01, src=10.20.4.21 url=connect:bank.example:443 user=paige, allow) && squid(proxy01, src=10.20.4.21 url=http://www.example/ user=paige, allow)",see:{t:"What it sees",id:"s-what-it-sees"},near:[{k:"if",cond:"squid(proxy01, src=10.20.4.21 url=connect:bank.example:443 user=paige, deny)",html:"Now https does not work at all. The <code>!</code> in front of <code>SSL_ports</code> is important."},{k:"if",cond:"squid(proxy01, src=10.20.4.21 url=connect:home.example:22 user=paige, deny) && squid(proxy01, src=10.20.4.21 url=connect:home.example:8022 user=paige, allow)",html:"Port 22 is closed, but he can take another port. Forbid all except 443: <code>http_access deny CONNECT !SSL_ports</code>."}],hints:["Look for <code>CONNECT</code> in <code>/etc/squid/squid.conf</code>. The line begins with <code>#</code>.","<code>http_access deny CONNECT !SSL_ports</code> means: forbid tunnels to all ports that are not in the list <code>SSL_ports</code>.","Remove the <code>#</code>, then <code>sudo squid -k reconfigure</code>"],learnHtml:"A tunnel to port 22 is not a web page. Jason has switched off the line that forbids it, and left a comment. At least he was honest.",answer:{cmds:["[proxy01] sudo sed -i 's|^#http_access deny CONNECT|http_access deny CONNECT|' /etc/squid/squid.conf","[proxy01] sudo squid -k reconfigure"]},titleHtml:"Through CONNECT, everything can hide. Jason has opened a way to <code>home.example</code>, port 22. Allow tunnels only to port <strong>443</strong> again"},{id:"names",title:"Give yourself the user `ops` in `/etc/squid/users` with `htpasswd`. Then let the proxy ask for a **name and password**",type:"simulated_state",condition:"pwcheck(proxy01, /etc/squid/users, ops) && squid(proxy01, src=10.20.4.21 url=http://www.example/, auth) && squid(proxy01, src=10.20.4.21 url=http://www.example/ user=ops, allow) && squid(proxy01, src=10.20.30.15 url=http://www.example/ user=paige, deny) && squid(proxy01, src=10.20.4.21 url=connect:home.example:22 user=ops, deny)",see:{t:"Names instead of addresses",id:"s-names-instead-of-addresses"},near:[{k:"if",cond:"squid-parse == bad",html:"Read the error. <code>auth_param</code> must stand above the <code>acl</code> with <code>proxy_auth</code>."},{k:"if",cond:"squid(proxy01, src=10.20.30.15 url=http://www.example/ user=paige, allow)",html:"A guest with a password gets in. Put <code>office</code> and <code>known</code> into <strong>one</strong> line, then both must fit."},{k:"if",cond:"pwcheck(proxy01, /etc/squid/users, ops) && squid(proxy01, src=10.20.4.21 url=http://www.example/, allow)",html:"The password file is ready, but the proxy still lets everybody in without a name. Is there an old line <code>http_access allow office</code>?"},{k:"if",cond:"squid(proxy01, src=10.20.4.21 url=http://www.example/, auth) && !pwcheck(proxy01, /etc/squid/users, ops)",html:"The proxy asks for names. Yours is not in <code>/etc/squid/users</code>."}],hints:["<code>sudo htpasswd /etc/squid/users ops</code> asks for a password. Without <code>-c</code>, because <code>-c</code> would delete the others.","In the configuration: <code>auth_param basic program /usr/lib/squid/basic_ncsa_auth /etc/squid/users</code>, and below it <code>acl known proxy_auth REQUIRED</code>.","Change the allow line into <code>http_access allow office known</code>. Then <code>sudo squid -k reconfigure</code>"],learnHtml:"Behind one address, many people can sit. Put yourself on the list first, so that you do not lock yourself out. Then replace &quot;the office&quot; with &quot;the office, and only with a name&quot;.",answer:{cmds:["[proxy01] sudo htpasswd -b /etc/squid/users ops harbour-7","[proxy01] sudo sed -i 's|^http_access allow office|auth_param basic program /usr/lib/squid/basic_ncsa_auth /etc/squid/users\\nauth_param basic realm Harbourline proxy\\nacl known proxy_auth REQUIRED\\nhttp_access allow office known|' /etc/squid/squid.conf","[proxy01] sudo squid -k reconfigure"]},titleHtml:"Give yourself the user <code>ops</code> in <code>/etc/squid/users</code> with <code>htpasswd</code>. Then let the proxy ask for a <strong>name and password</strong>"},{id:"named",title:"Fetch `http://www.example/` with your name, option `-U ops:PASSWORD`. In the log there is now a name instead of `-`",type:"simulated_state",condition:"squidlogLike(proxy01, /TCP_MISS\\/200 .* ops HIER_DIRECT/)",see:{t:"Names instead of addresses",id:"s-names-instead-of-addresses"},near:[{k:"if",cond:"curl-proxy ~ /^407/",html:"407 means that name or password was missing or wrong. A new password counts after <code>sudo squid -k reconfigure</code>."}],hints:["<code>curl -x http://proxy01:3128 -U NAME:PASSWORD http://www.example/</code>","Take the password that you have given to <code>htpasswd</code>.","If you have forgotten it, set a new one: <code>sudo htpasswd /etc/squid/users ops</code>, and <code>sudo squid -k reconfigure</code>"],learnHtml:"Without a name, you get the code 407. With <code>-U</code>, curl sends name and password to the proxy. The small <code>-u</code> would be for the web server.",answer:{cmds:["curl -x http://proxy01:3128 -U ops:harbour-7 http://www.example/"]},titleHtml:"Fetch <code>http://www.example/</code> with your name, option <code>-U ops:PASSWORD</code>. In the log there is now a name instead of <code>-</code>"},{id:"lunch",title:"Streamfin is allowed at lunch: Monday to Friday, **12:00 to 13:00**. Chatterly stays blocked",type:"simulated_state",condition:"squid(proxy01, src=10.20.4.24 url=http://streamfin.example/ user=tyler at=12:30, allow) && squid(proxy01, src=10.20.4.24 url=connect:www.streamfin.example:443 user=tyler at=12:30, allow) && squid(proxy01, src=10.20.4.24 url=http://streamfin.example/ user=tyler at=15:00, deny) && squid(proxy01, src=10.20.4.24 url=http://chatterly.example/ user=tyler at=12:30, deny) && squid(proxy01, src=10.20.30.15 url=http://streamfin.example/ user=tyler at=12:30, deny) && squid(proxy01, src=10.20.4.24 url=connect:home.example:22 user=tyler at=12:30, deny)",see:{t:"Access rules",id:"s-access-rules"},near:[{k:"if",cond:"squid-parse == bad",html:"<code>ACL not found</code> means that a list is used before it is defined. Move the <code>acl</code> lines up."},{k:"if",cond:"squid(proxy01, src=10.20.4.24 url=http://chatterly.example/ user=tyler at=12:30, allow)",html:"At lunch, Chatterly is open, too. Your line needs a list that contains only Streamfin."},{k:"if",cond:"squid(proxy01, src=10.20.4.24 url=http://streamfin.example/ user=tyler at=15:00, allow)",html:"Now Streamfin is open the whole day. All lists must stand in one line, so that all of them must fit."},{k:"if",cond:"fileLike(proxy01:/etc/squid/squid.conf, /time +\\S* *12:00/) && squid(proxy01, src=10.20.4.24 url=http://streamfin.example/ user=tyler at=12:30, deny)",html:"At 12:30 it is still forbidden. Does your allow line stand above <code>http_access deny blocked</code>? Is the file loaded?"}],hints:["Two more lists: <code>acl films dstdomain .streamfin.example</code> and <code>acl lunch time MTWHF 12:00-13:00</code>.","One line that needs them all: <code>http_access allow office films lunch known</code>.","It must stand above <code>http_access deny blocked</code>, and below the lines that define <code>office</code> and <code>known</code>. Then <code>sudo squid -k reconfigure</code>"],learnHtml:"An exception from a prohibition stands above the prohibition. This line needs four things at once: office, films, lunch, a name.",answer:{cmds:["[proxy01] sudo sed -i '/^http_access deny blocked/d; /^acl blocked/d' /etc/squid/squid.conf",`[proxy01] sudo sed -i 's|^http_access allow office known|acl blocked dstdomain "/etc/squid/blocked.txt"\\nacl films dstdomain .streamfin.example\\nacl lunch time MTWHF 12:00-13:00\\nhttp_access allow office films lunch known\\nhttp_access deny blocked\\n&|' /etc/squid/squid.conf`,"[proxy01] sudo squid -k reconfigure"]},titleHtml:"Streamfin is allowed at lunch: Monday to Friday, <strong>12:00 to 13:00</strong>. Chatterly stays blocked"},{id:"around",title:"Whoever leaves out `-x` goes around all of this. On `fw1`, stop web traffic (ports 80 and 443) to the internet from everybody except `proxy01`",type:"simulated_state",condition:"noreach(pc1, 198.51.100.10, 80) && noreach(pc1, 198.51.100.10, 443) && noreach(guest1, 198.51.100.10, 80) && reach(proxy01, 198.51.100.10, 80) && reach(proxy01, 198.51.100.10, 443) && reach(pc1, web01, 80) && reach(pc1, proxy01, 3128)",see:{t:"No way around",id:"s-no-way-around"},near:[{k:"if",cond:"noreach(proxy01, 198.51.100.10, 80)",html:"Now the proxy does not get out either, and nobody has web pages. Make an exception for <code>10.20.8.8</code>."},{k:"if",cond:"noreach(pc1, web01, 80)",html:"The intranet is not reachable any more. Limit the rule to <code>oifname &quot;eth1&quot;</code>."},{k:"if",cond:"noreach(pc1, 198.51.100.10, 80) && reach(pc1, 198.51.100.10, 443)",html:"Port 80 is closed, port 443 is still open."},{k:"if",cond:"noreach(pc1, 198.51.100.10, 80) && reach(guest1, 198.51.100.10, 80)",html:"The office is stopped, but the guests still go around. The rule should hit everybody except the proxy."}],hints:["On <code>fw1</code>, table <code>ip filter</code>, chain <code>forward</code>. The card to the internet is <code>eth1</code>.","You want to drop what does <strong>not</strong> come from <code>10.20.8.8</code>: <code>ip saddr != 10.20.8.8</code>.","<code>sudo nft add rule ip filter forward ip saddr != 10.20.8.8 oifname &quot;eth1&quot; tcp dport { 80, 443 } drop</code>"],learnHtml:"All this work is worth nothing if a colleague leaves out <code>-x</code>. The firewall must send everybody to the proxy. Servers inside stay reachable.",answer:{cmds:['[fw1] sudo nft add rule ip filter forward ip saddr != 10.20.8.8 oifname "eth1" tcp dport { 80, 443 } drop']},titleHtml:"Whoever leaves out <code>-x</code> goes around all of this. On <code>fw1</code>, stop web traffic (ports 80 and 443) to the internet from everybody except <code>proxy01</code>"},{id:"env",title:"Nobody wants to type `-x` each time. Set `http_proxy` with your name and password, but reach `web01` **directly**. Test both: first `curl http://www.example/`, then `curl http://web01/`",type:"simulated_state",condition:"curl-env == www.example && curl == web01/",see:{t:"No way around",id:"s-no-way-around"},near:[{k:"if",cond:"curl-env == web01",html:"<code>web01</code> was fetched through the proxy. Set <code>no_proxy=web01</code>, and do both again."},{k:"if",cond:"curl-proxy ~ /^407/",html:"The proxy wants name and password in the variable: <code>http://ops:PASSWORD@proxy01:3128</code>."},{k:"if",cond:"typed(/^(http_proxy|no_proxy)=/)",html:"Without <code>export</code>, the variable stays in the shell, and curl does not see it."}],hints:["<code>export http_proxy=http://NAME:PASSWORD@proxy01:3128</code>","<code>export no_proxy=web01</code>","Then <code>curl http://www.example/</code>, and after it <code>curl http://web01/</code>"],learnHtml:"Programs look for a few variables. Do not forget the exception, otherwise the intranet would see the proxy instead of you.",answer:{cmds:["export http_proxy=http://ops:harbour-7@proxy01:3128 https_proxy=http://ops:harbour-7@proxy01:3128 no_proxy=web01,localhost","curl http://www.example/","curl http://web01/"]},titleHtml:"Nobody wants to type <code>-x</code> each time. Set <code>http_proxy</code> with your name and password, but reach <code>web01</code> <strong>directly</strong>. Test both: first <code>curl http://www.example/</code>, then <code>curl http://web01/</code>"},{id:"most",title:"`~/depot.log` is yesterday's log of the proxy in the depot. Who has moved the most **data**?",type:"answer_submitted",prompt:"Name of the user",accept:["tyler"],see:{t:"Reading access.log",id:"s-reading-access-log"},near:[{k:"ans",v:"lily",html:"She is second. Did you sort by numbers? <code>sort -n</code>"},{k:"ans",v:"-",html:"That is no user at all. This will be interesting in the next task."}],hints:["The columns: 3 client, 5 bytes, 7 address, 8 user.","<code>awk &#39;{s[$8]+=$5} END {for (u in s) print s[u], u}&#39; ~/depot.log | sort -n</code>","The last line is <strong>tyler</strong>, with a lot of Streamfin"],learnHtml:"Nobody reads 400 lines. Let <code>awk</code> add up column 5, the bytes, for each name in column 8.",answer:{v:"tyler"},titleHtml:"<code>~/depot.log</code> is yesterday&#39;s log of the proxy in the depot. Who has moved the most <strong>data</strong>?"},{id:"beacon",title:"One machine in this log has no user, and calls the same server the whole day and night, always with the same number of bytes. Which **address** does it have?",type:"answer_submitted",prompt:"IP address",accept:["10.20.9.41"],see:{t:"Reading access.log",id:"s-reading-access-log"},near:[{k:"ans",v:"status-sync.example",html:"This is the server on the other side. Which machine calls it?"},{k:"ans",v:"198.51.100.201",html:"This is the address of the server. The client is in column 3."}],hints:["Column 8 is <code>-</code> when nobody has signed in: <code>awk &#39;$8 == &quot;-&quot;&#39; ~/depot.log | head</code>.","Look at the time in column 1: exactly 300 seconds from line to line. The size is always 1184 bytes.","It is <strong>10.20.9.41</strong>. This machine needs a visit, and until then a place on the list of blocked addresses"],learnHtml:"A person sleeps, has lunch, and reads different pages. A program does not. Look at the lines without a name.",answer:{v:"10.20.9.41"},titleHtml:"One machine in this log has no user, and calls the same server the whole day and night, always with the same number of bytes. Which <strong>address</strong> does it have?"}],flags:[],quiz:[{id:"q1",prompt:"You open an https page through a proxy without TLS inspection. What stands in its log?",options:["The whole address, with path and parameters","The page, but no passwords","The server, the port and the amount of data","Nothing, because it is encrypted"],correct:2,explanation:"The browser asks for a tunnel: CONNECT bank.example:443. After that, only encrypted bytes pass.",promptHtml:"You open an https page through a proxy without TLS inspection. What stands in its log?",optionsHtml:["The whole address, with path and parameters","The page, but no passwords","The server, the port and the amount of data","Nothing, because it is encrypted"],explHtml:"The browser asks for a tunnel: CONNECT bank.example:443. After that, only encrypted bytes pass."},{id:"q2",prompt:"In squid.conf, `http_access allow office` stands above `http_access deny blocked`. What happens?",options:["Squid does not start","The pages are blocked, because deny is stronger","The office reaches the blocked pages","Squid sorts the lines by itself"],correct:2,explanation:"The first line that fits decides. For the office, that is always the allow. The deny must stand above it.",promptHtml:"In squid.conf, <code>http_access allow office</code> stands above <code>http_access deny blocked</code>. What happens?",optionsHtml:["Squid does not start","The pages are blocked, because deny is stronger","The office reaches the blocked pages","Squid sorts the lines by itself"],explHtml:"The first line that fits decides. For the office, that is always the allow. The deny must stand above it."},{id:"q3",prompt:"Several access lists stand in **one** http_access line. When does the line fit?",options:["When at least one of them fits","When all of them fit","When the last one fits","When more than half of them fit"],correct:1,explanation:"In one line, the lists are joined with AND. For OR, write several lines, or several values in one list.",promptHtml:"Several access lists stand in <strong>one</strong> http_access line. When does the line fit?",optionsHtml:["When at least one of them fits","When all of them fit","When the last one fits","When more than half of them fit"],explHtml:"In one line, the lists are joined with AND. For OR, write several lines, or several values in one list."},{id:"q4",prompt:"Which entry in a dstdomain list also blocks www.streamfin.example?",options:["streamfin","*streamfin*",".streamfin.example","https://streamfin.example/"],correct:2,explanation:"The dot at the beginning means: this domain and everything below it. Without the dot, only the bare name is meant.",promptHtml:'Which entry in a dstdomain list also blocks <a href="http://www.streamfin.example" target="_blank" rel="noopener noreferrer">www.streamfin.example</a>?',optionsHtml:["streamfin","<em>streamfin</em>",".streamfin.example",'<a href="https://streamfin.example/" target="_blank" rel="noopener noreferrer">https://streamfin.example/</a>'],explHtml:"The dot at the beginning means: this domain and everything below it. Without the dot, only the bare name is meant."},{id:"q5",prompt:"Why does a proxy need help from the firewall?",options:["Because proxies work only with NAT","Because Squid cannot open connections itself","Because the firewall knows the passwords","Because otherwise people can go around it"],correct:3,explanation:"A proxy only sees who asks it. If the direct way stays open, malware and clever colleagues take the direct way.",promptHtml:"Why does a proxy need help from the firewall?",optionsHtml:["Because proxies work only with NAT","Because Squid cannot open connections itself","Because the firewall knows the passwords","Because otherwise people can go around it"],explHtml:"A proxy only sees who asks it. If the direct way stays open, malware and clever colleagues take the direct way."}],groups:[{title:"At the door",checks:["try","code","office","face"]},{title:"What is forbidden",checks:["block","https","tunnel"]},{title:"Names and times",checks:["names","named","lunch"]},{title:"The rest of the house",checks:["around","env","most","beacon"]}],walk:`<ol>
<li><code>curl -x http://proxy01:3128 http://www.example/</code>: Access Denied.</li>
<li>On <code>proxy01</code>: <code>sudo tail -n 1 /var/log/squid/access.log</code>: <code>TCP_DENIED/403</code>.</li>
<li>Above <code>http_access deny all</code>: <code>acl office src 10.20.4.0/24</code> and <code>http_access allow office</code>. Then <code>sudo squid -k reconfigure</code>.</li>
<li>Through the proxy you come from <code>10.20.8.8</code>.</li>
<li><code>/etc/squid/blocked.txt</code> with <code>.streamfin.example</code> and <code>.chatterly.example</code>, an acl <code>dstdomain</code>, and <code>http_access deny blocked</code> above the allow.</li>
<li>The method is <code>CONNECT</code>.</li>
<li>Take the <code>#</code> away in front of <code>http_access deny CONNECT !SSL_ports</code>.</li>
<li><code>sudo htpasswd -b /etc/squid/users ops PASSWORD</code>, the <code>auth_param</code> lines, <code>acl known proxy_auth REQUIRED</code>, and <code>http_access allow office known</code>.</li>
<li><code>curl -x http://proxy01:3128 -U ops:PASSWORD http://www.example/</code>.</li>
<li><code>acl films dstdomain .streamfin.example</code>, <code>acl lunch time MTWHF 12:00-13:00</code>, and above the deny: <code>http_access allow office films lunch known</code>.</li>
<li>On <code>fw1</code>: <code>sudo nft add rule ip filter forward ip saddr != 10.20.8.8 oifname &quot;eth1&quot; tcp dport { 80, 443 } drop</code>.</li>
<li><code>export http_proxy=http://ops:PASSWORD@proxy01:3128 no_proxy=web01</code>.</li>
<li>Add up column 5 for each user: <code>tyler</code>.</li>
<li>Lines with <code>-</code> as the user: <code>10.20.9.41</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a proxy does, and in whose name</li>
<li>What it sees with http, and what is left with https</li>
<li>To write access rules for Squid</li>
<li>To ask for names, and to block domains without holes</li>
<li>To close the way around the proxy, and to read its log</li>
</ul>
<h2 id="s-a-friend-who-goes-shopping-for-you">A friend who goes shopping for you</h2>
<p>A <strong>proxy</strong> is a program that fetches something for somebody else. You do not ask the web server. You ask the proxy, the proxy asks the web server, and brings you the answer.</p>
<pre><code>pc1  --- &quot;GET http://www.example/&quot; ---&gt;  proxy01  --- &quot;GET /&quot; ---&gt;  www.example
10.20.4.21                               10.20.8.8
</code></pre>
<p>For the web server, the visitor is the proxy. This kind is called a <strong>forward proxy</strong>: it stands on the side of the people who ask. The other kind, the <strong>reverse proxy</strong>, stands in front of a server. That is the next lab.</p>
<p>What is it good for?</p>
<ul>
<li><strong>Control</strong>: who may go where?</li>
<li><strong>A list</strong>: who has been where, and when?</li>
<li><strong>Speed</strong>: a page that many people want is fetched once and kept (<strong>cache</strong>). With https, this has become rare.</li>
<li><strong>Protection</strong>: no computer of the office talks to the internet directly.</li>
</ul>
<p><strong>Squid</strong> is the best-known free proxy. It listens on port <strong>3128</strong>. To try it:</p>
<pre><code>curl -x http://proxy01:3128 http://www.example/
</code></pre>
<h2 id="s-what-it-sees">What it sees</h2>
<p>With <strong>http</strong>, everything: the whole address, the page, forms, passwords.</p>
<p>With <strong>https</strong>, the browser asks for a tunnel, with the method <strong>CONNECT</strong>:</p>
<pre><code>CONNECT bank.example:443 HTTP/1.1
</code></pre>
<p>The proxy opens a connection to this server and passes on the bytes. It sees the name, the port, the time and the amount. It does not see the path and the page. For more, it would have to open the encryption, as in lab 9.</p>
<p>CONNECT carries anything, not only https. A colleague can build an SSH tunnel to his home through it, and malware can do the same. So allow CONNECT only to port 443, and look at long tunnels in the log.</p>
<h2 id="s-access-rules">Access rules</h2>
<p>In <code>/etc/squid/squid.conf</code>, two words do most of the work. <strong>acl</strong> gives a name to a list. <strong>http_access</strong> uses it.</p>
<pre><code>acl office src 10.20.4.0/24
acl blocked dstdomain &quot;/etc/squid/blocked.txt&quot;

http_access deny blocked
http_access allow office
http_access deny all
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Type of acl</th>
<th>Compares</th>
</tr>
</thead>
<tbody><tr>
<td><code>src</code></td>
<td>the address of the client</td>
</tr>
<tr>
<td><code>dstdomain</code></td>
<td>the name of the server. <code>.x.example</code> with a dot means x.example <strong>and</strong> everything below it. Write only the form with the dot. Both forms in one list are an error, and Squid does not start</td>
</tr>
<tr>
<td><code>port</code></td>
<td>the port of the server</td>
</tr>
<tr>
<td><code>method</code></td>
<td>GET, POST, CONNECT</td>
</tr>
<tr>
<td><code>time</code></td>
<td>days and hours: <code>MTWHF 08:00-17:00</code>. H is Thursday, S is Sunday, A is Saturday</td>
</tr>
<tr>
<td><code>proxy_auth</code></td>
<td>the name of the user</td>
</tr>
<tr>
<td><code>url_regex</code></td>
<td>a pattern in the whole address. Easy to get wrong</td>
</tr>
</tbody></table></div>
<p>Three rules to remember:</p>
<ol>
<li>The lines are read <strong>from top to bottom</strong>, and the first one that fits decides.</li>
<li>Several lists in <strong>one line</strong> mean AND. <code>!</code> in front of a name means NOT.</li>
<li>Several values in one list mean OR.</li>
</ol>
<p>If no line fits, Squid does the opposite of the last line. So always end with <code>http_access deny all</code>, and you need not think about it.</p>
<p>Check the file before you load it. A mistake would stop the proxy for the whole company:</p>
<pre><code>sudo squid -k parse
sudo squid -k reconfigure
</code></pre>
<h2 id="s-names-instead-of-addresses">Names instead of addresses</h2>
<pre><code>auth_param basic program /usr/lib/squid/basic_ncsa_auth /etc/squid/users
auth_param basic realm Harbourline proxy
acl known proxy_auth REQUIRED
http_access allow office known
</code></pre>
<p>The file with the users is made with <code>htpasswd</code>. It stores only hashes of the passwords. Without a name, the proxy answers with <strong>407 Proxy Authentication Required</strong>, and the browser opens a window.</p>
<p>With &quot;basic&quot;, the password travels to the proxy almost in clear text. In a company with a domain, people use Kerberos instead, and nobody has to type anything.</p>
<p>The <code>auth_param</code> lines must stand above the <code>acl</code> that uses them.</p>
<h2 id="s-no-way-around">No way around</h2>
<p>A proxy sees only those who ask it. As long as the firewall lets everybody out, the direct way is open. So the firewall allows web traffic only from the proxy.</p>
<p>The programs must know about the proxy. In a company, a central setting tells the browsers. On the command line, variables do it:</p>
<pre><code>export http_proxy=http://ops:PASSWORD@proxy01:3128
export https_proxy=http://ops:PASSWORD@proxy01:3128
export no_proxy=web01,localhost
</code></pre>
<p><code>no_proxy</code> is the list of servers that you reach directly.</p>
<h2 id="s-reading-access-log">Reading access.log</h2>
<pre><code>1794989646.504  212 10.20.4.21 TCP_MISS/200 5120 GET http://www.example/ paige HIER_DIRECT/198.51.100.10 text/html
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>time in seconds since 1970. <code>date -d @1794989646</code> translates it</td>
</tr>
<tr>
<td>2</td>
<td>duration in milliseconds</td>
</tr>
<tr>
<td>3</td>
<td>client</td>
</tr>
<tr>
<td>4</td>
<td>result and HTTP code: <code>TCP_MISS</code> fetched, <code>TCP_MEM_HIT</code> from the cache, <code>TCP_TUNNEL</code> a tunnel, <code>TCP_DENIED</code> forbidden</td>
</tr>
<tr>
<td>5</td>
<td>bytes</td>
</tr>
<tr>
<td>6, 7</td>
<td>method and address</td>
</tr>
<tr>
<td>8</td>
<td>user, or <code>-</code></td>
</tr>
<tr>
<td>9</td>
<td>where the answer came from</td>
</tr>
</tbody></table></div>
<p>With <code>awk</code>, you count and add up:</p>
<pre><code>awk &#39;{s[$8] += $5} END {for (u in s) print s[u], u}&#39; access.log | sort -n
awk &#39;{n[$3 &quot; &quot; $7]++} END {for (k in n) print n[k], k}&#39; access.log | sort -n
</code></pre>
<p>People take breaks, and pages have different sizes. A program that calls home does it at fixed times and with equal sizes, also at night. This is called <strong>beaconing</strong>, and it is one of the best signs of malware in a proxy log.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://wiki.squid-cache.org/SquidFaq/SquidAcl" target="_blank" rel="noopener noreferrer">Squid: Access Controls</a></li>
<li><a href="http://www.squid-cache.org/Doc/config/acl/" target="_blank" rel="noopener noreferrer">Squid: Configuration reference, acl</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110#section-9.3.6" target="_blank" rel="noopener noreferrer">RFC 9110, section 9.3.6: CONNECT</a></li>
<li><a href="https://attack.mitre.org/techniques/T1071/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1071.001: Web Protocols</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"14-reverse-proxy",title:"Reverse proxies and load balancers",summary:"Customers see one address, but behind it work three servers, and one of them is ill. Build the front door of the company with HAProxy, share the work, keep liars and scanners out, and repair a server without anybody noticing.",track:"core",difficulty:"intermediate",estimated_minutes:70,tags:["reverse proxy","load balancer","haproxy","health check","x-forwarded-for","tls termination","waf","rate limit"],objectives:["Share requests among servers and take ill ones out","Pass on the address of the visitor without believing him","End TLS at the front door","Keep a visitor on one server","Block paths patterns and floods","Take a server out for maintenance"],standards:{rfc:["RFC 7239","RFC 9110","RFC 6585"],cwe:["CWE-348","CWE-770"],nist:["SP 800-44","SP 800-41"],mitre_attack:["T1190","T1595.002","T1499","M1050","M1037"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","lb01","out1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"One door, three servers",body:"Martin: Moorings, our customer portal, is too slow. So I have two more servers, app2 and app3. Put them behind lb01. The configuration is in /etc/haproxy/haproxy.cfg, and it is rather short.",icon:"balance"},files:[{path:"/home/learner/moorings.txt",content:`Moorings, the customer portal
=============================
address     www.harbourline.example (203.0.113.20, this is lb01)
app1        10.20.8.21 port 8000
app2        10.20.8.22 port 8000
app3        10.20.8.23 port 8000

/           says which server answers, and who the visitor is
/health     200 if everything is fine
/login      begins a session. Each server remembers only its own
/cart       needs a session
/search?q=  searches
/admin      only for the office, 10.20.0.0/16

The certificate is on lb01: /etc/haproxy/certs/www.pem
`}],halogs:[{path:"/home/learner/haproxy.log.1",lines:[{src:"203.0.113.61",get:["/","/search?q=anchor","/cart","/search?q=rope"],n:90,every:300,start:"07:30",srv:["app1","app3"]},{src:"198.51.100.140",get:["/","/cart"],n:60,every:420,start:"08:10",srv:["app3","app1"]},{src:"192.0.2.77",get:["/","/search?q=credit+union"],n:34,every:600,start:"09:00",srv:"app1"},{src:"203.0.113.61",get:["/old-price-list.pdf"],st:404,n:6,every:3e3,start:"10:00",srv:"app1"},{src:"192.0.2.201",get:["/backup%N.zip","/wp-login.php","/.env","/test%N","/db%N.sql"],st:404,n:240,every:1,start:"03:12",srv:["app1","app3"]},{src:"198.51.100.9",get:["/robots.txt","/sitemap.xml"],st:404,n:20,every:1800,start:"01:00",srv:"app3"}]}],net:{me:"pc1",title:"The front door",about:"Customers reach only lb01. Behind it are the three servers of the portal.",lock:!0,ports:!0,protocols:!0,notes:[{at:[20,20],w:190,h:130,text:"office",tone:0},{at:[250,290],w:180,h:130,text:"dmz",tone:1},{at:[20,200],w:190,h:260,text:"servers",tone:2}],devices:{pc1:{type:"pc",at:[70,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer in the office",hosts:{"www.harbourline.example":"203.0.113.20",lb01:"203.0.113.20"}},app1:{type:"server",at:[70,260],ip:"10.20.8.21/24",gw:"10.20.8.1",info:"The first server of the portal",services:{"8000":{run:"moorapp"}}},app2:{type:"server",at:[70,340],ip:"10.20.8.22/24",gw:"10.20.8.1",info:"A new server",services:{"8000":{run:"moorapp"}},app:{sick:!0}},app3:{type:"server",at:[70,420],ip:"10.20.8.23/24",gw:"10.20.8.1",info:"A new server",services:{"8000":{run:"moorapp"}}},sw2:{type:"switch",at:[190,340]},fw1:{type:"firewall",at:[340,180],info:"The firewall. From outside, only ports 80 and 443 of lb01 are open",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"},eth3:{ip:"10.20.8.1/24"}},gw:"203.0.113.1",rules:[{name:"office",from:"10.20.4.0/24",action:"allow"},{name:"lb-to-app",from:"203.0.113.20",to:"10.20.8.0/24",proto:"tcp",port:8e3,action:"allow"},{name:"web",to:"203.0.113.20",proto:"tcp",port:80,action:"allow"},{name:"webs",to:"203.0.113.20",proto:"tcp",port:443,action:"allow"}]},lb01:{type:"server",at:[340,360],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The front door. HAProxy runs here",run:{haproxy:{}},linux:{files:[{path:"/etc/haproxy/haproxy.cfg",owner:"root",content:`global
    log /dev/log local0
    user haproxy
    group haproxy
    daemon

defaults
    log global
    mode http
    option httplog
    timeout connect 3s
    timeout client 30s
    timeout server 30s

frontend web
    bind :80
    default_backend app

backend app
    balance roundrobin
    server app1 10.20.8.21:8000
`},{path:"/etc/haproxy/certs/www.pem",owner:"root",mode:"600",content:`-----BEGIN CERTIFICATE-----
MIIBszCCAVmgAwIBAgIUShellSchoolLabOnlyNotARealCertificate0wCgYI
KoZIzj0EAwIwHzEdMBsGA1UEAwwUd3d3LmhhcmJvdXJsaW5lLmV4YW1wbGU=
-----END CERTIFICATE-----
-----BEGIN PRIVATE KEY-----
(a key for this lab only. It opens nothing)
-----END PRIVATE KEY-----
`}]}},isp:{type:"internet",at:[500,180],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"}},routes:["203.0.113.16/28 via 203.0.113.2"]},out1:{type:"laptop",at:[640,180],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"A customer on the internet",hosts:{"www.harbourline.example":"203.0.113.20"}}},cables:["pc1 fw1:eth0","app1 sw2","app2 sw2","app3 sw2","sw2 fw1:eth3","lb01 fw1:eth2","fw1:eth1 isp:eth0","isp:eth1 out1"]}},checks:[{id:"share",title:"Add `app2` and `app3` to the backend `app` in `/etc/haproxy/haproxy.cfg` on `lb01`, check the file, and reload. Then ask several times: `curl http://www.harbourline.example/`",type:"simulated_state",condition:"spread(out1, http://www.harbourline.example/, app1 app2 app3)",see:{t:"The front door",id:"s-the-front-door"},near:[{k:"if",cond:"haproxy-check == bad",html:"The file has a mistake. The message names the line. The old configuration is still working."},{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /10\\.20\\.8\\.23/) && spread(out1, http://www.harbourline.example/, app1)",html:"The file is right, but the running program does not know it yet: <code>sudo systemctl reload haproxy</code>."}],hints:["<code>sudo nano /etc/haproxy/haproxy.cfg</code> in the window <code>lb01</code>. The new lines belong under <code>backend app</code>.","<code>server app2 10.20.8.22:8000</code> and <code>server app3 10.20.8.23:8000</code>.","Then <code>sudo haproxy -c -f /etc/haproxy/haproxy.cfg</code> and <code>sudo systemctl reload haproxy</code>"],learnHtml:"The file knows only <code>app1</code>. Copy its line for the two new servers. The addresses are in <code>~/moorings.txt</code>.",answer:{cmds:["[lb01] printf '    server app2 10.20.8.22:8000\\n    server app3 10.20.8.23:8000\\n' | sudo tee -a /etc/haproxy/haproxy.cfg","[lb01] sudo haproxy -c -f /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy","curl http://www.harbourline.example/","curl http://www.harbourline.example/","curl http://www.harbourline.example/"]},titleHtml:"Add <code>app2</code> and <code>app3</code> to the backend <code>app</code> in <code>/etc/haproxy/haproxy.cfg</code> on <code>lb01</code>, check the file, and reload. Then ask several times: <code>curl http://www.harbourline.example/</code>"},{id:"ill",title:"One of the servers answers only with errors. Look into `/var/log/haproxy.log` on `lb01`: behind which **server** name stands the code `500`?",type:"answer_submitted",prompt:"Name of the server",accept:["app2","app/app2"],see:{t:"Reading the log",id:"s-reading-the-log"},near:[{k:"ans",v:"app",html:"This is the name of the backend. Which server in it?"},{k:"ans",v:"web",html:"This is the frontend. The next word names the server."}],hints:["<code>sudo grep &#39; 500 &#39; /var/log/haproxy.log</code>. If there is nothing, fetch the page some more times.","Behind the name of the frontend stands <code>backend/server</code>.","It is <strong>app2</strong>"],learnHtml:"Every third answer is an error. The visitor only sees &quot;sometimes it works&quot;. The log knows which server it was.",answer:{v:"app2"},titleHtml:"One of the servers answers only with errors. Look into <code>/var/log/haproxy.log</code> on <code>lb01</code>: behind which <strong>server</strong> name stands the code <code>500</code>?"},{id:"health",title:"Its port is open, so HAProxy believes in it. Let it ask for `/health` and use only servers that answer well. Customers must never see `app2` again",type:"simulated_state",condition:"spread(out1, http://www.harbourline.example/, app1 app3)",see:{t:"Is it healthy?",id:"s-is-it-healthy"},near:[{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /:8000 +check/) && !fileLike(lb01:/etc/haproxy/haproxy.cfg, /httpchk/)",html:"With <code>check</code> alone, only the port is tested, and the port of <code>app2</code> is open. Add <code>option httpchk GET /health</code>."},{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /httpchk/) && !fileLike(lb01:/etc/haproxy/haproxy.cfg, /:8000.* check/)",html:"You have said how to ask, but not whom. Write <code>check</code> behind each server."},{k:"if",cond:"spread(out1, http://www.harbourline.example/, app1)",html:"Now only <code>app1</code> is left. Is <code>app3</code> still in the file, and healthy?"}],hints:["You need two things in the backend: <code>option httpchk GET /health</code>, and the word <code>check</code> at the end of each <code>server</code> line.","<code>server app1 10.20.8.21:8000 check</code>, and the same for the others.","Then reload. After some seconds, <code>app2</code> is out"],learnHtml:"Teach HAProxy to ask the right question. The portal has a page for it: <code>/health</code> says 200 only if the database is there, too.",answer:{cmds:["[lb01] sudo sed -i 's/^    balance roundrobin/&\\n    option httpchk GET \\/health/; s/^\\(    server app.*:8000\\)$/\\1 check/' /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy"]},titleHtml:"Its port is open, so HAProxy believes in it. Let it ask for <code>/health</code> and use only servers that answer well. Customers must never see <code>app2</code> again"},{id:"down",title:'Ask the running program: `echo "show stat" | sudo socat stdio /run/haproxy/admin.sock | cut -d, -f1,2,18`. Which **status** does `app2` have?',type:"answer_submitted",prompt:"One word",accept:["down"],see:{t:"Is it healthy?",id:"s-is-it-healthy"},near:[{k:"ans",v:"up",html:"This is the status of the healthy ones. Look at the line <code>app,app2</code>."}],hints:["<code>echo &quot;show stat&quot; | sudo socat stdio /run/haproxy/admin.sock | cut -d, -f1,2,18</code>","Look at the line <code>app,app2</code>.","It is <strong>DOWN</strong>"],learnHtml:"HAProxy has a socket for administrators. You send a question and get a table, separated by commas. Column 1 is the backend, 2 the server, 18 the status.",answer:{v:"down"},titleHtml:"Ask the running program: <code>echo &quot;show stat&quot; | sudo socat stdio /run/haproxy/admin.sock | cut -d, -f1,2,18</code>. Which <strong>status</strong> does <code>app2</code> have?"},{id:"visitor",title:"The portal says `Visitor 203.0.113.20` to everybody. That is `lb01` itself! Pass on the address of the **real** visitor",type:"simulated_state",condition:"web(out1, http://www.harbourline.example/, /Visitor 203\\.0\\.113\\.130/) && web(pc1, http://www.harbourline.example/, /Visitor 10\\.20\\.4\\.21/)",see:{t:"Who is the visitor?",id:"s-who-is-the-visitor"},near:[{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /forwardfor/) && noweb(out1, http://www.harbourline.example/, /Visitor 203\\.0\\.113\\.130/)",html:"The line is there. Have you reloaded HAProxy?"}],hints:["The header is called <code>X-Forwarded-For</code>. HAProxy has an option for it.","<code>option forwardfor</code> in the backend (or in <code>defaults</code>).","Reload, and <code>curl http://www.harbourline.example/</code> shows your own address"],learnHtml:"The portal wants to know from where somebody comes. For it, every request comes from <code>lb01</code>. One line in the backend helps.",answer:{cmds:["[lb01] sudo sed -i 's/^    balance roundrobin/&\\n    option forwardfor/' /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy","curl http://www.harbourline.example/"]},titleHtml:"The portal says <code>Visitor 203.0.113.20</code> to everybody. That is <code>lb01</code> itself! Pass on the address of the <strong>real</strong> visitor"},{id:"liar",title:"On `out1`, try `curl -H 'X-Forwarded-For: 10.20.4.21' http://www.harbourline.example/admin`. The portal believes it! Throw away this header when it comes from outside, before you write your own",type:"simulated_state",condition:"noweb(out1, http://www.harbourline.example/admin, /Admin area/, X-Forwarded-For: 10.20.4.21) && web(out1, http://www.harbourline.example/, /Visitor 203\\.0\\.113\\.130\\s/, X-Forwarded-For: 10.20.4.21) && web(pc1, http://www.harbourline.example/admin, /Admin area/)",see:{t:"Who is the visitor?",id:"s-who-is-the-visitor"},near:[{k:"if",cond:"noweb(pc1, http://www.harbourline.example/admin, /Admin area/)",html:"Now the office does not get in either. The portal needs the true address: keep <code>option forwardfor</code>."},{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /add-header +X-Forwarded-For/i)",html:"<code>add-header</code> puts another one behind the lie. Delete the old header first."}],hints:["<code>http-request</code> can change headers: <code>set-header</code>, <code>add-header</code>, <code>del-header</code>.","In the frontend: <code>http-request del-header X-Forwarded-For</code>. HAProxy does this first, and adds the right one later.","Then reload. The office must still see <code>/admin</code>"],learnHtml:"The portal reads the first <code>X-Forwarded-For</code> that it finds. HAProxy adds its own at the end. So the lie of the visitor comes first.",answer:{cmds:["[out1] curl -H 'X-Forwarded-For: 10.20.4.21' http://www.harbourline.example/admin","[lb01] sudo sed -i 's/^    bind :80/&\\n    http-request del-header X-Forwarded-For/' /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy"]},titleHtml:"On <code>out1</code>, try <code>curl -H &#39;X-Forwarded-For: 10.20.4.21&#39; http://www.harbourline.example/admin</code>. The portal believes it! Throw away this header when it comes from outside, before you write your own"},{id:"tls",title:"Open port 443 with the certificate `/etc/haproxy/certs/www.pem`, and send everybody who comes with http to https",type:"simulated_state",condition:"web(out1, https://www.harbourline.example/, /200 OK.*Moorings, the customer portal/) && web(out1, http://www.harbourline.example/cart, /^HTTP\\S+ 30[1278].*location: https:/i)",see:{t:"TLS at the door",id:"s-tls-at-the-door"},near:[{k:"if",cond:"haproxy-check == bad",html:"Read the message. <code>no SSL certificate specified</code> means that <code>crt</code> and the file are missing."},{k:"if",cond:"web(out1, https://www.harbourline.example/, /Moorings/) && web(out1, http://www.harbourline.example/, /Moorings/)",html:"Port 443 works, but whoever comes with http stays there. The <code>redirect</code> is missing."},{k:"if",cond:"web(out1, https://www.harbourline.example/, /^HTTP\\S+ 30/)",html:"Now https is redirected to https, again and again. Add <code>unless { ssl_fc }</code>."}],hints:["In the frontend: <code>bind :443 ssl crt /etc/haproxy/certs/www.pem</code>.","For the visitors with http: <code>http-request redirect scheme https unless { ssl_fc }</code>. The spaces inside the braces are important.","Then check and reload. <code>curl -I http://www.harbourline.example/</code> shows <code>302</code> and <code>location: https://...</code>"],learnHtml:"Until now, passwords travel in clear text through the internet. The certificate is ready. Two lines are needed: a second door, and a sign at the first one.",answer:{cmds:["[lb01] sudo sed -i 's/^    bind :80/&\\n    bind :443 ssl crt \\/etc\\/haproxy\\/certs\\/www.pem\\n    http-request redirect scheme https unless { ssl_fc }/' /etc/haproxy/haproxy.cfg","[lb01] sudo haproxy -c -f /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy","curl -I http://www.harbourline.example/"]},titleHtml:"Open port 443 with the certificate <code>/etc/haproxy/certs/www.pem</code>, and send everybody who comes with http to https"},{id:"clear",title:"Between `lb01` and the servers, the traffic is not encrypted. Prove it with `sudo timeout 8 tcpdump -n -A -i eth0 port 8000` on `lb01`, while a page is fetched. Which **protocol and version** stands behind `GET /`?",type:"answer_submitted",prompt:"For example FTP/2.0",accept:["http/1.1","http 1.1","http1.1","http/1.1."],see:{t:"TLS at the door",id:"s-tls-at-the-door"},near:[{k:"ans",v:"http/1.0",html:"This is the health check, <code>GET /health</code>. The page of a visitor is <code>GET /</code>."}],hints:["On <code>lb01</code>: <code>sudo timeout 8 tcpdump -n -A -i eth0 port 8000</code>. The health checks bring packets by themselves. For a page, fetch one on <code>pc1</code> in the meantime.","Look for the line that begins with <code>GET /</code>. Behind the path stands the protocol.","For your page it says <strong>HTTP/1.1</strong>, readable for everybody"],learnHtml:"Outside there is TLS. Now stand between the front door and the rooms, and listen.",answer:{v:"http/1.1"},titleHtml:"Between <code>lb01</code> and the servers, the traffic is not encrypted. Prove it with <code>sudo timeout 8 tcpdump -n -A -i eth0 port 8000</code> on <code>lb01</code>, while a page is fetched. Which <strong>protocol and version</strong> stands behind <code>GET /</code>?"},{id:"sticky",title:"Sign in with `/login?user=paige`, then open `/cart`: often it says `Please sign in`, because the other server does not know you. Let HAProxy keep each visitor on **one** server, with a cookie",type:"simulated_state",condition:"sticky(out1, https://www.harbourline.example) && spread(out1, https://www.harbourline.example/, app1 app3)",see:{t:"Staying on one server",id:"s-staying-on-one-server"},near:[{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /cookie +SRV/) && !fileLike(lb01:/etc/haproxy/haproxy.cfg, /server .*cookie/)",html:"HAProxy sets a cookie, but the servers have no values. Add <code>cookie a1</code> and so on."},{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /balance +source/)",html:"<code>balance source</code> keeps an address on one server. But a whole company behind one address would then sit on one server. Use a cookie."}],hints:["In the backend: <code>cookie SRV insert indirect nocache</code>.","And at the end of each server line a value: <code>cookie a1</code>, <code>cookie a2</code>, <code>cookie a3</code>.","Three server lines, each with its own value, then reload"],learnHtml:"Try it: <code>curl -c jar -b jar &#39;https://www.harbourline.example/login?user=paige&#39;</code>, then <code>/cart</code> some times. Give each server a short name, and let HAProxy put it into a cookie.",answer:{cmds:["[lb01] sudo sed -i 's/^    balance roundrobin/&\\n    cookie SRV insert indirect nocache/; s/^\\(    server app\\([123]\\).* check\\)$/\\1 cookie a\\2/' /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy"]},titleHtml:"Sign in with <code>/login?user=paige</code>, then open <code>/cart</code>: often it says <code>Please sign in</code>, because the other server does not know you. Let HAProxy keep each visitor on <strong>one</strong> server, with a cookie"},{id:"admin",title:"Strangers should not even see `/admin`. Answer them with 403 on `lb01` already. The office still gets in",type:"simulated_state",condition:"web(out1, https://www.harbourline.example/admin, /^HTTP\\S+ 403.*administrative rules/) && web(out1, https://www.harbourline.example/admin/users, /^HTTP\\S+ 403.*administrative rules/) && web(pc1, https://www.harbourline.example/admin, /Admin area/) && web(out1, https://www.harbourline.example/, /200 OK/)",see:{t:"Saying no",id:"s-saying-no"},near:[{k:"if",cond:"noweb(pc1, https://www.harbourline.example/admin, /Admin area/)",html:"The office is locked out, too. The <code>!</code> in front of the address test is missing, or the network is wrong."},{k:"if",cond:"web(out1, https://www.harbourline.example/admin, /403/) && noweb(out1, https://www.harbourline.example/admin/users, /administrative rules/)",html:"<code>/admin</code> is closed, but <code>/admin/users</code> is not. Use <code>path_beg</code>, not <code>path</code>."}],hints:["The path begins with <code>/admin</code>: <code>{ path_beg /admin }</code>. The address is not from the office: <code>!{ src 10.20.0.0/16 }</code>.","Both in one line mean AND.","<code>http-request deny if { path_beg /admin } !{ src 10.20.0.0/16 }</code> in the frontend"],learnHtml:"The portal refuses strangers itself. But what does not reach the portal cannot find a hole in it. A second lock costs one line.",answer:{cmds:["[lb01] sudo sed -i 's/^    default_backend app/    http-request deny if { path_beg \\/admin } !{ src 10.20.0.0\\/16 }\\n&/' /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy"]},titleHtml:"Strangers should not even see <code>/admin</code>. Answer them with 403 on <code>lb01</code> already. The office still gets in"},{id:"waf",title:"Attackers send pieces of SQL in the search, such as `q=1 union select`. Deny requests whose query contains `union` followed by `select`, also in capital letters and with `%20`. But customers may search for `credit union`",type:"simulated_state",condition:"web(out1, https://www.harbourline.example/search?q=1%20union%20select%202, /^HTTP\\S+ 403/) && web(out1, https://www.harbourline.example/search?q=1+UNION+SELECT+2, /^HTTP\\S+ 403/) && web(out1, https://www.harbourline.example/search?q=1%20uni%6Fn%20SeLect%202, /^HTTP\\S+ 403/) && web(out1, https://www.harbourline.example/search?q=credit%20union, /3 results/) && web(out1, https://www.harbourline.example/search?q=select+a+rope, /3 results/)",see:{t:"Saying no",id:"s-saying-no"},near:[{k:"if",cond:"web(out1, https://www.harbourline.example/search?q=credit%20union, /403/)",html:"Somebody who looks for <code>credit union</code> is stopped, too. Both words must be there."},{k:"if",cond:"web(out1, https://www.harbourline.example/search?q=1%20union%20select%202, /403/) && noweb(out1, https://www.harbourline.example/search?q=1+UNION+SELECT+2, /403/)",html:"Capital letters get through. Add <code>-i</code>."},{k:"if",cond:"web(out1, https://www.harbourline.example/search?q=1%20union%20select%202, /403/) && noweb(out1, https://www.harbourline.example/search?q=1%20uni%6Fn%20SeLect%202, /403/)",html:"<code>uni%6Fn</code> gets through. Decode first: <code>query,url_dec</code>."}],hints:["The part behind the <code>?</code> is called <code>query</code>. <code>query,url_dec</code> decodes it. <code>-m reg</code> compares with a pattern, <code>-i</code> ignores capitals.","The pattern: <code>union</code>, then anything, then <code>select</code>.","<code>http-request deny if { query,url_dec -m reg -i union.*select }</code>"],learnHtml:"Look at what an attacker can change: capital letters, <code>%20</code> or <code>+</code> for a space, <code>%6F</code> for an o. Decode first, then compare. And think of the customers who look for a bank.",answer:{cmds:["[lb01] sudo sed -i 's/^    default_backend app/    http-request deny if { query,url_dec -m reg -i union.*select }\\n&/' /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy"]},titleHtml:"Attackers send pieces of SQL in the search, such as <code>q=1 union select</code>. Deny requests whose query contains <code>union</code> followed by <code>select</code>, also in capital letters and with <code>%20</code>. But customers may search for <code>credit union</code>"},{id:"scanner",title:"`~/haproxy.log.1` is the log of yesterday. One visitor has asked for hundreds of pages that do not exist, within minutes. Which **address**?",type:"answer_submitted",prompt:"IP address",accept:["192.0.2.201"],see:{t:"Reading the log",id:"s-reading-the-log"},near:[{k:"ans",v:"203.0.113.61",html:"This is a good customer with an old bookmark. Count the lines with 404 for each address."},{k:"ans",v:"198.51.100.9",html:"This one looks for <code>/robots.txt</code> twice an hour. It is a search engine."}],hints:["First only the lines with 404: <code>grep &#39; 404 &#39; ~/haproxy.log.1 | less</code>.","The visitor is column 4, with the port behind a colon. Count: <code>... | awk &#39;{split($4, a, &quot;:&quot;); print a[1]}&#39; | sort | uniq -c | sort -n</code>.","It is <strong>192.0.2.201</strong>, with 240 names within a few minutes, at three in the morning"],learnHtml:"A normal visitor clicks on links, and links lead to pages that exist. A program that guesses names gets one 404 after the other.",answer:{v:"192.0.2.201"},titleHtml:"<code>~/haproxy.log.1</code> is the log of yesterday. One visitor has asked for hundreds of pages that do not exist, within minutes. Which <strong>address</strong>?"},{id:"rate",title:"Slow such visitors down: whoever sends more than **20** requests in 10 seconds gets the code **429**. Normal visitors must not notice anything",type:"simulated_state",condition:"flood(out1, https://www.harbourline.example/, 429) && calm(out1, https://www.harbourline.example/, 10) && web(pc1, https://www.harbourline.example/, /200 OK/)",see:{t:"Saying no",id:"s-saying-no"},near:[{k:"if",cond:"flood(out1, https://www.harbourline.example/, 429) && !calm(out1, https://www.harbourline.example/, 10)",html:"Ten requests are already too many for your rule. The limit is 20 in 10 seconds."},{k:"if",cond:"flood(out1, https://www.harbourline.example/, 403)",html:"Floods are stopped, but with the code 403. <code>deny_status 429</code> tells the visitor the reason."},{k:"if",cond:"fileLike(lb01:/etc/haproxy/haproxy.cfg, /gt 20/) && !flood(out1, https://www.harbourline.example/, 429)",html:"The limit is there, but nothing is counted. Is <code>http-request track-sc0 src</code> above it, and is the file loaded?"}],hints:["Three lines in the frontend. The first: <code>stick-table type ip size 100k expire 30s store http_req_rate(10s)</code>.","The second counts: <code>http-request track-sc0 src</code>.","The third: <code>http-request deny deny_status 429 if { sc_http_req_rate(0) gt 20 }</code>"],learnHtml:"Nobody clicks twenty times in ten seconds. HAProxy needs a table to remember, a line that counts, and a line that decides.",answer:{cmds:["[lb01] sudo sed -i 's/^    default_backend app/    stick-table type ip size 100k expire 30s store http_req_rate(10s)\\n    http-request track-sc0 src\\n    http-request deny deny_status 429 if { sc_http_req_rate(0) gt 20 }\\n&/' /etc/haproxy/haproxy.cfg","[lb01] sudo haproxy -c -f /etc/haproxy/haproxy.cfg","[lb01] sudo systemctl reload haproxy"]},titleHtml:"Slow such visitors down: whoever sends more than <strong>20</strong> requests in 10 seconds gets the code <strong>429</strong>. Normal visitors must not notice anything"},{id:"maintain",title:"Martin wants to update `app1`. Take it out through the admin socket, without changing the file. The portal stays online",type:"simulated_state",condition:"hastate(lb01, app/app1, MAINT|DRAIN) && web(out1, https://www.harbourline.example/, /app3: Moorings/)",see:{t:"Repairing without a break",id:"s-repairing-without-a-break"},near:[{k:"if",cond:"hastate(lb01, app/app3, MAINT|DRAIN)",html:"You have taken out <code>app3</code>. Bring it back with <code>state ready</code>."},{k:"if",cond:"hastate(lb01, app/app1, MAINT|DRAIN) && noweb(out1, https://www.harbourline.example/, /app3/)",html:"<code>app1</code> is out, and nobody is left. Is <code>app3</code> healthy?"}],hints:["The socket is <code>/run/haproxy/admin.sock</code>, as with <code>show stat</code>. The server is called <code>app/app1</code>.","<code>set server app/app1 state drain</code> or <code>... state maint</code>.","<code>echo &quot;set server app/app1 state maint&quot; | sudo socat stdio /run/haproxy/admin.sock</code>"],learnHtml:"Now everything pays off. One server goes out for its update, and no customer notices.",answer:{cmds:['[lb01] echo "set server app/app1 state maint" | sudo socat stdio /run/haproxy/admin.sock',"curl https://www.harbourline.example/"]},titleHtml:"Martin wants to update <code>app1</code>. Take it out through the admin socket, without changing the file. The portal stays online"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between a forward proxy and a reverse proxy?",options:["A forward proxy is faster","A reverse proxy sends each packet back to its sender","Only the reverse proxy can use TLS","A forward proxy speaks for the clients"],correct:3,explanation:"With a forward proxy, the server does not know who really asks. With a reverse proxy, the client does not know who really answers.",promptHtml:"What is the difference between a forward proxy and a reverse proxy?",optionsHtml:["A forward proxy is faster","A reverse proxy sends each packet back to its sender","Only the reverse proxy can use TLS","A forward proxy speaks for the clients"],explHtml:"With a forward proxy, the server does not know who really asks. With a reverse proxy, the client does not know who really answers."},{id:"q2",prompt:"A server has its port open, but its database is gone. Which check finds this?",options:["A page that uses the database","A ping to the server","A look at the load on the balancer","A test whether the port opens"],correct:0,explanation:"Ping and port only say that the computer and the program are alive. A good health page tests what the application needs for its work.",promptHtml:"A server has its port open, but its database is gone. Which check finds this?",optionsHtml:["A page that uses the database","A ping to the server","A look at the load on the balancer","A test whether the port opens"],explHtml:"Ping and port only say that the computer and the program are alive. A good health page tests what the application needs for its work."},{id:"q3",prompt:"When may an application believe the header X-Forwarded-For?",options:["Only when the request is encrypted","Never, it is always wrong","Only when its own proxy has written it","Always, because browsers set it by themselves"],correct:2,explanation:"Everybody can send any header. The proxy at the front door must throw away the old one and write what it has seen itself.",promptHtml:"When may an application believe the header X-Forwarded-For?",optionsHtml:["Only when the request is encrypted","Never, it is always wrong","Only when its own proxy has written it","Always, because browsers set it by themselves"],explHtml:"Everybody can send any header. The proxy at the front door must throw away the old one and write what it has seen itself."},{id:"q4",prompt:"What does a WAF rule against `union select` give you?",options:["The hole in the application is closed","Faster searches","Time, until the application is repaired","Protection against all attacks on databases"],correct:2,explanation:"A pattern stops the simple attempts. Somebody will find another spelling. The real solution is in the code: prepared statements.",promptHtml:"What does a WAF rule against <code>union select</code> give you?",optionsHtml:["The hole in the application is closed","Faster searches","Time, until the application is repaired","Protection against all attacks on databases"],explHtml:"A pattern stops the simple attempts. Somebody will find another spelling. The real solution is in the code: prepared statements."},{id:"q5",prompt:"TLS ends on the load balancer. What does that mean for the way to the servers?",options:["It uses the certificate of the visitor","It is no longer needed","It is encrypted a second time by itself","It is clear text in this network"],correct:3,explanation:"This is called TLS termination. In a trusted network it is common. In a cloud or for sensitive data, encrypt this part as well.",promptHtml:"TLS ends on the load balancer. What does that mean for the way to the servers?",optionsHtml:["It uses the certificate of the visitor","It is no longer needed","It is encrypted a second time by itself","It is clear text in this network"],explHtml:"This is called TLS termination. In a trusted network it is common. In a cloud or for sensitive data, encrypt this part as well."}],groups:[{title:"Three servers",checks:["share","ill","health","down"]},{title:"Who is there?",checks:["visitor","liar","tls","clear"]},{title:"Visitors, wanted and unwanted",checks:["sticky","admin","waf","scanner","rate","maintain"]}],walk:`<ol>
<li>Two more lines <code>server app2 10.20.8.22:8000</code> and <code>server app3 10.20.8.23:8000</code>, then <code>sudo systemctl reload haproxy</code>.</li>
<li><code>sudo grep &#39; 500 &#39; /var/log/haproxy.log</code>: <code>app/app2</code>.</li>
<li><code>option httpchk GET /health</code> in the backend, and <code>check</code> behind each server.</li>
<li>The status of <code>app2</code> is <code>DOWN</code>.</li>
<li><code>option forwardfor</code> in the backend.</li>
<li><code>http-request del-header X-Forwarded-For</code> in the frontend.</li>
<li><code>bind :443 ssl crt /etc/haproxy/certs/www.pem</code> and <code>http-request redirect scheme https unless { ssl_fc }</code>.</li>
<li>In the capture you read <code>GET / HTTP/1.1</code>.</li>
<li><code>cookie SRV insert indirect nocache</code>, and <code>cookie a1</code>, <code>a2</code>, <code>a3</code> behind the servers.</li>
<li><code>http-request deny if { path_beg /admin } !{ src 10.20.0.0/16 }</code>.</li>
<li><code>http-request deny if { query,url_dec -m reg -i union.*select }</code>.</li>
<li>Count the lines with 404 for each address: <code>192.0.2.201</code>.</li>
<li>The three lines with <code>stick-table</code>, <code>track-sc0</code> and <code>deny_status 429</code>.</li>
<li><code>echo &quot;set server app/app1 state maint&quot; | sudo socat stdio /run/haproxy/admin.sock</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a reverse proxy does for a server</li>
<li>To share the work among several servers, and to leave out the ill ones</li>
<li>To tell the application who the visitor really is</li>
<li>To end TLS at the front door</li>
<li>To stop strangers, simple attacks and floods before they reach the application</li>
</ul>
<h2 id="s-the-front-door">The front door</h2>
<p>In the last lab, a proxy stood in front of the people. A <strong>reverse proxy</strong> stands in front of the servers. The visitor believes that he talks to the web server. In fact he talks to the proxy, and the proxy asks a server behind it.</p>
<pre><code>visitor --- https ---&gt;  lb01  --- http ---&gt;  app1
                          |---------------&gt;  app2
                          |---------------&gt;  app3
</code></pre>
<p>What it is good for:</p>
<ul>
<li><strong>Sharing the work</strong>: many servers look like one. Then it is called a <strong>load balancer</strong>.</li>
<li><strong>No break</strong>: a server can be repaired while the others work.</li>
<li><strong>TLS in one place</strong>: one certificate on one computer.</li>
<li><strong>A place to say no</strong>: bad requests stop here.</li>
<li><strong>Hiding</strong>: nobody outside learns names and addresses of the servers.</li>
</ul>
<p><strong>HAProxy</strong> is a free program that does all this. The file <code>/etc/haproxy/haproxy.cfg</code> has two important parts:</p>
<pre><code>frontend web                  what comes in
    bind :80
    default_backend app

backend app                   where it goes
    balance roundrobin
    server app1 10.20.8.21:8000
</code></pre>
<p>Check it, then load it. A reload does not cut the visitors off:</p>
<pre><code>sudo haproxy -c -f /etc/haproxy/haproxy.cfg
sudo systemctl reload haproxy
</code></pre>
<h2 id="s-who-gets-the-next-request">Who gets the next request</h2>
<div class="md-t"><table>
<thead>
<tr>
<th><code>balance</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>roundrobin</code></td>
<td>one after the other</td>
</tr>
<tr>
<td><code>leastconn</code></td>
<td>the one that has the fewest open connections</td>
</tr>
<tr>
<td><code>source</code></td>
<td>the same visitor address always gets the same server</td>
</tr>
</tbody></table></div>
<p><code>weight 2</code> behind a server gives it twice as many requests.</p>
<h2 id="s-is-it-healthy">Is it healthy?</h2>
<p>With the word <code>check</code>, HAProxy looks after each server every two seconds. Without more, it only tests whether the <strong>port</strong> opens. A program can be alive and still useless, for example without its database. So ask for a page:</p>
<pre><code>backend app
    option httpchk GET /health
    server app1 10.20.8.21:8000 check
</code></pre>
<p>A code of 200 to 399 means healthy. After three bad answers, the server is <strong>DOWN</strong> and gets no more requests. After two good ones, it is back. The state can be asked at any time:</p>
<pre><code>echo &quot;show stat&quot; | sudo socat stdio /run/haproxy/admin.sock
</code></pre>
<h2 id="s-who-is-the-visitor">Who is the visitor?</h2>
<p>For the application, every request comes from the load balancer. Its log becomes useless, and rules for addresses do not work. So the proxy writes the address into a header:</p>
<pre><code>backend app
    option forwardfor
</code></pre>
<p>This adds <code>X-Forwarded-For: 203.0.113.130</code>. But a header is only text, and every visitor can send one himself. If the application believes the first one it finds, anybody can say &quot;I am in the office&quot;. So first throw away what came from outside:</p>
<pre><code>frontend web
    http-request del-header X-Forwarded-For
</code></pre>
<p>The rule behind it is important for all of security: <strong>never trust something that the other side can write</strong>.</p>
<h2 id="s-tls-at-the-door">TLS at the door</h2>
<pre><code>frontend web
    bind :80
    bind :443 ssl crt /etc/haproxy/certs/www.pem
    http-request redirect scheme https unless { ssl_fc }
</code></pre>
<p><code>{ ssl_fc }</code> is a test: did this request come encrypted? The file <code>www.pem</code> contains the certificate <strong>and</strong> the private key, so only root may read it.</p>
<p>From here on, the proxy sees clear text, and so does everybody who can listen between it and the servers. This is called <strong>TLS termination</strong>.</p>
<h2 id="s-staying-on-one-server">Staying on one server</h2>
<p>HTTP forgets everything after each request. Many applications keep the session in the memory of one server. If the next request goes to another one, the visitor is a stranger again. There are two solutions. The better one: all servers keep the sessions in a common place. The quick one: a cookie that names the server.</p>
<pre><code>backend app
    cookie SRV insert indirect nocache
    server app1 10.20.8.21:8000 check cookie a1
    server app3 10.20.8.23:8000 check cookie a3
</code></pre>
<p>This is called a <strong>sticky session</strong>. If the server dies, its sessions are lost all the same.</p>
<h2 id="s-saying-no">Saying no</h2>
<p>An <strong>acl</strong> gives a name to a test. <code>http-request</code> uses it. As always, the order counts.</p>
<pre><code>    acl inside src 10.20.0.0/16
    acl is_admin path_beg /admin
    http-request deny if is_admin !inside
</code></pre>
<p>Several names in a row mean AND, <code>||</code> means OR, <code>!</code> means NOT.</p>
<p>A <strong>web application firewall</strong>, WAF, does the same with long lists of patterns for attacks. A small one:</p>
<pre><code>    http-request deny if { query,url_dec -m reg -i union.*select }
</code></pre>
<p><code>url_dec</code> translates <code>%20</code> back into a space, <code>-i</code> ignores capital letters. Without them, each attacker gets around the rule in a minute. Patterns also hit innocent people. Try your rule with real searches before you use it. And repair the application, because a WAF only wins time.</p>
<p><strong>Too many requests</strong>: a table remembers how many requests each address has sent.</p>
<pre><code>    stick-table type ip size 100k expire 30s store http_req_rate(10s)
    http-request track-sc0 src
    http-request deny deny_status 429 if { sc_http_req_rate(0) gt 20 }
</code></pre>
<p>Choose the number with care. Behind one address, a whole school can sit.</p>
<h2 id="s-repairing-without-a-break">Repairing without a break</h2>
<pre><code>echo &quot;set server app/app1 state drain&quot; | sudo socat stdio /run/haproxy/admin.sock
</code></pre>
<p><code>drain</code> means: no new visitors, but those who are there may finish. <code>maint</code> takes it out at once, <code>ready</code> brings it back. The file is not changed, so a restart forgets it.</p>
<h2 id="s-reading-the-log">Reading the log</h2>
<pre><code>203.0.113.130:41722 [18/Nov/2026:09:31:07.803] web~ app/app1 0/0/1/12/13 200 195 - - --VN ... &quot;GET /cart HTTP/1.1&quot;
</code></pre>
<p>Visitor and port, time, frontend (<code>~</code> means TLS), backend and server, five times in milliseconds, code, bytes. <code>&lt;NOSRV&gt;</code> means that no server was asked, because the proxy itself has answered.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.haproxy.org/2.8/configuration.html" target="_blank" rel="noopener noreferrer">HAProxy 2.8 Configuration Manual</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7239" target="_blank" rel="noopener noreferrer">RFC 7239: Forwarded HTTP Extension</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6585" target="_blank" rel="noopener noreferrer">RFC 6585: Additional HTTP Status Codes, 429</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: SQL Injection Prevention Cheat Sheet</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"15-ids-and-ips",title:"IDS and IPS",summary:"A firewall looks at addresses, an intrusion detection system looks at what is said. Read the alarms of Suricata, write your own rules, silence a false alarm without becoming blind, and in the end let the system block an attack by itself.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["ids","ips","suricata","rules","alerts","false positive","threshold","eve.json","nfqueue"],objectives:["Explain the difference between IDS and IPS","Read fast.log and eve.json","Write rules for web and dns traffic","Tune a noisy rule","Choose a good place for a sensor","Block attacks and decide what happens when the system fails"],standards:{nist:["SP 800-94","SP 800-61"],cis:["Control 13","Control 8"],mitre_attack:["T1190","T1110","T1595","T1071.004","M1031"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","out1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"The alarm never stops",body:"Paige: Suricata runs on fw1 since last week, and it writes an alarm every few seconds. I have stopped reading them. Is there something real between them? The notes are in ~/sensor.txt.",icon:"idseye"},world:{admin:!0},stopped:["harbour-sync","nginx"],files:[{path:"/home/learner/sensor.txt",content:`Suricata on fw1
===============
configuration    /etc/suricata/suricata.yaml
listens on       eth1, the line to the internet
bought rules     /var/lib/suricata/rules/suricata.rules     (do not change)
own rules        /etc/suricata/rules/local.rules             sid from 1000000 on
exceptions       /etc/suricata/threshold.config
alarms           /var/log/suricata/fast.log and eve.json

Cards of fw1
eth0  10.20.4.1      office, 10.20.4.0/24. Goes out with NAT
eth1  203.0.113.2    internet
eth2  203.0.113.17   dmz: web01 203.0.113.20, the customer portal

mon1  203.0.113.138  belongs to our provider. It pings web01 to see if it is alive. This is agreed
`}],ids:{samples:{home:{http:`GET / HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},search:{http:`GET /search?q=anchor HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},badminton:{http:`GET /badminton HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},admin:{http:`GET /admin HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},admin2:{http:`GET /admin/users?id=3 HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},upper:{http:`GET /ADMIN HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},coded:{http:`GET /%61dmin HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`},login1:{http:`POST /login HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
Content-Length: 17\r
\r
user=paige&pass=x`},brute:{http:`POST /login HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
Content-Length: 17\r
\r
user=paige&pass=x`,n:10,every:2,status:401},few:{http:`POST /login HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
Content-Length: 17\r
\r
user=paige&pass=x`,n:3,every:5},manyhome:{http:`GET / HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`,n:10,every:2},monping:{src:"203.0.113.138",ping:!0,n:3},otherping:{ping:!0},sync:{src:"10.20.4.37",dst:"198.51.100.53",dns:"status-sync.example"},sync2:{src:"10.20.4.37",dst:"198.51.100.53",dns:"a7f3.status-sync.example"},synclike:{src:"10.20.4.37",dst:"198.51.100.53",dns:"status-sync.example.lab"},www:{src:"10.20.4.37",dst:"198.51.100.53",dns:"www.example"},traverse:{http:`GET /view?file=../../etc/hostname HTTP/1.1\r
Host: www.harbourline.example\r
User-Agent: Mozilla/5.0\r
\r
`}},ping:[{from:"mon1",to:"203.0.113.20",every:4}],talk:[{from:"out1",url:"http://203.0.113.20/search?q=rope",every:21,start:3,host:"www.harbourline.example"},{from:"bad1",url:"http://203.0.113.20/view?file=../../../etc/hostname",every:33,start:6,host:"www.harbourline.example"}],ask:[{from:"pc2",at:"198.51.100.53",name:"status-sync.example",every:9,start:2}]},net:{me:"fw1",title:"The sensor",about:"Everything between the internet, the office and the web server passes fw1. Suricata listens there.",lock:!0,ports:!0,protocols:!0,devices:{pc1:{type:"pc",at:[70,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"A computer in the office"},pc2:{type:"pc",at:[70,180],ip:"10.20.4.37/24",gw:"10.20.4.1",info:"Another computer in the office"},sw1:{type:"switch",at:[190,130]},web01:{type:"server",at:[330,350],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The customer portal",services:{http:{run:"moorapp"},ssh:!0}},fw1:{type:"firewall",os:"linux",at:[330,170],info:"The firewall, with Suricata. You sit at its console",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",services:{ssh:{run:"sshd"}},nf:{nft:`table inet filter {
	chain forward {
		type filter hook forward priority filter; policy drop;
		ct state established,related accept
		iifname "eth0" accept
		ip daddr 203.0.113.20 tcp dport { 22, 80 } accept
		ip daddr 203.0.113.20 icmp type echo-request accept
	}
}
table ip nat {
	chain postrouting {
		type nat hook postrouting priority srcnat;
		oifname "eth1" ip saddr 10.20.0.0/16 masquerade
	}
}
`},ids:{ifs:["eth1"],rules:`# Rules from the subscription of Harbourline. They are replaced every night, so do not write your own here
alert icmp any any -> $HOME_NET any (msg:"LAB ICMP ping to a server"; itype:8; classtype:misc-activity; sid:9000010; rev:1;)
alert http any any -> $HOME_NET any (msg:"LAB WEB path traversal in the URL"; flow:established,to_server; http.uri.raw; content:"../"; classtype:web-application-attack; sid:9000021; rev:3;)
alert tcp any any -> $HOME_NET 22 (msg:"LAB SCAN many SSH connections"; flags:S; threshold:type both, track by_src, count 5, seconds 60; classtype:attempted-recon; sid:9000033; rev:2;)
`}},isp:{type:"internet",at:[480,170],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"},eth2:{ip:"203.0.113.133/30"},eth3:{ip:"203.0.113.137/30"},eth4:{ip:"203.0.113.145/30"}},routes:["203.0.113.16/28 via 203.0.113.2"],hosts:{"198.51.100.53":{name:"dns.example",ms:14,services:{dns:{}},zone:{"status-sync.example":"198.51.100.201","www.example":"198.51.100.10"}}}},out1:{type:"laptop",at:[640,60],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"A customer",hosts:{"www.harbourline.example":"203.0.113.20"}},bad1:{type:"laptop",at:[640,150],ip:"203.0.113.134/30",gw:"203.0.113.133",info:"A stranger"},mon1:{type:"server",at:[640,240],ip:"203.0.113.138/30",gw:"203.0.113.137",info:"The monitoring of the provider"},bad2:{type:"laptop",at:[640,330],ip:"203.0.113.146/30",gw:"203.0.113.145",info:"Another stranger",power:!1}},cables:["pc1 sw1","pc2 sw1","sw1 fw1:eth0","web01 fw1:eth2","fw1:eth1 isp:eth0","isp:eth1 out1","isp:eth2 bad1","isp:eth3 mon1","isp:eth4 bad2"],captures:[{path:"/home/learner/night.pcap",on:"web01:eth0",at:"2026-11-18T02:41:00Z",off:["bad1"],owner:"learner",devices:{fw1:{rules:[{action:"allow"}]},bad2:{power:!0}},run:["[mon1] ping -c 2 203.0.113.20","[out1] curl http://203.0.113.20/","[out1] curl -d user=lily&pass=a http://203.0.113.20/login","wait 7","[bad2] curl -d user=paige&pass=summer http://203.0.113.20/login","wait 2","[bad2] curl -d user=paige&pass=winter http://203.0.113.20/login","wait 2","[bad2] curl -d user=paige&pass=harbour http://203.0.113.20/login","wait 1","[bad2] curl -d user=paige&pass=anchor http://203.0.113.20/login","wait 2","[bad2] curl -d user=paige&pass=123456 http://203.0.113.20/login","wait 1","[bad2] curl -d user=paige&pass=qwerty http://203.0.113.20/login","wait 2","[bad2] curl -d user=paige&pass=letmein http://203.0.113.20/login","wait 1","[bad2] curl -d user=paige&pass=ship http://203.0.113.20/login","wait 3","[bad2] curl -d user=paige&pass=paige http://203.0.113.20/login","wait 2","[bad2] curl -d user=paige&pass=2026 http://203.0.113.20/login","[out1] curl http://203.0.113.20/search?q=rope"]}]}},checks:[{id:"noise",title:"Look into `/var/log/suricata/fast.log`. The number in the middle of `[1:9000010:1]` is the **sid**, the number of the rule. Which sid appears most often?",type:"answer_submitted",prompt:"Number",accept:["9000010","1:9000010:1"],see:{t:"Reading alarms",id:"s-reading-alarms"},near:[{k:"ans",v:"1",html:"This is the generator, the same for all rules. The sid is the second number."},{k:"ans",v:"9000021",html:"This one appears, too, but not so often. And it is more interesting."}],hints:["<code>sudo tail /var/log/suricata/fast.log</code>. Each line contains something like <code>[1:9000010:1]</code>.","Count them: <code>sudo grep -oP &#39;\\[1:\\K[0-9]+&#39; /var/log/suricata/fast.log | sort | uniq -c | sort -n</code>","It is <strong>9000010</strong>, a ping to a server"],learnHtml:"Paige does not read the alarms any more, and you will see why. First find out which rule makes the noise.",answer:{v:"9000010"},titleHtml:"Look into <code>/var/log/suricata/fast.log</code>. The number in the middle of <code>[1:9000010:1]</code> is the <strong>sid</strong>, the number of the rule. Which sid appears most often?"},{id:"real",title:"Between the noise there are alarms with **Priority: 1**. From which address do they come?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.134"],see:{t:"Reading alarms",id:"s-reading-alarms"},near:[{k:"ans",v:"203.0.113.138",html:"This is the monitoring, with priority 3. Look only at <code>Priority: 1</code>."},{k:"ans",v:"203.0.113.20",html:"This is your own web server, the destination."}],hints:["Filter the file: <code>sudo grep &#39;Priority: 1&#39; /var/log/suricata/fast.log</code>. If there is nothing yet, wait half a minute.","The address in front of the arrow is the source.","It is <strong>203.0.113.134</strong>"],learnHtml:"Two alarms per minute, buried under fifteen others. The priority helps to find them.",answer:{v:"203.0.113.134"},titleHtml:"Between the noise there are alarms with <strong>Priority: 1</strong>. From which address do they come?"},{id:"eve",title:"`fast.log` does not say what was asked. `eve.json` does. Which **file** did this stranger want, by the parameter `file=` in the URL?",type:"answer_submitted",prompt:"Everything behind file=",accept:["../../../etc/hostname","/etc/hostname","etc/hostname"],see:{t:"Reading alarms",id:"s-reading-alarms"},near:[{k:"ans",v:"hostname",html:"This is the name of the file. Write everything behind <code>file=</code>."}],hints:["One line of <code>eve.json</code> is one event. The alarms have <code>&quot;event_type&quot;:&quot;alert&quot;</code>, and the URL is in <code>.http.url</code>.","<code>sudo cat /var/log/suricata/eve.json | jq -r &#39;select(.event_type==&quot;alert&quot; and .alert.severity==1) | .http.url&#39;</code>","The parameter says <strong>../../../etc/hostname</strong>"],learnHtml:"<code>path traversal</code> means: with <code>../</code>, somebody climbs out of the folder of the web page. Which file did he hope for?",answer:{v:"../../../etc/hostname"},titleHtml:"<code>fast.log</code> does not say what was asked. <code>eve.json</code> does. Which <strong>file</strong> did this stranger want, by the parameter <code>file=</code> in the URL?"},{id:"suppress",title:"The pings of `mon1` (`203.0.113.138`) are agreed. Silence rule 9000010 **only for this address**, in `/etc/suricata/threshold.config`, and restart Suricata",type:"simulated_state",condition:"idson(fw1) && noidsees(fw1, monping, 9000010) && idsees(fw1, otherping, 9000010) && idsees(fw1, traverse, 9000021)",see:{t:"False alarms",id:"s-false-alarms"},near:[{k:"if",cond:"noidsees(fw1, otherping, 9000010)",html:"Now the rule is silent for everybody. The exception should name one source: <code>track by_src, ip 203.0.113.138</code>."},{k:"if",cond:"fileLike(fw1:/etc/suricata/threshold.config, /^suppress .*9000010.*138/m) && idsees(fw1, monping, 9000010)",html:"The line is there. Restart Suricata, so that it counts."},{k:"if",cond:"fileLike(fw1:/etc/suricata/threshold.config, /by_dst/)",html:"<code>by_dst</code> compares the destination. The monitoring is the source."}],hints:["The examples in <code>/etc/suricata/threshold.config</code> show the form. You need <code>suppress</code>.","<code>suppress gen_id 1, sig_id 9000010, track by_src, ip 203.0.113.138</code>","Then <code>sudo systemctl restart suricata</code>"],learnHtml:"The pings are agreed with the provider. A ping from somebody else is still interesting. So do not switch off the rule, make one exception.",answer:{cmds:["echo 'suppress gen_id 1, sig_id 9000010, track by_src, ip 203.0.113.138' | sudo tee -a /etc/suricata/threshold.config","sudo systemctl restart suricata"]},titleHtml:"The pings of <code>mon1</code> (<code>203.0.113.138</code>) are agreed. Silence rule 9000010 <strong>only for this address</strong>, in <code>/etc/suricata/threshold.config</code>, and restart Suricata"},{id:"first",title:"Your first rule, in `/etc/suricata/rules/local.rules`: an alarm when somebody asks `web01` for a page that begins with `/admin`. Test with `sudo suricata -T`, then load the rules",type:"simulated_state",condition:"idsees(fw1, admin) && idsees(fw1, admin2) && noidsees(fw1, home) && noidsees(fw1, search) && noidsees(fw1, badminton)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"ids-test == bad",html:"<code>suricata -T</code> names the line and the reason. The most common ones: a missing semicolon at the end, or missing quotes."},{k:"if",cond:"fileLike(fw1:/etc/suricata/rules/local.rules, /-> +any \\(|->  any/)",html:"There is an empty place in the rule. In double quotes, the shell replaces <code>$HOME_NET</code> by nothing. Use single quotes, or an editor."},{k:"if",cond:"idsees(fw1, admin) && idsees(fw1, badminton)",html:"Your rule also cries for <code>/badminton</code>. Look for <code>/admin</code> with the slash, and only at the beginning: <code>startswith</code>."},{k:"if",cond:"idsees(fw1, home)",html:"Your rule cries for every page. Is there a <code>content</code> in it, and does it stand behind <code>http.uri;</code>?"},{k:"if",cond:"fileLike(fw1:/etc/suricata/rules/local.rules, /^alert.*admin/m) && noidsees(fw1, admin)",html:"The rule is in the file but does not fire. Is it loaded? <code>sudo systemctl reload suricata</code>. Does <code>sudo suricata -T</code> accept it?"}],hints:["The head: <code>alert http any any -&gt; $HOME_NET any</code>. In the brackets: <code>msg</code>, <code>flow:established,to_server</code>, the place, the word, <code>sid</code>, <code>rev</code>.","The place is <code>http.uri;</code> and the word <code>content:&quot;/admin&quot;;</code>. Each option ends with a semicolon.","<code>alert http any any -&gt; $HOME_NET any (msg:&quot;Admin page&quot;; flow:established,to_server; http.uri; content:&quot;/admin&quot;; startswith; sid:1000001; rev:1;)</code>. In the shell, put it into single quotes, because of <code>$HOME_NET</code>"],learnHtml:"Begin with a simple one. Think of three questions: which protocol, which direction, and where in the request should the word stand?",answer:{cmds:[`echo 'alert http any any -> $HOME_NET any (msg:"Somebody opens the admin page"; flow:established,to_server; http.uri; content:"/admin"; startswith; sid:1000001; rev:1;)' | sudo tee -a /etc/suricata/rules/local.rules`,"sudo suricata -T | tail -n 4","sudo systemctl reload suricata"]},titleHtml:"Your first rule, in <code>/etc/suricata/rules/local.rules</code>: an alarm when somebody asks <code>web01</code> for a page that begins with <code>/admin</code>. Test with <code>sudo suricata -T</code>, then load the rules"},{id:"fire",title:"Does it work outside of the test, too? Be the visitor on `out1`: `curl http://www.harbourline.example/admin`. The alarm must stand in `fast.log`",type:"simulated_state",condition:"idslogLike(fw1, /\\[1:(?!90000)\\d+:\\d+\\].*203\\.0\\.113\\.130:\\d+ -> 203\\.0\\.113\\.20:80/)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"curl == www.harbourline.example/",html:"This was the home page. Your rule waits for <code>/admin</code>."}],hints:["In the window <code>out1</code>: <code>curl http://www.harbourline.example/admin</code>.","Then on <code>fw1</code>: <code>sudo tail /var/log/suricata/fast.log</code>"],learnHtml:"A test with real packets is worth more than a test of the grammar.",answer:{cmds:["[out1] curl http://www.harbourline.example/admin","sudo tail -n 3 /var/log/suricata/fast.log"]},titleHtml:"Does it work outside of the test, too? Be the visitor on <code>out1</code>: <code>curl http://www.harbourline.example/admin</code>. The alarm must stand in <code>fast.log</code>"},{id:"tricks",title:"Attackers write it differently: `/ADMIN` or `/%61dmin`. Your rule must see these as well",type:"simulated_state",condition:"idsees(fw1, admin) && idsees(fw1, upper) && idsees(fw1, coded) && noidsees(fw1, home) && noidsees(fw1, badminton)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"idsees(fw1, upper) && noidsees(fw1, coded)",html:"Capital letters are fine, but <code>/%61dmin</code> gets through. Look in <code>http.uri</code> and not in <code>http.uri.raw</code> or in the whole packet."},{k:"if",cond:"fileLike(fw1:/etc/suricata/rules/local.rules, /nocase/) && noidsees(fw1, upper)",html:"Is the new version loaded? <code>sudo systemctl reload suricata</code>"}],hints:["<code>http.uri</code> is decoded, so <code>%61</code> is already an <code>a</code>.","For capital letters, there is a word that stands directly behind <code>content:&quot;...&quot;;</code>.","<code>content:&quot;/admin&quot;; nocase; startswith;</code>, then reload"],learnHtml:"A program that attacks tries many spellings. The web server understands them, so your rule must, too. One of the two is already solved by the choice of <code>http.uri</code>.",answer:{cmds:[`sudo sed -i 's|content:"/admin";|content:"/admin"; nocase;|' /etc/suricata/rules/local.rules`,"sudo suricata -T | tail -n 1","sudo systemctl reload suricata"]},titleHtml:"Attackers write it differently: <code>/ADMIN</code> or <code>/%61dmin</code>. Your rule must see these as well"},{id:"brute",title:"Somebody tries passwords at `/login`, with the method `POST`. One attempt is normal. Write a rule that gives **one alarm** when an address tries it 5 times within 60 seconds",type:"simulated_state",condition:"idscount(fw1, brute, 1, 2) && noidsees(fw1, login1) && noidsees(fw1, few) && noidsees(fw1, manyhome) && idsees(fw1, admin)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"idsees(fw1, login1)",html:"Now a single login is already an alarm. Add the <code>threshold</code>, with <code>count 5</code>."},{k:"if",cond:"idscount(fw1, brute, 3, 99)",html:"Too many alarms for one attack. <code>type limit</code> gives the first five, <code>type both</code> gives one."},{k:"if",cond:"idsees(fw1, manyhome)",html:"Your rule also counts normal pages. It should look only at <code>POST</code> and <code>/login</code>."},{k:"if",cond:"noidsees(fw1, admin)",html:"The rule for <code>/admin</code> is gone. Did you use the same <code>sid</code> twice, or <code>tee</code> without <code>-a</code>?"}],hints:["First <code>http.method; content:&quot;POST&quot;;</code>, then <code>http.uri; content:&quot;/login&quot;;</code>.","The counter: <code>threshold:type both, track by_src, count 5, seconds 60;</code>","A new rule needs a new <code>sid</code>, such as 1000002"],learnHtml:"Now two places in one rule, and a counter. The word <code>both</code> makes sure that you get one alarm and not a hundred.",answer:{cmds:[`echo 'alert http any any -> $HOME_NET any (msg:"Many logins from one address"; flow:established,to_server; http.method; content:"POST"; http.uri; content:"/login"; threshold:type both, track by_src, count 5, seconds 60; classtype:attempted-user; sid:1000002; rev:1;)' | sudo tee -a /etc/suricata/rules/local.rules`,"sudo suricata -T | tail -n 1","sudo systemctl reload suricata"]},titleHtml:"Somebody tries passwords at <code>/login</code>, with the method <code>POST</code>. One attempt is normal. Write a rule that gives <strong>one alarm</strong> when an address tries it 5 times within 60 seconds"},{id:"night",title:"Would it have helped last night? Run your rules over the recording: `suricata -r ~/night.pcap -S /etc/suricata/rules/local.rules -l /tmp`. Which **address** does the alarm for `/login` name?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.146"],see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"ans",v:"203.0.113.130",html:"This customer has signed in once. Who has done it again and again?"},{k:"ans",v:"203.0.113.20",html:"This is the web server, the destination."}],hints:["<code>suricata -r ~/night.pcap -S /etc/suricata/rules/local.rules -l /tmp</code> writes into <code>/tmp/fast.log</code>.","<code>cat /tmp/fast.log</code>, and there the address in front of the arrow.","It is <strong>203.0.113.146</strong>. Ten passwords for Paige within half a minute"],learnHtml:"A recording is a time machine. You wrote the rule today, and it looks at yesterday.",answer:{v:"203.0.113.146"},titleHtml:"Would it have helped last night? Run your rules over the recording: <code>suricata -r ~/night.pcap -S /etc/suricata/rules/local.rules -l /tmp</code>. Which <strong>address</strong> does the alarm for <code>/login</code> name?"},{id:"dns",title:"A warning from another company: infected computers ask the name server for `status-sync.example`, also with something in front, like `a7f3.status-sync.example`. Write a rule for **DNS** questions",type:"simulated_state",condition:"idsees(fw1, sync) && idsees(fw1, sync2) && noidsees(fw1, synclike) && noidsees(fw1, www) && idscount(fw1, brute, 1, 2)",see:{t:"Writing rules",id:"s-writing-rules"},near:[{k:"if",cond:"idsees(fw1, synclike)",html:"<code>status-sync.example.lab</code> is another domain. Add <code>endswith</code>."},{k:"if",cond:"idsees(fw1, sync) && noidsees(fw1, sync2)",html:"The name with something in front is missing. Do not use <code>startswith</code> or <code>bsize</code> here."}],hints:["The protocol is <code>dns</code>, the place is <code>dns.query</code>.","Something may stand in front, but nothing behind: <code>endswith</code>.","<code>alert dns any any -&gt; any any (msg:&quot;...&quot;; dns.query; content:&quot;status-sync.example&quot;; nocase; endswith; sid:1000003; rev:1;)</code>"],learnHtml:"Before a program can call home, it asks for the address. This question is not encrypted, so it is a good place for an alarm.",answer:{cmds:[`echo 'alert dns any any -> any any (msg:"Question for status-sync.example"; dns.query; content:"status-sync.example"; nocase; endswith; classtype:domain-c2; sid:1000003; rev:1;)' | sudo tee -a /etc/suricata/rules/local.rules`,"sudo suricata -T | tail -n 1","sudo systemctl reload suricata"]},titleHtml:"A warning from another company: infected computers ask the name server for <code>status-sync.example</code>, also with something in front, like <code>a7f3.status-sync.example</code>. Write a rule for <strong>DNS</strong> questions"},{id:"place",title:"If your rule names `any` as the source, the alarm shows `203.0.113.2`: that is `fw1` itself, because of NAT. Let Suricata listen on **eth0** as well, in the part `af-packet` of `suricata.yaml`, and restart it",type:"simulated_state",condition:"idsif(fw1, eth0) && idsif(fw1, eth1) && idsees(fw1, sync)",see:{t:"Where the sensor stands",id:"s-where-the-sensor-stands"},near:[{k:"if",cond:"fileLike(fw1:/etc/suricata/suricata.yaml, /interface",html:"eth0/) &amp;&amp; !idsif(fw1, eth0): The file is right. A new card needs a restart."},{k:"if",cond:"idsif(fw1, eth0) && !idsif(fw1, eth1)",html:"You have replaced <code>eth1</code>. The sensor should listen on both."}],hints:["In <code>/etc/suricata/suricata.yaml</code>, look for <code>af-packet:</code>. Below it stands <code>  - interface: eth1</code>.","Add a line with the same number of spaces: <code>  - interface: eth0</code>.","Then <code>sudo systemctl restart suricata</code>. A reload reads only the rules"],learnHtml:"On <code>eth1</code>, all computers of the office look the same. NAT has replaced their addresses. One card further inside, they still have their own.",answer:{cmds:["sudo sed -i 's|^  - interface: eth1|&\\n  - interface: eth0|' /etc/suricata/suricata.yaml","sudo systemctl restart suricata"]},titleHtml:"If your rule names <code>any</code> as the source, the alarm shows <code>203.0.113.2</code>: that is <code>fw1</code> itself, because of NAT. Let Suricata listen on <strong>eth0</strong> as well, in the part <code>af-packet</code> of <code>suricata.yaml</code>, and restart it"},{id:"who",title:"Now the alarm names the computer. Which **address** in the office asks for `status-sync.example`?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.37"],see:{t:"Where the sensor stands",id:"s-where-the-sensor-stands"},near:[{k:"ans",v:"203.0.113.2",html:"This is <code>fw1</code>, after NAT. Look for a line with an address of the office."},{k:"ans",v:"198.51.100.53",html:"This is the name server that was asked."}],hints:["<code>sudo grep status-sync /var/log/suricata/fast.log | tail</code>. The message of your rule helps to find the lines.","There are two lines for each question: one from <code>eth1</code> with <code>203.0.113.2</code>, one from <code>eth0</code>.","It is <strong>10.20.4.37</strong>. This computer should be taken off the network and looked at"],learnHtml:"Wait some seconds. The next question for this name now shows who has asked it.",answer:{v:"10.20.4.37"},titleHtml:"Now the alarm names the computer. Which <strong>address</strong> in the office asks for <code>status-sync.example</code>?"},{id:"block",title:"From watching to blocking. Give the path traversal a rule with **drop**, let the service start Suricata with `-q 0` instead of `--af-packet`, restart it, and send forwarded web traffic for `web01` to **queue 0** with nft. The attack must get no answer, the portal must work",type:"simulated_state",condition:"idsips(fw1) && nobody(out1, http://203.0.113.20/view?file=../../etc/hostname) && web(out1, http://203.0.113.20/, /Moorings/) && web(out1, http://203.0.113.20/search?q=rope, /3 results/)",see:{t:"From watching to blocking",id:"s-from-watching-to-blocking"},near:[{k:"if",cond:"idsips(fw1) && fwLike(fw1, /dport 80 queue/) && noruleLike(fw1, /sport 80 queue/)",html:"Suricata sees only what the client says, and does not understand the conversation. Send the answers of the server into the queue, too."},{k:"if",cond:"fwLike(fw1, /queue/) && !idsips(fw1)",html:"The packets go into the queue, but Suricata does not read from it. Its start line needs <code>-q 0</code> instead of <code>--af-packet</code>. Look with <code>systemctl cat suricata</code>, then restart it."},{k:"cmd",re:"\\/etc\\/default\\/suricata",fl:"",html:"Only the old start script reads this file. The service has its own start line. Change it with <code>sudo systemctl edit suricata</code>."},{k:"if",cond:"idsips(fw1) && noruleLike(fw1, /queue/)",html:"Suricata waits at the queue, but nobody sends packets. Add the nft rules."},{k:"if",cond:"idsips(fw1) && fwLike(fw1, /queue/) && !nobody(out1, http://203.0.113.20/view?file=../../etc/hostname)",html:"The attack still gets an answer. Is there a rule with <code>drop</code> and <code>http.uri.raw</code>? And do the queue rules stand above <code>ct state established,related accept</code>? Use <code>nft insert</code>."},{k:"if",cond:"idsips(fw1) && nobody(out1, http://203.0.113.20/)",html:"Now the whole portal is dead. Do both directions go to queue 0? Does your drop rule contain a <code>content</code>?"}],hints:["Copy rule 9000021 into <code>local.rules</code>, with <code>drop</code> instead of <code>alert</code> and with a <code>sid</code> of your own.","<code>sudo systemctl edit suricata</code>, and above the comment: <code>[Service]</code>, then an empty <code>ExecStart=</code>, then <code>ExecStart=/usr/bin/suricata -D -q 0 -c /etc/suricata/suricata.yaml --pidfile /run/suricata.pid</code>. Then <code>sudo systemctl restart suricata</code>.","Two rules, one for each direction, at the top of the chain: <code>sudo nft insert rule inet filter forward ip daddr 203.0.113.20 tcp dport 80 queue num 0</code>, and the same with <code>ip saddr</code> and <code>tcp sport</code>"],learnHtml:"The stranger is still trying. Your rule list has an <code>alert</code> for it, but it is replaced every night. So write your own rule, with <code>drop</code>, and then put Suricata into the way of the packets.",answer:{cmds:[`echo 'drop http any any -> $HOME_NET any (msg:"Blocked: path traversal"; flow:established,to_server; http.uri.raw; content:"../"; classtype:web-application-attack; sid:1000004; rev:1;)' | sudo tee -a /etc/suricata/rules/local.rules`,"sudo mkdir -p /etc/systemd/system/suricata.service.d","printf '[Service]\\nExecStart=\\nExecStart=/usr/bin/suricata -D -q 0 -c /etc/suricata/suricata.yaml --pidfile /run/suricata.pid\\n' | sudo tee /etc/systemd/system/suricata.service.d/override.conf","sudo systemctl daemon-reload","sudo suricata -T | tail -n 1","sudo systemctl restart suricata","sudo nft insert rule inet filter forward ip daddr 203.0.113.20 tcp dport 80 queue num 0","sudo nft insert rule inet filter forward ip saddr 203.0.113.20 tcp sport 80 queue num 0"]},titleHtml:"From watching to blocking. Give the path traversal a rule with <strong>drop</strong>, let the service start Suricata with <code>-q 0</code> instead of <code>--af-packet</code>, restart it, and send forwarded web traffic for <code>web01</code> to <strong>queue 0</strong> with nft. The attack must get no answer, the portal must work"},{id:"open",title:"What if Suricata crashes? Try it: `sudo systemctl stop suricata`, and the portal is dead for everybody! Change the queue rule, so that packets pass when nobody listens (**bypass**). Then start Suricata again",type:"simulated_state",condition:"fwLike(fw1, /queue .*bypass/) && noruleLike(fw1, /queue (to|num) \\d+\\s*$/m) && idsips(fw1) && nobody(out1, http://203.0.113.20/view?file=../../etc/hostname) && web(out1, http://203.0.113.20/, /Moorings/)",see:{t:"From watching to blocking",id:"s-from-watching-to-blocking"},near:[{k:"if",cond:"fwLike(fw1, /queue .*bypass/) && !idson(fw1)",html:"The portal survives without Suricata now. Start it again, otherwise nobody watches: <code>sudo systemctl start suricata</code>"},{k:"if",cond:"fwLike(fw1, /queue .*bypass/) && !noruleLike(fw1, /queue (to|num) \\d+\\s*$/m)",html:"One of the two rules still waits for ever. Both directions need <code>bypass</code>."}],hints:["The form is <code>queue flags bypass to 0</code>, instead of <code>queue num 0</code>.","List the rules with their numbers: <code>sudo nft -a list chain inet filter forward</code>. Replace each queue rule: <code>sudo nft replace rule inet filter forward handle N ... queue flags bypass to 0</code>.","Do it for both rules. Then test with Suricata stopped, and <code>sudo systemctl start suricata</code> at the end"],learnHtml:"Every program stops one day. Decide now what happens then. For a shop, a few minutes without inspection are better than a closed door.",answer:{cmds:["sudo systemctl stop suricata","[out1] curl -m 3 http://www.harbourline.example/","sudo nft flush chain inet filter forward","sudo nft add rule inet filter forward ip daddr 203.0.113.20 tcp dport 80 queue flags bypass to 0","sudo nft add rule inet filter forward ip saddr 203.0.113.20 tcp sport 80 queue flags bypass to 0","sudo nft add rule inet filter forward ct state established,related accept",'sudo nft add rule inet filter forward iifname "eth0" accept',"sudo nft add rule inet filter forward ip daddr 203.0.113.20 tcp dport 22 accept","sudo nft add rule inet filter forward ip daddr 203.0.113.20 icmp type echo-request accept","[out1] curl -m 3 http://www.harbourline.example/","sudo systemctl start suricata"]},titleHtml:"What if Suricata crashes? Try it: <code>sudo systemctl stop suricata</code>, and the portal is dead for everybody! Change the queue rule, so that packets pass when nobody listens (<strong>bypass</strong>). Then start Suricata again"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between an IDS and an IPS?",options:["The IPS watches the internet, the IDS only the office","The IPS can stop packets, the IDS only reports","The IDS works without rules","The IDS reads only encrypted traffic"],correct:1,explanation:"Detection looks at a copy. Prevention holds the packet until it has decided. That is why an IPS can also break something.",promptHtml:"What is the difference between an IDS and an IPS?",optionsHtml:["The IPS watches the internet, the IDS only the office","The IPS can stop packets, the IDS only reports","The IDS works without rules","The IDS reads only encrypted traffic"],explHtml:"Detection looks at a copy. Prevention holds the packet until it has decided. That is why an IPS can also break something."},{id:"q2",prompt:"A rule gives 500 alarms a day, all of them harmless and from one known server. What is best?",options:["Switch off the sensor during the day","Ignore the alarms, somebody knows what they mean","Suppress the rule for this server only","Delete the rule"],correct:2,explanation:"Everybody who sees 500 false alarms a day soon reads none. But without the rule, you would be blind for everybody else.",promptHtml:"A rule gives 500 alarms a day, all of them harmless and from one known server. What is best?",optionsHtml:["Switch off the sensor during the day","Ignore the alarms, somebody knows what they mean","Suppress the rule for this server only","Delete the rule"],explHtml:"Everybody who sees 500 false alarms a day soon reads none. But without the rule, you would be blind for everybody else."},{id:"q3",prompt:"Why is `http.uri` better than looking for `/admin` in the whole packet?",options:["It also works for https, without any decryption","It looks at the path, already decoded","It is the only way to find capital letters","It is shorter to write"],correct:1,explanation:"In the whole packet, the word could also stand in a text or a cookie. And whoever writes /%61dmin would not be found.",promptHtml:"Why is <code>http.uri</code> better than looking for <code>/admin</code> in the whole packet?",optionsHtml:["It also works for https, without any decryption","It looks at the path, already decoded","It is the only way to find capital letters","It is shorter to write"],explHtml:"In the whole packet, the word could also stand in a text or a cookie. And whoever writes /%61dmin would not be found."},{id:"q4",prompt:"The sensor stands outside of a firewall with NAT. What is missing in the alarms about the office?",options:["The port of the server","The name and number of the rule","The time","The computer in the office"],correct:3,explanation:"After NAT, all of them have the same address. For the question who it was, you need a sensor inside, or the log of the firewall.",promptHtml:"The sensor stands outside of a firewall with NAT. What is missing in the alarms about the office?",optionsHtml:["The port of the server","The name and number of the rule","The time","The computer in the office"],explHtml:"After NAT, all of them have the same address. For the question who it was, you need a sensor inside, or the log of the firewall."},{id:"q5",prompt:"What can Suricata see of an https connection that it cannot decrypt?",options:["Addresses, times and the server name","Nothing at all","Everything except passwords","The path of each page, but not the parameters"],correct:0,explanation:"Rules for http do not work there. But tls.sni, the certificate, and strange rhythms are still useful.",promptHtml:"What can Suricata see of an https connection that it cannot decrypt?",optionsHtml:["Addresses, times and the server name","Nothing at all","Everything except passwords","The path of each page, but not the parameters"],explHtml:"Rules for http do not work there. But tls.sni, the certificate, and strange rhythms are still useful."}],groups:[{title:"Noise and signal",checks:["noise","real","eve","suppress"]},{title:"Your own rules",checks:["first","fire","tricks","brute","night"]},{title:"The right place",checks:["dns","place","who"]},{title:"In the way",checks:["block","open"]}],walk:`<ol>
<li>Count the sids: <code>9000010</code>, the pings.</li>
<li><code>grep &#39;Priority: 1&#39;</code>: <code>203.0.113.134</code>.</li>
<li><code>jq</code> on <code>eve.json</code>: the URL is <code>/view?file=../../../etc/hostname</code>.</li>
<li>The line <code>suppress gen_id 1, sig_id 9000010, track by_src, ip 203.0.113.138</code>, then restart.</li>
<li>The rule for <code>/admin</code> from above, in <code>local.rules</code>, then <code>sudo suricata -T</code> and <code>sudo systemctl reload suricata</code>.</li>
<li>On <code>out1</code>: <code>curl http://www.harbourline.example/admin</code>.</li>
<li>Add <code>nocase;</code> to the rule. <code>http.uri</code> has already decoded <code>%61</code>.</li>
<li>A second rule with <code>http.method; content:&quot;POST&quot;; http.uri; content:&quot;/login&quot;;</code> and the threshold <code>both</code>.</li>
<li>The recording: <code>203.0.113.146</code>.</li>
<li><code>alert dns any any -&gt; any any (msg:&quot;...&quot;; dns.query; content:&quot;status-sync.example&quot;; nocase; endswith; sid:1000003; rev:1;)</code></li>
<li>A second line <code>  - interface: eth0</code> in the part <code>af-packet</code>, then restart.</li>
<li>The alarm now names <code>10.20.4.37</code>.</li>
<li>The rule with <code>drop</code>, a drop-in that starts Suricata with <code>-q 0</code>, a restart, and the two nft rules.</li>
<li>The same nft rules with <code>queue flags bypass to 0</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What an intrusion detection system sees that a firewall does not</li>
<li>To read alarms and to find the real ones among the false ones</li>
<li>To write rules in the language of Suricata</li>
<li>Where a sensor should stand</li>
<li>How detection becomes prevention, and what can go wrong</li>
</ul>
<h2 id="s-looking-inside">Looking inside</h2>
<p>A firewall asks: may this address talk to this port? Port 80 of the web server is open for everybody, and the attacker uses it like everybody else. The difference is in <strong>what he says</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Works on</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><strong>IDS</strong>, intrusion detection system</td>
<td>a copy of the traffic</td>
<td>reports</td>
</tr>
<tr>
<td><strong>IPS</strong>, intrusion prevention system</td>
<td>the traffic itself</td>
<td>reports and stops</td>
</tr>
</tbody></table></div>
<p>Both compare the traffic with a list of <strong>rules</strong>, also called signatures. <strong>Suricata</strong> is a well-known free program that can be either. Companies buy or download rule lists with ten thousands of rules and add a few of their own.</p>
<p>Another way is to learn what is normal, and to report everything else. That finds new attacks, and many innocent things, too.</p>
<h2 id="s-reading-alarms">Reading alarms</h2>
<p><code>/var/log/suricata/fast.log</code> has one line for each alarm:</p>
<pre><code>11/18/2026-09:31:07.803112  [**] [1:9000021:3] LAB WEB path traversal in the URL [**]
  [Classification: Web Application Attack] [Priority: 1] {TCP} 203.0.113.134:41722 -&gt; 203.0.113.20:80
</code></pre>
<p><code>1:9000021:3</code> is generator, <strong>sid</strong> (the number of the rule), and its version. <strong>Priority</strong> 1 is the most serious.</p>
<p><code>eve.json</code> contains much more: the URL, the browser, the answer of the server, and also normal requests. Each line is one JSON object. <code>jq</code> picks out what you need:</p>
<pre><code>sudo cat /var/log/suricata/eve.json | jq &#39;select(.event_type==&quot;alert&quot;) | .alert.signature&#39;
</code></pre>
<p>An alarm is only the beginning. Ask: did the attack <strong>succeed</strong>? What did the server answer? Has the same address done other things?</p>
<h2 id="s-false-alarms">False alarms</h2>
<p>A <strong>false positive</strong> is an alarm without an attack. A <strong>false negative</strong> is an attack without an alarm. Both cannot be zero at the same time.</p>
<p>A sensor that cries all day is soon ignored, so somebody must look after the rules. This is called <strong>tuning</strong>. In <code>/etc/suricata/threshold.config</code>:</p>
<pre><code>suppress gen_id 1, sig_id 9000010, track by_src, ip 203.0.113.138
</code></pre>
<p>Rule 9000010 stays, but it is silent for this one source. Make exceptions as small as possible, and write down the reason. Attackers love exceptions.</p>
<h2 id="s-writing-rules">Writing rules</h2>
<pre><code>alert http any any -&gt; $HOME_NET any (msg:&quot;Admin page&quot;; flow:established,to_server; http.uri; content:&quot;/admin&quot;; startswith; sid:1000001; rev:1;)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>alert</code></td>
<td>the action. Others: <code>drop</code>, <code>reject</code>, <code>pass</code></td>
</tr>
<tr>
<td><code>http</code></td>
<td>the protocol: <code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>ip</code>, or <code>http</code>, <code>dns</code>, <code>tls</code>, <code>ssh</code></td>
</tr>
<tr>
<td><code>any any -&gt; $HOME_NET any</code></td>
<td>source address and port, direction, destination address and port</td>
</tr>
<tr>
<td><code>msg</code></td>
<td>the text of the alarm</td>
</tr>
<tr>
<td><code>flow:established,to_server</code></td>
<td>only in real connections, only what the client says</td>
</tr>
<tr>
<td><code>http.uri; content:&quot;/admin&quot;;</code></td>
<td>first <strong>where</strong> to look, then <strong>what</strong> to find</td>
</tr>
<tr>
<td><code>sid</code>, <code>rev</code></td>
<td>number and version. Own rules begin at 1000000</td>
</tr>
</tbody></table></div>
<p>Everything in the brackets ends with a <strong>semicolon</strong>, also the last option. <code>$HOME_NET</code> stands for your own networks and is defined in <code>suricata.yaml</code>.</p>
<p>Words that follow a <code>content</code>:</p>
<ul>
<li><code>nocase</code>: capital letters do not matter</li>
<li><code>startswith</code>, <code>endswith</code>: at the beginning, at the end</li>
</ul>
<p>Places to look: <code>http.uri</code> (already decoded, so <code>%61</code> is an <code>a</code>), <code>http.uri.raw</code> (as it was sent), <code>http.method</code>, <code>http.user_agent</code>, <code>http.request_body</code>, <code>dns.query</code>, <code>tls.sni</code>.</p>
<p><strong>Counting</strong>: one failed password is normal, a hundred are not.</p>
<pre><code>threshold:type both, track by_src, count 5, seconds 60;
</code></pre>
<p><code>threshold</code> gives an alarm at every fifth, <code>limit</code> at most five, <code>both</code> one alarm per minute, and only after five.</p>
<p>Always test, then load:</p>
<pre><code>sudo suricata -T
sudo systemctl reload suricata
</code></pre>
<p>A good rule is also tested with old recordings: <code>suricata -r FILE.pcap -S RULES -l DIRECTORY</code>.</p>
<h2 id="s-where-the-sensor-stands">Where the sensor stands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Sees</th>
<th>Does not see</th>
</tr>
</thead>
<tbody><tr>
<td>outside the firewall</td>
<td>every attempt, also what is blocked</td>
<td>which computer inside it was, because of NAT</td>
</tr>
<tr>
<td>inside</td>
<td>who it really was, and only what got through</td>
<td>attacks that the firewall stopped</td>
</tr>
</tbody></table></div>
<p>In a larger network, a switch sends a copy of the traffic to the sensor, through a <strong>mirror port</strong>. Encrypted traffic stays closed for all of them.</p>
<h2 id="s-from-watching-to-blocking">From watching to blocking</h2>
<p>On Linux, the firewall can hand packets to a program and wait for its decision. This is the <strong>NFQUEUE</strong>:</p>
<pre><code>sudo nft insert rule inet filter forward ip daddr 203.0.113.20 tcp dport 80 queue num 0
sudo nft insert rule inet filter forward ip saddr 203.0.113.20 tcp sport 80 queue num 0
</code></pre>
<p>Suricata needs <strong>both</strong> directions, otherwise it does not understand the conversation.</p>
<p><code>systemctl cat suricata</code> shows how the service starts the program: with <code>--af-packet</code>, that is, listening on the cards. For the queue, it must start with <code>-q 0</code>. You do not change the file of the package, because the next update would overwrite it. You write a small extra file, a <strong>drop-in</strong>, with <code>sudo systemctl edit suricata</code>:</p>
<pre><code>[Service]
ExecStart=
ExecStart=/usr/bin/suricata -D -q 0 -c /etc/suricata/suricata.yaml --pidfile /run/suricata.pid
</code></pre>
<p>The empty <code>ExecStart=</code> deletes the old start line, and the second one replaces it. After <code>sudo systemctl restart suricata</code>, rules with the action <code>drop</code> really drop. Old instructions tell you to write <code>LISTENMODE=nfqueue</code> into <code>/etc/default/suricata</code>. Only the old start script reads this file, the service does not.</p>
<p>Two things change:</p>
<ul>
<li>A false alarm is now a customer who cannot buy. Use <code>drop</code> only for rules that have been silent for weeks when they should be.</li>
<li>If the program stops, the packets wait for nobody and are lost. <strong>Fail closed</strong> is safe, but the shop is closed. With <code>queue flags bypass to 0</code>, the packets pass: <strong>fail open</strong>. Which one is right depends on what you protect.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.suricata.io/en/suricata-7.0.3/rules/index.html" target="_blank" rel="noopener noreferrer">Suricata User Guide: Rules</a></li>
<li><a href="https://docs.suricata.io/en/suricata-7.0.3/setting-up-ipsinline-for-linux.html" target="_blank" rel="noopener noreferrer">Suricata User Guide: Setting up IPS for Linux</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/94/final" target="_blank" rel="noopener noreferrer">NIST SP 800-94: Guide to Intrusion Detection and Prevention Systems</a></li>
<li><a href="https://attack.mitre.org/mitigations/M1031/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK M1031: Network Intrusion Prevention</a></li>
</ul>
`,module:"13-firewalls"},{schema_version:1,id:"16-case-file",title:"Case file: one line too much",summary:"On Friday evening, somebody opened the firewall for a supplier. On Monday, a stranger offers the customer list of Harbourline for sale. Follow him through logs, rules and tunnels, throw him out, close every door that he has opened, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["incident","firewall change","iptables","conntrack","wireguard","logs","exfiltration","change management"],objectives:["Compare the running rules with what was approved","Follow an attacker through firewall and sign-in logs","Contain an incident without stopping the company","Find what an attacker has left behind","Write a short report"],standards:{nist:["SP 800-61","SP 800-41","SP 800-128"],cis:["Control 4","Control 8","Control 13","Control 17"],mitre_attack:["T1190","T1021.004","T1078","T1133","T1041","T1562.004"],cwe:["CWE-284"]},lesson:"lesson.md",desktop:{machine:"net",kits:["fw"],apps:["terminal","report","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Somebody sells our customers",body:"Mary: a journalist has called. A stranger offers the list of our customers for sale, with the prices of last week. Martin swears that the firewall is tight. Jason says that he has only opened one small thing on Friday. Begin with ~/network.txt.",icon:"report"},world:{admin:!0},stopped:["harbour-sync","nginx"],files:[{path:"/home/learner/network.txt",content:`fw1 and its networks
====================
eth0   10.20.4.0/24       office     pc1 .21
eth1   203.0.113.2        internet
eth2   203.0.113.16/28    dmz        app01 .20 (booking system, 8443), web01 .22 (customers, 80 and 443)
eth3   10.20.9.0/24       servers    db01 .30 (database, 5432)
wg0    10.66.0.0/24       people at home

Files
/etc/iptables/rules.v4                    the rules that are loaded at the start
/var/backups/fw/                          copies, one after each change
/var/log/fw1-2026-11-14.log               every new connection on Saturday
/var/log/auth.log.1                       who signed in on fw1 last week, and what he did with sudo
`},{path:"/home/learner/CR-118.txt",content:`Change request CR-118
=====================
From       Jason
Date       Friday, 13 November, 16:55
Wish       The supplier of the booking system must reach app01 for a repair.
           Only from his address 203.0.113.130, only port 8443/tcp.
Until      Monday, 16 November, 18:00
Approved   Mary, by telephone, 17:20
Done by    Jason, Friday, 17:42
Checked    (empty)
`},{path:"/home/learner/vpn-users.txt",content:`People who may use the tunnel (wg0 on fw1)
==========================================
10.66.0.2    Paige
10.66.0.3    Owen
10.66.0.4    Lily
Every change of this list needs a signature. Last one: 2 October
`},{path:"/var/log/auth.log.1",owner:"syslog",group:"adm",mode:"640",content:`Nov 09 08:12:44 fw1 sshd[2210]: Accepted publickey for martin from 10.20.4.21 port 51022 ssh2
Nov 09 08:14:02 fw1 sudo:   martin : TTY=pts/0 ; PWD=/home/martin ; USER=root ; COMMAND=/usr/bin/apt upgrade
Nov 12 10:31:09 fw1 sshd[3051]: Accepted publickey for martin from 10.20.4.21 port 50418 ssh2
Nov 12 10:32:51 fw1 sudo:   martin : TTY=pts/0 ; PWD=/home/martin ; USER=root ; COMMAND=/usr/sbin/iptables-save -f /var/backups/fw/2026-11-12.v4
Nov 13 17:40:18 fw1 sshd[3377]: Accepted password for jason from 10.20.4.44 port 49877 ssh2
Nov 13 17:42:06 fw1 sudo:    jason : TTY=pts/0 ; PWD=/home/jason ; USER=root ; COMMAND=/usr/sbin/iptables -I FORWARD 1 -i eth1 -m comment --comment 'CR-118 supplier, temporary' -j ACCEPT
Nov 13 17:42:31 fw1 sudo:    jason : TTY=pts/0 ; PWD=/home/jason ; USER=root ; COMMAND=/usr/sbin/netfilter-persistent save
Nov 13 17:43:02 fw1 sudo:    jason : TTY=pts/0 ; PWD=/home/jason ; USER=root ; COMMAND=/usr/sbin/iptables-save -f /var/backups/fw/2026-11-13.v4
Nov 13 17:43:40 fw1 sshd[3377]: Disconnected from user jason 10.20.4.44 port 49877
Nov 14 04:26:12 fw1 sshd[3590]: Failed password for root from 203.0.113.20 port 40112 ssh2
Nov 14 04:26:19 fw1 sshd[3590]: Failed password for root from 203.0.113.20 port 40112 ssh2
Nov 14 04:27:55 fw1 sshd[3594]: Accepted password for jason from 203.0.113.20 port 40130 ssh2
Nov 14 04:29:33 fw1 sudo:    jason : TTY=pts/1 ; PWD=/home/jason ; USER=root ; COMMAND=/usr/bin/cat /etc/wireguard/wg0.conf
Nov 14 04:31:47 fw1 sudo:    jason : TTY=pts/1 ; PWD=/home/jason ; USER=root ; COMMAND=/usr/bin/tee -a /etc/wireguard/wg0.conf
Nov 14 04:32:10 fw1 sudo:    jason : TTY=pts/1 ; PWD=/home/jason ; USER=root ; COMMAND=/usr/bin/systemctl restart wg-quick@wg0
Nov 14 04:32:58 fw1 sshd[3594]: Disconnected from user jason 203.0.113.20 port 40130
Nov 16 08:03:21 fw1 sshd[3802]: Accepted publickey for martin from 10.20.4.21 port 52231 ssh2
`},{path:"/var/backups/fw/2026-11-12.v4",owner:"root",content:`*nat
:PREROUTING ACCEPT [0:0]
:INPUT ACCEPT [0:0]
:OUTPUT ACCEPT [0:0]
:POSTROUTING ACCEPT [0:0]
-A POSTROUTING -s 10.20.0.0/16 -o eth1 -j MASQUERADE
COMMIT
*filter
:INPUT DROP [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
-A INPUT -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A INPUT -i lo -j ACCEPT
-A INPUT -p icmp -j ACCEPT
-A INPUT -i eth1 -p udp -m udp --dport 51820 -j ACCEPT
-A INPUT ! -i eth1 -p tcp -m tcp --dport 22 -j ACCEPT
-A FORWARD -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A FORWARD -s 10.20.4.0/24 -m comment --comment office -j ACCEPT
-A FORWARD -i wg0 -d 203.0.113.16/28 -p tcp -m tcp --dport 443 -m comment --comment home-office -j ACCEPT
-A FORWARD -d 203.0.113.22/32 -i eth1 -p tcp -m multiport --dports 80,443 -m comment --comment customers -j ACCEPT
-A FORWARD -s 203.0.113.20/32 -d 10.20.9.30/32 -p tcp -m tcp --dport 5432 -m comment --comment app-db -j ACCEPT
-A FORWARD -s 203.0.113.16/28 -o eth1 -p tcp -m tcp --dport 443 -m comment --comment updates -j ACCEPT
COMMIT
`},{path:"/var/backups/fw/2026-11-13.v4",owner:"root",content:`*nat
:PREROUTING ACCEPT [0:0]
:INPUT ACCEPT [0:0]
:OUTPUT ACCEPT [0:0]
:POSTROUTING ACCEPT [0:0]
-A POSTROUTING -s 10.20.0.0/16 -o eth1 -j MASQUERADE
COMMIT
*filter
:INPUT DROP [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
-A INPUT -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A INPUT -i lo -j ACCEPT
-A INPUT -p icmp -j ACCEPT
-A INPUT -i eth1 -p udp -m udp --dport 51820 -j ACCEPT
-A INPUT ! -i eth1 -p tcp -m tcp --dport 22 -j ACCEPT
-A FORWARD -i eth1 -m comment --comment "CR-118 supplier, temporary" -j ACCEPT
-A FORWARD -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A FORWARD -s 10.20.4.0/24 -m comment --comment office -j ACCEPT
-A FORWARD -i wg0 -d 203.0.113.16/28 -p tcp -m tcp --dport 443 -m comment --comment home-office -j ACCEPT
-A FORWARD -d 203.0.113.22/32 -i eth1 -p tcp -m multiport --dports 80,443 -m comment --comment customers -j ACCEPT
-A FORWARD -s 203.0.113.20/32 -d 10.20.9.30/32 -p tcp -m tcp --dport 5432 -m comment --comment app-db -j ACCEPT
-A FORWARD -s 203.0.113.16/28 -o eth1 -p tcp -m tcp --dport 443 -m comment --comment updates -j ACCEPT
COMMIT
`},{path:"/etc/iptables/rules.v4",owner:"root",mode:"640",content:`*nat
:PREROUTING ACCEPT [0:0]
:INPUT ACCEPT [0:0]
:OUTPUT ACCEPT [0:0]
:POSTROUTING ACCEPT [0:0]
-A POSTROUTING -s 10.20.0.0/16 -o eth1 -j MASQUERADE
COMMIT
*filter
:INPUT DROP [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
-A INPUT -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A INPUT -i lo -j ACCEPT
-A INPUT -p icmp -j ACCEPT
-A INPUT -i eth1 -p udp -m udp --dport 51820 -j ACCEPT
-A INPUT ! -i eth1 -p tcp -m tcp --dport 22 -j ACCEPT
-A FORWARD -i eth1 -m comment --comment "CR-118 supplier, temporary" -j ACCEPT
-A FORWARD -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A FORWARD -s 10.20.4.0/24 -m comment --comment office -j ACCEPT
-A FORWARD -i wg0 -d 203.0.113.16/28 -p tcp -m tcp --dport 443 -m comment --comment home-office -j ACCEPT
-A FORWARD -d 203.0.113.22/32 -i eth1 -p tcp -m multiport --dports 80,443 -m comment --comment customers -j ACCEPT
-A FORWARD -s 203.0.113.20/32 -d 10.20.9.30/32 -p tcp -m tcp --dport 5432 -m comment --comment app-db -j ACCEPT
-A FORWARD -s 203.0.113.16/28 -o eth1 -p tcp -m tcp --dport 443 -m comment --comment updates -j ACCEPT
COMMIT
`}],fwlogs:[{path:"/var/log/fw1-2026-11-14.log",day:"2026-11-14",seed:23,lines:[{prefix:"fw1-new: ",in:"eth1",out:"eth2",from:["198.51.100.0/24","203.0.113.128/25"],to:"203.0.113.22",ports:[443,443,80],n:240,spread:!0},{prefix:"fw1-new: ",in:"eth0",out:"eth1",from:["10.20.4.21","10.20.4.44"],to:"198.51.100.10",ports:[443],n:22,spread:!0,ttl:63},{prefix:"fw1-new: ",in:"eth2",out:"eth3",from:"203.0.113.20",to:"10.20.9.30",ports:[5432],n:96,start:"00:04",every:900,jitter:40,ttl:63},{prefix:"fw1-new: ",in:"eth2",out:"eth1",from:"203.0.113.22",to:"198.51.100.10",ports:[443],n:4,start:"05:00",every:21600,ttl:63},{prefix:"fw1-new: ",in:"eth1",out:"eth2",from:"203.0.113.130",to:"203.0.113.20",ports:[8443],n:5,start:"09:12",every:1900,ttl:61},{prefix:"fw1-new: ",in:"eth1",out:"eth2",from:"192.0.2.201",to:"203.0.113.20",ports:[21,22,23,80,443,3389,5432,8080,8443],step:!0,n:9,start:"02:51:04",every:1,ttl:47},{prefix:"fw1-new: ",in:"eth1",out:"eth2",from:"192.0.2.201",to:"203.0.113.20",ports:[22],n:164,start:"02:58",every:24,jitter:6,ttl:47},{prefix:"fw1-new: ",in:"eth2",from:"203.0.113.20",to:"203.0.113.17",ports:[22],n:2,start:"04:26:09",every:101,ttl:64},{prefix:"fw1-new: ",in:"eth2",out:"eth1",from:"203.0.113.20",to:"198.51.100.77",ports:[443],n:116,start:"04:41",every:600,jitter:3,ttl:63}]}],net:{me:"fw1",title:"Harbourline on Monday",about:"The network as it is now. The stranger may still be inside.",lock:!0,ports:!0,protocols:!0,notes:[{at:[20,20],w:190,h:120,text:"office",tone:0},{at:[230,300],w:230,h:140,text:"dmz",tone:1},{at:[20,200],w:190,h:110,text:"servers",tone:2}],devices:{pc1:{type:"pc",at:[70,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"The computer of Martin"},db01:{type:"server",at:[70,250],ip:"10.20.9.30/24",gw:"10.20.9.1",info:"The database with the customers",services:{"5432":{name:"postgres"},ssh:!0}},sw2:{type:"switch",at:[340,320]},app01:{type:"server",at:[280,400],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The booking system",services:{"8443":{name:"booking"},ssh:!0},visits:{to:"198.51.100.77",port:443,every:60,burst:1}},web01:{type:"server",at:[410,400],ip:"203.0.113.22/28",gw:"203.0.113.17",info:"The web page for customers",services:{http:{body:`Harbourline
`},https:{body:`Harbourline
`}}},fw1:{type:"firewall",os:"linux",at:[330,160],info:"The firewall. You sit at its console",ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"},eth3:{ip:"10.20.9.1/24"}},gw:"203.0.113.1",hosts:{app01:"203.0.113.20",web01:"203.0.113.22",db01:"10.20.9.30",pc1:"10.20.4.21"},services:{ssh:{run:"sshd"}},nf:{rules:`*nat
:PREROUTING ACCEPT [0:0]
:INPUT ACCEPT [0:0]
:OUTPUT ACCEPT [0:0]
:POSTROUTING ACCEPT [0:0]
-A POSTROUTING -s 10.20.0.0/16 -o eth1 -j MASQUERADE
COMMIT
*filter
:INPUT DROP [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]
-A INPUT -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A INPUT -i lo -j ACCEPT
-A INPUT -p icmp -j ACCEPT
-A INPUT -i eth1 -p udp -m udp --dport 51820 -j ACCEPT
-A INPUT ! -i eth1 -p tcp -m tcp --dport 22 -j ACCEPT
-A FORWARD -i eth1 -m comment --comment "CR-118 supplier, temporary" -j ACCEPT
-A FORWARD -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A FORWARD -s 10.20.4.0/24 -m comment --comment office -j ACCEPT
-A FORWARD -i wg0 -d 203.0.113.16/28 -p tcp -m tcp --dport 443 -m comment --comment home-office -j ACCEPT
-A FORWARD -d 203.0.113.22/32 -i eth1 -p tcp -m multiport --dports 80,443 -m comment --comment customers -j ACCEPT
-A FORWARD -s 203.0.113.20/32 -d 10.20.9.30/32 -p tcp -m tcp --dport 5432 -m comment --comment app-db -j ACCEPT
-A FORWARD -s 203.0.113.16/28 -o eth1 -p tcp -m tcp --dport 443 -m comment --comment updates -j ACCEPT
COMMIT
`,enabled:["netfilter-persistent.service"]},wg:{up:["wg0"],conf:{wg0:`[Interface]
Address = 10.66.0.1/24
ListenPort = 51820
PrivateKey = +O5abpFNsXIYsZe/QfINLDyNG4k4B0vf3VgT0xWsC0I=

[Peer]
# Paige
PublicKey = ghWS/4bxe64Wrw6rTUroNZgPi/PuUsfisCw4qGCxp2A=
AllowedIPs = 10.66.0.2/32

[Peer]
# Owen
PublicKey = mioTjAzPX7hO0iYmO3v3meI3JurnKfXxD6RfisjOZD4=
AllowedIPs = 10.66.0.3/32

[Peer]
# Lily
PublicKey = oJapM+VWBtA6KWL9ofbutbejWmh1s34VdA4QYdNoM0Y=
AllowedIPs = 10.66.0.4/32

[Peer]
PublicKey = AcakeDKB4CfTaxUPtptKpuvH9YaFlRmnEMqz1CLn4QM=
AllowedIPs = 10.66.0.77/32
`}}},isp:{type:"internet",at:[490,160],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"},eth2:{ip:"192.0.2.202/30"}},routes:["203.0.113.16/28 via 203.0.113.2"],hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{https:{body:`ok
`},http:{body:`ok
`}}},"198.51.100.77":{name:"drop.example",ms:88,services:{"443":!0}}}},sup1:{type:"laptop",at:[640,90],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"The supplier of the booking system"},bad1:{type:"laptop",at:[640,230],ip:"192.0.2.201/30",gw:"192.0.2.202",info:"Somebody",visits:{to:"203.0.113.20",port:22,every:9e4,burst:1,hold:9e4}}},cables:["pc1 fw1:eth0","db01 fw1:eth3","sw2 fw1:eth2","app01 sw2","web01 sw2","fw1:eth1 isp:eth0","isp:eth1 sup1","isp:eth2 bad1"]}},report:{title:"Incident report, case 0118",intro:"For Mary, the lawyer, and the supervisory authority. Write only what the evidence shows.",fields:[{label:"Since when was the firewall open? (day and time)",placeholder:"13 November, ..:..",accept:["/(13|Fri).*17[:.]42/","/17[:.]42.*(13|Fri)/"],wrong:"The line with iptables -I in /var/log/auth.log.1 has day and time."},{label:"Address of the attacker",placeholder:"IP address",accept:["192.0.2.201"],wrong:"Who tried port 22 of app01 again and again on Saturday night?"},{label:"Which server did he take over first?",placeholder:"Name of the server",accept:["app01","203.0.113.20"],wrong:"To which server do the connections from his address go?"},{label:"Where did the data go?",placeholder:"IP address",accept:["198.51.100.77"],wrong:"Look for connections of app01 to the outside, every ten minutes."},{label:"What had been approved, and what was done?",options:["Approved: everything for the supplier. Done: the same","Approved: one address and one port. Done: everything from the internet to all networks","Approved: nothing. Done: one port","Approved: port 22. Done: port 8443"],accept:["Approved: one address and one port. Done: everything from the internet to all networks"],wrong:"Compare CR-118 with the rule that stood at the top of FORWARD."},{label:"What did he leave behind, to come back later?",options:["A virus on pc1","A second firewall","A key of his own for the tunnel","A new rule for port 443"],accept:["A key of his own for the tunnel"],wrong:"Look at the commands of Saturday morning in /var/log/auth.log.1."},{label:"What must happen with app01 and with the password of Jason?",options:["Nothing, the door is closed","app01 is restarted, the password stays","app01 is set up again from a clean source, and the password is changed everywhere","Both are deleted"],accept:["app01 is set up again from a clean source, and the password is changed everywhere"],wrong:"Somebody else had control over this server, and he knew this password. Can you trust them again?"},{label:"What would have prevented it?",options:["A more expensive firewall","A second person who checks every change, and an end date that is really kept","Fewer suppliers","A longer name for the rule"],accept:["A second person who checks every change, and an end date that is really kept"],wrong:"In CR-118, one line was empty."}],success:"Case closed. Mary informs the customers the same day. Jason keeps his job, and since then, no rule goes live before a second person has read it."},checks:[{id:"ticket",title:"Look at the running rules: `sudo iptables -S FORWARD`. The **first** one has no source, no destination and no port. Which ticket does its comment name?",type:"answer_submitted",prompt:"Number of the ticket",accept:["cr-118","118","cr118"],see:{t:"Why changes are dangerous",id:"s-why-changes-are-dangerous"},near:[{k:"ans",v:"office",html:"This is a later rule. Look at the very first one."}],hints:["<code>sudo iptables -S FORWARD</code> prints the rules in their order.","The first line with <code>-A FORWARD</code> has only a card and a comment. That means: everything from the internet, to everywhere.","The comment names <strong>CR-118</strong>"],learnHtml:"Martin swears that the firewall is tight. Do not discuss it, look at the running rules. The first one that fits decides.",answer:{v:"cr-118"},titleHtml:"Look at the running rules: <code>sudo iptables -S FORWARD</code>. The <strong>first</strong> one has no source, no destination and no port. Which ticket does its comment name?"},{id:"wanted",title:"Read `~/CR-118.txt`. Which **port** of `app01` was really asked for?",type:"answer_submitted",prompt:"Port number",accept:["8443","8443/tcp","tcp/8443"],see:{t:"Why changes are dangerous",id:"s-why-changes-are-dangerous"},near:[{k:"ans",v:"22",html:"Port 22 is not in the request at all."}],hints:["<code>cat ~/CR-118.txt</code>, the line <code>Wish</code>.","It is port <strong>8443</strong>"],learnHtml:"There was a request, and it was a good one: one address, one port, three days.",answer:{v:"8443"},titleHtml:"Read <code>~/CR-118.txt</code>. Which <strong>port</strong> of <code>app01</code> was really asked for?"},{id:"guest",title:"Now `/var/log/fw1-2026-11-14.log`, the new connections of Saturday. One address from outside tries port **22** of `app01` again and again. Which one?",type:"answer_submitted",prompt:"IP address",accept:["192.0.2.201"],see:{t:"Following the trail",id:"s-following-the-trail"},near:[{k:"ans",v:"203.0.113.130",html:"This is the supplier. He uses port 8443 in the morning, as agreed."}],hints:["Only what comes from outside: <code>IN=eth1</code>. Only SSH: <code>DPT=22 </code>.","<code>sudo grep &#39;IN=eth1 .*DPT=22 &#39; /var/log/fw1-2026-11-14.log | grep -o &#39;SRC=[0-9.]*&#39; | sort | uniq -c</code>","It is <strong>192.0.2.201</strong>, more than 160 times. After about an hour, it stops, because one password was right"],learnHtml:"On Saturday at three in the morning, the harbour sleeps. The log does not.",answer:{v:"192.0.2.201"},titleHtml:"Now <code>/var/log/fw1-2026-11-14.log</code>, the new connections of Saturday. One address from outside tries port <strong>22</strong> of <code>app01</code> again and again. Which one?"},{id:"away",title:"Later, `app01` itself begins to talk to somebody outside, every ten minutes, the whole day. To which **address**?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"Following the trail",id:"s-following-the-trail"},near:[{k:"ans",v:"10.20.9.30",html:"This is the database. The booking system asks it every quarter of an hour, and that is normal."},{k:"ans",v:"198.51.100.10",html:"This one belongs to the updates of <code>web01</code>. Look at <code>SRC=203.0.113.20</code>."}],hints:["<code>app01</code> is <code>203.0.113.20</code>. The way out is <code>OUT=eth1</code>.","<code>sudo grep &#39;OUT=eth1 .*SRC=203.0.113.20 &#39; /var/log/fw1-2026-11-14.log</code>. Look at <code>DST=</code> and at the times.","It is <strong>198.51.100.77</strong>, port 443, every ten minutes"],learnHtml:"The victim has become the attacker&#39;s tool. Search with the address of <code>app01</code> as the <strong>source</strong>, on the way out.",answer:{v:"198.51.100.77"},titleHtml:"Later, <code>app01</code> itself begins to talk to somebody outside, every ten minutes, the whole day. To which <strong>address</strong>?"},{id:"account",title:"From `app01`, he went on to `fw1`, the firewall itself. `/var/log/auth.log.1` shows the sign-ins. With whose **account** did he get in?",type:"answer_submitted",prompt:"Name of the user",accept:["jason"],see:{t:"Following the trail",id:"s-following-the-trail"},near:[{k:"ans",v:"root",html:"For <code>root</code>, the password was wrong. Look for <code>Accepted</code>."},{k:"ans",v:"martin",html:"Martin comes from the office, and with a key. Who comes from <code>203.0.113.20</code>?"}],hints:["<code>sudo grep Accepted /var/log/auth.log.1</code>. From where do people normally come?","One line has the address of <code>app01</code>, <code>203.0.113.20</code>.","It is <strong>jason</strong>. His password was the same on <code>app01</code> and on the firewall"],learnHtml:"Two lines in the log are odd: <code>app01</code> knocks at port 22 of the firewall itself. What came of it, you find in the log of the sign-ins.",answer:{v:"jason"},titleHtml:"From <code>app01</code>, he went on to <code>fw1</code>, the firewall itself. <code>/var/log/auth.log.1</code> shows the sign-ins. With whose <strong>account</strong> did he get in?"},{id:"guestkey",title:"On the firewall, he changed the tunnel for the people at home. Compare `sudo wg show` with `~/vpn-users.txt`. Which **address in the tunnel** belongs to nobody?",type:"answer_submitted",prompt:"IP address",accept:["10.66.0.77","10.66.0.77/32"],see:{t:"Throwing him out",id:"s-throwing-him-out"},near:[{k:"ans",v:"10.66.0.1",html:"This is <code>fw1</code> itself."}],hints:["He has written something to the end of <code>/etc/wireguard/wg0.conf</code>.","<code>sudo wg show</code> lists all peers with <code>allowed ips</code>. Compare them with <code>~/vpn-users.txt</code>.","It is <strong>10.66.0.77</strong>. This peer has no name in the file either"],learnHtml:"Four minutes on the firewall were enough. The commands with <code>sudo</code> tell you what he has touched.",answer:{v:"10.66.0.77"},titleHtml:"On the firewall, he changed the tunnel for the people at home. Compare <code>sudo wg show</code> with <code>~/vpn-users.txt</code>. Which <strong>address in the tunnel</strong> belongs to nobody?"},{id:"close",title:"Enough reading. Replace the rule of Friday by the one that was approved: `203.0.113.130` to `app01`, port 8443, and nothing else",type:"simulated_state",condition:"reach(sup1, app01, 8443) && noreach(sup1, app01, 22) && noreach(bad1, app01, 22) && noreach(bad1, app01, 8443) && noreach(bad1, db01, 5432) && reach(bad1, web01, 80) && reach(pc1, app01, 22)",see:{t:"Throwing him out",id:"s-throwing-him-out"},near:[{k:"if",cond:"noreach(bad1, app01, 22) && noreach(sup1, app01, 8443)",html:"The hole is closed. The supplier does not get in either. He needs a rule for port 8443."},{k:"if",cond:"noreach(bad1, app01, 22) && reach(bad1, app01, 8443)",html:"Now port 8443 is open for the whole internet. Add the source <code>-s 203.0.113.130</code>."},{k:"if",cond:"noreach(bad1, web01, 80)",html:"The customers do not reach <code>web01</code> any more. The rule with the comment <code>customers</code> must stay."},{k:"if",cond:'fwLike(fw1, /-A FORWARD -i eth1 -m comment --comment "CR-118 supplier, temporary" -j ACCEPT/) && fwLike(fw1, /203\\.0\\.113\\.130.*8443/)',html:"Your rule is good, but the old one is still there, and lets everybody in."}],hints:["<code>sudo iptables -L FORWARD -n --line-numbers</code> shows the numbers. The bad rule is number 1.","Replace it with <code>-R FORWARD 1</code>, or delete it with <code>-D FORWARD 1</code> and write a new one.","<code>sudo iptables -R FORWARD 1 -i eth1 -s 203.0.113.130 -d 203.0.113.20 -p tcp --dport 8443 -j ACCEPT</code>"],learnHtml:"First the door. The supplier may still work, but only as it was agreed. <code>-R</code> replaces a rule at its place.",answer:{cmds:['sudo iptables -R FORWARD 1 -i eth1 -s 203.0.113.130 -d 203.0.113.20 -p tcp --dport 8443 -m comment --comment "CR-118 supplier, until 16 November" -j ACCEPT']},titleHtml:"Enough reading. Replace the rule of Friday by the one that was approved: <code>203.0.113.130</code> to <code>app01</code>, port 8443, and nothing else"},{id:"session",title:"New connections of the stranger are stopped now. But an old one still lives, because the firewall knows it! Find it with `sudo conntrack -L -s 192.0.2.201`, and delete it",type:"simulated_state",condition:"noctLike(fw1, /src=192\\.0\\.2\\.201 dst=203\\.0\\.113\\.20 .*dport=22/) && noreach(bad1, app01, 22)",see:{t:"Throwing him out",id:"s-throwing-him-out"},near:[{k:"if",cond:"ctLike(fw1, /src=192\\.0\\.2\\.201/) && typed(/conntrack -L/)",html:"You have found it. The same command with <code>-D</code> deletes it."}],hints:["<code>sudo conntrack -L -s 192.0.2.201</code> shows his connection to port 22, <code>ESTABLISHED</code>, for days to come.","<code>-D</code> deletes instead of listing.","<code>sudo conntrack -D -s 192.0.2.201</code>"],learnHtml:"The first rules of a firewall say: what is known may pass. He came in on time, and is still sitting at <code>app01</code>.",answer:{cmds:["sudo conntrack -L -s 192.0.2.201","sudo conntrack -D -s 192.0.2.201"]},titleHtml:"New connections of the stranger are stopped now. But an old one still lives, because the firewall knows it! Find it with <code>sudo conntrack -L -s 192.0.2.201</code>, and delete it"},{id:"isolate",title:"`app01` is not yours any more. Until it is set up again, nothing may go **from** it to the internet, to the office or to the database. The office must still reach it",type:"simulated_state",condition:"noreach(app01, 198.51.100.77, 443) && noreach(app01, 198.51.100.10, 443) && noreach(app01, db01, 5432) && noreach(app01, pc1) && reach(pc1, app01, 22) && reach(web01, 198.51.100.10, 443) && reach(sup1, app01, 8443)",see:{t:"Throwing him out",id:"s-throwing-him-out"},near:[{k:"if",cond:"noreach(app01, 198.51.100.77, 443) && noreach(pc1, app01, 22)",html:"You cannot reach <code>app01</code> yourself any more. Your DROP stands above the rule for known connections. Move it below."},{k:"if",cond:"noreach(app01, 198.51.100.77, 443) && reach(app01, db01, 5432)",html:"The way out is closed, the way to the database is still open."},{k:"if",cond:"noreach(web01, 198.51.100.10, 443)",html:"<code>web01</code> has lost its updates as well. Drop only the address of <code>app01</code>."}],hints:["The source is <code>203.0.113.20</code>. New connections from it are dropped, answers to yours may pass.","So the rule stands <strong>below</strong> the one with <code>RELATED,ESTABLISHED</code>, and above those that allow <code>app-db</code> and <code>updates</code>.","<code>sudo iptables -I FORWARD 3 -s 203.0.113.20 -j DROP</code>"],learnHtml:"Whatever runs on <code>app01</code> works for somebody else now. It tries to send data out every ten minutes. Lock it in, but keep the way <strong>to</strong> it open, for the investigation.",answer:{cmds:["sudo iptables -I FORWARD 3 -s 203.0.113.20 -j DROP","sudo conntrack -D -s 203.0.113.20"]},titleHtml:"<code>app01</code> is not yours any more. Until it is set up again, nothing may go <strong>from</strong> it to the internet, to the office or to the database. The office must still reach it"},{id:"key",title:"Remove the strange key from the tunnel, from the running one **and** from `/etc/wireguard/wg0.conf`. Paige, Owen and Lily keep theirs",type:"simulated_state",condition:"nowgpeer(fw1, AcakeDKB4CfTaxUPtptKpuvH9YaFlRmnEMqz1CLn4QM=) && wgpeer(fw1, ghWS/4bxe64Wrw6rTUroNZgPi/PuUsfisCw4qGCxp2A=) && wgpeer(fw1, mioTjAzPX7hO0iYmO3v3meI3JurnKfXxD6RfisjOZD4=) && wgpeer(fw1, oJapM+VWBtA6KWL9ofbutbejWmh1s34VdA4QYdNoM0Y=) && !fileLike(fw1:/etc/wireguard/wg0.conf, /AcakeDKB4/) && fileLike(fw1:/etc/wireguard/wg0.conf, /ghWS.*mioT.*oJap/s)",see:{t:"Throwing him out",id:"s-throwing-him-out"},near:[{k:"if",cond:"nowgpeer(fw1, AcakeDKB4CfTaxUPtptKpuvH9YaFlRmnEMqz1CLn4QM=) && fileLike(fw1:/etc/wireguard/wg0.conf, /AcakeDKB4/)",html:"He is out, until the next restart. The key still stands in the file."},{k:"if",cond:"wgpeer(fw1, AcakeDKB4CfTaxUPtptKpuvH9YaFlRmnEMqz1CLn4QM=) && !fileLike(fw1:/etc/wireguard/wg0.conf, /AcakeDKB4/)",html:"The file is clean, but the running tunnel still knows him."}],hints:["The key begins with <code>Acak</code>. <code>sudo wg set wg0 peer KEY remove</code> takes it out of the running tunnel.","For the file: <code>sudo wg-quick save wg0</code>, or delete the last part with an editor.","Two commands: <code>wg set ... remove</code>, then <code>sudo wg-quick save wg0</code>"],learnHtml:"With this key, he could come back every night, whatever the rules for <code>eth1</code> say. Running tunnel and file are two different things.",answer:{cmds:["sudo wg set wg0 peer AcakeDKB4CfTaxUPtptKpuvH9YaFlRmnEMqz1CLn4QM= remove","sudo wg-quick save wg0"]},titleHtml:"Remove the strange key from the tunnel, from the running one <strong>and</strong> from <code>/etc/wireguard/wg0.conf</code>. Paige, Owen and Lily keep theirs"},{id:"save",title:"In `/etc/iptables/rules.v4` still stands the rule of Friday. Save the good rules, so that they survive a restart",type:"simulated_state",condition:"afterboot(fw1, sup1, app01, 8443) && noafterboot(fw1, bad1, app01, 22) && noafterboot(fw1, bad1, db01, 5432) && noafterboot(fw1, app01, 198.51.100.77, 443) && afterboot(fw1, pc1, app01, 22) && afterboot(fw1, bad1, web01, 80)",see:{t:"Throwing him out",id:"s-throwing-him-out"},near:[{k:"if",cond:"noafterboot(fw1, sup1, app01, 8443)",html:"After a restart, the supplier would be locked out. Were your rules complete when you saved them?"}],hints:["The command is the same that Jason used, you find it in the log of the sign-ins.","<code>sudo netfilter-persistent save</code>"],learnHtml:"Jason has done one thing very well on Friday: he has saved his rule. After the next restart, the hole would be back.",answer:{cmds:["sudo netfilter-persistent save"]},titleHtml:"In <code>/etc/iptables/rules.v4</code> still stands the rule of Friday. Save the good rules, so that they survive a restart"},{id:"rep",title:"Write the incident report in the window `Report`, and submit it",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["Open the window <code>Report</code>. The time of the change stands in <code>/var/log/auth.log.1</code>.","Friday, 13 November, 17:42. The attacker is 192.0.2.201, the first server app01, the data went to 198.51.100.77.","Approved was one address and one port. He has left a key for the tunnel. app01 is set up again, and the password changed. A second person would have prevented it"],learnHtml:"Mary needs it in an hour. Every line must have a proof in one of the files.",answer:{steps:["Approved was one address and one port.","He has left a key for the tunnel. app01 is set up again, and the password changed.","A second person would have prevented it"]},titleHtml:"Write the incident report in the window <code>Report</code>, and submit it"}],flags:[],quiz:[{id:"q1",prompt:"Why did the wrong rule stay for three days without anybody noticing?",options:["Such rules do not appear in the log","The firewall hides temporary rules in its list","Everything still worked for everybody","Because iptables needs a restart"],correct:2,explanation:"A rule that is too narrow is reported within minutes. A rule that is too wide is reported by nobody. So changes need a check, not only a test whether it works.",promptHtml:"Why did the wrong rule stay for three days without anybody noticing?",optionsHtml:["Such rules do not appear in the log","The firewall hides temporary rules in its list","Everything still worked for everybody","Because iptables needs a restart"],explHtml:"A rule that is too narrow is reported within minutes. A rule that is too wide is reported by nobody. So changes need a check, not only a test whether it works."},{id:"q2",prompt:"You have deleted the bad rule. Why could the attacker still work on app01?",options:["He had a faster line","His connection was already known","iptables needs an hour for each change","SSH ignores firewalls"],correct:1,explanation:"ESTABLISHED stands near the top of almost every rule set. After an incident, look at the connection table and delete what does not belong there.",promptHtml:"You have deleted the bad rule. Why could the attacker still work on app01?",optionsHtml:["He had a faster line","His connection was already known","iptables needs an hour for each change","SSH ignores firewalls"],explHtml:"ESTABLISHED stands near the top of almost every rule set. After an incident, look at the connection table and delete what does not belong there."},{id:"q3",prompt:"What is the best protection for a rule that is needed for only three days?",options:["Trust","A red comment","A strong password for the account of the supplier","An end date, and someone who checks it"],correct:3,explanation:"Nothing lives as long as a temporary rule. Some firewalls have an expiry date for each rule. Otherwise a calendar and a second person do it.",promptHtml:"What is the best protection for a rule that is needed for only three days?",optionsHtml:["Trust","A red comment","A strong password for the account of the supplier","An end date, and someone who checks it"],explHtml:"Nothing lives as long as a temporary rule. Some firewalls have an expiry date for each rule. Otherwise a calendar and a second person do it."},{id:"q4",prompt:"Which outbound traffic should a server in the DMZ be allowed?",options:["Only what it needs, to known addresses","All of it, because it only calls out and nobody comes in","None and never, not even updates","Only at night"],correct:0,explanation:"app01 was allowed to reach port 443 of the whole internet. That was enough to carry away the customers. A proxy or a short list of addresses would have stopped it.",promptHtml:"Which outbound traffic should a server in the DMZ be allowed?",optionsHtml:["Only what it needs, to known addresses","All of it, because it only calls out and nobody comes in","None and never, not even updates","Only at night"],explHtml:"app01 was allowed to reach port 443 of the whole internet. That was enough to carry away the customers. A proxy or a short list of addresses would have stopped it."},{id:"q5",prompt:"Why do you look for what the attacker has left behind, after you have closed the door?",options:["To give it back to him","To find out his name and where he lives","He may have built another way in","The log must be complete before you close it"],correct:2,explanation:"Here it was a key for the VPN. It could also be an account, an SSH key or a scheduled task. If you miss one, he is back tomorrow.",promptHtml:"Why do you look for what the attacker has left behind, after you have closed the door?",optionsHtml:["To give it back to him","To find out his name and where he lives","He may have built another way in","The log must be complete before you close it"],explHtml:"Here it was a key for the VPN. It could also be an account, an SSH key or a scheduled task. If you miss one, he is back tomorrow."}],groups:[{title:"What was opened",checks:["ticket","wanted"]},{title:"What happened",checks:["guest","away","account","guestkey"]},{title:"Throwing him out",checks:["close","session","isolate","key","save"]},{title:"The end of the case",checks:["rep"]}],walk:`<ol>
<li><code>sudo iptables -S FORWARD</code>: the comment says <code>CR-118</code>.</li>
<li><code>~/CR-118.txt</code>: port <code>8443</code>.</li>
<li><code>grep</code> for <code>IN=eth1</code> and <code>DPT=22</code>: <code>192.0.2.201</code>.</li>
<li><code>grep</code> for <code>OUT=eth1</code> and <code>SRC=203.0.113.20</code>: <code>198.51.100.77</code>.</li>
<li><code>/var/log/auth.log.1</code>: <code>Accepted password for jason from 203.0.113.20</code>.</li>
<li><code>sudo wg show</code>: <code>10.66.0.77</code> is not in the list.</li>
<li><code>sudo iptables -R FORWARD 1 -i eth1 -s 203.0.113.130 -d 203.0.113.20 -p tcp --dport 8443 -j ACCEPT</code>.</li>
<li><code>sudo conntrack -D -s 192.0.2.201</code>.</li>
<li>A rule that drops everything new from <code>203.0.113.20</code>, below the one for known connections: <code>sudo iptables -I FORWARD 3 -s 203.0.113.20 -j DROP</code>.</li>
<li><code>sudo wg set wg0 peer KEY remove</code>, then <code>sudo wg-quick save wg0</code>.</li>
<li><code>sudo netfilter-persistent save</code>.</li>
<li>The report: Friday, 13 November, 17:42; <code>192.0.2.201</code>; <code>app01</code>; <code>198.51.100.77</code>.</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To compare what was approved with what was done</li>
<li>To follow somebody through the logs of a firewall</li>
<li>To stop an attack in the right order</li>
<li>To look for the doors that an attacker has opened for himself</li>
<li>To write a report that others can use</li>
</ul>
<p>This lab has little new. It puts together what you know from the whole module.</p>
<h2 id="s-why-changes-are-dangerous">Why changes are dangerous</h2>
<p>Few firewalls are broken by a clever trick. Most of them are opened from inside: on a Friday, in a hurry, for one good reason. The rule works, the supplier is happy, and nobody calls.</p>
<ul>
<li>A rule that is <strong>too narrow</strong> is noticed at once. Somebody cannot work.</li>
<li>A rule that is <strong>too wide</strong> is noticed by nobody, until it is too late.</li>
</ul>
<p>So companies have rules for changing rules, called <strong>change management</strong>: a written request, an approval, a second person who compares the request with the rule, a copy of the state before, and an end date.</p>
<p>Compare two states with <code>diff</code>:</p>
<pre><code>diff /var/backups/fw/2026-11-12.v4 /var/backups/fw/2026-11-13.v4
</code></pre>
<h2 id="s-following-the-trail">Following the trail</h2>
<p>Each log knows a part of the story:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Which rule, who and when?</td>
<td>the comment of the rule, copies, <code>sudo</code> in <code>auth.log</code></td>
</tr>
<tr>
<td>Who came in?</td>
<td>log of the firewall, <code>IN=eth1</code> and the address in <code>SRC=</code></td>
</tr>
<tr>
<td>What did he do then?</td>
<td>the same log, with the address of the <strong>server</strong> as <code>SRC=</code></td>
</tr>
<tr>
<td>Did he sign in somewhere?</td>
<td><code>auth.log</code>: <code>Accepted password for ... from ...</code></td>
</tr>
</tbody></table></div>
<p>The second row is the beginning, the third one is the important one. After a break-in, the server that was a victim becomes the attacker. Look at what it does that it has never done before.</p>
<p>Count with the tools that you know:</p>
<pre><code>sudo grep &#39;IN=eth1 .*DPT=22 &#39; LOG | grep -o &#39;SRC=[0-9.]*&#39; | sort | uniq -c | sort -n
</code></pre>
<h2 id="s-throwing-him-out">Throwing him out</h2>
<p>The order is important:</p>
<ol>
<li><strong>Close the door.</strong> Correct the rule.</li>
<li><strong>End what is open.</strong> A firewall with memory lets known connections go on. <code>sudo conntrack -L -s ADDRESS</code> shows them, <code>sudo conntrack -D -s ADDRESS</code> deletes them.</li>
<li><strong>Isolate the victim.</strong> The server that was taken over must not reach anything any more. You can still get to it, to look at it.</li>
<li><strong>Look for back doors</strong>: new accounts, keys, VPN peers, scheduled tasks, rules.</li>
<li><strong>Make it permanent.</strong> What exists only in memory is gone after a restart, and here the file would even bring the hole back.</li>
</ol>
<p>Do not switch the server off too early. What is in its memory may be needed as evidence. And do not trust it again: it is set up from a clean source.</p>
<h2 id="s-the-report">The report</h2>
<p>Short, exact, and without guesses:</p>
<ul>
<li>What happened, when, and how do we know?</li>
<li>What was affected?</li>
<li>What have we done, and what is still open?</li>
<li>What do we change, so that it does not happen again?</li>
</ul>
<p>Not in it: whose fault it was. If people are punished for a mistake, the next one will be hidden.</p>
<p>If data of persons was taken, the law in many countries demands a message to the authority within a short time. In the European Union, it is 72 hours.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61: Incident Response Recommendations and Considerations</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/128/upd1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-128: Guide for Security-Focused Configuration Management</a></li>
<li><a href="https://attack.mitre.org/techniques/T1562/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1562.004: Disable or Modify System Firewall</a></li>
</ul>
`,module:"13-firewalls"}]};export{o as default};
