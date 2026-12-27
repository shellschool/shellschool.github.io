import"./chunk.JYSITELL.js";var o={id:"11-protocols",number:11,title:"Common protocols",tagline:"Read, use and protect the languages that every company network speaks, from file transfer and mail to remote desktops.",skills:["FTP and SFTP","SSH and host keys","Telnet","SMTP","SPF, DKIM and DMARC","IMAP and POP3","SMB","NFS","SNMP","LDAP","RDP and VNC","NTP and syslog","STARTTLS and certificates"],summary:"Every service in a network speaks a protocol. You talk to sixteen of them, first by hand, then with the usual tools. You see in recordings what a stranger on the way can read, you find the settings that let strangers in, and you replace the old languages by safe ones without locking anybody out.",qc:[18,18,18,14,9,9,5],labs:[{schema_version:1,id:"01-ftp",title:"FTP: two connections and a password",summary:"The oldest way to move files is still in use, and it hides nothing. Log in, move files, find a password in a recording, and send the uninvited guests of an open server home.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["ftp","control connection","passive mode","anonymous access","plain text"],objectives:["Use an FTP server with the usual client and by hand","Tell the control connection from the data connection","Explain active and passive mode","Show what a stranger can read","Close anonymous access and prove it"],standards:{mitre_attack:["T1040","T1078","T1105"],cwe:["CWE-319"],nist:["SP 800-52"],cis:["Control 3","Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","files01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"The old file server",body:"Martin: files01 still speaks FTP, because some shipping agents know nothing else. Please get to know it. And something is odd: the disk fills up at night. Have a look at who puts files there.",icon:"report"},net:{me:"pc1",title:"The office and an old file server",about:"files01 can be reached from the office and from the internet, because the shipping agents need it.",lock:!0,ports:!0,captures:[{path:"/srv/captures/morning.pcap",on:"files01:eth0",at:"2026-11-18T07:31:00Z",run:["[pc2] ftp -n files01 <<< 'user paige Blue-Heron-7\\nls\\nget berths.csv\\nbye'"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer. Its firewall refuses every connection that comes from outside",hosts:{files01:"10.20.4.30",pc2:"10.20.4.22"},input:{policy:"deny",rules:[{action:"allow",from:"any",proto:"icmp"},{action:"reject",from:"any",proto:"tcp"}]}},pc2:{type:"pc",at:[90,300],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{files01:"10.20.4.30"}},sw1:{type:"switch",at:[260,195]},r1:{type:"router",at:[610,195],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router to the internet"},files01:{type:"server",at:[430,330],ip:"10.20.4.30/24",gw:"10.20.4.1",info:"The old file server. It speaks FTP",run:[{vsftpd:{users:{paige:"Blue-Heron-7"}}}],linux:{files:[{path:"/home/learner/manifest.csv",owner:"learner",content:`container;route;weight
HLXU 2210457;Baltic;18400
HLXU 2210461;North Sea;9100
`},{path:"/home/paige/berths.csv",owner:"paige",content:`week;pier;ship
47;4;Ardent Tern
48;2;Kestrel
`},{path:"/srv/ftp/pub",dir:!0,owner:"root"},{path:"/srv/ftp/pub/tides.txt",owner:"root",content:`Tides at pier 4, November 2026
18 Nov  high 03:12  low 09:25  high 15:40  low 21:51
19 Nov  high 04:20  low 10:38  high 16:49  low 23:02
`},{path:"/srv/ftp/incoming",dir:!0,owner:"ftp",mode:"777"},{path:"/srv/ftp/incoming/film-2026-part1.rar",owner:"ftp",mode:"600",binary:!0,content:"Rar!%NOISE3%"},{path:"/srv/ftp/incoming/film-2026-part2.rar",owner:"ftp",mode:"600",binary:!0,content:"Rar!%NOISE4%"},{path:"/etc/vsftpd.conf",owner:"root",age:900,content:`# Example config file /etc/vsftpd.conf
#
# Run standalone
listen=YES
listen_ipv6=NO
#
# Allow anonymous FTP?
anonymous_enable=YES
# Strangers may put files into /incoming. Set in 2019, for the agents
anon_upload_enable=YES
anon_root=/srv/ftp
#
# Uncomment this to allow local users to log in.
local_enable=YES
#
# Uncomment this to enable any form of FTP write command.
write_enable=YES
local_umask=022
#
xferlog_enable=YES
#
# Ports for passive data connections, for the firewall
#pasv_min_port=40000
#pasv_max_port=40050
#
pam_service_name=vsftpd
ssl_enable=NO
`},{path:"/var/log/vsftpd.log",owner:"root",mode:"640",group:"adm",content:`Tue Nov 17 14:02:11 2026 [pid 8411] CONNECT: Client "10.20.4.22"
Tue Nov 17 14:02:12 2026 [pid 8411] [paige] OK LOGIN: Client "10.20.4.22"
Tue Nov 17 14:02:40 2026 [pid 8411] [paige] OK UPLOAD: Client "10.20.4.22", "/home/paige/berths.csv", 59 bytes, 41.20Kbyte/sec
Tue Nov 17 22:17:03 2026 [pid 8502] CONNECT: Client "203.0.113.60"
Tue Nov 17 22:17:04 2026 [pid 8502] [ftp] OK LOGIN: Client "203.0.113.60", anon password "agent@tidefreight.example"
Tue Nov 17 22:17:21 2026 [pid 8502] [ftp] OK DOWNLOAD: Client "203.0.113.60", "/pub/tides.txt", 137 bytes, 88.12Kbyte/sec
Wed Nov 18 02:44:50 2026 [pid 8533] CONNECT: Client "198.51.100.77"
Wed Nov 18 02:44:51 2026 [pid 8533] [ftp] OK LOGIN: Client "198.51.100.77", anon password "mozilla@example.com"
Wed Nov 18 02:58:12 2026 [pid 8533] [ftp] OK UPLOAD: Client "198.51.100.77", "/incoming/film-2026-part1.rar", 734003200 bytes, 921.40Kbyte/sec
Wed Nov 18 03:12:47 2026 [pid 8533] [ftp] OK UPLOAD: Client "198.51.100.77", "/incoming/film-2026-part2.rar", 734003200 bytes, 904.77Kbyte/sec
`}]}},isp:{type:"internet",at:[610,60],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{}}},cables:["pc1 sw1","pc2 sw1","files01 sw1","sw1:8 r1:eth0","r1:eth1 isp:eth0"]}},checks:[{id:"banner",title:"Knock at port 21 of `files01` with `nc`. Which program answers there, and in which version?",type:"answer_submitted",prompt:"Name and version",accept:["vsFTPd 3.0.5","vsftpd 3.0.5","(vsFTPd 3.0.5)","220 (vsFTPd 3.0.5)","vsftpd"],see:{t:"The control connection",id:"s-the-control-connection"},near:[{k:"ans",v:"220",html:"That is the number of the answer. The name of the program stands behind it."},{k:"ans",v:"ftp",html:"That is the protocol. Which program speaks it here?"}],hints:["<code>nc</code> opens a plain connection. The port of FTP is 21.","<code>nc -w 1 files01 21 &lt; /dev/null</code> ends by itself after a second.","The line is <code>220 (vsFTPd 3.0.5)</code>. The answer is <strong>vsFTPd 3.0.5</strong>"],learnHtml:"An FTP server speaks first. The greeting is called a banner. It is meant for people, but programs and attackers read it as well.",answer:{v:"vsFTPd 3.0.5"},titleHtml:"Knock at port 21 of <code>files01</code> with <code>nc</code>. Which program answers there, and in which version?"},{id:"anon",title:"Log in to `files01` with the program `ftp`, as the user `anonymous`. Any password works",type:"simulated_state",condition:'ftp-login == "files01 anonymous"',see:{t:"Logging in",id:"s-logging-in"},near:[{k:"if",cond:'ftp-login == "files01 learner"',html:"You are logged in with your own name. Type <code>bye</code> and begin again, with <code>anonymous</code>."}],hints:["<code>ftp files01</code> starts the client. It asks for a name first.","Type <code>anonymous</code>, and any word as the password.","Look around with <code>ls</code>. You end the session with <code>bye</code>."],learnHtml:"Many old servers have an account for everybody, with the name anonymous. The password is not checked. People used to type their mail address, out of politeness.",answer:{cmds:["ftp files01","anonymous","bye"]},titleHtml:"Log in to <code>files01</code> with the program <code>ftp</code>, as the user <code>anonymous</code>. Any password works"},{id:"tides",title:"Fetch the file `tides.txt` from the folder `pub` to your computer, then end the session with `bye`",type:"simulated_state",condition:"has(/home/learner/tides.txt, /high 03:12/)",see:{t:"Commands of the client",id:"s-commands-of-the-client"},near:[{k:"cmd",re:"^cat tides",fl:"",html:"<code>cat</code> is a command of your shell. In the client, take <code>get tides.txt</code>, then <code>bye</code>, and only then <code>cat tides.txt</code>."},{k:"cmd",re:"^cp ",fl:"",html:"<code>cp</code> copies only on one computer. Between two computers, the client needs <code>get</code>."}],hints:["<code>cd pub</code> goes into the folder on the server, <code>ls</code> shows it.","<code>get tides.txt</code> fetches the file. It lands in the folder in which you started ftp.","The complete way: <code>ftp files01</code>, <code>anonymous</code>, any password, <code>cd pub</code>, <code>get tides.txt</code>, <code>bye</code>"],learnHtml:"Inside the client, the commands are those of the program ftp, not of your shell. <code>ls</code> and <code>cd</code> move on the server, <code>get</code> brings a file to you.",answer:{cmds:["ftp files01","anonymous","cd pub","get tides.txt","bye"]},titleHtml:"Fetch the file <code>tides.txt</code> from the folder <code>pub</code> to your computer, then end the session with <code>bye</code>"},{id:"put",title:"Now log in with your own name, `learner`, and send your file `welcome.txt` to `files01` under the name `hello.txt`",detail:"Your password is `shellschool`",type:"simulated_state",condition:"fileLike(files01:/home/learner/hello.txt, /training network/)",see:{t:"Commands of the client",id:"s-commands-of-the-client"},near:[{k:"cmd",re:"^put welcome.txt$",fl:"",html:"The file has kept its name. Send it once more, with the new name behind it: <code>put welcome.txt hello.txt</code>"},{k:"if",cond:'ftp-login == "files01 anonymous"',html:"As anonymous you may not write here. Log in as <code>learner</code>."}],hints:["This time type <code>learner</code> as the name. The password stays invisible while you type.","<code>put welcome.txt hello.txt</code>","<code>ftp files01</code>, <code>learner</code>, the password <code>shellschool</code>, <code>put welcome.txt hello.txt</code>, <code>bye</code>"],learnHtml:"The other direction is <code>put</code>. A second word gives the file a new name on the other side.",answer:{cmds:["ftp files01","learner","put welcome.txt hello.txt","bye"]},titleHtml:"Now log in with your own name, <code>learner</code>, and send your file <code>welcome.txt</code> to <code>files01</code> under the name <code>hello.txt</code>",detailHtml:"Your password is <code>shellschool</code>"},{id:"open",title:"Paige used FTP this morning, and somebody recorded it. Open `/srv/captures/morning.pcap` in the Packet Viewer and show only the FTP conversation",detail:"The display filter is `ftp`",type:"simulated_state",condition:"pk.file == /srv/captures/morning.pcap && pk.filter ~ /^\\(?ftp\\b/",see:{t:"What a stranger can read",id:"s-what-a-stranger-can-read"},near:[{k:"if",cond:"pk.file == /srv/captures/morning.pcap",html:"The file is open. Now type <code>ftp</code> into the filter line above the list, and press Enter."}],hints:["In the Packet Viewer: File, Open, <code>/srv/captures/morning.pcap</code>.","Type <code>ftp</code> into the line for the display filter and press Enter.","You see questions (Request) and answers (Response), line by line."],learnHtml:"You are now the stranger on the way. A recording of the network card of files01 is enough.",answer:{steps:["You see questions (Request) and answers (Response), line by line."]},titleHtml:"Paige used FTP this morning, and somebody recorded it. Open <code>/srv/captures/morning.pcap</code> in the Packet Viewer and show only the FTP conversation",detailHtml:"The display filter is <code>ftp</code>"},{id:"secret",title:"What is the password of Paige?",type:"answer_submitted",prompt:"Password",accept:["Blue-Heron-7","PASS Blue-Heron-7"],exact_case:!0,see:{t:"What a stranger can read",id:"s-what-a-stranger-can-read"},near:[{k:"ans",v:"paige",html:"That is her name. The password comes one request later."},{k:"ans",v:"blue-heron-7",html:"Almost. Passwords care about capital letters."}],hints:["The command USER carries the name, PASS carries the password.","Click on the line <code>Request: PASS ...</code>, or right-click and choose Follow, then TCP Stream.","The password is <strong>Blue-Heron-7</strong>"],learnHtml:"Read the conversation like a chat. The second request is the interesting one. This is no trick and no attack: FTP shows it to everybody.",answer:{v:"Blue-Heron-7"},titleHtml:"What is the password of Paige?"},{id:"data",title:"The table with the ships did not travel through port 21. Which packet type does the Packet Viewer show for it in the column Protocol?",detail:"Clear the filter, or use `ftp-data`",type:"answer_submitted",prompt:"Protocol",accept:["FTP-DATA","ftp data","ftpdata"],see:{t:"Two connections",id:"s-two-connections"},near:[{k:"ans",v:"ftp",html:"That is the control connection, with the commands. Look for the packet with the table inside."},{k:"ans",v:"tcp",html:"The empty packets of the second connection are plain TCP. Find the one that carries the list."}],hints:["Delete the filter, so that you see all packets again.","Look for a packet that comes directly after <code>150 Here comes the directory listing</code>.","In the column Protocol stands <strong>FTP-DATA</strong>"],learnHtml:"The commands go to port 21. For the content, both sides open a second connection, use it once, and close it again.",answer:{v:"FTP-DATA"},titleHtml:"The table with the ships did not travel through port 21. Which packet type does the Packet Viewer show for it in the column Protocol?",detailHtml:"Clear the filter, or use <code>ftp-data</code>"},{id:"port",title:"By hand: the server of a shipping agent answers `227 Entering Passive Mode (203,0,113,60,156,71).` On which port does it wait for the data connection?",type:"answer_submitted",prompt:"Port number",accept:["40007"],see:{t:"Active and passive",id:"s-active-and-passive"},near:[{k:"ans",v:"15671",html:"Do not write them side by side. The first number counts 256 times."},{k:"ans",v:"227",html:"That is the number of the answer. The port is hidden in the last two numbers in the brackets."}],hints:["The last two numbers are the port. The first of them counts 256 times.","156 * 256 + 71","39936 + 71 = <strong>40007</strong>"],learnHtml:"The old answer to PASV writes an address and a port as six numbers with commas. Four for the address, two for the port.",answer:{v:"40007"},titleHtml:"By hand: the server of a shipping agent answers <code>227 Entering Passive Mode (203,0,113,60,156,71).</code> On which port does it wait for the data connection?"},{id:"active",title:"Switch your client to active mode and ask for a list. The firewall of your computer refuses connections from outside, so it cannot work",detail:"Log in as `learner`, then `passive`, then `ls`",type:"simulated_state",condition:"said(/^(ls|dir)/, /425 Failed to establish/)",see:{t:"Active and passive",id:"s-active-and-passive"},near:[{k:"cmd",re:"^passive$",fl:"",html:"The mode is changed. Now ask for something: <code>ls</code>"}],hints:["Log in as <code>learner</code>. The command <code>passive</code> switches between the two modes.","After <code>Passive mode: off</code>, type <code>ls</code>.","The server says <code>425 Failed to establish connection.</code> Type <code>passive</code> again to go back, then <code>bye</code>."],learnHtml:"In active mode the server calls back. Your computer opens a port, tells the server its number, and waits. A firewall sees a stranger who wants to come in, and refuses.",answer:{cmds:["ftp files01","learner","passive","ls","bye"]},titleHtml:"Switch your client to active mode and ask for a list. The firewall of your computer refuses connections from outside, so it cannot work",detailHtml:"Log in as <code>learner</code>, then <code>passive</code>, then <code>ls</code>"},{id:"guest",title:"Now to the full disk. Look into `/var/log/vsftpd.log` on `files01`. From which address did a stranger upload files last night?",detail:"Use the window `files01`. sudo asks for your password, `shellschool`",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"Uninvited guests",id:"s-uninvited-guests"},near:[{k:"ans",v:"10.20.4.22",html:"That is Paige, in the afternoon, with her own name."},{k:"ans",v:"203.0.113.60",html:"This stranger is a shipping agent. He only fetched the tides. Who has uploaded something?"}],hints:["Go to the window <code>files01</code>. The log belongs to root, so you need <code>sudo</code>.","<code>sudo grep UPLOAD /var/log/vsftpd.log</code>","Two uploads of 700 megabytes each, at night, by <code>[ftp]</code>, from <strong>198.51.100.77</strong>"],learnHtml:"The log knows everything: who came, with which name, and what he took or left behind. Anonymous users appear as <code>[ftp]</code>.",answer:{v:"198.51.100.77"},titleHtml:"Now to the full disk. Look into <code>/var/log/vsftpd.log</code> on <code>files01</code>. From which address did a stranger upload files last night?",detailHtml:"Use the window <code>files01</code>. sudo asks for your password, <code>shellschool</code>"},{id:"close",title:"Close the door for strangers: switch off anonymous access in `/etc/vsftpd.conf` on `files01`, and restart the service",type:"simulated_state",condition:'progLike(files01:vsftpd, /"anonymous_enable":"NO"/) && active(files01, vsftpd)',see:{t:"Closing anonymous access",id:"s-closing-anonymous-access"},near:[{k:"if",cond:'fileLike(files01:/etc/vsftpd.conf, /^anonymous_enable=NO/m) && progLike(files01:vsftpd, /"anonymous_enable":"YES"/)',html:"The file is right, but the program still runs with the old settings. <code>sudo systemctl restart vsftpd</code>"},{k:"if",cond:"!active(files01, vsftpd)",html:"The service is not running. <code>sudo systemctl status vsftpd</code> and <code>sudo journalctl -u vsftpd</code> say why. A space around <code>=</code> is a mistake in this file."},{k:"cmd",re:"^(nano|sed)",fl:"",html:"The file belongs to root. Put <code>sudo</code> in front."}],hints:["The setting is called <code>anonymous_enable</code>. Change YES to NO.","With the editor: <code>sudo nano /etc/vsftpd.conf</code>. Or in one line with <code>sed</code>.","<code>sudo sed -i &#39;s/^anonymous_enable=YES/anonymous_enable=NO/&#39; /etc/vsftpd.conf</code>, then <code>sudo systemctl restart vsftpd</code>"],learnHtml:"One word decides. After that, the program must read its file again.",answer:{cmds:["[files01] sudo sed -i 's/^anonymous_enable=YES/anonymous_enable=NO/' /etc/vsftpd.conf","[files01] sudo systemctl restart vsftpd"]},titleHtml:"Close the door for strangers: switch off anonymous access in <code>/etc/vsftpd.conf</code> on <code>files01</code>, and restart the service"},{id:"proof",title:"Prove it: try to log in as `anonymous` once more. Which **number** stands in front of the refusal?",type:"answer_submitted",prompt:"Three digits",accept:["530"],see:{t:"Closing anonymous access",id:"s-closing-anonymous-access"},near:[{k:"ans",v:"331",html:"That only means: please type a password. The next answer decides."},{k:"ans",v:"230",html:"230 is a successful login. Then the change does not work yet."},{k:"ans",v:"425",html:"That was the failed data connection. Here the login itself is refused."}],hints:["In your own terminal: <code>ftp files01</code>, name <code>anonymous</code>, any password.","Read the line that comes after the password.","<code>530 Login incorrect.</code> The number is <strong>530</strong>"],learnHtml:"Never believe a setting that you have not tested from outside, as a stranger would.",answer:{v:"530"},titleHtml:"Prove it: try to log in as <code>anonymous</code> once more. Which <strong>number</strong> stands in front of the refusal?"},{id:"still",title:"The people with an account must still get in. Check it: fetch `manifest.csv` with your own account",type:"simulated_state",after:"close",condition:'has(/home/learner/manifest.csv, /HLXU 2210461/) && progLike(files01:vsftpd, /"anonymous_enable":"NO"/)',see:{t:"Closing anonymous access",id:"s-closing-anonymous-access"},near:[{k:"cmd",re:"^get berths",fl:"",html:"That file belongs to Paige. Yours is called <code>manifest.csv</code>."}],hints:["Log in as <code>learner</code> and fetch the file.","<code>get manifest.csv</code>","<code>ftp files01</code>, <code>learner</code>, <code>shellschool</code>, <code>get manifest.csv</code>, <code>bye</code>"],learnHtml:"The second half of every change: does it still work for those who are allowed?",answer:{cmds:["ftp files01","learner","get manifest.csv","bye"]},titleHtml:"The people with an account must still get in. Check it: fetch <code>manifest.csv</code> with your own account"}],flags:[],quiz:[{id:"q1",prompt:"Why does FTP need a second connection for a list or a file?",options:["The first one is encrypted, and files are too large for that","The first one carries only commands and answers","It is a backup, in case the first one breaks","One is for the user and one for the administrator"],correct:1,explanation:"Port 21 is the control connection. Every list and every file gets a data connection of its own.",promptHtml:"Why does FTP need a second connection for a list or a file?",optionsHtml:["The first one is encrypted, and files are too large for that","The first one carries only commands and answers","It is a backup, in case the first one breaks","One is for the user and one for the administrator"],explHtml:"Port 21 is the control connection. Every list and every file gets a data connection of its own."},{id:"q2",prompt:"A client in passive mode asks for a list. Who opens the data connection?",options:["The server, from port 20 to the client","The router, with a rule for both sides","The client, to a port that the server has named","Nobody, the list travels through port 21"],correct:2,explanation:"That is why passive mode works behind firewalls and NAT: both connections go out from the client.",promptHtml:"A client in passive mode asks for a list. Who opens the data connection?",optionsHtml:["The server, from port 20 to the client","The router, with a rule for both sides","The client, to a port that the server has named","Nobody, the list travels through port 21"],explHtml:"That is why passive mode works behind firewalls and NAT: both connections go out from the client."},{id:"q3",prompt:"Somebody records the traffic of an FTP login. What can he do with it?",options:["Nothing without the key of the server, because the password is encrypted","Only see that two computers have talked","See the names of the files, but not the password","Read the name, the password and all files"],correct:3,explanation:"FTP has no encryption at all. USER and PASS stand in the packets as text.",promptHtml:"Somebody records the traffic of an FTP login. What can he do with it?",optionsHtml:["Nothing without the key of the server, because the password is encrypted","Only see that two computers have talked","See the names of the files, but not the password","Read the name, the password and all files"],explHtml:"FTP has no encryption at all. USER and PASS stand in the packets as text."},{id:"q4",prompt:"What does it mean when an FTP server allows anonymous uploads?",options:["Everybody can leave files there, also illegal ones","The server deletes the files after one day","Uploads are encrypted, so nobody knows their content","Users may choose a nickname"],correct:0,explanation:"Such servers are found by scanners and used as a store for stolen films, or for malware, at your cost and under your name.",promptHtml:"What does it mean when an FTP server allows anonymous uploads?",optionsHtml:["Everybody can leave files there, also illegal ones","The server deletes the files after one day","Uploads are encrypted, so nobody knows their content","Users may choose a nickname"],explHtml:"Such servers are found by scanners and used as a store for stolen films, or for malware, at your cost and under your name."},{id:"q5",prompt:"You have changed `/etc/vsftpd.conf`, but strangers can still log in. What is the likely reason?",options:["Anonymous access cannot be switched off","vsftpd reads its settings only once a day","The service has not been restarted","The file must be sent to the server by FTP"],correct:2,explanation:"vsftpd reads its configuration when it starts. A file on the disk changes nothing for a program that is already running.",promptHtml:"You have changed <code>/etc/vsftpd.conf</code>, but strangers can still log in. What is the likely reason?",optionsHtml:["Anonymous access cannot be switched off","vsftpd reads its settings only once a day","The service has not been restarted","The file must be sent to the server by FTP"],explHtml:"vsftpd reads its configuration when it starts. A file on the disk changes nothing for a program that is already running."}],groups:[{title:"Get to know the server",checks:["banner","anon","tides","put"]},{title:"On the wire",checks:["open","secret","data","port"]},{title:"Active mode, and why it fails",checks:["active"]},{title:"Clean up",checks:["guest","close","proof","still"]}],walk:`<ol>
<li><code>nc -w 1 files01 21 &lt; /dev/null</code></li>
<li><code>ftp files01</code>, name <code>anonymous</code></li>
<li><code>cd pub</code>, <code>get tides.txt</code>, <code>bye</code></li>
<li><code>ftp files01</code>, name <code>learner</code>, <code>put welcome.txt hello.txt</code></li>
<li>Packet Viewer, open the recording, filter <code>ftp</code></li>
<li>Read the request PASS</li>
<li>Clear the filter and look at the column Protocol</li>
<li>The last two numbers: first times 256, plus second</li>
<li><code>ftp files01</code>, <code>passive</code>, <code>ls</code></li>
<li>Window files01: <code>sudo grep UPLOAD /var/log/vsftpd.log</code></li>
<li><code>anonymous_enable=NO</code>, then <code>sudo systemctl restart vsftpd</code></li>
<li><code>ftp files01</code>, name <code>anonymous</code></li>
<li><code>ftp files01</code>, name <code>learner</code>, <code>get manifest.csv</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To use an FTP server with the usual client, and to read its answers</li>
<li>Why FTP opens two connections, and what active and passive mode mean</li>
<li>What somebody on the way can read: everything</li>
<li>What anonymous access is, how it is misused, and how to close it</li>
</ul>
<h2 id="s-what-ftp-is-for">What FTP is for</h2>
<p><strong>FTP</strong>, the File Transfer Protocol, moves files between two computers. It is one of the oldest protocols that are still in use. The first version was written in 1971, the rules of today are from 1985 (RFC 959). At that time, a few thousand computers were connected, and people trusted each other. So FTP has no encryption at all.</p>
<p>You still find it in printers and scanners that put files into a folder, in old machines, at web hosts and in the exchange between companies. A new system should use something else, and lab 2 shows what. But you will meet FTP, and you must know what it gives away.</p>
<h2 id="s-the-control-connection">The control connection</h2>
<p>The client connects to <strong>port 21</strong> of the server. This is the <strong>control connection</strong>. Only commands and answers travel here, as plain text, one per line. You could type them yourself with <code>nc</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>The client says</th>
<th>Means</th>
<th>A good answer</th>
</tr>
</thead>
<tbody><tr>
<td><code>USER paige</code></td>
<td>my name</td>
<td><code>331 Please specify the password.</code></td>
</tr>
<tr>
<td><code>PASS ...</code></td>
<td>my password</td>
<td><code>230 Login successful.</code></td>
</tr>
<tr>
<td><code>PWD</code></td>
<td>where am I?</td>
<td><code>257 &quot;/home/paige&quot; is the current directory</code></td>
</tr>
<tr>
<td><code>CWD pub</code></td>
<td>go to this folder</td>
<td><code>250 Directory successfully changed.</code></td>
</tr>
<tr>
<td><code>EPSV</code> or <code>PASV</code></td>
<td>open a port for data</td>
<td><code>229 ...</code> or <code>227 ...</code></td>
</tr>
<tr>
<td><code>LIST</code></td>
<td>show the folder</td>
<td><code>150 ...</code>, then <code>226 ...</code></td>
</tr>
<tr>
<td><code>RETR plan.pdf</code></td>
<td>send me this file</td>
<td><code>150 ...</code>, then <code>226 Transfer complete.</code></td>
</tr>
<tr>
<td><code>STOR list.csv</code></td>
<td>I am sending a file</td>
<td><code>150 Ok to send data.</code>, then <code>226 ...</code></td>
</tr>
<tr>
<td><code>QUIT</code></td>
<td>goodbye</td>
<td><code>221 Goodbye.</code></td>
</tr>
</tbody></table></div>
<p>The first digit of an answer is enough for a quick look: 1 means that something begins, 2 that it worked, 3 that the server needs more, 4 that it failed for the moment, 5 that the answer is no.</p>
<h2 id="s-logging-in">Logging in</h2>
<pre><code>$ ftp files01
Connected to files01.
220 (vsFTPd 3.0.5)
Name (files01:learner): learner
331 Please specify the password.
Password:
230 Login successful.
ftp&gt;
</code></pre>
<p>In the brackets stands the name that is used if you only press Enter. A server can also have an account for everybody. Its name is <code>anonymous</code>, and the password is not checked. This was the normal way to publish software before websites existed.</p>
<h2 id="s-commands-of-the-client">Commands of the client</h2>
<p>At the prompt <code>ftp&gt;</code>, you use the commands of the client. It translates them into the protocol.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>ls</code>, <code>cd FOLDER</code>, <code>pwd</code></td>
<td>look around <strong>on the server</strong></td>
</tr>
<tr>
<td><code>lcd FOLDER</code>, <code>lpwd</code></td>
<td>the same on <strong>your</strong> computer (l is for local)</td>
</tr>
<tr>
<td><code>get FILE [NEWNAME]</code></td>
<td>fetch a file</td>
</tr>
<tr>
<td><code>put FILE [NEWNAME]</code></td>
<td>send a file</td>
</tr>
<tr>
<td><code>mget *.csv</code>, <code>mput *.csv</code></td>
<td>several files at once</td>
</tr>
<tr>
<td><code>binary</code>, <code>ascii</code></td>
<td>how to send. <code>binary</code> is the normal case and changes nothing. <code>ascii</code> changes line ends and destroys pictures and archives</td>
</tr>
<tr>
<td><code>passive</code></td>
<td>switch between passive and active mode</td>
</tr>
<tr>
<td><code>status</code></td>
<td>all settings</td>
</tr>
<tr>
<td><code>bye</code></td>
<td>end</td>
</tr>
</tbody></table></div>
<p>One line does it too: <code>curl -O ftp://learner:shellschool@files01/manifest.csv</code>. The password stands behind the name, with a colon. With <code>curl -O -u learner ftp://files01/manifest.csv</code>, curl asks for it, so it does not stay in the history of the shell.</p>
<h2 id="s-two-connections">Two connections</h2>
<p>A list or a file never travels through port 21. For each of them, both sides open a <strong>data connection</strong>, use it once, and close it. The Packet Viewer calls its packets <code>FTP-DATA</code>. That is why you see many short connections in a recording of FTP, and only one long one.</p>
<h2 id="s-active-and-passive">Active and passive</h2>
<p>Who opens the data connection? There are two ways.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Active mode</th>
<th>Passive mode</th>
</tr>
</thead>
<tbody><tr>
<td>Who opens a port?</td>
<td>the client</td>
<td>the server</td>
</tr>
<tr>
<td>Who connects?</td>
<td>the server, from its port 20, to the client</td>
<td>the client, to the server</td>
</tr>
<tr>
<td>Command</td>
<td><code>PORT</code> or <code>EPRT</code></td>
<td><code>PASV</code> or <code>EPSV</code></td>
</tr>
<tr>
<td>Problem</td>
<td>firewalls and NAT on the side of the client stop it</td>
<td>the server needs many open ports</td>
</tr>
</tbody></table></div>
<p>Active mode is from a time without firewalls. Today a computer at home or in an office refuses strangers who call, and the server gives up with <code>425 Failed to establish connection</code>. So nearly all clients begin with passive mode.</p>
<p>In passive mode the server names a port. The newer answer (EPSV) says it directly: <code>229 Entering Extended Passive Mode (|||40007|)</code>. The older one (PASV) writes six numbers: <code>227 Entering Passive Mode (203,0,113,60,156,71)</code>. The first four are the address. The port is the fifth number times 256, plus the sixth: 156 * 256 + 71 = 40007.</p>
<p>For a firewall in front of the server, the administrator sets a small range, for example <code>pasv_min_port=40000</code> and <code>pasv_max_port=40050</code>, and opens port 21 and this range.</p>
<h2 id="s-what-a-stranger-can-read">What a stranger can read</h2>
<p>Everything: the name, the password, the names of the files and their content. &quot;On the way&quot; can be a hacked router, somebody in the same Wi-Fi, or a computer that has lied with ARP (module 8).</p>
<p>In a recording, the display filter <code>ftp</code> shows the conversation, <code>ftp-data</code> the content, and <code>ftp.request.command == &quot;PASS&quot;</code> goes directly to the passwords. This is not an attack. The protocol says it aloud.</p>
<p>The real danger is often the second step: people use the same password for their mail and for the VPN.</p>
<h2 id="s-uninvited-guests">Uninvited guests</h2>
<p>An FTP server that allows <strong>anonymous uploads</strong> is a free disk for the whole world. Scanners look for such servers all day. In the 1990s and 2000s they were used to spread stolen software and films. Today it is also malware. The owner pays for the traffic, and the police ask him first.</p>
<p>vsftpd writes everything into <code>/var/log/vsftpd.log</code>. A line looks like this:</p>
<pre><code>Wed Nov 18 02:58:12 2026 [pid 8533] [ftp] OK UPLOAD: Client &quot;198.51.100.77&quot;, &quot;/incoming/...&quot;, 734003200 bytes, ...
</code></pre>
<p><code>[ftp]</code> is the anonymous user. Look for <code>OK UPLOAD</code>, for <code>FAIL LOGIN</code> (somebody tries passwords), and for times when nobody works.</p>
<h2 id="s-closing-anonymous-access">Closing anonymous access</h2>
<p>The settings of vsftpd stand in <code>/etc/vsftpd.conf</code>, as <code>name=value</code>, <strong>without spaces</strong> around the <code>=</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Recommendation</th>
</tr>
</thead>
<tbody><tr>
<td><code>anonymous_enable</code></td>
<td><code>NO</code></td>
</tr>
<tr>
<td><code>anon_upload_enable</code></td>
<td><code>NO</code>, always</td>
</tr>
<tr>
<td><code>local_enable</code></td>
<td><code>YES</code>, if people have accounts</td>
</tr>
<tr>
<td><code>write_enable</code></td>
<td><code>NO</code>, if they only fetch files</td>
</tr>
<tr>
<td><code>chroot_local_user</code></td>
<td><code>YES</code>: everybody is locked into his own folder</td>
</tr>
<tr>
<td><code>ssl_enable</code></td>
<td><code>YES</code>: see lab 2</td>
</tr>
</tbody></table></div>
<p>After every change: <code>sudo systemctl restart vsftpd</code>. Then test twice. A stranger must be refused, and the people with an account must still get in. If the service does not start, <code>sudo journalctl -u vsftpd</code> shows the reason.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc959" target="_blank" rel="noopener noreferrer">RFC 959: File Transfer Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2428" target="_blank" rel="noopener noreferrer">RFC 2428: EPRT and EPSV</a></li>
<li><a href="https://security.appspot.com/vsftpd/vsftpd_conf.html" target="_blank" rel="noopener noreferrer">vsftpd.conf(5), all settings</a></li>
<li><a href="https://attack.mitre.org/techniques/T1040/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1040: Network Sniffing</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"02-safe-file-transfer",title:"SFTP and FTPS, files in a closed envelope",summary:"Two safe successors with confusingly similar names. Use SFTP, add TLS to the old FTP server, lock a partner company into one folder, and switch the old door off.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["sftp","ftps","tls","chroot","scp","starttls"],objectives:["Tell SFTP and FTPS apart","Move files with sftp and scp","Demand TLS on an FTP server and test it","Give a partner SFTP without a shell","Retire an old service without locking people out"],standards:{mitre_attack:["T1040","T1048"],cwe:["CWE-319"],nist:["SP 800-52","NISTIR 7966"],cis:["Control 3","Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","files01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"No more passwords in plain text",body:"Martin: thank you for the look at the old FTP server. Next step: everything has to be encrypted. Most of our partners can use SFTP. One printer company still needs FTP until Friday, but only with TLS. And the ferry company gets a folder, nothing else.",icon:"report"},files:[{path:"/home/learner/manifest.csv",content:`container;route;weight
HLXU 2210457;Baltic;18400
HLXU 2210461;North Sea;9100
`},{path:"/home/learner/timetable.txt",content:`Ferry timetable, week 48
Mon 06:10 12:30 19:45
Tue 06:10 12:30 19:45
Wed 06:10 13:00
`}],net:{me:"pc1",title:"The office and the file server",about:"files01 speaks FTP and SSH.",lock:!0,ports:!0,captures:[{path:"/srv/captures/sftp.pcap",on:"files01:eth0",at:"2026-11-18T07:52:00Z",run:["[pc2] ssh learner@files01 cat manifest-week47.csv"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",info:"Your computer",hosts:{files01:"10.20.4.30",pc2:"10.20.4.22"}},pc2:{type:"pc",at:[90,300],ip:"10.20.4.22/24",info:"The computer of Paige",hosts:{files01:"10.20.4.30"}},sw1:{type:"switch",at:[260,195]},files01:{type:"server",at:[430,195],ip:"10.20.4.30/24",info:"The file server. FTP on port 21, SSH on port 22",run:["vsftpd"],linux:{users:{ferry:{uid:1201,gecos:"Ferry company, file exchange",password:"shellschool",groups:[],home:"/srv/exchange/ferry",nohome:!0}},files:[{path:"/home/learner/manifest-week47.csv",owner:"learner",content:`container;route;weight
HLXU 2209981;Baltic;17750
HLXU 2209990;Iceland;12300
`},{path:"/srv/exchange",dir:!0,owner:"root"},{path:"/srv/exchange/ferry",dir:!0,owner:"ferry",mode:"755"},{path:"/srv/exchange/ferry/in",dir:!0,owner:"ferry"},{path:"/srv/exchange/ferry/out",dir:!0,owner:"ferry"},{path:"/srv/exchange/ferry/out/prices.txt",owner:"ferry",content:`Prices for the ferry company, 2027
Trailer 180
Car 42
`},{path:"/etc/ssh/sshd_config.d/ferry.conf",owner:"root",content:`# The ferry company may only exchange files.
# Remove the four signs # below, then test and reload:  sudo sshd -t && sudo systemctl reload ssh
#Match User ferry
#    ChrootDirectory /srv/exchange/ferry
#    ForceCommand internal-sftp
#    AllowTcpForwarding no
`}]}}},cables:["pc1 sw1","pc2 sw1","files01 sw1"]}},checks:[{id:"which",title:"Scan the ports 21, 22 and 990 of `files01`. Which of the open ports belongs to **SFTP**?",type:"answer_submitted",prompt:"Port",accept:["22","22/tcp"],see:{t:"Two names, two protocols",id:"s-two-names-two-protocols"},near:[{k:"ans",v:"21",html:"That is the old FTP. The S in SFTP stands for SSH."},{k:"ans",v:"990",html:"That would be implicit FTPS, and it is closed here. SFTP belongs to SSH."}],hints:["<code>nmap -p 21,22,990 files01</code>","21 is FTP. 990 would be FTP that is encrypted from the first byte. It is closed here.","SFTP lives inside SSH, on port <strong>22</strong>"],learnHtml:"SFTP is not FTP. It is a service inside SSH, so it needs no port of its own.",answer:{v:"22"},titleHtml:"Scan the ports 21, 22 and 990 of <code>files01</code>. Which of the open ports belongs to <strong>SFTP</strong>?"},{id:"sftp",title:"Connect with `sftp` and fetch the file `manifest-week47.csv`",detail:"Your password is `shellschool`",type:"simulated_state",condition:"has(/home/learner/manifest-week47.csv, /HLXU 2209990/)",see:{t:"Working with sftp",id:"s-working-with-sftp"},near:[{k:"cmd",re:"^get manifest.csv",fl:"",html:"This file is on your own computer. On the server it is called <code>manifest-week47.csv</code>."},{k:"cmd",re:"^ftp ",fl:"",html:"That is the old client. It is called <code>sftp</code>."}],hints:["<code>sftp files01</code>, and answer the question with <code>yes</code>.","<code>ls</code> shows the folder of the server, <code>get manifest-week47.csv</code> fetches the file.","<code>sftp files01</code>, <code>yes</code>, <code>shellschool</code>, <code>get manifest-week47.csv</code>, <code>bye</code>"],learnHtml:"The client looks almost like <code>ftp</code>. The big difference is on the wire. The first time, SSH asks if you trust the key of this server. Lab 4 is all about this question. Here you may say yes.",answer:{cmds:["sftp files01","get manifest-week47.csv","bye"]},titleHtml:"Connect with <code>sftp</code> and fetch the file <code>manifest-week47.csv</code>",detailHtml:"Your password is <code>shellschool</code>"},{id:"put",title:"Send your `manifest.csv` to `files01` with SFTP or with `scp`",type:"simulated_state",condition:"fileLike(files01:/home/learner/manifest.csv, /HLXU 2210461/)",see:{t:"Working with sftp",id:"s-working-with-sftp"},near:[{k:"cmd",re:"^scp \\S+ files01$",fl:"",html:"The colon is missing: <code>files01:</code>. Without it, files01 is only a file name."},{k:"prog",name:"scp"}],hints:["Inside sftp: <code>put manifest.csv</code>","Or in one line: <code>scp manifest.csv files01:</code>","The colon at the end is important. Without it, <code>scp</code> makes a copy on your own computer, with the name files01."],learnHtml:"For a single file you do not need a session. <code>scp</code> copies like <code>cp</code>, only that one side has the name of a computer in front.",answer:{cmds:["scp manifest.csv files01:"]},titleHtml:"Send your <code>manifest.csv</code> to <code>files01</code> with SFTP or with <code>scp</code>"},{id:"blind",title:"`/srv/captures/sftp.pcap` shows how Paige fetched a file through SSH. How often can the word `HLXU` be read in the recording?",detail:"Every line of the file begins with it",type:"answer_submitted",prompt:"Number",accept:["0","zero","never","none"],see:{t:"What is left for a stranger",id:"s-what-is-left-for-a-stranger"},near:[{k:"ans",v:"2",html:"So often it stands in the file. How often in the recording?"},{k:"ans",v:"1",html:"Count with <code>grep -c HLXU</code>, on the text of the recording."}],hints:["Look at the recording as text: <code>tcpdump -A -n -r /srv/captures/sftp.pcap</code>","Let <code>grep</code> count: <code>| grep -c HLXU</code>","The file has this word twice. In the recording it appears <strong>0</strong> times."],learnHtml:"The same question as in lab 1. This time the stranger on the way is disappointed.",answer:{v:"0"},titleHtml:"<code>/srv/captures/sftp.pcap</code> shows how Paige fetched a file through SSH. How often can the word <code>HLXU</code> be read in the recording?",detailHtml:"Every line of the file begins with it"},{id:"demand",title:"Now the old FTP server. Ask it for a list, but only with encryption: `curl --ssl-reqd ftp://learner:shellschool@files01/`. With which **error number** does curl give up?",type:"answer_submitted",prompt:"Number",accept:["64","(64)","curl: (64)"],see:{t:"FTP with TLS",id:"s-ftp-with-tls"},near:[{k:"ans",v:"67",html:"67 means that the login was refused. In the address, the password has to stand behind the name: <code>learner:shellschool@files01</code>"},{k:"ans",v:"530",html:"That is a number of the FTP server. The number of curl stands in brackets."}],hints:["<code>curl --ssl-reqd ftp://learner:shellschool@files01/</code>. The password stands behind the name, with a colon.","Read the last line. The number stands in brackets.","<code>curl: (64) Requested SSL level failed</code>. The number is <strong>64</strong>"],learnHtml:"<code>--ssl-reqd</code> means: encrypted, or not at all. That is the right attitude, because a client that only asks politely can be fooled into plain text.",answer:{v:"64"},titleHtml:"Now the old FTP server. Ask it for a list, but only with encryption: <code>curl --ssl-reqd ftp://learner:shellschool@files01/</code>. With which <strong>error number</strong> does curl give up?"},{id:"tls",title:"Switch on TLS for FTP on `files01`: the setting `ssl_enable` in `/etc/vsftpd.conf`. The certificate is already there",type:"simulated_state",condition:'progLike(files01:vsftpd, /"ssl_enable":"YES"/) && active(files01, vsftpd)',see:{t:"FTP with TLS",id:"s-ftp-with-tls"},near:[{k:"if",cond:'fileLike(files01:/etc/vsftpd.conf, /^ssl_enable=YES/m) && progLike(files01:vsftpd, /"ssl_enable":"NO"/)',html:"The file is right. Now the service has to read it: <code>sudo systemctl restart vsftpd</code>"},{k:"if",cond:"!active(files01, vsftpd)",html:"The service has not started. <code>sudo journalctl -u vsftpd</code> shows the reason. Spaces around the <code>=</code> are not allowed."}],hints:["At the end of <code>/etc/vsftpd.conf</code> stands <code>ssl_enable=NO</code>.","<code>sudo nano /etc/vsftpd.conf</code>, or with <code>sed</code>. Then restart the service.","<code>sudo sed -i &#39;s/^ssl_enable=NO/ssl_enable=YES/&#39; /etc/vsftpd.conf</code> and <code>sudo systemctl restart vsftpd</code>"],learnHtml:"One setting switches it on. At the same time, vsftpd refuses every login without TLS, because <code>force_local_logins_ssl</code> is YES if nobody says otherwise.",answer:{cmds:["[files01] sudo sed -i 's/^ssl_enable=NO/ssl_enable=YES/' /etc/vsftpd.conf","[files01] sudo systemctl restart vsftpd"]},titleHtml:"Switch on TLS for FTP on <code>files01</code>: the setting <code>ssl_enable</code> in <code>/etc/vsftpd.conf</code>. The certificate is already there"},{id:"ftps",title:"Ask again with `curl --ssl-reqd`. This time you get the list",type:"simulated_state",after:"tls",condition:"said(/curl .*--ssl-reqd/, /manifest-week47/)",see:{t:"FTP with TLS",id:"s-ftp-with-tls"},near:[{k:"cmd",re:"^curl ftp",fl:"",html:"Without <code>--ssl-reqd</code>, curl does not even try to encrypt."}],hints:["<code>curl --ssl-reqd ftp://learner:shellschool@files01/</code>","With <code>-v</code> you see every step.","<code>curl -v --ssl-reqd ftp://learner:shellschool@files01/</code>"],learnHtml:"The same command as before. With <code>-v</code> you can watch the change: first plain text, then AUTH, the answer 234, and the TLS handshake.",answer:{cmds:["curl -v --ssl-reqd ftp://learner:shellschool@files01/"]},titleHtml:"Ask again with <code>curl --ssl-reqd</code>. This time you get the list"},{id:"refused",title:"And the old client `ftp`, which knows no TLS? Try to log in as `learner`. What does the server say **must** be used?",type:"answer_submitted",prompt:"One word",accept:["encryption","must use encryption","Non-anonymous sessions must use encryption."],see:{t:"FTP with TLS",id:"s-ftp-with-tls"},near:[{k:"ans",v:"530",html:"That is the number. Which word stands at the end of the line?"},{k:"ans",v:"tls",html:"That is meant. But which word does the server use?"},{k:"ans",v:"password",html:"It did not ask for one. Read the line that begins with 530."}],hints:["<code>ftp files01</code>, name <code>learner</code>","Read the answer that comes directly after your name. The password is not even asked for.","<code>530 Non-anonymous sessions must use encryption.</code> The word is <strong>encryption</strong>"],learnHtml:"Encryption that can be left out protects nobody. So test the unprotected way, too. It must fail.",answer:{v:"encryption"},titleHtml:"And the old client <code>ftp</code>, which knows no TLS? Try to log in as <code>learner</code>. What does the server say <strong>must</strong> be used?"},{id:"cert",title:"Look at the certificate that this server shows. Until when is it valid?",detail:"`openssl s_client` with `-starttls ftp`",type:"answer_submitted",prompt:"Date, for example Mar  2 2027",accept:["Mar 2 2027","/^mar +0?2(,| 00:00:00)? 2027( gmt)?$/","/^(2027-03-02|0?2\\.? ?(mar|march) 2027|march 0?2,? 2027)$/"],see:{t:"The certificate",id:"s-the-certificate"},near:[{k:"ans",v:"Mar 2 2026",html:"That is the day on which it begins (notBefore)."}],hints:["<code>openssl s_client -connect files01:21 -starttls ftp &lt; /dev/null</code> prints the certificate and a lot more.","<code>openssl x509 -noout -enddate</code> picks one line out of it. Connect both with a pipe.","The line says <code>notAfter=Mar  2 00:00:00 2027 GMT</code>, so the answer is <strong>Mar 2 2027</strong>"],learnHtml:"With FTPS, a certificate proves who the server is, like on a website. It has an end date. When it has passed, all careful clients refuse to connect.",answer:{v:"Mar 2 2027"},titleHtml:"Look at the certificate that this server shows. Until when is it valid?",detailHtml:"<code>openssl s_client</code> with <code>-starttls ftp</code>"},{id:"jail",title:"The ferry company gets SFTP only. Activate the prepared rules in `/etc/ssh/sshd_config.d/ferry.conf` on `files01`, and reload SSH",type:"simulated_state",condition:"sftponly(files01, ferry) && unit-reloaded == ssh.service || sftponly(files01, ferry) && unit-restarted == ssh.service",see:{t:"SFTP without a shell",id:"s-sftp-without-a-shell"},near:[{k:"if",cond:"sftponly(files01, ferry)",html:"The file is right. Now SSH has to read it: <code>sudo systemctl reload ssh</code>"},{k:"cmd",re:"sed .*s\\/#\\/\\/",fl:"",html:"Careful, that removes the sign from the comments as well, and sshd does not understand them."}],hints:["The file is ready, but every line begins with <code>#</code>. Remove the sign from the last four lines.","<code>sudo nano /etc/ssh/sshd_config.d/ferry.conf</code>. Then test with <code>sudo sshd -t</code>. No output means that everything is fine.","<code>sudo sed -i &#39;s/^#\\(Match\\|    \\)/\\1/&#39; /etc/ssh/sshd_config.d/ferry.conf</code>, then <code>sudo systemctl reload ssh</code>"],learnHtml:"Three settings make a mailbox out of an account. <code>ChrootDirectory</code> locks the user into a folder, <code>ForceCommand internal-sftp</code> allows nothing but SFTP, and <code>AllowTcpForwarding no</code> closes the tunnel.",answer:{cmds:["[files01] sudo sed -i 's/^#\\(Match\\|    \\)/\\1/' /etc/ssh/sshd_config.d/ferry.conf","[files01] sudo sshd -t","[files01] sudo systemctl reload ssh"]},titleHtml:"The ferry company gets SFTP only. Activate the prepared rules in <code>/etc/ssh/sshd_config.d/ferry.conf</code> on <code>files01</code>, and reload SSH"},{id:"broken",title:"Test it: `sftp ferry@files01`. The connection breaks at once. Find out why in `/var/log/auth.log` on `files01`, and repair the folder. Then log in as `ferry`",detail:"The password of ferry is `shellschool`, too",type:"simulated_state",after:"jail",condition:'sftp == "files01 ferry"',see:{t:"SFTP without a shell",id:"s-sftp-without-a-shell"},near:[{k:"cmd",re:"chown -R",fl:"",html:"With <code>-R</code>, the folders <code>in</code> and <code>out</code> belong to root as well, and the ferry company cannot put anything there. Give them back: <code>sudo chown ferry /srv/exchange/ferry/in /srv/exchange/ferry/out</code>"},{k:"cmd",re:"chmod 777",fl:"",html:"That makes it worse. sshd refuses a folder in which others may write."}],hints:["In the window files01: <code>sudo tail /var/log/auth.log</code>","There it stands: <code>bad ownership or modes for chroot directory &quot;/srv/exchange/ferry&quot;</code>. This folder must belong to root.","<code>sudo chown root:root /srv/exchange/ferry</code>. The folders <code>in</code> and <code>out</code> inside still belong to ferry. Then <code>sftp ferry@files01</code>"],learnHtml:"A classic. The client only says <code>Broken pipe</code>. The server knows the reason, but tells it only to its log.",answer:{cmds:["[files01] sudo tail -4 /var/log/auth.log","[files01] sudo chown root:root /srv/exchange/ferry","sftp ferry@files01","ls","bye"]},titleHtml:"Test it: <code>sftp ferry@files01</code>. The connection breaks at once. Find out why in <code>/var/log/auth.log</code> on <code>files01</code>, and repair the folder. Then log in as <code>ferry</code>",detailHtml:"The password of ferry is <code>shellschool</code>, too"},{id:"shell",title:"Does ferry still get a shell? Try `ssh ferry@files01`",type:"simulated_state",after:"jail",condition:"ssh-refused-shell == files01",see:{t:"SFTP without a shell",id:"s-sftp-without-a-shell"},near:[{k:"cmd",re:"^sftp ferry",fl:"",html:"That is the allowed way. Try the forbidden one, with <code>ssh</code>."}],hints:["<code>ssh ferry@files01</code>","The password is right, and still there is no prompt.","Type <code>ssh ferry@files01</code> and the password <code>shellschool</code>. The answer is <code>This service allows sftp connections only.</code>"],learnHtml:"The most important test is the one that must fail. The account exists and the password is right, but there may be no command line.",answer:{cmds:["ssh ferry@files01"]},titleHtml:"Does ferry still get a shell? Try <code>ssh ferry@files01</code>"},{id:"off",title:"It is Friday, and nobody needs FTP any more. Stop vsftpd on `files01`, so that it does not come back after a restart either",type:"simulated_state",condition:"nolisten(files01, 21) && unitoff(files01, vsftpd)",see:{t:"Retiring FTP",id:"s-retiring-ftp"},near:[{k:"if",cond:"nolisten(files01, 21)",html:"It is stopped, but it will start again with the computer. <code>sudo systemctl disable vsftpd</code>"},{k:"if",cond:"unitoff(files01, vsftpd)",html:"It will not start again, but it is still running. <code>sudo systemctl stop vsftpd</code>"}],hints:["<code>systemctl</code> has one command that stops the service and one that keeps it from starting again.","Both together: <code>sudo systemctl disable --now vsftpd</code>","Check it with <code>ss -tln</code>: port 21 is gone."],learnHtml:"Stopping is not enough. After the next restart of the computer, the service would be back.",answer:{cmds:["[files01] sudo systemctl disable --now vsftpd"]},titleHtml:"It is Friday, and nobody needs FTP any more. Stop vsftpd on <code>files01</code>, so that it does not come back after a restart either"}],flags:[],quiz:[{id:"q1",prompt:"What is SFTP?",options:["A faster version of FTP for large files, without a password","File transfer inside an SSH connection","FTP through port 990","FTP with a certificate"],correct:1,explanation:"SFTP has nothing in common with FTP except the purpose. It is a part of SSH and uses port 22 and one single connection.",promptHtml:"What is SFTP?",optionsHtml:["A faster version of FTP for large files, without a password","File transfer inside an SSH connection","FTP through port 990","FTP with a certificate"],explHtml:"SFTP has nothing in common with FTP except the purpose. It is a part of SSH and uses port 22 and one single connection."},{id:"q2",prompt:"How does explicit FTPS begin?",options:["In plain text on port 21, then the client asks for TLS","With a connection to port 22 and a warning about the host key","Encrypted from the first byte, on port 990","With a key pair instead of a password"],correct:0,explanation:"The command is AUTH TLS. After the answer 234, both sides encrypt. This way of starting is called STARTTLS in other protocols.",promptHtml:"How does explicit FTPS begin?",optionsHtml:["In plain text on port 21, then the client asks for TLS","With a connection to port 22 and a warning about the host key","Encrypted from the first byte, on port 990","With a key pair instead of a password"],explHtml:"The command is AUTH TLS. After the answer 234, both sides encrypt. This way of starting is called STARTTLS in other protocols."},{id:"q3",prompt:"`ssl_enable=YES` is set, but plain logins are still allowed. What is the problem?",options:["None, because TLS is active and all clients will use it from now on","vsftpd will not start","The certificate becomes invalid","A client that does not ask for TLS still sends its password openly"],correct:3,explanation:"Offering encryption is not enough. The server must refuse the unprotected way. vsftpd does so with force_local_logins_ssl=YES, which is its default.",promptHtml:"<code>ssl_enable=YES</code> is set, but plain logins are still allowed. What is the problem?",optionsHtml:["None, because TLS is active and all clients will use it from now on","vsftpd will not start","The certificate becomes invalid","A client that does not ask for TLS still sends its password openly"],explHtml:"Offering encryption is not enough. The server must refuse the unprotected way. vsftpd does so with force_local_logins_ssl=YES, which is its default."},{id:"q4",prompt:"Why must the folder of a ChrootDirectory belong to root?",options:["Because only root can read the files that belong to other users","Because SFTP always runs as root","To save space on the disk","Otherwise the locked-in user could rebuild his own prison"],correct:3,explanation:"sshd checks every folder of the path. If the user could write there, he could put his own system files into it and break out.",promptHtml:"Why must the folder of a ChrootDirectory belong to root?",optionsHtml:["Because only root can read the files that belong to other users","Because SFTP always runs as root","To save space on the disk","Otherwise the locked-in user could rebuild his own prison"],explHtml:"sshd checks every folder of the path. If the user could write there, he could put his own system files into it and break out."},{id:"q5",prompt:"Before you switch an old service off, what do you do first?",options:["Change its port to a secret number for some weeks","Nothing, users will call if they miss it","Delete its log, so that nobody complains","Look who still uses it, and give them the new way"],correct:3,explanation:"The log shows who still comes. Offer the new way, set a date, then switch off, and watch what breaks.",promptHtml:"Before you switch an old service off, what do you do first?",optionsHtml:["Change its port to a secret number for some weeks","Nothing, users will call if they miss it","Delete its log, so that nobody complains","Look who still uses it, and give them the new way"],explHtml:"The log shows who still comes. Offer the new way, set a date, then switch off, and watch what breaks."}],groups:[{title:"SFTP",checks:["which","sftp","put","blind"]},{title:"FTPS, the old server with TLS",checks:["demand","tls","ftps","refused","cert"]},{title:"A folder for a partner",checks:["jail","broken","shell"]},{title:"The end of an old service",checks:["off"]}],walk:`<ol>
<li><code>nmap -p 21,22,990 files01</code></li>
<li><code>sftp files01</code>, <code>get manifest-week47.csv</code>, <code>bye</code></li>
<li><code>scp manifest.csv files01:</code></li>
<li><code>tcpdump -A -n -r /srv/captures/sftp.pcap | grep -c HLXU</code></li>
<li><code>curl --ssl-reqd ftp://learner:shellschool@files01/</code></li>
<li><code>ssl_enable=YES</code> on files01, then <code>sudo systemctl restart vsftpd</code></li>
<li>The command of step 5 again</li>
<li><code>ftp files01</code>, name <code>learner</code></li>
<li><code>openssl s_client -connect files01:21 -starttls ftp</code>, with <code>openssl x509 -noout -enddate</code></li>
<li>Remove the <code>#</code> in ferry.conf, <code>sudo sshd -t</code>, <code>sudo systemctl reload ssh</code></li>
<li>Read auth.log, then change the owner of the folder. <code>sftp ferry@files01</code></li>
<li><code>ssh ferry@files01</code></li>
<li><code>sudo systemctl disable --now vsftpd</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What SFTP and FTPS have in common: only the letters</li>
<li>To move files with <code>sftp</code> and <code>scp</code></li>
<li>To switch on TLS for an old FTP server, and to test that nobody gets around it</li>
<li>To give a partner company a folder without giving it a computer</li>
<li>To switch off an old service in the right order</li>
</ul>
<h2 id="s-two-names-two-protocols">Two names, two protocols</h2>
<p>FTP is easy to use and hides nothing. There are two safe ways, and people mix them up all the time.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>SFTP</th>
<th>FTPS</th>
</tr>
</thead>
<tbody><tr>
<td>Stands for</td>
<td>SSH File Transfer Protocol</td>
<td>FTP over TLS</td>
</tr>
<tr>
<td>Comes from</td>
<td>SSH</td>
<td>FTP, with TLS around it</td>
</tr>
<tr>
<td>Port</td>
<td>22</td>
<td>21 (explicit) or 990 (implicit), plus ports for the data</td>
</tr>
<tr>
<td>Connections</td>
<td>one</td>
<td>one for commands, one for every list and file</td>
</tr>
<tr>
<td>Proof of the server</td>
<td>host key</td>
<td>certificate, as on websites</td>
</tr>
<tr>
<td>Proof of the user</td>
<td>password or key pair</td>
<td>password, rarely a certificate</td>
</tr>
<tr>
<td>In a firewall</td>
<td>easy: one port</td>
<td>difficult: many ports</td>
</tr>
</tbody></table></div>
<p>If you may choose, take <strong>SFTP</strong>. FTPS is for the cases where the other side can only speak FTP.</p>
<p><code>scp</code> is the third name. It copies single files through SSH, in the style of <code>cp</code>. Newer versions of OpenSSH (from 9.0) use the SFTP protocol for it.</p>
<h2 id="s-working-with-sftp">Working with sftp</h2>
<pre><code>$ sftp files01
learner@files01&#39;s password:
Connected to files01.
sftp&gt; ls
sftp&gt; get manifest-week47.csv
sftp&gt; put manifest.csv
sftp&gt; bye
</code></pre>
<p>The commands are nearly those of <code>ftp</code>: <code>ls</code>, <code>cd</code>, <code>pwd</code>, <code>get</code>, <code>put</code>, <code>mkdir</code>, <code>rm</code>. An <code>l</code> in front means your own computer: <code>lls</code>, <code>lcd</code>, <code>lpwd</code>. There is no active or passive mode, because there is only one connection.</p>
<p>With <code>scp</code>, a colon separates the name of the computer from the path:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>scp a.txt files01:</code></td>
<td>to your home folder on files01</td>
</tr>
<tr>
<td><code>scp a.txt files01:/srv/plans/</code></td>
<td>into another folder</td>
</tr>
<tr>
<td><code>scp files01:a.txt .</code></td>
<td>from there to here</td>
</tr>
<tr>
<td><code>scp -r plans files01:</code></td>
<td>a whole folder</td>
</tr>
<tr>
<td><code>scp a.txt files01</code></td>
<td>without a colon: a copy <strong>on your own computer</strong>, with the name <code>files01</code></td>
</tr>
</tbody></table></div>
<h2 id="s-what-is-left-for-a-stranger">What is left for a stranger</h2>
<p>Somebody who records an SFTP transfer sees two addresses, port 22, the versions of the programs, the lists of possible encryption methods, and how many bytes have travelled when. He does not see the user, the password, the names of the files, or their content.</p>
<h2 id="s-ftp-with-tls">FTP with TLS</h2>
<p>There are two kinds of FTPS:</p>
<ul>
<li><strong>Explicit</strong>: the connection begins on port 21 in plain text. The client sends <code>AUTH TLS</code>, the server answers <code>234</code>, and from then on both sides encrypt. This is the usual way.</li>
<li><strong>Implicit</strong>: everything is encrypted from the first byte, on port 990. This is older, and seldom used today.</li>
</ul>
<p>After the login, the client asks for encrypted data connections as well (<code>PROT P</code>). Without that, only the password would be protected, but not the files.</p>
<p>For vsftpd, these lines in <code>/etc/vsftpd.conf</code> matter:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>ssl_enable=YES</code></td>
<td>offer TLS. The default is NO</td>
</tr>
<tr>
<td><code>force_local_logins_ssl=YES</code></td>
<td>refuse logins without TLS. This is the default as soon as TLS is on</td>
</tr>
<tr>
<td><code>force_local_data_ssl=YES</code></td>
<td>the same for lists and files. Default, too</td>
</tr>
<tr>
<td><code>rsa_cert_file</code>, <code>rsa_private_key_file</code></td>
<td>certificate and key</td>
</tr>
</tbody></table></div>
<p><strong>Offering is not enough.</strong> If the plain way stays open, an attacker in the middle can remove the offer of TLS from the conversation. The client then believes that the server cannot do it, and sends the password openly. This is called a downgrade. So both sides have to insist: the server with <code>force_...</code>, the client with an option such as <code>--ssl-reqd</code> in curl. <code>--ssl</code> would only try.</p>
<h2 id="s-the-certificate">The certificate</h2>
<p>A certificate tells the client that it really talks to files01. It contains the name, the issuer (the certification authority, <strong>CA</strong>) and two dates. <code>openssl</code> shows it for every service, also for those that begin in plain text:</p>
<pre><code>$ openssl s_client -connect files01:21 -starttls ftp &lt; /dev/null 2&gt;/dev/null | openssl x509 -noout -subject -issuer -dates
</code></pre>
<p><code>-starttls</code> knows ftp, smtp, imap, pop3 and more. A client that says &quot;accept every certificate&quot; (<code>-k</code> in curl) is encrypted, but does not know with whom it speaks.</p>
<h2 id="s-sftp-without-a-shell">SFTP without a shell</h2>
<p>An account for SFTP is normally a full account, and its owner can also log in with <code>ssh</code>. For a partner company, that is too much. A <strong>Match</strong> block in the configuration of sshd changes the rules for one user or one group:</p>
<pre><code>Match User ferry
    ChrootDirectory /srv/exchange/ferry
    ForceCommand internal-sftp
    AllowTcpForwarding no
</code></pre>
<p><code>ChrootDirectory</code> makes this folder the root of the visible world. The user sees <code>/in</code> and <code>/out</code>, and nothing else exists for him.</p>
<p>There is one trap, and everybody falls into it once: <strong>the folder itself and all folders above it must belong to root, and nobody else may write there.</strong> Otherwise the locked-in user could change his own prison. If the owner is wrong, the client only shows <code>Broken pipe</code>. The reason stands in <code>/var/log/auth.log</code> of the server: <code>fatal: bad ownership or modes for chroot directory</code>. Files can be stored in folders <strong>inside</strong>, which belong to the user.</p>
<p>Before every reload: <code>sudo sshd -t</code>. It checks the files and says nothing if all is well.</p>
<h2 id="s-retiring-ftp">Retiring FTP</h2>
<p>The right order for every old service:</p>
<ol>
<li>Look into the log: who still uses it?</li>
<li>Offer the new way, and help with the change.</li>
<li>Name a day.</li>
<li>Stop the service and keep it from starting again: <code>sudo systemctl disable --now vsftpd</code>.</li>
<li>Check from outside, and wait a few weeks for complaints. Then remove the software and the rule in the firewall.</li>
</ol>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man.openbsd.org/sftp.1" target="_blank" rel="noopener noreferrer">sftp(1), OpenBSD manual page</a></li>
<li><a href="https://man.openbsd.org/sshd_config.5" target="_blank" rel="noopener noreferrer">sshd_config(5): Match, ChrootDirectory, ForceCommand</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4217" target="_blank" rel="noopener noreferrer">RFC 4217: Securing FTP with TLS</a></li>
<li><a href="https://security.appspot.com/vsftpd/vsftpd_conf.html" target="_blank" rel="noopener noreferrer">vsftpd.conf(5)</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"03-telnet",title:"Telnet: a warning from 1969",summary:"Log in to a computer from far away, in plain text. Watch every keystroke travel through the network, replace Telnet by SSH, and lock away the one machine that cannot learn anything new.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["telnet","plain text","echo","inetd","jump host","default passwords"],objectives:["Find Telnet in a network","Read a Telnet session in a recording","Explain the options at the beginning","Replace Telnet by SSH without locking anybody out","Isolate a device that cannot be changed","Use telnet as a test tool"],standards:{mitre_attack:["T1021","T1040","T1078.001"],cwe:["CWE-319","CWE-1392"],nist:["SP 800-82"],cis:["Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","gate01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"Who opens our gate?",body:"Mary: the insurance company asks if we still use Telnet. I have to say yes or no by tonight. I think the gate computer does. Please look for it, show me how bad it is, and get rid of it. But the gate has to open all day.",icon:"report"},net:{me:"pc1",title:"The gate and the crane",about:"gate01 opens the barrier. Behind it, on a network of its own, hangs the control panel of the crane.",lock:!0,ports:!0,captures:[{path:"/srv/captures/gate.pcap",on:"gate01:eth0",at:"2026-11-18T06:02:00Z",run:["[pc2] telnet gate01 <<< 'tyler\\nGrey-Seal-19\\nbarrier open 7314\\nexit'"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",routes:["10.20.9.0/24 via 10.20.4.31"],info:"Your computer",hosts:{gate01:"10.20.4.31",crane01:"10.20.9.10",mail01:"10.20.4.25",pc2:"10.20.4.22"}},pc2:{type:"pc",at:[90,300],ip:"10.20.4.22/24",gw:"10.20.4.1",routes:["10.20.9.0/24 via 10.20.4.31"],info:"The computer of Tyler",hosts:{gate01:"10.20.4.31",crane01:"10.20.9.10"}},sw1:{type:"switch",at:[250,195]},mail01:{type:"server",at:[250,60],ip:"10.20.4.25/24",gw:"10.20.4.1",info:"The mail server",run:["postfix"],services:{ssh:!0}},cam01:{type:"camera",at:[250,330],ip:"10.20.4.61/24",gw:"10.20.4.1",info:"The camera at the gate",services:{"80":{banner:""},"554":!0}},gate01:{type:"server",at:[420,195],ifs:{eth0:{ip:"10.20.4.31/24"},eth1:{ip:"10.20.9.1/24"}},gw:"10.20.4.1",forward:!0,info:"The computer of the gate. It also passes packets on to the network of the crane",hosts:{crane01:"10.20.9.10"},run:[{telnetd:{users:{tyler:"Grey-Seal-19"}}}],linux:{users:{tyler:{uid:1100,gecos:"Tyler",password:"Grey-Seal-19",groups:[]}},files:[{path:"/etc/issue.net",owner:"root",content:`Gate computer, pier 4
`},{path:"/home/learner/opening-hours.txt",owner:"learner",content:`The barrier at pier 4 opens by itself
Monday to Friday   05:40
Saturday           07:15
Sunday             closed
`},{path:"/usr/local/bin/barrier",owner:"root",mode:"755",content:`#!/bin/bash
# barrier open CODE
if [ "$1" = open ]; then
  echo "barrier: opening"
else
  echo "usage: barrier open CODE"
fi
`},{path:"/etc/sysctl.d/90-forward.conf",owner:"root",content:`# Martin, 2019: so that everybody in the office can see the crane
net.ipv4.ip_forward = 1
`},{path:"/var/log/auth.log",owner:"root",mode:"640",group:"adm",content:`Nov 16 05:38:11 gate01 login[7102]: pam_unix(login:session): session opened for user tyler(uid=1100) by tyler(uid=0)
Nov 17 05:39:02 gate01 login[7144]: pam_unix(login:session): session opened for user tyler(uid=1100) by tyler(uid=0)
Nov 17 23:12:46 gate01 login[7201]: FAILED LOGIN (1) on '/dev/pts/1' from '10.20.4.61' FOR 'UNKNOWN', Authentication failure
Nov 17 23:12:49 gate01 login[7201]: FAILED LOGIN (2) on '/dev/pts/1' from '10.20.4.61' FOR 'UNKNOWN', Authentication failure
Nov 17 23:12:52 gate01 login[7201]: FAILED LOGIN (3) on '/dev/pts/1' from '10.20.4.61' FOR 'UNKNOWN', Authentication failure
Nov 18 06:02:04 gate01 login[7233]: pam_unix(login:session): session opened for user tyler(uid=1100) by tyler(uid=0)
`}]}},crane01:{type:"server",at:[590,195],ip:"10.20.9.10/24",gw:"10.20.9.1",info:"The control panel of the crane, built in 2004. It knows Telnet and nothing else, and there are no updates",os:"iot",services:{"23":{run:"telnetd",banner:"PIERCRANE 3000 control panel  fw 1.08",open:"PC3000",script:{status:`motor: standby
load: 0 kg
wind: 14 km/h
hours: 41877
`,help:`status   show the state of the crane
exit     end the session
`}}}}},cables:["pc1 sw1","pc2 sw1","mail01 sw1","cam01 sw1","sw1 gate01:eth0","gate01:eth1 crane01:eth0"]}},checks:[{id:"find",title:"Search `10.20.4.0/24` and `10.20.9.0/24` for open Telnet ports. **How many** computers offer Telnet?",detail:"`nmap -p 23 --open` and both networks",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Where Telnet still lives",id:"s-where-telnet-still-lives"},near:[{k:"ans",v:"3",html:"Three addresses, but not three computers. Which addresses belong to gate01? Look at the map in the Network Lab."},{k:"ans",v:"1",html:"Did you scan both networks? The second one is 10.20.9.0/24."}],hints:["<code>nmap -p 23 --open 10.20.4.0/24 10.20.9.0/24</code>","Read the names. One of the computers has two network cards, so it appears twice.","<code>gate01</code> (10.20.4.31 and 10.20.9.1) and <code>crane01</code>: <strong>2</strong> computers"],learnHtml:"The first question of every clean-up: where is it at all? <code>nmap</code> can look at one single port in many networks. Module 9 has shown you the tool.",answer:{v:"2"},titleHtml:"Search <code>10.20.4.0/24</code> and <code>10.20.9.0/24</code> for open Telnet ports. <strong>How many</strong> computers offer Telnet?",detailHtml:"<code>nmap -p 23 --open</code> and both networks"},{id:"login",title:"Log in to `gate01` with `telnet`",detail:"User `learner`, password `shellschool`",type:"simulated_state",condition:"telnet-login == gate01",see:{t:"What Telnet is",id:"s-what-telnet-is"},near:[{k:"if",cond:'telnet == "gate01 23"',html:"You are connected. Now the name <code>learner</code> and the password <code>shellschool</code>."},{k:"cmd",re:"^telnet gate01 22",fl:"",html:"Port 22 is SSH. Leave the number away, then Telnet takes port 23."}],hints:["<code>telnet gate01</code>","At <code>login:</code> type <code>learner</code>, then the password.","<code>telnet gate01</code>, <code>learner</code>, <code>shellschool</code>. The password is not shown while you type."],learnHtml:"Telnet gives you the command line of a computer that stands somewhere else. In 1969 this was a small miracle. The server asks for a name and a password, like the screen in front of the machine.",answer:{cmds:["telnet gate01","learner"]},titleHtml:"Log in to <code>gate01</code> with <code>telnet</code>",detailHtml:"User <code>learner</code>, password <code>shellschool</code>"},{id:"hours",title:"You sit at the gate computer now, as if you were there. Read the file `opening-hours.txt`. When does the barrier open on **Saturday**?",type:"answer_submitted",prompt:"Time",accept:["07:15","7:15"],see:{t:"What Telnet is",id:"s-what-telnet-is"},near:[{k:"ans",v:"05:40",html:"That is Monday to Friday."},{k:"prog",name:"cat"}],hints:["The prompt says <code>learner@gate01</code>. Read the file with <code>cat</code>.","<code>cat opening-hours.txt</code>","Saturday: <strong>07:15</strong>"],learnHtml:"Everything that you type now runs on gate01, not on your computer. The prompt tells you where you are. Look at it often.",answer:{v:"07:15"},titleHtml:"You sit at the gate computer now, as if you were there. Read the file <code>opening-hours.txt</code>. When does the barrier open on <strong>Saturday</strong>?"},{id:"follow",title:"Tyler did the same this morning, and `/srv/captures/gate.pcap` has recorded it. Open it in the Packet Viewer and put the conversation together with **Follow TCP Stream**",detail:"Click a packet, then the menu Analyze. Or press Ctrl+Alt+Shift+T",type:"simulated_state",condition:"pk.file == /srv/captures/gate.pcap && pk.follow || pk.file == /srv/captures/gate.pcap && pk.follow == 0",see:{t:"Every key is a packet",id:"s-every-key-is-a-packet"},near:[{k:"if",cond:"pk.file == /srv/captures/gate.pcap",html:"The recording is open. Now click a line with TELNET, and in the menu Analyze choose Follow, then TCP Stream."}],hints:["Open the Packet Viewer, and with File, Open the recording <code>gate.pcap</code>.","Click any packet of the Telnet connection. Then menu Analyze, Follow, TCP Stream.","Open <code>/srv/captures/gate.pcap</code>, type the filter <code>telnet</code>, click the first packet, and press Ctrl+Alt+Shift+T"],learnHtml:"Telnet sends each key as soon as you press it. One packet carries one letter. To read it, you need the packets in a row, and the Packet Viewer does this for you.",answer:{steps:["Open <code>/srv/captures/gate.pcap</code>, type the filter <code>telnet</code>, click the first packet, and press Ctrl+Alt+Shift+T"]},titleHtml:"Tyler did the same this morning, and <code>/srv/captures/gate.pcap</code> has recorded it. Open it in the Packet Viewer and put the conversation together with <strong>Follow TCP Stream</strong>",detailHtml:"Click a packet, then the menu Analyze. Or press Ctrl+Alt+Shift+T"},{id:"secret",title:"What is Tyler's password?",type:"answer_submitted",prompt:"Password",accept:["Grey-Seal-19"],exact_case:!0,see:{t:"Every key is a packet",id:"s-every-key-is-a-packet"},near:[{k:"ans",v:"ttyylleerr",html:"That is the user name with its echo. The password comes after it."},{k:"ans",v:"tyler",html:"That is the name. You want the line after <code>Password:</code>."}],hints:["The password stands in the stream, after <code>Password:</code>.","Behind it there is no doubled letter, because the server does not repeat a password.","The line after <code>Password:</code> is <strong>Grey-Seal-19</strong>"],learnHtml:"You have needed no tool for attackers and no knowledge of codes. Everybody between Tyler and the gate can do what you have done: in the same Wi-Fi, at a switch, at a provider.",answer:{v:"Grey-Seal-19"},titleHtml:"What is Tyler&#39;s password?"},{id:"echo",title:"In the stream, each letter of the user name appears twice, in two colours. **Which computer** sends the second copy?",type:"answer_submitted",prompt:"Name",accept:["gate01","10.20.4.31","server","the server"],see:{t:"Every key is a packet",id:"s-every-key-is-a-packet"},near:[{k:"ans",v:"pc2",html:"pc2 is the computer of Tyler. It sends the first copy."},{k:"ans",v:"10.20.4.22",html:"That is the computer of Tyler. It sends the first copy."}],hints:["One colour is the client, the other one the server. The first copy comes from the keyboard of Tyler.","Close the stream and look at the column Source of two packets with the same letter.","pc2 sends the letter, <strong>gate01</strong> sends it back"],learnHtml:"Your own keyboard does not write on your screen. The letter goes to the other computer, comes back, and only then you see it. This is called the <strong>echo</strong>. For passwords, the server leaves it out.",answer:{v:"gate01"},titleHtml:"In the stream, each letter of the user name appears twice, in two colours. <strong>Which computer</strong> sends the second copy?"},{id:"option",title:"Before the login, the two programs agree on how they want to talk. Click the **first** Telnet packet. Which option does the server ask for first?",detail:"Open the line Telnet in the middle pane",type:"answer_submitted",prompt:"Two words",accept:["Terminal Type","Do Terminal Type"],see:{t:"The options at the beginning",id:"s-the-options-at-the-beginning"},near:[{k:"ans",v:"echo",html:"Echo comes later. Look at the very first Telnet packet, the one from gate01."},{k:"ans",v:"suppress go ahead",html:"That is in one of the next packets. Take the first one."}],hints:["Filter <code>telnet</code>, then click the first line. It comes from gate01.","Open the part Telnet in the middle pane. The first line begins with <code>Do</code>.","<code>Do Terminal Type</code>. So it is the <strong>Terminal Type</strong>, the kind of screen that the user has"],learnHtml:"Telnet has to work between machines that know nothing about each other. So both sides first offer and ask for <strong>options</strong>. In the packets, each of them begins with the byte 255, called IAC (interpret as command).",answer:{v:"Terminal Type"},titleHtml:"Before the login, the two programs agree on how they want to talk. Click the <strong>first</strong> Telnet packet. Which option does the server ask for first?",detailHtml:"Open the line Telnet in the middle pane"},{id:"crane",title:"The scan has found a second one: `crane01`, the panel of the crane. Connect to it and type `status`. How many **hours** has the crane worked?",type:"answer_submitted",prompt:"Number",accept:["41877"],see:{t:"Machines that cannot learn",id:"s-machines-that-cannot-learn"},near:[{k:"ans",v:"14",html:"That is the wind in km/h. Look at the line <code>hours</code>."},{k:"ans",v:"3000",html:"That is the model. Type <code>status</code>."}],hints:["<code>telnet crane01</code>","At the prompt <code>PC3000&gt;</code>, type <code>status</code>.","The last line says <code>hours: 41877</code>, so the answer is <strong>41877</strong>. Leave with <code>exit</code>."],learnHtml:"In factories and harbours, machines run for thirty years. Their panels know Telnet and nothing else, and often they do not even ask for a password. You may look here, because Mary has asked you to.",answer:{v:"41877"},titleHtml:"The scan has found a second one: <code>crane01</code>, the panel of the crane. Connect to it and type <code>status</code>. How many <strong>hours</strong> has the crane worked?"},{id:"ssh",title:"Now the way out. Does `gate01` know SSH as well? Log in with `ssh gate01`",type:"simulated_state",condition:"ssh == gate01",see:{t:"The replacement",id:"s-the-replacement"},near:[{k:"cmd",re:"^telnet",fl:"",html:"That is the old way. The new command is <code>ssh</code>."},{k:"cmd",re:"^ssh crane01",fl:"",html:"The crane knows no SSH. Try it with gate01."}],hints:["<code>ssh gate01</code>","Answer the question about the key with <code>yes</code>. Lab 4 explains it.","<code>ssh gate01</code>, <code>yes</code>, <code>shellschool</code>. Then <code>exit</code>."],learnHtml:"SSH does the same as Telnet, and hides it. For a user nothing changes except the name of the command. So the first step of the change is to check that the new way works.",answer:{cmds:["ssh gate01","exit"]},titleHtml:"Now the way out. Does <code>gate01</code> know SSH as well? Log in with <code>ssh gate01</code>"},{id:"camera",title:"Before you close anything: who uses Telnet? Look for `FAILED` in `/var/log/auth.log` on `gate01`. From which address did somebody try to get in last night?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.61","cam01"],see:{t:"Who still uses it",id:"s-who-still-uses-it"},near:[{k:"ans",v:"10.20.4.22",html:"That is the computer of Tyler, and he succeeds. You look for the failed attempts."},{k:"ans",v:"10.20.4.31",html:"That is gate01 itself. Who has knocked there?"},{k:"cmd",re:"^(cat|grep) .*auth.log",fl:"",html:"Only root and the group adm may read this file. Put <code>sudo</code> in front."}],hints:["In the window <code>gate01</code>: <code>sudo grep FAILED /var/log/auth.log</code>","Three attempts in six seconds, at 23:12. No human types so fast.","The address is <strong>10.20.4.61</strong>, the camera at the gate. Tell Mary: take it off the network and reset it."],learnHtml:"The log tells you whom you would lock out, and sometimes it tells you more. A camera does not need to log in anywhere. If it does, something else is running on it.",answer:{v:"10.20.4.61"},titleHtml:"Before you close anything: who uses Telnet? Look for <code>FAILED</code> in <code>/var/log/auth.log</code> on <code>gate01</code>. From which address did somebody try to get in last night?"},{id:"off",title:"Switch Telnet off on `gate01`, so that it stays off. SSH must keep working",type:"simulated_state",condition:"nolisten(gate01, 23) && reach(pc1, gate01, 22)",see:{t:"Switching Telnet off",id:"s-switching-telnet-off"},near:[{k:"if",cond:"fileLike(gate01:/etc/inetd.conf, /^#\\s*telnet\\sstream/m)",html:"The line is out. Now the service has to read its list again: <code>sudo systemctl restart inetutils-inetd</code>"},{k:"cmd",re:"systemctl .*telnet",fl:"",html:"The service has another name here. <code>sudo ss -tlnp</code> shows which program holds port 23."},{k:"if",cond:"!reach(pc1, gate01, 22)",html:"Careful, SSH does not answer any more. Start it again: <code>sudo systemctl start ssh</code>"}],hints:["The simple way: <code>systemctl disable --now</code> with the name of the service, <code>inetutils-inetd</code>.","The other way: put a <code>#</code> in front of the telnet line in <code>/etc/inetd.conf</code>, and restart the service.","In the window gate01: <code>sudo systemctl disable --now inetutils-inetd</code>"],learnHtml:"On Ubuntu, a small service called <strong>inetd</strong> waits on port 23 and starts the Telnet server when somebody comes. Its list is <code>/etc/inetd.conf</code>. Telnet is the only entry, so you may also switch off inetd as a whole.",answer:{cmds:["[gate01] sudo systemctl disable --now inetutils-inetd"]},titleHtml:"Switch Telnet off on <code>gate01</code>, so that it stays off. SSH must keep working"},{id:"isolate",title:"The crane cannot be changed. So take it out of reach: `gate01` must stop passing packets on to it, now and after a restart. The setting is in `/etc/sysctl.d/90-forward.conf`",detail:"Then `sudo sysctl --system`",type:"simulated_state",condition:"noreach(pc1, crane01, 23) && noreach(pc2, crane01, 23) && reach(gate01, crane01, 23) && !fileLike(gate01:/etc/sysctl.d/90-forward.conf, /^\\s*net.ipv4.ip_forward\\s*=\\s*1/m)",see:{t:"Machines that cannot learn",id:"s-machines-that-cannot-learn"},near:[{k:"if",cond:"noreach(pc1, crane01, 23)",html:"It works, but only until the next restart. Change the file <code>/etc/sysctl.d/90-forward.conf</code>, too."},{k:"if",cond:"!fileLike(gate01:/etc/sysctl.d/90-forward.conf, /ip_forward\\s*=\\s*1/)",html:"The file is right. The running system does not know it yet: <code>sudo sysctl --system</code>"}],hints:["The setting is called <code>net.ipv4.ip_forward</code>. 1 means: pass packets on. 0 means: do not.","Change the 1 in the file to 0, and let the system read it again.","<code>sudo sed -i &#39;s/= 1/= 0/&#39; /etc/sysctl.d/90-forward.conf</code>, then <code>sudo sysctl --system</code>"],learnHtml:"What you cannot repair, you put behind something that you can. gate01 has two network cards, and passes packets from one to the other. Without that, only somebody who is logged in at gate01 can reach the crane.",answer:{cmds:["[gate01] sudo sed -i 's/= 1/= 0/' /etc/sysctl.d/90-forward.conf","[gate01] sudo sysctl --system"]},titleHtml:"The crane cannot be changed. So take it out of reach: <code>gate01</code> must stop passing packets on to it, now and after a restart. The setting is in <code>/etc/sysctl.d/90-forward.conf</code>",detailHtml:"Then <code>sudo sysctl --system</code>"},{id:"way",title:"The technician still has to get to the panel. Take the new way: first SSH to `gate01`, and from there Telnet to `crane01`",type:"simulated_state",after:"isolate",condition:'telnet-from == "gate01 crane01 23" && noreach(pc1, crane01, 23)',see:{t:"Machines that cannot learn",id:"s-machines-that-cannot-learn"},near:[{k:"if",cond:'telnet-failed == "crane01 23"',html:"From your computer the way is closed now. Go to gate01 with SSH first."}],hints:["First <code>ssh gate01</code>. The prompt changes. Then <code>telnet crane01</code>.","Directly from your computer it cannot work any more, and that is what you wanted.","<code>ssh gate01</code>, there <code>telnet crane01</code>, then <code>exit</code> twice"],learnHtml:"A computer that you have to pass is called a <strong>jump host</strong>. It asks for a proper login and writes down who came. Telnet travels only over the short cable between the gate and the crane.",answer:{cmds:["ssh gate01","telnet crane01","exit","exit"]},titleHtml:"The technician still has to get to the panel. Take the new way: first SSH to <code>gate01</code>, and from there Telnet to <code>crane01</code>"},{id:"probe",title:"The program `telnet` is still good for one thing: to knock at a port. Connect to port **25** of `mail01`. Which mail program answers?",type:"answer_submitted",prompt:"Name",accept:["Postfix"],see:{t:"Telnet as a test tool",id:"s-telnet-as-a-test-tool"},near:[{k:"ans",v:"esmtp",html:"That is the protocol. The name of the program comes after it."},{k:"cmd",re:"^telnet mail01$",fl:"",html:"Without a number, telnet takes port 23, and there nobody waits. Add the 25."}],hints:["<code>telnet mail01 25</code>","The line that begins with 220 is the greeting of the mail server. <code>QUIT</code> ends the conversation.","<code>220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)</code>. The program is <strong>Postfix</strong>"],learnHtml:"The client without the server is harmless. It opens a TCP connection to any port and shows what comes back. Many administrators use it that way, and so you will read <code>telnet host port</code> in many instructions.",answer:{v:"Postfix"},titleHtml:"The program <code>telnet</code> is still good for one thing: to knock at a port. Connect to port <strong>25</strong> of <code>mail01</code>. Which mail program answers?"}],flags:[],quiz:[{id:"q1",prompt:"Why must Telnet not be used for logins?",options:["It works only with old keyboards","It allows only one user at a time, so others are locked out","It is slow over long distances","Everything travels as readable text, the password included"],correct:3,explanation:"Whoever can record packets on the way reads the password and every command, and can even change them.",promptHtml:"Why must Telnet not be used for logins?",optionsHtml:["It works only with old keyboards","It allows only one user at a time, so others are locked out","It is slow over long distances","Everything travels as readable text, the password included"],explHtml:"Whoever can record packets on the way reads the password and every command, and can even change them."},{id:"q2",prompt:"In a recorded session you see `ttyylleerr`. What has happened?",options:["The server has sent back every character that the user typed","The user has typed each letter twice","The packets were recorded twice by mistake, once on each side of the cable","It is a simple form of encryption"],correct:0,explanation:"This is the echo. The client sends one character, the server sends it back, and only then it appears on the screen. The password has no echo.",promptHtml:"In a recorded session you see <code>ttyylleerr</code>. What has happened?",optionsHtml:["The server has sent back every character that the user typed","The user has typed each letter twice","The packets were recorded twice by mistake, once on each side of the cable","It is a simple form of encryption"],explHtml:"This is the echo. The client sends one character, the server sends it back, and only then it appears on the screen. The password has no echo."},{id:"q3",prompt:"An old machine offers only Telnet and gets no updates. What is a good solution?",options:["Put it behind a computer that you reach by SSH","Give it a much longer password and change it every month","Put it on another port, where scanners do not look","Leave it, because nobody attacks such machines"],correct:0,explanation:"The old protocol then travels only over the last short cable. The computer in front asks for a proper login and writes a log.",promptHtml:"An old machine offers only Telnet and gets no updates. What is a good solution?",optionsHtml:["Put it behind a computer that you reach by SSH","Give it a much longer password and change it every month","Put it on another port, where scanners do not look","Leave it, because nobody attacks such machines"],explHtml:"The old protocol then travels only over the last short cable. The computer in front asks for a proper login and writes a log."},{id:"q4",prompt:"How did the Mirai malware take over so many cameras and routers in 2016?",options:["With stolen SSH keys from a large company","Owners installed it by e-mail","It tried factory passwords over Telnet","It guessed the Wi-Fi password from the street"],correct:2,explanation:"About 60 pairs of names and passwords were enough. The devices came from the factory with Telnet open and a known password.",promptHtml:"How did the Mirai malware take over so many cameras and routers in 2016?",optionsHtml:["With stolen SSH keys from a large company","Owners installed it by e-mail","It tried factory passwords over Telnet","It guessed the Wi-Fi password from the street"],explHtml:"About 60 pairs of names and passwords were enough. The devices came from the factory with Telnet open and a known password."},{id:"q5",prompt:"`telnet web01 80` answers `Connection refused`. What have you learned?",options:["The host is there, but no program waits on this port","The web server is working, but it asks for encryption first","The Telnet server on web01 is switched off","Your password for web01 is wrong"],correct:0,explanation:"The client only opens a TCP connection to the port that you name. So it is a quick test for any port, as nc is.",promptHtml:"<code>telnet web01 80</code> answers <code>Connection refused</code>. What have you learned?",optionsHtml:["The host is there, but no program waits on this port","The web server is working, but it asks for encryption first","The Telnet server on web01 is switched off","Your password for web01 is wrong"],explHtml:"The client only opens a TCP connection to the port that you name. So it is a quick test for any port, as nc is."}],groups:[{title:"The old terminal",checks:["find","login","hours"]},{title:"What a stranger sees",checks:["follow","secret","echo","option"]},{title:"Who else is there?",checks:["crane","ssh","camera"]},{title:"Close and lock away",checks:["off","isolate","way","probe"]}],walk:`<ol>
<li><code>nmap -p 23 --open 10.20.4.0/24 10.20.9.0/24</code>, and count computers, not addresses</li>
<li><code>telnet gate01</code></li>
<li><code>cat opening-hours.txt</code>, then <code>exit</code></li>
<li>Packet Viewer: open <code>gate.pcap</code>, follow the TCP stream</li>
<li>Read the line after <code>Password:</code></li>
<li>Compare the column Source of two packets with the same letter</li>
<li>Click the first Telnet packet and open the part Telnet</li>
<li><code>telnet crane01</code>, <code>status</code>, <code>exit</code></li>
<li><code>ssh gate01</code></li>
<li><code>sudo grep FAILED /var/log/auth.log</code> on gate01</li>
<li>Switch off <code>inetutils-inetd</code></li>
<li>Set <code>ip_forward</code> to 0 in the file, then <code>sudo sysctl --system</code></li>
<li><code>ssh gate01</code>, and there <code>telnet crane01</code></li>
<li><code>telnet mail01 25</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What Telnet does, and how to use it</li>
<li>What a stranger on the way sees, letter by letter</li>
<li>To replace Telnet by SSH without locking anybody out</li>
<li>To lock away a machine that cannot be changed</li>
<li>What the program <code>telnet</code> is still good for</li>
</ul>
<h2 id="s-what-telnet-is">What Telnet is</h2>
<p><strong>Telnet</strong> is a terminal over the network. You sit at one computer and type on another. The first document about it dates from 1969, the final standard (RFC 854) from 1983. It uses TCP port <strong>23</strong>.</p>
<pre><code>$ telnet gate01
Trying 10.20.4.31...
Connected to gate01.
Escape character is &#39;^]&#39;.
gate01 login: learner
Password:
learner@gate01:~$
</code></pre>
<p>From the prompt on, every command runs on the other computer. <code>exit</code> brings you back. If a session hangs, press <strong>Ctrl+]</strong> and type <code>quit</code>. (In this training terminal, Ctrl+C ends it as well.)</p>
<p>When Telnet was invented, a few universities were connected, and people knew each other. Nobody thought of strangers on the line. So Telnet has no encryption, no check of the server, and no protection against changes on the way.</p>
<h2 id="s-every-key-is-a-packet">Every key is a packet</h2>
<p>Telnet sends each key at once. If you type <code>ls</code>, this travels:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Packet</th>
<th>From</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>client</td>
<td><code>l</code></td>
</tr>
<tr>
<td>2</td>
<td>server</td>
<td><code>l</code></td>
</tr>
<tr>
<td>3</td>
<td>client</td>
<td><code>s</code></td>
</tr>
<tr>
<td>4</td>
<td>server</td>
<td><code>s</code></td>
</tr>
</tbody></table></div>
<p>The second copy is the <strong>echo</strong>. The letter appears on your screen only when it comes back from the server. That is why a far away computer feels slow. For a password, the server sends no echo. It is not on your screen, but it is in the packets, readable for everybody.</p>
<p>In the Packet Viewer, <strong>Analyze &gt; Follow &gt; TCP Stream</strong> puts all the letters in a row. One colour is the client, the other one the server. A name with its echo looks like <code>ttyylleerr</code>.</p>
<p>What an attacker can do with it:</p>
<ul>
<li><strong>Read</strong>: names, passwords, commands, answers.</li>
<li><strong>Reuse</strong> the password, also at other services where the same person uses it.</li>
<li><strong>Change</strong>: somebody in the middle can add commands to a running session.</li>
</ul>
<h2 id="s-the-options-at-the-beginning">The options at the beginning</h2>
<p>Telnet had to connect very different machines. So both sides first agree on <strong>options</strong>. Each request starts with the byte 255, <strong>IAC</strong> (interpret as command), then a verb and a number:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Verb</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>DO</code></td>
<td>please use this option</td>
</tr>
<tr>
<td><code>DON&#39;T</code></td>
<td>please do not</td>
</tr>
<tr>
<td><code>WILL</code></td>
<td>I am going to use it</td>
</tr>
<tr>
<td><code>WON&#39;T</code></td>
<td>I am not going to use it</td>
</tr>
</tbody></table></div>
<p>Typical options are Terminal Type, Terminal Speed, Echo, and Suppress Go Ahead. This little conversation betrays a Telnet server even on an unusual port, and scanners know it.</p>
<h2 id="s-where-telnet-still-lives">Where Telnet still lives</h2>
<p>Hardly any new computer offers Telnet. You find it in old switches and routers, printers, cameras, control panels of machines, lifts, heating systems, and in cheap devices for the home.</p>
<p>In <strong>2016</strong>, the malware <strong>Mirai</strong> showed what this means. It searched the internet for open Telnet ports and tried about 60 pairs of names and passwords that were set in the factory, such as admin and admin. Hundreds of thousands of cameras and home routers fell into its hands. Together, they flooded large websites with traffic until these were no longer reachable. The owners noticed nothing. Mirai also closed the door behind itself, so that no other malware could follow.</p>
<p>Finding it at your own place is easy:</p>
<pre><code>$ nmap -p 23 --open 10.20.4.0/24
</code></pre>
<p>Scan only networks for which you have permission.</p>
<h2 id="s-the-replacement">The replacement</h2>
<p>SSH does the same job, on port 22:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Telnet</th>
<th>SSH</th>
</tr>
</thead>
<tbody><tr>
<td>Encryption</td>
<td>none</td>
<td>everything</td>
</tr>
<tr>
<td>Proof of the server</td>
<td>none</td>
<td>host key</td>
</tr>
<tr>
<td>Login</td>
<td>password, readable</td>
<td>password or key pair, protected</td>
</tr>
<tr>
<td>Port</td>
<td>23</td>
<td>22</td>
</tr>
</tbody></table></div>
<p>Steps: check that SSH works, tell the users, change scripts, watch the log, then switch Telnet off. &quot;Telnet over TLS&quot; exists as well (port 992), but you will rarely meet it.</p>
<h2 id="s-who-still-uses-it">Who still uses it</h2>
<p>On Ubuntu, logins stand in <code>/var/log/auth.log</code>. A Telnet login appears with the program name <code>login</code>:</p>
<pre><code>$ sudo grep FAILED /var/log/auth.log
</code></pre>
<p>People log in once in the morning. Programs that guess try again every few seconds, often with names that do not exist here (<code>FOR &#39;UNKNOWN&#39;</code>). If the attempts come from <strong>inside</strong> your own network, a device there is probably infected.</p>
<h2 id="s-switching-telnet-off">Switching Telnet off</h2>
<p>The Telnet server does not run all the time. A service called <strong>inetd</strong> listens and starts it when somebody comes. The list is <code>/etc/inetd.conf</code>:</p>
<pre><code>telnet  stream  tcp  nowait  root  /usr/sbin/telnetd  telnetd
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>only Telnet</td>
<td>put <code>#</code> in front of the line, <code>sudo systemctl restart inetutils-inetd</code></td>
</tr>
<tr>
<td>all of inetd</td>
<td><code>sudo systemctl disable --now inetutils-inetd</code></td>
</tr>
<tr>
<td>for good</td>
<td><code>sudo apt remove inetutils-telnetd</code></td>
</tr>
</tbody></table></div>
<p>Afterwards look from outside: <code>nmap -p 23 gate01</code> must say closed.</p>
<h2 id="s-machines-that-cannot-learn">Machines that cannot learn</h2>
<p>Some devices know nothing but Telnet and will never get an update. A new crane costs more than a new password. Then the rule is: <strong>do not let anybody get near it.</strong></p>
<ol>
<li>Put the device into a network of its own.</li>
<li>In front of it stands a computer that you do control. It is called a <strong>jump host</strong>. People log in there with SSH, and only from there they go on with Telnet.</li>
<li>The jump host must not pass packets on by itself. On Linux this is the setting <code>net.ipv4.ip_forward</code>: 1 passes on, 0 does not.</li>
<li>Change the factory password if the device has one.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>sysctl net.ipv4.ip_forward</code></td>
<td>show</td>
</tr>
<tr>
<td><code>sudo sysctl -w net.ipv4.ip_forward=0</code></td>
<td>change until the next restart</td>
</tr>
<tr>
<td>a file in <code>/etc/sysctl.d/</code>, then <code>sudo sysctl --system</code></td>
<td>change for good</td>
</tr>
</tbody></table></div>
<h2 id="s-telnet-as-a-test-tool">Telnet as a test tool</h2>
<p>The <strong>client</strong> can connect to any port. For protocols that consist of text, that is a quick test:</p>
<pre><code>$ telnet mail01 25
220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)
QUIT
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Answer</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Connected</code></td>
<td>the port is open</td>
</tr>
<tr>
<td><code>Connection refused</code></td>
<td>the host is there, the port is closed</td>
</tr>
<tr>
<td>nothing for a long time</td>
<td>probably a firewall</td>
</tr>
</tbody></table></div>
<p><code>nc</code> does the same and is better suited for scripts.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc854" target="_blank" rel="noopener noreferrer">RFC 854: Telnet Protocol Specification</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc15" target="_blank" rel="noopener noreferrer">RFC 15: Network Subsystem for Time Sharing Hosts, 1969</a></li>
<li><a href="https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis" target="_blank" rel="noopener noreferrer">Understanding the Mirai Botnet, USENIX Security 2017</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"04-ssh",title:"SSH: who is at the other end?",summary:"SSH encrypts everything, but with whom? Read the greeting and the key exchange, compare fingerprints, and decide twice what a changed key means. Once it is harmless, once it is not.",track:"core",difficulty:"beginner",estimated_minutes:60,tags:["ssh","host key","fingerprint","known_hosts","key exchange","man in the middle"],objectives:["Explain what a host key proves","Compare a fingerprint before the first login","Read the key exchange in a recording","Handle a changed host key correctly","Recognise a wrong computer before you type a password"],standards:{mitre_attack:["T1557","T1021.004"],cwe:["CWE-322"],nist:["NISTIR 7966"],cis:["Control 3","Control 6"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","files01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"Your new computer",body:"Martin: this is your new computer. SSH will ask you a lot of questions today, and most people type yes without reading. Please do not. My list of the fingerprints lies in your home folder. backup01 was installed again yesterday, so expect a warning there.",icon:"report"},files:[{path:"/home/learner/.ssh",dir:!0,mode:"700"},{path:"/home/learner/fingerprints.txt",owner:"learner",content:`Fingerprints of our servers, read at the machine itself. Martin, 18 November 2026

files01    10.20.4.30   SHA256:B7FB8D1arcF06kNNDMaYNQwTjXwIXhP/TuAt3DC6GaA
backup01   10.20.4.45   SHA256:Mfiyv55oBmKcIjru5rlj7zRw7k9YTwefLu3eszyyEvI   (new, installed again on 17 November)
web01      10.20.4.20   SHA256:4G/dPqmXOTKotaeoUVL3Sg150uleWSkFZbE23yddj7M
yard1      10.20.4.41   SHA256:Ghdz/EGQfnmrVl3LMmvDQfMdxF7WV5fHIZr/GOTC+fg
`},{path:"/home/learner/.ssh/known_hosts",owner:"learner",mode:"600",age:300,content:`backup01 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIaGtiYWNrdXAwMQaQ7
web01 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIaGt3ZWIwMQaQ7
`},{path:"/home/learner/.ssh/config",owner:"learner",mode:"600",age:300,content:`# copied from the old computer

Host yard1
    HostName 10.20.4.41
    StrictHostKeyChecking no
    UserKnownHostsFile /dev/null
`}],net:{me:"pc1",title:"The servers of the office",about:"All servers speak SSH. The names come from dns1.",lock:!0,ports:!0,protocols:!0,captures:[{path:"/srv/captures/ssh.pcap",on:"files01:eth0",at:"2026-11-18T07:40:00Z",run:["[pc2] ssh paige@files01"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",dns:"10.20.4.2",info:"Your new computer"},pc2:{type:"pc",at:[90,300],ip:"10.20.4.22/24",dns:"10.20.4.2",info:"The computer of Paige",hosts:{files01:"10.20.4.30"}},sw1:{type:"switch",at:[260,195]},dns1:{type:"server",at:[260,60],ip:"10.20.4.2/24",info:"The name server",zone:{files01:"10.20.4.30",backup01:"10.20.4.45",web01:"10.20.4.66",yard1:"10.20.4.41",dns1:"10.20.4.2"}},files01:{type:"server",at:[430,90],ip:"10.20.4.30/24",info:"The file server. You may also sit down in front of it",services:{ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"],files:[{path:"/var/log/auth.log",owner:"root",mode:"640",group:"adm",content:`Nov 17 08:01:12 files01 sshd[4410]: Accepted publickey for paige from 10.20.4.22 port 50112 ssh2: ED25519 SHA256:k0Zp1vYxw8yQk3VJ0Hq5o2sEoT7c9n4fUe6rLd3aXbM
Nov 18 03:40:07 files01 sshd[4620]: Failed password for root from 10.20.4.66 port 41000 ssh2
Nov 18 03:40:21 files01 sshd[4623]: Failed password for root from 10.20.4.66 port 41022 ssh2
Nov 18 03:40:35 files01 sshd[4626]: Failed password for invalid user admin from 10.20.4.66 port 41044 ssh2
Nov 18 03:40:49 files01 sshd[4629]: Failed password for root from 10.20.4.66 port 41066 ssh2
Nov 18 03:41:03 files01 sshd[4632]: Failed password for invalid user pi from 10.20.4.66 port 41088 ssh2
Nov 18 03:41:17 files01 sshd[4635]: Failed password for invalid user oracle from 10.20.4.66 port 41110 ssh2
Nov 18 03:41:31 files01 sshd[4638]: Failed password for invalid user admin from 10.20.4.66 port 41132 ssh2
Nov 18 03:41:45 files01 sshd[4641]: Failed password for root from 10.20.4.66 port 41154 ssh2
Nov 18 07:40:03 files01 sshd[4702]: Accepted publickey for paige from 10.20.4.22 port 50340 ssh2: ED25519 SHA256:k0Zp1vYxw8yQk3VJ0Hq5o2sEoT7c9n4fUe6rLd3aXbM
`}]}},backup01:{type:"server",at:[430,170],ip:"10.20.4.45/24",info:"The backup server. Installed again on 17 November",services:{ssh:!0},hostkey:"backup01-2026",linux:{world:{admin:!0},stopped:["nginx","harbour-sync"]}},web01:{type:"server",at:[430,250],ip:"10.20.4.20/24",info:"The web server",services:{ssh:!0,http:!0},linux:{world:{admin:!0},stopped:["harbour-sync"]}},yard1:{type:"server",at:[430,330],ip:"10.20.4.41/24",info:"The computer in the yard",services:{ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"]}},unknown7:{type:"server",at:[600,210],ip:"10.20.4.66/24",info:"A computer that is on nobody's list",services:{ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"]}}},cables:["pc1 sw1","pc2 sw1","dns1 sw1","files01 sw1","backup01 sw1","web01 sw1","yard1 sw1","unknown7 sw1"]}},checks:[{id:"greeting",title:"Knock at port 22 of `files01` with `nc`. Which program and version greets you, before anything is encrypted?",type:"answer_submitted",prompt:"Program and version",accept:["OpenSSH_9.6p1","OpenSSH 9.6p1","OpenSSH_9.6","SSH-2.0-OpenSSH_9.6p1","SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5","OpenSSH_9.6p1 Ubuntu-3ubuntu13.5"],see:{t:"The greeting",id:"s-the-greeting"},near:[{k:"ans",v:"SSH-2.0",html:"That is the version of the protocol. The program comes after the second hyphen."},{k:"ans",v:"Ubuntu",html:"That is the system. Which program answers, with its version?"}],hints:["<code>nc files01 22</code> shows the line. End it with Ctrl+C.","<code>nc -w 1 files01 22 &lt; /dev/null</code> ends by itself.","<code>SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5</code>. The program is <strong>OpenSSH_9.6p1</strong>"],learnHtml:"SSH begins with one line in plain text from each side. It names the version of the protocol and the program. Scanners collect these lines, so an old version is noticed quickly.",answer:{v:"OpenSSH_9.6p1"},titleHtml:"Knock at port 22 of <code>files01</code> with <code>nc</code>. Which program and version greets you, before anything is encrypted?"},{id:"origin",title:"Go to `files01` itself (its own window) and show the fingerprint of its host key. What are the first **four** characters after `SHA256:`?",detail:"The public key is in `/etc/ssh/ssh_host_ed25519_key.pub`",type:"answer_submitted",prompt:"Four characters",accept:["B7FB","SHA256:B7FB8D1arcF06kNNDMaYNQwTjXwIXhP/TuAt3DC6GaA"],exact_case:!0,see:{t:"The host key and its fingerprint",id:"s-the-host-key-and-its-fingerprint"},near:[{k:"cmd",re:"ssh_host_ed25519_key$",fl:"",html:"That is the private key. Only root may read it. Take the file with <code>.pub</code>."},{k:"ans",v:"b7fb",html:"Capital and small letters count. Copy them exactly."}],hints:["Open the window <code>files01</code>. The command is <code>ssh-keygen -lf</code> and the file with <code>.pub</code>.","<code>ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub</code>","<code>256 SHA256:B7FB8D1arcF0...</code>, so the four characters are <strong>B7FB</strong>"],learnHtml:"Every SSH server has a key pair of its own, the <strong>host key</strong>. A key is long, so people compare its <strong>fingerprint</strong>, a short checksum. The best place to read it is the server itself, where nobody can stand in between.",answer:{v:"B7FB"},titleHtml:"Go to <code>files01</code> itself (its own window) and show the fingerprint of its host key. What are the first <strong>four</strong> characters after <code>SHA256:</code>?",detailHtml:"The public key is in <code>/etc/ssh/ssh_host_ed25519_key.pub</code>"},{id:"first",title:"Now log in to `files01` with SSH from your computer. Compare before you answer the question",detail:"The password is `shellschool`",type:"simulated_state",condition:"ssh == files01",see:{t:"The host key and its fingerprint",id:"s-the-host-key-and-its-fingerprint"},near:[{k:"cmd",re:"^telnet",fl:"",html:"Telnet has no host key, and no secrets either. Take <code>ssh</code>."},{k:"if",cond:"ssh-failed == files01",html:"No connection. Is the name spelled right? <code>files01</code>"}],hints:["<code>ssh files01</code>","Compare the line <code>ED25519 key fingerprint is ...</code> with the one that you have seen at the server, or with <code>cat fingerprints.txt</code>.","<code>ssh files01</code>, compare, <code>yes</code>, <code>shellschool</code>, then <code>exit</code>"],learnHtml:"At the first meeting, your computer cannot know the server. So it shows the fingerprint and asks <strong>you</strong>. After your yes, it stores the key in <code>~/.ssh/known_hosts</code> and never asks again.",answer:{cmds:["ssh files01","exit"]},titleHtml:"Now log in to <code>files01</code> with SSH from your computer. Compare before you answer the question",detailHtml:"The password is <code>shellschool</code>"},{id:"open",title:"What does a stranger see of this? Open `/srv/captures/ssh.pcap` in the Packet Viewer, with the display filter `ssh`",type:"simulated_state",condition:"pk.file == /srv/captures/ssh.pcap && pk.filter ~ /^\\(?ssh\\b/",see:{t:"What a stranger sees",id:"s-what-a-stranger-sees"},near:[{k:"if",cond:"pk.file == /srv/captures/ssh.pcap",html:"The file is open. Now the filter: <code>ssh</code>, then Enter."}],hints:["Packet Viewer, menu File, Open. The file is in <code>/srv/captures</code>.","Type <code>ssh</code> into the filter line and press Enter.","Open <code>/srv/captures/ssh.pcap</code>, filter <code>ssh</code>"],learnHtml:"A few packets at the beginning are readable, because the two sides must first agree on how they want to encrypt. This is called the <strong>key exchange</strong>.",answer:{steps:["Open <code>/srv/captures/ssh.pcap</code>, filter <code>ssh</code>"]},titleHtml:"What does a stranger see of this? Open <code>/srv/captures/ssh.pcap</code> in the Packet Viewer, with the display filter <code>ssh</code>"},{id:"kex",title:"Both sides send lists of what they can do. Which **key exchange algorithm** does the client like best, so that it stands first?",detail:"The packet Key Exchange Init of the client",type:"answer_submitted",prompt:"Name",accept:["sntrup761x25519-sha512@openssh.com","sntrup761x25519-sha512","sntrup761x25519"],see:{t:"What a stranger sees",id:"s-what-a-stranger-sees"},near:[{k:"ans",v:"curve25519-sha256",html:"That is the second one. The first one is longer."},{k:"ans",v:"ssh-ed25519",html:"That is the type of the host key, one line below. Look at <code>kex_algorithms</code>."},{k:"ans",v:"chacha20-poly1305@openssh.com",html:"That is the encryption afterwards. Look at <code>kex_algorithms</code>."}],hints:["Click the first packet with <code>Client: Key Exchange Init</code>.","In the middle pane, open SSH Protocol, then Key Exchange, then <code>kex_algorithms</code>.",'The list begins with <strong><a href="mailto:sntrup761x25519-sha512@openssh.com" target="_blank" rel="noopener noreferrer">sntrup761x25519-sha512@openssh.com</a></strong>'],learnHtml:"Client and server each send lists, sorted by taste. The first entry of the client that the server knows, too, is used. The first one here mixes two methods. One of them should resist even the quantum computers of the future.",answer:{v:"sntrup761x25519-sha512@openssh.com"},titleHtml:"Both sides send lists of what they can do. Which <strong>key exchange algorithm</strong> does the client like best, so that it stands first?",detailHtml:"The packet Key Exchange Init of the client"},{id:"last",title:"At some point the readable part ends. How is the **last message** called that the Packet Viewer can still name?",type:"answer_submitted",prompt:"Two words",accept:["New Keys","SSH_MSG_NEWKEYS","newkeys"],see:{t:"What a stranger sees",id:"s-what-a-stranger-sees"},near:[{k:"ans",v:"encrypted packet",html:"That is what comes after it. What stands in the last line before that?"},{k:"ans",v:"key exchange init",html:"That is the beginning. Read further down."}],hints:["Read the column Info from top to bottom.","After it, all lines only say <code>Encrypted packet</code>.","The last message with a name is <strong>New Keys</strong>"],learnHtml:"With this message each side says: from now on, everything I send is encrypted. The user name, the password and all commands come after it. Remember where they stood with Telnet.",answer:{v:"New Keys"},titleHtml:"At some point the readable part ends. How is the <strong>last message</strong> called that the Packet Viewer can still name?"},{id:"changed",title:"Try to log in to `backup01`",type:"simulated_state",condition:"hostkey-changed == backup01",see:{t:"When the key has changed",id:"s-when-the-key-has-changed"},near:[],hints:["<code>ssh backup01</code>","Read the text. It names the new fingerprint, and the line in <code>known_hosts</code> with the old key.","Only type <code>ssh backup01</code>. The connection is refused, and that is right."],learnHtml:"Your computer knows backup01 from earlier, and today the server shows another key. SSH stops and becomes loud. That is good: at this moment it cannot know if there is a harmless reason.",answer:{cmds:["ssh backup01"]},titleHtml:"Try to log in to <code>backup01</code>"},{id:"scan",title:"Your computer remembers another key. Fetch the key that `backup01` shows now, without logging in, and turn it into a fingerprint. Compare it with Martin's list",detail:"`ssh-keyscan` and `ssh-keygen -lf -`, connected with a pipe",type:"simulated_state",condition:"keyscan == backup01 && fingerprint == -",see:{t:"When the key has changed",id:"s-when-the-key-has-changed"},near:[{k:"if",cond:"keyscan == backup01",html:"That is the key. Send it through a pipe to <code>ssh-keygen -lf -</code>, then you can compare it."},{k:"cmd",re:"ssh-keygen -lf ?$",fl:"",html:"The minus sign at the end is missing. It means: read from the pipe."}],hints:["<code>ssh-keyscan backup01</code> prints the key. <code>ssh-keygen -lf -</code> makes a fingerprint out of what comes through the pipe.","<code>ssh-keyscan backup01 | ssh-keygen -lf -</code>","Then <code>cat fingerprints.txt</code>. Both must be the same to the last character."],learnHtml:"Do not decide with your stomach. There is a reason in Martin&#39;s message, and there is his list. <code>ssh-keyscan</code> fetches the key without a login, so you risk nothing.",answer:{cmds:["ssh-keyscan backup01 | ssh-keygen -lf -","cat fingerprints.txt"]},titleHtml:"Your computer remembers another key. Fetch the key that <code>backup01</code> shows now, without logging in, and turn it into a fingerprint. Compare it with Martin&#39;s list",detailHtml:"<code>ssh-keyscan</code> and <code>ssh-keygen -lf -</code>, connected with a pipe"},{id:"renew",title:"It is the new key, as announced. Remove the old one from your list, then log in to `backup01`",type:"simulated_state",after:"changed",condition:"ssh == backup01 && !has(/home/learner/.ssh/known_hosts, /^backup01 .*aGtiYWNrdXAwMQaQ7/m)",see:{t:"When the key has changed",id:"s-when-the-key-has-changed"},near:[{k:"cmd",re:"^rm .*known_hosts",fl:"",html:"That also deletes the keys of all other servers. Next time, use <code>ssh-keygen -R backup01</code>."},{k:"if",cond:"!has(/home/learner/.ssh/known_hosts, /^backup01 /m)",html:"The old key is gone. Now log in: <code>ssh backup01</code>"}],hints:["The warning has told you the command: <code>ssh-keygen -R</code> and the name.","<code>ssh-keygen -R backup01</code>, then <code>ssh backup01</code>. It asks like at the first time.","<code>ssh-keygen -R backup01</code>, <code>ssh backup01</code>, <code>yes</code>, <code>shellschool</code>, <code>exit</code>"],learnHtml:"The fingerprints are the same, and there is a reason. Now the old key may go, and only this one. Whoever deletes the whole file <code>known_hosts</code> throws away the memory for all servers.",answer:{cmds:["ssh-keygen -R backup01","ssh backup01","exit"]},titleHtml:"It is the new key, as announced. Remove the old one from your list, then log in to <code>backup01</code>"},{id:"web",title:"`ssh web01` gives the same warning. But nobody has touched web01, and the fingerprint is on no list. To which **address** does the name lead?",detail:"Do not type a password there",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.66"],see:{t:"The same warning, another reason",id:"s-the-same-warning-another-reason"},near:[{k:"ans",v:"10.20.4.20",html:"That is the address on Martin&#39;s list. What does the name server say? <code>dig +short web01</code>"},{k:"if",cond:"hostkey-changed == web01",html:"Good that you have stopped here. Now look where the name leads: <code>dig +short web01</code>"}],hints:["<code>ssh web01</code> shows the warning. Compare the fingerprint with <code>fingerprints.txt</code>.","Ask the name server: <code>dig +short web01</code>, or <code>getent hosts web01</code>.","The answer is <strong>10.20.4.66</strong>. According to the list, web01 is 10.20.4.20."],learnHtml:"This time there is no announcement, and the fingerprint is not on the list. So you do not continue. A name is only as good as the name server that translates it, and everybody can put a computer into a network.",answer:{v:"10.20.4.66"},titleHtml:"<code>ssh web01</code> gives the same warning. But nobody has touched web01, and the fingerprint is on no list. To which <strong>address</strong> does the name lead?",detailHtml:"Do not type a password there"},{id:"real",title:"The entry in the name server is wrong. Reach the real web server by its address from Martin's list, compare the fingerprint, and log in",type:"simulated_state",condition:"ssh == 10.20.4.20 && !has(/home/learner/.ssh/known_hosts, /aGt1bmtub3duNwaQ7/)",see:{t:"The same warning, another reason",id:"s-the-same-warning-another-reason"},near:[{k:"if",cond:"has(/home/learner/.ssh/known_hosts, /aGt1bmtub3duNwaQ7/)",html:"Your computer has stored the key of the strange computer. Remove it: <code>ssh-keygen -R web01</code>"},{k:"if",cond:"ssh == web01",html:"That was the wrong computer. Change your password everywhere, and in this lab: <code>ssh-keygen -R web01</code>, then <code>ssh 10.20.4.20</code>"}],hints:["<code>cat fingerprints.txt</code> shows the address and the fingerprint of web01.","<code>ssh 10.20.4.20</code>, and compare before you say yes. SSH even tells you that it knows this key already, under the name web01.","<code>ssh 10.20.4.20</code>, <code>yes</code>, <code>shellschool</code>, <code>exit</code>"],learnHtml:"If you had switched the check off, you would have typed your password into a strange computer. It could even have passed everything on to the real server, and you would have noticed nothing. That is called <strong>man in the middle</strong>.",answer:{cmds:["ssh 10.20.4.20","exit"]},titleHtml:"The entry in the name server is wrong. Reach the real web server by its address from Martin&#39;s list, compare the fingerprint, and log in"},{id:"strict",title:"In your `~/.ssh/config`, somebody has switched the check off for `yard1`. Remove the two lines that do it, and log in to `yard1` with a real check",type:"simulated_state",condition:"!has(/home/learner/.ssh/config, /^\\s*(StrictHostKeyChecking\\s+(no|off)|UserKnownHostsFile\\s+.dev.null)/im) && ssh == yard1 && has(/home/learner/.ssh/known_hosts, /^10.20.4.41 .*aGt5YXJkMQaQ7/m)",see:{t:"Switching the check off",id:"s-switching-the-check-off"},near:[{k:"if",cond:"!has(/home/learner/.ssh/config, /StrictHostKeyChecking no/)",html:"The file is clean. Now log in: <code>ssh yard1</code>. This time you are asked."},{k:"if",cond:"hostkey-unchecked == yard1",html:"See the first line? <code>Permanently added</code>, without any question. Remove the lines from <code>~/.ssh/config</code>."}],hints:["<code>nano ~/.ssh/config</code>. Delete the lines with <code>StrictHostKeyChecking</code> and <code>UserKnownHostsFile</code>.","In one line: <code>sed -i &#39;/StrictHost\\|UserKnown/d&#39; ~/.ssh/config</code>","Then <code>ssh yard1</code>, compare the fingerprint with the list, <code>yes</code>, <code>shellschool</code>, <code>exit</code>"],learnHtml:"<code>StrictHostKeyChecking no</code> is popular, because the questions stop. <code>UserKnownHostsFile /dev/null</code> makes it worse: nothing is remembered. The connection is encrypted, but nobody knows with whom.",answer:{cmds:["sed -i '/StrictHost\\|UserKnown/d' ~/.ssh/config","ssh yard1","exit"]},titleHtml:"In your <code>~/.ssh/config</code>, somebody has switched the check off for <code>yard1</code>. Remove the two lines that do it, and log in to <code>yard1</code> with a real check"},{id:"visitor",title:"The strange computer 10.20.4.66 has been busy. Look into `/var/log/auth.log` on `files01`: how many **different user names** did it try last night?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"What the log says",id:"s-what-the-log-says"},near:[{k:"ans",v:"8",html:"That is the number of attempts. How many different names are there?"},{k:"ans",v:"3",html:"These are the invalid ones. root counts as well."}],hints:["On files01: <code>sudo grep 10.20.4.66 /var/log/auth.log</code>","<code>root</code> appears several times. Count each name only once. <code>invalid user</code> means that this name does not exist here.","The names are root, admin, pi and oracle: <strong>4</strong>"],learnHtml:"sshd writes every attempt into <code>/var/log/auth.log</code>, with name, address and method. Many names in a short time from one address: somebody is guessing. Tell Martin about 10.20.4.66, and let him find the cable.",answer:{v:"4"},titleHtml:"The strange computer 10.20.4.66 has been busy. Look into <code>/var/log/auth.log</code> on <code>files01</code>: how many <strong>different user names</strong> did it try last night?"}],flags:[],quiz:[{id:"q1",prompt:"What does the host key of an SSH server prove?",options:["That the server has all updates","That you talk to the same server as last time","That the user has the right password","That nobody else is logged in there at this moment"],correct:1,explanation:"The server proves with it who it is. Your computer remembers the key in known_hosts and compares it every time.",promptHtml:"What does the host key of an SSH server prove?",optionsHtml:["That the server has all updates","That you talk to the same server as last time","That the user has the right password","That nobody else is logged in there at this moment"],explHtml:"The server proves with it who it is. Your computer remembers the key in known_hosts and compares it every time."},{id:"q2",prompt:"You log in to a server for the first time. What do you do with the fingerprint?",options:["Compare it with one that you got another way","Send it to the server by e-mail","Write it down and use it as the password","Type yes at once, the question is only a formality"],correct:0,explanation:"Another way means: read at the server itself, or from a list that a colleague has checked. Only then does yes mean something.",promptHtml:"You log in to a server for the first time. What do you do with the fingerprint?",optionsHtml:["Compare it with one that you got another way","Send it to the server by e-mail","Write it down and use it as the password","Type yes at once, the question is only a formality"],explHtml:"Another way means: read at the server itself, or from a list that a colleague has checked. Only then does yes mean something."},{id:"q3",prompt:"`REMOTE HOST IDENTIFICATION HAS CHANGED`. What is the right first step?",options:["Set StrictHostKeyChecking to no for this server","Delete the whole file known_hosts, so that the message goes away","Try your password two or three times","Find out if there is a reason, such as a new installation"],correct:3,explanation:"Without a known reason, somebody else may be answering. Compare the new fingerprint with one from a safe source before you remove the old key.",promptHtml:"<code>REMOTE HOST IDENTIFICATION HAS CHANGED</code>. What is the right first step?",optionsHtml:["Set StrictHostKeyChecking to no for this server","Delete the whole file known_hosts, so that the message goes away","Try your password two or three times","Find out if there is a reason, such as a new installation"],explHtml:"Without a known reason, somebody else may be answering. Compare the new fingerprint with one from a safe source before you remove the old key."},{id:"q4",prompt:"What can somebody read who records an SSH connection?",options:["Everything until the password has been checked","The name of the user and the commands, but not the password","Addresses, versions, lists of algorithms, and how much was sent when","Nothing at all, not even the addresses"],correct:2,explanation:"User name, password, commands and answers come after New Keys, so they are encrypted.",promptHtml:"What can somebody read who records an SSH connection?",optionsHtml:["Everything until the password has been checked","The name of the user and the commands, but not the password","Addresses, versions, lists of algorithms, and how much was sent when","Nothing at all, not even the addresses"],explHtml:"User name, password, commands and answers come after New Keys, so they are encrypted."},{id:"q5",prompt:"What does `StrictHostKeyChecking no` do?",options:["It forbids passwords, so that only key pairs work","It accepts every server without asking","It switches the encryption off","It makes the check stricter"],correct:1,explanation:"The connection is still encrypted, but perhaps with the wrong computer. For scripts, accept-new is the better choice: it takes new servers, but refuses changed keys.",promptHtml:"What does <code>StrictHostKeyChecking no</code> do?",optionsHtml:["It forbids passwords, so that only key pairs work","It accepts every server without asking","It switches the encryption off","It makes the check stricter"],explHtml:"The connection is still encrypted, but perhaps with the wrong computer. For scripts, accept-new is the better choice: it takes new servers, but refuses changed keys."}],groups:[{title:"The first meeting",checks:["greeting","origin","first"]},{title:"On the wire",checks:["open","kex","last"]},{title:"A changed key",checks:["changed","scan","renew"]},{title:"A wrong computer",checks:["web","real","strict","visitor"]}],walk:`<ol>
<li><code>nc -w 1 files01 22 &lt; /dev/null</code></li>
<li>On files01: <code>ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub</code></li>
<li><code>ssh files01</code>, compare, <code>yes</code>, password, <code>exit</code></li>
<li>Packet Viewer: open <code>ssh.pcap</code>, filter <code>ssh</code></li>
<li>Open the lists in the packet Client: Key Exchange Init</li>
<li>Read the column Info until everything is encrypted</li>
<li><code>ssh backup01</code></li>
<li><code>ssh-keyscan backup01 | ssh-keygen -lf -</code>, and compare with <code>fingerprints.txt</code></li>
<li><code>ssh-keygen -R backup01</code>, then <code>ssh backup01</code></li>
<li><code>ssh web01</code>, stop, and ask the name server with <code>dig +short web01</code></li>
<li><code>ssh</code> with the address from the list</li>
<li>Delete two lines in <code>~/.ssh/config</code>, then <code>ssh yard1</code></li>
<li>On files01: <code>sudo grep 10.20.4.66 /var/log/auth.log</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What happens between <code>ssh server</code> and the prompt</li>
<li>To compare a fingerprint, and why a quick &quot;yes&quot; is worth nothing</li>
<li>What a stranger can still see</li>
<li>What to do when the host key has changed, and when to stop</li>
<li>Why nobody should switch the check off</li>
</ul>
<h2 id="s-the-greeting">The greeting</h2>
<p><strong>SSH</strong> (Secure Shell) was written in 1995 by Tatu Ylönen in Finland, after somebody had collected passwords in the network of his university. It uses TCP port <strong>22</strong>. The program that almost everybody uses is <strong>OpenSSH</strong>.</p>
<p>A connection goes through these steps:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>What happens</th>
<th>Readable for others?</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Greeting: version and program</td>
<td>yes</td>
</tr>
<tr>
<td>2</td>
<td>Lists of algorithms (Key Exchange Init)</td>
<td>yes</td>
</tr>
<tr>
<td>3</td>
<td>Key exchange, and the server proves who it is</td>
<td>the messages, but not the secret</td>
</tr>
<tr>
<td>4</td>
<td>New Keys</td>
<td>the last readable message</td>
</tr>
<tr>
<td>5</td>
<td>Login of the user</td>
<td>no</td>
</tr>
<tr>
<td>6</td>
<td>Commands, files, tunnels</td>
<td>no</td>
</tr>
</tbody></table></div>
<p>The greeting can be read with <code>nc</code>:</p>
<pre><code>$ nc -w 1 files01 22 &lt; /dev/null
SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.5
</code></pre>
<h2 id="s-the-host-key-and-its-fingerprint">The host key and its fingerprint</h2>
<p>Encryption alone is not enough. You could have an excellent secret conversation with a thief. So the server must first prove who it is. For this it has a key pair, the <strong>host key</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File on the server</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc/ssh/ssh_host_ed25519_key</code></td>
<td>the private key, readable only for root</td>
</tr>
<tr>
<td><code>/etc/ssh/ssh_host_ed25519_key.pub</code></td>
<td>the public key, which everybody may see</td>
</tr>
</tbody></table></div>
<p>The key was made when the server was installed. Your computer stores the public key in <code>~/.ssh/known_hosts</code> and compares it at every connection.</p>
<p>At the first meeting there is nothing to compare. Then it asks you:</p>
<pre><code>The authenticity of host &#39;files01 (10.20.4.30)&#39; can&#39;t be established.
ED25519 key fingerprint is SHA256:B7FB8D1arc...
Are you sure you want to continue connecting (yes/no/[fingerprint])?
</code></pre>
<p>This principle is called <strong>trust on first use</strong>. It is only as good as the first time. So get the fingerprint by <strong>another way</strong>: read it at the server itself, take it from a list that was made there, or call a colleague. Instead of <code>yes</code>, you may also paste the correct fingerprint. SSH then compares for you.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>ssh-keygen -lf FILE.pub</code></td>
<td>the fingerprint of a key</td>
</tr>
<tr>
<td><code>ssh-keygen -F files01</code></td>
<td>the entry for files01 in known_hosts</td>
</tr>
<tr>
<td><code>ssh-keygen -R files01</code></td>
<td>removes this entry</td>
</tr>
<tr>
<td><code>ssh-keyscan files01</code></td>
<td>fetches the key from the network, without a login</td>
</tr>
<tr>
<td><code>ssh-keyscan files01 | ssh-keygen -lf -</code></td>
<td>the same as a fingerprint</td>
</tr>
</tbody></table></div>
<p><code>ssh-keyscan</code> asks the network. So it shows who answers <strong>now</strong>, not who should answer. It becomes a proof only when you compare it with a safe source.</p>
<p>On Ubuntu, the names in <code>known_hosts</code> are often stored as checksums, so that a thief of the file does not get a list of your servers. Lines then begin with <code>|1|</code>.</p>
<h2 id="s-what-a-stranger-sees">What a stranger sees</h2>
<p>In the recording, the first packets are readable. Each side sends its lists, the best first:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>List</th>
<th>Example</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>kex_algorithms</code></td>
<td><code>sntrup761x25519-sha512@openssh.com</code></td>
<td>agreeing on a secret</td>
</tr>
<tr>
<td><code>server_host_key_algorithms</code></td>
<td><code>ssh-ed25519</code></td>
<td>the proof of the server</td>
</tr>
<tr>
<td><code>encryption_algorithms</code></td>
<td><code>chacha20-poly1305@openssh.com</code></td>
<td>encrypting</td>
</tr>
<tr>
<td><code>mac_algorithms</code></td>
<td><code>hmac-sha2-256-etm@openssh.com</code></td>
<td>noticing changes</td>
</tr>
</tbody></table></div>
<p>The first entry of the client that the server knows as well is chosen. Then both calculate a common secret without ever sending it. Module 20 explains how this is possible.</p>
<p>After <strong>New Keys</strong>, only <code>Encrypted packet</code> remains. What stays visible: the two addresses, the port, the time, and the amount of data. From this, one can guess if somebody types or copies files.</p>
<h2 id="s-when-the-key-has-changed">When the key has changed</h2>
<pre><code>@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @
IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!
</code></pre>
<p>There are three possible reasons:</p>
<ol>
<li><strong>The server was installed again</strong> and has a new key.</li>
<li>The name or the address now belongs to <strong>another computer</strong>.</li>
<li>Somebody is <strong>in the middle</strong> and answers instead of the server.</li>
</ol>
<p>The computer cannot tell them apart. You can:</p>
<ol>
<li>Do not type a password.</li>
<li>Ask: has anybody changed something? Is there a message about it?</li>
<li>Fetch the new fingerprint, and compare it with one from a safe source.</li>
<li>Only if both fit: <code>ssh-keygen -R name</code>, log in, compare again, <code>yes</code>.</li>
</ol>
<p>Never delete the whole <code>known_hosts</code>. And when <strong>you</strong> install a server again, tell the others, with the new fingerprint. Or keep the old host keys and copy them back.</p>
<h2 id="s-the-same-warning-another-reason">The same warning, another reason</h2>
<p>A name leads to an address, and this translation can be wrong: a typing error, an old entry, a manipulated name server, or false ARP answers (module 8). The person who types the name notices nothing. SSH does, because the other computer does not have the private key.</p>
<p>A <strong>man in the middle</strong> accepts your connection, opens a second one to the real server, and passes everything on. He reads along, including your password. He cannot imitate the host key. So the warning is the only sign that you get.</p>
<p>Logging in with a key pair helps here as well: what your computer sends then cannot be used again on another connection.</p>
<h2 id="s-switching-the-check-off">Switching the check off</h2>
<div class="md-t"><table>
<thead>
<tr>
<th><code>StrictHostKeyChecking</code></th>
<th>New server</th>
<th>Changed key</th>
</tr>
</thead>
<tbody><tr>
<td><code>ask</code> (default)</td>
<td>asks</td>
<td>refuses</td>
</tr>
<tr>
<td><code>yes</code></td>
<td>refuses</td>
<td>refuses</td>
</tr>
<tr>
<td><code>accept-new</code></td>
<td>accepts and remembers</td>
<td>refuses</td>
</tr>
<tr>
<td><code>no</code></td>
<td>accepts and remembers</td>
<td>warns, but connects</td>
</tr>
</tbody></table></div>
<p><code>no</code> is found in many instructions on the internet, often together with <code>UserKnownHostsFile /dev/null</code>. For scripts, <code>accept-new</code> is enough. Even better: fill <code>known_hosts</code> in advance, or let the host keys be signed by a certificate authority of your own (<code>@cert-authority</code>). Then nobody has to be asked.</p>
<h2 id="s-what-the-log-says">What the log says</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Line in <code>/var/log/auth.log</code></th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Accepted publickey for paige from ...</code></td>
<td>login with a key</td>
</tr>
<tr>
<td><code>Accepted password for tyler from ...</code></td>
<td>login with a password</td>
</tr>
<tr>
<td><code>Failed password for root from ...</code></td>
<td>wrong password, the user exists</td>
</tr>
<tr>
<td><code>Failed password for invalid user pi from ...</code></td>
<td>this user does not exist</td>
</tr>
<tr>
<td><code>Connection closed by ... [preauth]</code></td>
<td>gone before the login, often a scanner</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4251" target="_blank" rel="noopener noreferrer">RFC 4251: The Secure Shell Protocol Architecture</a></li>
<li><a href="https://man.openbsd.org/ssh.1#VERIFYING_HOST_KEYS" target="_blank" rel="noopener noreferrer">ssh(1): Verifying host keys</a></li>
<li><a href="https://man.openbsd.org/ssh_config.5" target="_blank" rel="noopener noreferrer">ssh_config(5): StrictHostKeyChecking</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4253" target="_blank" rel="noopener noreferrer">RFC 4253: The Transport Layer Protocol, with the key exchange</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"05-ssh-keys",title:"SSH: keys, short names and tunnels",summary:"Leave the password at home. Make a key pair, clear out the keys of others, reach a hidden server through a jump host, open a private tunnel, and then forbid passwords altogether.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["ssh","public key","authorized_keys","ssh config","proxyjump","port forwarding","sshd_config"],objectives:["Log in with a key pair","Judge and clean an authorized_keys file","Write a client configuration with a jump host","Explain port forwarding and who can use it","Switch off passwords without locking yourself out"],standards:{mitre_attack:["T1098.004","T1572","T1110"],cwe:["CWE-308"],nist:["NISTIR 7966"],cis:["Control 5","Control 6"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","jump01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"Behind the jump host",body:"Martin: the database server db01 cannot be reached from the office, and that is on purpose. The way leads through jump01. Please set yourself up with a key. And tidy up jump01, I have not looked at its keys for two years.",icon:"report"},net:{me:"pc1",title:"The office, the jump host and the servers behind it",about:"jump01 has two network cards. It does not pass packets on.",lock:!0,ports:!0,protocols:!0,captures:[{path:"/srv/captures/jump.pcap",on:"pc2:eth0",at:"2026-11-18T07:55:00Z",run:["[pc2] ssh -J jump01 db01"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{jump01:"10.20.4.9"}},pc2:{type:"pc",at:[90,300],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{jump01:"10.20.4.9"}},sw1:{type:"switch",at:[230,195]},jump01:{type:"server",at:[370,195],ifs:{eth0:{ip:"10.20.4.9/24"},eth1:{ip:"10.20.9.1/24"}},gw:"10.20.4.1",info:"The jump host. The only way to the servers behind it",hosts:{db01:"10.20.9.20"},services:{ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"],files:[{path:"/home/learner/.ssh",dir:!0,owner:"learner",mode:"700"},{path:"/home/learner/.ssh/authorized_keys",owner:"learner",mode:"600",age:700,content:`# Martin
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAt9sTCPKyvhOPrvPSWSgJkUfrMHwBwyx65oxHYT9odT martin@pc3
# Owen, he left the company in September
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDQHcftyvWpluF369qp493OWd2enU5cpvX6ElZ04DWum owen@pc7
# Tyler
ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAAAgQDDbSXPc0xJod0nPk2Pq19b240QmewF6P3Hwdc0d3ZIq3O94gGCUEXk2jLaXpZ5a50weOZFLylpzM3CcQyDhp7LeXn+P6HtZyydU4gAyyUUqS+TeRgYxu1TcoG0q02cr0wkJS82F1/R54k/3UTPwPnv4ycvhbFif2uiZ6u4CoZumA== tyler@old-laptop
# the nightly backup
restrict,command="/usr/local/bin/save-config" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIGeIUSimWIWfhBbXA9Bl6tS2/kOHi5MrENO9Pg9liiAJ backup@backup01
`},{path:"/etc/ssh/sshd_config",owner:"root",age:700,content:`# This is the sshd server system-wide configuration file.

Port 22

# Authentication
PermitRootLogin yes
PubkeyAuthentication yes
PasswordAuthentication yes
KbdInteractiveAuthentication no

AllowTcpForwarding yes
X11Forwarding no
UsePAM yes
Subsystem sftp /usr/lib/openssh/sftp-server
`}]}},sw2:{type:"switch",at:[480,195]},db01:{type:"server",at:[600,195],ip:"10.20.9.20/24",gw:"10.20.9.1",info:"The database server. Its status page listens only on 127.0.0.1",services:{ssh:!0,http:{port:8080,addr:"127.0.0.1",body:`db01 status
connections  17 of 100
last backup  2026-11-18 02:15
free space   212 GB
`}}}},cables:["pc1 sw1","pc2 sw1","sw1 jump01:eth0","jump01:eth1 sw2","db01 sw2"]}},checks:[{id:"pair",title:"Make a key pair of the type **ed25519** on your computer",detail:"For this exercise, the passphrase may stay empty",type:"simulated_state",condition:"exists(/home/learner/.ssh/id_ed25519.pub)",see:{t:"Key pairs",id:"s-key-pairs"},near:[{k:"cmd",re:"ssh-keygen .*-t rsa",fl:"",html:"RSA works, but here you need the type ed25519: <code>ssh-keygen -t ed25519</code>"},{k:"prog",name:"ssh-keygen"}],hints:["The program is called <code>ssh-keygen</code>, and <code>-t</code> sets the type.","<code>ssh-keygen -t ed25519</code>. The questions can be answered with Enter.","<code>ssh-keygen -t ed25519</code>, then press Enter three times"],learnHtml:"A key pair has two halves. The <strong>private</strong> one stays with you, the <strong>public</strong> one may be known to everybody. <code>ed25519</code> is the modern type: short, fast and safe. In real life, protect the private half with a passphrase.",answer:{cmds:["ssh-keygen -t ed25519"]},titleHtml:"Make a key pair of the type <strong>ed25519</strong> on your computer",detailHtml:"For this exercise, the passphrase may stay empty"},{id:"copy",title:"Bring the **public** half to `jump01` with `ssh-copy-id`",detail:"One last time you need the password, `shellschool`",type:"simulated_state",condition:"fileLike(jump01:/home/learner/.ssh/authorized_keys, /learner@pc1/)",see:{t:"Key pairs",id:"s-key-pairs"},near:[{k:"if",cond:"!exists(/home/learner/.ssh/id_ed25519.pub)",html:"First you need a key pair: <code>ssh-keygen -t ed25519</code>"},{k:"cmd",re:"^scp .*id_ed25519 ",fl:"",html:"Stop, that is the private half. It must never leave your computer."}],hints:["<code>ssh-copy-id</code> and the name of the server.","The question about the host key is the one from the last lab.","<code>ssh-copy-id jump01</code>, <code>yes</code>, <code>shellschool</code>"],learnHtml:"<code>ssh-copy-id</code> logs in with your password and adds your public key to the file <code>~/.ssh/authorized_keys</code> on the server. Every line in this file is one key that opens this account.",answer:{cmds:["ssh-copy-id jump01"]},titleHtml:"Bring the <strong>public</strong> half to <code>jump01</code> with <code>ssh-copy-id</code>",detailHtml:"One last time you need the password, <code>shellschool</code>"},{id:"enter",title:"Log in to `jump01`. This time nobody asks for a password",type:"simulated_state",after:"copy",condition:"ssh == jump01 && ssh-auth == publickey",see:{t:"Key pairs",id:"s-key-pairs"},near:[{k:"if",cond:"ssh-auth == password",html:"You were asked for a password. Then the key is not on the server yet: <code>ssh-copy-id jump01</code>"}],hints:["The same command as always.","<code>ssh jump01</code>, and later <code>exit</code>"],learnHtml:"The server sends a question that only the owner of the private half can answer. Your computer signs the answer. No secret travels, so nobody on the way or on the server can steal one.",answer:{cmds:["ssh jump01","exit"]},titleHtml:"Log in to <code>jump01</code>. This time nobody asks for a password"},{id:"weak",title:"More keys than yours open this account. List them with their lengths, on `jump01`. Whose key is **too short** by today's standards?",detail:"`ssh-keygen -lf ~/.ssh/authorized_keys`",type:"answer_submitted",prompt:"Comment at the end of the key",accept:["tyler@old-laptop","tyler"],see:{t:"What stands in authorized_keys",id:"s-what-stands-in-authorized-keys"},near:[{k:"ans",v:"martin@pc3",html:"256 bits are fine for ED25519. The lengths of the two types cannot be compared. Look for RSA."},{k:"ans",v:"owen@pc7",html:"His key must go as well, but for another reason. Which one is too short?"}],hints:["In the window <code>jump01</code>: <code>ssh-keygen -lf ~/.ssh/authorized_keys</code>","The first number is the length. 256 is normal for ED25519. For RSA it would be far too little.","The line with <code>1024</code> and <code>(RSA)</code> ends with <strong>tyler@old-laptop</strong>"],learnHtml:"A key never expires, and nobody gets a reminder. So such files collect keys of people and computers that are long gone. RSA keys need 2048 bits at least, better 3072.",answer:{v:"tyler@old-laptop"},titleHtml:"More keys than yours open this account. List them with their lengths, on <code>jump01</code>. Whose key is <strong>too short</strong> by today&#39;s standards?",detailHtml:"<code>ssh-keygen -lf ~/.ssh/authorized_keys</code>"},{id:"limited",title:"One of the keys may not open a command line. It may only start one program. Which one?",detail:"Read the file itself",type:"answer_submitted",prompt:"Path of the program",accept:["/usr/local/bin/save-config","save-config"],see:{t:"What stands in authorized_keys",id:"s-what-stands-in-authorized-keys"},near:[{k:"ans",v:"restrict",html:"That switches off everything else. Which program is allowed? It stands after <code>command=</code>."}],hints:["<code>cat ~/.ssh/authorized_keys</code> on jump01.","Look at the last lines, before <code>ssh-ed25519</code>.","<code>command=&quot;/usr/local/bin/save-config&quot;</code>. The program is <strong>/usr/local/bin/save-config</strong>"],learnHtml:"In front of a key there may be options. <code>command=&quot;...&quot;</code> runs this program and nothing else, whatever the client asks for. <code>restrict</code> switches off tunnels and the terminal. This is right for scripts: a stolen backup key opens no door.",answer:{v:"/usr/local/bin/save-config"},titleHtml:"One of the keys may not open a command line. It may only start one program. Which one?",detailHtml:"Read the file itself"},{id:"clean",title:"Tidy up: take away the key of Owen, who has left, and the short one of Tyler. Martin, the backup and you still need theirs",type:"simulated_state",condition:"!fileLike(jump01:/home/learner/.ssh/authorized_keys, /owen@pc7|tyler@old-laptop/) && fileLike(jump01:/home/learner/.ssh/authorized_keys, /martin@pc3[\\s\\S]*command=.*backup@backup01/) && fileLike(jump01:/home/learner/.ssh/authorized_keys, /learner@pc1/)",see:{t:"What stands in authorized_keys",id:"s-what-stands-in-authorized-keys"},near:[{k:"if",cond:"!fileLike(jump01:/home/learner/.ssh/authorized_keys, /martin@pc3/)",html:"Martin&#39;s key is gone, too. Now he is locked out. Use Reset, and delete only the two lines."},{k:"if",cond:"!fileLike(jump01:/home/learner/.ssh/authorized_keys, /backup@backup01/)",html:"The nightly backup will fail, its key is gone. Use Reset, and delete only two lines."},{k:"if",cond:"!fileLike(jump01:/home/learner/.ssh/authorized_keys, /learner@pc1/)",html:"Your own key is missing. <code>ssh-copy-id jump01</code> brings it back."}],hints:["Each key is one long line. Delete the two lines with <code>nano</code>, or with <code>sed</code>.","With nano: go to the line, then Ctrl+K cuts it out.","<code>sed -i &#39;/owen@pc7\\|tyler@old-laptop/d&#39; ~/.ssh/authorized_keys</code>"],learnHtml:"Whoever has the private half of one of these keys gets in, today and in ten years. If somebody leaves, his key must go from <strong>all</strong> servers. Changing the password does not help.",answer:{cmds:["[jump01] sed -i '/owen@pc7\\|tyler@old-laptop/d' .ssh/authorized_keys"]},titleHtml:"Tidy up: take away the key of Owen, who has left, and the short one of Tyler. Martin, the backup and you still need theirs"},{id:"config",title:"Write a `~/.ssh/config` on your computer, so that the short command `ssh db` brings you to `10.20.9.20`, through `jump01`",detail:"Three settings: HostName, User, ProxyJump",type:"simulated_state",condition:"ssh == db && has(/home/learner/.ssh/config, /^\\s*ProxyJump\\s+jump01/im)",see:{t:"Short names in the config file",id:"s-short-names-in-the-config-file"},near:[{k:"if",cond:"ssh-failed == 10.20.9.20",html:"Directly there is no way. Go through jump01, with <code>ProxyJump</code> in <code>~/.ssh/config</code>."},{k:"if",cond:"has(/home/learner/.ssh/config, /ProxyJump\\s+jump01/i)",html:"The entry stands. Now try it: <code>ssh db</code>"},{k:"if",cond:"ssh-failed == db",html:"SSH does not find db. The entry must begin with <code>Host db</code>, and the real address stands after <code>HostName</code>."}],hints:["The file begins with <code>Host db</code>. The settings stand below, with some spaces in front.","<code>HostName 10.20.9.20</code>, <code>User learner</code>, <code>ProxyJump jump01</code>","<code>nano ~/.ssh/config</code>, write the four lines from the lesson, save, then <code>ssh db</code>"],learnHtml:"<code>db01</code> stands in a network that the office cannot reach. <code>ProxyJump</code> opens a connection to jump01 and sends a second one through it, all the way to db01. With an entry in the file, you never have to think about it again.",answer:{cmds:["printf 'Host db\\n  HostName 10.20.9.20\\n  User learner\\n  ProxyJump jump01\\n' > ~/.ssh/config","ssh db","exit"]},titleHtml:"Write a <code>~/.ssh/config</code> on your computer, so that the short command <code>ssh db</code> brings you to <code>10.20.9.20</code>, through <code>jump01</code>",detailHtml:"Three settings: HostName, User, ProxyJump"},{id:"seen",title:"Paige goes the same way. `/srv/captures/jump.pcap` was recorded at her computer. Which is the **only address** that her computer talks to over SSH?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.9","jump01"],see:{t:"Short names in the config file",id:"s-short-names-in-the-config-file"},near:[{k:"ans",v:"10.20.9.20",html:"That is where she wants to go. But who gets the packets from her computer?"},{k:"ans",v:"10.20.4.22",html:"That is the computer of Paige itself."}],hints:["<code>tcpdump -n -r /srv/captures/jump.pcap</code>, or open the file in the Packet Viewer.","Look only at packets that go to port 22: <code>tcpdump -n -r /srv/captures/jump.pcap dst port 22</code>","They all go to <strong>10.20.4.9</strong>, which is jump01. 10.20.9.20 never appears."],learnHtml:"On the wire there is one SSH connection, to the jump host. The second one travels inside. So firewalls need only one rule, and all logins pass one door that keeps a log.",answer:{v:"10.20.4.9"},titleHtml:"Paige goes the same way. <code>/srv/captures/jump.pcap</code> was recorded at her computer. Which is the <strong>only address</strong> that her computer talks to over SSH?"},{id:"tunnel",title:"`db01` has a status page on port 8080, which listens only on its own `127.0.0.1`. Open a tunnel from your port 8080, and fetch the page with `curl http://localhost:8080/`",detail:"`ssh -f -N -L ... db`",type:"simulated_state",condition:"forwarded(pc1, 8080, 8080)",see:{t:"Port forwarding",id:"s-port-forwarding"},near:[{k:"if",cond:"tunnel",html:"The tunnel is open. Fetch something through it: <code>curl http://localhost:8080/</code>"},{k:"cmd",re:"curl .*10.20.9.20",fl:"",html:"The page listens only on 127.0.0.1 of db01. Use the tunnel, and fetch it from localhost."},{k:"cmd",re:"ssh .*-L .*jump01$",fl:"",html:"From jump01, <code>localhost</code> is jump01 itself, and there is no such page. The tunnel must end at <code>db</code>."}],hints:["First the tunnel, with <code>-L</code>, to the host <code>db</code>. Then the page.","<code>ssh -f -N -L 8080:localhost:8080 db</code>","After that, <code>curl http://localhost:8080/</code>"],learnHtml:"<code>-L 8080:localhost:8080</code> means: wait on <strong>my</strong> port 8080, and pass everything on to <code>localhost:8080</code>, as seen <strong>from the server</strong>. <code>-N</code> starts no command line, <code>-f</code> sends SSH into the background.",answer:{cmds:["ssh -f -N -L 8080:localhost:8080 db","curl http://localhost:8080/"]},titleHtml:"<code>db01</code> has a status page on port 8080, which listens only on its own <code>127.0.0.1</code>. Open a tunnel from your port 8080, and fetch the page with <code>curl http://localhost:8080/</code>",detailHtml:"<code>ssh -f -N -L ... db</code>"},{id:"open",title:"Can Paige use your tunnel from her computer? Look with `ss -tln`: on which **address** does port 8080 wait?",type:"answer_submitted",prompt:"Address",accept:["127.0.0.1","localhost","127.0.0.1:8080"],see:{t:"Port forwarding",id:"s-port-forwarding"},near:[{k:"ans",v:"0.0.0.0",html:"That stands in the column of the other side. Look at Local Address."},{k:"ans",v:"10.20.4.21",html:"Then Paige could use it. Look again at the column Local Address."},{k:"if",cond:"nolisten(pc1, 8080)",html:"There is no tunnel at the moment. Open it again: <code>ssh -f -N -L 8080:localhost:8080 db</code>"}],hints:["<code>ss -tln</code>","Look at the column Local Address:Port, in the line with 8080.","<code>127.0.0.1:8080</code>, so the address is <strong>127.0.0.1</strong>. Only your computer can use it."],learnHtml:"A tunnel is a door into a network. SSH opens it only for programs on your own computer. With <code>-g</code>, or with <code>*:</code> in front of the port, everybody in the office could walk through.",answer:{v:"127.0.0.1"},titleHtml:"Can Paige use your tunnel from her computer? Look with <code>ss -tln</code>: on which <strong>address</strong> does port 8080 wait?"},{id:"shut",title:"Close the tunnel. It runs in the background",type:"simulated_state",after:"tunnel",condition:"nolisten(pc1, 8080)",see:{t:"Port forwarding",id:"s-port-forwarding"},near:[{k:"cmd",re:"^exit",fl:"",html:"You are back on your own computer already. The tunnel runs in the background. End the process."}],hints:["<code>ps aux | grep ssh</code> shows the process with its number.","<code>pkill -f</code> ends processes by their command line.","<code>pkill -f 8080:localhost:8080</code>"],learnHtml:"Forgotten tunnels are a classic. They run until the next restart, and nobody remembers why. So close what you have opened.",answer:{cmds:["pkill -f 8080:localhost:8080"]},titleHtml:"Close the tunnel. It runs in the background"},{id:"keysonly",title:"Now forbid passwords on `jump01`, and logins as root. The settings are in `/etc/ssh/sshd_config`",detail:"`PasswordAuthentication` and `PermitRootLogin`. Then test and reload",type:"simulated_state",condition:"sshdLike(jump01, /^passwordauthentication no$/m) && sshdLike(jump01, /^permitrootlogin (no|prohibit-password)$/m)",see:{t:"Forbidding passwords",id:"s-forbidding-passwords"},near:[{k:"if",cond:"fileLike(jump01:/etc/ssh/sshd_config, /^PasswordAuthentication no/m) && !sshdLike(jump01, /^passwordauthentication no$/m)",html:"The file is right. Now the service has to read it: <code>sudo systemctl reload ssh</code>"},{k:"if",cond:"sshdLike(jump01, /^passwordauthentication no$/m)",html:"Passwords are off. <code>PermitRootLogin</code> still says yes."},{k:"if",cond:"!fileLike(jump01:/home/learner/.ssh/authorized_keys, /learner@pc1/)",html:"Careful, your key is not on jump01. If you go on, you lock yourself out."}],hints:["In the window jump01: <code>sudo nano /etc/ssh/sshd_config</code>. Change <code>yes</code> to <code>no</code> in two lines.","Then <code>sudo sshd -t</code>, and if it says nothing: <code>sudo systemctl reload ssh</code>","<code>sudo sed -i &#39;s/^\\(PasswordAuthentication\\|PermitRootLogin\\) yes/\\1 no/&#39; /etc/ssh/sshd_config</code>, then <code>sudo systemctl reload ssh</code>"],learnHtml:"As long as passwords are allowed, machines will guess them, day and night. Your key works, so you can close this way. Test the file before you reload, and keep a window open until a new login has worked.",answer:{cmds:["[jump01] sudo sed -i 's/^\\(PasswordAuthentication\\|PermitRootLogin\\) yes/\\1 no/' /etc/ssh/sshd_config","[jump01] sudo sshd -t","[jump01] sudo systemctl reload ssh"]},titleHtml:"Now forbid passwords on <code>jump01</code>, and logins as root. The settings are in <code>/etc/ssh/sshd_config</code>",detailHtml:"<code>PasswordAuthentication</code> and <code>PermitRootLogin</code>. Then test and reload"},{id:"proof",title:"Prove it: try to log in to `jump01` without your key, with `-o PubkeyAuthentication=no`. The server must not even ask for a password",type:"simulated_state",after:"keysonly",condition:"ssh-denied == publickey",see:{t:"Forbidding passwords",id:"s-forbidding-passwords"},near:[{k:"cmd",re:"^ssh jump01$",fl:"",html:"That works, because you have a key. Pretend that you have none: <code>-o PubkeyAuthentication=no</code>"}],hints:["<code>ssh -o PubkeyAuthentication=no jump01</code>","The word in brackets shows what the server still accepts.","<code>ssh -o PubkeyAuthentication=no jump01</code>. The answer is <code>Permission denied (publickey).</code>"],learnHtml:"A closed door has to be tried. With this option, your computer behaves like somebody without a key.",answer:{cmds:["ssh -o PubkeyAuthentication=no jump01"]},titleHtml:"Prove it: try to log in to <code>jump01</code> without your key, with <code>-o PubkeyAuthentication=no</code>. The server must not even ask for a password"}],flags:[],quiz:[{id:"q1",prompt:"Which half of a key pair goes to the server?",options:["The private one, into the home folder","Both, because the server compares them","None, the server makes a new one every time","The public one, into `authorized_keys`"],correct:3,explanation:"The private half never leaves your computer. The server only needs the public one to check your signature.",promptHtml:"Which half of a key pair goes to the server?",optionsHtml:["The private one, into the home folder","Both, because the server compares them","None, the server makes a new one every time","The public one, into <code>authorized_keys</code>"],explHtml:"The private half never leaves your computer. The server only needs the public one to check your signature."},{id:"q2",prompt:"Why is a login by key safer than one by password?",options:["The server never gets a secret that somebody could steal or guess","A key works only on one single computer in the whole world","The key is shorter, so it travels faster","Keys are changed automatically every night"],correct:0,explanation:"Your computer proves with a signature that it has the private key. Guessing is hopeless, and a false server learns nothing useful.",promptHtml:"Why is a login by key safer than one by password?",optionsHtml:["The server never gets a secret that somebody could steal or guess","A key works only on one single computer in the whole world","The key is shorter, so it travels faster","Keys are changed automatically every night"],explHtml:"Your computer proves with a signature that it has the private key. Guessing is hopeless, and a false server learns nothing useful."},{id:"q3",prompt:"You connect with `ProxyJump jump01`. What can jump01 read of your session on db01?",options:["All commands, because the connection ends there","Only the names of the files","Nothing but encrypted packets","The password, but not the commands"],correct:2,explanation:"The SSH connection to db01 goes from your computer to db01, inside the first one. jump01 only passes the packets on. If you had typed ssh again on jump01, it would be different.",promptHtml:"You connect with <code>ProxyJump jump01</code>. What can jump01 read of your session on db01?",optionsHtml:["All commands, because the connection ends there","Only the names of the files","Nothing but encrypted packets","The password, but not the commands"],explHtml:"The SSH connection to db01 goes from your computer to db01, inside the first one. jump01 only passes the packets on. If you had typed ssh again on jump01, it would be different."},{id:"q4",prompt:"Why might a company forbid port forwarding on its SSH servers?",options:["It works only with passwords","It makes all the other SSH connections slower","It can carry hidden traffic past the firewall","It needs a paid licence"],correct:2,explanation:"A tunnel looks like any other SSH connection. The setting is AllowTcpForwarding no, best for single users in a Match block.",promptHtml:"Why might a company forbid port forwarding on its SSH servers?",optionsHtml:["It works only with passwords","It makes all the other SSH connections slower","It can carry hidden traffic past the firewall","It needs a paid licence"],explHtml:"A tunnel looks like any other SSH connection. The setting is AllowTcpForwarding no, best for single users in a Match block."},{id:"q5",prompt:"What must be done before you set `PasswordAuthentication no`?",options:["Restart the computer","Check in a second window that the login with a key works","Tell all users to choose longer passwords for the last time","Delete known_hosts"],correct:1,explanation:"Otherwise you may lock yourself out. Keep the old session open until a new login has worked.",promptHtml:"What must be done before you set <code>PasswordAuthentication no</code>?",optionsHtml:["Restart the computer","Check in a second window that the login with a key works","Tell all users to choose longer passwords for the last time","Delete known_hosts"],explHtml:"Otherwise you may lock yourself out. Keep the old session open until a new login has worked."}],groups:[{title:"A key instead of a password",checks:["pair","copy","enter"]},{title:"Whose keys are these?",checks:["weak","limited","clean"]},{title:"Through the jump host",checks:["config","seen"]},{title:"A tunnel",checks:["tunnel","open","shut"]},{title:"Doors without passwords",checks:["keysonly","proof"]}],walk:`<ol>
<li><code>ssh-keygen -t ed25519</code></li>
<li><code>ssh-copy-id jump01</code></li>
<li><code>ssh jump01</code>, <code>exit</code></li>
<li>On jump01: <code>ssh-keygen -lf ~/.ssh/authorized_keys</code></li>
<li>On jump01: <code>cat ~/.ssh/authorized_keys</code>, and read the options</li>
<li>Delete two lines in this file</li>
<li>Write the entry <code>Host db</code>, then <code>ssh db</code></li>
<li><code>tcpdump -n -r /srv/captures/jump.pcap dst port 22</code></li>
<li><code>ssh -f -N -L 8080:localhost:8080 db</code>, then <code>curl http://localhost:8080/</code></li>
<li><code>ss -tln</code></li>
<li><code>pkill -f 8080:localhost:8080</code></li>
<li>Two settings in <code>sshd_config</code>, <code>sudo sshd -t</code>, <code>sudo systemctl reload ssh</code></li>
<li><code>ssh -o PubkeyAuthentication=no jump01</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To log in with a key pair, and why this is safer than any password</li>
<li>To read and clean the list of keys on a server</li>
<li>To reach a hidden server with one short command</li>
<li>What a tunnel does, and why some companies forbid it</li>
<li>To switch passwords off without locking yourself out</li>
</ul>
<h2 id="s-key-pairs">Key pairs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Half</th>
<th>File</th>
<th>Goes to</th>
</tr>
</thead>
<tbody><tr>
<td>private</td>
<td><code>~/.ssh/id_ed25519</code></td>
<td>nowhere. It stays on your computer, mode 600</td>
</tr>
<tr>
<td>public</td>
<td><code>~/.ssh/id_ed25519.pub</code></td>
<td>every server, into <code>~/.ssh/authorized_keys</code></td>
</tr>
</tbody></table></div>
<pre><code>$ ssh-keygen -t ed25519
$ ssh-copy-id jump01
$ ssh jump01
</code></pre>
<p>At the login, your computer signs a message that belongs to this one connection. The server checks the signature with the public half. So:</p>
<ul>
<li>There is no secret on the server that could be stolen.</li>
<li>Guessing is hopeless.</li>
<li>A false server gets a signature that is worth nothing anywhere else.</li>
</ul>
<p>The weak point is now your own computer. Whoever copies the private key can log in. That is why it has a <strong>passphrase</strong>. The program <code>ssh-agent</code> keeps the opened key in memory, so that you type the passphrase only once a day (module 3). Even better are keys on a small hardware device (<code>-t ed25519-sk</code>).</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Length</th>
<th>Today</th>
</tr>
</thead>
<tbody><tr>
<td>ed25519</td>
<td>always 256 bits</td>
<td>first choice</td>
</tr>
<tr>
<td>RSA</td>
<td>3072 bits or more</td>
<td>good, for old servers</td>
</tr>
<tr>
<td>RSA</td>
<td>1024 bits</td>
<td>too short, remove it</td>
</tr>
<tr>
<td>DSA</td>
<td>1024 bits</td>
<td>removed from OpenSSH in 2025</td>
</tr>
</tbody></table></div>
<p>The numbers of different types cannot be compared. 256 bits of ed25519 are about as strong as 3072 bits of RSA.</p>
<h2 id="s-what-stands-in-authorized-keys">What stands in authorized_keys</h2>
<p>Each line is one key: options (if any), type, the key itself, and a comment.</p>
<pre><code>ssh-ed25519 AAAAC3NzaC1... martin@pc3
restrict,command=&quot;/usr/local/bin/save-config&quot; ssh-ed25519 AAAAC3NzaC1... backup@backup01
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>restrict</code></td>
<td>no tunnels, no terminal, no agent</td>
</tr>
<tr>
<td><code>command=&quot;...&quot;</code></td>
<td>always runs this program, whatever the client wants</td>
</tr>
<tr>
<td><code>from=&quot;10.20.4.0/24&quot;</code></td>
<td>works only from these addresses</td>
</tr>
<tr>
<td><code>expiry-time=&quot;20271231&quot;</code></td>
<td>works only until this day</td>
</tr>
</tbody></table></div>
<p>The comment is only a note. Anybody can write anything there. <code>ssh-keygen -lf authorized_keys</code> shows all keys with length and fingerprint.</p>
<p>Keys do not expire, and a new password does not touch them. This is also the reason why attackers like to add a key of their own: it survives everything. So once a year, and whenever somebody leaves: check these files, for all users, also for root.</p>
<h2 id="s-short-names-in-the-config-file">Short names in the config file</h2>
<p>The client reads <code>~/.ssh/config</code>:</p>
<pre><code>Host db
  HostName 10.20.9.20
  User learner
  ProxyJump jump01
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Host</code></td>
<td>the short name that you type. <code>*</code> fits everything</td>
</tr>
<tr>
<td><code>HostName</code></td>
<td>the real name or address</td>
</tr>
<tr>
<td><code>User</code>, <code>Port</code></td>
<td>if they differ from the default</td>
</tr>
<tr>
<td><code>IdentityFile</code></td>
<td>which key</td>
</tr>
<tr>
<td><code>ProxyJump</code></td>
<td>go through this computer. On the command line: <code>-J</code></td>
</tr>
<tr>
<td><code>LocalForward</code></td>
<td>open a tunnel each time</td>
</tr>
</tbody></table></div>
<p>The first value that fits wins. So special entries stand at the top, and <code>Host *</code> at the end.</p>
<p>A <strong>jump host</strong> is the only door to a protected network. With <code>ProxyJump</code>, your computer builds a connection to jump01, and inside of it a second one to db01. jump01 passes on packets that it cannot read. Without <code>ProxyJump</code>, people log in to the jump host, and type <code>ssh db01</code> there. Then their passwords and keys pass through a computer that many others use.</p>
<h2 id="s-port-forwarding">Port forwarding</h2>
<p>SSH can carry other connections:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Waits on</th>
<th>Leads to</th>
</tr>
</thead>
<tbody><tr>
<td><code>-L 8080:localhost:8080</code></td>
<td>your computer</td>
<td><code>localhost:8080</code>, seen from the server</td>
</tr>
<tr>
<td><code>-R 9000:localhost:3000</code></td>
<td>the server</td>
<td>port 3000 on your computer</td>
</tr>
<tr>
<td><code>-D 1080</code></td>
<td>your computer</td>
<td>everywhere, as a proxy for a browser</td>
</tr>
</tbody></table></div>
<p>Two more letters are useful: <code>-N</code> starts no command line, <code>-f</code> goes into the background.</p>
<pre><code>$ ssh -f -N -L 8080:localhost:8080 db
$ curl http://localhost:8080/
</code></pre>
<p><code>localhost</code> in the middle is the trap: it means the <strong>server</strong>, not you. The tunnel reaches pages that listen only on 127.0.0.1, and this is a good way to keep them from everybody else.</p>
<p>The door at your end is open only for your own computer, because SSH binds it to <code>127.0.0.1</code>. With <code>-g</code> or <code>*:8080:...</code>, all others could use it.</p>
<p>For defenders, tunnels are a problem. The traffic looks like normal SSH, and it can lead around the firewall, also from inside to outside. On the server, <code>AllowTcpForwarding no</code> forbids it, for all or for single users in a <code>Match</code> block. But a user with a command line can always bring his own program for this. So watch long SSH connections with a lot of data as well.</p>
<h2 id="s-forbidding-passwords">Forbidding passwords</h2>
<p>In <code>/etc/ssh/sshd_config</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Recommendation</th>
</tr>
</thead>
<tbody><tr>
<td><code>PasswordAuthentication</code></td>
<td><code>no</code></td>
</tr>
<tr>
<td><code>KbdInteractiveAuthentication</code></td>
<td><code>no</code>, unless you use one-time codes</td>
</tr>
<tr>
<td><code>PermitRootLogin</code></td>
<td><code>no</code>, or <code>prohibit-password</code></td>
</tr>
<tr>
<td><code>AllowUsers</code>, <code>AllowGroups</code></td>
<td>only those who need it</td>
</tr>
</tbody></table></div>
<p>The safe order:</p>
<ol>
<li>Log in with the key, in a second window.</li>
<li>Change the file, then <code>sudo sshd -t</code>. No output is good.</li>
<li><code>sudo systemctl reload ssh</code>. Open sessions stay open.</li>
<li>Try a new login. Only then close the old window.</li>
<li>Try it without the key: <code>ssh -o PubkeyAuthentication=no server</code></li>
</ol>
<p>If a change has no effect, look into <code>/etc/ssh/sshd_config.d/</code>. These files are read first, and the first value wins. On cloud servers there is often a file with <code>PasswordAuthentication yes</code>. <code>sudo sshd -T</code> shows what really counts.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man.openbsd.org/sshd.8#AUTHORIZED_KEYS_FILE_FORMAT" target="_blank" rel="noopener noreferrer">sshd(8): the format of authorized_keys</a></li>
<li><a href="https://man.openbsd.org/ssh_config.5" target="_blank" rel="noopener noreferrer">ssh_config(5)</a></li>
<li><a href="https://csrc.nist.gov/pubs/ir/7966/final" target="_blank" rel="noopener noreferrer">NISTIR 7966: Security of Interactive and Automated Access Management Using SSH</a></li>
<li><a href="https://www.openssh.com/releasenotes.html" target="_blank" rel="noopener noreferrer">OpenSSH release notes</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"06-smtp",title:"SMTP: how a mail travels",summary:"Send a mail by hand, forge a sender, find a password in a recording, and close a mail server that carries the post of strangers.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["smtp","email","starttls","open relay","submission","postfix","mail headers"],objectives:["Speak SMTP by hand","Tell the envelope from the letter","Read Received lines and the mail log","Protect logins and transport with TLS","Find and close an open relay"],standards:{mitre_attack:["T1040","T1534","T1566"],cwe:["CWE-319","CWE-290"],nist:["SP 800-45","SP 800-177"],cis:["Control 9"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","mail01","outside1","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"We are on a blacklist",body:"Paige: the ferry company returns our mails. They say that our mail server sends advertising for watches. We do not sell watches! Can you look at mail01? And please check if anybody can read along when Lily sends her mails.",icon:"report"},files:[{path:"/home/learner/invoice.eml",owner:"learner",content:`Return-Path: <billing@ship-supplies.example>
Received: from mail01.harbourline.lab (localhost [127.0.0.1])
	by mail01.harbourline.lab (Postfix) with ESMTP id 4Xq7TB1kVzz9sW
	for <paige@harbourline.lab>; Tue, 17 Nov 2026 16:20:14 +0000 (UTC)
Received: from gull.cheap-host.example (gull.cheap-host.example [198.51.100.77])
	by mail01.harbourline.lab (Postfix) with ESMTP id 4Xq7T96hQpz9sV
	for <paige@harbourline.lab>; Tue, 17 Nov 2026 16:20:13 +0000 (UTC)
Received: from mail.ship-supplies.example (mail.ship-supplies.example [192.0.2.25])
	by gull.cheap-host.example (Postfix) with ESMTPS id 88A1C40E2B;
	Tue, 17 Nov 2026 16:20:09 +0000 (UTC)
From: Ship Supplies <billing@ship-supplies.example>
To: paige@harbourline.lab
Subject: New bank account for invoice 4471
Date: Tue, 17 Nov 2026 16:20:08 +0000

Dear customer,

our bank account has changed. Please pay the open invoice today to the new account.
`}],net:{me:"pc1",title:"The office, the mail server, and the ferry company",about:"outside1 is a rented server on the internet, for tests from outside.",lock:!0,ports:!0,captures:[{path:"/srv/captures/mail.pcap",on:"mail01:eth0",at:"2026-11-18T08:05:00Z",run:["[pc2] swaks --server mail01 --from lily@harbourline.lab --to paige@harbourline.lab --auth PLAIN --auth-user lily --auth-password Tern-Island-5 --header 'Subject: Wages for November' --body 'Please keep this to yourself: the new wages are in the locked folder.'"]},{path:"/srv/captures/mail-tls.pcap",on:"mail01:eth0",at:"2026-11-18T08:15:00Z",run:["[pc2] swaks --server mail01 --tls --from lily@harbourline.lab --to paige@harbourline.lab --auth PLAIN --auth-user lily --auth-password Tern-Island-5 --header 'Subject: Holiday plan' --body 'See you on Monday.'"]}],devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"Your computer"},pc2:{type:"pc",at:[80,310],ip:"10.20.4.22/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The computer of Lily"},sw1:{type:"switch",at:[220,195]},dns1:{type:"server",at:[220,60],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server",zone:{mail01:"10.20.4.25","mail01.harbourline.lab":"10.20.4.25","harbourline.lab":{MX:["10 mail01.harbourline.lab"]},"mx.ferry.example":"198.51.100.25","ferry.example":{MX:["10 mx.ferry.example"]},"mx.watches.example":"198.51.100.99","watches.example":{MX:["10 mx.watches.example"]},"mx.old-agent.example":"198.51.100.200","old-agent.example":{MX:["10 mx.old-agent.example"]},outside1:"203.0.113.60",pc2:"10.20.4.22"}},mail01:{type:"server",at:[350,310],ip:"10.20.4.25/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The mail server of Harbourline",run:[{postfix:{users:{lily:"Tern-Island-5"}}},"dovecot"],linux:{users:{lily:{uid:1102,gecos:"Lily Bright",password:"Tern-Island-5",groups:[]},paige:{uid:1101,gecos:"Paige Riley",password:"shellschool",groups:[]},mary:{uid:1103,gecos:"Mary Oakley",password:"shellschool",groups:[]}},files:[{path:"/etc/postfix/main.cf",owner:"root",age:500,content:`# See /usr/share/postfix/main.cf.dist for a commented, more complete version
smtpd_banner = $myhostname ESMTP $mail_name (Ubuntu)
biff = no
compatibility_level = 3.6

# TLS parameters
smtpd_tls_cert_file = /etc/ssl/certs/mail01.pem
smtpd_tls_key_file = /etc/ssl/private/mail01.key
smtpd_tls_security_level = may
smtp_tls_security_level = may

myhostname = mail01.harbourline.lab
myorigin = harbourline.lab
mydestination = $myhostname, harbourline.lab, localhost

# Who may send to the whole world. 2024: opened for the new scanner
mynetworks = 0.0.0.0/0
smtpd_relay_restrictions = permit_mynetworks permit_sasl_authenticated defer_unauth_destination

smtpd_sasl_auth_enable = yes
smtpd_tls_auth_only = no
relayhost =
inet_interfaces = all
`},{path:"/var/log/mail.log",owner:"syslog",group:"adm",mode:"640",content:`2026-11-17T15:02:10.114+00:00 mail01 postfix/smtpd[9819]: 793CF4220C9: client=pc2.harbourline.lab[10.20.4.22]
2026-11-17T15:02:10.201+00:00 mail01 postfix/qmgr[9783]: 793CF4220C9: from=<lily@harbourline.lab>, size=1204, nrcpt=1 (queue active)
2026-11-17T15:02:10.655+00:00 mail01 postfix/smtp[9198]: 793CF4220C9: to=<sam@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.6, delays=0.1/0/0.2/0.3, dsn=2.0.0, status=sent (250 2.0.0 Ok: queued as 17B85386088)
2026-11-18T01:12:27.041+00:00 mail01 postfix/smtpd[9091]: 599B2AC757F: client=unknown[192.0.2.140]
2026-11-18T01:12:27.077+00:00 mail01 postfix/qmgr[9837]: 599B2AC757F: from=<offers1@best-watches.example>, size=2311, nrcpt=50 (queue active)
2026-11-18T01:12:27.940+00:00 mail01 postfix/smtp[9238]: 599B2AC757F: to=<sam@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.9, delays=0.1/0/0.3/0.5, dsn=2.0.0, status=sent (250 2.0.0 Ok: queued as 90996DD9DE5)
2026-11-18T01:13:14.041+00:00 mail01 postfix/smtpd[9422]: 98121E8FA46: client=unknown[192.0.2.140]
2026-11-18T01:13:14.077+00:00 mail01 postfix/qmgr[9207]: 98121E8FA46: from=<offers2@best-watches.example>, size=2311, nrcpt=50 (queue active)
2026-11-18T01:13:14.940+00:00 mail01 postfix/smtp[9284]: 98121E8FA46: to=<info@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.9, delays=0.1/0/0.3/0.5, dsn=2.0.0, status=sent (250 2.0.0 Ok: queued as E85BDA6A317)
2026-11-18T01:14:57.041+00:00 mail01 postfix/smtpd[9691]: 73A59E01B29: client=unknown[192.0.2.140]
2026-11-18T01:14:57.077+00:00 mail01 postfix/qmgr[9334]: 73A59E01B29: from=<offers3@best-watches.example>, size=2311, nrcpt=50 (queue active)
2026-11-18T01:14:57.940+00:00 mail01 postfix/smtp[9139]: 73A59E01B29: to=<desk@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.9, delays=0.1/0/0.3/0.5, dsn=2.0.0, status=sent (250 2.0.0 Ok: queued as 0A9A4D296E9)
2026-11-18T01:15:28.041+00:00 mail01 postfix/smtpd[9585]: 8C5A0B1E5BB: client=unknown[192.0.2.140]
2026-11-18T01:15:28.077+00:00 mail01 postfix/qmgr[9099]: 8C5A0B1E5BB: from=<offers4@best-watches.example>, size=2311, nrcpt=50 (queue active)
2026-11-18T01:15:28.940+00:00 mail01 postfix/smtp[9449]: 8C5A0B1E5BB: to=<anna@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.9, delays=0.1/0/0.3/0.5, dsn=5.7.1, status=bounced (host mx.ferry.example[198.51.100.25] said: 554 5.7.1 Service unavailable; Client host [203.0.113.2] blocked, too much unsolicited mail (in reply to RCPT TO command))
2026-11-18T01:16:47.041+00:00 mail01 postfix/smtpd[9255]: 6D63111541F: client=unknown[192.0.2.140]
2026-11-18T01:16:47.077+00:00 mail01 postfix/qmgr[9329]: 6D63111541F: from=<offers5@best-watches.example>, size=2311, nrcpt=50 (queue active)
2026-11-18T01:16:47.940+00:00 mail01 postfix/smtp[9036]: 6D63111541F: to=<harbour@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.9, delays=0.1/0/0.3/0.5, dsn=5.7.1, status=bounced (host mx.ferry.example[198.51.100.25] said: 554 5.7.1 Service unavailable; Client host [203.0.113.2] blocked, too much unsolicited mail (in reply to RCPT TO command))
2026-11-18T01:17:24.041+00:00 mail01 postfix/smtpd[9431]: 39D6F67EDF1: client=unknown[192.0.2.140]
2026-11-18T01:17:24.077+00:00 mail01 postfix/qmgr[9454]: 39D6F67EDF1: from=<offers6@best-watches.example>, size=2311, nrcpt=50 (queue active)
2026-11-18T01:17:24.940+00:00 mail01 postfix/smtp[9254]: 39D6F67EDF1: to=<office@ferry.example>, relay=mx.ferry.example[198.51.100.25]:25, delay=0.9, delays=0.1/0/0.3/0.5, dsn=5.7.1, status=bounced (host mx.ferry.example[198.51.100.25] said: 554 5.7.1 Service unavailable; Client host [203.0.113.2] blocked, too much unsolicited mail (in reply to RCPT TO command))
`}]}},r1:{type:"router",at:[350,195],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:{out:"eth1",fwd:[{proto:"tcp",port:25,to:"10.20.4.25",tport:25}]},info:"The router. It lets port 25 in"},isp:{type:"router",at:[480,195],ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.57/29"},eth2:{ip:"198.51.100.1/24"}},info:"The internet"},outside1:{type:"server",at:[480,60],ip:"203.0.113.60/29",gw:"203.0.113.57",hosts:{"mail01.harbourline.lab":"203.0.113.2",mail01:"203.0.113.2"},info:"A rented server on the internet"},sw2:{type:"switch",at:[590,195]},mx:{type:"server",at:[610,80],ip:"198.51.100.25/24",gw:"198.51.100.1",info:"The mail server of the ferry company",fqdn:"mx.ferry.example",run:[{postfix:{domain:"ferry.example",sink:!0}}]},mxw:{type:"server",at:[610,310],ip:"198.51.100.99/24",gw:"198.51.100.1",info:"The mail server of somebody who buys watches",fqdn:"mx.watches.example",run:[{postfix:{domain:"watches.example",sink:!0}}]}},cables:["pc1 sw1","pc2 sw1","dns1 sw1","mail01 sw1","sw1 r1:eth0","r1:eth1 isp:eth0","outside1 isp:eth1","isp:eth2 sw2","mx sw2","mxw sw2"]}},checks:[{id:"mx",title:"To which computer does a mail for `sam@ferry.example` go? Ask the name server",type:"answer_submitted",prompt:"Name of the computer",accept:["mx.ferry.example","mx.ferry.example."],see:{t:"Who gets the mail?",id:"s-who-gets-the-mail"},near:[{k:"ans",v:"10",html:"That is the priority. The name stands after it."},{k:"ans",v:"ferry.example",html:"That is the domain. Which computer takes its mail?"}],hints:["<code>dig</code> can ask for a certain kind of entry.","<code>dig +short MX ferry.example</code>","The answer is <code>10 mx.ferry.example.</code>, so the computer is <strong>mx.ferry.example</strong>"],learnHtml:"A mail address has a name and a domain. For the domain, the name server knows the mail server. This entry is called <strong>MX</strong> (mail exchanger). The number in front is the priority: the smallest is tried first.",answer:{v:"mx.ferry.example"},titleHtml:"To which computer does a mail for <code>sam@ferry.example</code> go? Ask the name server"},{id:"offer",title:"Talk to `mail01` on port 25 with `nc`, and greet it with `EHLO pc1`. Which word in the answer offers **encryption**?",type:"answer_submitted",prompt:"One word",accept:["STARTTLS","250-STARTTLS"],see:{t:"SMTP by hand",id:"s-smtp-by-hand"},near:[{k:"ans",v:"auth",html:"AUTH offers the login. Which line offers encryption?"},{k:"ans",v:"pipelining",html:"That only means that several commands may be sent at once."}],hints:["<code>nc mail01 25</code>, wait for the 220, then type <code>EHLO pc1</code>.","In one line: <code>printf &#39;EHLO pc1\\nQUIT\\n&#39; | nc -w 2 mail01 25</code>","The line is <code>250-STARTTLS</code>, so the word is <strong>STARTTLS</strong>"],learnHtml:"<strong>SMTP</strong> is a conversation in plain English. After <code>EHLO</code> the server lists what it can do. The connection begins without encryption, and one line offers to change that.",answer:{v:"STARTTLS"},titleHtml:"Talk to <code>mail01</code> on port 25 with <code>nc</code>, and greet it with <code>EHLO pc1</code>. Which word in the answer offers <strong>encryption</strong>?"},{id:"forge",title:"Mary wants to know how easy it is to forge a sender. Send her a mail with `swaks` that seems to come from `Martin Olson <martin@harbourline.lab>`",detail:"She has allowed this test. Her address is `mary@harbourline.lab`, the server is `mail01`",type:"simulated_state",condition:"fileLike(mail01:/var/mail/mary, /^From: .*martin@harbourline\\.lab/m)",see:{t:"Envelope and letter",id:"s-envelope-and-letter"},near:[{k:"prog",name:"swaks"},{k:"cmd",re:"^swaks (?!.*--header).*--from \\S*you",fl:"",html:"That is an honest mail. Add the line for the letter: <code>--header &#39;From: ...&#39;</code>"}],hints:["<code>swaks</code> is a test program for mail. <code>--from</code> is the envelope, <code>--header</code> changes a line of the letter.","<code>--header &#39;From: Martin Olson &lt;martin@harbourline.lab&gt;&#39;</code>","<code>swaks --server mail01 --to mary@harbourline.lab --from you@harbourline.lab --header &#39;From: Martin Olson &lt;martin@harbourline.lab&gt;&#39;</code>"],learnHtml:"A mail has an <strong>envelope</strong> (<code>MAIL FROM</code>, <code>RCPT TO</code>) and a <strong>letter</strong> (From, To, Subject, text). The server delivers by the envelope. Your mail program shows only the letter. Nobody compares the two. That is why forged senders are so easy, and why you only do this with permission.",answer:{cmds:["swaks --server mail01 --to mary@harbourline.lab --from you@harbourline.lab --header 'From: Martin Olson <martin@harbourline.lab>'"]},titleHtml:"Mary wants to know how easy it is to forge a sender. Send her a mail with <code>swaks</code> that seems to come from <code>Martin Olson &lt;martin@harbourline.lab&gt;</code>",detailHtml:"She has allowed this test. Her address is <code>mary@harbourline.lab</code>, the server is <code>mail01</code>"},{id:"truth",title:"Look at this mail on `mail01`, in the file `/var/mail/mary`. Which header line shows the sender of the **envelope**?",type:"answer_submitted",prompt:"Name of the header",accept:["Return-Path","Return-Path:"],see:{t:"Envelope and letter",id:"s-envelope-and-letter"},near:[{k:"ans",v:"from",html:"That is the line of the letter, and you have forged it yourself."},{k:"ans",v:"received",html:"These lines show the way through the servers. The sender of the envelope stands above them."}],hints:["<code>sudo cat /var/mail/mary</code> in the window mail01.","Compare the first lines with the line <code>From:</code>. Which one holds your address?","<code>Return-Path: &lt;you@harbourline.lab&gt;</code>. The header is <strong>Return-Path</strong>"],learnHtml:"When the server puts a mail into a mailbox, it writes the sender of the envelope on top of the letter. Mail programs hide this line, but every one of them has a menu &quot;show source&quot; or &quot;original message&quot;.",answer:{v:"Return-Path"},titleHtml:"Look at this mail on <code>mail01</code>, in the file <code>/var/mail/mary</code>. Which header line shows the sender of the <strong>envelope</strong>?"},{id:"invoice",title:"Paige has received a strange letter: `invoice.eml` in your home folder. From which **IP address** did our server really get it?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"The stamps on the way",id:"s-the-stamps-on-the-way"},near:[{k:"ans",v:"192.0.2.25",html:"This line stands at the bottom. The sender could have written it himself, to look like the real company."},{k:"ans",v:"127.0.0.1",html:"That is our server talking to itself, for example to a virus scanner. Look one line further down."}],hints:["<code>cat invoice.eml</code>","Our server is mail01. The top line was written when it talked to itself. Look at the next one.","<code>Received: from gull.cheap-host.example ([198.51.100.77]) by mail01</code>. The address is <strong>198.51.100.77</strong>"],learnHtml:"Every server puts a line <code>Received</code> on <strong>top</strong>. So you read the way from bottom to top. Only the lines of your own server are certain. What stands below them may be invented.",answer:{v:"198.51.100.77"},titleHtml:"Paige has received a strange letter: <code>invoice.eml</code> in your home folder. From which <strong>IP address</strong> did our server really get it?"},{id:"postcard",title:"Lily has sent a mail this morning, recorded in `/srv/captures/mail.pcap`. What is its **subject**?",detail:"Packet Viewer with the filter `smtp`, or `tcpdump -A`",type:"answer_submitted",prompt:"Subject",accept:["Wages for November","Subject: Wages for November"],see:{t:"Postcards and letters",id:"s-postcards-and-letters"},near:[{k:"if",cond:"pk.file == /srv/captures/mail.pcap",html:"The mail itself comes after the command DATA. Follow the TCP stream, then you see all of it in one piece."}],hints:["Open the file in the Packet Viewer, with the filter <code>smtp</code>. Or use <code>tcpdump -A</code>.","The subject stands in the packet after <code>354 End data with</code>.","<code>tcpdump -A -n -r /srv/captures/mail.pcap | grep Subject</code> shows <strong>Wages for November</strong>"],learnHtml:"Without encryption, a mail is a postcard. Everybody on the way can read it, and change it.",answer:{v:"Wages for November"},titleHtml:"Lily has sent a mail this morning, recorded in <code>/srv/captures/mail.pcap</code>. What is its <strong>subject</strong>?",detailHtml:"Packet Viewer with the filter <code>smtp</code>, or <code>tcpdump -A</code>"},{id:"secret",title:"In the same recording, the line `AUTH PLAIN` contains Lily's password. It looks encrypted, but it is only Base64. What is the password?",type:"answer_submitted",prompt:"Password",accept:["Tern-Island-5"],exact_case:!0,see:{t:"Postcards and letters",id:"s-postcards-and-letters"},near:[{k:"ans",v:"lily",html:"That is the name. The password comes directly after it."},{k:"ans",v:"AGxpbHkAVGVybi1Jc2xhbmQtNQ==",html:"That is the Base64 text. Turn it back: <code>echo ... | base64 -d</code>"},{k:"ans",v:"lilyTern-Island-5",html:"Name and password stand together, because the zero byte between them is invisible. Take only the password."}],hints:["Find the line: <code>tcpdump -A -n -r /srv/captures/mail.pcap | grep AUTH</code>","Copy what stands behind <code>AUTH PLAIN</code> and send it through <code>base64 -d</code>.","<code>echo AGxpbHkAVGVybi1Jc2xhbmQtNQ== | base64 -d</code> gives lily and <strong>Tern-Island-5</strong>"],learnHtml:"<strong>Base64</strong> turns any bytes into letters and digits, so that they fit into a text protocol. It is no encryption: there is no key, and everybody can turn it back. Hidden inside are the name and the password, with a zero byte in front of each.",answer:{v:"Tern-Island-5"},titleHtml:"In the same recording, the line <code>AUTH PLAIN</code> contains Lily&#39;s password. It looks encrypted, but it is only Base64. What is the password?"},{id:"sealed",title:"Later she used encryption: `/srv/captures/mail-tls.pcap`. Which is the **last command** of her computer that can still be read?",type:"answer_submitted",prompt:"Command",accept:["STARTTLS"],see:{t:"Postcards and letters",id:"s-postcards-and-letters"},near:[{k:"ans",v:"ehlo",html:"She says that first. One more command follows in plain text."},{k:"ans",v:"quit",html:"This file is the wrong one, or it was encrypted. Did you open <code>mail-tls.pcap</code>?"}],hints:["Open <code>mail-tls.pcap</code>, filter <code>smtp</code>, and read the lines with <code>C:</code>.","After the answer <code>220 2.0.0 Ready to start TLS</code> there is only TLS.","<code>C: STARTTLS</code>. The command is <strong>STARTTLS</strong>"],learnHtml:"<strong>STARTTLS</strong> changes an open connection into an encrypted one. From then on, a stranger sees only that a mail was sent, and how large it was.",answer:{v:"STARTTLS"},titleHtml:"Later she used encryption: <code>/srv/captures/mail-tls.pcap</code>. Which is the <strong>last command</strong> of her computer that can still be read?"},{id:"authonly",title:"Our server accepts passwords without encryption. Change that: `smtpd_tls_auth_only = yes` in `/etc/postfix/main.cf` on `mail01`, then reload Postfix",type:"simulated_state",condition:'progLike(mail01:postfix, /"smtpd_tls_auth_only":"yes"/i)',see:{t:"Postcards and letters",id:"s-postcards-and-letters"},near:[{k:"if",cond:"fileLike(mail01:/etc/postfix/main.cf, /^smtpd_tls_auth_only\\s*=\\s*yes/m)",html:"The file is right. Now let Postfix read it: <code>sudo systemctl reload postfix</code>"}],hints:["<code>sudo nano /etc/postfix/main.cf</code>, or <code>sudo postconf -e &#39;name = value&#39;</code>.","After the change: <code>sudo systemctl reload postfix</code>","<code>sudo postconf -e &#39;smtpd_tls_auth_only = yes&#39;</code>, then <code>sudo systemctl reload postfix</code>"],learnHtml:"Offering STARTTLS is not enough, as with FTP. With this setting, the server offers a login only after the encryption has started. A program that is set up wrongly then gets an error instead of betraying a password.",answer:{cmds:["[mail01] sudo postconf -e 'smtpd_tls_auth_only = yes'","[mail01] sudo systemctl reload postfix"]},titleHtml:"Our server accepts passwords without encryption. Change that: <code>smtpd_tls_auth_only = yes</code> in <code>/etc/postfix/main.cf</code> on <code>mail01</code>, then reload Postfix"},{id:"watches",title:"Now the watches. Look into `/var/log/mail.log` on `mail01`. Which address has sent the advertising through our server?",type:"answer_submitted",prompt:"IP address",accept:["192.0.2.140"],see:{t:"The open relay",id:"s-the-open-relay"},near:[{k:"ans",v:"198.51.100.25",html:"That is the server of the ferry company, which has received the mails."},{k:"ans",v:"203.0.113.2",html:"That is our own address on the internet. The ferry company blocks it now. Who has brought us the mails?"},{k:"ans",v:"10.20.4.22",html:"That is Lily&#39;s computer, and her mail was fine."}],hints:["On mail01: <code>sudo less /var/log/mail.log</code>, or search for <code>watches</code>.","Take the queue ID of such a line and search for it. The line with <code>client=</code> tells who has brought the mail.","<code>client=unknown[192.0.2.140]</code>. The address is <strong>192.0.2.140</strong>"],learnHtml:"The mail log shows each mail under a number, the queue ID: who brought it (<code>client</code>), who sent it (<code>from</code>), and where it went (<code>to</code>, <code>status</code>).",answer:{v:"192.0.2.140"},titleHtml:"Now the watches. Look into <code>/var/log/mail.log</code> on <code>mail01</code>. Which address has sent the advertising through our server?"},{id:"relay",title:"How could a stranger do that? Try it from `outside1`: send a mail through `mail01` to `anna@watches.example`",detail:"In the window outside1, with swaks",type:"simulated_state",condition:"mailed(mxw, /anna@watches\\.example/)",see:{t:"The open relay",id:"s-the-open-relay"},near:[{k:"if",cond:'swaks == "you@harbourline.lab anna@watches.example"',html:"That came from the office. Do it from the window <code>outside1</code>."}],hints:["In the window outside1, with any sender: <code>swaks --server mail01 --from ... --to anna@watches.example</code>","Neither the sender nor the receiver belongs to Harbourline.","<code>swaks --server mail01 --from test@outside.example --to anna@watches.example</code>"],learnHtml:"A mail server takes mail <strong>for</strong> its own people from everybody. Mail to <strong>others</strong> it should take only from its own people. If it does so for everybody, it is an <strong>open relay</strong>. Test your own servers from outside, before others do.",answer:{cmds:["[outside1] swaks --server mail01 --from test@outside.example --to anna@watches.example"]},titleHtml:"How could a stranger do that? Try it from <code>outside1</code>: send a mail through <code>mail01</code> to <code>anna@watches.example</code>",detailHtml:"In the window outside1, with swaks"},{id:"close",title:"Our server carries mail for everybody. Set `mynetworks` so that only the server itself (`127.0.0.0/8`) and the office (`10.20.4.0/24`) may send to the world",type:"simulated_state",condition:'progLike(mail01:postfix, /"mynetworks":"[^"]*10\\.20\\.4\\.0\\/24/) && !progLike(mail01:postfix, /"mynetworks":"[^"]*0\\.0\\.0\\.0\\/0/)',see:{t:"The open relay",id:"s-the-open-relay"},near:[{k:"if",cond:"fileLike(mail01:/etc/postfix/main.cf, /^mynetworks\\s*=.*10\\.20\\.4\\.0\\/24/m)",html:"The file is right. Now let Postfix read it: <code>sudo systemctl reload postfix</code>"},{k:"if",cond:'progLike(mail01:postfix, /"mynetworks":"[^"]*0\\.0\\.0\\.0\\/0/) && unit-reloaded == postfix.service',html:"<code>0.0.0.0/0</code> is still in the list. It means everybody."}],hints:["<code>postconf mynetworks</code> shows the present value.","<code>sudo postconf -e &#39;mynetworks = 127.0.0.0/8 10.20.4.0/24&#39;</code>","The command of the second hint, then <code>sudo systemctl reload postfix</code>"],learnHtml:"<code>mynetworks</code> is the list of computers that Postfix trusts without a login. <code>0.0.0.0/0</code> means the whole world. Somebody has written it there for one scanner, and never taken it back.",answer:{cmds:["[mail01] sudo postconf -e 'mynetworks = 127.0.0.0/8 10.20.4.0/24'","[mail01] sudo systemctl reload postfix"]},titleHtml:"Our server carries mail for everybody. Set <code>mynetworks</code> so that only the server itself (<code>127.0.0.0/8</code>) and the office (<code>10.20.4.0/24</code>) may send to the world"},{id:"proof",title:"Repeat the test from `outside1`. Which **number** stands in front of `Relay access denied`?",type:"answer_submitted",prompt:"Three digits",accept:["454"],see:{t:"The open relay",id:"s-the-open-relay"},near:[{k:"ans",v:"250",html:"Then the mail was accepted. Is the change active? <code>postconf mynetworks</code> on mail01"},{k:"ans",v:"554",html:"Many other servers say 554, which means never. Read exactly what ours says."}],hints:["The same command as before, in the window outside1.","Look at the line with <code>&lt;**</code>, after RCPT TO.","<code>454 4.7.1 &lt;anna@watches.example&gt;: Relay access denied</code>. The number is <strong>454</strong>"],learnHtml:"Codes that begin with 4 mean &quot;not now&quot;, and codes that begin with 5 mean &quot;never&quot;. Postfix is careful here and says &quot;not now&quot;, so that no mail is lost if you have made a mistake.",answer:{v:"454"},titleHtml:"Repeat the test from <code>outside1</code>. Which <strong>number</strong> stands in front of <code>Relay access denied</code>?"},{id:"submission",title:"People who travel should use port **587**, with encryption and a login. Switch the service `submission` on in `/etc/postfix/master.cf`, and send a mail through it to `sam@ferry.example`",detail:"swaks with `--port 587 --tls --auth-user learner`",type:"simulated_state",condition:'listen(mail01, 587) && swaks-port == "587 tls" && mailed(mx, /sam@ferry\\.example/)',see:{t:"Ports for sending",id:"s-ports-for-sending"},near:[{k:"if",cond:"fileLike(mail01:/etc/postfix/master.cf, /^submission/m) && nolisten(mail01, 587)",html:"The file is right. Reload Postfix, then port 587 opens."},{k:"if",cond:"listen(mail01, 587)",html:"The port is open. Now send a mail through it, with <code>--port 587 --tls</code> and your login."}],hints:["In <code>/etc/postfix/master.cf</code>, three lines begin with <code>#</code>. Remove the signs, but keep the spaces in front of <code>-o</code>.","<code>sudo sed -i &#39;s/^#submission/submission/; s/^#  -o/  -o/&#39; /etc/postfix/master.cf</code>, then reload.","<code>swaks --server mail01 --port 587 --tls --auth-user learner --auth-password shellschool --from learner@harbourline.lab --to sam@ferry.example</code>"],learnHtml:"Port 25 is for servers among each other. People use <strong>587</strong> (submission): first STARTTLS, then the login, and only then the mail. So Lily can send from a hotel, and strangers cannot.",answer:{cmds:["[mail01] sudo sed -i 's/^#submission/submission/; s/^#  -o/  -o/' /etc/postfix/master.cf","[mail01] sudo systemctl reload postfix","swaks --server mail01 --port 587 --tls --auth-user learner --auth-password shellschool --from learner@harbourline.lab --to sam@ferry.example"]},titleHtml:"People who travel should use port <strong>587</strong>, with encryption and a login. Switch the service <code>submission</code> on in <code>/etc/postfix/master.cf</code>, and send a mail through it to <code>sam@ferry.example</code>",detailHtml:"swaks with <code>--port 587 --tls --auth-user learner</code>"}],flags:[],quiz:[{id:"q1",prompt:"A mail shows `From: Mary Oakley <mary@harbourline.lab>`. What does this line prove?",options:["That the mail was encrypted, because the name is complete","Nothing, every sender can write there what he likes","That Mary has sent it","That it came from the server of Harbourline"],correct:1,explanation:"The From line belongs to the letter, not to the envelope. The program of the sender fills it in. Lab 7 shows what helps.",promptHtml:"A mail shows <code>From: Mary Oakley &lt;mary@harbourline.lab&gt;</code>. What does this line prove?",optionsHtml:["That the mail was encrypted, because the name is complete","Nothing, every sender can write there what he likes","That Mary has sent it","That it came from the server of Harbourline"],explHtml:"The From line belongs to the letter, not to the envelope. The program of the sender fills it in. Lab 7 shows what helps."},{id:"q2",prompt:"What is an open relay?",options:["A mailbox that several people share","A server whose password is empty","A mail that waits in the queue, because the other server is busy","A mail server that sends mails of strangers to strangers"],correct:3,explanation:"Spammers search for such servers. Soon the server is on blacklists, and then honest mails do not arrive either.",promptHtml:"What is an open relay?",optionsHtml:["A mailbox that several people share","A server whose password is empty","A mail that waits in the queue, because the other server is busy","A mail server that sends mails of strangers to strangers"],explHtml:"Spammers search for such servers. Soon the server is on blacklists, and then honest mails do not arrive either."},{id:"q3",prompt:"`smtp_tls_security_level = may` for outgoing mail. What does it mean?",options:["Every mail is encrypted, or it is not sent","It encrypts if the other side offers it, else it sends in plain text","TLS is prepared, but switched off for all servers","Users may choose for each mail"],correct:1,explanation:"This is opportunistic encryption, the usual setting between mail servers. Stronger ways are DANE and MTA-STS.",promptHtml:"<code>smtp_tls_security_level = may</code> for outgoing mail. What does it mean?",optionsHtml:["Every mail is encrypted, or it is not sent","It encrypts if the other side offers it, else it sends in plain text","TLS is prepared, but switched off for all servers","Users may choose for each mail"],explHtml:"This is opportunistic encryption, the usual setting between mail servers. Stronger ways are DANE and MTA-STS."},{id:"q4",prompt:"In a mail with several `Received` lines, which one can you trust?",options:["All, because servers check them","The ones that your own server has written, at the top","The lowest, because it was the first","None of them, since a sender can forge every single one of them"],correct:1,explanation:"Each server puts its line on top. Everything below could have been written by the sender himself.",promptHtml:"In a mail with several <code>Received</code> lines, which one can you trust?",optionsHtml:["All, because servers check them","The ones that your own server has written, at the top","The lowest, because it was the first","None of them, since a sender can forge every single one of them"],explHtml:"Each server puts its line on top. Everything below could have been written by the sender himself."},{id:"q5",prompt:"Which port should a mail program use to send mail with a login?",options:["Any free port above 1024 that the user likes","143 or 993","587 or 465, both with TLS","25, because all mail servers use it"],correct:2,explanation:"Port 25 is for servers among each other. Many providers block it for customers, because infected computers send spam that way.",promptHtml:"Which port should a mail program use to send mail with a login?",optionsHtml:["Any free port above 1024 that the user likes","143 or 993","587 or 465, both with TLS","25, because all mail servers use it"],explHtml:"Port 25 is for servers among each other. Many providers block it for customers, because infected computers send spam that way."}],groups:[{title:"The way of a letter",checks:["mx","offer","forge","truth","invoice"]},{title:"Who can read it?",checks:["postcard","secret","sealed","authonly"]},{title:"The post of strangers",checks:["watches","relay","close","proof","submission"]}],walk:`<ol>
<li><code>dig +short MX ferry.example</code></li>
<li><code>nc mail01 25</code>, then <code>EHLO pc1</code></li>
<li><code>swaks</code> with <code>--header &#39;From: ...&#39;</code></li>
<li>On mail01: <code>sudo cat /var/mail/mary</code></li>
<li><code>cat invoice.eml</code>, and read the lines <code>Received</code></li>
<li><code>tcpdump -A -n -r /srv/captures/mail.pcap | grep Subject</code></li>
<li>Find the line <code>AUTH PLAIN</code>, then <code>base64 -d</code></li>
<li>The same with <code>mail-tls.pcap</code></li>
<li><code>sudo postconf -e &#39;smtpd_tls_auth_only = yes&#39;</code>, reload</li>
<li>On mail01: <code>sudo grep watches /var/log/mail.log</code>, then look for <code>client=</code></li>
<li>On outside1: <code>swaks</code> from a foreign sender to a foreign receiver</li>
<li>Set <code>mynetworks</code>, reload</li>
<li>The test of step 11 again</li>
<li>Switch on <code>submission</code> in master.cf, reload, send with <code>--port 587 --tls</code> and a login</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a mail finds its way, and what the server and the program say to each other</li>
<li>The difference between the envelope and the letter, and why senders can be forged</li>
<li>To read the lines <code>Received</code> and the mail log</li>
<li>To protect passwords and mails with TLS</li>
<li>What an open relay is, and how to close it</li>
</ul>
<h2 id="s-who-gets-the-mail">Who gets the mail?</h2>
<p><strong>SMTP</strong> (Simple Mail Transfer Protocol) carries mail from the sender to the mailbox. To <strong>read</strong> mail, other protocols are used (lab 8).</p>
<ol>
<li>Your mail program gives the mail to <strong>your</strong> mail server, with a login.</li>
<li>Your server asks the name server for the <strong>MX</strong> entry of the other domain.</li>
<li>It connects to that computer on port 25 and hands the mail over.</li>
<li>The other server puts it into the mailbox.</li>
</ol>
<pre><code>$ dig +short MX ferry.example
10 mx.ferry.example.
</code></pre>
<p>If the other server does not answer, the mail waits in the <strong>queue</strong>, and your server tries again, usually for five days. <code>mailq</code> shows the queue and the reasons.</p>
<h2 id="s-smtp-by-hand">SMTP by hand</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>EHLO pc1</code></td>
<td>hello, what can you do?</td>
</tr>
<tr>
<td><code>MAIL FROM:&lt;lily@harbourline.lab&gt;</code></td>
<td>sender on the envelope</td>
</tr>
<tr>
<td><code>RCPT TO:&lt;sam@ferry.example&gt;</code></td>
<td>receiver on the envelope</td>
</tr>
<tr>
<td><code>DATA</code></td>
<td>now comes the letter, a single dot ends it</td>
</tr>
<tr>
<td><code>QUIT</code></td>
<td>goodbye</td>
</tr>
</tbody></table></div>
<p>Answers begin with a number:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>First digit</th>
<th>Meaning</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>2</td>
<td>done</td>
<td><code>250 2.0.0 Ok: queued as ...</code></td>
</tr>
<tr>
<td>3</td>
<td>go on</td>
<td><code>354 End data with &lt;CR&gt;&lt;LF&gt;.&lt;CR&gt;&lt;LF&gt;</code></td>
</tr>
<tr>
<td>4</td>
<td>not now, try again later</td>
<td><code>454 4.7.1 Relay access denied</code></td>
</tr>
<tr>
<td>5</td>
<td>no, never</td>
<td><code>550 5.1.1 User unknown</code></td>
</tr>
</tbody></table></div>
<p><code>swaks</code> (Swiss Army Knife for SMTP) does the typing for you and shows both sides: <code>-&gt;</code> is you, <code>&lt;-</code> is the server. With TLS the arrows become <code>~&gt;</code>.</p>
<h2 id="s-envelope-and-letter">Envelope and letter</h2>
<p>Think of a paper letter. The postman reads the envelope. On the letter inside, anybody can write any name.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Envelope</th>
<th>Letter</th>
</tr>
</thead>
<tbody><tr>
<td>Sender</td>
<td><code>MAIL FROM</code></td>
<td><code>From:</code></td>
</tr>
<tr>
<td>Receiver</td>
<td><code>RCPT TO</code></td>
<td><code>To:</code>, <code>Cc:</code></td>
</tr>
<tr>
<td>Who uses it</td>
<td>the servers</td>
<td>your eyes</td>
</tr>
<tr>
<td>Afterwards visible as</td>
<td><code>Return-Path:</code></td>
<td>the line at the top of your mail program</td>
</tr>
</tbody></table></div>
<p>SMTP does not compare the two. It was written in 1982 for a network in which people trusted each other. So a forged sender is no trick, but a free text field. Most fraud by mail begins this way: &quot;I am in a meeting, please pay this invoice at once.&quot; Help comes from SPF, DKIM and DMARC (lab 7), and from the habit of calling back on a number that you know.</p>
<p>Send forged mails only to people who have agreed, on systems that belong to you.</p>
<h2 id="s-the-stamps-on-the-way">The stamps on the way</h2>
<p>Every server adds a line <strong>on top</strong>:</p>
<pre><code>Received: from gull.cheap-host.example (gull.cheap-host.example [198.51.100.77])
        by mail01.harbourline.lab (Postfix) with ESMTP id 4Xq7T96hQpz9sV
</code></pre>
<ul>
<li>Read from bottom to top, then you follow the way of the mail.</li>
<li>The name after <code>from</code> is what the other side <strong>claims</strong>. The address in square brackets is what your server has <strong>seen</strong>.</li>
<li>Trust only the lines written by your own servers. A sender can add false ones below.</li>
</ul>
<h2 id="s-postcards-and-letters">Postcards and letters</h2>
<p>Plain SMTP is readable: sender, receiver, subject, text, and also the login. <code>AUTH PLAIN</code> contains name and password in <strong>Base64</strong>. This is a way of writing, not encryption:</p>
<pre><code>$ echo AGxpbHkAVGVybi1Jc2xhbmQtNQ== | base64 -d
</code></pre>
<p>Two places need TLS, and they are different:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>Usual protection</th>
<th>Postfix setting</th>
</tr>
</thead>
<tbody><tr>
<td>program to server (login)</td>
<td>TLS is a must</td>
<td><code>smtpd_tls_auth_only = yes</code></td>
</tr>
<tr>
<td>server to server</td>
<td>TLS if both can</td>
<td><code>smtpd_tls_security_level = may</code>, <code>smtp_tls_security_level = may</code></td>
</tr>
</tbody></table></div>
<p><code>smtpd_...</code> is for mail that comes in, <code>smtp_...</code> for mail that goes out. <code>may</code> means: if possible. An attacker in the middle can remove the word STARTTLS from the answer, and then the servers talk in plain text. <strong>MTA-STS</strong> (RFC 8461) and <strong>DANE</strong> (RFC 7672) allow a domain to say: deliver to us only with TLS.</p>
<p>TLS protects only the way between two computers. On every server the mail lies open. If nobody but the receiver may read it, the text itself must be encrypted, with S/MIME or OpenPGP.</p>
<h2 id="s-the-open-relay">The open relay</h2>
<p>A mail server has to answer two questions:</p>
<ol>
<li>Mail <strong>for</strong> my own people? Take it, from everybody.</li>
<li>Mail for <strong>others</strong>? Take it only from my own people.</li>
</ol>
<p>If it says yes to everybody in the second case, it is an <strong>open relay</strong>. Spammers find it within hours, send thousands of mails, and hide behind it. The bill comes later: your address lands on <strong>blacklists</strong>, and your own mails are refused.</p>
<p>In Postfix, two settings decide:</p>
<pre><code>mynetworks = 127.0.0.0/8 10.20.4.0/24
smtpd_relay_restrictions = permit_mynetworks permit_sasl_authenticated defer_unauth_destination
</code></pre>
<p>Read it like this: whoever is in my networks may send. Whoever has logged in may send. All others only to my own domains.</p>
<p>Useful commands:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>postconf mynetworks</code></td>
<td>shows one setting</td>
</tr>
<tr>
<td><code>sudo postconf -e &#39;name = value&#39;</code></td>
<td>changes it in main.cf</td>
</tr>
<tr>
<td><code>sudo systemctl reload postfix</code></td>
<td>reads the files again</td>
</tr>
<tr>
<td><code>mailq</code></td>
<td>shows what waits</td>
</tr>
<tr>
<td><code>sudo grep ID /var/log/mail.log</code></td>
<td>the way of one mail</td>
</tr>
</tbody></table></div>
<p>Test from <strong>outside</strong>. From the office, relaying is allowed, so a test there proves nothing.</p>
<h2 id="s-ports-for-sending">Ports for sending</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Port</th>
<th>Name</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>25</td>
<td>smtp</td>
<td>server to server</td>
</tr>
<tr>
<td>587</td>
<td>submission</td>
<td>people, with STARTTLS and login</td>
</tr>
<tr>
<td>465</td>
<td>submissions</td>
<td>people, TLS from the first byte</td>
</tr>
</tbody></table></div>
<p>In <code>/etc/postfix/master.cf</code>, the service <code>submission</code> is prepared:</p>
<pre><code>submission inet n       -       y       -       -       smtpd
  -o smtpd_tls_security_level=encrypt
  -o smtpd_sasl_auth_enable=yes
</code></pre>
<p>The spaces in front of <code>-o</code> matter: such a line belongs to the one above. <code>encrypt</code> means that nothing works without TLS here.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc5321" target="_blank" rel="noopener noreferrer">RFC 5321: Simple Mail Transfer Protocol</a></li>
<li><a href="https://www.postfix.org/SMTPD_ACCESS_README.html" target="_blank" rel="noopener noreferrer">Postfix SMTP relay and access control</a></li>
<li><a href="https://www.postfix.org/TLS_README.html" target="_blank" rel="noopener noreferrer">Postfix TLS support</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8314" target="_blank" rel="noopener noreferrer">RFC 8314: Cleartext considered obsolete, use of TLS for mail</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"07-spf-dkim-dmarc",title:"SPF, DKIM and DMARC: is this sender real?",summary:"Three checks decide today if a sender may use a name. Read their results in real cases, let the server refuse forgeries, sign your own mail, and see what none of the three can stop.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["spf","dkim","dmarc","email authentication","spoofing","phishing"],objectives:["Read an Authentication-Results header","Explain alignment","Say why forwarded mail can break SPF","Let a server refuse forged mail","Sign outgoing mail","Name the limits of all three"],standards:{mitre_attack:["T1566","T1684.002","T1684.001"],cwe:["CWE-290"],nist:["SP 800-177"],cis:["Control 9"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","mail01","outside1","ship1","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"The new bank account",body:"Paige: do you remember the letter with the new bank account? I have nearly paid. Our server has written something about it into the mail, but I do not understand a word. Why did it let the letter in at all? I have put four mails into your folder mail.",icon:"report"},files:[{path:"/home/learner/mail",dir:!0},{path:"/home/learner/mail/1-offer.eml",content:`Return-Path: <sales@ship-supplies.example>
Received: from mail.ship-supplies.example (mail.ship-supplies.example [192.0.2.25])
	by mail01.harbourline.lab (Postfix) with ESMTPS id 4Xq3Kd2Lr1z9sP
	for <paige@harbourline.lab>; Mon, 16 Nov 2026 10:02:41 +0000 (UTC)
Authentication-Results: mail01.harbourline.lab;
	dmarc=pass (p=reject dis=none) header.from=ship-supplies.example;
	spf=pass smtp.mailfrom=sales@ship-supplies.example;
	dkim=pass header.d=ship-supplies.example header.s=s1
From: Ship Supplies <sales@ship-supplies.example>
To: paige@harbourline.lab
Subject: Our offer for ropes and fenders
Date: Mon, 16 Nov 2026 10:02:40 +0000

Dear Paige,

please find our prices for 2027 below. Ropes 24 mm: 3.10 per metre.
`},{path:"/home/learner/mail/2-invoice.eml",content:`Return-Path: <bounce@cheap-host.example>
Received: from gull.cheap-host.example (gull.cheap-host.example [198.51.100.77])
	by mail01.harbourline.lab (Postfix) with ESMTP id 4Xq7T96hQpz9sV
	for <paige@harbourline.lab>; Tue, 17 Nov 2026 16:20:13 +0000 (UTC)
Authentication-Results: mail01.harbourline.lab;
	dmarc=fail (p=reject dis=none) header.from=ship-supplies.example;
	spf=pass smtp.mailfrom=bounce@cheap-host.example;
	dkim=none
From: Ship Supplies <billing@ship-supplies.example>
To: paige@harbourline.lab
Subject: New bank account for invoice 4471
Date: Tue, 17 Nov 2026 16:20:08 +0000

Dear customer,

our bank account has changed. Please pay the open invoice today to the new account.
`},{path:"/home/learner/mail/3-timetable.eml",content:`Return-Path: <info@ferry.example>
Received: from mail.oakley-home.example (mail.oakley-home.example [192.0.2.90])
	by mail01.harbourline.lab (Postfix) with ESMTPS id 4Xq9Bw5Tn8z9sX
	for <mary@harbourline.lab>; Tue, 17 Nov 2026 18:31:07 +0000 (UTC)
Received: from mx.ferry.example (mx.ferry.example [198.51.100.25])
	by mail.oakley-home.example (Postfix) with ESMTPS id 71C0E2A4
	for <mary@oakley-home.example>; Tue, 17 Nov 2026 18:31:05 +0000 (UTC)
Authentication-Results: mail01.harbourline.lab;
	dmarc=pass (p=quarantine dis=none) header.from=ferry.example;
	spf=fail smtp.mailfrom=info@ferry.example;
	dkim=pass header.d=ferry.example header.s=k7
From: Ferry Company <info@ferry.example>
To: mary@oakley-home.example
Subject: Timetable for week 48
Date: Tue, 17 Nov 2026 18:31:02 +0000

Dear Mary,

the timetable has not changed.
`},{path:"/home/learner/mail/4-payment.eml",content:`Return-Path: <mary@harbour1ine.example>
Received: from out.harbour1ine.example (out.harbour1ine.example [198.51.100.140])
	by mail01.harbourline.lab (Postfix) with ESMTPS id 4XqBz81Wm4z9t2
	for <paige@harbourline.lab>; Wed, 18 Nov 2026 07:12:55 +0000 (UTC)
Authentication-Results: mail01.harbourline.lab;
	dmarc=pass (p=reject dis=none) header.from=harbour1ine.example;
	spf=pass smtp.mailfrom=mary@harbour1ine.example;
	dkim=pass header.d=harbour1ine.example header.s=a1
From: Mary Oakley <mary@harbour1ine.example>
To: paige@harbourline.lab
Subject: Urgent, before noon
Date: Wed, 18 Nov 2026 07:12:54 +0000

Paige,

I am in a meeting and cannot talk. Please pay the attached invoice before noon. It is confidential.

Mary
`}],net:{me:"pc1",title:"Our mail server, a real supplier, and a forger",about:"outside1 is your rented server. In this lab it plays the forger. ship1 is the mail server of the supplier.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"Your computer"},sw1:{type:"switch",at:[220,195]},dns1:{type:"server",at:[80,310],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server",zone:{mail01:"10.20.4.25","mail01.harbourline.lab":"10.20.4.25","harbourline.lab":{MX:["10 mail01.harbourline.lab"],TXT:["v=spf1 ip4:203.0.113.2 -all"]},"mail2026._domainkey.harbourline.lab":{TXT:["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAy6k40H8gMXjwqLnnESWBVfcUocxcVdxUMYMHRVglHhjawIGczCXEgtmgx8rHTvmtkEI38tRRxC6/X4UyFTwceZBGPIAhVJPaCkhx/2YMUivImFZQBtqyYK2vJm3SkS0Duhecha883oLbnVffv3NtUqMBn/ZCIzcQwjIhq/HLh+VihRrFXbIDAQAB"]},"_dmarc.harbourline.lab":{TXT:["v=DMARC1; p=reject; rua=mailto:dmarc@harbourline.lab"]},"ship-supplies.example":{MX:["10 mail.ship-supplies.example"],TXT:["v=spf1 ip4:192.0.2.25 -all"]},"mail.ship-supplies.example":"192.0.2.25","s1._domainkey.ship-supplies.example":{TXT:["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA75Z64zvyJLCjI8YagsehNdUVmpo2cuh+EG+0S7fBn6iDNFQhAu6fvBfyEBQWiXWftHTOOlnm3GU+l5kXk4KwYaGY5MOFfAqk/kfx1XPIDYf6ZAakWyU+OQSwOwpqcPk0CFrEN6gPSYMixB6xdDjwbKLhJWpuhtN4/S+vg2ijsuib2mOlBVIDAQAB"]},"_dmarc.ship-supplies.example":{TXT:["v=DMARC1; p=reject; rua=mailto:dmarc@ship-supplies.example"]},"ferry.example":{MX:["10 mx.ferry.example"],TXT:["v=spf1 mx -all"]},"mx.ferry.example":"198.51.100.25","k7._domainkey.ferry.example":{TXT:["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA7FEyHx1BrJob8tQmDGrg8Ak8a53wO2bNIWbP9JF2rCIVZqYpjYVt1/rrWn7Wog7XuyalNZmZWwyBDrzzAKqltLI8ifNizhxc0DIb/KgR07tHBWotjDzyrLAWFJ082gGEkvtZbD6HNNCPaU/+St383oehHN4N4HC4FgSHpu9hqN4CYNBPWuIDAQAB"]},"_dmarc.ferry.example":{TXT:["v=DMARC1; p=quarantine"]},"cheap-host.example":{TXT:["v=spf1 ip4:203.0.113.60 ip4:198.51.100.77 ~all"]},outside1:"203.0.113.60",ship1:"192.0.2.25"}},sw2:{type:"switch",at:[590,195]},dns2:{type:"server",at:[640,300],ip:"198.51.100.2/24",gw:"198.51.100.1",ghost:!0,info:"A name server on the internet",zone:{mail01:"203.0.113.2","mail01.harbourline.lab":"203.0.113.2","harbourline.lab":{MX:["10 mail01.harbourline.lab"],TXT:["v=spf1 ip4:203.0.113.2 -all"]},"mail2026._domainkey.harbourline.lab":{TXT:["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAy6k40H8gMXjwqLnnESWBVfcUocxcVdxUMYMHRVglHhjawIGczCXEgtmgx8rHTvmtkEI38tRRxC6/X4UyFTwceZBGPIAhVJPaCkhx/2YMUivImFZQBtqyYK2vJm3SkS0Duhecha883oLbnVffv3NtUqMBn/ZCIzcQwjIhq/HLh+VihRrFXbIDAQAB"]},"_dmarc.harbourline.lab":{TXT:["v=DMARC1; p=reject; rua=mailto:dmarc@harbourline.lab"]},"ship-supplies.example":{MX:["10 mail.ship-supplies.example"],TXT:["v=spf1 ip4:192.0.2.25 -all"]},"mail.ship-supplies.example":"192.0.2.25","s1._domainkey.ship-supplies.example":{TXT:["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA75Z64zvyJLCjI8YagsehNdUVmpo2cuh+EG+0S7fBn6iDNFQhAu6fvBfyEBQWiXWftHTOOlnm3GU+l5kXk4KwYaGY5MOFfAqk/kfx1XPIDYf6ZAakWyU+OQSwOwpqcPk0CFrEN6gPSYMixB6xdDjwbKLhJWpuhtN4/S+vg2ijsuib2mOlBVIDAQAB"]},"_dmarc.ship-supplies.example":{TXT:["v=DMARC1; p=reject; rua=mailto:dmarc@ship-supplies.example"]},"ferry.example":{MX:["10 mx.ferry.example"],TXT:["v=spf1 mx -all"]},"mx.ferry.example":"198.51.100.25","k7._domainkey.ferry.example":{TXT:["v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA7FEyHx1BrJob8tQmDGrg8Ak8a53wO2bNIWbP9JF2rCIVZqYpjYVt1/rrWn7Wog7XuyalNZmZWwyBDrzzAKqltLI8ifNizhxc0DIb/KgR07tHBWotjDzyrLAWFJ082gGEkvtZbD6HNNCPaU/+St383oehHN4N4HC4FgSHpu9hqN4CYNBPWuIDAQAB"]},"_dmarc.ferry.example":{TXT:["v=DMARC1; p=quarantine"]},"cheap-host.example":{TXT:["v=spf1 ip4:203.0.113.60 ip4:198.51.100.77 ~all"]},outside1:"203.0.113.60",ship1:"192.0.2.25"}},mail01:{type:"server",at:[220,60],ip:"10.20.4.25/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The mail server of Harbourline. It checks SPF, DKIM and DMARC",run:["postfix","opendkim","opendmarc"],linux:{users:{paige:{uid:1101,gecos:"Paige Riley",password:"shellschool",groups:[]}},files:[{path:"/etc/dkimkeys",dir:!0,owner:"root",mode:"755"},{path:"/etc/postfix/main.cf",owner:"root",age:1,content:`smtpd_banner = $myhostname ESMTP $mail_name (Ubuntu)
biff = no
compatibility_level = 3.6

smtpd_tls_cert_file = /etc/ssl/certs/mail01.pem
smtpd_tls_key_file = /etc/ssl/private/mail01.key
smtpd_tls_security_level = may
smtpd_tls_auth_only = yes
smtp_tls_security_level = may

myhostname = mail01.harbourline.lab
myorigin = harbourline.lab
mydestination = $myhostname, harbourline.lab, localhost
mynetworks = 127.0.0.0/8 10.20.4.0/24
smtpd_relay_restrictions = permit_mynetworks permit_sasl_authenticated defer_unauth_destination
smtpd_sasl_auth_enable = yes

# opendkim and opendmarc look at every mail
smtpd_milters = local:opendkim/opendkim.sock, local:opendmarc/opendmarc.sock
non_smtpd_milters = $smtpd_milters
`},{path:"/etc/dkimkeys/mail2026.private",owner:"root",mode:"600",age:60,content:`-----BEGIN PRIVATE KEY-----
(the private key of mail2026 for harbourline.lab. It never leaves this server)
-----END PRIVATE KEY-----
`},{path:"/etc/opendkim.conf",owner:"root",age:60,content:`# OpenDKIM. See opendkim.conf(5)
Syslog                  yes
Canonicalization        relaxed/simple

# v = verify mail that comes in, s = sign mail that goes out
Mode                    v

# Whose mail is signed: this server and the office
InternalHosts           127.0.0.1, 10.20.4.0/24

#Domain                 harbourline.lab
#Selector               mail2026
#KeyFile                /etc/dkimkeys/mail2026.private

Socket                  local:/run/opendkim/opendkim.sock
`}]}},r1:{type:"router",at:[350,195],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:{out:"eth1",fwd:[{proto:"tcp",port:25,to:"10.20.4.25",tport:25}]},info:"The router. It lets port 25 in"},isp:{type:"router",at:[480,195],ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.57/29"},eth2:{ip:"198.51.100.1/24"},eth3:{ip:"192.0.2.1/24"}},info:"The internet"},outside1:{type:"server",at:[480,60],ip:"203.0.113.60/29",gw:"203.0.113.57",hosts:{mail01:"203.0.113.2"},info:"Your rented server. Here it plays the forger"},mx:{type:"server",at:[620,120],ip:"198.51.100.25/24",gw:"198.51.100.1",dns:"198.51.100.2",info:"The mail server of the ferry company",fqdn:"mx.ferry.example",run:[{postfix:{domain:"ferry.example",sink:!0}},"opendkim","opendmarc"]},ship1:{type:"server",at:[480,320],ip:"192.0.2.25/24",gw:"192.0.2.1",dns:"198.51.100.2",fqdn:"mail.ship-supplies.example",info:"The real mail server of the supplier",run:[{postfix:{domain:"ship-supplies.example"}},"opendkim"],linux:{files:[{path:"/etc/dkimkeys/s1.private",owner:"root",mode:"600",content:`-----BEGIN PRIVATE KEY-----
(the private key of s1 for ship-supplies.example)
-----END PRIVATE KEY-----
`},{path:"/etc/opendkim.conf",owner:"root",content:`Syslog yes
Canonicalization relaxed/simple
Mode sv
Domain ship-supplies.example
Selector s1
KeyFile /etc/dkimkeys/s1.private
Socket local:/run/opendkim/opendkim.sock
`}]}}},cables:["pc1 sw1","dns1 sw1","mail01 sw1","sw1 r1:eth0","r1:eth1 isp:eth0","outside1 isp:eth1","isp:eth2 sw2","mx sw2","dns2 sw2","isp:eth3 ship1"]}},checks:[{id:"honest",title:"Start with an honest mail, `mail/1-offer.eml`. Read the lines of `Authentication-Results`. Which domain has **signed** the mail?",type:"answer_submitted",prompt:"Domain",accept:["ship-supplies.example","header.d=ship-supplies.example"],see:{t:"What the server has written",id:"s-what-the-server-has-written"},near:[{k:"ans",v:"mail01.harbourline.lab",html:"That is our own server. It has done the checks. Who has signed? Look at <code>header.d=</code>."},{k:"ans",v:"s1",html:"That is the selector, the name of the key. The domain stands behind <code>header.d=</code>."}],hints:["<code>cat mail/1-offer.eml</code>","The signature is DKIM. Behind <code>dkim=pass</code> stands who has signed.","<code>dkim=pass header.d=ship-supplies.example</code>. The domain is <strong>ship-supplies.example</strong>"],learnHtml:"The server that receives a mail does three checks and writes the results into the mail, in the header <strong>Authentication-Results</strong>. Your mail program can show it with &quot;show original&quot;. First look at a mail in which everything is right.",answer:{v:"ship-supplies.example"},titleHtml:"Start with an honest mail, <code>mail/1-offer.eml</code>. Read the lines of <code>Authentication-Results</code>. Which domain has <strong>signed</strong> the mail?"},{id:"whose",title:"Now the letter with the bank account, `mail/2-invoice.eml`. SPF says pass! But for which **domain**?",type:"answer_submitted",prompt:"Domain",accept:["cheap-host.example","bounce@cheap-host.example"],see:{t:"SPF looks at the envelope",id:"s-spf-looks-at-the-envelope"},near:[{k:"ans",v:"ship-supplies.example",html:"That is what the reader sees. For which domain did SPF say pass? Look behind <code>smtp.mailfrom=</code>."}],hints:["<code>cat mail/2-invoice.eml</code>","Look at the line that begins with <code>spf=pass</code>. What stands behind <code>smtp.mailfrom=</code>?","<code>smtp.mailfrom=bounce@cheap-host.example</code>, so the domain is <strong>cheap-host.example</strong>"],learnHtml:"<strong>SPF</strong> asks: may this computer send mail for this domain? But it takes the domain from the <strong>envelope</strong>. The forger has used a domain of his own there, and for that one everything is in order.",answer:{v:"cheap-host.example"},titleHtml:"Now the letter with the bank account, <code>mail/2-invoice.eml</code>. SPF says pass! But for which <strong>domain</strong>?"},{id:"noticed",title:"Which of the three checks in this mail says **fail**?",type:"answer_submitted",prompt:"Name of the check",accept:["dmarc","dmarc=fail"],see:{t:"DMARC compares",id:"s-dmarc-compares"},near:[{k:"ans",v:"dkim",html:"DKIM says <code>none</code>: there is no signature at all. That is not the same as fail."},{k:"ans",v:"spf",html:"SPF says pass, for the domain of the forger."}],hints:["Look at the first line of the results.","It ends with <code>header.from=ship-supplies.example</code>. That is the name that the reader sees.","<code>dmarc=fail</code>. The check is <strong>DMARC</strong>"],learnHtml:"<strong>DMARC</strong> compares the domain in the visible <code>From:</code> with the domains that SPF and DKIM have confirmed. If none of them fits, the result is fail, no matter how many checks have passed. This comparison is called <strong>alignment</strong>.",answer:{v:"dmarc"},titleHtml:"Which of the three checks in this mail says <strong>fail</strong>?"},{id:"record",title:"Who may really send for the supplier? Ask the name server for the SPF record of `ship-supplies.example`. Which **IP address** is allowed?",type:"answer_submitted",prompt:"IP address",accept:["192.0.2.25","ip4:192.0.2.25"],see:{t:"SPF looks at the envelope",id:"s-spf-looks-at-the-envelope"},near:[{k:"ans",v:"198.51.100.77",html:"From there came the forgery. Which address does the owner of the domain allow?"}],hints:["SPF is a record of the type TXT.","<code>dig +short TXT ship-supplies.example</code>","<code>v=spf1 ip4:192.0.2.25 -all</code>. Allowed is <strong>192.0.2.25</strong>"],learnHtml:"The owner of a domain writes into the DNS who may send for it. Everybody can read this list. <code>-all</code> at the end means: nobody else.",answer:{v:"192.0.2.25"},titleHtml:"Who may really send for the supplier? Ask the name server for the SPF record of <code>ship-supplies.example</code>. Which <strong>IP address</strong> is allowed?"},{id:"forwarded",title:"`mail/3-timetable.eml` is honest, too. Mary has it forwarded from her private address, and so SPF **fails**. Which check has saved the mail?",type:"answer_submitted",prompt:"Name of the check",accept:["dkim","dkim=pass"],see:{t:"DKIM is a seal",id:"s-dkim-is-a-seal"},near:[{k:"ans",v:"dmarc",html:"DMARC gives the final result, but it needs a witness. Which one has confirmed the domain?"},{k:"ans",v:"spf",html:"SPF has failed, because the mail came from the server of Mary&#39;s private address."}],hints:["<code>cat mail/3-timetable.eml</code>. The two lines <code>Received</code> show the detour.","One check fails, two pass. One of these two is DMARC itself, and it needs at least one witness.","<code>dkim=pass header.d=ferry.example</code>. The witness is <strong>DKIM</strong>"],learnHtml:"<strong>DKIM</strong> is a signature over the text and some header lines. It travels with the mail. Forwarding changes the sending computer, and SPF fails. The signature remains valid, as long as nobody changes the mail.",answer:{v:"dkim"},titleHtml:"<code>mail/3-timetable.eml</code> is honest, too. Mary has it forwarded from her private address, and so SPF <strong>fails</strong>. Which check has saved the mail?"},{id:"forge",title:"Paige has asked for a test. From `outside1`, send her a mail with the envelope `bounce@cheap-host.example`, and `From: billing@ship-supplies.example` in the letter",detail:"`swaks --server mail01 --to paige@harbourline.lab`",type:"simulated_state",condition:"fileLike(mail01:/var/mail/paige, /dmarc=fail[^\\n]*header\\.from=ship-supplies\\.example/)",see:{t:"DMARC compares",id:"s-dmarc-compares"},near:[{k:"if",cond:'swaks == "billing@ship-supplies.example paige@harbourline.lab"',html:"Now the envelope is forged as well, and SPF notices it. Take <code>bounce@cheap-host.example</code> for the envelope, and <code>--header</code> for the letter."},{k:"prog",name:"swaks"}],hints:["In the window outside1, with <code>swaks</code>. The envelope is <code>--from</code>, the letter is <code>--header &#39;From: ...&#39;</code>.","<code>swaks --server mail01 --to paige@harbourline.lab --from bounce@cheap-host.example --header &#39;From: billing@ship-supplies.example&#39;</code>","Then look at it: <code>sudo cat /var/mail/paige</code> on mail01"],learnHtml:"A test shows more than any explanation. Paige has agreed, and the target is our own server. You send the same kind of forgery as in the second letter.",answer:{cmds:["[outside1] swaks --server mail01 --to paige@harbourline.lab --from bounce@cheap-host.example --header 'From: billing@ship-supplies.example'","[mail01] sudo cat /var/mail/paige"]},titleHtml:"Paige has asked for a test. From <code>outside1</code>, send her a mail with the envelope <code>bounce@cheap-host.example</code>, and <code>From: billing@ship-supplies.example</code> in the letter",detailHtml:"<code>swaks --server mail01 --to paige@harbourline.lab</code>"},{id:"wish",title:"It has arrived, only marked. What does the supplier **want** to happen with such mails? Look at the record `_dmarc.ship-supplies.example`",type:"answer_submitted",prompt:"One word",accept:["reject","p=reject"],see:{t:"The policy",id:"s-the-policy"},near:[{k:"ans",v:"none",html:"That is what our server has done (<code>dis=none</code>). What does the owner want? Look at <code>p=</code> in the DNS."}],hints:["The record stands under a name of its own, with <code>_dmarc.</code> in front.","<code>dig +short TXT _dmarc.ship-supplies.example</code>","<code>v=DMARC1; p=reject; ...</code>. The wish is <strong>reject</strong>"],learnHtml:"In the DMARC record, the owner says what should happen with forgeries: <code>p=none</code> only watch, <code>p=quarantine</code> into the spam folder, <code>p=reject</code> do not accept. <code>rua</code> is the address for reports.",answer:{v:"reject"},titleHtml:"It has arrived, only marked. What does the supplier <strong>want</strong> to happen with such mails? Look at the record <code>_dmarc.ship-supplies.example</code>"},{id:"strict",title:"Our server ignores this wish. Set `RejectFailures` to `true` in `/etc/opendmarc.conf` on `mail01`, and restart `opendmarc`",type:"simulated_state",condition:'progLike(mail01:opendmarc, /"reject":true/) && active(mail01, opendmarc)',see:{t:"The policy",id:"s-the-policy"},near:[{k:"if",cond:"fileLike(mail01:/etc/opendmarc.conf, /^RejectFailures\\s+(true|yes)/im)",html:"The file is right. Now restart the service: <code>sudo systemctl restart opendmarc</code>"},{k:"if",cond:"!active(mail01, opendmarc)",html:"opendmarc is not running. <code>sudo journalctl -u opendmarc</code> shows why."}],hints:["On mail01: <code>sudo nano /etc/opendmarc.conf</code>, the line <code>RejectFailures</code>.","Then <code>sudo systemctl restart opendmarc</code>","<code>sudo sed -i &#39;s/^RejectFailures.*/RejectFailures true/&#39; /etc/opendmarc.conf</code>, then restart"],learnHtml:"The receiver decides if he follows the wish. OpenDMARC only marks at first, so that nobody loses mails while testing. For Paige, a mark that nobody reads is worth nothing.",answer:{cmds:["[mail01] sudo sed -i 's/^RejectFailures.*/RejectFailures true/' /etc/opendmarc.conf","[mail01] sudo systemctl restart opendmarc"]},titleHtml:"Our server ignores this wish. Set <code>RejectFailures</code> to <code>true</code> in <code>/etc/opendmarc.conf</code> on <code>mail01</code>, and restart <code>opendmarc</code>"},{id:"refused",title:"Send the forgery once more. With which **number** does our server refuse it?",type:"answer_submitted",prompt:"Three digits",accept:["550"],see:{t:"The policy",id:"s-the-policy"},near:[{k:"ans",v:"250",html:"Then it was accepted. Is <code>RejectFailures true</code> active? Restart opendmarc."},{k:"ans",v:"5.7.1",html:"That is the long form. The three digits stand in front of it."}],hints:["Press the arrow key up in the window outside1, and repeat the command.","Look for the line with <code>&lt;**</code>.","<code>550 5.7.1 rejected by DMARC policy for ship-supplies.example</code>. The number is <strong>550</strong>"],learnHtml:"The refusal comes after the text, because the server must first see the line <code>From:</code>. The sending server gets the message back, and an honest sender would learn that something is wrong.",answer:{v:"550"},titleHtml:"Send the forgery once more. With which <strong>number</strong> does our server refuse it?"},{id:"real",title:"And the real supplier? Send Paige a mail from `ship1`, through its own mail server (`--server localhost`), from `sales@ship-supplies.example`",type:"simulated_state",after:"strict",condition:"fileLike(mail01:/var/mail/paige, /dmarc=pass[^\\n]*header\\.from=ship-supplies\\.example/)",see:{t:"The policy",id:"s-the-policy"},near:[{k:"cmd",re:"--server mail01",fl:"",html:"From ship1, take <code>--server localhost</code>. Its own mail server has to sign the mail."}],hints:["In the window ship1: <code>swaks --server localhost --to paige@harbourline.lab --from ...</code>","With <code>--server localhost</code>, its own mail server takes the mail, signs it and sends it on.","<code>swaks --server localhost --to paige@harbourline.lab --from sales@ship-supplies.example</code>"],learnHtml:"Whoever makes a server stricter must check that honest mail still arrives. ship1 is the real server of the supplier. It is on the SPF list, and it signs.",answer:{cmds:["[ship1] swaks --server localhost --to paige@harbourline.lab --from sales@ship-supplies.example","[mail01] sudo cat /var/mail/paige"]},titleHtml:"And the real supplier? Send Paige a mail from <code>ship1</code>, through its own mail server (<code>--server localhost</code>), from <code>sales@ship-supplies.example</code>"},{id:"sign",title:"Our own mails go out unsigned. In `/etc/opendkim.conf`, set `Mode` to `sv`, and remove the `#` in front of Domain, Selector and KeyFile. Then restart `opendkim`",type:"simulated_state",condition:'progLike(mail01:opendkim, /"domain":"harbourline\\.lab"/i) && progLike(mail01:opendkim, /"mode":"(sv|vs|s)"|"sign":true/i) && active(mail01, opendkim)',see:{t:"DKIM is a seal",id:"s-dkim-is-a-seal"},near:[{k:"if",cond:"fileLike(mail01:/etc/opendkim.conf, /^Mode\\s+sv/m) && fileLike(mail01:/etc/opendkim.conf, /^Domain\\s+harbourline/m)",html:"The file is right. Restart the service: <code>sudo systemctl restart opendkim</code>"},{k:"if",cond:"fileLike(mail01:/etc/opendkim.conf, /^Mode\\s+sv/m)",html:"The mode is right. The program also needs Domain, Selector and KeyFile, without the <code>#</code>."}],hints:["On mail01, four lines in <code>/etc/opendkim.conf</code> have to change.","<code>Mode sv</code>, and the lines Domain, Selector and KeyFile without <code>#</code>.","<code>sudo sed -i &#39;s/^#\\([DSK]\\)/\\1/; s/^Mode .*/Mode sv/&#39; /etc/opendkim.conf</code>, then <code>sudo systemctl restart opendkim</code>"],learnHtml:"Now protect your own name. The key pair exists, and the public half is in the DNS already. Only the program does not sign yet: <code>Mode v</code> means verify, <code>s</code> means sign.",answer:{cmds:["[mail01] sudo sed -i 's/^#\\([DSK]\\)/\\1/; s/^Mode .*/Mode sv/' /etc/opendkim.conf","[mail01] sudo systemctl restart opendkim"]},titleHtml:"Our own mails go out unsigned. In <code>/etc/opendkim.conf</code>, set <code>Mode</code> to <code>sv</code>, and remove the <code>#</code> in front of Domain, Selector and KeyFile. Then restart <code>opendkim</code>"},{id:"signed",title:"Send a mail to `sam@ferry.example` through `mail01`. It arrives with a signature of `harbourline.lab`",type:"simulated_state",condition:"mailed(mx, /DKIM-Signature:[^\\n]*d=harbourline\\.lab/)",see:{t:"DKIM is a seal",id:"s-dkim-is-a-seal"},near:[{k:"if",cond:"swaks",html:"Has the mail left before you switched the signature on? Then send another one. The sender must end with <code>@harbourline.lab</code>."}],hints:["With swaks from your computer, through mail01.","The sender must have the domain harbourline.lab.","<code>swaks --server mail01 --to sam@ferry.example --from learner@harbourline.lab</code>"],learnHtml:"The signature is made on the way out. The receiver fetches your public key from the DNS, under <code>mail2026._domainkey.harbourline.lab</code>, and recalculates it.",answer:{cmds:["swaks --server mail01 --to sam@ferry.example --from learner@harbourline.lab"]},titleHtml:"Send a mail to <code>sam@ferry.example</code> through <code>mail01</code>. It arrives with a signature of <code>harbourline.lab</code>"},{id:"lookalike",title:"The last mail, `mail/4-payment.eml`, passes all three checks, and it is still a fraud. Look very closely at the sender. Which **character** in the domain is wrong?",type:"answer_submitted",prompt:"One character",accept:["1","one","the 1","digit 1","harbour1ine.example"],see:{t:"What none of them can stop",id:"s-what-none-of-them-can-stop"},near:[{k:"ans",v:"l",html:"That is the right letter. What stands in its place?"},{k:"ans",v:"i",html:"The i is right. Look at the character before it."},{k:"ans",v:"example",html:"It is true that our domain does not end like that. But there is also a wrong character in the name itself."}],hints:["<code>cat mail/4-payment.eml</code>","Compare letter by letter: harbourline, and what stands there.","<code>harbour1ine.example</code>: the digit <strong>1</strong> stands where the letter l should be"],learnHtml:"The checks answer one question: does the mail come from the domain that it names? They do not ask if it is the <strong>right</strong> domain. Anybody can buy a similar one and set everything up correctly.",answer:{v:"1"},titleHtml:"The last mail, <code>mail/4-payment.eml</code>, passes all three checks, and it is still a fraud. Look very closely at the sender. Which <strong>character</strong> in the domain is wrong?"}],flags:[],quiz:[{id:"q1",prompt:"What does SPF check?",options:["If the sender has typed the right password","If the sending computer may send for the domain of the envelope","If the links and the attachments in the mail are safe for the reader","If the text of the mail was changed"],correct:1,explanation:"SPF is a list of addresses in the DNS. It looks at MAIL FROM, which the reader never sees, and not at the From line.",promptHtml:"What does SPF check?",optionsHtml:["If the sender has typed the right password","If the sending computer may send for the domain of the envelope","If the links and the attachments in the mail are safe for the reader","If the text of the mail was changed"],explHtml:"SPF is a list of addresses in the DNS. It looks at MAIL FROM, which the reader never sees, and not at the From line."},{id:"q2",prompt:"What does DMARC add to SPF and DKIM?",options:["Encryption of the text","It repeats both checks with a longer key, so that the result is safer","It compares their domain with the visible From, and says what to do","A virus scan"],correct:2,explanation:"This comparison is called alignment. In addition, the owner of the domain gets reports about who uses his name.",promptHtml:"What does DMARC add to SPF and DKIM?",optionsHtml:["Encryption of the text","It repeats both checks with a longer key, so that the result is safer","It compares their domain with the visible From, and says what to do","A virus scan"],explHtml:"This comparison is called alignment. In addition, the owner of the domain gets reports about who uses his name."},{id:"q3",prompt:"Why does SPF often fail for mail that was forwarded?",options:["Forwarded mails are too old","SPF works only inside one company","The forwarding server is not on the list of the original domain","The text gets longer with every server on the way, so it does not fit any more"],correct:2,explanation:"The mail suddenly comes from another address. DKIM survives this, because the signature travels with the mail, as long as nobody changes it.",promptHtml:"Why does SPF often fail for mail that was forwarded?",optionsHtml:["Forwarded mails are too old","SPF works only inside one company","The forwarding server is not on the list of the original domain","The text gets longer with every server on the way, so it does not fit any more"],explHtml:"The mail suddenly comes from another address. DKIM survives this, because the signature travels with the mail, as long as nobody changes it."},{id:"q4",prompt:"A mail passes SPF, DKIM and DMARC. What do you know?",options:["That the sender is a friend","That the mail has no attachment with malware","That it really comes from the domain in the From line, nothing more","That the content is true and the invoice is real"],correct:2,explanation:"Criminals can register a domain, too, and set up all three perfectly. Whether the domain is the right one, you must see yourself.",promptHtml:"A mail passes SPF, DKIM and DMARC. What do you know?",optionsHtml:["That the sender is a friend","That the mail has no attachment with malware","That it really comes from the domain in the From line, nothing more","That the content is true and the invoice is real"],explHtml:"Criminals can register a domain, too, and set up all three perfectly. Whether the domain is the right one, you must see yourself."},{id:"q5",prompt:"Which part of DKIM is published in the DNS?",options:["The public key","A list of all mails that were sent with their signatures","The private key","The password of the mail server"],correct:0,explanation:"The mail server signs with the private key. Every receiver finds the public key under selector._domainkey.domain and can check the signature.",promptHtml:"Which part of DKIM is published in the DNS?",optionsHtml:["The public key","A list of all mails that were sent with their signatures","The private key","The password of the mail server"],explHtml:"The mail server signs with the private key. Every receiver finds the public key under selector._domainkey.domain and can check the signature."}],groups:[{title:"Four letters",checks:["honest","whose","noticed","record","forwarded"]},{title:"Our server as a judge",checks:["forge","wish","strict","refused","real"]},{title:"Our own signature",checks:["sign","signed"]},{title:"The limits",checks:["lookalike"]}],walk:`<ol>
<li><code>cat mail/1-offer.eml</code>, and look for <code>header.d=</code></li>
<li><code>cat mail/2-invoice.eml</code>, and look for <code>smtp.mailfrom=</code></li>
<li>The same file: which line says fail?</li>
<li><code>dig +short TXT ship-supplies.example</code></li>
<li><code>cat mail/3-timetable.eml</code></li>
<li>On outside1: <code>swaks</code> with a foreign envelope and a forged <code>From:</code></li>
<li><code>dig +short TXT _dmarc.ship-supplies.example</code></li>
<li>On mail01: <code>RejectFailures true</code>, restart opendmarc</li>
<li>The forgery of step 6 again</li>
<li>On ship1: <code>swaks --server localhost</code> to Paige</li>
<li>On mail01: four lines in <code>/etc/opendkim.conf</code>, restart opendkim</li>
<li><code>swaks</code> through mail01 to <code>sam@ferry.example</code></li>
<li><code>cat mail/4-payment.eml</code>, and compare the sender letter by letter</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the three checks do, and what each of them looks at</li>
<li>To read the header <code>Authentication-Results</code></li>
<li>Why a forged mail can pass SPF, and an honest one can fail</li>
<li>To let a server refuse forgeries, and to sign your own mail</li>
<li>Which frauds none of the three can stop</li>
</ul>
<h2 id="s-what-the-server-has-written">What the server has written</h2>
<p>SMTP itself does not check senders (lab 6). Three additions do. All of them use the DNS, because only the owner of a domain can write there.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Question</th>
<th>Looks at</th>
<th>Record in the DNS</th>
</tr>
</thead>
<tbody><tr>
<td><strong>SPF</strong></td>
<td>May this computer send for the domain?</td>
<td>address, and <code>MAIL FROM</code></td>
<td><code>TXT ship-supplies.example</code></td>
</tr>
<tr>
<td><strong>DKIM</strong></td>
<td>Is the seal of the domain intact?</td>
<td>signature over text and headers</td>
<td><code>TXT s1._domainkey.ship-supplies.example</code></td>
</tr>
<tr>
<td><strong>DMARC</strong></td>
<td>Does one of them fit the visible sender?</td>
<td><code>From:</code> in the letter</td>
<td><code>TXT _dmarc.ship-supplies.example</code></td>
</tr>
</tbody></table></div>
<p>The receiving server writes the results into the mail:</p>
<pre><code>Authentication-Results: mail01.harbourline.lab;
        dmarc=pass (p=reject dis=none) header.from=ship-supplies.example;
        spf=pass smtp.mailfrom=sales@ship-supplies.example;
        dkim=pass header.d=ship-supplies.example header.s=s1
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>pass</code></td>
<td>checked, and right</td>
</tr>
<tr>
<td><code>fail</code></td>
<td>checked, and wrong</td>
</tr>
<tr>
<td><code>softfail</code></td>
<td>probably not allowed (<code>~all</code>)</td>
</tr>
<tr>
<td><code>none</code></td>
<td>there was nothing to check</td>
</tr>
<tr>
<td><code>dis=</code></td>
<td>what the server has done with the mail</td>
</tr>
</tbody></table></div>
<p>Believe only the header that <strong>your own</strong> server has written. The name of the server stands in the first line. A forger can add such lines as well. Good servers remove them.</p>
<h2 id="s-spf-looks-at-the-envelope">SPF looks at the envelope</h2>
<pre><code>v=spf1 ip4:192.0.2.25 mx include:_spf.provider.example -all
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>ip4:192.0.2.25</code></td>
<td>this address may send</td>
</tr>
<tr>
<td><code>mx</code></td>
<td>the computers of the MX entry may send</td>
</tr>
<tr>
<td><code>include:</code></td>
<td>everything that this other record allows</td>
</tr>
<tr>
<td><code>-all</code></td>
<td>all others: forbidden</td>
</tr>
<tr>
<td><code>~all</code></td>
<td>all others: suspicious</td>
</tr>
</tbody></table></div>
<p>SPF has two weak points:</p>
<ol>
<li>It checks the domain of the <strong>envelope</strong>. The reader never sees it. A forger takes a domain of his own there and passes.</li>
<li>When a mail is <strong>forwarded</strong>, it suddenly comes from another computer, and SPF fails, although the mail is honest.</li>
</ol>
<h2 id="s-dkim-is-a-seal">DKIM is a seal</h2>
<p>The sending server calculates a signature over the text and the important headers, with a <strong>private key</strong>. The <strong>public key</strong> is in the DNS. The receiver recalculates.</p>
<pre><code>DKIM-Signature: v=1; a=rsa-sha256; d=ship-supplies.example; s=s1;
        bh=...; h=From:To:Subject:Date; b=...
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>d</code></td>
<td>the domain that signs</td>
</tr>
<tr>
<td><code>s</code></td>
<td>the <strong>selector</strong>, the name of the key. So a domain can have several keys and change them</td>
</tr>
<tr>
<td><code>h</code></td>
<td>which headers are included</td>
</tr>
<tr>
<td><code>bh</code></td>
<td>checksum of the text</td>
</tr>
<tr>
<td><code>b</code></td>
<td>the signature</td>
</tr>
</tbody></table></div>
<p>The seal survives forwarding, but not a change. Mailing lists that add a line at the end break it. And: a valid signature only says that the domain <code>d</code> has signed. That can be any domain.</p>
<p>On our server, the program <strong>OpenDKIM</strong> does the work. <code>/etc/opendkim.conf</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Mode v</code> / <code>s</code> / <code>sv</code></td>
<td>verify / sign / both</td>
</tr>
<tr>
<td><code>Domain</code>, <code>Selector</code></td>
<td>under which name to sign</td>
</tr>
<tr>
<td><code>KeyFile</code></td>
<td>the private key, readable only for the service</td>
</tr>
<tr>
<td><code>InternalHosts</code></td>
<td>whose mail is signed</td>
</tr>
</tbody></table></div>
<p><code>opendkim-testkey -d harbourline.lab -s mail2026 -vv</code> compares the key with the DNS.</p>
<h2 id="s-dmarc-compares">DMARC compares</h2>
<p>DMARC asks two questions. Did SPF or DKIM pass? And does <strong>their</strong> domain fit the domain in the visible <code>From:</code>? The second question is called <strong>alignment</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Case</th>
<th>SPF</th>
<th>DKIM</th>
<th>From</th>
<th>DMARC</th>
</tr>
</thead>
<tbody><tr>
<td>honest mail</td>
<td>pass, own domain</td>
<td>pass, own domain</td>
<td>own domain</td>
<td>pass</td>
</tr>
<tr>
<td>forgery with a foreign envelope</td>
<td>pass, <code>cheap-host.example</code></td>
<td>none</td>
<td><code>ship-supplies.example</code></td>
<td><strong>fail</strong></td>
</tr>
<tr>
<td>forwarded mail</td>
<td>fail</td>
<td>pass, own domain</td>
<td>own domain</td>
<td>pass</td>
</tr>
</tbody></table></div>
<p>One fitting witness is enough.</p>
<h2 id="s-the-policy">The policy</h2>
<pre><code>v=DMARC1; p=reject; rua=mailto:dmarc@ship-supplies.example
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th><code>p=</code></th>
<th>The owner asks the receivers to</th>
</tr>
</thead>
<tbody><tr>
<td><code>none</code></td>
<td>do nothing, only report</td>
</tr>
<tr>
<td><code>quarantine</code></td>
<td>put it into the spam folder</td>
</tr>
<tr>
<td><code>reject</code></td>
<td>not accept it</td>
</tr>
</tbody></table></div>
<p><code>rua</code> is the address for daily reports. Module 10 shows how to publish the records, and why everybody starts with <code>p=none</code>.</p>
<p>Whether the receiver follows this wish is his decision. Large mail providers do. In OpenDMARC it is one line in <code>/etc/opendmarc.conf</code>: <code>RejectFailures true</code>. Then the forger hears:</p>
<pre><code>550 5.7.1 rejected by DMARC policy for ship-supplies.example
</code></pre>
<p>Since 2024, large mail providers demand all three from everybody who sends them many mails.</p>
<h2 id="s-what-none-of-them-can-stop">What none of them can stop</h2>
<ul>
<li><strong>Lookalike domains</strong>: <code>harbour1ine.example</code> with a one, <code>harbourline-invoices.example</code>, or a letter from another alphabet. The owner is the criminal, and all checks pass.</li>
<li><strong>The display name</strong>: <code>&quot;Mary Oakley&quot; &lt;x7@freemail.example&gt;</code>. Many phones show only the name.</li>
<li><strong>Hacked mailboxes</strong>: the mail really comes from the right server.</li>
<li><strong>The content</strong>: no check asks if an invoice is right.</li>
</ul>
<p>So a rule for people remains necessary: new bank details or urgent payments are confirmed by telephone, with a number that you already had.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc7208" target="_blank" rel="noopener noreferrer">RFC 7208: Sender Policy Framework</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6376" target="_blank" rel="noopener noreferrer">RFC 6376: DomainKeys Identified Mail</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9989" target="_blank" rel="noopener noreferrer">RFC 9989: DMARC, the version of 2026</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/177/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-177: Trustworthy Email</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"08-imap-pop3",title:"IMAP and POP3: reading the mailbox",summary:"SMTP brings the mail, two other protocols hand it out. Read a mailbox by hand in both languages, find the trap that deletes mails, and let nobody log in without encryption.",track:"core",difficulty:"beginner",estimated_minutes:55,tags:["imap","pop3","dovecot","tls","starttls","mailbox","brute force"],objectives:["Explain the difference between IMAP and POP3","Read a mailbox by hand in both protocols","Use openssl to talk to an encrypted service","Refuse logins without TLS","Find a guessed password in the mail log"],standards:{mitre_attack:["T1040","T1110.003","T1114.002"],cwe:["CWE-319","CWE-307"],nist:["SP 800-45"],cis:["Control 4","Control 9"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","mail01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"Where have my mails gone?",body:"Lily: since I set up the mail program on my old laptop, my inbox on the phone is empty. All mails are gone! Martin says that the laptop still speaks POP3. He also wants to know if we may finally switch off the old ports without encryption.",icon:"report"},net:{me:"pc1",title:"The mail server and the people who read there",about:"mail01 runs Dovecot. It hands out the mailboxes with IMAP and POP3.",lock:!0,ports:!0,captures:[{path:"/srv/captures/laptop.pcap",on:"mail01:eth0",at:"2026-11-17T19:20:00Z",devices:{mail01:{linux:{users:{lily:{uid:1102,gecos:"Lily Bright",password:"Tern-Island-5",groups:[]}},files:[{path:"/var/mail/lily",owner:"lily",group:"mail",mode:"660",content:`From mary@harbourline.lab  Mon Nov 16 08:20:01 2026
From: Mary Oakley <mary@harbourline.lab>
To: lily@harbourline.lab
Subject: The key for the archive
Date: Mon, 16 Nov 2026 08:20:01 +0000

The key hangs behind the clock in the hall.

From sam@ferry.example  Tue Nov 17 11:41:09 2026
From: Sam <sam@ferry.example>
To: lily@harbourline.lab
Subject: Tickets
Date: Tue, 17 Nov 2026 11:41:09 +0000

Your two tickets are ready.

`},{path:"/etc/dovecot/conf.d/10-auth.conf",owner:"root",content:`disable_plaintext_auth = no
auth_mechanisms = plain
`}]}}},run:["talk L oldlap 10.20.4.25 110","wait 0.2","say L USER lily","wait 0.2","say L PASS Tern-Island-5","wait 0.3","say L STAT","wait 0.2","say L RETR 1","wait 0.2","say L DELE 1","wait 0.2","say L RETR 2","wait 0.2","say L DELE 2","wait 0.2","say L QUIT","wait 0.5"]}],devices:{pc1:{type:"pc",at:[90,80],ip:"10.20.4.21/24",info:"Your computer",hosts:{mail01:"10.20.4.25"}},oldlap:{type:"laptop",at:[90,300],ip:"10.20.4.57/24",info:"The old laptop of Lily",hosts:{mail01:"10.20.4.25"}},sw1:{type:"switch",at:[260,195]},mail01:{type:"server",at:[430,195],ip:"10.20.4.25/24",info:"The mail server. Dovecot hands out the mailboxes",run:[{dovecot:{users:{lily:"Tern-Island-5"}}}],linux:{users:{lily:{uid:1102,gecos:"Lily Bright",password:"Tern-Island-5",groups:[]},tyler:{uid:1100,gecos:"Tyler",password:"shellschool",groups:[]}},files:[{path:"/var/mail/learner",owner:"learner",group:"mail",mode:"660",content:`From martin@harbourline.lab  Sat Nov 14 08:12:03 2026
From: Martin Olson <martin@harbourline.lab>
To: you@harbourline.lab
Subject: Welcome
Date: Sat, 14 Nov 2026 08:12:03 +0000
Status: RO

Good to have you here. The coffee machine is on the second floor.

From mary@harbourline.lab  Mon Nov 16 09:40:11 2026
From: Mary Oakley <mary@harbourline.lab>
To: you@harbourline.lab
Subject: Meeting on Thursday
Date: Mon, 16 Nov 2026 09:40:11 +0000
Status: RO

We meet at 10:30 in the small room, not at 10:00.

From sam@ferry.example  Tue Nov 17 15:05:44 2026
From: Sam <sam@ferry.example>
To: you@harbourline.lab
Subject: Berth for Friday
Date: Tue, 17 Nov 2026 15:05:44 +0000

You get berth 7 on Friday, from 14:00 on.

From tyler@harbourline.lab  Wed Nov 18 07:55:20 2026
From: Tyler <tyler@harbourline.lab>
To: you@harbourline.lab
Subject: Your parcel
Date: Wed, 18 Nov 2026 07:55:20 +0000

A parcel for you is at the gate. Shelf 3.

`},{path:"/home/learner/mail",dir:!0,owner:"learner",mode:"700"},{path:"/home/learner/mail/Sent",owner:"learner",mode:"600",content:`From learner  Tue Nov 17 10:00:00 2026
From: you@harbourline.lab
To: owen@harbourline.lab
Subject: Thank you
Date: Tue, 17 Nov 2026 10:00:00 +0000

Thanks for the cable.

`},{path:"/home/learner/mail/Junk",owner:"learner",mode:"600",content:""},{path:"/etc/dovecot/conf.d/10-auth.conf",owner:"root",age:900,content:`##
## Authentication processes
##

# Disable LOGIN command and all other plaintext authentications unless
# SSL/TLS is used (LOGINDISABLED capability).
disable_plaintext_auth = no

# Space separated list of wanted authentication mechanisms:
auth_mechanisms = plain
`},{path:"/var/log/mail.log",owner:"syslog",group:"adm",mode:"640",content:`2026-11-17T19:20:00.612+00:00 mail01 dovecot: pop3-login: Login: user=<lily>, method=PLAIN, rip=10.20.4.57, lip=10.20.4.25, mpid=5510, session=<QZaJNzCFJR5kPbvB>
2026-11-17T19:20:01.904+00:00 mail01 dovecot: pop3(lily)<5510><k3VwT1yR9mUKFAQ5>: Disconnected: Logged out top=0/0, retr=2/333, del=2/2, size=333
2026-11-18T02:11:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<admin>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<fhfahqN7bFhQ2ByT>
2026-11-18T02:12:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<info>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<mcga0HwSG6Eat7aG>
2026-11-18T02:13:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<lily>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<wDXRyFhvmPr5KsEn>
2026-11-18T02:14:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<martin>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<ChyNK9rf0reUpY8d>
2026-11-18T02:15:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<mary>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<JL2sGnyWyYv7hktN>
2026-11-18T02:16:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<office>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<VKYmUkwE58kynQYR>
2026-11-18T02:17:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<owen>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<AUXQTCdSaV7zcMwb>
2026-11-18T02:18:07.330+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<paige>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, TLS, session=<HLw8BN3LVHA42aX7>
2026-11-18T02:19:07.330+00:00 mail01 dovecot: imap-login: Login: user=<tyler>, method=PLAIN, rip=192.0.2.140, lip=10.20.4.25, mpid=6021, TLS, session=<LqdQJcqeccFrEUzG>
2026-11-18T07:58:40.020+00:00 mail01 dovecot: imap-login: Login: user=<mary>, method=PLAIN, rip=10.20.4.31, lip=10.20.4.25, mpid=6090, TLS, session=<CFwG2mmZK5khzKsE>
`}]}}},cables:["pc1 sw1","oldlap sw1","mail01 sw1"]}},checks:[{id:"ports",title:"Which doors to the mailboxes are open? Scan `mail01`. **How many** open ports belong to POP3 and IMAP, with and without encryption?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Four doors to one mailbox",id:"s-four-doors-to-one-mailbox"},near:[{k:"ans",v:"2",html:"These are the two protocols. Count the ports, also the encrypted ones."},{k:"ans",v:"5",html:"One of them is SSH. It has nothing to do with mail."}],hints:["<code>nmap mail01</code>","Count the lines with pop3 and imap, also those with an <code>s</code> at the end.","pop3 (110), imap (143), imaps (993), pop3s (995): <strong>4</strong>"],learnHtml:"There are two protocols for reading mail, and each has a door without and a door with encryption. A server should open only the doors that somebody needs.",answer:{v:"4"},titleHtml:"Which doors to the mailboxes are open? Scan <code>mail01</code>. <strong>How many</strong> open ports belong to POP3 and IMAP, with and without encryption?"},{id:"stat",title:"Talk to POP3 with `nc mail01 110`. Log in as `learner` with `USER` and `PASS`, then type `STAT`. How many mails are waiting?",detail:"The password is `shellschool`",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"POP3 by hand",id:"s-pop3-by-hand"},near:[{k:"ans",v:"744",html:"That is the size in bytes. The number of mails stands before it."},{k:"cmd",re:"^(LOGIN|a1)",fl:"i",html:"That is IMAP. In POP3 it is <code>USER</code> and then <code>PASS</code>, on two lines."}],hints:["<code>nc mail01 110</code>, then <code>USER learner</code>, then <code>PASS shellschool</code>","<code>STAT</code> shows the number of mails, and how many bytes they have.","The answer is <code>+OK 4 744</code>, so there are <strong>4</strong> mails. <code>QUIT</code> ends the session."],learnHtml:"<strong>POP3</strong> (Post Office Protocol) is tiny. It has about ten commands, and every answer begins with <code>+OK</code> or <code>-ERR</code>. You can speak it with <code>nc</code>. This connection has no encryption, so only do it in a training network.",answer:{v:"4"},titleHtml:"Talk to POP3 with <code>nc mail01 110</code>. Log in as <code>learner</code> with <code>USER</code> and <code>PASS</code>, then type <code>STAT</code>. How many mails are waiting?",detailHtml:"The password is <code>shellschool</code>"},{id:"berth",title:"Sam from the ferry company has written. Fetch the mail with `RETR` and its number. Which **berth** do we get on Friday?",type:"answer_submitted",prompt:"Number",accept:["7","berth 7"],see:{t:"POP3 by hand",id:"s-pop3-by-hand"},near:[{k:"ans",v:"14",html:"That is the time. Which berth?"},{k:"cmd",re:"^DELE",fl:"i",html:"Careful, this marks the mail for deletion. <code>RSET</code> takes it back, as long as you have not typed <code>QUIT</code>."}],hints:["Try the numbers one after the other: <code>RETR 1</code>, <code>RETR 2</code> ...","The one from Sam has the number 3.","<code>RETR 3</code> shows: You get berth <strong>7</strong> on Friday"],learnHtml:"POP3 knows only one box, the inbox, and gives each mail a number. <code>LIST</code> shows numbers and sizes. <code>RETR</code> (retrieve) fetches a whole mail. A single dot marks the end.",answer:{v:"7"},titleHtml:"Sam from the ferry company has written. Fetch the mail with <code>RETR</code> and its number. Which <strong>berth</strong> do we get on Friday?"},{id:"gone",title:"Now Lily's laptop. `/srv/captures/laptop.pcap` shows what it did last night. Which **command** made her mails disappear?",detail:"Packet Viewer with the filter `pop`, or `tcpdump -A`",type:"answer_submitted",prompt:"Command",accept:["DELE","DELE 1","DELE 2"],see:{t:"POP3 by hand",id:"s-pop3-by-hand"},near:[{k:"ans",v:"quit",html:"QUIT carries it out, that is true. But which command has marked the mails?"},{k:"ans",v:"retr",html:"RETR only fetches a mail. What comes after it?"}],hints:["Open the file in the Packet Viewer, filter <code>pop</code>, and read the lines with <code>C:</code>.","After every RETR comes a second command.","The command is <strong>DELE</strong>. It works only when the session ends with QUIT"],learnHtml:"POP3 comes from a time when people had one computer and the server little space. So most programs fetch all mails and then delete them on the server. The setting &quot;leave messages on the server&quot; was off on Lily&#39;s laptop. Her phone reads the same mailbox, and there is nothing left.",answer:{v:"DELE"},titleHtml:"Now Lily&#39;s laptop. <code>/srv/captures/laptop.pcap</code> shows what it did last night. Which <strong>command</strong> made her mails disappear?",detailHtml:"Packet Viewer with the filter <code>pop</code>, or <code>tcpdump -A</code>"},{id:"imap",title:"Now IMAP, with encryption from the start. Connect with `openssl s_client -quiet -connect mail01:993`, and log in: `a1 LOGIN learner shellschool`",type:"simulated_state",condition:"said(/^\\S+ login \\S+ \\S+/i, /OK \\[.*Logged in/)",see:{t:"IMAP by hand",id:"s-imap-by-hand"},near:[{k:"cmd",re:"^login ",fl:"i",html:"In IMAP, every line begins with a tag: <code>a1 LOGIN learner shellschool</code>"},{k:"cmd",re:"-connect mail01:143",fl:"",html:"Port 143 begins in plain text. Take 993, or add <code>-starttls imap</code>."},{k:"if",cond:"s_client ~ /mail01:993/",html:"You are connected. Now type <code>a1 LOGIN learner shellschool</code>"}],hints:["<code>openssl s_client -quiet</code> is like <code>nc</code>, only with TLS.","<code>openssl s_client -quiet -connect mail01:993</code>. When <code>* OK ... ready</code> appears, type the login.","Then type <code>a1 LOGIN learner shellschool</code>"],learnHtml:"<strong>IMAP</strong> (Internet Message Access Protocol) leaves the mails on the server. Several devices see the same. Each command begins with a word of your choice, the <strong>tag</strong>, and the answer repeats it. So a program can ask several things at once.",answer:{cmds:["openssl s_client -quiet -connect mail01:993","a1 LOGIN learner shellschool"]},titleHtml:"Now IMAP, with encryption from the start. Connect with <code>openssl s_client -quiet -connect mail01:993</code>, and log in: <code>a1 LOGIN learner shellschool</code>"},{id:"folders",title:'In IMAP, folders live on the server. List them with `a2 LIST "" "*"`. Which one contains your **sent** mails?',type:"answer_submitted",prompt:"Name of the folder",accept:["Sent"],see:{t:"IMAP by hand",id:"s-imap-by-hand"},near:[{k:"ans",v:"inbox",html:"That is for the mail that arrives. Look for the word <code>\\Sent</code>."}],hints:["<code>a2 LIST &quot;&quot; &quot;*&quot;</code>","The words with a backslash say what a folder is for.","<code>(\\HasNoChildren \\Sent) &quot;/&quot; Sent</code>. The folder is called <strong>Sent</strong>"],learnHtml:"Folders, read marks and flags: everything lives on the server. The first pair of quotes means: from the top. The star means: all names.",answer:{v:"Sent"},titleHtml:"In IMAP, folders live on the server. List them with <code>a2 LIST &quot;&quot; &quot;*&quot;</code>. Which one contains your <strong>sent</strong> mails?"},{id:"flag",title:"Open the inbox with `a3 SELECT INBOX`, and put a **flag** on mail 2, so that you see it on all your devices",detail:"`a4 STORE 2 +FLAGS (\\Flagged)`",type:"simulated_state",condition:"said(/^\\S+ store 2 \\+flags/i, /FETCH \\(FLAGS \\([^)]*Flagged/)",see:{t:"IMAP by hand",id:"s-imap-by-hand"},near:[{k:"cmd",re:"store 2 \\+flags",fl:"i",html:"If the answer is <code>No mailbox selected</code>, open the inbox first: <code>a3 SELECT INBOX</code>. The word needs a backslash: <code>\\Flagged</code>"},{k:"cmd",re:"^select",fl:"i",html:"The tag is missing at the beginning: <code>a3 SELECT INBOX</code>"}],hints:["First choose the folder: <code>a3 SELECT INBOX</code>","Then <code>a4 STORE 2 +FLAGS (\\Flagged)</code>","<code>a3 SELECT INBOX</code>, <code>a4 STORE 2 +FLAGS (\\Flagged)</code>, and at the end <code>a5 LOGOUT</code>"],learnHtml:"A flag is only a word that the server keeps with the mail. <code>\\Seen</code> means read, <code>\\Flagged</code> is the little star or flag in your program, <code>\\Deleted</code> marks for deletion. All your devices see it the next time they connect.",answer:{cmds:["a3 SELECT INBOX","a4 STORE 2 +FLAGS (\\Flagged)","a5 LOGOUT"]},titleHtml:"Open the inbox with <code>a3 SELECT INBOX</code>, and put a <strong>flag</strong> on mail 2, so that you see it on all your devices",detailHtml:"<code>a4 STORE 2 +FLAGS (\\Flagged)</code>"},{id:"secure",title:"Without encryption, the server still accepts passwords. Forbid it: `disable_plaintext_auth = yes` in `/etc/dovecot/conf.d/10-auth.conf` on `mail01`, then restart `dovecot`",type:"simulated_state",condition:'progLike(mail01:dovecot, /"plain":false/) && active(mail01, dovecot)',see:{t:"No password without TLS",id:"s-no-password-without-tls"},near:[{k:"if",cond:"fileLike(mail01:/etc/dovecot/conf.d/10-auth.conf, /^disable_plaintext_auth\\s*=\\s*yes/m)",html:"The file is right. Now restart the service: <code>sudo systemctl restart dovecot</code>"},{k:"if",cond:"!active(mail01, dovecot)",html:"Dovecot is not running. <code>sudo systemctl status dovecot</code> shows the reason."}],hints:["On mail01: <code>sudo nano /etc/dovecot/conf.d/10-auth.conf</code>, change <code>no</code> to <code>yes</code>.","Then <code>sudo systemctl restart dovecot</code>","<code>sudo sed -i &#39;s/^disable_plaintext_auth = no/disable_plaintext_auth = yes/&#39; /etc/dovecot/conf.d/10-auth.conf</code>, then restart"],learnHtml:"Dovecot can demand encryption before a login. This is even its default. Somebody has switched it off here, probably for an old program.",answer:{cmds:["[mail01] sudo sed -i 's/^disable_plaintext_auth = no/disable_plaintext_auth = yes/' /etc/dovecot/conf.d/10-auth.conf","[mail01] sudo systemctl restart dovecot"]},titleHtml:"Without encryption, the server still accepts passwords. Forbid it: <code>disable_plaintext_auth = yes</code> in <code>/etc/dovecot/conf.d/10-auth.conf</code> on <code>mail01</code>, then restart <code>dovecot</code>"},{id:"proof",title:"Test it: `nc mail01 143`, then try to log in. Which word stands in **square brackets** after `NO`?",type:"answer_submitted",prompt:"One word",accept:["PRIVACYREQUIRED","[PRIVACYREQUIRED]"],see:{t:"No password without TLS",id:"s-no-password-without-tls"},near:[{k:"ans",v:"alert",html:"That stands in the line before it, after BAD. Which word comes after <code>NO</code>?"},{k:"ans",v:"logindisabled",html:"That stands in the greeting. Try to log in, and read the answer after <code>NO</code>."}],hints:["<code>nc mail01 143</code>, then <code>a1 LOGIN learner shellschool</code>","The greeting already says <code>LOGINDISABLED</code>. Try it all the same, and look at the line with <code>a1 NO</code>.","<code>a1 NO [PRIVACYREQUIRED] Plaintext authentication disallowed ...</code>. The word is <strong>PRIVACYREQUIRED</strong>"],learnHtml:"Read the answer to the end. The server refuses, and it also says something uncomfortable: the password has already travelled. That is why closing port 143 completely is even better.",answer:{v:"PRIVACYREQUIRED"},titleHtml:"Test it: <code>nc mail01 143</code>, then try to log in. Which word stands in <strong>square brackets</strong> after <code>NO</code>?"},{id:"only",title:"Nobody needs POP3 any more. Let Dovecot speak only IMAP: the setting `protocols` in `/etc/dovecot/dovecot.conf`",type:"simulated_state",condition:"nolisten(mail01, 110) && nolisten(mail01, 995) && listen(mail01, 993)",see:{t:"No password without TLS",id:"s-no-password-without-tls"},near:[{k:"if",cond:"fileLike(mail01:/etc/dovecot/dovecot.conf, /^protocols\\s*=\\s*imap\\s*$/m)",html:"The file is right. Now restart the service: <code>sudo systemctl restart dovecot</code>"},{k:"if",cond:"nolisten(mail01, 993)",html:"IMAP is gone as well. Lily&#39;s phone needs it. <code>protocols = imap</code>"}],hints:["The line is <code>protocols = imap pop3</code>.","Take <code>pop3</code> out and restart the service. Check with <code>sudo ss -tln</code>.","<code>sudo sed -i &#39;s/^protocols = .*/protocols = imap/&#39; /etc/dovecot/dovecot.conf</code>, then <code>sudo systemctl restart dovecot</code>"],learnHtml:"A service that nobody uses is a door that nobody watches. Lily&#39;s laptop has been set to IMAP, so POP3 can go.",answer:{cmds:["[mail01] sudo sed -i 's/^protocols = .*/protocols = imap/' /etc/dovecot/dovecot.conf","[mail01] sudo systemctl restart dovecot"]},titleHtml:"Nobody needs POP3 any more. Let Dovecot speak only IMAP: the setting <code>protocols</code> in <code>/etc/dovecot/dovecot.conf</code>"},{id:"guessed",title:"Last night somebody tried passwords. Look into `/var/log/mail.log` on `mail01`. For which **user** did the stranger find the right one?",type:"answer_submitted",prompt:"User name",accept:["tyler"],see:{t:"Reading the login log",id:"s-reading-the-login-log"},near:[{k:"ans",v:"mary",html:"She has logged in from the office. Look at the address behind <code>rip=</code>."},{k:"ans",v:"lily",html:"Her login came from her laptop, 10.20.4.57. Look for 192.0.2.140."}],hints:["On mail01: <code>sudo grep 192.0.2.140 /var/log/mail.log</code>","<code>Disconnected ... (auth failed</code> is a miss. <code>Login:</code> is a hit.","Only one line says <code>Login:</code>, with <code>user=&lt;</code><strong>tyler</strong><code>&gt;</code>. He needs a new password today"],learnHtml:"Mailboxes are worth a lot: with them, one can reset the passwords of other services. Dovecot writes every login with user, address (<code>rip</code>, remote IP) and the kind of encryption.",answer:{v:"tyler"},titleHtml:"Last night somebody tried passwords. Look into <code>/var/log/mail.log</code> on <code>mail01</code>. For which <strong>user</strong> did the stranger find the right one?"},{id:"tries",title:"How many passwords did he try **per user**? This is why no account was locked",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Reading the login log",id:"s-reading-the-login-log"},near:[{k:"ans",v:"8",html:"That is the number of users for whom it did not work. How many attempts for each of them?"},{k:"ans",v:"9",html:"That is the number of users. How many attempts for each of them?"},{k:"ans",v:"2",html:"That is the time in seconds."}],hints:["Look into the brackets: <code>auth failed, ... attempts</code>","It is the same number in every line.","<code>(auth failed, 1 attempts in 2 secs)</code>: <strong>1</strong> per user"],learnHtml:"This is called <strong>password spraying</strong>: one popular password, tried for all names. Nobody is locked out, and nobody gets a warning. You notice it only if you look at one <strong>address</strong>, not at one user.",answer:{v:"1"},titleHtml:"How many passwords did he try <strong>per user</strong>? This is why no account was locked"}],flags:[],quiz:[{id:"q1",prompt:"What is the main difference between POP3 and IMAP?",options:["POP3 sends mail, IMAP reads it","POP3 is always encrypted on the way, while IMAP never is","IMAP is the older one of the two","POP3 fetches mails, IMAP leaves them on the server"],correct:3,explanation:"With IMAP, read marks, flags and folders are the same on every device, because they live on the server.",promptHtml:"What is the main difference between POP3 and IMAP?",optionsHtml:["POP3 sends mail, IMAP reads it","POP3 is always encrypted on the way, while IMAP never is","IMAP is the older one of the two","POP3 fetches mails, IMAP leaves them on the server"],explHtml:"With IMAP, read marks, flags and folders are the same on every device, because they live on the server."},{id:"q2",prompt:"Which ports use TLS from the first byte?",options:["25 and 587","110 and 143","993 and 995","All four of them, because mail servers have to encrypt by law"],correct:2,explanation:"110 (POP3) and 143 (IMAP) begin in plain text and can change to TLS with STLS or STARTTLS.",promptHtml:"Which ports use TLS from the first byte?",optionsHtml:["25 and 587","110 and 143","993 and 995","All four of them, because mail servers have to encrypt by law"],explHtml:"110 (POP3) and 143 (IMAP) begin in plain text and can change to TLS with STLS or STARTTLS."},{id:"q3",prompt:"A client sends its password to port 143 without TLS, and the server refuses. Is the password safe?",options:["Yes, because the login did not work","Yes, the server deletes it","Only if the client tries again with TLS within one minute","No, it has already travelled in plain text"],correct:3,explanation:"The refusal comes too late. So close the port, or set the client to accept only TLS. Dovecot warns the user in its answer.",promptHtml:"A client sends its password to port 143 without TLS, and the server refuses. Is the password safe?",optionsHtml:["Yes, because the login did not work","Yes, the server deletes it","Only if the client tries again with TLS within one minute","No, it has already travelled in plain text"],explHtml:"The refusal comes too late. So close the port, or set the client to accept only TLS. Dovecot warns the user in its answer."},{id:"q4",prompt:"What is password spraying?",options:["Trying one or two common passwords for very many users","Changing all passwords on the same day","Trying thousands of passwords for one user, as fast as possible","Sending passwords by mail to all users"],correct:0,explanation:"Each account sees only one wrong attempt, so no lock is triggered. In the log you see one address and many names.",promptHtml:"What is password spraying?",optionsHtml:["Trying one or two common passwords for very many users","Changing all passwords on the same day","Trying thousands of passwords for one user, as fast as possible","Sending passwords by mail to all users"],explHtml:"Each account sees only one wrong attempt, so no lock is triggered. In the log you see one address and many names."},{id:"q5",prompt:"An attacker reads along in a mailbox over IMAP. Which measure helps most against stolen passwords?",options:["A second factor at the login","Deleting old mails with POP3 every evening before you go home","A larger mailbox","Port 1143 instead of 143"],correct:0,explanation:"A stolen or guessed password alone is then worth nothing. Old protocols without support for a second factor should be switched off.",promptHtml:"An attacker reads along in a mailbox over IMAP. Which measure helps most against stolen passwords?",optionsHtml:["A second factor at the login","Deleting old mails with POP3 every evening before you go home","A larger mailbox","Port 1143 instead of 143"],explHtml:"A stolen or guessed password alone is then worth nothing. Old protocols without support for a second factor should be switched off."}],groups:[{title:"POP3, the old way",checks:["ports","stat","berth","gone"]},{title:"IMAP, the mailbox on the server",checks:["imap","folders","flag"]},{title:"Close what is open",checks:["secure","proof","only"]},{title:"Who was at the door?",checks:["guessed","tries"]}],walk:`<ol>
<li><code>nmap mail01</code></li>
<li><code>nc mail01 110</code>, <code>USER</code>, <code>PASS</code>, <code>STAT</code></li>
<li><code>RETR</code> with the number of Sam&#39;s mail, then <code>QUIT</code></li>
<li>Packet Viewer: <code>laptop.pcap</code>, filter <code>pop</code></li>
<li><code>openssl s_client -quiet -connect mail01:993</code>, then <code>a1 LOGIN ...</code></li>
<li><code>a2 LIST &quot;&quot; &quot;*&quot;</code></li>
<li><code>a3 SELECT INBOX</code>, <code>a4 STORE 2 +FLAGS (\\Flagged)</code>, <code>a5 LOGOUT</code></li>
<li>On mail01: change <code>10-auth.conf</code>, restart dovecot</li>
<li><code>nc mail01 143</code>, and try a login</li>
<li>On mail01: change <code>protocols</code> in <code>dovecot.conf</code>, restart dovecot</li>
<li><code>sudo grep 192.0.2.140 /var/log/mail.log</code></li>
<li>Read the brackets with <code>auth failed</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which protocols hand out mail, and on which ports</li>
<li>To read a mailbox by hand, with POP3 and with IMAP</li>
<li>Why POP3 can empty the inbox of all your devices</li>
<li>To refuse passwords without encryption, and to switch off old doors</li>
<li>To recognise password spraying in a log</li>
</ul>
<h2 id="s-four-doors-to-one-mailbox">Four doors to one mailbox</h2>
<p>SMTP (lab 6) brings a mail to the server. There it lies in a mailbox. To read it, a program uses one of two other protocols.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>POP3</th>
<th>IMAP</th>
</tr>
</thead>
<tbody><tr>
<td>Idea</td>
<td>fetch the post and take it home</td>
<td>read the post at the post office</td>
</tr>
<tr>
<td>Folders</td>
<td>only the inbox</td>
<td>as many as you like, on the server</td>
</tr>
<tr>
<td>Several devices</td>
<td>difficult</td>
<td>made for it</td>
</tr>
<tr>
<td>Works without a connection</td>
<td>yes, after fetching</td>
<td>only what the program has stored</td>
</tr>
<tr>
<td>Port, begins in plain text</td>
<td>110</td>
<td>143</td>
</tr>
<tr>
<td>Port, TLS from the start</td>
<td>995</td>
<td>993</td>
</tr>
</tbody></table></div>
<p>Port 110 and 143 can change to TLS, with the command <code>STLS</code> (POP3) or <code>STARTTLS</code> (IMAP). RFC 8314 recommends the ports with TLS from the start.</p>
<p>Large providers use IMAP, or their own protocols for browser and app. The server program in this lab is <strong>Dovecot</strong>, the most common one on Linux.</p>
<h2 id="s-pop3-by-hand">POP3 by hand</h2>
<pre><code>$ nc mail01 110
+OK Dovecot (Ubuntu) ready.
USER learner
+OK
PASS shellschool
+OK Logged in.
STAT
+OK 4 744
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>USER</code>, <code>PASS</code></td>
<td>log in</td>
</tr>
<tr>
<td><code>STAT</code></td>
<td>number of mails, and size in bytes</td>
</tr>
<tr>
<td><code>LIST</code></td>
<td>number and size of each mail</td>
</tr>
<tr>
<td><code>RETR 3</code></td>
<td>fetch mail 3</td>
</tr>
<tr>
<td><code>TOP 3 5</code></td>
<td>headers and the first 5 lines</td>
</tr>
<tr>
<td><code>DELE 3</code></td>
<td>mark mail 3 for deletion</td>
</tr>
<tr>
<td><code>RSET</code></td>
<td>take back all marks</td>
</tr>
<tr>
<td><code>QUIT</code></td>
<td>carry out the deletions, and end</td>
</tr>
</tbody></table></div>
<p><strong>The trap:</strong> many programs send <code>DELE</code> after every <code>RETR</code>. If a second device looks into the same mailbox, it finds nothing. So check the setting &quot;leave messages on the server&quot;, or use IMAP. The mails are not lost, they are on the device that fetched them.</p>
<h2 id="s-imap-by-hand">IMAP by hand</h2>
<p>IMAP begins each line with a <strong>tag</strong>. The server repeats it in its final answer. Lines with <code>*</code> are information in between.</p>
<pre><code>$ openssl s_client -quiet -connect mail01:993
* OK [CAPABILITY IMAP4rev1 ...] Dovecot (Ubuntu) ready.
a1 LOGIN learner shellschool
a1 OK [CAPABILITY ...] Logged in
a2 LIST &quot;&quot; &quot;*&quot;
a3 SELECT INBOX
* 4 EXISTS
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>LIST &quot;&quot; &quot;*&quot;</code></td>
<td>all folders</td>
</tr>
<tr>
<td><code>SELECT INBOX</code></td>
<td>open a folder</td>
</tr>
<tr>
<td><code>SEARCH UNSEEN</code></td>
<td>numbers of the unread mails</td>
</tr>
<tr>
<td><code>FETCH 2 BODY[]</code></td>
<td>the whole mail 2, and mark it as read</td>
</tr>
<tr>
<td><code>FETCH 2 BODY.PEEK[HEADER]</code></td>
<td>only the headers, without marking</td>
</tr>
<tr>
<td><code>STORE 2 +FLAGS (\\Flagged)</code></td>
<td>set a flag</td>
</tr>
<tr>
<td><code>LOGOUT</code></td>
<td>end</td>
</tr>
</tbody></table></div>
<p>The flags <code>\\Seen</code>, <code>\\Answered</code>, <code>\\Flagged</code> and <code>\\Deleted</code> live on the server. This is why a mail that you have read on the phone is not bold on the computer.</p>
<p><code>openssl s_client</code> opens a TLS connection by hand. <code>-quiet</code> hides the details of the certificate. For the plain port it would be <code>-connect mail01:143 -starttls imap</code>.</p>
<h2 id="s-no-password-without-tls">No password without TLS</h2>
<p>In plain text, everybody on the way can read the password and the mails. Dovecot has these settings:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File</th>
<th>Setting</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>conf.d/10-auth.conf</code></td>
<td><code>disable_plaintext_auth = yes</code></td>
<td>login only after TLS (default)</td>
</tr>
<tr>
<td><code>conf.d/10-ssl.conf</code></td>
<td><code>ssl = required</code></td>
<td>the same, and stricter</td>
</tr>
<tr>
<td><code>dovecot.conf</code></td>
<td><code>protocols = imap</code></td>
<td>only this protocol</td>
</tr>
<tr>
<td><code>conf.d/10-master.conf</code></td>
<td><code>port = 0</code> for <code>imap</code></td>
<td>closes 143</td>
</tr>
</tbody></table></div>
<p>(In Dovecot 2.4 the first setting has a new name: <code>auth_allow_cleartext</code>, with the opposite meaning.)</p>
<p>After a change: <code>sudo systemctl restart dovecot</code>. <code>doveconf -n</code> shows everything that differs from the defaults.</p>
<p>If somebody tries without TLS, the server refuses:</p>
<pre><code>* BAD [ALERT] Plaintext authentication not allowed without SSL/TLS, but your client did it anyway.
a1 NO [PRIVACYREQUIRED] Plaintext authentication disallowed on non-secure (SSL/TLS) connections.
</code></pre>
<p>But the password has already been sent. So the safest way is: port 143 and 110 closed, and only 993 open.</p>
<h2 id="s-reading-the-login-log">Reading the login log</h2>
<pre><code>dovecot: imap-login: Login: user=&lt;mary&gt;, method=PLAIN, rip=10.20.4.31, lip=10.20.4.25, TLS
dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=&lt;lily&gt;, ...
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>user</code></td>
<td>the name that was typed</td>
</tr>
<tr>
<td><code>rip</code>, <code>lip</code></td>
<td>remote and local address</td>
</tr>
<tr>
<td><code>TLS</code></td>
<td>the connection was encrypted. If it is missing, it was not</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Pattern</th>
<th>Name</th>
</tr>
</thead>
<tbody><tr>
<td>one user, very many passwords</td>
<td><strong>brute force</strong></td>
</tr>
<tr>
<td>many users, one or two passwords each</td>
<td><strong>password spraying</strong></td>
</tr>
<tr>
<td>many users, one password each that once was right elsewhere</td>
<td><strong>credential stuffing</strong>, from a stolen list</td>
</tr>
</tbody></table></div>
<p>What helps: long passwords that are used only once, a second factor, a limit per <strong>address</strong> (for example with fail2ban), and no old protocols that know nothing of a second factor. If a login has worked: change the password, end the open sessions, and look for new forwarding rules in the mailbox. Attackers like to leave one behind.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1939" target="_blank" rel="noopener noreferrer">RFC 1939: Post Office Protocol, Version 3</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9051" target="_blank" rel="noopener noreferrer">RFC 9051: IMAP4rev2</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8314" target="_blank" rel="noopener noreferrer">RFC 8314: Cleartext considered obsolete</a></li>
<li><a href="https://doc.dovecot.org/2.3/configuration_manual/dovecot_ssl_configuration/" target="_blank" rel="noopener noreferrer">Dovecot: SSL configuration</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"09-smb",title:"SMB: folders for the whole office",summary:"Shared folders are the heart of every office network, and the favourite target of ransomware. Look at a file server as a guest, find what should not be open, and make it a safe one.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["smb","cifs","samba","shares","guest access","smb signing","smb encryption","ransomware"],objectives:["List and use shares from Linux and from Windows","Tell share rights from file rights","Say what a stranger can read on the way","Switch off guests and SMB1","Demand signing and encryption"],standards:{mitre_attack:["T1021.002","T1135","T1039","T1557.001"],cwe:["CWE-732","CWE-306"],nist:["SP 800-123"],cis:["Control 3","Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","files01","pc2","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"Check our file server",body:"Mary: a harbour in the north could not work for nine days, because ransomware had encrypted all shared folders. Could that happen to us? Please look at files01 the way a stranger in our Wi-Fi would. Then close what is open. People still have to work with it.",icon:"report"},files:[{path:"/home/learner/hello.txt",owner:"learner",content:`I was here as a guest. Please close this door. IT
`}],net:{me:"pc1",title:"The office and its file server",about:"files01 offers folders with SMB. pc2 is a Windows computer.",lock:!0,ports:!0,captures:[{path:"/srv/captures/smb.pcap",on:"files01:eth0",at:"2026-11-18T08:20:00Z",run:["[pc3] smbclient //files01/plans -U paige%Blue-Heron-7 -c 'get crane-check.txt'"]},{path:"/srv/captures/smb-enc.pcap",on:"files01:eth0",at:"2026-11-18T08:25:00Z",run:["[pc3] smbclient --client-protection=encrypt //files01/plans -U paige%Blue-Heron-7 -c 'get crane-check.txt'"]}],devices:{pc1:{type:"pc",at:[90,60],ip:"10.20.4.21/24",info:"Your computer",hosts:{files01:"10.20.4.30"}},pc2:{type:"pc",os:"windows",user:"lily",smb:{user:"lily",pass:"Tern-Island-5"},at:[90,195],ip:"10.20.4.22/24",info:"The Windows computer of Lily",hosts:{files01:"10.20.4.30"}},pc3:{type:"pc",at:[90,330],ip:"10.20.4.23/24",info:"The computer of Paige",hosts:{files01:"10.20.4.30"}},sw1:{type:"switch",at:[260,195]},files01:{type:"server",at:[430,195],ip:"10.20.4.30/24",info:"The file server. Samba, on port 445",run:[{smbd:{users:{lily:"Tern-Island-5",paige:"Blue-Heron-7"}}}],linux:{users:{lily:{uid:1102,gecos:"Lily Bright",password:"Tern-Island-5",groups:["office"]},paige:{uid:1101,gecos:"Paige Riley",password:"Blue-Heron-7",groups:["office"]}},files:[{path:"/srv/plans",dir:!0,owner:"root",mode:"777"},{path:"/srv/plans/berths.txt",owner:"paige",mode:"644",content:`week;berth;ship
47;4;Ardent Tern
48;2;Kestrel
`},{path:"/srv/plans/crane-check.txt",owner:"paige",mode:"644",content:`Crane 2, next check on 4 December
The brake makes a noise
`},{path:"/srv/wages",dir:!0,owner:"root",mode:"755"},{path:"/srv/wages/2026-11.csv",owner:"root",mode:"600",content:`name;amount
Lily Bright;2840
Paige Riley;3010
`},{path:"/srv/archive",dir:!0,owner:"root",mode:"755"},{path:"/srv/archive/router-access.txt",owner:"root",mode:"644",content:`Access to the router, do not lose
user: netadmin
password: Lantern-2019
`},{path:"/etc/samba/smb.conf",owner:"root",age:1200,content:`[global]
   workgroup = HARBOURLINE
   server string = %h file server
   map to guest = bad user
   server min protocol = NT1

[plans]
   comment = Berth plans and checks
   path = /srv/plans
   guest ok = yes
   writable = yes

[wages]
   comment = Only for the office
   path = /srv/wages
   valid users = lily paige

[archive$]
   comment = Old papers of the IT
   path = /srv/archive
   browseable = no
   guest ok = yes
`}]}}},cables:["pc1 sw1","pc2 sw1","pc3 sw1","files01 sw1"]}},checks:[{id:"list",title:"Which folders does `files01` offer to somebody without a password? List them. **How many** of the type Disk do you see?",detail:"`smbclient -L files01 -N`",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Shares",id:"s-shares"},near:[{k:"ans",v:"3",html:"<code>IPC$</code> has the type IPC. It is a channel for questions to the server, not a folder."},{k:"prog",name:"smbclient"}],hints:["<code>smbclient -L files01</code> asks for the list. <code>-N</code> means: no password.","Count only the lines with <code>Disk</code>. <code>IPC$</code> is not a folder.","<code>plans</code> and <code>wages</code>: <strong>2</strong>"],learnHtml:"<strong>SMB</strong> (Server Message Block) is the protocol behind shared folders in offices. A folder that a server offers is called a <strong>share</strong>. On Linux, the program <strong>Samba</strong> speaks SMB. The list of shares is the first thing that a visitor asks for.",answer:{v:"2"},titleHtml:"Which folders does <code>files01</code> offer to somebody without a password? List them. <strong>How many</strong> of the type Disk do you see?",detailHtml:"<code>smbclient -L files01 -N</code>"},{id:"guest",title:"Open the share `plans` as a guest and fetch `berths.txt`",type:"simulated_state",condition:"has(/home/learner/berths.txt, /Ardent Tern/)",see:{t:"Shares",id:"s-shares"},near:[{k:"cmd",re:"^smbclient \\\\",fl:"",html:"On Linux, write normal slashes: <code>//files01/plans</code>"}],hints:["<code>smbclient //files01/plans -N</code> opens the share. The prompt looks like in <code>ftp</code>.","<code>ls</code>, then <code>get berths.txt</code>, then <code>exit</code>","In one line: <code>smbclient //files01/plans -N -c &#39;get berths.txt&#39;</code>"],learnHtml:"<code>Anonymous login successful</code> should ring a bell. Nobody has asked who you are. In a company, this means: every visitor, every infected device, everybody in the Wi-Fi.",answer:{cmds:["smbclient //files01/plans -N","ls","get berths.txt","exit"]},titleHtml:"Open the share <code>plans</code> as a guest and fetch <code>berths.txt</code>"},{id:"write",title:"Reading is one thing. Can a guest **write** there, too? Try to leave your file `hello.txt`",type:"simulated_state",condition:"exists(files01:/srv/plans/hello.txt) || fileLike(files01:/srv/plans/hello.txt, /guest/)",see:{t:"Shares",id:"s-shares"},near:[{k:"cmd",re:"^put ",fl:"",html:"<code>put</code> works only inside smbclient. First open the share: <code>smbclient //files01/plans -N</code>"}],hints:["The command is <code>put</code>, as in FTP.","<code>smbclient //files01/plans -N -c &#39;put hello.txt&#39;</code>","Open the share, type <code>put hello.txt</code>, then <code>exit</code>"],learnHtml:"Whoever can write can also overwrite. Ransomware does nothing else: it opens every file it can reach, writes it back encrypted, and leaves a letter. So the question &quot;who can write?&quot; is more important than &quot;who can read?&quot;.",answer:{cmds:["smbclient //files01/plans -N -c 'put hello.txt'"]},titleHtml:"Reading is one thing. Can a guest <strong>write</strong> there, too? Try to leave your file <code>hello.txt</code>"},{id:"hidden",title:"There is a third share. Its name ends with `$`, so lists do not show it. Read `/etc/samba/smb.conf` on `files01`. What is it called?",type:"answer_submitted",prompt:"Name",accept:["archive$","[archive$]","archive"],see:{t:"The configuration of Samba",id:"s-the-configuration-of-samba"},near:[{k:"ans",v:"ipc$",html:"That one always exists. Look for a folder of the IT."}],hints:["In the window files01: <code>cat /etc/samba/smb.conf</code>","Each share begins with its name in square brackets.","The third one is <strong>archive$</strong>"],learnHtml:"A <code>$</code> at the end, or <code>browseable = no</code>, takes a share out of the list. Many people believe that this is a lock. It is only a missing sign on the door, and attackers have lists of popular names.",answer:{v:"archive$"},titleHtml:"There is a third share. Its name ends with <code>$</code>, so lists do not show it. Read <code>/etc/samba/smb.conf</code> on <code>files01</code>. What is it called?"},{id:"found",title:"Hidden does not mean locked. Open it as a guest and read the file that lies there. For which **device** does it contain the password?",detail:"In the shell, a name with `$` needs single quotes",type:"answer_submitted",prompt:"One word",accept:["router","the router"],see:{t:"The configuration of Samba",id:"s-the-configuration-of-samba"},near:[{k:"ans",v:"netadmin",html:"That is the user name. For which device?"},{k:"ans",v:"Lantern-2019",html:"That is the password. For which device?"},{k:"cmd",re:"archive ",fl:"",html:"Did the <code>$</code> get lost? Put the name into single quotes: <code>&#39;//files01/archive$&#39;</code>"}],hints:["The <code>$</code> has a meaning in the shell. In single quotes it stays a normal character.","<code>smbclient &#39;//files01/archive$&#39; -N</code>, then <code>ls</code> and <code>more router-access.txt</code>","The file begins with <code>Access to the router</code>. So it is the <strong>router</strong>"],learnHtml:"Such files exist in almost every company: passwords in a text file, &quot;only for a short time&quot;, on a share that everybody can open. Whoever breaks in searches for exactly this first.",answer:{v:"router"},titleHtml:"Hidden does not mean locked. Open it as a guest and read the file that lies there. For which <strong>device</strong> does it contain the password?",detailHtml:"In the shell, a name with <code>$</code> needs single quotes"},{id:"windows",title:"The same server from Windows: on `pc2`, connect the share `plans` with the drive letter `P:`, and look into it with `dir P:`",type:"simulated_state",condition:"net-use && win-dir ~ /files01.plans/",see:{t:"Shares",id:"s-shares"},near:[{k:"if",cond:"net-use",html:"The drive exists. Now look into it: <code>dir P:</code>"}],hints:["In the window pc2: <code>net view \\\\files01</code> shows the list.","<code>net use P: \\\\files01\\plans</code>","Then <code>dir P:</code>"],learnHtml:"On Windows, a share is written with backslashes: <code>\\\\files01\\plans</code>. <code>net use</code> gives it a drive letter, and for the user it looks like a disk of his own. Programs, also evil ones, see it in the same way.",answer:{cmds:["[pc2] net use P: \\\\files01\\plans","[pc2] dir P:"]},titleHtml:"The same server from Windows: on <code>pc2</code>, connect the share <code>plans</code> with the drive letter <code>P:</code>, and look into it with <code>dir P:</code>"},{id:"rights",title:"Lily may open the share `wages`, and still she cannot read the file in it. Try it as `lily` (password `Tern-Island-5`) with `get 2026-11.csv`. Which **NT_STATUS** do you get?",type:"answer_submitted",prompt:"NT_STATUS_...",accept:["NT_STATUS_ACCESS_DENIED","ACCESS_DENIED"],see:{t:"Share rights and file rights",id:"s-share-rights-and-file-rights"},near:[{k:"ans",v:"NT_STATUS_LOGON_FAILURE",html:"That means a wrong name or password. Hers is <code>Tern-Island-5</code>."},{k:"ans",v:"NT_STATUS_OBJECT_NAME_NOT_FOUND",html:"The file has another name. <code>ls</code> shows it."}],hints:["<code>smbclient //files01/wages -U lily</code> asks for the password.","Then <code>ls</code> works, but <code>get 2026-11.csv</code> does not.","The answer is <strong>NT_STATUS_ACCESS_DENIED</strong>"],learnHtml:"A request has to pass two gates. First the <strong>share</strong>: <code>valid users</code> lets Lily in. Then the <strong>file system</strong>: the file belongs to root, mode 600. Both must say yes.",answer:{v:"NT_STATUS_ACCESS_DENIED"},titleHtml:"Lily may open the share <code>wages</code>, and still she cannot read the file in it. Try it as <code>lily</code> (password <code>Tern-Island-5</code>) with <code>get 2026-11.csv</code>. Which <strong>NT_STATUS</strong> do you get?"},{id:"wire",title:"What can a stranger on the way read? In `/srv/captures/smb.pcap`, Paige opens a file. Which one?",detail:"Packet Viewer, filter `smb2`",type:"answer_submitted",prompt:"File name",accept:["crane-check.txt"],see:{t:"What a stranger can read",id:"s-what-a-stranger-can-read"},near:[{k:"ans",v:"plans",html:"That is the share. Which file does she open in it?"},{k:"ans",v:"berths.txt",html:"That lies there, too. Look for <code>Create Request</code> in the recording."}],hints:["Open the file, filter <code>smb2</code>, and read the column Info.","Look for a <code>Create Request</code>. In SMB, opening a file is called create.","<code>Create Request File: crane-check.txt</code>. She opens <strong>crane-check.txt</strong>"],learnHtml:"In SMB2 and SMB3, passwords do not travel in plain text. But without encryption, everything else does: user, share, file names, and content. The second recording, <code>smb-enc.pcap</code>, shows the same action with encryption.",answer:{v:"crane-check.txt"},titleHtml:"What can a stranger on the way read? In <code>/srv/captures/smb.pcap</code>, Paige opens a file. Which one?",detailHtml:"Packet Viewer, filter <code>smb2</code>"},{id:"noguest",title:"Now close the doors. In `/etc/samba/smb.conf`: no guests any more, neither in `plans` nor in `archive$`. Then restart `smbd`",detail:"Check with `testparm -s` before",type:"simulated_state",condition:"sharing(files01, plans, guest ok, no) && sharing(files01, archive$, guest ok, no) && active(files01, smbd)",see:{t:"The configuration of Samba",id:"s-the-configuration-of-samba"},near:[{k:"if",cond:"!fileLike(files01:/etc/samba/smb.conf, /guest ok\\s*=\\s*yes/i)",html:"The file is right. Now restart the service: <code>sudo systemctl restart smbd</code>"}],hints:["<code>sudo nano /etc/samba/smb.conf</code>. Change <code>guest ok = yes</code> to <code>no</code>, twice.","<code>testparm -s</code> checks the file. Then <code>sudo systemctl restart smbd</code>","<code>sudo sed -i &#39;s/guest ok = yes/guest ok = no/&#39; /etc/samba/smb.conf</code>, then restart"],learnHtml:"Two things make a guest: <code>guest ok = yes</code> at the share, and <code>map to guest = bad user</code>, which turns every unknown name into a guest. Remove the first one everywhere. Then nobody gets in without an account.",answer:{cmds:["[files01] sudo sed -i 's/guest ok = yes/guest ok = no/' /etc/samba/smb.conf","[files01] testparm -s","[files01] sudo systemctl restart smbd"]},titleHtml:"Now close the doors. In <code>/etc/samba/smb.conf</code>: no guests any more, neither in <code>plans</code> nor in <code>archive$</code>. Then restart <code>smbd</code>",detailHtml:"Check with <code>testparm -s</code> before"},{id:"owner",title:"The papers in `archive$` are only for you: add `valid users = learner` there, and restart",type:"simulated_state",condition:"sharing(files01, archive$, valid users, learner) && active(files01, smbd)",see:{t:"The configuration of Samba",id:"s-the-configuration-of-samba"},near:[{k:"if",cond:"sharing(files01, plans, valid users, learner)",html:"The line stands at <code>plans</code>. Now nobody else can work there. It belongs below <code>[archive$]</code>."},{k:"if",cond:"fileLike(files01:/etc/samba/smb.conf, /archive\\$\\][^\\[]*valid users\\s*=\\s*learner/)",html:"The file is right. Restart smbd."}],hints:["Put the line below <code>[archive$]</code>.","<code>valid users = learner</code>, then restart smbd","<code>sudo sed -i &#39;/^\\[archive\\$\\]/a\\   valid users = learner&#39; /etc/samba/smb.conf</code>, then <code>sudo systemctl restart smbd</code>"],learnHtml:"No guests means: everybody with an account. For the papers of the IT this is still too many. <code>valid users</code> is a list of names. A group is written with an <code>@</code> in front: <code>@office</code>.",answer:{cmds:["[files01] sudo sed -i '/^\\[archive\\$\\]/a\\   valid users = learner' /etc/samba/smb.conf","[files01] sudo systemctl restart smbd"]},titleHtml:"The papers in <code>archive$</code> are only for you: add <code>valid users = learner</code> there, and restart"},{id:"modern",title:"The server still accepts the protocol from the 1980s. Set `server min protocol` to `SMB3`, and demand encryption with `server smb encrypt = required`",type:"simulated_state",condition:'progLike(files01:smbd, /"min":(768|770|785)/) && progLike(files01:smbd, /"enc":true/) && active(files01, smbd)',see:{t:"Old and new versions",id:"s-old-and-new-versions"},near:[{k:"if",cond:"fileLike(files01:/etc/samba/smb.conf, /server min protocol\\s*=\\s*SMB3/i) && fileLike(files01:/etc/samba/smb.conf, /smb encrypt\\s*=\\s*required/i)",html:"The file is right. Restart smbd. Both lines must stand in the part <code>[global]</code>."},{k:"if",cond:'progLike(files01:smbd, /"enc":true/)',html:"Encryption is on. The old version is still allowed: <code>server min protocol</code>"}],hints:["In <code>[global]</code>: <code>server min protocol = SMB3</code>, and a new line <code>server smb encrypt = required</code>","Then <code>testparm -s</code> and restart.","<code>sudo sed -i &#39;s/server min protocol = NT1/server min protocol = SMB3\\n   server smb encrypt = required/&#39; /etc/samba/smb.conf</code>, then <code>sudo systemctl restart smbd</code>"],learnHtml:"SMB1 is from the 1980s, and the malware WannaCry went through a hole in it in 2017. SMB3 can encrypt. Both settings belong into the part <code>[global]</code>. Old scanners and copiers sometimes know only SMB1. Give them another way, such as SFTP or mail.",answer:{cmds:["[files01] sudo sed -i 's/server min protocol = NT1/server min protocol = SMB3\\n   server smb encrypt = required/' /etc/samba/smb.conf","[files01] sudo systemctl restart smbd"]},titleHtml:"The server still accepts the protocol from the 1980s. Set <code>server min protocol</code> to <code>SMB3</code>, and demand encryption with <code>server smb encrypt = required</code>"},{id:"proof",title:"Try all of it: as a guest you get no list any more, and with your own account you can still read `berths.txt`",detail:"User `learner`, password `shellschool`",type:"simulated_state",after:"modern",condition:'smb-denied ~ /^files01/ && smb == "files01/plans learner"',see:{t:"Old and new versions",id:"s-old-and-new-versions"},near:[{k:"if",cond:"smb-denied",html:"The guest is refused. Now your own account: <code>smbclient //files01/plans -U learner</code>"},{k:"if",cond:'smb == "files01/plans learner"',html:"You get in. Now the other test, as a guest: <code>smbclient -L files01 -N</code>"}],hints:["First the guest: <code>smbclient -L files01 -N</code>","Then you: <code>smbclient //files01/plans -U learner</code>","<code>smbclient //files01/plans -U learner%shellschool -c &#39;get berths.txt&#39;</code>"],learnHtml:"Always test both: what must fail, and what must work. A server that nobody can use is safe, too, but it helps nobody.",answer:{cmds:["smbclient -L files01 -N","smbclient //files01/plans -U learner%shellschool -c 'get berths.txt'"]},titleHtml:"Try all of it: as a guest you get no list any more, and with your own account you can still read <code>berths.txt</code>",detailHtml:"User <code>learner</code>, password <code>shellschool</code>"}],flags:[],quiz:[{id:"q1",prompt:"A share is called `backup$`. What does the `$` do?",options:["It makes the share read-only for all people outside the IT","It encrypts the files on the disk","It hides the share in lists, nothing else","It asks for an administrator password"],correct:2,explanation:"Whoever knows or guesses the name can open it. Protection comes from users and rights, never from hiding.",promptHtml:"A share is called <code>backup$</code>. What does the <code>$</code> do?",optionsHtml:["It makes the share read-only for all people outside the IT","It encrypts the files on the disk","It hides the share in lists, nothing else","It asks for an administrator password"],explHtml:"Whoever knows or guesses the name can open it. Protection comes from users and rights, never from hiding."},{id:"q2",prompt:"The share allows writing, but the file belongs to root and has the mode 644. Can Lily change it?",options:["Only from her own computer, and only during the day","No, both the share and the file must allow it","Yes, the share decides","Yes, if she uses Windows"],correct:1,explanation:"Two gates stand one behind the other: the rules of the share and the rights in the file system. The stricter one wins.",promptHtml:"The share allows writing, but the file belongs to root and has the mode 644. Can Lily change it?",optionsHtml:["Only from her own computer, and only during the day","No, both the share and the file must allow it","Yes, the share decides","Yes, if she uses Windows"],explHtml:"Two gates stand one behind the other: the rules of the share and the rights in the file system. The stricter one wins."},{id:"q3",prompt:"Why must SMB1 be switched off?",options:["It is old, unsafe, and was the way in for WannaCry","It is slower than SMB3 on fast networks","It needs a licence for each computer in the office","It works only with cables"],correct:0,explanation:"In May 2017, WannaCry spread by itself from computer to computer through a hole in SMB1. SMB1 also knows neither encryption nor protection against changes of the version.",promptHtml:"Why must SMB1 be switched off?",optionsHtml:["It is old, unsafe, and was the way in for WannaCry","It is slower than SMB3 on fast networks","It needs a licence for each computer in the office","It works only with cables"],explHtml:"In May 2017, WannaCry spread by itself from computer to computer through a hole in SMB1. SMB1 also knows neither encryption nor protection against changes of the version."},{id:"q4",prompt:"What does SMB signing protect against?",options:["Against weak passwords of the users","Against full disks","Against reading along","Against somebody changing or passing on the messages of others"],correct:3,explanation:"Each packet gets a checksum with a key that only the two sides know. This stops relay attacks. Encryption (SMB3) also hides the content.",promptHtml:"What does SMB signing protect against?",optionsHtml:["Against weak passwords of the users","Against full disks","Against reading along","Against somebody changing or passing on the messages of others"],explHtml:"Each packet gets a checksum with a key that only the two sides know. This stops relay attacks. Encryption (SMB3) also hides the content."},{id:"q5",prompt:"Ransomware on one office computer has encrypted all shared folders. Which measure limits the damage most?",options:["A drive letter that nobody expects, together with a share that is hidden from lists","A longer name for the file server, so that the program cannot guess it","Write access only where people need it, and backups that no share can reach","Hidden shares"],correct:2,explanation:"The program works with the rights of the user. What he cannot write, it cannot encrypt. The backup must be out of its reach.",promptHtml:"Ransomware on one office computer has encrypted all shared folders. Which measure limits the damage most?",optionsHtml:["A drive letter that nobody expects, together with a share that is hidden from lists","A longer name for the file server, so that the program cannot guess it","Write access only where people need it, and backups that no share can reach","Hidden shares"],explHtml:"The program works with the rights of the user. What he cannot write, it cannot encrypt. The backup must be out of its reach."}],groups:[{title:"With the eyes of a stranger",checks:["list","guest","write","hidden","found"]},{title:"Two gates",checks:["windows","rights","wire"]},{title:"Closing the doors",checks:["noguest","owner","modern","proof"]}],walk:`<ol>
<li><code>smbclient -L files01 -N</code></li>
<li><code>smbclient //files01/plans -N</code>, then <code>get berths.txt</code></li>
<li>The same with <code>put hello.txt</code></li>
<li>On files01: <code>cat /etc/samba/smb.conf</code></li>
<li><code>smbclient &#39;//files01/archive$&#39; -N</code>, then <code>ls</code> and <code>more</code></li>
<li>On pc2: <code>net use P: \\\\files01\\plans</code>, <code>dir P:</code></li>
<li><code>smbclient //files01/wages -U lily</code>, then <code>get 2026-11.csv</code></li>
<li>Packet Viewer: <code>smb.pcap</code>, filter <code>smb2</code></li>
<li><code>guest ok = no</code> in two shares, <code>testparm -s</code>, restart smbd</li>
<li><code>valid users</code> for <code>archive$</code>, restart smbd</li>
<li>Two settings in <code>[global]</code>, restart smbd</li>
<li>Once as a guest, once with your account</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a share is, and how to open it from Linux and from Windows</li>
<li>Why there are two gates: the rights of the share and the rights of the file</li>
<li>What a stranger on the way can read</li>
<li>To close a Samba server for guests and for old versions</li>
<li>Why ransomware loves shared folders, and what limits the damage</li>
</ul>
<h2 id="s-shares">Shares</h2>
<p><strong>SMB</strong> (Server Message Block) began at IBM in 1983, and Microsoft made it the language of all Windows networks. Old texts call it CIFS. It uses TCP port <strong>445</strong>. A folder that a server offers is a <strong>share</strong>. SMB also carries printers and remote control of Windows computers.</p>
<p>On Linux, <strong>Samba</strong> does the work: <code>smbd</code> is the server, <code>smbclient</code> the client.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Task</th>
<th>Linux</th>
<th>Windows</th>
</tr>
</thead>
<tbody><tr>
<td>list shares</td>
<td><code>smbclient -L files01 -U lily</code></td>
<td><code>net view \\\\files01</code></td>
</tr>
<tr>
<td>open a share</td>
<td><code>smbclient //files01/plans -U lily</code></td>
<td><code>\\\\files01\\plans</code> in the Explorer</td>
</tr>
<tr>
<td>connect it for longer</td>
<td><code>mount -t cifs //files01/plans /mnt</code></td>
<td><code>net use P: \\\\files01\\plans</code></td>
</tr>
<tr>
<td>end it</td>
<td><code>exit</code>, <code>umount</code></td>
<td><code>net use P: /delete</code></td>
</tr>
</tbody></table></div>
<p>Inside <code>smbclient</code> you know the commands from FTP: <code>ls</code>, <code>cd</code>, <code>get</code>, <code>put</code>, <code>more</code>, <code>exit</code>. <code>-N</code> means no password, <code>-c &#39;get a.txt&#39;</code> carries out a command and ends.</p>
<p>Useful error messages:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>NT_STATUS_LOGON_FAILURE</code></td>
<td>wrong name or password</td>
</tr>
<tr>
<td><code>NT_STATUS_ACCESS_DENIED</code></td>
<td>you are known, but you may not</td>
</tr>
<tr>
<td><code>NT_STATUS_BAD_NETWORK_NAME</code></td>
<td>there is no such share</td>
</tr>
<tr>
<td><code>NT_STATUS_OBJECT_NAME_NOT_FOUND</code></td>
<td>there is no such file</td>
</tr>
</tbody></table></div>
<h2 id="s-the-configuration-of-samba">The configuration of Samba</h2>
<p><code>/etc/samba/smb.conf</code> has a part <code>[global]</code>, and one part for each share:</p>
<pre><code>[global]
   workgroup = HARBOURLINE
   map to guest = bad user
   server min protocol = SMB3

[plans]
   comment = Berth plans and checks
   path = /srv/plans
   guest ok = no
   writable = yes
   valid users = @office
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>guest ok = yes</code></td>
<td>nobody has to log in here</td>
</tr>
<tr>
<td><code>map to guest = bad user</code></td>
<td>unknown names become guests</td>
</tr>
<tr>
<td><code>read only = no</code>, <code>writable = yes</code></td>
<td>the same: writing is allowed</td>
</tr>
<tr>
<td><code>valid users = lily @office</code></td>
<td>only these users and groups</td>
</tr>
<tr>
<td><code>browseable = no</code>, or a name with <code>$</code></td>
<td>not in the list, but <strong>not locked</strong></td>
</tr>
<tr>
<td><code>hosts allow = 10.20.4.0/24</code></td>
<td>only these addresses</td>
</tr>
</tbody></table></div>
<p><code>testparm -s</code> checks the file. <code>sudo systemctl restart smbd</code> makes it valid. <code>sudo smbstatus</code> shows who is connected. Samba has its own list of passwords: <code>sudo smbpasswd -a lily</code>.</p>
<p>A hidden share is a door without a sign. Names such as <code>admin$</code>, <code>backup$</code> or <code>archive$</code> are tried by every attacker. On Windows, <code>C$</code> and <code>ADMIN$</code> exist by themselves, for administrators.</p>
<h2 id="s-share-rights-and-file-rights">Share rights and file rights</h2>
<p>A request passes two gates:</p>
<ol>
<li><strong>The share</strong>: may this user open it, and may he write there?</li>
<li><strong>The file system</strong>: may this user read or write this file?</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Share says</th>
<th>File says</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>read and write</td>
<td>read</td>
<td>read</td>
</tr>
<tr>
<td>read only</td>
<td>read and write</td>
<td>read</td>
</tr>
<tr>
<td>not in <code>valid users</code></td>
<td>everything</td>
<td>nothing</td>
</tr>
</tbody></table></div>
<p>The stricter gate wins. On Windows it is the same with share permissions and NTFS permissions. So most administrators keep the share simple and set the details at the files.</p>
<h2 id="s-what-a-stranger-can-read">What a stranger can read</h2>
<p>SMB2 and SMB3 never send the password. The client proves with a calculation that it knows it (NTLM or Kerberos). But without encryption, everything else is readable: user names, shares, file names, content.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Protection</th>
<th>Helps against</th>
<th>Setting in Samba</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Signing</strong></td>
<td>changing messages, and relay attacks</td>
<td><code>server signing = mandatory</code></td>
</tr>
<tr>
<td><strong>Encryption</strong> (SMB3)</td>
<td>reading along, and changing</td>
<td><code>server smb encrypt = required</code></td>
</tr>
</tbody></table></div>
<p>In a <strong>relay attack</strong>, somebody in the middle does not crack the password. He passes the calculation of one computer on to another server, and is logged in there. Signing makes this impossible. Windows 11 demands signing by default since version 24H2.</p>
<h2 id="s-old-and-new-versions">Old and new versions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Version</th>
<th>Came with</th>
<th>Judgement</th>
</tr>
</thead>
<tbody><tr>
<td>SMB1 (<code>NT1</code>)</td>
<td>1980s to Windows XP</td>
<td>switch it off</td>
</tr>
<tr>
<td>SMB2</td>
<td>Windows Vista, 2006</td>
<td>only if a device knows nothing newer</td>
</tr>
<tr>
<td>SMB3</td>
<td>Windows 8, 2012</td>
<td>good, with encryption</td>
</tr>
<tr>
<td>SMB 3.1.1</td>
<td>Windows 10, 2015</td>
<td>best: also protects the choice of the version</td>
</tr>
</tbody></table></div>
<p>In May 2017, the malware <strong>WannaCry</strong> went around the world in one day. It used a hole in SMB1 and jumped from computer to computer without any click. Hospitals in Great Britain had to send patients away. The update had been ready for two months.</p>
<p>Port 445 never belongs on the internet. Block it at the router, in both directions.</p>
<h2 id="s-ransomware-and-shares">Ransomware and shares</h2>
<p>A program that runs on Lily&#39;s computer has Lily&#39;s rights. It sees drive P: and can encrypt every file that she may write. It needs no hole for that. What helps:</p>
<ul>
<li>Write access only where it is needed. Many folders only have to be read.</li>
<li>No guests, and no share &quot;for everybody&quot;.</li>
<li>Backups that cannot be reached through a share, and that you have restored once as a test.</li>
<li>Snapshots on the server, which clients cannot delete.</li>
<li>An alarm when one user changes thousands of files in a few minutes.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.samba.org/samba/docs/current/man-html/smb.conf.5.html" target="_blank" rel="noopener noreferrer">smb.conf(5), Samba</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-security" target="_blank" rel="noopener noreferrer">Microsoft: SMB security enhancements</a></li>
<li><a href="https://techcommunity.microsoft.com/blog/filecab/stop-using-smb1/425858" target="_blank" rel="noopener noreferrer">Microsoft: Stop using SMB1</a></li>
<li><a href="https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/" target="_blank" rel="noopener noreferrer">NAO: Investigation of WannaCry and the NHS</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"10-nfs",title:"NFS: the server believes your number",summary:"Linux servers share folders with NFS, and the classic version trusts what the client says about its users. Mount a folder, become somebody else, find one wrong space, and repair the exports.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["nfs","exports","uid","root_squash","mount","kerberos","file sharing"],objectives:["Mount an NFS folder and unmount it","Explain how AUTH_SYS trusts user numbers","Read /etc/exports including the space trap","Limit exports by address and rights","Say when Kerberos is needed"],standards:{mitre_attack:["T1135","T1039"],cwe:["CWE-290","CWE-732"],nist:["SP 800-123"],cis:["Control 3","Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","nas01","yard1","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"A folder that everybody can read",body:"Martin: nas01 gives its folders to our Linux computers with NFS. Tyler told me at lunch that he can read the contracts of Mary from the computer in the yard. That cannot be, I have allowed them only for her computer! Please find out what is wrong.",icon:"report"},world:{admin:!0},net:{me:"pc1",title:"Linux computers and their storage",about:"nas01 exports folders. yard1 stands outside in the yard, where many people pass by.",lock:!0,ports:!0,captures:[{path:"/srv/captures/nfs.pcap",on:"nas01:eth0",at:"2026-11-18T08:40:00Z",run:["[mary1] mount -o read=ferry-2027.txt,uid=1201 nas01:/srv/contracts /mnt"]}],devices:{pc1:{type:"pc",at:[90,60],ip:"10.20.4.21/24",info:"Your computer",hosts:{nas01:"10.20.4.35",yard1:"10.20.4.41"}},mary1:{type:"pc",at:[90,195],ip:"10.20.4.23/24",info:"The computer of Mary",hosts:{nas01:"10.20.4.35"}},yard1:{type:"server",at:[90,330],ip:"10.20.4.41/24",info:"The computer in the yard",hosts:{nas01:"10.20.4.35"},services:{ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"]}},sw1:{type:"switch",at:[260,195]},nas01:{type:"server",at:[430,195],ip:"10.20.4.35/24",info:"The storage server. NFS on port 2049",hosts:{mary1:"10.20.4.23",pc1:"10.20.4.21",yard1:"10.20.4.41"},run:["nfsd"],linux:{users:{mary:{uid:1201,gecos:"Mary Oakley",password:"shellschool",groups:[]},tyler:{uid:1100,gecos:"Tyler",password:"shellschool",groups:[]}},files:[{path:"/srv/plans",dir:!0,owner:"root",mode:"755"},{path:"/srv/plans/pier4.txt",owner:"learner",mode:"644",content:`Pier 4, depth 11.5 m, two cranes
Closed for repairs from 1 to 5 December
`},{path:"/srv/contracts",dir:!0,owner:"mary",mode:"700"},{path:"/srv/contracts/ferry-2027.txt",owner:"mary",mode:"600",content:`Contract with the ferry company, 2027
Price per landing: 412
Secret until 1 December
`},{path:"/srv/tools",dir:!0,owner:"root",mode:"777"},{path:"/srv/tools/backup.sh",owner:"root",mode:"755",content:`#!/bin/bash
# runs every night as root on nas01
tar -czf /var/backups/plans.tar.gz /srv/plans
`},{path:"/etc/exports",owner:"root",age:400,content:`# /etc/exports: which folder may be used by whom
/srv/plans      10.20.4.0/24(ro,sync,no_subtree_check)
/srv/contracts  10.20.4.23 (rw,sync,no_subtree_check)
/srv/tools      10.20.4.0/24(rw,sync,no_subtree_check,no_root_squash)
`}]}}},cables:["pc1 sw1","mary1 sw1","yard1 sw1","nas01 sw1"]}},checks:[{id:"list",title:"Which folders does `nas01` offer over the network? Ask it with `showmount -e nas01`. **How many** are there?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Exports and mounts",id:"s-exports-and-mounts"},near:[{k:"prog",name:"showmount"}],hints:["<code>showmount -e nas01</code>","Every line that begins with a slash is one folder.","<code>/srv/plans</code>, <code>/srv/contracts</code>, <code>/srv/tools</code>: <strong>3</strong>"],learnHtml:"<strong>NFS</strong> (Network File System) was made by Sun in 1984, so that many Unix computers could use one disk. The folders that a server offers are called <strong>exports</strong>. Behind each folder stands who may use it.",answer:{v:"3"},titleHtml:"Which folders does <code>nas01</code> offer over the network? Ask it with <code>showmount -e nas01</code>. <strong>How many</strong> are there?"},{id:"mount",title:"Hang the folder `/srv/plans` of `nas01` into your own computer, at `/mnt`",detail:"This needs sudo. The password is `shellschool`",type:"simulated_state",condition:"nfs(pc1, /mnt)",see:{t:"Exports and mounts",id:"s-exports-and-mounts"},near:[{k:"cmd",re:"^mount nas01",fl:"",html:"Only root may mount. Put <code>sudo</code> in front."},{k:"cmd",re:"mount nas01\\/|mount nas01 ",fl:"",html:"Between the server and the folder stands a colon: <code>nas01:/srv/plans</code>"}],hints:["<code>mount</code> needs two things: what, and where. The server and the folder are joined by a colon.","<code>nas01:/srv/plans</code> is what, <code>/mnt</code> is where.","<code>sudo mount nas01:/srv/plans /mnt</code>"],learnHtml:"SMB opens a session for a user. NFS <strong>mounts</strong> a folder into the tree of files, for the whole computer. After that, all programs can use it, without knowing that it is far away.",answer:{cmds:["sudo mount nas01:/srv/plans /mnt"]},titleHtml:"Hang the folder <code>/srv/plans</code> of <code>nas01</code> into your own computer, at <code>/mnt</code>",detailHtml:"This needs sudo. The password is <code>shellschool</code>"},{id:"depth",title:"Now it looks like a folder of your own. How **deep** is the water at pier 4, in metres?",type:"answer_submitted",prompt:"Number",accept:["11.5","11.5 m","11,5"],see:{t:"Exports and mounts",id:"s-exports-and-mounts"},near:[{k:"ans",v:"4",html:"That is the number of the pier. How deep is the water there?"}],hints:["<code>ls /mnt</code>","<code>cat /mnt/pier4.txt</code>","<code>Pier 4, depth 11.5 m</code>: <strong>11.5</strong>"],learnHtml:"<code>ls</code>, <code>cat</code>, <code>grep</code>: everything works as usual. Behind each access there are packets, and if the server stops, programs wait for it, often without any message.",answer:{v:"11.5"},titleHtml:"Now it looks like a folder of your own. How <strong>deep</strong> is the water at pier 4, in metres?"},{id:"leave",title:"Take the folder off again",type:"simulated_state",after:"mount",condition:"nonfs(pc1, /mnt) && nfs-umount",see:{t:"Exports and mounts",id:"s-exports-and-mounts"},near:[{k:"cmd",re:"unmount",fl:"",html:"The command has no first n: <code>umount</code>"}],hints:["<code>sudo umount /mnt</code>","Does it say busy? Then leave the folder with <code>cd</code>.","<code>cd</code>, then <code>sudo umount /mnt</code>"],learnHtml:"The opposite of <code>mount</code> is <code>umount</code>, without the first n. It works only if nobody uses the folder any more. If your shell stands in it, you hear <code>device is busy</code>.",answer:{cmds:["cd","sudo umount /mnt"]},titleHtml:"Take the folder off again"},{id:"claim",title:"Now Tyler's claim. In the window `yard1`, try to mount `/srv/contracts` at `/mnt`. Only Mary's computer should be able to",type:"simulated_state",condition:'nfs(yard1, /mnt) && nfs-mount == "nas01:/srv/contracts"',see:{t:"The space in the exports",id:"s-the-space-in-the-exports"},near:[{k:"if",cond:"noexport(nas01, /srv/contracts, 10.20.4.41)",html:"Somebody has repaired the exports already. Reset the lab if you want to see the mistake."},{k:"if",cond:"nfs(pc1, /mnt)",html:"That was your own computer. Do it in the window <code>yard1</code>."}],hints:["In the window yard1, the same command as before, with the other folder.","<code>sudo mount nas01:/srv/contracts /mnt</code>","It is accepted without an error. So Tyler is right."],learnHtml:"The computer in the yard stands in a small house, and many people have the key. Martin has allowed the contracts only for 10.20.4.23, he says. Try it, he has asked you to.",answer:{cmds:["[yard1] sudo mount nas01:/srv/contracts /mnt"]},titleHtml:"Now Tyler&#39;s claim. In the window <code>yard1</code>, try to mount <code>/srv/contracts</code> at <code>/mnt</code>. Only Mary&#39;s computer should be able to"},{id:"owner",title:"It works! But the folder belongs to somebody. What does `ls -ld /mnt` on `yard1` show as the **owner**?",type:"answer_submitted",prompt:"Third column",accept:["1201"],see:{t:"The server believes a number",id:"s-the-server-believes-a-number"},near:[{k:"ans",v:"mary",html:"That is right on nas01. What does yard1 show?"},{k:"ans",v:"root",html:"Is the folder still mounted? <code>mount | grep nfs</code>"}],hints:["In the window yard1: <code>ls -ld /mnt</code>","The third column is the owner.","<code>drwx------ 2 1201 1201</code>: the owner is <strong>1201</strong>"],learnHtml:"The folder is there, but <code>ls /mnt</code> says Permission denied, even with sudo. It belongs to Mary, mode 700. On the network, owners are only <strong>numbers</strong> (UID). yard1 knows no user with this number, and so it shows the number itself.",answer:{v:"1201"},titleHtml:"It works! But the folder belongs to somebody. What does <code>ls -ld /mnt</code> on <code>yard1</code> show as the <strong>owner</strong>?"},{id:"become",title:"The server believes this number. Create a user with the number 1201 on `yard1`, and read `ferry-2027.txt` as this user. What is the **price** per landing?",detail:"`sudo useradd -u 1201 test1201`, then `sudo -u test1201 ...`",type:"answer_submitted",prompt:"Number",accept:["412"],see:{t:"The server believes a number",id:"s-the-server-believes-a-number"},near:[{k:"ans",v:"2027",html:"That is the year. What does one landing cost?"},{k:"if",cond:"user-added",html:"The user exists. Now read the file as this user: <code>sudo -u test1201 cat /mnt/ferry-2027.txt</code>"}],hints:["Create a user with this number: <code>sudo useradd -u 1201 test1201</code>","Do something as this user: <code>sudo -u test1201 cat /mnt/ferry-2027.txt</code>","The text says <code>Price per landing:</code> <strong>412</strong>"],learnHtml:"The classic NFS has no password. The client says: &quot;user 1201 wants to read this&quot;, and the server believes it. But on yard1, root decides who has the number 1201. This is no hole in the program. It is how <code>sec=sys</code> was meant, for computers that trust each other.",answer:{v:"412"},titleHtml:"The server believes this number. Create a user with the number 1201 on <code>yard1</code>, and read <code>ferry-2027.txt</code> as this user. What is the <strong>price</strong> per landing?",detailHtml:"<code>sudo useradd -u 1201 test1201</code>, then <code>sudo -u test1201 ...</code>"},{id:"wire",title:"How does the client tell the server who asks? In `/srv/captures/nfs.pcap`, click the call `READ` and open Remote Procedure Call, then Credentials. Which **UID** does the computer of Mary claim?",type:"answer_submitted",prompt:"Number",accept:["1201"],see:{t:"The server believes a number",id:"s-the-server-believes-a-number"},near:[{k:"ans",v:"0",html:"That is the call of root at the mounting. Take the call <code>READ</code>."}],hints:["Open the file, filter <code>nfs</code>, click the line <code>V4 Call ... READ</code>.","In the middle pane: Remote Procedure Call, then Credentials.","The line is <code>UID: 1201</code>, so the answer is <strong>1201</strong>"],learnHtml:"NFS talks through <strong>RPC</strong>, calls to functions on another computer. Each call has a part &quot;Credentials&quot;. With the flavour <code>AUTH_UNIX</code> it contains the name of the computer and some numbers, and no proof at all. The content of the file is readable, too.",answer:{v:"1201"},titleHtml:"How does the client tell the server who asks? In <code>/srv/captures/nfs.pcap</code>, click the call <code>READ</code> and open Remote Procedure Call, then Credentials. Which <strong>UID</strong> does the computer of Mary claim?"},{id:"world",title:"Why was yard1 allowed to do this? On `nas01`, `sudo exportfs -v` shows what is really in force. `/srv/contracts` appears **twice**. For whom is the line with `rw`?",type:"answer_submitted",prompt:"What stands before the bracket",accept:["<world>","world","*","everybody"],see:{t:"The space in the exports",id:"s-the-space-in-the-exports"},near:[{k:"ans",v:"10.20.4.23",html:"Her computer has only <code>ro</code>, the default. Who has got the <code>rw</code> that was meant for her?"}],hints:["In the window nas01: <code>sudo exportfs -v</code>","Compare the two lines with <code>/srv/contracts</code>. One says <code>ro</code>, the other <code>rw</code>.","The line with rw begins with <strong><world></strong>, and that means everybody"],learnHtml:"<code>/etc/exports</code> is what somebody <strong>wanted</strong>. <code>exportfs -v</code> shows what the server has <strong>understood</strong>. If the two differ, there is a mistake in the file.",answer:{v:"<world>"},titleHtml:"Why was yard1 allowed to do this? On <code>nas01</code>, <code>sudo exportfs -v</code> shows what is really in force. <code>/srv/contracts</code> appears <strong>twice</strong>. For whom is the line with <code>rw</code>?"},{id:"space",title:"Repair `/etc/exports` on `nas01`: only `10.20.4.23` may use the contracts, with `rw`. Then run `sudo exportfs -ra`",type:"simulated_state",condition:"exported(nas01, /srv/contracts, 10.20.4.23, rw) && noexport(nas01, /srv/contracts, 10.20.4.41)",see:{t:"The space in the exports",id:"s-the-space-in-the-exports"},near:[{k:"if",cond:"fileLike(nas01:/etc/exports, /10\\.20\\.4\\.23\\(rw/)",html:"The file is right. Now the server has to read it: <code>sudo exportfs -ra</code>"},{k:"if",cond:"noexport(nas01, /srv/contracts, 10.20.4.23)",html:"Now not even Mary gets in. Her address is 10.20.4.23, with <code>(rw,sync,no_subtree_check)</code> directly behind it."}],hints:["<code>sudo nano /etc/exports</code>, and remove the space in front of the bracket.","Then <code>sudo exportfs -ra</code>, and look again with <code>sudo exportfs -v</code>.","<code>sudo sed -i &#39;s/10.20.4.23 (/10.20.4.23(/&#39; /etc/exports</code>, then <code>sudo exportfs -ra</code>"],learnHtml:"Between <code>10.20.4.23</code> and <code>(rw,...)</code> stands a <strong>space</strong>. So the server reads two entries: Mary&#39;s computer with default rights, and a bracket without an address, for the whole world. One invisible character has turned the rule upside down.",answer:{cmds:["[nas01] sudo sed -i 's/10.20.4.23 (/10.20.4.23(/' /etc/exports","[nas01] sudo exportfs -ra","[nas01] sudo exportfs -v"]},titleHtml:"Repair <code>/etc/exports</code> on <code>nas01</code>: only <code>10.20.4.23</code> may use the contracts, with <code>rw</code>. Then run <code>sudo exportfs -ra</code>"},{id:"root",title:"One more line looks bad: `/srv/tools`. Mount it on `yard1`, and create a file there with `sudo touch /mnt/test.txt`. To **whom** does the file belong on the server?",detail:"First unmount the contracts",type:"answer_submitted",prompt:"User name",accept:["root"],see:{t:"Root on the other side",id:"s-root-on-the-other-side"},near:[{k:"ans",v:"1201",html:"Is the folder of the contracts still mounted? First <code>sudo umount /mnt</code>."},{k:"ans",v:"nobody",html:"So it should be. Have you already changed the exports? The question is about the state before."}],hints:["On yard1: <code>sudo umount /mnt</code>, then <code>sudo mount nas01:/srv/tools /mnt</code>","<code>sudo touch /mnt/test.txt</code>, then <code>ls -l /mnt</code>","The new file belongs to <strong>root</strong>, on the server as well"],learnHtml:"Normally, a server does not trust the root of a client. <code>no_root_squash</code> switches this protection off. It is sometimes needed for backups or computers without a disk, and often it was only copied from a forum.",answer:{v:"root"},titleHtml:"One more line looks bad: <code>/srv/tools</code>. Mount it on <code>yard1</code>, and create a file there with <code>sudo touch /mnt/test.txt</code>. To <strong>whom</strong> does the file belong on the server?",detailHtml:"First unmount the contracts"},{id:"squash",title:"The script in this folder runs as root on `nas01` every night, and yard1 could change it. Take `no_root_squash` away, and export again",type:"simulated_state",condition:"exported(nas01, /srv/tools, 10.20.4.41, squash)",see:{t:"Root on the other side",id:"s-root-on-the-other-side"},near:[{k:"if",cond:"!fileLike(nas01:/etc/exports, /no_root_squash/)",html:"The file is right. Now <code>sudo exportfs -ra</code>"}],hints:["<code>sudo nano /etc/exports</code>, the last line.","Afterwards <code>sudo exportfs -ra</code>","<code>sudo sed -i &#39;s/,no_root_squash//&#39; /etc/exports</code>, then <code>sudo exportfs -ra</code>"],learnHtml:"With <strong>root_squash</strong>, root of a client becomes the user <code>nobody</code>. This is the default, so it is enough to delete the word <code>no_root_squash</code>. For folders with programs, <code>ro</code> would be even better.",answer:{cmds:["[nas01] sudo sed -i 's/,no_root_squash//' /etc/exports","[nas01] sudo exportfs -ra"]},titleHtml:"The script in this folder runs as root on <code>nas01</code> every night, and yard1 could change it. Take <code>no_root_squash</code> away, and export again"},{id:"nobody",title:"Test it from `yard1`: `sudo touch /mnt/test2.txt`. Who owns **this** file?",type:"answer_submitted",prompt:"User name",accept:["nobody","65534"],see:{t:"Root on the other side",id:"s-root-on-the-other-side"},near:[{k:"ans",v:"root",html:"That is the first file. Look at <code>test2.txt</code>. If it belongs to root as well, <code>exportfs -ra</code> is missing."}],hints:["On yard1: <code>sudo touch /mnt/test2.txt</code>, then <code>ls -l /mnt</code>","Compare the owner of the two test files.","<code>test2.txt</code> belongs to <strong>nobody</strong>"],learnHtml:"The folder still allows writing for everybody, because its mode is 777. But a file of <code>nobody</code> is harmless: the script of root cannot be changed any more.",answer:{v:"nobody"},titleHtml:"Test it from <code>yard1</code>: <code>sudo touch /mnt/test2.txt</code>. Who owns <strong>this</strong> file?"}],flags:[],quiz:[{id:"q1",prompt:"How does an NFS server with `sec=sys` know which user sends a request?",options:["It asks the name server which user belongs to the address","A certificate on the client proves it","The user types a password at the first access","The client tells it a number, and the server believes it"],correct:3,explanation:"The number (UID) stands in every request. Whoever controls a client can claim any number. That is why the choice of the clients is so important.",promptHtml:"How does an NFS server with <code>sec=sys</code> know which user sends a request?",optionsHtml:["It asks the name server which user belongs to the address","A certificate on the client proves it","The user types a password at the first access","The client tells it a number, and the server believes it"],explHtml:"The number (UID) stands in every request. Whoever controls a client can claim any number. That is why the choice of the clients is so important."},{id:"q2",prompt:"What does this line do: `/srv/contracts 10.20.4.23 (rw)`?",options:["10.20.4.23 may read, everybody else may read and write","Only 10.20.4.23 may write","Nobody may do anything, because the line is wrong and is ignored","10.20.4.23 may write from 23 o'clock"],correct:0,explanation:"The space cuts the line into two entries: the address with default rights, and a bracket without an address, which means the whole world.",promptHtml:"What does this line do: <code>/srv/contracts 10.20.4.23 (rw)</code>?",optionsHtml:["10.20.4.23 may read, everybody else may read and write","Only 10.20.4.23 may write","Nobody may do anything, because the line is wrong and is ignored","10.20.4.23 may write from 23 o&#39;clock"],explHtml:"The space cuts the line into two entries: the address with default rights, and a bracket without an address, which means the whole world."},{id:"q3",prompt:"What is root_squash good for?",options:["It forbids root to mount folders","Root on a client becomes the user nobody on the server","It changes the password of root every night on all of the clients","It compresses the files of root"],correct:1,explanation:"Without it, root of any allowed client is root in this folder, and can leave programs there that run with full rights.",promptHtml:"What is root_squash good for?",optionsHtml:["It forbids root to mount folders","Root on a client becomes the user nobody on the server","It changes the password of root every night on all of the clients","It compresses the files of root"],explHtml:"Without it, root of any allowed client is root in this folder, and can leave programs there that run with full rights."},{id:"q4",prompt:"You need NFS between computers that you do not fully control. What do you choose?",options:["A different port for each of the clients, known only to them","`sec=sys` with a long folder name","`sec=krb5p`","`no_root_squash`, so that errors are visible"],correct:2,explanation:"With Kerberos, each user proves who he is, and krb5p also encrypts the content. It is more work, because a Kerberos server is needed.",promptHtml:"You need NFS between computers that you do not fully control. What do you choose?",optionsHtml:["A different port for each of the clients, known only to them","<code>sec=sys</code> with a long folder name","<code>sec=krb5p</code>","<code>no_root_squash</code>, so that errors are visible"],explHtml:"With Kerberos, each user proves who he is, and krb5p also encrypts the content. It is more work, because a Kerberos server is needed."},{id:"q5",prompt:"`showmount -e` shows a folder with `*`. What do you do first?",options:["Restart the server, because the star is an error","Tell all users to stop working until the star has gone","Rename the folder","Look in `/etc/exports` who should have it, and write exact addresses"],correct:3,explanation:"The star means every computer that can reach the server. Write addresses or small networks, and close port 2049 for all others in the firewall.",promptHtml:"<code>showmount -e</code> shows a folder with <code>*</code>. What do you do first?",optionsHtml:["Restart the server, because the star is an error","Tell all users to stop working until the star has gone","Rename the folder","Look in <code>/etc/exports</code> who should have it, and write exact addresses"],explHtml:"The star means every computer that can reach the server. Write addresses or small networks, and close port 2049 for all others in the firewall."}],groups:[{title:"A folder from another computer",checks:["list","mount","depth","leave"]},{title:"The claim",checks:["claim","owner","become","wire"]},{title:"Repairing the exports",checks:["world","space","root","squash","nobody"]}],walk:`<ol>
<li><code>showmount -e nas01</code></li>
<li><code>sudo mount nas01:/srv/plans /mnt</code></li>
<li><code>cat /mnt/pier4.txt</code></li>
<li><code>sudo umount /mnt</code></li>
<li>On yard1: <code>sudo mount nas01:/srv/contracts /mnt</code></li>
<li>On yard1: <code>ls -ld /mnt</code></li>
<li>On yard1: a user with the right number, then <code>sudo -u</code> and <code>cat</code></li>
<li>Packet Viewer: <code>nfs.pcap</code>, filter <code>nfs</code>, the call READ</li>
<li>On nas01: <code>sudo exportfs -v</code></li>
<li>On nas01: remove the space in <code>/etc/exports</code>, <code>sudo exportfs -ra</code></li>
<li>On yard1: change to <code>/srv/tools</code>, then <code>sudo touch</code></li>
<li>On nas01: remove <code>no_root_squash</code>, <code>sudo exportfs -ra</code></li>
<li>On yard1: <code>sudo touch</code> once more, then <code>ls -l</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To mount a folder of another Linux computer, and to take it off again</li>
<li>How the server decides who you are, and why this is only a claim</li>
<li>To read <code>/etc/exports</code>, with its most famous trap</li>
<li>What <code>root_squash</code> protects</li>
<li>When NFS needs Kerberos</li>
</ul>
<h2 id="s-exports-and-mounts">Exports and mounts</h2>
<p><strong>NFS</strong> (Network File System) comes from Sun Microsystems, 1984. Linux servers, storage devices and virtualisation use it every day. The server <strong>exports</strong> a folder, the client <strong>mounts</strong> it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>On</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>showmount -e nas01</code></td>
<td>client</td>
<td>shows the exports</td>
</tr>
<tr>
<td><code>sudo mount nas01:/srv/plans /mnt</code></td>
<td>client</td>
<td>mounts</td>
</tr>
<tr>
<td><code>mount | grep nfs</code>, <code>df -h</code></td>
<td>client</td>
<td>what is mounted here?</td>
</tr>
<tr>
<td><code>sudo umount /mnt</code></td>
<td>client</td>
<td>takes it off</td>
</tr>
<tr>
<td><code>sudo exportfs -v</code></td>
<td>server</td>
<td>what is really exported?</td>
</tr>
<tr>
<td><code>sudo exportfs -ra</code></td>
<td>server</td>
<td>reads <code>/etc/exports</code> again</td>
</tr>
</tbody></table></div>
<p>For a mount at every start there is a line in <code>/etc/fstab</code>:</p>
<pre><code>nas01:/srv/plans  /mnt  nfs  ro,_netdev  0  0
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Version</th>
<th>Ports</th>
<th>Note</th>
</tr>
</thead>
<tbody><tr>
<td>NFSv3</td>
<td>2049, 111 and several others</td>
<td>difficult for firewalls</td>
</tr>
<tr>
<td>NFSv4</td>
<td>only 2049</td>
<td>the usual one today</td>
</tr>
</tbody></table></div>
<p><code>showmount</code> needs port 111 and the old mount service. A server that speaks only version 4 does not have to answer it.</p>
<h2 id="s-the-server-believes-a-number">The server believes a number</h2>
<p>The rights are the ones of Linux: owner, group, others, read, write. But who is asking? With the classic method <strong>AUTH_SYS</strong> (<code>sec=sys</code>), the client writes into each request:</p>
<pre><code>Credentials
    Flavor: AUTH_UNIX (1)
    Machine Name: mary1
    UID: 1201
    GID: 1201
</code></pre>
<p>That is all. No password, no signature. The server compares the number with the owner of the file.</p>
<p>Two things follow:</p>
<ol>
<li>The numbers of the users must be the same on all computers. If 1201 is Mary on the server and Tyler on a client, Tyler has Mary&#39;s files. Companies use a central list of users for this (LDAP, lab 12).</li>
<li>Whoever is <strong>root on an allowed client</strong> can become any user. <code>useradd -u 1201</code> is enough.</li>
</ol>
<p>So with <code>sec=sys</code> you do not trust users, you trust <strong>computers</strong>. Only computers under your control belong into the exports. In addition, everything travels readable.</p>
<h2 id="s-the-space-in-the-exports">The space in the exports</h2>
<p><code>/etc/exports</code> has one line per folder:</p>
<pre><code>/srv/plans      10.20.4.0/24(ro,sync,no_subtree_check)
/srv/contracts  10.20.4.23(rw,sync,no_subtree_check)
</code></pre>
<p>First the folder, then for whom, and directly behind it, <strong>without a space</strong>, the options in brackets.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>What the server understands</th>
</tr>
</thead>
<tbody><tr>
<td><code>/srv/x 10.20.4.23(rw)</code></td>
<td>10.20.4.23 may read and write</td>
</tr>
<tr>
<td><code>/srv/x 10.20.4.23 (rw)</code></td>
<td>10.20.4.23 may read, <strong>everybody</strong> may read and write</td>
</tr>
<tr>
<td><code>/srv/x *(ro)</code></td>
<td>everybody may read</td>
</tr>
<tr>
<td><code>/srv/x 10.20.4.0/24(rw) 10.20.4.41(ro)</code></td>
<td>two entries, two rules</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>ro</code>, <code>rw</code></td>
<td>read only (default), read and write</td>
</tr>
<tr>
<td><code>root_squash</code></td>
<td>root of a client becomes <code>nobody</code> (default)</td>
</tr>
<tr>
<td><code>no_root_squash</code></td>
<td>root stays root</td>
</tr>
<tr>
<td><code>all_squash</code></td>
<td>every user becomes <code>nobody</code></td>
</tr>
<tr>
<td><code>sync</code></td>
<td>answers only when the data is on the disk (default)</td>
</tr>
<tr>
<td><code>sec=krb5p</code></td>
<td>Kerberos with encryption</td>
</tr>
</tbody></table></div>
<p>After every change: <code>sudo exportfs -ra</code>, and then <strong>look</strong> with <code>sudo exportfs -v</code>. In this output, <code>&lt;world&gt;</code> means everybody.</p>
<h2 id="s-root-on-the-other-side">Root on the other side</h2>
<p>Without <code>root_squash</code>, root of a client could leave files on the server that belong to root, also programs with special rights. Or change a script that root on the server runs every night. From one unimportant computer in the yard, somebody gets to the storage server of the company.</p>
<p><code>no_root_squash</code> is needed for few cases, for example computers that start from the network. Then only for a single address, and never for a whole network.</p>
<h2 id="s-when-you-need-more">When you need more</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Need</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>each user proves who he is</td>
<td><code>sec=krb5</code></td>
</tr>
<tr>
<td>and nobody changes anything on the way</td>
<td><code>sec=krb5i</code></td>
</tr>
<tr>
<td>and nobody reads along</td>
<td><code>sec=krb5p</code></td>
</tr>
<tr>
<td>encryption without Kerberos</td>
<td><code>xprtsec=tls</code>, new, needs Linux 6.5 or later on both sides</td>
</tr>
<tr>
<td>only certain computers</td>
<td>exact addresses in the exports, port 2049 closed in the firewall</td>
</tr>
</tbody></table></div>
<p>Against programs with special rights in a mounted folder, mount it with <code>nosuid,nodev</code> on the client.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc8881" target="_blank" rel="noopener noreferrer">RFC 8881: Network File System Version 4.1</a></li>
<li><a href="https://man7.org/linux/man-pages/man5/exports.5.html" target="_blank" rel="noopener noreferrer">exports(5), manual page</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5531" target="_blank" rel="noopener noreferrer">RFC 5531: RPC, with the flavour AUTH_SYS</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"11-snmp",title:"SNMP: every device tells its story",summary:"Switches, printers and servers answer questions about themselves, and some obey orders. Ask them, see who else can, and move the monitoring to the version with real passwords.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["snmp","community string","mib","oid","snmpv3","monitoring"],objectives:["Query a device with snmpget and snmpwalk","Read OIDs and MIB names","Show that versions 1 and 2c send the password openly","Remove default communities and write access","Set up a user for SNMPv3"],standards:{mitre_attack:["T1602.001","T1046"],cwe:["CWE-1392","CWE-319"],nist:["SP 800-115"],cis:["Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","web01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"The printer talks too much",body:"Tyler: the display of our printer said HELLO FROM THE STREET this morning. Very funny. How can somebody from outside write on it? Mary says you should look at everything that speaks SNMP, and that monitoring must go on.",icon:"report"},world:{admin:!0},net:{me:"pc1",title:"Devices that can be asked",about:"mon01 asks all devices every few minutes how they are.",lock:!0,ports:!0,captures:[{path:"/srv/captures/monitoring.pcap",on:"web01:eth0",at:"2026-11-18T08:55:00Z",run:["[mon01] snmpget -v2c -c Harbour-Watch-3 web01 1.3.6.1.2.1.1.5.0","wait 1","[mon01] snmpget -v2c -c Harbour-Watch-3 web01 1.3.6.1.2.1.1.3.0"]}],devices:{pc1:{type:"pc",at:[90,60],ip:"10.20.4.21/24",info:"Your computer",hosts:{web01:"10.20.4.20",printer1:"10.20.4.50","sw-yard":"10.20.4.6",mon01:"10.20.4.12"}},mon01:{type:"server",at:[90,320],ip:"10.20.4.12/24",info:"The monitoring",hosts:{web01:"10.20.4.20"}},sw1:{type:"switch",at:[260,195]},web01:{type:"server",at:[430,60],ip:"10.20.4.20/24",info:"The web server. It answers the monitoring",run:["snmpd"],services:{http:!0,ssh:!0},linux:{procs:[{pid:2210,user:"www-data",name:"tide-sync",cmd:"/usr/local/bin/tide-sync --user sync --password Tide-88-Rope --to backup01"}],files:[{path:"/etc/snmp/snmpd.conf",owner:"root",mode:"600",age:800,content:`# SNMP agent of web01

sysLocation    Server room, rack 2
sysContact     ops@harbourline.lab

# Where the agent listens
agentaddress  udp:161

# Read-only access with a community string
rocommunity  public
rocommunity  Harbour-Watch-3  10.20.4.12
`}]}},printer1:{type:"printer",at:[430,195],ip:"10.20.4.50/24",info:"The printer on the ground floor",services:{"161/udp":{run:"snmpd",desc:"PRINTWELL LaserLine 440, firmware 3.2",conf:`rocommunity public
rwcommunity private
sysName printer1
sysLocation Ground floor, corridor
`,oids:{"1.3.6.1.2.1.43.11.1.1.9.1.1":["INTEGER",12],"1.3.6.1.2.1.43.16.5.1.2.1.1":["STRING","HELLO FROM THE STREET"],"1.3.6.1.2.1.43.10.2.1.4.1.1":["Counter32",48211]}}}},swyard:{type:"server",at:[430,330],ip:"10.20.4.6/24",label:"sw-yard",os:"iot",info:"The switch in the yard",services:{"161/udp":{run:"snmpd",desc:"NORTHPORT SW-24 switch, firmware 2.0.1",conf:`rocommunity public
sysName sw-yard
sysLocation Yard, cabinet at gate 2
`}}}},cables:["pc1 sw1","mon01 sw1","web01 sw1","printer1 sw1","swyard sw1"]}},checks:[{id:"search",title:"Search `10.20.4.0/24` for devices with SNMP. **How many** have this port open?",detail:"UDP port 161, with sudo. The password is `shellschool`",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"What SNMP is",id:"s-what-snmp-is"},near:[{k:"ans",v:"5",html:"That is the number of computers that are on. How many of them do not say <code>closed</code>?"},{k:"cmd",re:"nmap (?!.*-sU)",fl:"",html:"SNMP uses UDP. The option for this is <code>-sU</code>."}],hints:["Module 9 has shown the UDP scan: <code>sudo nmap -sU</code>","<code>sudo nmap -sU -p 161 10.20.4.0/24</code>","sw-yard, web01 and printer1 say <code>open</code>: <strong>3</strong>"],learnHtml:"<strong>SNMP</strong> (Simple Network Management Protocol) lets a monitoring program ask all devices the same way: who are you, how are you, how much traffic do you have? It uses UDP, where a silent port tells nothing. So nmap asks a real SNMP question here and waits for an answer.",answer:{v:"3"},titleHtml:"Search <code>10.20.4.0/24</code> for devices with SNMP. <strong>How many</strong> have this port open?",detailHtml:"UDP port 161, with sudo. The password is <code>shellschool</code>"},{id:"who",title:"Ask `printer1` what it is: `snmpget` with the community `public` and the number `1.3.6.1.2.1.1.1.0`. Which **version** of the firmware does it have?",type:"answer_submitted",prompt:"Version",accept:["3.2","firmware 3.2"],see:{t:"Numbers for everything",id:"s-numbers-for-everything"},near:[{k:"ans",v:"440",html:"That is the model. The firmware stands at the end."},{k:"cmd",re:"snmpget .*1\\.3\\.6\\.1\\.2\\.1\\.1\\.1$",fl:"",html:"A single value ends with <code>.0</code>. Without it, the device has nothing under this number."}],hints:["<code>snmpget -v2c -c public printer1</code> and the number.","<code>-v2c</code> is the version, <code>-c</code> the community.","<code>snmpget -v2c -c public printer1 1.3.6.1.2.1.1.1.0</code> says firmware <strong>3.2</strong>"],learnHtml:"Every piece of information has a number, an <strong>OID</strong> (object identifier). They form a tree, like folders. <code>1.3.6.1.2.1.1</code> is the branch &quot;system&quot;, and it exists in every device. The <strong>community</strong> is a kind of password, and <code>public</code> is the one from the factory.",answer:{v:"3.2"},titleHtml:"Ask <code>printer1</code> what it is: <code>snmpget</code> with the community <code>public</code> and the number <code>1.3.6.1.2.1.1.1.0</code>. Which <strong>version</strong> of the firmware does it have?"},{id:"where",title:"And where is the switch `sw-yard`? Find the right number in the lesson, and ask it. In front of **which gate** does it stand?",type:"answer_submitted",prompt:"Number of the gate",accept:["2","gate 2"],see:{t:"Numbers for everything",id:"s-numbers-for-everything"},near:[{k:"ans",v:"24",html:"That is the number of ports, in the description. You are looking for the location."}],hints:["In the lesson there is a table with the numbers of the branch &quot;system&quot;.","sysLocation has the number <code>1.3.6.1.2.1.1.6.0</code>.","<code>snmpget -v2c -c public sw-yard 1.3.6.1.2.1.1.6.0</code> says: Yard, cabinet at gate <strong>2</strong>"],learnHtml:"Who builds a network writes down location and contact in the device itself. That is useful for colleagues, and for burglars. Attackers draw a plan of the whole network from such answers, without a single password.",answer:{v:"2"},titleHtml:"And where is the switch <code>sw-yard</code>? Find the right number in the lesson, and ask it. In front of <strong>which gate</strong> does it stand?"},{id:"leak",title:"Now `web01`. Under `1.3.6.1.2.1.25.4.2.1.5` stand the options of all running programs. One of them contains a **password**. Which one?",detail:"This time a whole branch: `snmpwalk`",type:"answer_submitted",prompt:"Password",accept:["Tide-88-Rope"],exact_case:!0,see:{t:"Too much information",id:"s-too-much-information"},near:[{k:"ans",v:"sync",html:"That is the user. The password stands a bit further on."},{k:"cmd",re:"^snmpget .*25\\.4\\.2\\.1\\.5$",fl:"",html:"<code>snmpget</code> needs one exact number. For a whole branch, take <code>snmpwalk</code>."}],hints:["<code>snmpwalk</code> takes a branch and goes through all that is in it.","<code>snmpwalk -v2c -c public web01 1.3.6.1.2.1.25.4.2.1.5</code>","Look for <code>--password</code>. Behind it stands <strong>Tide-88-Rope</strong>"],learnHtml:"A server tells even more: network cards, open ports, installed programs, running processes. And whoever starts a program with a password in its options shows this password to all of them. That is also true for <code>ps</code> on the computer itself.",answer:{v:"Tide-88-Rope"},titleHtml:"Now <code>web01</code>. Under <code>1.3.6.1.2.1.25.4.2.1.5</code> stand the options of all running programs. One of them contains a <strong>password</strong>. Which one?",detailHtml:"This time a whole branch: <code>snmpwalk</code>"},{id:"display",title:"The message of the printer stands in `1.3.6.1.2.1.43.16.5.1.2.1.1`. The community `private` may write. Put the word `Ready` there, as Tyler has asked you to",type:"simulated_state",condition:"snmpval(printer1, 1.3.6.1.2.1.43.16.5.1.2.1.1, Ready)",see:{t:"Reading and writing",id:"s-reading-and-writing"},near:[{k:"cmd",re:"snmpset .*-c public",fl:"",html:"<code>public</code> may only read. For writing, the printer has the community <code>private</code>."},{k:"prog",name:"snmpset"}],hints:["<code>snmpset</code> needs in addition the type and the new value. <code>s</code> means a text (string).","<code>snmpset -v2c -c private printer1 NUMBER s &#39;Ready&#39;</code>","<code>snmpset -v2c -c private printer1 1.3.6.1.2.1.43.16.5.1.2.1.1 s &#39;Ready&#39;</code>"],learnHtml:"SNMP can also <strong>set</strong> values. Some devices have a second community for this, from the factory <code>private</code>. Everybody who knows it can change things: a text on a display, a network card, or the whole configuration of a router.",answer:{cmds:["snmpset -v2c -c private printer1 1.3.6.1.2.1.43.16.5.1.2.1.1 s 'Ready'"]},titleHtml:"The message of the printer stands in <code>1.3.6.1.2.1.43.16.5.1.2.1.1</code>. The community <code>private</code> may write. Put the word <code>Ready</code> there, as Tyler has asked you to"},{id:"listen",title:"The monitoring uses another community for `web01`. It was a secret until somebody recorded it: `/srv/captures/monitoring.pcap`. What is it?",type:"answer_submitted",prompt:"Community",accept:["Harbour-Watch-3"],exact_case:!0,see:{t:"A password for everybody",id:"s-a-password-for-everybody"},near:[{k:"ans",v:"public",html:"That works as well, until you close it. Which one does the monitoring use?"}],hints:["Open the file in the Packet Viewer, and look into the part Simple Network Management Protocol.","Or in the terminal: <code>tcpdump -A -n -r /srv/captures/monitoring.pcap</code>","The line <code>community:</code> contains <strong>Harbour-Watch-3</strong>"],learnHtml:"Somebody has done something right here: for web01, the monitoring uses a community that cannot be guessed. But versions 1 and 2c send it in plain text, with every single question, every few minutes.",answer:{v:"Harbour-Watch-3"},titleHtml:"The monitoring uses another community for <code>web01</code>. It was a secret until somebody recorded it: <code>/srv/captures/monitoring.pcap</code>. What is it?"},{id:"silent",title:"Try this community from your own computer: ask `web01` for its name, `1.3.6.1.2.1.1.5.0`. Which **word** does snmpget answer with?",type:"answer_submitted",prompt:"First word",accept:["timeout","timeout: no response from web01","no response"],see:{t:"A password for everybody",id:"s-a-password-for-everybody"},near:[{k:"ans",v:"web01",html:"Then you have asked with another community. Take <code>Harbour-Watch-3</code>."}],hints:["<code>snmpget -v2c -c Harbour-Watch-3 web01 1.3.6.1.2.1.1.5.0</code>","It takes some seconds, because snmpget tries it several times.","The answer is <code>Timeout: No Response from web01</code>, so the word is <strong>Timeout</strong>"],learnHtml:"In the configuration, an address stands behind this community. So web01 accepts it only from the computer of the monitoring. To all others it says nothing. That is better than nothing, but with UDP the address of the sender can be forged.",answer:{v:"timeout"},titleHtml:"Try this community from your own computer: ask <code>web01</code> for its name, <code>1.3.6.1.2.1.1.5.0</code>. Which <strong>word</strong> does snmpget answer with?"},{id:"public",title:"On `web01`, take the community `public` out of `/etc/snmp/snmpd.conf`, and restart `snmpd`",type:"simulated_state",condition:'!progLike(web01:snmpd, /"name":"public"/) && active(web01, snmpd)',see:{t:"The configuration of snmpd",id:"s-the-configuration-of-snmpd"},near:[{k:"if",cond:"!fileLike(web01:/etc/snmp/snmpd.conf, /^\\s*rocommunity\\s+public/m)",html:"The file is right. Now <code>sudo systemctl restart snmpd</code>"}],hints:["In the window web01: <code>sudo nano /etc/snmp/snmpd.conf</code>","Delete the line <code>rocommunity public</code>, then <code>sudo systemctl restart snmpd</code>","<code>sudo sed -i &#39;/^rocommunity *public/d&#39; /etc/snmp/snmpd.conf</code>, then restart"],learnHtml:"The program on Linux is called <code>snmpd</code>. Each line <code>rocommunity</code> opens a door for reading, <code>rwcommunity</code> one for writing. The line with <code>public</code> has no address behind it. So it is open for everybody.",answer:{cmds:["[web01] sudo sed -i '/^rocommunity *public/d' /etc/snmp/snmpd.conf","[web01] sudo systemctl restart snmpd"]},titleHtml:"On <code>web01</code>, take the community <code>public</code> out of <code>/etc/snmp/snmpd.conf</code>, and restart <code>snmpd</code>"},{id:"user",title:"Now version 3. Stop `snmpd` on `web01`, make a user `monitor` with `net-snmp-create-v3-user` who may only read, and start `snmpd` again",detail:"SHA with the password `Quay-Lamp-61`, AES with `Rope-Tide-94`",type:"simulated_state",condition:'progLike(web01:snmpd, /"monitor":\\{/) && active(web01, snmpd)',see:{t:"Version 3",id:"s-version-3"},near:[{k:"if",cond:"!active(web01, snmpd)",html:"snmpd is stopped at the moment. When the user exists: <code>sudo systemctl start snmpd</code>"},{k:"if",cond:'v3user && !progLike(web01:snmpd, /"monitor":\\{/)',html:"The user is written down. Now start snmpd again, so that it reads the files."}],hints:["Three steps: <code>sudo systemctl stop snmpd</code>, create, <code>sudo systemctl start snmpd</code>","The options: <code>-ro</code> only reading, <code>-a SHA -A password</code>, <code>-x AES -X password</code>, and at the end the name.","<code>sudo net-snmp-create-v3-user -ro -a SHA -A Quay-Lamp-61 -x AES -X Rope-Tide-94 monitor</code>"],learnHtml:"SNMP <strong>version 3</strong> has real users. The first password proves who asks (<strong>auth</strong>), the second one encrypts (<strong>priv</strong>). The tool writes only while the service is stopped, because snmpd stores its own data at the end.",answer:{cmds:["[web01] sudo systemctl stop snmpd","[web01] sudo net-snmp-create-v3-user -ro -a SHA -A Quay-Lamp-61 -x AES -X Rope-Tide-94 monitor","[web01] sudo systemctl start snmpd"]},titleHtml:"Now version 3. Stop <code>snmpd</code> on <code>web01</code>, make a user <code>monitor</code> with <code>net-snmp-create-v3-user</code> who may only read, and start <code>snmpd</code> again",detailHtml:"SHA with the password <code>Quay-Lamp-61</code>, AES with <code>Rope-Tide-94</code>"},{id:"three",title:"Ask `web01` for its name with version 3, as `monitor`, with login **and** encryption",detail:"`-l authPriv`, and four more options",type:"simulated_state",condition:"snmpget ~ /^web01 .* 3$/",see:{t:"Version 3",id:"s-version-3"},near:[{k:"if",cond:"snmp-denied",html:"Refused. Compare the two passwords and the user name. <code>-A</code> belongs to SHA, <code>-X</code> to AES."},{k:"cmd",re:"-l noAuthNoPriv",fl:"",html:"So you ask without a password. The device wants more: <code>-l authPriv</code>"}],hints:["<code>snmpget -v3 -l authPriv -u monitor ...</code>","Then <code>-a SHA -A Quay-Lamp-61 -x AES -X Rope-Tide-94 web01</code> and the number of the name.","<code>snmpget -v3 -l authPriv -u monitor -a SHA -A Quay-Lamp-61 -x AES -X Rope-Tide-94 web01 1.3.6.1.2.1.1.5.0</code>"],learnHtml:"<code>-l</code> sets the security level: <code>noAuthNoPriv</code>, <code>authNoPriv</code> or <code>authPriv</code>. Small letters <code>-a</code> and <code>-x</code> choose the methods, capital letters <code>-A</code> and <code>-X</code> are the passwords.",answer:{cmds:["snmpget -v3 -l authPriv -u monitor -a SHA -A Quay-Lamp-61 -x AES -X Rope-Tide-94 web01 1.3.6.1.2.1.1.5.0"]},titleHtml:"Ask <code>web01</code> for its name with version 3, as <code>monitor</code>, with login <strong>and</strong> encryption",detailHtml:"<code>-l authPriv</code>, and four more options"},{id:"only3",title:"The monitoring speaks version 3 now, too. Remove the last community from `snmpd.conf`, so that nobody gets in with version 1 or 2c",type:"simulated_state",condition:'!progLike(web01:snmpd, /"com":\\[\\{/) && progLike(web01:snmpd, /"monitor":\\{/) && active(web01, snmpd)',see:{t:"Version 3",id:"s-version-3"},near:[{k:"if",cond:"!fileLike(web01:/etc/snmp/snmpd.conf, /^\\s*r[ow]community/m)",html:"The file is right. Now <code>sudo systemctl restart snmpd</code>"},{k:"if",cond:'!progLike(web01:snmpd, /"com":\\[\\{/)',html:"The communities are gone. Is the user <code>monitor</code> still there, and does snmpd run?"}],hints:["One line with <code>rocommunity</code> is left in the file.","Delete it, and restart snmpd.","<code>sudo sed -i &#39;/^rocommunity/d&#39; /etc/snmp/snmpd.conf</code>, then <code>sudo systemctl restart snmpd</code>"],learnHtml:"As long as an old door is open, the new lock is worth nothing. First check that the new way works, then close the old one. That is what you have done here.",answer:{cmds:["[web01] sudo sed -i '/^rocommunity/d' /etc/snmp/snmpd.conf","[web01] sudo systemctl restart snmpd","snmpget -v2c -c Harbour-Watch-3 web01 1.3.6.1.2.1.1.5.0"]},titleHtml:"The monitoring speaks version 3 now, too. Remove the last community from <code>snmpd.conf</code>, so that nobody gets in with version 1 or 2c"}],flags:[],quiz:[{id:"q1",prompt:"What is a community string in SNMP?",options:["A list of all devices in the network","A password that travels openly in every packet","The key with which SNMP encrypts","The name of the group in the company that owns the device"],correct:1,explanation:"In versions 1 and 2c it is the only protection, and everybody on the way can read it.",promptHtml:"What is a community string in SNMP?",optionsHtml:["A list of all devices in the network","A password that travels openly in every packet","The key with which SNMP encrypts","The name of the group in the company that owns the device"],explHtml:"In versions 1 and 2c it is the only protection, and everybody on the way can read it."},{id:"q2",prompt:"Why is a community with write access so dangerous?",options:["It shows the serial number and the place of the device to everybody in the whole building","It makes the device slower","With it, somebody can change settings, on some devices the whole configuration","It deletes the log"],correct:2,explanation:"On routers and switches, one can often fetch or replace the configuration through SNMP. If nobody needs it, switch write access off.",promptHtml:"Why is a community with write access so dangerous?",optionsHtml:["It shows the serial number and the place of the device to everybody in the whole building","It makes the device slower","With it, somebody can change settings, on some devices the whole configuration","It deletes the log"],explHtml:"On routers and switches, one can often fetch or replace the configuration through SNMP. If nobody needs it, switch write access off."},{id:"q3",prompt:"What does `authPriv` mean in SNMPv3?",options:["Only administrators may read","The device answers only in private networks such as 10.0.0.0/8","The user proves who he is, and the content is encrypted","The author of the message is private"],correct:2,explanation:"noAuthNoPriv has neither, authNoPriv only the proof. Set the minimum on the device, else a client may choose the weakest level.",promptHtml:"What does <code>authPriv</code> mean in SNMPv3?",optionsHtml:["Only administrators may read","The device answers only in private networks such as 10.0.0.0/8","The user proves who he is, and the content is encrypted","The author of the message is private"],explHtml:"noAuthNoPriv has neither, authNoPriv only the proof. Set the minimum on the device, else a client may choose the weakest level."},{id:"q4",prompt:"An snmpget with a wrong community gets no answer, only a timeout. Why?",options:["The client has a mistake and does not show the answer of the device","UDP loses such packets","The device stays silent on purpose, so as not to help strangers","The device is switched off for some minutes as a punishment"],correct:2,explanation:"So a timeout can mean: wrong community, forbidden address, a firewall, or no SNMP at all. The log of the device knows more.",promptHtml:"An snmpget with a wrong community gets no answer, only a timeout. Why?",optionsHtml:["The client has a mistake and does not show the answer of the device","UDP loses such packets","The device stays silent on purpose, so as not to help strangers","The device is switched off for some minutes as a punishment"],explHtml:"So a timeout can mean: wrong community, forbidden address, a firewall, or no SNMP at all. The log of the device knows more."},{id:"q5",prompt:"What is an SNMP trap?",options:["A forbidden community","A message that the device sends by itself when something happens","A fake device that attracts attackers","An error in the counter of the packets after too many days"],correct:1,explanation:"Traps go to UDP port 162 of the monitoring, for example when a cable is pulled out or a fan stops.",promptHtml:"What is an SNMP trap?",optionsHtml:["A forbidden community","A message that the device sends by itself when something happens","A fake device that attracts attackers","An error in the counter of the packets after too many days"],explHtml:"Traps go to UDP port 162 of the monitoring, for example when a cable is pulled out or a fan stops."}],groups:[{title:"Asking devices",checks:["search","who","where","leak"]},{title:"Giving orders",checks:["display","listen","silent"]},{title:"Making it safe",checks:["public","user","three","only3"]}],walk:`<ol>
<li><code>sudo nmap -sU -p 161 10.20.4.0/24</code></li>
<li><code>snmpget -v2c -c public printer1 1.3.6.1.2.1.1.1.0</code></li>
<li>The same with <code>sw-yard</code> and the OID of sysLocation</li>
<li><code>snmpwalk -v2c -c public web01 1.3.6.1.2.1.25.4.2.1.5</code></li>
<li><code>snmpset</code> with the community <code>private</code></li>
<li><code>tcpdump -A -n -r /srv/captures/monitoring.pcap</code></li>
<li><code>snmpget</code> with this community</li>
<li>On web01: delete the line with <code>public</code>, restart snmpd</li>
<li>On web01: stop snmpd, <code>net-snmp-create-v3-user</code>, start snmpd</li>
<li><code>snmpget -v3 -l authPriv -u monitor ...</code></li>
<li>On web01: delete the last <code>rocommunity</code>, restart snmpd</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What monitoring programs ask, and how devices answer</li>
<li>To read values with <code>snmpget</code> and whole branches with <code>snmpwalk</code></li>
<li>Why <code>public</code> and <code>private</code> are the first things that an attacker tries</li>
<li>What versions 1 and 2c do not protect</li>
<li>To set up a user for version 3, and to close the old way</li>
</ul>
<h2 id="s-what-snmp-is">What SNMP is</h2>
<p>A company has hundreds of devices: switches, routers, printers, power supplies, servers. <strong>SNMP</strong> (Simple Network Management Protocol) is the common language in which they report about themselves.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Role</th>
<th>Name</th>
<th>Port</th>
</tr>
</thead>
<tbody><tr>
<td>the device that answers</td>
<td><strong>agent</strong></td>
<td>UDP 161</td>
</tr>
<tr>
<td>the program that asks</td>
<td><strong>manager</strong></td>
<td>receives traps on UDP 162</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Action</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>get</code></td>
<td>tell me this value</td>
</tr>
<tr>
<td><code>getnext</code>, <code>getbulk</code></td>
<td>and the next ones, used by <code>snmpwalk</code></td>
</tr>
<tr>
<td><code>set</code></td>
<td>change this value</td>
</tr>
<tr>
<td><code>trap</code></td>
<td>the device reports something by itself</td>
</tr>
</tbody></table></div>
<p>Because of UDP, a missing answer can have many reasons: wrong password, forbidden address, a firewall, or no SNMP. With <code>-sU</code>, nmap sends a real SNMP question to this port. If something answers, it says <code>open</code>. If nothing comes back, it says <code>open|filtered</code>, because it cannot know the reason.</p>
<h2 id="s-numbers-for-everything">Numbers for everything</h2>
<p>Every value has an <strong>OID</strong> (object identifier), a path of numbers in a big tree. A <strong>MIB</strong> is a text file that gives names to the numbers.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>OID</th>
<th>Name</th>
<th>Content</th>
</tr>
</thead>
<tbody><tr>
<td><code>1.3.6.1.2.1.1.1.0</code></td>
<td>sysDescr</td>
<td>model, system, version</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.1.3.0</code></td>
<td>sysUpTime</td>
<td>time since the start</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.1.4.0</code></td>
<td>sysContact</td>
<td>who is responsible</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.1.5.0</code></td>
<td>sysName</td>
<td>name</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.1.6.0</code></td>
<td>sysLocation</td>
<td>where it stands</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.2.2.1</code></td>
<td>ifTable</td>
<td>network cards and their counters</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.4.20</code></td>
<td>ipAddrTable</td>
<td>addresses</td>
</tr>
<tr>
<td><code>1.3.6.1.2.1.25.4.2.1</code></td>
<td>hrSWRunTable</td>
<td>running programs. <code>.2</code> is the name, <code>.5</code> the options</td>
</tr>
<tr>
<td><code>1.3.6.1.4.1</code></td>
<td>enterprises</td>
<td>branches of the manufacturers</td>
</tr>
</tbody></table></div>
<p>A single value ends with <code>.0</code>.</p>
<pre><code>$ snmpget -v2c -c public printer1 1.3.6.1.2.1.1.1.0
iso.3.6.1.2.1.1.1.0 = STRING: &quot;PRINTWELL LaserLine 440, firmware 3.2&quot;
</code></pre>
<p>On Ubuntu, the names are missing at first because of the licences of the MIB files (<code>Unknown Object Identifier</code>). With the package <code>snmp-mibs-downloader</code> you can also write <code>sysDescr.0</code>.</p>
<h2 id="s-a-password-for-everybody">A password for everybody</h2>
<p>Versions 1 and 2c know only the <strong>community string</strong>. It is a word that stands <strong>readable in every packet</strong>. The factory settings have been the same for thirty years:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Community</th>
<th>Usually allows</th>
</tr>
</thead>
<tbody><tr>
<td><code>public</code></td>
<td>reading</td>
</tr>
<tr>
<td><code>private</code></td>
<td>reading and writing</td>
</tr>
</tbody></table></div>
<p>Every scanner tries them, then a list of a few hundred other words. And who can record the traffic of the monitoring does not have to guess at all.</p>
<h2 id="s-too-much-information">Too much information</h2>
<p>With read access alone, an attacker learns:</p>
<ul>
<li>model and version, and so which known holes fit,</li>
<li>all network cards and addresses, and from many devices together the plan of the network,</li>
<li>on servers: open ports, installed programs, and the command lines of running programs, sometimes with passwords in them.</li>
</ul>
<p>So a password never belongs on a command line. Put it into a file that only the program can read.</p>
<h2 id="s-reading-and-writing">Reading and writing</h2>
<pre><code>$ snmpset -v2c -c private printer1 1.3.6.1.2.1.43.16.5.1.2.1.1 s &#39;Ready&#39;
</code></pre>
<p>The letter is the type: <code>s</code> text, <code>i</code> number, <code>a</code> address. On a printer this changes the display. On a router it can mean: switch off a card, or load a different configuration. Hardly any company needs write access through SNMP. Switch it off.</p>
<p>SNMP is also misused to flood others. A tiny question with a forged sender causes a large answer to the victim. So UDP port 161 must not be reachable from the internet.</p>
<h2 id="s-the-configuration-of-snmpd">The configuration of snmpd</h2>
<p>On Linux, the agent is <code>snmpd</code>, with the file <code>/etc/snmp/snmpd.conf</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>agentaddress udp:161</code></td>
<td>listen on all addresses. <code>127.0.0.1</code> would be only the computer itself</td>
</tr>
<tr>
<td><code>rocommunity WORD</code></td>
<td>reading, for everybody</td>
</tr>
<tr>
<td><code>rocommunity WORD 10.20.4.12</code></td>
<td>reading, only from this address</td>
</tr>
<tr>
<td><code>rocommunity WORD 10.20.4.0/24 .1.3.6.1.2.1.1</code></td>
<td>only this branch</td>
</tr>
<tr>
<td><code>rwcommunity WORD</code></td>
<td>reading and writing</td>
</tr>
<tr>
<td><code>rouser NAME authPriv</code></td>
<td>a user of version 3, with encryption at least</td>
</tr>
</tbody></table></div>
<p>An address behind the community helps against curious people, but the sender of a UDP packet can be forged. For <code>set</code>, that is enough to do damage, because nobody needs the answer.</p>
<h2 id="s-version-3">Version 3</h2>
<p>SNMPv3 has users with two passwords:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>Proof of the user</th>
<th>Encryption</th>
</tr>
</thead>
<tbody><tr>
<td><code>noAuthNoPriv</code></td>
<td>no</td>
<td>no</td>
</tr>
<tr>
<td><code>authNoPriv</code></td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td><code>authPriv</code></td>
<td>yes</td>
<td>yes</td>
</tr>
</tbody></table></div>
<p>Setting it up:</p>
<pre><code>$ sudo systemctl stop snmpd
$ sudo net-snmp-create-v3-user -ro -a SHA -A AUTHPASS -x AES -X PRIVPASS monitor
$ sudo systemctl start snmpd
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>-l authPriv</code></td>
<td>level</td>
</tr>
<tr>
<td><code>-u monitor</code></td>
<td>user</td>
</tr>
<tr>
<td><code>-a SHA -A ...</code></td>
<td>method and password for the proof</td>
</tr>
<tr>
<td><code>-x AES -X ...</code></td>
<td>method and password for the encryption</td>
</tr>
</tbody></table></div>
<p>Use SHA-256 or longer (<code>-a SHA-256</code>) where the device can do it. MD5 and DES are out of date. The passwords need at least eight characters.</p>
<p>The order for a change without a gap: create the user, switch the monitoring over, check, then remove the communities.</p>
<p>If a device knows only version 2c: a community that cannot be guessed, read only, only from the address of the monitoring, and a separate network for the management.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc3411" target="_blank" rel="noopener noreferrer">RFC 3411: An Architecture for SNMP</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3414" target="_blank" rel="noopener noreferrer">RFC 3414: User-based Security Model for SNMPv3</a></li>
<li><a href="http://www.net-snmp.org/docs/man/snmpd.conf.html" target="_blank" rel="noopener noreferrer">Net-SNMP: snmpd.conf</a></li>
<li><a href="https://cisa.gov/ncas/alerts/TA17-156A" target="_blank" rel="noopener noreferrer">CISA, alert TA17-156A: Reducing the Risk of SNMP Abuse</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"12-ldap",title:"LDAP: the address book that opens doors",summary:"One directory knows all people, groups and passwords of the company. Search it, see what it tells strangers, and make sure that nobody sends a password to it in plain text.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["ldap","ldaps","starttls","directory","active directory","access control","bind"],objectives:["Read a directory tree and its names","Search with ldapsearch and filters","Tell anonymous and authenticated binds apart","Protect logins with StartTLS or LDAPS","Limit what strangers may read"],standards:{mitre_attack:["T1087.002","T1069.002","T1040","T1552"],cwe:["CWE-319","CWE-306"],nist:["SP 800-63B"],cis:["Control 5","Control 6"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","ldap01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"How did they know her name?",body:"Paige: somebody rang me and asked for Lily, by her full name, with her room and her phone number. He had even read what is written in her entry! Martin thinks that he has it from our directory server ldap01. Can really everybody read it?",icon:"report"},net:{me:"pc1",title:"The directory server and those who ask it",about:"ldap01 knows all people and groups. wiki01 asks it when somebody logs in.",lock:!0,ports:!0,captures:[{path:"/srv/captures/wiki.pcap",on:"ldap01:eth0",at:"2026-11-18T08:58:00Z",run:["[wiki01] ldapwhoami -x -H ldap://ldap01 -D uid=paige,ou=people,dc=harbourline,dc=lab -w Blue-Heron-7"]}],devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",info:"Your computer",hosts:{ldap01:"10.20.4.8",wiki01:"10.20.4.27"}},wiki01:{type:"server",at:[90,300],ip:"10.20.4.27/24",info:"The wiki of the company. People log in with their password from the directory",hosts:{ldap01:"10.20.4.8"}},sw1:{type:"switch",at:[260,195]},ldap01:{type:"server",at:[430,195],ip:"10.20.4.8/24",info:"The directory server",run:[{slapd:{tree:`dn: dc=harbourline,dc=lab
objectClass: dcObject
objectClass: organization
o: Harbourline
dc: harbourline

dn: ou=people,dc=harbourline,dc=lab
objectClass: organizationalUnit
ou: people

dn: ou=groups,dc=harbourline,dc=lab
objectClass: organizationalUnit
ou: groups

dn: ou=services,dc=harbourline,dc=lab
objectClass: organizationalUnit
ou: services

dn: uid=mary,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: mary
cn: Mary Oakley
sn: Oakley
mail: mary@harbourline.lab
roomNumber: 2.01
telephoneNumber: +44 191 498 0101
userPassword: Harbour-Rose-3

dn: uid=martin,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: martin
cn: Martin Olson
sn: Olson
mail: martin@harbourline.lab
roomNumber: 2.05
telephoneNumber: +44 191 498 0105
description: Likes to be called before 9
userPassword: Keel-Storm-8

dn: uid=paige,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: paige
cn: Paige Riley
sn: Riley
mail: paige@harbourline.lab
roomNumber: 1.12
telephoneNumber: +44 191 498 0112
userPassword: Blue-Heron-7

dn: uid=lily,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: lily
cn: Lily Bright
sn: Bright
mail: lily@harbourline.lab
roomNumber: 2.07
telephoneNumber: +44 191 498 0107
description: On holiday from 21 December, the spare key is in room 2.05
userPassword: Tern-Island-5

dn: uid=tyler,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: tyler
cn: Tyler Reed
sn: Reed
mail: tyler@harbourline.lab
roomNumber: Gate 4
telephoneNumber: +44 191 498 0140
userPassword: Grey-Seal-19

dn: uid=owen,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: owen
cn: Owen Marsh
sn: Marsh
mail: owen@harbourline.lab
roomNumber: 1.03
telephoneNumber: +44 191 498 0103
userPassword: Quay-Bell-22

dn: uid=learner,ou=people,dc=harbourline,dc=lab
objectClass: inetOrgPerson
uid: learner
cn: You
sn: You
mail: you@harbourline.lab
roomNumber: 1.14
telephoneNumber: +44 191 498 0114
userPassword: shellschool

dn: cn=scanner,ou=services,dc=harbourline,dc=lab
objectClass: applicationProcess
objectClass: simpleSecurityObject
cn: scanner
description: For the copier. Password: Paper-Jam-66
userPassword: Paper-Jam-66

dn: cn=office,ou=groups,dc=harbourline,dc=lab
objectClass: groupOfNames
cn: office
member: uid=mary,ou=people,dc=harbourline,dc=lab
member: uid=paige,ou=people,dc=harbourline,dc=lab
member: uid=lily,ou=people,dc=harbourline,dc=lab

dn: cn=admins,ou=groups,dc=harbourline,dc=lab
objectClass: groupOfNames
cn: admins
member: uid=martin,ou=people,dc=harbourline,dc=lab
member: uid=owen,ou=people,dc=harbourline,dc=lab

dn: cn=gate,ou=groups,dc=harbourline,dc=lab
objectClass: groupOfNames
cn: gate
member: uid=tyler,ou=people,dc=harbourline,dc=lab
`}}]}},cables:["pc1 sw1","wiki01 sw1","ldap01 sw1"]}},checks:[{id:"base",title:"Every directory has a root. Ask `ldap01` for it: a search with an empty base, only the entry itself, and the attribute `namingContexts`",detail:"The full command is in the lesson, Searching",type:"answer_submitted",prompt:"dc=...",accept:["dc=harbourline,dc=lab","dc=harbourline, dc=lab"],see:{t:"A tree of entries",id:"s-a-tree-of-entries"},near:[{k:"cmd",re:"ldapsearch (?!.*-x)",fl:"",html:"The option <code>-x</code> is missing. Without it, ldapsearch tries another kind of login."},{k:"prog",name:"ldapsearch"}],hints:["The command is <code>ldapsearch</code>. <code>-x</code> means a simple login, <code>-H</code> names the server.","<code>-s base</code> means only this entry, and <code>-b &#39;&#39;</code> is the empty name at the very top.","<code>ldapsearch -x -LLL -H ldap://ldap01 -s base -b &#39;&#39; namingContexts</code> says <strong>dc=harbourline,dc=lab</strong>"],learnHtml:"<strong>LDAP</strong> (Lightweight Directory Access Protocol) asks a <strong>directory</strong>: a data store for people, groups, computers and passwords. Windows domains (Active Directory) speak it as well. The entries form a tree, and the server tells everybody where its root is.",answer:{v:"dc=harbourline,dc=lab"},titleHtml:"Every directory has a root. Ask <code>ldap01</code> for it: a search with an empty base, only the entry itself, and the attribute <code>namingContexts</code>",detailHtml:"The full command is in the lesson, Searching"},{id:"lily",title:"You have not logged in. Search for Lily all the same, with the filter `(uid=lily)`. What is her **room**?",type:"answer_submitted",prompt:"Room",accept:["2.07"],see:{t:"Searching",id:"s-searching"},near:[{k:"ans",v:"2.05",html:"That is where her spare key lies. Look at <code>roomNumber</code>."},{k:"cmd",re:"\\(uid=lily\\)$",fl:"",html:"Did the shell complain? Put the filter into single quotes."}],hints:["<code>-b dc=harbourline,dc=lab</code> begins at the root.","The filter needs quotes, because brackets mean something in the shell: <code>&#39;(uid=lily)&#39;</code>","<code>ldapsearch -x -LLL -H ldap://ldap01 -b dc=harbourline,dc=lab &#39;(uid=lily)&#39;</code> shows roomNumber <strong>2.07</strong>"],learnHtml:"A search needs three things: where to begin (<code>-b</code>), what to look for (the <strong>filter</strong> in round brackets), and which fields to show. You have not said who you are. This is called <strong>anonymous</strong>, and the server answers all the same.",answer:{v:"2.07"},titleHtml:"You have not logged in. Search for Lily all the same, with the filter <code>(uid=lily)</code>. What is her <strong>room</strong>?"},{id:"people",title:"**How many** people are in the directory? They have the class `inetOrgPerson`",type:"answer_submitted",prompt:"Number",accept:["7","seven"],see:{t:"Searching",id:"s-searching"},near:[{k:"ans",v:"14",html:"Each person has two lines. Count only the ones that begin with <code>dn:</code>."},{k:"ans",v:"8",html:"One of them is no person, but a service. Use the filter with inetOrgPerson."}],hints:["The filter is <code>&#39;(objectClass=inetOrgPerson)&#39;</code>, and behind it <code>uid</code>.","<code>grep -c ^dn</code> counts the entries, because each one begins with its DN.","<strong>7</strong> people, you are one of them"],learnHtml:"Each entry has one or more classes, which say what fields it may have. <code>inetOrgPerson</code> is a person in a company. After the filter you can name the fields that you want. So the output stays short.",answer:{v:"7"},titleHtml:"<strong>How many</strong> people are in the directory? They have the class <code>inetOrgPerson</code>"},{id:"admins",title:"Groups are entries, too. Who else besides Martin belongs to the group `admins`?",type:"answer_submitted",prompt:"User name",accept:["owen","Owen Marsh","uid=owen,ou=people,dc=harbourline,dc=lab"],see:{t:"Searching",id:"s-searching"},near:[{k:"ans",v:"martin",html:"He is one of them. Who is the other one?"}],hints:["Groups have a <code>cn</code> (common name). The filter is <code>&#39;(cn=admins)&#39;</code>.","<code>ldapsearch -x -LLL -H ldap://ldap01 -b dc=harbourline,dc=lab &#39;(cn=admins)&#39;</code>","The lines <code>member:</code> name martin and <strong>owen</strong>"],learnHtml:"Groups decide who may do what. Many programs ask the directory: is this user in the group admins? So the list of the administrators is the most interesting one for an attacker, and here he does not even need a password for it.",answer:{v:"owen"},titleHtml:"Groups are entries, too. Who else besides Martin belongs to the group <code>admins</code>?"},{id:"note",title:"People write strange things into the field `description`. Find the entry in which it contains the word `password`. What is it?",type:"answer_submitted",prompt:"Password",accept:["Paper-Jam-66"],exact_case:!0,see:{t:"Searching",id:"s-searching"},near:[{k:"ans",v:"scanner",html:"That is the name of the entry. What is the password?"}],hints:["The filter is <code>&#39;(description=*password*)&#39;</code>.","Capital or small letters do not matter here.","The entry <code>scanner</code> says: Password: <strong>Paper-Jam-66</strong>"],learnHtml:"A star stands for any text: <code>(description=*word*)</code>. In real companies, one often finds passwords in such fields, because somebody thought that only colleagues can see them. Attackers search for exactly this.",answer:{v:"Paper-Jam-66"},titleHtml:"People write strange things into the field <code>description</code>. Find the entry in which it contains the word <code>password</code>. What is it?"},{id:"bind",title:"Now log in as yourself, which LDAP calls a **bind**: `ldapwhoami` with the name `uid=learner,ou=people,dc=harbourline,dc=lab`",detail:"The password is `shellschool`",type:"simulated_state",condition:"ldapLike(ldap01, /^uid=learner,ou=people/)",see:{t:"Bind, the login",id:"s-bind-the-login"},near:[{k:"cmd",re:"-D learner",fl:"",html:"The short name is not enough. The server wants the whole DN: <code>uid=learner,ou=people,dc=harbourline,dc=lab</code>"},{k:"if",cond:"ldap-denied",html:"<code>Invalid credentials</code> means that the name or the password is wrong. Compare the DN letter by letter."}],hints:["<code>ldapwhoami</code> logs in and tells who you are. <code>-D</code> is the name, <code>-W</code> asks for the password.","<code>ldapwhoami -x -H ldap://ldap01 -D uid=learner,ou=people,dc=harbourline,dc=lab -W</code>","Then type <code>shellschool</code>. The answer is your own DN."],learnHtml:"A program that wants to check a password does a <strong>bind</strong> with the full name of the user, the <strong>DN</strong>. If it works, the password is right. This is how one password can open the wiki, the mail and the computer.",answer:{cmds:["ldapwhoami -x -H ldap://ldap01 -D uid=learner,ou=people,dc=harbourline,dc=lab -W"]},titleHtml:"Now log in as yourself, which LDAP calls a <strong>bind</strong>: <code>ldapwhoami</code> with the name <code>uid=learner,ou=people,dc=harbourline,dc=lab</code>",detailHtml:"The password is <code>shellschool</code>"},{id:"wire",title:"The wiki checks passwords in the same way. `/srv/captures/wiki.pcap` was recorded when Paige logged in there. What is her password?",type:"answer_submitted",prompt:"Password",accept:["Blue-Heron-7"],exact_case:!0,see:{t:"Bind, the login",id:"s-bind-the-login"},near:[{k:"ans",v:"paige",html:"That is in the name. The password stands behind it."}],hints:["Open the file in the Packet Viewer. The first LDAP packet is <code>bindRequest</code>.","In the middle pane: LDAP, bindRequest, authentication: simple.","<code>simple: Blue-Heron-7</code>, so the password is <strong>Blue-Heron-7</strong>"],learnHtml:"A simple bind sends name and password as they are. The wiki does this for every login. One recording at the right place, and the passwords of the whole company pass by, one after the other.",answer:{v:"Blue-Heron-7"},titleHtml:"The wiki checks passwords in the same way. <code>/srv/captures/wiki.pcap</code> was recorded when Paige logged in there. What is her password?"},{id:"tls",title:"Log in once more, this time with encryption: the option `-ZZ` starts TLS before the password travels",type:"simulated_state",condition:"ldapLike(ldap01, /^uid=learner,ou=people.* tls$/)",see:{t:"StartTLS and LDAPS",id:"s-starttls-and-ldaps"},near:[{k:"cmd",re:"-ZZ .*ldaps:|ldaps:.*-ZZ",fl:"",html:"Both together do not work. <code>ldaps://</code> is encrypted already, so leave out <code>-ZZ</code>."},{k:"cmd",re:"-Z .*ldap01",fl:"",html:"One Z only asks politely. Take two."}],hints:["The same command as before, with <code>-ZZ</code>.","<code>ldapwhoami -x -ZZ -H ldap://ldap01 -D uid=learner,ou=people,dc=harbourline,dc=lab -W</code>","<code>ldaps://ldap01</code> instead of <code>ldap://</code> works as well, on port 636."],learnHtml:"<code>-Z</code> asks for TLS, and goes on without it if the server refuses. <code>-ZZ</code> <strong>demands</strong> it. Only the second one protects, because somebody in the middle can answer the question with no.",answer:{cmds:["ldapwhoami -x -ZZ -H ldap://ldap01 -D uid=learner,ou=people,dc=harbourline,dc=lab -W"]},titleHtml:"Log in once more, this time with encryption: the option <code>-ZZ</code> starts TLS before the password travels"},{id:"demand",title:"The server must insist on it. On `ldap01`, put the line `security simple_bind=128` into `/etc/ldap/slapd.conf`, above `database`, and restart `slapd`",type:"simulated_state",condition:'progLike(ldap01:slapd, /"simple":(1[0-9][0-9]|2[0-9][0-9])/) && active(ldap01, slapd)',see:{t:"StartTLS and LDAPS",id:"s-starttls-and-ldaps"},near:[{k:"if",cond:"fileLike(ldap01:/etc/ldap/slapd.conf, /^security\\s+.*simple_bind=\\d+/m)",html:"The file is right. Now restart: <code>sudo systemctl restart slapd</code>"},{k:"if",cond:"!active(ldap01, slapd)",html:"slapd does not start. <code>sudo slaptest -f /etc/ldap/slapd.conf</code> shows the line with the mistake."}],hints:["In the window ldap01: <code>sudo nano /etc/ldap/slapd.conf</code>. The line must stand above the line <code>database mdb</code>.","<code>sudo slaptest -f /etc/ldap/slapd.conf</code> checks the file. Then <code>sudo systemctl restart slapd</code>","<code>sudo sed -i &#39;s/^database/security simple_bind=128\\n\\ndatabase/&#39; /etc/ldap/slapd.conf</code>, then restart"],learnHtml:"You cannot check all programs in the company. But you can let the server refuse everything that is not encrypted. <code>simple_bind=128</code> means: no login with less than 128 bits of protection.",answer:{cmds:["[ldap01] sudo sed -i 's/^database/security simple_bind=128\\n\\ndatabase/' /etc/ldap/slapd.conf","[ldap01] sudo slaptest -f /etc/ldap/slapd.conf","[ldap01] sudo systemctl restart slapd"]},titleHtml:"The server must insist on it. On <code>ldap01</code>, put the line <code>security simple_bind=128</code> into <code>/etc/ldap/slapd.conf</code>, above <code>database</code>, and restart <code>slapd</code>"},{id:"proof",title:"Try the login without `-ZZ` again. Which **number** does the error have?",type:"answer_submitted",prompt:"Number",accept:["13","(13)"],see:{t:"StartTLS and LDAPS",id:"s-starttls-and-ldaps"},near:[{k:"ans",v:"49",html:"49 means a wrong name or password. Use <code>shellschool</code>."},{k:"ans",v:"128",html:"That is the strength that you have demanded. Which number has the error?"}],hints:["The same command as in the task Bind, without <code>-ZZ</code>.","The error stands in the first line, the number in brackets.","<code>ldap_bind: Confidentiality required (13)</code>. The number is <strong>13</strong>"],learnHtml:"Now the wiki will not work until somebody switches TLS on there. So in real life: first look into the log to see who still logs in without encryption, then change these programs, and only then close the door.",answer:{v:"13"},titleHtml:"Try the login without <code>-ZZ</code> again. Which <strong>number</strong> does the error have?"},{id:"anonymous",title:"And strangers? In the last rule of `slapd.conf`, everybody (`*`) may read everything. Allow it only to `users`, those who have logged in, and restart",type:"simulated_state",condition:'(progLike(ldap01:slapd, /\\["users","(read|search|compare)"\\]/) && !progLike(ldap01:slapd, /\\["(\\*|anonymous)","(read|search|write)"\\]/) || progLike(ldap01:slapd, /"authc":true/)) && active(ldap01, slapd)',see:{t:"Who may read what",id:"s-who-may-read-what"},near:[{k:"if",cond:"fileLike(ldap01:/etc/ldap/slapd.conf, /by users read/)",html:"The file is right. Now restart: <code>sudo systemctl restart slapd</code>"},{k:"if",cond:'progLike(ldap01:slapd, /"by":\\[\\["\\*","none"\\]\\]/)',html:"Now nobody can read anything, not even your colleagues. It should be <code>by users read</code>."}],hints:["The last rule is <code>access to *</code>, and below it <code>by * read</code>.","Change it to <code>by users read</code>, then restart slapd.","<code>sudo sed -i &#39;s/by \\* read/by users read/&#39; /etc/ldap/slapd.conf</code>, then <code>sudo systemctl restart slapd</code>"],learnHtml:"Rules with <code>access to</code> say <strong>what</strong>, and lines with <code>by</code> say <strong>who</strong> may do <strong>how much</strong>. The first line that fits wins. <code>*</code> is everybody, <code>users</code> are all who have logged in, <code>self</code> is the owner of the entry.",answer:{cmds:["[ldap01] sudo sed -i 's/by \\* read/by users read/' /etc/ldap/slapd.conf","[ldap01] sudo systemctl restart slapd"]},titleHtml:"And strangers? In the last rule of <code>slapd.conf</code>, everybody (<code>*</code>) may read everything. Allow it only to <code>users</code>, those who have logged in, and restart"},{id:"both",title:"Test both sides: search for `(uid=lily)` without a login, then with your login and `-ZZ`",type:"simulated_state",after:"anonymous",condition:"said(/^ldapsearch (?!.*-D ).*uid=lily/, /No such object|authentication required/) && said(/^ldapsearch .*-D .*uid=lily/, /roomNumber/)",see:{t:"Who may read what",id:"s-who-may-read-what"},near:[{k:"if",cond:"ldap-denied",html:"The login was refused. Since your change, it needs <code>-ZZ</code>."}],hints:["First without a login: <code>ldapsearch -x -LLL -H ldap://ldap01 -b dc=harbourline,dc=lab &#39;(uid=lily)&#39;</code>","Then the same with <code>-ZZ -D uid=learner,ou=people,dc=harbourline,dc=lab -W</code>","The second one shows Lily&#39;s entry, the first one shows nothing."],learnHtml:"Strangers hear <code>No such object</code>. The server does not even admit that the tree exists. Colleagues with a password still find each other.",answer:{cmds:["ldapsearch -x -LLL -H ldap://ldap01 -b dc=harbourline,dc=lab '(uid=lily)'","ldapsearch -x -LLL -ZZ -H ldap://ldap01 -D uid=learner,ou=people,dc=harbourline,dc=lab -W -b dc=harbourline,dc=lab '(uid=lily)'"]},titleHtml:"Test both sides: search for <code>(uid=lily)</code> without a login, then with your login and <code>-ZZ</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is a DN in LDAP?",options:["A list of the domain names","The password of the directory","The unique name of an entry, with its path in the tree","The day on which the entry was changed for the last time"],correct:2,explanation:"uid=lily,ou=people,dc=harbourline,dc=lab is read from left to right: from the entry up to the root.",promptHtml:"What is a DN in LDAP?",optionsHtml:["A list of the domain names","The password of the directory","The unique name of an entry, with its path in the tree","The day on which the entry was changed for the last time"],explHtml:"uid=lily,ou=people,dc=harbourline,dc=lab is read from left to right: from the entry up to the root."},{id:"q2",prompt:"What is a simple bind without TLS?",options:["A search without a filter","A login for users without any special rights in the directory","A login in which name and password travel as readable text","A login with a key pair"],correct:2,explanation:"Many printers, wikis and old programs do this from the factory. Each login then gives the password to everybody on the way.",promptHtml:"What is a simple bind without TLS?",optionsHtml:["A search without a filter","A login for users without any special rights in the directory","A login in which name and password travel as readable text","A login with a key pair"],explHtml:"Many printers, wikis and old programs do this from the factory. Each login then gives the password to everybody on the way."},{id:"q3",prompt:"What is the difference between LDAPS and StartTLS?",options:["LDAPS uses port 636 and TLS from the start, StartTLS begins on port 389","LDAPS is only for Windows, StartTLS only for Linux computers and printers","StartTLS needs no certificate","Only LDAPS is encrypted"],correct:0,explanation:"Both protect in the same way, if the client checks the certificate and the server refuses logins without encryption.",promptHtml:"What is the difference between LDAPS and StartTLS?",optionsHtml:["LDAPS uses port 636 and TLS from the start, StartTLS begins on port 389","LDAPS is only for Windows, StartTLS only for Linux computers and printers","StartTLS needs no certificate","Only LDAPS is encrypted"],explHtml:"Both protect in the same way, if the client checks the certificate and the server refuses logins without encryption."},{id:"q4",prompt:"Why do attackers inside a network like to query the directory first?",options:["It lists users, groups and administrators, so they know whom to aim at","It contains all files of the company","It switches the firewall off","It is the fastest server"],correct:0,explanation:"In a Windows domain every normal user may read most of it. So description fields must never contain passwords.",promptHtml:"Why do attackers inside a network like to query the directory first?",optionsHtml:["It lists users, groups and administrators, so they know whom to aim at","It contains all files of the company","It switches the firewall off","It is the fastest server"],explHtml:"In a Windows domain every normal user may read most of it. So description fields must never contain passwords."},{id:"q5",prompt:"A web program builds a filter like `(uid=` + input + `)`. What can go wrong?",options:["The search takes longer for long names","The user gets a new password","With `*` or brackets in the input, somebody can change the meaning of the filter","Nothing, because filters can only read"],correct:2,explanation:"This is LDAP injection. The program must replace special characters, for example `*` by `\\2a`.",promptHtml:"A web program builds a filter like <code>(uid=</code> + input + <code>)</code>. What can go wrong?",optionsHtml:["The search takes longer for long names","The user gets a new password","With <code>*</code> or brackets in the input, somebody can change the meaning of the filter","Nothing, because filters can only read"],explHtml:"This is LDAP injection. The program must replace special characters, for example <code>*</code> by <code>\\2a</code>."}],groups:[{title:"What everybody can read",checks:["base","lily","people","admins","note"]},{title:"Logging in",checks:["bind","wire","tls"]},{title:"The rules of the server",checks:["demand","proof","anonymous","both"]}],walk:`<ol>
<li><code>ldapsearch</code> with <code>-s base -b &#39;&#39;</code> and <code>namingContexts</code></li>
<li><code>ldapsearch</code> with the filter <code>&#39;(uid=lily)&#39;</code></li>
<li>Filter <code>&#39;(objectClass=inetOrgPerson)&#39;</code>, count the entries</li>
<li>Filter <code>&#39;(cn=admins)&#39;</code></li>
<li>Filter <code>&#39;(description=*password*)&#39;</code></li>
<li><code>ldapwhoami -x -H ldap://ldap01 -D ... -W</code></li>
<li>Packet Viewer: <code>wiki.pcap</code>, open the bindRequest</li>
<li><code>ldapwhoami</code> with <code>-ZZ</code></li>
<li>On ldap01: <code>security simple_bind=128</code> above <code>database</code>, <code>slaptest</code>, restart slapd</li>
<li><code>ldapwhoami</code> without <code>-ZZ</code></li>
<li>On ldap01: <code>by users read</code> instead of <code>by * read</code>, restart slapd</li>
<li>The search for Lily, once without and once with a login</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a directory is, and how its entries are named</li>
<li>To search it with filters</li>
<li>What a bind is, and why it needs encryption</li>
<li>What a directory tells strangers, and how to limit it</li>
<li>Where you meet all this again: Active Directory</li>
</ul>
<h2 id="s-a-tree-of-entries">A tree of entries</h2>
<p>A <strong>directory</strong> stores people, groups, computers and their passwords in one place. When you log in to a computer, the wiki or your mail, these programs often ask the same directory. <strong>LDAP</strong> (Lightweight Directory Access Protocol) is the language for it. On Linux the server is often <strong>OpenLDAP</strong> (<code>slapd</code>), in Windows networks it is <strong>Active Directory</strong>.</p>
<p>The entries form a tree:</p>
<pre><code>dc=harbourline,dc=lab
  ou=people
     uid=lily
     uid=paige
  ou=groups
     cn=admins
  ou=services
     cn=scanner
</code></pre>
<p>The full name of an entry is its <strong>DN</strong> (distinguished name), from the entry up to the root: <code>uid=lily,ou=people,dc=harbourline,dc=lab</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Short form</th>
<th>Stands for</th>
</tr>
</thead>
<tbody><tr>
<td><code>dc</code></td>
<td>domain component, a part of the domain name</td>
</tr>
<tr>
<td><code>ou</code></td>
<td>organisational unit, like a folder</td>
</tr>
<tr>
<td><code>cn</code></td>
<td>common name</td>
</tr>
<tr>
<td><code>uid</code></td>
<td>user name</td>
</tr>
</tbody></table></div>
<p>Every entry has a class (<code>objectClass</code>) and fields such as <code>mail</code>, <code>telephoneNumber</code>, <code>member</code>.</p>
<h2 id="s-searching">Searching</h2>
<pre><code>$ ldapsearch -x -LLL -H ldap://ldap01 -b dc=harbourline,dc=lab &#39;(uid=lily)&#39; mail roomNumber
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>-x</code></td>
<td>simple login, or none</td>
</tr>
<tr>
<td><code>-LLL</code></td>
<td>without comments in the output</td>
</tr>
<tr>
<td><code>-H ldap://ldap01</code></td>
<td>the server</td>
</tr>
<tr>
<td><code>-b ...</code></td>
<td>base, where the search begins</td>
</tr>
<tr>
<td><code>-s base</code></td>
<td>only this entry. <code>one</code>: one level below. <code>sub</code>: everything (default)</td>
</tr>
<tr>
<td><code>&#39;(uid=lily)&#39;</code></td>
<td>filter</td>
</tr>
<tr>
<td><code>mail roomNumber</code></td>
<td>only these fields</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Filter</th>
<th>Finds</th>
</tr>
</thead>
<tbody><tr>
<td><code>(uid=lily)</code></td>
<td>exactly this one</td>
</tr>
<tr>
<td><code>(cn=P*)</code></td>
<td>begins with P</td>
</tr>
<tr>
<td><code>(description=*)</code></td>
<td>all that have this field</td>
</tr>
<tr>
<td><code>(&amp;(objectClass=inetOrgPerson)(roomNumber=2*))</code></td>
<td>both conditions</td>
</tr>
<tr>
<td><code>(|(uid=lily)(uid=paige))</code></td>
<td>one of the two</td>
</tr>
<tr>
<td><code>(!(uid=lily))</code></td>
<td>all others</td>
</tr>
</tbody></table></div>
<p>Where the tree begins, the server tells everybody:</p>
<pre><code>$ ldapsearch -x -LLL -H ldap://ldap01 -s base -b &#39;&#39; namingContexts
</code></pre>
<p>Programs that build filters out of user input must replace the characters <code>* ( ) \\</code>. Otherwise an input such as <code>*</code> changes the meaning. This is called <strong>LDAP injection</strong>.</p>
<h2 id="s-bind-the-login">Bind, the login</h2>
<p>A login is called <strong>bind</strong>. There are several kinds:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>What travels</th>
</tr>
</thead>
<tbody><tr>
<td>anonymous</td>
<td>nothing</td>
</tr>
<tr>
<td>simple bind</td>
<td>the DN and the password, <strong>readable</strong></td>
</tr>
<tr>
<td>SASL with Kerberos</td>
<td>a proof, without the password</td>
</tr>
</tbody></table></div>
<p>A program that checks your password mostly does a simple bind with your DN. If the server says yes, the password was right. So the password of the whole company passes through every wiki, printer and door system that is connected. They all need encryption.</p>
<p>One special case: a DN with an <strong>empty</strong> password counts as anonymous by the standard, and that is &quot;successful&quot;. Badly written programs let such users in. OpenLDAP refuses it by default.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Message</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Success</td>
</tr>
<tr>
<td>8</td>
<td>Strong(er) authentication required</td>
</tr>
<tr>
<td>13</td>
<td>Confidentiality required</td>
</tr>
<tr>
<td>32</td>
<td>No such object</td>
</tr>
<tr>
<td>49</td>
<td>Invalid credentials</td>
</tr>
<tr>
<td>50</td>
<td>Insufficient access</td>
</tr>
</tbody></table></div>
<h2 id="s-starttls-and-ldaps">StartTLS and LDAPS</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>StartTLS</th>
<th>LDAPS</th>
</tr>
</thead>
<tbody><tr>
<td>Port</td>
<td>389</td>
<td>636</td>
</tr>
<tr>
<td>Begins</td>
<td>in plain text, then <code>-ZZ</code></td>
<td>with TLS</td>
</tr>
<tr>
<td>Address</td>
<td><code>ldap://ldap01</code></td>
<td><code>ldaps://ldap01</code></td>
</tr>
</tbody></table></div>
<p><code>-Z</code> tries TLS, <code>-ZZ</code> demands it. In <code>/etc/ldap/slapd.conf</code>, the server can demand it from everybody:</p>
<pre><code>security simple_bind=128
</code></pre>
<p>It refuses simple binds with less than 128 bits. But the client has already sent its password then. So the programs must be set correctly as well.</p>
<p>Newer installations of OpenLDAP keep their settings inside the directory itself, under <code>cn=config</code>. The words are similar (<code>olcSecurity</code>, <code>olcAccess</code>). In this lab we use the older file, because it is easier to read.</p>
<h2 id="s-who-may-read-what">Who may read what</h2>
<pre><code>access to attrs=userPassword
        by self write
        by anonymous auth
        by * none
access to *
        by users read
</code></pre>
<p>Read it like this: the field with the password may be changed by its owner, used by others for the login, and seen by nobody. Everything else may be read by all who have logged in.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Who</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>everybody, also strangers</td>
</tr>
<tr>
<td><code>anonymous</code></td>
<td>not logged in</td>
</tr>
<tr>
<td><code>users</code></td>
<td>logged in</td>
</tr>
<tr>
<td><code>self</code></td>
<td>the owner of the entry</td>
</tr>
<tr>
<td><code>dn=&quot;cn=scanner,...&quot;</code></td>
<td>exactly this one</td>
</tr>
</tbody></table></div>
<p>The first rule that fits counts, and in it the first line that fits. After changes: <code>sudo slaptest -f /etc/ldap/slapd.conf</code>, then <code>sudo systemctl restart slapd</code>.</p>
<p><strong>In Active Directory</strong>, anonymous reading is off, but every normal user may read almost everything: names, groups, computers, descriptions. An attacker with one stolen password uses this to find the way to the administrators. So:</p>
<ul>
<li>No passwords in descriptions or comments.</li>
<li>Services get accounts of their own, with few rights and long passwords.</li>
<li>Demand LDAP signing and LDAPS.</li>
<li>Many searches by one user in a short time are a reason for an alarm.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc4511" target="_blank" rel="noopener noreferrer">RFC 4511: LDAP, the protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4515" target="_blank" rel="noopener noreferrer">RFC 4515: Search filters</a></li>
<li><a href="https://www.openldap.org/doc/admin26/access-control.html" target="_blank" rel="noopener noreferrer">OpenLDAP: Access control</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/LDAP_Injection_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP: LDAP Injection Prevention</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"13-rdp-vnc",title:"RDP and VNC: a desktop from far away",summary:"Sit in front of a computer that stands somewhere else. Then see who else could do that, lock the Windows computer at the pier properly, and send VNC through an SSH tunnel.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["rdp","vnc","remote desktop","nla","firewall","port forwarding","brute force","ssh tunnel"],objectives:["Use RDP and VNC with a viewer","Read the warning about a certificate","Explain Network Level Authentication","Limit remote desktops by group and by firewall","Protect VNC with an SSH tunnel"],standards:{mitre_attack:["T1021.001","T1021.005","T1110","T1133"],cwe:["CWE-306","CWE-319"],nist:["SP 800-46"],cis:["Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","remote","pier3","board1","outside1","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Somebody moves the mouse at pier 3",body:"Tyler: I stood in front of the computer at pier 3, and the mouse moved by itself! Then the window with the crane plan was closed. Nobody of us was logged in. Mary says you should look at everything that can be controlled from far away: pier3 and the information board board1.",icon:"report"},net:{me:"pc1",title:"Two screens that can be used from far away",about:"pier3 is a Windows computer, board1 shows the timetable at the entrance. outside1 is your rented server on the internet.",lock:!0,ports:!0,viewer:{list:[["rdp","pier3"],["vnc","board1:1"]]},devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{pier3:"10.20.4.43",board1:"10.20.4.44",outside1:"203.0.113.60"}},pier3:{type:"pc",os:"windows",user:"lily",at:[80,310],ip:"10.20.4.43/24",gw:"10.20.4.1",info:"The Windows computer at pier 3. Several people use it with RDP",cert:{self:!0,cn:"PIER3"},run:[{rdpd:{nla:!1,users:{learner:"shellschool",lily:"Tern-Island-5",tyler:"Grey-Seal-19",crane:"crane"},members:["learner","lily","tyler","crane"],log:[{t:"2026-11-17T15:20:11Z",id:4624,user:"lily",ip:"10.20.4.22",type:10},{t:"2026-11-18T02:10:02Z",id:4625,user:"administrator",ip:"198.51.100.77",type:10},{t:"2026-11-18T02:12:03Z",id:4625,user:"admin",ip:"198.51.100.77",type:10},{t:"2026-11-18T02:14:04Z",id:4625,user:"user",ip:"198.51.100.77",type:10},{t:"2026-11-18T02:16:05Z",id:4625,user:"test",ip:"198.51.100.77",type:10},{t:"2026-11-18T02:18:06Z",id:4625,user:"crane",ip:"198.51.100.77",type:10},{t:"2026-11-18T02:18:31Z",id:4624,user:"crane",ip:"198.51.100.77",type:10},{t:"2026-11-18T07:58:02Z",id:4624,user:"lily",ip:"-",type:2}],screen:{title:"Crane plan",lines:["Pier 3, Wednesday","06:00  Ardent Tern   crane 1","11:30  Kestrel       crane 2","Code of the cabin: 5518"]}}}]},board1:{type:"server",at:[220,330],ip:"10.20.4.44/24",gw:"10.20.4.1",info:"The information board at the entrance. A Linux computer with VNC",run:[{vncd:{pass:"pier4",screen:{title:"Timetable",lines:["Ferry to the north   12:30","Ferry to the south   19:45"]}}}]},sw1:{type:"switch",at:[220,195]},r1:{type:"router",at:[360,195],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:{out:"eth1",fwd:[{proto:"tcp",port:3389,to:"10.20.4.43",tport:3389}]},info:"The router. In 2020 somebody opened port 3389 to pier3, for working from home"},isp:{type:"router",at:[490,195],ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.57/29"}},info:"The internet"},outside1:{type:"server",at:[610,195],ip:"203.0.113.60/29",gw:"203.0.113.57",info:"Your rented server on the internet"}},cables:["pc1 sw1","pier3 sw1","board1 sw1","sw1 r1:eth0","r1:eth1 isp:eth0","outside1 isp:eth1"]}},checks:[{id:"scan",title:"Which computers in the office can be controlled from far away? Look for the ports 3389 (RDP) and 5901 (VNC). Which one offers **VNC**?",type:"answer_submitted",prompt:"Name",accept:["board1","10.20.4.44"],see:{t:"Two protocols for a desktop",id:"s-two-protocols-for-a-desktop"},near:[{k:"ans",v:"pier3",html:"That one has port 3389, which is RDP. Who has 5901?"}],hints:["<code>nmap -p 3389,5901 --open 10.20.4.0/24</code>","The line <code>Nmap scan report for</code> names the computer, the ports stand below it.","Port 5901 is open on <strong>board1</strong>"],learnHtml:"<strong>RDP</strong> (Remote Desktop Protocol) belongs to Windows and uses port 3389. <strong>VNC</strong> exists for all systems. Its port is 5900 plus the number of the screen, so screen 1 is 5901. Whoever finds such a port has found a keyboard and a mouse.",answer:{v:"board1"},titleHtml:"Which computers in the office can be controlled from far away? Look for the ports 3389 (RDP) and 5901 (VNC). Which one offers <strong>VNC</strong>?"},{id:"cert",title:"Open the **Remote Viewer** and connect to `pier3` with RDP. Before anything else it shows a warning about the certificate. For which **name** was it made?",type:"answer_submitted",prompt:"Name",accept:["PIER3"],see:{t:"Using a viewer",id:"s-using-a-viewer"},near:[{k:"ans",v:"pier3.harbourline.lab",html:"So it would be with a certificate of the company. What does the window show?"},{k:"if",cond:"rv.stage == cert",html:"Read the line with the name in the certificate."}],hints:["Open the Remote Viewer on the desktop. pier3 is in the list of saved computers.","Read the warning. It contains the name for which the certificate was made.","The name in the certificate is <strong>PIER3</strong>"],learnHtml:"RDP encrypts with TLS, and the server shows a certificate, like a website. Windows makes one for itself. Nobody has confirmed it, so the client asks you. The question is the same as with SSH: do you really know who is at the other end?",answer:{v:"PIER3"},titleHtml:"Open the <strong>Remote Viewer</strong> and connect to <code>pier3</code> with RDP. Before anything else it shows a warning about the certificate. For which <strong>name</strong> was it made?"},{id:"rdp",title:"You know this computer, and you are in your own network, so you may go on. Sign in as `learner` with the password `shellschool`",type:"simulated_state",condition:"rv.on.pier3",see:{t:"Using a viewer",id:"s-using-a-viewer"},near:[{k:"if",cond:"rv.cert == refused",html:"You have refused the certificate. Connect again, and this time go on."},{k:"if",cond:"rv.signin == pier3",html:"You see the sign-in screen. The user name is <code>learner</code>."}],hints:["Accept the certificate for this connection.","User name <code>learner</code>, password <code>shellschool</code>, then Sign in.","Remote Viewer, <code>pier3</code>, RDP, connect, accept the certificate, <code>learner</code>, <code>shellschool</code>"],learnHtml:"After the login you sit in front of the other computer. Everything that you type runs there. If it is not your own account, the person sitting there is logged out or sees what you do.",answer:{steps:["Remote Viewer, <code>pier3</code>, RDP, connect, accept the certificate, <code>learner</code>, <code>shellschool</code>"]},titleHtml:"You know this computer, and you are in your own network, so you may go on. Sign in as <code>learner</code> with the password <code>shellschool</code>"},{id:"outside",title:"Now from the other side. Can your rented server `outside1` reach the desktop at pier 3 through the internet? Our router has the address `203.0.113.2`. Test port 3389 there with `nc -zv`",type:"simulated_state",condition:"nc-open == 3389",see:{t:"Who else can reach it",id:"s-who-else-can-reach-it"},near:[{k:"cmd",re:"10\\.20\\.4\\.43",fl:"",html:"This address exists only inside the office. From the internet you see only the router, <code>203.0.113.2</code>."}],hints:["In the window outside1: <code>nc -zv</code> tests if a port is open.","The address is the one of our router, not the one of pier3.","<code>nc -zv 203.0.113.2 3389</code>"],learnHtml:"A port that is open in the router is open for the whole world. Search engines for devices list hundreds of thousands of such desktops. It usually takes less than an hour until the first attempt to log in.",answer:{cmds:["[outside1] nc -zv 203.0.113.2 3389"]},titleHtml:"Now from the other side. Can your rented server <code>outside1</code> reach the desktop at pier 3 through the internet? Our router has the address <code>203.0.113.2</code>. Test port 3389 there with <code>nc -zv</code>"},{id:"guest",title:"Look into the event log Security of `pier3`. The number **4625** stands for a failed logon. From which **address** did they come last night?",detail:"The command is in the lesson, Reading the event log",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"Reading the event log",id:"s-reading-the-event-log"},near:[{k:"ans",v:"10.20.4.22",html:"That one is from the office, and it was successful. Look only at the events with the number 4625."},{k:"cmd",re:"wevtutil qe security ?$",fl:"",html:"Without <code>/f:text</code> the output is hard to read. Add it, and a query with <code>/q:</code>."}],hints:["In the window pier3. The query is <code>*[System[(EventID=4625)]]</code>","<code>wevtutil qe Security /q:&quot;*[System[(EventID=4625)]]&quot; /f:text</code>","The line <code>Source Network Address</code> shows <strong>198.51.100.77</strong>"],learnHtml:"Windows writes every logon into the event log <strong>Security</strong>. <code>wevtutil</code> reads it in the command line, the program Event Viewer in a window. Each kind of event has a number.",answer:{v:"198.51.100.77"},titleHtml:"Look into the event log Security of <code>pier3</code>. The number <strong>4625</strong> stands for a failed logon. From which <strong>address</strong> did they come last night?",detailHtml:"The command is in the lesson, Reading the event log"},{id:"account",title:"At 02:18 the stranger was successful (number **4624**). With which **account**?",type:"answer_submitted",prompt:"User name",accept:["crane"],see:{t:"Reading the event log",id:"s-reading-the-event-log"},near:[{k:"ans",v:"lily",html:"She has logged on as well, but at other times, and from the office."},{k:"ans",v:"administrator",html:"This was only tried. Look at the events with the number 4624."}],hints:["The same command, with the other number.","<code>wevtutil qe Security /q:&quot;*[System[(EventID=4624)]]&quot; /f:text</code>","At 02:18:31, the Account Name is <strong>crane</strong>"],learnHtml:"Five attempts with popular names, and the fifth name was a hit. The time also fits what Tyler has seen: somebody has moved the mouse. From now on this is an <strong>incident</strong>, and you would call Martin before you change anything.",answer:{v:"crane"},titleHtml:"At 02:18 the stranger was successful (number <strong>4624</strong>). With which <strong>account</strong>?"},{id:"group",title:"This account belongs to nobody, and its password was the same as its name. Take `crane` out of the group **Remote Desktop Users** on `pier3`",type:"simulated_state",condition:"nomember(pier3, crane) && member(pier3, lily)",see:{t:"Who may sign in",id:"s-who-may-sign-in"},near:[{k:"if",cond:"!member(pier3, lily)",html:"You have taken out Lily as well. She needs it: <code>net localgroup &quot;Remote Desktop Users&quot; lily /add</code>"},{k:"cmd",re:"net user crane \\/delete",fl:"",html:"Deleting the account comes later, when Martin has looked at it. First take away the remote access."}],hints:["<code>net localgroup &quot;Remote Desktop Users&quot;</code> shows the members.","With a name and <code>/delete</code> at the end, this one is taken out.","<code>net localgroup &quot;Remote Desktop Users&quot; crane /delete</code>"],learnHtml:"Not every user of a computer may use its remote desktop. The members of the group <strong>Remote Desktop Users</strong> may, and the administrators. This list should be short, without shared accounts.",answer:{cmds:['[pier3] net localgroup "Remote Desktop Users" crane /delete']},titleHtml:"This account belongs to nobody, and its password was the same as its name. Take <code>crane</code> out of the group <strong>Remote Desktop Users</strong> on <code>pier3</code>"},{id:"nla",title:"Demand the login **before** the desktop appears: set `UserAuthentication` to 1 in the registry of `pier3`",detail:"The path is in the lesson, Network Level Authentication",type:"simulated_state",condition:"reg(pier3, nla, 1)",see:{t:"Network Level Authentication",id:"s-network-level-authentication"},near:[{k:"cmd",re:'reg add .*Terminal Server"',fl:"",html:"That is the folder above. The value belongs into <code>Terminal Server\\WinStations\\RDP-Tcp</code>."},{k:"cmd",re:"^reg query",fl:"",html:"That only shows the value. To change it, use <code>reg add</code>."}],hints:["The value stands in the registry under <code>HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp</code>.","<code>reg add &quot;...path...&quot; /v UserAuthentication /t REG_DWORD /d 1 /f</code>","<code>reg add &quot;HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp&quot; /v UserAuthentication /t REG_DWORD /d 1 /f</code>"],learnHtml:"You have seen the sign-in screen <strong>before</strong> you gave a password. So does every stranger, and the server has already done a lot of work for him. With <strong>NLA</strong>, the login comes first.",answer:{cmds:['[pier3] reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp" /v UserAuthentication /t REG_DWORD /d 1 /f']},titleHtml:"Demand the login <strong>before</strong> the desktop appears: set <code>UserAuthentication</code> to 1 in the registry of <code>pier3</code>",detailHtml:"The path is in the lesson, Network Level Authentication"},{id:"firewall",title:"And nobody from the internet should even see this port. Limit the firewall rule of `pier3` to the office, `10.20.4.0/24`",type:"simulated_state",condition:"noreach(outside1, 203.0.113.2, 3389) && reach(pc1, pier3, 3389)",see:{t:"Who else can reach it",id:"s-who-else-can-reach-it"},near:[{k:"if",cond:"noreach(pc1, pier3, 3389)",html:"Now not even the office gets in. The address is <code>10.20.4.0/24</code>."},{k:"cmd",re:"action=block",fl:"",html:"That closes the port for everybody. Limit the rule with <code>remoteip=</code> instead."}],hints:["The rule is called <code>Remote Desktop - User Mode (TCP-In)</code>.","<code>netsh advfirewall firewall set rule name=&quot;...&quot; new remoteip=10.20.4.0/24</code>","<code>netsh advfirewall firewall set rule name=&quot;Remote Desktop - User Mode (TCP-In)&quot; new remoteip=10.20.4.0/24</code>"],learnHtml:"The best login is the one that a stranger never sees. The rule in the Windows firewall allows port 3389 for everybody. You limit it to the addresses of the office. Later, Martin should also remove the opening in the router.",answer:{cmds:['[pier3] netsh advfirewall firewall set rule name="Remote Desktop - User Mode (TCP-In)" new remoteip=10.20.4.0/24']},titleHtml:"And nobody from the internet should even see this port. Limit the firewall rule of <code>pier3</code> to the office, <code>10.20.4.0/24</code>"},{id:"board",title:"Now the information board. Connect to `board1:1` with VNC. The password is `pier4`",type:"simulated_state",condition:"rv.on.board1",see:{t:"Using a viewer",id:"s-using-a-viewer"},near:[{k:"if",cond:'rv.error == "Authentication failure"',html:"Wrong password. It is <code>pier4</code>."},{k:"if",cond:"rv.error",html:"It must be VNC, not RDP, and the computer is called <code>board1:1</code>."}],hints:["In the Remote Viewer, choose VNC and the computer <code>board1:1</code>.","<code>:1</code> is the number of the screen.","VNC, <code>board1:1</code>, password <code>pier4</code>"],learnHtml:"VNC sends pictures of the screen, and back come keys and mouse movements. The classic password has eight characters at most, and there is no user name. So everybody with this password is the same person.",answer:{steps:["VNC, <code>board1:1</code>, password <code>pier4</code>"]},titleHtml:"Now the information board. Connect to <code>board1:1</code> with VNC. The password is <code>pier4</code>"},{id:"local",title:"VNC does not encrypt what you type and see there. Let the server listen only on its own `localhost`: `/etc/tigervnc/vncserver-config-defaults` on `board1`, then restart `tigervncserver@:1`",type:"simulated_state",condition:"listen(board1, 5901, 127.0.0.1) && noreach(pc1, board1, 5901)",see:{t:"VNC through a tunnel",id:"s-vnc-through-a-tunnel"},near:[{k:"if",cond:'fileLike(board1:/etc/tigervnc/vncserver-config-defaults, /^\\s*\\$localhost\\s*=\\s*"yes"/m)',html:"The file is right. Now <code>sudo systemctl restart tigervncserver@:1</code>"},{k:"if",cond:"nolisten(board1, 5901)",html:"VNC does not run at all. <code>sudo systemctl restart tigervncserver@:1</code>"}],hints:["In the file, the line <code># $localhost = &quot;yes&quot;;</code> is only a comment. Remove the <code>#</code> and the space.","Then <code>sudo systemctl restart tigervncserver@:1</code>, and check with <code>ss -tln</code>.","<code>sudo sed -i &#39;s/^# \\($localhost = \\)/\\1/&#39; /etc/tigervnc/vncserver-config-defaults</code>, then restart"],learnHtml:"Without encryption, everybody on the way sees the screen and every key. The simplest solution: VNC talks only to its own computer, and SSH brings you there.",answer:{cmds:["[board1] sudo sed -i 's/^# \\($localhost = \\)/\\1/' /etc/tigervnc/vncserver-config-defaults","[board1] sudo systemctl restart tigervncserver@:1"]},titleHtml:"VNC does not encrypt what you type and see there. Let the server listen only on its own <code>localhost</code>: <code>/etc/tigervnc/vncserver-config-defaults</code> on <code>board1</code>, then restart <code>tigervncserver@:1</code>"},{id:"tunnel",title:"Reach it through SSH instead: open a tunnel from your port 5901 to `localhost:5901` on `board1`, and connect the Remote Viewer to `localhost:5901` with VNC",type:"simulated_state",after:"local",condition:"forwarded(pc1, 5901, 5901) && rv.on.localhost",see:{t:"VNC through a tunnel",id:"s-vnc-through-a-tunnel"},near:[{k:"if",cond:"listen(pc1, 5901)",html:"The tunnel is open. Now connect the Remote Viewer to <code>localhost:5901</code>, with VNC."},{k:"if",cond:"rv.error",html:"Do you connect to <code>localhost:5901</code>? <code>board1:1</code> is closed now."}],hints:["In your terminal: <code>ssh -f -N -L 5901:localhost:5901 board1</code>","Then in the Remote Viewer: VNC, and as computer <code>localhost:5901</code>.","First the ssh command, then VNC to <code>localhost:5901</code>, password <code>pier4</code>"],learnHtml:"The door on board1 is closed for you, too. SSH opens a small door on <strong>your</strong> computer, and everything that goes in comes out at <code>localhost:5901</code> of board1, encrypted on the way.",answer:{cmds:["ssh -f -N -L 5901:localhost:5901 board1"]},titleHtml:"Reach it through SSH instead: open a tunnel from your port 5901 to <code>localhost:5901</code> on <code>board1</code>, and connect the Remote Viewer to <code>localhost:5901</code> with VNC"}],flags:[],quiz:[{id:"q1",prompt:"What does Network Level Authentication (NLA) change?",options:["Everybody may sign in without a password from inside the network","The picture gets sharper","It allows only cables, no Wi-Fi","You sign in before the server builds up a desktop"],correct:3,explanation:"Without NLA, every stranger gets as far as the sign-in screen, and holes in the program before the login can be used, such as BlueKeep in 2019.",promptHtml:"What does Network Level Authentication (NLA) change?",optionsHtml:["Everybody may sign in without a password from inside the network","The picture gets sharper","It allows only cables, no Wi-Fi","You sign in before the server builds up a desktop"],explHtml:"Without NLA, every stranger gets as far as the sign-in screen, and holes in the program before the login can be used, such as BlueKeep in 2019."},{id:"q2",prompt:"Somebody must work on an office computer from home. What is the best way?",options:["Send the password by mail every morning and change it in the evening","First a VPN or a gateway with a second factor, then RDP","Open port 3389 in the router","Open another port, such as 33890"],correct:1,explanation:"Open RDP ports are found within minutes, on every port number. Many cases of ransomware began in exactly this way.",promptHtml:"Somebody must work on an office computer from home. What is the best way?",optionsHtml:["Send the password by mail every morning and change it in the evening","First a VPN or a gateway with a second factor, then RDP","Open port 3389 in the router","Open another port, such as 33890"],explHtml:"Open RDP ports are found within minutes, on every port number. Many cases of ransomware began in exactly this way."},{id:"q3",prompt:"What is special about the classic VNC password?",options:["It is the same as the password of the user on this computer","It is sent in plain text","Only the first 8 characters count","It must contain a picture"],correct:2,explanation:"The method VncAuth is from the 1990s. It hides the password with a calculation, but everything after it, the picture and the keys, is not encrypted.",promptHtml:"What is special about the classic VNC password?",optionsHtml:["It is the same as the password of the user on this computer","It is sent in plain text","Only the first 8 characters count","It must contain a picture"],explHtml:"The method VncAuth is from the 1990s. It hides the password with a calculation, but everything after it, the picture and the keys, is not encrypted."},{id:"q4",prompt:"The RDP client warns: the certificate is not from a trusted authority. When may you go on?",options:["When the wallpaper looks right","Always, the warning means nothing","Never, the computer is infected","When you know the computer and the way to it, or have compared the fingerprint"],correct:3,explanation:"Windows makes such a certificate for itself. In a company, one of the own authority is better, so that a warning is really a warning.",promptHtml:"The RDP client warns: the certificate is not from a trusted authority. When may you go on?",optionsHtml:["When the wallpaper looks right","Always, the warning means nothing","Never, the computer is infected","When you know the computer and the way to it, or have compared the fingerprint"],explHtml:"Windows makes such a certificate for itself. In a company, one of the own authority is better, so that a warning is really a warning."},{id:"q5",prompt:"In the event log you see 4625 four hundred times and then one 4624, all from the same address. What does it tell you?",options:["The computer has been restarted four hundred times by an update","The log is full","Somebody has guessed passwords, and one was right","A user has forgotten his password and then remembered it"],correct:2,explanation:"4625 is a failed logon, 4624 a successful one. Now it is an incident: take the computer off the network, change the password, and look what was done there.",promptHtml:"In the event log you see 4625 four hundred times and then one 4624, all from the same address. What does it tell you?",optionsHtml:["The computer has been restarted four hundred times by an update","The log is full","Somebody has guessed passwords, and one was right","A user has forgotten his password and then remembered it"],explHtml:"4625 is a failed logon, 4624 a successful one. Now it is an incident: take the computer off the network, change the password, and look what was done there."}],groups:[{title:"A desktop in a window",checks:["scan","cert","rdp","outside"]},{title:"Traces of a stranger",checks:["guest","account"]},{title:"Locking the door",checks:["group","nla","firewall"]},{title:"VNC",checks:["board","local","tunnel"]}],walk:`<ol>
<li><code>nmap -p 3389,5901 --open 10.20.4.0/24</code></li>
<li>Remote Viewer: RDP to <code>pier3</code>, read the warning</li>
<li>Go on, and sign in as <code>learner</code></li>
<li>On outside1: <code>nc -zv 203.0.113.2 3389</code></li>
<li>On pier3: <code>wevtutil</code> with the EventID 4625</li>
<li>The same with 4624</li>
<li><code>net localgroup &quot;Remote Desktop Users&quot; crane /delete</code></li>
<li><code>reg add</code> for <code>UserAuthentication</code></li>
<li><code>netsh advfirewall</code> with <code>new remoteip=</code></li>
<li>Remote Viewer: VNC to <code>board1:1</code></li>
<li>On board1: <code>$localhost</code>, restart <code>tigervncserver@:1</code></li>
<li>The SSH tunnel, then VNC to <code>localhost:5901</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To use a Windows computer with RDP and a Linux computer with VNC</li>
<li>What the warning about the certificate means</li>
<li>To find uninvited guests in the event log of Windows</li>
<li>To lock RDP with groups, NLA and the firewall</li>
<li>To send VNC through an SSH tunnel</li>
</ul>
<h2 id="s-two-protocols-for-a-desktop">Two protocols for a desktop</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>RDP</th>
<th>VNC</th>
</tr>
</thead>
<tbody><tr>
<td>Comes from</td>
<td>Microsoft, 1998</td>
<td>a research lab in Cambridge, 1990s</td>
</tr>
<tr>
<td>Port</td>
<td>3389 (TCP and UDP)</td>
<td>5900 + screen: <code>:1</code> is 5901</td>
</tr>
<tr>
<td>Sends</td>
<td>drawing commands, pictures, sound, files</td>
<td>pictures of the screen</td>
</tr>
<tr>
<td>Login</td>
<td>user name and password</td>
<td>only a password, 8 characters at most</td>
</tr>
<tr>
<td>Encryption</td>
<td>TLS</td>
<td>none in the classic version</td>
</tr>
<tr>
<td>Who sits there</td>
<td>gets a session of his own</td>
<td>everybody shares one screen</td>
</tr>
</tbody></table></div>
<p>Many programs for help from far away have a protocol of their own. The questions stay the same: who may connect, from where, and can somebody read along?</p>
<h2 id="s-using-a-viewer">Using a viewer</h2>
<p>The <strong>Remote Viewer</strong> in this lab works like the usual clients: choose the protocol, type the name of the computer, connect.</p>
<p>With RDP, a warning about the certificate often comes first. Windows makes a certificate for itself, and nobody has confirmed it. The name in it should be the name of the computer. Go on only if you know the computer and the network. In a company, the computers get certificates of its own authority. Then a warning is really a warning.</p>
<p>What RDP can also do: share the clipboard, printers and <strong>drives</strong>. A foreign or infected server can reach the drives that you share. Switch off what you do not need.</p>
<h2 id="s-who-else-can-reach-it">Who else can reach it</h2>
<p>An open port 3389 on the internet is found within minutes. After that, programs try names and passwords day and night. Another port number helps little, because scanners look at all of them. Many cases of ransomware began with a guessed RDP password.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td>Router</td>
<td>no port forwarding to 3389</td>
</tr>
<tr>
<td>Way from outside</td>
<td>VPN, or a Remote Desktop Gateway, with a second factor</td>
</tr>
<tr>
<td>Firewall of the computer</td>
<td>only addresses that need it</td>
</tr>
<tr>
<td>Group</td>
<td>only people who need it</td>
</tr>
<tr>
<td>Password</td>
<td>long, and a lock after some wrong attempts</td>
</tr>
</tbody></table></div>
<p>The rule of the Windows firewall:</p>
<pre><code>netsh advfirewall firewall show rule name=&quot;Remote Desktop - User Mode (TCP-In)&quot;
netsh advfirewall firewall set rule name=&quot;Remote Desktop - User Mode (TCP-In)&quot; new remoteip=10.20.4.0/24
</code></pre>
<h2 id="s-reading-the-event-log">Reading the event log</h2>
<pre><code>wevtutil qe Security /q:&quot;*[System[(EventID=4625)]]&quot; /f:text
</code></pre>
<p><code>qe</code> means query events, <code>/c:5</code> shows only five, <code>/rd:true</code> begins with the newest, <code>/f:text</code> makes it readable.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>4624</td>
<td>logon was successful</td>
</tr>
<tr>
<td>4625</td>
<td>logon failed</td>
</tr>
<tr>
<td>4634</td>
<td>logged off</td>
</tr>
<tr>
<td>4825</td>
<td>login right, but no right for Remote Desktop</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Logon type</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>2</td>
<td>at the computer itself</td>
</tr>
<tr>
<td>3</td>
<td>over the network</td>
</tr>
<tr>
<td>10</td>
<td>Remote Desktop</td>
</tr>
</tbody></table></div>
<p>With NLA, the password is checked before the desktop session begins, so an attempt over RDP can also appear with type 3. Search for the number of the event and the address, not only for type 10.</p>
<p><code>Source Network Address</code> tells from where. Look for many 4625 in a short time, and above all for a 4624 from the same address afterwards. <code>quser</code> shows who is logged in at the moment.</p>
<h2 id="s-who-may-sign-in">Who may sign in</h2>
<pre><code>net localgroup &quot;Remote Desktop Users&quot;
net localgroup &quot;Remote Desktop Users&quot; crane /delete
net localgroup &quot;Remote Desktop Users&quot; lily /add
</code></pre>
<p>Administrators may always sign in, even if they are not in this list. Shared accounts such as <code>crane</code>, <code>scan</code> or <code>test</code> are popular targets: the password is short, everybody knows it, and nobody feels responsible.</p>
<h2 id="s-network-level-authentication">Network Level Authentication</h2>
<p>Without <strong>NLA</strong>, the server first starts a session with a sign-in screen, and then asks for the password. So every stranger can use its resources and reach program code. In 2019, a hole in this part called <strong>BlueKeep</strong> needed no password at all.</p>
<p>With NLA, the client proves the login before the session begins. It is a value in the registry:</p>
<pre><code>reg query &quot;HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp&quot; /v UserAuthentication
reg add &quot;HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp&quot; /v UserAuthentication /t REG_DWORD /d 1 /f
</code></pre>
<p>1 is on, 0 is off. In the settings of Windows it is a checkbox under Remote Desktop. It is on by default today.</p>
<h2 id="s-vnc-through-a-tunnel">VNC through a tunnel</h2>
<p>The classic method <strong>VncAuth</strong> does not send the password itself, but it counts only the first 8 characters. After that, everything travels without encryption: the picture and all keys. Some servers know better types (<code>TLSVnc</code>, <code>X509Plain</code>). You never know if the client on the other side can do them.</p>
<p>The safe and simple way:</p>
<ol>
<li>The VNC server listens only on its own computer. For TigerVNC, in <code>/etc/tigervnc/vncserver-config-defaults</code>: <code>$localhost = &quot;yes&quot;;</code></li>
<li><code>sudo systemctl restart tigervncserver@:1</code>. On other systems the service is called <code>vncserver@:1</code>.</li>
<li>On your computer: <code>ssh -f -N -L 5901:localhost:5901 board1</code></li>
<li>Connect the viewer to <code>localhost:5901</code>.</li>
</ol>
<p>SSH checks who you are, encrypts everything, and writes a log. From outside, port 5901 is not visible any more.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/remote/understanding-remote-desktop-protocol" target="_blank" rel="noopener noreferrer">Microsoft: Understanding the Remote Desktop Protocol</a></li>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625" target="_blank" rel="noopener noreferrer">Microsoft: Event 4625, an account failed to log on</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6143" target="_blank" rel="noopener noreferrer">RFC 6143: The Remote Framebuffer Protocol (VNC)</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/46/r2/final" target="_blank" rel="noopener noreferrer">NIST SP 800-46: Guide to Enterprise Telework and Remote Access Security</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"14-ntp-syslog",title:"NTP and syslog: the right time, in one place",summary:"Two quiet services decide if you can explain an attack afterwards. Repair a clock, choose time servers that cannot fool you, and bring all logs to a computer that the intruder cannot reach.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["ntp","chrony","stratum","syslog","rsyslog","log server","timeline","forensics"],objectives:["Read the state of a clock with chronyc","Set up several time servers","Send and receive log messages over the network","Compare UDP TCP and TLS for logs","Put events of several computers into one order"],standards:{mitre_attack:["T1685.005","T1685.006","T1070.006"],cwe:["CWE-778","CWE-223"],nist:["SP 800-92"],cis:["Control 8"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","web01","log01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"The thief came before he was there",body:"Owen: I try to understand last night. The firewall says that the stranger came at 02:18. But on web01 he deleted files at 02:11, seven minutes BEFORE he arrived. That cannot be! And half of the log of web01 is missing. Please bring order into this, so that it does not happen again.",icon:"report"},files:[{path:"/home/learner/night",dir:!0},{path:"/home/learner/night/firewall.log",content:`Nov 18 02:16:05 fw1 firewall: ACCEPT tcp 198.51.100.77 to 10.20.4.20 port 80
Nov 18 02:17:44 fw1 firewall: DROP tcp 198.51.100.77 to 10.20.4.20 port 22
Nov 18 02:18:31 fw1 firewall: ACCEPT tcp 198.51.100.77 to 10.20.4.20 port 80
Nov 18 02:24:12 fw1 firewall: DROP tcp 198.51.100.77 to 10.20.4.20 port 3306
`},{path:"/home/learner/night/web01.log",content:`Nov 18 02:09:01 web01 CRON[4410]: (root) CMD (run-parts /etc/cron.hourly)
Nov 18 02:11:40 web01 sudo: www-data : COMMAND=/usr/bin/rm /var/log/nginx/access.log
Nov 18 02:17:01 web01 CRON[4502]: (root) CMD (run-parts /etc/cron.hourly)
`}],net:{me:"pc1",title:"Clocks and logs",about:"ntp1, ntp2 and ntp3 tell the time. log01 shall collect the logs of all.",lock:!0,ports:!0,captures:[{path:"/srv/captures/syslog.pcap",on:"log01:eth0",at:"2026-11-18T09:02:00Z",run:["[fw1] logger -n 10.20.4.14 -P 514 -d -t firewall -p auth.warning 'DROP tcp 198.51.100.77 to 10.20.4.20 port 22'"]}],devices:{pc1:{type:"pc",at:[80,60],ip:"10.20.4.21/24",info:"Your computer",hosts:{web01:"10.20.4.20",log01:"10.20.4.14",ntp1:"10.20.4.3",ntp2:"10.20.4.4",ntp3:"10.20.4.5"}},fw1:{type:"server",at:[80,330],ip:"10.20.4.254/24",info:"The firewall. It already sends its messages to log01",hosts:{log01:"10.20.4.14"}},sw1:{type:"switch",at:[250,195]},web01:{type:"server",at:[420,60],ip:"10.20.4.20/24",info:"The web server. Its clock is wrong",hosts:{log01:"10.20.4.14",ntp1:"10.20.4.3",ntp2:"10.20.4.4",ntp3:"10.20.4.5"},skew:-437,run:["chronyd","rsyslogd"],services:{http:!0,ssh:!0},linux:{files:[{path:"/etc/chrony/chrony.conf",owner:"root",age:700,content:`# Welcome to the chrony configuration file. See chrony.conf(5).

# 2024: the old time server, switched off since the move
server 10.20.4.77 iburst

keyfile /etc/chrony/chrony.keys
driftfile /var/lib/chrony/chrony.drift
maxupdateskew 100.0
rtcsync
makestep 1 3
`},{path:"/etc/rsyslog.d/50-tls.conf.off",owner:"root",content:`# Sends everything to log01 with TLS. Rename the file to 50-tls.conf to switch it on
global(DefaultNetstreamDriverCAFile="/etc/ssl/certs/harbourline-ca.pem")
*.* action(type="omfwd" target="log01" port="6514" protocol="tcp"
    StreamDriver="gtls" StreamDriverMode="1"
    StreamDriverAuthMode="x509/name" StreamDriverPermittedPeers="log01.harbourline.lab")
`}]}},log01:{type:"server",at:[420,330],ip:"10.20.4.14/24",info:"The new log server. It does not listen yet",run:["rsyslogd"],services:{ssh:!0},linux:{files:[{path:"/etc/rsyslog.d/50-tls.conf.off",owner:"root",content:`# Receives logs with TLS on port 6514. Rename the file to 50-tls.conf to switch it on
global(DefaultNetstreamDriver="gtls"
       DefaultNetstreamDriverCAFile="/etc/ssl/certs/harbourline-ca.pem"
       DefaultNetstreamDriverCertFile="/etc/ssl/certs/log01.pem"
       DefaultNetstreamDriverKeyFile="/etc/ssl/private/log01.key")
module(load="imtcp" StreamDriver.Name="gtls" StreamDriver.Mode="1" StreamDriver.AuthMode="anon")
input(type="imtcp" port="6514")
`}]}},ntp1:{type:"server",at:[590,60],ip:"10.20.4.3/24",info:"A time server",run:[{chronyd:{stratum:2,ref:"192.0.2.10"}}],linux:{files:[{path:"/etc/chrony/chrony.conf",content:`local stratum 2
allow 10.20.4.0/24
`}]}},ntp2:{type:"server",at:[590,195],ip:"10.20.4.4/24",info:"A time server",run:[{chronyd:{stratum:2,ref:"192.0.2.11"}}],linux:{files:[{path:"/etc/chrony/chrony.conf",content:`local stratum 2
allow 10.20.4.0/24
`}]}},ntp3:{type:"server",at:[590,330],ip:"10.20.4.5/24",info:"A time server",run:[{chronyd:{stratum:2,ref:"192.0.2.12",off:312}}],linux:{files:[{path:"/etc/chrony/chrony.conf",content:`local stratum 2
allow 10.20.4.0/24
`}]}}},cables:["pc1 sw1","fw1 sw1","web01 sw1","log01 sw1","ntp1 sw1","ntp2 sw1","ntp3 sw1"]}},checks:[{id:"compare",title:"Type `date` in your own terminal, and then in the window `web01`. By how many **minutes** is the clock of web01 wrong? Leave out the seconds",type:"answer_submitted",prompt:"Number",accept:["7","7 minutes","-7","437","437 seconds"],see:{t:"Why the time matters",id:"s-why-the-time-matters"},near:[{k:"ans",v:"8",html:"Count the seconds as well: 09:14:06 and 09:06:49 are only 7 minutes and 17 seconds apart."},{k:"ans",v:"0",html:"Did you type <code>date</code> in two different windows? The second one is <code>web01</code>."}],hints:["Type <code>date</code> in the window Terminal, and directly afterwards in the window web01.","Compare hours and minutes. web01 is behind.","09:14 and 09:06, with the seconds it is 7 minutes and 17 seconds: <strong>7</strong>"],learnHtml:"Every line in a log has a time, and it comes from the clock of this computer. Cheap clocks go wrong by a second a day or more. If you want to put the logs of several computers together, all clocks must agree.",answer:{v:"7"},titleHtml:"Type <code>date</code> in your own terminal, and then in the window <code>web01</code>. By how many <strong>minutes</strong> is the clock of web01 wrong? Leave out the seconds"},{id:"state",title:"Ask the time service on `web01` how it feels: `chronyc tracking`. What stands behind **Leap status**?",type:"answer_submitted",prompt:"Two words",accept:["Not synchronised","not synchronized"],see:{t:"chrony, the time service",id:"s-chrony-the-time-service"},near:[{k:"ans",v:"normal",html:"So it should be. Did you ask on <code>web01</code>?"}],hints:["In the window web01: <code>chronyc tracking</code>","It is the last line of the output.","<code>Leap status     : Not synchronised</code>. The answer is <strong>Not synchronised</strong>"],learnHtml:"On Ubuntu servers, <strong>chrony</strong> often looks after the clock. It asks time servers with <strong>NTP</strong> (Network Time Protocol, UDP port 123) and turns the clock slowly to the right time. <code>chronyc</code> shows what it does.",answer:{v:"Not synchronised"},titleHtml:"Ask the time service on <code>web01</code> how it feels: <code>chronyc tracking</code>. What stands behind <strong>Leap status</strong>?"},{id:"real",title:"The clock of web01 was **437 seconds slow** last night. `night/web01.log` says that the log file was deleted at 02:11:40. When was it really?",detail:"`date -d '2026-11-18 02:11:40 437 seconds' +%T` calculates it",type:"answer_submitted",prompt:"Time, hh:mm:ss",accept:["02:18:57","2:18:57"],see:{t:"Why the time matters",id:"s-why-the-time-matters"},near:[{k:"ans",v:"02:04:23",html:"You have subtracted. The clock was slow, so the real time was later."},{k:"ans",v:"02:18:31",html:"That is when the firewall let him in. When was the file deleted?"}],hints:["<code>cat night/web01.log</code>, and look for the line with <code>rm</code>.","Add 437 seconds, which are 7 minutes and 17 seconds.","02:11:40 and 7:17 make <strong>02:18:57</strong>"],learnHtml:"Now Owen&#39;s riddle can be solved. web01 was slow, so all its times are too early. Add the difference, and the story makes sense: at 02:18:31 the firewall lets the stranger in, and shortly after, the log file is gone.",answer:{v:"02:18:57"},titleHtml:"The clock of web01 was <strong>437 seconds slow</strong> last night. <code>night/web01.log</code> says that the log file was deleted at 02:11:40. When was it really?",detailHtml:"<code>date -d &#39;2026-11-18 02:11:40 437 seconds&#39; +%T</code> calculates it"},{id:"repair",title:"On `web01`, the old time server is gone. Enter `ntp1`, `ntp2` and `ntp3` in `/etc/chrony/chrony.conf` instead, each with `iburst`, and restart the service `chrony`",type:"simulated_state",condition:"ntpsources(web01, 3) && clockok(web01)",see:{t:"chrony, the time service",id:"s-chrony-the-time-service"},near:[{k:"if",cond:"fileLike(web01:/etc/chrony/chrony.conf, /^server ntp1/m) && !ntpsources(web01, 1)",html:"The file is right. Now restart the service: <code>sudo systemctl restart chrony</code>"},{k:"if",cond:"ntpsources(web01, 1) && !ntpsources(web01, 3)",html:"Not all three are entered yet. Each server needs a line of its own."},{k:"cmd",re:"^sudo date -s|^date -s",fl:"",html:"That corrects the clock only once, and it will go wrong again. Let chrony do it."}],hints:["On web01: <code>sudo nano /etc/chrony/chrony.conf</code>. Replace the line <code>server 10.20.4.77 iburst</code>.","Three lines: <code>server ntp1 iburst</code>, <code>server ntp2 iburst</code>, <code>server ntp3 iburst</code>. Then <code>sudo systemctl restart chrony</code>","<code>sudo sed -i &#39;s/^server 10.20.4.77 iburst/server ntp1 iburst\\nserver ntp2 iburst\\nserver ntp3 iburst/&#39; /etc/chrony/chrony.conf</code>, then restart, and wait some seconds"],learnHtml:"The configuration names a server that has been switched off for two years. Nobody noticed, because a computer without a time server runs on without complaint. <code>iburst</code> means: ask four times quickly at the start.",answer:{cmds:["[web01] sudo sed -i 's/^server 10.20.4.77 iburst/server ntp1 iburst\\nserver ntp2 iburst\\nserver ntp3 iburst/' /etc/chrony/chrony.conf","[web01] sudo systemctl restart chrony","[web01] chronyc sources"]},titleHtml:"On <code>web01</code>, the old time server is gone. Enter <code>ntp1</code>, <code>ntp2</code> and <code>ntp3</code> in <code>/etc/chrony/chrony.conf</code> instead, each with <code>iburst</code>, and restart the service <code>chrony</code>"},{id:"liar",title:"One of the three time servers tells nonsense. `chronyc sources` marks it with an **x**. Which one?",type:"answer_submitted",prompt:"Name",accept:["ntp3","10.20.4.5"],see:{t:"Several sources",id:"s-several-sources"},near:[{k:"ans",v:"ntp1",html:"The star marks the best source. Look for the <code>x</code>."},{k:"ans",v:"ntp2",html:"The plus means: also good. Look for the <code>x</code>."}],hints:["On web01: <code>chronyc sources</code>","Look at the second character of each line, and at the last columns.","<code>^x ntp3 ... +312s</code>. The answer is <strong>ntp3</strong>"],learnHtml:"If a computer has only one time server, it believes everything. With three, chrony can compare. Two agree, the third one is five minutes off. chrony calls it a <strong>falseticker</strong> and ignores it.",answer:{v:"ntp3"},titleHtml:"One of the three time servers tells nonsense. <code>chronyc sources</code> marks it with an <strong>x</strong>. Which one?"},{id:"stratum",title:"`chronyc tracking` again. Which **stratum** does web01 have now?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Several sources",id:"s-several-sources"},near:[{k:"ans",v:"2",html:"That is the stratum of the time servers. web01 is one step further away."},{k:"ans",v:"0",html:"Then the clock is not synchronised yet. Wait a few seconds and ask again."}],hints:["On web01: <code>chronyc tracking</code>, the second line.","The servers have 2 (see <code>chronyc sources</code>), and web01 is one step below.","Stratum: <strong>3</strong>"],learnHtml:"The <strong>stratum</strong> counts the steps to a reference clock, for example an atomic clock or GPS. The clock itself is 0, a computer beside it is 1, and everybody who asks is one step further.",answer:{v:"3"},titleHtml:"<code>chronyc tracking</code> again. Which <strong>stratum</strong> does web01 have now?"},{id:"wire",title:"Now the logs. The firewall already sends its messages to `log01`, and `/srv/captures/syslog.pcap` shows one of them. Which **level** does it have?",detail:"Packet Viewer, open the part Syslog message",type:"answer_submitted",prompt:"One word",accept:["warning","warning (4)","warn"],see:{t:"The syslog protocol",id:"s-the-syslog-protocol"},near:[{k:"ans",v:"auth",html:"That is the facility, the part of the system. What is the level?"},{k:"ans",v:"4",html:"That is the number of it. What is the name?"}],hints:["Open the file in the Packet Viewer, and click the only Syslog packet.","Open the last part in the middle pane, <code>Syslog message</code>.","<code>Level: WARNING (4)</code>. The answer is <strong>warning</strong>"],learnHtml:"<strong>Syslog</strong> is the way in which programs report events, since the 1980s. Each message has a <strong>facility</strong> (which part of the system) and a <strong>level</strong> (how serious). The classic form is a UDP packet to port 514, in plain text.",answer:{v:"warning"},titleHtml:"Now the logs. The firewall already sends its messages to <code>log01</code>, and <code>/srv/captures/syslog.pcap</code> shows one of them. Which <strong>level</strong> does it have?",detailHtml:"Packet Viewer, open the part Syslog message"},{id:"collect",title:"Let `log01` listen for messages over **TCP** on port 514. The two lines with `imtcp` are ready in `/etc/rsyslog.conf`. Restart `rsyslog` afterwards",type:"simulated_state",condition:"listen(log01, 514) || listen(log01, 6514)",see:{t:"rsyslog, sender and collector",id:"s-rsyslog-sender-and-collector"},near:[{k:"if",cond:'fileLike(log01:/etc/rsyslog.conf, /^input\\(type="imtcp"/m)',html:"The file is right. Now <code>sudo systemctl restart rsyslog</code>"},{k:"if",cond:"listen(log01, 514/udp)",html:"That is UDP (<code>imudp</code>). For TCP, take the lines with <code>imtcp</code>."}],hints:["On log01: <code>sudo nano /etc/rsyslog.conf</code>, and remove the <code>#</code> in front of the two lines with <code>imtcp</code>.","Then <code>sudo systemctl restart rsyslog</code>, and check with <code>sudo ss -tlnp</code>.","<code>sudo sed -i &#39;/imtcp/s/^#//&#39; /etc/rsyslog.conf</code>, then <code>sudo systemctl restart rsyslog</code>"],learnHtml:"If all computers send their logs to one, you have to look in only one place. And an intruder can no longer wipe out his traces, because they are already somewhere else. TCP notices when messages are lost, UDP does not.",answer:{cmds:["[log01] sudo sed -i '/imtcp/s/^#//' /etc/rsyslog.conf","[log01] sudo systemctl restart rsyslog"]},titleHtml:"Let <code>log01</code> listen for messages over <strong>TCP</strong> on port 514. The two lines with <code>imtcp</code> are ready in <code>/etc/rsyslog.conf</code>. Restart <code>rsyslog</code> afterwards"},{id:"send",title:"On `web01`, write the rule `*.* @@log01:514` into a new file `/etc/rsyslog.d/90-forward.conf`, and restart `rsyslog`. Then send a test with `logger hello`",type:"simulated_state",condition:"loggedLike(log01, /^10\\.20\\.4\\.20 web01 .*\\((tcp|tls)\\)$/)",see:{t:"rsyslog, sender and collector",id:"s-rsyslog-sender-and-collector"},near:[{k:"if",cond:"logged(log01, udp)",html:"It arrives, but with UDP. Two <code>@@</code> mean TCP."},{k:"if",cond:"fileLike(web01:/etc/rsyslog.d/90-forward.conf, /@@log01/)",html:"The rule is written. Restart rsyslog on web01, then <code>logger hello</code>."},{k:"cmd",re:"sudo echo .*>",fl:"",html:"The shell opens the file before sudo begins, and it has no rights. Use <code>| sudo tee</code> instead."}],hints:["<code>sudo</code> does not work with <code>&gt;</code>. Use <code>sudo nano</code>, or <code>tee</code>.","<code>echo &#39;*.* @@log01:514&#39; | sudo tee /etc/rsyslog.d/90-forward.conf</code>","Then <code>sudo systemctl restart rsyslog</code> and <code>logger hello</code>. On log01, <code>sudo tail /var/log/syslog</code> shows it."],learnHtml:"A rule has two parts: <strong>what</strong> and <strong>where to</strong>. <code>*.*</code> means every facility and every level. One <code>@</code> sends with UDP, two <code>@@</code> with TCP.",answer:{cmds:["[web01] echo '*.* @@log01:514' | sudo tee /etc/rsyslog.d/90-forward.conf","[web01] sudo systemctl restart rsyslog","[web01] logger hello","[log01] sudo tail -3 /var/log/syslog"]},titleHtml:"On <code>web01</code>, write the rule <code>*.* @@log01:514</code> into a new file <code>/etc/rsyslog.d/90-forward.conf</code>, and restart <code>rsyslog</code>. Then send a test with <code>logger hello</code>"},{id:"forge",title:"How much can one believe such a log? Send a false message from **your** computer: `logger -n log01 -T -P 514 -t firewall 'Nothing has happened'`",type:"simulated_state",condition:"loggedLike(log01, /^10\\.20\\.4\\.21 /)",see:{t:"What is missing",id:"s-what-is-missing"},near:[{k:"if",cond:"listen(log01, 6514) && nolisten(log01, 514)",html:"The server listens only with TLS already. For this test, give <code>50-tls.conf</code> its old name with <code>.off</code> again, switch the two <code>imtcp</code> lines on, and restart rsyslog on log01."},{k:"cmd",re:"^logger (?!.*-T)",fl:"",html:"Without <code>-T</code>, logger tries UDP. Our server listens only for TCP."}],hints:["<code>-n</code> is the server, <code>-T</code> means TCP, <code>-P</code> is the port, <code>-t</code> the name of the program.","<code>logger -n log01 -T -P 514 -t firewall &#39;Nothing has happened&#39;</code>","Then look on log01: <code>sudo tail -2 /var/log/syslog</code>"],learnHtml:"log01 believes everybody who can reach its port. A stranger could send thousands of false messages, or a single calming one. The name of the computer in a message is only text. So such a port belongs behind a firewall, and the senders should prove who they are.",answer:{cmds:["logger -n log01 -T -P 514 -t firewall 'Nothing has happened'","[log01] sudo tail -2 /var/log/syslog"]},titleHtml:"How much can one believe such a log? Send a false message from <strong>your</strong> computer: <code>logger -n log01 -T -P 514 -t firewall &#39;Nothing has happened&#39;</code>"},{id:"server",title:"So it needs TLS. On `log01`, put the `#` back in front of the two `imtcp` lines in `/etc/rsyslog.conf`. Then give the prepared file `/etc/rsyslog.d/50-tls.conf.off` the ending `.conf`, and restart `rsyslog`",type:"simulated_state",condition:'listen(log01, 6514) && nolisten(log01, 514) && progLike(log01:rsyslogd, /"port":6514,"tls":true/)',see:{t:"Syslog with TLS",id:"s-syslog-with-tls"},near:[{k:"if",cond:"progLike(log01:rsyslogd, /already in this config/)",html:"The module <code>imtcp</code> is loaded twice, so TLS is not active. <code>sudo rsyslogd -N1</code> shows the complaint. Put <code>#</code> in front of the two <code>imtcp</code> lines in <code>/etc/rsyslog.conf</code>, and restart."},{k:"if",cond:"fileLike(log01:/etc/rsyslog.d/50-tls.conf, /6514/)",html:"The file has the right name. Now <code>sudo systemctl restart rsyslog</code>"},{k:"if",cond:"listen(log01, 6514)",html:"It listens on 6514, but the old port 514 is still open, too."}],hints:["Look into the prepared file: <code>cat /etc/rsyslog.d/50-tls.conf.off</code>. It loads <code>imtcp</code> itself, and a module can be loaded only once.","So the two plain lines in <code>/etc/rsyslog.conf</code> must go. Then rename the file with <code>sudo mv</code>.","<code>sudo sed -i &#39;/imtcp/s/^/#/&#39; /etc/rsyslog.conf</code>, then <code>sudo mv /etc/rsyslog.d/50-tls.conf.off /etc/rsyslog.d/50-tls.conf</code>, then <code>sudo systemctl restart rsyslog</code>"],learnHtml:"With TLS, nobody can read or change the messages on the way, and the sender checks with the certificate that it is talking to the right log server. The usual port is <strong>6514</strong>. rsyslog reads all files in <code>/etc/rsyslog.d/</code> that end with <code>.conf</code>.",answer:{cmds:["[log01] sudo sed -i '/imtcp/s/^/#/' /etc/rsyslog.conf","[log01] sudo mv /etc/rsyslog.d/50-tls.conf.off /etc/rsyslog.d/50-tls.conf","[log01] sudo systemctl restart rsyslog"]},titleHtml:"So it needs TLS. On <code>log01</code>, put the <code>#</code> back in front of the two <code>imtcp</code> lines in <code>/etc/rsyslog.conf</code>. Then give the prepared file <code>/etc/rsyslog.d/50-tls.conf.off</code> the ending <code>.conf</code>, and restart <code>rsyslog</code>"},{id:"client",title:"The same on `web01`: switch on `50-tls.conf`, take away the old rule `90-forward.conf`, restart, and send another test with `logger`",type:"simulated_state",after:"server",condition:"loggedLike(log01, /^10\\.20\\.4\\.20 web01 .*\\(tls\\)$/)",see:{t:"Syslog with TLS",id:"s-syslog-with-tls"},near:[{k:"if",cond:"fileLike(web01:/etc/rsyslog.d/50-tls.conf, /6514/)",html:"The file has the right name. Restart rsyslog on web01, then <code>logger hello again</code>."},{k:"if",cond:"!clockok(web01)",html:"Is the clock of web01 right? With a wrong time, a certificate may count as not valid."}],hints:["On web01: <code>sudo rm /etc/rsyslog.d/90-forward.conf</code>, and <code>sudo mv</code> for the other file.","Then <code>sudo systemctl restart rsyslog</code> and <code>logger hello again</code>.","All in order: rm, mv, restart, logger. On log01, <code>sudo tail -2 /var/log/syslog</code>"],learnHtml:"If you left the old rule, everything would be sent twice, once of it readable. After the change, send a test. A log server that receives nothing looks exactly like a quiet night, so check regularly if every computer still reports.",answer:{cmds:["[web01] sudo rm /etc/rsyslog.d/90-forward.conf","[web01] sudo mv /etc/rsyslog.d/50-tls.conf.off /etc/rsyslog.d/50-tls.conf","[web01] sudo systemctl restart rsyslog","[web01] logger hello again"]},titleHtml:"The same on <code>web01</code>: switch on <code>50-tls.conf</code>, take away the old rule <code>90-forward.conf</code>, restart, and send another test with <code>logger</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does the stratum of a time server tell?",options:["How often it is asked for the time by other computers in one hour","How many seconds it is wrong","How many users it has","How far it is from a reference clock, 1 is directly at it"],correct:3,explanation:"Stratum 0 is the atomic or GPS clock itself, stratum 1 the computer next to it. Each step adds one, and 16 means not synchronised.",promptHtml:"What does the stratum of a time server tell?",optionsHtml:["How often it is asked for the time by other computers in one hour","How many seconds it is wrong","How many users it has","How far it is from a reference clock, 1 is directly at it"],explHtml:"Stratum 0 is the atomic or GPS clock itself, stratum 1 the computer next to it. Each step adds one, and 16 means not synchronised."},{id:"q2",prompt:"Why should a computer have at least four time servers?",options:["Because the law demands it","So that one wrong server can be found, even if one other fails","So that it is four times as fast","Because each of them knows only a quarter of the day"],correct:1,explanation:"With two that differ, nobody knows who is right. With three, one liar can be outvoted, and a fourth one is the reserve.",promptHtml:"Why should a computer have at least four time servers?",optionsHtml:["Because the law demands it","So that one wrong server can be found, even if one other fails","So that it is four times as fast","Because each of them knows only a quarter of the day"],explHtml:"With two that differ, nobody knows who is right. With three, one liar can be outvoted, and a fourth one is the reserve."},{id:"q3",prompt:"Why do attackers like to delete logs, and what helps?",options:["Logs fill the disk, and a larger disk helps","They need the names in them, so logs should contain no names","Logs show their way, and a copy on another computer helps","Nothing helps, because root can delete everything everywhere"],correct:2,explanation:"Whoever is root on web01 can delete everything there. He would also have to break into the log server, and that should accept nothing but log messages.",promptHtml:"Why do attackers like to delete logs, and what helps?",optionsHtml:["Logs fill the disk, and a larger disk helps","They need the names in them, so logs should contain no names","Logs show their way, and a copy on another computer helps","Nothing helps, because root can delete everything everywhere"],explHtml:"Whoever is root on web01 can delete everything there. He would also have to break into the log server, and that should accept nothing but log messages."},{id:"q4",prompt:"What does `*.* @log01` mean in rsyslog, with **one** @?",options:["Send everything to log01 with TLS","Send everything to log01 with UDP","Send a mail to the user log01 for each message","Fetch everything from log01"],correct:1,explanation:"One @ is UDP, two are TCP. With UDP, messages can get lost without anybody noticing, for example when the network is overloaded by an attack.",promptHtml:"What does <code>*.* @log01</code> mean in rsyslog, with <strong>one</strong> @?",optionsHtml:["Send everything to log01 with TLS","Send everything to log01 with UDP","Send a mail to the user log01 for each message","Fetch everything from log01"],explHtml:"One @ is UDP, two are TCP. With UDP, messages can get lost without anybody noticing, for example when the network is overloaded by an attack."},{id:"q5",prompt:"The clocks of two servers differ by seven minutes. Why is this a problem after an attack?",options:["The attacker can choose which of the two servers he likes better","The servers cannot talk to each other","The hard disks get full","The order of the events is wrong, so cause and effect get mixed up"],correct:3,explanation:"Many other things fail as well: Kerberos accepts only five minutes of difference, and certificates may count as not yet valid.",promptHtml:"The clocks of two servers differ by seven minutes. Why is this a problem after an attack?",optionsHtml:["The attacker can choose which of the two servers he likes better","The servers cannot talk to each other","The hard disks get full","The order of the events is wrong, so cause and effect get mixed up"],explHtml:"Many other things fail as well: Kerberos accepts only five minutes of difference, and certificates may count as not yet valid."}],groups:[{title:"The clock",checks:["compare","state","real","repair","liar","stratum"]},{title:"All logs in one place",checks:["wire","collect","send"]},{title:"Logs that one can trust",checks:["forge","server","client"]}],walk:`<ol>
<li><code>date</code>, here and on web01</li>
<li>On web01: <code>chronyc tracking</code></li>
<li><code>cat night/web01.log</code>, then add the difference</li>
<li>On web01: three servers in <code>/etc/chrony/chrony.conf</code>, restart chrony</li>
<li>On web01: <code>chronyc sources</code></li>
<li>On web01: <code>chronyc tracking</code></li>
<li>Packet Viewer: <code>syslog.pcap</code>, open the message</li>
<li>On log01: switch on <code>imtcp</code>, restart rsyslog</li>
<li>On web01: the rule in <code>90-forward.conf</code>, restart rsyslog, <code>logger hello</code></li>
<li><code>logger -n log01 -T -P 514 ...</code> from your computer</li>
<li>On log01: <code>#</code> in front of the two <code>imtcp</code> lines, rename <code>50-tls.conf.off</code>, restart rsyslog</li>
<li>On web01: the same, delete the old rule, restart, <code>logger</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a wrong clock can spoil a whole investigation</li>
<li>To read and repair the time service of a Linux server</li>
<li>How one finds a time server that lies</li>
<li>To send log messages to a central computer, with UDP, TCP and TLS</li>
<li>What a log server must be protected against</li>
</ul>
<h2 id="s-why-the-time-matters">Why the time matters</h2>
<p>After an attack you lay the logs of several computers side by side: firewall, web server, mail server. Only if all clocks agree, the order is right. If one clock is seven minutes slow, the thief seems to come after the theft.</p>
<p>If you know the difference, you can calculate: a <strong>slow</strong> clock shows too early times, so add. Write down the difference before you repair the clock. It is a part of the evidence.</p>
<pre><code>$ date -d &#39;2026-11-18 02:11:40 437 seconds&#39; +%T
</code></pre>
<p>A right clock is needed for other things as well: certificates have a beginning and an end, Kerberos accepts five minutes of difference at most, and one-time codes change every 30 seconds.</p>
<p>In logs of several countries, use <strong>UTC</strong>, or write the time zone.</p>
<h2 id="s-chrony-the-time-service">chrony, the time service</h2>
<p><strong>NTP</strong> (Network Time Protocol) asks a time server over <strong>UDP port 123</strong>. The client measures how long question and answer have travelled, and so it gets the time right to a few milliseconds.</p>
<p>On Linux, the program is often <strong>chrony</strong> (<code>chronyd</code>), or the simple <code>systemd-timesyncd</code>. The file is <code>/etc/chrony/chrony.conf</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>server ntp1 iburst</code></td>
<td>ask this server, with a quick start</td>
</tr>
<tr>
<td><code>pool ntp.ubuntu.com iburst maxsources 4</code></td>
<td>ask up to four computers behind this name</td>
</tr>
<tr>
<td><code>makestep 1 3</code></td>
<td>in the first 3 measurements the clock may jump, if it is more than 1 second off. Later it is only turned slowly</td>
</tr>
<tr>
<td><code>allow 10.20.4.0/24</code></td>
<td>answer these clients. Without this line, chrony is only a client</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>chronyc tracking</code></td>
<td>is the clock right, and whom does it follow?</td>
</tr>
<tr>
<td><code>chronyc sources</code></td>
<td>all servers, with their state</td>
</tr>
<tr>
<td><code>sudo chronyc makestep</code></td>
<td>set the clock right at once</td>
</tr>
</tbody></table></div>
<h2 id="s-several-sources">Several sources</h2>
<pre><code>MS Name/IP address   Stratum Poll Reach LastRx Last sample
^* ntp1                    2   6     7     11     +0ns[   +0ns] +/-   42us
^+ ntp2                    2   6     7     11   +500ns[ +500ns] +/-   42us
^x ntp3                    2   6     7     11    +312s[  +312s] +/-   43us
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>*</code></td>
<td>the source that the clock follows</td>
</tr>
<tr>
<td><code>+</code></td>
<td>good, is used as well</td>
</tr>
<tr>
<td><code>-</code></td>
<td>not used, others are better</td>
</tr>
<tr>
<td><code>?</code></td>
<td>no answer</td>
</tr>
<tr>
<td><code>x</code></td>
<td><strong>falseticker</strong>: contradicts the majority</td>
</tr>
</tbody></table></div>
<p>With one source you believe everything. With two that differ you do not know who is right. With three, one liar can be found. Four are recommended, so that one may fail.</p>
<p>The <strong>stratum</strong> counts the steps to a reference clock:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Stratum</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>the atomic clock, or a GPS receiver</td>
</tr>
<tr>
<td>1</td>
<td>the computer directly beside it</td>
</tr>
<tr>
<td>2, 3 ...</td>
<td>everybody who asks one step above</td>
</tr>
<tr>
<td>16</td>
<td>not synchronised</td>
</tr>
</tbody></table></div>
<p>Classic NTP has no proof of who is answering. Somebody on the way could push your clock, for example to make old certificates valid again. <strong>NTS</strong> (Network Time Security, RFC 8915) adds this proof. In chrony it is the word <code>nts</code> behind the server.</p>
<p>NTP servers were also misused to flood others: a small question with a forged sender, a large answer. So a server should answer only its own network.</p>
<h2 id="s-the-syslog-protocol">The syslog protocol</h2>
<p><strong>Syslog</strong> began in the 1980s with the mail program Sendmail. Today nearly every device speaks it: Linux, routers, firewalls, printers. Each message has a <strong>facility</strong> and a <strong>level</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Level</th>
<th>Name</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>emergency</td>
<td>nothing works any more</td>
</tr>
<tr>
<td>1</td>
<td>alert</td>
<td>act at once</td>
</tr>
<tr>
<td>2</td>
<td>critical</td>
<td></td>
</tr>
<tr>
<td>3</td>
<td>error</td>
<td></td>
</tr>
<tr>
<td>4</td>
<td>warning</td>
<td></td>
</tr>
<tr>
<td>5</td>
<td>notice</td>
<td>normal, but worth knowing</td>
</tr>
<tr>
<td>6</td>
<td>info</td>
<td></td>
</tr>
<tr>
<td>7</td>
<td>debug</td>
<td>only for searching mistakes</td>
</tr>
</tbody></table></div>
<p>Facilities are, for example, <code>kern</code>, <code>auth</code>, <code>mail</code>, <code>cron</code>, <code>daemon</code>, and <code>local0</code> to <code>local7</code>. In the packet, both stand in one number: facility times 8 plus level. <code>auth.warning</code> is 4 x 8 + 4 = 36.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Transport</th>
<th>Port</th>
<th>Loses messages</th>
<th>Readable</th>
</tr>
</thead>
<tbody><tr>
<td>UDP</td>
<td>514</td>
<td>yes, silently</td>
<td>yes</td>
</tr>
<tr>
<td>TCP</td>
<td>514, by habit</td>
<td>seldom</td>
<td>yes</td>
</tr>
<tr>
<td>TLS</td>
<td>6514</td>
<td>seldom</td>
<td>no</td>
</tr>
</tbody></table></div>
<h2 id="s-rsyslog-sender-and-collector">rsyslog, sender and collector</h2>
<p>On Ubuntu, <strong>rsyslog</strong> does both. The <strong>collector</strong> loads a module and opens a port, in <code>/etc/rsyslog.conf</code>:</p>
<pre><code>module(load=&quot;imtcp&quot;)
input(type=&quot;imtcp&quot; port=&quot;514&quot;)
</code></pre>
<p>The <strong>sender</strong> gets a rule, best in a file of its own in <code>/etc/rsyslog.d/</code>:</p>
<pre><code>*.*       @log01:514      # UDP
*.*       @@log01:514     # TCP
auth.*    @@log01:514     # only facility auth
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo rsyslogd -N1</code></td>
<td>checks the configuration</td>
</tr>
<tr>
<td><code>sudo systemctl restart rsyslog</code></td>
<td>reads it again</td>
</tr>
<tr>
<td><code>logger hello</code></td>
<td>writes a message into the log</td>
</tr>
<tr>
<td><code>logger -n log01 -T -P 514 hello</code></td>
<td>sends it directly to another computer</td>
</tr>
</tbody></table></div>
<h2 id="s-what-is-missing">What is missing</h2>
<p>Plain syslog has no login. Everybody who reaches the port can write, under any name. And everybody on the way can read: user names, addresses, sometimes passwords that somebody has typed into the wrong field.</p>
<h2 id="s-syslog-with-tls">Syslog with TLS</h2>
<p>Collector:</p>
<pre><code>module(load=&quot;imtcp&quot; StreamDriver.Name=&quot;gtls&quot; StreamDriver.Mode=&quot;1&quot; StreamDriver.AuthMode=&quot;anon&quot;)
input(type=&quot;imtcp&quot; port=&quot;6514&quot;)
</code></pre>
<p>In front of this, a <code>global(...)</code> part names the certificate and the key. A module can be loaded <strong>only once</strong>. So the plain lines with <code>imtcp</code> in <code>/etc/rsyslog.conf</code> must go. Otherwise rsyslog complains <code>module &#39;imtcp&#39; already in this config</code>, starts all the same, and speaks plain text on both ports. <code>sudo rsyslogd -N1</code> shows such messages before the restart.</p>
<p>Sender:</p>
<pre><code>global(DefaultNetstreamDriverCAFile=&quot;/etc/ssl/certs/harbourline-ca.pem&quot;)
*.* action(type=&quot;omfwd&quot; target=&quot;log01&quot; port=&quot;6514&quot; protocol=&quot;tcp&quot;
    StreamDriver=&quot;gtls&quot; StreamDriverMode=&quot;1&quot;
    StreamDriverAuthMode=&quot;x509/name&quot; StreamDriverPermittedPeers=&quot;log01.harbourline.lab&quot;)
</code></pre>
<p>The sender checks the certificate of the log server. If the senders should also prove who they are, each of them gets a certificate as well, and the server demands it (<code>x509/name</code> on both sides).</p>
<p>A good log server:</p>
<ul>
<li>does nothing else, and has its own passwords,</li>
<li>accepts messages, but nobody can delete them over the network,</li>
<li>has enough disk space and a rule how long logs are kept,</li>
<li>raises an alarm when a computer has not reported for a while.</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc5905" target="_blank" rel="noopener noreferrer">RFC 5905: Network Time Protocol Version 4</a></li>
<li><a href="https://chrony-project.org/faq.html" target="_blank" rel="noopener noreferrer">chrony: Frequently asked questions</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5424" target="_blank" rel="noopener noreferrer">RFC 5424: The Syslog Protocol</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/92/final" target="_blank" rel="noopener noreferrer">NIST SP 800-92: Guide to Computer Security Log Management</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"15-secure-choices",title:"Choosing the safe version",summary:"Almost every old protocol has a safe successor. Make an inventory of a small network, check three certificates, find a removed STARTTLS in a recording, and decide for each service. Replace it, encrypt it, or close it.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["tls","starttls","certificates","downgrade","hardening","inventory","openssl"],objectives:["Name the safe version of each protocol and its port","Test TLS with openssl for any service","Read the three classic certificate errors","Recognise a downgrade","Close or limit what has no safe version"],standards:{mitre_attack:["T1040","T1557","T1689"],cwe:["CWE-319","CWE-295","CWE-757"],nist:["SP 800-52","SP 800-123"],cis:["Control 3","Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","old01","mail01","packets","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"One page for the insurance",body:"Mary: the insurance company wants a list. Which of our services are encrypted, which are not, and what do we do about it? They pay nothing after an attack if we tell them nonsense. Martin gives you old01 and mail01 to repair at once.",icon:"report"},net:{me:"pc1",title:"Four servers for the list",about:"old01 has grown over the years. mail01, ldap01 and web01 already have certificates.",lock:!0,ports:!0,captures:[{path:"/srv/captures/hotel.pcap",on:"pc2:eth0",at:"2026-11-17T21:14:00Z",devices:{mail01:{run:[],services:{smtp:{banner:`220 mail01.harbourline.lab ESMTP Postfix (Ubuntu)\r
`,dialog:{"^EHLO":`250-mail01.harbourline.lab\r
250-PIPELINING\r
250-SIZE 10240000\r
250-XXXXXXXA\r
250-AUTH PLAIN LOGIN\r
250 8BITMIME\r
`,"^AUTH":`235 2.7.0 Authentication successful\r
`,"^QUIT":`!221 2.0.0 Bye\r
`,"*":`250 2.0.0 Ok\r
`}}}}},run:["talk S pc2 10.20.4.25 25","wait 0.3","say S EHLO laptop-mary","wait 0.3","say S AUTH PLAIN AG1hcnkASGFyYm91ci1Sb3NlLTM=","wait 0.3","say S QUIT","wait 0.3"]}],devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",info:"Your computer",hosts:{old01:"10.20.4.39",mail01:"10.20.4.25","mail01.harbourline.lab":"10.20.4.25",ldap01:"10.20.4.8","ldap01.harbourline.lab":"10.20.4.8",web01:"10.20.4.20","web01.harbourline.lab":"10.20.4.20"}},pc2:{type:"laptop",at:[80,310],ip:"10.20.4.23/24",info:"The laptop of Mary"},sw1:{type:"switch",at:[250,195]},old01:{type:"server",at:[430,60],ip:"10.20.4.39/24",info:"The oldest server. Everybody has put something on it",run:["vsftpd","telnetd","snmpd",{vncd:{pass:"pier4"}}]},mail01:{type:"server",at:[430,150],ip:"10.20.4.25/24",info:"The mail server",cert:{cn:"mail-old.harbourline.lab"},run:["postfix","dovecot"],linux:{files:[{path:"/etc/postfix/master.cf",owner:"root",content:`# service type  private unpriv  chroot  wakeup  maxproc command + args
smtp      inet  n       -       y       -       -       smtpd
submission inet n       -       y       -       -       smtpd
  -o smtpd_tls_security_level=encrypt
  -o smtpd_sasl_auth_enable=yes
`},{path:"/etc/dovecot/dovecot.conf",owner:"root",content:`## Dovecot configuration file

# Enable installed protocols
protocols = imap

!include conf.d/*.conf
`}]}},ldap01:{type:"server",at:[430,240],ip:"10.20.4.8/24",info:"The directory server",cert:{cn:"ldap01.harbourline.lab",from:"2025-10-31",to:"2026-10-31"},run:[{slapd:{tree:`dn: dc=harbourline,dc=lab
objectClass: dcObject
objectClass: organization
o: Harbourline
dc: harbourline
`}}]},web01:{type:"server",at:[430,330],ip:"10.20.4.20/24",info:"The web server",cert:{cn:"web01.harbourline.lab"},services:{ssh:!0,https:{body:`Harbourline
`}}}},cables:["pc1 sw1","pc2 sw1","old01 sw1","mail01 sw1","ldap01 sw1","web01 sw1"]}},checks:[{id:"count",title:"Begin with the inventory: scan `old01`. **How many** TCP ports are open?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"First the list",id:"s-first-the-list"},near:[{k:"ans",v:"3",html:"One is easy to miss. Port 5901 belongs to VNC."},{k:"ans",v:"5",html:"SNMP is there, too, but it uses UDP. Here only the TCP ports count."}],hints:["<code>nmap old01</code> looks at the thousand most common ports.","Count the lines with <code>open</code>.","21, 22, 23 and 5901: <strong>4</strong>"],learnHtml:"Nobody can protect what he does not know. So every clean-up begins with a list: which computer, which port, which service, who needs it? You have scanned single ports so far. Now look at a whole server.",answer:{v:"4"},titleHtml:"Begin with the inventory: scan <code>old01</code>. <strong>How many</strong> TCP ports are open?"},{id:"pair",title:"Now `ldap01`. The directory waits on two ports. Which one is encrypted **from the first byte**?",type:"answer_submitted",prompt:"Port",accept:["636","636/tcp"],see:{t:"Old and new",id:"s-old-and-new"},near:[{k:"ans",v:"389",html:"It begins in plain text. Encryption comes only if the client asks for StartTLS."},{k:"ans",v:"22",html:"That is encrypted, too, but it is SSH and not the directory."}],hints:["<code>nmap ldap01</code>","389 is the normal port, and it can only change to TLS later, with StartTLS.","LDAPS uses port <strong>636</strong>"],learnHtml:"Many old protocols have got a twin: the same language, but inside TLS, on a port of its own. In names, an <code>s</code> for secure often stands at the end. nmap calls this one <code>ldapssl</code>.",answer:{v:"636"},titleHtml:"Now <code>ldap01</code>. The directory waits on two ports. Which one is encrypted <strong>from the first byte</strong>?"},{id:"good",title:"Test the best server first: `openssl s_client -connect web01:443 < /dev/null`. Which **version** of TLS do the two agree on?",type:"answer_submitted",prompt:"TLSv...",accept:["TLSv1.3","TLS 1.3","1.3"],see:{t:"Testing with openssl",id:"s-testing-with-openssl"},near:[{k:"ans",v:"1.2",html:"That one would be fine as well. But look at the line with <code>New,</code>."}],hints:["The command is in the task. Look near the end of the output.","The line begins with <code>New,</code>.","<code>New, TLSv1.3, Cipher is ...</code>. The version is <strong>TLSv1.3</strong>"],learnHtml:"<code>openssl s_client</code> opens a TLS connection to any service and tells everything about it. <code>&lt; /dev/null</code> ends it at once. Look at three lines: the subject, the version, and <code>Verify return code: 0 (ok)</code>.",answer:{v:"TLSv1.3"},titleHtml:"Test the best server first: <code>openssl s_client -connect web01:443 &lt; /dev/null</code>. Which <strong>version</strong> of TLS do the two agree on?"},{id:"expired",title:"The same with the encrypted port of `ldap01`. The line `Verify return code` shows an error. Which **number** does it have?",type:"answer_submitted",prompt:"Number",accept:["10","10 (certificate has expired)"],see:{t:"Three classic errors",id:"s-three-classic-errors"},near:[{k:"ans",v:"0",html:"That would be ok. Did you ask <code>ldap01:636</code>?"},{k:"ans",v:"636",html:"That is the port. Look at the line <code>Verify return code</code>."}],hints:["<code>openssl s_client -connect ldap01:636 &lt; /dev/null</code>","The line <code>Verify return code</code> stands near the end. <code>v:NotAfter</code> shows the day.","<code>Verify return code: 10 (certificate has expired)</code>. The number is <strong>10</strong>"],learnHtml:"A certificate has an end. After that, nobody vouches for it any more. Careful programs refuse the connection, and careless administrators then switch the check off. That is worse than the old certificate.",answer:{v:"10"},titleHtml:"The same with the encrypted port of <code>ldap01</code>. The line <code>Verify return code</code> shows an error. Which <strong>number</strong> does it have?"},{id:"name",title:"`mail01` on port 587 begins in plain text, so openssl needs `-starttls smtp`. For which **name** was the certificate made?",type:"answer_submitted",prompt:"Name",accept:["mail-old.harbourline.lab","CN = mail-old.harbourline.lab"],see:{t:"Three classic errors",id:"s-three-classic-errors"},near:[{k:"ans",v:"mail01.harbourline.lab",html:"So it should be. Read the line <code>subject=</code> exactly."},{k:"cmd",re:"mail01:587(?!.*starttls)",fl:"",html:"<code>wrong version number</code> means that the server speaks plain text first. Add <code>-starttls smtp</code>."}],hints:["<code>openssl s_client -connect mail01:587 -starttls smtp &lt; /dev/null</code>","Look for the line <code>subject=</code>.","<code>subject=CN = mail-old.harbourline.lab</code>. The name is <strong>mail-old.harbourline.lab</strong>"],learnHtml:"Each certificate names the computers for which it is valid. Somebody has moved the mail server to a new name and taken the old certificate along.",answer:{v:"mail-old.harbourline.lab"},titleHtml:"<code>mail01</code> on port 587 begins in plain text, so openssl needs <code>-starttls smtp</code>. For which <strong>name</strong> was the certificate made?"},{id:"mismatch",title:"openssl checks the name only if you ask for it. Add `-verify_hostname mail01.harbourline.lab`. Which **number** does the error have now?",type:"answer_submitted",prompt:"Number",accept:["62","62 (hostname mismatch)"],see:{t:"Three classic errors",id:"s-three-classic-errors"},near:[{k:"ans",v:"0",html:"The option is missing, or it is misspelled: <code>-verify_hostname mail01.harbourline.lab</code>"}],hints:["Put <code>-verify_hostname mail01.harbourline.lab</code> into the command.","Again the line <code>Verify return code</code>.","<code>Verify return code: 62 (hostname mismatch)</code>. The number is <strong>62</strong>"],learnHtml:"Without this option, openssl says <code>ok</code>, because the certificate itself is genuine. That is the trap: a genuine certificate for <strong>another</strong> name proves nothing. Browsers and mail programs always compare the name. Some scripts do not.",answer:{v:"62"},titleHtml:"openssl checks the name only if you ask for it. Add <code>-verify_hostname mail01.harbourline.lab</code>. Which <strong>number</strong> does the error have now?"},{id:"stripped",title:"Mary was in a hotel, and `/srv/captures/hotel.pcap` was recorded on her laptop. Look at the answer to `EHLO`. What stands in the place where our server offers **STARTTLS**?",type:"answer_submitted",prompt:"One word",accept:["XXXXXXXA","250-XXXXXXXA"],see:{t:"Downgrade",id:"s-downgrade"},near:[{k:"ans",v:"auth plain login",html:"That is the next line, the offer of the login. What stands above it?"}],hints:["Open the file in the Packet Viewer, filter <code>smtp</code>. Or use <code>tcpdump -A</code>.","Compare the list after EHLO with the one of the real server in lab 6: PIPELINING, SIZE, ...","In the place of STARTTLS stands <strong>XXXXXXXA</strong>"],learnHtml:"STARTTLS is only an offer, and it travels in plain text. Somebody in the middle, here a device in the network of the hotel, can cross it out. The length stays the same, so nobody notices.",answer:{v:"XXXXXXXA"},titleHtml:"Mary was in a hotel, and <code>/srv/captures/hotel.pcap</code> was recorded on her laptop. Look at the answer to <code>EHLO</code>. What stands in the place where our server offers <strong>STARTTLS</strong>?"},{id:"damage",title:"Her mail program found no STARTTLS, and went on without it. Which **password** did it give away?",type:"answer_submitted",prompt:"Password",accept:["Harbour-Rose-3"],exact_case:!0,see:{t:"Downgrade",id:"s-downgrade"},near:[{k:"ans",v:"maryHarbour-Rose-3",html:"Between name and password there is an invisible zero byte. Take only the password."}],hints:["The next line of the client is <code>AUTH PLAIN</code> with a Base64 text, as in lab 6.","<code>echo AG1hcnkASGFyYm91ci1Sb3NlLTM= | base64 -d</code>","It contains mary and <strong>Harbour-Rose-3</strong>"],learnHtml:"The mail program was set to &quot;TLS if possible&quot;. It was not possible, so it sent the password openly. With the setting &quot;TLS always&quot; it would have stopped, and Mary would have been annoyed, but safe.",answer:{v:"Harbour-Rose-3"},titleHtml:"Her mail program found no STARTTLS, and went on without it. Which <strong>password</strong> did it give away?"},{id:"close",title:"Now act. On `old01`, nobody needs FTP and Telnet any more, because SSH can do both. Switch off `vsftpd` and `inetutils-inetd`, also for the next start",type:"simulated_state",condition:"nolisten(old01, 21) && nolisten(old01, 23) && unitoff(old01, vsftpd) && unitoff(old01, inetutils-inetd) && listen(old01, 22)",see:{t:"Replace, encrypt, close",id:"s-replace-encrypt-close"},near:[{k:"if",cond:"nolisten(old01, 21) && nolisten(old01, 23)",html:"They are stopped, but they come back at the next start. <code>sudo systemctl disable vsftpd inetutils-inetd</code>"},{k:"if",cond:"nolisten(old01, 22)",html:"Careful, SSH is off as well. That is your way to this server: <code>sudo systemctl enable --now ssh</code>"}],hints:["On old01: <code>systemctl disable --now</code> takes several services at once.","The names are <code>vsftpd</code> and <code>inetutils-inetd</code>.","<code>sudo systemctl disable --now vsftpd inetutils-inetd</code>"],learnHtml:"The best repair is the one that makes the list shorter. FTP and Telnet do nothing here that SSH cannot do better. In real life, look into the logs first to see who still uses them.",answer:{cmds:["[old01] sudo systemctl disable --now vsftpd inetutils-inetd"]},titleHtml:"Now act. On <code>old01</code>, nobody needs FTP and Telnet any more, because SSH can do both. Switch off <code>vsftpd</code> and <code>inetutils-inetd</code>, also for the next start"},{id:"local",title:"VNC and SNMP on `old01` have no encryption, but somebody still needs them. Let both listen only on the computer itself, for use through SSH",detail:"`$localhost` for VNC, `agentaddress` for SNMP. Then restart both",type:"simulated_state",condition:'listen(old01, 5901, 127.0.0.1) && noreach(pc1, old01, 5901) && progLike(old01:snmpd, /"addr":"127\\.0\\.0\\.1"/) && active(old01, snmpd)',see:{t:"Replace, encrypt, close",id:"s-replace-encrypt-close"},near:[{k:"if",cond:"listen(old01, 5901, 127.0.0.1)",html:"VNC is done. Now SNMP: <code>agentaddress  127.0.0.1</code> in <code>/etc/snmp/snmpd.conf</code>, then restart snmpd."},{k:"if",cond:'progLike(old01:snmpd, /"addr":"127\\.0\\.0\\.1"/)',html:"SNMP is done. Now VNC: <code>$localhost = &quot;yes&quot;;</code> without the <code>#</code>, then restart <code>tigervncserver@:1</code>."},{k:"if",cond:"fileLike(old01:/etc/snmp/snmpd.conf, /^agentaddress\\s+(udp:)?127\\.0\\.0\\.1/m)",html:"The file of SNMP is right. Restart the service: <code>sudo systemctl restart snmpd</code>"}],hints:["VNC: <code>/etc/tigervnc/vncserver-config-defaults</code>, the line <code>$localhost = &quot;yes&quot;;</code> without <code>#</code>. Restart <code>tigervncserver@:1</code>.","SNMP: <code>/etc/snmp/snmpd.conf</code>, <code>agentaddress  127.0.0.1</code>. Restart <code>snmpd</code>.","<code>sudo sed -i &#39;s/^# \\($localhost = \\)/\\1/&#39; /etc/tigervnc/vncserver-config-defaults</code>, <code>sudo sed -i &#39;s/^agentaddress.*/agentaddress  127.0.0.1/&#39; /etc/snmp/snmpd.conf</code>, and <code>sudo systemctl restart tigervncserver@:1 snmpd</code>"],learnHtml:"Some services are needed and cannot encrypt. Then they must not be reachable from the network. They listen on <code>127.0.0.1</code>, and those who need them come through an SSH tunnel. You know both files from labs 11 and 13.",answer:{cmds:["[old01] sudo sed -i 's/^# \\($localhost = \\)/\\1/' /etc/tigervnc/vncserver-config-defaults","[old01] sudo sed -i 's/^agentaddress.*/agentaddress  127.0.0.1/' /etc/snmp/snmpd.conf","[old01] sudo systemctl restart tigervncserver@:1 snmpd"]},titleHtml:"VNC and SNMP on <code>old01</code> have no encryption, but somebody still needs them. Let both listen only on the computer itself, for use through SSH",detailHtml:"<code>$localhost</code> for VNC, <code>agentaddress</code> for SNMP. Then restart both"},{id:"imap",title:"On `mail01`, all programs use port 993. Close the other door for reading mail, port **143**, in `/etc/dovecot/conf.d/10-master.conf`: `port = 0`. Then restart `dovecot`",type:"simulated_state",condition:"nolisten(mail01, 143) && listen(mail01, 993)",see:{t:"Replace, encrypt, close",id:"s-replace-encrypt-close"},near:[{k:"if",cond:"fileLike(mail01:/etc/dovecot/conf.d/10-master.conf, /inet_listener imap \\{\\s*port = 0/)",html:"The file is right. Now <code>sudo systemctl restart dovecot</code>"},{k:"if",cond:"nolisten(mail01, 993)",html:"Port 993 is closed, too. Only the part <code>imap</code> gets <code>port = 0</code>, not <code>imaps</code>."}],hints:["On mail01, in the part <code>inet_listener imap</code>, the line <code>#port = 143</code>.","Remove the <code>#</code>, and write 0 instead of 143. Then restart dovecot.","<code>sudo sed -i &#39;s/#port = 143/port = 0/&#39; /etc/dovecot/conf.d/10-master.conf</code>, then <code>sudo systemctl restart dovecot</code>"],learnHtml:"On port 143, even a client that is set wrongly gets an answer, and may talk too much. On 993 nothing goes without TLS. So the old port can go. <code>port = 0</code> is the way in which Dovecot says: this door does not exist.",answer:{cmds:["[mail01] sudo sed -i 's/#port = 143/port = 0/' /etc/dovecot/conf.d/10-master.conf","[mail01] sudo systemctl restart dovecot"]},titleHtml:"On <code>mail01</code>, all programs use port 993. Close the other door for reading mail, port <strong>143</strong>, in <code>/etc/dovecot/conf.d/10-master.conf</code>: <code>port = 0</code>. Then restart <code>dovecot</code>"},{id:"again",title:"Scan `old01` once more, from your computer. How many TCP ports are open now?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Replace, encrypt, close",id:"s-replace-encrypt-close"},near:[{k:"ans",v:"2",html:"Something is still open. Which port? Look at the last tasks again."},{k:"ans",v:"4",html:"Then nothing has changed yet. Did you do the last tasks on <code>old01</code>?"}],hints:["The same command as at the beginning.","Only SSH should be left.","Port 22 is the only one: <strong>1</strong>"],learnHtml:"A change is finished when you have looked at it from outside. Write both scans into the list for the insurance company, before and after, with the date.",answer:{v:"1"},titleHtml:"Scan <code>old01</code> once more, from your computer. How many TCP ports are open now?"}],flags:[],quiz:[{id:"q1",prompt:"Which pair is right?",options:["IMAP 143, safe version IMAPS 443","LDAP 389, safe version LDAPS 993","Telnet 23, safe version SSH 22","HTTP 80, safe version HTTPS 8080, if the browser asks for it"],correct:2,explanation:"LDAPS uses 636, IMAPS 993, and HTTPS 443.",promptHtml:"Which pair is right?",optionsHtml:["IMAP 143, safe version IMAPS 443","LDAP 389, safe version LDAPS 993","Telnet 23, safe version SSH 22","HTTP 80, safe version HTTPS 8080, if the browser asks for it"],explHtml:"LDAPS uses 636, IMAPS 993, and HTTPS 443."},{id:"q2",prompt:"A server offers TLS, somebody in the middle removes the offer, and the client goes on in plain text. What is this called?",options:["Buffer overflow","Downgrade","Relay","Brute force"],correct:1,explanation:"It works only if at least the client accepts plain text. So the setting must be required, and not if possible.",promptHtml:"A server offers TLS, somebody in the middle removes the offer, and the client goes on in plain text. What is this called?",optionsHtml:["Buffer overflow","Downgrade","Relay","Brute force"],explHtml:"It works only if at least the client accepts plain text. So the setting must be required, and not if possible."},{id:"q3",prompt:"A monitoring program connects with TLS, but does not check the certificate. What does that mean?",options:["Nothing bad, since encryption is what counts","It cannot read the answers of the server any more, because they are encrypted","It talks secretly, but perhaps with the wrong computer","The connection is slower"],correct:2,explanation:"Encryption without a check of the other side protects only against people who listen, not against somebody who answers instead of the server.",promptHtml:"A monitoring program connects with TLS, but does not check the certificate. What does that mean?",optionsHtml:["Nothing bad, since encryption is what counts","It cannot read the answers of the server any more, because they are encrypted","It talks secretly, but perhaps with the wrong computer","The connection is slower"],explHtml:"Encryption without a check of the other side protects only against people who listen, not against somebody who answers instead of the server."},{id:"q4",prompt:"The certificate of a server has expired. What is right?",options:["Turn the clock of the server back by one year","Renew it at once, and set up automatic renewal","Tell all users to click the warning away","Switch TLS off until there is a new one"],correct:1,explanation:"Each click on a warning teaches people to ignore warnings. Programs such as certbot renew certificates by themselves, and monitoring should warn weeks before.",promptHtml:"The certificate of a server has expired. What is right?",optionsHtml:["Turn the clock of the server back by one year","Renew it at once, and set up automatic renewal","Tell all users to click the warning away","Switch TLS off until there is a new one"],explHtml:"Each click on a warning teaches people to ignore warnings. Programs such as certbot renew certificates by themselves, and monitoring should warn weeks before."},{id:"q5",prompt:"A protocol has no safe version, and the device is still needed. What do you do?",options:["Keep it reachable only through SSH, a VPN or a separate network","Use a port that nobody knows","Nothing, there is no solution","Switch the device on only on days when no attacker is working"],correct:0,explanation:"The unsafe part of the way becomes as short as possible. In front stands something that checks people and encrypts.",promptHtml:"A protocol has no safe version, and the device is still needed. What do you do?",optionsHtml:["Keep it reachable only through SSH, a VPN or a separate network","Use a port that nobody knows","Nothing, there is no solution","Switch the device on only on days when no attacker is working"],explHtml:"The unsafe part of the way becomes as short as possible. In front stands something that checks people and encrypts."}],groups:[{title:"The inventory",checks:["count","pair"]},{title:"Checking certificates",checks:["good","expired","name","mismatch"]},{title:"A removed offer",checks:["stripped","damage"]},{title:"Three ways to act",checks:["close","local","imap","again"]}],walk:`<ol>
<li><code>nmap old01</code></li>
<li><code>nmap ldap01</code></li>
<li><code>openssl s_client -connect web01:443 &lt; /dev/null</code></li>
<li>The same with <code>ldap01:636</code></li>
<li><code>mail01:587</code> with <code>-starttls smtp</code></li>
<li>In addition <code>-verify_hostname mail01.harbourline.lab</code></li>
<li><code>tcpdump -A -n -r /srv/captures/hotel.pcap</code></li>
<li>Decode the line <code>AUTH PLAIN</code> with <code>base64 -d</code></li>
<li>On old01: <code>sudo systemctl disable --now vsftpd inetutils-inetd</code></li>
<li>On old01: VNC and SNMP only on <code>127.0.0.1</code>, restart both</li>
<li>On mail01: <code>port = 0</code> for <code>imap</code>, restart dovecot</li>
<li><code>nmap old01</code> once more</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which protocols have a safe version, and on which port it waits</li>
<li>To test the encryption of any service with one tool</li>
<li>The three classic errors of certificates</li>
<li>How an attacker removes an offer of encryption, and what stops him</li>
<li>To decide: replace, encrypt, or close</li>
</ul>
<h2 id="s-first-the-list">First the list</h2>
<p>Write down for every service: computer, port, protocol, who uses it, encrypted or not, decision. <code>nmap</code> finds the open ports, <code>ss -tlnp</code> on the server names the program, and the logs name the users.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>If the answer is no</th>
</tr>
</thead>
<tbody><tr>
<td>Does somebody still need it?</td>
<td>close it</td>
</tr>
<tr>
<td>Is there a safe successor?</td>
<td>limit it to a few computers</td>
</tr>
<tr>
<td>Can we demand encryption?</td>
<td>offer it, find out who does not use it, help them</td>
</tr>
<tr>
<td>Is the certificate checked?</td>
<td>repair the certificate, and then the client</td>
</tr>
</tbody></table></div>
<h2 id="s-old-and-new">Old and new</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Old</th>
<th>Port</th>
<th>Safe version</th>
<th>Port</th>
</tr>
</thead>
<tbody><tr>
<td>Telnet</td>
<td>23</td>
<td>SSH</td>
<td>22</td>
</tr>
<tr>
<td>FTP</td>
<td>21</td>
<td>SFTP (SSH), or FTPS</td>
<td>22, or 21 with <code>AUTH TLS</code></td>
</tr>
<tr>
<td>HTTP</td>
<td>80</td>
<td>HTTPS</td>
<td>443</td>
</tr>
<tr>
<td>SMTP for people</td>
<td>25</td>
<td>submission with STARTTLS, or submissions</td>
<td>587, 465</td>
</tr>
<tr>
<td>POP3</td>
<td>110</td>
<td>POP3S</td>
<td>995</td>
</tr>
<tr>
<td>IMAP</td>
<td>143</td>
<td>IMAPS</td>
<td>993</td>
</tr>
<tr>
<td>LDAP</td>
<td>389</td>
<td>StartTLS, or LDAPS</td>
<td>389, 636</td>
</tr>
<tr>
<td>SNMP 1 and 2c</td>
<td>161</td>
<td>SNMPv3 with authPriv</td>
<td>161</td>
</tr>
<tr>
<td>SMB1</td>
<td>445</td>
<td>SMB3 with encryption</td>
<td>445</td>
</tr>
<tr>
<td>NFS with <code>sec=sys</code></td>
<td>2049</td>
<td>NFS with <code>sec=krb5p</code></td>
<td>2049</td>
</tr>
<tr>
<td>VNC</td>
<td>5900 and up</td>
<td>VNC through SSH, or VeNCrypt with TLS</td>
<td>22</td>
</tr>
<tr>
<td>RDP</td>
<td>3389</td>
<td>RDP with NLA, behind a VPN</td>
<td></td>
</tr>
<tr>
<td>syslog with UDP</td>
<td>514</td>
<td>syslog with TLS</td>
<td>6514</td>
</tr>
<tr>
<td>NTP</td>
<td>123</td>
<td>NTP with NTS</td>
<td>123, and 4460 for the keys</td>
</tr>
<tr>
<td>DNS</td>
<td>53</td>
<td>DNS over TLS, DNS over HTTPS</td>
<td>853, 443</td>
</tr>
</tbody></table></div>
<p>There are two ways to TLS:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>From the first byte</th>
<th>STARTTLS</th>
</tr>
</thead>
<tbody><tr>
<td>Example</td>
<td>IMAPS, port 993</td>
<td>SMTP, port 587</td>
</tr>
<tr>
<td>Begins</td>
<td>encrypted</td>
<td>in plain text, then the client asks</td>
</tr>
<tr>
<td>Danger</td>
<td>none of this kind</td>
<td>the offer can be removed</td>
</tr>
<tr>
<td>Test</td>
<td><code>-connect mail01:993</code></td>
<td><code>-connect mail01:587 -starttls smtp</code></td>
</tr>
</tbody></table></div>
<h2 id="s-testing-with-openssl">Testing with openssl</h2>
<pre><code>$ openssl s_client -connect web01:443 &lt; /dev/null
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>Tells</th>
</tr>
</thead>
<tbody><tr>
<td><code>subject=</code></td>
<td>for whom the certificate was made</td>
</tr>
<tr>
<td><code>issuer=</code></td>
<td>who has signed it</td>
</tr>
<tr>
<td><code>v:NotBefore ... NotAfter</code></td>
<td>from when until when</td>
</tr>
<tr>
<td><code>New, TLSv1.3, Cipher is ...</code></td>
<td>version and method</td>
</tr>
<tr>
<td><code>Verify return code</code></td>
<td>0 is good, everything else needs an explanation</td>
</tr>
</tbody></table></div>
<p><code>-starttls</code> knows smtp, imap, pop3, ftp, ldap and more. TLS 1.2 and 1.3 are fine. TLS 1.0 and 1.1 were withdrawn in 2021 (RFC 8996), all versions of SSL long before. If openssl says <code>wrong version number</code>, the server speaks no TLS on this port, or not from the start.</p>
<h2 id="s-three-classic-errors">Three classic errors</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Message</th>
<th>Reason</th>
<th>Right answer</th>
</tr>
</thead>
<tbody><tr>
<td>10</td>
<td>certificate has expired</td>
<td>forgotten to renew</td>
<td>renew, automatically from now on</td>
</tr>
<tr>
<td>62</td>
<td>hostname mismatch</td>
<td>made for another name</td>
<td>new certificate with all names</td>
</tr>
<tr>
<td>18</td>
<td>self-signed certificate</td>
<td>nobody has confirmed it</td>
<td>certificate of the own authority</td>
</tr>
</tbody></table></div>
<p>openssl checks the <strong>name</strong> only with <code>-verify_hostname</code>. Browsers always check it.</p>
<p>The wrong answer to all three is an option such as <code>-k</code>, <code>--insecure</code> or &quot;accept all certificates&quot;. The connection is then encrypted, but perhaps with an attacker. If you find such an option in scripts, repair the certificate and take it out.</p>
<h2 id="s-downgrade">Downgrade</h2>
<p>With STARTTLS, the server says in plain text: &quot;I can do TLS&quot;. Somebody in the middle can overwrite this line:</p>
<pre><code>250-SIZE 10240000
250-XXXXXXXA          (here stood STARTTLS)
250-AUTH PLAIN LOGIN
</code></pre>
<p>Some firewalls have really done exactly this, in order to be able to read the mails. The client believes that there is no TLS. What happens then depends on its setting:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Behaviour</th>
</tr>
</thead>
<tbody><tr>
<td>&quot;if possible&quot;, <code>may</code>, <code>-Z</code>, <code>--ssl</code></td>
<td>goes on in plain text</td>
</tr>
<tr>
<td>&quot;always&quot;, <code>encrypt</code>, <code>-ZZ</code>, <code>--ssl-reqd</code></td>
<td>stops with an error</td>
</tr>
</tbody></table></div>
<p>Such a <strong>downgrade</strong> exists for many protocols: older TLS versions, SMB1, weak methods of SSH. The remedy is always the same: both sides refuse the weak version, and do not only prefer the strong one.</p>
<h2 id="s-replace-encrypt-close">Replace, encrypt, close</h2>
<p>In this order:</p>
<ol>
<li><strong>Close</strong> what nobody needs. The safest service is the one that is not there.</li>
<li><strong>Replace</strong> what has a safe successor.</li>
<li><strong>Encrypt</strong>, and demand it on both sides.</li>
<li><strong>Limit</strong> the rest: only on <code>127.0.0.1</code> with an SSH tunnel, or in a network of its own, behind a jump host.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Service</th>
<th>How to limit it to the computer itself</th>
</tr>
</thead>
<tbody><tr>
<td>VNC (TigerVNC)</td>
<td><code>$localhost = &quot;yes&quot;;</code></td>
</tr>
<tr>
<td>SNMP</td>
<td><code>agentaddress 127.0.0.1</code></td>
</tr>
<tr>
<td>Dovecot</td>
<td><code>port = 0</code> closes one door</td>
</tr>
<tr>
<td>many others</td>
<td>a line with <code>listen</code> or <code>bind</code> in the configuration</td>
</tr>
</tbody></table></div>
<p>Afterwards test from outside, and write down what you have changed. Things that nobody has written down are switched on again next year.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/52/r2/final" target="_blank" rel="noopener noreferrer">NIST SP 800-52: Guidelines for TLS</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8996" target="_blank" rel="noopener noreferrer">RFC 8996: Deprecating TLS 1.0 and TLS 1.1</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9325" target="_blank" rel="noopener noreferrer">RFC 9325: Recommendations for Secure Use of TLS</a></li>
<li><a href="https://docs.openssl.org/master/man1/openssl-s_client/" target="_blank" rel="noopener noreferrer">openssl s_client, manual page</a></li>
</ul>
`,module:"11-protocols"},{schema_version:1,id:"16-case-file",title:"Case file: Invoice 4518",summary:"A forged invoice knows too much. Follow one stranger through mail, SSH and shared folders, find what he has left behind, lock him out, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["case file","incident","imap","ssh","smb","email fraud","timeline","report"],objectives:["Connect traces of several protocols","Build a timeline from logs and a recording","Find what an intruder left behind","Close every door in the right order","Write a short report"],standards:{mitre_attack:["T1110.003","T1078","T1114.002","T1021.004","T1135","T1098.004","T1566"],cwe:["CWE-306","CWE-287"],nist:["SP 800-61","SP 800-92"],cis:["Control 8","Control 17"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","mail01","jump01","files01","report","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Case 0063",body:"Paige: this morning I got a mail about invoice 4518, with the exact amount, and with a new bank account. I called the supplier: they know nothing about it! How can a stranger know our invoices? Nobody outside has seen this one. I have saved the mail in your home folder, payment.eml. Mary wants a report today.",icon:"report"},files:[{path:"/home/learner/payment.eml",owner:"learner",content:`Return-Path: <billing@pier-supplies.example>
Received: from mail.pier-supplies.example (unknown [198.51.100.77])
	by mail01.harbourline.lab (Postfix) with ESMTP id 4XrKd80Wq2z9t7
	for <paige@harbourline.lab>; Wed, 18 Nov 2026 08:52:03 +0000 (UTC)
Authentication-Results: mail01.harbourline.lab;
	dmarc=fail (p=none dis=none) header.from=pier-supplies.example;
	spf=softfail smtp.mailfrom=billing@pier-supplies.example;
	dkim=none
From: Pier Supplies <billing@pier-supplies.example>
To: paige@harbourline.lab
Subject: Invoice 4518, new bank account
Date: Wed, 18 Nov 2026 08:52:01 +0000

Dear Paige,

invoice 4518 of 12 November, ropes and fenders, 8412.50, is still open.
Our bank account has changed. Please pay today to the new account in the attachment.

Pier Supplies
`}],net:{me:"pc1",title:"The network of Harbourline",about:"mail01 and jump01 can be reached from the internet, files01 only from inside.",lock:!0,ports:!0,protocols:!0,captures:[{path:"/srv/captures/files01-night.pcap",on:"files01:eth0",at:"2026-11-17T02:36:12Z",run:["[jump01] smbclient '//files01/invoices$' -U tyler -N -c 'ls; get 2026-11-pier-supplies.txt'"]}],devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"Your computer",hosts:{mail01:"10.20.4.25",jump01:"10.20.4.9",files01:"10.20.4.30","gate-pc":"10.20.4.31"}},dns1:{type:"server",at:[230,60],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server",zone:{"harbourline.lab":{MX:["10 mail01.harbourline.lab"]},"mail01.harbourline.lab":"10.20.4.25","pier-supplies.example":{MX:["10 mail.pier-supplies.example"],TXT:["v=spf1 ip4:192.0.2.44 ~all"]},"mail.pier-supplies.example":"192.0.2.44","_dmarc.pier-supplies.example":{TXT:["v=DMARC1; p=none; rua=mailto:dmarc@pier-supplies.example"]}}},"gate-pc":{type:"pc",at:[80,310],ip:"10.20.4.31/24",gw:"10.20.4.1",info:"The computer of Tyler"},sw1:{type:"switch",at:[230,195]},mail01:{type:"server",at:[380,60],ip:"10.20.4.25/24",gw:"10.20.4.1",info:"The mail server",run:["postfix","dovecot"],linux:{users:{tyler:{uid:1100,gecos:"Tyler",password:"Grey-Seal-19",groups:[]},paige:{uid:1101,gecos:"Paige Riley",password:"Blue-Heron-7",groups:[]}},files:[{path:"/var/log/mail.log",owner:"syslog",group:"adm",mode:"640",content:`2026-11-16T17:40:12.118+00:00 mail01 dovecot: imap-login: Login: user=<paige>, method=PLAIN, rip=10.20.4.23, lip=10.20.4.25, mpid=4811, TLS, session=<1sVB4QsSBK5swuBf>
2026-11-17T02:04:39.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<admin>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<suzUQ4VZSc4FYhdm>
2026-11-17T02:05:51.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<info>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<MqUrCUF74AmZRhKV>
2026-11-17T02:06:29.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<office>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<WffELyg08Ae79hA7>
2026-11-17T02:07:40.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<lily>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<y4Hf7tFhvBKzQbZC>
2026-11-17T02:08:44.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<martin>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<CwvbsWgkw64xv76E>
2026-11-17T02:09:24.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<mary>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<WGzFnHRAbuC7H1xD>
2026-11-17T02:10:58.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<owen>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<bKuySRMrARmRHGvK>
2026-11-17T02:11:27.204+00:00 mail01 dovecot: imap-login: Disconnected: Connection closed (auth failed, 1 attempts in 2 secs): user=<paige>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, TLS, session=<acCbf0ffSCDBzNdw>
2026-11-17T02:12:44.310+00:00 mail01 dovecot: imap-login: Login: user=<tyler>, method=PLAIN, rip=198.51.100.77, lip=10.20.4.25, mpid=5102, TLS, session=<SkaG5PHcuGUHfdK7>
2026-11-17T07:51:09.402+00:00 mail01 dovecot: imap-login: Login: user=<tyler>, method=PLAIN, rip=10.20.4.31, lip=10.20.4.25, mpid=5377, TLS, session=<bRJJbdkQbMZwh6M9>
2026-11-18T08:52:03.551+00:00 mail01 postfix/smtpd[6120]: D6D0F99329F: client=unknown[198.51.100.77]
2026-11-18T08:52:03.702+00:00 mail01 postfix/qmgr[1020]: D6D0F99329F: from=<billing@pier-supplies.example>, size=1310, nrcpt=1 (queue active)
2026-11-18T08:52:03.744+00:00 mail01 postfix/local[6124]: D6D0F99329F: to=<paige@harbourline.lab>, relay=local, delay=0.2, delays=0.1/0/0/0.1, dsn=2.0.0, status=sent (delivered to mailbox)
`},{path:"/var/mail/tyler",owner:"tyler",group:"mail",mode:"660",content:`From lily@harbourline.lab  Fri Nov 13 10:12:30 2026
From: Lily Bright <lily@harbourline.lab>
To: tyler@harbourline.lab
Subject: Cake on Monday
Date: Fri, 13 Nov 2026 10:12:30 +0000
Status: RO

It is my birthday. There will be cake at 10.

From owen@harbourline.lab  Mon Nov 16 16:20:05 2026
From: Owen <owen@harbourline.lab>
To: tyler@harbourline.lab
Subject: Working from home
Date: Mon, 16 Nov 2026 16:20:05 +0000
Status: RO

Hi Tyler,

from home you log in to jump01 with SSH. It is the same password as for your mail.
From there you reach everything. The invoices are on files01 in the share invoices$,
that one does not even ask for a password.

Owen

`}]}},jump01:{type:"server",at:[380,195],ip:"10.20.4.9/24",gw:"10.20.4.1",info:"The jump host for people who work from home",hosts:{files01:"10.20.4.30",mail01:"10.20.4.25"},services:{ssh:!0},linux:{world:{admin:!0},stopped:["nginx","harbour-sync"],users:{tyler:{uid:1100,gecos:"Tyler",password:"Grey-Seal-19",groups:[]},martin:{uid:1104,gecos:"Martin Olson",password:"Keel-Storm-8",groups:[]}},files:[{path:"/home/tyler/.ssh",dir:!0,owner:"tyler",mode:"700"},{path:"/home/tyler/.ssh/authorized_keys",owner:"tyler",mode:"600",content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKvBjFxv+B549McAe9Vl8UhaaL1q1WIFOp3QXnLmnn8B tyler@gate-pc
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINQF1mimsqjatmhfqAYxBLa2WERCJ07kPNgXj6KSLfE4 root@vps77
`},{path:"/home/martin/.ssh",dir:!0,owner:"martin",mode:"700"},{path:"/home/martin/.ssh/authorized_keys",owner:"martin",mode:"600",content:`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOXFlwIDzu1LYbxSTZIEntArtsZVuNatqnbeViRxYKHz martin@pc3
`},{path:"/etc/ssh/sshd_config",owner:"root",age:500,content:`# This is the sshd server system-wide configuration file.

Port 22
PermitRootLogin no
PubkeyAuthentication yes
PasswordAuthentication yes
KbdInteractiveAuthentication no
UsePAM yes
Subsystem sftp /usr/lib/openssh/sftp-server
`},{path:"/var/log/auth.log",owner:"syslog",group:"adm",mode:"640",content:`Nov 16 08:02:51 jump01 sshd[3110]: Accepted publickey for martin from 10.20.4.24 port 50120 ssh2: ED25519 SHA256:wI2l+SmeN22F9QNzavdUHkDhVNnghYTQktvsZ50c7iU
Nov 16 08:40:19 jump01 sshd[3110]: Disconnected from user martin 10.20.4.24 port 50120
Nov 17 02:30:41 jump01 sshd[3288]: Failed password for tyler from 198.51.100.77 port 40118 ssh2
Nov 17 02:31:08 jump01 sshd[3288]: Accepted password for tyler from 198.51.100.77 port 40118 ssh2
Nov 17 02:31:08 jump01 sshd[3288]: pam_unix(sshd:session): session opened for user tyler(uid=1100) by tyler(uid=0)
Nov 17 02:52:33 jump01 sshd[3288]: Received disconnect from 198.51.100.77 port 40118:11: disconnected by user
Nov 17 02:52:33 jump01 sshd[3288]: pam_unix(sshd:session): session closed for user tyler
Nov 18 01:07:12 jump01 sshd[3401]: Accepted publickey for tyler from 198.51.100.77 port 41902 ssh2: ED25519 SHA256:huK2WS5XcVAH5mApymoxwpAwUKEq0XjV16kGYedN7Cc
Nov 18 01:09:47 jump01 sshd[3401]: Disconnected from user tyler 198.51.100.77 port 41902
Nov 18 07:58:20 jump01 sshd[3466]: Accepted publickey for martin from 10.20.4.24 port 50388 ssh2: ED25519 SHA256:wI2l+SmeN22F9QNzavdUHkDhVNnghYTQktvsZ50c7iU
`}]}},files01:{type:"server",at:[380,330],ip:"10.20.4.30/24",gw:"10.20.4.1",info:"The file server",run:["smbd"],services:{ssh:!0},linux:{users:{paige:{uid:1101,gecos:"Paige Riley",password:"Blue-Heron-7",groups:[]}},files:[{path:"/srv/invoices",dir:!0,owner:"root",mode:"755"},{path:"/srv/invoices/2026-11-pier-supplies.txt",owner:"paige",mode:"644",content:`Invoice 4518
Pier Supplies, 12 November 2026

Ropes and fenders for pier 4
Total: 8412.50
Open, due on 26 November
`},{path:"/srv/invoices/2026-10-ferry.txt",owner:"paige",mode:"644",content:`Invoice 4402
Ferry company, 15 October 2026

Landings, 11 times
Total: 4532.00
Paid on 29 October
`},{path:"/srv/plans",dir:!0,owner:"root",mode:"755"},{path:"/srv/plans/berths.txt",owner:"paige",mode:"644",content:`week;berth;ship
47;4;Ardent Tern
`},{path:"/etc/samba/smb.conf",owner:"root",age:300,content:`[global]
   workgroup = HARBOURLINE
   server string = %h file server
   map to guest = bad user
   server min protocol = SMB2

[plans]
   comment = Berth plans
   path = /srv/plans
   guest ok = no

[invoices$]
   comment = Invoices, only for Paige
   path = /srv/invoices
   guest ok = yes
   writable = yes
`}]}},r1:{type:"router",at:[530,195],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:{out:"eth1",fwd:[{proto:"tcp",port:25,to:"10.20.4.25",tport:25},{proto:"tcp",port:993,to:"10.20.4.25",tport:993},{proto:"tcp",port:22,to:"10.20.4.9",tport:22}]},info:"The router. It lets mail and SSH in"},isp:{type:"internet",at:[640,195],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},hosts:{}}},cables:["pc1 sw1","gate-pc sw1","dns1 sw1","mail01 sw1","jump01 sw1","files01 sw1","sw1 r1:eth0","r1:eth1 isp:eth0"]}},report:{title:"Incident report, case 0063",intro:"Short and exact. Write only what the evidence shows. All times in UTC.",fields:[{label:"When did the stranger get into one of our systems for the first time?",placeholder:"hh:mm",accept:["/^0?2:12(:44)?$/","/^17 ?nov.* 0?2:12(:44)?$/i"],wrong:"Not the first attempt, but the first success. It was at the mail server, before the SSH login."},{label:"Whose account did he use?",placeholder:"User name",accept:["tyler"],wrong:"Compare the successful login on mail01 with the one on jump01."},{label:"How did he get the password?",options:["He has read it in a recording","He tried one password for many names, and it fitted once","Tyler has given it to him","Through a hole in the mail server"],accept:["He tried one password for many names, and it fitted once"],wrong:"Look at the minutes before the first success in mail.log. What do all these lines have in common?"},{label:"Through which protocol did the invoice leave files01?",options:["IMAP","SSH","SMB","FTP"],accept:["SMB"],wrong:"The recording on files01 shows it. SSH was only the way to jump01."},{label:"What did he leave behind?",options:["A virus on files01","A key of his own on jump01","A new user on mail01","Nothing"],accept:["A key of his own on jump01"],wrong:"How did he log in on 18 November? Not with a password any more."},{label:"What does Paige have to do?",options:["Pay half of it, to be on the safe side","Pay nothing, and call the supplier on the number that she already had","Answer the mail and ask if it is genuine","Pay, because the amount is right"],accept:["Pay nothing, and call the supplier on the number that she already had"],wrong:"The mail came from the stranger. An answer would go to him, too."},{label:"Which single measure would have stopped him right at the beginning?",options:["A second factor for logins from outside","A hidden share","A larger mail server","Another port for SSH"],accept:["A second factor for logins from outside"],wrong:"He had a right password. What would have been missing for him?"}],success:"Case closed. Not a penny was paid. From today, everybody who works from home needs a second factor, and no share opens without a name any more."},checks:[{id:"source",title:"Begin with the forged letter, `payment.eml`. From which **IP address** did our mail server get it?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.77"],see:{t:"Where to begin",id:"s-where-to-begin"},near:[{k:"ans",v:"pier-supplies.example",html:"That is the domain that the sender claims. Which address has our server seen?"},{k:"ans",v:"10.20.4.25",html:"That is our own mail server."}],hints:["<code>cat payment.eml</code>. You know such headers from labs 6 and 7.","Look at the line <code>Received</code>. The address in square brackets is what our server has seen.","The mail came from <strong>198.51.100.77</strong>"],learnHtml:"In a case file, nobody tells you the next command. Begin with the thing that you hold in your hands, and ask: where does it come from? The line <code>Received</code> that our own server has written is the only one that you can trust.",answer:{v:"198.51.100.77"},titleHtml:"Begin with the forged letter, <code>payment.eml</code>. From which <strong>IP address</strong> did our mail server get it?"},{id:"file",title:"The letter knows the exact amount, `8412.50`. In which **file** on `files01` does it stand?",detail:"`grep -r` searches a whole folder. The shared folders are below `/srv`",type:"answer_submitted",prompt:"File name",accept:["2026-11-pier-supplies.txt","/srv/invoices/2026-11-pier-supplies.txt"],see:{t:"Where to begin",id:"s-where-to-begin"},near:[{k:"ans",v:"2026-10-ferry.txt",html:"That is the invoice of the ferry company. Its amount is a different one."}],hints:["In the window files01: <code>grep</code> with <code>-r</code> searches through all folders, and <code>-l</code> shows only the names of the files.","<code>grep -rl 8412.50 /srv</code>","<code>/srv/invoices/</code><strong>2026-11-pier-supplies.txt</strong>"],learnHtml:"The amount is on no website, and the supplier has told nobody. So it comes from us. If you know in which file it stands, you know which server you have to look at next.",answer:{v:"2026-11-pier-supplies.txt"},titleHtml:"The letter knows the exact amount, <code>8412.50</code>. In which <strong>file</strong> on <code>files01</code> does it stand?",detailHtml:"<code>grep -r</code> searches a whole folder. The shared folders are below <code>/srv</code>"},{id:"thief",title:"Somebody has recorded the traffic of `files01` in the night to 17 November: `/srv/captures/files01-night.pcap`. **Which computer** fetched this file?",type:"answer_submitted",prompt:"Name or address",accept:["jump01","10.20.4.9"],see:{t:"Reading the recording",id:"s-reading-the-recording"},near:[{k:"ans",v:"198.51.100.77",html:"He was the one who wanted it. But which of our computers did he use for it?"},{k:"ans",v:"10.20.4.30",html:"That is files01 itself, which has sent the file."}],hints:["Open the recording in the Packet Viewer, filter <code>smb2</code>.","Look for <code>Create Request File: 2026-11-pier-supplies.txt</code>. Which address stands under Source?","The request comes from 10.20.4.9, and that is <strong>jump01</strong>. The user name tyler stands in the Session Setup"],learnHtml:"Shared folders mean SMB, and SMB without encryption tells everything: who connects, to which share, and which file is opened. The answer is a surprise. The file did not go to the internet directly.",answer:{v:"jump01"},titleHtml:"Somebody has recorded the traffic of <code>files01</code> in the night to 17 November: <code>/srv/captures/files01-night.pcap</code>. <strong>Which computer</strong> fetched this file?"},{id:"account",title:"So the stranger sat on `jump01`. Search `/var/log/auth.log` there for the address from the first task. With which **account** did he log in at 02:31?",type:"answer_submitted",prompt:"User name",accept:["tyler"],see:{t:"Following the address",id:"s-following-the-address"},near:[{k:"ans",v:"martin",html:"He logs in from the office, with his key. Look for the address of the stranger."}],hints:["On jump01: <code>sudo grep 198.51.100.77 /var/log/auth.log</code>","Look at the line <code>Accepted password</code>.","<code>Accepted password for tyler</code>. The account is <strong>tyler</strong>"],learnHtml:"jump01 is the way in for people who work from home. Everybody who comes from outside leaves a line there. You have an address and a time, so you know what to look for.",answer:{v:"tyler"},titleHtml:"So the stranger sat on <code>jump01</code>. Search <code>/var/log/auth.log</code> there for the address from the first task. With which <strong>account</strong> did he log in at 02:31?"},{id:"first",title:"He knew the password already. From where? Look into `/var/log/mail.log` on `mail01`. At what **time** did this address log in there successfully for the first time?",type:"answer_submitted",prompt:"hh:mm",accept:["02:12","2:12","02:12:44","2:12:44"],see:{t:"Following the address",id:"s-following-the-address"},near:[{k:"ans",v:"02:04",html:"That is the first attempt, and it failed. When did it work?"},{k:"ans",v:"08:52",html:"That is the forged mail on the day after. Look for the first line with <code>Login:</code>."},{k:"ans",v:"07:51",html:"That one came from 10.20.4.31, the computer of Tyler himself."}],hints:["On mail01: <code>sudo grep 198.51.100.77 /var/log/mail.log</code>","Eight names, one attempt each. Then a line that says <code>Login:</code>.","<code>2026-11-17T02:12:44 ... Login: user=&lt;tyler&gt;</code>: <strong>02:12</strong>"],learnHtml:"One wrong attempt, then the right password: he did not guess here, he only mistyped. So he had learned the password somewhere else, before 02:31. The same person often uses the same address everywhere.",answer:{v:"02:12"},titleHtml:"He knew the password already. From where? Look into <code>/var/log/mail.log</code> on <code>mail01</code>. At what <strong>time</strong> did this address log in there successfully for the first time?"},{id:"hint",title:"One mail in Tyler's mailbox showed him the way on. Read `/var/mail/tyler` on `mail01`. What is its **subject**?",type:"answer_submitted",prompt:"Subject",accept:["Working from home","Subject: Working from home"],see:{t:"Following the address",id:"s-following-the-address"},near:[{k:"ans",v:"cake on monday",html:"Very nice, but it did not help the stranger. Which mail names one of our servers?"}],hints:["On mail01: <code>sudo cat /var/mail/tyler</code>","One mail names jump01, and in the same breath the share.","The mail from Owen, with the subject <strong>Working from home</strong>"],learnHtml:"A mailbox is a treasure for a stranger. It explains how the company works, who is responsible for what, and sometimes it contains the next door together with the key. Read Tyler&#39;s mails only because Mary has asked you to clear up this case.",answer:{v:"Working from home"},titleHtml:"One mail in Tyler&#39;s mailbox showed him the way on. Read <code>/var/mail/tyler</code> on <code>mail01</code>. What is its <strong>subject</strong>?"},{id:"left",title:"On 18 November he came back to `jump01`, without a password. He has left something in the account of Tyler. Which **comment** stands at the end of his key?",type:"answer_submitted",prompt:"Comment",accept:["root@vps77","vps77"],see:{t:"What he left behind",id:"s-what-he-left-behind"},near:[{k:"ans",v:"tyler@gate-pc",html:"That is the computer of Tyler at the gate. The other key is the one."}],hints:["The keys of an account stand in its file <code>~/.ssh/authorized_keys</code>. You need sudo for it.","On jump01: <code>sudo cat /home/tyler/.ssh/authorized_keys</code>","One key belongs to tyler@gate-pc, the other one to <strong>root@vps77</strong>"],learnHtml:"Look at the log of jump01 again. On 18 November it says <code>Accepted publickey for tyler</code>, from the address of the stranger. A password change would not have disturbed him any more.",answer:{v:"root@vps77"},titleHtml:"On 18 November he came back to <code>jump01</code>, without a password. He has left something in the account of Tyler. Which <strong>comment</strong> stands at the end of his key?"},{id:"key",title:"You have all the traces, and Mary gives you a free hand. First: remove his key. The real key of Tyler stays",type:"simulated_state",condition:"!fileLike(jump01:/home/tyler/.ssh/authorized_keys, /vps77/) && fileLike(jump01:/home/tyler/.ssh/authorized_keys, /tyler@gate-pc/)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"!fileLike(jump01:/home/tyler/.ssh/authorized_keys, /tyler@gate-pc/)",html:"Tyler&#39;s own key is gone as well. Use Reset, or ask him for it. Only the line with vps77 has to go."}],hints:["The key is one single line in the file. Delete only this line.","<code>sudo nano /home/tyler/.ssh/authorized_keys</code>, or <code>sudo sed -i</code> with <code>/vps77/d</code>","<code>sudo sed -i &#39;/vps77/d&#39; /home/tyler/.ssh/authorized_keys</code>"],learnHtml:"First take away what he has brought, then what he has stolen, and then close the doors through which he came. If you did it the other way round, he would perhaps notice it, and still be in the house.",answer:{cmds:["[jump01] sudo sed -i '/vps77/d' /home/tyler/.ssh/authorized_keys"]},titleHtml:"You have all the traces, and Mary gives you a free hand. First: remove his key. The real key of Tyler stays"},{id:"password",title:"Second: Tyler's password must not work any more, neither on `mail01` nor on `jump01`. Give him a new one on both",detail:"`sudo passwd tyler`",type:"simulated_state",condition:"newpw(mail01, tyler, Grey-Seal-19) && newpw(jump01, tyler, Grey-Seal-19)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"newpw(mail01, tyler, Grey-Seal-19)",html:"mail01 is done. Now the same on <code>jump01</code>."},{k:"if",cond:"newpw(jump01, tyler, Grey-Seal-19)",html:"jump01 is done. Now the same on <code>mail01</code>."}],hints:["<code>sudo passwd tyler</code>, on mail01 and on jump01.","Type a new password two times. Take a long one.","In both windows: <code>sudo passwd tyler</code>, then for example <code>Quay-Lantern-42</code>"],learnHtml:"The password was used twice, so it has to be changed twice. Tyler will get his new ones by telephone, and a different one for each system. He can put them into a password manager.",answer:{cmds:["[mail01] sudo passwd tyler","[jump01] sudo passwd tyler"]},titleHtml:"Second: Tyler&#39;s password must not work any more, neither on <code>mail01</code> nor on <code>jump01</code>. Give him a new one on both",detailHtml:"<code>sudo passwd tyler</code>"},{id:"ssh",title:"Third: from now on, `jump01` accepts only keys. Forbid logins with a password, and let SSH read its configuration again",type:"simulated_state",condition:"sshdLike(jump01, /^passwordauthentication no$/m)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"fileLike(jump01:/etc/ssh/sshd_config, /^PasswordAuthentication no/m)",html:"The file is right. Now <code>sudo systemctl reload ssh</code>"}],hints:["The setting is called <code>PasswordAuthentication</code>, in <code>/etc/ssh/sshd_config</code> on jump01.","Test with <code>sudo sshd -t</code>, then <code>sudo systemctl reload ssh</code>.","<code>sudo sed -i &#39;s/^PasswordAuthentication yes/PasswordAuthentication no/&#39; /etc/ssh/sshd_config</code>, then <code>sudo systemctl reload ssh</code>"],learnHtml:"With keys only, guessing and stolen passwords are worthless at this door. Tyler and Martin both have a key already, so nobody is locked out.",answer:{cmds:["[jump01] sudo sed -i 's/^PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config","[jump01] sudo sshd -t","[jump01] sudo systemctl reload ssh"]},titleHtml:"Third: from now on, <code>jump01</code> accepts only keys. Forbid logins with a password, and let SSH read its configuration again"},{id:"share",title:"Fourth: the share `invoices$` on `files01` opens without a name. Only `paige` may use it",type:"simulated_state",condition:"sharing(files01, invoices$, guest ok, no) && sharing(files01, invoices$, valid users, paige) && active(files01, smbd)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"fileLike(files01:/etc/samba/smb.conf, /invoices\\$\\][^\\[]*valid users\\s*=\\s*paige/)",html:"The user is entered. Is <code>guest ok</code> set to <code>no</code> as well, and has smbd been restarted?"},{k:"if",cond:"sharing(files01, invoices$, guest ok, no)",html:"No guests any more. But now everybody with an account may still look. Add <code>valid users = paige</code>."}],hints:["<code>/etc/samba/smb.conf</code> on files01, in the part <code>[invoices$]</code>.","<code>guest ok = no</code>, and a new line <code>valid users = paige</code>. Then <code>testparm -s</code>, and restart smbd.","<code>sudo sed -i &#39;s/guest ok = yes/guest ok = no\\n   valid users = paige/&#39; /etc/samba/smb.conf</code>, then <code>sudo systemctl restart smbd</code>"],learnHtml:"The comment of the share says &quot;only for Paige&quot;. The settings said the opposite. A <code>$</code> at the end, a comment, a friendly mail: none of these is a lock.",answer:{cmds:["[files01] sudo sed -i 's/guest ok = yes/guest ok = no\\n   valid users = paige/' /etc/samba/smb.conf","[files01] testparm -s","[files01] sudo systemctl restart smbd"]},titleHtml:"Fourth: the share <code>invoices$</code> on <code>files01</code> opens without a name. Only <code>paige</code> may use it"},{id:"rep",title:"Write the report for Mary, and submit it",type:"simulated_state",condition:"report.ok",see:{t:"Writing it down",id:"s-writing-it-down"},near:[{k:"if",cond:"app(report)",html:"Wrong fields are marked, with a hint. Correct only these, and submit again."}],hints:["Go through your answers. All facts are there already.","The first success was at the mail server, the file left through a shared folder, and the key stayed on jump01.","02:12, tyler, one password for many names, SMB, a key on jump01, pay nothing and call, a second factor"],learnHtml:"Everything that you know is worth nothing until somebody else can use it. Mary needs one page: what happened, what is certain, what was done, what changes. Open the window Report.",answer:{steps:["02:12, tyler, one password for many names, SMB, a key on jump01, pay nothing and call, a second factor"]},titleHtml:"Write the report for Mary, and submit it"}],flags:[],quiz:[{id:"q1",prompt:"Why should you save logs and recordings before you change anything?",options:["Because the stranger asks for them","Because changes could destroy traces that you still need","Because the disk gets full otherwise","Because logs become invalid as soon as somebody has logged in again"],correct:1,explanation:"First look and copy, then repair. Only if something is getting worse at this moment, you stop it at once.",promptHtml:"Why should you save logs and recordings before you change anything?",optionsHtml:["Because the stranger asks for them","Because changes could destroy traces that you still need","Because the disk gets full otherwise","Because logs become invalid as soon as somebody has logged in again"],explHtml:"First look and copy, then repair. Only if something is getting worse at this moment, you stop it at once."},{id:"q2",prompt:"You change Tyler's password, but not the file authorized_keys. What happens?",options:["The stranger is locked out","Tyler is locked out","The key of the stranger still opens the account","SSH deletes all keys by itself, because the password has changed"],correct:2,explanation:"Keys and passwords are two separate doors. After every break-in, look for keys, new users, scheduled jobs and forwarding rules.",promptHtml:"You change Tyler&#39;s password, but not the file authorized_keys. What happens?",optionsHtml:["The stranger is locked out","Tyler is locked out","The key of the stranger still opens the account","SSH deletes all keys by itself, because the password has changed"],explHtml:"Keys and passwords are two separate doors. After every break-in, look for keys, new users, scheduled jobs and forwarding rules."},{id:"q3",prompt:"Which weakness turned one guessed password into a stolen invoice?",options:["The recording on files01","The same password for everything, and a share without a login","The mail server was too slow","The invoice was a text file and not a PDF with a signature"],correct:1,explanation:"Each step needed the next open door. With another password for SSH, or with a login at the share, the chain would have been broken.",promptHtml:"Which weakness turned one guessed password into a stolen invoice?",optionsHtml:["The recording on files01","The same password for everything, and a share without a login","The mail server was too slow","The invoice was a text file and not a PDF with a signature"],explHtml:"Each step needed the next open door. With another password for SSH, or with a login at the share, the chain would have been broken."},{id:"q4",prompt:"The forged mail had the result `dmarc=fail (p=none dis=none)`. Why was it delivered?",options:["DMARC does not work for invoices","The server that checks such mails was switched off at that time of day","The supplier only asks to watch, and our server did as he was told","The signature was right"],correct:2,explanation:"With p=none, the domain owner asks for reports and nothing else. A warning in the mail program for such results would have helped Paige.",promptHtml:"The forged mail had the result <code>dmarc=fail (p=none dis=none)</code>. Why was it delivered?",optionsHtml:["DMARC does not work for invoices","The server that checks such mails was switched off at that time of day","The supplier only asks to watch, and our server did as he was told","The signature was right"],explHtml:"With p=none, the domain owner asks for reports and nothing else. A warning in the mail program for such results would have helped Paige."},{id:"q5",prompt:"What belongs into an incident report?",options:["Only the technical commands","As few facts as possible, so that nobody gets worried","Everything that you suspect, with the names of all possible criminals in it","What is proven, when it happened, what was done, and what will change"],correct:3,explanation:"If you suspect something, write that it is a suspicion. Readers decide on the basis of this text, months later as well.",promptHtml:"What belongs into an incident report?",optionsHtml:["Only the technical commands","As few facts as possible, so that nobody gets worried","Everything that you suspect, with the names of all possible criminals in it","What is proven, when it happened, what was done, and what will change"],explHtml:"If you suspect something, write that it is a suspicion. Readers decide on the basis of this text, months later as well."}],groups:[{title:"The trail",checks:["source","file","thief","account","first","hint","left"]},{title:"Locking him out",checks:["key","password","ssh","share"]},{title:"The report",checks:["rep"]}],walk:`<ol>
<li>Read the line <code>Received</code> in <code>payment.eml</code></li>
<li>Search for the amount below <code>/srv</code> on files01</li>
<li>Read <code>files01-night.pcap</code>, filter <code>smb2</code></li>
<li>Search for the address in <code>auth.log</code> on jump01</li>
<li>Search for the address in <code>mail.log</code> on mail01</li>
<li>Read the mailbox of Tyler</li>
<li>Look at his <code>authorized_keys</code> on jump01</li>
<li>Remove the foreign key</li>
<li>New passwords for Tyler, on both servers</li>
<li>SSH on jump01 only with keys</li>
<li>The share <code>invoices$</code> only for Paige</li>
<li>The report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>To follow one person through the logs of several protocols</li>
<li>To put single traces into one timeline</li>
<li>To look for what an intruder has left behind</li>
<li>To close the doors in the right order</li>
<li>To write a report that others can use</li>
</ul>
<p>This lab gives you a goal, but not the way. All tools come from the labs of this module. If you are stuck, the hints help, and the table below tells you where to look again.</p>
<h2 id="s-where-to-begin">Where to begin</h2>
<p>Begin with what you have, and ask the same four questions about every trace:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Where does it come from?</td>
<td>address, user, program</td>
</tr>
<tr>
<td>When was it?</td>
<td>exact time, and is the clock right?</td>
</tr>
<tr>
<td>What happened directly before?</td>
<td>the lines above it in the log</td>
</tr>
<tr>
<td>Where else does this address or name appear?</td>
<td>search in all other logs</td>
</tr>
</tbody></table></div>
<p>The best friend of an investigator is something that appears <strong>twice</strong>: the same address in two logs, the same amount in a letter and in a file.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Protocol</th>
<th>Log or file</th>
<th>Lab</th>
</tr>
</thead>
<tbody><tr>
<td>SMTP, IMAP</td>
<td><code>/var/log/mail.log</code></td>
<td>6 and 8</td>
</tr>
<tr>
<td>headers of a mail</td>
<td>the mail itself</td>
<td>6 and 7</td>
</tr>
<tr>
<td>SSH</td>
<td><code>/var/log/auth.log</code></td>
<td>4</td>
</tr>
<tr>
<td>keys</td>
<td><code>~/.ssh/authorized_keys</code></td>
<td>5</td>
</tr>
<tr>
<td>SMB</td>
<td>recordings, <code>/etc/samba/smb.conf</code></td>
<td>9</td>
</tr>
</tbody></table></div>
<p><code>sudo grep ADDRESS FILE</code> is the most used command of the day.</p>
<h2 id="s-reading-the-recording">Reading the recording</h2>
<p>Without encryption, SMB is an open book. In the Packet Viewer, with the filter <code>smb2</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Packet</th>
<th>Tells</th>
</tr>
</thead>
<tbody><tr>
<td>Session Setup Request</td>
<td>the user name</td>
</tr>
<tr>
<td>Tree Connect Request</td>
<td>the share</td>
</tr>
<tr>
<td>Create Request</td>
<td>the file that is opened</td>
</tr>
<tr>
<td>Read Request</td>
<td>how much was read</td>
</tr>
</tbody></table></div>
<p>Ask who is <strong>really</strong> the source. An attacker rarely goes straight to his target. He takes over one computer, and goes on from there. This is called <strong>lateral movement</strong>. So a computer from your own network can be the &quot;thief&quot; in a recording, although its owner is asleep.</p>
<h2 id="s-following-the-address">Following the address</h2>
<p>Sort what you find by time:</p>
<pre><code>02:04 - 02:11  mail01   eight users, one wrong password each
02:12:44       mail01   ...
02:31:08       jump01   ...
02:36:12       files01  ...
</code></pre>
<p>Typical chains look like this:</p>
<ol>
<li><strong>Access</strong>: a guessed, stolen or reused password.</li>
<li><strong>Looking around</strong>: mails, shares, wikis. What is there, how do people work here?</li>
<li><strong>Moving on</strong>: to the next computer, with what was found.</li>
<li><strong>Staying</strong>: a key, a new user, a scheduled job, a forwarding rule in the mailbox.</li>
<li><strong>Aim</strong>: money, data, or ransom.</li>
</ol>
<p>Every step is a chance to notice it. And one single closed door in the middle breaks the chain.</p>
<h2 id="s-what-he-left-behind">What he left behind</h2>
<p>Before you say &quot;it is over&quot;, look for things that survive a new password:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Place</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>SSH keys, for all users</td>
<td><code>sudo cat /home/*/.ssh/authorized_keys</code></td>
</tr>
<tr>
<td>new users</td>
<td><code>tail /etc/passwd</code></td>
</tr>
<tr>
<td>scheduled jobs</td>
<td><code>sudo ls /etc/cron.d /var/spool/cron/crontabs</code></td>
</tr>
<tr>
<td>open sessions</td>
<td><code>who</code>, <code>ss -tnp</code></td>
</tr>
<tr>
<td>rules in the mailbox</td>
<td>settings of the mail program</td>
</tr>
</tbody></table></div>
<h2 id="s-the-right-order">The right order</h2>
<ol>
<li><strong>Save</strong> the evidence: copy logs and recordings, note times, change nothing.</li>
<li><strong>Tell</strong> the people who have to decide. In a company, that is never you alone.</li>
<li><strong>Take away</strong> what he has brought: keys, users, programs.</li>
<li><strong>Change</strong> what he has stolen: passwords, at every place where they were used.</li>
<li><strong>Close</strong> the way by which he came.</li>
<li><strong>Watch</strong> if he comes back.</li>
</ol>
<p>Close steps 3 to 5 quickly one after the other. Between them, he may still be in the house. If the evidence shows that money is about to flow, stopping the payment comes before everything else.</p>
<p>In many countries, stolen personal data must be reported to an authority within a short time, in the European Union within 72 hours. Somebody in the company has to know this before it happens.</p>
<h2 id="s-writing-it-down">Writing it down</h2>
<p>A good report is short:</p>
<ul>
<li>What happened, in two sentences that everybody understands.</li>
<li>The timeline, with one time zone for all lines.</li>
<li>What is proven, and what is only suspected. Keep the two apart.</li>
<li>What was done, by whom, and when.</li>
<li>What changes from now on, with a name and a date behind each point.</li>
</ul>
<p>No blame. Tyler had a password that somebody could guess, but the rule for a second factor was missing. A report that hunts guilty people gets fewer honest answers the next time.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61: Incident Response Recommendations</a></li>
<li><a href="https://attack.mitre.org/techniques/T1110/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: Password Spraying</a></li>
<li><a href="https://attack.mitre.org/techniques/T1098/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK: SSH Authorized Keys</a></li>
<li><a href="https://www.ic3.gov/PSA/2023/PSA230324" target="_blank" rel="noopener noreferrer">FBI, IC3: Business Email Compromise Tactics</a></li>
</ul>
`,module:"11-protocols"}]};export{o as default};
