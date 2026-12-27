import"./chunk.JYSITELL.js";var o={id:"12-packet-analysis",number:12,title:"Packet analysis",tagline:"Record network traffic, find what matters in it, and prove what happened.",skills:["Where to capture","tcpdump","Capture filters","Display filters","Statistics","Following streams","Reading TLS","JA3 and JA4","Slow networks","Finding scans","Beacons and DNS tunnels","tshark","Zeek logs","Wi-Fi frames"],summary:"Logs tell you what a program wanted to say. Packets show what really happened. You learn where to listen and when you may, record with tcpdump, and work with a complete packet analyser. Then you use it for the questions of real work, from a slow file server to a stolen drawing.",qc:[18,18,19,14,9,9,5],labs:[{schema_version:1,id:"01-where-to-listen",title:"Where to listen, and when you may",summary:"A switch sends you only your own traffic. Find out what you can hear at your own computer, at a hub, at a mirror port and at a tap, and read the letter that allows it before you start.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["packet capture","span","mirror port","tap","promiscuous mode","privacy","authorisation"],objectives:["Say what a computer can record at its own network card","Set up a mirror port on a switch and remove it again","Choose the place that fits the question","Know which permission and which care a recording needs"],standards:{mitre_attack:["T1040"],nist:["SP 800-86","SP 800-94"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["terminal","packets","netlab","old1","sw1","sensor"],open:["terminal"],banner:!1,notify:{title:"A letter from Mary Oakley",body:"You will get permission to record traffic in our office. The letter is in your home folder: permission.txt. Please read it before you do anything else.",icon:"report"},files:[{path:"/home/learner/permission.txt",content:`PERMISSION TO RECORD NETWORK TRAFFIC                     Harbourline, 16 November 2026

For:       you, trainee in the team ops
Purpose:   training, and finding out why the office network is slow
Where:     network 10.20.4.0/24 (office), the old test room 10.20.5.0/24,
           and the cable between our router and the internet provider
Not:       10.20.30.0/24 (guest Wi-Fi). Our guests have not agreed to it.
From, to:  Wednesday 18 November 2026, 08:00, until Friday 20 November 2026, 18:00
Storage:   only on the computers pc1 and sensor. Delete everything by 18 December 2026.
Content:   look at private messages only if the purpose cannot be reached without it.
           Do not tell anybody what you read by chance.
Questions: Mary Oakley, Paige Riley (data protection)

Signed: Mary Oakley, managing director
`}],net:{me:"pc1",lock:"devices",title:"Harbourline, office and test room",about:"Who hears what depends on the place where you listen.",devices:{pc1:{type:"pc",at:[80,60],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",sensor:"10.20.4.9"},services:{"8080":{body:`Notes of today: 3 open, 1 done
`,addr:"127.0.0.1",name:"notesd"}}},paige:{type:"pc",os:"windows",user:"paige",at:[80,180],ip:"10.20.4.42/24",gw:"10.20.4.1",info:"Paige's computer. It loads the rota from web01 all day",visits:[{to:"10.20.4.20",port:80,every:12,send:`GET /rota HTTP/1.1\r
Host: web01\r
Connection: close\r
\r
`}]},martin:{type:"pc",at:[80,300],ip:"10.20.4.43/24",gw:"10.20.4.1",info:"Martin's computer. It asks a website for the tides",visits:[{to:"203.0.113.20",port:80,every:10,send:`GET /tides HTTP/1.1\r
Host: www.quayweather.example\r
Connection: close\r
\r
`}]},web01:{type:"server",at:[250,330],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The intranet",services:{http:{paths:{"/":`Harbourline intranet
`,"/rota":`early: Paige, late: Owen
`}},ssh:!0}},sensor:{type:"server",at:[430,330],ifs:{eth0:{ip:"10.20.4.9/24"},eth1:{},eth2:{}},gw:"10.20.4.1",info:"A computer for recording. eth0 is for you, to log in. eth1 and eth2 only listen and have no address"},sw1:{type:"switch",at:[250,180],info:"The switch of the office. Gi0/1 goes to the router, Gi0/2 to Paige, Gi0/3 to you, Gi0/4 to Martin, Gi0/5 to web01"},r1:{type:"router",at:[430,180],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"192.0.2.2/30"}},gw:"192.0.2.1",nat:"eth1",info:"The way to the internet"},tap1:{type:"hub",at:[570,180],info:"A tap. It sits in the cable between the router and the provider, and gives a copy of everything to a third plug. In the picture it looks like a hub"},isp:{type:"internet",at:[700,180],ifs:{eth0:{ip:"192.0.2.1/30"}},hosts:{"203.0.113.20":{name:"www.quayweather.example",ms:18,services:{http:{paths:{"/tides":`06:12 high, 12:20 low
`}}}}}},hub1:{type:"hub",at:[430,50],info:"A hub from 1998, in the old test room"},old1:{type:"pc",at:[580,50],ip:"10.20.5.11/24",info:"Test room. It does nothing, but it can listen"},old2:{type:"pc",at:[290,40],ip:"10.20.5.12/24",info:"Test room. It loads the stock list again and again",visits:[{to:"10.20.5.13",port:80,every:9,send:`GET /stock HTTP/1.1\r
Host: old3\r
Connection: close\r
\r
`}]},old3:{type:"server",at:[700,60],ip:"10.20.5.13/24",info:"Test room. The stock list",services:{http:{paths:{"/stock":`48 ropes, 12 lamps
`}}}}},cables:["sw1:1 r1:eth0","sw1:2 paige","sw1:3 pc1","sw1:4 martin","sw1:5 web01","sw1:6 sensor:eth0","sw1:8 sensor:eth1","r1:eth1 tap1:1","tap1:2 isp","old1 hub1:1","old2 hub1:2","old3 hub1:3"]}},checks:[{id:"letter",title:"Read the letter `permission.txt` in your home folder",type:"simulated_state",condition:"read(/home/learner/permission.txt)",see:{t:"First the permission",id:"s-first-the-permission"},near:[{k:"cmd",re:"^ls",fl:"",html:"There it is. Read it with <code>cat permission.txt</code>."}],hints:["The terminal is open. <code>cat</code> shows a text file.","<code>cat permission.txt</code>"],learnHtml:"Traffic contains the private life of your colleagues. That is why this lab does not begin with a tool. It begins with a signed letter that says what you may do.",answer:{cmds:["cat permission.txt"]},titleHtml:"Read the letter <code>permission.txt</code> in your home folder"},{id:"limits",title:"Which network must you **not** record?",type:"answer_submitted",prompt:"Network",accept:["10.20.30.0/24","10.20.30.0","guest wi-fi","guest wifi","the guest wi-fi"],see:{t:"First the permission",id:"s-first-the-permission"},near:[{k:"ans",v:"10.20.4.0/24",html:"That is the office. It is allowed. Look at the line that begins with Not."},{k:"ans",v:"10.20.5.0/24",html:"The test room is allowed. Look at the line that begins with Not."}],hints:["Look for the line that begins with <strong>Not</strong>.","It is the network of the guest Wi-Fi: <strong>10.20.30.0/24</strong>"],learnHtml:"A good permission names not only the places where you may record, but also the ones where you may not. Guests have a contract with nobody. The company cannot agree for them.",answer:{v:"10.20.30.0/24"},titleHtml:"Which network must you <strong>not</strong> record?"},{id:"own",title:"Record your own visit. Start a capture on `eth0` of pc1 in the Packet Viewer, then type `curl http://web01/` in the terminal",type:"simulated_state",condition:"pk.source == pc1:eth0 && typed(/^curl .*(web01|10\\.20\\.4\\.20)/)",see:{t:"What your own card hears",id:"s-what-your-own-card-hears"},near:[{k:"if",cond:"pk.source == pc1:eth0 && !typed(/^curl/)",html:"The capture is running. Now type <code>curl http://web01/</code> in the terminal."},{k:"if",cond:"typed(/^curl .*web01/) && pk.source != pc1:eth0",html:"The visit is over already, and nobody recorded it. Start the capture on eth0 first, then ask again."}],hints:["Open the Packet Viewer, and double-click eth0 in the list of interfaces.","Leave it running. Go back to the terminal and type <code>curl http://web01/</code>.","In the Packet Viewer, lines with your address 10.20.4.21 appear."],learnHtml:"Your own traffic passes your own card, so you can always see it. This is the most common recording of all: something on my computer does not work, and I want to see why.",answer:{steps:["In the Packet Viewer, lines with your address 10.20.4.21 appear."]},titleHtml:"Record your own visit. Start a capture on <code>eth0</code> of pc1 in the Packet Viewer, then type <code>curl http://web01/</code> in the terminal"},{id:"blind",title:"Paige's computer (10.20.4.42) loads a page from web01 every few seconds. Let your capture run, and filter for `http && ip.addr == 10.20.4.42`. How many of these packets can you see?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero","no packets"],see:{t:"What your own card hears",id:"s-what-your-own-card-hears"},near:[{k:"ans",v:"2",html:"Those may be ARP packets, which go to everybody. The filter <code>http &amp;&amp; ip.addr == 10.20.4.42</code> counts her web traffic only."}],hints:["Keep the capture on eth0 running for half a minute.","Type the filter <code>http &amp;&amp; ip.addr == 10.20.4.42</code> into the line above the list, and press Enter.","The list stays empty, however long you wait. The answer is <strong>0</strong>"],learnHtml:"The Network Lab shows Paige&#39;s computer at the same switch. It is busy. But the switch knows exactly who should get these frames, and it is not you.",answer:{v:"0"},titleHtml:"Paige&#39;s computer (10.20.4.42) loads a page from web01 every few seconds. Let your capture run, and filter for <code>http &amp;&amp; ip.addr == 10.20.4.42</code>. How many of these packets can you see?"},{id:"local",title:"A program on your own computer answers at `http://localhost:8080/`. Record this conversation. On which interface must you listen?",detail:"Start the capture there, then ask with curl",type:"simulated_state",condition:"pk.source == pc1:lo && typed(/^curl .*(localhost|127\\.0\\.0\\.1):8080/)",see:{t:"What your own card hears",id:"s-what-your-own-card-hears"},near:[{k:"if",cond:"pk.source == pc1:eth0 && typed(/localhost/)",html:"This visit does not pass eth0. Record on Loopback: lo, and ask again."},{k:"if",cond:"pk.source == pc1:lo && !typed(/localhost|127\\.0/)",html:"The capture on lo is running. Now <code>curl http://localhost:8080/</code>."}],hints:["In the Packet Viewer, Capture &gt; Options brings back the list of interfaces.","127.0.0.1 belongs to the loopback interface: double-click <strong>Loopback: lo</strong>.","Then type <code>curl http://localhost:8080/</code> in the terminal."],learnHtml:"Many programs talk only to others on the same computer, for example a website with its database. These packets never touch a cable. They have an interface of their own.",answer:{steps:["Then type <code>curl http://localhost:8080/</code> in the terminal."]},titleHtml:"A program on your own computer answers at <code>http://localhost:8080/</code>. Record this conversation. On which interface must you listen?",detailHtml:"Start the capture there, then ask with curl"},{id:"hub",title:"In the test room, `old1` hangs on an old hub. Record 5 packets there: `sudo tcpdump -n -i eth0 -c 5 port 80`. Which **server** address do you see, although old1 has nothing to do with it?",type:"answer_submitted",prompt:"Address",accept:["10.20.5.13"],see:{t:"Places where you hear more",id:"s-places-where-you-hear-more"},near:[{k:"ans",v:"10.20.5.12",html:"That is the computer that asks. The server is the side with port 80."},{k:"ans",v:"10.20.5.11",html:"That is old1 itself, the one who listens."}],hints:["Open the window old1. Its icon is on the desktop.","There: <code>sudo tcpdump -n -i eth0 -c 5 port 80</code>","The packets go from 10.20.5.12 to port 80 of <strong>10.20.5.13</strong>, the server with the stock list."],learnHtml:"A hub does not think. It repeats every signal on all its ports. For decades, whole offices worked like this, and everybody could read along. Radio is still like that today.",answer:{v:"10.20.5.13"},titleHtml:"In the test room, <code>old1</code> hangs on an old hub. Record 5 packets there: <code>sudo tcpdump -n -i eth0 -c 5 port 80</code>. Which <strong>server</strong> address do you see, although old1 has nothing to do with it?"},{id:"mirror",title:"Back in the office. Tell the switch to copy everything of Paige's port (Gi0/2) to the port of the sensor (Gi0/8)",detail:"`monitor session 1 source interface ...` and `monitor session 1 destination interface ...`, in configuration mode",type:"simulated_state",condition:'devLike(sw1, /"mirror":\\{"from":\\["p2"\\],"to":"p8"/)',see:{t:"A mirror port on the switch",id:"s-a-mirror-port-on-the-switch"},near:[{k:"cmd",re:"^monitor session 1 source interface \\S*0\\/8",fl:"",html:"Gi0/8 is the sensor. The source is Paige&#39;s port, Gi0/2."},{k:"cmd",re:"^monitor session 1 source interface \\S*0\\/[13-7]\\s*$",fl:"",html:"That is another port. Paige&#39;s computer hangs on Gi0/2. <code>no monitor session 1</code> starts again."},{k:"if",cond:"typed(/^monitor session 1 source/) && !typed(/^monitor session 1 destination/)",html:"The source is set. Now the destination: <code>monitor session 1 destination interface Gi0/8</code>"}],hints:["The window is sw1. Type <code>enable</code>, then <code>configure terminal</code>.","The source is the port that you want to hear, the destination is the port where the sensor hangs.","<code>monitor session 1 source interface Gi0/2</code>, then <code>monitor session 1 destination interface Gi0/8</code>"],learnHtml:"You are not allowed to touch Paige&#39;s computer, and you do not have to. The switch can give you a copy of everything that passes her port. She notices nothing, which is exactly why you need the letter.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] monitor session 1 source interface Gi0/2","[sw1] monitor session 1 destination interface Gi0/8","[sw1] end","[sw1] show monitor session 1"]},titleHtml:"Back in the office. Tell the switch to copy everything of Paige&#39;s port (Gi0/2) to the port of the sensor (Gi0/8)",detailHtml:"<code>monitor session 1 source interface ...</code> and <code>monitor session 1 destination interface ...</code>, in configuration mode"},{id:"sensor",title:"Listen with the sensor: 6 packets of Paige's computer on the card `eth1`",type:"simulated_state",condition:"typed(/tcpdump .*eth1/) && td.if == eth1 && tcpdump >= 1",see:{t:"Places where you hear more",id:"s-places-where-you-hear-more"},near:[{k:"cmd",re:"tcpdump .*eth0",fl:"",html:"eth0 is the card for logging in. The copies arrive at eth1."},{k:"cmd",re:"^tcpdump",fl:"",html:"Only the administrator may listen. Put <code>sudo</code> in front."}],hints:["The window is sensor. The card is eth1.","<code>sudo tcpdump -n -i eth1 -c 6 host 10.20.4.42</code>","Paige&#39;s computer asks every 12 seconds. Wait a moment."],learnHtml:"The sensor has a card that only listens. It has no IP address, so nobody can attack it over this cable, and it never says a word itself.",answer:{cmds:["[sensor] sudo tcpdump -n -i eth1 -c 6 host 10.20.4.42"]},titleHtml:"Listen with the sensor: 6 packets of Paige&#39;s computer on the card <code>eth1</code>"},{id:"page",title:"Which page does Paige's computer ask for?",type:"answer_submitted",prompt:"Path, like /news",accept:["/rota"],see:{t:"Places where you hear more",id:"s-places-where-you-hear-more"},near:[{k:"ans",v:"rota",html:"Write it with the slash, as in the request."},{k:"ans",v:"web01",html:"That is the server. Which page is asked for there?"}],hints:["Look at the output of the last command, at the end of the lines.","One line ends with <code>HTTP: GET</code> and the page.","It is <strong>/rota</strong>, the plan for the shifts."],learnHtml:"The intranet speaks HTTP without encryption, so the sensor can read every word. Remember this moment when somebody asks whether an internal website needs TLS.",answer:{v:"/rota"},titleHtml:"Which page does Paige&#39;s computer ask for?"},{id:"uplink",title:"New question from Mary: what leaves the company? Remove the session, and mirror the one port through which **all** traffic to the internet passes",type:"simulated_state",condition:'devLike(sw1, /"mirror":\\{"from":\\["p1"\\],"to":"p8"/)',see:{t:"The place decides what you see",id:"s-the-place-decides-what-you-see"},near:[{k:"if",cond:'devLike(sw1, /"mirror":\\{"from":\\["p2","p1"\\]/)',html:"Now both ports are mirrored. Remove the session with <code>no monitor session 1</code>, and set only Gi0/1."},{k:"if",cond:'typed(/^no monitor session 1/) && !devLike(sw1, /"mirror":/)',html:"The session is empty. Now source Gi0/1 and destination Gi0/8."}],hints:["The Network Lab shows it: the router r1 hangs on Gi0/1.","In configuration mode: <code>no monitor session 1</code>","<code>monitor session 1 source interface Gi0/1</code>, then the destination Gi0/8 again."],learnHtml:"Every packet to the internet must pass the router. So one port of the switch is enough to see the outside traffic of the whole office. A new source is added to the old one, so clear the session first.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] no monitor session 1","[sw1] monitor session 1 source interface Gi0/1","[sw1] monitor session 1 destination interface Gi0/8","[sw1] end"]},titleHtml:"New question from Mary: what leaves the company? Remove the session, and mirror the one port through which <strong>all</strong> traffic to the internet passes"},{id:"tap",title:"The cable between router and provider has a tap. Connect the free card `eth2` of the sensor to `tap1` in the Network Lab",type:"simulated_state",condition:"cable(sensor, tap1)",see:{t:"Places where you hear more",id:"s-places-where-you-hear-more"},near:[{k:"if",cond:"cable(sensor, sw1) && lab.tab",html:"The card eth2 of the sensor is still free. Connect it to tap1."}],hints:["Open the Network Lab, and choose the tool Cable.","Click sensor, then tap1. On the sensor, the free card is eth2.","If the program asks for a port of the tap, take any that is free."],learnHtml:"A tap needs no switch and no setting. It sits in the cable, and its third plug gives a copy of everything. Companies install them at the few places that matter most.",answer:{steps:["If the program asks for a port of the tap, take any that is free."]},titleHtml:"The cable between router and provider has a tap. Connect the free card <code>eth2</code> of the sensor to <code>tap1</code> in the Network Lab"},{id:"nat",title:"Record some packets of the website 203.0.113.20 on `eth2`. Which address of **our** side do you see here?",detail:"Compare: on eth1, the same packets come from 10.20.4.43",type:"answer_submitted",prompt:"Address",accept:["192.0.2.2"],see:{t:"The place decides what you see",id:"s-the-place-decides-what-you-see"},near:[{k:"ans",v:"10.20.4.43",html:"That is Martin&#39;s address inside, on eth1. Listen on eth2, behind the router."},{k:"ans",v:"203.0.113.20",html:"That is the website. Which address stands on the other side of the arrow?"},{k:"ans",v:"192.0.2.1",html:"That is the router of the provider. Look at the packets with 203.0.113.20."}],hints:["The window is sensor, the card is eth2.","<code>sudo tcpdump -n -i eth2 -c 6 host 203.0.113.20</code>","The other side of the conversation is <strong>192.0.2.2</strong>, the public address of the router. All computers of the office look the same from here."],learnHtml:"Martin&#39;s computer loads the tides from a website. Inside, his address is in the packets. The tap hangs behind the router, and there his address is gone.",answer:{v:"192.0.2.2"},titleHtml:"Record some packets of the website 203.0.113.20 on <code>eth2</code>. Which address of <strong>our</strong> side do you see here?",detailHtml:"Compare: on eth1, the same packets come from 10.20.4.43"},{id:"tidy",title:"You are done. Remove the mirror session from the switch",type:"simulated_state",after:"uplink",condition:'typed(/^no monitor session 1/) && !devLike(sw1, /"mirror":/)',see:{t:"A mirror port on the switch",id:"s-a-mirror-port-on-the-switch"},near:[{k:"cmd",re:"^show monitor",fl:"",html:"This shows the session. To remove it: <code>configure terminal</code>, then <code>no monitor session 1</code>."}],hints:["The window is sw1, in configuration mode.","<code>no monitor session 1</code>","<code>show monitor</code> says then: No SPAN configuration is present in the system."],learnHtml:"A mirror port that nobody needs any more is an open door. Whoever plugs a laptop into it reads the traffic of the whole office. So the last step of every recording is to clean up.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] no monitor session 1","[sw1] end","[sw1] show monitor"]},titleHtml:"You are done. Remove the mirror session from the switch"}],flags:[],quiz:[{id:"q1",prompt:"You record at your desk, on a network with a switch. Why do you see hardly anything of your colleagues?",options:["Your network card is too slow for the traffic of a whole office network","The switch sends a frame only to the port of its receiver","Their computers encrypt every frame for the switch","tcpdump hides other people's packets"],correct:1,explanation:"Your card can only record what arrives at it. Broadcasts reach you, the rest does not.",promptHtml:"You record at your desk, on a network with a switch. Why do you see hardly anything of your colleagues?",optionsHtml:["Your network card is too slow for the traffic of a whole office network","The switch sends a frame only to the port of its receiver","Their computers encrypt every frame for the switch","tcpdump hides other people&#39;s packets"],explHtml:"Your card can only record what arrives at it. Broadcasts reach you, the rest does not."},{id:"q2",prompt:"What does promiscuous mode do?",options:["It makes the switch send you a copy of all frames","The card also takes frames that are for others","It hides your computer from the network","It breaks the encryption of a wireless network"],correct:1,explanation:"Normally a card throws away frames for other MAC addresses. In this mode it keeps them, if they reach it at all.",promptHtml:"What does promiscuous mode do?",optionsHtml:["It makes the switch send you a copy of all frames","The card also takes frames that are for others","It hides your computer from the network","It breaks the encryption of a wireless network"],explHtml:"Normally a card throws away frames for other MAC addresses. In this mode it keeps them, if they reach it at all."},{id:"q3",prompt:"Four busy ports of 1 Gbit/s are mirrored to one port of 1 Gbit/s. What happens?",options:["The switch slows the four ports down to a quarter of their speed","Nothing, copies need no bandwidth","The switch drops copies, and the recording has gaps","The copies are compressed"],correct:2,explanation:"The users notice nothing, but your recording is not complete. A tap with its own ports does not have this problem.",promptHtml:"Four busy ports of 1 Gbit/s are mirrored to one port of 1 Gbit/s. What happens?",optionsHtml:["The switch slows the four ports down to a quarter of their speed","Nothing, copies need no bandwidth","The switch drops copies, and the recording has gaps","The copies are compressed"],explHtml:"The users notice nothing, but your recording is not complete. A tap with its own ports does not have this problem."},{id:"q4",prompt:"What is the great advantage of a tap over a mirror port?",options:["It needs no permission from the owner of the network","It costs nothing and can be installed while everything is running","It can decrypt TLS","It works in the cable and copies everything, even if the switch is busy"],correct:3,explanation:"It does not depend on the settings or the load of a switch. But somebody has to unplug the cable once to install it.",promptHtml:"What is the great advantage of a tap over a mirror port?",optionsHtml:["It needs no permission from the owner of the network","It costs nothing and can be installed while everything is running","It can decrypt TLS","It works in the cable and copies everything, even if the switch is busy"],explHtml:"It does not depend on the settings or the load of a switch. But somebody has to unplug the cable once to install it."},{id:"q5",prompt:"You record with permission to find a fault, and by chance you read a private message. What do you do?",options:["Ignore it, tell nobody, and go on looking for the fault","Delete the whole recording at once and say nothing","Send it to the person, so that they know about it","Add it to the report as an example of private use at work"],correct:0,explanation:"The permission covers the fault, not the private life of your colleagues. If you find signs of a crime, go to the person named in the permission.",promptHtml:"You record with permission to find a fault, and by chance you read a private message. What do you do?",optionsHtml:["Ignore it, tell nobody, and go on looking for the fault","Delete the whole recording at once and say nothing","Send it to the person, so that they know about it","Add it to the report as an example of private use at work"],explHtml:"The permission covers the fault, not the private life of your colleagues. If you find signs of a crime, go to the person named in the permission."}],groups:[{title:"The letter",checks:["letter","limits"]},{title:"At your own desk",checks:["own","blind","local","hub"]},{title:"The mirror port",checks:["mirror","sensor","page"]},{title:"At the edge",checks:["uplink","tap","nat","tidy"]}],walk:`<ol>
<li><code>cat permission.txt</code></li>
<li>The line that begins with Not</li>
<li>Packet Viewer: double-click eth0. Then <code>curl http://web01/</code> in the terminal</li>
<li>Filter <code>http &amp;&amp; ip.addr == 10.20.4.42</code>, and wait a little</li>
<li>Capture &gt; Options, double-click Loopback: lo. Then <code>curl http://localhost:8080/</code></li>
<li>Window old1: the command from the task</li>
<li>Window sw1: <code>enable</code>, <code>configure terminal</code>, then the two lines</li>
<li>Window sensor: <code>sudo tcpdump -n -i eth1 -c 6 host 10.20.4.42</code></li>
<li>The line with HTTP: GET</li>
<li><code>no monitor session 1</code>, then source Gi0/1 and destination Gi0/8</li>
<li>Network Lab: tool Cable, click sensor, then tap1</li>
<li>Window sensor: <code>sudo tcpdump -n -i eth2 -c 6 host 203.0.113.20</code></li>
<li>Window sw1: <code>no monitor session 1</code> in configuration mode</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why your own computer hears so little of the network</li>
<li>Promiscuous mode, loopback, hub, mirror port and tap</li>
<li>To choose the right place for a question</li>
<li>To set up a mirror port on a switch, and to remove it</li>
<li>What a permission to record must contain, and how to treat what you see</li>
</ul>
<h2 id="s-first-the-permission">First the permission</h2>
<p>A recording can contain passwords, letters, the websites that somebody visited, and the hours when they work. In most countries, listening to other people&#39;s traffic without the right to do so is a crime. In the United Kingdom, for example, it is an offence under section 3 of the Investigatory Powers Act 2016, in the USA under the Wiretap Act (18 U.S.C. § 2511). Data protection laws like the GDPR come on top, because an IP address together with a time points to a person.</p>
<p>So before the first packet, you need a <strong>written permission</strong> from somebody who may give it. It says:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Point</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Who records, and for what</td>
<td>Training, a fault, a test, an incident</td>
</tr>
<tr>
<td>Where</td>
<td>Networks and cables, by name. And what is <strong>not</strong> included</td>
</tr>
<tr>
<td>How long</td>
<td>First and last day</td>
</tr>
<tr>
<td>Storage</td>
<td>On which computers, who may read it, when it is deleted</td>
</tr>
<tr>
<td>Private content</td>
<td>What you do if you come across it</td>
</tr>
</tbody></table></div>
<p>At home it is simple: record your own devices. In a company, tests and recordings need a letter like the one in this lab, even for the administrator. Guests are a special case, because the company cannot agree in their name.</p>
<p>Three habits protect everybody. Record <strong>as little as possible</strong>: one computer, one port, five minutes. Keep the files where only the people in charge can read them. And delete them on the agreed day.</p>
<h2 id="s-what-your-own-card-hears">What your own card hears</h2>
<p>A <strong>switch</strong> learns which MAC address is behind which port. It sends a frame only to the port of the receiver. So at your desk you record:</p>
<ul>
<li>what your computer sends and receives</li>
<li><strong>broadcasts</strong>, which go to everybody: ARP questions, DHCP, some announcements</li>
<li>now and then a frame for somebody else, when the switch does not know the receiver yet</li>
</ul>
<p>Conversations between two colleagues do not pass your cable. No program can record what never arrives.</p>
<p><strong>Promiscuous mode</strong> does not change that. Normally a network card throws away frames for other MAC addresses. In promiscuous mode it keeps them. tcpdump and the Packet Viewer switch it on. It helps only where such frames arrive: at a hub, a mirror port or a tap.</p>
<p>For many questions your own card is still the best place: &quot;Why does this program on my computer not work?&quot; It needs no switch, and no private traffic of others is in the file.</p>
<h3 id="s-talking-to-yourself">Talking to yourself</h3>
<p>When a program talks to another one on the same computer, the packets never reach a network card. They go through the <strong>loopback</strong> interface, <code>lo</code>, with the address 127.0.0.1. To see them, record on <code>lo</code>.</p>
<h2 id="s-places-where-you-hear-more">Places where you hear more</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>How it works</th>
<th>Good</th>
<th>Not so good</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Hub</strong></td>
<td>An old box that repeats every signal on all ports</td>
<td>Everybody hears everything</td>
<td>Slow, long out of use. Good to know, because Wi-Fi works in a similar way</td>
</tr>
<tr>
<td><strong>Mirror port</strong></td>
<td>A setting of the switch: copy everything of port A to port B. Other names: SPAN, port mirroring</td>
<td>No new hardware, set up in a minute</td>
<td>Copies are dropped when there is too much traffic. Needs access to the switch</td>
</tr>
<tr>
<td><strong>Tap</strong></td>
<td>A box in the cable that gives a copy to a second line</td>
<td>Complete, independent of the switch, cannot be reached over the network</td>
<td>Costs money, and the cable must be unplugged once</td>
</tr>
<tr>
<td><strong>On the server itself</strong></td>
<td>tcpdump on the server</td>
<td>Sees what the server sees, without switch</td>
<td>You need an account there, and it takes disk space</td>
</tr>
</tbody></table></div>
<p>The computer behind a mirror port or a tap is called a <strong>sensor</strong>. It has one card for logging in, and one or more cards that only listen. Those have <strong>no IP address</strong>, so nobody can talk to them.</p>
<p>In this lab, the tap looks like a hub in the picture, because it copies the signal in the same way. A real tap lets nothing in from the monitoring side.</p>
<h2 id="s-a-mirror-port-on-the-switch">A mirror port on the switch</h2>
<p>On switches with the usual command line, a <strong>monitor session</strong> has sources and one destination:</p>
<pre><code>sw1&gt; enable
sw1# configure terminal
sw1(config)# monitor session 1 source interface Gi0/2
sw1(config)# monitor session 1 destination interface Gi0/8
sw1(config)# end
sw1# show monitor session 1
</code></pre>
<p>By default both directions are copied, what comes in and what goes out. <code>rx</code> or <code>tx</code> behind the source limits it to one. You can name several sources, but remember: they all have to fit through one port. Four busy lines of 1 Gbit/s do not fit into one.</p>
<p><code>no monitor session 1</code> removes the session. <strong>Always do that at the end.</strong> A forgotten mirror port is a hole: whoever plugs in there reads along. Attackers know this, too. MITRE ATT&amp;CK lists the technique as &quot;Network Sniffing&quot; (T1040).</p>
<h2 id="s-the-place-decides-what-you-see">The place decides what you see</h2>
<p>Think of the question first, then of the place.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Place</th>
</tr>
</thead>
<tbody><tr>
<td>Why does this one computer have trouble?</td>
<td>On this computer, or mirror its port</td>
</tr>
<tr>
<td>Who uses this server?</td>
<td>On the server, or mirror its port</td>
</tr>
<tr>
<td>What leaves the company?</td>
<td>Mirror the port to the router: everything for the internet passes there</td>
</tr>
<tr>
<td>Which computer inside has opened this connection?</td>
<td><strong>Inside</strong> of the router</td>
</tr>
</tbody></table></div>
<p>The last line is important. The router replaces the private addresses by its own public one (NAT). Outside of the router, all connections come from the same address. A tap between router and provider shows you what really leaves the house, but not who it was. For that you must listen inside.</p>
<p>Listening at the router has a gap, too: what two computers in the office say to each other never gets there. No single place sees everything.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, Guide to Integrating Forensic Techniques into Incident Response, chapter 6</a></li>
<li><a href="https://wiki.wireshark.org/CaptureSetup/Ethernet" target="_blank" rel="noopener noreferrer">Wireshark Wiki: Ethernet capture setup</a></li>
<li><a href="https://attack.mitre.org/techniques/T1040/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1040: Network Sniffing</a></li>
<li><a href="https://www.legislation.gov.uk/ukpga/2016/25/section/3" target="_blank" rel="noopener noreferrer">Investigatory Powers Act 2016, section 3</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"02-first-capture",title:"The first recording with tcpdump",summary:"tcpdump is on almost every Linux server, and it needs no window. Start and stop it, read its lines word by word, and look into a packet down to the last byte.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["tcpdump","packet capture","timestamps","hex dump"],objectives:["Choose the right network card and stop a recording","Read a line of tcpdump","Show names or numbers, more or less detail","Read the content of a packet as text and as hexadecimal"],standards:{mitre_attack:["T1040"],nist:["SP 800-86"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["terminal","files","guide"],open:["terminal"],banner:!1,notify:{title:"A small program",body:"Paige: on the servers we have no windows, only the command line. There is one program for traffic that you find everywhere. Learn it once, and you can look into any Linux machine.",icon:"terminal"},files:[{path:"/srv/captures/README.txt",content:`morning.pcap   Tuesday 1 December 2026, from 09:00:03 (UTC), two minutes
               recorded with the permission of Mary Oakley, at the mirror port of sw1

10.20.4.2  dns1       10.20.4.20 web01     10.20.4.60 printer
10.20.4.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1",hosts:{web01:"10.20.4.20",dns1:"10.20.4.2",printer:"10.20.4.60"},visits:[{to:"10.20.4.20",port:80,every:4,send:`GET /weather HTTP/1.1\r
Host: web01\r
Connection: close\r
\r
`}]},sw1:{type:"switch",at:[300,200]},web01:{type:"server",at:[480,90],ip:"10.20.4.20/24",gw:"10.20.4.1",services:{http:{paths:{"/":`Harbourline intranet
`,"/weather":`wind 4, rain later
`}}}}},cables:["pc1 sw1","web01 sw1"],traces:[{path:"/srv/captures/morning.pcap",scene:"office",to:120}]}},checks:[{id:"cards",title:"Which network cards does this computer have? Ask with `tcpdump -D`",type:"simulated_state",condition:"typed(/^(sudo )?tcpdump (-D|--list-interfaces)/)",see:{t:"Start and stop",id:"s-start-and-stop"},near:[{k:"cmd",re:"tcpdump -d\\b",fl:"",html:"The small -d does something else. Use the capital -D."},{k:"cmd",re:"^ip ",fl:"",html:"That works, too. tcpdump has its own list, with the special name any: <code>tcpdump -D</code>"}],hints:["The option is a capital D, like in devices.","<code>tcpdump -D</code>"],learnHtml:"A computer can have many network cards, real ones and virtual ones. On a wrong card you wait for ever. So the first question is always: which ones are there?",answer:{cmds:["tcpdump -D"]},titleHtml:"Which network cards does this computer have? Ask with <code>tcpdump -D</code>"},{id:"right",title:"Try `tcpdump -i eth0 -c 5`. It is refused. Do it with administrator rights, so that you get **5 packets**",type:"simulated_state",condition:"tcpdump == 5 && td.if == eth0",see:{t:"Start and stop",id:"s-start-and-stop"},near:[{k:"cmd",re:"^tcpdump -i eth0",fl:"",html:"Permission refused, as expected. Now with <code>sudo</code> in front."},{k:"cmd",re:"^sudo tcpdump(?!.*-c)",fl:"",html:"Without <code>-c 5</code> it does not stop by itself. Press Ctrl+C, and add the option."},{k:"cmd",re:"-c ?(?!5\\b)\\d+",fl:"",html:"The task asks for 5 packets: <code>-c 5</code>."}],hints:["Repeat the command with <code>sudo</code> in front.","<code>sudo tcpdump -i eth0 -c 5</code>"],learnHtml:"Whoever can listen to a network card can read the passwords of others. So Linux allows it only to the administrator. Reading a finished file is no problem.",answer:{cmds:["sudo tcpdump -i eth0 -c 5"]},titleHtml:"Try <code>tcpdump -i eth0 -c 5</code>. It is refused. Do it with administrator rights, so that you get <strong>5 packets</strong>"},{id:"numbers",title:"The names in the output cost time and can mislead. Record 5 packets again, but with **numbers only**",type:"simulated_state",condition:"tcpdump == 5 && typed(/^sudo tcpdump .*-[a-zA-Z#]*n/)",see:{t:"Names or numbers",id:"s-names-or-numbers"},near:[{k:"cmd",re:"tcpdump .*-N",fl:"",html:"The capital -N does something else. You need the small one."},{k:"prog",name:"tcpdump"}],hints:["The option is <code>-n</code>.","<code>sudo tcpdump -i eth0 -n -c 5</code>"],learnHtml:"In the last output, port 80 was called http, and an address had a name. Nobody promised that this is true. With numbers you see what really stands in the packet.",answer:{cmds:["sudo tcpdump -i eth0 -n -c 5"]},titleHtml:"The names in the output cost time and can mislead. Record 5 packets again, but with <strong>numbers only</strong>"},{id:"stop",title:"Now without a number of packets. Watch for some seconds, then stop the program with **Ctrl+C**",type:"simulated_state",condition:"td.int >= 1",see:{t:"Start and stop",id:"s-start-and-stop"},near:[{k:"cmd",re:"tcpdump .*-c",fl:"",html:"With <code>-c</code> it stops by itself. Leave it out this time, and use Ctrl+C."}],hints:["Leave out <code>-c</code>: <code>sudo tcpdump -i eth0 -n</code>","Wait until some lines have appeared, then press Ctrl+C.","At the end it must say: 0 packets dropped by kernel."],learnHtml:"In daily work you do not know how many packets will come. You start, do something, watch, and stop. The three numbers at the end tell you if anything was missed.",answer:{steps:["At the end it must say: 0 packets dropped by kernel."]},titleHtml:"Now without a number of packets. Watch for some seconds, then stop the program with <strong>Ctrl+C</strong>"},{id:"any",title:"Record 5 packets on **all** interfaces at once. The output names the card in every line",type:"simulated_state",condition:"td.if == any && tcpdump >= 5",see:{t:"Start and stop",id:"s-start-and-stop"},near:[{k:"cmd",re:"tcpdump .*-i all",fl:"",html:"The name is <code>any</code>, not all."}],hints:["The name of the interface is <code>any</code>.","<code>sudo tcpdump -i any -n -c 5</code>"],learnHtml:"On a server with several cards you often do not know which way a packet takes. <code>any</code> listens everywhere, also on lo, and names the card and the direction in every line.",answer:{cmds:["sudo tcpdump -i any -n -c 5"]},titleHtml:"Record 5 packets on <strong>all</strong> interfaces at once. The output names the card in every line"},{id:"first",title:"Read a recording: `tcpdump -n -r /srv/captures/morning.pcap -c 8`. Which name does the first packet ask for?",type:"answer_submitted",prompt:"Name",accept:["web01.harbourline.lab"],see:{t:"Reading a line",id:"s-reading-a-line"},near:[{k:"ans",v:"dns1",html:"That is who is asked. The name that is asked for stands behind <code>A?</code>."},{k:"ans",v:"web01",html:"Nearly. Write the whole name, as it stands in the line."}],hints:["Type the command from the task, and look at the first line.","In a DNS question, the name stands behind <code>A?</code>.","<strong>web01.harbourline.lab</strong>"],learnHtml:"Now a recording that somebody else made. You get the same output from it as from a card, as often as you like, and without sudo.",answer:{v:"web01.harbourline.lab"},titleHtml:"Read a recording: <code>tcpdump -n -r /srv/captures/morning.pcap -c 8</code>. Which name does the first packet ask for?"},{id:"port",title:"In the third packet, Owen's computer opens a connection to the web server. Which port does **his** side use?",type:"answer_submitted",prompt:"Number",accept:["49469"],see:{t:"Reading a line",id:"s-reading-a-line"},near:[{k:"ans",v:"80",html:"That is the port of the server, behind the arrow. Which one stands in front of it?"},{k:"ans",v:"46",html:"That is the end of the address 10.20.4.46. The port is the number after it."},{k:"ans",v:"55729",html:"That is the port of the DNS question in line 1. Look at line 3."}],hints:["Line 3 has <code>Flags [S]</code>, the beginning of a TCP connection.","In front of the arrow stands <code>10.20.4.46.</code> and one more number.","<strong>49469</strong>, a high number, taken by chance for this connection."],learnHtml:"Address and port stand together, separated by a dot. The first four numbers are the address, the fifth is the port. Many people read this wrong at first.",answer:{v:"49469"},titleHtml:"In the third packet, Owen&#39;s computer opens a connection to the web server. Which port does <strong>his</strong> side use?"},{id:"total",title:"How many packets are in the whole recording? Let tcpdump count, do not print them",type:"answer_submitted",prompt:"Number",accept:["135"],see:{t:"Reading a file",id:"s-reading-a-file"},near:[{k:"ans",v:"136",html:"One line of the output says that the file is read. That is no packet. Use <code>--count</code>."}],hints:["There is an option that only counts. It is a word with two dashes.","<code>tcpdump -r /srv/captures/morning.pcap --count</code>","<strong>135</strong> packets"],learnHtml:"Before you read, ask how much it is. With 135 packets you can read everything. With 13 million you need filters and statistics.",answer:{v:"135"},titleHtml:"How many packets are in the whole recording? Let tcpdump count, do not print them"},{id:"date",title:"The normal output shows only the time of day. With which option does tcpdump print the **date**, too?",type:"answer_submitted",prompt:"Option",accept:["-tttt","tttt","/^(-n)?-?tttt$/"],see:{t:"More or less detail",id:"s-more-or-less-detail"},near:[{k:"ans",v:"-tt",html:"That prints the seconds since 1970. It contains the date, but nobody can read it."},{k:"ans",v:"-ttt",html:"That prints the time since the line before. One more t."},{k:"ans",v:"-t",html:"That prints no time at all."}],hints:["The table under Time in the lesson lists them.","Try <code>-tt</code>, <code>-ttt</code> and <code>-tttt</code>, and compare.","It is the letter t four times: <strong>-tttt</strong>"],learnHtml:"At nine in the morning of which day? A report needs the date. tcpdump has five ways to print the time, and they all have the same letter, repeated.",answer:{v:"-tttt"},titleHtml:"The normal output shows only the time of day. With which option does tcpdump print the <strong>date</strong>, too?"},{id:"mac",title:"Show the Ethernet header, too. Which MAC address does web01 (10.20.4.20) have?",type:"answer_submitted",prompt:"MAC address",accept:["00:26:b9:4d:8f:14"],see:{t:"More or less detail",id:"s-more-or-less-detail"},near:[{k:"ans",v:"3c:52:82:af:45:2e",html:"That is Owen&#39;s card. In line 4, web01 is the sender, so its address stands in front of the arrow."},{k:"ans",v:"00:26:b9:93:11:02",html:"That is dns1, from lines 1 and 2. Look at line 4."}],hints:["The option is <code>-e</code>.","In line 4, web01 answers. The sender stands in front of the arrow.","<strong>00:26:b9:4d:8f:14</strong>"],learnHtml:"The Ethernet header is left out normally. You need it when two devices claim the same IP address, or when you want to know the maker of a card.",answer:{v:"00:26:b9:4d:8f:14"},titleHtml:"Show the Ethernet header, too. Which MAC address does web01 (10.20.4.20) have?"},{id:"ttl",title:"With `-v` you see more of the IP header. Windows sends with a TTL of 128, Linux and most other systems with 64. Which TTL do the packets of Owen's computer (10.20.4.46) have?",type:"answer_submitted",prompt:"Number",accept:["128"],see:{t:"More or less detail",id:"s-more-or-less-detail"},near:[{k:"ans",v:"64",html:"That is the TTL of the servers. Look at a packet that comes from 10.20.4.46."}],hints:["Add <code>-v</code>, and look at the first packet. It comes from 10.20.4.46.","In the round brackets stands <code>ttl</code> and a number.","<strong>128</strong>, so Owen probably uses Windows, and no router lies between him and the place of the recording."],learnHtml:"The TTL protects the network from packets that run in circles. It also tells you something about the sender, because every system starts with its own favourite number.",answer:{v:"128"},titleHtml:"With <code>-v</code> you see more of the IP header. Windows sends with a TTL of 128, Linux and most other systems with 64. Which TTL do the packets of Owen&#39;s computer (10.20.4.46) have?"},{id:"text",title:"Now look into the content. The start page of the intranet says when it is high water. What is the **second** time on it?",detail:"Packet 7 carries the page. `-A` shows the content as text",type:"answer_submitted",prompt:"Time, like 07:30",accept:["18:37"],see:{t:"Looking into the packet",id:"s-looking-into-the-packet"},near:[{k:"ans",v:"06:12",html:"That is the first one. The task asks for the second."}],hints:["The option for text is <code>-A</code>. The page comes in packet 7.","<code>tcpdump -n -A -r /srv/captures/morning.pcap -c 7</code>, and read the last lines.","High water today at 06:12 and <strong>18:37</strong>"],learnHtml:"Now you read what was meant for somebody else. The page is harmless. But a password would lie here in exactly the same way.",answer:{v:"18:37"},titleHtml:"Now look into the content. The start page of the intranet says when it is high water. What is the <strong>second</strong> time on it?",detailHtml:"Packet 7 carries the page. <code>-A</code> shows the content as text"},{id:"hexa",title:"Show packet 1 with `-X`, in hexadecimal and as text. The IP header begins with `45`. Which two digits stand at place 0x0009? They are the protocol, UDP",detail:"Counting begins with 0. Each group of four digits is two bytes",type:"answer_submitted",prompt:"Two digits",accept:["11","0x11"],see:{t:"Looking into the packet",id:"s-looking-into-the-packet"},near:[{k:"ans",v:"80",html:"That is place 8, the TTL: 0x80 is 128. One byte further."},{k:"ans",v:"8011",html:"That is two bytes, place 8 and 9. Write only the second one."},{k:"ans",v:"17",html:"Right in decimal. Write it as it stands in the output, with two hexadecimal digits."}],hints:["<code>tcpdump -n -X -r /srv/captures/morning.pcap -c 1</code>. Look at the row 0x0000.","Two digits are one byte: 45 is place 0, 00 is place 1, and so on. Place 8 and 9 stand together in the fifth group.","The fifth group is <code>8011</code>. 80 is the TTL (128), and <strong>11</strong> is the protocol, 17 in decimal."],learnHtml:"Under all the friendly text there are only bytes. If you can find one field by its place, you can find all of them. The next lab builds filters in this way.",answer:{v:"11"},titleHtml:"Show packet 1 with <code>-X</code>, in hexadecimal and as text. The IP header begins with <code>45</code>. Which two digits stand at place 0x0009? They are the protocol, UDP",detailHtml:"Counting begins with 0. Each group of four digits is two bytes"}],flags:[],quiz:[{id:"q1",prompt:"Why do people almost always use tcpdump with -n?",options:["It removes the packets of tcpdump itself","Without it, nothing is written to a file","It makes tcpdump record all the network cards of the computer at once","Without it, tcpdump asks a name server for every address, and is slow"],correct:3,explanation:"And these questions are traffic themselves. They appear in your recording, and tell others which addresses you look at.",promptHtml:"Why do people almost always use tcpdump with -n?",optionsHtml:["It removes the packets of tcpdump itself","Without it, nothing is written to a file","It makes tcpdump record all the network cards of the computer at once","Without it, tcpdump asks a name server for every address, and is slow"],explHtml:"And these questions are traffic themselves. They appear in your recording, and tell others which addresses you look at."},{id:"q2",prompt:"Which line is the first packet of a TCP connection?",options:["Flags [S.], seq 41518, ack 42395, win 64240","Flags [.], ack 1, win 1026, length 0","Flags [S], seq 42395, win 64240, length 0","Flags [P.], seq 1:130, ack 1, win 1026"],correct:2,explanation:"S alone is the SYN. S with the dot is the answer, SYN and ACK. The dot always means ACK.",promptHtml:"Which line is the first packet of a TCP connection?",optionsHtml:["Flags [S.], seq 41518, ack 42395, win 64240","Flags [.], ack 1, win 1026, length 0","Flags [S], seq 42395, win 64240, length 0","Flags [P.], seq 1:130, ack 1, win 1026"],explHtml:"S alone is the SYN. S with the dot is the answer, SYN and ACK. The dot always means ACK."},{id:"q3",prompt:"What does -c 100 do?",options:["It records for 100 seconds","It compresses the file to 100 kilobytes","It stops after 100 packets","It cuts every packet after 100 bytes"],correct:2,explanation:"A good habit on a busy server: without it, the lines run over the screen faster than you can read.",promptHtml:"What does -c 100 do?",optionsHtml:["It records for 100 seconds","It compresses the file to 100 kilobytes","It stops after 100 packets","It cuts every packet after 100 bytes"],explHtml:"A good habit on a busy server: without it, the lines run over the screen faster than you can read."},{id:"q4",prompt:"tcpdump ends with 1200 packets captured, 1450 received by filter, 250 dropped by kernel. What does that tell you?",options:["250 packets did not fit the filter","The firewall has blocked 250 packets of an attacker","The recording has gaps, tcpdump was too slow","250 packets were damaged on the cable"],correct:2,explanation:"The memory for new packets was full. Write to a file with -w, use a narrower filter, or a larger buffer with -B.",promptHtml:"tcpdump ends with 1200 packets captured, 1450 received by filter, 250 dropped by kernel. What does that tell you?",optionsHtml:["250 packets did not fit the filter","The firewall has blocked 250 packets of an attacker","The recording has gaps, tcpdump was too slow","250 packets were damaged on the cable"],explHtml:"The memory for new packets was full. Write to a file with -w, use a narrower filter, or a larger buffer with -B."},{id:"q5",prompt:"You see 09:00:03.010451 IP 10.20.4.46.49469 > 10.20.4.20.80. Who is the client?",options:["Nobody can say that without the whole connection and its handshake","10.20.4.20, because it has the smaller port number","10.20.4.46, it uses the high random port","Both, TCP has no client"],correct:2,explanation:"Servers wait at known, small numbers like 80. Clients take a high number for each connection.",promptHtml:"You see 09:00:03.010451 IP 10.20.4.46.49469 &gt; 10.20.4.20.80. Who is the client?",optionsHtml:["Nobody can say that without the whole connection and its handshake","10.20.4.20, because it has the smaller port number","10.20.4.46, it uses the high random port","Both, TCP has no client"],explHtml:"Servers wait at known, small numbers like 80. Clients take a high number for each connection."}],groups:[{title:"Start and stop",checks:["cards","right","numbers","stop","any"]},{title:"Reading lines",checks:["first","port","total","date"]},{title:"Deeper",checks:["mac","ttl","text","hexa"]}],walk:`<ol>
<li><code>tcpdump -D</code></li>
<li><code>sudo tcpdump -i eth0 -c 5</code></li>
<li><code>sudo tcpdump -i eth0 -n -c 5</code></li>
<li><code>sudo tcpdump -i eth0 -n</code>, wait, Ctrl+C</li>
<li><code>sudo tcpdump -i any -n -c 5</code></li>
<li><code>tcpdump -n -r /srv/captures/morning.pcap -c 8</code>. The name stands behind <code>A?</code></li>
<li>The last number of the first address in line 3</li>
<li><code>tcpdump -r /srv/captures/morning.pcap --count</code></li>
<li>The table under Time</li>
<li><code>tcpdump -ne -r /srv/captures/morning.pcap -c 4</code>. In line 4, web01 is the sender</li>
<li><code>tcpdump -nv -r /srv/captures/morning.pcap -c 1</code></li>
<li><code>tcpdump -n -A -r /srv/captures/morning.pcap -c 7</code></li>
<li><code>tcpdump -n -X -r /srv/captures/morning.pcap -c 1</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To choose a network card, start a recording and stop it</li>
<li>To read a line of tcpdump, word by word</li>
<li>The options for names, times and details</li>
<li>To look into a packet, as text and in hexadecimal</li>
</ul>
<p><strong>tcpdump</strong> is a small program from 1988. It prints one line for every packet that passes a network card. Almost every Linux server, router and firewall has it, or can have it in a minute. It needs no window, so it works over SSH, too. The library below it, <strong>libpcap</strong>, is also used by the Packet Viewer and many other programs. That is why they all share the same file format.</p>
<h2 id="s-start-and-stop">Start and stop</h2>
<pre><code>sudo tcpdump -i eth0 -c 10
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo</code></td>
<td>Listening to a network card needs administrator rights. Reading a file does not</td>
</tr>
<tr>
<td><code>-i eth0</code></td>
<td>The card, in full the <strong>interface</strong>. Without it, tcpdump takes the first one that it finds, and that is not always the right one</td>
</tr>
<tr>
<td><code>-c 10</code></td>
<td>Stop after ten packets (count)</td>
</tr>
</tbody></table></div>
<p><code>tcpdump -D</code> lists the interfaces. <code>any</code> is a special one: all cards at once. Then every line names the card and the direction, <code>In</code> or <code>Out</code>. That is handy on a server with several cards, when you do not know which way a packet takes.</p>
<p>Without <code>-c</code> it runs until you press <strong>Ctrl+C</strong>. At the end come three numbers:</p>
<pre><code>12 packets captured
12 packets received by filter
0 packets dropped by kernel
</code></pre>
<p>The last one should be 0. <strong>Dropped by kernel</strong> means that packets came faster than tcpdump could handle them, and your recording has gaps. Then write to a file in place of the screen, or record less.</p>
<h2 id="s-reading-a-line">Reading a line</h2>
<pre><code>09:00:03.010000 IP 10.20.4.46.49469 &gt; 10.20.4.20.80: Flags [S], seq 4239574868, win 64240, length 0
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>09:00:03.010000</code></td>
<td>The time, down to a millionth of a second</td>
</tr>
<tr>
<td><code>IP</code></td>
<td>IPv4. <code>IP6</code> is IPv6, <code>ARP</code> is ARP</td>
</tr>
<tr>
<td><code>10.20.4.46.49469</code></td>
<td>The sender. The <strong>last number is the port</strong>, after the fourth dot</td>
</tr>
<tr>
<td><code>&gt;</code></td>
<td>The direction</td>
</tr>
<tr>
<td><code>10.20.4.20.80</code></td>
<td>The receiver, port 80</td>
</tr>
<tr>
<td><code>Flags [S]</code></td>
<td>The flags of TCP: <code>S</code> SYN, <code>.</code> ACK, <code>P</code> push, <code>F</code> FIN, <code>R</code> reset</td>
</tr>
<tr>
<td><code>seq</code>, <code>ack</code>, <code>win</code></td>
<td>Numbers of TCP, from the module about TCP and UDP. From the second packet on, they count from 1, so that people can read them</td>
</tr>
<tr>
<td><code>length 0</code></td>
<td>Bytes of content, without the headers</td>
</tr>
</tbody></table></div>
<p>Other protocols have other lines. For DNS, <code>28157+ A? web01.harbourline.lab.</code> is a question with the number 28157, and <code>1/0/0 A 10.20.4.20</code> an answer with one entry. For ping you read <code>ICMP echo request</code>. If tcpdump knows the content, the first line of it stands at the end: <code>HTTP: GET / HTTP/1.1</code>.</p>
<h2 id="s-names-or-numbers">Names or numbers</h2>
<p>Without further options, tcpdump tries to be friendly. It prints <code>web01.http</code> in place of <code>10.20.4.20.80</code>. To find the names, it asks a name server about every address. This has three disadvantages:</p>
<ul>
<li>It is slow. The output waits for the answers.</li>
<li>The questions are packets, too, and they appear in your recording.</li>
<li>A name is only a claim. Port 80 is printed as <code>http</code>, whatever really runs there.</li>
</ul>
<p>So make <code>-n</code> a habit: <strong>numbers only</strong>. In an investigation it is a must, because the questions would tell the owner of an address that somebody is looking at it.</p>
<h2 id="s-more-or-less-detail">More or less detail</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>-q</code></td>
<td>Less: only addresses, protocol and length</td>
</tr>
<tr>
<td><code>-v</code>, <code>-vv</code>, <code>-vvv</code></td>
<td>More: TTL, ID, the length of the IP packet, checksums, all lines of an HTTP header</td>
</tr>
<tr>
<td><code>-e</code></td>
<td>The Ethernet header, with the MAC addresses</td>
</tr>
<tr>
<td><code>-#</code></td>
<td>A number in front of every line</td>
</tr>
<tr>
<td><code>-S</code></td>
<td>The real sequence numbers of TCP</td>
</tr>
</tbody></table></div>
<p>The <strong>TTL</strong> is a small fingerprint. Windows starts with 128, Linux, macOS and phones with 64. Every router takes away 1. A packet with 117 probably left a Windows computer 11 routers away.</p>
<p>Options with one letter can be joined: <code>-nve</code> is the same as <code>-n -v -e</code>.</p>
<h3 id="s-time">Time</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Time column</th>
</tr>
</thead>
<tbody><tr>
<td>none</td>
<td>Time of day</td>
</tr>
<tr>
<td><code>-t</code></td>
<td>None</td>
</tr>
<tr>
<td><code>-tt</code></td>
<td>Seconds since 1 January 1970, good for scripts</td>
</tr>
<tr>
<td><code>-ttt</code></td>
<td>Time since the line before, good for finding pauses</td>
</tr>
<tr>
<td><code>-tttt</code></td>
<td><strong>Date</strong> and time, good for reports</td>
</tr>
<tr>
<td><code>-ttttt</code></td>
<td>Time since the first line</td>
</tr>
</tbody></table></div>
<h2 id="s-looking-into-the-packet">Looking into the packet</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>-A</code></td>
<td>The content as text (ASCII)</td>
</tr>
<tr>
<td><code>-x</code></td>
<td>In hexadecimal</td>
</tr>
<tr>
<td><code>-X</code></td>
<td>Both side by side</td>
</tr>
<tr>
<td><code>-xx</code>, <code>-XX</code></td>
<td>The same, with the Ethernet header</td>
</tr>
</tbody></table></div>
<p><code>-A</code> is good for everything that is text: HTTP, mail, FTP. Characters that cannot be printed become dots.</p>
<pre><code>tcpdump -n -X -r /srv/captures/morning.pcap -c 1
	0x0000:  4500 0043 9649 4000 8011 4809 0a14 042e  E..C.I@...H......
	0x0010:  0a14 0402 d9b1 0035 002f 78ef 6dfd 0100  .......5./x.m...
</code></pre>
<p>On the left stands the place of the first byte in the row, in hexadecimal. <code>45</code> is the first byte of an IPv4 packet: version 4, and a header of 5 times 4 bytes. At place 0x0009 stands the protocol: <code>06</code> TCP, <code>11</code> UDP (17 in decimal), <code>01</code> ICMP. At 0x000c begins the address of the sender: <code>0a14 042e</code> is 10.20.4.46.</p>
<p>What you see with <code>-A</code>, everybody on the way can see as well. For HTTP, FTP, telnet and mail without encryption this means names, passwords and letters. That is the reason for the permission in lab 1, and for encryption everywhere.</p>
<h2 id="s-reading-a-file">Reading a file</h2>
<p><code>-r FILE</code> reads a recording in place of a network card. All options for the display work in the same way, and you do not need sudo. <code>--count</code> prints only the number of packets. How to write such files is the subject of lab 4.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.tcpdump.org/manpages/tcpdump.1.html" target="_blank" rel="noopener noreferrer">Manual page of tcpdump</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc791" target="_blank" rel="noopener noreferrer">RFC 791: Internet Protocol, with the picture of the header</a></li>
<li><a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml" target="_blank" rel="noopener noreferrer">IANA: Protocol numbers</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"03-capture-filters",title:"Capture filters: record only what you need",summary:"On a busy server a recording of everything is useless after a minute. Write filters by address, port, protocol, flag and even by single bytes, and avoid the mistakes that make people miss the important packet.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["tcpdump","bpf","capture filter","tcp flags"],objectives:["Filter by host, network, port and direction","Combine conditions with and, or, not and brackets","Find connection attempts, refusals and unanswered pings","Look for bytes at a fixed place"],standards:{mitre_attack:["T1040"],nist:["SP 800-86","SP 800-94"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["terminal","packets","files","guide"],open:["terminal"],banner:!1,notify:{title:"Too much",body:"Martin: last week somebody recorded everything on the file server. After ten minutes the disk was full, and nobody could open the file. Learn to say what you want before you press Enter.",icon:"terminal"},files:[{path:"/srv/captures/README.txt",content:`office.pcap   Tuesday 1 December 2026, 09:00 to 09:20 (UTC)

10.20.4.1  r1         10.20.4.2  dns1      10.20.4.20 web01     10.20.4.60 printer
10.20.4.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1",hosts:{web01:"10.20.4.20",dns1:"10.20.4.2"},visits:[{to:"10.20.4.20",port:80,every:4,send:`GET /weather HTTP/1.1\r
Host: web01\r
Connection: close\r
\r
`}]},sw1:{type:"switch",at:[300,200]},web01:{type:"server",at:[480,90],ip:"10.20.4.20/24",gw:"10.20.4.1",services:{http:{paths:{"/":`Harbourline intranet
`,"/weather":`wind 4, rain later
`}},ssh:!0}}},cables:["pc1 sw1","web01 sw1"],traces:[{path:"/srv/captures/office.pcap",scene:"office"}]}},checks:[{id:"host",title:"The recording `/srv/captures/office.pcap` has more than 1400 packets. How many of them have to do with Tyler's computer, 10.20.4.45?",detail:"`tcpdump -n -r FILE --count 'FILTER'`",type:"answer_submitted",prompt:"Number",accept:["219"],see:{t:"Words of the filter",id:"s-words-of-the-filter"},near:[{k:"ans",v:"1423",html:"That is the whole file. The filter stands at the end of the command, in quotes."},{k:"ans",v:"109",html:"That is only one direction. <code>host</code> counts both."},{k:"cmd",re:"ip\\.addr",fl:"",html:"That is a display filter for the Packet Viewer. tcpdump says <code>host 10.20.4.45</code>."}],hints:["The word is <code>host</code>, followed by the address.","<code>tcpdump -n -r /srv/captures/office.pcap --count &#39;host 10.20.4.45&#39;</code>","<strong>219</strong> packets"],learnHtml:"The most important filter is a single address. If one computer has a problem, record this computer, and all its protocols. The fault is often not where you think.",answer:{v:"219"},titleHtml:"The recording <code>/srv/captures/office.pcap</code> has more than 1400 packets. How many of them have to do with Tyler&#39;s computer, 10.20.4.45?",detailHtml:"<code>tcpdump -n -r FILE --count &#39;FILTER&#39;</code>"},{id:"from",title:"And how many of them did Tyler's computer **send**?",type:"answer_submitted",prompt:"Number",accept:["109"],see:{t:"Words of the filter",id:"s-words-of-the-filter"},near:[{k:"ans",v:"110",html:"That is the other direction, <code>dst host</code>. The task asks for what he sent."}],hints:["Put <code>src</code> in front: source.","<code>tcpdump -n -r /srv/captures/office.pcap --count &#39;src host 10.20.4.45&#39;</code>","He sent <strong>109</strong> packets, and got 110."],learnHtml:"What does he send, and what does he get? The direction is one of the first questions when somebody suspects that data is leaving the house.",answer:{v:"109"},titleHtml:"And how many of them did Tyler&#39;s computer <strong>send</strong>?"},{id:"port",title:"How many DNS packets are there? Filter by the port",type:"answer_submitted",prompt:"Number",accept:["80"],see:{t:"Words of the filter",id:"s-words-of-the-filter"},near:[{k:"ans",v:"40",html:"That is one direction only. Without src or dst, port counts both."},{k:"ans",v:"0",html:"Is it <code>port 53</code>? With <code>tcp port 53</code> you see only the rare DNS over TCP."}],hints:["The word is <code>port</code>.","<code>tcpdump -n -r /srv/captures/office.pcap --count &#39;port 53&#39;</code>","<strong>80</strong>, so 40 questions with 40 answers."],learnHtml:"A port stands for a service, as long as everybody keeps to the rules. DNS uses port 53. The filter counts questions and answers, because port 53 is on one side of both.",answer:{v:"80"},titleHtml:"How many DNS packets are there? Filter by the port"},{id:"net",title:"Look at the traffic with the network 192.0.2.0/24, but without port 443. Tyler's computer knocks there at an unusual TCP port and gets no answer. Which port?",type:"answer_submitted",prompt:"Port",accept:["8443"],see:{t:"And, or, not",id:"s-and-or-not"},near:[{k:"ans",v:"123",html:"That is NTP over UDP, from the servers, and it is answered. Look for Tyler&#39;s address and TCP."},{k:"ans",v:"49482",html:"That is the port on his own side. Which one does he knock at?"},{k:"ans",v:"443",html:"That one is left out with <code>not port 443</code>. What remains?"}],hints:["Combine two conditions: the network, and not port 443.","<code>tcpdump -n -r /srv/captures/office.pcap &#39;net 192.0.2.0/24 and not port 443&#39;</code>","Four lines with <code>[S]</code> from 10.20.4.45, always to port <strong>8443</strong>. Nobody answers."],learnHtml:"Whole networks can be filtered, too. Companies often own such a block of addresses. And &quot;all except the known&quot; is a good way to find something odd.",answer:{v:"8443"},titleHtml:"Look at the traffic with the network 192.0.2.0/24, but without port 443. Tyler&#39;s computer knocks there at an unusual TCP port and gets no answer. Which port?"},{id:"rest",title:"How many packets are **neither** port 80 nor port 443?",type:"answer_submitted",prompt:"Number",accept:["225"],see:{t:"And, or, not",id:"s-and-or-not"},near:[{k:"ans",v:"1423",html:"With <code>or</code>, every packet fits: a packet on port 80 is not on 443. You need <code>and</code>."},{k:"ans",v:"1198",html:"That is the web traffic itself. You want the rest."},{k:"cmd",re:"not port 80 or (not )?port 443",fl:"",html:"Read it aloud: not 80, or 443. That is something else. Try <code>not port 80 and not port 443</code>."}],hints:["Both conditions must be true: not 80, <strong>and</strong> not 443.","<code>tcpdump -n -r /srv/captures/office.pcap --count &#39;not port 80 and not port 443&#39;</code>","<strong>225</strong> packets"],learnHtml:"Web traffic makes up most of it. If you take it away, the rest is small enough to read. &quot;Neither nor&quot; sounds easy, but many people write it wrong.",answer:{v:"225"},titleHtml:"How many packets are <strong>neither</strong> port 80 nor port 443?"},{id:"brackets",title:"How many packets of Mary's computer (10.20.4.41) belong to web traffic, port 80 **or** 443?",type:"answer_submitted",prompt:"Number",accept:["112"],see:{t:"And, or, not",id:"s-and-or-not"},near:[{k:"ans",v:"1006",html:"That is the trap. Without brackets, you get port 443 of everybody. Put the two ports into brackets."},{k:"cmd",re:"tcpdump [^']*\\(",fl:"",html:"The shell wants to read the brackets itself. Put the whole filter into single quotes."}],hints:["<code>and</code> and <code>or</code> have the same rank, and are read from left to right.","Brackets around the two ports, and single quotes around everything.","<code>&#39;host 10.20.4.41 and (port 80 or port 443)&#39;</code> finds <strong>112</strong> packets."],learnHtml:"This is the trap in which most people land. Without brackets the filter is valid, tcpdump does not complain, and the result is wrong by a factor of nine.",answer:{v:"112"},titleHtml:"How many packets of Mary&#39;s computer (10.20.4.41) belong to web traffic, port 80 <strong>or</strong> 443?"},{id:"echo",title:"Count the ping questions and the ping answers. How many questions got **no** answer?",detail:"`icmp[icmptype] == icmp-echo` and `icmp[icmptype] == icmp-echoreply`",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Flags and types",id:"s-flags-and-types"},near:[{k:"ans",v:"22",html:"That is the number of questions. How many answers are there?"},{k:"ans",v:"43",html:"That is all together. Count questions and answers separately."}],hints:["Count twice, once with <code>icmp-echo</code>, once with <code>icmp-echoreply</code>.","<code>tcpdump -r /srv/captures/office.pcap --count &#39;icmp[icmptype] == icmp-echo&#39;</code>","22 questions, 21 answers. <strong>1</strong> is missing."],learnHtml:"If two numbers do not agree, something is missing. This works with pings, with DNS, with every kind of question and answer.",answer:{v:"1"},titleHtml:"Count the ping questions and the ping answers. How many questions got <strong>no</strong> answer?",detailHtml:"<code>icmp[icmptype] == icmp-echo</code> and <code>icmp[icmptype] == icmp-echoreply</code>"},{id:"syn",title:"Every new TCP connection begins with a packet that has SYN set, but not ACK. How many of these packets are there?",type:"answer_submitted",prompt:"Number",accept:["66"],see:{t:"Flags and types",id:"s-flags-and-types"},near:[{k:"ans",v:"127",html:"These are all packets with SYN, also the answers with SYN and ACK. Look at both bits."}],hints:["The first packet has SYN, and the ACK bit is not set.","<code>&#39;tcp[tcpflags] &amp; (tcp-syn|tcp-ack) == tcp-syn&#39;</code>","<strong>66</strong> packets"],learnHtml:"This filter gives you the list of all attempts to connect, also those that failed. On a server it is the fastest answer to the question who talks to it.",answer:{v:"66"},titleHtml:"Every new TCP connection begins with a packet that has SYN set, but not ACK. How many of these packets are there?"},{id:"refused",title:"One connection was refused with a RST. Which port on web01 is closed?",type:"answer_submitted",prompt:"Port",accept:["8080"],see:{t:"Flags and types",id:"s-flags-and-types"},near:[{k:"ans",v:"49481",html:"That is the port of the client. The RST comes from the closed port, in front of the arrow."}],hints:["The filter is <code>&#39;tcp[tcpflags] &amp; tcp-rst != 0&#39;</code>.","The RST comes from the server. So the closed port stands in front of the arrow.","web01 has nothing on port <strong>8080</strong>"],learnHtml:"A closed port answers with RST: nobody is listening here. A few of them are normal. Hundreds within a minute mean that somebody tries doors.",answer:{v:"8080"},titleHtml:"One connection was refused with a RST. Which port on web01 is closed?"},{id:"bytes",title:"Somebody sent a web form. Such a request begins with `POST`. Find it with a filter for the first four bytes of the content. Which address sent it?",detail:"In hexadecimal, POST is 50 4f 53 54",type:"answer_submitted",prompt:"Address",accept:["10.20.4.42"],see:{t:"Single bytes",id:"s-single-bytes"},near:[{k:"ans",v:"10.20.4.20",html:"That is the server that gets the form. Who sends it?"},{k:"cmd",re:`tcp\\[20:4\\] *=+ *['"]?POST`,fl:"",html:"The filter compares numbers. POST is 0x504f5354."}],hints:["<code>tcp[20:4]</code> are the first four bytes of the content.","<code>&#39;tcp[20:4] = 0x504f5354&#39;</code>","It comes from <strong>10.20.4.42</strong>, Paige, who saves her rota."],learnHtml:"Ports can be chosen freely, but a language gives itself away by its first word. In this way you find web forms, and also SSH on a port where nobody expects it.",answer:{v:"10.20.4.42"},titleHtml:"Somebody sent a web form. Such a request begins with <code>POST</code>. Find it with a filter for the first four bytes of the content. Which address sent it?",detailHtml:"In hexadecimal, POST is 50 4f 53 54"},{id:"live",title:"Now on the network card. Record 5 packets that web01 **sends** from port 80, nothing else",type:"simulated_state",condition:"tdall(src host 10.20.4.20 and tcp src port 80, 5) && tcpdump == 5",see:{t:"Words of the filter",id:"s-words-of-the-filter"},near:[{k:"cmd",re:"^sudo tcpdump (?!.*src)",fl:"",html:"That shows both directions. Add <code>src</code>, because only what web01 sends counts."},{k:"cmd",re:"^tcpdump",fl:"",html:"For the network card you need <code>sudo</code>."},{k:"cmd",re:"dst port 80",fl:"",html:"That is the direction to the server. Its answers come <strong>from</strong> port 80."}],hints:["<code>src host</code> names the sender, <code>src port</code> its port.","The output must contain only lines that begin with 10.20.4.20.80.","<code>sudo tcpdump -n -i eth0 -c 5 &#39;src host web01 and src port 80&#39;</code>"],learnHtml:"In a file you can try as often as you like. On the card you have one chance. Say clearly which side and which port you mean.",answer:{cmds:["sudo tcpdump -n -i eth0 -c 5 'src host web01 and src port 80'"]},titleHtml:"Now on the network card. Record 5 packets that web01 <strong>sends</strong> from port 80, nothing else"},{id:"wrong",title:"Before a long recording, test your filter. Type one with a mistake, for example `'port 80 and'`, and read what tcpdump says",type:"simulated_state",condition:"said(/tcpdump/, /syntax error/)",see:{t:"When it goes wrong",id:"s-when-it-goes-wrong"},near:[{k:"cmd",re:"unknown",fl:"",html:"A name that cannot be resolved gives another message. Now leave out a word, for example <code>&#39;port 80 and&#39;</code>."}],hints:["Leave something out at the end.","<code>tcpdump -r /srv/captures/office.pcap &#39;port 80 and&#39;</code>","The answer is always the same: syntax error. It does not say where. So build long filters step by step."],learnHtml:"It is better to know the error message before you need it. A filter is translated before the recording begins, so a mistake shows at once and costs you nothing.",answer:{cmds:["tcpdump -r /srv/captures/office.pcap 'port 80 and' || true"]},titleHtml:"Before a long recording, test your filter. Type one with a mistake, for example <code>&#39;port 80 and&#39;</code>, and read what tcpdump says"},{id:"viewer",title:"The Packet Viewer knows the same language, but only before the start. Enter `port 80 and not host 10.20.4.2` as the capture filter, and start on eth0",type:"simulated_state",condition:"pk.live && pk.capfilter ~ /port (80|http).*not (host )?10\\.20\\.4\\.2|not (host )?10\\.20\\.4\\.2.*port (80|http)/",see:{t:"Why filter before recording",id:"s-why-filter-before-recording"},near:[{k:"if",cond:"pk.live && !pk.capfilter",html:"The recording runs without a filter. Capture &gt; Options takes you back to the list, and the field stands above it."},{k:"if",cond:"pk.filter",html:"That line is the display filter. The capture filter stands on the page with the network cards."}],hints:["Open the Packet Viewer. The field is called &quot;using this filter&quot;.","Type <code>port 80 and not host 10.20.4.2</code>, then double-click eth0.","Every few seconds, a visit to web01 appears."],learnHtml:"In the window, the capture filter stands above the list of the network cards. It turns green when it is valid. After the start it cannot be changed any more. The line above the packet list is for the other language.",answer:{steps:["Every few seconds, a visit to web01 appears."]},titleHtml:"The Packet Viewer knows the same language, but only before the start. Enter <code>port 80 and not host 10.20.4.2</code> as the capture filter, and start on eth0"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between a capture filter and a display filter?",options:["The first is for experts, the second for beginners","The first works only on files, and the second only on network cards","They are two names for the same thing","The first decides what is recorded, the second only what you see"],correct:3,explanation:"What a capture filter leaves out is gone for ever. If you are not sure, record a little more, and filter the display later.",promptHtml:"What is the difference between a capture filter and a display filter?",optionsHtml:["The first is for experts, the second for beginners","The first works only on files, and the second only on network cards","They are two names for the same thing","The first decides what is recorded, the second only what you see"],explHtml:"What a capture filter leaves out is gone for ever. If you are not sure, record a little more, and filter the display later."},{id:"q2",prompt:"You type tcpdump -n not port 22 and (port 80 or port 443), without quotes. What happens?",options:["tcpdump ignores everything after the first bracket","Only port 443 is recorded","Exactly what you want","The shell complains about the bracket"],correct:3,explanation:"Brackets, & and > mean something to the shell. Put every filter into single quotes, then nothing can go wrong.",promptHtml:"You type tcpdump -n not port 22 and (port 80 or port 443), without quotes. What happens?",optionsHtml:["tcpdump ignores everything after the first bracket","Only port 443 is recorded","Exactly what you want","The shell complains about the bracket"],explHtml:"Brackets, &amp; and &gt; mean something to the shell. Put every filter into single quotes, then nothing can go wrong."},{id:"q3",prompt:"How does tcpdump read: host A and port 80 or port 443?",options:["It depends on the traffic","As host A and (port 80 or port 443)","As an error, because brackets are missing","As (host A and port 80) or port 443"],correct:3,explanation:"In this language, and and or have the same rank and are read from left to right. So port 443 of everybody is included.",promptHtml:"How does tcpdump read: host A and port 80 or port 443?",optionsHtml:["It depends on the traffic","As host A and (port 80 or port 443)","As an error, because brackets are missing","As (host A and port 80) or port 443"],explHtml:"In this language, and and or have the same rank and are read from left to right. So port 443 of everybody is included."},{id:"q4",prompt:"You work on a server over SSH and start tcpdump without a filter. Lines run over the screen without end. Why?",options:["Each printed line makes new SSH packets","The server is under attack","tcpdump shows every packet twice","The network card is defective and repeats packets"],correct:0,explanation:"A loop. The filter not port 22, or better, not host with your own address, stops it.",promptHtml:"You work on a server over SSH and start tcpdump without a filter. Lines run over the screen without end. Why?",optionsHtml:["Each printed line makes new SSH packets","The server is under attack","tcpdump shows every packet twice","The network card is defective and repeats packets"],explHtml:"A loop. The filter not port 22, or better, not host with your own address, stops it."},{id:"q5",prompt:"What does tcp[13] mean?",options:["The thirteenth packet of a connection","Port 13","The first 13 bytes of the content","The byte at place 13 of the TCP header, the flags"],correct:3,explanation:"Counting begins with 0. Because nobody wants to remember that number, there is the name tcpflags.",promptHtml:"What does tcp[13] mean?",optionsHtml:["The thirteenth packet of a connection","Port 13","The first 13 bytes of the content","The byte at place 13 of the TCP header, the flags"],explHtml:"Counting begins with 0. Because nobody wants to remember that number, there is the name tcpflags."}],groups:[{title:"Who and where",checks:["host","from","port","net"]},{title:"Combine",checks:["rest","brackets"]},{title:"Flags and bytes",checks:["echo","syn","refused","bytes"]},{title:"On the network card",checks:["live","wrong","viewer"]}],walk:`<ol>
<li><code>tcpdump -n -r /srv/captures/office.pcap --count &#39;host 10.20.4.45&#39;</code></li>
<li>The same with <code>src host</code></li>
<li><code>&#39;port 53&#39;</code></li>
<li><code>&#39;net 192.0.2.0/24 and not port 443&#39;</code>, without <code>--count</code></li>
<li><code>&#39;not port 80 and not port 443&#39;</code></li>
<li><code>&#39;host 10.20.4.41 and (port 80 or port 443)&#39;</code>, with brackets</li>
<li>Two filters with <code>icmp[icmptype]</code>, then subtract</li>
<li><code>&#39;tcp[tcpflags] &amp; (tcp-syn|tcp-ack) == tcp-syn&#39;</code></li>
<li><code>&#39;tcp[tcpflags] &amp; tcp-rst != 0&#39;</code>: the closed port is the one that sends the RST</li>
<li><code>&#39;tcp[20:4] = 0x504f5354&#39;</code></li>
<li><code>sudo tcpdump -n -i eth0 -c 5 &#39;src host web01 and tcp src port 80&#39;</code></li>
<li><code>tcpdump -r /srv/captures/office.pcap &#39;port 80 and&#39;</code></li>
<li>Packet Viewer: the line &quot;using this filter&quot; above the interfaces, then double-click eth0</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The words of the filter language: host, net, port, src, dst</li>
<li>To combine them, and why brackets and quotes are so important</li>
<li>To find attempts, refusals and unanswered pings by the flags</li>
<li>To look at single bytes</li>
<li>When it is better not to filter</li>
</ul>
<h2 id="s-why-filter-before-recording">Why filter before recording</h2>
<p>A line with 1 Gbit/s can fill a disk with 7 gigabytes per minute. Nobody can store or read that. A <strong>capture filter</strong> decides in the kernel of the system which packets are kept. All others cost almost no time. The technique is called <strong>BPF</strong> (Berkeley Packet Filter), and tcpdump, the Packet Viewer, tshark and many security systems use the same language.</p>
<p>But remember: <strong>what the filter leaves out is gone for ever.</strong> If you record only port 80, and the fault is in DNS, you will never see it. As a rule, filter by the computer that you are interested in, not by the protocol that you suspect.</p>
<p>This language is not the one of the filter line in the Packet Viewer. <code>tcp.port == 80</code> is a display filter, <code>tcp port 80</code> a capture filter. The next lab but two is about display filters.</p>
<h2 id="s-words-of-the-filter">Words of the filter</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Fits</th>
</tr>
</thead>
<tbody><tr>
<td><code>host 10.20.4.45</code></td>
<td>Everything from or to this address</td>
</tr>
<tr>
<td><code>net 10.20.4.0/24</code></td>
<td>Everything from or to this network</td>
</tr>
<tr>
<td><code>port 53</code></td>
<td>TCP or UDP, on either side</td>
</tr>
<tr>
<td><code>portrange 8000-8100</code></td>
<td>Several ports</td>
</tr>
<tr>
<td><code>src host ...</code>, <code>dst port ...</code></td>
<td>Only one direction: source or destination</td>
</tr>
<tr>
<td><code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>arp</code>, <code>ip6</code></td>
<td>A protocol</td>
</tr>
<tr>
<td><code>ether host 00:26:b9:4d:8f:14</code></td>
<td>A MAC address</td>
</tr>
<tr>
<td><code>broadcast</code>, <code>multicast</code></td>
<td>Frames for everybody, or for a group</td>
</tr>
<tr>
<td><code>less 100</code>, <code>greater 1000</code></td>
<td>At most, or at least, so many bytes</td>
</tr>
<tr>
<td><code>vlan 20</code></td>
<td>Frames with this VLAN tag</td>
</tr>
</tbody></table></div>
<p>They can be put together: <code>tcp dst port 443</code>, <code>src net 192.0.2.0/24</code>. A word that is repeated can be left out: <code>port 80 or 443</code> is the same as <code>port 80 or port 443</code>.</p>
<p>A host is an address or a name that your computer can resolve. To see how much a filter finds in a file, count first:</p>
<pre><code>tcpdump -n -r office.pcap --count &#39;host 10.20.4.45&#39;
</code></pre>
<h2 id="s-and-or-not">And, or, not</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Sign</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>and</code></td>
<td><code>&amp;&amp;</code></td>
<td><code>host 10.20.4.45 and port 443</code></td>
</tr>
<tr>
<td><code>or</code></td>
<td><code>||</code></td>
<td><code>port 80 or port 443</code></td>
</tr>
<tr>
<td><code>not</code></td>
<td><code>!</code></td>
<td><code>not port 22</code></td>
</tr>
</tbody></table></div>
<p>Two traps cost people a lot of time.</p>
<p><strong>The rank.</strong> In this language, <code>and</code> and <code>or</code> are equal, and are read <strong>from left to right</strong>. So</p>
<pre><code>host 10.20.4.41 and port 80 or port 443
</code></pre>
<p>means: (port 80 of this host) or (port 443 of <strong>everybody</strong>). Use brackets as soon as both words appear:</p>
<pre><code>&#39;host 10.20.4.41 and (port 80 or port 443)&#39;
</code></pre>
<p><strong>The quotes.</strong> Brackets, <code>&amp;</code>, <code>|</code>, <code>!</code>, <code>&lt;</code> and <code>&gt;</code> mean something to the shell. Without quotes you get a strange error, or a file with an odd name. Put every filter into <strong>single quotes</strong>. Then the shell leaves it alone.</p>
<p>&quot;Neither 80 nor 443&quot; is <code>not port 80 and not port 443</code>, or shorter <code>not (port 80 or port 443)</code>. With <code>not port 80 or not port 443</code>, everything fits, because every packet is not one of the two.</p>
<h3 id="s-the-filter-for-work-over-ssh">The filter for work over SSH</h3>
<p>If you are connected to a server over SSH, every line that tcpdump prints is sent to you, and makes new packets, which are printed again. Leave yourself out: <code>not port 22</code>. Better is <code>not host</code> with your own address, because an attacker may use SSH, too.</p>
<h2 id="s-flags-and-types">Flags and types</h2>
<p>Sometimes neither address nor port helps, but the kind of packet does. For that you look at one byte of the header. <code>tcp[tcpflags]</code> is the byte with the flags.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td><code>tcp[tcpflags] &amp; tcp-syn != 0</code></td>
<td>Everything with SYN, also the answers</td>
</tr>
<tr>
<td><code>tcp[tcpflags] &amp; (tcp-syn|tcp-ack) == tcp-syn</code></td>
<td>Only the first packet of a connection: SYN, but not ACK</td>
</tr>
<tr>
<td><code>tcp[tcpflags] &amp; tcp-rst != 0</code></td>
<td>Refused or cut off</td>
</tr>
<tr>
<td><code>icmp[icmptype] == icmp-echo</code></td>
<td>Ping, the question</td>
</tr>
<tr>
<td><code>icmp[icmptype] == icmp-echoreply</code></td>
<td>Ping, the answer</td>
</tr>
<tr>
<td><code>icmp[icmptype] == icmp-unreach</code></td>
<td>&quot;Cannot be delivered&quot;</td>
</tr>
</tbody></table></div>
<p>Read <code>&amp;</code> as &quot;look only at&quot;. The second line says: look only at the bits SYN and ACK, and of these, exactly SYN must be set. This filter is one of the most useful of all. On a server with millions of packets per hour, it gives you a list of who wanted to talk to whom.</p>
<h2 id="s-single-bytes">Single bytes</h2>
<p><code>tcp[20:4]</code> means: from place 20 of the TCP part, four bytes. A TCP header without options has 20 bytes, so that is where the content begins. Compare it with a number in hexadecimal:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Text</th>
<th>Bytes</th>
<th>Filter</th>
</tr>
</thead>
<tbody><tr>
<td><code>GET </code></td>
<td>47 45 54 20</td>
<td><code>tcp[20:4] = 0x47455420</code></td>
</tr>
<tr>
<td><code>POST</code></td>
<td>50 4f 53 54</td>
<td><code>tcp[20:4] = 0x504f5354</code></td>
</tr>
<tr>
<td><code>SSH-</code></td>
<td>53 53 48 2d</td>
<td><code>tcp[20:4] = 0x5353482d</code></td>
</tr>
</tbody></table></div>
<p>The last one finds SSH on any port, also where somebody wants to hide it. If the header has options, the content begins later. The complete form works out the length of the header from byte 12:</p>
<pre><code>tcp[((tcp[12:1] &amp; 0xf0) &gt;&gt; 2):4] = 0x47455420
</code></pre>
<p>You do not have to learn that by heart. Many people keep a list of such lines.</p>
<p>In the same way <code>ip[8] &lt; 10</code> finds packets with a small TTL, which can be a traceroute.</p>
<h2 id="s-when-it-goes-wrong">When it goes wrong</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Reason</th>
</tr>
</thead>
<tbody><tr>
<td><code>can&#39;t parse filter expression: syntax error</code></td>
<td>A word is missing or wrong, a bracket is open, or it is a display filter</td>
</tr>
<tr>
<td><code>unknown host &#39;web1&#39;</code></td>
<td>The name cannot be resolved. Take the address</td>
</tr>
<tr>
<td><code>non-network bits set in &quot;10.20.4.5/24&quot;</code></td>
<td>A network must end with zeros: <code>10.20.4.0/24</code></td>
</tr>
<tr>
<td>Nothing at all is recorded</td>
<td>The filter is valid, but does not fit. Try again without it: is it the right interface?</td>
</tr>
</tbody></table></div>
<p>With tagged frames of a <strong>VLAN</strong>, <code>port 80</code> finds nothing, because everything is moved by four bytes. Then write <code>vlan and port 80</code>.</p>
<p>Test every filter for a few packets before you leave it alone for the night.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.tcpdump.org/manpages/pcap-filter.7.html" target="_blank" rel="noopener noreferrer">pcap-filter(7), the complete language</a></li>
<li><a href="https://wiki.wireshark.org/CaptureFilters" target="_blank" rel="noopener noreferrer">Wireshark Wiki: Capture filters, with many examples</a></li>
<li><a href="https://www.tcpdump.org/papers/bpf-usenix93.pdf" target="_blank" rel="noopener noreferrer">McCanne and Jacobson, The BSD Packet Filter, 1993</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"04-capture-files",title:"Files: save, cut, split and protect",summary:"Most recordings are read later, by somebody else, on another computer. Write files, let them rotate, cut the interesting minutes out of a long one, repair a damaged one, and keep the original safe as evidence.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["tcpdump","pcap","pcapng","ring buffer","capinfos","editcap","mergecap","evidence"],objectives:["Write recordings to files and read them again","Record for a long time without filling the disk","Cut, split and merge recordings","Keep a recording as evidence"],standards:{nist:["SP 800-86"],mitre_attack:["T1040"],cis:["Control 3"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["terminal","files","packets","guide"],open:["terminal"],banner:!1,notify:{title:"Please hand it over clean",body:"Paige: we want to give a recording to a specialist outside. She needs five minutes, not the whole day, and nothing about other people. And the original must stay as it is.",icon:"files"},files:[{path:"/srv/captures/README.txt",content:`office.pcap    Tuesday 1 December 2026, 09:00 to 09:20 (UTC), mirror port of sw1
yard-a.pcap    the same morning, sensor at the north gate, 09:00 to 09:02
yard-b.pcap    the same morning, sensor at the south gate, 09:01 to 09:04
broken.pcap    copied from a server whose disk was full
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1",hosts:{web01:"10.20.4.20"},visits:[{to:"10.20.4.20",port:80,every:3,send:`GET /weather HTTP/1.1\r
Host: web01\r
User-Agent: weather-widget/2.1 (Harbourline desktop)\r
Connection: close\r
\r
`}]},sw1:{type:"switch",at:[300,200]},web01:{type:"server",at:[480,90],ip:"10.20.4.20/24",gw:"10.20.4.1",services:{http:{paths:{"/":`Harbourline intranet
`,"/weather":`wind 4, rain later
`}}}}},cables:["pc1 sw1","web01 sw1"],traces:[{path:"/srv/captures/office.pcap",scene:"office"},{path:"/srv/captures/yard-a.pcap",scene:"office",seed:21,with:{minutes:4},from:0,to:120},{path:"/srv/captures/yard-b.pcap",scene:"office",seed:22,with:{minutes:4},from:60,to:240},{path:"/srv/captures/broken.pcap",scene:"office",seed:23,with:{minutes:4},from:0,to:100,chop:41}]}},checks:[{id:"write",title:"Record 20 packets from `eth0` into the file `/tmp/web.pcap`",type:"simulated_state",condition:"pcount(/tmp/web.pcap, 20, 20)",see:{t:"Writing to a file",id:"s-writing-to-a-file"},near:[{k:"cmd",re:"tcpdump .*> ?\\/tmp",fl:"",html:"That saves the text, not the packets. Use <code>-w</code> in place of <code>&gt;</code>."},{k:"if",cond:"pcapLike(/tmp/web.pcap, /./) && !pcount(/tmp/web.pcap, 20)",html:"There are fewer than 20 packets in the file. Record again with <code>-c 20</code>."},{k:"if",cond:"pcount(/tmp/web.pcap, 21)",html:"There are more than 20 packets in it. Record again with <code>-c 20</code>."}],hints:["Take the command from lab 2, and add <code>-w</code> with the name of the file.","<code>sudo tcpdump -i eth0 -c 20 -w /tmp/web.pcap</code>"],learnHtml:"With <code>-w</code> nothing is printed. The packets go to the disk just as they came from the cable. Later you can ask the file as many questions as you like.",answer:{cmds:["sudo tcpdump -i eth0 -c 20 -w /tmp/web.pcap"]},titleHtml:"Record 20 packets from <code>eth0</code> into the file <code>/tmp/web.pcap</code>"},{id:"owner",title:"Look at the new file with `ls -l`. You used sudo, but it does not belong to root. To whom does it belong?",type:"answer_submitted",prompt:"User",accept:["tcpdump"],see:{t:"Writing to a file",id:"s-writing-to-a-file"},near:[{k:"ans",v:"root",html:"Look again, at the third column. On this system it is another name."},{k:"ans",v:"learner",html:"You may read it, but you are not the owner. Look at the third column of <code>ls -l</code>."}],hints:["<code>ls -l</code> shows the owner in the third column.","<code>ls -l /tmp/web.pcap</code>","It is the user <strong>tcpdump</strong>"],learnHtml:"A program that reads data from strangers is a target. So tcpdump gives up the power of root as soon as the network card is open. The new file belongs to a user who may do nothing else.",answer:{v:"tcpdump"},titleHtml:"Look at the new file with <code>ls -l</code>. You used sudo, but it does not belong to root. To whom does it belong?"},{id:"short",title:"Record 20 packets into `/tmp/heads.pcap`, but keep only the first **96 bytes** of each: the headers, not the content",type:"simulated_state",condition:"pcount(/tmp/heads.pcap, 20) && psnap(/tmp/heads.pcap, 96)",see:{t:"Writing to a file",id:"s-writing-to-a-file"},near:[{k:"cmd",re:"tcpdump .*-S",fl:"",html:"The capital -S is something else. The length needs a small s: <code>-s 96</code>."},{k:"if",cond:"pcapLike(/tmp/heads.pcap, /./) && !psnap(/tmp/heads.pcap, 96)",html:"The packets in this file are complete. Add <code>-s 96</code>."}],hints:["The option for the length is <code>-s</code>, the snapshot length.","<code>sudo tcpdump -i eth0 -c 20 -s 96 -w /tmp/heads.pcap</code>"],learnHtml:"Who, when and how much is in the first bytes of a packet. What they said comes after that. If you do not need the content, do not record it. Your colleagues will thank you.",answer:{cmds:["sudo tcpdump -i eth0 -c 20 -s 96 -w /tmp/heads.pcap"]},titleHtml:"Record 20 packets into <code>/tmp/heads.pcap</code>, but keep only the first <strong>96 bytes</strong> of each: the headers, not the content"},{id:"ring",title:"Let tcpdump start a new file every **10 seconds**, and stop after **3 files**. Give them names with the time: `/tmp/ring-%H%M%S.pcap`",type:"simulated_state",condition:"pfiles(/tmp/ring-*.pcap, 3, 9)",see:{t:"Recording for a long time",id:"s-recording-for-a-long-time"},near:[{k:"cmd",re:"tcpdump .*-G 10(?!.*%)",fl:"",html:"Without the time in the name, each file overwrites the one before. Write <code>/tmp/ring-%H%M%S.pcap</code>."},{k:"cmd",re:"tcpdump .*-C 10",fl:"",html:"<code>-C</code> counts millions of bytes. The seconds are <code>-G</code>."}],hints:["<code>-G</code> is the number of seconds per file, <code>-W</code> the number of files.","<code>sudo tcpdump -i eth0 -G 10 -W 3 -w /tmp/ring-%H%M%S.pcap</code>","It takes half a minute. Then it stops by itself: Maximum file limit reached: 3"],learnHtml:"For a fault that comes at night you need many small files with the time in the name. Then you can fetch exactly the one that belongs to the complaint.",answer:{cmds:["sudo tcpdump -i eth0 -G 10 -W 3 -w /tmp/ring-%H%M%S.pcap"]},titleHtml:"Let tcpdump start a new file every <strong>10 seconds</strong>, and stop after <strong>3 files</strong>. Give them names with the time: <code>/tmp/ring-%H%M%S.pcap</code>"},{id:"facts",title:"Now `/srv/captures/office.pcap`. Ask `capinfos` for the facts. How large is a packet **on average**, in full bytes?",type:"answer_submitted",prompt:"Bytes",accept:["457","/^457([.,]\\d+)?( ?b(ytes)?)?$/"],see:{t:"Facts about a file",id:"s-facts-about-a-file"},near:[{k:"ans",v:"1423",html:"That is the number of packets. Look for Average packet size."},{k:"ans",v:"650",html:"That is the size of all data in kilobytes. Look for Average packet size."}],hints:["<code>capinfos /srv/captures/office.pcap</code>","Look for the line Average packet size.","<strong>457</strong> bytes. Many small confirmations and some full packets give a value in the middle."],learnHtml:"Before you open a file from somebody else: how big is it, from when is it, is the content complete? One command answers all of that.",answer:{v:"457"},titleHtml:"Now <code>/srv/captures/office.pcap</code>. Ask <code>capinfos</code> for the facts. How large is a packet <strong>on average</strong>, in full bytes?"},{id:"minutes",title:"Cut the five minutes from **09:05 to 09:10** out of it, and save them as `five.pcapng` in your home folder",detail:"`editcap -A 'from' -B 'to' INFILE OUTFILE`",type:"simulated_state",condition:'pdur(/home/learner/five.pcapng, 300) && pcount(/home/learner/five.pcapng, 100) && dfall(/home/learner/five.pcapng, frame.time >= "2026-12-01 09:05:00" and frame.time < "2026-12-01 09:10:00")',see:{t:"Cut, split and merge",id:"s-cut-split-and-merge"},near:[{k:"cmd",re:`editcap .*-A ['"]?09:`,fl:"",html:"editcap wants the date, too: <code>&#39;2026-12-01 09:05:00&#39;</code>"},{k:"if",cond:"pcapLike(/home/learner/five.pcapng, /./) && !pcount(/home/learner/five.pcapng, 1)",html:"The file is empty. Check date and time: 2026-12-01, from 09:05:00 to 09:10:00."},{k:"if",cond:"pcapLike(/home/learner/five.pcapng, /./) && !pdur(/home/learner/five.pcapng, 300)",html:"The file covers more than five minutes. You need both, <code>-A</code> and <code>-B</code>."}],hints:["The date is part of the time: <code>&#39;2026-12-01 09:05:00&#39;</code>, in quotes because of the space.","<code>editcap -A &#39;2026-12-01 09:05:00&#39; -B &#39;2026-12-01 09:10:00&#39; /srv/captures/office.pcap five.pcapng</code>"],learnHtml:"The specialist asked for five minutes. A small file is faster to read, and it contains fewer secrets that are none of her business.",answer:{cmds:["editcap -A '2026-12-01 09:05:00' -B '2026-12-01 09:10:00' /srv/captures/office.pcap five.pcapng"]},titleHtml:"Cut the five minutes from <strong>09:05 to 09:10</strong> out of it, and save them as <code>five.pcapng</code> in your home folder",detailHtml:"<code>editcap -A &#39;from&#39; -B &#39;to&#39; INFILE OUTFILE</code>"},{id:"tyler",title:"The specialist needs only Tyler's computer, 10.20.4.45. Read the original with a filter, and write the result to `tyler.pcap` in your home folder",type:"simulated_state",condition:"pall(/home/learner/tyler.pcap, host 10.20.4.45) && pcount(/home/learner/tyler.pcap, 219, 219)",see:{t:"Cut, split and merge",id:"s-cut-split-and-merge"},near:[{k:"if",cond:"pcapLike(/home/learner/tyler.pcap, /./) && !pall(/home/learner/tyler.pcap, host 10.20.4.45)",html:"There are packets of other people in this file. Add the filter <code>&#39;host 10.20.4.45&#39;</code>."},{k:"if",cond:"pcount(/home/learner/tyler.pcap, 1, 218)",html:"Some packets of Tyler&#39;s computer are missing. Use <code>host</code>, not <code>src host</code>, and take the whole office.pcap."}],hints:["Use <code>-r</code> for the original, <code>-w</code> for the new file, and a filter at the end.","<code>tcpdump -r /srv/captures/office.pcap -w tyler.pcap &#39;host 10.20.4.45&#39;</code>"],learnHtml:"tcpdump can read and write at the same time. With a filter in between, it makes a new, smaller recording. The original does not change.",answer:{cmds:["tcpdump -r /srv/captures/office.pcap -w tyler.pcap 'host 10.20.4.45'"]},titleHtml:"The specialist needs only Tyler&#39;s computer, 10.20.4.45. Read the original with a filter, and write the result to <code>tyler.pcap</code> in your home folder"},{id:"split",title:"Make the folder `parts`, and split `office.pcap` into files of 500 packets there. How many files do you get?",detail:"`editcap -c 500 ...`",type:"simulated_state",condition:"pfiles(/home/learner/parts/*, 3, 3)",see:{t:"Cut, split and merge",id:"s-cut-split-and-merge"},near:[{k:"cmd",re:"editcap -i",fl:"",html:"<code>-i</code> splits by seconds. For 500 packets per file it is <code>-c 500</code>."},{k:"cmd",re:"editcap -c 500 \\S+$",fl:"",html:"editcap needs two names: the original and the new file, <code>parts/office.pcap</code>."}],hints:["First the folder: <code>mkdir parts</code>","<code>editcap -c 500 /srv/captures/office.pcap parts/office.pcap</code>","1423 packets make 3 files: 500, 500 and 423."],learnHtml:"Some programs give up at files of many gigabytes. In parts, everything can be opened. The number and the time of the first packet are added to the name of each part.",answer:{cmds:["mkdir -p parts","editcap -c 500 /srv/captures/office.pcap parts/office.pcap","ls -l parts"]},titleHtml:"Make the folder <code>parts</code>, and split <code>office.pcap</code> into files of 500 packets there. How many files do you get?",detailHtml:"<code>editcap -c 500 ...</code>"},{id:"merge",title:"Two sensors recorded the same morning: `yard-a.pcap` and `yard-b.pcap`. Put them together into `yard.pcapng`, sorted by time",type:"simulated_state",condition:"typed(/^mergecap/) && pcapLike(/home/learner/yard.pcapng, /./) && pdur(/home/learner/yard.pcapng, 240) && phas(/home/learner/yard.pcapng, tcp)",see:{t:"Cut, split and merge",id:"s-cut-split-and-merge"},near:[{k:"cmd",re:"mergecap -a",fl:"",html:"<code>-a</code> puts one file behind the other, without sorting. Leave it out."},{k:"cmd",re:"^cat .*yard",fl:"",html:"Two recordings cannot be joined with cat, because each has its own header. Use <code>mergecap</code>."}],hints:["The program is <code>mergecap</code>. The new file comes behind <code>-w</code>.","<code>mergecap -w yard.pcapng /srv/captures/yard-a.pcap /srv/captures/yard-b.pcap</code>"],learnHtml:"A person walks from one gate to the other, and two sensors have seen a part of it. Together, sorted by time, they tell the whole story. This works only if both clocks are right.",answer:{cmds:["mergecap -w yard.pcapng /srv/captures/yard-a.pcap /srv/captures/yard-b.pcap"]},titleHtml:"Two sensors recorded the same morning: <code>yard-a.pcap</code> and <code>yard-b.pcap</code>. Put them together into <code>yard.pcapng</code>, sorted by time"},{id:"broken",title:"`broken.pcap` was cut off when a disk was full. How many whole packets can still be read?",type:"answer_submitted",prompt:"Number",accept:["56"],see:{t:"A damaged file",id:"s-a-damaged-file"},near:[{k:"ans",v:"57",html:"The last one is not complete. How many does tcpdump count?"},{k:"ans",v:"0",html:"Look at the last line of the output. The message is about the end only."}],hints:["Let tcpdump count: <code>--count</code>.","<code>tcpdump -r /srv/captures/broken.pcap --count</code>","After the complaint about the end, it says <strong>56</strong> packets."],learnHtml:"The end of the file is missing, in the middle of a packet. That sounds bad, but everything before it is readable.",answer:{v:"56"},titleHtml:"<code>broken.pcap</code> was cut off when a disk was full. How many whole packets can still be read?"},{id:"repair",title:"Save the packets that are still whole as `repaired.pcapng`, so that no program complains any more",type:"simulated_state",condition:"pcount(/home/learner/repaired.pcapng, 56, 56)",see:{t:"A damaged file",id:"s-a-damaged-file"},near:[{k:"cmd",re:"^cp ",fl:"",html:"A copy has the same damage. Use <code>editcap</code>."},{k:"if",cond:"pcapLike(/home/learner/repaired.pcapng, /./) && !pcount(/home/learner/repaired.pcapng, 56, 56)",html:"There should be 56 packets in it. Take the whole broken.pcap, without a filter."}],hints:["editcap reads a file and writes a new one, even without any option.","<code>editcap /srv/captures/broken.pcap repaired.pcapng</code>"],learnHtml:"The complaint comes again with every program. A new file with only the whole packets ends that. Keep the damaged original as well, and write down what you did.",answer:{cmds:["editcap /srv/captures/broken.pcap repaired.pcapng"]},titleHtml:"Save the packets that are still whole as <code>repaired.pcapng</code>, so that no program complains any more"},{id:"hash",title:"Before the original leaves the house, write its SHA-256 into the file `office.sha256` in your home folder",type:"simulated_state",condition:"has(/home/learner/office.sha256, /^[0-9a-f]{64} [ *]\\S*office\\.pcap/m)",see:{t:"Evidence",id:"s-evidence"},near:[{k:"cmd",re:"^sha256sum .*pcap$",fl:"",html:"That is the hash. Now write it into the file: <code>&gt; office.sha256</code>"},{k:"cmd",re:"^(md5sum|sha1sum)",fl:"",html:"These old ones can be tricked. Use <code>sha256sum</code>."}],hints:["The program is <code>sha256sum</code>. The sign <code>&gt;</code> writes its output into a file.","<code>sha256sum /srv/captures/office.pcap &gt; office.sha256</code>"],learnHtml:"In a dispute, the other side will ask: how do we know that nobody changed this file? A hash from the first day answers that.",answer:{cmds:["sha256sum /srv/captures/office.pcap > office.sha256"]},titleHtml:"Before the original leaves the house, write its SHA-256 into the file <code>office.sha256</code> in your home folder"},{id:"lock",title:"Your files contain the traffic of colleagues. Let nobody but you read `tyler.pcap`",type:"simulated_state",condition:"mode(/home/learner/tyler.pcap, 600) || mode(/home/learner/tyler.pcap, 400)",see:{t:"Evidence",id:"s-evidence"},near:[{k:"cmd",re:"chmod 644",fl:"",html:"With 644, everybody can still read it. The two zeros at the end close it: 600."},{k:"cmd",re:"chmod 7",fl:"",html:"The first digit is for you, the other two for the others: <code>chmod 600 tyler.pcap</code>"}],hints:["<code>chmod</code> changes the rights. The owner may read and write, all others nothing.","<code>chmod 600 tyler.pcap</code>"],learnHtml:"Everybody on this computer can read your new files at the moment. They contain the names of websites that a colleague visited. That is nobody&#39;s business.",answer:{cmds:["chmod 600 tyler.pcap"]},titleHtml:"Your files contain the traffic of colleagues. Let nobody but you read <code>tyler.pcap</code>"}],flags:[],quiz:[{id:"q1",prompt:"You open a file from -w with cat and see only signs without sense. Why?",options:["It is encrypted for your safety","cat cannot open files of root","It holds the bytes of the packets, not text","The recording failed"],correct:2,explanation:"Read it with tcpdump -r, tshark or the Packet Viewer. The text output of tcpdump is made only when you read.",promptHtml:"You open a file from -w with cat and see only signs without sense. Why?",optionsHtml:["It is encrypted for your safety","cat cannot open files of root","It holds the bytes of the packets, not text","The recording failed"],explHtml:"Read it with tcpdump -r, tshark or the Packet Viewer. The text output of tcpdump is made only when you read."},{id:"q2",prompt:"What is a ring buffer good for?",options:["Two people can write to the same file","The disk never fills up, the newest traffic replaces the oldest","The recording runs faster, because it is kept in memory only","The packets are encrypted"],correct:1,explanation:"With -C and -W you say: never more than 20 files of 100 megabytes. When the fault appears, the last hours are there.",promptHtml:"What is a ring buffer good for?",optionsHtml:["Two people can write to the same file","The disk never fills up, the newest traffic replaces the oldest","The recording runs faster, because it is kept in memory only","The packets are encrypted"],explHtml:"With -C and -W you say: never more than 20 files of 100 megabytes. When the fault appears, the last hours are there."},{id:"q3",prompt:"What do you lose with -s 96?",options:["The time of the packets","Nothing, it only compresses","The content, the headers remain","The packets that are longer than 96 bytes"],correct:2,explanation:"Often that is even better: smaller files, and no private content. For questions about speed and connections, headers are enough.",promptHtml:"What do you lose with -s 96?",optionsHtml:["The time of the packets","Nothing, it only compresses","The content, the headers remain","The packets that are longer than 96 bytes"],explHtml:"Often that is even better: smaller files, and no private content. For questions about speed and connections, headers are enough."},{id:"q4",prompt:"What does a SHA-256 of a recording prove?",options:["That no packet is missing","That everything in it is true","That the file has not changed since the hash was made","Who recorded it, on which computer, and at what time"],correct:2,explanation:"Write it down at once, and keep it apart from the file. Later anybody can calculate it again and compare.",promptHtml:"What does a SHA-256 of a recording prove?",optionsHtml:["That no packet is missing","That everything in it is true","That the file has not changed since the hash was made","Who recorded it, on which computer, and at what time"],explHtml:"Write it down at once, and keep it apart from the file. Later anybody can calculate it again and compare."},{id:"q5",prompt:"What can pcapng do that pcap cannot?",options:["Be read by tcpdump","Store packets with more than 1500 bytes","Keep comments, and name several interfaces","Record without administrator rights on every system"],correct:2,explanation:"For the exchange with old programs, pcap is the safe choice. editcap -F pcap converts.",promptHtml:"What can pcapng do that pcap cannot?",optionsHtml:["Be read by tcpdump","Store packets with more than 1500 bytes","Keep comments, and name several interfaces","Record without administrator rights on every system"],explHtml:"For the exchange with old programs, pcap is the safe choice. editcap -F pcap converts."}],groups:[{title:"Recording to a file",checks:["write","owner","short","ring"]},{title:"Facts and scissors",checks:["facts","minutes","tyler","split","merge"]},{title:"Damage and evidence",checks:["broken","repair","hash","lock"]}],walk:`<ol>
<li><code>sudo tcpdump -i eth0 -c 20 -w /tmp/web.pcap</code></li>
<li><code>ls -l /tmp/web.pcap</code>, the third column</li>
<li>The same with <code>-s 96</code> and <code>/tmp/heads.pcap</code></li>
<li><code>sudo tcpdump -i eth0 -G 10 -W 3 -w /tmp/ring-%H%M%S.pcap</code>, and half a minute of patience</li>
<li><code>capinfos /srv/captures/office.pcap</code>, the line Average packet size</li>
<li><code>editcap</code> with <code>-A</code> and <code>-B</code>, see the table</li>
<li><code>tcpdump -r ... -w tyler.pcap &#39;host 10.20.4.45&#39;</code></li>
<li><code>mkdir parts</code>, then <code>editcap -c 500 /srv/captures/office.pcap parts/office.pcap</code></li>
<li><code>mergecap -w yard.pcapng /srv/captures/yard-a.pcap /srv/captures/yard-b.pcap</code></li>
<li><code>tcpdump -r /srv/captures/broken.pcap --count</code></li>
<li><code>editcap /srv/captures/broken.pcap repaired.pcapng</code></li>
<li><code>sha256sum /srv/captures/office.pcap &gt; office.sha256</code></li>
<li><code>chmod 600 tyler.pcap</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To write recordings to a file, and to read them again</li>
<li>To record for days without filling the disk</li>
<li><code>capinfos</code>, <code>editcap</code> and <code>mergecap</code>, the scissors and the glue</li>
<li>What to do with a damaged file</li>
<li>To keep a recording as evidence, and private</li>
</ul>
<h2 id="s-writing-to-a-file">Writing to a file</h2>
<pre><code>sudo tcpdump -i eth0 -w /tmp/web.pcap
</code></pre>
<p>With <code>-w</code>, tcpdump writes the packets as they are, and prints nothing. That is faster than text, so fewer packets are lost. <strong>pcap</strong> is the name of the format, short for packet capture. Nearly every program can read it. With <code>tcpdump -r</code> you can look at it again and again, with other options and other filters.</p>
<p>On Ubuntu and Debian, the new file belongs to the user <code>tcpdump</code>, although you used sudo. The program opens the network card as root, and then gives up its power, so that a mistake in it can do less harm. You may read the file, but to change or delete it you need sudo. <code>-Z learner</code> chooses another owner.</p>
<h3 id="s-only-the-beginning-of-each-packet">Only the beginning of each packet</h3>
<p><code>-s 96</code> keeps the first 96 bytes of each packet (<strong>snapshot length</strong>). Ethernet, IP and TCP headers need 54 to 94 bytes. So you know who talked with whom, when and how much, but not what. The file becomes ten times smaller, and private content is not in it. <code>length</code> in the output still shows the original size.</p>
<h3 id="s-pcap-and-pcapng">pcap and pcapng</h3>
<p><strong>pcapng</strong> (next generation) is the newer format. It can hold several interfaces, comments and the names of the programs. The Packet Viewer, <code>editcap</code> and <code>mergecap</code> write it, unless you say <code>-F pcap</code>. Newer versions of tcpdump can read both.</p>
<h2 id="s-recording-for-a-long-time">Recording for a long time</h2>
<p>The fault appears only once a week, always at night. You cannot store a week of traffic. The solution is a <strong>ring buffer</strong>: many small files, and the newest replaces the oldest.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Options</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>-C 100</code></td>
<td>A new file after 100 million bytes: <code>x.pcap</code>, <code>x.pcap1</code>, <code>x.pcap2</code> ...</td>
</tr>
<tr>
<td><code>-C 100 -W 20</code></td>
<td>At most 20 files, then the first one is overwritten. That is the ring</td>
</tr>
<tr>
<td><code>-G 3600</code></td>
<td>A new file every hour. The name must contain the time: <code>-w &#39;night-%Y%m%d-%H%M.pcap&#39;</code></td>
</tr>
<tr>
<td><code>-G 3600 -W 24</code></td>
<td>Stop after 24 files. Here <code>-W</code> does not make a ring</td>
</tr>
<tr>
<td><code>-z gzip</code></td>
<td>Compress each file when it is finished</td>
</tr>
</tbody></table></div>
<p><code>%H%M%S</code> are the hour, minute and second at the beginning of the file. With <code>-G</code> alone, delete old files by a script, or your disk fills up after all.</p>
<p>Calculate before you start: 2 Mbit/s on average are about 900 megabytes per hour.</p>
<h2 id="s-facts-about-a-file">Facts about a file</h2>
<p><code>capinfos</code> answers the first questions about a file from somebody else: how many packets, from when to when, how much per second.</p>
<pre><code>capinfos /srv/captures/office.pcap
capinfos -c -u -T -m *.pcap
</code></pre>
<p>The second line prints a table with commas for many files: number of packets and duration. If the <strong>Packet size limit</strong> is small, the content was cut off. If <strong>Strict time order</strong> is False, two sources were mixed.</p>
<h2 id="s-cut-split-and-merge">Cut, split and merge</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Task</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>A span of time</td>
<td><code>editcap -A &#39;2026-12-01 09:05:00&#39; -B &#39;2026-12-01 09:10:00&#39; in.pcap out.pcapng</code></td>
</tr>
<tr>
<td>Some packets by number</td>
<td><code>editcap -r in.pcap out.pcapng 100-200 350</code> (<code>-r</code> keeps them, without it they are removed)</td>
</tr>
<tr>
<td>Parts of 500 packets</td>
<td><code>editcap -c 500 in.pcap part.pcap</code></td>
</tr>
<tr>
<td>Parts of 60 seconds</td>
<td><code>editcap -i 60 in.pcap part.pcap</code></td>
</tr>
<tr>
<td>Remove duplicates</td>
<td><code>editcap -d in.pcap out.pcapng</code></td>
</tr>
<tr>
<td>The clock was wrong by an hour</td>
<td><code>editcap -t 3600 in.pcap out.pcapng</code></td>
</tr>
<tr>
<td>Two files into one, by time</td>
<td><code>mergecap -w all.pcapng a.pcap b.pcap</code></td>
</tr>
<tr>
<td>Only what fits a filter</td>
<td><code>tcpdump -r in.pcap -w out.pcap &#39;host 10.20.4.45&#39;</code></td>
</tr>
</tbody></table></div>
<p><code>-A</code> means from this time on, <code>-B</code> before this time. Times are in the time zone of your computer. In this lab that is UTC.</p>
<p>If two sensors have different clocks, the merged file is nonsense: answers come before questions. Compare the clocks first, or shift one file with <code>-t</code>.</p>
<p>Splitting is also the solution when a window cannot open a file of ten gigabytes. Filter it on the command line first, and open the small result.</p>
<h2 id="s-a-damaged-file">A damaged file</h2>
<p>A recording ends in the middle of a packet when the disk is full, the computer loses power, or a copy is stopped. The programs say so:</p>
<pre><code>tcpdump: pcap_loop: truncated dump file; tried to read 60 captured bytes, only got 19
</code></pre>
<p>Everything before this place is fine. Read it, and write the whole packets to a new file: <code>editcap broken.pcap repaired.pcapng</code>. What is missing at the end stays missing. Say so in your report.</p>
<h2 id="s-evidence">Evidence</h2>
<p>If the recording may play a role in a dispute, or in an investigation, these rules apply from the first minute:</p>
<ol>
<li><strong>Never work on the original.</strong> Make a copy, and set the original to read only.</li>
<li><strong>Hash it at once</strong>: <code>sha256sum office.pcap &gt; office.sha256</code>. If one bit changes, the hash is a different one.</li>
<li><strong>Write down</strong> who recorded, where, when, with which command, and who got the file. This is the <strong>chain of custody</strong>.</li>
<li><strong>Check the clock</strong> of the sensor, and note how wrong it was.</li>
<li><strong>Keep it private.</strong> <code>chmod 600</code> lets only the owner read it. Send it encrypted. Cut out what the receiver does not need.</li>
<li><strong>Delete it</strong> on the day that the permission names.</li>
</ol>
<p><code>sha256sum -c office.sha256</code> compares later and says OK, or FAILED.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireshark.org/docs/man-pages/editcap.html" target="_blank" rel="noopener noreferrer">Manual page of editcap</a></li>
<li><a href="https://www.wireshark.org/docs/man-pages/capinfos.html" target="_blank" rel="noopener noreferrer">Manual page of capinfos</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, chapter 6: Using data from network traffic</a></li>
<li><a href="https://datatracker.ietf.org/doc/draft-ietf-opsawg-pcapng/" target="_blank" rel="noopener noreferrer">Draft of the pcapng format</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"05-packet-viewer",title:"The Packet Viewer, a full tour",summary:"A recording has thousands of lines, and one of them matters. Set up the window so that it shows you what you need, find a packet, mark it, comment on it, and hand over a clean file.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["packet analysis","wireshark","columns","coloring rules","profiles"],objectives:["Know every part of the window and what it is for","Choose columns, times and colours that fit the question","Find, mark and comment packets","Keep your settings in a profile"],standards:{nist:["SP 800-86"],nice:["T0212"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"The tool of the next weeks",body:"Martin: I recorded twenty minutes of our office for you. Take your time and learn the window. Later, when something burns, you will not want to look for buttons.",icon:"packets"},files:[{path:"/srv/captures/README.txt",content:`office.pcap   Tuesday 1 December 2026, 09:00 to 09:20 (UTC)
              recorded with the permission of Mary Oakley, at the mirror port of sw1
              all computers of the office, 10.20.4.0/24
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/office.pcap",scene:"office"}]}},checks:[{id:"open",title:"Open the recording `/srv/captures/office.pcap` with **File > Open**",type:"simulated_state",condition:"pk.file == /srv/captures/office.pcap",see:{t:"The window from top to bottom",id:"s-the-window-from-top-to-bottom"},near:[{k:"if",cond:"pk.file && pk.file != /srv/captures/office.pcap",html:"That is another file. Open <code>/srv/captures/office.pcap</code>."}],hints:["The window Packet Viewer is open already. If not, its icon is on the desktop.","Menu File, Open. The button with the arrow in the tool bar does the same.","Choose <code>/srv/captures/office.pcap</code> from the list."],learnHtml:"Every analysis begins with a file. The list fills with lines, one per packet, and the status line at the bottom says how many there are.",answer:{steps:["Choose <code>/srv/captures/office.pcap</code> from the list."]},titleHtml:"Open the recording <code>/srv/captures/office.pcap</code> with <strong>File &gt; Open</strong>"},{id:"panes",title:"Use all three parts of the window: choose a DNS packet in the list, open **Domain Name System** in the details, and click the field with the **name** that was asked for",detail:"The bytes of the field light up on the right",type:"simulated_state",condition:"field.dns.qry.name",see:{t:"The window from top to bottom",id:"s-the-window-from-top-to-bottom"},near:[{k:"if",cond:"frame.DNS && !layer.dns",html:"This is a DNS packet. Now open the line Domain Name System in the part below."},{k:"if",cond:"layer.dns && !field.dns.qry.name",html:"Good. Now open Queries, then the line below it, and click Name."}],hints:["Look for a line with DNS in the column Protocol, and click it.","In the part below, click the small arrow in front of Domain Name System. Then open Queries, and the line with the name below it.","Click the line that begins with <strong>Name:</strong>. On the right, its bytes light up."],learnHtml:"List, details, bytes: the same packet at three depths. When you click a field, you see where it stands in the packet. This is how people learn protocols, one click after the other.",answer:{steps:["Click the line that begins with <strong>Name:</strong>.","On the right, its bytes light up."]},titleHtml:"Use all three parts of the window: choose a DNS packet in the list, open <strong>Domain Name System</strong> in the details, and click the field with the <strong>name</strong> that was asked for",detailHtml:"The bytes of the field light up on the right"},{id:"clock",title:"Change the time column to **Date and Time of Day**. At what time was packet 100 recorded?",detail:"View > Time Display Format. Hours, minutes and seconds are enough",type:"answer_submitted",prompt:"Time, like 09:15:30",accept:["09:01:35","/^(2026-12-01 )?0?9:01:35(\\.\\d+)?$/"],see:{t:"Time in three ways",id:"s-time-in-three-ways"},near:[{k:"ans",v:"92.007729",html:"That is the number of seconds since the beginning. Change the format of the time first."},{k:"ans",v:"92",html:"That is a number of seconds. Choose Date and Time of Day in View &gt; Time Display Format."},{k:"if",cond:"pk.time == ad",html:"The format is right. Now go to packet 100 with Ctrl+G."}],hints:["View &gt; Time Display Format &gt; Date and Time of Day.","Ctrl+G, or Go &gt; Go to Packet, takes you to a packet by its number.","Packet 100 was recorded at <strong>09:01:35</strong>"],learnHtml:"Logs, colleagues and cameras speak of times of the day, not of seconds since the beginning. If you change the format, you can put them side by side.",answer:{v:"09:01:35"},titleHtml:"Change the time column to <strong>Date and Time of Day</strong>. At what time was packet 100 recorded?",detailHtml:"View &gt; Time Display Format. Hours, minutes and seconds are enough"},{id:"pause",title:"Now show the **Seconds Since Previous Captured Packet**, and sort by the time column. How many full seconds did the longest silence last?",type:"answer_submitted",prompt:"Seconds",accept:["43","/^43([.,]\\d+)?( ?s(ec(onds?)?)?)?$/"],see:{t:"Time in three ways",id:"s-time-in-three-ways"},near:[{k:"ans",v:"41",html:"There are two longer ones. Click the title Time, and look at the very end of the list."},{k:"ans",v:"0",html:"Those are the shortest pauses. Press End to see the other end of the list."},{k:"if",cond:"pk.time == dd",html:"That format counts from the last packet that is displayed. It works, too, as long as no filter is set."}],hints:["View &gt; Time Display Format &gt; Seconds Since Previous Captured Packet.","Then click the title Time. The arrow shows the direction of the sorting.","The largest value is 43.497. So the answer is <strong>43</strong> seconds."],learnHtml:"In this format, the time column shows how long nothing happened before a packet. Sorted by it, the longest pause stands at the end. In an office at nine in the morning, a pause of half a minute is normal. In the middle of a download it is not.",answer:{v:"43"},titleHtml:"Now show the <strong>Seconds Since Previous Captured Packet</strong>, and sort by the time column. How many full seconds did the longest silence last?"},{id:"column",title:"Go back to the order of the packets. Then make a new column: find an HTTP request, open its details, and use **Apply as Column** on **Request URI**",detail:"Right-click the field in the details",type:"simulated_state",condition:"col.http.request.uri",see:{t:"Columns",id:"s-columns"},near:[{k:"if",cond:"col.http.request.full_uri",html:"That is the full address, a good column, too. The task asks for Request URI, some lines above it."},{k:"if",cond:"frame.HTTP && !layer.http",html:"Open the line Hypertext Transfer Protocol in the details first."},{k:"if",cond:"layer.http && !col.http.request.uri",html:"Now open the line that begins with GET, and right-click Request URI."}],hints:["A click on the title No. puts the packets back in order. Then type <code>http.request</code> into the filter line and press Enter.","Choose a line, open Hypertext Transfer Protocol, and open the first line in it, the one with GET.","Right-click Request URI, and choose Apply as Column."],learnHtml:"A column shows one field of all packets at once. For a question about web pages, the address of the page is worth more than the length of the packet.",answer:{steps:["Right-click Request URI, and choose Apply as Column."]},titleHtml:"Go back to the order of the packets. Then make a new column: find an HTTP request, open its details, and use <strong>Apply as Column</strong> on <strong>Request URI</strong>",detailHtml:"Right-click the field in the details"},{id:"page",title:"One page was asked for that does not exist. Sort by your new column or look for the answer 404. Which page was it?",type:"answer_submitted",prompt:"Path, like /news",accept:["/berths/12"],see:{t:"Columns",id:"s-columns"},near:[{k:"ans",v:"/berths",html:"This page exists. Look at the request just before the answer with 404."},{k:"ans",v:"/berths/7",html:"Berth 7 exists. Which request got the answer 404?"},{k:"ans",v:"404",html:"That is the code of the answer. Which page was asked for?"}],hints:["Empty the filter line. Which answers do not say 200 OK?","The filter <code>http.response.code == 404</code> finds the answer. The request stands just above it when the filter is empty.","Martin&#39;s computer asked for <strong>/berths/12</strong>"],learnHtml:"The answer 404 means &quot;not found&quot;. Somebody has an old link. Nobody complained about it, but the recording knows.",answer:{v:"/berths/12"},titleHtml:"One page was asked for that does not exist. Sort by your new column or look for the answer 404. Which page was it?"},{id:"color",title:"Make failures visible: **View > Coloring Rules**. Add a rule with the filter `dns.flags.rcode == 3`, in a colour that you cannot overlook",type:"simulated_state",condition:"pk.rule ~ /dns\\.flags\\.rcode *(==|eq) *(3|0x0*3)$/",see:{t:"Colours",id:"s-colours"},near:[{k:"if",cond:"pk.rule ~ /^dns$/",html:"This rule colours all DNS packets. Add the condition: <code>dns.flags.rcode == 3</code>"},{k:"if",cond:"pk.rule && !pk.rule ~ /rcode/",html:"Your rule is in the list. The task asks for the filter <code>dns.flags.rcode == 3</code>."}],hints:["View &gt; Coloring Rules, then the plus sign. A new line appears at the top.","Type a name on the left, and <code>dns.flags.rcode == 3</code> as the filter. The two small fields choose the colours of text and background.","Click OK. The lines with the answer &quot;No such name&quot; have your colour now."],learnHtml:"rcode is the result in a DNS answer, and 3 means: there is no such name. A colour makes these lines jump out at you, while you still see everything around them.",answer:{steps:["Click OK.","The lines with the answer &quot;No such name&quot; have your colour now."]},titleHtml:"Make failures visible: <strong>View &gt; Coloring Rules</strong>. Add a rule with the filter <code>dns.flags.rcode == 3</code>, in a colour that you cannot overlook"},{id:"old",title:"Which name does Owen's computer (10.20.4.46) ask for three times in the first 20 seconds, although it does not exist?",type:"answer_submitted",prompt:"Name",accept:["old-server.harbourline.lab","old-server"],see:{t:"Colours",id:"s-colours"},near:[{k:"ans",v:"files01.harbourline.lab",html:"This name exists. Look for the lines with No such name."},{k:"ans",v:"web01.harbourline.lab",html:"This name exists. Look for the lines with No such name."}],hints:["Your coloured lines are among the first 20 packets.","Read the name in the column Info.","It is <strong>old-server.harbourline.lab</strong>"],learnHtml:"A computer asks for a server that was switched off long ago, again and again. That is a leftover in some setting. An attacker who listens would like it, because he could answer in the place of the old server.",answer:{v:"old-server.harbourline.lab"},titleHtml:"Which name does Owen&#39;s computer (10.20.4.46) ask for three times in the first 20 seconds, although it does not exist?"},{id:"find",title:"Somebody printed a berth plan. Use **Edit > Find Packet** and look for the text `harbour-master` in the **packet bytes**. Which number has the packet?",type:"answer_submitted",prompt:"Number",accept:["38"],see:{t:"Find, mark, comment",id:"s-find-mark-comment"},near:[{k:"if",cond:"pk.find ~ /harbour/ && pk.no",html:"The status line and the marked row show where you are now. Which number has it?"},{k:"ans",v:"60",html:"That is the end of the address of the printer. The number of the packet stands in the first column."}],hints:["Ctrl+F opens the line for searching.","Choose Packet bytes on the left and String on the right, type <code>harbour-master</code>, and press Find.","The viewer jumps to packet <strong>38</strong>. A print job travels over the network in plain text."],learnHtml:"A filter shows what fits and hides the rest. A search jumps to the place and leaves everything around it visible. For the question &quot;what happened before this?&quot;, the search is better.",answer:{v:"38"},titleHtml:"Somebody printed a berth plan. Use <strong>Edit &gt; Find Packet</strong> and look for the text <code>harbour-master</code> in the <strong>packet bytes</strong>. Which number has the packet?"},{id:"mark",title:"Mark this packet, and write a comment to it that names the printer",detail:"Edit > Mark Packet and Edit > Packet Comment. The comment must contain the word printer",type:"simulated_state",condition:"pk.marked >= 1 && pk.comment >= 1",see:{t:"Find, mark, comment",id:"s-find-mark-comment"},near:[{k:"if",cond:"pk.marked >= 1 && !pk.comment",html:"The packet is marked. Now the comment: Edit &gt; Packet Comment."},{k:"if",cond:"pk.comment >= 1 && !pk.marked",html:"The comment is there. Now mark the packet with Ctrl+M."}],hints:["Choose the packet, then Edit &gt; Mark/Unmark Packet, or Ctrl+M.","Then Edit &gt; Packet Comment, or Ctrl+Alt+C.","Write for example: <code>Berth plan sent to the printer in plain text</code>, and click OK."],learnHtml:"Marks are for you, for today. Comments are for the next person. In a week, you are the next person yourself.",answer:{steps:["Write for example: <code>Berth plan sent to the printer in plain text</code>, and click OK."]},titleHtml:"Mark this packet, and write a comment to it that names the printer",detailHtml:"Edit &gt; Mark Packet and Edit &gt; Packet Comment. The comment must contain the word printer"},{id:"save",title:"Save the recording as `/home/learner/office-notes.pcapng`, so that your comment is kept",type:"simulated_state",condition:"pnotes(/home/learner/office-notes.pcapng, /print/i)",see:{t:"Find, mark, comment",id:"s-find-mark-comment"},near:[{k:"if",cond:"pcapLike(/home/learner/office-notes.pcapng, /./)",html:"The file is there, but no comment about the printer is in it. Write the comment to the packet, and save once more."},{k:"if",cond:"pk.saved ~ /\\.pcap$/",html:"That is the old format, and it cannot store comments. Save as .pcapng."}],hints:["File &gt; Save As.","Type <code>/home/learner/office-notes.pcapng</code>, and leave the type at pcapng.","If your comment does not contain the word printer, change it with Ctrl+Alt+C and save again."],learnHtml:"The file in /srv/captures belongs to somebody else and stays as it is. Never write into the original. Your notes go into a copy, in a format that can store them.",answer:{steps:["If your comment does not contain the word printer, change it with Ctrl+Alt+C and save again."]},titleHtml:"Save the recording as <code>/home/learner/office-notes.pcapng</code>, so that your comment is kept"},{id:"names",title:"Switch on **Resolve Network Addresses** (View > Name Resolution). Which name belongs to 203.0.113.77?",type:"answer_submitted",prompt:"Name",accept:["news.harbourtimes.example"],see:{t:"Names in place of numbers",id:"s-names-in-place-of-numbers"},near:[{k:"ans",v:"www.quayweather.example",html:"That is 203.0.113.20. Use the filter <code>ip.addr == 203.0.113.77</code>."}],hints:["View &gt; Name Resolution &gt; Resolve Network Addresses.","Then look for 203.0.113.77. The filter <code>ip.addr == 203.0.113.77</code> shows its lines.","It is <strong>news.harbourtimes.example</strong>, a newspaper."],learnHtml:"The recording contains the DNS answers, so the viewer knows which name belongs to which address. It changes only what you see. In a report, write both, because a name can point somewhere else tomorrow.",answer:{v:"news.harbourtimes.example"},titleHtml:"Switch on <strong>Resolve Network Addresses</strong> (View &gt; Name Resolution). Which name belongs to 203.0.113.77?"},{id:"profile",title:"Your window is made for web questions now. Keep it: create a **profile** with the name `Web`, and in it a filter button for `http.request`",detail:"Click on the word Profile at the bottom right. The button is made with the plus sign behind the filter line",type:"simulated_state",condition:"pk.profile == Web && pk.button == http.request",see:{t:"Profiles",id:"s-profiles"},near:[{k:"if",cond:"pk.profile == Web && !pk.button",html:"The profile is there. Now type <code>http.request</code> into the filter line, and click the plus sign."},{k:"if",cond:"pk.button == http.request && pk.profile != Web",html:"The button is there, but in the profile Default. Create the profile <code>Web</code>, it takes a copy of everything with it."}],hints:["Click on Profile: Default at the bottom right, then New. Name it <code>Web</code>.","Type <code>http.request</code> into the filter line, then click the plus sign behind it, and give the button a name.","The new button stands at the end of the filter line. A click on it applies the filter."],learnHtml:"You have built a window for web questions. In a profile, it is there again with one click, and the profile Default stays as it was.",answer:{steps:["The new button stands at the end of the filter line.","A click on it applies the filter."]},titleHtml:"Your window is made for web questions now. Keep it: create a <strong>profile</strong> with the name <code>Web</code>, and in it a filter button for <code>http.request</code>",detailHtml:"Click on the word Profile at the bottom right. The button is made with the plus sign behind the filter line"}],flags:[],quiz:[{id:"q1",prompt:"You click a field in the details, and some bytes light up. What are they?",options:["The checksum that protects the field","The place in the packet where this field stands","The bytes that will be sent next by the same computer","Bytes that were damaged on the way"],correct:1,explanation:"Details and bytes show the same packet twice, once explained and once as it was on the cable.",promptHtml:"You click a field in the details, and some bytes light up. What are they?",optionsHtml:["The checksum that protects the field","The place in the packet where this field stands","The bytes that will be sent next by the same computer","Bytes that were damaged on the way"],explHtml:"Details and bytes show the same packet twice, once explained and once as it was on the cable."},{id:"q2",prompt:"What is a field in square brackets, for example [Time since request]?",options:["An option that is not used","Something that the viewer has worked out","A field with an error in it, which the receiver will ignore","A field that was sent encrypted by the server"],correct:1,explanation:"It does not stand in the packet. The viewer has compared packets and tells you the result.",promptHtml:"What is a field in square brackets, for example [Time since request]?",optionsHtml:["An option that is not used","Something that the viewer has worked out","A field with an error in it, which the receiver will ignore","A field that was sent encrypted by the server"],explHtml:"It does not stand in the packet. The viewer has compared packets and tells you the result."},{id:"q3",prompt:"Two coloring rules fit the same packet. Which colour does it get?",options:["That of the rule that stands higher in the list","The colour of the rule with the longer filter text","None, because the rules contradict each other","A mixture of both"],correct:0,explanation:"The rules are read from top to bottom, and the first one that fits wins. So put your own rules at the top.",promptHtml:"Two coloring rules fit the same packet. Which colour does it get?",optionsHtml:["That of the rule that stands higher in the list","The colour of the rule with the longer filter text","None, because the rules contradict each other","A mixture of both"],explHtml:"The rules are read from top to bottom, and the first one that fits wins. So put your own rules at the top."},{id:"q4",prompt:"You wrote comments and saved the file as .pcap. The next day they are gone. Why?",options:["The colleague has to use your profile to see them","Only the format pcapng can store them","Comments are deleted after one day","Comments are kept on the computer where they were written"],correct:1,explanation:"The old pcap format has room for times and bytes only. Save as pcapng, or keep your notes in a separate file.",promptHtml:"You wrote comments and saved the file as .pcap. The next day they are gone. Why?",optionsHtml:["The colleague has to use your profile to see them","Only the format pcapng can store them","Comments are deleted after one day","Comments are kept on the computer where they were written"],explHtml:"The old pcap format has room for times and bytes only. Save as pcapng, or keep your notes in a separate file."},{id:"q5",prompt:"What does the name resolution for network addresses change in the recording?",options:["The addresses are replaced by names in the file","Nothing, it only changes the display","The packets are sorted by name","The viewer repairs wrong names with the help of a server outside"],correct:1,explanation:"The bytes stay as they are. Be careful with the setting that asks a real name server: that tells the owner of the names what you are looking at.",promptHtml:"What does the name resolution for network addresses change in the recording?",optionsHtml:["The addresses are replaced by names in the file","Nothing, it only changes the display","The packets are sorted by name","The viewer repairs wrong names with the help of a server outside"],explHtml:"The bytes stay as they are. Be careful with the setting that asks a real name server: that tells the owner of the names what you are looking at."}],groups:[{title:"The window",checks:["open","panes"]},{title:"Time",checks:["clock","pause"]},{title:"Columns and colours",checks:["column","page","color","old"]},{title:"Find and note",checks:["find","mark","save"]},{title:"Your own workshop",checks:["names","profile"]}],walk:`<ol>
<li>File &gt; Open, <code>/srv/captures/office.pcap</code></li>
<li>Click a line with DNS, open Domain Name System, then Queries, and click the name</li>
<li>View &gt; Time Display Format &gt; Date and Time of Day. Ctrl+G goes to a packet number</li>
<li>The format Seconds Since Previous Captured Packet, then click the title Time twice</li>
<li>Click the title No. to go back. Filter <code>http.request</code>, open Hypertext Transfer Protocol and the line that begins with GET, right-click Request URI, Apply as Column</li>
<li>The answer with the code 404 stands two or three lines after its request</li>
<li>View &gt; Coloring Rules, the plus sign, type a name and the filter, OK</li>
<li>Look at the lines with your colour in the first 20 seconds</li>
<li>Ctrl+F, Packet bytes, String, <code>harbour-master</code></li>
<li>Ctrl+M, then Ctrl+Alt+C</li>
<li>File &gt; Save As, type pcapng</li>
<li>View &gt; Name Resolution &gt; Resolve Network Addresses</li>
<li>Click Profile at the bottom right, New, <code>Web</code>. Type <code>http.request</code>, then the plus sign</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the parts of the window are for, and how they belong together</li>
<li>Times: with a date, since the beginning, since the packet before</li>
<li>Your own columns and colours</li>
<li>To find, mark and comment packets, and to save your notes</li>
<li>Profiles, so that you set up everything only once</li>
</ul>
<p>The Packet Viewer of this lab works like <strong>Wireshark</strong>, the free program that most people use for this work. Menus, columns, filters and shortcuts are the same. Whoever learns it here will find everything there. The real program knows more than 3000 protocols, this one a few dozen.</p>
<h2 id="s-the-window-from-top-to-bottom">The window from top to bottom</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>What it is for</th>
</tr>
</thead>
<tbody><tr>
<td>Menu and tool bar</td>
<td>Everything can be reached from here. The most important buttons: open, save, find, go to a packet, colours</td>
</tr>
<tr>
<td>Filter line</td>
<td>Shows only the packets that fit. The next lab is about it</td>
</tr>
<tr>
<td><strong>Packet list</strong></td>
<td>One line per packet, with a short summary</td>
</tr>
<tr>
<td><strong>Packet details</strong></td>
<td>The chosen packet, layer by layer: frame, Ethernet, IP, TCP, and the content. Click the arrows to open a layer</td>
</tr>
<tr>
<td><strong>Packet bytes</strong></td>
<td>The same packet as it was on the cable, in hexadecimal and as text</td>
</tr>
<tr>
<td>Status line</td>
<td>On the left a coloured dot and the name of the field that you clicked. In the middle the numbers of packets. On the right the profile</td>
</tr>
</tbody></table></div>
<p>The three big parts show the same thing at three depths. Click a line in the list, and the details follow. Click a field in the details, and its bytes light up. This is the best way to learn a protocol: open a packet, and click one field after the other.</p>
<p>Fields in <strong>square brackets</strong> are not in the packet. The viewer has worked them out, for example <code>[Time since request: 0.004 seconds]</code>, or <code>(reply in 19)</code> behind a ping.</p>
<p>The name of a field in round brackets at the bottom left, for example <code>dns.qry.name</code>, is the word that you need for filters, columns and colours.</p>
<h2 id="s-time-in-three-ways">Time in three ways</h2>
<p>The column <strong>Time</strong> counts seconds from the first packet. That is good for a quick look, but it does not help when somebody says &quot;it happened at ten past nine&quot;. Change it with <strong>View &gt; Time Display Format</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Format</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Date and Time of Day</td>
<td>Comparing with logs and with what people say</td>
</tr>
<tr>
<td>UTC Date and Time of Day</td>
<td>The same, without questions about time zones. Use it in reports</td>
</tr>
<tr>
<td>Seconds Since First Captured Packet</td>
<td>A short recording</td>
</tr>
<tr>
<td>Seconds Since Previous Captured Packet</td>
<td>Pauses. Where does somebody wait?</td>
</tr>
<tr>
<td>Seconds Since Previous Displayed Packet</td>
<td>Pauses in what the filter shows</td>
</tr>
</tbody></table></div>
<p>A recording stores the time in UTC. The viewer converts it to the time zone of your computer. In this lab both are the same.</p>
<p>With <strong>Edit &gt; Set/Unset Time Reference</strong> (Ctrl+T), a packet becomes the new zero. It gets <code>*REF*</code> in the time column, and everything after it counts from there.</p>
<h2 id="s-columns">Columns</h2>
<p>A click on a title sorts, a second click turns the order round. A click on <strong>No.</strong> brings back the normal order. If you sort by <strong>Length</strong>, the largest packets are at the end. If you sort by the time since the previous packet, the longest pauses are.</p>
<p>The seven columns at the start are only a beginning. Every field can become a column:</p>
<ol>
<li>Choose a packet that has the field, and find it in the details.</li>
<li>Right-click it, and choose <strong>Apply as Column</strong> (Ctrl+Shift+I).</li>
</ol>
<p>Good candidates are <code>http.host</code>, <code>http.request.uri</code>, <code>dns.qry.name</code>, <code>tls.handshake.extensions_server_name</code> and <code>tcp.stream</code>. A right-click on a title hides or removes a column. <strong>Edit &gt; Preferences &gt; Columns</strong> shows all of them in a list.</p>
<h2 id="s-colours">Colours</h2>
<p>The colours come from rules, <strong>View &gt; Coloring Rules</strong>. A rule is a display filter with two colours, for the text and for the background. The viewer reads the rules from top to bottom. <strong>The first one that fits wins.</strong> That is why the rule &quot;Bad TCP&quot; stands above the rule for all other TCP packets.</p>
<p>Add your own rules at the top, for what you are looking for. The button with the coloured stripes switches all colours off and on.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Colour here</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Black with red text</td>
<td>TCP noticed a problem</td>
</tr>
<tr>
<td>Dark red</td>
<td>A connection was cut off (RST)</td>
</tr>
<tr>
<td>Grey</td>
<td>Beginning or end of a TCP connection</td>
</tr>
<tr>
<td>Green</td>
<td>HTTP</td>
</tr>
<tr>
<td>Light blue</td>
<td>UDP</td>
</tr>
<tr>
<td>Pink</td>
<td>Ping and other ICMP messages</td>
</tr>
<tr>
<td>Yellow</td>
<td>ARP</td>
</tr>
</tbody></table></div>
<p>Colours are hints. A black line is not an attack, and an attack does not have to be black.</p>
<h2 id="s-find-mark-comment">Find, mark, comment</h2>
<p><strong>Edit &gt; Find Packet</strong> (Ctrl+F) opens a line for searching. On the left you choose where to search, on the right how:</p>
<ul>
<li><strong>Display filter</strong> finds the next packet that fits a filter.</li>
<li><strong>Hex value</strong> finds bytes, for example <code>50 4b 03 04</code>, the first bytes of a ZIP file.</li>
<li><strong>String</strong> and <strong>Regular Expression</strong> find text, in the packet list, in the details or in the bytes.</li>
</ul>
<p>The difference to a filter: a search jumps to the next packet, but leaves all others visible. So you see what happened before and after.</p>
<p><strong>Mark</strong> packets with Ctrl+M. They turn black. <strong>File &gt; Export Specified Packets</strong> can write only the marked ones to a new file. The marks themselves are gone when you close the file.</p>
<p>A <strong>comment</strong> (Ctrl+Alt+C) stays with the packet, if you save in the format <strong>pcapng</strong>. Comments are the best way to hand over a recording: your colleague opens the file, clicks the coloured dot at the bottom left, and sees a list of them. The older format pcap cannot store them.</p>
<p><strong>Ctrl+D</strong> ignores a packet: it is treated as if it were not there. The file does not change.</p>
<h2 id="s-names-in-place-of-numbers">Names in place of numbers</h2>
<p><strong>View &gt; Name Resolution</strong> has three switches:</p>
<ul>
<li><strong>Physical addresses</strong>: the first half of a MAC address belongs to a maker of network cards. <code>3c:52:82:18:22:29</code> becomes <code>HewlettPacka_18:22:29</code>.</li>
<li><strong>Network addresses</strong>: IP addresses become names. The viewer takes them from the DNS answers in the recording.</li>
<li><strong>Transport addresses</strong>: 80 becomes http.</li>
</ul>
<p>Only the display changes, not the recording. The real program can also ask a name server for every address. Be careful with that in an investigation: whoever owns the name server sees what you are looking at.</p>
<h2 id="s-profiles">Profiles</h2>
<p>Columns, colours, filter buttons and the format of the time belong to a <strong>profile</strong>. Its name stands at the bottom right. Click it to change to another one or to create a new one. A new profile starts as a copy, and what you change in it does not touch the others.</p>
<p>Most people have a few: one for web questions, one for slow networks, one for security. Then the right columns are there with one click.</p>
<p>A <strong>filter button</strong> is a filter that you need every day. Type the filter, click the plus sign behind the line, and give it a short name. From then on it stands beside the filter line.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/" target="_blank" rel="noopener noreferrer">Wireshark User&#39;s Guide</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChapterWork.html" target="_blank" rel="noopener noreferrer">Working with captured packets, chapter 6 of the guide</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChCustColorizationSection.html" target="_blank" rel="noopener noreferrer">Packet colorization</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChCustConfigProfilesSection.html" target="_blank" rel="noopener noreferrer">Configuration profiles</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"06-display-filters",title:"Display filters: ask the recording",summary:'The recording is there, and now you ask questions. Learn the filter language of the Packet Viewer, from a single address to patterns in names, and see why "is not" is the most dangerous of all filters.',track:"core",difficulty:"beginner",estimated_minutes:60,tags:["display filter","wireshark","packet analysis"],objectives:["Filter by protocol, field and value","Combine conditions, and use in, contains and matches","Avoid the traps with not and with flags","Build filters by clicking and keep the good ones"],standards:{nist:["SP 800-86"],nice:["T0212"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Good questions",body:"Lily: a recording is like an archive. It answers everything, but you have to ask in its language. The line above the list is where you ask.",icon:"packets"},files:[{path:"/srv/captures/README.txt",content:`office.pcap   Tuesday 1 December 2026, 09:00 to 09:20 (UTC)

10.20.4.1  r1         10.20.4.2  dns1      10.20.4.20 web01     10.20.4.60 printer
10.20.4.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/office.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/office.pcap",scene:"office"}]}},checks:[{id:"addr",title:"The recording is open. How many packets has Lily's computer, 10.20.4.44, sent or received?",detail:"The status line counts what is displayed",type:"answer_submitted",prompt:"Number",accept:["269"],see:{t:"Protocols, fields and values",id:"s-protocols-fields-and-values"},near:[{k:"ans",v:"1423",html:"That is the number of all packets. Look at the number behind Displayed."},{k:"ans",v:"134",html:"That is <code>ip.src</code>, what Lily has sent. The task asks for both directions."},{k:"if",cond:"pk.filter ~ /^host/",html:"That is the language of tcpdump. Here it is <code>ip.addr == 10.20.4.44</code>."}],hints:["The field for &quot;address, no matter if sender or receiver&quot; is <code>ip.addr</code>.","<code>ip.addr == 10.20.4.44</code>, then Enter.","The status line says: Displayed: 269. So <strong>269</strong>"],learnHtml:"The filter line sits above the packet list. It hides what does not fit, and the status line counts what is left. Nothing is deleted.",answer:{v:"269"},titleHtml:"The recording is open. How many packets has Lily&#39;s computer, 10.20.4.44, sent or received?",detailHtml:"The status line counts what is displayed"},{id:"click",title:"Build a filter with the mouse. Find a TLS packet with **Client Hello (SNI=www.quayweather.example)**, open its details down to **Server Name**, and use **Apply as Filter > Selected**",type:"simulated_state",condition:'pk.filter ~ /tls\\.handshake\\.extensions_server_name *(==|eq) *"?www\\.quayweather\\.example/',see:{t:"Let the viewer write the filter",id:"s-let-the-viewer-write-the-filter"},near:[{k:"if",cond:"field.tls.handshake.extensions_server_name && !pk.filter ~ /server_name/",html:"That is the right field. Now right-click it: Apply as Filter, Selected."},{k:"if",cond:"layer.tls && !field.tls.handshake.extensions_server_name",html:"Go on opening: Handshake Protocol, then Extension: server_name. The menu View &gt; Expand All opens everything at once."}],hints:['The filter <code>tls.handshake.type == 1</code> shows all Client Hello packets. Choose one with SNI=<a href="http://www.quayweather.example" target="_blank" rel="noopener noreferrer">www.quayweather.example</a>.',"In the details, open Transport Layer Security, then the line below it, then Handshake Protocol, then Extension: server_name, and so on, down to <strong>Server Name</strong>.","Right-click this line, Apply as Filter, Selected."],learnHtml:"You do not know the name of the field? No problem. If you see it in the details, the viewer writes the filter for you, with the right name and the right value.",answer:{steps:["Right-click this line, Apply as Filter, Selected."]},titleHtml:'Build a filter with the mouse. Find a TLS packet with <strong>Client Hello (SNI=<a href="http://www.quayweather.example" target="_blank" rel="noopener noreferrer">www.quayweather.example</a>)</strong>, open its details down to <strong>Server Name</strong>, and use <strong>Apply as Filter &gt; Selected</strong>'},{id:"both",title:"How many DNS packets belong to Tyler's computer, 10.20.4.45?",type:"answer_submitted",prompt:"Number",accept:["10","ten"],see:{t:"And, or, not",id:"s-and-or-not"},near:[{k:"ans",v:"5",html:"These are the questions. With <code>ip.addr</code> you get the answers, too."},{k:"ans",v:"80",html:"That is the DNS of everybody. Add Tyler&#39;s address."},{k:"ans",v:"219",html:"That is all traffic of Tyler. Add <code>dns &amp;&amp;</code> in front."}],hints:["Combine them with <code>&amp;&amp;</code> or <code>and</code>.","<code>dns &amp;&amp; ip.addr == 10.20.4.45</code>","<strong>10</strong>, five questions and five answers."],learnHtml:"Two conditions at the same time make the circle smaller. Protocol names and fields can be mixed freely.",answer:{v:"10"},titleHtml:"How many DNS packets belong to Tyler&#39;s computer, 10.20.4.45?"},{id:"not",title:"Compare two filters: `ip.addr != 10.20.4.20` and `!(ip.addr == 10.20.4.20)`. The second one shows 30 packets more. Which protocol do these 30 belong to?",type:"answer_submitted",prompt:"Protocol",accept:["arp"],see:{t:"And, or, not",id:"s-and-or-not"},near:[{k:"ans",v:"dns",html:"DNS travels in IP packets, so both filters treat it in the same way."},{k:"ans",v:"icmp",html:"ICMP travels in IP packets, too. Look at <code>!ip</code>."}],hints:["Type both filters, one after the other, and compare the numbers: 1108 and 1138.","Which packets have no IP header? <code>!(ip.addr == 10.20.4.20) &amp;&amp; !ip</code> shows them.","<strong>ARP</strong> has an Ethernet header, but no IP header."],learnHtml:"This difference has cost many people a lot of time. &quot;The address is not X&quot; and &quot;it is not so that the address is X&quot; sound the same, but a packet without any IP address answers them differently.",answer:{v:"arp"},titleHtml:"Compare two filters: <code>ip.addr != 10.20.4.20</code> and <code>!(ip.addr == 10.20.4.20)</code>. The second one shows 30 packets more. Which protocol do these 30 belong to?"},{id:"set",title:"Most TCP traffic uses port 80 or 443. How many TCP packets use neither? Try it with `in`",type:"answer_submitted",prompt:"Number",accept:["66"],see:{t:"Protocols, fields and values",id:"s-protocols-fields-and-values"},near:[{k:"ans",v:"1198",html:"These are the packets with 80 or 443. You want the others."},{k:"ans",v:"225",html:"That is everything outside of the web, also UDP and ARP. Add <code>tcp &amp;&amp;</code>."}],hints:["First what you do not want: <code>tcp.port in {80, 443}</code>. Then turn it round, and keep only TCP.","<code>tcp &amp;&amp; !(tcp.port in {80, 443})</code>","<strong>66</strong> packets: SSH, the printer, and attempts at 8080 and 8443."],learnHtml:"Everything outside of the usual ports is worth a look. With <code>in</code> you name several values at once, instead of a long chain of or.",answer:{v:"66"},titleHtml:"Most TCP traffic uses port 80 or 443. How many TCP packets use neither? Try it with <code>in</code>"},{id:"contains",title:"How many requests to the intranet are about berths? The address of the page contains `berth`",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Protocols, fields and values",id:"s-protocols-fields-and-values"},near:[{k:"ans",v:"0",html:"<code>contains</code> cares about capital letters. Write berth in small letters."},{k:"ans",v:"3",html:"Look again: /berths, /berths/12 and /berths/7, some of them more than once."}],hints:["The field for the address of the page is <code>http.request.uri</code>.","<code>http.request.uri contains &quot;berth&quot;</code>","<strong>5</strong> requests"],learnHtml:"Texts can be searched, too. <code>contains</code> is satisfied with a part of the text.",answer:{v:"5"},titleHtml:"How many requests to the intranet are about berths? The address of the page contains <code>berth</code>"},{id:"matches",title:"How many DNS **questions** are about names that end in `.example`, so names outside of the company?",detail:"A question has `dns.flags.response == 0`",type:"answer_submitted",prompt:"Number",accept:["20"],see:{t:"Protocols, fields and values",id:"s-protocols-fields-and-values"},near:[{k:"ans",v:"40",html:"These are questions and answers. Add <code>dns.flags.response == 0</code>."}],hints:["The end of a text is <code>$</code>: <code>dns.qry.name matches &quot;example$&quot;</code>","Only questions: add <code>dns.flags.response == 0</code>.","<code>dns.flags.response == 0 &amp;&amp; dns.qry.name matches &quot;example$&quot;</code> shows <strong>20</strong>"],learnHtml:"With a regular expression you describe a pattern: how a name begins, how it ends, what may stand in between.",answer:{v:"20"},titleHtml:"How many DNS <strong>questions</strong> are about names that end in <code>.example</code>, so names outside of the company?",detailHtml:"A question has <code>dns.flags.response == 0</code>"},{id:"flags",title:"Show the first packet of every TCP connection: SYN is set, ACK is not. How many are there?",type:"answer_submitted",prompt:"Number",accept:["66"],see:{t:"A field without a value",id:"s-a-field-without-a-value"},near:[{k:"ans",v:"1264",html:"That is every TCP packet, because the field is always there. Compare it: <code>tcp.flags.syn == 1</code>."},{k:"ans",v:"127",html:"These are SYN and SYN with ACK together. Add <code>tcp.flags.ack == 0</code>."}],hints:["A bit is compared with 1 or 0.","<code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>","<strong>66</strong> connections were tried."],learnHtml:"Type <code>tcp.flags.syn</code> once without a value, and look at the number. Then with it. You will not forget this again.",answer:{v:"66"},titleHtml:"Show the first packet of every TCP connection: SYN is set, ACK is not. How many are there?"},{id:"maker",title:"Which computer has a network card whose address begins with `a4:83:e7`? Filter for the first three bytes of the sender",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.44","lily"],see:{t:"Protocols, fields and values",id:"s-protocols-fields-and-values"},near:[{k:"ans",v:"10.20.4.20",html:"Look at the column Source, not at the receiver."},{k:"if",cond:"pk.filter ~ /eth\\.addr\\[/",html:"eth.addr is both sides. Take <code>eth.src</code> for the sender."}],hints:["<code>[0:3]</code> means: begin at place 0, take 3 bytes.","<code>eth.src[0:3] == a4:83:e7</code>","All of them come from <strong>10.20.4.44</strong>, Lily."],learnHtml:"The first three bytes of a MAC address belong to the maker of the card. With square brackets you cut them out of the field.",answer:{v:"10.20.4.44"},titleHtml:"Which computer has a network card whose address begins with <code>a4:83:e7</code>? Filter for the first three bytes of the sender"},{id:"window",title:"How many packets were recorded from 09:05:00 on, and before 09:10:00, on 1 December 2026?",type:"answer_submitted",prompt:"Number",accept:["253"],see:{t:"Protocols, fields and values",id:"s-protocols-fields-and-values"},near:[{k:"if",cond:'pk.filter ~ /frame\\.time *>=? *"?09:/',html:"The date belongs to it: <code>&quot;2026-12-01 09:05:00&quot;</code>"},{k:"ans",v:"252",html:"Take <code>&gt;=</code> for the beginning."}],hints:["The field is <code>frame.time</code>. The value is a text with date and time.","<code>frame.time &gt;= &quot;2026-12-01 09:05:00&quot; &amp;&amp; frame.time &lt; &quot;2026-12-01 09:10:00&quot;</code>","<strong>253</strong> packets"],learnHtml:"Somebody says &quot;it was shortly after nine&quot;. With a filter for the time you see only these minutes, but keep the whole recording.",answer:{v:"253"},titleHtml:"How many packets were recorded from 09:05:00 on, and before 09:10:00, on 1 December 2026?"},{id:"silent",title:"One ping got no answer. The viewer adds the field `icmp.resp_in` to every question that was answered. Which computer sent the one without it?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.45","tyler"],see:{t:"A field without a value",id:"s-a-field-without-a-value"},near:[{k:"ans",v:"203.0.113.77",html:"That is who should have answered. Who asked?"},{k:"ans",v:"10.20.4.70",html:"The pings of the camera were all answered. Use <code>icmp.type == 8 &amp;&amp; !icmp.resp_in</code>."}],hints:["Questions have <code>icmp.type == 8</code>. The unanswered ones do not have the field <code>icmp.resp_in</code>.","<code>icmp.type == 8 &amp;&amp; !icmp.resp_in</code>","It is <strong>10.20.4.45</strong>, Tyler, with the third ping to 203.0.113.77."],learnHtml:"The viewer connects question and answer. A question without the note &quot;reply in&quot; was never answered. With this trick you find lost packets among thousands.",answer:{v:"10.20.4.45"},titleHtml:"One ping got no answer. The viewer adds the field <code>icmp.resp_in</code> to every question that was answered. Which computer sent the one without it?"},{id:"slow",title:"The field `http.time` holds how long the server needed for an answer. One page needed **more than 8 milliseconds**. Which one?",detail:"The field is in seconds. The request stands in the details of the answer, as Request URI",type:"answer_submitted",prompt:"Path, like /news",accept:["/tides"],see:{t:"A field without a value",id:"s-a-field-without-a-value"},near:[{k:"ans",v:"/rota",html:"That one needed 7.6 milliseconds. Use the filter <code>http.time &gt; 0.008</code>."},{k:"if",cond:"pk.filter ~ /http\\.time *> *8/",html:"That would be more than eight seconds. The field counts in seconds: 0.008."}],hints:["<code>http.time &gt; 0.008</code>. The field counts in seconds, so 8 milliseconds are 0.008.","Choose the line that is left, open Hypertext Transfer Protocol, and look for Request URI at the end.","It is <strong>/tides</strong>"],learnHtml:"&quot;The intranet is slow&quot; is a feeling. <code>http.time</code> is a number. The viewer measures from the request to the answer, for every page.",answer:{v:"/tides"},titleHtml:"The field <code>http.time</code> holds how long the server needed for an answer. One page needed <strong>more than 8 milliseconds</strong>. Which one?",detailHtml:"The field is in seconds. The request stands in the details of the answer, as Request URI"},{id:"button",title:"The filter for new connections is worth keeping. Make a **filter button** of it",detail:"Type the filter, then the plus sign behind the line",type:"simulated_state",condition:"pk.button ~ /^(?=.*tcp\\.flags\\.syn *(==|eq) *(1|true))(?=.*tcp\\.flags\\.ack *((==|eq) *(0|false)|(!=|ne) *(1|true)))|^tcp\\.flags *(==|eq) *(0x0*2|2)$|^tcp\\.flags *& *0x0*12 *(==|eq) *(0x0*2|2)$/i",see:{t:"Let the viewer write the filter",id:"s-let-the-viewer-write-the-filter"},near:[{k:"if",cond:"pk.button && !pk.button ~ /syn/",html:"You have a button now, but with another filter. Make one with <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>."}],hints:["Type <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code> into the line.","Click the plus sign behind it, and give the button a short name, for example <code>New</code>."],learnHtml:"This filter answers the question who wanted to talk to whom. You will use it in every one of the next labs, and in daily work, too.",answer:{steps:["Click the plus sign behind it, and give the button a short name, for example <code>New</code>."]},titleHtml:"The filter for new connections is worth keeping. Make a <strong>filter button</strong> of it",detailHtml:"Type the filter, then the plus sign behind the line"}],flags:[],quiz:[{id:"q1",prompt:"You want everything except the traffic of 10.20.4.20. Which filter is safest?",options:["not 10.20.4.20 in any of the address fields of the packet","ip.src != 10.20.4.20","ip.addr = 10.20.4.20","!(ip.addr == 10.20.4.20)"],correct:3,explanation:"Say what you do not want, and turn it round. Then packets without any IP address stay visible, too.",promptHtml:"You want everything except the traffic of 10.20.4.20. Which filter is safest?",optionsHtml:["not 10.20.4.20 in any of the address fields of the packet","ip.src != 10.20.4.20","ip.addr = 10.20.4.20","!(ip.addr == 10.20.4.20)"],explHtml:"Say what you do not want, and turn it round. Then packets without any IP address stay visible, too."},{id:"q2",prompt:"The filter tcp.flags.syn shows all TCP packets. Why?",options:["The recording is damaged","A field without a value asks only if the field exists","Because every packet begins a connection","Because syn must be written in capitals"],correct:1,explanation:"Every TCP header has this bit, set or not. Compare it: tcp.flags.syn == 1.",promptHtml:"The filter tcp.flags.syn shows all TCP packets. Why?",optionsHtml:["The recording is damaged","A field without a value asks only if the field exists","Because every packet begins a connection","Because syn must be written in capitals"],explHtml:"Every TCP header has this bit, set or not. Compare it: tcp.flags.syn == 1."},{id:"q3",prompt:"What is the difference between contains and matches?",options:["matches is the older word for contains","contains looks for a fixed text, matches for a pattern","contains is for text and matches is only for numbers and addresses","contains ignores capital letters, matches does not"],correct:1,explanation:"matches takes a regular expression, and does not care about capital letters. contains does care.",promptHtml:"What is the difference between contains and matches?",optionsHtml:["matches is the older word for contains","contains looks for a fixed text, matches for a pattern","contains is for text and matches is only for numbers and addresses","contains ignores capital letters, matches does not"],explHtml:"matches takes a regular expression, and does not care about capital letters. contains does care."},{id:"q4",prompt:"The filter line is red. What does that mean?",options:["No packet fits","The packet list is not complete, please wait","The filter is not valid","There is an attack in the recording"],correct:2,explanation:"A valid filter is green, even if it finds nothing. The status line says which word is wrong.",promptHtml:"The filter line is red. What does that mean?",optionsHtml:["No packet fits","The packet list is not complete, please wait","The filter is not valid","There is an attack in the recording"],explHtml:"A valid filter is green, even if it finds nothing. The status line says which word is wrong."},{id:"q5",prompt:"How do you find the name of a field most quickly?",options:["Search the internet for a list of all fields","Open the bytes and count the position of the field","Click the field in the details, the status line shows it","Guess, all names begin with the port number"],correct:2,explanation:"Or right-click it and choose Prepare as Filter. Then name and value are written into the line for you.",promptHtml:"How do you find the name of a field most quickly?",optionsHtml:["Search the internet for a list of all fields","Open the bytes and count the position of the field","Click the field in the details, the status line shows it","Guess, all names begin with the port number"],explHtml:"Or right-click it and choose Prepare as Filter. Then name and value are written into the line for you."}],groups:[{title:"Simple questions",checks:["addr","click","both","not"]},{title:"Sets and texts",checks:["set","contains","matches","flags"]},{title:"Special questions",checks:["maker","window","silent","slow","button"]}],walk:`<ol>
<li><code>ip.addr == 10.20.4.44</code>, and the number behind Displayed</li>
<li>Filter <code>tls.handshake.type == 1</code>. Open Transport Layer Security, the record, the handshake, the extension server_name. Right-click Server Name</li>
<li><code>dns &amp;&amp; ip.addr == 10.20.4.45</code></li>
<li><code>!(ip.addr == 10.20.4.20) &amp;&amp; !ip</code></li>
<li><code>tcp &amp;&amp; !(tcp.port in {80, 443})</code></li>
<li><code>http.request.uri contains &quot;berth&quot;</code></li>
<li><code>dns.flags.response == 0 &amp;&amp; dns.qry.name matches &quot;example$&quot;</code></li>
<li><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></li>
<li><code>eth.src[0:3] == a4:83:e7</code></li>
<li><code>frame.time &gt;= &quot;2026-12-01 09:05:00&quot; &amp;&amp; frame.time &lt; &quot;2026-12-01 09:10:00&quot;</code></li>
<li><code>icmp.type == 8 &amp;&amp; !icmp.resp_in</code></li>
<li><code>http.time &gt; 0.008</code>, then open the line</li>
<li>The filter of step 8, and the plus sign</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To write filters with protocols, fields and values</li>
<li>To combine them, and to search in texts</li>
<li>Why <code>!=</code> and <code>tcp.flags.syn</code> surprise people</li>
<li>To build filters with the mouse, and to keep the good ones</li>
</ul>
<h2 id="s-two-languages">Two languages</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Capture filter</th>
<th>Display filter</th>
</tr>
</thead>
<tbody><tr>
<td>Used</td>
<td>Before the recording, in tcpdump and on the start page</td>
<td>In a recording, in the line above the packet list, and in <code>tshark -Y</code></td>
</tr>
<tr>
<td>Example</td>
<td><code>tcp port 80</code></td>
<td><code>tcp.port == 80</code></td>
</tr>
<tr>
<td>Knows</td>
<td>Addresses, ports, single bytes</td>
<td>Every field of every protocol, hundreds of thousands in the real program</td>
</tr>
<tr>
<td>What does not fit</td>
<td>Is never recorded</td>
<td>Is only hidden</td>
</tr>
</tbody></table></div>
<p>Hidden packets are still there. Clear the line, and you see everything again. So you can play with display filters without any risk.</p>
<p>While you type, the line is <strong>red</strong> as long as the filter is not valid, and <strong>green</strong> when it is. Press Enter to apply it. The status line at the bottom says how many packets are displayed.</p>
<h2 id="s-protocols-fields-and-values">Protocols, fields and values</h2>
<p>The easiest filter is the name of a protocol in small letters: <code>dns</code>, <code>http</code>, <code>tls</code>, <code>arp</code>, <code>icmp</code>, <code>tcp</code>.</p>
<p>A <strong>field</strong> has the name of its protocol in front. With an operator and a value it becomes a question:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>ip.addr == 10.20.4.44</code></td>
<td>This address as sender <strong>or</strong> receiver</td>
</tr>
<tr>
<td><code>ip.src == 10.20.4.44</code></td>
<td>Only as sender. <code>ip.dst</code> is the receiver</td>
</tr>
<tr>
<td><code>ip.addr == 10.20.4.0/24</code></td>
<td>A network</td>
</tr>
<tr>
<td><code>tcp.port == 443</code></td>
<td>Port on either side. <code>tcp.srcport</code> and <code>tcp.dstport</code> for one side</td>
</tr>
<tr>
<td><code>frame.len &gt; 1000</code></td>
<td>Large packets</td>
</tr>
<tr>
<td><code>http.response.code &gt;= 400</code></td>
<td>Error answers</td>
</tr>
<tr>
<td><code>dns.qry.name == &quot;web01.harbourline.lab&quot;</code></td>
<td>Text stands in double quotes</td>
</tr>
<tr>
<td><code>eth.src[0:3] == a4:83:e7</code></td>
<td>Three bytes, beginning at place 0: the maker of the card</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Operator</th>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>==</code></td>
<td><code>eq</code></td>
<td>equal</td>
</tr>
<tr>
<td><code>!=</code></td>
<td><code>ne</code></td>
<td>not equal</td>
</tr>
<tr>
<td><code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></td>
<td><code>gt</code> <code>lt</code> <code>ge</code> <code>le</code></td>
<td>larger, smaller</td>
</tr>
<tr>
<td><code>contains</code></td>
<td></td>
<td>contains this text, with regard to capitals</td>
</tr>
<tr>
<td><code>matches</code></td>
<td><code>~</code></td>
<td>fits this <strong>regular expression</strong>, capitals do not matter</td>
</tr>
<tr>
<td><code>in</code></td>
<td></td>
<td>one of several: <code>tcp.port in {80, 443, 8000..8100}</code></td>
</tr>
</tbody></table></div>
<p>In a regular expression, <code>^</code> is the beginning and <code>$</code> the end. <code>dns.qry.name matches &quot;example$&quot;</code> finds names that end like this.</p>
<p><strong>Time</strong> is a field, too: <code>frame.time &gt;= &quot;2026-12-01 09:05:00&quot;</code>. And <code>frame contains &quot;harbour&quot;</code> searches in the whole packet.</p>
<h2 id="s-a-field-without-a-value">A field without a value</h2>
<p>A field alone asks: <strong>does this packet have it?</strong></p>
<ul>
<li><code>http.time</code> shows all answers for which the viewer could measure the time.</li>
<li><code>icmp.resp_in</code> shows pings that were answered. The viewer adds this field when it finds the answer. <code>!icmp.resp_in</code> turns it round.</li>
<li><code>tcp.analysis.flags</code> shows everything that TCP finds strange.</li>
</ul>
<p>That leads to a famous mistake: <code>tcp.flags.syn</code> shows <strong>every</strong> TCP packet, because every TCP header has this bit. Whether it is set, you must ask: <code>tcp.flags.syn == 1</code>.</p>
<h2 id="s-and-or-not">And, or, not</h2>
<p><code>&amp;&amp;</code> or <code>and</code>, <code>||</code> or <code>or</code>, <code>!</code> or <code>not</code>. Here <code>and</code> binds more strongly than <code>or</code>, other than in capture filters. With brackets nobody has to think about that.</p>
<h3 id="s-the-trap-with-is-not">The trap with &quot;is not&quot;</h3>
<p>You want everything except the server 10.20.4.20:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>!(ip.addr == 10.20.4.20)</code></td>
<td>Everything that does not have this address. <strong>This is the safe form</strong></td>
</tr>
<tr>
<td><code>ip.addr != 10.20.4.20</code></td>
<td>Packets that have an IP address, and none of them is this one. ARP has no IP header, so it is <strong>missing</strong></td>
</tr>
</tbody></table></div>
<p>In old versions, <code>!=</code> was even worse: a packet has two addresses, and one of them is always a different one. So nearly everything was shown, also the packets of the server. You will still find warnings about it on the internet. The form with <code>!( )</code> is right in every version.</p>
<h2 id="s-let-the-viewer-write-the-filter">Let the viewer write the filter</h2>
<p>You do not have to know the names of the fields.</p>
<ul>
<li>Click a field in the details. Its name stands in the status line.</li>
<li>Right-click it. <strong>Apply as Filter</strong> takes name and value and applies them. <strong>Prepare as Filter</strong> only writes them into the line, so that you can change them.</li>
<li><strong>...and Selected</strong> adds the new condition to the filter that is already there. So you make the circle smaller, click by click.</li>
<li>While you type, the line suggests names. After <code>http.</code> you see all fields of HTTP.</li>
<li><strong>Conversation Filter</strong>, in the menu of the packet list, shows both directions between two partners.</li>
<li><strong>Analyze &gt; Display Filter Expression</strong> builds a filter from lists.</li>
</ul>
<p>Good filters become <strong>buttons</strong>: type the filter, click the plus sign behind the line. The bookmark in front of the line holds a list of saved filters.</p>
<h2 id="s-a-small-collection">A small collection</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Filter</th>
</tr>
</thead>
<tbody><tr>
<td>Who opens connections?</td>
<td><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></td>
</tr>
<tr>
<td>What was refused?</td>
<td><code>tcp.flags.reset == 1</code></td>
</tr>
<tr>
<td>Which names do not exist?</td>
<td><code>dns.flags.rcode == 3</code></td>
</tr>
<tr>
<td>Which websites, also encrypted ones?</td>
<td><code>http.request || tls.handshake.type == 1</code></td>
</tr>
<tr>
<td>Where are problems with the line?</td>
<td><code>tcp.analysis.flags</code></td>
</tr>
<tr>
<td>Which program was it?</td>
<td><code>http.user_agent contains &quot;curl&quot;</code></td>
</tr>
<tr>
<td>Everything of one conversation</td>
<td><code>tcp.stream eq 12</code></td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireshark.org/docs/man-pages/wireshark-filter.html" target="_blank" rel="noopener noreferrer">Manual page: the filter language</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html" target="_blank" rel="noopener noreferrer">Wireshark User&#39;s Guide: Building display filter expressions</a></li>
<li><a href="https://www.wireshark.org/docs/dfref/" target="_blank" rel="noopener noreferrer">Display filter reference: all fields of all protocols</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"07-statistics",title:"Statistics: from thousands of packets to one answer",summary:"Nobody reads 4700 packets one after the other. Let the viewer count. Who talks most, with which protocol, and when did it begin? In six steps you find out why the office was slow on Wednesday morning.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["statistics","conversations","protocol hierarchy","io graph","expert information","troubleshooting"],objectives:["Get an overview of an unknown recording","Find the largest conversation and its direction","Draw a graph over time and compare two lines in it","Use Expert Information, HTTP and DNS statistics"],standards:{nist:["SP 800-86","SP 800-94"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Slow since half past nine",body:"Mary: on Wednesday from about 09:20 on, everything was slow. Websites, the intranet, everything. Shortly before ten it was over. Martin has recorded the hour. What was that?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`wednesday.pcap   Wednesday 2 December 2026, 08:50 to 09:50 (UTC), mirror port of sw1

10.20.4.1  r1         10.20.4.2  dns1      10.20.4.20 web01     10.20.4.30 files01
10.20.4.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/wednesday.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/wednesday.pcap",scene:"busy",at:"2026-12-02T08:50:00Z"}]}},checks:[{id:"props",title:"Begin with **Statistics > Capture File Properties**. How many full minutes does the recording last?",type:"answer_submitted",prompt:"Minutes",accept:["59","/^59(:2\\d| ?min(utes?)?)?$/"],see:{t:"An overview in one minute",id:"s-an-overview-in-one-minute"},near:[{k:"ans",v:"60",html:"Nearly. The task asks for full minutes."},{k:"ans",v:"3567",html:"That is the number of seconds. Divide by 60."}],hints:["Menu Statistics, Capture File Properties.","The line <strong>Elapsed</strong> shows hours, minutes and seconds.","00:59:27 or 28, so <strong>59</strong> full minutes."],learnHtml:"Somebody gives you a file and says &quot;Wednesday morning&quot;. Check it. Is it the right day, is the whole time covered, is the content complete?",answer:{v:"59"},titleHtml:"Begin with <strong>Statistics &gt; Capture File Properties</strong>. How many full minutes does the recording last?"},{id:"tree",title:"**Protocol Hierarchy**: which protocol makes up about three quarters of all **bytes**?",detail:"Not Ethernet, IP or TCP, they carry the others",type:"answer_submitted",prompt:"Protocol",accept:["ssh","sshv2","ssh protocol"],see:{t:"Protocol Hierarchy",id:"s-protocol-hierarchy"},near:[{k:"ans",v:"tcp",html:"TCP carries it. What is inside?"},{k:"ans",v:"tls",html:"TLS has about 9 percent. Look one or two lines further."},{k:"ans",v:"http",html:"HTTP has less than 1 percent of the bytes."}],hints:["Statistics &gt; Protocol Hierarchy. Compare the column Percent Bytes.","Below Transmission Control Protocol, one line has far more than Transport Layer Security.","It is <strong>SSH</strong>, with about 75 percent of all bytes."],learnHtml:"The tree shows what the traffic consists of. The outer layers always have large shares, because they carry everything else. Interesting is what is at the end of a branch.",answer:{v:"ssh"},titleHtml:"<strong>Protocol Hierarchy</strong>: which protocol makes up about three quarters of all <strong>bytes</strong>?",detailHtml:"Not Ethernet, IP or TCP, they carry the others"},{id:"conv",title:"**Conversations**, IPv4: sort by bytes. Which address **outside** takes part in the largest one?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.210"],see:{t:"Conversations and endpoints",id:"s-conversations-and-endpoints"},near:[{k:"ans",v:"10.20.4.30",html:"That is our side. Which address outside is in the same line?"},{k:"ans",v:"192.0.2.80",html:"That is the second one, with 69 kilobytes. Sort by Bytes."}],hints:["Statistics &gt; Conversations, the tab IPv4.","Click the title Bytes, until the largest number is at the top.","The partner outside is <strong>198.51.100.210</strong>"],learnHtml:"Now you know what. The next question is who. In a list sorted by bytes, the answer stands at the top.",answer:{v:"198.51.100.210"},titleHtml:"<strong>Conversations</strong>, IPv4: sort by bytes. Which address <strong>outside</strong> takes part in the largest one?"},{id:"who",title:"And which computer of ours is on the other side? Look into the README, or into your head: what is its name?",type:"answer_submitted",prompt:"Name",accept:["files01","10.20.4.30","files01 (10.20.4.30)"],see:{t:"Conversations and endpoints",id:"s-conversations-and-endpoints"},near:[{k:"ans",v:"web01",html:"web01 has the address 10.20.4.20. Look at the last number again."}],hints:["The other address in the same line is 10.20.4.30.","<code>cat /srv/captures/README.txt</code> in the terminal says who that is.","<strong>files01</strong>, the file server."],learnHtml:"An address is not yet an answer. Which computer is it, and what is its job? A file server that sends a lot has another meaning than the computer of a trainee.",answer:{v:"files01"},titleHtml:"And which computer of ours is on the other side? Look into the README, or into your head: what is its name?"},{id:"way",title:"In which direction does most of the data flow? Answer `out` (from us to the internet) or `in`",type:"answer_submitted",prompt:"out or in",accept:["out","outward","outwards","outbound","outgoing","out of the company","to the internet","upload"],see:{t:"Conversations and endpoints",id:"s-conversations-and-endpoints"},near:[{k:"ans",v:"in",html:"Back come only 67 kilobytes, mostly confirmations. The large number is the other direction."},{k:"ans",v:"both",html:"One direction has 40 times more than the other."}],hints:["Compare the columns Bytes A → B and Bytes B → A. A is the address on the left.","From 10.20.4.30 to the internet flow 2766 kB, back come 67 kB.","The data flows <strong>out</strong>."],learnHtml:"The direction decides about the meaning. A lot of data in: a download. A lot of data out: a backup, a video conference, or a theft.",answer:{v:"out"},titleHtml:"In which direction does most of the data flow? Answer <code>out</code> (from us to the internet) or <code>in</code>"},{id:"name",title:"**Resolved Addresses** or the DNS packets know the name of the address outside. What is it?",type:"answer_submitted",prompt:"Name",accept:["vault.ropewalk-backup.example"],see:{t:"Conversations and endpoints",id:"s-conversations-and-endpoints"},near:[{k:"ans",v:"ropewalk-backup.example",html:"Write the whole name, with the first part."}],hints:["Statistics &gt; Resolved Addresses lists all names from the DNS answers.","Or filter <code>dns.a == 198.51.100.210</code>.","<strong>vault.ropewalk-backup.example</strong>"],learnHtml:"Before a computer talks to a stranger, it usually asks for the address behind a name. This question is in the recording, and it tells you more than the number.",answer:{v:"vault.ropewalk-backup.example"},titleHtml:"<strong>Resolved Addresses</strong> or the DNS packets know the name of the address outside. What is it?"},{id:"graph",title:"When did it happen? Open the **I/O Graphs**, set the interval to **1 min**, and let the first graph show **Bytes** instead of packets",type:"simulated_state",condition:"pk.stats == io && pk.ioy == bytes && pk.iostep == 60",see:{t:"I/O Graphs",id:"s-i-o-graphs"},near:[{k:"if",cond:"pk.stats == io && pk.iostep == 60 && !pk.ioy",html:"The interval is right. Now change Packets to Bytes in the column Y Axis."},{k:"if",cond:"pk.stats == io && pk.ioy == bytes && !pk.iostep",html:"The unit is right. Now the interval: 1 min."}],hints:["Statistics &gt; I/O Graphs.","Below the picture: choose 1 min as the interval.","In the table of the graphs, set Y Axis to Bytes in the line All Packets."],learnHtml:"A table cannot show when something began. A picture can. And you can show it to somebody who has never seen a packet.",answer:{steps:["In the table of the graphs, set Y Axis to Bytes in the line All Packets."]},titleHtml:"When did it happen? Open the <strong>I/O Graphs</strong>, set the interval to <strong>1 min</strong>, and let the first graph show <strong>Bytes</strong> instead of packets"},{id:"split",title:"Is this one conversation to blame? Add a second graph that shows only the traffic with `ip.addr == 198.51.100.210`",type:"simulated_state",condition:"pk.iof ~ /198\\.51\\.100\\.210/",see:{t:"I/O Graphs",id:"s-i-o-graphs"},near:[{k:"if",cond:"pk.filter ~ /198\\.51\\.100\\.210/ && !pk.iof",html:"That is the filter line of the window. The graph has its own field, in the table below the picture."}],hints:["The plus sign below the table adds a new graph.","In its field Display Filter, type <code>ip.addr == 198.51.100.210</code>. Set its Y Axis to Bytes, too.","From minute 31 on, both lines are nearly the same."],learnHtml:"One line shows that there was a lot. Two lines show whose it was. If the second covers the first, there is nothing left to discuss.",answer:{steps:["From minute 31 on, both lines are nearly the same."]},titleHtml:"Is this one conversation to blame? Add a second graph that shows only the traffic with <code>ip.addr == 198.51.100.210</code>"},{id:"start",title:"At what time did this connection begin, to the minute?",detail:"Filter the address and `tcp.flags.syn == 1`, and show the time of day",type:"answer_submitted",prompt:"Time, like 08:55",accept:["09:21","/^0?9:21(:00.*)?$/"],see:{t:"I/O Graphs",id:"s-i-o-graphs"},near:[{k:"ans",v:"09:20",html:"You are very close. Take the time of the first SYN to this address."},{k:"ans",v:"09:38",html:"That is about the end. When did it begin?"}],hints:["Filter <code>ip.addr == 198.51.100.210 &amp;&amp; tcp.flags.syn == 1</code>.","View &gt; Time Display Format &gt; Time of Day.","The first packet was sent at <strong>09:21</strong> (09:21:00.000)."],learnHtml:"Mary said &quot;from about 09:20 on&quot;. Now you can name the minute. That helps to find the reason, because many things start at a fixed time.",answer:{v:"09:21"},titleHtml:"At what time did this connection begin, to the minute?",detailHtml:"Filter the address and <code>tcp.flags.syn == 1</code>, and show the time of day"},{id:"expert",title:"**Expert Information**: how many times did TCP have to send a piece again (fast retransmission)?",type:"answer_submitted",prompt:"Number",accept:["17"],see:{t:"Expert Information",id:"s-expert-information"},near:[{k:"ans",v:"74",html:"These are the normal ends of connections. Look for the words fast retransmission."},{k:"ans",v:"51",html:"These are the repeated confirmations, three for each lost piece. Look for fast retransmission."}],hints:["Click the coloured dot at the bottom left, or Analyze &gt; Expert Information.","Look for the line with <strong>fast retransmission</strong>, and its number on the right.","<strong>17</strong> times. With nearly 2000 data packets, that is about 1 percent: it can be felt."],learnHtml:"When a line is full, routers throw packets away, and TCP has to repeat them. Is that the case here, and how bad is it?",answer:{v:"17"},titleHtml:"<strong>Expert Information</strong>: how many times did TCP have to send a piece again (fast retransmission)?"},{id:"page",title:"**HTTP > Requests**: which page of the intranet was asked for most often?",type:"answer_submitted",prompt:"Path, like /news",accept:["/tides"],see:{t:"HTTP and DNS",id:"s-http-and-dns"},near:[{k:"ans",v:"/rota",html:"That is the second one, with 5 requests."}],hints:["Statistics &gt; HTTP &gt; Requests.","<strong>/tides</strong>, 12 of 29 requests."],learnHtml:"What did the people do who complained? The statistics for HTTP list all pages with their number.",answer:{v:"/tides"},titleHtml:"<strong>HTTP &gt; Requests</strong>: which page of the intranet was asked for most often?"},{id:"pain",title:"Did the users imagine it? Filter for answers that took longer than 0.3 seconds (`http.time`). How many are there?",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"From the symptom to the cause",id:"s-from-the-symptom-to-the-cause"},near:[{k:"ans",v:"29",html:"These are all answers. Add the condition <code>http.time &gt; 0.3</code>."},{k:"ans",v:"1",html:"Is it 0.3 or 1? Only one answer needed more than a second."}],hints:["The filter is <code>http.time &gt; 0.3</code>. The status line counts.","There are <strong>8</strong> answers, some of them needed a whole second. All of them fall into the time of the large transfer."],learnHtml:"Take the complaints seriously, but measure them. Normally the intranet answers within 10 milliseconds.",answer:{v:"8"},titleHtml:"Did the users imagine it? Filter for answers that took longer than 0.3 seconds (<code>http.time</code>). How many are there?"},{id:"cause",title:"Put it together. What was the reason?",detail:"Answer with one word: attack, backup, virus, update or video",type:"answer_submitted",prompt:"One word",accept:["backup","a backup","the backup","back-up"],see:{t:"From the symptom to the cause",id:"s-from-the-symptom-to-the-cause"},near:[{k:"ans",v:"attack",html:"Be careful with this word. The partner is a company for backups, and the server speaks proper SSH with it."},{k:"ans",v:"update",html:"An update brings data in. Here it flows out."},{k:"ans",v:"virus",html:"Nothing here points to one. Look at the name of the partner."}],hints:["Look at the name of the partner outside.","A file server that sends everything to a &quot;vault&quot; once a day makes a copy for bad times.","It was the <strong>backup</strong>. Paige knows the company, and moves the start to the night."],learnHtml:"You have all the pieces: the file server, SSH, a lot of data outwards, a name with the word vault, and a start at exactly 21 minutes past nine. Somebody wanted 21:21 and forgot the evening.",answer:{v:"backup"},titleHtml:"Put it together. What was the reason?",detailHtml:"Answer with one word: attack, backup, virus, update or video"}],flags:[],quiz:[{id:"q1",prompt:"You get an unknown recording with two million packets. What do you open first?",options:["Properties and Protocol Hierarchy","The coloring rules","The first packet, and then one after the other","The bytes of the largest packet, because it holds the most information"],correct:0,explanation:"Time span, amount and protocols tell you in ten seconds what kind of recording it is.",promptHtml:"You get an unknown recording with two million packets. What do you open first?",optionsHtml:["Properties and Protocol Hierarchy","The coloring rules","The first packet, and then one after the other","The bytes of the largest packet, because it holds the most information"],explHtml:"Time span, amount and protocols tell you in ten seconds what kind of recording it is."},{id:"q2",prompt:"Why should you look at bytes and not only at packets?",options:["The viewer calculates the number of packets only for TCP and UDP","Packets cannot be counted exactly","Small confirmations are many packets but hardly any data","Bytes are always the smaller number"],correct:2,explanation:"A download has nearly as many confirmations as data packets, but 95% of the bytes flow in one direction.",promptHtml:"Why should you look at bytes and not only at packets?",optionsHtml:["The viewer calculates the number of packets only for TCP and UDP","Packets cannot be counted exactly","Small confirmations are many packets but hardly any data","Bytes are always the smaller number"],explHtml:"A download has nearly as many confirmations as data packets, but 95% of the bytes flow in one direction."},{id:"q3",prompt:"The Expert Information has hundreds of entries at the level Chat. Is something wrong?",options:["Yes, somebody is chatting at work","Only if the recording was made on a server","No, that is normal traffic","Yes, each of them is an error"],correct:2,explanation:"Chat notes only the normal course, such as the beginning and the end of connections. Look at Error and Warning first.",promptHtml:"The Expert Information has hundreds of entries at the level Chat. Is something wrong?",optionsHtml:["Yes, somebody is chatting at work","Only if the recording was made on a server","No, that is normal traffic","Yes, each of them is an error"],explHtml:"Chat notes only the normal course, such as the beginning and the end of connections. Look at Error and Warning first."},{id:"q4",prompt:"In the I/O graph, the line for all packets and the line for one address lie on top of each other. What does this mean?",options:["The address sends exactly as much as all the others together","The recording contains every packet twice","Nearly all traffic at that time belongs to this address","The filter of the second graph is not valid"],correct:2,explanation:"This is the quickest proof that you have found the culprit, and a picture that everybody in the meeting understands.",promptHtml:"In the I/O graph, the line for all packets and the line for one address lie on top of each other. What does this mean?",optionsHtml:["The address sends exactly as much as all the others together","The recording contains every packet twice","Nearly all traffic at that time belongs to this address","The filter of the second graph is not valid"],explHtml:"This is the quickest proof that you have found the culprit, and a picture that everybody in the meeting understands."},{id:"q5",prompt:"A backup slows down the office in the morning. What is the best measure?",options:["Buy a faster switch for the ground floor","Switch the backup off","Let it run at night, and limit its speed","Block SSH at the router"],correct:2,explanation:"The backup is needed. The narrow place is the line to the internet, so change the time and the speed, for example with rsync --bwlimit.",promptHtml:"A backup slows down the office in the morning. What is the best measure?",optionsHtml:["Buy a faster switch for the ground floor","Switch the backup off","Let it run at night, and limit its speed","Block SSH at the router"],explHtml:"The backup is needed. The narrow place is the line to the internet, so change the time and the speed, for example with rsync --bwlimit."}],groups:[{title:"Overview",checks:["props","tree"]},{title:"Who",checks:["conv","who","way","name"]},{title:"When",checks:["graph","split","start"]},{title:"Checks",checks:["expert","page","pain","cause"]}],walk:`<ol>
<li>Statistics &gt; Capture File Properties, the line Elapsed</li>
<li>Statistics &gt; Protocol Hierarchy, column Percent Bytes</li>
<li>Statistics &gt; Conversations, tab IPv4, click the title Bytes</li>
<li>The other address in the same line</li>
<li>Compare Bytes A → B with Bytes B → A</li>
<li>Statistics &gt; Resolved Addresses</li>
<li>Statistics &gt; I/O Graphs. Interval 1 min, and Y Axis Bytes in the first line of the table</li>
<li>The plus sign below the table, then the filter in the new line</li>
<li>Filter <code>ip.addr == 198.51.100.210 &amp;&amp; tcp.flags.syn == 1</code>, View &gt; Time Display Format &gt; Time of Day</li>
<li>Analyze &gt; Expert Information, or the coloured dot</li>
<li>Statistics &gt; HTTP &gt; Requests</li>
<li>Filter <code>http.time &gt; 0.3</code></li>
<li>Think about the name, the server, the time and the direction</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To get an overview of an unknown recording in one minute</li>
<li>To find the largest talkers and the direction of the data</li>
<li>To draw a graph over time, and to compare two lines in it</li>
<li>What Expert Information tells you, and what it does not</li>
<li>To go from &quot;it is slow&quot; to a cause that you can prove</li>
</ul>
<h2 id="s-an-overview-in-one-minute">An overview in one minute</h2>
<p>A recording of an hour has thousands or millions of packets. Do not start to read. Let the viewer count. The menu <strong>Statistics</strong> has a fixed order that works for most questions:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Entry</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Capture File Properties</td>
<td>How long, how much, from when to when?</td>
</tr>
<tr>
<td>2</td>
<td>Protocol Hierarchy</td>
<td>Which protocols, and what share does each have?</td>
</tr>
<tr>
<td>3</td>
<td>Conversations</td>
<td>Who talks with whom, how much, in which direction?</td>
</tr>
<tr>
<td>4</td>
<td>I/O Graphs</td>
<td>When?</td>
</tr>
<tr>
<td>5</td>
<td>Expert Information (menu Analyze)</td>
<td>Does TCP complain?</td>
</tr>
<tr>
<td>6</td>
<td>A filter</td>
<td>The details, now that you know where to look</td>
</tr>
</tbody></table></div>
<p>On the command line, <code>tshark -q -z ...</code> prints the same tables. Lab 14 is about that.</p>
<h2 id="s-protocol-hierarchy">Protocol Hierarchy</h2>
<p>Every packet is counted on every layer: a web page counts for Ethernet, for IP, for TCP and for HTTP. So the numbers in the column do not add up to 100%.</p>
<p>Look at <strong>Percent Bytes</strong>, not only at Percent Packets. A download produces a small confirmation for every second packet. These are many packets, but no data.</p>
<p>What should make you curious: a protocol that nobody expects here, a large share of <code>Data</code> (the viewer does not know the language), or one protocol that takes nearly everything. A right-click turns a line into a filter.</p>
<h2 id="s-conversations-and-endpoints">Conversations and endpoints</h2>
<p><strong>Conversations</strong> lists pairs. Every tab is one layer: Ethernet, IPv4, TCP, UDP. A click on the title <strong>Bytes</strong> brings the largest to the top.</p>
<p>Two pairs of columns show the <strong>direction</strong>: A to B and B to A. Reading a website brings a lot in and little out. A backup, a video conference, or somebody who steals data sends a lot <strong>out</strong>. The same table finds both, the slow line and the thief.</p>
<p><strong>Duration</strong> and <strong>Bits/s</strong> tell you if somebody took a lot at once, or a little all day.</p>
<p><strong>Endpoints</strong> lists each address alone, with everything that it sent and received.</p>
<p><strong>Resolved Addresses</strong> collects the names from the DNS answers in the recording. It asks nobody outside.</p>
<h2 id="s-i-o-graphs">I/O Graphs</h2>
<p>A line over time: every point is an interval, for example a minute. Below the picture stands a table of the graphs. Each has a name, a <strong>display filter</strong>, a colour, a style and a unit: packets, bytes or bits.</p>
<ol>
<li>Set the <strong>interval</strong> so that the picture gets a shape. For an hour, 1 min is good, for a minute 100 ms.</li>
<li>Take <strong>Bytes</strong> or Bits when it is about a full line.</li>
<li>Add a second graph with a filter, for example <code>ip.addr == 198.51.100.210</code>. If both lines rise and fall together, you have found who makes the traffic.</li>
</ol>
<p>A click on the picture goes to the first packet of this interval. A few shapes to recognise: a <strong>plateau</strong> is a line or a program at its limit. Regular <strong>needles</strong> are a program that calls home every few minutes. A <strong>sudden gap</strong> is a failure.</p>
<h2 id="s-expert-information">Expert Information</h2>
<p>The viewer checks every connection and collects remarks. The coloured dot at the bottom left shows the worst level.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>Examples</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Error</strong></td>
<td>Damaged packets</td>
</tr>
<tr>
<td><strong>Warning</strong></td>
<td>A connection was cut off (RST), a gap in the numbers, the window is full</td>
</tr>
<tr>
<td><strong>Note</strong></td>
<td>Sent again, the same confirmation twice</td>
</tr>
<tr>
<td><strong>Chat</strong></td>
<td>The normal course: connection opened, page asked for</td>
</tr>
</tbody></table></div>
<p>These are hints of a program that sees only this recording. Some retransmissions are normal in every network. As a rule of thumb, below 0.1% nobody notices, above 1% it hurts. Divide the number of repetitions by the number of data packets before you worry anybody.</p>
<h2 id="s-http-and-dns">HTTP and DNS</h2>
<p><strong>Statistics &gt; HTTP &gt; Requests</strong> counts which pages were asked for. <strong>DNS</strong> counts questions, types and results. Many answers with <strong>No such name</strong> can mean a wrong setting, or a program that tries names by chance.</p>
<p>The field <code>http.time</code> is the time from the request to the answer. With it, a feeling (&quot;the intranet is slow&quot;) becomes a list with numbers.</p>
<h2 id="s-from-the-symptom-to-the-cause">From the symptom to the cause</h2>
<p>Users describe a symptom. Go in steps, and write each one down with its number:</p>
<ol>
<li><strong>Is it true?</strong> Answers of the intranet took up to a second instead of 5 milliseconds.</li>
<li><strong>Since when?</strong> The graph shows the minute.</li>
<li><strong>What is different at that time?</strong> One conversation with three quarters of all bytes.</li>
<li><strong>Who and where to?</strong> An address of ours, a name outside, a direction.</li>
<li><strong>Is it allowed?</strong> Ask the owner of the computer. A backup to a known company is something else than the same amount to an unknown address.</li>
<li><strong>What helps?</strong> Often a change of the time, or a limit for the speed.</li>
</ol>
<p>Do not say &quot;attack&quot; before step 5. And do not say &quot;harmless&quot; either.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChStatistics.html" target="_blank" rel="noopener noreferrer">Wireshark User&#39;s Guide, chapter 8: Statistics</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChAdvExpert.html" target="_blank" rel="noopener noreferrer">Expert Information</a></li>
<li><a href="https://download.samba.org/pub/rsync/rsync.1" target="_blank" rel="noopener noreferrer">rsync manual, the option --bwlimit</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"08-streams-and-objects",title:"Follow a stream, take out the files",summary:"A conversation is cut into many packets. Put it together again, read what was said, and save the files that were sent. You also see what a stranger on the way gets for free when nobody encrypts.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["follow stream","export objects","http","ftp","smtp","base64","plaintext passwords"],objectives:["Follow a TCP conversation and read each side on its own","Export files from HTTP and FTP","Check exported files with a hash","Recognise passwords and attachments in plain protocols, and say what protects them"],standards:{mitre_attack:["T1040","T1552"],nist:["SP 800-86"],cwe:["CWE-319"],owasp:["A02:2021"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Is it really that bad?",body:"Mary: Paige says our old services send passwords through the house so that everybody can read them. I do not believe it. Please show me, with a recording of a quarter of an hour.",icon:"report"},files:[{path:"/srv/captures/hashes.txt",content:`# Files on web01, SHA-256, made on the server itself on 3 December 2026, 12:00
d77e2fad05958ed3918b0b196b83bc96e32c28788107199b18e9e88b4f557277  harbour.png
28765b85c6ff778aeddb67eb7c68acf55efd7168f0e0cd2c036d16c4e1a2ef3f  tide-table-december.pdf
f040effc633c8a4fdaa7ed149b61439c2156aa10786a91d7a4763f743e2601ea  rates-2027.csv
9b0c5d2e4f18a76630b1d27ce55a10f3387c1e92d4460baf7de08c4419a5e6d1  crane-tool.zip
`,owner:"root",age:0},{path:"/srv/captures/README.txt",content:`thursday.pcap   Thursday 3 December 2026, 13:10 to 13:25 (UTC), mirror port of sw1
                recorded with the permission of Mary Oakley. All passwords were changed afterwards.

10.20.4.20 web01      10.20.4.25 mail01     10.20.4.35 nas1       10.20.4.60 printer
10.20.4.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/thursday.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/thursday.pcap",scene:"streams",at:"2026-12-03T13:10:00Z"}]}},checks:[{id:"login",title:"Lily (10.20.4.44) signs in on the intranet. Find her `POST` request, and follow the TCP stream. Which password does she use?",type:"answer_submitted",prompt:"Password",exact_case:!0,accept:["Seagull-and-chips-9"],see:{t:"Follow a stream",id:"s-follow-a-stream"},near:[{k:"ans",v:"lily",html:"That is the name. The password stands behind <code>password=</code>."},{k:"if",cond:"pk.follow && pk.filter ~ /stream/",html:"Read the red part. The fields of the form stand below the empty line."}],hints:["Filter <code>http.request.method == &quot;POST&quot;</code>, and choose the line from 10.20.4.44.","Right-click it, Follow, TCP Stream. The red text comes from Lily&#39;s computer.","The last red line contains <code>password=</code>, and behind it <strong>Seagull-and-chips-9</strong>"],learnHtml:"A login form is sent with POST. Over HTTP, its fields travel as plain text. Whoever stands on the way reads them, like a postcard.",answer:{v:"Seagull-and-chips-9"},titleHtml:"Lily (10.20.4.44) signs in on the intranet. Find her <code>POST</code> request, and follow the TCP stream. Which password does she use?"},{id:"basic",title:"Owen opens the page of the printer. His browser sends name and password in the line **Authorization: Basic**. What is his password?",detail:"It is written in Base64. Look at the details of the packet, or decode it with `base64 -d`",type:"answer_submitted",prompt:"Password",accept:["pier-seven"],see:{t:"What lies open",id:"s-what-lies-open"},near:[{k:"ans",v:"b3dlbjpwaWVyLXNldmVu",html:"That is the Base64 form. Decode it with <code>base64 -d</code>."},{k:"ans",v:"owen:pier-seven",html:"Name and password together. Which part is the password?"}],hints:["Filter <code>http.authorization</code>, and open Hypertext Transfer Protocol in the details.","The line is <code>Authorization: Basic b3dlbjpwaWVyLXNldmVu</code>. Decode it: <code>echo &#39;b3dlbjpwaWVyLXNldmVu&#39; | base64 -d</code>","The result is <code>owen:pier-seven</code>, so the password is <strong>pier-seven</strong>"],learnHtml:"Many printers, cameras and routers use the oldest login of the web. The browser sends name and password with every single request, written in Base64. It only looks secret.",answer:{v:"pier-seven"},titleHtml:"Owen opens the page of the printer. His browser sends name and password in the line <strong>Authorization: Basic</strong>. What is his password?",detailHtml:"It is written in Base64. Look at the details of the packet, or decode it with <code>base64 -d</code>"},{id:"ftp",title:"Martin (10.20.4.43) uses FTP. Follow the connection to port 21. Which file does he **download**?",type:"answer_submitted",prompt:"Name of the file",accept:["berths-week49.csv"],see:{t:"What lies open",id:"s-what-lies-open"},near:[{k:"ans",v:"photos-mole.zip",html:"That one he uploads, with STOR. Look for RETR."}],hints:["Filter <code>ftp</code>, choose a line, and follow the stream.","RETR (retrieve) is a download, STOR (store) an upload.","He downloads <strong>berths-week49.csv</strong>"],learnHtml:"FTP uses one connection for the commands, and a new one for every file. The commands tell you what to look for.",answer:{v:"berths-week49.csv"},titleHtml:"Martin (10.20.4.43) uses FTP. Follow the connection to port 21. Which file does he <strong>download</strong>?"},{id:"save",title:"Get this file out of the recording. Save its content as `/home/learner/berths-week49.csv`",detail:"Follow the data connection and save it as Raw, or use File > Export Objects > FTP-DATA",type:"simulated_state",condition:"has(/home/learner/berths-week49.csv, /^berth,ship,arrival\\r?\\n1,Curlew/)",see:{t:"Export objects",id:"s-export-objects"},near:[{k:"if",cond:"exists(/home/learner/berths-week49.csv)",html:"The file is there, but its content is not right. Save it once more from the list FTP-DATA, or as Raw."},{k:"if",cond:"pk.exported ~ /berths-week49/",html:"Save it with the path <code>/home/learner/berths-week49.csv</code>."}],hints:["File &gt; Export Objects &gt; FTP-DATA. Choose berths-week49.csv, then Save.","The name in your home folder must be <code>/home/learner/berths-week49.csv</code>.","The other way: filter <code>ftp-data</code>, follow the stream, Show data as Raw, Save as."],learnHtml:"The file went through its own connection, without any decoration. So its content is the whole stream. The viewer has a list for this protocol, too.",answer:{steps:["The other way: filter <code>ftp-data</code>, follow the stream, Show data as Raw, Save as."]},titleHtml:"Get this file out of the recording. Save its content as <code>/home/learner/berths-week49.csv</code>",detailHtml:"Follow the data connection and save it as Raw, or use File &gt; Export Objects &gt; FTP-DATA"},{id:"list",title:"Open the list of all files that were sent over HTTP: **File > Export Objects > HTTP**",type:"simulated_state",condition:"pk.objects == http || typed(/tshark .*--export-objects[ =]http/)",see:{t:"Export objects",id:"s-export-objects"},near:[{k:"if",cond:"pk.objects == ftp-data",html:"That is the list for FTP. Now the same menu with HTTP."}],hints:["Menu File, Export Objects, HTTP.","The command line can do it, too, see the last task."],learnHtml:"The viewer has put together every page, every picture and every form of this quarter of an hour. It takes one click, for you and for everybody else who listens.",answer:{steps:["The command line can do it, too, see the last task."]},titleHtml:"Open the list of all files that were sent over HTTP: <strong>File &gt; Export Objects &gt; HTTP</strong>"},{id:"size",title:"How many bytes does the file `tide-table-december.pdf` have?",type:"answer_submitted",prompt:"Number",accept:["766","766 bytes"],see:{t:"Export objects",id:"s-export-objects"},near:[{k:"ans",v:"8816",html:"That is the picture harbour.png."}],hints:["The column Size, in the line with tide-table-december.pdf.","<strong>766</strong> bytes"],learnHtml:"The size helps to recognise a file, and to see if it is complete. If the server announced more bytes than the list shows, a part is missing in the recording.",answer:{v:"766"},titleHtml:"How many bytes does the file <code>tide-table-december.pdf</code> have?"},{id:"picture",title:"Save the picture `harbour.png` in your home folder",type:"simulated_state",condition:"has(/home/learner/harbour.png, /^.PNG/) || has(/home/learner/objects/harbour.png, /^.PNG/)",see:{t:"Export objects",id:"s-export-objects"},near:[{k:"if",cond:"pk.objects == http && !pk.exported",html:"Click the line with harbour.png, then the button Save."}],hints:["In the list HTTP, click the line harbour.png.","Then Save, and leave the name as it is: <code>/home/learner/harbour.png</code>"],learnHtml:"Choose, save, done. In the viewer you can also look at it with Preview, without writing it to the disk.",answer:{steps:["Then Save, and leave the name as it is: <code>/home/learner/harbour.png</code>"]},titleHtml:"Save the picture <code>harbour.png</code> in your home folder"},{id:"hash",title:"Tyler downloaded a program, and the server published the hashes of its files in `/srv/captures/hashes.txt`. Save all objects, and compare. Which file is **not** the one from the server?",type:"answer_submitted",prompt:"Name of the file",accept:["crane-tool.zip"],see:{t:"Checking with a hash",id:"s-checking-with-a-hash"},near:[{k:"ans",v:"harbour.png",html:"Its hash begins with d77e in both lists. Compare the others."},{k:"ans",v:"rates-2027.csv",html:"Its hash begins with f040 in both lists. Compare the others."}],hints:["Save All writes the files into the folder <code>objects</code>. Then <code>sha256sum objects/*</code> in the terminal.","<code>cat /srv/captures/hashes.txt</code> shows the list of the server. Compare the first characters of each line.","Three fit. <strong>crane-tool.zip</strong> does not: it begins with 5a3c, the server says 9b0c."],learnHtml:"Somebody on the way could have replaced the program by another one, and neither the browser nor Tyler would have noticed. With the hashes from the server you can check it afterwards.",answer:{v:"crane-tool.zip"},titleHtml:"Tyler downloaded a program, and the server published the hashes of its files in <code>/srv/captures/hashes.txt</code>. Save all objects, and compare. Which file is <strong>not</strong> the one from the server?"},{id:"mail",title:"Martin sends a mail through mail01. To which address?",type:"answer_submitted",prompt:"Address",accept:["anna@freightpost.example"],see:{t:"Mail and attachments",id:"s-mail-and-attachments"},near:[{k:"ans",v:"martin@harbourline.lab",html:"That is the sender, MAIL FROM. The receiver stands behind RCPT TO."}],hints:["Filter <code>smtp</code>, and look for the line with RCPT TO.","RCPT is short for recipient, the receiver.",'<strong><a href="mailto:anna@freightpost.example" target="_blank" rel="noopener noreferrer">anna@freightpost.example</a></strong>'],learnHtml:"Mail servers talk to each other in short English lines. Without TLS, sender, receiver and every word lie open.",answer:{v:"anna@freightpost.example"},titleHtml:"Martin sends a mail through mail01. To which address?"},{id:"attachment",title:"The mail has an attachment. Follow the stream, copy the block of letters and decode it. What is the **word of the day** for the gate?",type:"answer_submitted",prompt:"Word",accept:["lantern"],see:{t:"Mail and attachments",id:"s-mail-and-attachments"},near:[{k:"ans",v:"friday",html:"That is the name of the file. Decode its content."},{k:"ans",v:"2.14",html:"That is the room. The word stands in the second line."}],hints:["Follow the SMTP stream. Below <code>filename=&quot;friday.txt&quot;</code> there are two lines, which begin with TWVl and aGUg.","Put both together between quotes: <code>echo &#39;TWVl...&#39; | base64 -d</code>","The last line says: Word of the day for the gate: <strong>LANTERN</strong>"],learnHtml:"Attachments are Base64, because old mail servers could only carry letters. The block stands between an empty line and the next boundary.",answer:{v:"lantern"},titleHtml:"The mail has an attachment. Follow the stream, copy the block of letters and decode it. What is the <strong>word of the day</strong> for the gate?"},{id:"side",title:"Tyler and Owen use a small chat on port 4000. Follow it, and show **only the side of Owen** (10.20.4.46)",type:"simulated_state",condition:"pk.followside == 1 && pk.follow == 27",see:{t:"Follow a stream",id:"s-follow-a-stream"},near:[{k:"if",cond:"pk.follow == 27 && !pk.followside",html:"The conversation is open. Now choose the direction in the first field on top."},{k:"if",cond:"pk.follow == 27 && pk.followside == 0",html:"That is Tyler&#39;s side. Owen has the address 10.20.4.46."},{k:"if",cond:"pk.follow && pk.follow != 27",html:"That is another conversation. Close it, and filter <code>tcp.port == 4000</code>."}],hints:["Filter <code>tcp.port == 4000</code>, choose a line, Follow, TCP Stream.","The first field on top is the direction. Choose the one that begins with 10.20.4.46.","<code>yes, until four</code> and <code>will do</code> are left."],learnHtml:"In long conversations it helps to read only one side. For saving a file it is a must, because otherwise the questions of the other side get into the file.",answer:{steps:["<code>yes, until four</code> and <code>will do</code> are left."]},titleHtml:"Tyler and Owen use a small chat on port 4000. Follow it, and show <strong>only the side of Owen</strong> (10.20.4.46)"},{id:"out",title:"You have seen this conversation. Take it out of the list with **Filter Out This Stream**, and go on with the rest",type:"simulated_state",condition:"pk.filter ~ /^!\\(tcp\\.stream (eq|==) \\d+\\)|tcp\\.stream != \\d+/",see:{t:"Follow a stream",id:"s-follow-a-stream"},near:[{k:"if",cond:"pk.filter ~ /^tcp\\.stream eq/",html:"Now the list shows only this conversation. You want the opposite: open it again, and click Filter Out This Stream."}],hints:["The button is at the bottom of the window with the stream.","The filter line then contains <code>!(tcp.stream eq 27)</code>."],learnHtml:"This is a way to work through an unknown recording: look at a conversation, decide that it is harmless, take it out. What remains gets smaller and smaller.",answer:{steps:["The filter line then contains <code>!(tcp.stream eq 27)</code>."]},titleHtml:"You have seen this conversation. Take it out of the list with <strong>Filter Out This Stream</strong>, and go on with the rest"},{id:"shell",title:"The same on the command line: save all HTTP objects of the recording into the folder `~/evidence` with **tshark**",type:"simulated_state",condition:"exists(/home/learner/evidence/harbour.png) && typed(/tshark .*--export-objects[ =]http,/)",see:{t:"Export objects",id:"s-export-objects"},near:[{k:"cmd",re:"--export-objects http *$",fl:"",html:"The folder is missing, right after a comma: <code>http,evidence</code>"},{k:"cmd",re:"--export-objects evidence",fl:"",html:"First the protocol, then the folder: <code>http,evidence</code>"}],hints:["The option is <code>--export-objects</code>, followed by the protocol, a comma and the folder.","<code>tshark -r /srv/captures/thursday.pcap -q --export-objects http,evidence</code>"],learnHtml:"On a server without windows, or for a hundred recordings, the command line is the better way.",answer:{cmds:["tshark -r /srv/captures/thursday.pcap -q --export-objects http,evidence","ls evidence"]},titleHtml:"The same on the command line: save all HTTP objects of the recording into the folder <code>~/evidence</code> with <strong>tshark</strong>"}],flags:[],quiz:[{id:"q1",prompt:"What does Follow TCP Stream do?",options:["It shows the way of the packets through the routers","It joins the content of all segments of one connection, in the right order","It records new packets of this connection","It repeats the whole connection with the server, and shows its new answer once more"],correct:1,explanation:"Repeated segments are counted only once, and gaps are noticed. So you read what the programs have read.",promptHtml:"What does Follow TCP Stream do?",optionsHtml:["It shows the way of the packets through the routers","It joins the content of all segments of one connection, in the right order","It records new packets of this connection","It repeats the whole connection with the server, and shows its new answer once more"],explHtml:"Repeated segments are counted only once, and gaps are noticed. So you read what the programs have read."},{id:"q2",prompt:"Base64 looks like an encryption. Why is it none?",options:["It works only for pictures","Because it is no longer allowed by law","The key is too short","Everybody can turn it round, there is no key"],correct:3,explanation:"It writes any bytes with 64 harmless characters, so that mail and web can carry them. It hides nothing.",promptHtml:"Base64 looks like an encryption. Why is it none?",optionsHtml:["It works only for pictures","Because it is no longer allowed by law","The key is too short","Everybody can turn it round, there is no key"],explHtml:"It writes any bytes with 64 harmless characters, so that mail and web can carry them. It hides nothing."},{id:"q3",prompt:"An exported file has another hash than on the server. What do you know?",options:["That the server was hacked last week","That somebody attacked the computer of the user","That the export has failed, because hashes never fit after a recording","The bytes are different, not yet why"],correct:3,explanation:"It can be a newer version, an incomplete recording, or a change on the way. That is the next question, not the answer.",promptHtml:"An exported file has another hash than on the server. What do you know?",optionsHtml:["That the server was hacked last week","That somebody attacked the computer of the user","That the export has failed, because hashes never fit after a recording","The bytes are different, not yet why"],explHtml:"It can be a newer version, an incomplete recording, or a change on the way. That is the next question, not the answer."},{id:"q4",prompt:"Which measure protects Lily's password best?",options:["HTTPS for the intranet","A password that she changes every month","A filter that forbids recordings in the office","A longer password"],correct:0,explanation:"Over HTTP, the longest password is as readable as the shortest. TLS encrypts the way.",promptHtml:"Which measure protects Lily&#39;s password best?",optionsHtml:["HTTPS for the intranet","A password that she changes every month","A filter that forbids recordings in the office","A longer password"],explHtml:"Over HTTP, the longest password is as readable as the shortest. TLS encrypts the way."},{id:"q5",prompt:"You exported a program from a suspicious recording. What now?",options:["Start it, to see what it does","Delete it, and the recording, too","Send it to all colleagues as a warning","Hash it, and do not open it"],correct:3,explanation:"What was dangerous for the victim is dangerous for you. The hash is enough to look it up or to share it.",promptHtml:"You exported a program from a suspicious recording. What now?",optionsHtml:["Start it, to see what it does","Delete it, and the recording, too","Send it to all colleagues as a warning","Hash it, and do not open it"],explHtml:"What was dangerous for the victim is dangerous for you. The hash is enough to look it up or to share it."}],groups:[{title:"Passwords on the cable",checks:["login","basic"]},{title:"Files over FTP",checks:["ftp","save"]},{title:"Files over HTTP",checks:["list","size","picture","hash"]},{title:"Mail and chat",checks:["mail","attachment","side","out","shell"]}],walk:`<ol>
<li>Filter <code>http.request.method == &quot;POST&quot;</code>. Right-click, Follow, TCP Stream. The last red line</li>
<li>Filter <code>http.authorization</code>. The line in the details, or <code>base64 -d</code></li>
<li>Filter <code>ftp</code>, then Follow. RETR is a download, STOR an upload</li>
<li>File &gt; Export Objects &gt; FTP-DATA, choose the file, Save</li>
<li>File &gt; Export Objects &gt; HTTP</li>
<li>The column Size</li>
<li>Choose the line, Save</li>
<li>Save All, then <code>sha256sum objects/*</code>, and compare with <code>cat /srv/captures/hashes.txt</code></li>
<li>Filter <code>smtp</code>, the line with RCPT TO</li>
<li>Follow the stream, copy the two lines that begin with TWVl, and decode them</li>
<li>Filter <code>tcp.port == 4000</code>, Follow, and choose the other direction</li>
<li>The button Filter Out This Stream</li>
<li><code>tshark -r /srv/captures/thursday.pcap -q --export-objects http,evidence</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To put a conversation together again from its packets</li>
<li>To read one side alone, and to save it</li>
<li>To export files from HTTP and FTP, and to check them</li>
<li>What passwords and attachments look like without encryption</li>
</ul>
<h2 id="s-follow-a-stream">Follow a stream</h2>
<p>A web page, a mail or a file is cut into pieces of at most 1460 bytes. In between there are confirmations, and packets of other people. <strong>Follow</strong> collects the segments of one connection, puts them in order, leaves out repetitions, and shows only the content.</p>
<p>Choose any packet of the connection, right-click it, <strong>Follow &gt; TCP Stream</strong>. The side that opened the connection is red, the other side is blue. On top you choose:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Control</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td>Direction</td>
<td>The entire conversation, or only one side</td>
</tr>
<tr>
<td>Show data as</td>
<td><strong>ASCII</strong> for text, <strong>Hex Dump</strong> for a look at the bytes, <strong>Raw</strong> for saving</td>
</tr>
<tr>
<td>Stream</td>
<td>The number of the connection. With the next number you go to the next conversation</td>
</tr>
<tr>
<td>Find</td>
<td>Searches in the text</td>
</tr>
<tr>
<td>Filter Out This Stream</td>
<td>Closes the window and hides this conversation, so that the rest becomes smaller</td>
</tr>
<tr>
<td>Save as</td>
<td>Writes what is shown into a file</td>
</tr>
</tbody></table></div>
<p>In the background, the viewer sets the filter <code>tcp.stream eq 27</code>. The numbers are given by the viewer, in the order in which connections appear. UDP has streams, too.</p>
<p>If you want a file and not a text, choose <strong>Raw</strong> before you save, and only the direction of the sender. ASCII replaces everything that is not a letter by dots, and the file is broken.</p>
<h2 id="s-export-objects">Export objects</h2>
<p>For HTTP you do not have to do this by hand. <strong>File &gt; Export Objects &gt; HTTP</strong> lists every page, picture and file of all connections, with the number of the packet, the server, the type, the size and the name. A click goes to the packet, <strong>Save</strong> writes one file, <strong>Save All</strong> writes all of them to a folder.</p>
<p>FTP and SMB have lists, too. Mind that the list contains what was sent <strong>up</strong> as well: forms and uploads.</p>
<p>On the command line:</p>
<pre><code>tshark -r thursday.pcap -q --export-objects http,evidence
</code></pre>
<p>What you can export, a stranger who listens can export, too.</p>
<p><strong>Be careful with exported files.</strong> If a recording contains malware, the export writes real malware to your disk. Do not open it. Look with <code>file</code> what it is, calculate its hash, and leave everything else to an isolated computer.</p>
<h2 id="s-checking-with-a-hash">Checking with a hash</h2>
<p><code>sha256sum</code> calculates a fingerprint of a file. If the server publishes the fingerprints of its files, you can compare. The same hash means the same content, bit by bit. Another hash means only: <strong>something is different</strong>. An update, an incomplete recording, or somebody who changed the file on its way. Over HTTP the last one is possible without leaving a trace.</p>
<h2 id="s-what-lies-open">What lies open</h2>
<p>These protocols send everything as readable text:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Protocol</th>
<th>Where you see it</th>
</tr>
</thead>
<tbody><tr>
<td>HTTP form</td>
<td>In the content of the <code>POST</code>: <code>user=lily&amp;password=...</code></td>
</tr>
<tr>
<td>HTTP Basic</td>
<td>In the line <code>Authorization: Basic b3dlbjpw...</code>. It is <code>name:password</code> in Base64</td>
</tr>
<tr>
<td>FTP</td>
<td><code>USER martin</code>, <code>PASS ...</code>, and the file itself in a second connection</td>
</tr>
<tr>
<td>Telnet</td>
<td>Every key that is pressed</td>
</tr>
<tr>
<td>SMTP, POP3, IMAP without TLS</td>
<td>Names, passwords, and the whole mail</td>
</tr>
</tbody></table></div>
<p><strong>Base64</strong> is an alphabet, not an encryption. It writes any bytes with 64 harmless characters. Anybody can turn it round:</p>
<pre><code>echo &#39;b3dlbjpwaWVyLXNldmVu&#39; | base64 -d
</code></pre>
<p>In the viewer: right-click a field, <strong>Show Packet Bytes</strong>, Decode as Base64. For HTTP Basic it shows the result in the details already.</p>
<p>The protection is always the same: encrypt the way. HTTPS in place of HTTP, SFTP or FTPS in place of FTP, SSH in place of telnet, mail with TLS. How the encrypted ones look in a recording is the subject of the next lab.</p>
<h2 id="s-mail-and-attachments">Mail and attachments</h2>
<p>An SMTP connection is a conversation of short lines, see module 11. After <code>DATA</code> comes the mail with its header, exactly as it was typed. Attachments are <strong>MIME parts</strong>, separated by a line that is called boundary:</p>
<pre><code>Content-Type: text/plain; name=&quot;friday.txt&quot;
Content-Transfer-Encoding: base64

TWVldGluZyBvbiBGcmlkYXks...
</code></pre>
<p>Copy the block between the empty line and the next boundary into a file, or put it between quotes after <code>echo</code>, and decode it with <code>base64 -d</code>. With a picture or a PDF it works in the same way, if you write the result into a file.</p>
<h2 id="s-findings-in-a-report">Findings in a report</h2>
<p>Do not write the password into the report. Write that it was readable, in which protocol, and whose account it is, and tell the owner to change it today. Passwords that you have seen are burnt, even if you are the good one.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html" target="_blank" rel="noopener noreferrer">Wireshark User&#39;s Guide: Following protocol streams</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChIOExportSection.html" target="_blank" rel="noopener noreferrer">Exporting objects</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7617" target="_blank" rel="noopener noreferrer">RFC 7617: The Basic HTTP authentication scheme</a></li>
<li><a href="https://cwe.mitre.org/data/definitions/319.html" target="_blank" rel="noopener noreferrer">CWE-319: Cleartext transmission of sensitive information</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"09-reading-tls",title:"Encrypted, and still telling: reading TLS",summary:"Most traffic is encrypted today. You cannot read the content, but you can see names, versions, certificates and the fingerprint of the program. And with the keys of your own browser you can open your own connections.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["tls","sni","certificates","ja3","ja4","key log","sslkeylogfile"],objectives:["Say what stays visible in TLS 1.2 and 1.3","Find names, versions and certificates in a recording","Compare programs by their JA4 fingerprint","Open your own connections with a key log"],standards:{mitre_attack:["T1071.001","T1573.002"],nist:["SP 800-52"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Nothing to see?",body:"Paige: you showed us how open the old protocols are. Now nearly everything uses TLS. Does a recording help us at all then? Look at twenty minutes of Friday, and tell me what you can still find out.",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`friday.pcap   Friday 4 December 2026, 10:00 to 10:20 (UTC), mirror port of sw1

10.20.4.20 web01      10.20.4.21 pc1 (you)   10.20.4.60 printer
10.20.4.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen

At 10:09 you asked for the tides with curl yourself. The variable SSLKEYLOGFILE was set,
so curl wrote the keys of this connection into the file keys.log in your home folder.
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/friday.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/friday.pcap",scene:"encrypted",at:"2026-12-04T10:00:00Z",keylog:"/home/learner/keys.log"}]}},checks:[{id:"hello",title:"Every TLS connection begins with a **Client Hello**. How many of them are in the recording?",detail:"The field is `tls.handshake.type`, and a Client Hello has the number 1",type:"answer_submitted",prompt:"Number",accept:["23"],see:{t:"The handshake in a recording",id:"s-the-handshake-in-a-recording"},near:[{k:"ans",v:"22",html:"Is there another condition in your filter line?"},{k:"if",cond:"pk.filter == tls",html:"That shows everything of TLS. Only the first messages: <code>tls.handshake.type == 1</code>."}],hints:["Type the filter <code>tls.handshake.type == 1</code>.","The status line counts them.","There are <strong>23</strong>"],learnHtml:"The first message of a TLS connection must be readable, because both sides do not have a common key yet. Count these messages, and you know the number of connections.",answer:{v:"23"},titleHtml:"Every TLS connection begins with a <strong>Client Hello</strong>. How many of them are in the recording?",detailHtml:"The field is <code>tls.handshake.type</code>, and a Client Hello has the number 1"},{id:"sni",title:"The Client Hello names the website in plain text (SNI). Which website did Paige (10.20.4.42) visit **twice**?",type:"answer_submitted",prompt:"Name",accept:["news.harbourtimes.example"],see:{t:"What stays visible",id:"s-what-stays-visible"},near:[{k:"ans",v:"booking.pilotage.example",html:"That is Martin, 10.20.4.43. Look at 10.20.4.42."},{k:"ans",v:"tiles.seamaps.example",html:"She was there once. Which name appears two times?"}],hints:["Add her address: <code>tls.handshake.type == 1 &amp;&amp; ip.src == 10.20.4.42</code>","Compare the names behind SNI.","<strong>news.harbourtimes.example</strong> appears twice."],learnHtml:"You cannot see which articles Paige has read. But the name of the newspaper stands in plain text in the first message. For many questions that is enough, and for privacy it matters.",answer:{v:"news.harbourtimes.example"},titleHtml:"The Client Hello names the website in plain text (SNI). Which website did Paige (10.20.4.42) visit <strong>twice</strong>?"},{id:"old",title:"One device still speaks **TLS 1.0**, which nobody should use any more. In the Server Hello, `tls.handshake.version` is 0x0301. Which address of ours is the client?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.60","printer","the printer"],see:{t:"The handshake in a recording",id:"s-the-handshake-in-a-recording"},near:[{k:"ans",v:"10.20.4.20",html:"That is web01, the server, which still accepts it. Who is the client?"},{k:"if",cond:"pk.filter ~ /tls\\.record\\.version/",html:"The outer version is no help, nearly everybody writes 1.0 there in the first message. Use <code>tls.handshake.version</code> in the Server Hello."}],hints:["The server decides about the version, so look at the Server Hello: type 2.","<code>tls.handshake.type == 2 &amp;&amp; tls.handshake.version == 0x0301</code>","The answer goes to <strong>10.20.4.60</strong>, the printer."],learnHtml:"TLS 1.0 is from 1999. It has known weaknesses, and browsers have refused it for years. Old devices in a corner do not know that. Nobody updates them, and nobody looks.",answer:{v:"10.20.4.60"},titleHtml:"One device still speaks <strong>TLS 1.0</strong>, which nobody should use any more. In the Server Hello, <code>tls.handshake.version</code> is 0x0301. Which address of ours is the client?"},{id:"modern",title:"How many connections use **TLS 1.3**? The real version stands in the extension supported_versions of the Server Hello: `tls.handshake.extensions.supported_version == 0x0304`",type:"answer_submitted",prompt:"Number",accept:["13"],see:{t:"The handshake in a recording",id:"s-the-handshake-in-a-recording"},near:[{k:"ans",v:"35",html:"These are Client Hellos, too. They only say what they could do. Add <code>tls.handshake.type == 2</code>."},{k:"ans",v:"22",html:"These have version 1.2 in the old field. The truth stands in the extension."}],hints:["Two conditions: a Server Hello, and the extension with 0x0304.","<code>tls.handshake.type == 2 &amp;&amp; tls.handshake.extensions.supported_version == 0x0304</code>","<strong>13</strong> connections"],learnHtml:"TLS 1.3 disguises itself as 1.2, so that old boxes on the way let it pass. Whoever looks only at the field Version gets a wrong answer.",answer:{v:"13"},titleHtml:"How many connections use <strong>TLS 1.3</strong>? The real version stands in the extension supported_versions of the Server Hello: <code>tls.handshake.extensions.supported_version == 0x0304</code>"},{id:"issuer",title:"With TLS 1.2, the certificate can be read. Martin visits booking.pilotage.example (198.51.100.40). Who has **issued** the certificate of this website? Give the common name",type:"answer_submitted",prompt:"Name",accept:["Harbour Trust CA 3"],see:{t:"Certificates",id:"s-certificates"},near:[{k:"ans",v:"Harbour Trust Services",html:"That is the organisation. The common name (commonName) stands beside it."},{k:"ans",v:"booking.pilotage.example",html:"That is the subject, for whom it was made. Look at the issuer."}],hints:["<code>tls.handshake.certificate &amp;&amp; ip.src == 198.51.100.40</code>, and open Transport Layer Security down to Certificates.","Open the first certificate, then issuer. The common name stands behind id-at-commonName.","<strong>Harbour Trust CA 3</strong>"],learnHtml:"Up to TLS 1.2, the server shows its passport to everybody on the way. In it you find for whom it is, who has signed it, and until when it is valid.",answer:{v:"Harbour Trust CA 3"},titleHtml:"With TLS 1.2, the certificate can be read. Martin visits booking.pilotage.example (198.51.100.40). Who has <strong>issued</strong> the certificate of this website? Give the common name"},{id:"until",title:"Until which day is this certificate valid?",type:"answer_submitted",prompt:"Date, like 2027-01-31",accept:["2027-04-01","1 April 2027","/^2027-04-01/"],see:{t:"Certificates",id:"s-certificates"},near:[{k:"ans",v:"2026-10-01",html:"That is the first day. Look at notAfter."},{k:"ans",v:"2034-01-10",html:"That is the second certificate, the one of the authority. Open the first one."}],hints:["In the same certificate, open the line <strong>validity</strong>.","notBefore is the first day, notAfter the last.","It ends on <strong>2027-04-01</strong>"],learnHtml:"Expired certificates are one of the most common reasons for &quot;the website does not work&quot;. In a recording you can check this without visiting the page.",answer:{v:"2027-04-01"},titleHtml:"Until which day is this certificate valid?"},{id:"self",title:"Another server shows a certificate for `localhost`, which it has issued itself. Which address **outside** is it?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.199"],see:{t:"Certificates",id:"s-certificates"},near:[{k:"ans",v:"10.20.4.45",html:"That is the client. The certificate comes from the other side."},{k:"ans",v:"10.20.4.20",html:"web01 has a certificate of the authority. Look for the name localhost."}],hints:["Search in the texts of all certificates: <code>x509sat.uTF8String == &quot;localhost&quot;</code>","The certificate comes from the server, so look at the column Source.","<strong>203.0.113.199</strong>"],learnHtml:"A passport that somebody has signed himself. On a test server at home nobody cares. On a machine in the internet that our computers visit every few minutes, it is strange.",answer:{v:"203.0.113.199"},titleHtml:"Another server shows a certificate for <code>localhost</code>, which it has issued itself. Which address <strong>outside</strong> is it?"},{id:"nosni",title:"Browsers always send the name of the website. Which **two** of our computers open connections to this server without any name? Tyler's is one. Which is the other?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.46","owen"],see:{t:"What stays visible",id:"s-what-stays-visible"},near:[{k:"ans",v:"10.20.4.45",html:"That is Tyler, the one who was named. Which is the other?"},{k:"ans",v:"10.20.4.60",html:"The old printer sends no name either, but it talks to web01."}],hints:["Client Hellos without the field: <code>tls.handshake.type == 1 &amp;&amp; !tls.handshake.extensions_server_name</code>","Look at the column Source in the lines to 203.0.113.199.","10.20.4.45 is Tyler, and <strong>10.20.4.46</strong> is Owen."],learnHtml:"A browser knows the name, because you typed it. A program that goes straight to an address without a name does not behave like a browser. Combined with the odd certificate, this is worth a closer look.",answer:{v:"10.20.4.46"},titleHtml:"Browsers always send the name of the website. Which <strong>two</strong> of our computers open connections to this server without any name? Tyler&#39;s is one. Which is the other?"},{id:"ja4",title:"Look at the fingerprint **JA4** of these Client Hellos, at the end of the handshake in the details. What is it?",type:"answer_submitted",prompt:"JA4",accept:["t13i130800_f57a46bbacb6_97f8aa674fd9"],see:{t:"JA3 and JA4",id:"s-ja3-and-ja4"},near:[{k:"ans",v:"t13d1514h2_8daaf6152771_bc9a4605e104",html:"That is the browser of the office. Choose a Client Hello to 203.0.113.199."},{k:"ans",v:"d9bd947817af5d87616eb4ccab985e5a",html:"That is the older JA3. The line above it begins with JA4."}],hints:["Choose a Client Hello to 203.0.113.199, and open Transport Layer Security down to the Handshake Protocol.","The last lines are in square brackets, because the viewer has calculated them. One begins with JA4.","<strong>t13i130800_f57a46bbacb6_97f8aa674fd9</strong>"],learnHtml:"You cannot read what this program says. But you can describe how it says hello, and this description is the same on every computer.",answer:{v:"t13i130800_f57a46bbacb6_97f8aa674fd9"},titleHtml:"Look at the fingerprint <strong>JA4</strong> of these Client Hellos, at the end of the handshake in the details. What is it?"},{id:"hunt",title:"Turn it round: hunt for this fingerprint in the whole recording. How many connections has this program opened?",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"JA3 and JA4",id:"s-ja3-and-ja4"},near:[{k:"ans",v:"4",html:"These are Tyler&#39;s. Search the whole recording, without an address."}],hints:["Right-click the JA4 line, Apply as Filter, Selected.","Or type <code>tls.handshake.ja4 == &quot;t13i130800_f57a46bbacb6_97f8aa674fd9&quot;</code>.","<strong>7</strong> connections, from two computers, in a rhythm of five minutes. The later labs come back to this."],learnHtml:"Tomorrow the server may have another address. The program will still say hello in the same way. So you search for the fingerprint, not for the address.",answer:{v:"7"},titleHtml:"Turn it round: hunt for this fingerprint in the whole recording. How many connections has this program opened?"},{id:"keys",title:"Now your own connection. Give the viewer the key log `/home/learner/keys.log`: **Edit > Preferences > Protocols: TLS**",type:"simulated_state",condition:"pk.decrypted && pk.keylog == /home/learner/keys.log",see:{t:"The key log",id:"s-the-key-log"},near:[{k:"if",cond:"pk.keylog && !pk.decrypted",html:"No connection could be opened. Is it the file <code>/home/learner/keys.log</code>?"},{k:"if",cond:"typed(/keylog/) && !pk.keylog",html:"That was the command line, and it comes later. Now the viewer: Edit &gt; Preferences."}],hints:["Edit &gt; Preferences, then Protocols: TLS on the left.","The button below the field already offers the file <code>/home/learner/keys.log</code>. Click it, then OK.","In the list, some lines have HTTP in the column Protocol now."],learnHtml:"curl has written down the keys of one connection for you. The viewer finds the right one by the random number in the Client Hello, and opens the packets.",answer:{steps:["In the list, some lines have HTTP in the column Protocol now."]},titleHtml:"Now your own connection. Give the viewer the key log <code>/home/learner/keys.log</code>: <strong>Edit &gt; Preferences &gt; Protocols: TLS</strong>"},{id:"read",title:"Filter for `http` and read what you sent yourself. Which `X-Api-Key` was in the request?",type:"answer_submitted",prompt:"Key",accept:["hl-4471-blue-buoy"],see:{t:"The key log",id:"s-the-key-log"},near:[{k:"ans",v:"curl/8.5.0",html:"That is the name of the program, User-Agent. Look one line below Accept."},{k:"if",cond:"pk.filter == http && !pk.decrypted",html:"Without the key log there is no HTTP here. First Edit &gt; Preferences, Protocols: TLS."}],hints:["Filter <code>http</code>, and choose the line with GET.","Open Hypertext Transfer Protocol, or right-click, Follow, TLS Stream.","<code>X-Api-Key:</code> <strong>hl-4471-blue-buoy</strong>"],learnHtml:"Now you see what TLS had protected. The key in this request would be a present for an attacker. Over HTTP, everybody on the way would have had it.",answer:{v:"hl-4471-blue-buoy"},titleHtml:"Filter for <code>http</code> and read what you sent yourself. Which <code>X-Api-Key</code> was in the request?"},{id:"shell",title:"Do the same with **tshark**: the option is `-o tls.keylog_file:keys.log`. Print only the field `http.request.full_uri` of your request",type:"simulated_state",condition:"typed(/tshark .*tls\\.keylog_file:.*full_uri/) && printed(/quayweather\\.example\\/api\\/tides/)",see:{t:"The key log",id:"s-the-key-log"},near:[{k:"cmd",re:"tshark (?!.*keylog).*http",fl:"",html:"Without the keys it finds nothing. Add <code>-o tls.keylog_file:keys.log</code>."},{k:"cmd",re:"keylog_file=",fl:"",html:"Between name and value stands a colon, not an equals sign."}],hints:["<code>-o</code> sets a preference: name, colon, value. <code>-T fields -e</code> prints a field.","<code>tshark -r /srv/captures/friday.pcap -o tls.keylog_file:keys.log -Y http.request -T fields -e http.request.full_uri</code>"],learnHtml:"The same preference exists on the command line. With it you can filter, follow and export decrypted content in scripts.",answer:{cmds:["tshark -r /srv/captures/friday.pcap -o tls.keylog_file:keys.log -Y http.request -T fields -e http.request.full_uri"]},titleHtml:"Do the same with <strong>tshark</strong>: the option is <code>-o tls.keylog_file:keys.log</code>. Print only the field <code>http.request.full_uri</code> of your request"}],flags:[],quiz:[{id:"q1",prompt:"What can somebody on the way still see of a visit over HTTPS with TLS 1.3?",options:["The pages, but not the passwords","The address of the server, usually its name, the time and the amount","Nothing at all","Everything, if the recording is long enough and the computer is fast"],correct:1,explanation:"Addresses are needed for the delivery, and the name stands in the Client Hello. Pages, forms and cookies are encrypted.",promptHtml:"What can somebody on the way still see of a visit over HTTPS with TLS 1.3?",optionsHtml:["The pages, but not the passwords","The address of the server, usually its name, the time and the amount","Nothing at all","Everything, if the recording is long enough and the computer is fast"],explHtml:"Addresses are needed for the delivery, and the name stands in the Client Hello. Pages, forms and cookies are encrypted."},{id:"q2",prompt:"Why do you see no certificate in a TLS 1.3 connection?",options:["It is sent encrypted","TLS 1.3 works without certificates","The certificate is part of the DNS answer","It is sent only at the first visit of the day"],correct:0,explanation:"After the Server Hello, both sides have keys, and everything after it is encrypted, the certificate included.",promptHtml:"Why do you see no certificate in a TLS 1.3 connection?",optionsHtml:["It is sent encrypted","TLS 1.3 works without certificates","The certificate is part of the DNS answer","It is sent only at the first visit of the day"],explHtml:"After the Server Hello, both sides have keys, and everything after it is encrypted, the certificate included."},{id:"q3",prompt:"What does a JA4 fingerprint describe?",options:["The way in which a program says hello","The certificate of the server","The user of the computer","The content of the encrypted data, in a short form"],correct:0,explanation:"Versions, ciphers and extensions, in a short form. The same program makes the same fingerprint, on every computer and for every server.",promptHtml:"What does a JA4 fingerprint describe?",optionsHtml:["The way in which a program says hello","The certificate of the server","The user of the computer","The content of the encrypted data, in a short form"],explHtml:"Versions, ciphers and extensions, in a short form. The same program makes the same fingerprint, on every computer and for every server."},{id:"q4",prompt:"The fingerprint fits a known malicious program. Is that a proof?",options:["Yes, fingerprints are unique worldwide","Yes, if it appears at least three times on the same day","No, fingerprints are chosen by chance","No, but a good reason to look closer"],correct:3,explanation:"Programs with the same library look the same, and attackers imitate browsers. Combine it with the address, the certificate and the rhythm.",promptHtml:"The fingerprint fits a known malicious program. Is that a proof?",optionsHtml:["Yes, fingerprints are unique worldwide","Yes, if it appears at least three times on the same day","No, fingerprints are chosen by chance","No, but a good reason to look closer"],explHtml:"Programs with the same library look the same, and attackers imitate browsers. Combine it with the address, the certificate and the rhythm."},{id:"q5",prompt:"Where do the keys in a key log come from?",options:["The program at one end wrote them down itself","From the provider of the internet connection","From the private key in the certificate of the server","They are calculated from the recording"],correct:0,explanation:"That is why it works only for your own programs. Without the help of one end, TLS 1.3 stays closed.",promptHtml:"Where do the keys in a key log come from?",optionsHtml:["The program at one end wrote them down itself","From the provider of the internet connection","From the private key in the certificate of the server","They are calculated from the recording"],explHtml:"That is why it works only for your own programs. Without the help of one end, TLS 1.3 stays closed."}],groups:[{title:"Names and versions",checks:["hello","sni","old","modern"]},{title:"Certificates",checks:["issuer","until","self"]},{title:"The fingerprint",checks:["nosni","ja4","hunt"]},{title:"Your own connection",checks:["keys","read","shell"]}],walk:`<ol>
<li>Filter <code>tls.handshake.type == 1</code></li>
<li>Add <code>&amp;&amp; ip.src == 10.20.4.42</code>, and read the names behind SNI</li>
<li><code>tls.handshake.type == 2 &amp;&amp; tls.handshake.version == 0x0301</code>. The Server Hello goes <strong>to</strong> the client</li>
<li><code>tls.handshake.type == 2 &amp;&amp; tls.handshake.extensions.supported_version == 0x0304</code></li>
<li><code>tls.handshake.certificate &amp;&amp; ip.src == 198.51.100.40</code>. Open Certificates, then issuer</li>
<li>In the same place: validity, notAfter</li>
<li><code>x509sat.uTF8String == &quot;localhost&quot;</code></li>
<li><code>tls.handshake.type == 1 &amp;&amp; !tls.handshake.extensions_server_name &amp;&amp; ip.dst == 203.0.113.199</code></li>
<li>In the details of such a packet, the last lines of the handshake: <code>[JA4: ...]</code></li>
<li>Right-click the line, Apply as Filter, Selected</li>
<li>Edit &gt; Preferences, Protocols: TLS, choose the file, OK</li>
<li>Filter <code>http</code>, right-click, Follow, TLS Stream</li>
<li><code>tshark -r /srv/captures/friday.pcap -o tls.keylog_file:keys.log -Y http.request -T fields -e http.request.full_uri</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What stays visible when the content is encrypted</li>
<li>To read names, versions and certificates</li>
<li>JA3 and JA4, the fingerprint of a program</li>
<li>To open your own connections with a key log</li>
</ul>
<p>How TLS works inside, with keys and certificates, is the subject of the module about cryptography. Here you look at it from the outside, as somebody who has a recording.</p>
<h2 id="s-what-stays-visible">What stays visible</h2>
<p>More than nine of ten web pages are loaded over HTTPS. An observer cannot read the pages, forms, cookies and passwords. But the envelope has to be readable, or nobody could deliver it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Visible</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Both IP addresses and ports</td>
<td>In every packet</td>
</tr>
<tr>
<td>Time, duration, number and size of the packets</td>
<td>In every packet</td>
</tr>
<tr>
<td>The question for the name</td>
<td>DNS, if it is not encrypted itself</td>
</tr>
<tr>
<td>The <strong>name of the website</strong></td>
<td>In the first message, the Client Hello, as <strong>SNI</strong> (Server Name Indication)</td>
</tr>
<tr>
<td>The version of TLS and the ciphers</td>
<td>In both Hello messages</td>
</tr>
<tr>
<td>The <strong>certificate</strong> of the server</td>
<td>Only up to TLS 1.2</td>
</tr>
<tr>
<td>A <strong>fingerprint</strong> of the program</td>
<td>Calculated from the Client Hello</td>
</tr>
</tbody></table></div>
<p>SNI is needed because one server often has a hundred websites. It must know which certificate to show, before the encryption begins. A newer extension, Encrypted Client Hello (ECH), hides this name, too. You will meet it more and more.</p>
<h2 id="s-the-handshake-in-a-recording">The handshake in a recording</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Client Hello (SNI=...)</code></td>
<td>&quot;I would like to talk to this website, and I know these versions and ciphers&quot;</td>
</tr>
<tr>
<td><code>Server Hello, Change Cipher Spec, Application Data</code></td>
<td>TLS 1.3: from here on everything is encrypted</td>
</tr>
<tr>
<td><code>Server Hello, Certificate, Server Key Exchange, ...</code></td>
<td>TLS 1.2: the certificate can be read</td>
</tr>
<tr>
<td><code>Application Data</code></td>
<td>The content, encrypted</td>
</tr>
<tr>
<td><code>Encrypted Alert</code></td>
<td>Usually the friendly goodbye</td>
</tr>
</tbody></table></div>
<p>Useful filters:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>tls.handshake.type == 1</code></td>
<td>All Client Hellos, one per connection</td>
</tr>
<tr>
<td><code>tls.handshake.extensions_server_name contains &quot;bank&quot;</code></td>
<td>Connections to names with this word</td>
</tr>
<tr>
<td><code>tls.handshake.type == 2</code></td>
<td>All Server Hellos</td>
</tr>
<tr>
<td><code>tls.handshake.certificate</code></td>
<td>Packets with a readable certificate</td>
</tr>
<tr>
<td><code>tls.alert_message</code></td>
<td>Alerts, for example when a client does not trust the certificate</td>
</tr>
</tbody></table></div>
<h3 id="s-which-version-is-it">Which version is it?</h3>
<p>The field <strong>Version</strong> in the Hello messages is misleading. TLS 1.3 writes &quot;TLS 1.2&quot; there, because old devices in the middle would otherwise throw the connection away. The truth stands in the extension <strong>supported_versions</strong>. The client lists what it knows, and the server names the one that is used: <code>0x0304</code> is TLS 1.3.</p>
<p>TLS 1.0 (<code>0x0301</code>) and 1.1 (<code>0x0302</code>) have been forbidden since 2021 (RFC 8996). If you find them, it is often an old printer, a camera or a forgotten server.</p>
<h2 id="s-certificates">Certificates</h2>
<p>In TLS 1.2, open <strong>Certificate</strong> in the details. Important are:</p>
<ul>
<li><strong>subject</strong> and the names: for whom is it?</li>
<li><strong>issuer</strong>: who has signed it?</li>
<li><strong>validity</strong>: from when to when?</li>
</ul>
<p>If subject and issuer are the same, the server has written its passport itself. It is <strong>self-signed</strong>. In your own network that can be harmless. On a server in the internet, together with the name <code>localhost</code> or an invented company, it is a warning sign, because many attack tools make such certificates by themselves.</p>
<h2 id="s-ja3-and-ja4">JA3 and JA4</h2>
<p>In the Client Hello, a program lists its versions, ciphers and extensions. Each program has its own habits: this browser offers 15 ciphers, that script library 13 others. If you write down these habits in a short form, you have a <strong>fingerprint of the program</strong>, not of the person and not of the computer.</p>
<p><strong>JA3</strong> (2017) is a hash of these lists in the order in which they are sent. Since 2023, browsers mix the order of the extensions on purpose, so JA3 changes all the time. <strong>JA4</strong> sorts the lists first, and is readable:</p>
<pre><code>t13d1514h2_8daaf6152771_bc9a4605e104
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>t</code></td>
<td>TLS over TCP. <code>q</code> is QUIC</td>
</tr>
<tr>
<td><code>13</code></td>
<td>The highest version offered is TLS 1.3</td>
</tr>
<tr>
<td><code>d</code></td>
<td>With the name of the website (domain). <code>i</code> is without</td>
</tr>
<tr>
<td><code>15</code>, <code>14</code></td>
<td>Number of ciphers and extensions</td>
</tr>
<tr>
<td><code>h2</code></td>
<td>The first protocol offered is HTTP/2. <code>00</code> is none</td>
</tr>
<tr>
<td>the two hashes</td>
<td>Ciphers, and extensions with signature algorithms</td>
</tr>
</tbody></table></div>
<p>What is it good for? If you know that one computer has a malicious program, take its JA4 and search the whole network for it. The address of the attacker may change every day, his program does not. Security teams share lists of such values.</p>
<p>But be fair: programs with the same library have the same fingerprint, and an attacker can imitate a browser. It is a hint that leads you to the right place.</p>
<h2 id="s-the-key-log">The key log</h2>
<p>You want to see what your own program sends? Then let the program help. Firefox, Chrome, curl and many others write the keys of each connection into a file, if the environment variable <strong>SSLKEYLOGFILE</strong> is set:</p>
<pre><code>export SSLKEYLOGFILE=~/keys.log
curl https://www.quayweather.example/api/tides
</code></pre>
<p>The file has lines like this one: a label, the random number from the Client Hello, and the secret:</p>
<pre><code>CLIENT_TRAFFIC_SECRET_0 48dffa45e94e... 9e710af5e2c7...
</code></pre>
<p>Tell the viewer where it is: <strong>Edit &gt; Preferences &gt; Protocols &gt; TLS &gt; (Pre)-Master-Secret log filename</strong>. Then lines with HTTP appear in the middle of the TLS packets, and <strong>Follow &gt; TLS Stream</strong> shows the text. On the command line it is <code>tshark -o tls.keylog_file:keys.log</code>.</p>
<p>This is not breaking the encryption. One end gives its keys away voluntarily. Connections of other people stay closed, because you do not have their keys. Even the private key of the server does not help with modern connections, that is called <strong>forward secrecy</strong>.</p>
<p>Treat a key log like a password list: whoever has the recording and the file can read everything. Delete it when you are done, and unset the variable.</p>
<blockquote>
<p>In this lab, only the connection with a key log is really encrypted with these keys. The content of all other connections is random bytes.</p>
</blockquote>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc8446" target="_blank" rel="noopener noreferrer">RFC 8446: TLS 1.3</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8996" target="_blank" rel="noopener noreferrer">RFC 8996: Deprecating TLS 1.0 and TLS 1.1</a></li>
<li><a href="https://github.com/FoxIO-LLC/ja4" target="_blank" rel="noopener noreferrer">JA4+ network fingerprinting, description and code</a></li>
<li><a href="https://wiki.wireshark.org/TLS" target="_blank" rel="noopener noreferrer">Wireshark Wiki: TLS and the key log</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"10-slow-network",title:"The network is slow. Is it?",summary:"Five people say the same sentence, and mean five different faults. Packets carry a clock. Read it, and you can tell a slow server from a bad cable, a long way and a full disk.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["latency","retransmission","window","tcp analysis","response time","troubleshooting"],objectives:["Tell the time of the network from the time of the server","Read retransmissions, zero windows and missing DNS answers","Calculate what a window allows over a long way","Give the fault to the right team with proof"],standards:{nist:["SP 800-86"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","report","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Five complaints",body:"Tyler: Mary, Paige, Lily, Owen and Martin all say that the network is slow. I have recorded twelve minutes on Monday afternoon. Before I buy a new switch: what is it really?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`monday.pcap   Monday 7 December 2026, 14:00 to 14:12 (UTC), mirror port of sw1

10.20.4.2 dns1   .3 dns2 (old)   .20 web01   .30 files01   .35 nas1 (old storage)

Mary   10.20.4.41  the list of berths in the intranet takes for ever
Paige  10.20.4.42  all downloads crawl, whatever I load
Martin 10.20.4.43  the sea charts come slowly, and my line is fast!
Lily   10.20.4.44  each new website needs an age, then it is quick
Owen   10.20.4.46  copying to nas1 stops again and again
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/monday.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/monday.pcap",scene:"slow",at:"2026-12-07T14:00:00Z"}]}},report:{title:"Five complaints, five causes",intro:"Tyler wants to know who has to do something. Give each complaint its cause.",fields:[{label:"Mary: the list of berths",options:["Her cable is damaged","The program on web01 needs three to five seconds to think","The way to web01 is too long","Her DNS server does not answer"],accept:["The program on web01 needs three to five seconds to think"],wrong:"The server confirmed the request in under a millisecond. What did it do until the answer?"},{label:"Lily: each new website",options:["The websites are overloaded","Her window is too small","The first DNS server in her settings does not answer","Packets to her get lost"],accept:["The first DNS server in her settings does not answer"],wrong:"What happens in the five seconds before the first connection to a new website?"},{label:"Paige: all downloads",options:["Packets get lost on the last piece of the way, at her cable, port or network card","files01 has a slow disk","The line to the internet is full","web01 needs a new version of nginx"],accept:["Packets get lost on the last piece of the way, at her cable, port or network card"],wrong:"Three servers, inside and outside, and only her. What do these connections have in common?"},{label:"Owen: copying to nas1",options:["His computer sends too slowly","The switch throws his packets away","nas1 is far away","nas1 cannot store the data as fast as it arrives, and closes its window"],accept:["nas1 cannot store the data as fast as it arrives, and closes its window"],wrong:"Who sends the Zero Window? This is the side that cannot follow."},{label:"Martin: the sea charts",options:["The server of the charts is overloaded","A long way together with a window of only 64 kilobytes","Many packets get lost","His line is too narrow"],accept:["A long way together with a window of only 64 kilobytes"],wrong:"No losses, and the server answers at once. How much may be on the way at one time, and how long is one round trip?"}],success:"Tyler: so no new switch. Paige gets a new cable, Lily a new DNS setting, and I talk to the people of the intranet about their list."},checks:[{id:"far",title:"First an overview: how far away are the servers? One of them needs more than 0.1 seconds for the first round trip (`tcp.analysis.initial_rtt`). What is its address?",type:"answer_submitted",prompt:"IP address",accept:["192.0.2.150"],see:{t:"Three clocks in one connection",id:"s-three-clocks-in-one-connection"},near:[{k:"ans",v:"10.20.4.43",html:"That is Martin&#39;s computer. The other end is far away."},{k:"ans",v:"198.51.100.66",html:"That one needs 0.022 seconds. Search for more than 0.1."}],hints:["Type the filter <code>tcp.analysis.initial_rtt &gt; 0.1</code>.","All these packets belong to one connection. Which address outside?","<strong>192.0.2.150</strong>, with 0.18 seconds"],learnHtml:"Before you search for faults, look at the map. The first round trip of each connection shows how far away a server is, because the system answers it without asking any program.",answer:{v:"192.0.2.150"},titleHtml:"First an overview: how far away are the servers? One of them needs more than 0.1 seconds for the first round trip (<code>tcp.analysis.initial_rtt</code>). What is its address?"},{id:"column",title:"Now Mary. Choose any answer of web01 (`http.response`) and find the line **Time since request** at the end of the HTTP part. Make it a **column**",type:"simulated_state",condition:"col.http.time",see:{t:"Three clocks in one connection",id:"s-three-clocks-in-one-connection"},near:[{k:"if",cond:"field.http.time && !col.http.time",html:"This is the right line. Now right-click it, and choose Apply as Column."}],hints:["Filter <code>http.response</code>, choose a line, and open Hypertext Transfer Protocol in the details.","Near the end stands <code>[Time since request: ...]</code>. Right-click it.","Choose <strong>Apply as Column</strong>."],learnHtml:"The viewer has already measured how long each answer took. As a column, this number becomes a list that you can sort.",answer:{steps:["Choose <strong>Apply as Column</strong>."]},titleHtml:"Now Mary. Choose any answer of web01 (<code>http.response</code>) and find the line <strong>Time since request</strong> at the end of the HTTP part. Make it a <strong>column</strong>"},{id:"mary",title:"How many answers in the recording took longer than one second?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Three clocks in one connection",id:"s-three-clocks-in-one-connection"},near:[{k:"ans",v:"1",html:"Search in the whole recording: <code>http.time &gt; 1</code>."}],hints:["Click the title of the new column to sort by it.","Or filter <code>http.time &gt; 1</code>.","There are <strong>4</strong>, and all of them are for <code>/berths</code>."],learnHtml:"Most pages come in a few milliseconds. Some do not. Look at which ones.",answer:{v:"4"},titleHtml:"How many answers in the recording took longer than one second?"},{id:"blame",title:"Look at Mary's request for `/berths?week=50` and the two packets after it in this connection. web01 confirms the request at once. When does the answer begin? Is the **network** or the **server** slow?",type:"answer_submitted",prompt:"network or server",accept:["server","the server","web01","the program","application"],see:{t:"Three clocks in one connection",id:"s-three-clocks-in-one-connection"},near:[{k:"ans",v:"network",html:"The network has carried the request and the confirmation in half a millisecond. Who was slow then?"},{k:"ans",v:"dns",html:"No name was asked here. Look at the time between ACK and answer."}],hints:["Filter <code>http.request.uri contains &quot;week=50&quot;</code>, then right-click, Conversation Filter, TCP.","After the GET, an ACK comes at once. Then a pause of 4.8 seconds, and then the page.","It is the <strong>server</strong>"],learnHtml:"The quick confirmation is the proof. The request was there after half a millisecond. What happened afterwards, happened inside the server.",answer:{v:"server"},titleHtml:"Look at Mary&#39;s request for <code>/berths?week=50</code> and the two packets after it in this connection. web01 confirms the request at once. When does the answer begin? Is the <strong>network</strong> or the <strong>server</strong> slow?"},{id:"wait",title:"Lily: filter `dns && ip.addr == 10.20.4.44`. How many seconds does her computer wait before it asks another DNS server?",type:"answer_submitted",prompt:"Seconds",accept:["5","/^5([.,]0\\d*)?( ?s(ec(onds?)?)?)?$/","five seconds","five"],see:{t:"Missing answers",id:"s-missing-answers"},near:[{k:"ans",v:"0.009",html:"That is how quickly the second server answers. How long is the pause before?"}],hints:["Compare the times of two questions for the same name.","The first question goes to one server, the second one later to another.","<strong>5</strong> seconds"],learnHtml:"Lily says: each <strong>new</strong> website is slow, then it is quick. That is a good description. What does a computer do only at the first visit?",answer:{v:"5"},titleHtml:"Lily: filter <code>dns &amp;&amp; ip.addr == 10.20.4.44</code>. How many seconds does her computer wait before it asks another DNS server?"},{id:"silent",title:"Which DNS server never answers?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.3","dns2"],see:{t:"Missing answers",id:"s-missing-answers"},near:[{k:"ans",v:"10.20.4.2",html:"This one answers within 9 milliseconds. Look at the other one."}],hints:["Which server gets questions, but never appears in the column Source?","<strong>10.20.4.3</strong>, the old dns2"],learnHtml:"A computer always asks the first server in its settings first. If that one is switched off, you wait each time.",answer:{v:"10.20.4.3"},titleHtml:"Which DNS server never answers?"},{id:"lost",title:"Paige: `tcp.analysis.retransmission` shows the pieces that had to be sent again. How many are there?",type:"answer_submitted",prompt:"Number",accept:["27"],see:{t:"Lost pieces",id:"s-lost-pieces"},near:[{k:"if",cond:"pk.filter == tcp.analysis.flags",html:"That shows everything that TCP finds remarkable. Now only <code>tcp.analysis.retransmission</code>."}],hints:["Filter <code>tcp.analysis.retransmission</code>.","The status line counts them. Fast retransmissions belong to them.","<strong>27</strong>"],learnHtml:"Each of these packets was sent twice, and the browser had to wait each time. In twelve minutes of the whole office there should be only a handful.",answer:{v:"27"},titleHtml:"Paige: <code>tcp.analysis.retransmission</code> shows the pieces that had to be sent again. How many are there?"},{id:"same",title:"All of them go to Paige. From how many **different servers** do they come?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Lost pieces",id:"s-lost-pieces"},near:[{k:"ans",v:"5",html:"These are the connections. Several of them go to the same server."},{k:"ans",v:"1",html:"One receiver, that is Paige. How many senders?"}],hints:["Look at the column Source.","web01, files01, and 198.51.100.66 outside.","<strong>3</strong> servers, but only one receiver"],learnHtml:"If one server was bad, only its connections would have losses. If the internet line was bad, the servers in the house would be fine. Find out what they have in common.",answer:{v:"3"},titleHtml:"All of them go to Paige. From how many <strong>different servers</strong> do they come?"},{id:"zero",title:'Owen: one computer says "stop, my buffer is full" (`tcp.analysis.zero_window`). Which address?',type:"answer_submitted",prompt:"IP address",accept:["10.20.4.35","nas1"],see:{t:"The receiver says stop",id:"s-the-receiver-says-stop"},near:[{k:"ans",v:"10.20.4.46",html:"Owen receives this message. Who has sent it?"}],hints:["Filter <code>tcp.analysis.zero_window</code>.","The one who sends this packet has no space left. Look at Source.","<strong>10.20.4.35</strong>, the old storage nas1"],learnHtml:"A sender that waits looks like a slow network. In fact it was asked to wait, very politely, and in writing.",answer:{v:"10.20.4.35"},titleHtml:"Owen: one computer says &quot;stop, my buffer is full&quot; (<code>tcp.analysis.zero_window</code>). Which address?"},{id:"stop",title:"It opens the window again with a **Window Update**. How long did the longest stop last, in seconds?",detail:"Filter for both, and compare the times. One decimal place is enough",type:"answer_submitted",prompt:"Seconds",accept:["3.2","/^3[.,](1|2|18\\d*)( ?s(ec(onds?)?)?)?$/"],see:{t:"The receiver says stop",id:"s-the-receiver-says-stop"},near:[{k:"ans",v:"2.6",html:"That is the second stop. The next one is longer."},{k:"ans",v:"1.4",html:"That is the first stop. There are three more."}],hints:["Filter <code>tcp.analysis.zero_window || tcp.analysis.window_update</code>.","There are four stops. Calculate the time from the first ZeroWindow of each one to its Window Update.","The third one is the longest: about <strong>3.2</strong> seconds"],learnHtml:"Between Zero Window and Window Update, no data flows. Owen sees a progress bar that stands still.",answer:{v:"3.2"},titleHtml:"It opens the window again with a <strong>Window Update</strong>. How long did the longest stop last, in seconds?",detailHtml:"Filter for both, and compare the times. One decimal place is enough"},{id:"window",title:"Martin and the server at 192.0.2.150: which **calculated window size** does Martin's computer offer, once the connection stands?",type:"answer_submitted",prompt:"Bytes",accept:["65535","65,535","/^65[.,]?535 ?b(ytes)?$/"],see:{t:"Long way, small window",id:"s-long-way-small-window"},near:[{k:"ans",v:"64240",html:"That stands in the SYN, before the connection exists. Look at a later packet."},{k:"ans",v:"64128",html:"That is the window of the server. Martin receives the data, so his window counts."}],hints:["Filter <code>ip.dst == 192.0.2.150</code>, and choose one of the later packets.","In the TCP part: <code>[Calculated window size: ...]</code>","<strong>65535</strong> bytes"],learnHtml:"No losses, no thinking server, and Martin&#39;s line is fast. So how much may be on the way at one time? His own computer decides that.",answer:{v:"65535"},titleHtml:"Martin and the server at 192.0.2.150: which <strong>calculated window size</strong> does Martin&#39;s computer offer, once the connection stands?"},{id:"speed",title:"Only this many bytes may be on the way, and one round trip takes 0.18 seconds. How many **kilobytes per second** are possible at most?",detail:"Divide, and round to a whole number. 1 kilobyte = 1000 bytes",type:"answer_submitted",prompt:"Number",accept:["364","/^(36[0-9]|35[5-9])([.,]\\d+)?( ?(kb|kb\\/s|kbytes\\/s|kilobytes( per second)?))?$/i"],see:{t:"Long way, small window",id:"s-long-way-small-window"},near:[{k:"ans",v:"364083",html:"These are bytes. Divide by 1000."},{k:"ans",v:"11796",html:"You have multiplied. Bytes <strong>divided by</strong> seconds."}],hints:["Bytes per round trip, divided by the time of a round trip.","65535 / 0.18 = 364083 bytes per second","<strong>364</strong> kilobytes per second"],learnHtml:"Now a calculation that explains many complaints about &quot;slow&quot; connections to other continents. A faster line would change nothing.",answer:{v:"364"},titleHtml:"Only this many bytes may be on the way, and one round trip takes 0.18 seconds. How many <strong>kilobytes per second</strong> are possible at most?",detailHtml:"Divide, and round to a whole number. 1 kilobyte = 1000 bytes"},{id:"rep",title:"Fill in the **report** for Tyler: five complaints, five causes",type:"simulated_state",condition:"report.ok",see:{t:"A fixed order",id:"s-a-fixed-order"},near:[],hints:["Open the app <strong>Report</strong>, and choose the cause that fits your numbers.","Mary: thinking time. Lily: the silent DNS server. Paige: what do three servers have in common?","Owen: the side that sends Zero Window. Martin: <strong>window and way</strong>, not the line."],learnHtml:"Five sentences with the same words, five causes, and five different people who can help. That is what this kind of analysis is for.",answer:{steps:["Owen: the side that sends Zero Window.","Martin: <strong>window and way</strong>, not the line."]},titleHtml:"Fill in the <strong>report</strong> for Tyler: five complaints, five causes"}],flags:[],quiz:[{id:"q1",prompt:"The server confirms a request after 1 millisecond, and the answer begins after 4 seconds. Where was the time lost?",options:["In the program on the server, or in its database","On the way back","In the DNS","On the way to the server, because the request got lost once"],correct:0,explanation:"The quick confirmation proves that the way there and back takes only a millisecond.",promptHtml:"The server confirms a request after 1 millisecond, and the answer begins after 4 seconds. Where was the time lost?",optionsHtml:["In the program on the server, or in its database","On the way back","In the DNS","On the way to the server, because the request got lost once"],explHtml:"The quick confirmation proves that the way there and back takes only a millisecond."},{id:"q2",prompt:"What does a TCP Zero Window mean?",options:["The connection was closed","The sender has nothing more to send","The sender has made its program window smaller","The receiver's buffer is full, please wait"],correct:3,explanation:"The receiver cannot process the data as fast as it arrives. Look there, not at the network.",promptHtml:"What does a TCP Zero Window mean?",optionsHtml:["The connection was closed","The sender has nothing more to send","The sender has made its program window smaller","The receiver&#39;s buffer is full, please wait"],explHtml:"The receiver cannot process the data as fast as it arrives. Look there, not at the network."},{id:"q3",prompt:"Many retransmissions, but only for one computer, with all servers. What do you check first?",options:["The DNS server","The configuration of all servers","Its cable, its switch port and its network card","The line to the internet, because it is used by everybody"],correct:2,explanation:"Look for what all bad connections have in common. Here it is only the last piece of the way.",promptHtml:"Many retransmissions, but only for one computer, with all servers. What do you check first?",optionsHtml:["The DNS server","The configuration of all servers","Its cable, its switch port and its network card","The line to the internet, because it is used by everybody"],explHtml:"Look for what all bad connections have in common. Here it is only the last piece of the way."},{id:"q4",prompt:"A line has 1000 Mbit/s, but one download over 200 ms round trip reaches only 2.6 Mbit/s without any loss. Which explanation fits?",options:["The window allows only 64 KB per round trip","The packets are too large for a line of this kind","The line is broken","The server has the wrong time"],correct:0,explanation:"64 KB per 0.2 seconds are about 330 KB/s, or 2.6 Mbit/s. More bandwidth does not help, a larger window does.",promptHtml:"A line has 1000 Mbit/s, but one download over 200 ms round trip reaches only 2.6 Mbit/s without any loss. Which explanation fits?",optionsHtml:["The window allows only 64 KB per round trip","The packets are too large for a line of this kind","The line is broken","The server has the wrong time"],explHtml:"64 KB per 0.2 seconds are about 330 KB/s, or 2.6 Mbit/s. More bandwidth does not help, a larger window does."},{id:"q5",prompt:"How many retransmissions are normal?",options:["About every tenth packet","None, each one shows a broken cable","A few, well below one percent","One in every connection"],correct:2,explanation:"TCP uses losses to find the right speed. From about one percent on, it clearly gets slower.",promptHtml:"How many retransmissions are normal?",optionsHtml:["About every tenth packet","None, each one shows a broken cable","A few, well below one percent","One in every connection"],explHtml:"TCP uses losses to find the right speed. From about one percent on, it clearly gets slower."}],groups:[{title:"The way",checks:["far"]},{title:"Mary and Lily",checks:["column","mary","blame","wait","silent"]},{title:"Paige and Owen",checks:["lost","same","zero","stop"]},{title:"Martin",checks:["window","speed","rep"]}],walk:`<ol>
<li>Filter <code>tcp.analysis.initial_rtt &gt; 0.1</code></li>
<li>Filter <code>http.response</code>, open the HTTP part, right-click <code>[Time since request: ...]</code>, Apply as Column</li>
<li>Filter <code>http.time &gt; 1</code>, read the number in the status line</li>
<li>Filter <code>http.request.uri contains &quot;week=50&quot;</code>, right-click, Conversation Filter, TCP. Compare the times</li>
<li>Filter <code>dns &amp;&amp; ip.addr == 10.20.4.44</code>, compare the times of two questions for the same name</li>
<li>In the same list: the address that is asked and never answers</li>
<li>Filter <code>tcp.analysis.retransmission</code></li>
<li>Look at the column Source, or open Statistics &gt; Conversations with Limit to display filter</li>
<li>Filter <code>tcp.analysis.zero_window</code></li>
<li>Filter <code>tcp.analysis.zero_window || tcp.analysis.window_update</code>. A stop lasts from the first ZeroWindow to the Window Update</li>
<li>Filter <code>ip.dst == 192.0.2.150</code>, choose a later packet, read <code>[Calculated window size: ...]</code></li>
<li><code>65535 / 0.18</code>, then divide by 1000</li>
<li>Open the app Report, and choose the cause that fits your numbers</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To split a waiting time into way, server and receiver</li>
<li>What retransmissions, a zero window and a missing answer look like</li>
<li>Why a fast line can be slow over a long distance</li>
<li>To hand a fault to the right team, with proof</li>
</ul>
<p>How TCP works, with its numbers, confirmations and windows, was the subject of module 9. Here you use it as a measuring instrument.</p>
<h2 id="s-three-clocks-in-one-connection">Three clocks in one connection</h2>
<p>&quot;Slow&quot; is a feeling. A recording gives you numbers, because every packet has a time.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What you measure</th>
<th>Between</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Round trip time</strong> (RTT)</td>
<td>SYN and the answer to it</td>
<td>How long the way is. No program is involved, the system answers</td>
</tr>
<tr>
<td><strong>Confirmation</strong></td>
<td>Request and its ACK</td>
<td>The request has arrived</td>
</tr>
<tr>
<td><strong>Answer time</strong></td>
<td>Request and the first byte of the answer</td>
<td>Way <strong>plus</strong> the thinking of the program</td>
</tr>
</tbody></table></div>
<p>The viewer calculates the first one for you: <code>[iRTT: ...]</code>, the field <code>tcp.analysis.initial_rtt</code>. For HTTP it also calculates the last one: <code>[Time since request: ...]</code>, the field <code>http.time</code>. For DNS it is <code>dns.time</code>.</p>
<blockquote>
<p>Answer time minus round trip time is the time that the <strong>server</strong> needed. If the ACK comes at once and the answer after four seconds, the network is innocent.</p>
</blockquote>
<p>Where you record matters. Near the client, you see the whole round trip. At the server, you see only its thinking time. If you are not sure, record at both ends.</p>
<p>Typical round trips: under 1 ms in the same building, 5 to 30 ms in the same country, 80 to 100 ms from Europe to the east coast of the USA, 160 to 250 ms from Europe to East Asia. Nobody can change this, light is not faster.</p>
<h2 id="s-lost-pieces">Lost pieces</h2>
<p>If a segment gets lost, the receiver repeats its last confirmation, and the sender sends the piece again. The viewer marks it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mark</th>
<th>Field</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>TCP Dup ACK</code></td>
<td><code>tcp.analysis.duplicate_ack</code></td>
<td>&quot;I still wait for the piece after ...&quot;</td>
</tr>
<tr>
<td><code>TCP Fast Retransmission</code></td>
<td><code>tcp.analysis.fast_retransmission</code></td>
<td>Sent again after three such notes. Quick repair</td>
</tr>
<tr>
<td><code>TCP Retransmission</code></td>
<td><code>tcp.analysis.retransmission</code></td>
<td>Sent again, often after a long silence</td>
</tr>
<tr>
<td><code>TCP Previous segment not captured</code></td>
<td><code>tcp.analysis.lost_segment</code></td>
<td>A gap. Lost, or only missing in the recording</td>
</tr>
</tbody></table></div>
<p>A few of them are normal. Many of them make a connection slow, because TCP halves its speed after each loss.</p>
<p>Then ask: <strong>what do the bad connections have in common?</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>In common</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td>One computer, all servers</td>
<td>Its cable, port, network card, Wi-Fi</td>
</tr>
<tr>
<td>One server, all computers</td>
<td>The connection of this server</td>
</tr>
<tr>
<td>Everything to the internet</td>
<td>The line, the router, the provider</td>
</tr>
</tbody></table></div>
<h2 id="s-the-receiver-says-stop">The receiver says stop</h2>
<p>With each packet, a computer says how much space it has left: its <strong>window</strong>. If the program does not fetch the data quickly enough, the window gets smaller, and at last it is 0: <strong>Zero Window</strong>. The sender waits, and asks from time to time with a tiny <strong>Zero Window Probe</strong>. When there is space again, a <strong>Window Update</strong> comes.</p>
<p>The one who sends the Zero Window is the slow one. Typical are old storage systems, overloaded databases, and programs that hang.</p>
<h2 id="s-long-way-small-window">Long way, small window</h2>
<p>The sender may have only as many bytes on the way as the window allows. Then it waits for a confirmation, and that takes one round trip. So:</p>
<pre><code>highest speed = window / round trip time

64 KB at 1 ms    = 65 MB/s     nobody notices the window
64 KB at 180 ms  = 364 KB/s    slow, on every line
</code></pre>
<p>The number of bytes that fit on the way is called <strong>bandwidth-delay product</strong>. Modern systems offer much larger windows with <strong>window scaling</strong>, an option in the SYN. If a program sets a fixed small buffer, or an old device in the middle removes the option, only 64 KB remain. In the recording you see bursts of packets with equal pauses between them, one per round trip. <strong>Statistics &gt; TCP Stream Graphs</strong> shows them as stairs.</p>
<h2 id="s-missing-answers">Missing answers</h2>
<p>A pause <strong>before</strong> a connection is often DNS. The computer asks the first server in its list, waits some seconds, and asks the second one. The website itself is quick. You find it when you look at questions without an answer, and at the time between two questions for the same name.</p>
<h2 id="s-a-fixed-order">A fixed order</h2>
<ol>
<li>Who, what, when exactly? &quot;Since Monday, only downloads&quot; is worth more than &quot;slow&quot;</li>
<li>A pause before the connection: DNS?</li>
<li>Round trip: near or far?</li>
<li>Answer time: does the server think?</li>
<li>Losses: who has them in common?</li>
<li>Window: who says stop, or is it small?</li>
</ol>
<blockquote>
<p>Never write &quot;the network&quot; or &quot;the server&quot; in a ticket without a number. &quot;web01 needs 4.8 s for /berths?week=50, the round trip is 0.4 ms&quot; ends the discussion.</p>
</blockquote>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9293" target="_blank" rel="noopener noreferrer">RFC 9293: Transmission Control Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7323" target="_blank" rel="noopener noreferrer">RFC 7323: TCP Extensions for High Performance</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/ChAdvTCPAnalysis.html" target="_blank" rel="noopener noreferrer">Wireshark User&#39;s Guide: TCP Analysis</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"11-scans-and-guesses",title:"Somebody tries every door: scans and password guessing",summary:"On Wednesday evening the meeting room was empty, but a small computer in it was busy. Follow it from the first question to the first door that opened. One of the patterns is so typical that you will recognise it from now on.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["port scan","arp sweep","syn scan","password spraying","brute force","ssh","detection"],objectives:["Recognise an ARP sweep and a port scan by their pattern","Read from the answers what the scanner has learned","Tell a typing mistake, spraying and brute force apart","Find the one login that worked","and save the evidence"],standards:{mitre_attack:["T1018","T1046","T1110.003","T1110.001","T1200"],nist:["SP 800-61","SP 800-115"],cis:["Control 1","Control 6","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Did you leave something running?",body:"Lily: the cleaning staff found a small box with a network cable behind the screen in the meeting room. It belongs to nobody. Tyler has pulled the plug, but he has the recording of Wednesday evening. What did it do?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`wednesday-evening.pcap   Wednesday 9 December 2026, 18:20 to 18:52 (UTC), mirror port of sw1

10.20.4.1 r1   .2 dns1   .20 web01   .25 mail01   .30 files01   .35 nas1   .60 printer   .70 cam1
.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
Mary, Paige and Tyler had already gone home.
Other addresses are not in our list.

The recording may contain passwords. Do not copy it anywhere else.
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/wednesday-evening.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/wednesday-evening.pcap",scene:"scans",at:"2026-12-09T18:20:00Z"}]}},checks:[{id:"sweep",title:"Filter `arp.opcode == 1`. One computer asks for nearly every address of the network, one after the other. Which IP address has it?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.77"],see:{t:"Who is there?",id:"s-who-is-there"},near:[{k:"ans",v:"10.20.4.1",html:"That is the router, it is asked for most often. Who asks?"},{k:"if",cond:"pk.filter == arp",html:"Good. Questions only: <code>arp.opcode == 1</code>."}],hints:["Type the filter <code>arp.opcode == 1</code>, and scroll through the list.","Behind <strong>Tell</strong> stands the one who asks.","<strong>10.20.4.77</strong>"],learnHtml:"A normal computer asks for two or three neighbours: the router, the name server, the printer. Here somebody goes from house to house.",answer:{v:"10.20.4.77"},titleHtml:"Filter <code>arp.opcode == 1</code>. One computer asks for nearly every address of the network, one after the other. Which IP address has it?"},{id:"name",title:"It is not in Tyler's list. But it asked for its address by **DHCP**, and introduced itself. Under which name?",type:"answer_submitted",prompt:"Host name",accept:["meeting-pi"],see:{t:"Who is there?",id:"s-who-is-there"},near:[{k:"ans",v:"raspberry pi",html:"That comes from the MAC address, a good find. The name stands in the option Host Name."}],hints:["Filter <code>dhcp</code>. There are two packets.","Open the first one, and the option <strong>Host Name</strong> (12).","<strong>meeting-pi</strong>. The MAC address belongs to a maker of tiny computers."],learnHtml:"The device wanted an address like every other one. In its request stand the MAC address and a name, which its owner has chosen.",answer:{v:"meeting-pi"},titleHtml:"It is not in Tyler&#39;s list. But it asked for its address by <strong>DHCP</strong>, and introduced itself. Under which name?"},{id:"alive",title:"How many computers answered it? Filter the ARP **replies** to this address",type:"answer_submitted",prompt:"Number",accept:["12","twelve"],see:{t:"Who is there?",id:"s-who-is-there"},near:[{k:"ans",v:"253",html:"These are the questions. Only the replies count, opcode 2."},{k:"ans",v:"254",html:"That is the number of possible addresses. Count the replies, opcode 2."}],hints:["Now the replies: opcode 2.","<code>arp.opcode == 2 &amp;&amp; arp.dst.proto_ipv4 == 10.20.4.77</code>","<strong>12</strong> computers"],learnHtml:"Each answer is one entry in its map of our network. It took two seconds.",answer:{v:"12"},titleHtml:"How many computers answered it? Filter the ARP <strong>replies</strong> to this address"},{id:"graph",title:"Now the ports. Open **Statistics > I/O Graphs** and add a graph for beginnings of connections: `tcp.flags.syn == 1 && tcp.flags.ack == 0`. Look for the peak",type:"simulated_state",condition:"pk.iof ~ /tcp\\.flags(\\.syn| ?==)/",see:{t:"Which doors are open?",id:"s-which-doors-are-open"},near:[{k:"if",cond:"pk.stats == io && !pk.iof",html:"The window is right. Now a second graph with a filter of its own."}],hints:["Statistics &gt; I/O Graphs, then the button with the plus at the bottom.","In the new line, write <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code> into the column Display Filter.","Press Enter. Six small towers stand close together after 370 seconds."],learnHtml:"Beginnings of connections are quiet over the day: a few per minute. A scan makes a tower that you can see from the other end of the room.",answer:{steps:["Press Enter.","Six small towers stand close together after 370 seconds."]},titleHtml:"Now the ports. Open <strong>Statistics &gt; I/O Graphs</strong> and add a graph for beginnings of connections: <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>. Look for the peak"},{id:"targets",title:"On how many different computers did it knock? Filter the same SYN packets with the source 10.20.4.77",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Which doors are open?",id:"s-which-doors-are-open"},near:[{k:"ans",v:"12",html:"Twelve answered to ARP. It knocked only on some of them."}],hints:["Take the filter of the graph, and add <code>&amp;&amp; ip.src == 10.20.4.77</code>.","Statistics &gt; Conversations, tab IPv4, and tick <strong>Limit to display filter</strong>.","<strong>6</strong> targets: .1, .2, .20, .30, .35 and .60"],learnHtml:"It did not knock everywhere. It chose some addresses from its map, probably those that looked like servers.",answer:{v:"6"},titleHtml:"On how many different computers did it knock? Filter the same SYN packets with the source 10.20.4.77"},{id:"open",title:"An open port answers with SYN and ACK. How many **different** ports of files01 (10.20.4.30) were open for the scanner?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Which doors are open?",id:"s-which-doors-are-open"},near:[{k:"ans",v:"30",html:"These are all packets. Several of them come from the same port 22."},{k:"ans",v:"14",html:"These are the open ports of all six computers. Only files01 is asked."}],hints:["<code>tcp.flags == 0x012</code> means exactly SYN and ACK. Add the source 10.20.4.30 and the destination 10.20.4.77.","Port 22 appears many times, because it comes back to it later. Count each port once.","<strong>3</strong> ports: 22, 80 and 445"],learnHtml:"Now read the result of the scan with the eyes of the scanner. Every SYN-ACK is an open door that he writes down.",answer:{v:"3"},titleHtml:"An open port answers with SYN and ACK. How many <strong>different</strong> ports of files01 (10.20.4.30) were open for the scanner?"},{id:"half",title:"What does the scanner send after such an answer, instead of the ACK that everybody else sends? Give the name of the flag",type:"answer_submitted",prompt:"Flag",accept:["rst","reset","tcp rst"],see:{t:"Which doors are open?",id:"s-which-doors-are-open"},near:[{k:"ans",v:"fin",html:"That would be the polite end of a finished conversation. Look at the flags of the third packet."}],hints:["Choose a SYN-ACK to 10.20.4.77 from the time of the scan. Right-click, Conversation Filter, TCP.","Only three packets: SYN, SYN-ACK, and one more from the scanner.","The flag is <strong>RST</strong>"],learnHtml:"A normal program says thank you with an ACK, and begins to talk. This one slams the door before anybody has seen it. The web server writes nothing into its log.",answer:{v:"rst"},titleHtml:"What does the scanner send after such an answer, instead of the ACK that everybody else sends? Give the name of the flag"},{id:"mute",title:"Five of the six computers refuse closed ports with RST. One says **nothing** at all, because a firewall drops the packets. Which address?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.1","r1"],see:{t:"Which doors are open?",id:"s-which-doors-are-open"},near:[{k:"ans",v:"10.20.4.77",html:"That is the scanner. Which of its targets keeps silent?"}],hints:["Filter the refusals to the scanner: <code>tcp.flags.reset == 1 &amp;&amp; ip.dst == 10.20.4.77</code>","Five addresses appear in the column Source. Compare with the six targets.","<strong>10.20.4.1</strong>, the router"],learnHtml:"Closed doors answer with RST. A firewall that drops packets makes the scanner wait and guess. Both are safe, but they look different in the recording.",answer:{v:"10.20.4.1"},titleHtml:"Five of the six computers refuse closed ports with RST. One says <strong>nothing</strong> at all, because a firewall drops the packets. Which address?"},{id:"posts",title:'At 18:31 it tries the login page of web01. How many times does it send the form (`http.request.method == "POST"`) altogether?',type:"answer_submitted",prompt:"Number",accept:["28"],see:{t:"Guessing passwords",id:"s-guessing-passwords"},near:[{k:"ans",v:"30",html:"Two of them are Martin&#39;s, from 10.20.4.43. Add <code>&amp;&amp; ip.src == 10.20.4.77</code>."}],hints:["<code>http.request.method == &quot;POST&quot; &amp;&amp; ip.src == 10.20.4.77</code>","<strong>28</strong> attempts"],learnHtml:"After the scan comes a pause of five minutes. Then it goes to the login page. Martin was at this page, too, and mistyped his password once. Do not count him.",answer:{v:"28"},titleHtml:"At 18:31 it tries the login page of web01. How many times does it send the form (<code>http.request.method == &quot;POST&quot;</code>) altogether?"},{id:"words",title:"Look at the forms. Many names, but how many different **passwords**?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Guessing passwords",id:"s-guessing-passwords"},near:[{k:"ans",v:"14",html:"These are the user names. How many passwords?"},{k:"ans",v:"28",html:"These are the attempts. Many of them use the same password."}],hints:["Open the part <strong>HTML Form URL Encoded</strong> in some of these packets, or add the field as a column.","First fourteen names with the same password, then the names again with another one.","<strong>2</strong> passwords, a season with a year and the company with a 1"],learnHtml:"This is the difference between brute force and spraying. Nobody was locked out, because each account had only one or two wrong tries.",answer:{v:"2"},titleHtml:"Look at the forms. Many names, but how many different <strong>passwords</strong>?"},{id:"hit",title:"The server says 401 for wrong. Once it answers the device with **302** and sends it on to `/desk`. Which user name was it?",type:"answer_submitted",prompt:"User name",accept:["reception"],see:{t:"Guessing passwords",id:"s-guessing-passwords"},near:[{k:"ans",v:"martin",html:"Martin has logged in from his own computer, with his own password. Add <code>&amp;&amp; ip.dst == 10.20.4.77</code>."},{k:"ans",v:"admin",html:"This one got a 401. Look for the 302."}],hints:["Filter the answer: <code>http.response.code == 302 &amp;&amp; ip.dst == 10.20.4.77</code>","Right-click, Follow, HTTP Stream. The form stands in the request above it.","The user is <strong>reception</strong>"],learnHtml:"27 times no, once yes. An alarm that only counts wrong logins would have been silent about the important one.",answer:{v:"reception"},titleHtml:"The server says 401 for wrong. Once it answers the device with <strong>302</strong> and sends it on to <code>/desk</code>. Which user name was it?"},{id:"ssh",title:"Then SSH on files01. It is encrypted, but 26 connections look alike, and one is much longer and larger. At what time did this one begin?",detail:"Statistics > Conversations, tab TCP. Or filter the SYN packets to port 22 and look at the last one",type:"answer_submitted",prompt:"Time, like 18:55",accept:["18:44","/^18:44(:\\d\\d.*)?$/"],see:{t:"The same in encrypted traffic",id:"s-the-same-in-encrypted-traffic"},near:[{k:"ans",v:"18:41",html:"That is when the attempts began. The long one is the last."},{k:"if",cond:"pk.stats == conversations",html:"Good place. Sort by Bytes, then note the port, and look for its SYN."}],hints:["Statistics &gt; Conversations, tab TCP, sort by Bytes. Or filter <code>tcp.dstport == 22 &amp;&amp; tcp.flags.syn == 1 &amp;&amp; ip.src == 10.20.4.77</code>.","Show the time of day: View &gt; Time Display Format, UTC Time of Day. Look at the last line.","<strong>18:44</strong>"],learnHtml:"You cannot read a single user name here. But 26 conversations have the same size, almost to the byte. Number 27 is fifteen times as large, and lasts more than a minute.",answer:{v:"18:44"},titleHtml:"Then SSH on files01. It is encrypted, but 26 connections look alike, and one is much longer and larger. At what time did this one begin?",detailHtml:"Statistics &gt; Conversations, tab TCP. Or filter the SYN packets to port 22 and look at the last one"},{id:"save",title:"Save the evidence: only the packets of this device, by its **MAC address**, in `/home/learner/evidence.pcapng`",detail:"Filter `eth.addr == b8:27:eb:3a:51:07`, then File > Export Specified Packets",type:"simulated_state",condition:"pall(/home/learner/evidence.pcapng, ether host b8:27:eb:3a:51:07) && pcount(/home/learner/evidence.pcapng, 2600)",see:{t:"What helps",id:"s-what-helps"},near:[{k:"if",cond:"pcapLike(/home/learner/evidence.pcapng) && !pall(/home/learner/evidence.pcapng, ether host b8:27:eb:3a:51:07)",html:"In your file are packets of other people, too. Export only the displayed ones."},{k:"if",cond:"pcapLike(/home/learner/evidence.pcapng) && !pcount(/home/learner/evidence.pcapng, 2600)",html:"Something is missing, probably ARP. Filter by the MAC address: <code>eth.addr == b8:27:eb:3a:51:07</code>."}],hints:["Filter <code>eth.addr == b8:27:eb:3a:51:07</code>.","File &gt; <strong>Export Specified Packets</strong>, choose Displayed, and type the name <code>/home/learner/evidence.pcapng</code>.","Or <code>tshark -r /srv/captures/wednesday-evening.pcap -Y &#39;eth.addr == b8:27:eb:3a:51:07&#39; -w evidence.pcapng</code>"],learnHtml:"The box is off, but Tyler needs the evidence for the police and for the log comparison. Take the MAC address, not the IP address: then ARP and DHCP are included, too.",answer:{cmds:["tshark -r /srv/captures/wednesday-evening.pcap -Y 'eth.addr == b8:27:eb:3a:51:07' -w /home/learner/evidence.pcapng"]},titleHtml:"Save the evidence: only the packets of this device, by its <strong>MAC address</strong>, in <code>/home/learner/evidence.pcapng</code>",detailHtml:"Filter <code>eth.addr == b8:27:eb:3a:51:07</code>, then File &gt; Export Specified Packets"}],flags:[],quiz:[{id:"q1",prompt:"In a recording, one address sends a SYN to 1000 ports of one server within a second. What is this?",options:["A browser with many tabs","A port scan","A backup","A slow network"],correct:1,explanation:"Normal programs know the port they want. Many ports in a short time is the pattern of a scan.",promptHtml:"In a recording, one address sends a SYN to 1000 ports of one server within a second. What is this?",optionsHtml:["A browser with many tabs","A port scan","A backup","A slow network"],explHtml:"Normal programs know the port they want. Many ports in a short time is the pattern of a scan."},{id:"q2",prompt:"Which answer tells the scanner that a firewall drops his packets?",options:["FIN, ACK","RST, ACK","SYN, ACK","None at all"],correct:3,explanation:"Such ports are called filtered. A refusal with RST means: here is a computer, but no program at this port.",promptHtml:"Which answer tells the scanner that a firewall drops his packets?",optionsHtml:["FIN, ACK","RST, ACK","SYN, ACK","None at all"],explHtml:"Such ports are called filtered. A refusal with RST means: here is a computer, but no program at this port."},{id:"q3",prompt:"One password, tried once with each of 200 user names. Why do attackers do this?",options:["No account is locked, because each one has only one wrong try","It is faster than guessing for one user","Passwords are the same for all users in most systems","The server writes an attempt into its log only after the third wrong password"],correct:0,explanation:"This is password spraying. Count the wrong logins per source address, too, and not only per account.",promptHtml:"One password, tried once with each of 200 user names. Why do attackers do this?",optionsHtml:["No account is locked, because each one has only one wrong try","It is faster than guessing for one user","Passwords are the same for all users in most systems","The server writes an attempt into its log only after the third wrong password"],explHtml:"This is password spraying. Count the wrong logins per source address, too, and not only per account."},{id:"q4",prompt:"SSH is encrypted. How can you still see that a login probably worked?",options:["The server sends the word Accepted in plain text","You cannot see it in any way","The password is in the last packet","It lasts longer than the failed ones"],correct:3,explanation:"Failed connections all have nearly the same size. The proof stands in the log of the server, so compare the time there.",promptHtml:"SSH is encrypted. How can you still see that a login probably worked?",optionsHtml:["The server sends the word Accepted in plain text","You cannot see it in any way","The password is in the last packet","It lasts longer than the failed ones"],explHtml:"Failed connections all have nearly the same size. The proof stands in the log of the server, so compare the time there."},{id:"q5",prompt:"What would have stopped the box in the meeting room at the beginning?",options:["Unused wall ports switched off, or a login for each device (802.1X)","A longer password for the Wi-Fi, which is changed for everybody each month","A second mirror port","Encryption on the intranet"],correct:0,explanation:"Without a network connection there is no scan. The other measures, such as lockouts and two factors, stop later steps.",promptHtml:"What would have stopped the box in the meeting room at the beginning?",optionsHtml:["Unused wall ports switched off, or a login for each device (802.1X)","A longer password for the Wi-Fi, which is changed for everybody each month","A second mirror port","Encryption on the intranet"],explHtml:"Without a network connection there is no scan. The other measures, such as lockouts and two factors, stop later steps."}],groups:[{title:"Who is there",checks:["sweep","name","alive"]},{title:"Which doors",checks:["graph","targets","open","half","mute"]},{title:"Which key",checks:["posts","words","hit"]},{title:"The encrypted door",checks:["ssh","save"]}],walk:`<ol>
<li>Filter <code>arp.opcode == 1</code>. Look who is behind Tell</li>
<li>Filter <code>dhcp</code>, open the option Host Name</li>
<li>Filter <code>arp.opcode == 2 &amp;&amp; arp.dst.proto_ipv4 == 10.20.4.77</code></li>
<li>Statistics &gt; I/O Graphs, the button with the plus, then the filter in the new line</li>
<li>Filter <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0 &amp;&amp; ip.src == 10.20.4.77</code>, then Statistics &gt; Conversations, IPv4, with Limit to display filter</li>
<li>Filter <code>tcp.flags == 0x012 &amp;&amp; ip.src == 10.20.4.30 &amp;&amp; ip.dst == 10.20.4.77</code>, compare the source ports</li>
<li>Choose one of these packets early in the scan, right-click, Conversation Filter, TCP</li>
<li>Filter <code>tcp.flags.reset == 1 &amp;&amp; ip.dst == 10.20.4.77</code>. Who is missing?</li>
<li>Filter <code>http.request.method == &quot;POST&quot; &amp;&amp; ip.src == 10.20.4.77</code></li>
<li>Open the part HTML Form in some of them</li>
<li>Filter <code>http.response.code == 302 &amp;&amp; ip.dst == 10.20.4.77</code>, then Follow, HTTP Stream</li>
<li>Filter <code>tcp.dstport == 22 &amp;&amp; tcp.flags.syn == 1 &amp;&amp; ip.src == 10.20.4.77</code>, with the time of day</li>
<li>Filter <code>eth.addr == b8:27:eb:3a:51:07</code>, File &gt; Export Specified Packets, Displayed</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The patterns of an ARP sweep and a port scan</li>
<li>What a scanner learns from each kind of answer</li>
<li>The difference between a typing mistake, spraying and brute force</li>
<li>To find the one attempt that worked, even in encrypted traffic</li>
</ul>
<blockquote>
<p>Scan only networks that you own or for which you have written permission. Even a harmless scan can be a reason for dismissal, or a crime. In this lab you look from the other side: you only read.</p>
</blockquote>
<h2 id="s-who-is-there">Who is there?</h2>
<p>Before somebody can open a door, he must know which houses exist. In the own network, <strong>ARP</strong> is the best tool for this, because nobody can refuse an answer: a computer that does not answer ARP cannot work.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>Who has 10.20.4.1?</code>, <code>.2</code>, <code>.3</code>, <code>.4</code> ... within seconds, from one sender</td>
<td>An <strong>ARP sweep</strong></td>
</tr>
<tr>
<td>ICMP echo requests to many addresses</td>
<td>A <strong>ping sweep</strong></td>
</tr>
<tr>
<td>Few questions, always the same addresses</td>
<td>Normal life</td>
</tr>
</tbody></table></div>
<p>Inventory programs of your own company do the same. So the first question is always: <strong>who</strong> is it, and may it do that? DHCP often knows the name of a device, and the first half of its MAC address knows the manufacturer.</p>
<h2 id="s-which-doors-are-open">Which doors are open?</h2>
<p>A <strong>port scan</strong> sends a SYN to many ports. From the answers, the scanner reads:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Answer</th>
<th>Port is</th>
<th>Because</th>
</tr>
</thead>
<tbody><tr>
<td><code>SYN, ACK</code></td>
<td><strong>open</strong></td>
<td>A program is listening</td>
</tr>
<tr>
<td><code>RST, ACK</code></td>
<td><strong>closed</strong></td>
<td>The computer is there, but no program</td>
</tr>
<tr>
<td>Nothing, or an ICMP error</td>
<td><strong>filtered</strong></td>
<td>A firewall drops the packet</td>
</tr>
</tbody></table></div>
<p>Many scanners never finish the handshake. After the SYN-ACK they send <strong>RST</strong>. This is called a <strong>half-open scan</strong> or SYN scan. The program on the server does not even notice the visit, so it is not in its log. In the recording, you see it at once.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind of scan</th>
<th>Pattern</th>
</tr>
</thead>
<tbody><tr>
<td>Vertical</td>
<td>One target, many ports</td>
</tr>
<tr>
<td>Horizontal</td>
<td>Many targets, one port, for example 445 everywhere</td>
</tr>
<tr>
<td>Slow</td>
<td>One port every few minutes. Only a graph over days shows it</td>
</tr>
</tbody></table></div>
<p>Useful filters:</p>
<pre><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0        beginnings of connections
tcp.flags == 0x012                              exactly SYN and ACK: open ports
tcp.flags.reset == 1                            refusals
</code></pre>
<p>Together with <strong>Statistics &gt; Conversations</strong> or the I/O graph, the peak can hardly be overlooked. Also small things betray a scanner: always the same source port, a strange window of 1024, and no usual TCP options.</p>
<h2 id="s-guessing-passwords">Guessing passwords</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Name</th>
</tr>
</thead>
<tbody><tr>
<td>One user, two wrong tries, then right, from his own computer</td>
<td>A typing mistake</td>
</tr>
<tr>
<td>One user, thousands of passwords</td>
<td><strong>Brute force</strong>, or a dictionary attack</td>
</tr>
<tr>
<td>Many users, one or two very common passwords</td>
<td><strong>Password spraying</strong></td>
</tr>
<tr>
<td>Many users, each with one special password</td>
<td><strong>Credential stuffing</strong>, with lists from old data leaks</td>
</tr>
</tbody></table></div>
<p>Spraying is popular, because many systems lock an account after five wrong tries. With one try per account, no lock closes. Passwords such as season and year, or the name of the company with a 1, are always among the first.</p>
<p>On a web page, look at the <strong>answers</strong>: <code>401</code> or the same page again means wrong. A <strong>302</strong> to another page, or a new cookie, means right. Requests in an exact rhythm, and a User-Agent such as <code>python-requests</code>, are signs of a program.</p>
<h2 id="s-the-same-in-encrypted-traffic">The same in encrypted traffic</h2>
<p>With SSH, RDP or HTTPS you cannot see names and passwords. But failed logins all look alike: a short connection, always the same few packets, then the end. Sort the conversations by bytes or duration. The one that is different is the one to look at.</p>
<blockquote>
<p>This is a strong hint, not a proof. The proof is in the log of the server: <code>Accepted password for ...</code>. Compare the times.</p>
</blockquote>
<h2 id="s-what-helps">What helps</h2>
<ul>
<li><strong>Know your devices</strong>: a list, and an alarm for new MAC addresses</li>
<li><strong>Unused wall ports off</strong>, or a login for each device (<strong>802.1X</strong>)</li>
<li><strong>Segments</strong>: the meeting room does not need a way to the file server</li>
<li><strong>Two factors</strong>, no passwords for SSH but keys, and a list of forbidden common passwords</li>
<li><strong>Limits per source</strong>: after some wrong tries, make this address wait</li>
<li><strong>Detection</strong>: many SYNs without a handshake, or many wrong logins from one address</li>
</ul>
<p>After a hit: lock the account, end its sessions, find out what was done with it, and only then clean up. And keep the recording.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1046/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Network Service Discovery (T1046)</a></li>
<li><a href="https://attack.mitre.org/techniques/T1110/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Password Spraying (T1110.003)</a></li>
<li><a href="https://nmap.org/book/man-port-scanning-techniques.html" target="_blank" rel="noopener noreferrer">Nmap Reference Guide: Port Scanning Techniques</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B: Digital Identity Guidelines, Authentication</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"12-beacons-and-tunnels",title:"A heartbeat in the traffic: beacons and DNS tunnels",summary:"The program from Friday was blocked on Monday. On Thursday it is back, with a new address and a harmless name. Find it by its rhythm, tell it from honest rhythms, and read what leaves the house inside of names.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["beacon","command and control","dns tunnel","jitter","ja4","threat hunting"],objectives:["Find a beacon by its rhythm and by its fingerprint","Tell it from clocks, cameras and weather widgets","Recognise and decode data inside DNS names","Build a filter that finds the program next time"],standards:{mitre_attack:["T1071.001","T1071.004","T1573","T1048","T1132.001"],nist:["SP 800-61"],cis:["Control 9","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Is it gone?",body:"Paige: after your find on Friday we blocked 203.0.113.199, and Owen's computer was set up again. For Tyler's we have no time until next week. Is it quiet now? Here are three hours of Thursday morning.",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`thursday-morning.pcap   Thursday 10 December 2026, 09:00 to 12:00 (UTC), mirror port of sw1

10.20.4.2 dns1   .20 web01   .70 cam1 (camera at the gate)
.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen

From Friday, about the unknown program:
  address      203.0.113.199 (blocked since Monday)
  JA4          t13i130800_f57a46bbacb6_97f8aa674fd9
  certificate  issued by itself, localhost
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/thursday-morning.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/thursday-morning.pcap",scene:"beacon",at:"2026-12-10T09:00:00Z"}]}},checks:[{id:"back",title:'The address is blocked, but the program still says hello in the same way. Filter `tls.handshake.ja4 contains "f57a46bbacb6_97f8aa674fd9"`. Which address **outside** does it use now?',type:"answer_submitted",prompt:"IP address",accept:["198.51.100.177"],see:{t:"The fingerprint comes back",id:"s-the-fingerprint-comes-back"},near:[{k:"if",cond:"pk.filter ~ /ja4 *==/",html:"The first part has changed, because the program sends a name now. Use <code>contains</code> with the two hashes."},{k:"ans",v:"10.20.4.45",html:"That is Tyler&#39;s computer, inside. Which address outside?"}],hints:["Take only the two hashes at the end, not the first part.","<code>tls.handshake.ja4 contains &quot;f57a46bbacb6_97f8aa674fd9&quot;</code>","All go from Tyler&#39;s computer to <strong>198.51.100.177</strong>"],learnHtml:"Blocking an address is quick, and so is the attacker with a new one. What stays the same is his program. You have written down its fingerprint on Friday, and now this pays off.",answer:{v:"198.51.100.177"},titleHtml:"The address is blocked, but the program still says hello in the same way. Filter <code>tls.handshake.ja4 contains &quot;f57a46bbacb6_97f8aa674fd9&quot;</code>. Which address <strong>outside</strong> does it use now?"},{id:"name",title:"This time it uses a name, so that it looks harmless. Which one?",type:"answer_submitted",prompt:"Name",accept:["cdn.tidewater-metrics.example"],see:{t:"The fingerprint comes back",id:"s-the-fingerprint-comes-back"},near:[{k:"ans",v:"tidewater-metrics.example",html:"Nearly. Give the full name, with its first part."}],hints:["Look at the column Info of these packets, behind SNI.","<strong>cdn.tidewater-metrics.example</strong>"],learnHtml:"A CDN delivers pictures and scripts for websites, and &quot;metrics&quot; sounds like statistics. Such names make people nod and go on. Nobody else in the office talks to this one.",answer:{v:"cdn.tidewater-metrics.example"},titleHtml:"This time it uses a name, so that it looks harmless. Which one?"},{id:"count",title:"How many connections did it open in the three hours?",type:"answer_submitted",prompt:"Number",accept:["36"],see:{t:"Command and control",id:"s-command-and-control"},near:[{k:"ans",v:"72",html:"Client Hello and Server Hello? Take only <code>tls.handshake.type == 1</code>."},{k:"ans",v:"484",html:"These are all packets. One connection has many. Count the Client Hellos."}],hints:["The status line shows Displayed. Filter only Client Hellos to this address.","<strong>36</strong> connections"],learnHtml:"One visit could be chance. Count them. No person visits the same website so often without looking at a single page.",answer:{v:"36"},titleHtml:"How many connections did it open in the three hours?"},{id:"graph",title:"Make the rhythm visible: **Statistics > I/O Graphs**, interval **1 min**, and a graph with the filter `ip.addr == 198.51.100.177`",type:"simulated_state",condition:"pk.iof ~ /198\\.51\\.100\\.177/ && pk.iostep == 60",see:{t:"Making the rhythm visible",id:"s-making-the-rhythm-visible"},near:[{k:"if",cond:"pk.iof ~ /198\\.51\\.100\\.177/ && pk.iostep ~ /^(?!60$)/",html:"The filter is right. Now the interval: 1 min."}],hints:["Statistics &gt; I/O Graphs, and choose the interval <strong>1 min</strong>.","The button with the plus adds a graph. Write the filter <code>ip.addr == 198.51.100.177</code> into its line, and press Enter.","If the first graph hides the comb, switch it off with the box at the beginning of its line."],learnHtml:"A person makes hills and gaps. A program makes a comb: tooth, gap, tooth, gap, for three hours.",answer:{steps:["If the first graph hides the comb, switch it off with the box at the beginning of its line."]},titleHtml:"Make the rhythm visible: <strong>Statistics &gt; I/O Graphs</strong>, interval <strong>1 min</strong>, and a graph with the filter <code>ip.addr == 198.51.100.177</code>"},{id:"every",title:"Every how many minutes does the program report, on average?",type:"answer_submitted",prompt:"Minutes",accept:["5","five","/^(about |every )?5( min.*)?$/"],see:{t:"Making the rhythm visible",id:"s-making-the-rhythm-visible"},near:[{k:"ans",v:"300",html:"That is right in seconds. The task asks for minutes."},{k:"ans",v:"36",html:"That is the number of reports. Divide 180 minutes by it."}],hints:["Three hours have 180 minutes.","180 divided by 36 is <strong>5</strong>"],learnHtml:"The number you write into the report is the average. It helps others to look for the same thing in their own network.",answer:{v:"5"},titleHtml:"Every how many minutes does the program report, on average?"},{id:"jitter",title:"It is not exact, and that is on purpose. How long is the **shortest** pause between two reports, in whole seconds?",detail:"Filter the Client Hellos to this address, and show the time since the previous **displayed** packet",type:"answer_submitted",prompt:"Seconds",accept:["273","274","/^27[34]([.,]\\d+)?( ?s(ec(onds?)?)?)?$/"],see:{t:"Making the rhythm visible",id:"s-making-the-rhythm-visible"},near:[{k:"ans",v:"0",html:"The first packet has no predecessor. Take the next one."},{k:"ans",v:"300",html:"That is about the average. Sort the column Time."}],hints:["Filter <code>tls.handshake.type == 1 &amp;&amp; ip.dst == 198.51.100.177</code>, then View &gt; Time Display Format &gt; Seconds Since Previous Displayed Packet.","Click the title Time to sort. The very first one has 0, it has no predecessor.","<strong>273</strong> seconds, and the longest ones are around 325"],learnHtml:"A rule like &quot;alarm for connections every 300 seconds&quot; would find nothing here. No pause is exactly as long as the one before.",answer:{v:"273"},titleHtml:"It is not exact, and that is on purpose. How long is the <strong>shortest</strong> pause between two reports, in whole seconds?",detailHtml:"Filter the Client Hellos to this address, and show the time since the previous <strong>displayed</strong> packet"},{id:"order",title:"Nearly all connections have the same size. In one of them the server sent much more. At what time (UTC)?",type:"answer_submitted",prompt:"Time, like 09:35",accept:["10:41","/^10:41(:\\d\\d.*)?$/"],see:{t:"Making the rhythm visible",id:"s-making-the-rhythm-visible"},near:[{k:"ans",v:"11:02",html:"Something happens then, too, but in the DNS. When did the server send more than usual?"},{k:"ans",v:"11:41",html:"Your clock may show another time zone. Choose UTC Time of Day."}],hints:["Statistics &gt; Conversations, tab TCP, and sort by Bytes.","Or filter <code>ip.src == 198.51.100.177 &amp;&amp; frame.len &gt; 1500</code>, with View &gt; Time Display Format &gt; UTC Time of Day.","<strong>10:41</strong>"],learnHtml:"35 times the server said &quot;nothing to do&quot;, in the same few bytes. Once it had more to say. You cannot read it, but you can look at what Tyler&#39;s computer did afterwards.",answer:{v:"10:41"},titleHtml:"Nearly all connections have the same size. In one of them the server sent much more. At what time (UTC)?"},{id:"honest",title:"Rhythm alone is no crime. Which of our computers asks www.quayweather.example **every ten minutes**, because of a weather widget?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.44","lily"],see:{t:"Honest rhythms",id:"s-honest-rhythms"},near:[{k:"ans",v:"10.20.4.70",html:"That is the camera at the gate. It has a rhythm, too, but it talks to web01."},{k:"ans",v:"10.20.4.45",html:"That is Tyler. Who visits the weather website?"}],hints:["Filter <code>tls.handshake.extensions_server_name == &quot;www.quayweather.example&quot;</code>.","One address appears again and again, always at the same distance.","<strong>10.20.4.44</strong>, Lily&#39;s computer"],learnHtml:"If you reported everything with a rhythm, nobody would listen to you after a week. Get to know the honest ones, and put them on a list.",answer:{v:"10.20.4.44"},titleHtml:'Rhythm alone is no crime. Which of our computers asks <a href="http://www.quayweather.example" target="_blank" rel="noopener noreferrer">www.quayweather.example</a> <strong>every ten minutes</strong>, because of a weather widget?'},{id:"long",title:"Twenty minutes after the order, something odd happens in the DNS. Filter `dns.qry.name.len > 60`. Which **record type** do these questions ask for?",type:"answer_submitted",prompt:"Record type",accept:["txt"],see:{t:"Data inside of names",id:"s-data-inside-of-names"},near:[{k:"ans",v:"a",html:"Most questions of the day ask for A. Look at the long ones."}],hints:["Filter <code>dns.qry.name.len &gt; 60</code>, and look at the column Info.","Behind &quot;Standard query&quot; stands a number, and then the type.","<strong>TXT</strong>, a type for free text"],learnHtml:"At 10:41 came the order, at 11:02 the answer begins. It does not go to 198.51.100.177 at all. It goes, very innocently, to our own name server.",answer:{v:"txt"},titleHtml:"Twenty minutes after the order, something odd happens in the DNS. Filter <code>dns.qry.name.len &gt; 60</code>. Which <strong>record type</strong> do these questions ask for?"},{id:"chars",title:"How many characters does the longest of these names have (`dns.qry.name.len`)?",type:"answer_submitted",prompt:"Number",accept:["145"],see:{t:"Data inside of names",id:"s-data-inside-of-names"},near:[{k:"ans",v:"253",html:"That is the most that is allowed. What do these names have?"},{k:"ans",v:"60",html:"That is one part between two dots. The field for the whole name is <code>dns.qry.name.len</code>."}],hints:["Open such a packet: Domain Name System, Queries, then the question. There stands <code>[Name Length: ...]</code>.","<strong>145</strong>"],learnHtml:"Nobody would type such a name. The longest honest name of this morning has 29 characters.",answer:{v:"145"},titleHtml:"How many characters does the longest of these names have (<code>dns.qry.name.len</code>)?"},{id:"decode",title:"The first two parts of each name are hexadecimal text. Put them together in the terminal and decode them with `xxd -r -p`. What is the **name of the file** in the first line?",type:"answer_submitted",prompt:"File name",accept:["customers-2027.csv"],see:{t:"Decoding",id:"s-decoding"},near:[{k:"cmd",re:"^(?!.*flags\\.response).*xxd",fl:"",html:"Each piece appears twice, in the question and in the answer. Add <code>&amp;&amp; dns.flags.response == 0</code>."},{k:"cmd",re:"dns\\.qry\\.name *$",fl:"",html:"These are the pieces. Now cut, join and decode them: <code>| sed &#39;s/\\.x\\..*//&#39; | tr -d &#39;.\\n&#39; | xxd -r -p</code>"}],hints:["First only the names: <code>tshark -r /srv/captures/thursday-morning.pcap -Y &#39;dns.qry.name.len &gt; 60 &amp;&amp; dns.flags.response == 0&#39; -T fields -e dns.qry.name</code>","Then add <code>| sed &#39;s/\\.x\\..*//&#39; | tr -d &#39;.\\n&#39; | xxd -r -p | head</code>","The first line is <strong>customers-2027.csv</strong>"],learnHtml:"Hexadecimal text is no encryption, only another way of writing. Whoever has the recording can read it. This is your chance to find out exactly what is lost.",answer:{v:"customers-2027.csv"},titleHtml:"The first two parts of each name are hexadecimal text. Put them together in the terminal and decode them with <code>xxd -r -p</code>. What is the <strong>name of the file</strong> in the first line?"},{id:"lines",title:"How many **customers** are in the decoded list? The first two lines are the file name and the titles",type:"answer_submitted",prompt:"Number",accept:["40","forty"],see:{t:"Decoding",id:"s-decoding"},near:[{k:"ans",v:"42",html:"The first two lines are not customers."},{k:"ans",v:"21",html:"That is the number of DNS questions. Decode them, and count the lines."}],hints:["Leave out the first two lines with <code>tail -n +3</code>, and count with <code>wc -l</code>.","<strong>40</strong> customers"],learnHtml:"Now you know not only that something was stolen, but what. Mary can call these customers, before somebody else does.",answer:{v:"40"},titleHtml:"How many <strong>customers</strong> are in the decoded list? The first two lines are the file name and the titles"},{id:"button",title:"Next time you want to see it with one click. Make a **filter button** for the fingerprint (`tls.handshake.ja4 contains ...`), or for long DNS names",type:"simulated_state",condition:"pk.button ~ /ja4|dns\\.qry\\.name\\.len/",see:{t:"The fingerprint comes back",id:"s-the-fingerprint-comes-back"},near:[{k:"if",cond:"pk.filter ~ /ja4|name\\.len/ && !pk.button",html:"The filter is there. Now the plus at the right end of the line."}],hints:["Type <code>tls.handshake.ja4 contains &quot;f57a46bbacb6_97f8aa674fd9&quot;</code> into the filter line.","Click the <strong>plus</strong> at the right end of the line, type a name such as Beacon, then OK."],learnHtml:"A find is worth more if the next person does not have to search for it. A button in the filter line is the smallest form of a detection rule.",answer:{steps:["Click the <strong>plus</strong> at the right end of the line, type a name such as Beacon, then OK."]},titleHtml:"Next time you want to see it with one click. Make a <strong>filter button</strong> for the fingerprint (<code>tls.handshake.ja4 contains ...</code>), or for long DNS names"}],flags:[],quiz:[{id:"q1",prompt:"What is a beacon?",options:["A harmless signal of the switch","The first packet of each connection","A program that asks its owner for orders","A flood of packets that stops a whole server"],correct:2,explanation:"Most of the time the answer is: nothing to do. This rhythm is what you look for.",promptHtml:"What is a beacon?",optionsHtml:["A harmless signal of the switch","The first packet of each connection","A program that asks its owner for orders","A flood of packets that stops a whole server"],explHtml:"Most of the time the answer is: nothing to do. This rhythm is what you look for."},{id:"q2",prompt:"Why do such programs wait a slightly different time after each report?",options:["Servers refuse exact intervals","Because an exact rhythm would be found too easily","The line to the server is not always equally fast","Their clock is not exact"],correct:1,explanation:"This is called jitter. In a graph or in a list of pauses, the average still stands out.",promptHtml:"Why do such programs wait a slightly different time after each report?",optionsHtml:["Servers refuse exact intervals","Because an exact rhythm would be found too easily","The line to the server is not always equally fast","Their clock is not exact"],explHtml:"This is called jitter. In a graph or in a list of pauses, the average still stands out."},{id:"q3",prompt:"A computer connects to the same server every 60 seconds, exactly. What do you do first?",options:["Nothing, because rhythms that are so exact are always harmless","Find out what the server is, and which program connects to it","Block all traffic every 60 seconds","Unplug the computer"],correct:1,explanation:"Cameras, clocks, monitoring and widgets do this all day. The destination, the name, the certificate and the program make the difference.",promptHtml:"A computer connects to the same server every 60 seconds, exactly. What do you do first?",optionsHtml:["Nothing, because rhythms that are so exact are always harmless","Find out what the server is, and which program connects to it","Block all traffic every 60 seconds","Unplug the computer"],explHtml:"Cameras, clocks, monitoring and widgets do this all day. The destination, the name, the certificate and the program make the difference."},{id:"q4",prompt:"How can data leave a network inside DNS questions, if the computers may talk only to their own name server?",options:["The own name server passes the question on to the server of the domain","The computer sends the data to port 53 of the router","The data stands in the source address","It cannot"],correct:0,explanation:"Whoever owns the domain gets all questions for names below it. So the own name server does the delivery, without wanting to.",promptHtml:"How can data leave a network inside DNS questions, if the computers may talk only to their own name server?",optionsHtml:["The own name server passes the question on to the server of the domain","The computer sends the data to port 53 of the router","The data stands in the source address","It cannot"],explHtml:"Whoever owns the domain gets all questions for names below it. So the own name server does the delivery, without wanting to."},{id:"q5",prompt:"Which sign points most clearly to a DNS tunnel?",options:["A question that is repeated after five seconds, at another server","Answers with several addresses","Many long names with random-looking parts below one domain","Many questions for www names in the morning"],correct:2,explanation:"Long, never repeated, all below the same domain, and often of the type TXT or NULL.",promptHtml:"Which sign points most clearly to a DNS tunnel?",optionsHtml:["A question that is repeated after five seconds, at another server","Answers with several addresses","Many long names with random-looking parts below one domain","Many questions for www names in the morning"],explHtml:"Long, never repeated, all below the same domain, and often of the type TXT or NULL."}],groups:[{title:"The heartbeat",checks:["back","name","count","graph","every","jitter","order"]},{title:"The honest ones",checks:["honest"]},{title:"Inside of names",checks:["long","chars","decode","lines","button"]}],walk:`<ol>
<li>Filter <code>tls.handshake.ja4 contains &quot;f57a46bbacb6_97f8aa674fd9&quot;</code>, column Destination</li>
<li>In the column Info, behind SNI</li>
<li>The status line counts them</li>
<li>Statistics &gt; I/O Graphs, interval 1 min, the button with the plus, then the filter</li>
<li>Divide the three hours by the number, or count in the graph</li>
<li>Filter <code>tls.handshake.type == 1 &amp;&amp; ip.dst == 198.51.100.177</code>, View &gt; Time Display Format &gt; Seconds Since Previous Displayed Packet, then sort by Time</li>
<li>Statistics &gt; Conversations, TCP, sort by bytes. Or filter <code>ip.src == 198.51.100.177 &amp;&amp; frame.len &gt; 1500</code>, with the time of day</li>
<li>Filter <code>tls.handshake.extensions_server_name == &quot;www.quayweather.example&quot;</code></li>
<li>Filter <code>dns.qry.name.len &gt; 60</code>, look at Info</li>
<li>In the details of such a packet: <code>[Name Length: ...]</code></li>
<li>The commands from the section Decoding, then <code>| head</code></li>
<li>The same with <code>| tail -n +3 | wc -l</code></li>
<li>Type the filter, click the plus at the right end of the filter line, give it a name</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a beacon is, and how to see its rhythm</li>
<li>Which honest programs have a rhythm, too</li>
<li>How data can leave a network inside of names</li>
<li>How to build a filter from what you have found</li>
</ul>
<blockquote>
<p>The traffic in this lab is made up. No malicious program is on your computer, and the list that you decode is invented.</p>
</blockquote>
<h2 id="s-command-and-control">Command and control</h2>
<p>A malicious program inside a network wants orders. The firewall lets nobody in from outside, so the program goes <strong>out</strong>, like a browser, and asks: &quot;Is there something for me?&quot; The server behind it is called <strong>command and control</strong>, short <strong>C2</strong>. The regular question is the <strong>beacon</strong>, named after the light on the coast.</p>
<p>Most of the day the answer is &quot;nothing&quot;. So a beacon looks like this:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Property</th>
<th>Typical</th>
</tr>
</thead>
<tbody><tr>
<td>Destination</td>
<td>Always the same, and nobody else in the house talks to it</td>
</tr>
<tr>
<td>Rhythm</td>
<td>Every 60 seconds, 5 minutes or an hour, day and night</td>
</tr>
<tr>
<td>Size</td>
<td>Nearly the same each time, and small</td>
</tr>
<tr>
<td>Program</td>
<td>A fingerprint (JA4) that no browser has</td>
</tr>
<tr>
<td>Name, certificate</td>
<td>New domain, certificate issued by itself or only days old</td>
</tr>
</tbody></table></div>
<p>A single property proves nothing. Three or four together are a case.</p>
<h2 id="s-making-the-rhythm-visible">Making the rhythm visible</h2>
<p>Two views help:</p>
<p><strong>The I/O graph.</strong> Choose an interval that is shorter than the rhythm, and a filter for one destination. People make hills and gaps, programs make a comb.</p>
<p><strong>The list of pauses.</strong> Filter only the beginnings of the connections, such as <code>tls.handshake.type == 1 &amp;&amp; ip.dst == ...</code>, and choose View &gt; Time Display Format &gt; <strong>Seconds Since Previous Displayed Packet</strong>. Now the column Time shows the pauses.</p>
<p>Many programs change each pause a little on purpose, for example by ten percent. This is called <strong>jitter</strong>. The single pauses then differ, but the average stays.</p>
<p>Look also for the exception. If one answer is much larger than all others, it probably was an <strong>order</strong>, or a new part of the program. Write down the time: whatever happens on this computer afterwards belongs to it.</p>
<h2 id="s-honest-rhythms">Honest rhythms</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Who</th>
<th>How often</th>
</tr>
</thead>
<tbody><tr>
<td>Clocks (NTP)</td>
<td>Every 64 to 1024 seconds</td>
</tr>
<tr>
<td>Cameras, sensors, monitoring</td>
<td>Every 10 to 300 seconds</td>
</tr>
<tr>
<td>Mail programs, chat, widgets</td>
<td>Every minute to every hour</td>
</tr>
<tr>
<td>Updates</td>
<td>Every few hours</td>
</tr>
</tbody></table></div>
<p>So ask: what is the destination, which program is it, and since when does it do that? Write the known ones on a list. What remains is short.</p>
<h2 id="s-the-fingerprint-comes-back">The fingerprint comes back</h2>
<p>A blocked address costs the attacker nothing, he takes the next one. A new domain costs a few pounds. To change the way in which his program speaks TLS, he must change the program. Remember lab 9:</p>
<pre><code>t13i130800_f57a46bbacb6_97f8aa674fd9     Friday, without a name
t13d130900_f57a46bbacb6_97f8aa674fd9     today, with a name
</code></pre>
<p>Only the first part is different: <code>d</code> instead of <code>i</code>, and one extension more, the SNI. The hashes of the ciphers and of the other extensions are the same. So search for the end, not for the whole value.</p>
<h2 id="s-data-inside-of-names">Data inside of names</h2>
<p>Many companies let their computers talk only to a few places, but DNS must work everywhere. That is what a <strong>DNS tunnel</strong> uses:</p>
<ol>
<li>The program asks for <code>&lt;piece of data&gt;.x.bad-domain.example</code></li>
<li>The own name server does not know this name, and asks the server of bad-domain.example</li>
<li>This server belongs to the attacker. He writes the name into a file, piece by piece</li>
<li>In the answer, for example of the type <strong>TXT</strong>, he can send something back</li>
</ol>
<p>A name may have up to 253 characters, and each part between two dots up to 63. The pieces are written as hexadecimal text or Base32, because names know only letters, digits and hyphens.</p>
<p>How to see it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Filter or tool</th>
</tr>
</thead>
<tbody><tr>
<td>Very long names</td>
<td><code>dns.qry.name.len &gt; 60</code></td>
</tr>
<tr>
<td>Rare types</td>
<td><code>dns.qry.type == 16</code> (TXT), 10 (NULL)</td>
</tr>
<tr>
<td>Hundreds of different names below one domain</td>
<td>Statistics &gt; DNS</td>
</tr>
<tr>
<td>Much more DNS than usual from one computer</td>
<td>Statistics &gt; Conversations, UDP</td>
</tr>
</tbody></table></div>
<p>Some honest programs use long names, too, such as virus scanners and mail filters, which ask for hashes. Again, the domain decides.</p>
<h2 id="s-decoding">Decoding</h2>
<p>On the command line, tools fit together like building blocks:</p>
<pre><code>tshark -r file.pcap -Y &#39;dns.qry.name.len &gt; 60 &amp;&amp; dns.flags.response == 0&#39; -T fields -e dns.qry.name
        | sed &#39;s/\\.x\\..*//&#39;      cut off everything from .x. on
        | tr -d &#39;.\\n&#39;            remove dots and line ends
        | xxd -r -p              from hexadecimal to text
</code></pre>
<p>Write it in one line. <code>dns.flags.response == 0</code> is important, or you get each piece twice.</p>
<h2 id="s-what-helps">What helps</h2>
<ul>
<li>Computers may ask only your own DNS server, and it writes a log of all questions</li>
<li>An alarm for long names and for domains that are only a few days old</li>
<li>A proxy that lets only known programs out</li>
<li>When you find a beacon: do not block it at once. Record, look for the <strong>same fingerprint on other computers</strong>, then separate all of them at the same time</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1071/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Application Layer Protocol, DNS (T1071.004)</a></li>
<li><a href="https://attack.mitre.org/techniques/T1048/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Exfiltration Over Alternative Protocol (T1048)</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1035" target="_blank" rel="noopener noreferrer">RFC 1035: Domain names, size limits in section 2.3.4</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"13-theft-and-movement",title:"One hour at night: from computer to computer, and out",summary:"The drawings of the new quay were offered to somebody else. The recording of one night shows how they left. You read it backwards, from the exit to the first computer, and learn the pattern of moving inside a network.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["exfiltration","lateral movement","smb","timeline","incident response"],objectives:["Find data that leaves the network and tell it from a backup","Read SMB: shares, accounts, files and errors","Follow an intruder from computer to computer","Write a timeline that others can use"],standards:{mitre_attack:["T1021.002","T1110","T1039","T1567","T1570"],nist:["SP 800-61","SP 800-86"],cis:["Control 3","Control 5","Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","report","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Somebody has our drawings",body:"Mary: a customer called. Somebody has offered him the drawings of Quay North. They are only on files01, in the share management, and only I can read it! I was at home on Friday night. Please look into the recording.",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`friday-night.pcap   Friday 11 December 2026, 01:00 to 02:00 (UTC), mirror port of sw1

10.20.4.2 dns1   .20 web01   .30 files01   .70 cam1
.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
Nobody was in the office. The computers stay on for updates.

Known and good:
  198.51.100.210  vault.ropewalk-backup.example, backup of files01, every night at 01:05
Known and bad, from the days before:
  198.51.100.177  cdn.tidewater-metrics.example
  JA4 ends with   f57a46bbacb6_97f8aa674fd9

jason is the account of the administrator. He was on holiday.
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/friday-night.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/friday-night.pcap",scene:"theft",at:"2026-12-11T01:00:00Z"}]}},report:{title:"What happened on Friday night",intro:"The chain in the right order, for Mary and for the people who set up the computers again.",fields:[{label:"Which computer was the first, where the intruder already was?",options:["10.20.4.41 (Mary)","10.20.4.45 (Tyler)","10.20.4.30 (files01)","10.20.4.46 (Owen)"],accept:["10.20.4.45 (Tyler)"],wrong:"Which computer reported to 198.51.100.177 from the beginning of the hour on?"},{label:"What was the first reaction to the order of 01:11?",options:["The drawings were sent out","Mary's computer was attacked","Tyler's account tried the share management, and was refused","The backup was started"],accept:["Tyler's account tried the share management, and was refused"],wrong:"Look at the SMB packets at 01:13."},{label:"How did the intruder get onto Mary's computer?",options:["With a hole in Windows","With the password of Mary","Mary opened an attachment","With the account jason, whose password also worked there"],accept:["With the account jason, whose password also worked there"],wrong:"Whose name stands in the successful Session Setup at 01:16?"},{label:"Why did files01 give the drawings away?",options:["The request came from Mary's computer with Mary's account, and she is allowed to read them","The share is open for everybody","files01 had no password","The firewall was switched off"],accept:["The request came from Mary's computer with Mary's account, and she is allowed to read them"],wrong:"Which account read the files at 01:31? For the server, everything was in order."},{label:"Which computers must be set up again?",options:["Only Tyler's","Only Mary's","Tyler's and Mary's","All computers with a failed login"],accept:["Tyler's and Mary's"],wrong:"On which computers does the unknown program report? A refused login leaves no program behind."},{label:"What would have stopped the jump to Mary's computer?",options:["A larger disk on files01","No common administrator password, and no SMB from one desk to another","A longer password for Mary","A backup at another time"],accept:["No common administrator password, and no SMB from one desk to another"],wrong:"Which way did the intruder take, and with which account?"}],success:"Mary: thank you. Now I can tell the customer the truth. Jason has changed all passwords, and desks can no longer talk to desks."},checks:[{id:"backup",title:"Data has left the house. Open **Statistics > Conversations**, IPv4, and sort by bytes. The largest amount goes to an address that is **known and good**. Which one?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.210"],see:{t:"Three questions about each upload",id:"s-three-questions-about-each-upload"},near:[{k:"ans",v:"10.20.4.30",html:"That is files01, the sender. Which address outside receives it?"}],hints:["Statistics &gt; Conversations, tab IPv4, click the title Bytes until the largest is at the top.","files01 sends more than 900 kilobytes to an address. Look it up in <code>/srv/captures/README.txt</code>.","<strong>198.51.100.210</strong>, the nightly backup"],learnHtml:"Begin with the overview, and with the largest line. Then ask whether you know it. Many false alarms end here.",answer:{v:"198.51.100.210"},titleHtml:"Data has left the house. Open <strong>Statistics &gt; Conversations</strong>, IPv4, and sort by bytes. The largest amount goes to an address that is <strong>known and good</strong>. Which one?"},{id:"drop",title:"Another address outside received nearly 200 kilobytes, and nobody knows it. Which one?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.142"],see:{t:"Three questions about each upload",id:"s-three-questions-about-each-upload"},near:[{k:"ans",v:"198.51.100.177",html:"That is the known bad one. It received only little. Look for the larger amount."},{k:"ans",v:"198.51.100.80",html:"That address sends updates to us. The bytes flow the other way."}],hints:["Go down the list. Which address outside has the most bytes after the backup?","The direction matters: 186 kilobytes went out, only 6 came back.","<strong>203.0.113.142</strong>"],learnHtml:"Without the known one, the list is short. Two addresses outside are left that Mary&#39;s computer has talked to at length. One of them you know from the days before. The other one is new.",answer:{v:"203.0.113.142"},titleHtml:"Another address outside received nearly 200 kilobytes, and nobody knows it. Which one?"},{id:"from",title:"Which computer of ours has sent the data there?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.41","mary"],see:{t:"Three questions about each upload",id:"s-three-questions-about-each-upload"},near:[{k:"ans",v:"10.20.4.30",html:"files01 sends only the backup. Look at the line of 203.0.113.142."}],hints:["The other address in the same line.","<strong>10.20.4.41</strong>, Mary&#39;s computer"],learnHtml:"A desk, not a server. And its owner was at home and asleep, more than an hour after midnight.",answer:{v:"10.20.4.41"},titleHtml:"Which computer of ours has sent the data there?"},{id:"when",title:"At what time (UTC) did this upload begin?",type:"answer_submitted",prompt:"Time, like 01:20",accept:["01:44","/^0?1:44(:\\d\\d.*)?$/"],see:{t:"Three questions about each upload",id:"s-three-questions-about-each-upload"},near:[{k:"ans",v:"02:44",html:"This may be your local time. Choose UTC Time of Day."}],hints:["Filter <code>ip.addr == 203.0.113.142</code>, then View &gt; Time Display Format &gt; UTC Time of Day.","<strong>01:44</strong>"],learnHtml:"Write down the time. From here you go backwards, and each step needs its place in the timeline.",answer:{v:"01:44"},titleHtml:"At what time (UTC) did this upload begin?"},{id:"share",title:"Now backwards. Thirteen minutes earlier this computer opened a share of files01. Filter `smb2 && ip.src == 10.20.4.41 && ip.dst == 10.20.4.30`. What is the name of the share?",type:"answer_submitted",prompt:"Share",accept:["management","\\\\files01\\management","files01\\management","//files01/management"],see:{t:"Reading SMB",id:"s-reading-smb"},near:[{k:"ans",v:"projects",html:"That was Tyler&#39;s account at 01:13. Look at the source 10.20.4.41."},{k:"ans",v:"admin$",html:"That share is on Mary&#39;s own computer. Look at what her computer opened on files01."}],hints:["Filter <code>smb2 &amp;&amp; ip.src == 10.20.4.41 &amp;&amp; ip.dst == 10.20.4.30</code>, and look for <strong>Tree Connect</strong>.","The name stands behind the server: <code>\\\\FILES01\\...</code>","<strong>management</strong>, the share that only Mary may read"],learnHtml:"What goes out must first come in. Mary&#39;s computer talks to files01 at 01:31, and SMB without encryption tells you everything about it.",answer:{v:"management"},titleHtml:"Now backwards. Thirteen minutes earlier this computer opened a share of files01. Filter <code>smb2 &amp;&amp; ip.src == 10.20.4.41 &amp;&amp; ip.dst == 10.20.4.30</code>. What is the name of the share?"},{id:"files",title:"How many files did it **read** there (Read Request, `smb2.cmd == 8`)?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Reading SMB",id:"s-reading-smb"},near:[{k:"ans",v:"6",html:"Six files are in the folder. How many were read?"},{k:"ans",v:"10",html:"These are requests and answers. Add the source address."}],hints:["<code>smb2.cmd == 8 &amp;&amp; ip.src == 10.20.4.41</code> shows the Read Requests.","Three drawings, a report about the soil and an offer.","<strong>5</strong> files. The holiday list was in the folder, too, but nobody wanted it."],learnHtml:"Now you can say exactly what is lost. That is worth much: the customer, the insurance and perhaps the police will ask.",answer:{v:"5"},titleHtml:"How many files did it <strong>read</strong> there (Read Request, <code>smb2.cmd == 8</code>)?"},{id:"infected",title:"Mary was at home. So is there a program? Look for the fingerprint: when did Mary's computer **first** say hello with a JA4 that ends with `97f8aa674fd9`?",type:"answer_submitted",prompt:"Time, like 01:20",accept:["01:24","/^0?1:24(:\\d\\d.*)?$/"],see:{t:"Working backwards",id:"s-working-backwards"},near:[{k:"ans",v:"01:01",html:"That is Tyler&#39;s computer, which has had the program for longer. Add <code>&amp;&amp; ip.src == 10.20.4.41</code>."}],hints:["<code>tls.handshake.ja4 contains &quot;97f8aa674fd9&quot; &amp;&amp; ip.src == 10.20.4.41</code>","Look at the first line, with UTC Time of Day.","<strong>01:24</strong>, and never before"],learnHtml:"Mary did not do it, so something else on her computer did. You know the fingerprint of the program from Tyler&#39;s computer. Does it speak here, too?",answer:{v:"01:24"},titleHtml:"Mary was at home. So is there a program? Look for the fingerprint: when did Mary&#39;s computer <strong>first</strong> say hello with a JA4 that ends with <code>97f8aa674fd9</code>?"},{id:"source",title:"Who was on Mary's computer shortly **before** that? Filter `smb2 && ip.dst == 10.20.4.41 && tcp.dstport == 445`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.45","tyler"],see:{t:"From desk to desk",id:"s-from-desk-to-desk"},near:[{k:"ans",v:"10.20.4.30",html:"Mary&#39;s computer went to files01 itself. Who came <strong>to</strong> port 445 of her computer?"}],hints:["Filter <code>smb2 &amp;&amp; ip.dst == 10.20.4.41 &amp;&amp; tcp.dstport == 445</code>.","A desk talks to another desk, at night.","<strong>10.20.4.45</strong>, Tyler&#39;s computer"],learnHtml:"At 01:24 the program speaks for the first time. So it arrived shortly before. Who had an open connection to this computer?",answer:{v:"10.20.4.45"},titleHtml:"Who was on Mary&#39;s computer shortly <strong>before</strong> that? Filter <code>smb2 &amp;&amp; ip.dst == 10.20.4.41 &amp;&amp; tcp.dstport == 445</code>"},{id:"account",title:"With which **account** did it sign in there?",type:"answer_submitted",prompt:"Account",accept:["jason","harbourline\\jason"],see:{t:"Reading SMB",id:"s-reading-smb"},near:[{k:"ans",v:"mary",html:"Her account was used later, on files01. Who signed in on <strong>her</strong> computer?"},{k:"ans",v:"tyler",html:"The program is on Tyler&#39;s computer, but it used another account here."}],hints:["In the same list, look at Session Setup with <code>NTLMSSP_AUTH, User:</code>.","<strong>jason</strong>, the administrator"],learnHtml:"Not Mary&#39;s account and not Tyler&#39;s. The one that was used here can do everything, on every computer. And its owner was on holiday.",answer:{v:"jason"},titleHtml:"With which <strong>account</strong> did it sign in there?"},{id:"failed",title:"Before it worked, the password was wrong several times, on several computers. Count the answers with `STATUS_LOGON_FAILURE` (0xc000006d)",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Reading SMB",id:"s-reading-smb"},near:[{k:"ans",v:"1",html:"That is access denied, for the share management. Search for the number 0xc000006d."},{k:"ans",v:"8",html:"One of the eight attempts worked. Count the failures."}],hints:["<code>smb2.nt_status == 0xc000006d</code>","Three computers with two failures each, and one with a single one before it worked.","<strong>7</strong>"],learnHtml:"The program did not know the password. It tried a few on each computer, and on the fourth one it was lucky. An alarm at the third failure would have rung at 01:15.",answer:{v:"7"},titleHtml:"Before it worked, the password was wrong several times, on several computers. Count the answers with <code>STATUS_LOGON_FAILURE</code> (0xc000006d)"},{id:"tool",title:"Then a file was **written** to Mary's computer, into the share `ADMIN$`. What is it called?",type:"answer_submitted",prompt:"File name",accept:["winhlp.exe","temp\\winhlp.exe"],see:{t:"From desk to desk",id:"s-from-desk-to-desk"},near:[{k:"ans",v:"notes.txt",html:"That was read at 01:13, on files01. Look for a Write Request."}],hints:["Write Requests have the number 9: <code>smb2.cmd == 9</code>.","The name ends with .exe and looks like a help program of Windows.","<strong>winhlp.exe</strong>, in the folder Temp"],learnHtml:"Now the new link of the chain is made. The share ADMIN$ leads into the folder of Windows itself. Eight minutes later the computer reports outwards.",answer:{v:"winhlp.exe"},titleHtml:"Then a file was <strong>written</strong> to Mary&#39;s computer, into the share <code>ADMIN$</code>. What is it called?"},{id:"save",title:"Take this file out of the recording as evidence, to `/home/learner/winhlp.exe`: **File > Export Objects > SMB**. Never start such a file",type:"simulated_state",condition:"has(/home/learner/winhlp.exe, /^This is not a program/)",see:{t:"Reading SMB",id:"s-reading-smb"},near:[{k:"if",cond:"pk.objects == http",html:"This is the list for HTTP. File &gt; Export Objects &gt; SMB."}],hints:["File &gt; Export Objects &gt; <strong>SMB...</strong>, and choose the line winhlp.exe.","Click Save, and type <code>/home/learner/winhlp.exe</code>.","Or <code>tshark -r /srv/captures/friday-night.pcap -q --export-objects smb,.</code> in the home folder"],learnHtml:"The file is complete in the recording. With it, or with its hash, others can check whether they have it, too. Handle it like poison: save it, name it, never start it.",answer:{cmds:["tshark -r /srv/captures/friday-night.pcap -q --export-objects smb,/home/learner"]},titleHtml:"Take this file out of the recording as evidence, to <code>/home/learner/winhlp.exe</code>: <strong>File &gt; Export Objects &gt; SMB</strong>. Never start such a file"},{id:"rep",title:"Write the **report**: the whole chain in the right order",type:"simulated_state",condition:"report.ok",see:{t:"Working backwards",id:"s-working-backwards"},near:[],hints:["Your times: 01:11 order, 01:13 share refused, 01:15 passwords, 01:16 file written, 01:24 first report of the second computer, 01:31 files read, 01:44 upload.","Two computers have the program. One account had the same password in two places.","The server saw <strong>Mary&#39;s account on Mary&#39;s computer</strong>, so for it everything was in order."],learnHtml:"Now turn your list round. The first step comes first, and each step explains the next. This is the moment in which single finds become a story that others can follow.",answer:{steps:["The server saw <strong>Mary&#39;s account on Mary&#39;s computer</strong>, so for it everything was in order."]},titleHtml:"Write the <strong>report</strong>: the whole chain in the right order"}],flags:[],quiz:[{id:"q1",prompt:"The largest upload of the night was harmless. What is the lesson?",options:["Backups should be forbidden","Know the normal traffic of your network, then look at the rest","Only small uploads are dangerous, because they are easy to hide","Large uploads are always harmless"],correct:1,explanation:"A list of known transfers, with time and destination, turns a guess into a search.",promptHtml:"The largest upload of the night was harmless. What is the lesson?",optionsHtml:["Backups should be forbidden","Know the normal traffic of your network, then look at the rest","Only small uploads are dangerous, because they are easy to hide","Large uploads are always harmless"],explHtml:"A list of known transfers, with time and destination, turns a guess into a search."},{id:"q2",prompt:"What is lateral movement?",options:["The change from one IP address to another","An intruder goes from one computer inside to the next","Moving a server into another room","Data that leaves the network"],correct:1,explanation:"The first computer is seldom the goal. From there the intruder looks for accounts and ways that lead further.",promptHtml:"What is lateral movement?",optionsHtml:["The change from one IP address to another","An intruder goes from one computer inside to the next","Moving a server into another room","Data that leaves the network"],explHtml:"The first computer is seldom the goal. From there the intruder looks for accounts and ways that lead further."},{id:"q3",prompt:"SMB connections from one desk to another desk, at night. Why is this remarkable?",options:["SMB is always an attack","Desks normally talk to servers, seldom to each other","Desks lose their IP address at night, so it must be forged","SMB works only by day"],correct:1,explanation:"This is why a rule that forbids SMB, RDP and SSH between desks costs little and stops much.",promptHtml:"SMB connections from one desk to another desk, at night. Why is this remarkable?",optionsHtml:["SMB is always an attack","Desks normally talk to servers, seldom to each other","Desks lose their IP address at night, so it must be forged","SMB works only by day"],explHtml:"This is why a rule that forbids SMB, RDP and SSH between desks costs little and stops much."},{id:"q4",prompt:"The server let Mary's account read the drawings. Did it make a mistake?",options:["No, because the drawings were not secret","No, it saw a valid account with the right permissions","Yes, it was the wrong share","Yes, it should have checked the time"],correct:1,explanation:"Permissions cannot tell who sits behind an account. That needs a second factor, or somebody who notices unusual access.",promptHtml:"The server let Mary&#39;s account read the drawings. Did it make a mistake?",optionsHtml:["No, because the drawings were not secret","No, it saw a valid account with the right permissions","Yes, it was the wrong share","Yes, it should have checked the time"],explHtml:"Permissions cannot tell who sits behind an account. That needs a second factor, or somebody who notices unusual access."},{id:"q5",prompt:"You find a malicious program on one computer. What do you do before you set it up again?",options:["Search the network for the same pattern on other computers","Delete all recordings","Tell the attacker to stop","Copy the program to your own computer, and start it to see what it does"],correct:0,explanation:"Here a second computer had the same program. Whoever cleans only one has to begin again next week.",promptHtml:"You find a malicious program on one computer. What do you do before you set it up again?",optionsHtml:["Search the network for the same pattern on other computers","Delete all recordings","Tell the attacker to stop","Copy the program to your own computer, and start it to see what it does"],explHtml:"Here a second computer had the same program. Whoever cleans only one has to begin again next week."}],groups:[{title:"The exit",checks:["backup","drop","from","when"]},{title:"Where it came from",checks:["share","files","infected"]},{title:"The way in",checks:["source","account","failed","tool","save","rep"]}],walk:`<ol>
<li>Statistics &gt; Conversations, IPv4, sort by Bytes. Compare with <code>/srv/captures/README.txt</code></li>
<li>Go down the list, only addresses outside</li>
<li>The other address in the same line</li>
<li>Filter this address, View &gt; Time Display Format &gt; UTC Time of Day</li>
<li>Filter <code>smb2 &amp;&amp; ip.src == 10.20.4.41 &amp;&amp; ip.dst == 10.20.4.30</code>, look for Tree Connect</li>
<li>Filter <code>smb2.cmd == 8 &amp;&amp; ip.src == 10.20.4.41</code></li>
<li>Filter <code>tls.handshake.ja4 contains &quot;97f8aa674fd9&quot; &amp;&amp; ip.src == 10.20.4.41</code></li>
<li>Filter <code>smb2 &amp;&amp; ip.dst == 10.20.4.41 &amp;&amp; tcp.dstport == 445</code></li>
<li>In the same list, the Session Setup with NTLMSSP_AUTH</li>
<li>Filter <code>smb2.nt_status == 0xc000006d</code></li>
<li>Filter <code>smb2.cmd == 9</code></li>
<li>File &gt; Export Objects &gt; SMB, choose the file, Save, and type the full path</li>
<li>Put your notes in order, then open the app Report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To find data that leaves the network</li>
<li>To read SMB in a recording: who, where, which file, which error</li>
<li>How intruders move from one computer to the next, and how that looks</li>
<li>To work backwards, and to write a timeline</li>
</ul>
<blockquote>
<p>The files in this recording are random bytes and short notes. The &quot;program&quot; that you export is a text file.</p>
</blockquote>
<h2 id="s-three-questions-about-each-upload">Three questions about each upload</h2>
<p>A theft over the network is called <strong>exfiltration</strong>. It has one thing in common with every backup and every video call: many bytes go from the inside to the outside. So ask:</p>
<ol>
<li><strong>Who receives it?</strong> Known and expected, or new?</li>
<li><strong>Who sends it?</strong> A server with this job, or a desk?</li>
<li><strong>When, and how much?</strong> In working hours, or at 01:44?</li>
</ol>
<p><strong>Statistics &gt; Conversations</strong> answers all three. Mind the direction: the columns A to B and B to A are separate. A download of 200 MB is a video. An <em>upload</em> of 200 MB from a desk needs an explanation.</p>
<p>The content is usually encrypted, and often packed before that. But the <strong>amount</strong> remains. If somebody reads 174 kilobytes from a server and shortly afterwards a little more goes out, you know enough to go on.</p>
<h2 id="s-reading-smb">Reading SMB</h2>
<p>SMB is the protocol of shared folders on Windows. You know it from module 11. In a recording you see this order:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th><code>smb2.cmd</code></th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td>Negotiate</td>
<td>0</td>
<td>Which versions both sides can speak</td>
</tr>
<tr>
<td>Session Setup</td>
<td>1</td>
<td><strong>Which account</strong>: <code>NTLMSSP_AUTH, User: DOMAIN\\name</code></td>
</tr>
<tr>
<td>Tree Connect</td>
<td>3</td>
<td><strong>Which share</strong>: <code>\\\\SERVER\\share</code></td>
</tr>
<tr>
<td>Create</td>
<td>5</td>
<td>Open or make a <strong>file</strong>, with its name</td>
</tr>
<tr>
<td>Read, Write</td>
<td>8, 9</td>
<td>The content</td>
</tr>
<tr>
<td>Close</td>
<td>6</td>
<td>Done</td>
</tr>
</tbody></table></div>
<p>The answers carry a status:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Number</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>STATUS_SUCCESS</td>
<td>0</td>
<td>Done</td>
</tr>
<tr>
<td>STATUS_MORE_PROCESSING_REQUIRED</td>
<td>0xc0000016</td>
<td>Normal in the middle of a login</td>
</tr>
<tr>
<td>STATUS_LOGON_FAILURE</td>
<td>0xc000006d</td>
<td>Wrong name or password</td>
</tr>
<tr>
<td>STATUS_ACCESS_DENIED</td>
<td>0xc0000022</td>
<td>Known, but not allowed</td>
</tr>
</tbody></table></div>
<p>Without encryption (SMB 3 can do it), the files themselves are in the recording. <strong>File &gt; Export Objects &gt; SMB</strong> saves them.</p>
<h2 id="s-from-desk-to-desk">From desk to desk</h2>
<p>The first computer that an intruder controls is seldom the one with the treasure. So he looks around, collects accounts, and goes on. This is <strong>lateral movement</strong>. The typical ways are SMB with administrative shares, RDP (3389), SSH (22) and the remote administration of Windows (135, 5985).</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Why it is remarkable</th>
</tr>
</thead>
<tbody><tr>
<td>A desk opens SMB or RDP to <strong>another desk</strong></td>
<td>Desks talk to servers, seldom to each other</td>
</tr>
<tr>
<td>One account on several computers within a minute</td>
<td>People do not do that</td>
</tr>
<tr>
<td><code>ADMIN$</code> or <code>C$</code></td>
<td>Hidden shares, only for administration</td>
</tr>
<tr>
<td>A file with the ending .exe is written there, and the computer begins to report outwards</td>
<td>The next link of the chain</td>
</tr>
<tr>
<td>Logon failures on one computer after the other</td>
<td>Somebody tries a password everywhere</td>
</tr>
</tbody></table></div>
<p>Often one thing makes this possible: the <strong>same administrator password on all computers</strong>. Whoever has it once, has it everywhere.</p>
<h2 id="s-working-backwards">Working backwards</h2>
<p>You seldom find the beginning first. You find the end: something is gone. Then go back step by step:</p>
<pre><code>who sent it out?  →  where did he get it?  →  how did he come onto this computer?  →  and onto the one before?
</code></pre>
<p>Write down for each step: time, from, to, account, what. Always in UTC, and with the number of the packet. In the end, turn the list round, and you have the <strong>timeline</strong>.</p>
<p>At each step also ask: is there another explanation? A backup, an update, an administrator who works at night? Write down why you exclude it.</p>
<h2 id="s-what-helps">What helps</h2>
<ul>
<li><strong>No common local administrator password.</strong> Windows can give each computer its own one (LAPS)</li>
<li><strong>Rules between desks</strong>: block SMB, RDP and SSH from desk to desk</li>
<li><strong>Access only for those who need it</strong>, and a second factor for important data</li>
<li><strong>An alarm</strong> for administrator accounts at unusual times, and for uploads from desks at night</li>
<li><strong>After a find</strong>: separate all affected computers at the same time, change the passwords of all accounts that were used, and look for the same fingerprint everywhere</li>
</ul>
<p>If personal data is lost, laws such as the GDPR may require a report within 72 hours. So call the person in charge early, not when everything is finished.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/tactics/TA0008/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Lateral Movement (TA0008)</a></li>
<li><a href="https://attack.mitre.org/techniques/T1021/002/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Remote Services, SMB/Windows Admin Shares (T1021.002)</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3: Incident Response Recommendations</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"14-tshark",title:"Many files, one question: tshark in the shell",summary:"Five days, five files, and Tyler has a long list of questions. With the mouse this takes an afternoon. With one line of tshark, sort and uniq each answer takes seconds, and tomorrow the same line works again.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["tshark","command line","automation","csv","statistics","loops"],objectives:["Turn packets into columns with -T fields","Ask the same question of many files with a loop","Make statistics and tables for others","Cut out the packets that matter"],standards:{nist:["SP 800-86","SP 800-92"],cis:["Control 8","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["terminal","packets","files","guide"],open:["terminal"],banner:!1,notify:{title:"Five days of recordings",body:"Tyler: I have twenty minutes from each day of the week, in /srv/captures/week. I need a few numbers by noon, and I will ask the same again next week. Can you do this without clicking through everything?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`week/   14 to 18 December 2026, each day 10:00 to 10:20 (UTC), mirror port of sw1

1-mon.pcapng  2-tue.pcapng  3-wed.pcapng  4-thu.pcapng  5-fri.pcapng

Only root may write into this folder. Put your own files into your home folder.
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/week/1-mon.pcapng"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/week/1-mon.pcapng",scene:"week",at:"2026-12-14T10:00:00Z",with:{day:0}},{path:"/srv/captures/week/2-tue.pcapng",scene:"week",at:"2026-12-15T10:00:00Z",with:{day:1}},{path:"/srv/captures/week/3-wed.pcapng",scene:"week",at:"2026-12-16T10:00:00Z",with:{day:2}},{path:"/srv/captures/week/4-thu.pcapng",scene:"week",at:"2026-12-17T10:00:00Z",with:{day:3}},{path:"/srv/captures/week/5-fri.pcapng",scene:"week",at:"2026-12-18T10:00:00Z",with:{day:4}}]}},checks:[{id:"table",title:"Begin with an overview of the five files in `/srv/captures/week`, with `capinfos -T`. How many packets are in the **largest** one?",type:"answer_submitted",prompt:"Number",accept:["1162","1,162"],see:{t:"tshark is the Packet Viewer without a window",id:"s-tshark-is-the-packet-viewer-without-a-window"},near:[{k:"ans",v:"727",html:"That is Monday. Compare all five lines."},{k:"cmd",re:"^capinfos (?!.*-T)",fl:"",html:"That works, too. With <code>-T</code> you get one line per file, which is easier to compare."}],hints:["<code>-T</code> makes a table, <code>-c</code> shows the number of packets.","<code>capinfos -T -c /srv/captures/week/*</code>","The largest one is Thursday with <strong>1162</strong> packets."],learnHtml:"Before you ask questions, look at what you have. Is every day there, are the times right, is one file much larger than the others?",answer:{v:"1162"},titleHtml:"Begin with an overview of the five files in <code>/srv/captures/week</code>, with <code>capinfos -T</code>. How many packets are in the <strong>largest</strong> one?"},{id:"field",title:"You need the names of fields. `tshark -G fields` prints all of them. What is the filter name of the field `User-Agent`?",type:"answer_submitted",prompt:"Field",accept:["http.user_agent"],see:{t:"From packets to columns",id:"s-from-packets-to-columns"},near:[{k:"cmd",re:"^tshark -G fields *$",fl:"",html:"A long list. Add <code>| grep -i &#39;user-agent&#39;</code>."}],hints:["<code>tshark -G fields</code> prints a long list. Let grep search in it.","<code>tshark -G fields | grep -i &#39;user-agent&#39;</code>. The third column is the name for filters. If there are several lines, take the one with <code>http</code> in the fifth column.","<strong>http.user_agent</strong>"],learnHtml:"Nobody knows thousands of field names by heart. You only need to know where they are listed.",answer:{v:"http.user_agent"},titleHtml:"You need the names of fields. <code>tshark -G fields</code> prints all of them. What is the filter name of the field <code>User-Agent</code>?"},{id:"top",title:"Monday: print only the names that were **asked for** in the DNS, and count equal ones with `sort | uniq -c`. Which name is asked for most often?",type:"answer_submitted",prompt:"Name",accept:["scan.old-office.harbourline.lab"],see:{t:"From packets to columns",id:"s-from-packets-to-columns"},near:[{k:"cmd",re:"-e dns\\.qry\\.name *$",fl:"",html:"These are the names. Now count them: <code>| sort | uniq -c | sort -rn</code>"},{k:"cmd",re:"-e dns\\.qry\\.name *\\| *uniq",fl:"",html:"uniq counts only equal lines next to each other. Put <code>sort</code> before it."}],hints:["<code>tshark -r /srv/captures/week/1-mon.pcapng -Y &#39;dns.flags.response == 0&#39; -T fields -e dns.qry.name</code> prints the names.","Then add <code>| sort | uniq -c | sort -rn | head</code>.","<strong>scan.old-office.harbourline.lab</strong>"],learnHtml:"This is the most important line of the lab. Choose packets, print one field, count equal values, sort by number.",answer:{v:"scan.old-office.harbourline.lab"},titleHtml:"Monday: print only the names that were <strong>asked for</strong> in the DNS, and count equal ones with <code>sort | uniq -c</code>. Which name is asked for most often?"},{id:"asker",title:"Which device asks for it? Print the source address next to the name",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.60"],see:{t:"From packets to columns",id:"s-from-packets-to-columns"},near:[{k:"ans",v:"10.20.4.2",html:"That is the DNS server, which answers. Who asks?"}],hints:["Two fields: <code>-e ip.src -e dns.qry.name</code>, then sort and count again.","The line with the largest number has the address, too.","<strong>10.20.4.60</strong>, the printer"],learnHtml:"A name that does not exist, asked for again and again: somewhere a setting has been forgotten. Who has it?",answer:{v:"10.20.4.60"},titleHtml:"Which device asks for it? Print the source address next to the name"},{id:"loop",title:"This name does not exist (`dns.flags.rcode == 3`). With a **loop** over all five files: how many such answers did the device get for it in the whole week?",type:"answer_submitted",prompt:"Number",accept:["66"],see:{t:"One question, many files",id:"s-one-question-many-files"},near:[{k:"ans",v:"100",html:"These are all names that do not exist. Count only the one with old-office."},{k:"ans",v:"132",html:"Questions and answers together. Only answers have <code>dns.flags.rcode == 3</code>."},{k:"ans",v:"14",html:"That is Monday alone. Now all five files, with a loop."}],hints:["<code>for f in /srv/captures/week/*; do ... ; done</code>, and inside <code>tshark -r $f -Y &#39;...&#39;</code>","The filter: <code>dns.flags.rcode == 3 &amp;&amp; dns.qry.name contains &quot;old-office&quot;</code>. Count behind <code>done</code> with <code>| wc -l</code>.","<strong>66</strong> answers"],learnHtml:"Is it only on Monday, or always? The shell opens one file after the other for you.",answer:{v:"66"},titleHtml:"This name does not exist (<code>dns.flags.rcode == 3</code>). With a <strong>loop</strong> over all five files: how many such answers did the device get for it in the whole week?"},{id:"agents",title:"Which **programs** speak HTTP? Print `http.user_agent` for all five files and count. One browser is far out of date. What stands before the bracket?",type:"answer_submitted",prompt:"Name/version",accept:["tidebrowser/9.0","tidebrowser 9.0"],see:{t:"One question, many files",id:"s-one-question-many-files"},near:[{k:"ans",v:"pierdisplay/1.3",html:"That is the display at the pier, not a browser. Look for a browser with a low version."},{k:"ans",v:"tidebrowser/14.2",html:"That is the current one, which nearly everybody has."}],hints:["The loop as before, with <code>-Y http.request -T fields -e http.user_agent</code>, and behind <code>done</code> the counting.","One line has the version 14.2, one is a display at the pier. The third is the old one.","<strong>Tidebrowser/9.0</strong>"],learnHtml:"A browser from years ago has holes that everybody knows. A list of programs in the network is worth gold, and you get it with one line.",answer:{v:"tidebrowser/9.0"},titleHtml:"Which <strong>programs</strong> speak HTTP? Print <code>http.user_agent</code> for all five files and count. One browser is far out of date. What stands before the bracket?"},{id:"whose",title:"On which address does this old browser run?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.44","lily"],see:{t:"One question, many files",id:"s-one-question-many-files"},near:[{k:"ans",v:"10.20.4.70",html:"That is the camera with the display at the pier."}],hints:["<code>-Y &#39;http.user_agent contains &quot;/9.0&quot;&#39; -T fields -e ip.src</code>","It appears on one day only, on Wednesday.","<strong>10.20.4.44</strong>, Lily has started an old computer once more"],learnHtml:"Now find the computer. The loop is the same, only filter and field change.",answer:{v:"10.20.4.44"},titleHtml:"On which address does this old browser run?"},{id:"slow",title:"How many seconds did the **slowest** page of the week take (`http.time`)? One decimal place is enough",type:"answer_submitted",prompt:"Seconds",accept:["6.2","/^6[.,]24?\\d*( ?s(ec(onds?)?)?)?$/"],see:{t:"One question, many files",id:"s-one-question-many-files"},near:[{k:"ans",v:"0.008",html:"That is the second slowest. Look at the last line after <code>sort -n</code>."}],hints:["The field is <code>http.time</code>. The filter <code>-Y http.time</code> avoids empty lines.","The slowest one stands at the end: <code>| sort -n | tail -1</code>","<strong>6.2</strong> seconds"],learnHtml:"Mary said &quot;the list of berths took for ever on Friday&quot;. Is it true? Numbers are sorted with <code>sort -n</code>.",answer:{v:"6.2"},titleHtml:"How many seconds did the <strong>slowest</strong> page of the week take (<code>http.time</code>)? One decimal place is enough"},{id:"once",title:"Now something rare. List the names in the Client Hellos of the whole week. Which one appears only **once**?",type:"answer_submitted",prompt:"Name",accept:["quick-paste.example"],see:{t:"Rare is interesting",id:"s-rare-is-interesting"},near:[{k:"ans",v:"booking.pilotage.example",html:"That one appears five times. Look for the 1."}],hints:["<code>-Y &#39;tls.handshake.type == 1&#39; -T fields -e tls.handshake.extensions_server_name</code>","Count, and look at the smallest number. Or use <code>sort | uniq -u</code>.","<strong>quick-paste.example</strong>"],learnHtml:"Now the other end of the list. Seven names in a week, and six of them are the daily websites of the office.",answer:{v:"quick-paste.example"},titleHtml:"Now something rare. List the names in the Client Hellos of the whole week. Which one appears only <strong>once</strong>?"},{id:"cut",title:"It is in `4-thu.pcapng`, at 203.0.113.55. Save all packets with this address as `paste.pcapng` in your home folder",type:"simulated_state",condition:"pall(/home/learner/paste.pcapng, host 203.0.113.55) && pcount(/home/learner/paste.pcapng, 200)",see:{t:"tshark is the Packet Viewer without a window",id:"s-tshark-is-the-packet-viewer-without-a-window"},near:[{k:"if",cond:"pcapLike(/home/learner/paste.pcapng) && !pall(/home/learner/paste.pcapng, host 203.0.113.55)",html:"There is other traffic in your file, too. Filter for <code>ip.addr == 203.0.113.55</code>."},{k:"cmd",re:"4-thu.*> *\\S*paste",fl:"",html:"That writes the text output. For a recording, use <code>-w</code>."}],hints:["<code>-Y</code> chooses, <code>-w</code> writes. The folder of the recordings is not yours, so write into your home folder.","<code>tshark -r /srv/captures/week/4-thu.pcapng -Y &#39;ip.addr == 203.0.113.55&#39; -w ~/paste.pcapng</code>"],learnHtml:"A website where people paste texts, visited once, with an upload of more than 200 kilobytes. Tyler wants to look at it. Give him only these packets, not the whole day.",answer:{cmds:["tshark -r /srv/captures/week/4-thu.pcapng -Y 'ip.addr == 203.0.113.55' -w /home/learner/paste.pcapng"]},titleHtml:"It is in <code>4-thu.pcapng</code>, at 203.0.113.55. Save all packets with this address as <code>paste.pcapng</code> in your home folder"},{id:"stat",title:"Let tshark count the bytes of Thursday for each minute: `-q -z io,stat,60`. At which second does the busiest minute begin?",type:"answer_submitted",prompt:"Second, like 120",accept:["420","/^420( ?s(ec(onds?)?)?)?$/"],see:{t:"Statistics",id:"s-statistics"},near:[{k:"ans",v:"480",html:"That is the end of the interval. When does it begin?"},{k:"ans",v:"252953",html:"These are the bytes. Read the interval at the beginning of the line."}],hints:["<code>tshark -r /srv/captures/week/4-thu.pcapng -q -z io,stat,60</code>","Look for the largest number in the column Bytes, then read the beginning of its interval.","<strong>420</strong>, the minute of the upload"],learnHtml:"The menu Statistics exists in the shell, too. This one is the I/O graph as a table.",answer:{v:"420"},titleHtml:"Let tshark count the bytes of Thursday for each minute: <code>-q -z io,stat,60</code>. At which second does the busiest minute begin?"},{id:"csv",title:"Mary wants a table. Write the DNS questions of Monday as `names.csv` into your home folder: `ip.src` and `dns.qry.name`, with a **title line**, separated by a **comma**",type:"simulated_state",condition:'has(/home/learner/names.csv, /^"?ip\\.src"?,"?dns\\.qry\\.name"?\\r?\\n("?10\\.20\\.4\\.\\d+"?,\\S+\\r?\\n){20}/)',see:{t:"Tables for others",id:"s-tables-for-others"},near:[{k:"if",cond:"has(/home/learner/names.csv, /^10\\./)",html:"The title line is missing: <code>-E header=y</code>."},{k:"if",cond:"has(/home/learner/names.csv, /^ip\\.src\\t/)",html:"There are tabs between the columns: <code>-E separator=,</code>."},{k:"if",cond:"has(/home/learner/names.csv, /^dns\\.qry/)",html:"First the address, then the name."}],hints:["<code>-E header=y</code> makes the title line, <code>-E separator=,</code> the commas.","Questions only: <code>-Y &#39;dns.flags.response == 0&#39;</code>. The order is ip.src, then dns.qry.name.","<code>tshark -r /srv/captures/week/1-mon.pcapng -Y &#39;dns.flags.response == 0&#39; -T fields -E header=y -E separator=, -e ip.src -e dns.qry.name &gt; ~/names.csv</code>"],learnHtml:"Mary opens it with her spreadsheet and does not have to know what a packet is.",answer:{cmds:["tshark -r /srv/captures/week/1-mon.pcapng -Y 'dns.flags.response == 0' -T fields -E header=y -E separator=, -e ip.src -e dns.qry.name > /home/learner/names.csv"]},titleHtml:"Mary wants a table. Write the DNS questions of Monday as <code>names.csv</code> into your home folder: <code>ip.src</code> and <code>dns.qry.name</code>, with a <strong>title line</strong>, separated by a <strong>comma</strong>"},{id:"week",title:"And for Tyler: one line for each day in `week.txt` in your home folder, with the **file name** and the **number** of DNS answers with rcode 3",type:"simulated_state",condition:"has(/home/learner/week.txt, /1-mon\\S*[:,\\s]+18\\b[\\s\\S]*2-tue\\S*[:,\\s]+20\\b[\\s\\S]*3-wed\\S*[:,\\s]+21\\b[\\s\\S]*4-thu\\S*[:,\\s]+24\\b[\\s\\S]*5-fri\\S*[:,\\s]+17\\b/)",see:{t:"One question, many files",id:"s-one-question-many-files"},near:[{k:"if",cond:"has(/home/learner/week.txt, /./) && !has(/home/learner/week.txt, /1-mon/)",html:"The name of the file is missing in the lines, or <code>&gt;</code> stands inside the loop, where each round overwrites the one before."},{k:"if",cond:"has(/home/learner/week.txt, /1-mon\\S*\\s+(66|14)\\b/)",html:"Count all names that do not exist, not only the one of the printer."}],hints:["In the loop: <code>echo $(basename $f) $(tshark -r $f -Y &#39;dns.flags.rcode == 3&#39; | wc -l)</code>","Behind <code>done</code>, write everything into the file: <code>&gt; ~/week.txt</code>","<code>for f in /srv/captures/week/*; do echo $(basename $f) $(tshark -r $f -Y &#39;dns.flags.rcode == 3&#39; | wc -l); done &gt; ~/week.txt</code>"],learnHtml:"The last line is a small report that you can run every Friday. Save such lines in a script, and your work of today is done for all weeks to come.",answer:{cmds:["for f in /srv/captures/week/*; do echo $(basename $f) $(tshark -r $f -Y 'dns.flags.rcode == 3' | wc -l); done > /home/learner/week.txt"]},titleHtml:"And for Tyler: one line for each day in <code>week.txt</code> in your home folder, with the <strong>file name</strong> and the <strong>number</strong> of DNS answers with rcode 3"}],flags:[],quiz:[{id:"q1",prompt:"What does `-T fields -e ip.src -e dns.qry.name` do?",options:["It changes the two fields in the recording","It shows only packets that have both of these fields","It writes two files","It prints only these two values of each packet"],correct:3,explanation:"Without a filter you even get empty lines for packets without these fields. Add -Y dns to avoid that.",promptHtml:"What does <code>-T fields -e ip.src -e dns.qry.name</code> do?",optionsHtml:["It changes the two fields in the recording","It shows only packets that have both of these fields","It writes two files","It prints only these two values of each packet"],explHtml:"Without a filter you even get empty lines for packets without these fields. Add -Y dns to avoid that."},{id:"q2",prompt:"Why does `sort` stand before `uniq -c`?",options:["Otherwise uniq prints an error","uniq compares only neighbouring lines","It makes the counting faster","uniq cannot read from a pipe without sort"],correct:1,explanation:"Without sort, the same name can appear many times in the result, each time with a small number.",promptHtml:"Why does <code>sort</code> stand before <code>uniq -c</code>?",optionsHtml:["Otherwise uniq prints an error","uniq compares only neighbouring lines","It makes the counting faster","uniq cannot read from a pipe without sort"],explHtml:"Without sort, the same name can appear many times in the result, each time with a small number."},{id:"q3",prompt:"What does `-q` do together with `-z`?",options:["It leaves out the list of packets, so that only the statistics remain","It asks before each file","It quits after the first packet","It makes the statistics less exact, but much quicker for files of this size"],correct:0,explanation:"Without -q, thousands of lines run over your screen before the table appears.",promptHtml:"What does <code>-q</code> do together with <code>-z</code>?",optionsHtml:["It leaves out the list of packets, so that only the statistics remain","It asks before each file","It quits after the first packet","It makes the statistics less exact, but much quicker for files of this size"],explHtml:"Without -q, thousands of lines run over your screen before the table appears."},{id:"q4",prompt:"You have 200 recordings and want to know in which of them an address appears. What is the best way?",options:["A loop with tshark -Y and the address","Search the files with grep for the address","Merge all of them, then scroll","Open them in the Packet Viewer one after the other"],correct:0,explanation:"In a recording, an address is stored as four bytes, not as text, so grep does not find it.",promptHtml:"You have 200 recordings and want to know in which of them an address appears. What is the best way?",optionsHtml:["A loop with tshark -Y and the address","Search the files with grep for the address","Merge all of them, then scroll","Open them in the Packet Viewer one after the other"],explHtml:"In a recording, an address is stored as four bytes, not as text, so grep does not find it."},{id:"q5",prompt:"Rare things are often interesting. Which command shows lines that appear only once?",options:["`uniq | wc -l`","`sort -rn`","`sort | uniq -u`","`sort | head -1`"],correct:2,explanation:"uniq -d is the opposite: only lines that appear several times. Both need sorted input.",promptHtml:"Rare things are often interesting. Which command shows lines that appear only once?",optionsHtml:["<code>uniq | wc -l</code>","<code>sort -rn</code>","<code>sort | uniq -u</code>","<code>sort | head -1</code>"],explHtml:"uniq -d is the opposite: only lines that appear several times. Both need sorted input."}],groups:[{title:"Overview",checks:["table","field"]},{title:"Count",checks:["top","asker","loop","agents","whose"]},{title:"Extremes",checks:["slow","once","cut"]},{title:"For others",checks:["stat","csv","week"]}],walk:`<ol>
<li><code>capinfos -T -c -a -u /srv/captures/week/*</code></li>
<li><code>tshark -G fields | grep -i &#39;user-agent&#39;</code></li>
<li>The pattern with four parts, field <code>dns.qry.name</code></li>
<li>Add <code>-e ip.src</code> before the other field</li>
<li>A loop, the filter from the task, and <code>wc -l</code> at the end</li>
<li>A loop with <code>-Y http.request -T fields -e http.user_agent</code></li>
<li>A loop with <code>-Y &#39;http.user_agent contains &quot;/9.0&quot;&#39; -T fields -e ip.src</code></li>
<li>A loop with <code>-Y http.time -T fields -e http.time</code>, then <code>sort -n | tail -1</code></li>
<li>A loop with <code>-Y &#39;tls.handshake.type == 1&#39; -T fields -e tls.handshake.extensions_server_name</code>, then <code>sort | uniq -c</code></li>
<li><code>-Y</code> with the address and <code>-w ~/paste.pcapng</code></li>
<li><code>tshark -r /srv/captures/week/4-thu.pcapng -q -z io,stat,60</code></li>
<li><code>-E header=y -E separator=,</code> and <code>&gt; ~/names.csv</code></li>
<li>A loop with <code>echo $(basename $f) $(tshark ... | wc -l)</code>, and <code>&gt; ~/week.txt</code> behind <code>done</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To print exactly the fields that you need</li>
<li>To count and sort them with the tools of the shell</li>
<li>To ask the same question of many files</li>
<li>To make tables and small recordings for others</li>
</ul>
<h2 id="s-tshark-is-the-packet-viewer-without-a-window">tshark is the Packet Viewer without a window</h2>
<p><strong>tshark</strong> understands the same protocols, the same display filters and the same preferences. It has three advantages: it works on servers without a screen, it can handle many files, and a command can be repeated, saved and explained.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>-r FILE</code></td>
<td>Read a recording</td>
</tr>
<tr>
<td><code>-Y &#39;FILTER&#39;</code></td>
<td>Display filter. Always in single quotes</td>
</tr>
<tr>
<td><code>-w FILE</code></td>
<td>Write the packets that fit into a new recording</td>
</tr>
<tr>
<td><code>-T fields -e NAME</code></td>
<td>Print only this field. <code>-e</code> may be repeated</td>
</tr>
<tr>
<td><code>-t ud</code></td>
<td>Time with date in UTC</td>
</tr>
<tr>
<td><code>-c 100</code></td>
<td>Stop after 100 packets. Good for trying out</td>
</tr>
<tr>
<td><code>-O PROTO</code></td>
<td>All details of one protocol</td>
</tr>
<tr>
<td><code>-q -z NAME</code></td>
<td>Only a statistic, for example <code>-z conv,ip</code></td>
</tr>
<tr>
<td><code>-n</code></td>
<td>No names for addresses</td>
</tr>
</tbody></table></div>
<p><strong>capinfos</strong> gives the facts of files. With <code>-T</code> you get a table, one line per file: <code>capinfos -T -c -a -u *.pcapng</code>.</p>
<h2 id="s-from-packets-to-columns">From packets to columns</h2>
<p>The most useful pattern of this lab has four parts:</p>
<pre><code>tshark -r monday.pcapng -Y &#39;dns.flags.response == 0&#39; -T fields -e dns.qry.name | sort | uniq -c | sort -rn
        which packets                                 which field                 count    largest first
</code></pre>
<p><code>uniq -c</code> counts equal lines that stand <strong>next to each other</strong>, so <code>sort</code> must come first. The last <code>sort -rn</code> sorts by number, largest at the top.</p>
<p>Where do you get the name of a field? In the Packet Viewer, click a line in the details, and the name stands at the bottom left. In the shell:</p>
<pre><code>tshark -G fields | grep -i &#39;user-agent&#39;
</code></pre>
<p>The third column is the name for filters. Several protocols can have a field with this title, so the real program may show more lines. Take the one with <code>http</code> in the fifth column.</p>
<p>Three traps:</p>
<ul>
<li>If a packet has no such field, tshark prints an <strong>empty line</strong>. A filter with the same field avoids this: <code>-Y http.user_agent</code></li>
<li>If a field appears several times in a packet, the values are joined with a comma. <code>-E occurrence=f</code> takes only the first</li>
<li>Some fields point forward to a later packet, such as <code>icmp.resp_in</code>, &quot;the answer is in packet ...&quot;. The real tshark reads a file only once, and fills them only with the option <code>-2</code> (two passes)</li>
</ul>
<h2 id="s-one-question-many-files">One question, many files</h2>
<p>tshark reads one file at a time. The shell does the rest:</p>
<pre><code>for f in /srv/captures/week/*; do
  tshark -r $f -Y &#39;dns.flags.rcode == 3&#39; -T fields -e dns.qry.name
done | sort | uniq -c | sort -rn
</code></pre>
<p>The pipe behind <code>done</code> takes the output of <strong>all</strong> rounds. If you want to know which file a line comes from, print its name inside the loop: <code>echo $f $(tshark -r $f -Y &#39;...&#39; | wc -l)</code>. The part in <code>$( )</code> is run first, and its output takes its place.</p>
<p>Another way is <code>mergecap -w week.pcapng *.pcapng</code>. Then you have one file for the viewer. With hundreds of large files, the loop is better.</p>
<h2 id="s-statistics">Statistics</h2>
<p><code>-z</code> has the same tables as the menu Statistics:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Menu</th>
</tr>
</thead>
<tbody><tr>
<td><code>-z io,phs</code></td>
<td>Protocol Hierarchy</td>
</tr>
<tr>
<td><code>-z conv,ip</code>, <code>-z conv,tcp</code></td>
<td>Conversations</td>
</tr>
<tr>
<td><code>-z endpoints,ip</code></td>
<td>Endpoints</td>
</tr>
<tr>
<td><code>-z io,stat,60</code></td>
<td>I/O graph as a table, here with steps of 60 seconds</td>
</tr>
<tr>
<td><code>-z http,tree</code>, <code>-z dns,tree</code></td>
<td>HTTP, DNS</td>
</tr>
<tr>
<td><code>-z expert</code></td>
<td>Expert Information</td>
</tr>
</tbody></table></div>
<p><code>tshark -z help</code> lists them all. Use <code>-q</code> with them, or the packets are printed, too.</p>
<h2 id="s-tables-for-others">Tables for others</h2>
<p>Not everybody has tshark, but everybody can open a table. <strong>CSV</strong> is text with one line per row and a comma between the columns:</p>
<pre><code>tshark -r monday.pcapng -Y http.request -T fields -E header=y -E separator=, -e ip.src -e http.host &gt; web.csv
</code></pre>
<p><code>-E quote=d</code> puts values into quotation marks, which is necessary if a value can contain a comma. For programs, <code>-T json</code> or <code>-T ek</code> is better.</p>
<p>Think about what you hand over. Names of websites show what people do. Give away only the columns that are needed, and only to those who need them.</p>
<h2 id="s-rare-is-interesting">Rare is interesting</h2>
<p>With a list of counts, look at <strong>both ends</strong>. At the top stand the noisy ones: a device with an old setting that asks for the same dead name every 90 seconds. At the bottom stand things that happened only once in a week: a typing mistake, or somebody who carried something out. <code>uniq -u</code> prints only lines that appear exactly once.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wireshark.org/docs/man-pages/tshark.html" target="_blank" rel="noopener noreferrer">tshark manual page</a></li>
<li><a href="https://www.wireshark.org/docs/dfref/" target="_blank" rel="noopener noreferrer">Wireshark Display Filter Reference</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4180" target="_blank" rel="noopener noreferrer">RFC 4180: Format of CSV files</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"15-connection-logs",title:"One line per connection: Zeek logs",summary:"Nobody can keep all packets for a year. But one line for each connection fits on every disk, and answers most questions. Turn six hours of a Saturday into logs, and jump from one log to the next.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["zeek","connection logs","network monitoring","conn_state","uid","json"],objectives:["Turn a recording into logs with Zeek","Read conn.log: service, duration, bytes and state","Follow one connection through several logs with its uid","Find odd things: long connections, wrong ports, false file types"],standards:{mitre_attack:["T1571","T1572","T1036.008"],nist:["SP 800-92","SP 800-94"],cis:["Control 8","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["terminal","packets","files","guide"],open:["terminal"],banner:!1,notify:{title:"What happened on Saturday?",body:"Paige: we want to keep a memory of our network, but Tyler says the disk is full after two days of packets. A friend told me about Zeek. Can you try it with this Saturday, and tell me what you see?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`saturday.pcap   Saturday 19 December 2026, 08:00 to 14:00 (UTC), mirror port of sw1

10.20.4.2 dns1   .20 web01   .21 pc1 (you)   .25 mail01   .30 files01   .60 printer   .70 cam1
.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
Martin, Lily and Owen worked on Saturday.
files01 copies its data to 198.51.100.210 at noon.
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/saturday.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/saturday.pcap",scene:"weekend",at:"2026-12-19T08:00:00Z"}]}},checks:[{id:"run",title:"Zeek writes its logs into the **current folder**. So make the folder `logs` in your home folder, go into it, and run `zeek -C -r /srv/captures/saturday.pcap`",type:"simulated_state",condition:"has(/home/learner/logs/conn.log, /^#separator/) && has(/home/learner/logs/http.log, /^#separator/)",see:{t:"Between packets and nothing",id:"s-between-packets-and-nothing"},near:[{k:"if",cond:"has(/home/learner/conn.log, /^#/)",html:"The logs are in your home folder. Go into the folder <code>logs</code> first, and run it again there."},{k:"cmd",re:"^zeek (?!.*-r)",fl:"",html:"Zeek needs <code>-r</code> before the name of the recording."}],hints:["<code>mkdir ~/logs</code>, then <code>cd ~/logs</code>","<code>zeek -C -r /srv/captures/saturday.pcap</code>, then <code>ls</code>"],learnHtml:"Zeek reads the recording once and writes down what happened. It asks for no file name, so make an empty folder for it first, or your home folder fills with logs.",answer:{cmds:["mkdir -p /home/learner/logs; cd /home/learner/logs; zeek -C -r /srv/captures/saturday.pcap"]},titleHtml:"Zeek writes its logs into the <strong>current folder</strong>. So make the folder <code>logs</code> in your home folder, go into it, and run <code>zeek -C -r /srv/captures/saturday.pcap</code>"},{id:"count",title:"`conn.log` has one line for each connection. Pick one column with `zeek-cut uid < conn.log`, and count. How many connections were there in six hours?",type:"answer_submitted",prompt:"Number",accept:["283"],see:{t:"The logs",id:"s-the-logs"},near:[{k:"cmd",re:"^wc -l conn\\.log",fl:"",html:"This counts the lines with <code>#</code>, too. Use zeek-cut first."},{k:"ans",v:"292",html:"There are nine lines with <code>#</code> in the file. Use zeek-cut first."}],hints:["<code>zeek-cut uid &lt; conn.log | wc -l</code>","<strong>283</strong> connections, from 4410 packets"],learnHtml:"The first lines of the file begin with a hash sign and explain the columns. zeek-cut leaves them out, so what remains can be counted.",answer:{v:"283"},titleHtml:"<code>conn.log</code> has one line for each connection. Pick one column with <code>zeek-cut uid &lt; conn.log</code>, and count. How many connections were there in six hours?"},{id:"service",title:"The column `service` names the protocol that Zeek has recognised. Count them. Which one is the most frequent (after the lines with `-`, unknown)?",type:"answer_submitted",prompt:"Service",accept:["ssl","tls"],see:{t:"conn.log",id:"s-conn-log"},near:[{k:"ans",v:"dns",html:"That is close behind, with 56. Look at the line above."},{k:"ans",v:"-",html:"These lines have no recognised protocol. Take the next one."}],hints:["<code>zeek-cut service &lt; conn.log | sort | uniq -c | sort -rn</code>","60 connections with TLS. Zeek uses the older name for it.","<strong>ssl</strong>"],learnHtml:"In module 8 you learned that port 80 usually means HTTP. Zeek does not trust ports. It looks at how the conversation begins.",answer:{v:"ssl"},titleHtml:"The column <code>service</code> names the protocol that Zeek has recognised. Count them. Which one is the most frequent (after the lines with <code>-</code>, unknown)?"},{id:"state",title:"`conn_state` tells how a connection ended. **S0** means: a SYN and never an answer. Which address do these connections want to reach?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.9"],see:{t:"conn.log",id:"s-conn-log"},near:[{k:"ans",v:"10.20.4.21",html:"That is the one who asks, your own computer. Whom does it want to reach?"}],hints:["<code>zeek-cut conn_state id.orig_h id.resp_h id.resp_p &lt; conn.log | grep S0 | sort | uniq -c</code>","16 lines, all from your own computer to the same address.","<strong>10.20.4.9</strong>, a server that no longer exists"],learnHtml:"A connection that never gets an answer is a question into the dark. Somewhere stands an old address in a setting.",answer:{v:"10.20.4.9"},titleHtml:"<code>conn_state</code> tells how a connection ended. <strong>S0</strong> means: a SYN and never an answer. Which address do these connections want to reach?"},{id:"rej",title:"**REJ** means: refused. One device tries it on mail01 every half hour. Which one?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.60","printer"],see:{t:"conn.log",id:"s-conn-log"},near:[{k:"ans",v:"10.20.4.25",html:"That is mail01, which refuses. Who tries it?"}],hints:["The same command with REJ.","The originator stands in <code>id.orig_h</code>.","<strong>10.20.4.60</strong>, the printer"],learnHtml:"Refused is something else than silent: the server is there, but nobody listens on this port. The printer wants to send mail, and mail01 does not accept it from here.",answer:{v:"10.20.4.60"},titleHtml:"<strong>REJ</strong> means: refused. One device tries it on mail01 every half hour. Which one?"},{id:"long",title:"Now `duration`. Which address **outside** belongs to the longest connection of the day? It lasts more than four hours",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.23"],see:{t:"Questions for every day",id:"s-questions-for-every-day"},near:[{k:"ans",v:"198.51.100.210",html:"That is the copy at noon, less than a minute. Look one line above."},{k:"ans",v:"10.20.4.46",html:"That is Owen&#39;s computer. Which address outside is on the other side?"}],hints:["<code>zeek-cut duration id.orig_h id.resp_h id.resp_p &lt; conn.log | sort -rn | head</code>","The first line has more than 14,000 seconds.","<strong>198.51.100.23</strong>"],learnHtml:"Most connections last less than a second. Sort by duration, and look at the very top.",answer:{v:"198.51.100.23"},titleHtml:"Now <code>duration</code>. Which address <strong>outside</strong> belongs to the longest connection of the day? It lasts more than four hours"},{id:"port",title:"It goes to port 8443, which looks like a website. What does Zeek say, which service is it really?",type:"answer_submitted",prompt:"Service",accept:["ssh"],see:{t:"Questions for every day",id:"s-questions-for-every-day"},near:[{k:"ans",v:"https",html:"That is what the port suggests. Look at the column <code>service</code>."},{k:"ans",v:"ssl",html:"Zeek has not seen TLS here. Look at the line with 8443."}],hints:["Add the column <code>service</code> to the command before.","The greeting at the beginning gives it away: <strong>ssh</strong>"],learnHtml:"Somebody has chosen a port that firewalls like, for a protocol that they do not like. This may be a clever colleague who works from home, or a tunnel. Ask Owen.",answer:{v:"ssh"},titleHtml:"It goes to port 8443, which looks like a website. What does Zeek say, which service is it really?"},{id:"bytes",title:"Who sent the most bytes (`orig_bytes`) on this day? Add them up for each `id.orig_h`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.30","files01"],see:{t:"Questions for every day",id:"s-questions-for-every-day"},near:[{k:"ans",v:"10.20.4.46",html:"Owen is second. Sort by number: <code>sort -rn</code>."}],hints:["<code>zeek-cut id.orig_h orig_bytes &lt; conn.log | awk &#39;{s[$1] += $2} END {for (h in s) print s[h], h}&#39; | sort -rn</code>","At the top stands files01. Compare with the README: a copy at noon.","<strong>10.20.4.30</strong>"],learnHtml:"Adding up is a job for awk: a list with one sum for each computer. You can use this line for years.",answer:{v:"10.20.4.30"},titleHtml:"Who sent the most bytes (<code>orig_bytes</code>) on this day? Add them up for each <code>id.orig_h</code>"},{id:"mime",title:"`files.log` lists every file that Zeek has seen, with its **real** type. One of them is `application/zip`. What is the `uid` of its connection?",type:"answer_submitted",prompt:"uid",accept:["CzYN1KcMEFac7caDJH"],see:{t:"The logs",id:"s-the-logs"},near:[{k:"ans",v:"/^F/",html:"This is the number of the file (fuid). The number of the connection begins with C."}],hints:["<code>zeek-cut uid mime_type &lt; files.log | grep zip</code>","The uid begins with a <strong>C</strong> and has 18 characters. Copy it whole: <strong>CzYN1KcMEFac7caDJH</strong>"],learnHtml:"A name can lie, the first bytes of a file seldom do. Zeek writes down what it has seen in the content.",answer:{v:"CzYN1KcMEFac7caDJH"},titleHtml:"<code>files.log</code> lists every file that Zeek has seen, with its <strong>real</strong> type. One of them is <code>application/zip</code>. What is the <code>uid</code> of its connection?"},{id:"uri",title:"With this uid you can jump. Look for it in `http.log`. Under which name was the file fetched (`uri`)?",type:"answer_submitted",prompt:"Path, like /form.txt",accept:["/invoice-1188.pdf","invoice-1188.pdf"],see:{t:"Jumping with the uid",id:"s-jumping-with-the-uid"},near:[{k:"ans",v:"free-forms.example",html:"That is the host. The path stands beside it, in <code>uri</code>."}],hints:["<code>zeek-cut uid host uri &lt; http.log | grep</code> and the uid.","The website is free-forms.example.","<strong>/invoice-1188.pdf</strong>, which is no PDF at all"],learnHtml:"Now take the uid into the other log. It is the same connection, seen from another side.",answer:{v:"/invoice-1188.pdf"},titleHtml:"With this uid you can jump. Look for it in <code>http.log</code>. Under which name was the file fetched (<code>uri</code>)?"},{id:"time",title:"At what time (UTC) was it? `zeek-cut -u` turns the seconds of `ts` into a readable time",type:"answer_submitted",prompt:"Time, like 09:35",accept:["10:17","/^10:17(:\\d\\d)?$/"],see:{t:"conn.log",id:"s-conn-log"},near:[{k:"ans",v:"1797675429",html:"These are the seconds since 1970. Use <code>zeek-cut -u ts</code>."}],hints:["<code>zeek-cut -u ts mime_type &lt; files.log | grep zip</code>","<strong>10:17</strong>"],learnHtml:"Seconds since 1970 are good for computers. For your report you want a time that people can read, and that everybody understands in the same way: UTC.",answer:{v:"10:17"},titleHtml:"At what time (UTC) was it? <code>zeek-cut -u</code> turns the seconds of <code>ts</code> into a readable time"},{id:"after",title:"What did Martin's computer do afterwards? In `dns.log`, look for `NXDOMAIN` from 10.20.4.43. How many names below `free-forms.example` did it ask for in vain?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Questions for every day",id:"s-questions-for-every-day"},near:[{k:"ans",v:"4",html:"One of them belongs to our own network (wpad). Count only those below free-forms.example."},{k:"ans",v:"13",html:"These are the ones of all computers. Only 10.20.4.43, and only free-forms.example."}],hints:["<code>zeek-cut id.orig_h rcode_name query &lt; dns.log | grep NXDOMAIN</code>","a1, a2 and a3: <strong>3</strong> names"],learnHtml:"One minute after the download, the computer begins to ask for names that do not exist, one every ten minutes. Perhaps whatever was in the archive looks for its owner.",answer:{v:"3"},titleHtml:"What did Martin&#39;s computer do afterwards? In <code>dns.log</code>, look for <code>NXDOMAIN</code> from 10.20.4.43. How many names below <code>free-forms.example</code> did it ask for in vain?"},{id:"json",title:"The program that collects logs wants **JSON**. Make the folder `json` in your home folder, and run Zeek there again with `LogAscii::use_json=T` at the end",type:"simulated_state",condition:'has(/home/learner/json/conn.log, /^\\{"ts":/)',see:{t:"Questions for every day",id:"s-questions-for-every-day"},near:[{k:"if",cond:"has(/home/learner/json/conn.log, /^#/)",html:"This is the first form again. Add <code>LogAscii::use_json=T</code> at the end."},{k:"if",cond:"has(/home/learner/logs/conn.log, /^\\{/)",html:"You have replaced the logs in <code>logs</code>. Go into a folder of its own, <code>json</code>, and repeat it there."}],hints:["<code>mkdir ~/json</code>, <code>cd ~/json</code>","<code>zeek -C -r /srv/captures/saturday.pcap LogAscii::use_json=T</code>"],learnHtml:"Now each line explains itself, but needs more space. People prefer the first form, programs the second. zeek-cut understands only the first.",answer:{cmds:["mkdir -p /home/learner/json; cd /home/learner/json; zeek -C -r /srv/captures/saturday.pcap LogAscii::use_json=T"]},titleHtml:"The program that collects logs wants <strong>JSON</strong>. Make the folder <code>json</code> in your home folder, and run Zeek there again with <code>LogAscii::use_json=T</code> at the end"}],flags:[],quiz:[{id:"q1",prompt:"What do connection logs not contain?",options:["Who talked to whom, at what time and for how long","The complete content of the connections","How many bytes went in each direction","The recognised protocol"],correct:1,explanation:"That makes them small, and less delicate than packets. For the content you need the recording.",promptHtml:"What do connection logs not contain?",optionsHtml:["Who talked to whom, at what time and for how long","The complete content of the connections","How many bytes went in each direction","The recognised protocol"],explHtml:"That makes them small, and less delicate than packets. For the content you need the recording."},{id:"q2",prompt:"What is the `uid` good for?",options:["It encrypts the line","It is the number of the packet","It names the user who was logged in on the computer at that time","It connects lines about the same connection in all logs"],correct:3,explanation:"conn.log has the bytes, http.log the address of the page, files.log the file. The same uid stands in all of them.",promptHtml:"What is the <code>uid</code> good for?",optionsHtml:["It encrypts the line","It is the number of the packet","It names the user who was logged in on the computer at that time","It connects lines about the same connection in all logs"],explHtml:"conn.log has the bytes, http.log the address of the page, files.log the file. The same uid stands in all of them."},{id:"q3",prompt:"How does Zeek know that SSH runs on port 8443?",options:["It has tried to log in","The administrator has entered this port in its settings before","Port 8443 is reserved for SSH","It looks at how the conversation begins, not at the port"],correct:3,explanation:"An SSH server greets with SSH-2.0. This is called protocol detection. A port is only a habit.",promptHtml:"How does Zeek know that SSH runs on port 8443?",optionsHtml:["It has tried to log in","The administrator has entered this port in its settings before","Port 8443 is reserved for SSH","It looks at how the conversation begins, not at the port"],explHtml:"An SSH server greets with SSH-2.0. This is called protocol detection. A port is only a habit."},{id:"q4",prompt:"Hundreds of lines with conn_state S0 from one address, to many ports. What do you think of?",options:["A slow download","A broken disk","A port scan","A normal backup"],correct:2,explanation:"Many questions, no answers. With closed ports instead of a firewall, you would see REJ.",promptHtml:"Hundreds of lines with conn_state S0 from one address, to many ports. What do you think of?",optionsHtml:["A slow download","A broken disk","A port scan","A normal backup"],explHtml:"Many questions, no answers. With closed ports instead of a firewall, you would see REJ."},{id:"q5",prompt:"A file is called report.pdf, and files.log says application/x-dosexec. What does that mean?",options:["The file is damaged","Zeek does not know PDF","It is a Windows program","The server is very old"],correct:2,explanation:"Zeek looks at the first bytes. A false ending is a popular disguise.",promptHtml:"A file is called report.pdf, and files.log says application/x-dosexec. What does that mean?",optionsHtml:["The file is damaged","Zeek does not know PDF","It is a Windows program","The server is very old"],explHtml:"Zeek looks at the first bytes. A false ending is a popular disguise."}],groups:[{title:"From packets to notes",checks:["run","count","service"]},{title:"How they end",checks:["state","rej"]},{title:"The odd ones",checks:["long","port","bytes"]},{title:"From log to log",checks:["mime","uri","time","after","json"]}],walk:`<ol>
<li><code>mkdir ~/logs</code>, <code>cd ~/logs</code>, then the zeek command</li>
<li><code>zeek-cut uid &lt; conn.log | wc -l</code></li>
<li><code>zeek-cut service &lt; conn.log | sort | uniq -c | sort -rn</code></li>
<li><code>zeek-cut conn_state id.orig_h id.resp_h id.resp_p &lt; conn.log | grep S0 | sort | uniq -c</code></li>
<li>The same with REJ</li>
<li><code>zeek-cut duration id.orig_h id.resp_h id.resp_p &lt; conn.log | sort -rn | head</code></li>
<li>Add <code>service</code> to the columns</li>
<li><code>zeek-cut id.orig_h orig_bytes &lt; conn.log | awk &#39;{s[$1] += $2} END {for (h in s) print s[h], h}&#39; | sort -rn</code></li>
<li><code>zeek-cut uid mime_type &lt; files.log | grep zip</code></li>
<li><code>grep UID http.log</code>, with the uid that you found. Or <code>zeek-cut uid host uri &lt; http.log | grep UID</code></li>
<li><code>zeek-cut -u ts uid mime_type &lt; files.log | grep zip</code></li>
<li><code>zeek-cut id.orig_h rcode_name query &lt; dns.log | grep NXDOMAIN</code></li>
<li><code>mkdir ~/json</code>, <code>cd ~/json</code>, then the zeek command with the setting at the end</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why connection logs are the memory of a network</li>
<li>To make them from a recording, and to read them</li>
<li>To jump from log to log with the uid</li>
<li>Which columns show odd things quickly</li>
</ul>
<h2 id="s-between-packets-and-nothing">Between packets and nothing</h2>
<p>Full recordings are exact, but huge: an office with a busy line of 100 Mbit/s produces about a terabyte per day. So they are usually kept for hours or days. Intruders, however, are often found only after weeks. What then?</p>
<p><strong>Zeek</strong> (formerly called Bro) reads the traffic and writes <strong>what happened</strong> as text: one line for each connection, one for each DNS question, each web request, each file. It is not a scanner and gives no alarm by itself. It takes notes. A year of notes fits where two days of packets were.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Size</th>
<th>Answers</th>
</tr>
</thead>
<tbody><tr>
<td>Full packets</td>
<td>Huge</td>
<td>Everything, if you still have them</td>
</tr>
<tr>
<td>Zeek logs</td>
<td>About one hundredth</td>
<td>Who, when, how long, how much, which name, which file</td>
</tr>
<tr>
<td>NetFlow, IPFIX from routers</td>
<td>Even smaller</td>
<td>Who, when, how much</td>
</tr>
</tbody></table></div>
<p>Usually Zeek listens at a mirror port all day. It can also read a file:</p>
<pre><code>mkdir logs
cd logs
zeek -C -r /srv/captures/saturday.pcap
</code></pre>
<p>It writes the logs into the folder in which you stand. <code>-C</code> ignores wrong checksums, which are normal in recordings made on the sending computer itself.</p>
<h2 id="s-the-logs">The logs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>One line for each</th>
</tr>
</thead>
<tbody><tr>
<td><code>conn.log</code></td>
<td>Connection, also UDP and ping</td>
</tr>
<tr>
<td><code>dns.log</code></td>
<td>Question, with its answer</td>
</tr>
<tr>
<td><code>http.log</code>, <code>ssl.log</code>, <code>ssh.log</code></td>
<td>Request, TLS handshake, SSH login</td>
</tr>
<tr>
<td><code>files.log</code></td>
<td>File that was transferred, with its real type</td>
</tr>
<tr>
<td><code>x509.log</code>, <code>smtp.log</code>, <code>ftp.log</code>, <code>smb_files.log</code> ...</td>
<td>Certificate, mail and so on, if they occur</td>
</tr>
</tbody></table></div>
<p>The files begin with some lines with <code>#</code>. The line <code>#fields</code> names the columns. They are separated by tabs. An empty value is a <code>-</code>.</p>
<p>Nobody counts columns. <strong>zeek-cut</strong> takes them by name:</p>
<pre><code>zeek-cut id.orig_h id.resp_h service &lt; conn.log | sort | uniq -c | sort -rn
</code></pre>
<h2 id="s-conn-log">conn.log</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>ts</code></td>
<td>Beginning, in seconds since 1970. <code>zeek-cut -u ts</code> makes it readable, in UTC</td>
</tr>
<tr>
<td><code>uid</code></td>
<td>Name of this connection, the same in all logs</td>
</tr>
<tr>
<td><code>id.orig_h</code>, <code>id.orig_p</code></td>
<td>Originator: who began, and its port</td>
</tr>
<tr>
<td><code>id.resp_h</code>, <code>id.resp_p</code></td>
<td>Responder: who answered, and its port</td>
</tr>
<tr>
<td><code>service</code></td>
<td>The recognised protocol, whatever the port is</td>
</tr>
<tr>
<td><code>duration</code></td>
<td>Seconds</td>
</tr>
<tr>
<td><code>orig_bytes</code>, <code>resp_bytes</code></td>
<td>Content sent by each side</td>
</tr>
<tr>
<td><code>conn_state</code></td>
<td>How it ended</td>
</tr>
<tr>
<td><code>local_orig</code>, <code>local_resp</code></td>
<td>T if Zeek counts the address as your own network. That is a setting</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th><code>conn_state</code></th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>SF</code></td>
<td>Normal: begun and ended</td>
</tr>
<tr>
<td><code>S0</code></td>
<td>Asked, never answered. Wrong address, firewall or scan</td>
</tr>
<tr>
<td><code>REJ</code></td>
<td>Refused</td>
</tr>
<tr>
<td><code>S1</code></td>
<td>Still open when the recording ended</td>
</tr>
<tr>
<td><code>RSTO</code>, <code>RSTR</code></td>
<td>Broken off by the originator or by the responder</td>
</tr>
<tr>
<td><code>OTH</code></td>
<td>No beginning seen</td>
</tr>
</tbody></table></div>
<h2 id="s-jumping-with-the-uid">Jumping with the uid</h2>
<p>The strength lies in the connection of the logs. You find something in one log, take the <strong>uid</strong>, and search for it in the others:</p>
<pre><code>files.log:  application/zip      CzYN...
http.log:   CzYN...              GET /invoice.pdf from free-forms.example
conn.log:   CzYN...              10:17, 0.2 seconds, 322 bytes
</code></pre>
<p><code>grep CzYN *.log</code> shows all of them at once.</p>
<h2 id="s-questions-for-every-day">Questions for every day</h2>
<ul>
<li><strong>The longest connections.</strong> Sort by <code>duration</code>. Backups and video calls are known. A quiet connection over hours, with little data, can be a tunnel or remote control</li>
<li><strong>Wrong ports.</strong> <code>service</code> and <code>id.resp_p</code> do not fit together: SSH on 8443, HTTP on 53</li>
<li><strong>The most bytes to the outside.</strong> Add up <code>orig_bytes</code> for each computer</li>
<li><strong>False types.</strong> The name says .pdf, <code>mime_type</code> says program or archive</li>
<li><strong>Many S0 or REJ</strong> from one address: a scan, or a forgotten setting</li>
<li><strong>NXDOMAIN</strong>: many names that do not exist, from one computer</li>
</ul>
<blockquote>
<p>A line in a log is a reason to look closer, never a verdict. Owen may have good reasons for his long connection. Ask him.</p>
</blockquote>
<p>In companies, programs such as a SIEM collect these logs. They often prefer <strong>JSON</strong>, where each value carries its name: <code>{&quot;ts&quot;:1797667230.0,&quot;uid&quot;:&quot;CRex...&quot;,&quot;id.orig_h&quot;:&quot;10.20.4.44&quot;,...}</code>.</p>
<p>Logs of connections are personal data, too, because they show who did what. Fix how long you keep them, and who may read them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.zeek.org/en/master/logs/conn.html" target="_blank" rel="noopener noreferrer">The Zeek documentation: conn.log</a></li>
<li><a href="https://docs.zeek.org/en/master/logs/index.html" target="_blank" rel="noopener noreferrer">The Zeek documentation: logs</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/94/final" target="_blank" rel="noopener noreferrer">NIST SP 800-94: Guide to Intrusion Detection and Prevention Systems</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"16-wifi-frames",title:"Forty seconds of air: Wi-Fi frames",summary:"Lily is thrown off the Wi-Fi every day at lunch. The air in the canteen is full of frames that a normal recording never shows. Read who calls, who joins, who sends in plain text, and who shouts goodbye in a false name.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["wi-fi",802.11,"monitor mode","beacon","probe request","deauthentication","evil twin","wpa"],objectives:["Say what monitor mode shows and a normal recording does not","Read beacons, probe requests and the way into a network","Find a false access point and forged goodbye frames","Explain what WPA2, WPA3 and protected management frames do"],standards:{mitre_attack:["T1557.004","T1040","T1499"],nist:["SP 800-153","SP 800-97"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","files","guide"],open:["packets"],banner:!1,notify:{title:"Gone again",body:"Lily: every day at noon my laptop loses the Wi-Fi in the canteen, and when I am back, something feels odd. Martin has put a sensor there with permission of Mary. It has recorded forty seconds. Can you see anything?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`air.pcap   Tuesday 22 December 2026, 12:00:00 to 12:00:40 (UTC), canteen, channel 6, monitor mode

Our access point in the canteen (one device, two networks):
  Harbourline-Staff   f0:9f:c2:10:04:06   WPA2
  Harbourline-Guest   f2:9f:c2:10:04:06   open, for visitors
Lily's laptop         a4:83:e7:45:37:2c
Owen's laptop         3c:52:82:93:45:2e

Mary has agreed to this recording. It may be used only for this fault.
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/air.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/air.pcap",scene:"air",at:"2026-12-22T12:00:00Z"}]}},checks:[{id:"channel",title:"Choose the first frame. The sensor writes radio data before each frame. On which **channel** did it listen?",type:"answer_submitted",prompt:"Number",accept:["6","channel 6"],see:{t:"Monitor mode",id:"s-monitor-mode"},near:[{k:"ans",v:"2437",html:"That is the frequency in MHz. The channel stands beside it."}],hints:["Choose the first line, and look at the details below.","Open <strong>802.11 radio information</strong>. There stand channel, speed and signal strength.","Channel <strong>6</strong>"],learnHtml:"This recording looks different from all others: no IP addresses, but radio data and MAC addresses. The sensor hears one channel at a time, so this is only a part of the air.",answer:{v:"6"},titleHtml:"Choose the first frame. The sensor writes radio data before each frame. On which <strong>channel</strong> did it listen?"},{id:"beacon",title:"Networks announce themselves with **beacons** (`wlan.fc.type_subtype == 8`). How many different access points (BSS Id) call here?",detail:"Wireless > WLAN Traffic counts them for you",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Who is calling?",id:"s-who-is-calling"},near:[{k:"ans",v:"4",html:"Is one without a name among them? And the same name can be called by two."},{k:"ans",v:"3",html:"These are the names that you can see. Count the BSS Ids."}],hints:["Menu Wireless &gt; <strong>WLAN Traffic</strong> has one line for each access point.","Or filter <code>wlan.fc.type_subtype == 8</code>, and compare the source addresses.","In the shell the names appear as hexadecimal text. <code>xxd -r -p</code> turns one back into letters.","<strong>5</strong>. Two of them belong to the same device in the canteen."],learnHtml:"More than half of all frames are beacons. Each access point says &quot;I am here&quot; ten times per second, all day long.",answer:{v:"5"},titleHtml:"Networks announce themselves with <strong>beacons</strong> (<code>wlan.fc.type_subtype == 8</code>). How many different access points (BSS Id) call here?",detailHtml:"Wireless &gt; WLAN Traffic counts them for you"},{id:"hidden",title:'One of them sends no name, because it is "hidden". What is its BSS Id?',type:"answer_submitted",prompt:"MAC address",accept:["b0:39:56:81:0c:44"],see:{t:"Who is calling?",id:"s-who-is-calling"},near:[{k:"ans",v:"ff:ff:ff:ff:ff:ff",html:"That is the destination, everybody. Look at the BSS Id."}],hints:["In the column Info of the beacons: <code>SSID=Wildcard (Broadcast)</code>.","The BSS Id stands in the details, in the part IEEE 802.11 Beacon frame.","<strong>b0:39:56:81:0c:44</strong>"],learnHtml:"Somebody nearby thinks that a network without a name is a secret. Everybody sees it, only the name is missing, and that is called out by its own devices.",answer:{v:"b0:39:56:81:0c:44"},titleHtml:"One of them sends no name, because it is &quot;hidden&quot;. What is its BSS Id?"},{id:"twin",title:"Our staff network is called by **two** access points. One of them is not in the README. What is its BSS Id?",type:"answer_submitted",prompt:"MAC address",accept:["00:c0:ca:9b:12:7e"],see:{t:"False access points and false goodbyes",id:"s-false-access-points-and-false-goodbyes"},near:[{k:"ans",v:"f0:9f:c2:10:04:06",html:"That is the real one, it stands in the README. Which is the other?"},{k:"ans",v:"f2:9f:c2:10:04:06",html:"That is our guest network. Look at those with the name Harbourline-Staff."}],hints:["<code>wlan.fc.type_subtype == 8 &amp;&amp; wlan.ssid == &quot;Harbourline-Staff&quot;</code>","Compare the source with the README. The second one begins to call only after 14 seconds. The column Source shows the maker instead of the first half. The whole address stands in the details, in the line BSS Id.","<strong>00:c0:ca:9b:12:7e</strong>"],learnHtml:"A name can be chosen by anybody. The address of the access point is the better sign, if you have a list of your own ones.",answer:{v:"00:c0:ca:9b:12:7e"},titleHtml:"Our staff network is called by <strong>two</strong> access points. One of them is not in the README. What is its BSS Id?"},{id:"open",title:"Compare the beacons of the two. The real one demands encryption. What does the false one say about **Privacy**: `true` or `false`?",type:"answer_submitted",prompt:"true or false",accept:["false","no","0","open","not required","data confidentiality not required"],see:{t:"False access points and false goodbyes",id:"s-false-access-points-and-false-goodbyes"},near:[{k:"ans",v:"true",html:"That is the real one. Choose a beacon of 00:c0:ca:9b:12:7e."}],hints:["Choose one of its beacons. Open <strong>IEEE 802.11 Wireless Management</strong>, Fixed parameters, Capabilities Information.","The line Privacy: not required. As a field: <strong>false</strong>"],learnHtml:"The false one is louder than the real one: -39 instead of -48. And it makes it easy for everybody: no password needed.",answer:{v:"false"},titleHtml:"Compare the beacons of the two. The real one demands encryption. What does the false one say about <strong>Privacy</strong>: <code>true</code> or <code>false</code>?"},{id:"probe",title:"An old laptop (00:21:6a:3c:90:17) calls for networks that it knows (`wlan.fc.type_subtype == 4`). In which **hotel** has its owner been?",type:"answer_submitted",prompt:"Name of the network",accept:["hotel-lighthouse-oban","hotel lighthouse oban","lighthouse oban"],see:{t:"Who is calling?",id:"s-who-is-calling"},near:[{k:"ans",v:"leith airport free",html:"That is the airport. There is one name more."}],hints:["Filter <code>wlan.fc.type_subtype == 4</code>, and read the names in the column Info.","It asks three times each round: once without a name, once for an airport, once for a hotel.","<strong>Hotel-Lighthouse-Oban</strong>"],learnHtml:"This laptop tells everybody nearby where it has been. An attacker only has to offer a network with such a name, and it connects by itself.",answer:{v:"hotel-lighthouse-oban"},titleHtml:"An old laptop (00:21:6a:3c:90:17) calls for networks that it knows (<code>wlan.fc.type_subtype == 4</code>). In which <strong>hotel</strong> has its owner been?"},{id:"join",title:"Lily's laptop joins at 4.6 seconds. After the association, both sides prove that they know the password. Filter `eapol`. How many messages does this need **for each join**?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"The way into a network",id:"s-the-way-into-a-network"},near:[{k:"ans",v:"8",html:"That is right for the whole recording. She joined twice."}],hints:["Filter <code>eapol</code>. In the column Info stands which message it is.","Lily&#39;s laptop joins twice in the recording, so the messages appear twice.","<strong>4</strong> messages for each join"],learnHtml:"In these messages the password never appears. But they contain numbers that were calculated with it. Whoever records them can test guesses at home.",answer:{v:"4"},titleHtml:"Lily&#39;s laptop joins at 4.6 seconds. After the association, both sides prove that they know the password. Filter <code>eapol</code>. How many messages does this need <strong>for each join</strong>?"},{id:"guest",title:"The guest network is open. Everybody in the canteen can read what is not encrypted by itself. Filter `http`. Which **host** does the visitor's phone ask?",type:"answer_submitted",prompt:"Name",accept:["menu.galley-canteen.example"],see:{t:"The way into a network",id:"s-the-way-into-a-network"},near:[{k:"ans",v:"192.0.2.66",html:"That is the address. Look for the name in the line Host."}],hints:["Filter <code>http</code>, and choose the line with GET.","Open Hypertext Transfer Protocol, and look at the line Host.","<strong>menu.galley-canteen.example</strong>"],learnHtml:"This is what &quot;open&quot; means. The visitor only wanted to see the menu. The same would be true for a login page without HTTPS.",answer:{v:"menu.galley-canteen.example"},titleHtml:"The guest network is open. Everybody in the canteen can read what is not encrypted by itself. Filter <code>http</code>. Which <strong>host</strong> does the visitor&#39;s phone ask?"},{id:"deauth",title:'Now Lily\'s fault. `wlan.fc.type_subtype == 12` is **deauthentication**: "you are logged off". How many of these frames are there?',type:"answer_submitted",prompt:"Number",accept:["64"],see:{t:"False access points and false goodbyes",id:"s-false-access-points-and-false-goodbyes"},near:[{k:"ans",v:"32",html:"These go in one direction. Count both."}],hints:["Filter <code>wlan.fc.type_subtype == 12</code>.","The status line shows the number.","<strong>64</strong>"],learnHtml:"A real access point says goodbye once, perhaps twice. Here it rains, for almost three seconds. Until then Lily&#39;s laptop has given up.",answer:{v:"64"},titleHtml:"Now Lily&#39;s fault. <code>wlan.fc.type_subtype == 12</code> is <strong>deauthentication</strong>: &quot;you are logged off&quot;. How many of these frames are there?"},{id:"signal",title:"Half of them claim to come from our access point, which the sensor hears with -48 dBm. How strong are the deauthentication frames really?",type:"answer_submitted",prompt:"dBm",accept:["-71","71","-71 dbm"],see:{t:"Monitor mode",id:"s-monitor-mode"},near:[{k:"ans",v:"-48",html:"That is the real access point. Choose a frame of the type 12."},{k:"ans",v:"-39",html:"That is the false access point. Choose a frame of the type 12."}],hints:["Choose one of these frames, and open 802.11 radio information.","Compare with a beacon of f0:9f:c2:10:04:06: -48 dBm.","<strong>-71</strong> dBm, for the frames in both directions. One sender plays both roles."],learnHtml:"Names and addresses can be forged. But the strength with which a sender arrives depends on where he stands. Here somebody stands further away than our access point.",answer:{v:"-71"},titleHtml:"Half of them claim to come from our access point, which the sensor hears with -48 dBm. How strong are the deauthentication frames really?"},{id:"mfp",title:"With **protected management frames**, such false frames would have no effect. Which network here **requires** them (`wlan.rsn.capabilities.mfpr == 1`)?",type:"answer_submitted",prompt:"Name of the network",accept:["cafe-anchor","cafe anchor"],see:{t:"What helps",id:"s-what-helps"},near:[{k:"ans",v:"harbourline-staff",html:"There the bit is not set. Try the filter from the task."}],hints:["Filter <code>wlan.rsn.capabilities.mfpr == 1</code>.","<strong>Cafe-Anchor</strong>. Our access point can do it, too. Somebody only has to switch it on."],learnHtml:"Our network does not demand protection, and so it has none. A neighbour has done it better, with WPA3.",answer:{v:"cafe-anchor"},titleHtml:"With <strong>protected management frames</strong>, such false frames would have no effect. Which network here <strong>requires</strong> them (<code>wlan.rsn.capabilities.mfpr == 1</code>)?"},{id:"rule",title:"Next time you want to see the false access point at first sight. Open **View > Coloring Rules**, and add a rule with the filter `wlan.bssid == 00:c0:ca:9b:12:7e`",type:"simulated_state",condition:"pk.rule ~ /00:c0:ca:9b:12:7e/i",see:{t:"False access points and false goodbyes",id:"s-false-access-points-and-false-goodbyes"},near:[{k:"if",cond:"pk.filter ~ /00:c0:ca:9b:12:7e/ && !pk.rule",html:"The filter line shows only these frames. A colour rule is made in View &gt; Coloring Rules."}],hints:["Menu View &gt; <strong>Coloring Rules</strong>, then the button with the plus.","Give it a name, and type the filter <code>wlan.bssid == 00:c0:ca:9b:12:7e</code>. Then OK."],learnHtml:"Goodbye frames already have a colour in this viewer. Give one to the false access point as well, and it jumps out of thousands of beacons.",answer:{steps:["Give it a name, and type the filter <code>wlan.bssid == 00:c0:ca:9b:12:7e</code>.","Then OK."]},titleHtml:"Next time you want to see the false access point at first sight. Open <strong>View &gt; Coloring Rules</strong>, and add a rule with the filter <code>wlan.bssid == 00:c0:ca:9b:12:7e</code>"},{id:"save",title:"Save the evidence for Mary: only the deauthentication frames, as `/home/learner/deauth.pcapng`",type:"simulated_state",condition:"dfall(/home/learner/deauth.pcapng, wlan.fc.type_subtype == 12) && pcount(/home/learner/deauth.pcapng, 64)",see:{t:"What helps",id:"s-what-helps"},near:[{k:"if",cond:"pcapLike(/home/learner/deauth.pcapng) && !dfall(/home/learner/deauth.pcapng, wlan.fc.type_subtype == 12)",html:"Other frames are in your file, too. Export only the displayed ones."}],hints:["Filter <code>wlan.fc.type_subtype == 12</code>, then File &gt; Export Specified Packets, Displayed.","Or <code>tshark -r /srv/captures/air.pcap -Y &#39;wlan.fc.type_subtype == 12&#39; -w ~/deauth.pcapng</code>"],learnHtml:"Only 64 frames of 2163, and no content of anybody. That is the smallest file that proves what happened.",answer:{cmds:["tshark -r /srv/captures/air.pcap -Y 'wlan.fc.type_subtype == 12' -w /home/learner/deauth.pcapng"]},titleHtml:"Save the evidence for Mary: only the deauthentication frames, as <code>/home/learner/deauth.pcapng</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why does a recording on your laptop's normal Wi-Fi show no beacons?",options:["Your laptop is too slow for them","The card shows only its own data","Beacons are encrypted","Beacons exist only at night"],correct:1,explanation:"Only monitor mode shows the frames of the air as they are. Not every card and system can do it.",promptHtml:"Why does a recording on your laptop&#39;s normal Wi-Fi show no beacons?",optionsHtml:["Your laptop is too slow for them","The card shows only its own data","Beacons are encrypted","Beacons exist only at night"],explHtml:"Only monitor mode shows the frames of the air as they are. Not every card and system can do it."},{id:"q2",prompt:"Two access points call the same network name. What does this mean?",options:["The name can exist only once in one place, so one of the two access points is broken","Often normal in larger buildings, but check address, encryption and place","One of them is hidden","It is always an attack"],correct:1,explanation:"A company with ten access points has ten BSS Ids for one name. Suspicious is one that is not on the list, or has other security settings.",promptHtml:"Two access points call the same network name. What does this mean?",optionsHtml:["The name can exist only once in one place, so one of the two access points is broken","Often normal in larger buildings, but check address, encryption and place","One of them is hidden","It is always an attack"],explHtml:"A company with ten access points has ten BSS Ids for one name. Suspicious is one that is not on the list, or has other security settings."},{id:"q3",prompt:"Is a hidden network safer?",options:["Hardly, its name is still sent","Yes, it is encrypted twice","Only if the name is long","Yes, nobody can find it"],correct:0,explanation:"And the devices that know it call for it everywhere they go. A good password and WPA3 help, hiding does not.",promptHtml:"Is a hidden network safer?",optionsHtml:["Hardly, its name is still sent","Yes, it is encrypted twice","Only if the name is long","Yes, nobody can find it"],explHtml:"And the devices that know it call for it everywhere they go. A good password and WPA3 help, hiding does not."},{id:"q4",prompt:"Why could anybody send a goodbye in the name of the access point?",options:["Because the sensor was too far away to check who had sent the frames","Because the password was too short","In WPA2 without protection, management frames are not signed","Because the network was hidden"],correct:2,explanation:"Protected management frames (802.11w) add a check. WPA3 requires them, in WPA2 they can be switched on.",promptHtml:"Why could anybody send a goodbye in the name of the access point?",optionsHtml:["Because the sensor was too far away to check who had sent the frames","Because the password was too short","In WPA2 without protection, management frames are not signed","Because the network was hidden"],explHtml:"Protected management frames (802.11w) add a check. WPA3 requires them, in WPA2 they can be switched on."},{id:"q5",prompt:"An attacker records the four messages of a WPA2 join. What can he do with them?",options:["Read the password directly","Try passwords at home, without anybody noticing, so a short one falls","Join the network at once, because the messages work like a second password","Nothing at all"],correct:1,explanation:"This is the reason for throwing people off: they come back, and the messages can be recorded. A long password makes the guessing hopeless, WPA3 prevents it.",promptHtml:"An attacker records the four messages of a WPA2 join. What can he do with them?",optionsHtml:["Read the password directly","Try passwords at home, without anybody noticing, so a short one falls","Join the network at once, because the messages work like a second password","Nothing at all"],explHtml:"This is the reason for throwing people off: they come back, and the messages can be recorded. A long password makes the guessing hopeless, WPA3 prevents it."}],groups:[{title:"Who is calling",checks:["channel","beacon","hidden","twin","open"]},{title:"Who joins",checks:["probe","join","guest"]},{title:"Who disturbs",checks:["deauth","signal","mfp","rule","save"]}],walk:`<ol>
<li>Choose the first frame, open <strong>802.11 radio information</strong></li>
<li>Wireless &gt; WLAN Traffic. Or filter the beacons and compare the column Source</li>
<li>Filter <code>wlan.fc.type_subtype == 8</code>, look for a beacon with <code>SSID=Wildcard</code></li>
<li>Filter <code>wlan.ssid == &quot;Harbourline-Staff&quot; &amp;&amp; wlan.fc.type_subtype == 8</code>, compare with the README</li>
<li>In a beacon of the false one: Fixed parameters, Capabilities Information, Privacy</li>
<li>Filter <code>wlan.fc.type_subtype == 4</code>, read the names</li>
<li>Filter <code>eapol</code></li>
<li>Filter <code>http</code>, open the Hypertext Transfer Protocol</li>
<li>Filter <code>wlan.fc.type_subtype == 12</code></li>
<li>In such a frame: 802.11 radio information, Signal strength</li>
<li>Filter <code>wlan.rsn.capabilities.mfpr == 1</code></li>
<li>View &gt; Coloring Rules, the button with the plus, a name, the filter, OK</li>
<li>Filter, then File &gt; Export Specified Packets</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What monitor mode is, and what you may record with it</li>
<li>The three kinds of frames, and how a device joins a network</li>
<li>To find a false access point and forged goodbye frames</li>
<li>What WPA2, WPA3 and protected management frames do</li>
</ul>
<blockquote>
<p>Radio does not stop at your wall. With monitor mode you also receive the frames of neighbours and passers-by. Record only in your own network, with a written order, and only as much as you need. In many countries, reading the content of others is a crime. Sending false frames is forbidden as well, because it disturbs others.</p>
</blockquote>
<h2 id="s-monitor-mode">Monitor mode</h2>
<p>On a cable you see Ethernet frames. Your Wi-Fi card normally pretends to be a cable, too: it takes off the radio part and shows only your own data. In <strong>monitor mode</strong> it passes on everything that it hears on <strong>one channel</strong>, as it is.</p>
<p>Before each frame, the sensor writes a small note, the <strong>radiotap header</strong>: channel, speed and <strong>signal strength</strong>. The signal is given in dBm. It is always negative, and closer to zero is stronger:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>dBm</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>-40</td>
<td>Very near</td>
</tr>
<tr>
<td>-60</td>
<td>Good</td>
</tr>
<tr>
<td>-75</td>
<td>Weak, far away or behind walls</td>
</tr>
</tbody></table></div>
<p>A sender can forge his address, but not how strong he arrives at your sensor.</p>
<h2 id="s-three-kinds-of-frames">Three kinds of frames</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Examples</th>
<th>Filter <code>wlan.fc.type_subtype ==</code></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Management</strong></td>
<td>Beacon, probe request and response, authentication, association, deauthentication</td>
<td>8, 4, 5, 11, 0, 12</td>
</tr>
<tr>
<td><strong>Control</strong></td>
<td>Acknowledgement</td>
<td>29</td>
</tr>
<tr>
<td><strong>Data</strong></td>
<td>The content, usually encrypted</td>
<td>40 (QoS Data)</td>
</tr>
</tbody></table></div>
<p>Some terms: the <strong>SSID</strong> is the name of the network. The <strong>BSSID</strong> is the MAC address of one access point for one network. A large building has one SSID and many BSSIDs.</p>
<p>A name may contain any bytes, not only letters. So tshark 4.2 prints it as <strong>hexadecimal text</strong> with <code>-e wlan.ssid</code>, and an empty one as <code>&lt;MISSING&gt;</code>. <code>xxd -r -p</code> turns one value back into letters:</p>
<pre><code>echo 436166652d416e63686f72 | xxd -r -p        Cafe-Anchor
</code></pre>
<p>The column Info, <code>-e _ws.col.Info</code>, always shows the letters, and in a filter you write them, too: <code>wlan.ssid == &quot;Cafe-Anchor&quot;</code>.</p>
<h2 id="s-who-is-calling">Who is calling?</h2>
<p><strong>Beacon</strong>: about ten times per second, an access point calls &quot;I am here&quot;, with its name, channel and security. The line <strong>Privacy</strong> says whether encryption is needed. The part <strong>RSN Information</strong> says how: <code>PSK</code> is a shared password (WPA2), <code>SAE</code> is WPA3.</p>
<p>A <strong>hidden</strong> network sends its beacon with an empty name. That does not make it safe.</p>
<p><strong>Probe request</strong>: devices ask, too: &quot;Is anybody here?&quot; Some old ones even call the names of networks that they know. So a stranger can hear in which hotel you have been. Modern phones ask without names, and use random MAC addresses. Delete networks from the list that you no longer need.</p>
<h2 id="s-the-way-into-a-network">The way into a network</h2>
<ol>
<li>Authentication, two frames. In WPA2 only a formality</li>
<li>Association: &quot;I would like to join&quot;, &quot;yes&quot;</li>
<li>The <strong>four-way handshake</strong> (EAPOL): both sides prove that they know the password, without saying it, and agree on fresh keys</li>
<li>From now on, data is encrypted. The flag is <code>wlan.fc.protected</code></li>
</ol>
<p>In an <strong>open</strong> network, steps 3 and 4 are missing. Everything without its own encryption, such as HTTP or DNS, can be read by everybody nearby.</p>
<h2 id="s-false-access-points-and-false-goodbyes">False access points and false goodbyes</h2>
<p><strong>Evil twin.</strong> Somebody sets up an access point with the same name, often stronger. Devices that know the name may connect by themselves. Signs: a BSSID that is not on your list, other security settings, an unusual signal, or a beginning in the middle of the day.</p>
<p><strong>Deauthentication.</strong> The subtype 12 (deauthentication) means &quot;you are logged off&quot;. In WPA2 without protection, nobody checks who has sent it. So anybody can throw others off the network. Why? To disturb. Or to make devices look for a new access point, where the evil twin is waiting. Or to record a new four-way handshake, and to guess the password at home.</p>
<p>Signs: dozens of these frames in a few seconds, in both directions, with the wrong signal strength and numbers (SN) that do not fit the sequence of the real access point.</p>
<h2 id="s-what-helps">What helps</h2>
<ul>
<li><strong>Protected management frames</strong> (802.11w, MFP). In the beacon: <code>mfpr</code> means required, <code>mfpc</code> means possible. WPA3 requires them</li>
<li><strong>WPA3</strong>, or at least a long password for WPA2. In companies better a login for each person (802.1X), where the device also checks the network</li>
<li>A <strong>list of your BSSIDs</strong>, and a system that reports unknown ones with your name</li>
<li>For users: no automatic connection to open networks, and a VPN or HTTPS everywhere</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/153/final" target="_blank" rel="noopener noreferrer">NIST SP 800-153: Guidelines for Securing Wireless Local Area Networks</a></li>
<li><a href="https://www.wi-fi.org/discover-wi-fi/security" target="_blank" rel="noopener noreferrer">Wi-Fi Alliance: Security, WPA3 and protected management frames</a></li>
<li><a href="https://attack.mitre.org/techniques/T1557/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Evil Twin (T1557.004)</a></li>
</ul>
`,module:"12-packet-analysis"},{schema_version:1,id:"17-case-file",title:"Case 0063: the paid invoice",summary:"A customer has paid 18,400 to an account that is not ours. The letter with the new bank details came from Mary, but Mary has never written it. You have one recording, one hour and a half, and everything that you have learned in this module.",track:"core",difficulty:"intermediate",estimated_minutes:75,tags:["case file","incident response","phishing","mail","evidence","timeline"],objectives:["Work on a case without step-by-step help","Prove where a letter was written and how the password was lost","Tell people who are affected from people who are not","Save the evidence, and write a report for people who read no packets"],standards:{mitre_attack:["T1566.002","T1078","T1114.002","T1656"],nist:["SP 800-61","SP 800-86"],cis:["Control 6","Control 9","Control 17"]},lesson:"lesson.md",desktop:{machine:"pcap",apps:["packets","terminal","report","files","guide"],open:["packets"],banner:!1,notify:{title:"Case 0063",body:"Mary: Cranmore Timber has paid invoice 2031 to an account that I do not know. They say the letter came from me, from my address! I have not sent anything like that. The bank wants to know today what happened. Please help me.",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`case63.pcap   Thursday 14 January 2027, 08:30 to 10:00 (UTC), mirror port of sw1
case63.pcap.sha256   made by Martin directly after the recording

10.20.4.2 dns1   .20 web01   .25 mail01 (mail, and webmail on 443)   .30 files01   .70 cam1
.41 Mary   .42 Paige   .43 Martin   .44 Lily   .45 Tyler   .46 Owen
198.51.100.150   mail server of Cranmore Timber
198.51.100.80    updates of our browser

mail01 writes into each letter where it was written: X-Originating-IP
Ordered by Mary Oakley. Only for case 0063.
`,owner:"root",age:0},{path:"/srv/captures/case63.pcap.sha256",content:`e94f2c292f26860b9cfb5e95316560a0678f8848d955dc0deb0d8e0490cfbbfe  /srv/captures/case63.pcap
`,owner:"root",age:0}],net:{me:"pc1",lock:!0,packets:{open:"/srv/captures/case63.pcap"},devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1"},sw1:{type:"switch",at:[300,200]},r1:{type:"router",at:[480,90],ip:"10.20.4.1/24"}},cables:["pc1 sw1","r1 sw1"],traces:[{path:"/srv/captures/case63.pcap",scene:"letter",at:"2027-01-14T08:30:00Z"}]}},report:{title:"Incident report, case 0063",intro:"For Mary and for the bank. Short, exact, and only what the evidence shows.",fields:[{label:"How did the stranger get Mary's password?",options:["He guessed it","Mary typed it into a false login page","It was read out of the encrypted webmail","It was in a letter from Mary"],accept:["Mary typed it into a false login page"],wrong:"Look at 08:52. What was sent with POST, and to whom?"},{label:"Where was the letter with the new account written?",options:["On Mary's computer","At Cranmore Timber","Outside, at 203.0.113.90, through our webmail","On the server relay7.postbox-hub.example"],accept:["Outside, at 203.0.113.90, through our webmail"],wrong:"What does mail01 write into the header of this letter?"},{label:"Whose password must be changed at once?",options:["Only Mary's","Mary's and Lily's","Of all four who got the letter","Martin's, because he wrote to the same customer"],accept:["Only Mary's"],wrong:"Who has only looked at the page, and who has sent something?"},{label:"What must we assume about the content of Mary's mailbox?",options:["It is safe, because the connection was encrypted","Somebody outside has copied parts of it, over 200 kilobytes went out","It was deleted","Nothing can be said about it"],accept:["Somebody outside has copied parts of it, over 200 kilobytes went out"],wrong:"Compare both directions between mail01 and the stranger."},{label:"What do we know about the person at 203.0.113.90?",options:["He lives where the address is registered","He is an employee of Cranmore Timber","He is the owner of relay7.postbox-hub.example","Only the address and what was done from there. Not who it was"],accept:["Only the address and what was done from there. Not who it was"],wrong:"Write only what you can prove. An address is not a person."},{label:"What would have stopped the stranger, even with the password?",options:["A second factor for the webmail","A longer password","HTTPS for the webmail","A larger mailbox"],accept:["A second factor for the webmail"],wrong:"He knew the password, whatever its length, and the webmail was encrypted already."},{label:"And how can a customer notice such a letter?",options:["By the address of the sender, because it is always false","By a call to a known number before he pays to a new account","By the encryption","He cannot do anything"],accept:["By a call to a known number before he pays to a new account"],wrong:"The address of the sender was real this time. Which other way is there to ask Mary?"}],success:"Mary: the bank has stopped the payment in time. Cranmore Timber sends its thanks. From today on, nobody opens the webmail without a second factor. Case closed."},checks:[{id:"hash",title:"First the evidence itself. Is the recording still the one that Martin made? Check it against `/srv/captures/case63.pcap.sha256`",type:"simulated_state",condition:"(typed(/sha256sum (-c|--check)/) && printed(/case63\\.pcap: OK/)) || (typed(/sha256sum .*case63\\.pcap/) && printed(/e94f2c292f26860b/))",see:{t:"A plan",id:"s-a-plan"},near:[{k:"cmd",re:"^cat .*sha256",fl:"",html:"This is the value that it should have. Now calculate it: <code>sha256sum -c</code>."}],hints:["Martin has written the fingerprint into <code>/srv/captures/case63.pcap.sha256</code>.","<code>sha256sum -c /srv/captures/case63.pcap.sha256</code> calculates it again and compares. It should say OK."],learnHtml:"Before you open anything: is this really the file that was recorded? In front of a bank or a court, this is the first question.",answer:{cmds:["sha256sum -c /srv/captures/case63.pcap.sha256"]},titleHtml:"First the evidence itself. Is the recording still the one that Martin made? Check it against <code>/srv/captures/case63.pcap.sha256</code>"},{id:"letter",title:"Find the letter with the new bank details, on its way from mail01 to the customer. Which **account number** does it name?",type:"answer_submitted",prompt:"Number",accept:["5520-1187-03","5520118703"],see:{t:"Reading letters in a recording",id:"s-reading-letters-in-a-recording"},near:[{k:"ans",v:"2031",html:"That is the number of the invoice. The account stands two lines further down."},{k:"if",cond:"pk.follow && pk.filter ~ /192\\.0\\.2\\.180/",html:"That is another letter, which came in. You need the one that went out to the customer."}],hints:["Filter <code>smtp &amp;&amp; ip.addr == 198.51.100.150</code>. This is the server of the customer.","Right-click one of the lines, Follow, TCP Stream. There are two letters. Only one speaks about money.","The account is <strong>5520-1187-03</strong>"],learnHtml:"The letter is the one thing that you know for certain. It left mail01 without encryption, so it stands in the recording, word for word.",answer:{v:"5520-1187-03"},titleHtml:"Find the letter with the new bank details, on its way from mail01 to the customer. Which <strong>account number</strong> does it name?"},{id:"origin",title:"From which address was this letter **written**?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.90"],see:{t:"Reading letters in a recording",id:"s-reading-letters-in-a-recording"},near:[{k:"ans",v:"10.20.4.43",html:"That is Martin&#39;s letter about the loading on Monday. It is honest. Look at the other one."},{k:"ans",v:"10.20.4.25",html:"That is mail01, which delivered the letter. The header says where it was written."}],hints:["Read the header in the same stream, above the text.","The line is <code>X-Originating-IP</code>.","<strong>203.0.113.90</strong>"],learnHtml:"mail01 has noted for each letter where its writer sat. For Mary&#39;s own letters, this would be 10.20.4.41.",answer:{v:"203.0.113.90"},titleHtml:"From which address was this letter <strong>written</strong>?"},{id:"first",title:"When did this address open the **webmail** (port 443 of mail01) for the first time? (UTC)",type:"answer_submitted",prompt:"Time, like 08:45",accept:["09:05","/^0?9:05(:01.*)?$/"],see:{t:"A plan",id:"s-a-plan"},near:[{k:"ans",v:"09:04",html:"That was the attempt on port 22, which nobody answered. Look for port 443."},{k:"ans",v:"09:14",html:"That is when the letter went out. He was in the mailbox earlier."}],hints:["Filter <code>ip.addr == 203.0.113.90</code>, and show the time as UTC Time of Day.","It first tried port 22, without success. Then came port 443.","<strong>09:05</strong>"],learnHtml:"Now you have an address, and everything that it did here is evidence. First the beginning.",answer:{v:"09:05"},titleHtml:"When did this address open the <strong>webmail</strong> (port 443 of mail01) for the first time? (UTC)"},{id:"amount",title:"How many kilobytes went **from mail01 to this address** altogether? Round to a whole number, 1 kB = 1000 bytes",type:"answer_submitted",prompt:"Kilobytes",accept:["232","/^23[1-3]([.,]\\d+)?( ?kb)?$/","/^22[67]([.,]\\d+)?( ?kib)?$/"],see:{t:"A plan",id:"s-a-plan"},near:[{k:"ans",v:"243",html:"That is both directions together. Only from mail01 to him."},{k:"ans",v:"11",html:"That is the other direction, what he has sent."},{k:"ans",v:"447",html:"That is Paige&#39;s browser update. Look at the line with 203.0.113.90."}],hints:["Statistics &gt; Conversations, IPv4, the line with 203.0.113.90.","Two columns have bytes for one direction each. You need the one from mail01 outwards.","<strong>232</strong> kilobytes"],learnHtml:"The content is encrypted. But whoever only writes one letter does not need to load so much. He has read, and probably looked for invoices.",answer:{v:"232"},titleHtml:"How many kilobytes went <strong>from mail01 to this address</strong> altogether? Round to a whole number, 1 kB = 1000 bytes"},{id:"page",title:"He knew Mary's password. So how did he get it? Look at what Mary's computer did **before** 09:05. What is the name of the false website?",type:"answer_submitted",prompt:"Name",accept:["harbourline-mail.example","http://harbourline-mail.example/signin","http://harbourline-mail.example"],see:{t:"A plan",id:"s-a-plan"},near:[{k:"ans",v:"web01.harbourline.lab",html:"That is our own intranet. Look for a name that is not ours."},{k:"ans",v:"mail.harbourline.example",html:"That is the real webmail. The false page sent her there afterwards, so that she noticed nothing."}],hints:["Filter <code>http.request &amp;&amp; ip.src == 10.20.4.41</code>, and look at the hosts.","One name looks like ours, but it is not. It ends with <code>.example</code> and has a hyphen.","<strong>harbourline-mail.example</strong>"],learnHtml:"Encrypted webmail, a long password, and yet he came in at the first attempt. So he knew it. Passwords are most often lost where people type them in.",answer:{v:"harbourline-mail.example"},titleHtml:"He knew Mary&#39;s password. So how did he get it? Look at what Mary&#39;s computer did <strong>before</strong> 09:05. What is the name of the false website?"},{id:"sent",title:"At what time (UTC) was her password sent to it?",type:"answer_submitted",prompt:"Time, like 08:45",accept:["08:52","/^0?8:52(:\\d\\d.*)?$/"],see:{t:"A plan",id:"s-a-plan"},near:[{k:"ans",v:"08:58",html:"That was somebody else, and without a POST."},{k:"ans",v:"08:41",html:"That is when the letter with the link came in."}],hints:["In the same list, look for POST.","<strong>08:52</strong>"],learnHtml:"Between looking at a page and giving away a password lies one click. In HTTP this click is a POST.",answer:{v:"08:52"},titleHtml:"At what time (UTC) was her password sent to it?"},{id:"other",title:"Who **else** of our people has opened this page?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.44","lily"],see:{t:"Words for the report",id:"s-words-for-the-report"},near:[{k:"ans",v:"10.20.4.41",html:"That is Mary. Who else?"}],hints:["Filter <code>http.host == &quot;harbourline-mail.example&quot;</code>.","The other source has only a GET. This person has looked, and typed nothing.","<strong>10.20.4.44</strong>, Lily"],learnHtml:"One found victim is no reason to stop. Who else was on this page, and what did they do there?",answer:{v:"10.20.4.44"},titleHtml:"Who <strong>else</strong> of our people has opened this page?"},{id:"bait",title:"What led them there? Find the letter with the link. From which **mail address** did it claim to come?",type:"answer_submitted",prompt:"Mail address",accept:["support@harbourline-mail.example"],see:{t:"Reading letters in a recording",id:"s-reading-letters-in-a-recording"},near:[{k:"ans",v:"it support",html:"That is the name that the reader sees. The address stands behind it."}],hints:["Filter <code>smtp</code>, and look at the first conversation of the morning.","Behind <code>MAIL FROM:</code> stands the address of the sender.",'<strong><a href="mailto:support@harbourline-mail.example" target="_blank" rel="noopener noreferrer">support@harbourline-mail.example</a></strong>'],learnHtml:"Nobody types such an address by hand. There must have been a link, and links come by mail.",answer:{v:"support@harbourline-mail.example"},titleHtml:"What led them there? Find the letter with the link. From which <strong>mail address</strong> did it claim to come?"},{id:"people",title:"How many people at Harbourline got this letter?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Reading letters in a recording",id:"s-reading-letters-in-a-recording"},near:[{k:"ans",v:"1",html:"The line To: names only one address. The server has a line <code>RCPT TO:</code> for each person."},{k:"ans",v:"2",html:"Two have opened the page. How many got the letter?"}],hints:["In the same conversation, each person has a line of its own: <code>RCPT TO:</code>.","Mary, Lily, Martin and Paige: <strong>4</strong>"],learnHtml:"These people need a warning today, because the letter is still in their mailboxes.",answer:{v:"4"},titleHtml:"How many people at Harbourline got this letter?"},{id:"noise",title:"One more thing. At 08:35 another address, 192.0.2.201, knocked at ten ports of mail01. How many of them **answered**?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero","no"],see:{t:"A plan",id:"s-a-plan"},near:[{k:"ans",v:"10",html:"These are the ports that were tried. Is there one packet back?"},{k:"ans",v:"20",html:"These are the questions, each sent twice. Count the answers."}],hints:["Filter <code>ip.addr == 192.0.2.201</code>, and look at both directions.","Only questions, each one twice. No answer at all: <strong>0</strong>"],learnHtml:"Not everything that is strange belongs to your case. Check it, write one sentence about it, and go on.",answer:{v:"0"},titleHtml:"One more thing. At 08:35 another address, 192.0.2.201, knocked at ten ports of mail01. How many of them <strong>answered</strong>?"},{id:"save",title:"Save the evidence for the bank and the police: only the packets with **203.0.113.90** or **198.51.100.66**, as `/home/learner/case63-evidence.pcapng`",type:"simulated_state",condition:"pall(/home/learner/case63-evidence.pcapng, host 203.0.113.90 or host 198.51.100.66) && phas(/home/learner/case63-evidence.pcapng, host 203.0.113.90) && phas(/home/learner/case63-evidence.pcapng, host 198.51.100.66) && pcount(/home/learner/case63-evidence.pcapng, 300)",see:{t:"A plan",id:"s-a-plan"},near:[{k:"if",cond:"pcapLike(/home/learner/case63-evidence.pcapng) && !phas(/home/learner/case63-evidence.pcapng, host 198.51.100.66)",html:"The false website is missing. Both addresses belong into the file, with <code>||</code> between them."},{k:"if",cond:"pcapLike(/home/learner/case63-evidence.pcapng) && !pall(/home/learner/case63-evidence.pcapng, host 203.0.113.90 or host 198.51.100.66)",html:"There is traffic of other people in the file. Export only the displayed packets."}],hints:["Filter <code>ip.addr == 203.0.113.90 || ip.addr == 198.51.100.66</code>.","File &gt; Export Specified Packets, Displayed, with the name <code>/home/learner/case63-evidence.pcapng</code>."],learnHtml:"The recording contains a morning of six people. The bank and the police need two addresses of it. Do not give away more.",answer:{cmds:["tshark -r /srv/captures/case63.pcap -Y 'ip.addr == 203.0.113.90 || ip.addr == 198.51.100.66' -w /home/learner/case63-evidence.pcapng"]},titleHtml:"Save the evidence for the bank and the police: only the packets with <strong>203.0.113.90</strong> or <strong>198.51.100.66</strong>, as <code>/home/learner/case63-evidence.pcapng</code>"},{id:"rep",title:"Write the **report** for Mary and the bank",type:"simulated_state",condition:"report.ok",see:{t:"Words for the report",id:"s-words-for-the-report"},near:[],hints:["Everything stands in your answers above. Put them in order of time.","Who has only looked, and who has <strong>sent</strong> something? That decides whose password must be changed.","An address is not a person. Write what was done from there, and nothing more."],learnHtml:"Mary has to call a bank, a customer and four colleagues. She needs clear sentences, and she must be able to trust each of them.",answer:{steps:["An address is not a person.","Write what was done from there, and nothing more."]},titleHtml:"Write the <strong>report</strong> for Mary and the bank"}],flags:[],quiz:[{id:"q1",prompt:"The letter to the customer came from the real address and the real server. What does this teach?",options:["Mail addresses are always forged","The customer's mail server was broken","Only encrypted letters can be false","A real address does not prove the writer"],correct:3,explanation:"Whoever has the password writes with your name. This is called business email compromise, and it costs companies more than most other attacks.",promptHtml:"The letter to the customer came from the real address and the real server. What does this teach?",optionsHtml:["Mail addresses are always forged","The customer&#39;s mail server was broken","Only encrypted letters can be false","A real address does not prove the writer"],explHtml:"Whoever has the password writes with your name. This is called business email compromise, and it costs companies more than most other attacks."},{id:"q2",prompt:"Why was the password in the recording readable?",options:["tshark can open the passwords of all connections","The false page used HTTP without encryption","The webmail has no encryption","Mary had sent it by mail"],correct:1,explanation:"With HTTPS you would have seen only the name of the site and the time. Even that would have been enough to ask Mary.",promptHtml:"Why was the password in the recording readable?",optionsHtml:["tshark can open the passwords of all connections","The false page used HTTP without encryption","The webmail has no encryption","Mary had sent it by mail"],explHtml:"With HTTPS you would have seen only the name of the site and the time. Even that would have been enough to ask Mary."},{id:"q3",prompt:"Lily opened the false page, but has sent nothing. What do you do?",options:["Nothing, because no password was sent to anybody","Report her to the police","Talk to her and watch her account","Lock her account at once"],correct:2,explanation:"Without a POST there is no password in the wrong hands. But a page can do more than ask, so have a look at her computer, too.",promptHtml:"Lily opened the false page, but has sent nothing. What do you do?",optionsHtml:["Nothing, because no password was sent to anybody","Report her to the police","Talk to her and watch her account","Lock her account at once"],explHtml:"Without a POST there is no password in the wrong hands. But a page can do more than ask, so have a look at her computer, too."},{id:"q4",prompt:"In which order do you work after such a find?",options:["Delete the mailbox with all letters in it, set up the computer again, and only then look for causes","Write the report first, and lock the account next week","Save evidence, change the password and end all sessions, warn others, then improve","Call the attacker, then the bank"],correct:2,explanation:"Ending the sessions matters: somebody who is already logged in stays in, even with a new password.",promptHtml:"In which order do you work after such a find?",optionsHtml:["Delete the mailbox with all letters in it, set up the computer again, and only then look for causes","Write the report first, and lock the account next week","Save evidence, change the password and end all sessions, warn others, then improve","Call the attacker, then the bank"],explHtml:"Ending the sessions matters: somebody who is already logged in stays in, even with a new password."},{id:"q5",prompt:"Ten knocks without an answer at 08:35. How do you treat them in the report?",options:["Mention them shortly: seen, no answer, no connection to the case found","They prove that the firewall is broken","They are the beginning of this attack, because they came six minutes before the letter","Leave them out and tell nobody"],correct:0,explanation:"Scans happen on every public address, all day. Say what you have checked, and why it does not belong to the case.",promptHtml:"Ten knocks without an answer at 08:35. How do you treat them in the report?",optionsHtml:["Mention them shortly: seen, no answer, no connection to the case found","They prove that the firewall is broken","They are the beginning of this attack, because they came six minutes before the letter","Leave them out and tell nobody"],explHtml:"Scans happen on every public address, all day. Say what you have checked, and why it does not belong to the case."}],groups:[{title:"The letter",checks:["hash","letter","origin"]},{title:"The stranger",checks:["first","amount"]},{title:"The password",checks:["page","sent","other"]},{title:"The bait",checks:["bait","people","noise"]},{title:"The end",checks:["save","rep"]}],walk:`<ol>
<li><code>sha256sum -c</code>, with the file that Martin made</li>
<li>Filter <code>smtp</code>, look for the server of the customer, then Follow &gt; TCP Stream</li>
<li>In the same letter: the header</li>
<li>Filter this address and port 443, with the time of day in UTC</li>
<li>Statistics &gt; Conversations, IPv4. Mind the direction</li>
<li>Filter <code>http.request &amp;&amp; ip.src ==</code> Mary&#39;s address, and look for an unusual host</li>
<li>In the same list: a request with POST</li>
<li>Filter <code>http.host ==</code> the false name</li>
<li>Filter <code>smtp</code> again, and look at the first letter of the morning</li>
<li>In this conversation, count the lines <code>RCPT TO</code></li>
<li>Filter this address, and look at both directions</li>
<li>A filter with two addresses and <code>||</code>, then File &gt; Export Specified Packets</li>
<li>Put your notes in order, open the app Report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To work on a case with your own plan</li>
<li>To go from the damage back to the cause</li>
<li>To say who is affected, and who is not</li>
<li>To hand over evidence and a report that others can use</li>
</ul>
<p>This lab has no new tool. It puts together what you have learned: overview, filters, streams, TLS from the outside, the search for connections, and saving. The walkthrough tells you where to look, not what you will find.</p>
<h2 id="s-the-case">The case</h2>
<p>On Thursday, 14 January 2027, Cranmore Timber received a letter from <a href="mailto:mary@harbourline.lab" target="_blank" rel="noopener noreferrer">mary@harbourline.lab</a>. It said that the bank details had changed. They paid invoice 2031, 18,400, to the new account. Mary has not written this letter.</p>
<p>You have:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td><code>/srv/captures/case63.pcap</code></td>
<td>All traffic at the switch, 08:30 to 10:00 UTC</td>
</tr>
<tr>
<td><code>/srv/captures/case63.pcap.sha256</code></td>
<td>Its fingerprint, made by Martin directly after the recording</td>
</tr>
<tr>
<td><code>/srv/captures/README.txt</code></td>
<td>Who is who</td>
</tr>
</tbody></table></div>
<p>This kind of fraud is called <strong>business email compromise</strong>. Somebody gets into a real mailbox, reads who has to pay what, and sends a letter at the right moment. No malicious program is needed.</p>
<h2 id="s-a-plan">A plan</h2>
<p><strong>1. Check the evidence.</strong> If the file has changed since it was recorded, everything that follows is worthless. <code>sha256sum -c FILE.sha256</code> compares.</p>
<p><strong>2. Begin with what you know for sure.</strong> Here it is a letter to a customer. Mail between servers often runs without encryption, so you can find it and read it.</p>
<p><strong>3. Go backwards.</strong> Each answer gives the next question:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You know</th>
<th>You ask</th>
</tr>
</thead>
<tbody><tr>
<td>The letter</td>
<td>Where was it written?</td>
</tr>
<tr>
<td>The address of the writer</td>
<td>What else did it do here, since when, and how much did it take?</td>
</tr>
<tr>
<td>It could log in</td>
<td>How did it get the password?</td>
</tr>
<tr>
<td>The way of the password</td>
<td>Who else walked this way?</td>
</tr>
</tbody></table></div>
<p><strong>4. Look at the rest.</strong> Is there anything that does not fit? Does it belong to the case or not? Write down both.</p>
<p><strong>5. Save.</strong> Copy only what belongs to the case. The recording contains the traffic of six people, and most of it is nobody&#39;s business.</p>
<p><strong>6. Report.</strong> For people who have never seen a packet.</p>
<h2 id="s-reading-letters-in-a-recording">Reading letters in a recording</h2>
<p>A letter between servers uses SMTP on port 25. You know the commands from module 11:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Tells you</th>
</tr>
</thead>
<tbody><tr>
<td><code>MAIL FROM:</code></td>
<td>Where answers go. Can be invented</td>
</tr>
<tr>
<td><code>RCPT TO:</code></td>
<td>One line for each person who gets it</td>
</tr>
<tr>
<td><code>DATA</code></td>
<td>Then comes the letter: header, empty line, text</td>
</tr>
</tbody></table></div>
<p>The <strong>header</strong> has more than a mail program shows. Many servers add from where the letter was written, for example <code>X-Originating-IP</code>. Lines that your <strong>own</strong> server has written can be trusted. Everything else can be invented by the sender.</p>
<p>Right-click, <strong>Follow &gt; TCP Stream</strong> shows the whole conversation.</p>
<h2 id="s-words-for-the-report">Words for the report</h2>
<ul>
<li>Facts first: time in UTC, address, what was done</li>
<li>&quot;Somebody at 203.0.113.0/24&quot; is a fact. &quot;A hacker from abroad&quot; is a guess</li>
<li>Separate <strong>affected</strong> (data was lost) from <strong>touched</strong> (has seen it, nothing was lost)</li>
<li>Say what you do not know</li>
<li>End with measures: today, this week, this year</li>
</ul>
<blockquote>
<p>A password that you find in a recording is still a secret. Do not write it into the report, only that it was sent.</p>
</blockquote>
<h2 id="s-after-the-report">After the report</h2>
<p>Today: change the password, <strong>end all sessions</strong>, check whether the mailbox forwards letters to somebody, call the customer and the bank. This week: a second factor for the webmail, a warning to everybody, and the false domain on the block list. This year: the rule that nobody changes bank details without a call to a known number.</p>
<p>In the UK such cases are reported to Report Fraud, in the USA to the Internet Crime Complaint Center (IC3). The faster, the better: banks can often stop a payment only within hours.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3: Incident Response Recommendations</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86: Guide to Integrating Forensic Techniques into Incident Response</a></li>
<li><a href="https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise" target="_blank" rel="noopener noreferrer">FBI: Business Email Compromise</a></li>
<li><a href="https://attack.mitre.org/techniques/T1566/002/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Phishing, Spearphishing Link (T1566.002)</a></li>
</ul>
`,module:"12-packet-analysis"}]};export{o as default};
