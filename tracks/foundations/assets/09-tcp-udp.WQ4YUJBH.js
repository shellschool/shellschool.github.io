import"./chunk.JYSITELL.js";var o={id:"09-tcp-udp",number:9,title:"TCP, UDP and ports",tagline:"See how programs find each other, how a connection begins, lives and ends, and what an open port gives away.",skills:["Ports and services","Sockets","UDP","The three-way handshake","TCP states","Loss and congestion","Listening services","nc","Port scans","SYN floods","QUIC"],summary:"IP brings a packet to a computer. TCP and UDP bring it to the right program, in the right order, at the right speed. You watch real connections segment by segment, repair services that listen to too many people, see a port scan from both sides, and hold a server up during a flood.",qc:[18,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-ports",title:"What is a port?",summary:"One address, many programs. Learn how a number between 0 and 65535 leads a packet to the right one, and which numbers everybody should know.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["ports","services","tcp","udp","iana"],objectives:["Explain what a port is and why it exists","Know the three ranges and the most important numbers","Look up a port on Linux","Tell a number apart from the program behind it"],standards:{nist:["SP 800-123"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","ports","netlab","packets","files","guide"],open:["terminal"],banner:!1,notify:{title:"Which door?",body:"Paige: my new page is on web01, says ops. But I open web01 and see only the old intranet. Is somebody hiding it from me?",icon:"report"},files:[{path:"/home/learner/doors.txt",content:`# Doors that we use at Harbourline. Please keep this list correct!
# port  service      what for
22      ssh          remote shell
25      smtp         mail between servers
53      domain       names
80      http         web pages
143     pop3         fetch mail
443     https        web pages, encrypted
3306    mysql        cargo database
3389    rdp          remote desktop
`,age:3}],net:{me:"pc1",title:"Server room",about:"Two servers with several programs each.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[120,200],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",gate01:"10.20.4.30","www.example":"198.51.100.10"}},web01:{type:"server",at:[420,90],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server. Many programs, one address",services:{"5000":{banner:`BERTH DISPLAY v2\r
`,reply:`display: pier 4 is free\r
`,close:!0,name:"berthd"},"8080":{http:!0,body:`ShipSync test version. Hello Paige, this is your new page!
`,name:"shipsync"},http:{body:`Harbourline intranet, since 2009
`},ssh:!0,"5000/udp":{reply:`position received
`,name:"aisd"}}},gate01:{type:"server",at:[420,320],ip:"10.20.4.30/24",gw:"10.20.4.1",info:"The server for remote work. ops has moved its SSH port",services:{"2222":{banner:`SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5\r
`,name:"sshd"},ssh:!1}},sw1:{type:"switch",at:[270,200]},r1:{type:"router",at:[270,60],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1"},isp:{type:"internet",at:[120,60],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1","web01 sw1","gate01 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"two",title:"Paige is right: get the page at `http://web01/`, and then the one at `http://web01:8080/`",type:"simulated_state",condition:"typed(/^curl .*web01\\/?( |$)/) && typed(/^curl .*web01:8080/)",see:{t:"One address, many programs",id:"s-one-address-many-programs"},near:[{k:"cmd",re:"^curl .*web01 8080",fl:"",html:"The port belongs directly to the name, with a colon: <code>http://web01:8080/</code>"},{k:"if",cond:"typed(/^curl .*web01:8080/) && !typed(/^curl .*web01\\/?( |$)/)",html:"That is the page of Paige. Now get the old one, too, without a port."}],hints:["<code>curl</code> gets a web page. The port stands behind the name, after a colon.","First <code>curl http://web01/</code>, then the same with <code>:8080</code> behind web01.","<code>curl http://web01/</code> and <code>curl http://web01:8080/</code>"],learnHtml:"The IP address leads to the computer, the port leads to the program on it. On web01, two web servers run side by side. Ask both, and look at the answers.",answer:{cmds:["curl http://web01/","curl http://web01:8080/"]},titleHtml:"Paige is right: get the page at <code>http://web01/</code>, and then the one at <code>http://web01:8080/</code>"},{id:"hidden",title:"In the first address you typed no port. Which one did `curl` use?",detail:"`curl -v` says it",type:"answer_submitted",prompt:"Port",accept:["80",":80","port 80"],see:{t:"One address, many programs",id:"s-one-address-many-programs"},near:[{k:"ans",v:"443",html:"That is the number for <code>https://</code>. You typed <code>http://</code>."},{k:"ans",v:"8080",html:"That was the second address, where you typed the port yourself."}],hints:["<code>curl</code> has an option that makes it talk about what it does.","<code>curl -v http://web01/</code>. Look at the lines that begin with a star.","<code>* Connected to web01 (10.20.4.20) port 80</code>. The answer is <strong>80</strong>"],learnHtml:"You wrote no port, but the packet had one. No TCP segment can exist without it. The program adds the usual number for the kind of address that you typed.",answer:{v:"80"},titleHtml:"In the first address you typed no port. Which one did <code>curl</code> use?",detailHtml:"<code>curl -v</code> says it"},{id:"list",title:"Linux keeps a list of the usual names in `/etc/services`. Which port has `imaps`, the encrypted way to read mail?",type:"answer_submitted",prompt:"Port",accept:["993","993/tcp"],see:{t:"The list on your computer",id:"s-the-list-on-your-computer"},near:[{k:"ans",v:"143",html:"That is IMAP without encryption. The question is about <code>imaps</code>, with an s at the end."},{k:"ans",v:"995",html:"That is POP3 with encryption."}],hints:["The command is <code>getent services</code> with a name or a number.","<code>getent services imaps</code>","It prints <code>imaps 993/tcp</code>, so the port is <strong>993</strong>"],learnHtml:"Nobody knows all the numbers. Linux has a small phone book with the usual ones, and <code>getent</code> looks things up in it.",answer:{v:"993"},titleHtml:"Linux keeps a list of the usual names in <code>/etc/services</code>. Which port has <code>imaps</code>, the encrypted way to read mail?"},{id:"name",title:"Now the other way round: which name has port `3389` in this list?",type:"answer_submitted",prompt:"Name",accept:["ms-wbt-server"],see:{t:"The list on your computer",id:"s-the-list-on-your-computer"},near:[{k:"ans",v:"/^rdp$/i",html:"Everybody says RDP, and you are right about the service. But which name is written in the list?"},{k:"ans",v:"/remote ?desktop/i",html:"That is what it does. Which name is written in the list?"}],hints:["The same command works with a number.","<code>getent services 3389</code>","The name is <strong>ms-wbt-server</strong>"],learnHtml:"The names in the list are official, and some are not what people say every day. Everybody calls this service RDP, the remote desktop of Windows.",answer:{v:"ms-wbt-server"},titleHtml:"Now the other way round: which name has port <code>3389</code> in this list?"},{id:"max",title:"A port number has 16 bits. What is the highest one?",detail:"The shell can calculate: `echo $((2**16 - 1))`",type:"answer_submitted",prompt:"Number",accept:["65535","65 535","65,535"],see:{t:"One address, many programs",id:"s-one-address-many-programs"},near:[{k:"ans",v:"65536",html:"So many values there are. But the first one is 0, so what is the last one?"},{k:"ans",v:"1023",html:"That is the end of the well-known ports."},{k:"ans",v:"49151",html:"That is the end of the registered ports."}],hints:["16 bits have 2 to the power of 16 values. The highest one is one less.","<code>echo $((2**16 - 1))</code>","65536 values, from 0 to <strong>65535</strong>"],learnHtml:"In the header, there are 16 bits for the port. You know from the module about IP addresses how many values fit into a number of bits. Counting begins with 0.",answer:{v:"65535"},titleHtml:"A port number has 16 bits. What is the highest one?",detailHtml:"The shell can calculate: <code>echo $((2**16 - 1))</code>"},{id:"root",title:"Try to wait on port 80 yourself, without sudo: `nc -l 80`. What does nc answer?",type:"answer_submitted",prompt:"Message",accept:["Permission denied","nc: Permission denied"],see:{t:"Three ranges",id:"s-three-ranges"},near:[{k:"if",cond:"nc-listen == 80",html:"With sudo it works, because root may do it. Stop it with Ctrl+C, and try without sudo."},{k:"ans",v:"/in use/i",html:"That comes when another program already has the port. What happens without sudo?"}],hints:["Type <code>nc -l 80</code>, exactly like that, and read the answer.","Without sudo. The message is in English and has two words after <code>nc:</code>.","<code>nc: Permission denied</code>. The answer is <strong>Permission denied</strong>"],learnHtml:"Can you put up your own web server on port 80? The program <code>nc -l</code> waits on a port. The low numbers are protected, so that nobody on a shared computer can pretend to be the web server.",answer:{v:"Permission denied"},titleHtml:"Try to wait on port 80 yourself, without sudo: <code>nc -l 80</code>. What does nc answer?"},{id:"eph",title:"Your side of a connection needs a port, too. Linux takes one from a range. Which is the **first** number of this range?",detail:"`sysctl net.ipv4.ip_local_port_range`",type:"answer_submitted",prompt:"Number",accept:["32768"],see:{t:"Three ranges",id:"s-three-ranges"},near:[{k:"ans",v:"60999",html:"That is the last number of the range."},{k:"ans",v:"49152",html:"So says IANA, and Windows does it like that. Look what your Linux uses."}],hints:["The setting is a value of the kernel. <code>sysctl</code> reads it.","<code>sysctl net.ipv4.ip_local_port_range</code>","It shows two numbers, 32768 and 60999. The first one is <strong>32768</strong>"],learnHtml:"When you connect to a server, the answer must find its way back to your program. So your side gets a port as well, a free one from a range that the system keeps for this. It is used only as long as the connection lives.",answer:{v:"32768"},titleHtml:"Your side of a connection needs a port, too. Linux takes one from a range. Which is the <strong>first</strong> number of this range?",detailHtml:"<code>sysctl net.ipv4.ip_local_port_range</code>"},{id:"ranges",title:'Port Trainer: answer 5 questions of the kind "Which range?"',type:"simulated_state",condition:"ports.range >= 5",see:{t:"Three ranges",id:"s-three-ranges"},near:[{k:"if",cond:"ports.right >= 5 && ports.range < 5",html:"Right answers, but of another kind. Choose &quot;Which range?&quot; above the question."}],hints:["Open the Port Trainer on the desktop, and choose the kind &quot;Which range?&quot; above the question.","Up to 1023 is well-known, up to 49151 is registered, the rest is dynamic.","Five right answers are enough. They do not have to be in a row."],learnHtml:"Which range a port is in tells you a lot in a log: 443 is a service, 51914 is almost certainly somebody&#39;s client side. The borders are 1023 and 49151.",answer:{steps:["Five right answers are enough.","They do not have to be in a row."]},titleHtml:"Port Trainer: answer 5 questions of the kind &quot;Which range?&quot;"},{id:"moved",title:"ops moved the SSH of `gate01` away from port 22, somewhere between 2200 and 2230. Where is it now?",type:"answer_submitted",prompt:"Port",accept:["2222"],see:{t:"A number is not a promise",id:"s-a-number-is-not-a-promise"},near:[{k:"ans",v:"22",html:"There it is not any more. Test the ports from 2200 to 2230."},{k:"cmd",re:"^ssh gate01",fl:"",html:"Your client knocks at 22, but nobody is there any more. Find the new port with <code>nc -zv gate01 2200-2230</code>."}],hints:["<code>nc -zv</code> tests if a port is open. It takes a range, too.","<code>nc -zv gate01 2200-2230</code>. One of the lines is different.","Port 2222 says <code>succeeded!</code>. The answer is <strong>2222</strong>"],learnHtml:"Any program can use any port. Many administrators move SSH away from 22, so that the robots of the internet fill the logs less. For you it means: look, do not guess.",answer:{v:"2222"},titleHtml:"ops moved the SSH of <code>gate01</code> away from port 22, somewhere between 2200 and 2230. Where is it now?"},{id:"twins",title:"`web01` has a TCP port 5000 and a UDP port 5000. Send a line to both. What does the **UDP** one answer?",detail:"`echo hello | nc web01 5000`, and the same with `nc -u`",type:"answer_submitted",prompt:"Text",accept:["position received"],see:{t:"TCP and UDP count separately",id:"s-tcp-and-udp-count-separately"},near:[{k:"ans",v:"/pier|display/i",html:"That is the program on the TCP side. Send the line with <code>nc -u</code>."},{k:"if",cond:"typed(/nc web01 5000/) && !typed(/nc -\\w*u/)",html:"That was TCP. And now the other house: <code>nc -u</code>."}],hints:["<code>nc</code> uses TCP. With the option <code>-u</code> it uses UDP.","<code>echo hello | nc web01 5000</code>, then <code>echo hello | nc -u -w 1 web01 5000</code>","With <code>-u</code>, the answer is <strong>position received</strong>"],learnHtml:"TCP and UDP are two houses, and each has its own door 5000. Here, a display for the pier uses one, and a receiver for ship positions uses the other. Knock at both.",answer:{v:"position received"},titleHtml:"<code>web01</code> has a TCP port 5000 and a UDP port 5000. Send a line to both. What does the <strong>UDP</strong> one answer?",detailHtml:"<code>echo hello | nc web01 5000</code>, and the same with <code>nc -u</code>"},{id:"label",title:"A number is not a promise. Ask port 22 of `web01` for a web page with `curl`",type:"simulated_state",condition:"tried(/^curl .*web01:22/)",see:{t:"A number is not a promise",id:"s-a-number-is-not-a-promise"},near:[{k:"cmd",re:"^curl (-v )?https",fl:"",html:"Without the s, please. <code>curl http://web01:22/</code>"}],hints:["Write the port behind the name, as you did with 8080.","<code>curl http://web01:22/</code>","The message is <code>Received HTTP/0.9 when not allowed</code>. That is how curl says: this is no web server."],learnHtml:"What happens when you talk to the wrong program? curl speaks HTTP, and behind port 22 sits SSH. Both say something, and nobody understands anybody. When you see this message in real life, think of the wrong port first.",answer:{cmds:["curl http://web01:22/"]},titleHtml:"A number is not a promise. Ask port 22 of <code>web01</code> for a web page with <code>curl</code>"},{id:"train",title:"Port Trainer: get 10 answers right in the kinds with service names",type:"simulated_state",condition:"ports.num >= 5 && ports.name >= 5 || ports.num >= 10 || ports.name >= 10",see:{t:"The numbers to know",id:"s-the-numbers-to-know"},near:[{k:"if",cond:"ports.wrong && ports.right < 5",html:"The cards that went wrong come back soon. The tab &quot;The list&quot; helps."}],hints:["Port Trainer, and one of the kinds &quot;Service to number&quot; or &quot;Number to service&quot;.","The table is in the lesson, and in the tab &quot;The list&quot;.","Five right answers of each kind, or ten of one."],learnHtml:"In logs, firewalls and exams you see the numbers without names. If you know about twenty of them, you read twice as fast. Go for ten right answers.",answer:{steps:["Five right answers of each kind, or ten of one."]},titleHtml:"Port Trainer: get 10 answers right in the kinds with service names"},{id:"fix",title:"One line in `~/doors.txt` is wrong. Correct the port number",type:"simulated_state",condition:"has(/home/learner/doors.txt, /110\\s+pop3/) && !has(/home/learner/doors.txt, /143\\s+pop3/)",see:{t:"The numbers to know",id:"s-the-numbers-to-know"},near:[{k:"if",cond:"has(/home/learner/doors.txt, /143\\s+imap/)",html:"143 is IMAP, that is true. But the line says &quot;fetch mail&quot; with pop3. Leave the service, and correct its number."}],hints:["Look at the two protocols for reading mail.","143 is IMAP. POP3 has the lower number, 110.","<code>nano ~/doors.txt</code>, or in one line: <code>sed -i &#39;s/^143 /110 /&#39; ~/doors.txt</code>"],learnHtml:"The list of the office has a mistake, and a wrong list is worse than none. Somebody who opens the firewall by this list opens the wrong port. Compare the lines with what you have learned.",answer:{cmds:["sed -i 's/^143 /110 /' ~/doors.txt"]},titleHtml:"One line in <code>~/doors.txt</code> is wrong. Correct the port number"}],flags:[],quiz:[{id:"q1",prompt:"Two programs run on one server with one IP address. How does a packet find the right one?",options:["By the port number in the TCP or UDP header","The server gives every packet to all programs, and they sort it out","By the MAC address","By the time of day"],correct:0,explanation:"IP brings the packet to the computer, the port brings it to the program.",promptHtml:"Two programs run on one server with one IP address. How does a packet find the right one?",optionsHtml:["By the port number in the TCP or UDP header","The server gives every packet to all programs, and they sort it out","By the MAC address","By the time of day"],explHtml:"IP brings the packet to the computer, the port brings it to the program."},{id:"q2",prompt:"Which of these is a well-known port?",options:["3306","49500","443","8080"],correct:2,explanation:"Well-known ports go from 0 to 1023. 443 is HTTPS.",promptHtml:"Which of these is a well-known port?",optionsHtml:["3306","49500","443","8080"],explHtml:"Well-known ports go from 0 to 1023. 443 is HTTPS."},{id:"q3",prompt:"Port 22 of a server is open. What do you know for sure?",options:["It is a Linux server with the SSH program in its newest version","The password is weak","It has been attacked","Some program is waiting there"],correct:3,explanation:"Usually it is SSH, but any program can use any port. You only know it after you have asked.",promptHtml:"Port 22 of a server is open. What do you know for sure?",optionsHtml:["It is a Linux server with the SSH program in its newest version","The password is weak","It has been attacked","Some program is waiting there"],explHtml:"Usually it is SSH, but any program can use any port. You only know it after you have asked."},{id:"q4",prompt:"TCP 53 is open on a server. What about UDP 53?",options:["Unknown, it is a door of its own","UDP has no ports","It must be open as well, because it has the same number","It is closed"],correct:0,explanation:"TCP and UDP count separately. Each has its own 65536 ports.",promptHtml:"TCP 53 is open on a server. What about UDP 53?",optionsHtml:["Unknown, it is a door of its own","UDP has no ports","It must be open as well, because it has the same number","It is closed"],explHtml:"TCP and UDP count separately. Each has its own 65536 ports."},{id:"q5",prompt:"Why can a normal user on Linux not open port 80?",options:["The web is only for administrators","Port 80 is locked by the kernel for as long as a web server is installed on the computer","Port 80 is reserved for Windows","Ports below 1024 need special rights, so that nobody can pretend to be the web server"],correct:3,explanation:"On a computer with many users this keeps false services away from the well-known doors.",promptHtml:"Why can a normal user on Linux not open port 80?",optionsHtml:["The web is only for administrators","Port 80 is locked by the kernel for as long as a web server is installed on the computer","Port 80 is reserved for Windows","Ports below 1024 need special rights, so that nobody can pretend to be the web server"],explHtml:"On a computer with many users this keeps false services away from the well-known doors."}],groups:[{title:"One address, many doors",checks:["two","hidden"]},{title:"Names and ranges",checks:["list","name","max","root","eph","ranges"]},{title:"Knock and see",checks:["moved","twins","label","train","fix"]}],walk:`<ol>
<li><code>curl http://web01/</code>, then <code>curl http://web01:8080/</code>: one address, two programs</li>
<li><code>curl -v http://web01/</code> shows the port that curl adds</li>
<li><code>getent services imaps</code></li>
<li><code>getent services 3389</code></li>
<li>16 bits: <code>echo $((2**16 - 1))</code></li>
<li><code>nc -l 80</code> without sudo</li>
<li><code>sysctl net.ipv4.ip_local_port_range</code></li>
<li>Port Trainer, kind &quot;Which range?&quot;</li>
<li><code>nc -zv gate01 2200-2230</code></li>
<li><code>echo hello | nc web01 5000</code>, then with <code>nc -u -w 1</code></li>
<li><code>curl http://web01:22/</code></li>
<li>Port Trainer, the kinds with service names</li>
<li><code>nano ~/doors.txt</code>: POP3 is 110, 143 is IMAP</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why an IP address alone is not enough</li>
<li>What the numbers from 0 to 65535 mean, and who gives them out</li>
<li>The ports that everybody in security knows by heart</li>
<li>How to look up a port on Linux, and how to knock at one</li>
<li>Why the number tells you what to expect, but not what is there</li>
</ul>
<h2 id="s-one-address-many-programs">One address, many programs</h2>
<p>In the last module, a packet found its way from one computer to another. But a computer runs many programs at the same time. A server may offer web pages, remote logins and a database, all with the same IP address. Who gets the packet?</p>
<p>Think of an apartment house. The IP address is the street and the house number. The <strong>port</strong> is the number on the door inside. The postman needs both.</p>
<p>A port is a number of 16 bits, so it goes from <strong>0 to 65535</strong>. It is no plug and no cable, although switches have &quot;ports&quot;, too. That is another thing with the same name. This port exists only as a number in the header of <strong>TCP</strong> and <strong>UDP</strong>, the two protocols on layer 4:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>Question</th>
<th>Answer</th>
</tr>
</thead>
<tbody><tr>
<td>3, IP</td>
<td>Which computer?</td>
<td>IP address, 10.20.4.20</td>
</tr>
<tr>
<td>4, TCP or UDP</td>
<td>Which program on it?</td>
<td>Port, 80</td>
</tr>
<tr>
<td>7, application</td>
<td>What do you want?</td>
<td>GET /plans/</td>
</tr>
</tbody></table></div>
<p>A program that offers something <strong>listens</strong> on a port. It tells the operating system: give me everything that arrives for port 80. Such a program is called a <strong>service</strong>. The program that connects is the <strong>client</strong>.</p>
<p>You write a port behind the address, with a colon: <code>10.20.4.20:8080</code>. If you leave it out, your program takes the usual one. A browser takes 80 for <code>http://</code> and 443 for <code>https://</code>. So <code>http://web01/</code> and <code>http://web01:80/</code> are the same, but <code>http://web01:8080/</code> is another door with another program behind it.</p>
<h2 id="s-three-ranges">Three ranges</h2>
<p>The numbers are managed by <strong>IANA</strong>, the office that also manages the IP addresses of the world. It has divided them into three ranges:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Range</th>
<th>Name</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><strong>0 to 1023</strong></td>
<td>Well-known ports (system ports)</td>
<td>Services that everybody uses: web, mail, names</td>
</tr>
<tr>
<td><strong>1024 to 49151</strong></td>
<td>Registered ports (user ports)</td>
<td>Programs of companies and projects. They ask IANA for a number</td>
</tr>
<tr>
<td><strong>49152 to 65535</strong></td>
<td>Dynamic ports (private, ephemeral)</td>
<td>Never registered. For the short life of a connection</td>
</tr>
</tbody></table></div>
<p>Three things that surprise beginners:</p>
<ul>
<li><strong>Ports below 1024 are protected.</strong> On Linux, only root (or a program with a special right) may listen on them. The idea is from the time when many people shared one computer: nobody should be able to put up a false web server on port 80. On Windows, this rule does not exist.</li>
<li><strong>The client needs a port, too.</strong> Otherwise the answer would not find the way back to the right browser tab. Your system picks a free one. IANA says 49152 to 65535, and Windows follows that. Linux normally uses <strong>32768 to 60999</strong>.</li>
<li><strong>Port 0</strong> is reserved. When a program asks for port 0, it means &quot;give me any free one&quot;.</li>
</ul>
<p><code>sysctl net.ipv4.ip_local_port_range</code> shows which range your Linux uses.</p>
<h2 id="s-the-numbers-to-know">The numbers to know</h2>
<p>You do not need all of them. But these come up every day, in logs, firewalls and exams. The <strong>Port Trainer</strong> on the desktop helps you to learn them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Port</th>
<th>With</th>
<th>Service</th>
<th>What for</th>
</tr>
</thead>
<tbody><tr>
<td>21</td>
<td>TCP</td>
<td>FTP</td>
<td>File transfer, not encrypted</td>
</tr>
<tr>
<td><strong>22</strong></td>
<td>TCP</td>
<td>SSH</td>
<td>Remote shell, encrypted</td>
</tr>
<tr>
<td>23</td>
<td>TCP</td>
<td>Telnet</td>
<td>Remote shell, not encrypted. Should be gone</td>
</tr>
<tr>
<td><strong>25</strong></td>
<td>TCP</td>
<td>SMTP</td>
<td>Mail between servers</td>
</tr>
<tr>
<td><strong>53</strong></td>
<td>UDP, TCP</td>
<td>DNS</td>
<td>Names to addresses</td>
</tr>
<tr>
<td>67, 68</td>
<td>UDP</td>
<td>DHCP</td>
<td>Gives out addresses: server 67, client 68</td>
</tr>
<tr>
<td><strong>80</strong></td>
<td>TCP</td>
<td>HTTP</td>
<td>Web</td>
</tr>
<tr>
<td>110, 995</td>
<td>TCP</td>
<td>POP3, POP3S</td>
<td>Fetch mail, without and with encryption</td>
</tr>
<tr>
<td>123</td>
<td>UDP</td>
<td>NTP</td>
<td>Time</td>
</tr>
<tr>
<td>143, 993</td>
<td>TCP</td>
<td>IMAP, IMAPS</td>
<td>Read mail on the server, without and with encryption</td>
</tr>
<tr>
<td>161</td>
<td>UDP</td>
<td>SNMP</td>
<td>Watch devices</td>
</tr>
<tr>
<td>389, 636</td>
<td>TCP</td>
<td>LDAP, LDAPS</td>
<td>Directory of users</td>
</tr>
<tr>
<td><strong>443</strong></td>
<td>TCP, UDP</td>
<td>HTTPS</td>
<td>Web, encrypted. UDP is HTTP/3</td>
</tr>
<tr>
<td>445</td>
<td>TCP</td>
<td>SMB</td>
<td>Shared folders of Windows</td>
</tr>
<tr>
<td>3306</td>
<td>TCP</td>
<td>MySQL</td>
<td>Database</td>
</tr>
<tr>
<td><strong>3389</strong></td>
<td>TCP</td>
<td>RDP</td>
<td>Remote desktop of Windows</td>
</tr>
<tr>
<td>5432</td>
<td>TCP</td>
<td>PostgreSQL</td>
<td>Database</td>
</tr>
<tr>
<td>8080</td>
<td>TCP</td>
<td>HTTP, second choice</td>
<td>Test servers and proxies</td>
</tr>
</tbody></table></div>
<p>A pattern helps: many old protocols have an encrypted brother with another number. 80 and 443, 143 and 993, 389 and 636.</p>
<h2 id="s-the-list-on-your-computer">The list on your computer</h2>
<p>Linux keeps names and numbers in the file <code>/etc/services</code>. Programs such as <code>nc</code>, <code>ss</code> and <code>tcpdump</code> use it to print <code>http</code> instead of 80. You can search it yourself:</p>
<pre><code>$ getent services https
https                 443/tcp
$ getent services 3306
mysql                 3306/tcp
$ grep -w 53 /etc/services
</code></pre>
<p>The file is only a phone book. A line in it does not mean that the program runs here. The complete list of the world is on the website of IANA.</p>
<h2 id="s-tcp-and-udp-count-separately">TCP and UDP count separately</h2>
<p>TCP and UDP are two different protocols, and each has its own 65536 ports. TCP port 5000 and UDP port 5000 are two doors in two different houses. Two different programs can wait there. So always say both: <strong>53/udp</strong>, <strong>443/tcp</strong>. A firewall rule for one does nothing for the other.</p>
<p>In this lab you knock with <code>nc</code>. It is the simplest tool of all: it opens a connection and gives you what arrives. A whole lab is about it later.</p>
<pre><code>$ nc -zv web01 80                 is TCP port 80 open? (-z: only test, -v: tell me)
$ nc -zv gate01 2200-2230         one port after the other
$ echo hello | nc web01 5000      send a line with TCP
$ echo hello | nc -u -w 1 web01 5000   with UDP. -w 1: wait one second
</code></pre>
<p>Knock only at computers that are yours, or that you were asked to test. The lab about port scans explains why.</p>
<h2 id="s-a-number-is-not-a-promise">A number is not a promise</h2>
<p>The number is a habit, not a law. Any program can listen on any port. SSH on port 2222 works well, if you tell your client: <code>ssh -p 2222</code>. A web server can live on 22. That matters for security in three ways:</p>
<ul>
<li><strong>You must ask to know.</strong> Port 443 open means: something waits there. What it is, you see only when you talk to it.</li>
<li><strong>Attackers use familiar numbers.</strong> Malware often talks to its server on port 443, because every firewall lets that out.</li>
<li><strong>Moving a service hides it only a little.</strong> SSH on another port gets far fewer login attempts from robots, and the logs are quieter. But whoever looks at all ports finds it in seconds. It is tidiness, not protection.</li>
</ul>
<p>When you talk to the wrong door, the messages look strange. <code>curl http://web01:22/</code> says <code>Received HTTP/0.9 when not allowed</code>: curl expected a web server, and got the greeting of SSH.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml" target="_blank" rel="noopener noreferrer">Service Name and Transport Protocol Port Number Registry, IANA</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6335" target="_blank" rel="noopener noreferrer">RFC 6335: Procedures for the port number registry</a></li>
<li><a href="https://man7.org/linux/man-pages/man5/services.5.html" target="_blank" rel="noopener noreferrer">services(5), Linux manual page</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"02-sockets",title:"Sockets: who talks to whom",summary:"Hundreds of people use port 443 of one server, and nobody gets the page of another. Open real connections and see which four numbers keep them apart.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["sockets","ss","netstat","connections","nat"],objectives:["Name the five parts that identify a connection","Read the output of ss and netstat","Tell a listening socket from a connected one","Explain why one port serves thousands of clients"],standards:{mitre_attack:["T1049"],nist:["SP 800-115"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","web01","pc2","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"How does it know?",body:"Martin: Paige and I both sit in the same chat on web01, port 7000. Why does the server never mix us up? There is only one port 7000!",icon:"report"},net:{me:"pc1",title:"The chat of the office",about:"Two computers, one server, and a second server on the internet.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[100,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",pc2:"10.20.4.22","www.example":"198.51.100.10"}},pc2:{type:"pc",at:[100,310],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{web01:"10.20.4.20",pc1:"10.20.4.21","www.example":"198.51.100.10"}},web01:{type:"server",at:[420,310],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The server with the chat on port 7000",hosts:{pc1:"10.20.4.21",pc2:"10.20.4.22"},services:{"7000":{banner:`Welcome to the pier chat. You are %PEER%\r
`,reply:`(sent to everybody)\r
`,name:"chatd"},http:{body:`Harbourline intranet
`},ssh:!0,"123/udp":{reply:"time",name:"chronyd"}}},sw1:{type:"switch",at:[260,200]},r1:{type:"router",at:[420,90],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1"},isp:{type:"internet",at:[570,90],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{"7000":{banner:`Mirror. I see you as %PEER%\r
`,close:!0,reply:`bye\r
`,name:"mirror"},http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1","pc2 sw1","web01 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"open",title:"Open the chat: `nc web01 7000` in your terminal. Leave it open",type:"simulated_state",condition:"conn(pc1, web01, 7000)",see:{t:"Two ends of a line",id:"s-two-ends-of-a-line"},near:[{k:"cmd",re:"^nc -\\w*z",fl:"",html:"With <code>-z</code>, nc closes at once. Leave the option out: <code>nc web01 7000</code>"},{k:"if",cond:"ctrlc && !conn(pc1, web01, 7000)",html:"You have ended the chat. Open it again with <code>nc web01 7000</code>, and leave it open."}],hints:["In your own terminal: <code>nc</code>, the name of the server, the port.","<code>nc web01 7000</code>","Do not press Ctrl+C. The line stays open, and the cursor waits below the greeting."],learnHtml:"<code>nc</code> opens a TCP connection and then does nothing but wait: what you type goes out, what comes in is shown. The connection lives as long as you do not stop it. That is what you need to look at it in peace.",answer:{cmds:["nc web01 7000"]},titleHtml:"Open the chat: <code>nc web01 7000</code> in your terminal. Leave it open"},{id:"local",title:"Go to the window `web01` and look at its connections: `ss -tn`. Which port does **web01** use for your chat?",type:"answer_submitted",prompt:"Port",accept:["7000"],see:{t:"Reading ss",id:"s-reading-ss"},near:[{k:"cmd",re:"^ss -\\w*l",fl:"",html:"With <code>-l</code> you see only sockets that wait. Leave out the l."}],hints:["Open the window web01 on the desktop, and type the command there.","<code>ss -tn</code>. Take the line with ESTAB, and the number behind &quot;Local Address&quot;.","Under Local Address stands <code>10.20.4.20:7000</code>, so the port is <strong>7000</strong>"],learnHtml:"Your terminal is busy with the chat. So go to the server and look from the other side. <code>ss -t</code> shows TCP, <code>-n</code> shows numbers instead of names. &quot;Local&quot; is always the computer on which you type.",answer:{v:"7000"},titleHtml:"Go to the window <code>web01</code> and look at its connections: <code>ss -tn</code>. Which port does <strong>web01</strong> use for your chat?"},{id:"peer",title:"And which IP address stands under **Peer Address** there?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.21"],see:{t:"Reading ss",id:"s-reading-ss"},near:[{k:"ans",v:"10.20.4.20",html:"That is web01 itself, under Local Address. Look at the last column."}],hints:["The same line, the last column.","The part before the last colon is the address.","It is your computer, <strong>10.20.4.21</strong>"],learnHtml:"&quot;Peer&quot; is the other end of the line. The server knows exactly to whom it is talking, and it could write that into its log.",answer:{v:"10.20.4.21"},titleHtml:"And which IP address stands under <strong>Peer Address</strong> there?"},{id:"second",title:"Paige comes, too: open the same chat in the window `pc2`",type:"simulated_state",condition:"conn(pc1, web01, 7000) && conn(pc2, web01, 7000)",see:{t:"Two ends of a line",id:"s-two-ends-of-a-line"},near:[{k:"if",cond:"conn(pc2, web01, 7000) && !conn(pc1, web01, 7000)",html:"Paige is in, but your own chat is closed. Open it again: <code>nc web01 7000</code>"}],hints:["There is a window for the computer of Paige: pc2.","Type the same command there, <code>nc web01 7000</code>.","Both chats must be open at the same time."],learnHtml:"Paige wants to chat, too. There is no other door for her: she takes port 7000 like you. Will the server be confused?",answer:{cmds:["[pc2] nc web01 7000"]},titleHtml:"Paige comes, too: open the same chat in the window <code>pc2</code>"},{id:"count",title:"Look again on `web01`. How many connections does the one port 7000 have now?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Two ends of a line",id:"s-two-ends-of-a-line"},near:[{k:"ans",v:"1",html:"Is the chat of Paige still open? Look at the window pc2, then type <code>ss -tn</code> again."},{k:"ans",v:"3",html:"Count only the lines with 7000 on the left side."}],hints:["<code>ss -tn</code> in the window web01, once more.","Count the lines that begin with ESTAB and have 7000 under Local Address.","One for you and one for Paige, that makes <strong>2</strong>"],learnHtml:"Now compare the lines. Local side equal, protocol equal. The difference is on the right. That one difference is enough for the server to keep you apart.",answer:{v:"2"},titleHtml:"Look again on <code>web01</code>. How many connections does the one port 7000 have now?"},{id:"wait",title:"`web01` also has sockets that wait: `ss -tln`. What stands in the column of the other side?",detail:"Address and port, exactly as it is written",type:"answer_submitted",prompt:"Peer Address:Port",accept:["0.0.0.0:*"],see:{t:"Waiting and connected",id:"s-waiting-and-connected"},near:[{k:"ans",v:"0.0.0.0",html:"Almost. The part after the colon belongs to it."},{k:"ans",v:"*",html:"Almost. The address in front of it belongs to it, too."}],hints:["The option <code>-l</code> shows only listening sockets.","<code>ss -tln</code> in the window web01, and look at the last column.","Everywhere stands <strong>0.0.0.0:</strong>*. It means: anybody, from any port."],learnHtml:"The server also has sockets without anybody at the other end. They are the open doors. Each new visitor gets a socket of his own, and the door stays open for the next one.",answer:{v:"0.0.0.0:*"},titleHtml:"<code>web01</code> also has sockets that wait: <code>ss -tln</code>. What stands in the column of the other side?",detailHtml:"Address and port, exactly as it is written"},{id:"program",title:"Which program on `web01` runs the chat?",detail:"`sudo ss -tlnp`",type:"answer_submitted",prompt:"Name",accept:["chatd"],see:{t:"Reading ss",id:"s-reading-ss"},near:[{k:"cmd",re:"^ss -\\w*p",fl:"",html:"Without root, you see no names here. Put <code>sudo</code> in front."},{k:"ans",v:"nginx",html:"That is the web server on port 80. Look at the line with 7000."}],hints:["The option is <code>-p</code>, for process.","<code>sudo ss -tlnp</code> in the window web01. Look for the line with port 7000.","In the line with 7000 stands <code>users:((&quot;chatd&quot;,...</code>. The program is <strong>chatd</strong>"],learnHtml:"A port number is only a habit, but the operating system knows the truth: it can say which program owns the socket. For programs of other users you need root.",answer:{v:"chatd"},titleHtml:"Which program on <code>web01</code> runs the chat?",detailHtml:"<code>sudo ss -tlnp</code>"},{id:"old",title:"The older command for the same is `netstat`. How does it write the state that `ss` calls ESTAB?",type:"answer_submitted",prompt:"State",accept:["ESTABLISHED"],see:{t:"Reading ss",id:"s-reading-ss"},near:[{k:"ans",v:"LISTEN",html:"That is a waiting socket. How does it write the state of an open connection?"},{k:"cmd",re:"^netstat -\\w*l",fl:"",html:"The l shows only sockets that wait. Take <code>netstat -tn</code>."}],hints:["<code>netstat -tn</code> in the window web01.","The state is in the last column.","It writes <strong>ESTABLISHED</strong>"],learnHtml:"You will meet netstat on older servers, on macOS and on Windows. The options are nearly the same, the words a little longer.",answer:{v:"ESTABLISHED"},titleHtml:"The older command for the same is <code>netstat</code>. How does it write the state that <code>ss</code> calls ESTAB?"},{id:"udp",title:"Look at the UDP sockets of `web01`. They have no connection. Which state does `ss` show?",detail:"`ss -uln`",type:"answer_submitted",prompt:"State",accept:["UNCONN"],see:{t:"Waiting and connected",id:"s-waiting-and-connected"},near:[{k:"ans",v:"LISTEN",html:"That is the word for TCP. Look at the UDP list, <code>ss -uln</code>."}],hints:["<code>-u</code> for UDP, <code>-l</code> for sockets that wait, <code>-n</code> for numbers.","<code>ss -uln</code> in the window web01","The first column says <strong>UNCONN</strong>, short for unconnected."],learnHtml:"UDP sends without making a connection first. So a UDP socket has no life with many states. The time service of web01 is an example.",answer:{v:"UNCONN"},titleHtml:"Look at the UDP sockets of <code>web01</code>. They have no connection. Which state does <code>ss</code> show?",detailHtml:"<code>ss -uln</code>"},{id:"leave",title:"End both chats with Ctrl+C",type:"simulated_state",after:"count",condition:"tried(/^nc .*7000/) && !conn(pc1, web01, 7000) && !conn(pc2, web01, 7000)",see:{t:"Two ends of a line",id:"s-two-ends-of-a-line"},near:[{k:"if",cond:"conn(pc2, web01, 7000) && !conn(pc1, web01, 7000)",html:"Yours is closed. The chat of Paige is still open, in the window pc2."},{k:"if",cond:"conn(pc1, web01, 7000) && !conn(pc2, web01, 7000)",html:"The one of Paige is closed. Yours is still open."}],hints:["Click into the terminal with the chat, and press Ctrl+C.","The same in the window pc2.","<code>ss -tn</code> on web01 must not show any line with 7000 and ESTAB any more."],learnHtml:"End the two conversations. nc closes the connection properly, and both sides know it. What happens during such a goodbye has a lab of its own.",answer:{steps:["<code>ss -tn</code> on web01 must not show any line with 7000 and ESTAB any more."]},titleHtml:"End both chats with Ctrl+C"},{id:"own",title:"You can choose the port on your side. Open the chat from port **40100**, and see how the server greets you",detail:"`nc -p 40100 web01 7000`",type:"simulated_state",condition:"sent(tcp src port 40100 and host 10.20.4.21 and dst port 7000)",see:{t:"Two ends of a line",id:"s-two-ends-of-a-line"},near:[{k:"cmd",re:"^nc web01 7000 -p",fl:"",html:"Put the option in front of the name: <code>nc -p 40100 web01 7000</code>"},{k:"cmd",re:"^nc -p 40100 (?!web01)",fl:"",html:"After the option come the name of the server and its port: <code>nc -p 40100 web01 7000</code>"}],hints:["The option of nc for your own port is <code>-p</code>.","<code>nc -p 40100 web01 7000</code>","The greeting says <code>You are 10.20.4.21:40100</code>. End it with Ctrl+C."],learnHtml:"Normally the system chooses a free port for you. nc can ask for a certain one. This is useful when a firewall lets through only certain source ports, and it shows that the greeting tells the truth.",answer:{cmds:["nc -p 40100 web01 7000"]},titleHtml:"You can choose the port on your side. Open the chat from port <strong>40100</strong>, and see how the server greets you",detailHtml:"<code>nc -p 40100 web01 7000</code>"},{id:"nat",title:"`www.example` has a mirror on port 7000. It says as whom it sees you. Which **IP address** is that?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.2"],see:{t:"NAT changes your side",id:"s-nat-changes-your-side"},near:[{k:"ans",v:"10.20.4.21",html:"That is what you see yourself. What does the server outside say?"},{k:"ans",v:"198.51.100.10",html:"That is the address of the server. As whom does it see you?"}],hints:['Connect to port 7000 of <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a>, as you did with web01.',"<code>nc www.example 7000</code>, and read the greeting.","<code>I see you as 203.0.113.2:...</code>. The address is <strong>203.0.113.2</strong>, the public one of the router."],learnHtml:'Now ask somebody outside. Between you and <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a> sits the router with NAT. Compare what the mirror says with your own address, <code>ip a</code>.',answer:{v:"203.0.113.2"},titleHtml:"<code>www.example</code> has a mirror on port 7000. It says as whom it sees you. Which <strong>IP address</strong> is that?"}],flags:[],quiz:[{id:"q1",prompt:"Two browsers on the same computer load a page from the same server. What keeps the two connections apart?",options:["The port on the client side","The name of the browser","The two are mixed, and the browser sorts the pages by their content","The port on the server side"],correct:0,explanation:"Protocol, both addresses and the server port are equal. Only the client port differs, and that is enough.",promptHtml:"Two browsers on the same computer load a page from the same server. What keeps the two connections apart?",optionsHtml:["The port on the client side","The name of the browser","The two are mixed, and the browser sorts the pages by their content","The port on the server side"],explHtml:"Protocol, both addresses and the server port are equal. Only the client port differs, and that is enough."},{id:"q2",prompt:"What does LISTEN in the output of ss mean?",options:["Somebody is recording the traffic of this port","A program waits here for connections","The connection is slow","The port is blocked by the firewall"],correct:1,explanation:"A listening socket has no other side yet, so the peer is 0.0.0.0:*.",promptHtml:"What does LISTEN in the output of ss mean?",optionsHtml:["Somebody is recording the traffic of this port","A program waits here for connections","The connection is slow","The port is blocked by the firewall"],explHtml:"A listening socket has no other side yet, so the peer is 0.0.0.0:*."},{id:"q3",prompt:"How many clients can one web server on port 443 serve at the same time?",options:["1023","One","As many as memory and settings allow","65535, because there are no more ports"],correct:2,explanation:"All of them use port 443 on the server side. The combination with the address and port of the client is what must be unique.",promptHtml:"How many clients can one web server on port 443 serve at the same time?",optionsHtml:["1023","One","As many as memory and settings allow","65535, because there are no more ports"],explHtml:"All of them use port 443 on the server side. The combination with the address and port of the client is what must be unique."},{id:"q4",prompt:"You see ESTAB 10.20.4.21:51344 to 203.0.113.80:443. Which side is the client?",options:["Nobody can say","Both","203.0.113.80, because it stands on the right","10.20.4.21, its port is random"],correct:3,explanation:"The service sits on the well-known port, the client on a dynamic one.",promptHtml:"You see ESTAB 10.20.4.21:51344 to 203.0.113.80:443. Which side is the client?",optionsHtml:["Nobody can say","Both","203.0.113.80, because it stands on the right","10.20.4.21, its port is random"],explHtml:"The service sits on the well-known port, the client on a dynamic one."},{id:"q5",prompt:"What does an outside server see when you connect through NAT?",options:["Only your MAC address","The public address of the router, with a port that the router chose","Nothing, NAT hides the connection","Your private address and your real port, together with the name of your computer"],correct:1,explanation:"The router replaces your side of the socket pair, and translates back when the answer comes.",promptHtml:"What does an outside server see when you connect through NAT?",optionsHtml:["Only your MAC address","The public address of the router, with a port that the router chose","Nothing, NAT hides the connection","Your private address and your real port, together with the name of your computer"],explHtml:"The router replaces your side of the socket pair, and translates back when the answer comes."}],groups:[{title:"One chat, one port",checks:["open","local","peer"]},{title:"And now two",checks:["second","count"]},{title:"Sockets that wait",checks:["wait","program","old","udp"]},{title:"Your own side",checks:["leave","own","nat"]}],walk:`<ol>
<li><code>nc web01 7000</code> in your terminal, and leave it open</li>
<li>Window web01: <code>ss -tn</code>, local side</li>
<li>The same line, other side</li>
<li>Window pc2: <code>nc web01 7000</code></li>
<li>web01: <code>ss -tn</code> again</li>
<li>web01: <code>ss -tln</code></li>
<li>web01: <code>sudo ss -tlnp</code></li>
<li>web01: <code>netstat -tn</code></li>
<li>web01: <code>ss -uln</code></li>
<li>Ctrl+C in both chats</li>
<li><code>nc -p 40100 web01 7000</code>, then Ctrl+C</li>
<li><code>nc www.example 7000</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a socket is, and which five parts identify a connection</li>
<li>Why one port on a server can serve thousands of people</li>
<li>The difference between a socket that waits and one that is connected</li>
<li>To read <code>ss</code> and its older relative <code>netstat</code></li>
<li>What NAT does to your side of the connection</li>
</ul>
<h2 id="s-two-ends-of-a-line">Two ends of a line</h2>
<p>A <strong>socket</strong> is one end of a conversation between programs. It is an IP address together with a port, for example <code>10.20.4.20:443</code>. A TCP connection has two of them, one at each end. Together they are called the <strong>socket pair</strong>:</p>
<pre><code>10.20.4.21:51344  &lt;-------------&gt;  10.20.4.20:443
client, dynamic port               server, well-known port
</code></pre>
<p>An operating system recognises a connection by five parts. People call them the <strong>five-tuple</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Protocol</td>
<td>TCP</td>
</tr>
<tr>
<td>Address of one side</td>
<td>10.20.4.21</td>
</tr>
<tr>
<td>Port of one side</td>
<td>51344</td>
</tr>
<tr>
<td>Address of the other side</td>
<td>10.20.4.20</td>
</tr>
<tr>
<td>Port of the other side</td>
<td>443</td>
</tr>
</tbody></table></div>
<p>If only one of the five is different, it is another connection. That is the answer to the question of Martin: Paige has another IP address than he has. And if he opens the chat twice on the same computer, the two have different ports on his side.</p>
<p>Firewalls, routers with NAT, and the logs of security tools all work with these five parts. If you can read a five-tuple, you can read half of all network logs.</p>
<h3 id="s-how-many-fit-on-one-port">How many fit on one port?</h3>
<p>A common mistake: &quot;A server has 65535 ports, so it can have 65535 visitors.&quot; No. All visitors of a website come to port 443. The number of possible combinations with their addresses and ports is huge. The real limits are memory and settings of the server. The other direction has a limit, though: one client can have only about 28,000 connections at once to the same port of the same server, because it needs a different port on its side for each.</p>
<h2 id="s-waiting-and-connected">Waiting and connected</h2>
<p>A server program does three things: it asks for a socket, ties it to a port (<strong>bind</strong>), and begins to <strong>listen</strong>. From now on it waits. When a client connects, the system makes a <strong>new</strong> socket for this one client, and the waiting one goes on waiting.</p>
<p>So there are two kinds of TCP sockets, and you see both with <code>ss</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Listening</th>
<th>Connected</th>
</tr>
</thead>
<tbody><tr>
<td>State</td>
<td>LISTEN</td>
<td>ESTAB (established)</td>
</tr>
<tr>
<td>Other side</td>
<td>nobody yet: <code>0.0.0.0:*</code></td>
<td>address and port of the client</td>
</tr>
<tr>
<td>How many</td>
<td>one per service</td>
<td>one per client</td>
</tr>
</tbody></table></div>
<p>A programmer calls the same steps socket, bind, listen, accept. The client needs only two: socket, connect.</p>
<p>UDP knows no connections. A UDP socket is open or it is not. <code>ss</code> calls that <strong>UNCONN</strong>, unconnected.</p>
<h2 id="s-reading-ss">Reading ss</h2>
<p><code>ss</code> (socket statistics) shows the sockets of the computer on which you type it. Without options you get everything that is connected. These options are worth learning:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>-t</code>, <code>-u</code></td>
<td>TCP, UDP</td>
</tr>
<tr>
<td><code>-l</code></td>
<td>only sockets that listen</td>
</tr>
<tr>
<td><code>-a</code></td>
<td>all: listening and connected</td>
</tr>
<tr>
<td><code>-n</code></td>
<td>numbers instead of names. Faster, and clearer</td>
</tr>
<tr>
<td><code>-p</code></td>
<td>the program. For programs of other users you need sudo</td>
</tr>
</tbody></table></div>
<p>Many people learn one combination as a word: <code>ss -tulpn</code>. TCP, UDP, listening, program, numbers.</p>
<pre><code>$ ss -tn
State  Recv-Q Send-Q   Local Address:Port   Peer Address:Port Process
ESTAB  0      0           10.20.4.20:7000     10.20.4.21:41233
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>State</td>
<td>Where the connection is in its life. A later lab shows them all</td>
</tr>
<tr>
<td>Recv-Q</td>
<td>Bytes that have arrived, but the program has not read them yet</td>
</tr>
<tr>
<td>Send-Q</td>
<td>Bytes that were sent, but not confirmed yet</td>
</tr>
<tr>
<td>Local Address:Port</td>
<td><strong>this</strong> computer</td>
</tr>
<tr>
<td>Peer Address:Port</td>
<td>the <strong>other</strong> side</td>
</tr>
</tbody></table></div>
<p>&quot;Local&quot; always means the computer where the command runs. On the server, local is 7000. On the client, the same connection is shown the other way round.</p>
<p>You can filter, too:</p>
<pre><code>$ ss -tn dst 10.20.4.20                  only connections to this address
$ ss -tn &#39;( dport = :443 )&#39;              only those to port 443
$ ss -tan state established              only one state
</code></pre>
<p>The real <code>ss</code> on your own Linux also lists a line with <code>[::]</code> for IPv6 next to many services. This network has no IPv6, so you do not see it here.</p>
<h3 id="s-netstat-the-older-one">netstat, the older one</h3>
<p>On older systems, on macOS and on Windows you find <strong>netstat</strong>. The options are almost the same (<code>netstat -tulpn</code>, on Windows <code>netstat -ano</code>). It writes ESTABLISHED in full. On modern Linux it is often not installed, because it belongs to the old package net-tools.</p>
<h2 id="s-nat-changes-your-side">NAT changes your side</h2>
<p>Your private address does not exist on the internet. So the router replaces it with its public address when a packet goes out, and often it changes the port as well. It remembers each connection in a table, and turns it back when the answer comes. The outside server sees the socket pair of the router:</p>
<pre><code>you see:         10.20.4.21:41250   to  198.51.100.10:7000
the server sees: 203.0.113.2:41250  to  198.51.100.10:7000
</code></pre>
<p>A whole company can share one address, because every connection gets its own port on the router. For investigators this means: an IP address in a log is not enough to find the person. With NAT you also need the <strong>port</strong> and the exact <strong>time</strong>.</p>
<h2 id="s-what-this-gives-a-defender">What this gives a defender</h2>
<p><code>ss -tnp</code> is one of the first commands on a computer that behaves strangely. Which programs are connected, to which address, right now? A text editor that talks to an unknown address in another country is worth a question. Attackers look at the same list after a break-in, to learn who else is there (MITRE ATT&amp;CK T1049).</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man8/ss.8.html" target="_blank" rel="noopener noreferrer">ss(8), Linux manual page</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/socket.7.html" target="_blank" rel="noopener noreferrer">socket(7), Linux manual page</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9293#section-3.3.1" target="_blank" rel="noopener noreferrer">RFC 9293, section 3.3.1: what TCP remembers about a connection</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"03-udp",title:"UDP, send and forget",summary:"No greeting, no receipt, no goodbye. See how little UDP does, why that is a strength, what happens to lost datagrams, and how old UDP services become a weapon.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["udp","datagram","header","packet loss","amplification"],objectives:["Read a UDP header field by field","Decide when UDP is the better choice","Test a UDP port without being fooled","Explain amplification attacks and close the services behind them"],standards:{mitre_attack:["T1498.002"],nist:["SP 800-189"],cis:["Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","radio1","old1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Holes in the map",body:"Tyler: the buoy in front of the harbour sends its position every few seconds, but on our map it jumps. Some positions are missing. Where do they get lost, and why does nobody complain?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`Two recordings of the same minute, made by ops.
buoy-sent.pcap   at the buoy itself: everything that leaves it
buoy-got.pcap    at the network card of radio1: everything that arrives
`,owner:"root",age:0}],net:{me:"pc1",title:"The positions of the buoy",about:"The buoy reaches the office over an old radio link.",lock:!0,ports:!0,captures:[{path:"/srv/captures/buoy-sent.pcap",on:"buoy1:eth0",seed:12,at:"2026-11-18T07:30:00Z",run:["udp buoy1 10.20.4.35 4001 pos 1 54.3301 10.1522","wait 3","udp buoy1 10.20.4.35 4001 pos 2 54.3302 10.1524","wait 3","udp buoy1 10.20.4.35 4001 pos 3 54.3302 10.1527","wait 3","udp buoy1 10.20.4.35 4001 pos 4 54.3303 10.1529","wait 3","udp buoy1 10.20.4.35 4001 pos 5 54.3305 10.1530","wait 3","udp buoy1 10.20.4.35 4001 pos 6 54.3306 10.1533","wait 3","udp buoy1 10.20.4.35 4001 pos 7 54.3306 10.1536","wait 3","udp buoy1 10.20.4.35 4001 pos 8 54.3308 10.1537","wait 3","udp buoy1 10.20.4.35 4001 pos 9 54.3309 10.1540","wait 3","udp buoy1 10.20.4.35 4001 pos 10 54.3309 10.1543","wait 3","udp buoy1 10.20.4.35 4001 pos 11 54.3310 10.1545","wait 3","udp buoy1 10.20.4.35 4001 pos 12 54.3312 10.1547","wait 3","udp buoy1 10.20.4.35 4001 pos 13 54.3313 10.1550","wait 3","udp buoy1 10.20.4.35 4001 pos 14 54.3313 10.1552","wait 3","udp buoy1 10.20.4.35 4001 pos 15 54.3315 10.1555","wait 3","udp buoy1 10.20.4.35 4001 pos 16 54.3316 10.1556","wait 3","udp buoy1 10.20.4.35 4001 pos 17 54.3316 10.1559","wait 3","udp buoy1 10.20.4.35 4001 pos 18 54.3318 10.1561","wait 3","udp buoy1 10.20.4.35 4001 pos 19 54.3319 10.1564","wait 3","udp buoy1 10.20.4.35 4001 pos 20 54.3320 10.1566","wait 3"]},{path:"/srv/captures/buoy-got.pcap",on:"radio1:eth0",seed:12,at:"2026-11-18T07:30:00Z",run:["udp buoy1 10.20.4.35 4001 pos 1 54.3301 10.1522","wait 3","udp buoy1 10.20.4.35 4001 pos 2 54.3302 10.1524","wait 3","udp buoy1 10.20.4.35 4001 pos 3 54.3302 10.1527","wait 3","udp buoy1 10.20.4.35 4001 pos 4 54.3303 10.1529","wait 3","udp buoy1 10.20.4.35 4001 pos 5 54.3305 10.1530","wait 3","udp buoy1 10.20.4.35 4001 pos 6 54.3306 10.1533","wait 3","udp buoy1 10.20.4.35 4001 pos 7 54.3306 10.1536","wait 3","udp buoy1 10.20.4.35 4001 pos 8 54.3308 10.1537","wait 3","udp buoy1 10.20.4.35 4001 pos 9 54.3309 10.1540","wait 3","udp buoy1 10.20.4.35 4001 pos 10 54.3309 10.1543","wait 3","udp buoy1 10.20.4.35 4001 pos 11 54.3310 10.1545","wait 3","udp buoy1 10.20.4.35 4001 pos 12 54.3312 10.1547","wait 3","udp buoy1 10.20.4.35 4001 pos 13 54.3313 10.1550","wait 3","udp buoy1 10.20.4.35 4001 pos 14 54.3313 10.1552","wait 3","udp buoy1 10.20.4.35 4001 pos 15 54.3315 10.1555","wait 3","udp buoy1 10.20.4.35 4001 pos 16 54.3316 10.1556","wait 3","udp buoy1 10.20.4.35 4001 pos 17 54.3316 10.1559","wait 3","udp buoy1 10.20.4.35 4001 pos 18 54.3318 10.1561","wait 3","udp buoy1 10.20.4.35 4001 pos 19 54.3319 10.1564","wait 3","udp buoy1 10.20.4.35 4001 pos 20 54.3320 10.1566","wait 3"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{radio1:"10.20.4.35",old1:"10.20.4.36",buoy1:"10.20.4.90"}},radio1:{type:"server",at:[90,320],ip:"10.20.4.35/24",gw:"10.20.4.1",info:"Receives the positions of ships and buoys",services:{"5000":{reply:`position received
`,name:"aisd"},ssh:!0,"5000/udp":{reply:`position received
`,name:"aisd"},"4001/udp":{name:"aisd"}},input:{policy:"allow",rules:[{action:"deny",from:"any",proto:"udp",port:5002}]}},old1:{type:"server",at:[290,390],ip:"10.20.4.36/24",gw:"10.20.4.1",info:"The old print server. Nobody has looked at it for years",services:{ssh:!0,"19/udp":{chargen:444,name:"chargend"}},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"],files:[{path:"/etc/systemd/system/chargen.service",owner:"root",content:`[Unit]
Description=Character generator for printer tests

[Service]
ExecStart=/opt/print/chargend --udp 19

[Install]
WantedBy=multi-user.target
`,age:900},{path:"/opt/print/chargend",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"}],services:[{unit:"chargen",state:"active",since:"40d",enabled:!0,id:"chargend",ports:[{port:19,proto:"udp"}]}]}},sw1:{type:"switch",at:[270,200]},sw2:{type:"switch",at:[470,200],info:"The box on the pier"},buoy1:{type:"camera",at:[640,200],label:"buoy",ip:"10.20.4.90/24",gw:"10.20.4.1",services:{rtsp:!1},info:"The buoy. It sends its position with UDP"}},cables:["pc1 sw1","radio1 sw1","old1 sw1",["sw1:8","sw2:8",{cat:"6",len:95,loss:.09}],"buoy1 sw2"]}},checks:[{id:"send",title:'Record on `eth0` in the Packet Viewer, send one line to `radio1` with `echo "pier 4" | nc -u -w 1 radio1 5000`, and open the datagram that went out',type:"simulated_state",condition:"frame.UDP && sent(udp dst port 5000 and src host 10.20.4.21)",see:{t:"Almost nothing, and that is the point",id:"s-almost-nothing-and-that-is-the-point"},near:[{k:"if",cond:"frame.ARP && !frame.UDP",html:"That is ARP, the search for the MAC address. The datagram is right below, with the protocol UDP."},{k:"if",cond:"sent(udp dst port 5000) && !pk.live",html:"The datagram is sent, but nobody recorded it. Double-click <code>eth0</code> in the Packet Viewer, then send it again."},{k:"cmd",re:"nc radio1 5000",fl:"",html:"That was TCP. For UDP, nc needs the option <code>-u</code>."}],hints:["Open the Packet Viewer and double-click <code>eth0</code>. Then go to the terminal.","<code>echo &quot;pier 4&quot; | nc -u -w 1 radio1 5000</code>","In the Packet Viewer, click the first line with UDP in the column Protocol. The line above it may be ARP."],learnHtml:"With <code>-u</code>, nc puts your line into one datagram and sends it. No greeting before, no goodbye after. Record it, and click on the packet that leaves your computer.",answer:{cmds:['echo "pier 4" | nc -u -w 1 radio1 5000']},titleHtml:"Record on <code>eth0</code> in the Packet Viewer, send one line to <code>radio1</code> with <code>echo &quot;pier 4&quot; | nc -u -w 1 radio1 5000</code>, and open the datagram that went out"},{id:"len",title:"Open the line User Datagram Protocol. Which value has the field **Length**?",type:"answer_submitted",prompt:"Bytes",accept:["15","15 bytes"],see:{t:"The header, 8 bytes",id:"s-the-header-8-bytes"},near:[{k:"ans",v:"7",html:"That is only the data. The field counts the header as well."},{k:"ans",v:"26",html:"That is the answer of radio1. Click the datagram that goes out from 10.20.4.21."},{k:"ans",v:"49",html:"That is the size of the whole frame. The question is about the field Length inside UDP."}],hints:["Open the line &quot;User Datagram Protocol&quot; in the lower part with the small arrow.","The third line is called Length. Take the datagram that goes <strong>to</strong> port 5000.","It says <strong>15</strong>"],learnHtml:"The whole header has only four fields. Two are the ports. The third one tells the receiver where the datagram ends.",answer:{v:"15"},titleHtml:"Open the line User Datagram Protocol. Which value has the field <strong>Length</strong>?"},{id:"head",title:"Your line `pier 4` has 7 bytes, with the line end. How many bytes has the UDP header?",type:"answer_submitted",prompt:"Bytes",accept:["8","8 bytes","eight"],see:{t:"The header, 8 bytes",id:"s-the-header-8-bytes"},near:[{k:"ans",v:"20",html:"That is the header of IP, or the smallest one of TCP. UDP needs less."}],hints:["15 bytes in total, and 7 of them are your text.","Four fields with 2 bytes each.","15 - 7 = <strong>8</strong>"],learnHtml:"The length counts everything that belongs to UDP: header and data. If you know the data, the rest is the header. It is the smallest header on this layer.",answer:{v:"8"},titleHtml:"Your line <code>pier 4</code> has 7 bytes, with the line end. How many bytes has the UDP header?"},{id:"compare",title:"Send the same line with **TCP**, then compare: Statistics > Conversations, the tabs TCP and UDP",detail:'`echo "pier 4" | nc -N radio1 5000`',type:"simulated_state",condition:"sent(tcp dst port 5000) && pk.conv == tcp && pk.stats == conversations",see:{t:"Almost nothing, and that is the point",id:"s-almost-nothing-and-that-is-the-point"},near:[{k:"if",cond:"sent(tcp dst port 5000) && pk.stats == conversations && pk.conv != tcp",html:"Almost. Now click the tab TCP in this window, and compare the number of packets."}],hints:["First send the line with TCP: <code>echo &quot;pier 4&quot; | nc -N radio1 5000</code>. The recording must still run.","In the Packet Viewer: menu Statistics, then Conversations.","Click the tab UDP, look at the column Packets, and then the tab TCP."],learnHtml:"The same seven bytes, now with TCP. Look how many packets it takes. The window Conversations sorts the recording by partners, and counts.",answer:{cmds:['echo "pier 4" | nc -N radio1 5000']},titleHtml:"Send the same line with <strong>TCP</strong>, then compare: Statistics &gt; Conversations, the tabs TCP and UDP",detailHtml:"<code>echo &quot;pier 4&quot; | nc -N radio1 5000</code>"},{id:"knock",title:"Test the UDP ports 5000 to 5003 of `radio1`: `nc -zvu radio1 5000-5003`. How many does nc report as succeeded?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Testing a UDP port",id:"s-testing-a-udp-port"},near:[{k:"ans",v:"4",html:"Count only the lines that nc prints. A closed UDP port gets no line."},{k:"cmd",re:"^nc -zv radio1",fl:"",html:"That was TCP. Add the u: <code>nc -zvu radio1 5000-5003</code>"}],hints:["<code>-z</code> tests only, <code>-v</code> tells you the result, <code>-u</code> is UDP. A range is written with a minus.","<code>nc -zvu radio1 5000-5003</code>","Two lines end with <code>succeeded!</code>, so the answer is <strong>2</strong>"],learnHtml:"Test four ports at once. nc sends something to each, and waits a moment for an error.",answer:{v:"2"},titleHtml:"Test the UDP ports 5000 to 5003 of <code>radio1</code>: <code>nc -zvu radio1 5000-5003</code>. How many does nc report as succeeded?"},{id:"truth",title:"nc cannot know better. Look on `radio1` itself: which of the two ports has **no** program behind it?",detail:"`ss -uln` in the window radio1",type:"answer_submitted",prompt:"Port",accept:["5002"],see:{t:"Testing a UDP port",id:"s-testing-a-udp-port"},near:[{k:"ans",v:"5000",html:"This one is in the list of ss, so there is a program. Which one is missing?"},{k:"ans",v:"5001",html:"This one was already reported as closed: nc printed nothing for it."}],hints:["<code>ss</code> shows the sockets. <code>-u</code> for UDP, <code>-l</code> for those that wait.","<code>ss -uln</code> in the window radio1. Compare with the two ports that nc has found.","5000 is in the list, 5002 is not. A rule of the firewall swallows it. The answer is <strong>5002</strong>"],learnHtml:"&quot;Succeeded&quot; only means: no error came back. An open port is silent if the program does not like your question. A firewall that drops everything is silent, too. The computer itself knows more.",answer:{v:"5002"},titleHtml:"nc cannot know better. Look on <code>radio1</code> itself: which of the two ports has <strong>no</strong> program behind it?",detailHtml:"<code>ss -uln</code> in the window radio1"},{id:"sent",title:"Now the buoy. How many datagrams are in `/srv/captures/buoy-sent.pcap`, the recording at the buoy?",type:"answer_submitted",prompt:"Number",accept:["20","twenty"],see:{t:"Lost and nobody complains",id:"s-lost-and-nobody-complains"},near:[{k:"ans",v:"21",html:"One line too many. tcpdump also prints a line about the file. Add <code>2&gt;/dev/null</code>."}],hints:["<code>tcpdump -r</code> reads a recording. The word <code>udp</code> at the end leaves out everything else.","<code>tcpdump -n -r /srv/captures/buoy-sent.pcap udp</code>, and count, or let <code>wc -l</code> count.","There are <strong>20</strong>"],learnHtml:"ops has recorded the same minute at two places. Begin at the source. Each datagram is one line of tcpdump.",answer:{v:"20"},titleHtml:"Now the buoy. How many datagrams are in <code>/srv/captures/buoy-sent.pcap</code>, the recording at the buoy?"},{id:"got",title:"And how many of them have arrived, in `buoy-got.pcap`?",type:"answer_submitted",prompt:"Number",accept:["16","sixteen"],see:{t:"Lost and nobody complains",id:"s-lost-and-nobody-complains"},near:[{k:"ans",v:"4",html:"So many are missing. How many have arrived?"},{k:"ans",v:"20",html:"That is the recording at the buoy. Take <code>buoy-got.pcap</code>."}],hints:["The same command with the other file.","<code>tcpdump -n -r /srv/captures/buoy-got.pcap udp 2&gt;/dev/null | wc -l</code>","<strong>16</strong> have arrived. Four are gone."],learnHtml:"The same minute, at the other end. Between the two lies the old radio link.",answer:{v:"16"},titleHtml:"And how many of them have arrived, in <code>buoy-got.pcap</code>?"},{id:"first",title:"The positions are numbered: `pos 1`, `pos 2`... Which number is the first that is missing on the side of `radio1`?",type:"answer_submitted",prompt:"Number",accept:["13"],see:{t:"Lost and nobody complains",id:"s-lost-and-nobody-complains"},near:[{k:"ans",v:"14",html:"That one is missing, too. But one before it is missing as well."},{k:"ans",v:"12",html:"This one has arrived. It is the last one before the gap."}],hints:["<code>tcpdump -A</code> shows the content as text.","<code>tcpdump -A -r /srv/captures/buoy-got.pcap udp</code>, and read the numbers behind <code>pos</code>.","After <code>pos 12</code> comes <code>pos 15</code>. The first missing number is <strong>13</strong>"],learnHtml:"UDP does not notice a gap, because it does not count. But the program of the buoy writes a number into every message. So the receiver can see what is missing.",answer:{v:"13"},titleHtml:"The positions are numbered: <code>pos 1</code>, <code>pos 2</code>... Which number is the first that is missing on the side of <code>radio1</code>?"},{id:"again",title:"How many of the lost ones did the buoy send a second time?",type:"answer_submitted",prompt:"Number",accept:["0","zero","none","none of them"],see:{t:"Lost and nobody complains",id:"s-lost-and-nobody-complains"},near:[{k:"ans",v:"4",html:"Four were lost. But was any of them sent again?"}],hints:["In <code>buoy-sent.pcap</code> every number from 1 to 20 is there.","Each of them exactly once.","The buoy never learned that something was lost. It sent <strong>0</strong> a second time."],learnHtml:"TCP would have noticed the gap and sent the data again. What did the buoy do? Look at its side once more: is any number there twice?",answer:{v:"0"},titleHtml:"How many of the lost ones did the buoy send a second time?"},{id:"loud",title:"`old1` has an ancient UDP service on port 19. Send it **one** character. How many bytes come back?",detail:"`echo -n x | nc -u -w 1 old1 19 | wc -c`",type:"answer_submitted",prompt:"Bytes",accept:["444","444 bytes"],see:{t:"When UDP becomes a weapon",id:"s-when-udp-becomes-a-weapon"},near:[{k:"ans",v:"1",html:"That is what you send. What comes back?"},{k:"cmd",re:"nc old1 19",fl:"",html:"That was TCP. This service listens on UDP: <code>nc -u</code>."}],hints:["<code>echo -n x</code> sends exactly one character, without a line end. <code>wc -c</code> counts bytes.","<code>echo -n x | nc -u -w 1 old1 19 | wc -c</code>","One goes in, <strong>444</strong> come out."],learnHtml:"Port 19 is chargen, the character generator. Once it was used to test printers and lines. Whoever sends it anything gets a pile of letters. Imagine that the question has a false sender.",answer:{v:"444"},titleHtml:"<code>old1</code> has an ancient UDP service on port 19. Send it <strong>one</strong> character. How many bytes come back?",detailHtml:"<code>echo -n x | nc -u -w 1 old1 19 | wc -c</code>"},{id:"close",title:"Nobody needs this service. Switch it off on `old1` for good: its unit is called `chargen`",detail:"sudo password there: `shellschool`",type:"simulated_state",condition:"noudp(pc1, old1, 19) && unitoff(old1, chargen)",see:{t:"When UDP becomes a weapon",id:"s-when-udp-becomes-a-weapon"},near:[{k:"cmd",re:"^systemctl (stop|disable)",fl:"",html:"This needs root. Put <code>sudo</code> in front."},{k:"if",cond:"typed(/^sudo systemctl disable chargen/) && !noudp(pc1, old1, 19)",html:"It will not start any more with the computer, but it still runs. Stop it now: <code>sudo systemctl stop chargen</code>"},{k:"cmd",re:"^sudo systemctl stop chargen",fl:"",html:"Port 19 is closed. After the next start of the computer it would be back, so add <code>sudo systemctl disable chargen</code>."}],hints:["You know <code>systemctl</code> from the module about Linux administration. The window is old1.","<code>sudo systemctl disable --now chargen</code>","The password for sudo is <code>shellschool</code>. Check with <code>ss -uln</code> that port 19 is gone."],learnHtml:"Nobody has printed over this for years, but everybody can misuse it. Do not hide it behind a rule: switch it off. <code>disable</code> keeps it from starting with the computer, and <code>--now</code> also stops it at once.",answer:{cmds:["[old1] sudo systemctl disable --now chargen"]},titleHtml:"Nobody needs this service. Switch it off on <code>old1</code> for good: its unit is called <code>chargen</code>",detailHtml:"sudo password there: <code>shellschool</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does a UDP header contain?",options:["The IP addresses of both sides","Two ports, a length and a checksum","The name of the program and the time","Sequence numbers and flags"],correct:1,explanation:"Four fields of 2 bytes each, 8 bytes in total. The addresses are in the IP header.",promptHtml:"What does a UDP header contain?",optionsHtml:["The IP addresses of both sides","Two ports, a length and a checksum","The name of the program and the time","Sequence numbers and flags"],explHtml:"Four fields of 2 bytes each, 8 bytes in total. The addresses are in the IP header."},{id:"q2",prompt:"Why do video calls use UDP?",options:["Because it is encrypted","A late picture is useless, so waiting for a repetition makes no sense","UDP has larger packets, so the picture is sharper and arrives in one piece","TCP cannot carry pictures"],correct:1,explanation:"A small gap is better than a call that stops and waits.",promptHtml:"Why do video calls use UDP?",optionsHtml:["Because it is encrypted","A late picture is useless, so waiting for a repetition makes no sense","UDP has larger packets, so the picture is sharper and arrives in one piece","TCP cannot carry pictures"],explHtml:"A small gap is better than a call that stops and waits."},{id:"q3",prompt:"You send a datagram to a UDP port, and nothing comes back. What does that mean?",options:["The port is closed","The computer is off","The port is closed, because an open port always answers with at least one empty datagram","The port is open, or a firewall dropped it, or the program chose not to answer"],correct:3,explanation:"A closed port usually answers with ICMP Port Unreachable. Silence can mean many things.",promptHtml:"You send a datagram to a UDP port, and nothing comes back. What does that mean?",optionsHtml:["The port is closed","The computer is off","The port is closed, because an open port always answers with at least one empty datagram","The port is open, or a firewall dropped it, or the program chose not to answer"],explHtml:"A closed port usually answers with ICMP Port Unreachable. Silence can mean many things."},{id:"q4",prompt:"Why are open UDP services popular for amplification attacks?",options:["They have weak passwords","The sender address can be forged, and the answer is larger than the question","They run as root","They answer faster than TCP services, so an attacker needs less time for the same attack"],correct:1,explanation:"The attacker writes the address of the victim as the sender. There is no handshake that would uncover the lie.",promptHtml:"Why are open UDP services popular for amplification attacks?",optionsHtml:["They have weak passwords","The sender address can be forged, and the answer is larger than the question","They run as root","They answer faster than TCP services, so an attacker needs less time for the same attack"],explHtml:"The attacker writes the address of the victim as the sender. There is no handshake that would uncover the lie."},{id:"q5",prompt:"Who notices that a UDP datagram was lost?",options:["UDP, after 1 second","Nobody, unless the program itself keeps count","The router that threw it away sends a message to both sides","The switch"],correct:1,explanation:"Programs number their datagrams or expect an answer, if they care.",promptHtml:"Who notices that a UDP datagram was lost?",optionsHtml:["UDP, after 1 second","Nobody, unless the program itself keeps count","The router that threw it away sends a message to both sides","The switch"],explHtml:"Programs number their datagrams or expect an answer, if they care."}],groups:[{title:"A postcard under the magnifying glass",checks:["send","len","head","compare"]},{title:"Is anybody there?",checks:["knock","truth"]},{title:"The lost positions",checks:["sent","got","first","again"]},{title:"The loudspeaker",checks:["loud","close"]}],walk:`<ol>
<li>Packet Viewer, double-click <code>eth0</code>. Then <code>echo &quot;pier 4&quot; | nc -u -w 1 radio1 5000</code>, and click the datagram</li>
<li>Open User Datagram Protocol: Length</li>
<li>Length minus data</li>
<li><code>echo &quot;pier 4&quot; | nc -N radio1 5000</code>, then Statistics &gt; Conversations</li>
<li><code>nc -zvu radio1 5000-5003</code></li>
<li>Window radio1: <code>ss -uln</code></li>
<li><code>tcpdump -n -r /srv/captures/buoy-sent.pcap udp</code></li>
<li>The same with <code>buoy-got.pcap</code></li>
<li><code>tcpdump -A -r /srv/captures/buoy-got.pcap udp</code>, and compare the numbers</li>
<li>Look for a number that was sent twice</li>
<li><code>echo -n x | nc -u -w 1 old1 19 | wc -c</code></li>
<li>Window old1: <code>sudo systemctl disable --now chargen</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What UDP adds to IP, and what it leaves out on purpose</li>
<li>The four fields of the UDP header</li>
<li>When UDP is the better choice, and which services use it</li>
<li>Why a test of a UDP port is hard to read</li>
<li>How forged senders and chatty services turn UDP into a weapon</li>
</ul>
<h2 id="s-almost-nothing-and-that-is-the-point">Almost nothing, and that is the point</h2>
<p><strong>UDP</strong> is the User Datagram Protocol. Its official description from 1980 has three pages. IP brings a packet to a computer. UDP adds the ports, so that it reaches the right program, and a checksum against damage. That is all.</p>
<p>A packet of UDP is called a <strong>datagram</strong>. Think of a postcard: you write the address, throw it into the box, and go on with your day. You get no receipt. If it is lost, nobody tells you. If you write three, the third one may arrive first.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>UDP</th>
<th>TCP</th>
</tr>
</thead>
<tbody><tr>
<td>Before the first data</td>
<td>nothing</td>
<td>a handshake, one round trip</td>
</tr>
<tr>
<td>Lost packets</td>
<td>stay lost</td>
<td>are sent again</td>
</tr>
<tr>
<td>Order</td>
<td>as they come in</td>
<td>always the right one</td>
</tr>
<tr>
<td>Speed limit</td>
<td>none, the program must be careful itself</td>
<td>adapts to the network</td>
</tr>
<tr>
<td>Borders of messages</td>
<td>one send is one datagram</td>
<td>a stream of bytes without borders</td>
</tr>
<tr>
<td>To many receivers at once</td>
<td>possible (broadcast, multicast)</td>
<td>no</td>
</tr>
<tr>
<td>Header</td>
<td>8 bytes</td>
<td>20 to 60 bytes</td>
</tr>
</tbody></table></div>
<p>&quot;Unreliable&quot; is the usual word for it. It does not mean that UDP is bad. It means: no promise.</p>
<h2 id="s-the-header-8-bytes">The header, 8 bytes</h2>
<pre><code> 0               16              31
+---------------+---------------+
|  Source port  |   Dest. port  |
+---------------+---------------+
|    Length     |   Checksum    |
+---------------+---------------+
|  Data ...
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Bytes</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Source port</td>
<td>2</td>
<td>The program that sent it. The answer goes there</td>
</tr>
<tr>
<td>Destination port</td>
<td>2</td>
<td>The program that should get it</td>
</tr>
<tr>
<td>Length</td>
<td>2</td>
<td>Header and data together, so at least 8</td>
</tr>
<tr>
<td>Checksum</td>
<td>2</td>
<td>Finds damage. It covers the data, the header and the IP addresses</td>
</tr>
</tbody></table></div>
<p>Look for what is missing: no number, no flag, no &quot;I have got it&quot;. In the Packet Viewer, the UDP part of the tree fits on a few lines.</p>
<h2 id="s-who-uses-it-and-why">Who uses it, and why</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Service</th>
<th>Port</th>
<th>Why UDP</th>
</tr>
</thead>
<tbody><tr>
<td>DNS</td>
<td>53</td>
<td>One small question, one small answer. A handshake would take longer than the work</td>
</tr>
<tr>
<td>DHCP</td>
<td>67, 68</td>
<td>The computer has no address yet, and must shout to everybody</td>
</tr>
<tr>
<td>NTP</td>
<td>123</td>
<td>The time should arrive now, not after a repetition</td>
</tr>
<tr>
<td>SNMP, syslog</td>
<td>161, 514</td>
<td>Thousands of small messages from many devices</td>
</tr>
<tr>
<td>Telephone and video</td>
<td>many</td>
<td>A late sound is worth nothing</td>
</tr>
<tr>
<td>Games</td>
<td>many</td>
<td>Only the newest position counts</td>
</tr>
<tr>
<td>VPN (WireGuard), QUIC</td>
<td>51820, 443</td>
<td>They do their own, modern version of reliability</td>
</tr>
</tbody></table></div>
<p>The rule: UDP is good when the answer is small, when the newest data makes the old one worthless, or when the program wants to do the work of TCP in its own way.</p>
<h3 id="s-lost-and-nobody-complains">Lost and nobody complains</h3>
<p>If a program needs to know about losses, it has to count by itself. That is why many UDP programs write a number into every message. The receiver sees <code>pos 12</code> and then <code>pos 15</code>, and knows that two are gone. The position of a buoy is a good case for UDP: three seconds later comes a new one. Money transfers are a bad case.</p>
<h2 id="s-testing-a-udp-port">Testing a UDP port</h2>
<p>With TCP, an open port says hello, and a closed one says no. UDP has no hello:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What is there</th>
<th>What comes back</th>
</tr>
</thead>
<tbody><tr>
<td>A program that answers</td>
<td>Its answer</td>
</tr>
<tr>
<td>A program that does not like your question</td>
<td><strong>Nothing</strong></td>
</tr>
<tr>
<td>No program</td>
<td>ICMP Port Unreachable, from the target itself</td>
</tr>
<tr>
<td>A firewall that drops</td>
<td><strong>Nothing</strong></td>
</tr>
</tbody></table></div>
<p>With UDP, nc cannot know when the other side has finished. <code>-w 1</code> ends it after one second without an answer.</p>
<p>So silence has two meanings. <code>nc -zvu</code> prints <code>succeeded!</code> whenever no error comes back, and that can be wrong. The port scanner nmap is more careful, and writes <code>open|filtered</code>: open, or a firewall, I cannot tell. If you can, look on the computer itself with <code>ss -uln</code>. And remember that a scan of many UDP ports is slow, because Linux sends these ICMP errors only at a limited rate.</p>
<h2 id="s-when-udp-becomes-a-weapon">When UDP becomes a weapon</h2>
<p>Anybody can write any sender address on a postcard. With TCP this fails, because the handshake needs an answer that really arrives. UDP has no handshake, so a server believes the address in the packet. Attackers use this for <strong>amplification</strong>:</p>
<ol>
<li>The attacker sends a small question to a public UDP service.</li>
<li>As the sender, he writes the address of his <strong>victim</strong> (this is called <strong>spoofing</strong>).</li>
<li>The server sends its large answer to the victim, who never asked.</li>
<li>With thousands of such servers, a few megabits become terabits.</li>
</ol>
<p>How dangerous a service is depends on its factor: bytes out for each byte in. DNS and NTP servers with bad settings reach 30 to 500, and a service called memcached reached 51,000 in 2018. Ancient test services such as <strong>chargen</strong> (port 19) send up to 512 characters for a single one.</p>
<p>What helps:</p>
<ul>
<li><strong>Switch off</strong> what nobody uses. Old test services (echo 7, discard 9, chargen 19) have no place in a network of today.</li>
<li><strong>Do not let the whole internet ask.</strong> A DNS server for the office answers only the office.</li>
<li><strong>No forged senders out of your network.</strong> Routers of providers should drop packets whose sender cannot be right. This rule has a name, <strong>BCP 38</strong>.</li>
<li>A victim cannot stop it alone. The provider has to filter before the line is full.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc768" target="_blank" rel="noopener noreferrer">RFC 768: User Datagram Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8085" target="_blank" rel="noopener noreferrer">RFC 8085: UDP usage guidelines</a></li>
<li><a href="https://www.cisa.gov/news-events/alerts/2014/01/17/udp-based-amplification-attacks" target="_blank" rel="noopener noreferrer">UDP-based amplification attacks, CISA</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"04-handshake",title:"The three-way handshake",summary:"SYN, SYN-ACK, ACK. Before the first byte of data, two computers agree that both can hear each other. Watch it packet by packet, and learn what it looks like when it fails.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["tcp","handshake","syn","tcpdump","packet analysis"],objectives:["Recognise the three segments of the handshake","Tell apart: accepted, refused and no answer","Read TCP flags in the Packet Viewer and in tcpdump","Filter a recording for new connections"],standards:{nist:["SP 800-94"],cis:["Control 8","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","netlab","web01","files","guide"],open:["terminal"],banner:!1,notify:{title:"Three tickets, three reasons",body:"Owen: three people cannot reach something. One gets an error at once, one waits for ever, one waits half a second for every page. Please find out what the network really says.",icon:"report"},net:{me:"pc1",title:"Knocking at doors",about:"One server that answers, one that hides, and one far away.",lock:!0,ports:!0,captures:[{path:"/srv/captures/morning.pcap",on:"pc2:eth0",at:"2026-11-18T07:58:04Z",run:["[pc2] curl http://web01/","wait 2","[pc2] nc -zv web01 3306","wait 1","[pc2] curl http://www.example/","wait 3","[pc2] nc -zv -w 2 vault1 443","wait 1","[pc2] nc -zv web01 22","wait 2","[pc2] nc -zv web01 5900"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",vault1:"10.20.4.44","www.example":"198.51.100.10"}},pc2:{type:"pc",at:[90,330],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{web01:"10.20.4.20",vault1:"10.20.4.44","www.example":"198.51.100.10"}},web01:{type:"server",at:[420,210],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server",services:{http:{body:`Harbourline intranet
`},ssh:!0}},vault1:{type:"server",at:[420,350],ip:"10.20.4.44/24",gw:"10.20.4.1",info:"The backup server. Its firewall drops everything that it does not expect",services:{ssh:!0,https:!0},input:{policy:"deny",rules:[{action:"allow",from:"10.20.4.60",to:"any",proto:"tcp",port:22}]}},sw1:{type:"switch",at:[260,210]},r1:{type:"router",at:[420,80],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1"},isp:{type:"internet",at:[580,80],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:180,services:{http:{body:`Hello from the other side of the sea.
`}}}}}},cables:["pc1 sw1","pc2 sw1","web01 sw1","vault1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"syn",title:"Record on `eth0` in the Packet Viewer, load the page `http://web01/` with curl, and click the very first segment of the connection: **[SYN]**",type:"simulated_state",condition:"seg.SYN && sent(tcp dst port 80)",see:{t:"Can you hear me?",id:"s-can-you-hear-me"},near:[{k:"if",cond:"seg.SYN-ACK && !seg.SYN",html:"That is the answer, [SYN, ACK]. The one before it is the first."},{k:"if",cond:"sent(tcp dst port 80) && !pk.live && !pk.stopped",html:"The page is loaded, but nobody has recorded it. Double-click <code>eth0</code> in the Packet Viewer, and load it again."}],hints:["Open the Packet Viewer, double-click <code>eth0</code>, then go to the terminal.","<code>curl http://web01/</code>","In the Packet Viewer, click the first grey line. In the column Info stands <code>[SYN]</code>."],learnHtml:"Every TCP connection of the world begins with this one segment. It carries no data, only the wish to connect. Record a connection, and catch it.",answer:{cmds:["curl http://web01/"]},titleHtml:"Record on <code>eth0</code> in the Packet Viewer, load the page <code>http://web01/</code> with curl, and click the very first segment of the connection: <strong>[SYN]</strong>"},{id:"hex",title:"In the tree below, open Transmission Control Protocol. Which value do the **Flags** of this segment have?",detail:"It begins with 0x",type:"answer_submitted",prompt:"Hexadecimal",accept:["0x002","0x02","0x2","002"],see:{t:"Flags are single bits",id:"s-flags-are-single-bits"},near:[{k:"ans",v:"0x012",html:"That is the second segment, SYN and ACK together. Click the first one."},{k:"ans",v:"2",html:"You are right about the value. Write it as it stands there, with 0x."}],hints:["Open the line Transmission Control Protocol, and look for Flags.","The value stands in front of the bracket: <code>Flags: 0x... (SYN)</code>","It is <strong>0x002</strong>"],learnHtml:"The flags are eight switches in one byte. Each has a value, and the values of all switches that are on are added. In the first segment only one is on.",answer:{v:"0x002"},titleHtml:"In the tree below, open Transmission Control Protocol. Which value do the <strong>Flags</strong> of this segment have?",detailHtml:"It begins with 0x"},{id:"reply",title:"Click the answer of the server. Which **two** flags are set in it?",type:"answer_submitted",prompt:"Two flags",accept:["SYN, ACK","syn ack","syn-ack","syn+ack","syn and ack","ack, syn","ack syn","/^syn ?[\\/&] ?ack$/i"],see:{t:"Can you hear me?",id:"s-can-you-hear-me"},near:[{k:"ans",v:"syn",html:"That is one of them. There is a second one."},{k:"ans",v:"ack",html:"That is one of them. There is a second one."}],hints:["It is the next line. Source and destination have changed places.","In the column Info, the flags stand in square brackets.","<code>[SYN, ACK]</code>. The answer is <strong>SYN, ACK</strong>"],learnHtml:"The server answers with one segment that says two things at once: I confirm yours, and here is mine. So two flags are on.",answer:{v:"SYN, ACK"},titleHtml:"Click the answer of the server. Which <strong>two</strong> flags are set in it?"},{id:"flow",title:"See it as a picture: Statistics > Flow Graph",type:"simulated_state",condition:"pk.stats == flow",see:{t:"Can you hear me?",id:"s-can-you-hear-me"},near:[],hints:["The menu is above the list of packets.","Statistics, then Flow Graph.","If you see too much, take the button &quot;TCP Flows&quot;."],learnHtml:"A list shows the order, a picture shows the conversation. In the flow graph, each computer is a vertical line, and each arrow is one segment.",answer:{steps:["If you see too much, take the button &quot;TCP Flows&quot;."]},titleHtml:"See it as a picture: Statistics &gt; Flow Graph"},{id:"before",title:"How many segments go over the cable **before** the first byte of data?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Can you hear me?",id:"s-can-you-hear-me"},near:[{k:"ans",v:"4",html:"The fourth already carries data, the request GET. How many are before it?"},{k:"ans",v:"2",html:"After the SYN-ACK comes one more from the client."}],hints:["Count the arrows from the top. The first one with <code>Len:</code> is the request of curl.","SYN, then SYN-ACK, then ACK.","<strong>3</strong> segments, therefore the name three-way handshake."],learnHtml:"In the picture, look for the first arrow with a length. Everything above it was only the agreement. On a fast network you do not notice it. The next task is about a slow one.",answer:{v:"3"},titleHtml:"How many segments go over the cable <strong>before</strong> the first byte of data?"},{id:"rtt",title:"The page of `www.example` is slow for everybody. How many milliseconds does the handshake alone take?",detail:"`curl -s -o /dev/null -w '%{time_connect}\\n' http://www.example/` shows seconds",type:"answer_submitted",prompt:"Milliseconds",accept:["180","/^18[01]([.,]\\d+)? ?(ms)?$/","/^0?[.,]18\\d* ?s?$/"],see:{t:"What a handshake costs",id:"s-what-a-handshake-costs"},near:[{k:"ans",v:"/^36\\d/",html:"That is the time of the whole page, two round trips. Take only the handshake, <code>time_connect</code>."},{k:"ans",v:"0",html:"Look at the digits behind the point: 0.180 seconds. How many milliseconds?"}],hints:["<code>-w</code> prints numbers after the transfer. <code>%{time_connect}</code> is the end of the handshake, in seconds.","<code>curl -s -o /dev/null -w &#39;%{time_connect}\\n&#39; http://www.example/</code>","It says 0.180 seconds, and that is <strong>180</strong> milliseconds."],learnHtml:'The server of <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a> is far away. SYN there, SYN-ACK back: that is one round trip, and nobody can make it shorter. curl can measure when the handshake is over.',answer:{v:"180"},titleHtml:"The page of <code>www.example</code> is slow for everybody. How many milliseconds does the handshake alone take?",detailHtml:"<code>curl -s -o /dev/null -w &#39;%{time_connect}\\n&#39; http://www.example/</code> shows seconds"},{id:"refused",title:"Ticket 1: knock at port 3306 of `web01` with `nc -zv`, and click the answer in the Packet Viewer",type:"simulated_state",condition:"seg.RST && sent(tcp dst port 3306)",see:{t:"Three possible outcomes",id:"s-three-possible-outcomes"},near:[{k:"if",cond:"sent(tcp dst port 3306) && !seg.RST",html:"The answer is there: click the red line with [RST, ACK] in the Packet Viewer."}],hints:["The recording must still run. If not, start it again with the first button.","<code>nc -zv web01 3306</code>, then look for the red line in the Packet Viewer.","Click the line with <code>[RST, ACK]</code>."],learnHtml:"Ticket 1: the error comes at once. Repeat it, and look at what the server really says. A computer with nobody at this port answers very clearly.",answer:{cmds:["nc -zv web01 3306"]},titleHtml:"Ticket 1: knock at port 3306 of <code>web01</code> with <code>nc -zv</code>, and click the answer in the Packet Viewer"},{id:"silent",title:"Ticket 2: knock at port 443 of `vault1`, and give it 5 seconds: `nc -zv -w 5 vault1 443`. How many times does your computer send the SYN?",type:"answer_submitted",prompt:"Number",accept:["3","three","3 times"],see:{t:"Three possible outcomes",id:"s-three-possible-outcomes"},near:[{k:"ans",v:"2",html:"Those are the repetitions. The first one counts, too."},{k:"ans",v:"1",html:"Look at the list again after the 5 seconds are over."}],hints:["<code>nc -zv -w 5 vault1 443</code>, and watch the Packet Viewer meanwhile.","The repetitions are marked <code>[TCP Retransmission]</code>. Count them together with the first one.","At 0, 1 and 3 seconds: <strong>3</strong> times"],learnHtml:"Ticket 2: nothing happens for a long time. vault1 has a firewall that drops everything, without a word. Your computer thinks that its SYN was lost, and tries again.",answer:{v:"3"},titleHtml:"Ticket 2: knock at port 443 of <code>vault1</code>, and give it 5 seconds: <code>nc -zv -w 5 vault1 443</code>. How many times does your computer send the SYN?"},{id:"filter",title:"Show only the first segments of connections: use a display filter that finds SYN **without** ACK",type:"simulated_state",condition:"pk.filter ~ /syn.*(ack *(==|eq) *(0|false)|! *tcp\\.flags\\.ack|not +tcp\\.flags\\.ack)|flags *(==|eq) *(0x0*2|2)\\b/i || pk.filter ~ /(ack *(==|eq) *(0|false)|! *tcp\\.flags\\.ack).*syn/i",see:{t:"Filters for new connections",id:"s-filters-for-new-connections"},near:[{k:"if",cond:'pk.filter == "tcp.flags.syn == 1"',html:"This also shows the answers, SYN-ACK. Add <code>&amp;&amp; tcp.flags.ack == 0</code>."},{k:"if",cond:'pk.filter == "tcp.flags.syn"',html:"This also shows the answers, SYN-ACK. Add <code>&amp;&amp; !tcp.flags.ack</code>."}],hints:["The display filter is the line above the list. Both conditions are joined with <code>&amp;&amp;</code>.","The fields are called <code>tcp.flags.syn</code> and <code>tcp.flags.ack</code>.","<code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>"],learnHtml:"In a real recording there are thousands of lines. The first segment of each connection is enough to know who wanted to talk to whom. It has SYN, but not ACK.",answer:{steps:["<code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>"]},titleHtml:"Show only the first segments of connections: use a display filter that finds SYN <strong>without</strong> ACK"},{id:"letters",title:"`/srv/captures/morning.pcap` is a recording from the computer of Paige. How does `tcpdump` write the flags of a SYN-ACK?",detail:"`tcpdump -n -r /srv/captures/morning.pcap tcp`",type:"answer_submitted",prompt:"In square brackets",accept:["[S.]","Flags [S.]"],see:{t:"Flags are single bits",id:"s-flags-are-single-bits"},near:[{k:"ans",v:"S",html:"Write it exactly as tcpdump prints it, with the square brackets and everything inside."},{k:"ans",v:"[S]",html:"That is the SYN of the client. Look at the next line."},{k:"ans",v:"[.]",html:"That is an ACK alone. Look at the second line of the recording."}],hints:["<code>tcpdump -n -r /srv/captures/morning.pcap tcp</code>","The first line is a SYN, <code>[S]</code>. The second line is the answer.","The dot stands for ACK: <strong>[S.]</strong>"],learnHtml:"Servers have no windows, so there you read recordings with tcpdump. It writes the flags as single letters in square brackets. The one for ACK looks strange.",answer:{v:"[S.]"},titleHtml:"<code>/srv/captures/morning.pcap</code> is a recording from the computer of Paige. How does <code>tcpdump</code> write the flags of a SYN-ACK?",detailHtml:"<code>tcpdump -n -r /srv/captures/morning.pcap tcp</code>"},{id:"closed",title:"Two of her attempts were refused. One was port 3306. Which was the other port?",type:"answer_submitted",prompt:"Port",accept:["5900"],see:{t:"Three possible outcomes",id:"s-three-possible-outcomes"},near:[{k:"ans",v:"443",html:"That one was never refused. It got no answer at all."},{k:"ans",v:"22",html:"That RST comes from the computer of Paige, not from the server. The connection to 22 was open before."},{k:"ans",v:"3306",html:"That is the one you know already. There is another one."}],hints:["RST is the letter R. Its line comes from <code>10.20.4.20</code>, with the port behind the address.","<code>tcpdump -n -r /srv/captures/morning.pcap &#39;tcp[tcpflags] &amp; tcp-rst != 0&#39;</code>","<code>10.20.4.20.5900 &gt; ...: Flags [R.]</code>. The port is <strong>5900</strong>"],learnHtml:"Search the recording for doors that were shut. A refusal is a segment with RST that comes from the server, directly after a SYN.",answer:{v:"5900"},titleHtml:"Two of her attempts were refused. One was port 3306. Which was the other port?"},{id:"opened",title:"How many of her connections were really opened? Count the SYN-ACKs in the recording",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Three possible outcomes",id:"s-three-possible-outcomes"},near:[{k:"ans",v:"6",html:"Those are the attempts, or more. Count only the lines with <code>[S.]</code>."},{k:"ans",v:"4",html:"Is the line about the file among them? Add <code>2&gt;/dev/null</code>."}],hints:["tcpdump can filter for exactly these two flags.","<code>tcpdump -n -r /srv/captures/morning.pcap &#39;tcp[tcpflags] == tcp-syn|tcp-ack&#39;</code>. The single quotes are important.","The ports 80 of two servers, and port 22: <strong>3</strong>"],learnHtml:"Only a SYN-ACK proves that somebody was at home. One for each connection that was opened.",answer:{v:"3"},titleHtml:"How many of her connections were really opened? Count the SYN-ACKs in the recording"}],flags:[],quiz:[{id:"q1",prompt:"In which order do the segments of the handshake travel?",options:["ACK, SYN, SYN-ACK","SYN, SYN-ACK, ACK","SYN-ACK, SYN, ACK","SYN, ACK, FIN"],correct:1,explanation:"The client asks, the server agrees and asks back, the client agrees.",promptHtml:"In which order do the segments of the handshake travel?",optionsHtml:["ACK, SYN, SYN-ACK","SYN, SYN-ACK, ACK","SYN-ACK, SYN, ACK","SYN, ACK, FIN"],explHtml:"The client asks, the server agrees and asks back, the client agrees."},{id:"q2",prompt:"Why are three segments needed, and not two?",options:["Because routers count to three","Two would be enough. The third is only there for reasons of history","Both sides must know that they are heard","For the encryption of the connection"],correct:2,explanation:"After the second one, the server still does not know if its answer has arrived. The third one tells it.",promptHtml:"Why are three segments needed, and not two?",optionsHtml:["Because routers count to three","Two would be enough. The third is only there for reasons of history","Both sides must know that they are heard","For the encryption of the connection"],explHtml:"After the second one, the server still does not know if its answer has arrived. The third one tells it."},{id:"q3",prompt:"You send a SYN and get RST, ACK. What does it mean?",options:["The connection is open","The computer is reached, but no program waits on this port","The firewall has dropped the packet without a word to anybody","The cable is broken"],correct:1,explanation:'Somebody has answered, so the way works. It is the message behind "Connection refused".',promptHtml:"You send a SYN and get RST, ACK. What does it mean?",optionsHtml:["The connection is open","The computer is reached, but no program waits on this port","The firewall has dropped the packet without a word to anybody","The cable is broken"],explHtml:"Somebody has answered, so the way works. It is the message behind &quot;Connection refused&quot;."},{id:"q4",prompt:"A client sends the same SYN again and again, and nothing comes back. What is a likely reason?",options:["The web server has an old version","The page has moved to a new address","A firewall drops the packets, or the host is not there","The password is wrong"],correct:2,explanation:"Silence means that nobody has answered: the packet or the answer was lost or thrown away.",promptHtml:"A client sends the same SYN again and again, and nothing comes back. What is a likely reason?",optionsHtml:["The web server has an old version","The page has moved to a new address","A firewall drops the packets, or the host is not there","The password is wrong"],explHtml:"Silence means that nobody has answered: the packet or the answer was lost or thrown away."},{id:"q5",prompt:"The way to a server takes 100 ms and back again 100 ms. When can the client send its first data at the earliest?",options:["After 200 ms","At once","After 600 ms, when all three segments were confirmed by the other side","After 100 ms"],correct:0,explanation:"One full round trip: SYN there, SYN-ACK back. The data can follow directly behind the ACK.",promptHtml:"The way to a server takes 100 ms and back again 100 ms. When can the client send its first data at the earliest?",optionsHtml:["After 200 ms","At once","After 600 ms, when all three segments were confirmed by the other side","After 100 ms"],explHtml:"One full round trip: SYN there, SYN-ACK back. The data can follow directly behind the ACK."}],groups:[{title:"Hello, can you hear me?",checks:["syn","hex","reply","flow","before"]},{title:"Where the time goes",checks:["rtt"]},{title:"When it goes wrong",checks:["refused","silent","filter"]},{title:"The recording of Paige",checks:["letters","closed","opened"]}],walk:`<ol>
<li>Packet Viewer, double-click <code>eth0</code>. Then <code>curl http://web01/</code>, and click the line with [SYN]</li>
<li>Transmission Control Protocol, Flags</li>
<li>The next line, [SYN, ACK]</li>
<li>Statistics &gt; Flow Graph</li>
<li>Count until the first segment with data</li>
<li><code>curl -s -o /dev/null -w &#39;%{time_connect}\\n&#39; http://www.example/</code></li>
<li><code>nc -zv web01 3306</code>, and click the red line</li>
<li><code>nc -zv -w 5 vault1 443</code>, and count the SYNs to port 443</li>
<li>Filter <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></li>
<li><code>tcpdump -n -r /srv/captures/morning.pcap tcp</code></li>
<li>Look for <code>[R.]</code></li>
<li>Count <code>[S.]</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why TCP begins with a conversation about nothing</li>
<li>What SYN, SYN-ACK and ACK say, and what they agree on</li>
<li>To recognise the three possible outcomes: accepted, refused, silence</li>
<li>To read the flags in the Packet Viewer and in tcpdump</li>
<li>To pull all new connections out of a large recording</li>
</ul>
<h2 id="s-can-you-hear-me">Can you hear me?</h2>
<p>UDP throws a postcard into the box. <strong>TCP</strong>, the Transmission Control Protocol, makes a telephone call. Before anybody says something important, both sides check that they can hear each other:</p>
<blockquote>
<p>Hello, can you hear me? I start counting at 1000.
Yes, I hear you, your 1000 has arrived. Can you hear me? I start counting at 5000.
Yes, I hear you, your 5000 has arrived.</p>
</blockquote>
<p>Three sentences, three segments. This is the <strong>three-way handshake</strong>. A packet of TCP is called a <strong>segment</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>From</th>
<th>Flags</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Client</td>
<td><strong>SYN</strong></td>
<td>I want a connection, and my first number is x</td>
</tr>
<tr>
<td>2</td>
<td>Server</td>
<td><strong>SYN, ACK</strong></td>
<td>I agree, your x has arrived. My first number is y</td>
</tr>
<tr>
<td>3</td>
<td>Client</td>
<td><strong>ACK</strong></td>
<td>Your y has arrived. We are connected</td>
</tr>
</tbody></table></div>
<p>SYN stands for synchronize: the two sides synchronize their counters. ACK stands for acknowledge, I confirm. The numbers matter so much that they have the next lab for themselves.</p>
<p>Why not two? After step 2, the client knows that both directions work. The server does not know yet if its answer has arrived. Step 3 tells it. Only then it hands the connection to the program.</p>
<p>The client is allowed to send data directly after its ACK, without waiting again. So a handshake costs exactly <strong>one round trip</strong> before the first byte.</p>
<h3 id="s-what-else-is-agreed">What else is agreed</h3>
<p>The two SYN segments also carry <strong>options</strong>, for example the largest segment that each side wants (MSS), and how to write large windows. They can be told only now. Later they are not allowed any more.</p>
<h2 id="s-flags-are-single-bits">Flags are single bits</h2>
<p>One byte in the TCP header is a row of eight switches, the <strong>flags</strong>. Each is 0 or 1. You will meet six of them all the time:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Flag</th>
<th>Value</th>
<th>Letter in tcpdump</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>FIN</td>
<td>0x01</td>
<td>F</td>
<td>I have nothing more to send</td>
</tr>
<tr>
<td>SYN</td>
<td>0x02</td>
<td>S</td>
<td>Let us synchronize: new connection</td>
</tr>
<tr>
<td>RST</td>
<td>0x04</td>
<td>R</td>
<td>Reset: there is no such connection</td>
</tr>
<tr>
<td>PSH</td>
<td>0x08</td>
<td>P</td>
<td>Push: give this to the program now</td>
</tr>
<tr>
<td>ACK</td>
<td>0x10</td>
<td><strong>.</strong> (a dot)</td>
<td>The acknowledgment number is valid</td>
</tr>
<tr>
<td>URG</td>
<td>0x20</td>
<td>U</td>
<td>Urgent data. Hardly used today</td>
</tr>
</tbody></table></div>
<p>The values are added. SYN and ACK are 0x02 + 0x10 = <strong>0x12</strong>. The Packet Viewer shows <code>Flags: 0x012 (SYN, ACK)</code>. tcpdump writes the same as <code>Flags [S.]</code>, with the dot for ACK. ACK is set in every segment except the very first one.</p>
<pre><code>$ tcpdump -n -r morning.pcap tcp
07:58:04.500085 IP 10.20.4.22.44574 &gt; 10.20.4.20.80: Flags [S], seq 690691362, win 64240, options [...], length 0
07:58:04.500100 IP 10.20.4.20.80 &gt; 10.20.4.22.44574: Flags [S.], seq 1185867794, ack 690691363, win 64240, ...
07:58:04.500100 IP 10.20.4.22.44574 &gt; 10.20.4.20.80: Flags [.], ack 1, win 502, length 0
</code></pre>
<h2 id="s-three-possible-outcomes">Three possible outcomes</h2>
<p>You knock at a port. One of three things happens. If you can tell them apart, you can solve most tickets of the kind &quot;I cannot connect&quot;.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What comes back</th>
<th>Program says</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SYN, ACK</strong></td>
<td>connected</td>
<td>A program waits on this port. The port is <strong>open</strong></td>
</tr>
<tr>
<td><strong>RST, ACK</strong></td>
<td>Connection refused, at once</td>
<td>The computer is there, the way works, but nobody waits on this port. It is <strong>closed</strong></td>
</tr>
<tr>
<td><strong>Nothing</strong></td>
<td>Connection timed out, after a long wait</td>
<td>A firewall drops your packets, or the host does not exist, or the way is broken. Scanners say <strong>filtered</strong></td>
</tr>
</tbody></table></div>
<p>Refused is good news: network, address and routing are fine. Look at the service. Silence is worse, because it does not say who is to blame.</p>
<h3 id="s-why-silence-takes-so-long">Why silence takes so long</h3>
<p>If no answer comes, the client believes that the SYN was lost, and sends it again: after 1 second, then after 2 more, then 4, 8, 16. Each time it waits twice as long. Linux gives up after 6 repetitions, and that is more than two minutes. (This simulation is less patient and gives up after 12 seconds.) So a program that &quot;hangs&quot; before it says timed out is a sign of a firewall that drops, not of a slow server. Most tools can be told to be less patient: <code>nc -w 5</code>, <code>curl --connect-timeout 5</code>.</p>
<h2 id="s-what-a-handshake-costs">What a handshake costs</h2>
<p>Light in glass needs time. From Europe to a server in Australia and back, about 250 to 300 ms. The handshake costs one such round trip, before anything useful happens. With encryption (TLS) comes at least one more. A page that opens many new connections feels slow, even on a fast line. That is why browsers keep connections open and use them again.</p>
<p>curl can show where the time goes:</p>
<pre><code>$ curl -s -o /dev/null -w &#39;%{time_connect} %{time_starttransfer} %{time_total}\\n&#39; http://www.example/
0.180293 0.360441 0.360441
</code></pre>
<p><code>time_connect</code> is the moment when the handshake is over, in seconds from the beginning. <code>time_starttransfer</code> is when the first byte of the answer arrives.</p>
<h2 id="s-filters-for-new-connections">Filters for new connections</h2>
<p>In a recording of a whole day, the SYN segments are the table of contents: one for each attempt.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Tool</th>
<th>Filter</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td>Packet Viewer</td>
<td><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></td>
<td>first segments: who wanted to connect to what</td>
</tr>
<tr>
<td>Packet Viewer</td>
<td><code>tcp.flags.reset == 1</code></td>
<td>refused and cut connections</td>
</tr>
<tr>
<td>tcpdump</td>
<td><code>&#39;tcp[tcpflags] &amp; (tcp-syn|tcp-ack) = tcp-syn&#39;</code></td>
<td>first segments</td>
</tr>
<tr>
<td>tcpdump</td>
<td><code>&#39;tcp[tcpflags] == tcp-syn|tcp-ack&#39;</code></td>
<td>answers of open ports</td>
</tr>
<tr>
<td>tcpdump</td>
<td><code>&#39;tcp[tcpflags] &amp; tcp-rst != 0&#39;</code></td>
<td>resets</td>
</tr>
</tbody></table></div>
<p>Put the filters of tcpdump into single quotes. Otherwise the shell takes the &amp; and the | for itself. A defender looks at two things above all: many SYNs from one computer to many ports (a port scan), and many SYNs without a third step (a SYN flood). Both have their own lab in this module.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9293#section-3.5" target="_blank" rel="noopener noreferrer">RFC 9293, section 3.5: Establishing a connection</a></li>
<li><a href="https://www.tcpdump.org/manpages/pcap-filter.7.html" target="_blank" rel="noopener noreferrer">pcap-filter(7): the filter language of tcpdump</a></li>
<li><a href="https://www.wireshark.org/docs/dfref/t/tcp.html" target="_blank" rel="noopener noreferrer">Display filter reference for TCP, Wireshark</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"05-header",title:"The TCP header and its numbers",summary:"Every byte of a TCP stream has a number. Take the header apart, follow the counting on both sides, and read a segment from nothing but hexadecimal digits.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["tcp","header","sequence numbers","mss","hex"],objectives:["Name the fields of the TCP header","Calculate sequence and acknowledgment numbers","Explain MSS and options","Read a header by hand"],standards:{mitre_attack:["T1557","T1565.002"],nist:["SP 800-94"],cwe:["CWE-330"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","files","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"A sheet of paper",body:"Lily: I have found a printout next to the old server, only numbers and letters. Owen says that this is a TCP segment, and that you can read it. Can you, really?",icon:"report"},files:[{path:"/home/learner/printout.txt",content:`One TCP header, 20 bytes, found on paper
========================================

   0  1  2  3    4  5  6  7    8  9 10 11   12 13 14 15   16 17 18 19
  c7 38 0d 3d   00 00 10 01   5e a9 04 d2   50 04 00 00   8f 1c 00 00

bytes 0-1    source port
bytes 2-3    destination port
bytes 4-7    sequence number
bytes 8-11   acknowledgment number
byte  12     the first digit is the header length, in steps of 4 bytes
byte  13     flags: 01 FIN, 02 SYN, 04 RST, 08 PSH, 10 ACK, 20 URG
bytes 14-15  window
bytes 16-17  checksum
bytes 18-19  urgent pointer

Tip: the shell can calculate: echo $((16#0d3d))
`,age:1}],net:{me:"pc1",title:"One file, one stream",about:"A small network with a web server.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[120,200],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20"}},web01:{type:"server",at:[440,200],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server. It offers plans.txt, 4000 bytes",services:{http:{paths:{"/":`Harbourline intranet
The plans are in /plans.txt
`,"/plans.txt":{size:4e3}}},ssh:!0}},sw1:{type:"switch",at:[280,200]}},cables:["pc1 sw1","web01 sw1"]}},checks:[{id:"raw",title:"Record on `eth0`, get the file with `curl -O http://web01/plans.txt`, click the first segment, and in its TCP part the line **Sequence Number (raw)**",type:"simulated_state",condition:"field.tcp.seq_raw && sent(tcp dst port 80)",see:{t:"A stream of numbered bytes",id:"s-a-stream-of-numbered-bytes"},near:[{k:"if",cond:"field.tcp.seq && !field.tcp.seq_raw",html:"That is the relative number. The line below it, with &quot;(raw)&quot;, shows the true one."},{k:"if",cond:"sent(tcp dst port 80) && !pk.live && !pk.stopped",html:"The file is loaded, but nobody has recorded it. Double-click <code>eth0</code> in the Packet Viewer, and load it again."}],hints:["Packet Viewer, double-click <code>eth0</code>. Then load the file in the terminal: <code>curl -O http://web01/plans.txt</code>","Click the first line, [SYN]. In the lower part, open Transmission Control Protocol.","Click the line &quot;Sequence Number (raw)&quot;. Its four bytes light up on the right."],learnHtml:"The counting does not begin at 0. Each connection starts at a random number, so that a stranger cannot guess it. The Packet Viewer hides that and shows small numbers, but the true one stands in the next line.",answer:{cmds:["curl -O http://web01/plans.txt"]},titleHtml:"Record on <code>eth0</code>, get the file with <code>curl -O http://web01/plans.txt</code>, click the first segment, and in its TCP part the line <strong>Sequence Number (raw)</strong>"},{id:"size",title:"This first segment has options, so its header is longer than usual. How many bytes?",detail:"Header Length",type:"answer_submitted",prompt:"Bytes",accept:["32","32 bytes"],see:{t:"The header, field by field",id:"s-the-header-field-by-field"},near:[{k:"ans",v:"8",html:"That is the number in the header, counted in steps of 4 bytes. How many bytes are that?"},{k:"ans",v:"20",html:"That is a segment without options. Click the first one, [SYN]."}],hints:["The line is called Header Length, below the acknowledgment number.","In the segment with [SYN].","<code>Header Length: 32 bytes (8)</code>. The answer is <strong>32</strong>"],learnHtml:"Without options, a TCP header has 20 bytes. The first segment has something to say that can be said only now, so it is longer.",answer:{v:"32"},titleHtml:"This first segment has options, so its header is longer than usual. How many bytes?",detailHtml:"Header Length"},{id:"mss",title:"Open the options. Which **Maximum segment size** does your computer announce?",type:"answer_submitted",prompt:"Bytes",accept:["1460","1460 bytes"],see:{t:"Options, told only once",id:"s-options-told-only-once"},near:[{k:"ans",v:"1500",html:"That is the MTU, the whole IP packet. How much of it is left for data?"},{k:"ans",v:"64240",html:"That is the window, another field."}],hints:["At the end of the TCP part, open the line Options.","The first option is &quot;Maximum segment size&quot;.","<code>Maximum segment size: 1460 bytes</code>. The answer is <strong>1460</strong>"],learnHtml:"With the MSS, your computer says: please do not send me larger pieces. It is worked out from the size of packets that its network card can carry.",answer:{v:"1460"},titleHtml:"Open the options. Which <strong>Maximum segment size</strong> does your computer announce?"},{id:"vpn",title:"In a VPN, only packets of 1400 bytes fit. Which MSS would be right there?",detail:"Take away 20 bytes for IP and 20 for TCP",type:"answer_submitted",prompt:"Bytes",accept:["1360","1360 bytes"],see:{t:"Options, told only once",id:"s-options-told-only-once"},near:[{k:"ans",v:"1380",html:"You have taken away one header. There are two, IP and TCP."}],hints:["The whole packet may have 1400 bytes.","20 bytes for the IP header, 20 bytes for the TCP header, the rest is for data.","1400 - 40 = <strong>1360</strong>"],learnHtml:"A tunnel wraps every packet into another one, so less space is left inside. If nobody lowers the MSS, small things work and large ones hang. This is a classic fault of VPNs.",answer:{v:"1360"},titleHtml:"In a VPN, only packets of 1400 bytes fit. Which MSS would be right there?",detailHtml:"Take away 20 bytes for IP and 20 for TCP"},{id:"first",title:"The first byte of real data is the G of GET. Which relative **sequence number** does this segment have?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"A stream of numbered bytes",id:"s-a-stream-of-numbered-bytes"},near:[{k:"ans",v:"0",html:"0 was the SYN. It carries no data, but it uses up one number."},{k:"ans",v:"77",html:"That is the length of the data. With which number does it begin?"}],hints:["The field is Sequence Number, the relative one.","It is a small number.","The SYN had 0, so the first byte has <strong>1</strong>"],learnHtml:"Click the segment with the request, the green line with GET. It carries the first real data of the connection. You could expect number 0, but the SYN has already used up one number.",answer:{v:"1"},titleHtml:"The first byte of real data is the G of GET. Which relative <strong>sequence number</strong> does this segment have?"},{id:"ack",title:"The request has 77 bytes. Which **Ack** number does the server put into its next segment?",type:"answer_submitted",prompt:"Number",accept:["78"],see:{t:"A stream of numbered bytes",id:"s-a-stream-of-numbered-bytes"},near:[{k:"ans",v:"77",html:"That was the last byte that has arrived. The Ack names the next one."}],hints:["Look at the first line after GET that comes from 10.20.4.20.","The request begins at 1 and is 77 bytes long. So its last byte has the number 77.","The next one that the server expects is <strong>78</strong>"],learnHtml:"The server confirms. It does not say &quot;packet received&quot;, it says which byte it expects next. That is more precise, and it confirms everything before it at the same time.",answer:{v:"78"},titleHtml:"The request has 77 bytes. Which <strong>Ack</strong> number does the server put into its next segment?"},{id:"total",title:"Which Ack number does **your** computer send when it has everything, just before the end of the connection?",detail:"The segment with your FIN",type:"answer_submitted",prompt:"Number",accept:["4165"],see:{t:"A stream of numbered bytes",id:"s-a-stream-of-numbered-bytes"},near:[{k:"ans",v:"4166",html:"That is the very last segment. It has confirmed the FIN of the server, too. Take the one with your own FIN."},{k:"ans",v:"79",html:"That is from the server. Take the line whose source is 10.20.4.21."}],hints:["Look for the line [FIN, ACK] that comes from 10.20.4.21.","The number is behind <code>Ack=</code>.","<code>[FIN, ACK] Seq=78 Ack=4165</code>. The answer is <strong>4165</strong>"],learnHtml:"At the end, your computer has all the data. Its last number tells you how much that was, without opening a single packet.",answer:{v:"4165"},titleHtml:"Which Ack number does <strong>your</strong> computer send when it has everything, just before the end of the connection?",detailHtml:"The segment with your FIN"},{id:"head",title:"So the server has sent 4164 bytes, but the file has 4000. How long was the HTTP header in front of it?",type:"answer_submitted",prompt:"Bytes",accept:["164","164 bytes"],see:{t:"A stream of numbered bytes",id:"s-a-stream-of-numbered-bytes"},near:[{k:"ans",v:"165",html:"Almost. The Ack names the next byte, so one less has arrived."}],hints:["Take the size of the file away from the number of bytes.","4164 - 4000","The HTTP header has <strong>164</strong> bytes."],learnHtml:"Now check it. 4165 is the next byte that you expect, so 4164 have arrived. The file has 4000. The rest is what the web server wrote in front of it.",answer:{v:"164"},titleHtml:"So the server has sent 4164 bytes, but the file has 4000. How long was the HTTP header in front of it?"},{id:"follow",title:"Let the Packet Viewer put the pieces together: right-click a segment of this connection and choose **Follow: TCP Stream**",type:"simulated_state",condition:"pk.follow || pk.follow == 0",see:{t:"A stream of numbered bytes",id:"s-a-stream-of-numbered-bytes"},near:[{k:"if",cond:"pk.stats == conversations",html:"That is a table of all conversations. Close it, and right-click a line in the list of packets."}],hints:["Click with the right mouse button on a line of this connection. On a phone, press long.","Follow: TCP Stream. It is also in the menu Analyze.","Red is what your computer said, blue is what the server said."],learnHtml:"The file came in several pieces. TCP puts them in order by their numbers, and the program sees one stream. The Packet Viewer can do the same for you. It is the most useful function for investigations.",answer:{steps:["Red is what your computer said, blue is what the server said."]},titleHtml:"Let the Packet Viewer put the pieces together: right-click a segment of this connection and choose <strong>Follow: TCP Stream</strong>"},{id:"port",title:"Now the paper of Lily, `~/printout.txt`. For which **destination port** was this segment?",type:"answer_submitted",prompt:"Port",accept:["3389"],see:{t:"Reading bytes by hand",id:"s-reading-bytes-by-hand"},near:[{k:"ans",v:"51000",html:"That is the source port, bytes 0 and 1. The next two are the destination."},{k:"ans",v:"0d3d",html:"That is right, but still hexadecimal. <code>echo $((16#0d3d))</code>"}],hints:["<code>cat ~/printout.txt</code>. The destination port is in the bytes 2 and 3.","The bytes are <code>0d 3d</code>. The shell can turn them into a normal number: <code>echo $((16#0d3d))</code>","The answer is <strong>3389</strong>, the remote desktop of Windows."],learnHtml:"Now without a tool. The digits are hexadecimal, two for each byte. The positions of the fields never change, so a small table is enough to read everything.",answer:{v:"3389"},titleHtml:"Now the paper of Lily, <code>~/printout.txt</code>. For which <strong>destination port</strong> was this segment?"},{id:"flags",title:"Which **flag** is set in it?",type:"answer_submitted",prompt:"Three letters",accept:["RST","reset"],see:{t:"Reading bytes by hand",id:"s-reading-bytes-by-hand"},near:[{k:"ans",v:"ACK",html:"That would be <code>10</code>. Look at byte 13 once more."},{k:"ans",v:"SYN",html:"That would be <code>02</code>. Look at byte 13 once more."}],hints:["Count from 0. Byte 12 is <code>50</code>, byte 13 comes after it.","It is <code>04</code>. The list below the digits says what that means.","04 is <strong>RST</strong>. Somebody has cut the connection, or refused it."],learnHtml:"Byte 13 holds the eight switches. Only one is on here, and it tells what happened to this connection.",answer:{v:"RST"},titleHtml:"Which <strong>flag</strong> is set in it?"},{id:"length",title:"And how long is its header, in bytes?",detail:"The first digit of byte 12, times 4",type:"answer_submitted",prompt:"Bytes",accept:["20","20 bytes"],see:{t:"The header, field by field",id:"s-the-header-field-by-field"},near:[{k:"ans",v:"5",html:"Multiply it by 4. The field counts in steps of 4 bytes."},{k:"ans",v:"50",html:"Only the first digit is the length, and it counts in steps of 4 bytes."},{k:"ans",v:"80",html:"Only the first digit is the length: 5 times 4."}],hints:["Byte 12 is <code>50</code>. Only the first digit counts.","5 times 4.","<strong>20</strong> bytes. So there are no options, and nothing follows."],learnHtml:"The receiver must know where the header ends and the data begins. For that, the header tells its own length, in a small number that counts steps of 4 bytes.",answer:{v:"20"},titleHtml:"And how long is its header, in bytes?",detailHtml:"The first digit of byte 12, times 4"}],flags:[],quiz:[{id:"q1",prompt:"What does the acknowledgment number 5001 say?",options:["Byte 5001 is damaged","I am waiting for byte 5001, and everything before it has arrived","Please send 5001 bytes","I have received 5001 packets, and from now on I want larger ones"],correct:1,explanation:"It names the next byte that is expected. One such number confirms everything before it.",promptHtml:"What does the acknowledgment number 5001 say?",optionsHtml:["Byte 5001 is damaged","I am waiting for byte 5001, and everything before it has arrived","Please send 5001 bytes","I have received 5001 packets, and from now on I want larger ones"],explHtml:"It names the next byte that is expected. One such number confirms everything before it."},{id:"q2",prompt:"Why does a connection not begin with sequence number 0?",options:["The number says how large the file will be, so that the receiver can make room for it","A random start is hard to guess for a stranger who wants to interfere","To count the connections of the day","Because 0 means an error"],correct:1,explanation:"Early systems used predictable numbers, and attackers sent forged segments that fitted.",promptHtml:"Why does a connection not begin with sequence number 0?",optionsHtml:["The number says how large the file will be, so that the receiver can make room for it","A random start is hard to guess for a stranger who wants to interfere","To count the connections of the day","Because 0 means an error"],explHtml:"Early systems used predictable numbers, and attackers sent forged segments that fitted."},{id:"q3",prompt:"A segment has sequence number 1000 and carries 500 bytes. What is the sequence number of the next one?",options:["1500","1000 again, because sequence numbers count connections","500","1001"],correct:0,explanation:"Sequence numbers count bytes, not segments: 1000 + 500.",promptHtml:"A segment has sequence number 1000 and carries 500 bytes. What is the sequence number of the next one?",optionsHtml:["1500","1000 again, because sequence numbers count connections","500","1001"],explHtml:"Sequence numbers count bytes, not segments: 1000 + 500."},{id:"q4",prompt:"What does the MSS limit?",options:["The speed of the line","The number of connections of one computer at the same time","The data in one segment","The size of the file"],correct:2,explanation:"On Ethernet it is normally 1500 - 20 - 20 = 1460 bytes.",promptHtml:"What does the MSS limit?",optionsHtml:["The speed of the line","The number of connections of one computer at the same time","The data in one segment","The size of the file"],explHtml:"On Ethernet it is normally 1500 - 20 - 20 = 1460 bytes."},{id:"q5",prompt:"Where do you find the IP addresses of a TCP segment?",options:["Nowhere, TCP works without addresses","In the IP header in front of it","In the options of the TCP header","Between the ports and the sequence number"],correct:1,explanation:"TCP knows only ports. The addresses belong to layer 3.",promptHtml:"Where do you find the IP addresses of a TCP segment?",optionsHtml:["Nowhere, TCP works without addresses","In the IP header in front of it","In the options of the TCP header","Between the ports and the sequence number"],explHtml:"TCP knows only ports. The addresses belong to layer 3."}],groups:[{title:"The first segment",checks:["raw","size","mss","vpn"]},{title:"Counting bytes",checks:["first","ack","total","head","follow"]},{title:"The paper of Lily",checks:["port","flags","length"]}],walk:`<ol>
<li>Packet Viewer, <code>eth0</code>. Then <code>curl -O http://web01/plans.txt</code>, click [SYN], and &quot;Sequence Number (raw)&quot;</li>
<li>Header Length of the same segment</li>
<li>Options, Maximum segment size</li>
<li>1400 - 20 - 20</li>
<li>The segment with GET: Sequence Number</li>
<li>The next segment of the server: Ack</li>
<li>The segment [FIN, ACK] of your computer: Ack</li>
<li>4164 - 4000</li>
<li>Right-click, Follow: TCP Stream</li>
<li><code>cat ~/printout.txt</code>, bytes 2 and 3</li>
<li>Byte 13</li>
<li>Byte 12</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What every field of the TCP header is for</li>
<li>How sequence and acknowledgment numbers count the bytes of a stream</li>
<li>Why the counting begins at a random number</li>
<li>What MSS and the other options say</li>
<li>To read a header from plain hexadecimal digits</li>
</ul>
<h2 id="s-a-stream-of-numbered-bytes">A stream of numbered bytes</h2>
<p>TCP promises two things: everything arrives, and in the right order. To keep the promise, it gives a number to <strong>every byte</strong>. Not to every packet: to every byte. This is the <strong>sequence number</strong>.</p>
<p>Imagine a book sent as single pages in envelopes. On each envelope stands the number of the first word on this page. The receiver can sort the envelopes, sees at once if one is missing, and can throw away a page that has come twice.</p>
<ul>
<li>The <strong>sequence number</strong> (Seq) of a segment is the number of its <strong>first</strong> byte.</li>
<li>The next segment has this number plus the length of the data.</li>
<li>The <strong>acknowledgment number</strong> (Ack) goes the other way. It names the <strong>next byte that I expect</strong>. Everything before it has arrived.</li>
</ul>
<p>A small example, with relative numbers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>From</th>
<th>Seq</th>
<th>Length</th>
<th>Ack</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td>Client</td>
<td>1</td>
<td>77</td>
<td>1</td>
<td>Here are bytes 1 to 77</td>
</tr>
<tr>
<td>Server</td>
<td>1</td>
<td>0</td>
<td>78</td>
<td>Got them. I wait for 78</td>
</tr>
<tr>
<td>Server</td>
<td>1</td>
<td>164</td>
<td>78</td>
<td>Here are my bytes 1 to 164</td>
</tr>
<tr>
<td>Server</td>
<td>165</td>
<td>1460</td>
<td>78</td>
<td>and 165 to 1624</td>
</tr>
<tr>
<td>Client</td>
<td>78</td>
<td>0</td>
<td>1625</td>
<td>Got everything up to 1624</td>
</tr>
</tbody></table></div>
<p>Both directions count separately, because a connection carries two streams. One Ack confirms everything before it. If an Ack is lost, the next one repairs that.</p>
<h3 id="s-syn-and-fin-count-as-one">SYN and FIN count as one</h3>
<p>The SYN uses up one number, although it carries no data. Therefore the first real byte has the relative number <strong>1</strong>, not 0. The FIN at the end uses up one as well. So the last Ack of a connection is one or two higher than the number of bytes. If you want to know how much data was sent, take away 1 for the SYN, and 1 more for the FIN if it has been confirmed already.</p>
<h3 id="s-relative-and-raw">Relative and raw</h3>
<p>The true number does not begin at 0, but at a random value, the <strong>initial sequence number</strong> (ISN). The Packet Viewer and tcpdump hide this: they subtract the start value and show small, <strong>relative</strong> numbers. The true one stands below as &quot;raw&quot;. tcpdump shows it with the option <code>-S</code>.</p>
<p>Why random? In the 1980s, systems used predictable start values. An attacker who could guess the next number could send forged segments that fitted into a conversation, without ever seeing it. Today the value depends on a secret and on the five-tuple, as RFC 6528 demands. A number has 32 bits, so there are over 4 billion possibilities, and after 4294967295 comes 0 again.</p>
<p>Random numbers stop only strangers who cannot see the traffic. Whoever sits on the way reads the numbers and can insert data or a reset. Against that, only encryption helps.</p>
<h2 id="s-the-header-field-by-field">The header, field by field</h2>
<p>Without options, the header has <strong>20 bytes</strong>. Every line of the picture has 4 bytes:</p>
<pre><code> 0                   16                  31
+-------------------+-------------------+
|    Source port    | Destination port  |
+-------------------+-------------------+
|            Sequence number            |
+---------------------------------------+
|         Acknowledgment number         |
+----+------+-------+-------------------+
|Len | Res. | Flags |      Window       |
+----+------+-------+-------------------+
|     Checksum      |  Urgent pointer   |
+-------------------+-------------------+
|      Options, 0 to 40 bytes ...       |
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Bytes</th>
<th>Field</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>0-1</td>
<td>Source port</td>
<td>Program that sends</td>
</tr>
<tr>
<td>2-3</td>
<td>Destination port</td>
<td>Program that should get it</td>
</tr>
<tr>
<td>4-7</td>
<td>Sequence number</td>
<td>Number of the first byte in this segment</td>
</tr>
<tr>
<td>8-11</td>
<td>Acknowledgment number</td>
<td>Next byte that I expect. Valid if ACK is set</td>
</tr>
<tr>
<td>12</td>
<td>Header length</td>
<td>First hexadecimal digit, in steps of 4 bytes. 5 means 20 bytes</td>
</tr>
<tr>
<td>13</td>
<td>Flags</td>
<td>CWR, ECE, URG, ACK, PSH, RST, SYN, FIN</td>
</tr>
<tr>
<td>14-15</td>
<td>Window</td>
<td>So many bytes I can still take. Its own lab follows</td>
</tr>
<tr>
<td>16-17</td>
<td>Checksum</td>
<td>Finds damage in header, data and addresses</td>
</tr>
<tr>
<td>18-19</td>
<td>Urgent pointer</td>
<td>Only with URG, practically unused</td>
</tr>
</tbody></table></div>
<p>There is no field for the length of the data. The receiver calculates it: length of the IP packet, minus IP header, minus TCP header. The Packet Viewer puts such calculated values into square brackets: <code>[TCP Segment Len: 77]</code>.</p>
<h2 id="s-options-told-only-once">Options, told only once</h2>
<p>The two SYN segments carry options, so their header is longer, here 32 bytes.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>MSS</strong> (maximum segment size)</td>
<td>The largest amount of data that I want in one segment</td>
</tr>
<tr>
<td>Window scale</td>
<td>My window numbers must be multiplied, here by 128. Otherwise 65535 bytes would be the limit</td>
</tr>
<tr>
<td>SACK permitted</td>
<td>You may tell me about gaps: &quot;I have 1 to 1000 and 2001 to 3000&quot;</td>
</tr>
<tr>
<td>Timestamps</td>
<td>For measuring time. Most Linux systems send them, this simulation leaves them out</td>
</tr>
<tr>
<td>NOP</td>
<td>Filling, so that the length is a multiple of 4</td>
</tr>
</tbody></table></div>
<p>The MSS follows from the MTU, which you know from the module about networks: Ethernet carries packets of <strong>1500</strong> bytes. 20 are for IP, 20 for TCP, and <strong>1460</strong> remain for data. In a tunnel such as a VPN, less fits, so the MSS must be smaller. If it is not, small pages load and large ones hang.</p>
<h2 id="s-reading-bytes-by-hand">Reading bytes by hand</h2>
<p>Malware analysts, and everybody whose tool fails, read headers from hexadecimal digits. It is easier than it looks. Two digits are one byte. Count along the table:</p>
<pre><code>c7 38   0d 3d   00 00 10 01   5e a9 04 d2   50   04   00 00   8f 1c   00 00
sport   dport   sequence      acknowledg.   len  flg  window  check   urgent
</code></pre>
<ul>
<li><strong>Ports:</strong> 2 bytes, for example <code>00 50</code> = 80. The shell calculates for you: <code>echo $((16#0050))</code></li>
<li><strong>Length:</strong> the first digit of byte 12. <code>5</code> times 4 is 20 bytes, <code>8</code> times 4 is 32</li>
<li><strong>Flags:</strong> byte 13. <code>02</code> SYN, <code>12</code> SYN+ACK, <code>10</code> ACK, <code>18</code> PSH+ACK, <code>11</code> FIN+ACK, <code>04</code> RST, <code>14</code> RST+ACK</li>
</ul>
<p>To get such digits yourself, use <code>tcpdump -X</code>, or the lower right part of the Packet Viewer. If you click a field in the tree, its bytes light up.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9293#section-3.1" target="_blank" rel="noopener noreferrer">RFC 9293, section 3.1: the header format</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6528" target="_blank" rel="noopener noreferrer">RFC 6528: Defending against sequence number attacks</a></li>
<li><a href="https://www.iana.org/assignments/tcp-parameters/tcp-parameters.xhtml" target="_blank" rel="noopener noreferrer">TCP parameters, IANA: the list of all options</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"06-closing",title:"Goodbye: how connections end",summary:"A proper goodbye takes up to four segments, a rude one takes a single one. Learn the states that ss shows, and repair a program that never says goodbye at all.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["tcp","fin","rst","time-wait","close-wait","ss"],objectives:["Follow the orderly end of a connection","Tell FIN and RST apart","Read the TCP states in ss","Find and repair a connection leak"],standards:{mitre_attack:["T1499.002"],nist:["SP 800-123"],cwe:["CWE-772"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","app01","web01","pc2","guide"],open:["terminal"],banner:!1,notify:{title:"Every Thursday",body:"Jason: the manifest service on app01 dies about once a week. After a restart it works, until the next time. The log says: too many open files. But it opens no files! Can you look at its connections?",icon:"report"},net:{me:"pc1",title:"The service that never hangs up",about:"pc2 and the scanners use the manifest service on app01 all day.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",app01:"10.20.4.33"}},pc2:{type:"pc",at:[90,310],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Jason. It asks app01 for manifests all the time",hosts:{web01:"10.20.4.20",app01:"10.20.4.33"},visits:[{to:"10.20.4.33",port:9e3,every:12,burst:7,hold:1,name:"manifest-get"}]},web01:{type:"server",at:[440,90],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server, with the chat on port 7000",hosts:{pc1:"10.20.4.21"},services:{"7000":{banner:`Welcome to the pier chat.\r
`,reply:`(sent to everybody)\r
`,name:"chatd"},http:{body:`Harbourline intranet
`},ssh:!0}},app01:{type:"server",at:[440,310],ip:"10.20.4.33/24",gw:"10.20.4.1",info:"The server with the manifest service on port 9000",hosts:{pc2:"10.20.4.22",pc1:"10.20.4.21"},services:{"9000":{banner:`MANIFEST 47 Ardent Tern, 212 containers\r
`,leak:{file:"/etc/manifestd.conf",re:"^ *close_after_send *= *yes",not:!0},name:"manifestd"},ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"],files:[{path:"/etc/manifestd.conf",owner:"root",age:90,content:`# manifestd, the manifest service of ShipSync
port = 9000

# Hang up when the client has hung up?
# (switched off for a test in August. Please switch on again!)
close_after_send = no

# How many connections at once
max_open_files = 1024
`},{path:"/etc/systemd/system/manifestd.service",owner:"root",age:90,content:`[Unit]
Description=ShipSync manifest service
After=network.target

[Service]
ExecStart=/opt/shipsync/manifestd --config /etc/manifestd.conf
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/opt/shipsync/manifestd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"}],services:[{unit:"manifestd",state:"active",since:"6d",enabled:!0,id:"manifestd",ports:[{port:9e3}]}],journal:[{id:"manifestd",unit:"manifestd",pid:4410,pri:3,ago:"7d",msg:"accept4: too many open files"}]}},sw1:{type:"switch",at:[265,200]}},cables:["pc1 sw1","pc2 sw1","web01 sw1","app01 sw1"]}},checks:[{id:"fin",title:"Record on `eth0`, load `http://web01/` with curl, and click the first segment with **FIN**",type:"simulated_state",condition:"seg.FIN && sent(tcp dst port 80)",see:{t:"The orderly goodbye",id:"s-the-orderly-goodbye"},near:[{k:"if",cond:"seg.SYN && !seg.FIN",html:"That is the beginning of the connection. Look for the same colour near the end."},{k:"if",cond:"sent(tcp dst port 80) && !pk.live && !pk.stopped",html:"The page is loaded, but nobody has recorded it. Double-click <code>eth0</code> in the Packet Viewer, and load it again."}],hints:["Packet Viewer, double-click <code>eth0</code>. Then <code>curl http://web01/</code> in the terminal.","The first segments of a connection are grey because of SYN. At the end, grey means FIN.","Click the first line with <code>[FIN, ACK]</code>."],learnHtml:"curl gets its page and has nothing more to ask. So it says goodbye properly, with FIN. That is the grey line near the end of the recording.",answer:{cmds:["curl http://web01/"]},titleHtml:"Record on <code>eth0</code>, load <code>http://web01/</code> with curl, and click the first segment with <strong>FIN</strong>"},{id:"who",title:"Which address sent the first FIN?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.21"],see:{t:"The orderly goodbye",id:"s-the-orderly-goodbye"},near:[{k:"ans",v:"10.20.4.20",html:"That one answers. Who sent the FIN before that?"}],hints:["Look at the column Source of the first [FIN, ACK].","It is one of the two computers of the conversation.","It was curl on your computer, <strong>10.20.4.21</strong>"],learnHtml:"Who says goodbye first is decided by the program, not by TCP. The side that begins gets a duty: it must remember the connection for a while. You will see that in a minute.",answer:{v:"10.20.4.21"},titleHtml:"Which address sent the first FIN?"},{id:"many",title:"From this first FIN to the very last segment: how many segments did the goodbye take?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"The orderly goodbye",id:"s-the-orderly-goodbye"},near:[{k:"ans",v:"4",html:"So it is in the textbook. Here the server has put two steps into one. Count the lines."},{k:"ans",v:"2",html:"After the second FIN comes one more, the last ACK."}],hints:["Begin to count at the first [FIN, ACK], and count to the last line of the connection.","[FIN, ACK], [FIN, ACK], [ACK]","That makes <strong>3</strong>"],learnHtml:"In the textbook, a goodbye has four segments: FIN, ACK, FIN, ACK. A server that has nothing more to send can save one, and put its ACK and its FIN into one segment.",answer:{v:"3"},titleHtml:"From this first FIN to the very last segment: how many segments did the goodbye take?"},{id:"state",title:"The connection is over, but your computer still remembers it. Which state does `ss -tan` show?",detail:"If the list is empty, load the page again: it is kept for a limited time only",type:"answer_submitted",prompt:"State",accept:["TIME-WAIT","TIME_WAIT","time wait"],see:{t:"The states",id:"s-the-states"},near:[{k:"cmd",re:"^ss -t(n)?$",fl:"",html:"Without <code>-a</code>, ss leaves out connections that are already over. <code>ss -tan</code>"},{k:"ans",v:"ESTAB",html:"That one is open. Look for the connection to port 80."}],hints:["<code>ss -tan</code> shows all TCP sockets, also those that are ending.","If the list is empty, more than a minute has passed. Load the page again.","The first column says <strong>TIME-WAIT</strong>"],learnHtml:"Both programs have gone, and still there is a line in the list. The system keeps the memory of the connection on the side that closed first.",answer:{v:"TIME-WAIT"},titleHtml:"The connection is over, but your computer still remembers it. Which state does <code>ss -tan</code> show?",detailHtml:"If the list is empty, load the page again: it is kept for a limited time only"},{id:"long",title:"`ss -tano` also shows the timer. How many seconds does Linux keep a connection in this state, from the beginning?",detail:"Load the page and look at once. The full minute has just begun to run down",type:"answer_submitted",prompt:"Seconds",accept:["60","60 s","60 seconds","1 minute","1 min"],see:{t:"TIME-WAIT: healthy",id:"s-time-wait-healthy"},near:[{k:"ans",v:"59",html:"One second was already over. With what did it begin?"}],hints:["Load the page, and directly afterwards <code>ss -tano</code>.","<code>timer:(timewait,59sec,0)</code> or <code>1min</code>. It counts down from there.","It begins at one minute: <strong>60</strong> seconds."],learnHtml:"How long is that memory kept? The option <code>-o</code> shows the timer that runs down.",answer:{v:"60"},titleHtml:"<code>ss -tano</code> also shows the timer. How many seconds does Linux keep a connection in this state, from the beginning?",detailHtml:"Load the page and look at once. The full minute has just begun to run down"},{id:"chat",title:"Open the chat `nc web01 7000` in your terminal. Then cut it from the outside: on `web01`, kill the connection with `sudo ss -K dst 10.20.4.21`",type:"simulated_state",condition:"ss-kill >= 1",see:{t:"The rude goodbye",id:"s-the-rude-goodbye"},near:[{k:"cmd",re:"^ss -K",fl:"",html:"Only root may cut connections of others. Put <code>sudo</code> in front."},{k:"if",cond:"ss-kill == 0",html:"Nothing was cut, because no connection was open. Is the chat still running in your terminal?"}],hints:["First open the chat: <code>nc web01 7000</code>. Leave it open, and go to the window web01.","<code>ss -K</code> closes connections. A filter says which ones: <code>dst</code> and the address of the other side.","<code>sudo ss -K dst 10.20.4.21</code> in the window web01"],learnHtml:"Sometimes a connection must end now: a stolen session, a program that hangs. The administrator of the server can cut it, without asking the program. In real life, warn the people before.",answer:{cmds:["nc web01 7000","[web01] sudo ss -K dst 10.20.4.21"]},titleHtml:"Open the chat <code>nc web01 7000</code> in your terminal. Then cut it from the outside: on <code>web01</code>, kill the connection with <code>sudo ss -K dst 10.20.4.21</code>"},{id:"rude",title:"Look at how this one ended in the Packet Viewer, and click the last segment of the chat. Which flag did `web01` send, next to ACK?",type:"answer_submitted",prompt:"Three letters",accept:["RST","reset","RST, ACK"],see:{t:"The rude goodbye",id:"s-the-rude-goodbye"},near:[{k:"ans",v:"FIN",html:"That would have been polite. Look at the last segment with port 7000."}],hints:["The last line of the connection with port 7000 has another colour.","In the square brackets stand two flags. One is ACK.","The other one is <strong>RST</strong>"],learnHtml:"Look at the difference in the recording. No FIN, no answer, no waiting. One segment, and it is over.",answer:{v:"RST"},titleHtml:"Look at how this one ended in the Packet Viewer, and click the last segment of the chat. Which flag did <code>web01</code> send, next to ACK?"},{id:"stuck",title:"Now to Jason. On `app01`, many connections of port 9000 hang in the same state. Which one?",detail:"`ss -tan` in the window app01",type:"answer_submitted",prompt:"State",accept:["CLOSE-WAIT","CLOSE_WAIT","close wait"],see:{t:"CLOSE-WAIT: a warning",id:"s-close-wait-a-warning"},near:[{k:"ans",v:"LISTEN",html:"That is the waiting socket itself, and it is fine. Which state have the others?"},{k:"ans",v:"ESTAB",html:"That one is in use right now. Which state is the most frequent?"},{k:"ans",v:"TIME-WAIT",html:"That was on your own computer. Look in the window app01."}],hints:["Open the window app01, and list all TCP connections there.","<code>ss -tan</code>","Many lines with port 9000 on the local side are in <strong>CLOSE-WAIT</strong>"],learnHtml:"Now to the real problem. The service has clients all day long. They come, take a manifest, and go. Look at what they leave behind.",answer:{v:"CLOSE-WAIT"},titleHtml:"Now to Jason. On <code>app01</code>, many connections of port 9000 hang in the same state. Which one?",detailHtml:"<code>ss -tan</code> in the window app01"},{id:"program",title:"Which program holds them?",detail:"`sudo ss -tanp state close-wait`. The password is `shellschool`",type:"answer_submitted",prompt:"Name",accept:["manifestd"],see:{t:"CLOSE-WAIT: a warning",id:"s-close-wait-a-warning"},near:[{k:"cmd",re:"^ss -\\w*p",fl:"",html:"Without root, the column stays empty. Put <code>sudo</code> in front."}],hints:["<code>-p</code> shows the program, with root rights. <code>state close-wait</code> shows only these lines.","<code>sudo ss -tanp state close-wait</code>. The password is <code>shellschool</code>.","At the end of each line stands <code>users:((&quot;manifestd&quot;,...</code>. It is <strong>manifestd</strong>"],learnHtml:"In CLOSE-WAIT, the clients have already said goodbye. The system waits for the program on this side to close, too. So the name of the program is the name of the guilty one.",answer:{v:"manifestd"},titleHtml:"Which program holds them?",detailHtml:"<code>sudo ss -tanp state close-wait</code>. The password is <code>shellschool</code>"},{id:"other",title:"And how do the newest of the same connections look from the other end, on `pc2`?",detail:"`ss -tan dst app01` in the window pc2",type:"answer_submitted",prompt:"State",accept:["FIN-WAIT-2","FIN_WAIT_2","FIN_WAIT2","fin wait 2"],see:{t:"How to investigate",id:"s-how-to-investigate"},near:[{k:"ans",v:"CLOSE-WAIT",html:"That is the side of the server. What does the window pc2 say?"},{k:"ans",v:"ESTAB",html:"That one is only one second old. Which state have the others?"}],hints:["Go to the window pc2, the computer of Jason.","<code>ss -tan dst app01</code> shows only the connections to this server.","They are in <strong>FIN-WAIT-2</strong>. After a minute, the client gives up and forgets them. The server does not."],learnHtml:"A connection has two ends, and both have a state. The client has sent its FIN and got the ACK. Now it waits for the FIN of the server, which never comes.",answer:{v:"FIN-WAIT-2"},titleHtml:"And how do the newest of the same connections look from the other end, on <code>pc2</code>?",detailHtml:"<code>ss -tan dst app01</code> in the window pc2"},{id:"cause",title:"Read `/etc/manifestd.conf` on `app01`. Which setting must become `yes`?",type:"answer_submitted",prompt:"Setting",accept:["close_after_send","close_after_send = yes","close_after_send=yes"],see:{t:"CLOSE-WAIT: a warning",id:"s-close-wait-a-warning"},near:[{k:"ans",v:"max_open_files",html:"A higher limit only makes the week longer. The leak would stay."}],hints:["<code>cat /etc/manifestd.conf</code> in the window app01","Look for the setting that is about hanging up.","The setting is <strong>close_after_send</strong>"],learnHtml:"Normally this is a mistake in the program, and the developers must repair it. Here somebody has only turned a switch, and has forgotten it. The comment in the file tells the story.",answer:{v:"close_after_send"},titleHtml:"Read <code>/etc/manifestd.conf</code> on <code>app01</code>. Which setting must become <code>yes</code>?"},{id:"repair",title:"Repair it: change the setting, and restart the service `manifestd`",type:"simulated_state",condition:"fileLike(app01:/etc/manifestd.conf, /^ *close_after_send *= *yes/m) && listen(app01, 9000) && !conn(app01, pc2, *, CLOSE-WAIT)",see:{t:"CLOSE-WAIT: a warning",id:"s-close-wait-a-warning"},near:[{k:"if",cond:"fileLike(app01:/etc/manifestd.conf, /^ *close_after_send *= *yes/m) && conn(app01, pc2, *, CLOSE-WAIT)",html:"The file is right, but the program still runs with the old settings. <code>sudo systemctl restart manifestd</code>"},{k:"if",cond:"typed(/systemctl restart manifestd/) && !fileLike(app01:/etc/manifestd.conf, /^ *close_after_send *= *yes/m)",html:"The old connections are gone, and new ones will pile up, as every week. First change <code>close_after_send</code> to <code>yes</code>."}],hints:["<code>sudo nano /etc/manifestd.conf</code>, or in one line with sed.","<code>sudo sed -i &#39;s/close_after_send = no/close_after_send = yes/&#39; /etc/manifestd.conf</code>","Then <code>sudo systemctl restart manifestd</code>, and check with <code>ss -tan</code>."],learnHtml:"A program reads its settings when it starts. So change the file, and restart the service. The restart also closes all the old connections. After that, watch if new ones pile up.",answer:{cmds:["[app01] sudo sed -i 's/close_after_send = no/close_after_send = yes/' /etc/manifestd.conf","[app01] sudo systemctl restart manifestd"]},titleHtml:"Repair it: change the setting, and restart the service <code>manifestd</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does a FIN say?",options:["The last segment was damaged, send it again","Forget everything, this connection never existed","Please send faster","I have no more data to send"],correct:3,explanation:"Each side closes its own direction. The other side may still send.",promptHtml:"What does a FIN say?",optionsHtml:["The last segment was damaged, send it again","Forget everything, this connection never existed","Please send faster","I have no more data to send"],explHtml:"Each side closes its own direction. The other side may still send."},{id:"q2",prompt:"A server has 900 connections in CLOSE-WAIT. Where is the fault?",options:["In the program on this server: it does not close","At the clients, because they do not hang up","In the firewall","Nowhere, this state is normal and goes away after a minute"],correct:0,explanation:"CLOSE-WAIT means: the other side has said goodbye, and the system waits until the local program closes. Only the program can end this.",promptHtml:"A server has 900 connections in CLOSE-WAIT. Where is the fault?",optionsHtml:["In the program on this server: it does not close","At the clients, because they do not hang up","In the firewall","Nowhere, this state is normal and goes away after a minute"],explHtml:"CLOSE-WAIT means: the other side has said goodbye, and the system waits until the local program closes. Only the program can end this."},{id:"q3",prompt:"Why is a connection kept in TIME-WAIT for a while?",options:["So that old segments cannot disturb a new connection, and a lost last ACK can be sent again","To count the visitors","Because the program has to write all its files to the disk before the kernel may close a connection","To give the user time to come back"],correct:0,explanation:"Many of them on a busy computer are normal, and harmless in most cases.",promptHtml:"Why is a connection kept in TIME-WAIT for a while?",optionsHtml:["So that old segments cannot disturb a new connection, and a lost last ACK can be sent again","To count the visitors","Because the program has to write all its files to the disk before the kernel may close a connection","To give the user time to come back"],explHtml:"Many of them on a busy computer are normal, and harmless in most cases."},{id:"q4",prompt:"Which of these ends a connection at once, and throws away data on the way?",options:["FIN","RST","PSH","SYN"],correct:1,explanation:"Reset means: stop now. No answer is expected.",promptHtml:"Which of these ends a connection at once, and throws away data on the way?",optionsHtml:["FIN","RST","PSH","SYN"],explHtml:"Reset means: stop now. No answer is expected."},{id:"q5",prompt:"Which side of a connection ends up in TIME-WAIT?",options:["The one that closes first","Always the server","The one with the lower port","Always the client"],correct:0,explanation:"That is often the client, but a web server that hangs up first has the same.",promptHtml:"Which side of a connection ends up in TIME-WAIT?",optionsHtml:["The one that closes first","Always the server","The one with the lower port","Always the client"],explHtml:"That is often the client, but a web server that hangs up first has the same."}],groups:[{title:"A polite end",checks:["fin","who","many"]},{title:"What stays behind",checks:["state","long"]},{title:"A rude end",checks:["chat","rude"]},{title:"The service of Jason",checks:["stuck","program","other","cause","repair"]}],walk:`<ol>
<li>Packet Viewer, <code>eth0</code>. Then <code>curl http://web01/</code>, and click the first [FIN, ACK]</li>
<li>Its source address</li>
<li>Count from there to the end</li>
<li><code>ss -tan</code></li>
<li><code>curl http://web01/</code>, and at once <code>ss -tano</code></li>
<li><code>nc web01 7000</code>. Then in the window web01: <code>sudo ss -K dst 10.20.4.21</code></li>
<li>The last line of this connection in the Packet Viewer</li>
<li>Window app01: <code>ss -tan</code></li>
<li>Window app01: <code>sudo ss -tanp state close-wait</code></li>
<li>Window pc2: <code>ss -tan dst app01</code></li>
<li>Window app01: <code>cat /etc/manifestd.conf</code></li>
<li><code>sudo nano /etc/manifestd.conf</code>, then <code>sudo systemctl restart manifestd</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The orderly end with FIN, and why it can take four segments</li>
<li>The rude end with RST, and who sends one</li>
<li>The states of a TCP connection, as <code>ss</code> shows them</li>
<li>Why TIME-WAIT is healthy and CLOSE-WAIT is a warning</li>
<li>To find a program that leaks connections</li>
</ul>
<h2 id="s-the-orderly-goodbye">The orderly goodbye</h2>
<p>A TCP connection consists of two streams, one in each direction. Each side closes <strong>its own</strong> stream when it has nothing more to say. It sends a segment with <strong>FIN</strong>: finished. The other side confirms with ACK, and may go on talking for as long as it wants. Then it sends its own FIN.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Segment</th>
<th>From</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>A</td>
<td>FIN: I have said everything</td>
</tr>
<tr>
<td>2</td>
<td>B</td>
<td>ACK: understood</td>
</tr>
<tr>
<td>3</td>
<td>B</td>
<td>FIN: I have said everything, too</td>
</tr>
<tr>
<td>4</td>
<td>A</td>
<td>ACK: understood. Goodbye</td>
</tr>
</tbody></table></div>
<p>If B has nothing left to send, it puts 2 and 3 into one segment. Then the goodbye takes only <strong>three</strong>. In recordings you see both. The side that sends the first FIN closes <strong>actively</strong>, the other one <strong>passively</strong>. This is important for the states below.</p>
<p>A connection of which only one direction is closed is called half-closed. The command <code>nc -N</code> uses that: it sends a file, closes its direction, and waits for the answer.</p>
<h2 id="s-the-rude-goodbye">The rude goodbye</h2>
<p><strong>RST</strong>, reset, is no goodbye. It means: stop, there is nothing here. No answer is expected, and data that is still on the way is thrown away. You meet it in these cases:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Case</th>
<th>What happened</th>
</tr>
</thead>
<tbody><tr>
<td>Directly after a SYN</td>
<td>No program waits on this port: Connection refused</td>
</tr>
<tr>
<td>In the middle of a connection</td>
<td>A program crashed or was killed, or closed although data was still waiting</td>
</tr>
<tr>
<td>After a long pause</td>
<td>One side has forgotten the connection, for example after a restart</td>
</tr>
<tr>
<td>From a device in between</td>
<td>Some firewalls send RST to both sides to cut a connection</td>
</tr>
</tbody></table></div>
<p>The program that is hit reports <strong>Connection reset by peer</strong>. Anybody on the way can forge an RST, because TCP itself has no secret. This has been used for censorship and against file sharing.</p>
<p>An administrator can cut a connection by hand: <code>sudo ss -K dst 10.20.4.21</code>. It closes the sockets on this computer that fit the filter, and the other side gets an RST.</p>
<h2 id="s-the-states">The states</h2>
<p><code>ss -tan</code> shows where each connection is in its life:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Means</th>
<th>How long</th>
</tr>
</thead>
<tbody><tr>
<td>LISTEN</td>
<td>A program waits for clients</td>
<td>as long as the program runs</td>
</tr>
<tr>
<td>SYN-SENT</td>
<td>I have knocked, no answer yet</td>
<td>seconds. Many of them: something is not reachable</td>
</tr>
<tr>
<td>SYN-RECV</td>
<td>Somebody has knocked, I have answered, the third step is missing</td>
<td>very short. Many of them: maybe a SYN flood</td>
</tr>
<tr>
<td><strong>ESTAB</strong></td>
<td>Open in both directions</td>
<td>as long as you like</td>
</tr>
<tr>
<td>FIN-WAIT-1</td>
<td>I have sent FIN, not confirmed yet</td>
<td>very short</td>
</tr>
<tr>
<td>FIN-WAIT-2</td>
<td>My FIN is confirmed. I wait for the FIN of the other side</td>
<td>on Linux at most 60 seconds, once the program is gone</td>
</tr>
<tr>
<td><strong>CLOSE-WAIT</strong></td>
<td>The other side has finished. <strong>My</strong> program has not closed yet</td>
<td>as long as the program wants</td>
</tr>
<tr>
<td>LAST-ACK</td>
<td>I have sent my FIN as the second one, and wait for its ACK</td>
<td>very short</td>
</tr>
<tr>
<td><strong>TIME-WAIT</strong></td>
<td>Everything is over. I keep the memory for a while</td>
<td>60 seconds on Linux</td>
</tr>
<tr>
<td>CLOSING</td>
<td>Both have sent FIN at the same moment</td>
<td>very short, rare</td>
</tr>
</tbody></table></div>
<p>The way of the side that closes first: ESTAB, FIN-WAIT-1, FIN-WAIT-2, TIME-WAIT.
The way of the other side: ESTAB, CLOSE-WAIT, LAST-ACK.</p>
<p><code>netstat</code> writes them with an underscore, for example TIME_WAIT. On Windows, too.</p>
<h3 id="s-time-wait-healthy">TIME-WAIT: healthy</h3>
<p>The side that closed first remembers the connection for a minute. There are two reasons:</p>
<ul>
<li>If the last ACK got lost, the other side sends its FIN again. Somebody must be there to answer.</li>
<li>A late segment of the old connection must not fall into a new one with the same five-tuple.</li>
</ul>
<p>A busy proxy or web server has thousands of them, and each needs hardly any memory. Beginners often want to &quot;fix&quot; that. It is only a problem for a computer that opens very many connections to one single target, because each occupies a local port. <code>ss -tano</code> shows the time that is left. The minute is built into Linux and cannot be changed with a setting.</p>
<h3 id="s-close-wait-a-warning">CLOSE-WAIT: a warning</h3>
<p>In this state, the ball is in the field of the local program. The other side has said goodbye, the system has confirmed it, and now the program must close its socket. If a program forgets that, the connection stays for ever. No timer removes it.</p>
<p>One or two for a moment are normal. A number that only grows is a <strong>connection leak</strong>, a fault in the program. Each connection costs a file descriptor (Linux treats sockets like files). When the limit is reached, the log says <code>too many open files</code>, and no new client gets in. A restart helps, because the end of the program closes everything. Then the counting begins again. That is why some services &quot;need&quot; a restart every week.</p>
<p>An attacker can use this on purpose: he opens connections to such a service, hangs up, and lets the leak do the work.</p>
<h2 id="s-how-to-investigate">How to investigate</h2>
<pre><code>$ ss -tan | awk &#39;NR&gt;1{print $1}&#39; | sort | uniq -c        how many in each state?
$ sudo ss -tanp state close-wait                         which program?
$ ss -tan state time-wait | wc -l                        how many are cooling down?
$ watch -n 5 &#39;ss -tan state close-wait | wc -l&#39;          does the number grow?
</code></pre>
<p>Look from both ends, if you can. A connection in CLOSE-WAIT on the server is in FIN-WAIT-2 on the client. After a minute the client has given up and forgotten it. The server still holds its half.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9293#section-3.6" target="_blank" rel="noopener noreferrer">RFC 9293, section 3.6: Closing a connection</a></li>
<li><a href="https://blog.cloudflare.com/this-is-strictly-a-violation-of-the-tcp-specification/" target="_blank" rel="noopener noreferrer">This is strictly a violation of the TCP specification, Cloudflare, about CLOSE-WAIT</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/tcp.7.html" target="_blank" rel="noopener noreferrer">tcp(7), Linux manual page</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"07-lost-and-found",title:"Lost packets and second tries",summary:"The network loses packets, and still your file arrives without a single wrong byte. Watch how TCP notices a gap, repairs it, and why one bad cable makes everything slow.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["tcp","retransmission","packet loss","duplicate ack","troubleshooting"],objectives:["Explain how TCP finds out about a loss","Tell apart: fast retransmission and timeout","Find retransmissions in a recording and on a live system","Prove a repair with numbers"],standards:{nist:["SP 800-94"],cis:["Control 8","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","netlab","yard01","guide"],open:["terminal"],banner:!1,notify:{title:"It works, but...",body:"Mary: photos from the yard arrive, and they are fine. But a copy that took a moment now takes many seconds. ping says the server is there. What else can be wrong?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`slow.pcap      a copy from yard01, recorded on Monday at your computer
timeout.pcap   a chat with yard01, while somebody moved a cabinet in the yard
`,owner:"root",age:0}],net:{me:"pc1",title:"The office and the yard",about:"One file on two servers. One of them is slow.",lock:"devices",ports:!0,captures:[{path:"/srv/captures/slow.pcap",on:"pc1:eth0",seed:9,at:"2026-11-16T10:12:30Z",run:["[pc1] curl http://10.20.7.50/plan.bin"]},{path:"/srv/captures/timeout.pcap",on:"pc1:eth0",at:"2026-11-16T10:20:00Z",run:["loss yard01 sw2 0","talk a pc1 10.20.7.50 7000","wait 1","say a hello yard","wait 2","unplug sw1 r1","wait 1","say a are you there?","wait 9","plug sw1 r1","wait 8","bye a"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",yard01:"10.20.7.50"}},web01:{type:"server",at:[90,310],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The server in the office. It has a copy of the photo",services:{http:{paths:{"/":`photo.bin
`,"/photo.bin":{size:1e6}}},ssh:!0}},sw1:{type:"switch",at:[250,200]},r1:{type:"router",at:[390,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.7.1/24"}},info:"The router between office and yard"},sw2:{type:"switch",at:[530,200]},yard01:{type:"server",at:[660,310],ip:"10.20.7.50/24",gw:"10.20.7.1",info:"The server in the yard, with the photos of the cameras",hosts:{pc1:"10.20.4.21"},services:{"7000":{banner:`yard01 chat\r
`,name:"chatd"},http:{paths:{"/":`photo.bin
plan.bin
`,"/photo.bin":{size:1e6},"/plan.bin":{size:12e4}}},ssh:!0}}},cables:["pc1 sw1","web01 sw1","sw1:8 r1:eth0",["r1:eth1","sw2:8",{cat:"fibre",len:900,wan:8e3}],["yard01:eth0","sw2:3",{cat:"5e",len:60,loss:.05}]]}},checks:[{id:"both",title:"Get the same photo from both servers, and compare the times: `http://web01/photo.bin` and `http://yard01/photo.bin`",detail:"`curl -s -o /dev/null -w '%{time_total}\\n' http://web01/photo.bin`",type:"simulated_state",condition:"typed(/^curl .*web01\\/photo\\.bin/) && typed(/^curl .*yard01\\/photo\\.bin/)",see:{t:"Loss is part of the plan",id:"s-loss-is-part-of-the-plan"},near:[{k:"if",cond:"typed(/^curl .*yard01/) && !typed(/^curl .*web01/)",html:"And now the same from web01, to compare."}],hints:["Take the command from the task, once with web01 and once with yard01.","<code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://yard01/photo.bin</code>","web01 needs a fraction of a second, yard01 needs seconds."],learnHtml:"The same file lies on two servers. If one is much slower, the reason is the way, not the file. curl can throw the content away and print only the time.",answer:{cmds:["curl -s -o /dev/null -w '%{time_total}\\n' http://web01/photo.bin","curl -s -o /dev/null -w '%{time_total}\\n' http://yard01/photo.bin"]},titleHtml:"Get the same photo from both servers, and compare the times: <code>http://web01/photo.bin</code> and <code>http://yard01/photo.bin</code>",detailHtml:"<code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://web01/photo.bin</code>"},{id:"counter",title:"The kernel counts what it sends twice. Ask `yard01` for the counter: `nstat -az TcpRetransSegs`",type:"simulated_state",condition:"typed(/^(sudo )?(nstat|netstat -\\w*s)/)",see:{t:"Finding it on a running system",id:"s-finding-it-on-a-running-system"},near:[],hints:["The window is yard01. The command stands in the task.","<code>nstat -az TcpRetransSegs</code>","The number in the middle grows with every download."],learnHtml:"Nobody gets an error message, but the kernel keeps a record. It counts every segment that it had to send a second time. The sender counts, so you must ask the server.",answer:{cmds:["[yard01] nstat -az TcpRetransSegs"]},titleHtml:"The kernel counts what it sends twice. Ask <code>yard01</code> for the counter: <code>nstat -az TcpRetransSegs</code>"},{id:"filter",title:"Open `/srv/captures/slow.pcap` in the Packet Viewer, and filter for `tcp.analysis.retransmission`",type:"simulated_state",condition:"pk.file == /srv/captures/slow.pcap && pk.filter ~ /tcp\\.analysis\\.(fast_)?retransmission/",see:{t:"Finding it in a recording",id:"s-finding-it-in-a-recording"},near:[{k:"if",cond:"pk.filter ~ /retransmission/ && pk.file != /srv/captures/slow.pcap",html:"The filter is right. Now open <code>/srv/captures/slow.pcap</code> with File, Open."},{k:"if",cond:"pk.file == /srv/captures/slow.pcap && pk.filter ~ /dup/",html:"These are the complaints of the receiver. Now show the repetitions: <code>tcp.analysis.retransmission</code>"}],hints:["Menu File, Open, and choose <code>slow.pcap</code>.","Then type the filter into the line above the list, and press Enter.","<code>tcp.analysis.retransmission</code>"],learnHtml:"In the recording there are nearly 200 packets. The Packet Viewer has compared all numbers already, and knows which bytes came twice. With a filter, you see only those.",answer:{steps:["<code>tcp.analysis.retransmission</code>"]},titleHtml:"Open <code>/srv/captures/slow.pcap</code> in the Packet Viewer, and filter for <code>tcp.analysis.retransmission</code>"},{id:"count",title:"How many segments had to be sent again in this recording?",detail:"The status line below counts the packets that are displayed",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Finding it in a recording",id:"s-finding-it-in-a-recording"},near:[{k:"ans",v:"9",html:"These are the packets of another filter. Use <code>tcp.analysis.retransmission</code>."}],hints:["Look at the status line at the bottom of the Packet Viewer.","It says <code>Displayed:</code> and a number.","There are <strong>6</strong>"],learnHtml:"Six out of eighty sounds like little. But each time, the server stops and becomes careful. The next lab shows how much that costs.",answer:{v:"6"},titleHtml:"How many segments had to be sent again in this recording?",detailHtml:"The status line below counts the packets that are displayed"},{id:"dup",title:"Take the filter away, and look for the first **Dup ACK**. Which Ack number does your computer repeat there?",type:"answer_submitted",prompt:"Number",accept:["3087"],see:{t:"Two ways to notice",id:"s-two-ways-to-notice"},near:[{k:"ans",v:"82",html:"That is the Seq number of your own side. Which Ack number does it repeat?"},{k:"ans",v:"1",html:"Look at the first line that is marked with Dup ACK."}],hints:["Empty the filter line and press Enter. Then look for the first <code>[TCP Dup ACK</code>.","The number is behind <code>Ack=</code>. It is the same in all the duplicates that follow.","<code>Ack=3087</code>. The answer is <strong>3087</strong>"],learnHtml:"Go to the first gap. Your computer gets later pieces, but one is missing before them. So it repeats the same sentence with every packet that comes in: I still need this byte.",answer:{v:"3087"},titleHtml:"Take the filter away, and look for the first <strong>Dup ACK</strong>. Which Ack number does your computer repeat there?"},{id:"same",title:"Which **Seq** number has the first segment that the server sends again?",type:"answer_submitted",prompt:"Number",accept:["3087"],see:{t:"Two ways to notice",id:"s-two-ways-to-notice"},near:[{k:"ans",v:"82",html:"That is the Ack in this line. Take the number behind <code>Seq=</code>."}],hints:["Look for the first <code>[TCP Fast Retransmission]</code>.","The number is behind <code>Seq=</code>.","<strong>3087</strong>, exactly the byte for which your computer has asked."],learnHtml:"Now the reaction. After the third duplicate, the server does not wait any longer. Compare the number with the last task.",answer:{v:"3087"},titleHtml:"Which <strong>Seq</strong> number has the first segment that the server sends again?"},{id:"graph",title:"See the gaps as a picture: Statistics > TCP Stream Graphs, Time Sequence",type:"simulated_state",condition:"pk.graph",see:{t:"Finding it in a recording",id:"s-finding-it-in-a-recording"},near:[{k:"if",cond:"pk.stats == flow",html:"That is the flow graph with arrows. Take the entry below it, TCP Stream Graphs."}],hints:["Click any packet of the connection first.","Menu Statistics, then TCP Stream Graphs.","The red points are the repetitions. They hang below the line, because they fill old gaps."],learnHtml:"A picture shows the whole transfer at once. Every point is a segment: to the right goes the time, upwards go the bytes. A healthy transfer is a clean rising line.",answer:{steps:["The red points are the repetitions.","They hang below the line, because they fill old gaps."]},titleHtml:"See the gaps as a picture: Statistics &gt; TCP Stream Graphs, Time Sequence"},{id:"again",title:"Now `timeout.pcap`. Your side sends `are you there?`, but a cable is unplugged. How many times is this line sent **again**?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Two ways to notice",id:"s-two-ways-to-notice"},near:[{k:"ans",v:"7",html:"The first one was the original. How many are repetitions?"},{k:"ans",v:"5",html:"Those are the ones before the last. The last one counts, too: it got through."}],hints:["Open <code>timeout.pcap</code>. The filter <code>tcp.len &gt; 0</code> leaves only segments with data.","The line has 15 bytes, <code>Len=15</code>. The first one is the original.","Count the lines with <code>[TCP Retransmission]</code>. There are <strong>6</strong>"],learnHtml:"Here somebody moved a cabinet, and a cable was unplugged for some seconds. No answer means no duplicates, either. So TCP can only look at the clock, and try again.",answer:{v:"6"},titleHtml:"Now <code>timeout.pcap</code>. Your side sends <code>are you there?</code>, but a cable is unplugged. How many times is this line sent <strong>again</strong>?"},{id:"pause",title:"Look at the times. How many seconds lie between the **last two** of these repetitions?",detail:"Rounded to one digit after the point",type:"answer_submitted",prompt:"Seconds",accept:["6.4","6,4","/^6[.,]4\\d* ?s(ec(onds)?)?$/"],see:{t:"Two ways to notice",id:"s-two-ways-to-notice"},near:[{k:"ans",v:"3.2",html:"That is one pause before. Take the last two lines."},{k:"ans",v:"6.2",html:"Look at the times again: 10.55 and 16.95."}],hints:["The time is in the second column. Subtract the last two repetitions.","16.95 - 10.55","<strong>6.4</strong> seconds"],learnHtml:"Compare the pauses: 0.2 seconds, 0.4, 0.8... TCP doubles its patience every time. If the network is overloaded, that gives it air.",answer:{v:"6.4"},titleHtml:"Look at the times. How many seconds lie between the <strong>last two</strong> of these repetitions?",detailHtml:"Rounded to one digit after the point"},{id:"where",title:"Back to the slow server. On `yard01`, `ethtool -S eth0` counts damaged frames. What is the name of the counter that grows?",type:"answer_submitted",prompt:"Name",accept:["rx_crc_errors"],see:{t:"Finding it on a running system",id:"s-finding-it-on-a-running-system"},near:[{k:"ans",v:"rx_dropped",html:"These are the same frames, counted once more because they were thrown away. What was wrong with them? Look for the word errors."}],hints:["The window is yard01.","<code>ethtool -S eth0</code>, and look for a line that is not 0 and has the word errors in it.","The counter is <strong>rx_crc_errors</strong>: frames whose checksum was wrong."],learnHtml:"Lost packets do not say where they were lost. But a network card knows if frames arrive damaged. The server in the yard shows the counters of its card.",answer:{v:"rx_crc_errors"},titleHtml:"Back to the slow server. On <code>yard01</code>, <code>ethtool -S eth0</code> counts damaged frames. What is the name of the counter that grows?"},{id:"fix",title:"The cable between `yard01` and `sw2` is damaged. Replace it in the Network Lab",type:"simulated_state",condition:"clean(yard01, sw2)",see:{t:"Finding it on a running system",id:"s-finding-it-on-a-running-system"},near:[{k:"if",cond:"lab.cable && !clean(yard01, sw2)",html:"It is the cable that ends at yard01. Click it, and then the button &quot;Replace with a new cable&quot; on the right."}],hints:["Open the Network Lab, and click the line between yard01 and sw2.","On the right, you see what is known about the cable.","The button is called &quot;Replace with a new cable&quot;."],learnHtml:"Damaged frames right at the server: the last cable is the first suspect. In real life you would try another cable, too. It is the cheapest test of all.",answer:{steps:["The button is called &quot;Replace with a new cable&quot;."]},titleHtml:"The cable between <code>yard01</code> and <code>sw2</code> is damaged. Replace it in the Network Lab"},{id:"proof",title:"Prove it: get the photo from `yard01` once more, now without a single repetition",type:"simulated_state",condition:"clean(yard01, sw2) && lossless(yard01, 1000000)",see:{t:"Finding it on a running system",id:"s-finding-it-on-a-running-system"},near:[],hints:["<code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://yard01/photo.bin</code>","It takes less than a second now, and most of that is the long way to the yard.","If you like, look at <code>nstat</code> on yard01: it does not count any more."],learnHtml:"Without a measurement, a repair is only a hope. Use the same command as in the beginning, so that you can compare.",answer:{cmds:["curl -s -o /dev/null -w '%{time_total}\\n' http://yard01/photo.bin"]},titleHtml:"Prove it: get the photo from <code>yard01</code> once more, now without a single repetition"}],flags:[],quiz:[{id:"q1",prompt:"How does a TCP sender find out that a segment was lost?",options:["It cannot. The program at the other end has to compare the file after the download","The receiver writes an email","No confirmation comes in time, or the same Ack comes several times","The router sends a message about it"],correct:2,explanation:"TCP has only the acknowledgments. Either they stop, or they repeat.",promptHtml:"How does a TCP sender find out that a segment was lost?",optionsHtml:["It cannot. The program at the other end has to compare the file after the download","The receiver writes an email","No confirmation comes in time, or the same Ack comes several times","The router sends a message about it"],explHtml:"TCP has only the acknowledgments. Either they stop, or they repeat."},{id:"q2",prompt:"What does it mean when the receiver sends the same Ack number again and again?",options:["Later data has arrived, but a piece before it is missing","Its clock is wrong","It wants to end the connection","It has too little memory"],correct:0,explanation:"It always names the next byte that it needs. As long as the gap is there, this number does not change.",promptHtml:"What does it mean when the receiver sends the same Ack number again and again?",optionsHtml:["Later data has arrived, but a piece before it is missing","Its clock is wrong","It wants to end the connection","It has too little memory"],explHtml:"It always names the next byte that it needs. As long as the gap is there, this number does not change."},{id:"q3",prompt:"Why does TCP wait longer after each failed attempt?",options:["If the network is overloaded, more packets would make it worse","Because the segment gets larger every time and needs more time for the way","By mistake. Newer versions do not do it","To save electricity"],correct:0,explanation:"This is called exponential backoff: 0.2, 0.4, 0.8 seconds and so on.",promptHtml:"Why does TCP wait longer after each failed attempt?",optionsHtml:["If the network is overloaded, more packets would make it worse","Because the segment gets larger every time and needs more time for the way","By mistake. Newer versions do not do it","To save electricity"],explHtml:"This is called exponential backoff: 0.2, 0.4, 0.8 seconds and so on."},{id:"q4",prompt:"A download is slow. ping shows 0% loss with 10 packets. Can packet loss be the reason?",options:["No, because every lost packet would leave a damaged place in the file that you can see","Yes. Ten small packets say little, and even one or two percent hurt TCP","No, ping would show it","Only on Wi-Fi"],correct:1,explanation:"A download sends thousands of full packets. Look at the retransmissions.",promptHtml:"A download is slow. ping shows 0% loss with 10 packets. Can packet loss be the reason?",optionsHtml:["No, because every lost packet would leave a damaged place in the file that you can see","Yes. Ten small packets say little, and even one or two percent hurt TCP","No, ping would show it","Only on Wi-Fi"],explHtml:"A download sends thousands of full packets. Look at the retransmissions."},{id:"q5",prompt:"What is a fast retransmission?",options:["A repetition over a second and faster line, which the router keeps for such cases","A repetition after three duplicate ACKs, without waiting for the timer","Sending every segment twice, to be on the safe side","The first segment of a new connection"],correct:1,explanation:"Three equal ACKs are a strong hint. Waiting for the timer would cost much more time.",promptHtml:"What is a fast retransmission?",optionsHtml:["A repetition over a second and faster line, which the router keeps for such cases","A repetition after three duplicate ACKs, without waiting for the timer","Sending every segment twice, to be on the safe side","The first segment of a new connection"],explHtml:"Three equal ACKs are a strong hint. Waiting for the timer would cost much more time."}],groups:[{title:"Slow, but correct",checks:["both","counter"]},{title:"The recording of Monday",checks:["filter","count","dup","same","graph"]},{title:"Nobody answers",checks:["again","pause"]},{title:"Repair and proof",checks:["where","fix","proof"]}],walk:`<ol>
<li><code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://web01/photo.bin</code>, then the same with yard01</li>
<li>Window yard01: <code>nstat -az TcpRetransSegs</code></li>
<li>Packet Viewer: File &gt; Open, <code>slow.pcap</code>. Filter <code>tcp.analysis.retransmission</code></li>
<li>Read the status line: Displayed</li>
<li>Empty the filter, and look for the first Dup ACK</li>
<li>The first [TCP Fast Retransmission]</li>
<li>Statistics &gt; TCP Stream Graphs</li>
<li><code>timeout.pcap</code>, filter <code>tcp.len &gt; 0</code></li>
<li>Compare the times of the last two repetitions</li>
<li>Window yard01: <code>ethtool -S eth0</code></li>
<li>Network Lab: click the cable between yard01 and sw2, Replace with a new cable</li>
<li>The first command again</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How packets get lost, and why that is normal</li>
<li>The two ways in which TCP notices a loss</li>
<li>To read Dup ACKs and retransmissions in a recording</li>
<li>Where a running system counts its repetitions</li>
<li>To prove that a repair has worked</li>
</ul>
<h2 id="s-loss-is-part-of-the-plan">Loss is part of the plan</h2>
<p>IP promises nothing. A packet can disappear at many places:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Reason</th>
</tr>
</thead>
<tbody><tr>
<td>Cable, plug, radio link</td>
<td>Damaged frames. The receiver throws them away without a word</td>
</tr>
<tr>
<td>Switch or router</td>
<td>More packets come in than go out. The queue is full, the rest is dropped</td>
</tr>
<tr>
<td>Firewall</td>
<td>A rule says drop</td>
</tr>
<tr>
<td>The computer itself</td>
<td>The network card or the program is too slow</td>
</tr>
</tbody></table></div>
<p>UDP leaves it at that. TCP repairs it, and the program notices nothing, except that it takes longer. That is why a bad cable does not look like a fault. It looks like a <strong>slow</strong> network: pages open, files are correct, and everybody complains.</p>
<h2 id="s-two-ways-to-notice">Two ways to notice</h2>
<p>The sender keeps every segment until its confirmation arrives. If something is lost, it finds out in one of two ways.</p>
<h3 id="s-1-three-equal-answers-fast-retransmission">1. Three equal answers: fast retransmission</h3>
<p>The receiver always confirms the next byte that it needs. Suppose segment 3 is lost, and 4, 5, 6 and 7 arrive. The receiver keeps them, but it cannot confirm them. So for each one it says the same thing again: &quot;I still need segment 3.&quot;</p>
<pre><code>server:  1  2  3x 4  5  6  7
client:     2  3  .  3  3  3  3      &lt;- the Ack number does not move: duplicate ACKs
server:                       3      &lt;- after the third duplicate: here it is again
client:                          8   &lt;- and one single Ack confirms everything
</code></pre>
<p>A single repeated Ack may only mean that two packets have overtaken each other. After <strong>three</strong> duplicates, the sender is sure enough, and sends the missing piece at once. This is the <strong>fast retransmission</strong>. It costs about one round trip.</p>
<p>Look at the numbers: the Ack number in the duplicates is exactly the Seq number of the segment that is sent again.</p>
<h3 id="s-2-silence-the-timer">2. Silence: the timer</h3>
<p>If nothing comes back at all, there are no duplicates. Then only the clock helps. For every connection, TCP measures how long an answer usually takes, and calculates a waiting time from it, the <strong>retransmission timeout</strong> (RTO). On Linux it is at least 0.2 seconds. That is an eternity on a fast network.</p>
<p>If the second attempt fails as well, TCP waits twice as long, then four times as long:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Repetition</th>
<th>Waits for</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>0.2 seconds</td>
</tr>
<tr>
<td>2nd</td>
<td>0.4 seconds</td>
</tr>
<tr>
<td>3rd</td>
<td>0.8 seconds</td>
</tr>
<tr>
<td>4th</td>
<td>1.6 seconds</td>
</tr>
<tr>
<td>5th</td>
<td>3.2 seconds</td>
</tr>
</tbody></table></div>
<p>This is called <strong>exponential backoff</strong>. If a network is overloaded, computers that shout louder and louder make it worse. Computers that wait longer and longer give it a chance. After a normal Linux connection has tried for about 15 minutes, it gives up, and the program reports <code>Connection timed out</code>.</p>
<p>It has a pleasant side: you can pull out a cable, plug it in again after a minute, and your SSH session is still alive.</p>
<h3 id="s-sack-the-better-message">SACK, the better message</h3>
<p>The simple Ack can name only the first gap. With <strong>selective acknowledgment</strong> (SACK), the receiver also says which later pieces it has already. Then the sender repeats only what is really missing, even if there are many gaps. Practically all systems use it today. This simulation agrees on it in the handshake, but repairs one gap after the other, in the older way.</p>
<h2 id="s-finding-it-in-a-recording">Finding it in a recording</h2>
<p>The Packet Viewer compares all numbers and writes its opinion in square brackets, on a black line:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Note</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>[TCP Retransmission]</code></td>
<td>These bytes were sent before</td>
</tr>
<tr>
<td><code>[TCP Fast Retransmission]</code></td>
<td>The same, right after several duplicate ACKs</td>
</tr>
<tr>
<td><code>[TCP Dup ACK 12#3]</code></td>
<td>Third repetition of the Ack in packet 12</td>
</tr>
<tr>
<td><code>[TCP Previous segment not captured]</code></td>
<td>There is a gap in the numbers before this packet</td>
</tr>
</tbody></table></div>
<p>These notes are conclusions, not fields of the packet. The filters for them are <code>tcp.analysis.retransmission</code>, <code>tcp.analysis.duplicate_ack</code>, or <code>tcp.analysis.flags</code> for everything that looks strange.</p>
<p>For a whole connection, take <strong>Statistics &gt; TCP Stream Graphs</strong>. In &quot;Time Sequence&quot;, a healthy transfer is a clean rising line. Gaps, steps and points far below the line are repetitions.</p>
<p><strong>Where you record matters.</strong> On the side of the receiver you see the gap and the duplicates. On the side of the sender you see the same bytes leave twice.</p>
<h2 id="s-finding-it-on-a-running-system">Finding it on a running system</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>nstat -az TcpRetransSegs</code></td>
<td>How many segments this computer has sent again since it started</td>
</tr>
<tr>
<td><code>netstat -st</code></td>
<td>The same in words, among other numbers</td>
</tr>
<tr>
<td><code>ss -ti</code></td>
<td>For each connection: round trip time, RTO, and <code>retrans:now/total</code></td>
</tr>
<tr>
<td><code>ethtool -S eth0</code></td>
<td>Counters of the network card. <code>rx_crc_errors</code> means damaged frames: cable, plug, port</td>
</tr>
</tbody></table></div>
<p>Only the <strong>sender</strong> counts repetitions. For a slow download, look at the server. As a rule of thumb: below 0.1% nobody notices, at 1% it hurts, at 5% it is hardly usable. Ten pings are not a test. A download has thousands of large packets, and 2 lost out of 100 can make it many times slower.</p>
<p>And always measure <strong>after</strong> the repair, with the same test. &quot;It feels faster&quot; is no proof.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9293#section-3.8" target="_blank" rel="noopener noreferrer">RFC 9293, section 3.8: Data communication</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6298" target="_blank" rel="noopener noreferrer">RFC 6298: Computing TCP&#39;s retransmission timer</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2018" target="_blank" rel="noopener noreferrer">RFC 2018: TCP selective acknowledgment options</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"08-speed",title:"How fast may I send?",summary:"A fast server must not drown a slow logger, and ten thousand downloads must not choke the internet. TCP has two brakes for that. Find out which one is slowing you down.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["tcp","flow control","window","congestion control","throughput"],objectives:["Read and calculate the receive window","Recognise a receiver that is too slow","Explain slow start and the congestion window","Find a wrong limit in the settings of Linux"],standards:{nist:["SP 800-123"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","packets","pc2","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Bought a faster line",body:"Lily: we pay for 1000 Mbit/s now, and the chart from www.example loads as slowly as before. The line is empty. What is holding it back?",icon:"report"},files:[{path:"/srv/captures/README.txt",content:`faraway.pcap   a file of 100000 bytes from www.example, recorded at your computer
`,owner:"root",age:0},{path:"/home/learner/tuning.txt",content:`Notes from a blog, 'Make your Linux faster', applied in September

  sysctl -w net.ipv4.tcp_rmem="4096 65536 65536"

The usual values, in case we need them again:
  net.ipv4.tcp_rmem = 4096 131072 6291456
`,age:80}],net:{me:"pc1",title:"Near, slow and far away",about:"A fast server, a slow logger, and a server on the other side of the world.",lock:!0,ports:!0,captures:[{path:"/srv/captures/faraway.pcap",on:"pc1:eth0",at:"2026-11-17T14:05:00Z",devices:{pc1:{ctl:{}}},run:["[pc1] curl http://198.51.100.10/legend.bin"]}],devices:{pc1:{type:"pc",at:[90,200],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",ctl:{"net.ipv4.tcp_rmem":"4096 65536 65536"},hosts:{files01:"10.20.4.17",logger1:"10.20.4.46","www.example":"198.51.100.10"}},pc2:{type:"pc",at:[90,350],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Lily. It keeps a connection to files01 open",hosts:{files01:"10.20.4.17"},visits:[{to:"10.20.4.17",port:7001,every:9e3,hold:9e3,send:`backup of the charts, part 1
`,name:"backup"}]},files01:{type:"server",at:[420,90],ip:"10.20.4.17/24",gw:"10.20.4.1",info:"A fast file server",services:{"7001":{name:"backupd"},http:{paths:{"/":`cargo.bin
`,"/cargo.bin":{size:2e5}}},ssh:!0}},logger1:{type:"server",at:[420,350],ip:"10.20.4.46/24",gw:"10.20.4.1",info:"An old logger. It writes to a slow disk, 20 kilobytes a second",services:{"5000":{slow:2e4,name:"loggerd"},ssh:!0}},sw1:{type:"switch",at:[260,200]},r1:{type:"router",at:[420,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1"},isp:{type:"internet",at:[580,200],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:100,services:{http:{paths:{"/":`Charts of the sea
`,"/legend.bin":{size:1e5},"/chart.bin":{size:3e6}}}}}}}},cables:["pc1 sw1","pc2 sw1","files01 sw1","logger1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"scale",title:"Record on `eth0`, get `cargo.bin` from `files01` with `curl -O`, and click one of **your** [ACK] segments in the middle. By which **scaling factor** must the window be multiplied?",type:"answer_submitted",prompt:"Number",accept:["128","x128","*128"],see:{t:"The receive window",id:"s-the-receive-window"},near:[{k:"ans",v:"502",html:"That is the number in the header. By what must it be multiplied?"},{k:"ans",v:"64256",html:"That is the result already. Which factor was used?"},{k:"ans",v:"7",html:"That is the exponent, 2 to the power of 7. How much is that?"}],hints:["Record, then <code>curl -O http://files01/cargo.bin</code>. Click a line with <code>[ACK]</code> and <code>Len=0</code> that comes from 10.20.4.21.","Open Transmission Control Protocol. Three lines in a row are about the window.","<code>[Window size scaling factor: 128]</code>. The answer is <strong>128</strong>"],learnHtml:"Your computer tells the server in every segment how much space it has. The number in the header is small, because it must be multiplied. The factor was agreed on in the handshake.",answer:{v:"128"},titleHtml:"Record on <code>eth0</code>, get <code>cargo.bin</code> from <code>files01</code> with <code>curl -O</code>, and click one of <strong>your</strong> [ACK] segments in the middle. By which <strong>scaling factor</strong> must the window be multiplied?"},{id:"calc",title:"The header says Window: 502. How many bytes may the server send you before it must wait?",type:"answer_submitted",prompt:"Bytes",accept:["64256","64256 bytes"],see:{t:"The receive window",id:"s-the-receive-window"},near:[],hints:["The shell calculates: <code>echo $((502 * 128))</code>","The Packet Viewer shows the same as &quot;Calculated window size&quot;.","502 * 128 = <strong>64256</strong>"],learnHtml:"Multiply, and you have the amount that the server may send without waiting. After every ACK, the window moves on.",answer:{v:"64256"},titleHtml:"The header says Window: 502. How many bytes may the server send you before it must wait?"},{id:"feed",title:"Now send the same file to the old logger: `nc -N logger1 5000 < cargo.bin`. Keep recording",type:"simulated_state",condition:"sent(tcp dst port 5000 and greater 1000)",see:{t:"Zero window",id:"s-zero-window"},near:[{k:"if",cond:"sent(tcp dst port 5000) && !sent(tcp dst port 5000 and greater 1000)",html:"The connection is there, but no file was sent. <code>nc -N logger1 5000 &lt; cargo.bin</code>"},{k:"cmd",re:"^nc -N logger1 5000$",fl:"",html:"And what should be sent? Add <code>&lt; cargo.bin</code> at the end."}],hints:["<code>&lt;</code> takes a file as the input of a program.","<code>nc -N logger1 5000 &lt; cargo.bin</code>. The recording must run.","It takes about ten seconds. The time in this lab runs a little faster."],learnHtml:"The old logger can write only 20 kilobytes in a second. Your computer is a thousand times faster. Send it the file, and look at what happens in the recording.",answer:{cmds:["nc -N logger1 5000 < cargo.bin"]},titleHtml:"Now send the same file to the old logger: <code>nc -N logger1 5000 &lt; cargo.bin</code>. Keep recording"},{id:"zero",title:"It takes long. Look for the reason with the display filter `tcp.analysis.zero_window`",type:"simulated_state",condition:"pk.filter ~ /tcp\\.analysis\\.(zero_window|window_full)|tcp\\.window_size(_value)? *(==|eq) *0/",see:{t:"Zero window",id:"s-zero-window"},near:[{k:"if",cond:"pk.filter ~ /retransmission/",html:"Nothing was lost here. Look for the full buffer: <code>tcp.analysis.zero_window</code>"}],hints:["The analysis of the Packet Viewer has a name for it that begins with <code>tcp.analysis.</code>","The filter is <code>tcp.analysis.zero_window</code>","Type it into the line above the list, and press Enter."],learnHtml:"Is the network slow, or the computer behind it? The recording answers this question. When the buffer of the logger is full, it says so.",answer:{steps:["Type it into the line above the list, and press Enter."]},titleHtml:"It takes long. Look for the reason with the display filter <code>tcp.analysis.zero_window</code>"},{id:"who",title:'Which address says "my window is 0, please wait"?',type:"answer_submitted",prompt:"IP address",accept:["10.20.4.46"],see:{t:"Zero window",id:"s-zero-window"},near:[{k:"ans",v:"10.20.4.21",html:"That is you, the side that has to wait. Who sends these lines?"}],hints:["Look at the column Source of the lines that are left.","All of them come from the same address.","It is the logger, <strong>10.20.4.46</strong>"],learnHtml:"The side that sends the zero is the side that cannot keep up. So the culprit gives its own name.",answer:{v:"10.20.4.46"},titleHtml:"Which address says &quot;my window is 0, please wait&quot;?"},{id:"picture",title:"Take the filter away, click a packet of this connection, and open Statistics > TCP Stream Graphs > **Window Scaling**",type:"simulated_state",condition:"pk.graph == win",see:{t:"Zero window",id:"s-zero-window"},near:[{k:"if",cond:"pk.graph == seq",html:"This is the first of four pictures. Click the button Window Scaling above it."}],hints:["First empty the filter. Click any packet with port 5000.","Statistics, TCP Stream Graphs. Then the button Window Scaling.","You should see steps, because the space is given back in portions."],learnHtml:"The graph shows both sides: green is the space that the logger reports, blue is what is on the way. Where green touches the ground, everything stops.",answer:{steps:["You should see steps, because the space is given back in portions."]},titleHtml:"Take the filter away, click a packet of this connection, and open Statistics &gt; TCP Stream Graphs &gt; <strong>Window Scaling</strong>"},{id:"burst",title:"Open `/srv/captures/faraway.pcap`. The server is 100 ms away. How many segments **with data** does it send in the first burst after your GET?",detail:"After the burst comes a pause of 0.1 seconds. The first one of them carries only the HTTP header",type:"answer_submitted",prompt:"Number",accept:["10","ten"],see:{t:"The congestion window",id:"s-the-congestion-window"},near:[{k:"ans",v:"9",html:"The first one with the HTTP header counts, too. It is a segment with data."},{k:"ans",v:"11",html:"The SYN-ACK carries no data. Add <code>tcp.len &gt; 0</code> to the filter."}],hints:["Open <code>faraway.pcap</code>, and filter <code>ip.src == 198.51.100.10 &amp;&amp; tcp.len &gt; 0</code>.","Look at the times. Many lines begin with 0.200. Then comes a pause until 0.300.","In the first group there are <strong>10</strong> lines. This is the normal start value."],learnHtml:"The other recording comes from a server far away. It has a large window from you, and still it does not send everything at once. It does not know the way, and begins with caution.",answer:{v:"10"},titleHtml:"Open <code>/srv/captures/faraway.pcap</code>. The server is 100 ms away. How many segments <strong>with data</strong> does it send in the first burst after your GET?",detailHtml:"After the burst comes a pause of 0.1 seconds. The first one of them carries only the HTTP header"},{id:"second",title:"And how many in the second burst?",type:"answer_submitted",prompt:"Number",accept:["20","twenty"],see:{t:"The congestion window",id:"s-the-congestion-window"},near:[{k:"ans",v:"30",html:"Is that both groups together? Count only those at 0.300."}],hints:["The lines whose time begins with 0.300.","If you do not want to count: the number before the group and the number after it are in the first column.","<strong>20</strong>, twice as many. The next group would have 40."],learnHtml:"Now the answers have come back: ten confirmed segments, nothing lost. So the server becomes braver. Count the next group.",answer:{v:"20"},titleHtml:"And how many in the second burst?"},{id:"algo",title:"`pc2` holds a connection to `files01`. `ss -ti` there shows its inner values. Which algorithm for congestion control stands at the beginning?",type:"answer_submitted",prompt:"Name",accept:["cubic"],see:{t:"Looking inside: ss -ti",id:"s-looking-inside-ss-ti"},near:[{k:"ans",v:"reno",html:"That is an older one. Which word stands at the beginning of the second line?"},{k:"ans",v:"wscale",html:"That is the second value. Take the first word of the line."}],hints:["The window is pc2. <code>-t</code> for TCP, <code>-i</code> for the information inside.","<code>ss -ti</code>. The second line begins with the name of the algorithm.","It is <strong>cubic</strong>, the standard on Linux."],learnHtml:"The congestion window is in no packet. Only the sender knows it, and <code>ss -i</code> lets you look inside. The backup of Lily keeps such a connection open.",answer:{v:"cubic"},titleHtml:"<code>pc2</code> holds a connection to <code>files01</code>. <code>ss -ti</code> there shows its inner values. Which algorithm for congestion control stands at the beginning?"},{id:"bdp",title:"A line has 100 Mbit/s, and an answer takes 0.1 seconds. How many **bytes** must be on the way at the same time to fill it?",detail:"100 000 000 bits, divided by 8, times 0.1",type:"answer_submitted",prompt:"Bytes",accept:["1250000","1 250 000","1,250,000","1.25 MB","1,25 MB"],see:{t:"Long lines need large windows",id:"s-long-lines-need-large-windows"},near:[{k:"ans",v:"12500000",html:"That is one second. The answer needs only 0.1 seconds."},{k:"ans",v:"10000000",html:"Those are bits. Divide by 8."}],hints:["First turn bits into bytes: divide by 8.","100,000,000 / 8 = 12,500,000 bytes in one second. In 0.1 seconds, it is a tenth of that.","<strong>1250000</strong> bytes. A window of 65535 bytes would fill only a twentieth of the pipe."],learnHtml:"A long line is like a long pipe: it must be full, or nothing comes out at the end. Calculate how much fits in.",answer:{v:"1250000"},titleHtml:"A line has 100 Mbit/s, and an answer takes 0.1 seconds. How many <strong>bytes</strong> must be on the way at the same time to fill it?",detailHtml:"100 000 000 bits, divided by 8, times 0.1"},{id:"far",title:"The chart of Lily: how long does `http://www.example/chart.bin` take?",detail:"`curl -s -o /dev/null -w '%{time_total}\\n' http://www.example/chart.bin`",type:"simulated_state",condition:"typed(/^curl .*(www\\.example|198\\.51\\.100\\.10)\\/chart\\.bin/)",see:{t:"Long lines need large windows",id:"s-long-lines-need-large-windows"},near:[],hints:["The command stands in the task.","<code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://www.example/chart.bin</code>","It takes about 5 seconds: that is 64 KB for each round trip, not more."],learnHtml:"Now measure what Lily complains about. The file has 3 million bytes. A line with 1000 Mbit/s could carry it in 0.03 seconds.",answer:{cmds:["curl -s -o /dev/null -w '%{time_total}\\n' http://www.example/chart.bin"]},titleHtml:"The chart of Lily: how long does <code>http://www.example/chart.bin</code> take?",detailHtml:"<code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://www.example/chart.bin</code>"},{id:"tune",title:"Somebody has limited the receive buffer of your computer. Find the setting `net.ipv4.tcp_rmem`, and give it the usual values back",detail:"`~/tuning.txt` tells the story",type:"simulated_state",condition:"ctlmin(pc1, net.ipv4.tcp_rmem, 4000000)",see:{t:"Long lines need large windows",id:"s-long-lines-need-large-windows"},near:[{k:"cmd",re:"^sysctl -w",fl:"",html:"Only root may change the kernel. Put <code>sudo</code> in front."},{k:"cmd",re:"^sudo sysctl (-w )?net\\.ipv4\\.tcp_rmem=4096",fl:"",html:"Without quotes, the shell cuts it at the spaces. Put the three numbers into quotes."}],hints:["<code>cat ~/tuning.txt</code>, and <code>sysctl net.ipv4.tcp_rmem</code> for the value of now.","With <code>sudo sysctl -w NAME=&quot;three numbers&quot;</code> you change it. The quotes are important, because of the spaces.","<code>sudo sysctl -w net.ipv4.tcp_rmem=&quot;4096 131072 6291456&quot;</code>"],learnHtml:"Read the note about the tuning. The third number is the largest buffer that Linux may use for one connection. Somebody has set it to 64 KB, &quot;to make it faster&quot;. For near servers nobody noticed.",answer:{cmds:["cat ~/tuning.txt",'sudo sysctl -w net.ipv4.tcp_rmem="4096 131072 6291456"']},titleHtml:"Somebody has limited the receive buffer of your computer. Find the setting <code>net.ipv4.tcp_rmem</code>, and give it the usual values back",detailHtml:"<code>~/tuning.txt</code> tells the story"},{id:"proof",title:"Load the chart again. Now it takes less than half the time",type:"simulated_state",condition:"ctlmin(pc1, net.ipv4.tcp_rmem, 4000000) && gotfast(pc1, 3000000, 2)",see:{t:"Long lines need large windows",id:"s-long-lines-need-large-windows"},near:[],hints:["The same command as before.","<code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://www.example/chart.bin</code>","About one second instead of five. In real life, also look into <code>/etc/sysctl.d/</code>, or the old value is back after the next start."],learnHtml:"Measure again with the same command. The first round trips are still slow, because slow start begins with ten segments again. But after that, nobody stops it at 64 KB.",answer:{cmds:["curl -s -o /dev/null -w '%{time_total}\\n' http://www.example/chart.bin"]},titleHtml:"Load the chart again. Now it takes less than half the time"}],flags:[],quiz:[{id:"q1",prompt:"Who decides about the size of the receive window?",options:["The provider, according to the contract","The receiver","The sender","The router with the slowest line"],correct:1,explanation:"It says in every segment how much free space it still has.",promptHtml:"Who decides about the size of the receive window?",optionsHtml:["The provider, according to the contract","The receiver","The sender","The router with the slowest line"],explHtml:"It says in every segment how much free space it still has."},{id:"q2",prompt:"What does slow start do?",options:["It waits some seconds before the first byte","It limits a connection to 10 Mbit/s","It sends the first segments with a lower priority, so that nobody else is disturbed","It begins with a few segments, and doubles as long as everything arrives"],correct:3,explanation:"Nobody knows at the beginning how much the way can carry. So TCP feels its way up quickly.",promptHtml:"What does slow start do?",optionsHtml:["It waits some seconds before the first byte","It limits a connection to 10 Mbit/s","It sends the first segments with a lower priority, so that nobody else is disturbed","It begins with a few segments, and doubles as long as everything arrives"],explHtml:"Nobody knows at the beginning how much the way can carry. So TCP feels its way up quickly."},{id:"q3",prompt:"A recording shows [TCP ZeroWindow] from the client again and again. Where is the brake?",options:["In the program on the client, which reads too slowly","In a firewall that has changed the sequence numbers","In the network","At the server, which sends too slowly"],correct:0,explanation:"The buffer of the client is full, because its program does not take the data.",promptHtml:"A recording shows [TCP ZeroWindow] from the client again and again. Where is the brake?",optionsHtml:["In the program on the client, which reads too slowly","In a firewall that has changed the sequence numbers","In the network","At the server, which sends too slowly"],explHtml:"The buffer of the client is full, because its program does not take the data."},{id:"q4",prompt:"What does TCP conclude from a lost packet?",options:["The cable must be replaced","Somebody is attacking","The way is overloaded, so send less","The receiver has gone away, so stop"],correct:2,explanation:"On cables, most losses come from full queues. On bad radio links this conclusion is wrong, and TCP becomes slow for no reason.",promptHtml:"What does TCP conclude from a lost packet?",optionsHtml:["The cable must be replaced","Somebody is attacking","The way is overloaded, so send less","The receiver has gone away, so stop"],explHtml:"On cables, most losses come from full queues. On bad radio links this conclusion is wrong, and TCP becomes slow for no reason."},{id:"q5",prompt:"Why do long distances need large windows?",options:["Because light gets tired","Until the first confirmation returns, a lot of data must be on the way","Because far servers have more memory","They do not. Only the bandwidth counts, which is written in the contract with the provider"],correct:1,explanation:"Bandwidth times round trip time is the amount that fits into the line. If the window is smaller, the line is empty most of the time.",promptHtml:"Why do long distances need large windows?",optionsHtml:["Because light gets tired","Until the first confirmation returns, a lot of data must be on the way","Because far servers have more memory","They do not. Only the bandwidth counts, which is written in the contract with the provider"],explHtml:"Bandwidth times round trip time is the amount that fits into the line. If the window is smaller, the line is empty most of the time."}],groups:[{title:"The window of the receiver",checks:["scale","calc"]},{title:"The slow logger",checks:["feed","zero","who","picture"]},{title:"The unknown way",checks:["burst","second","algo"]},{title:"The chart of Lily",checks:["bdp","far","tune","proof"]}],walk:`<ol>
<li>Packet Viewer, <code>eth0</code>. Then <code>curl -O http://files01/cargo.bin</code>, and open one of your [ACK] segments</li>
<li><code>echo $((502 * 128))</code></li>
<li><code>nc -N logger1 5000 &lt; cargo.bin</code></li>
<li>Filter <code>tcp.analysis.zero_window</code></li>
<li>The column Source</li>
<li>Statistics &gt; TCP Stream Graphs, button Window Scaling</li>
<li>File &gt; Open, <code>faraway.pcap</code>. Filter <code>ip.src == 198.51.100.10 &amp;&amp; tcp.len &gt; 0</code></li>
<li>The same list, the times around 0.3</li>
<li>Window pc2: <code>ss -ti</code></li>
<li><code>echo $((100000000 / 8 / 10))</code></li>
<li><code>curl -s -o /dev/null -w &#39;%{time_total}\\n&#39; http://www.example/chart.bin</code></li>
<li><code>sysctl net.ipv4.tcp_rmem</code>, then <code>sudo sysctl -w net.ipv4.tcp_rmem=&quot;4096 131072 6291456&quot;</code></li>
<li>The command from step 11 once more</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a receiver says &quot;slower, please&quot; with the window</li>
<li>What a zero window is, and who is to blame</li>
<li>How TCP feels its way to the right speed on an unknown line</li>
<li>Why long distances need large windows</li>
<li>To read the inner values of a connection with <code>ss -ti</code></li>
</ul>
<h2 id="s-two-brakes">Two brakes</h2>
<p>A sender would like to push out everything at once. Two things can go wrong. The <strong>receiver</strong> may be too slow. Or the <strong>network</strong> between them may be too narrow. TCP has a brake for each:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Flow control</th>
<th>Congestion control</th>
</tr>
</thead>
<tbody><tr>
<td>Protects</td>
<td>the receiver</td>
<td>the network</td>
</tr>
<tr>
<td>Limit</td>
<td>receive window (<strong>rwnd</strong>)</td>
<td>congestion window (<strong>cwnd</strong>)</td>
</tr>
<tr>
<td>Who decides</td>
<td>the receiver says it in every segment</td>
<td>the sender guesses it from ACKs and losses</td>
</tr>
<tr>
<td>Visible in packets</td>
<td>yes, field Window</td>
<td>no, only the sender knows it (<code>ss -ti</code>)</td>
</tr>
</tbody></table></div>
<p>The smaller one of the two counts. So much data may be <strong>on the way</strong>, sent but not confirmed yet. After that, the sender must wait for an ACK.</p>
<h2 id="s-the-receive-window">The receive window</h2>
<p>Arriving data goes into a buffer, and the program takes it out. In every segment, the receiver tells how much space is free: the field <strong>Window</strong>. If the program reads quickly, the number stays large. If it is slow, the number shrinks.</p>
<p>The field has 16 bits, so at most 65535 bytes. In 1981 that was a lot. Today it is not, so both sides agree on a factor in the handshake, the option <strong>window scale</strong>. The Packet Viewer calculates for you:</p>
<pre><code>Window: 502
[Calculated window size: 64256]
[Window size scaling factor: 128]        502 * 128 = 64256
</code></pre>
<p>If a recording begins in the middle of a connection, the handshake is missing, and nobody can know the factor. Then the numbers look much too small.</p>
<h3 id="s-zero-window">Zero window</h3>
<p>If the buffer is full, the receiver sends <strong>Win=0</strong>: stop. The sender waits. As soon as there is space again, the receiver sends a <strong>window update</strong>. If this update got lost, both would wait for ever. So the sender knocks from time to time with a tiny probe. The Packet Viewer calls it Keep-Alive.</p>
<p><code>[TCP ZeroWindow]</code> in a recording is a clear message: <strong>the network is fine</strong>. The program on the side that sends the zero is too slow. Look there: slow disk, overloaded processor, a program that hangs.</p>
<h2 id="s-the-congestion-window">The congestion window</h2>
<p>Nobody tells the sender how fast the way is. Between two computers there may be 20 cables of different speed, shared with thousands of others. So TCP tries it out:</p>
<ol>
<li><strong>Slow start.</strong> It begins with <strong>10</strong> segments (about 14 KB). For each confirmed segment it may send one more. So the amount doubles with every round trip: 10, 20, 40, 80...</li>
<li><strong>Loss.</strong> At some point a queue on the way is full, and a packet is dropped. For TCP this is the signal: too fast. It reduces the window, and remembers the level (<strong>ssthresh</strong>).</li>
<li><strong>Careful growth.</strong> From there it grows slowly, until the next loss. Then again.</li>
</ol>
<p>In a graph this looks like the teeth of a saw. If thousands of connections share a line, each one takes back when there is a loss, and all of them get a fair share. Nobody coordinates that. It is one of the most beautiful ideas of the internet.</p>
<p>The exact rules are called the congestion control <strong>algorithm</strong>. Linux and Windows normally use <strong>CUBIC</strong>. An older one is Reno. Google has developed BBR, which measures the speed and the delay instead of waiting for losses.</p>
<p>Two consequences for daily life:</p>
<ul>
<li><strong>Small files never reach full speed.</strong> A page of 30 KB is over before slow start has really begun. For such pages, the distance counts, not the bandwidth.</li>
<li><strong>Loss from a bad cable is misunderstood.</strong> TCP thinks that the network is overloaded, and brakes. You have seen this in the last lab.</li>
</ul>
<h2 id="s-long-lines-need-large-windows">Long lines need large windows</h2>
<p>Imagine the line as a water pipe. To keep the tap at the other end running, the whole pipe must be full. How much fits in? Bandwidth times round trip time, the <strong>bandwidth-delay product</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Round trip</th>
<th>On the way</th>
</tr>
</thead>
<tbody><tr>
<td>1000 Mbit/s in the office</td>
<td>0.0005 s</td>
<td>62,500 bytes</td>
</tr>
<tr>
<td>100 Mbit/s to another continent</td>
<td>0.1 s</td>
<td><strong>1,250,000 bytes</strong></td>
</tr>
<tr>
<td>1000 Mbit/s to another continent</td>
<td>0.1 s</td>
<td>12,500,000 bytes</td>
</tr>
</tbody></table></div>
<p>Now the other way round. If the window is only 64 KB, and each answer needs 0.1 seconds, then at most ten windows per second fit: 640 KB per second, about <strong>5 Mbit/s</strong>. No matter how fast the line is. Whoever pays for a faster line then gets nothing for it.</p>
<p>Modern systems make the window larger by themselves while data comes in (<strong>autotuning</strong>). On Linux, the limit is the third number of <code>net.ipv4.tcp_rmem</code>: minimum, default, maximum. A usual maximum is 6 MB. Old advice from the internet often sets it too low. If you find such settings, ask why they are there. In most cases, the defaults are better.</p>
<h2 id="s-looking-inside-ss-ti">Looking inside: ss -ti</h2>
<pre><code>$ ss -ti
ESTAB 0 0 10.20.4.22:46751 10.20.4.17:7001
     cubic wscale:7,7 rto:204 rtt:4.2/2.1 mss:1460 cwnd:11 ssthresh:7 bytes_sent:29 retrans:0/3 ...
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Value</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>cubic</td>
<td>The algorithm</td>
</tr>
<tr>
<td>wscale:7,7</td>
<td>Window scale: 2 to the power of 7 = 128, both sides</td>
</tr>
<tr>
<td>rto</td>
<td>Timer for repetitions, in milliseconds</td>
</tr>
<tr>
<td>rtt</td>
<td>Average round trip time and its variation, in milliseconds</td>
</tr>
<tr>
<td>cwnd</td>
<td>Congestion window, in segments</td>
</tr>
<tr>
<td>ssthresh</td>
<td>The level from which it grows carefully. Only there after a loss</td>
</tr>
<tr>
<td>retrans:0/3</td>
<td>0 repetitions at the moment, 3 in total</td>
</tr>
</tbody></table></div>
<p>cwnd times mss divided by rtt is the speed that is possible at the moment.</p>
<h2 id="s-which-brake-is-it">Which brake is it?</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>What you see</th>
<th>The brake</th>
</tr>
</thead>
<tbody><tr>
<td>Zero windows</td>
<td>The program at the receiver</td>
</tr>
<tr>
<td>Retransmissions, small cwnd</td>
<td>The network: losses or overload</td>
</tr>
<tr>
<td>Neither, but pauses in the rhythm of the round trip</td>
<td>Window too small for the distance</td>
</tr>
<tr>
<td>None of it</td>
<td>The server delivers slowly, or the line is full</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc5681" target="_blank" rel="noopener noreferrer">RFC 5681: TCP congestion control</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9438" target="_blank" rel="noopener noreferrer">RFC 9438: CUBIC for fast and long-distance networks</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/tcp.7.html" target="_blank" rel="noopener noreferrer">tcp(7), Linux manual page: tcp_rmem and all other settings</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"09-listening",title:"Who may knock? Listening services",summary:"A service that listens on 0.0.0.0 talks to everybody, one on 127.0.0.1 only to its own computer. Look through a database server, and give every service only the audience that it needs.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["services","listen","bind","ss","hardening","attack surface"],objectives:["Read which address a service listens on","Compare the view from inside and from outside","Change the listen address of Redis and PostgreSQL","Find the owner of an unknown port"],standards:{mitre_attack:["T1190","T1046"],nist:["SP 800-123","SP 800-53 CM-7"],cis:["Control 4"],cwe:["CWE-1327","CWE-306"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","db01","web01","pc2","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Before Monday",body:"Martin: db01 has been set up in a hurry. Next week an auditor comes. Can you check who can talk to which service there? web01 needs the database, the monitoring needs port 9100. Nobody else needs anything.",icon:"report"},net:{me:"pc1",title:"A database server with two network cards",about:"db01 stands in the office network and in the server network.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",info:"Your computer",hosts:{db01:"10.20.4.30",pc2:"10.20.4.22"}},pc2:{type:"pc",at:[90,310],os:"windows",user:"lily",ip:"10.20.4.22/24",info:"The computer of Lily, with Windows",hosts:{db01:"10.20.4.30"},services:{"5357":{name:"System",pid:4},"49664":{name:"lsass.exe",pid:716},rdp:{name:"svchost.exe",pid:1132},smb:{name:"System",pid:4}}},sw1:{type:"switch",at:[240,200],label:"office"},db01:{type:"server",at:[400,200],ifs:{eth0:{ip:"10.20.4.30/24"},eth1:{ip:"10.20.5.30/24"}},info:"The database server. eth0 is in the office, eth1 in the server network",services:{"3000":{http:!0,body:`cargo-dashboard, development mode. DEBUG=true
`,name:"node"},"5432":{name:"postgres"},"6379":{reply:`+PONG\r
`,name:"redis-server"},"8712":{name:"harbour-sync",banner:`harbour-sync 2.1 ready\r
`},"9100":{name:"node_exporter"},ssh:!0},linux:{world:{admin:!0},stopped:["nginx"],users:{tyler:{uid:1040,gecos:"Tyler, ShipSync",groups:[]}},procs:[{pid:3917,user:"tyler",cmd:"node server.js --dev",name:"node",mem:2.1,cpu:.3,listen:{port:3e3}}],files:[{path:"/etc/redis/redis.conf",owner:"root",age:40,content:`# Redis, fast data store

# On which addresses does it listen?
# The usual value is: bind 127.0.0.1 -::1
bind 0.0.0.0
port 6379

# protected-mode refuses strangers if there is no password
protected-mode no
`},{path:"/etc/postgresql/16/main/postgresql.conf",owner:"root",age:40,content:`# PostgreSQL 16

# CONNECTIONS AND AUTHENTICATION
# a list of addresses, separated by commas. '*' means all, 'localhost' is the usual value
listen_addresses = '*'
port = 5432
max_connections = 100
`},{path:"/etc/systemd/system/redis-server.service",owner:"root",age:40,content:`[Unit]
Description=Advanced key-value store
After=network.target

[Service]
ExecStart=/usr/bin/redis-server /etc/redis/redis.conf
Restart=always

[Install]
WantedBy=multi-user.target
`},{path:"/etc/systemd/system/postgresql.service",owner:"root",age:40,content:`[Unit]
Description=PostgreSQL RDBMS
After=network.target

[Service]
ExecStart=/usr/lib/postgresql/16/bin/postgres -D /var/lib/postgresql/16/main
Restart=on-failure

[Install]
WantedBy=multi-user.target
`},{path:"/etc/systemd/system/node_exporter.service",owner:"root",age:40,content:`[Unit]
Description=Metrics for the monitoring

[Service]
ExecStart=/usr/local/bin/node_exporter

[Install]
WantedBy=multi-user.target
`},{path:"/usr/bin/redis-server",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"},{path:"/usr/lib/postgresql/16/bin/postgres",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"},{path:"/usr/local/bin/node_exporter",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"}],services:[{unit:"redis-server",state:"active",since:"20d",enabled:!0,id:"redis-server",name:"redis-server",ports:[{port:6379}],listen:{file:"/etc/redis/redis.conf",addr:"^bind +(.+)$",port:"^port +(\\d+)",def:"127.0.0.1"}},{unit:"postgresql",state:"active",since:"20d",enabled:!0,id:"postgres",name:"postgres",ports:[{port:5432}],listen:{file:"/etc/postgresql/16/main/postgresql.conf",addr:"^listen_addresses *= *'([^']*)'",port:"^port *= *(\\d+)",def:"localhost"}},{unit:"node_exporter",state:"active",since:"20d",enabled:!0,id:"node_exporter",name:"node_exporter",ports:[{port:9100}]}]}},sw5:{type:"switch",at:[560,200],label:"servers"},web01:{type:"server",at:[660,330],ip:"10.20.5.20/24",info:"The web server. It needs the database",hosts:{db01:"10.20.5.30"},services:{http:{body:`Harbourline intranet
`},ssh:!0},visits:[{to:"10.20.5.30",port:5432,every:45,burst:2,hold:200,name:"nginx"}]}},cables:["pc1 sw1","pc2 sw1","sw1:8 db01:eth0","db01:eth1 sw5:1","web01 sw5"],notes:[{at:[25,25],w:300,h:350,text:"Office 10.20.4.0/24",tone:0},{at:[480,130],w:260,h:260,text:"Servers 10.20.5.0/24",tone:1}]}},checks:[{id:"count",title:"Go to the window `db01`. How many TCP sockets are listening there?",detail:"`ss -tln`",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"Port and address",id:"s-port-and-address"},near:[{k:"ans",v:"7",html:"The first line is only the headline."},{k:"cmd",re:"^ss -t(n|a|an|na)?$",fl:"",html:"Add the l, for listening: <code>ss -tln</code>"}],hints:["Open the window db01. <code>ss</code> shows sockets, <code>-l</code> only those that listen.","<code>ss -tln</code>: TCP, listening, numbers.","Count the lines with LISTEN: there are <strong>6</strong>"],learnHtml:"Before you change anything, make a list. The server itself knows best which programs are waiting for visitors.",answer:{v:"6"},titleHtml:"Go to the window <code>db01</code>. How many TCP sockets are listening there?",detailHtml:"<code>ss -tln</code>"},{id:"inside",title:"Only one of them is not for the network. Which port listens on `127.0.0.1`?",type:"answer_submitted",prompt:"Port",accept:["8712"],see:{t:"Port and address",id:"s-port-and-address"},near:[],hints:["Look for the line that does not begin with 0.0.0.0.","127.0.0.1 is the computer itself.","<code>127.0.0.1:8712</code>, so the port is <strong>8712</strong>"],learnHtml:"The column Local Address shows how open a door is. <code>0.0.0.0</code> takes visitors from everywhere. One service here is more careful.",answer:{v:"8712"},titleHtml:"Only one of them is not for the network. Which port listens on <code>127.0.0.1</code>?"},{id:"both",title:"Prove it: knock at this port from your computer (`nc -zv db01 8712`), and on `db01` itself at `localhost`",type:"simulated_state",condition:"tried(/^nc .*(db01|10\\.20\\.4\\.30) 8712/) && typed(/^nc .*(localhost|127\\.0\\.0\\.1) 8712/)",see:{t:"Port and address",id:"s-port-and-address"},near:[{k:"if",cond:"tried(/^nc .*(db01|10\\.20\\.4\\.30) 8712/) && !typed(/^nc .*(localhost|127\\.0\\.0\\.1) 8712/)",html:"Refused, although the program is running. Now ask on db01 itself: <code>nc -zv localhost 8712</code>"}],hints:["In your own terminal: <code>nc -zv db01 8712</code>","In the window db01, the same with <code>localhost</code> in place of the name.","<code>nc -zv localhost 8712</code> in the window db01"],learnHtml:"Try what that means. The same port, asked from two places. From outside, the system behaves as if nobody was there.",answer:{cmds:["nc -zv db01 8712","[db01] nc -zv localhost 8712"]},titleHtml:"Prove it: knock at this port from your computer (<code>nc -zv db01 8712</code>), and on <code>db01</code> itself at <code>localhost</code>"},{id:"ping",title:"Port 6379 is Redis, a data store. Ask it from your computer: `echo PING | nc -N db01 6379`. What does it answer to a complete stranger?",type:"answer_submitted",prompt:"Answer",accept:["+PONG","PONG"],see:{t:"The attack surface",id:"s-the-attack-surface"},near:[{k:"cmd",re:"^ping ",fl:"",html:"That is another ping. Send the word as text: <code>echo PING | nc -N db01 6379</code>"}],hints:["Send the word PING to port 6379, from your computer.","<code>echo PING | nc -N db01 6379</code>","It answers <strong>+PONG</strong>. No password, no question who you are."],learnHtml:"Redis keeps data for other programs: sessions, passwords for a moment, orders. In its normal state it has no password, because it talks only to its own computer. Here it talks to everybody.",answer:{v:"+PONG"},titleHtml:"Port 6379 is Redis, a data store. Ask it from your computer: <code>echo PING | nc -N db01 6379</code>. What does it answer to a complete stranger?"},{id:"redis",title:"Only programs on `db01` need Redis. Let it listen on `127.0.0.1` only",detail:"`/etc/redis/redis.conf`, then restart `redis-server`",type:"simulated_state",condition:"listen(db01, 6379, 127.0.0.1) && !listen(db01, 6379, *) && !listen(db01, 6379, 10.20.4.30)",see:{t:"Change the address",id:"s-change-the-address"},near:[{k:"if",cond:"fileLike(db01:/etc/redis/redis.conf, /^bind +127\\.0\\.0\\.1/m) && listen(db01, 6379, *)",html:"The file is right, but the program still has its old socket. <code>sudo systemctl restart redis-server</code>"},{k:"if",cond:"nolisten(db01, 6379)",html:"Now nobody listens there at all. Does the service run? <code>systemctl status redis-server</code>"}],hints:["The line begins with <code>bind</code> in <code>/etc/redis/redis.conf</code>. Change it with <code>sudo nano</code>. The password is <code>shellschool</code>.","It should say <code>bind 127.0.0.1 -::1</code>. Then restart the service.","<code>sudo systemctl restart redis-server</code>, and check with <code>ss -tln</code>"],learnHtml:"Only programs on db01 use it, so nobody else needs to see it. The comment in the file even says what the usual value is.",answer:{cmds:["[db01] sudo sed -i 's/^bind .*/bind 127.0.0.1 -::1/' /etc/redis/redis.conf","[db01] sudo systemctl restart redis-server"]},titleHtml:"Only programs on <code>db01</code> need Redis. Let it listen on <code>127.0.0.1</code> only",detailHtml:"<code>/etc/redis/redis.conf</code>, then restart <code>redis-server</code>"},{id:"used",title:"The database is needed by `web01`. Look at the open connections of `db01`: which address **of db01** does web01 use for port 5432?",detail:"`ss -tn`",type:"answer_submitted",prompt:"IP address",accept:["10.20.5.30"],see:{t:"Port and address",id:"s-port-and-address"},near:[{k:"ans",v:"10.20.5.20",html:"That is web01 itself, on the right. Which address of db01 does it use?"},{k:"ans",v:"10.20.4.30",html:"That is the card in the office. Look at the column Local Address of the lines with 5432."},{k:"cmd",re:"^ss -\\w*l",fl:"",html:"With <code>-l</code> you see only waiting sockets. Without it, you see who is connected."}],hints:["<code>ss -tn</code> shows open connections. Look for port 5432.","Local is the side of db01, Peer is web01.","Under Local Address stands <code>10.20.5.30:5432</code>. The address is <strong>10.20.5.30</strong>"],learnHtml:"PostgreSQL is needed by another computer, so localhost alone is not enough. But db01 has two network cards. Find out on which of them the web server comes in.",answer:{v:"10.20.5.30"},titleHtml:"The database is needed by <code>web01</code>. Look at the open connections of <code>db01</code>: which address <strong>of db01</strong> does web01 use for port 5432?",detailHtml:"<code>ss -tn</code>"},{id:"postgres",title:"Let PostgreSQL listen on this address and on `localhost`, but not in the office",detail:"`/etc/postgresql/16/main/postgresql.conf`, then restart `postgresql`",type:"simulated_state",condition:"listen(db01, 5432, 10.20.5.30) && listen(db01, 5432, 127.0.0.1) && reach(web01, 10.20.5.30, 5432) && noreach(pc1, 10.20.4.30, 5432)",see:{t:"Change the address",id:"s-change-the-address"},near:[{k:"if",cond:"listen(db01, 5432, 127.0.0.1) && !listen(db01, 5432, 10.20.5.30)",html:"Now it is so safe that web01 cannot work any more. Add the address 10.20.5.30, too."},{k:"if",cond:"fileLike(db01:/etc/postgresql/16/main/postgresql.conf, /^listen_addresses.*10\\.20\\.5\\.30/m) && listen(db01, 5432, *)",html:"The file is right. Restart the service: <code>sudo systemctl restart postgresql</code>"},{k:"if",cond:"listen(db01, 5432, 10.20.4.30)",html:"The office can still see it. Take away 10.20.4.30."}],hints:["The setting is <code>listen_addresses</code> in <code>/etc/postgresql/16/main/postgresql.conf</code>. It takes a list with commas, in single quotes.","<code>listen_addresses = &#39;localhost,10.20.5.30&#39;</code>","Then <code>sudo systemctl restart postgresql</code>, and check with <code>ss -tln</code>"],learnHtml:"Give the database exactly two addresses: the one that web01 uses, and localhost for the backup on the computer itself. The office does not need it.",answer:{cmds:[`[db01] sudo sed -i "s/^listen_addresses.*/listen_addresses = 'localhost,10.20.5.30'/" /etc/postgresql/16/main/postgresql.conf`,"[db01] sudo systemctl restart postgresql"]},titleHtml:"Let PostgreSQL listen on this address and on <code>localhost</code>, but not in the office",detailHtml:"<code>/etc/postgresql/16/main/postgresql.conf</code>, then restart <code>postgresql</code>"},{id:"owner",title:"Nobody has ever heard of port 3000. Which **user** has started the program behind it?",detail:"First the PID with `sudo ss -tlnp`, then `ps`",type:"answer_submitted",prompt:"User name",accept:["tyler"],see:{t:"From the port to the culprit",id:"s-from-the-port-to-the-culprit"},near:[{k:"ans",v:"node",html:"That is the program. Who has started it?"},{k:"ans",v:"root",html:"Look at the line with the PID of port 3000. <code>ps -o user,pid,cmd -p 3917</code>"}],hints:["<code>sudo ss -tlnp</code> shows program and PID. With the PID you can ask <code>ps</code>.","The PID is 3917. <code>ps -o user,pid,cmd -p 3917</code>","It runs with the name <strong>tyler</strong>, and the command says <code>--dev</code>: a test."],learnHtml:"On nobody&#39;s list, but open for everybody. The port leads you to the program, and the program to a person.",answer:{v:"tyler"},titleHtml:"Nobody has ever heard of port 3000. Which <strong>user</strong> has started the program behind it?",detailHtml:"First the PID with <code>sudo ss -tlnp</code>, then <code>ps</code>"},{id:"stop",title:"Tyler has forgotten it, he says. End the program",type:"simulated_state",condition:"nolisten(db01, 3000)",see:{t:"From the port to the culprit",id:"s-from-the-port-to-the-culprit"},near:[{k:"cmd",re:"^kill 3917",fl:"",html:"The program belongs to Tyler. Only root may end it: <code>sudo kill 3917</code>"},{k:"cmd",re:"^sudo systemctl stop",fl:"",html:"It is no service of systemd. Somebody has started it by hand. Use <code>sudo kill 3917</code>."}],hints:["<code>kill</code> with the PID. The program belongs to somebody else, so you need root.","<code>sudo kill 3917</code>","Check with <code>ss -tln</code> that port 3000 is gone."],learnHtml:"Tyler says that it can go. It was started by hand and belongs to no service, so ending the process is enough. It will not come back.",answer:{cmds:["[db01] sudo kill 3917"]},titleHtml:"Tyler has forgotten it, he says. End the program"},{id:"windows",title:"The auditor also asks about Windows. On `pc2`, which **PID** holds port 3389?",detail:"`netstat -ano`",type:"answer_submitted",prompt:"Number",accept:["1132"],see:{t:"Windows",id:"s-windows"},near:[{k:"ans",v:"4",html:"That is the system itself, for example for port 445. Look at the line with 3389."},{k:"cmd",re:"^ss\\b",fl:"",html:"On Windows there is no ss. Take <code>netstat -ano</code>."}],hints:["The window is pc2. The command is in the task.","<code>netstat -ano</code>. The PID is in the last column.","In the line with <code>0.0.0.0:3389</code> stands <strong>1132</strong>"],learnHtml:"On Windows it is the same question with another command. The letters mean: all, numbers, owner.",answer:{v:"1132"},titleHtml:"The auditor also asks about Windows. On <code>pc2</code>, which <strong>PID</strong> holds port 3389?",detailHtml:"<code>netstat -ano</code>"},{id:"outside",title:"The last word has the view from outside. Test the ports 22, 3000, 5432, 6379, 8712 and 9100 of `db01` from your computer. How many are open?",detail:"`for p in 22 3000 5432 6379 8712 9100; do nc -zv db01 $p; done`",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Inside and outside",id:"s-inside-and-outside"},near:[{k:"ans",v:"6",html:"So it was in the beginning, more or less. Count the lines with <code>succeeded!</code>."}],hints:["A loop saves you some typing. It is in the task.","<code>for p in 22 3000 5432 6379 8712 9100; do nc -zv db01 $p; done</code>","22 for the administrators and 9100 for the monitoring: <strong>2</strong>"],learnHtml:"You have changed files and looked with ss. Now comes the only test that counts for the auditor: what can a computer in the office really reach?",answer:{v:"2"},titleHtml:"The last word has the view from outside. Test the ports 22, 3000, 5432, 6379, 8712 and 9100 of <code>db01</code> from your computer. How many are open?",detailHtml:"<code>for p in 22 3000 5432 6379 8712 9100; do nc -zv db01 $p; done</code>"}],flags:[],quiz:[{id:"q1",prompt:"ss shows LISTEN 0.0.0.0:3306. Who can connect?",options:["Nobody. 0.0.0.0 is no real address, so the service is switched off","Everybody who can reach any address of this computer","Only computers whose address begins with 0","Only programs on this computer"],correct:1,explanation:"0.0.0.0 stands for all addresses that this computer has. A firewall may still stand in front of it.",promptHtml:"ss shows LISTEN 0.0.0.0:3306. Who can connect?",optionsHtml:["Nobody. 0.0.0.0 is no real address, so the service is switched off","Everybody who can reach any address of this computer","Only computers whose address begins with 0","Only programs on this computer"],explHtml:"0.0.0.0 stands for all addresses that this computer has. A firewall may still stand in front of it."},{id:"q2",prompt:'A service listens on 127.0.0.1:8080. A colleague gets "Connection refused" from his computer. Why?',options:["His browser is too old for a service on a port above 1024","127.0.0.1 can be reached only from the computer itself","His network cable is broken","The service has crashed"],correct:1,explanation:"For the network, nobody is listening. So the system refuses.",promptHtml:"A service listens on 127.0.0.1:8080. A colleague gets &quot;Connection refused&quot; from his computer. Why?",optionsHtml:["His browser is too old for a service on a port above 1024","127.0.0.1 can be reached only from the computer itself","His network cable is broken","The service has crashed"],explHtml:"For the network, nobody is listening. So the system refuses."},{id:"q3",prompt:"Which is the best place for a database that only the web server on another computer needs?",options:["127.0.0.1","0.0.0.0, and a long password","The address in the server network, and a rule in the firewall","A higher port number, so that nobody finds it by accident"],correct:2,explanation:"On 127.0.0.1 the web server could not reach it. A password alone still shows the door to everybody.",promptHtml:"Which is the best place for a database that only the web server on another computer needs?",optionsHtml:["127.0.0.1","0.0.0.0, and a long password","The address in the server network, and a rule in the firewall","A higher port number, so that nobody finds it by accident"],explHtml:"On 127.0.0.1 the web server could not reach it. A password alone still shows the door to everybody."},{id:"q4",prompt:"You changed the bind address in a configuration file, but ss still shows the old one. What is missing?",options:["The firewall must be switched off","A new network cable","Up to 24 hours, until the change has reached all servers and all computers","The program must be restarted, because it opens its socket when it starts"],correct:3,explanation:"Most programs read the setting only at the start. Always check with ss afterwards.",promptHtml:"You changed the bind address in a configuration file, but ss still shows the old one. What is missing?",optionsHtml:["The firewall must be switched off","A new network cable","Up to 24 hours, until the change has reached all servers and all computers","The program must be restarted, because it opens its socket when it starts"],explHtml:"Most programs read the setting only at the start. Always check with ss afterwards."},{id:"q5",prompt:"Why test from outside, if ss shows everything?",options:["It is faster","To see the passwords","Firewalls and routers on the way decide, too. Only a real attempt shows what others can reach","Because ss shows only the state at the last start of the computer, and it can be months old by now"],correct:2,explanation:"ss shows the intention, a test from outside shows the result.",promptHtml:"Why test from outside, if ss shows everything?",optionsHtml:["It is faster","To see the passwords","Firewalls and routers on the way decide, too. Only a real attempt shows what others can reach","Because ss shows only the state at the last start of the computer, and it can be months old by now"],explHtml:"ss shows the intention, a test from outside shows the result."}],groups:[{title:"Look from inside",checks:["count","inside","both"]},{title:"The store without a lock",checks:["ping","redis"]},{title:"The database",checks:["used","postgres"]},{title:"The unknown program",checks:["owner","stop"]},{title:"The auditor",checks:["windows","outside"]}],walk:`<ol>
<li>Window db01: <code>ss -tln</code>, count the lines with LISTEN</li>
<li>The line with 127.0.0.1</li>
<li><code>nc -zv db01 8712</code> in your terminal, <code>nc -zv localhost 8712</code> in the window db01</li>
<li><code>echo PING | nc -N db01 6379</code></li>
<li>db01: <code>sudo nano /etc/redis/redis.conf</code>, then <code>sudo systemctl restart redis-server</code></li>
<li>db01: <code>ss -tn</code></li>
<li>db01: <code>sudo nano /etc/postgresql/16/main/postgresql.conf</code>, then <code>sudo systemctl restart postgresql</code></li>
<li>db01: <code>sudo ss -tlnp</code>, then <code>ps -o user,pid,cmd -p 3917</code></li>
<li>db01: <code>sudo kill 3917</code></li>
<li>Window pc2: <code>netstat -ano</code></li>
<li><code>for p in 22 3000 5432 6379 8712 9100; do nc -zv db01 $p; done</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What it means that a service listens &quot;on an address&quot;</li>
<li>The difference between 0.0.0.0, 127.0.0.1 and a normal address</li>
<li>To find the program and the person behind an open port</li>
<li>To change the listen address of two well-known programs</li>
<li>Why you look from inside <strong>and</strong> from outside</li>
</ul>
<h2 id="s-port-and-address">Port and address</h2>
<p>When a program begins to listen, it tells the operating system two things: the port, and the <strong>address</strong> on which it wants to be reached. This step is called <strong>bind</strong>. Many people think only of the port. But the address decides who can talk to the service at all.</p>
<p>A server often has several addresses: one for each network card, and always 127.0.0.1. <code>ss -tln</code> shows what each program has chosen:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Local Address:Port</th>
<th>Listens for</th>
<th>Who can connect</th>
</tr>
</thead>
<tbody><tr>
<td><code>0.0.0.0:5432</code></td>
<td>all addresses of this computer</td>
<td>everybody who can reach one of them</td>
</tr>
<tr>
<td><code>127.0.0.1:5432</code></td>
<td>only the computer itself</td>
<td>only programs on this computer</td>
</tr>
<tr>
<td><code>10.20.5.30:5432</code></td>
<td>only this one address</td>
<td>everybody in, or with a way to, this network</td>
</tr>
<tr>
<td><code>*:80</code> or <code>[::]:80</code></td>
<td>all, IPv6 and mostly IPv4, too</td>
<td>everybody</td>
</tr>
</tbody></table></div>
<p><strong>127.0.0.1</strong>, also called <strong>localhost</strong> or loopback, never leaves the computer. A packet to this address touches no cable. If somebody knocks from outside, the system behaves as if nobody was there, and sends RST: <code>Connection refused</code>.</p>
<p><strong>0.0.0.0</strong> is not a real address here. It means: take everything. It is the setting with which most trouble begins, because it is so convenient. &quot;It works now&quot; often means: it works for the whole world.</p>
<h2 id="s-the-attack-surface">The attack surface</h2>
<p>Everything that can be reached from outside is the <strong>attack surface</strong>. Each open service is a program that takes input from strangers. It can have a bug, a weak password, or no password at all. Some of the largest data leaks needed no hacking: databases without a password listened on 0.0.0.0, and search engines for open ports had found them within hours.</p>
<p>So the first question for each service is not &quot;is it secure?&quot;, but &quot;<strong>who needs it?</strong>&quot;</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Who needs it</th>
<th>Where it should listen</th>
</tr>
</thead>
<tbody><tr>
<td>Nobody</td>
<td>Switch it off, and remove it</td>
</tr>
<tr>
<td>Only programs on the same computer</td>
<td>127.0.0.1</td>
</tr>
<tr>
<td>Certain computers in one network</td>
<td>The address in this network, plus a firewall rule</td>
</tr>
<tr>
<td>Everybody</td>
<td>0.0.0.0, updated, logged, and watched</td>
</tr>
</tbody></table></div>
<p>This is the principle of least privilege, on the level of the network. It works even if somebody makes a mistake in the firewall later. Two walls are better than one.</p>
<h2 id="s-from-the-port-to-the-culprit">From the port to the culprit</h2>
<p>You find a port that nobody can explain. Go step by step:</p>
<pre><code>$ sudo ss -tlnp                              which program, which PID?
LISTEN 0 128 0.0.0.0:3000 0.0.0.0:* users:((&quot;node&quot;,pid=3917,fd=21))
$ ps -o user,pid,lstart,cmd -p 3917          who has started it, when, and how?
</code></pre>
<p>There are two kinds:</p>
<ul>
<li><strong>It belongs to a service of the system.</strong> Then stop it with <code>sudo systemctl disable --now NAME</code>. If you only kill it, systemd starts it again.</li>
<li><strong>Somebody has started it by hand</strong>, like a developer who wanted to try something. Talk to the person, then end it with <code>kill PID</code>.</li>
</ul>
<p>If you know neither the program nor the person, do not kill it at once. It may be the trace of a break-in. Write down the PID, the path and the open connections first.</p>
<p><code>sudo lsof -i :3000</code> gives the same answer in another form. <code>sudo ss -ulnp</code> does it for UDP.</p>
<h2 id="s-change-the-address">Change the address</h2>
<p>Every program has its own setting for this. Some examples:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Program</th>
<th>File</th>
<th>Setting</th>
</tr>
</thead>
<tbody><tr>
<td>Redis</td>
<td><code>/etc/redis/redis.conf</code></td>
<td><code>bind 127.0.0.1 -::1</code></td>
</tr>
<tr>
<td>PostgreSQL</td>
<td><code>/etc/postgresql/16/main/postgresql.conf</code></td>
<td><code>listen_addresses = &#39;localhost,10.20.5.30&#39;</code></td>
</tr>
<tr>
<td>MySQL, MariaDB</td>
<td><code>/etc/mysql/...</code></td>
<td><code>bind-address = 127.0.0.1</code></td>
</tr>
<tr>
<td>nginx</td>
<td><code>/etc/nginx/sites-enabled/...</code></td>
<td><code>listen 127.0.0.1:8080;</code></td>
</tr>
<tr>
<td>OpenSSH</td>
<td><code>/etc/ssh/sshd_config</code></td>
<td><code>ListenAddress 10.20.5.30</code></td>
</tr>
</tbody></table></div>
<p><code>-::1</code> in the file of Redis is the localhost of IPv6. The minus means: if there is no IPv6, go on without it.</p>
<p>The work has always the same four steps: <strong>change</strong> the file, <strong>restart</strong> the service, <strong>check</strong> with <code>ss -tln</code>, and <strong>test</strong> that those who need it can still connect. Most programs open their socket only when they start. Until the restart, nothing changes.</p>
<p>Redis has no password in its usual state. That is why its usual address is 127.0.0.1, and why <code>protected-mode</code> refuses strangers. Here, somebody has switched off both.</p>
<h2 id="s-windows">Windows</h2>
<p>On Windows the question is the same, and the command is <code>netstat -ano</code>. The last column is the PID. In the Task Manager, tab Details, you find the program for it. PowerShell can do both at once:</p>
<pre><code>Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess
</code></pre>
<p>A normal Windows computer has several open ports: 135 and 445 for file sharing and administration, some high ones above 49664 for services of the system, and 3389 if the remote desktop is switched on.</p>
<h2 id="s-inside-and-outside">Inside and outside</h2>
<p><code>ss</code> shows what the computer <strong>wants</strong> to offer. A test from another computer shows what <strong>arrives</strong>. There may be a firewall between them, or a service that is visible in one network and not in another. If the two views differ, find out why. Test from every network that matters: from the office, from the server network, from the internet.</p>
<pre><code>$ for p in 22 80 5432 6379; do nc -zv db01 $p; done
</code></pre>
<p>For a complete test there is the port scanner nmap. It comes in two labs.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man7/ip.7.html" target="_blank" rel="noopener noreferrer">ip(7), Linux manual page: special addresses</a></li>
<li><a href="https://redis.io/docs/latest/operate/oss_and_stack/management/security/" target="_blank" rel="noopener noreferrer">Redis security</a></li>
<li><a href="https://www.postgresql.org/docs/16/runtime-config-connection.html" target="_blank" rel="noopener noreferrer">PostgreSQL: connections and authentication</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"10-netcat",title:"nc, the bare connection",summary:"No menus, no protocol, only a line between two programs. Read what servers say about themselves, chat, move a file, send a mail by hand, and test a firewall with a listener of your own.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["netcat","nc","banner","listener","smtp","firewall test"],objectives:["Use nc as client and as listener","Read banners and judge what they give away","Speak a text protocol by hand","Test a firewall rule before the service exists","Recognise an unwanted listener"],standards:{mitre_attack:["T1046","T1095","T1105"],nist:["SP 800-115"],cis:["Control 4","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","pc2","web01","yard1","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"A morning of small things",body:"Mary: could you help with five things? The mail server, a file from Paige, the new firewall rule for the yard, an old gate computer. And the monitoring says that web01 has a port open that is on nobody's list.",icon:"report"},net:{me:"pc1",title:"Office, yard, and a firewall between them",about:"Every task of this lab can be done with one program, nc.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[90,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{pc2:"10.20.4.22",web01:"10.20.4.20",mail01:"10.20.4.25",gate01:"10.20.4.31",yard1:"10.20.7.50"}},pc2:{type:"pc",at:[90,200],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{pc1:"10.20.4.21",web01:"10.20.4.20",mail01:"10.20.4.25"},linux:{files:[{path:"/home/learner/berths.csv",content:`week;pier;ship
47;4;Ardent Tern
48;2;Kestrel
49;4;Blue Heron
50;1;Gannet
`,age:1}]}},web01:{type:"server",at:[90,320],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server",services:{"4444":{name:"nc"},http:{body:`Harbourline intranet
`},ssh:!0},linux:{world:{admin:!0},procs:[{pid:6120,user:"www-data",cmd:"nc -lk 4444",name:"nc",mem:.1,cpu:0,listen:{port:4444}}]}},mail01:{type:"server",at:[270,390],ip:"10.20.4.25/24",gw:"10.20.4.1",info:"The mail server",services:{ssh:!0,smtp:{banner:`220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)\r
`,dialog:{"^EHLO +\\S":`250-mail01.harbourline.lab\r
250-PIPELINING\r
250-SIZE 10240000\r
250-STARTTLS\r
250 8BITMIME\r
`,"^HELO +\\S":`250 mail01.harbourline.lab\r
`,"^(EHLO|HELO)":`501 Syntax: EHLO hostname\r
`,"^MAIL FROM: *<\\S+@\\S+>":`250 2.1.0 Ok\r
`,"^RCPT TO: *<\\S+@harbourline\\.lab>":`250 2.1.5 Ok\r
`,"^RCPT TO: *<":`554 5.7.1 Relay access denied\r
`,"^(MAIL|RCPT)":`501 5.5.4 Syntax: MAIL FROM:<address> or RCPT TO:<address>\r
`,"^DATA$":`354 End data with <CR><LF>.<CR><LF>\r
`,"^\\.$":`250 2.0.0 Ok: queued as 7C1A52E0F4\r
`,"^NOOP":`250 2.0.0 Ok\r
`,"^RSET":`250 2.0.0 Ok\r
`,"^VRFY":`502 5.5.1 VRFY command is disabled\r
`,"^QUIT":`!221 2.0.0 Bye\r
`,"*":`502 5.5.2 Error: command not recognized\r
`}}}},gate01:{type:"server",at:[400,390],ip:"10.20.4.31/24",gw:"10.20.4.1",info:"An old computer at the gate",services:{ssh:{version:"OpenSSH_6.6.1p1 Ubuntu-2ubuntu2.13"},telnet:{banner:`Ubuntu 14.04.6 LTS\r
gate01 login: `,reply:"Password: ",name:"telnetd"}}},sw1:{type:"switch",at:[270,200]},fw1:{type:"firewall",at:[440,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.7.1/24"}},policy:"deny",rules:[{name:"ping",action:"allow",from:"any",to:"any",proto:"icmp"},{name:"scanner",action:"allow",from:"10.20.4.0/24",to:"10.20.7.50",proto:"tcp",port:8443}],info:"The firewall between office and yard. What no rule allows, it drops without a word"},yard1:{type:"server",at:[620,200],ip:"10.20.7.50/24",gw:"10.20.7.1",info:"The new server in the yard. The scanner software is not installed yet",services:{ssh:!0}}},cables:["pc1 sw1","pc2 sw1","web01 sw1","mail01 sw1","gate01 sw1","sw1:8 fw1:eth0","fw1:eth1 yard1"]}},checks:[{id:"banner",title:"Connect to port 25 of `mail01` and only listen. Which mail software runs there?",type:"answer_submitted",prompt:"Name",accept:["Postfix","ESMTP Postfix"],see:{t:"Banners",id:"s-banners"},near:[{k:"ans",v:"SMTP",html:"That is the protocol, the language. What is the name of the program that speaks it?"},{k:"ans",v:"ESMTP",html:"That is the protocol, the language. What is the name of the program that speaks it?"},{k:"ans",v:"Ubuntu",html:"That is the operating system. The name of the mail program stands before it."}],hints:["<code>nc</code>, the name of the server, the port.","<code>nc mail01 25</code>. End it with Ctrl+C.","<code>220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)</code>. The software is <strong>Postfix</strong>"],learnHtml:"Many servers introduce themselves before you have said anything. Connect, and keep quiet. The server names its software in the first line.",answer:{v:"Postfix"},titleHtml:"Connect to port 25 of <code>mail01</code> and only listen. Which mail software runs there?"},{id:"oldest",title:"Read the SSH banners of `web01`, `mail01` and `gate01` (port 22). Which computer has a version that is many years old?",type:"answer_submitted",prompt:"Name",accept:["gate01","10.20.4.31"],see:{t:"Banners",id:"s-banners"},near:[{k:"ans",v:"mail01",html:"It has the same version as web01. Compare the numbers behind OpenSSH."}],hints:["Ask port 22 of each of the three computers.","<code>nc -w 1 gate01 22 &lt; /dev/null</code> ends by itself. Do the same with the others, or use a loop.","<code>OpenSSH_6.6.1p1</code> is from 2014. The computer is <strong>gate01</strong>"],learnHtml:"SSH must send a banner, or the two sides could not agree on a version. So you can compare all computers in a minute. A version from many years ago means: nobody has taken care of this computer.",answer:{v:"gate01"},titleHtml:"Read the SSH banners of <code>web01</code>, <code>mail01</code> and <code>gate01</code> (port 22). Which computer has a version that is many years old?"},{id:"listen",title:"Now you wait for somebody. Let nc listen on port **5000** of your computer",type:"simulated_state",condition:"listen(pc1, 5000)",see:{t:"The simplest tool of all",id:"s-the-simplest-tool-of-all"},near:[{k:"cmd",re:"^nc 5000",fl:"",html:"Without <code>-l</code>, nc wants to connect. <code>nc -l 5000</code>"},{k:"if",cond:"ctrlc && nolisten(pc1, 5000) && !nc-heard.pc1",html:"You have stopped the listener, and the port is closed again. Start it once more: <code>nc -l 5000</code>"}],hints:["The option is <code>-l</code>, for listen.","<code>nc -l 5000</code>. The cursor waits, and that is right.","Do not stop it. The next task needs it."],learnHtml:"Until now you were always the client. Now you are the server: nc waits on a port, like a real service. As long as it runs, the port is open.",answer:{cmds:["nc -l 5000"]},titleHtml:"Now you wait for somebody. Let nc listen on port <strong>5000</strong> of your computer"},{id:"chat",title:"Let Paige connect from `pc2`, and write a line there. It appears in your terminal. Write back, too",type:"simulated_state",condition:"nc-heard.pc1 && nc-heard.pc2",see:{t:"The simplest tool of all",id:"s-the-simplest-tool-of-all"},near:[{k:"if",cond:"nc-heard.pc1 && !nc-heard.pc2",html:"The line of Paige has arrived. Now answer: click into your terminal, type something, and press Enter."},{k:"if",cond:"conn(pc2, pc1, 5000) && !nc-heard.pc1",html:"Connected. Now type a line in the window pc2."}],hints:["In the window pc2: <code>nc pc1 5000</code>. Then type a line there, and press Enter.","It appears in your terminal. Click there, type an answer, and press Enter.","Both sides must have received a line."],learnHtml:"A connection works in both directions, no matter who has opened it. After the connection there is no server and no client any more, only two ends.",answer:{cmds:["[pc2] echo hello from Paige | nc pc1 5000"]},titleHtml:"Let Paige connect from <code>pc2</code>, and write a line there. It appears in your terminal. Write back, too"},{id:"file",title:"Paige has the file `berths.csv`. Move it to your computer through port **5001**, without SSH and without a web server",detail:"End the chat first with Ctrl+C",type:"simulated_state",condition:"has(/home/learner/berths.csv, /Ardent Tern[\\s\\S]*Gannet/)",see:{t:"A pipe between two computers",id:"s-a-pipe-between-two-computers"},near:[{k:"if",cond:"tried(/^nc .*pc1 5001/) && nolisten(pc1, 5001) && !has(/home/learner/berths.csv, /Tern/)",html:"Was somebody waiting? Start the receiver first: <code>nc -l 5001 &gt; berths.csv</code>"},{k:"if",cond:"listen(pc1, 5001) && tried(/^nc pc1 5001/)",html:"Without <code>-N</code>, the line stays open and both sides wait. Ctrl+C on pc2, then <code>nc -N pc1 5001 &lt; berths.csv</code>"}],hints:["End the chat with Ctrl+C. Then on your side: <code>nc -l 5001 &gt; berths.csv</code>","In the window pc2: <code>nc -N pc1 5001 &lt; berths.csv</code>. The <code>-N</code> closes the line at the end of the file.","Afterwards, <code>cat berths.csv</code> in your terminal."],learnHtml:"Instead of the keyboard, take a file. Instead of the screen, write into a file. The receiver must be ready first.",answer:{cmds:["nc -l 5001 > berths.csv","[pc2] nc -N pc1 5001 < berths.csv"]},titleHtml:"Paige has the file <code>berths.csv</code>. Move it to your computer through port <strong>5001</strong>, without SSH and without a web server",detailHtml:"End the chat first with Ctrl+C"},{id:"hash",title:"Is it really the same file? Compare `sha256sum berths.csv` on both computers. What are the first **four** characters?",type:"answer_submitted",prompt:"Four characters",accept:["894c"],see:{t:"A pipe between two computers",id:"s-a-pipe-between-two-computers"},near:[{k:"if",cond:"tried(/^md5sum/)",html:"That is another kind of hash. Take <code>sha256sum</code>."}],hints:["<code>sha256sum berths.csv</code> in your terminal and in the window pc2.","Compare the beginning and the end of the two lines. They must be equal.","They begin with <strong>894c</strong>"],learnHtml:"nc does not tell you if something is missing. A hash does: if one single byte was different, the whole number would be different.",answer:{v:"894c"},titleHtml:"Is it really the same file? Compare <code>sha256sum berths.csv</code> on both computers. What are the first <strong>four</strong> characters?"},{id:"helo",title:"Talk to the mail server in its own language: send a mail to `mary@harbourline.lab` with the word **berth** in it, only with nc",detail:"The five commands are in the lesson",type:"simulated_state",condition:"mailLike(mail01, /RCPT TO: *<mary@[\\s\\S]*berth/i)",see:{t:"Speaking a protocol by hand",id:"s-speaking-a-protocol-by-hand"},near:[{k:"if",cond:"mailLike(mail01, /mary/) && !mailLike(mail01, /berth/i)",html:"The mail is accepted, but the word berth is missing. Send another one."},{k:"if",cond:"nc-heard ~ /^354/",html:"The server waits for your text. End it with a line that has only a dot."},{k:"if",cond:"nc-heard ~ /^501/",html:"The addresses need angle brackets: <code>MAIL FROM:&lt;you@harbourline.lab&gt;</code>"},{k:"if",cond:"nc-heard ~ /^502/",html:"The server does not know this word. The order is EHLO, MAIL FROM, RCPT TO, DATA."}],hints:["<code>nc mail01 25</code>, then <code>EHLO pc1</code>, then <code>MAIL FROM:&lt;you@harbourline.lab&gt;</code>.","Then <code>RCPT TO:&lt;mary@harbourline.lab&gt;</code> and <code>DATA</code>. Now write <code>Subject: plan</code>, an empty line, a sentence with the word berth, and a line with only a dot.","In one go: <code>printf &#39;EHLO pc1\\nMAIL FROM:&lt;you@harbourline.lab&gt;\\nRCPT TO:&lt;mary@harbourline.lab&gt;\\nDATA\\nSubject: plan\\n\\nThe berth plan is ready.\\n.\\nQUIT\\n&#39; | nc -N mail01 25</code>"],learnHtml:"Behind every colourful mail program is this little conversation. Type it yourself, line by line, and read the answers. If a line is refused, try it again.",answer:{cmds:["printf 'EHLO pc1\\nMAIL FROM:<you@harbourline.lab>\\nRCPT TO:<mary@harbourline.lab>\\nDATA\\nSubject: plan\\n\\nThe berth plan is ready.\\n.\\nQUIT\\n' | nc -N mail01 25"]},titleHtml:"Talk to the mail server in its own language: send a mail to <code>mary@harbourline.lab</code> with the word <strong>berth</strong> in it, only with nc",detailHtml:"The five commands are in the lesson"},{id:"relay",title:"Try the same with a recipient outside, `anna@elsewhere.example`. Which **number** does the server put in front of its refusal?",type:"answer_submitted",prompt:"Three digits",accept:["554"],see:{t:"Speaking a protocol by hand",id:"s-speaking-a-protocol-by-hand"},near:[{k:"ans",v:"5.7.1",html:"That is the longer code. Take the three digits at the very beginning."},{k:"ans",v:"250",html:"That is a yes. Which number comes after the RCPT line?"}],hints:["The same beginning, but with the other recipient. You do not need DATA any more.","After <code>RCPT TO:&lt;anna@elsewhere.example&gt;</code> comes a line that begins with a 5.","<code>554 5.7.1 Relay access denied</code>. The number is <strong>554</strong>"],learnHtml:"A mail server takes letters for its own house. If it also passed on letters from strangers to other houses, spammers would use it at once. Check that it refuses.",answer:{v:"554"},titleHtml:"Try the same with a recipient outside, <code>anna@elsewhere.example</code>. Which <strong>number</strong> does the server put in front of its refusal?"},{id:"passes",title:"Owen has opened **one** of the ports 8080, 8443 and 8888 to `yard1`, but no software is installed there yet. Which one gets through the firewall?",detail:"Compare the messages: `nc -zv -w 2 yard1 PORT`",type:"answer_submitted",prompt:"Port",accept:["8443"],see:{t:"A listener as a stand-in",id:"s-a-listener-as-a-stand-in"},near:[{k:"ans",v:"8080",html:"This one is <code>timed out</code>: the firewall swallows it. Look for the one that is refused."},{k:"ans",v:"8888",html:"This one is <code>timed out</code>: the firewall swallows it. Look for the one that is refused."}],hints:["Test the three ports, each with <code>-w 2</code>, so that you do not have to wait for long.","Two of them are silent until the time is over. One is refused at once.","Refused means that the packet has reached yard1. The port is <strong>8443</strong>"],learnHtml:"Nothing is installed on yard1, so no port can be open. Still you can find out what the firewall lets through. The kind of failure tells you who has answered.",answer:{v:"8443"},titleHtml:"Owen has opened <strong>one</strong> of the ports 8080, 8443 and 8888 to <code>yard1</code>, but no software is installed there yet. Which one gets through the firewall?",detailHtml:"Compare the messages: <code>nc -zv -w 2 yard1 PORT</code>"},{id:"stand",title:"Prove it with a stand-in: let nc listen on this port on `yard1`, and connect to it from your computer",type:"simulated_state",condition:"sent(src host 10.20.7.50 and tcp src port 8443 and tcp[tcpflags] = tcp-syn|tcp-ack)",see:{t:"A listener as a stand-in",id:"s-a-listener-as-a-stand-in"},near:[{k:"if",cond:"tried(/^nc .*yard1 8443/) && nolisten(yard1, 8443)",html:"Refused, because nobody is listening. Start <code>nc -l 8443</code> in the window yard1, and leave it open."}],hints:["In the window yard1, let nc listen on port 8443.","<code>nc -l 8443</code> there, then <code>nc -zv yard1 8443</code> in your terminal.","The message must be <code>succeeded!</code>"],learnHtml:"Now play the missing service. If the connection succeeds, the network is ready, and Owen can install the real thing without a doubt about the firewall.",answer:{cmds:["[yard1] nc -l 8443","nc -zv yard1 8443"]},titleHtml:"Prove it with a stand-in: let nc listen on this port on <code>yard1</code>, and connect to it from your computer"},{id:"strange",title:"The monitoring reports an unknown port on `web01`. Which **program** listens on port 4444 there?",detail:"`sudo ss -tlnp`. The password is `shellschool`",type:"answer_submitted",prompt:"Name",accept:["nc","netcat"],see:{t:"In the wrong hands",id:"s-in-the-wrong-hands"},near:[{k:"ans",v:"nginx",html:"That is port 80. Look at the line with 4444."},{k:"ans",v:"www-data",html:"That is the account. What is the name of the program?"}],hints:["<code>sudo ss -tlnp</code> in the window web01. Look at the line with 4444.","At the end of the line stands the program.","It is <strong>nc</strong>. Somebody waits there, with the same tool that you have used all the time."],learnHtml:"A port that nobody knows is never boring. The server can say which program sits behind it, and under whose account.",answer:{v:"nc"},titleHtml:"The monitoring reports an unknown port on <code>web01</code>. Which <strong>program</strong> listens on port 4444 there?",detailHtml:"<code>sudo ss -tlnp</code>. The password is <code>shellschool</code>"},{id:"end",title:"It runs under the account of the web server, so somebody has probably got in through the website. The traces are saved. End the program",type:"simulated_state",condition:"nolisten(web01, 4444)",see:{t:"In the wrong hands",id:"s-in-the-wrong-hands"},near:[{k:"cmd",re:"^kill 6120",fl:"",html:"The program belongs to www-data. Only root may end it: <code>sudo kill 6120</code>"},{k:"cmd",re:"^sudo ufw",fl:"",html:"The firewall would hide the door. The program would still be there. End it."}],hints:["The PID stands in the output of ss, or ask <code>ps aux | grep nc</code>.","The program belongs to another account, so you need root.","<code>sudo kill 6120</code>"],learnHtml:"It belongs to www-data, the account of the web server. A web server has no reason to do that. Everything is written down already, so close this door. In real life, the search for the way in begins now.",answer:{cmds:["[web01] sudo kill 6120"]},titleHtml:"It runs under the account of the web server, so somebody has probably got in through the website. The traces are saved. End the program"}],flags:[],quiz:[{id:"q1",prompt:"What is a banner?",options:["Advertising that a provider puts into websites on the way","The first text that a service sends to everybody who connects","A list of all users","The name of the network card"],correct:1,explanation:"It often contains the program and its version.",promptHtml:"What is a banner?",optionsHtml:["Advertising that a provider puts into websites on the way","The first text that a service sends to everybody who connects","A list of all users","The name of the network card"],explHtml:"It often contains the program and its version."},{id:"q2",prompt:"A connection test through a firewall says Connection refused at once. What have you learned?",options:["The port is allowed, but no program is waiting behind it","The server is switched off","The test is worthless without the real software on the other side","The firewall drops the packets"],correct:0,explanation:"The refusal comes from the server itself, so the packets went through. Silence would point to the firewall.",promptHtml:"A connection test through a firewall says Connection refused at once. What have you learned?",optionsHtml:["The port is allowed, but no program is waiting behind it","The server is switched off","The test is worthless without the real software on the other side","The firewall drops the packets"],explHtml:"The refusal comes from the server itself, so the packets went through. Silence would point to the firewall."},{id:"q3",prompt:"You send a file with nc over the company network. Who can read it?",options:["Only the receiver","Everybody on the way","Nobody, nc encrypts","Only administrators with a certificate"],correct:1,explanation:"nc sends the plain bytes. For anything confidential, use scp or another encrypted way.",promptHtml:"You send a file with nc over the company network. Who can read it?",optionsHtml:["Only the receiver","Everybody on the way","Nobody, nc encrypts","Only administrators with a certificate"],explHtml:"nc sends the plain bytes. For anything confidential, use scp or another encrypted way."},{id:"q4",prompt:"You find nc -l running on a web server, started by the account of the web server. What do you think first?",options:["Somebody may have broken in and prepared a way back","The web server needs it for its pages","An update is running","It is part of every Linux and always runs in the background"],correct:0,explanation:"The account of a web server has no reason to start such a listener. Save the traces, then act.",promptHtml:"You find nc -l running on a web server, started by the account of the web server. What do you think first?",optionsHtml:["Somebody may have broken in and prepared a way back","The web server needs it for its pages","An update is running","It is part of every Linux and always runs in the background"],explHtml:"The account of a web server has no reason to start such a listener. Save the traces, then act."},{id:"q5",prompt:"Should you hide the version in a banner?",options:["It cannot hurt, but it protects nobody. The update does","No, it is forbidden by law","Yes, that makes updates unnecessary","Only on Fridays"],correct:0,explanation:"Attackers often try everything anyway. An old version is a problem, with or without its name.",promptHtml:"Should you hide the version in a banner?",optionsHtml:["It cannot hurt, but it protects nobody. The update does","No, it is forbidden by law","Yes, that makes updates unnecessary","Only on Fridays"],explHtml:"Attackers often try everything anyway. An old version is a problem, with or without its name."}],groups:[{title:"Listen first",checks:["banner","oldest"]},{title:"Two people, one line",checks:["listen","chat","file","hash"]},{title:"Mail by hand",checks:["helo","relay"]},{title:"The rule for the yard",checks:["passes","stand"]},{title:"The port on nobody's list",checks:["strange","end"]}],walk:`<ol>
<li><code>nc mail01 25</code>, then Ctrl+C</li>
<li><code>for h in web01 mail01 gate01; do nc -w 1 $h 22 &lt; /dev/null; done</code></li>
<li><code>nc -l 5000</code></li>
<li>Window pc2: <code>nc pc1 5000</code>, type a line. Then a line in your terminal</li>
<li>Ctrl+C. <code>nc -l 5001 &gt; berths.csv</code>, then in the window pc2 <code>nc -N pc1 5001 &lt; berths.csv</code></li>
<li><code>sha256sum berths.csv</code>, on both computers</li>
<li><code>nc mail01 25</code>, and the commands of the table</li>
<li>The same with <code>RCPT TO:&lt;anna@elsewhere.example&gt;</code></li>
<li><code>for p in 8080 8443 8888; do nc -zv -w 2 yard1 $p; done</code></li>
<li>Window yard1: <code>nc -l 8443</code>. Then <code>nc -zv yard1 8443</code></li>
<li>Window web01: <code>sudo ss -tlnp</code></li>
<li>Window web01: <code>sudo kill 6120</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>nc as client, as listener, and as a pipe between two computers</li>
<li>What servers tell about themselves before you have said a word</li>
<li>To speak a protocol by hand, with the example of mail</li>
<li>To test a firewall before the real software is there</li>
<li>How attackers use nc, and how you notice it</li>
</ul>
<h2 id="s-the-simplest-tool-of-all">The simplest tool of all</h2>
<p><code>nc</code>, short for <strong>netcat</strong>, opens a TCP or UDP connection and connects it with your keyboard and your screen. What you type goes out, what comes in is shown. That is all, and that is why it is so useful: nothing is hidden, nothing is added.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>nc HOST PORT</code></td>
<td>connect, and talk by keyboard</td>
</tr>
<tr>
<td><code>nc -zv HOST PORT</code></td>
<td>only test if the port is open</td>
</tr>
<tr>
<td><code>nc -l PORT</code></td>
<td>listen: wait for somebody</td>
</tr>
<tr>
<td><code>nc -lk PORT</code></td>
<td>listen, and stay after the first visitor has gone</td>
</tr>
<tr>
<td><code>nc -u ...</code></td>
<td>the same with UDP</td>
</tr>
<tr>
<td><code>nc -w 3 ...</code></td>
<td>give up after 3 seconds</td>
</tr>
<tr>
<td><code>nc -N ...</code></td>
<td>close my side when the input ends. Needed for files</td>
</tr>
<tr>
<td><code>nc -n ...</code></td>
<td>no names, only numbers</td>
</tr>
</tbody></table></div>
<p>End it with <strong>Ctrl+C</strong>. There are several versions. Ubuntu and macOS have the one from OpenBSD, which you use here. Other versions want <code>nc -l -p 5000</code> for a listener. The program <code>ncat</code> belongs to nmap, and can also encrypt.</p>
<h2 id="s-banners">Banners</h2>
<p>Many services begin the conversation. The first line is called the <strong>banner</strong>. It often gives the name and version of the program:</p>
<pre><code>$ nc -w 1 mail01 25 &lt; /dev/null
220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)
$ nc -w 1 web01 22 &lt; /dev/null
SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
</code></pre>
<p><code>&lt; /dev/null</code> gives nc an empty input, so that it does not wait for your keyboard. SSH, FTP, SMTP, POP3, IMAP and telnet send a banner. Web servers wait for your question first.</p>
<p>Reading banners is called <strong>banner grabbing</strong>. A defender uses it to find old software. An attacker uses it to look up known holes for exactly this version. Two things to remember:</p>
<ul>
<li><strong>A banner is only a claim.</strong> An administrator can change it. And distributions such as Ubuntu repair holes without changing the main version number, so an &quot;old&quot; version may be safe. Look at the complete version, or on the computer itself.</li>
<li><strong>Hiding it is no protection.</strong> Many attacks try everything on everybody. An old version must be updated, not renamed.</li>
</ul>
<p><code>OpenSSH_6.6.1</code> is from 2014, from Ubuntu 14.04. Its normal support ended in 2019.</p>
<h2 id="s-speaking-a-protocol-by-hand">Speaking a protocol by hand</h2>
<p>Old internet protocols are plain text. You can type them. This is a good way to understand them, and to find out if a server really works. Sending a mail is a conversation of five commands:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>The server says</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>EHLO pc1</code></td>
<td>250-...</td>
<td>Hello, my name is pc1</td>
</tr>
<tr>
<td><code>MAIL FROM:&lt;you@harbourline.lab&gt;</code></td>
<td>250 Ok</td>
<td>The sender on the envelope</td>
</tr>
<tr>
<td><code>RCPT TO:&lt;mary@harbourline.lab&gt;</code></td>
<td>250 Ok</td>
<td>The recipient on the envelope</td>
</tr>
<tr>
<td><code>DATA</code></td>
<td>354 End data with...</td>
<td>Now comes the text</td>
</tr>
<tr>
<td><code>Subject: ...</code>, an empty line, the text, and a line with only a dot</td>
<td>250 Ok: queued</td>
<td>Accepted</td>
</tr>
<tr>
<td><code>QUIT</code></td>
<td>221 Bye</td>
<td>Goodbye</td>
</tr>
</tbody></table></div>
<p>The answers begin with a number: 2 is fine, 3 means go on, 4 is a problem for the moment, 5 is a clear no. HTTP works the same way, and you know its numbers already: 200, 404.</p>
<p>Did you notice that nobody asked who you are? The sender can be anything. That is why forged mails are so easy, and why SPF, DKIM and DMARC were invented. What a good server does check is the recipient. It takes mail for its own domain from everybody, but for other domains only from its own users. A server that passes on everything is an <strong>open relay</strong>, and spammers find it within hours.</p>
<h2 id="s-a-pipe-between-two-computers">A pipe between two computers</h2>
<p>One side listens, the other connects. With <code>&lt;</code> and <code>&gt;</code> you turn the keyboard and the screen into files:</p>
<pre><code>you:    nc -l 5001 &gt; berths.csv
Paige:  nc -N pc1 5001 &lt; berths.csv
</code></pre>
<p>The receiver starts first. After that, compare a hash on both sides, because nc does not say if something was cut off. And keep in mind: the bytes travel <strong>in plain text</strong>, and nobody asks for a password. For anything real, <code>scp</code> is the better way. nc is for the emergency, when nothing else is there.</p>
<h2 id="s-a-listener-as-a-stand-in">A listener as a stand-in</h2>
<p>A new service is planned, and the firewall was opened for it. But the software is not installed yet. How do you test the rule?</p>
<p>First, look at the message. If the port is <strong>refused</strong>, your packet has reached the server, and only the program is missing. If it is <strong>timed out</strong>, somebody on the way swallows it.</p>
<p>For a complete proof, put nc in the place of the service. It listens there, you connect, and both sides see it. If that works, and the real software later does not, the fault is not in the firewall.</p>
<h2 id="s-in-the-wrong-hands">In the wrong hands</h2>
<p>Because nc can do everything, attackers like it, too. After a break-in they use what is there: a listener as a back door, or a pipe that carries files away. The simple version on your computer cannot start a shell for a visitor, and that is on purpose. Older versions could.</p>
<p>What a defender looks for:</p>
<ul>
<li>a <strong>listening port that is on no list</strong>, with nc, ncat, socat or a script language behind it</li>
<li>an owner that does not fit: why should <strong>www-data</strong>, the account of the web server, start a listener?</li>
<li>connections from servers to unknown addresses outside</li>
</ul>
<p><code>sudo ss -tlnp</code> shows the program and the PID, <code>ps -o user,pid,lstart,cmd -p PID</code> the rest. Write everything down <strong>before</strong> you end the program. After that, the memory of the process is gone. And ending it closes only one door: you still need to find out how somebody got in.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man.openbsd.org/nc.1" target="_blank" rel="noopener noreferrer">nc(1), OpenBSD manual page</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5321" target="_blank" rel="noopener noreferrer">RFC 5321: Simple Mail Transfer Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4253#section-4.2" target="_blank" rel="noopener noreferrer">RFC 4253, section 4.2: the banner of SSH</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"11-port-scans",title:"Port scans from both sides",summary:"Open, closed, filtered. Scan your own company network with nmap, with permission, see what each scan leaves behind in the logs, and read a scan that somebody else has made at night.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["nmap","port scan","firewall","logs","detection"],objectives:["Explain open, closed and filtered","Use nmap for hosts ports and versions","Recognise a scan in logs and in a recording","Make a server smaller with a firewall"],standards:{mitre_attack:["T1046","T1595.001","T1018"],nist:["SP 800-115"],cis:["Control 1","Control 4","Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","web01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"In writing, please",body:"Martin: you may scan our office network today. The permission is in your home folder, read it first. I want to know what a stranger with a laptop would find here. And ops has a strange recording from last night.",icon:"report"},files:[{path:"/home/learner/permission.txt",content:`PERMISSION FOR A SECURITY TEST

Harbourline allows the owner of the account "learner" to scan
the following network for open ports and services:

    10.20.4.0/24

Time:       18 November 2026, 08:00 to 18:00
Not allowed: other networks, other people's data, tests that
             stop a service
Contact:    Martin Olson, phone 214 (day and night)

Signed: Mary Oakley, head of operations
`,age:1}],net:{me:"pc1",title:"The office network",about:"Everything that stands in 10.20.4.0/24. More or less.",lock:!0,ports:!0,captures:[{path:"/srv/captures/last-night.pcap",on:"web01:eth0",at:"2026-11-18T02:17:33Z",off:["pc1"],run:["[mail01] curl http://10.20.4.20/","wait 4","[kiosk1] ping -c 1 10.20.4.20","wait 1","[kiosk1] nmap -sS -Pn -n -p 20-119 10.20.4.20","wait 6","[kiosk1] curl http://10.20.4.20/","wait 3","[mail01] curl http://10.20.4.20/"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20",mail01:"10.20.4.25",printer1:"10.20.4.50"}},web01:{type:"server",at:[430,90],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server",hosts:{pc1:"10.20.4.21"},services:{"47001":{banner:`220 (vsFTPd 3.0.5)\r
`,reply:`530 Please login with USER and PASS.\r
`,name:"vsftpd"},http:{body:`Harbourline intranet
`},ssh:!0},input:{policy:"allow",rules:[{action:"deny",from:"any",proto:"tcp",port:8443}]},linux:{world:{admin:!0},files:[{path:"/etc/systemd/system/vsftpd-test.service",owner:"root",age:200,content:`[Unit]
Description=FTP server for a test in spring

[Service]
ExecStart=/usr/sbin/vsftpd /etc/vsftpd-test.conf

[Install]
WantedBy=multi-user.target
`},{path:"/usr/sbin/vsftpd",owner:"root",mode:"755",binary:!0,content:"ELF%NOISE12%"}],services:[{unit:"vsftpd-test",state:"active",since:"40d",enabled:!0,id:"vsftpd",name:"vsftpd",ports:[{port:47001}]}]}},mail01:{type:"server",at:[430,220],ip:"10.20.4.25/24",gw:"10.20.4.1",info:"The mail server",services:{"993":{name:"dovecot"},ssh:!0,smtp:{banner:`220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)\r
`,reply:`250 Ok\r
`}}},printer1:{type:"printer",at:[430,350],ip:"10.20.4.50/24",gw:"10.20.4.1",info:"The printer in the hall"},kiosk1:{type:"pc",at:[90,330],ip:"10.20.4.77/24",gw:"10.20.4.1",info:"The computer for visitors at the entrance"},sw1:{type:"switch",at:[260,210]},r1:{type:"router",at:[260,60],ifs:{eth0:{ip:"10.20.4.1/24"}},info:"The router"}},cables:["pc1 sw1","web01 sw1","mail01 sw1","printer1 sw1","kiosk1 sw1","sw1:8 r1:eth0"]}},checks:[{id:"allowed",title:"First the paper: `~/permission.txt`. Which network may you scan?",type:"answer_submitted",prompt:"Network",accept:["10.20.4.0/24"],see:{t:"First the permission",id:"s-first-the-permission"},near:[{k:"cmd",re:"^(sudo )?nmap",fl:"",html:"Read first, scan later. <code>cat ~/permission.txt</code>"}],hints:["The file is in your home folder.","<code>cat ~/permission.txt</code>. The network stands on a line of its own.","You may scan <strong>10.20.4.0/24</strong>, today between 8 and 18 o&#39;clock."],learnHtml:"Before the first packet comes the paper. It says what is yours for today, and what is not. If something goes wrong, it protects you.",answer:{v:"10.20.4.0/24"},titleHtml:"First the paper: <code>~/permission.txt</code>. Which network may you scan?"},{id:"hosts",title:"Who is there at all? Search this network for computers, without looking at ports: `sudo nmap -sn 10.20.4.0/24`. How many hosts are up?",type:"answer_submitted",prompt:"Number",accept:["6","six"],see:{t:"nmap",id:"s-nmap"},near:[{k:"ans",v:"5",html:"Your own computer counts, too. Look at the last line."},{k:"ans",v:"256",html:"So many addresses were asked. How many have answered?"}],hints:["<code>-sn</code> means: only look who is there, no ports.","<code>sudo nmap -sn 10.20.4.0/24</code>. The last line counts for you.","<code>256 IP addresses (6 hosts up)</code>. The answer is <strong>6</strong>"],learnHtml:"A list of computers is the beginning of every test, and of every inventory. In your own network, nmap asks for each address with ARP. Nobody can hide from that, not even computers that ignore pings.",answer:{v:"6"},titleHtml:"Who is there at all? Search this network for computers, without looking at ports: <code>sudo nmap -sn 10.20.4.0/24</code>. How many hosts are up?"},{id:"first",title:"Now the ports of `web01`, with the usual settings: `nmap web01`. How many ports are **open**?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"nmap",id:"s-nmap"},near:[{k:"ans",v:"3",html:"One of the three lines says <code>filtered</code>. Count only <code>open</code>."},{k:"ans",v:"1000",html:"So many were tested. How many are open?"}],hints:["<code>nmap web01</code>","Look at the column STATE, and count only <code>open</code>.","22 and 80 are open: <strong>2</strong>"],learnHtml:"Without options, nmap looks at the 1000 ports that are open most often in the world. For a first impression, that is enough.",answer:{v:"2"},titleHtml:"Now the ports of <code>web01</code>, with the usual settings: <code>nmap web01</code>. How many ports are <strong>open</strong>?"},{id:"all",title:"nmap has looked only at the 1000 most common ports. Scan **all** TCP ports of `web01`. Which other port is open?",type:"answer_submitted",prompt:"Port",accept:["47001","47001/tcp"],see:{t:"nmap",id:"s-nmap"},near:[{k:"ans",v:"8443",html:"That one is filtered, and you knew it already. Which new one is open?"},{k:"cmd",re:"^(sudo )?nmap -p ?1-1000 ",fl:"",html:"That is less than before. For all ports: <code>sudo nmap -p- web01</code>"}],hints:["The option for ports is <code>-p</code>. A single minus means: from the first to the last.","<code>sudo nmap -p- web01</code>","The new one in the list is <strong>47001</strong>"],learnHtml:"Attackers have time. They look at all 65535 ports, and so should you. In real life this takes from a few seconds to several minutes.",answer:{v:"47001"},titleHtml:"nmap has looked only at the 1000 most common ports. Scan <strong>all</strong> TCP ports of <code>web01</code>. Which other port is open?"},{id:"version",title:"Which software waits there? Let nmap ask with `-sV`",type:"answer_submitted",prompt:"Program",accept:["vsftpd","vsftpd 3.0.5"],see:{t:"nmap",id:"s-nmap"},near:[{k:"ans",v:"ftp",html:"That is the protocol. Which program speaks it? It stands under VERSION."}],hints:["The option is <code>-sV</code>. Ask only this one port, that is faster.","<code>nmap -sV -p 47001 web01</code>","It is <strong>vsftpd</strong>, an FTP server. Somebody has forgotten a test."],learnHtml:"In the column SERVICE stands <code>unknown</code>, because the number is in no list. Only asking helps. nmap connects, reads the banner, and compares it with thousands of patterns.",answer:{v:"vsftpd"},titleHtml:"Which software waits there? Let nmap ask with <code>-sV</code>"},{id:"reason",title:"Compare the ports 22, 23 and 8443 of `web01` with `--reason`. 8443 is `filtered`. Which reason does nmap give for it?",type:"answer_submitted",prompt:"Reason",accept:["no-response","no response"],see:{t:"Three answers",id:"s-three-answers"},near:[{k:"ans",v:"reset",html:"That is port 23, closed. Look at the line with 8443."},{k:"ans",v:"syn-ack",html:"That is port 22, open. Look at the line with 8443."}],hints:["<code>sudo nmap -p 22,23,8443 --reason web01</code>","The reason stands in the last column.","For 8443 it says <strong>no-response</strong>: silence, so somebody must have swallowed the packet."],learnHtml:"Three ports, three different answers. With <code>--reason</code>, nmap shows what it bases its opinion on.",answer:{v:"no-response"},titleHtml:"Compare the ports 22, 23 and 8443 of <code>web01</code> with <code>--reason</code>. 8443 is <code>filtered</code>. Which reason does nmap give for it?"},{id:"half",title:"Record on `eth0`, and make a SYN scan of one port: `sudo nmap -sS -p 80 web01`. Port 80 answers with SYN-ACK. Which flag does your computer send then, instead of ACK?",type:"answer_submitted",prompt:"Three letters",accept:["RST","reset"],see:{t:"Two ways to knock",id:"s-two-ways-to-knock"},near:[{k:"ans",v:"ACK",html:"That would be a normal handshake. Look at the third segment, it is red."},{k:"ans",v:"FIN",html:"That is a polite end of an open connection. This one was never open. Look at the third segment."}],hints:["Double-click <code>eth0</code> in the Packet Viewer. Then <code>sudo nmap -sS -p 80 web01</code>","Three segments: [SYN], [SYN, ACK], and then?","Your computer sends <strong>RST</strong>, and the connection never exists."],learnHtml:"Look at the scan in slow motion. With root rights, nmap does not finish the handshake. It has learned enough after the second step.",answer:{v:"RST"},titleHtml:"Record on <code>eth0</code>, and make a SYN scan of one port: <code>sudo nmap -sS -p 80 web01</code>. Port 80 answers with SYN-ACK. Which flag does your computer send then, instead of ACK?"},{id:"traces",title:"Scan port 22 of `web01` once with a full connection, `nmap -sT -p 22 web01`. Then find the trace of it on `web01`, in `/var/log/auth.log`",type:"simulated_state",condition:"scanned ~ / T/ && typed(/(auth\\.log|journalctl .*ssh)/)",see:{t:"What the defender sees",id:"s-what-the-defender-sees"},near:[{k:"if",cond:"typed(/auth\\.log/) && !scanned",html:"The log is open, but you have not left a trace yet. <code>nmap -sT -p 22 web01</code>"},{k:"if",cond:"typed(/nmap .*-sS .*22/) && !scanned ~ / T/",html:"The SYN scan leaves nothing in this log. That is the point. Now use <code>-sT</code>."}],hints:["First <code>nmap -sT -p 22 web01</code> in your terminal.","Then in the window web01: <code>tail /var/log/auth.log</code>","<code>Connection reset by 10.20.4.21 port ...</code>: that was you."],learnHtml:"A connect scan finishes the handshake and hangs up at once. The program behind the port notices that and writes it down. So look at your own traces.",answer:{cmds:["nmap -sT -p 22 web01","[web01] tail /var/log/auth.log"]},titleHtml:"Scan port 22 of <code>web01</code> once with a full connection, <code>nmap -sT -p 22 web01</code>. Then find the trace of it on <code>web01</code>, in <code>/var/log/auth.log</code>"},{id:"smaller",title:"Make `web01` smaller: with `ufw`, allow only ports 22 and 80, and switch the firewall on",detail:"On web01, with sudo. The password is `shellschool`",type:"simulated_state",condition:"reach(pc1, web01, 22) && reach(pc1, web01, 80) && noreach(pc1, web01, 47001) && noreach(pc1, web01, 443)",see:{t:"What helps",id:"s-what-helps"},near:[{k:"if",cond:"noreach(pc1, web01, 22) && noreach(pc1, web01, 80)",html:"Now nobody can get in, not even you. Add <code>sudo ufw allow 22/tcp</code> and <code>sudo ufw allow 80/tcp</code>."},{k:"if",cond:"noreach(pc1, web01, 80) && reach(pc1, web01, 22)",html:"The website is gone. <code>sudo ufw allow 80/tcp</code>"},{k:"if",cond:"typed(/ufw allow/) && reach(pc1, web01, 47001)",html:"The rules are written, but the firewall is still off. <code>sudo ufw enable</code>"}],hints:["On web01: <code>sudo ufw allow 22/tcp</code>, and the same for port 80.","Then <code>sudo ufw enable</code>, and answer with <code>y</code>. The password is <code>shellschool</code>.","The order matters. Without the rule for port 22, administrators would be locked out."],learnHtml:"Now change the role, and defend. Not by looking for each unwanted program, but the other way round: everything is forbidden, except what is on the list.",answer:{cmds:["[web01] sudo ufw allow 22/tcp","[web01] sudo ufw allow 80/tcp","[web01] sudo ufw --force enable"]},titleHtml:"Make <code>web01</code> smaller: with <code>ufw</code>, allow only ports 22 and 80, and switch the firewall on",detailHtml:"On web01, with sudo. The password is <code>shellschool</code>"},{id:"blocked",title:"Scan `web01` again. Then look into `/var/log/ufw.log` there. Which **two words** in square brackets mark a dropped packet?",type:"answer_submitted",prompt:"[...]",accept:["UFW BLOCK","[UFW BLOCK]"],see:{t:"What the defender sees",id:"s-what-the-defender-sees"},near:[{k:"ans",v:"BLOCK",html:"And the word before it?"}],hints:["<code>nmap web01</code>, then in the window web01: <code>sudo tail /var/log/ufw.log</code>","Each line has the same two words in square brackets, before <code>IN=eth0</code>.","They are <strong>UFW BLOCK</strong>"],learnHtml:"Scan once more. The forgotten FTP server is not visible any more, and this time you leave a trace in any case: the firewall writes it down.",answer:{v:"UFW BLOCK"},titleHtml:"Scan <code>web01</code> again. Then look into <code>/var/log/ufw.log</code> there. Which <strong>two words</strong> in square brackets mark a dropped packet?"},{id:"who",title:"The recording of last night, `/srv/captures/last-night.pcap`: somebody has knocked at one port after the other. Which address?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.77"],see:{t:"What the defender sees",id:"s-what-the-defender-sees"},near:[{k:"ans",v:"10.20.4.20",html:"That is the target, web01. Who knocks there?"},{k:"ans",v:"10.20.4.25",html:"The mail server loads a page now and then, that is normal. Who has many attempts in one second?"}],hints:["<code>tcpdump -n -r /srv/captures/last-night.pcap &#39;tcp[tcpflags] == tcp-syn&#39;</code>","The sender stands before the arrow <code>&gt;</code>. Look at the times, too.","<strong>10.20.4.77</strong> sends one after the other. That is the computer for visitors at the entrance."],learnHtml:"At night the office is empty, but the recording is not. Each first segment, a SYN alone, is one attempt. If one address has far more of them than all others, you have found it.",answer:{v:"10.20.4.77"},titleHtml:"The recording of last night, <code>/srv/captures/last-night.pcap</code>: somebody has knocked at one port after the other. Which address?"},{id:"many",title:"At how many **different ports** did it knock?",detail:"`sort -u` and `wc -l` can help",type:"answer_submitted",prompt:"Number",accept:["100"],see:{t:"What the defender sees",id:"s-what-the-defender-sees"},near:[{k:"ans",v:"101",html:"One of them is there twice. Use <code>sort -u</code> before you count."},{k:"ans",v:"99",html:"Is the first line missing in your count?"}],hints:["In the output, the target with its port is the fifth word: <code>awk &#39;{print $5}&#39;</code>","<code>tcpdump -n -r /srv/captures/last-night.pcap &#39;src host 10.20.4.77 and tcp[tcpflags] == tcp-syn&#39; 2&gt;/dev/null | awk &#39;{print $5}&#39; | sort -u | wc -l</code>","<strong>100</strong> ports, from 20 to 119"],learnHtml:"How thorough was the visitor? Do not count by hand. Take the column with the target, throw away doubles, and count.",answer:{v:"100"},titleHtml:"At how many <strong>different ports</strong> did it knock?",detailHtml:"<code>sort -u</code> and <code>wc -l</code> can help"}],flags:[],quiz:[{id:"q1",prompt:"nmap says closed. What has happened?",options:["The computer is switched off","Nothing came back","The computer has answered with RST, no program is waiting there","The port has answered with SYN-ACK, but the program refused the password"],correct:2,explanation:"Closed is a clear answer. It also proves that the computer is there.",promptHtml:"nmap says closed. What has happened?",optionsHtml:["The computer is switched off","Nothing came back","The computer has answered with RST, no program is waiting there","The port has answered with SYN-ACK, but the program refused the password"],explHtml:"Closed is a clear answer. It also proves that the computer is there."},{id:"q2",prompt:"Why does a SYN scan often leave no trace in the log of the service?",options:["The connection is never completed, so the program does not hear of it","It uses UDP","It is so slow that the service forgets the first packet before the last one comes","nmap deletes the log"],correct:0,explanation:"The operating system handles the first two steps alone. A firewall or a sensor in the network still sees it.",promptHtml:"Why does a SYN scan often leave no trace in the log of the service?",optionsHtml:["The connection is never completed, so the program does not hear of it","It uses UDP","It is so slow that the service forgets the first packet before the last one comes","nmap deletes the log"],explHtml:"The operating system handles the first two steps alone. A firewall or a sensor in the network still sees it."},{id:"q3",prompt:"When may you scan the ports of a computer?",options:["If it stands in the internet","If it is yours, or the owner has allowed it in writing","Always, because looking at a door is not the same as opening it","At night, when nobody works"],correct:1,explanation:"In many countries a scan without permission can be a crime, or at least break your contract with the provider.",promptHtml:"When may you scan the ports of a computer?",optionsHtml:["If it stands in the internet","If it is yours, or the owner has allowed it in writing","Always, because looking at a door is not the same as opening it","At night, when nobody works"],explHtml:"In many countries a scan without permission can be a crime, or at least break your contract with the provider."},{id:"q4",prompt:"What is the best protection against port scans?",options:["A scanner of your own that scans back","Offering only what is needed, and keeping that up to date","Moving all services to high ports","Blocking ping, so that nobody can find the server"],correct:1,explanation:"Scans cannot be prevented. What matters is what they find.",promptHtml:"What is the best protection against port scans?",optionsHtml:["A scanner of your own that scans back","Offering only what is needed, and keeping that up to date","Moving all services to high ports","Blocking ping, so that nobody can find the server"],explHtml:"Scans cannot be prevented. What matters is what they find."},{id:"q5",prompt:"You find 100 SYNs from one address to 100 ports within a second. What is it?",options:["A normal web page with many pictures","A port scan","A broken cable that repeats every packet","A SYN flood"],correct:1,explanation:"One source, one target, many ports. A flood sends many SYNs to one port.",promptHtml:"You find 100 SYNs from one address to 100 ports within a second. What is it?",optionsHtml:["A normal web page with many pictures","A port scan","A broken cable that repeats every packet","A SYN flood"],explHtml:"One source, one target, many ports. A flood sends many SYNs to one port."}],groups:[{title:"May I?",checks:["allowed","hosts"]},{title:"What is open?",checks:["first","all","version","reason"]},{title:"What the other side notices",checks:["half","traces","smaller","blocked"]},{title:"Last night",checks:["who","many"]}],walk:`<ol>
<li><code>cat ~/permission.txt</code></li>
<li><code>sudo nmap -sn 10.20.4.0/24</code></li>
<li><code>nmap web01</code></li>
<li><code>sudo nmap -p- web01</code></li>
<li><code>nmap -sV -p 47001 web01</code></li>
<li><code>sudo nmap -p 22,23,8443 --reason web01</code></li>
<li>Packet Viewer, <code>eth0</code>. Then <code>sudo nmap -sS -p 80 web01</code></li>
<li><code>nmap -sT -p 22 web01</code>, then in the window web01: <code>tail /var/log/auth.log</code></li>
<li>Window web01: <code>sudo ufw allow 22/tcp</code>, <code>sudo ufw allow 80/tcp</code>, <code>sudo ufw enable</code></li>
<li><code>nmap web01</code>, then in the window web01: <code>sudo tail /var/log/ufw.log</code></li>
<li><code>tcpdump -n -r /srv/captures/last-night.pcap &#39;tcp[tcpflags] == tcp-syn&#39;</code></li>
<li>The same for this address, with <code>sort -u</code> and <code>wc -l</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a port scanner does, and what open, closed and filtered mean</li>
<li>To use nmap for hosts, ports and versions</li>
<li>Why some scans leave traces and others hardly any</li>
<li>To recognise a scan in a log and in a recording</li>
<li>What really helps against scans</li>
</ul>
<h2 id="s-first-the-permission">First the permission</h2>
<p>A port scan knocks at many doors of a computer and writes down which ones open. It breaks nothing, but it is the first step of nearly every attack, and nobody can see from outside what you intend. In several countries a scan without permission can be punished, and providers and employers may end your contract.</p>
<p>So the rule is simple: scan only what is <strong>yours</strong>, or what the owner has allowed <strong>in writing</strong>. A good permission says: which addresses, when, what is not allowed, and whom you can call. Professional testers carry it with them. For practising at home, your own computers and virtual machines are fine.</p>
<h2 id="s-three-answers">Three answers</h2>
<p>You know them from the lab about the handshake. The scanner gives them names:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>What came back</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><strong>open</strong></td>
<td>SYN-ACK</td>
<td>A program is waiting there</td>
</tr>
<tr>
<td><strong>closed</strong></td>
<td>RST</td>
<td>The computer is there, but no program on this port</td>
</tr>
<tr>
<td><strong>filtered</strong></td>
<td>nothing, or an ICMP message &quot;prohibited&quot;</td>
<td>A firewall is in between. No statement about the port behind it</td>
</tr>
</tbody></table></div>
<p>For UDP there is also <code>open|filtered</code>: silence, and nobody can say which of the two.</p>
<p>With <code>--reason</code>, nmap says how it knows: <code>syn-ack</code>, <code>reset</code>, <code>no-response</code>. Seen from the defender: closed ports tell a stranger that you exist. Filtered ones make the scan slow, because the scanner has to wait for each of them.</p>
<h2 id="s-nmap">nmap</h2>
<p><strong>nmap</strong> (network mapper) is the standard tool, since 1997. A scan has up to three steps: which computers are there, which ports are open, what is behind them.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo nmap -sn 10.20.4.0/24</code></td>
<td>Finds computers, touches no ports. In your own network with ARP, otherwise with ping and others</td>
</tr>
<tr>
<td><code>nmap web01</code></td>
<td>The 1000 most common TCP ports</td>
</tr>
<tr>
<td><code>nmap -p 22,80,8000-8100 web01</code></td>
<td>Exactly these</td>
</tr>
<tr>
<td><code>sudo nmap -p- web01</code></td>
<td>All 65535 TCP ports</td>
</tr>
<tr>
<td><code>nmap -sV web01</code></td>
<td>Also asks the open ports: which program, which version?</td>
</tr>
<tr>
<td><code>sudo nmap -sU --top-ports 20 web01</code></td>
<td>UDP. Very slow in real life</td>
</tr>
<tr>
<td><code>nmap -Pn web01</code></td>
<td>Do not test first if the computer is up. For hosts that ignore pings</td>
</tr>
<tr>
<td><code>nmap -oN result.txt web01</code></td>
<td>Also writes the result into a file</td>
</tr>
</tbody></table></div>
<pre><code>$ nmap web01
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-11-18 09:14 UTC
Nmap scan report for web01 (10.20.4.20)
Host is up (0.00012s latency).
Not shown: 997 closed tcp ports (conn-refused)
PORT     STATE    SERVICE
22/tcp   open     ssh
80/tcp   open     http
8443/tcp filtered https-alt
</code></pre>
<p>Two traps for beginners. The column SERVICE is only the usual name for this number. What is really there, only <code>-sV</code> finds out. And the default looks at 1000 ports, not at all of them. A program on port 47001 stays invisible.</p>
<p>This nmap runs only against the simulated network. The options are the ones of the real program, but scripts (<code>-sC</code>), and tricks to hide a scan, are left out.</p>
<h2 id="s-two-ways-to-knock">Two ways to knock</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Connect scan, <code>-sT</code></th>
<th>SYN scan, <code>-sS</code></th>
</tr>
</thead>
<tbody><tr>
<td>Who</td>
<td>every user</td>
<td>needs root, because it builds its own packets</td>
</tr>
<tr>
<td>Steps</td>
<td>SYN, SYN-ACK, <strong>ACK</strong>, then RST</td>
<td>SYN, SYN-ACK, <strong>RST</strong></td>
</tr>
<tr>
<td>The service hears of it</td>
<td>yes, a connection was opened</td>
<td>no, it never came to that</td>
</tr>
<tr>
<td>Default</td>
<td>without root</td>
<td>with sudo</td>
</tr>
</tbody></table></div>
<p>In the SYN scan, nmap sends the SYN past the operating system. When the SYN-ACK arrives, the system does not know such a connection, and answers with RST. So the handshake stays half finished. That is why people call it &quot;stealth scan&quot;. The name is from another time. Every firewall and every sensor sees it today.</p>
<h2 id="s-what-the-defender-sees">What the defender sees</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Connect scan</th>
<th>SYN scan</th>
</tr>
</thead>
<tbody><tr>
<td>Log of the service (<code>/var/log/auth.log</code> for SSH)</td>
<td><code>Connection reset by 10.20.4.21</code></td>
<td>nothing</td>
</tr>
<tr>
<td>Firewall log (<code>/var/log/ufw.log</code>)</td>
<td>a <code>[UFW BLOCK]</code> line for ports that are not allowed</td>
<td>the same</td>
</tr>
<tr>
<td>Recording of the network</td>
<td>everything</td>
<td>everything</td>
</tr>
</tbody></table></div>
<p>A line of the firewall log has all you need: <code>SRC</code> is the scanner, <code>DPT</code> the port, <code>SYN</code> the flag. ufw writes at most a few lines per minute, so that nobody can fill your disk with it. So ten lines may stand for a thousand attempts.</p>
<p>The pattern of a scan is easy to recognise: <strong>one source, many ports, in a short time</strong>, and mostly refused. Careful attackers knock only once every few minutes, or from many addresses. Then you need a system that collects logs for days.</p>
<p>From the internet, scans come all day long. Do not chase each of them. A scan <strong>from inside</strong> your own network is something else. It means that a computer there does something it should not, and you should look at it today.</p>
<h2 id="s-what-helps">What helps</h2>
<p>You cannot forbid anybody to knock. You decide what they find:</p>
<ol>
<li><strong>Switch off</strong> what nobody needs. A closed door cannot be broken.</li>
<li><strong>Listen only where it is needed.</strong> You did this two labs ago.</li>
<li><strong>A firewall that says no by default</strong>, and lets through only what is on a list. On Ubuntu:</li>
</ol>
<pre><code>sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw enable
</code></pre>
<p>First allow SSH, then enable. Otherwise you lock yourself out of a server that stands somewhere else.
4. <strong>Updates</strong> for everything that must stay open.
5. <strong>Scan yourself</strong>, regularly, and compare with the last time. A new open port is a question that needs an answer.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://nmap.org/book/man.html" target="_blank" rel="noopener noreferrer">Nmap reference guide</a></li>
<li><a href="https://nmap.org/book/legal-issues.html" target="_blank" rel="noopener noreferrer">Legal issues around port scanning, from the Nmap book</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/115/final" target="_blank" rel="noopener noreferrer">NIST SP 800-115: Technical guide to information security testing</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"12-overload",title:"Overload: SYN floods and full queues",summary:"The website is gone, but the server is not down. Its waiting room is full. Find out which kind of overload it is, and get the real visitors back in.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["denial of service","syn flood","syn cookies","backlog","incident response"],objectives:["Explain half-open connections and the two queues","Recognise a SYN flood with ss and nstat","Switch on SYN cookies for good","Handle a single client that occupies all places"],standards:{mitre_attack:["T1499.001","T1499.002","T1498.001"],nist:["SP 800-61","SP 800-53 SC-5"],cwe:["CWE-400","CWE-770"],cis:["Control 12","Control 17"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","web01","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Booking day",body:"Paige: today at nine, all shipping companies book their places for spring. Please keep an eye on web01. It must not go down, not today.",icon:"report"},net:{me:"pc1",title:"The booking server and the internet",about:"The router passes port 80 from the internet to web01.",lock:!0,ports:!0,floods:[{node:"isp",to:"203.0.113.2",port:80,rate:25,from:"192.0.2.0/24",after:"normal",until:"keep"}],holds:[{host:"198.51.100.66",to:"203.0.113.2",port:80,n:140,every:.05,after:"keep"}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{web01:"10.20.4.20"}},web01:{type:"server",at:[90,320],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The booking server",ctl:{"net.ipv4.tcp_syncookies":0,"net.ipv4.tcp_max_syn_backlog":64},hosts:{pc1:"10.20.4.21"},services:{ssh:!0,http:{body:`Harbourline booking: 41 places are free
`,max:50,backlog:64,idle:{file:"/etc/nginx/nginx.conf",re:"^\\s*client_header_timeout\\s+(\\d+)s?;"}}},linux:{world:{admin:!0},stopped:["harbour-sync"],files:[{path:"/etc/sysctl.d/10-old-tuning.conf",owner:"root",age:700,content:`# from the old server, 2019. Nobody knows why
net.ipv4.tcp_syncookies = 0
net.ipv4.tcp_max_syn_backlog = 64
`}]}},sw1:{type:"switch",at:[260,200]},r1:{type:"router",at:[430,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:{out:"eth1",fwd:[{proto:"tcp",port:80,to:"10.20.4.20",tport:80}]},info:"The router. It passes port 80 on to web01"},isp:{type:"internet",at:[620,200],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{"198.51.100.66":{name:"slow.example",ms:40},"198.51.100.10":{name:"www.example",ms:24,services:{http:!0}}}}},cables:["pc1 sw1","web01 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"normal",title:"First see how it looks when all is well: load `http://web01/`, and look at the sockets of web01 with `ss -tan`",type:"simulated_state",condition:"typed(/^curl .*web01/) && typed(/^(sudo )?ss -\\w*(a|t)/)",see:{t:"Down, or only full?",id:"s-down-or-only-full"},near:[{k:"if",cond:"typed(/^curl .*web01/) && !typed(/^(sudo )?ss /)",html:"The page is fine. Now look at the sockets in the window web01: <code>ss -tan</code>"}],hints:["<code>curl http://web01/</code> in your terminal.","Then in the window web01: <code>ss -tan</code>","A few lines: two sockets that listen, and maybe your own connection."],learnHtml:"Before anything happens, look at the normal state. Without it, you cannot say later what is unusual. Experienced people call that a baseline.",answer:{cmds:["curl http://web01/","[web01] ss -tan"]},titleHtml:"First see how it looks when all is well: load <code>http://web01/</code>, and look at the sockets of web01 with <code>ss -tan</code>"},{id:"state",title:"It has begun. Look at `ss -tan` on `web01` again. In which state are dozens of connections now?",type:"answer_submitted",prompt:"State",accept:["SYN-RECV","SYN_RECV","syn recv"],see:{t:"The SYN flood",id:"s-the-syn-flood"},near:[{k:"ans",v:"LISTEN",html:"Those are the two waiting sockets from before. Which state have the many others?"},{k:"ans",v:"ESTAB",html:"Look at the long list. The handshake is not finished there."}],hints:["The same command in the window web01: <code>ss -tan</code>","The first column. Nearly all new lines have the same state.","<strong>SYN-RECV</strong>: the first step has arrived, the answer is sent, and the third step is missing."],learnHtml:"A minute later, the telephone rings: the page does not load. Compare with what you have just seen. The list has become very long.",answer:{v:"SYN-RECV"},titleHtml:"It has begun. Look at <code>ss -tan</code> on <code>web01</code> again. In which state are dozens of connections now?"},{id:"limit",title:"The kernel keeps only a certain number of such half-open connections. How many, on this server?",detail:"`sysctl net.ipv4.tcp_max_syn_backlog`",type:"answer_submitted",prompt:"Number",accept:["64"],see:{t:"Two waiting rooms",id:"s-two-waiting-rooms"},near:[{k:"ans",v:"512",html:"That would be a normal value. Look at what is set here."},{k:"ans",v:"4096",html:"That is <code>somaxconn</code>, the limit for the other queue. Look for the word syn in the name."}],hints:["It is a setting of the kernel. <code>sysctl</code> reads it.","<code>sysctl net.ipv4.tcp_max_syn_backlog</code> in the window web01","There are <strong>64</strong> places. Normal is 512 or more."],learnHtml:"For every half-open connection the server keeps a place. It has only so many of them. If all are taken, a new visitor is not even greeted.",answer:{v:"64"},titleHtml:"The kernel keeps only a certain number of such half-open connections. How many, on this server?",detailHtml:"<code>sysctl net.ipv4.tcp_max_syn_backlog</code>"},{id:"gone",title:"Load the page once more, with 5 seconds of patience: `curl -m 5 http://web01/`. Then ask the kernel of `web01` how many SYNs it had to throw away: `nstat -az TcpExtListenDrops`",type:"simulated_state",condition:"typed(/^(sudo )?nstat .*Listen/) && syndrops(web01)",see:{t:"The SYN flood",id:"s-the-syn-flood"},near:[{k:"cmd",re:"^nstat$",fl:"",html:"That shows everything that has changed. With the name you see only this counter: <code>nstat -az TcpExtListenDrops</code>"}],hints:["In your terminal: <code>curl -m 5 http://web01/</code>. The <code>-m</code> limits your patience to 5 seconds.","In the window web01: <code>nstat -az TcpExtListenDrops</code>","Ask twice, some seconds apart, and see how the number grows."],learnHtml:"Feel it like a visitor: your SYN goes out, and nobody answers. The kernel throws it away silently, but it counts.",answer:{cmds:["curl -m 5 http://web01/","[web01] nstat -az TcpExtListenDrops"]},titleHtml:"Load the page once more, with 5 seconds of patience: <code>curl -m 5 http://web01/</code>. Then ask the kernel of <code>web01</code> how many SYNs it had to throw away: <code>nstat -az TcpExtListenDrops</code>"},{id:"why",title:"Linux has a remedy, and here it is switched off. Which setting is it? Look into `/etc/sysctl.d/` on `web01`",detail:"The name of the setting that is 0",type:"answer_submitted",prompt:"Setting",accept:["net.ipv4.tcp_syncookies","tcp_syncookies","net.ipv4.tcp_syncookies = 0"],see:{t:"SYN cookies",id:"s-syn-cookies"},near:[{k:"ans",v:"net.ipv4.tcp_max_syn_backlog",html:"That one makes it worse. But which one switches something off completely, with 0?"}],hints:["The files with settings are in <code>/etc/sysctl.d/</code>.","<code>cat /etc/sysctl.d/10-old-tuning.conf</code> in the window web01. One value is 0.","It is <strong>net.ipv4.tcp_syncookies</strong>"],learnHtml:"Every Linux of today can survive such a flood. This one cannot, because somebody has switched off the protection. The trace is in a file that nobody has read for years.",answer:{v:"net.ipv4.tcp_syncookies"},titleHtml:"Linux has a remedy, and here it is switched off. Which setting is it? Look into <code>/etc/sysctl.d/</code> on <code>web01</code>",detailHtml:"The name of the setting that is 0"},{id:"cookies",title:"Switch it on, now, while the flood is running",type:"simulated_state",condition:"ctl(web01, net.ipv4.tcp_syncookies, 1)",see:{t:"SYN cookies",id:"s-syn-cookies"},near:[{k:"cmd",re:"^sysctl -w",fl:"",html:"Only root may change the kernel. Put <code>sudo</code> in front."},{k:"cmd",re:"^sudo ufw deny from 192\\.0\\.2",fl:"",html:"The senders are forged. The next SYN comes from another address. Give the server its cookies instead."}],hints:["<code>sudo sysctl -w</code> with the name and the new value. The password is <code>shellschool</code>.","<code>sudo sysctl -w net.ipv4.tcp_syncookies=1</code>","Do it in the window web01."],learnHtml:"With cookies, the server does not keep a place any more when the queue is full. It hides all it must know in its answer. No restart is needed, the change works at once.",answer:{cmds:["[web01] sudo sysctl -w net.ipv4.tcp_syncookies=1"]},titleHtml:"Switch it on, now, while the flood is running"},{id:"back",title:"Load the page again. The flood is still there, but you get in",type:"simulated_state",condition:"ctl(web01, net.ipv4.tcp_syncookies, 1) && cookies(web01)",see:{t:"SYN cookies",id:"s-syn-cookies"},near:[{k:"if",cond:"ctl(web01, net.ipv4.tcp_syncookies, 0)",html:"The cookies are still switched off. <code>sudo sysctl -w net.ipv4.tcp_syncookies=1</code> in the window web01."}],hints:["<code>curl http://web01/</code>","If you like, look afterwards at <code>nstat -az &#39;TcpExtSyncookies*&#39;</code> on web01.","The page is there again, for you and for the shipping companies."],learnHtml:"The flood has not become smaller. The queue is as full as before. But your ACK carries the cookie, and that is your ticket.",answer:{cmds:["curl http://web01/"]},titleHtml:"Load the page again. The flood is still there, but you get in"},{id:"keep",title:"After the next start, the old value would be back. Correct it in the file as well",detail:"`/etc/sysctl.d/10-old-tuning.conf`",type:"simulated_state",condition:"ctl(web01, net.ipv4.tcp_syncookies, 1) && !fileLike(web01:/etc/sysctl.d/10-old-tuning.conf, /^\\s*net\\.ipv4\\.tcp_syncookies\\s*=\\s*0/m)",see:{t:"SYN cookies",id:"s-syn-cookies"},near:[{k:"cmd",re:"^(nano|sed .*) \\/etc\\/sysctl\\.d",fl:"",html:"The file belongs to root. Put <code>sudo</code> in front."}],hints:["Open <code>/etc/sysctl.d/10-old-tuning.conf</code> on web01 with <code>sudo nano</code>.","Change the 0 behind tcp_syncookies to 1. You may also delete the line, because 1 is the default.","In one line: <code>sudo sed -i &#39;s/tcp_syncookies = 0/tcp_syncookies = 1/&#39; /etc/sysctl.d/10-old-tuning.conf</code>"],learnHtml:"What you have set with <code>-w</code> lives only in the memory. At the next start, Linux reads the files again, and the old mistake would be back. Many repairs fail for exactly this reason.",answer:{cmds:["[web01] sudo sed -i 's/tcp_syncookies = 0/tcp_syncookies = 1/' /etc/sysctl.d/10-old-tuning.conf"]},titleHtml:"After the next start, the old value would be back. Correct it in the file as well",detailHtml:"<code>/etc/sysctl.d/10-old-tuning.conf</code>"},{id:"again",title:"The flood is over, and still Paige calls: the page does not load! Look at `ss -tan` on `web01`. In which state are the connections of port 80 this time?",type:"answer_submitted",prompt:"State",accept:["ESTAB","ESTABLISHED"],see:{t:"Visitors who never leave",id:"s-visitors-who-never-leave"},near:[{k:"ans",v:"SYN-RECV",html:"Those are the last ones of the flood. They disappear within a minute. Which state have the many others?"},{k:"ans",v:"CLOSE-WAIT",html:"Not this time. Look at the first column of the lines with port 80."}],hints:["<code>ss -tan</code> in the window web01. The last SYN-RECV lines disappear within a minute.","Look at the many new lines with port 80.","<strong>ESTAB</strong>: these handshakes are complete. Somebody is really connected, and says nothing."],learnHtml:"The flood has stopped, but Paige calls again. It looks similar from outside: the page does not load. Look closely, because this time it is something else.",answer:{v:"ESTAB"},titleHtml:"The flood is over, and still Paige calls: the page does not load! Look at <code>ss -tan</code> on <code>web01</code>. In which state are the connections of port 80 this time?"},{id:"culprit",title:"Who occupies all the places? Which address has by far the most connections?",detail:"`ss -tn | awk '{print $5}' | cut -d: -f1 | sort | uniq -c`",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.66"],see:{t:"Visitors who never leave",id:"s-visitors-who-never-leave"},near:[{k:"ans",v:"10.20.4.20",html:"That is web01 itself. Take the column of the other side."},{k:"if",cond:"typed(/uniq -c/) && !typed(/cut -d:/)",html:"With the port, every line is different, and nothing adds up. Cut it off: <code>cut -d: -f1</code>"}],hints:["The command is in the task. Try to understand each part of it.","<code>ss -tn | awk &#39;{print $5}&#39; | cut -d: -f1 | sort | uniq -c</code>","One address has more than a hundred: <strong>198.51.100.66</strong>"],learnHtml:"Let the computer count. Take the column with the other side, cut off the port, sort, and count equal lines.",answer:{v:"198.51.100.66"},titleHtml:"Who occupies all the places? Which address has by far the most connections?",detailHtml:"<code>ss -tn | awk &#39;{print $5}&#39; | cut -d: -f1 | sort | uniq -c</code>"},{id:"throw",title:"Lock this address out with `ufw`, and cut its open connections",detail:"`sudo ufw deny from ...`, then the rules for 22 and 80, then enable. And `ss -K`",type:"simulated_state",condition:"devLike(web01, /198\\.51\\.100\\.66/) && !conn(web01, 198.51.100.66, *) && reach(pc1, web01, 80)",see:{t:"Visitors who never leave",id:"s-visitors-who-never-leave"},near:[{k:"if",cond:"devLike(web01, /198\\.51\\.100\\.66/) && conn(web01, 198.51.100.66, *)",html:"The rule stands, but the old connections live on. <code>sudo ss -K dst 198.51.100.66</code>"},{k:"if",cond:"ss-kill >= 1 && !devLike(web01, /198\\.51\\.100\\.66/)",html:"You have cut them, and they come back at once. First the rule in the firewall, then cut again."},{k:"if",cond:"devLike(web01, /198\\.51\\.100\\.66/) && noreach(pc1, web01, 80)",html:"Now the real visitors are locked out as well. <code>sudo ufw allow 80/tcp</code>"}],hints:["First the rules: <code>sudo ufw deny from 198.51.100.66</code>, <code>sudo ufw allow 22/tcp</code>, <code>sudo ufw allow 80/tcp</code>. Then <code>sudo ufw enable</code>, and <code>y</code>.","Then cut: <code>sudo ss -K dst 198.51.100.66</code>","The deny must stand before the allow, because the first rule that fits decides."],learnHtml:"Here the sender is real, because it has answered. So the firewall can help. But a rule works only for new connections. Those that are open must be cut by hand.",answer:{cmds:["[web01] sudo ufw deny from 198.51.100.66","[web01] sudo ufw allow 22/tcp","[web01] sudo ufw allow 80/tcp","[web01] sudo ufw --force enable","[web01] sudo ss -K dst 198.51.100.66"]},titleHtml:"Lock this address out with <code>ufw</code>, and cut its open connections",detailHtml:"<code>sudo ufw deny from ...</code>, then the rules for 22 and 80, then enable. And <code>ss -K</code>"},{id:"patience",title:"The next one will come from another address. nginx should not wait for ever: set `client_header_timeout 10s;` in the `http` part of `/etc/nginx/nginx.conf`, and reload nginx",type:"simulated_state",condition:"fileLike(web01:/etc/nginx/nginx.conf, /^\\s*client_header_timeout\\s+([1-9]|[12]\\d|30)s?;/m) && typed(/(systemctl (reload|restart) nginx|nginx -s reload|service nginx (reload|restart))/)",see:{t:"Limits instead of hunting",id:"s-limits-instead-of-hunting"},near:[{k:"if",cond:"fileLike(web01:/etc/nginx/nginx.conf, /client_header_timeout/) && !typed(/(reload|restart)/)",html:"The line is there, but nginx has not read it yet. <code>sudo systemctl reload nginx</code>"},{k:"if",cond:"fileLike(web01:/etc/nginx/nginx.conf, /client_header_timeout +\\d+s? *$/m)",html:"The semicolon at the end is missing. nginx will not accept the file."}],hints:["<code>sudo nano /etc/nginx/nginx.conf</code>. The line belongs between <code>http {</code> and its closing bracket, with a semicolon at the end.","In one line: <code>sudo sed -i &#39;/^http {/a\\    client_header_timeout 10s;&#39; /etc/nginx/nginx.conf</code>","Then <code>sudo nginx -t</code>, and <code>sudo systemctl reload nginx</code>"],learnHtml:"You cannot hunt addresses all day. Give the server a rule: whoever does not say what he wants within ten seconds must leave. A normal browser needs a fraction of a second.",answer:{cmds:["[web01] sudo sed -i '/^http {/a\\    client_header_timeout 10s;' /etc/nginx/nginx.conf","[web01] sudo nginx -t","[web01] sudo systemctl reload nginx"]},titleHtml:"The next one will come from another address. nginx should not wait for ever: set <code>client_header_timeout 10s;</code> in the <code>http</code> part of <code>/etc/nginx/nginx.conf</code>, and reload nginx"}],flags:[],quiz:[{id:"q1",prompt:"What does an attacker leave out in a SYN flood?",options:["The port number","The third step, the ACK","The checksum","The SYN"],correct:1,explanation:"The server has answered and waits. It keeps a place for each of these half-open connections.",promptHtml:"What does an attacker leave out in a SYN flood?",optionsHtml:["The port number","The third step, the ACK","The checksum","The SYN"],explHtml:"The server has answered and waits. It keeps a place for each of these half-open connections."},{id:"q2",prompt:"What do SYN cookies do?",options:["They store the visitors in the browser","They make the queue ten times longer","The server remembers nothing, and hides the information in its own sequence number","They block all addresses that send more than one SYN, until somebody unlocks them by hand"],correct:2,explanation:"Only if the ACK comes back with the right number, the connection is created. A forged sender can never send it.",promptHtml:"What do SYN cookies do?",optionsHtml:["They store the visitors in the browser","They make the queue ten times longer","The server remembers nothing, and hides the information in its own sequence number","They block all addresses that send more than one SYN, until somebody unlocks them by hand"],explHtml:"Only if the ACK comes back with the right number, the connection is created. A forged sender can never send it."},{id:"q3",prompt:"During a SYN flood, you want to block the senders in the firewall. What is the problem?",options:["A firewall knows only ports, never the addresses of the senders behind them","It is forbidden","ufw cannot block addresses","The sender addresses are usually forged and change all the time"],correct:3,explanation:"You would block innocent people, and the flood would go on with other addresses.",promptHtml:"During a SYN flood, you want to block the senders in the firewall. What is the problem?",optionsHtml:["A firewall knows only ports, never the addresses of the senders behind them","It is forbidden","ufw cannot block addresses","The sender addresses are usually forged and change all the time"],explHtml:"You would block innocent people, and the flood would go on with other addresses."},{id:"q4",prompt:"Recv-Q of a listening socket shows 21, Send-Q shows 20. What does that say?",options:["The program does not fetch its finished connections quickly enough, the queue is full","The network cable is overloaded, so one packet more arrives than the server can send away","The server has 20 processors, and all of them are busy","21 bytes have arrived"],correct:0,explanation:"For LISTEN, Recv-Q is the number of waiting connections, and Send-Q is the limit.",promptHtml:"Recv-Q of a listening socket shows 21, Send-Q shows 20. What does that say?",optionsHtml:["The program does not fetch its finished connections quickly enough, the queue is full","The network cable is overloaded, so one packet more arrives than the server can send away","The server has 20 processors, and all of them are busy","21 bytes have arrived"],explHtml:"For LISTEN, Recv-Q is the number of waiting connections, and Send-Q is the limit."},{id:"q5",prompt:"What helps if an attack fills the whole internet line of the company?",options:["Restarting the router every minute, so that it forgets the attackers","SYN cookies on the server","A faster web server","Only somebody before your line: the provider or a protection service"],correct:3,explanation:"What has already blocked the line cannot be repaired behind it.",promptHtml:"What helps if an attack fills the whole internet line of the company?",optionsHtml:["Restarting the router every minute, so that it forgets the attackers","SYN cookies on the server","A faster web server","Only somebody before your line: the provider or a protection service"],explHtml:"What has already blocked the line cannot be repaired behind it."}],groups:[{title:"A quiet morning",checks:["normal"]},{title:"Half-open",checks:["state","limit","gone","why","cookies","back","keep"]},{title:"The guests who stay",checks:["again","culprit","throw","patience"]}],walk:`<ol>
<li><code>curl http://web01/</code>, and in the window web01: <code>ss -tan</code></li>
<li>web01: <code>ss -tan</code>, once more</li>
<li>web01: <code>sysctl net.ipv4.tcp_max_syn_backlog</code></li>
<li><code>curl -m 5 http://web01/</code>, and in the window web01: <code>nstat -az TcpExtListenDrops</code></li>
<li>web01: <code>cat /etc/sysctl.d/*</code></li>
<li>web01: <code>sudo sysctl -w net.ipv4.tcp_syncookies=1</code></li>
<li><code>curl http://web01/</code></li>
<li>web01: <code>sudo nano /etc/sysctl.d/10-old-tuning.conf</code></li>
<li>web01: <code>ss -tan</code>, and <code>ss -tln</code></li>
<li>web01: <code>ss -tn | awk &#39;{print $5}&#39; | cut -d: -f1 | sort | uniq -c</code></li>
<li>web01: <code>sudo ufw deny from 198.51.100.66</code>, the rules for 22 and 80, <code>sudo ufw enable</code>, <code>sudo ss -K dst 198.51.100.66</code></li>
<li>web01: <code>sudo nano /etc/nginx/nginx.conf</code>, <code>sudo nginx -t</code>, <code>sudo systemctl reload nginx</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which two waiting rooms every TCP service has</li>
<li>How a SYN flood fills the first one, and how you see it</li>
<li>How SYN cookies get a server through it</li>
<li>How a few slow visitors can block a web server without any flood</li>
<li>What you can do on the server, and what only others can do</li>
</ul>
<p>This lab shows a simulated attack from the side of the defender. Attacking the availability of a system is a crime in most countries, also &quot;only as a test&quot;. Nothing in this lab can be used for that.</p>
<h2 id="s-down-or-only-full">Down, or only full?</h2>
<p><strong>Denial of service</strong> (DoS) means: a service is not available, because somebody uses up what it needs. If many computers do it together, it is called <strong>distributed</strong>, DDoS. Three things can run out:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>What runs out</th>
<th>Example</th>
<th>Who can help</th>
</tr>
</thead>
<tbody><tr>
<td>The line to the internet</td>
<td>UDP amplification with many gigabits</td>
<td>the provider, a protection service</td>
</tr>
<tr>
<td>The memory of the system for connections</td>
<td>SYN flood</td>
<td>you, on the server</td>
</tr>
<tr>
<td>The places in the program</td>
<td>many slow or idle connections</td>
<td>you, on the server</td>
</tr>
</tbody></table></div>
<p>The first question is always the same: is the server broken, or is it full? If you can log in, and the processor has nothing to do, but nobody gets a page, then look at the connections.</p>
<h2 id="s-two-waiting-rooms">Two waiting rooms</h2>
<p>When a client knocks, its connection goes through two queues before the program sees it:</p>
<pre><code>SYN  --&gt;  [ SYN queue ]  --ACK--&gt;  [ accept queue ]  --&gt;  program
           half-open,                finished,
           state SYN-RECV            state ESTAB
</code></pre>
<ul>
<li>In the <strong>SYN queue</strong> wait connections for which the third step is still missing. The server has sent its SYN-ACK, and keeps a place for the client.</li>
<li>In the <strong>accept queue</strong> wait connections that are complete. The program only has to fetch them. A quick program does that at once, so this queue is normally empty.</li>
</ul>
<p>Both have a limit. In <code>ss -tln</code>, for listening sockets, the two columns have a special meaning: <strong>Recv-Q</strong> is the number of connections that wait for the program now, <strong>Send-Q</strong> is the limit.</p>
<h2 id="s-the-syn-flood">The SYN flood</h2>
<p>The attacker sends the first step, and never the third. As the sender, he writes any address. The server answers to somebody who has never asked, and waits. Each place stays occupied for about a minute, because the server repeats its SYN-ACK several times. If the queue has 64 places, a few packets per second are enough to keep it full. Real visitors find no place, and their SYN is thrown away.</p>
<p>What you see:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>ss -tan state syn-recv</code></td>
<td>many half-open connections, from addresses that you have never seen</td>
</tr>
<tr>
<td><code>nstat -az TcpExtListenDrops</code></td>
<td>the number of SYNs that were thrown away. It grows quickly</td>
</tr>
<tr>
<td><code>sudo tcpdump -n &#39;tcp[tcpflags] == tcp-syn&#39;</code></td>
<td>SYN after SYN, always from another address</td>
</tr>
</tbody></table></div>
<p>Blocking the senders does not help. They are forged, and change all the time.</p>
<h3 id="s-syn-cookies">SYN cookies</h3>
<p>The remedy is an elegant idea. If the queue is full, the server keeps <strong>no place any more</strong>. It calculates its own sequence number from the addresses, the ports, the time and a secret. This number is the <strong>cookie</strong>. Then it forgets everything.</p>
<p>A real client answers with ACK, and this ACK contains the cookie plus one. The server calculates again. If the number fits, somebody is really there at this address, and the connection is created at this moment. A forged sender never gets the SYN-ACK, so it can never answer correctly.</p>
<p>Linux uses cookies only if the queue is full, and they are switched on by default:</p>
<pre><code>$ sysctl net.ipv4.tcp_syncookies
net.ipv4.tcp_syncookies = 1
</code></pre>
<p>If you find a 0 there, somebody has changed it. <code>sudo sysctl -w net.ipv4.tcp_syncookies=1</code> works at once, but only until the next start. To make it last, it must stand in a file in <code>/etc/sysctl.d/</code>.</p>
<h2 id="s-visitors-who-never-leave">Visitors who never leave</h2>
<p>The second kind needs no forged addresses and no speed. A client opens a normal connection, finishes the handshake, and then says nothing, or one letter every few seconds. The web server waits politely. It has only a limited number of places. When all are taken, the accept queue fills up as well, and everybody else stays outside.</p>
<p>What you see: all connections are <strong>ESTAB</strong>, the processor sleeps, Recv-Q of the listening socket is full. And very often one address has by far the most connections:</p>
<pre><code>$ ss -tn | awk &#39;{print $5}&#39; | cut -d: -f1 | sort | uniq -c | sort -rn | head
    114 198.51.100.66
      2 203.0.113.40
</code></pre>
<p>Here the sender is <strong>real</strong>, because the handshake was finished. So a block works:</p>
<ol>
<li><code>sudo ufw deny from 198.51.100.66</code>. Rules are read from top to bottom, so a rule that denies must stand <strong>before</strong> those that allow. If there are rules already: <code>sudo ufw insert 1 deny from ...</code></li>
<li>A new rule does not touch connections that are already open. Cut them: <code>sudo ss -K dst 198.51.100.66</code></li>
</ol>
<p>Be careful. Behind one address there can be a whole company with NAT, or a large mobile network. Look at what the address did before you lock it out.</p>
<h3 id="s-limits-instead-of-hunting">Limits instead of hunting</h3>
<p>Next time it is another address, or a thousand. So a server needs rules of its own:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting in nginx</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>client_header_timeout 10s;</code></td>
<td>Whoever has not sent a complete request after 10 seconds must go. The default is 60</td>
</tr>
<tr>
<td><code>limit_conn</code></td>
<td>At most so many connections for each address</td>
</tr>
<tr>
<td><code>limit_req</code></td>
<td>At most so many requests per second for each address</td>
</tr>
<tr>
<td><code>worker_connections</code></td>
<td>More places for everybody</td>
</tr>
</tbody></table></div>
<p>A proxy or a content delivery network in front of the server takes most of this work away. After each change of nginx: <code>sudo nginx -t</code> tests the file, <code>sudo systemctl reload nginx</code> reads it again, without cutting anybody off.</p>
<h2 id="s-during-the-incident">During the incident</h2>
<p>Keep notes with times. Change one thing at a time, and look at the effect. Tell people early that you are working on it. And check your other systems: sometimes a loud attack is only there to distract you from a quiet one.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4987" target="_blank" rel="noopener noreferrer">RFC 4987: TCP SYN flooding attacks and common mitigations</a></li>
<li><a href="https://www.cisa.gov/resources-tools/resources/understanding-and-responding-distributed-denial-service-attacks" target="_blank" rel="noopener noreferrer">Understanding and responding to DDoS attacks, CISA</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/tcp.7.html" target="_blank" rel="noopener noreferrer">tcp(7), Linux manual page: tcp_syncookies and tcp_max_syn_backlog</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"13-quic",title:"QUIC: why UDP is back",summary:"The new booking server stands on another continent, and every round trip hurts. Try the transport that every large browser speaks today, read its packets, and open the firewall for it.",track:"core",difficulty:"advanced",estimated_minutes:55,tags:["quic","http3","tls","udp 443","connection id","firewall"],objectives:["Count the round trips before the first byte","Explain why QUIC uses UDP and what it adds","Say what somebody on the way can read, and what not","Follow a connection that changes its address","Decide about UDP 443 in a firewall"],standards:{nist:["SP 800-52","SP 800-53 SC-7"],cis:["Control 13"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","web01","mary1","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"From Paige: too far away?",body:"The booking page now lives in a data centre overseas, 100 milliseconds away. Owen says that it opens slowly. The provider says: switch on QUIC. Is it worth it, and what does it mean for our firewalls?",icon:"report"},net:{me:"pc1",title:"The booking server overseas",about:"The line between the internet and web01 needs 50 ms in each direction.",lock:!0,ports:!0,captures:[{path:"/home/learner/walk.pcap",owner:"learner",on:"web01:eth0",at:"2026-11-17T16:20:00Z",devices:{phone1:{type:"laptop",ip:"203.0.113.130/28",gw:"203.0.113.129"},isp:{type:"internet",ifs:{eth0:{ip:"192.0.2.1/24"},eth1:{ip:["203.0.113.129/28","198.51.100.129/28"]}},hosts:{}},web01:{type:"server",ip:"192.0.2.20/24",gw:"192.0.2.1",services:{ssh:!0,https:{h3:!0,paths:{"/":`Harbourline booking: 41 places are free
`,"/map.svg":{size:9e3}}}}}},cables:[["isp:eth0","web01:eth0",{wan:5e4}],["phone1:eth0","isp:eth1",{wan:8e3}]],run:["talk shell phone1 192.0.2.20 22","say shell SSH-2.0-OpenSSH_9.6","quic page phone1 192.0.2.20 booking.harbourline.lab","ask page /","wait 4","[phone1] ip addr flush dev eth0","[phone1] ip addr add 198.51.100.140/28 dev eth0","[phone1] ip route add default via 198.51.100.129","wait 1","move page","ask page /map.svg","answer shell you-have-new-mail","wait 6","ask page /","bye page","wait 8"]}],devices:{pc1:{type:"pc",at:[80,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{"booking.harbourline.lab":"192.0.2.20",web01:"192.0.2.20"}},sw1:{type:"switch",at:[200,90]},r1:{type:"router",at:[320,90],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},mary1:{type:"laptop",at:[80,320],ip:"10.50.0.14/24",gw:"10.50.0.1",info:"Mary's laptop. She visits a customer today",hosts:{"booking.harbourline.lab":"192.0.2.20",web01:"192.0.2.20"}},cust1:{type:"firewall",at:[280,320],ifs:{eth0:{ip:"10.50.0.1/24"},eth1:{ip:"203.0.113.6/30"}},gw:"203.0.113.5",nat:"eth1",info:"The firewall of the customer",policy:"allow",rules:[{action:"deny",from:"any",to:"any",proto:"udp",port:443}]},isp:{type:"internet",at:[470,200],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.5/30"},eth2:{ip:"192.0.2.1/24"}},hosts:{}},web01:{type:"server",at:[650,200],ip:"192.0.2.20/24",gw:"192.0.2.1",info:"The booking server, overseas",beacon:{to:"192.0.2.1",every:60},services:{ssh:!0,https:{server:"nginx/1.26.2",h3:!0,body:`Harbourline booking: 41 places are free
`}},linux:{world:{admin:!0},fw:["22/tcp","443/tcp"]}}},cables:["pc1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"mary1 cust1:eth0",["cust1:eth1","isp:eth1",{cat:"fibre",len:700}],["isp:eth2","web01:eth0",{cat:"fibre",len:900,wan:5e4}]]}},checks:[{id:"two",title:"Load `https://booking.harbourline.lab/` with `curl`, and let it print `time_connect` and `time_appconnect`. After how many round trips of 100 ms could curl send its request?",detail:"The whole command is in the lesson, under Counting round trips",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Counting round trips",id:"s-counting-round-trips"},near:[{k:"ans",v:"1",html:"That is <code>time_connect</code>. The connection is there, but not yet encrypted. Look at the second number."},{k:"ans",v:"3",html:"After three, the page has arrived. When could curl <strong>send</strong> its request?"}],hints:["The lesson has the whole command, with <code>-w</code> and the names of the times.","<code>curl -s -o /dev/null -w &#39;%{time_connect} %{time_appconnect}\\n&#39; https://booking.harbourline.lab/</code>","The second number is 0.2 seconds. That is <strong>2</strong> round trips: one for TCP, one for TLS."],learnHtml:"Bandwidth can be bought, distance cannot. First measure how it is today, over TCP. Without numbers, you could not tell Paige later if anything is better.",answer:{v:"2"},titleHtml:"Load <code>https://booking.harbourline.lab/</code> with <code>curl</code>, and let it print <code>time_connect</code> and <code>time_appconnect</code>. After how many round trips of 100 ms could curl send its request?",detailHtml:"The whole command is in the lesson, under Counting round trips"},{id:"only",title:"Now the same page over QUIC, and over nothing else: `--http3-only`. Be patient. Which error does curl report?",type:"answer_submitted",prompt:"Error",accept:["Connection timed out","timed out","timeout","28","/connection timed out/"],see:{t:"What it means for the firewall",id:"s-what-it-means-for-the-firewall"},near:[{k:"ans",v:"Connection refused",html:"Refused would mean that somebody answers &quot;no&quot;. Here nobody says anything. Read the end of the line."},{k:"cmd",re:"--http3 ",fl:"",html:"This one falls back to TCP. For the test, take <code>--http3-only</code>."}],hints:["<code>curl --http3-only https://booking.harbourline.lab/</code>","Wait 12 seconds. No answer at all came back.","The message ends with <strong>Connection timed out</strong>"],learnHtml:"Normally curl and browsers go back to TCP silently when QUIC does not work. For a test you do not want that.",answer:{v:"Connection timed out"},titleHtml:"Now the same page over QUIC, and over nothing else: <code>--http3-only</code>. Be patient. Which error does curl report?"},{id:"waits",title:"Is the server ready for it? Look on `web01` who listens on UDP. Which program waits on port 443?",detail:"`sudo ss -ulnp`",type:"answer_submitted",prompt:"Program",accept:["nginx"],see:{t:"What it means for the firewall",id:"s-what-it-means-for-the-firewall"},near:[{k:"cmd",re:"^ss -ulnp",fl:"",html:"The socket is there, but the name of the program is only shown to root. Put <code>sudo</code> in front."}],hints:["In the window web01, <code>ss</code> with the options for UDP, listening, numbers and programs.","<code>sudo ss -ulnp</code>. The password is <code>shellschool</code>.","In the column Process stands <strong>nginx</strong>"],learnHtml:"Silence can mean two things: the packets get lost, or somebody throws them away. First check that a program is there to answer.",answer:{v:"nginx"},titleHtml:"Is the server ready for it? Look on <code>web01</code> who listens on UDP. Which program waits on port 443?",detailHtml:"<code>sudo ss -ulnp</code>"},{id:"open",title:"The program is ready, the firewall of `web01` is not. Read its rules, and let QUIC in",type:"simulated_state",condition:'devLike(web01, /"proto":"[ua][dn][py]","from":"any","to":"any","port":"443","action":"allow"/)',see:{t:"What it means for the firewall",id:"s-what-it-means-for-the-firewall"},near:[{k:"cmd",re:"^ufw",fl:"",html:"Only root may change the firewall. Put <code>sudo</code> in front."},{k:"cmd",re:"ufw disable",fl:"",html:"That would open everything. Switch it on again with <code>sudo ufw enable</code>, and add one rule only."}],hints:["<code>sudo ufw status</code> in the window web01 shows the rules.","A rule for UDP is written like the one for TCP, with the other word behind the slash.","<code>sudo ufw allow 443/udp</code>"],learnHtml:"Port 443 for TCP and port 443 for UDP are two different doors. Somebody has opened only one.",answer:{cmds:["[web01] sudo ufw status","[web01] sudo ufw allow 443/udp"]},titleHtml:"The program is ready, the firewall of <code>web01</code> is not. Read its rules, and let QUIC in"},{id:"one",title:"Load the page with `--http3-only` and the two times again. After how many round trips is curl ready now?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"What QUIC does differently",id:"s-what-quic-does-differently"},near:[{k:"ans",v:"2",html:"Was it really over QUIC? Add <code>--http3-only</code>, and look at the second number."}],hints:["Take the command from the first task, and add <code>--http3-only</code>.","<code>curl -s -o /dev/null --http3-only -w &#39;%{time_connect} %{time_appconnect}\\n&#39; https://booking.harbourline.lab/</code>","Both times are 0.1 seconds: <strong>1</strong> round trip for everything."],learnHtml:"The same measurement as at the beginning, over the new door.",answer:{v:"1"},titleHtml:"Load the page with <code>--http3-only</code> and the two times again. After how many round trips is curl ready now?"},{id:"size",title:"Record such a request in the Packet Viewer. How many bytes of UDP payload has the very first QUIC packet?",detail:"The line `UDP payload` in the packet",type:"answer_submitted",prompt:"Bytes",accept:["1200"],see:{t:"Reading the packets",id:"s-reading-the-packets"},near:[{k:"ans",v:"1208",html:"That is the length in the UDP header, with the 8 bytes of the header itself. How much is inside?"},{k:"ans",v:"1242",html:"That is the whole frame, with the headers of Ethernet, IP and UDP. How much is inside of UDP?"}],hints:["Open the Packet Viewer, start a capture on <code>eth0</code>, and load the page with <code>--http3-only</code> again.","Click the first packet with <code>QUIC</code> in the column Protocol, and open the part <code>User Datagram Protocol</code>.","The line <code>UDP payload</code> says <strong>1200</strong> bytes."],learnHtml:"Now look at it from outside, as the owner of a network on the way would.",answer:{v:"1200"},titleHtml:"Record such a request in the Packet Viewer. How many bytes of UDP payload has the very first QUIC packet?",detailHtml:"The line <code>UDP payload</code> in the packet"},{id:"name",title:"What can somebody on the way read? In this first packet stands a name in clear text. Which one?",type:"answer_submitted",prompt:"Name",accept:["booking.harbourline.lab"],see:{t:"Reading the packets",id:"s-reading-the-packets"},near:[{k:"ans",v:"web01",html:"That is what we call the machine. Which name stands in the packet?"}],hints:["Look at the column Info of the first QUIC packet, at the end.","Or open <code>QUIC IETF</code>, <code>CRYPTO</code>, and the Client Hello. There is a line <code>Server Name</code>.","It is <strong>booking.harbourline.lab</strong>"],learnHtml:"Everything is encrypted, people say. Nearly everything. The first packet is a letter whose key is glued to the envelope.",answer:{v:"booking.harbourline.lab"},titleHtml:"What can somebody on the way read? In this first packet stands a name in clear text. Which one?"},{id:"hidden",title:"And the page itself? What does the viewer call the packets that carry it?",type:"answer_submitted",prompt:"Two words",accept:["Protected Payload","Protected Payload (KP0)","kp0"],see:{t:"Reading the packets",id:"s-reading-the-packets"},near:[{k:"ans",v:"Handshake",html:"Those carry the certificate. Look at the ones that come after them."}],hints:["Look at the packets with short headers, after the handshake.","The Info column begins with the same two words in all of them.","<strong>Protected Payload</strong>"],learnHtml:"A moment later, the readable part is over. After the greeting, only the two ends know what is said.",answer:{v:"Protected Payload"},titleHtml:"And the page itself? What does the viewer call the packets that carry it?"},{id:"walk",title:"Open `walk.pcap`, recorded on web01. Owen sat in a cafe when its internet line failed, and the router there changed to the backup line. From which address did his phone arrive **after** that?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.140"],see:{t:"A connection without a fixed address",id:"s-a-connection-without-a-fixed-address"},near:[{k:"ans",v:"203.0.113.130",html:"That was his address before the line failed. Scroll further down."},{k:"ans",v:"192.0.2.20",html:"That is web01, the server."}],hints:["Open <code>walk.pcap</code> in the Packet Viewer. It lies in your home folder.","Filter: <code>quic</code>. Watch the column Source. In the middle, the address of the phone changes.","Afterwards the phone arrives from <strong>198.51.100.140</strong>"],learnHtml:"Owen worked in a cafe near the harbour. In the middle of his work, the line there failed. The page went on, and he had not even noticed. The recording from web01 shows why.",answer:{v:"198.51.100.140"},titleHtml:"Open <code>walk.pcap</code>, recorded on web01. Owen sat in a cafe when its internet line failed, and the router there changed to the backup line. From which address did his phone arrive <strong>after</strong> that?"},{id:"cid",title:"The address changed, the page went on. By which number did the server recognise him? Write the `Destination Connection ID` in the packets of the phone",type:"answer_submitted",prompt:"Connection ID",accept:["93aa03cbaf968327","/^(93:?aa:?03:?cb:?af:?96:?83:?27)$/"],see:{t:"A connection without a fixed address",id:"s-a-connection-without-a-fixed-address"},near:[{k:"ans",v:"21bf2c5fdf4f6dee",html:"That is the ID in the other direction, from the server to the phone. Take a packet that the phone has sent."},{k:"ans",v:"331370d5506cc7ca",html:"The phone made this one up for its very first packet. The server then gave it another one, for the rest."}],hints:["Click a packet that comes <strong>from</strong> the phone, once before the change and once after it.","Open <code>QUIC IETF</code>. The line <code>Destination Connection ID</code> is the same in both.","<strong>93aa03cbaf968327</strong>"],learnHtml:"For the server it is a complete stranger: a new address, a new port. But the stranger knows a number.",answer:{v:"93aa03cbaf968327"},titleHtml:"The address changed, the page went on. By which number did the server recognise him? Write the <code>Destination Connection ID</code> in the packets of the phone"},{id:"shell",title:"Owen had an SSH session open as well, over TCP. What does web01 send to the **old** address, again and again?",detail:"Filter: `tcp`",type:"answer_submitted",prompt:"[TCP ...]",accept:["Retransmission","TCP Retransmission","[TCP Retransmission]","retransmissions"],see:{t:"A connection without a fixed address",id:"s-a-connection-without-a-fixed-address"},near:[{k:"ans",v:"SSH",html:"That is what is inside. What does the viewer write in square brackets, at the beginning of the Info column?"}],hints:["Filter: <code>tcp</code>. Go to the end of the list.","The server has something to say to Owen, and nobody confirms it. So it sends it again.","In square brackets in the Info column: TCP <strong>Retransmission</strong>"],learnHtml:"Not everything survived. In the same minute, his SSH window froze.",answer:{v:"Retransmission"},titleHtml:"Owen had an SSH session open as well, over TCP. What does web01 send to the <strong>old</strong> address, again and again?",detailHtml:"Filter: <code>tcp</code>"},{id:"back",title:"Mary visits a customer whose firewall blocks UDP 443. On `mary1`, load the page with `--http3`. In which version of HTTP does it arrive all the same?",detail:"`-w '%{http_version}\\n'`",type:"answer_submitted",prompt:"Version",accept:["2","HTTP/2","h2","2.0"],see:{t:"What it means for the firewall",id:"s-what-it-means-for-the-firewall"},near:[{k:"ans",v:"3",html:"At the customer, UDP 443 is blocked. Run the command in the window mary1, not in your own."},{k:"ans",v:"1.1",html:"Let curl tell you, with <code>-w &#39;%{http_version}\\n&#39;</code>."}],hints:["Work in the window mary1. This time with <code>--http3</code>, without <code>only</code>.","<code>curl -s -o /dev/null --http3 -w &#39;%{http_version}\\n&#39; https://booking.harbourline.lab/</code>","It prints <strong>2</strong>: HTTP/2, over TCP. The page came, only a little later."],learnHtml:"Mary does not know what a firewall is, and she does not have to. The page must open for her as well.",answer:{v:"2"},titleHtml:"Mary visits a customer whose firewall blocks UDP 443. On <code>mary1</code>, load the page with <code>--http3</code>. In which version of HTTP does it arrive all the same?",detailHtml:"<code>-w &#39;%{http_version}\\n&#39;</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why does QUIC run on UDP, and not directly on IP?",options:["UDP is encrypted","UDP makes sure that nothing is lost","IP has no room for port numbers above 1024","Routers and firewalls everywhere already let UDP through, but throw away what they do not know"],correct:3,explanation:"A new protocol number next to TCP and UDP would get stuck in millions of home routers. In UDP it passes, and does the rest itself.",promptHtml:"Why does QUIC run on UDP, and not directly on IP?",optionsHtml:["UDP is encrypted","UDP makes sure that nothing is lost","IP has no room for port numbers above 1024","Routers and firewalls everywhere already let UDP through, but throw away what they do not know"],explHtml:"A new protocol number next to TCP and UDP would get stuck in millions of home routers. In UDP it passes, and does the rest itself."},{id:"q2",prompt:"Who takes care of lost packets in QUIC?",options:["The router that has lost them","Nobody","QUIC itself","UDP"],correct:2,explanation:"UDP promises nothing. Acknowledgements, repeats and congestion control are part of QUIC.",promptHtml:"Who takes care of lost packets in QUIC?",optionsHtml:["The router that has lost them","Nobody","QUIC itself","UDP"],explHtml:"UDP promises nothing. Acknowledgements, repeats and congestion control are part of QUIC."},{id:"q3",prompt:"What can the owner of a cafe see when you load a page over QUIC?",options:["Nothing at all, not even that you are online","The address of the server, and usually its name","Your password","The page"],correct:1,explanation:"Addresses must be readable for routers. The name stands in the first packet, which everybody can open.",promptHtml:"What can the owner of a cafe see when you load a page over QUIC?",optionsHtml:["Nothing at all, not even that you are online","The address of the server, and usually its name","Your password","The page"],explHtml:"Addresses must be readable for routers. The name stands in the first packet, which everybody can open."},{id:"q4",prompt:"A company blocks UDP 443 at its firewall. What happens to the people there who use websites?",options:["Their browser shows a warning about the certificate","They need another browser","They usually notice nothing, the browser uses TCP","Websites with QUIC cannot be opened any more"],correct:2,explanation:"The browser tries both and keeps what works. It only takes a little longer.",promptHtml:"A company blocks UDP 443 at its firewall. What happens to the people there who use websites?",optionsHtml:["Their browser shows a warning about the certificate","They need another browser","They usually notice nothing, the browser uses TCP","Websites with QUIC cannot be opened any more"],explHtml:"The browser tries both and keeps what works. It only takes a little longer."},{id:"q5",prompt:"Why must the first packet of a client be so large?",options:["To test the speed of the line","Because the certificate of the client is inside, and certificates are often more than a thousand bytes long","So that a server never sends much more than it has received, to an address that may be forged","UDP cannot send short packets"],correct:2,explanation:"Until the address is proven, a server may send at most three times as much. Together with the large first packet, that makes QUIC useless as an amplifier.",promptHtml:"Why must the first packet of a client be so large?",optionsHtml:["To test the speed of the line","Because the certificate of the client is inside, and certificates are often more than a thousand bytes long","So that a server never sends much more than it has received, to an address that may be forged","UDP cannot send short packets"],explHtml:"Until the address is proven, a server may send at most three times as much. Together with the large first packet, that makes QUIC useless as an amplifier."}],groups:[{title:"Far away",checks:["two","only"]},{title:"The other half of port 443",checks:["waits","open","one"]},{title:"What the others see",checks:["size","name","hidden"]},{title:"The cafe",checks:["walk","cid","shell"]},{title:"At the customer's",checks:["back"]}],walk:`<ol>
<li><code>curl -s -o /dev/null -w &#39;%{time_connect} %{time_appconnect}\\n&#39; https://booking.harbourline.lab/</code></li>
<li><code>curl --http3-only https://booking.harbourline.lab/</code></li>
<li>web01: <code>sudo ss -ulnp</code></li>
<li>web01: <code>sudo ufw status</code>, and <code>sudo ufw allow 443/udp</code></li>
<li><code>curl -s -o /dev/null --http3-only -w &#39;%{time_connect} %{time_appconnect}\\n&#39; https://booking.harbourline.lab/</code></li>
<li>Packet Viewer: start a capture on <code>eth0</code>, load the page with <code>--http3-only</code>, click the first QUIC packet, open <code>User Datagram Protocol</code></li>
<li>The same packet: the Info column, or <code>Server Name</code> in the Client Hello</li>
<li>The later packets: the Info column</li>
<li>Open <code>walk.pcap</code>, filter <code>quic</code>, and look at the Source column</li>
<li>A packet from the phone: <code>Destination Connection ID</code></li>
<li>Filter <code>tcp</code></li>
<li>mary1: <code>curl -s -o /dev/null --http3 -w &#39;%{http_version}\\n&#39; https://booking.harbourline.lab/</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why distance makes websites slow, even on a fast line</li>
<li>What QUIC adds to UDP, and why it does not stand directly on IP</li>
<li>What somebody on the way can read, and what not</li>
<li>How a connection survives a new address</li>
<li>What to decide about UDP port 443 in a firewall</li>
</ul>
<p>The lab &quot;From HTTP/1.1 to HTTP/3&quot; in module 14 shows the view of the browser. Here you look at the packets below it.</p>
<h2 id="s-counting-round-trips">Counting round trips</h2>
<p>The new server stands overseas. A packet needs 50 ms to get there, and the answer another 50. Such a <strong>round trip</strong> (RTT) takes 100 ms, and no faster line can change that. So the question is how often client and server must wait for each other <strong>before</strong> the first useful byte.</p>
<p>With TCP and TLS 1.3:</p>
<pre><code>client                              server
  |---- SYN -------------------------&gt;|
  |&lt;--- SYN, ACK ---------------------|   1 round trip: connected
  |---- ACK, Client Hello -----------&gt;|
  |&lt;--- Server Hello, certificate ----|   2 round trips: encrypted
  |---- GET / -----------------------&gt;|
  |&lt;--- the page ---------------------|   3 round trips
</code></pre>
<p><code>curl</code> can print these moments, in seconds since the start:</p>
<pre><code>curl -s -o /dev/null -w &#39;%{time_connect} %{time_appconnect} %{time_total}\\n&#39; https://booking.harbourline.lab/
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Variable</th>
<th>The moment when</th>
</tr>
</thead>
<tbody><tr>
<td><code>time_connect</code></td>
<td>the connection of TCP was there</td>
</tr>
<tr>
<td><code>time_appconnect</code></td>
<td>the encryption was ready, and the request could go out</td>
</tr>
<tr>
<td><code>time_total</code></td>
<td>everything had arrived</td>
</tr>
</tbody></table></div>
<p>If you add <code>%{http_version}</code>, you also see which version of HTTP was used.</p>
<h2 id="s-what-quic-does-differently">What QUIC does differently</h2>
<p>QUIC puts both greetings into one. The first packet already carries the Client Hello of TLS. After <strong>one</strong> round trip, the connection is there <strong>and</strong> encrypted. If client and server know each other from before, the client can even send its request together with the first packet. That is called 0-RTT.</p>
<p>Who does which work?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Work</th>
<th>With TCP</th>
<th>With QUIC</th>
</tr>
</thead>
<tbody><tr>
<td>Find the right program</td>
<td>ports of TCP</td>
<td>ports of UDP</td>
</tr>
<tr>
<td>Handshake, order, repeats, speed</td>
<td>TCP, in the kernel</td>
<td>QUIC, in the program</td>
</tr>
<tr>
<td>Encryption</td>
<td>TLS, on top</td>
<td>TLS 1.3, built in, always on</td>
</tr>
<tr>
<td>Many streams next to each other</td>
<td>HTTP/2</td>
<td>QUIC</td>
</tr>
</tbody></table></div>
<p>So UDP itself has not changed. It still promises nothing. All you learned about acknowledgements, repeats and congestion windows is in QUIC again, only one floor higher.</p>
<h3 id="s-why-on-udp">Why on UDP?</h3>
<p>A new transport protocol could stand directly on IP, next to TCP and UDP. It has been tried. But millions of home routers and firewalls only know TCP and UDP, and throw everything else away. And a new kernel takes years to reach everybody. UDP gets through, and a browser is updated in days. That is why Google built QUIC on UDP in 2012. Since 2021 it is a standard, RFC 9000. All large browsers use it, for HTTP/3.</p>
<h2 id="s-reading-the-packets">Reading the packets</h2>
<p>In a recording you meet three kinds:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>In the viewer</th>
<th>When</th>
<th>What you can read</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Initial</strong></td>
<td>the first packets</td>
<td>version, connection IDs, and the Client Hello</td>
</tr>
<tr>
<td><strong>Handshake</strong></td>
<td>certificate and the end of the greeting</td>
<td>version and connection IDs</td>
</tr>
<tr>
<td><strong>Protected Payload</strong></td>
<td>everything afterwards</td>
<td>one connection ID only</td>
</tr>
</tbody></table></div>
<p>The Initial is encrypted too, but the key is made from a number in the same packet. So it protects against accidents, not against readers. That is why the viewer can show the <strong>server name</strong> (SNI) in it. Even the acknowledgements are hidden later. With TCP, everybody on the way sees sequence numbers, windows and flags. With QUIC, nobody does.</p>
<p>The first datagram of the client must carry at least <strong>1200 bytes</strong>. If there is not so much to say, it is filled up with zeros. There are two reasons. It tests whether packets of this size get through. And it stops the amplification that you know from the lab about UDP: until the address of the client is proven, the server may send at most <strong>three times</strong> as much as it has received.</p>
<h2 id="s-a-connection-without-a-fixed-address">A connection without a fixed address</h2>
<p>A TCP connection is its two addresses and two ports. If one of them changes, it is dead, even if nobody has told the other side.</p>
<p>QUIC gives each connection a number of its own, the <strong>connection ID</strong>. The server finds the connection by this number, wherever the packet comes from. It tests the new address with a small question, and goes on.</p>
<pre><code>203.0.113.130:46176  --&gt; ID 7c1e...  &quot;page 1&quot;
     (another address, another port)
198.51.100.140:51022 --&gt; ID 7c1e...  &quot;page 2&quot;     the same connection
</code></pre>
<p>This happens more often than you think. Many routers forget a quiet UDP conversation after a minute or less, and give it a new port. The phone does not even notice.</p>
<p>If the phone <strong>itself</strong> changes, from Wi-Fi to the mobile network, it takes a <strong>fresh</strong> ID. The server has given it some in advance, encrypted. Otherwise somebody on the way could follow a person from network to network by the number.</p>
<h2 id="s-what-it-means-for-the-firewall">What it means for the firewall</h2>
<p>QUIC needs <strong>UDP</strong> port 443, not only TCP. Two places matter:</p>
<ul>
<li><strong>In front of your own server.</strong> Everybody opens 443/tcp, and many forget 443/udp. Nothing breaks, because browsers go back to TCP. The site is only slower, and nobody knows why.</li>
<li><strong>In front of your own people.</strong> Some companies block UDP 443 on purpose. Their security systems can look into TCP connections, but not into QUIC. That is a decision, not a mistake. Websites still work, over TCP.</li>
</ul>
<p>What you still see with QUIC allowed: the addresses, the amount of data, and usually the name of the server. What you do not see: flags like RST and FIN. So a firewall can only guess when a conversation is over.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option of curl</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>--http3</code></td>
<td>tries QUIC, and TCP a moment later. The first that works is used</td>
</tr>
<tr>
<td><code>--http3-only</code></td>
<td>QUIC or nothing. Good for a test</td>
</tr>
</tbody></table></div>
<p>The <code>curl</code> of many Linux systems, also of Ubuntu 24.04, is built without HTTP/3. There, both options give an error. The one in this lab knows them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9000" target="_blank" rel="noopener noreferrer">RFC 9000: QUIC, a UDP-based multiplexed and secure transport</a></li>
<li><a href="https://http3-explained.haxx.se/" target="_blank" rel="noopener noreferrer">HTTP/3 explained, by Daniel Stenberg</a></li>
<li><a href="https://curl.se/docs/http3.html" target="_blank" rel="noopener noreferrer">HTTP/3 in curl</a></li>
</ul>
`,module:"09-tcp-udp"},{schema_version:1,id:"14-case-file",title:"Case file: the helpful port",summary:"A competitor knows the new prices before the customers do. Nobody broke in, and nothing is missing. Read the recording of one night, find the door that was open, close it, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["investigation","port scan","listening services","evidence","firewall","incident response"],objectives:["Read a port scan and a theft in one recording","Follow a port to a program and to a person","Save evidence, then close the door completely","Write a short report"],standards:{mitre_attack:["T1595.001","T1046"],nist:["SP 800-61","SP 800-86"],cis:["Control 4","Control 13","Control 17"]},lesson:"lesson.md",desktop:{machine:"net",apps:["packets","terminal","files01","report","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"Mary needs you",body:"Two customers have the same question: why does the competitor know our prices for 2027? They will only be published tomorrow. The file lies on files01. The firewall team recorded the traffic of last night for us. Please find out what happened.",icon:"report"},files:[{path:"/home/learner/files01.txt",age:0,content:`files01, 192.0.2.20, the file server for customers
================================================
Services that belong to this server (Martin, October 2026)

  Port       Program   For
  22/tcp     sshd      administration
  443/tcp    nginx     the portal for customers
  123/udp    chronyd   the clock

Everything else has no business here.

The recording: /srv/captures/night.pcap, made on the network card of files01
in the night to Wednesday, 18 November 2026.
`}],net:{me:"pc1",title:"The office and the server for customers",about:"files01 stands in the data centre of the provider, with a public address.",lock:!0,ports:!0,captures:[{path:"/srv/captures/night.pcap",on:"files01:eth0",at:"2026-11-18T01:12:00Z",devices:{cust1:{type:"laptop",ip:"203.0.113.140/25",gw:"203.0.113.129",hosts:{"files.harbourline.lab":"192.0.2.20"}},scan1:{type:"laptop",ip:"198.51.100.23/28",gw:"198.51.100.17"},take1:{type:"laptop",ip:"198.51.100.24/28",gw:"198.51.100.17"},swx:{type:"switch"},isp:{type:"internet",ifs:{eth0:{ip:"192.0.2.1/24"},eth1:{ip:"203.0.113.129/25"},eth2:{ip:"198.51.100.17/28"}},hosts:{}},files01:{type:"server",ip:"192.0.2.20/24",gw:"192.0.2.1",services:{"8081":{server:"SimpleHTTP/0.6 Python/3.12.3",paths:{"/":`<title>Directory listing for /</title>
<li><a href="rates-2027.csv">rates-2027.csv</a></li>
<li><a href="todo.txt">todo.txt</a></li>
`,"/rates-2027.csv":{type:"text/csv",body:`route;container20;container40;valid from
North Sea;410;720;2027-01-01
Baltic;455;798;2027-01-01
Biscay;530;905;2027-01-01
Mediterranean;640;1090;2027-01-01
Iceland;715;1240;2027-01-01
`}}},ssh:!0,https:{body:`Customer portal
`}},input:{policy:"deny",rules:[{action:"allow",from:"any",proto:"tcp",port:22},{action:"allow",from:"any",proto:"tcp",port:443},{action:"allow",from:"any",proto:"tcp",port:8081}]}}},cables:[["isp:eth0","files01:eth0",{wan:9e3}],"cust1 isp:eth1","isp:eth2 swx:8","scan1 swx:1","take1 swx:2"],run:["[cust1] curl https://files.harbourline.lab/","wait 31","[scan1] nmap -sS -Pn -n -p 21,22,23,25,53,80,110,143,443,445,1433,3000,3306,3389,5432,5900,6379,8000,8080,8081,8443,8888,9000,9200 192.0.2.20","wait 22","[cust1] curl https://files.harbourline.lab/","wait 74","[take1] curl http://192.0.2.20:8081/","wait 12","[take1] curl http://192.0.2.20:8081/rates-2027.csv","wait 45","[cust1] curl https://files.harbourline.lab/","wait 1"]}],holds:[{host:"198.51.100.24",to:"192.0.2.20",port:8081,n:1,every:1}],devices:{pc1:{type:"pc",at:[90,200],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{files01:"192.0.2.20","files.harbourline.lab":"192.0.2.20"}},sw1:{type:"switch",at:[220,200]},r1:{type:"router",at:[360,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},files01:{type:"server",at:[540,370],ip:"192.0.2.20/24",gw:"192.0.2.1",info:"The file server for customers",beacon:{to:"192.0.2.1",every:60},services:{"8081":{server:"SimpleHTTP/0.6 Python/3.12.3",paths:{"/":`<title>Directory listing for /</title>
<li><a href="rates-2027.csv">rates-2027.csv</a></li>
<li><a href="todo.txt">todo.txt</a></li>
`,"/rates-2027.csv":{type:"text/csv",body:`route;container20;container40;valid from
North Sea;410;720;2027-01-01
Baltic;455;798;2027-01-01
Biscay;530;905;2027-01-01
Mediterranean;640;1090;2027-01-01
Iceland;715;1240;2027-01-01
`},"/todo.txt":`show the folder to the customer on Friday
switch it off again
`}},ssh:!0,https:{body:`Customer portal
`},"69/udp":{name:"tftpd"},"123/udp":{name:"chronyd"}},linux:{world:{admin:!0},stopped:["harbour-sync"],fw:["22/tcp","443/tcp","8081/tcp"],users:[{name:"tyler",full:"Tyler",uid:1004}],procs:[{pid:2841,user:"tyler",cmd:"python3 -m http.server 8081",name:"python3",start:"Nov12",listen:{port:8081}}],files:[{path:"/home/tyler/export/todo.txt",owner:"tyler",age:6,content:`show the folder to the customer on Friday
switch it off again
`},{path:"/home/tyler/export/rates-2027.csv",owner:"tyler",age:6,content:`route;container20;container40;valid from
North Sea;410;720;2027-01-01
Baltic;455;798;2027-01-01
Biscay;530;905;2027-01-01
Mediterranean;640;1090;2027-01-01
Iceland;715;1240;2027-01-01
`}]}},isp:{type:"internet",at:[540,200],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"192.0.2.1/24"}},hosts:{"198.51.100.24":{name:"taker.example",ms:28}}}},cables:["pc1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],["isp:eth1","files01:eth0",{cat:"fibre",len:900,wan:9e3}]]}},report:{title:"Incident report, case 0052",intro:"Short and exact. Write only what the evidence shows.",fields:[{label:"At what time did somebody scan files01? (UTC)",placeholder:"01:..",accept:["/^0?1:12/","/^0?1\\.12/"],wrong:"Look at the time of the first SYN from the scanner. tcpdump shows the time of day."},{label:"From which address was the price list fetched?",placeholder:"IP address",accept:["198.51.100.24"],wrong:"Not the scanner. Look at who sent the GET request."},{label:"Through which port?",placeholder:"port/protocol",accept:["8081/tcp","8081","tcp 8081","tcp/8081","8081 tcp"],wrong:"Look at the destination port of the GET request."},{label:"What was the cause?",options:["A stolen password of Tyler","A test program, open to the whole internet, that nobody switched off again","A hole in nginx","A virus on files01"],accept:["A test program, open to the whole internet, that nobody switched off again"],wrong:"Did anybody need a password or a trick to get the file?"},{label:"What do we know about the two addresses?",options:["They belong to the competitor","They belong to two different attackers","They are neighbours in the same small network. More is not proven","They are forged"],accept:["They are neighbours in the same small network. More is not proven"],wrong:"A report contains only what you can prove. And a forged address never finishes a handshake."},{label:"What does Mary have to know today?",options:["The prices must be treated as known outside, whatever we close now","Nothing, the port is closed","Only the name of the person who is guilty","That the customers told lies"],accept:["The prices must be treated as known outside, whatever we close now"],wrong:"Closing the door does not bring the file back."},{label:"What would have prevented it?",options:["A higher port number","A longer password for the portal","Comparing the listening ports with the list regularly, and opening nothing without an end date","Switching the server off at night"],accept:["Comparing the listening ports with the list regularly, and opening nothing without an end date"],wrong:"The program ran for six days. Who could have noticed it, and how?"}],success:"Case closed. Mary publishes the prices today, one day early. Tyler has written the new rule himself: no test without an end date."},checks:[{id:"open",title:"Read `~/files01.txt`. Then open the recording `/srv/captures/night.pcap` in the Packet Viewer, or read it with tcpdump",type:"simulated_state",condition:"pk.file == /srv/captures/night.pcap || typed(/tcpdump .*night\\.pcap/)",see:{t:"The case",id:"s-the-case"},near:[],hints:["<code>cat files01.txt</code> shows the list of the services.","In the Packet Viewer: File, Open, then <code>/srv/captures/night.pcap</code>.","In the terminal it also works: <code>tcpdump -n -r /srv/captures/night.pcap | less</code>"],learnHtml:"Begin with what should be there. Then you see what should not.",answer:{cmds:["cat files01.txt","tcpdump -n -r /srv/captures/night.pcap"]},titleHtml:"Read <code>~/files01.txt</code>. Then open the recording <code>/srv/captures/night.pcap</code> in the Packet Viewer, or read it with tcpdump"},{id:"scan",title:"Somebody knocked at many ports within a second. From which address?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.23"],see:{t:"Three questions to a recording",id:"s-three-questions-to-a-recording"},near:[{k:"ans",v:"203.0.113.140",html:"That is a customer. He goes only to port 443, again and again."},{k:"ans",v:"198.51.100.24",html:"He comes later, and only to one port. Who asked for many ports?"},{k:"ans",v:"192.0.2.20",html:"That is files01, the server itself."}],hints:["The first step of each handshake is a SYN without ACK. Filter for that.","<code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>. Look at the column Source, and at the ports.","One address sends dozens in a moment: <strong>198.51.100.23</strong>"],learnHtml:"Do not read every line. Ask the first question: who knocks at many doors?",answer:{v:"198.51.100.23"},titleHtml:"Somebody knocked at many ports within a second. From which address?"},{id:"found",title:"How many ports did this scan find **open**?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Three questions to a recording",id:"s-three-questions-to-a-recording"},near:[{k:"ans",v:"24",html:"That is how many he tried. How many answered?"},{k:"ans",v:"21",html:"Those are the ones that stayed silent. How many answered with SYN, ACK?"}],hints:["<code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 1</code> shows all doors that opened. Count only the answers to the scanner.","Add <code>&amp;&amp; ip.dst == 198.51.100.23</code>","There are <strong>3</strong>"],learnHtml:"The second question: what did he find? An open port answers with SYN, ACK.",answer:{v:"3"},titleHtml:"How many ports did this scan find <strong>open</strong>?"},{id:"odd",title:"Compare them with the list in `~/files01.txt`. Which open port does not belong on this server?",type:"answer_submitted",prompt:"Port",accept:["8081","8081/tcp","tcp 8081"],see:{t:"The case",id:"s-the-case"},near:[{k:"ans",v:"22",html:"That is sshd, for the administrators. It is in the list."},{k:"ans",v:"443",html:"That is the portal. It is in the list."}],hints:["Which port numbers stand on the left of the arrow in these three packets?","22 is ssh and 443 is the portal. Both are in the list.","The third one is <strong>8081</strong>"],learnHtml:"Put your list next to the result. Two of the three are expected.",answer:{v:"8081"},titleHtml:"Compare them with the list in <code>~/files01.txt</code>. Which open port does not belong on this server?"},{id:"taker",title:"A minute and a half later, somebody came straight to this port. From which address?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.24"],see:{t:"Three questions to a recording",id:"s-three-questions-to-a-recording"},near:[{k:"ans",v:"198.51.100.23",html:"That is the scanner. Look further down, more than a minute later."}],hints:["Filter: <code>tcp.port == 8081</code>","The scanner is in this list as well. Look at the packets that come much later.","It is the neighbour of the scanner: <strong>198.51.100.24</strong>"],learnHtml:"The third question: who came back? He knew where to go. No searching, one port, one visit.",answer:{v:"198.51.100.24"},titleHtml:"A minute and a half later, somebody came straight to this port. From which address?"},{id:"file",title:"Which file did this visitor take with him?",type:"answer_submitted",prompt:"Name of the file",accept:["rates-2027.csv","/rates-2027.csv"],see:{t:"Three questions to a recording",id:"s-three-questions-to-a-recording"},near:[{k:"ans",v:"todo.txt",html:"That was in the folder as well, but he did not ask for it."},{k:"ans",v:"/",html:"That was the first look, at the list of the folder. What did he ask for next?"}],hints:["Filter: <code>http.request</code>","There are two requests. The first one looks around, the second one takes something.","<strong>rates-2027.csv</strong>"],learnHtml:"This port spoke plain HTTP. Bad for Harbourline, good for you: you can read everything.",answer:{v:"rates-2027.csv"},titleHtml:"Which file did this visitor take with him?"},{id:"program",title:"Now the server itself. Which program listens on this port on `files01`, today, still?",detail:"The password for sudo is `shellschool`",type:"answer_submitted",prompt:"Program",accept:["python3","python","python3 -m http.server","python3 -m http.server 8081"],see:{t:"From the port to the person",id:"s-from-the-port-to-the-person"},near:[{k:"ans",v:"http.server",html:"That is a part of it. What is the program called in the column Process?"},{k:"cmd",re:"^ss -tlnp",fl:"",html:"Without root, you do not see the programs of other people. Put <code>sudo</code> in front."}],hints:["<code>ss</code> with the options for TCP, listening, numbers and programs, and with <code>sudo</code>.","<code>sudo ss -tlnp</code>","In the line with 8081 stands <strong>python3</strong>"],learnHtml:"Now go to the window files01. Is the door still open? Which program holds it?",answer:{v:"python3"},titleHtml:"Now the server itself. Which program listens on this port on <code>files01</code>, today, still?",detailHtml:"The password for sudo is <code>shellschool</code>"},{id:"person",title:"Under whose account does it run?",type:"answer_submitted",prompt:"Account",accept:["tyler"],see:{t:"From the port to the person",id:"s-from-the-port-to-the-person"},near:[{k:"ans",v:"root",html:"Look at the line with python3. Who started that one?"},{k:"ans",v:"www-data",html:"That is nginx. Look at the line with python3."}],hints:["The PID stands next to the name: pid=2841.","<code>ps -o user,pid,start,cmd -p 2841</code>","The first column, USER: <strong>tyler</strong>. If you want to know why, look into his folder: <code>cat /home/tyler/export/todo.txt</code>"],learnHtml:"The program has a number, the PID. With it, you find the account and the start time.",answer:{v:"tyler"},titleHtml:"Under whose account does it run?"},{id:"other",title:"Your list has another gap: a **UDP** service on `files01` is not in it either. Which port?",type:"answer_submitted",prompt:"Port",accept:["69","69/udp","udp 69"],see:{t:"If you find more",id:"s-if-you-find-more"},near:[{k:"ans",v:"123",html:"That is chronyd, the clock. It is in the list."},{k:"ans",v:"161",html:"That would be SNMP. It is not running here. Look again."}],hints:["The same command, with <code>u</code> instead of <code>t</code>: <code>sudo ss -ulnp</code>","123 is the clock, and it is in the list.","The other one is TFTP, port <strong>69</strong>. The firewall does not let anybody in from outside. Write it down, and ask Martin."],learnHtml:"You have looked at TCP only, because the case was about TCP. UDP has open ports too, and they are forgotten even more often.",answer:{v:"69"},titleHtml:"Your list has another gap: a <strong>UDP</strong> service on <code>files01</code> is not in it either. Which port?"},{id:"save",title:"Somebody is connected at this moment. Save the evidence before you touch anything: write the output of `sudo ss -tanp` into the file `evidence.txt` in your home folder on `files01`",type:"simulated_state",condition:"fileLike(files01:/home/learner/evidence.txt, /198\\.51\\.100\\.24/) && fileLike(files01:/home/learner/evidence.txt, /8081/)",see:{t:"Save, then stop",id:"s-save-then-stop"},near:[{k:"if",cond:"fileLike(files01:/home/learner/evidence.txt, /LISTEN/) && !fileLike(files01:/home/learner/evidence.txt, /198\\.51\\.100\\.24/)",html:"Only the waiting sockets are in the file, not the connections. Take <code>-tanp</code>, with <code>a</code> for all."},{k:"if",cond:"nolisten(files01, 8081)",html:"You have already ended the program, and the connection is gone. Start this lab again if you want to do it in the right order."}],hints:["The sign <code>&gt;</code> writes the output of a command into a file.","In the window files01: <code>sudo ss -tanp &gt; evidence.txt</code>","Look into it with <code>cat evidence.txt</code>."],learnHtml:"Look at <code>sudo ss -tnp</code>. There he is, connected, at this moment. When you end the program, this line is gone for ever. So write it down first.",answer:{cmds:["[files01] sudo ss -tanp > evidence.txt"]},titleHtml:"Somebody is connected at this moment. Save the evidence before you touch anything: write the output of <code>sudo ss -tanp</code> into the file <code>evidence.txt</code> in your home folder on <code>files01</code>"},{id:"close",title:"Now close the door completely: end the program, and delete its rule in the firewall",type:"simulated_state",condition:'nolisten(files01, 8081) && !devLike(files01, /"port":"8081"/) && !conn(files01, 198.51.100.24, 8081) && reach(pc1, files01, 443) && noreach(pc1, files01, 8081)',see:{t:"Save, then stop",id:"s-save-then-stop"},near:[{k:"cmd",re:"^kill",fl:"",html:"The program belongs to tyler. Only root may end it: put <code>sudo</code> in front."},{k:"if",cond:'nolisten(files01, 8081) && devLike(files01, /"port":"8081"/)',html:"The program is gone, but the firewall still lets everybody through. <code>sudo ufw delete allow 8081/tcp</code>"},{k:"if",cond:'listen(files01, 8081) && !devLike(files01, /"port":"8081"/)',html:"The rule is gone, but the program still runs, and open connections go on. <code>sudo kill 2841</code>"},{k:"if",cond:"noreach(pc1, files01, 443)",html:"Now the customers are locked out as well. Look at <code>sudo ufw status</code>. The rules for 22 and 443 must stay."}],hints:["End the program with <code>sudo kill</code> and its number.","<code>sudo kill 2841</code>","Then the rule: <code>sudo ufw delete allow 8081/tcp</code>"],learnHtml:"Two steps belong together: the program and the rule. If you forget the second one, the door only waits for the next program.",answer:{cmds:["[files01] sudo kill 2841","[files01] sudo ufw delete allow 8081/tcp"]},titleHtml:"Now close the door completely: end the program, and delete its rule in the firewall"},{id:"look",title:"Check it from outside, with your own scan of the ports 22, 443 and 8081. Which state does nmap show for 8081 now?",type:"answer_submitted",prompt:"State",accept:["filtered"],see:{t:"Save, then stop",id:"s-save-then-stop"},near:[{k:"ans",v:"closed",html:"Closed would mean that files01 answers &quot;no&quot;. Look again at what nmap writes."},{k:"ans",v:"open",html:"Then the door is not closed yet. Scan once more, after you have ended the program and deleted the rule."}],hints:["In your own terminal: <code>nmap</code> with the three ports.","<code>nmap -p 22,443,8081 files01</code>","22 and 443 are open, 8081 is <strong>filtered</strong>"],learnHtml:"The server says that all is well. Now ask from outside, as a stranger would.",answer:{v:"filtered"},titleHtml:"Check it from outside, with your own scan of the ports 22, 443 and 8081. Which state does nmap show for 8081 now?"},{id:"rep",title:"Submit the incident report",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["Everything stands in the recording and in your answers above.","The time: <code>tcpdump -n -r /srv/captures/night.pcap | grep 100.23 | head -1</code> shows it at the beginning of the line.","Write only what is proven. An address is not a person."],learnHtml:"Now write it down, so that Mary can decide. She has not seen a single packet.",answer:{steps:["Write only what is proven.","An address is not a person."]},titleHtml:"Submit the incident report"}],flags:[],quiz:[{id:"q1",prompt:"Port 8081 was open for six days before the scan. Why did it take a scan to find it?",options:["The firewall reports every new rule to the scanners","Python had announced it to the scanner","Port 8081 is secret","It was not hidden at all, somebody only had to ask"],correct:3,explanation:"Scanners knock at every address on the internet, all day. A port that is open will be found, usually within hours.",promptHtml:"Port 8081 was open for six days before the scan. Why did it take a scan to find it?",optionsHtml:["The firewall reports every new rule to the scanners","Python had announced it to the scanner","Port 8081 is secret","It was not hidden at all, somebody only had to ask"],explHtml:"Scanners knock at every address on the internet, all day. A port that is open will be found, usually within hours."},{id:"q2",prompt:"Why save the output of `ss` before you end the program?",options:["Otherwise the firewall deletes the log","ss works only once","The connections and the process are gone afterwards","It makes the server faster"],correct:2,explanation:"Sockets live in memory. When the program ends, nobody can say any more who was connected.",promptHtml:"Why save the output of <code>ss</code> before you end the program?",optionsHtml:["Otherwise the firewall deletes the log","ss works only once","The connections and the process are gone afterwards","It makes the server faster"],explHtml:"Sockets live in memory. When the program ends, nobody can say any more who was connected."},{id:"q3",prompt:"In the recording, 21 ports gave no answer at all. What does that show?",options:["These ports were open","The scanner made a mistake","A firewall dropped the packets","The server was switched off for a moment"],correct:2,explanation:"A closed port answers with RST. Silence, and the scanner asks a second time, means: filtered.",promptHtml:"In the recording, 21 ports gave no answer at all. What does that show?",optionsHtml:["These ports were open","The scanner made a mistake","A firewall dropped the packets","The server was switched off for a moment"],explHtml:"A closed port answers with RST. Silence, and the scanner asks a second time, means: filtered."},{id:"q4",prompt:"You end the program, but leave the firewall rule for 8081. What is the danger?",options:["The next program that uses this port is open to the internet at once","None at all","ufw stops working","The rule opens port 443 as well"],correct:0,explanation:"A rule without a service is a door that waits for somebody to build a room behind it.",promptHtml:"You end the program, but leave the firewall rule for 8081. What is the danger?",optionsHtml:["The next program that uses this port is open to the internet at once","None at all","ufw stops working","The rule opens port 443 as well"],explHtml:"A rule without a service is a door that waits for somebody to build a room behind it."},{id:"q5",prompt:"The portal on 443 could not be read in the recording, port 8081 could. Why?",options:["Only customers may record port 443, everybody else sees nothing but random numbers","443 uses TLS, 8081 spoke plain HTTP","The recording was damaged at these places, and the packets had to be guessed","8081 is above 1024"],correct:1,explanation:"This time it helped you. But everybody on the way could have read the prices too.",promptHtml:"The portal on 443 could not be read in the recording, port 8081 could. Why?",optionsHtml:["Only customers may record port 443, everybody else sees nothing but random numbers","443 uses TLS, 8081 spoke plain HTTP","The recording was damaged at these places, and the packets had to be guessed","8081 is above 1024"],explHtml:"This time it helped you. But everybody on the way could have read the prices too."}],groups:[{title:"The night",checks:["open","scan","found","odd","taker","file"]},{title:"The server",checks:["program","person","other"]},{title:"Close it",checks:["save","close","look","rep"]}],walk:`<ol>
<li><code>cat files01.txt</code>, then Packet Viewer: File, Open, <code>/srv/captures/night.pcap</code></li>
<li>Filter <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code>, and look at the sources</li>
<li>Filter <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 1 &amp;&amp; ip.dst ==</code> the address of the scanner</li>
<li>Compare the ports with <code>files01.txt</code></li>
<li>Filter <code>tcp.port ==</code> this port, and look for a later visitor</li>
<li>Filter <code>http.request</code></li>
<li>files01: <code>sudo ss -tlnp</code></li>
<li>files01: <code>ps -o user,pid,start,cmd -p</code> and the PID</li>
<li>files01: <code>sudo ss -ulnp</code>, and compare with the list again</li>
<li>files01: <code>sudo ss -tanp &gt; evidence.txt</code></li>
<li>files01: <code>sudo kill</code> and the PID, <code>sudo ufw status numbered</code>, <code>sudo ufw delete</code> and the number</li>
<li><code>nmap -p 22,443,8081 files01</code></li>
<li>Fill in the report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to use everything from this module in one investigation</li>
<li>How to get from a packet to a port, to a program, and to a person</li>
<li>What to save before you change anything</li>
<li>How to close a door completely, and how to prove it</li>
<li>How to write what you know, and not more</li>
</ul>
<h2 id="s-the-case">The case</h2>
<p>Harbourline has a file server for customers, <strong>files01</strong>. The prices for 2027 lie on it, and they are not public yet. Now the competitor offers the same routes, always five euros cheaper. No alarm has rung, no password was changed, nothing is missing.</p>
<p>&quot;Nobody broke in&quot; can be true. Sometimes nobody has to.</p>
<p>You have a recording from the network card of files01, access to the server, and a list of the services that belong there. All programs and commands are known to you. This lesson only gives you the way.</p>
<h2 id="s-three-questions-to-a-recording">Three questions to a recording</h2>
<p>A night on a server is thousands of packets, most of them harmless. Do not read them from top to bottom. Ask.</p>
<p><strong>1. Who knocks at many doors?</strong> One address, many destination ports, nearly no data. That is a scan.</p>
<pre><code>tcpdump -n -r night.pcap &#39;tcp[tcpflags] == tcp-syn&#39;     only first steps of the handshake
</code></pre>
<p><strong>2. What did he find?</strong> Look at the answers. They are the same for you as for him:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Answer of the server</th>
<th>The port is</th>
</tr>
</thead>
<tbody><tr>
<td>SYN, ACK</td>
<td>open</td>
</tr>
<tr>
<td>RST, ACK</td>
<td>closed</td>
</tr>
<tr>
<td>nothing, and the scanner asks again</td>
<td>filtered by a firewall</td>
</tr>
</tbody></table></div>
<p><strong>3. Who came back?</strong> A scan alone is no theft. Every address on the internet is scanned many times a day. It becomes interesting when somebody comes a little later and goes <strong>straight</strong> to one of the open doors. Often it is another address. One machine searches, another one takes.</p>
<p>In the Packet Viewer:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter or menu</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td>Statistics, Conversations</td>
<td>who talked to whom, and how much</td>
</tr>
<tr>
<td><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 1</code></td>
<td>all doors that opened</td>
</tr>
<tr>
<td><code>tcp.port == 8443</code></td>
<td>everything at one port (this number is an example)</td>
</tr>
<tr>
<td><code>http.request</code></td>
<td>what was asked for, if it was not encrypted</td>
</tr>
<tr>
<td>right-click, Follow, TCP Stream</td>
<td>the whole conversation as text</td>
</tr>
</tbody></table></div>
<p>Not everybody in the recording is a suspect. Customers use the portal at night as well. Their traffic goes to port 443 and is encrypted.</p>
<h2 id="s-from-the-port-to-the-person">From the port to the person</h2>
<p>The recording is from last night. The server is now. Is the door still open?</p>
<ol>
<li><code>sudo ss -tulnp</code> shows all listening sockets with their program and its number (PID). Compare each line with the list. What is not on the list needs an explanation.</li>
<li><code>ps -o user,pid,start,cmd -p PID</code> shows the account, the start time and the whole command.</li>
<li>The home folder of the account often tells you why. People leave notes.</li>
</ol>
<p>A listening socket on <code>0.0.0.0</code> can be reached over every network card. If it had been bound to <code>127.0.0.1</code>, only the server itself could have used it, and this case would not exist.</p>
<p>The usual result is not a clever attacker. It is a helpful colleague who wanted to show something quickly. That is no reason to be loud. If people are afraid, they tell you nothing the next time.</p>
<h3 id="s-if-you-find-more">If you find more</h3>
<p>While searching for one thing, you often find another. Write it down and ask who is responsible. But do not mix it into the case, and do not switch it off without a word. Perhaps a machine in the harbour needs it.</p>
<h2 id="s-save-then-stop">Save, then stop</h2>
<p>As soon as you end a program, its sockets are gone, and with them the answer to the question who was connected. So first:</p>
<pre><code>sudo ss -tanp &gt; evidence.txt
</code></pre>
<p>In a real case, note the time and the clock as well, copy the logs, and calculate a hash of the files. Then act, in this order:</p>
<ol>
<li><strong>End the program.</strong> <code>sudo kill PID</code>. Its open connections end with it.</li>
<li><strong>Delete the rule</strong> in the firewall. <code>sudo ufw status numbered</code>, <code>sudo ufw delete NUMBER</code>, or <code>sudo ufw delete allow 8081/tcp</code>. Without this step, the next program on this port is open to everybody again.</li>
<li><strong>Look for the way back.</strong> Does a service, a cron job or a login script start it again?</li>
<li><strong>Check from outside.</strong> What you see on the server is only half of the truth. Scan it from another computer, as the attacker would. Scan only systems that you are allowed to test. Mary has given you this order for files01.</li>
</ol>
<h2 id="s-the-report">The report</h2>
<p>A closed port does not bring a file back. Whoever is responsible has to know <strong>what</strong> is outside, <strong>since when</strong>, and what is <strong>not</strong> certain. An address is not a person. &quot;The file was sent to 198.51.100.24 at 01:14&quot; is a fact. &quot;The competitor has stolen it&quot; is not, even if everybody thinks so.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, Incident Response Recommendations</a></li>
<li><a href="https://attack.mitre.org/techniques/T1595/001/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1595.001, Scanning IP Blocks</a></li>
<li><a href="https://docs.python.org/3/library/http.server.html" target="_blank" rel="noopener noreferrer">http.server, Python documentation: &quot;not recommended for production&quot;</a></li>
</ul>
`,module:"09-tcp-udp"}]};export{o as default};
