import"./chunk.JYSITELL.js";var o={id:"10-dns-routing",number:10,title:"DNS, DHCP, NAT and routing",tagline:"How a name becomes an address, and how a packet finds its way.",skills:["DNS","dig","Zones and records","Caches and TTL","SPF, DKIM and DMARC","DNSSEC","DHCP","NAT","Routing","OSPF and BGP","Fault finding"],summary:"Every click begins with a name, an address and a way. You follow lookups from the root to the answer, run a zone of your own, protect mail and names against forgery, hand out addresses, translate them, and teach routers the way. At the end you find out why a whole company cannot be reached.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-names-and-dig",title:"Names, the tree, and dig",summary:"People use names, packets use addresses. Learn how names are built, who is responsible for which part, and how to read every line of an answer from dig.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["dns","dig","domain names","top-level domain","nslookup","host"],objectives:["Explain why names exist","Read a name from right to left","Read every line that dig prints","Tell apart the four most common status words"],standards:{nist:["SP 800-81","NICE K0332"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Your first week with names",body:"Mary: the ferry company sends its timetable from www.ferryline.example. Martin says that the page is down, Lily says that it works. Please find out what their computers really ask for.",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/names.txt",content:`Names that we need every day
============================
www.ferryline.example    timetable of the ferries
mail.harbourline.lab     our mail server, seen from outside
www.example              the page that we use for tests
`,age:1}],net:{me:"pc1",names:!0,title:"The office and the internet",about:"dns1 is the name server of the office. Everything else is somewhere out there.",lock:!0,devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[90,260],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}}},sw1:{type:"switch",at:[270,170]},r1:{type:"router",at:[430,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[620,170],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"first",title:"Ask for `www.ferryline.example` with `host`. Which IPv4 address does the name have?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.61"],see:{t:"Why names?",id:"s-why-names"},near:[{k:"ans",v:"2001:db8:61::1",html:"That is the IPv6 address. The task asks for the IPv4 address, the one with dots."},{k:"ans",v:"10.20.4.2",html:"That is the server that you have asked, not the answer."},{k:"cmd",re:"^ping ",fl:"",html:"Ping also shows the address, but it does more than you need. Try <code>host</code>."}],hints:["Type <code>host</code> and the name behind it.","You want the line with &quot;has address&quot;. The long one with colons is the IPv6 address.","<code>host www.ferryline.example</code> says <strong>198.51.100.61</strong>"],learnHtml:"Before a browser can load a page, it needs an address. It asks a name server, and you can ask the same question yourself. <code>host</code> is the shortest tool for this. It answers in small sentences.",answer:{v:"198.51.100.61"},titleHtml:"Ask for <code>www.ferryline.example</code> with <code>host</code>. Which IPv4 address does the name have?"},{id:"dig",title:"Now ask the same with `dig`. Which word stands behind `status:`?",type:"answer_submitted",prompt:"One word",accept:["noerror","no error"],see:{t:"dig, line by line",id:"s-dig-line-by-line"},near:[{k:"ans",v:"query",html:"That is the opcode. The status is right behind it."},{k:"prog",name:"dig"}],hints:["<code>dig www.ferryline.example</code>","The fourth or fifth line has <code>opcode</code>, <code>status</code> and <code>id</code>.","<strong>NOERROR</strong>. The server has found the name."],learnHtml:"<code>dig</code> shows the complete answer, also the parts that other tools hide. It looks like a lot at first. Take your time, and look for one word: <code>status</code> in the line that begins with <code>-&gt;&gt;HEADER&lt;&lt;-</code>.",answer:{v:"noerror"},titleHtml:"Now ask the same with <code>dig</code>. Which word stands behind <code>status:</code>?"},{id:"server",title:"Who has answered you? Find the address in the line `SERVER`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.2","10.20.4.2#53"],see:{t:"dig, line by line",id:"s-dig-line-by-line"},near:[{k:"ans",v:"198.51.100.61",html:"That is the answer. Who has given it to you? Look for <code>SERVER</code>."},{k:"ans",v:"53",html:"That is the port. The address stands before the <code>#</code>."}],hints:["Look below the answer section.","The line begins with <code>;; SERVER:</code>. The part behind <code>#</code> is the port.","<strong>10.20.4.2</strong>, the server dns1 of the office"],learnHtml:"You did not ask the ferry company. You asked the name server of the office, and it has asked others for you. Such a server is a <strong>resolver</strong>. dig tells you who has answered, in one of the last lines.",answer:{v:"10.20.4.2"},titleHtml:"Who has answered you? Find the address in the line <code>SERVER</code>"},{id:"two",title:"Ask for `timetable.ferryline.example`. How many records are in the answer section?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"dig, line by line",id:"s-dig-line-by-line"},near:[{k:"ans",v:"1",html:"Look at the header again, at the number behind ANSWER."},{k:"ans",v:"3",html:"Did you count the question, too? Only the lines below ANSWER SECTION."}],hints:["<code>dig timetable.ferryline.example</code>","Count the lines below <code>ANSWER SECTION</code>, or look at the header.","<strong>2</strong>: timetable is only another name for www, and www has the address."],learnHtml:"A name can point to another name. Then the answer has several lines, and you read them from top to bottom like a chain. The number behind <code>ANSWER:</code> counts them.",answer:{v:"2"},titleHtml:"Ask for <code>timetable.ferryline.example</code>. How many records are in the answer section?"},{id:"root",title:"The top of the tree is a single dot. Ask who is responsible for it: `dig . ns`. How many root servers does this small internet have?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"The tree",id:"s-the-tree"},near:[{k:"ans",v:"13",html:"That is right for the real internet. Here it is a smaller one. What does dig say?"},{k:"cmd",re:"^dig ns *$",fl:"",html:"Put the dot before <code>ns</code>: <code>dig . ns</code>."}],hints:["<code>dig . ns</code>. The dot is the name.","Or shorter: <code>dig . ns +short</code>, and count the lines.","<strong>2</strong>: a.root.lab and b.root.lab. The real internet has 13 names, a to m."],learnHtml:"Every name ends, strictly speaking, with a dot. This dot is the root of the tree. The type <code>ns</code> asks: which name servers are responsible for this part?",answer:{v:"2"},titleHtml:"The top of the tree is a single dot. Ask who is responsible for it: <code>dig . ns</code>. How many root servers does this small internet have?"},{id:"tld",title:"Below the root is `example`. Which name servers are responsible for it? Type one of them",type:"answer_submitted",prompt:"Name of a server",accept:["a.nic.example","b.nic.example","a.nic.example.","b.nic.example."],see:{t:"The tree",id:"s-the-tree"},near:[{k:"ans",v:"a.root.lab",html:"That is a root server. Ask for the name servers of <code>example.</code>"},{k:"ans",v:"ns1.ferryline.example",html:"That is one step too far down. Ask for <code>example.</code>"}],hints:["The same question, but for <code>example.</code> instead of the dot.","<code>dig example. ns +short</code>","<strong>a.nic.example</strong> or b.nic.example"],learnHtml:'One step down from the root, you find the top-level domains. Each has its own name servers. They do not know the address of <a href="http://www.ferryline.example" target="_blank" rel="noopener noreferrer">www.ferryline.example</a>, but they know whom to ask next.',answer:{v:"a.nic.example"},titleHtml:"Below the root is <code>example</code>. Which name servers are responsible for it? Type one of them"},{id:"typo",title:"Martin has typed `www.ferrylin.example`. Ask for exactly this name. Which status do you get?",type:"answer_submitted",prompt:"One word",accept:["nxdomain"],see:{t:"The status words",id:"s-the-status-words"},near:[{k:"ans",v:"noerror",html:'Did you type it without the &quot;e&quot; at the end of ferrylin? Martin&#39;s name is <a href="http://www.ferrylin.example" target="_blank" rel="noopener noreferrer">www.ferrylin.example</a>.'},{k:"cmd",re:"dig .*ferryline",fl:"",html:"That is the right name. For this task, type it with Martin&#39;s mistake."}],hints:["<code>dig</code> with the name exactly as Martin typed it.","Look at the word behind <code>status</code>.","<strong>NXDOMAIN</strong>: non-existent domain. The page is not down, the name is wrong."],learnHtml:"Two people, two results. Martin says the page is down. Compare his name with the right one, letter by letter, and then ask for his version. A name server is very exact.",answer:{v:"nxdomain"},titleHtml:"Martin has typed <code>www.ferrylin.example</code>. Ask for exactly this name. Which status do you get?"},{id:"empty",title:"Ask for the mail server of `www.ferryline.example` (type `mx`). There is no answer. Which status is it this time?",type:"answer_submitted",prompt:"One word",accept:["noerror"],see:{t:"The status words",id:"s-the-status-words"},near:[{k:"ans",v:"nxdomain",html:"That would mean that the name does not exist. Look again."},{k:"ans",v:"0",html:"That is the number of answers. Which word stands behind <code>status:</code>?"}],hints:["The type stands behind the name: <code>dig NAME mx</code>","<code>dig www.ferryline.example mx</code>, and look at both numbers: status and ANSWER.","<strong>NOERROR</strong> with <code>ANSWER: 0</code>. The name is there, a record of this type is not."],learnHtml:"Now ask for something that does not exist, although the name does. www is a web server, and nobody sends mail to it. Many people take the empty answer for an error. It is not one.",answer:{v:"noerror"},titleHtml:"Ask for the mail server of <code>www.ferryline.example</code> (type <code>mx</code>). There is no answer. Which status is it this time?"},{id:"aa",title:"Ask the server of the ferry company directly: `@ns1.ferryline.example`. Which new flag stands behind `qr`?",type:"answer_submitted",prompt:"Two letters",accept:["aa"],see:{t:"The flags",id:"s-the-flags"},near:[{k:"ans",v:"rd",html:"That one was there before. Which one is new?"},{k:"ans",v:"qr",html:"The question is about the flag behind qr."}],hints:["<code>dig @ns1.ferryline.example www.ferryline.example</code>","Compare the line <code>flags:</code> with the answer from before.","<strong>aa</strong>, authoritative answer"],learnHtml:"So far, all answers came second hand from the office server. With <code>@</code> you ask somebody else, here the server that is responsible for the ferry company. It does not have to ask anybody.",answer:{v:"aa"},titleHtml:"Ask the server of the ferry company directly: <code>@ns1.ferryline.example</code>. Which new flag stands behind <code>qr</code>?"},{id:"refused",title:"Ask the same server for `www.example`, which is not its business. Which status comes back?",type:"answer_submitted",prompt:"One word",accept:["refused"],see:{t:"The status words",id:"s-the-status-words"},near:[{k:"ans",v:"nxdomain",html:"The server does not say that the name is wrong. It does not want to say anything. Read the status again."}],hints:["Ask ns1.ferryline.example for <code>www.example</code>.","<code>dig @ns1.ferryline.example www.example</code>","<strong>REFUSED</strong>. dig also warns you: recursion requested but not available."],learnHtml:"A company server answers questions about its own names, and nothing else. If it searched the whole internet for strangers, it would be an <strong>open resolver</strong>. Attackers use those to flood others with answers.",answer:{v:"refused"},titleHtml:"Ask the same server for <code>www.example</code>, which is not its business. Which status comes back?"},{id:"reverse",title:"In a log file you see `203.0.113.25`. Which name belongs to it?",type:"answer_submitted",prompt:"Name",accept:["mail.harbourline.lab","mail.harbourline.lab."],see:{t:"From an address back to a name",id:"s-from-an-address-back-to-a-name"},near:[{k:"cmd",re:"^dig (?!.*-x).*203\\.0\\.113\\.25",fl:"",html:"Without -x, dig takes the address for a name. <code>dig -x 203.0.113.25</code>"}],hints:["dig has the option <code>-x</code> for this.","<code>dig -x 203.0.113.25 +short</code>","<strong>mail.harbourline.lab</strong>. This is your own mail server, seen from outside."],learnHtml:"Somebody has written an address into a log, and you want to know who it is. For this there is a second tree, where the address stands backwards. You do not have to turn it round yourself.",answer:{v:"mail.harbourline.lab"},titleHtml:"In a log file you see <code>203.0.113.25</code>. Which name belongs to it?"},{id:"other",title:"Ask for the mail servers of `harbourline.lab` with another tool: `nslookup` or `host`",type:"simulated_state",condition:"typed(/^(nslookup|host)\\b.*\\bharbourline\\.lab/i) && digtype == MX || typed(/^host .*mx.*harbourline\\.lab/i)",see:{t:"Other tools",id:"s-other-tools"},near:[{k:"cmd",re:"^nslookup (?!.*-(type|q|querytype)=)",fl:"",html:"Without a type you only get the address. Add <code>-type=mx</code>."},{k:"cmd",re:"^host (?!.*-t)",fl:"",html:"That works, too, if you look at the lines with &quot;mail is handled by&quot;. For this task, add <code>-t mx</code>."}],hints:["The type is <code>mx</code>, and each tool has its own way to say that.","<code>host -t mx NAME</code> or <code>nslookup -type=mx NAME</code>","<code>nslookup -type=mx harbourline.lab</code>"],learnHtml:"On a foreign computer, dig is often missing. <code>nslookup</code> is on every Windows computer, and <code>host</code> on most Linux computers. Learn one question in all three. You want to know who takes the mail for harbourline.lab.",answer:{cmds:["nslookup -type=mx harbourline.lab"]},titleHtml:"Ask for the mail servers of <code>harbourline.lab</code> with another tool: <code>nslookup</code> or <code>host</code>"},{id:"list",title:"Write the addresses of the three names in `~/names.txt` into the file `~/addresses.txt`, and nothing else",type:"simulated_state",condition:"has(/home/learner/addresses.txt, /198\\.51\\.100\\.61/) && has(/home/learner/addresses.txt, /203\\.0\\.113\\.25/) && has(/home/learner/addresses.txt, /198\\.51\\.100\\.10\\b/) && !has(/home/learner/addresses.txt, /[a-z;]/)",see:{t:"Short forms",id:"s-short-forms"},near:[{k:"if",cond:"has(/home/learner/addresses.txt, /[;a-z]/)",html:"There are names or comments in the file. Use <code>+short</code>."},{k:"if",cond:"exists(/home/learner/addresses.txt) && !has(/home/learner/addresses.txt, /203\\.0\\.113\\.25/)",html:"One address is missing. With <code>&gt;</code> each command overwrites the file. Use one command, or <code>&gt;&gt;</code>."}],hints:["<code>+short</code> leaves everything out but the data.","One command is enough: write all three names behind <code>dig +short</code>.","<code>dig +short www.ferryline.example mail.harbourline.lab www.example &gt; ~/addresses.txt</code>"],learnHtml:"Now something useful: a list that a program can read. No comments, no names, only addresses. dig can answer several questions in one command, and <code>&gt;</code> writes the result into a file.",answer:{cmds:["dig +short www.ferryline.example mail.harbourline.lab www.example > ~/addresses.txt"]},titleHtml:"Write the addresses of the three names in <code>~/names.txt</code> into the file <code>~/addresses.txt</code>, and nothing else"}],flags:[],quiz:[{id:"q1",prompt:"In `www.ferryline.example`, which part is the top-level domain?",options:["www","The dot between www and ferryline","example","ferryline"],correct:2,explanation:"Read from the right. After the invisible root comes the top-level domain, then the domain, then the names inside it.",promptHtml:"In <code>www.ferryline.example</code>, which part is the top-level domain?",optionsHtml:["www","The dot between www and ferryline","example","ferryline"],explHtml:"Read from the right. After the invisible root comes the top-level domain, then the domain, then the names inside it."},{id:"q2",prompt:"What does NXDOMAIN mean?",options:["You are not allowed to ask this server","The name does not exist","The name server is switched off","The name exists, but it has no record of this type"],correct:1,explanation:"It is a real answer from a working server: no such name. Look for a typing mistake first.",promptHtml:"What does NXDOMAIN mean?",optionsHtml:["You are not allowed to ask this server","The name does not exist","The name server is switched off","The name exists, but it has no record of this type"],explHtml:"It is a real answer from a working server: no such name. Look for a typing mistake first."},{id:"q3",prompt:"`status: NOERROR`, but `ANSWER: 0`. What do you know?",options:["The name does not exist at all","The answer was lost on its way back to you","The name exists, only not with this type","dig is broken"],correct:2,explanation:"People call this NODATA. For example, www has an address but no mail server.",promptHtml:"<code>status: NOERROR</code>, but <code>ANSWER: 0</code>. What do you know?",optionsHtml:["The name does not exist at all","The answer was lost on its way back to you","The name exists, only not with this type","dig is broken"],explHtml:"People call this NODATA. For example, www has an address but no mail server."},{id:"q4",prompt:"What does the flag `aa` say?",options:["The answer came from a cache","The answer contains several addresses in a random order","The server is responsible for this name itself","The answer is encrypted"],correct:2,explanation:"aa means authoritative answer. The office server passes on what it has heard, so its answer has no aa.",promptHtml:"What does the flag <code>aa</code> say?",optionsHtml:["The answer came from a cache","The answer contains several addresses in a random order","The server is responsible for this name itself","The answer is encrypted"],explHtml:"aa means authoritative answer. The office server passes on what it has heard, so its answer has no aa."},{id:"q5",prompt:"Which name is complete, with nothing left to guess?",options:["www","www.ferryline","ferryline","www.ferryline.example."],correct:3,explanation:"With the last dot, the name reaches up to the root. This is a fully qualified domain name (FQDN).",promptHtml:"Which name is complete, with nothing left to guess?",optionsHtml:["www",'<a href="http://www.ferryline" target="_blank" rel="noopener noreferrer">www.ferryline</a>',"ferryline",'<a href="http://www.ferryline.example" target="_blank" rel="noopener noreferrer">www.ferryline.example</a>.'],explHtml:"With the last dot, the name reaches up to the root. This is a fully qualified domain name (FQDN)."}],groups:[{title:"The first questions",checks:["first","dig","server","two"]},{title:"Up the tree",checks:["root","tld"]},{title:"What the status tells you",checks:["typo","empty","aa","refused"]},{title:"Other directions",checks:["reverse","other","list"]}],walk:`<ol>
<li><code>host www.ferryline.example</code>: 198.51.100.61</li>
<li><code>dig www.ferryline.example</code>: NOERROR</li>
<li>The line <code>SERVER</code>: 10.20.4.2</li>
<li><code>dig timetable.ferryline.example</code>: 2 records, first another name, then its address</li>
<li><code>dig . ns</code>: 2 root servers</li>
<li><code>dig example. ns +short</code>: a.nic.example and b.nic.example</li>
<li><code>dig www.ferrylin.example</code>: NXDOMAIN</li>
<li><code>dig www.ferryline.example mx</code>: NOERROR with ANSWER: 0</li>
<li><code>dig @ns1.ferryline.example www.ferryline.example</code>: the flag aa</li>
<li><code>dig @ns1.ferryline.example www.example</code>: REFUSED</li>
<li><code>dig -x 203.0.113.25 +short</code>: mail.harbourline.lab</li>
<li><code>nslookup -type=mx harbourline.lab</code> or <code>host -t mx harbourline.lab</code></li>
<li><code>dig +short www.ferryline.example mail.harbourline.lab www.example &gt; ~/addresses.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why computers need names at all</li>
<li>How a name is built, and who is responsible for each part</li>
<li>How to read every line that <code>dig</code> prints</li>
<li>What NOERROR, NXDOMAIN, SERVFAIL and REFUSED mean</li>
</ul>
<h2 id="s-why-names">Why names?</h2>
<p>Packets need an address, such as 198.51.100.61. People do not want to remember that. And the address may change tomorrow, when the server moves to another provider. So people use a <strong>name</strong>, and a service translates it at the moment when it is needed. This service is the <strong>Domain Name System</strong>, in short <strong>DNS</strong>.</p>
<p>Until the 1980s, there was a single file with all names of the network, HOSTS.TXT. Everybody copied it from one computer in California. With some hundred computers that was fine. With some thousand it was not, so DNS was invented in 1983. Its idea: nobody has the whole list. Each part of the list is kept by the people who own it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Name server</strong></td>
<td>A program that answers questions about names. It waits on port 53</td>
</tr>
<tr>
<td><strong>Record</strong></td>
<td>One line of data that belongs to a name, for example its address</td>
</tr>
<tr>
<td><strong>Lookup</strong>, to <strong>resolve</strong> a name</td>
<td>To find the record for a name</td>
</tr>
<tr>
<td><strong>Resolver</strong></td>
<td>A name server that does the whole search for you. In an office, usually your DNS server</td>
</tr>
</tbody></table></div>
<p>Almost everything begins with a lookup: each web page, each mail, each update. So if DNS does not work, &quot;the internet is down&quot;, although every cable is fine. And whoever controls the answers controls where you end up.</p>
<h2 id="s-the-tree">The tree</h2>
<p>A name is read <strong>from right to left</strong>. Each dot is a step down.</p>
<pre><code>                    .                     the root
          __________|__________
         |                     |
      example                 lab         top-level domains (TLD)
      ___|_____                |
     |         |          harbourline     domains
 ferryline  northpier       ___|___
  ___|___                  |       |
 |       |               www     mail     names inside the domain
www   timetable
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part of <code>www.ferryline.example.</code></th>
<th>Name</th>
<th>Who decides</th>
</tr>
</thead>
<tbody><tr>
<td>the last <code>.</code></td>
<td><strong>Root</strong></td>
<td>A few organisations run the root servers</td>
</tr>
<tr>
<td><code>example</code></td>
<td><strong>Top-level domain</strong></td>
<td>A <strong>registry</strong>. Real ones are <code>com</code>, <code>org</code>, <code>uk</code>, <code>de</code></td>
</tr>
<tr>
<td><code>ferryline</code></td>
<td><strong>Domain</strong></td>
<td>The company that has registered it, through a <strong>registrar</strong></td>
</tr>
<tr>
<td><code>www</code></td>
<td>A name inside</td>
<td>The same company. It can invent as many as it likes</td>
</tr>
</tbody></table></div>
<p>A part between two dots is a <strong>label</strong>: at most 63 characters, letters, digits and hyphens. A whole name has at most 253 characters. Capital letters make no difference.</p>
<p>A name that goes all the way up to the root is a <strong>fully qualified domain name</strong>, in short <strong>FQDN</strong>. Written exactly, it ends with a dot: <code>www.ferryline.example.</code> Most programs add the dot for you.</p>
<p>One warning for later: the important part of a name is on the <strong>right</strong>. <code>ferryline.example.login-help.lab</code> does not belong to the ferry company, but to the owner of <code>login-help.lab</code>. Many false links work like this.</p>
<blockquote>
<p>The internet in these labs is a small one. It has only two top-level domains, <code>example</code> and <code>lab</code>, and its root servers are called <code>a.root.lab</code> and <code>b.root.lab</code>. In the real world, there are more than a thousand top-level domains, and 13 root server names, <code>a.root-servers.net</code> to <code>m.root-servers.net</code>. Everything else works in the same way.</p>
</blockquote>
<h2 id="s-dig-line-by-line">dig, line by line</h2>
<p><code>dig</code> asks a name server and shows you everything that comes back. It is the tool that professionals use.</p>
<pre><code>$ dig www.ferryline.example

; &lt;&lt;&gt;&gt; DiG 9.18.28-0ubuntu0.24.04.1-Ubuntu &lt;&lt;&gt;&gt; www.ferryline.example
;; global options: +cmd
;; Got answer:
;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: NOERROR, id: 62010
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1

;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 1232
;; QUESTION SECTION:
;www.ferryline.example.         IN      A

;; ANSWER SECTION:
www.ferryline.example.  300     IN      A       198.51.100.61

;; Query time: 63 msec
;; SERVER: 10.20.4.2#53(10.20.4.2) (UDP)
;; WHEN: Wed Nov 18 09:14:09 UTC 2026
;; MSG SIZE  rcvd: 66
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Line</th>
<th>What it says</th>
</tr>
</thead>
<tbody><tr>
<td><code>status</code></td>
<td>Did it work? See the next section</td>
</tr>
<tr>
<td><code>id</code></td>
<td>A random number. Question and answer have the same one</td>
</tr>
<tr>
<td><code>flags</code></td>
<td>Small yes-or-no signs, see below</td>
</tr>
<tr>
<td><code>ANSWER: 1</code></td>
<td>How many records are in each section</td>
</tr>
<tr>
<td><code>OPT PSEUDOSECTION</code></td>
<td>EDNS: both sides agree on extras, such as answers larger than 512 bytes</td>
</tr>
<tr>
<td><code>; COOKIE: ... (good)</code></td>
<td>You will often see this in reality, not in this lab. A random number that both sides remember, against forged senders</td>
</tr>
<tr>
<td><code>QUESTION SECTION</code></td>
<td>What you have asked. The type <code>A</code> means: the IPv4 address</td>
</tr>
<tr>
<td><code>ANSWER SECTION</code></td>
<td>The result. This is the line you want</td>
</tr>
<tr>
<td><code>Query time</code></td>
<td>How long it took. Near 0 means that the answer was already in a cache</td>
</tr>
<tr>
<td><code>SERVER</code></td>
<td>Who has answered. <code>#53</code> is the port</td>
</tr>
</tbody></table></div>
<p>An answer line has five columns: the name, the <strong>TTL</strong> (for how many seconds you may remember this), the class (always <code>IN</code> for internet), the type, and the data.</p>
<h3 id="s-the-flags">The flags</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Flag</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>qr</code></td>
<td>This is an answer (query response)</td>
</tr>
<tr>
<td><code>rd</code></td>
<td>You wanted the server to do the whole search (recursion desired)</td>
</tr>
<tr>
<td><code>ra</code></td>
<td>The server offers that (recursion available)</td>
</tr>
<tr>
<td><code>aa</code></td>
<td><strong>Authoritative answer</strong>: the server is responsible for this name itself</td>
</tr>
<tr>
<td><code>ad</code></td>
<td>The server has checked the signatures (DNSSEC, lab 9)</td>
</tr>
</tbody></table></div>
<h3 id="s-short-forms">Short forms</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>dig NAME +short</code></td>
<td>Only the data</td>
</tr>
<tr>
<td><code>dig NAME +noall +answer</code></td>
<td>Only the answer lines</td>
</tr>
<tr>
<td><code>dig NAME mx</code></td>
<td>Another type of record. <code>mx</code> is the mail server</td>
</tr>
<tr>
<td><code>dig @SERVER NAME</code></td>
<td>Ask this server, and not your own</td>
</tr>
<tr>
<td><code>dig -x ADDRESS</code></td>
<td>Backwards, from the address to the name</td>
</tr>
</tbody></table></div>
<h2 id="s-the-status-words">The status words</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Status</th>
<th>Means</th>
<th>What to do</th>
</tr>
</thead>
<tbody><tr>
<td><code>NOERROR</code></td>
<td>The name exists. Is there an answer? <code>ANSWER: 0</code> means: not with this type</td>
<td>Ask for another type</td>
</tr>
<tr>
<td><code>NXDOMAIN</code></td>
<td>This name does not exist</td>
<td>Look for a typing mistake</td>
</tr>
<tr>
<td><code>SERVFAIL</code></td>
<td>The server tried and could not find out</td>
<td>Ask another server. The fault may be on the other side</td>
</tr>
<tr>
<td><code>REFUSED</code></td>
<td>The server does not want to answer <strong>you</strong></td>
<td>Ask your own server</td>
</tr>
</tbody></table></div>
<p>If there is no answer at all, you see <code>communications error ... timed out</code> and <code>no servers could be reached</code>. Then the problem is the way to the server, not the name.</p>
<p>The difference between NXDOMAIN and an empty NOERROR is important. The first says &quot;there is no such person&quot;, the second says &quot;I know this person, but he has no telephone&quot;.</p>
<h2 id="s-other-tools">Other tools</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Tool</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td><code>host NAME</code></td>
<td>Short sentences instead of tables. <code>host -t mx NAME</code> asks for a type</td>
</tr>
<tr>
<td><code>nslookup NAME</code></td>
<td>Exists on Windows, too. <code>nslookup -type=mx NAME</code></td>
</tr>
<tr>
<td><code>getent hosts NAME</code></td>
<td>Shows what normal programs get. It also reads the file <code>/etc/hosts</code></td>
</tr>
</tbody></table></div>
<p><code>Non-authoritative answer</code> in nslookup means the same as a missing <code>aa</code>: the server has this from somebody else.</p>
<h2 id="s-from-an-address-back-to-a-name">From an address back to a name</h2>
<p>Log files are full of addresses. <code>dig -x 203.0.113.25</code> asks for the name. Behind this is a second tree with the strange name <code>in-addr.arpa</code>, in which addresses stand backwards: <code>25.113.0.203.in-addr.arpa</code>. The owner of the <strong>address</strong> writes this name, usually the provider. Nobody checks whether it is true, so do not take it as proof.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1034" target="_blank" rel="noopener noreferrer">RFC 1034, Domain names: concepts and facilities</a></li>
<li><a href="https://bind9.readthedocs.io/en/latest/manpages.html#dig-dns-lookup-utility" target="_blank" rel="noopener noreferrer">dig manual, BIND 9</a></li>
<li><a href="https://www.iana.org/domains/root/db" target="_blank" rel="noopener noreferrer">IANA, the root zone database with all top-level domains</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"02-following-a-lookup",title:"Following a lookup",summary:"One question to your name server sets three others in motion. Walk the way yourself, from the root to the server that really knows, and see what happens when one of them fails.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["dns","resolver","root server","delegation","glue","dig trace"],objectives:["Name the four roles in a lookup","Follow referrals by hand","Read dig +trace","Explain what a resolver remembers and why that helps when servers fail"],standards:{nist:["SP 800-81","NICE K0332"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","netlab","packets","files","dns1","guide"],open:["netlab","terminal"],banner:!1,notify:{title:"Who knows the ferry?",body:"ops: dns1 answers all questions of the office. But where does it get the answers from? For this lab we have drawn the four servers on the map. Ask them yourself.",icon:"netlab"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/servers.txt",content:`Drawn on the map of the Network Lab
===================================
root    192.0.2.4        a.root.lab
tld     192.0.2.40       a.nic.example
ns1     198.51.100.60    ns1.ferryline.example
www     198.51.100.61    www.ferryline.example

Recording: /srv/captures/lookup.pcap
What dns1 sent and received last night, when two names were asked for.
`,age:0}],net:{me:"pc1",names:{servers:{"a.nic.example":{ip:"192.0.2.40",ms:20}}},title:"From the office to the root",about:"The internet has millions of name servers. These three are enough for one lookup.",lock:!0,devices:{pc1:{type:"pc",at:[80,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[80,270],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The resolver of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}},linux:{world:{admin:!0}}},sw1:{type:"switch",at:[220,180]},r1:{type:"router",at:[340,180],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router of the office"},net1:{type:"router",at:[470,180],ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"192.0.2.1/24"},eth2:{ip:"198.51.100.1/24"}},info:"Stands here for the whole internet"},sw8:{type:"switch",at:[590,90],label:""},sw9:{type:"switch",at:[590,280],label:""},root:{type:"server",at:[720,40],ip:"192.0.2.4/24",gw:"192.0.2.1",info:"a.root.lab, a root server",services:{ssh:!1,dns:{is:"a.root.lab"}}},tld:{type:"server",at:[720,150],ip:"192.0.2.40/24",gw:"192.0.2.1",info:"a.nic.example, responsible for example",services:{ssh:!1,dns:{is:"a.nic.example"}}},ns1:{type:"server",at:[720,250],ip:"198.51.100.60/24",gw:"198.51.100.1",info:"ns1.ferryline.example, responsible for ferryline.example",services:{ssh:!1,dns:{is:"ns1.ferryline.example"}}},www:{type:"server",at:[720,350],ip:"198.51.100.61/24",gw:"198.51.100.1",info:"The web server of the ferry company",services:{http:{body:`Ferryline. Next ferry: 14:05, pier 2.
`}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","net1:eth0",{cat:"fibre",len:900}],"net1:eth1 sw8","net1:eth2 sw9","root sw8","tld sw8","ns1 sw9","www sw9"],notes:[{at:[20,30],w:270,h:320,text:"Office",tone:0},{at:[540,-10],w:280,h:430,text:"Somewhere on the internet",tone:1}],captures:[{path:"/srv/captures/lookup.pcap",on:"dns1:eth0",at:"2026-11-17T22:15:00Z",run:["[pc1] dig @10.20.4.2 www.ferryline.example","wait 20","[pc1] dig @10.20.4.2 mail.ferryline.example"]}],events:[{after:"twice",off:"tld"}]}},checks:[{id:"role",title:"Ask the root server directly: `dig @192.0.2.4 www.ferryline.example`. It sends no answer, but a hint. For which zone does it name servers in the AUTHORITY section?",type:"answer_submitted",prompt:"Name of the zone",accept:["example","example.","the zone example"],see:{t:"A referral",id:"s-a-referral"},near:[{k:"ans",v:"a.nic.example",html:"That is one of the servers. For which zone is it responsible? Look at the first column."},{k:"ans",v:".",html:"The root is the one that you have asked. For which zone does it name servers?"},{k:"cmd",re:"^dig (?!.*@).*ferryline",fl:"",html:"That went to your own server. With <code>@192.0.2.4</code> you ask the root."}],hints:["<code>dig @192.0.2.4 www.ferryline.example</code>","There is no answer section. Look at the AUTHORITY SECTION, first column.","<strong>example</strong>. The root says: ask the servers of <code>example</code>."],learnHtml:"On the map you see the servers that work on one single question. Begin at the top. The root server gets questions from the whole world, so it does not do anybody&#39;s homework. It tells you who knows more.",answer:{v:"example"},titleHtml:"Ask the root server directly: <code>dig @192.0.2.4 www.ferryline.example</code>. It sends no answer, but a hint. For which zone does it name servers in the AUTHORITY section?"},{id:"tld",title:"Follow the hint, and ask `192.0.2.40` the same question. Which name server is the first in its AUTHORITY section?",type:"answer_submitted",prompt:"Name of the server",accept:["ns1.ferryline.example","ns1.ferryline.example.","ns1"],see:{t:"Four steps",id:"s-four-steps"},near:[{k:"ans",v:"ferryline.example",html:"That is the zone. Which server is responsible for it? Look at the last column."},{k:"ans",v:"a.nic.example",html:"That is the server that you are asking now. Whom does it name?"}],hints:["Only the address behind the <code>@</code> changes.","<code>dig @192.0.2.40 www.ferryline.example</code>, and look at the last column of the AUTHORITY SECTION.","<strong>ns1.ferryline.example</strong>"],learnHtml:"One step down. The server <code>tld</code> is responsible for everything that ends with <code>example</code>. It has a long list of domains, and for each one the servers that look after it.",answer:{v:"ns1.ferryline.example"},titleHtml:"Follow the hint, and ask <code>192.0.2.40</code> the same question. Which name server is the first in its AUTHORITY section?"},{id:"glue",title:"To ask this server, you need its address. The answer has it, too. In which section?",type:"answer_submitted",prompt:"One word",accept:["additional","additional section","the additional section"],see:{t:"Glue",id:"s-glue"},near:[{k:"ans",v:"authority",html:"There are the names. Where are the addresses, type A?"},{k:"ans",v:"answer",html:"The answer section is empty, because this server does not know the answer."}],hints:["Look through all sections of the last answer.","<code>dig @192.0.2.40 www.ferryline.example</code>. Where does a line with type A stand?","In the <strong>ADDITIONAL</strong> section. Such a record is called glue."],learnHtml:"A circle: ns1.ferryline.example can tell you every address in ferryline.example, also its own. But to ask it, you need its address first. So the server above gives you the address, without being asked for it.",answer:{v:"additional"},titleHtml:"To ask this server, you need its address. The answer has it, too. In which section?"},{id:"last",title:"Ask this third server for `www.ferryline.example`. It knows the answer",type:"simulated_state",condition:"typed(/^dig\\b.*@(198\\.51\\.100\\.60|ns1\\.ferryline\\.example)/) && asked(ns1, www.ferryline.example, A) && dig == www.ferryline.example",see:{t:"Four steps",id:"s-four-steps"},near:[{k:"if",cond:"typed(/@198\\.51\\.100\\.61/)",html:"198.51.100.61 is the web server. The name server is 198.51.100.60."}],hints:["The address is in the last answer, and also in <code>~/servers.txt</code>.","<code>dig @198.51.100.60 www.ferryline.example</code>"],learnHtml:"Now you have an address, and it belongs to a server that must know. It is authoritative for the zone. Compare the flags with those of the first two servers.",answer:{cmds:["dig @198.51.100.60 www.ferryline.example"]},titleHtml:"Ask this third server for <code>www.ferryline.example</code>. It knows the answer"},{id:"trace",title:"The same way in one command: follow `www.ferryline.example` with `dig +trace`",type:"simulated_state",condition:"dig-trace == www.ferryline.example",see:{t:"dig +trace",id:"s-dig-trace"},near:[{k:"cmd",re:"^dig (?!.*\\+trace).*www",fl:"",html:"Add <code>+trace</code>."},{k:"cmd",re:"^traceroute ",fl:"",html:"traceroute follows packets from router to router. Here you want <code>dig +trace</code>, which follows a name."}],hints:["The option is called <code>+trace</code>.","<code>dig +trace www.ferryline.example</code>"],learnHtml:"You have walked the whole way by hand. dig can do that, too. It asks your own server only for the names of the root servers, and then goes from server to server like a resolver.",answer:{cmds:["dig +trace www.ferryline.example"]},titleHtml:"The same way in one command: follow <code>www.ferryline.example</code> with <code>dig +trace</code>"},{id:"received",title:"How many lines with `Received` does this trace have, so how many servers were asked?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"dig +trace",id:"s-dig-trace"},near:[{k:"ans",v:"3",html:"Did you count the first one, from 10.20.4.2? It has sent the list of root servers."}],hints:["Count the lines that begin with <code>;; Received</code>.","<code>dig +trace www.ferryline.example | grep -c Received</code>","<strong>4</strong>: your own server, the root, the server of <code>example</code>, and ns1"],learnHtml:"Each block ends with a line that tells you who sent it, how large it was, and how long it took. When a lookup is slow, this is where you find the server that is to blame.",answer:{v:"4"},titleHtml:"How many lines with <code>Received</code> does this trace have, so how many servers were asked?"},{id:"tail",title:"The resolver `dns1` does the same work for the whole office. In `/srv/captures/lookup.pcap` it was recorded. How many questions about `www` has dns1 (10.20.4.2) sent out?",detail:"`tcpdump -n -r /srv/captures/lookup.pcap src host 10.20.4.2`",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Recorded packets",id:"s-recorded-packets"},near:[{k:"ans",v:"4",html:"One of the lines is the answer to pc1. Count only those with a question mark behind the A."},{k:"ans",v:"1",html:"pc1 sent one question to dns1. How many did dns1 send to others?"}],hints:["<code>tcpdump -n -r /srv/captures/lookup.pcap src host 10.20.4.2</code>","Count the lines with <code>A? www</code>. The lines that go to 10.20.4.21 are answers, not questions.","<strong>3</strong>: to the root, to <code>example</code>, and to ns1"],learnHtml:"Your colleagues do not walk through the tree. They ask dns1, and it does the walking. Last night somebody recorded what goes in and out of dns1. The filter <code>src host 10.20.4.2</code> shows only the packets that it has sent.",answer:{v:"3"},titleHtml:"The resolver <code>dns1</code> does the same work for the whole office. In <code>/srv/captures/lookup.pcap</code> it was recorded. How many questions about <code>www</code> has dns1 (10.20.4.2) sent out?",detailHtml:"<code>tcpdump -n -r /srv/captures/lookup.pcap src host 10.20.4.2</code>"},{id:"once",title:"Twenty seconds later, `pc1` wanted `mail.ferryline.example`. How many questions did dns1 send for this name?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"What the resolver remembers",id:"s-what-the-resolver-remembers"},near:[{k:"ans",v:"3",html:"That was the first name. Count the lines with <code>A? mail</code>."},{k:"ans",v:"0",html:"dns1 knew the way, but not yet this name. Look for <code>A? mail</code>."}],hints:["The same command. Look for <code>A? mail</code>.","<code>tcpdump -n -r /srv/captures/lookup.pcap src host 10.20.4.2 | grep &#39;A? mail&#39;</code>","<strong>1</strong>. dns1 went directly to ns1, because it still knew who is responsible."],learnHtml:"Twenty seconds later comes a second name from the same domain. Watch what is missing now. dns1 has kept not only the answer, but also the way.",answer:{v:"1"},titleHtml:"Twenty seconds later, <code>pc1</code> wanted <code>mail.ferryline.example</code>. How many questions did dns1 send for this name?"},{id:"packets",title:"Open the recording in the Packet Viewer, and look into one DNS packet",type:"simulated_state",condition:"pk.file == /srv/captures/lookup.pcap && frame.DNS",see:{t:"Look into DNS in the Packet Viewer",id:"s-look-into-dns-in-the-packet-viewer"},near:[{k:"if",cond:"pk.file == /srv/captures/lookup.pcap && !frame.DNS",html:"The file is open. Now click a packet with DNS in the column Protocol."}],hints:["Open the Files window, go to <code>/srv/captures</code>, and open the file.","In the Packet Viewer it is File, Open. Then click a line with the protocol DNS."],learnHtml:"The same recording, but in full. In a DNS packet you find all parts that dig shows, and the byte of each one. Look for a referral: an answer without answers.",answer:{steps:["In the Packet Viewer it is File, Open.","Then click a line with the protocol DNS."]},titleHtml:"Open the recording in the Packet Viewer, and look into one DNS packet"},{id:"twice",title:"Now let dns1 work: ask your own server for `www.ferryline.example`, and then for `mail.ferryline.example`",type:"simulated_state",condition:"asked(dns1, www.ferryline.example) && asked(dns1, mail.ferryline.example) && cached(dns1, mail.ferryline.example)",see:{t:"What the resolver remembers",id:"s-what-the-resolver-remembers"},near:[{k:"if",cond:"asked(dns1, www.ferryline.example) && !asked(dns1, mail.ferryline.example)",html:"And now the second name: mail.ferryline.example."}],hints:["Without <code>@</code>, dig asks dns1.","<code>dig www.ferryline.example</code>, then <code>dig mail.ferryline.example</code>"],learnHtml:"Now ask your own server, as every program in the office does. In the Network Lab, the tab Story tells you what each device thinks. dns1 learns two addresses, and also who is responsible for ferryline.example.",answer:{cmds:["dig www.ferryline.example","dig mail.ferryline.example"]},titleHtml:"Now let dns1 work: ask your own server for <code>www.ferryline.example</code>, and then for <code>mail.ferryline.example</code>"},{id:"down",title:"The server `tld` has just failed. Ask for `timetable.ferryline.example`. Do you still get an address? Type the status",type:"answer_submitted",prompt:"One word",accept:["noerror"],see:{t:"What the resolver remembers",id:"s-what-the-resolver-remembers"},near:[{k:"ans",v:"servfail",html:"Did you type the name exactly? timetable.ferryline.example"}],hints:["Ask for the name as always, without <code>@</code>.","<code>dig timetable.ferryline.example</code>","<strong>NOERROR</strong>. dns1 still knows the way to ns1, and does not need the level above."],learnHtml:"Something has happened: the server <code>tld</code> is dark on the map. Nobody can tell you now who is responsible for a domain below <code>example</code>. Is that the end for the ferry company?",answer:{v:"noerror"},titleHtml:"The server <code>tld</code> has just failed. Ask for <code>timetable.ferryline.example</code>. Do you still get an address? Type the status"},{id:"fail",title:"And now a domain that dns1 has never heard of: `www.northpier.example`. Which status comes after a few seconds?",type:"answer_submitted",prompt:"One word",accept:["servfail"],see:{t:"What the resolver remembers",id:"s-what-the-resolver-remembers"},near:[{k:"ans",v:"nxdomain",html:"That would be a clear no from a responsible server. Look again."},{k:"ans",v:"refused",html:"Nobody has refused. What does the status say?"}],hints:["<code>dig www.northpier.example</code>, and have some patience.","Look at the word behind <code>status</code>.","<strong>SERVFAIL</strong>. The name exists, but dns1 cannot find out more."],learnHtml:"A domain that is new for dns1 needs the whole way, and one step is missing. dns1 tries, waits, tries the other server, and then gives up. Such an answer takes seconds, and that alone is a sign.",answer:{v:"servfail"},titleHtml:"And now a domain that dns1 has never heard of: <code>www.northpier.example</code>. Which status comes after a few seconds?"}],flags:[],quiz:[{id:"q1",prompt:"Which server does the walk from the root to the answer for you?",options:["The root server","The resolver","The authoritative server","Your browser, one step after the other"],correct:1,explanation:"You ask one question. The resolver asks as many as it needs, and keeps the answers.",promptHtml:"Which server does the walk from the root to the answer for you?",optionsHtml:["The root server","The resolver","The authoritative server","Your browser, one step after the other"],explHtml:"You ask one question. The resolver asks as many as it needs, and keeps the answers."},{id:"q2",prompt:"What does a root server say when you ask for `www.ferryline.example`?",options:["The address, taken from its large list","It passes the question on, and waits for the answer","NXDOMAIN, because it only knows top-level domains","Ask the servers of `example`"],correct:3,explanation:"This is a referral. Root servers know only who is responsible for each top-level domain.",promptHtml:"What does a root server say when you ask for <code>www.ferryline.example</code>?",optionsHtml:["The address, taken from its large list","It passes the question on, and waits for the answer","NXDOMAIN, because it only knows top-level domains","Ask the servers of <code>example</code>"],explHtml:"This is a referral. Root servers know only who is responsible for each top-level domain."},{id:"q3",prompt:"What is glue?",options:["A cable between two name servers","The address of a name server that lies inside the domain it serves","The cache of a resolver","A record that connects two names of the same computer with each other"],correct:1,explanation:"To ask ns1.ferryline.example for its own address, you would already need the address. So the level above gives it to you, in the ADDITIONAL section.",promptHtml:"What is glue?",optionsHtml:["A cable between two name servers","The address of a name server that lies inside the domain it serves","The cache of a resolver","A record that connects two names of the same computer with each other"],explHtml:"To ask ns1.ferryline.example for its own address, you would already need the address. So the level above gives it to you, in the ADDITIONAL section."},{id:"q4",prompt:"A top-level domain fails for an hour. Which names still work?",options:["Those that your resolver still remembers the way to","None of them","All of them","Only names on your own computer"],correct:0,explanation:"Referrals may be kept for two days. That is why short faults high up in the tree are seldom noticed.",promptHtml:"A top-level domain fails for an hour. Which names still work?",optionsHtml:["Those that your resolver still remembers the way to","None of them","All of them","Only names on your own computer"],explHtml:"Referrals may be kept for two days. That is why short faults high up in the tree are seldom noticed."},{id:"q5",prompt:"Which status do you get when a resolver cannot reach any responsible server?",options:["REFUSED","SERVFAIL","NXDOMAIN","NOERROR"],correct:1,explanation:"SERVFAIL means: I have tried, and could not find out. It says nothing about whether the name exists.",promptHtml:"Which status do you get when a resolver cannot reach any responsible server?",optionsHtml:["REFUSED","SERVFAIL","NXDOMAIN","NOERROR"],explHtml:"SERVFAIL means: I have tried, and could not find out. It says nothing about whether the name exists."}],groups:[{title:"From the root down",checks:["role","tld","glue","last"]},{title:"One command, and one server",checks:["trace","received","tail","once","packets"]},{title:"When a server fails",checks:["twice","down","fail"]}],walk:`<ol>
<li><code>dig @192.0.2.4 www.ferryline.example</code>: the servers of <code>example</code></li>
<li><code>dig @192.0.2.40 www.ferryline.example</code>: ns1.ferryline.example</li>
<li>The address is in the ADDITIONAL section (glue)</li>
<li><code>dig @198.51.100.60 www.ferryline.example</code></li>
<li><code>dig +trace www.ferryline.example</code></li>
<li>4 times <code>Received</code></li>
<li><code>tcpdump -n -r /srv/captures/lookup.pcap src host 10.20.4.2</code>: 3 questions about www</li>
<li>Only 1 for mail</li>
<li>In the Files window, open <code>/srv/captures/lookup.pcap</code>, then click a DNS packet</li>
<li><code>dig www.ferryline.example</code> and <code>dig mail.ferryline.example</code></li>
<li><code>dig timetable.ferryline.example</code>: NOERROR, although <code>tld</code> is off</li>
<li><code>dig www.northpier.example</code>: SERVFAIL</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The four roles in a lookup</li>
<li>How a server sends you on to the next one</li>
<li>How to read <code>dig +trace</code></li>
<li>What a resolver remembers, and why the internet survives when a server fails</li>
</ul>
<h2 id="s-four-roles">Four roles</h2>
<p>When you type a name, four kinds of programs work together.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Role</th>
<th>Job</th>
<th>In this lab</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Client</strong> (stub resolver)</td>
<td>Asks one question, and waits for the final answer</td>
<td><code>pc1</code></td>
</tr>
<tr>
<td><strong>Resolver</strong> (recursive server)</td>
<td>Finds the answer, step by step, and remembers it</td>
<td><code>dns1</code>, 10.20.4.2</td>
</tr>
<tr>
<td><strong>Root and TLD servers</strong></td>
<td>Know who is responsible for the next step</td>
<td><code>root</code> and <code>tld</code></td>
</tr>
<tr>
<td><strong>Authoritative server</strong></td>
<td>Has the real data of a domain</td>
<td><code>ns1</code></td>
</tr>
</tbody></table></div>
<p>The question of the client is <strong>recursive</strong>: please do everything for me. The questions of the resolver are <strong>iterative</strong>: tell me what you know, I will do the rest. You see the difference in the flags. <code>rd</code> (recursion desired) is only in the first kind.</p>
<h2 id="s-four-steps">Four steps</h2>
<ol>
<li><code>pc1</code> asks <code>dns1</code>: address of <a href="http://www.ferryline.example" target="_blank" rel="noopener noreferrer">www.ferryline.example</a>?</li>
<li><code>dns1</code> asks a <strong>root server</strong>. It does not know the name, but it knows who is responsible for <code>example</code>. This answer is a <strong>referral</strong>.</li>
<li><code>dns1</code> asks a server of <code>example</code>. Again a referral: ask the servers of <code>ferryline.example</code>.</li>
<li><code>dns1</code> asks <code>ns1.ferryline.example</code>. It is <strong>authoritative</strong>, so it has the answer. <code>dns1</code> keeps it, and gives it to <code>pc1</code>.</li>
</ol>
<p>Where does the resolver know the root servers from? Their addresses come with the program, in a small file called <strong>root hints</strong>. It is the only thing that somebody has to know beforehand.</p>
<h2 id="s-a-referral">A referral</h2>
<pre><code>$ dig @192.0.2.4 www.ferryline.example
;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: NOERROR, id: 24101
;; flags: qr rd; QUERY: 1, ANSWER: 0, AUTHORITY: 2, ADDITIONAL: 3
;; WARNING: recursion requested but not available

;; AUTHORITY SECTION:
example.                172800  IN      NS      a.nic.example.
example.                172800  IN      NS      b.nic.example.

;; ADDITIONAL SECTION:
a.nic.example.          172800  IN      A       192.0.2.40
b.nic.example.          172800  IN      A       198.51.100.40
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>It means</th>
</tr>
</thead>
<tbody><tr>
<td><code>ANSWER: 0</code></td>
<td>I do not know it</td>
</tr>
<tr>
<td><code>AUTHORITY SECTION</code> with <code>NS</code></td>
<td>But these servers are responsible for the part <code>example</code></td>
</tr>
<tr>
<td><code>ADDITIONAL SECTION</code></td>
<td>And here are their addresses, so that you can begin at once</td>
</tr>
<tr>
<td>no <code>aa</code>, no <code>ra</code></td>
<td>I am not responsible, and I do not search for others</td>
</tr>
</tbody></table></div>
<p>The responsibility for a part of the tree is a <strong>zone</strong>. When the owner of <code>example</code> hands <code>ferryline.example</code> to somebody else, this is a <strong>delegation</strong>. It is made of NS records in the zone above.</p>
<h3 id="s-glue">Glue</h3>
<p><code>ns1.ferryline.example</code> lies inside of <code>ferryline.example</code>. To find its address, you would have to ask... <code>ns1.ferryline.example</code>. To break this circle, the level above gives you the address together with the name. These extra records are called <strong>glue</strong>. If they are wrong or missing, a whole domain disappears, although its own servers are fine.</p>
<h2 id="s-dig-trace">dig +trace</h2>
<p>With <code>+trace</code>, dig plays the resolver itself, and shows each step:</p>
<pre><code>$ dig +trace www.ferryline.example
.                       518400  IN      NS      a.root.lab.
;; Received 98 bytes from 10.20.4.2#53(10.20.4.2) in 0 ms

example.                172800  IN      NS      a.nic.example.
;; Received 118 bytes from 192.0.2.4#53(a.root.lab) in 0 ms

ferryline.example.      172800  IN      NS      ns1.ferryline.example.
;; Received 118 bytes from 192.0.2.40#53(a.nic.example) in 0 ms

www.ferryline.example.  300     IN      A       198.51.100.61
;; Received 66 bytes from 198.51.100.60#53(ns1.ferryline.example) in 0 ms
</code></pre>
<p>Read the block, and then the <code>Received</code> line below it: that is where the block came from. The first block comes from your own server. dig only asks it for the list of root servers.</p>
<p><code>+trace</code> does not use the cache of your resolver. So it answers the question &quot;what is true out there right now?&quot;, and a normal <code>dig</code> answers &quot;what does my server believe?&quot;. If the two differ, you probably see an old answer in the cache. Do not forget: <code>+trace</code> sends packets from <strong>your</strong> computer to many servers. In a company, a firewall may allow only the resolver to do that.</p>
<h2 id="s-what-the-resolver-remembers">What the resolver remembers</h2>
<p>Each record has a <strong>TTL</strong>, a time to live in seconds. The resolver keeps an answer that long, and answers from its <strong>cache</strong>. It keeps the referrals, too, often for two days (172800 seconds). So for the second name in the same domain, it goes directly to the last server.</p>
<p>This has two effects:</p>
<ul>
<li><strong>Speed.</strong> Three questions the first time, one or none later.</li>
<li><strong>Safety.</strong> When a TLD server fails, all domains that the resolver already knows keep working. Only names from domains that it has never seen end with <code>SERVFAIL</code>.</li>
</ul>
<p>And domains have at least two name servers, if possible in different networks. In October 2021, all name servers of a very large social network could not be reached for six hours. The web servers were running, but nobody could find them.</p>
<h2 id="s-recorded-packets">Recorded packets</h2>
<p>In a recording made on the resolver, both sides of its work can be seen. <code>tcpdump</code> prints a question like this:</p>
<pre><code>22:15:00.000842 IP 10.20.4.2.39122 &gt; 192.0.2.4.53: 30111 [1au] A? www.ferryline.example. (50)
</code></pre>
<p><code>A?</code> is the type of the question, <code>30111</code> its number, and <code>[1au]</code> one additional record, the EDNS line that you know from dig. The filter <code>src host 10.20.4.2</code> shows only what the server itself has sent. <code>tcpdump</code> marks a question that wants recursion with a plus sign behind the number. The questions of a resolver to others have none.</p>
<h2 id="s-look-into-dns-in-the-packet-viewer">Look into DNS in the Packet Viewer</h2>
<p>Open a <code>.pcap</code> file from the Files window with a double click, or in the Packet Viewer. In a DNS packet you find the same parts as in dig: Flags, Queries, Answers, Authoritative nameservers, Additional records. The display filter <code>dns</code> hides all others, and <code>dns.flags.response == 0</code> shows only questions.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1034#section-5" target="_blank" rel="noopener noreferrer">RFC 1034, section 5: resolvers</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9499" target="_blank" rel="noopener noreferrer">RFC 9499, DNS terminology</a></li>
<li><a href="https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/" target="_blank" rel="noopener noreferrer">Meta Engineering, more details about the October 4 outage</a></li>
<li><a href="https://root-servers.org/" target="_blank" rel="noopener noreferrer">Root servers: who runs them and where they are</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"03-record-types",title:"Types of records",summary:"A name can hold much more than an address. Read ten types of records of two companies, and find out what a domain tells everybody about its owner.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["dns","records","cname","mx","ns","txt","soa","ptr","srv","caa"],objectives:["Ask for each important type of record","Read priorities and numbers inside records","Write down the public records of a domain","Know what records give away"],standards:{mitre_attack:["T1590.002","T1596.001"],nist:["SP 800-81"],cis:["Control 1"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"What do we show the world?",body:"Mary: before we sign the contract with the insurance, they want a list of everything that our domain harbourline.lab tells strangers. You may ask for all of it, it is our own domain.",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/task.txt",content:`Public records of harbourline.lab
=================================
Ask for: A, AAAA, CNAME, MX, NS, TXT, SOA, SRV, CAA, PTR
The domain is ours. The owner has agreed (Mary Oakley, 17 November 2026).
`,age:1}],net:{me:"pc1",names:!0,title:"The office and the internet",about:"dns1 is the name server of the office. Everything else is somewhere out there.",lock:!0,devices:{pc1:{type:"pc",at:[90,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[90,260],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}}},sw1:{type:"switch",at:[270,170]},r1:{type:"router",at:[430,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[620,170],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]]}},checks:[{id:"aaaa",title:"Which IPv6 address does `harbourline.lab` have? The type is `aaaa`",type:"answer_submitted",prompt:"IPv6 address",accept:["2001:db8:113::20"],see:{t:"One name, many records",id:"s-one-name-many-records"},near:[{k:"ans",v:"203.0.113.20",html:"That is the A record, the IPv4 address. Ask for <code>aaaa</code>."},{k:"cmd",re:"^dig aaaa\\.|^dig .*\\bipv6\\b",fl:"i",html:"The type is called <code>aaaa</code>, four times the letter A."}],hints:["The type stands behind the name.","<code>dig harbourline.lab aaaa +short</code>","<strong>2001:db8:113::20</strong>"],learnHtml:"A name can have an IPv4 address and an IPv6 address. They are different types, so each needs its own question. Many people check only the first one, and forget that the second leads to the same server, perhaps past the firewall.",answer:{v:"2001:db8:113::20"},titleHtml:"Which IPv6 address does <code>harbourline.lab</code> have? The type is <code>aaaa</code>"},{id:"cname",title:"`www.harbourline.lab` is only another name. For which one?",type:"answer_submitted",prompt:"Name",accept:["harbourline.lab","harbourline.lab."],see:{t:"Another name: CNAME",id:"s-another-name-cname"},near:[{k:"ans",v:"203.0.113.20",html:"That is the address at the end. The question is about the name in between."}],hints:["Ask for the type <code>cname</code>, or look at the first line of the answer to a normal question.","<code>dig www.harbourline.lab cname +short</code>","<strong>harbourline.lab</strong>, the domain itself"],learnHtml:"www is only a nickname here. The advantage: if the server moves, only one record has to be changed, and all nicknames follow.",answer:{v:"harbourline.lab"},titleHtml:"<code>www.harbourline.lab</code> is only another name. For which one?"},{id:"tickets",title:"`tickets.harbourline.lab` leads out of the company. To which domain?",type:"answer_submitted",prompt:"Name",accept:["deskly.example","harbourline.deskly.example","harbourline.deskly.example."],see:{t:"Another name: CNAME",id:"s-another-name-cname"},near:[{k:"ans",v:"198.51.100.90",html:"That is the address of the provider. The name is in the CNAME record."}],hints:["The same question for <code>tickets.harbourline.lab</code>.","<code>dig tickets.harbourline.lab cname +short</code>","It leads to harbourline.<strong>deskly.example</strong>"],learnHtml:"A nickname may also lead into another company. This one shows that Harbourline does not run its ticket system itself. A stranger now knows which provider it is.",answer:{v:"deskly.example"},titleHtml:"<code>tickets.harbourline.lab</code> leads out of the company. To which domain?"},{id:"mx",title:"Which server gets the mail for `harbourline.lab` first?",type:"answer_submitted",prompt:"Name of the server",accept:["mail.harbourline.lab","mail.harbourline.lab.","10 mail.harbourline.lab."],see:{t:"Mail: MX",id:"s-mail-mx"},near:[{k:"ans",v:"backup-mx.northpier.example",html:"20 is the higher number. That server is only asked when the other one does not answer."}],hints:["<code>dig harbourline.lab mx +short</code>","There are two lines. Which has the smaller number?","10 is less than 20: <strong>mail.harbourline.lab</strong>"],learnHtml:"Mail does not go to the address of the domain. The sender asks for the MX record. The number is no rating, it is an order: lowest first.",answer:{v:"mail.harbourline.lab"},titleHtml:"Which server gets the mail for <code>harbourline.lab</code> first?"},{id:"ns",title:"Ask who runs the name servers of `harbourline.lab`",type:"simulated_state",condition:"typed(/^(dig|host|nslookup)\\b(?=.*\\bns\\b)(?=.*harbourline\\.lab)/i) && asked(dns1, harbourline.lab, NS)",see:{t:"Who is responsible: NS and SOA",id:"s-who-is-responsible-ns-and-soa"},near:[{k:"cmd",re:"^dig ns harbourline *$",fl:"",html:"Write the whole domain: harbourline.lab"}],hints:["The type is <code>ns</code>.","<code>dig harbourline.lab ns</code>"],learnHtml:"Harbourline does not run its public name servers itself, either. The type NS shows who does it. For an attacker this is interesting: who controls these servers controls every name of the company.",answer:{cmds:["dig harbourline.lab ns"]},titleHtml:"Ask who runs the name servers of <code>harbourline.lab</code>"},{id:"serial",title:"Ask for the `soa` record. Which serial number does the zone have?",type:"answer_submitted",prompt:"Number",accept:["2026111701"],see:{t:"Who is responsible: NS and SOA",id:"s-who-is-responsible-ns-and-soa"},near:[{k:"ans",v:"7200",html:"That is the refresh time. The serial stands before it."},{k:"ans",v:"300",html:"That is the last number, the time for &quot;no such name&quot;. The serial is the first."}],hints:["<code>dig harbourline.lab soa +short</code>, or with <code>+multiline</code> to see what each number means.","The serial is the first of the five numbers.","<strong>2026111701</strong>, so version 01 of 17 November 2026"],learnHtml:"Each zone begins with one SOA record. It holds the version of the zone and the times for its copies. In the lab about zones you will write one yourself.",answer:{v:"2026111701"},titleHtml:"Ask for the <code>soa</code> record. Which serial number does the zone have?"},{id:"contact",title:"The same record holds a mail address, with a dot in place of the @. Which one is it?",type:"answer_submitted",prompt:"Mail address",accept:["hostmaster@harbourline.lab"],see:{t:"Who is responsible: NS and SOA",id:"s-who-is-responsible-ns-and-soa"},near:[{k:"ans",v:"hostmaster.harbourline.lab",html:"Almost. Turn the first dot into a @."},{k:"ans",v:"hostmaster.harbourline.lab.",html:"Almost. Turn the first dot into a @, and leave out the last one."}],hints:["It is the second word of the SOA record.","The first dot becomes a @, and the last dot falls away.",'<strong><a href="mailto:hostmaster@harbourline.lab" target="_blank" rel="noopener noreferrer">hostmaster@harbourline.lab</a></strong>'],learnHtml:"If something is wrong with a domain, somebody must be reachable. The mail address stands in the SOA record. A @ has another meaning in a zone file, so a dot stands in its place.",answer:{v:"hostmaster@harbourline.lab"},titleHtml:"The same record holds a mail address, with a dot in place of the @. Which one is it?"},{id:"txt",title:"Look at the `txt` records. Which product has Harbourline registered there?",type:"answer_submitted",prompt:"Name of the product",accept:["docwriter","docwriter-site-verification"],see:{t:"Text for machines: TXT",id:"s-text-for-machines-txt"},near:[{k:"ans",v:"v=spf1",html:"That line says who may send mail. Look at the other one."},{k:"ans",v:"spf",html:"That line says who may send mail. Look at the other one."}],hints:["<code>dig harbourline.lab txt +short</code>","One line is about mail. The other one ends with a code.","<strong>DocWriter</strong>: docwriter-site-verification=..."],learnHtml:"A TXT record can hold any text. Often it proves to a service that the domain is really yours. Such notes are forgotten quickly, and remain readable for the whole world.",answer:{v:"docwriter"},titleHtml:"Look at the <code>txt</code> records. Which product has Harbourline registered there?"},{id:"srv",title:"Where is the telephone system? Ask for `_sip._tcp.harbourline.lab`, type `srv`. On which port does it listen?",type:"answer_submitted",prompt:"Port",accept:["5060"],see:{t:"Services and ports: SRV",id:"s-services-and-ports-srv"},near:[{k:"ans",v:"10",html:"That is the priority. The port is the third value."},{k:"ans",v:"60",html:"That is the weight. The port is the third value."}],hints:["<code>dig _sip._tcp.harbourline.lab srv +short</code>","The four values are priority, weight, port, host.","10 60 <strong>5060</strong> pbx.harbourline.lab."],learnHtml:"Telephones find their server with an SRV record. It is the only one of these types that also names a port. The name begins with two parts with an underscore: the service and the protocol.",answer:{v:"5060"},titleHtml:"Where is the telephone system? Ask for <code>_sip._tcp.harbourline.lab</code>, type <code>srv</code>. On which port does it listen?"},{id:"caa",title:"Who may issue certificates for this domain? The type is `caa`",type:"answer_submitted",prompt:"Name",accept:["tideca.example",'"tideca.example"','0 issue "tideca.example"'],see:{t:"Certificates: CAA",id:"s-certificates-caa"},near:[{k:"ans",v:"issue",html:"That is what is allowed. To whom? Look at the text in quotes."},{k:"ans",v:"0",html:"That is a flag. The name stands in quotes."}],hints:["<code>dig harbourline.lab caa +short</code>","The name stands in quotes, behind the word <code>issue</code>.","<strong>tideca.example</strong>"],learnHtml:"There are many authorities that can issue certificates. With a CAA record, the owner of a domain says: only this one. It makes it harder for others to get a false certificate for your name.",answer:{v:"tideca.example"},titleHtml:"Who may issue certificates for this domain? The type is <code>caa</code>"},{id:"ptr",title:"Ask for the name of `198.51.100.62` with `-x`. For which name does dig really ask? Look at the QUESTION SECTION",type:"answer_submitted",prompt:"The long name",accept:["62.100.51.198.in-addr.arpa","62.100.51.198.in-addr.arpa."],see:{t:"Backwards: PTR",id:"s-backwards-ptr"},near:[{k:"ans",v:"mail.ferryline.example",html:"That is the answer. For which name did dig ask?"},{k:"ans",v:"198.51.100.62",html:"dig does not ask for the address like this. Look at the QUESTION SECTION."}],hints:["<code>dig -x 198.51.100.62</code>, this time without <code>+short</code>.","Look at the line below QUESTION SECTION, without the <code>;</code> in front.","<strong>62.100.51.198.in-addr.arpa</strong>"],learnHtml:"dig hides a trick from you. It turns the address round and adds an ending, because the tree of names becomes more exact to the left, and addresses become more exact to the right.",answer:{v:"62.100.51.198.in-addr.arpa"},titleHtml:"Ask for the name of <code>198.51.100.62</code> with <code>-x</code>. For which name does dig really ask? Look at the QUESTION SECTION"},{id:"wild",title:"Ask for `banana.preview.harbourline.lab`. Nobody has ever made this name. Which address comes back?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.40"],see:{t:"Everything else: the wildcard",id:"s-everything-else-the-wildcard"},near:[{k:"if",cond:"typed(/banana\\.harbourline/)",html:"There is a <code>preview</code> in the name: banana.preview.harbourline.lab"}],hints:["Ask for the name, as usual.","<code>dig banana.preview.harbourline.lab +short</code>","<strong>203.0.113.40</strong>. Try another fruit, the answer stays the same."],learnHtml:"Developers need new names every day, so somebody made a record with a star. It fits every name that does not exist otherwise. If you test which names a company has, such a star gives you a yes to everything.",answer:{v:"203.0.113.40"},titleHtml:"Ask for <code>banana.preview.harbourline.lab</code>. Nobody has ever made this name. Which address comes back?"},{id:"report",title:"Write the `ns`, `mx`, `txt` and `caa` records of `harbourline.lab` into `~/records.txt`",type:"simulated_state",condition:"has(/home/learner/records.txt, /ns1\\.northpier\\.example/) && has(/home/learner/records.txt, /10 mail\\.harbourline\\.lab/) && has(/home/learner/records.txt, /v=spf1/) && has(/home/learner/records.txt, /issue/)",see:{t:"What records give away",id:"s-what-records-give-away"},near:[{k:"if",cond:"exists(/home/learner/records.txt) && !has(/home/learner/records.txt, /issue/)",html:"A type is missing. Is caa in your loop? With <code>&gt;</code> inside the loop, each round overwrites the file."}],hints:["<code>dig +noall +answer NAME TYPE</code> prints only the records. With <code>&gt;&gt;</code> you add to a file.","A loop over the four types: <code>for t in ns mx txt caa; do ...; done &gt; ~/records.txt</code>","<code>for t in ns mx txt caa; do dig +noall +answer harbourline.lab $t; done &gt; ~/records.txt</code>"],learnHtml:"Now collect what you have found for the insurance. One question for each type is a lot of typing, so let a loop do it. This way nothing is forgotten, and you can repeat it next year and compare.",answer:{cmds:["for t in ns mx txt caa; do dig +noall +answer harbourline.lab $t; done > ~/records.txt"]},titleHtml:"Write the <code>ns</code>, <code>mx</code>, <code>txt</code> and <code>caa</code> records of <code>harbourline.lab</code> into <code>~/records.txt</code>"}],flags:[],quiz:[{id:"q1",prompt:"A domain has `MX 10 mail` and `MX 20 backup`. Who gets the mail?",options:["Both of them get a copy of every message","The one that answers a ping faster","backup, because 20 is more","mail. The other one is for bad days"],correct:3,explanation:"The number is a preference. The lowest number is tried first.",promptHtml:"A domain has <code>MX 10 mail</code> and <code>MX 20 backup</code>. Who gets the mail?",optionsHtml:["Both of them get a copy of every message","The one that answers a ping faster","backup, because 20 is more","mail. The other one is for bad days"],explHtml:"The number is a preference. The lowest number is tried first."},{id:"q2",prompt:"What must not be done with a CNAME?",options:["Give it a TTL that is shorter than one hour","Point it to a name in another domain","Put another record next to it, at the same name","Use it for a web server"],correct:2,explanation:"A CNAME says: everything about this name is over there. So no other data may stand beside it. That is why the domain itself, harbourline.lab, cannot be a CNAME.",promptHtml:"What must not be done with a CNAME?",optionsHtml:["Give it a TTL that is shorter than one hour","Point it to a name in another domain","Put another record next to it, at the same name","Use it for a web server"],explHtml:"A CNAME says: everything about this name is over there. So no other data may stand beside it. That is why the domain itself, harbourline.lab, cannot be a CNAME."},{id:"q3",prompt:"What is a CAA record for?",options:["It encrypts the answers of the name server","It holds the certificate of the web server","It proves to visitors that the web page is safe to use","It lists who may issue certificates for the domain"],correct:3,explanation:"A certificate authority has to look at it before it issues a certificate. Browsers do not check it.",promptHtml:"What is a CAA record for?",optionsHtml:["It encrypts the answers of the name server","It holds the certificate of the web server","It proves to visitors that the web page is safe to use","It lists who may issue certificates for the domain"],explHtml:"A certificate authority has to look at it before it issues a certificate. Browsers do not check it."},{id:"q4",prompt:"Which record turns an address into a name?",options:["SOA","A","PTR","SRV"],correct:2,explanation:"PTR, pointer. It stands in the reverse zone, for example 62.100.51.198.in-addr.arpa.",promptHtml:"Which record turns an address into a name?",optionsHtml:["SOA","A","PTR","SRV"],explHtml:"PTR, pointer. It stands in the reverse zone, for example 62.100.51.198.in-addr.arpa."},{id:"q5",prompt:"Why do many companies have strange TXT records with long codes?",options:["They prove who owns the domain","They are left over from the first zone file","They are passwords for the mail server","They speed up the search"],correct:0,explanation:"Only the owner can write into the zone. So a service gives you a code and looks for it there. Everybody else can read it, too, and learns which services you use.",promptHtml:"Why do many companies have strange TXT records with long codes?",optionsHtml:["They prove who owns the domain","They are left over from the first zone file","They are passwords for the mail server","They speed up the search"],explHtml:"Only the owner can write into the zone. So a service gives you a code and looks for it there. Everybody else can read it, too, and learns which services you use."}],groups:[{title:"Addresses and other names",checks:["aaaa","cname","tickets"]},{title:"Mail and responsibility",checks:["mx","ns","serial","contact"]},{title:"What strangers learn",checks:["txt","srv","caa","ptr","wild","report"]}],walk:`<ol>
<li><code>dig harbourline.lab aaaa +short</code>: 2001:db8:113::20</li>
<li><code>dig www.harbourline.lab cname +short</code>: harbourline.lab</li>
<li><code>dig tickets.harbourline.lab cname +short</code>: harbourline.deskly.example</li>
<li><code>dig harbourline.lab mx +short</code>: the lowest number is 10, mail.harbourline.lab</li>
<li><code>dig harbourline.lab ns</code></li>
<li><code>dig harbourline.lab soa +short</code>: 2026111701</li>
<li><a href="mailto:hostmaster@harbourline.lab" target="_blank" rel="noopener noreferrer">hostmaster@harbourline.lab</a></li>
<li><code>dig harbourline.lab txt +short</code>: docwriter</li>
<li><code>dig _sip._tcp.harbourline.lab srv +short</code>: port 5060</li>
<li><code>dig harbourline.lab caa +short</code>: tideca.example</li>
<li><code>dig -x 198.51.100.62</code>: 62.100.51.198.in-addr.arpa</li>
<li><code>dig banana.preview.harbourline.lab +short</code>: 203.0.113.40</li>
<li><code>for t in ns mx txt caa; do dig +noall +answer harbourline.lab $t; done &gt; ~/records.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the most important types of records are for</li>
<li>How to read the numbers inside MX, SOA and SRV</li>
<li>What you must not do with a CNAME</li>
<li>What the records of a domain tell a stranger</li>
</ul>
<h2 id="s-one-name-many-records">One name, many records</h2>
<p>A name is like an entry in an address book. There can be an address, a telephone number and a note, all under the same name. In DNS each of these is a <strong>record</strong>, and each record has a <strong>type</strong>. You always ask for one type. If you do not say which, dig asks for <code>A</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Holds</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><strong>A</strong></td>
<td>An IPv4 address</td>
<td><code>203.0.113.20</code></td>
</tr>
<tr>
<td><strong>AAAA</strong></td>
<td>An IPv6 address (&quot;quad A&quot;, four times as long)</td>
<td><code>2001:db8:113::20</code></td>
</tr>
<tr>
<td><strong>CNAME</strong></td>
<td>Another name, where everything stands</td>
<td><code>harbourline.lab.</code></td>
</tr>
<tr>
<td><strong>MX</strong></td>
<td>The mail server, with a preference</td>
<td><code>10 mail.harbourline.lab.</code></td>
</tr>
<tr>
<td><strong>NS</strong></td>
<td>A name server of this zone</td>
<td><code>ns1.northpier.example.</code></td>
</tr>
<tr>
<td><strong>SOA</strong></td>
<td>Facts about the zone itself</td>
<td>see below</td>
</tr>
<tr>
<td><strong>TXT</strong></td>
<td>Any text</td>
<td><code>&quot;v=spf1 mx -all&quot;</code></td>
</tr>
<tr>
<td><strong>PTR</strong></td>
<td>The name that belongs to an address</td>
<td><code>mail.ferryline.example.</code></td>
</tr>
<tr>
<td><strong>SRV</strong></td>
<td>Host and port of a service</td>
<td><code>10 60 5060 pbx.harbourline.lab.</code></td>
</tr>
<tr>
<td><strong>CAA</strong></td>
<td>Who may issue certificates</td>
<td><code>0 issue &quot;tideca.example&quot;</code></td>
</tr>
</tbody></table></div>
<p>Several records of the same type are fine. A web site with three A records has three addresses, and the clients spread over them.</p>
<h2 id="s-another-name-cname">Another name: CNAME</h2>
<p>A <strong>CNAME</strong> (canonical name) says: this is a nickname, the real name is over there. The resolver then looks up the real name by itself.</p>
<pre><code>www.harbourline.lab.      3600  IN  CNAME  harbourline.lab.
harbourline.lab.          3600  IN  A      203.0.113.20
</code></pre>
<p>Two rules:</p>
<ul>
<li>Beside a CNAME there may be <strong>no other record</strong> at the same name. So the domain itself cannot be a CNAME, because it always has NS and SOA records.</li>
<li>MX and NS must point to a real name, never to a CNAME.</li>
</ul>
<p>A CNAME may lead into another company. <code>tickets.harbourline.lab</code> belongs to Harbourline, but the page behind it is run by a provider for ticket systems. That is practical, and it has a risk: when the contract ends and the record stays, somebody else may be able to take that place. You will see this in the lab about attacks.</p>
<h2 id="s-mail-mx">Mail: MX</h2>
<p><strong>MX</strong> (mail exchanger) names the servers that take mail for a domain. The number in front is the <strong>preference</strong>. The sender tries the <strong>lowest</strong> number first, and the others only when it does not answer.</p>
<pre><code>harbourline.lab.   3600  IN  MX  10 mail.harbourline.lab.
harbourline.lab.   3600  IN  MX  20 backup-mx.northpier.example.
</code></pre>
<p><code>MX 0 .</code> with a single dot means: this domain takes no mail at all.</p>
<h2 id="s-who-is-responsible-ns-and-soa">Who is responsible: NS and SOA</h2>
<p><strong>NS</strong> records name the servers of the zone. They stand in two places: in the zone itself, and one level above, as the delegation.</p>
<p>Every zone has exactly one <strong>SOA</strong> record (start of authority):</p>
<pre><code>$ dig harbourline.lab soa +short
ns1.northpier.example. hostmaster.harbourline.lab. 2026111701 7200 3600 1209600 300
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>ns1.northpier.example.</code></td>
<td>The primary name server</td>
</tr>
<tr>
<td><code>hostmaster.harbourline.lab.</code></td>
<td>The mail address of the person in charge. The first dot stands for the @: <a href="mailto:hostmaster@harbourline.lab" target="_blank" rel="noopener noreferrer">hostmaster@harbourline.lab</a></td>
</tr>
<tr>
<td><code>2026111701</code></td>
<td><strong>Serial</strong>, the version of the zone. Often the date and a counter</td>
</tr>
<tr>
<td><code>7200</code></td>
<td>Refresh: the other servers look for a new version every 2 hours</td>
</tr>
<tr>
<td><code>3600</code></td>
<td>Retry: if that fails, again after 1 hour</td>
</tr>
<tr>
<td><code>1209600</code></td>
<td>Expire: after 14 days without contact, stop answering</td>
</tr>
<tr>
<td><code>300</code></td>
<td>How long a &quot;no such name&quot; may be remembered</td>
</tr>
</tbody></table></div>
<p>With <code>+multiline</code>, dig explains the numbers beside them.</p>
<h2 id="s-text-for-machines-txt">Text for machines: TXT</h2>
<p><strong>TXT</strong> was made for notes. Today it is mostly read by machines:</p>
<ul>
<li><strong>Mail protection</strong>: which servers may send for this domain (SPF, DKIM, DMARC, lab 8)</li>
<li><strong>Proof of ownership</strong>: a service gives you a code, you write it into your zone, and the service looks for it. Only the owner can do that.</li>
</ul>
<p>These codes stay for years. So everybody can read which services a company uses, or once used.</p>
<h2 id="s-services-and-ports-srv">Services and ports: SRV</h2>
<p>An address does not say on which port a service listens. An <strong>SRV</strong> record does. Its name has a fixed form: <code>_service._protocol.domain</code>.</p>
<pre><code>$ dig _sip._tcp.harbourline.lab srv +short
10 60 5060 pbx.harbourline.lab.
</code></pre>
<p>The four parts are priority, weight, <strong>port</strong> and host. Again, the lowest priority is used first. Between hosts with the same priority, the weight decides how often each one is taken. Telephones, chat programs and Windows domains find their servers in this way: a computer in an Active Directory asks for <code>_ldap._tcp.dc._msdcs</code> and its domain.</p>
<h2 id="s-certificates-caa">Certificates: CAA</h2>
<p><strong>CAA</strong> (certification authority authorisation) lists the organisations that may issue certificates for the domain. All others must refuse. This is checked when the certificate is made, not by the browser. Without a CAA record, every authority may do it.</p>
<h2 id="s-backwards-ptr">Backwards: PTR</h2>
<p>For an address you want the name. The question needs a name, too, so the address is turned round and gets the ending <code>in-addr.arpa</code>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Address</th>
<th>Name in the question</th>
</tr>
</thead>
<tbody><tr>
<td>198.51.100.62</td>
<td><code>62.100.51.198.in-addr.arpa</code></td>
</tr>
<tr>
<td>2001:db8::1</td>
<td><code>1.0.0.0. ... .8.b.d.0.1.0.0.2.ip6.arpa</code>, digit by digit</td>
</tr>
</tbody></table></div>
<p>Why backwards? Names become more exact to the left, addresses to the right. Turned round, both fit together, and a network can be delegated like a domain. Mail servers often refuse mail from an address without a PTR record.</p>
<h2 id="s-everything-else-the-wildcard">Everything else: the wildcard</h2>
<p>A record with a star, <code>*.preview.harbourline.lab</code>, answers for every name that has no record of its own. That is why <code>banana.preview.harbourline.lab</code> has an address. Remember this when you count names: an answer does not prove that somebody made this name on purpose.</p>
<h2 id="s-what-records-give-away">What records give away</h2>
<p>Records are public. Nobody needs permission to look one up, and it leaves hardly a trace with the owner. A stranger learns who runs the mail, which cloud services are in use, how servers are called, and who looks after the domain. This is the first thing that attackers do, and also the first thing in a permitted security test. You cannot hide what must be public. But you can clean up: remove old names, old codes and links to services that you no longer use.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Record</th>
</tr>
</thead>
<tbody><tr>
<td>Who runs their mail?</td>
<td>MX, and SPF in TXT</td>
</tr>
<tr>
<td>Which services have they registered with?</td>
<td>TXT</td>
</tr>
<tr>
<td>Where is their DNS?</td>
<td>NS</td>
</tr>
<tr>
<td>Which tools run on other people&#39;s servers?</td>
<td>CNAME</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc1035" target="_blank" rel="noopener noreferrer">RFC 1035, domain names: implementation and specification</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2782" target="_blank" rel="noopener noreferrer">RFC 2782, SRV records</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8659" target="_blank" rel="noopener noreferrer">RFC 8659, CAA records</a></li>
<li><a href="https://www.iana.org/assignments/dns-parameters/dns-parameters.xhtml" target="_blank" rel="noopener noreferrer">IANA, list of all record types</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"04-ttl-and-caches",title:"TTL and caches",summary:"Every answer has a best-before date. Watch it run down, find out why a new name does not exist for you, and move a web server so that nobody notices.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["dns","ttl","cache","negative caching","flush","migration"],objectives:["Explain what a TTL does","Tell a cached answer from a fresh one","Repair a wrong answer in the cache","Plan the move of a server with the TTL"],standards:{nist:["SP 800-81","NICE T0129"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","dns1","ns1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"The web server moves",body:"Mary: on Thursday our public web page moves to the new machine. The last time, some customers saw the old page for a whole day. Can we do better?",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/move.txt",content:`Plan for the move
=================
Name          www.harbourline.lab
Old machine   203.0.113.20
New machine   203.0.113.21
Zone file     on ns1: /etc/bind/db.harbourline.lab
Password      sudo on ns1 and dns1: shellschool

Last time we changed the address and called it done.
Lesson from last time: look at the TTL first!
`,age:0}],net:{me:"pc1",names:{servers:{"ns1.harbourline.lab":{ip:"203.0.113.18"}},zones:{"harbourline.lab":{at:["ns1.harbourline.lab"]}}},title:"Office, public servers and the internet",about:"ns1 holds the public zone harbourline.lab. dns1 is the resolver of the office, and keeps copies.",lock:!0,devices:{pc1:{type:"pc",at:[80,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[80,260],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The resolver of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}},linux:{world:{admin:!0}}},sw1:{type:"switch",at:[240,170]},r1:{type:"router",at:[400,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[580,90],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},routes:["203.0.113.16/28 via 203.0.113.2"]},sw2:{type:"switch",at:[430,310]},ns1:{type:"server",at:[560,230],ip:"203.0.113.18/28",gw:"203.0.113.17",info:"The name server for harbourline.lab",linux:{world:{admin:!0}},services:{dns:{zones:{"harbourline.lab":`; The public zone of Harbourline
$TTL 3600
@       IN SOA  ns1 hostmaster (
                2026111801 ; serial
                7200       ; refresh
                3600       ; retry
                1209600    ; expire
                300 )      ; how long "no such name" is kept
@       IN NS   ns1
@       IN MX   10 mail
ns1     IN A    203.0.113.18
mail    IN A    203.0.113.25
www     86400 IN A 203.0.113.20
`}}}},oldweb:{type:"server",at:[600,330],ip:"203.0.113.20/28",gw:"203.0.113.17",info:"The old web server",services:{http:{body:`Harbourline (old machine)
`}}},newweb:{type:"server",at:[530,410],ip:"203.0.113.21/28",gw:"203.0.113.17",info:"The new web server",services:{http:{body:`Harbourline (new machine)
`}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"r1:eth2 sw2:8","ns1 sw2","oldweb sw2","newweb sw2"],events:[{after:"negative",records:{"ferryline.example":"pier9 300 IN A 198.51.100.63"}}]}},checks:[{id:"source",title:"Ask the ferry company itself (`@ns1.ferryline.example`) for `www.ferryline.example`. For how many seconds may the answer be kept?",type:"answer_submitted",prompt:"Seconds",accept:["300","300 seconds","5 minutes"],see:{t:"An answer with a best-before date",id:"s-an-answer-with-a-best-before-date"},near:[{k:"ans",v:"3600",html:"That is the TTL of other records in this zone. www has its own."},{k:"cmd",re:"^dig (?!.*@).*www\\.ferryline",fl:"",html:"That came from your own server, perhaps from its memory. Ask <code>@ns1.ferryline.example</code>."}],hints:["The TTL is the second column of an answer line.","<code>dig @ns1.ferryline.example www.ferryline.example</code>","<strong>300</strong> seconds, so 5 minutes"],learnHtml:"The owner of a name decides how long others may remember it. You see the real value only when you ask the responsible server itself. Every other server has perhaps already begun to count down.",answer:{v:"300"},titleHtml:"Ask the ferry company itself (<code>@ns1.ferryline.example</code>) for <code>www.ferryline.example</code>. For how many seconds may the answer be kept?"},{id:"rundown",title:"Now ask your own server for the same name, let a minute pass with `sleep 60`, and ask again. Compare the TTL",type:"simulated_state",condition:"asked(dns1, www.ferryline.example, A, 2) && typed(/^sleep\\s+\\d/)",see:{t:"Fresh or remembered?",id:"s-fresh-or-remembered"},near:[{k:"if",cond:"asked(dns1, www.ferryline.example, A, 2) && !typed(/^sleep/)",html:"Ask, wait, ask. In between, type <code>sleep 60</code>."}],hints:["<code>dig www.ferryline.example</code>, then <code>sleep 60</code>, then the same dig again.","Look at the second column each time.","<code>dig www.ferryline.example +noall +answer; sleep 60; dig www.ferryline.example +noall +answer</code>"],learnHtml:"Now the same question to your own server. It keeps the answer, and with each second its copy becomes older. <code>sleep 60</code> lets a minute pass. In this lab it takes only a few seconds.",answer:{cmds:["dig www.ferryline.example +noall +answer","sleep 60","dig www.ferryline.example +noall +answer"]},titleHtml:"Now ask your own server for the same name, let a minute pass with <code>sleep 60</code>, and ask again. Compare the TTL"},{id:"fast",title:"Which `Query time` does an answer from the cache have?",type:"answer_submitted",prompt:"Milliseconds",accept:["0","0 msec","0 ms"],see:{t:"Fresh or remembered?",id:"s-fresh-or-remembered"},near:[{k:"ans",v:"60",html:"That is what you have waited. Look for the line <code>Query time</code>."}],hints:["Ask twice in a row, and look at the second answer.","The line begins with <code>;; Query time:</code>","<strong>0</strong> msec"],learnHtml:"The second sign is the time. A fresh answer has travelled to other servers and back. A remembered one only had to cross your own network.",answer:{v:"0"},titleHtml:"Which <code>Query time</code> does an answer from the cache have?"},{id:"dump",title:"Look into the cache: on `dns1`, write it to a file with `sudo rndc dumpdb -cache`, and read `/var/cache/bind/named_dump.db`",type:"simulated_state",condition:"dumpdb && typed(/named_dump\\.db/)",see:{t:"Look into the cache",id:"s-look-into-the-cache"},near:[{k:"cmd",re:"^rndc ",fl:"",html:"rndc needs root: put <code>sudo</code> in front."},{k:"if",cond:"dumpdb && !typed(/named_dump/)",html:"It is written. Now read <code>/var/cache/bind/named_dump.db</code>."}],hints:["On dns1: <code>sudo rndc dumpdb -cache</code>. The password is <code>shellschool</code>.","The file is <code>/var/cache/bind/named_dump.db</code>.","<code>sudo rndc dumpdb -cache</code>, then <code>cat /var/cache/bind/named_dump.db</code>"],learnHtml:"You can look into the memory of the name server. Open the window of <code>dns1</code>. The program <code>rndc</code> controls BIND. It writes the cache into a file, and you read it like any other.",answer:{cmds:["[dns1] sudo rndc dumpdb -cache","[dns1] cat /var/cache/bind/named_dump.db"]},titleHtml:"Look into the cache: on <code>dns1</code>, write it to a file with <code>sudo rndc dumpdb -cache</code>, and read <code>/var/cache/bind/named_dump.db</code>"},{id:"negative",title:"Ask for `pier9.ferryline.example`. It does not exist. For how many seconds will your server remember this no?",type:"answer_submitted",prompt:"Seconds",accept:["300","5 minutes","300 seconds"],see:{t:"A no is remembered, too",id:"s-a-no-is-remembered-too"},near:[{k:"ans",v:"3600",html:"Look at the last number of the SOA record."},{k:"ans",v:"1209600",html:"That is the time for the copies on other servers. The last number is the one you want."}],hints:["<code>dig pier9.ferryline.example</code>, on pc1","Look at the AUTHORITY SECTION. The SOA record ends with five numbers.","The last one is <strong>300</strong>."],learnHtml:"Mary has read that ferries will soon leave from pier 9. You are curious, and ask for the name. The answer is no, and it comes with an SOA record. The last number in it says how long the no is kept.",answer:{v:"300"},titleHtml:"Ask for <code>pier9.ferryline.example</code>. It does not exist. For how many seconds will your server remember this no?"},{id:"truth",title:`The ferry company calls: "We have just created pier9!" Your server still says no. What does the company's own server say?`,type:"answer_submitted",prompt:"IP address",accept:["198.51.100.63"],see:{t:"Whom do you believe?",id:"s-whom-do-you-believe"},near:[{k:"ans",v:"nxdomain",html:"That is what your own server says. Ask <code>@ns1.ferryline.example</code>."}],hints:["Put <code>@ns1.ferryline.example</code> into the question.","<code>dig @ns1.ferryline.example pier9.ferryline.example +short</code>","<strong>198.51.100.63</strong>. The caller is right. Your own server remembers an old no."],learnHtml:"The telephone rings: the name exists now. But you still get NXDOMAIN. Is the caller wrong? Do not argue. Ask the server that must know.",answer:{v:"198.51.100.63"},titleHtml:"The ferry company calls: &quot;We have just created pier9!&quot; Your server still says no. What does the company&#39;s own server say?"},{id:"flush",title:"Make `dns1` forget only this one name, and ask again until your own server knows the address",type:"simulated_state",condition:"knows(dns1, pier9.ferryline.example, 198.51.100.63)",see:{t:"Look into the cache",id:"s-look-into-the-cache"},near:[{k:"if",cond:"flush && !cached(dns1, pier9.ferryline.example)",html:"It is forgotten. Now ask for it again on pc1."},{k:"cmd",re:"^sudo resolvectl flush",fl:"",html:"That empties the memory of this computer. The no is in the memory of dns1."}],hints:["On dns1, rndc has the command <code>flushname</code>.","<code>sudo rndc flushname pier9.ferryline.example</code>, and then ask again on pc1.","On dns1: <code>sudo rndc flushname pier9.ferryline.example</code>. On pc1: <code>dig pier9.ferryline.example</code>"],learnHtml:"You could wait five minutes. Or you make dns1 forget this one name. Not the whole cache, because then every colleague would have to wait for fresh answers.",answer:{cmds:["[dns1] sudo rndc flushname pier9.ferryline.example","dig pier9.ferryline.example"]},titleHtml:"Make <code>dns1</code> forget only this one name, and ask again until your own server knows the address"},{id:"long",title:"Now the move. Ask your own server for `www.harbourline.lab`. For how many hours could a customer keep the old address?",type:"answer_submitted",prompt:"Hours",accept:["24","24 hours","1 day","one day"],see:{t:"A move that nobody notices",id:"s-a-move-that-nobody-notices"},near:[{k:"ans",v:"86400",html:"Those are seconds. How many hours are they?"},{k:"ans",v:"1",html:"Is that in days? The task asks for hours."}],hints:["<code>dig www.harbourline.lab</code>, second column. That is in seconds.","An hour has 3600 seconds.","86400 / 3600 = <strong>24</strong> hours"],learnHtml:"Before you change anything, look at what is already out there. Every resolver that has asked today keeps the old address as long as the TTL says. You cannot call it back.",answer:{v:"24"},titleHtml:"Now the move. Ask your own server for <code>www.harbourline.lab</code>. For how many hours could a customer keep the old address?"},{id:"lower",title:"On `ns1`, set the TTL of `www` to 60 seconds. Raise the serial, and load the zone",detail:"`/etc/bind/db.harbourline.lab`, then `sudo rndc reload`",type:"simulated_state",condition:"ttl(ns1, www.harbourline.lab, A, 60) && serial(ns1, harbourline.lab, 2026111802)",see:{t:"In the zone file",id:"s-in-the-zone-file"},near:[{k:"if",cond:"ttl(ns1, www.harbourline.lab, A, 60) && !serial(ns1, harbourline.lab, 2026111802)",html:"The TTL is right. The serial number has to grow, too: 2026111802."},{k:"if",cond:"typed(/nano .*db\\.harbourline/) && !typed(/rndc|systemctl/)",html:"Saved? The server reads the file only after <code>sudo rndc reload</code>."}],hints:["On ns1: <code>sudo nano /etc/bind/db.harbourline.lab</code>. Save with Ctrl+O, leave with Ctrl+X.","Two changes: <code>www 60 IN A 203.0.113.20</code>, and the serial 2026111802.","Then <code>sudo rndc reload harbourline.lab</code>. Check with <code>dig @203.0.113.18 www.harbourline.lab</code>."],learnHtml:"So first only the TTL, and the address stays as it is. Open the zone file on <code>ns1</code>. The number stands in the line of www. Then raise the serial number by one, and load the zone.",answer:{cmds:["dig www.harbourline.lab","[ns1] sudo sed -i -e 's/^www .*/www     60 IN A 203.0.113.20/' -e 's/2026111801/2026111802/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"On <code>ns1</code>, set the TTL of <code>www</code> to 60 seconds. Raise the serial, and load the zone",detailHtml:"<code>/etc/bind/db.harbourline.lab</code>, then <code>sudo rndc reload</code>"},{id:"wait",title:"Others still have the old record with its long TTL. Wait on `pc1` until the last copy has run out",type:"simulated_state",condition:"typed(/^sleep\\s+(\\d+d|(2[4-9]|[3-9]\\d|\\d{3,})h|(1[4-9]\\d\\d|[2-9]\\d{3}|\\d{5,})m|\\d{5,}s?)\\b/) && nocache(dns1, www.harbourline.lab)",see:{t:"A move that nobody notices",id:"s-a-move-that-nobody-notices"},near:[{k:"if",cond:"typed(/^sleep\\s+(60|300|3600|1h|5m)\\s*$/)",html:"That is not long enough. The old copies live for up to a day."},{k:"if",cond:"flush",html:"You can empty your own cache. The caches of your customers you cannot."}],hints:["How long was the old TTL? <code>sleep</code> understands days.","<code>sleep 1d</code> on pc1"],learnHtml:"The new short TTL is on ns1, but dns1 and thousands of others still have the old record with up to 24 hours to live. If you moved now, they would lead people to the old machine. So wait one old TTL.",answer:{cmds:["sleep 1d"]},titleHtml:"Others still have the old record with its long TTL. Wait on <code>pc1</code> until the last copy has run out"},{id:"move",title:"The day of the move: on `ns1`, give `www` the address of the new machine, `203.0.113.21`. Serial, reload",type:"simulated_state",condition:"zonehas(ns1, www.harbourline.lab, A, 203.0.113.21) && zoneno(ns1, www.harbourline.lab, A, 203.0.113.20) && serial(ns1, harbourline.lab, 2026111803)",see:{t:"A move that nobody notices",id:"s-a-move-that-nobody-notices"},near:[{k:"if",cond:"zonehas(ns1, www.harbourline.lab, A, 203.0.113.21) && zonehas(ns1, www.harbourline.lab, A, 203.0.113.20)",html:"Now both addresses are in the zone, and visitors land on either. Remove the old line."},{k:"if",cond:"zonehas(ns1, www.harbourline.lab, A, 203.0.113.21) && !serial(ns1, harbourline.lab, 2026111803)",html:"The address is right. Raise the serial number to 2026111803 and reload."}],hints:["On ns1, change the address in the line of <code>www</code> to 203.0.113.21.","The serial again: 2026111803. Then reload.","<code>sudo nano /etc/bind/db.harbourline.lab</code>, then <code>sudo rndc reload harbourline.lab</code>"],learnHtml:"Now nobody has a copy that is older than a minute. This is the moment for the new address. The old machine keeps running for a while, for the last stragglers.",answer:{cmds:["[ns1] sudo sed -i -e 's/^www .*/www     60 IN A 203.0.113.21/' -e 's/2026111802/2026111803/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"The day of the move: on <code>ns1</code>, give <code>www</code> the address of the new machine, <code>203.0.113.21</code>. Serial, reload"},{id:"seen",title:"Load `http://www.harbourline.lab/` from `pc1`. It has to come from the new machine",type:"simulated_state",condition:"knows(dns1, www.harbourline.lab, 203.0.113.21) && typed(/^(curl|wget) .*www\\.harbourline\\.lab/)",see:{t:"Whom do you believe?",id:"s-whom-do-you-believe"},near:[{k:"if",cond:"knows(dns1, www.harbourline.lab, 203.0.113.20)",html:"dns1 still has the old address, for less than a minute. <code>sleep 60</code>"}],hints:["<code>curl http://www.harbourline.lab/</code> on pc1","If you see the old machine: <code>sleep 60</code>, then once more.","The page has to say: Harbourline (new machine)"],learnHtml:"The test counts from where the visitors are, not on the server. If dns1 still has the old address, wait a minute. That is all it takes now.",answer:{cmds:["sleep 60","curl http://www.harbourline.lab/"]},titleHtml:"Load <code>http://www.harbourline.lab/</code> from <code>pc1</code>. It has to come from the new machine"},{id:"raise",title:"Everything runs. Set the TTL of `www` back to one hour, or remove it, so that the default counts",type:"simulated_state",condition:"ttlmin(ns1, www.harbourline.lab, A, 3600) && ttl(ns1, www.harbourline.lab, A, 86400) && serial(ns1, harbourline.lab, 2026111804)",see:{t:"A move that nobody notices",id:"s-a-move-that-nobody-notices"},near:[{k:"if",cond:"ttlmin(ns1, www.harbourline.lab, A, 86401)",html:"That is longer than before the move. One hour is enough: 3600."}],hints:["In the line of www: 3600 in place of 60. Or take the number out, then <code>$TTL</code> counts.","The serial is now 2026111804.","<code>www 3600 IN A 203.0.113.21</code>, then <code>sudo rndc reload harbourline.lab</code>"],learnHtml:"Do not forget the last step. With 60 seconds, every resolver asks you again each minute, and if ns1 fails, your web page is gone a minute later. An hour is a good value for daily life.",answer:{cmds:["[ns1] sudo sed -i -e 's/^www .*/www     3600 IN A 203.0.113.21/' -e 's/2026111803/2026111804/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"Everything runs. Set the TTL of <code>www</code> back to one hour, or remove it, so that the default counts"}],flags:[],quiz:[{id:"q1",prompt:"dig shows a TTL of 212 for a name, and one minute later 152. What does that tell you?",options:["The record is changed every minute","The name server is overloaded and slow","The answer comes from a cache","The connection is getting worse"],correct:2,explanation:"Only a cache counts down. The responsible server always gives the full value.",promptHtml:"dig shows a TTL of 212 for a name, and one minute later 152. What does that tell you?",optionsHtml:["The record is changed every minute","The name server is overloaded and slow","The answer comes from a cache","The connection is getting worse"],explHtml:"Only a cache counts down. The responsible server always gives the full value."},{id:"q2",prompt:"When do you lower the TTL for a move?",options:["At the same moment as the address","Never, it is fixed","Right after the move, so that everybody sees the change sooner","At least one old TTL before the move"],correct:3,explanation:"Caches that have the old record keep the old TTL, too. Only when these have run out does the short TTL count everywhere.",promptHtml:"When do you lower the TTL for a move?",optionsHtml:["At the same moment as the address","Never, it is fixed","Right after the move, so that everybody sees the change sooner","At least one old TTL before the move"],explHtml:"Caches that have the old record keep the old TTL, too. Only when these have run out does the short TTL count everywhere."},{id:"q3",prompt:"A colleague creates a name. For you it does not exist, for others it does. Why?",options:["Your server has remembered an earlier no","New names need a day until they work everywhere","The name was created with capital letters","Your keyboard has another layout"],correct:0,explanation:"Somebody has asked too early, perhaps you. The no is kept, too, as long as the last number in the SOA record allows.",promptHtml:"A colleague creates a name. For you it does not exist, for others it does. Why?",optionsHtml:["Your server has remembered an earlier no","New names need a day until they work everywhere","The name was created with capital letters","Your keyboard has another layout"],explHtml:"Somebody has asked too early, perhaps you. The no is kept, too, as long as the last number in the SOA record allows."},{id:"q4",prompt:"What is the price of a very short TTL?",options:["The names become longer","The zone cannot be copied to a second server any more","The answers are not encrypted","More questions, and no reserve when the name server fails"],correct:3,explanation:"With 60 seconds, everybody has to ask again each minute. If your servers fail, the names are gone after a minute, too.",promptHtml:"What is the price of a very short TTL?",optionsHtml:["The names become longer","The zone cannot be copied to a second server any more","The answers are not encrypted","More questions, and no reserve when the name server fails"],explHtml:"With 60 seconds, everybody has to ask again each minute. If your servers fail, the names are gone after a minute, too."},{id:"q5",prompt:"You flush the cache of your own resolver. What happens at other companies?",options:["Their TTL starts again","Nothing. Each resolver has its own cache","They get a message and ask again","Their caches are emptied as well"],correct:1,explanation:"Nobody can empty all caches of the world. That is why the TTL has to be planned beforehand.",promptHtml:"You flush the cache of your own resolver. What happens at other companies?",optionsHtml:["Their TTL starts again","Nothing. Each resolver has its own cache","They get a message and ask again","Their caches are emptied as well"],explHtml:"Nobody can empty all caches of the world. That is why the TTL has to be planned beforehand."}],groups:[{title:"Watch the clock",checks:["source","rundown","fast","dump"]},{title:"The remembered no",checks:["negative","truth","flush"]},{title:"The move",checks:["long","lower","wait","move","seen","raise"]}],walk:`<ol>
<li><code>dig @ns1.ferryline.example www.ferryline.example</code>: 300</li>
<li><code>dig www.ferryline.example</code>, <code>sleep 60</code>, <code>dig www.ferryline.example</code></li>
<li>Query time: 0 msec</li>
<li>On dns1: <code>sudo rndc dumpdb -cache</code>, <code>sudo cat /var/cache/bind/named_dump.db</code></li>
<li><code>dig pier9.ferryline.example</code>: the last number of the SOA record is 300</li>
<li><code>dig @ns1.ferryline.example pier9.ferryline.example +short</code>: 198.51.100.63</li>
<li>On dns1: <code>sudo rndc flushname pier9.ferryline.example</code>, then <code>dig pier9.ferryline.example</code></li>
<li><code>dig www.harbourline.lab</code>: 86400 seconds are 24 hours</li>
<li>On ns1: <code>sudo nano /etc/bind/db.harbourline.lab</code>, TTL 60, serial 2026111802, <code>sudo rndc reload</code></li>
<li><code>sleep 1d</code></li>
<li>On ns1: address 203.0.113.21, serial 2026111803, <code>sudo rndc reload</code></li>
<li><code>curl http://www.harbourline.lab/</code></li>
<li>On ns1: TTL 3600, serial 2026111804, <code>sudo rndc reload</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the TTL of a record does</li>
<li>How to see whether an answer is fresh or remembered</li>
<li>Why a no is remembered, too</li>
<li>How to change an address without anybody noticing</li>
</ul>
<h2 id="s-an-answer-with-a-best-before-date">An answer with a best-before date</h2>
<p>If every computer asked the root for every name, DNS would break down within seconds. So everybody who gets an answer keeps it for a while. This store is a <strong>cache</strong>.</p>
<p>How long? The owner of the name decides. Each record has a <strong>TTL</strong> (time to live) in seconds. After that, the copy must be thrown away, and the next question goes out again.</p>
<pre><code>www.ferryline.example.  300     IN      A       198.51.100.61
                        ^^^ keep this for at most 300 seconds
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>TTL</th>
<th>Is</th>
<th>Typical for</th>
</tr>
</thead>
<tbody><tr>
<td>60</td>
<td>1 minute</td>
<td>Services that must switch quickly</td>
</tr>
<tr>
<td>300</td>
<td>5 minutes</td>
<td>Web sites behind large providers</td>
</tr>
<tr>
<td>3600</td>
<td>1 hour</td>
<td>Most records</td>
</tr>
<tr>
<td>86400</td>
<td>1 day</td>
<td>Things that seldom change, such as MX and NS</td>
</tr>
<tr>
<td>172800</td>
<td>2 days</td>
<td>Delegations of top-level domains</td>
</tr>
</tbody></table></div>
<p>The TTL in DNS has nothing to do with the TTL of an IP packet. That one counts routers, this one counts seconds.</p>
<h2 id="s-fresh-or-remembered">Fresh or remembered?</h2>
<p>The responsible server always gives the <strong>full</strong> TTL. A cache counts <strong>down</strong>. So ask twice, with a pause:</p>
<pre><code>$ dig www.ferryline.example +noall +answer
www.ferryline.example.  300     IN      A       198.51.100.61
$ sleep 60
$ dig www.ferryline.example +noall +answer
www.ferryline.example.  240     IN      A       198.51.100.61
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Fresh</th>
<th>From the cache</th>
</tr>
</thead>
<tbody><tr>
<td>TTL</td>
<td>Full and round: 300, 3600</td>
<td>Any number, smaller each time</td>
</tr>
<tr>
<td>Query time</td>
<td>10 to 200 msec</td>
<td>0 or 1 msec</td>
</tr>
<tr>
<td>Flag <code>aa</code></td>
<td>Yes, if you ask the responsible server itself</td>
<td>No</td>
</tr>
</tbody></table></div>
<blockquote>
<p><code>sleep 60</code> lets a minute pass. In this lab, that takes only a few seconds, and even a whole day (<code>sleep 1d</code>) goes by quickly.</p>
</blockquote>
<h2 id="s-many-caches-in-a-row">Many caches in a row</h2>
<p>Between you and the responsible server, there may be several caches: the browser, the operating system, the router at home, the resolver of the company or the provider. Each one keeps its own copy. If the resolver has a copy that is 40 seconds old, it passes on a TTL that is already 40 seconds shorter. So all copies run out at the same time.</p>
<h2 id="s-look-into-the-cache">Look into the cache</h2>
<p>On a server with BIND, the program <code>rndc</code> controls the name server.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>sudo rndc dumpdb -cache</code></td>
<td>Writes the cache to <code>/var/cache/bind/named_dump.db</code></td>
</tr>
<tr>
<td><code>sudo rndc flushname NAME</code></td>
<td>Forgets one name</td>
</tr>
<tr>
<td><code>sudo rndc flushtree DOMAIN</code></td>
<td>Forgets a domain and everything below it</td>
</tr>
<tr>
<td><code>sudo rndc flush</code></td>
<td>Forgets everything. For a while, all lookups are slower</td>
</tr>
</tbody></table></div>
<p>Forget as little as possible. And remember that this works only on <strong>your</strong> server. Nobody can empty the caches of the others.</p>
<h2 id="s-a-no-is-remembered-too">A no is remembered, too</h2>
<p>If a name does not exist, the server keeps that as well. Otherwise, one wrong name in a program would cause the same useless search a thousand times. This is <strong>negative caching</strong>.</p>
<p>How long? That stands in the SOA record of the zone, which comes with every NXDOMAIN in the AUTHORITY section. It is the <strong>last number</strong> (or the TTL of the SOA record itself, if that is smaller).</p>
<pre><code>$ dig pier9.ferryline.example
;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: NXDOMAIN
;; AUTHORITY SECTION:
ferryline.example.  300  IN  SOA  ns1.ferryline.example. hostmaster.ferryline.example. 2026111203 7200 3600 1209600 300
</code></pre>
<p>This leads to a typical story: you test a new name <strong>before</strong> it has been created. You get a no, and your resolver keeps it. Then the name is created, everybody can use it, and only you cannot. So create first, then test. If it has already happened: <code>rndc flushname</code>.</p>
<h2 id="s-whom-do-you-believe">Whom do you believe?</h2>
<p>When two people see different things, ask in this order:</p>
<ol>
<li><code>dig @RESPONSIBLE-SERVER NAME</code>: what is true?</li>
<li><code>dig NAME</code>: what does my resolver believe?</li>
<li>If they differ, a cache is in between. Wait for the TTL, or flush it.</li>
</ol>
<p>People often say &quot;DNS needs 48 hours to spread&quot;. Nothing spreads. Old copies run out, and how long that takes stood in the TTL.</p>
<h2 id="s-a-move-that-nobody-notices">A move that nobody notices</h2>
<p>An address changes. A visitor who still has the old one lands on the old machine. How long that can last is decided by the TTL <strong>from before the change</strong>. So a good move has five steps:</p>
<ol>
<li><strong>Look</strong>: which TTL does the record have? For example 86400.</li>
<li><strong>Lower</strong> it, for example to 60. The address stays as it is.</li>
<li><strong>Wait</strong> for one <strong>old</strong> TTL, here a day. Only then has nobody a copy with the long time.</li>
<li><strong>Change</strong> the address. After one minute, everybody sees the new one. Let both machines run for a while.</li>
<li><strong>Raise</strong> the TTL again when everything works.</li>
</ol>
<p>If something goes wrong in step 4, you are back within a minute, too.</p>
<h3 id="s-in-the-zone-file">In the zone file</h3>
<p>The zone file is on the primary server. A TTL can stand in the line itself. Without it, the value from <code>$TTL</code> at the top counts.</p>
<pre><code>$TTL 3600
@       IN SOA  ns1 hostmaster ( 2026111801 7200 3600 1209600 300 )
www     86400 IN A 203.0.113.20
</code></pre>
<p>With <strong>every</strong> change, raise the serial number, otherwise the copies on other servers do not notice it. Then load the zone:</p>
<pre><code>sudo nano /etc/bind/db.harbourline.lab
sudo rndc reload harbourline.lab
</code></pre>
<p>The next lab is all about zone files.</p>
<h2 id="s-caches-and-security">Caches and security</h2>
<p>A cache is a memory that believes what it is told. If an attacker manages to put a false answer into it, all its users are led astray until the TTL runs out. This is called <strong>cache poisoning</strong>, see lab 7. And the other way round: a cache protects you when a name server fails, for as long as the copies live.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc2308" target="_blank" rel="noopener noreferrer">RFC 2308, negative caching of DNS queries</a></li>
<li><a href="https://bind9.readthedocs.io/en/latest/manpages.html#rndc-name-server-control-utility" target="_blank" rel="noopener noreferrer">rndc manual, BIND 9</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8767" target="_blank" rel="noopener noreferrer">RFC 8767, serving stale data to improve DNS resiliency</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"05-running-a-zone",title:"Running a zone",summary:"You look after the names of a company. Write records into a zone file, find the mistakes of a colleague, keep two servers in step, and stop giving the whole list to strangers.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["dns","bind","zone file","serial","zone transfer","axfr","named-checkzone"],objectives:["Read and write a zone file","Check a zone before it is loaded","Explain primary and secondary servers and the serial number","Close zone transfers for strangers"],standards:{mitre_attack:["T1590.002"],cwe:["CWE-200"],nist:["SP 800-81"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","ns1","ns2","netlab","guide"],open:["ns1"],banner:!1,notify:{title:"ns1 is yours now",body:"ops: from today, our public zone is your job. The shop needs a name, and Martin has prepared a zone for the quay that does not load. Your password for sudo on ns1 is shellschool.",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/todo.txt",content:`Names, to do
============
1  shop.harbourline.lab       203.0.113.22   (web shop, new)
2  Zone quay.harbourline.lab  Martin's file does not load. /etc/bind/db.quay.harbourline.lab on ns1
                              berth1 should be 203.0.113.26
                              mail for the quay goes to mail.harbourline.lab
3  pier.harbourline.lab       203.0.113.27

Servers: ns1 203.0.113.18 (primary), ns2 203.0.113.19 (secondary)
`,age:0}],net:{me:"pc1",names:{servers:{"ns1.harbourline.lab":{ip:"203.0.113.18"},"ns2.harbourline.lab":{ip:"203.0.113.19"}},zones:{"harbourline.lab":{at:["ns1.harbourline.lab","ns2.harbourline.lab"]}}},title:"Office and public servers",about:"ns1 is the primary server of our zone. ns2 fetches a copy from it.",lock:!0,devices:{pc1:{type:"pc",at:[80,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[80,260],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The resolver of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}}},sw1:{type:"switch",at:[240,170]},r1:{type:"router",at:[400,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[580,90],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},routes:["203.0.113.16/28 via 203.0.113.2"]},sw2:{type:"switch",at:[430,310]},ns1:{type:"server",at:[570,250],ip:"203.0.113.18/28",gw:"203.0.113.17",info:"The primary name server for harbourline.lab",linux:{world:{admin:!0}},services:{dns:{transfer:"any",zones:{"harbourline.lab":`; The public zone of Harbourline
$TTL 1h
@       IN SOA  ns1 hostmaster (
                2026111801 ; serial
                2h         ; refresh
                1h         ; retry
                2w         ; expire
                5m )       ; how long "no such name" is kept
@       IN NS   ns1
@       IN NS   ns2
@       IN MX   10 mail
@       IN A    203.0.113.20
ns1     IN A    203.0.113.18
ns2     IN A    203.0.113.19
mail    IN A    203.0.113.25
www     IN CNAME @
vpn     IN A    203.0.113.30
cctv-old IN A   203.0.113.23
payroll-test IN A 203.0.113.24
`,"quay.harbourline.lab":`; Zone for the quay, by Martin
$TTL 1h
@       IN SOA  ns1.harbourline.lab. hostmaster.harbourline.lab. (
                2026111801 2h 1h 2w 5m )
@       IN NS   ns1.harbourline.lab.
@       IN MX   10 mail.harbourline.lab
berth1  IN A    203.0.113.265
www     IN CNAME berth1
www     IN TXT  "page of the quay"
`}}}},ns2:{type:"server",at:[570,380],ip:"203.0.113.19/28",gw:"203.0.113.17",info:"The secondary name server",linux:{world:{admin:!0}},services:{dns:{transfer:"none",zones:{"harbourline.lab":{primary:"203.0.113.18"}}}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"r1:eth2 sw2:8","ns1 sw2","ns2 sw2"]}},checks:[{id:"read",title:"On `ns1`, read `/etc/bind/db.harbourline.lab`. Which full name does the line `mail IN A ...` describe?",type:"answer_submitted",prompt:"Full name",accept:["mail.harbourline.lab","mail.harbourline.lab."],see:{t:"The zone file",id:"s-the-zone-file"},near:[{k:"ans",v:"mail",html:"That is what stands in the file. What does the server add to it?"},{k:"ans",v:"hostmaster.harbourline.lab",html:"That is from the SOA record. The question is about the line that begins with <code>mail</code>."}],hints:["On ns1: <code>cat /etc/bind/db.harbourline.lab</code>","A name without a dot at the end gets the name of the zone added.","<strong>mail.harbourline.lab</strong>"],learnHtml:"All public names of Harbourline stand in one text file. Read it slowly, from top to bottom. Most names in it are short, and the server completes them. This saves typing, and causes the most common mistake of all.",answer:{v:"mail.harbourline.lab"},titleHtml:"On <code>ns1</code>, read <code>/etc/bind/db.harbourline.lab</code>. Which full name does the line <code>mail IN A ...</code> describe?"},{id:"shop",title:"Add `shop` with the address `203.0.113.22`, raise the serial, check the file with `named-checkzone`, and load it",type:"simulated_state",condition:"zonehas(ns1, shop.harbourline.lab, A, 203.0.113.22) && serial(ns1, harbourline.lab, 2026111802) && checkzone == harbourline.lab",see:{t:"Change, check, load",id:"s-change-check-load"},near:[{k:"if",cond:"zonehas(ns1, shop.harbourline.lab, A, 203.0.113.22) && !serial(ns1, harbourline.lab, 2026111802)",html:"The name is there, but the serial number is still the old one. ns2 will not notice anything."},{k:"if",cond:"typed(/checkzone/) && !typed(/rndc|systemctl/)",html:"The check only reads the file. To load it: <code>sudo rndc reload harbourline.lab</code>"},{k:"cmd",re:"^nano ",fl:"",html:"The file belongs to root. Use <code>sudo nano</code>."}],hints:["<code>sudo nano /etc/bind/db.harbourline.lab</code>. Add the line <code>shop IN A 203.0.113.22</code>, and make the serial 2026111802. Save with Ctrl+O and Enter, leave with Ctrl+X.","<code>named-checkzone harbourline.lab /etc/bind/db.harbourline.lab</code> has to say OK.","Then <code>sudo rndc reload harbourline.lab</code>"],learnHtml:"The web shop needs a name. A new record is one line. But never forget the other three steps: the serial number, the check, the reload. If you only save the file, nothing happens, because the server read it a long time ago.",answer:{cmds:["[ns1] sudo sed -i -e 's/2026111801/2026111802/' -e '$a shop    IN A    203.0.113.22' /etc/bind/db.harbourline.lab","[ns1] named-checkzone harbourline.lab /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"Add <code>shop</code> with the address <code>203.0.113.22</code>, raise the serial, check the file with <code>named-checkzone</code>, and load it"},{id:"copy",title:"Ask the secondary server `203.0.113.19` for the SOA record. Which serial number does its copy have now?",type:"answer_submitted",prompt:"Number",accept:["2026111802"],see:{t:"Two servers, one zone",id:"s-two-servers-one-zone"},near:[{k:"ans",v:"2026111801",html:"That is the old one. Did you raise the serial and reload? Then ask ns2 again."}],hints:["With <code>@203.0.113.19</code> you ask ns2. The type is <code>soa</code>.","<code>dig @203.0.113.19 harbourline.lab soa +short</code>","<strong>2026111802</strong>. ns1 has told ns2, and ns2 has fetched the zone."],learnHtml:"You have changed one server. The world asks both. Did ns2 get the news? The serial number in the SOA record is the quickest way to find out. Compare it with the one in your file.",answer:{v:"2026111802"},titleHtml:"Ask the secondary server <code>203.0.113.19</code> for the SOA record. Which serial number does its copy have now?"},{id:"line",title:"Now Martin's zone. Check it: `named-checkzone quay.harbourline.lab /etc/bind/db.quay.harbourline.lab`. In which line is the first mistake?",type:"answer_submitted",prompt:"Line number",accept:["7","line 7","seven"],see:{t:"Change, check, load",id:"s-change-check-load"},near:[{k:"ans",v:"265",html:"That is the wrong part of the address. In which line does it stand?"}],hints:["<code>named-checkzone quay.harbourline.lab /etc/bind/db.quay.harbourline.lab</code> on ns1","The form is <code>file:line: near &#39;...&#39;: reason</code>","Line <strong>7</strong>. An IPv4 address has no part above 255."],learnHtml:"The zone for the quay does not load, and Martin does not know why. The check reads the file as the server does. In front of each message stand the file and the line number. Take the first one.",answer:{v:"7"},titleHtml:"Now Martin&#39;s zone. Check it: <code>named-checkzone quay.harbourline.lab /etc/bind/db.quay.harbourline.lab</code>. In which line is the first mistake?"},{id:"other",title:"Correct the address, and check again. Which name has a problem now?",type:"answer_submitted",prompt:"Full name",accept:["www.quay.harbourline.lab","www.quay.harbourline.lab.","www"],see:{t:"Change, check, load",id:"s-change-check-load"},near:[{k:"ans",v:"berth1.quay.harbourline.lab",html:"The address of berth1 should be fine now. Read the new message."}],hints:["berth1 is <code>203.0.113.26</code>.","<code>sudo nano /etc/bind/db.quay.harbourline.lab</code>, then the same check again.",'<strong><a href="http://www.quay.harbourline.lab" target="_blank" rel="noopener noreferrer">www.quay.harbourline.lab</a></strong> has a CNAME and other data'],learnHtml:"Correct this line first. The right address is in your to-do list. Then check again. This is normal work: repair one mistake, check again, and see what is left.",answer:{v:"www.quay.harbourline.lab"},titleHtml:"Correct the address, and check again. Which name has a problem now?"},{id:"quay",title:"Remove the TXT line. Then look at the last warning, about the mail server: a dot is missing. Repair it, and load the zone",type:"simulated_state",condition:"zoneLike(ns1, quay.harbourline.lab, MX, /^10 mail\\.harbourline\\.lab$/) && zonehas(ns1, berth1.quay.harbourline.lab, A, 203.0.113.26)",see:{t:"The dot",id:"s-the-dot"},near:[{k:"if",cond:"zoneLike(ns1, quay.harbourline.lab, MX, /quay/)",html:"The zone is loaded, but the mail goes to a name that does not exist. Put a dot behind <code>mail.harbourline.lab</code>."},{k:"if",cond:"zoneno(ns1, quay.harbourline.lab, MX) && typed(/rndc/)",html:"The zone is not loaded yet. Check the file again, then <code>sudo rndc reload</code>."}],hints:["The server has added the zone to a name that was already complete.","Write <code>mail.harbourline.lab.</code> with a dot at the end.","Then <code>sudo rndc reload</code>. Check it with <code>dig @203.0.113.18 quay.harbourline.lab mx</code>."],learnHtml:"A CNAME stands alone, so the TXT line has to go. After that, the check says OK, but it also warns you: the mail server has no address. Look at its name, twice. Then load the zone.",answer:{cmds:["[ns1] sudo sed -i -e 's/203.0.113.265/203.0.113.26/' -e '/IN TXT/d' -e 's/mail.harbourline.lab$/mail.harbourline.lab./' /etc/bind/db.quay.harbourline.lab","[ns1] named-checkzone quay.harbourline.lab /etc/bind/db.quay.harbourline.lab","[ns1] sudo rndc reload"]},titleHtml:"Remove the TXT line. Then look at the last warning, about the mail server: a dot is missing. Repair it, and load the zone"},{id:"leak",title:"Be a stranger for a moment. On `pc1`, ask `ns1` for a copy of the whole zone: `dig @203.0.113.18 harbourline.lab axfr`. How many addresses (type A) do you get?",type:"answer_submitted",prompt:"Number",accept:["8","eight"],see:{t:"Close the zone transfer",id:"s-close-the-zone-transfer"},near:[{k:"ans",v:"7",html:"Is your new record for the shop in the zone?"},{k:"ans",v:"14",html:"That is the number of all records. Count only the lines with type A."},{k:"if",cond:"axfr-refused == harbourline.lab && !axfr == harbourline.lab",html:"The transfer is already closed. Then count the A lines in the zone file."}],hints:["<code>dig @203.0.113.18 harbourline.lab axfr</code>","Count only the lines with type A: <code>| awk &#39;$4==&quot;A&quot;&#39; | wc -l</code>","<strong>8</strong> addresses, and among them an old camera system and a test for the payroll"],learnHtml:"ns2 gets a copy of the zone. Who else? Try it from your own computer, which has no business with it. This is a normal question in a permitted test, and here you are testing your own server.",answer:{v:"8"},titleHtml:"Be a stranger for a moment. On <code>pc1</code>, ask <code>ns1</code> for a copy of the whole zone: <code>dig @203.0.113.18 harbourline.lab axfr</code>. How many addresses (type A) do you get?"},{id:"close",title:"Allow transfers only to `ns2` (203.0.113.19), and load the settings",detail:"`/etc/bind/named.conf.options`",type:"simulated_state",condition:"xfr(ns1, harbourline.lab, 203.0.113.19) && noxfr(ns1, harbourline.lab) && noxfr(ns1, quay.harbourline.lab)",see:{t:"Close the zone transfer",id:"s-close-the-zone-transfer"},near:[{k:"if",cond:"typed(/checkconf/) && !xfr(ns1, harbourline.lab, 203.0.113.19)",html:"If named-checkconf prints nothing, all is well. Did you reload?"},{k:"if",cond:"!xfr(ns1, harbourline.lab, 203.0.113.19) && noxfr(ns1, harbourline.lab)",html:"Now nobody may copy the zone, not even ns2. Put 203.0.113.19 into the list."}],hints:["<code>sudo nano /etc/bind/named.conf.options</code> on ns1, and add a line inside the braces of <code>options</code>.","<code>allow-transfer { 203.0.113.19; };</code>","Then <code>sudo named-checkconf</code> and <code>sudo rndc reload</code>"],learnHtml:"The option is called <code>allow-transfer</code>. It is missing here, and BIND 9.18 then sends the zone to everybody. Write it into the options, so that it counts for all your zones at once. The semicolons are part of it.",answer:{cmds:["[ns1] sudo sed -i 's/^    recursion no;/    recursion no;\\n    allow-transfer { 203.0.113.19; };/' /etc/bind/named.conf.options","[ns1] sudo named-checkconf","[ns1] sudo rndc reload"]},titleHtml:"Allow transfers only to <code>ns2</code> (203.0.113.19), and load the settings",detailHtml:"<code>/etc/bind/named.conf.options</code>"},{id:"proof",title:"Try the copy from `pc1` once more",type:"simulated_state",condition:"axfr-refused == harbourline.lab",see:{t:"Close the zone transfer",id:"s-close-the-zone-transfer"},near:[{k:"if",cond:"axfr == harbourline.lab",html:"It should say <code>Transfer failed.</code>"}],hints:["The same command as two tasks ago.","<code>dig @203.0.113.18 harbourline.lab axfr</code>"],learnHtml:"Never trust a setting that you have not tested. Ask again, exactly as before.",answer:{cmds:["dig @203.0.113.18 harbourline.lab axfr"]},titleHtml:"Try the copy from <code>pc1</code> once more"},{id:"who",title:"The server has written down who was refused. Look into the journal of `named` on `ns1`. Which address was it?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.21"],see:{t:"Close the zone transfer",id:"s-close-the-zone-transfer"},near:[{k:"ans",v:"203.0.113.19",html:"ns2 is allowed to. Look for the word <code>denied</code>."}],hints:["The journal of the service is called <code>named</code>.","On ns1: <code>sudo journalctl -u named | grep denied</code>","<strong>10.20.4.21</strong>. That was you, on pc1."],learnHtml:"The server does not only refuse, it also takes a note. In real life, such a line may be a curious student, or the beginning of something larger. Whoever wants your zone will try other things, too.",answer:{v:"10.20.4.21"},titleHtml:"The server has written down who was refused. Look into the journal of <code>named</code> on <code>ns1</code>. Which address was it?"},{id:"pier",title:"Does the way to `ns2` still work? Add `pier` with `203.0.113.27`, and make sure that both servers have it",type:"simulated_state",condition:"zonehas(ns1, pier.harbourline.lab, A, 203.0.113.27) && zonehas(ns2, pier.harbourline.lab, A, 203.0.113.27) && copy(ns2, harbourline.lab, ns1)",see:{t:"Two servers, one zone",id:"s-two-servers-one-zone"},near:[{k:"if",cond:"zonehas(ns1, pier.harbourline.lab, A, 203.0.113.27) && zoneno(ns2, pier.harbourline.lab, A)",html:"ns1 has it, ns2 does not. Did you raise the serial number? May ns2 fetch the zone?"}],hints:["<code>pier IN A 203.0.113.27</code>, and the serial 2026111803","<code>sudo rndc reload harbourline.lab</code>, then <code>dig @203.0.113.19 pier.harbourline.lab +short</code>","If ns2 has an old serial number, raise yours and reload."],learnHtml:"A setting that is too strict is a mistake, too. Does ns2 still get its copy? Add another name, and look at both servers. If you forget the serial number, you will now see what happens.",answer:{cmds:["[ns1] sudo sed -i -e 's/2026111802/2026111803/' -e '$a pier    IN A    203.0.113.27' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"Does the way to <code>ns2</code> still work? Add <code>pier</code> with <code>203.0.113.27</code>, and make sure that both servers have it"},{id:"clean",title:"`cctv-old` and `payroll-test` have been switched off for months. Remove both names from the zone, on both servers",type:"simulated_state",condition:"zoneno(ns1, cctv-old.harbourline.lab, A) && zoneno(ns1, payroll-test.harbourline.lab, A) && zoneno(ns2, cctv-old.harbourline.lab, A) && zonehas(ns2, mail.harbourline.lab, A) && zonehas(ns1, vpn.harbourline.lab, A)",see:{t:"Close the zone transfer",id:"s-close-the-zone-transfer"},near:[{k:"if",cond:"zoneno(ns1, cctv-old.harbourline.lab, A) && zonehas(ns2, cctv-old.harbourline.lab, A)",html:"ns2 still has the old copy. The serial number!"}],hints:["Delete the lines <code>cctv-old</code> and <code>payroll-test</code> in <code>/etc/bind/db.harbourline.lab</code>.","The serial number is now 2026111804.","<code>sudo rndc reload harbourline.lab</code>, and ask ns2 for both names."],learnHtml:"The list has shown two names that nobody needs. Old names are more than untidy: the address may belong to another machine one day, and the name will still lead there. Delete both lines.",answer:{cmds:["[ns1] sudo sed -i -e '/^cctv-old/d' -e '/^payroll-test/d' -e 's/2026111803/2026111804/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"<code>cctv-old</code> and <code>payroll-test</code> have been switched off for months. Remove both names from the zone, on both servers"}],flags:[],quiz:[{id:"q1",prompt:"You change a record and forget the serial number. What happens?",options:["All records are deleted","The file cannot be loaded any more","Nothing. The serial is only a comment","The secondary keeps the old data"],correct:3,explanation:"The secondary compares serial numbers. If yours is not higher, it believes that it is up to date. From then on, two servers give two different answers.",promptHtml:"You change a record and forget the serial number. What happens?",optionsHtml:["All records are deleted","The file cannot be loaded any more","Nothing. The serial is only a comment","The secondary keeps the old data"],explHtml:"The secondary compares serial numbers. If yours is not higher, it believes that it is up to date. From then on, two servers give two different answers."},{id:"q2",prompt:"In the zone `harbourline.lab`, a line says `@ IN MX 10 mail.harbourline.lab` without a dot at the end. Where does the mail go?",options:["Nowhere, the line is a syntax error, and the zone does not load","To the root server","To mail.harbourline.lab.harbourline.lab","To mail.harbourline.lab, as planned"],correct:2,explanation:"A name without a dot at the end gets the name of the zone added. This is the most common mistake in zone files.",promptHtml:"In the zone <code>harbourline.lab</code>, a line says <code>@ IN MX 10 mail.harbourline.lab</code> without a dot at the end. Where does the mail go?",optionsHtml:["Nowhere, the line is a syntax error, and the zone does not load","To the root server","To mail.harbourline.lab.harbourline.lab","To mail.harbourline.lab, as planned"],explHtml:"A name without a dot at the end gets the name of the zone added. This is the most common mistake in zone files."},{id:"q3",prompt:"Why should a stranger not get the whole zone?",options:["It contains the passwords of the servers","It costs the server a lot of electricity every time","It shows him all names at once, also forgotten ones","He could change records with it"],correct:2,explanation:"Each name can be asked for anyway. But a full list saves him the guessing, and shows test systems and old machines.",promptHtml:"Why should a stranger not get the whole zone?",optionsHtml:["It contains the passwords of the servers","It costs the server a lot of electricity every time","It shows him all names at once, also forgotten ones","He could change records with it"],explHtml:"Each name can be asked for anyway. But a full list saves him the guessing, and shows test systems and old machines."},{id:"q4",prompt:"What does a secondary name server do?",options:["It answers only when the primary is switched off","It checks the zone file for mistakes","It keeps the caches of the clients in order and up to date","It answers with a copy that it fetches from the primary"],correct:3,explanation:"To the outside, both are equal, and both get questions all the time. The difference is only where the data is edited.",promptHtml:"What does a secondary name server do?",optionsHtml:["It answers only when the primary is switched off","It checks the zone file for mistakes","It keeps the caches of the clients in order and up to date","It answers with a copy that it fetches from the primary"],explHtml:"To the outside, both are equal, and both get questions all the time. The difference is only where the data is edited."},{id:"q5",prompt:"What is `named-checkzone` good for?",options:["It sends the zone to the secondary server","It tests whether all servers in the file are alive","It raises the serial number","It finds mistakes before the server reads the file"],correct:3,explanation:"It reads the file exactly as the server would. A name server with a broken zone gives no answers for it.",promptHtml:"What is <code>named-checkzone</code> good for?",optionsHtml:["It sends the zone to the secondary server","It tests whether all servers in the file are alive","It raises the serial number","It finds mistakes before the server reads the file"],explHtml:"It reads the file exactly as the server would. A name server with a broken zone gives no answers for it."}],groups:[{title:"Your first zone",checks:["read","shop","copy"]},{title:"Martin's zone",checks:["line","other","quay"]},{title:"Strangers at the door",checks:["leak","close","proof","who"]},{title:"Daily work",checks:["pier","clean"]}],walk:`<ol>
<li>mail.harbourline.lab, because the zone is added</li>
<li>On ns1: <code>sudo nano /etc/bind/db.harbourline.lab</code>: line <code>shop IN A 203.0.113.22</code>, serial 2026111802. Then <code>named-checkzone harbourline.lab /etc/bind/db.harbourline.lab</code> and <code>sudo rndc reload harbourline.lab</code></li>
<li><code>dig @203.0.113.19 harbourline.lab soa +short</code>: 2026111802</li>
<li><code>named-checkzone quay.harbourline.lab /etc/bind/db.quay.harbourline.lab</code>: line 7</li>
<li>berth1 is 203.0.113.26. Now <a href="http://www.quay.harbourline.lab" target="_blank" rel="noopener noreferrer">www.quay.harbourline.lab</a> has a CNAME and other data</li>
<li>Delete the TXT line, write <code>mail.harbourline.lab.</code> with a dot, then <code>sudo rndc reload</code></li>
<li><code>dig @203.0.113.18 harbourline.lab axfr</code>: 8 addresses</li>
<li>In <code>/etc/bind/named.conf.options</code>: <code>allow-transfer { 203.0.113.19; };</code>, then <code>sudo rndc reload</code></li>
<li>The same dig: <code>Transfer failed.</code></li>
<li>On ns1: <code>sudo journalctl -u named | grep denied</code>: 10.20.4.21</li>
<li><code>pier IN A 203.0.113.27</code>, serial 2026111803, reload</li>
<li>Delete two lines, serial 2026111804, reload</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a zone file is built</li>
<li>Why a missing dot breaks the mail of a whole company</li>
<li>How a second server gets its copy, and what the serial number does</li>
<li>Why strangers must not get this copy</li>
</ul>
<h2 id="s-what-is-a-zone">What is a zone?</h2>
<p>A <strong>zone</strong> is the part of the tree that one organisation looks after. For Harbourline, that is <code>harbourline.lab</code> and everything below it, as long as it is not handed on to somebody else. All its records stand in one text file, the <strong>zone file</strong>. The program that serves it here is <strong>BIND</strong>, the oldest and one of the most common name servers. Its process is called <code>named</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>File on <code>ns1</code></th>
<th>Contents</th>
</tr>
</thead>
<tbody><tr>
<td><code>/etc/bind/named.conf.options</code></td>
<td>General settings: who may ask what</td>
</tr>
<tr>
<td><code>/etc/bind/named.conf.local</code></td>
<td>The list of your zones, with the names of their files</td>
</tr>
<tr>
<td><code>/etc/bind/db.harbourline.lab</code></td>
<td>The zone file</td>
</tr>
</tbody></table></div>
<h2 id="s-the-zone-file">The zone file</h2>
<pre><code>; The public zone of Harbourline
$TTL 1h
@       IN SOA  ns1 hostmaster (
                2026111801 ; serial
                2h         ; refresh
                1h         ; retry
                2w         ; expire
                5m )       ; how long &quot;no such name&quot; is kept
@       IN NS   ns1
@       IN NS   ns2
@       IN MX   10 mail
ns1     IN A    203.0.113.18
mail    IN A    203.0.113.25
www     IN CNAME @
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>;</code></td>
<td>The rest of the line is a comment</td>
</tr>
<tr>
<td><code>$TTL 1h</code></td>
<td>The TTL for all records that have none of their own. <code>s m h d w</code> stand for seconds to weeks</td>
</tr>
<tr>
<td><code>@</code></td>
<td>The zone itself, <code>harbourline.lab.</code></td>
</tr>
<tr>
<td><code>( )</code></td>
<td>The record goes on over several lines</td>
</tr>
<tr>
<td>Name without a dot at the end</td>
<td>The zone is <strong>added</strong>: <code>mail</code> becomes <code>mail.harbourline.lab.</code></td>
</tr>
<tr>
<td>Name <strong>with</strong> a dot at the end</td>
<td>Complete, nothing is added</td>
</tr>
<tr>
<td>Line that begins with a space</td>
<td>Same name as in the line above</td>
</tr>
</tbody></table></div>
<h3 id="s-the-dot">The dot</h3>
<p>The last two rules are the source of the most common mistake. Look at this line:</p>
<pre><code>@   IN MX  10 mail.harbourline.lab
</code></pre>
<p>There is no dot at the end, so the server adds the zone. The mail now goes to <code>mail.harbourline.lab.harbourline.lab</code>, a name that does not exist. The file is correct in the eyes of the server. Write either <code>mail</code> or <code>mail.harbourline.lab.</code></p>
<h2 id="s-change-check-load">Change, check, load</h2>
<p>A zone file is changed in four steps. Always in this order:</p>
<ol>
<li><strong>Edit</strong> the file: <code>sudo nano /etc/bind/db.harbourline.lab</code></li>
<li><strong>Raise the serial number.</strong> Usual form: year, month, day, and two digits. 2026111801 becomes 2026111802.</li>
<li><strong>Check</strong>: <code>named-checkzone harbourline.lab /etc/bind/db.harbourline.lab</code></li>
<li><strong>Load</strong>: <code>sudo rndc reload harbourline.lab</code></li>
</ol>
<p>The check costs a second and saves you a failure:</p>
<pre><code>$ named-checkzone harbourline.lab /etc/bind/db.harbourline.lab
zone harbourline.lab/IN: loaded serial 2026111802
OK
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Cause</th>
</tr>
</thead>
<tbody><tr>
<td><code>near &#39;203.0.113.265&#39;: bad dotted quad</code></td>
<td>Not a valid IPv4 address. In front stands the line number</td>
</tr>
<tr>
<td><code>unknown RR type &#39;AA&#39;</code></td>
<td>No such type of record</td>
</tr>
<tr>
<td><code>CNAME and other data</code></td>
<td>A name with a CNAME has a second record. That is not allowed</td>
</tr>
<tr>
<td><code>has no NS records</code>, <code>has no SOA record</code></td>
<td>Every zone needs these</td>
</tr>
<tr>
<td><code>has no address records (A or AAAA)</code></td>
<td>An MX or NS points to a name without an address. Often a missing dot</td>
</tr>
</tbody></table></div>
<p>If you load a zone with a mistake, BIND keeps the old version when it still has one. After a restart it has none, and the whole domain is gone. The reasons stand in the journal: <code>sudo journalctl -u named</code>. The settings are checked with <code>sudo named-checkconf -z</code>.</p>
<h2 id="s-two-servers-one-zone">Two servers, one zone</h2>
<p>Every domain should have at least two name servers. Nobody wants to edit two files. So one server is the <strong>primary</strong> (older books say master), where the file is edited. The others are <strong>secondary</strong> servers (slave), and fetch a copy.</p>
<pre><code>primary ns1                                  secondary ns2
    |  1. NOTIFY: harbourline.lab has changed     |
    |--------------------------------------------&gt;|
    |  2. SOA? which serial do you have?          |
    |&lt;--------------------------------------------|
    |  3. AXFR: please send me everything         |
    |&lt;--------------------------------------------|
</code></pre>
<p>The secondary compares the <strong>serial numbers</strong>. Is the one of the primary higher? Then it fetches the zone. This is called a <strong>zone transfer</strong>, in short <strong>AXFR</strong> (or IXFR, when only the changes are sent). It uses TCP port 53. Without NOTIFY, the secondary looks for a new version by itself, each time the refresh time is over.</p>
<p>If you forget to raise the serial, the secondary believes that nothing has changed. From then on, half of the world gets the old data, and the other half the new. Compare both servers when people see different things:</p>
<pre><code>dig @203.0.113.18 harbourline.lab soa +short
dig @203.0.113.19 harbourline.lab soa +short
</code></pre>
<p>For the outside, both servers are equal. Both have the flag <code>aa</code>.</p>
<h2 id="s-close-the-zone-transfer">Close the zone transfer</h2>
<p>Everybody can ask for the copy, not only your secondary:</p>
<pre><code>$ dig @203.0.113.18 harbourline.lab axfr
</code></pre>
<p>If the server is not told otherwise, BIND up to version 9.18 sends <strong>everything</strong>: every name, also test systems, old cameras and the server for the payroll. Each name alone can be asked for anyway. But the full list saves an attacker weeks of guessing. For testers with a permission, it is one of the first questions, and for you one of the first things to close.</p>
<p>In <code>named.conf.options</code>, for all zones:</p>
<pre><code>options {
    directory &quot;/var/cache/bind&quot;;
    recursion no;
    allow-transfer { 203.0.113.19; };
};
</code></pre>
<p>The brackets hold a list, and each entry ends with a semicolon. <code>none</code> means nobody. The same line inside a <code>zone { ... }</code> block counts only for this zone. Then <code>sudo rndc reload</code>.</p>
<p>An address can be forged or taken over. Larger companies therefore also use a shared key for transfers, called <strong>TSIG</strong>.</p>
<p>Refused attempts are written down:</p>
<pre><code>named[4103]: client @0x7f1c4c0ab168 10.20.4.21#40112 (harbourline.lab): zone transfer &#39;harbourline.lab/AXFR/IN&#39; denied
</code></pre>
<h3 id="s-also-part-of-the-job">Also part of the job</h3>
<ul>
<li><code>recursion no</code> on public servers. They answer for their own zones, and do not search for strangers.</li>
<li>Remove names of machines that no longer exist.</li>
<li>Keep the zone file in a version control system, so that you see who has changed what.</li>
</ul>
<h2 id="s-delegate-a-part">Delegate a part</h2>
<p>If <code>quay.harbourline.lab</code> gets a zone of its own on <strong>other</strong> servers, the zone above has to say so with NS records, and with glue if the servers lie inside:</p>
<pre><code>quay        IN NS  ns1.quay
ns1.quay    IN A   198.51.100.200
</code></pre>
<p>Here both zones are on the same server, so it also finds the smaller one without this.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://bind9.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer">BIND 9 Administrator Reference Manual</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1996" target="_blank" rel="noopener noreferrer">RFC 1996, NOTIFY</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc5936" target="_blank" rel="noopener noreferrer">RFC 5936, the zone transfer protocol AXFR</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/81/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-81, Secure DNS Deployment Guide</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"06-the-client-side",title:"Names on your own computer",summary:"Before a question leaves your computer, a file, a search list and a cache have their say. Find three faults that no name server can see, on Linux and on Windows.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["dns","hosts file","resolv.conf","systemd-resolved","search domain","ipconfig","flushdns"],objectives:["Name the places a program looks for a name","Repair a wrong entry in the hosts file","Set the search domain","Read and empty the DNS cache of Linux and Windows"],standards:{mitre_attack:["T1565.001"],nist:["SP 800-81","NICE T0129"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","pc2","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"It works for everybody else",body:"Lily: I have taken over your old computer, and now the intranet shows a page from last year. The name server is fine, ops says. Can you look at pc1? And Paige has trouble with the portal on her Windows computer pc2.",icon:"report"},files:[{path:"/etc/hosts",content:`127.0.0.1 localhost
127.0.1.1 pc1.harbourline.lab pc1
::1 ip6-localhost ip6-loopback

# only for the test of the new page, remove later! (Tyler, March 2025)
10.20.4.99 intranet.harbourline.lab intranet
`,owner:"root"},{path:"/home/learner/tickets.txt",content:`1  pc1   The intranet shows an old page
2  pc1   Short names such as web01 do not work, long ones do
3  pc2   (Paige, Windows) The portal has moved, but her computer still goes to the old place

Name server of the office: dns1, 10.20.4.2
`,age:0}],net:{me:"pc1",names:!0,title:"Two computers, one name server",about:"dns1 gives everybody the same answers. And still pc1 and pc2 see something else.",lock:!0,devices:{pc1:{type:"pc",at:[80,80],ip:"10.20.4.21/24",gw:"10.20.4.1",dns:"10.20.4.2",search:"harborline.lab",info:"Your computer, with Ubuntu",services:{stub:!0}},pc2:{type:"pc",at:[80,220],os:"windows",user:"paige",ip:"10.20.4.22/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The computer of Paige, with Windows"},dns1:{type:"server",at:[80,360],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"],zones:{"harbourline.lab":`$TTL 1h
@        IN SOA  dns1 hostmaster 2026111801 2h 1h 2w 5m
@        IN NS   dns1
dns1     IN A    10.20.4.2
pc1      IN A    10.20.4.21
pc2      IN A    10.20.4.22
web01    IN A    10.20.4.20
web02    IN A    10.20.4.25
intranet IN A    10.20.4.20
portal   IN A    10.20.4.20
`,"4.20.10.in-addr.arpa":`$TTL 1h
@        IN SOA  dns1.harbourline.lab. hostmaster.harbourline.lab. 1 2h 1h 2w 5m
@        IN NS   dns1.harbourline.lab.
2        IN PTR  dns1.harbourline.lab.
`}}}},web01:{type:"server",at:[420,60],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server",services:{http:{body:`Harbourline intranet, 18 November 2026
`}}},web02:{type:"server",at:[420,330],ip:"10.20.4.25/24",gw:"10.20.4.1",info:"The new server for the portal",services:{http:{body:`Harbourline portal
`}}},oldbox:{type:"server",at:[260,400],ip:"10.20.4.99/24",gw:"10.20.4.1",info:"Nobody knows what this is for",services:{http:{body:`Harbourline intranet TEST, 3 March 2025
`}}},sw1:{type:"switch",at:[260,200]},r1:{type:"router",at:[420,200],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[570,200],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}}}},cables:["pc1 sw1:1","pc2 sw1:2","dns1 sw1:3","web01 sw1:4","web02 sw1:5","oldbox sw1:6","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}]],events:[{after:"wcache",records:{"harbourline.lab":`> dns1
portal 3600 IN A 10.20.4.25`}}]}},checks:[{id:"stub",title:"Whom does `pc1` ask? Read `/etc/resolv.conf`. Which address stands behind `nameserver`?",type:"answer_submitted",prompt:"IP address",accept:["127.0.0.53"],see:{t:"The file resolv.conf",id:"s-the-file-resolv-conf"},near:[{k:"ans",v:"10.20.4.2",html:"That is the server of the office. What does the file say?"}],hints:["<code>cat /etc/resolv.conf</code>","The line begins with <code>nameserver</code>. Lines with # are only comments.","<strong>127.0.0.53</strong>"],learnHtml:"Every Linux computer has a small file that names its DNS server. Here you find a surprise: the address begins with 127. That is the computer itself.",answer:{v:"127.0.0.53"},titleHtml:"Whom does <code>pc1</code> ask? Read <code>/etc/resolv.conf</code>. Which address stands behind <code>nameserver</code>?"},{id:"real",title:"That is the computer itself. Which server does it ask in turn? `resolvectl status` knows",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.2"],see:{t:"The file resolv.conf",id:"s-the-file-resolv-conf"},near:[{k:"ans",v:"127.0.0.53",html:"That is the helper itself. Whom does it ask?"}],hints:["<code>resolvectl status</code>","Look for <code>DNS Servers</code>.","<strong>10.20.4.2</strong>, dns1"],learnHtml:"On Ubuntu, a small helper runs at this address: systemd-resolved. It keeps a cache, and passes your questions on. The real server is one of its settings, and it tells you when you ask.",answer:{v:"10.20.4.2"},titleHtml:"That is the computer itself. Which server does it ask in turn? <code>resolvectl status</code> knows"},{id:"program",title:"Ticket 1: which address does a normal program get for `intranet.harbourline.lab`? Ask with `getent hosts`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.99"],see:{t:"The two tools do not ask the same",id:"s-the-two-tools-do-not-ask-the-same"},near:[{k:"ans",v:"10.20.4.20",html:"That is what the name server says. The task asks for the answer of <code>getent hosts</code>."},{k:"cmd",re:"^getent intranet",fl:"",html:"getent wants to know in which list to look: <code>getent hosts NAME</code>"}],hints:["<code>getent hosts intranet.harbourline.lab</code>","The address stands in the first column.","<strong>10.20.4.99</strong>"],learnHtml:"Lily sees an old page. Begin with the question that a browser would ask, not with dig. <code>getent</code> looks for a name in the same way as all normal programs.",answer:{v:"10.20.4.99"},titleHtml:"Ticket 1: which address does a normal program get for <code>intranet.harbourline.lab</code>? Ask with <code>getent hosts</code>"},{id:"server",title:"And which address does the name server `10.20.4.2` give for the same name?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.20"],see:{t:"The two tools do not ask the same",id:"s-the-two-tools-do-not-ask-the-same"},near:[{k:"ans",v:"10.20.4.99",html:"Did you forget the <code>@10.20.4.2</code>? Without it, the helper on pc1 answers, and it reads the same file."}],hints:["With <code>@10.20.4.2</code> you ask dns1 directly.","<code>dig @10.20.4.2 intranet.harbourline.lab +short</code>","<strong>10.20.4.20</strong>. The server is right, so the fault is on pc1."],learnHtml:"Now ask the name server, past everything on this computer. If both answers are the same, the fault is on the server. If not, it is here.",answer:{v:"10.20.4.20"},titleHtml:"And which address does the name server <code>10.20.4.2</code> give for the same name?"},{id:"order",title:"Two answers. Why does the program not believe the server? In `/etc/nsswitch.conf`, which word comes first in the line `hosts:`?",type:"answer_submitted",prompt:"One word",accept:["files"],see:{t:"Who is asked first?",id:"s-who-is-asked-first"},near:[{k:"ans",v:"dns",html:"That comes last. What stands before it?"}],hints:["<code>cat /etc/nsswitch.conf</code>, and look for the line <code>hosts:</code>.","<code>grep hosts /etc/nsswitch.conf</code>","<strong>files</strong>. That means <code>/etc/hosts</code>, and it comes before <code>dns</code>."],learnHtml:"Somebody has decided in which order the system looks for a name. It stands in a file. The first place that knows the answer wins, and the others are not asked any more.",answer:{v:"files"},titleHtml:"Two answers. Why does the program not believe the server? In <code>/etc/nsswitch.conf</code>, which word comes first in the line <code>hosts:</code>?"},{id:"hosts",title:"Remove the old entry from `/etc/hosts`, and load the intranet with `curl`",type:"simulated_state",condition:"!has(/etc/hosts, /^[^#\\n]*intranet/m) && has(/etc/hosts, /localhost/) && typed(/^(curl|wget) .*intranet\\.harbourline\\.lab/)",see:{t:"The hosts file",id:"s-the-hosts-file"},near:[{k:"if",cond:"!has(/etc/hosts, /localhost/)",html:"The lines with localhost are gone, too. Put <code>127.0.0.1 localhost</code> back."},{k:"if",cond:"!has(/etc/hosts, /^[^#\\n]*intranet/m) && !typed(/curl/)",html:"The line is gone. Now test it: <code>curl http://intranet.harbourline.lab/</code>"}],hints:["<code>cat /etc/hosts</code> shows the culprit.","<code>sudo nano /etc/hosts</code>, delete the line, save with Ctrl+O, leave with Ctrl+X.","Then <code>curl http://intranet.harbourline.lab/</code>. The date has to be from this week."],learnHtml:"Here it is: a test from March 2025, and a promise to remove it later. Delete the line with the old address. The lines with localhost must stay, many programs need them.",answer:{cmds:["sudo sed -i '/intranet/d' /etc/hosts","curl http://intranet.harbourline.lab/"]},titleHtml:"Remove the old entry from <code>/etc/hosts</code>, and load the intranet with <code>curl</code>"},{id:"search",title:"Ticket 2: `ping -c 1 web01` fails, the full name works. Which search domain has `pc1`?",type:"answer_submitted",prompt:"Domain",accept:["harborline.lab"],see:{t:"The search domain",id:"s-the-search-domain"},near:[{k:"ans",v:"harbourline.lab",html:"That would be right. Read what is really there, letter by letter."}],hints:["<code>resolvectl domain</code>, or the line <code>search</code> in <code>/etc/resolv.conf</code>","Look closely. Is that how our company is written?","<strong>harborline.lab</strong>. The letter u is missing. Somebody wrote it the American way."],learnHtml:"Ticket 2. <code>web01.harbourline.lab</code> works, <code>web01</code> does not. So the server and the way are fine. What does the computer add to a short name? Compare it letter by letter with the right one.",answer:{v:"harborline.lab"},titleHtml:"Ticket 2: <code>ping -c 1 web01</code> fails, the full name works. Which search domain has <code>pc1</code>?"},{id:"domain",title:"Set the right search domain for `eth0`, and ping `web01` by its short name",type:"simulated_state",condition:"search(pc1, harbourline.lab) && pinged(pc1, 10.20.4.20) && typed(/^ping .*\\bweb01$/)",see:{t:"The search domain",id:"s-the-search-domain"},near:[{k:"if",cond:"search(pc1, harbourline.lab) && !typed(/^ping .*\\bweb01$/)",html:"The domain is right. Now <code>ping -c 1 web01</code>, without the rest of the name."},{k:"cmd",re:"^resolvectl domain eth0 \\S",fl:"",html:"Changing it needs root. Put <code>sudo</code> in front."},{k:"cmd",re:"nano .*resolv\\.conf",fl:"",html:"This file is written by the system. Your change would be gone soon. Use <code>resolvectl domain</code>."}],hints:["The command needs root, the card, and the domain.","<code>sudo resolvectl domain eth0 harbourline.lab</code>","Then <code>ping -c 1 web01</code>"],learnHtml:"Correct the spelling. <code>resolvectl</code> can set the search domain for a network card. Then test with the short name, because that was the complaint.",answer:{cmds:["sudo resolvectl domain eth0 harbourline.lab","ping -c 1 web01"]},titleHtml:"Set the right search domain for <code>eth0</code>, and ping <code>web01</code> by its short name"},{id:"from",title:"Ask twice with `resolvectl query www.example`. What does the last line say the second time, behind `Data from:`?",type:"answer_submitted",prompt:"One word",accept:["cache"],see:{t:"The cache on Linux",id:"s-the-cache-on-linux"},near:[{k:"ans",v:"network",html:"That was the first time. Ask again."}],hints:["<code>resolvectl query www.example</code>, twice","Look at the last line.","<strong>cache</strong>"],learnHtml:"The helper on pc1 remembers answers. <code>resolvectl query</code> tells you openly where an answer has come from. The first time, it had to ask. And the second time?",answer:{v:"cache"},titleHtml:"Ask twice with <code>resolvectl query www.example</code>. What does the last line say the second time, behind <code>Data from:</code>?"},{id:"flush",title:"Empty the cache of `pc1`",type:"simulated_state",condition:"flush == pc1",see:{t:"The cache on Linux",id:"s-the-cache-on-linux"},near:[{k:"cmd",re:"^sudo rndc",fl:"",html:"rndc controls a BIND server. On this computer, it is <code>resolvectl</code>."}],hints:["resolvectl has a command that begins with <code>flush</code>.","<code>resolvectl flush-caches</code>"],learnHtml:"After a change on a server, an old answer may still be in this cache. Emptying it does no harm. The next questions take a few milliseconds longer, that is all.",answer:{cmds:["resolvectl flush-caches"]},titleHtml:"Empty the cache of <code>pc1</code>"},{id:"wcache",title:"Now to `pc2`, with Windows. Ping `portal.harbourline.lab` there, and look for it in the output of `ipconfig /displaydns`",type:"simulated_state",condition:"displaydns && cached(pc2, portal.harbourline.lab)",see:{t:"Windows",id:"s-windows"},near:[{k:"if",cond:"displaydns && !cached(pc2, portal.harbourline.lab)",html:"The portal is not in the list. Ping <code>portal.harbourline.lab</code> on pc2, and look again."},{k:"cmd",re:"^ipconfig displaydns",fl:"i",html:"With a slash: <code>ipconfig /displaydns</code>"}],hints:["On pc2: <code>ping portal.harbourline.lab</code>","Then <code>ipconfig /displaydns</code>. Record Type 1 means A, an IPv4 address."],learnHtml:"Now to Paige. Windows remembers names, too, and shows you all of them. Ping the portal first, so that the name is in the cache. By the way, this list is also a small diary of what somebody has visited.",answer:{cmds:["[pc2] ping portal.harbourline.lab","[pc2] ipconfig /displaydns"]},titleHtml:"Now to <code>pc2</code>, with Windows. Ping <code>portal.harbourline.lab</code> there, and look for it in the output of <code>ipconfig /displaydns</code>"},{id:"stale",title:"Ticket 3: a moment ago, the portal moved to another server. Ask with `nslookup portal` on `pc2`, then ping it. Which address does `ping` still use?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.20"],see:{t:"Windows",id:"s-windows"},near:[{k:"ans",v:"10.20.4.25",html:"That is what nslookup says, and it is the new address. What does ping say?"}],hints:["On pc2: <code>nslookup portal</code>, then <code>ping portal</code>","Compare the two addresses. ping asks Windows, and Windows remembers.","ping still uses <strong>10.20.4.20</strong>"],learnHtml:"The portal has just moved. nslookup asks the server directly, so it knows the news. Do the other programs know it? ping shows the address that it uses in its first line.",answer:{v:"10.20.4.20"},titleHtml:"Ticket 3: a moment ago, the portal moved to another server. Ask with <code>nslookup portal</code> on <code>pc2</code>, then ping it. Which address does <code>ping</code> still use?"},{id:"winflush",title:"Empty the cache of `pc2`, and ping the portal again. It has to be the new server",type:"simulated_state",condition:"flush == pc2 && pinged(pc2, 10.20.4.25)",see:{t:"Windows",id:"s-windows"},near:[{k:"if",cond:"flush == pc2 && !pinged(pc2, 10.20.4.25)",html:"The cache is empty. Now ping the portal again."}],hints:["The command begins with <code>ipconfig</code>.","On pc2: <code>ipconfig /flushdns</code>, then <code>ping portal</code>"],learnHtml:"The old answer would stay for up to an hour. Paige does not want to wait that long. One short command helps, and support people type it every day.",answer:{cmds:["[pc2] ipconfig /flushdns","[pc2] ping portal"]},titleHtml:"Empty the cache of <code>pc2</code>, and ping the portal again. It has to be the new server"}],flags:[],quiz:[{id:"q1",prompt:"`dig @SERVER` shows the right address, but the browser goes to another one. Where do you look first?",options:["In the zone file","In the hosts file and the caches of this computer","At the root servers","At the cable of the server"],correct:1,explanation:"The server is right, so the difference arises on the way to the program: a file, a cache, or another DNS server.",promptHtml:"<code>dig @SERVER</code> shows the right address, but the browser goes to another one. Where do you look first?",optionsHtml:["In the zone file","In the hosts file and the caches of this computer","At the root servers","At the cable of the server"],explHtml:"The server is right, so the difference arises on the way to the program: a file, a cache, or another DNS server."},{id:"q2",prompt:"What happens when you type `ping web01` and the search domain is `harbourline.lab`?",options:["The root server is asked for web01","Your computer asks for web01.harbourline.lab","ping asks all computers in the network one by one","The name server refuses the question, because it has no dot"],correct:1,explanation:"A short name is completed with the search domain. That is comfortable, but the full name is safer in scripts and settings.",promptHtml:"What happens when you type <code>ping web01</code> and the search domain is <code>harbourline.lab</code>?",optionsHtml:["The root server is asked for web01","Your computer asks for web01.harbourline.lab","ping asks all computers in the network one by one","The name server refuses the question, because it has no dot"],explHtml:"A short name is completed with the search domain. That is comfortable, but the full name is safer in scripts and settings."},{id:"q3",prompt:"What does `ipconfig /flushdns` do?",options:["It asks the DHCP server for a new address","It empties the DNS cache of this computer","It restarts the network card","It deletes the records on the DNS server"],correct:1,explanation:"Only this one computer forgets. The cache of the DNS server stays as it is.",promptHtml:"What does <code>ipconfig /flushdns</code> do?",optionsHtml:["It asks the DHCP server for a new address","It empties the DNS cache of this computer","It restarts the network card","It deletes the records on the DNS server"],explHtml:"Only this one computer forgets. The cache of the DNS server stays as it is."},{id:"q4",prompt:"Why do attackers like the hosts file?",options:["It starts programs when the computer is switched on","It is asked before DNS, and hardly anybody looks into it","It cannot be read by a virus scanner, whatever its settings are","It holds the passwords of all users"],correct:1,explanation:"One line leads a name to a wrong server, or an update server to nowhere. To write into it, somebody already needs administrator rights.",promptHtml:"Why do attackers like the hosts file?",optionsHtml:["It starts programs when the computer is switched on","It is asked before DNS, and hardly anybody looks into it","It cannot be read by a virus scanner, whatever its settings are","It holds the passwords of all users"],explHtml:"One line leads a name to a wrong server, or an update server to nowhere. To write into it, somebody already needs administrator rights."},{id:"q5",prompt:"What is 127.0.0.53 on Ubuntu?",options:["A resolver on your own computer","The address of the router","The DNS server of the provider","A printer that somebody shares in the network"],correct:0,explanation:"It is systemd-resolved. It keeps a cache, and passes the question on to the real server.",promptHtml:"What is 127.0.0.53 on Ubuntu?",optionsHtml:["A resolver on your own computer","The address of the router","The DNS server of the provider","A printer that somebody shares in the network"],explHtml:"It is systemd-resolved. It keeps a cache, and passes the question on to the real server."}],groups:[{title:"Whom does this computer ask?",checks:["stub","real"]},{title:"The page from last year",checks:["program","server","order","hosts"]},{title:"Short names",checks:["search","domain"]},{title:"Memories",checks:["from","flush","wcache","stale","winflush"]}],walk:`<ol>
<li><code>cat /etc/resolv.conf</code>: 127.0.0.53</li>
<li><code>resolvectl status</code>: 10.20.4.2</li>
<li><code>getent hosts intranet.harbourline.lab</code>: 10.20.4.99</li>
<li><code>dig @10.20.4.2 intranet.harbourline.lab +short</code>: 10.20.4.20</li>
<li><code>cat /etc/nsswitch.conf</code>: files</li>
<li><code>sudo nano /etc/hosts</code>, delete the line with intranet, then <code>curl http://intranet.harbourline.lab/</code></li>
<li><code>resolvectl domain</code>: harborline.lab, one letter is missing</li>
<li><code>sudo resolvectl domain eth0 harbourline.lab</code>, then <code>ping -c 1 web01</code></li>
<li><code>resolvectl query www.example</code>, twice: cache</li>
<li><code>resolvectl flush-caches</code></li>
<li>On pc2: <code>ping portal.harbourline.lab</code>, <code>ipconfig /displaydns</code></li>
<li><code>nslookup portal</code> says 10.20.4.25, ping still uses 10.20.4.20</li>
<li><code>ipconfig /flushdns</code>, then <code>ping portal</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>In which order a program looks for a name</li>
<li>What <code>/etc/hosts</code>, <code>/etc/resolv.conf</code> and the search domain do</li>
<li>How to look into the DNS cache of Ubuntu and Windows, and empty it</li>
<li>How to find out where a wrong answer comes from</li>
</ul>
<h2 id="s-who-is-asked-first">Who is asked first?</h2>
<p>When a program needs an address, it does not send a question to a name server at once. It asks the operating system, and that has its own order. On Linux it stands in <code>/etc/nsswitch.conf</code>:</p>
<pre><code>hosts:          files mdns4_minimal [NOTFOUND=return] dns
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>files</code></td>
<td>First the file <code>/etc/hosts</code></td>
</tr>
<tr>
<td><code>mdns4_minimal</code></td>
<td>Names that end with <code>.local</code>: ask all neighbours. For printers at home</td>
</tr>
<tr>
<td><code>dns</code></td>
<td>Then DNS</td>
</tr>
</tbody></table></div>
<p>The first one that knows the name wins. So a line in the file beats every name server in the world.</p>
<h2 id="s-the-hosts-file">The hosts file</h2>
<p><code>/etc/hosts</code> is a leftover from the time before DNS, and it still works. Each line: an address, then one or more names.</p>
<pre><code>127.0.0.1   localhost
10.20.4.99  intranet.harbourline.lab intranet
</code></pre>
<p>On Windows, the same file is <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code>.</p>
<p>It is handy for a test: you see a new server under its real name, and nobody else notices. But such lines are forgotten. A year later, the server has moved, and one single computer still goes to the old place.</p>
<p>Attackers know the file, too. With administrator rights, one line is enough to send a name to a false server, or to block the updates of a virus scanner. If something is strange on one computer only, look here.</p>
<h3 id="s-the-two-tools-do-not-ask-the-same">The two tools do not ask the same</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Tool</th>
<th>Asks</th>
</tr>
</thead>
<tbody><tr>
<td><code>getent hosts NAME</code></td>
<td>As programs do: first the file, then DNS</td>
</tr>
<tr>
<td><code>ping</code>, <code>curl</code>, browser</td>
<td>The same way</td>
</tr>
<tr>
<td><code>dig @SERVER NAME</code>, <code>nslookup NAME SERVER</code></td>
<td>Only this name server. The file is ignored</td>
</tr>
</tbody></table></div>
<p>That is why &quot;dig says this, the browser says that&quot; is not a riddle, but a hint.</p>
<h2 id="s-the-file-resolv-conf">The file resolv.conf</h2>
<p><code>/etc/resolv.conf</code> says which name server is asked.</p>
<pre><code>nameserver 127.0.0.53
options edns0 trust-ad
search harbourline.lab
</code></pre>
<p><code>127.0.0.53</code> begins with 127, so it is the computer itself. On Ubuntu and many other systems, a small resolver runs there, <strong>systemd-resolved</strong>. It keeps a cache and passes questions on to the real server. Which one that is does not stand in this file. Ask it:</p>
<pre><code>$ resolvectl status
Link 2 (eth0)
    Current Scopes: DNS
         Protocols: +DefaultRoute -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
       DNS Servers: 10.20.4.2
        DNS Domain: harbourline.lab
</code></pre>
<p>The server usually comes from DHCP. Do not edit <code>/etc/resolv.conf</code> by hand on such a system: it is written again and again. On systems without systemd-resolved, the real server stands directly in the file.</p>
<p>One detail: systemd-resolved also reads <code>/etc/hosts</code>. So a plain <code>dig NAME</code> on Ubuntu gives you the entry from the file, too. For the truth from outside, name the server with <code>@</code>.</p>
<h2 id="s-the-search-domain">The search domain</h2>
<p>Nobody wants to type <code>web01.harbourline.lab</code> all day. If a name has no dot, the system adds the <strong>search domain</strong>. <code>web01</code> becomes <code>web01.harbourline.lab</code>. There may be several.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You type</th>
<th>The computer asks for</th>
</tr>
</thead>
<tbody><tr>
<td><code>web01</code></td>
<td><code>web01.harbourline.lab</code></td>
</tr>
<tr>
<td><code>web01.harbourline.lab</code></td>
<td>Exactly this</td>
</tr>
<tr>
<td><code>web01.</code></td>
<td><code>web01.</code> with nothing added. The dot says: this name is complete</td>
</tr>
</tbody></table></div>
<p>If short names fail and long ones work, the search domain is wrong or missing.</p>
<pre><code>resolvectl domain                               # show it
sudo resolvectl domain eth0 harbourline.lab     # set it until the next restart
</code></pre>
<p><code>resolvectl</code> changes the setting for now. To keep it, write it into the settings of the network (netplan, NetworkManager), or better: let DHCP send the right one to everybody.</p>
<p>In certificates, scripts and configuration files, always write the full name. A short name means something else in another network.</p>
<h2 id="s-the-cache-on-linux">The cache on Linux</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>resolvectl query NAME</code></td>
<td>Look up a name, and say where the answer came from</td>
</tr>
<tr>
<td><code>resolvectl statistics</code></td>
<td>How often the cache has helped</td>
</tr>
<tr>
<td><code>sudo resolvectl show-cache</code></td>
<td>The contents</td>
</tr>
<tr>
<td><code>resolvectl flush-caches</code></td>
<td>Forget everything</td>
</tr>
</tbody></table></div>
<pre><code>$ resolvectl query www.example
www.example: 198.51.100.10                   -- link: eth0

-- Information acquired via protocol DNS in 0.4ms.
-- Data from: cache
</code></pre>
<p><code>Data from</code> can be <code>network</code>, <code>cache</code> or <code>synthetic</code>. The last one means: from the hosts file, or made up by the system itself.</p>
<h2 id="s-windows">Windows</h2>
<p>Windows keeps a cache as well.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>ipconfig /all</code></td>
<td>Shows the DNS servers</td>
</tr>
<tr>
<td><code>ipconfig /displaydns</code></td>
<td>Shows the cache</td>
</tr>
<tr>
<td><code>ipconfig /flushdns</code></td>
<td>Empties it</td>
</tr>
<tr>
<td><code>nslookup NAME</code></td>
<td>Asks the server directly, without hosts file and cache</td>
</tr>
</tbody></table></div>
<pre><code>    portal.harbourline.lab
    ----------------------------------------
    Record Name . . . . . : portal.harbourline.lab
    Record Type . . . . . : 1
    Time To Live  . . . . : 3581
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 10.20.4.20
</code></pre>
<p>Record type 1 is A, 5 is CNAME, 12 is PTR, 28 is AAAA. A no is kept, too: <code>Name does not exist.</code></p>
<p>So on Windows, <code>nslookup</code> and <code>ping</code> can give two different addresses. nslookup shows what the server says <strong>now</strong>, ping uses what Windows <strong>remembers</strong>. For an investigator, the cache is a small diary: it shows which names this computer has asked for in the last minutes or hours.</p>
<p>Browsers have one more cache of their own, and some ask a DNS server on the internet directly, past all settings of the system. You will meet that in the lab about encrypted DNS.</p>
<h2 id="s-the-order-of-the-search">The order of the search</h2>
<ol>
<li>What does the program get? <code>getent hosts NAME</code>, or <code>ping</code></li>
<li>What does the server say? <code>dig @SERVER NAME</code></li>
<li>The same: the fault is on the server or further out. Different: it is on this computer</li>
<li>Then hosts file, search domain, cache, and which server is used at all</li>
</ol>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man1/resolvectl.1.html" target="_blank" rel="noopener noreferrer">resolvectl manual page</a></li>
<li><a href="https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html" target="_blank" rel="noopener noreferrer">nsswitch.conf manual page</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" target="_blank" rel="noopener noreferrer">Microsoft: ipconfig</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"07-attacks-on-names",title:"Attacks on names",summary:"Forged answers, secrets smuggled out in questions, and names that lead into nothing. Find all three in the traces of one night, and close the doors behind them.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["dns","spoofing","cache poisoning","dns tunnelling","dangling record","subdomain takeover","logs"],objectives:["Recognise a forged DNS answer in a recording","Find a DNS tunnel in the log of a name server","Block a domain and direct DNS traffic","Find and remove dangling records"],standards:{mitre_attack:["T1557","T1071.004","T1048","T1584.001"],nist:["SP 800-81","SP 800-61"],cis:["Control 8","Control 9"],cwe:["CWE-350"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","dns1","ns1","r1","sw1","packets","guide"],open:["terminal"],banner:!1,notify:{title:"Something is wrong with our names",body:"ops: Lily saw a strange page yesterday when she looked for the ferry. And our provider says that we ask an unusual number of DNS questions at night. The recording and the notes are on your computer.",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/case.txt",content:`Notes
=====
1  /srv/captures/ferry.pcap   recorded at switch sw1 yesterday, when Lily (10.20.4.23) opened www.ferryline.example
   The real address of the ferry company is 198.51.100.61.
2  Query log of the resolver: dns1, /var/log/named/query.log   (last night)
3  ~/aliases.txt   all public aliases of harbourline.lab that lead to other companies

All of this belongs to Harbourline. Mary Oakley has asked us to look into it.
`,age:0},{path:"/home/learner/aliases.txt",content:`tickets.harbourline.lab
shop.harbourline.lab
gala.harbourline.lab
tracking.harbourline.lab
`,age:2}],net:{me:"pc1",names:{servers:{"ns1.harbourline.lab":{ip:"203.0.113.18"}},zones:{"harbourline.lab":{at:["ns1.harbourline.lab"]},"shopquay.example":`$TTL 600
@ IN SOA ns1.northpier.example. h.shopquay.example. 1 2h 1h 2w 5m
@ IN NS ns1.northpier.example.
harbourline IN A 198.51.100.91
map IN CNAME harbourline
`,"eventpier.example":`$TTL 600
@ IN SOA ns1.northpier.example. h.eventpier.example. 1 2h 1h 2w 5m
@ IN NS ns1.northpier.example.
www IN A 198.51.100.92
`,"cloud-sync.example":`$TTL 60
@ IN SOA ns1.northpier.example. h.cloud-sync.example. 1 2h 1h 2w 1m
@ IN NS ns1.northpier.example.
*.t IN TXT "ok"
`}},title:"The office and the public servers",about:"dns1 answers the office, ns1 the rest of the world.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[70,60],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},pc3:{type:"pc",at:[70,170],ip:"10.20.4.23/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The computer of Lily"},dns1:{type:"server",at:[70,290],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The resolver of the office",linux:{world:{admin:!0},files:[{path:"/etc/bind/db.blocked",content:`; An empty zone. Every name below it does not exist
$TTL 1h
@ IN SOA localhost. hostmaster.harbourline.lab. 1 2h 1h 2w 5m
@ IN NS localhost.
`,owner:"root"}]},services:{dns:{resolver:!0,allow:["10.20.4.0/24"],zones:{},story:{from:"10.20.4.33",domain:"t.cloud-sync.example",text:`FILE crane-plan.csv
berth;ship;cargo;value
2;Grey Heron;bicycles;17919
3;Silver Gull;medical devices;25838
4;Quiet Plover;wool;33757
5;Little Auk;copper wire;41676
6;Old Cormorant;coffee;49595
7;Ardent Tern;printer paper;57514
1;Grey Heron;tea;65433
2;Silver Gull;machine parts;73352
3;Quiet Plover;bicycles;81271
4;Little Auk;medical devices;89190
5;Old Cormorant;wool;97109
6;Ardent Tern;copper wire;15028
7;Grey Heron;coffee;22947
1;Silver Gull;printer paper;30866
2;Quiet Plover;tea;38785
3;Little Auk;machine parts;46704
4;Old Cormorant;bicycles;54623
5;Ardent Tern;medical devices;62542
6;Grey Heron;wool;70461
7;Silver Gull;copper wire;78380
1;Quiet Plover;coffee;86299
2;Little Auk;printer paper;94218
3;Old Cormorant;tea;12137
4;Ardent Tern;machine parts;20056
5;Grey Heron;bicycles;27975
6;Silver Gull;medical devices;35894
7;Quiet Plover;wool;43813
1;Little Auk;copper wire;51732
2;Old Cormorant;coffee;59651
3;Ardent Tern;printer paper;67570
4;Grey Heron;tea;75489
5;Silver Gull;machine parts;83408
6;Quiet Plover;bicycles;91327
7;Little Auk;medical devices;99246
1;Old Cormorant;wool;17165
2;Ardent Tern;copper wire;25084
3;Grey Heron;coffee;33003
4;Silver Gull;printer paper;40922
5;Quiet Plover;tea;48841
6;Little Auk;machine parts;56760
7;Old Cormorant;bicycles;64679
1;Ardent Tern;medical devices;72598
2;Grey Heron;wool;80517
3;Silver Gull;copper wire;88436
4;Quiet Plover;coffee;96355
5;Little Auk;printer paper;14274
6;Old Cormorant;tea;22193
7;Ardent Tern;machine parts;30112
1;Grey Heron;bicycles;38031
2;Silver Gull;medical devices;45950
3;Quiet Plover;wool;53869
4;Little Auk;copper wire;61788
5;Old Cormorant;coffee;69707
6;Ardent Tern;printer paper;77626
7;Grey Heron;tea;85545
1;Silver Gull;machine parts;93464
2;Quiet Plover;bicycles;11383
3;Little Auk;medical devices;19302
4;Old Cormorant;wool;27221
5;Ardent Tern;copper wire;35140`,others:{"10.20.4.21":["www.example","www.ferryline.example","mail.harbourline.lab"],"10.20.4.22":["www.ferryline.example","tickets.harbourline.lab","www.northpier.example"],"10.20.4.23":["www.example","www.harbourline.lab","shop.harbourline.lab"]}}}}},guest1:{type:"laptop",at:[230,330],ip:"10.20.4.66/24",mac:"52:54:00:66:0a:0b",info:"A laptop at the socket in the meeting room",services:{http:{body:`Ferryline. Please sign in to see the timetable.
`},dnsliar:{names:{"www.ferryline.example":"10.20.4.66"}}}},kiosk1:{type:"pc",at:[370,330],ip:"10.20.4.33/24",gw:"10.20.4.1",dns:"10.20.4.2",info:"The terminal in the crane office"},sw1:{type:"switch",at:[230,170],info:"The switch in the cabinet"},r1:{type:"router",at:[400,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[580,90],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},routes:["203.0.113.16/28 via 203.0.113.2"]},ns1:{type:"server",at:[580,260],ip:"203.0.113.18/28",gw:"203.0.113.17",info:"The name server for harbourline.lab",linux:{world:{admin:!0}},services:{dns:{transfer:"none",zones:{"harbourline.lab":`; The public zone of Harbourline
$TTL 1h
@         IN SOA   ns1 hostmaster (
                   2026111801 ; serial
                   2h 1h 2w 5m )
@         IN NS    ns1
@         IN MX    10 mail
@         IN A     203.0.113.20
ns1       IN A     203.0.113.18
mail      IN A     203.0.113.25
www       IN CNAME @
tickets   IN CNAME harbourline.deskly.example.
shop      IN CNAME harbourline.shopquay.example.
gala      IN CNAME harbourline-gala.eventpier.example.
tracking  IN CNAME map.shopquay.example.
`}}}}},cables:["pc1 sw1:1","pc3 sw1:3","dns1 sw1:4","guest1 sw1:6","kiosk1 sw1:7","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"r1:eth2 ns1"],captures:[{path:"/srv/captures/ferry.pcap",on:"sw1",at:"2026-11-17T14:02:00Z",run:["[pc3] dig www.example","wait 2","spoof guest1 10.20.4.23 10.20.4.2","wait 5","[pc3] curl http://www.ferryline.example/","wait 1","honest guest1"],filter:"udp port 53 or tcp port 80"}]}},checks:[{id:"lie",title:"Read the DNS packets in `/srv/captures/ferry.pcap`. Lily asked once for `www.ferryline.example`, and two different answers came. Which address did the first one name?",detail:"`tcpdump -n -r /srv/captures/ferry.pcap udp port 53`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.66"],see:{t:"The forged answer",id:"s-the-forged-answer"},near:[{k:"ans",v:"198.51.100.61",html:"That is the real address, and it came second. What did the first answer say?"},{k:"ans",v:"198.51.100.10",html:'That belongs to <a href="http://www.example" target="_blank" rel="noopener noreferrer">www.example</a>, an earlier question.'}],hints:["<code>tcpdump -n -r /srv/captures/ferry.pcap udp port 53</code>","Find <code>A? www.ferryline.example.</code> from 10.20.4.23. Below it stand answers with the same number.","The first one says <strong>10.20.4.66</strong>. The real one, 198.51.100.61, came 45 milliseconds later."],learnHtml:"Lily typed the right address, and landed on a page that asked for her password. The switch has recorded the moment. Look only at the DNS packets, and follow the number of the question: an answer always has the same one.",answer:{v:"10.20.4.66"},titleHtml:"Read the DNS packets in <code>/srv/captures/ferry.pcap</code>. Lily asked once for <code>www.ferryline.example</code>, and two different answers came. Which address did the first one name?",detailHtml:"<code>tcpdump -n -r /srv/captures/ferry.pcap udp port 53</code>"},{id:"sender",title:"Both answers claim to come from dns1. Which MAC address has really sent the false one?",detail:"`-e` shows the MAC addresses",type:"answer_submitted",prompt:"MAC address",accept:["52:54:00:66:0a:0b"],see:{t:"The forged answer",id:"s-the-forged-answer"},near:[{k:"ans",v:"52:54:00:12:1e:80",html:"That is the real dns1. Look at the line with the answer 10.20.4.66."},{k:"ans",v:"52:54:00:4b:3d:b4",html:"That is the computer of Lily, so the receiver. The sender stands before the <code>&gt;</code>."}],hints:["tcpdump shows MAC addresses with the option <code>-e</code>.","In each line, the first MAC address is the sender. Take the line with <code>A 10.20.4.66</code>.","<strong>52:54:00:66:0a:0b</strong>"],learnHtml:"As sender, both answers have 10.20.4.2, the address of dns1. Anybody can write that into a packet. One layer below stands the address of the network card that really sent it.",answer:{v:"52:54:00:66:0a:0b"},titleHtml:"Both answers claim to come from dns1. Which MAC address has really sent the false one?",detailHtml:"<code>-e</code> shows the MAC addresses"},{id:"socket",title:"Ping `10.20.4.66`, find its MAC address in the table of `sw1`, and switch off the port behind which it sits",type:"simulated_state",condition:"port(sw1, 6, off) && port(sw1, 1, on) && port(sw1, 4, on) && port(sw1, 8, on)",see:{t:"The forged answer",id:"s-the-forged-answer"},near:[{k:"if",cond:"port(sw1, 4, off)",html:"That was the port of dns1. Switch it on again with <code>no shutdown</code>."},{k:"if",cond:"port(sw1, 8, off)",html:"That was the port of the router. Switch it on again with <code>no shutdown</code>."},{k:"if",cond:"port(sw1, 1, off)",html:"You have switched off yourself. On sw1: <code>interface Gi0/1</code>, <code>no shutdown</code>"}],hints:["<code>ping -c 1 10.20.4.66</code> on pc1, then on sw1: <code>enable</code>, <code>show mac address-table</code>","It is Gi0/6. <code>configure terminal</code>, <code>interface Gi0/6</code>, and then?","<code>shutdown</code>"],learnHtml:"Now find the place in the building. A switch knows which MAC address sits behind which port. Ping the device first, so that the switch has seen it recently. Then switch off exactly this port.",answer:{cmds:["ping -c 1 10.20.4.66","[sw1] enable","[sw1] show mac address-table","[sw1] configure terminal","[sw1] interface Gi0/6","[sw1] shutdown"]},titleHtml:"Ping <code>10.20.4.66</code>, find its MAC address in the table of <code>sw1</code>, and switch off the port behind which it sits"},{id:"busy",title:"Now the night. On `dns1`, count the questions in `/var/log/named/query.log` for each client. Which one asks most?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.33"],see:{t:"Secrets in questions",id:"s-secrets-in-questions"},near:[{k:"ans",v:"10.20.4.21",html:"That is you. Look at the number in front of each address."},{k:"ans",v:"10.20.4.2",html:"That is the server itself, at the end of each line. The client is in the fifth field."}],hints:["<code>awk &#39;{print $5}&#39;</code> takes the field, <code>cut -d&#39;#&#39; -f1</code> cuts off the port.","Then <code>sort | uniq -c | sort -rn</code> counts.","<code>awk &#39;{print $5}&#39; /var/log/named/query.log | cut -d&#39;#&#39; -f1 | sort | uniq -c | sort -rn</code> shows <strong>10.20.4.33</strong> at the top"],learnHtml:"Now the second case. dns1 writes down each question. A few hundred lines, but you do not have to read them. Count how many come from each client. The address is in the fifth field, together with the port.",answer:{v:"10.20.4.33"},titleHtml:"Now the night. On <code>dns1</code>, count the questions in <code>/var/log/named/query.log</code> for each client. Which one asks most?"},{id:"domain",title:"Look at the questions of this client. Under which domain are they all?",type:"answer_submitted",prompt:"Domain",accept:["cloud-sync.example","t.cloud-sync.example"],see:{t:"Secrets in questions",id:"s-secrets-in-questions"},near:[{k:"ans",v:"example",html:"That is the top-level domain. Take one part more."},{k:"ans",v:"harbourline.lab",html:"Look at the lines from 10.20.4.33 only."}],hints:["<code>grep 10.20.4.33 /var/log/named/query.log | head</code>","What do all the names have at the end?","<strong>cloud-sync.example</strong>. A name that sounds harmless."],learnHtml:"The terminal in the crane office asks more than anybody else, and that at midnight. What does it want to know? Look at some of its questions. No human types such names.",answer:{v:"cloud-sync.example"},titleHtml:"Look at the questions of this client. Under which domain are they all?"},{id:"hidden",title:"The long part in the first question is text, written as hexadecimal digits. Turn it back with `xxd -r -p`. Which file was carried away?",type:"answer_submitted",prompt:"File name",accept:["crane-plan.csv"],see:{t:"Read the digits",id:"s-read-the-digits"},near:[{k:"ans",v:"file",html:"That word stands before the name."},{k:"cmd",re:"xxd -p|xxd -r *$",fl:"",html:"Both options are needed: <code>xxd -r -p</code>. r turns back, p means plain digits."}],hints:["Copy only the part between the first and the second dot.","<code>echo DIGITS | xxd -r -p</code>","<code>echo 46494c45206372616e652d706c616e2e637376 | xxd -r -p</code> says: FILE <strong>crane-plan.csv</strong>"],learnHtml:"Each question carries a piece of something. The digits 0 to 9 and a to f are text in hexadecimal form. Take the long part of the first question, number 000, and turn it back.",answer:{v:"crane-plan.csv"},titleHtml:"The long part in the first question is text, written as hexadecimal digits. Turn it back with <code>xxd -r -p</code>. Which file was carried away?"},{id:"block",title:"On `dns1`, make the whole domain `cloud-sync.example` disappear: a zone of your own with the file `/etc/bind/db.blocked`",detail:"`/etc/bind/named.conf.local`, then `sudo rndc reload`",type:"simulated_state",condition:"serial(dns1, cloud-sync.example, 1)",see:{t:"Block a domain",id:"s-block-a-domain"},near:[{k:"if",cond:"typed(/named\\.conf\\.local/) && !typed(/rndc|systemctl/)",html:"Written, but not loaded yet: <code>sudo rndc reload</code>"}],hints:["<code>sudo nano /etc/bind/named.conf.local</code> on dns1. The block stands in the lesson.","<code>zone &quot;cloud-sync.example&quot; { type primary; file &quot;/etc/bind/db.blocked&quot;; };</code>","Then <code>sudo named-checkconf</code> and <code>sudo rndc reload</code>"],learnHtml:"The kiosk will be examined later. First, stop the flow for everybody. If dns1 believes that this domain is its own, it does not ask anybody else. The empty zone file is already there: <code>/etc/bind/db.blocked</code>.",answer:{cmds:[`[dns1] echo 'zone "cloud-sync.example" { type primary; file "/etc/bind/db.blocked"; };' | sudo tee -a /etc/bind/named.conf.local`,"[dns1] sudo named-checkconf","[dns1] sudo rndc reload"]},titleHtml:"On <code>dns1</code>, make the whole domain <code>cloud-sync.example</code> disappear: a zone of your own with the file <code>/etc/bind/db.blocked</code>",detailHtml:"<code>/etc/bind/named.conf.local</code>, then <code>sudo rndc reload</code>"},{id:"proof",title:"Test it from `pc1`: ask for `test.t.cloud-sync.example`. Which status do you get now?",type:"answer_submitted",prompt:"One word",accept:["nxdomain"],see:{t:"Block a domain",id:"s-block-a-domain"},near:[{k:"ans",v:"noerror",html:"Then the block does not work yet. Is the zone in named.conf.local, and did you reload?"}],hints:["<code>dig test.t.cloud-sync.example txt</code>","Look at the status. The flag <code>aa</code> tells you that dns1 now speaks for this domain itself.","<strong>NXDOMAIN</strong>"],learnHtml:"Test it as the malicious program would do: a name that has never been asked for, type txt.",answer:{v:"nxdomain"},titleHtml:"Test it from <code>pc1</code>: ask for <code>test.t.cloud-sync.example</code>. Which status do you get now?"},{id:"direct",title:"But you can go past dns1. Ask `198.51.100.53` for `www.northpier.example` yourself. Which address comes back?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.55"],see:{t:"Only one way out",id:"s-only-one-way-out"},near:[{k:"ans",v:"198.51.100.53",html:"That is the server that you have asked. What does it answer?"}],hints:["With <code>@</code> you choose the server.","<code>dig @198.51.100.53 www.northpier.example</code>","<strong>198.51.100.55</strong>. The answer came past dns1."],learnHtml:"But why should a program ask dns1 at all? Any computer in the office can ask any server in the world. Try it. The block on dns1 does not help then.",answer:{v:"198.51.100.55"},titleHtml:"But you can go past dns1. Ask <code>198.51.100.53</code> for <code>www.northpier.example</code> yourself. Which address comes back?"},{id:"gate",title:"On `r1`, allow DNS to the outside only for dns1, and refuse it for all others. Then try the same question again",detail:"Three lines in an extended access list, `in` on Gi0/0",type:"simulated_state",condition:'dropped(r1, acl) && dns-failed && reach(pc1, 198.51.100.61, 80) && devLike(r1, /"proto":"udp","src":"10.20.4.2/)',see:{t:"Only one way out",id:"s-only-one-way-out"},near:[{k:"if",cond:"acl-on && !reach(pc1, 198.51.100.61, 80)",html:"Now nothing gets out any more. The last line is missing: <code>permit ip any any</code>"},{k:"if",cond:"acl && !acl-on",html:"The list is written. It works only when an interface uses it: <code>interface Gi0/0</code>, <code>ip access-group DNS-ONLY in</code>"},{k:"if",cond:"dropped(r1, acl) && !dns-failed",html:"The router drops something. Now test it: <code>dig @198.51.100.53 www.northpier.example</code> on pc1."}],hints:["On r1: <code>enable</code>, <code>configure terminal</code>, <code>ip access-list extended DNS-ONLY</code>","<code>permit udp host 10.20.4.2 any eq 53</code>, <code>deny udp any any eq 53</code>, <code>permit ip any any</code>. Then <code>exit</code>, <code>interface Gi0/0</code>, <code>ip access-group DNS-ONLY in</code>","Test on pc1: <code>dig @198.51.100.53 www.northpier.example</code>"],learnHtml:"The border has to help. Three lines on r1: dns1 may ask, all others may not, and everything else stays as it was. The order counts. If you forget the last line, nothing goes out any more.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] ip access-list extended DNS-ONLY","[r1] permit udp host 10.20.4.2 any eq 53","[r1] deny udp any any eq 53","[r1] permit ip any any","[r1] exit","[r1] interface Gi0/0","[r1] ip access-group DNS-ONLY in","dig @198.51.100.53 www.northpier.example"]},titleHtml:"On <code>r1</code>, allow DNS to the outside only for dns1, and refuse it for all others. Then try the same question again",detailHtml:"Three lines in an extended access list, <code>in</code> on Gi0/0"},{id:"dangling",title:"Last point: names that lead to other companies. Check the four in `~/aliases.txt`. Which one leads to a place that no longer exists?",type:"answer_submitted",prompt:"Full name",accept:["gala.harbourline.lab","gala"],see:{t:"Dangling records",id:"s-dangling-records"},near:[{k:"ans",v:"tracking.harbourline.lab",html:"That one leads to a name, and the name leads to an address. It works."},{k:"ans",v:"harbourline-gala.eventpier.example",html:"That is the missing target. Which name of ours leads there?"}],hints:["A loop asks for all four: <code>for n in $(cat ~/aliases.txt); do echo $n; dig $n | grep status; done</code>","An alias in the answer, and the status NXDOMAIN","<strong>gala.harbourline.lab</strong> leads to harbourline-gala.eventpier.example, and that is gone"],learnHtml:"Harbourline has four aliases that lead to other companies. For three, somebody still pays. The fourth was for a party last year. You look for an alias whose target does not exist any more.",answer:{v:"gala.harbourline.lab"},titleHtml:"Last point: names that lead to other companies. Check the four in <code>~/aliases.txt</code>. Which one leads to a place that no longer exists?"},{id:"remove",title:"Remove this alias from the zone on `ns1`",type:"simulated_state",condition:"zoneno(ns1, gala.harbourline.lab, CNAME) && zonehas(ns1, tickets.harbourline.lab, CNAME) && zonehas(ns1, shop.harbourline.lab, CNAME) && serial(ns1, harbourline.lab, 2026111802)",see:{t:"Dangling records",id:"s-dangling-records"},near:[{k:"if",cond:"zoneno(ns1, gala.harbourline.lab, CNAME) && !serial(ns1, harbourline.lab, 2026111802)",html:"The alias is gone. Raise the serial number as well."},{k:"if",cond:"zoneno(ns1, tickets.harbourline.lab, CNAME) || zoneno(ns1, shop.harbourline.lab, CNAME)",html:"You have removed an alias that is still needed. Only <code>gala</code> has to go."}],hints:["On ns1: <code>sudo nano /etc/bind/db.harbourline.lab</code>, delete the line with <code>gala</code>.","The serial becomes 2026111802. Then <code>sudo rndc reload</code>."],learnHtml:"At eventpier.example, anybody could now order a page with the name harbourline-gala, and it would appear under your name. So the alias has to go, today. You know the four steps: edit, serial, check, load.",answer:{cmds:["[ns1] sudo sed -i -e '/^gala/d' -e 's/2026111801/2026111802/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"Remove this alias from the zone on <code>ns1</code>"}],flags:[],quiz:[{id:"q1",prompt:"An attacker in the network answers a DNS question faster than the real server. What does the computer do?",options:["It shows a warning to the user","It takes the first answer that fits","It takes the answer with the longer TTL","It asks a third server to decide"],correct:1,explanation:"Number, port and sender fit, so the first answer wins. The second one is thrown away without a word.",promptHtml:"An attacker in the network answers a DNS question faster than the real server. What does the computer do?",optionsHtml:["It shows a warning to the user","It takes the first answer that fits","It takes the answer with the longer TTL","It asks a third server to decide"],explHtml:"Number, port and sender fit, so the first answer wins. The second one is thrown away without a word."},{id:"q2",prompt:"Which sign points to a DNS tunnel?",options:["One name that is asked for again and again","Many long, different names under one single domain","Answers with a TTL of one day or longer","Questions for AAAA records"],correct:1,explanation:"The data sits in the names. Every piece is new, so no cache helps, and all of them end with the domain of the attacker.",promptHtml:"Which sign points to a DNS tunnel?",optionsHtml:["One name that is asked for again and again","Many long, different names under one single domain","Answers with a TTL of one day or longer","Questions for AAAA records"],explHtml:"The data sits in the names. Every piece is new, so no cache helps, and all of them end with the domain of the attacker."},{id:"q3",prompt:"Why does a tunnel work even when the computer has no way to the internet?",options:["Because its own DNS server passes the question on","Because DNS packets are encrypted","Because names have no size limit","Because the firewall cannot see packets on port 53 at all"],correct:0,explanation:"The computer only talks to the DNS server inside. That server asks the internet, as it does for everybody. So watch the resolver, not only the border.",promptHtml:"Why does a tunnel work even when the computer has no way to the internet?",optionsHtml:["Because its own DNS server passes the question on","Because DNS packets are encrypted","Because names have no size limit","Because the firewall cannot see packets on port 53 at all"],explHtml:"The computer only talks to the DNS server inside. That server asks the internet, as it does for everybody. So watch the resolver, not only the border."},{id:"q4",prompt:"What is dangerous about an alias that leads to a cancelled service?",options:["It makes the zone file slower to load for everybody","It shows an error page to visitors","It costs money every month","Somebody else can take the place"],correct:3,explanation:"Whoever registers the free name at the provider then publishes pages under your name, and may even get a certificate for it.",promptHtml:"What is dangerous about an alias that leads to a cancelled service?",optionsHtml:["It makes the zone file slower to load for everybody","It shows an error page to visitors","It costs money every month","Somebody else can take the place"],explHtml:"Whoever registers the free name at the provider then publishes pages under your name, and may even get a certificate for it."},{id:"q5",prompt:"How do modern resolvers make it hard to slip them a false answer?",options:["They ask only at night","Random numbers and random ports for each question","They only accept answers from their own country","They keep nothing in the cache"],correct:1,explanation:"An attacker who does not see the question has to guess both, about one chance in four billion. DNSSEC goes further and proves the answer, see lab 9.",promptHtml:"How do modern resolvers make it hard to slip them a false answer?",optionsHtml:["They ask only at night","Random numbers and random ports for each question","They only accept answers from their own country","They keep nothing in the cache"],explHtml:"An attacker who does not see the question has to guess both, about one chance in four billion. DNSSEC goes further and proves the answer, see lab 9."}],groups:[{title:"The strange ferry page",checks:["lie","sender","socket"]},{title:"The questions of the night",checks:["busy","domain","hidden"]},{title:"Close the doors",checks:["block","proof","direct","gate"]},{title:"Names that lead into nothing",checks:["dangling","remove"]}],walk:`<ol>
<li><code>tcpdump -n -r /srv/captures/ferry.pcap udp port 53</code>: 10.20.4.66 came first</li>
<li>With <code>-e</code>: 52:54:00:66:0a:0b</li>
<li><code>ping -c 1 10.20.4.66</code>, on sw1 <code>show mac address-table</code>: Gi0/6. Then <code>interface Gi0/6</code>, <code>shutdown</code></li>
<li>On dns1, count the clients: 10.20.4.33</li>
<li><code>grep 10.20.4.33 /var/log/named/query.log | head</code>: cloud-sync.example</li>
<li><code>echo 46494c45206372616e652d706c616e2e637376 | xxd -r -p</code>: crane-plan.csv</li>
<li>On dns1, add the zone to <code>/etc/bind/named.conf.local</code>, then <code>sudo rndc reload</code></li>
<li><code>dig test.t.cloud-sync.example txt</code>: NXDOMAIN</li>
<li><code>dig @198.51.100.53 www.northpier.example +short</code>: 198.51.100.55</li>
<li>On r1: the access list above. Then the same dig fails</li>
<li><code>for n in $(cat ~/aliases.txt); do echo $n; dig $n | grep status; done</code>: gala.harbourline.lab</li>
<li>On ns1: delete the line <code>gala</code>, raise the serial, <code>sudo rndc reload</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a forged answer works, and how a recording gives it away</li>
<li>How data is smuggled out inside of names, and how a log shows it</li>
<li>What dangling records are, and why they are dangerous</li>
<li>What helps against each of them</li>
</ul>
<p>You look at these attacks from the side of the defence: in recordings, in logs, and in your own zone. Try nothing of this in networks that do not belong to you, or without written permission.</p>
<h2 id="s-dns-believes-easily">DNS believes easily</h2>
<p>DNS was made in 1983, for a small network of people who trusted each other. A question is one packet, an answer is one packet, and neither is signed. A computer accepts an answer if four things fit:</p>
<ul>
<li>the address and port it comes from</li>
<li>the port it goes to</li>
<li>the 16-bit number (transaction ID)</li>
<li>the question that is repeated in it</li>
</ul>
<p>And it takes the <strong>first</strong> answer that fits.</p>
<h2 id="s-the-forged-answer">The forged answer</h2>
<p>An attacker in the same network can read the question. So he knows the number and the port, and only has to be <strong>faster</strong> than the real server. To see the question at all, he first puts himself in the middle, for example with false ARP messages (module 8, lab 9). This is called <strong>DNS spoofing</strong>.</p>
<p>In a recording it looks like this:</p>
<pre><code>14:02:07.602699 IP 10.20.4.23.44575 &gt; 10.20.4.2.53: 49771+ A? www.ferryline.example. (39)
14:02:07.602827 IP 10.20.4.2.53 &gt; 10.20.4.23.44575: 49771 1/0/0 A 10.20.4.66 (55)
14:02:07.647300 IP 10.20.4.2.53 &gt; 10.20.4.23.44575: 49771 1/0/0 A 198.51.100.61 (55)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Here</th>
</tr>
</thead>
<tbody><tr>
<td>Two different answers to one question</td>
<td>The same number 49771, twice</td>
</tr>
<tr>
<td>The first one is suspiciously fast</td>
<td>0.1 milliseconds, the real one 45</td>
</tr>
<tr>
<td>The address does not fit</td>
<td>A private address for a company on the internet</td>
</tr>
<tr>
<td>The MAC address is not that of the server</td>
<td><code>tcpdump -e</code> shows it</td>
</tr>
</tbody></table></div>
<p>The sender address in a packet can be invented. The MAC address in the switch tells you at which <strong>port</strong> the device really sits.</p>
<h3 id="s-poisoned-caches">Poisoned caches</h3>
<p>It is worse when the false answer gets into the <strong>cache of a resolver</strong>. Then all its users are led astray, until the TTL is over. This is called <strong>cache poisoning</strong>. From far away, the attacker does not see the question, so he has to guess. With only 65,536 numbers, that was possible within seconds, as Dan Kaminsky showed in 2008. Since then, resolvers also choose a random source port for each question. Now both have to be guessed at the same time.</p>
<h3 id="s-what-helps">What helps</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>Measure</th>
<th>Against</th>
</tr>
</thead>
<tbody><tr>
<td>ARP inspection and port security on the switch</td>
<td>Somebody getting into the middle</td>
</tr>
<tr>
<td>Random ports, an up-to-date resolver</td>
<td>Guessing from far away</td>
</tr>
<tr>
<td><strong>DNSSEC</strong></td>
<td>Forged data, wherever it comes from</td>
</tr>
<tr>
<td><strong>DNS over TLS</strong> or <strong>HTTPS</strong></td>
<td>Reading and changing on the way to the resolver</td>
</tr>
<tr>
<td><strong>HTTPS</strong> with a valid certificate</td>
<td>The false page. The browser warns, because the certificate does not fit</td>
</tr>
</tbody></table></div>
<h2 id="s-secrets-in-questions">Secrets in questions</h2>
<p>Many companies let no computer send data to the internet freely. But nearly all of them let it ask for names. This is what a <strong>DNS tunnel</strong> uses. A malicious program cuts a file into pieces, writes them as digits, and asks for names like this:</p>
<pre><code>000.46494c45206372616e65.t.cloud-sync.example   TXT
</code></pre>
<p>The computer asks its own resolver, and the resolver asks the name server of <code>cloud-sync.example</code>. That one belongs to the attacker. He only has to read his log. In the other direction, commands come back as TXT records. No packet of the computer itself ever leaves the company.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Normal</th>
<th>Tunnel</th>
</tr>
</thead>
<tbody><tr>
<td>Few different names, many repetitions</td>
<td>Each name only once</td>
</tr>
<tr>
<td>Short, readable labels</td>
<td>Labels up to 63 characters, only digits and letters</td>
</tr>
<tr>
<td>Many domains</td>
<td>One single domain</td>
</tr>
<tr>
<td>Mostly A and AAAA</td>
<td>Often TXT, sometimes NULL or CNAME</td>
</tr>
<tr>
<td>During the working day</td>
<td>Evenly, also at night</td>
</tr>
</tbody></table></div>
<p>Some useful services look similar, for example virus scanners that ask for a checksum by DNS. So look first, then judge.</p>
<h3 id="s-count-in-the-log">Count in the log</h3>
<p>A name server can write down every question (<code>sudo rndc querylog on</code>):</p>
<pre><code>17-Nov-2026 23:41:00.968 client @0x7f1c4c0ab168 10.20.4.33#57463 (000.4649...): query: 000.4649... IN TXT +E(0)K (10.20.4.2)
</code></pre>
<p>The fifth field is the address and port of the client. How many questions did each one ask?</p>
<pre><code>awk &#39;{print $5}&#39; /var/log/named/query.log | cut -d&#39;#&#39; -f1 | sort | uniq -c | sort -rn
</code></pre>
<h3 id="s-read-the-digits">Read the digits</h3>
<p>Two hexadecimal digits are one character. <code>xxd -r -p</code> turns them back:</p>
<pre><code>$ echo 48656c6c6f | xxd -r -p
Hello
</code></pre>
<h2 id="s-block-a-domain">Block a domain</h2>
<p>Your resolver is a good place to stop such a domain, because everybody has to come past it. The simplest way: you create a zone with this name yourself, and leave it empty. Your server then believes that it is responsible, and answers NXDOMAIN for everything below.</p>
<pre><code>zone &quot;cloud-sync.example&quot; {
    type primary;
    file &quot;/etc/bind/db.blocked&quot;;
};
</code></pre>
<p>For thousands of domains there are lists that BIND reads as <strong>response policy zones</strong> (RPZ). Many providers offer such protection as a service.</p>
<h2 id="s-only-one-way-out">Only one way out</h2>
<p>All of this is worth nothing if a computer may ask any server in the world. So the border should let DNS through only for the company&#39;s resolver, UDP <strong>and</strong> TCP port 53, and also DNS over TLS on port 853. On a router with access lists:</p>
<pre><code>r1(config)# ip access-list extended DNS-ONLY
r1(config-ext-nacl)# permit udp host 10.20.4.2 any eq 53
r1(config-ext-nacl)# deny udp any any eq 53
r1(config-ext-nacl)# permit ip any any
r1(config-ext-nacl)# exit
r1(config)# interface Gi0/0
r1(config-if)# ip access-group DNS-ONLY in
</code></pre>
<p>The list is read from top to bottom, and the first line that fits counts. At the end stands an invisible &quot;deny everything&quot;, so the last line is needed. This list closes only UDP. To close the rest, add the same two lines with <code>tcp</code> in place of <code>udp</code>, and <code>deny tcp any any eq 853</code> for DNS over TLS. Firewalls are the subject of module 13.</p>
<h2 id="s-dangling-records">Dangling records</h2>
<p>An alias (CNAME) leads to a service of another company: a shop, a ticket system, the page for a party. The party is over, the contract is cancelled, and the place at the provider is free again. But the alias in your zone remains. It dangles.</p>
<p>If somebody else now registers exactly this free name at the provider, <strong>his</strong> page appears under <strong>your</strong> name. This is a <strong>subdomain takeover</strong>. Visitors trust the address, cookies may be readable, and he can even get a certificate, because he controls the page.</p>
<p>How you find them:</p>
<pre><code>$ dig gala.harbourline.lab
;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: NXDOMAIN
gala.harbourline.lab.   3600  IN  CNAME  harbourline-gala.eventpier.example.
</code></pre>
<p>An alias in the answer, and NXDOMAIN as status: the name exists, its target does not. Some providers answer with an address for every name, and only their web page says &quot;there is no such site&quot;. So also look at the page. A records can dangle, too, when a cloud server has been given back and its address now belongs to somebody else.</p>
<p><strong>The order matters.</strong> First remove the record, then cancel the service. And go through your zone once a year.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc5452" target="_blank" rel="noopener noreferrer">RFC 5452, measures for making DNS more resilient against forged answers</a></li>
<li><a href="https://attack.mitre.org/techniques/T1071/004/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1071.004, application layer protocol: DNS</a></li>
<li><a href="https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/02-Configuration_and_Deployment_Management_Testing/10-Test_for_Subdomain_Takeover" target="_blank" rel="noopener noreferrer">OWASP, test for subdomain takeover</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"08-mail-records",title:"SPF, DKIM and DMARC",summary:"Anybody can write your name on a letter. Three records in DNS tell the world which mail is really yours, and what to do with the rest.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["spf","dkim","dmarc","mail","spoofing","phishing","dns"],objectives:["Read the headers of a forged message","Write an SPF record and test it","Publish a DKIM key","Introduce DMARC step by step"],standards:{mitre_attack:["T1566","T1684.001"],nist:["SP 800-177","SP 800-81"],cis:["Control 9"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","ns1","netlab","files","guide"],open:["terminal"],banner:!1,notify:{title:"We did not write that",body:"Mary: the ferry company has got a mail from me with new bank details. I never sent it! They have forwarded it to us, it is in ~/mail. Please make sure that nobody can do this again.",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/mail/bank-details.eml",content:`Return-Path: <mary@harbourline.lab>
Received: from host66.sunrise-host.example (host66.sunrise-host.example [198.51.100.66])
	by mx.ferryline.example with ESMTP id 7c31f0a2
	for <office@ferryline.example>; Mon, 16 Nov 2026 08:12:44 +0000
Authentication-Results: mx.ferryline.example;
	spf=none smtp.mailfrom=harbourline.lab;
	dkim=none;
	dmarc=none header.from=harbourline.lab
From: Mary Oakley <mary@harbourline.lab>
To: office@ferryline.example
Subject: New bank details
Date: Mon, 16 Nov 2026 08:12:40 +0000

Dear colleagues,

our bank account has changed. Please pay all open invoices to the new account from today.

Mary Oakley
`,age:2},{path:"/home/learner/mail/berth-4.eml",content:`Return-Path: <mary@harbourline.lab>
Received: from mail.harbourline.lab (mail.harbourline.lab [203.0.113.25])
	by mx.ferryline.example with ESMTPS id 5d09ab11
	for <office@ferryline.example>; Fri, 13 Nov 2026 14:02:10 +0000
DKIM-Signature: v=1; a=rsa-sha256; c=relaxed/simple; d=harbourline.lab;
	s=mail2026; t=1794578529; bh=47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=;
	h=Date:From:To:Subject; b=emNy9TLICzlHcujWNhbDhiYVnlvLrxfWf8jLmAlnY02k35UdnhFKF7j8rSZI0Z4jXt3p
From: Mary Oakley <mary@harbourline.lab>
To: office@ferryline.example
Subject: Berth 4 on Tuesday
Date: Fri, 13 Nov 2026 14:02:08 +0000

Hello,

berth 4 is free on Tuesday from 06:00.

Mary
`,age:5},{path:"/home/learner/senders.txt",content:`Who sends mail for harbourline.lab? (list by Martin)
====================================================
mail.harbourline.lab, 203.0.113.25      our mail server, it is also the MX
Northpier, backup server                they say: use include:_spf.northpier.example
nobody else

museum.harbourline.lab                  only a web page. Never sends mail

DNS: ns1, zone file /etc/bind/db.harbourline.lab, sudo password shellschool
`,age:1}],net:{me:"pc1",names:{servers:{"ns1.harbourline.lab":{ip:"203.0.113.18"}},zones:{"harbourline.lab":{at:["ns1.harbourline.lab"]}}},title:"Office and public servers",about:"ns1 holds the public zone of harbourline.lab.",lock:!0,devices:{pc1:{type:"pc",at:[80,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[80,260],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The resolver of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}}},sw1:{type:"switch",at:[240,170]},r1:{type:"router",at:[400,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[580,90],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"}},routes:["203.0.113.16/28 via 203.0.113.2"]},sw2:{type:"switch",at:[430,310]},ns1:{type:"server",at:[570,250],ip:"203.0.113.18/28",gw:"203.0.113.17",info:"The name server for harbourline.lab",linux:{world:{admin:!0},files:[{path:"/home/learner/mail2026.txt",content:`mail2026._domainkey	IN	TXT	( "v=DKIM1; h=sha256; k=rsa; "
	  "p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA6ZVT/lgVJ29iDrdkmwktJqKvRjKdPkSfJzrrdozdURUHD36ruejSYZWTBpbxv7baElNodRvviMayIgziCMQw0nVUI5MaWJUgHtLkPoJJiCbKJxENS++yYqzmsA5e4lk6ojwm9czJfEZQ3hDLIusPJ1AS0Zdd1NQi4RA9F3erhFjE"
	  "StV4gDkElii46uUCpX3JBhaY059hm917ml+5hUBR4dAJO7aTWR8W11WCSCCVsQeeDr14/I3Kyr5M7O0PyaYAhSHJV0HlwTrk4nYh6iMhqQG89Bn7B1Yn1Uyt9lBanRgJCMPVFHd6lf0FOks0efyKhIIKUVdREbUtoUTn8J7H/wIDAQAB" )  ; ----- DKIM key mail2026 for harbourline.lab
`,age:40}]},services:{dns:{transfer:"none",zones:{"harbourline.lab":`; The public zone of Harbourline
$TTL 5m
@       IN SOA  ns1 hostmaster (
                2026111801 ; serial
                2h 1h 2w 1m )
@       IN NS   ns1
@       IN MX   10 mail
@       IN A    203.0.113.20
@       IN TXT  "docwriter-site-verification=8f31c7e2"
ns1     IN A    203.0.113.18
mail    IN A    203.0.113.25
www     IN CNAME @
museum  IN A    203.0.113.26
`}}}},mail1:{type:"server",at:[560,390],ip:"203.0.113.25/28",gw:"203.0.113.17",info:"The mail server",services:{smtp:{banner:`220 mail.harbourline.lab ESMTP\r
`}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"r1:eth2 sw2:8","ns1 sw2","mail1 sw2"],events:[{after:"dmarc",files:[{path:"/home/learner/mail/report-ferryline.xml",content:`<?xml version="1.0" encoding="UTF-8"?>
<feedback>
  <report_metadata>
    <org_name>ferryline.example</org_name>
    <report_id>20261125.harbourline.lab</report_id>
    <date_range><begin>1795564800</begin><end>1795651199</end></date_range>
  </report_metadata>
  <policy_published>
    <domain>harbourline.lab</domain><adkim>r</adkim><aspf>r</aspf><p>none</p><pct>100</pct>
  </policy_published>
  <record>
    <row>
      <source_ip>203.0.113.25</source_ip>
      <count>212</count>
      <policy_evaluated><disposition>none</disposition><dkim>pass</dkim><spf>pass</spf></policy_evaluated>
    </row>
    <identifiers><header_from>harbourline.lab</header_from></identifiers>
  </record>
  <record>
    <row>
      <source_ip>198.51.100.56</source_ip>
      <count>9</count>
      <policy_evaluated><disposition>none</disposition><dkim>pass</dkim><spf>pass</spf></policy_evaluated>
    </row>
    <identifiers><header_from>harbourline.lab</header_from></identifiers>
  </record>
  <record>
    <row>
      <source_ip>198.51.100.66</source_ip>
      <count>41</count>
      <policy_evaluated><disposition>none</disposition><dkim>fail</dkim><spf>fail</spf></policy_evaluated>
    </row>
    <identifiers><header_from>harbourline.lab</header_from></identifiers>
  </record>
</feedback>
`}]}]}},checks:[{id:"source",title:"Read `~/mail/bank-details.eml`. From which IP address did this message really come?",type:"answer_submitted",prompt:"IP address",accept:["198.51.100.66"],see:{t:"Read the headers",id:"s-read-the-headers"},near:[{k:"ans",v:"203.0.113.25",html:"That is our own mail server. It has nothing to do with this message."},{k:"ans",v:"mary@harbourline.lab",html:"That is what the sender claims. Which address has the server noted?"}],hints:["<code>cat ~/mail/bank-details.eml</code>","The address stands in square brackets in the line <code>Received: from</code>.","<strong>198.51.100.66</strong>, a rented server somewhere"],learnHtml:"The text says Mary, and the line From: says Mary. Both were written by the sender, so they prove nothing. The line <code>Received:</code> was written by the server of the ferry company. It has noted who really called.",answer:{v:"198.51.100.66"},titleHtml:"Read <code>~/mail/bank-details.eml</code>. From which IP address did this message really come?"},{id:"none",title:"What did the ferry company's server find out about SPF? The line `Authentication-Results` tells you",type:"answer_submitted",prompt:"One word",accept:["none","spf=none"],see:{t:"Read the headers",id:"s-read-the-headers"},near:[{k:"ans",v:"fail",html:"That is what you will reach at the end of this lab. What does the line say?"}],hints:["Look for the line <code>Authentication-Results</code>, and below it <code>spf=</code>.","<code>grep -A3 Authentication ~/mail/bank-details.eml</code>","<strong>none</strong>. There was nothing to check."],learnHtml:"The receiver tried to check the message. It asked DNS: who may send for harbourline.lab? There was no answer, because nobody at Harbourline ever wrote it down. So the message was let in.",answer:{v:"none"},titleHtml:"What did the ferry company&#39;s server find out about SPF? The line <code>Authentication-Results</code> tells you"},{id:"spf",title:"On `ns1`, publish an SPF record for `harbourline.lab`: the MX and Northpier may send, all others may not",type:"simulated_state",condition:"zoneLike(ns1, harbourline.lab, TXT, /^v=spf1 (?=.*\\b(mx|ip4:203\\.0\\.113\\.25)\\b)(?=.*\\binclude:_spf\\.northpier\\.example\\b).* -all$/)",see:{t:"SPF: who may send",id:"s-spf-who-may-send"},near:[{k:"if",cond:"zoneLike(ns1, harbourline.lab, TXT, /^v=spf1.*~all$/)",html:"<code>~all</code> only says &quot;probably not&quot;. For this task be clear: <code>-all</code>"},{k:"if",cond:"zoneLike(ns1, harbourline.lab, TXT, /^v=spf1.*\\+all$/)",html:"<code>+all</code> allows the whole world. You want <code>-all</code>."},{k:"if",cond:"zoneLike(ns1, harbourline.lab, TXT, /^v=spf1(?!.*include)/)",html:"Northpier is missing. Look into <code>~/senders.txt</code> on pc1."},{k:"cmd",re:"^sudo rndc",fl:"",html:"Is the record in quotes? <code>named-checkzone harbourline.lab /etc/bind/db.harbourline.lab</code> shows mistakes."}],hints:["On ns1: <code>sudo nano /etc/bind/db.harbourline.lab</code>. The parts are <code>v=spf1</code>, <code>mx</code>, <code>include:...</code>, and <code>-all</code> at the end.","<code>@ IN TXT &quot;v=spf1 mx include:_spf.northpier.example -all&quot;</code>","Raise the serial to 2026111802, then <code>sudo rndc reload harbourline.lab</code>."],learnHtml:"Martin has written a list of all senders in <code>~/senders.txt</code>. From this list you make one line of text. It belongs to the domain itself, so the line begins with <code>@</code>. There may be only one SPF record for each name.",answer:{cmds:[`[ns1] echo '@ IN TXT "v=spf1 mx include:_spf.northpier.example -all"' | sudo tee -a /etc/bind/db.harbourline.lab`,"[ns1] sudo sed -i 's/2026111801/2026111802/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"On <code>ns1</code>, publish an SPF record for <code>harbourline.lab</code>: the MX and Northpier may send, all others may not"},{id:"pass",title:"Test it for your own mail server: `spfquery --mfrom mary@harbourline.lab --ip 203.0.113.25`",type:"simulated_state",condition:"spf-pass == harbourline.lab 203.0.113.25",see:{t:"SPF: who may send",id:"s-spf-who-may-send"},near:[{k:"if",cond:"spf-none",html:"The answer is none, so your resolver still knows no SPF record. Is the zone loaded? An old answer in the cache is gone after a few minutes: <code>sleep 300</code>"}],hints:["You need the sender and the address of the server.","<code>spfquery --mfrom mary@harbourline.lab --ip 203.0.113.25</code>"],learnHtml:"Now play the receiver. <code>spfquery</code> does the same as a mail server: it asks DNS, goes through the record from left to right, and tells you which part has decided.",answer:{cmds:["spfquery --mfrom mary@harbourline.lab --ip 203.0.113.25"]},titleHtml:"Test it for your own mail server: <code>spfquery --mfrom mary@harbourline.lab --ip 203.0.113.25</code>"},{id:"fail",title:"And for the address of the forger? Which result do you get?",type:"answer_submitted",prompt:"One word",accept:["fail"],see:{t:"SPF: who may send",id:"s-spf-who-may-send"},near:[{k:"ans",v:"softfail",html:"Then there is <code>~all</code> in your record. Change it to <code>-all</code>."},{k:"ans",v:"pass",html:"Then your record allows too much. Look at it again."}],hints:["Only the address behind <code>--ip</code> changes.","<code>spfquery --mfrom mary@harbourline.lab --ip 198.51.100.66</code>, first line","<strong>fail</strong>, because of <code>-all</code>"],learnHtml:"The same question for the server that sent the false message. If this works, a strict receiver will not even take such a mail.",answer:{v:"fail"},titleHtml:"And for the address of the forger? Which result do you get?"},{id:"selector",title:"Now signatures. `~/mail/berth-4.eml` is a real message and is signed. Which selector (`s=`) stands in `DKIM-Signature`?",type:"answer_submitted",prompt:"One word",accept:["mail2026","s=mail2026"],see:{t:"DKIM: a signature",id:"s-dkim-a-signature"},near:[{k:"ans",v:"harbourline.lab",html:"That is <code>d=</code>, the domain. The selector is <code>s=</code>."},{k:"ans",v:"rsa-sha256",html:"That is <code>a=</code>, the method. The selector is <code>s=</code>."}],hints:["<code>cat ~/mail/berth-4.eml</code>, and look for <code>DKIM-Signature</code>.","The part begins with <code>s=</code>.","<strong>mail2026</strong>"],learnHtml:"SPF breaks when somebody forwards a mail. A signature does not. The mail server of Harbourline already signs every message. For the check, the receiver needs to know which key was used. That is the selector.",answer:{v:"mail2026"},titleHtml:"Now signatures. <code>~/mail/berth-4.eml</code> is a real message and is signed. Which selector (<code>s=</code>) stands in <code>DKIM-Signature</code>?"},{id:"missing",title:"Receivers look for the key at `mail2026._domainkey.harbourline.lab`. Which status does dig show for this name?",type:"answer_submitted",prompt:"One word",accept:["nxdomain"],see:{t:"DKIM: a signature",id:"s-dkim-a-signature"},near:[{k:"ans",v:"noerror",html:"Did you type the underscore in <code>_domainkey</code>?"}],hints:["The type is <code>txt</code>.","<code>dig mail2026._domainkey.harbourline.lab txt</code>","<strong>NXDOMAIN</strong>. The signature is there, the key is not."],learnHtml:"The receiver builds a name out of selector and domain, and asks for a TXT record. Do the same. For months, the server has been signing, and nobody could check it.",answer:{v:"nxdomain"},titleHtml:"Receivers look for the key at <code>mail2026._domainkey.harbourline.lab</code>. Which status does dig show for this name?"},{id:"dkim",title:"On `ns1`, the finished record is in `~/mail2026.txt`. Put it into the zone, and test it with `opendkim-testkey`",type:"simulated_state",condition:"zoneLike(ns1, mail2026._domainkey.harbourline.lab, TXT, /^v=DKIM1;.*p=MII/) && dkim-ok == mail2026._domainkey.harbourline.lab",see:{t:"DKIM: a signature",id:"s-dkim-a-signature"},near:[{k:"if",cond:"zoneLike(ns1, mail2026._domainkey.harbourline.lab, TXT, /MII/) && !dkim-ok",html:"The key is in the zone. Test it from pc1. If it says &quot;not found&quot;, your resolver still remembers the old no: <code>sleep 60</code>"},{k:"if",cond:"tried(/sudo cat .*>>/)",html:"The <code>&gt;&gt;</code> is done by your own shell, without root. Use <code>| sudo tee -a FILE</code>."}],hints:["On ns1: <code>cat ~/mail2026.txt | sudo tee -a /etc/bind/db.harbourline.lab</code>","Serial 2026111803, <code>sudo rndc reload harbourline.lab</code>","On pc1: <code>opendkim-testkey -d harbourline.lab -s mail2026 -vvv</code>"],learnHtml:"The record is finished. The program that made the key has written it into a file, on ns1 in your home folder. It is too long for one text, so it stands in pieces. Do not type it, append the file to the zone.",answer:{cmds:["[ns1] cat ~/mail2026.txt | sudo tee -a /etc/bind/db.harbourline.lab","[ns1] sudo sed -i 's/2026111802/2026111803/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab","sleep 60","opendkim-testkey -d harbourline.lab -s mail2026 -vvv"]},titleHtml:"On <code>ns1</code>, the finished record is in <code>~/mail2026.txt</code>. Put it into the zone, and test it with <code>opendkim-testkey</code>"},{id:"dmarc",title:"Publish a DMARC record that only watches at first: policy `none`, reports to `dmarc@harbourline.lab`",type:"simulated_state",condition:"zoneLike(ns1, _dmarc.harbourline.lab, TXT, /^v=DMARC1; ?p=none; ?.*rua=mailto:dmarc@harbourline\\.lab/)",see:{t:"DMARC: both, and what then?",id:"s-dmarc-both-and-what-then"},near:[{k:"if",cond:"zoneLike(ns1, _dmarc.harbourline.lab, TXT, /p=(reject|quarantine)/)",html:"Too fast. First watch with <code>p=none</code>."},{k:"if",cond:"zoneLike(ns1, _dmarc.harbourline.lab, TXT, /p=none/) && !zoneLike(ns1, _dmarc.harbourline.lab, TXT, /rua=mailto:/)",html:"Without <code>rua=mailto:dmarc@harbourline.lab</code> nobody sends you a report."},{k:"if",cond:"zoneLike(ns1, _dmarc.harbourline.lab, TXT, /^v=DMARC1$/)",html:"The rest is missing. A semicolon outside of quotes begins a comment in a zone file. Put the whole text into quotes."}],hints:["The name is <code>_dmarc</code>, the type TXT.","<code>_dmarc IN TXT &quot;v=DMARC1; p=none; rua=mailto:dmarc@harbourline.lab&quot;</code>","Serial and reload, as always."],learnHtml:"Now the third record connects both, and looks at the From: that people see. Begin gently: do nothing, only report. So you find out whether you have forgotten a sender.",answer:{cmds:[`[ns1] echo '_dmarc IN TXT "v=DMARC1; p=none; rua=mailto:dmarc@harbourline.lab"' | sudo tee -a /etc/bind/db.harbourline.lab`,"[ns1] sudo sed -i 's/2026111803/2026111804/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"Publish a DMARC record that only watches at first: policy <code>none</code>, reports to <code>dmarc@harbourline.lab</code>"},{id:"report",title:"A week later, the first report is there: `~/mail/report-ferryline.xml`. How many messages failed both checks?",type:"answer_submitted",prompt:"Number",accept:["41"],see:{t:"A report",id:"s-a-report"},near:[{k:"ans",v:"212",html:"That is your own mail server, and it has passed."},{k:"ans",v:"9",html:"That is Northpier, and it has passed."}],hints:["<code>cat ~/mail/report-ferryline.xml</code>","Look for <code>&lt;dkim&gt;fail&lt;/dkim&gt;&lt;spf&gt;fail&lt;/spf&gt;</code>, and for the <code>&lt;count&gt;</code> above it.","<strong>41</strong> messages, all from 198.51.100.66"],learnHtml:"The ferry company has sent its first summary. Each record is one server that has used your name. Two you know from Martin&#39;s list. The third one has failed twice.",answer:{v:"41"},titleHtml:"A week later, the first report is there: <code>~/mail/report-ferryline.xml</code>. How many messages failed both checks?"},{id:"reject",title:"All real senders pass. Now be strict: change the policy to `reject`",type:"simulated_state",condition:"zoneLike(ns1, _dmarc.harbourline.lab, TXT, /^v=DMARC1; ?p=reject/)",see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"if",cond:"zoneLike(ns1, _dmarc.harbourline.lab, TXT, /p=quarantine/)",html:"Quarantine means the spam folder. All real senders pass, so you can go on to <code>reject</code>."}],hints:["Change the line <code>_dmarc</code> in the zone file.","<code>p=reject</code> in place of <code>p=none</code>. Then serial and reload."],learnHtml:"Nobody is missing, and the forger is alone. So now the clear word: do not accept such messages at all.",answer:{cmds:["[ns1] sudo sed -i -e 's/p=none/p=reject/' -e 's/2026111804/2026111805/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"All real senders pass. Now be strict: change the policy to <code>reject</code>"},{id:"museum",title:"`museum.harbourline.lab` never sends mail. Say so with an SPF record that allows nobody",type:"simulated_state",condition:"zoneLike(ns1, museum.harbourline.lab, TXT, /^v=spf1 -all$/) && zonehas(ns1, museum.harbourline.lab, A)",see:{t:"Domains that send no mail",id:"s-domains-that-send-no-mail"},near:[],hints:["The record belongs to the name <code>museum</code>.","An SPF record without any allowed sender has only two parts.","<code>museum IN TXT &quot;v=spf1 -all&quot;</code>"],learnHtml:"When the main door is locked, forgers try the side doors. The museum has a web page and no mail. Say it in one line, and nobody can misuse the name.",answer:{cmds:[`[ns1] echo 'museum IN TXT "v=spf1 -all"' | sudo tee -a /etc/bind/db.harbourline.lab`,"[ns1] sudo sed -i 's/2026111805/2026111806/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"<code>museum.harbourline.lab</code> never sends mail. Say so with an SPF record that allows nobody"},{id:"partner",title:"What does the ferry company want to happen with mail that is forged in its name? Look at its policy",type:"answer_submitted",prompt:"One word",accept:["quarantine","p=quarantine"],see:{t:"DMARC: both, and what then?",id:"s-dmarc-both-and-what-then"},near:[{k:"ans",v:"reject",html:"That is your own policy now. What does the ferry company have?"}],hints:["Ask for <code>_dmarc.ferryline.example</code>, type txt.","Or <code>opendmarc-check ferryline.example</code>, which explains each part.","<strong>quarantine</strong>: into the spam folder"],learnHtml:"These records are public, for every domain. So you can see how well your partners protect themselves, and attackers can see it, too. A domain without DMARC is a comfortable name for a forger.",answer:{v:"quarantine"},titleHtml:"What does the ferry company want to happen with mail that is forged in its name? Look at its policy"}],flags:[],quiz:[{id:"q1",prompt:"Which question does SPF answer?",options:["Is the person who wrote the message really Mary?","Is the mail encrypted?","Has the text been changed on the way?","May this server send mail for this domain?"],correct:3,explanation:"SPF is a list of servers. It knows nothing about the contents or about persons.",promptHtml:"Which question does SPF answer?",optionsHtml:["Is the person who wrote the message really Mary?","Is the mail encrypted?","Has the text been changed on the way?","May this server send mail for this domain?"],explHtml:"SPF is a list of servers. It knows nothing about the contents or about persons."},{id:"q2",prompt:"Why is SPF alone not enough?",options:["It needs a certificate that is renewed each year","It costs money","It does not check the sender that people see","It works only for ten messages a day"],correct:2,explanation:"SPF looks at the sender on the envelope. The line From: that people read can say something else. Only DMARC demands that both fit together.",promptHtml:"Why is SPF alone not enough?",optionsHtml:["It needs a certificate that is renewed each year","It costs money","It does not check the sender that people see","It works only for ten messages a day"],explHtml:"SPF looks at the sender on the envelope. The line From: that people read can say something else. Only DMARC demands that both fit together."},{id:"q3",prompt:"What stands in the DKIM record in DNS?",options:["The private key of the mail server","A copy of every message that has been signed","The password for the mailbox","The public key"],correct:3,explanation:"The mail server signs with its private key and keeps it secret. Everybody can check the signature with the public one.",promptHtml:"What stands in the DKIM record in DNS?",optionsHtml:["The private key of the mail server","A copy of every message that has been signed","The password for the mailbox","The public key"],explHtml:"The mail server signs with its private key and keeps it secret. Everybody can check the signature with the public one."},{id:"q4",prompt:"Why do you begin DMARC with `p=none`?",options:["To save questions to the name server","To find forgotten senders before you block them","Because reject is not allowed in the first year","Because none is the strictest setting"],correct:1,explanation:"Perhaps a shop system or a newsletter service also sends in your name. The reports show them. Then you add them, and only after that do you become strict.",promptHtml:"Why do you begin DMARC with <code>p=none</code>?",optionsHtml:["To save questions to the name server","To find forgotten senders before you block them","Because reject is not allowed in the first year","Because none is the strictest setting"],explHtml:"Perhaps a shop system or a newsletter service also sends in your name. The reports show them. Then you add them, and only after that do you become strict."},{id:"q5",prompt:"A domain has two TXT records that begin with `v=spf1`. What is the result?",options:["The stricter one counts","Both are added together","An error","The first one counts, the other is ignored"],correct:2,explanation:"The standard allows exactly one. With two, the check ends with permerror. Put everything into one record.",promptHtml:"A domain has two TXT records that begin with <code>v=spf1</code>. What is the result?",optionsHtml:["The stricter one counts","Both are added together","An error","The first one counts, the other is ignored"],explHtml:"The standard allows exactly one. With two, the check ends with permerror. Put everything into one record."}],groups:[{title:"A forged message",checks:["source","none"]},{title:"Who may send",checks:["spf","pass","fail"]},{title:"A signature",checks:["selector","missing","dkim"]},{title:"What should happen then?",checks:["dmarc","report","reject","museum","partner"]}],walk:`<ol>
<li><code>cat ~/mail/bank-details.eml</code>: 198.51.100.66</li>
<li>spf=none</li>
<li>On ns1, in <code>/etc/bind/db.harbourline.lab</code>: <code>@ IN TXT &quot;v=spf1 mx include:_spf.northpier.example -all&quot;</code>, raise the serial, <code>sudo rndc reload</code></li>
<li><code>spfquery --mfrom mary@harbourline.lab --ip 203.0.113.25</code>: pass</li>
<li>The same with 198.51.100.66: fail</li>
<li><code>grep -A2 DKIM ~/mail/berth-4.eml</code>: s=mail2026</li>
<li><code>dig mail2026._domainkey.harbourline.lab txt</code>: NXDOMAIN</li>
<li>On ns1: <code>cat ~/mail2026.txt | sudo tee -a /etc/bind/db.harbourline.lab</code>, serial, reload. On pc1: <code>opendkim-testkey -d harbourline.lab -s mail2026 -vvv</code></li>
<li><code>_dmarc IN TXT &quot;v=DMARC1; p=none; rua=mailto:dmarc@harbourline.lab&quot;</code></li>
<li><code>cat ~/mail/report-ferryline.xml</code>: 41 messages from 198.51.100.66</li>
<li><code>p=reject</code></li>
<li><code>museum IN TXT &quot;v=spf1 -all&quot;</code></li>
<li><code>opendmarc-check ferryline.example</code>: quarantine</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why it is so easy to forge a sender</li>
<li>What SPF, DKIM and DMARC each check</li>
<li>How to write and test the three records</li>
<li>How to become strict without losing your own mail</li>
</ul>
<h2 id="s-a-letter-with-a-false-sender">A letter with a false sender</h2>
<p>When mail was invented, nobody thought of fraud. The program that delivers a message <strong>says itself</strong> who the sender is, and nobody checks. It is like a letter: anybody can write any name on the envelope, and another one on the paper inside.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sender</th>
<th>Where</th>
<th>Who sees it</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Envelope</strong> (MAIL FROM, later <code>Return-Path</code>)</td>
<td>Between the mail servers</td>
<td>Almost nobody</td>
</tr>
<tr>
<td><strong>Header From</strong> (<code>From:</code>)</td>
<td>In the message</td>
<td>Everybody. This is the name in your mail program</td>
</tr>
</tbody></table></div>
<p>This is used every day: &quot;Our bank account has changed&quot;, with the name of the boss. The best protection is a call back on a known number. The second best stands in DNS.</p>
<h3 id="s-read-the-headers">Read the headers</h3>
<p>Every server on the way writes a line on top. The most honest line is the topmost <code>Received:</code>, because your own (or the receiver&#39;s) server has written it. In square brackets stands the address that really called:</p>
<pre><code>Received: from host66.sunrise-host.example (host66.sunrise-host.example [198.51.100.66])
    by mx.ferryline.example with ESMTP id 7c31f0a2
Authentication-Results: mx.ferryline.example;
    spf=none smtp.mailfrom=harbourline.lab;
    dkim=none;
    dmarc=none header.from=harbourline.lab
From: Mary Oakley &lt;mary@harbourline.lab&gt;
</code></pre>
<p><code>Authentication-Results</code> is the summary of the receiver. <code>none</code> means: the owner of the domain has not said anything, so there was nothing to check.</p>
<h2 id="s-spf-who-may-send">SPF: who may send</h2>
<p><strong>SPF</strong> (Sender Policy Framework) is a TXT record at the domain. It lists the servers that may send in its name. The receiver compares the list with the address that calls.</p>
<pre><code>@   IN TXT  &quot;v=spf1 mx include:_spf.northpier.example -all&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>v=spf1</code></td>
<td>This is an SPF record. Exactly one is allowed for each name</td>
</tr>
<tr>
<td><code>mx</code></td>
<td>The mail servers from the MX records</td>
</tr>
<tr>
<td><code>a</code></td>
<td>The address of the domain</td>
</tr>
<tr>
<td><code>ip4:203.0.113.25</code>, <code>ip6:...</code></td>
<td>This address or network</td>
</tr>
<tr>
<td><code>include:DOMAIN</code></td>
<td>Everybody that the other record allows. For providers</td>
</tr>
<tr>
<td><code>-all</code></td>
<td>All others: <strong>fail</strong></td>
</tr>
<tr>
<td><code>~all</code></td>
<td>All others: <strong>softfail</strong>, so &quot;probably not&quot;. For the time of testing</td>
</tr>
</tbody></table></div>
<p>It is read from left to right. The first part that fits decides. <code>+all</code> would allow the whole world, and is always a mistake. At most <strong>ten</strong> parts may lead to more DNS questions (<code>mx</code>, <code>a</code>, <code>include</code>...), otherwise the result is <code>permerror</code>.</p>
<p>Check it before others do:</p>
<pre><code>$ spfquery --mfrom mary@harbourline.lab --ip 203.0.113.25
pass
harbourline.lab: 203.0.113.25 is authorized to use &#39;mary@harbourline.lab&#39; in &#39;mfrom&#39; identity (mechanism &#39;mx&#39; matched)
...
</code></pre>
<p>On Debian and Ubuntu, this program comes with the package <code>spf-tools-perl</code>. The package <code>spfquery</code> holds another program with other options (<code>--sender</code> in place of <code>--mfrom</code>).</p>
<p><strong>What SPF does not do:</strong> it looks only at the envelope. And when somebody forwards a message, it comes from a server that is not on the list.</p>
<h2 id="s-dkim-a-signature">DKIM: a signature</h2>
<p><strong>DKIM</strong> (DomainKeys Identified Mail) signs each message. The mail server has a private key. It calculates a signature over important headers and the text, and writes it into the message. The <strong>public</strong> key is in DNS.</p>
<pre><code>DKIM-Signature: v=1; a=rsa-sha256; d=harbourline.lab; s=mail2026;
    h=Date:From:To:Subject; bh=...; b=...
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>d=</code></td>
<td>The domain that signs</td>
</tr>
<tr>
<td><code>s=</code></td>
<td>The <strong>selector</strong>: which of the keys of this domain</td>
</tr>
<tr>
<td><code>h=</code></td>
<td>The headers that are protected</td>
</tr>
<tr>
<td><code>bh=</code>, <code>b=</code></td>
<td>Checksum of the text, and the signature</td>
</tr>
</tbody></table></div>
<p>From <code>s</code> and <code>d</code>, the receiver builds a name: <code>SELECTOR._domainkey.DOMAIN</code>, here <code>mail2026._domainkey.harbourline.lab</code>. There he finds the key:</p>
<pre><code>mail2026._domainkey  IN  TXT  ( &quot;v=DKIM1; h=sha256; k=rsa; &quot;
      &quot;p=MIIBIjANBgkqh...&quot; )
</code></pre>
<p>A text in DNS may have at most 255 characters, a key has more. So it is cut into pieces in quotes, and the brackets keep the lines together. The program <code>opendkim-genkey</code> writes this file for you.</p>
<p>If the signature fits, two things are certain: the owner of <code>d=</code> has sent the message, and nobody has changed it. It also survives forwarding. With the selector, you can use several keys at once, and replace the old one once a year.</p>
<pre><code>$ opendkim-testkey -d harbourline.lab -s mail2026 -vvv
opendkim-testkey: key OK
</code></pre>
<p><code>key not secure</code> in the output only means that the zone is not signed with DNSSEC.</p>
<h2 id="s-dmarc-both-and-what-then">DMARC: both, and what then?</h2>
<p><strong>DMARC</strong> closes the gap. It demands that SPF or DKIM passes <strong>and</strong> that the domain fits the <code>From:</code> that people see. This is called <strong>alignment</strong>. And it tells the receiver what to do with the rest.</p>
<pre><code>_dmarc  IN TXT  &quot;v=DMARC1; p=none; rua=mailto:dmarc@harbourline.lab&quot;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>p=none</code></td>
<td>Do nothing, only report</td>
</tr>
<tr>
<td><code>p=quarantine</code></td>
<td>Into the spam folder</td>
</tr>
<tr>
<td><code>p=reject</code></td>
<td>Do not accept it at all</td>
</tr>
<tr>
<td><code>rua=mailto:...</code></td>
<td>Where the daily summaries go</td>
</tr>
<tr>
<td><code>sp=</code></td>
<td>Another policy for subdomains. Without it, <code>p</code> counts for them as well</td>
</tr>
<tr>
<td><code>pct=</code></td>
<td>Only for this percentage of the messages</td>
</tr>
</tbody></table></div>
<h3 id="s-step-by-step">Step by step</h3>
<p>Whoever begins with <code>reject</code> often throws away his own mail: the shop system, the newsletter, the invoices from the cloud. So:</p>
<ol>
<li>SPF and DKIM for all senders that you know</li>
<li>DMARC with <code>p=none</code>, and read the reports for some weeks</li>
<li>Add forgotten senders</li>
<li><code>p=quarantine</code>, then <code>p=reject</code></li>
</ol>
<h3 id="s-a-report">A report</h3>
<p>The summaries are XML files. For each address that has sent in your name there is a <code>&lt;record&gt;</code>:</p>
<pre><code>&lt;source_ip&gt;198.51.100.66&lt;/source_ip&gt;
&lt;count&gt;41&lt;/count&gt;
&lt;policy_evaluated&gt;&lt;disposition&gt;none&lt;/disposition&gt;&lt;dkim&gt;fail&lt;/dkim&gt;&lt;spf&gt;fail&lt;/spf&gt;&lt;/policy_evaluated&gt;
</code></pre>
<p>Known addresses with <code>pass</code> are fine. Unknown addresses with twice <code>fail</code> are forgers, or a sender that somebody has forgotten.</p>
<h2 id="s-domains-that-send-no-mail">Domains that send no mail</h2>
<p>Forgers like names that nobody looks after. So protect them, too:</p>
<pre><code>museum  IN TXT  &quot;v=spf1 -all&quot;
</code></pre>
<p>Nobody may send. For a whole domain, add <code>MX 0 .</code>, which means: no mail here at all.</p>
<h2 id="s-what-remains">What remains</h2>
<p>None of this stops a mail from <code>harbour1ine.example</code>, a domain that only <strong>looks</strong> like yours and has perfect records of its own. And it does not say that the contents are true. The records prove the domain, not the honesty of the sender. Since 2024, large mail providers demand SPF, DKIM and DMARC from everybody who sends many messages.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc7208" target="_blank" rel="noopener noreferrer">RFC 7208, SPF</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6376" target="_blank" rel="noopener noreferrer">RFC 6376, DKIM</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7489" target="_blank" rel="noopener noreferrer">RFC 7489, DMARC</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/177/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-177, Trustworthy Email</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"09-dnssec-and-privacy",title:"Signed and private DNS",summary:"DNSSEC proves that an answer is genuine. DNS over TLS hides what you ask. Check a chain of signatures from the root down, repair the settings of a resolver, and see what a listener can still read.",track:"core",difficulty:"advanced",estimated_minutes:55,tags:["dnssec","ds","rrsig","dnskey","dns over tls","dns over https","privacy"],objectives:["Explain what DNSSEC proves and what it does not","Follow the chain from the root to a domain","Switch on validation and read its errors","Compare plain DNS with DNS over TLS and HTTPS"],standards:{mitre_attack:["T1557","T1040"],nist:["SP 800-81"],cis:["Control 4","Control 9"],cwe:["CWE-345"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","dns1","packets","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Can we trust the answers?",body:"Mary: our bank has signed its names, and asks whether our name server checks that. Does it? And Paige wants to know who can see which pages she looks for.",icon:"report"},files:[{path:"/etc/resolv.conf",content:`nameserver 10.20.4.2
search harbourline.lab
`,owner:"root"},{path:"/home/learner/questions.txt",content:`1  www.lanternbank.example    our bank. Signed, they say
2  www.brokenbuoy.example     a supplier. Some people cannot reach the page
3  ferryline.example          signed or not?

Recordings from yesterday, made at the outside of our router:
   /srv/captures/plain.pcap
   /srv/captures/private.pcap

Resolver with encryption: 203.0.113.130 (dns.quietdns.example)
sudo password on dns1: shellschool
`,age:0}],net:{me:"pc1",names:{signed:!0,zones:{"lanternbank.example":{sign:!0,text:`$TTL 300
@ IN SOA ns1.northpier.example. hostmaster.lanternbank.example. 2026110201 2h 1h 2w 5m
@ IN NS ns1.northpier.example.
@ IN NS ns2.northpier.example.
@ IN A 198.51.100.80
www IN A 198.51.100.80
`},"brokenbuoy.example":{sign:!0,ds:"bad",text:`$TTL 300
@ IN SOA ns1.northpier.example. hostmaster.brokenbuoy.example. 2026111601 2h 1h 2w 5m
@ IN NS ns1.northpier.example.
@ IN NS ns2.northpier.example.
www IN A 198.51.100.81
`},"quietdns.example":`$TTL 300
@ IN SOA ns1.northpier.example. h.quietdns.example. 1 2h 1h 2w 5m
@ IN NS ns1.northpier.example.
dns IN A 203.0.113.130
`}},title:"The office, and a resolver with encryption",about:"quiet1 stands somewhere on the internet. It answers normal questions, and also encrypted ones.",lock:!0,devices:{pc1:{type:"pc",at:[80,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer"},dns1:{type:"server",at:[80,260],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The resolver of the office",linux:{world:{admin:!0}},services:{dns:{resolver:!0,allow:["10.20.4.0/24"]}}},sw1:{type:"switch",at:[240,170]},r1:{type:"router",at:[390,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth1",info:"The router"},isp:{type:"internet",at:[560,170],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"}}},quiet1:{type:"server",at:[560,320],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"dns.quietdns.example, a resolver with encryption",services:{ssh:!1,dns:{resolver:!0,validate:!0},dot:{name:"dns.quietdns.example"},doh:{name:"dns.quietdns.example"}}}},cables:["pc1 sw1","dns1 sw1","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"isp:eth1 quiet1"],captures:[{path:"/srv/captures/plain.pcap",on:"r1:eth1",at:"2026-11-17T10:20:00Z",run:["[pc1] dig @203.0.113.130 www.lanternbank.example"],filter:"udp"},{path:"/srv/captures/private.pcap",on:"r1:eth1",at:"2026-11-17T10:24:00Z",run:["[pc1] dig +tls @203.0.113.130 www.lanternbank.example"],filter:"tcp"}]}},checks:[{id:"rrsig",title:"Ask for `www.lanternbank.example` with the option `+dnssec`. Which type of record comes along with the address?",type:"answer_submitted",prompt:"Type of record",accept:["rrsig"],see:{t:"DNSSEC: signed records",id:"s-dnssec-signed-records"},near:[{k:"ans",v:"a",html:"That is the address. What stands in the line below it?"},{k:"ans",v:"dnssec",html:"That is the name of the whole technology. The type of the record stands in the fourth column."}],hints:["<code>dig +dnssec www.lanternbank.example</code>","In the answer section are two lines now. Look at the fourth column of the second one.","<strong>RRSIG</strong>, the signature for the A record"],learnHtml:"The bank says that its names are signed. A normal question does not show it, because most programs do not want to see signatures. With one more option, dig asks for them.",answer:{v:"rrsig"},titleHtml:"Ask for <code>www.lanternbank.example</code> with the option <code>+dnssec</code>. Which type of record comes along with the address?"},{id:"until",title:"A signature has an end date. Until which day is this one valid? (The first of the two long numbers)",type:"answer_submitted",prompt:"Date, for example 20261231",accept:["20261129","20261129000000","2026-11-29","29 November 2026","November 29 2026","29.11.2026"],see:{t:"DNSSEC: signed records",id:"s-dnssec-signed-records"},near:[{k:"ans",v:"20261115",html:"That is the beginning. The end stands before it."}],hints:["In the RRSIG line are two long numbers: year, month, day, and the time.","The first one is the end, the second one the beginning.","2026 11 29: valid until <strong>20261129</strong>, 29 November 2026"],learnHtml:"Signatures are valid only for a few weeks. So a stolen or old signature cannot be used for ever. Whoever runs a signed zone has to renew them in time. Forget it, and the whole domain disappears.",answer:{v:"20261129"},titleHtml:"A signature has an end date. Until which day is this one valid? (The first of the two long numbers)"},{id:"ds",title:"The zone above vouches for the key. Ask for the `ds` record of `lanternbank.example`. Which key number (the first value) does it name?",type:"answer_submitted",prompt:"Number",accept:["47430"],see:{t:"The chain of trust",id:"s-the-chain-of-trust"},near:[{k:"ans",v:"13",html:"That is the method. The key number is the first value."},{k:"cmd",re:"^dig (?!.*lanternbank\\.example ds|.*ds lanternbank).*www\\.lanternbank\\.example.*\\bds\\b",fl:"",html:"The DS record belongs to the domain: <code>lanternbank.example</code>, without www."}],hints:["The type is <code>ds</code>, and the name is the domain without www.","<code>dig lanternbank.example ds +short</code>","<strong>47430</strong>"],learnHtml:"A signature proves nothing if you do not know whose key it is. The zone <code>example</code> vouches for the key of the bank, with a DS record. The first value is the number of the key.",answer:{v:"47430"},titleHtml:"The zone above vouches for the key. Ask for the <code>ds</code> record of <code>lanternbank.example</code>. Which key number (the first value) does it name?"},{id:"key",title:"Compare it with the key in the zone itself: ask for `dnskey` with `+multiline`. What is the key with this number called, KSK or ZSK?",type:"answer_submitted",prompt:"Three letters",accept:["ksk"],see:{t:"Two keys",id:"s-two-keys"},near:[{k:"ans",v:"zsk",html:"That key has another number. Look for key id 47430."}],hints:["<code>dig lanternbank.example dnskey +multiline</code>","Behind each key stand its kind and its <code>key id</code>.","Key 47430 is the <strong>KSK</strong>, the key signing key. It signs the other key, and that one signs the records."],learnHtml:"Now the other end of the link: the key in the zone of the bank. There are two of them. The one with the same number is the one that the parent vouches for.",answer:{v:"ksk"},titleHtml:"Compare it with the key in the zone itself: ask for <code>dnskey</code> with <code>+multiline</code>. What is the key with this number called, KSK or ZSK?"},{id:"unsigned",title:"Is `ferryline.example` signed? How many DS records does it have in the zone above?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero"],see:{t:"The chain of trust",id:"s-the-chain-of-trust"},near:[],hints:["The same question for <code>ferryline.example</code>.","<code>dig ferryline.example ds +short</code> prints nothing.","<strong>0</strong>. This domain is not signed."],learnHtml:"Not every domain is signed, and that is no fault. How do you tell? If the zone above has no DS record, there is no chain, and nothing to check.",answer:{v:"0"},titleHtml:"Is <code>ferryline.example</code> signed? How many DS records does it have in the zone above?"},{id:"trusting",title:"Something is wrong with the signatures of `www.brokenbuoy.example`. Does our server notice? Ask it. Which status comes?",type:"answer_submitted",prompt:"One word",accept:["noerror"],see:{t:"The resolver checks",id:"s-the-resolver-checks"},near:[{k:"ans",v:"servfail",html:"That is what a server that checks would say. Look at the answer of dns1 again."}],hints:["<code>dig www.brokenbuoy.example</code>","Look at the status.","<strong>NOERROR</strong>, and an address. dns1 passes on whatever it gets."],learnHtml:"A supplier has replaced his key and forgotten the zone above. For everybody who checks, his domain is broken. Do we belong to them? This is a question about your own server.",answer:{v:"noerror"},titleHtml:"Something is wrong with the signatures of <code>www.brokenbuoy.example</code>. Does our server notice? Ask it. Which status comes?"},{id:"validate",title:"It does not check anything. Switch on the check on `dns1`: `dnssec-validation auto` in `/etc/bind/named.conf.options`",type:"simulated_state",condition:"validates(dns1)",see:{t:"The resolver checks",id:"s-the-resolver-checks"},near:[{k:"if",cond:"typed(/named\\.conf\\.options/) && !validates(dns1)",html:"Saved? Then <code>sudo rndc reload</code>. Each line needs a semicolon at the end."}],hints:["On dns1: <code>sudo nano /etc/bind/named.conf.options</code>","<code>dnssec-validation auto;</code> in place of <code>no</code>","Then <code>sudo rndc reload</code> and <code>sudo rndc flush</code>"],learnHtml:"So our server believes everything, also a forged answer for the bank. One line changes that. After the reload, empty the cache as well, because the old answers in it have never been checked.",answer:{cmds:["[dns1] sudo sed -i 's/dnssec-validation no;/dnssec-validation auto;/' /etc/bind/named.conf.options","[dns1] sudo named-checkconf","[dns1] sudo rndc reload","[dns1] sudo rndc flush"]},titleHtml:"It does not check anything. Switch on the check on <code>dns1</code>: <code>dnssec-validation auto</code> in <code>/etc/bind/named.conf.options</code>"},{id:"ad",title:"Ask for the bank again. Which new flag stands in the answer?",type:"answer_submitted",prompt:"Two letters",accept:["ad"],see:{t:"The resolver checks",id:"s-the-resolver-checks"},near:[{k:"ans",v:"aa",html:"aa would mean that the server is responsible itself. Look at the last flag."},{k:"ans",v:"ra",html:"That one was there before."}],hints:["<code>dig www.lanternbank.example</code>, line <code>flags:</code>","The new one stands at the end.","<strong>ad</strong>, authenticated data"],learnHtml:"Ask for the bank once more. dns1 now fetches all keys from the root down, and compares everything. If it is satisfied, it puts a small sign into the answer.",answer:{v:"ad"},titleHtml:"Ask for the bank again. Which new flag stands in the answer?"},{id:"broken",title:"And `www.brokenbuoy.example`? Which status comes now?",type:"answer_submitted",prompt:"One word",accept:["servfail"],see:{t:"The resolver checks",id:"s-the-resolver-checks"},near:[{k:"ans",v:"noerror",html:"The old answer is still in the cache. On dns1: <code>sudo rndc flush</code>, then ask again."}],hints:["<code>dig www.brokenbuoy.example</code>","No address any more, only a status.","<strong>SERVFAIL</strong>"],learnHtml:"The other side of the coin. This domain claims to be signed, but its key does not fit the DS record. That could be a mistake, or an attack. The server cannot know, so it is careful.",answer:{v:"servfail"},titleHtml:"And <code>www.brokenbuoy.example</code>? Which status comes now?"},{id:"why",title:"SERVFAIL can have many reasons. Prove that it is the signature: ask with `+cd` (checking disabled), and with `delv`",type:"simulated_state",condition:"delv-bogus == www.brokenbuoy.example && typed(/^dig\\b.*\\+cd/)",see:{t:"Is it DNSSEC?",id:"s-is-it-dnssec"},near:[{k:"if",cond:"delv-bogus == www.brokenbuoy.example && !typed(/\\+cd/)",html:"Now the other half: <code>dig +cd www.brokenbuoy.example</code>"},{k:"if",cond:"typed(/\\+cd/) && !delv-bogus",html:"It works without the check. Now let <code>delv www.brokenbuoy.example</code> tell you why."}],hints:["<code>dig +cd www.brokenbuoy.example</code>","<code>delv www.brokenbuoy.example</code>"],learnHtml:"People will call you: &quot;The internet is broken.&quot; Prove where the fault is. With <code>+cd</code>, you ask dns1 to leave out the check. If you then get an address, the servers are fine. And <code>delv</code> names the reason.",answer:{cmds:["dig +cd www.brokenbuoy.example","delv www.brokenbuoy.example"]},titleHtml:"SERVFAIL can have many reasons. Prove that it is the signature: ask with <code>+cd</code> (checking disabled), and with <code>delv</code>"},{id:"readable",title:"Now to Paige's question. Somebody on the line has recorded `/srv/captures/plain.pcap`. Which name was asked for?",type:"answer_submitted",prompt:"Name",accept:["www.lanternbank.example","www.lanternbank.example."],see:{t:"Who is listening?",id:"s-who-is-listening"},near:[{k:"ans",v:"198.51.100.80",html:"That is the answer. What was the question?"}],hints:["<code>tcpdump -n -r /srv/captures/plain.pcap</code>","Behind <code>A?</code> stands the question.",'<strong><a href="http://www.lanternbank.example" target="_blank" rel="noopener noreferrer">www.lanternbank.example</a></strong>. Now the stranger knows where Paige has her account.'],learnHtml:"A signature hides nothing. This recording was made on the line to the provider. Read it as a stranger would.",answer:{v:"www.lanternbank.example"},titleHtml:"Now to Paige&#39;s question. Somebody on the line has recorded <code>/srv/captures/plain.pcap</code>. Which name was asked for?"},{id:"port",title:"`/srv/captures/private.pcap` holds the same question over TLS. On which port of 203.0.113.130 does it arrive?",type:"answer_submitted",prompt:"Port",accept:["853"],see:{t:"Who is listening?",id:"s-who-is-listening"},near:[{k:"ans",v:"53",html:"That is plain DNS. Look at the file private.pcap."},{k:"ans",v:"443",html:"That would be DNS over HTTPS. Look closely."}],hints:["<code>tcpdump -n -r /srv/captures/private.pcap | head</code>","The port stands behind the last dot of the address 203.0.113.130.","<strong>853</strong>, the port for DNS over TLS"],learnHtml:"The same question, a few minutes later, over TLS. You see many packets: a TCP handshake, then the TLS handshake, then a few bytes that nobody can read. Only the outside of the packets is open.",answer:{v:"853"},titleHtml:"<code>/srv/captures/private.pcap</code> holds the same question over TLS. On which port of 203.0.113.130 does it arrive?"},{id:"visible",title:"The question is hidden. But one name can still be read in the first message (`tcpdump -A`). Which one?",type:"answer_submitted",prompt:"Name",accept:["dns.quietdns.example"],see:{t:"What stays visible",id:"s-what-stays-visible"},near:[{k:"ans",v:"www.lanternbank.example",html:"That name is hidden here. Which name can you find in this file?"}],hints:["<code>tcpdump -A -n -r /srv/captures/private.pcap | less</code>","Or let grep search: <code>| grep -o &#39;[a-z.]*example&#39;</code>","<strong>dns.quietdns.example</strong>. The listener knows which resolver you use, and not what you ask."],learnHtml:"Really nothing? In the first message, the client says whom it wants to talk to, so that the server can show the right certificate. This name is not encrypted. <code>-A</code> shows the contents of the packets as text.",answer:{v:"dns.quietdns.example"},titleHtml:"The question is hidden. But one name can still be read in the first message (<code>tcpdump -A</code>). Which one?"},{id:"own",title:"Ask an encrypted question yourself: `www.example`, over TLS or HTTPS, at `203.0.113.130`",type:"simulated_state",condition:"(sent(tcp port 853) || sent(tcp port 443)) && typed(/^dig\\b(?=.*\\+(tls|https))(?=.*@(203\\.0\\.113\\.130|dns\\.quietdns\\.example))/)",see:{t:"Who is listening?",id:"s-who-is-listening"},near:[{k:"if",cond:"typed(/^dig .*\\+tls/) && !sent(tcp port 853)",html:"Without <code>@203.0.113.130</code>, you ask dns1, and it does not speak TLS."}],hints:["You need <code>+tls</code> and the address of the resolver.","<code>dig +tls @203.0.113.130 www.example</code>"],learnHtml:"Try it yourself. dig needs only one more word. Look at the line SERVER at the end: it shows the port and TLS.",answer:{cmds:["dig +tls @203.0.113.130 www.example"]},titleHtml:"Ask an encrypted question yourself: <code>www.example</code>, over TLS or HTTPS, at <code>203.0.113.130</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does DNSSEC protect against?",options:["Against forged answers","Against web pages with malware","Against somebody reading your questions","Against a name server that is switched off"],correct:0,explanation:"The owner signs the data. If one letter is changed on the way or in a cache, the signature does not fit. Everything stays readable.",promptHtml:"What does DNSSEC protect against?",optionsHtml:["Against forged answers","Against web pages with malware","Against somebody reading your questions","Against a name server that is switched off"],explHtml:"The owner signs the data. If one letter is changed on the way or in a cache, the signature does not fit. Everything stays readable."},{id:"q2",prompt:"Where does the DS record of a domain stand?",options:["In the certificate of the web server","On the computer of the user","In the zone of the domain itself, next to the address","In the zone above"],correct:3,explanation:"So the parent vouches for the key of the child. In this way, a chain leads from the root down to the domain.",promptHtml:"Where does the DS record of a domain stand?",optionsHtml:["In the certificate of the web server","On the computer of the user","In the zone of the domain itself, next to the address","In the zone above"],explHtml:"So the parent vouches for the key of the child. In this way, a chain leads from the root down to the domain."},{id:"q3",prompt:"A domain gets a new key, and the DS record above is forgotten. What do people see?",options:["Nothing, the old key goes on working for a year","The domain is gone for everybody whose resolver checks","The page without a lock","A warning, which they can click away"],correct:1,explanation:"They get SERVFAIL. For others, everything works. That makes this fault so confusing.",promptHtml:"A domain gets a new key, and the DS record above is forgotten. What do people see?",optionsHtml:["Nothing, the old key goes on working for a year","The domain is gone for everybody whose resolver checks","The page without a lock","A warning, which they can click away"],explHtml:"They get SERVFAIL. For others, everything works. That makes this fault so confusing."},{id:"q4",prompt:"You use DNS over TLS. Who still sees which names you ask for?",options:["Everybody in the same wireless network, as before","The operator of the resolver","Nobody at all","The owner of the top-level domain"],correct:1,explanation:"The way to the resolver is encrypted, but the resolver has to read the question. You choose whom you trust, not whether.",promptHtml:"You use DNS over TLS. Who still sees which names you ask for?",optionsHtml:["Everybody in the same wireless network, as before","The operator of the resolver","Nobody at all","The owner of the top-level domain"],explHtml:"The way to the resolver is encrypted, but the resolver has to read the question. You choose whom you trust, not whether."},{id:"q5",prompt:"Why do companies watch DNS over HTTPS with care?",options:["It looks like any web traffic, and goes past the company's own resolver","It cannot carry MX records","It is slower than a telephone line","It does not work with long names"],correct:0,explanation:"Port 443 is open everywhere. A browser or a malicious program can then ask outside, where nobody blocks or logs anything.",promptHtml:"Why do companies watch DNS over HTTPS with care?",optionsHtml:["It looks like any web traffic, and goes past the company&#39;s own resolver","It cannot carry MX records","It is slower than a telephone line","It does not work with long names"],explHtml:"Port 443 is open everywhere. A browser or a malicious program can then ask outside, where nobody blocks or logs anything."}],groups:[{title:"Look for signatures",checks:["rrsig","until","ds","key","unsigned"]},{title:"Does our server check?",checks:["trusting","validate","ad","broken","why"]},{title:"Who is listening?",checks:["readable","port","visible","own"]}],walk:`<ol>
<li><code>dig +dnssec www.lanternbank.example</code>: RRSIG</li>
<li>20261129000000, so 29 November 2026</li>
<li><code>dig lanternbank.example ds +short</code>: 47430</li>
<li><code>dig lanternbank.example dnskey +multiline</code>: key id 47430 is the KSK</li>
<li><code>dig ferryline.example ds +short</code>: nothing, so 0</li>
<li><code>dig www.brokenbuoy.example</code>: NOERROR, nobody checks</li>
<li>On dns1: <code>sudo nano /etc/bind/named.conf.options</code>, <code>dnssec-validation auto;</code>, then <code>sudo rndc reload</code> and <code>sudo rndc flush</code></li>
<li><code>dig www.lanternbank.example</code>: the flag ad</li>
<li><code>dig www.brokenbuoy.example</code>: SERVFAIL</li>
<li><code>dig +cd www.brokenbuoy.example</code>, <code>delv www.brokenbuoy.example</code></li>
<li><code>tcpdump -n -r /srv/captures/plain.pcap</code>: <a href="http://www.lanternbank.example" target="_blank" rel="noopener noreferrer">www.lanternbank.example</a></li>
<li><code>tcpdump -n -r /srv/captures/private.pcap</code>: port 853</li>
<li><code>tcpdump -A -n -r /srv/captures/private.pcap | less</code>: dns.quietdns.example</li>
<li><code>dig +tls @203.0.113.130 www.example</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What DNSSEC proves, and what it does not</li>
<li>How the chain of trust goes from the root to a domain</li>
<li>How a resolver checks, and what its errors mean</li>
<li>What DNS over TLS and DNS over HTTPS hide</li>
</ul>
<h2 id="s-two-different-problems">Two different problems</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Technology</th>
</tr>
</thead>
<tbody><tr>
<td>Is this answer genuine?</td>
<td><strong>DNSSEC</strong>: signed data</td>
</tr>
<tr>
<td>Who can read what I ask?</td>
<td><strong>DNS over TLS</strong> (DoT), <strong>DNS over HTTPS</strong> (DoH): an encrypted way</td>
</tr>
</tbody></table></div>
<p>They do not replace each other. DNSSEC hides nothing: every name stays readable. DoT and DoH prove nothing about the data: if the resolver has a false answer, it brings it to you safely encrypted.</p>
<h2 id="s-dnssec-signed-records">DNSSEC: signed records</h2>
<p>The owner of a zone has a pair of keys. With the private one, he signs each set of records. The public one stands in the zone. Whoever gets an answer can check it, no matter how many caches it has passed through.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Record</th>
<th>Holds</th>
</tr>
</thead>
<tbody><tr>
<td><strong>RRSIG</strong></td>
<td>The signature for a set of records</td>
</tr>
<tr>
<td><strong>DNSKEY</strong></td>
<td>The public keys of the zone</td>
</tr>
<tr>
<td><strong>DS</strong> (delegation signer)</td>
<td>A fingerprint of the key, one level <strong>above</strong></td>
</tr>
<tr>
<td><strong>NSEC</strong>, <strong>NSEC3</strong></td>
<td>The signed proof that a name does <strong>not</strong> exist</td>
</tr>
</tbody></table></div>
<pre><code>$ dig +dnssec www.lanternbank.example +noall +answer
www.lanternbank.example. 300  IN  A      198.51.100.80
www.lanternbank.example. 300  IN  RRSIG  A 13 3 300 20261129000000 20261115000000 985 lanternbank.example. Nkrz+...
</code></pre>
<p>In the RRSIG line: the type that is signed, the method (13 is ECDSA with P-256), the number of labels, the TTL, <strong>valid until</strong>, <strong>valid from</strong>, the number of the key, the zone that has signed, and the signature. A signature has an end date and must be renewed in time. Forgotten renewals are a frequent reason for failures.</p>
<h3 id="s-two-keys">Two keys</h3>
<p>Most zones have two. The <strong>ZSK</strong> (zone signing key, number 256) signs the records. The <strong>KSK</strong> (key signing key, number 257) signs only the keys. So the ZSK can be changed often, without asking the zone above.</p>
<h2 id="s-the-chain-of-trust">The chain of trust</h2>
<p>Anybody can make a key. Why should you trust this one? Because the zone above vouches for it, and the zone above that for the next one, up to the root:</p>
<pre><code>root key      known to every resolver (trust anchor)
  signs  DS of example
example       its key fits this DS
  signs  DS of lanternbank.example
lanternbank   its key fits this DS
  signs  www.lanternbank.example A 198.51.100.80
</code></pre>
<p>The <strong>DS</strong> record is the link. It holds the key number, the method, and a fingerprint of the KSK. If the owner changes the key, he has to give the new DS to his registrar. If he forgets it, the chain is broken.</p>
<p>If the zone above has <strong>no</strong> DS record, the domain is not signed. Then there is nothing to check, and the answer counts as <strong>insecure</strong>. That is still normal for most domains.</p>
<blockquote>
<p>In this lab, key numbers, fingerprints and the chain are calculated as in reality. Only the signatures themselves are shortened stand-ins.</p>
</blockquote>
<h2 id="s-the-resolver-checks">The resolver checks</h2>
<p>Normal computers do not check signatures. The resolver does it for them. In BIND, one line in <code>named.conf.options</code> is enough:</p>
<pre><code>    dnssec-validation auto;
</code></pre>
<p><code>auto</code> uses the root key that comes with the program. <code>no</code> switches the check off.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Result</th>
<th>What you see</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Secure</strong>: signed, everything fits</td>
<td>The flag <code>ad</code> (authenticated data)</td>
</tr>
<tr>
<td><strong>Insecure</strong>: not signed</td>
<td>A normal answer without <code>ad</code></td>
</tr>
<tr>
<td><strong>Bogus</strong>: signed, but something does not fit</td>
<td><code>SERVFAIL</code>, and no address</td>
</tr>
</tbody></table></div>
<p>The last one is hard, and that is on purpose. A forged answer and a mistake of the owner look the same from outside. No answer is better than a wrong one.</p>
<h3 id="s-is-it-dnssec">Is it DNSSEC?</h3>
<p>SERVFAIL has many reasons. With two questions you know:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>If it is DNSSEC</th>
</tr>
</thead>
<tbody><tr>
<td><code>dig NAME</code></td>
<td>SERVFAIL</td>
</tr>
<tr>
<td><code>dig +cd NAME</code> (checking disabled)</td>
<td>An address. So the servers work, only the check fails</td>
</tr>
<tr>
<td><code>delv NAME</code></td>
<td>Says what is wrong</td>
</tr>
</tbody></table></div>
<pre><code>$ delv www.brokenbuoy.example
;; validating brokenbuoy.example/DNSKEY: no valid signature found (DS)
;; no valid RRSIG resolving &#39;brokenbuoy.example/DNSKEY/IN&#39;: 10.20.4.2#53
;; broken trust chain resolving &#39;www.brokenbuoy.example/A/IN&#39;: 10.20.4.2#53
;; resolution failed: broken trust chain
</code></pre>
<p>The first line names the place: the keys of brokenbuoy.example do not fit the DS record above. delv does its own check, from the root key down. So it also finds this when your resolver does not check anything.</p>
<p>Then call the owner. Do not switch off the check for everybody. BIND can make an exception for one domain and a limited time: <code>sudo rndc nta brokenbuoy.example</code> (negative trust anchor). It ends by itself after an hour, and <code>-remove</code> ends it earlier.</p>
<h2 id="s-who-is-listening">Who is listening?</h2>
<p>Plain DNS goes over the line in clear text. Everybody on the way can read it: the owner of the wireless network, the provider, a listener. The page itself is encrypted with HTTPS, but the name of the page has already been told.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Port</th>
<th>Looks like</th>
</tr>
</thead>
<tbody><tr>
<td>Plain DNS</td>
<td>53, UDP and TCP</td>
<td>Readable</td>
</tr>
<tr>
<td><strong>DoT</strong>, DNS over TLS</td>
<td>853, TCP</td>
<td>Encrypted, but everybody sees that it is DNS</td>
</tr>
<tr>
<td><strong>DoH</strong>, DNS over HTTPS</td>
<td>443</td>
<td>Like visiting a web page</td>
</tr>
</tbody></table></div>
<p>dig can do both:</p>
<pre><code>dig +tls   @203.0.113.130 www.example
dig +https @203.0.113.130 www.example
</code></pre>
<blockquote>
<p>In this lab, the packets of DoT and DoH have the real outer form of TLS 1.3, and the server name in the first message can be read as in reality. The contents are only scrambled, not encrypted with a real key, and no certificate is checked. Do not take this as a test of real encryption.</p>
</blockquote>
<h3 id="s-what-stays-visible">What stays visible</h3>
<ul>
<li>The address of the resolver, and that you talk to it</li>
<li>In the first message of TLS, the name of the server that you call (<strong>SNI</strong>). For DoT that is the name of the resolver. For a web page, it is the name of the page, at least as long as Encrypted Client Hello is not in use</li>
<li>After that, the address of the page that you visit</li>
<li>Everything, for the <strong>operator of the resolver</strong>. Encryption moves the trust, it does not remove it</li>
</ul>
<h2 id="s-at-home-and-in-a-company">At home and in a company</h2>
<p>At home and on the road, encrypted DNS is a gain. In a company, it depends: the company&#39;s resolver blocks known bad domains, writes logs, and knows the internal names. A browser that asks somewhere else by DoH goes past all of this. A good compromise is an own resolver that offers DoT inside and speaks encrypted to the outside, and a rule at the border: DNS to the internet only from there.</p>
<p>On Ubuntu, systemd-resolved can use DoT: <code>DNSOverTLS=yes</code> in <code>/etc/systemd/resolved.conf</code>. In Windows 11, it is in the settings of the network card, &quot;DNS over HTTPS&quot;.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc9364" target="_blank" rel="noopener noreferrer">RFC 9364, DNS Security Extensions, an overview</a></li>
<li><a href="https://www.icann.org/resources/pages/dnssec-what-is-it-why-important-2019-03-05-en" target="_blank" rel="noopener noreferrer">ICANN, what is DNSSEC and why is it important?</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7858" target="_blank" rel="noopener noreferrer">RFC 7858, DNS over TLS</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc8484" target="_blank" rel="noopener noreferrer">RFC 8484, DNS queries over HTTPS</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"10-dhcp",title:"DHCP in depth",summary:"Four messages, and a computer has an address, a gateway and a name server. Run the service yourself, bring it across a router, and throw out a stranger who gives false answers.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["dhcp","lease","reservation","relay","rogue dhcp","dhcp snooping"],objectives:["Name the four messages and the most important options","Set up a pool with exclusions and a reservation","Serve a second network with a relay","Find a rogue DHCP server and stop it"],standards:{mitre_attack:["T1557.003"],nist:["SP 800-53 SC-7"],cis:["Control 1","Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","r1","r2","sw1","pc2","pc7","netlab","guide"],open:["terminal","netlab"],banner:!1,notify:{title:"Everybody gets an address",body:"ops: the router r1 hands out the addresses in the office. The printer has a new one every week, and nobody finds it any more. And the new computer in the yard gets none at all. The list is in ~/dhcp.txt.",icon:"netrt"},files:[{path:"/home/learner/dhcp.txt",content:`Plan for DHCP
=============
Office   10.20.4.0/24   router r1, 10.20.4.1
   10.20.4.1 to 10.20.4.50     fixed addresses, DHCP must never hand them out
   10.20.4.50                  printer prn1, MAC address 52:54:00:50:aa:bb
Yard     10.20.7.0/24   router r2, 10.20.7.1 at Gi0/1
   served by r1, too. r1 has 10.20.0.1 on the line to r2
DNS server for all: 10.20.4.2

Recording of a normal start: /srv/captures/lease.pcap
`,age:0}],net:{me:"pc1",title:"Office and yard",about:"r1 is the DHCP server for both networks. At least that is the plan.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[70,60],dhcp:!0,mac:"52:54:00:21:aa:01",info:"Your computer"},pc2:{type:"pc",at:[70,170],os:"windows",user:"paige",dhcp:!0,mac:"52:54:00:22:aa:02",info:"The computer of Paige"},prn1:{type:"printer",at:[70,290],dhcp:!0,mac:"52:54:00:50:aa:bb",info:"The printer in the corridor"},dns1:{type:"server",at:[220,330],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The DNS server",zone:{"prn1.harbourline.lab":"10.20.4.50","www.example":"198.51.100.10"}},box1:{type:"server",at:[220,60],ghost:!0,power:!1,ip:"10.20.4.77/24",mac:"52:54:00:77:0d:0d",services:{ssh:!1,http:{body:`FastBox travel router. Set up in 3 minutes!
`}},dhcpd:{pool:["10.20.4.200","10.20.4.220"],gw:"10.20.4.77",dns:"10.20.4.77",lease:7200,domain:"fastbox.lab"}},sw1:{type:"switch",at:[220,180],info:"The switch in the office"},r1:{type:"router",at:[380,180],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.0.1/30"}},routes:["10.20.7.0/24 via 10.20.0.2"],info:"The router of the office and the DHCP server",dhcpd:{pool:["10.20.4.10","10.20.4.254"],gw:"10.20.4.1",dns:"10.20.4.2",domain:"harbourline.lab",lease:86400}},r2:{type:"router",at:[540,180],ifs:{eth0:{ip:"10.20.0.2/30"},eth1:{ip:"10.20.7.1/24"}},gw:"10.20.0.1",info:"The router of the yard"},sw2:{type:"switch",at:[660,270]},pc7:{type:"pc",at:[600,380],os:"windows",user:"tyler",dhcp:!0,mac:"52:54:00:77:aa:07",info:"The new computer of Tyler in the yard"}},cables:["pc1 sw1:1","pc2 sw1:2","box1 sw1:3","prn1 sw1:4","dns1 sw1:5","sw1:8 r1:eth0",["r1:eth1","r2:eth0",{cat:"fibre",len:700}],"r2:eth1 sw2:8","pc7 sw2:1"],captures:[{path:"/srv/captures/lease.pcap",on:"r1:eth0",at:"2026-11-17T07:58:00Z",devices:{pc1:{power:!1},pc2:{power:!1},prn1:{power:!1}},run:["wait 5","on pc2","wait 3"],filter:"udp port 67 or udp port 68"}],events:[{after:"renew",on:"box1"}]}},checks:[{id:"offer",title:"On `pc1`, ask for an address again and watch: `sudo dhclient -v eth0`. Which message does the server send first?",type:"answer_submitted",prompt:"Name of the message",accept:["dhcpoffer","offer"],see:{t:"Four messages",id:"s-four-messages"},near:[{k:"ans",v:"dhcpdiscover",html:"That one comes from your computer. What does the server answer?"},{k:"ans",v:"dhcpack",html:"That is the last one. What came first from the server?"}],hints:["<code>sudo dhclient -v eth0</code>","DISCOVER is the question. What comes back?","<strong>DHCPOFFER</strong>: you may have this address"],learnHtml:"Your computer has an address from DHCP. Let it ask again, and look over its shoulder. <code>-v</code> prints each message. Every line begins with DHCP and the name of the message.",answer:{v:"dhcpoffer"},titleHtml:"On <code>pc1</code>, ask for an address again and watch: <code>sudo dhclient -v eth0</code>. Which message does the server send first?"},{id:"time",title:"Look at a recorded start in full: `tcpdump -v -n -r /srv/captures/lease.pcap`. For how many seconds is the address given?",type:"answer_submitted",prompt:"Seconds",accept:["86400"],see:{t:"Options",id:"s-options"},near:[{k:"ans",v:"43200",html:"That is the time after which the client asks again. Look for Lease-Time."},{k:"ans",v:"4",html:"That is the length of the value in bytes. The value stands behind the colon."}],hints:["<code>tcpdump -v -n -r /srv/captures/lease.pcap</code>","Look for <code>Lease-Time</code>.","<strong>86400</strong> seconds, one day"],learnHtml:"A recording shows what is inside the messages. With <code>-v</code>, tcpdump prints all options. The address is not a gift, it is only lent.",answer:{v:"86400"},titleHtml:"Look at a recorded start in full: <code>tcpdump -v -n -r /srv/captures/lease.pcap</code>. For how many seconds is the address given?"},{id:"option",title:"All settings travel as numbered options. Which number has the DNS server?",type:"answer_submitted",prompt:"Number",accept:["6","option 6"],see:{t:"Options",id:"s-options"},near:[{k:"ans",v:"3",html:"That is the gateway."},{k:"ans",v:"15",html:"That is the domain name, not the DNS server."}],hints:["In the same output, look at the Offer.","The number stands in brackets behind <code>Domain-Name-Server</code>.","Option <strong>6</strong>"],learnHtml:"Each setting has a number, and every maker of devices uses the same ones. You will need these numbers when you read rules of firewalls, or set up telephones.",answer:{v:"6"},titleHtml:"All settings travel as numbered options. Which number has the DNS server?"},{id:"lost",title:"Where is the printer today? Its MAC address ends with `50aa.bb`. Find it on `r1` with `show ip dhcp binding`",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.10"],see:{t:"A server on a router",id:"s-a-server-on-a-router"},near:[{k:"ans",v:"10.20.4.50",html:"That is where it should be. Where is it now?"}],hints:["On r1: <code>enable</code>, then <code>show ip dhcp binding</code>","The MAC address of the printer is written <code>0152.5400.50aa.bb</code> there.","<strong>10.20.4.10</strong>"],learnHtml:"The printer has a new address every few days, and the old one is in all computers. The server knows where it is. On r1, the list shows each lease with the MAC address. In front of it stands 01, for Ethernet.",answer:{v:"10.20.4.10"},titleHtml:"Where is the printer today? Its MAC address ends with <code>50aa.bb</code>. Find it on <code>r1</code> with <code>show ip dhcp binding</code>"},{id:"exclude",title:"The first 50 addresses belong to servers and printers. Tell `r1` that it must not hand out `10.20.4.1` to `10.20.4.50`",type:"simulated_state",condition:"nodhcp(r1, 10.20.4.1, 10.20.4.50) && poolfor(r1, 10.20.4.99, 10.20.4.1)",see:{t:"A server on a router",id:"s-a-server-on-a-router"},near:[{k:"cmd",re:"^ip dhcp exc\\w* 10\\.20\\.4\\.\\d+$",fl:"",html:"That is only one address. Write the first and the last one."}],hints:["On r1: <code>configure terminal</code>","The command begins with <code>ip dhcp excluded-address</code>, then the first and the last address.","<code>ip dhcp excluded-address 10.20.4.1 10.20.4.50</code>"],learnHtml:"Before you give the printer a fixed place, keep the area free. In <code>~/dhcp.txt</code> stands which addresses DHCP must not touch. If it handed out the address of a server, two devices would fight for it.",answer:{cmds:["[r1] enable","[r1] show ip dhcp binding","[r1] configure terminal","[r1] ip dhcp excluded-address 10.20.4.1 10.20.4.50"]},titleHtml:"The first 50 addresses belong to servers and printers. Tell <code>r1</code> that it must not hand out <code>10.20.4.1</code> to <code>10.20.4.50</code>"},{id:"reserve",title:"Reserve `10.20.4.50` for the printer: a pool of its own with `host` and `client-identifier`",type:"simulated_state",condition:"reserved(r1, 52:54:00:50:aa:bb, 10.20.4.50)",see:{t:"A reservation",id:"s-a-reservation"},near:[{k:"if",cond:"typed(/^hardware-address/) && !reserved(r1, 52:54:00:50:aa:bb, 10.20.4.50)",html:"This command is for devices that send no client identifier. The printer sends one: <code>client-identifier 0152.5400.50aa.bb</code>"},{k:"cmd",re:"^client-identifier 5254",fl:"",html:"The client identifier has 01 in front: <code>0152.5400.50aa.bb</code>"}],hints:["<code>ip dhcp pool PRINTER</code>, then two lines.","<code>host 10.20.4.50 255.255.255.0</code>","<code>client-identifier 0152.5400.50aa.bb</code>"],learnHtml:"The printer goes on asking as always, but the server will recognise it. Such a pool holds one single host: the address, and the client identifier of the device. You know it from the list: 01 and the MAC address.",answer:{cmds:["[r1] ip dhcp pool PRINTER","[r1] host 10.20.4.50 255.255.255.0","[r1] client-identifier 0152.5400.50aa.bb","[r1] end"]},titleHtml:"Reserve <code>10.20.4.50</code> for the printer: a pool of its own with <code>host</code> and <code>client-identifier</code>"},{id:"restart",title:"The printer asks only when it starts. Switch its port Gi0/4 on `sw1` off and on again, and ping `10.20.4.50`",type:"simulated_state",condition:"addr(prn1, 10.20.4.50/24) && pinged(pc1, 10.20.4.50)",see:{t:"A reservation",id:"s-a-reservation"},near:[{k:"if",cond:"port(sw1, 4, off)",html:"The port is still off. <code>no shutdown</code>"},{k:"if",cond:"addr(prn1, 10.20.4.50/24) && !pinged(pc1, 10.20.4.50)",html:"The printer has its address. Now ping it."}],hints:["On sw1: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/4</code>","<code>shutdown</code>, then <code>no shutdown</code>","On pc1: <code>ping -c 1 10.20.4.50</code>"],learnHtml:"The printer still believes that its old address is valid until tomorrow. Take away the network for a moment. When the cable is back, it asks anew. You can do this from the switch, without walking to the printer.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] interface Gi0/4","[sw1] shutdown","[sw1] no shutdown","[sw1] end","ping -c 3 10.20.4.50"]},titleHtml:"The printer asks only when it starts. Switch its port Gi0/4 on <code>sw1</code> off and on again, and ping <code>10.20.4.50</code>"},{id:"alone",title:"Now the yard. Tyler's computer `pc7` has got no answer, and chose an address itself. With which two numbers does it begin?",type:"answer_submitted",prompt:"Two numbers with a dot",accept:["169.254","169.254."],see:{t:"The lease",id:"s-the-lease"},near:[{k:"ans",v:"10.20",html:"That is what it should have. What does ipconfig show?"}],hints:["On pc7: <code>ipconfig</code>","Look at the line <code>Autoconfiguration IPv4 Address</code>.","<strong>169.254</strong>. Whenever you see these numbers, DHCP has not answered."],learnHtml:"Tyler has a new computer in the yard. It has asked four times and got no answer. So it has helped itself. Look at its address.",answer:{v:"169.254"},titleHtml:"Now the yard. Tyler&#39;s computer <code>pc7</code> has got no answer, and chose an address itself. With which two numbers does it begin?"},{id:"pool",title:"Create a pool `YARD` on `r1`: network `10.20.7.0/24`, router `10.20.7.1`, DNS server `10.20.4.2`",type:"simulated_state",condition:"poolfor(r1, 10.20.7.9, 10.20.7.1, 10.20.4.2)",see:{t:"A server on a router",id:"s-a-server-on-a-router"},near:[{k:"if",cond:"poolfor(r1, 10.20.7.9, 10.20.4.1)",html:"The gateway must be in the network of the client: 10.20.7.1"}],hints:["On r1: <code>configure terminal</code>, <code>ip dhcp pool YARD</code>","<code>network 10.20.7.0 255.255.255.0</code>","<code>default-router 10.20.7.1</code>, <code>dns-server 10.20.4.2</code>"],learnHtml:"r1 is to serve the yard as well, but it has no addresses for this network yet. Create a second pool. The gateway is the router in the yard, not r1.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] ip dhcp pool YARD","[r1] network 10.20.7.0 255.255.255.0","[r1] default-router 10.20.7.1","[r1] dns-server 10.20.4.2","[r1] end"]},titleHtml:"Create a pool <code>YARD</code> on <code>r1</code>: network <code>10.20.7.0/24</code>, router <code>10.20.7.1</code>, DNS server <code>10.20.4.2</code>"},{id:"relay",title:"The question of `pc7` ends at `r2`. Let `r2` pass it on to `10.20.0.1`, and renew the address of `pc7`",type:"simulated_state",condition:"lease(pc7) && inside(pc7, 10.20.7.0/24)",see:{t:"Across the router: the relay",id:"s-across-the-router-the-relay"},near:[{k:"if",cond:"helper && !lease(pc7)",html:"Did you type it on Gi0/1, the side of the yard? And does r1 have the pool? Then <code>ipconfig /renew</code> on pc7."}],hints:["On r2: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/1</code>","<code>ip helper-address 10.20.0.1</code>","On pc7: <code>ipconfig /renew</code>"],learnHtml:"The pool alone does not help. The question of pc7 is a broadcast, and r2 does not let it through. Tell r2 where the server is. The command belongs on the interface that looks into the yard.",answer:{cmds:["[r2] enable","[r2] configure terminal","[r2] interface Gi0/1","[r2] ip helper-address 10.20.0.1","[r2] end","[pc7] ipconfig /renew"]},titleHtml:"The question of <code>pc7</code> ends at <code>r2</code>. Let <code>r2</code> pass it on to <code>10.20.0.1</code>, and renew the address of <code>pc7</code>"},{id:"renew",title:"Back to the office: type `ipconfig /renew` on `pc2`. Everything all right?",type:"simulated_state",condition:"gw(pc2, 10.20.4.1) && noaddr(pc2, 10.20.4.12)",see:{t:"The lease",id:"s-the-lease"},near:[],hints:["On pc2: <code>ipconfig /renew</code>","It takes a moment. The new values are printed."],learnHtml:"All good in the yard. Now a quick check in the office. Paige&#39;s computer asks for its address once more. Remember what you see: gateway 10.20.4.1.",answer:{cmds:["[pc2] ipconfig /renew"]},titleHtml:"Back to the office: type <code>ipconfig /renew</code> on <code>pc2</code>. Everything all right?"},{id:"rogue",title:'Paige calls: "Nothing works since lunch!" Renew her address once more. Which `DHCP Server` does `ipconfig /all` show now?',type:"answer_submitted",prompt:"IP address",accept:["10.20.4.77"],see:{t:"The stranger who gives answers",id:"s-the-stranger-who-gives-answers"},near:[{k:"ans",v:"10.20.4.1",html:"That is the right one. Renew once more, and look at <code>DHCP Server</code> again."},{k:"ans",v:"10.20.4.2",html:"That is our DNS server. Look for <code>DHCP Server</code>."}],hints:["On pc2: <code>ipconfig /renew</code>, then <code>ipconfig /all</code>","Look at the line <code>DHCP Server</code>.","<strong>10.20.4.77</strong>. Nobody knows this device, and it also claims to be the gateway."],learnHtml:"After lunch, Paige cannot open any page. Her computer has asked for an address again, and this time somebody else was faster. <code>ipconfig /all</code> tells you who.",answer:{v:"10.20.4.77"},titleHtml:"Paige calls: &quot;Nothing works since lunch!&quot; Renew her address once more. Which <code>DHCP Server</code> does <code>ipconfig /all</code> show now?"},{id:"snoop",title:"Only the port of `r1` (Gi0/8) may hand out addresses. Set up DHCP snooping on `sw1`, and renew the address of `pc2`",type:"simulated_state",condition:"dropped(sw1, snoop) && gw(pc2, 10.20.4.1) && lease(pc2)",see:{t:"DHCP snooping",id:"s-dhcp-snooping"},near:[{k:"if",cond:"dropped(sw1, snoop) && !lease(pc2)",html:"The switch now blocks every server. Trust the port of the router: <code>interface Gi0/8</code>, <code>ip dhcp snooping trust</code>"},{k:"if",cond:"gw(pc2, 10.20.4.77)",html:"pc2 still has the false address. Is snooping on? Then <code>ipconfig /renew</code> on pc2."}],hints:["On sw1: <code>ip dhcp snooping</code>, <code>ip dhcp snooping vlan 1</code>","<code>interface Gi0/8</code>, <code>ip dhcp snooping trust</code>","On pc2: <code>ipconfig /renew</code>"],learnHtml:"You could search for the device. But first, take its voice away. The switch sees every packet. From now on, only the port of the router may answer. Four lines, then Paige tries again.",answer:{cmds:["[sw1] enable","[sw1] configure terminal","[sw1] ip dhcp snooping","[sw1] ip dhcp snooping vlan 1","[sw1] interface Gi0/8","[sw1] ip dhcp snooping trust","[sw1] end","[pc2] ipconfig /renew"]},titleHtml:"Only the port of <code>r1</code> (Gi0/8) may hand out addresses. Set up DHCP snooping on <code>sw1</code>, and renew the address of <code>pc2</code>"},{id:"out",title:"The stranger is silenced, but still there. Find the port of `10.20.4.77`, and switch it off",type:"simulated_state",condition:"port(sw1, 3, off) && port(sw1, 1, on) && port(sw1, 2, on) && port(sw1, 4, on) && port(sw1, 5, on) && port(sw1, 8, on)",see:{t:"The stranger who gives answers",id:"s-the-stranger-who-gives-answers"},near:[{k:"if",cond:"port(sw1, 1, off) || port(sw1, 2, off) || port(sw1, 4, off) || port(sw1, 5, off) || port(sw1, 8, off)",html:"That was the wrong port. Switch it on again with <code>no shutdown</code>. The stranger has the MAC address 52:54:00:77:0d:0d."}],hints:["On pc1: <code>ping -c 1 10.20.4.77</code>, then <code>ip n</code> shows its MAC address.","On sw1: <code>show mac address-table</code>. It is Gi0/3.","<code>configure terminal</code>, <code>interface Gi0/3</code>, <code>shutdown</code>"],learnHtml:"Its answers do not arrive any more. But it is still in your network. You know its address. The way from an address to a socket in the wall you have walked before: ping, MAC address, port.",answer:{cmds:["ping -c 1 10.20.4.77","ip n","[sw1] show mac address-table","[sw1] configure terminal","[sw1] interface Gi0/3","[sw1] shutdown"]},titleHtml:"The stranger is silenced, but still there. Find the port of <code>10.20.4.77</code>, and switch it off"}],flags:[],quiz:[{id:"q1",prompt:"In which order do the four messages come?",options:["Offer, Discover, Acknowledge, Request","Discover, Request, Offer, Acknowledge","Discover, Offer, Request, Acknowledge","Request, Offer, Discover, Acknowledge"],correct:2,explanation:"DORA is easy to remember. The client asks who is there, a server offers, the client asks for exactly this offer, and the server confirms.",promptHtml:"In which order do the four messages come?",optionsHtml:["Offer, Discover, Acknowledge, Request","Discover, Request, Offer, Acknowledge","Discover, Offer, Request, Acknowledge","Request, Offer, Discover, Acknowledge"],explHtml:"DORA is easy to remember. The client asks who is there, a server offers, the client asks for exactly this offer, and the server confirms."},{id:"q2",prompt:"Two DHCP servers answer in one network. Which one wins?",options:["Neither, the client refuses both of them and stays without an address","Usually the faster one","The one with the longer lease time","The one whose address is lower"],correct:1,explanation:"Most clients take the first offer. That is all that a rogue server needs: to be quick.",promptHtml:"Two DHCP servers answer in one network. Which one wins?",optionsHtml:["Neither, the client refuses both of them and stays without an address","Usually the faster one","The one with the longer lease time","The one whose address is lower"],explHtml:"Most clients take the first offer. That is all that a rogue server needs: to be quick."},{id:"q3",prompt:"Why does a computer in another network not reach the DHCP server without help?",options:["DHCP works only with addresses that begin with 192","The server has no route back","Its question is a broadcast, and routers do not pass those on","Its cable is too long"],correct:2,explanation:"Without an address, the computer can only shout to everybody. A relay takes the shout and sends it on as a normal packet.",promptHtml:"Why does a computer in another network not reach the DHCP server without help?",optionsHtml:["DHCP works only with addresses that begin with 192","The server has no route back","Its question is a broadcast, and routers do not pass those on","Its cable is too long"],explHtml:"Without an address, the computer can only shout to everybody. A relay takes the shout and sends it on as a normal packet."},{id:"q4",prompt:"What does an address that begins with 169.254 tell you?",options:["No DHCP server has answered","The address was reserved for it","The lease is valid for ever","The computer is on the internet"],correct:0,explanation:"The computer has made it up itself. It works only among neighbours, without a gateway.",promptHtml:"What does an address that begins with 169.254 tell you?",optionsHtml:["No DHCP server has answered","The address was reserved for it","The lease is valid for ever","The computer is on the internet"],explHtml:"The computer has made it up itself. It works only among neighbours, without a gateway."},{id:"q5",prompt:"What can a false DHCP server do to its victims?",options:["Break their network cards","Delete files on their computers","Send their traffic and names through itself","Read the passwords stored in the browser without any further step"],correct:2,explanation:"It decides about gateway and DNS server. With both, it stands in the middle of everything that is not encrypted.",promptHtml:"What can a false DHCP server do to its victims?",optionsHtml:["Break their network cards","Delete files on their computers","Send their traffic and names through itself","Read the passwords stored in the browser without any further step"],explHtml:"It decides about gateway and DNS server. With both, it stands in the middle of everything that is not encrypted."}],groups:[{title:"Four messages",checks:["offer","time","option"]},{title:"The office",checks:["lost","exclude","reserve","restart"]},{title:"The yard",checks:["alone","pool","relay"]},{title:"The stranger",checks:["renew","rogue","snoop","out"]}],walk:`<ol>
<li><code>sudo dhclient -v eth0</code>: DHCPOFFER</li>
<li><code>tcpdump -v -n -r /srv/captures/lease.pcap</code>: Lease-Time 86400</li>
<li>Domain-Name-Server (6)</li>
<li>On r1: <code>enable</code>, <code>show ip dhcp binding</code>: 10.20.4.10</li>
<li><code>configure terminal</code>, <code>ip dhcp excluded-address 10.20.4.1 10.20.4.50</code></li>
<li><code>ip dhcp pool PRINTER</code>, <code>host 10.20.4.50 255.255.255.0</code>, <code>client-identifier 0152.5400.50aa.bb</code></li>
<li>On sw1: <code>interface Gi0/4</code>, <code>shutdown</code>, <code>no shutdown</code>. On pc1: <code>ping -c 1 10.20.4.50</code></li>
<li>On pc7: <code>ipconfig</code>: 169.254</li>
<li>On r1: <code>ip dhcp pool YARD</code>, <code>network 10.20.7.0 255.255.255.0</code>, <code>default-router 10.20.7.1</code>, <code>dns-server 10.20.4.2</code></li>
<li>On r2: <code>interface Gi0/1</code>, <code>ip helper-address 10.20.0.1</code>. On pc7: <code>ipconfig /renew</code></li>
<li>On pc2: <code>ipconfig /renew</code></li>
<li>Once more, then <code>ipconfig /all</code>: 10.20.4.77</li>
<li>On sw1: the four lines above. On pc2: <code>ipconfig /renew</code></li>
<li><code>ping -c 1 10.20.4.77</code>, <code>show mac address-table</code>: Gi0/3, <code>shutdown</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The four messages, and what is inside them</li>
<li>How to set up pools, exclusions and reservations</li>
<li>How one server can serve many networks</li>
<li>What a rogue DHCP server does, and how a switch stops it</li>
</ul>
<p>In module 8 you have used DHCP. Now you run it.</p>
<h2 id="s-four-messages">Four messages</h2>
<p>A new computer knows nothing: no address, no gateway, no server. So it calls to everybody. <strong>DHCP</strong> (Dynamic Host Configuration Protocol) uses UDP, port 67 for the server and port 68 for the client.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Message</th>
<th>From</th>
<th>Says</th>
</tr>
</thead>
<tbody><tr>
<td><strong>D</strong></td>
<td>Discover</td>
<td>Client, to everybody</td>
<td>Is there a DHCP server?</td>
</tr>
<tr>
<td><strong>O</strong></td>
<td>Offer</td>
<td>Server</td>
<td>You may have 10.20.4.11</td>
</tr>
<tr>
<td><strong>R</strong></td>
<td>Request</td>
<td>Client, to everybody</td>
<td>I take the offer of 10.20.4.1</td>
</tr>
<tr>
<td><strong>A</strong></td>
<td>Acknowledge (ACK)</td>
<td>Server</td>
<td>It is yours for 24 hours</td>
</tr>
</tbody></table></div>
<p>The third message also goes to everybody, so that other servers see: their offer was not chosen. On Linux, you can watch it:</p>
<pre><code>$ sudo dhclient -v eth0
DHCPDISCOVER on eth0 to 255.255.255.255 port 67 interval 3
DHCPOFFER of 10.20.4.11 from 10.20.4.1
DHCPREQUEST for 10.20.4.11 on eth0 to 255.255.255.255 port 67
DHCPACK of 10.20.4.11 from 10.20.4.1
bound to 10.20.4.11 -- renewal in 43200 seconds.
</code></pre>
<p>There are more: <strong>NAK</strong> (no, you may not have this one), <strong>Release</strong> (I give it back), <strong>Decline</strong> (somebody else already uses it), <strong>Inform</strong> (I have an address, tell me only the rest).</p>
<h3 id="s-options">Options</h3>
<p>The address alone is not enough. Everything else travels as numbered <strong>options</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Number</th>
<th>Contents</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Subnet mask</td>
</tr>
<tr>
<td>3</td>
<td>Default gateway</td>
</tr>
<tr>
<td>6</td>
<td>DNS servers</td>
</tr>
<tr>
<td>12</td>
<td>Name of the client</td>
</tr>
<tr>
<td>15</td>
<td>Domain for short names</td>
</tr>
<tr>
<td>50</td>
<td>Address that the client would like to have</td>
</tr>
<tr>
<td>51</td>
<td>Lease time in seconds</td>
</tr>
<tr>
<td>53</td>
<td>Which of the messages this is</td>
</tr>
<tr>
<td>54</td>
<td>Address of the DHCP server</td>
</tr>
<tr>
<td>61</td>
<td>Client identifier: who is asking. Mostly 01 and the MAC address</td>
</tr>
<tr>
<td>66, 67</td>
<td>Boot server and file, for telephones and computers without a disk</td>
</tr>
</tbody></table></div>
<p><code>tcpdump -v</code> prints all of them.</p>
<h2 id="s-the-lease">The lease</h2>
<p>An address is only lent. The <strong>lease time</strong> says for how long. After <strong>half</strong> of it, the client asks its server quietly whether it may keep the address. If there is no answer, it asks everybody after 7/8 of the time. If still nobody answers, it must give the address up in the end.</p>
<p>A day is good for an office. In a guest network with many visitors, an hour is better, or the addresses run out.</p>
<p>If no server answers, Windows and many devices choose an address that begins with <strong>169.254</strong> (APIPA). It has no gateway. When you see such an address, search for the DHCP server, not for the cable.</p>
<h2 id="s-a-server-on-a-router">A server on a router</h2>
<p>Small networks often let the router do it:</p>
<pre><code>r1(config)# ip dhcp excluded-address 10.20.4.1 10.20.4.50
r1(config)# ip dhcp pool LAN
r1(dhcp-config)# network 10.20.4.0 255.255.255.0
r1(dhcp-config)# default-router 10.20.4.1
r1(dhcp-config)# dns-server 10.20.4.2
r1(dhcp-config)# domain-name harbourline.lab
r1(dhcp-config)# lease 1
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>show ip dhcp binding</code></td>
<td>Who has which address, and until when</td>
</tr>
<tr>
<td><code>show ip dhcp pool</code></td>
<td>How full the pools are</td>
</tr>
<tr>
<td><code>show running-config</code></td>
<td>The settings</td>
</tr>
</tbody></table></div>
<p>In the list of bindings, <code>01</code> stands in front of the MAC address. That is the type: Ethernet. <code>0152.5400.50aa.bb</code> is the card 52:54:00:50:aa:bb.</p>
<p><strong>Excluded</strong> are all addresses that somebody has set by hand: routers, servers, printers. If you forget one, DHCP hands it out, and two devices have the same address.</p>
<h3 id="s-a-reservation">A reservation</h3>
<p>A printer must be found, so it always needs the same address. You can type it in at the printer. Better is a <strong>reservation</strong>: the printer asks as usual, but the server recognises it. So all addresses are managed in one place.</p>
<pre><code>r1(config)# ip dhcp pool PRINTER
r1(dhcp-config)# host 10.20.4.50 255.255.255.0
r1(dhcp-config)# client-identifier 0152.5400.50aa.bb
</code></pre>
<p>The value is the one in the list of bindings, with 01 in front. With this <strong>client identifier</strong> (option 61), a device tells the server who it is, and nearly all devices send one. <code>hardware-address 5254.0050.aabb</code> is for devices that send none. If a reservation is ignored, try the other command.</p>
<p>The device notices it at its next start, or when its lease is renewed. A reservation is no protection: a MAC address can be copied.</p>
<h2 id="s-across-the-router-the-relay">Across the router: the relay</h2>
<p>Discover is a broadcast, and routers do not pass broadcasts on. So does every network need its own server? No. The router in between becomes a <strong>relay</strong>. It takes the shout, writes its own address into the message (the field <strong>giaddr</strong>), and sends it to the server as a normal packet. From this address the server sees which network the client is in, and takes the right pool.</p>
<pre><code>r2(config)# interface Gi0/1
r2(config-if)# ip helper-address 10.20.0.1
</code></pre>
<p>The command belongs on the interface where the <strong>clients</strong> are. The server needs a pool for this network, and a route back.</p>
<h2 id="s-the-stranger-who-gives-answers">The stranger who gives answers</h2>
<p>DHCP has no password. Whoever answers first, wins. Often it is not even an attack: somebody brings a small router from home and plugs it in the wrong way round. Suddenly, half of the office has addresses from a false server.</p>
<p>An attacker does it on purpose. He gives out good addresses, but names <strong>himself</strong> as gateway and DNS server. Everything still works, and passes through him.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Another DHCP server</td>
<td><code>ipconfig /all</code>, line <code>DHCP Server</code></td>
</tr>
<tr>
<td>Gateway or DNS server that you do not know</td>
<td>The same place</td>
</tr>
<tr>
<td>Only some computers are affected, those that started recently</td>
<td>On the telephone</td>
</tr>
</tbody></table></div>
<h3 id="s-dhcp-snooping">DHCP snooping</h3>
<p>A managed switch can help. With <strong>DHCP snooping</strong>, it looks into every DHCP packet. Offers and acknowledgements may come only from <strong>trusted</strong> ports. All other ports may ask, but not answer.</p>
<pre><code>sw1(config)# ip dhcp snooping
sw1(config)# ip dhcp snooping vlan 1
sw1(config)# interface Gi0/8
sw1(config-if)# ip dhcp snooping trust
</code></pre>
<p>Trusted are the port of the real server and the lines to other switches, and nothing else. If you forget the trust, nobody gets an address any more. As a bonus, the switch now knows which address belongs to which port. ARP inspection (module 8, lab 9) uses this list.</p>
<h3 id="s-the-empty-pool">The empty pool</h3>
<p>Another attack: a program asks again and again with invented MAC addresses, until no address is left (<strong>DHCP starvation</strong>). Against that, limit the number of MAC addresses at each port (port security) and the number of DHCP packets per second.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc2131" target="_blank" rel="noopener noreferrer">RFC 2131, Dynamic Host Configuration Protocol</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2132" target="_blank" rel="noopener noreferrer">RFC 2132, DHCP options</a></li>
<li><a href="https://attack.mitre.org/techniques/T1557/003/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1557.003, DHCP spoofing</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"11-nat",title:"NAT in depth",summary:"A whole company behind one address. Set up the translation, read its table, open one door from outside, and see why none of this is a firewall.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["nat","pat","port forwarding","cgnat","private addresses","ipv6"],objectives:["Set up source NAT with an access list","Read the translation table","Forward a port to a server inside","Explain the limits of NAT as protection"],standards:{mitre_attack:["T1133"],nist:["SP 800-41","SP 800-53 SC-7"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","r1","out1","pc2","guest1","r9","netlab","guide"],open:["terminal","netlab"],banner:!1,notify:{title:"New router, no internet",body:"ops: the new router r1 is in place, and since then nobody gets out. The provider has given us one single address, 203.0.113.2. Paige also needs her demo page to be seen from outside. The notes are in ~/nat.txt.",icon:"netrt"},files:[{path:"/home/learner/nat.txt",content:`Router r1
=========
Gi0/0   10.20.4.1      office, 10.20.4.0/24         inside
Gi0/1   203.0.113.2    line to the provider         outside
Gi0/2   10.20.30.1     guests, 10.20.30.0/24        inside

Demo page of Paige: web01, 10.20.4.20 port 80. From outside: port 8080

To look from outside: out1, a laptop at home (203.0.113.130)
The depot in the north has its own small router, r9

Recordings with the old router, both at the same moment:
   /srv/captures/inside.pcap    office side
   /srv/captures/outside.pcap   provider side
`,age:0}],net:{me:"pc1",title:"One address for everybody",about:"Private addresses are worth nothing on the internet. r1 has to translate.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[60,60],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{"www.example":"198.51.100.10",web01:"10.20.4.20"}},pc2:{type:"pc",at:[60,160],ip:"10.20.4.22/24",gw:"10.20.4.1",info:"The computer of Paige",hosts:{"www.example":"198.51.100.10"}},web01:{type:"server",at:[60,260],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The server with the demo page",services:{http:{body:`Demo page of Harbourline
`}}},cam1:{type:"camera",at:[200,310],ip:"10.20.4.60/24",gw:"10.20.4.1",ip6:"2001:db8:4::60/64",gw6:"2001:db8:4::1",info:"The camera at the crane. It has an IPv6 address, too",services:{http:{body:`CRANE CAMERA 2, live picture, no password set
`}}},sw1:{type:"switch",at:[200,160]},guest1:{type:"laptop",at:[330,330],ip:"10.20.30.15/24",gw:"10.20.30.1",info:"A guest",hosts:{"www.example":"198.51.100.10"}},r1:{type:"router",at:[340,160],ifs:{eth0:{ip:"10.20.4.1/24",ip6:"2001:db8:4::1/64"},eth1:{ip:"203.0.113.2/30",ip6:"2001:db8:ff::2/64"},eth2:{ip:"10.20.30.1/24"}},gw:"203.0.113.1",gw6:"2001:db8:ff::1",acls:{"1":{type:"Standard",rules:[{hits:0,action:"permit",src:"10.20.4.0 0.0.0.255"}]}},info:"The new router of the office"},isp:{type:"internet",at:[490,160],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30",ip6:"2001:db8:ff::1/64"},eth1:{ip:"203.0.113.129/30",ip6:"2001:db8:80::1/64"},eth2:{ip:"203.0.113.133/30"}},routes:["2001:db8:4::/64 via 2001:db8:ff::2"],hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`You come from %IP%
`}}}}},out1:{type:"laptop",at:[620,60],ip:"203.0.113.130/30",gw:"203.0.113.129",ip6:"2001:db8:80::30/64",gw6:"2001:db8:80::1",info:"Your laptop at home"},cgn1:{type:"router",at:[620,230],ifs:{eth0:{ip:"100.64.7.1/30"},eth1:{ip:"203.0.113.134/30"}},gw:"203.0.113.133",nat:"eth1",info:"A router of the provider in the north"},r9:{type:"router",at:[620,350],ifs:{eth0:{ip:"10.20.9.1/24"},eth1:{ip:"100.64.7.2/30"}},gw:"100.64.7.1",nat:{out:"eth1",fwd:[{proto:"tcp",port:8080,to:"10.20.9.20",tport:80}]},info:"The router of the depot in the north"},gate9:{type:"server",at:[490,400],ip:"10.20.9.20/24",gw:"10.20.9.1",info:"The gate computer of the depot",services:{http:{body:`Gate 9
`}}}},cables:["pc1 sw1:1","pc2 sw1:2","web01 sw1:3","cam1 sw1:4","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"r1:eth2 guest1","isp:eth1 out1","isp:eth2 cgn1:eth1","cgn1:eth0 r9:eth1","r9:eth0 gate9"],captures:[{path:"/srv/captures/inside.pcap",on:"r1:eth0",at:"2026-11-16T11:30:00Z",devices:{r1:{nat:"eth1"}},run:["[pc1] curl http://198.51.100.10/"],filter:"tcp"},{path:"/srv/captures/outside.pcap",on:"r1:eth1",at:"2026-11-16T11:30:00Z",devices:{r1:{nat:"eth1"}},run:["[pc1] curl http://198.51.100.10/"],filter:"tcp"}]}},checks:[{id:"compare",title:"Both recordings show the same connection. In `inside.pcap`, pc1 is 10.20.4.21. Which address does it have in `outside.pcap`?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.2"],see:{t:"One address for many",id:"s-one-address-for-many"},near:[{k:"ans",v:"10.20.4.21",html:"That is the inside. Look into <code>outside.pcap</code>."},{k:"ans",v:"198.51.100.10",html:"That is the server, the destination."}],hints:["<code>tcpdump -n -r /srv/captures/inside.pcap | head -2</code>, then the same with <code>outside.pcap</code>","The sender stands before the <code>&gt;</code>. The last number is the port.","<strong>203.0.113.2</strong>, the outside address of the router"],learnHtml:"The old router did its job, and somebody recorded both sides at the same moment. Look at the first packet of each file. The destination is the same, the port is the same, and one thing is different.",answer:{v:"203.0.113.2"},titleHtml:"Both recordings show the same connection. In <code>inside.pcap</code>, pc1 is 10.20.4.21. Which address does it have in <code>outside.pcap</code>?"},{id:"sides",title:"The new router does not translate yet. Tell `r1` which side is which: Gi0/0 is `inside`, Gi0/1 is `outside`",type:"simulated_state",condition:"natside(r1, eth0, inside) && natside(r1, eth1, outside)",see:{t:"Set up source NAT",id:"s-set-up-source-nat"},near:[{k:"if",cond:"natside(r1, eth0, outside)",html:"You have mixed up the sides. Gi0/0 looks into the office: <code>ip nat inside</code>"}],hints:["On r1: <code>enable</code>, <code>configure terminal</code>, <code>interface Gi0/0</code>, <code>ip nat inside</code>","Then <code>interface Gi0/1</code>, <code>ip nat outside</code>"],learnHtml:"The new router passes packets on, but it does not translate. First it must know which side is which. The plan is in <code>~/nat.txt</code>.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] interface Gi0/0","[r1] ip nat inside","[r1] interface Gi0/1","[r1] ip nat outside","[r1] exit"]},titleHtml:"The new router does not translate yet. Tell <code>r1</code> which side is which: Gi0/0 is <code>inside</code>, Gi0/1 is <code>outside</code>"},{id:"nat",title:"Access list 1 already names the office. Translate everything that it permits to the address of Gi0/1, and ping `198.51.100.10` from `pc1`",type:"simulated_state",condition:"nat(r1, eth1) && pinged(pc1, 198.51.100.10)",see:{t:"Set up source NAT",id:"s-set-up-source-nat"},near:[{k:"if",cond:"nat(r1, eth1) && !pinged(pc1, 198.51.100.10)",html:"The rule is there. Test it: <code>ping -c 1 198.51.100.10</code> on pc1"}],hints:["<code>ip nat inside source list 1 interface Gi0/1 overload</code>","Then on pc1: <code>ping -c 1 198.51.100.10</code>"],learnHtml:"Now the rule itself. Read it from left to right: take the inside source, if list 1 permits it, and give it the address of Gi0/1. <code>overload</code> means that many may share it.",answer:{cmds:["[r1] ip nat inside source list 1 interface Gi0/1 overload","ping -c 1 198.51.100.10"]},titleHtml:"Access list 1 already names the office. Translate everything that it permits to the address of Gi0/1, and ping <code>198.51.100.10</code> from <code>pc1</code>"},{id:"seen",title:"The page `http://www.example/` tells you from where you come. Which address does it see?",type:"answer_submitted",prompt:"IP address",accept:["203.0.113.2"],see:{t:"One address for many",id:"s-one-address-for-many"},near:[{k:"ans",v:"10.20.4.21",html:"That is your address inside. What does the page say?"}],hints:["<code>curl http://www.example/</code>","The page prints the sender of your packets.","<strong>203.0.113.2</strong>. The server knows nothing of pc1."],learnHtml:"Ask the other side whom it sees. Many pages do that, and it is the quickest way to find out your public address.",answer:{v:"203.0.113.2"},titleHtml:"The page <code>http://www.example/</code> tells you from where you come. Which address does it see?"},{id:"table",title:"How does r1 know whom the answers belong to? Look at `show ip nat translations`. What is the title of the column with 10.20.4.21?",type:"answer_submitted",prompt:"Two words",accept:["inside local"],see:{t:"The table",id:"s-the-table"},near:[{k:"ans",v:"inside global",html:"There stands 203.0.113.2, so how the world sees you."},{k:"ans",v:"outside local",html:"There stands the server."}],hints:["On r1: <code>end</code>, then <code>show ip nat translations</code>. From the configuration, <code>do show ip nat translations</code> works, too.","In which column stands 10.20.4.21?","<strong>Inside local</strong>"],learnHtml:"The answer goes to 203.0.113.2, and there are three hundred computers behind it. r1 has a list. Look at the line that you have just made with curl. The names of the columns are strange at first: local means as it is called inside, global as the world sees it.",answer:{v:"inside local"},titleHtml:"How does r1 know whom the answers belong to? Look at <code>show ip nat translations</code>. What is the title of the column with 10.20.4.21?"},{id:"clash",title:"Two computers use the same port: `nc -p 5000 -zv 198.51.100.10 80`, first on `pc1`, then on `pc2`. Which outside port does r1 give to pc2?",type:"answer_submitted",prompt:"Port",accept:["1024"],see:{t:"The table",id:"s-the-table"},near:[{k:"ans",v:"5000",html:"That is what pc2 believes. Look at the column Inside global."}],hints:["On pc1: <code>nc -p 5000 -zv 198.51.100.10 80</code>. On pc2 the same.","On r1: <code>show ip nat translations</code>. Compare the first two columns in the line with 10.20.4.22.","<strong>1024</strong>, the first free port above 1023. pc2 believes that it uses 5000."],learnHtml:"A computer chooses its source port itself. Normally it is random. Now force two of them to take the same: port 5000. To the server, both look like 203.0.113.2, port 5000. That cannot work, so the router must do something.",answer:{v:"1024"},titleHtml:"Two computers use the same port: <code>nc -p 5000 -zv 198.51.100.10 80</code>, first on <code>pc1</code>, then on <code>pc2</code>. Which outside port does r1 give to pc2?"},{id:"guests",title:"The guests (10.20.30.0/24) still cannot get out. Add them: `Gi0/2` is inside, and list 1 permits their network",type:"simulated_state",condition:"reach(guest1, 198.51.100.10) && natside(r1, eth2, inside)",see:{t:"Set up source NAT",id:"s-set-up-source-nat"},near:[{k:"if",cond:"natside(r1, eth2, inside) && !reach(guest1, 198.51.100.10)",html:"The side is right. Is their network on list 1? <code>access-list 1 permit 10.20.30.0 0.0.0.255</code>"},{k:"cmd",re:"^access-list 1 permit 10\\.20\\.30\\.0 255",fl:"",html:"That is the normal mask. The list wants it the other way round: 0.0.0.255"}],hints:["On r1: <code>interface Gi0/2</code>, <code>ip nat inside</code>, <code>exit</code>","<code>access-list 1 permit 10.20.30.0 0.0.0.255</code>","Test on guest1: <code>ping -c 1 198.51.100.10</code>"],learnHtml:"The guests have the same problem as you had before. Two things are missing: their side is not marked, and they are not on the list. The wildcard 0.0.0.255 means: the last part of the address does not matter.",answer:{cmds:["[r1] interface Gi0/2","[r1] ip nat inside","[r1] exit","[r1] access-list 1 permit 10.20.30.0 0.0.0.255","[guest1] ping -c 1 198.51.100.10"]},titleHtml:"The guests (10.20.30.0/24) still cannot get out. Add them: <code>Gi0/2</code> is inside, and list 1 permits their network"},{id:"forward",title:"Now a door from outside: port 8080 of r1 leads to port 80 of `web01`. Test it on `out1` with `curl http://203.0.113.2:8080/`",type:"simulated_state",condition:"reach(out1, 203.0.113.2, 8080) && typed(/^curl .*203\\.0\\.113\\.2:8080/)",see:{t:"A door from outside: port forwarding",id:"s-a-door-from-outside-port-forwarding"},near:[{k:"if",cond:"nat-forward && !reach(out1, 203.0.113.2, 8080)",html:"Compare the order: inside address, inside port 80, interface, outside port 8080. A wrong line goes away with <code>no</code> in front."},{k:"if",cond:"curl-failed",html:"If you tried from pc1: many routers do not do this from inside. Test it on out1."}],hints:["The command begins with <code>ip nat inside source static tcp</code>.","Then come the inside address and port, the interface, and the outside port.","<code>ip nat inside source static tcp 10.20.4.20 80 interface Gi0/1 8080</code>. On out1: <code>curl http://203.0.113.2:8080/</code>"],learnHtml:"Paige wants to show her page to a customer. The server has a private address, so nobody finds it. You write a fixed line into the table: port 8080 outside leads to port 80 of web01.",answer:{cmds:["[r1] ip nat inside source static tcp 10.20.4.20 80 interface Gi0/1 8080","[out1] curl http://203.0.113.2:8080/"]},titleHtml:"Now a door from outside: port 8080 of r1 leads to port 80 of <code>web01</code>. Test it on <code>out1</code> with <code>curl http://203.0.113.2:8080/</code>"},{id:"camera",title:"Nobody has opened a door to the camera. On `out1`, try its IPv6 address: `curl http://[2001:db8:4::60]/`. Which word stands before `CAMERA`?",type:"answer_submitted",prompt:"One word",accept:["crane"],see:{t:"Why NAT is not a firewall",id:"s-why-nat-is-not-a-firewall"},near:[{k:"ans",v:"live",html:"That word comes later. Which one stands directly before CAMERA?"},{k:"cmd",re:"curl http:\\/\\/2001",fl:"",html:"An IPv6 address in a URL needs square brackets: <code>http://[2001:db8:4::60]/</code>"}],hints:["On out1, the address stands in square brackets.","<code>curl http://[2001:db8:4::60]/</code>","<strong>CRANE</strong> CAMERA 2, live, and no password. Somebody should set up a firewall for IPv6."],learnHtml:"You have opened exactly one door. So the camera at the crane is safe, isn&#39;t it? It also has an IPv6 address. IPv6 has enough addresses for everybody, and nobody translates anything.",answer:{v:"crane"},titleHtml:"Nobody has opened a door to the camera. On <code>out1</code>, try its IPv6 address: <code>curl http://[2001:db8:4::60]/</code>. Which word stands before <code>CAMERA</code>?"},{id:"timeout",title:"Lines that nobody uses disappear. Ping `198.51.100.10` once, let two minutes pass, and look at the table. How many `icmp` lines are left?",type:"answer_submitted",prompt:"Number",accept:["0","none","zero"],see:{t:"Lines disappear",id:"s-lines-disappear"},near:[{k:"ans",v:"1",html:"Have two minutes passed? <code>sleep 120</code> on pc1, then look again."}],hints:["On pc1: <code>ping -c 1 198.51.100.10</code>, then <code>sleep 120</code>","On r1: <code>show ip nat translations</code>. The lines for tcp stay longer.","<strong>0</strong>"],learnHtml:"The table does not grow for ever. A ping has no end that the router could notice, so it waits a minute after the last packet, and then deletes the line.",answer:{v:"0"},titleHtml:"Lines that nobody uses disappear. Ping <code>198.51.100.10</code> once, let two minutes pass, and look at the table. How many <code>icmp</code> lines are left?"},{id:"north",title:"The depot has a forwarded port as well, but nobody reaches it. Look at the outside address of `r9` (Gi0/1). Which one is it?",type:"answer_submitted",prompt:"IP address",accept:["100.64.7.2"],see:{t:"NAT behind NAT",id:"s-nat-behind-nat"},near:[{k:"ans",v:"10.20.9.1",html:"That is the inside of the depot."},{k:"ans",v:"203.0.113.134",html:"That is the outside of the provider&#39;s router. What does r9 itself have?"}],hints:["On r9: <code>show ip interface brief</code>","Gi0/1 is the side of the provider.","<strong>100.64.7.2</strong>. This range belongs to carrier-grade NAT, so the provider translates once more."],learnHtml:"The people in the north have done everything right, and still nobody gets in. Do not look at the forwarding. Look at the address on which the router waits. Is it one that the world can find?",answer:{v:"100.64.7.2"},titleHtml:"The depot has a forwarded port as well, but nobody reaches it. Look at the outside address of <code>r9</code> (Gi0/1). Which one is it?"},{id:"keep",title:"Save the configuration of `r1`",type:"simulated_state",condition:"saved(r1)",see:{t:"Set up source NAT",id:"s-set-up-source-nat"},near:[{k:"cmd",re:"^copy run\\w*\\s*$",fl:"",html:"The target is missing: <code>copy running-config startup-config</code>"}],hints:["<code>end</code> leads out of the configuration.","<code>write memory</code>"],learnHtml:"All of this is only in the memory of the router. Save it, or the next power cut takes the whole company off the internet.",answer:{cmds:["[r1] end","[r1] write memory"]},titleHtml:"Save the configuration of <code>r1</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does source NAT change in a packet that goes out?",options:["The source address, and the port if necessary","The contents","Only the MAC address of the network card inside","The destination address"],correct:0,explanation:"The inside address becomes the outside address. With the port, the router keeps the connections apart.",promptHtml:"What does source NAT change in a packet that goes out?",optionsHtml:["The source address, and the port if necessary","The contents","Only the MAC address of the network card inside","The destination address"],explHtml:"The inside address becomes the outside address. With the port, the router keeps the connections apart."},{id:"q2",prompt:"Why is NAT not a firewall?",options:["It lets everything out, and does not judge anything","It has no password","It is too slow for that","It works only with IPv4 addresses that begin with 10"],correct:0,explanation:"It only drops what it cannot assign. Malicious programs inside call out by themselves, a forwarded port is open to the world, and with IPv6 there is no NAT at all.",promptHtml:"Why is NAT not a firewall?",optionsHtml:["It lets everything out, and does not judge anything","It has no password","It is too slow for that","It works only with IPv4 addresses that begin with 10"],explHtml:"It only drops what it cannot assign. Malicious programs inside call out by themselves, a forwarded port is open to the world, and with IPv6 there is no NAT at all."},{id:"q3",prompt:"Port 8080 is forwarded to a server inside. Who can use it?",options:["Only computers in the office","Only the person who set it up","Everybody on the internet","Only computers that the server has contacted before"],correct:2,explanation:"A forwarded port is a public service. Update the server, protect it with a sign-in, and close the port when nobody needs it.",promptHtml:"Port 8080 is forwarded to a server inside. Who can use it?",optionsHtml:["Only computers in the office","Only the person who set it up","Everybody on the internet","Only computers that the server has contacted before"],explHtml:"A forwarded port is a public service. Update the server, protect it with a sign-in, and close the port when nobody needs it."},{id:"q4",prompt:"The outside address of your router is 100.64.7.2. What does that mean?",options:["The router is broken","It is a public address like any other","The provider translates once more","You have a very fast line"],correct:2,explanation:"100.64.0.0/10 is for carrier-grade NAT. You share a public address with other customers, so a forwarded port on your own router does not help.",promptHtml:"The outside address of your router is 100.64.7.2. What does that mean?",optionsHtml:["The router is broken","It is a public address like any other","The provider translates once more","You have a very fast line"],explHtml:"100.64.0.0/10 is for carrier-grade NAT. You share a public address with other customers, so a forwarded port on your own router does not help."},{id:"q5",prompt:"Two computers inside use the same source port to the same server. What does the router do?",options:["It asks the user to choose another port","It gives one another outside port","It sends both answers to both of them","It drops the second connection"],correct:1,explanation:"Every line in the table must be unique. So the second one gets a free port, and the computer does not notice.",promptHtml:"Two computers inside use the same source port to the same server. What does the router do?",optionsHtml:["It asks the user to choose another port","It gives one another outside port","It sends both answers to both of them","It drops the second connection"],explHtml:"Every line in the table must be unique. So the second one gets a free port, and the computer does not notice."}],groups:[{title:"Two sides of a router",checks:["compare","sides","nat","seen"]},{title:"The table",checks:["table","clash","guests"]},{title:"From outside",checks:["forward","camera","timeout","north","keep"]}],walk:`<ol>
<li><code>tcpdump -n -r /srv/captures/outside.pcap</code>: 203.0.113.2</li>
<li>On r1: <code>interface Gi0/0</code>, <code>ip nat inside</code>, <code>interface Gi0/1</code>, <code>ip nat outside</code></li>
<li><code>ip nat inside source list 1 interface Gi0/1 overload</code>. On pc1: <code>ping -c 1 198.51.100.10</code></li>
<li><code>curl http://www.example/</code>: 203.0.113.2</li>
<li><code>show ip nat translations</code>: Inside local</li>
<li>pc2 gets port 1024</li>
<li><code>interface Gi0/2</code>, <code>ip nat inside</code>, <code>exit</code>, <code>access-list 1 permit 10.20.30.0 0.0.0.255</code></li>
<li><code>ip nat inside source static tcp 10.20.4.20 80 interface Gi0/1 8080</code>. On out1: <code>curl http://203.0.113.2:8080/</code></li>
<li>On out1: <code>curl http://[2001:db8:4::60]/</code>: CRANE CAMERA</li>
<li><code>ping -c 1 198.51.100.10</code>, <code>sleep 120</code>, then the table: 0</li>
<li>On r9: <code>show ip interface brief</code>: 100.64.7.2</li>
<li>On r1: <code>end</code>, <code>write memory</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the router changes, and how it remembers it</li>
<li>How to set up source NAT and port forwarding</li>
<li>Why a forwarded port sometimes does not work</li>
<li>Why NAT is not a firewall</li>
</ul>
<p>In module 8 you have seen what NAT is good for. Here you build it.</p>
<h2 id="s-one-address-for-many">One address for many</h2>
<p>Addresses such as 10.20.4.21 are private. Thousands of networks use them, so nobody on the internet knows the way back to yours. Providers throw packets with such a sender away. <strong>NAT</strong> (network address translation) exchanges the address at the border. As many computers share one address, the port is changed, too, if necessary. This is exactly called <strong>PAT</strong>, <strong>NAPT</strong>, or on routers <strong>overload</strong>.</p>
<pre><code>inside                             r1                          outside
10.20.4.21:43369  ----------&gt;  203.0.113.2:43369  ----------&gt;  198.51.100.10:80
10.20.4.21:43369  &lt;----------  203.0.113.2:43369  &lt;----------  198.51.100.10:80
</code></pre>
<p>The computer inside knows nothing of it. The server outside sees only 203.0.113.2.</p>
<h2 id="s-the-table">The table</h2>
<p>The router writes a line for each connection. When an answer comes, it looks for the line and changes the address back.</p>
<pre><code>r1# show ip nat translations
Pro  Inside global         Inside local          Outside local         Outside global
tcp  203.0.113.2:43369     10.20.4.21:43369      198.51.100.10:80      198.51.100.10:80
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Column</th>
<th>Is</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Inside local</strong></td>
<td>The computer inside, as it is called inside</td>
</tr>
<tr>
<td><strong>Inside global</strong></td>
<td>The same computer, as the world sees it</td>
</tr>
<tr>
<td><strong>Outside global</strong></td>
<td>The server outside</td>
</tr>
<tr>
<td><strong>Outside local</strong></td>
<td>The server outside, as it is called inside. Nearly always the same</td>
</tr>
</tbody></table></div>
<p>If two computers inside use the same port to the same server, one of them gets another outside port. This router takes the first free one, beginning at 1024. The computer does not notice.</p>
<h3 id="s-lines-disappear">Lines disappear</h3>
<p>Each line takes memory, so unused ones are deleted after a while: ping after 1 minute, UDP after 5 minutes, TCP after 24 hours or shortly after its end. The exact times differ between routers. Programs that keep a connection open for long send a small sign of life now and then, so that their line is not deleted.</p>
<p>For investigators, this table is important: outside there is only one address. <strong>Who</strong> was behind it at 11:30 can be said only by somebody who has logged the ports.</p>
<h2 id="s-set-up-source-nat">Set up source NAT</h2>
<p>Three things: which side is inside, which one is outside, and who may be translated.</p>
<pre><code>r1(config)# interface Gi0/0
r1(config-if)# ip nat inside
r1(config-if)# interface Gi0/1
r1(config-if)# ip nat outside
r1(config-if)# exit
r1(config)# access-list 1 permit 10.20.4.0 0.0.0.255
r1(config)# ip nat inside source list 1 interface Gi0/1 overload
</code></pre>
<p>The access list is not a filter here, only a list of names: whoever is permitted is translated. The mask is turned round (<strong>wildcard</strong>): 0.0.0.255 means, the last eight bits do not matter. Everybody who is missing in the list goes out with his private address, and never gets an answer.</p>
<p>On a Linux router, one line does the same: <code>iptables -t nat -A POSTROUTING -o eth1 -j MASQUERADE</code>.</p>
<h2 id="s-a-door-from-outside-port-forwarding">A door from outside: port forwarding</h2>
<p>A packet from outside that belongs to no line in the table is for nobody. So a server inside cannot be reached. If it should be, you write a fixed line, a <strong>port forwarding</strong> (destination NAT):</p>
<pre><code>r1(config)# ip nat inside source static tcp 10.20.4.20 80 interface Gi0/1 8080
</code></pre>
<p>Read: TCP, the inside server 10.20.4.20 port 80, outside it is port 8080 of Gi0/1. From now on, <strong>everybody in the world</strong> can reach this server at <code>203.0.113.2:8080</code>. Another port than 80 hides nothing: scanners try them all, every day.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>It does not work?</th>
<th>Reason</th>
</tr>
</thead>
<tbody><tr>
<td>From outside it works, from inside not</td>
<td>Many routers do not translate packets that come from inside and go to their own outside address (<strong>hairpin</strong>). Inside, use the private address</td>
</tr>
<tr>
<td>Nobody gets in</td>
<td>Is the outside address of your router really public? See below</td>
</tr>
<tr>
<td>The server answers nobody</td>
<td>It has no gateway, so it does not know the way back</td>
</tr>
</tbody></table></div>
<h3 id="s-nat-behind-nat">NAT behind NAT</h3>
<p>Public addresses are rare. So many providers translate again, for hundreds of customers together: <strong>carrier-grade NAT</strong> (CGNAT). You recognise it by the outside address of your own router: it begins with 100.64 to 100.127 (<code>100.64.0.0/10</code>), or is private. A port forwarding on your router then waits for packets that never arrive. You would need the help of the provider, a tunnel, or IPv6.</p>
<h2 id="s-why-nat-is-not-a-firewall">Why NAT is not a firewall</h2>
<p>&quot;We have NAT, so nobody gets in.&quot; This is half true, and dangerous.</p>
<ul>
<li><strong>It lets everything out.</strong> Malicious programs call home by themselves, and the answers come back in.</li>
<li><strong>A forwarded port is open to all</strong>, and some devices open ports by themselves (<strong>UPnP</strong>). Switch UPnP off in a company.</li>
<li><strong>IPv6 needs no NAT.</strong> Every device has a public address. If nobody filters IPv6, the camera that is hidden behind NAT with IPv4 is open to the world with IPv6.</li>
<li><strong>It does not judge.</strong> It drops only what it cannot assign. There are no rules, and no log.</li>
</ul>
<p>A firewall decides on purpose: who may talk to whom. That you set up in module 13. For IPv6, the simplest rule is the same that people expect from NAT: nothing new comes in from outside.</p>
<h2 id="s-other-kinds">Other kinds</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>What it does</th>
</tr>
</thead>
<tbody><tr>
<td>Static NAT, one to one</td>
<td>One outside address belongs to exactly one computer inside</td>
</tr>
<tr>
<td>Pool</td>
<td>A few outside addresses for many computers</td>
</tr>
<tr>
<td>Destination NAT, load balancer</td>
<td>One outside address, many servers behind it</td>
</tr>
<tr>
<td>NAT64</td>
<td>Computers with only IPv6 reach servers with only IPv4</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc3022" target="_blank" rel="noopener noreferrer">RFC 3022, Traditional IP Network Address Translator</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc6598" target="_blank" rel="noopener noreferrer">RFC 6598, the shared address space 100.64.0.0/10</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4864" target="_blank" rel="noopener noreferrer">RFC 4864, local network protection for IPv6</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"12-routing",title:"Routing in depth",summary:"Two ways to the same place, and one is slow. Find out why packets take the wrong one, build a backup line that takes over by itself, and end a game of ping-pong between two routers.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["routing","longest prefix match","metric","administrative distance","floating static route","asymmetric routing","routing loop"],objectives:["Predict which route a packet takes","Use metric and distance","Build a backup route","Recognise asymmetric ways and loops"],standards:{nist:["SP 800-53 CP-8","NICE K0221"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","r1","r2","yard1","netlab","guide"],open:["terminal","netlab"],banner:!1,notify:{title:"Everything is slow since Monday",body:"ops: the new fibre line to the yard is in, and still half of the traffic goes over the old radio link. Your own computer is slow, too. The plan is in ~/lines.txt. Can you put the tables in order?",icon:"netrt"},files:[{path:"/home/learner/lines.txt",content:`Lines
=====
Office   10.20.4.0/24   r1 = 10.20.4.1
Yard     10.20.7.0/24   r2 = 10.20.7.1

Fibre, fast (new)     r1 10.20.0.1  <->  10.20.0.2 r2
Radio, slow (old)     r1 10.20.0.5  <->  10.20.0.6 r3      r3 10.20.0.9  <->  10.20.0.10 r2

Rule: everything goes over the fibre. The radio link is only a backup.

lte1, 10.20.4.9: mobile router in the office, very slow and expensive.
   Only for the harbour office, 198.51.100.77. It accepts nobody else but the address of this line.
`,age:0}],net:{me:"pc1",title:"Two ways to the yard",about:"The fibre is fast, the radio link over r3 is slow. Who decides which one is used?",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[60,90],ip:"10.20.4.21/24",routes:["0.0.0.0/0 via 10.20.4.9 eth0 50","0.0.0.0/0 via 10.20.4.1 eth0 100"],info:"Your computer",hosts:{yard1:"10.20.7.30",yard2:"10.20.7.200"}},lte1:{type:"router",at:[60,260],ifs:{eth0:{ip:"10.20.4.9/24"},eth1:{ip:"203.0.113.142/30"}},gw:"203.0.113.141",nat:"eth1",info:"The mobile router"},sw1:{type:"switch",at:[190,170]},r1:{type:"router",at:[310,170],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.0.1/30"},eth2:{ip:"10.20.0.5/30"},eth3:{ip:"203.0.113.2/30"}},gw:"203.0.113.1",nat:"eth3",routes:["10.20.7.0/24 via 10.20.0.2","10.20.7.128/25 via 10.20.0.6","10.20.9.0/24 via 10.20.0.2"],info:"The router of the office"},isp:{type:"internet",at:[310,20],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.141/30"}},hosts:{"198.51.100.10":{name:"www.example",ms:24,services:{http:{body:`Hello from the other side of the sea.
`}}},"198.51.100.77":{name:"harbour-office.example",ms:30,services:{http:{body:`Harbour office
`}}}}},r3:{type:"router",at:[440,300],ifs:{eth0:{ip:"10.20.0.6/30"},eth1:{ip:"10.20.0.9/30"}},routes:["10.20.4.0/24 via 10.20.0.5","10.20.7.0/24 via 10.20.0.10"],gw:"10.20.0.5",info:"The radio station on the hill"},r2:{type:"router",at:[570,170],ifs:{eth0:{ip:"10.20.0.2/30"},eth1:{ip:"10.20.7.1/24"},eth2:{ip:"10.20.0.10/30"}},routes:["0.0.0.0/0 via 10.20.0.1","0.0.0.0/0 via 10.20.0.9 eth2 200","10.20.4.0/24 via 10.20.0.9"],info:"The router of the yard"},sw2:{type:"switch",at:[680,170]},yard1:{type:"pc",at:[760,80],ip:"10.20.7.30/24",gw:"10.20.7.1",info:"A computer in the yard"},yard2:{type:"pc",at:[760,270],ip:"10.20.7.200/24",gw:"10.20.7.1",info:"Another computer in the yard"}},cables:["pc1 sw1:1","lte1:eth0 sw1:5","sw1:8 r1:eth0",["r1:eth1","r2:eth0",{cat:"fibre",len:700}],["r1:eth2","r3:eth0",{cat:"fibre",len:60}],["r3:eth1","r2:eth2",{cat:"fibre",len:60}],["r1:eth3","isp:eth0",{cat:"fibre",len:900}],"lte1:eth1 isp:eth1","r2:eth1 sw2:8","yard1 sw2:1","yard2 sw2:2"]}},checks:[{id:"get",title:"Your computer is slow. Ask it which way a packet to `198.51.100.10` takes: `ip route get 198.51.100.10`. To which router does it go?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.9"],see:{t:"Ask the table",id:"s-ask-the-table"},near:[{k:"ans",v:"10.20.4.1",html:"That would be right. But what does the command say?"},{k:"ans",v:"10.20.4.21",html:"That is your own address, behind <code>src</code>."}],hints:["<code>ip route get</code> and the address","The router stands behind <code>via</code>.","<strong>10.20.4.9</strong>, the slow mobile router"],learnHtml:"Your pages load slowly, and nobody else complains. So look at your own computer first. Do not guess from the list of routes. Ask the system which one it would take for this address.",answer:{v:"10.20.4.9"},titleHtml:"Your computer is slow. Ask it which way a packet to <code>198.51.100.10</code> takes: <code>ip route get 198.51.100.10</code>. To which router does it go?"},{id:"metric",title:"There are two default routes in `ip route`. Which metric does the winner have?",type:"answer_submitted",prompt:"Number",accept:["50"],see:{t:"Metric on Linux",id:"s-metric-on-linux"},near:[{k:"ans",v:"100",html:"That is the metric of the way over r1. It lost, because it is higher."}],hints:["<code>ip route</code>","Look at the line with 10.20.4.9.","<strong>50</strong>, and that is less than 100"],learnHtml:"Two entries with the same target, 0.0.0.0/0. The prefix cannot decide, so the metric does. It is a price: the cheaper way wins.",answer:{v:"50"},titleHtml:"There are two default routes in <code>ip route</code>. Which metric does the winner have?"},{id:"prefer",title:"Change that: the way over `10.20.4.1` has to win, and the mobile router stays as a reserve with metric `700`",type:"simulated_state",condition:"nexthop(pc1, 198.51.100.10, 10.20.4.1) && backup(pc1, default, 10.20.4.9)",see:{t:"Metric on Linux",id:"s-metric-on-linux"},near:[{k:"if",cond:"nexthop(pc1, 198.51.100.10, 10.20.4.1) && !backup(pc1, default, 10.20.4.9)",html:"The fast way wins. Now add the mobile router again, as a reserve with metric 700."},{k:"if",cond:"gw(pc1, none)",html:"Now you have no default route at all. <code>sudo ip route add default via 10.20.4.1 metric 100</code>"},{k:"prog",name:"ip"}],hints:["First <code>sudo ip route del default via 10.20.4.9</code>","Then add it again, with <code>metric 700</code> at the end.","<code>sudo ip route add default via 10.20.4.9 metric 700</code>"],learnHtml:"Somebody has given the mobile router the best place. It should be the last resort. An entry with another metric is another entry, so remove the old one and add a new one.",answer:{cmds:["sudo ip route del default via 10.20.4.9","sudo ip route add default via 10.20.4.9 metric 700"]},titleHtml:"Change that: the way over <code>10.20.4.1</code> has to win, and the mobile router stays as a reserve with metric <code>700</code>"},{id:"host",title:"The harbour office `198.51.100.77` must be reached over the mobile router. Write a route for exactly this one address",type:"simulated_state",condition:"nexthop(pc1, 198.51.100.77, 10.20.4.9) && nexthop(pc1, 198.51.100.10, 10.20.4.1) && nexthop(pc1, 198.51.100.78, 10.20.4.1)",see:{t:"A route for a single address",id:"s-a-route-for-a-single-address"},near:[{k:"if",cond:"nexthop(pc1, 198.51.100.78, 10.20.4.9)",html:"Your route covers more than one address. Delete it, and use <code>/32</code>."}],hints:["One single address has the prefix <code>/32</code>.","<code>sudo ip route add 198.51.100.77/32 via 10.20.4.9</code>","Check it with <code>ip route get 198.51.100.77</code>."],learnHtml:"The harbour office accepts only the address of the mobile line. All other traffic should stay on the fast way. The most exact route wins, so write one that fits exactly one address.",answer:{cmds:["sudo ip route add 198.51.100.77/32 via 10.20.4.9","ip route get 198.51.100.77"]},titleHtml:"The harbour office <code>198.51.100.77</code> must be reached over the mobile router. Write a route for exactly this one address"},{id:"which",title:"Now to `r1`. Two lines in its table fit for `yard2` (10.20.7.200). To which address does it send the packets?",type:"answer_submitted",prompt:"IP address",accept:["10.20.0.6"],see:{t:"Three questions, in this order",id:"s-three-questions-in-this-order"},near:[{k:"ans",v:"10.20.0.2",html:"That is the next hop of the /24. There is a more exact line for this address."}],hints:["On r1: <code>enable</code>, then <code>show ip route 10.20.7.200</code>","A /25 beginning with 10.20.7.128 covers 128 to 255. It is more exact than the /24.","<strong>10.20.0.6</strong>, over the radio link"],learnHtml:"Now to the router. Some computers in the yard are fast, others slow. yard1 is 10.20.7.30, yard2 is 10.20.7.200. Look for the lines that fit yard2, or ask the router directly.",answer:{v:"10.20.0.6"},titleHtml:"Now to <code>r1</code>. Two lines in its table fit for <code>yard2</code> (10.20.7.200). To which address does it send the packets?"},{id:"remove",title:"This line belongs to the old radio link. Remove it from `r1`, so that everything in the yard is reached over the fibre",type:"simulated_state",condition:"nexthop(r1, 10.20.7.200, 10.20.0.2) && nexthop(r1, 10.20.7.30, 10.20.0.2)",see:{t:"Three questions, in this order",id:"s-three-questions-in-this-order"},near:[{k:"if",cond:"noroute(r1, 10.20.7.0/24)",html:"You have removed the wrong line. <code>ip route 10.20.7.0 255.255.255.0 10.20.0.2</code>"}],hints:["On r1: <code>configure terminal</code>. A <code>no</code> in front of a command removes it.","The mask of a /25 is 255.255.255.128.","<code>no ip route 10.20.7.128 255.255.255.128</code>"],learnHtml:"Somebody once sent half of the yard over the radio link, to share the load. Now this line does harm. It must go. The /24 over the fibre then counts for everybody.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] no ip route 10.20.7.128 255.255.255.128"]},titleHtml:"This line belongs to the old radio link. Remove it from <code>r1</code>, so that everything in the yard is reached over the fibre"},{id:"back",title:"And the way back? On `yard1`, follow the way to `10.20.4.21` with `traceroute -n`. Which address is in line 2?",type:"answer_submitted",prompt:"IP address",accept:["10.20.0.9"],see:{t:"There and back on different ways",id:"s-there-and-back-on-different-ways"},near:[{k:"ans",v:"10.20.0.1",html:"That would be the fibre. What does traceroute show on yard1?"},{k:"ans",v:"10.20.7.1",html:"That is line 1."}],hints:["On yard1: <code>traceroute -n 10.20.4.21</code>","Line 1 is r2. Which address follows?","<strong>10.20.0.9</strong>. That is r3 on the hill, so the slow radio link."],learnHtml:"The way there is fine now. But a page consists mostly of answers, and they come from the other side. r2 decides about them, and it does not ask r1. So stand on the other side, and look back.",answer:{v:"10.20.0.9"},titleHtml:"And the way back? On <code>yard1</code>, follow the way to <code>10.20.4.21</code> with <code>traceroute -n</code>. Which address is in line 2?"},{id:"symmetric",title:"Repair `r2`: its answers should take the fibre, too",type:"simulated_state",condition:"nexthop(r2, 10.20.4.21, 10.20.0.1)",see:{t:"There and back on different ways",id:"s-there-and-back-on-different-ways"},near:[{k:"if",cond:"route(r2, 10.20.4.0/24, 10.20.0.1)",html:"That works as well: an exact route over the fibre."}],hints:["On r2: <code>enable</code>, <code>show ip route</code>","The line for 10.20.4.0/24 leads to 10.20.0.9.","<code>configure terminal</code>, <code>no ip route 10.20.4.0 255.255.255.0</code>"],learnHtml:"On r2, the default route already leads over the fibre. But a more exact line for the office wins against it. You know this pattern by now.",answer:{cmds:["[r2] enable","[r2] show ip route","[r2] configure terminal","[r2] no ip route 10.20.4.0 255.255.255.0"]},titleHtml:"Repair <code>r2</code>: its answers should take the fibre, too"},{id:"floating",title:"On `r1`, add a second route to the yard over the radio link (`10.20.0.6`), with the distance `200`",type:"simulated_state",condition:"backup(r1, 10.20.7.0/24, 10.20.0.6) && nexthop(r1, 10.20.7.30, 10.20.0.2)",see:{t:"A backup that takes over",id:"s-a-backup-that-takes-over"},near:[{k:"if",cond:"route(r1, 10.20.7.0/24, 10.20.0.6) && !backup(r1, 10.20.7.0/24, 10.20.0.6)",html:"Without a distance, both are equal. Remove it with <code>no</code>, and write 200 at the end."}],hints:["The command is the same as for a normal static route. The distance stands at the end.","<code>ip route 10.20.7.0 255.255.255.0 10.20.0.6 200</code>","<code>do show ip route</code> does not show it. That is right: it waits."],learnHtml:"The radio link is not useless. If the fibre breaks, it is better than nothing. So write a second route to the same network, and tell r1 that it trusts this one less. r2 has already got its own reserve.",answer:{cmds:["[r1] ip route 10.20.7.0 255.255.255.0 10.20.0.6 200"]},titleHtml:"On <code>r1</code>, add a second route to the yard over the radio link (<code>10.20.0.6</code>), with the distance <code>200</code>"},{id:"cut",title:"Test the emergency: switch off the fibre at `r1` (Gi0/1). Then ping `yard1` from `pc1`",type:"simulated_state",condition:"port(r1, eth1, off) && nexthop(r1, 10.20.7.30, 10.20.0.6) && pinged(pc1, 10.20.7.30)",see:{t:"A backup that takes over",id:"s-a-backup-that-takes-over"},near:[{k:"if",cond:"port(r1, eth1, off) && !nexthop(r1, 10.20.7.30, 10.20.0.6)",html:"The fibre is off, and there is no reserve. Is the second route there?"}],hints:["On r1: <code>interface Gi0/1</code>, <code>shutdown</code>","<code>do show ip route</code> now shows <code>[200/0] via 10.20.0.6</code>.","On pc1: <code>ping -c 1 yard1</code>. The TTL is one less than before."],learnHtml:"A reserve that nobody has tested is only a hope. Switch off the fibre yourself, at a quiet hour, with your hand on the switch.",answer:{cmds:["[r1] interface Gi0/1","[r1] shutdown","[r1] do show ip route static","ping -c 1 yard1"]},titleHtml:"Test the emergency: switch off the fibre at <code>r1</code> (Gi0/1). Then ping <code>yard1</code> from <code>pc1</code>"},{id:"again",after:"cut",title:"The excavator has gone home. Switch the fibre on again. Which way does `r1` take now, all by itself?",type:"simulated_state",condition:"port(r1, eth1, on) && nexthop(r1, 10.20.7.30, 10.20.0.2) && backup(r1, 10.20.7.0/24, 10.20.0.6)",see:{t:"A backup that takes over",id:"s-a-backup-that-takes-over"},near:[{k:"if",cond:"port(r1, eth1, on) && !backup(r1, 10.20.7.0/24, 10.20.0.6)",html:"The reserve is gone. Please leave it in the configuration."}],hints:["<code>no shutdown</code> on the same interface","<code>do show ip route static</code>"],learnHtml:"Switch it on again, and touch nothing else. The better route comes back into the table, and the reserve steps aside.",answer:{cmds:["[r1] no shutdown","[r1] do show ip route static"]},titleHtml:"The excavator has gone home. Switch the fibre on again. Which way does <code>r1</code> take now, all by itself?"},{id:"loop",title:"Ping `10.20.9.9`, a network that was planned and never built. Which message comes back? (The three or four words at the end)",type:"answer_submitted",prompt:"The message",accept:["time to live exceeded","ttl exceeded","time exceeded"],see:{t:"The game of ping-pong",id:"s-the-game-of-ping-pong"},near:[{k:"ans",v:"destination host unreachable",html:"Read the message of the ping again."}],hints:["<code>ping -c 1 10.20.9.9</code>","Then <code>traceroute -n -m 6 10.20.9.9</code>. Two routers appear in turn.","<strong>Time to live exceeded</strong>. The packet flew back and forth until its counter was at 0."],learnHtml:"Somebody planned a network 10.20.9.0/24 behind the yard. r1 already has a route for it, r2 has never heard of it. What happens to a packet for this network?",answer:{v:"time to live exceeded"},titleHtml:"Ping <code>10.20.9.9</code>, a network that was planned and never built. Which message comes back? (The three or four words at the end)"},{id:"nowhere",title:"r1 and r2 throw this packet at each other. End it: on `r2`, send `10.20.9.0/24` to `Null0`",type:"simulated_state",condition:"nexthop(r2, 10.20.9.9, none) && nexthop(r2, 10.20.4.21, 10.20.0.1)",see:{t:"The game of ping-pong",id:"s-the-game-of-ping-pong"},near:[{k:"if",cond:"nexthop(r1, 10.20.9.9, none)",html:"That was r1. It works, too, but the network belongs to the yard. Please do it on r2."}],hints:["On r2, in the configuration mode","The target is not an address, but the interface <code>Null0</code>.","<code>ip route 10.20.9.0 255.255.255.0 Null0</code>"],learnHtml:"r2 sends the packet back, because its default route leads to r1. The network belongs to the yard, so r2 should end it. An exit into nothing is better than a loop.",answer:{cmds:["[r2] ip route 10.20.9.0 255.255.255.0 Null0","ping -c 1 10.20.9.9"]},titleHtml:"r1 and r2 throw this packet at each other. End it: on <code>r2</code>, send <code>10.20.9.0/24</code> to <code>Null0</code>"}],flags:[],quiz:[{id:"q1",prompt:"A router knows 10.20.0.0/16, 10.20.7.0/24 and a default route. Which one is used for 10.20.7.30?",options:["All three in turn, one packet after the other","10.20.0.0/16, because it covers more addresses","The default route","10.20.7.0/24"],correct:3,explanation:"The longest prefix always wins. Metric and distance only count between routes with the same prefix.",promptHtml:"A router knows 10.20.0.0/16, 10.20.7.0/24 and a default route. Which one is used for 10.20.7.30?",optionsHtml:["All three in turn, one packet after the other","10.20.0.0/16, because it covers more addresses","The default route","10.20.7.0/24"],explHtml:"The longest prefix always wins. Metric and distance only count between routes with the same prefix."},{id:"q2",prompt:"Two default routes have the metrics 100 and 600. Which one does Linux take?",options:["Neither","The one with 100","The one with 600","The one that was added last, whatever its metric"],correct:1,explanation:"A metric is a cost. The lower one wins. The other stays as a reserve.",promptHtml:"Two default routes have the metrics 100 and 600. Which one does Linux take?",optionsHtml:["Neither","The one with 100","The one with 600","The one that was added last, whatever its metric"],explHtml:"A metric is a cost. The lower one wins. The other stays as a reserve."},{id:"q3",prompt:"What is a floating static route?",options:["A route over a wireless link that is written automatically","A reserve with a high distance","A route to a ship","A route that changes its target every day"],correct:1,explanation:"It appears in the table only when the better route has gone, because its interface is down.",promptHtml:"What is a floating static route?",optionsHtml:["A route over a wireless link that is written automatically","A reserve with a high distance","A route to a ship","A route that changes its target every day"],explHtml:"It appears in the table only when the better route has gone, because its interface is down."},{id:"q4",prompt:"Requests go over line A, answers come back over line B. When is that a problem?",options:["When a firewall on the way has seen only one half","Always. TCP does not work like this","Never, it only looks untidy","When both lines belong to the same provider"],correct:0,explanation:"Routers do not mind. A stateful firewall that never saw the request takes the answer for an intruder, and drops it.",promptHtml:"Requests go over line A, answers come back over line B. When is that a problem?",optionsHtml:["When a firewall on the way has seen only one half","Always. TCP does not work like this","Never, it only looks untidy","When both lines belong to the same provider"],explHtml:"Routers do not mind. A stateful firewall that never saw the request takes the answer for an intruder, and drops it."},{id:"q5",prompt:"A traceroute shows two routers in turn, again and again. What is that?",options:["A routing loop","A very long line","A broken cable","Two providers that share the work between them"],correct:0,explanation:"Each believes that the other one knows the way. The TTL ends it: without it, the packet would circle for ever.",promptHtml:"A traceroute shows two routers in turn, again and again. What is that?",optionsHtml:["A routing loop","A very long line","A broken cable","Two providers that share the work between them"],explHtml:"Each believes that the other one knows the way. The TTL ends it: without it, the packet would circle for ever."}],groups:[{title:"Your own computer",checks:["get","metric","prefer","host"]},{title:"The way to the yard",checks:["which","remove","back","symmetric"]},{title:"A reserve",checks:["floating","cut","again"]},{title:"Ping-pong",checks:["loop","nowhere"]}],walk:`<ol>
<li><code>ip route get 198.51.100.10</code>: 10.20.4.9</li>
<li><code>ip route</code>: metric 50</li>
<li><code>sudo ip route del default via 10.20.4.9</code>, <code>sudo ip route add default via 10.20.4.9 metric 700</code></li>
<li><code>sudo ip route add 198.51.100.77/32 via 10.20.4.9</code></li>
<li>On r1: <code>enable</code>, <code>show ip route 10.20.7.200</code>: 10.20.0.6</li>
<li><code>configure terminal</code>, <code>no ip route 10.20.7.128 255.255.255.128</code></li>
<li>On yard1: <code>traceroute -n 10.20.4.21</code>: 10.20.0.9</li>
<li>On r2: <code>no ip route 10.20.4.0 255.255.255.0</code></li>
<li>On r1: <code>ip route 10.20.7.0 255.255.255.0 10.20.0.6 200</code></li>
<li><code>interface Gi0/1</code>, <code>shutdown</code>. On pc1: <code>ping -c 1 yard1</code></li>
<li><code>no shutdown</code>, then <code>do show ip route</code></li>
<li><code>ping -c 1 10.20.9.9</code>: Time to live exceeded</li>
<li>On r2: <code>ip route 10.20.9.0 255.255.255.0 Null0</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>In which order a table decides: prefix, distance, metric</li>
<li>How to build a backup line that takes over by itself</li>
<li>What asymmetric ways are, and when they do harm</li>
<li>How a routing loop starts, and how to end it</li>
</ul>
<p>In module 8, lab 10, you have set up routers and written your first static routes. Here you deal with several ways to the same place.</p>
<h2 id="s-ask-the-table">Ask the table</h2>
<p>You do not have to calculate which route wins. Linux tells you:</p>
<pre><code>$ ip route get 198.51.100.10
198.51.100.10 via 10.20.4.9 dev eth0 src 10.20.4.21
</code></pre>
<p>On a router, the same question is <code>show ip route 10.20.7.200</code>. It prints the one entry that is used, and where it comes from.</p>
<h2 id="s-three-questions-in-this-order">Three questions, in this order</h2>
<p>When several routes fit, a table decides like this:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Question</th>
<th>Winner</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>How exact is it?</td>
<td>The <strong>longest prefix</strong>. A /25 beats a /24, and that beats the default route</td>
</tr>
<tr>
<td>2</td>
<td>How trustworthy is the source? (routers)</td>
<td>The lowest <strong>administrative distance</strong></td>
</tr>
<tr>
<td>3</td>
<td>How expensive is the way?</td>
<td>The lowest <strong>metric</strong></td>
</tr>
</tbody></table></div>
<p>The first question decides nearly always. The other two only count between routes with <strong>exactly the same</strong> network and prefix.</p>
<h3 id="s-metric-on-linux">Metric on Linux</h3>
<p>Laptops often have two ways out, cable and wireless, or cable and a mobile modem. Then there are two default routes:</p>
<pre><code>default via 10.20.4.9 dev eth0 metric 50
default via 10.20.4.1 dev eth0 metric 100
</code></pre>
<p>The lower metric wins. A metric cannot be edited, because it is part of the entry. So delete it and add it anew:</p>
<pre><code>sudo ip route del default via 10.20.4.9
sudo ip route add default via 10.20.4.9 metric 700
</code></pre>
<p>This holds until the next restart. To keep it, write it into the network settings of the system (netplan, NetworkManager).</p>
<h3 id="s-a-route-for-a-single-address">A route for a single address</h3>
<p>A prefix of <code>/32</code> means exactly one address. It is the longest possible prefix, so it beats everything else:</p>
<pre><code>sudo ip route add 198.51.100.77/32 via 10.20.4.9
</code></pre>
<p>VPN programs work like this: they add exact routes for the company, and leave the default route alone (<strong>split tunnel</strong>). Malicious programs can do the same. So on a strange computer, always look at the table as well.</p>
<h3 id="s-distance-on-a-router">Distance on a router</h3>
<p>A router can learn the same network from several sources. The <strong>administrative distance</strong> says whom it believes most:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Source</th>
<th>Distance</th>
</tr>
</thead>
<tbody><tr>
<td>Directly connected</td>
<td>0</td>
</tr>
<tr>
<td>Static route</td>
<td>1</td>
</tr>
<tr>
<td>BGP from another provider</td>
<td>20</td>
</tr>
<tr>
<td>OSPF</td>
<td>110</td>
</tr>
<tr>
<td>RIP</td>
<td>120</td>
</tr>
</tbody></table></div>
<p>In the table you see both numbers in brackets: <code>[110/2]</code> is distance 110, metric 2.</p>
<h2 id="s-a-backup-that-takes-over">A backup that takes over</h2>
<p>A static route may have another distance, as a last number. This makes a reserve:</p>
<pre><code>r1(config)# ip route 10.20.7.0 255.255.255.0 10.20.0.2
r1(config)# ip route 10.20.7.0 255.255.255.0 10.20.0.6 200
</code></pre>
<p>As long as the first one is valid, the second does not show up in <code>show ip route</code>, only in the configuration. When the interface of the first line goes down, its route disappears, and the second one takes its place. That is a <strong>floating static route</strong>. When the line is back, everything returns by itself.</p>
<p>Two things to remember:</p>
<ul>
<li><strong>Both</strong> sides need a reserve. Otherwise the requests arrive, and the answers get lost.</li>
<li>The router notices only that its <strong>own</strong> interface is down. If the line breaks somewhere in the middle, the interface may stay up, and the packets disappear. For this, routers test the way with pings, or use a routing protocol. That is the next lab.</li>
</ul>
<p>And test the emergency before it comes, at a quiet hour.</p>
<h2 id="s-there-and-back-on-different-ways">There and back on different ways</h2>
<p>Each router decides for itself. So the answer can take another way than the request. This is an <strong>asymmetric</strong> route. On the internet that is normal. In your own network it leads to riddles:</p>
<ul>
<li>One direction is fast, the other one slow</li>
<li><code>traceroute</code> shows only the way <strong>there</strong>. So also run it from the other side</li>
<li>A <strong>stateful firewall</strong> remembers connections. If it sees only the answers, and never saw a request, it takes them for an intruder</li>
</ul>
<h2 id="s-the-game-of-ping-pong">The game of ping-pong</h2>
<p>r1 sends 10.20.9.0/24 to r2. r2 does not know this network, and its default route leads to r1. So the packet flies back and forth. This is a <strong>routing loop</strong>. Only the TTL ends it:</p>
<pre><code>$ ping -c 1 10.20.9.9
From 10.20.0.2 icmp_seq=1 Time to live exceeded
$ traceroute -n -m 6 10.20.9.9
 2  10.20.0.2
 3  10.20.0.1
 4  10.20.0.2
 5  10.20.0.1
</code></pre>
<p>One packet becomes more than sixty. Whoever sends thousands of them to such an address can fill the line. So whoever is responsible for a network should also say what happens with the parts that do not exist. For this there is an exit that leads nowhere, <strong>Null0</strong>:</p>
<pre><code>r2(config)# ip route 10.20.9.0 255.255.255.0 Null0
</code></pre>
<p>The packets are thrown away at once, and the sender gets <code>Destination Net Unreachable</code>. If you add the network later, its more exact or direct entry wins, and the trap can stay. Providers use the same trick during an attack: the address of a victim is sent to Null0, so that at least the others keep working (<strong>blackholing</strong>).</p>
<h2 id="s-fewer-lines-summaries">Fewer lines: summaries</h2>
<p>Routes with the same next hop can often be put together. 10.20.0.0/24 to 10.20.7.0/24 are eight lines, or one: 10.20.0.0/21. That saves work. But a summary also covers what does not exist, and there you find the next loop. So: summary and Null0 belong together.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://man7.org/linux/man-pages/man8/ip-route.8.html" target="_blank" rel="noopener noreferrer">ip-route(8) manual page</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc1812" target="_blank" rel="noopener noreferrer">RFC 1812, requirements for IP version 4 routers</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3882" target="_blank" rel="noopener noreferrer">RFC 3882, blackhole routing against floods</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"13-ospf-and-bgp",title:"OSPF, BGP and hijacks",summary:"Routers that tell each other the way. Let three of them find a detour by themselves, then watch how one false message leads a part of the internet to the wrong place, and stop it.",track:"core",difficulty:"advanced",estimated_minutes:60,tags:["ospf","bgp","dynamic routing","autonomous system","bgp hijack","rpki"],objectives:["Explain why networks need routing protocols","Read OSPF neighbours and costs","Read an AS path","Recognise a hijack and explain how RPKI stops it"],standards:{mitre_attack:["T1557","T1583"],nist:["SP 800-189"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","r1","r2","r3","isp2","netlab","guide"],open:["terminal","netlab"],banner:!1,notify:{title:"No more routes by hand",body:"ops: the company grows, and nobody wants to write static routes any more. r1 and r2 already speak OSPF. r3 is missing. And our provider asks for help: tonight something strange is going on with the addresses of the ferry company.",icon:"netrt"},files:[{path:"/home/learner/networks.txt",content:`Inside: OSPF, process 1, area 0
===============================
r1 - r2   10.20.0.0/30   radio, slow     Gi0/1 of r1, Gi0/0 of r2
r1 - r3   10.20.0.4/30   fibre           Gi0/2 of r1, Gi0/0 of r3
r3 - r2   10.20.0.8/30   fibre           Gi0/1 of r3, Gi0/2 of r2
Office    10.20.4.0/24   Gi0/0 of r1
Yard      10.20.7.0/24   Gi0/1 of r2

Outside: BGP
============
AS 64500   Harbourline, r1          203.0.113.0/24
AS 64501   Coastnet, isp1           our provider
AS 64502   Northcable, isp2         has given us access to its router tonight
AS 64510   Ferryline, ferry         198.51.100.0/24
AS 64505   ?                        nobody at Northcable remembers this customer

RPKI server of Northcable: 192.0.2.250, port 323
`,age:0}],net:{me:"pc1",roas:[["198.51.100.0/24",24,64510],["203.0.113.0/24",24,64500]],title:"Inside OSPF, outside BGP",about:"On the left is Harbourline, on the right a small piece of the internet. Every router out there belongs to somebody else.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[50,90],ip:"10.20.4.21/24",gw:"10.20.4.1",info:"Your computer",hosts:{"www.ferryline.example":"198.51.100.61",yard1:"10.20.7.30"}},sw1:{type:"switch",at:[140,90],label:""},r1:{type:"router",at:[240,90],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"10.20.0.1/30"},eth2:{ip:"10.20.0.5/30"},eth3:{ip:"192.0.2.2/30"}},nat:{out:"eth3"},routes:[["203.0.113.0/24",null,"Null0",1]],dyn:{ospf:{id:1,nets:[["10.20.0.0","0.0.255.255",0]],passive:[],cost:{}},bgp:{as:64500,nb:{"192.0.2.1":{as:64501}},nets:[]}},info:"The router of the office. AS 64500"},r2:{type:"router",at:[120,330],ifs:{eth0:{ip:"10.20.0.2/30"},eth1:{ip:"10.20.7.1/24"},eth2:{ip:"10.20.0.10/30"}},dyn:{ospf:{id:1,nets:[["10.20.0.0","0.0.255.255",0]],passive:["eth1"],cost:{}}},info:"The router of the yard"},r3:{type:"router",at:[280,250],ifs:{eth0:{ip:"10.20.0.6/30"},eth1:{ip:"10.20.0.9/30"}},info:"The new router in the warehouse"},yard1:{type:"pc",at:[40,400],ip:"10.20.7.30/24",gw:"10.20.7.1",info:"A computer in the yard"},isp1:{type:"router",at:[400,90],ifs:{eth0:{ip:"192.0.2.1/30"},eth1:{ip:"192.0.2.5/30"}},dyn:{bgp:{as:64501,nb:{"192.0.2.2":{as:64500},"192.0.2.6":{as:64502}},nets:["192.0.2.0/30"]}},info:"Coastnet, our provider. AS 64501"},isp2:{type:"router",at:[550,170],ifs:{eth0:{ip:"192.0.2.6/30"},eth1:{ip:"192.0.2.9/30"},eth2:{ip:"192.0.2.13/30"}},dyn:{bgp:{as:64502,nb:{"192.0.2.5":{as:64501},"192.0.2.10":{as:64510},"192.0.2.14":{as:64505}},nets:[]}},info:"Northcable, another provider. AS 64502"},ferry:{type:"router",at:[700,80],ifs:{eth0:{ip:"192.0.2.10/30"},eth1:{ip:"198.51.100.1/24"}},dyn:{bgp:{as:64510,nb:{"192.0.2.9":{as:64502}},nets:["198.51.100.0/24"]}},info:"Ferryline. AS 64510"},www:{type:"server",at:[790,170],ip:"198.51.100.61/24",gw:"198.51.100.1",info:"The web server of the ferry company",services:{ssh:!1,http:{body:`Ferryline. Next ferry: 14:05, pier 2.
`}}},odd5:{type:"router",at:[660,300],ifs:{eth0:{ip:"192.0.2.14/30"},eth1:{ip:"198.51.100.1/25"}},dyn:{bgp:{as:64505,nb:{"192.0.2.13":{as:64502}},nets:[]}},info:"AS 64505. Who is that?"},fake1:{type:"server",at:[780,370],ip:"198.51.100.61/25",gw:"198.51.100.1",info:"A server at AS 64505",services:{ssh:!1,http:{body:`Ferryline. Our bank account has changed! Please sign in.
`}}}},cables:["pc1 sw1:1","sw1:8 r1:eth0",["r1:eth1","r2:eth0",{cat:"fibre",len:60}],["r1:eth2","r3:eth0",{cat:"fibre",len:400}],["r3:eth1","r2:eth2",{cat:"fibre",len:400}],"r2:eth1 yard1",["r1:eth3","isp1:eth0",{cat:"fibre",len:900}],["isp1:eth1","isp2:eth0",{cat:"fibre",len:900}],["isp2:eth1","ferry:eth0",{cat:"fibre",len:900}],["isp2:eth2","odd5:eth0",{cat:"fibre",len:900}],"ferry:eth1 www","odd5:eth1 fake1"],notes:[{at:[10,20],w:320,h:430,text:"Harbourline, OSPF",tone:0},{at:[350,20],w:480,h:410,text:"The internet, BGP",tone:1}],events:[{after:"origin",bgp:{odd5:["198.51.100.0/25"]}}]}},checks:[{id:"neighbour",title:"Which routers has `r1` already met? Type `show ip ospf neighbor` there. How many neighbours are listed?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"OSPF: a map for everybody",id:"s-ospf-a-map-for-everybody"},near:[{k:"ans",v:"2",html:"Two routers are connected. How many does the table list?"}],hints:["On r1: <code>enable</code>, then <code>show ip ospf neighbor</code>","Each line is one neighbour. <code>FULL</code> means that both have the same map.","<strong>1</strong>: only r2. The new router r3 does not speak OSPF yet."],learnHtml:"Before routers share a map, they have to meet. Every ten seconds they say hello at each interface. Look at whom r1 knows. On the map in the Network Lab, it is connected to two routers.",answer:{v:"1"},titleHtml:"Which routers has <code>r1</code> already met? Type <code>show ip ospf neighbor</code> there. How many neighbours are listed?"},{id:"learned",title:"`r1` has learned the way to the yard. In `show ip route`, which two numbers stand in brackets behind 10.20.7.0/24?",type:"answer_submitted",prompt:"For example [1/0]",accept:["[110/2]","110/2","110 2"],see:{t:"The cost",id:"s-the-cost"},near:[{k:"ans",v:"[20/0]",html:"That line has a B, for BGP. Look for the line with O and 10.20.7.0."}],hints:["On r1: <code>show ip route</code>, line 10.20.7.0/24","<code>show ip route ospf</code> shows only what OSPF has learned.","<strong>[110/2]</strong>: 110 is the distance of OSPF, 2 the cost"],learnHtml:"Nobody has written a route to the yard. r1 has calculated it. In front of the line stands an O. The brackets hold two numbers: how much r1 trusts the source, and how expensive the way is.",answer:{v:"[110/2]"},titleHtml:"<code>r1</code> has learned the way to the yard. In <code>show ip route</code>, which two numbers stand in brackets behind 10.20.7.0/24?"},{id:"join",title:"Let `r3` take part: process 1, all networks that begin with 10.20, area 0",type:"simulated_state",condition:"ospfnb(r3, r1) && ospfnb(r3, r2)",see:{t:"OSPF: a map for everybody",id:"s-ospf-a-map-for-everybody"},near:[{k:"cmd",re:"^network .*255\\.255\\.0\\.0",fl:"",html:"That is a normal mask. OSPF wants the wildcard: 0.0.255.255"},{k:"if",cond:"ospf-net && !ospfnb(r3, r1)",html:"Compare the area: all three routers are in area 0."}],hints:["On r3: <code>enable</code>, <code>configure terminal</code>, <code>router ospf 1</code>","All addresses that begin with 10.20: <code>10.20.0.0 0.0.255.255</code>","<code>network 10.20.0.0 0.0.255.255 area 0</code>"],learnHtml:"Now r3. It already has its addresses. Two lines are enough, and it introduces itself. The second value behind <code>network</code> is a wildcard: a zero means that this part must fit.",answer:{cmds:["[r3] enable","[r3] configure terminal","[r3] router ospf 1","[r3] network 10.20.0.0 0.0.255.255 area 0","[r3] end"]},titleHtml:"Let <code>r3</code> take part: process 1, all networks that begin with 10.20, area 0"},{id:"cost",title:"The direct line between `r1` and `r2` is a slow radio link. Give it the cost `50` at `r1` (Gi0/1), so that packets to the yard take the fibre over `r3`",type:"simulated_state",condition:"nexthop(r1, 10.20.7.30, 10.20.0.6) && ospfnb(r1, r2)",see:{t:"The cost",id:"s-the-cost"},near:[{k:"if",cond:"ospf-cost && !nexthop(r1, 10.20.7.30, 10.20.0.6)",html:"Was that the right interface? The radio link is Gi0/1. And r3 has to take part."}],hints:["On r1: <code>configure terminal</code>, <code>interface Gi0/1</code>","<code>ip ospf cost 50</code>","<code>do show ip route ospf</code>: the way to the yard now goes via 10.20.0.6 and costs 3."],learnHtml:"There are two ways to the yard now: directly over the radio link, or over r3 with fibre. OSPF counts only costs, and every line costs 1. So it takes the direct way, although that is slow. Tell it the truth.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] interface Gi0/1","[r1] ip ospf cost 50","[r1] do show ip route ospf"]},titleHtml:"The direct line between <code>r1</code> and <code>r2</code> is a slow radio link. Give it the cost <code>50</code> at <code>r1</code> (Gi0/1), so that packets to the yard take the fibre over <code>r3</code>"},{id:"failover",title:"Now an excavator: switch off Gi0/2 at `r1`, and ping `yard1` from `pc1`. Write no routes",type:"simulated_state",condition:"port(r1, eth2, off) && pinged(pc1, 10.20.7.30) && learned(r1, 10.20.7.0/24)",see:{t:"Routers that talk to each other",id:"s-routers-that-talk-to-each-other"},near:[{k:"if",cond:"port(r1, eth2, off) && !pinged(pc1, 10.20.7.30)",html:"The fibre is off. Now ping yard1 from pc1."}],hints:["On r1: <code>interface Gi0/2</code>, <code>shutdown</code>","The neighbour goes DOWN, and <code>do show ip route ospf</code> shows the old way over 10.20.0.2.","On pc1: <code>ping -c 1 yard1</code>"],learnHtml:"In the last lab you wrote a reserve by hand, on both sides. Here you do nothing. Cut the fibre, and watch the messages in the window of r1.",answer:{cmds:["[r1] interface Gi0/2","[r1] shutdown","[r1] do show ip route ospf","ping -c 1 yard1"]},titleHtml:"Now an excavator: switch off Gi0/2 at <code>r1</code>, and ping <code>yard1</code> from <code>pc1</code>. Write no routes"},{id:"passive",title:"Switch Gi0/2 on again. Then make sure that `r1` does not look for neighbours in the office network, where anybody could answer",type:"simulated_state",condition:"passive(r1, eth0) && ospfnb(r1, r3) && ospfnb(r1, r2) && learned(r2, 10.20.4.0/24)",see:{t:"Not with everybody",id:"s-not-with-everybody"},near:[{k:"if",cond:"passive(r1, eth1) || passive(r1, eth2)",html:"There are routers at this interface. If it is passive, you lose a neighbour. Remove it with <code>no</code>. The office is Gi0/0."},{k:"if",cond:"passive(r1, eth0) && !ospfnb(r1, r3)",html:"The office is quiet. The fibre is still off: <code>interface Gi0/2</code>, <code>no shutdown</code>"}],hints:["On r1: <code>no shutdown</code> on Gi0/2","Then <code>router ospf 1</code> and <code>passive-interface Gi0/0</code>"],learnHtml:"Switch the fibre on again. Then think like an attacker: r1 also says hello in the office network. A laptop with the right program could answer and become a neighbour. So close this ear, but go on announcing the network.",answer:{cmds:["[r1] no shutdown","[r1] router ospf 1","[r1] passive-interface Gi0/0","[r1] end"]},titleHtml:"Switch Gi0/2 on again. Then make sure that <code>r1</code> does not look for neighbours in the office network, where anybody could answer"},{id:"origin",title:"Now outside. Load `http://www.ferryline.example/` on `pc1`, then look at `show ip bgp` on `r1`. Which AS number stands at the end of the path to 198.51.100.0/24?",type:"answer_submitted",prompt:"AS number",accept:["64510","as64510","as 64510"],see:{t:"BGP: the internet",id:"s-bgp-the-internet"},near:[{k:"ans",v:"64501",html:"That is the nearest one, our provider. The owner stands at the end."},{k:"ans",v:"64502",html:"That one is in the middle. The owner stands at the end."}],hints:["On pc1: <code>curl http://www.ferryline.example/</code>. On r1: <code>show ip bgp</code>","The path is in the last column. The i at the end only means that it came from inside of the last AS.","64501 64502 <strong>64510</strong>: at the end stands the ferry company"],learnHtml:"Beyond r1, other rules count. Each organisation has a number, and each route brings the list of numbers on the way. Read the path like a delivery note: who has passed it on, and who was the first?",answer:{v:"64510"},titleHtml:"Now outside. Load <code>http://www.ferryline.example/</code> on <code>pc1</code>, then look at <code>show ip bgp</code> on <code>r1</code>. Which AS number stands at the end of the path to 198.51.100.0/24?"},{id:"hijack",title:"Load the page again. Something has changed! Which new, more exact network does `show ip bgp` on `r1` list now?",type:"answer_submitted",prompt:"Network with prefix",accept:["198.51.100.0/25"],see:{t:"The hijack",id:"s-the-hijack"},near:[{k:"ans",v:"198.51.100.0/24",html:"That is the right one, it was there before. Which one is new?"},{k:"if",cond:"learned(r1, 198.51.100.0/25, B) && typed(/^curl/)",html:"The page asks for a sign-in. Do not trust it, look at the routes."}],hints:["<code>curl http://www.ferryline.example/</code>, then on r1 <code>show ip bgp</code>","There is a line more than before. Compare the prefixes.","<strong>198.51.100.0/25</strong>. It covers 198.51.100.0 to 127, and is more exact than the /24."],learnHtml:"A moment later. The address in the browser is the same, the name is the same, and yet another page comes. DNS is innocent this time. Look at the table of r1 again.",answer:{v:"198.51.100.0/25"},titleHtml:"Load the page again. Something has changed! Which new, more exact network does <code>show ip bgp</code> on <code>r1</code> list now?"},{id:"who",title:"Which AS announces it?",type:"answer_submitted",prompt:"AS number",accept:["64505","as64505","as 64505"],see:{t:"The hijack",id:"s-the-hijack"},near:[{k:"ans",v:"64510",html:"That is the real owner. Who announces the /25?"},{k:"ans",v:"64502",html:"That is the provider that has believed it, and passed it on."}],hints:["The same table, last column of the new line","The origin stands at the end of the path.","64501 64502 <strong>64505</strong>"],learnHtml:"The false route has a path, too, and so a sender. In reality you would now look up the number in a public database, and call the provider in front of it.",answer:{v:"64505"},titleHtml:"Which AS announces it?"},{id:"rpki",title:"Northcable has given you access to `isp2`. Connect its router to the RPKI server (`192.0.2.250`, port 323, refresh 600), so that it refuses invalid routes",type:"simulated_state",condition:"rov(isp2) && nexthop(r1, 198.51.100.61, 192.0.2.1) && !learned(r1, 198.51.100.0/25, B)",see:{t:"What helps",id:"s-what-helps"},near:[{k:"if",cond:"rov(r1) && !rov(isp2)",html:"r1 now refuses the lie, but its provider still believes it. Do the same on isp2."}],hints:["On isp2: <code>enable</code>, <code>configure terminal</code>, <code>router bgp 64502</code>","<code>bgp rpki server tcp 192.0.2.250 port 323 refresh 600</code>"],learnHtml:"You could refuse the route on r1. That would not help: your packets still go to your provider, and he believes the lie. It must be stopped where it comes in. Northcable lets you onto its router. The ferry company has signed who may announce its addresses, and the router only has to look.",answer:{cmds:["[isp2] enable","[isp2] configure terminal","[isp2] router bgp 64502","[isp2] bgp rpki server tcp 192.0.2.250 port 323 refresh 600","[isp2] end"]},titleHtml:"Northcable has given you access to <code>isp2</code>. Connect its router to the RPKI server (<code>192.0.2.250</code>, port 323, refresh 600), so that it refuses invalid routes"},{id:"code",title:"On `isp2`, `show ip bgp` now has a letter in front of each line. Which letter does the false route have?",type:"answer_submitted",prompt:"One letter",accept:["i","invalid"],see:{t:"What helps",id:"s-what-helps"},near:[{k:"ans",v:"v",html:"That is the right route of the ferry company. Look at the /25."},{k:"ans",v:"n",html:"N stands for networks that nobody has signed. Look at the line with /25."}],hints:["On isp2: <code>show ip bgp</code>","Look at the line with 198.51.100.0/25.","<strong>I</strong>, invalid. There is a statement, and neither the AS nor the length fits."],learnHtml:"The router now compares each route with the signed list. Look at the result. In front of each line stands a letter, and the title explains them.",answer:{v:"i"},titleHtml:"On <code>isp2</code>, <code>show ip bgp</code> now has a letter in front of each line. Which letter does the false route have?"},{id:"proof",title:"Load `http://www.ferryline.example/` on `pc1` once more. The right page has to come",type:"simulated_state",condition:"reach(pc1, 198.51.100.61, 80) && typed(/^(curl|wget) .*(ferryline\\.example|198\\.51\\.100\\.61)/) && rov(isp2)",see:{t:"What helps",id:"s-what-helps"},near:[{k:"if",cond:"!rov(isp2)",html:"The false route is still there. First the task before."}],hints:["On pc1, load the page again.","<code>curl http://www.ferryline.example/</code>"],learnHtml:"Without the false route, only the /24 is left, and it leads to the owner. Test it as a visitor.",answer:{cmds:["curl http://www.ferryline.example/"]},titleHtml:"Load <code>http://www.ferryline.example/</code> on <code>pc1</code> once more. The right page has to come"},{id:"own",title:"Last: tell the world about your own addresses. On `r1`, let BGP announce `203.0.113.0/24`",type:"simulated_state",condition:"learned(ferry, 203.0.113.0/24, B)",see:{t:"BGP: the internet",id:"s-bgp-the-internet"},near:[{k:"if",cond:"bgp-net && !learned(ferry, 203.0.113.0/24, B)",html:"Exactly this prefix must be in the table of r1: 203.0.113.0 with the mask 255.255.255.0"}],hints:["On r1: <code>configure terminal</code>, <code>router bgp 64500</code>","This time it is a normal mask, behind the word <code>mask</code>.","<code>network 203.0.113.0 mask 255.255.255.0</code>"],learnHtml:"So far, Harbourline only listens. Tell the world where your own addresses are. r1 already has a route for this network to Null0, because BGP announces only what is in its own table.",answer:{cmds:["[r1] configure terminal","[r1] router bgp 64500","[r1] network 203.0.113.0 mask 255.255.255.0","[r1] end"]},titleHtml:"Last: tell the world about your own addresses. On <code>r1</code>, let BGP announce <code>203.0.113.0/24</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is the advantage of a routing protocol over static routes?",options:["It encrypts the packets","The routers find another way by themselves","It needs no configuration at all, not even addresses","Packets travel faster through the cables"],correct:1,explanation:"When a line fails, the routers tell each other, and calculate anew. Nobody has to get up at night.",promptHtml:"What is the advantage of a routing protocol over static routes?",optionsHtml:["It encrypts the packets","The routers find another way by themselves","It needs no configuration at all, not even addresses","Packets travel faster through the cables"],explHtml:"When a line fails, the routers tell each other, and calculate anew. Nobody has to get up at night."},{id:"q2",prompt:"How does OSPF choose a way?",options:["The one with the highest address","The one with the fewest AS numbers","The one with the lowest sum of costs","The one that was learned first"],correct:2,explanation:"Every interface has a cost, normally calculated from its speed. OSPF adds them up along the way.",promptHtml:"How does OSPF choose a way?",optionsHtml:["The one with the highest address","The one with the fewest AS numbers","The one with the lowest sum of costs","The one that was learned first"],explHtml:"Every interface has a cost, normally calculated from its speed. OSPF adds them up along the way."},{id:"q3",prompt:"What is an autonomous system (AS)?",options:["A country in the root zone","A program that writes static routes by itself at night","A network under one administration, with a number of its own","A router that needs no electricity"],correct:2,explanation:"Providers, large companies and universities have an AS number. BGP connects them.",promptHtml:"What is an autonomous system (AS)?",optionsHtml:["A country in the root zone","A program that writes static routes by itself at night","A network under one administration, with a number of its own","A router that needs no electricity"],explHtml:"Providers, large companies and universities have an AS number. BGP connects them."},{id:"q4",prompt:"Why does a false route with /25 win against the right one with /24?",options:["Because it comes from a larger provider","Because it is more exact","Because it has a shorter AS path","Because it is newer"],correct:1,explanation:"The longest prefix wins, everywhere in the world. That is why hijacks with smaller pieces are so effective.",promptHtml:"Why does a false route with /25 win against the right one with /24?",optionsHtml:["Because it comes from a larger provider","Because it is more exact","Because it has a shorter AS path","Because it is newer"],explHtml:"The longest prefix wins, everywhere in the world. That is why hijacks with smaller pieces are so effective."},{id:"q5",prompt:"What does RPKI prove?",options:["That the contents of a packet are genuine","Which AS may announce a network","That every router on the path is trustworthy and up to date","That a web page is not forged"],correct:1,explanation:"The owner signs who may announce his addresses, and up to which prefix length. Routers refuse announcements that do not fit. The rest of the path is not checked.",promptHtml:"What does RPKI prove?",optionsHtml:["That the contents of a packet are genuine","Which AS may announce a network","That every router on the path is trustworthy and up to date","That a web page is not forged"],explHtml:"The owner signs who may announce his addresses, and up to which prefix length. Routers refuse announcements that do not fit. The rest of the path is not checked."}],groups:[{title:"Inside: OSPF",checks:["neighbour","learned","join","cost","failover","passive"]},{title:"Outside: BGP",checks:["origin","hijack","who","rpki","code","proof","own"]}],walk:`<ol>
<li>On r1: <code>enable</code>, <code>show ip ospf neighbor</code>: 1</li>
<li><code>show ip route</code>: [110/2]</li>
<li>On r3: <code>enable</code>, <code>configure terminal</code>, <code>router ospf 1</code>, <code>network 10.20.0.0 0.0.255.255 area 0</code></li>
<li>On r1: <code>configure terminal</code>, <code>interface Gi0/1</code>, <code>ip ospf cost 50</code></li>
<li><code>interface Gi0/2</code>, <code>shutdown</code>. On pc1: <code>ping -c 1 yard1</code></li>
<li><code>no shutdown</code>, <code>router ospf 1</code>, <code>passive-interface Gi0/0</code></li>
<li><code>curl http://www.ferryline.example/</code>, <code>do show ip bgp</code>: 64510</li>
<li>Again: 198.51.100.0/25</li>
<li>64505</li>
<li>On isp2: <code>configure terminal</code>, <code>router bgp 64502</code>, <code>bgp rpki server tcp 192.0.2.250 port 323 refresh 600</code></li>
<li><code>do show ip bgp</code>: I</li>
<li><code>curl http://www.ferryline.example/</code></li>
<li>On r1: <code>router bgp 64500</code>, <code>network 203.0.113.0 mask 255.255.255.0</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why larger networks use routing protocols</li>
<li>How OSPF finds the cheapest way, and a detour when a line fails</li>
<li>How BGP holds the internet together</li>
<li>How a BGP hijack works, and what helps against it</li>
</ul>
<h2 id="s-routers-that-talk-to-each-other">Routers that talk to each other</h2>
<p>With three networks, static routes are fine. With thirty, nobody can keep them in order, and a broken line at night means that somebody has to get up. With a <strong>routing protocol</strong>, the routers tell each other what they know. The tables are written by themselves.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>OSPF</th>
<th>BGP</th>
</tr>
</thead>
<tbody><tr>
<td>Where</td>
<td>Inside one organisation</td>
<td>Between organisations</td>
</tr>
<tr>
<td>Aim</td>
<td>The cheapest way</td>
<td>The way that fits contracts and politics</td>
</tr>
<tr>
<td>Knows</td>
<td>Every router and every line</td>
<td>For each network, the list of organisations on the way</td>
</tr>
<tr>
<td>Speed</td>
<td>Reacts within seconds</td>
<td>Up to minutes for the whole world</td>
</tr>
<tr>
<td>Trust</td>
<td>All routers belong to us</td>
<td>Neighbours that you have a contract with</td>
</tr>
</tbody></table></div>
<h2 id="s-ospf-a-map-for-everybody">OSPF: a map for everybody</h2>
<p><strong>OSPF</strong> (Open Shortest Path First) works in three steps:</p>
<ol>
<li><strong>Find neighbours.</strong> Every 10 seconds, each router says hello at its interfaces. If it hears nothing for 40 seconds, the neighbour is gone.</li>
<li><strong>Share the map.</strong> Each router describes its lines and networks, and all of them pass these descriptions on. In the end, every router has the same map.</li>
<li><strong>Calculate.</strong> Each one calculates the cheapest way from its own place to every network.</li>
</ol>
<pre><code>r3(config)# router ospf 1
r3(config-router)# network 10.20.0.0 0.0.255.255 area 0
</code></pre>
<p>The number 1 is only the name of the process on this router. <code>network</code> says at which interfaces OSPF is spoken: at all whose address begins with 10.20. The second value is a <strong>wildcard</strong>, so a mask turned round. <strong>Area 0</strong> is the backbone. Small companies need no other area.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>show ip ospf neighbor</code></td>
<td>The neighbours. <code>FULL</code> means that both have the same map</td>
</tr>
<tr>
<td><code>show ip route ospf</code></td>
<td>What has been learned. The letter is <strong>O</strong></td>
</tr>
<tr>
<td><code>show ip ospf interface brief</code></td>
<td>Interfaces and their costs</td>
</tr>
</tbody></table></div>
<h3 id="s-the-cost">The cost</h3>
<p>In <code>[110/2]</code>, 110 is the distance of OSPF, and 2 is the sum of the costs along the way. The cost normally comes from the speed: 100 Mbit/s divided by the speed of the line, and at least 1. So all lines from 100 Mbit/s upwards cost 1, if nobody changes that. A slow line must be made expensive by hand:</p>
<pre><code>r1(config)# interface Gi0/1
r1(config-if)# ip ospf cost 50
</code></pre>
<p>The value counts only for packets that leave through this interface. So set it at both ends of the line.</p>
<h3 id="s-not-with-everybody">Not with everybody</h3>
<p>In the office network, there are no routers, only computers. If r1 says hello there, a computer could answer, pretend to be a router, and tell false ways. So make this interface <strong>passive</strong>. Its network is still announced, but nobody can become a neighbour there:</p>
<pre><code>r1(config-router)# passive-interface Gi0/0
</code></pre>
<p>Between routers, a shared key protects the messages (<strong>authentication</strong>).</p>
<h2 id="s-bgp-the-internet">BGP: the internet</h2>
<p>The internet consists of about 80,000 networks under their own administration: providers, companies, universities. Each of them is an <strong>autonomous system</strong> (<strong>AS</strong>), and has a number. The numbers 64496 to 64511 are reserved for examples like this one.</p>
<p>Between them, routers speak <strong>BGP</strong> (Border Gateway Protocol), over TCP port 179. Neighbours are entered by hand, and each one tells the other: &quot;I can reach these networks, on this way.&quot;</p>
<pre><code>r1# show ip bgp
     Network          Next Hop            Metric LocPrf Weight Path
  *&gt;  198.51.100.0/24  192.0.2.1                             0 64501 64502 64510 i
</code></pre>
<p>The <strong>path</strong> is read from left to right: first our provider 64501, then 64502, and at the end 64510. The last one is the <strong>origin</strong>, the owner of the network. Each AS puts its own number in front when it passes the message on. If a router sees its own number in a path, it refuses it. So there are no loops. Among several paths, the shorter one often wins, but contracts come first.</p>
<p>To announce a network yourself:</p>
<pre><code>r1(config)# router bgp 64500
r1(config-router)# neighbor 192.0.2.1 remote-as 64501
r1(config-router)# network 203.0.113.0 mask 255.255.255.0
</code></pre>
<p>A router only announces what is in its own table with exactly this prefix. If no interface has it, a route to <code>Null0</code> is the usual trick.</p>
<h2 id="s-the-hijack">The hijack</h2>
<p>BGP is as trusting as DNS and ARP. When an AS says &quot;198.51.100.0/25 is here&quot;, its neighbours pass it on. Whether it is true, nobody asks at first.</p>
<p>And a /25 is more exact than a /24. You know the rule: <strong>the longest prefix wins</strong>, on every router in the world. So half of the ferry company&#39;s addresses now lead to a stranger. That is a <strong>BGP hijack</strong>.</p>
<p>Mostly it is a mistake: a typing error, an internal route that got out. Sometimes it is intended: to read traffic, to steal money from users of online currencies, or to send spam from clean addresses. For the victim it looks as if his servers were down, although everything is running.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Sign</th>
<th>Where to look</th>
</tr>
</thead>
<tbody><tr>
<td>Another origin AS for your network</td>
<td>Public services that watch BGP, such as RIPEstat</td>
</tr>
<tr>
<td>A more exact prefix that you did not announce</td>
<td>The same</td>
</tr>
<tr>
<td>Pages with a wrong certificate, or suddenly slow</td>
<td>Your users</td>
</tr>
</tbody></table></div>
<p>HTTPS helps the visitor here: the stranger has the address, but not the certificate. The browser warns.</p>
<h3 id="s-what-helps">What helps</h3>
<ul>
<li><strong>RPKI.</strong> The owner of addresses signs a statement: this network, up to this prefix length, may be announced by this AS. The statement is called <strong>ROA</strong> (route origin authorisation). Routers fetch the checked list from a server and compare:</li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>State</th>
<th>Letter</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Valid</td>
<td>V</td>
<td>Origin and prefix length fit</td>
</tr>
<tr>
<td>Invalid</td>
<td>I</td>
<td>There is a ROA, and this does not fit. Refused</td>
</tr>
<tr>
<td>Not found</td>
<td>N</td>
<td>Nobody has signed anything for it. Still accepted</td>
</tr>
</tbody></table></div>
<ul>
<li><strong>Filters.</strong> A provider should accept from a customer only the networks that belong to him.</li>
<li><strong>Watch</strong> your own networks, and have the telephone numbers of your providers at hand.</li>
</ul>
<p>RPKI checks only the <strong>origin</strong>. A forged path with the right AS at the end is not noticed. And it protects you only if the <strong>others</strong> check: if your provider believes the false route, your packets go to the wrong place, whatever your own router thinks.</p>
<blockquote>
<p>In this lab, OSPF and BGP calculate their result at once, without waiting times and without packets that you could record. The commands and the rules of decision are the real ones.</p>
</blockquote>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc2328" target="_blank" rel="noopener noreferrer">RFC 2328, OSPF Version 2</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4271" target="_blank" rel="noopener noreferrer">RFC 4271, a Border Gateway Protocol 4</a></li>
<li><a href="https://www.ripe.net/about-us/news/youtube-hijacking-a-ripe-ncc-ris-case-study/" target="_blank" rel="noopener noreferrer">RIPE NCC, YouTube hijacking, a case study</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/189/final" target="_blank" rel="noopener noreferrer">NIST SP 800-189, Resilient Interdomain Traffic Exchange</a></li>
</ul>
`,module:"10-dns-routing"},{schema_version:1,id:"14-case-file",title:"Case file: the silent harbour",summary:"At seven in the morning nobody can reach Harbourline, and Harbourline can reach nobody. Six faults in different places, and behind them one visitor in the night. Find them all.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["troubleshooting","dns","dhcp","nat","routing","incident","case"],objectives:["Search for faults in a fixed order","Tell apart faults of DHCP DNS NAT and routing","Compare a running configuration with a backup","Find out from where changes were made"],standards:{mitre_attack:["T1565.001","T1584.002","T1078"],nist:["SP 800-61"],cis:["Control 12","Control 17"]},lesson:"lesson.md",desktop:{machine:"net",apps:["terminal","r1","r2","dns1","ns1","out1","netlab","guide"],open:["terminal"],banner:!1,notify:{title:"Nothing works any more",body:"Mary: customers cannot open our page, the yard is cut off, and I cannot load any page myself. Yesterday evening everything was fine. Please start with ~/calls.txt. I will bring coffee.",icon:"report"},files:[{path:"/home/learner/calls.txt",content:`Calls this morning, Wednesday, 18 November 2026
===============================================
07:02  Mary     No web page opens. Neither inside nor outside
07:05  Tyler    The yard has no connection to the office
07:11  Owen     (customer) Your page www.harbourline.lab does not load
07:14  Lily     The ferry company says that they answered us yesterday at 23:00.
                Nothing has arrived. They got no error, either

How it should be: ~/plan.txt
What the devices wrote during the night: ~/evidence
`,age:0},{path:"/home/learner/plan.txt",content:`Harbourline network, state of 17 November, 18:00
================================================
Office   10.20.4.0/24    r1 = 10.20.4.1     DHCP from r1
Guests   10.20.30.0/24   r1 = 10.20.30.1    DHCP from r1. Guests may only go to the internet
Yard     10.20.7.0/24    r2 = 10.20.7.1
Line     10.20.0.0/30    r1 = 10.20.0.1     r2 = 10.20.0.2 (default route of r2: 10.20.0.1)
Public   203.0.113.16/28 ns1 = 203.0.113.18

DNS server for the office: dns1, 10.20.4.2   (the old one, 10.20.4.3, was switched off in summer)
Public zone harbourline.lab: ns1, copy of every evening in /var/backups
Web page: http://203.0.113.2/ is forwarded by r1 to web01, 10.20.4.20 port 80
Laptop outside, for tests: out1
sudo password on the servers: shellschool
`,age:0},{path:"/home/learner/evidence/r1-syslog.txt",content:`Nov 17 18:04:11 r1: %SYS-5-CONFIG_I: Configured from console by martin on vty0 (10.20.4.22)
Nov 17 22:41:37 r1: %SEC_LOGIN-4-LOGIN_FAILED: Login failed [user: admin] [Source: 10.20.30.15] [localport: 22]
Nov 17 22:41:52 r1: %SEC_LOGIN-4-LOGIN_FAILED: Login failed [user: admin] [Source: 10.20.30.15] [localport: 22]
Nov 17 22:42:06 r1: %SEC_LOGIN-5-LOGIN_SUCCESS: Login Success [user: admin] [Source: 10.20.30.15] [localport: 22]
Nov 17 22:47:19 r1: %SYS-5-CONFIG_I: Configured from console by admin on vty0 (10.20.30.15)
Nov 17 22:58:40 r1: %SYS-5-CONFIG_I: Configured from console by admin on vty0 (10.20.30.15)
`,age:0},{path:"/home/learner/evidence/r2-syslog.txt",content:`Nov 17 22:51:03 r2: %SEC_LOGIN-5-LOGIN_SUCCESS: Login Success [user: admin] [Source: 10.20.0.1] [localport: 22]
Nov 17 22:52:30 r2: %SYS-5-CONFIG_I: Configured from console by admin on vty0 (10.20.0.1)
`,age:0},{path:"/home/learner/evidence/servers-auth.txt",content:`Nov 17 22:54:18 dns1 sshd[2210]: Accepted password for ops from 10.20.30.15 port 41822 ssh2
Nov 17 22:56:02 ns1 sshd[1874]: Accepted password for ops from 10.20.30.15 port 41830 ssh2
`,age:0},{path:"/home/learner/evidence/dhcp.txt",content:`DHCP log of 17 November. The log server reads the bindings of r1 every minute, and adds the name of the device

First seen   IP address     Client-ID            Interface   Device
19:20        10.20.30.12    0152.5400.3a11.04    Gi0/2       paige-phone
21:58        10.20.30.15    0152.5400.7e0c.15    Gi0/2       meeting-tv
23:10        10.20.4.51     0152.5400.21aa.01    Gi0/0       pc1
`,age:0}],net:{me:"pc1",names:{servers:{"ns1.harbourline.lab":{ip:"203.0.113.18"}},zones:{"harbourline.lab":{at:["ns1.harbourline.lab"]}}},title:"Harbourline on Wednesday morning",about:"The map is right. The settings are not.",lock:!0,ports:!0,devices:{pc1:{type:"pc",at:[60,70],dhcp:!0,mac:"52:54:00:21:aa:01",services:{stub:!0},info:"Your computer"},dns1:{type:"server",at:[60,190],ip:"10.20.4.2/24",gw:"10.20.4.1",info:"The name server of the office",services:{dns:{resolver:!0,allow:["10.20.4.0/24","10.20.7.0/24"]}},linux:{world:{admin:!0},stopped:["named"],files:[{path:"/etc/bind/named.conf.options",owner:"root",content:`options {
    directory "/var/cache/bind";

    recursion yes;
    allow-recursion { 10.20.4.0/24; 10.20.7.0/24 };
    allow-transfer { none; };
    dnssec-validation no;
};
`}]}},web01:{type:"server",at:[60,310],ip:"10.20.4.20/24",gw:"10.20.4.1",info:"The web server",services:{http:{body:`Harbourline. Berth plan and contact.
`}}},sw1:{type:"switch",at:[200,190]},r1:{type:"router",at:[340,190],ifs:{eth0:{ip:"10.20.4.1/24"},eth1:{ip:"203.0.113.2/30"},eth2:{ip:"10.20.30.1/24"},eth3:{ip:"10.20.0.1/30"},eth4:{ip:"203.0.113.17/28"}},gw:"203.0.113.1",routes:["10.20.70.0/24 via 10.20.0.2"],nat:{out:"eth1",fwd:[{proto:"tcp",port:80,to:"10.20.4.25",tport:80}]},info:"The router of the office",dhcpd:[{name:"OFFICE",pool:["10.20.4.51","10.20.4.254"],gw:"10.20.4.1",dns:"10.20.4.3",domain:"harbourline.lab"},{name:"GUESTS",pool:["10.20.30.15","10.20.30.254"],gw:"10.20.30.1",dns:"198.51.100.54",domain:"guests.lab"}]},tv1:{type:"pc",at:[340,340],dhcp:!0,mac:"52:54:00:7e:0c:15",info:"The television in the meeting room. It is in the guest network"},r2:{type:"router",at:[200,400],ifs:{eth0:{ip:"10.20.0.2/30"},eth1:{ip:"10.20.7.1/24"}},gw:"10.20.7.254",info:"The router of the yard"},yard1:{type:"pc",at:[60,430],ip:"10.20.7.30/24",gw:"10.20.7.1",info:"The computer of Tyler in the yard"},ns1:{type:"server",at:[480,310],ip:"203.0.113.18/28",gw:"203.0.113.17",info:"The public name server",services:{dns:{transfer:"none",zones:{"harbourline.lab":`; The public zone of Harbourline
$TTL 1h
@       IN SOA  ns1 hostmaster (
                2026111704 ; serial
                2h 1h 2w 5m )
@       IN NS   ns1
@       IN MX   5  mx1.harbour1ine.example.
@       IN MX   10 mail
ns1     IN A    203.0.113.18
mail    IN A    203.0.113.25
www     IN A    203.0.113.2
`}}},linux:{world:{admin:!0},files:[{path:"/var/backups/db.harbourline.lab.2026-11-17",owner:"root",content:`; The public zone of Harbourline
$TTL 1h
@       IN SOA  ns1 hostmaster (
                2026111703 ; serial
                2h 1h 2w 5m )
@       IN NS   ns1
@       IN MX   10 mail
ns1     IN A    203.0.113.18
mail    IN A    203.0.113.25
www     IN A    203.0.113.2
`}]}},isp:{type:"internet",at:[500,120],label:"internet",ifs:{eth0:{ip:"203.0.113.1/30"},eth1:{ip:"203.0.113.129/30"}},routes:["203.0.113.16/28 via 203.0.113.2"]},out1:{type:"laptop",at:[640,190],ip:"203.0.113.130/30",gw:"203.0.113.129",info:"Your laptop outside"}},cables:["pc1 sw1:1","dns1 sw1:2","web01 sw1:3","sw1:8 r1:eth0",["r1:eth1","isp:eth0",{cat:"fibre",len:900}],"r1:eth2 tv1",["r1:eth3","r2:eth0",{cat:"fibre",len:700}],"r1:eth4 ns1","r2:eth1 yard1","isp:eth1 out1"]}},checks:[{id:"split",title:"Begin at your own computer. `ping 198.51.100.10` works, names do not. Which DNS server did `pc1` get from DHCP?",type:"answer_submitted",prompt:"IP address",accept:["10.20.4.3"],see:{t:"When everything is broken",id:"s-when-everything-is-broken"},near:[{k:"ans",v:"10.20.4.2",html:"That is how it should be. What does your computer really use?"},{k:"ans",v:"127.0.0.53",html:"That is the helper on your own computer. Whom does it ask?"}],hints:["<code>resolvectl status</code>","Look at <code>DNS Servers</code>, and compare it with <code>~/plan.txt</code>.","<strong>10.20.4.3</strong>. That is the old server."],learnHtml:"Four calls, and all of them sound different. Begin where you sit. An address answers, a name does not. So the way out is fine, and only names are missing. Whom does your computer ask?",answer:{v:"10.20.4.3"},titleHtml:"Begin at your own computer. <code>ping 198.51.100.10</code> works, names do not. Which DNS server did <code>pc1</code> get from DHCP?"},{id:"pool",title:"This server was switched off in summer. Correct the pool `OFFICE` on `r1`, and fetch the new settings on `pc1`",type:"simulated_state",condition:"poolfor(r1, 10.20.4.99, 10.20.4.1, 10.20.4.2) && dnsis(pc1, 10.20.4.2)",see:{t:"Which service is to blame?",id:"s-which-service-is-to-blame"},near:[{k:"if",cond:"poolfor(r1, 10.20.4.99, 10.20.4.1, 10.20.4.2) && !dnsis(pc1, 10.20.4.2)",html:"The pool is right. pc1 still has the old values: <code>sudo dhclient -v eth0</code>"},{k:"if",cond:"typed(/^sudo resolvectl dns/)",html:"That helps only this computer, and only until tomorrow. Correct the pool on r1."}],hints:["On r1: <code>enable</code>, <code>show running-config</code>. The pool is called OFFICE.","<code>configure terminal</code>, <code>ip dhcp pool OFFICE</code>, <code>dns-server 10.20.4.2</code>","On pc1: <code>sudo dhclient -v eth0</code>"],learnHtml:"Nobody typed this into your computer. It came from DHCP, and so to all the others in the office. Correct it at the source, or everybody will get the wrong value again tomorrow.",answer:{cmds:["[r1] enable","[r1] configure terminal","[r1] ip dhcp pool OFFICE","[r1] dns-server 10.20.4.2","[r1] exit","sudo dhclient -v eth0"]},titleHtml:"This server was switched off in summer. Correct the pool <code>OFFICE</code> on <code>r1</code>, and fetch the new settings on <code>pc1</code>"},{id:"conf",title:"Still no names. On `dns1`, the service `named` does not start. In which line of `/etc/bind/named.conf.options` is the mistake?",type:"answer_submitted",prompt:"Line number",accept:["5","line 5","five"],see:{t:"Compare with a witness",id:"s-compare-with-a-witness"},near:[{k:"ans",v:"6",html:"The program points to the place where it noticed. Read the number behind the file name."}],hints:["On dns1: <code>sudo systemctl start named</code> fails. The journal tells you why.","<code>sudo named-checkconf</code> says it shorter: file, line, reason.","Line <strong>5</strong>: a semicolon is missing before the closing brace."],learnHtml:"The right server is asked now, and it says <code>connection refused</code>. So the computer is on, and the program is not. Try to start it, and ask why it refuses.",answer:{v:"5"},titleHtml:"Still no names. On <code>dns1</code>, the service <code>named</code> does not start. In which line of <code>/etc/bind/named.conf.options</code> is the mistake?"},{id:"named",title:"Repair the line, start `named`, and look up `www.ferryline.example` on `pc1`",type:"simulated_state",condition:"named(dns1) && asked(dns1, www.ferryline.example) && knows(pc1, www.ferryline.example, 198.51.100.61)",see:{t:"Compare with a witness",id:"s-compare-with-a-witness"},near:[{k:"if",cond:"typed(/named-checkconf/) && !named(dns1)",html:"No more errors? Then <code>sudo systemctl start named</code>"},{k:"if",cond:"named(dns1) && !asked(dns1, www.ferryline.example)",html:"The service runs. Test it on pc1: <code>dig www.ferryline.example</code>"}],hints:["<code>sudo nano /etc/bind/named.conf.options</code>: <code>{ 10.20.4.0/24; 10.20.7.0/24; };</code>","<code>sudo named-checkconf</code> must say nothing. Then <code>sudo systemctl start named</code>","On pc1: <code>resolvectl flush-caches</code>, then <code>dig www.ferryline.example</code>"],learnHtml:"In these files, every address in braces ends with a semicolon, also the last one. One sign, and a whole company has no names.",answer:{cmds:["[dns1] sudo sed -i 's|10.20.7.0/24 }|10.20.7.0/24; }|' /etc/bind/named.conf.options","[dns1] sudo named-checkconf","[dns1] sudo systemctl start named","resolvectl flush-caches","dig www.ferryline.example"]},titleHtml:"Repair the line, start <code>named</code>, and look up <code>www.ferryline.example</code> on <code>pc1</code>"},{id:"mail",title:"Now the lost mail. Ask `ns1` (203.0.113.18) for the `mx` records of `harbourline.lab`. Which server gets our mail first?",type:"answer_submitted",prompt:"Name of the server",accept:["mx1.harbour1ine.example","mx1.harbour1ine.example.","5 mx1.harbour1ine.example."],see:{t:"Mail that nobody misses",id:"s-mail-that-nobody-misses"},near:[{k:"ans",v:"mail.harbourline.lab",html:"That one has the number 10. Who comes before it?"},{k:"ans",v:"harbourline.lab",html:"Read the name of the server completely."}],hints:["The type is <code>mx</code>, the lowest number wins.","<code>dig @203.0.113.18 harbourline.lab mx +short</code>","<strong>mx1.harbour1ine.example</strong>, with the number 5"],learnHtml:"Lily&#39;s mail did not come back with an error. So somebody has taken it. The world finds our mail server through DNS, in the public zone on ns1. Ask that server directly.",answer:{v:"mx1.harbour1ine.example"},titleHtml:"Now the lost mail. Ask <code>ns1</code> (203.0.113.18) for the <code>mx</code> records of <code>harbourline.lab</code>. Which server gets our mail first?"},{id:"restore",title:"Look at the name twice: a 1 in place of an l. On `ns1`, bring the zone back to the state of the backup, with a serial number that is higher than the forged one",type:"simulated_state",condition:"zoneno(ns1, harbourline.lab, MX, 5 mx1.harbour1ine.example) && zonehas(ns1, harbourline.lab, MX, 10 mail.harbourline.lab) && zonehas(ns1, www.harbourline.lab, A, 203.0.113.2) && serial(ns1, harbourline.lab, 2026111705)",see:{t:"Compare with a witness",id:"s-compare-with-a-witness"},near:[{k:"if",cond:"zoneno(ns1, harbourline.lab, MX, 5 mx1.harbour1ine.example) && !serial(ns1, harbourline.lab, 2026111705)",html:"The false line is gone. The serial must be higher than the forged one, 2026111704."},{k:"cmd",re:"^sudo cp .*backups",fl:"",html:"Good idea. But the backup has an older serial number. Raise it to 2026111705 before you reload."}],hints:["On ns1: <code>diff /var/backups/db.harbourline.lab.2026-11-17 /etc/bind/db.harbourline.lab</code>","Delete the line with <code>MX 5</code>, or copy the backup over the file.","The serial has to be 2026111705 or higher. Then <code>sudo rndc reload harbourline.lab</code>"],learnHtml:"The name is made to be overlooked. On ns1 there is a copy of the zone from yesterday evening. Compare both files, so that you do not miss a second change. Then remove what does not belong there.",answer:{cmds:["[ns1] diff /var/backups/db.harbourline.lab.2026-11-17 /etc/bind/db.harbourline.lab","[ns1] sudo sed -i -e '/harbour1ine/d' -e 's/2026111704/2026111705/' /etc/bind/db.harbourline.lab","[ns1] sudo rndc reload harbourline.lab"]},titleHtml:"Look at the name twice: a 1 in place of an l. On <code>ns1</code>, bring the zone back to the state of the backup, with a serial number that is higher than the forged one"},{id:"linger",title:"Other mail servers may still remember the false record. For how many seconds at most?",type:"answer_submitted",prompt:"Seconds",accept:["3600","1 hour","one hour"],see:{t:"Mail that nobody misses",id:"s-mail-that-nobody-misses"},near:[{k:"ans",v:"300",html:"That is the last number of the SOA record, for names that do not exist."}],hints:["The TTL stands in the second column of the answer.","<code>dig @203.0.113.18 harbourline.lab mx</code>","<strong>3600</strong> seconds, one hour"],learnHtml:"The zone is clean. But every mail server that has asked during the night still remembers the wrong line. The ferry company should wait that long, or better: call them.",answer:{v:"3600"},titleHtml:"Other mail servers may still remember the false record. For how many seconds at most?"},{id:"web",title:"The web page. From `out1`, `http://203.0.113.2/` does not answer. Repair the port forwarding on `r1`",type:"simulated_state",condition:'reach(out1, 203.0.113.2, 80) && devLike(r1, /"to":"10\\.20\\.4\\.20"/) && !devLike(r1, /"to":"10\\.20\\.4\\.25"/)',see:{t:"Which service is to blame?",id:"s-which-service-is-to-blame"},near:[{k:"if",cond:"nat-unforward && !nat-forward",html:"The false line is gone. Now write the right one, to 10.20.4.20."}],hints:["On r1: <code>show running-config</code>, the line with <code>static tcp</code>. Compare the address with the plan.","Remove it with <code>no</code> in front: <code>no ip nat inside source static tcp 10.20.4.25 80 interface Gi0/1 80</code>","<code>ip nat inside source static tcp 10.20.4.20 80 interface Gi0/1 80</code>. On out1: <code>curl http://203.0.113.2/</code>"],learnHtml:"Owen cannot open the page. Inside, web01 works. So test from where Owen is: outside. The name leads to 203.0.113.2, and that is r1. It should pass port 80 on to web01.",answer:{cmds:["[r1] no ip nat inside source static tcp 10.20.4.25 80 interface Gi0/1 80","[r1] ip nat inside source static tcp 10.20.4.20 80 interface Gi0/1 80","[out1] curl http://203.0.113.2/"]},titleHtml:"The web page. From <code>out1</code>, <code>http://203.0.113.2/</code> does not answer. Repair the port forwarding on <code>r1</code>"},{id:"there",title:"The yard. Compare the routes of `r1` with the plan, and correct the way to `10.20.7.0/24`",type:"simulated_state",condition:"nexthop(r1, 10.20.7.30, 10.20.0.2) && noroute(r1, 10.20.70.0/24)",see:{t:"Which service is to blame?",id:"s-which-service-is-to-blame"},near:[{k:"if",cond:"nexthop(r1, 10.20.7.30, 10.20.0.2) && !noroute(r1, 10.20.70.0/24)",html:"The right route is there. Now remove the wrong one, 10.20.70.0."}],hints:["On r1: <code>do show ip route static</code>. Which network is meant?","<code>no ip route 10.20.70.0 255.255.255.0</code>","<code>ip route 10.20.7.0 255.255.255.0 10.20.0.2</code>"],learnHtml:"Tyler has no connection. Follow a packet from your side: it goes out to the internet, where it has no business. So r1 does not know the yard. Somebody has only changed one digit.",answer:{cmds:["[r1] no ip route 10.20.70.0 255.255.255.0","[r1] ip route 10.20.7.0 255.255.255.0 10.20.0.2"]},titleHtml:"The yard. Compare the routes of <code>r1</code> with the plan, and correct the way to <code>10.20.7.0/24</code>"},{id:"back",title:"Now the way back on `r2`. At the end, `pc1` has to reach `yard1` (10.20.7.30)",type:"simulated_state",condition:"gw(r2, 10.20.0.1) && pinged(pc1, 10.20.7.30)",see:{t:"Which service is to blame?",id:"s-which-service-is-to-blame"},near:[{k:"if",cond:"gw(r2, 10.20.0.1) && !pinged(pc1, 10.20.7.30)",html:"The route is right. Test it from pc1: <code>ping -c 1 10.20.7.30</code>"}],hints:["On r2: <code>enable</code>, <code>show ip route</code>. Where does the default route lead?","Nobody has the address 10.20.7.254. Remove this route, and write the one from the plan.","<code>no ip route 0.0.0.0 0.0.0.0 10.20.7.254</code>, <code>ip route 0.0.0.0 0.0.0.0 10.20.0.1</code>. On pc1: <code>ping -c 1 10.20.7.30</code>"],learnHtml:"The packet arrives now, and no answer comes. You know this. r2 has to send the answer to r1, and it does something else.",answer:{cmds:["[r2] enable","[r2] show ip route","[r2] configure terminal","[r2] no ip route 0.0.0.0 0.0.0.0 10.20.7.254","[r2] ip route 0.0.0.0 0.0.0.0 10.20.0.1","ping -c 1 10.20.7.30"]},titleHtml:"Now the way back on <code>r2</code>. At the end, <code>pc1</code> has to reach <code>yard1</code> (10.20.7.30)"},{id:"source",title:"Six faults in one night are no accident. From which address was `r1` changed after 22:00? Look into `~/evidence`",type:"answer_submitted",prompt:"IP address",accept:["10.20.30.15"],see:{t:"Who was here?",id:"s-who-was-here"},near:[{k:"ans",v:"10.20.4.22",html:"That was Martin at 18:04, and at that time everything was fine."},{k:"ans",v:"10.20.0.1",html:"That is r1 itself. The visitor jumped on from there to r2. Where did the visit to r1 come from?"}],hints:["<code>cat ~/evidence/r1-syslog.txt</code>","<code>CONFIG_I</code> means that somebody has changed the configuration. Look at the time and the address in brackets.","<strong>10.20.30.15</strong>. Before, there were two wrong passwords, and the third one fitted."],learnHtml:"Everything runs again. Mary asks for the invoice of the electrician. But this was no electrician: a wrong server, a broken file, a forged name, three false addresses. The devices have written a diary.",answer:{v:"10.20.30.15"},titleHtml:"Six faults in one night are no accident. From which address was <code>r1</code> changed after 22:00? Look into <code>~/evidence</code>"},{id:"device",title:"Which device had this address in the night? Its name is in the DHCP log",type:"answer_submitted",prompt:"Name of the device",accept:["meeting-tv","tv1","meeting tv"],see:{t:"Who was here?",id:"s-who-was-here"},near:[{k:"ans",v:"paige-phone",html:"That one had the address 10.20.30.12."}],hints:["<code>cat ~/evidence/dhcp.txt</code>","The name stands in the last column.","<strong>meeting-tv</strong>, the television in the meeting room. Somebody has used it as a bridge."],learnHtml:"10.20.30.15 is in the guest network. Which device was it on that evening? DHCP knows, because it gave out the address.",answer:{v:"meeting-tv"},titleHtml:"Which device had this address in the night? Its name is in the DHCP log"},{id:"close",title:"Guests may only go to the internet. On `r1`, refuse everything from Gi0/2 to `10.20.0.0/16`, and allow the rest",type:"simulated_state",condition:"noreach(tv1, 10.20.4.20, 80) && noreach(tv1, 10.20.30.1) && noreach(tv1, 10.20.4.1) && reach(tv1, 198.51.100.10)",see:{t:"Close the door",id:"s-close-the-door"},near:[{k:"if",cond:"noreach(tv1, 10.20.4.1) && noreach(tv1, 198.51.100.10)",html:"Now guests get nowhere. The second line is missing: <code>permit ip any any</code>"},{k:"if",cond:"acl && !acl-on",html:"The list is written. It works only at an interface: <code>interface Gi0/2</code>, <code>ip access-group GUESTS in</code>"}],hints:["On r1: <code>ip access-list extended GUESTS</code>, <code>deny ip any 10.20.0.0 0.0.255.255</code>, <code>permit ip any any</code>","Then <code>exit</code>, <code>interface Gi0/2</code>, <code>ip access-group GUESTS in</code>","Test on tv1: <code>ping -c 1 10.20.4.1</code> must fail, <code>ping -c 1 198.51.100.10</code> must work."],learnHtml:"A television has no business on a router. In the plan it says: guests may only go to the internet. Nobody ever set that up. Two lines, and the order counts.",answer:{cmds:["[r1] ip access-list extended GUESTS","[r1] deny ip any 10.20.0.0 0.0.255.255","[r1] permit ip any any","[r1] exit","[r1] interface Gi0/2","[r1] ip access-group GUESTS in","[r1] end","[r1] write memory"]},titleHtml:"Guests may only go to the internet. On <code>r1</code>, refuse everything from Gi0/2 to <code>10.20.0.0/16</code>, and allow the rest"},{id:"report",title:"Write a short report into `~/report.txt`. It must name the address of the intruder, the false mail server, and what you have changed",type:"simulated_state",condition:"has(/home/learner/report.txt, /10\\.20\\.30\\.15/) && has(/home/learner/report.txt, /harbour1ine/i) && has(/home/learner/report.txt, /(\\S+\\s+){12,}/)",see:{t:"The report",id:"s-the-report"},near:[{k:"if",cond:"exists(/home/learner/report.txt) && !has(/home/learner/report.txt, /harbour1ine/i)",html:"The false mail server is missing. The ferry company has to know its name."},{k:"if",cond:"exists(/home/learner/report.txt) && !has(/home/learner/report.txt, /10\\.20\\.30\\.15/)",html:"From where did the intruder come? Name the address."}],hints:["<code>nano ~/report.txt</code>. Save with Ctrl+O, leave with Ctrl+X.","It has to contain the address 10.20.30.15 and the false mail server mx1.harbour1ine.example.","One sentence for each fault that you have repaired is enough."],learnHtml:"Mary needs something that she can give to the insurance and to the ferry company. Short sentences, facts, times. What happened, how did it come about, what have you done?",answer:{cmds:['echo "On 17 November at 22:42, somebody signed in to r1 from 10.20.30.15 (meeting-tv) with a guessed password. The same address signed in to dns1 and ns1. Changed were the DNS server in DHCP, the settings of dns1, two routes, the port forwarding and the MX record of our zone. Mail went to mx1.harbour1ine.example. All settings are restored, and guests can no longer reach the router. Open: new passwords, examine the television." > ~/report.txt']},titleHtml:"Write a short report into <code>~/report.txt</code>. It must name the address of the intruder, the false mail server, and what you have changed"}],flags:[],quiz:[{id:"q1",prompt:"`ping 198.51.100.10` works, no name can be resolved. Which of these can you rule out?",options:["A mistake in the settings of the resolver","A name server that does not run","A wrong DNS server from DHCP","A broken default route"],correct:3,explanation:"The ping has left the network and come back. So address, gateway, routes and NAT are fine.",promptHtml:"<code>ping 198.51.100.10</code> works, no name can be resolved. Which of these can you rule out?",optionsHtml:["A mistake in the settings of the resolver","A name server that does not run","A wrong DNS server from DHCP","A broken default route"],explHtml:"The ping has left the network and come back. So address, gateway, routes and NAT are fine."},{id:"q2",prompt:"Why did nobody notice the forged MX record?",options:["Senders got no error, because a server accepted the mail","Mail servers do not write logs","The name server was switched off","MX records are secret"],correct:0,explanation:"The false server took every message with a friendly OK. From there, it could even be passed on, so that nothing is missing.",promptHtml:"Why did nobody notice the forged MX record?",optionsHtml:["Senders got no error, because a server accepted the mail","Mail servers do not write logs","The name server was switched off","MX records are secret"],explHtml:"The false server took every message with a friendly OK. From there, it could even be passed on, so that nothing is missing."},{id:"q3",prompt:"You restore a zone from the backup. What do you have to watch?",options:["The file needs another name","The serial number must be higher than the last one","The backup must be exactly one day old","All clients have to be restarted before anybody can use the zone"],correct:1,explanation:"Otherwise the secondary servers keep the forged version, because it has the higher number.",promptHtml:"You restore a zone from the backup. What do you have to watch?",optionsHtml:["The file needs another name","The serial number must be higher than the last one","The backup must be exactly one day old","All clients have to be restarted before anybody can use the zone"],explHtml:"Otherwise the secondary servers keep the forged version, because it has the higher number."},{id:"q4",prompt:"A television in the meeting room could change the router. What was the real mistake?",options:["Guests could reach the administration, with a guessable password","The router had too many interfaces","Televisions should not get addresses from DHCP","The television was too old"],correct:0,explanation:"Two weaknesses together. Separate the networks, allow administration only from a few addresses, and use strong passwords or keys.",promptHtml:"A television in the meeting room could change the router. What was the real mistake?",optionsHtml:["Guests could reach the administration, with a guessable password","The router had too many interfaces","Televisions should not get addresses from DHCP","The television was too old"],explHtml:"Two weaknesses together. Separate the networks, allow administration only from a few addresses, and use strong passwords or keys."},{id:"q5",prompt:"What do you do before you repair things after an intrusion?",options:["Send a mail to all customers with the details of the fault","Save logs and settings","Restart everything","Change the names of all servers"],correct:1,explanation:"A restart or a repair destroys traces. Copy first, then repair, and write down every step with the time.",promptHtml:"What do you do before you repair things after an intrusion?",optionsHtml:["Send a mail to all customers with the details of the fault","Save logs and settings","Restart everything","Change the names of all servers"],explHtml:"A restart or a repair destroys traces. Copy first, then repair, and write down every step with the time."}],groups:[{title:"Your own computer first",checks:["split","pool","conf","named"]},{title:"What the world sees",checks:["mail","restore","linger","web"]},{title:"The yard",checks:["there","back"]},{title:"Who was here?",checks:["source","device","close","report"]}],walk:`<ol>
<li><code>resolvectl status</code>: 10.20.4.3</li>
<li>On r1: <code>ip dhcp pool OFFICE</code>, <code>dns-server 10.20.4.2</code>. On pc1: <code>sudo dhclient -v eth0</code></li>
<li>On dns1: <code>sudo named-checkconf</code>: line 5</li>
<li><code>sudo nano /etc/bind/named.conf.options</code>, a semicolon after the second address, <code>sudo systemctl start named</code>. On pc1: <code>resolvectl flush-caches</code>, <code>dig www.ferryline.example</code></li>
<li><code>dig @203.0.113.18 harbourline.lab mx</code>: mx1.harbour1ine.example</li>
<li>On ns1: delete the line, serial 2026111705, <code>sudo rndc reload</code></li>
<li>The TTL is 3600 seconds</li>
<li>On r1: <code>no ip nat inside source static tcp 10.20.4.25 80 interface Gi0/1 80</code>, then the same without <code>no</code> and with 10.20.4.20</li>
<li><code>no ip route 10.20.70.0 255.255.255.0</code>, <code>ip route 10.20.7.0 255.255.255.0 10.20.0.2</code></li>
<li>On r2: <code>no ip route 0.0.0.0 0.0.0.0 10.20.7.254</code>, <code>ip route 0.0.0.0 0.0.0.0 10.20.0.1</code>. On pc1: <code>ping -c 1 10.20.7.30</code></li>
<li><code>grep CONFIG_I ~/evidence/r1-syslog.txt</code>: 10.20.30.15</li>
<li><code>grep 10.20.30.15 ~/evidence/dhcp.txt</code>: meeting-tv</li>
<li>On r1: the access list GUESTS</li>
<li><code>nano ~/report.txt</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to search when everything is broken at the same time</li>
<li>How to tell apart faults of DHCP, DNS, NAT and routing</li>
<li>How to use a backup and a plan as witnesses</li>
<li>How to find out who was there</li>
</ul>
<p>This lab puts the whole module together. There is one new idea in it: when many things break in one night, look for the reason behind the reasons.</p>
<h2 id="s-when-everything-is-broken">When everything is broken</h2>
<p>&quot;Nothing works&quot; is never one fault. Do not try to understand all of it at once. Take <strong>one</strong> question, from <strong>one</strong> place, and go through it in a fixed order. Only when it is answered, take the next one.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Question</th>
<th>Test</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Do I have an address, a gateway, a DNS server?</td>
<td><code>ip a</code>, <code>ip r</code>, <code>resolvectl status</code></td>
</tr>
<tr>
<td>2</td>
<td>Do I reach my gateway?</td>
<td><code>ping 10.20.4.1</code></td>
</tr>
<tr>
<td>3</td>
<td>Do I get out?</td>
<td><code>ping 198.51.100.10</code>, an address and not a name</td>
</tr>
<tr>
<td>4</td>
<td>Do I get names?</td>
<td><code>dig NAME</code>, and <code>dig @SERVER NAME</code></td>
</tr>
<tr>
<td>5</td>
<td>Does the service answer?</td>
<td><code>curl</code>, <code>nc -zv HOST PORT</code></td>
</tr>
<tr>
<td>6</td>
<td>Does it work from <strong>outside</strong>, too?</td>
<td>The same from another place</td>
</tr>
</tbody></table></div>
<p>Between step 3 and 4 lies the most useful line of all. If an address answers and a name does not, then cable, address, gateway, routes and NAT are fine, and you only have to look at names.</p>
<h3 id="s-which-service-is-to-blame">Which service is to blame?</h3>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>Think of</th>
</tr>
</thead>
<tbody><tr>
<td>Address begins with 169.254</td>
<td>DHCP does not answer</td>
</tr>
<tr>
<td>Good address, wrong gateway or DNS server</td>
<td>DHCP answers, with wrong settings. Or a stranger answers</td>
</tr>
<tr>
<td><code>connection refused</code> from the DNS server</td>
<td>The computer is on, the service is not</td>
</tr>
<tr>
<td><code>timed out</code> from the DNS server</td>
<td>The computer is off, or the way is blocked</td>
</tr>
<tr>
<td><code>SERVFAIL</code></td>
<td>The server works, but cannot find out</td>
</tr>
<tr>
<td>Wrong answer</td>
<td>A forged record, an old cache, the hosts file</td>
</tr>
<tr>
<td>Inside it works, outside it does not</td>
<td>NAT, port forwarding, public DNS</td>
</tr>
<tr>
<td><code>Destination Net Unreachable</code>, or the traceroute goes to the internet</td>
<td>A missing route</td>
</tr>
<tr>
<td>The ping arrives, no answer comes back</td>
<td>The way back</td>
</tr>
</tbody></table></div>
<h2 id="s-compare-with-a-witness">Compare with a witness</h2>
<p>You do not have to know by heart how it should be. Look for something that remembers:</p>
<ul>
<li><strong>The plan.</strong> Go through it line by line, next to <code>show running-config</code>.</li>
<li><strong>The backup.</strong> <code>diff OLD NEW</code> shows only the lines that are different. <code>&lt;</code> stands for the first file, <code>&gt;</code> for the second.</li>
<li><strong>The check program.</strong> <code>named-checkconf</code>, <code>named-checkzone</code>: they find in a second what you would search for an hour.</li>
</ul>
<pre><code>$ diff /var/backups/db.harbourline.lab.2026-11-17 /etc/bind/db.harbourline.lab
6a7
&gt; @       IN MX   5  mx1.some-host.example.
</code></pre>
<h2 id="s-mail-that-nobody-misses">Mail that nobody misses</h2>
<p>A forged MX record is a quiet attack. The lowest number wins, so a new line with 5 beats the old one with 10. All mail to the company goes to the stranger first. His server says OK, reads everything, and often passes it on. Nobody gets an error message.</p>
<p>Often the name of such a server looks familiar: <code>harbour1ine</code> with a 1, <code>rn</code> in place of <code>m</code>. Read names letter by letter, or copy them into a program that compares them.</p>
<p>After the repair, the old record lives on in the caches, for as long as its TTL allows. So also tell your partners.</p>
<p>When you restore a zone, take the old contents, but <strong>never the old serial number</strong>. It has to be higher than the forged one. Otherwise secondary servers keep the forged version.</p>
<h2 id="s-who-was-here">Who was here?</h2>
<p>Now to the reason behind the reasons. Devices write down who signs in and who changes something:</p>
<pre><code>r1: %SEC_LOGIN-5-LOGIN_SUCCESS: Login Success [user: admin] [Source: 10.20.30.15] [localport: 22]
r1: %SYS-5-CONFIG_I: Configured from console by admin on vty0 (10.20.30.15)
</code></pre>
<p>An address is not yet a device, because DHCP changes them. So take address <strong>and</strong> time, and look into the DHCP log. There you find the MAC address and often a name.</p>
<p>If you suspect an intrusion, save logs and settings <strong>before</strong> you repair. Best on another computer, because an intruder deletes traces where he can. Write down what you do, and when.</p>
<h2 id="s-close-the-door">Close the door</h2>
<p>Two weaknesses came together here. A guest network that reaches the administration of the router, and a password that could be guessed.</p>
<ul>
<li><strong>Separate.</strong> Guests may go to the internet, and nowhere else. On r1 with an access list at the interface of the guests:</li>
</ul>
<pre><code>r1(config)# ip access-list extended GUESTS
r1(config-ext-nacl)# deny ip any 10.20.0.0 0.0.255.255
r1(config-ext-nacl)# permit ip any any
r1(config-ext-nacl)# exit
r1(config)# interface Gi0/2
r1(config-if)# ip access-group GUESTS in
</code></pre>
<ul>
<li><strong>Administration only from inside</strong>, from a few addresses, and with keys or strong passwords.</li>
<li><strong>Logs to another computer</strong>, and a message when somebody changes the configuration at night.</li>
<li><strong>Televisions, cameras and printers</strong> are computers, too. They need updates, and a network of their own.</li>
</ul>
<h2 id="s-the-report">The report</h2>
<p>Whoever was not there must understand it. Five points are enough: what was noticed and when, what was the cause, what have you changed, what remains open, what should be done so that it does not happen again. Facts and assumptions stand apart from each other.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61, Incident Response Recommendations</a></li>
<li><a href="https://attack.mitre.org/techniques/T1584/002/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK T1584.002, compromise infrastructure: DNS server</a></li>
<li><a href="https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices" target="_blank" rel="noopener noreferrer">CISA, securing network infrastructure devices</a></li>
</ul>
`,module:"10-dns-routing"}]};export{o as default};
