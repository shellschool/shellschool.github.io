import"./chunk.JYSITELL.js";var o={id:"08-networking",number:8,title:"Networking fundamentals",tagline:"Build networks, watch every packet travel, and find out why one never arrives.",skills:["Cables and Wi-Fi","Ethernet and switches","Layers","IPv4 and IPv6","Subnetting","ARP","Routing","ICMP","VLANs","Wi-Fi security","Troubleshooting"],summary:"Every attack and every defence travels through a network. You build small networks by hand, take real packets apart, calculate subnets without fear, separate what must not meet, and solve a case where the network itself is the witness.",qc:[19,18,18,14,9,9,5],rabbits:[{id:"pigeon",title:"The network with feathers",story:"In 1990, an official internet document described how to send packets by carrier pigeon. In 2001, a group in Bergen really did it: nine packets left, four answers came back, and the fastest took 53 minutes. Five packets never got an answer.",clue:"Ask for a kind of packet carrier that eats grain.",when:"tried(/pigeon|avian|rfc ?1149/i)",link:["Pigeon-powered internet takes flight","https://en.wikipedia.org/wiki/IP_over_Avian_Carriers"],clueHtml:"Ask for a kind of packet carrier that eats grain."}],labs:[{schema_version:1,id:"01-what-is-a-network",title:"What is a network?",summary:"Look inside a small office. Send your first packets, stop the time while they travel, pull a cable, and follow the way out to the internet.",track:"core",difficulty:"beginner",estimated_minutes:35,tags:["network","lan","wan","packets","ping","client","server"],objectives:["Name the parts of a small network","Watch a packet travel from device to device","Tell a LAN from a WAN","Explain what a client and a server are"],standards:{nist:["NICE K0001"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["netlab","terminal","guide","pc2","packets"],open:["netlab"],banner:!1,notify:{title:"Your first day at the depot",body:"Mary: Welcome! This is the network of our small office. Click everything, you cannot break anything here. Your computer is pc1.",icon:"netlab"},net:{me:"pc1",title:"The depot",about:"The office of a small shipping firm. Click a device or a cable to look inside.",lock:!0,ports:!1,devices:{pc1:{type:"pc",at:[120,90],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.20",locked:!0,info:"Your computer"},pc2:{type:"pc",at:[120,230],os:"windows",user:"paige",ip:"10.20.4.22/24",gw:"10.20.4.1",dns:"10.20.4.20",info:"The computer of Paige"},web01:{type:"server",at:[300,330],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server of the office",services:{http:{paths:{"/":`<h1>Harbourline notice board</h1>
<p>Word of the day: BOLLARD</p>
<p>Ship arriving today: Northern Lark</p>
`}},ssh:!0},zone:{"web01.harbourline.lab":"10.20.4.20","pc2.harbourline.lab":"10.20.4.22","printer1.harbourline.lab":"10.20.4.50","www.example":"198.51.100.10"}},printer1:{type:"printer",at:[450,330],ip:"10.20.4.50/24",gw:"10.20.4.1",info:"The printer in the corridor"},sw1:{type:"switch",at:[300,170],info:"The switch in the cabinet"},r1:{type:"router",at:[470,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},isp:{type:"internet",at:[640,170],label:"internet",info:"The provider, and the rest of the world",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1","pc2 sw1","web01 sw1","printer1 sw1","r1:eth0 sw1:p8",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]],notes:[{at:[40,20],w:500,h:385,text:"Office: one LAN",tone:0},{at:[560,90],w:160,h:165,text:"Outside: WAN",tone:1}]}},checks:[{id:"look",title:"Click the switch `sw1` in the Network Lab and look inside",type:"simulated_state",condition:"lab.device == sw1",see:{t:"The parts of a network",id:"s-the-parts-of-a-network"},near:[{k:"if",cond:"lab.device && !lab.device == sw1",html:"That is another device. The switch is called <code>sw1</code>, in the middle."}],hints:["The switch is the flat box in the middle of the picture.","Choose <strong>Select</strong> in the toolbar, then click the device with the name sw1.","Open the Network Lab and click the flat box <code>sw1</code> once. The panel then shows its ports and its MAC table."],learnHtml:"The picture shows a whole office. Rectangles with a row of small sockets are switches: all cables of the office meet there. Click a device, and the panel shows what is inside.",answer:{steps:["Open the Network Lab and click the flat box <code>sw1</code> once.","The panel then shows its ports and its MAC table."]},titleHtml:"Click the switch <code>sw1</code> in the Network Lab and look inside"},{id:"count",title:"How many cables end at the switch?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"The shape of a network",id:"s-the-shape-of-a-network"},near:[{k:"ans",v:"4",html:"One is missing. The router <code>r1</code> is connected with the switch, too."},{k:"ans",v:"6",html:"The cable between the router and the internet does not end at the switch."},{k:"ans",v:"8",html:"The switch has 8 ports, but not all of them are used."}],hints:["Click <code>sw1</code> and look at the part &quot;Ports&quot; in the panel. Or count the lines in the picture.","Two computers, a server, a printer, and one more.","pc1, pc2, web01, printer1 and r1 make <strong>5</strong>."],learnHtml:"One cable per device, and all of them end at one point: this shape is called a <strong>star</strong>. The panel of the switch lists the ports, and says where each cable goes.",answer:{v:"5"},titleHtml:"How many cables end at the switch?"},{id:"me",title:"Open the Terminal. Which IP address does your computer `pc1` have?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.21","10.20.4.21/24"],see:{t:"The parts of a network",id:"s-the-parts-of-a-network"},near:[{k:"ans",v:"127.0.0.1",html:"That is <code>lo</code>, the computer itself. Look at eth0."}],hints:["Open the Terminal. The command is <code>ip</code>, with the letter <code>a</code> for address.","<code>ip -br a</code> gives a short table. The network card is called eth0.","The line of eth0 says <strong>10.20.4.21</strong>."],learnHtml:"Every host in a network has an address, so that others can send it something. <code>ip -br a</code> lists the network cards of your computer with their addresses. <code>lo</code> is the computer talking to itself.",answer:{v:"10.20.4.21"},titleHtml:"Open the Terminal. Which IP address does your computer <code>pc1</code> have?"},{id:"first",title:"Send your first ping, from `pc1` to `pc2`",detail:"Use Add Simple PDU, the envelope in the Network Lab",type:"simulated_state",condition:"pinged(pc1, pc2)",see:{t:"Ping: are you there?",id:"s-ping-are-you-there"},near:[{k:"if",cond:"lab.pinged && !pinged(pc1, pc2)",html:"A PDU was sent, but not from <code>pc1</code> to <code>pc2</code>. The first click is the sender."}],hints:["Choose <strong>Add Simple PDU</strong> in the toolbar. Then click two devices.","The first click is the sender, <code>pc1</code>. The second one is the receiver, <code>pc2</code>.","Click Add Simple PDU, then <code>pc1</code>, then <code>pc2</code>. You can also type <code>ping -c 1 10.20.4.22</code> in the Terminal."],learnHtml:"<code>ping</code> asks another computer for a sign of life. In the Network Lab you can send one with two clicks. The tool is the envelope, <strong>Add Simple PDU</strong>. PDU is the general word for a piece of data on its way.",answer:{cmds:["ping -c 1 10.20.4.22"]},titleHtml:"Send your first ping, from <code>pc1</code> to <code>pc2</code>",detailHtml:"Use Add Simple PDU, the envelope in the Network Lab"},{id:"inside",title:"Switch to Simulation mode, send another ping, and open an ICMP event",type:"simulated_state",condition:"frame.ICMP && lab.mode && lab.step",see:{t:"Watch it in the Network Lab",id:"s-watch-it-in-the-network-lab"},near:[{k:"if",cond:"lab.mode == simulation && !lab.step",html:"The time stands still. Send a PDU, then press Capture / Forward."},{k:"if",cond:"frame.ARP && !frame.ICMP",html:"That was ARP, the question before the ping: your computer has to find out where its neighbour is. Press Capture / Forward until ICMP appears."}],hints:["The switch between Realtime and Simulation is at the bottom right of the Network Lab.","In Simulation mode, send a PDU from <code>pc1</code> to <code>pc2</code> as before. Then press <strong>Capture / Forward</strong> until the type ICMP appears in the Event List.","Simulation, Add Simple PDU from pc1 to pc2, Capture / Forward several times, then click a line with <strong>ICMP</strong> in the Event List. Go back to <strong>Realtime</strong> afterwards."],learnHtml:"A packet is on the cable for less than a millisecond. So stop the time! In <strong>Simulation</strong> mode, nothing moves until you press <strong>Capture / Forward</strong>. Each press goes on to the next event. Click an event or an envelope to see what is in it. ICMP is the protocol of ping.",answer:{steps:["Simulation, Add Simple PDU from pc1 to pc2, Capture / Forward several times, then click a line with <strong>ICMP</strong> in the Event List.","Go back to <strong>Realtime</strong> afterwards."]},titleHtml:"Switch to Simulation mode, send another ping, and open an ICMP event"},{id:"word",title:"`web01` is a web server. What is the word of the day on its page?",detail:"`curl http://web01/`",type:"answer_submitted",prompt:"One word",accept:["bollard"],see:{t:"Clients and servers",id:"s-clients-and-servers"},near:[{k:"ans",v:"northern lark",html:"That is the ship. The word of the day is one line above."}],hints:["The command is in the task. Type it into the Terminal.","<code>curl http://web01/</code>, then read the line with &quot;Word of the day&quot;.","The word is <strong>BOLLARD</strong>. That is the post on a quay to which ships are tied."],learnHtml:"A server waits for questions, and a client asks. <code>curl</code> is a small web client for the Terminal. It asks the web server for a page and prints it, with the marks that a browser would hide.",answer:{v:"bollard"},titleHtml:"<code>web01</code> is a web server. What is the word of the day on its page?",detailHtml:"<code>curl http://web01/</code>"},{id:"switchoff",title:"Switch off one device, so that `pc1` reaches nobody any more",type:"simulated_state",condition:"lab.power ~ /^(sw1|r1|web01|pc2|printer1) off$/ && !power(sw1)",see:{t:"The shape of a network",id:"s-the-shape-of-a-network"},near:[{k:"if",cond:"lab.power ~ /off/ && power(sw1)",html:"That device is off, but <code>pc1</code> still reaches the others. Which one do all of them need?"}],hints:["Where do all cables meet?","Click the switch, and look at the buttons in the panel.","Click <code>sw1</code>, then <strong>Switch off</strong>."],learnHtml:"A star has one weak point. If one computer is off, the others still work. But one device in this office is needed by everybody. It is a <strong>single point of failure</strong>.",answer:{steps:["Click <code>sw1</code>, then <strong>Switch off</strong>."]},titleHtml:"Switch off one device, so that <code>pc1</code> reaches nobody any more"},{id:"proof",title:"Prove it: ping `10.20.4.22` once from the Terminal, and read what your computer says",type:"simulated_state",condition:"pingfail(pc1, 10.20.4.22)",see:{t:"Ping: are you there?",id:"s-ping-are-you-there"},near:[{k:"if",cond:"power(sw1)",html:"The switch is on, so the ping works. Switch <code>sw1</code> off first."},{k:"prog",name:"ping"}],hints:["In the Terminal, send one ping to the address in the task.","<code>ping -c 1</code> and then the address.","<code>ping -c 1 10.20.4.22</code>"],learnHtml:"Never trust the picture alone. Test it. With the switch off, your computer asks for pc2, and nobody answers. Read the message: <strong>Destination Host Unreachable</strong> comes from your own computer.",answer:{cmds:["ping -c 1 10.20.4.22"]},titleHtml:"Prove it: ping <code>10.20.4.22</code> once from the Terminal, and read what your computer says"},{id:"repair",title:"Switch it on again and test the connection to the printer",type:"simulated_state",condition:'power(sw1) && pinged(pc1, printer1) && lab.power == "sw1 on"',see:{t:"Ping: are you there?",id:"s-ping-are-you-there"},near:[{k:"if",cond:"!power(sw1)",html:"The switch is still off."},{k:"if",cond:"power(sw1) && !pinged(pc1, printer1)",html:"The switch is on. Now ping the printer."}],hints:["Switch <code>sw1</code> on in the same place where you switched it off.","The printer has the address 10.20.4.50. Its name is printer1.","Click <code>sw1</code>, <strong>Switch on</strong>. Then <code>ping -c 1 10.20.4.50</code>."],learnHtml:"Every repair has two parts: repair it, and test it. The switch has forgotten everything it knew, but it learns again within a moment.",answer:{cmds:["ping -c 1 10.20.4.50"]},titleHtml:"Switch it on again and test the connection to the printer"},{id:"door",title:"Which device connects the office with the outside world?",type:"answer_submitted",prompt:"Name",accept:["r1","router","the router","router r1","the router r1"],see:{t:"LAN, WAN and the internet",id:"s-lan-wan-and-the-internet"},near:[{k:"ans",v:"sw1",html:"The switch connects devices inside the office. Who has a cable to the outside?"},{k:"ans",v:"isp",html:"That is the provider, already outside. Who stands between the office and the provider?"},{k:"ans",v:"internet",html:"That is the outside world. Which device of the office leads there?"}],hints:["It is the only device with two cables to different areas of the picture.","Click the devices between the office and the cloud. One of them has two interfaces with two addresses.","It is the router, <strong>r1</strong>."],learnHtml:"Your office is a LAN. The internet consists of other networks. A special device stands in both: it has one card in the office and one outside, and passes packets from one to the other.",answer:{v:"r1"},titleHtml:"Which device connects the office with the outside world?"},{id:"far",title:"Reach a computer far away: ping `www.example`",type:"simulated_state",condition:"pinged(pc1, 198.51.100.10)",see:{t:"LAN, WAN and the internet",id:"s-lan-wan-and-the-internet"},near:[{k:"if",cond:"!power(sw1)",html:"The switch is off, so nothing gets out."},{k:"prog",name:"ping"}],hints:["The same command as before, with a name instead of an address.","<code>ping -c 1</code> and the name.","<code>ping -c 1 www.example</code>"],learnHtml:"From your computer, there is no difference in the command. You use the name of a computer on the other side of the sea, and the routers find the way. Watch in the Network Lab how the packet leaves the office.",answer:{cmds:["ping -c 1 www.example"]},titleHtml:"Reach a computer far away: ping <code>www.example</code>"},{id:"time",title:"How long does the way to `www.example` and back take, in whole milliseconds?",type:"answer_submitted",prompt:"Milliseconds",accept:["24","25","/^2[45](\\.\\d+)?( ?ms)?$/"],see:{t:"Bandwidth and latency",id:"s-bandwidth-and-latency"},near:[{k:"ans",v:"0",html:"That is the time inside the office. Ping <code>www.example</code>."}],hints:['Look at the line that begins with &quot;64 bytes from <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a>&quot;.',"Send two pings, and take the number after <code>time=</code>, without what stands behind the dot.","About <strong>24</strong> milliseconds."],learnHtml:'Look at <code>time=</code> in the answer. Inside the office it was a small part of a millisecond. The packet to <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a> travels through long cables, and even light needs time for that. This time is the <strong>latency</strong>.',answer:{v:"24"},titleHtml:"How long does the way to <code>www.example</code> and back take, in whole milliseconds?"}],flags:[],quiz:[{id:"q1",prompt:"What is a LAN?",options:["A cable with eight wires","A network that covers a whole country, run by a provider","A network in one place, such as a home or an office","Another word for the internet and its websites"],correct:2,explanation:"LAN means local area network. The links between places far apart are a WAN, a wide area network.",promptHtml:"What is a LAN?",optionsHtml:["A cable with eight wires","A network that covers a whole country, run by a provider","A network in one place, such as a home or an office","Another word for the internet and its websites"],explHtml:"LAN means local area network. The links between places far apart are a WAN, a wide area network."},{id:"q2",prompt:"Your browser asks web01 for a page. Which role does your computer have?",options:["Router","Switch","Client","Server"],correct:2,explanation:"The client asks and the server answers. The same computer can be both, for different programs.",promptHtml:"Your browser asks web01 for a page. Which role does your computer have?",optionsHtml:["Router","Switch","Client","Server"],explHtml:"The client asks and the server answers. The same computer can be both, for different programs."},{id:"q3",prompt:"Why did `pc1` reach nobody when the switch was off?",options:["The switch had deleted the addresses of all computers","The router was missing too","All cables of the office meet in the switch","The other computers were off as well"],correct:2,explanation:"In a star, every cable leads to one point. It is easy to extend, but the point in the middle must work.",promptHtml:"Why did <code>pc1</code> reach nobody when the switch was off?",optionsHtml:["The switch had deleted the addresses of all computers","The router was missing too","All cables of the office meet in the switch","The other computers were off as well"],explHtml:"In a star, every cable leads to one point. It is easy to extend, but the point in the middle must work."},{id:"q4",prompt:"A connection has a high bandwidth but a high latency. What does that mean?",options:["Little data per second, but every answer arrives at once","Much data per second, but every answer takes long to arrive","Little data per second, and every answer takes long to arrive","It is fast by day and slow at night"],correct:1,explanation:"Bandwidth is how much fits through per second. Latency is how long one packet is on its way. A ship full of disks has a huge bandwidth and a terrible latency.",promptHtml:"A connection has a high bandwidth but a high latency. What does that mean?",optionsHtml:["Little data per second, but every answer arrives at once","Much data per second, but every answer takes long to arrive","Little data per second, and every answer takes long to arrive","It is fast by day and slow at night"],explHtml:"Bandwidth is how much fits through per second. Latency is how long one packet is on its way. A ship full of disks has a huge bandwidth and a terrible latency."},{id:"q5",prompt:"What is a protocol?",options:["A file in which a device writes down all its messages","The name of a server","Rules for a conversation that both sides follow","A kind of cable"],correct:2,explanation:"Without shared rules, the bytes on the cable would mean nothing. ARP, IP, ICMP, TCP and HTTP are all protocols.",promptHtml:"What is a protocol?",optionsHtml:["A file in which a device writes down all its messages","The name of a server","Rules for a conversation that both sides follow","A kind of cable"],explHtml:"Without shared rules, the bytes on the cable would mean nothing. ARP, IP, ICMP, TCP and HTTP are all protocols."}],groups:[{title:"Look around",checks:["look","count","me"]},{title:"Your first packets",checks:["first","inside","word"]},{title:"When something fails",checks:["switchoff","proof","repair"]},{title:"To the outside",checks:["door","far","time"]}],walk:`<ol>
<li>In the Network Lab, click <code>sw1</code>. The panel shows its ports</li>
<li>Count the lines that end at sw1: 5</li>
<li><code>ip -br a</code>: 10.20.4.21</li>
<li>Choose Add Simple PDU, click <code>pc1</code>, then <code>pc2</code></li>
<li>Choose Simulation, Add Simple PDU, click pc1 and pc2 again, press Capture / Forward a few times, and click an ICMP event. Then go back to Realtime</li>
<li><code>curl http://web01/</code>: BOLLARD</li>
<li>Click <code>sw1</code>, then <strong>Switch off</strong></li>
<li><code>ping -c 1 10.20.4.22</code>: Destination Host Unreachable</li>
<li>Click <code>sw1</code>, Switch on, then <code>ping -c 1 10.20.4.50</code></li>
<li>The router, <code>r1</code></li>
<li><code>ping -c 1 www.example</code></li>
<li><code>ping -c 2 www.example</code>: about 24 ms</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a network is made of, and what each part does</li>
<li>How a message travels as packets, from device to device</li>
<li>The difference between LAN, WAN and internet</li>
<li>What clients and servers are</li>
<li>How to test a connection with one command</li>
</ul>
<h2 id="s-the-parts-of-a-network">The parts of a network</h2>
<p>A <strong>network</strong> is two or more devices that can send each other data. That is all. A home with one phone and one router is a network, and so is a bank with 50,000 computers.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>What it does</th>
<th>In this lab</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Host</strong> or end device</td>
<td>Sends and receives data: computer, phone, server, printer, camera</td>
<td><code>pc1</code>, <code>pc2</code>, <code>web01</code>, <code>printer1</code></td>
</tr>
<tr>
<td><strong>Link</strong></td>
<td>Carries the signal: copper cable, glass fibre, radio</td>
<td>The lines</td>
</tr>
<tr>
<td><strong>Switch</strong></td>
<td>Connects the devices of one place with each other</td>
<td><code>sw1</code></td>
</tr>
<tr>
<td><strong>Router</strong></td>
<td>Connects different networks, and finds the way between them</td>
<td><code>r1</code></td>
</tr>
<tr>
<td><strong>Protocol</strong></td>
<td>The rules that both sides follow, so that they understand each other</td>
<td>ARP, IP, ICMP, TCP</td>
</tr>
</tbody></table></div>
<p>Each cable ends in a <strong>network card</strong>, also called NIC or network interface. On Linux the first one is often called <code>eth0</code>. The word <strong>port</strong> is used for the socket where a cable goes in. (Later you meet another kind of port, the number of a program. It is a different thing with the same name.)</p>
<h3 id="s-addresses">Addresses</h3>
<p>To receive a letter, you need an address. Every host has an <strong>IP address</strong>, such as <code>10.20.4.21</code>. In the Terminal, this shows yours:</p>
<pre><code>$ ip -br a
lo      UNKNOWN   127.0.0.1/8
eth0    UP        10.20.4.21/24
</code></pre>
<p><code>lo</code> is the computer talking to itself. <code>eth0</code> is the network card. The <code>/24</code> is explained in the lab about masks.</p>
<h2 id="s-how-a-message-travels">How a message travels</h2>
<p>A network does not send your photo in one piece. It cuts everything into small <strong>packets</strong> of at most about 1,500 bytes. Each packet carries the address of the sender and of the receiver, like an envelope. The devices on the way read the envelope and pass it on.</p>
<p>On a cable, the packet travels inside one more envelope, which is called a <strong>frame</strong>. For now you may think of them as the same thing. The lab about layers opens all the envelopes, one after another.</p>
<p>Small packets have good reasons:</p>
<ul>
<li>Many people can share one cable. Their packets take turns.</li>
<li>If one packet is lost, only this one has to be sent again.</li>
<li>Packets can take different ways. If one way is broken, they use another.</li>
</ul>
<p>A packet can be for one receiver (<strong>unicast</strong>), for everybody in the network (<strong>broadcast</strong>), or for a group (<strong>multicast</strong>).</p>
<h3 id="s-watch-it-in-the-network-lab">Watch it in the Network Lab</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Tool</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Select</strong></td>
<td>Click a device or a cable to look inside. Drag to move things</td>
</tr>
<tr>
<td><strong>Add Simple PDU</strong></td>
<td>The envelope. Click the sender, then the receiver, and it sends one ping</td>
</tr>
<tr>
<td><strong>Realtime</strong></td>
<td>Everything happens at once, as in real life</td>
</tr>
<tr>
<td><strong>Simulation</strong></td>
<td>The time stands still. <strong>Capture / Forward</strong> moves on to the next event, <strong>Play</strong> does it by itself</td>
</tr>
<tr>
<td><strong>Event List</strong></td>
<td>Every frame: from which device, to which device, which type. Click one to open it</td>
</tr>
</tbody></table></div>
<p>A <strong>PDU</strong> (protocol data unit) is the general word for a piece of data with its envelope. The well-known network simulators work in the same way, so you will find your way around in them.</p>
<p>Before the first ping, you see events called <strong>ARP</strong>. Your computer uses them to find out where its neighbour is. They have their own lab.</p>
<h2 id="s-ping-are-you-there">Ping: are you there?</h2>
<p><code>ping</code> sends a small packet and asks the other side to send it back. It is the first command that everybody types when a network has a problem.</p>
<pre><code>$ ping -c 1 10.20.4.22
64 bytes from 10.20.4.22: icmp_seq=1 ttl=128 time=0.19 ms
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>-c 1</code></td>
<td>Send one packet. Without it, ping on Linux goes on until you press Ctrl+C</td>
</tr>
<tr>
<td><code>time=0.19 ms</code></td>
<td>The way there and back took 0.19 thousandths of a second</td>
</tr>
<tr>
<td><code>ttl=128</code></td>
<td>How many more routers the packet may pass. More in the lab about ICMP</td>
</tr>
</tbody></table></div>
<p>If nobody answers, you see <code>Destination Host Unreachable</code>, or nothing at all and <code>100% packet loss</code> at the end.</p>
<h2 id="s-clients-and-servers">Clients and servers</h2>
<p>A <strong>server</strong> is a program that waits for questions. A <strong>client</strong> is a program that asks. When you open a web page, your browser is the client, and the web server sends the page. In the Terminal, <code>curl</code> can ask for a page as well:</p>
<pre><code>$ curl http://web01/
</code></pre>
<p>The word server is also used for the whole computer on which such a program runs. But the role is what counts: your laptop becomes a server at the moment when a program on it waits for questions. If there is no fixed server and all devices are equal, it is called <strong>peer to peer</strong>.</p>
<h2 id="s-the-shape-of-a-network">The shape of a network</h2>
<p>How devices are connected is called the <strong>topology</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Shape</th>
<th>Idea</th>
<th>Good</th>
<th>Bad</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Star</strong></td>
<td>Every device has its own cable to one switch</td>
<td>One broken cable disturbs only one device</td>
<td>If the switch fails, everybody is cut off</td>
</tr>
<tr>
<td><strong>Bus</strong></td>
<td>All devices hang on one long cable</td>
<td>Cheap. The first Ethernet networks looked like this</td>
<td>One break stops everybody</td>
</tr>
<tr>
<td><strong>Ring</strong></td>
<td>Each device is connected with two neighbours</td>
<td>Data can go the other way round</td>
<td>More complicated</td>
</tr>
<tr>
<td><strong>Mesh</strong></td>
<td>Many or all devices are connected with each other</td>
<td>Very hard to break. The internet is a mesh of networks</td>
<td>Many cables</td>
</tr>
</tbody></table></div>
<p>Offices use the star. A part that stops everything when it fails is called a <strong>single point of failure</strong>. Important networks have two of everything.</p>
<h2 id="s-lan-wan-and-the-internet">LAN, WAN and the internet</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Meaning</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>LAN</strong>, local area network</td>
<td>One place, own cables</td>
<td>The office</td>
</tr>
<tr>
<td><strong>WLAN</strong></td>
<td>A LAN by radio, better known as Wi-Fi</td>
<td>The phones in the office</td>
</tr>
<tr>
<td><strong>WAN</strong>, wide area network</td>
<td>Connects places that are far apart, usually rented from a provider</td>
<td>The line from the office to the provider</td>
</tr>
<tr>
<td><strong>Internet</strong></td>
<td>Tens of thousands of networks that agreed to pass on each other&#39;s packets</td>
<td>Everything behind <code>r1</code></td>
</tr>
</tbody></table></div>
<p>The internet is not the web. The <strong>web</strong> is one service that uses the internet, like mail, games and video calls.</p>
<h3 id="s-bandwidth-and-latency">Bandwidth and latency</h3>
<p>Two numbers describe a connection:</p>
<ul>
<li><strong>Bandwidth</strong>: how much data fits through in one second. It is measured in bits per second: 100 Mbit/s is 100 million bits. Eight bits are a byte, so 100 Mbit/s bring about 12 megabytes per second.</li>
<li><strong>Latency</strong>: how long a packet is on the way. In a LAN it is far below one millisecond. To another continent it is 100 milliseconds and more, because even light in a glass fibre needs time: about 5 microseconds for each kilometre.</li>
</ul>
<p>A download needs bandwidth. A game or a phone call needs low latency.</p>
<h2 id="s-why-this-matters-for-security">Why this matters for security</h2>
<p>Almost every attack travels through a network, and leaves traces there. If you know what normal traffic looks like, you notice what does not belong. And you can decide who may talk to whom in the first place. This whole module is the ground on which firewalls, monitoring and penetration tests stand.</p>
<p>Remember the rule that goes with this knowledge: you test and listen only in networks that belong to you, or where you have written permission.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1122" target="_blank" rel="noopener noreferrer">RFC 1122, Requirements for Internet Hosts</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work" target="_blank" rel="noopener noreferrer">How does the Internet work? (MDN)</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"shovel",title:"One spade, one country",story:"In 2011, a 75-year-old woman in Georgia was digging for copper and cut a glass fibre cable. In the neighbouring country Armenia, most of the internet was gone for about five hours. She said that she had never heard of the internet.",clue:"Reach the world with the router switched off.",when:"!power(r1) && pingfail(pc1, 198.51.100.10)",link:["Georgian woman cuts off web access to whole of Armenia","https://www.theguardian.com/world/2011/apr/06/georgian-woman-cuts-web-access"],clueHtml:"Reach the world with the router switched off."},{id:"selfping",title:"Alone with yourself",story:"You asked your own computer if it is there. It answered, of course. The whole range from 127.0.0.0 to 127.255.255.255 belongs to this conversation: more than 16 million addresses, reserved for talking to yourself.",clue:"Send a ping that never leaves your own computer. Use the Network Lab, or the address of the computer itself.",when:"typed(/^ping .*(10\\.20\\.4\\.21|127\\.\\d)/)",clueHtml:"Send a ping that never leaves your own computer. Use the Network Lab, or the address of the computer itself."},{id:"lo",title:"The first message was a crash",story:"On 29 October 1969, a student in Los Angeles wanted to send the word LOGIN to a computer in Stanford, 500 kilometres away. He typed L, he typed O, and the system crashed. So the first message on the network that became the internet was: LO.",clue:"Say hello to the world far away with curl, and look what it answers.",when:"typed(/^curl .*www\\.example/)",link:["The first message, 1969","https://www.icann.org/en/blogs/details/the-first-message-transmission-29-10-2019-en"],clueHtml:"Say hello to the world far away with curl, and look what it answers."}]},{schema_version:1,id:"02-cables-and-wifi",title:"Cables, Wi-Fi and hardware",summary:"A slow computer, a dead one, a server that loses packets, and a laptop without signal. Test the cables, lay a glass fibre, and find a free channel in the air.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["cables","ethernet","fibre","wifi","channels","ethtool","hardware"],objectives:["Find a bad cable with a tester and from the command line","Choose the right cable for a distance and a speed","Read signal strength and channels of a Wi-Fi network","Name the boxes in a network cabinet"],standards:{nist:["NICE K0050"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["netlab","terminal","air","guide","lap1","nas1"],open:["netlab"],banner:!1,notify:{title:"Four complaints this morning",body:"Martin: my computer pc1 is slow, pc2 is dead, copying to nas1 breaks off all the time, and the laptop in the yard has no Wi-Fi. Can you have a look?",icon:"netlab"},files:[{path:"/home/learner/wifi.txt",content:`Wi-Fi of the depot
------------------
Name      Harbourline
Password  seagull-on-the-crane

If the laptop in the yard is slow, somebody should look at the channel.
The cafe and the marina have Wi-Fi, too.
`,age:60}],net:{me:"pc1",title:"The depot, with problems",about:"Click a cable to test it. Green dots mean that the link works.",lock:"devices",far:{"sw1 sw2":300},devices:{pc1:{type:"pc",at:[100,80],ip:"10.20.4.21/24",hosts:{nas1:"10.20.4.17",pc2:"10.20.4.22",cam1:"10.20.4.77"},locked:!0,info:"Your computer"},pc2:{type:"pc",at:[100,230],os:"windows",user:"martin",ip:"10.20.4.22/24",info:"The computer of Martin"},nas1:{type:"server",at:[275,335],ip:"10.20.4.17/24",info:"The file server"},sw1:{type:"switch",at:[275,160],info:"The switch in the office"},sw2:{type:"switch",at:[460,70],ports:4,info:"The switch in the gatehouse"},cam1:{type:"camera",at:[610,70],ip:"10.20.4.77/24",info:"The camera at the gate"},ap1:{type:"ap",at:[410,270],tx:10,info:"The access point of the depot",ssids:[{ssid:"Harbourline",sec:"wpa2",pass:"seagull-on-the-crane",chan:4}]},lap1:{type:"laptop",at:[610,420],wifi:{},ip:"10.20.4.31/24",info:"The laptop in the yard"},cafe:{type:"ap",at:[690,215],tx:12,locked:!0,info:"The access point of the cafe next door",ssids:[{ssid:"Cafe Kai",sec:"wpa2",pass:"flatwhite2024",chan:1}]},marina:{type:"ap",at:[720,340],tx:12,locked:!0,info:"The access point of the marina",ssids:[{ssid:"Marina Guests",sec:"open",chan:11}]}},cables:["pc1 sw1 cat=5e len=12 fault=pair","pc2 sw1 cat=5e len=15 fault=cut","nas1 sw1 cat=6 len=8 fault=noisy","ap1 sw1 cat=6 len=22","cam1 sw2 cat=5e len=20"],notes:[{at:[30,10],w:440,h:395,text:"Office",tone:0},{at:[375,25],w:310,h:105,text:"Gatehouse, 300 metres away",tone:1}]}},checks:[{id:"slow",title:"Ask the network card of `pc1` about its cable. How fast is the link?",detail:"`ethtool eth0`",type:"answer_submitted",prompt:"Number, in Mbit/s",accept:["100","/^100 ?m(bit|b)?(\\/s|ps)?$/"],see:{t:"Is it the cable?",id:"s-is-it-the-cable"},near:[{k:"ans",v:"1000",html:"That is what the card could do. What does the line <code>Speed:</code> say?"}],hints:["Type the command from the task into the Terminal. You need no <code>sudo</code> for reading.","Look at the line that begins with <code>Speed:</code>.","It says <code>Speed: 100Mb/s</code>, so the answer is <strong>100</strong>. That is ten times less than possible."],learnHtml:"When something is slow, begin at the bottom. <code>ethtool</code> asks the network card what it knows about the cable: the speed on which both ends agreed, and if there is a link at all. The card of <code>pc1</code> and the switch can both do 1000 Mbit/s.",answer:{v:"100"},titleHtml:"Ask the network card of <code>pc1</code> about its cable. How fast is the link?",detailHtml:"<code>ethtool eth0</code>"},{id:"wires",title:"Click the cable of `pc1` in the Network Lab. How many of its eight wires are broken?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Two pairs or four",id:"s-two-pairs-or-four"},near:[{k:"ans",v:"2",html:"Two pairs, that is right. A pair has two wires."},{k:"ans",v:"8",html:"Then there would be no link at all, as with <code>pc2</code>."}],hints:["In the Network Lab, click the line between <code>pc1</code> and <code>sw1</code>.","The panel shows a cable tester with eight coloured lines. Broken ones have a gap and an x.","The lines 4, 5, 7 and 8 have a gap: that makes <strong>4</strong>."],learnHtml:"A network cable has eight wires in four pairs. The tester sends a signal through each of them. 100 Mbit/s needs only two pairs, but 1 Gbit/s needs all four. So a half broken cable still works, but slowly.",answer:{v:"4"},titleHtml:"Click the cable of <code>pc1</code> in the Network Lab. How many of its eight wires are broken?"},{id:"gigabit",title:"Replace this cable. Then the link has the full speed of 1 Gbit/s",type:"simulated_state",condition:"cable(pc1, sw1, 1000) && clean(pc1, sw1)",see:{t:"Two pairs or four",id:"s-two-pairs-or-four"},near:[{k:"if",cond:"cable(pc1, sw1, 1000) && !clean(pc1, sw1)",html:"The speed is right, but the cable is still damaged."},{k:"if",cond:"nocable(pc1, sw1)",html:"You have unplugged it. Connect <code>pc1</code> and <code>sw1</code> again with the tool Connections."}],hints:["Click the cable of <code>pc1</code> again, and look at the buttons below the tester.","The button is called <strong>Replace with a new cable</strong>.","Click the cable between pc1 and sw1, then <strong>Replace with a new cable</strong>. Check it with <code>ethtool eth0</code>."],learnHtml:"Nobody repairs the inside of a cable. You throw it away and take a new one. The two ends then agree on a new speed by themselves.",answer:{steps:["Click the cable between pc1 and sw1, then <strong>Replace with a new cable</strong>.","Check it with <code>ethtool eth0</code>."]},titleHtml:"Replace this cable. Then the link has the full speed of 1 Gbit/s"},{id:"dead",title:"`pc2` has no link at all. Find the reason, repair it, and ping it",type:"simulated_state",condition:"clean(pc2, sw1) && pinged(pc1, pc2)",see:{t:"Is it the cable?",id:"s-is-it-the-cable"},near:[{k:"if",cond:"clean(pc2, sw1) && !pinged(pc1, pc2)",html:"The link is there. Prove it with <code>ping -c 1 pc2</code>."},{k:"if",cond:"!clean(pc2, sw1) && pingfail(pc1, pc2)",html:"No answer, because the cable is still broken."}],hints:["The red dashed line in the picture is the one. Click it.","Replace the cable of <code>pc2</code>. Then send a ping from the Terminal.","Click the cable between pc2 and sw1, <strong>Replace with a new cable</strong>, then <code>ping -c 1 pc2</code>."],learnHtml:"No light at the socket means no link. Then every test further up is a waste of time. Look at the cable first. And after a repair, always test the way to the other side.",answer:{cmds:["ping -c 1 pc2"]},titleHtml:"<code>pc2</code> has no link at all. Find the reason, repair it, and ping it"},{id:"loss",title:"Send 20 fast pings to `nas1`. What happens to some of them?",detail:"`ping -c 20 -i 0.2 nas1`",type:"simulated_state",condition:"typed(/^ping .*nas1/) && sent(icmp and host 10.20.4.17)",see:{t:"Is it the cable?",id:"s-is-it-the-cable"},near:[{k:"prog",name:"ping"}],hints:["Type the command from the task. Then look at the last lines.","Some numbers of <code>icmp_seq</code> are missing, and the end shows <code>packet loss</code>.","<code>ping -c 20 -i 0.2 nas1</code>"],learnHtml:"A dead cable is easy to find. A cable that works most of the time is much worse. One ping tells you nothing here, so send many. <code>-c 20</code> sends twenty, and <code>-i 0.2</code> waits only a fifth of a second between them.",answer:{cmds:["ping -c 20 -i 0.2 nas1"]},titleHtml:"Send 20 fast pings to <code>nas1</code>. What happens to some of them?",detailHtml:"<code>ping -c 20 -i 0.2 nas1</code>"},{id:"errors",title:"Look at the counters of the card in `nas1`. Which counter shows damaged frames?",detail:"Command line of nas1: `ethtool -S eth0`",type:"answer_submitted",prompt:"Name of the counter",accept:["rx_crc_errors","crc_errors","crc errors","rx crc errors"],see:{t:"Is it the cable?",id:"s-is-it-the-cable"},near:[{k:"ans",v:"rx_dropped",html:"These frames were thrown away for another reason. Which one counts wrong checksums?"},{k:"ans",v:"tx_errors",html:"That is about sending. The damaged frames were received."},{k:"ans",v:"collisions",html:"Collisions belong to old networks with half duplex. Look for the checksum."}],hints:["Open the command line of <code>nas1</code>: double-click it in the Network Lab, or use the dock.","Type <code>ethtool -S eth0</code> there. One counter has the word for the checksum in its name.","It is <strong>rx_crc_errors</strong>. rx means received, and CRC is the checksum."],learnHtml:"Every frame ends with a checksum. If a bit was changed on the way, the card notices it, throws the frame away, and counts it. The counters of a card tell you what nobody complains about.",answer:{v:"rx_crc_errors"},titleHtml:"Look at the counters of the card in <code>nas1</code>. Which counter shows damaged frames?",detailHtml:"Command line of nas1: <code>ethtool -S eth0</code>"},{id:"nas",title:"Repair the connection of `nas1`, and measure it with `iperf3`",type:"simulated_state",condition:"clean(nas1, sw1) && iperf >= 900",see:{t:"Is it the cable?",id:"s-is-it-the-cable"},near:[{k:"if",cond:"clean(nas1, sw1) && !iperf >= 900",html:"The cable is new. Now measure: <code>iperf3 -c nas1</code>."},{k:"if",cond:"iperf < 900",html:"Much less than 900 Mbit/s. TCP slows down when packets are lost. Replace the cable of <code>nas1</code>, then measure again."}],hints:["First replace the cable, as before.","Then measure from <code>pc1</code>. <code>-c</code> means client, and after it stands the name of the other side.","Replace the cable between nas1 and sw1, then type <code>iperf3 -c nas1</code>."],learnHtml:"<code>iperf3</code> sends as much data as possible for a few seconds, and shows how much got through. On a good link with 1 Gbit/s you see about 940 Mbit/s. The rest is used by the headers of the packets.",answer:{cmds:["iperf3 -c nas1"]},titleHtml:"Repair the connection of <code>nas1</code>, and measure it with <code>iperf3</code>"},{id:"gate",title:"Connect `sw1` with `sw2` in the gatehouse, 300 metres away",type:"simulated_state",condition:"cable(sw1, sw2) && clean(sw1, sw2)",see:{t:"Glass fibre",id:"s-glass-fibre"},near:[{k:"if",cond:"!nocable(sw1, sw2) && !cable(sw1, sw2)",html:"There is a cable, but no link. 300 metres are too far for copper. Click the cable, and change its kind."}],hints:["Choose the tool <strong>Connections</strong>. A list next to it shows the kinds of cable.","Choose <strong>Fibre</strong> in the list. Then click <code>sw1</code>, and after it <code>sw2</code>.","Connections, Fibre, then drag from sw1 to sw2. If you have already used copper, click that cable and change its kind to Fibre."],learnHtml:"The gatehouse is 300 metres away. Copper ends at 100 metres. The signal becomes too weak, and there is no link. Light in a glass fibre does not have this problem.",answer:{steps:["Connections, Fibre, then drag from sw1 to sw2.","If you have already used copper, click that cable and change its kind to Fibre."]},titleHtml:"Connect <code>sw1</code> with <code>sw2</code> in the gatehouse, 300 metres away"},{id:"camera",title:"Is the camera at the gate alive? Ping `cam1`",type:"simulated_state",condition:"pinged(pc1, cam1)",see:{t:"The boxes in the cabinet",id:"s-the-boxes-in-the-cabinet"},near:[{k:"if",cond:"nocable(sw1, sw2)",html:"The gatehouse is not connected yet."},{k:"prog",name:"ping"}],hints:["Send one ping to the camera.","<code>ping -c 1 cam1</code>"],learnHtml:"Now two switches are connected, and all devices behind them belong to one network. For your computer, the camera is a neighbour, although it is 300 metres away.",answer:{cmds:["ping -c 1 cam1"]},titleHtml:"Is the camera at the gate alive? Ping <code>cam1</code>"},{id:"air",title:"Open the Wi-Fi Analyser. On which channel is the network Harbourline?",type:"answer_submitted",prompt:"Channel",accept:["4"],see:{t:"Bands and channels",id:"s-bands-and-channels"},near:[{k:"ans",v:"1",html:"That is the cafe next door."},{k:"ans",v:"11",html:"That is the marina."}],hints:["Open the <strong>Wi-Fi Analyser</strong> from the dock. Look at the list below the picture.","Find the line with the name Harbourline, and read the column &quot;Channel&quot;.","It is channel <strong>4</strong>. Its hill overlaps with the one of Cafe Kai on channel 1."],learnHtml:"The analyser shows all networks that the laptop can hear. Each hill is one network. The middle of the hill is its channel, and the height is its strength. Where hills overlap, the networks disturb each other.",answer:{v:"4"},titleHtml:"Open the Wi-Fi Analyser. On which channel is the network Harbourline?"},{id:"channel",title:"Two neighbours disturb it. Give `ap1` a channel where nobody else is",type:"simulated_state",condition:"quietair(ap1, Harbourline) && ssid(ap1, Harbourline, band, 2.4)",see:{t:"Bands and channels",id:"s-bands-and-channels"},near:[{k:"if",cond:"ssid(ap1, Harbourline, band, 5)",html:"5 GHz is a good idea in real life. But the old scanners in the depot know only 2.4 GHz. Choose from 1, 6 and 11."},{k:"if",cond:"!ssid(ap1, Harbourline, chan, 4) && !quietair(ap1, Harbourline)",html:"This channel still overlaps with a neighbour. The analyser shows it."}],hints:["Click <code>ap1</code> in the Network Lab. The panel shows its network with the channel.","One of the three good channels is still free.","Click <code>ap1</code>, and choose channel <strong>6</strong>. The analyser then shows three hills side by side."],learnHtml:"On 2.4 GHz only the channels 1, 6 and 11 leave each other alone. The cafe uses 1, and the marina uses 11. You can change only the access point that belongs to you.",answer:{steps:["Click <code>ap1</code>, and choose channel <strong>6</strong>.","The analyser then shows three hills side by side."]},titleHtml:"Two neighbours disturb it. Give <code>ap1</code> a channel where nobody else is"},{id:"join",title:"Connect the laptop `lap1` to Harbourline. The password is in `~/wifi.txt`",type:"simulated_state",condition:"wifi(lap1, Harbourline)",see:{t:"Signal strength",id:"s-signal-strength"},near:[{k:"if",cond:"wifi-failed",html:"The password was not right. It is <code>seagull-on-the-crane</code>."},{k:"cmd",re:"^nmcli .*wifi connect Marina",fl:"",html:"That is the open network of the marina. Everybody there can read along. Take Harbourline."}],hints:["<code>cat ~/wifi.txt</code> on <code>pc1</code> shows the password.","Open the command line of <code>lap1</code>, or click it in the Network Lab, and choose the network there.","On lap1: <code>nmcli dev wifi connect Harbourline password seagull-on-the-crane</code>"],learnHtml:"Now the laptop. It has no cable, so it needs the name of the network and the password. The password is in a file on your own computer. The connection is made on the laptop.",answer:{cmds:["[lap1] nmcli dev wifi connect Harbourline password seagull-on-the-crane"]},titleHtml:"Connect the laptop <code>lap1</code> to Harbourline. The password is in <code>~/wifi.txt</code>"},{id:"signal",title:"The signal is weak. Move the laptop or the access point until it is -60 dBm or better",type:"simulated_state",condition:"wifi(lap1, Harbourline) && signal(lap1, -60)",see:{t:"Signal strength",id:"s-signal-strength"},near:[{k:"if",cond:"!wifi(lap1, Harbourline)",html:"The laptop has lost the network. Connect it again."}],hints:["In the Network Lab, drag <code>lap1</code> with the mouse or your finger. The number changes while you move it.","Closer to <code>ap1</code> is better. The button <strong>Radio</strong> shows how far the access point reaches.","Drag <code>lap1</code> close to <code>ap1</code>, or <code>ap1</code> to the laptop, until the line says -60 dBm or a number closer to 0."],learnHtml:"Connected does not mean good. The number next to the dotted line is the signal in dBm. Closer to 0 is stronger, and from -60 dBm on, everything works well. Distance is the most important part.",answer:{steps:["Drag <code>lap1</code> close to <code>ap1</code>, or <code>ap1</code> to the laptop, until the line says -60 dBm or a number closer to 0."]},titleHtml:"The signal is weak. Move the laptop or the access point until it is -60 dBm or better"}],flags:[],quiz:[{id:"q1",prompt:"A link shows 100 Mbit/s, although both devices can do 1 Gbit/s. What is the most likely reason?",options:["Wi-Fi is disturbing it","A wrong IP address: the frames have to take a longer way","The switch has no internet","A damaged cable: two of the four pairs do not work"],correct:3,explanation:"100 Mbit/s needs two pairs of wires, 1 Gbit/s needs all four. A slow link is often a half broken cable.",promptHtml:"A link shows 100 Mbit/s, although both devices can do 1 Gbit/s. What is the most likely reason?",optionsHtml:["Wi-Fi is disturbing it","A wrong IP address: the frames have to take a longer way","The switch has no internet","A damaged cable: two of the four pairs do not work"],explHtml:"100 Mbit/s needs two pairs of wires, 1 Gbit/s needs all four. A slow link is often a half broken cable."},{id:"q2",prompt:"How long may a copper network cable be?",options:["500 metres","100 metres","10 metres","As long as you like"],correct:1,explanation:"100 metres, with the plugs and patch cables. For more, use glass fibre, or put a switch in between.",promptHtml:"How long may a copper network cable be?",optionsHtml:["500 metres","100 metres","10 metres","As long as you like"],explHtml:"100 metres, with the plugs and patch cables. For more, use glass fibre, or put a switch in between."},{id:"q3",prompt:"Which channels do not overlap on 2.4 GHz?",options:["1, 6 and 11","4, 8 and 12 are the official ones","1, 2 and 3","All 13 are separate"],correct:0,explanation:"The channels are 5 MHz apart, but a network is about 20 MHz wide. So only every fifth channel is free of the others.",promptHtml:"Which channels do not overlap on 2.4 GHz?",optionsHtml:["1, 6 and 11","4, 8 and 12 are the official ones","1, 2 and 3","All 13 are separate"],explHtml:"The channels are 5 MHz apart, but a network is about 20 MHz wide. So only every fifth channel is free of the others."},{id:"q4",prompt:"Which signal is the strongest?",options:["-95 dBm","-45 dBm","-67 dBm","-80 dBm"],correct:1,explanation:"The numbers are negative, and closer to 0 is stronger. -45 dBm is excellent, -80 dBm is hardly usable.",promptHtml:"Which signal is the strongest?",optionsHtml:["-95 dBm","-45 dBm","-67 dBm","-80 dBm"],explHtml:"The numbers are negative, and closer to 0 is stronger. -45 dBm is excellent, -80 dBm is hardly usable."},{id:"q5",prompt:"What does a rising number of CRC errors tell you?",options:["The DNS server is down","The disk is full","Somebody guesses passwords","Frames arrive damaged: look at the cable, the plug or the port"],correct:3,explanation:"Every frame ends with a checksum. If it does not fit, the card counts an error and throws the frame away.",promptHtml:"What does a rising number of CRC errors tell you?",optionsHtml:["The DNS server is down","The disk is full","Somebody guesses passwords","Frames arrive damaged: look at the cable, the plug or the port"],explHtml:"Every frame ends with a checksum. If it does not fit, the card counts an error and throws the frame away."}],groups:[{title:"The slow one and the dead one",checks:["slow","wires","gigabit","dead"]},{title:"The one that loses packets",checks:["loss","errors","nas"]},{title:"Far away",checks:["gate","camera"]},{title:"In the air",checks:["air","channel","join","signal"]}],walk:`<ol>
<li><code>ethtool eth0</code>: Speed 100Mb/s</li>
<li>Click the cable between pc1 and sw1: 4 wires are broken</li>
<li>Replace with a new cable</li>
<li>Click the cable of pc2 and replace it, then <code>ping -c 1 pc2</code></li>
<li><code>ping -c 20 -i 0.2 nas1</code>: some are lost</li>
<li>On nas1: <code>ethtool -S eth0</code>: <code>rx_crc_errors</code></li>
<li>Replace the cable of nas1, then <code>iperf3 -c nas1</code></li>
<li>Choose Connections, then Fibre, and connect sw1 with sw2</li>
<li><code>ping -c 1 cam1</code></li>
<li>Wi-Fi Analyser: channel 4</li>
<li>Click <code>ap1</code>: channel 6</li>
<li>On lap1: <code>nmcli dev wifi connect Harbourline password seagull-on-the-crane</code></li>
<li>Drag <code>lap1</code> closer to <code>ap1</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which cable fits which speed and distance</li>
<li>How to find a broken cable, with a tester and from the Terminal</li>
<li>How Wi-Fi shares the air, and why the channel matters</li>
<li>What the boxes in a network cabinet do</li>
</ul>
<h2 id="s-copper-cables">Copper cables</h2>
<p>The usual network cable has eight copper wires. They are twisted in four <strong>pairs</strong>, because twisting keeps disturbances out. So it is called <strong>twisted pair</strong>. The plug has eight contacts and is known as <strong>RJ45</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Category</th>
<th>Speed</th>
<th>Length</th>
<th>Remark</th>
</tr>
</thead>
<tbody><tr>
<td>Cat 5</td>
<td>100 Mbit/s</td>
<td>100 m</td>
<td>Old. Replace it when you see it</td>
</tr>
<tr>
<td>Cat 5e</td>
<td>1 Gbit/s</td>
<td>100 m</td>
<td>Fine for most desks. 2.5 Gbit/s often works</td>
</tr>
<tr>
<td>Cat 6</td>
<td>1 Gbit/s, 10 Gbit/s</td>
<td>100 m, up to 55 m</td>
<td>The usual choice today</td>
</tr>
<tr>
<td>Cat 6A</td>
<td>10 Gbit/s</td>
<td>100 m</td>
<td>Thicker, for new buildings</td>
</tr>
<tr>
<td>Cat 8</td>
<td>40 Gbit/s</td>
<td>30 m</td>
<td>Inside data centres</td>
</tr>
</tbody></table></div>
<p>The limit of <strong>100 metres</strong> counts for the whole way, with the plugs and the short cables at both ends.</p>
<p><strong>U/UTP</strong> has no metal around the pairs. <strong>S/FTP</strong> has a shield of foil and mesh, for places with strong disturbances, such as a machine hall. With <strong>PoE</strong> (Power over Ethernet), the same cable also brings electricity to cameras, phones and access points.</p>
<h3 id="s-two-pairs-or-four">Two pairs or four</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Speed</th>
<th>Pairs in use</th>
<th>Pins</th>
</tr>
</thead>
<tbody><tr>
<td>10 and 100 Mbit/s</td>
<td>2</td>
<td>1, 2, 3, 6</td>
</tr>
<tr>
<td>1 Gbit/s and more</td>
<td>4</td>
<td>all eight</td>
</tr>
</tbody></table></div>
<p>This explains a common riddle. Two devices agree on the best speed that works on both sides, which is called <strong>autonegotiation</strong>. If the pair on pins 4 and 5 or 7 and 8 is broken, they fall back to 100 Mbit/s. The computer still works, only ten times slower, and nobody looks at the cable.</p>
<h2 id="s-glass-fibre">Glass fibre</h2>
<p>In a <strong>fibre</strong>, light carries the data. It is thinner than a hair, it does not care about electricity or lightning, and it reaches far.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Reach</th>
<th>Use</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Multi-mode</strong></td>
<td>Up to about 300 to 550 m</td>
<td>Between racks and floors</td>
</tr>
<tr>
<td><strong>Single-mode</strong></td>
<td>10 km, with stronger lasers 80 km and more</td>
<td>Between buildings and cities, across the sea</td>
</tr>
</tbody></table></div>
<p>A fibre needs special plugs and modules (<strong>SFP</strong>) in the switch. Never look into the end of one: the light is invisible, and it can hurt your eye.</p>
<h2 id="s-is-it-the-cable">Is it the cable?</h2>
<p>Start at the bottom. No setting in the world repairs a broken wire.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>How to find out</th>
</tr>
</thead>
<tbody><tr>
<td>Is there a link?</td>
<td>The small light at the socket. <code>ip -br a</code> says <code>UP</code> or <code>DOWN</code></td>
</tr>
<tr>
<td>How fast is it?</td>
<td><code>ethtool eth0</code>, the line <code>Speed</code></td>
</tr>
<tr>
<td>Do frames arrive damaged?</td>
<td><code>ethtool -S eth0</code>, or <code>ip -s link</code>: errors</td>
</tr>
<tr>
<td>Are packets lost?</td>
<td><code>ping -c 20 -i 0.2 host</code>: the last line shows <code>packet loss</code></td>
</tr>
<tr>
<td>How much really gets through?</td>
<td><code>iperf3 -c host</code>. The other side runs <code>iperf3 -s</code></td>
</tr>
<tr>
<td>Which wire is broken?</td>
<td>A <strong>cable tester</strong>. It sends a signal through all eight wires</td>
</tr>
</tbody></table></div>
<p>Every Ethernet frame ends with a checksum, called <strong>CRC</strong>. The network card calculates it again. If the two numbers are different, the frame is thrown away without a word, and the counter <code>rx_crc_errors</code> goes up. A few errors in a year are normal. Many errors mean a bad cable, a loose plug or a dying port.</p>
<pre><code>$ ethtool eth0
        Speed: 100Mb/s
        Duplex: Full
        Link detected: yes
</code></pre>
<p><strong>Full duplex</strong> means that both sides send at the same time. <strong>Half duplex</strong> means that they take turns, as in old networks. If one side uses full and the other half, frames are lost all the time.</p>
<p>In the Network Lab, click a cable to see the tester, the speed and the damaged frames. The button &quot;Replace with a new cable&quot; does what it says. With the tool <strong>Connections</strong> you connect two devices, and next to it you choose the kind of cable.</p>
<h2 id="s-wi-fi">Wi-Fi</h2>
<p>Wi-Fi is a network by radio. An <strong>access point</strong> (AP) connects the radio with the cable. The name of a network is its <strong>SSID</strong>, for example Harbourline.</p>
<h3 id="s-bands-and-channels">Bands and channels</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Band</th>
<th>Reach</th>
<th>Room</th>
</tr>
</thead>
<tbody><tr>
<td>2.4 GHz</td>
<td>Far, also through walls</td>
<td>Only 3 channels without overlap: <strong>1, 6, 11</strong>. Often full</td>
</tr>
<tr>
<td>5 GHz</td>
<td>Shorter</td>
<td>Many channels, much faster</td>
</tr>
<tr>
<td>6 GHz</td>
<td>Shorter still</td>
<td>Very much room, only for new devices</td>
</tr>
</tbody></table></div>
<p>The air is shared by everybody. On the same channel, all networks take turns, like people in one conversation. That works, but everybody becomes slower. If two networks use <strong>overlapping</strong> channels, such as 1 and 4, it is worse: they do not understand each other, and talk at the same time.</p>
<p>On 2.4 GHz, a channel is 5 MHz further than the one before, but a network is about 20 MHz wide. So you leave a gap of five: 1, 6, 11.</p>
<h3 id="s-signal-strength">Signal strength</h3>
<p>The signal is measured in <strong>dBm</strong>. The numbers are negative, and closer to 0 is stronger. Every 3 dB less is half the power.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Signal</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>-30 to -55 dBm</td>
<td>Excellent</td>
</tr>
<tr>
<td>-56 to -67 dBm</td>
<td>Good, also for calls and video</td>
</tr>
<tr>
<td>-68 to -75 dBm</td>
<td>Weak. Web pages work, calls stutter</td>
</tr>
<tr>
<td>below -80 dBm</td>
<td>Hardly usable</td>
</tr>
</tbody></table></div>
<p>Distance, walls, metal and water make the signal weaker. A better place for the access point helps more than more power.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Standard</th>
<th>Year</th>
</tr>
</thead>
<tbody><tr>
<td>Wi-Fi 4</td>
<td>802.11n</td>
<td>2009</td>
</tr>
<tr>
<td>Wi-Fi 5</td>
<td>802.11ac</td>
<td>2013</td>
</tr>
<tr>
<td>Wi-Fi 6 and 6E</td>
<td>802.11ax</td>
<td>2021</td>
</tr>
<tr>
<td>Wi-Fi 7</td>
<td>802.11be</td>
<td>2024</td>
</tr>
</tbody></table></div>
<p>On Linux, <code>nmcli dev wifi list</code> shows the networks around you, and this connects:</p>
<pre><code>nmcli dev wifi connect Harbourline password &quot;the password&quot;
</code></pre>
<h2 id="s-the-boxes-in-the-cabinet">The boxes in the cabinet</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Device</th>
<th>What it does</th>
<th>Looks at</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Network card</strong> (NIC)</td>
<td>Connects a computer with a cable or by radio</td>
<td>Everything it receives</td>
</tr>
<tr>
<td><strong>Modem</strong></td>
<td>Translates between your network and the line of the provider</td>
<td>The signal</td>
</tr>
<tr>
<td><strong>Hub</strong></td>
<td>Repeats every signal on all ports. Extinct, and a gift for eavesdroppers</td>
<td>Nothing</td>
</tr>
<tr>
<td><strong>Switch</strong></td>
<td>Sends each frame only where it belongs</td>
<td>MAC addresses</td>
</tr>
<tr>
<td><strong>Access point</strong></td>
<td>A bridge between radio and cable</td>
<td>MAC addresses</td>
</tr>
<tr>
<td><strong>Router</strong></td>
<td>Connects networks</td>
<td>IP addresses</td>
</tr>
<tr>
<td><strong>Firewall</strong></td>
<td>Decides what may pass</td>
<td>Addresses, ports, content</td>
</tr>
<tr>
<td><strong>Patch panel</strong></td>
<td>Where all cables from the walls end. No electronics</td>
<td>Nothing</td>
</tr>
</tbody></table></div>
<p>The box from your internet provider is five of these in one: modem, router, switch, access point and firewall.</p>
<h2 id="s-physical-security">Physical security</h2>
<p>A network socket in a waiting room is a door into your network. Whoever can touch the cabinet can plug in a device, or cut everybody off. So: lock the cabinet, switch unused ports off, and label the cables. Glass fibre is harder to listen to than copper, but not impossible.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.wi-fi.org/discover-wi-fi" target="_blank" rel="noopener noreferrer">Wi-Fi Alliance: Discover Wi-Fi</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ethtool.8.html" target="_blank" rel="noopener noreferrer">ethtool(8) manual page</a></li>
<li><a href="https://networkmanager.dev/docs/api/latest/nmcli.html" target="_blank" rel="noopener noreferrer">nmcli reference</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"sharks",title:"Sharks like the internet",story:"Almost all traffic between continents runs through cables on the sea floor, as thick as a garden hose. In the 1980s, small sharks bit through four of them near the Canary Islands. Since then the cables wear better armour. Today two out of three faults come from anchors and fishing nets.",clue:"Lay a cable that is long enough to cross an ocean.",when:"lab.len >= 4000000",link:["Sharks do not dine on cables","https://www.fibre-systems.com/news/sharks-dont-dine-subsea-fibre-optic-cables-says-icpc"],clueHtml:"Lay a cable that is long enough to cross an ocean."},{id:"microwave",title:"The aliens in the kitchen",story:"For 17 years, a radio telescope in Parkes, Australia, received mysterious signals. In 2015 the researchers found the source: hungry colleagues who opened the microwave oven before it was finished. These ovens use the same frequency as Wi-Fi.",clue:"Ovens cook at 2,450 MHz. Tune your access point to the channel right there, 8 or 9.",when:"lab.channel ~ /^ap1 [89]$/",link:["Microwave oven to blame for mystery signal","https://www.theguardian.com/science/2015/may/05/microwave-oven-caused-mystery-signal-plaguing-radio-telescope-for-17-years"],clueHtml:"Ovens cook at 2,450 MHz. Tune your access point to the channel right there, 8 or 9."},{id:"wifiname",title:"It does not stand for anything",story:"Many people think that Wi-Fi means wireless fidelity. It means nothing. In 1999, an industry group paid a branding company for a name that was better than IEEE 802.11b. The slogan about fidelity was invented afterwards, and then dropped.",clue:"Ask the manual what Wi-Fi is.",when:"tried(/^(whatis|man|apropos|info|define|help) .*wi-?fi/i)",link:["The meaning of the name","https://en.wikipedia.org/wiki/Wi-Fi"],clueHtml:"Ask the manual what Wi-Fi is."}]},{schema_version:1,id:"03-build-a-network",title:"Build a network",summary:"An empty office with one computer and a router on the wall. Add devices, connect cables, give out addresses, make a classic mistake on purpose, and go online.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["topology","switch","static ip","dhcp","spanning tree","design"],objectives:["Connect devices to a switch","Set addresses by hand and with DHCP","Recognise two devices with the same address","Explain what happens when switches form a loop"],standards:{nist:["NICE K0001"],cis:["Control 1","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["netlab","terminal","files","guide"],open:["netlab"],banner:!1,notify:{title:"The new yard office",body:"Paige: the container is empty except for one computer and the router. The plan is in your home folder, plan.txt. You may start!",icon:"netlab"},files:[{path:"/home/learner/plan.txt",content:`Yard office, network plan
=========================
Network    10.20.6.0/24
Router     10.20.6.1    r1, already on the wall
pc1        10.20.6.21   your computer
pc2        10.20.6.22   for Martin
pc3        10.20.6.23   for the weighbridge
printer1   10.20.6.50
All others get an address from the router (DHCP), 10.20.6.100 and higher.
`,age:1}],net:{me:"pc1",title:"The yard office",about:"Add devices from the bar at the bottom. Click one, or drag it into the picture. Then connect them with Connections.",palette:["pc","laptop","server","printer","switch","hub"],devices:{pc1:{type:"pc",at:[130,150],info:"Your computer"},r1:{type:"router",at:[500,120],locked:!0,info:"The router on the wall",ifs:{eth0:{ip:"10.20.6.1/24"},eth1:{ip:"203.0.113.6/30"}},gw:"203.0.113.5",nat:"eth1",dhcpd:{pool:["10.20.6.100","10.20.6.199"],gw:"10.20.6.1",dns:"198.51.100.53",dev:"eth0"},services:{dhcp:!0}},isp:{type:"internet",at:[660,120],label:"internet",locked:!0,ifs:{eth0:{ip:"203.0.113.5/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}},"198.51.100.53":{name:"dns.example",ms:9,services:{dns:!0},zone:{"www.example":"198.51.100.10"}}}}},cables:[["r1:eth1","isp:eth0",{cat:"fibre",len:900}]],notes:[{at:[30,30],w:550,h:420,text:"Yard office",tone:0}]}},checks:[{id:"switch",title:"Add a switch to the empty office",type:"simulated_state",condition:"devs(switch, 1)",see:{t:"Devices and cables in the Network Lab",id:"s-devices-and-cables-in-the-network-lab"},near:[{k:"if",cond:"devs(hub, 1)",html:"That is a hub. It looks similar, but it repeats everything to everybody. Take the switch."}],hints:["The devices that you can add are in the bar at the bottom of the Network Lab.","Click <strong>Switch</strong> once, or drag it into the picture.","Click <strong>Switch</strong> in the bar at the bottom. A new device called <code>sw1</code> appears."],learnHtml:"Every small network begins with a switch in the middle. It needs no address and no settings. All other devices get one cable that leads to it.",answer:{steps:["Click <strong>Switch</strong> in the bar at the bottom.","A new device called <code>sw1</code> appears."]},titleHtml:"Add a switch to the empty office"},{id:"plug",title:"Connect `pc1` with the switch `sw1`",type:"simulated_state",condition:"cable(pc1, sw1)",see:{t:"Devices and cables in the Network Lab",id:"s-devices-and-cables-in-the-network-lab"},near:[{k:"if",cond:"devs(switch, 2) && nocable(pc1, sw1)",html:"Is the cable in the right switch? The first one is called <code>sw1</code>."}],hints:["Choose <strong>Connections</strong> in the toolbar.","Click <code>pc1</code> first, and then <code>sw1</code>. Or drag from one to the other.","Connections, <code>pc1</code>, <code>sw1</code>. The dots at both ends become green."],learnHtml:"The tool <strong>Connections</strong> puts a cable between two devices. Watch the small dots at the ends: green means that both sides feel each other. This is the link.",answer:{steps:["Connections, <code>pc1</code>, <code>sw1</code>.","The dots at both ends become green."]},titleHtml:"Connect <code>pc1</code> with the switch <code>sw1</code>"},{id:"second",title:"Add a second computer, `pc2`, and connect it with the switch as well",type:"simulated_state",condition:"dev(pc2) && cable(pc2, sw1)",see:{t:"Devices and cables in the Network Lab",id:"s-devices-and-cables-in-the-network-lab"},near:[{k:"if",cond:"dev(pc2) && nocable(pc2, sw1)",html:"<code>pc2</code> is there, but without a cable to <code>sw1</code>."},{k:"if",cond:"!nocable(pc1, pc2)",html:"<code>pc1</code> and <code>pc2</code> are connected directly. That works for two, but not for three. Connect <code>pc2</code> with the switch."}],hints:["Click <strong>Computer</strong> in the bar at the bottom. It is called <code>pc2</code>.","Then choose Connections again, and connect <code>pc2</code> with <code>sw1</code>.","Computer, then Connections, <code>pc2</code>, <code>sw1</code>."],learnHtml:"A network needs at least two that want to talk. The new computer gets the next free name by itself.",answer:{steps:["Computer, then Connections, <code>pc2</code>, <code>sw1</code>."]},titleHtml:"Add a second computer, <code>pc2</code>, and connect it with the switch as well"},{id:"addr1",title:"Give `pc1` its address from the plan, on the command line",detail:"`~/plan.txt`",type:"simulated_state",condition:"addr(pc1, 10.20.6.21/24)",see:{t:"Addresses by hand",id:"s-addresses-by-hand"},near:[{k:"if",cond:"ip-nomask",html:"The size is missing, so the network has only one address: your own. Remove it with <code>sudo ip addr del 10.20.6.21/32 dev eth0</code>, then add it again with <code>/24</code>."},{k:"cmd",re:"^ip a\\w* add",fl:"",html:"Changing the network needs administrator rights. Put <code>sudo</code> in front."},{k:"prog",name:"ip"}],hints:["Read the plan: <code>cat ~/plan.txt</code>. Then use the command <code>ip addr add</code>, with <code>sudo</code>.","The pattern is <code>sudo ip addr add ADDRESS/24 dev eth0</code>.","<code>sudo ip addr add 10.20.6.21/24 dev eth0</code>. Check it with <code>ip -br a</code>."],learnHtml:"The cable is there, but nobody has an address yet, so nobody can be called. The plan says which address belongs to which computer. The address needs its size, <code>/24</code>, or the computer thinks that it is alone in its network.",answer:{cmds:["sudo ip addr add 10.20.6.21/24 dev eth0"]},titleHtml:"Give <code>pc1</code> its address from the plan, on the command line",detailHtml:"<code>~/plan.txt</code>"},{id:"addr2",title:"Give `pc2` its address, in the panel of the Network Lab",type:"simulated_state",condition:"addr(pc2, 10.20.6.22/24)",see:{t:"Addresses by hand",id:"s-addresses-by-hand"},near:[{k:"if",cond:"addr(pc2, 10.20.6.21/24)",html:"That is the address of <code>pc1</code>. Every address may exist only once."},{k:"if",cond:"dev(pc2) && inside(pc2, 10.20.6.0/24) && noaddr(pc2, 10.20.6.22/24)",html:"The network is right, but the plan says 10.20.6.22."}],hints:["Choose <strong>Select</strong>, and click <code>pc2</code>.","The field is called &quot;IP address / size&quot;. Write the address from the plan, with <code>/24</code>.","Click <code>pc2</code>, write <code>10.20.6.22/24</code>, and press Enter."],learnHtml:"The panel of the Network Lab does the same as the command, with a form. On a real computer this is the window with the network settings.",answer:{steps:["Click <code>pc2</code>, write <code>10.20.6.22/24</code>, and press Enter."]},titleHtml:"Give <code>pc2</code> its address, in the panel of the Network Lab"},{id:"talk",title:"Can they talk? Ping `pc2` from `pc1`",type:"simulated_state",condition:"pinged(pc1, 10.20.6.22)",see:{t:"Check in this order",id:"s-check-in-this-order"},near:[{k:"prog",name:"ping"},{k:"if",cond:"pingfail(pc1, 10.20.6.22)",html:"No answer. Do both computers have a green link, and an address with <code>/24</code>?"}],hints:["Send one ping from the Terminal of <code>pc1</code>, or use Add Simple PDU.","<code>ping -c 1 ADDRESS</code>","<code>ping -c 1 10.20.6.22</code>"],learnHtml:"Cable, address, neighbour: always test in this order. If a neighbour answers, everything up to here is right.",answer:{cmds:["ping -c 1 10.20.6.22"]},titleHtml:"Can they talk? Ping <code>pc2</code> from <code>pc1</code>"},{id:"clash",title:"Now a mistake, on purpose: add `pc3`, connect it, and give it the address of `pc2`",type:"simulated_state",condition:"dev(pc3) && cable(pc3, sw1) && (conflict(pc2) || conflict(pc3))",see:{t:"The same address twice",id:"s-the-same-address-twice"},near:[{k:"if",cond:"dev(pc3) && nocable(pc3, sw1)",html:"<code>pc3</code> has no cable yet, so nobody notices the mistake."},{k:"if",cond:"addr(pc3, 10.20.6.23/24)",html:"That is the right address for later. First make the mistake: <code>10.20.6.22/24</code>."}],hints:["Add a third computer and connect it with <code>sw1</code>.","Give <code>pc3</code> the address that <code>pc2</code> already has: <code>10.20.6.22/24</code>.","Computer, Connections <code>pc3</code> to <code>sw1</code>, then click <code>pc3</code> and write <code>10.20.6.22/24</code>."],learnHtml:"This fault costs administrators whole days. Somebody takes an address that already belongs to another device. Build it once yourself, and you will recognise it later. Watch for the red mark with the exclamation mark.",answer:{steps:["Computer, Connections <code>pc3</code> to <code>sw1</code>, then click <code>pc3</code> and write <code>10.20.6.22/24</code>."]},titleHtml:"Now a mistake, on purpose: add <code>pc3</code>, connect it, and give it the address of <code>pc2</code>"},{id:"fix",title:"Repair the mistake: `pc3` gets its own address from the plan",type:"simulated_state",condition:"addr(pc3, 10.20.6.23/24) && noaddr(pc3, 10.20.6.22/24) && !conflict(pc2) && !conflict(pc3)",see:{t:"The same address twice",id:"s-the-same-address-twice"},near:[{k:"if",cond:"addr(pc3, 10.20.6.23/24) && addr(pc3, 10.20.6.22/24)",html:"<code>pc3</code> has both addresses now. Remove the wrong one: <code>sudo ip addr del 10.20.6.22/24 dev eth0</code> on <code>pc3</code>."}],hints:["The plan has an address for <code>pc3</code>.","Click <code>pc3</code>, and replace the address in the field.","<code>10.20.6.23/24</code>, then Enter. The red marks disappear."],learnHtml:"Click one of the two computers: the panel says which address exists twice, and who the other one is. The MAC address is the number of the network card, and it tells you which device you have to look for.",answer:{steps:["<code>10.20.6.23/24</code>, then Enter.","The red marks disappear."]},titleHtml:"Repair the mistake: <code>pc3</code> gets its own address from the plan"},{id:"printer",title:"Add the printer with its address, and reach it from `pc1`",type:"simulated_state",condition:"dev(printer1) && addr(printer1, 10.20.6.50/24) && pinged(pc1, printer1)",see:{t:"First the plan",id:"s-first-the-plan"},near:[{k:"if",cond:"dev(printer1) && noaddr(printer1, 10.20.6.50/24)",html:"The plan says 10.20.6.50 for the printer, with the size <code>/24</code>."},{k:"if",cond:"addr(printer1, 10.20.6.50/24) && pingfail(pc1, printer1)",html:"It has the address, but does not answer. Is its cable in a switch that <code>pc1</code> reaches?"}],hints:["Add the printer from the bar at the bottom, connect it, and give it its address.","The address is 10.20.6.50. Then test it from <code>pc1</code>.","Printer, Connections to <code>sw1</code>, <code>10.20.6.50/24</code>, then <code>ping -c 1 10.20.6.50</code>."],learnHtml:"A printer is a small computer with a network card. It needs a fixed address, because everybody has to find it tomorrow, too. So it is in the plan, and outside the range of DHCP.",answer:{cmds:["ping -c 1 10.20.6.50"]},titleHtml:"Add the printer with its address, and reach it from <code>pc1</code>"},{id:"loop",title:"Add a second switch, and connect it with `sw1` by two cables. What does the switch do with one of them?",type:"simulated_state",condition:"links(sw1, sw2, 2) && (blocked(sw1) || blocked(sw2))",see:{t:"Circles and the spanning tree",id:"s-circles-and-the-spanning-tree"},near:[{k:"if",cond:"devs(switch, 2) && links(sw1, sw2, 1) && !links(sw1, sw2, 2)",html:"One cable is there. Now the second one, between the same two."}],hints:["Add another switch. Then use Connections twice, with the same two switches.","Connections, <code>sw1</code>, <code>sw2</code>, and once more <code>sw1</code>, <code>sw2</code>. Look at the colours.","Two cables from <code>sw1</code> to <code>sw2</code>. One is green, and the other one amber and dashed: <strong>blocked</strong>."],learnHtml:"Two cables between two switches make a circle. A broadcast would run round for ever. The switches notice it, and one of them blocks a port. The cable is still there, as a reserve.",answer:{steps:["Two cables from <code>sw1</code> to <code>sw2</code>.","One is green, and the other one amber and dashed: <strong>blocked</strong>."]},titleHtml:"Add a second switch, and connect it with <code>sw1</code> by two cables. What does the switch do with one of them?"},{id:"router",title:"Connect the office with the router `r1`",type:"simulated_state",condition:"reach(pc1, 10.20.6.1)",see:{t:"The way out",id:"s-the-way-out"},near:[{k:"if",cond:"!nocable(sw1, r1) && noreach(pc1, 10.20.6.1)",html:"There is a cable to the router, but <code>pc1</code> does not reach it. Has <code>pc1</code> a cable to <code>sw1</code>, and its address from the plan?"}],hints:["Connect one of your switches with <code>r1</code>.","The cable to the provider is already in GigabitEthernet0/1. Yours goes into the free port.","Connections, <code>sw1</code>, <code>r1</code>. The cable takes GigabitEthernet0/0, the port with the address 10.20.6.1."],learnHtml:"The router has two interfaces: GigabitEthernet0/0 for the office, and GigabitEthernet0/1 for the line to the provider. The first one already has the address 10.20.6.1.",answer:{steps:["Connections, <code>sw1</code>, <code>r1</code>.","The cable takes GigabitEthernet0/0, the port with the address 10.20.6.1."]},titleHtml:"Connect the office with the router <code>r1</code>"},{id:"dhcp",title:"Add another computer with a cable, and let it ask for an address. Which one does the first computer get?",type:"answer_submitted",prompt:"Address",accept:["10.20.6.100","10.20.6.100/24"],see:{t:"Addresses with DHCP",id:"s-addresses-with-dhcp"},near:[{k:"ans",v:"10.20.6.1",html:"That is the router, which gives out the addresses. Which one did the new computer get?"},{k:"ans",v:"10.20.6.101",html:"That is the second address. The first computer that asked got the one before."}],hints:["Add another computer and connect it. In its panel, tick &quot;Ask for an address (DHCP)&quot;.","Watch the four messages in the Event List. Then read the address below the new computer.","The first one gets <strong>10.20.6.100</strong>, as the plan says."],learnHtml:"Now the comfortable way. The router runs a DHCP server. A computer asks everybody, the router offers an address, and nobody types anything. The gateway comes with it.",answer:{v:"10.20.6.100"},titleHtml:"Add another computer with a cable, and let it ask for an address. Which one does the first computer get?"},{id:"online",title:"`pc1` still cannot leave the office. Tell it who the gateway is, then ping `198.51.100.10`",type:"simulated_state",condition:"gw(pc1, 10.20.6.1) && pinged(pc1, 198.51.100.10)",see:{t:"The way out",id:"s-the-way-out"},near:[{k:"if",cond:"gw(pc1, 10.20.6.1) && !pinged(pc1, 198.51.100.10)",html:"The gateway is right. Now test it: <code>ping -c 1 198.51.100.10</code>."},{k:"if",cond:"route-bad",html:"That address is not in the network of <code>pc1</code>. The gateway must be a neighbour: 10.20.6.1."},{k:"cmd",re:"^ip r\\w* add",fl:"",html:"Changing the routes needs <code>sudo</code>."}],hints:["<code>ip r</code> shows no line with <code>default</code>. You add one.","The pattern is <code>sudo ip route add default via ADDRESS</code>, with the address of the router.","<code>sudo ip route add default via 10.20.6.1</code>, then <code>ping -c 1 198.51.100.10</code>"],learnHtml:"Everybody in the office answers, but the world does not. <code>pc1</code> has a fixed address, and nobody told it who leads out of the office. That is the <strong>default gateway</strong>. Computers with DHCP know it already.",answer:{cmds:["sudo ip route add default via 10.20.6.1","ping -c 1 198.51.100.10"]},titleHtml:"<code>pc1</code> still cannot leave the office. Tell it who the gateway is, then ping <code>198.51.100.10</code>"}],flags:[],quiz:[{id:"q1",prompt:"Two computers have the same IP address. What do people notice?",options:["Both become twice as fast","Nothing at all","The connection works sometimes, and then again not","The switch burns out"],correct:2,explanation:"The neighbours cannot decide who the address belongs to. Packets go to one computer, then to the other. Such faults are hard to find if you do not know them.",promptHtml:"Two computers have the same IP address. What do people notice?",optionsHtml:["Both become twice as fast","Nothing at all","The connection works sometimes, and then again not","The switch burns out"],explHtml:"The neighbours cannot decide who the address belongs to. Packets go to one computer, then to the other. Such faults are hard to find if you do not know them."},{id:"q2",prompt:"Why does a switch block one of two cables to the same neighbour?",options:["A second cable to a neighbour needs a licence","To save electricity at night","Two cables are always forbidden","Otherwise broadcasts run in a circle for ever"],correct:3,explanation:"The protocol for this is called spanning tree. If the first cable fails, the blocked one takes over.",promptHtml:"Why does a switch block one of two cables to the same neighbour?",optionsHtml:["A second cable to a neighbour needs a licence","To save electricity at night","Two cables are always forbidden","Otherwise broadcasts run in a circle for ever"],explHtml:"The protocol for this is called spanning tree. If the first cable fails, the blocked one takes over."},{id:"q3",prompt:"Which device should always have a fixed address?",options:["A printer or a server","None","A laptop","The phone of a visitor"],correct:0,explanation:"Others must be able to find it tomorrow, too. You set it by hand, or you reserve it in the DHCP server.",promptHtml:"Which device should always have a fixed address?",optionsHtml:["A printer or a server","None","A laptop","The phone of a visitor"],explHtml:"Others must be able to find it tomorrow, too. You set it by hand, or you reserve it in the DHCP server."},{id:"q4",prompt:"What does DHCP give to a computer?",options:["A new MAC address, burnt into the card","Only a name","Address, mask, gateway and DNS server","A name and a password for the internet"],correct:2,explanation:"Everything that it needs to work in the network, for a limited time that is called the lease.",promptHtml:"What does DHCP give to a computer?",optionsHtml:["A new MAC address, burnt into the card","Only a name","Address, mask, gateway and DNS server","A name and a password for the internet"],explHtml:"Everything that it needs to work in the network, for a limited time that is called the lease."},{id:"q5",prompt:"You typed `sudo ip addr add 10.20.6.21/24 dev eth0`. How long does it stay?",options:["One hour","For ever, because it is written to the disk","Until the computer restarts","Until you log out"],correct:2,explanation:"`ip` changes the running system only. Lasting settings belong in the configuration, for example with NetworkManager or netplan.",promptHtml:"You typed <code>sudo ip addr add 10.20.6.21/24 dev eth0</code>. How long does it stay?",optionsHtml:["One hour","For ever, because it is written to the disk","Until the computer restarts","Until you log out"],explHtml:"<code>ip</code> changes the running system only. Lasting settings belong in the configuration, for example with NetworkManager or netplan."}],groups:[{title:"Switch and cables",checks:["switch","plug","second"]},{title:"Addresses",checks:["addr1","addr2","talk"]},{title:"A mistake, on purpose",checks:["clash","fix","printer"]},{title:"Circles, and the way out",checks:["loop","router","dhcp","online"]}],walk:`<ol>
<li>Click <strong>Switch</strong> in the bar at the bottom</li>
<li>Connections, <code>pc1</code>, <code>sw1</code></li>
<li>Click <strong>Computer</strong>, then Connections, <code>pc2</code>, <code>sw1</code></li>
<li><code>sudo ip addr add 10.20.6.21/24 dev eth0</code></li>
<li>Click <code>pc2</code>, write <code>10.20.6.22/24</code> into &quot;IP address / size&quot;, Enter</li>
<li><code>ping -c 1 10.20.6.22</code></li>
<li>Add another computer, connect it, and give <code>pc3</code> the address <code>10.20.6.22/24</code></li>
<li>Change it to <code>10.20.6.23/24</code></li>
<li>Add <strong>Printer</strong>, connect it, <code>10.20.6.50/24</code>, then <code>ping -c 1 10.20.6.50</code></li>
<li>Add another switch, and connect <code>sw1</code> and <code>sw2</code> twice</li>
<li>Connections, <code>sw1</code>, <code>r1</code></li>
<li>Add a computer, connect it, and tick &quot;Ask for an address (DHCP)&quot;: 10.20.6.100</li>
<li><code>sudo ip route add default via 10.20.6.1</code>, then <code>ping -c 1 198.51.100.10</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to plan a small network before you touch a cable</li>
<li>How to give out addresses, by hand and automatically</li>
<li>How to recognise two devices with the same address</li>
<li>Why a circle of switches is dangerous, and what stops it</li>
</ul>
<h2 id="s-first-the-plan">First the plan</h2>
<p>A network without a plan works on the first day. After a year, nobody knows which address belongs to what. So write four things down:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Which network?</td>
<td><code>10.20.6.0/24</code>: all addresses from 10.20.6.1 to 10.20.6.254</td>
</tr>
<tr>
<td>Who has a fixed address?</td>
<td>Router .1, servers from .10, printers from .50</td>
</tr>
<tr>
<td>Which range does DHCP give out?</td>
<td>.100 to .199</td>
</tr>
<tr>
<td>What is connected where?</td>
<td>Switch port 3: weighbridge</td>
</tr>
</tbody></table></div>
<p>The size <code>/24</code> means that the first three numbers are the same for everybody in the office, and only the last one is different. Two later labs explain it in full.</p>
<p>A list of all devices is also the first step of every security plan. You cannot protect what you do not know.</p>
<h2 id="s-devices-and-cables-in-the-network-lab">Devices and cables in the Network Lab</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>What</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Add a device</td>
<td>Click it in the bar at the bottom, or drag it into the picture</td>
</tr>
<tr>
<td>Connect two</td>
<td>Tool <strong>Connections</strong>: click one, then the other. Or drag from one to the other</td>
</tr>
<tr>
<td>Change something</td>
<td>Tool <strong>Select</strong>, click the device or the cable, use the panel</td>
</tr>
<tr>
<td>Remove something</td>
<td>Select it, then <strong>Delete</strong>, or press the Delete key</td>
</tr>
<tr>
<td>Open its command line</td>
<td>Double-click it</td>
</tr>
</tbody></table></div>
<p>New devices get a name with a number: <code>pc2</code>, <code>sw1</code>, <code>printer1</code>. A switch needs no address to do its work. Put it in the middle, and connect everything with it: a <strong>star</strong>.</p>
<p>Simulators for certificates such as the CCNA work almost the same way. They also ask you to choose between a straight and a crossed copper cable. Real devices of the last 20 years find that out by themselves, so this lab does not ask.</p>
<h2 id="s-addresses-by-hand">Addresses by hand</h2>
<p>On Linux, this gives the card <code>eth0</code> an address at once:</p>
<pre><code>sudo ip addr add 10.20.6.21/24 dev eth0
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo</code></td>
<td>Only the administrator may change the network</td>
</tr>
<tr>
<td><code>10.20.6.21/24</code></td>
<td>The address and the size of the network. Do not forget the <code>/24</code></td>
</tr>
<tr>
<td><code>dev eth0</code></td>
<td>On which card</td>
</tr>
</tbody></table></div>
<p><code>sudo ip addr del 10.20.6.21/24 dev eth0</code> takes it away again. A card can have several addresses, so <code>add</code> does not replace the old one.</p>
<p>These settings live only until the next restart. NetworkManager keeps them:</p>
<pre><code>sudo nmcli con mod &quot;Wired connection 1&quot; ipv4.method manual ipv4.addresses 10.20.6.21/24 ipv4.gateway 10.20.6.1
sudo nmcli con up &quot;Wired connection 1&quot;
</code></pre>
<h2 id="s-the-same-address-twice">The same address twice</h2>
<p>Every address may exist only <strong>once</strong> in a network. If two devices use the same one, the neighbours send their packets to one of them, and a minute later to the other. The connection seems to work, breaks off, and works again. Everybody looks for the fault in the wrong place.</p>
<p>It happens when somebody &quot;just takes a free address&quot;, or when a fixed address lies in the range of the DHCP server. Many systems notice it and warn you: Windows shows a message about an IP address conflict. On Linux you can test an address before you use it:</p>
<pre><code>sudo arping -D -c 2 10.20.6.22
</code></pre>
<p>An answer means: somebody already has it.</p>
<h2 id="s-addresses-with-dhcp">Addresses with DHCP</h2>
<p>Nobody types addresses into 200 laptops. A <strong>DHCP</strong> server gives them out. Often it runs on the router. Four messages are enough:</p>
<ol>
<li><strong>Discover</strong>: &quot;Is there anybody who can give me an address?&quot; (to everybody)</li>
<li><strong>Offer</strong>: &quot;You can have 10.20.6.100.&quot;</li>
<li><strong>Request</strong>: &quot;Yes, I take it.&quot;</li>
<li><strong>Acknowledge</strong>: &quot;It is yours for the next 24 hours.&quot;</li>
</ol>
<p>With the address come the mask, the gateway and the DNS server. The time is called the <strong>lease</strong>, and the computer renews it before it ends.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Fixed address</th>
<th>DHCP</th>
</tr>
</thead>
<tbody><tr>
<td>Servers, printers, routers, cameras</td>
<td>Laptops, phones, desks</td>
</tr>
<tr>
<td>Always found under the same number</td>
<td>Nothing to type</td>
</tr>
<tr>
<td>Must be written down</td>
<td>Can also reserve a fixed address for one device</td>
</tr>
</tbody></table></div>
<h2 id="s-circles-and-the-spanning-tree">Circles and the spanning tree</h2>
<p>Two cables between two switches sound clever: if one breaks, the other still works. But a frame for everybody (a broadcast) goes out of all ports. The second switch sends it back through the other cable, the first one sends it out again, and so on. Frames have no counter that stops them. Within a second the network is full of copies. This is called a <strong>broadcast storm</strong>, and it takes down the whole office.</p>
<p>So switches talk to each other with the <strong>Spanning Tree Protocol</strong> (STP). They find the circle and <strong>block</strong> one of its cables. In the Network Lab, it is shown in amber and dashed. If the other cable fails, the blocked one is opened. (Real switches with the old version of STP need up to 50 seconds to decide. This lab does it at once.)</p>
<p>Cheap switches without STP cannot do that. There, one cable with both ends in the same switch, plugged in by a helpful person, is enough for a storm.</p>
<h2 id="s-the-way-out">The way out</h2>
<p>In its own network, a computer sends everything directly. For all other addresses, it needs a <strong>default gateway</strong>: the address of the router in its own network.</p>
<pre><code>sudo ip route add default via 10.20.6.1
</code></pre>
<p><code>ip r</code> shows the result, in the line that begins with <code>default via</code>. Computers that use DHCP get the gateway by themselves.</p>
<h2 id="s-check-in-this-order">Check in this order</h2>
<ol>
<li>Cable: is the light green?</li>
<li>Address: does <code>ip -br a</code> show the right one, with the right size?</li>
<li>Neighbour: does <code>ping</code> to a device in the same office work?</li>
<li>Gateway: does <code>ping 10.20.6.1</code> work?</li>
<li>Outside: does <code>ping 198.51.100.10</code> work?</li>
</ol>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc2131" target="_blank" rel="noopener noreferrer">RFC 2131, Dynamic Host Configuration Protocol</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ip-address.8.html" target="_blank" rel="noopener noreferrer">ip-address(8) manual page</a></li>
<li><a href="https://www.cisecurity.org/controls/cis-controls-list" target="_blank" rel="noopener noreferrer">CIS Critical Security Controls</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"storm",title:"A hospital goes back to paper",story:"In November 2002, a hospital in Boston lost its network for days. The spanning tree between its switches had grown too large, and frames ran in circles. Doctors used paper forms again, and runners carried the lab results through the building.",clue:"Hubs know no spanning tree. Build a circle out of them, and send something to everybody.",when:"storm()",clueHtml:"Hubs know no spanning tree. Build a circle out of them, and send something to everybody."},{id:"datacentre",title:"A data centre in a box",story:"Large data centres hold more than 100,000 servers. In 2005, Google packed 1,160 of them into one shipping container and later got a patent for the idea. Harbourline would like to know what the crane costs.",clue:"Fill the container: eight servers should be enough.",when:"devs(server, 8)",clueHtml:"Fill the container: eight servers should be enough."},{id:"apipa",title:"The address nobody gave you",story:"No DHCP server, no address? Some devices then choose one themselves, from 169.254.0.0/16. If you see it, it means: I asked, and nobody answered. Windows calls it APIPA, and support people see it in their dreams.",clue:"Let the printer ask for an address while there is nobody who could give it one.",when:"inside(printer1, 169.254.0.0/16)",link:["RFC 3927, link-local addresses","https://www.rfc-editor.org/rfc/rfc3927"],clueHtml:"Let the printer ask for an address while there is nobody who could give it one."}]},{schema_version:1,id:"04-mac-and-switches",title:"MAC addresses and switches",summary:"How does a switch know where to send a frame? Watch it learn, make it forget, use its command line, and lock a socket in the waiting room.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["ethernet","mac address","switch","hub","cli","port security"],objectives:["Read a MAC address and find its maker","Explain how a switch learns","Use the command line of a switch","Protect unused and public ports"],standards:{mitre_attack:["T1200"],nist:["SP 800-53 AC-4"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["netlab","terminal","sw1","guide","kiosk1","guest1"],open:["netlab"],banner:!1,notify:{title:"The switch in the cabinet",body:"ops: please have a look at sw1. The kiosk in the waiting room still hangs on an old hub, and nobody knows what else is plugged in there.",icon:"netsw"},files:[{path:"/home/learner/oui.txt",content:`Makers of network cards (excerpt from the public IEEE list)
00-1B-21  Intel Corporate
00-50-56  VMware, Inc.
00-80-77  Brother Industries, Ltd.
08-00-27  PCS Systemtechnik GmbH (VirtualBox)
B8-27-EB  Raspberry Pi Foundation
DC-A6-32  Raspberry Pi Trading Ltd
`,age:200}],net:{me:"pc1",title:"Office and waiting room",about:"All devices of the depot meet in sw1. The waiting room has its own small hub.",lock:"devices",devices:{pc1:{type:"pc",at:[110,80],ip:"10.20.4.21/24",mac:"00:1b:21:3a:4f:10",info:"Your computer",hosts:{web01:"10.20.4.20",pc2:"10.20.4.22",printer1:"10.20.4.50",kiosk1:"10.20.4.61",guest1:"10.20.4.66"}},pc2:{type:"pc",at:[110,220],os:"windows",user:"paige",ip:"10.20.4.22/24",mac:"00:1b:21:3a:4f:22",info:"The computer of Paige"},web01:{type:"server",at:[290,330],ip:"10.20.4.20/24",mac:"00:50:56:0a:14:20",info:"The web server",services:{http:{body:`Harbourline intranet
`}}},printer1:{type:"printer",at:[430,330],ip:"10.20.4.50/24",mac:"00:80:77:5c:02:9e",info:"The printer in the corridor"},sw1:{type:"switch",at:[290,150],info:"The switch in the cabinet"},hub1:{type:"hub",at:[490,150],ports:4,info:"A very old hub"},kiosk1:{type:"pc",at:[640,80],ip:"10.20.4.61/24",mac:"b8:27:eb:91:3c:07",info:"The information screen in the waiting room",hosts:{web01:"10.20.4.20"}},guest1:{type:"laptop",at:[640,230],ip:"10.20.4.66/24",mac:"08:00:27:e4:77:5a",info:"The laptop of a visitor",hosts:{web01:"10.20.4.20"},ifs:{eth0:{ip:"10.20.4.66/24",mac:"08:00:27:e4:77:5a"}}}},cables:["pc1 sw1:1","pc2 sw1:2","web01 sw1:3","printer1 sw1:4","hub1 sw1:5","kiosk1 hub1","guest1 hub1"],notes:[{at:[30,10],w:490,h:395,text:"Office",tone:0},{at:[560,10],w:170,h:300,text:"Waiting room",tone:1}]}},checks:[{id:"mine",title:"Which MAC address does the card `eth0` of your computer have?",detail:"`ip link`",type:"answer_submitted",prompt:"MAC address",accept:["00:1b:21:3a:4f:10","00-1b-21-3a-4f-10"],see:{t:"MAC addresses",id:"s-mac-addresses"},near:[{k:"ans",v:"ff:ff:ff:ff:ff:ff",html:"That is the address for everybody (broadcast). Yours stands after <code>link/ether</code>."},{k:"ans",v:"00:00:00:00:00:00",html:"That is <code>lo</code>, which is not a real card. Look at eth0."}],hints:["Type <code>ip link</code> into the Terminal. <code>lo</code> is not a real card, so look at eth0.","Six pairs of hexadecimal digits with colons between them.","It is <strong>00:1b:21:3a:4f:10</strong>. What stands after <code>brd</code> is the address for everybody."],learnHtml:"Every network card has a number of its own, the <strong>MAC address</strong>. <code>ip link</code> shows the cards of your computer. The number stands after <code>link/ether</code>.",answer:{v:"00:1b:21:3a:4f:10"},titleHtml:"Which MAC address does the card <code>eth0</code> of your computer have?",detailHtml:"<code>ip link</code>"},{id:"maker",title:"Ping `kiosk1`, then look at `ip n`. Who made its network card?",detail:"The list is in `~/oui.txt`",type:"answer_submitted",prompt:"Maker",accept:["raspberry pi foundation","raspberry pi","raspberry"],see:{t:"MAC addresses",id:"s-mac-addresses"},near:[{k:"ans",v:"intel",html:"That is your own card. Which MAC address does 10.20.4.61 have?"},{k:"ans",v:"virtualbox",html:"That is the laptop of the guest, 10.20.4.66."}],hints:["<code>ping -c 1 kiosk1</code>, then <code>ip n</code>. The MAC address stands after <code>lladdr</code>.","It begins with <code>b8:27:eb</code>. Compare it with the list: <code>cat ~/oui.txt</code>.","B8-27-EB belongs to the <strong>Raspberry Pi Foundation</strong>. The information screen is a tiny computer."],learnHtml:"The first three bytes belong to the maker of the card. So a MAC address often tells you what kind of device you have found. <code>ip n</code> lists the neighbours that your computer has talked to. That is why you need the ping first.",answer:{v:"raspberry pi foundation"},titleHtml:"Ping <code>kiosk1</code>, then look at <code>ip n</code>. Who made its network card?",detailHtml:"The list is in <code>~/oui.txt</code>"},{id:"enable",title:"Open the command line of `sw1`, and enter the privileged mode",type:"simulated_state",condition:"ios-enable",see:{t:"The command line of a switch",id:"s-the-command-line-of-a-switch"},near:[],hints:["Open <code>sw1</code> from the dock, or double-click it in the picture. Press Enter, and type <code>?</code> to see all commands.","One of the commands in the list turns on the privileged mode.","Type <code>enable</code>. The prompt changes to <code>sw1#</code>."],learnHtml:"Double-click the switch in the Network Lab to open its command line. The prompt <code>sw1&gt;</code> means that you may look at only a few things. In the privileged mode, the prompt ends with <code>#</code>.",answer:{cmds:["[sw1] enable"]},titleHtml:"Open the command line of <code>sw1</code>, and enter the privileged mode"},{id:"table",title:"Show the MAC address table of the switch",type:"simulated_state",condition:"show-mac && ios-enable",see:{t:"The command line of a switch",id:"s-the-command-line-of-a-switch"},near:[{k:"cmd",re:"^arp|^ip ",fl:"",html:"These are commands of a computer. The switch has its own language. Type <code>?</code>."}],hints:["All commands that only show something begin with <code>show</code>. Try <code>show ?</code>.","You want the table with the MAC addresses: <code>show mac ?</code>","<code>show mac address-table</code>, or short <code>sh mac add</code>"],learnHtml:"This table is the memory of the switch: which MAC address is behind which port. You may shorten the words, as long as they are clear, and Tab completes them.",answer:{cmds:["[sw1] show mac address-table"]},titleHtml:"Show the MAC address table of the switch"},{id:"where",title:"Behind which port is `web01`? Its MAC address is in your `ip n`, after a ping",type:"answer_submitted",prompt:"Port, for example Gi0/7",accept:["gi0/3","g0/3","gigabitethernet0/3","0/3","gi 0/3","gigabitethernet 0/3"],see:{t:"How a switch learns",id:"s-how-a-switch-learns"},near:[{k:"ans",v:"gi0/1",html:"That is your own computer. Compare the MAC address again."},{k:"ans",v:"gi0/5",html:"Two devices are behind this port, because the hub hangs there. web01 is somewhere else."}],hints:["<code>ping -c 1 web01</code> and <code>ip n</code> on your computer give you the MAC address.","It is 00:50:56:0a:14:20. The switch writes 0050.560a.1420. Look at the column Ports.","It is behind <strong>Gi0/3</strong>."],learnHtml:"You need two lists. Your computer knows which MAC address belongs to web01. The switch knows on which port this MAC address is. Watch out: the switch writes the number in groups of four digits.",answer:{v:"gi0/3"},titleHtml:"Behind which port is <code>web01</code>? Its MAC address is in your <code>ip n</code>, after a ping"},{id:"forget",title:"Let the switch forget everything it has learned, then ping `web01` again. The table fills up by itself",type:"simulated_state",condition:"clear-mac && macof(sw1, pc1) && macof(sw1, web01)",see:{t:"How a switch learns",id:"s-how-a-switch-learns"},near:[{k:"if",cond:"clear-mac && !macof(sw1, web01)",html:"The table is empty now. Send a ping to <code>web01</code>, so that the switch can learn again."}],hints:["The command begins with <code>clear</code>, in the privileged mode.","<code>clear mac address-table dynamic</code> on the switch, then a ping from your computer.","On sw1: <code>clear mac address-table dynamic</code>. In the Terminal: <code>ping -c 1 web01</code>. Then look at the table again."],learnHtml:"The switch learns from every frame that comes in: this sender is behind this port. You can watch it. Make it forget everything, and send one ping. Two entries come back at once.",answer:{cmds:["[sw1] clear mac address-table dynamic","ping -c 1 web01","[sw1] show mac address-table"]},titleHtml:"Let the switch forget everything it has learned, then ping <code>web01</code> again. The table fills up by itself"},{id:"flood",title:"Clear the table once more, and ping `web01` in Simulation mode. To how many devices does `sw1` send the first ICMP frame, because it does not know the receiver?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"How a switch learns",id:"s-how-a-switch-learns"},near:[{k:"ans",v:"5",html:"The frame does not go back to the port where it came from."},{k:"ans",v:"1",html:"That happens only when the switch knows the receiver already. Clear the table first."},{k:"ans",v:"6",html:"The hub repeats the frame later. How many leave the switch?"}],hints:["Clear the table, switch the Network Lab to Simulation, and send the ping. Your computer still knows the MAC address, so the first event is ICMP, not ARP.","Press Capture / Forward twice, and count the envelopes that leave <code>sw1</code>.","They go to pc2, web01, printer1 and hub1. That makes <strong>4</strong>."],learnHtml:"What does a switch do when it does not know the receiver? It cannot throw the frame away. So it sends the frame to everybody, except back to the sender. This is called <strong>flooding</strong>. Only the right one takes it, and answers.",answer:{v:"4"},titleHtml:"Clear the table once more, and ping <code>web01</code> in Simulation mode. To how many devices does <code>sw1</code> send the first ICMP frame, because it does not know the receiver?"},{id:"hub",title:"`kiosk1` talks to `web01`. Which device in the waiting room gets a copy of every frame, although it is none of its business?",type:"answer_submitted",prompt:"Device",accept:["guest1","guest 1","the guest","laptop"],see:{t:"How a switch learns",id:"s-how-a-switch-learns"},near:[{k:"ans",v:"hub1",html:"The hub passes it on. Which computer gets a copy?"},{k:"ans",v:"sw1",html:"The switch has to get it, because the way leads through it. Who gets it without a reason?"}],hints:["Look at the devices that hang on the same hub as <code>kiosk1</code>.","Follow a ping from kiosk1 to web01 in the Event List. Where does the hub send it?","The hub also sends it to <strong>guest1</strong>, the laptop of a visitor."],learnHtml:"A hub does not learn. It repeats every frame on all ports. So everybody on the hub gets everything, and only the politeness of the network cards keeps them from reading it. Try it: ping web01 from the kiosk, in Simulation mode, and watch the hub.",answer:{v:"guest1"},titleHtml:"<code>kiosk1</code> talks to <code>web01</code>. Which device in the waiting room gets a copy of every frame, although it is none of its business?"},{id:"direct",title:"Take `kiosk1` off the hub, and connect it directly with port Gi0/6 of `sw1`",type:"simulated_state",condition:"cable(kiosk1, sw1) && nocable(kiosk1, hub1)",see:{t:"How a switch learns",id:"s-how-a-switch-learns"},near:[{k:"if",cond:"nocable(kiosk1, hub1) && nocable(kiosk1, sw1)",html:"The kiosk has no cable now. Connect it with <code>sw1</code>."},{k:"if",cond:"cable(kiosk1, sw1) && !nocable(kiosk1, hub1)",html:"The kiosk has only one network card. Remove the cable to the hub."}],hints:["First remove the cable between <code>kiosk1</code> and <code>hub1</code>. Click it, then <strong>Delete</strong> in the toolbar.","Then choose Connections, and click <code>kiosk1</code> and <code>sw1</code>.","Delete the cable kiosk1 to hub1, then Connections, <code>kiosk1</code>, <code>sw1</code>. The switch takes the next free port, Gi0/6."],learnHtml:"The kiosk belongs on the switch. There, only the frames that are meant for a device arrive at its port.",answer:{steps:["Delete the cable kiosk1 to hub1, then Connections, <code>kiosk1</code>, <code>sw1</code>.","The switch takes the next free port, Gi0/6."]},titleHtml:"Take <code>kiosk1</code> off the hub, and connect it directly with port Gi0/6 of <code>sw1</code>"},{id:"name",title:"Write down where the cable goes: give port Gi0/3 the description `web01`",type:"simulated_state",condition:"desc(sw1, 3, web01)",see:{t:"Protect the ports",id:"s-protect-the-ports"},near:[{k:"if",cond:"ios-conf && !desc(sw1, 3, web01)",html:"You are in the configuration. Now choose the port with <code>interface Gi0/3</code>, then type <code>description web01</code>."}],hints:["The way is: <code>configure terminal</code>, then <code>interface</code>, then <code>description</code>.","<code>configure terminal</code>, <code>interface Gi0/3</code>. The prompt says <code>(config-if)#</code>.","<code>configure terminal</code>, <code>interface Gi0/3</code>, <code>description web01</code>"],learnHtml:"In a real cabinet, 48 cables look the same. A <strong>description</strong> at the port saves an hour in the night when something breaks. You have to go into the configuration, and there into the interface.",answer:{cmds:["[sw1] configure terminal","[sw1] interface Gi0/3","[sw1] description web01"]},titleHtml:"Write down where the cable goes: give port Gi0/3 the description <code>web01</code>"},{id:"off",title:"Port Gi0/8 is not used. Switch it off",type:"simulated_state",condition:"port(sw1, 8, off)",see:{t:"Protect the ports",id:"s-protect-the-ports"},near:[{k:"if",cond:"port(sw1, 3, off)",html:"That was the port of web01! Switch it on again: <code>interface Gi0/3</code>, <code>no shutdown</code>."},{k:"cmd",re:"^sh *$",fl:"",html:"In the configuration mode this is not clear. Type <code>shutdown</code>."}],hints:["Choose the interface first, as before.","The command has the same name as switching off a computer on Linux.","<code>interface Gi0/8</code>, then <code>shutdown</code>"],learnHtml:"A port that nobody uses is an open window. Switched off, it does nothing, even if somebody plugs in a cable.",answer:{cmds:["[sw1] interface Gi0/8","[sw1] shutdown"]},titleHtml:"Port Gi0/8 is not used. Switch it off"},{id:"secure",title:"The socket in the waiting room (Gi0/5): allow only one MAC address there",type:"simulated_state",condition:"portsec(sw1, 5)",see:{t:"Protect the ports",id:"s-protect-the-ports"},near:[{k:"if",cond:"tried(/^sw\\w* port-s\\w*$/) && !portsec(sw1, 5) && !typed(/^sw\\w* mo\\w* ac/)",html:"The switch says that the port is dynamic. Give it a fixed mode first: <code>switchport mode access</code>."},{k:"if",cond:"tried(/port-security/) && !portsec(sw1, 5)",html:"The line <code>switchport port-security</code> alone switches it on. The others only change the details. Are you in <code>interface Gi0/5</code>?"}],hints:["Choose the interface Gi0/5, then make it an access port.","The commands begin with <code>switchport</code>. Try <code>switchport ?</code>.","<code>interface Gi0/5</code>, <code>switchport mode access</code>, <code>switchport port-security</code>"],learnHtml:"The hub hangs on Gi0/5. <strong>Port security</strong> remembers the first MAC address that it sees there. If another one appears, the switch stops the port. It works only on a port in access mode, so set that first.",answer:{cmds:["[sw1] interface Gi0/5","[sw1] switchport mode access","[sw1] switchport port-security"]},titleHtml:"The socket in the waiting room (Gi0/5): allow only one MAC address there"},{id:"alarm",title:"Test it: plug `kiosk1` back into the hub, and let both devices ping `web01`. What does the switch do?",type:"simulated_state",condition:"portsec(sw1, 5) && port(sw1, 5, stopped)",see:{t:"Protect the ports",id:"s-protect-the-ports"},near:[{k:"if",cond:"portsec(sw1, 5) && nocable(kiosk1, hub1)",html:"Only one device hangs on the hub. Plug the kiosk back into it."},{k:"if",cond:"portsec(sw1, 5) && !nocable(kiosk1, hub1) && !port(sw1, 5, stopped)",html:"Now both devices have to send something. Ping web01 from <code>kiosk1</code> and from <code>guest1</code>."}],hints:["Connect <code>kiosk1</code> with <code>hub1</code> again. Then let both devices of the waiting room send something.","On kiosk1 and on guest1: <code>ping -c 1 web01</code>.","Delete the cable kiosk1 to sw1, Connections kiosk1 to hub1. Then <code>ping -c 1 web01</code> on both. Look at <code>show interfaces status</code>."],learnHtml:"A protection that nobody has tested is only a hope. Bring a second device onto the protected port, and watch. The switch shows the port as <code>err-disabled</code>.",answer:{cmds:["[guest1] ping -c 1 web01","[kiosk1] ping -c 1 web01"]},titleHtml:"Test it: plug <code>kiosk1</code> back into the hub, and let both devices ping <code>web01</code>. What does the switch do?"},{id:"save",title:"Save the configuration, so that it survives a power cut",type:"simulated_state",condition:"saved(sw1)",see:{t:"Protect the ports",id:"s-protect-the-ports"},near:[],hints:["You have to be in the privileged mode. <code>end</code> leads there from everywhere.","You copy <code>running-config</code> to <code>startup-config</code>.","<code>end</code>, then <code>copy running-config startup-config</code>, and press Enter. <code>write memory</code> works, too."],learnHtml:"Your changes are in the memory of the switch, and a power cut deletes them. Every administrator has forgotten this once. Copy the running configuration to the one for the next start.",answer:{cmds:["[sw1] end","[sw1] write memory"]},titleHtml:"Save the configuration, so that it survives a power cut"}],flags:[],quiz:[{id:"q1",prompt:"What does a switch do with a frame for a MAC address that is not in its table?",options:["It sends the frame back","It asks the router","It sends the frame out of all other ports","It throws the frame away, and writes that into its log"],correct:2,explanation:"This is called flooding. The receiver answers, and from the answer the switch learns where it is.",promptHtml:"What does a switch do with a frame for a MAC address that is not in its table?",optionsHtml:["It sends the frame back","It asks the router","It sends the frame out of all other ports","It throws the frame away, and writes that into its log"],explHtml:"This is called flooding. The receiver answers, and from the answer the switch learns where it is."},{id:"q2",prompt:"From which field does the switch learn?",options:["The destination MAC address","The IP address","The size of the frame","The source MAC address"],correct:3,explanation:"A frame that comes in on port 3 with the sender A proves that A is behind port 3.",promptHtml:"From which field does the switch learn?",optionsHtml:["The destination MAC address","The IP address","The size of the frame","The source MAC address"],explHtml:"A frame that comes in on port 3 with the sender A proves that A is behind port 3."},{id:"q3",prompt:"What does the first half of a MAC address tell you?",options:["The maker of the network card","The speed","The country in which the computer stands","The IP network"],correct:0,explanation:"The first three bytes are called OUI. But software can set any MAC address, so it is a hint, not a proof.",promptHtml:"What does the first half of a MAC address tell you?",optionsHtml:["The maker of the network card","The speed","The country in which the computer stands","The IP network"],explHtml:"The first three bytes are called OUI. But software can set any MAC address, so it is a hint, not a proof."},{id:"q4",prompt:"Why is a hub a gift for eavesdroppers?",options:["It stores passwords","It has a web page","Everybody on it gets a copy of all frames","It is unencrypted"],correct:2,explanation:"A hub repeats everything on all ports. On a switch, you see only your own frames and broadcasts.",promptHtml:"Why is a hub a gift for eavesdroppers?",optionsHtml:["It stores passwords","It has a web page","Everybody on it gets a copy of all frames","It is unencrypted"],explHtml:"A hub repeats everything on all ports. On a switch, you see only your own frames and broadcasts."},{id:"q5",prompt:"The prompt says `sw1(config-if)#`. Where are you?",options:["In the privileged mode","In the normal user mode","In the settings of one interface","In the settings of the whole switch"],correct:2,explanation:"`>` is user mode, `#` privileged, `(config)#` the global configuration, `(config-if)#` one interface. `exit` goes one step back.",promptHtml:"The prompt says <code>sw1(config-if)#</code>. Where are you?",optionsHtml:["In the privileged mode","In the normal user mode","In the settings of one interface","In the settings of the whole switch"],explHtml:"<code>&gt;</code> is user mode, <code>#</code> privileged, <code>(config)#</code> the global configuration, <code>(config-if)#</code> one interface. <code>exit</code> goes one step back."}],groups:[{title:"Name tags",checks:["mine","maker"]},{title:"The switch learns",checks:["enable","table","where","forget","flood"]},{title:"The waiting room",checks:["hub","direct","name","off","secure","alarm","save"]}],walk:`<ol>
<li><code>ip link show eth0</code>: 00:1b:21:3a:4f:10</li>
<li><code>ping -c 1 kiosk1</code>, <code>ip n</code>, <code>cat ~/oui.txt</code>: B8-27-EB is Raspberry Pi Foundation</li>
<li>On sw1: <code>enable</code></li>
<li><code>show mac address-table</code></li>
<li><code>ping -c 1 web01</code>, <code>ip n</code>: 00:50:56:0a:14:20. In the table of the switch: Gi0/3</li>
<li><code>clear mac address-table dynamic</code>, then <code>ping -c 1 web01</code></li>
<li>Clear again, Simulation, ping, Capture / Forward: pc2, web01, printer1 and hub1, so 4</li>
<li>guest1</li>
<li>Delete the cable between kiosk1 and hub1, and connect kiosk1 with sw1</li>
<li><code>configure terminal</code>, <code>interface Gi0/3</code>, <code>description web01</code></li>
<li><code>interface Gi0/8</code>, <code>shutdown</code></li>
<li><code>interface Gi0/5</code>, <code>switchport mode access</code>, <code>switchport port-security</code></li>
<li>Connect kiosk1 with hub1 again, then ping web01 from kiosk1 and from guest1: the port stops</li>
<li><code>end</code>, <code>copy running-config startup-config</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a MAC address is, and what it tells you</li>
<li>How a switch learns where everybody is</li>
<li>How to use the command line of a switch</li>
<li>How to protect ports in places where strangers sit</li>
</ul>
<h2 id="s-mac-addresses">MAC addresses</h2>
<p>Every network card has an address of its own, the <strong>MAC address</strong>. It has 6 bytes, written as 12 hexadecimal digits:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Written</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td><code>00:1b:21:3a:4f:10</code></td>
<td>Linux, macOS</td>
</tr>
<tr>
<td><code>00-1B-21-3A-4F-10</code></td>
<td>Windows</td>
</tr>
<tr>
<td><code>001b.213a.4f10</code></td>
<td>Many switches and routers</td>
</tr>
</tbody></table></div>
<p>The first half is the <strong>OUI</strong>. It belongs to the maker of the card, and the public list is kept by the IEEE. The second half is a serial number.</p>
<ul>
<li><code>ff:ff:ff:ff:ff:ff</code> means everybody. A frame with this receiver is a <strong>broadcast</strong>.</li>
<li>An address with a 2, 6, a or e in the second place was made up by software, for example by a virtual machine, or by a phone that hides its real address in a foreign Wi-Fi.</li>
<li>With one command, everybody can give their card another address. So a MAC address is a name tag, not an identity card.</li>
</ul>
<p>MAC addresses count only inside your own network. To the outside, the IP address is used. How both belong together is the subject of the lab about ARP.</p>
<pre><code>$ ip link show eth0          your own card
$ ip n                       the neighbours that you have talked to
</code></pre>
<h2 id="s-the-ethernet-frame">The Ethernet frame</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Size</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Destination</td>
<td>6 bytes</td>
<td>Who should take this frame</td>
</tr>
<tr>
<td>Source</td>
<td>6 bytes</td>
<td>Who has sent it</td>
</tr>
<tr>
<td>Type</td>
<td>2 bytes</td>
<td>What is inside: <code>0x0800</code> IPv4, <code>0x0806</code> ARP</td>
</tr>
<tr>
<td>Content</td>
<td>46 to 1,500 bytes</td>
<td>For example an IP packet</td>
</tr>
<tr>
<td>Checksum (FCS)</td>
<td>4 bytes</td>
<td>Finds damage on the way</td>
</tr>
</tbody></table></div>
<h2 id="s-how-a-switch-learns">How a switch learns</h2>
<p>Nobody tells a switch where the devices are. It finds out by itself, with three rules:</p>
<ol>
<li><strong>Learn</strong>: look at the source address of every frame, and write down on which port it came in.</li>
<li><strong>Forward</strong>: if the destination is in the table, send the frame only out of that port.</li>
<li><strong>Flood</strong>: if it is not in the table, or if the frame is for everybody, send it out of all other ports.</li>
</ol>
<p>The list is called the <strong>MAC address table</strong>. An entry that is not used is deleted after 5 minutes, because devices move.</p>
<p>A <strong>hub</strong> knows none of this. It repeats every signal on all ports. So everybody on a hub can read along. On a switch, you see only your own frames and the broadcasts. That is one reason why hubs have disappeared, and why attackers try to fill the MAC table with invented addresses: a switch with a full table floods like a hub (<strong>MAC flooding</strong>).</p>
<h2 id="s-the-command-line-of-a-switch">The command line of a switch</h2>
<p>Large switches have a command line. The style in this lab is used by many makers, with small differences. You move between <strong>modes</strong>, and the prompt tells you where you are:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Prompt</th>
<th>Mode</th>
<th>How you get there</th>
</tr>
</thead>
<tbody><tr>
<td><code>sw1&gt;</code></td>
<td>User mode: look at a few things</td>
<td>At the beginning</td>
</tr>
<tr>
<td><code>sw1#</code></td>
<td>Privileged mode: see everything</td>
<td><code>enable</code></td>
</tr>
<tr>
<td><code>sw1(config)#</code></td>
<td>Change the whole switch</td>
<td><code>configure terminal</code></td>
</tr>
<tr>
<td><code>sw1(config-if)#</code></td>
<td>Change one interface</td>
<td><code>interface GigabitEthernet0/3</code></td>
</tr>
</tbody></table></div>
<p><code>exit</code> goes one step back, and <code>end</code> goes back to <code>#</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Good to know</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>?</code></td>
<td>Shows what you can type here. <code>show ?</code> shows what comes after show</td>
</tr>
<tr>
<td>Tab</td>
<td>Completes a word</td>
</tr>
<tr>
<td>Short forms</td>
<td>As long as it is clear, you may shorten: <code>sh mac add</code> is <code>show mac address-table</code>, <code>conf t</code> is <code>configure terminal</code>, <code>int g0/3</code> is an interface</td>
</tr>
<tr>
<td><code>no</code> in front</td>
<td>Takes a setting back: <code>no shutdown</code> switches a port on</td>
</tr>
<tr>
<td><code>do</code> in front</td>
<td>Uses a show command while you are in the configuration</td>
</tr>
<tr>
<td><code>^</code></td>
<td>Points to the place in your line that the switch did not understand</td>
</tr>
</tbody></table></div>
<p>Ports are called <code>GigabitEthernet0/3</code>, short <code>Gi0/3</code>: kind of port, number of the unit, number of the port.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>show mac address-table</code></td>
<td>Who is behind which port</td>
</tr>
<tr>
<td><code>show interfaces status</code></td>
<td>All ports: connected, speed, VLAN</td>
</tr>
<tr>
<td><code>show running-config</code></td>
<td>The configuration that is in use</td>
</tr>
<tr>
<td><code>clear mac address-table dynamic</code></td>
<td>Forgets what was learned</td>
</tr>
</tbody></table></div>
<p>On a real switch you connect with a console cable or with SSH, and the privileged mode has a password. Long outputs stop with <code>--More--</code>. This lab leaves these three things out.</p>
<h2 id="s-protect-the-ports">Protect the ports</h2>
<p>A socket in a waiting room is a door into the network. Three simple measures:</p>
<pre><code>sw1# configure terminal
sw1(config)# interface Gi0/3
sw1(config-if)# description web01
sw1(config-if)# exit
sw1(config)# interface Gi0/8
sw1(config-if)# shutdown
</code></pre>
<ol>
<li><strong>Describe</strong> every port. In a hurry, nobody knows what port 3 was.</li>
<li><strong>Switch off</strong> what nobody uses.</li>
<li><strong>Port security</strong> limits how many MAC addresses may use a port:</li>
</ol>
<pre><code>sw1(config)# interface Gi0/5
sw1(config-if)# switchport mode access
sw1(config-if)# switchport port-security
sw1(config-if)# switchport port-security maximum 1
</code></pre>
<p>If one more address appears, the switch stops the port. The state is called <code>err-disabled</code>. After you have removed the reason, <code>shutdown</code> and then <code>no shutdown</code> bring it back.</p>
<p>Because MAC addresses can be copied, this stops curious visitors, not determined attackers. For real protection, every device has to prove who it is before the port opens. The standard for that is <strong>802.1X</strong>.</p>
<h3 id="s-save-it">Save it</h3>
<p>Changes work at once, but they live in the memory of the switch (<code>running-config</code>). After a power cut they are gone. This saves them for the next start (<code>startup-config</code>):</p>
<pre><code>sw1# copy running-config startup-config
</code></pre>
<p><code>write memory</code>, short <code>wr</code>, does the same.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://standards-oui.ieee.org/" target="_blank" rel="noopener noreferrer">IEEE public list of makers (OUI)</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7042" target="_blank" rel="noopener noreferrer">RFC 7042, IETF Protocol and Documentation Usage for IEEE 802 Parameters</a></li>
<li><a href="https://attack.mitre.org/techniques/T1200/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1200, Hardware Additions</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"deadbeef",title:"Beef on the network card",story:"Hexadecimal digits go up to F, so MAC addresses can contain words: dead:beef, c0ffee, cafe:babe. Programmers use such numbers to spot things in endless columns of bytes. The first four bytes of every compiled Java class are cafebabe.",clue:"Give your network card an address that spells something: c0:ff:ee, dead beef, or a cafe.",when:"mac-changed ~ /c0:ff:ee|de:ad:be:ef|ca:fe|ba:be|fe:ed|fa:ce/",link:["Hexspeak","https://en.wikipedia.org/wiki/Hexspeak"],clueHtml:"Give your network card an address that spells something: c0:ff:ee, dead beef, or a cafe."},{id:"vampire",title:"Vampire taps",story:"The first Ethernet was one thick yellow cable through the whole building. To connect a computer, you drilled into the cable and clamped on a box with two sharp teeth. The official name of this part was vampire tap.",clue:"The hub is almost as old. Ask it for its command line, or look at it closely in the Network Lab.",when:"lab.device == hub1",link:["Vampire tap","https://en.wikipedia.org/wiki/Vampire_tap"],clueHtml:"The hub is almost as old. Ask it for its command line, or look at it closely in the Network Lab."},{id:"reload",title:"Have a break",story:"Many administrators set a timer before they change a switch far away: reload in 10. If they lock themselves out, the switch restarts after ten minutes with the old configuration. If all goes well, they cancel it. It has saved many long drives.",clue:"On the switch, type the command that restarts it. It is not in the list.",when:"tried(/^(reload|reboot|restart)\\b/)",clueHtml:"On the switch, type the command that restarts it. It is not in the list."}]},{schema_version:1,id:"05-layers",title:"Layers and packets",summary:"Record real traffic, open a packet envelope by envelope, and see where OSI and TCP/IP live in the bytes. Your first steps with a packet analyser.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["osi model","tcp/ip model","encapsulation","packet capture","display filter"],objectives:["Name the layers and what each one does","Record traffic and read it in a packet analyser","Use display filters","Explain which addresses change on the way"],standards:{mitre_attack:["T1040"],nist:["SP 800-86","NICE K0221"]},lesson:"lesson.md",desktop:{machine:"net",apps:["packets","terminal","netlab","files","guide"],open:["packets"],banner:!1,notify:{title:"What is really on the cable?",body:"Paige: people talk about layers all the time. Record a few packets with the Packet Viewer and take them apart. Then it makes sense.",icon:"packets"},net:{me:"pc1",title:"The way of a packet",about:"The computer pc1 records what passes its own network card.",lock:!0,devices:{pc1:{type:"pc",at:[110,100],ip:"10.20.4.21/24",gw:"10.20.4.1",mac:"00:1b:21:3a:4f:10",dns:"10.20.4.20",info:"Your computer"},web01:{type:"server",at:[290,280],ip:"10.20.4.20/24",gw:"10.20.4.1",mac:"00:50:56:0a:14:20",info:"The web server",services:{http:{paths:{"/":`<!-- old note: the spare key is in locker 7 -->
<h1>Harbourline intranet</h1>
<p>Welcome aboard.</p>
`,"/tide.txt":`High tide 14:20
Low tide  20:35
`}}},zone:{"web01.harbourline.lab":"10.20.4.20","www.example":"198.51.100.10"}},sw1:{type:"switch",at:[290,120]},r1:{type:"router",at:[460,120],ifs:{eth0:{ip:"10.20.4.1/24",mac:"00:1b:21:77:00:01"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},isp:{type:"internet",at:[630,120],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1","web01 sw1","r1:eth0 sw1:p8",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"start",title:"Start a capture on your network card `eth0` in the Packet Viewer",type:"simulated_state",condition:"pk.live && pk.source == pc1:eth0",see:{t:"The Packet Viewer",id:"s-the-packet-viewer"},near:[{k:"if",cond:"pk.live && !pk.source == pc1:eth0",html:"That is another card. Close this capture, and choose <code>eth0</code> at the top of the list."}],hints:["The window opens with a list of interfaces, under &quot;Capture&quot;.","Your own network card is called <code>eth0</code>. <code>lo</code> is the computer talking to itself.","Double-click <code>eth0</code>. The packet list opens, and stays empty until something happens."],learnHtml:"A packet analyser writes down every frame that passes a network card. First you tell it which card. The curve next to a name shows that something is connected there.",answer:{steps:["Double-click <code>eth0</code>.","The packet list opens, and stays empty until something happens."]},titleHtml:"Start a capture on your network card <code>eth0</code> in the Packet Viewer"},{id:"first",title:"Ping `web01` once. Then open the first **ICMP** packet in the list",type:"simulated_state",condition:"pk.frame == ICMP || frame.ICMP",see:{t:"Envelopes in envelopes",id:"s-envelopes-in-envelopes"},near:[{k:"if",cond:"frame.ARP && !frame.ICMP",html:"That is ARP, the question for the MAC address. The ping is a few lines below."},{k:"if",cond:"frame.DNS && !frame.ICMP",html:"That is DNS, the question for the address of web01. The ping is below."}],hints:["Send one ping from the Terminal, while the capture is running.","<code>ping -c 1 web01</code>. Then look at the column Protocol.","Click the first line with <strong>ICMP</strong> and &quot;Echo (ping) request&quot;."],learnHtml:"Now something has to happen on the cable. The first lines are ARP and DNS, because your computer has to find web01 first. They belong to every beginning. The ping itself is called <strong>ICMP</strong>.",answer:{cmds:["ping -c 1 web01"]},titleHtml:"Ping <code>web01</code> once. Then open the first <strong>ICMP</strong> packet in the list"},{id:"eth",title:"Open the line **Ethernet II**. Which type number stands for IPv4?",type:"answer_submitted",prompt:"Number, with 0x",accept:["0x0800","0x800","0800"],see:{t:"Envelopes in envelopes",id:"s-envelopes-in-envelopes"},near:[{k:"ans",v:"0x0806",html:"That is ARP. Choose a packet with the protocol ICMP."},{k:"ans",v:"0x86dd",html:"That is IPv6. Choose the ping to web01."}],hints:["Click the small arrow in front of &quot;Ethernet II&quot; in the packet details.","Look at the third line, Type.","It says <code>Type: IPv4 (0x0800)</code>, so the answer is <strong>0x0800</strong>."],learnHtml:"The tree shows the layers from the outside to the inside. <strong>Ethernet II</strong> is the outer envelope, for the next device on the cable. One field says what is in it.",answer:{v:"0x0800"},titleHtml:"Open the line <strong>Ethernet II</strong>. Which type number stands for IPv4?"},{id:"ttl",title:"Open **Internet Protocol Version 4**, and click the field Time to Live",type:"simulated_state",condition:"field.ip.ttl",see:{t:"Envelopes in envelopes",id:"s-envelopes-in-envelopes"},near:[{k:"if",cond:"layer.ip && !field.ip.ttl",html:"The layer is open. Now click the line Time to Live."}],hints:["Open the line &quot;Internet Protocol Version 4&quot;.","The field stands in the middle, above &quot;Protocol: ICMP (1)&quot;.","Click <code>Time to Live: 64</code>. In the bytes, <code>40</code> is marked. That is 64 in hexadecimal."],learnHtml:"Inside Ethernet is the IP packet. <strong>Time to Live</strong> is a counter: every router takes away 1, and at 0 the packet is thrown away. When you click a field, its bytes are marked on the right. This one has only a single byte.",answer:{steps:["Click <code>Time to Live: 64</code>.","In the bytes, <code>40</code> is marked.","That is 64 in hexadecimal."]},titleHtml:"Open <strong>Internet Protocol Version 4</strong>, and click the field Time to Live"},{id:"filter",title:"Hide everything except ping: use the display filter `icmp`",type:"simulated_state",condition:"pk.filter ~ /^icmp$/i",see:{t:"Display filters",id:"s-display-filters"},near:[{k:"if",cond:"pk.filter ~ /^ICMP/",html:"Write it in small letters: <code>icmp</code>."},{k:"if",cond:"pk.filter == ping",html:"The protocol of ping is called <code>icmp</code>."}],hints:["The field for it is above the packet list: &quot;Apply a display filter&quot;.","The name of the protocol, in small letters, is already a complete filter.","Type <code>icmp</code> and press Enter."],learnHtml:"You will often have thousands of lines. A <strong>display filter</strong> hides what you do not need. Nothing is deleted. The field becomes green when the filter makes sense.",answer:{steps:["Type <code>icmp</code> and press Enter."]},titleHtml:"Hide everything except ping: use the display filter <code>icmp</code>"},{id:"http",title:"Clear the filter, get the page with `curl http://web01/`, and open the packet with **GET**",type:"simulated_state",condition:"typed(/^curl .*web01/) && frame.HTTP",see:{t:"Follow a conversation",id:"s-follow-a-conversation"},near:[{k:"if",cond:"typed(/^curl .*web01/) && !frame.HTTP",html:"The page is here. In the packet list, click a line with the protocol <strong>HTTP</strong>. If there is none, clear the filter."}],hints:["The cross next to the filter field clears it. Then type the command into the Terminal.","<code>curl http://web01/</code>, then look for a line with the protocol HTTP.","Click the line <code>GET / HTTP/1.1</code>."],learnHtml:"Now a web page. Clear the filter first, or you will not see it. <code>curl</code> asks for the page. Before the request, you see three packets with SYN and ACK: TCP opens a connection. The request itself has the protocol HTTP.",answer:{cmds:["curl http://web01/"]},titleHtml:"Clear the filter, get the page with <code>curl http://web01/</code>, and open the packet with <strong>GET</strong>"},{id:"four",title:"Look at the tree of this packet from top to bottom. Which protocol stands between IP and HTTP?",type:"answer_submitted",prompt:"Three letters",accept:["tcp","transmission control protocol","tcp (transmission control protocol)"],see:{t:"Why layers?",id:"s-why-layers"},near:[{k:"ans",v:"udp",html:"UDP is on the same layer, and DNS uses it. What does the tree of the web request say?"},{k:"ans",v:"icmp",html:"That is ping. Choose the packet with GET."}],hints:["Look at the packet with GET. Which line stands below &quot;Internet Protocol Version 4&quot;?","Its long name is Transmission Control Protocol.","It is <strong>TCP</strong>."],learnHtml:"Read the tree from top to bottom: Ethernet brings the frame to the next device, IP brings the packet to the right computer. The next layer brings the data to the right <strong>program</strong>, and makes sure that everything arrives.",answer:{v:"tcp"},titleHtml:"Look at the tree of this packet from top to bottom. Which protocol stands between IP and HTTP?"},{id:"port",title:"To which port of the server is the request sent?",type:"answer_submitted",prompt:"Number",accept:["80"],see:{t:"Envelopes in envelopes",id:"s-envelopes-in-envelopes"},near:[{k:"ans",v:"443",html:"That is the port of HTTPS, the encrypted web. What does this packet say?"}],hints:["Open the line &quot;Transmission Control Protocol&quot;.","The second field is &quot;Destination Port&quot;.","The destination port is <strong>80</strong>. That is the usual port for web servers."],learnHtml:"A server can run many programs at the same time. The <strong>port</strong> says which one is meant. The sender has a port as well, a random high number, so that the answer finds the way back.",answer:{v:"80"},titleHtml:"To which port of the server is the request sent?"},{id:"envelopes",title:"How many bytes of envelope are around the HTTP request? Add Ethernet, IPv4 and TCP",type:"answer_submitted",prompt:"Bytes",accept:["54","54 bytes"],see:{t:"Envelopes in envelopes",id:"s-envelopes-in-envelopes"},near:[{k:"ans",v:"34",html:"That is Ethernet and IP. TCP is missing."},{k:"ans",v:"66",html:"That is the size of a SYN packet, which has 12 bytes of options. Take the packet with GET."},{k:"ans",v:"40",html:"That is IP and TCP. Ethernet is missing."}],hints:["Click &quot;Ethernet II&quot;, then &quot;Internet Protocol Version 4&quot;, then &quot;Transmission Control Protocol&quot;, and read the status bar.","14 bytes, 20 bytes, and 20 bytes.","14 + 20 + 20 = <strong>54</strong>"],learnHtml:"Every layer costs a few bytes. Click a line in the tree, and the status bar at the bottom says how long this part is. Three envelopes are around the request.",answer:{v:"54"},titleHtml:"How many bytes of envelope are around the HTTP request? Add Ethernet, IPv4 and TCP"},{id:"follow",title:"Follow the TCP stream of this connection. In which locker is the spare key?",type:"answer_submitted",prompt:"Number",accept:["7","locker 7"],see:{t:"Follow a conversation",id:"s-follow-a-conversation"},near:[],hints:["Right-click the packet with GET. On a phone, use the menu <strong>Analyze</strong>.","Choose &quot;Follow: TCP Stream&quot;. Your request has one colour, the answer another.","The first line of the page says: the spare key is in locker <strong>7</strong>."],learnHtml:"You do not have to read a page packet by packet. <strong>Follow TCP Stream</strong> puts the pieces together. Somebody has left a comment in the page. A browser does not show it, but it is on the cable, for everybody to read.",answer:{v:"7"},titleHtml:"Follow the TCP stream of this connection. In which locker is the spare key?"},{id:"far",title:"Ping `www.example`, and open the request. The IP address belongs to a server far away. To which device does the **destination MAC address** belong?",type:"answer_submitted",prompt:"Device",accept:["r1","router","the router","router r1","the router r1","10.20.4.1","gateway","the gateway","default gateway"],see:{t:"What changes on the way",id:"s-what-changes-on-the-way"},near:[{k:"ans",v:"www.example",html:"Its MAC address never gets here. Compare the number with <code>ip n</code>."},{k:"ans",v:"sw1",html:"A switch passes frames on without being named in them. Compare the number with <code>ip n</code>."}],hints:["<code>ping -c 1 www.example</code>, then open the ICMP request in the list, and there the line Ethernet II.","The destination is 00:1b:21:77:00:01. <code>ip n</code> tells you which IP address belongs to it.","It belongs to 10.20.4.1, the router <strong>r1</strong>, your default gateway."],learnHtml:'<a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a> is on the other side of the sea. Your computer cannot reach it directly, so it gives the packet to somebody who knows the way. The IP address names the end of the journey, and the MAC address only the next stop.',answer:{v:"r1"},titleHtml:"Ping <code>www.example</code>, and open the request. The IP address belongs to a server far away. To which device does the <strong>destination MAC address</strong> belong?"},{id:"stats",title:"Which protocols are in your capture? Open the Protocol Hierarchy in the menu Statistics",type:"simulated_state",condition:"pk.stats == hierarchy",see:{t:"The Packet Viewer",id:"s-the-packet-viewer"},near:[],hints:["The menu bar is at the top of the Packet Viewer.","Open the menu <strong>Statistics</strong>.","Statistics, then <strong>Protocol Hierarchy</strong>."],learnHtml:"Before you look at single packets, get an overview. The hierarchy shows which protocols are in the capture, and how much of it they make up. In an unknown capture, this is a good first step.",answer:{steps:["Statistics, then <strong>Protocol Hierarchy</strong>."]},titleHtml:"Which protocols are in your capture? Open the Protocol Hierarchy in the menu Statistics"},{id:"save",title:"Save the capture as `~/capture.pcap`",type:"simulated_state",condition:"exists(/home/learner/capture.pcap)",see:{t:"The Packet Viewer",id:"s-the-packet-viewer"},near:[{k:"if",cond:"pk.saved && !exists(/home/learner/capture.pcap)",html:"You used another name. Please save it once more as <code>/home/learner/capture.pcap</code>."}],hints:["Use the menu <strong>File</strong>, or the arrow that points down in the toolbar.","File, Save As. The field already contains a good name.","Save it as <code>/home/learner/capture.pcap</code>. <code>tcpdump -r ~/capture.pcap</code> can read it, too."],learnHtml:"A capture is evidence. Save it, and you can look at it again tomorrow, or give it to a colleague. The format <code>.pcap</code> is understood by all tools of this kind.",answer:{steps:["Save it as <code>/home/learner/capture.pcap</code>.","<code>tcpdump -r ~/capture.pcap</code> can read it, too."]},titleHtml:"Save the capture as <code>~/capture.pcap</code>"}],flags:[],quiz:[{id:"q1",prompt:"On which layer does a router work?",options:["Application","Data link","Physical","Network"],correct:3,explanation:"A router reads IP addresses, and they belong to layer 3, the network layer. A switch reads MAC addresses on layer 2.",promptHtml:"On which layer does a router work?",optionsHtml:["Application","Data link","Physical","Network"],explHtml:"A router reads IP addresses, and they belong to layer 3, the network layer. A switch reads MAC addresses on layer 2."},{id:"q2",prompt:"What is encapsulation?",options:["Each layer encrypts the data, so that the layer below cannot read it","Cutting a packet into pieces","Each layer puts its own header around the data of the layer above","A kind of cable"],correct:2,explanation:"HTTP goes into TCP, TCP into IP, IP into Ethernet. The receiver opens the envelopes in the opposite order.",promptHtml:"What is encapsulation?",optionsHtml:["Each layer encrypts the data, so that the layer below cannot read it","Cutting a packet into pieces","Each layer puts its own header around the data of the layer above","A kind of cable"],explHtml:"HTTP goes into TCP, TCP into IP, IP into Ethernet. The receiver opens the envelopes in the opposite order."},{id:"q3",prompt:"A packet travels through three routers. Which addresses stay the same?",options:["Both","None","The IP addresses (without NAT)","The MAC addresses of both network cards"],correct:2,explanation:"The MAC addresses are written new for every cable. The IP addresses name the two ends.",promptHtml:"A packet travels through three routers. Which addresses stay the same?",optionsHtml:["Both","None","The IP addresses (without NAT)","The MAC addresses of both network cards"],explHtml:"The MAC addresses are written new for every cable. The IP addresses name the two ends."},{id:"q4",prompt:"Somebody says: that is a layer 1 problem. What do you check?",options:["The website","The password","The firewall rules and the open ports","The cable, the plug and the power"],correct:3,explanation:"Layer 1 is everything that you can touch. It is a good idea to begin there.",promptHtml:"Somebody says: that is a layer 1 problem. What do you check?",optionsHtml:["The website","The password","The firewall rules and the open ports","The cable, the plug and the power"],explHtml:"Layer 1 is everything that you can touch. It is a good idea to begin there."},{id:"q5",prompt:"You type `ip.addr == 10.20.4.20` into the filter field. What happens?",options:["The computer blocks this address","The packets from or to this address are deleted for ever","A new capture starts","The list shows only packets from or to this address"],correct:3,explanation:"A display filter hides packets, but keeps them. Clear it, and everything is back.",promptHtml:"You type <code>ip.addr == 10.20.4.20</code> into the filter field. What happens?",optionsHtml:["The computer blocks this address","The packets from or to this address are deleted for ever","A new capture starts","The list shows only packets from or to this address"],explHtml:"A display filter hides packets, but keeps them. Clear it, and everything is back."},{id:"q6",prompt:"Why could you read the web page in the capture?",options:["Because you are root","HTTP is not encrypted, so anybody can read it","The Packet Viewer knows the key of every web server","It was stored on your disk"],correct:1,explanation:"This is what HTTPS prevents. With encryption, the envelope stays visible, but the letter does not.",promptHtml:"Why could you read the web page in the capture?",optionsHtml:["Because you are root","HTTP is not encrypted, so anybody can read it","The Packet Viewer knows the key of every web server","It was stored on your disk"],explHtml:"This is what HTTPS prevents. With encryption, the envelope stays visible, but the letter does not."}],groups:[{title:"Record",checks:["start","first"]},{title:"Open the envelopes",checks:["eth","ttl","filter","http"]},{title:"The transport layer",checks:["four","port","envelopes","follow"]},{title:"Near and far",checks:["far","stats","save"]}],walk:`<ol>
<li>Double-click <code>eth0</code> in the Packet Viewer</li>
<li><code>ping -c 1 web01</code>, then click the first line with ICMP</li>
<li>Open Ethernet II: Type: IPv4 (0x0800)</li>
<li>Open Internet Protocol Version 4, click Time to Live: 64</li>
<li>Type <code>icmp</code> into the filter field, Enter</li>
<li>Clear the filter, <code>curl http://web01/</code>, click the line with GET</li>
<li>TCP</li>
<li>Destination Port: 80</li>
<li>14 + 20 + 20 = 54</li>
<li>Right-click, Follow: TCP Stream: locker 7</li>
<li><code>ping -c 1 www.example</code>: the destination 00:1b:21:77:00:01 is the router r1</li>
<li>Statistics, Protocol Hierarchy</li>
<li>File, Save As: <code>/home/learner/capture.pcap</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why networks are built in layers, and what each layer does</li>
<li>How a packet is packed and unpacked</li>
<li>How to record traffic and read it in a packet analyser</li>
<li>How to find what you need with display filters</li>
</ul>
<h2 id="s-why-layers">Why layers?</h2>
<p>Your browser does not know if you use a cable or Wi-Fi. The cable does not know if it carries a film or an email. Each part does one job, and hands the rest to the next one. That is the idea of <strong>layers</strong>: you can exchange one of them, and the others do not notice.</p>
<p>There are two well-known drawings of these layers.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>OSI model</th>
<th>TCP/IP model</th>
<th>Job</th>
<th>Examples</th>
<th>Unit</th>
</tr>
</thead>
<tbody><tr>
<td>7 Application</td>
<td>Application</td>
<td>What the program wants</td>
<td>HTTP, DNS, SSH</td>
<td>Data</td>
</tr>
<tr>
<td>6 Presentation</td>
<td>Application</td>
<td>Format, encryption</td>
<td>TLS, UTF-8</td>
<td>Data</td>
</tr>
<tr>
<td>5 Session</td>
<td>Application</td>
<td>Begin and end of a conversation</td>
<td></td>
<td>Data</td>
</tr>
<tr>
<td>4 Transport</td>
<td>Transport</td>
<td>From program to program</td>
<td>TCP, UDP: <strong>ports</strong></td>
<td>Segment</td>
</tr>
<tr>
<td>3 Network</td>
<td>Internet</td>
<td>From network to network</td>
<td>IP, ICMP: <strong>IP addresses</strong></td>
<td>Packet</td>
</tr>
<tr>
<td>2 Data link</td>
<td>Link</td>
<td>To the next device</td>
<td>Ethernet, Wi-Fi: <strong>MAC addresses</strong></td>
<td>Frame</td>
</tr>
<tr>
<td>1 Physical</td>
<td>Link</td>
<td>Signals</td>
<td>Copper, fibre, radio</td>
<td>Bits</td>
</tr>
</tbody></table></div>
<p>The <strong>OSI model</strong> has seven layers. It is the language that people use: &quot;a layer 2 switch&quot;, &quot;a layer 7 firewall&quot;. The <strong>TCP/IP model</strong> has four. It describes how the internet was really built. ARP does not fit well into either of them: it stands between layer 2 and 3.</p>
<p>A sentence helps to remember them from bottom to top: <strong>P</strong>lease <strong>D</strong>o <strong>N</strong>ot <strong>T</strong>hrow <strong>S</strong>ausage <strong>P</strong>izza <strong>A</strong>way.</p>
<p>Layers also help you to find faults, and to talk about them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Is the cable in, is the light green?</td>
</tr>
<tr>
<td>2</td>
<td>Is the MAC address known? Is it the right VLAN?</td>
</tr>
<tr>
<td>3</td>
<td>Is there an address, a gateway, a route?</td>
</tr>
<tr>
<td>4</td>
<td>Is the port open?</td>
</tr>
<tr>
<td>7</td>
<td>Does the program answer correctly?</td>
</tr>
</tbody></table></div>
<h2 id="s-envelopes-in-envelopes">Envelopes in envelopes</h2>
<p>When you ask for a web page, this happens on your computer:</p>
<ol>
<li>HTTP writes the request: <code>GET / HTTP/1.1</code></li>
<li>TCP puts it into an envelope with port numbers: from 50312 to 80</li>
<li>IP puts that into an envelope with IP addresses: from 10.20.4.21 to 10.20.4.20</li>
<li>Ethernet puts that into an envelope with MAC addresses, for the next device on the cable</li>
</ol>
<p>This is called <strong>encapsulation</strong>. The receiver opens the envelopes in the opposite order. Each envelope is a <strong>header</strong>: a few bytes in front of the data.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Header</th>
<th>Usual size</th>
<th>Important fields</th>
</tr>
</thead>
<tbody><tr>
<td>Ethernet</td>
<td>14 bytes</td>
<td>MAC addresses, type of the content</td>
</tr>
<tr>
<td>IPv4</td>
<td>20 bytes</td>
<td>IP addresses, time to live, protocol</td>
</tr>
<tr>
<td>TCP</td>
<td>20 bytes, more with options</td>
<td>Ports, sequence numbers, flags</td>
</tr>
<tr>
<td>UDP</td>
<td>8 bytes</td>
<td>Ports, length</td>
</tr>
</tbody></table></div>
<p>In every header, one field says what comes next. The Ethernet type <code>0x0800</code> means IPv4, <code>0x0806</code> ARP, <code>0x86dd</code> IPv6. The IP protocol 1 is ICMP, 6 is TCP, 17 is UDP.</p>
<h3 id="s-what-changes-on-the-way">What changes on the way</h3>
<p>A router opens the Ethernet envelope, reads the IP address, and puts the packet into a <strong>new</strong> Ethernet envelope for the next cable. So the MAC addresses change at every router. The IP addresses stay the same from one end to the other, unless a router with NAT changes them.</p>
<h2 id="s-the-packet-viewer">The Packet Viewer</h2>
<p>A <strong>packet analyser</strong> records what passes a network card, and explains every byte. The one that most people use is free and open source, and it is called Wireshark. The Packet Viewer in this lab has the same parts, so you can use there what you learn here.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td>Packet list</td>
<td>One line for each packet: number, time, source, destination, protocol, length, info</td>
</tr>
<tr>
<td>Packet details</td>
<td>The layers of the chosen packet as a tree. Click the small arrow to open a layer</td>
</tr>
<tr>
<td>Packet bytes</td>
<td>The same packet as raw bytes. A field that you click in the tree is marked here</td>
</tr>
<tr>
<td>Status bar</td>
<td>The name of the field, such as <code>ip.ttl</code>, and how many packets are shown</td>
</tr>
</tbody></table></div>
<p>To begin, double-click an interface. The red square stops the capture, the blue triangle starts a new one. Bytes are shown in hexadecimal, with the readable letters on the right.</p>
<p>Colours help you to see patterns: ARP, ping, TCP, HTTP and errors each have their own.</p>
<p>This version leaves out many things of the real program: hundreds of protocols, profiles, expert tools. The green line below the tree, which explains a field in simple words, exists only here.</p>
<p>On a server without a screen, <code>tcpdump</code> does the recording: <code>sudo tcpdump -n -i eth0</code>. Both use the same kind of file, <strong>.pcap</strong>.</p>
<h2 id="s-display-filters">Display filters</h2>
<p>A busy computer sends thousands of packets per minute. A <strong>display filter</strong> shows only those that you want to see. The field becomes green when the filter is valid, and red when it is not. Enter applies it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>icmp</code>, <code>arp</code>, <code>http</code>, <code>dns</code>, <code>tcp</code></td>
<td>One protocol</td>
</tr>
<tr>
<td><code>ip.addr == 10.20.4.20</code></td>
<td>From or to this address</td>
</tr>
<tr>
<td><code>ip.src == 10.20.4.21</code></td>
<td>Only from this address</td>
</tr>
<tr>
<td><code>tcp.port == 80</code></td>
<td>This port, on either side</td>
</tr>
<tr>
<td><code>icmp &amp;&amp; ip.addr == 10.20.4.20</code></td>
<td>Both must be true</td>
</tr>
<tr>
<td><code>arp || icmp</code></td>
<td>One of them is enough</td>
</tr>
<tr>
<td><code>!(arp)</code></td>
<td>Everything except ARP</td>
</tr>
<tr>
<td><code>http.request.method == &quot;GET&quot;</code></td>
<td>Requests for web pages</td>
</tr>
</tbody></table></div>
<p>You do not need to know the names by heart. Right-click a line or a field, and choose <strong>Apply as Filter</strong>.</p>
<h2 id="s-follow-a-conversation">Follow a conversation</h2>
<p>A web page often comes in many packets. Right-click one of them and choose <strong>Follow: TCP Stream</strong>. The viewer puts the content together, in the order in which it was meant: the client in one colour, the server in another.</p>
<p>Everything that is not encrypted can be read like this, by everybody whose device the packets pass. That is why passwords must never travel through HTTP or Telnet. It is also why recording is powerful, and restricted: do it only in networks that belong to you, or with written permission. In many countries, recording other people&#39;s traffic is a crime.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1122" target="_blank" rel="noopener noreferrer">RFC 1122, the layers of the internet</a></li>
<li><a href="https://www.wireshark.org/docs/wsug_html_chunked/" target="_blank" rel="noopener noreferrer">Wireshark User&#39;s Guide</a></li>
<li><a href="https://www.wireshark.org/docs/dfref/" target="_blank" rel="noopener noreferrer">Display filter reference</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"evilbit",title:"The evil bit",story:"One bit in every IPv4 header is reserved and always 0. On 1 April 2003, an official internet document gave it a purpose: attackers must set it to 1, so that firewalls can recognise evil packets. If only everybody followed the standards.",clue:"Open the Flags of an IPv4 header, and click the bit that nobody uses.",when:"field.ip.flags.rb",link:["RFC 3514","https://www.rfc-editor.org/rfc/rfc3514"],clueHtml:"Open the Flags of an IPv4 header, and click the bit that nobody uses."},{id:"layer8",title:"Layer 8",story:"The OSI model ends with layer 7. Support people have added one more on top: layer 8, the user. A layer 8 problem means that everything works, except the person in front of the screen. Some go on: layer 9 is the budget, layer 10 politics.",clue:"Ask the system for help with a layer that does not exist.",when:"tried(/layer ?(8|9|10)/i)",link:["Layer 8","https://en.wikipedia.org/wiki/Layer_8"],clueHtml:"Ask the system for help with a layer that does not exist."},{id:"ether",title:"Named after nothing",story:"Ethernet is named after the ether, an invisible substance that was supposed to carry light through space. Physicists proved long ago that it does not exist. Bob Metcalfe liked the name anyway when he drew the first plan in 1973.",clue:"A display filter that shows every frame: three letters.",when:"pk.filter == eth",link:["History of Ethernet","https://en.wikipedia.org/wiki/Ethernet"],clueHtml:"A display filter that shows every frame: three letters."}]},{schema_version:1,id:"06-ipv4-and-binary",title:"IPv4 addresses and binary",summary:"An IP address is a number with 32 bits. Flip them yourself, practise until binary is easy, and learn which addresses are private, public or special.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["ipv4","binary","private addresses","nat","loopback"],objectives:["Convert numbers between decimal and binary","Read an IPv4 address as 32 bits","Tell private from public addresses","Recognise special addresses","Read the NAT table of a router"],standards:{nist:["NICE K0221"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["subnets","terminal","netlab","r1","files","guide"],open:["subnets"],banner:!1,notify:{title:"Numbers, numbers",body:"ops: before you touch the router next week, you should be able to read an address in binary. The Subnet Bench is there to practise.",icon:"subnets"},files:[{path:"/home/learner/visitors.txt",content:`Addresses from the log of the web server
----------------------------------------
10.20.4.22
172.20.8.15
192.168.12.7
203.0.113.77
10.255.0.9
172.31.254.3
`,age:1},{path:"/home/learner/labels.txt",content:`Labels on the boxes in the store room (typed by hand!)
cam03     10.20.4.79
scale02   10.20.256.7
door01    10.20.4.90
clock01   10.20.4.0.5
radio07   10.20.4.193
`,age:12}],net:{me:"pc1",lock:!0,bench:{tabs:["calc","drill"],ip:"10.20.4.21/24",kinds:["bin","dec"]},devices:{pc1:{type:"pc",at:[110,100],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.20",info:"Your computer"},web01:{type:"server",at:[290,280],ip:"10.20.4.20/24",gw:"10.20.4.1",services:{http:{body:`Harbourline intranet
`}},zone:{"web01.harbourline.lab":"10.20.4.20","whoami.example":"198.51.100.10"}},scan1:{type:"printer",at:[110,270],label:"scanner1",dhcp:!0,info:"A new scanner. Nobody has set it up yet"},cam1:{type:"camera",at:[460,280],ip:"10.20.4.77/24",gw:"10.20.4.1",beacon:{to:"198.51.100.10",every:20},info:"The camera at the gate. It reports to its maker on the internet"},sw1:{type:"switch",at:[290,120]},r1:{type:"router",at:[460,120],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},isp:{type:"internet",at:[630,120],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"whoami.example",ms:24,services:{http:{body:`You are %IP%
`}}}}}},cables:["pc1 sw1","web01 sw1","scan1 sw1","cam1 sw1","r1:eth0 sw1:p8",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"bits",title:"Look at your address in the Subnet Bench. Click bits until the first number is **192** instead of 10",type:"simulated_state",condition:"sub.flip && sub.ip ~ /^192\\./",see:{t:"Binary in five minutes",id:"s-binary-in-five-minutes"},near:[{k:"if",cond:"sub.flip && sub.ip ~ /^(128|64|202|200|194|138|74)\\./",html:"Good, you are on the way. You need 128 and 64, and nothing else."},{k:"if",cond:"sub.ip ~ /\\.192(\\.|\\/)/",html:"That is another group. Change the first one."}],hints:["Click a bit to switch it on or off, and watch the large number above the group.","192 is 128 + 64. All other bits of the first group must be off.","In the first group, switch on 128 and 64, and switch off 8 and 2."],learnHtml:"Your address is shown as 32 switches, in four groups of 8. The small number above each switch says how much it is worth. The first group shows 10, so the switches 8 and 2 are on. Now make 192 out of it.",answer:{steps:["In the first group, switch on 128 and 64, and switch off 8 and 2."]},titleHtml:"Look at your address in the Subnet Bench. Click bits until the first number is <strong>192</strong> instead of 10"},{id:"eight",title:"Write 192 in binary, with 8 digits",type:"answer_submitted",prompt:"8 digits",accept:["11000000"],see:{t:"Binary in five minutes",id:"s-binary-in-five-minutes"},near:[{k:"ans",v:"00000011",html:"That is 3. The largest place, 128, is on the left."},{k:"ans",v:"1100000",html:"That has only 7 digits. A byte always has 8."}],hints:["Look at the first group of switches.","The first two are on, and the other six are off.","<strong>11000000</strong>"],learnHtml:"Now write down what you see: 1 for on, 0 for off, from left to right. The first number of many addresses at home is 192, so this pattern is worth knowing.",answer:{v:"11000000"},titleHtml:"Write 192 in binary, with 8 digits"},{id:"biggest",title:"All 8 bits of a number are on. Which number is that?",type:"answer_submitted",prompt:"Number",accept:["255"],see:{t:"An address is a number",id:"s-an-address-is-a-number"},near:[{k:"ans",v:"256",html:"That is how many different numbers there are. The first one is 0, so the largest is one less."}],hints:["Add the values of all switches.","128 + 64 + 32 + 16 + 8 + 4 + 2 + 1","<strong>255</strong>"],learnHtml:"Switch all eight bits on, and you get the largest number that fits into one byte. No part of an IP address can be larger.",answer:{v:"255"},titleHtml:"All 8 bits of a number are on. Which number is that?"},{id:"todec",title:"Practice: read 3 binary numbers correctly",type:"simulated_state",condition:"drill.dec >= 3",see:{t:"Binary in five minutes",id:"s-binary-in-five-minutes"},near:[],hints:["Open the tab <strong>Practice</strong>. In the list you can choose &quot;Binary to number&quot;.","Write the values 128, 64, 32, 16, 8, 4, 2, 1 on paper, and put the digits below them.","Choose &quot;Binary to number&quot;, and answer until three were right. Wrong answers do no harm."],learnHtml:"Practice makes it easy. The Bench asks as often as you like, and explains the way after each answer. Reading is the easier direction: add the places with a 1.",answer:{steps:["Choose &quot;Binary to number&quot;, and answer until three were right.","Wrong answers do no harm."]},titleHtml:"Practice: read 3 binary numbers correctly"},{id:"tobin",title:"Practice: write 3 numbers in binary",type:"simulated_state",condition:"drill.bin >= 3",see:{t:"Binary in five minutes",id:"s-binary-in-five-minutes"},near:[],hints:["Choose &quot;Number to binary&quot; in the tab <strong>Practice</strong>.","Example: 200 is 128 + 64 + 8, so 11001000.","Three right answers are enough. After a mistake, read the explanation and take the next one."],learnHtml:"Now the other direction. Begin on the left: does 128 fit? Then write 1, and subtract. Go on with 64, and so on.",answer:{steps:["Three right answers are enough.","After a mistake, read the explanation and take the next one."]},titleHtml:"Practice: write 3 numbers in binary"},{id:"wrong",title:"In `~/labels.txt`, two devices have an address that cannot exist. What is wrong with **scale02**: which of its numbers is too large?",type:"answer_submitted",prompt:"Number",accept:["256"],see:{t:"An address is a number",id:"s-an-address-is-a-number"},near:[],hints:["<code>cat ~/labels.txt</code>. Look at the line with scale02.","Which number does not fit into 8 bits?","10.20.<strong>256</strong>.7 cannot exist, because 255 is the largest number."],learnHtml:"Somebody has typed the labels by hand. clock01 has five parts instead of four. The other mistake is harder to see, if you do not know how large a byte can be.",answer:{v:"256"},titleHtml:"In <code>~/labels.txt</code>, two devices have an address that cannot exist. What is wrong with <strong>scale02</strong>: which of its numbers is too large?"},{id:"public",title:"In `~/visitors.txt`, all addresses except one are private. Which one is public?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.77"],see:{t:"Private and public addresses",id:"s-private-and-public-addresses"},near:[{k:"ans",v:"172.31.254.3",html:"The private range goes from 172.16 to 172.31, so this one is still private."},{k:"ans",v:"172.20.8.15",html:"172.20 lies between 172.16 and 172.31, so it is private."},{k:"ans",v:"10.255.0.9",html:"Everything that begins with 10 is private."}],hints:["<code>cat ~/visitors.txt</code>, and go through the list line by line.","172.20 and 172.31 are both in the private range. So is everything with 10.","The only public one is <strong>203.0.113.77</strong>."],learnHtml:"Three ranges are private: 10, then 172.16 to 172.31, and 192.168. All others are public. In the log of a server inside a company, a public address deserves a second look.",answer:{v:"203.0.113.77"},titleHtml:"In <code>~/visitors.txt</code>, all addresses except one are private. Which one is public?"},{id:"loop",title:"Send a ping that never leaves your own computer",type:"simulated_state",condition:"typed(/^ping .*(127\\.\\d|localhost)/)",see:{t:"Special addresses",id:"s-special-addresses"},near:[{k:"cmd",re:"^ping .*10\\.20\\.4\\.21",fl:"",html:"That works, too, and also stays inside. But there is a special address that every computer has."}],hints:["The address begins with 127.","The usual one is 127.0.0.1. It also has a name: localhost.","<code>ping -c 1 127.0.0.1</code>"],learnHtml:"Your computer can talk to itself, without any network card. Programs use this all the time: a database that listens only on this address cannot be reached from outside.",answer:{cmds:["ping -c 1 127.0.0.1"]},titleHtml:"Send a ping that never leaves your own computer"},{id:"self",title:"Nobody gave `scanner1` an address. It chose one itself. Which two numbers does it begin with?",detail:"In the Network Lab",type:"answer_submitted",prompt:"Two numbers with a dot",accept:["169.254","/^169\\.254(\\.\\d+\\.\\d+)?(\\/16)?$/"],see:{t:"Special addresses",id:"s-special-addresses"},near:[{k:"ans",v:"10.20",html:"These are the addresses of the others. What stands below scanner1?"}],hints:["Open the Network Lab, and look below the scanner.","The address stands under its name. You need only the first two numbers.","It begins with <strong>169.254</strong>."],learnHtml:"The scanner asked for an address with DHCP, and nobody answered. So it chose one from a range that is reserved for this case. If you see such an address, the device works, but it is alone.",answer:{v:"169.254"},titleHtml:"Nobody gave <code>scanner1</code> an address. It chose one itself. Which two numbers does it begin with?",detailHtml:"In the Network Lab"},{id:"outside",title:"Ask a server on the internet who you are: `curl http://whoami.example/`. Which address does it see?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.2"],see:{t:"NAT: many behind one",id:"s-nat-many-behind-one"},near:[{k:"ans",v:"10.20.4.21",html:"That is your address inside. What does the server outside answer?"},{k:"ans",v:"198.51.100.10",html:"That is the address of the server itself."}],hints:["Type the command from the task.","<code>curl http://whoami.example/</code>","It answers: You are <strong>203.0.113.2</strong>."],learnHtml:"Your computer has a private address, which nobody on the internet can answer to. Still, web pages arrive. Ask a server outside which address it sees.",answer:{v:"203.0.113.2"},titleHtml:"Ask a server on the internet who you are: <code>curl http://whoami.example/</code>. Which address does it see?"},{id:"whose",title:"This is not the address of your computer. Which device has it?",type:"answer_submitted",prompt:"Device",accept:["r1","router","the router","router r1","the router r1"],see:{t:"NAT: many behind one",id:"s-nat-many-behind-one"},near:[{k:"ans",v:"isp",html:"The provider has 203.0.113.1. Look at the last number again."},{k:"ans",v:"pc1",html:"Your computer has 10.20.4.21."}],hints:["Look in the Network Lab for the device with the address 203.0.113.2.","It stands between the office and the provider, and has two addresses.","It is the router, <strong>r1</strong>."],learnHtml:"The server has never seen your real address. Somebody has replaced it on the way out, and puts it back when the answer comes in. For the internet, the whole office looks like this one device.",answer:{v:"r1"},titleHtml:"This is not the address of your computer. Which device has it?"},{id:"table",title:"Your computer is not the only one behind this address. Open `r1`, and show its table with `show ip nat translations`. Which other address inside is talking to the internet?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.77","cam1"],see:{t:"How the router remembers who has asked",id:"s-how-the-router-remembers-who-has-asked"},near:[{k:"ans",v:"203.0.113.2",html:"That is the column Inside global, the address that all of them share outside."},{k:"ans",v:"198.51.100.10",html:"That is the partner on the internet. Look at the column Inside local."},{k:"ans",v:"10.20.4.21",html:"That is your own computer. There is another address in the same column."}],hints:["Open the window of <code>r1</code>. The command begins with <code>show ip nat</code>.","Look at the column <strong>Inside local</strong>. Your own computer is 10.20.4.21. Who else is there?","<code>show ip nat translations</code> shows <strong>10.20.4.77</strong>, the camera at the gate. It reports to its maker."],learnHtml:"For the server outside, all devices of the office look the same. But the router has to give every answer to the right one. So it writes down each conversation in a table. Look into it, and you see who is talking to the internet, even if nobody told you.",answer:{v:"10.20.4.77"},titleHtml:"Your computer is not the only one behind this address. Open <code>r1</code>, and show its table with <code>show ip nat translations</code>. Which other address inside is talking to the internet?"},{id:"count",title:"An IPv4 address has 32 bits. About how many billion addresses exist?",type:"answer_submitted",prompt:"Billion, one digit is enough",accept:["4","4.3","4.29","4.2","4,3","4 billion","4.3 billion","four","4294967296"],see:{t:"An address is a number",id:"s-an-address-is-a-number"},near:[{k:"ans",v:"32",html:"That is the number of bits. How many different numbers can you write with them?"},{k:"ans",v:"1",html:"That is 2 to the power of 30. Two more bits make it four times as much."}],hints:["It is 2 to the power of 32.","2 to the power of 10 is about a thousand, so 2 to the power of 30 is about a billion. Two more bits are missing.","4,294,967,296, so about <strong>4</strong> billion."],learnHtml:"Every bit doubles the number of possibilities. One bit gives 2, two bits 4, three bits 8. With 32 bits, you double 32 times. It sounded endless in 1981. Today it is not enough for one address per person.",answer:{v:"4"},titleHtml:"An IPv4 address has 32 bits. About how many billion addresses exist?"}],flags:[],quiz:[{id:"q1",prompt:"Which of these addresses is private?",options:["192.168.1.10","172.32.0.1","8.8.8.8","192.169.10.200"],correct:0,explanation:"Private are 10.0.0.0/8, 172.16.0.0/12 (up to 172.31.255.255) and 192.168.0.0/16. 172.32 is already outside, and so is 192.169.",promptHtml:"Which of these addresses is private?",optionsHtml:["192.168.1.10","172.32.0.1","8.8.8.8","192.169.10.200"],explHtml:"Private are 10.0.0.0/8, 172.16.0.0/12 (up to 172.31.255.255) and 192.168.0.0/16. 172.32 is already outside, and so is 192.169."},{id:"q2",prompt:"What is 00001010 in decimal?",options:["12","10","1010","8"],correct:1,explanation:"The places 8 and 2 are on, and 8 + 2 = 10.",promptHtml:"What is 00001010 in decimal?",optionsHtml:["12","10","1010","8"],explHtml:"The places 8 and 2 are on, and 8 + 2 = 10."},{id:"q3",prompt:"A laptop shows the address 169.254.17.3. What has happened?",options:["It is connected to a guest network","It has been hacked","It uses IPv6","It asked for an address, and nobody answered"],correct:3,explanation:"Then it chooses a link-local address itself. Look at the DHCP server and at the way to it.",promptHtml:"A laptop shows the address 169.254.17.3. What has happened?",optionsHtml:["It is connected to a guest network","It has been hacked","It uses IPv6","It asked for an address, and nobody answered"],explHtml:"Then it chooses a link-local address itself. Look at the DHCP server and at the way to it."},{id:"q4",prompt:"What does NAT do in a home router?",options:["It blocks viruses","It gives out names","It replaces private addresses with the public one","It encrypts the traffic between the home and the provider"],correct:2,explanation:"Many devices share one public address. For the internet, all of them look like the router.",promptHtml:"What does NAT do in a home router?",optionsHtml:["It blocks viruses","It gives out names","It replaces private addresses with the public one","It encrypts the traffic between the home and the provider"],explHtml:"Many devices share one public address. For the internet, all of them look like the router."},{id:"q5",prompt:"What is special about 127.0.0.1?",options:["It is the router","It is the first address of the internet","It is always the computer itself","It is a broadcast"],correct:2,explanation:"The whole range from 127.0.0.0 to 127.255.255.255 never leaves the computer. It is called loopback.",promptHtml:"What is special about 127.0.0.1?",optionsHtml:["It is the router","It is the first address of the internet","It is always the computer itself","It is a broadcast"],explHtml:"The whole range from 127.0.0.0 to 127.255.255.255 never leaves the computer. It is called loopback."}],groups:[{title:"Eight switches",checks:["bits","eight","biggest","todec","tobin"]},{title:"Which address is that?",checks:["wrong","public","loop","self"]},{title:"Inside and outside",checks:["outside","whose","table","count"]}],walk:`<ol>
<li>In the Subnet Bench, click bits of the first number until it says 192</li>
<li>128 + 64 = 192: 11000000</li>
<li>255</li>
<li>Tab Practice, &quot;Binary to number&quot;, three right answers</li>
<li>Tab Practice, &quot;Number to binary&quot;, three right answers</li>
<li><code>cat ~/labels.txt</code>: 10.20.<strong>256</strong>.7</li>
<li><code>cat ~/visitors.txt</code>: 203.0.113.77</li>
<li><code>ping -c 1 127.0.0.1</code></li>
<li>Network Lab, scanner1: 169.254</li>
<li><code>curl http://whoami.example/</code>: 203.0.113.2</li>
<li>r1</li>
<li>On r1: <code>show ip nat translations</code>: 10.20.4.77, the camera</li>
<li>2 to the power of 32: about 4.3 billion</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How an IP address is built</li>
<li>How to change numbers between decimal and binary</li>
<li>Which addresses are private, and which are special</li>
<li>Why the internet sees another address than your computer shows</li>
<li>How a router remembers which answer belongs to whom</li>
</ul>
<h2 id="s-an-address-is-a-number">An address is a number</h2>
<p>An IPv4 address such as <code>10.20.4.21</code> is really one long number with <strong>32 bits</strong>. Nobody can read 32 zeros and ones, so they are cut into four groups of 8 bits. Each group is written as a normal number, with dots between them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>10</th>
<th>20</th>
<th>4</th>
<th>21</th>
</tr>
</thead>
<tbody><tr>
<td>00001010</td>
<td>00010100</td>
<td>00000100</td>
<td>00010101</td>
</tr>
</tbody></table></div>
<p>Eight bits are also called a <strong>byte</strong> or an <strong>octet</strong>. The smallest one is 0 (all bits off), and the largest is 255 (all bits on). So no part of an address can be larger than 255, and there are always exactly four parts.</p>
<p>32 bits give 4,294,967,296 addresses, about 4.3 billion. In 1981 that seemed endless. Today there are more devices than that. The central supply was empty in 2011.</p>
<h2 id="s-binary-in-five-minutes">Binary in five minutes</h2>
<p>In a decimal number, each place is worth ten times more than the one to its right. In a binary number, each place is worth <strong>twice</strong> as much:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>128</th>
<th>64</th>
<th>32</th>
<th>16</th>
<th>8</th>
<th>4</th>
<th>2</th>
<th>1</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>1</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
<td>0</td>
</tr>
</tbody></table></div>
<p><strong>From binary to decimal</strong>: add the places where a 1 stands. 128 + 64 = 192.</p>
<p><strong>From decimal to binary</strong>: begin on the left. Does the place fit into the number? Then write a 1, and subtract it. Otherwise write a 0. Example with 172:</p>
<ol>
<li>128 fits: <strong>1</strong>, 44 is left</li>
<li>64 does not fit: <strong>0</strong></li>
<li>32 fits: <strong>1</strong>, 12 is left</li>
<li>16 does not fit: <strong>0</strong></li>
<li>8 fits: <strong>1</strong>, 4 is left</li>
<li>4 fits: <strong>1</strong>, 0 is left</li>
<li>2 and 1: <strong>0</strong>, <strong>0</strong></li>
</ol>
<p>172 is <code>10101100</code>.</p>
<p>A few numbers come back all the time, because they begin with ones only: 128, 192, 224, 240, 248, 252, 254, 255. You meet them again as masks in the next lab.</p>
<p>In the <strong>Subnet Bench</strong>, every bit is a switch. The tab <strong>Practice</strong> asks you as long as you like.</p>
<h2 id="s-private-and-public-addresses">Private and public addresses</h2>
<p>A <strong>public</strong> address exists only once in the whole world. A <strong>private</strong> address may be used by everybody inside their own network, again and again. Routers on the internet do not pass private addresses on. Three ranges are reserved for this (RFC 1918):</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Range</th>
<th>From</th>
<th>To</th>
<th>Often found in</th>
</tr>
</thead>
<tbody><tr>
<td><code>10.0.0.0/8</code></td>
<td>10.0.0.0</td>
<td>10.255.255.255</td>
<td>Companies</td>
</tr>
<tr>
<td><code>172.16.0.0/12</code></td>
<td>172.16.0.0</td>
<td>172.31.255.255</td>
<td>Companies, containers</td>
</tr>
<tr>
<td><code>192.168.0.0/16</code></td>
<td>192.168.0.0</td>
<td>192.168.255.255</td>
<td>Homes</td>
</tr>
</tbody></table></div>
<p>The middle one is a trap: 172.31 is private, 172.32 is not.</p>
<h2 id="s-special-addresses">Special addresses</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>127.0.0.1</code>, and all of 127.0.0.0/8</td>
<td><strong>Loopback</strong>: the computer itself. Never leaves it</td>
</tr>
<tr>
<td><code>169.254.0.0/16</code></td>
<td><strong>Link-local</strong>: chosen by the device itself when no DHCP server answers</td>
</tr>
<tr>
<td><code>0.0.0.0</code></td>
<td>&quot;No address yet&quot;, or &quot;all my addresses&quot; when a program listens</td>
</tr>
<tr>
<td><code>255.255.255.255</code></td>
<td>Everybody in this network (broadcast)</td>
</tr>
<tr>
<td><code>224.0.0.0</code> to <code>239.255.255.255</code></td>
<td>Groups (multicast)</td>
</tr>
<tr>
<td><code>100.64.0.0/10</code></td>
<td>Between a provider and its customers</td>
</tr>
<tr>
<td><code>192.0.2.0/24</code>, <code>198.51.100.0/24</code>, <code>203.0.113.0/24</code></td>
<td>Only for examples. All &quot;internet&quot; addresses in this course come from here</td>
</tr>
</tbody></table></div>
<p>An address in 169.254 is a good hint when you look for a fault: the device asked for an address, and nobody answered.</p>
<p>(The three example ranges are reserved, so they are not really public. In this lab they play the role of public addresses.)</p>
<h2 id="s-nat-many-behind-one">NAT: many behind one</h2>
<p>The office has many devices and only one public address. When a packet leaves, the router replaces the private sender address with its own public one, and remembers who has asked. When the answer comes back, it puts the private address in again. This is <strong>NAT</strong>, network address translation.</p>
<p>So two answers to the question &quot;what is my address?&quot; are correct:</p>
<pre><code>$ ip -br a                          the address inside
$ curl http://whoami.example/       the address that the internet sees
</code></pre>
<h3 id="s-how-the-router-remembers-who-has-asked">How the router remembers who has asked</h3>
<p>If ten computers share one address, how does the router know who gets which answer? It keeps a <strong>table</strong>. For every conversation it writes down the inside address and the outside one, together with a <strong>port</strong>. A port is a number that belongs to one program on a computer. You learn more about ports in the next module.</p>
<p><code>show ip nat translations</code> on the router shows the table:</p>
<pre><code>r1&gt; show ip nat translations
Pro  Inside global         Inside local          Outside local         Outside global
tcp  203.0.113.2:41780     10.20.4.21:41780      198.51.100.10:80      198.51.100.10:80
icmp 203.0.113.2:4000      10.20.4.77:4000       198.51.100.10:4000    198.51.100.10:4000
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Inside local</strong></td>
<td>The device inside, with its private address</td>
</tr>
<tr>
<td><strong>Inside global</strong></td>
<td>How the same device looks from the internet</td>
</tr>
<tr>
<td><strong>Outside global</strong></td>
<td>The partner on the internet</td>
</tr>
</tbody></table></div>
<p>(Outside local is the partner as seen from inside. Without special settings, it is the same address.)</p>
<p>When an answer arrives for 203.0.113.2:41780, the router looks for this port, and finds 10.20.4.21. If two computers use the same port by chance, the router gives one of them another port outside. A ping has no port, so the router uses the number in the ping instead.</p>
<p>Two things follow from this:</p>
<ul>
<li><strong>A packet from outside that nobody asked for</strong> fits no line. The router does not know whom to give it to, and drops it. Who wants to run a server at home has to write a line by hand. That is called <strong>port forwarding</strong>.</li>
<li><strong>The table forgets.</strong> A line disappears some time after the last packet. If somebody asks who used your public address yesterday, only a log with address, <strong>port and exact time</strong> can answer.</li>
</ul>
<p>For security this means: in the log of a web server, a whole office can hide behind one address. And NAT is not a firewall. It hides devices, but it does not decide what is allowed.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc791" target="_blank" rel="noopener noreferrer">RFC 791, Internet Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1918" target="_blank" rel="noopener noreferrer">RFC 1918, Address Allocation for Private Internets</a></li>
<li><a href="https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml" target="_blank" rel="noopener noreferrer">IANA, special-purpose IPv4 addresses</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"home127",title:"There is no place like it",story:"There is no place like 127.0.0.1 stands on doormats, T-shirts and cross-stitch pictures all over the world. The first message that a computer sends is often to itself. A little lonely, but it always gets an answer.",clue:"The loopback range is huge. Ping an address in it that is not 127.0.0.1.",when:"typed(/^ping .*\\b127\\.(?!0\\.0\\.1\\b)\\d+\\.\\d+\\.\\d+/)",clueHtml:"The loopback range is huge. Ping an address in it that is not 127.0.0.1."},{id:"longnumber",title:"The address without dots",story:"An IP address is one number, so you can write it as one: 10.20.4.20 is 169083924. Old tools and even browsers accept it. Attackers used this to hide where a link really leads. A link with a strange long number is a good reason to stop.",clue:"Write the address of web01 as a single number, and ping it: 10 x 16777216 + 20 x 65536 + 4 x 256 + 20.",when:"tried(/\\b169083924\\b/)",clueHtml:"Write the address of web01 as a single number, and ping it: 10 x 16777216 + 20 x 65536 + 4 x 256 + 20."},{id:"experiment",title:"It was only a test",story:"Vint Cerf, one of the fathers of the internet, chose 32 bits for the address in 1977. He later said that he wanted to end a year of discussion, and that it was meant for an experiment. The experiment never ended.",clue:"Set the address 0.0.0.0 in the Subnet Bench. All switches off.",when:"sub.ip ~ /^0\\.0\\.0\\.0/",link:["IPv4 address exhaustion","https://en.wikipedia.org/wiki/IPv4_address_exhaustion"],clueHtml:"Set the address 0.0.0.0 in the Subnet Bench. All switches off."}]},{schema_version:1,id:"07-masks-and-cidr",title:"Masks and CIDR",summary:"The mask decides who is a neighbour and who is far away. Read it, write it, and repair two computers whose mask is wrong.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["subnet mask","cidr","prefix","broadcast","routing decision"],objectives:["Read a prefix and write it as a mask","Decide if two addresses are in the same network","Find network address and broadcast","Recognise the faults that a wrong mask causes"],standards:{nist:["NICE K0221"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["subnets","terminal","netlab","guide","pc2","lap1"],open:["netlab"],banner:!1,notify:{title:"Ticket 2410: strange faults since Monday",body:"Lily: we divided the network into two halves at the weekend. Since then pc2 cannot reach the file server any more, and the laptop lap1 reaches nothing at all. The cables are fine.",icon:"netlab"},net:{me:"pc1",title:"Two halves",about:"The network 10.20.4.0/24 was divided into two halves. The router r1 connects them.",lock:!0,ports:!1,bench:{tabs:["calc","drill"],ip:"10.20.4.21/24",kinds:["mask","len","size"]},devices:{pc1:{type:"pc",at:[100,70],ip:"10.20.4.21/25",gw:"10.20.4.1",info:"Your computer",hosts:{nas1:"10.20.4.140",pc2:"10.20.4.22"}},pc2:{type:"pc",at:[100,210],os:"windows",user:"paige",ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{nas1:"10.20.4.140"}},lap1:{type:"laptop",at:[100,340],ip:"10.20.4.25/30",info:"The laptop of Martin",ifs:{eth0:{ip:"10.20.4.25/30"}},hosts:{nas1:"10.20.4.140"}},sw1:{type:"switch",at:[270,210]},r1:{type:"router",at:[410,210],ifs:{eth0:{ip:"10.20.4.1/25"},eth1:{ip:"10.20.4.129/25"}},info:"The router between the two halves",locked:!0},sw2:{type:"switch",at:[550,210]},nas1:{type:"server",at:[700,120],ip:"10.20.4.140/25",gw:"10.20.4.129",info:"The file server",locked:!0,services:{http:{body:`Files of the depot
`}}},cam1:{type:"camera",at:[700,300],ip:"10.20.4.177/25",gw:"10.20.4.129",info:"The camera in the yard",locked:!0}},cables:["pc1 sw1","pc2 sw1","lap1 sw1","sw1:8 r1:eth0","r1:eth1 sw2:8","nas1 sw2","cam1 sw2"],notes:[{at:[30,5],w:300,h:405,text:"First half",tone:0},{at:[490,50],w:280,h:330,text:"Second half",tone:1}]}},checks:[{id:"prefix",title:"Which prefix does your computer use now, the number after the slash?",detail:"`ip -br a`",type:"answer_submitted",prompt:"Number",accept:["25","/25"],see:{t:"Two parts in one address",id:"s-two-parts-in-one-address"},near:[{k:"ans",v:"24",html:"That was before the weekend. What does your computer show now?"},{k:"ans",v:"21",html:"That is the last number of your address. The prefix stands after the slash."}],hints:["Show your address: <code>ip -br a</code>.","Look at the line of eth0, behind the slash.","10.20.4.21/<strong>25</strong>"],learnHtml:"The number after the slash is the <strong>prefix</strong>. It says how many bits, from the left, name the network. The rest is the number of the device. Last week it was 24 in this office.",answer:{v:"25"},titleHtml:"Which prefix does your computer use now, the number after the slash?",detailHtml:"<code>ip -br a</code>"},{id:"mask",title:"Set this prefix in the Subnet Bench. What does the same mask look like in the long form?",type:"answer_submitted",prompt:"Four numbers",accept:["255.255.255.128"],see:{t:"Two ways to write it",id:"s-two-ways-to-write-it"},near:[{k:"ans",v:"255.255.255.0",html:"That is /24. One more bit belongs to the network now."},{k:"ans",v:"255.255.255.192",html:"That is /26. One bit too many."}],hints:["In the Subnet Bench, move the slider for the prefix to 25.","25 ones are three full bytes (255.255.255), and one more bit.","The one more bit is worth 128, so the mask is <strong>255.255.255.128</strong>."],learnHtml:"A mask can also be written like an address: as many ones as the prefix says, then only zeros, cut into four numbers. Windows and many devices want this form.",answer:{v:"255.255.255.128"},titleHtml:"Set this prefix in the Subnet Bench. What does the same mask look like in the long form?"},{id:"size",title:"How many devices fit into your half of the network?",type:"answer_submitted",prompt:"Number",accept:["126"],see:{t:"Network address and broadcast",id:"s-network-address-and-broadcast"},near:[{k:"ans",v:"128",html:"Two addresses are not for devices: the network itself and the broadcast."},{k:"ans",v:"254",html:"That is a /24, twice as large."}],hints:["The Bench shows it, or type <code>ipcalc 10.20.4.21/25</code>.","2 to the power of 7 is 128. The first and the last address are taken.","128 - 2 = <strong>126</strong>"],learnHtml:"Seven bits are left for the devices, because 32 - 25 = 7. With 7 bits you can count from 0 to 127. Two of these numbers are not for devices.",answer:{v:"126"},titleHtml:"How many devices fit into your half of the network?"},{id:"bcast",title:"What is the last address of your network, the one for everybody?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.127"],see:{t:"Network address and broadcast",id:"s-network-address-and-broadcast"},near:[{k:"ans",v:"10.20.4.255",html:"That was right as long as the network was a /24."},{k:"ans",v:"10.20.4.126",html:"That is the last address for a device. The broadcast is one higher."},{k:"ans",v:"10.20.4.128",html:"There, the other half begins."}],hints:["Your network begins at 10.20.4.0 and has 128 addresses.","The next network begins at 10.20.4.128. The broadcast is one before that.","<strong>10.20.4.127</strong>"],learnHtml:"The last address of a network means &quot;everybody here&quot;. All device bits are 1. A packet to it reaches all neighbours, but it does not pass the router.",answer:{v:"10.20.4.127"},titleHtml:"What is the last address of your network, the one for everybody?"},{id:"same",title:"Is `nas1` (10.20.4.140) in the same network as `10.20.4.21/25`? Ask the Subnet Bench",type:"simulated_state",condition:'sub.pair == "10.20.4.21/25 10.20.4.140"',see:{t:"Neighbour or not?",id:"s-neighbour-or-not"},near:[{k:"if",cond:"sub.pair ~ /10\\.20\\.4\\.140$/",html:"The other address is right. Set your own address to 10.20.4.21, with the prefix 25."}],hints:["In the Bench, the address must be 10.20.4.21 with the prefix 25.","Below the results is a field for another address.","Type <code>10.20.4.140</code> into the field &quot;Is another address in the same network?&quot;. It says: another network."],learnHtml:"10.20.4.21 and 10.20.4.140 look like neighbours, because the first three numbers are the same. But the network has 25 bits now, and bit 25 is not the same.",answer:{steps:["Type <code>10.20.4.140</code> into the field &quot;Is another address in the same network?&quot;.","It says: another network."]},titleHtml:"Is <code>nas1</code> (10.20.4.140) in the same network as <code>10.20.4.21/25</code>? Ask the Subnet Bench"},{id:"route",title:"What does your computer do with a packet for `nas1`? To which address does it hand it?",detail:"`ip route get 10.20.4.140`",type:"answer_submitted",prompt:"Address",accept:["10.20.4.1"],see:{t:"Neighbour or not?",id:"s-neighbour-or-not"},near:[{k:"ans",v:"10.20.4.140",html:"That is the end of the journey. Who gets the packet first?"},{k:"ans",v:"10.20.4.129",html:"That is the router seen from the other half. Which address does your computer use?"}],hints:["The command is in the task.","The address after <code>via</code> is the next stop.","<code>ip route get 10.20.4.140</code> says: via <strong>10.20.4.1</strong>. That is the router."],learnHtml:"Your computer makes this decision for every packet. If the receiver is in another network, the packet goes to the <strong>gateway</strong>. You can ask Linux what it would do, without sending anything.",answer:{v:"10.20.4.1"},titleHtml:"What does your computer do with a packet for <code>nas1</code>? To which address does it hand it?",detailHtml:"<code>ip route get 10.20.4.140</code>"},{id:"drill1",title:"Practice: 3 times from prefix to mask, 3 times from mask to prefix",type:"simulated_state",condition:"drill.mask >= 3 && drill.len >= 3",see:{t:"Two ways to write it",id:"s-two-ways-to-write-it"},near:[{k:"if",cond:"drill.mask >= 3 && !drill.len >= 3",html:"One kind is done. Now choose &quot;Mask to prefix&quot;."}],hints:["Open the tab <strong>Practice</strong> in the Subnet Bench. Choose &quot;Prefix to mask&quot; in the list.","/27 is three bits more than /24: the first three steps of the row lead to 224.","Three right answers with &quot;Prefix to mask&quot;, then three with &quot;Mask to prefix&quot;."],learnHtml:"You will write masks again and again. The Bench asks for both directions, until you do not have to think any more. The row is 128, 192, 224, 240, 248, 252.",answer:{steps:["Three right answers with &quot;Prefix to mask&quot;, then three with &quot;Mask to prefix&quot;."]},titleHtml:"Practice: 3 times from prefix to mask, 3 times from mask to prefix"},{id:"fail",title:"Now the ticket. Ping `10.20.4.140` from `pc2` and see it fail",type:"simulated_state",condition:"pingfail(pc2, 10.20.4.140)",see:{t:"When the mask is wrong",id:"s-when-the-mask-is-wrong"},near:[{k:"if",cond:"pingfail(pc1, 10.20.4.140)",html:"That was from <code>pc1</code>. The ticket is about <code>pc2</code>."}],hints:["The window <code>pc2</code> is in the dock, or double-click the computer in the Network Lab.","<code>ping -n 1 10.20.4.140</code>","<code>ping -n 1 10.20.4.140</code> says &quot;Destination host unreachable&quot;, and the message comes from pc2 itself."],learnHtml:"First see the fault with your own eyes. Before the weekend, everything was one network. Open the command prompt of <code>pc2</code>. On Windows, <code>-n</code> is the number of pings.",answer:{cmds:["[pc2] ping -n 1 10.20.4.140"]},titleHtml:"Now the ticket. Ping <code>10.20.4.140</code> from <code>pc2</code> and see it fail"},{id:"wrong",title:"Which subnet mask does `pc2` have?",detail:"`ipconfig`",type:"answer_submitted",prompt:"Mask",accept:["255.255.255.0","/24","24"],see:{t:"When the mask is wrong",id:"s-when-the-mask-is-wrong"},near:[{k:"ans",v:"255.255.255.128",html:"That is how it should be. What does pc2 show?"}],hints:["Type <code>ipconfig</code> in the window of pc2.","Look for the line &quot;Subnet Mask&quot;.","It is <strong>255.255.255.0</strong>. For pc2, the file server is a neighbour, so it calls for it in the wrong half."],learnHtml:"A computer decides only with its own mask. Compare the one of pc2 with your own. On Windows, <code>ipconfig</code> shows address, mask and gateway.",answer:{v:"255.255.255.0"},titleHtml:"Which subnet mask does <code>pc2</code> have?",detailHtml:"<code>ipconfig</code>"},{id:"fix2",title:"Give `pc2` the right mask, so that it reaches `nas1`",type:"simulated_state",condition:"addr(pc2, 10.20.4.22/25) && reach(pc2, 10.20.4.140)",see:{t:"Repair it",id:"s-repair-it"},near:[{k:"if",cond:"addr(pc2, 10.20.4.22/25) && gw(pc2, none)",html:"The mask is right, but the gateway is gone. pc2 needs 10.20.4.1."}],hints:["In the Network Lab, click <code>pc2</code>, and correct what stands after the slash.","In the command prompt, <code>netsh</code> needs address, mask and gateway.","<code>netsh interface ip set address &quot;Ethernet&quot; static 10.20.4.22 255.255.255.128 10.20.4.1</code>"],learnHtml:"Only the mask is wrong. Address and gateway stay as they are. You can use the panel of the Network Lab, or the command line of Windows.",answer:{cmds:['[pc2] netsh interface ip set address "Ethernet" static 10.20.4.22 255.255.255.128 10.20.4.1',"[pc2] ping -n 1 10.20.4.140"]},titleHtml:"Give <code>pc2</code> the right mask, so that it reaches <code>nas1</code>"},{id:"lap",title:"The laptop `lap1` has the prefix /30. How many devices fit into such a network?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Network address and broadcast",id:"s-network-address-and-broadcast"},near:[{k:"ans",v:"4",html:"The first and the last address are not for devices."},{k:"ans",v:"0",html:"2 bits give 4 addresses. Subtract the two special ones."}],hints:["32 - 30 = 2 bits are left for the devices.","2 to the power of 2 is 4, and two of them are not for devices.","<strong>2</strong>. Such networks are used for a line between two routers."],learnHtml:"The laptop has the opposite problem. Its network is so small that almost everybody is a stranger, even its own router. How small is a /30?",answer:{v:"2"},titleHtml:"The laptop <code>lap1</code> has the prefix /30. How many devices fit into such a network?"},{id:"fix3",title:"Repair `lap1` as well: right prefix, and `10.20.4.1` as its gateway. It must reach `nas1`",type:"simulated_state",condition:"addr(lap1, 10.20.4.25/25) && noaddr(lap1, 10.20.4.25/30) && gw(lap1, 10.20.4.1) && reach(lap1, 10.20.4.140)",see:{t:"Repair it",id:"s-repair-it"},near:[{k:"if",cond:"addr(lap1, 10.20.4.25/25) && addr(lap1, 10.20.4.25/30)",html:"Now it has both addresses. Remove the wrong one: <code>sudo ip addr del 10.20.4.25/30 dev eth0</code>."},{k:"if",cond:"addr(lap1, 10.20.4.25/25) && gw(lap1, none)",html:"The address is right. The gateway is still missing: <code>sudo ip route add default via 10.20.4.1</code>."}],hints:["In the Network Lab, click <code>lap1</code>: address with /25, and the gateway below it. Or use the Terminal of lap1.","<code>sudo ip addr del 10.20.4.25/30 dev eth0</code>, then <code>sudo ip addr add 10.20.4.25/25 dev eth0</code>","After that: <code>sudo ip route add default via 10.20.4.1</code>, and test it with <code>ping -c 1 nas1</code>."],learnHtml:"On Linux, <code>ip addr add</code> does not replace the old address. So first remove the wrong one, then add the right one. A default gateway is missing as well. It could never be set, because the router was not in the tiny network.",answer:{cmds:["[lap1] sudo ip addr del 10.20.4.25/30 dev eth0","[lap1] sudo ip addr add 10.20.4.25/25 dev eth0","[lap1] sudo ip route add default via 10.20.4.1"]},titleHtml:"Repair <code>lap1</code> as well: right prefix, and <code>10.20.4.1</code> as its gateway. It must reach <code>nas1</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does the /24 in 10.20.4.21/24 mean?",options:["Port 24","The address is valid for 24 hours","The network has room for 24 devices, and not for more than that","The first 24 bits are the network, the rest is the device"],correct:3,explanation:"The prefix counts the bits of the network part. The other 8 bits number the devices.",promptHtml:"What does the /24 in 10.20.4.21/24 mean?",optionsHtml:["Port 24","The address is valid for 24 hours","The network has room for 24 devices, and not for more than that","The first 24 bits are the network, the rest is the device"],explHtml:"The prefix counts the bits of the network part. The other 8 bits number the devices."},{id:"q2",prompt:"Which mask belongs to /26?",options:["255.255.255.128","255.255.255.224","255.255.255.192","255.255.0.0"],correct:2,explanation:"26 ones: three full bytes and two more bits. 128 + 64 = 192.",promptHtml:"Which mask belongs to /26?",optionsHtml:["255.255.255.128","255.255.255.224","255.255.255.192","255.255.0.0"],explHtml:"26 ones: three full bytes and two more bits. 128 + 64 = 192."},{id:"q3",prompt:"Which address can you NOT give to a computer in 10.20.4.0/25?",options:["10.20.4.127","10.20.4.1","10.20.4.100","10.20.4.126"],correct:0,explanation:"10.20.4.127 is the last address of the network, the broadcast. The first one, 10.20.4.0, is the network itself.",promptHtml:"Which address can you NOT give to a computer in 10.20.4.0/25?",optionsHtml:["10.20.4.127","10.20.4.1","10.20.4.100","10.20.4.126"],explHtml:"10.20.4.127 is the last address of the network, the broadcast. The first one, 10.20.4.0, is the network itself."},{id:"q4",prompt:"The prefix of a computer is too short (/24 instead of /25), so it thinks its network is larger than it is. What goes wrong?",options:["It becomes slower","It loses its address","It takes the other half for neighbours, and calls for them in vain","Nothing works any more, not even the neighbours in its own half"],correct:2,explanation:"It asks with ARP in its own network instead of using the gateway. Computers in its own half still answer, and that makes the fault so confusing.",promptHtml:"The prefix of a computer is too short (/24 instead of /25), so it thinks its network is larger than it is. What goes wrong?",optionsHtml:["It becomes slower","It loses its address","It takes the other half for neighbours, and calls for them in vain","Nothing works any more, not even the neighbours in its own half"],explHtml:"It asks with ARP in its own network instead of using the gateway. Computers in its own half still answer, and that makes the fault so confusing."},{id:"q5",prompt:"Which network is larger: /20 or /28?",options:["Both are the same","/28, because the larger number means more devices","It depends on the router","/20, because more bits are left for devices"],correct:3,explanation:"A small prefix means a large network. /20 has 12 bits for devices, and /28 only 4.",promptHtml:"Which network is larger: /20 or /28?",optionsHtml:["Both are the same","/28, because the larger number means more devices","It depends on the router","/20, because more bits are left for devices"],explHtml:"A small prefix means a large network. /20 has 12 bits for devices, and /28 only 4."}],groups:[{title:"Read a mask",checks:["prefix","mask","size","bcast"]},{title:"Neighbour or stranger?",checks:["same","route","drill1"]},{title:"The ticket",checks:["fail","wrong","fix2","lap","fix3"]}],walk:`<ol>
<li><code>ip -br a</code>: 25</li>
<li>Subnet Bench, prefix 25: 255.255.255.128</li>
<li><code>ipcalc 10.20.4.21/25</code>: 126</li>
<li>10.20.4.127</li>
<li>Subnet Bench: 10.20.4.21 with prefix 25, other address 10.20.4.140</li>
<li><code>ip route get 10.20.4.140</code>: via 10.20.4.1</li>
<li>Tab Practice: three of each kind</li>
<li>On pc2: <code>ping -n 1 10.20.4.140</code></li>
<li>On pc2: <code>ipconfig</code>: 255.255.255.0</li>
<li><code>netsh interface ip set address &quot;Ethernet&quot; static 10.20.4.22 255.255.255.128 10.20.4.1</code></li>
<li>2</li>
<li>On lap1: remove /30, add /25, add the default route</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How an address is divided into network and device</li>
<li>How to write a prefix as a mask, and back</li>
<li>How a computer decides if somebody is a neighbour</li>
<li>What happens when a mask is wrong</li>
</ul>
<h2 id="s-two-parts-in-one-address">Two parts in one address</h2>
<p>An IP address has two parts, like a phone number with an area code:</p>
<ul>
<li>the <strong>network part</strong>: the same for all devices in one network</li>
<li>the <strong>device part</strong> (also called host part): different for each device</li>
</ul>
<p>The <strong>mask</strong> says where the first part ends. It has 32 bits, like the address: first only ones, then only zeros. Where the mask has a 1, the bit of the address belongs to the network.</p>
<pre><code>Address   10.20.4.21       00001010.00010100.00000100.0 0010101
Mask      255.255.255.128  11111111.11111111.11111111.1 0000000
                           &lt;------- network --------&gt;   &lt;device&gt;
</code></pre>
<h3 id="s-two-ways-to-write-it">Two ways to write it</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Prefix (CIDR)</th>
<th>Mask</th>
<th>Devices</th>
</tr>
</thead>
<tbody><tr>
<td><code>/8</code></td>
<td>255.0.0.0</td>
<td>16,777,214</td>
</tr>
<tr>
<td><code>/16</code></td>
<td>255.255.0.0</td>
<td>65,534</td>
</tr>
<tr>
<td><code>/24</code></td>
<td>255.255.255.0</td>
<td>254</td>
</tr>
<tr>
<td><code>/25</code></td>
<td>255.255.255.128</td>
<td>126</td>
</tr>
<tr>
<td><code>/26</code></td>
<td>255.255.255.192</td>
<td>62</td>
</tr>
<tr>
<td><code>/27</code></td>
<td>255.255.255.224</td>
<td>30</td>
</tr>
<tr>
<td><code>/28</code></td>
<td>255.255.255.240</td>
<td>14</td>
</tr>
<tr>
<td><code>/29</code></td>
<td>255.255.255.248</td>
<td>6</td>
</tr>
<tr>
<td><code>/30</code></td>
<td>255.255.255.252</td>
<td>2</td>
</tr>
<tr>
<td><code>/32</code></td>
<td>255.255.255.255</td>
<td>1, a single address</td>
</tr>
</tbody></table></div>
<p>The <strong>prefix</strong> counts the ones. This way of writing is called <strong>CIDR</strong>. Linux and most documents use it. Windows and older devices want the long form. A <em>larger</em> prefix means a <em>smaller</em> network.</p>
<p>To learn the last number of a mask, remember the row 128, 192, 224, 240, 248, 252, 254, 255. Each step switches one more bit on.</p>
<p>(Before 1993 there were only three fixed sizes, called class A, B and C. You still hear &quot;a class C network&quot; for a /24.)</p>
<h2 id="s-network-address-and-broadcast">Network address and broadcast</h2>
<p>In every network, two addresses are not for devices:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>How to find it</th>
<th>In 10.20.4.0/25</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Network address</strong></td>
<td>All device bits are 0</td>
<td>10.20.4.0</td>
</tr>
<tr>
<td>First device</td>
<td>One more</td>
<td>10.20.4.1</td>
</tr>
<tr>
<td>Last device</td>
<td>One before the broadcast</td>
<td>10.20.4.126</td>
</tr>
<tr>
<td><strong>Broadcast</strong></td>
<td>All device bits are 1</td>
<td>10.20.4.127</td>
</tr>
</tbody></table></div>
<p>So the number of devices is 2 to the power of the device bits, minus 2. A /25 has 7 device bits: 128 - 2 = 126.</p>
<p>The only exceptions are <code>/31</code>, which has two addresses and uses both for a line between two routers, and <code>/32</code> for a single address.</p>
<p>On Linux, <code>ipcalc 10.20.4.21/25</code> prints all of this. The <strong>Subnet Bench</strong> shows it as switches.</p>
<h2 id="s-neighbour-or-not">Neighbour or not?</h2>
<p>Before a computer sends a packet, it asks one question: <strong>is the receiver in my own network?</strong> It takes its own mask, and compares the network parts.</p>
<ul>
<li>The same: the receiver is a neighbour. The packet goes to it directly.</li>
<li>Different: the packet goes to the <strong>default gateway</strong>, the router. It will know the way.</li>
</ul>
<p>Example with 10.20.4.21/25:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Receiver</th>
<th>Bit 25</th>
<th>Decision</th>
</tr>
</thead>
<tbody><tr>
<td>10.20.4.100</td>
<td>0, as for .21</td>
<td>Neighbour, directly</td>
</tr>
<tr>
<td>10.20.4.140</td>
<td>1, not the same</td>
<td>To the gateway</td>
</tr>
</tbody></table></div>
<p><code>ip route get ADDRESS</code> on Linux shows what your computer decides. If there is a <code>via</code> in the answer, the packet goes to a router.</p>
<h2 id="s-when-the-mask-is-wrong">When the mask is wrong</h2>
<p>Each computer decides only with its <strong>own</strong> mask. Nobody checks if it is the right one. So a wrong mask leads to strange faults:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
</tr>
</thead>
<tbody><tr>
<td>Prefix too short, <code>/24</code> instead of <code>/25</code> (network too large)</td>
<td>The computer takes strangers for neighbours. It calls them in its own network, and nobody answers. Real neighbours work</td>
</tr>
<tr>
<td>Prefix too long, <code>/30</code> instead of <code>/25</code> (network too small)</td>
<td>It takes neighbours for strangers. If the gateway is outside its tiny network, it cannot even use that</td>
</tr>
</tbody></table></div>
<p>&quot;I can reach some computers, but not others&quot; is the typical sentence. Then look at the mask, on both sides.</p>
<h3 id="s-repair-it">Repair it</h3>
<p>On Linux, remove the wrong address and add the right one:</p>
<pre><code>sudo ip addr del 10.20.4.25/30 dev eth0
sudo ip addr add 10.20.4.25/25 dev eth0
sudo ip route add default via 10.20.4.1
</code></pre>
<p>On Windows, in a command prompt with administrator rights:</p>
<pre><code>netsh interface ip set address &quot;Ethernet&quot; static 10.20.4.22 255.255.255.128 10.20.4.1
</code></pre>
<p>The three numbers are the address, the mask and the gateway. The network settings window asks for the same.</p>
<h2 id="s-why-small-networks-are-safer">Why small networks are safer</h2>
<p>A broadcast reaches everybody in the network. An attacker in the same network can listen, and lie to the neighbours. Between two networks stands a router, and there you can put a firewall. So smaller networks are not only tidier. They are a border that you can guard.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4632" target="_blank" rel="noopener noreferrer">RFC 4632, Classless Inter-domain Routing (CIDR)</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3021" target="_blank" rel="noopener noreferrer">RFC 3021, Using 31-Bit Prefixes</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ip-route.8.html" target="_blank" rel="noopener noreferrer">ip-route(8) manual page</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"classa",title:"Sixteen million addresses for a car maker",story:"In the early years, a company could ask for a whole /8 and get it: 16.7 million addresses. Ford, Apple, IBM and a few universities did. MIT once owned 18.0.0.0/8. In 2017 it sold half of it, because it had more addresses than it would ever need.",clue:"Set the prefix in the Subnet Bench to 8, and imagine owning it.",when:"sub.len == 8",link:["List of assigned /8 blocks","https://en.wikipedia.org/wiki/List_of_assigned_/8_IPv4_address_blocks"],clueHtml:"Set the prefix in the Subnet Bench to 8, and imagine owning it."},{id:"wholeinternet",title:"One route for everything",story:"A prefix of 0 means: no bit has to be the same. So 0.0.0.0/0 fits every address in the world. It is the shortest way to write the whole internet, and in a firewall rule it is one of the most dangerous lines: allow everybody.",clue:"How large is the largest network of all? Move the slider all the way to the left.",when:"sub.len == 0",clueHtml:"How large is the largest network of all? Move the slider all the way to the left."},{id:"smurf",title:"Little blue attackers",story:"In 1997, a program called Smurf sent pings to the broadcast address of large networks, with a false sender. Hundreds of computers answered at once, all to the victim. That is why computers and routers today ignore such pings.",clue:"Ping everybody in your network at once. The option is -b.",when:"typed(/^ping .*-b/) || tried(/^ping .*10\\.20\\.4\\.127/)",link:["Smurf attack","https://en.wikipedia.org/wiki/Smurf_attack"],clueHtml:"Ping everybody in your network at once. The option is -b."}]},{schema_version:1,id:"08-subnetting",title:"Subnetting in practice",summary:"Cut one network into many. Learn the trick with the block size, train until it is fast, then plan a real site and build it on the router.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["subnetting","vlsm","cidr","network design","router"],objectives:["Cut a network into equal and unequal parts","Find network and broadcast without a calculator","Plan networks of the right size","Bring a plan onto a router"],standards:{nist:["SP 800-41r1","NICE K0221"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["subnets","terminal","r1","netlab","files","guide"],open:["subnets"],banner:!1,notify:{title:"The new pier",body:"Mary: we get the network 10.20.8.0/24 for the new pier. Office, warehouse and gate must be separate, and there is a line to the main site. Please make a plan, and set up the router.",icon:"subnets"},files:[{path:"/home/learner/pier.txt",content:`New pier, 10.20.8.0/24
======================
Office      100 devices
Warehouse    50 devices
Gate         12 devices
Line to the main site: 2 routers

Rule of ops: begin with the largest network, leave no gaps,
and give every router interface the FIRST address of its network.

Gi0/0 office, Gi0/1 warehouse, Gi0/2 gate
`,age:0}],net:{me:"pc1",title:"The new pier",about:"The cables are in, but the router has no addresses yet.",lock:!0,ports:!0,bench:{base:"10.20.4.0/24",tabs:["split","drill","plan","calc"],ip:"10.20.8.1/25",kinds:["net","bcast","first","last","size","need","same","next"],plan:{title:"The new pier: 10.20.8.0/24",text:"Give every area the smallest network that is large enough. Begin with the largest one, and leave no gaps.",base:"10.20.8.0/24",tight:!0,needs:[{id:"office",name:"Office",hosts:100},{id:"ware",name:"Warehouse",hosts:50},{id:"gate",name:"Gate",hosts:12},{id:"line",name:"Line to the main site",hosts:2}]}},devices:{pc1:{type:"pc",at:[100,90],info:"Your computer in the office"},wh1:{type:"pc",at:[100,320],ip:"10.20.8.140/26",gw:"10.20.8.129",info:"The computer in the warehouse"},gate1:{type:"camera",at:[560,330],ip:"10.20.8.200/28",gw:"10.20.8.193",info:"The camera at the gate"},sw1:{type:"switch",at:[260,90]},sw2:{type:"switch",at:[260,320]},sw3:{type:"switch",at:[430,330]},r1:{type:"router",at:[400,190],ifs:{eth0:{up:!1},eth1:{up:!1},eth2:{up:!1},eth3:{up:!1}},info:"The new router of the pier"}},cables:["pc1 sw1","wh1 sw2","gate1 sw3","sw1:8 r1:eth0","sw2:8 r1:eth1","sw3:8 r1:eth2"],notes:[{at:[30,20],w:290,h:150,text:"Office",tone:0},{at:[30,245],w:290,h:155,text:"Warehouse",tone:1},{at:[375,265],w:260,h:135,text:"Gate",tone:2}]}},checks:[{id:"four",title:"Cut `10.20.4.0/24` into four networks of the same size",type:"simulated_state",condition:'split.list == "26,26,26,26"',see:{t:"Every cut takes one bit",id:"s-every-cut-takes-one-bit"},near:[{k:"if",cond:"split.list == 25,25",html:"Two halves. Now cut each of them once more."},{k:"if",cond:'split.list ~ /27/ && !split.list == "26,26,26,26"',html:"One part is too small. Join it with its other half, or start again."}],hints:["The tab is called <strong>Cut networks</strong>. Click a part of the bar to choose it.","Cut the whole network in half first. Then cut each half once more.","Cut in half, click the first half, cut, click the last part, cut. The bar now shows four times /26."],learnHtml:"A cut takes one bit from the devices and gives it to the network. The result is two halves. Cut both halves again, and you have four equal parts. The bar shows how the addresses are divided.",answer:{steps:["Cut in half, click the first half, cut, click the last part, cut.","The bar now shows four times /26."]},titleHtml:"Cut <code>10.20.4.0/24</code> into four networks of the same size"},{id:"third",title:"At which address does the third of these four networks begin?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.128","10.20.4.128/26"],see:{t:"Every cut takes one bit",id:"s-every-cut-takes-one-bit"},near:[{k:"ans",v:"10.20.4.64",html:"That is the second one. The first begins at 0."},{k:"ans",v:"10.20.4.192",html:"That is the fourth one."}],hints:["Read the third line of the table.","0, 64, ... what comes next?","The third network begins at <strong>10.20.4.128</strong>."],learnHtml:"Four equal parts of 256 addresses have 64 addresses each. So they begin at 0, 64, and so on. The table below the bar shows all of them with their first and last address.",answer:{v:"10.20.4.128"},titleHtml:"At which address does the third of these four networks begin?"},{id:"uneven",title:"Now cut it into one large network, one of half the size, and two small ones: /25, /26, /27, /27",type:"simulated_state",condition:'split.list == "25,26,27,27"',see:{t:"Plan different sizes",id:"s-plan-different-sizes"},near:[{k:"if",cond:"split.list == 25,26,26",html:"Now cut the last part once more."},{k:"if",cond:"split.list == 26,26,25 || split.list == 27,27,26,25",html:"The sizes are fine, but the large one should come first."}],hints:["Press &quot;Start again&quot;. Then cut the whole network in half.","Leave the first half as it is. Cut only the second half.","Cut the /24, click the second half and cut it, click the last part and cut it. The result is /25, /26, /27, /27."],learnHtml:"Real areas do not have the same size. So you cut only where you need small parts. This is how one /24 becomes a large network, a medium one, and two small ones.",answer:{steps:["Cut the /24, click the second half and cut it, click the last part and cut it.","The result is /25, /26, /27, /27."]},titleHtml:"Now cut it into one large network, one of half the size, and two small ones: /25, /26, /27, /27"},{id:"netaddr",title:"Practice: find the network address 3 times",type:"simulated_state",condition:"drill.net >= 3",see:{t:"The trick with the block size",id:"s-the-trick-with-the-block-size"},near:[],hints:["Open the tab <strong>Practice</strong>, and choose &quot;Network address&quot;.","/26 has 192, so blocks of 64. /27 has 224, so blocks of 32. /28 has 240, so blocks of 16.","Example: 10.0.0.150/27. Blocks of 32: 128, 160. 150 lies between them, so the answer is 10.0.0.128."],learnHtml:"Now without looking it up. 256 minus the last number of the mask is the block size. Find the block in which the address lies, and its beginning is the network.",answer:{steps:["Example: 10.0.0.150/27.","Blocks of 32: 128, 160. 150 lies between them, so the answer is 10.0.0.128."]},titleHtml:"Practice: find the network address 3 times"},{id:"bc",title:"Practice: find the broadcast address 2 times",type:"simulated_state",condition:"drill.bcast >= 2",see:{t:"The trick with the block size",id:"s-the-trick-with-the-block-size"},near:[],hints:["Choose &quot;Broadcast address&quot; in the tab Practice.","Network plus block size minus 1.","Example: 10.0.0.150/27 lies in the block from 128 to 159, so the broadcast is 10.0.0.159."],learnHtml:"The broadcast is the last address of the block, so it is one before the next block begins. If you know the network and the block size, you know the broadcast.",answer:{steps:["Example: 10.0.0.150/27 lies in the block from 128 to 159, so the broadcast is 10.0.0.159."]},titleHtml:"Practice: find the broadcast address 2 times"},{id:"large",title:"Practice: choose the right size 3 times (How large?)",type:"simulated_state",condition:"drill.need >= 3",see:{t:"Choose the right size",id:"s-choose-the-right-size"},near:[],hints:["Choose &quot;How large?&quot; in the tab Practice. You answer with a prefix such as /27.","126 fit into a /25, 62 into a /26, 30 into a /27, 14 into a /28, 6 into a /29, 2 into a /30.","Take the smallest one that is large enough. 30 devices fit into a /27, and 31 need a /26."],learnHtml:"Somebody says: we are 50 people. Now you choose the network. Add 2, go up to the next power of two, and count the bits that are left for the network.",answer:{steps:["Take the smallest one that is large enough. 30 devices fit into a /27, and 31 need a /26."]},titleHtml:"Practice: choose the right size 3 times (How large?)"},{id:"streak",title:"A bit of everything: 5 right answers in a row",type:"simulated_state",condition:"drill.best >= 5",see:{t:"The trick with the block size",id:"s-the-trick-with-the-block-size"},near:[{k:"if",cond:"drill.wrong && !drill.best >= 5",html:"Read the explanation below the wrong answer. It shows the block, step by step."}],hints:["Choose &quot;A bit of everything&quot; in the list.","Write the table of block sizes on paper: 128, 64, 32, 16, 8, 4.","Five right answers one after another. &quot;Best&quot; shows your longest row."],learnHtml:"Now everything mixed, as in real life. After a mistake, the row starts again, and the Bench explains the way. Take your time. Speed comes by itself.",answer:{steps:["Five right answers one after another. &quot;Best&quot; shows your longest row."]},titleHtml:"A bit of everything: 5 right answers in a row"},{id:"plan",title:"Make the plan for the new pier, in the tab Plan. The wishes are in `~/pier.txt`",type:"simulated_state",condition:"plan.ok",see:{t:"Plan different sizes",id:"s-plan-different-sizes"},near:[{k:"if",cond:"plan.fit == 3",html:"Three networks fit. Read what the Bench says about the last one."}],hints:["<code>cat ~/pier.txt</code> shows the wishes. 100 devices need a /25, 50 need a /26.","The office begins at 10.20.8.0. The warehouse begins where the office ends: 10.20.8.128.","Office <code>10.20.8.0/25</code>, warehouse <code>10.20.8.128/26</code>, gate <code>10.20.8.192/28</code>, line <code>10.20.8.208/30</code>"],learnHtml:"Now a real task. Four areas share 10.20.8.0/24. Sort them by size, and put one block behind the other. The Bench draws your plan, and tells you what does not fit.",answer:{steps:["Office <code>10.20.8.0/25</code>, warehouse <code>10.20.8.128/26</code>, gate <code>10.20.8.192/28</code>, line <code>10.20.8.208/30</code>"]},titleHtml:"Make the plan for the new pier, in the tab Plan. The wishes are in <code>~/pier.txt</code>"},{id:"free",title:"How many addresses of 10.20.8.0/24 are still free for later?",type:"answer_submitted",prompt:"Number",accept:["44"],see:{t:"Plan different sizes",id:"s-plan-different-sizes"},near:[{k:"ans",v:"212",html:"That is how many are used."},{k:"ans",v:"92",html:"Count whole blocks, not only the devices."}],hints:["The blocks have 128, 64, 16 and 4 addresses.","128 + 64 + 16 + 4 = 212","256 - 212 = <strong>44</strong>"],learnHtml:"Good plans leave room. Add the sizes of your four networks, and subtract them from the 256 addresses of the whole /24. The sentence below your plan shows it, too.",answer:{v:"44"},titleHtml:"How many addresses of 10.20.8.0/24 are still free for later?"},{id:"r0",title:"Give the router its address for the office on Gi0/0, and switch the interface on",type:"simulated_state",condition:"addr(r1, 10.20.8.1/25) && port(r1, eth0, on)",see:{t:"Bring it onto the router",id:"s-bring-it-onto-the-router"},near:[{k:"if",cond:"addr(r1, 10.20.8.1/25) && !port(r1, eth0, on)",html:"The address is there, but the interface is off. Type <code>no shutdown</code>."},{k:"if",cond:"tried(/ip address 10\\.20\\.8\\.0 /)",html:"10.20.8.0 is the network itself. The first address for a device is 10.20.8.1."}],hints:["Open the command line of <code>r1</code>. The way is <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/0</code>.","Then <code>ip address</code>, with the address and the mask. A new interface is switched off, so one more command is needed.","<code>ip address 10.20.8.1 255.255.255.128</code>, then <code>no shutdown</code>"],learnHtml:"The router stands in all networks at the same time. In each of them it gets the first address, as the rule of ops says. The mask of a /25 in the long form is 255.255.255.128.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] interface Gi0/0","[r1] ip address 10.20.8.1 255.255.255.128","[r1] no shutdown"]},titleHtml:"Give the router its address for the office on Gi0/0, and switch the interface on"},{id:"r12",title:"Set up Gi0/1 for the warehouse and Gi0/2 for the gate in the same way",type:"simulated_state",condition:"addr(r1, 10.20.8.129/26) && port(r1, eth1, on) && addr(r1, 10.20.8.193/28) && port(r1, eth2, on)",see:{t:"Bring it onto the router",id:"s-bring-it-onto-the-router"},near:[{k:"if",cond:"addr(r1, 10.20.8.129/26) && addr(r1, 10.20.8.193/28) && !port(r1, eth2, on)",html:"Gi0/2 is still off: <code>interface Gi0/2</code>, <code>no shutdown</code>."}],hints:["<code>interface Gi0/1</code> for the warehouse: the first address after 10.20.8.128, mask 255.255.255.192.","<code>interface Gi0/2</code> for the gate: the first address after 10.20.8.192, mask 255.255.255.240. Do not forget <code>no shutdown</code>.","Gi0/1: <code>ip address 10.20.8.129 255.255.255.192</code>. Gi0/2: <code>ip address 10.20.8.193 255.255.255.240</code>. After each one, <code>no shutdown</code>."],learnHtml:"The same for the other two. Be careful with the masks: the warehouse has a /26, and the gate a /28. If two networks overlap, the router tells you.",answer:{cmds:["[r1] interface Gi0/1","[r1] ip address 10.20.8.129 255.255.255.192","[r1] no shutdown","[r1] interface Gi0/2","[r1] ip address 10.20.8.193 255.255.255.240","[r1] no shutdown"]},titleHtml:"Set up Gi0/1 for the warehouse and Gi0/2 for the gate in the same way"},{id:"host",title:"Give `pc1` the last usable address of the office, and the router as its gateway",type:"simulated_state",condition:"addr(pc1, 10.20.8.126/25) && gw(pc1, 10.20.8.1)",see:{t:"The trick with the block size",id:"s-the-trick-with-the-block-size"},near:[{k:"if",cond:"addr(pc1, 10.20.8.127/25)",html:"That is the broadcast, the address for everybody. Take one less."},{k:"if",cond:"addr(pc1, 10.20.8.126/24)",html:"The size must be /25, as in your plan."}],hints:["The broadcast is 10.20.8.127.","So the address is 10.20.8.126/25. The gateway is the address of the router in the office.","<code>sudo ip addr add 10.20.8.126/25 dev eth0</code>, then <code>sudo ip route add default via 10.20.8.1</code>"],learnHtml:"Your own computer still has no address. In the office network 10.20.8.0/25, the block goes from 0 to 127. The last one is the broadcast, so the last usable address is one lower.",answer:{cmds:["sudo ip addr add 10.20.8.126/25 dev eth0","sudo ip route add default via 10.20.8.1"]},titleHtml:"Give <code>pc1</code> the last usable address of the office, and the router as its gateway"},{id:"proof",title:"Prove it: reach the warehouse (`10.20.8.140`) and the gate (`10.20.8.200`) from `pc1`",type:"simulated_state",condition:"pinged(pc1, 10.20.8.140) && pinged(pc1, 10.20.8.200)",see:{t:"Bring it onto the router",id:"s-bring-it-onto-the-router"},near:[],hints:["Ping both addresses from your own Terminal.","If one of them fails, ping the router first: <code>ping -c 1 10.20.8.1</code>.","<code>ping -c 1 10.20.8.140</code>, then <code>ping -c 1 10.20.8.200</code>"],learnHtml:"Three networks, one router, and a ping that crosses the borders. If it works, your plan was right on paper and in reality. Look at the TTL: it is one lower than usual, because one router was on the way.",answer:{cmds:["ping -c 1 10.20.8.140","ping -c 1 10.20.8.200"]},titleHtml:"Prove it: reach the warehouse (<code>10.20.8.140</code>) and the gate (<code>10.20.8.200</code>) from <code>pc1</code>"}],flags:[],quiz:[{id:"q1",prompt:"The mask ends with 224. How large are the blocks?",options:["16","32","224","64"],correct:1,explanation:"256 - 224 = 32. So the networks begin at 0, 32, 64, 96 and so on.",promptHtml:"The mask ends with 224. How large are the blocks?",optionsHtml:["16","32","224","64"],explHtml:"256 - 224 = 32. So the networks begin at 0, 32, 64, 96 and so on."},{id:"q2",prompt:"In which network is 10.0.0.100/27?",options:["10.0.0.96","10.0.0.0","10.0.0.64","10.0.0.100"],correct:0,explanation:"Blocks of 32: 0, 32, 64, 96, 128. 100 lies between 96 and 127.",promptHtml:"In which network is 10.0.0.100/27?",optionsHtml:["10.0.0.96","10.0.0.0","10.0.0.64","10.0.0.100"],explHtml:"Blocks of 32: 0, 32, 64, 96, 128. 100 lies between 96 and 127."},{id:"q3",prompt:"You need a network for 30 computers and a router. Which one is the smallest that works?",options:["/27","/28","/25","/26"],correct:3,explanation:"30 computers and the router are 31 devices. A /27 has room for only 30, so you need a /26.",promptHtml:"You need a network for 30 computers and a router. Which one is the smallest that works?",optionsHtml:["/27","/28","/25","/26"],explHtml:"30 computers and the router are 31 devices. A /27 has room for only 30, so you need a /26."},{id:"q4",prompt:"Why do you begin a plan with the largest network?",options:["Otherwise it may not fit at an allowed start address","The router accepts networks only in the order of their size","It is faster","It is more important than the others"],correct:0,explanation:"A network of 128 addresses can only begin at 0 or 128. If small ones are scattered there, no place is left.",promptHtml:"Why do you begin a plan with the largest network?",optionsHtml:["Otherwise it may not fit at an allowed start address","The router accepts networks only in the order of their size","It is faster","It is more important than the others"],explHtml:"A network of 128 addresses can only begin at 0 or 128. If small ones are scattered there, no place is left."},{id:"q5",prompt:"What is VLSM?",options:["Networks of different sizes inside one larger network","A Windows tool","A protocol with which routers tell each other about networks","A kind of VLAN"],correct:0,explanation:"Variable length subnet mask: every part gets the mask that it needs, and no addresses are wasted.",promptHtml:"What is VLSM?",optionsHtml:["Networks of different sizes inside one larger network","A Windows tool","A protocol with which routers tell each other about networks","A kind of VLAN"],explHtml:"Variable length subnet mask: every part gets the mask that it needs, and no addresses are wasted."}],groups:[{title:"Cut",checks:["four","third","uneven"]},{title:"Train",checks:["netaddr","bc","large","streak"]},{title:"Plan and build",checks:["plan","free","r0","r12","host","proof"]}],walk:`<ol>
<li>Cut networks: cut the /24 in half, then both halves</li>
<li>10.20.4.128</li>
<li>Start again: cut the /24, cut the second half, cut its second half</li>
<li>Practice, &quot;Network address&quot;, three times</li>
<li>&quot;Broadcast address&quot;, twice</li>
<li>&quot;How large?&quot;, three times</li>
<li>&quot;A bit of everything&quot;, five in a row</li>
<li>Office 10.20.8.0/25, warehouse 10.20.8.128/26, gate 10.20.8.192/28, line 10.20.8.208/30</li>
<li>256 - 128 - 64 - 16 - 4 = 44</li>
<li>On r1: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/0</code>, <code>ip address 10.20.8.1 255.255.255.128</code>, <code>no shutdown</code></li>
<li><code>interface Gi0/1</code>, <code>ip address 10.20.8.129 255.255.255.192</code>, <code>no shutdown</code>, <code>interface Gi0/2</code>, <code>ip address 10.20.8.193 255.255.255.240</code>, <code>no shutdown</code></li>
<li><code>sudo ip addr add 10.20.8.126/25 dev eth0</code>, <code>sudo ip route add default via 10.20.8.1</code></li>
<li><code>ping -c 1 10.20.8.140</code>, <code>ping -c 1 10.20.8.200</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to cut a network into parts</li>
<li>How to find network and broadcast in your head</li>
<li>How to plan networks of different sizes</li>
<li>How to set up the plan on a router</li>
</ul>
<h2 id="s-why-cut-a-network">Why cut a network?</h2>
<p>One large network for everybody is easy, and dangerous. Everybody hears all broadcasts, and an infected scale in the warehouse can talk to the computers of the accounting. <strong>Subnetting</strong> means: cut one network into smaller ones, one for each purpose, and put a router or firewall between them.</p>
<h2 id="s-every-cut-takes-one-bit">Every cut takes one bit</h2>
<p>A network has network bits and device bits. If you take one bit away from the devices and give it to the network, you get <strong>two</strong> networks, each half as large:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Bits taken</th>
<th>Networks</th>
<th>From a /24 you get</th>
<th>Devices in each</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>1</td>
<td>/24</td>
<td>254</td>
</tr>
<tr>
<td>1</td>
<td>2</td>
<td>/25</td>
<td>126</td>
</tr>
<tr>
<td>2</td>
<td>4</td>
<td>/26</td>
<td>62</td>
</tr>
<tr>
<td>3</td>
<td>8</td>
<td>/27</td>
<td>30</td>
</tr>
<tr>
<td>4</td>
<td>16</td>
<td>/28</td>
<td>14</td>
</tr>
<tr>
<td>5</td>
<td>32</td>
<td>/29</td>
<td>6</td>
</tr>
<tr>
<td>6</td>
<td>64</td>
<td>/30</td>
<td>2</td>
</tr>
</tbody></table></div>
<p>In the Subnet Bench, the tab <strong>Cut networks</strong> shows it as a bar. Click a part, and cut it in half, or join it with its other half.</p>
<h2 id="s-the-trick-with-the-block-size">The trick with the block size</h2>
<p>You do not need a calculator, and no binary numbers. Three steps:</p>
<ol>
<li>Take the number of the mask that is neither 255 nor 0. <strong>256 minus this number is the block size.</strong></li>
<li>The networks begin at multiples of the block size: 0, then once, twice, three times...</li>
<li>Find the block in which the address lies. Its beginning is the network address. The last address before the next block is the broadcast.</li>
</ol>
<p>Example: 10.20.4.77/26</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>Mask</td>
<td>255.255.255.<strong>192</strong></td>
</tr>
<tr>
<td>Block size</td>
<td>256 - 192 = <strong>64</strong></td>
</tr>
<tr>
<td>Networks begin at</td>
<td>0, <strong>64</strong>, 128, 192</td>
</tr>
<tr>
<td>77 lies in</td>
<td>64 to 127</td>
</tr>
<tr>
<td>Network</td>
<td>10.20.4.<strong>64</strong></td>
</tr>
<tr>
<td>First and last device</td>
<td>10.20.4.65 and 10.20.4.126</td>
</tr>
<tr>
<td>Broadcast</td>
<td>10.20.4.<strong>127</strong></td>
</tr>
</tbody></table></div>
<p>For prefixes smaller than /24, do the same in the third number. Example: 10.20.77.5/20 has the mask 255.255.<strong>240</strong>.0. The block size is 16, 77 lies between 64 and 79, so the network is 10.20.64.0 and the broadcast is 10.20.79.255.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Prefix</th>
<th>Last number of the mask</th>
<th>Block size</th>
</tr>
</thead>
<tbody><tr>
<td>/25</td>
<td>128</td>
<td>128</td>
</tr>
<tr>
<td>/26</td>
<td>192</td>
<td>64</td>
</tr>
<tr>
<td>/27</td>
<td>224</td>
<td>32</td>
</tr>
<tr>
<td>/28</td>
<td>240</td>
<td>16</td>
</tr>
<tr>
<td>/29</td>
<td>248</td>
<td>8</td>
</tr>
<tr>
<td>/30</td>
<td>252</td>
<td>4</td>
</tr>
</tbody></table></div>
<h2 id="s-choose-the-right-size">Choose the right size</h2>
<p>How large must a network be for 50 devices? Add 2 for the network address and the broadcast, and go up to the next power of two: 52, so 64. A block of 64 is a /26. Do not forget to count the <strong>router</strong>: it needs an address in every network, too. And leave some room to grow.</p>
<h2 id="s-plan-different-sizes">Plan different sizes</h2>
<p>Not every area needs the same. <strong>VLSM</strong> (variable length subnet mask) means: every network gets its own size. The order matters:</p>
<ol>
<li>Sort the wishes from <strong>large to small</strong>.</li>
<li>Give the largest one the first block.</li>
<li>Put the next one directly behind it, and so on.</li>
</ol>
<p>If you begin with the small ones, the large ones may not find an allowed start any more, because a network of 128 addresses can only begin at 0 or 128.</p>
<p>Example for 192.168.5.0/24 with 60, 25 and 10 devices:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Wish</th>
<th>Size</th>
<th>Network</th>
</tr>
</thead>
<tbody><tr>
<td>60 devices</td>
<td>/26 (64)</td>
<td>192.168.5.0/26</td>
</tr>
<tr>
<td>25 devices</td>
<td>/27 (32)</td>
<td>192.168.5.64/27</td>
</tr>
<tr>
<td>10 devices</td>
<td>/28 (16)</td>
<td>192.168.5.96/28</td>
</tr>
<tr>
<td>Free</td>
<td></td>
<td>192.168.5.112 to 192.168.5.255</td>
</tr>
</tbody></table></div>
<p><code>ipcalc 192.168.5.0/24 -s 60 25 10</code> does the same on Linux. Use it to check your plan.</p>
<h2 id="s-bring-it-onto-the-router">Bring it onto the router</h2>
<p>A router needs one interface and one address in every network. Usually it gets the first one. The command line works as on the switch: <code>enable</code>, <code>configure terminal</code>, then choose the interface. The mask is written in the long form.</p>
<pre><code>r1&gt; enable
r1# configure terminal
r1(config)# interface GigabitEthernet0/0
r1(config-if)# ip address 192.168.5.1 255.255.255.192
r1(config-if)# no shutdown
</code></pre>
<p><code>no shutdown</code> is important: the interfaces of a new router are switched off. <code>show ip interface brief</code> lists all of them, and <code>show ip route</code> shows the networks that the router knows. Networks that are directly connected appear by themselves, with a <strong>C</strong>.</p>
<p>If you see <code>Bad mask</code>, the address is the network address or the broadcast. If you see <code>overlaps with</code>, two of your networks use the same addresses.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4632" target="_blank" rel="noopener noreferrer">RFC 4632, CIDR address strategy</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc950" target="_blank" rel="noopener noreferrer">RFC 950, Internet Standard Subnetting Procedure</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"tightfit",title:"The perfect size",story:"A line between two routers needs two addresses. For 20 years, everybody used a /30 and wasted half of it: one for the network, one for the broadcast. In 2000, RFC 3021 allowed a /31, with nothing left over. It is the only network that is completely full.",clue:"Ask ipcalc about a network with 31 bits.",when:"typed(/^ipcalc .*\\/31\\b/)",clueHtml:"Ask ipcalc about a network with 31 bits."},{id:"ants",title:"An address for every grain of sand",story:"While you count single addresses, the next generation wastes them with a smile. One ordinary IPv6 network has room for 18 quintillion devices, and a home often gets 256 of these networks. Nobody will ever cut one of them to save addresses.",clue:"Get 25 practice questions right in one visit. You have earned a break.",when:"drill.right >= 25",clueHtml:"Get 25 practice questions right in one visit. You have earned a break."},{id:"dust",title:"Address dust",story:"How many /30 networks fit into the whole internet? About a billion. When addresses became rare, they were sold like land. In 2011, Microsoft paid 7.5 million dollars for 666,624 addresses of a bankrupt company: 11.25 dollars each.",clue:"Cut a network into dust: go on until you have at least 12 pieces.",when:"split.count >= 12",clueHtml:"Cut a network into dust: go on until you have at least 12 pieces."}]},{schema_version:1,id:"09-arp",title:"ARP, from IP to MAC",summary:"How does your computer find a neighbour? By asking everybody, and by believing the answer. Watch it work, then catch somebody who lies.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["arp","arp cache","arp spoofing","man in the middle","dynamic arp inspection"],objectives:["Explain how ARP finds a MAC address","Read the ARP cache on Linux and Windows","Recognise ARP spoofing","Protect a network against it"],standards:{mitre_attack:["T1557.002"],nist:["SP 800-53 SC-7"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","netlab","sw1","guide","pc2"],open:["terminal"],banner:!1,notify:{title:"Ticket 2418",body:"Paige: web pages open a little later than usual since this morning, only in our office. Before you look for the fault, make sure you know how ARP works when everything is fine.",icon:"report"},files:[{path:"/home/learner/inventory.txt",content:`Inventory of the office
Device   Address        MAC address         Port of sw1
r1       10.20.4.1      00:1b:21:77:00:01   Gi0/8
pc1      10.20.4.21     00:1b:21:3a:4f:10   Gi0/1
pc2      10.20.4.22     00:1b:21:3a:4f:22   Gi0/2
web01    10.20.4.20     00:50:56:0a:14:20   Gi0/3
guests   whatever       ?                   Gi0/6 (socket in the meeting room)
`,age:30}],net:{me:"pc1",title:"The office",about:"All devices of the office are in the same network, 10.20.4.0/24.",lock:!0,attacks:[{node:"guest1",a:"10.20.4.21",b:"10.20.4.1",after:"gateway"}],devices:{pc1:{type:"pc",at:[110,80],ip:"10.20.4.21/24",gw:"10.20.4.1",mac:"00:1b:21:3a:4f:10",info:"Your computer",hosts:{web01:"10.20.4.20",pc2:"10.20.4.22","www.example":"198.51.100.10"}},pc2:{type:"pc",at:[110,220],os:"windows",user:"paige",ip:"10.20.4.22/24",gw:"10.20.4.1",mac:"00:1b:21:3a:4f:22",info:"The computer of Paige",hosts:{web01:"10.20.4.20"}},web01:{type:"server",at:[290,330],ip:"10.20.4.20/24",gw:"10.20.4.1",mac:"00:50:56:0a:14:20",info:"The web server",services:{http:{body:`Harbourline intranet
`}}},guest1:{type:"laptop",at:[450,330],ip:"10.20.4.66/24",info:"Somebody in the meeting room",ifs:{eth0:{ip:"10.20.4.66/24",mac:"08:00:27:e4:77:5a"}}},sw1:{type:"switch",at:[290,150],bind:[["10.20.4.21","00:1b:21:3a:4f:10",1,1],["10.20.4.22","00:1b:21:3a:4f:22",2,1],["10.20.4.20","00:50:56:0a:14:20",3,1]]},r1:{type:"router",at:[460,150],ifs:{eth0:{ip:"10.20.4.1/24",mac:"00:1b:21:77:00:01"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},isp:{type:"internet",at:[630,150],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1:1","pc2 sw1:2","web01 sw1:3","guest1 sw1:6","r1:eth0 sw1:8",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"empty",title:"Delete everything that your computer knows about its neighbours",detail:"`sudo ip neigh flush all`",type:"simulated_state",condition:"neigh-flush",see:{t:"The ARP cache",id:"s-the-arp-cache"},near:[{k:"cmd",re:"^ip n\\w* flush",fl:"",html:"Only the administrator may delete the entries. Put <code>sudo</code> in front."}],hints:["The command for neighbours is <code>ip neigh</code>, and you want to flush them.","You want to flush all of them.","<code>sudo ip neigh flush all</code>. Then <code>ip n</code> shows nothing."],learnHtml:"Your computer remembers the neighbours that it has talked to. This list is the <strong>ARP cache</strong>. To watch how it is filled, begin with an empty one. The kernel does the work, so you need <code>sudo</code>.",answer:{cmds:["sudo ip neigh flush all"]},titleHtml:"Delete everything that your computer knows about its neighbours",detailHtml:"<code>sudo ip neigh flush all</code>"},{id:"ask",title:"Record in the Packet Viewer on `eth0`, ping `web01`, and open the first ARP packet",type:"simulated_state",condition:"frame.ARP && pinged(pc1, web01)",see:{t:"The missing piece",id:"s-the-missing-piece"},near:[{k:"if",cond:"pinged(pc1, web01) && pk.live && !frame.ARP",html:"The packets are recorded. Click a line with the protocol ARP. If there is none, empty the cache again, and ping once more."}],hints:["Open the Packet Viewer, and double-click <code>eth0</code>. Then send the ping from the Terminal.","<code>ping -c 1 web01</code>. In the list, look at the column Protocol.","Click the first line with <strong>ARP</strong>: Who has 10.20.4.20? Tell 10.20.4.21"],learnHtml:"You know the IP address of web01, but the network card needs a MAC address. So your computer asks everybody. The question and the answer come before the first ping.",answer:{cmds:["ping -c 1 web01"]},titleHtml:"Record in the Packet Viewer on <code>eth0</code>, ping <code>web01</code>, and open the first ARP packet"},{id:"everybody",title:"To which MAC address is the question sent?",type:"answer_submitted",prompt:"MAC address",accept:["ff:ff:ff:ff:ff:ff","ff-ff-ff-ff-ff-ff","broadcast","ffff.ffff.ffff"],see:{t:"The missing piece",id:"s-the-missing-piece"},near:[{k:"ans",v:"00:00:00:00:00:00",html:"That is the field Target MAC address, which is still empty. To which address does the Ethernet frame go?"}],hints:["Open the line &quot;Ethernet II&quot; of the question, or look at the column Destination.","The name of this address is Broadcast. Write it as a MAC address.","<strong>ff:ff:ff:ff:ff:ff</strong>"],learnHtml:"The sender does not know whom to ask. So the frame goes to a special address that every network card accepts. All 48 bits of it are 1.",answer:{v:"ff:ff:ff:ff:ff:ff"},titleHtml:"To which MAC address is the question sent?"},{id:"answer",title:"Which MAC address is in the answer of `web01`?",type:"answer_submitted",prompt:"MAC address",accept:["00:50:56:0a:14:20","00-50-56-0a-14-20"],see:{t:"The missing piece",id:"s-the-missing-piece"},near:[{k:"ans",v:"00:1b:21:3a:4f:10",html:"That is your own card. Take the sender of the answer."}],hints:["Look at the second ARP packet, or type <code>ip n</code>.","The Info column says: 10.20.4.20 is at ...","<strong>00:50:56:0a:14:20</strong>"],learnHtml:"Only the owner of the address answers, and only to the one who asked. The second ARP packet has everything that your computer needs. It writes it into the cache.",answer:{v:"00:50:56:0a:14:20"},titleHtml:"Which MAC address is in the answer of <code>web01</code>?"},{id:"windows",title:"Look at the same table on Windows: on `pc2`, ping `10.20.4.20`, then show the ARP cache",type:"simulated_state",condition:"arp-a && arp(pc2, 10.20.4.20, web01)",see:{t:"The ARP cache",id:"s-the-arp-cache"},near:[{k:"if",cond:"arp-a && noarp(pc2, 10.20.4.20)",html:"pc2 has not talked to web01 yet. Ping it first."}],hints:["In the window of <code>pc2</code>, first <code>ping -n 1 10.20.4.20</code>.","The command is <code>arp</code>, with the option that means &quot;all&quot;.","<code>ping -n 1 10.20.4.20</code>, then <code>arp -a</code>"],learnHtml:"Windows does the same, with another command. It calls learned entries <strong>dynamic</strong>. The table exists on every device that speaks IPv4, even on the printer.",answer:{cmds:["[pc2] ping -n 1 10.20.4.20","[pc2] arp -a"]},titleHtml:"Look at the same table on Windows: on <code>pc2</code>, ping <code>10.20.4.20</code>, then show the ARP cache"},{id:"gateway",title:"Now ping `www.example`, far away. For which address does your computer ask with ARP this time?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.1"],see:{t:"Only for neighbours",id:"s-only-for-neighbours"},near:[{k:"ans",v:"198.51.100.10",html:"This address never appears in an ARP question. Look at who is asked for."}],hints:["<code>ping -c 1 www.example</code>, then look at the ARP questions in the Packet Viewer, or at <code>ip n</code>.","It asks for the address that <code>ip r</code> shows after <code>default via</code>.","It asks for <strong>10.20.4.1</strong>, the default gateway."],learnHtml:'<a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a> is far away, in another network. Your computer does not even try to find its MAC address, because ARP does not pass a router. It needs somebody who takes the packet out.',answer:{v:"10.20.4.1"},titleHtml:"Now ping <code>www.example</code>, far away. For which address does your computer ask with ARP this time?"},{id:"odd",title:"Something has changed since a moment ago. Look at `ip n`: which MAC address does `10.20.4.1` have now?",type:"answer_submitted",prompt:"MAC address",accept:["08:00:27:e4:77:5a","08-00-27-e4-77-5a","0800.27e4.775a"],see:{t:"How you notice it",id:"s-how-you-notice-it"},near:[{k:"if",cond:"noarp(pc1, 10.20.4.1)",html:"Your cache has no entry for the gateway at the moment. <code>ping -c 1 www.example</code> fills it. Look again two seconds later."},{k:"ans",v:"00:1b:21:77:00:01",html:"That is the right one from the inventory. What does your own cache say at the moment?"}],hints:["Type <code>ip n</code>, and look at the line of 10.20.4.1.","Compare it with <code>cat ~/inventory.txt</code>.","It is now <strong>08:00:27:e4:77:5a</strong>. The router really has 00:1b:21:77:00:01."],learnHtml:"Paige was right, something is wrong. Look at your cache again, and compare it with what you saw a minute ago. The gateway has a new MAC address, although nobody has changed the router.",answer:{v:"08:00:27:e4:77:5a"},titleHtml:"Something has changed since a moment ago. Look at <code>ip n</code>: which MAC address does <code>10.20.4.1</code> have now?"},{id:"port",title:"That is not the router. Behind which port of `sw1` is this MAC address?",type:"answer_submitted",prompt:"Port",accept:["gi0/6","g0/6","gigabitethernet0/6","0/6","gi 0/6"],see:{t:"Find the device",id:"s-find-the-device"},near:[{k:"ans",v:"gi0/8",html:"That is the real router, 001b.2177.0001."},{k:"ans",v:"gi0/1",html:"That is your own computer."}],hints:["Ask the switch for its MAC address table.","On sw1: <code>enable</code>, <code>show mac address-table</code>. The switch writes 0800.27e4.775a.","It is behind <strong>Gi0/6</strong>, the socket in the meeting room."],learnHtml:"A MAC address is not a place. But the switch knows behind which port it has seen the address, and the inventory says where this cable goes.",answer:{v:"gi0/6"},titleHtml:"That is not the router. Behind which port of <code>sw1</code> is this MAC address?"},{id:"middle",title:"Get `http://www.example/` with curl. The page arrives, so nobody notices. But who reads it on the way? Look at it in the Network Lab, in What happens",type:"simulated_state",condition:"typed(/^curl .*www\\.example/) && caught(guest1) && lab.tab == story",see:{t:"The lie: ARP spoofing",id:"s-the-lie-arp-spoofing"},near:[{k:"if",cond:"typed(/^curl .*www\\.example/) && !caught(guest1)",html:"This time your packets went the right way, because the lie comes only every two seconds. Type the same curl once more."},{k:"if",cond:"caught(guest1) && typed(/^curl .*www\\.example/)",html:"The packets went through <code>guest1</code>. Now open the tab What happens in the Network Lab, and see it for yourself."}],hints:["<code>curl http://www.example/</code> in the Terminal.","Then open the Network Lab, and there the tab <strong>What happens</strong> on the right.","After the curl, look for lines of <code>guest1</code>: &quot;I read it, and send it on, so nobody notices.&quot;"],learnHtml:"The laptop has told your computer &quot;I am the router&quot;, and the router &quot;I am pc1&quot;. All packets between you and the internet pass through it. It sends them on, so everything seems to work. HTTP is not encrypted, so it can read every word.",answer:{cmds:["curl http://www.example/"]},titleHtml:"Get <code>http://www.example/</code> with curl. The page arrives, so nobody notices. But who reads it on the way? Look at it in the Network Lab, in What happens"},{id:"static",title:"Protect your own computer first: write down the right MAC address of `10.20.4.1`, fixed",detail:"The right one is in `~/inventory.txt`",type:"simulated_state",condition:"arp(pc1, 10.20.4.1, r1) && arp(pc1, 10.20.4.1, fixed)",see:{t:"Protection",id:"s-protection"},near:[{k:"cmd",re:"^sudo ip n\\w* add",fl:"",html:"The entry exists already, so <code>add</code> does not work. Use <code>replace</code>."},{k:"if",cond:"arp(pc1, 10.20.4.1, fixed) && !arp(pc1, 10.20.4.1, r1)",html:"The entry is fixed now, but with the wrong MAC address! Take the one from the inventory."},{k:"if",cond:"neigh-flush && !arp(pc1, 10.20.4.1, fixed) && arp(pc1, 10.20.4.1, guest1)",html:"Deleting the entry does not help. The next lie comes within two seconds. Write a fixed entry."}],hints:["The command is <code>sudo ip neigh replace</code>, with the address, <code>lladdr</code> and the MAC address, and the card.","The router r1 has 00:1b:21:77:00:01.","<code>sudo ip neigh replace 10.20.4.1 lladdr 00:1b:21:77:00:01 dev eth0</code>"],learnHtml:"First help yourself. An entry that you write by hand is fixed: your computer ignores all messages that say something else. The right MAC address is in the inventory.",answer:{cmds:["sudo ip neigh replace 10.20.4.1 lladdr 00:1b:21:77:00:01 dev eth0"]},titleHtml:"Protect your own computer first: write down the right MAC address of <code>10.20.4.1</code>, fixed",detailHtml:"The right one is in <code>~/inventory.txt</code>"},{id:"trust",title:"Now protect everybody. On `sw1`, trust the port of the router, Gi0/8, for ARP",type:"simulated_state",condition:"trusted(sw1, 8)",see:{t:"Dynamic ARP inspection",id:"s-dynamic-arp-inspection"},near:[{k:"if",cond:"trusted(sw1, 6)",html:"You have trusted the port of the attacker! Take it back: <code>interface Gi0/6</code>, <code>no ip arp inspection trust</code>."}],hints:["On sw1, go into the configuration, and there into the interface Gi0/8.","The command begins with <code>ip arp inspection</code>. Try <code>ip arp inspection ?</code>.","<code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/8</code>, <code>ip arp inspection trust</code>"],learnHtml:"You cannot write fixed entries on every computer. The switch sees all ARP messages, so it is the right place. It has a list of who belongs where. The router is not in this list, so tell the switch first that it may trust this port.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] interface Gi0/8","[sw1] ip arp inspection trust"]},titleHtml:"Now protect everybody. On <code>sw1</code>, trust the port of the router, Gi0/8, for ARP"},{id:"inspect",title:"Switch on ARP inspection for VLAN 1, and see the lies being dropped",type:"simulated_state",condition:"dai(sw1) && trusted(sw1, 8) && dropped(sw1, dai)",see:{t:"Dynamic ARP inspection",id:"s-dynamic-arp-inspection"},near:[{k:"if",cond:"dai(sw1) && !trusted(sw1, 8)",html:"Careful! The router is not in the list, and its port is not trusted. Now nobody finds the gateway. <code>interface Gi0/8</code>, <code>ip arp inspection trust</code>."}],hints:["It is a setting of the whole switch, not of one interface. <code>exit</code> goes one step back.","You name the virtual network. Here there is only VLAN 1.","<code>exit</code>, then <code>ip arp inspection vlan 1</code>. After <code>end</code>, <code>show ip arp inspection</code> counts the dropped messages."],learnHtml:"Now switch the inspection on. From this moment, the switch compares every ARP message with its list, and throws away what does not fit. Every two seconds, a lie from Gi0/6 is dropped.",answer:{cmds:["[sw1] exit","[sw1] ip arp inspection vlan 1"]},titleHtml:"Switch on ARP inspection for VLAN 1, and see the lies being dropped"},{id:"gone",title:"Switch off the port of the attacker",type:"simulated_state",condition:"port(sw1, 6, off)",see:{t:"Find the device",id:"s-find-the-device"},near:[{k:"if",cond:"port(sw1, 8, off)",html:"That was the port of the router! <code>interface Gi0/8</code>, <code>no shutdown</code>."}],hints:["The port is Gi0/6.","<code>interface Gi0/6</code>, and then the same command as in the lab about switches.","<code>interface Gi0/6</code>, <code>shutdown</code>"],learnHtml:"The lies do no harm any more, but the laptop is still connected. Switch its port off, and then go to the meeting room together with somebody from security. The laptop itself is evidence: do not touch it.",answer:{cmds:["[sw1] interface Gi0/6","[sw1] shutdown"]},titleHtml:"Switch off the port of the attacker"}],flags:[],quiz:[{id:"q1",prompt:"What does ARP find out?",options:["The name of a computer","The MAC address for an IP address in the same network","The best way to an IP address in a network far away","The IP address of a website"],correct:1,explanation:"Names are the job of DNS, and ways the job of routing. ARP works only between neighbours.",promptHtml:"What does ARP find out?",optionsHtml:["The name of a computer","The MAC address for an IP address in the same network","The best way to an IP address in a network far away","The IP address of a website"],explHtml:"Names are the job of DNS, and ways the job of routing. ARP works only between neighbours."},{id:"q2",prompt:"Why is ARP so easy to deceive?",options:["The passwords are too short","The answers are encrypted with a short password","It works only at night","Nobody checks if an answer is true"],correct:3,explanation:"ARP comes from 1982, when everybody in a network knew each other. It has no proof of any kind.",promptHtml:"Why is ARP so easy to deceive?",optionsHtml:["The passwords are too short","The answers are encrypted with a short password","It works only at night","Nobody checks if an answer is true"],explHtml:"ARP comes from 1982, when everybody in a network knew each other. It has no proof of any kind."},{id:"q3",prompt:"`ip n` shows the same MAC address for the gateway and for another computer. What do you think of first?",options:["ARP spoofing: somebody pretends to be the gateway","A new network card","A full disk","That is always so"],correct:0,explanation:"There are harmless reasons, but this is the classic sign. Compare the MAC address with your inventory.",promptHtml:"<code>ip n</code> shows the same MAC address for the gateway and for another computer. What do you think of first?",optionsHtml:["ARP spoofing: somebody pretends to be the gateway","A new network card","A full disk","That is always so"],explHtml:"There are harmless reasons, but this is the classic sign. Compare the MAC address with your inventory."},{id:"q4",prompt:"What protects you against somebody in the middle who reads along?",options:["A hidden Wi-Fi name and a longer cable","Encryption, for example HTTPS and SSH","A second network card","A new IP address"],correct:1,explanation:"Then he can still pass the packets on, but he sees only noise. And the certificate shows that you talk to the right server.",promptHtml:"What protects you against somebody in the middle who reads along?",optionsHtml:["A hidden Wi-Fi name and a longer cable","Encryption, for example HTTPS and SSH","A second network card","A new IP address"],explHtml:"Then he can still pass the packets on, but he sees only noise. And the certificate shows that you talk to the right server."},{id:"q5",prompt:"You ping a server on another continent. Whose MAC address does your computer need?",options:["None","The one of the server at the other end","The one of the default gateway","The one of the DNS server"],correct:2,explanation:"MAC addresses count only on your own cable. The next stop is the router.",promptHtml:"You ping a server on another continent. Whose MAC address does your computer need?",optionsHtml:["None","The one of the server at the other end","The one of the default gateway","The one of the DNS server"],explHtml:"MAC addresses count only on your own cable. The next stop is the router."}],groups:[{title:"When all is well",checks:["empty","ask","everybody","answer","windows","gateway"]},{title:"Somebody lies",checks:["odd","port","middle"]},{title:"Stop it",checks:["static","trust","inspect","gone"]}],walk:`<ol>
<li><code>sudo ip neigh flush all</code></li>
<li>Packet Viewer, <code>eth0</code>, then <code>ping -c 1 web01</code>, click the first line with ARP</li>
<li>ff:ff:ff:ff:ff:ff</li>
<li>00:50:56:0a:14:20</li>
<li>On pc2: <code>ping -n 1 10.20.4.20</code>, <code>arp -a</code></li>
<li><code>ping -c 1 www.example</code>: it asks for 10.20.4.1</li>
<li><code>ip n</code>: 08:00:27:e4:77:5a</li>
<li>On sw1: <code>show mac address-table</code>: Gi0/6</li>
<li><code>curl http://www.example/</code>, then Network Lab, What happens: guest1 reads it and sends it on</li>
<li><code>sudo ip neigh replace 10.20.4.1 lladdr 00:1b:21:77:00:01 dev eth0</code></li>
<li>On sw1: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/8</code>, <code>ip arp inspection trust</code></li>
<li><code>exit</code>, <code>ip arp inspection vlan 1</code></li>
<li><code>interface Gi0/6</code>, <code>shutdown</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a computer finds the MAC address of a neighbour</li>
<li>How to read the ARP cache</li>
<li>How an attacker uses ARP to get between two computers</li>
<li>What you can do against it</li>
</ul>
<h2 id="s-the-missing-piece">The missing piece</h2>
<p>Your program knows an IP address. The network card needs a MAC address for the frame. Something has to connect the two: the <strong>Address Resolution Protocol</strong>, ARP.</p>
<p>It works like a question in a room full of people:</p>
<ol>
<li>&quot;Who has 10.20.4.20? Tell 10.20.4.21.&quot; The question goes to everybody, to the MAC address <code>ff:ff:ff:ff:ff:ff</code>.</li>
<li>Everybody hears it. All except one stay silent.</li>
<li>10.20.4.20 answers, directly: &quot;10.20.4.20 is at 00:50:56:0a:14:20.&quot;</li>
<li>Your computer writes the answer into its <strong>ARP cache</strong>, and sends the packet.</li>
</ol>
<p>If nobody answers after three questions, you see <code>Destination Host Unreachable</code>.</p>
<h3 id="s-only-for-neighbours">Only for neighbours</h3>
<p>ARP does not pass routers. If the receiver is in another network, your computer does not ask for him at all. It asks for the MAC address of the <strong>default gateway</strong>, and sends the packet there. So in the cache you will find neighbours and the router, but never a server on the internet.</p>
<h2 id="s-the-arp-cache">The ARP cache</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>System</th>
<th>Show</th>
<th>Delete</th>
</tr>
</thead>
<tbody><tr>
<td>Linux</td>
<td><code>ip neigh</code>, short <code>ip n</code></td>
<td><code>sudo ip neigh flush all</code></td>
</tr>
<tr>
<td>Linux, older</td>
<td><code>arp -n</code></td>
<td><code>sudo arp -d ADDRESS</code></td>
</tr>
<tr>
<td>Windows</td>
<td><code>arp -a</code></td>
<td><code>arp -d *</code></td>
</tr>
<tr>
<td>Router</td>
<td><code>show ip arp</code></td>
<td><code>clear arp-cache</code></td>
</tr>
</tbody></table></div>
<p>Linux adds a state to each line:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>REACHABLE</code></td>
<td>Confirmed a moment ago</td>
</tr>
<tr>
<td><code>STALE</code></td>
<td>Older. It is used, but checked again</td>
</tr>
<tr>
<td><code>INCOMPLETE</code></td>
<td>Asked, no answer yet</td>
</tr>
<tr>
<td><code>FAILED</code></td>
<td>Nobody answered</td>
</tr>
<tr>
<td><code>PERMANENT</code></td>
<td>Written by hand. It never changes</td>
</tr>
</tbody></table></div>
<p>Entries disappear after a while, because devices and cards change. Windows calls learned entries <code>dynamic</code> and fixed ones <code>static</code>.</p>
<h3 id="s-in-the-packet-viewer">In the Packet Viewer</h3>
<p>The display filter is <code>arp</code>. In a question, the field <strong>Target MAC address</strong> is all zeros: this is what the sender wants to know. A computer may also announce its address without being asked (<strong>gratuitous ARP</strong>), for example after a change.</p>
<h2 id="s-the-lie-arp-spoofing">The lie: ARP spoofing</h2>
<p>ARP is from 1982. Nobody checks if an answer is true. Nobody even checks if there was a question. If a message says &quot;10.20.4.1 is at 08:00:27:e4:77:5a&quot;, most computers write it down.</p>
<p>An attacker in the same network uses that. He tells your computer: &quot;I am the router.&quot; And he tells the router: &quot;I am your computer.&quot; From now on, all packets between the two go through his machine. He passes them on, so everything still works. This position is called <strong>man in the middle</strong> (or adversary in the middle), and the trick is <strong>ARP spoofing</strong> or ARP poisoning. He can read everything that is not encrypted, change it, or stop it.</p>
<p>It works only inside one network. An attacker on the other side of the world cannot do it.</p>
<h3 id="s-how-you-notice-it">How you notice it</h3>
<ul>
<li>The MAC address of the gateway is not the one in your inventory</li>
<li>Two IP addresses have the same MAC address</li>
<li>In a capture, there are many ARP answers without questions. The Packet Viewer warns: <code>duplicate use of 10.20.4.1 detected!</code></li>
<li>The entry changes back and forth</li>
</ul>
<p>Keep an inventory: which address, which MAC address, which port. Without it, you cannot tell right from wrong.</p>
<h3 id="s-find-the-device">Find the device</h3>
<p>The switch knows behind which port a MAC address is: <code>show mac address-table</code>. Then follow the cable.</p>
<h2 id="s-protection">Protection</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Measure</th>
<th>Where</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Encryption: HTTPS, SSH, VPN</td>
<td>Everywhere</td>
<td>The most important one. The attacker sees only noise</td>
</tr>
<tr>
<td>A fixed ARP entry</td>
<td>One computer</td>
<td>A few important machines. Nobody does it for 200 laptops</td>
</tr>
<tr>
<td><strong>Dynamic ARP inspection</strong> (DAI)</td>
<td>The switch</td>
<td>Everybody in the network</td>
</tr>
<tr>
<td>Small networks (VLANs)</td>
<td>The switch</td>
<td>Guests cannot reach the office at all</td>
</tr>
</tbody></table></div>
<p>A fixed entry on Linux:</p>
<pre><code>sudo ip neigh replace 10.20.4.1 lladdr 00:1b:21:77:00:01 dev eth0
</code></pre>
<h3 id="s-dynamic-arp-inspection">Dynamic ARP inspection</h3>
<p>The switch keeps a list: which IP address belongs to which MAC address on which port. Usually it learns this list by watching DHCP (<strong>DHCP snooping</strong>). You can also write it by hand. With DAI, the switch compares every ARP message on normal ports with this list, and drops what does not fit.</p>
<p>Ports to other switches and to the router are <strong>trusted</strong>: the switch does not check them.</p>
<pre><code>sw1(config)# interface Gi0/8
sw1(config-if)# ip arp inspection trust
sw1(config-if)# exit
sw1(config)# ip arp inspection vlan 1
sw1# show ip arp inspection
</code></pre>
<p>First trust the router port, then switch it on. In the other order you cut off the router, because it is not in the list. <code>show ip source binding</code> prints the list.</p>
<h2 id="s-allowed-or-not">Allowed or not?</h2>
<p>Do not try ARP spoofing in a network that is not yours. It redirects the traffic of other people, and that is a crime in most countries. In this lab, a simulated laptop does it, and you are the one who finds it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc826" target="_blank" rel="noopener noreferrer">RFC 826, An Ethernet Address Resolution Protocol</a></li>
<li><a href="https://attack.mitre.org/techniques/T1557/002/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1557.002, ARP Cache Poisoning</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ip-neighbour.8.html" target="_blank" rel="noopener noreferrer">ip-neighbour(8) manual page</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"gratuitous",title:"Nobody asked you",story:"A computer that announces its own address without a question sends a gratuitous ARP. The word means free of charge, and also uncalled for. It is useful all the same: when a server fails, its replacement shouts, that address is mine now.",clue:"Ask with arping who has your own address. Nobody should answer.",when:"typed(/^sudo arping .*10\\.20\\.4\\.21/) || tried(/^sudo arping .*10\\.20\\.4\\.21/)",clueHtml:"Ask with arping who has your own address. Nobody should answer."},{id:"firesheep",title:"The sheep in the cafe",story:"In 2010, a small browser add-on called Firesheep showed in a list who in the same cafe was logged in on Facebook or Twitter. One click, and you were that person. The outcry helped: soon after, large websites switched to HTTPS for everything.",clue:"Look for the page of www.example with https instead of http.",when:"tried(/^curl .*https:\\/\\/www\\.example/)",link:["Firesheep","https://en.wikipedia.org/wiki/Firesheep"],clueHtml:'Look for the page of <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a> with https instead of http.'},{id:"jungle",title:"RFC 826",story:"David Plummer described ARP in 1982 on ten pages. In the introduction he writes that the world is a jungle in general, and the networking game contributes many animals. Forty years later, nearly every device in every office still uses it.",clue:"Somebody should look up the manual of the old command, arp.",when:"man(arp)",clueHtml:"Somebody should look up the manual of the old command, arp."}]},{schema_version:1,id:"10-routers",title:"Routers and the way between networks",summary:"Two sites, two routers, and no way between them. Set up interfaces, write routes in both directions, and follow a packet from hop to hop.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["routing","default gateway","static route","routing table","longest prefix match"],objectives:["Read a routing table on Linux and on a router","Set up the interfaces of a router","Write static routes and a default route","Explain why the way back matters"],standards:{nist:["SP 800-53 SC-7","NICE K0221"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["netlab","terminal","r1","r2","guide","yard1"],open:["netlab"],banner:!1,notify:{title:"The yard gets connected",body:"ops: the line from the office to the yard is in, and the new router r2 hangs on the wall. It has no settings yet. Please bring both sites together.",icon:"netrt"},files:[{path:"/home/learner/routes.txt",content:`Plan for the yard
=================
Office            10.20.4.0/24   router r1, 10.20.4.1
Line r1 to r2     10.20.0.0/30   r1 = 10.20.0.1   r2 = 10.20.0.2
Yard              10.20.7.0/24   router r2, 10.20.7.1

r2: Gi0/0 = line, Gi0/1 = yard
`,age:0}],net:{me:"pc1",title:"Office and yard",about:"Two networks with a line between the two routers.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",info:"Your computer in the office",hosts:{yard1:"10.20.7.30"}},web01:{type:"server",at:[90,240],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server",services:{http:{body:`Harbourline intranet
`}}},sw1:{type:"switch",at:[230,150]},r1:{type:"router",at:[380,150],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.0.1/30"},eth2:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth2",info:"The router of the office"},isp:{type:"internet",at:[380,20],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}},r2:{type:"router",at:[540,270],ifs:{eth0:{up:!1},eth1:{up:!1},eth2:{up:!1}},info:"The new router of the yard"},sw2:{type:"switch",at:[670,330]},yard1:{type:"pc",at:[610,440],ip:"10.20.7.30/24",gw:"10.20.7.1",info:"The computer in the yard",hosts:{web01:"10.20.4.20"}},scale1:{type:"camera",at:[760,440],ip:"10.20.7.40/24",gw:"10.20.7.1",info:"The camera at the weighbridge"}},cables:["pc1 sw1","web01 sw1","sw1:8 r1:eth0",["r1:eth2","isp:eth0",{cat:"fibre",len:900}],["r1:eth1","r2:eth0",{cat:"fibre",len:700}],"r2:eth1 sw2:8","yard1 sw2","scale1 sw2"],notes:[{at:[20,40],w:420,h:260,text:"Office 10.20.4.0/24",tone:0},{at:[480,215],w:350,h:290,text:"Yard 10.20.7.0/24",tone:1}]}},checks:[{id:"noway",title:"Ping `198.51.100.10` from `pc1`. What does your computer say?",type:"answer_submitted",prompt:"The message",accept:["network is unreachable","ping: connect: network is unreachable","connect: network is unreachable","unreachable"],see:{t:"A switch connects devices, a router connects networks",id:"s-a-switch-connects-devices-a-router-connects-networks"},near:[{k:"ans",v:"destination host unreachable",html:"That would mean that it tried and nobody answered. Read the message again."}],hints:["Type <code>ping -c 1 198.51.100.10</code>.","The message stands after &quot;ping: connect:&quot;.","<strong>Network is unreachable</strong>"],learnHtml:"Your computer has an address, but nobody told it who leads out of the office. Read the message carefully. It comes at once, because your computer has not sent anything. It does not know where to send it.",answer:{v:"network is unreachable"},titleHtml:"Ping <code>198.51.100.10</code> from <code>pc1</code>. What does your computer say?"},{id:"gate",title:"Give `pc1` its default gateway",type:"simulated_state",condition:"gw(pc1, 10.20.4.1)",see:{t:"A switch connects devices, a router connects networks",id:"s-a-switch-connects-devices-a-router-connects-networks"},near:[{k:"if",cond:"route-bad",html:"This address is not your neighbour, so your computer cannot reach it. Take the one that begins with 10.20.4."},{k:"prog",name:"ip"}],hints:["The command is <code>sudo ip route add default via</code> and an address.","Click <code>r1</code> in the Network Lab. It has three addresses. Only one of them is in your network 10.20.4.0/24.","<code>sudo ip route add default via 10.20.4.1</code>"],learnHtml:"The door out of the office is the router <code>r1</code>. Its address in your network is 10.20.4.1. Now add it as the <strong>default</strong> route, for everything that is not in your own network.",answer:{cmds:["sudo ip route add default via 10.20.4.1"]},titleHtml:"Give <code>pc1</code> its default gateway"},{id:"connected",title:"Open `r1` and show its routing table. How many networks are directly connected (**C**)?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"The routing table of a router",id:"s-the-routing-table-of-a-router"},near:[{k:"ans",v:"4",html:"The lines with L are not networks, but the addresses of the router itself. Count only C."},{k:"ans",v:"3",html:"The line to r2 is not up yet, so it is not in the table. Count the lines that begin with C."},{k:"ans",v:"5",html:"You have counted every line. Count only those that begin with C."}],hints:["Open the command line of <code>r1</code>, and type <code>show ip route</code>.","Count only the lines that begin with C. The lines with L are the addresses of the router itself.","10.20.4.0/24 and 203.0.113.0/30. That makes <strong>2</strong>. The line to r2 (10.20.0.0/30) is missing, because the other end is still switched off."],learnHtml:"A router makes the same decision as your computer, only with more lines. Networks in which it stands itself are marked with <strong>C</strong>. They appear without any work, as soon as the interface has an address.",answer:{v:"2"},titleHtml:"Open <code>r1</code> and show its routing table. How many networks are directly connected (<strong>C</strong>)?"},{id:"last",title:"To which address does `r1` send everything that it does not know?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.1"],see:{t:"The routing table of a router",id:"s-the-routing-table-of-a-router"},near:[{k:"ans",v:"0.0.0.0",html:"That is the target: everything. Where does the packet go? Look after <code>via</code>."}],hints:["Look at the line with <code>S*</code>.","The address stands after <code>via</code>.","<strong>203.0.113.1</strong>, the router of the provider."],learnHtml:"No router knows all networks of the world. For everything else, there is the default route. It is marked with a star, and it is also called the gateway of last resort.",answer:{v:"203.0.113.1"},titleHtml:"To which address does <code>r1</code> send everything that it does not know?"},{id:"line",title:"Set up `r2`: Gi0/0 gets the address `10.20.0.2/30`, and is switched on",type:"simulated_state",condition:"addr(r2, 10.20.0.2/30) && port(r2, eth0, on)",see:{t:"Set up a router",id:"s-set-up-a-router"},near:[{k:"if",cond:"addr(r2, 10.20.0.2/30) && !port(r2, eth0, on)",html:"The address is right, but the interface is still off: <code>no shutdown</code>."},{k:"if",cond:"addr(r2, 10.20.0.1/30)",html:"That is the address of r1. Two devices with the same address will not talk to each other. r2 is 10.20.0.2."}],hints:["On r2: <code>enable</code>, <code>configure terminal</code>, then choose <code>interface Gi0/0</code>.","<code>ip address</code> needs the address and the mask in the long form. Then switch the interface on.","<code>ip address 10.20.0.2 255.255.255.252</code>, then <code>no shutdown</code>"],learnHtml:"The interfaces of a new router have no address, and they are switched off. The first one leads to r1. The plan is in <code>~/routes.txt</code>. The network is a /30, because only two routers live there. In the long form this is 255.255.255.252.",answer:{cmds:["[r2] enable","[r2] configure terminal","[r2] interface Gi0/0","[r2] ip address 10.20.0.2 255.255.255.252","[r2] no shutdown"]},titleHtml:"Set up <code>r2</code>: Gi0/0 gets the address <code>10.20.0.2/30</code>, and is switched on"},{id:"yard",title:"Then Gi0/1 for the yard: `10.20.7.1/24`, switched on",type:"simulated_state",condition:"addr(r2, 10.20.7.1/24) && port(r2, eth1, on)",see:{t:"Set up a router",id:"s-set-up-a-router"},near:[{k:"if",cond:"addr(r2, 10.20.7.1/24) && !port(r2, eth1, on)",html:"Switch it on: <code>no shutdown</code>."}],hints:["<code>interface Gi0/1</code>, and then the same two commands.","A /24 is 255.255.255.0.","<code>interface Gi0/1</code>, <code>ip address 10.20.7.1 255.255.255.0</code>, <code>no shutdown</code>"],learnHtml:"The second interface stands in the yard. The computers there already use 10.20.7.1 as their gateway, but until now nobody has answered.",answer:{cmds:["[r2] interface Gi0/1","[r2] ip address 10.20.7.1 255.255.255.0","[r2] no shutdown"]},titleHtml:"Then Gi0/1 for the yard: <code>10.20.7.1/24</code>, switched on"},{id:"hello",title:"Do the two routers see each other? Ping `10.20.0.2` from `r1`",type:"simulated_state",condition:"pinged(r1, 10.20.0.2)",see:{t:"Set up a router",id:"s-set-up-a-router"},near:[{k:"if",cond:"pinged(r2, 10.20.0.1)",html:"That was from r2. It works, too, but please do it from r1 as well."}],hints:["In the window of <code>r1</code>, not of r2.","<code>ping 10.20.0.2</code>","On r1: <code>ping 10.20.0.2</code> shows <code>!!!!!</code>."],learnHtml:"Test each step before you go on. If the two routers do not see each other, no route in the world will help. A router can ping, too. Each exclamation mark is one answer.",answer:{cmds:["[r1] ping 10.20.0.2"]},titleHtml:"Do the two routers see each other? Ping <code>10.20.0.2</code> from <code>r1</code>"},{id:"lost",title:"Ping `yard1` from `pc1`. No answer. To which address does `r1` send the packet?",detail:"`traceroute -n 10.20.7.30`",type:"answer_submitted",prompt:"Address of the second hop",accept:["203.0.113.1"],see:{t:"The routing table of a router",id:"s-the-routing-table-of-a-router"},near:[{k:"ans",v:"10.20.4.1",html:"That is the first hop, r1 itself. What does r1 do with it?"},{k:"ans",v:"10.20.0.2",html:"That would be right, but r1 does not know it yet. What does traceroute show?"}],hints:["<code>traceroute -n 10.20.7.30</code> shows the way. Stop it with Ctrl+C when you have seen enough.","Look at the line with the number 2.","r1 sends it to <strong>203.0.113.1</strong>, out to the internet. There, nobody knows your private network."],learnHtml:"Both routers work, and still yard1 does not answer. Follow the packet. r1 does not know the network 10.20.7.0/24. So which line of its table fits? Only the last one, for everything else.",answer:{v:"203.0.113.1"},titleHtml:"Ping <code>yard1</code> from <code>pc1</code>. No answer. To which address does <code>r1</code> send the packet?",detailHtml:"<code>traceroute -n 10.20.7.30</code>"},{id:"there",title:"Tell `r1` the way to the yard",type:"simulated_state",condition:"route(r1, 10.20.7.0/24, 10.20.0.2)",see:{t:"Static routes",id:"s-static-routes"},near:[{k:"if",cond:"route(r1, 10.20.7.0/24, 10.20.7.1)",html:"The next hop has to be a neighbour of r1. That is 10.20.0.2, the other end of the line."}],hints:["On r1: <code>enable</code>, <code>configure terminal</code>.","The command is <code>ip route</code>, with the network, the mask, and the next hop.","<code>ip route 10.20.7.0 255.255.255.0 10.20.0.2</code>"],learnHtml:"Tell r1 where the yard is. A route has three parts: the network, its mask, and the next stop. The next stop must be a neighbour of r1, and you have already seen that it answers.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] ip route 10.20.7.0 255.255.255.0 10.20.0.2"]},titleHtml:"Tell <code>r1</code> the way to the yard"},{id:"back",title:"Still no answer, because `r2` does not know the way back. Give `r2` a default route to `r1`",type:"simulated_state",condition:"route(r2, default, 10.20.0.1) || route(r2, 10.20.4.0/24, 10.20.0.1)",see:{t:"The way back",id:"s-the-way-back"},near:[{k:"if",cond:"route(r2, default, 10.20.0.2)",html:"That is r2 itself. The next hop is the other end of the line: 10.20.0.1."}],hints:["r2 is a small site with only one way out. So one default route is enough.","On r2, <code>exit</code> leads back to <code>(config)#</code>. The network 0.0.0.0 with the mask 0.0.0.0 means everything.","<code>ip route 0.0.0.0 0.0.0.0 10.20.0.1</code>"],learnHtml:"Now the ping arrives in the yard. yard1 answers, and gives the answer to r2. But r2 knows only its own two networks, and throws it away. Every packet needs a route, and the answer is a packet, too.",answer:{cmds:["[r2] exit","[r2] ip route 0.0.0.0 0.0.0.0 10.20.0.1"]},titleHtml:"Still no answer, because <code>r2</code> does not know the way back. Give <code>r2</code> a default route to <code>r1</code>"},{id:"works",title:"Reach `yard1` from `pc1`",type:"simulated_state",condition:"pinged(pc1, yard1)",see:{t:"The way back",id:"s-the-way-back"},near:[{k:"if",cond:"pingfail(pc1, 10.20.7.30) && !pinged(pc1, yard1)",html:"If it still fails: does r1 have the route to 10.20.7.0/24, and r2 the way back?"}],hints:["The same ping as before.","<code>ping -c 1 yard1</code>","<code>ping -c 1 10.20.7.30</code>"],learnHtml:"Now both directions are complete. Look at the TTL in the answer: it is 62, because two routers have each taken away 1.",answer:{cmds:["ping -c 1 yard1"]},titleHtml:"Reach <code>yard1</code> from <code>pc1</code>"},{id:"hops",title:"Follow the way with `traceroute`. In which line does `yard1` itself appear?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Follow the way",id:"s-follow-the-way"},near:[{k:"ans",v:"2",html:"Two routers are on the way. The target comes after them."}],hints:["<code>traceroute -n yard1</code>","Line 1 is r1, line 2 is r2.","yard1 appears in line <strong>3</strong>."],learnHtml:"Look at the way once more. Each router is one line, and the last line is the target. This small command shows you more about a foreign network than any drawing.",answer:{v:"3"},titleHtml:"Follow the way with <code>traceroute</code>. In which line does <code>yard1</code> itself appear?"},{id:"longest",title:"For `10.20.7.30`, two lines in the table of `r1` fit now: 0.0.0.0/0 and 10.20.7.0/24. Which prefix wins?",type:"answer_submitted",prompt:"Prefix",accept:["/24","24","10.20.7.0/24"],see:{t:"The routing table of a router",id:"s-the-routing-table-of-a-router"},near:[{k:"ans",v:"/0",html:"That one fits everything, so it is the least exact. It is used only when nothing else fits."}],hints:["Which of the two prefixes is longer?","0 bits have to be the same, or 24 bits.","<strong>/24</strong> wins. The default route is used only when nothing better fits."],learnHtml:"Two lines fit for this address. The router does not take the first one or the newest one. It takes the one that describes the target most exactly.",answer:{v:"/24"},titleHtml:"For <code>10.20.7.30</code>, two lines in the table of <code>r1</code> fit now: 0.0.0.0/0 and 10.20.7.0/24. Which prefix wins?"},{id:"keep",title:"Save the configuration of both routers",type:"simulated_state",condition:"saved(r1) && saved(r2)",see:{t:"Set up a router",id:"s-set-up-a-router"},near:[{k:"if",cond:"saved(r1) && !saved(r2)",html:"r1 is saved. Now r2."},{k:"if",cond:"saved(r2) && !saved(r1)",html:"r2 is saved. Now r1."}],hints:["<code>end</code> leads to the privileged mode. Then save.","On both routers: <code>end</code>, <code>write memory</code>","<code>copy running-config startup-config</code> does the same."],learnHtml:"Your work is still only in the memory of the two routers. After the next power cut, the yard would be alone again, and nobody would remember why.",answer:{cmds:["[r1] end","[r1] write memory","[r2] end","[r2] write memory"]},titleHtml:"Save the configuration of both routers"}],flags:[],quiz:[{id:"q1",prompt:"What does a router look at to choose the way?",options:["The destination IP address","The name of the computer","The port number","The source MAC address"],correct:0,explanation:"It compares the destination with its routing table, line by line.",promptHtml:"What does a router look at to choose the way?",optionsHtml:["The destination IP address","The name of the computer","The port number","The source MAC address"],explHtml:"It compares the destination with its routing table, line by line."},{id:"q2",prompt:"Several routes fit. Which one does the router take?",options:["The one with the longest prefix","The one that stands first in the list","The newest","The one with the fastest cable"],correct:0,explanation:"10.20.7.0/24 describes the target more exactly than 0.0.0.0/0. This rule is called longest prefix match.",promptHtml:"Several routes fit. Which one does the router take?",optionsHtml:["The one with the longest prefix","The one that stands first in the list","The newest","The one with the fastest cable"],explHtml:"10.20.7.0/24 describes the target more exactly than 0.0.0.0/0. This rule is called longest prefix match."},{id:"q3",prompt:"Your ping reaches the server, but no answer comes back. What is often the reason?",options:["The server does not know the way back","The server has no name","Your keyboard","The ping was smaller than the server allows"],correct:0,explanation:"Every packet is routed on its own. The answer needs routes in the opposite direction.",promptHtml:"Your ping reaches the server, but no answer comes back. What is often the reason?",optionsHtml:["The server does not know the way back","The server has no name","Your keyboard","The ping was smaller than the server allows"],explHtml:"Every packet is routed on its own. The answer needs routes in the opposite direction."},{id:"q4",prompt:"What does 0.0.0.0/0 mean in a routing table?",options:["An interface that has been switched off","An error in the configuration","The router itself","Everything that no other line fits"],correct:3,explanation:"No bit has to be the same, so every address fits. Because the prefix is 0, all other routes win against it.",promptHtml:"What does 0.0.0.0/0 mean in a routing table?",optionsHtml:["An interface that has been switched off","An error in the configuration","The router itself","Everything that no other line fits"],explHtml:"No bit has to be the same, so every address fits. Because the prefix is 0, all other routes win against it."},{id:"q5",prompt:"What changes when a router passes a packet on?",options:["Nothing","The MAC addresses and the TTL","The content","The destination IP address and the port"],correct:1,explanation:"The packet goes into a new Ethernet frame for the next cable, and the TTL goes down by 1.",promptHtml:"What changes when a router passes a packet on?",optionsHtml:["Nothing","The MAC addresses and the TTL","The content","The destination IP address and the port"],explHtml:"The packet goes into a new Ethernet frame for the next cable, and the TTL goes down by 1."}],groups:[{title:"The gateway",checks:["noway","gate","connected","last"]},{title:"The new router",checks:["line","yard","hello"]},{title:"There and back",checks:["lost","there","back","works","hops","longest","keep"]}],walk:`<ol>
<li><code>ping -c 1 198.51.100.10</code>: Network is unreachable</li>
<li><code>sudo ip route add default via 10.20.4.1</code></li>
<li>On r1: <code>show ip route</code>: 10.20.4.0/24 and 203.0.113.0/30, so 2. The line to r2 comes later, when the other end is on</li>
<li>203.0.113.1</li>
<li>On r2: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/0</code>, <code>ip address 10.20.0.2 255.255.255.252</code>, <code>no shutdown</code></li>
<li><code>interface Gi0/1</code>, <code>ip address 10.20.7.1 255.255.255.0</code>, <code>no shutdown</code></li>
<li>On r1: <code>ping 10.20.0.2</code></li>
<li><code>traceroute -n 10.20.7.30</code>: the second hop is 203.0.113.1, the internet</li>
<li>On r1: <code>configure terminal</code>, <code>ip route 10.20.7.0 255.255.255.0 10.20.0.2</code></li>
<li>On r2: <code>ip route 0.0.0.0 0.0.0.0 10.20.0.1</code></li>
<li><code>ping -c 1 yard1</code></li>
<li>3</li>
<li>/24</li>
<li>On both: <code>end</code>, <code>write memory</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the default gateway does</li>
<li>How to read a routing table</li>
<li>How to set up a router and write routes</li>
<li>Why every way needs a way back</li>
</ul>
<h2 id="s-a-switch-connects-devices-a-router-connects-networks">A switch connects devices, a router connects networks</h2>
<p>Inside one network, devices find each other with ARP. To another network, nobody can shout across. Somebody has to stand in both, and carry the packets over. That is the <strong>router</strong>. It has one interface and one address in each network.</p>
<p>For the computers, the router is the <strong>default gateway</strong>: the address to which they give everything that is not for a neighbour. It must be in their own network, or they cannot reach it.</p>
<pre><code>$ ip r
default via 10.20.4.1 dev eth0
10.20.4.0/24 dev eth0 proto kernel scope link src 10.20.4.21
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>10.20.4.0/24 dev eth0</code></td>
<td>My own network. Directly, through the card eth0</td>
</tr>
<tr>
<td><code>default via 10.20.4.1</code></td>
<td>Everything else: give it to 10.20.4.1</td>
</tr>
</tbody></table></div>
<p>Without a default route, you see <code>Network is unreachable</code>: the computer has not even sent anything. This is different from <code>Destination Host Unreachable</code>, where it tried and nobody answered.</p>
<pre><code>sudo ip route add default via 10.20.4.1
</code></pre>
<h2 id="s-the-routing-table-of-a-router">The routing table of a router</h2>
<p>A router asks for every packet: which line fits the <strong>destination address</strong>? On routers, <code>show ip route</code> prints the table:</p>
<pre><code>S*    0.0.0.0/0 [1/0] via 203.0.113.1
      10.0.0.0/8 is variably subnetted, 4 subnets, 3 masks
C        10.20.0.0/30 is directly connected, GigabitEthernet0/1
L        10.20.0.1/32 is directly connected, GigabitEthernet0/1
C        10.20.4.0/24 is directly connected, GigabitEthernet0/0
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Letter</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><strong>C</strong></td>
<td>Connected: the router stands in this network itself</td>
</tr>
<tr>
<td><strong>L</strong></td>
<td>Local: the router&#39;s own address</td>
</tr>
<tr>
<td><strong>S</strong></td>
<td>Static: written by an administrator</td>
</tr>
<tr>
<td><strong>S*</strong></td>
<td>The default route, for everything that nothing else fits</td>
</tr>
<tr>
<td>O, D, B, R</td>
<td>Learned from other routers (OSPF, EIGRP, BGP, RIP)</td>
</tr>
</tbody></table></div>
<p>Connected networks appear by themselves, as soon as an interface has an address and is up. All others must be written or learned.</p>
<h3 id="s-the-most-exact-line-wins">The most exact line wins</h3>
<p>Several lines can fit. Then the one with the <strong>longest prefix</strong> wins, because it describes the target most exactly. For 10.20.7.30, the line 10.20.7.0/24 wins against 0.0.0.0/0. The order in the table does not matter.</p>
<p>If no line fits, the router throws the packet away, and tells the sender: <code>Destination Net Unreachable</code>.</p>
<h2 id="s-set-up-a-router">Set up a router</h2>
<p>The command line is the one from the switch: <code>enable</code>, <code>configure terminal</code>, <code>interface</code>. New are the addresses. The mask is written in the long form.</p>
<pre><code>r2&gt; enable
r2# configure terminal
r2(config)# interface GigabitEthernet0/0
r2(config-if)# ip address 10.20.0.2 255.255.255.252
r2(config-if)# no shutdown
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>show ip interface brief</code></td>
<td>All interfaces with address and state</td>
</tr>
<tr>
<td><code>show ip route</code></td>
<td>The routing table</td>
</tr>
<tr>
<td><code>show ip arp</code></td>
<td>The neighbours</td>
</tr>
<tr>
<td><code>ping 10.20.0.1</code>, <code>traceroute 10.20.4.21</code></td>
<td>Tests from the router itself</td>
</tr>
</tbody></table></div>
<p>In <code>show ip interface brief</code>, <code>administratively down</code> means that somebody switched the interface off, or that it was never switched on. <code>up/down</code> means that it is on, but nobody answers at the other end of the cable.</p>
<p>A line between two routers needs only two addresses. A <code>/30</code> (mask 255.255.255.252) is the usual choice.</p>
<h2 id="s-static-routes">Static routes</h2>
<pre><code>r1(config)# ip route 10.20.7.0 255.255.255.0 10.20.0.2
</code></pre>
<p>Read it as: to the network 10.20.7.0/24, give the packet to 10.20.0.2. The <strong>next hop</strong> must be a neighbour of this router. The rest of the way is not its business. Each router knows only the next step.</p>
<p>The default route is written with zeros:</p>
<pre><code>r2(config)# ip route 0.0.0.0 0.0.0.0 10.20.0.1
</code></pre>
<p><code>no ip route ...</code> with the same numbers removes a route.</p>
<h3 id="s-the-way-back">The way back</h3>
<p>Every packet is routed on its own. The answer is a new packet with a new destination, and it needs its own route. If r1 knows the way to the yard, but r2 does not know the way to the office, the ping arrives, and the answer is lost. From the outside it looks as if nothing arrived.</p>
<p>So when two sites are connected, write routes on <strong>both</strong> sides.</p>
<h3 id="s-many-routers">Many routers</h3>
<p>With three networks, static routes are fine. With thirty, nobody can do this by hand. Then the routers tell each other what they know, with a routing protocol such as <strong>OSPF</strong> inside a company, and <strong>BGP</strong> between the providers of the internet. They also find another way when a line fails.</p>
<h2 id="s-follow-the-way">Follow the way</h2>
<p><code>traceroute</code> shows every router on the way. How it works is the subject of the next lab. In lines with <code>* * *</code>, nobody answered.</p>
<pre><code>$ traceroute -n 10.20.7.30
 1  10.20.4.1    0.21 ms
 2  10.20.0.2    0.35 ms
 3  10.20.7.30   0.52 ms
</code></pre>
<h2 id="s-routers-and-security">Routers and security</h2>
<p>A router is a border. On this border you can check and filter. That is what firewalls do. It also makes routers a target: whoever controls them sees all traffic. Change the default password, allow the administration only from inside, and install updates. For routers that are too old for updates, attackers do not need any skill.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1812" target="_blank" rel="noopener noreferrer">RFC 1812, Requirements for IP Version 4 Routers</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ip-route.8.html" target="_blank" rel="noopener noreferrer">ip-route(8) manual page</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/189/final" target="_blank" rel="noopener noreferrer">NIST SP 800-189, Resilient Interdomain Traffic Exchange</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"youtube",title:"How Pakistan switched off YouTube",story:"In February 2008, Pakistan wanted to block YouTube inside the country. A provider wrote a route that led to nowhere, and by mistake told the whole world. Because it was more exact than the real one, it won. YouTube was gone worldwide for about two hours.",clue:"Send a whole network into the void: a static route that you know is wrong, on r1, for 198.51.100.0.",when:"route(r1, 198.51.100.0/24)",link:["YouTube hijacking, a case study","https://www.ripe.net/about-us/news/youtube-hijacking-a-ripe-ncc-ris-case-study/"],clueHtml:"Send a whole network into the void: a static route that you know is wrong, on r1, for 198.51.100.0."},{id:"loopy",title:"Tennis with packets",story:"Two routers each believe that the other one knows the way. So they play the packet back and forth, until its TTL reaches 0. Without this counter, the packet would still be flying tomorrow. That is why it was invented.",clue:"Ping an address that does not exist, in a network that nobody has: 10.20.99.1. Do it after r1 has a second default idea: ip route 10.20.99.0 255.255.255.0 10.20.0.2.",when:"route(r1, 10.20.99.0/24)",clueHtml:"Ping an address that does not exist, in a network that nobody has: 10.20.99.1. Do it after r1 has a second default idea: ip route 10.20.99.0 255.255.255.0 10.20.0.2."},{id:"imp",title:"The refrigerator that routed",story:"The first routers were called IMPs, interface message processors. The first one came to a university in Los Angeles in 1969. It stood in a steel cabinet almost two metres high, cost 82,200 dollars, and had 12,000 words of memory. One photo from your phone would not fit in.",clue:"Ask a router for its version. It is proud of its hardware.",when:"typed(/^sh\\w* ver\\w*/)",link:["Interface Message Processor","https://www.computerhistory.org/revolution/networking/19/407/2086"],clueHtml:"Ask a router for its version. It is proud of its hardware."}]},{schema_version:1,id:"11-icmp",title:"ICMP, ping and traceroute",summary:"The network has its own messenger. Learn what every message of ping and traceroute means, and use them to find out why small packets arrive and large ones do not.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["icmp","ping","traceroute","ttl","mtu","fragmentation"],objectives:["Read ping and traceroute output on Linux and Windows","Explain types, codes and the TTL","Tell apart: no answer, unreachable and refused","Find and repair an MTU fault"],standards:{mitre_attack:["T1018","T1095"],nist:["SP 800-41","SP 800-53 SC-7"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","netlab","guide","pc2","r2"],open:["terminal"],banner:!1,notify:{title:"Two tickets",body:"Paige: the monitoring says that web01 is down, because it does not answer ping. And the weighbridge in the yard takes our settings, but its pictures never arrive. Can you find out what is true?",icon:"report"},files:[{path:"/home/learner/tickets.txt",content:`Ticket 2431  The monitoring says: web01 (10.20.4.20) DOWN, no answer to ping
Ticket 2432  The camera at the weighbridge, scale1 (10.20.7.40), answers,
             but its pictures never arrive. Small settings work.
             The router r2 in the yard was changed last week.
`,age:0}],net:{me:"pc1",title:"Office and yard",about:"The office on the left, the yard on the right, and the internet above.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",scale1:"10.20.7.40","www.example":"198.51.100.10"}},pc2:{type:"pc",at:[90,220],os:"windows",user:"paige",ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{web01:"10.20.4.20",scale1:"10.20.7.40","www.example":"198.51.100.10"}},web01:{type:"server",at:[90,350],ip:"10.20.4.20/24",gw:"10.20.4.1",ping:!1,info:"The web server",services:{http:{body:`Harbourline intranet
`}}},sw1:{type:"switch",at:[250,220]},r1:{type:"router",at:[400,220],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"10.20.0.1/30"}},gw:"203.0.113.1",nat:"eth1",routes:["10.20.7.0/24 via 10.20.0.2"],info:"The router of the office"},isp:{type:"internet",at:[400,60],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}},r2:{type:"router",at:[550,220],ifs:{eth0:{ip:"10.20.0.2/30"},eth1:{ip:"10.20.7.1/24",mtu:1400}},gw:"10.20.0.1",info:"The router of the yard"},sw2:{type:"switch",at:[690,220]},scale1:{type:"camera",at:[690,350],ip:"10.20.7.40/24",gw:"10.20.7.1",info:"The camera at the weighbridge"}},cables:["pc1 sw1","pc2 sw1","web01 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],["r1:eth2","r2:eth0",{cat:"fibre",len:700}],"r2:eth1 sw2:8","scale1 sw2"],notes:[{at:[20,25],w:300,h:390,text:"Office 10.20.4.0/24",tone:0},{at:[620,150],w:150,h:265,text:"Yard 10.20.7.0/24",tone:1}]}},checks:[{id:"echo",title:"Record on `eth0` in the Packet Viewer, ping `www.example` once, and open the request (ICMP)",type:"simulated_state",condition:"frame.ICMP && pinged(pc1, 198.51.100.10)",see:{t:"The messenger of the network",id:"s-the-messenger-of-the-network"},near:[{k:"if",cond:"frame.ARP && !frame.ICMP",html:"That is ARP. The ping is one or two lines below, with the protocol ICMP."},{k:"if",cond:"pinged(pc1, 198.51.100.10) && !pk.live",html:"The ping has worked, but nobody recorded it. Double-click <code>eth0</code> in the Packet Viewer first, then ping again."}],hints:["Open the Packet Viewer and double-click <code>eth0</code>. Then send the ping from the Terminal.","<code>ping -c 1 www.example</code>. The column Protocol says ICMP.","Click the line with &quot;Echo (ping) request&quot;."],learnHtml:"ping sends a small packet, and the other side sends it back. You have used it often. Now look inside: record one ping, and open the request.",answer:{cmds:["ping -c 1 www.example"]},titleHtml:"Record on <code>eth0</code> in the Packet Viewer, ping <code>www.example</code> once, and open the request (ICMP)"},{id:"type",title:"Open the line Internet Control Message Protocol. Which **Type** has the request?",type:"answer_submitted",prompt:"Number",accept:["8","eight","type 8"],see:{t:"The messenger of the network",id:"s-the-messenger-of-the-network"},near:[{k:"ans",v:"0",html:"That is the reply. Take the packet that goes out from 10.20.4.21."},{k:"ans",v:"1",html:"1 is the number of the protocol ICMP inside IP. Look one layer deeper, at Type."}],hints:["Open the line &quot;Internet Control Message Protocol&quot; with the small arrow.","The first field is called Type.","It says <code>Type: 8 (Echo (ping) request)</code>, so the answer is <strong>8</strong>."],learnHtml:"Every ICMP message begins with a type. It is a number, and all systems in the world use the same ones. A request and its reply have different types.",answer:{v:"8"},titleHtml:"Open the line Internet Control Message Protocol. Which <strong>Type</strong> has the request?"},{id:"ttl",title:"The reply arrives with a certain TTL. It started with 64. How many routers were on the way?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Ping, word by word",id:"s-ping-word-by-word"},near:[{k:"ans",v:"60",html:"That is what is left. How much is missing from 64?"},{k:"ans",v:"5",html:"The target itself takes nothing away. Only routers count."}],hints:["Look for <code>ttl=</code> in the output of ping.","64 minus the TTL that you see.","<code>ttl=60</code>, and 64 - 60 = <strong>4</strong>"],learnHtml:"Each router takes away 1 from the TTL. The server started its answer with 64. If you know what is left, you know how many routers were on the way.",answer:{v:"4"},titleHtml:"The reply arrives with a certain TTL. It started with 64. How many routers were on the way?"},{id:"expire",title:"Send one ping to `www.example` with a TTL of only 1. Which address answers?",detail:"`ping -c 1 -t 1 www.example`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.1"],see:{t:"Follow the way",id:"s-follow-the-way"},near:[{k:"ans",v:"198.51.100.10",html:"The target never got this packet. Who stands behind From?"},{k:"ans",v:"203.0.113.1",html:"That is the second router, with a TTL of 2."}],hints:["In ping on Linux, the option for the TTL is <code>-t</code>.","<code>ping -c 1 -t 1 www.example</code>, and look at the line that begins with From.","<code>From 10.20.4.1 ... Time to live exceeded</code>. The answer is <strong>10.20.4.1</strong>, your gateway."],learnHtml:"What happens when the TTL is used up? The router throws the packet away, and tells you. So it also tells you its own address. With a TTL of 1, that is the very first router.",answer:{v:"10.20.4.1"},titleHtml:"Send one ping to <code>www.example</code> with a TTL of only 1. Which address answers?",detailHtml:"<code>ping -c 1 -t 1 www.example</code>"},{id:"way",title:"Let `traceroute` do this for every router. Which address is in line 3?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.1"],see:{t:"Follow the way",id:"s-follow-the-way"},near:[{k:"ans",v:"203.0.113.1",html:"That is line 2, the router of your provider. One line further."},{k:"ans",v:"198.51.100.10",html:"That is the last line, the target. Take the line with the number 3."}],hints:["<code>traceroute -n www.example</code>","The number of the line is the TTL that was used.","In line 3 stands <strong>198.51.100.1</strong>."],learnHtml:"You could go on with TTL 2, 3 and 4. <code>traceroute</code> does it for you, three packets for each step. The option <code>-n</code> leaves out the names, and that is faster.",answer:{v:"198.51.100.1"},titleHtml:"Let <code>traceroute</code> do this for every router. Which address is in line 3?"},{id:"windows",title:"Do the same on Windows: follow the way to `198.51.100.10` from `pc2`",type:"simulated_state",condition:"typed(/^tracert(\\.exe)? .*(198\\.51\\.100\\.10|www\\.example)/i)",see:{t:"Follow the way",id:"s-follow-the-way"},near:[{k:"cmd",re:"^traceroute",fl:"",html:"On Windows it is called <code>tracert</code>. Type it in the window of pc2."}],hints:["Work in the window of <code>pc2</code>.","The command is <code>tracert</code>.","<code>tracert 198.51.100.10</code>, or with <code>-d</code>, without names."],learnHtml:"On Windows the program has a shorter name, from the time when a file name could have only eight letters. It sends echo requests instead of UDP. The result is the same.",answer:{cmds:["[pc2] tracert 198.51.100.10"]},titleHtml:"Do the same on Windows: follow the way to <code>198.51.100.10</code> from <code>pc2</code>"},{id:"silent",title:"Ticket 2431: `web01` does not answer ping. Prove that it is alive all the same",type:"simulated_state",condition:"pingfail(pc1, web01) && typed(/^(curl|wget|nc|sudo arping|telnet) .*(web01|10\\.20\\.4\\.20)/)",see:{t:"Silence, unreachable, refused",id:"s-silence-unreachable-refused"},near:[{k:"if",cond:"typed(/^curl .*web01/) && !pingfail(pc1, web01)",html:"The web server answers. Now see for yourself that ping does not: <code>ping -c 1 web01</code>."},{k:"if",cond:"pingfail(pc1, web01) && !typed(/^curl/)",html:"Silence. Now try the web page: <code>curl http://web01/</code>."}],hints:["First try the ping yourself. Then ask the web server for a page.",'<code>ping -c 1 web01</code>, and then <code>curl</code> with the address <a href="http://web01/" target="_blank" rel="noopener noreferrer">http://web01/</a>',"<code>curl http://web01/</code> prints the page. The server is alive, and the alarm was false."],learnHtml:"The monitoring sends a ping, gets no answer, and shouts &quot;down&quot;. But silence proves nothing. Many servers ignore pings on purpose. Ask for the service that people need.",answer:{cmds:["ping -c 1 web01","curl http://web01/"]},titleHtml:"Ticket 2431: <code>web01</code> does not answer ping. Prove that it is alive all the same"},{id:"nobody",title:"Ping `10.20.7.99`, an address in the yard that nobody has. Which address reports this?",type:"answer_submitted",prompt:"IP address",accept:["10.20.0.2"],see:{t:"Silence, unreachable, refused",id:"s-silence-unreachable-refused"},near:[{k:"ans",v:"10.20.4.1",html:"Your packet has already passed this router. Read the line with From."},{k:"ans",v:"10.20.4.21",html:"That would be your own computer, for an address in your own network. Read the line with From."}],hints:["<code>ping -c 1 10.20.7.99</code>. It takes some seconds, because somebody asks with ARP three times.","Look at the address after From.","<code>From 10.20.0.2 ... Destination Host Unreachable</code>. <strong>10.20.0.2</strong> is the router r2."],learnHtml:"Here you do get a message. The word <strong>From</strong> is the important part: it tells you which device has given up. Up to there, the way works.",answer:{v:"10.20.0.2"},titleHtml:"Ping <code>10.20.7.99</code>, an address in the yard that nobody has. Which address reports this?"},{id:"port",title:"Knock with UDP at port 9999 of `r2`, where no program waits. The answer has Type 3. Which **Code**?",detail:"`nc -vzu 10.20.7.1 9999`, then look into the Packet Viewer",type:"answer_submitted",prompt:"Number",accept:["3","three","code 3"],see:{t:"Closed UDP ports",id:"s-closed-udp-ports"},near:[{k:"ans",v:"1",html:"Code 1 is &quot;host unreachable&quot;. Here the host answers itself."},{k:"ans",v:"0",html:"Look at the last ICMP message in the list. The field Code stands under Type."}],hints:["Send it with <code>nc -vzu 10.20.7.1 9999</code>, while the capture is running.","In the Packet Viewer, look for the line &quot;Destination unreachable (Port unreachable)&quot;.","Open Internet Control Message Protocol: Type 3, <strong>Code 3</strong>. The answer is <strong>3</strong>."],learnHtml:"UDP cannot refuse a connection, because it has none. So the target uses ICMP to say that no program waits there. <code>nc</code> prints nothing. The Packet Viewer shows what has come back.",answer:{v:"3"},titleHtml:"Knock with UDP at port 9999 of <code>r2</code>, where no program waits. The answer has Type 3. Which <strong>Code</strong>?",detailHtml:"<code>nc -vzu 10.20.7.1 9999</code>, then look into the Packet Viewer"},{id:"big",title:"Ticket 2432: send `scale1` a packet of the full size, 1500 bytes, which nobody may cut",detail:"`ping -c 1 -M do -s 1472 scale1`",type:"simulated_state",condition:"pingerr(pc1, scale1, frag)",see:{t:"The MTU: how large may a packet be?",id:"s-the-mtu-how-large-may-a-packet-be"},near:[{k:"cmd",re:"^ping .*-s ?1500",fl:"",html:"That makes a packet of 1528 bytes. It does not even fit on your own cable. Take 1472."},{k:"if",cond:"pinged(pc1, scale1) && !pingerr(pc1, scale1, frag)",html:"Small packets arrive. Now a large one: <code>-M do -s 1472</code>."}],hints:["ping counts only the data. 1500 bytes minus 20 for IP and 8 for ICMP are 1472.","The options are <code>-M do</code> and <code>-s 1472</code>.","<code>ping -c 1 -M do -s 1472 scale1</code>: Frag needed and DF set."],learnHtml:"Settings are small, pictures are large. So test with a large packet. Normally routers may cut it into pieces. You forbid that with <code>-M do</code>, and then you hear from the router where it does not fit.",answer:{cmds:["ping -c 1 -M do -s 1472 scale1"]},titleHtml:"Ticket 2432: send <code>scale1</code> a packet of the full size, 1500 bytes, which nobody may cut",detailHtml:"<code>ping -c 1 -M do -s 1472 scale1</code>"},{id:"mtu",title:"What is the size of the largest packet that gets through to `scale1`?",type:"answer_submitted",prompt:"Bytes",accept:["1400","1400 bytes"],see:{t:"The MTU: how large may a packet be?",id:"s-the-mtu-how-large-may-a-packet-be"},near:[{k:"ans",v:"1500",html:"That is the normal size of Ethernet, and it did not fit. What does the router say in brackets?"},{k:"ans",v:"1372",html:"That is the data without the headers. The whole packet is 28 bytes larger."}],hints:["Read the message of the last ping to the end.","In brackets it says mtu =","<code>mtu = 1400</code>, so the answer is <strong>1400</strong>. <code>tracepath -n scale1</code> says the same."],learnHtml:"The router is so kind and tells you the size that would fit. <code>tracepath</code> finds it out by itself, and also shows where on the way the narrow place is.",answer:{v:"1400"},titleHtml:"What is the size of the largest packet that gets through to <code>scale1</code>?"},{id:"fits",title:"Check it: send `scale1` a ping whose packet has exactly this size",type:"simulated_state",condition:"pingsize(pc1, scale1, 1400)",see:{t:"The MTU: how large may a packet be?",id:"s-the-mtu-how-large-may-a-packet-be"},near:[{k:"cmd",re:"^ping .*-s ?1400",fl:"",html:"<code>-s</code> counts only the data. With 28 bytes of headers, this packet has 1428 bytes."}],hints:["The headers need 28 bytes again.","1400 - 28 = 1372","<code>ping -c 1 -M do -s 1372 scale1</code>"],learnHtml:"Trust, but check. A packet of exactly 1400 bytes has to arrive. One more byte, and it does not.",answer:{cmds:["ping -c 1 -M do -s 1372 scale1"]},titleHtml:"Check it: send <code>scale1</code> a ping whose packet has exactly this size"},{id:"fix",title:"The change of last week was a mistake. Give the interface Gi0/1 of `r2` the normal MTU of 1500",type:"simulated_state",condition:"mtu(r2, eth1, 1500)",see:{t:"The black hole",id:"s-the-black-hole"},near:[{k:"if",cond:"mtu(r2, eth0, 1400)",html:"You have changed the wrong interface. The yard is behind Gi0/1."}],hints:["On r2: <code>enable</code>, <code>show interfaces Gi0/1</code>. Look at the line with MTU.","<code>configure terminal</code>, <code>interface Gi0/1</code>, and then the command <code>mtu</code>.","<code>mtu 1500</code>"],learnHtml:"The narrow place is the interface of r2 to the yard. A normal Ethernet cable takes 1500 bytes, so there is no reason for 1400. Set it right where it is wrong.",answer:{cmds:["[r2] enable","[r2] configure terminal","[r2] interface Gi0/1","[r2] mtu 1500"]},titleHtml:"The change of last week was a mistake. Give the interface Gi0/1 of <code>r2</code> the normal MTU of 1500"},{id:"proof",title:"Prove it: the packet of 1500 bytes arrives now",type:"simulated_state",condition:"mtu(r2, eth1, 1500) && pingsize(pc1, scale1, 1500, whole)",see:{t:"The black hole",id:"s-the-black-hole"},near:[{k:"cmd",re:"^ping (-c \\d+ )?scale1$",fl:"",html:"A small ping has always worked. Send the large one, with <code>-M do -s 1472</code>."}],hints:["The same command as before the repair.","<code>-M do</code> and <code>-s 1472</code> again.","<code>ping -c 1 -M do -s 1472 scale1</code>"],learnHtml:"A repair is finished when you have seen it work. Send the same packet that failed before. Then you can close both tickets, and suggest that the monitoring checks the web page and not the ping.",answer:{cmds:["ping -c 1 -M do -s 1472 scale1"]},titleHtml:"Prove it: the packet of 1500 bytes arrives now"}],flags:[],quiz:[{id:"q1",prompt:"What is ICMP for?",options:["Loading web pages","Messages about the network, such as errors and tests","Encrypting packets","Finding the MAC address that belongs to an IP address"],correct:1,explanation:"Hosts and routers use it to report problems and to test the way. ping and traceroute are built on it.",promptHtml:"What is ICMP for?",optionsHtml:["Loading web pages","Messages about the network, such as errors and tests","Encrypting packets","Finding the MAC address that belongs to an IP address"],explHtml:"Hosts and routers use it to report problems and to test the way. ping and traceroute are built on it."},{id:"q2",prompt:"How does traceroute find the routers on the way?",options:["It raises the TTL step by step, and reads who complains","It logs in to every router","It counts the metres of cable","It asks the DNS server for a list of all routers on the way"],correct:0,explanation:"The router at which the TTL reaches 0 sends Time Exceeded, and so gives away its address.",promptHtml:"How does traceroute find the routers on the way?",optionsHtml:["It raises the TTL step by step, and reads who complains","It logs in to every router","It counts the metres of cable","It asks the DNS server for a list of all routers on the way"],explHtml:"The router at which the TTL reaches 0 sends Time Exceeded, and so gives away its address."},{id:"q3",prompt:"A server does not answer ping. What do you know for sure?",options:["The cable is broken","Only that no answer came","Somebody has attacked it","The server is switched off, or it is broken"],correct:1,explanation:"Many servers and firewalls ignore pings on purpose. Try the service itself, for example with curl or nc.",promptHtml:"A server does not answer ping. What do you know for sure?",optionsHtml:["The cable is broken","Only that no answer came","Somebody has attacked it","The server is switched off, or it is broken"],explHtml:"Many servers and firewalls ignore pings on purpose. Try the service itself, for example with curl or nc."},{id:"q4",prompt:"Pages of text work through a VPN, but large downloads hang. What do you check?",options:["The time of day","The keyboard","The MTU on the way, and if ICMP is blocked","The password of the VPN, and if it is long enough"],correct:2,explanation:"Small packets fit, large ones do not. When a firewall also drops the ICMP message about it, the sender never learns the right size.",promptHtml:"Pages of text work through a VPN, but large downloads hang. What do you check?",optionsHtml:["The time of day","The keyboard","The MTU on the way, and if ICMP is blocked","The password of the VPN, and if it is long enough"],explHtml:"Small packets fit, large ones do not. When a firewall also drops the ICMP message about it, the sender never learns the right size."},{id:"q5",prompt:"Should a firewall block all of ICMP?",options:["It makes no difference","Yes, except on Sundays","No. Allow the errors, and limit the rest","Yes. Only attackers need it, and nothing else uses it"],correct:2,explanation:"Without Fragmentation Needed and Time Exceeded, the network breaks in ways that are hard to find. In IPv6, nothing works at all without ICMPv6.",promptHtml:"Should a firewall block all of ICMP?",optionsHtml:["It makes no difference","Yes, except on Sundays","No. Allow the errors, and limit the rest","Yes. Only attackers need it, and nothing else uses it"],explHtml:"Without Fragmentation Needed and Time Exceeded, the network breaks in ways that are hard to find. In IPv6, nothing works at all without ICMPv6."}],groups:[{title:"An echo",checks:["echo","type","ttl"]},{title:"Follow the way",checks:["expire","way","windows"]},{title:"Messages about trouble",checks:["silent","nobody","port"]},{title:"The pictures that never arrive",checks:["big","mtu","fits","fix","proof"]}],walk:`<ol>
<li>Double-click <code>eth0</code> in the Packet Viewer, <code>ping -c 1 www.example</code>, click the line Echo (ping) request</li>
<li>Type: 8 (Echo (ping) request)</li>
<li><code>ttl=60</code>, and 64 - 60 = 4</li>
<li><code>ping -c 1 -t 1 www.example</code>: From 10.20.4.1</li>
<li><code>traceroute -n www.example</code>: line 3 is 198.51.100.1</li>
<li>On pc2: <code>tracert 198.51.100.10</code></li>
<li><code>ping -c 1 web01</code>, no answer, then <code>curl http://web01/</code></li>
<li><code>ping -c 1 10.20.7.99</code>: From 10.20.0.2</li>
<li><code>nc -vzu 10.20.7.1 9999</code>: Type 3, Code 3 (Port unreachable)</li>
<li><code>ping -c 1 -M do -s 1472 scale1</code>: Frag needed and DF set (mtu = 1400)</li>
<li>1400</li>
<li><code>ping -c 1 -M do -s 1372 scale1</code></li>
<li>On r2: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/1</code>, <code>mtu 1500</code></li>
<li><code>ping -c 1 -M do -s 1472 scale1</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What ICMP is, and what its types and codes mean</li>
<li>How ping and traceroute really work</li>
<li>To tell apart: silence, unreachable and refused</li>
<li>What the MTU is, and why only large packets get lost</li>
<li>How attackers use ICMP, and what a firewall should let through</li>
</ul>
<h2 id="s-the-messenger-of-the-network">The messenger of the network</h2>
<p>IP carries packets, but it promises nothing. If a packet cannot be delivered, somebody has to tell the sender. That is the job of <strong>ICMP</strong>, the Internet Control Message Protocol. Its messages travel inside IP packets, just like TCP and UDP, but they carry no data of a program. They have no ports either.</p>
<p>Every message begins with two numbers: the <strong>type</strong> says what kind of message it is, and the <strong>code</strong> says more exactly why.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Code</th>
<th>Name</th>
<th>Who sends it, and when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>8</strong></td>
<td>0</td>
<td>Echo request</td>
<td>ping asks: are you there?</td>
</tr>
<tr>
<td><strong>0</strong></td>
<td>0</td>
<td>Echo reply</td>
<td>The answer, with the same data</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>0</td>
<td>Destination net unreachable</td>
<td>A router without a route</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>1</td>
<td>Destination host unreachable</td>
<td>The last router: nobody answers ARP</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>3</td>
<td>Destination port unreachable</td>
<td>The target itself: no program waits on this UDP port</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>4</td>
<td>Fragmentation needed</td>
<td>A router: too large for the next cable, and I must not cut it</td>
</tr>
<tr>
<td><strong>3</strong></td>
<td>13</td>
<td>Administratively prohibited</td>
<td>A firewall that says no politely</td>
</tr>
<tr>
<td><strong>5</strong></td>
<td>0, 1</td>
<td>Redirect</td>
<td>A router: there is a shorter way</td>
</tr>
<tr>
<td><strong>11</strong></td>
<td>0</td>
<td>Time exceeded</td>
<td>A router at which the TTL has reached 0</td>
</tr>
</tbody></table></div>
<p>An error message contains the beginning of the packet that caused the trouble. So the sender knows which of its programs is meant.</p>
<h2 id="s-ping-word-by-word">Ping, word by word</h2>
<pre><code>$ ping -c 1 www.example
PING www.example (198.51.100.10) 56(84) bytes of data.
64 bytes from www.example (198.51.100.10): icmp_seq=1 ttl=60 time=24.4 ms
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>56(84)</code></td>
<td>56 bytes of data. With 8 bytes for ICMP and 20 for IP, the packet has 84 bytes</td>
</tr>
<tr>
<td><code>icmp_seq=1</code></td>
<td>The number of the ping. Missing numbers are lost packets</td>
</tr>
<tr>
<td><code>ttl=60</code></td>
<td>The TTL that is left in the <strong>answer</strong></td>
</tr>
<tr>
<td><code>time=24.4 ms</code></td>
<td>There and back. This time is called the <strong>round trip time</strong></td>
</tr>
</tbody></table></div>
<p>Useful options: <code>-c 4</code> stops after four (on Windows, ping stops by itself), <code>-t 1</code> sets the TTL, <code>-s 1000</code> sets the amount of data. Careful: on Windows the letters are different. There, <code>-n 4</code> is the number, <code>-i 1</code> the TTL, <code>-l 1000</code> the size, and <code>-t</code> means &quot;until I press Ctrl+C&quot;.</p>
<h3 id="s-what-the-ttl-gives-away">What the TTL gives away</h3>
<p>Most systems start with a TTL of <strong>64</strong> (Linux, macOS, phones) or <strong>128</strong> (Windows). Every router takes away 1. So an answer with <code>ttl=60</code> has probably passed four routers. An answer with <code>ttl=125</code> probably comes from a Windows computer behind three routers. It is a hint and no proof, because the start value can be changed.</p>
<h2 id="s-follow-the-way">Follow the way</h2>
<p>The TTL prevents packets from circling for ever. When a router would have to lower it to 0, it throws the packet away and sends <strong>Time exceeded</strong> to the sender. With this, it gives away its own address.</p>
<pre><code>$ ping -c 1 -t 1 www.example
From 10.20.4.1 icmp_seq=1 Time to live exceeded
</code></pre>
<p><code>traceroute</code> uses this on purpose. It sends packets with TTL 1, then 2, then 3, and writes down who complains, until the target itself answers. It sends three packets for each step, so you see three times.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Program</th>
<th>Sends normally</th>
<th>Note</th>
</tr>
</thead>
<tbody><tr>
<td><code>traceroute</code> (Linux)</td>
<td>UDP to high ports</td>
<td><code>-I</code> uses ICMP, <code>-T</code> uses TCP, <code>-n</code> leaves out the names</td>
</tr>
<tr>
<td><code>tracert</code> (Windows)</td>
<td>ICMP echo requests</td>
<td><code>-d</code> leaves out the names</td>
</tr>
<tr>
<td><code>tracepath</code></td>
<td>UDP</td>
<td>Shows the MTU as well, needs no root</td>
</tr>
<tr>
<td><code>mtr</code></td>
<td>ICMP</td>
<td>Repeats, and counts lost packets for each router</td>
</tr>
</tbody></table></div>
<p>A line with <code>* * *</code> means that nobody answered this step. That is common, and not a fault, as long as later lines appear. Many routers answer slowly or never, because forwarding is more important to them.</p>
<h2 id="s-silence-unreachable-refused">Silence, unreachable, refused</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>ping: connect: Network is unreachable</code></td>
<td>Your own computer has no route. Nothing was sent</td>
</tr>
<tr>
<td><code>From 10.20.4.21 ... Destination Host Unreachable</code></td>
<td>Your own computer got no answer to its ARP question</td>
</tr>
<tr>
<td><code>From 10.20.0.2 ... Destination Host Unreachable</code></td>
<td>The router 10.20.0.2 got no answer to its ARP question. So the way up to there works!</td>
</tr>
<tr>
<td>Nothing at all, 100% packet loss</td>
<td>The request or the answer was thrown away without a word: a firewall, a host that ignores ping, or a missing way back</td>
</tr>
<tr>
<td><code>Connection refused</code></td>
<td>The host is alive, and says that no program waits on this TCP port</td>
</tr>
</tbody></table></div>
<p>Always read <strong>who</strong> sends the message. The address behind <code>From</code> tells you how far your packet came.</p>
<h3 id="s-no-ping-does-not-mean-dead">No ping does not mean dead</h3>
<p>Many servers are set up to ignore echo requests. So ask for the service itself:</p>
<pre><code>curl http://web01/                 the web server answers
nc -zv web01 80                    is TCP port 80 open?
sudo arping -c 1 10.20.4.20        a neighbour cannot hide from ARP
</code></pre>
<p>A good monitoring checks the service and not the ping.</p>
<h3 id="s-closed-udp-ports">Closed UDP ports</h3>
<p>UDP has no &quot;refused&quot;. If a packet comes to a UDP port where no program waits, the computer sends ICMP type 3, code 3. <code>nc -vzu</code> then prints nothing, and in the Packet Viewer you see the message. Scanners use this to find open UDP ports: no message means open, or filtered.</p>
<h2 id="s-the-mtu-how-large-may-a-packet-be">The MTU: how large may a packet be?</h2>
<p>The <strong>MTU</strong> (maximum transmission unit) is the largest IP packet that fits through an interface. For Ethernet it is <strong>1500 bytes</strong>. Tunnels and VPNs need some bytes for themselves, so there it is smaller, often between 1380 and 1492.</p>
<p>What happens when a packet is too large for the next cable?</p>
<ul>
<li>If it may be cut, a router cuts it into <strong>fragments</strong>, and the target puts them together. This costs time, and one lost piece destroys all.</li>
<li>If the flag <strong>Don&#39;t Fragment</strong> (DF) is set, the router throws it away and sends type 3, code 4: <code>Frag needed and DF set (mtu = 1400)</code>. The sender then uses smaller packets. This is <strong>path MTU discovery</strong>, and nearly all TCP connections use it.</li>
</ul>
<p>To test it, forbid the cutting, and set the size yourself. ping counts only the data, so subtract 28: 20 bytes for IP and 8 for ICMP.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Packet</th>
<th>Data for <code>-s</code></th>
</tr>
</thead>
<tbody><tr>
<td>1500</td>
<td>1500 - 28 = <strong>1472</strong></td>
</tr>
<tr>
<td>1400</td>
<td>1400 - 28 = <strong>1372</strong></td>
</tr>
</tbody></table></div>
<pre><code>ping -c 1 -M do -s 1472 scale1     Linux: -M do sets Don&#39;t Fragment
ping -n 1 -f -l 1472 10.20.7.40    Windows
tracepath -n scale1                finds the size by itself: pmtu 1400
</code></pre>
<p>A real computer remembers a smaller size that it has learned for about ten minutes. <code>sudo ip route flush cache</code> makes Linux forget it. The computers in this lab do not remember it.</p>
<h3 id="s-the-black-hole">The black hole</h3>
<p>If a firewall on the way throws all ICMP messages away, the sender never hears that its packets are too large. It sends the same ones again and again. The connection opens, because its first packets are small, and then it hangs. This is called an <strong>MTU black hole</strong>. It is the best argument against the rule &quot;block all of ICMP&quot;.</p>
<p>On a router, the MTU belongs to the interface:</p>
<pre><code>r2(config)# interface GigabitEthernet0/1
r2(config-if)# mtu 1500
</code></pre>
<p><code>show interfaces GigabitEthernet0/1</code> shows it in the line that begins with MTU.</p>
<h2 id="s-icmp-and-security">ICMP and security</h2>
<ul>
<li><strong>Discovery.</strong> A ping to every address of a network shows who is there. This is called a ping sweep, and it is one of the first steps of a penetration test. Do it only with written permission.</li>
<li><strong>Smurf.</strong> Pings to a broadcast address with a false sender made whole networks answer one victim. Today routers and hosts ignore them.</li>
<li><strong>Tunnels.</strong> The data in an echo is not checked by anybody. Programs can hide a conversation in it. Look for pings with unusual sizes, changing content, or a computer that pings one address all day.</li>
<li><strong>Redirect.</strong> A false redirect can lead traffic to an attacker. Servers should ignore type 5.</li>
</ul>
<p>A sensible firewall lets in echo replies, type 3 and type 11, allows echo requests where they are useful, and limits how many per second. It drops redirects.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc792" target="_blank" rel="noopener noreferrer">RFC 792, Internet Control Message Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1191" target="_blank" rel="noopener noreferrer">RFC 1191, Path MTU Discovery</a></li>
<li><a href="https://www.iana.org/assignments/icmp-parameters/icmp-parameters.xhtml" target="_blank" rel="noopener noreferrer">IANA: ICMP types and codes</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ping.8.html" target="_blank" rel="noopener noreferrer">ping(8) manual page</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"duck",title:"The best book about ping",story:"The Story about Ping is a children's book from 1933, about a duck on the Yangtze river. Its most famous review on Amazon praises it as a clear introduction to the Unix command: the packet leaves its boat, gets lost, and finds the way back to its host.",clue:"The most famous ping of all lives on a river. Ask if the bird is there.",when:"tried(/^ping .*duck/i)",link:["The Story About Ping","https://blog.codinghorror.com/the-story-about-ping/"],clueHtml:"The most famous ping of all lives on a river. Ask if the bird is there."},{id:"crawl",title:"A long time ago, in a traceroute far away",story:"In February 2013, a snowed-in network engineer let packets run in circles between two routers, and gave each address a name. Whoever traced the way to his address could read the opening text of Star Wars, line by line, from router to router.",clue:"This story needed more than thirty routers. Allow traceroute more steps than usual.",when:"tried(/^traceroute .*(-m|--max-hops)[ =]?(3[1-9]|[4-9]\\d|\\d{3})/)",link:["Star Wars in a traceroute","https://boingboing.net/2013/02/09/star-wars-easter-egg-hidden-in.html"],clueHtml:"This story needed more than thirty routers. Allow traceroute more steps than usual."},{id:"loki",title:"Whispering in an echo",story:"Nobody looks at the data inside a ping. In 1996, the hacker magazine Phrack showed how to hide a whole conversation there, and called it Loki, after the god of lies. Tunnels like this are still found today. So a ping can say more than hello.",clue:"The manual of ping has an option that fills the packet with bytes of your choice.",when:"typed(/^ping .*-p ?[0-9a-f]+/i)",link:["Phrack 49: Project Loki","https://phrack.org/issues/49/6"],clueHtml:"The manual of ping has an option that fills the packet with bytes of your choice."}]},{schema_version:1,id:"12-ipv6",title:"IPv6 without fear",summary:"Your computer already speaks IPv6, even if nobody has set it up. Read the long addresses, switch the network on, and catch a laptop that pretends to be a router.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["ipv6","link-local","slaac","neighbour discovery","router advertisement","ra guard"],objectives:["Read, shorten and classify IPv6 addresses","Explain how a computer gets its address by itself","Switch IPv6 on at a router, and test it","Find and stop a false router"],standards:{mitre_attack:["T1557"],nist:["SP 800-119","SP 800-53 SC-7"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","r1","packets","sw1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"IPv6 for the office",body:"ops: our provider gives us IPv6 now, and web01 is ready for it. Please switch it on in the router r1. The plan is in your home folder.",icon:"netrt"},files:[{path:"/home/learner/ipv6-plan.txt",content:`IPv6 plan for the office
========================
From the provider   2001:db8:4::/48
Office              2001:0db8:0004:0000::/64
r1, Gi0/0           2001:0db8:0004:0000:0000:0000:0000:0001/64
web01               2001:0db8:0004:0000:0000:0000:0000:0020/64

The line from r1 to the provider (Gi0/1) is ready.
Computers get their addresses by themselves.

Device   MAC address         Port of sw1
pc1      00:1b:21:3a:4f:10   Gi0/1
pc2      00:1b:21:3a:4f:22   Gi0/2
web01    00:50:56:0a:14:20   Gi0/3
r1       00:1b:21:77:00:01   Gi0/8
`,age:1}],net:{me:"pc1",title:"The office",about:"IPv4 works. IPv6 is to be switched on.",lock:!0,ports:!0,v6:!0,events:[{after:"out",on:"lap9"}],devices:{pc1:{type:"pc",at:[110,80],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.20",mac:"00:1b:21:3a:4f:10",info:"Your computer"},pc2:{type:"pc",at:[110,220],ip:"10.20.4.22/24",gw:"10.20.4.1",dns:"10.20.4.20",mac:"00:1b:21:3a:4f:22",info:"The computer of Martin"},web01:{type:"server",at:[290,330],ifs:{eth0:{ip:"10.20.4.20/24",ip6:"2001:db8:4::20/64",mac:"00:50:56:0a:14:20"}},gw:"10.20.4.1",gw6:"2001:db8:4::1",info:"The web server and DNS server",services:{http:{body:`Harbourline intranet
`}},zone:{"web01.harbourline.lab":{A:"10.20.4.20",AAAA:"2001:db8:4::20"},"www.example":{A:"198.51.100.10",AAAA:"2001:db8:99::10"}}},lap9:{type:"laptop",at:[450,330],power:!1,forward:!0,ifs:{eth0:{mac:"08:00:27:5b:11:c3",ip6:"2001:db8:66::1/64",ra:6}},info:"Somebody has put a laptop on the table in the meeting room"},sw1:{type:"switch",at:[290,150]},r1:{type:"router",at:[460,150],ifs:{eth0:{ip:"10.20.4.1/24",mac:"00:1b:21:77:00:01"},eth1:{ip:"203.0.113.2/30",ip6:"2001:db8:ffff::2/64"}},gw:"203.0.113.1",gw6:"2001:db8:ffff::1",nat:"eth1",info:"The router of the office"},isp:{type:"internet",at:[630,150],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30",ip6:"2001:db8:ffff::1/64"}},routes:["2001:db8:4::/48 via 2001:db8:ffff::2"],hosts:{"198.51.100.10":{name:"www.example",ms:24,ip6:"2001:db8:99::10",services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1:1","pc2 sw1:2","web01 sw1:3","lap9 sw1:6","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"own",title:"Nobody has set up IPv6 yet, but `eth0` already has an address. Which one?",detail:"`ip -6 a`",type:"answer_submitted",prompt:"IPv6 address",accept:["fe80::21b:21ff:fe3a:4f10","fe80::21b:21ff:fe3a:4f10/64"],see:{t:"Kinds of addresses",id:"s-kinds-of-addresses"},near:[{k:"ans",v:"::1",html:"That is the loopback address, the computer itself. Look at eth0."},{k:"ans",v:"00:1b:21:3a:4f:10",html:"That is the MAC address. Look at the line that begins with inet6."}],hints:["The command from IPv4 works here, too, with <code>-6</code>.","<code>ip -6 a</code>, and then the lines of <code>eth0</code>.","After <code>inet6</code> stands <strong>fe80::21b:21ff:fe3a:4f10</strong>. The /64 is the length of the network part."],learnHtml:"Every network card gives itself an IPv6 address as soon as it is on, without asking anybody. It begins with <strong>fe80</strong> and is only valid on your own cable. So IPv6 is always there, even in companies that &quot;do not use it&quot;.",answer:{v:"fe80::21b:21ff:fe3a:4f10"},titleHtml:"Nobody has set up IPv6 yet, but <code>eth0</code> already has an address. Which one?",detailHtml:"<code>ip -6 a</code>"},{id:"short",title:"Read `~/ipv6-plan.txt`. Write the address of `web01` as short as possible",type:"answer_submitted",prompt:"IPv6 address",accept:["2001:db8:4::20","2001:db8:4::20/64","2001:DB8:4::20"],see:{t:"Read and shorten an address",id:"s-read-and-shorten-an-address"},near:[{k:"ans",v:"2001:db8:4:0:0:0:0:20",html:"Right so far. Now replace the row of zero groups by <code>::</code>."},{k:"ans",v:"2001:db8:4::2",html:"Only zeros at the beginning of a group may go. 0020 is 20."},{k:"ans",v:"2001:db8:4::1",html:"That is the router. Take the line of web01."}],hints:["<code>cat ~/ipv6-plan.txt</code>. First shorten each of the eight groups.","That makes 2001:db8:4:0:0:0:0:20. Now replace the row of zeros.","<strong>2001:db8:4::20</strong>"],learnHtml:"In a plan, addresses are often written in full. Nobody types that. Two rules make them short: leave out zeros at the beginning of each group, and replace one row of zero groups by two colons.",answer:{v:"2001:db8:4::20"},titleHtml:"Read <code>~/ipv6-plan.txt</code>. Write the address of <code>web01</code> as short as possible"},{id:"local",title:"Ping the neighbour `pc2` at `fe80::21b:21ff:fe3a:4f22`, through your card `eth0`",type:"simulated_state",condition:"pinged(pc1, fe80::21b:21ff:fe3a:4f22)",see:{t:"Link-local needs the card",id:"s-link-local-needs-the-card"},near:[{k:"cmd",re:"^ping [^%]*4f22 *$",fl:"",html:"Your computer does not know on which cable to look. Write <code>%eth0</code> directly behind the address."},{k:"cmd",re:"^ping .*4f10",fl:"",html:"That is your own address. The one of pc2 ends with 4f22."}],hints:["Use <code>ping -c 1</code> as always, with the long address.","Put <code>%eth0</code> behind the address, without a space.","<code>ping -c 1 fe80::21b:21ff:fe3a:4f22%eth0</code>"],learnHtml:"fe80 exists on every cable. If a computer has two cards, it cannot know which cable you mean. So you add the name of the card, with a percent sign.",answer:{cmds:["ping -c 1 fe80::21b:21ff:fe3a:4f22%eth0"]},titleHtml:"Ping the neighbour <code>pc2</code> at <code>fe80::21b:21ff:fe3a:4f22</code>, through your card <code>eth0</code>"},{id:"mac",title:"Look at your IPv6 neighbours. Which MAC address does `pc2` have?",type:"answer_submitted",prompt:"MAC address",accept:["00:1b:21:3a:4f:22","00-1b-21-3a-4f-22"],see:{t:"Neighbours without ARP",id:"s-neighbours-without-arp"},near:[{k:"ans",v:"00:1b:21:3a:4f:10",html:"That is your own card. Take the line that ends with 4f22 before <code>dev</code>."}],hints:["The list has the same command as in IPv4, with <code>-6</code>.","<code>ip -6 n</code>, and there the MAC address after <code>lladdr</code>.","<strong>00:1b:21:3a:4f:22</strong>. You can also see it inside the address: 21b:21<strong>ff:fe</strong>3a:4f22."],learnHtml:"Without a MAC address, no frame gets anywhere, in IPv6 either. There is no ARP here, but the question is the same. The answer comes with an ICMPv6 message, and it is kept in a list of neighbours.",answer:{v:"00:1b:21:3a:4f:22"},titleHtml:"Look at your IPv6 neighbours. Which MAC address does <code>pc2</code> have?"},{id:"routing",title:"On `r1`, switch on routing for IPv6",type:"simulated_state",condition:"v6-routing",see:{t:"Switch it on at the router",id:"s-switch-it-on-at-the-router"},near:[{k:"cmd",re:"^ipv6 routing",fl:"",html:"Nearly. The whole name is <code>ipv6 unicast-routing</code>."}],hints:["On r1, go into the configuration mode.","The command begins with <code>ipv6</code>. Type <code>ipv6 ?</code> to see what is possible.","<code>enable</code>, <code>configure terminal</code>, <code>ipv6 unicast-routing</code>"],learnHtml:"Until now, r1 forwards only IPv4. IPv6 has its own switch for the whole router. After that, it also begins to announce itself to the computers.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] ipv6 unicast-routing"]},titleHtml:"On <code>r1</code>, switch on routing for IPv6"},{id:"addr",title:"Give Gi0/0 of `r1` its address from the plan",type:"simulated_state",condition:"v6(r1, 2001:db8:4::1) && router6(r1, eth0)",see:{t:"Switch it on at the router",id:"s-switch-it-on-at-the-router"},near:[{k:"if",cond:"v6(r1, 2001:db8:4::1) && !router6(r1, eth0)",html:"The address is there, but the router says nothing yet. In <code>(config)#</code>, type <code>ipv6 unicast-routing</code>."},{k:"if",cond:"v6(r1, 2001:db8:4::20)",html:"That is the address of web01! Remove it with <code>no ipv6 address 2001:db8:4::20/64</code>, and take the one that ends with ::1."}],hints:["Choose the interface to the office, Gi0/0.","The command is <code>ipv6 address</code>, with the short form of the address and /64.","<code>interface Gi0/0</code>, <code>ipv6 address 2001:db8:4::1/64</code>"],learnHtml:"Now the router needs an address in the office. The plan says which one. In contrast to IPv4, there is no mask: the length stands behind a slash.",answer:{cmds:["[r1] interface Gi0/0","[r1] ipv6 address 2001:db8:4::1/64"]},titleHtml:"Give Gi0/0 of <code>r1</code> its address from the plan"},{id:"slaac",title:"Look at `ip -6 a` on your computer again. Which global address has it made for itself?",type:"answer_submitted",prompt:"IPv6 address",accept:["2001:db8:4:0:21b:21ff:fe3a:4f10","2001:db8:4:0:21b:21ff:fe3a:4f10/64","2001:db8:4::21b:21ff:fe3a:4f10","2001:db8:4::21b:21ff:fe3a:4f10/64"],see:{t:"How a computer gets its address",id:"s-how-a-computer-gets-its-address"},near:[{k:"ans",v:"fe80::21b:21ff:fe3a:4f10",html:"That is still the local one. Take the line with <code>scope global</code>."},{k:"if",cond:"route-del",html:"If the address is gone, <code>sudo nmcli con up &quot;Wired connection 1&quot;</code> asks the router again."}],hints:["The same command as in the first task.","The new address begins with 2001:db8:4 and is marked <code>scope global</code>.","<strong>2001:db8:4:0:21b:21ff:fe3a:4f10</strong>"],learnHtml:"Nobody has touched your computer, and still it has a new address. The router has announced the network in a Router Advertisement. Your computer has taken the first half from it, and made the second half itself.",answer:{v:"2001:db8:4:0:21b:21ff:fe3a:4f10"},titleHtml:"Look at <code>ip -6 a</code> on your computer again. Which global address has it made for itself?"},{id:"gateway",title:"To which address does your default route for IPv6 point?",type:"answer_submitted",prompt:"IPv6 address",accept:["fe80::21b:21ff:fe77:1"],see:{t:"How a computer gets its address",id:"s-how-a-computer-gets-its-address"},near:[{k:"ans",v:"2001:db8:4::1",html:"That is the global address of the router. What does the line with <code>default via</code> say?"}],hints:["The routing table of IPv6: <code>ip -6 r</code>","Look at the line that begins with <code>default via</code>.","<strong>fe80::21b:21ff:fe77:1</strong>"],learnHtml:"The announcement also said who is the way out. Look closely: it is not the address from the plan, but the link-local address of the router. The next stop must only be reachable on your own cable.",answer:{v:"fe80::21b:21ff:fe77:1"},titleHtml:"To which address does your default route for IPv6 point?"},{id:"name",title:"Ask DNS for the IPv6 address of `www.example`",detail:"The type of record is AAAA",type:"answer_submitted",prompt:"IPv6 address",accept:["2001:db8:99::10"],see:{t:"Names",id:"s-names"},near:[{k:"ans",v:"198.51.100.10",html:"That is the A record, for IPv4. Ask for the type AAAA."}],hints:["The program is <code>dig</code>, with the type and the name.","<code>+short</code> shows only the answer.","<code>dig AAAA www.example +short</code> prints <strong>2001:db8:99::10</strong>."],learnHtml:"Nobody wants to type such addresses, so DNS is even more important here. The record type for IPv6 is <strong>AAAA</strong>, four times A, because the address is four times as long.",answer:{v:"2001:db8:99::10"},titleHtml:"Ask DNS for the IPv6 address of <code>www.example</code>",detailHtml:"The type of record is AAAA"},{id:"out",title:"Get the page of `www.example` with `curl`, over IPv6",type:"simulated_state",condition:"typed(/^curl .*(-6|\\[2001:db8:99::10\\])/) && sent(ip6 and tcp port 80)",see:{t:"Names",id:"s-names"},near:[{k:"if",cond:"typed(/^curl http:..www/)",html:"The page arrived, but over IPv4. Add <code>-6</code>."}],hints:["<code>curl</code> with the option <code>-6</code> and the address of the page.",'The page is <a href="http://www.example/" target="_blank" rel="noopener noreferrer">http://www.example/</a>',"<code>curl -6 http://www.example/</code>"],learnHtml:"Now the whole way: your address, your router, the provider, the server. The page is the same as over IPv4. Only the packets are different. With <code>-6</code> you tell curl to use IPv6.",answer:{cmds:["curl -6 http://www.example/"]},titleHtml:"Get the page of <code>www.example</code> with <code>curl</code>, over IPv6"},{id:"second",title:"Suddenly `ping -6 www.example` gets no answer. Look at `ip -6 r`: a second router has appeared. Which address?",type:"answer_submitted",prompt:"IPv6 address",accept:["fe80::a00:27ff:fe5b:11c3"],see:{t:"IPv6 and security",id:"s-ipv6-and-security"},near:[{k:"ans",v:"fe80::21b:21ff:fe77:1",html:"That is r1, the real one. Take the other line."},{k:"if",cond:"out && route6(pc1, default, fe80::a00:27ff:fe5b:11c3)",html:"It is there now. Look at <code>ip -6 r</code>."}],hints:["<code>ping -6 -c 1 www.example</code>, then <code>ip -6 r</code>.","There are two lines with <code>default via</code>. One you know already.","The new one is <strong>fe80::a00:27ff:fe5b:11c3</strong>."],learnHtml:"Something has just changed. IPv4 still works, IPv6 hangs. If your own table has two ways out, one of them has come from somewhere. The plan knows only one router.",answer:{v:"fe80::a00:27ff:fe5b:11c3"},titleHtml:"Suddenly <code>ping -6 www.example</code> gets no answer. Look at <code>ip -6 r</code>: a second router has appeared. Which address?"},{id:"port",title:"Its MAC address is hidden in the address. Behind which port of `sw1` is it?",type:"answer_submitted",prompt:"Port",accept:["gi0/6","g0/6","gigabitethernet0/6","0/6","gi 0/6"],see:{t:"Where the last 64 bits come from",id:"s-where-the-last-64-bits-come-from"},near:[{k:"ans",v:"gi0/8",html:"That is 001b.2177.0001, the real router."}],hints:["<code>ip -6 n</code> shows the MAC address, too.","On sw1: <code>enable</code>, <code>show mac address-table</code>. The switch writes 0800.275b.11c3.","It is behind <strong>Gi0/6</strong>, the socket in the meeting room."],learnHtml:"In this address there is <code>ff:fe</code> in the middle. So it was made from a MAC address, and you can read it backwards: 08:00:27:5b:11:c3. It is not in the plan. The switch knows where it is.",answer:{v:"gi0/6"},titleHtml:"Its MAC address is hidden in the address. Behind which port of <code>sw1</code> is it?"},{id:"guard",title:"Forbid Router Advertisements on this port",detail:"The protection is called RA guard",type:"simulated_state",condition:"raguard(sw1, 6) && !raguard(sw1, 8)",see:{t:"RA guard",id:"s-ra-guard"},near:[{k:"if",cond:"raguard(sw1, 8)",html:"Careful, that is the port of the real router! Now nobody hears it. <code>interface Gi0/8</code>, <code>no ipv6 nd raguard</code>."},{k:"if",cond:"port(sw1, 6, off)",html:"That stops it for today. The task is to forbid it for good: <code>ipv6 nd raguard</code>."}],hints:["On sw1: <code>configure terminal</code>, <code>interface Gi0/6</code>.","The command belongs to <code>ipv6 nd</code>. Try <code>ipv6 nd ?</code>.","<code>ipv6 nd raguard</code>"],learnHtml:"You could switch off the port. But next week somebody else sits there. Better: no computer port may play router. The switch then drops every Router Advertisement that comes in there.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] interface Gi0/6","[sw1] ipv6 nd raguard"]},titleHtml:"Forbid Router Advertisements on this port",detailHtml:"The protection is called RA guard"},{id:"clean",title:"Your computer still believes the lie. Restart its connection, then ping `www.example` over IPv6",detail:'`sudo nmcli con up "Wired connection 1"`',type:"simulated_state",condition:"raguard(sw1, 6) && noroute6(pc1, default, fe80::a00:27ff:fe5b:11c3) && route6(pc1, default) && typed(/^sudo (nmcli|ip) /) && reach(pc1, 2001:db8:99::10)",see:{t:"RA guard",id:"s-ra-guard"},near:[{k:"cmd",re:"^nmcli con",fl:"",html:"Only the administrator may do this. Put <code>sudo</code> in front."},{k:"if",cond:"noroute6(pc1, default) && raguard(sw1, 6)",html:"One moment. Your computer has asked for a router, and the answer is on its way."},{k:"if",cond:"noroute6(pc1, default, fe80::a00:27ff:fe5b:11c3) && !reach(pc1, 2001:db8:99::10)",html:"The false route is gone, but the false address 2001:db8:66:... is still there. Restarting the connection removes both."}],hints:["<code>sudo nmcli con up &quot;Wired connection 1&quot;</code> restarts the connection.","Wait a second, look at <code>ip -6 r</code>, then ping.","<code>sudo nmcli con up &quot;Wired connection 1&quot;</code>, then <code>ping -6 -c 1 www.example</code>"],learnHtml:"The lie does not come in any more, but your computer remembers the old one until its time is over. Restart the connection. It forgets everything and asks again, and now only the real router answers.",answer:{cmds:['sudo nmcli con up "Wired connection 1"',"ping -6 -c 1 www.example"]},titleHtml:"Your computer still believes the lie. Restart its connection, then ping <code>www.example</code> over IPv6",detailHtml:"<code>sudo nmcli con up &quot;Wired connection 1&quot;</code>"}],flags:[],quiz:[{id:"q1",prompt:"How long is an IPv6 address?",options:["48 bits","128 bits","32 bits","256 bits"],correct:1,explanation:"Eight groups of 16 bits. IPv4 has 32 bits, and a MAC address 48.",promptHtml:"How long is an IPv6 address?",optionsHtml:["48 bits","128 bits","32 bits","256 bits"],explHtml:"Eight groups of 16 bits. IPv4 has 32 bits, and a MAC address 48."},{id:"q2",prompt:"Which address is only valid on your own cable?",options:["fe80::21b:21ff:fe3a:4f10","2001:db8:4:0:21b:21ff:fe3a:4f10","2001:db8:4::20","::1"],correct:0,explanation:"fe80:: marks a link-local address. No router passes it on. ::1 does not even leave the computer.",promptHtml:"Which address is only valid on your own cable?",optionsHtml:["fe80::21b:21ff:fe3a:4f10","2001:db8:4:0:21b:21ff:fe3a:4f10","2001:db8:4::20","::1"],explHtml:"fe80:: marks a link-local address. No router passes it on. ::1 does not even leave the computer."},{id:"q3",prompt:"How does a computer get its address with SLAAC?",options:["It buys one","The administrator types it","It takes its IPv4 address, and fills the rest of it up with zeros","It takes the prefix from the router, and makes the rest itself"],correct:3,explanation:"The router announces the first 64 bits in a Router Advertisement. The computer adds 64 bits of its own.",promptHtml:"How does a computer get its address with SLAAC?",optionsHtml:["It buys one","The administrator types it","It takes its IPv4 address, and fills the rest of it up with zeros","It takes the prefix from the router, and makes the rest itself"],explHtml:"The router announces the first 64 bits in a Router Advertisement. The computer adds 64 bits of its own."},{id:"q4",prompt:"What has replaced ARP in IPv6?",options:["DHCP","NAT","Nothing. MAC addresses are not needed","Neighbour Discovery, with ICMPv6 messages"],correct:3,explanation:"Neighbour Solicitation asks, Neighbour Advertisement answers. This is why nobody may block all of ICMPv6.",promptHtml:"What has replaced ARP in IPv6?",optionsHtml:["DHCP","NAT","Nothing. MAC addresses are not needed","Neighbour Discovery, with ICMPv6 messages"],explHtml:"Neighbour Solicitation asks, Neighbour Advertisement answers. This is why nobody may block all of ICMPv6."},{id:"q5",prompt:"A company says: we do not use IPv6, so we do not have to care. What is wrong with that?",options:["The computers speak it all the same, and nobody watches it","Nothing, because routers block IPv6 by themselves","IPv6 is required by law","IPv4 is switched off next year, and then the company is offline"],correct:0,explanation:"Windows, macOS and Linux have IPv6 switched on. A firewall that only knows rules for IPv4 leaves this door open.",promptHtml:"A company says: we do not use IPv6, so we do not have to care. What is wrong with that?",optionsHtml:["The computers speak it all the same, and nobody watches it","Nothing, because routers block IPv6 by themselves","IPv6 is required by law","IPv4 is switched off next year, and then the company is offline"],explHtml:"Windows, macOS and Linux have IPv6 switched on. A firewall that only knows rules for IPv4 leaves this door open."}],groups:[{title:"Addresses",checks:["own","short","local","mac"]},{title:"The router says hello",checks:["routing","addr","slaac","gateway"]},{title:"Out into the world",checks:["name","out"]},{title:"The second router",checks:["second","port","guard","clean"]}],walk:`<ol>
<li><code>ip -6 a</code>: fe80::21b:21ff:fe3a:4f10</li>
<li><code>cat ~/ipv6-plan.txt</code>: 2001:db8:4::20</li>
<li><code>ping -c 1 fe80::21b:21ff:fe3a:4f22%eth0</code></li>
<li><code>ip -6 n</code>: 00:1b:21:3a:4f:22</li>
<li>On r1: <code>enable</code>, <code>configure terminal</code>, <code>ipv6 unicast-routing</code></li>
<li><code>interface Gi0/0</code>, <code>ipv6 address 2001:db8:4::1/64</code></li>
<li><code>ip -6 a</code>: 2001:db8:4:0:21b:21ff:fe3a:4f10</li>
<li><code>ip -6 r</code>: default via fe80::21b:21ff:fe77:1</li>
<li><code>dig AAAA www.example +short</code>: 2001:db8:99::10</li>
<li><code>curl -6 http://www.example/</code></li>
<li><code>ip -6 r</code>: the second one is fe80::a00:27ff:fe5b:11c3</li>
<li>On sw1: <code>show mac address-table</code>: 0800.275b.11c3 is on Gi0/6</li>
<li><code>configure terminal</code>, <code>interface Gi0/6</code>, <code>ipv6 nd raguard</code></li>
<li><code>sudo nmcli con up &quot;Wired connection 1&quot;</code>, then <code>ping -6 -c 1 www.example</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read, write and shorten IPv6 addresses</li>
<li>Which kinds of addresses there are</li>
<li>How a computer finds its router and makes its own address</li>
<li>What replaced ARP</li>
<li>How somebody can abuse this, and how a switch stops it</li>
</ul>
<h2 id="s-why-a-new-version">Why a new version</h2>
<p>IPv4 has about 4.3 billion addresses. That was plenty in 1981, and it is far too few today. In 2011 the last large blocks were given out. Since then, most homes and offices hide many devices behind one address, with NAT.</p>
<p><strong>IPv6</strong> has addresses of <strong>128 bits</strong>. That is a number with 39 digits, enough for every device that will ever be built. It has been in use for years: large websites, mobile networks and many providers use it. IPv4 and IPv6 run side by side on the same cable. This is called <strong>dual stack</strong>.</p>
<p>The good news: nearly everything you have learned stays the same. Networks, prefixes, routes and gateways work as before. Only the addresses look different, and some helpers have new names.</p>
<h2 id="s-read-and-shorten-an-address">Read and shorten an address</h2>
<p>An address has <strong>eight groups</strong> of four hexadecimal digits, with colons in between.</p>
<pre><code>2001:0db8:0004:0000:0000:0000:0000:0020
</code></pre>
<p>Two rules make it shorter:</p>
<ol>
<li>Leave out the <strong>zeros at the beginning</strong> of each group: <code>0db8</code> becomes <code>db8</code>, <code>0004</code> becomes <code>4</code>, <code>0000</code> becomes <code>0</code>. Zeros at the end must stay: <code>0020</code> is <code>20</code> and not <code>2</code>.</li>
<li>Replace <strong>one</strong> row of groups that are only zeros by <code>::</code>. Only once in each address, or nobody knows how many groups are missing.</li>
</ol>
<pre><code>2001:db8:4:0:0:0:0:20       after rule 1
2001:db8:4::20              after rule 2
</code></pre>
<p>A single group of zeros stays a <code>0</code>. Tools use <code>::</code> only when at least two groups are missing. So you see 2001:db8:4:<strong>0</strong>:21b:21ff:fe3a:4f10, although a <code>::</code> in this place would be understood, too.</p>
<p>To make it long again, count the groups that you see, and fill up to eight. Capital and small letters mean the same. Tools write small ones.</p>
<p>In a web address, put brackets around it, because the colon also stands before the port: <code>http://[2001:db8:4::20]:80/</code></p>
<h3 id="s-the-prefix">The prefix</h3>
<p>As in IPv4, a slash says how many bits belong to the network. A normal network is always a <strong>/64</strong>: 64 bits for the network, 64 for the device. A company often gets a <strong>/48</strong>. That is room for 65,536 networks of this size. So nobody has to calculate small subnets any more.</p>
<h2 id="s-kinds-of-addresses">Kinds of addresses</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Begins with</th>
<th>Name</th>
<th>Valid</th>
</tr>
</thead>
<tbody><tr>
<td><code>fe80::</code></td>
<td><strong>Link-local</strong></td>
<td>Only on your own cable. Every card has one</td>
</tr>
<tr>
<td><code>2...</code> or <code>3...</code></td>
<td><strong>Global</strong></td>
<td>In the whole internet, like public IPv4 addresses</td>
</tr>
<tr>
<td><code>fd...</code></td>
<td><strong>Unique local</strong></td>
<td>Inside a company, like 10.0.0.0/8</td>
</tr>
<tr>
<td><code>ff02::1</code>, <code>ff02::2</code></td>
<td><strong>Multicast</strong></td>
<td>All devices, all routers on this cable</td>
</tr>
<tr>
<td><code>::1</code></td>
<td><strong>Loopback</strong></td>
<td>The computer itself, like 127.0.0.1</td>
</tr>
<tr>
<td><code>2001:db8:</code></td>
<td>Documentation</td>
<td>Only for examples, as in this lab</td>
</tr>
</tbody></table></div>
<p>There is no broadcast any more. Groups (multicast) have replaced it.</p>
<p>A card normally has <strong>several</strong> addresses: one link-local, and one or more global ones. That is not a fault.</p>
<h3 id="s-link-local-needs-the-card">Link-local needs the card</h3>
<p>fe80:: exists on every cable. If you use such an address, your computer has to know which card you mean. Write it behind a percent sign:</p>
<pre><code>ping -c 1 fe80::21b:21ff:fe3a:4f22%eth0
</code></pre>
<p>Without it, ping only says <code>connect: Invalid argument</code>.</p>
<p>On Windows a number stands there, such as <code>%11</code>.</p>
<h2 id="s-where-the-last-64-bits-come-from">Where the last 64 bits come from</h2>
<p>The classic way is called <strong>EUI-64</strong>. The card takes its MAC address, puts <code>ff:fe</code> in the middle, and flips one bit in the first byte.</p>
<pre><code>MAC address      00:1b:21:3a:4f:10
with ff:fe       00:1b:21:ff:fe:3a:4f:10
bit flipped      02:1b:21:ff:fe:3a:4f:10
as an address    fe80::21b:21ff:fe3a:4f10
</code></pre>
<p>So you can also read it backwards: take out <code>ff:fe</code>, and flip the bit back. fe80::<strong>a00:27</strong>ff:fe<strong>5b:11c3</strong> belongs to 08:00:27:5b:11:c3.</p>
<p>That is practical for administrators, and bad for privacy: the same last half follows the device into every network. So <strong>Windows, macOS, phones and most Linux desktops use random numbers today</strong>, and often a second, temporary address that changes every day. The computers in this lab use EUI-64, so that you can recognise them.</p>
<h2 id="s-neighbours-without-arp">Neighbours without ARP</h2>
<p>IPv6 does not use ARP. The job is done by <strong>Neighbour Discovery</strong>, with messages of ICMPv6:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>ICMPv6 type</th>
<th>Like</th>
</tr>
</thead>
<tbody><tr>
<td>Router Solicitation (RS)</td>
<td>133</td>
<td>Is there a router here?</td>
</tr>
<tr>
<td>Router Advertisement (RA)</td>
<td>134</td>
<td>I am a router, and this is our prefix</td>
</tr>
<tr>
<td>Neighbour Solicitation (NS)</td>
<td>135</td>
<td>ARP: who has this address?</td>
</tr>
<tr>
<td>Neighbour Advertisement (NA)</td>
<td>136</td>
<td>ARP: I have it, and this is my MAC address</td>
</tr>
</tbody></table></div>
<p>The question does not go to everybody, but to a small group that is worked out from the address. So most other devices are not disturbed.</p>
<pre><code>$ ip -6 n
fe80::21b:21ff:fe3a:4f22 dev eth0 lladdr 00:1b:21:3a:4f:22 REACHABLE
</code></pre>
<p>On Windows: <code>netsh interface ipv6 show neighbors</code>.</p>
<p>To see who is there, ask the group of all devices: <code>ping -c 2 ff02::1%eth0</code>. Linux computers and routers answer. The note <code>(DUP!)</code> only means that more than one answer came to the same question. Windows stays silent.</p>
<h2 id="s-how-a-computer-gets-its-address">How a computer gets its address</h2>
<ol>
<li>The card comes up, and gives itself a link-local address.</li>
<li>It asks the group of all routers: Router Solicitation.</li>
<li>The router answers with a <strong>Router Advertisement</strong>: our network is 2001:db8:4::/64, and I am the way out.</li>
<li>The computer puts the prefix and its own 64 bits together. Before it uses the address, it asks if somebody else has it.</li>
</ol>
<p>This is called <strong>SLAAC</strong>, stateless address autoconfiguration. No server keeps a list. Companies that want a list use DHCPv6 in addition.</p>
<p>The default route points to the <strong>link-local</strong> address of the router. This surprises people, but it is right: the next stop only has to be reachable on your own cable.</p>
<pre><code>$ ip -6 r
default via fe80::21b:21ff:fe77:1 dev eth0 proto ra metric 1024
</code></pre>
<h2 id="s-switch-it-on-at-the-router">Switch it on at the router</h2>
<pre><code>r1(config)# ipv6 unicast-routing
r1(config)# interface GigabitEthernet0/0
r1(config-if)# ipv6 address 2001:db8:4::1/64
</code></pre>
<p>Without the first line, the router has IPv6 addresses, but it forwards nothing and announces nothing. Notice that the length is written with a slash here, not as a mask.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>show ipv6 interface brief</code></td>
<td>Addresses of all interfaces</td>
</tr>
<tr>
<td><code>show ipv6 route</code></td>
<td>The routing table for IPv6</td>
</tr>
<tr>
<td><code>show ipv6 neighbors</code></td>
<td>The neighbours</td>
</tr>
</tbody></table></div>
<h2 id="s-names">Names</h2>
<p>An IPv4 address stands in DNS as an <strong>A</strong> record, an IPv6 address as <strong>AAAA</strong>, because it is four times as long.</p>
<pre><code>dig AAAA www.example +short
</code></pre>
<p>If a name has both, programs normally prefer IPv6. The <code>ping</code> of this lab takes IPv4 first, so write <code>-6</code> when you want IPv6: <code>ping -6</code>, <code>curl -6</code>, <code>traceroute -6</code>.</p>
<h2 id="s-ipv6-and-security">IPv6 and security</h2>
<p><strong>Everything has a public address.</strong> Without NAT, a device is reachable from the internet if the firewall allows it. NAT was never meant as protection, but many people relied on it. With IPv6, the firewall has to do this job alone, with its own rules for IPv6.</p>
<p><strong>The door that nobody watches.</strong> Systems have IPv6 switched on from the start. A company that &quot;does not use it&quot; has it all the same, and often nobody looks at it.</p>
<p><strong>False routers.</strong> Any device on the cable can send a Router Advertisement, and all computers believe it. Often this is an accident, such as a laptop that shares its connection. An attacker does it on purpose, and then sees the traffic, like with ARP spoofing. What you notice:</p>
<ul>
<li>a second <code>default</code> line in <code>ip -6 r</code></li>
<li>an address with a prefix that you do not know</li>
<li>IPv6 pages that hang, although IPv4 works</li>
</ul>
<p>Your computer now has two global addresses. If it sends with the one from the false prefix, the answer goes to a network that is not yours, and never arrives.</p>
<h3 id="s-ra-guard">RA guard</h3>
<p>A switch can check who may send Router Advertisements. On ports for computers they are forbidden, and only the port of the router may send them.</p>
<pre><code>sw1(config)# interface GigabitEthernet0/6
sw1(config-if)# ipv6 nd raguard
</code></pre>
<p>In a real network, you set this for all ports of computers at once. What a computer has already learned stays until its time is over. Restarting the connection makes it forget and ask again:</p>
<pre><code>sudo nmcli con up &quot;Wired connection 1&quot;
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4291" target="_blank" rel="noopener noreferrer">RFC 4291, IP Version 6 Addressing Architecture</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4861" target="_blank" rel="noopener noreferrer">RFC 4861, Neighbor Discovery for IP version 6</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6105" target="_blank" rel="noopener noreferrer">RFC 6105, IPv6 Router Advertisement Guard</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/119/final" target="_blank" rel="noopener noreferrer">NIST SP 800-119, Guidelines for the Secure Deployment of IPv6</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"facebooc",title:"A face in the address",story:"Hexadecimal has six letters, and people play with them. When Facebook got its IPv6 addresses, engineers noticed the words face:b00c in the middle. Others have used cafe, dead:beef and even c0ff:ee. It works because nobody reads addresses for fun, except you.",clue:"With the letters a to f, you can write words into an address. Try to ping one, with cafe, beef or face.",when:"tried(/^(ping6?|traceroute|curl) .*:(cafe|face|beef|f00d|babe|c0de|dead|b00c)\\b/i)",link:["Can IPv6 addresses be fun?","https://www.internetsociety.org/blog/2012/03/can-ipv6-addresses-be-fun/"],clueHtml:"With the letters a to f, you can write words into an address. Try to ping one, with cafe, beef or face."},{id:"ipv5",title:"The missing number five",story:"After IPv4 came IPv6. So where is IPv5? The number was taken: an experiment from 1979 for sending sound and pictures, the Internet Stream Protocol, marked its packets with a 5. It never became popular, but nobody could use the number again.",clue:"We have -4 and we have -6. What about the one in between?",when:"tried(/ipv5|^(ping|ip|curl|traceroute)5? .*-5\\b|^(ping|ip)5/i)",link:["What happened to all the other numbers?","https://www.arin.net/blog/2022/05/12/other-ip-version-numbers/"],clueHtml:"We have -4 and we have -6. What about the one in between?"},{id:"cake",title:"Please connect with us",story:"In 2009, two large providers did not exchange IPv6 traffic, so parts of the new internet could not see each other. At a conference, one of them, Hurricane Electric, brought a cake. The icing invited the other, Cogent, to connect. The cake was eaten. The dispute went on.",clue:"How do you persuade another network? With something sweet. Ask the network for it.",when:"tried(/cake/i)",link:["Peering Disputes Migrate to IPv6","https://www.datacenterknowledge.com/archives/2009/10/22/peering-disputes-migrate-to-ipv6"],clueHtml:"How do you persuade another network? With something sweet. Ask the network for it."}]},{schema_version:1,id:"13-vlans",title:"VLANs, many networks on one switch",summary:"Office, cameras and guests hang on the same switches, and everybody can reach everybody. Separate them without a single new cable, and then decide who may talk to whom.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["vlan","trunk","802.1q","segmentation","router on a stick"],objectives:["Explain why networks are separated","Create VLANs and assign ports","Connect switches with a trunk, and read a tag","Let a router connect VLANs"],standards:{nist:["SP 800-53 SC-7","SP 800-53 AC-4"],cis:["Control 12","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["netlab","sw1","sw2","r1","terminal","guest1","packets","guide"],open:["netlab"],banner:!1,notify:{title:"Three networks, please",body:"Mary: a visitor told me that he could see our computers from the guest socket. That must not happen. Please separate office, cameras and guests. The plan is in your home folder.",icon:"netsw"},files:[{path:"/home/learner/vlan-plan.txt",content:`VLAN plan
=========
VLAN  Name      Network          Router
10    office    10.20.10.0/24    10.20.10.1
20    cameras   10.20.20.0/24    10.20.20.1
30    guests    (internet only, comes later. No way into the house!)

Switch  Port    What                VLAN
sw1     Gi0/1   pc1, office         10
sw1     Gi0/2   socket, office      10
sw1     Gi0/3   cam1, camera        20
sw1     Gi0/4   nothing             off
sw1     Gi0/5   socket for guests   30
sw1     Gi0/6   nothing             off
sw1     Gi0/7   to sw2              trunk
sw1     Gi0/8   to the router r1    trunk

sw2 was set up by a colleague. Only its port to sw1 (Gi0/7) is still missing.
`,age:1}],net:{me:"pc1",title:"One switch for everything",about:"Everything is in one network. That should change.",lock:!0,ports:!0,packets:{ports:["sw1:7"]},devices:{pc1:{type:"pc",at:[100,80],ip:"10.20.10.21/24",gw:"10.20.10.1",info:"Your computer",hosts:{pc2:"10.20.10.22",nvr1:"10.20.20.10",cam1:"10.20.20.77"}},cam1:{type:"camera",at:[100,220],ip:"10.20.20.77/24",gw:"10.20.20.1",info:"A camera in the yard"},guest1:{type:"laptop",at:[100,360],ip:"10.20.10.66/24",info:"The laptop of a visitor. It has given itself an address of the office"},sw1:{type:"switch",at:[310,220],info:"The switch on the ground floor"},sw2:{type:"switch",at:[530,220],vlans:{"10":"office","20":"cameras","30":"guests"},access:{"1":10,"3":20},shut:[2,4,5,6,8],info:"The switch on the first floor"},r1:{type:"router",at:[310,60],ifs:{eth0:{ip:[]},eth1:{up:!1}},info:"The router"},pc2:{type:"pc",at:[690,130],os:"windows",user:"paige",ip:"10.20.10.22/24",gw:"10.20.10.1",info:"The computer of Paige"},nvr1:{type:"server",at:[690,330],ip:"10.20.20.10/24",gw:"10.20.20.1",info:"Records the pictures of the cameras",services:{http:{body:`Recorder: 3 cameras, all fine
`}}}},cables:["pc1 sw1:1","cam1 sw1:3","guest1 sw1:5","sw1:7 sw2:7","sw1:8 r1:eth0","pc2 sw2:1","nvr1 sw2:3"]}},checks:[{id:"flat",title:"Is it true? From the laptop of the visitor, `guest1`, ping your computer `10.20.10.21`",type:"simulated_state",condition:"pinged(guest1, pc1)",see:{t:"Why separate at all",id:"s-why-separate-at-all"},near:[{k:"if",cond:"pinged(pc1, guest1)",html:"That was from your computer to him. Do it the other way round, in the window of guest1."}],hints:["The icon <code>guest1</code> on the desktop is the command line of his laptop.","<code>ping -c 1</code> and the address of your computer.","On guest1: <code>ping -c 1 10.20.10.21</code>"],learnHtml:"The visitor has given his laptop an address of the office. Nobody stopped him. Check whether his story is true, before you change anything. Then you can compare afterwards.",answer:{cmds:["[guest1] ping -c 1 10.20.10.21"]},titleHtml:"Is it true? From the laptop of the visitor, <code>guest1</code>, ping your computer <code>10.20.10.21</code>"},{id:"before",title:"Look at the VLANs of `sw1`. In which VLAN are all ports now?",type:"answer_submitted",prompt:"Number",accept:["1","one","vlan 1","default"],see:{t:"One switch, several networks",id:"s-one-switch-several-networks"},near:[{k:"ans",v:"1002",html:"These four lines belong to old techniques. Where do the ports stand?"},{k:"ans",v:"8",html:"That is the number of ports. In which VLAN are they?"}],hints:["On sw1, the command begins with <code>show vlan</code>.","<code>show vlan brief</code>. Which line has the ports Gi0/1 to Gi0/8?","They all stand in the line with the number <strong>1</strong>, which is called default."],learnHtml:"A new switch puts all its ports into the same VLAN. So everything that you plug in is in one network, no matter who it is.",answer:{v:"1"},titleHtml:"Look at the VLANs of <code>sw1</code>. In which VLAN are all ports now?"},{id:"make",title:"Create the VLANs `10`, `20` and `30` on `sw1`, with the names from `~/vlan-plan.txt`",type:"simulated_state",condition:'devLike(sw1, /"10":"office"/i) && devLike(sw1, /"20":"cameras"/i) && devLike(sw1, /"30":"guests"/i)',see:{t:"One switch, several networks",id:"s-one-switch-several-networks"},near:[{k:"if",cond:"hasvlan(sw1, 10) && hasvlan(sw1, 20) && hasvlan(sw1, 30) && !devLike(sw1, /office.*cameras.*guests/i)",html:"The numbers are there. Now the names: <code>vlan 10</code>, <code>name office</code>, and so on. Spelling counts."}],hints:["<code>cat ~/vlan-plan.txt</code>. Then on sw1: <code>enable</code>, <code>configure terminal</code>.","<code>vlan 10</code> creates it, and brings you into its settings. There you type <code>name office</code>.","<code>vlan 10</code>, <code>name office</code>, <code>vlan 20</code>, <code>name cameras</code>, <code>vlan 30</code>, <code>name guests</code>"],learnHtml:"First the switch has to know the new VLANs. A VLAN has a number and a name. The number is what counts, the name is for people. The plan has both.",answer:{cmds:["cat ~/vlan-plan.txt","[sw1] enable","[sw1] configure terminal","[sw1] vlan 10","[sw1] name office","[sw1] vlan 20","[sw1] name cameras","[sw1] vlan 30","[sw1] name guests"]},titleHtml:"Create the VLANs <code>10</code>, <code>20</code> and <code>30</code> on <code>sw1</code>, with the names from <code>~/vlan-plan.txt</code>"},{id:"office",title:"Put the ports Gi0/1 and Gi0/2 into the VLAN of the office",type:"simulated_state",condition:"vlan(sw1, 1, 10) && vlan(sw1, 2, 10)",see:{t:"One switch, several networks",id:"s-one-switch-several-networks"},near:[{k:"if",cond:"vlan(sw1, 1, 10) && !vlan(sw1, 2, 10)",html:"Gi0/1 is done. Gi0/2 belongs to the office, too."}],hints:["<code>interface range Gi0/1 - 2</code> chooses both ports.","The commands begin with <code>switchport</code>. One sets the mode, one the VLAN.","<code>switchport mode access</code>, <code>switchport access vlan 10</code>"],learnHtml:"A port for a single computer is an access port. It belongs to exactly one VLAN. You can set several ports together with <code>interface range</code>.",answer:{cmds:["[sw1] interface range Gi0/1 - 2","[sw1] switchport mode access","[sw1] switchport access vlan 10"]},titleHtml:"Put the ports Gi0/1 and Gi0/2 into the VLAN of the office"},{id:"others",title:"Put the camera on Gi0/3 and the guest socket Gi0/5 into their VLANs",type:"simulated_state",condition:"vlan(sw1, 3, 20) && vlan(sw1, 5, 30)",see:{t:"One switch, several networks",id:"s-one-switch-several-networks"},near:[{k:"if",cond:"vlan(sw1, 3, 30) || vlan(sw1, 5, 20)",html:"You have mixed them up. The camera on Gi0/3 is 20, the guests on Gi0/5 are 30."}],hints:["One interface after the other: Gi0/3 for the camera, Gi0/5 for the guests.","The numbers are in the plan: 20 and 30.","<code>interface Gi0/3</code>, <code>switchport access vlan 20</code>, then <code>interface Gi0/5</code>, <code>switchport access vlan 30</code>"],learnHtml:"Now the camera and the visitor. As soon as you have finished, three separate networks run on the same switch, and no cable was moved.",answer:{cmds:["[sw1] interface Gi0/3","[sw1] switchport mode access","[sw1] switchport access vlan 20","[sw1] interface Gi0/5","[sw1] switchport mode access","[sw1] switchport access vlan 30"]},titleHtml:"Put the camera on Gi0/3 and the guest socket Gi0/5 into their VLANs"},{id:"apart",title:"Repeat the ping from `guest1`. Now it must fail",type:"simulated_state",condition:"vlan(sw1, 1, 10) && vlan(sw1, 5, 30) && pingfail(guest1, pc1) && noreach(guest1, pc1)",see:{t:"Check your work",id:"s-check-your-work"},near:[{k:"if",cond:"reach(guest1, pc1)",html:"It still works. Compare <code>show vlan brief</code> with the plan: Gi0/1 is 10, Gi0/5 is 30."}],hints:["The same command as at the beginning, in the window of guest1.","On guest1: <code>ping -c 1 10.20.10.21</code>","You should read: Destination Host Unreachable."],learnHtml:"Always test that the forbidden thing really fails. The laptop asks with ARP for your computer. The question is a broadcast, and it stays in VLAN 30. So nobody answers, although the address would fit.",answer:{cmds:["[guest1] ping -c 1 10.20.10.21"]},titleHtml:"Repeat the ping from <code>guest1</code>. Now it must fail"},{id:"trunk",title:"`pc1` has lost `pc2` on the other switch. Make the cable between the switches a **trunk**, on both ends",type:"simulated_state",condition:"trunk(sw1, 7, 10, 20) && trunk(sw2, 7, 10, 20) && reach(pc1, pc2)",see:{t:"Trunks: many VLANs on one cable",id:"s-trunks-many-vlans-on-one-cable"},near:[{k:"if",cond:"trunk(sw1, 7) && notrunk(sw2, 7)",html:"One end is ready. sw2 needs the same setting on its Gi0/7."},{k:"if",cond:"vlan(sw1, 7, 10)",html:"That would carry only the office. The cameras have to pass, too. Use <code>switchport mode trunk</code>."}],hints:["On sw1 and on sw2, choose the interface Gi0/7.","The mode is called <code>trunk</code>.","On both switches: <code>interface Gi0/7</code>, <code>switchport mode trunk</code>"],learnHtml:"Your computer is in VLAN 10 now, but the cable to sw2 is still in VLAN 1. So the colleagues upstairs are gone. This one cable has to carry all VLANs. That is a trunk, and it needs the same setting at both ends.",answer:{cmds:["[sw1] interface Gi0/7","[sw1] switchport mode trunk","[sw2] enable","[sw2] configure terminal","[sw2] interface Gi0/7","[sw2] switchport mode trunk"]},titleHtml:"<code>pc1</code> has lost <code>pc2</code> on the other switch. Make the cable between the switches a <strong>trunk</strong>, on both ends"},{id:"tag",title:"Record on `sw1: Gi0/7`, ping `pc2`, and open the ICMP packet. Which **Type** stands in the line Ethernet II now?",type:"answer_submitted",prompt:"Number, 0x....",accept:["0x8100","8100","802.1q","802.1q virtual lan (0x8100)","vlan (0x8100)"],see:{t:"See a tag",id:"s-see-a-tag"},near:[{k:"ans",v:"0x0800",html:"That comes after the tag, in the line 802.1Q Virtual LAN. What stands in Ethernet II itself?"},{k:"ans",v:"10",html:"That is the number of the VLAN, right. The question is about the Type in the line Ethernet II."}],hints:["In the Packet Viewer, double-click <code>sw1: Gi0/7</code>. It stands below, at the other devices.","Then <code>ping -c 1 pc2</code> in the Terminal. Click the ICMP packet, and open Ethernet II.","Type: 802.1Q Virtual LAN (<strong>0x8100</strong>). The next line says ID: 10."],learnHtml:"How does sw2 know to which VLAN a frame belongs? sw1 writes it into the frame. Record on the cable between them, and compare the frame with what you know from the lab about layers.",answer:{v:"0x8100"},titleHtml:"Record on <code>sw1: Gi0/7</code>, ping <code>pc2</code>, and open the ICMP packet. Which <strong>Type</strong> stands in the line Ethernet II now?"},{id:"limit",title:"Allow only the VLANs `10,20,30` on the trunk, on both switches",type:"simulated_state",condition:"trunk(sw1, 7, 10, 20, 30) && trunk(sw2, 7, 10, 20, 30) && notrunk(sw1, 7, 1) && notrunk(sw2, 7, 1)",see:{t:"Trunks: many VLANs on one cable",id:"s-trunks-many-vlans-on-one-cable"},near:[{k:"if",cond:"notrunk(sw1, 7, 1) && !notrunk(sw2, 7, 1)",html:"sw1 is done. Now the same on sw2."},{k:"cmd",re:"^sw\\w* tr\\w* al\\w* vl\\w* \\d+$",fl:"",html:"This allows only a single VLAN, and removes the others. Write all three: <code>10,20,30</code>."}],hints:["The command begins with <code>switchport trunk allowed</code>.","Write the numbers with commas and without spaces.","On both switches, in <code>interface Gi0/7</code>: <code>switchport trunk allowed vlan 10,20,30</code>"],learnHtml:"A trunk carries all VLANs as long as you do not limit it, also those that somebody creates tomorrow. Allow only what is needed. VLAN 1 is not on the list, because nobody should be there.",answer:{cmds:["[sw1] interface Gi0/7","[sw1] switchport trunk allowed vlan 10,20,30","[sw2] interface Gi0/7","[sw2] switchport trunk allowed vlan 10,20,30"]},titleHtml:"Allow only the VLANs <code>10,20,30</code> on the trunk, on both switches"},{id:"stick",title:"Office and cameras need a router. Make Gi0/8 of `sw1` a trunk, too, but only for `10,20`",type:"simulated_state",condition:"trunk(sw1, 8, 10, 20) && notrunk(sw1, 8, 1) && notrunk(sw1, 8, 30)",see:{t:"A router between VLANs",id:"s-a-router-between-vlans"},near:[{k:"if",cond:"trunk(sw1, 8, 30)",html:"VLAN 30 must not reach the router. <code>switchport trunk allowed vlan 10,20</code>"}],hints:["The cable to r1 is on Gi0/8 of sw1.","The same two commands as before, but only with 10 and 20.","<code>interface Gi0/8</code>, <code>switchport mode trunk</code>, <code>switchport trunk allowed vlan 10,20</code>"],learnHtml:"Office and cameras are two networks now, and between networks there has to be a router. It is connected with a single cable. So this cable becomes a trunk, too. The guests are missing here on purpose.",answer:{cmds:["[sw1] interface Gi0/8","[sw1] switchport mode trunk","[sw1] switchport trunk allowed vlan 10,20"]},titleHtml:"Office and cameras need a router. Make Gi0/8 of <code>sw1</code> a trunk, too, but only for <code>10,20</code>"},{id:"sub",title:"Give `r1` one interface for each: Gi0/0.10 for VLAN 10, and Gi0/0.20 for VLAN 20",detail:"Addresses: see the plan",type:"simulated_state",condition:"addr(r1, 10.20.10.1/24) && addr(r1, 10.20.20.1/24) && reach(pc1, 10.20.10.1) && reach(nvr1, 10.20.20.1)",see:{t:"A router between VLANs",id:"s-a-router-between-vlans"},near:[{k:"cmd",re:"^ip addr\\w* 10\\.20\\.[12]0\\.1$",fl:"",html:"The mask is missing. Write 255.255.255.0 behind the address."},{k:"if",cond:"addr(r1, 10.20.10.1/24) && !addr(r1, 10.20.20.1/24)",html:"VLAN 10 is ready. Now Gi0/0.20 with the address 10.20.20.1."}],hints:["On r1: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/0.10</code>","First <code>encapsulation dot1q 10</code>, then the address with a mask of 255.255.255.0. After that, the same for 20.","<code>interface Gi0/0.20</code>, <code>encapsulation dot1q 20</code>, <code>ip address 10.20.20.1 255.255.255.0</code>"],learnHtml:"The router has one cable, but it needs a foot in both networks. So you split the interface into two subinterfaces. Each gets the number of its VLAN and an address. This address is the gateway of the computers there.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] interface Gi0/0.10","[r1] encapsulation dot1q 10","[r1] ip address 10.20.10.1 255.255.255.0","[r1] interface Gi0/0.20","[r1] encapsulation dot1q 20","[r1] ip address 10.20.20.1 255.255.255.0"]},titleHtml:"Give <code>r1</code> one interface for each: Gi0/0.10 for VLAN 10, and Gi0/0.20 for VLAN 20",detailHtml:"Addresses: see the plan"},{id:"across",title:"Reach the recorder `nvr1` in the other VLAN from `pc1`",type:"simulated_state",condition:"pinged(pc1, nvr1) || typed(/^curl .*(nvr1|10\\.20\\.20\\.10)/)",see:{t:"A router between VLANs",id:"s-a-router-between-vlans"},near:[{k:"if",cond:"pingfail(pc1, nvr1) && !reach(pc1, 10.20.10.1)",html:"Your computer does not even reach its gateway. Look at Gi0/8 of sw1 and at Gi0/0.10 of r1."}],hints:["<code>ping -c 1 nvr1</code> in the Terminal.","If it does not work, test step by step: first the gateway 10.20.10.1, then 10.20.20.1.","<code>ping -c 1 nvr1</code>, or <code>curl http://nvr1/</code>"],learnHtml:"Your computer is in VLAN 10, the recorder in VLAN 20 on the other switch. The packet goes to the router with the tag 10, and comes back on the same cable with the tag 20.",answer:{cmds:["ping -c 1 nvr1"]},titleHtml:"Reach the recorder <code>nvr1</code> in the other VLAN from <code>pc1</code>"},{id:"hop",title:"Which device carries the packets from one VLAN to the other? Give the address in line 1 of `traceroute -n nvr1`",type:"answer_submitted",prompt:"IP address",accept:["10.20.10.1"],see:{t:"A router between VLANs",id:"s-a-router-between-vlans"},near:[{k:"ans",v:"10.20.20.1",html:"That is the same router, but seen from the other side. What does line 1 say?"},{k:"ans",v:"10.20.20.10",html:"That is the recorder itself, the last line."}],hints:["<code>traceroute -n nvr1</code>","The first line is the first router.","<strong>10.20.10.1</strong>, the router r1 with its address in your VLAN."],learnHtml:"Although both are on the same switches, every packet makes a detour over the router. That is wanted. This is the place where somebody can check it, with a firewall.",answer:{v:"10.20.10.1"},titleHtml:"Which device carries the packets from one VLAN to the other? Give the address in line 1 of <code>traceroute -n nvr1</code>"},{id:"unused",title:"Switch off the ports of `sw1` that nobody uses, Gi0/4 and Gi0/6",type:"simulated_state",condition:"port(sw1, 4, off) && port(sw1, 6, off)",see:{t:"Tricks, and what helps",id:"s-tricks-and-what-helps"},near:[{k:"if",cond:"port(sw1, 5, off)",html:"Gi0/5 is the socket for the guests. Switch it on again: <code>interface Gi0/5</code>, <code>no shutdown</code>."}],hints:["You can choose both together with <code>interface range</code>.","<code>interface range Gi0/4, Gi0/6</code>","<code>interface range Gi0/4, Gi0/6</code>, then <code>shutdown</code>"],learnHtml:"Two ports are free, and they are still in VLAN 1 and switched on. Whoever plugs in there would at least hear something. A port that nobody needs is switched off. If you need it, it takes ten seconds to switch it on.",answer:{cmds:["[sw1] interface range Gi0/4, Gi0/6","[sw1] shutdown"]},titleHtml:"Switch off the ports of <code>sw1</code> that nobody uses, Gi0/4 and Gi0/6"}],flags:[],quiz:[{id:"q1",prompt:"What is a VLAN?",options:["A separate network on the same switches","A wireless network","A faster cable","A kind of virus"],correct:0,explanation:"Ports of the same VLAN form one network. Broadcasts stay inside. For the devices it is as if each VLAN had its own switch.",promptHtml:"What is a VLAN?",optionsHtml:["A separate network on the same switches","A wireless network","A faster cable","A kind of virus"],explHtml:"Ports of the same VLAN form one network. Broadcasts stay inside. For the devices it is as if each VLAN had its own switch."},{id:"q2",prompt:"What is the difference between an access port and a trunk?",options:["A trunk is only for telephones","An access port belongs to one VLAN, a trunk carries several","There is none","An access port needs a password, and a trunk works without one"],correct:1,explanation:"Computers hang on access ports. Trunks connect switches and routers, and mark each frame with the number of its VLAN.",promptHtml:"What is the difference between an access port and a trunk?",optionsHtml:["A trunk is only for telephones","An access port belongs to one VLAN, a trunk carries several","There is none","An access port needs a password, and a trunk works without one"],explHtml:"Computers hang on access ports. Trunks connect switches and routers, and mark each frame with the number of its VLAN."},{id:"q3",prompt:"Two computers on the same switch are in VLAN 10 and VLAN 20. How do they reach each other?",options:["Never","Only with Wi-Fi","Directly, because the switch knows both of them","Only through a router or firewall"],correct:3,explanation:"Exactly that is the point. At the router you can decide, with rules, what may pass.",promptHtml:"Two computers on the same switch are in VLAN 10 and VLAN 20. How do they reach each other?",optionsHtml:["Never","Only with Wi-Fi","Directly, because the switch knows both of them","Only through a router or firewall"],explHtml:"Exactly that is the point. At the router you can decide, with rules, what may pass."},{id:"q4",prompt:"Why should VLAN 1 not be used for computers?",options:["Every port is in it from the start","It is only for cameras","It is slower","It is reserved for the provider of the internet line"],correct:0,explanation:"A new or forgotten port would be in the middle of your network. Use your own numbers, and switch unused ports off.",promptHtml:"Why should VLAN 1 not be used for computers?",optionsHtml:["Every port is in it from the start","It is only for cameras","It is slower","It is reserved for the provider of the internet line"],explHtml:"A new or forgotten port would be in the middle of your network. Use your own numbers, and switch unused ports off."},{id:"q5",prompt:"An attacker has taken over a camera. What does the separation bring?",options:["Nothing","The camera repairs itself","He has to get past the router for everything else","The switch notices it, and switches the camera off at once"],correct:2,explanation:"Moving on from one device to the next is called lateral movement. Segmentation makes it hard and visible.",promptHtml:"An attacker has taken over a camera. What does the separation bring?",optionsHtml:["Nothing","The camera repairs itself","He has to get past the router for everything else","The switch notices it, and switches the camera off at once"],explHtml:"Moving on from one device to the next is called lateral movement. Segmentation makes it hard and visible."}],groups:[{title:"One big network",checks:["flat","before"]},{title:"Three networks",checks:["make","office","others","apart"]},{title:"Two switches",checks:["trunk","tag","limit"]},{title:"The way between them",checks:["stick","sub","across","hop","unused"]}],walk:`<ol>
<li>On guest1: <code>ping -c 1 10.20.10.21</code></li>
<li>On sw1: <code>show vlan brief</code>: all in VLAN 1</li>
<li><code>enable</code>, <code>configure terminal</code>, <code>vlan 10</code>, <code>name office</code>, <code>vlan 20</code>, <code>name cameras</code>, <code>vlan 30</code>, <code>name guests</code></li>
<li><code>interface range Gi0/1 - 2</code>, <code>switchport mode access</code>, <code>switchport access vlan 10</code></li>
<li><code>interface Gi0/3</code>, <code>switchport access vlan 20</code>, <code>interface Gi0/5</code>, <code>switchport access vlan 30</code></li>
<li>On guest1: <code>ping -c 1 10.20.10.21</code>: Destination Host Unreachable</li>
<li>On sw1 and sw2: <code>interface Gi0/7</code>, <code>switchport mode trunk</code></li>
<li>In the Packet Viewer, double-click <code>sw1: Gi0/7</code>, <code>ping -c 1 pc2</code>: Type 802.1Q Virtual LAN (0x8100)</li>
<li>On both: <code>switchport trunk allowed vlan 10,20,30</code></li>
<li>On sw1: <code>interface Gi0/8</code>, <code>switchport mode trunk</code>, <code>switchport trunk allowed vlan 10,20</code></li>
<li>On r1: <code>interface Gi0/0.10</code>, <code>encapsulation dot1q 10</code>, <code>ip address 10.20.10.1 255.255.255.0</code>, and the same for 20</li>
<li><code>ping -c 1 nvr1</code></li>
<li><code>traceroute -n nvr1</code>: 10.20.10.1</li>
<li>On sw1: <code>interface range Gi0/4, Gi0/6</code>, <code>shutdown</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why networks are cut into parts</li>
<li>How a switch becomes several switches</li>
<li>What a trunk is, and what a tagged frame looks like</li>
<li>How a router connects VLANs, and who decides what may pass</li>
<li>Which settings protect you against tricks</li>
</ul>
<h2 id="s-why-separate-at-all">Why separate at all</h2>
<p>In a flat network, every device can talk to every other one. That is comfortable, also for an attacker. If he gets into the camera in the yard, he can try the computer of the accountant next.</p>
<p>Separating a network into parts is called <strong>segmentation</strong>. It brings three things:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Security</strong></td>
<td>A break-in stays in one part. The way to the others leads through a point where you can check</td>
</tr>
<tr>
<td><strong>Less noise</strong></td>
<td>Broadcasts, such as ARP, reach only the devices of the same part</td>
</tr>
<tr>
<td><strong>Order</strong></td>
<td>Rules can be written for groups: &quot;guests only to the internet&quot;</td>
</tr>
</tbody></table></div>
<p>Typical parts: office, servers, printers, cameras and machines, telephones, guests, and one for the administration of switches and routers.</p>
<h2 id="s-one-switch-several-networks">One switch, several networks</h2>
<p>You could buy one switch for each part. It is cheaper with <strong>VLANs</strong> (virtual LAN). You tell the switch which port belongs to which VLAN. Frames never leave their VLAN. For the devices it looks as if they were on different switches.</p>
<p>A VLAN has a <strong>number</strong> from 1 to 4094 and a name. From the start, all ports are in <strong>VLAN 1</strong>. The numbers 1002 to 1005 in the list are left over from old techniques.</p>
<p>The devices know nothing about it. A computer sends normal frames, and the port decides. That is why a visitor gains nothing by giving himself an address of the office: his frames never get there.</p>
<pre><code>sw1# show vlan brief

VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Gi0/4, Gi0/6
10   office                           active    Gi0/1, Gi0/2
20   cameras                          active    Gi0/3
30   guests                           active    Gi0/5
</code></pre>
<h3 id="s-create-a-vlan">Create a VLAN</h3>
<pre><code>sw1(config)# vlan 10
sw1(config-vlan)# name office
</code></pre>
<h3 id="s-put-a-port-into-it">Put a port into it</h3>
<p>A port for one VLAN is called an <strong>access port</strong>.</p>
<pre><code>sw1(config)# interface GigabitEthernet0/1
sw1(config-if)# switchport mode access
sw1(config-if)# switchport access vlan 10
</code></pre>
<p>For several ports at once: <code>interface range Gi0/1 - 2</code>.</p>
<p>Normally each VLAN gets its own IP network. The number of the VLAN often appears in the address, here 10.20.<strong>10</strong>.0/24 for VLAN 10. That is not a rule, but it helps people.</p>
<h2 id="s-trunks-many-vlans-on-one-cable">Trunks: many VLANs on one cable</h2>
<p>Office computers hang on both switches. Do you need one cable for each VLAN between them? No. A <strong>trunk</strong> carries many VLANs. So that the other switch knows where a frame belongs, the sender puts a <strong>tag</strong> into it. The standard is <strong>IEEE 802.1Q</strong>, often written dot1q.</p>
<pre><code>without a tag   | to | from | Type 0x0800 | IP packet ...
with a tag      | to | from | 0x8100 | VLAN 10 | Type 0x0800 | IP packet ...
</code></pre>
<p>The tag has 4 bytes. The first two are always <strong>0x8100</strong>: &quot;a tag follows&quot;. 12 of the other bits are the number of the VLAN. The last switch takes the tag out again, before the frame goes to a computer.</p>
<pre><code>sw1(config)# interface GigabitEthernet0/7
sw1(config-if)# switchport mode trunk
sw1(config-if)# switchport trunk allowed vlan 10,20,30
</code></pre>
<p>Both ends must have the same settings. <code>show interfaces trunk</code> shows them. If one side is a trunk and the other an access port, only one VLAN gets through, or none.</p>
<p>Other makers use other words for the same thing: an access port is an <strong>untagged</strong> port, and a trunk carries <strong>tagged</strong> VLANs.</p>
<h3 id="s-the-native-vlan">The native VLAN</h3>
<p>One VLAN may travel on a trunk without a tag. It is called the <strong>native VLAN</strong>, and normally it is VLAN 1. Use a number for it that has no devices: <code>switchport trunk native vlan 999</code>, on both ends.</p>
<h3 id="s-see-a-tag">See a tag</h3>
<p>In the Packet Viewer of this lab, you can record on the cable between the switches, <code>sw1: Gi0/7</code>. Real life is harder: a computer sees no tags on its own port. Administrators connect a computer to a <strong>mirror port</strong>, or put a small device called a tap into the cable.</p>
<h2 id="s-a-router-between-vlans">A router between VLANs</h2>
<p>Two VLANs are two networks. Between them, there is no way without a router. A router with one cable is enough, if this cable is a trunk. This is called <strong>router on a stick</strong>. The router gets one <strong>subinterface</strong> for each VLAN:</p>
<pre><code>r1(config)# interface GigabitEthernet0/0.10
r1(config-subif)# encapsulation dot1q 10
r1(config-subif)# ip address 10.20.10.1 255.255.255.0
</code></pre>
<p>First the tag, then the address. The number behind the dot is only a name, but everybody uses the VLAN number. The computers use this address as their gateway.</p>
<p>Large companies use a switch that can route by itself (a <strong>layer 3 switch</strong>), or let the <strong>firewall</strong> do it. That is the best place for security: every packet from one VLAN to another passes it.</p>
<p><strong>Important:</strong> a router without rules connects everything again. The VLANs then bring order, but no protection. In this lab, the guests are safe because VLAN 30 does not reach the router. For office and cameras, the next step would be a rule: the office may open connections to the recorder, the cameras may not open any to the office. How to write such rules is the subject of the module about firewalls.</p>
<h2 id="s-tricks-and-what-helps">Tricks, and what helps</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Trick</th>
<th>How it works</th>
<th>What helps</th>
</tr>
</thead>
<tbody><tr>
<td>Plugging in somewhere</td>
<td>A free socket leads into VLAN 1</td>
<td>Switch unused ports off, or put them into a VLAN that leads nowhere</td>
</tr>
<tr>
<td>Pretending to be a switch</td>
<td>Some switches agree on a trunk with whoever asks. Then the attacker gets all VLANs</td>
<td><code>switchport mode access</code> on every port for computers. On many devices also <code>switchport nonegotiate</code></td>
</tr>
<tr>
<td>Two tags in one frame</td>
<td>The first switch removes one tag, the second reads the other. It works only one way, and only from the native VLAN</td>
<td>A native VLAN without devices</td>
</tr>
<tr>
<td>Attacking the gate</td>
<td>The router or firewall is reachable from all VLANs</td>
<td>Allow its administration only from one VLAN</td>
</tr>
</tbody></table></div>
<p>Jumping from one VLAN into another is called <strong>VLAN hopping</strong>. On switches with proper settings it does not work.</p>
<h2 id="s-check-your-work">Check your work</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td><code>show vlan brief</code></td>
<td>Which port is in which VLAN?</td>
</tr>
<tr>
<td><code>show interfaces trunk</code></td>
<td>Which VLANs travel on which trunk?</td>
</tr>
<tr>
<td><code>show interfaces status</code></td>
<td>What is connected, off, or a trunk?</td>
</tr>
<tr>
<td><code>show mac address-table</code></td>
<td>In which VLAN did the switch see this device?</td>
</tr>
</tbody></table></div>
<p>And always test both sides: does what should work still work, and does what must not work really fail?</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://standards.ieee.org/ieee/802.1Q/10323/" target="_blank" rel="noopener noreferrer">IEEE 802.1Q, Bridges and Bridged Networks</a></li>
<li><a href="https://www.cisa.gov/resources-tools/resources/layering-network-security-through-segmentation-infographic" target="_blank" rel="noopener noreferrer">CISA: Layering Network Security Through Segmentation</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/207/final" target="_blank" rel="noopener noreferrer">NIST SP 800-207, Zero Trust Architecture</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"hvac",title:"In through the air conditioning",story:"In 2013, thieves copied 40 million payment cards from the American shop chain Target. They began at a small company that looked after the cooling and heating, and had access for its invoices. From there they got as far as the tills. Nobody had kept the networks apart.",clue:"Somebody has to look after the cooling. Is there a heating or an air conditioning in this network?",when:"tried(/hvac|heating|cooling|aircon/i)",link:["Target hackers broke in via HVAC company","https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/"],clueHtml:"Somebody has to look after the cooling. Is there a heating or an air conditioning in this network?"},{id:"algorhyme",title:"A graph as lovely as a tree",story:"In 1985, Radia Perlman was given a week to stop frames from running in circles. She needed one day for the spanning tree, and used the rest of the week for a poem about it. It begins: I think that I shall never see a graph more lovely than a tree.",clue:"Both switches keep a tree. Ask one of them to show it.",when:"typed(/^(do )?sho?w? span/i)",link:["Radia Perlman","https://en.wikipedia.org/wiki/Radia_Perlman"],clueHtml:"Both switches keep a tree. Ask one of them to show it."},{id:"fullhouse",title:"4094 is not enough for a cloud",story:"The number of a VLAN has 12 bits. In 1998 that seemed plenty for one house. Then came clouds with a hundred thousand customers, and each wanted a network of its own. So the successor VXLAN has 24 bits, for more than 16 million networks.",clue:"How far do the numbers go? Create a VLAN that is too large.",when:"tried(/^vlan (409[5-9]|[5-9]\\d{3}|\\d{5,})$/i)",link:["RFC 7348, VXLAN","https://www.rfc-editor.org/rfc/rfc7348"],clueHtml:"How far do the numbers go? Create a VLAN that is too large."}]},{schema_version:1,id:"14-wifi-security",title:"Wi-Fi security",summary:"Radio does not stop at the fence. Look at what is in the air around Harbourline, replace weak protection, keep guests apart, and find an access point that nobody has bought.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["wi-fi","wpa2","wpa3","wep","wps","evil twin","guest network","client isolation"],objectives:["Compare WEP WPA2 WPA3 and open networks","Set up an access point securely","Separate guests from the office and from each other","Recognise a false access point"],standards:{mitre_attack:["T1557.004","T1040","T1110.002"],nist:["SP 800-153","SP 800-53 AC-18"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","netlab","air","lap2","lap3","guide"],open:["terminal"],banner:!1,notify:{title:"Ticket 2460",body:"Martin: in the yard, my laptop says that it is connected to our Wi-Fi, but the intranet does not open. In the office everything works. And could you check our Wi-Fi settings while you are at it?",icon:"air"},files:[{path:"/home/learner/wifi-inventory.txt",content:`Our access points
=================
ap1, office
  Harbourline-Staff   BSSID 00:1b:21:a0:01:01   password harbour1
  Harbourline-Guest   BSSID 00:1b:21:a0:01:02   open

ap2, warehouse
  HL-Scanner          BSSID 00:1b:21:a0:02:01   for the hand scanners
  HL-Office-Old       BSSID 00:1b:21:a0:02:02   name hidden "for security"

To do
  - New staff password: at least 16 characters, no words about the harbour
  - WPA2/WPA3 for the staff, WPS off
  - HL-Scanner: the new hand scanners can do WPA2. Password at least 12 characters
  - Guests: VLAN 30, isolated from each other, Enhanced Open (OWE)
    VLAN 30 is ready: sw1 carries it, and r1 lets it only into the internet
`,age:2}],net:{me:"lap1",title:"Wi-Fi of the depot",about:"Click an access point to see its settings. On this laptop you can only work with radio.",lock:!0,devices:{web01:{type:"server",at:[90,60],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The intranet",services:{http:{body:`Harbourline intranet
`}}},sw1:{type:"switch",at:[240,60],vlans:{"30":"guests"},trunk:[[8,[1,30]],[7,[1,30]],[2,[1,30]]]},r1:{type:"router",at:[400,60],ifs:{eth0:{ip:"10.20.4.1/24"},"eth0.30":{ip:"10.20.30.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",dhcpd:[{pool:["10.20.4.150","10.20.4.199"],gw:"10.20.4.1"},{pool:["10.20.30.100","10.20.30.199"],gw:"10.20.30.1"}],policy:"allow",rules:[{action:"deny",from:"10.20.30.0/24",to:"10.20.0.0/16",name:"guests stay outside"}],info:"The router"},isp:{type:"internet",at:[560,60],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}},ap1:{type:"ap",at:[290,220],tx:14,vlans:{"30":"guests"},info:"The access point of the office",ssids:[{ssid:"Harbourline-Staff",sec:"wpa2",pass:"harbour1",chan:1,wps:!0,bssid:"00:1b:21:a0:01:01"},{ssid:"Harbourline-Guest",sec:"open",chan:1,bssid:"00:1b:21:a0:01:02"}]},ap2:{type:"ap",at:[500,200],tx:14,info:"The access point of the warehouse",ssids:[{ssid:"HL-Scanner",sec:"wep",pass:"12345",chan:6,bssid:"00:1b:21:a0:02:01"},{ssid:"HL-Office-Old",sec:"wpa2",pass:"dockside7",chan:6,hidden:!0,bssid:"00:1b:21:a0:02:02"}]},lap1:{type:"laptop",at:[130,330],wifi:{},ip:"10.20.4.31/24",gw:"10.20.4.1",info:"Your laptop",hosts:{web01:"10.20.4.20"}},lap2:{type:"laptop",at:[290,400],wifi:{ssid:"Harbourline-Guest"},dhcp:!0,info:"The laptop of a guest",hosts:{phone1:"10.20.30.101"}},phone1:{type:"phone",at:[420,400],wifi:{ssid:"Harbourline-Guest"},dhcp:!0,info:"The phone of another guest"},lap3:{type:"laptop",at:[640,340],wifi:{ssid:"Harbourline-Staff",pass:"harbour1"},ip:"10.20.4.33/24",gw:"10.20.4.1",info:"The laptop of Martin in the yard",hosts:{web01:"10.20.4.20"}},van:{type:"ap",at:[765,330],tx:12,rogue:!0,locked:!0,label:"?",info:"Something behind the fence",ssids:[{ssid:"Harbourline-Staff",sec:"wpa2",pass:"harbour1",chan:11,bssid:"02:c0:ca:77:10:0e"}]}},cables:["web01 sw1:1","r1:eth0 sw1:2","ap1 sw1:8","ap2 sw1:7",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"scan",title:"List all wireless networks around you. Which one still uses WEP?",detail:"`nmcli dev wifi list`",type:"answer_submitted",prompt:"Name of the network",accept:["HL-Scanner","hl scanner"],see:{t:"From WEP to WPA3",id:"s-from-wep-to-wpa3"},near:[{k:"ans",v:"Harbourline-Guest",html:"Its security is <code>--</code>, so it is open. That is another problem. Look for the word WEP."}],hints:["The tool for this on Linux desktops is <code>nmcli</code>, with <code>dev wifi list</code>.","Look at the last column, SECURITY.","<code>nmcli dev wifi list</code> shows WEP in the line of <strong>HL-Scanner</strong>."],learnHtml:"Before you change anything, look around. Every access point announces itself about ten times per second, with its name, channel and security. Your laptop only has to listen. This is allowed, and every phone does it.",answer:{v:"HL-Scanner"},titleHtml:"List all wireless networks around you. Which one still uses WEP?",detailHtml:"<code>nmcli dev wifi list</code>"},{id:"hidden",title:"One network hides its name, and is in the list all the same. On which channel?",type:"answer_submitted",prompt:"Channel",accept:["6","channel 6"],see:{t:"What does not help",id:"s-what-does-not-help"},near:[{k:"ans",v:"1",html:"That is the channel of the networks of ap1. Look for the line without a name."},{k:"ans",v:"11",html:"That is one of the two lines with Harbourline-Staff. Look for the line without a name."}],hints:["Where the name should be, there are two dashes.","Read the column CHAN in this line.","The line with 00:1B:21:A0:02:02 has <code>--</code> as its SSID and channel <strong>6</strong>."],learnHtml:"Somebody has hidden the name of a network &quot;for security&quot;. You can see how much that helps: everything else is still there. Only the name is missing, until the next device connects and says it aloud.",answer:{v:"6"},titleHtml:"One network hides its name, and is in the list all the same. On which channel?"},{id:"twice",title:"`Harbourline-Staff` appears twice. Compare with `~/wifi-inventory.txt`: which BSSID is not ours?",type:"answer_submitted",prompt:"BSSID",accept:["02:c0:ca:77:10:0e","02-c0-ca-77-10-0e"],see:{t:"The evil twin",id:"s-the-evil-twin"},near:[{k:"ans",v:"00:1b:21:a0:01:01",html:"That one is in the inventory. Take the other."},{k:"ans",v:"00:1b:21:a0:02:02",html:"That is our own hidden network, it is in the inventory. Look for the second Harbourline-Staff."}],hints:["<code>cat ~/wifi-inventory.txt</code>","The one at Harbourline-Staff in the list ends with 01:01. What does the other line in <code>nmcli</code> say?","<strong>02:c0:ca:77:10:0e</strong> on channel 11. Nobody at Harbourline has bought this device."],learnHtml:"One name, two radios. That can be normal, when a company has several access points. So compare the BSSID with your own list. The name can be chosen freely. The list says what is really yours.",answer:{v:"02:c0:ca:77:10:0e"},titleHtml:"<code>Harbourline-Staff</code> appears twice. Compare with <code>~/wifi-inventory.txt</code>: which BSSID is not ours?"},{id:"near",title:"Where is it? In the Wi-Fi Analyser, measure at the place of each device. Where is this BSSID strongest?",type:"answer_submitted",prompt:"Name of the device",accept:["lap3","at lap3"],see:{t:"The evil twin",id:"s-the-evil-twin"},near:[{k:"ans",v:"lap1",html:"There it is weakest. Choose another place at the top left."},{k:"ans",v:"phone1",html:"Better than at lap1, but there is a place where it is stronger."}],hints:["In the Wi-Fi Analyser, there is a list at the top left: &quot;at lap1&quot;.","Go through all devices, and look at the line with 02:c0:ca:77:10:0e.","It is strongest at <strong>lap3</strong>, the laptop of Martin in the yard. So it stands near the fence."],learnHtml:"Where does it stand? You find a transmitter by walking around: the closer you are, the stronger the signal. Here you can measure at the place of every device, without walking. Closer to 0 is stronger.",answer:{v:"lap3"},titleHtml:"Where is it? In the Wi-Fi Analyser, measure at the place of each device. Where is this BSSID strongest?"},{id:"pass",title:"Open `ap1` in the Network Lab. Give `Harbourline-Staff` a password of at least 16 characters",type:"simulated_state",condition:'passlen(ap1, Harbourline-Staff, 16) && !devLike(ap1, /"pass":"[^"]*(harbou?r|ship|dock|port|anchor|crane)/i)',see:{t:"Why WPA2 needs a long password",id:"s-why-wpa2-needs-a-long-password"},near:[{k:"if",cond:"passlen(ap1, Harbourline-Staff, 9) && !passlen(ap1, Harbourline-Staff, 16)",html:"Better, but still short. At least 16 characters."},{k:"if",cond:'passlen(ap1, Harbourline-Staff, 16) && devLike(ap1, /"pass":"[^"]*(harbou?r|ship|dock|port|anchor|crane)/i)',html:"Long enough, but it has a word about the harbour. That is what somebody would try first."}],hints:["In the Network Lab, click <code>ap1</code>. On the right are its two networks.","Type the new password into the field Password of Harbourline-Staff, and press Enter.","For example <code>violet-tractor-seven-moons</code>"],learnHtml:"<code>harbour1</code> is a word and a digit. A recording of one connection is enough to find it at home, within seconds. And the stranger already uses it! Take four words that have nothing to do with each other or with the harbour.",answer:{steps:["For example <code>violet-tractor-seven-moons</code>"]},titleHtml:"Open <code>ap1</code> in the Network Lab. Give <code>Harbourline-Staff</code> a password of at least 16 characters"},{id:"wpa3",title:"Change its security to WPA2/WPA3, or to WPA3 alone",type:"simulated_state",condition:"ssid(ap1, Harbourline-Staff, sec, wpa3, wpa2/wpa3)",see:{t:"From WEP to WPA3",id:"s-from-wep-to-wpa3"},near:[{k:"if",cond:"ssid(ap1, Harbourline-Staff, sec, open, owe, wep, wpa)",html:"That is weaker than before! Choose WPA2/WPA3."}],hints:["The field Security, in the same place as the password.","Choose WPA2/WPA3.","In the Network Lab, click ap1, Harbourline-Staff, <strong>Security: WPA2/WPA3</strong>."],learnHtml:"With WPA3, a recording is worthless, because every guess needs a new conversation with the access point. Some devices in the office are older, so choose the mixture that accepts both.",answer:{steps:["In the Network Lab, click ap1, Harbourline-Staff, <strong>Security: WPA2/WPA3</strong>."]},titleHtml:"Change its security to WPA2/WPA3, or to WPA3 alone"},{id:"wps",title:"Switch off WPS for it",type:"simulated_state",condition:"ssid(ap1, Harbourline-Staff) && !ssid(ap1, Harbourline-Staff, wps)",see:{t:"WPS",id:"s-wps"},near:[],hints:["It is a box with a tick, below the password.","Take the tick away at &quot;WPS (push button and PIN)&quot;.","Network Lab, ap1, Harbourline-Staff: <strong>WPS off</strong>"],learnHtml:"The PIN of WPS can be found with about 11,000 attempts. Then the best password does not help, because the access point hands it out by itself.",answer:{steps:["Network Lab, ap1, Harbourline-Staff: <strong>WPS off</strong>"]},titleHtml:"Switch off WPS for it"},{id:"join",title:"Connect your laptop to `Harbourline-Staff` with the new password, and get the page of `web01`",type:"simulated_state",condition:"wifi(lap1, Harbourline-Staff, ap1) && typed(/^(curl|wget) .*(web01|10\\.20\\.4\\.20)/)",see:{t:"Why WPA2 needs a long password",id:"s-why-wpa2-needs-a-long-password"},near:[{k:"if",cond:"wifi(lap1, Harbourline-Staff, van)",html:"You are connected to the stranger! It still has the old password. Use the new one."},{k:"if",cond:"wifi(lap1, Harbourline-Guest)",html:"That is the guest network. Connect to Harbourline-Staff."},{k:"if",cond:"wifi(lap1, Harbourline-Staff, ap1)",html:"Connected. Now <code>curl http://web01/</code>."}],hints:["<code>nmcli dev wifi connect</code> with the name of the network, the word <code>password</code>, and the password.","Then <code>curl http://web01/</code>","<code>nmcli dev wifi connect Harbourline-Staff password violet-tractor-seven-moons</code>, with the password that you have chosen."],learnHtml:"Since the change, all devices need the new password. Begin with your own laptop. If it connects to the BSSID that ends with 01:01 and the intranet opens, everything is right.",answer:{steps:["<code>nmcli dev wifi connect Harbourline-Staff password violet-tractor-seven-moons</code>, with the password that you have chosen."]},titleHtml:"Connect your laptop to <code>Harbourline-Staff</code> with the new password, and get the page of <code>web01</code>"},{id:"martin",title:"Martin is still connected to the stranger. Connect `lap3` with the new password",type:"simulated_state",condition:"wifi(lap3, Harbourline-Staff, ap1) && passlen(ap1, Harbourline-Staff, 16)",see:{t:"The evil twin",id:"s-the-evil-twin"},near:[{k:"if",cond:"wifi(lap3, Harbourline-Staff, van) && passlen(ap1, Harbourline-Staff, 16)",html:"lap3 is still on 02:c0:ca:77:10:0e. Give it the new password."},{k:"if",cond:"nowifi(lap3)",html:"lap3 has no connection at the moment. Check the password: capital and small letters count."}],hints:["In the window of <code>lap3</code>, look first: <code>iw dev wlan0 link</code>. Which BSSID is it?","Now the same command as on your own laptop, with the new password.","On lap3: <code>nmcli dev wifi connect Harbourline-Staff password violet-tractor-seven-moons</code>"],learnHtml:"For Martin &quot;nothing has changed&quot;, and exactly that is suspicious. His laptop knows the old password, and only the stranger still accepts it. That is why he is connected and the intranet does not open. Everything that he types there, somebody could read.",answer:{steps:["On lap3: <code>nmcli dev wifi connect Harbourline-Staff password violet-tractor-seven-moons</code>"]},titleHtml:"Martin is still connected to the stranger. Connect <code>lap3</code> with the new password"},{id:"wep",title:"Get rid of WEP: `HL-Scanner` on `ap2` gets WPA2 and a new password of at least 12 characters",type:"simulated_state",condition:"ssid(ap2, HL-Scanner, sec, wpa2, wpa3, wpa2/wpa3) && passlen(ap2, HL-Scanner, 12)",see:{t:"From WEP to WPA3",id:"s-from-wep-to-wpa3"},near:[{k:"if",cond:"ssid(ap2, HL-Scanner, sec, wpa2, wpa3, wpa2/wpa3) && !passlen(ap2, HL-Scanner, 12)",html:"WPA2 is on, but the password is still the old, short one. At least 12 characters."},{k:"if",cond:"ssid(ap2, HL-Scanner, sec, wpa)",html:"WPA with TKIP is outdated, too. Choose WPA2 or better."}],hints:["In the Network Lab, click <code>ap2</code>.","At HL-Scanner, first choose Security WPA2, then type a new password with at least 12 characters.","For example <code>copper-lantern-42-owls</code>, then press Enter."],learnHtml:"WEP has been broken since 2001. It does not matter how good the password is. The hand scanners were the reason to keep it, but the new ones can do WPA2. So this door can be closed at last.",answer:{steps:["For example <code>copper-lantern-42-owls</code>, then press Enter."]},titleHtml:"Get rid of WEP: <code>HL-Scanner</code> on <code>ap2</code> gets WPA2 and a new password of at least 12 characters"},{id:"see",title:"Now the guests. Can the laptop of a guest, `lap2`, reach the intranet at `10.20.4.20`? Ping it",type:"simulated_state",condition:"pinged(lap2, web01)",see:{t:"Guests",id:"s-guests"},near:[{k:"if",cond:"pinged(lap1, web01)",html:"That was your own laptop. Take the window of lap2."}],hints:["The window <code>lap2</code> is the laptop of a guest.","On lap2: <code>ping -c 1 10.20.4.20</code>","It answers. So a stranger without a password is in the middle of the office."],learnHtml:"The guest network is open, so everybody in the car park can be in it. Find out what such a visitor can reach. Take the laptop of a guest, and try the intranet.",answer:{cmds:["[lap2] ping -c 1 10.20.4.20"]},titleHtml:"Now the guests. Can the laptop of a guest, <code>lap2</code>, reach the intranet at <code>10.20.4.20</code>? Ping it"},{id:"vlan",title:"Send the guests into VLAN 30: they keep the internet, and lose the office",type:"simulated_state",condition:"ssid(ap1, Harbourline-Guest, vlan, 30) && noreach(lap2, web01) && reach(lap2, 198.51.100.10)",see:{t:"Guests",id:"s-guests"},near:[{k:"if",cond:"ssid(ap1, Harbourline-Staff, vlan, 30)",html:"You have moved the staff! Set Harbourline-Staff back to VLAN 1, and Harbourline-Guest to 30."},{k:"if",cond:"ssid(ap1, Harbourline-Guest, vlan, 30) && !reach(lap2, 198.51.100.10)",html:"One moment, the guests are asking for a new address."}],hints:["In the Network Lab, click <code>ap1</code>, and look at Harbourline-Guest.","The field is called VLAN. Now it says 1.","Type <strong>30</strong>, and press Enter. Then try the ping from lap2 again."],learnHtml:"The way for guests is already there: VLAN 30 is on the switch, and the router lets it only into the internet. The access point only has to put the guest network into it. The guests are then disconnected for a moment, and get a new address.",answer:{steps:["Type <strong>30</strong>, and press Enter.","Then try the ping from lap2 again."]},titleHtml:"Send the guests into VLAN 30: they keep the internet, and lose the office"},{id:"isolate",title:"Two guests do not have to see each other. Switch on client isolation for `Harbourline-Guest`",type:"simulated_state",condition:"ssid(ap1, Harbourline-Guest, isolate) && noreach(lap2, phone1)",see:{t:"Guests",id:"s-guests"},near:[{k:"if",cond:"ssid(ap1, Harbourline-Staff, isolate)",html:"That was the network of the staff. They may see each other. The guests are the second network."}],hints:["It is a box with a tick, at Harbourline-Guest of ap1.","It is called &quot;Client isolation&quot;.","Network Lab, ap1, Harbourline-Guest: <strong>tick Client isolation</strong>"],learnHtml:"Guests do not know each other. If the laptop of one is infected, it should not reach the phone of the next. The access point can stop this: it does not pass such frames on.",answer:{steps:["Network Lab, ap1, Harbourline-Guest: <strong>tick Client isolation</strong>"]},titleHtml:"Two guests do not have to see each other. Switch on client isolation for <code>Harbourline-Guest</code>"},{id:"owe",title:"Encrypt the guest network without a password: choose OWE, also called Enhanced Open",type:"simulated_state",condition:"ssid(ap1, Harbourline-Guest, sec, owe)",see:{t:"Guests",id:"s-guests"},near:[{k:"if",cond:"ssid(ap1, Harbourline-Guest, sec, wpa2, wpa3, wpa2/wpa3)",html:"Then guests need a password that you have to tell everybody. The task is OWE."}],hints:["The field Security of Harbourline-Guest.","It is the last entry in the list.","Network Lab, ap1, Harbourline-Guest: <strong>Security: OWE</strong>"],learnHtml:"Guests should not need a password, but nobody should be able to listen to them either. OWE does both: every device agrees on its own key with the access point. Old devices that do not know it need an open network beside it.",answer:{steps:["Network Lab, ap1, Harbourline-Guest: <strong>Security: OWE</strong>"]},titleHtml:"Encrypt the guest network without a password: choose OWE, also called Enhanced Open"}],flags:[],quiz:[{id:"q1",prompt:"Which security should a new Wi-Fi network use?",options:["WPA","WEP","None, but a hidden name","WPA3, or WPA2/WPA3 while old devices are around"],correct:3,explanation:"WEP and WPA (TKIP) are broken or outdated. With WPA3, a recording of a connection cannot be used to guess the password later.",promptHtml:"Which security should a new Wi-Fi network use?",optionsHtml:["WPA","WEP","None, but a hidden name","WPA3, or WPA2/WPA3 while old devices are around"],explHtml:"WEP and WPA (TKIP) are broken or outdated. With WPA3, a recording of a connection cannot be used to guess the password later."},{id:"q2",prompt:"Why must a WPA2 password be long?",options:["Somebody can record a connection, and try passwords at home","The law says so","So that guests forget it","The access point also uses it to encrypt the name of the network"],correct:0,explanation:"This is called an offline attack. No access point can slow it down. Only the length of the password helps.",promptHtml:"Why must a WPA2 password be long?",optionsHtml:["Somebody can record a connection, and try passwords at home","The law says so","So that guests forget it","The access point also uses it to encrypt the name of the network"],explHtml:"This is called an offline attack. No access point can slow it down. Only the length of the password helps."},{id:"q3",prompt:"How do you recognise an evil twin?",options:["Its name is always a little different from the name that you know","Its name is the same, but its BSSID is not on your list","The laptop shows a warning every time","Its signal is always weak"],correct:1,explanation:"Anybody can choose any name. The BSSID can be copied as well, but then other things do not fit, such as the channel and the place.",promptHtml:"How do you recognise an evil twin?",optionsHtml:["Its name is always a little different from the name that you know","Its name is the same, but its BSSID is not on your list","The laptop shows a warning every time","Its signal is always weak"],explHtml:"Anybody can choose any name. The BSSID can be copied as well, but then other things do not fit, such as the channel and the place."},{id:"q4",prompt:"You are in a cafe with open Wi-Fi. What protects your data the most?",options:["The nice staff","A strong signal, and a seat near the access point","HTTPS without warnings, and a VPN","An address that you type in by hand"],correct:2,explanation:"Then it does not matter who listens on the way. Take a certificate warning in a strange network very seriously.",promptHtml:"You are in a cafe with open Wi-Fi. What protects your data the most?",optionsHtml:["The nice staff","A strong signal, and a seat near the access point","HTTPS without warnings, and a VPN","An address that you type in by hand"],explHtml:"Then it does not matter who listens on the way. Take a certificate warning in a strange network very seriously."},{id:"q5",prompt:"Why is one shared password a problem in a large company?",options:["When one person leaves, everybody needs a new one","Passwords wear out","It only works on channel 6","The access point can store it only for a few devices"],correct:0,explanation:"WPA2/WPA3-Enterprise gives every person an own account or certificate, checked by a RADIUS server.",promptHtml:"Why is one shared password a problem in a large company?",optionsHtml:["When one person leaves, everybody needs a new one","Passwords wear out","It only works on channel 6","The access point can store it only for a few devices"],explHtml:"WPA2/WPA3-Enterprise gives every person an own account or certificate, checked by a RADIUS server."}],groups:[{title:"What is in the air",checks:["scan","hidden","twice","near"]},{title:"The staff network",checks:["pass","wpa3","wps","join","martin"]},{title:"The warehouse",checks:["wep"]},{title:"Guests",checks:["see","vlan","isolate","owe"]}],walk:`<ol>
<li><code>nmcli dev wifi list</code>: HL-Scanner has WEP</li>
<li>The line with <code>--</code> as its name: channel 6</li>
<li><code>cat ~/wifi-inventory.txt</code>: 02:c0:ca:77:10:0e is not on the list</li>
<li>Wi-Fi Analyser, choose the devices one after the other: strongest at lap3</li>
<li>Network Lab, click ap1, Password of Harbourline-Staff: for example <code>violet-tractor-seven-moons</code></li>
<li>Security: WPA2/WPA3</li>
<li>Take away the tick at WPS</li>
<li><code>nmcli dev wifi connect Harbourline-Staff password violet-tractor-seven-moons</code>, then <code>curl http://web01/</code></li>
<li>On lap3: the same <code>nmcli</code> command</li>
<li>Click ap2, HL-Scanner: Security WPA2, and a new password</li>
<li>On lap2: <code>ping -c 1 10.20.4.20</code></li>
<li>ap1, Harbourline-Guest: VLAN 30</li>
<li>Tick Client isolation</li>
<li>Security: OWE</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What WEP, WPA2, WPA3, OWE and WPS are, and which ones you may use</li>
<li>Why the length of a password decides</li>
<li>What does not help: hidden names and lists of MAC addresses</li>
<li>How to keep guests away from the office, and from each other</li>
<li>How to recognise a false access point</li>
</ul>
<h2 id="s-the-cable-that-everybody-can-touch">The cable that everybody can touch</h2>
<p>To reach a cable, somebody has to come into the building. Radio goes through walls and over the fence. Everybody nearby can <strong>listen</strong>, <strong>send</strong>, and pretend to be somebody else. So a wireless network needs protection that a cable does not have. The three questions are:</p>
<ol>
<li>Who may come in? (<strong>authentication</strong>)</li>
<li>Who can read along? (<strong>encryption</strong>)</li>
<li>Is this really our access point?</li>
</ol>
<h3 id="s-words-that-you-need">Words that you need</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SSID</strong></td>
<td>The name of a network. Anybody can choose any name</td>
</tr>
<tr>
<td><strong>BSSID</strong></td>
<td>The MAC address of the radio that sends this name. One access point can have several</td>
</tr>
<tr>
<td><strong>Beacon</strong></td>
<td>A short message, about ten times per second: here I am, this is my name and my security</td>
</tr>
<tr>
<td><strong>Client</strong></td>
<td>A device that is connected to an access point</td>
</tr>
</tbody></table></div>
<pre><code>$ nmcli dev wifi list
IN-USE  BSSID              SSID               MODE   CHAN  RATE        SIGNAL  BARS  SECURITY
*       00:1B:21:A0:01:01  Harbourline-Staff  Infra  1     130 Mbit/s  78      ▂▄▆_  WPA2
        00:1B:21:A0:02:02  --                 Infra  6     130 Mbit/s  62      ▂▄▆_  WPA2
</code></pre>
<h2 id="s-from-wep-to-wpa3">From WEP to WPA3</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Year</th>
<th>Today</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Open</strong></td>
<td></td>
<td>Nobody needs a password, and nothing is encrypted by the Wi-Fi</td>
</tr>
<tr>
<td><strong>WEP</strong></td>
<td>1997</td>
<td>Broken since 2001. Falls within minutes, whatever the password is. Never use it</td>
</tr>
<tr>
<td><strong>WPA</strong> (TKIP)</td>
<td>2003</td>
<td>A quick repair for old devices. Outdated</td>
</tr>
<tr>
<td><strong>WPA2</strong> (AES-CCMP)</td>
<td>2004</td>
<td>Good, if the password is long</td>
</tr>
<tr>
<td><strong>WPA3</strong></td>
<td>2018</td>
<td>The best choice. A recording cannot be attacked at home any more</td>
</tr>
<tr>
<td><strong>WPA2/WPA3</strong></td>
<td></td>
<td>Both together, while old devices are still around</td>
</tr>
<tr>
<td><strong>OWE</strong></td>
<td>2018</td>
<td>Open, but encrypted. Shown as Enhanced Open</td>
</tr>
</tbody></table></div>
<h3 id="s-why-wpa2-needs-a-long-password">Why WPA2 needs a long password</h3>
<p>When a device connects, both sides prove that they know the password, without sending it. This exchange of four messages is called the <strong>four-way handshake</strong>. It is not secret. Whoever records it can go home and try passwords until one fits. No access point notices, and nobody can slow it down. This is an <strong>offline attack</strong>.</p>
<p>A graphics card tries about a million WPA2 passwords per second. Lists of common words, with a number at the end, are finished within seconds. <code>harbour1</code> has eight characters, a word and a number. It does not survive the first minute.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Password</th>
<th>Time for a million guesses per second</th>
</tr>
</thead>
<tbody><tr>
<td>A word and a digit</td>
<td>Seconds, from a list</td>
</tr>
<tr>
<td>8 random small letters</td>
<td>About 2 days</td>
</tr>
<tr>
<td>12 random small letters</td>
<td>About 3,000 years</td>
</tr>
<tr>
<td>Four random words</td>
<td>Far longer than anybody wants to wait</td>
</tr>
</tbody></table></div>
<p>So take <strong>16 characters or more</strong>, for example four words that have nothing to do with each other or with your company. WPA2 allows 8 to 63.</p>
<p><strong>WPA3</strong> uses another exchange, called SAE. Every guess needs a new conversation with the access point. A recording is worthless. WPA3 also demands protection against false &quot;please disconnect&quot; messages (protected management frames).</p>
<h3 id="s-wps">WPS</h3>
<p>WPS was meant to make things easy: press a button, or type a PIN of 8 digits. In 2011 it was found that the PIN can be checked in two halves. That leaves about 11,000 attempts instead of 100 million. Switch it off.</p>
<h3 id="s-a-company-with-many-people">A company with many people</h3>
<p>With one shared password (<strong>WPA2/WPA3-Personal</strong>), everybody knows the same secret. When a laptop is stolen or somebody leaves, all devices need a new one. <strong>WPA2/WPA3-Enterprise</strong> gives everybody an own account or a certificate. A server, called RADIUS, checks it. That is the right choice for companies. This lab uses Personal.</p>
<h2 id="s-what-does-not-help">What does not help</h2>
<ul>
<li><strong>Hiding the name.</strong> The network still sends beacons, only without a name. When a device connects, it says the name aloud. In addition, your laptops then ask for this name everywhere they go.</li>
<li><strong>Lists of allowed MAC addresses.</strong> Every frame shows the address of its sender. An attacker listens, and takes one of them.</li>
<li><strong>Less transmitting power.</strong> A good antenna hears you from much further away than your phone does.</li>
</ul>
<p>These things cost work and give a false feeling of safety. A good password and WPA3 are worth more.</p>
<h2 id="s-guests">Guests</h2>
<p>Guests want the internet, and nothing else. So give them a network of their own:</p>
<ol>
<li><strong>An own VLAN.</strong> The access point puts each network into a VLAN. A trunk carries them to the switch, and the router lets the guests only out. You know this from the last lab.</li>
<li><strong>Client isolation.</strong> The access point does not pass frames from one guest to another. So the laptop of one guest cannot attack the phone of the next.</li>
<li><strong>OWE</strong>, if the devices support it. Everybody can come in without a password, but nobody can listen to the others. It does not prove who the access point is.</li>
</ol>
<p>When the VLAN of a network changes, its clients lose the connection for a moment, connect again, and get a new address by DHCP.</p>
<h2 id="s-the-evil-twin">The evil twin</h2>
<p>Your laptop connects to names, not to places. If somebody puts up an access point with the same name, the same security and the same password, it is a network like any other, and the strongest signal wins. This is called an <strong>evil twin</strong>. The attacker is then the man in the middle: he sees all traffic that is not encrypted, and he can show false sign-in pages.</p>
<p>If the company password is known or easy to guess, the twin can even use it. After a change of the password, it is easy to see who still hangs on the twin: the devices for which &quot;nothing has changed&quot;.</p>
<p>What you can do:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Keep a list</strong></td>
<td>Which BSSID belongs to which access point, on which channel, and where</td>
</tr>
<tr>
<td><strong>Look regularly</strong></td>
<td>Walk around and compare. Many company access points do this by themselves (wireless intrusion detection)</td>
</tr>
<tr>
<td><strong>Find it</strong></td>
<td>The signal gets stronger the closer you come. In dBm, closer to 0 is stronger</td>
</tr>
<tr>
<td><strong>Make it worthless</strong></td>
<td>WPA3 or Enterprise with checked certificates, HTTPS everywhere, a VPN for people on the road</td>
</tr>
</tbody></table></div>
<p>Do not switch off or disturb a foreign device yourself, even if it looks malicious. Jamming radio is forbidden in most countries, and the box may belong to a neighbour. Write down what you see, and talk to the people who are responsible for security.</p>
<p>An access point that an employee has brought from home and plugged in is called a <strong>rogue access point</strong>. He means no harm, but he opens a door that nobody watches.</p>
<h2 id="s-on-the-road">On the road</h2>
<p>In a cafe, an airport or a hotel you do not know who runs the network.</p>
<ul>
<li>Use pages with HTTPS, and never click a certificate warning away.</li>
<li>Use the VPN of your company.</li>
<li>Let your devices forget open networks that you no longer need. Otherwise they connect to every network with this name.</li>
</ul>
<h2 id="s-what-you-may-do">What you may do</h2>
<p>Reading the list of networks is harmless, every phone does it. But recording the traffic of others, or guessing passwords, is a crime without written permission from the owner. That also counts if the neighbour still uses WEP.</p>
<h2 id="s-in-this-lab">In this lab</h2>
<p>Access points are set up in the Network Lab: click the device, and look at the settings on the right. In real life you would open the web page of the access point, or the controller of your company. There you find the same settings with similar names.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/153/final" target="_blank" rel="noopener noreferrer">NIST SP 800-153, Guidelines for Securing Wireless Local Area Networks</a></li>
<li><a href="https://www.wi-fi.org/discover-wi-fi/security" target="_blank" rel="noopener noreferrer">Wi-Fi Alliance: Security</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8110" target="_blank" rel="noopener noreferrer">RFC 8110, Opportunistic Wireless Encryption</a></li>
<li><a href="https://networkmanager.dev/docs/api/latest/nmcli.html" target="_blank" rel="noopener noreferrer">nmcli reference manual</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"antenna",title:"A telescope antenna in the car park",story:"In 2005, thieves sat in a car in front of a clothes shop in Minnesota, and caught the Wi-Fi of its price scanners. It was protected with WEP. From there they got into the network of the owner, TJX. More than 45 million payment cards were stolen.",clue:"Tools that test Wi-Fi passwords often begin with air. This laptop has none. Look for one anyway.",when:"tried(/\\b(aircrack|airodump|aireplay|airmon|wardriv|kismet)/i)",link:["TJX breach began in a parking lot","https://www.scworld.com/news/report-tjx-breach-began-in-minnesota-marshalls-parking-lot"],clueHtml:"Tools that test Wi-Fi passwords often begin with air. This laptop has none. Look for one anyway."},{id:"hotspot",title:"The worst name for a hotspot",story:"In 2016, a passenger in Melbourne saw a Wi-Fi network called Mobile Detonation Device on his phone, in a plane that was ready to leave. The captain asked who it was. Nobody answered, some passengers got off, and the flight left almost two hours late.",clue:"Some people give their network a joke as a name. Try to connect to a van of the secret service, or to something that explodes.",when:"tried(/nmcli .*connect .*(bomb|detonat|explo|fbi|cia|mi5|surveillance|secret)/i)",link:["Wi-Fi hotspot name delays a plane","https://www.theregister.com/2016/05/03/wifi_hotspot_named_mobile_detonation_device_grounds_plane/"],clueHtml:"Some people give their network a joke as a name. Try to connect to a van of the secret service, or to something that explodes."},{id:"percent",title:"The network that breaks phones",story:"In 2021, somebody called his Wi-Fi %p%s%s%s%s%n and connected with his iPhone. After that, the Wi-Fi of the phone did not work any more, not even after a restart. The phone had taken the name for a command. Names from outside are data, never instructions.",clue:"Names may contain percent signs, and programmers fear them. Try to connect to one.",when:"tried(/nmcli .*connect .*%[a-z]/i)",link:["iPhone bug breaks Wi-Fi","https://www.bleepingcomputer.com/news/security/iphone-bug-breaks-wifi-when-you-join-hotspot-with-unusual-name/"],clueHtml:"Names may contain percent signs, and programmers fear them. Try to connect to one."}]},{schema_version:1,id:"15-troubleshooting",title:"Finding network faults",summary:"Six tickets on one morning, each with a fault on another layer. Learn to go from the cable to the program, step by step, and never to guess.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["troubleshooting","osi","ping","dns","routing","vlan","method"],objectives:["Search for a fault layer by layer","Read the exact error message","Find faults at ports VLANs masks gateways DNS and services","Tell your own fault from a fault of the provider"],standards:{nist:["SP 800-61","NICE T0081"],cis:["Control 12","Control 17"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","sw1","pc2","pc3","web01","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Six tickets before coffee",body:"ops: last night somebody rebuilt the network cabinet, and this morning everybody is calling. The tickets are in ~/tickets.txt, with a list of how it should be.",icon:"report"},files:[{path:"/home/learner/tickets.txt",content:`Tickets of this morning
=======================
1  Martin (pc2)   "I have no network at all."
2  Lily           "The printer prn1 does not print. It has paper and is on."
3  Paige (pc3)    "The intranet server answers, but the printer and the internet do not."
4  You (pc1)      Pages on the internet do not open.
5  Everybody      "The intranet http://web01/ is down."
6  Mary           "Our customer partner.example cannot be reached."

How it should be
================
Network     10.20.4.0/24, VLAN 10 (office). Cameras are in VLAN 20
Gateway     10.20.4.1   (r1)
DNS         10.20.4.2   (dns1). The old one, 10.20.4.3, was thrown away last night

Device  Address       Port of sw1
pc1     10.20.4.21    Gi0/1
pc2     10.20.4.22    Gi0/2
pc3     10.20.4.23    Gi0/3
prn1    10.20.4.50    Gi0/4
web01   10.20.4.20    Gi0/5   (web server: nginx, sudo password: shellschool)
dns1    10.20.4.2     Gi0/6
r1      10.20.4.1     Gi0/8
`,age:0}],net:{me:"pc1",title:"The morning after",about:"Six things are wrong. Not everything can be seen from here.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[90,80],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.3",info:"Your computer",hosts:{pc2:"10.20.4.22",pc3:"10.20.4.23",prn1:"10.20.4.50",web01:"10.20.4.20"}},pc2:{type:"pc",at:[90,210],os:"windows",user:"martin",ip:"10.20.4.22/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The computer of Martin",hosts:{web01:"10.20.4.20"}},pc3:{type:"pc",at:[90,340],ip:"10.20.4.23/28",gw:"10.20.4.17",dns:"10.20.4.2",info:"The computer of Paige",hosts:{prn1:"10.20.4.50",web01:"10.20.4.20"}},prn1:{type:"printer",at:[240,400],ip:"10.20.4.50/24",gw:"10.20.4.1",info:"The printer in the corridor"},web01:{type:"server",at:[400,400],ip:"10.20.4.20/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The intranet server",services:{http:{body:`Harbourline intranet
`}},linux:{world:{admin:!0},stopped:["nginx"]}},dns1:{type:"server",at:[520,330],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The DNS server",zone:{"www.example":"198.51.100.10","partner.example":"198.51.100.44","web01.harbourline.lab":"10.20.4.20","prn1.harbourline.lab":"10.20.4.50"}},sw1:{type:"switch",at:[300,200],vlans:{"10":"office","20":"cameras"},access:{"1":10,"2":10,"3":10,"4":20,"5":10,"6":10,"7":20,"8":10},shut:[2],info:"The switch in the cabinet"},r1:{type:"router",at:[500,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[680,200],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1:1","pc2 sw1:2","pc3 sw1:3","prn1 sw1:4","web01 sw1:5","dns1 sw1:6","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"overview",title:"Read `~/tickets.txt`, then get an overview. Ping `pc2`, `pc3`, `prn1` and `web01` once each. How many answer?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"A method instead of luck",id:"s-a-method-instead-of-luck"},near:[{k:"ans",v:"4",html:"Look closely: &quot;1 received&quot; or &quot;0 received&quot;?"},{k:"ans",v:"3",html:"Look at the line &quot;packets transmitted&quot; for each. 0 received means no answer."}],hints:["<code>cat ~/tickets.txt</code>. Then <code>ping -c 1 pc2</code>, and the same with the other three.","Faster, in one line: <code>for h in pc2 pc3 prn1 web01; do ping -c 1 -W 1 $h; done</code>","pc3 and web01 answer, pc2 and prn1 do not. So <strong>2</strong>."],learnHtml:"Do not run to the first person who shouts. Read all tickets, and find out what works and what does not. A pattern often shows up by itself. The list at the end of the file says how it should be.",answer:{v:"2"},titleHtml:"Read <code>~/tickets.txt</code>, then get an overview. Ping <code>pc2</code>, <code>pc3</code>, <code>prn1</code> and <code>web01</code> once each. How many answer?"},{id:"link",title:"Ticket 1: type `ipconfig` on `pc2`. What does it say at Media State?",type:"answer_submitted",prompt:"The two words",accept:["media disconnected","disconnected"],see:{t:"From the cable to the program",id:"s-from-the-cable-to-the-program"},near:[],hints:["Open the window of <code>pc2</code>, and type <code>ipconfig</code>.","The line begins with &quot;Media State&quot;.","<strong>Media disconnected</strong>: the card has no signal."],learnHtml:"&quot;No network at all&quot; sounds like the lowest layer. So begin at the bottom: does the network card have a signal? On Windows, <code>ipconfig</code> says so in the first line.",answer:{v:"media disconnected"},titleHtml:"Ticket 1: type <code>ipconfig</code> on <code>pc2</code>. What does it say at Media State?"},{id:"porton",title:"The cable is fine. Look at port Gi0/2 of `sw1`, and repair it",type:"simulated_state",condition:"port(sw1, 2, on) && reach(pc2, web01)",see:{t:"A port of the switch",id:"s-a-port-of-the-switch"},near:[{k:"if",cond:"port(sw1, 7, on) && !port(sw1, 2, on) && ios-conf",html:"Is it the right interface? Martin is on Gi0/2."}],hints:["On sw1: <code>show interfaces status</code>. Compare Gi0/2 with the others.","<code>disabled</code> means that the port was switched off with <code>shutdown</code>.","<code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/2</code>, <code>no shutdown</code>"],learnHtml:"A cable has two ends. At the other end is the switch. It knows if a port has no signal, or if somebody has switched it off. These are two different faults with the same symptom.",answer:{cmds:["[sw1] show interfaces status","[sw1] enable","[sw1] configure terminal","[sw1] interface Gi0/2","[sw1] no shutdown"]},titleHtml:"The cable is fine. Look at port Gi0/2 of <code>sw1</code>, and repair it"},{id:"vlanseen",title:"Ticket 2: the link of the printer works. In which VLAN is its port Gi0/4?",type:"answer_submitted",prompt:"Number",accept:["20","vlan 20","cameras"],see:{t:"A port of the switch",id:"s-a-port-of-the-switch"},near:[{k:"ans",v:"10",html:"That is where it should be. What does the switch say about Gi0/4?"},{k:"ans",v:"4",html:"That is the number of the port. Look at the column Vlan."}],hints:["<code>show interfaces status</code>, or <code>show vlan brief</code>. In the configuration mode, put <code>do</code> in front.","Look at the line of Gi0/4.","Gi0/4 is in VLAN <strong>20</strong>, together with the cameras."],learnHtml:"The printer has power and a link, and its address is right. But nobody reaches it. Then it is often in the wrong virtual network. The table that you already know has a column for that.",answer:{v:"20"},titleHtml:"Ticket 2: the link of the printer works. In which VLAN is its port Gi0/4?"},{id:"printer",title:"Put the printer back into the right VLAN, and ping it from `pc1`",type:"simulated_state",condition:"vlan(sw1, 4, 10) && pinged(pc1, prn1)",see:{t:"A port of the switch",id:"s-a-port-of-the-switch"},near:[{k:"if",cond:"vlan(sw1, 4, 10) && !pinged(pc1, prn1)",html:"The port is right now. Test it: <code>ping -c 1 prn1</code>."},{k:"if",cond:"vlan(sw1, 2, 20)",html:"You have changed Gi0/2, that is Martin. Set it back to 10."}],hints:["On sw1: <code>interface Gi0/4</code>","The command is the one from the lab about VLANs: <code>switchport access vlan</code>","<code>switchport access vlan 10</code>, then in the Terminal <code>ping -c 1 prn1</code>"],learnHtml:"During the night, somebody has put the plug into another port, or typed a wrong number. The office is VLAN 10. When you have changed it, test it from your computer. A repair without a test is only a hope.",answer:{cmds:["[sw1] interface Gi0/4","[sw1] switchport access vlan 10","ping -c 1 prn1"]},titleHtml:"Put the printer back into the right VLAN, and ping it from <code>pc1</code>"},{id:"mask",title:"Ticket 3: look at the address of `pc3`. Which prefix length does it have, instead of /24?",type:"answer_submitted",prompt:"Prefix length",accept:["28","/28","10.20.4.23/28","255.255.255.240"],see:{t:"An address on Linux",id:"s-an-address-on-linux"},near:[{k:"ans",v:"24",html:"That is how it should be. Look at the line with <code>inet</code> at eth0 of pc3."},{k:"ans",v:"8",html:"That is the loopback address 127.0.0.1. Look at eth0."}],hints:["In the window of <code>pc3</code>, type <code>ip a</code>.","The number behind the slash after <code>inet</code>, at eth0.","It says 10.20.4.23/<strong>28</strong>. So the network ends at 10.20.4.31."],learnHtml:"Paige reaches the server at .20, but not the printer at .50. If only some neighbours answer, it is worth looking at the mask. It decides who is a neighbour at all.",answer:{v:"28"},titleHtml:"Ticket 3: look at the address of <code>pc3</code>. Which prefix length does it have, instead of /24?"},{id:"address",title:"Give `pc3` the right mask, so that it reaches the printer",type:"simulated_state",condition:"addr(pc3, 10.20.4.23/24) && noaddr(pc3, 10.20.4.23/28) && reach(pc3, prn1)",see:{t:"An address on Linux",id:"s-an-address-on-linux"},near:[{k:"if",cond:"addr(pc3, 10.20.4.23/24) && addr(pc3, 10.20.4.23/28)",html:"Now it has both. Remove the old one: <code>sudo ip addr del 10.20.4.23/28 dev eth0</code>."},{k:"if",cond:"addr(pc1, 10.20.4.23/24)",html:"That was your own computer! Remove the address there, and work in the window of pc3."}],hints:["First <code>sudo ip addr del</code> with the old address and /28, and <code>dev eth0</code>.","Then the same with <code>add</code> and /24.","<code>sudo ip addr del 10.20.4.23/28 dev eth0</code>, <code>sudo ip addr add 10.20.4.23/24 dev eth0</code>"],learnHtml:"You cannot change the mask of an address. You remove the wrong address and add the right one. Paige sits in front of the computer, so you may do it. Over a remote connection you would lock yourself out.",answer:{cmds:["[pc3] sudo ip addr del 10.20.4.23/28 dev eth0","[pc3] sudo ip addr add 10.20.4.23/24 dev eth0"]},titleHtml:"Give <code>pc3</code> the right mask, so that it reaches the printer"},{id:"gateway",title:"Now the way out for `pc3`: set the right gateway, and ping `198.51.100.10`",type:"simulated_state",condition:"gw(pc3, 10.20.4.1) && pinged(pc3, 198.51.100.10)",see:{t:"An address on Linux",id:"s-an-address-on-linux"},near:[{k:"if",cond:"gw(pc3, 10.20.4.1) && !pinged(pc3, 198.51.100.10)",html:"The route is right. Now test it from pc3: <code>ping -c 1 198.51.100.10</code>."}],hints:["<code>ip r</code> on pc3 shows that there is no line with <code>default</code>.","The gateway is 10.20.4.1. The command begins with <code>sudo ip route</code>.","<code>sudo ip route replace default via 10.20.4.1</code>, then <code>ping -c 1 198.51.100.10</code>"],learnHtml:"The printer works, the internet does not. Look at the routes: with the old address, the default route has gone, too. And it was wrong before, because the real gateway did not fit into the small network.",answer:{cmds:["[pc3] ip r","[pc3] sudo ip route replace default via 10.20.4.1","[pc3] ping -c 1 198.51.100.10"]},titleHtml:"Now the way out for <code>pc3</code>: set the right gateway, and ping <code>198.51.100.10</code>"},{id:"names",title:"Ticket 4: on `pc1`, `ping 198.51.100.10` works, and `ping www.example` does not. Which DNS server does `pc1` ask?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.3"],see:{t:"The DNS server",id:"s-the-dns-server"},near:[{k:"ans",v:"127.0.0.53",html:"That is only the helper on your own computer. Which server does the helper ask? <code>resolvectl status</code>"},{k:"ans",v:"10.20.4.2",html:"That is the new one, where it should ask. Which one is set at the moment?"}],hints:["First try both pings, to see it yourself.","<code>resolvectl status</code> shows the DNS server of your card.","DNS Servers: <strong>10.20.4.3</strong>. That one was thrown away last night."],learnHtml:"The number works, the name does not. So the cable, the address and the way are fine, and you can forget about them. Only the last step is left: who turns names into numbers for you?",answer:{v:"10.20.4.3"},titleHtml:"Ticket 4: on <code>pc1</code>, <code>ping 198.51.100.10</code> works, and <code>ping www.example</code> does not. Which DNS server does <code>pc1</code> ask?"},{id:"dns",title:"Set the right DNS server on `pc1`, and open `http://www.example/` with curl",type:"simulated_state",condition:"dnsis(pc1, 10.20.4.2) && typed(/^(curl|wget) .*www\\.example/)",see:{t:"The DNS server",id:"s-the-dns-server"},near:[{k:"if",cond:"dnsis(pc1, 10.20.4.2)",html:"The server is right now. Try it: <code>curl http://www.example/</code>"},{k:"cmd",re:"^sudo nmcli con mod",fl:"",html:"The profile is changed. It counts only after <code>sudo nmcli con up &quot;Wired connection 1&quot;</code>."}],hints:["The program is <code>nmcli</code>, and the setting is called <code>ipv4.dns</code>.","<code>sudo nmcli con mod &quot;Wired connection 1&quot; ipv4.dns 10.20.4.2</code>","After that <code>sudo nmcli con up &quot;Wired connection 1&quot;</code>, and <code>curl http://www.example/</code>"],learnHtml:"Before you change it, you can check whether the new server works: <code>dig @10.20.4.2 www.example +short</code>. Then write it into the profile of your connection, and switch the connection on again.",answer:{cmds:["dig @10.20.4.2 www.example +short",'sudo nmcli con mod "Wired connection 1" ipv4.dns 10.20.4.2','sudo nmcli con up "Wired connection 1"',"curl http://www.example/"]},titleHtml:"Set the right DNS server on <code>pc1</code>, and open <code>http://www.example/</code> with curl"},{id:"refused",title:"Ticket 5: `web01` answers ping. Now knock at port 80 with `nc -zv web01 80`. Which two words are at the end?",type:"answer_submitted",prompt:"The message",accept:["connection refused","refused"],see:{t:"Read the message",id:"s-read-the-message"},near:[{k:"ans",v:"timed out",html:"A timeout would mean that nobody answers at all. Read the end of the line again."}],hints:["<code>nc -zv web01 80</code>","Read the end of the line, after &quot;failed:&quot;.","<strong>Connection refused</strong>. The host itself says no."],learnHtml:"The server answers ping, so everything up to layer 3 is fine. Now one step higher: is somebody waiting on port 80? The exact words of the answer decide where you have to look.",answer:{v:"connection refused"},titleHtml:"Ticket 5: <code>web01</code> answers ping. Now knock at port 80 with <code>nc -zv web01 80</code>. Which two words are at the end?"},{id:"service",title:"Refused means: the host is alive, the program is not. Start the web server on `web01`",type:"simulated_state",condition:"reach(pc1, web01, 80)",see:{t:"A service",id:"s-a-service"},near:[{k:"cmd",re:"^systemctl start",fl:"",html:"Only the administrator may start services. Put <code>sudo</code> in front."}],hints:["In the window of <code>web01</code>: <code>systemctl status nginx</code>","It is <code>inactive (dead)</code>. The last lines say that it was stopped, and not that it crashed.","<code>sudo systemctl start nginx</code>. The password is <code>shellschool</code>."],learnHtml:"If a program is not running, look at it before you start it. It could have been stopped on purpose, or it could fall over again. Here somebody has stopped it last night, and forgotten it.",answer:{cmds:["[web01] systemctl status nginx","[web01] sudo systemctl start nginx"]},titleHtml:"Refused means: the host is alive, the program is not. Start the web server on <code>web01</code>"},{id:"where",title:"Ticket 6: follow the way to `partner.example`. Which is the last address that answers?",detail:"`traceroute -n -m 5 partner.example`",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.1"],see:{t:"When it is not your fault",id:"s-when-it-is-not-your-fault"},near:[{k:"ans",v:"10.20.4.1",html:"That is your own router. One line further, there is another answer."},{k:"ans",v:"198.51.100.44",html:"That is the target. It does not answer. Who is the last one that does?"}],hints:["<code>traceroute -n -m 5 partner.example</code>","Look for the last line that has an address, and not only stars.","<strong>203.0.113.1</strong>, the router of the provider. Everything behind it is not yours to repair. Send them your traceroute."],learnHtml:"Now everything in the house works. So where does the way to the customer end? <code>traceroute</code> tells you which part of the way is fine. With <code>-m 5</code> it gives up after five steps.",answer:{v:"203.0.113.1"},titleHtml:"Ticket 6: follow the way to <code>partner.example</code>. Which is the last address that answers?",detailHtml:"<code>traceroute -n -m 5 partner.example</code>"}],flags:[],quiz:[{id:"q1",prompt:"Somebody says: the internet is broken. What do you ask first?",options:["Have you paid the bill","Which browser do you use, and is it the newest version","Nothing. You restart the server","What exactly do you see, and who else has it"],correct:3,explanation:"One person or everybody, one page or all, since when: these answers rule out most causes before you type a command.",promptHtml:"Somebody says: the internet is broken. What do you ask first?",optionsHtml:["Have you paid the bill","Which browser do you use, and is it the newest version","Nothing. You restart the server","What exactly do you see, and who else has it"],explHtml:"One person or everybody, one page or all, since when: these answers rule out most causes before you type a command."},{id:"q2",prompt:"`ping 198.51.100.10` works, `ping www.example` does not. Where is the fault?",options:["The cable","The router","The server","Name resolution, so DNS"],correct:3,explanation:"The way is fine, or the first ping would fail. Only the name could not be turned into an address.",promptHtml:"<code>ping 198.51.100.10</code> works, <code>ping www.example</code> does not. Where is the fault?",optionsHtml:["The cable","The router","The server","Name resolution, so DNS"],explHtml:"The way is fine, or the first ping would fail. Only the name could not be turned into an address."},{id:"q3",prompt:"`Connection refused` tells you a lot. What?",options:["The host answers, but no program waits on this port","The password was wrong","A firewall on the way has swallowed the packet without a word","The cable is broken"],correct:0,explanation:"Somebody has sent a refusal. So layers 1 to 3 work. A firewall that drops packets leads to a timeout instead.",promptHtml:"<code>Connection refused</code> tells you a lot. What?",optionsHtml:["The host answers, but no program waits on this port","The password was wrong","A firewall on the way has swallowed the packet without a word","The cable is broken"],explHtml:"Somebody has sent a refusal. So layers 1 to 3 work. A firewall that drops packets leads to a timeout instead."},{id:"q4",prompt:"A computer reaches some neighbours and not others in the same network. What do you check?",options:["The subnet mask","The DNS server","The line of the provider","The screen"],correct:0,explanation:"With a wrong mask, the computer thinks that some neighbours are far away, and sends their packets to the gateway.",promptHtml:"A computer reaches some neighbours and not others in the same network. What do you check?",optionsHtml:["The subnet mask","The DNS server","The line of the provider","The screen"],explHtml:"With a wrong mask, the computer thinks that some neighbours are far away, and sends their packets to the gateway."},{id:"q5",prompt:"You have changed three things at the same time, and now it works. What is the problem?",options:["None","You have to do it again after every restart","You have to pay three times","You do not know what it was"],correct:3,explanation:"Change one thing, test, and take it back if it did not help. And write it down.",promptHtml:"You have changed three things at the same time, and now it works. What is the problem?",optionsHtml:["None","You have to do it again after every restart","You have to pay three times","You do not know what it was"],explHtml:"Change one thing, test, and take it back if it did not help. And write it down."}],groups:[{title:"Overview",checks:["overview"]},{title:"Ticket 1: no network at all",checks:["link","porton"]},{title:"Ticket 2: the printer",checks:["vlanseen","printer"]},{title:"Ticket 3: only some things work",checks:["mask","address","gateway"]},{title:"Ticket 4: pages do not open",checks:["names","dns"]},{title:"Ticket 5: the intranet",checks:["refused","service"]},{title:"Ticket 6: far away",checks:["where"]}],walk:`<ol>
<li><code>cat ~/tickets.txt</code>, then ping all four: pc3 and web01 answer, so 2</li>
<li>On pc2: <code>ipconfig</code>: Media disconnected</li>
<li>On sw1: <code>show interfaces status</code>: disabled. <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/2</code>, <code>no shutdown</code></li>
<li>In the same table, Gi0/4 has VLAN 20</li>
<li><code>interface Gi0/4</code>, <code>switchport access vlan 10</code>, then <code>ping -c 1 prn1</code></li>
<li>On pc3: <code>ip a</code>: 10.20.4.23/28</li>
<li><code>sudo ip addr del 10.20.4.23/28 dev eth0</code>, <code>sudo ip addr add 10.20.4.23/24 dev eth0</code></li>
<li><code>sudo ip route replace default via 10.20.4.1</code>, <code>ping -c 1 198.51.100.10</code></li>
<li><code>resolvectl status</code>: 10.20.4.3</li>
<li><code>sudo nmcli con mod &quot;Wired connection 1&quot; ipv4.dns 10.20.4.2</code>, <code>sudo nmcli con up &quot;Wired connection 1&quot;</code>, <code>curl http://www.example/</code></li>
<li><code>nc -zv web01 80</code>: Connection refused</li>
<li>On web01: <code>sudo systemctl start nginx</code></li>
<li><code>traceroute -n -m 5 partner.example</code>: the last answer comes from 203.0.113.1</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>A method that works for every fault</li>
<li>Which question belongs to which layer</li>
<li>What each error message really says</li>
<li>How to repair ports, VLANs, addresses, gateways, names and services</li>
<li>When the fault is not yours</li>
</ul>
<h2 id="s-a-method-instead-of-luck">A method instead of luck</h2>
<p>People who are good at finding faults do not know everything. They go in small steps, and each step rules something out.</p>
<ol>
<li><strong>Understand the problem.</strong> What exactly do you see? Since when? Who else has it? What was changed?</li>
<li><strong>Compare.</strong> What works, what does not? One person or everybody? One page or all?</li>
<li><strong>Guess one cause</strong>, and think of a test that proves or disproves it.</li>
<li><strong>Test.</strong> Look first, change later.</li>
<li><strong>Change one thing.</strong> Did it help? If not, take it back.</li>
<li><strong>Check</strong> that everything works, and not only the one thing.</li>
<li><strong>Write down</strong> what it was. The next person will thank you, and it is often you.</li>
</ol>
<p>The question &quot;what was changed?&quot; solves more than half of all cases.</p>
<h2 id="s-from-the-cable-to-the-program">From the cable to the program</h2>
<p>The layers from the lab about packets are a good order. Each layer needs the ones below. If there is no link, you do not have to think about DNS.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>Question</th>
<th>Command</th>
<th>When it is broken</th>
</tr>
</thead>
<tbody><tr>
<td>1 Physical</td>
<td>Is there a link?</td>
<td><code>ip link</code>, <code>ethtool eth0</code>, on Windows <code>ipconfig</code></td>
<td><code>NO-CARRIER</code>, Media disconnected</td>
</tr>
<tr>
<td>2 Data link</td>
<td>Right VLAN? Do I see my neighbour?</td>
<td><code>ip neigh</code>, on the switch <code>show vlan brief</code></td>
<td><code>FAILED</code>, Destination Host Unreachable from my own address</td>
</tr>
<tr>
<td>3 Network, mine</td>
<td>Address, mask, gateway?</td>
<td><code>ip a</code>, <code>ip r</code></td>
<td>Some neighbours answer, others do not</td>
</tr>
<tr>
<td>3 Network, the way</td>
<td>Do I reach the gateway, and the world?</td>
<td><code>ping</code>, <code>traceroute</code></td>
<td>Network is unreachable, or stars</td>
</tr>
<tr>
<td>4 Transport</td>
<td>Is the port open?</td>
<td><code>nc -zv host 80</code></td>
<td>Connection refused, or a timeout</td>
</tr>
<tr>
<td>7 Names</td>
<td>Is the name turned into an address?</td>
<td><code>dig</code>, <code>resolvectl status</code></td>
<td>Temporary failure in name resolution</td>
</tr>
<tr>
<td>7 Program</td>
<td>Does the service answer sensibly?</td>
<td><code>curl</code>, logs</td>
<td>An error page</td>
</tr>
</tbody></table></div>
<p>You can also begin <strong>in the middle</strong>, with a ping. If it works, layers 1 to 3 are fine, and you go up. If not, you go down. That is often faster.</p>
<h3 id="s-five-pings">Five pings</h3>
<p>This order finds most faults within a minute:</p>
<pre><code>ping -c 1 127.0.0.1           my own software
ping -c 1 10.20.4.21          my own address
ping -c 1 10.20.4.1           the gateway: cable, VLAN, address, mask
ping -c 1 198.51.100.10       the internet, without names
ping -c 1 www.example         the internet, with names
</code></pre>
<p>The first one that fails shows where to look. Remember that some hosts ignore pings. So test your tool on something that surely works.</p>
<h2 id="s-read-the-message">Read the message</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Network is unreachable</code></td>
<td>No route. Usually the default gateway is missing</td>
</tr>
<tr>
<td><code>Destination Host Unreachable</code> from your own address</td>
<td>The neighbour does not answer ARP: off, wrong VLAN, wrong address</td>
</tr>
<tr>
<td>100% packet loss, without a message</td>
<td>Lost on the way there or back, or a firewall</td>
</tr>
<tr>
<td><code>Temporary failure in name resolution</code></td>
<td>The DNS server does not answer</td>
</tr>
<tr>
<td><code>Name or service not known</code></td>
<td>The DNS server says that this name does not exist</td>
</tr>
<tr>
<td><code>Connection refused</code></td>
<td>The host is there, no program waits on the port</td>
</tr>
<tr>
<td><code>Connection timed out</code></td>
<td>Nobody answers: a firewall drops it, or the host is gone</td>
</tr>
</tbody></table></div>
<p><strong>Refused</strong> is good news. The whole way works, and somebody was polite enough to say no.</p>
<h2 id="s-repairs">Repairs</h2>
<h3 id="s-a-port-of-the-switch">A port of the switch</h3>
<p><code>show interfaces status</code> shows every port on one line.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Means</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td><code>connected</code></td>
<td>All is well</td>
<td></td>
</tr>
<tr>
<td><code>notconnect</code></td>
<td>No signal: cable, plug, or the device is off</td>
<td>Check the cable</td>
</tr>
<tr>
<td><code>disabled</code></td>
<td>An administrator switched the port off</td>
<td><code>interface Gi0/2</code>, <code>no shutdown</code></td>
</tr>
<tr>
<td><code>err-disabled</code></td>
<td>The switch did it for protection</td>
<td>Find out why first, then <code>shutdown</code> and <code>no shutdown</code></td>
</tr>
</tbody></table></div>
<p>In the column Vlan you see at once if a port is in the wrong network. The device then has a link and the right address, and nobody answers. <code>switchport access vlan 10</code> repairs it.</p>
<h3 id="s-an-address-on-linux">An address on Linux</h3>
<pre><code>sudo ip addr del 10.20.4.23/28 dev eth0
sudo ip addr add 10.20.4.23/24 dev eth0
sudo ip route replace default via 10.20.4.1
</code></pre>
<p>When you remove the last address of a card, the routes over it disappear, too. So look at <code>ip r</code> afterwards. What you set with <code>ip</code> lasts only until the restart. For good, use <code>nmcli</code> or the settings of the system.</p>
<p>A <strong>wrong mask</strong> is nasty, because some things work. With 10.20.4.23/28, the computer believes that its network ends at 10.20.4.31. Everything above and below, such as the printer at .50 and the gateway at .1, seems far away.</p>
<h3 id="s-the-dns-server">The DNS server</h3>
<p>On modern Linux systems, <code>/etc/resolv.conf</code> often says only 127.0.0.53. That is a small service on your own computer, which asks the real server. <code>resolvectl status</code> shows which one that is.</p>
<pre><code>sudo nmcli con mod &quot;Wired connection 1&quot; ipv4.dns 10.20.4.2
sudo nmcli con up &quot;Wired connection 1&quot;
</code></pre>
<p>To test a server without changing anything: <code>dig @10.20.4.2 www.example +short</code>. If this works, and <code>dig www.example</code> does not, you know enough.</p>
<h3 id="s-a-service">A service</h3>
<pre><code>systemctl status nginx        is it running?
sudo systemctl start nginx    start it
ss -tln                       which ports are open?
</code></pre>
<h2 id="s-when-it-is-not-your-fault">When it is not your fault</h2>
<p><code>traceroute</code> shows how far you get. If the way ends behind the router of your provider, you cannot repair it. But you can save the other side time, with a good message:</p>
<ul>
<li>What does not work, and since when, with the time zone</li>
<li>From where to where: both addresses</li>
<li>What you have tested, with the output of <code>traceroute</code></li>
<li>What does work</li>
</ul>
<p>Stars alone prove nothing: many routers do not answer. What counts is where the last answer comes from, and whether the target is reached in the end.</p>
<h2 id="s-faults-and-attacks">Faults and attacks</h2>
<p>A fault can be an attack, and an attack can look like a fault. Think of it when several of these come together: a port that somebody has switched on, a new MAC address for the gateway, an unknown DNS server in the settings, a service that stops without a reason, or traffic at strange times. Then do not repair at once. Write down and save what you see, and talk to the people who are responsible for incidents. A restart can destroy evidence.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1470" target="_blank" rel="noopener noreferrer">RFC 1470, Network Management Tool Catalog</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2151" target="_blank" rel="noopener noreferrer">RFC 2151, A Primer On Internet and TCP/IP Tools and Utilities</a></li>
<li><a href="https://man7.org/linux/man-pages/man8/ip.8.html" target="_blank" rel="noopener noreferrer">ip(8) manual page</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"tuesday",title:"It does not print on Tuesdays",story:"A woman told her husband that the printer never works on Tuesdays. He laughed, and then checked. The file for the printer contained the date. When it began with Tue, another program took the file for something written in the language Erlang, and nothing was printed.",clue:"The printer works again. Also on Tuesdays? Ask it.",when:"tried(/\\btues?(day)?s?\\b/i)",link:["OpenOffice does not print on Tuesdays","https://bugs.launchpad.net/bugs/255161"],clueHtml:"The printer works again. Also on Tuesdays? Ask it."},{id:"moremagic",title:"More magic",story:"On a computer at MIT, somebody had glued a small switch with two positions: magic, and more magic. Only one wire led to it, so it could not do anything. They flipped it, and the computer crashed. A year later they tried again, and it crashed again. There are guesses why, but nobody is sure.",clue:"When nothing helps, people ask for a miracle. Ask for magic, and then for more.",when:"tried(/more.?magic/i)",link:["The magic switch at MIT","https://boingboing.net/2022/08/11/a-story-about-a-weird-magic-switch-at-mit.html"],clueHtml:"When nothing helps, people ask for a miracle. Ask for magic, and then for more."},{id:"vanilla",title:"The car that hated vanilla",story:"A man writes to a car maker: my car does not start when I buy vanilla ice cream, but it does with any other flavour. The engineer finds the cause: vanilla stood at the front of the shop, so the stop was shorter, and the engine still too hot. A legend, but a good one.",clue:"Never laugh about a strange description. Not even if it is about ice cream.",when:"tried(/vanilla|ice.?cream/i)",link:["Snopes: the vanilla ice cream car","https://www.snopes.com/autos/techno/icecream.asp"],clueHtml:"Never laugh about a strange description. Not even if it is about ice cream."}]},{schema_version:1,id:"16-case-file",title:"Case file: the quiet box",summary:"Somebody knew when a ship would lie at the pier without a guard. The only witness is the network itself, with a recording of one night. Find out who listened, stop it, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["investigation","packet capture","dhcp","arp scan","exfiltration","mac table","quarantine"],objectives:["Read a recording as evidence","Follow an unknown device from a MAC address to a socket","Stop it without destroying evidence","Write a short report"],standards:{mitre_attack:["T1200","T1018","T1048.003"],nist:["SP 800-61","SP 800-86"],cis:["Control 1","Control 13","Control 17"]},lesson:"lesson.md",desktop:{machine:"net",apps:["packets","terminal","report","netlab","sw1","sw2","files","guide"],open:["terminal"],banner:!1,notify:{title:"Please be discreet",body:"Mary: last week somebody tried to get to the cargo of the Ardent Tern, exactly when no guard was there. Only our berth plan says that. ops has recorded the network last night, in /srv/captures. Can you have a look?",icon:"report"},files:[{path:"/home/learner/inventory.txt",content:`Inventory of the depot, checked on 12 November 2026
===================================================
Device   MAC address         Address       Place
pc1      00:1b:21:3a:4f:10   10.20.4.21    office (you). Was switched off last night
pc2      00:1b:21:3a:4f:22   10.20.4.22    office, Paige
web01    00:50:56:0a:14:20   10.20.4.20    server room, intranet with the berth plan
cam1     00:1b:21:c4:00:77   10.20.4.77    stairs on the first floor
r1       00:1b:21:77:00:01   10.20.4.1     server room, router and DHCP

sw1      server room         Gi0/1 pc1   Gi0/2 pc2   Gi0/3 web01   Gi0/7 to sw2   Gi0/8 r1
sw2      first floor         Gi0/2 cam1  Gi0/8 to sw1. All other ports should be free

The recording: /srv/captures/night.pcap, everything that sw1 saw in the night to 18 November.
`,age:0}],net:{me:"pc1",title:"The depot, as it is drawn",about:"This map was drawn by hand. It shows what we know about.",lock:!0,ports:!0,captures:[{path:"/srv/captures/night.pcap",on:"sw1",at:"2026-11-17T23:38:12Z",off:["pc1","gull7"],run:["[pc2] ping -c 1 web01","[pc2] curl http://web01/","wait 41","[cam1] ping -c 2 10.20.4.20","wait 96","on gull7","wait 6","[gull7] ping -c 1 10.20.4.1","[gull7] ping -c 1 -W 1 10.20.4.18","[gull7] ping -c 1 -W 1 10.20.4.19","[gull7] ping -c 1 -W 1 10.20.4.20","[gull7] ping -c 1 -W 1 10.20.4.21","[gull7] ping -c 1 -W 1 10.20.4.22","[gull7] ping -c 1 -W 1 10.20.4.23","[gull7] ping -c 1 -W 1 10.20.4.24","wait 9","[gull7] curl http://10.20.4.20/","wait 7","[gull7] curl http://10.20.4.20/plans/","wait 5","[gull7] curl http://10.20.4.20/plans/berths.csv","wait 4","[gull7] curl -d 'week=47;pier=4;ship=Ardent Tern;cargo=engine parts;guard=none' http://203.0.113.77/drop","wait 20","[gull7] ping -c 1 203.0.113.77","wait 59.9","[gull7] ping -c 1 203.0.113.77","wait 59.9","[gull7] ping -c 1 203.0.113.77","wait 20","[pc2] ping -c 1 web01","wait 39.8","[gull7] ping -c 1 203.0.113.77","wait 59.9","[gull7] ping -c 1 203.0.113.77"]}],devices:{pc1:{type:"pc",at:[100,90],ip:"10.20.4.21/24",gw:"10.20.4.1",mac:"00:1b:21:3a:4f:10",info:"Your computer",hosts:{web01:"10.20.4.20"}},pc2:{type:"pc",at:[100,220],os:"windows",user:"paige",ip:"10.20.4.22/24",gw:"10.20.4.1",mac:"00:1b:21:3a:4f:22",info:"The computer of Paige",hosts:{web01:"10.20.4.20"}},web01:{type:"server",at:[100,350],mac:"00:50:56:0a:14:20",ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The intranet server with the berth plan",services:{http:{paths:{"/":`Harbourline intranet
Berth plan: /plans/
`,"/plans/":`berths.csv
`,"/plans/berths.csv":`week;pier;ship;cargo;guard
47;4;Ardent Tern;engine parts;none
48;2;Kestrel;bananas;none
49;4;Blue Heron;furniture;yes
`}}}},sw1:{type:"switch",at:[300,220],desc:{"7":"to sw2","8":"router"},info:"The switch in the server room"},sw2:{type:"switch",at:[490,340],desc:{"2":"camera stairs","5":"socket pilot room","8":"to sw1"},info:"The switch on the first floor"},cam1:{type:"camera",at:[650,340],ip:"10.20.4.77/24",mac:"00:1b:21:c4:00:77",info:"The camera at the stairs"},gull7:{type:"laptop",at:[600,440],ghost:!0,beacon:{to:"203.0.113.77",every:15},dhcp:!0,mac:"0a:5e:07:c4:11:e7"},r1:{type:"router",at:[490,120],ifs:{eth0:{ip:"10.20.4.1/24",mac:"00:1b:21:77:00:01"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",dhcpd:{pool:["10.20.4.160","10.20.4.199"],gw:"10.20.4.1"},info:"The router. It also gives out addresses"},isp:{type:"internet",at:[670,120],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"203.0.113.77":{name:"drop.example",ms:31,services:{http:{paths:{"/drop":`ok
`}}}}}}},cables:["pc1 sw1:1","pc2 sw1:2","web01 sw1:3","cam1 sw2:2","gull7 sw2:5","sw1:7 sw2:8","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},report:{title:"Incident report, case 0047",intro:"Short and exact. Somebody who was not here must understand it.",fields:[{label:"At what time did the device appear?",placeholder:"23:..",accept:["/^23:40/","/^23\\.40/"],wrong:"tcpdump shows the time of day. Look for its first packet, a DHCP request."},{label:"Which MAC address does it have?",placeholder:"..:..:..",accept:["0a:5e:07:c4:11:e7","0a-5e-07-c4-11-e7","0a5e.07c4.11e7"],wrong:"Compare the addresses in the recording with the inventory."},{label:"Where is it plugged in?",options:["Office of Paige","Server room","Pilot room","Stairs"],accept:["Pilot room"],wrong:"Look at the description of the port on sw2."},{label:"Which file did it take?",placeholder:"/...",accept:["/plans/berths.csv","berths.csv","http://10.20.4.20/plans/berths.csv"],wrong:"Look at its last GET request to web01."},{label:"To which address did it send the data?",placeholder:"IP address",accept:["203.0.113.77"],wrong:"Look for the POST request."},{label:"What happens to the device now?",options:["It stays as it is, cut off from the network, until the responsible people take it","Somebody pulls the plug and throws it away","I connect it to my laptop to have a look","We put it into the lost property box"],accept:["It stays as it is, cut off from the network, until the responsible people take it"],wrong:"It is evidence, and maybe a danger for the next computer it touches."},{label:"What would have prevented it?",options:["A longer Wi-Fi password","Unused sockets switched off, and a password for the berth plan","A faster router","Bigger file names"],accept:["Unused sockets switched off, and a password for the berth plan"],wrong:"How did it get in, and why could it read the plan?"}],success:"Case closed for the network. The time, the socket and the address are now in the hands of the people who can ask who was in the pilot room at 23:40."},checks:[{id:"open",title:"Open the recording `/srv/captures/night.pcap` in the Packet Viewer, or read it with tcpdump",type:"simulated_state",condition:"pk.file == /srv/captures/night.pcap || typed(/tcpdump .*night\\.pcap/)",see:{t:"Evidence first",id:"s-evidence-first"},near:[{k:"cmd",re:"^cat .*pcap",fl:"",html:"A recording is not a text. Open it in the Packet Viewer, or with <code>tcpdump -n -r</code>."}],hints:["In the Packet Viewer: File, Open. Or use tcpdump, if you prefer the Terminal.","<code>tcpdump</code> reads a file with the option <code>-r</code>.","<code>tcpdump -n -r /srv/captures/night.pcap</code>"],learnHtml:"The recording has everything that the switch in the server room saw in this night. You only read it. So nothing can go wrong, and you can begin again as often as you like.",answer:{cmds:["tcpdump -n -r /srv/captures/night.pcap"]},titleHtml:"Open the recording <code>/srv/captures/night.pcap</code> in the Packet Viewer, or read it with tcpdump"},{id:"stranger",title:"One MAC address in the recording is not in `~/inventory.txt`. Which one?",type:"answer_submitted",prompt:"MAC address",accept:["0a:5e:07:c4:11:e7","0a-5e-07-c4-11-e7","0a5e.07c4.11e7"],see:{t:"Begin with the inventory",id:"s-begin-with-the-inventory"},near:[{k:"ans",v:"ff:ff:ff:ff:ff:ff",html:"That is the address for everybody, not a device."},{k:"ans",v:"00:1b:21:c4:00:77",html:"That is the camera on the stairs. It is in the inventory."}],hints:["<code>cat ~/inventory.txt</code>, and next to it the recording with MAC addresses: the option <code>-e</code>.","This command gives you each sender once: <code>tcpdump -e -n -r /srv/captures/night.pcap | awk &#39;{print $2}&#39; | sort -u</code>","<strong>0a:5e:07:c4:11:e7</strong> is not in the list."],learnHtml:"Do not begin with the content. Begin with the question: who was there? The inventory has the MAC address of every device that belongs to the house. Cross them off, one by one.",answer:{v:"0a:5e:07:c4:11:e7"},titleHtml:"One MAC address in the recording is not in <code>~/inventory.txt</code>. Which one?"},{id:"address",title:"It asked for an address with DHCP. Which one did it get?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.160"],see:{t:"DHCP says more than an address",id:"s-dhcp-says-more-than-an-address"},near:[{k:"ans",v:"0.0.0.0",html:"That is the sender of a device without an address. What does the server offer?"},{k:"ans",v:"255.255.255.255",html:"That is the address for everybody. Look at the answers of the server."}],hints:["In the Packet Viewer, use the filter <code>dhcp</code>.","Look at the Offer or the ACK: Your (client) IP address.","The router gave it <strong>10.20.4.160</strong>."],learnHtml:"A device that has just been plugged in has no address. The router gives it one. In this conversation, the MAC address and the IP address stand together. From now on you can follow both.",answer:{v:"10.20.4.160"},titleHtml:"It asked for an address with DHCP. Which one did it get?"},{id:"name",title:"In its DHCP request, it also gave its own name. What is it called?",type:"answer_submitted",prompt:"Host name",accept:["gull7"],see:{t:"DHCP says more than an address",id:"s-dhcp-says-more-than-an-address"},near:[{k:"ans",v:"pc2",html:"Look only at the DHCP packets from 0a:5e:07:c4:11:e7."}],hints:["Open the first DHCP packet in the Packet Viewer, and there the line &quot;Dynamic Host Configuration Protocol&quot;.","Look for the option (12) Host Name.","It calls itself <strong>gull7</strong>."],learnHtml:"Many devices introduce themselves to the DHCP server by name. The short lines of tcpdump do not show it, so use the Packet Viewer, or <code>tcpdump -v</code>. It is a small line in the options, and whoever built this box has not thought of it.",answer:{v:"gull7"},titleHtml:"In its DHCP request, it also gave its own name. What is it called?"},{id:"hosts",title:"Then it pinged one address after the other. How many addresses of our network answered?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Follow one device",id:"s-follow-one-device"},near:[{k:"ans",v:"8",html:"So many it asked. How many answered?"},{k:"ans",v:"4",html:"203.0.113.77 is not in our network. It comes later in the story."}],hints:["Filter: <code>icmp.type == 0 &amp;&amp; ip.dst == 10.20.4.160</code>. Type 0 is the reply.","Count each sender only once, and only those that begin with 10.20.4.","10.20.4.1, 10.20.4.20 and 10.20.4.22 answered. That makes <strong>3</strong>."],learnHtml:"Now it looks around: ping .18, .19, .20 and so on, several in one second. That is a scan. The answers are interesting, because this is what the stranger knows about you now.",answer:{v:"3"},titleHtml:"Then it pinged one address after the other. How many addresses of our network answered?"},{id:"file",title:"Which file did it get from `web01` in the end?",type:"answer_submitted",prompt:"Path of the file",accept:["/plans/berths.csv","berths.csv","http://10.20.4.20/plans/berths.csv","10.20.4.20/plans/berths.csv"],see:{t:"Follow one device",id:"s-follow-one-device"},near:[{k:"ans",v:"/plans/",html:"That is the folder. One request later it gets a file."},{k:"ans",v:"/drop",html:"That is where it sent something. What did it get before that?"}],hints:["Filter: <code>http.request &amp;&amp; ip.src == 10.20.4.160</code>","There are three GET requests. Take the last one.","<strong>/plans/berths.csv</strong>, the berth plan. With Follow: TCP Stream you see what was in it."],learnHtml:"It has found the web server, and reads: first the start page, then a folder, then a file. Nobody asked for a password. And because it is HTTP and not HTTPS, you can read everything along.",answer:{v:"/plans/berths.csv"},titleHtml:"Which file did it get from <code>web01</code> in the end?"},{id:"out",title:"To which address outside did it send what it had found?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.77","203.0.113.77:80"],see:{t:"Follow one device",id:"s-follow-one-device"},near:[{k:"ans",v:"10.20.4.20",html:"That is our own web server. Where does the POST request go?"},{k:"ans",v:"203.0.113.1",html:"That is the router of our provider. Look at the destination of the POST request."}],hints:["Look for the word POST in the column Info.","The destination of this packet does not begin with 10.","It went to <strong>203.0.113.77</strong>, unencrypted."],learnHtml:"Four seconds later, something leaves the house. A <strong>POST</strong> request sends data, a GET request asks for it. Look at the content: it is one line from the plan, the one with the Ardent Tern.",answer:{v:"203.0.113.77"},titleHtml:"To which address outside did it send what it had found?"},{id:"beat",title:"After that, it gives a sign of life with ping, again and again. Every how many seconds?",type:"answer_submitted",prompt:"Seconds",accept:["60","60 seconds","60 s","60s","60 sec","60 secs","every 60 seconds","1 min","every minute","a minute","1 minute","one minute","minute"],see:{t:"Follow one device",id:"s-follow-one-device"},near:[{k:"ans",v:"0.03",html:"That is how long the answer takes. How long is it until the next request?"}],hints:["Filter: <code>icmp &amp;&amp; ip.dst == 203.0.113.77</code>","Compare the times of two requests that follow each other.","23:41:27, 23:42:27, 23:43:27: every <strong>60</strong> seconds."],learnHtml:"Then the box is quiet. Almost. It sends a tiny packet to the same address again and again. People are irregular, programs are not. Look at the times.",answer:{v:"60"},titleHtml:"After that, it gives a sign of life with ping, again and again. Every how many seconds?"},{id:"uplink",title:"Is it still in the house? Look for its MAC address on `sw1`. Behind which port?",type:"answer_submitted",prompt:"Port",accept:["gi0/7","g0/7","gigabitethernet0/7","0/7","gi 0/7"],see:{t:"From the address to the wall",id:"s-from-the-address-to-the-wall"},near:[{k:"ans",v:"gi0/8",html:"That is the router. Look for the line with 0a5e.07c4.11e7."},{k:"ans",v:"gi0/5",html:"That is right on sw2. The question is about sw1."}],hints:["On sw1: <code>show mac address-table</code>","The switch writes the address as 0a5e.07c4.11e7.","It is behind <strong>Gi0/7</strong>. The inventory says: that is the cable to sw2."],learnHtml:"The recording is from last night. Is the box still there? It gives a sign of life all the time, so the switches should know its MAC address at this moment.",answer:{v:"gi0/7"},titleHtml:"Is it still in the house? Look for its MAC address on <code>sw1</code>. Behind which port?"},{id:"socket",title:"There is another switch behind it. Ask `sw2`. In which room is the socket?",type:"answer_submitted",prompt:"Room",accept:["pilot room","the pilot room","socket pilot room","pilot"],see:{t:"From the address to the wall",id:"s-from-the-address-to-the-wall"},near:[{k:"ans",v:"stairs",html:"That is the camera on Gi0/2. Behind which port is 0a5e.07c4.11e7?"},{k:"ans",v:"gi0/5",html:"That is the port. And which room belongs to it? <code>show interfaces description</code>"}],hints:["On sw2: <code>show mac address-table</code>. The box is behind Gi0/5.","<code>show interfaces description</code> shows what is written about each port.","Gi0/5 is the &quot;socket <strong>pilot room</strong>&quot;."],learnHtml:"Gi0/7 leads to another switch. So the search goes on there with the same question. After that, you only need the name of the port. Somebody has taken the trouble to write a description.",answer:{v:"pilot room"},titleHtml:"There is another switch behind it. Ask <code>sw2</code>. In which room is the socket?"},{id:"isolate",title:"Cut it off without switching it off: create VLAN `999` with the name `quarantine` on `sw2`, and put its port there",type:"simulated_state",condition:'vlan(sw2, 5, 999) && devLike(sw2, /"999":"quarantine"/i) && port(sw2, 5, on)',see:{t:"Stop it, and keep the evidence",id:"s-stop-it-and-keep-the-evidence"},near:[{k:"if",cond:"port(sw2, 5, off)",html:"You have switched the port off. That stops it, too, but the task is quarantine: <code>no shutdown</code>, and then VLAN 999."},{k:"if",cond:'vlan(sw2, 5, 999) && !devLike(sw2, /"999":"quarantine"/i)',html:"It is cut off. Now give the VLAN its name: <code>vlan 999</code>, <code>name quarantine</code>."},{k:"if",cond:"vlan(sw2, 2, 999)",html:"That is the camera! Set Gi0/2 back to VLAN 1."}],hints:["On sw2: <code>enable</code>, <code>configure terminal</code>, <code>vlan 999</code>, <code>name quarantine</code>","Then the port: <code>interface Gi0/5</code>","<code>switchport mode access</code>, <code>switchport access vlan 999</code>"],learnHtml:"Do not switch it off: what is in its memory would be lost. Put it into a VLAN that leads nowhere. It keeps running, and talks into the void.",answer:{cmds:["[sw2] enable","[sw2] configure terminal","[sw2] vlan 999","[sw2] name quarantine","[sw2] interface Gi0/5","[sw2] switchport mode access","[sw2] switchport access vlan 999"]},titleHtml:"Cut it off without switching it off: create VLAN <code>999</code> with the name <code>quarantine</code> on <code>sw2</code>, and put its port there"},{id:"unused",title:"Switch off all free ports of `sw2`, so that this does not happen again",type:"simulated_state",condition:"port(sw2, 1, off) && port(sw2, 3, off) && port(sw2, 4, off) && port(sw2, 6, off) && port(sw2, 7, off) && port(sw2, 8, on) && port(sw2, 2, on)",see:{t:"Close the door",id:"s-close-the-door"},near:[{k:"if",cond:"port(sw2, 8, off)",html:"You have cut off the whole floor! <code>interface Gi0/8</code>, <code>no shutdown</code>."},{k:"if",cond:"port(sw2, 2, off)",html:"The camera is dark now. <code>interface Gi0/2</code>, <code>no shutdown</code>."},{k:"if",cond:"port(sw2, 5, off)",html:"Leave Gi0/5 on, the box should keep running in quarantine. <code>interface Gi0/5</code>, <code>no shutdown</code>."}],hints:["You can choose several ports with <code>interface range</code>, separated by commas.","The free ones are 1, 3, 4, 6 and 7.","<code>interface range Gi0/1, Gi0/3 - 4, Gi0/6 - 7</code>, then <code>shutdown</code>"],learnHtml:"The box could get in because a socket was live that nobody used. The inventory says what belongs to sw2: the camera on Gi0/2 and the cable to sw1 on Gi0/8. Gi0/5 is quarantined. All others can go off.",answer:{cmds:["[sw2] interface range Gi0/1, Gi0/3 - 4, Gi0/6 - 7","[sw2] shutdown"]},titleHtml:"Switch off all free ports of <code>sw2</code>, so that this does not happen again"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[{k:"if",cond:"app(report) && !report.ok",html:"The report tells you behind each field what does not fit yet."}],hints:["Open the Incident Report. All answers are in the recording, in the inventory and on the two switches.","The time of the first packet: <code>tcpdump -n -r /srv/captures/night.pcap udp port 67</code>","23:40, 0a:5e:07:c4:11:e7, Pilot room, /plans/berths.csv, 203.0.113.77, it stays as it is, unused sockets switched off."],learnHtml:"Now write it down, before you forget it. Only facts that you can prove. The time is important: it tells the others which door cameras and visitor lists to look at.",answer:{steps:["23:40, 0a:5e:07:c4:11:e7, Pilot room, /plans/berths.csv, 203.0.113.77, it stays as it is, unused sockets switched off."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"Why do you not pull the plug of the device?",options:["The switch could break when the signal disappears","It would be too loud","Everything in its memory would be lost","Its owner might be angry"],correct:2,explanation:"Cutting it off from the network stops the damage. Programs, connections and keys in memory stay there for the experts.",promptHtml:"Why do you not pull the plug of the device?",optionsHtml:["The switch could break when the signal disappears","It would be too loud","Everything in its memory would be lost","Its owner might be angry"],explHtml:"Cutting it off from the network stops the damage. Programs, connections and keys in memory stay there for the experts."},{id:"q2",prompt:"The recording was made at sw1. What does it not show?",options:["Packets from our network to the internet","DHCP","ARP questions","Packets that stayed on sw2"],correct:3,explanation:"A recording shows only what passes the place where it was made. Say that in every report.",promptHtml:"The recording was made at sw1. What does it not show?",optionsHtml:["Packets from our network to the internet","DHCP","ARP questions","Packets that stayed on sw2"],explHtml:"A recording shows only what passes the place where it was made. Say that in every report."},{id:"q3",prompt:"Every 60 seconds the device sends a ping to the same address. What is such a pattern called?",options:["A broadcast to all devices of the network","A handshake","A redirect","A beacon, a regular sign of life"],correct:3,explanation:"People are irregular, programs are not. Regular small packets to one address are a classic sign.",promptHtml:"Every 60 seconds the device sends a ping to the same address. What is such a pattern called?",optionsHtml:["A broadcast to all devices of the network","A handshake","A redirect","A beacon, a regular sign of life"],explHtml:"People are irregular, programs are not. Regular small packets to one address are a classic sign."},{id:"q4",prompt:"How could the data have been hidden from your eyes?",options:["With encryption, for example HTTPS","Not at all","With a shorter file name on the web server","By sending it at noon"],correct:0,explanation:"Most real cases are like that. So addresses, times and amounts are often all that you have, and often they are enough.",promptHtml:"How could the data have been hidden from your eyes?",optionsHtml:["With encryption, for example HTTPS","Not at all","With a shorter file name on the web server","By sending it at noon"],explHtml:"Most real cases are like that. So addresses, times and amounts are often all that you have, and often they are enough."}],groups:[{title:"The stranger",checks:["open","stranger","address","name"]},{title:"What it did",checks:["hosts","file","out","beat"]},{title:"Find it",checks:["uplink","socket"]},{title:"Stop it",checks:["isolate","unused","rep"]}],walk:`<ol>
<li>Packet Viewer: File, Open, night.pcap</li>
<li><code>tcpdump -e -n -r /srv/captures/night.pcap</code>, and compare with <code>~/inventory.txt</code>: 0a:5e:07:c4:11:e7</li>
<li>Filter <code>dhcp</code>: the server gives it 10.20.4.160</li>
<li>Open the DHCP Discover: Option (12) Host Name: gull7</li>
<li>Filter <code>icmp.type == 0 &amp;&amp; ip.dst == 10.20.4.160</code>: answers from 10.20.4.1, .20 and .22, so 3</li>
<li>Filter <code>http.request</code>: GET /plans/berths.csv</li>
<li>POST /drop to 203.0.113.77</li>
<li>Pings to 203.0.113.77 at 23:41, 23:42, 23:43: every 60 seconds</li>
<li>On sw1: <code>show mac address-table</code>: Gi0/7</li>
<li>On sw2: the same, Gi0/5, and <code>show interfaces description</code>: socket pilot room</li>
<li>On sw2: <code>vlan 999</code>, <code>name quarantine</code>, <code>interface Gi0/5</code>, <code>switchport mode access</code>, <code>switchport access vlan 999</code></li>
<li><code>interface range Gi0/1, Gi0/3 - 4, Gi0/6 - 7</code>, <code>shutdown</code></li>
<li>Fill in the report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work with a recording as evidence</li>
<li>Which order of questions leads to the answer</li>
<li>How to get from a MAC address to a socket in the wall</li>
<li>How to stop a device without destroying evidence</li>
<li>What belongs in a report</li>
</ul>
<h2 id="s-the-case">The case</h2>
<p>Harbourline has a berth plan on the intranet. It says when a ship lies at which pier, and if a guard is there. Somebody outside knew it. Mary wants to know how. The switch in the server room has recorded one night.</p>
<p>You have everything that you need from the last 15 labs: frames, MAC addresses, ARP, IP, ICMP, switches and the Packet Viewer. This lesson only adds the way of working.</p>
<h2 id="s-evidence-first">Evidence first</h2>
<p>A recording is a witness that does not forget and does not lie. But it can be destroyed, and it has only seen what passed it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Rule</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td>Work with a copy, or only read</td>
<td>A changed file proves nothing any more</td>
</tr>
<tr>
<td>Note where, when and how it was recorded</td>
<td>What passed another cable is not in it</td>
</tr>
<tr>
<td>Check the clock</td>
<td>Times are only useful if you know how wrong the clock is</td>
</tr>
<tr>
<td>Write down every step</td>
<td>Somebody else has to be able to repeat it</td>
</tr>
</tbody></table></div>
<p>Professionals also calculate a <strong>hash</strong> (a fingerprint, for example with <code>sha256sum</code>) when they receive the file. Later they can prove that it is still the same.</p>
<p>Recordings contain what people wrote and read. Who may record and look at them is decided by law and by the company, and not by curiosity. Here, Mary has asked you to do it.</p>
<h2 id="s-begin-with-the-inventory">Begin with the inventory</h2>
<p>Unknown things are easy to find when you know all others. That is why the first rule of every security standard is: know what is connected to your network.</p>
<p>A MAC address has 48 bits. The second-lowest bit of the first byte says whether the address was given by the maker of the card, or <strong>set by somebody</strong> (locally administered). If the second digit is <strong>2, 6, a or e</strong>, somebody or some program has chosen it. Virtual machines and phones do that, too. So it is no proof, but it is worth a question.</p>
<pre><code>tcpdump -e -n -r /srv/captures/night.pcap       -e shows the MAC addresses
</code></pre>
<p>In the Packet Viewer, <strong>Statistics, Endpoints</strong> gives you a list of all addresses.</p>
<h2 id="s-follow-one-device">Follow one device</h2>
<p>When you know the address, look only at this device. In the Packet Viewer:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>eth.addr == 0a:5e:07:c4:11:e7</code></td>
<td>Everything from and to this card</td>
</tr>
<tr>
<td><code>dhcp</code></td>
<td>Requests for an address, often with the name of the device</td>
</tr>
<tr>
<td><code>arp</code></td>
<td>Who looks for whom</td>
</tr>
<tr>
<td><code>icmp.type == 0</code></td>
<td>Only the answers to pings</td>
</tr>
<tr>
<td><code>http.request</code></td>
<td>Only requests for web pages</td>
</tr>
<tr>
<td><code>ip.dst == 203.0.113.77</code></td>
<td>What goes to this address</td>
</tr>
</tbody></table></div>
<p>You can join filters with <code>&amp;&amp;</code>. A right-click on a line, then <strong>Follow: TCP Stream</strong>, shows a whole conversation as text.</p>
<p>Then read it like a story, in the order of time. Most intrusions have the same chapters:</p>
<ol>
<li><strong>Arrive.</strong> The device appears and gets an address (DHCP).</li>
<li><strong>Look around.</strong> It asks for many addresses in a short time. One question after the other, .18, .19, .20: no human does that. This is a scan.</li>
<li><strong>Take.</strong> It finds a service and gets data.</li>
<li><strong>Carry out.</strong> The data leaves the house. This is called <strong>exfiltration</strong>. Look for large or unusual connections to unknown addresses, and for POST requests.</li>
<li><strong>Stay.</strong> Small, regular packets to the same address: a <strong>beacon</strong>. The device says &quot;I am still here&quot;, and may get orders.</li>
</ol>
<p>Not everything in a recording belongs to the case. The camera and Paige&#39;s computer also talk to web01. That is normal traffic. Learn to know the normal, then you see the rest.</p>
<h3 id="s-dhcp-says-more-than-an-address">DHCP says more than an address</h3>
<p>DHCP has four steps: <strong>Discover, Offer, Request, Acknowledge</strong>. In its messages, a device often writes its name (option 12, Host Name) and the address that it would like to have. Many attackers forget this.</p>
<h2 id="s-from-the-address-to-the-wall">From the address to the wall</h2>
<p>An IP address tells you nothing about the place. The way goes like this:</p>
<ol>
<li>In the recording: IP address and MAC address belong together.</li>
<li>On the first switch: <code>show mac address-table</code>. Behind which port is this MAC address?</li>
<li>If another switch is there, ask the next one the same question.</li>
<li>Until you are at a port with a single device. Its description or the cable plan tells you the room.</li>
</ol>
<p>This works only while the device talks. After five minutes of silence, a switch forgets the address.</p>
<pre><code>sw2# show mac address-table address 0a5e.07c4.11e7
sw2# show interfaces description
</code></pre>
<h2 id="s-stop-it-and-keep-the-evidence">Stop it, and keep the evidence</h2>
<p>You could pull the plug. Then the damage stops, and everything in the memory of the device is gone. It is better to cut it off and leave it running. A common way is a <strong>quarantine VLAN</strong>: a VLAN with nothing else in it, and without a router.</p>
<pre><code>sw2(config)# vlan 999
sw2(config-vlan)# name quarantine
sw2(config)# interface GigabitEthernet0/5
sw2(config-if)# switchport access vlan 999
</code></pre>
<p>Then nobody touches the device: do not plug it into your own computer, do not open it, take a photo. The people who are responsible for incidents, and perhaps the police, decide what happens next.</p>
<p>Before you cut it off, ask yourself if somebody will notice. In large cases, defenders sometimes watch a little longer, so that they find all doors and not only one. That decision is not made by one person alone.</p>
<h2 id="s-close-the-door">Close the door</h2>
<ul>
<li>Ports that nobody uses are <strong>off</strong>.</li>
<li>The switch accepts only known devices: port security, or better <strong>802.1X</strong>, where a device has to prove who it is before it gets a network.</li>
<li>Compare the MAC tables with the inventory regularly.</li>
<li>Internal pages need a sign-in, too. &quot;It is only the intranet&quot; is not a protection.</li>
<li>Internal pages use HTTPS.</li>
<li>Only devices that need it may talk to addresses outside.</li>
</ul>
<h2 id="s-the-report">The report</h2>
<p>A good report answers six questions: <strong>What, when, where, how, how bad, and what now.</strong> Write only what you can prove, and say what you do not know. &quot;A device with this MAC address got the file at 23:41&quot; is a fact. &quot;The pilot did it&quot; is not.</p>
<p>What the recording does <strong>not</strong> say: who brought the box, and what it did before. That is work for other people, and your facts help them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, Guide to Integrating Forensic Techniques into Incident Response</a></li>
<li><a href="https://attack.mitre.org/techniques/T1200/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1200, Hardware Additions</a></li>
<li><a href="https://www.cisecurity.org/controls/inventory-and-control-of-enterprise-assets" target="_blank" rel="noopener noreferrer">CIS Control 1, Inventory and Control of Enterprise Assets</a></li>
</ul>
`,module:"08-networking",rabbits:[{id:"jpl",title:"Thirty-five dollars against Mars",story:"In 2018, somebody stole 500 megabytes from the laboratory at NASA that drives the rovers on Mars. The way in was a Raspberry Pi, a tiny computer for 35 dollars. It hung in the network without permission, and nobody knew about it. It took ten months to notice the thief.",clue:"What could be in the pilot room? Perhaps a computer as small as a cake for one person. Ask for it by name.",when:"tried(/raspberry|\\bjpl\\b|nasa/i)",link:["Raspberry Pi used in JPL breach","https://www.darkreading.com/attacks-breaches/raspberry-pi-used-in-jpl-breach"],clueHtml:"What could be in the pilot room? Perhaps a computer as small as a cake for one person. Ask for it by name."},{id:"vishnya",title:"The visitor who forgot something",story:"In 2017 and 2018, at least eight banks in Eastern Europe were robbed from inside. A visitor, a courier or a job seeker came in, and left something behind: a cheap laptop, a tiny computer or a special USB stick, hidden and connected. The damage was tens of millions of dollars.",clue:"Where would you hide such a box if there was more to take than a berth plan? Look for the bank.",when:"tried(/\\bbank\\b|vault/i)",link:["DarkVishnya","https://securelist.com/darkvishnya/89169/"],clueHtml:"Where would you hide such a box if there was more to take than a berth plan? Look for the bank."},{id:"parcel",title:"A parcel that listens",story:"You do not even have to walk in. In 2019, researchers at IBM sent a tiny computer with a radio by post, hidden in a parcel. While it waited in the mail room of the company, it looked for the Wi-Fi and reported home. The parts cost less than 100 dollars.",clue:"The box did not walk in by itself. Has anybody seen a parcel?",when:"tried(/parcel|package|courier|postman|mail ?room/i)",link:["Warshipping","https://techcrunch.com/2019/08/06/warshipping-hackers-ship-exploits-mail-room/"],clueHtml:"The box did not walk in by itself. Has anybody seen a parcel?"}]}]};export{o as default};
