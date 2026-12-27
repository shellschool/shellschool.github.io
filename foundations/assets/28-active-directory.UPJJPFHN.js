import"./chunk.JYSITELL.js";var o={id:"28-active-directory",number:28,title:"Active Directory",tagline:"The one place that decides who may sign in, and what every computer in a company does.",skills:["Users groups and OUs","Domain controllers","Group Policy","Kerberos and NTLM","DNS and sites","Shares and NTFS","PowerShell for AD","Entra ID","Protecting a domain"],summary:"Almost every company runs a Windows domain, and almost every attacker looks for it. You look after the domain of a small shipping firm, first with the consoles and PowerShell, then with the eyes of an attacker, and at the end you find out what happened to it one night.",qc:[18,18,18,13,9,9,5],labs:[{schema_version:1,id:"01-why-a-directory",title:"Why a company needs a directory",summary:"One laptop keeps its own list of accounts. A company needs one list for everybody. Look at both, and see what happens when somebody leaves.",track:"core",difficulty:"beginner",estimated_minutes:35,tags:["active directory","directory","accounts","workgroup","domain"],objectives:["Explain what a directory service is","Compare a workgroup with a domain","Find an object and read its attributes","Change an account once for the whole company"],standards:{nist:["SP 800-53 AC-2"],mitre_attack:["T1078"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["aduc","psadmin","ws12","guide"],open:["aduc"],notify:{title:"Good morning",body:"You are Martin Olson, IT manager at Harbourline. This desktop is DC01, the server with the directory. Remote Desktop shows WS-30, a laptop that does not belong to the domain yet."},ad:{users:{"jack.turner":{desc:"Last day was yesterday"}},ws:{host:"WS-30",joined:!1,ip:"10.20.4.130",user:"mary",admin:!0,users:{jack:{full:"Jack Turner",pw:"jack2024",last:"1d",set:"610d",desc:"Shared laptop account"}}}}},checks:[{id:"local",title:"Open **Remote Desktop**. How many accounts on WS-30 are switched on?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Every computer has its own list",id:"s-every-computer-has-its-own-list"},near:[{k:"ans",v:"7",html:"That is all accounts. How many of them say True under Enabled?"},{k:"cmd",re:"^get-aduser",fl:"i",html:"That asks the directory. This laptop does not know it. Use <code>Get-LocalUser</code>."}],hints:["Open <strong>Remote Desktop</strong> on the desktop. The blue bar shows which computer you are on.","You know the command from Windows 101: <code>Get-LocalUser</code>. Look at the column Enabled.","Three lines say True: jack, mary and paige. The answer is <strong>3</strong>."],learnHtml:"WS-30 is used by several people. Each of them has a local account that exists only on this laptop, with its own password. This is how a company looks without a directory: sixty laptops, sixty lists.",answer:{v:"3"},titleHtml:"Open <strong>Remote Desktop</strong>. How many accounts on WS-30 are switched on?"},{id:"group",title:"WS-30 is not in a domain. What does Windows show as its **domain or workgroup** instead?",type:"answer_submitted",prompt:"Name",accept:["workgroup"],see:{t:"Every computer has its own list",id:"s-every-computer-has-its-own-list"},near:[{k:"ans",v:"ws-30",html:"That is the name of the computer. Look one line below, or at the property Domain."},{k:"ans",v:"harbourline.lab",html:"That is the domain on the server. This laptop is not in it."}],hints:["In the Remote Desktop window, click <strong>System</strong> in the blue bar, or ask with PowerShell.","<code>(Get-CimInstance Win32_ComputerSystem).Domain</code>","It says <strong>WORKGROUP</strong>."],learnHtml:"Windows always shows a name here. If the computer is in no domain, it is the name of the workgroup. This name gives nobody any rights, it only puts computers into the same list in the network view.",answer:{v:"workgroup"},titleHtml:"WS-30 is not in a domain. What does Windows show as its <strong>domain or workgroup</strong> instead?"},{id:"open",title:"Back on DC01: in **Active Directory Users and Computers**, open the folder `Finance` below Harbourline and Staff",type:"simulated_state",condition:"adsel == Finance",see:{t:"Active Directory Users and Computers",id:"s-active-directory-users-and-computers"},near:[{k:"if",cond:"adsel == Staff",html:"Good, one more step. Click Finance below Staff."},{k:"if",cond:"adsel == Users",html:"This folder only holds the built-in accounts. The staff is below Harbourline, Staff."}],hints:["Go back to the window <strong>Active Directory Users and Computers</strong>.","Open the small arrows on the left: harbourline.lab, then Harbourline, then Staff.","Click the folder <strong>Finance</strong> in the tree on the left. Its people appear on the right."],learnHtml:"This console shows the directory as a tree. The folders were made by the people of Harbourline: below the company there is Staff, and below that one folder for each department.",answer:{steps:["Click the folder <strong>Finance</strong> in the tree on the left.","Its people appear on the right."]},titleHtml:"Back on DC01: in <strong>Active Directory Users and Computers</strong>, open the folder <code>Finance</code> below Harbourline and Staff"},{id:"count",title:"How many people work in `Finance`?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Look up with PowerShell",id:"s-look-up-with-powershell"},near:[{k:"cmd",re:"-filter +department",fl:"i",html:"The filter needs quotes: <code>-Filter &#39;Department -eq &quot;Finance&quot;&#39;</code>."}],hints:["Look at the list on the right side, or at the status line.","In PowerShell: <code>(Get-ADUser -Filter &#39;Department -eq &quot;Finance&quot;&#39;).Count</code>","Paige Riley, Emma Clarke, Jack Turner and Grace Miller: <strong>4</strong>."],learnHtml:"The status line at the bottom counts the objects of a folder. PowerShell can count people by an attribute, even if they are spread over many folders.",answer:{v:"4"},titleHtml:"How many people work in <code>Finance</code>?"},{id:"title",title:"Open the properties of **Paige Riley**. What is her job title?",detail:"Double-click her name, then look at the tab Organization.",type:"answer_submitted",prompt:"Job title",accept:["finance manager"],see:{t:"Objects and attributes",id:"s-objects-and-attributes"},near:[{k:"ans",v:"accountant",html:"That is Emma or Jack. Look at Paige Riley."}],hints:["Double-click Paige Riley in the list.","The job title is not on the first tab. Look at <strong>Organization</strong>.","She is the <strong>Finance Manager</strong>."],learnHtml:"Paige is an object of the class user. Her title, her office and her manager are attributes. The console spreads them over several tabs.",answer:{v:"finance manager"},titleHtml:"Open the properties of <strong>Paige Riley</strong>. What is her job title?",detailHtml:"Double-click her name, then look at the tab Organization."},{id:"office",title:"Now with PowerShell: in which office does `owen.price` work?",type:"answer_submitted",prompt:"Office",accept:["northport"],see:{t:"Look up with PowerShell",id:"s-look-up-with-powershell"},near:[{k:"cmd",re:"^get-aduser owen\\.price *$",fl:"i",html:"Office is not one of the ten standard attributes. Add <code>-Properties Office</code>."},{k:"ans",v:"port",html:"That is his department. The question is about the office."}],hints:["Try <code>Get-ADUser owen.price</code> first. There is no office in the list.","Add the attribute: <code>Get-ADUser owen.price -Properties Office</code>","Owen works in <strong>Northport</strong>."],learnHtml:"<code>Get-ADUser</code> shows ten attributes and keeps quiet about the rest. You must name the others with <code>-Properties</code>. This is the most common surprise for beginners.",answer:{v:"northport"},titleHtml:"Now with PowerShell: in which office does <code>owen.price</code> work?"},{id:"pcs",title:"The directory knows computers, too. How many computer accounts are there?",type:"answer_submitted",prompt:"Number",accept:["10","ten"],see:{t:"Objects and attributes",id:"s-objects-and-attributes"},near:[{k:"cmd",re:"^get-adcomputer *$",fl:"i",html:"It asks for a filter. Give it one: <code>Get-ADComputer -Filter *</code>."},{k:"ans",v:"6",html:"You have counted one folder only. The servers and the domain controllers are in others."}],hints:["The command for computers is <code>Get-ADComputer</code>.","Get all of them with <code>-Filter *</code>, and count them.","<code>(Get-ADComputer -Filter *).Count</code> gives <strong>10</strong>."],learnHtml:"A computer that belongs to the domain has an account of its own, with a password that it changes by itself. So the directory is also a list of your computers. That is useful: you cannot protect what you do not know.",answer:{v:"10"},titleHtml:"The directory knows computers, too. How many computer accounts are there?"},{id:"class",title:"Every object has a class. What is the **ObjectClass** of `FILES01`?",type:"answer_submitted",prompt:"Class",accept:["computer"],see:{t:"Objects and attributes",id:"s-objects-and-attributes"},near:[{k:"ans",v:"server",html:"It is one, but the directory has no class for that. Look at ObjectClass."}],hints:["Search by name: <code>Get-ADObject -Filter &#39;Name -eq &quot;FILES01&quot;&#39;</code>","Look at the line ObjectClass.","It is a <strong>computer</strong>."],learnHtml:"<code>Get-ADObject</code> finds objects of every kind, also those with no command of their own. The class tells you what you have found.",answer:{v:"computer"},titleHtml:"Every object has a class. What is the <strong>ObjectClass</strong> of <code>FILES01</code>?"},{id:"phone",title:"Paige has a new telephone number, `+44 1632 960177`. Write it into the directory",type:"simulated_state",condition:"adis(paige.riley, OfficePhone, +44 1632 960177)",see:{t:"Change once",id:"s-change-once"},near:[{k:"if",cond:"tried(/set-aduser paige/i) && !adis(paige.riley, OfficePhone, +44 1632 960177)",html:"The number must be exactly <code>+44 1632 960177</code>, with its two spaces."}],hints:["In the console: properties of Paige Riley, tab General, Telephone number. In PowerShell: <code>Set-ADUser</code>.","The option is <code>-OfficePhone</code>. The number has spaces, so it needs quotes.","<code>Set-ADUser paige.riley -OfficePhone &quot;+44 1632 960177&quot;</code>"],learnHtml:"One change in the directory, and the address book, the telephone system and everybody else see the new number. In a workgroup you would now write a mail to all colleagues.",answer:{cmds:['Set-ADUser paige.riley -OfficePhone "+44 1632 960177"']},titleHtml:"Paige has a new telephone number, <code>+44 1632 960177</code>. Write it into the directory"},{id:"leave",title:"Jack Turner has left the company. Disable his account in the directory",type:"simulated_state",condition:"adoff(jack.turner)",see:{t:"Change once",id:"s-change-once"},near:[{k:"if",cond:"noaduser(jack.turner)",html:"Deleted. With it, his rights and his history are gone. Press Reset, and disable the account instead."},{k:"cmd",re:"^disable-localuser",fl:"i",html:"That is the command for local accounts. For the domain: <code>Disable-ADAccount jack.turner</code>."}],hints:["In the console: right-click Jack Turner, <strong>Disable Account</strong>. In PowerShell there is a command that begins with <code>Disable-</code>.","<code>Disable-ADAccount jack.turner</code>"],learnHtml:"Disabled means: Jack cannot sign in anywhere in the domain any more, from this moment on. His account and his files stay, in case somebody needs them. Deleting comes much later.",answer:{cmds:["Disable-ADAccount jack.turner"]},titleHtml:"Jack Turner has left the company. Disable his account in the directory"},{id:"still",title:"WS-30 also has a local account `jack`. Is it still enabled? Answer True or False",type:"answer_submitted",prompt:"True or False",accept:["true","yes"],see:{t:"Change once",id:"s-change-once"},near:[{k:"ans",v:"false",html:"That is his account in the directory. Ask on WS-30: <code>Get-LocalUser jack</code>."}],hints:["Ask WS-30, not DC01: go to the Remote Desktop window.","<code>Get-LocalUser jack</code>","Enabled is <strong>True</strong>. Jack could still sign in there with his old password."],learnHtml:"The two accounts have nothing to do with each other, even if they belong to the same person. The laptop has its own list, and nobody told it that Jack has left.",answer:{v:"true"},titleHtml:"WS-30 also has a local account <code>jack</code>. Is it still enabled? Answer True or False"},{id:"hand",title:"The directory cannot help here. Disable the local account `jack` on WS-30 by hand",type:"simulated_state",condition:"wsloff(jack)",see:{t:"Change once",id:"s-change-once"},near:[{k:"cmd",re:"^disable-adaccount jack",fl:"i",html:"WS-30 does not know the directory. Use <code>Disable-LocalUser jack</code> in the Remote Desktop window."}],hints:["You need the command from Windows 101, on WS-30.","<code>Disable-LocalUser jack</code>"],learnHtml:"This is the work that a domain saves you, and the hole that attackers like: a forgotten local account on a laptop that nobody looks at. In lab 4 you bring a laptop into the domain.",answer:{cmds:["[ws12] Disable-LocalUser jack"]},titleHtml:"The directory cannot help here. Disable the local account <code>jack</code> on WS-30 by hand"}],flags:[],quiz:[{id:"q1",prompt:"What is a directory service, in one sentence?",options:["A backup of all passwords on a USB stick","The list of folders on a disk","A central list of people, computers and groups that others can ask","A program that copies files and folders between computers every night"],correct:2,explanation:"It stores objects with attributes, and it answers questions about them, for example: is this password right?",promptHtml:"What is a directory service, in one sentence?",optionsHtml:["A backup of all passwords on a USB stick","The list of folders on a disk","A central list of people, computers and groups that others can ask","A program that copies files and folders between computers every night"],explHtml:"It stores objects with attributes, and it answers questions about them, for example: is this password right?"},{id:"q2",prompt:"50 people use 60 computers in a workgroup. Somebody leaves. Where must you look?",options:["On one server","Nowhere, Windows notices it","On every computer that may have a local account of hers","Only on her own computer, because the others never knew her"],correct:2,explanation:"In a workgroup every computer has its own list. Forgotten accounts are the usual result.",promptHtml:"50 people use 60 computers in a workgroup. Somebody leaves. Where must you look?",optionsHtml:["On one server","Nowhere, Windows notices it","On every computer that may have a local account of hers","Only on her own computer, because the others never knew her"],explHtml:"In a workgroup every computer has its own list. Forgotten accounts are the usual result."},{id:"q3",prompt:"What is an attribute?",options:["A second password for administrators and for all service accounts","A computer without a user","A folder in the directory","One piece of information about an object, such as the job title"],correct:3,explanation:"The object Paige Riley has the attributes title, office, telephone number, and many more.",promptHtml:"What is an attribute?",optionsHtml:["A second password for administrators and for all service accounts","A computer without a user","A folder in the directory","One piece of information about an object, such as the job title"],explHtml:"The object Paige Riley has the attributes title, office, telephone number, and many more."},{id:"q4",prompt:"What does the word **domain** mean in Active Directory?",options:["People and computers that share one directory and its rules","Only the address of the company website","The cable between two buildings of the same company","All computers on one floor that share a printer and a network cable"],correct:0,explanation:"A domain has a name that looks like an internet name, but it is a group of accounts with common rules.",promptHtml:"What does the word <strong>domain</strong> mean in Active Directory?",optionsHtml:["People and computers that share one directory and its rules","Only the address of the company website","The cable between two buildings of the same company","All computers on one floor that share a printer and a network cable"],explHtml:"A domain has a name that looks like an internet name, but it is a group of accounts with common rules."},{id:"q5",prompt:"Which disadvantage does one central directory have?",options:["People must remember more passwords, one for each computer that they use","It works only with 10 users","Whoever controls it controls everything, so it must be protected very well","Accounts can never be deleted again from the whole network"],correct:2,explanation:"This is why attackers look for it, and why half of this module is about protecting it.",promptHtml:"Which disadvantage does one central directory have?",optionsHtml:["People must remember more passwords, one for each computer that they use","It works only with 10 users","Whoever controls it controls everything, so it must be protected very well","Accounts can never be deleted again from the whole network"],explHtml:"This is why attackers look for it, and why half of this module is about protecting it."}],groups:[{title:"A laptop on its own",checks:["local","group"]},{title:"One list for everybody",checks:["open","count","title","office","pcs","class"]},{title:"One change, one place",checks:["phone","leave","still","hand"]}],walk:`<ol>
<li>Remote Desktop, <code>(Get-LocalUser | Where-Object Enabled).Count</code>: 3</li>
<li>There: <code>(Get-CimInstance Win32_ComputerSystem).Domain</code>: WORKGROUP</li>
<li>ADUC: open harbourline.lab, Harbourline, Staff, Finance</li>
<li>4 people</li>
<li>Double-click Paige Riley, tab Organization: Finance Manager</li>
<li><code>Get-ADUser owen.price -Properties Office</code>: Northport</li>
<li><code>(Get-ADComputer -Filter *).Count</code>: 10</li>
<li><code>Get-ADObject -Filter &#39;Name -eq &quot;FILES01&quot;&#39;</code>: computer</li>
<li><code>Set-ADUser paige.riley -OfficePhone &quot;+44 1632 960177&quot;</code></li>
<li><code>Disable-ADAccount jack.turner</code></li>
<li>Remote Desktop, <code>Get-LocalUser jack</code>: True</li>
<li>There: <code>Disable-LocalUser jack</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a directory service is, and which problem it solves</li>
<li>The difference between a workgroup and a domain</li>
<li>What objects, attributes and classes are</li>
<li>How to look up and change an account with the console and with PowerShell</li>
</ul>
<h2 id="s-every-computer-has-its-own-list">Every computer has its own list</h2>
<p>Windows keeps <strong>local accounts</strong> in a small database on each computer. For one laptop at home this is enough. Now imagine a company with 60 computers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Problem</th>
<th>What happens with local accounts</th>
</tr>
</thead>
<tbody><tr>
<td>Somebody starts</td>
<td>You create the account on every computer that she may use</td>
</tr>
<tr>
<td>She changes her password</td>
<td>It changes on one computer. The others keep the old one</td>
</tr>
<tr>
<td>She leaves</td>
<td>You must find and disable her account everywhere. One is always forgotten</td>
</tr>
<tr>
<td>A rule changes</td>
<td>You walk from desk to desk</td>
</tr>
<tr>
<td>Who may open which folder?</td>
<td>Every server decides with its own list</td>
</tr>
</tbody></table></div>
<p>Computers without a common list form a <strong>workgroup</strong>. The name <code>WORKGROUP</code> has no meaning, and there is no boss: all computers are equal. Microsoft recommends it only for a handful of computers.</p>
<h2 id="s-one-list-for-everybody">One list for everybody</h2>
<p>A <strong>directory service</strong> is a central list that others can ask. Think of the reception of a big building: it knows who works here, checks the badge, and tells you the room number. The one that Microsoft made in 1999 for Windows 2000 is called <strong>Active Directory Domain Services</strong>, short <strong>AD</strong> or AD DS.</p>
<p>All people and computers that share one directory form a <strong>domain</strong>. The server that holds the directory is the <strong>domain controller</strong>. At Harbourline the domain is <code>harbourline.lab</code>, and the server is <code>DC01</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Workgroup</th>
<th>Domain</th>
</tr>
</thead>
<tbody><tr>
<td>Accounts are stored</td>
<td>On every computer</td>
<td>On the domain controllers</td>
</tr>
<tr>
<td>One password for all computers</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Rules for all computers</td>
<td>No</td>
<td>Yes, with Group Policy</td>
</tr>
<tr>
<td>A server is needed</td>
<td>No</td>
<td>Yes, better two</td>
</tr>
<tr>
<td>Good for</td>
<td>Home, up to about ten computers</td>
<td>Companies, schools, offices</td>
</tr>
</tbody></table></div>
<p>Signing in once and then using all servers without typing the password again is called <strong>single sign-on</strong>.</p>
<p><strong>The other side:</strong> whoever controls the directory controls every account and every computer. That is why attackers try to reach it, and why the last labs of this module are about protecting it.</p>
<h2 id="s-objects-and-attributes">Objects and attributes</h2>
<p>Everything in the directory is an <strong>object</strong>. Every object has a <strong>class</strong>, which says what kind of thing it is, and <strong>attributes</strong>, which describe it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Class</th>
<th>Example</th>
<th>Some attributes</th>
</tr>
</thead>
<tbody><tr>
<td><code>user</code></td>
<td>Paige Riley</td>
<td>logon name, title, office, telephone number, time of the last sign-in</td>
</tr>
<tr>
<td><code>computer</code></td>
<td>FILES01</td>
<td>operating system, DNS name</td>
</tr>
<tr>
<td><code>group</code></td>
<td>GG-Finance</td>
<td>members</td>
</tr>
<tr>
<td><code>organizationalUnit</code></td>
<td>Finance</td>
<td>description</td>
</tr>
</tbody></table></div>
<p>The <strong>schema</strong> is the rule book: it says which classes exist and which attributes they may have.</p>
<p>Programs ask the directory with a language called <strong>LDAP</strong> (Lightweight Directory Access Protocol), on port 389, or 636 with TLS. An address book, a printer or a VPN gateway can use it. You saw accounts of your own computer with <code>Get-LocalUser</code>. For the domain, the commands have <code>AD</code> in their names.</p>
<h2 id="s-active-directory-users-and-computers">Active Directory Users and Computers</h2>
<p>This is the classic console, on every domain controller under <strong>Tools</strong> in the Server Manager, or with <code>dsa.msc</code>. People call it <strong>ADUC</strong>.</p>
<ul>
<li>On the left is the tree. The folders with a small book are <strong>organizational units</strong> (OUs). You decide how they are named.</li>
<li>On the right are the objects. A double-click opens <strong>Properties</strong>.</li>
<li>A right-click shows what you can do with an object, for example <strong>Disable Account</strong> or <strong>Reset Password</strong>.</li>
<li>A small arrow down on the picture means: this account is disabled.</li>
</ul>
<h2 id="s-look-up-with-powershell">Look up with PowerShell</h2>
<p>The module ActiveDirectory brings about 150 commands. Three are enough today:</p>
<pre><code>Get-ADUser paige.riley
Get-ADUser paige.riley -Properties Title, Office
Get-ADUser -Filter &#39;Department -eq &quot;Finance&quot;&#39;
(Get-ADComputer -Filter *).Count
</code></pre>
<p><code>Get-ADUser</code> shows only ten attributes. Everything else must be asked for with <code>-Properties</code>. <code>-Properties *</code> shows all.</p>
<p><code>-Filter</code> is needed when you do not know the name. <code>-Filter *</code> means: all.</p>
<h2 id="s-change-once">Change once</h2>
<pre><code>Set-ADUser paige.riley -OfficePhone &quot;+44 1632 960177&quot;
Disable-ADAccount jack.turner
</code></pre>
<p>The change is made in one place, and it counts everywhere: on every computer of the domain, in the address book, on the file server. A disabled account cannot sign in any more, but all its attributes and files stay. This is the right first step when somebody leaves.</p>
<p>It has a limit: <strong>local accounts are not in the directory</strong>. If someone made an account by hand on a laptop, nobody sees it from here.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview" target="_blank" rel="noopener noreferrer">Active Directory Domain Services overview</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/activedirectory/get-aduser" target="_blank" rel="noopener noreferrer">Get-ADUser</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4511" target="_blank" rel="noopener noreferrer">RFC 4511, the LDAP protocol</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"02-domain-controllers",title:"Domain controllers and replication",summary:"The directory lives on servers called domain controllers. See what is inside one, which roles it has, how two of them stay equal, and find out what is wrong with DC01.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["active directory","domain controller","fsmo","sysvol","replication"],objectives:["Name the parts and services of a domain controller","Find the domain controller that a computer uses","Explain the five operations master roles","Check health and replication"],standards:{nist:["SP 800-53 CP-10"],mitre_attack:["T1018","T1003.003"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["psadmin","services","dssite","ws12","guide"],open:["dssite"],notify:{title:"From Jason",body:"Morning Martin. Something on DC01 is not healthy, the monitoring sent a mail at night. Can you have a look?"},ad:{stopped:["DFSR"],repl:{last:"7h"},ws:{user:"lily.bright"}}},checks:[{id:"dcs",title:"How many domain controllers does `harbourline.lab` have?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"What a domain controller is",id:"s-what-a-domain-controller-is"},near:[{k:"ans",v:"1",html:"Without <code>-Filter *</code> you see only the one that answers. Ask for all."}],hints:["The command begins with <code>Get-ADDomainController</code>.","Without a filter it shows only one. Add <code>-Filter *</code>.","<code>Get-ADDomainController -Filter * | Select-Object Name, Site</code> shows DC01 and DC02: <strong>2</strong>."],learnHtml:"Before you change anything in a domain, find out which servers hold it. This is also the first question of every tester, and of every attacker.",answer:{v:"2"},titleHtml:"How many domain controllers does <code>harbourline.lab</code> have?"},{id:"ip",title:"What is the IPv4 address of `DC02`?",type:"answer_submitted",prompt:"Address",accept:["10.20.8.5"],see:{t:"What a domain controller is",id:"s-what-a-domain-controller-is"},near:[{k:"ans",v:"10.20.4.5",html:"That is DC01. Look at DC02."}],hints:["The property is called IPv4Address.","<code>Get-ADDomainController DC02</code>","It is <strong>10.20.8.5</strong>."],learnHtml:"DC02 stands in Northport, in another building and another network. If HQ has no power, Northport can still work. That is the idea of two.",answer:{v:"10.20.8.5"},titleHtml:"What is the IPv4 address of <code>DC02</code>?"},{id:"kdc",title:"One service on DC01 gives out Kerberos tickets. What is its short **Name**?",type:"answer_submitted",prompt:"Service name",accept:["kdc"],see:{t:"Inside a domain controller",id:"s-inside-a-domain-controller"},near:[{k:"ans",v:"ntds",html:"That is the directory itself. Which one has Key Distribution in its name?"},{k:"ans",v:"netlogon",html:"This one keeps the secure channel. Look for Key Distribution."}],hints:["List the services and look for the word Kerberos in the display name.","<code>Get-Service | Where-Object DisplayName -like &#39;*Key Distribution*&#39;</code>","The short name is <strong>Kdc</strong>."],learnHtml:"A domain controller is not one program, but a group of services that depend on each other. KDC is a word you will meet often: Key Distribution Center.",answer:{v:"kdc"},titleHtml:"One service on DC01 gives out Kerberos tickets. What is its short <strong>Name</strong>?"},{id:"db",title:"Look into `C:\\Windows\\NTDS`. Which file is the database of the directory?",type:"answer_submitted",prompt:"File name",accept:["ntds.dit"],see:{t:"Inside a domain controller",id:"s-inside-a-domain-controller"},near:[{k:"ans",v:"edb.log",html:"That is a log of the changes. The database ends with .dit."}],hints:["<code>dir C:\\Windows\\NTDS</code>","The files that begin with edb are logs. The largest one is the database.","It is <strong>ntds.dit</strong>."],learnHtml:"All people, computers, groups and password hashes of the company are in one file. It is always in use, so it cannot be copied like other files. Attackers know tricks for that, and good monitoring watches for them.",answer:{v:"ntds.dit"},titleHtml:"Look into <code>C:\\Windows\\NTDS</code>. Which file is the database of the directory?"},{id:"share",title:"Two shares exist only on domain controllers. Which one holds the files of the Group Policies?",type:"answer_submitted",prompt:"Share name",accept:["sysvol"],see:{t:"Inside a domain controller",id:"s-inside-a-domain-controller"},near:[{k:"ans",v:"netlogon",html:"This one is for logon scripts. The policies are in the other one."},{k:"ans",v:"c$",html:"That exists on every Windows computer. Which two are only on a domain controller?"}],hints:["List the shares: <code>Get-SmbShare</code>.","NETLOGON holds scripts. The other one has a subfolder Policies.","It is <strong>SYSVOL</strong>."],learnHtml:"Every computer of the domain reads these shares, several times a day. If they are missing, no policy arrives any more.",answer:{v:"sysvol"},titleHtml:"Two shares exist only on domain controllers. Which one holds the files of the Group Policies?"},{id:"which",title:"On **WS-12**: which domain controller does this laptop use?",type:"answer_submitted",prompt:"Name",accept:["dc01","dc01.harbourline.lab","\\\\dc01","\\\\dc01.harbourline.lab"],see:{t:"How a computer finds one",id:"s-how-a-computer-finds-one"},near:[{k:"ans",v:"dc02",html:"DC02 would answer if DC01 were gone. Look at <code>$env:LOGONSERVER</code> on WS-12."},{k:"cmd",re:"^echo %logonserver%",fl:"i",html:"That is the way of the old command prompt. In PowerShell: <code>$env:LOGONSERVER</code>."}],hints:["Go to the <strong>Remote Desktop</strong> window. The prompt there belongs to WS-12.","<code>$env:LOGONSERVER</code>, or <code>nltest /dsgetdc:harbourline.lab</code>","It is <strong>DC01</strong>."],learnHtml:"Lily signed in on WS-12 this morning. A domain controller checked her password, and Windows remembers which one in a variable.",answer:{v:"dc01"},titleHtml:"On <strong>WS-12</strong>: which domain controller does this laptop use?"},{id:"port",title:"Test from WS-12 whether DC01 answers on the port of LDAP",type:"simulated_state",condition:"typed(/(test-netconnection|tnc)\\b.*\\b(dc01\\S*|harbourline\\.lab|10\\.20\\.4\\.5)\\b.*\\b389\\b/i) || typed(/(test-netconnection|tnc)\\b.*\\b389\\b.*\\b(dc01\\S*|harbourline\\.lab|10\\.20\\.4\\.5)\\b/i)",see:{t:"How a computer finds one",id:"s-how-a-computer-finds-one"},near:[{k:"cmd",re:"test-netconnection.*-port (88|445|636|53)\\b",fl:"i",html:"This port answers as well, but the task is about LDAP: 389."}],hints:["The command is <code>Test-NetConnection</code> with <code>-Port</code>, on WS-12.","The port of LDAP is 389.","<code>Test-NetConnection dc01 -Port 389</code>. TcpTestSucceeded must be True."],learnHtml:"If people cannot sign in, ask first: does the domain controller answer at all? The table in the lesson lists the ports. LDAP is one of them.",answer:{cmds:["[ws12] Test-NetConnection dc01 -Port 389"]},titleHtml:"Test from WS-12 whether DC01 answers on the port of LDAP"},{id:"roles",title:"How many of the five operations master roles does DC01 hold?",type:"answer_submitted",prompt:"Number",accept:["5","five","all"],see:{t:"The five roles",id:"s-the-five-roles"},near:[{k:"ans",v:"3",html:"The two roles of the forest count, too: schema and domain naming."}],hints:["The old command is the shortest one: <code>netdom query fsmo</code>.","Count the lines that name DC01.","All <strong>5</strong> are on DC01."],learnHtml:"Harbourline is small, so the first server got all special jobs. This is normal. Dangerous is only when nobody knows it.",answer:{v:"5"},titleHtml:"How many of the five operations master roles does DC01 hold?"},{id:"move",title:"Give the role **RID master** to DC02",type:"simulated_state",condition:"adrole(RIDMaster, DC02)",see:{t:"The five roles",id:"s-the-five-roles"},near:[{k:"if",cond:"adrole(PDCEmulator, DC02) || adrole(SchemaMaster, DC02)",html:"You moved another role as well. That works, but the task is about <code>RIDMaster</code>."}],hints:["The command has a very long name. Type <code>Move-AD</code> and press Tab.","First the new owner, then the role: <code>RIDMaster</code>.","<code>Move-ADDirectoryServerOperationMasterRole DC02 RIDMaster</code>, and confirm with Y."],learnHtml:"A role can move while both servers run, and nobody notices anything. If a server is dead for ever, an administrator takes its roles by force on another one. That is called seizing.",answer:{cmds:["Move-ADDirectoryServerOperationMasterRole DC02 RIDMaster"]},titleHtml:"Give the role <strong>RID master</strong> to DC02"},{id:"bad",title:"Now the mail of the night: run `dcdiag /q`. Which service is stopped?",type:"answer_submitted",prompt:"Service name",accept:["dfsr","dfs replication"],see:{t:"Is it healthy?",id:"s-is-it-healthy"},near:[{k:"ans",v:"services",html:"That is the name of the test. Which service does it complain about?"}],hints:["<code>dcdiag /q</code> prints only problems.","Read the line that ends with &quot;is stopped on [DC01]&quot;.","The service <strong>DFSR</strong> is stopped."],learnHtml:"<code>dcdiag</code> asks the server the questions that an experienced administrator would ask. Without <code>/q</code> you must search the one bad line between twenty good ones.",answer:{v:"dfsr"},titleHtml:"Now the mail of the night: run <code>dcdiag /q</code>. Which service is stopped?"},{id:"start",title:"Start this service again",type:"simulated_state",condition:"svc(DFSR, Running)",see:{t:"Inside a domain controller",id:"s-inside-a-domain-controller"},near:[{k:"cmd",re:"^start-service dfs *$",fl:"i",html:"The name is <code>DFSR</code>, with an R for replication."}],hints:["A service is started with <code>Start-Service</code>, or in the window Services.","<code>Start-Service DFSR</code>"],learnHtml:"While this service rests, the files of SYSVOL are not copied. New policies would reach the computers in Northport only in part. In real life, also ask why it stopped: the System log knows more.",answer:{cmds:["Start-Service DFSR"]},titleHtml:"Start this service again"},{id:"error",title:"How many hours ago did the domain controllers copy from each other for the last time?",type:"answer_submitted",prompt:"Hours",accept:["7","seven","7 hours","7h","07h"],see:{t:"Replication",id:"s-replication"},near:[{k:"ans",v:"180",html:"That is the plan in minutes. How long has it really been? <code>repadmin /replsummary</code>"},{k:"ans",v:"3",html:"That would be the plan. Look at the column largest delta."}],hints:["<code>repadmin /replsummary</code> has one line per server.","The column is called largest delta: the time since the last success.","It says 07h:00m, so <strong>7</strong> hours."],learnHtml:"DC01 and DC02 are in different sites, so they exchange changes only every 180 minutes. But this was longer ago.",answer:{v:"7"},titleHtml:"How many hours ago did the domain controllers copy from each other for the last time?"},{id:"sync",title:"Do not wait for the next time. Replicate now",type:"simulated_state",condition:"adrepl()",see:{t:"Replication",id:"s-replication"},near:[{k:"cmd",re:"repadmin \\/replsummary",fl:"i",html:"That shows the state. To start a replication: <code>repadmin /syncall</code>."}],hints:["With the command: <code>repadmin</code> and one option from the lesson.","Or in Sites and Services: HQ, Servers, DC01, NTDS Settings, right-click the connection, <strong>Replicate Now</strong>.","<code>repadmin /syncall</code>"],learnHtml:"After an important change, for example when you disable the account of an attacker, you do not want to wait three hours until the other office knows it.",answer:{cmds:["repadmin /syncall"]},titleHtml:"Do not wait for the next time. Replicate now"}],flags:[],quiz:[{id:"q1",prompt:"Why does a company need at least two domain controllers?",options:["Microsoft sells them only in pairs","If one fails, people can still sign in","One is for users, one for computers","The second one keeps the passwords, the first one the names"],correct:1,explanation:"Both hold the whole directory. Without a domain controller nobody signs in for the first time, and no server can check anybody.",promptHtml:"Why does a company need at least two domain controllers?",optionsHtml:["Microsoft sells them only in pairs","If one fails, people can still sign in","One is for users, one for computers","The second one keeps the passwords, the first one the names"],explHtml:"Both hold the whole directory. Without a domain controller nobody signs in for the first time, and no server can check anybody."},{id:"q2",prompt:"Why is a stolen copy of `ntds.dit` a catastrophe?",options:["It holds the licences of all servers","It contains the password hashes of all accounts","It cannot be backed up, and must be typed in again","The domain stops without it"],correct:1,explanation:"Nobody but the domain controller and its backup should ever touch this file. Protect the backups like the server itself.",promptHtml:"Why is a stolen copy of <code>ntds.dit</code> a catastrophe?",optionsHtml:["It holds the licences of all servers","It contains the password hashes of all accounts","It cannot be backed up, and must be typed in again","The domain stops without it"],explHtml:"Nobody but the domain controller and its backup should ever touch this file. Protect the backups like the server itself."},{id:"q3",prompt:"You create an account on DC01. When does DC02 know it?",options:["After the user has signed in","Never, you must create it there again by hand","After the next replication","After a restart of both servers"],correct:2,explanation:"Changes are copied. Inside one site this takes seconds, between sites as long as the schedule says.",promptHtml:"You create an account on DC01. When does DC02 know it?",optionsHtml:["After the user has signed in","Never, you must create it there again by hand","After the next replication","After a restart of both servers"],explHtml:"Changes are copied. Inside one site this takes seconds, between sites as long as the schedule says."},{id:"q4",prompt:"What does the PDC emulator do?",options:["It prints documents","It is an old computer that can be deleted","It creates PDF files for the other domain controllers of the forest","It is the last word on fresh passwords, and it gives the time"],correct:3,explanation:"If a password seems wrong elsewhere, the PDC emulator is asked, because it hears about every change first. It is also the clock of the domain.",promptHtml:"What does the PDC emulator do?",optionsHtml:["It prints documents","It is an old computer that can be deleted","It creates PDF files for the other domain controllers of the forest","It is the last word on fresh passwords, and it gives the time"],explHtml:"If a password seems wrong elsewhere, the PDC emulator is asked, because it hears about every change first. It is also the clock of the domain."},{id:"q5",prompt:"What is on the share SYSVOL?",options:["Updates for Windows","The database with all user accounts","Private files of the administrators","The files of the Group Policies, and logon scripts"],correct:3,explanation:"Every computer of the domain reads it. So never put a password into a script there.",promptHtml:"What is on the share SYSVOL?",optionsHtml:["Updates for Windows","The database with all user accounts","Private files of the administrators","The files of the Group Policies, and logon scripts"],explHtml:"Every computer of the domain reads it. So never put a password into a script there."}],groups:[{title:"Two servers, one directory",checks:["dcs","ip","kdc","db","share"]},{title:"From the side of a laptop",checks:["which","port"]},{title:"Roles",checks:["roles","move"]},{title:"The mail of the night",checks:["bad","start","error","sync"]}],walk:`<ol>
<li><code>Get-ADDomainController -Filter *</code>: 2</li>
<li>DC02 has 10.20.8.5</li>
<li><code>Get-Service | Where-Object DisplayName -like &#39;*Key Distribution*&#39;</code>: Kdc</li>
<li><code>dir C:\\Windows\\NTDS</code>: ntds.dit</li>
<li><code>Get-SmbShare</code>: SYSVOL</li>
<li>WS-12: <code>$env:LOGONSERVER</code>: DC01</li>
<li>WS-12: <code>Test-NetConnection dc01 -Port 389</code></li>
<li><code>netdom query fsmo</code>: 5</li>
<li><code>Move-ADDirectoryServerOperationMasterRole DC02 RIDMaster</code></li>
<li><code>dcdiag /q</code>: DFSR</li>
<li><code>Start-Service DFSR</code></li>
<li><code>repadmin /replsummary</code>: 7 hours</li>
<li><code>repadmin /syncall</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What runs on a domain controller, and where the directory is stored</li>
<li>How a computer finds its domain controller</li>
<li>What the five operations master roles are for</li>
<li>How domain controllers copy changes, and how to check their health</li>
</ul>
<h2 id="s-what-a-domain-controller-is">What a domain controller is</h2>
<p>A <strong>domain controller</strong> (DC) is a Windows Server with the role <strong>Active Directory Domain Services</strong>. It does three things:</p>
<ol>
<li>It stores a copy of the directory and answers questions about it.</li>
<li>It checks passwords and gives out tickets for signing in.</li>
<li>It gives all computers the rules of the company (Group Policy).</li>
</ol>
<p>A server becomes a DC in two steps: install the role, then promote the server. You do not do this here, but this is how it looks:</p>
<pre><code>Install-WindowsFeature AD-Domain-Services -IncludeManagementTools
Install-ADDSForest -DomainName harbourline.lab          # the first DC of a new forest
Install-ADDSDomainController -DomainName harbourline.lab # one more DC
</code></pre>
<p><strong>Always have two or more.</strong> Every DC holds the complete directory. If one is down, the other one answers.</p>
<p>A DC is not a file server, not a web server, and nobody surfs the internet on it. The fewer programs, the fewer ways in.</p>
<h2 id="s-inside-a-domain-controller">Inside a domain controller</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Service</th>
<th>Name</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td>Active Directory Domain Services</td>
<td><code>NTDS</code></td>
<td>The directory itself</td>
</tr>
<tr>
<td>Kerberos Key Distribution Center</td>
<td><code>Kdc</code></td>
<td>Gives out tickets</td>
</tr>
<tr>
<td>DNS Server</td>
<td><code>DNS</code></td>
<td>Names, also &quot;where is a domain controller?&quot;</td>
</tr>
<tr>
<td>Netlogon</td>
<td><code>Netlogon</code></td>
<td>Secure channel to the members, registers the DNS records</td>
</tr>
<tr>
<td>DFS Replication</td>
<td><code>DFSR</code></td>
<td>Copies the folder SYSVOL to the other DCs</td>
</tr>
<tr>
<td>Active Directory Web Services</td>
<td><code>ADWS</code></td>
<td>PowerShell talks to it</td>
</tr>
<tr>
<td>Windows Time</td>
<td><code>W32Time</code></td>
<td>The clock</td>
</tr>
</tbody></table></div>
<p>The database is the file <code>C:\\Windows\\NTDS\\ntds.dit</code>. It holds everything, also the <strong>hashes</strong> of all passwords. Whoever copies this file can try passwords at home in peace. That is why backups of a DC are as secret as the DC.</p>
<p>Two shares exist only on domain controllers:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Share</th>
<th>Contains</th>
</tr>
</thead>
<tbody><tr>
<td><code>SYSVOL</code></td>
<td>The files of the Group Policies, in the folder <code>Policies</code></td>
</tr>
<tr>
<td><code>NETLOGON</code></td>
<td>Logon scripts</td>
</tr>
</tbody></table></div>
<p>Every user of the domain can read them. They are no place for passwords.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Port</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>53</td>
<td>DNS</td>
</tr>
<tr>
<td>88</td>
<td>Kerberos</td>
</tr>
<tr>
<td>135, 49152 and up</td>
<td>RPC, for example replication</td>
</tr>
<tr>
<td>389, 636</td>
<td>LDAP, LDAP with TLS</td>
</tr>
<tr>
<td>445</td>
<td>SMB, for SYSVOL</td>
</tr>
<tr>
<td>464</td>
<td>Password changes</td>
</tr>
<tr>
<td>3268, 3269</td>
<td>Global catalog</td>
</tr>
</tbody></table></div>
<p>A computer that listens on 53, 88 and 389 together is almost certainly a domain controller. A port scan finds them in minutes.</p>
<h2 id="s-how-a-computer-finds-one">How a computer finds one</h2>
<p>A member asks DNS for a list of domain controllers, tries them, and prefers one that is near. You can watch the result:</p>
<pre><code>nltest /dsgetdc:harbourline.lab
$env:LOGONSERVER
Test-NetConnection dc01 -Port 389
</code></pre>
<p>The variable LOGONSERVER holds the DC that signed you in. The first command asks now.</p>
<h2 id="s-the-five-roles">The five roles</h2>
<p>All DCs are equal, and each of them accepts changes. This is called <strong>multi-master</strong>. But for a few jobs, two at the same time would cause chaos. These jobs are the <strong>operations master roles</strong>, also called <strong>FSMO</strong> roles:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Role</th>
<th>One per</th>
<th>Job</th>
</tr>
</thead>
<tbody><tr>
<td>Schema master</td>
<td>forest</td>
<td>Changes of the schema</td>
</tr>
<tr>
<td>Domain naming master</td>
<td>forest</td>
<td>Adding and removing domains</td>
</tr>
<tr>
<td>PDC emulator</td>
<td>domain</td>
<td>Fresh passwords, account lockout, the time</td>
</tr>
<tr>
<td>RID master</td>
<td>domain</td>
<td>Gives each DC blocks of numbers for new SIDs</td>
</tr>
<tr>
<td>Infrastructure master</td>
<td>domain</td>
<td>References to objects of other domains</td>
</tr>
</tbody></table></div>
<pre><code>netdom query fsmo
Move-ADDirectoryServerOperationMasterRole DC02 RIDMaster
</code></pre>
<p>In a small company all five often sit on the first DC. That is fine, as long as you know it before you switch that server off. If the RID master is away, nothing happens for a long time, until a DC has used up its numbers.</p>
<h2 id="s-replication">Replication</h2>
<p>Copying changes between DCs is called <strong>replication</strong>. Only changes are sent, not the whole directory.</p>
<ul>
<li>In one building it takes seconds.</li>
<li>Between two <strong>sites</strong> it follows a plan, by default every 180 minutes, to spare a slow line.</li>
<li>If the same attribute was changed on two DCs, the later change wins.</li>
</ul>
<p>There are two different copies: the directory (service <code>NTDS</code>) and the files of SYSVOL (service <code>DFSR</code>). One can be broken while the other one works. Then, for example, a new policy exists in the directory, but its files are missing.</p>
<pre><code>repadmin /replsummary     # one line per DC: how long ago, how many errors
repadmin /showrepl        # every neighbour, with the last success
repadmin /syncall         # replicate now
</code></pre>
<p>In the console <strong>Active Directory Sites and Services</strong> you find the same: site, Servers, the server, NTDS Settings, then right-click the connection and <strong>Replicate Now</strong>.</p>
<p>A DC that has not replicated for 180 days must not come back. It still knows objects that all the others have deleted long ago.</p>
<h2 id="s-is-it-healthy">Is it healthy?</h2>
<p><code>dcdiag</code> runs about 20 tests. With <code>/q</code> it prints only what is wrong:</p>
<pre><code>dcdiag /q
dcdiag /test:services
</code></pre>
<p>Run it after every change, and once a week without a reason.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/fsmo-roles" target="_blank" rel="noopener noreferrer">Operations master roles</a></li>
<li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/service-overview-and-network-port-requirements" target="_blank" rel="noopener noreferrer">Service overview and network port requirements for Windows</a></li>
<li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/diagnose-replication-failures" target="_blank" rel="noopener noreferrer">Diagnose replication failures, with repadmin</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"03-trees-and-forests",title:"Names, trees, forests and trusts",summary:"Every object has a long, exact name. Domains form trees, trees form forests, and forests can trust each other. Read the names, count the domains, and close a door that nobody needs any more.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["active directory","distinguished name","forest","tree","trust"],objectives:["Read and write distinguished names","Tell domain tree and forest apart","Explain direction and transitivity of a trust","Remove or limit a trust"],standards:{nist:["SP 800-53 AC-20"],mitre_attack:["T1482"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["domtrust","psadmin","aduc","guide"],open:["domtrust"],notify:{title:"From Mary",body:"We have bought Solway Ferries, and the project with Oldport Marine ended in spring. Does our network know that?"},ad:{trusts:[{name:"training.harbourline.lab",nb:"TRAINING",dir:"BiDirectional",intra:!0},{name:"solway-ferries.example",nb:"SOLWAY",dir:"BiDirectional",forest:!0},{name:"oldport.example",nb:"OLDPORT",dir:"Outbound",quar:!0}],kv:{forest:{root:"harbourline.lab",domains:["harbourline.lab","training.harbourline.lab"],schema:88}}}},checks:[{id:"dns",title:"What is the DNS name of the domain?",type:"answer_submitted",prompt:"Name",accept:["harbourline.lab"],see:{t:"The names of a domain",id:"s-the-names-of-a-domain"},near:[{k:"ans",v:"harbourline",html:"That is the short name. The DNS name has a dot in it."}],hints:["One command shows all facts about the domain: <code>Get-ADDomain</code>.","The property is DNSRoot.","It is <strong>harbourline.lab</strong>."],learnHtml:"This name looks like an address on the internet, and technically it is one. Computers use it to ask DNS for the domain controllers.",answer:{v:"harbourline.lab"},titleHtml:"What is the DNS name of the domain?"},{id:"nb",title:"Old programs use a short name without dots, the **NetBIOS name**. What is it?",type:"answer_submitted",prompt:"Name",accept:["harbourline"],see:{t:"The names of a domain",id:"s-the-names-of-a-domain"},near:[{k:"ans",v:"harbourline.lab",html:"This one has a dot. The short name has none."}],hints:["It is in the same list: <code>Get-ADDomain</code>.","The property is NetBIOSName.","It is <strong>HARBOURLINE</strong>."],learnHtml:"You see this name in front of a backslash: <code>HARBOURLINE\\mary.oakley</code>. It comes from the time before Active Directory and is still everywhere, for example in event logs.",answer:{v:"harbourline"},titleHtml:"Old programs use a short name without dots, the <strong>NetBIOS name</strong>. What is it?"},{id:"dn",title:"How is the domain written as a **distinguished name**?",type:"answer_submitted",prompt:"DC=...",accept:["dc=harbourline,dc=lab","dc=harbourline, dc=lab"],see:{t:"Distinguished names",id:"s-distinguished-names"},near:[{k:"ans",v:"dc=harbourline.lab",html:"The dot disappears. Each part gets its own <code>DC=</code>."}],hints:["Look for DistinguishedName in the output of <code>Get-ADDomain</code>.","Each part of harbourline.lab gets its own <code>DC=</code>, with a comma between them.","<strong>DC=harbourline,DC=lab</strong>"],learnHtml:"LDAP does not write dots. Each part of the DNS name becomes a DC, a domain component. You will need this ending in many commands of this module.",answer:{v:"dc=harbourline,dc=lab"},titleHtml:"How is the domain written as a <strong>distinguished name</strong>?"},{id:"oudn",title:"What is the distinguished name of the OU `Finance`?",type:"answer_submitted",prompt:"OU=...",accept:["ou=finance,ou=staff,ou=harbourline,dc=harbourline,dc=lab"],see:{t:"Distinguished names",id:"s-distinguished-names"},near:[{k:"ans",v:"ou=finance,dc=harbourline,dc=lab",html:"Finance is not directly below the domain. Two folders are missing."},{k:"ans",v:"cn=finance,ou=staff,ou=harbourline,dc=harbourline,dc=lab",html:"Almost. Finance is an organizational unit, so it begins with OU."}],hints:["The command for OUs is <code>Get-ADOrganizationalUnit</code>, with a filter for the name.","<code>(Get-ADOrganizationalUnit -Filter &#39;Name -eq &quot;Finance&quot;&#39;).DistinguishedName</code>","<strong>OU=Finance,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab</strong>"],learnHtml:"Read it from left to right, and you walk from the folder outwards to the domain. It is the other way round than a file path.",answer:{v:"ou=finance,ou=staff,ou=harbourline,dc=harbourline,dc=lab"},titleHtml:"What is the distinguished name of the OU <code>Finance</code>?"},{id:"cn",title:"The built-in folder `Users` is not an OU. Which two letters stand in front of it in the name of the account `krbtgt`?",type:"answer_submitted",prompt:"Two letters",accept:["cn","cn="],see:{t:"Distinguished names",id:"s-distinguished-names"},near:[{k:"ans",v:"ou",html:"Then it would be an organizational unit. Look at the output again."}],hints:["Show the distinguished name of the account <code>krbtgt</code>.","<code>(Get-ADUser krbtgt).DistinguishedName</code>, then look at the part with Users.","It says <strong>CN</strong>=Users."],learnHtml:"Two kinds of folders look nearly the same in the console. Only OUs can have a Group Policy and their own administrators. The built-in ones cannot, and their name tells you.",answer:{v:"cn"},titleHtml:"The built-in folder <code>Users</code> is not an OU. Which two letters stand in front of it in the name of the account <code>krbtgt</code>?"},{id:"domains",title:"How many domains does this forest have?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Trees and forests",id:"s-trees-and-forests"},near:[{k:"ans",v:"1",html:"The child domain counts, too. Look at <code>(Get-ADForest).Domains</code>."},{k:"ans",v:"4",html:"Trusted domains outside are not part of the forest. Only the list Domains counts."}],hints:["<code>Get-ADForest</code>","Look at the property Domains.","There are <strong>2</strong>."],learnHtml:"A forest is not something big. Every company with one domain has a forest. Harbourline has a little more than that.",answer:{v:"2"},titleHtml:"How many domains does this forest have?"},{id:"child",title:"What is the full name of the child domain?",type:"answer_submitted",prompt:"Name",accept:["training.harbourline.lab"],see:{t:"Trees and forests",id:"s-trees-and-forests"},near:[{k:"ans",v:"solway-ferries.example",html:"This is another forest that we trust. The child has our own name at the end."}],hints:["It is in the same list as before.","It ends with harbourline.lab and has one more part in front.","<strong>training.harbourline.lab</strong>"],learnHtml:"The child carries the name of its parent, so both belong to one tree. In this training domain people may break things. But remember: it is inside the same forest, so it must be protected as well as the main domain.",answer:{v:"training.harbourline.lab"},titleHtml:"What is the full name of the child domain?"},{id:"level",title:"What is the **ForestMode**, the functional level of the forest?",type:"answer_submitted",prompt:"Level",accept:["windows2016forest","windows server 2016","2016","windows 2016"],see:{t:"Functional level",id:"s-functional-level"},near:[{k:"ans",v:"windows2016domain",html:"That is the level of the domain. The question is about the forest."}],hints:["The property is ForestMode.","<code>(Get-ADForest).ForestMode</code>","<strong>Windows2016Forest</strong>"],learnHtml:"The servers here run Windows Server 2025, but the forest still works on the level of 2016. This is allowed, and very common after an upgrade.",answer:{v:"windows2016forest"},titleHtml:"What is the <strong>ForestMode</strong>, the functional level of the forest?"},{id:"trust",title:"With which company outside does Harbourline have a **forest trust**?",type:"answer_submitted",prompt:"Domain",accept:["solway-ferries.example","solway","solway ferries"],see:{t:"Trusts",id:"s-trusts"},near:[{k:"ans",v:"training.harbourline.lab",html:"This one is inside our own forest."},{k:"ans",v:"oldport.example",html:"ForestTransitive is False there. It is an external trust."}],hints:["<code>Get-ADTrust -Filter *</code> lists them all.","Look for the one with ForestTransitive: True.","It is <strong>solway-ferries.example</strong>."],learnHtml:"Three trusts exist. One belongs to the child domain and was made automatically. Two lead out of the company. Only one of them connects two complete forests.",answer:{v:"solway-ferries.example"},titleHtml:"With which company outside does Harbourline have a <strong>forest trust</strong>?"},{id:"dir",title:"What is the **Direction** of the trust with `oldport.example`?",type:"answer_submitted",prompt:"Direction",accept:["outbound","outgoing"],see:{t:"Trusts",id:"s-trusts"},near:[{k:"ans",v:"inbound",html:"The other way round. Read the property again, then the table in the lesson."}],hints:["Ask for this one trust: <code>Get-ADTrust oldport.example</code>.","The property is Direction.","It is <strong>Outbound</strong>."],learnHtml:"Outbound means: we trust them. So accounts from Oldport are good for our servers. Think of an invitation: we have sent it, and they can come.",answer:{v:"outbound"},titleHtml:"What is the <strong>Direction</strong> of the trust with <code>oldport.example</code>?"},{id:"gone",title:"The project with Oldport is over. Remove this trust",type:"simulated_state",condition:"adnotrust(oldport.example)",see:{t:"Keep trusts small",id:"s-keep-trusts-small"},near:[{k:"if",cond:"adnotrust(solway-ferries.example)",html:"Solway belongs to the company now, and its trust is needed. Press Reset, then remove only oldport.example."}],hints:["Use the window <strong>Active Directory Domains and Trusts</strong>.","Right-click harbourline.lab on the right side, <strong>Properties</strong>, tab <strong>Trusts</strong>.","Click oldport.example, then <strong>Remove</strong>, and confirm with <strong>Yes</strong>."],learnHtml:"Nobody from Oldport has needed our servers since spring. But everyone there, and everyone who breaks in there, still counts as an authenticated user here. This is a side door that nobody guards.",answer:{steps:["Click oldport.example, then <strong>Remove</strong>, and confirm with <strong>Yes</strong>."]},titleHtml:"The project with Oldport is over. Remove this trust"},{id:"sel",title:"Solway stays, but not with open doors: switch its trust to **Selective authentication**",type:"simulated_state",condition:"trustsel(solway-ferries.example)",see:{t:"Keep trusts small",id:"s-keep-trusts-small"},near:[{k:"if",cond:"trustsel(training.harbourline.lab)",html:"That is the child domain. Do it for solway-ferries.example."}],hints:["The same window: tab Trusts, click solway-ferries.example, then <strong>Properties...</strong>","Open the tab <strong>Authentication</strong>.","Choose <strong>Selective authentication</strong> and press <strong>OK</strong>."],learnHtml:"The people of Solway need two or three servers, not all of them. With selective authentication the administrator allows each group on each server. This is more work, and it is worth it.",answer:{steps:["Choose <strong>Selective authentication</strong> and press <strong>OK</strong>."]},titleHtml:"Solway stays, but not with open doors: switch its trust to <strong>Selective authentication</strong>"}],flags:[],quiz:[{id:"q1",prompt:"Which object does `CN=Ben Foster,OU=Sales,OU=Staff,DC=harbourline,DC=lab` describe?",options:["The OU Staff, which is inside Sales","A group for sales staff called Harbourline, made by Ben","A domain with the name Ben Foster","Ben Foster, in the OU Sales, which is inside Staff"],correct:3,explanation:"Read from left to right: first the object, then outwards to the domain.",promptHtml:"Which object does <code>CN=Ben Foster,OU=Sales,OU=Staff,DC=harbourline,DC=lab</code> describe?",optionsHtml:["The OU Staff, which is inside Sales","A group for sales staff called Harbourline, made by Ben","A domain with the name Ben Foster","Ben Foster, in the OU Sales, which is inside Staff"],explHtml:"Read from left to right: first the object, then outwards to the domain."},{id:"q2",prompt:"What is the real security boundary in Active Directory?",options:["The OU","The site","The domain","The forest"],correct:3,explanation:"All domains of a forest share schema and configuration, and an administrator of one domain can reach the others. Microsoft says so, too.",promptHtml:"What is the real security boundary in Active Directory?",optionsHtml:["The OU","The site","The domain","The forest"],explHtml:"All domains of a forest share schema and configuration, and an administrator of one domain can reach the others. Microsoft says so, too."},{id:"q3",prompt:"Harbourline trusts Oldport (outgoing trust). What does this allow?",options:["Accounts from Oldport can be used on servers of Harbourline","Accounts from Harbourline can be used on servers of Oldport","Administrators of both sides become the same group of people","Files are copied every night"],correct:0,explanation:"Trust and access go in opposite directions. Who is trusted may come in.",promptHtml:"Harbourline trusts Oldport (outgoing trust). What does this allow?",optionsHtml:["Accounts from Oldport can be used on servers of Harbourline","Accounts from Harbourline can be used on servers of Oldport","Administrators of both sides become the same group of people","Files are copied every night"],explHtml:"Trust and access go in opposite directions. Who is trusted may come in."},{id:"q4",prompt:"What does **transitive** mean?",options:["The trust is only for printers and scanners of the partner company","The trust ends after a year","If A trusts B and B trusts C, then A also trusts C","It works only from left to right"],correct:2,explanation:"Inside a forest all trusts are transitive. An external trust is not.",promptHtml:"What does <strong>transitive</strong> mean?",optionsHtml:["The trust is only for printers and scanners of the partner company","The trust ends after a year","If A trusts B and B trusts C, then A also trusts C","It works only from left to right"],explHtml:"Inside a forest all trusts are transitive. An external trust is not."},{id:"q5",prompt:"What changes with selective authentication?",options:["The trust becomes transitive","People from the other forest must type longer passwords","For each server you say who from the other forest may use it","The trust works only during office hours and only for managers"],correct:2,explanation:"Without it, everybody from the other side counts as an authenticated user on all your servers.",promptHtml:"What changes with selective authentication?",optionsHtml:["The trust becomes transitive","People from the other forest must type longer passwords","For each server you say who from the other forest may use it","The trust works only during office hours and only for managers"],explHtml:"Without it, everybody from the other side counts as an authenticated user on all your servers."}],groups:[{title:"Three names for one domain",checks:["dns","nb","dn","oudn","cn"]},{title:"The forest",checks:["domains","child","level"]},{title:"Doors to other companies",checks:["trust","dir","gone","sel"]}],walk:`<ol>
<li><code>(Get-ADDomain).DNSRoot</code>: harbourline.lab</li>
<li><code>(Get-ADDomain).NetBIOSName</code>: HARBOURLINE</li>
<li><code>(Get-ADDomain).DistinguishedName</code>: DC=harbourline,DC=lab</li>
<li><code>Get-ADOrganizationalUnit -Filter &#39;Name -eq &quot;Finance&quot;&#39;</code></li>
<li><code>(Get-ADUser krbtgt).DistinguishedName</code>: CN</li>
<li><code>(Get-ADForest).Domains</code>: 2</li>
<li>training.harbourline.lab</li>
<li><code>(Get-ADForest).ForestMode</code>: Windows2016Forest</li>
<li><code>Get-ADTrust -Filter *</code>: solway-ferries.example</li>
<li><code>(Get-ADTrust oldport.example).Direction</code>: Outbound</li>
<li>Domains and Trusts: harbourline.lab, Properties, Trusts, oldport.example, Remove</li>
<li>There: solway-ferries.example, Properties, Authentication, Selective authentication</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The names of a domain, and how to read a distinguished name</li>
<li>What a tree, a forest and the global catalog are</li>
<li>What a functional level is</li>
<li>How trusts work, in which direction, and why old ones are dangerous</li>
</ul>
<h2 id="s-the-names-of-a-domain">The names of a domain</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Example</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td>DNS name</td>
<td><code>harbourline.lab</code></td>
<td>Finding the servers. New programs use it</td>
</tr>
<tr>
<td>NetBIOS name</td>
<td><code>HARBOURLINE</code></td>
<td>Old and short, up to 15 characters. <code>HARBOURLINE\\paige.riley</code></td>
</tr>
<tr>
<td>Distinguished name</td>
<td><code>DC=harbourline,DC=lab</code></td>
<td>LDAP and PowerShell</td>
</tr>
</tbody></table></div>
<p><code>Get-ADDomain</code> shows all three.</p>
<p>Choose the DNS name with care, because it is very hard to change later. Good is a part of a real domain of the company, such as <code>ad.harbourline.example</code>. Here it is a pure lab name.</p>
<h2 id="s-distinguished-names">Distinguished names</h2>
<p>Every object has exactly one <strong>distinguished name</strong> (DN). It is the full path, like the path of a file, but written from the inside to the outside:</p>
<pre><code>CN=Paige Riley,OU=Finance,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>CN=</code></td>
<td>Common name: the object itself, and the built-in containers</td>
</tr>
<tr>
<td><code>OU=</code></td>
<td>Organizational unit</td>
</tr>
<tr>
<td><code>DC=</code></td>
<td>Domain component: one part of the DNS name. Here it does not mean domain controller!</td>
</tr>
</tbody></table></div>
<p>The built-in folders <code>Users</code>, <code>Computers</code> and <code>Managed Service Accounts</code> are <strong>containers</strong>, not OUs. So their DN begins with <code>CN=</code>: <code>CN=Users,DC=harbourline,DC=lab</code>. This is a frequent mistake in commands.</p>
<p>If somebody is moved to another OU, the DN changes. The <strong>SID</strong> and the <strong>GUID</strong> of an object never change. Rights are bound to the SID.</p>
<pre><code>Get-ADOrganizationalUnit -Filter &#39;Name -eq &quot;Finance&quot;&#39;
Get-ADUser -Filter * -SearchBase &quot;OU=Finance,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<h2 id="s-trees-and-forests">Trees and forests</h2>
<p>A large company can have several domains:</p>
<pre><code>harbourline.lab                    &lt;- first domain, the forest root
    training.harbourline.lab       &lt;- child domain, for the training rooms
</code></pre>
<ul>
<li>A <strong>tree</strong> is a group of domains with connected names: the child carries the name of the parent.</li>
<li>A <strong>forest</strong> is everything together: one or more trees with a common schema and a common configuration. The forest has the name of its first domain.</li>
<li>A company with one domain has a forest, too: a forest with one tree with one domain. That is the normal case, and the best one. More domains mean more work and more ways in.</li>
</ul>
<p>In every forest there is a group that exists only in the root domain: <strong>Enterprise Admins</strong>. Its members are administrators of all domains.</p>
<p><strong>The forest is the security boundary, not the domain.</strong> An administrator of the child domain can, with some effort, get power over the whole forest. If two parts of a company must be really separate, they need two forests.</p>
<p>The <strong>global catalog</strong> is a short list of all objects of the forest, with their most important attributes. It is on some or all domain controllers, on port 3268. Your sign-in uses it, too, because it knows the universal groups.</p>
<h2 id="s-functional-level">Functional level</h2>
<p>The <strong>functional level</strong> says which version all domain controllers have at least. Only then can new functions be used. The names stop at <code>Windows2016Forest</code>, and then continue with <code>Windows2025Forest</code>. A server with a newer version can work in an older level, as it is here. Raising the level is a click that is hard to take back, so check the versions first.</p>
<h2 id="s-trusts">Trusts</h2>
<p>A <strong>trust</strong> connects two domains, so that accounts of one can be used in the other. No accounts are copied.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>Between</th>
<th>Transitive</th>
</tr>
</thead>
<tbody><tr>
<td>Parent and child</td>
<td>Domains of one tree, made automatically</td>
<td>Yes</td>
</tr>
<tr>
<td>Forest</td>
<td>Two forests</td>
<td>Yes, for all domains of the two</td>
</tr>
<tr>
<td>External</td>
<td>Two single domains</td>
<td>No</td>
</tr>
</tbody></table></div>
<p><strong>Transitive</strong> means: the friend of my friend is my friend, too.</p>
<p>The direction is confusing at first. Remember: <strong>trust and access go in opposite directions.</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Direction, seen from here</th>
<th>Who can be used where</th>
</tr>
</thead>
<tbody><tr>
<td>Outbound (outgoing): we trust them</td>
<td>Their people can use our servers</td>
</tr>
<tr>
<td>Inbound (incoming): they trust us</td>
<td>Our people can use their servers</td>
</tr>
<tr>
<td>BiDirectional (two-way)</td>
<td>Both</td>
</tr>
</tbody></table></div>
<p>&quot;Can be used&quot; does not mean that they may open everything. But they count as <strong>Authenticated Users</strong>, and this group can read a lot: the directory, SYSVOL, and all careless shares.</p>
<pre><code>Get-ADTrust -Filter * | Select-Object Name, Direction, ForestTransitive
nltest /domain_trusts
</code></pre>
<h2 id="s-keep-trusts-small">Keep trusts small</h2>
<p>Attackers look for trusts early. A badly protected partner is a comfortable side door. So:</p>
<ul>
<li>Remove trusts that nobody needs. Projects end, trusts stay.</li>
<li>For the others, use <strong>Selective authentication</strong>: then a person from the other forest can only use the servers on which you have allowed it.</li>
<li>Leave <strong>SID filtering</strong> switched on. It stops the other side from pretending to be in your groups.</li>
</ul>
<p>You find all this in the console <strong>Active Directory Domains and Trusts</strong>: right-click the domain, <strong>Properties</strong>, tab <strong>Trusts</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/entra/identity/domain-services/concepts-forest-trust" target="_blank" rel="noopener noreferrer">How trust relationships work for forests</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/active-directory-functional-levels" target="_blank" rel="noopener noreferrer">Forest and domain functional levels</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory" target="_blank" rel="noopener noreferrer">Securing domain controllers and forests, Microsoft</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"04-join-a-computer",title:"Bring a computer into the domain",summary:"The laptop WS-30 stands alone. Give it the right DNS server, join it to the domain, sign in with a domain account, and repair it when the domain does not believe it any more.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["active directory","domain join","dns","secure channel","computer account"],objectives:["Prepare a computer for a domain join","Join and check it","Explain the computer account and the secure channel","Repair a broken trust relationship"],standards:{nist:["SP 800-53 IA-3"],mitre_attack:["T1136.002"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["ws12","psadmin","aduc","guide"],open:["ws12"],notify:{title:"A new laptop",body:"WS-30 is on your desk. You are signed in there as the local administrator mary. Your account for the domain is martin.adm, with the password Bollard-Compass-61!"},ad:{ws:{host:"WS-30",joined:!1,ip:"10.20.4.130",user:"mary",admin:!0,dns:"192.0.2.53"}}},checks:[{id:"olddns",title:"On WS-30, `harbourline.lab` cannot be found. Which DNS server does the laptop use?",type:"answer_submitted",prompt:"Address",accept:["192.0.2.53"],see:{t:"Before you join",id:"s-before-you-join"},near:[{k:"ans",v:"10.20.4.1",html:"That is the gateway, the router. Look at the line DNS Servers."},{k:"ans",v:"10.20.4.5",html:"That is DC01, and it would be right. But what is set on WS-30 at the moment?"}],hints:["In the Remote Desktop window, look at the network settings of WS-30.","<code>Get-DnsClientServerAddress</code>, or <code>ipconfig /all</code>","The laptop asks <strong>192.0.2.53</strong>, a server on the internet."],learnHtml:"A computer asks DNS for the domain controllers. If the DNS server is a stranger, it has never heard of harbourline.lab, and the join fails with a message about the domain that sends many people in the wrong direction.",answer:{v:"192.0.2.53"},titleHtml:"On WS-30, <code>harbourline.lab</code> cannot be found. Which DNS server does the laptop use?"},{id:"dns",title:"Set the DNS server of WS-30 to DC01, `10.20.4.5`",type:"simulated_state",condition:"wsdns(10.20.4.5)",see:{t:"Before you join",id:"s-before-you-join"},near:[{k:"if",cond:"wsdns(10.20.4.1)",html:"That is the router. It does not know the domain. Use 10.20.4.5."}],hints:["The command begins with <code>Set-DnsClientServerAddress</code>. It needs the name of the network card: Ethernet.","<code>Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.5</code>"],learnHtml:"In a company, DHCP hands out the right DNS server. This laptop got its address by hand in the workshop, so you correct it by hand.",answer:{cmds:["[ws12] Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.5"]},titleHtml:"Set the DNS server of WS-30 to DC01, <code>10.20.4.5</code>"},{id:"find",title:"Check it: which domain controller does WS-30 find now?",type:"answer_submitted",prompt:"Name",accept:["dc01","dc01.harbourline.lab","\\\\dc01","\\\\dc01.harbourline.lab"],see:{t:"Before you join",id:"s-before-you-join"},near:[{k:"ans",v:"hq",html:"That is the name of the site. Look at the line DC."},{k:"if",cond:"tried(/dsgetdc/i) && !wsdns(10.20.4.5)",html:"ERROR_NO_SUCH_DOMAIN means: DNS does not know the domain. Correct the DNS server first."}],hints:["<code>nltest</code> has the option <code>/dsgetdc:</code> followed by the domain.","<code>nltest /dsgetdc:harbourline.lab</code>","It finds <strong>DC01</strong>."],learnHtml:"Always test before you change something big. If this command finds a domain controller, the join will most likely work.",answer:{v:"dc01"},titleHtml:"Check it: which domain controller does WS-30 find now?"},{id:"stage",title:"On DC01: create the computer account `WS-30` in the OU `Workstations`, before the laptop joins",type:"simulated_state",condition:"adcomp(WS-30) && adin(WS-30, Workstations)",see:{t:"Prepare the account",id:"s-prepare-the-account"},near:[{k:"if",cond:"adcomp(WS-30) && adin(WS-30, Computers)",html:"It is in the container Computers. Move it: right-click, <strong>Move...</strong>, Workstations."}],hints:["Do this on DC01. In the console: open Workstations, right-click, <strong>New</strong>, <strong>Computer</strong>.","In PowerShell: <code>New-ADComputer</code> with <code>-Path</code>.","<code>New-ADComputer WS-30 -Path &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"In the container Computers, no policy of an OU reaches a laptop. If the account exists in the right OU before the join, the laptop slips into it.",answer:{cmds:['New-ADComputer WS-30 -Path "OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"On DC01: create the computer account <code>WS-30</code> in the OU <code>Workstations</code>, before the laptop joins"},{id:"join",title:"Join WS-30 to the domain `harbourline.lab`",detail:"Name martin.adm, password Bollard-Compass-61!",type:"simulated_state",condition:"joined",see:{t:"Join",id:"s-join"},near:[{k:"cmd",re:"^add-computer -domainname harbourline(\\.lab)? *$",fl:"i",html:"Add the account that may do it: <code>-Credential martin.adm</code>."},{k:"if",cond:"tried(/^add-computer/i) && !joined",html:"Not joined yet. Is the DNS server 10.20.4.5, and did you type the password Bollard-Compass-61! exactly?"}],hints:["With the mouse: <strong>System</strong> in the blue bar, <strong>Change...</strong>, Domain, <code>harbourline.lab</code>.","Or in the PowerShell of WS-30: <code>Add-Computer -DomainName harbourline.lab -Credential martin.adm</code>","The password is <code>Bollard-Compass-61!</code>. The laptop answers that a restart is needed."],learnHtml:"You need a local administrator on the laptop and an account of the domain that may add computers. The domain checks the second one. The password is asked separately, so it does not end up in the history.",answer:{cmds:["[ws12] Add-Computer -DomainName harbourline.lab -Credential martin.adm"]},titleHtml:"Join WS-30 to the domain <code>harbourline.lab</code>",detailHtml:"Name martin.adm, password Bollard-Compass-61!"},{id:"restart",title:"Restart WS-30",type:"simulated_state",condition:"wsjoined()",see:{t:"Join",id:"s-join"},near:[{k:"if",cond:"joined && !wsjoined()",html:"The laptop is prepared, but it has not started again. <code>Restart-Computer</code>"}],hints:["<code>Restart-Computer</code>","Or <strong>System</strong> in the blue bar, then <strong>Restart...</strong>"],learnHtml:"Many parts of Windows read the membership only at the start. During the restart, the laptop signs in at the domain for the first time, with its own account WS-30$.",answer:{cmds:["[ws12] Restart-Computer"]},titleHtml:"Restart WS-30"},{id:"signin",title:"Sign in on WS-30 as `mary.oakley`, password `Tide-Table-2026!`",type:"simulated_state",condition:"wsuser(mary.oakley)",see:{t:"Sign in",id:"s-sign-in"},near:[{k:"if",cond:"wsuser(mary)",html:"You are the local mary, who exists only on this laptop. Sign out, and use <code>mary.oakley</code>."}],hints:["The Remote Desktop window shows the sign-in screen.","The name is <code>mary.oakley</code>, the password <code>Tide-Table-2026!</code>.","Below the button it says: Sign in to HARBOURLINE."],learnHtml:"Mary Oakley has never worked on this laptop, and nobody has created an account for her here. That is the point of a domain: her name and password are enough on every member.",answer:{steps:["Below the button it says: Sign in to HARBOURLINE."]},titleHtml:"Sign in on WS-30 as <code>mary.oakley</code>, password <code>Tide-Table-2026!</code>"},{id:"admins",title:"Which group of the domain is now a member of the local group `Administrators` on WS-30?",type:"answer_submitted",prompt:"Group",accept:["domain admins","harbourline\\domain admins"],see:{t:"Join",id:"s-join"},near:[{k:"ans",v:"domain users",html:"This group went into the local group Users. The question is about Administrators."}],hints:["On WS-30: <code>Get-LocalGroupMember Administrators</code>","One member begins with HARBOURLINE.","It is <strong>Domain Admins</strong>."],learnHtml:"The join has changed two local groups. That is how the IT team gets into every computer of the company. It is also how a stolen Domain Admin account opens every computer.",answer:{v:"domain admins"},titleHtml:"Which group of the domain is now a member of the local group <code>Administrators</code> on WS-30?"},{id:"quota",title:"On DC01: how many computers may an ordinary user join? Look at `ms-DS-MachineAccountQuota` of the domain",type:"answer_submitted",prompt:"Number",accept:["10","ten"],see:{t:"Who may add computers?",id:"s-who-may-add-computers"},near:[{k:"cmd",re:"^get-addomain\\b",fl:"i",html:"This command does not show the attribute. Use <code>Get-ADObject</code> with the name of the domain."}],hints:["On DC01, ask for the domain object by its distinguished name, and name the attribute with <code>-Properties</code>.","<code>Get-ADObject &quot;DC=harbourline,DC=lab&quot; -Properties ms-DS-MachineAccountQuota</code>","The number is <strong>10</strong>."],learnHtml:"Microsoft allows every user to add some computers, for convenience. The rule is hidden in an attribute of the domain object itself, so few people know it.",answer:{v:"10"},titleHtml:"On DC01: how many computers may an ordinary user join? Look at <code>ms-DS-MachineAccountQuota</code> of the domain"},{id:"noquota",title:"Nobody except the IT team should do that. Set the number to 0",type:"simulated_state",condition:"maq(0)",see:{t:"Who may add computers?",id:"s-who-may-add-computers"},near:[{k:"cmd",re:"replace @\\{ms-",fl:"i",html:"The hyphens need quotes: <code>@{&quot;ms-DS-MachineAccountQuota&quot;=&quot;0&quot;}</code>"}],hints:["<code>Set-ADDomain</code> with <code>-Replace</code>. The value stands in a hashtable <code>@{ }</code>.","The name has hyphens, so it needs quotes: <code>@{&quot;ms-DS-MachineAccountQuota&quot;=&quot;0&quot;}</code>","<code>Set-ADDomain harbourline.lab -Replace @{&quot;ms-DS-MachineAccountQuota&quot;=&quot;0&quot;}</code>"],learnHtml:"With 0, only administrators and people with a delegated right can add computers. An attacker with the password of a clerk can no longer create a computer account.",answer:{cmds:['Set-ADDomain harbourline.lab -Replace @{"ms-DS-MachineAccountQuota"="0"}']},titleHtml:"Nobody except the IT team should do that. Set the number to 0"},{id:"reset",title:"See what a careless click does: in **Users and Computers**, use **Reset Account** on WS-30",type:"simulated_state",condition:"wsbroken()",see:{t:"The secure channel",id:"s-the-secure-channel"},near:[{k:"if",cond:"!adcomp(WS-30)",html:"The account is gone. Press Reset, and choose Reset Account, not Delete."}],hints:["Open <strong>Active Directory Users and Computers</strong>, Harbourline, Workstations.","Right-click WS-30, then <strong>Reset Account</strong>."],learnHtml:"A colleague tidies up and clicks Reset Account. The domain now expects a new password from WS-30, but the laptop knows only the old one. A restored snapshot has the same effect.",answer:{steps:["Right-click WS-30, then <strong>Reset Account</strong>."]},titleHtml:"See what a careless click does: in <strong>Users and Computers</strong>, use <strong>Reset Account</strong> on WS-30"},{id:"test",title:"Sign in on WS-30 as the local administrator `WS-30\\mary`, password `shellschool`. What does `Test-ComputerSecureChannel` answer?",type:"answer_submitted",prompt:"True or False",accept:["false"],see:{t:"The secure channel",id:"s-the-secure-channel"},near:[{k:"ans",v:"true",html:"Then the reset has not been done yet, or you asked on DC01. Ask on WS-30, after Reset Account."}],hints:["Click <strong>Sign out</strong> in the blue bar. Then sign in with <code>WS-30\\mary</code> and <code>shellschool</code>.","Type <code>Test-ComputerSecureChannel</code>.","It answers <strong>False</strong>."],learnHtml:"Try it: sign out, and sign in as mary.oakley. She cannot get in any more, although her password is right. A local account does not need the domain. This is why every computer needs a local administrator.",answer:{v:"false"},titleHtml:"Sign in on WS-30 as the local administrator <code>WS-30\\mary</code>, password <code>shellschool</code>. What does <code>Test-ComputerSecureChannel</code> answer?"},{id:"repair",title:"Repair the secure channel, without joining again",type:"simulated_state",condition:"channel == repaired && wschannel()",see:{t:"The secure channel",id:"s-the-secure-channel"},near:[{k:"cmd",re:"test-computersecurechannel -repair *$",fl:"i",html:"Add an account that may do it: <code>-Credential martin.adm</code>."}],hints:["The same command has the options <code>-Repair</code> and <code>-Credential</code>.","<code>Test-ComputerSecureChannel -Repair -Credential martin.adm</code>","The password is <code>Bollard-Compass-61!</code>. The answer must be True."],learnHtml:"Both sides agree on a new password, and nothing else changes: no restart, no new account, all files and rights stay. The domain wants to know who asks for it, so you need an account of the domain again.",answer:{cmds:["[ws12] Test-ComputerSecureChannel -Repair -Credential martin.adm"]},titleHtml:"Repair the secure channel, without joining again"}],flags:[],quiz:[{id:"q1",prompt:"A domain join fails with: the domain could not be contacted. What do you check first?",options:["The screen saver","Whether the computer uses a DNS server that knows the domain","The size of the hard disk, and whether all of its updates are installed","Whether the user has at least 14 characters in the password"],correct:1,explanation:"The computer finds the domain controllers through DNS. The router at home or a public server does not know them.",promptHtml:"A domain join fails with: the domain could not be contacted. What do you check first?",optionsHtml:["The screen saver","Whether the computer uses a DNS server that knows the domain","The size of the hard disk, and whether all of its updates are installed","Whether the user has at least 14 characters in the password"],explHtml:"The computer finds the domain controllers through DNS. The router at home or a public server does not know them."},{id:"q2",prompt:"What is a computer account for?",options:["It stores the files and the settings of the user who works there","It counts the hours of work","It is needed only for printers","The computer proves who it is, with its own password"],correct:3,explanation:"The computer signs in at the domain, too, before any person does. By default it changes its password every 30 days.",promptHtml:"What is a computer account for?",optionsHtml:["It stores the files and the settings of the user who works there","It counts the hours of work","It is needed only for printers","The computer proves who it is, with its own password"],explHtml:"The computer signs in at the domain, too, before any person does. By default it changes its password every 30 days."},{id:"q3",prompt:"After the join, who is an administrator on the laptop?",options:["Everybody in the domain","The local administrators and the Domain Admins","Nobody any more, until the next restart","Only the first person who signs in there"],correct:1,explanation:"Domain Admins is added to the local group Administrators, and Domain Users to Users.",promptHtml:"After the join, who is an administrator on the laptop?",optionsHtml:["Everybody in the domain","The local administrators and the Domain Admins","Nobody any more, until the next restart","Only the first person who signs in there"],explHtml:"Domain Admins is added to the local group Administrators, and Domain Users to Users."},{id:"q4",prompt:"What is the cause of: the trust relationship between this workstation and the primary domain failed?",options:["The password of the computer is not the same on both sides","The network cable is broken","The user has typed a wrong password too often","The laptop has a virus"],correct:0,explanation:"Typical reasons are an old snapshot or image that was restored, or an account that was reset or made again.",promptHtml:"What is the cause of: the trust relationship between this workstation and the primary domain failed?",optionsHtml:["The password of the computer is not the same on both sides","The network cable is broken","The user has typed a wrong password too often","The laptop has a virus"],explHtml:"Typical reasons are an old snapshot or image that was restored, or an account that was reset or made again."},{id:"q5",prompt:"Why do you create the computer account in advance?",options:["The user needs no password then, only the name of the computer","The laptop gets faster and uses less memory","The join is not possible otherwise","It lands in the right OU at once and gets the right policies"],correct:3,explanation:"Without it, the account lands in the container Computers, where no Group Policy of an OU reaches it.",promptHtml:"Why do you create the computer account in advance?",optionsHtml:["The user needs no password then, only the name of the computer","The laptop gets faster and uses less memory","The join is not possible otherwise","It lands in the right OU at once and gets the right policies"],explHtml:"Without it, the account lands in the container Computers, where no Group Policy of an OU reaches it."}],groups:[{title:"Can it see the domain?",checks:["olddns","dns","find"]},{title:"Join",checks:["stage","join","restart","signin","admins"]},{title:"Who may do that?",checks:["quota","noquota"]},{title:"When the domain does not believe the laptop",checks:["reset","test","repair"]}],walk:`<ol>
<li>WS-30: <code>Get-DnsClientServerAddress</code>: 192.0.2.53</li>
<li><code>Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.5</code></li>
<li><code>nltest /dsgetdc:harbourline.lab</code>: DC01</li>
<li>DC01: <code>New-ADComputer WS-30 -Path &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;</code></li>
<li>WS-30: <code>Add-Computer -DomainName harbourline.lab -Credential martin.adm</code></li>
<li><code>Restart-Computer</code></li>
<li>Sign in as mary.oakley</li>
<li><code>Get-LocalGroupMember Administrators</code>: Domain Admins</li>
<li>DC01: <code>Get-ADObject &quot;DC=harbourline,DC=lab&quot; -Properties ms-DS-MachineAccountQuota</code>: 10</li>
<li><code>Set-ADDomain harbourline.lab -Replace @{&quot;ms-DS-MachineAccountQuota&quot;=&quot;0&quot;}</code></li>
<li>Users and Computers, Workstations, right-click WS-30, Reset Account</li>
<li>WS-30: sign out, sign in as <code>WS-30\\mary</code>, <code>Test-ComputerSecureChannel</code>: False</li>
<li><code>Test-ComputerSecureChannel -Repair -Credential martin.adm</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a computer needs before it can join a domain</li>
<li>How to join, and what changes on the computer and in the directory</li>
<li>What the secure channel is</li>
<li>Why ordinary users can add computers, and how to stop it</li>
</ul>
<h2 id="s-before-you-join">Before you join</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Needed</th>
<th>Check</th>
</tr>
</thead>
<tbody><tr>
<td>Edition</td>
<td>Windows Pro, Enterprise or Education. Windows Home cannot join a domain</td>
</tr>
<tr>
<td>Network</td>
<td>The computer reaches a domain controller</td>
</tr>
<tr>
<td><strong>DNS</strong></td>
<td>The computer asks a DNS server that knows the domain, usually the domain controller</td>
</tr>
<tr>
<td>Time</td>
<td>The clock is right. More than 5 minutes difference, and Kerberos refuses</td>
</tr>
<tr>
<td>Name</td>
<td>At most 15 characters, unique in the domain</td>
</tr>
<tr>
<td>An account</td>
<td>Somebody who may add computers</td>
</tr>
</tbody></table></div>
<p>Most failures come from <strong>DNS</strong>. A computer does not look for &quot;the domain controller&quot;. It asks DNS: who offers the service <code>_ldap._tcp.dc._msdcs.harbourline.lab</code>? The router at home or a public DNS server cannot answer that.</p>
<pre><code>Get-DnsClientServerAddress
Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.5
nltest /dsgetdc:harbourline.lab
</code></pre>
<p>In a company the DHCP server hands out the right address, so nobody types it.</p>
<h2 id="s-prepare-the-account">Prepare the account</h2>
<p>If you do nothing, a new computer lands in the container <strong>Computers</strong>. No Group Policy of an OU reaches it there. Better: create the account first, in the right OU. This is called <strong>pre-staging</strong>.</p>
<pre><code>New-ADComputer WS-30 -Path &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<p>In the console: right-click the OU, <strong>New</strong>, <strong>Computer</strong>. Or name the OU while joining, with <code>-OUPath</code>.</p>
<h2 id="s-join">Join</h2>
<pre><code>Add-Computer -DomainName harbourline.lab -Credential martin.adm
Restart-Computer
</code></pre>
<p>Or with the mouse: <strong>System Properties</strong>, <strong>Computer Name</strong>, <strong>Change...</strong>, Domain. In this lab, click <strong>System</strong> in the blue bar of the Remote Desktop window. The computer says &quot;Welcome to the domain&quot;, and then it wants a restart.</p>
<p>What happens:</p>
<ol>
<li>In the directory, a <strong>computer account</strong> <code>WS-30$</code> is created or filled. The dollar sign at the end marks it as a computer.</li>
<li>Computer and domain agree on a long random password. The computer changes it every 30 days by itself.</li>
<li><strong>Domain Admins</strong> becomes a member of the local group Administrators, and <strong>Domain Users</strong> a member of Users.</li>
<li>The clock follows the domain from now on.</li>
<li>Group Policy arrives.</li>
</ol>
<p>The local accounts stay. They work as before.</p>
<h2 id="s-sign-in">Sign in</h2>
<p>On the sign-in screen, people of the domain can write their name in three ways:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Form</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Name only</td>
<td><code>mary.oakley</code></td>
</tr>
<tr>
<td>Down-level name</td>
<td><code>HARBOURLINE\\mary.oakley</code></td>
</tr>
<tr>
<td>User principal name (UPN)</td>
<td><code>mary.oakley@harbourline.lab</code></td>
</tr>
</tbody></table></div>
<p>For a <strong>local</strong> account, write the name of the computer in front: <code>WS-30\\mary</code>, or short <code>.\\mary</code>.</p>
<h2 id="s-who-may-add-computers">Who may add computers?</h2>
<p>By default, <strong>every user</strong> may join up to <strong>10</strong> computers to the domain. The number is an attribute of the domain: <code>ms-DS-MachineAccountQuota</code>. It was meant to save work in 2000. Today it helps attackers: with any stolen account they can create computer accounts, whose password they know. Several known attacks need exactly that. So set it to 0, and give the right to the IT team only.</p>
<pre><code>Get-ADObject &quot;DC=harbourline,DC=lab&quot; -Properties ms-DS-MachineAccountQuota
Set-ADDomain harbourline.lab -Replace @{&quot;ms-DS-MachineAccountQuota&quot;=&quot;0&quot;}
</code></pre>
<p>A new computer account writes event <strong>4741</strong> into the Security log of the domain controller.</p>
<h2 id="s-the-secure-channel">The secure channel</h2>
<p>The computer uses its password to open a <strong>secure channel</strong> to a domain controller. Through it go sign-ins and policies. If the two sides know different passwords, you read:</p>
<pre><code>The trust relationship between this workstation and the primary domain failed.
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Reason</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>Old state came back</td>
<td>A snapshot or a backup image from two months ago was restored</td>
</tr>
<tr>
<td>The account was reset</td>
<td><strong>Reset Account</strong> in the console, or a new computer with the same name</td>
</tr>
<tr>
<td>The account was deleted</td>
<td>Somebody cleaned up too well</td>
</tr>
</tbody></table></div>
<pre><code>Test-ComputerSecureChannel                              # True or False
Test-ComputerSecureChannel -Repair -Credential martin.adm
</code></pre>
<p>Nobody from the domain can sign in at that moment, so you need a <strong>local administrator</strong> to repair it. That is one reason why every computer should have one with a good, unique password. Later you meet LAPS, which looks after it.</p>
<p>Many people leave the domain and join again instead. This works, too, but it takes two restarts. If the account is deleted by mistake, there is no other way.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-computer" target="_blank" rel="noopener noreferrer">Add-Computer</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-computersecurechannel" target="_blank" rel="noopener noreferrer">Test-ComputerSecureChannel</a></li>
<li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/default-workstation-numbers-join-domain" target="_blank" rel="noopener noreferrer">Default limit to the number of workstations a user can join to the domain</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"05-users",title:"User accounts",summary:"A morning at the help desk. Somebody is locked out, somebody starts, somebody leaves, and three interns come in a list.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["active directory","users","passwords","lockout","csv"],objectives:["Create and change user accounts","Reset passwords and unlock accounts","Treat leavers correctly","Create accounts from a list"],standards:{nist:["SP 800-53 AC-2"],mitre_attack:["T1136.002","T1098"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["aduc","psadmin","ws12","files","guide"],open:["aduc"],notify:{title:"Help desk",body:"8 open tickets. Tyler cannot sign in, Grace has forgotten her password, Nora West starts today, Ben Foster has left."},files:[{path:"/C/Users/martin.adm/Documents/interns.csv",age:1,content:`Name,Sam
Amy Collins,amy.collins
Dan Murray,dan.murray
Ella Grant,ella.grant
`}],ad:{gpos:{"Default Domain Policy":{set:{"lock.n":10,"lock.dur":0,"lock.win":30}}},lockNow:["tyler.reed"],users:{"peter.lane":{name:"Peter Lane",ou:"Harbourline/Staff/Port",dept:"Port",title:"Dock Worker",office:"Northport",pwset:"200d",last:"143d",never:!0},"owen.price":{never:!0}},ws:{}}},checks:[{id:"who",title:"Somebody is locked out. What is the logon name of this person?",type:"answer_submitted",prompt:"Logon name",accept:["tyler.reed","tyler reed"],see:{t:"Forgotten and locked",id:"s-forgotten-and-locked"},near:[{k:"ans",v:"grace.miller",html:"She has forgotten her password. That is another ticket. Who is locked?"},{k:"cmd",re:"^get-aduser.*lockedout",fl:"i",html:"LockedOut must be asked for with <code>-Properties LockedOut</code>. <code>Search-ADAccount -LockedOut</code> is easier."}],hints:["There is a command only for such searches: <code>Search-ADAccount</code>.","It has an option for locked accounts: <code>-LockedOut</code>.","It is <strong>tyler.reed</strong>."],learnHtml:"Somebody typed a wrong password too often. The domain now refuses even the right one. The ticket gives no name, but the directory knows it.",answer:{v:"tyler.reed"},titleHtml:"Somebody is locked out. What is the logon name of this person?"},{id:"unlock",title:"Unlock the account",type:"simulated_state",condition:"notlocked(tyler.reed)",see:{t:"Forgotten and locked",id:"s-forgotten-and-locked"},near:[{k:"cmd",re:"^enable-adaccount tyler",fl:"i",html:"He is not disabled, he is locked. The command is <code>Unlock-ADAccount</code>."}],hints:["The verb is Unlock.","<code>Unlock-ADAccount tyler.reed</code>, or in the console: Properties, Account, <strong>Unlock account</strong>."],learnHtml:"Unlocking does not change the password. If Tyler still knows it, he can work again at once. Ask him what happened: ten wrong tries by himself are fine, ten by somebody else are not.",answer:{cmds:["Unlock-ADAccount tyler.reed"]},titleHtml:"Unlock the account"},{id:"new",title:"Create an account for **Nora West** in the OU `Port`: logon name `nora.west`, switched on",type:"simulated_state",condition:"aduser(nora.west) && adon(nora.west) && adin(nora.west, Port)",see:{t:"Create an account",id:"s-create-an-account"},near:[{k:"if",cond:"aduser(nora.west) && !adin(nora.west, Port)",html:"She exists, but in the wrong place. Right-click her, <strong>Move...</strong>, Port. Next time add <code>-Path</code>."},{k:"if",cond:"aduser(nora.west) && adoff(nora.west)",html:"She exists, but the account is off. Was the password too simple? Then Windows has created her without one. Set a new password, then <code>Enable-ADAccount nora.west</code>."},{k:"cmd",re:`accountpassword ['"]?[a-z0-9]+['"]? `,fl:"i",html:"A plain text is not accepted as a password. First: <code>$p = Read-Host &quot;New password&quot; -AsSecureString</code>."}],hints:["With the console: open Harbourline, Staff, Port. Right-click Port, <strong>New</strong>, <strong>User</strong>.","With PowerShell: first <code>$p = Read-Host &quot;New password&quot; -AsSecureString</code>. Take a long password with letters, digits and signs.","<code>New-ADUser -Name &quot;Nora West&quot; -SamAccountName nora.west -UserPrincipalName nora.west@harbourline.lab -Path &quot;OU=Port,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -AccountPassword $p -Enabled $true</code>"],learnHtml:"Nora starts today at the port. Think of all parts: the names, the right OU, a password, and the switch that turns the account on.",answer:{cmds:['$p = Read-Host "New password" -AsSecureString','New-ADUser -Name "Nora West" -SamAccountName nora.west -UserPrincipalName nora.west@harbourline.lab -Path "OU=Port,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab" -AccountPassword $p -Enabled $true']},titleHtml:"Create an account for <strong>Nora West</strong> in the OU <code>Port</code>: logon name <code>nora.west</code>, switched on"},{id:"attrs",title:"Fill in her department `Port` and her job title `Crane Operator`",type:"simulated_state",condition:"adis(nora.west, Department, Port) && adis(nora.west, Title, Crane Operator)",see:{t:"Settings of the account",id:"s-settings-of-the-account"},near:[{k:"if",cond:"adis(nora.west, Department, Port) && !adis(nora.west, Title, Crane Operator)",html:"The department is right. Now the title: <code>-Title &quot;Crane Operator&quot;</code>."}],hints:["The command to change a user is <code>Set-ADUser</code>.","The options are <code>-Department</code> and <code>-Title</code>. A title with a space needs quotes.","<code>Set-ADUser nora.west -Department Port -Title &quot;Crane Operator&quot;</code>"],learnHtml:"These attributes are not only decoration. The address book shows them, and many companies give rights or licences by department.",answer:{cmds:['Set-ADUser nora.west -Department Port -Title "Crane Operator"']},titleHtml:"Fill in her department <code>Port</code> and her job title <code>Crane Operator</code>"},{id:"reset",title:"Grace Miller has forgotten her password. Give her a new one, which she must change at the next sign-in",type:"simulated_state",condition:"pwnew(grace.miller) && adLike(grace.miller, PasswordExpired, /true/)",see:{t:"Forgotten and locked",id:"s-forgotten-and-locked"},near:[{k:"if",cond:"pwnew(grace.miller) && !adLike(grace.miller, PasswordExpired, /true/)",html:"The password is new. Now force her to change it: <code>Set-ADUser grace.miller -ChangePasswordAtLogon $true</code>."},{k:"cmd",re:"^set-adaccountpassword grace\\.miller -newpassword",fl:"i",html:"Without <code>-Reset</code>, PowerShell asks for the old password. Grace does not know it."}],hints:["Two steps: a new password, then the setting. In the console, <strong>Reset Password...</strong> does both.","<code>Set-ADAccountPassword grace.miller -Reset -NewPassword $p</code>","Then <code>Set-ADUser grace.miller -ChangePasswordAtLogon $true</code>"],learnHtml:"You set a first password and tell it to Grace on the phone. Because two people know it now, she must choose her own one at the next sign-in. You called her back on her number, of course.",answer:{cmds:['$p = Read-Host "New password" -AsSecureString',"Set-ADAccountPassword grace.miller -Reset -NewPassword $p","Set-ADUser grace.miller -ChangePasswordAtLogon $true"]},titleHtml:"Grace Miller has forgotten her password. Give her a new one, which she must change at the next sign-in"},{id:"first",title:"Play Grace: sign in on WS-12 with your new password, and choose another one",type:"simulated_state",condition:"pwchanged == grace.miller",see:{t:"Forgotten and locked",id:"s-forgotten-and-locked"},near:[{k:"if",cond:"logon-failed",html:"If the password is refused, set it once more on DC01, and write it down for a moment."}],hints:["Open <strong>Remote Desktop</strong>. The sign-in screen of WS-12 is waiting.","Sign in as <code>grace.miller</code> with the password that you have just set.","Type a new password twice. It needs capital and small letters and a digit, and not her name."],learnHtml:"See it from the other side. Windows accepts the first password only for one thing: to choose a new one. It must follow the rules of the domain, and it must not be the same.",answer:{steps:["Type a new password twice.","It needs capital and small letters and a digit, and not her name."]},titleHtml:"Play Grace: sign in on WS-12 with your new password, and choose another one"},{id:"ends",title:"The contract of Ruth Palmer ends on **31 December 2026**. Let her account end with it",type:"simulated_state",condition:"adexpires(ruth.palmer, 2026-12-31)",see:{t:"Settings of the account",id:"s-settings-of-the-account"},near:[{k:"cmd",re:"accountexpiration.*(2026-12-31|12\\/31\\/2026|31 dec)",fl:"i",html:"That is the first second of 31 December, so she could not work on her last day. Use <code>2027-01-01</code>."},{k:"if",cond:"adoff(ruth.palmer)",html:"She still works here until December. Enable her account again, and set only the end."}],hints:["In the console: Properties, Account, <strong>End of:</strong>. In PowerShell: <code>Set-ADAccountExpiration</code>.","In PowerShell the date is the moment of the end, so the first second of 2027.","<code>Set-ADAccountExpiration ruth.palmer -DateTime &quot;2027-01-01&quot;</code>"],learnHtml:"If you know the last day already, tell the account now. Nobody has to remember it at the end of December, when half of the team is on holiday.",answer:{cmds:['Set-ADAccountExpiration ruth.palmer -DateTime "2027-01-01"']},titleHtml:"The contract of Ruth Palmer ends on <strong>31 December 2026</strong>. Let her account end with it"},{id:"leave",title:"Ben Foster has left. Disable his account, and move it into the OU `Disabled`",type:"simulated_state",condition:"adoff(ben.foster) && adin(ben.foster, Disabled)",see:{t:"When somebody leaves",id:"s-when-somebody-leaves"},near:[{k:"if",cond:"adoff(ben.foster) && !adin(ben.foster, Disabled)",html:"Disabled. Now move him into the OU Disabled below Harbourline."},{k:"if",cond:"adin(ben.foster, Disabled) && adon(ben.foster)",html:"Moving alone does not lock anything. Disable the account, too."},{k:"if",cond:"noaduser(ben.foster)",html:"Deleted, with all his rights and his history. Press Reset, and disable him instead."}],hints:["<code>Disable-ADAccount ben.foster</code>","<code>Move-ADObject</code> wants an object, so begin with <code>Get-ADUser ben.foster</code> and a pipe.","<code>Get-ADUser ben.foster | Move-ADObject -TargetPath &quot;OU=Disabled,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"Two steps. The first one closes the door. The second one keeps the department tidy, and takes away the policies and the delegated helpers of Sales.",answer:{cmds:["Disable-ADAccount ben.foster",'Get-ADUser ben.foster | Move-ADObject -TargetPath "OU=Disabled,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"Ben Foster has left. Disable his account, and move it into the OU <code>Disabled</code>"},{id:"idle",title:"Besides the built-in Administrator, one enabled user account has not been used for more than 90 days. Which one?",type:"answer_submitted",prompt:"Logon name",accept:["peter.lane","peter lane"],see:{t:"Clean up",id:"s-clean-up"},near:[{k:"ans",v:"helen.shaw",html:"She has left, and her account is already disabled. Which one is still enabled?"},{k:"ans",v:"krbtgt",html:"This one belongs to Kerberos and is always disabled."}],hints:["<code>Search-ADAccount</code> has the option <code>-AccountInactive</code>, together with <code>-TimeSpan</code> in days.","<code>Search-ADAccount -AccountInactive -TimeSpan 90 -UsersOnly | Select-Object Name, Enabled, LastLogonDate</code>","Administrator is built in. The other one that is enabled is <strong>peter.lane</strong>."],learnHtml:"An account that sleeps for months belongs to somebody who has left, or who never came. An attacker who finds its password can work with it for a long time.",answer:{v:"peter.lane"},titleHtml:"Besides the built-in Administrator, one enabled user account has not been used for more than 90 days. Which one?"},{id:"never",title:"Whose password in the OU `Port` **never expires**, although he works here every day?",type:"answer_submitted",prompt:"Logon name",accept:["owen.price","owen price"],see:{t:"Clean up",id:"s-clean-up"},near:[{k:"ans",v:"peter.lane",html:"He has not been here for 143 days. Who in Port works every day?"},{k:"ans",v:"svc-sql",html:"A service, and not in the OU Port. Look for a person."}],hints:["<code>Search-ADAccount -PasswordNeverExpires -UsersOnly</code> lists all of them.","Two people from Port are in the list. One of them has not been here for months.","The other one is <strong>owen.price</strong>."],learnHtml:"With this setting, the rule of the domain about old passwords does not count. For people there is hardly ever a good reason. Often somebody clicked it once to end a ticket quickly.",answer:{v:"owen.price"},titleHtml:"Whose password in the OU <code>Port</code> <strong>never expires</strong>, although he works here every day?"},{id:"fix",title:"Take this special right away from him",type:"simulated_state",condition:"adLike(owen.price, PasswordNeverExpires, /false/)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"cmd",re:"passwordneverexpires false",fl:"i",html:"It needs the dollar sign: <code>$false</code>."}],hints:["Use <code>Set-ADUser</code>, with the same word as the property.","<code>$false</code> means no.","<code>Set-ADUser owen.price -PasswordNeverExpires $false</code>"],learnHtml:"His password now follows the rule again. If it is older than the maximum age, he must change it at the next sign-in, so tell him before you do it.",answer:{cmds:["Set-ADUser owen.price -PasswordNeverExpires $false"]},titleHtml:"Take this special right away from him"},{id:"csv",title:"Three interns are in `Documents\\interns.csv`. Create all three in the OU `Sales`, switched on",type:"simulated_state",condition:"adon(amy.collins) && adon(dan.murray) && adon(ella.grant) && adin(amy.collins, Sales) && adin(dan.murray, Sales) && adin(ella.grant, Sales)",see:{t:"Many at once",id:"s-many-at-once"},near:[{k:"if",cond:"aduser(amy.collins) && !adin(amy.collins, Sales)",html:"They exist, but not in Sales. Move them, or delete them and try again with <code>-Path</code>."},{k:"if",cond:"aduser(amy.collins) && adoff(amy.collins)",html:"They exist, but they are switched off. If the password was too simple, they have none: set a better one with <code>Set-ADAccountPassword -Reset</code>, then use <code>Enable-ADAccount</code>."}],hints:["Look at the list: <code>Import-Csv C:\\Users\\martin.adm\\Documents\\interns.csv</code>. The columns are Name and Sam.","Send it to <code>ForEach-Object { New-ADUser ... }</code>. Inside, <code>$_.Name</code> and <code>$_.Sam</code> are the values of the line.","<code>Import-Csv C:\\Users\\martin.adm\\Documents\\interns.csv | ForEach-Object { New-ADUser -Name $_.Name -SamAccountName $_.Sam -Path &quot;OU=Sales,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -AccountPassword $p -Enabled $true }</code>"],learnHtml:"Three are quick to click, three hundred are not. The list comes from personnel, and each line becomes one account.",answer:{cmds:['$p = Read-Host "New password" -AsSecureString','Import-Csv C:\\Users\\martin.adm\\Documents\\interns.csv | ForEach-Object { New-ADUser -Name $_.Name -SamAccountName $_.Sam -Path "OU=Sales,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab" -AccountPassword $p -Enabled $true }']},titleHtml:"Three interns are in <code>Documents\\interns.csv</code>. Create all three in the OU <code>Sales</code>, switched on"}],flags:[],quiz:[{id:"q1",prompt:"Which of these is a **user principal name**?",options:["S-1-5-21-2718281828-1111","HARBOURLINE\\paige.riley","paige.riley@harbourline.lab","CN=Paige Riley,OU=Finance,DC=lab"],correct:2,explanation:"It looks like a mail address and is often the same. The first one is the down-level name with the NetBIOS name in front.",promptHtml:"Which of these is a <strong>user principal name</strong>?",optionsHtml:["S-1-5-21-2718281828-1111","HARBOURLINE\\paige.riley",'<a href="mailto:paige.riley@harbourline.lab" target="_blank" rel="noopener noreferrer">paige.riley@harbourline.lab</a>',"CN=Paige Riley,OU=Finance,DC=lab"],explHtml:"It looks like a mail address and is often the same. The first one is the down-level name with the NetBIOS name in front."},{id:"q2",prompt:"Someone calls and asks for a new password for her colleague, who is on holiday. What do you do?",options:["Ask her for the old password first","Refuse, and call the owner of the account back on a known number","Set it, and write the reason in the description field of the account","Set it, but only a short one"],correct:1,explanation:"Calling the help desk with a good story is one of the oldest ways in. A reset needs proof of who is asking.",promptHtml:"Someone calls and asks for a new password for her colleague, who is on holiday. What do you do?",optionsHtml:["Ask her for the old password first","Refuse, and call the owner of the account back on a known number","Set it, and write the reason in the description field of the account","Set it, but only a short one"],explHtml:"Calling the help desk with a good story is one of the oldest ways in. A reset needs proof of who is asking."},{id:"q3",prompt:"Why does a person get locked out again and again, minutes after each unlock?",options:["Active Directory is full and must be made larger","The account is too old","The person has too many groups","Some device still tries an old saved password"],correct:3,explanation:"Typical are a phone, a mapped drive, a service or a forgotten session. Event 4740 on the domain controller names the computer.",promptHtml:"Why does a person get locked out again and again, minutes after each unlock?",optionsHtml:["Active Directory is full and must be made larger","The account is too old","The person has too many groups","Some device still tries an old saved password"],explHtml:"Typical are a phone, a mapped drive, a service or a forgotten session. Event 4740 on the domain controller names the computer."},{id:"q4",prompt:"A new password was set by the help desk. Why should the user change it at the next sign-in?",options:["To test the keyboard","Then only she knows it","Otherwise the account is deleted","The first password is always too short for Windows"],correct:1,explanation:"Two people know the first one. After the change nobody can say that it was somebody from the help desk.",promptHtml:"A new password was set by the help desk. Why should the user change it at the next sign-in?",optionsHtml:["To test the keyboard","Then only she knows it","Otherwise the account is deleted","The first password is always too short for Windows"],explHtml:"Two people know the first one. After the change nobody can say that it was somebody from the help desk."},{id:"q5",prompt:"What is wrong with a service that runs under the account of a person?",options:["Services cannot read passwords","It stops when she changes her password or leaves","The person can no longer open mails while it runs","Nothing, this is the usual way"],correct:1,explanation:"Services get accounts of their own. Lab 13 is about them.",promptHtml:"What is wrong with a service that runs under the account of a person?",optionsHtml:["Services cannot read passwords","It stops when she changes her password or leaves","The person can no longer open mails while it runs","Nothing, this is the usual way"],explHtml:"Services get accounts of their own. Lab 13 is about them."}],groups:[{title:"Two tickets before coffee",checks:["who","unlock"]},{title:"People come",checks:["new","attrs","reset","first"]},{title:"People go",checks:["ends","leave"]},{title:"Tidy up",checks:["idle","never","fix","csv"]}],walk:`<ol>
<li><code>Search-ADAccount -LockedOut</code>: tyler.reed</li>
<li><code>Unlock-ADAccount tyler.reed</code></li>
<li><code>$p = Read-Host &quot;New password&quot; -AsSecureString</code>, then <code>New-ADUser ...</code></li>
<li><code>Set-ADUser nora.west -Department Port -Title &quot;Crane Operator&quot;</code></li>
<li><code>Set-ADAccountPassword grace.miller -Reset -NewPassword $p</code>, <code>Set-ADUser grace.miller -ChangePasswordAtLogon $true</code></li>
<li>Remote Desktop: sign in as grace.miller, choose a new password</li>
<li><code>Set-ADAccountExpiration ruth.palmer -DateTime &quot;2027-01-01&quot;</code></li>
<li><code>Disable-ADAccount ben.foster</code>, then move him to Disabled</li>
<li><code>Search-ADAccount -AccountInactive -TimeSpan 90 -UsersOnly</code>: peter.lane</li>
<li><code>Search-ADAccount -PasswordNeverExpires</code>: owen.price</li>
<li><code>Set-ADUser owen.price -PasswordNeverExpires $false</code></li>
<li><code>Import-Csv ... | ForEach-Object { New-ADUser ... }</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The names of an account, and its most important settings</li>
<li>How to create accounts, one by one and from a list</li>
<li>How to reset, unlock, expire and disable</li>
<li>How to find accounts that should not be there</li>
</ul>
<h2 id="s-one-person-several-names">One person, several names</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Name</th>
<th>Example</th>
<th>Rule</th>
</tr>
</thead>
<tbody><tr>
<td>Logon name (<code>SamAccountName</code>)</td>
<td><code>nora.west</code></td>
<td>Unique in the domain, 20 characters or fewer</td>
</tr>
<tr>
<td>User principal name (UPN)</td>
<td><code>nora.west@harbourline.lab</code></td>
<td>Unique in the forest, looks like a mail address</td>
</tr>
<tr>
<td>Full name (<code>Name</code>, CN)</td>
<td><code>Nora West</code></td>
<td>Unique inside one OU</td>
</tr>
<tr>
<td>Display name</td>
<td><code>Nora West</code></td>
<td>What colleagues see</td>
</tr>
<tr>
<td>SID</td>
<td><code>S-1-5-21-...-1141</code></td>
<td>Made by the domain, never changes</td>
</tr>
</tbody></table></div>
<p>You can change every name. The SID stays, and all rights hang on it.</p>
<h2 id="s-create-an-account">Create an account</h2>
<p>In the console: right-click the OU, <strong>New</strong>, <strong>User</strong>. The wizard asks for the names, then for the password.</p>
<p>In PowerShell, read the password first, so that nobody sees it:</p>
<pre><code>$p = Read-Host &quot;New password&quot; -AsSecureString
New-ADUser -Name &quot;Nora West&quot; -SamAccountName nora.west \`
  -UserPrincipalName nora.west@harbourline.lab \`
  -Path &quot;OU=Port,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; \`
  -AccountPassword $p -Enabled $true
</code></pre>
<p>The sign \` at the end of a line means: the command goes on. You can also write everything in one line.</p>
<p>Two classic mistakes:</p>
<ul>
<li>Without <code>-Path</code>, the account lands in the container Users.</li>
<li>Without <code>-Enabled $true</code>, the account is switched off. PowerShell does not say a word about it.</li>
</ul>
<p>If the password is too simple, you see an error, but the account is created all the same. It has no password and is disabled. Set a better password, then use <code>Enable-ADAccount</code>.</p>
<h2 id="s-settings-of-the-account">Settings of the account</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>In the console</th>
<th>In PowerShell</th>
<th>Use it</th>
</tr>
</thead>
<tbody><tr>
<td>User must change password at next logon</td>
<td><code>-ChangePasswordAtLogon $true</code></td>
<td>After every reset</td>
</tr>
<tr>
<td>Password never expires</td>
<td><code>-PasswordNeverExpires $true</code></td>
<td>Not for people</td>
</tr>
<tr>
<td>Account expires: End of</td>
<td><code>Set-ADAccountExpiration</code></td>
<td>Contracts with an end</td>
</tr>
<tr>
<td>Account is disabled</td>
<td><code>Disable-ADAccount</code></td>
<td>Leavers</td>
</tr>
</tbody></table></div>
<pre><code>Set-ADUser nora.west -Department Port -Title &quot;Crane Operator&quot;
Set-ADAccountExpiration ruth.palmer -DateTime &quot;2027-01-01&quot;
</code></pre>
<p>The date in PowerShell is the moment when the account ends: 1 January, 00:00. The console asks for the last day instead: &quot;End of 31 December&quot;.</p>
<h2 id="s-forgotten-and-locked">Forgotten and locked</h2>
<p>These are two different problems:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Forgotten password</th>
<th>Locked account</th>
</tr>
</thead>
<tbody><tr>
<td>Reason</td>
<td>She does not know it</td>
<td>Too many wrong tries</td>
</tr>
<tr>
<td>Help</td>
<td><code>Set-ADAccountPassword -Reset</code></td>
<td><code>Unlock-ADAccount</code></td>
</tr>
<tr>
<td>Property</td>
<td></td>
<td><code>LockedOut</code></td>
</tr>
</tbody></table></div>
<pre><code>Search-ADAccount -LockedOut
Unlock-ADAccount tyler.reed

Set-ADAccountPassword grace.miller -Reset -NewPassword $p
Set-ADUser grace.miller -ChangePasswordAtLogon $true
</code></pre>
<p>Before you reset a password, <strong>make sure who is asking</strong>. Call back on a number that you know. In several big break-ins, the attackers did not hack anything. They called the help desk.</p>
<p>If an account is locked again after some minutes, look for a device that still tries the old password. The event <strong>4740</strong> on the domain controller contains the name of this computer (Caller Computer Name):</p>
<pre><code>(Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4740} -MaxEvents 1).Message
</code></pre>
<p>If many accounts are locked at once, somebody is guessing.</p>
<h2 id="s-when-somebody-leaves">When somebody leaves</h2>
<ol>
<li>Disable the account on the last day, not some days later.</li>
<li>Move it into an OU for leavers.</li>
<li>Take it out of its groups, and write down which ones they were.</li>
<li>Delete it after some months, when nobody misses anything.</li>
</ol>
<pre><code>Disable-ADAccount ben.foster
Get-ADUser ben.foster | Move-ADObject -TargetPath &quot;OU=Disabled,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<p>The second line uses the pipeline: <code>Move-ADObject</code> needs the distinguished name or the object, not the logon name.</p>
<h2 id="s-clean-up">Clean up</h2>
<p>Accounts that nobody uses are the best hiding place for an attacker, because nobody notices a sign-in.</p>
<pre><code>Search-ADAccount -AccountInactive -TimeSpan 90 -UsersOnly
Search-ADAccount -PasswordNeverExpires
Search-ADAccount -AccountDisabled
Get-ADUser -Filter &#39;PasswordNeverExpires -eq $true&#39; -SearchBase &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<p>Important: the attribute behind LastLogonDate is copied between the domain controllers only every 9 to 14 days. So it is good for &quot;more than 90 days&quot;, but not for &quot;yesterday&quot;.</p>
<h2 id="s-many-at-once">Many at once</h2>
<p>Personnel sends a list, and you do not want to click a hundred times. Every line of the CSV file becomes an object, and <code>$_.Name</code> is the value of the column Name:</p>
<pre><code>Import-Csv .\\interns.csv | ForEach-Object {
  New-ADUser -Name $_.Name -SamAccountName $_.Sam -AccountPassword $p -Enabled $true \`
    -Path &quot;OU=Sales,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
}
</code></pre>
<p>Look at the list first, with <code>Import-Csv</code> alone. Here all of them get the same first password. In real life each person gets a different one.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/activedirectory/new-aduser" target="_blank" rel="noopener noreferrer">New-ADUser</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/activedirectory/search-adaccount" target="_blank" rel="noopener noreferrer">Search-ADAccount</a></li>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740" target="_blank" rel="noopener noreferrer">Event 4740: a user account was locked out</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"06-groups",title:"Groups, scopes and AGDLP",summary:"Rights are given to groups, never to people. Learn which kind of group is for what, give a new team access to one folder, and find somebody who is an administrator without looking like one.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["active directory","groups","agdlp","scope","privileged groups"],objectives:["Choose scope and type of a group","Build access with the AGDLP pattern","Explain why a new sign-in is needed","Find nested members of powerful groups"],standards:{nist:["SP 800-53 AC-3","SP 800-53 AC-6"],mitre_attack:["T1069.002","T1098.007"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["aduc","psadmin","ws12","guide"],open:["aduc"],notify:{title:"From Paige",body:"Sarah Hill and Jason Cole check our books this month. They need to read the folder Finance on FILES01, but they must not change anything."},ad:{groups:{"GG-Projects":{desc:"Project Crane 2025",members:["chloe.ward","luke.bennett"]},"Domain Admins":{members:["GG-Projects"]}},ws:{user:"sarah.hill"}}},checks:[{id:"scope",title:"What is the **scope** of the group `GG-Finance`?",type:"answer_submitted",prompt:"Scope",accept:["global"],see:{t:"Three scopes",id:"s-three-scopes"},near:[{k:"ans",v:"security",html:"That is the type, GroupCategory. The scope is one line further."}],hints:["<code>Get-ADGroup GG-Finance</code>","Look at the line GroupScope.","It is <strong>Global</strong>."],learnHtml:"The names at Harbourline tell you the kind: GG stands for global, DL for domain local. But a name is only a promise. The property is the truth.",answer:{v:"global"},titleHtml:"What is the <strong>scope</strong> of the group <code>GG-Finance</code>?"},{id:"member",title:"`DL-Finance-Modify` may change the folder Finance. Who is its only direct member?",type:"answer_submitted",prompt:"Name",accept:["gg-finance"],see:{t:"AGDLP",id:"s-agdlp"},near:[{k:"ans",v:"paige.riley",html:"She has the right, but not directly. She is in the group that is the member."}],hints:["<code>Get-ADGroupMember</code> and the name of the group.","Only one member is listed, and its class is group.","It is <strong>GG-Finance</strong>."],learnHtml:"A good domain local group has only groups as members, not people. Then its name says what is allowed, and the members say who.",answer:{v:"gg-finance"},titleHtml:"<code>DL-Finance-Modify</code> may change the folder Finance. Who is its only direct member?"},{id:"deep",title:"How many **people** get rights through `DL-Shipping-Modify`, with all groups inside it?",type:"answer_submitted",prompt:"Number",accept:["10","ten"],see:{t:"Look inside",id:"s-look-inside"},near:[{k:"ans",v:"2",html:"These are the two groups. How many people are inside them? Use <code>-Recursive</code>."}],hints:["Add one option to <code>Get-ADGroupMember</code>, so that it opens all groups inside.","<code>(Get-ADGroupMember DL-Shipping-Modify -Recursive).Count</code>","There are <strong>10</strong>: four from Operations and six from Port."],learnHtml:"The number that counts for security is not the number of direct members, but the number of people behind them.",answer:{v:"10"},titleHtml:"How many <strong>people</strong> get rights through <code>DL-Shipping-Modify</code>, with all groups inside it?"},{id:"mail",title:"The group `Everyone at Harbourline` cannot be used for rights. What is its **GroupCategory**?",type:"answer_submitted",prompt:"Category",accept:["distribution"],see:{t:"Two types",id:"s-two-types"},near:[{k:"ans",v:"universal",html:"That is the scope. The category says whether it can give rights."}],hints:["Its logon name is <code>all-staff</code>. In the console you find it in the OU Groups.","<code>(Get-ADGroup all-staff).GroupCategory</code>","It is a <strong>Distribution</strong> group."],learnHtml:"This group is only a list of addresses. Windows does not write it into the token, so a folder with this group in its permissions stays closed. In the console, look at the column Type.",answer:{v:"distribution"},titleHtml:"The group <code>Everyone at Harbourline</code> cannot be used for rights. What is its <strong>GroupCategory</strong>?"},{id:"gg",title:"Create a **global security** group `GG-Audit` in the OU `Groups`",type:"simulated_state",condition:"adgroup(GG-Audit, Global, Security) && adin(GG-Audit, Groups)",see:{t:"AGDLP",id:"s-agdlp"},near:[{k:"if",cond:"adgroup(GG-Audit) && !adin(GG-Audit, Groups)",html:"It exists, but in the wrong place. Move it into Harbourline, Groups."},{k:"if",cond:"adgroup(GG-Audit, DomainLocal)",html:"Domain local is for rights on a resource. This is a group of people: global. Delete it and make it again."}],hints:["In the console: right-click the OU Groups, <strong>New</strong>, <strong>Group</strong>. Global and Security are already chosen.","In PowerShell: <code>New-ADGroup</code> with <code>-GroupScope Global</code> and <code>-Path</code>.","<code>New-ADGroup GG-Audit -GroupScope Global -Path &quot;OU=Groups,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"First the role. &quot;The auditors&quot; is a group of people with the same job, so it is global. Next year other people will be in it, and nothing else has to change.",answer:{cmds:['New-ADGroup GG-Audit -GroupScope Global -Path "OU=Groups,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"Create a <strong>global security</strong> group <code>GG-Audit</code> in the OU <code>Groups</code>"},{id:"people",title:"Make `sarah.hill` and `jason.cole` members of `GG-Audit`",type:"simulated_state",condition:"admember(GG-Audit, sarah.hill) && admember(GG-Audit, jason.cole)",see:{t:"AGDLP",id:"s-agdlp"},near:[{k:"if",cond:"admember(GG-Audit, sarah.hill) && !admember(GG-Audit, jason.cole)",html:"Sarah is in. Jason Cole is missing."},{k:"if",cond:"admember(GG-Audit, jason.adm)",html:"That is Jason&#39;s administrator account. For daily work he uses <code>jason.cole</code>."}],hints:["<code>Add-ADGroupMember</code>: first the group, then <code>-Members</code>.","<code>Add-ADGroupMember GG-Audit -Members sarah.hill, jason.cole</code>"],learnHtml:"Now the people. Several members are written with commas between them.",answer:{cmds:["Add-ADGroupMember GG-Audit -Members sarah.hill, jason.cole"]},titleHtml:"Make <code>sarah.hill</code> and <code>jason.cole</code> members of <code>GG-Audit</code>"},{id:"nest",title:"Now connect the role with the right: make `GG-Audit` a member of `DL-Finance-Read`",type:"simulated_state",condition:"admember(DL-Finance-Read, GG-Audit)",see:{t:"AGDLP",id:"s-agdlp"},near:[{k:"if",cond:"admember(DL-Finance-Modify, GG-Audit)",html:"That one allows changes. Paige wants them to read only. Take GG-Audit out again and use <code>DL-Finance-Read</code>."},{k:"if",cond:"admember(GG-Audit, DL-Finance-Read)",html:"The other way round: the role goes into the right."},{k:"if",cond:"admember(DL-Finance-Read, sarah.hill)",html:"That works, but then nobody knows why she is there. Put the group GG-Audit into it."}],hints:["The same command. This time the member is a group.","<code>Add-ADGroupMember DL-Finance-Read -Members GG-Audit</code>"],learnHtml:"One line connects the role with the right. The folder on FILES01 knows only the group DL-Finance-Read, and you do not have to touch it.",answer:{cmds:["Add-ADGroupMember DL-Finance-Read -Members GG-Audit"]},titleHtml:"Now connect the role with the right: make <code>GG-Audit</code> a member of <code>DL-Finance-Read</code>"},{id:"early",title:"Sarah is signed in on WS-12. Try there to open `\\\\files01\\Finance`. What does Windows say about the path?",type:"answer_submitted",prompt:"Access is ...",accept:["denied","access is denied","/denied/"],see:{t:"The token knows only the past",id:"s-the-token-knows-only-the-past"},near:[{k:"if",cond:"wsin(GG-Audit)",html:"You have already signed in again, so it works now. The answer is what Windows said before: Access is denied."}],hints:["Go to <strong>Remote Desktop</strong>. In the blue bar you see that Sarah is signed in.","<code>dir \\\\files01\\Finance</code>","The message says: Access to the path is <strong>denied</strong>."],learnHtml:"Sarah signed in this morning, before you made the group. Her token was written then, and nobody changes it afterwards. Users will call you now, and you will know the answer.",answer:{v:"denied"},titleHtml:"Sarah is signed in on WS-12. Try there to open <code>\\\\files01\\Finance</code>. What does Windows say about the path?"},{id:"again",title:"Sign Sarah out and in again on WS-12. Password `Tide-Table-2026!`",type:"simulated_state",condition:"wsuser(sarah.hill) && wsin(GG-Audit)",see:{t:"The token knows only the past",id:"s-the-token-knows-only-the-past"},near:[{k:"if",cond:"wsuser(sarah.hill) && !wsin(GG-Audit) && admember(GG-Audit, sarah.hill)",html:"This is still the old session. Use <strong>Sign out</strong> first."}],hints:["Click <strong>Sign out</strong> in the blue bar.","Sign in as <code>sarah.hill</code> with <code>Tide-Table-2026!</code>."],learnHtml:"At the new sign-in, the domain writes a fresh list of groups. Later you can check it with <code>whoami /groups</code>.",answer:{steps:["Sign in as <code>sarah.hill</code> with <code>Tide-Table-2026!</code>."]},titleHtml:"Sign Sarah out and in again on WS-12. Password <code>Tide-Table-2026!</code>"},{id:"read",title:"Now read `budget-2027.csv` in this share. How much money does Port get?",type:"answer_submitted",prompt:"Amount",accept:["109000","109,000","109.000"],see:{t:"AGDLP",id:"s-agdlp"},near:[{k:"ans",v:"52000",html:"That is Operations. Look at the line Port."}],hints:["<code>dir \\\\files01\\Finance</code> shows the files now.","<code>type \\\\files01\\Finance\\budget-2027.csv</code>","Port gets <strong>109000</strong>."],learnHtml:"Four links of a chain: Sarah, the role, the right, the folder. She has never been written into the permissions of the server.",answer:{v:"109000"},titleHtml:"Now read <code>budget-2027.csv</code> in this share. How much money does Port get?"},{id:"hidden",title:"Back on DC01. `Domain Admins` has a group as a member that does not belong there. Which one?",type:"answer_submitted",prompt:"Group",accept:["gg-projects"],see:{t:"Groups with power",id:"s-groups-with-power"},near:[{k:"ans",v:"administrator",html:"This one is built in and always there. Look for a group."}],hints:["<code>Get-ADGroupMember &quot;Domain Admins&quot;</code>. The name has a space, so it needs quotes.","One member has the class group.","It is <strong>GG-Projects</strong>."],learnHtml:"Check the powerful groups often. Direct members should be a few administration accounts, each with a name that you can explain.",answer:{v:"gg-projects"},titleHtml:"Back on DC01. <code>Domain Admins</code> has a group as a member that does not belong there. Which one?"},{id:"full",title:"How many accounts are Domain Admins in reality, with nested groups?",type:"answer_submitted",prompt:"Number",accept:["4","four"],see:{t:"Look inside",id:"s-look-inside"},near:[{k:"ans",v:"3",html:"That is the first level. Open the group inside with <code>-Recursive</code>."}],hints:["The same command as in the third task.","<code>Get-ADGroupMember &quot;Domain Admins&quot; -Recursive</code>","There are <strong>4</strong>."],learnHtml:"Administrator and martin.adm are expected. The others are two people from Sales and Port who worked on a project last year. They can open every file and every computer of the company, and probably do not know it.",answer:{v:"4"},titleHtml:"How many accounts are Domain Admins in reality, with nested groups?"},{id:"out",title:"Take this group out of `Domain Admins`",type:"simulated_state",condition:"noadmember(Domain Admins, GG-Projects)",see:{t:"Groups with power",id:"s-groups-with-power"},near:[{k:"if",cond:"noadgroup(GG-Projects)",html:"The whole group is gone. It would have been enough to take it out of Domain Admins."}],hints:["The opposite of <code>Add-ADGroupMember</code> is <code>Remove-ADGroupMember</code>.","<code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members GG-Projects</code>, and confirm with Y."],learnHtml:"Remove the group from Domain Admins, but do not delete it. Perhaps the project still uses it for something harmless. Then ask who added it. The event 4728 would have told you on the same day.",answer:{cmds:['Remove-ADGroupMember "Domain Admins" -Members GG-Projects']},titleHtml:"Take this group out of <code>Domain Admins</code>"}],flags:[],quiz:[{id:"q1",prompt:"What does AGDLP say?",options:["All Groups Delete Local Permissions every night","Administrators Give Direct Long-term Permissions","Accounts into Domain Local groups, Permissions into Global groups","Accounts into Global groups, those into Domain Local groups, which get the Permission"],correct:3,explanation:"People belong to roles (global), roles are connected with resources (domain local).",promptHtml:"What does AGDLP say?",optionsHtml:["All Groups Delete Local Permissions every night","Administrators Give Direct Long-term Permissions","Accounts into Domain Local groups, Permissions into Global groups","Accounts into Global groups, those into Domain Local groups, which get the Permission"],explHtml:"People belong to roles (global), roles are connected with resources (domain local)."},{id:"q2",prompt:"A new member of a group still gets Access is denied. What is the first idea?",options:["The group needs a longer name and a description","She must sign out and in again","The group is too new and needs a day","The file is broken"],correct:1,explanation:"The list of groups is written into the token at sign-in. The old token does not change.",promptHtml:"A new member of a group still gets Access is denied. What is the first idea?",optionsHtml:["The group needs a longer name and a description","She must sign out and in again","The group is too new and needs a day","The file is broken"],explHtml:"The list of groups is written into the token at sign-in. The old token does not change."},{id:"q3",prompt:"Which group can contain accounts from another trusted domain, and give rights on a server here?",options:["None","Distribution","Global","Domain local"],correct:3,explanation:"A domain local group accepts members from everywhere, but it gives rights only in its own domain.",promptHtml:"Which group can contain accounts from another trusted domain, and give rights on a server here?",optionsHtml:["None","Distribution","Global","Domain local"],explHtml:"A domain local group accepts members from everywhere, but it gives rights only in its own domain."},{id:"q4",prompt:"Why is it bad to give a folder directly to **Ben Foster**?",options:["People cannot be in the list of a folder","Windows forbids this","After he moves to another job, nobody remembers the entry","The folder gets slower with each person who is added to it"],correct:2,explanation:"With groups, you change the membership in one place. Entries of single people stay on servers for years.",promptHtml:"Why is it bad to give a folder directly to <strong>Ben Foster</strong>?",optionsHtml:["People cannot be in the list of a folder","Windows forbids this","After he moves to another job, nobody remembers the entry","The folder gets slower with each person who is added to it"],explHtml:"With groups, you change the membership in one place. Entries of single people stay on servers for years."},{id:"q5",prompt:"Which of these groups is **not** as harmless as its name sounds?",options:["GG-Sales","Domain Guests","Domain Users","Backup Operators"],correct:3,explanation:"Its members may read every file on a domain controller for a backup, also the database with all hashes.",promptHtml:"Which of these groups is <strong>not</strong> as harmless as its name sounds?",optionsHtml:["GG-Sales","Domain Guests","Domain Users","Backup Operators"],explHtml:"Its members may read every file on a domain controller for a backup, also the database with all hashes."}],groups:[{title:"Which kind of group?",checks:["scope","member","deep","mail"]},{title:"A new team",checks:["gg","people","nest"]},{title:"It does not work!",checks:["early","again","read"]},{title:"An administrator in disguise",checks:["hidden","full","out"]}],walk:`<ol>
<li><code>(Get-ADGroup GG-Finance).GroupScope</code>: Global</li>
<li><code>Get-ADGroupMember DL-Finance-Modify</code>: GG-Finance</li>
<li><code>(Get-ADGroupMember DL-Shipping-Modify -Recursive).Count</code>: 10</li>
<li><code>(Get-ADGroup all-staff).GroupCategory</code>: Distribution</li>
<li><code>New-ADGroup GG-Audit -GroupScope Global -Path &quot;OU=Groups,OU=Harbourline,DC=harbourline,DC=lab&quot;</code></li>
<li><code>Add-ADGroupMember GG-Audit -Members sarah.hill, jason.cole</code></li>
<li><code>Add-ADGroupMember DL-Finance-Read -Members GG-Audit</code></li>
<li>WS-12: <code>dir \\\\files01\\Finance</code>: denied</li>
<li>Sign out, sign in as sarah.hill</li>
<li><code>type \\\\files01\\Finance\\budget-2027.csv</code>: 109000</li>
<li>DC01: <code>Get-ADGroupMember &quot;Domain Admins&quot;</code>: GG-Projects</li>
<li><code>(Get-ADGroupMember &quot;Domain Admins&quot; -Recursive).Count</code>: 4</li>
<li><code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members GG-Projects</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why rights go to groups</li>
<li>The two types and the three scopes</li>
<li>The pattern AGDLP</li>
<li>Which built-in groups are dangerous, and how to look inside them</li>
</ul>
<h2 id="s-why-groups">Why groups</h2>
<p>Harbourline has 19 people and a handful of shares. If you write names into the permissions, there are soon a hundred entries that nobody understands. With groups, a change of job is one click: out of one group, into another.</p>
<h2 id="s-two-types">Two types</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>For</th>
<th>Has a SID in the token</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Security</strong></td>
<td>Rights, and mail</td>
<td>Yes</td>
</tr>
<tr>
<td><strong>Distribution</strong></td>
<td>Only mail lists</td>
<td>No, so it can never give a right</td>
</tr>
</tbody></table></div>
<h2 id="s-three-scopes">Three scopes</h2>
<p>The <strong>scope</strong> says who can be inside, and where the group can be used.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Scope</th>
<th>Members come from</th>
<th>Gives rights in</th>
<th>Typical use</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Global</strong></td>
<td>Its own domain</td>
<td>Everywhere in the forest, and in trusting domains</td>
<td>Roles: who are the people?</td>
</tr>
<tr>
<td><strong>Domain local</strong></td>
<td>Every trusted domain</td>
<td>Only its own domain</td>
<td>Resources: what may they do?</td>
</tr>
<tr>
<td><strong>Universal</strong></td>
<td>The whole forest</td>
<td>The whole forest</td>
<td>Large companies with several domains</td>
</tr>
</tbody></table></div>
<p>In a small company with one domain, all three seem to do the same. Keep the pattern anyway. It is what your colleagues expect, and what the next company with two domains needs.</p>
<p>Which group may be inside which?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Into...</th>
<th>Global</th>
<th>Universal</th>
<th>Domain local</th>
</tr>
</thead>
<tbody><tr>
<td>Global</td>
<td>yes</td>
<td>no</td>
<td>no</td>
</tr>
<tr>
<td>Universal</td>
<td>yes</td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td>Domain local</td>
<td>yes</td>
<td>yes</td>
<td>yes, from the same domain</td>
</tr>
</tbody></table></div>
<h2 id="s-agdlp">AGDLP</h2>
<pre><code>A  -&gt;  G  -&gt;  DL  &lt;-  P
Accounts  Global  Domain Local  Permission

sarah.hill -&gt; GG-Audit -&gt; DL-Finance-Read &lt;- Read on \\\\files01\\Finance
</code></pre>
<ol>
<li><strong>A</strong>ccounts go into <strong>G</strong>lobal groups. A global group is a role: &quot;the auditors&quot;.</li>
<li>Global groups go into <strong>D</strong>omain <strong>L</strong>ocal groups. Such a group is a right: &quot;may read Finance&quot;.</li>
<li>The domain local group gets the <strong>P</strong>ermission on the folder. Only once, and never again.</li>
</ol>
<p>From then on you never touch the folder any more. The question &quot;who may read Finance?&quot; is answered by one group.</p>
<p>Give names that explain themselves. Here <code>GG-</code> stands for global and <code>DL-</code> for domain local.</p>
<pre><code>New-ADGroup GG-Audit -GroupScope Global -Path &quot;OU=Groups,OU=Harbourline,DC=harbourline,DC=lab&quot;
Add-ADGroupMember GG-Audit -Members sarah.hill, jason.cole
Add-ADGroupMember DL-Finance-Read -Members GG-Audit
</code></pre>
<h2 id="s-the-token-knows-only-the-past">The token knows only the past</h2>
<p>When you sign in, Windows writes all your groups into your <strong>token</strong>, and the domain writes them into your Kerberos tickets. If somebody adds you to a group at 10 o&#39;clock, your token from 8 o&#39;clock does not know it.</p>
<p><strong>So: sign out and in again.</strong> For a computer account: restart it. This is the most frequent reason why &quot;it does not work&quot; after a change of a group. <code>whoami /groups</code> shows what your token knows.</p>
<p>It works in the other direction, too: a person whom you take out of a group keeps the rights until the session ends.</p>
<h2 id="s-look-inside">Look inside</h2>
<pre><code>Get-ADGroupMember DL-Finance-Modify               # direct members
Get-ADGroupMember DL-Shipping-Modify -Recursive   # all accounts, through all groups
Get-ADPrincipalGroupMembership sarah.hill         # the other direction, direct groups
</code></pre>
<p>Without <code>-Recursive</code> you see only the first level. Rights can hide on the second or third one.</p>
<h2 id="s-groups-with-power">Groups with power</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Group</th>
<th>May</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Domain Admins</strong></td>
<td>Everything in the domain, and it is administrator on every member</td>
</tr>
<tr>
<td><strong>Enterprise Admins</strong></td>
<td>Everything in the forest</td>
</tr>
<tr>
<td><strong>Schema Admins</strong></td>
<td>Change the schema. Should be empty</td>
</tr>
<tr>
<td><strong>Administrators</strong> (Builtin)</td>
<td>Everything on the domain controllers</td>
</tr>
<tr>
<td><strong>Account Operators</strong></td>
<td>Create and change most accounts and groups</td>
</tr>
<tr>
<td><strong>Backup Operators</strong></td>
<td>Read every file of a domain controller</td>
</tr>
<tr>
<td><strong>Server Operators</strong>, <strong>Print Operators</strong></td>
<td>Sign in on domain controllers and change services or drivers. This is enough to take them over</td>
</tr>
<tr>
<td><strong>DnsAdmins</strong></td>
<td>Configure the DNS service, which runs on domain controllers</td>
</tr>
</tbody></table></div>
<p>These groups should have very few members, and you should be able to explain each one. A trick of attackers is to put an account not into Domain Admins itself, but into a harmless looking group that is a member of it. Sometimes a colleague did the same years ago, &quot;only for this project&quot;.</p>
<p>Every change of a member writes an event on the domain controller: <strong>4728</strong> (global), <strong>4732</strong> (local) or <strong>4756</strong> (universal). For Domain Admins this should wake somebody up.</p>
<p>The SID of these groups ends with the same number in every domain: Domain Admins is always 512, Domain Users 513, Enterprise Admins 519.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups" target="_blank" rel="noopener noreferrer">Active Directory security groups</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/appendix-b--privileged-accounts-and-groups-in-active-directory" target="_blank" rel="noopener noreferrer">Appendix B: privileged accounts and groups</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"07-organisational-units",title:"Organisational units and delegation",summary:"Put the directory in order, protect it from careless hands, and let the help desk reset passwords without making them administrators of everything.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["active directory","organizational unit","delegation","permissions","adminsdholder"],objectives:["Plan and build OUs","Tell an OU from a container and from a group","Delegate one task to one group","Find delegated rights that are too wide"],standards:{nist:["SP 800-53 AC-6"],mitre_attack:["T1098","T1222.001"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["aduc","psadmin","ws12","guide"],open:["aduc"],notify:{title:"From Jason",body:"Hi Martin, I still need you for every forgotten password. Can I do this myself? I am signed in on WS-12 with my administration account jason.adm."},ad:{ous:[{path:"Harbourline/Old Projects",desc:"Finished in 2024"}],users:{"diana.frost":{name:"Diana Frost",ou:"Harbourline/Staff/Finance",dept:"Legal",title:"Company Lawyer",office:"HQ"}},computers:{"WS-22":{ou:"Computers",desc:"New laptop, joined last week"}},acl:[{at:"Harbourline/Workstations",who:"chloe.ward",right:"full"}],ws:{user:"jason.adm",rsat:!0}}},checks:[{id:"count",title:"How many OUs are directly below `Staff`?",type:"answer_submitted",prompt:"Number",accept:["5","five"],see:{t:"Plan the tree",id:"s-plan-the-tree"},near:[{k:"ans",v:"6",html:"Without <code>-SearchScope OneLevel</code>, Staff itself is counted, too."}],hints:["Open Harbourline and Staff in the console, and count.","In PowerShell, <code>-SearchScope OneLevel</code> looks only one level down.","Finance, IT, Operations, Port and Sales: <strong>5</strong>."],learnHtml:"Before you change a tree, look at it. Harbourline has one OU per department below Staff.",answer:{v:"5"},titleHtml:"How many OUs are directly below <code>Staff</code>?"},{id:"legal",title:"The company has a lawyer now. Create the OU `Legal` below `Staff`",type:"simulated_state",condition:"adou(Harbourline/Staff/Legal)",see:{t:"Build, move, protect",id:"s-build-move-protect"},near:[{k:"if",cond:"adou(Legal) && !adou(Harbourline/Staff/Legal)",html:"It exists, but not below Staff. Remove its protection and move it, or make it again."}],hints:["Right-click Staff, <strong>New</strong>, <strong>Organizational Unit</strong>.","In PowerShell: <code>New-ADOrganizationalUnit</code>, with <code>-Path</code> for the OU above it.","<code>New-ADOrganizationalUnit Legal -Path &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"Does one lawyer need her own OU? Here yes: her laptop and her account will get stricter policies than the rest.",answer:{cmds:['New-ADOrganizationalUnit Legal -Path "OU=Staff,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"The company has a lawyer now. Create the OU <code>Legal</code> below <code>Staff</code>"},{id:"diana",title:"Move `Diana Frost` into it",type:"simulated_state",condition:"adin(diana.frost, Harbourline/Staff/Legal)",see:{t:"Build, move, protect",id:"s-build-move-protect"},near:[{k:"cmd",re:"^move-adobject diana\\.frost",fl:"i",html:"<code>Move-ADObject</code> does not know logon names. Begin with <code>Get-ADUser diana.frost |</code>."}],hints:["Right-click Diana Frost in Finance, then <strong>Move...</strong>","In PowerShell: <code>Get-ADUser diana.frost | Move-ADObject -TargetPath ...</code>","<code>Get-ADUser diana.frost | Move-ADObject -TargetPath &quot;OU=Legal,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"After the move her distinguished name is different. Her logon name, her password, her SID and her groups are the same.",answer:{cmds:['Get-ADUser diana.frost | Move-ADObject -TargetPath "OU=Legal,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"Move <code>Diana Frost</code> into it"},{id:"stray",title:"One computer still lies in the container `Computers`, where no policy reaches it. What is its name?",type:"answer_submitted",prompt:"Name",accept:["ws-22"],see:{t:"What an OU is for",id:"s-what-an-ou-is-for"},near:[{k:"cmd",re:"ou=computers",fl:"i",html:"It is a container, not an OU: <code>CN=Computers,DC=harbourline,DC=lab</code>."}],hints:["Click the container <strong>Computers</strong> in the tree, directly below harbourline.lab.","Its name in commands begins with CN, because it is not an OU: <code>CN=Computers,DC=harbourline,DC=lab</code>.","It is <strong>WS-22</strong>."],learnHtml:"Somebody joined a laptop without a plan. It works, but none of the company&#39;s policies arrive there: no updates plan, no screen lock.",answer:{v:"ws-22"},titleHtml:"One computer still lies in the container <code>Computers</code>, where no policy reaches it. What is its name?"},{id:"home",title:"Move this computer into the OU `Workstations`",type:"simulated_state",condition:"adin(WS-22, Workstations)",see:{t:"Build, move, protect",id:"s-build-move-protect"},near:[{k:"if",cond:"noadcomp(WS-22)",html:"Deleted. A deleted computer account means that the laptop must join again. Press Reset."}],hints:["The same way as with Diana, but the object comes from <code>Get-ADComputer</code>.","<code>Get-ADComputer WS-22 | Move-ADObject -TargetPath &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"The laptop gets its policies at the next refresh, or after a restart.",answer:{cmds:['Get-ADComputer WS-22 | Move-ADObject -TargetPath "OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"Move this computer into the OU <code>Workstations</code>"},{id:"try",title:"Try to delete the empty OU `Old Projects` with PowerShell. What does the error message say?",type:"answer_submitted",prompt:"Error message",accept:["access is denied","access denied","/access is denied/"],see:{t:"Build, move, protect",id:"s-build-move-protect"},near:[{k:"if",cond:"noadou(Harbourline/Old Projects)",html:"You have already removed the protection and deleted it. Before that, the message was: Access is denied."}],hints:["The command is <code>Remove-ADOrganizationalUnit</code> with the distinguished name.","<code>Remove-ADOrganizationalUnit &quot;OU=Old Projects,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>, and confirm with Y.","It says: <strong>Access is denied</strong>."],learnHtml:"You are a Domain Admin, and still you cannot. This message confuses many people, because it does not name the reason.",answer:{v:"access is denied"},titleHtml:"Try to delete the empty OU <code>Old Projects</code> with PowerShell. What does the error message say?"},{id:"del",title:"Take the protection away, then delete `Old Projects`",type:"simulated_state",condition:"noadou(Harbourline/Old Projects)",see:{t:"Build, move, protect",id:"s-build-move-protect"},near:[{k:"if",cond:"ounoprot(Harbourline/Old Projects)",html:"The protection is gone. Now delete it."}],hints:["Console: <strong>View</strong>, <strong>Advanced Features</strong>. Then Properties of Old Projects, tab <strong>Object</strong>, remove the tick.","PowerShell: <code>Set-ADOrganizationalUnit</code> with <code>-ProtectedFromAccidentalDeletion $false</code>.","Then delete it again."],learnHtml:"Taking the protection away is a second, conscious step. That is all it does, and it has saved many departments.",answer:{cmds:['Set-ADOrganizationalUnit "OU=Old Projects,OU=Harbourline,DC=harbourline,DC=lab" -ProtectedFromAccidentalDeletion $false','Remove-ADOrganizationalUnit "OU=Old Projects,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"Take the protection away, then delete <code>Old Projects</code>"},{id:"deleg",title:"Let the group `GG-HelpDesk` **reset passwords** of everybody below `Staff`",detail:"Use the Delegation of Control Wizard.",type:"simulated_state",condition:"adacl(Staff, GG-HelpDesk, reset)",see:{t:"Delegation",id:"s-delegation"},near:[{k:"if",cond:"adacl(Harbourline, GG-HelpDesk, reset)",html:"You chose the OU Harbourline. That includes Admins and Service Accounts. Remove the entry there, and use Staff."},{k:"if",cond:"adacl(Staff, jason.adm, reset)",html:"That works for Jason, but not for his next colleague. Give it to the group GG-HelpDesk."},{k:"if",cond:"admember(Domain Admins, jason.adm) || admember(Domain Admins, GG-HelpDesk)",html:"That is exactly what we want to avoid. Take it out again, and use the wizard."}],hints:["In the console, right-click <strong>Staff</strong>, then <strong>Delegate Control...</strong>","Add <code>GG-HelpDesk</code>, then <strong>Next</strong>.","Tick <strong>Reset user passwords and force password change at next logon</strong>, then <strong>Next</strong> and <strong>Finish</strong>."],learnHtml:"Jason&#39;s administration account is in the group GG-HelpDesk. You give the right to the group, so the next technician gets it automatically. The right begins at Staff and reaches all departments below.",answer:{steps:["Tick <strong>Reset user passwords and force password change at next logon</strong>, then <strong>Next</strong> and <strong>Finish</strong>."]},titleHtml:"Let the group <code>GG-HelpDesk</code> <strong>reset passwords</strong> of everybody below <code>Staff</code>",detailHtml:"Use the Delegation of Control Wizard."},{id:"jason",title:"On WS-12, as Jason: reset the password of `lily.bright`",type:"simulated_state",condition:"pwnew(lily.bright)",see:{t:"Delegation",id:"s-delegation"},near:[{k:"if",cond:"tried(/set-adaccountpassword lily/i) && !adacl(Staff, GG-HelpDesk, reset)",html:"Access is denied? Then the delegation on Staff is still missing."}],hints:["In the Remote Desktop window: <code>$p = Read-Host &quot;New password&quot; -AsSecureString</code>","Then the command that you know from the lab about users.","<code>Set-ADAccountPassword lily.bright -Reset -NewPassword $p</code>"],learnHtml:"Jason works on WS-12, not on the domain controller. His PowerShell there has the module ActiveDirectory, because the tools (RSAT) are installed.",answer:{cmds:['[ws12] $p = Read-Host "New password" -AsSecureString',"[ws12] Set-ADAccountPassword lily.bright -Reset -NewPassword $p"]},titleHtml:"On WS-12, as Jason: reset the password of <code>lily.bright</code>"},{id:"limit",title:"Still as Jason: try the same with `martin.adm`. What does the error message say?",type:"answer_submitted",prompt:"Error message",accept:["access is denied","access denied","/access is denied/","insufficient access rights","/^insufficient access/"],see:{t:"Protected accounts",id:"s-protected-accounts"},near:[{k:"cmd",re:"^set-adaccountpassword martin\\.adm -newpassword",fl:"i",html:"Without <code>-Reset</code>, PowerShell asks for the old password. Add <code>-Reset</code>."}],hints:["The same command, with another name.","<code>Set-ADAccountPassword martin.adm -Reset -NewPassword $p</code>","It says: <strong>Access is denied</strong>."],learnHtml:"If this worked, Jason could make himself Domain Admin in one minute, and so could everybody who steals his account. Try it. It is allowed here, and it is a good test after every delegation.",answer:{v:"access is denied"},titleHtml:"Still as Jason: try the same with <code>martin.adm</code>. What does the error message say?"},{id:"flag",title:"On DC01: accounts with power are marked. What is the value of `adminCount` of `martin.adm`?",type:"answer_submitted",prompt:"Value",accept:["1","one"],see:{t:"Protected accounts",id:"s-protected-accounts"},near:[],hints:["On DC01, ask for the property with <code>-Properties adminCount</code>.","<code>Get-ADUser martin.adm -Properties adminCount</code>","It is <strong>1</strong>."],learnHtml:"This number has no effect by itself. It is a mark left by the process that protects powerful accounts. It is useful for you: a search for adminCount 1 finds everybody who is or was powerful.",answer:{v:"1"},titleHtml:"On DC01: accounts with power are marked. What is the value of <code>adminCount</code> of <code>martin.adm</code>?"},{id:"wide",title:"Somebody has **Full control** over the OU `Workstations` who should not. Who is it?",type:"answer_submitted",prompt:"Logon name",accept:["chloe.ward","chloe ward","harbourline\\chloe.ward"],see:{t:"Rights that are too wide",id:"s-rights-that-are-too-wide"},near:[{k:"ans",v:"domain admins",html:"They are allowed to. Look for the name of a person."},{k:"ans",v:"system",html:"That is Windows itself. Look for the name of a person."}],hints:["Console: <strong>View</strong>, <strong>Advanced Features</strong>. Then right-click Workstations, <strong>Properties</strong>, tab <strong>Security</strong>.","PowerShell: <code>(Get-Acl &quot;AD:\\OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;).Access</code>","It is <strong>chloe.ward</strong>."],learnHtml:"Nobody sees this in the normal view. The account belongs to a sales representative. With full control over the OU, she can change every workstation of the company, or whoever has her password can.",answer:{v:"chloe.ward"},titleHtml:"Somebody has <strong>Full control</strong> over the OU <code>Workstations</code> who should not. Who is it?"},{id:"close",title:"Remove this entry",type:"simulated_state",condition:"noadacl(Workstations, chloe.ward)",see:{t:"Rights that are too wide",id:"s-rights-that-are-too-wide"},near:[{k:"if",cond:"adoff(chloe.ward) || noaduser(chloe.ward)",html:"Chloe has done nothing wrong. Remove only the entry at the OU."}],hints:["In the tab <strong>Security</strong>, click her line, then <strong>Remove</strong>, then <strong>OK</strong>.","Or with the classic tool: <code>dsacls</code> and <code>/R</code>, which removes all entries of one account.","<code>dsacls &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot; /R chloe.ward</code>"],learnHtml:"Remove the entry, not the person. Then find out how it came there: a favour, a mistake, or an attacker who wanted to come back later.",answer:{cmds:['dsacls "OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab" /R chloe.ward']},titleHtml:"Remove this entry"}],flags:[],quiz:[{id:"q1",prompt:"What is the difference between an OU and a group?",options:["An object lies in one OU and can be in many groups. Only groups give access to files","An OU is for computers, a group is for people","There is none. Both are lists of users, and both can be written into the permissions of a folder","A group can have policies, an OU cannot"],correct:0,explanation:"OUs are for order, delegation and Group Policy. In a permission of a folder you can never write an OU.",promptHtml:"What is the difference between an OU and a group?",optionsHtml:["An object lies in one OU and can be in many groups. Only groups give access to files","An OU is for computers, a group is for people","There is none. Both are lists of users, and both can be written into the permissions of a folder","A group can have policies, an OU cannot"],explHtml:"OUs are for order, delegation and Group Policy. In a permission of a folder you can never write an OU."},{id:"q2",prompt:"Which idea is best for planning OUs?",options:["By what you want to delegate and which policies you need","By the first letter of the names","One OU for each person and one more for each of the computers","As in the organisation chart, down to the smallest team"],correct:0,explanation:"A tree that copies the organisation chart must be rebuilt after every reorganisation, and helps nobody.",promptHtml:"Which idea is best for planning OUs?",optionsHtml:["By what you want to delegate and which policies you need","By the first letter of the names","One OU for each person and one more for each of the computers","As in the organisation chart, down to the smallest team"],explHtml:"A tree that copies the organisation chart must be rebuilt after every reorganisation, and helps nobody."},{id:"q3",prompt:"Jason may reset passwords below Staff. Why not that of a Domain Admin who also lies there?",options:["He can, but he must ask twice","Protected accounts get their permissions from AdminSDHolder, not from the OU","Jason would have to restart the domain controller first and sign in again","Domain Admins have no password, they sign in with the key of the server room"],correct:1,explanation:"Once an hour the permissions of members of powerful groups are set back to a strict template, and inheritance is off.",promptHtml:"Jason may reset passwords below Staff. Why not that of a Domain Admin who also lies there?",optionsHtml:["He can, but he must ask twice","Protected accounts get their permissions from AdminSDHolder, not from the OU","Jason would have to restart the domain controller first and sign in again","Domain Admins have no password, they sign in with the key of the server room"],explHtml:"Once an hour the permissions of members of powerful groups are set back to a strict template, and inheritance is off."},{id:"q4",prompt:"What does **Protect object from accidental deletion** do?",options:["It hides the object from everybody except administrators","It locks all accounts inside the OU","It makes a backup every night","Deleting and moving are refused until somebody removes the tick"],correct:3,explanation:"It is an entry in the permissions that denies deletion to everybody. New OUs have it, users do not.",promptHtml:"What does <strong>Protect object from accidental deletion</strong> do?",optionsHtml:["It hides the object from everybody except administrators","It locks all accounts inside the OU","It makes a backup every night","Deleting and moving are refused until somebody removes the tick"],explHtml:"It is an entry in the permissions that denies deletion to everybody. New OUs have it, users do not."},{id:"q5",prompt:"Who controls the OU of the workstations completely can...",options:["take over these computers, for example with a policy or a changed computer account","read the mails of all users of the company, but only while they are signed in there","do nothing, because OUs are only folders","only change the descriptions"],correct:0,explanation:"Attackers search for such entries. They are quieter than a membership in a powerful group.",promptHtml:"Who controls the OU of the workstations completely can...",optionsHtml:["take over these computers, for example with a policy or a changed computer account","read the mails of all users of the company, but only while they are signed in there","do nothing, because OUs are only folders","only change the descriptions"],explHtml:"Attackers search for such entries. They are quieter than a membership in a powerful group."}],groups:[{title:"Order in the tree",checks:["count","legal","diana","stray","home","try","del"]},{title:"One task for the help desk",checks:["deleg","jason","limit","flag"]},{title:"A hole in the fence",checks:["wide","close"]}],walk:`<ol>
<li>Look below Staff: 5</li>
<li><code>New-ADOrganizationalUnit Legal -Path &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code></li>
<li><code>Get-ADUser diana.frost | Move-ADObject -TargetPath &quot;OU=Legal,OU=Staff,...&quot;</code></li>
<li><code>Get-ADComputer -Filter * -SearchBase &quot;CN=Computers,DC=harbourline,DC=lab&quot;</code>: WS-22</li>
<li><code>Get-ADComputer WS-22 | Move-ADObject -TargetPath &quot;OU=Workstations,OU=Harbourline,...&quot;</code></li>
<li><code>Remove-ADOrganizationalUnit &quot;OU=Old Projects,OU=Harbourline,...&quot;</code>: Access is denied</li>
<li><code>Set-ADOrganizationalUnit ... -ProtectedFromAccidentalDeletion $false</code>, then delete it</li>
<li>Right-click Staff, Delegate Control..., GG-HelpDesk, Reset user passwords</li>
<li>WS-12: <code>Set-ADAccountPassword lily.bright -Reset -NewPassword $p</code></li>
<li>WS-12: the same with martin.adm: Access is denied</li>
<li><code>Get-ADUser martin.adm -Properties adminCount</code>: 1</li>
<li>Security of Workstations: chloe.ward</li>
<li>Remove her entry</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What organizational units are for, and what they are not for</li>
<li>How to build, move, protect and delete them</li>
<li>How to delegate one task without giving away the domain</li>
<li>Where dangerous delegations hide</li>
</ul>
<h2 id="s-what-an-ou-is-for">What an OU is for</h2>
<p>An <strong>organizational unit</strong> (OU) is a folder in the directory. It has three jobs, and only the last two are important:</p>
<ol>
<li>Order for the human eye.</li>
<li><strong>Group Policy</strong> can be linked to it.</li>
<li><strong>Delegation</strong>: somebody gets rights over the objects inside.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>OU</th>
<th>Group</th>
</tr>
</thead>
<tbody><tr>
<td>An object can be in</td>
<td>exactly one</td>
<td>many</td>
</tr>
<tr>
<td>Can have policies</td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td>Can give access to a folder</td>
<td><strong>no</strong></td>
<td>yes</td>
</tr>
<tr>
<td>Has a SID</td>
<td>no</td>
<td>yes</td>
</tr>
</tbody></table></div>
<p>So Paige lies <strong>in</strong> the OU Finance, and she is a member <strong>of</strong> the group GG-Finance. Both are needed.</p>
<p>The built-in containers <code>Users</code> and <code>Computers</code> look like OUs, but no policy can be linked to them. Nothing of yours should stay there. New computers that join without a plan land in <code>Computers</code>. You can point them to a better place:</p>
<pre><code>redircmp &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<h2 id="s-plan-the-tree">Plan the tree</h2>
<p>Do not copy the organisation chart. Ask instead: who looks after these objects, and which settings do they need? A tree that works in many companies:</p>
<pre><code>Harbourline
    Admins             accounts for administration, very strict
    Groups
    Servers
    Service Accounts
    Staff              one OU per department, only if they need different policies
    Workstations
    Disabled
</code></pre>
<p>People and computers are separate, because their policies are different. Three or four levels are enough.</p>
<h2 id="s-build-move-protect">Build, move, protect</h2>
<pre><code>New-ADOrganizationalUnit Legal -Path &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
Get-ADUser diana.frost | Move-ADObject -TargetPath &quot;OU=Legal,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
Get-ADComputer WS-22 | Move-ADObject -TargetPath &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<p>Every new OU is <strong>protected from accidental deletion</strong>. Without it, one wrong click on Delete takes away 200 accounts. An error that says &quot;Access is denied&quot;, although you are an administrator, usually means this protection.</p>
<pre><code>Set-ADOrganizationalUnit &quot;OU=Old Projects,OU=Harbourline,DC=harbourline,DC=lab&quot; -ProtectedFromAccidentalDeletion $false
Remove-ADOrganizationalUnit &quot;OU=Old Projects,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<p>In the console the tick is on the tab <strong>Object</strong>. You see this tab only after <strong>View</strong>, <strong>Advanced Features</strong>.</p>
<p>If it has happened anyway, the <strong>Active Directory Recycle Bin</strong> brings objects back with all their groups. It must be switched on before the accident, and it cannot be switched off again.</p>
<h2 id="s-delegation">Delegation</h2>
<p>The help desk resets passwords all day. Many companies put these people into Domain Admins, because it is easy. That is like giving the receptionist the key to the safe, so that she can sort the post.</p>
<p><strong>Delegation</strong> gives one group one task in one OU. The wizard helps:</p>
<ol>
<li>Right-click the OU, <strong>Delegate Control...</strong></li>
<li>Add the <strong>group</strong>, never a single person.</li>
<li>Choose the tasks, for example &quot;Reset user passwords and force password change at next logon&quot;.</li>
</ol>
<p>The result is an entry in the permissions of the OU. It is inherited by all objects below. This is what &quot;least privilege&quot; looks like in a domain: exactly the right that the job needs, exactly where it is needed.</p>
<p>The people who do this work do not sign in on the domain controller. They use the same console on their own computer. Microsoft calls these tools <strong>RSAT</strong>, Remote Server Administration Tools.</p>
<h2 id="s-protected-accounts">Protected accounts</h2>
<p>Imagine the help desk could reset the password of Martin&#39;s administration account. Then they would be Domain Admins one minute later. Windows prevents this:</p>
<ul>
<li>Members of powerful groups are marked with <code>adminCount = 1</code>.</li>
<li>Every 60 minutes, their permissions are overwritten with a strict template, the object <strong>AdminSDHolder</strong>, and inheritance is switched off.</li>
</ul>
<p>So a delegation on an OU never reaches them. If somebody leaves such a group, the mark stays, and inheritance stays off. Then you must repair it by hand.</p>
<h2 id="s-rights-that-are-too-wide">Rights that are too wide</h2>
<p>Delegations are hard to see, and they live for ever. Look at them from time to time:</p>
<ul>
<li>Console: View, <strong>Advanced Features</strong>, then Properties of the OU, tab <strong>Security</strong>.</li>
<li>PowerShell: <code>(Get-Acl &quot;AD:\\OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;).Access</code></li>
<li>The classic way: <code>dsacls &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;</code></li>
</ul>
<div class="md-t"><table>
<thead>
<tr>
<th>Entry</th>
<th>Means</th>
<th>Who has it can</th>
</tr>
</thead>
<tbody><tr>
<td><code>GenericAll</code>, Full control</td>
<td>Everything</td>
<td>Reset passwords, change members, link policies</td>
</tr>
<tr>
<td><code>GenericWrite</code>, <code>WriteProperty</code></td>
<td>Change attributes</td>
<td>Add members to a group, for example</td>
</tr>
<tr>
<td><code>WriteDacl</code></td>
<td>Change the permissions</td>
<td>Give himself everything</td>
</tr>
<tr>
<td><code>WriteOwner</code></td>
<td>Become owner</td>
<td>The same, in two steps</td>
</tr>
<tr>
<td>Reset Password</td>
<td>Set a new password</td>
<td>Become this user</td>
</tr>
</tbody></table></div>
<p>Attackers draw a map of all these entries and search for a path from a small account to a powerful one. You should know the map before they do.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/delegating-administration-by-using-ou-objects" target="_blank" rel="noopener noreferrer">Delegating administration with OU objects</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/appendix-c--protected-accounts-and-groups-in-active-directory" target="_blank" rel="noopener noreferrer">Protected accounts and groups, AdminSDHolder</a></li>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/cc771151(v=ws.11)" target="_blank" rel="noopener noreferrer">dsacls</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"08-dns-and-sites",title:"DNS and sites in a domain",summary:"Without DNS nobody finds the domain. Read the service records, throw out the ghost of a dead server, add new names, and tell a new office which domain controller is near.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["active directory","dns","srv","sites","subnets","dynamic update"],objectives:["Read SRV records of a domain","Create and delete records","Make dynamic updates safe","Connect subnets with sites"],standards:{nist:["SP 800-81r2"],mitre_attack:["T1018","T1557.001"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["dnsmgr","dssite","psadmin","ws12","guide"],open:["dnsmgr"],notify:{title:"From Owen",body:"The new office at Southquay is open. But signing in there takes ages, and sometimes it does not work at all."},ad:{computers:{"SQ-01":{ip:"10.20.12.41",desc:"Southquay office"}},dns:{"_msdcs.harbourline.lab":[{n:"_ldap._tcp.dc",t:"SRV",v:"dc03.harbourline.lab",port:389,pr:0,w:100,ttl:600}],"harbourline.lab":[{n:"sq-01",t:"A",v:"10.20.12.41",ttl:1200,stamp:"2d"},{n:"old-printer",t:"A",v:"10.20.4.77",ttl:1200,stamp:"410d"}]},ws:{host:"SQ-01",user:"owen.price"},kv:{},zonedyn:{"harbourline.lab":"NonsecureAndSecure"}}},checks:[{id:"zones",title:"How many **forward** lookup zones are on DC01?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Zones",id:"s-zones"},near:[{k:"ans",v:"3",html:"One of them ends with in-addr.arpa. That is a reverse zone."},{k:"ans",v:"1",html:"There is a second one. Its name begins with _msdcs."}],hints:["Open <strong>Forward Lookup Zones</strong> in the DNS Manager.","In PowerShell: <code>Get-DnsServerZone</code>. Do not count the reverse zone.","harbourline.lab and _msdcs.harbourline.lab: <strong>2</strong>."],learnHtml:"The first look into a DNS server is always the same: which zones does it look after? The count in the console and in PowerShell must agree.",answer:{v:"2"},titleHtml:"How many <strong>forward</strong> lookup zones are on DC01?"},{id:"host",title:"Which address does the name `files01` have?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.17"],see:{t:"Records",id:"s-records"},near:[{k:"ans",v:"10.20.4.5",html:"That is the DNS server that answered. Look at the second address."}],hints:["<code>nslookup files01</code>, or <code>Resolve-DnsName files01</code>","It is <strong>10.20.4.17</strong>."],learnHtml:"The simplest question that DNS can answer. If this works, the server is alive and the zone is readable.",answer:{v:"10.20.4.17"},titleHtml:"Which address does the name <code>files01</code> have?"},{id:"port",title:"Ask for the service `_kerberos._tcp.dc._msdcs.harbourline.lab`. On which port does it run?",type:"answer_submitted",prompt:"Port",accept:["88"],see:{t:"Asking for a service",id:"s-asking-for-a-service"},near:[{k:"cmd",re:"^(nslookup|resolve-dnsname) _kerberos\\S*harbourline\\.lab *$",fl:"i",html:"Without the type you ask for an address. Add <code>-Type SRV</code>."},{k:"ans",v:"389",html:"That is LDAP. The question is about Kerberos."}],hints:["You must say which type you want: <code>-Type SRV</code>.","<code>Resolve-DnsName _kerberos._tcp.dc._msdcs.harbourline.lab -Type SRV</code>","Kerberos runs on port <strong>88</strong>."],learnHtml:"Now you ask like a laptop that has never seen this network. The name begins with an underscore, so that it never collides with the name of a computer.",answer:{v:"88"},titleHtml:"Ask for the service <code>_kerberos._tcp.dc._msdcs.harbourline.lab</code>. On which port does it run?"},{id:"ghost",title:"Now ask for `_ldap._tcp.dc._msdcs.harbourline.lab`. One of the servers was scrapped last year. Which one?",detail:"Compare with the list of domain controllers.",type:"answer_submitted",prompt:"Name",accept:["dc03","dc03.harbourline.lab"],see:{t:"Asking for a service",id:"s-asking-for-a-service"},near:[{k:"ans",v:"dc02",html:"This one lives in Northport. Which name is not in <code>Get-ADDomainController -Filter *</code>?"}],hints:["<code>Resolve-DnsName _ldap._tcp.dc._msdcs.harbourline.lab -Type SRV</code>","Compare with <code>Get-ADDomainController -Filter *</code>.","<strong>dc03</strong> is in DNS, but it is no domain controller any more."],learnHtml:"Every client gets this list and tries the servers on it. If one of them is dead, every third attempt waits for an answer that never comes. This is what Owen notices.",answer:{v:"dc03"},titleHtml:"Now ask for <code>_ldap._tcp.dc._msdcs.harbourline.lab</code>. One of the servers was scrapped last year. Which one?",detailHtml:"Compare with the list of domain controllers."},{id:"bury",title:"Delete the record of this dead server",type:"simulated_state",condition:"nodnsrec(_msdcs.harbourline.lab, _ldap._tcp.dc, SRV, dc03.harbourline.lab) && dnsrec(_msdcs.harbourline.lab, _ldap._tcp.dc, SRV, dc01.harbourline.lab)",see:{t:"Records",id:"s-records"},near:[{k:"if",cond:"nodnsrec(_msdcs.harbourline.lab, _ldap._tcp.dc, SRV, dc01.harbourline.lab)",html:"The record of DC01 is gone, too. Press Reset. In real life: <code>Restart-Service Netlogon</code> on DC01."}],hints:["In the DNS Manager: _msdcs.harbourline.lab, then <strong>dc</strong>, then <strong>_tcp</strong>. Right-click the line with dc03, <strong>Delete</strong>.","In PowerShell, filter by the content of the record, and send the result to <code>Remove-DnsServerResourceRecord</code>.","<code>Get-DnsServerResourceRecord -ZoneName _msdcs.harbourline.lab -RRType SRV | Where-Object RecordData -match dc03 | Remove-DnsServerResourceRecord -ZoneName _msdcs.harbourline.lab -Force</code>"],learnHtml:"The three records have the same name and differ only in the target. So choose carefully. If you delete the wrong one, restart Netlogon on that server, and it writes its records again.",answer:{cmds:["Get-DnsServerResourceRecord -ZoneName _msdcs.harbourline.lab -RRType SRV | Where-Object RecordData -match dc03 | Remove-DnsServerResourceRecord -ZoneName _msdcs.harbourline.lab -Force"]},titleHtml:"Delete the record of this dead server"},{id:"crane",title:"The crane has a computer now. Create the host record `crane01` with the address `10.20.8.60`",type:"simulated_state",condition:"dnsrec(harbourline.lab, crane01, A, 10.20.8.60)",see:{t:"Records",id:"s-records"},near:[{k:"if",cond:"dnsrec(harbourline.lab, crane01) && !dnsrec(harbourline.lab, crane01, A, 10.20.8.60)",html:"The name is there with another address. Open the record and correct it: 10.20.8.60."},{k:"if",cond:"dnsrec(harbourline.lab, crane01.harbourline.lab)",html:"Only the first part of the name is needed. The zone adds the rest."}],hints:["In the DNS Manager: right-click harbourline.lab, <strong>New Host (A or AAAA)...</strong>","In PowerShell: <code>Add-DnsServerResourceRecordA</code>.","<code>Add-DnsServerResourceRecordA -Name crane01 -ZoneName harbourline.lab -IPv4Address 10.20.8.60</code>"],learnHtml:"Members of the domain register themselves. The computer of the crane runs another system and does not, so you create its record by hand.",answer:{cmds:["Add-DnsServerResourceRecordA -Name crane01 -ZoneName harbourline.lab -IPv4Address 10.20.8.60"]},titleHtml:"The crane has a computer now. Create the host record <code>crane01</code> with the address <code>10.20.8.60</code>"},{id:"wiki",title:"`wiki.harbourline.lab` should lead to `files01`. Create an alias (CNAME)",type:"simulated_state",condition:"dnsrec(harbourline.lab, wiki, CNAME, files01.harbourline.lab)",see:{t:"Records",id:"s-records"},near:[{k:"if",cond:"dnsrec(harbourline.lab, wiki, CNAME, files01)",html:"The target must be the full name: files01.harbourline.lab. Delete the alias and make it again."},{k:"if",cond:"dnsrec(harbourline.lab, wiki, A)",html:"That is a host record. It works until the address changes. The task asks for an alias."}],hints:["In the DNS Manager: right-click harbourline.lab, <strong>New Alias (CNAME)...</strong> The target is the full name.","In PowerShell the option is called <code>-HostNameAlias</code>.","<code>Add-DnsServerResourceRecordCName -Name wiki -HostNameAlias files01.harbourline.lab -ZoneName harbourline.lab</code>"],learnHtml:"An alias says: ask for the other name instead. If files01 gets a new address one day, the wiki follows by itself.",answer:{cmds:["Add-DnsServerResourceRecordCName -Name wiki -HostNameAlias files01.harbourline.lab -ZoneName harbourline.lab"]},titleHtml:"<code>wiki.harbourline.lab</code> should lead to <code>files01</code>. Create an alias (CNAME)"},{id:"dyn",title:"Which **dynamic updates** does the zone `harbourline.lab` accept at the moment?",type:"answer_submitted",prompt:"Setting",accept:["nonsecureandsecure","nonsecure and secure"],see:{t:"Dynamic updates",id:"s-dynamic-updates"},near:[{k:"ans",v:"secure",html:"Then only members could write. Look again at the zone harbourline.lab, not at _msdcs."}],hints:["In the DNS Manager: right-click the zone, <strong>Properties</strong>, tab General.","<code>(Get-DnsServerZone harbourline.lab).DynamicUpdate</code>","It is <strong>NonsecureAndSecure</strong>."],learnHtml:"Computers write their own records. The question is whether the server asks who they are. Somebody once changed this setting, perhaps for an old printer.",answer:{v:"nonsecureandsecure"},titleHtml:"Which <strong>dynamic updates</strong> does the zone <code>harbourline.lab</code> accept at the moment?"},{id:"secure",title:"Allow only secure updates",type:"simulated_state",condition:"dnsdyn(harbourline.lab, Secure)",see:{t:"Dynamic updates",id:"s-dynamic-updates"},near:[{k:"if",cond:"dnsdyn(harbourline.lab, None)",html:"Now nobody can register, not even members of the domain. Choose Secure."}],hints:["In the console: <strong>Secure only</strong>. In PowerShell: <code>Set-DnsServerPrimaryZone</code>.","<code>Set-DnsServerPrimaryZone harbourline.lab -DynamicUpdate Secure</code>"],learnHtml:"From now on a computer proves with Kerberos who it is, and it can change only its own record. The old printer needs a record made by hand.",answer:{cmds:["Set-DnsServerPrimaryZone harbourline.lab -DynamicUpdate Secure"]},titleHtml:"Allow only secure updates"},{id:"nosite",title:"On **SQ-01** in Southquay: ask for the site of this computer. Which error name do you get?",type:"answer_submitted",prompt:"ERROR_...",accept:["error_no_sitename","no_sitename"],see:{t:"Sites",id:"s-sites"},near:[{k:"ans",v:"northport",html:"It will be. First read what the command says now."}],hints:["Go to the Remote Desktop window. This time it leads to SQ-01.","<code>nltest /dsgetsite</code>","The status is 1919, <strong>ERROR_NO_SITENAME</strong>."],learnHtml:"SQ-01 works in a network that Active Directory does not know. Nobody has told it where 10.20.12.0/24 is, so it cannot tell the laptop which server is near.",answer:{v:"error_no_sitename"},titleHtml:"On <strong>SQ-01</strong> in Southquay: ask for the site of this computer. Which error name do you get?"},{id:"subnet",title:"Southquay is close to Northport. Connect the subnet `10.20.12.0/24` with the site `Northport`",type:"simulated_state",condition:"adnet(10.20.12.0/24, Northport)",see:{t:"Sites",id:"s-sites"},near:[{k:"if",cond:"adnet(10.20.12.0/24, HQ)",html:"Now Southquay uses the server in HQ. Northport is closer. <code>Set-ADReplicationSubnet &quot;10.20.12.0/24&quot; -Site Northport</code>"},{k:"cmd",re:"10\\.20\\.12\\.41\\/24",fl:"",html:"The subnet is written with its first address: 10.20.12.0/24."}],hints:["In <strong>Active Directory Sites and Services</strong>: right-click <strong>Subnets</strong>, <strong>New Subnet...</strong>","In PowerShell: <code>New-ADReplicationSubnet</code> with <code>-Name</code> and <code>-Site</code>.","<code>New-ADReplicationSubnet -Name &quot;10.20.12.0/24&quot; -Site Northport</code>"],learnHtml:"Southquay is too small for its own domain controller. The line to Northport is short and fast, so its computers should use DC02.",answer:{cmds:['New-ADReplicationSubnet -Name "10.20.12.0/24" -Site Northport']},titleHtml:"Southquay is close to Northport. Connect the subnet <code>10.20.12.0/24</code> with the site <code>Northport</code>"},{id:"near",title:"Ask again on SQ-01: which domain controller does it find now?",type:"answer_submitted",prompt:"Name",accept:["dc02","dc02.harbourline.lab","\\\\dc02","\\\\dc02.harbourline.lab"],see:{t:"Sites",id:"s-sites"},near:[{k:"ans",v:"dc01",html:"Then the subnet is not connected with Northport yet."}],hints:["On SQ-01: <code>nltest /dsgetdc:harbourline.lab</code>","Look at the lines DC and Our Site Name.","It is <strong>DC02</strong>."],learnHtml:"The laptop asks again, and this time the domain knows the way. Nobody had to touch the laptop itself.",answer:{v:"dc02"},titleHtml:"Ask again on SQ-01: which domain controller does it find now?"}],flags:[],quiz:[{id:"q1",prompt:"What does an SRV record contain?",options:["The software version of a server and the date of its update","The name of a person who looks after a server","The server, the port and a priority for one service","A second name for one computer in the same zone"],correct:2,explanation:"So a client can ask for a service, such as LDAP in this domain, without knowing any name of a server.",promptHtml:"What does an SRV record contain?",optionsHtml:["The software version of a server and the date of its update","The name of a person who looks after a server","The server, the port and a priority for one service","A second name for one computer in the same zone"],explHtml:"So a client can ask for a service, such as LDAP in this domain, without knowing any name of a server."},{id:"q2",prompt:"A client uses a public DNS server, 192.0.2.53, as its second DNS server, in case the first one fails. What is the problem?",options:["The internet gets slower for everybody in the company, because it asks twice","Nothing, this is good practice","If it asks there, it gets the answer that the domain does not exist","Two servers are forbidden"],correct:2,explanation:"Clients of a domain use only DNS servers that know the domain. These forward all other questions to the internet.",promptHtml:"A client uses a public DNS server, 192.0.2.53, as its second DNS server, in case the first one fails. What is the problem?",optionsHtml:["The internet gets slower for everybody in the company, because it asks twice","Nothing, this is good practice","If it asks there, it gets the answer that the domain does not exist","Two servers are forbidden"],explHtml:"Clients of a domain use only DNS servers that know the domain. These forward all other questions to the internet."},{id:"q3",prompt:"Why are **nonsecure** dynamic updates dangerous?",options:["They need too much disk space","They delete the zone after 30 days","Anybody on the network can overwrite a record and send others to his own computer","The records become too long for old computers"],correct:2,explanation:"With secure updates, only the computer that created its record may change it, and it proves who it is with Kerberos.",promptHtml:"Why are <strong>nonsecure</strong> dynamic updates dangerous?",optionsHtml:["They need too much disk space","They delete the zone after 30 days","Anybody on the network can overwrite a record and send others to his own computer","The records become too long for old computers"],explHtml:"With secure updates, only the computer that created its record may change it, and it proves who it is with Kerberos."},{id:"q4",prompt:"What is a **site** in Active Directory?",options:["A folder for users","A web page for the staff","Another word for a domain","A place with fast connections, described by its subnets"],correct:3,explanation:"Computers prefer a domain controller of their own site, and replication between sites follows a plan.",promptHtml:"What is a <strong>site</strong> in Active Directory?",optionsHtml:["A folder for users","A web page for the staff","Another word for a domain","A place with fast connections, described by its subnets"],explHtml:"Computers prefer a domain controller of their own site, and replication between sites follows a plan."},{id:"q5",prompt:"A computer has an address that belongs to no subnet in Active Directory. What happens?",options:["It cannot use the internet any more, only the intranet","It gets a new address from the DHCP server","It is thrown out of the domain","It takes any domain controller, perhaps one far away"],correct:3,explanation:"Everything works, but slowly. The Netlogon log of the domain controller lists such addresses.",promptHtml:"A computer has an address that belongs to no subnet in Active Directory. What happens?",optionsHtml:["It cannot use the internet any more, only the intranet","It gets a new address from the DHCP server","It is thrown out of the domain","It takes any domain controller, perhaps one far away"],explHtml:"Everything works, but slowly. The Netlogon log of the domain controller lists such addresses."}],groups:[{title:"Reading names",checks:["zones","host","port"]},{title:"A ghost",checks:["ghost","bury"]},{title:"New names",checks:["crane","wiki"]},{title:"An open door",checks:["dyn","secure"]},{title:"The new office",checks:["nosite","subnet","near"]}],walk:`<ol>
<li><code>Get-DnsServerZone</code>: 2 forward zones</li>
<li><code>Resolve-DnsName files01</code>: 10.20.4.17</li>
<li><code>Resolve-DnsName _kerberos._tcp.dc._msdcs.harbourline.lab -Type SRV</code>: 88</li>
<li><code>Resolve-DnsName _ldap._tcp.dc._msdcs.harbourline.lab -Type SRV</code>: dc03</li>
<li>Delete its record in the zone _msdcs.harbourline.lab</li>
<li><code>Add-DnsServerResourceRecordA -Name crane01 -ZoneName harbourline.lab -IPv4Address 10.20.8.60</code></li>
<li><code>Add-DnsServerResourceRecordCName -Name wiki -HostNameAlias files01.harbourline.lab -ZoneName harbourline.lab</code></li>
<li><code>(Get-DnsServerZone harbourline.lab).DynamicUpdate</code>: NonsecureAndSecure</li>
<li><code>Set-DnsServerPrimaryZone harbourline.lab -DynamicUpdate Secure</code></li>
<li>SQ-01: <code>nltest /dsgetsite</code>: ERROR_NO_SITENAME</li>
<li><code>New-ADReplicationSubnet -Name &quot;10.20.12.0/24&quot; -Site Northport</code></li>
<li>SQ-01: <code>nltest /dsgetdc:harbourline.lab</code>: DC02</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a domain cannot live without DNS</li>
<li>What SRV records are, and how clients use them</li>
<li>How to look after records and zones with DNS Manager and PowerShell</li>
<li>How sites and subnets lead a computer to the nearest domain controller</li>
</ul>
<h2 id="s-asking-for-a-service">Asking for a service</h2>
<p>You know the A record: a name leads to an address. A new laptop has another question. It does not know the name of any server. It knows only the domain, and asks: <strong>who offers LDAP for harbourline.lab?</strong></p>
<p>For this there are <strong>SRV records</strong>. The name of the record is the question:</p>
<pre><code>_ldap._tcp.dc._msdcs.harbourline.lab
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>_ldap</code> or <code>_kerberos</code></td>
<td>The service</td>
</tr>
<tr>
<td><code>_tcp</code></td>
<td>The protocol</td>
</tr>
<tr>
<td><code>dc._msdcs</code></td>
<td>Only domain controllers</td>
</tr>
<tr>
<td><code>harbourline.lab</code></td>
<td>The domain</td>
</tr>
</tbody></table></div>
<p>And the answer contains:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Example</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Priority</td>
<td>0</td>
<td>Lower numbers are asked first</td>
</tr>
<tr>
<td>Weight</td>
<td>100</td>
<td>Shares the work between servers of the same priority</td>
</tr>
<tr>
<td>Port</td>
<td>389</td>
<td>Where the service listens</td>
</tr>
<tr>
<td>Target</td>
<td><code>dc01.harbourline.lab</code></td>
<td>The server</td>
</tr>
</tbody></table></div>
<pre><code>nslookup -type=srv _ldap._tcp.dc._msdcs.harbourline.lab
Resolve-DnsName _ldap._tcp.dc._msdcs.harbourline.lab -Type SRV
</code></pre>
<p>The service <strong>Netlogon</strong> on each domain controller writes these records by itself, at every start. If they are missing, restart Netlogon. If a server was not removed properly, its records stay as <strong>ghosts</strong>, and clients lose time with a dead server.</p>
<p>By the way: an attacker inside your network asks the same question. The answer is a list of the most valuable servers. You cannot hide it, so protect the servers.</p>
<h2 id="s-which-dns-server">Which DNS server?</h2>
<p>In most companies the DNS service runs on the domain controllers.</p>
<ul>
<li>Clients use <strong>only</strong> these DNS servers. Never add a public one &quot;for safety&quot;. It knows nothing about your domain.</li>
<li>The DNS servers ask a <strong>forwarder</strong> for all other names, for example the provider.</li>
</ul>
<h2 id="s-zones">Zones</h2>
<p>A <strong>zone</strong> is a part of the name space that a server looks after.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Zone</th>
<th>Contains</th>
</tr>
</thead>
<tbody><tr>
<td><code>harbourline.lab</code></td>
<td>Computers, aliases, and a part of the SRV records</td>
</tr>
<tr>
<td><code>_msdcs.harbourline.lab</code></td>
<td>Records of the domain controllers, for the whole forest</td>
</tr>
<tr>
<td><code>4.20.10.in-addr.arpa</code></td>
<td>Reverse zone: from the address to the name (PTR)</td>
</tr>
</tbody></table></div>
<p>Here the zones are <strong>Active Directory-integrated</strong>: they are stored in the directory and copied with it. So every domain controller with DNS can answer and accept changes.</p>
<h2 id="s-records">Records</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>A</td>
<td><code>files01</code> is 10.20.4.17</td>
</tr>
<tr>
<td>CNAME</td>
<td><code>intranet</code> is another name for <code>files01.harbourline.lab</code></td>
</tr>
<tr>
<td>PTR</td>
<td>10.20.4.17 is <code>files01.harbourline.lab</code></td>
</tr>
<tr>
<td>SRV</td>
<td>see above</td>
</tr>
<tr>
<td>MX</td>
<td>The mail server</td>
</tr>
</tbody></table></div>
<pre><code>Get-DnsServerResourceRecord -ZoneName harbourline.lab -RRType A
Add-DnsServerResourceRecordA -Name crane01 -ZoneName harbourline.lab -IPv4Address 10.20.8.60
Add-DnsServerResourceRecordCName -Name wiki -HostNameAlias files01.harbourline.lab -ZoneName harbourline.lab
Remove-DnsServerResourceRecord -ZoneName harbourline.lab -Name old-printer -RRType A
</code></pre>
<p>To delete one SRV record among several with the same name, choose it by its content first:</p>
<pre><code>Get-DnsServerResourceRecord -ZoneName _msdcs.harbourline.lab -RRType SRV |
  Where-Object RecordData -match dc03 |
  Remove-DnsServerResourceRecord -ZoneName _msdcs.harbourline.lab
</code></pre>
<p>On a real server, RecordData shows a class name instead of the text, and you look into <code>$_.RecordData.DomainName</code>. With the mouse it is easier: open <strong>DNS Manager</strong>, go down the folders <code>dc</code> and <code>_tcp</code>, right-click the record, <strong>Delete</strong>.</p>
<p>A Kerberos detail: if people open a share through an alias, Kerberos does not find the server under this name and falls back to NTLM. You see this in the lab about Kerberos.</p>
<h2 id="s-dynamic-updates">Dynamic updates</h2>
<p>Members write their own A record into the zone, and refresh it when the address changes. This is called <strong>dynamic update</strong>. The zone has one setting for it:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>None</td>
<td>Only administrators write records</td>
</tr>
<tr>
<td>Nonsecure and secure</td>
<td><strong>Anybody</strong> on the network can write and overwrite</td>
</tr>
<tr>
<td>Secure only</td>
<td>Only members of the domain, and each one only its own record</td>
</tr>
</tbody></table></div>
<p>With the middle setting, an attacker makes <code>files01</code> point to his own laptop. So choose <strong>Secure only</strong>:</p>
<pre><code>Set-DnsServerPrimaryZone harbourline.lab -DynamicUpdate Secure
</code></pre>
<p>Records of computers that no longer exist remain. <strong>Scavenging</strong> removes records whose time stamp is too old. It must be switched on for the zone and for the server.</p>
<h2 id="s-sites">Sites</h2>
<p>A <strong>site</strong> is a place where all computers have a fast connection to each other, for example one building. You describe a site by its <strong>subnets</strong>.</p>
<pre><code>10.20.4.0/24  -&gt;  HQ         -&gt;  DC01
10.20.8.0/24  -&gt;  Northport  -&gt;  DC02
</code></pre>
<p>How a client uses it:</p>
<ol>
<li>It asks DNS for any domain controller, and contacts it.</li>
<li>The server looks at the address of the client and tells it: you are in Northport.</li>
<li>The client asks DNS again, for <code>_ldap._tcp.Northport._sites.dc._msdcs.harbourline.lab</code>, and takes the server there.</li>
</ol>
<p>If the address belongs to no subnet, step 2 has no answer. The client keeps the first server, perhaps in another city.</p>
<pre><code>nltest /dsgetsite                          # my site
nltest /dsgetdc:harbourline.lab            # my domain controller
New-ADReplicationSubnet -Name &quot;10.20.12.0/24&quot; -Site Northport
</code></pre>
<p>In the console: <strong>Active Directory Sites and Services</strong>, right-click <strong>Subnets</strong>, <strong>New Subnet...</strong></p>
<p>Sites also control replication: inside a site at once, between sites by a <strong>site link</strong> with a cost and a plan, 180 minutes at first, 15 minutes at least.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc2782" target="_blank" rel="noopener noreferrer">RFC 2782, the SRV record</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator" target="_blank" rel="noopener noreferrer">Locating domain controllers in Windows</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/designing-the-site-topology" target="_blank" rel="noopener noreferrer">Active Directory sites and replication</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"09-group-policy",title:"Group Policy",summary:"One change on the server, and every computer follows. Make better password rules, lock unattended screens, connect a drive for a department, and watch it all arrive on a laptop.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["active directory","group policy","gpo","gpupdate","gpresult"],objectives:["Create edit and link a Group Policy object","Set the password rules of a domain","Refresh and check policies on a client","Explain computer and user settings"],standards:{nist:["SP 800-63B","SP 800-53 CM-6"],mitre_attack:["T1484.001"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["gpmc","gpedit","psadmin","ws12","guide"],open:["gpmc"],notify:{title:"From Mary",body:"The insurance asks two questions: how long are our passwords, and do our screens lock by themselves? I am afraid I know the answers."},ad:{ws:{user:"lily.bright"}}},checks:[{id:"list",title:"How many Group Policy objects does the domain have?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Two consoles",id:"s-two-consoles"},near:[{k:"ans",v:"2",html:"The third one is linked to the OU Workstations. Look into the folder Group Policy Objects."}],hints:["In the console: open <strong>Group Policy Objects</strong> below harbourline.lab.","In PowerShell: <code>Get-GPO -All | Select-Object DisplayName</code>","There are <strong>3</strong>."],learnHtml:"Two policies exist in every domain from the first day. All others were made by somebody, and you should know what they are for.",answer:{v:"3"},titleHtml:"How many Group Policy objects does the domain have?"},{id:"len",title:"Which minimum password length does the **Default Domain Policy** ask for?",type:"answer_submitted",prompt:"Characters",accept:["7","seven","7 characters"],see:{t:"Rules for passwords",id:"s-rules-for-passwords"},near:[{k:"ans",v:"24",html:"That is the history: how many old passwords are remembered."},{k:"ans",v:"42",html:"That is the maximum age in days."}],hints:["Click the Default Domain Policy, tab <strong>Settings</strong>, and look for the password policy.","<code>Get-ADDefaultDomainPasswordPolicy</code>","MinPasswordLength is <strong>7</strong>."],learnHtml:"Seven characters come from the year 2003. A modern computer tries all combinations of that length in a very short time, if an attacker gets the hashes.",answer:{v:"7"},titleHtml:"Which minimum password length does the <strong>Default Domain Policy</strong> ask for?"},{id:"twelve",title:"Raise the minimum length to **12** characters or more",type:"simulated_state",condition:"pwrule(min, >=12)",see:{t:"Rules for passwords",id:"s-rules-for-passwords"},near:[{k:"if",cond:"pwrule(min, >7) && pwrule(min, <12)",html:"Better than before, but the task asks for 12."},{k:"if",cond:"gpset(Workstation Baseline, pw.min)",html:"You set it in another policy. For domain accounts it counts only in one that is linked to the domain. Use the Default Domain Policy."}],hints:["In the console: right-click the Default Domain Policy, <strong>Edit...</strong>, then Account Policies, Password Policy.","In PowerShell: <code>Set-ADDefaultDomainPasswordPolicy</code> with <code>-MinPasswordLength</code>.","<code>Set-ADDefaultDomainPasswordPolicy harbourline.lab -MinPasswordLength 12</code>"],learnHtml:"Tell people before you do it. Their old password still works, but the next one must be longer. A sentence with a few words is easier to remember than eight strange signs.",answer:{cmds:["Set-ADDefaultDomainPasswordPolicy harbourline.lab -MinPasswordLength 12"]},titleHtml:"Raise the minimum length to <strong>12</strong> characters or more"},{id:"lock",title:"Lock accounts after **10** wrong passwords, for **15** minutes",detail:"Threshold 10, duration 15, reset the counter after 15.",type:"simulated_state",condition:"pwrule(lock, 10) && pwrule(dur, 15) && pwrule(win, 15)",see:{t:"Rules for passwords",id:"s-rules-for-passwords"},near:[{k:"if",cond:"pwrule(lock, 10) && !pwrule(dur, 15)",html:"The threshold is right. Now set duration and reset time to 15 minutes, too."}],hints:["In the editor it is the neighbour of the password policy: <strong>Account Lockout Policy</strong>.","In PowerShell, times are written as hours, minutes and seconds: <code>00:15:00</code>.","<code>Set-ADDefaultDomainPasswordPolicy harbourline.lab -LockoutThreshold 10 -LockoutDuration 00:15:00 -LockoutObservationWindow 00:15:00</code>"],learnHtml:"Without a limit, a program can guess for ever. With three tries, a joker can lock out the whole company. Ten tries in fifteen minutes is a good middle way.",answer:{cmds:["Set-ADDefaultDomainPasswordPolicy harbourline.lab -LockoutThreshold 10 -LockoutDuration 00:15:00 -LockoutObservationWindow 00:15:00"]},titleHtml:"Lock accounts after <strong>10</strong> wrong passwords, for <strong>15</strong> minutes",detailHtml:"Threshold 10, duration 15, reset the counter after 15."},{id:"new",title:"Create a new Group Policy object with the name `Screen Lock`",type:"simulated_state",condition:"gpo(Screen Lock)",see:{t:"Two consoles",id:"s-two-consoles"},near:[{k:"cmd",re:"^new-gpo screen lock",fl:"i",html:"The name has a space, so it needs quotes: <code>New-GPO &quot;Screen Lock&quot;</code>."}],hints:["In the console: right-click <strong>Group Policy Objects</strong>, <strong>New</strong>.","In PowerShell: <code>New-GPO &quot;Screen Lock&quot;</code>"],learnHtml:"One topic, one GPO, one clear name. In two years somebody will ask what it is for.",answer:{cmds:['New-GPO "Screen Lock"']},titleHtml:"Create a new Group Policy object with the name <code>Screen Lock</code>"},{id:"edit",title:"In `Screen Lock`, enable the screen saver, set its timeout to **600** seconds, and protect it with a password",detail:"User Configuration, Policies, Administrative Templates, Control Panel, Personalization.",type:"simulated_state",condition:"gpset(Screen Lock, t.saver, Enabled) && gpset(Screen Lock, t.savpw, Enabled) && gpset(Screen Lock, t.savt, Enabled) && gpnum(Screen Lock, t.savt, 600)",see:{t:"Two consoles",id:"s-two-consoles"},near:[{k:"if",cond:"gpset(Screen Lock, t.savt) && !gpnum(Screen Lock, t.savt, 600)",html:"Set the timeout to 600 seconds. That is ten minutes."},{k:"if",cond:"gpset(Screen Lock, t.saver, Disabled) || gpset(Screen Lock, t.savpw, Disabled)",html:"One of them is Disabled. All three must be Enabled."},{k:"if",cond:"gpset(Screen Lock, t.saver, Enabled) && !gpset(Screen Lock, t.savpw)",html:"The screen saver is on, but anybody can come back without a password. Enable <strong>Password protect the screen saver</strong>."}],hints:["Right-click Screen Lock, <strong>Edit...</strong> Then User Configuration, Policies, Administrative Templates, Control Panel, <strong>Personalization</strong>.","Enable <strong>Enable screen saver</strong>, <strong>Password protect the screen saver</strong> and <strong>Screen saver timeout</strong> with 600 seconds.","In PowerShell, three times <code>Set-GPRegistryValue</code>, with the key from the lesson."],learnHtml:"Three settings belong together: switch the screen saver on, say after how many seconds, and ask for the password when somebody comes back. 600 seconds are ten minutes.",answer:{cmds:['$k = "HKCU\\Software\\Policies\\Microsoft\\Windows\\Control Panel\\Desktop"','Set-GPRegistryValue "Screen Lock" -Key $k -ValueName ScreenSaveActive -Type String -Value 1','Set-GPRegistryValue "Screen Lock" -Key $k -ValueName ScreenSaverIsSecure -Type String -Value 1','Set-GPRegistryValue "Screen Lock" -Key $k -ValueName ScreenSaveTimeOut -Type String -Value 600']},titleHtml:"In <code>Screen Lock</code>, enable the screen saver, set its timeout to <strong>600</strong> seconds, and protect it with a password",detailHtml:"User Configuration, Policies, Administrative Templates, Control Panel, Personalization."},{id:"link",title:"Link `Screen Lock` to the OU `Staff`",type:"simulated_state",condition:"gplink(Screen Lock, Staff)",see:{t:"One rule for all",id:"s-one-rule-for-all"},near:[{k:"if",cond:"gplink(Screen Lock, Workstations)",html:"There are only computers in Workstations, and these are user settings. Link it to Staff."},{k:"if",cond:"gplink(Screen Lock, domain)",html:"That works, too, but it also hits the administrators and the service accounts. Remove this link, and use Staff."}],hints:["In the console: right-click the OU Staff, <strong>Link an Existing GPO...</strong>","In PowerShell: <code>New-GPLink</code>, with the distinguished name of the OU as <code>-Target</code>.","<code>New-GPLink &quot;Screen Lock&quot; -Target &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"The settings are user settings, so the GPO must be linked where the <strong>people</strong> are. Staff contains all departments.",answer:{cmds:['New-GPLink "Screen Lock" -Target "OU=Staff,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"Link <code>Screen Lock</code> to the OU <code>Staff</code>"},{id:"fetch",title:"On WS-12, Lily is signed in. Fetch the new policies now",type:"simulated_state",condition:"wsgp(t.savt, Enabled) && wsgpnum(t.savt, 600)",see:{t:"How it arrives",id:"s-how-it-arrives"},near:[{k:"if",cond:"!gplink(Screen Lock, Staff)",html:"The policy is not linked to Staff yet, so there is nothing to fetch."}],hints:["In the Remote Desktop window, as Lily.","<code>gpupdate /force</code>"],learnHtml:"Lily&#39;s laptop would ask by itself in the next two hours. You are impatient, and you have a command for that.",answer:{cmds:["[ws12] gpupdate /force"]},titleHtml:"On WS-12, Lily is signed in. Fetch the new policies now"},{id:"result",title:"Check on WS-12: which Group Policy object is listed under **Applied** in the user settings?",type:"answer_submitted",prompt:"Name",accept:["screen lock"],see:{t:"Did it arrive?",id:"s-did-it-arrive"},near:[{k:"ans",v:"default domain policy",html:"This one was filtered out for the user, because it has only computer settings. Look at the applied ones."}],hints:["<code>gpresult /r</code>","Look below <strong>Applied Group Policy Objects</strong>.","It is <strong>Screen Lock</strong>."],learnHtml:"Never believe that a policy works because you made it. Ask the computer that should have it. An ordinary user sees the part about the user.",answer:{v:"screen lock"},titleHtml:"Check on WS-12: which Group Policy object is listed under <strong>Applied</strong> in the user settings?"},{id:"reg",title:"A policy is a value in the registry. Which number does `ScreenSaveTimeOut` have in Lily's part of it?",type:"answer_submitted",prompt:"Number",accept:["600"],see:{t:"Did it arrive?",id:"s-did-it-arrive"},near:[{k:"ans",v:"900",html:"That is the own setting of the user, in another key. The policy is below Software\\Policies."}],hints:["The key is in the lesson. HKCU is the part of the user who is signed in.","<code>Get-ItemProperty &quot;HKCU:\\Software\\Policies\\Microsoft\\Windows\\Control Panel\\Desktop&quot;</code>","It is <strong>600</strong>."],learnHtml:"Here you see how simple the idea is: Windows writes a value into a protected part of the registry, and the program looks there first.",answer:{v:"600"},titleHtml:"A policy is a value in the registry. Which number does <code>ScreenSaveTimeOut</code> have in Lily&#39;s part of it?"},{id:"drive",title:"Create the GPO `Drive Shipping`. It connects drive **S:** with `\\\\files01\\Shipping`. Link it to the OU `Operations`",type:"simulated_state",condition:"gpset(Drive Shipping, p.drives, S) && gplink(Drive Shipping, Operations)",see:{t:"Two consoles",id:"s-two-consoles"},near:[{k:"if",cond:"gpo(Drive Shipping) && !gplink(Drive Shipping, Operations)",html:"The GPO exists. Link it to the OU Operations."},{k:"if",cond:"gplink(Drive Shipping, Operations) && !gpset(Drive Shipping, p.drives)",html:"It is linked, but still empty. Edit it: User Configuration, Preferences, Windows Settings, Drive Maps."}],hints:["Right-click the OU Operations: <strong>Create a GPO in this domain, and Link it here...</strong> Name it <code>Drive Shipping</code>.","<strong>Edit...</strong>, then User Configuration, Preferences, Windows Settings, <strong>Drive Maps</strong>. Double-click Drive Maps in the list.","Location <code>\\\\files01\\Shipping</code>, drive letter <strong>S:</strong>, then <strong>OK</strong>."],learnHtml:"Operations works all day with the same share. With a preference, drive S: appears for everybody in this OU, also for people who start next year.",answer:{steps:["Location <code>\\\\files01\\Shipping</code>, drive letter <strong>S:</strong>, then <strong>OK</strong>."]},titleHtml:"Create the GPO <code>Drive Shipping</code>. It connects drive <strong>S:</strong> with <code>\\\\files01\\Shipping</code>. Link it to the OU <code>Operations</code>"},{id:"see",title:"Sign Lily out and in again on WS-12, password `Tide-Table-2026!`. Drive S: must be there",type:"simulated_state",condition:"wsuser(lily.bright) && wsdrive(S)",see:{t:"How it arrives",id:"s-how-it-arrives"},near:[{k:"if",cond:"wsuser(lily.bright) && !wsdrive(S) && gplink(Drive Shipping, Operations)",html:"She is still in the old session, or the location is wrong. Sign out first."}],hints:["Click <strong>Sign out</strong> in the blue bar.","Sign in as <code>lily.bright</code> with <code>Tide-Table-2026!</code>. Then <code>net use</code> shows the drive.","If S: is missing, check the location in the GPO: <code>\\\\files01\\Shipping</code>."],learnHtml:"Drives are connected while a person signs in. That is why the help desk so often says: please sign out and in again. This time it is true.",answer:{steps:["If S: is missing, check the location in the GPO: <code>\\\\files01\\Shipping</code>."]},titleHtml:"Sign Lily out and in again on WS-12, password <code>Tide-Table-2026!</code>. Drive S: must be there"},{id:"legal",title:"Now a rule for computers: in `Workstation Baseline`, set the title of the message before the sign-in to `Harbourline`",type:"simulated_state",condition:"gpset(Workstation Baseline, so.title, Harbourline)",see:{t:"Two consoles",id:"s-two-consoles"},near:[{k:"if",cond:"gpset(Workstation Baseline, so.text) && !gpset(Workstation Baseline, so.title)",html:"That is the text. The title is the setting next to it."}],hints:["Edit <strong>Workstation Baseline</strong>: Computer Configuration, Policies, Windows Settings, Security Settings, Local Policies, <strong>Security Options</strong>.","The name is long: <strong>Interactive logon: Message title for users attempting to log on</strong>.","Set the title to <code>Harbourline</code>. Add a text in the setting next to it if you like. WS-12 shows it after <code>gpupdate</code> and the next sign-out."],learnHtml:"Before the sign-in, no user is known yet. So this is a computer setting, in a policy for workstations. Many companies must show such a text, so that nobody can say he did not know that this is a private system.",answer:{steps:["Set the title to <code>Harbourline</code>.","Add a text in the setting next to it if you like.","WS-12 shows it after <code>gpupdate</code> and the next sign-out."]},titleHtml:"Now a rule for computers: in <code>Workstation Baseline</code>, set the title of the message before the sign-in to <code>Harbourline</code>"}],flags:[],quiz:[{id:"q1",prompt:"You have created a GPO and set everything in it. Nothing happens. What did you forget?",options:["To give it a password","To send it to all users by mail with instructions","To restart the domain controller","To link it to a domain, a site or an OU"],correct:3,explanation:"A GPO without a link is a letter without an address.",promptHtml:"You have created a GPO and set everything in it. Nothing happens. What did you forget?",optionsHtml:["To give it a password","To send it to all users by mail with instructions","To restart the domain controller","To link it to a domain, a site or an OU"],explHtml:"A GPO without a link is a letter without an address."},{id:"q2",prompt:"Where does a **user setting** count?",options:["For the users in the OU to which the GPO is linked","For all users of the domain, wherever the link is","Only for administrators of the workstations","For the computers in the OU, whoever signs in there"],correct:0,explanation:"User settings follow the place of the user account, computer settings follow the place of the computer account.",promptHtml:"Where does a <strong>user setting</strong> count?",optionsHtml:["For the users in the OU to which the GPO is linked","For all users of the domain, wherever the link is","Only for administrators of the workstations","For the computers in the OU, whoever signs in there"],explHtml:"User settings follow the place of the user account, computer settings follow the place of the computer account."},{id:"q3",prompt:"How long can it take until a running computer notices a new policy by itself?",options:["Five seconds","It never does without a restart","Exactly one day","90 minutes, plus up to 30"],correct:3,explanation:"The random part prevents all computers from asking at the same moment. Domain controllers ask every 5 minutes.",promptHtml:"How long can it take until a running computer notices a new policy by itself?",optionsHtml:["Five seconds","It never does without a restart","Exactly one day","90 minutes, plus up to 30"],explHtml:"The random part prevents all computers from asking at the same moment. Domain controllers ask every 5 minutes."},{id:"q4",prompt:"You set the password length to 14 in a GPO that is linked to the OU Finance. What happens to the people there?",options:["They need 14 characters from now on, everybody else still needs 7","Nothing. For domain accounts only the policy at the domain counts","They cannot sign in any more until they call the help desk","Their old passwords are deleted"],correct:1,explanation:"An own rule for one group needs a fine-grained password policy, which you meet later.",promptHtml:"You set the password length to 14 in a GPO that is linked to the OU Finance. What happens to the people there?",optionsHtml:["They need 14 characters from now on, everybody else still needs 7","Nothing. For domain accounts only the policy at the domain counts","They cannot sign in any more until they call the help desk","Their old passwords are deleted"],explHtml:"An own rule for one group needs a fine-grained password policy, which you meet later."},{id:"q5",prompt:"Why are the rights to edit GPOs so valuable for an attacker?",options:["The policies contain the private mails of the staff","He can see the wallpaper of everybody","He gets the licence keys of Windows for all computers","With one change he runs his program on all computers"],correct:3,explanation:"Ransomware groups use exactly this way to start their program everywhere in the same minute.",promptHtml:"Why are the rights to edit GPOs so valuable for an attacker?",optionsHtml:["The policies contain the private mails of the staff","He can see the wallpaper of everybody","He gets the licence keys of Windows for all computers","With one change he runs his program on all computers"],explHtml:"Ransomware groups use exactly this way to start their program everywhere in the same minute."}],groups:[{title:"What is there already?",checks:["list","len"]},{title:"Better rules",checks:["twelve","lock"]},{title:"A new policy",checks:["new","edit","link"]},{title:"Does it arrive?",checks:["fetch","result","reg"]},{title:"More examples",checks:["drive","see","legal"]}],walk:`<ol>
<li><code>(Get-GPO -All).Count</code>: 3</li>
<li><code>(Get-ADDefaultDomainPasswordPolicy).MinPasswordLength</code>: 7</li>
<li><code>Set-ADDefaultDomainPasswordPolicy harbourline.lab -MinPasswordLength 12</code></li>
<li><code>Set-ADDefaultDomainPasswordPolicy harbourline.lab -LockoutThreshold 10 -LockoutDuration 00:15:00 -LockoutObservationWindow 00:15:00</code></li>
<li><code>New-GPO &quot;Screen Lock&quot;</code></li>
<li>Edit: Enable screen saver, Screen saver timeout 600, Password protect the screen saver</li>
<li><code>New-GPLink &quot;Screen Lock&quot; -Target &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code></li>
<li>WS-12: <code>gpupdate /force</code></li>
<li>WS-12: <code>gpresult /r</code>: Screen Lock</li>
<li>WS-12: the registry says 600</li>
<li>New GPO Drive Shipping, linked to Operations: Preferences, Windows Settings, Drive Maps</li>
<li>Sign out, sign in as lily.bright</li>
<li>Edit Workstation Baseline: Interactive logon: Message title</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a Group Policy object is, and where it lives</li>
<li>How to create, edit and link one</li>
<li>How to set the rules for passwords and lockout</li>
<li>How to fetch and check policies on a client</li>
</ul>
<h2 id="s-one-rule-for-all">One rule for all</h2>
<p>With <strong>Group Policy</strong> you write a setting once, and Windows carries it to hundreds of computers and keeps it there. If a user changes it, the policy sets it back.</p>
<p>A <strong>Group Policy object</strong> (GPO) is a collection of such settings with a name. It has two halves:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Half</th>
<th>Counts for</th>
<th>Is applied</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Computer Configuration</strong></td>
<td>The computer, whoever sits there</td>
<td>At the start</td>
</tr>
<tr>
<td><strong>User Configuration</strong></td>
<td>The person, wherever she sits</td>
<td>At the sign-in</td>
</tr>
</tbody></table></div>
<p>A GPO does nothing until it is <strong>linked</strong>. You link it to the domain, to an OU, or to a site. It then counts for all accounts inside:</p>
<ul>
<li>Computer settings count for the <strong>computer accounts</strong> in this OU.</li>
<li>User settings count for the <strong>user accounts</strong> in this OU.</li>
</ul>
<p>This is the most frequent mistake: a GPO with user settings, linked to an OU that contains only computers, does nothing.</p>
<h2 id="s-two-consoles">Two consoles</h2>
<p><strong>Group Policy Management</strong> (<code>gpmc.msc</code>) shows the objects and their links. Right-click an OU:</p>
<ul>
<li><strong>Create a GPO in this domain, and Link it here...</strong></li>
<li><strong>Link an Existing GPO...</strong></li>
</ul>
<p>Right-click a GPO and choose <strong>Edit...</strong>: the <strong>Group Policy Management Editor</strong> opens with the settings.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Branch</th>
<th>Contains</th>
</tr>
</thead>
<tbody><tr>
<td>Policies, Windows Settings, Security Settings</td>
<td>Passwords, rights, audit, messages before the sign-in</td>
</tr>
<tr>
<td>Policies, Administrative Templates</td>
<td>Thousands of settings of Windows and programs. Each one is <strong>Not Configured</strong>, <strong>Enabled</strong> or <strong>Disabled</strong></td>
</tr>
<tr>
<td>Preferences</td>
<td>Drives, printers, shortcuts. The user may change them, and they can be aimed at one group</td>
</tr>
</tbody></table></div>
<p>Read the names twice. &quot;Prohibit access to Control Panel: Disabled&quot; means that access is allowed.</p>
<p>The editor in this lab contains about 60 of the real settings, in the real places. Use the field <strong>Find a setting</strong> if you do not see one.</p>
<p>With PowerShell you can create and link, and write registry settings:</p>
<pre><code>New-GPO &quot;Screen Lock&quot;
New-GPLink &quot;Screen Lock&quot; -Target &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
$k = &quot;HKCU\\Software\\Policies\\Microsoft\\Windows\\Control Panel\\Desktop&quot;
Set-GPRegistryValue &quot;Screen Lock&quot; -Key $k -ValueName ScreenSaveTimeOut -Type String -Value 600
</code></pre>
<h2 id="s-rules-for-passwords">Rules for passwords</h2>
<p>The rules for the accounts of the domain stand in the <strong>Default Domain Policy</strong>, under Computer Configuration, Policies, Windows Settings, Security Settings, <strong>Account Policies</strong>. They count only in a GPO that is linked to the <strong>domain itself</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>At the start</th>
<th>A good value</th>
</tr>
</thead>
<tbody><tr>
<td>Minimum password length</td>
<td>7</td>
<td>12 or more. NIST asks for 15 if the password is the only factor</td>
</tr>
<tr>
<td>Password must meet complexity requirements</td>
<td>Enabled</td>
<td>Length helps more</td>
</tr>
<tr>
<td>Maximum password age</td>
<td>42 days</td>
<td>Long, or no limit at all. Change a password when there is a reason</td>
</tr>
<tr>
<td>Enforce password history</td>
<td>24</td>
<td>24</td>
</tr>
<tr>
<td>Account lockout threshold</td>
<td>0, never</td>
<td>About 10</td>
</tr>
<tr>
<td>Account lockout duration</td>
<td></td>
<td>15 minutes</td>
</tr>
<tr>
<td>Reset account lockout counter after</td>
<td></td>
<td>15 minutes</td>
</tr>
</tbody></table></div>
<pre><code>Get-ADDefaultDomainPasswordPolicy
Set-ADDefaultDomainPasswordPolicy harbourline.lab -MinPasswordLength 12
Set-ADDefaultDomainPasswordPolicy harbourline.lab -LockoutThreshold 10 -LockoutDuration 00:15:00 -LockoutObservationWindow 00:15:00
</code></pre>
<p>A new minimum length counts for new passwords. The old ones stay until they are changed.</p>
<p>Leave everything else out of the two default policies. For all other rules make your own GPOs with clear names. Then you can switch one off without losing the rest.</p>
<h2 id="s-how-it-arrives">How it arrives</h2>
<p>Computers and users ask by themselves:</p>
<ul>
<li>computer settings at the start, user settings at the sign-in,</li>
<li>then every <strong>90 minutes</strong>, plus a random time of up to 30 minutes,</li>
<li>domain controllers every 5 minutes.</li>
</ul>
<p>Some settings, for example drives, work only at the sign-in. If you do not want to wait:</p>
<pre><code>gpupdate /force                 # on the computer itself
Invoke-GPUpdate -Computer WS-12 # from far away
</code></pre>
<h2 id="s-did-it-arrive">Did it arrive?</h2>
<pre><code>gpresult /r
</code></pre>
<p>This is the most useful command of the whole subject. It lists for the computer and for the user:</p>
<ul>
<li><strong>Applied Group Policy Objects</strong></li>
<li>the GPOs that were <strong>not</strong> applied, with the reason</li>
<li>the security groups</li>
</ul>
<p>As an ordinary user you see only the user half. For the computer half you need an administrator window. <code>gpresult /h report.html</code> writes a page with all settings.</p>
<p>Behind most settings there is a value in the registry. Policies write into keys called <code>Policies</code>, which ordinary users cannot change:</p>
<pre><code>Get-ItemProperty &quot;HKCU:\\Software\\Policies\\Microsoft\\Windows\\Control Panel\\Desktop&quot;
</code></pre>
<h2 id="s-where-a-gpo-lives">Where a GPO lives</h2>
<p>One half is an object in the directory, the other half is a folder in <code>SYSVOL\\harbourline.lab\\Policies</code>, with the GUID of the GPO as its name. All members can read this folder. In old times, passwords could be stored in some preferences there. Never do that: Microsoft published the key that decrypts them.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-overview" target="_blank" rel="noopener noreferrer">Group Policy overview</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult" target="_blank" rel="noopener noreferrer">gpresult</a></li>
<li><a href="https://pages.nist.gov/800-63-4/sp800-63b.html" target="_blank" rel="noopener noreferrer">NIST SP 800-63B, passwords</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"10-policy-order",title:"Which policy wins?",summary:"Several policies say different things about the same setting. Learn the order, the exceptions, and how to find out in one minute why a policy does not arrive.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["active directory","group policy","inheritance","enforced","security filtering","troubleshooting"],objectives:["Predict which policy wins","Use link order enforced and block inheritance","Find out why a policy is filtered","Link settings to the right objects"],standards:{nist:["SP 800-53 CM-6"],mitre_attack:["T1484.001"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["gpmc","gpedit","psadmin","ws12","guide"],open:["gpmc"],notify:{title:"From Paige",body:"My screen locks after five minutes, others have ten. And why can I still use USB sticks? I thought they were forbidden."},ad:{ous:[{path:"Harbourline/Staff/Sales",block:!0}],gpos:{"Staff Screen Lock":{set:{"t.saver":{st:"Enabled"},"t.savpw":{st:"Enabled"},"t.savt":{st:"Enabled",s:"600"}},links:["Harbourline/Staff"]},"Finance Strict":{set:{"t.savt":{st:"Enabled",s:"300"},"t.cmd":{st:"Enabled",s:"No"}},links:["Harbourline/Staff/Finance"]},"USB Block":{set:{"t.usb":{st:"Enabled"}},links:["Harbourline/Staff"],filter:["GG-Port",{o:"au",p:"GpoRead"}]},"Updates at Night":{set:{"t.au":{st:"Enabled",mode:"4 - Auto download and schedule the install"},"so.idle":900},links:["Harbourline/Staff"]},"Plain Wallpaper":{set:{"t.wall":{st:"Enabled",p:"C:\\Windows\\Web\\Wallpaper\\plain.jpg",s:"Fill"}},links:["Harbourline/Staff/Operations"]},"Winter Wallpaper":{set:{"t.wall":{st:"Enabled",p:"C:\\Windows\\Web\\Wallpaper\\winter.jpg",s:"Fill"}},links:["Harbourline/Staff/Operations"]}},ws:{host:"WS-14",user:"paige.riley"}}},checks:[{id:"first",title:"Look at the OU `Finance`: which policy has **precedence 1** there?",type:"answer_submitted",prompt:"Name",accept:["finance strict"],see:{t:"Last one wins",id:"s-last-one-wins"},near:[{k:"ans",v:"default domain policy",html:"That is the weakest one here, at the bottom of the list. Precedence 1 is at the top."}],hints:["Click the OU Finance, then the tab <strong>Group Policy Inheritance</strong>.","In PowerShell: <code>Get-GPInheritance -Target &quot;OU=Finance,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>","It is <strong>Finance Strict</strong>."],learnHtml:"The console has already worked out the order for you. The list shows everything that reaches this OU, the winner at the top.",answer:{v:"finance strict"},titleHtml:"Look at the OU <code>Finance</code>: which policy has <strong>precedence 1</strong> there?"},{id:"value",title:"On WS-14, as Paige: after how many seconds does her screen lock?",type:"answer_submitted",prompt:"Seconds",accept:["300"],see:{t:"Last one wins",id:"s-last-one-wins"},near:[{k:"ans",v:"600",html:"That is the rule of Staff. Finance is closer to Paige."},{k:"ans",v:"5",html:"In minutes, yes. The value is in seconds."}],hints:["In the Remote Desktop window, ask the registry of Paige.","<code>Get-ItemProperty &quot;HKCU:\\Software\\Policies\\Microsoft\\Windows\\Control Panel\\Desktop&quot;</code>","It is <strong>300</strong>."],learnHtml:"Staff says 600, Finance says 300. Paige lies in Finance, which is closer to her. So 300 is written last.",answer:{v:"300"},titleHtml:"On WS-14, as Paige: after how many seconds does her screen lock?"},{id:"denied",title:"`gpresult /r` lists policies that were filtered out. Which one was **Denied (Security)**?",type:"answer_submitted",prompt:"Name",accept:["usb block"],see:{t:"Why does it not arrive?",id:"s-why-does-it-not-arrive"},near:[{k:"ans",v:"updates at night",html:"That one is Not Applied (Empty). It has nothing for users. Look for Denied (Security)."}],hints:["On WS-14: <code>gpresult /r</code>","Read the part &quot;were not applied because they were filtered out&quot;.","Next to Denied (Security) stands <strong>USB Block</strong>."],learnHtml:"Always begin on the computer of the person who complains. The output tells you not only what was applied, but also what was refused, and why.",answer:{v:"usb block"},titleHtml:"<code>gpresult /r</code> lists policies that were filtered out. Which one was <strong>Denied (Security)</strong>?"},{id:"who",title:"Which group may **apply** this policy?",type:"answer_submitted",prompt:"Group",accept:["gg-port"],see:{t:"Security filtering",id:"s-security-filtering"},near:[{k:"ans",v:"authenticated users",html:"They may only read it. That is needed, but it is not enough. Who may apply it?"}],hints:["In the console: click USB Block, tab <strong>Scope</strong>, Security Filtering.","In PowerShell: <code>Get-GPPermission &quot;USB Block&quot; -All</code>. Look for GpoApply.","It is <strong>GG-Port</strong>."],learnHtml:"Denied (Security) means: this account does not have the permission to apply the policy. So look at the list of those who have it.",answer:{v:"gg-port"},titleHtml:"Which group may <strong>apply</strong> this policy?"},{id:"add",title:"Let the group `GG-Finance` apply it, too",type:"simulated_state",condition:"gpapply(USB Block, GG-Finance)",see:{t:"Security filtering",id:"s-security-filtering"},near:[{k:"if",cond:"gpread(USB Block, GG-Finance) && !gpapply(USB Block, GG-Finance)",html:"They can read it now. The level must be <code>GpoApply</code>."},{k:"if",cond:"!gpread(USB Block, Authenticated Users)",html:"Without Read for Authenticated Users, the computers cannot fetch the policy any more. Give it back on the tab Delegation."}],hints:["In the console: tab Scope, <strong>Add...</strong>, <code>GG-Finance</code>.","In PowerShell: <code>Set-GPPermission</code> with <code>-PermissionLevel GpoApply</code>.","<code>Set-GPPermission &quot;USB Block&quot; -TargetName GG-Finance -TargetType Group -PermissionLevel GpoApply</code>"],learnHtml:"The rule was made for the port and forgotten for everybody else. Finance with its payment data needs it even more.",answer:{cmds:['Set-GPPermission "USB Block" -TargetName GG-Finance -TargetType Group -PermissionLevel GpoApply']},titleHtml:"Let the group <code>GG-Finance</code> apply it, too"},{id:"usb",title:"Fetch the policies on WS-14. The rule about USB sticks must arrive at Paige",type:"simulated_state",condition:"wsgp(t.usb, Enabled)",see:{t:"Why does it not arrive?",id:"s-why-does-it-not-arrive"},near:[{k:"if",cond:"!gpapply(USB Block, GG-Finance)",html:"GG-Finance may not apply it yet."}],hints:["On WS-14.","<code>gpupdate /force</code>"],learnHtml:"Paige has been in the group GG-Finance for years, so a refresh is enough. If the group were new, she would have to sign in again.",answer:{cmds:["[ws12] gpupdate /force"]},titleHtml:"Fetch the policies on WS-14. The rule about USB sticks must arrive at Paige"},{id:"enf",title:"Mary decides: ten minutes for everybody, no exceptions. **Enforce** the link of `Staff Screen Lock` at the OU `Staff`",type:"simulated_state",condition:"gpenf(Staff Screen Lock, Staff)",see:{t:"Two exceptions",id:"s-two-exceptions"},near:[{k:"if",cond:"gpenf(Finance Strict, Finance)",html:"That makes the exception stronger. Enforce the rule of Staff instead."}],hints:["In the console: open Staff, right-click the link Staff Screen Lock, <strong>Enforced</strong>.","In PowerShell: <code>Set-GPLink</code> with <code>-Enforced Yes</code>.","<code>Set-GPLink &quot;Staff Screen Lock&quot; -Target &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -Enforced Yes</code>"],learnHtml:"A normal link is a suggestion that a department can overwrite. An enforced link is an order. You set it at the link, not at the GPO itself.",answer:{cmds:['Set-GPLink "Staff Screen Lock" -Target "OU=Staff,OU=Harbourline,DC=harbourline,DC=lab" -Enforced Yes']},titleHtml:"Mary decides: ten minutes for everybody, no exceptions. <strong>Enforce</strong> the link of <code>Staff Screen Lock</code> at the OU <code>Staff</code>"},{id:"ten",title:"Fetch again on WS-14: Paige now has 600 seconds",type:"simulated_state",condition:"wsgpnum(t.savt, 600)",see:{t:"Two exceptions",id:"s-two-exceptions"},near:[{k:"if",cond:"!gpenf(Staff Screen Lock, Staff)",html:"The link is not enforced yet."}],hints:["The same command as before, on WS-14.","<code>gpupdate /force</code>"],learnHtml:"Finance Strict still exists and still says 300. But the enforced policy is applied after it. The other settings of Finance Strict keep working.",answer:{cmds:["[ws12] gpupdate /force"]},titleHtml:"Fetch again on WS-14: Paige now has 600 seconds"},{id:"block",title:"One OU below `Staff` **blocks inheritance**. Which one?",type:"answer_submitted",prompt:"OU",accept:["sales"],see:{t:"Two exceptions",id:"s-two-exceptions"},near:[{k:"ans",v:"finance",html:"Finance overwrites a value, but it lets everything in. Which one has the mark (!)?"}],hints:["Look at the tree in the console, below Staff.","Or ask each OU for GpoInheritanceBlocked with <code>Get-GPInheritance</code>.","It is <strong>Sales</strong>."],learnHtml:"An OU with this switch is like a door with the sign: no advertising. The console marks it with (!).",answer:{v:"sales"},titleHtml:"One OU below <code>Staff</code> <strong>blocks inheritance</strong>. Which one?"},{id:"spite",title:"Which policy reaches this OU in spite of the block?",type:"answer_submitted",prompt:"Name",accept:["staff screen lock"],see:{t:"Two exceptions",id:"s-two-exceptions"},near:[{k:"ans",v:"default domain policy",html:"This one is blocked like the others. Look at the tab Group Policy Inheritance of Sales."}],hints:["Click Sales, tab <strong>Group Policy Inheritance</strong>.","Only one line is left. It says Enforced.","It is <strong>Staff Screen Lock</strong>."],learnHtml:"Because of the block, Sales has not received the rule about USB sticks or the night updates. One policy still comes through since your last change.",answer:{v:"staff screen lock"},titleHtml:"Which policy reaches this OU in spite of the block?"},{id:"open",title:"Nobody remembers why Sales is special. Switch the block off",type:"simulated_state",condition:"gpnoblock(Sales)",see:{t:"Two exceptions",id:"s-two-exceptions"},near:[],hints:["In the console: right-click Sales, <strong>Block Inheritance</strong> removes the mark.","In PowerShell: <code>Set-GPInheritance</code> with <code>-IsBlocked No</code>.","<code>Set-GPInheritance -Target &quot;OU=Sales,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -IsBlocked No</code>"],learnHtml:"Such blocks are often made for one afternoon of testing. After that, every new rule of the company silently misses this department.",answer:{cmds:['Set-GPInheritance -Target "OU=Sales,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab" -IsBlocked No']},titleHtml:"Nobody remembers why Sales is special. Switch the block off"},{id:"order",title:"Two wallpapers are linked to `Operations`. Change the link order so that `Winter Wallpaper` wins",type:"simulated_state",condition:"gpfirst(Winter Wallpaper, Operations)",see:{t:"Last one wins",id:"s-last-one-wins"},near:[],hints:["In the console: click Operations. On the first tab, choose Winter Wallpaper, then <strong>Move link up</strong>.","In PowerShell: <code>Set-GPLink</code> with <code>-Order 1</code>.","<code>Set-GPLink &quot;Winter Wallpaper&quot; -Target &quot;OU=Operations,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -Order 1</code>"],learnHtml:"Both are linked to the same OU, so the level is no help. The list is applied from the bottom to the top, and number 1 has the last word.",answer:{cmds:['Set-GPLink "Winter Wallpaper" -Target "OU=Operations,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab" -Order 1']},titleHtml:"Two wallpapers are linked to <code>Operations</code>. Change the link order so that <code>Winter Wallpaper</code> wins"},{id:"place",title:"`Updates at Night` has only computer settings, but it is linked to people. Link it to the OU where the workstations are",type:"simulated_state",condition:"gplink(Updates at Night, Workstations)",see:{t:"People or computers",id:"s-people-or-computers"},near:[{k:"if",cond:"gplink(Updates at Night, Servers)",html:"Servers restart at night then, too. The task is about workstations."}],hints:["The laptops are in Harbourline, Workstations.","In the console: right-click Workstations, <strong>Link an Existing GPO...</strong>","<code>New-GPLink &quot;Updates at Night&quot; -Target &quot;OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>"],learnHtml:"There are only user accounts below Staff. A computer setting finds nobody there who could use it. gpresult called it Empty for Paige.",answer:{cmds:['New-GPLink "Updates at Night" -Target "OU=Workstations,OU=Harbourline,DC=harbourline,DC=lab"']},titleHtml:"<code>Updates at Night</code> has only computer settings, but it is linked to people. Link it to the OU where the workstations are"}],flags:[],quiz:[{id:"q1",prompt:"Domain says 15 minutes, OU Staff says 10, OU Finance says 5. What does Paige in Finance get?",options:["5, the OU closest to her is applied last","10, the middle","15, the domain is the highest","30, Windows adds the three values together"],correct:0,explanation:"Later policies overwrite earlier ones. The OU closest to the account is the last one.",promptHtml:"Domain says 15 minutes, OU Staff says 10, OU Finance says 5. What does Paige in Finance get?",optionsHtml:["5, the OU closest to her is applied last","10, the middle","15, the domain is the highest","30, Windows adds the three values together"],explHtml:"Later policies overwrite earlier ones. The OU closest to the account is the last one."},{id:"q2",prompt:"What beats **Block Inheritance**?",options:["An enforced link from above","A second block","A longer name","Nothing can beat a block in Active Directory"],correct:0,explanation:"That is the purpose of Enforced: rules of the company that no department can switch off.",promptHtml:"What beats <strong>Block Inheritance</strong>?",optionsHtml:["An enforced link from above","A second block","A longer name","Nothing can beat a block in Active Directory"],explHtml:"That is the purpose of Enforced: rules of the company that no department can switch off."},{id:"q3",prompt:"Two GPOs are linked to the same OU. Which one wins?",options:["Both are ignored until one of them is deleted","The one with more settings","The older one","The one with link order 1"],correct:3,explanation:"They are applied from the highest number to the lowest. Number 1 comes last.",promptHtml:"Two GPOs are linked to the same OU. Which one wins?",optionsHtml:["Both are ignored until one of them is deleted","The one with more settings","The older one","The one with link order 1"],explHtml:"They are applied from the highest number to the lowest. Number 1 comes last."},{id:"q4",prompt:"A GPO is not in the output of `gpresult /r` at all, not even as filtered. What is likely?",options:["The user has too many groups, and the list is cut off after twenty","It is not linked above this user or computer, or the link is off","The screen is too small to show it","It was denied by security filtering"],correct:1,explanation:"Filtered GPOs are listed with a reason. If the name is missing, Windows never saw it. Check the place of the account and the link.",promptHtml:"A GPO is not in the output of <code>gpresult /r</code> at all, not even as filtered. What is likely?",optionsHtml:["The user has too many groups, and the list is cut off after twenty","It is not linked above this user or computer, or the link is off","The screen is too small to show it","It was denied by security filtering"],explHtml:"Filtered GPOs are listed with a reason. If the name is missing, Windows never saw it. Check the place of the account and the link."},{id:"q5",prompt:"What is **loopback processing** for?",options:["It sends the result back to the domain controller every night","On certain computers, user settings follow the computer, not the user","A computer applies its policies twice, for safety","It repairs broken policies"],correct:1,explanation:"Useful for terminals in a hall or training rooms: whoever signs in there gets the settings of the room.",promptHtml:"What is <strong>loopback processing</strong> for?",optionsHtml:["It sends the result back to the domain controller every night","On certain computers, user settings follow the computer, not the user","A computer applies its policies twice, for safety","It repairs broken policies"],explHtml:"Useful for terminals in a hall or training rooms: whoever signs in there gets the settings of the room."}],groups:[{title:"Five minutes or ten?",checks:["first","value"]},{title:"The missing rule",checks:["denied","who","add","usb"]},{title:"No exceptions",checks:["enf","ten","block","spite","open"]},{title:"Order and place",checks:["order","place"]}],walk:`<ol>
<li>Tab Group Policy Inheritance of Finance: Finance Strict</li>
<li>WS-14: <code>gpresult /v</code>, or the registry: 300</li>
<li>WS-14: <code>gpresult /r</code>: USB Block</li>
<li><code>Get-GPPermission &quot;USB Block&quot; -All</code>: GG-Port</li>
<li><code>Set-GPPermission &quot;USB Block&quot; -TargetName GG-Finance -TargetType Group -PermissionLevel GpoApply</code></li>
<li>WS-14: <code>gpupdate /force</code></li>
<li><code>Set-GPLink &quot;Staff Screen Lock&quot; -Target &quot;OU=Staff,...&quot; -Enforced Yes</code></li>
<li>WS-14: <code>gpupdate /force</code></li>
<li>The mark at the OU Sales</li>
<li><code>Get-GPInheritance</code> for Sales: Staff Screen Lock</li>
<li>Right-click Sales, Block Inheritance</li>
<li>OU Operations: Winter Wallpaper, Move link up</li>
<li><code>New-GPLink &quot;Updates at Night&quot; -Target &quot;OU=Workstations,...&quot;</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The order in which policies are applied</li>
<li>What Enforced and Block Inheritance do</li>
<li>How security filtering works, and the trap in it</li>
<li>A checklist for policies that do not arrive</li>
</ul>
<h2 id="s-last-one-wins">Last one wins</h2>
<p>Policies are applied in a fixed order. If two say something about the same setting, the <strong>later one overwrites</strong> the earlier one. Settings that do not contradict each other are added up.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Level</th>
<th>Remember</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td><strong>L</strong>ocal policy of the computer</td>
<td></td>
</tr>
<tr>
<td>2</td>
<td><strong>S</strong>ite</td>
<td></td>
</tr>
<tr>
<td>3</td>
<td><strong>D</strong>omain</td>
<td></td>
</tr>
<tr>
<td>4</td>
<td><strong>OU</strong>, from the outer to the inner one</td>
<td></td>
</tr>
</tbody></table></div>
<p>People remember it as <strong>LSDOU</strong>. So the OU closest to the account wins.</p>
<pre><code>harbourline.lab        Default Domain Policy
  Staff                Screen lock 600
    Finance            Screen lock 300   &lt;- Paige gets this one
</code></pre>
<p>If several GPOs are linked to the same OU, the <strong>link order</strong> decides. They are applied from the bottom up, so <strong>number 1 wins</strong>.</p>
<p>The console shows the result for an OU on the tab <strong>Group Policy Inheritance</strong>. Precedence 1 at the top is the winner. In PowerShell:</p>
<pre><code>(Get-GPInheritance -Target &quot;OU=Finance,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;).InheritedGpoLinks
</code></pre>
<h2 id="s-two-exceptions">Two exceptions</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Where</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Block Inheritance</strong></td>
<td>On an OU</td>
<td>Policies from above do not come in</td>
</tr>
<tr>
<td><strong>Enforced</strong></td>
<td>On a link</td>
<td>This policy is applied last, and no OU below can overwrite or block it</td>
</tr>
</tbody></table></div>
<p>If both meet, <strong>Enforced wins</strong>. If two enforced policies contradict each other, the one from the higher level wins. That is the opposite of the normal order.</p>
<pre><code>Set-GPLink &quot;Staff Screen Lock&quot; -Target &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -Enforced Yes
Set-GPInheritance -Target &quot;OU=Sales,OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -IsBlocked No
Set-GPLink &quot;Winter Wallpaper&quot; -Target &quot;OU=Operations,...&quot; -Order 1
</code></pre>
<p>Use both rarely. Each exception makes the next search for an error longer. In the console, a blocked OU has a mark with an exclamation sign.</p>
<h2 id="s-security-filtering">Security filtering</h2>
<p>A GPO counts only for accounts that have two permissions on it: <strong>Read</strong> and <strong>Apply group policy</strong>. At the start, <strong>Authenticated Users</strong> has both, so it counts for everybody in the OU.</p>
<p>To limit a GPO to one group:</p>
<ol>
<li>Tab <strong>Scope</strong>, Security Filtering: remove Authenticated Users, add the group.</li>
<li>Tab <strong>Delegation</strong>: give Authenticated Users, or Domain Computers, the permission <strong>Read</strong>.</li>
</ol>
<p>Step 2 is the trap. Since a security update in 2016 (MS16-072), the <strong>computer</strong> fetches the user policies, with its own account. If it cannot read the GPO, nobody gets it, and it disappears without a word.</p>
<pre><code>Get-GPPermission &quot;USB Block&quot; -All
Set-GPPermission &quot;USB Block&quot; -TargetName GG-Finance -TargetType Group -PermissionLevel GpoApply
</code></pre>
<h2 id="s-people-or-computers">People or computers</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>The GPO contains</th>
<th>Link it where</th>
</tr>
</thead>
<tbody><tr>
<td>User settings</td>
<td>the user accounts are</td>
</tr>
<tr>
<td>Computer settings</td>
<td>the computer accounts are</td>
</tr>
</tbody></table></div>
<p>A GPO with only computer settings on an OU with only people shows up in <code>gpresult</code> as <strong>Not Applied (Empty)</strong> for the user.</p>
<p>The exception is <strong>loopback processing</strong>, a computer setting. With it, a computer applies the user settings of <strong>its own</strong> OU to everybody who signs in there. In the mode Replace instead of their own ones, in the mode Merge in addition. It is made for training rooms, terminals in the hall, and terminal servers.</p>
<h2 id="s-why-does-it-not-arrive">Why does it not arrive?</h2>
<p>Work through this list, always beginning on the client:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>How to check</th>
</tr>
</thead>
<tbody><tr>
<td>Is the GPO in the list Applied?</td>
<td><code>gpresult /r</code></td>
</tr>
<tr>
<td>Is it filtered, and why?</td>
<td>The same output: see below</td>
</tr>
<tr>
<td>Does another policy win?</td>
<td><code>gpresult /v</code>, or the tab Group Policy Inheritance</td>
</tr>
<tr>
<td>Is it linked, and is the link enabled?</td>
<td>Tab Scope</td>
</tr>
<tr>
<td>Is the account in the OU?</td>
<td><code>whoami /fqdn</code>, and the first line of each half of gpresult</td>
</tr>
<tr>
<td>New group?</td>
<td>Sign out and in again. For computers: restart</td>
</tr>
<tr>
<td>Does the computer reach a domain controller?</td>
<td><code>nltest /dsgetdc:harbourline.lab</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Reason in gpresult</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Not Applied (Empty)</td>
<td>The GPO has nothing for this half</td>
</tr>
<tr>
<td>Denied (Security)</td>
<td>Security filtering</td>
</tr>
<tr>
<td>Disabled (GPO)</td>
<td>This half of the GPO is switched off</td>
</tr>
<tr>
<td>Denied (WMI Filter)</td>
<td>A filter on a property of the computer says no</td>
</tr>
</tbody></table></div>
<p>If the GPO is not mentioned at all, it is not linked above this account.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing" target="_blank" rel="noopener noreferrer">Group Policy processing and precedence</a></li>
<li><a href="https://learn.microsoft.com/en-us/archive/blogs/askds/deploying-group-policy-security-update-ms16-072-kb3163622" target="_blank" rel="noopener noreferrer">MS16-072: the computer must be able to read the GPO</a></li>
<li><a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/group-policy/loopback-processing-of-group-policy" target="_blank" rel="noopener noreferrer">Loopback processing of Group Policy</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"11-kerberos",title:"Signing in with Kerberos and NTLM",summary:"You type your password once in the morning, and all servers believe you. Look at the tickets that make this possible, find the old way next to it, and read both in the log of the domain controller.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["active directory","kerberos","ntlm","tickets","event log"],objectives:["Explain a Kerberos sign-in step by step","Read tickets with klist","Tell when Windows uses NTLM","Find both in the Security log"],standards:{nist:["SP 800-63B"],mitre_attack:["T1558","T1550.003","T1110"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["ws12","psadmin","eventvwr","guide"],open:["ws12"],notify:{title:"From Lily",body:"I signed in this morning, and since then no server has asked me for a password. How do they know who I am?"},ad:{log:[{ev:"guess",user:"paige.riley",ip:"10.20.4.114",at:"47m",n:4,step:9}],ws:{user:"lily.bright",admin:!0,drift:11}}},checks:[{id:"count",title:"On WS-12, as Lily: how many Kerberos tickets are in the cache?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Tickets",id:"s-tickets"},near:[{k:"if",cond:"klist && smb",html:"You have already opened a share, so there are more now. In the morning there were 2."}],hints:["In the Remote Desktop window: <code>klist</code>","The first line says how many tickets are cached.","There are <strong>2</strong>: one for getting tickets, and one for the laptop itself."],learnHtml:"Windows keeps the tickets in memory and shows them only if you ask. Lily has done nothing yet except signing in.",answer:{v:"2"},titleHtml:"On WS-12, as Lily: how many Kerberos tickets are in the cache?"},{id:"tgt",title:"Ticket #0 is the ticket for getting tickets. What is the name of its **Server**, before the slash?",type:"answer_submitted",prompt:"Name",accept:["krbtgt","krbtgt/harbourline.lab"],see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"ans",v:"lily.bright",html:"That is the client, the owner of the ticket. Look at the line Server."}],hints:["Look at the block <code>#0&gt;</code>, line Server.","The part before the slash.","It is <strong>krbtgt</strong>."],learnHtml:"The name of the first ticket looks strange. krbtgt is a real account of the domain. Nobody signs in with it. Its key seals all TGTs, so it is the best guarded secret of a domain.",answer:{v:"krbtgt"},titleHtml:"Ticket #0 is the ticket for getting tickets. What is the name of its <strong>Server</strong>, before the slash?"},{id:"life",title:"How many hours is this ticket valid, from start to end?",type:"answer_submitted",prompt:"Hours",accept:["10","ten","10 hours"],see:{t:"Tickets",id:"s-tickets"},near:[{k:"ans",v:"168",html:"That is 7 days, the Renew Time. The End Time comes earlier."}],hints:["Compare Start Time and End Time of ticket #0.","The clock uses 24 hours here.","It is valid for <strong>10</strong> hours."],learnHtml:"If somebody steals this ticket, he can be Lily for the rest of the day. That is why the time is limited, and why it helps to sign out.",answer:{v:"10"},titleHtml:"How many hours is this ticket valid, from start to end?"},{id:"share",title:"Open the share `\\\\files01\\Shipping` from WS-12, and get a ticket for the file server that way",type:"simulated_state",condition:"wstix(cifs/files01)",see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"cmd",re:"dir \\\\\\\\10\\.",fl:"i",html:"This is the address. For a ticket, use the name: <code>dir \\\\files01\\Shipping</code>."}],hints:["<code>dir \\\\files01\\Shipping</code>","Then look at <code>klist</code> again: there is one more."],learnHtml:"Lily only wants to see a folder. In the background, WS-12 shows its TGT to the domain controller and gets a ticket for <code>cifs/files01</code>. CIFS is an old name for Windows file shares.",answer:{cmds:["[ws12] dir \\\\files01\\Shipping","[ws12] klist"]},titleHtml:"Open the share <code>\\\\files01\\Shipping</code> from WS-12, and get a ticket for the file server that way"},{id:"event",title:"On DC01: which **Event ID** says that a service ticket was requested?",type:"answer_submitted",prompt:"Event ID",accept:["4769"],see:{t:"What the log says",id:"s-what-the-log-says"},near:[{k:"ans",v:"4768",html:"That is the sign-in, the TGT. The ticket for a service has the next number."},{k:"ans",v:"4624",html:"This one is written by the server on which somebody signs in. The question is about the ticket."}],hints:["Go to PowerShell (Admin) or Event Viewer on DC01, log <strong>Security</strong>.","The table in the lesson lists the events. 4768 is the TGT. The service ticket is the next number.","It is <strong>4769</strong>."],learnHtml:"The domain controller writes down each ticket that it gives out. This makes its log so valuable: you see who went to which server, and when.",answer:{v:"4769"},titleHtml:"On DC01: which <strong>Event ID</strong> says that a service ticket was requested?"},{id:"etype",title:"Open the newest of these events. What is its **Ticket Encryption Type**?",type:"answer_submitted",prompt:"0x...",accept:["0x12"],see:{t:"What the log says",id:"s-what-the-log-says"},near:[{k:"ans",v:"0x0",html:"That is the Failure Code. 0x0 means success."}],hints:["Show the whole event: <code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4769} -MaxEvents 1 | Format-List</code>","Look at the end, below Additional Information.","It is <strong>0x12</strong>, AES-256."],learnHtml:"This number says how the ticket is encrypted. AES is what you want to see. If one account suddenly asks for many tickets with the old RC4, somebody may want to guess passwords at home. More about this in lab 16.",answer:{v:"0x12"},titleHtml:"Open the newest of these events. What is its <strong>Ticket Encryption Type</strong>?"},{id:"ip",title:"On WS-12: open the same share with the **address** of the server instead of its name, `10.20.4.17`",type:"simulated_state",condition:"smb == ntlm",see:{t:"The old way: NTLM",id:"s-the-old-way-ntlm"},near:[],hints:["<code>dir \\\\10.20.4.17\\Shipping</code>","Then <code>klist</code>: no new ticket."],learnHtml:"The server is the same, the folder is the same. Only the way you write it is different. An address is not a name, and Kerberos needs a name.",answer:{cmds:["[ws12] dir \\\\10.20.4.17\\Shipping","[ws12] klist"]},titleHtml:"On WS-12: open the same share with the <strong>address</strong> of the server instead of its name, <code>10.20.4.17</code>"},{id:"ntlm",title:"No new ticket appeared, because Windows used NTLM. Which Event ID did DC01 write this time?",type:"answer_submitted",prompt:"Event ID",accept:["4776"],see:{t:"What the log says",id:"s-what-the-log-says"},near:[{k:"ans",v:"4769",html:"That was the ticket before. Look at the newest event, after you used the address."}],hints:["On DC01, look at the newest event of the log Security.","<code>Get-WinEvent -LogName Security -MaxEvents 1</code>","It is <strong>4776</strong>: the computer attempted to validate the credentials for an account."],learnHtml:"The user did not notice anything, but her laptop has just used a method from the nineties. In a real network, many scripts and mapped drives do this all day, only because somebody wrote an address.",answer:{v:"4776"},titleHtml:"No new ticket appeared, because Windows used NTLM. Which Event ID did DC01 write this time?"},{id:"code",title:"Somebody typed wrong passwords this morning: event 4771. Which **Failure Code** does it have?",type:"answer_submitted",prompt:"0x...",accept:["0x18"],see:{t:"What the log says",id:"s-what-the-log-says"},near:[{k:"ans",v:"0x40810010",html:"These are the Ticket Options. Look one line below."},{k:"ans",v:"2",html:"That is the Pre-Authentication Type."}],hints:["In Event Viewer: Security, <strong>Filter Current Log...</strong>, 4771.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4771} -MaxEvents 1 | Format-List</code>","It is <strong>0x18</strong>: wrong password."],learnHtml:"A failed sign-in is normal. People mistype. The code tells you the reason, and the reason tells you whether to worry.",answer:{v:"0x18"},titleHtml:"Somebody typed wrong passwords this morning: event 4771. Which <strong>Failure Code</strong> does it have?"},{id:"from",title:"From which computer address did these attempts come?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.114","::ffff:10.20.4.114"],see:{t:"What the log says",id:"s-what-the-log-says"},near:[{k:"ans",v:"10.20.4.112",html:"That is WS-12. Read the event 4771."}],hints:["The same event, below Network Information.","IPv4 addresses are written in the IPv6 form, with <code>::ffff:</code> in front.","It is <strong>10.20.4.114</strong>. <code>nslookup 10.20.4.114</code> tells you the name: WS-14, her laptop."],learnHtml:"Four wrong passwords within half a minute for one account, all from one computer. If it is Paige&#39;s own laptop, it was probably Paige before her coffee.",answer:{v:"10.20.4.114"},titleHtml:"From which computer address did these attempts come?"},{id:"spn",title:"The database on SQL01 has the service name `MSSQLSvc/sql01.harbourline.lab:1433`. Which account does it belong to?",type:"answer_submitted",prompt:"Account",accept:["svc-sql"],see:{t:"Names of services",id:"s-names-of-services"},near:[{k:"ans",v:"sql01",html:"That is the server. The service runs under an account of its own."}],hints:["The tool is <code>setspn</code>. The option for searching is <code>-Q</code>.","<code>setspn -Q MSSQLSvc/*</code>","It belongs to <strong>svc-sql</strong>."],learnHtml:"When somebody wants a ticket for the database, the domain controller must know whose key to use. It finds the account through this name.",answer:{v:"svc-sql"},titleHtml:"The database on SQL01 has the service name <code>MSSQLSvc/sql01.harbourline.lab:1433</code>. Which account does it belong to?"},{id:"skew",title:"Sign Lily out on WS-12 and try to sign in again, password `Tide-Table-2026!`. The message says there is a difference between client and server. A difference of what?",type:"answer_submitted",prompt:"Word",accept:["time","date","time and date","clock","time and/or date"],see:{t:"The clock",id:"s-the-clock"},near:[{k:"ans",v:"password",html:"Then the message would be: The user name or password is incorrect. Read this one again."}],hints:["Click <strong>Sign out</strong> in the blue bar, then sign in as <code>lily.bright</code>.","The message begins with: There is a ...","The difference is one of <strong>time</strong> (and date). The clock of WS-12 is 11 minutes wrong."],learnHtml:"Lily&#39;s password is right, her account is fine, the network works. Still she cannot get in. Read such messages slowly. They usually say what is wrong.",answer:{v:"time"},titleHtml:"Sign Lily out on WS-12 and try to sign in again, password <code>Tide-Table-2026!</code>. The message says there is a difference between client and server. A difference of what?"},{id:"clock",title:"Sign in as the local administrator `WS-12\\mary`, password `shellschool`, and set the clock right",type:"simulated_state",condition:"wsclock()",see:{t:"The clock",id:"s-the-clock"},near:[{k:"if",cond:"wsuser(mary) && !wsclock()",html:"You are in. Now <code>w32tm /resync</code>."}],hints:["Sign in as <code>WS-12\\mary</code> with the password <code>shellschool</code>.","You can measure the difference first: <code>w32tm /stripchart /computer:dc01</code>","<code>w32tm /resync</code>"],learnHtml:"Nobody from the domain can sign in here now, so you need the local administrator again. In the domain, clocks normally follow the domain controller. On this laptop the battery of the clock is probably empty.",answer:{cmds:["[ws12] w32tm /resync"]},titleHtml:"Sign in as the local administrator <code>WS-12\\mary</code>, password <code>shellschool</code>, and set the clock right"}],flags:[],quiz:[{id:"q1",prompt:"What travels over the network when Lily signs in with Kerberos?",options:["Her password, but encrypted with a key that both sides have agreed on","A photo of her for comparison","Her password in plain text","The current time, encrypted with a key made from her password"],correct:3,explanation:"The domain controller has the same key. If it can decrypt a fresh time, the password was right.",promptHtml:"What travels over the network when Lily signs in with Kerberos?",optionsHtml:["Her password, but encrypted with a key that both sides have agreed on","A photo of her for comparison","Her password in plain text","The current time, encrypted with a key made from her password"],explHtml:"The domain controller has the same key. If it can decrypt a fresh time, the password was right."},{id:"q2",prompt:"What is a TGT?",options:["Proof that you have signed in. You exchange it for service tickets","A program that watches the network for wrong passwords","The password file of the domain","A permission for one single folder"],correct:0,explanation:"Ticket Granting Ticket. It is encrypted with the key of krbtgt, so nobody can change it on the way.",promptHtml:"What is a TGT?",optionsHtml:["Proof that you have signed in. You exchange it for service tickets","A program that watches the network for wrong passwords","The password file of the domain","A permission for one single folder"],explHtml:"Ticket Granting Ticket. It is encrypted with the key of krbtgt, so nobody can change it on the way."},{id:"q3",prompt:"Does a service ticket mean that you may open the files?",options:["Yes, always","No, it says who you are. The server decides what you may do","Only on Mondays","Yes, if it is encrypted with AES and the time is not over yet"],correct:1,explanation:"Everybody in the domain can get a ticket for every service. That is authentication, not authorization.",promptHtml:"Does a service ticket mean that you may open the files?",optionsHtml:["Yes, always","No, it says who you are. The server decides what you may do","Only on Mondays","Yes, if it is encrypted with AES and the time is not over yet"],explHtml:"Everybody in the domain can get a ticket for every service. That is authentication, not authorization."},{id:"q4",prompt:"When does Windows fall back from Kerberos to NTLM?",options:["When the password is longer than 14 characters","Every evening","For example when you use an IP address instead of a name","If the user belongs to more than ten groups"],correct:2,explanation:"Without a name there is no service principal name, and without that no ticket. A wrong alias has the same effect.",promptHtml:"When does Windows fall back from Kerberos to NTLM?",optionsHtml:["When the password is longer than 14 characters","Every evening","For example when you use an IP address instead of a name","If the user belongs to more than ten groups"],explHtml:"Without a name there is no service principal name, and without that no ticket. A wrong alias has the same effect."},{id:"q5",prompt:"Why is NTLM the weaker way?",options:["It is slower than Kerberos, because every single file needs a new sign-in with the password","The hash of the password is enough to sign in, and answers can be relayed to other servers","It needs a certificate that has expired","It works only with short names of up to eight letters"],correct:1,explanation:"Microsoft wants to switch it off by default. Until then: find out who still uses it, and reduce it.",promptHtml:"Why is NTLM the weaker way?",optionsHtml:["It is slower than Kerberos, because every single file needs a new sign-in with the password","The hash of the password is enough to sign in, and answers can be relayed to other servers","It needs a certificate that has expired","It works only with short names of up to eight letters"],explHtml:"Microsoft wants to switch it off by default. Until then: find out who still uses it, and reduce it."}],groups:[{title:"In Lily's pocket",checks:["count","tgt","life"]},{title:"A ticket for a server",checks:["share","event","etype"]},{title:"The old way",checks:["ip","ntlm"]},{title:"Reading failures",checks:["code","from","spn"]},{title:"Out of time",checks:["skew","clock"]}],walk:`<ol>
<li>WS-12: <code>klist</code>: 2</li>
<li>krbtgt</li>
<li>End Time minus Start Time: 10 hours</li>
<li><code>dir \\\\files01\\Shipping</code></li>
<li>DC01: 4769</li>
<li><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4769} -MaxEvents 1 | Format-List</code>: 0x12</li>
<li>WS-12: <code>dir \\\\10.20.4.17\\Shipping</code></li>
<li>DC01: 4776</li>
<li>Event 4771: 0x18</li>
<li>10.20.4.114</li>
<li><code>setspn -Q MSSQLSvc/*</code>: svc-sql</li>
<li>WS-12: sign out, sign in: time</li>
<li>Sign in as <code>WS-12\\mary</code>, <code>w32tm /resync</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a sign-in with Kerberos works, step by step</li>
<li>What TGT, service ticket and SPN mean</li>
<li>When Windows still uses NTLM, and why that is worse</li>
<li>Which events the domain controller writes</li>
</ul>
<h2 id="s-three-parties">Three parties</h2>
<p><strong>Kerberos</strong> is named after the dog with three heads that guards the underworld. Three parties take part:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Party</th>
<th>Here</th>
</tr>
</thead>
<tbody><tr>
<td>The client</td>
<td>Lily on WS-12</td>
</tr>
<tr>
<td>The service</td>
<td>The file server FILES01</td>
</tr>
<tr>
<td>The <strong>Key Distribution Center</strong> (KDC), whom both trust</td>
<td>DC01</td>
</tr>
</tbody></table></div>
<p>The idea: your password goes nowhere. You prove once that you know it, and then you get <strong>tickets</strong>.</p>
<h2 id="s-step-by-step">Step by step</h2>
<pre><code>WS-12                         DC01 (KDC)                    FILES01
  |--- 1. I am Lily -----------&gt;|
  |&lt;-- 2. TGT ------------------|
  |                             |
  |--- 3. TGT + &quot;cifs/files01&quot; &gt;|
  |&lt;-- 4. service ticket -------|
  |                                                            |
  |--- 5. service ticket -------------------------------------&gt;|
  |&lt;-- 6. welcome ---------------------------------------------|
</code></pre>
<ol>
<li><strong>AS-REQ.</strong> WS-12 makes a key from Lily&#39;s password, encrypts the current time with it, and sends it. This is <strong>pre-authentication</strong>.</li>
<li><strong>AS-REP.</strong> DC01 has the same key. If it can read the time, the password was right. It sends a <strong>TGT</strong>, the Ticket Granting Ticket. It is encrypted with the key of the account <code>krbtgt</code>, which only domain controllers know.</li>
<li><strong>TGS-REQ.</strong> Lily wants to open a share. WS-12 shows the TGT and names the service.</li>
<li><strong>TGS-REP.</strong> DC01 sends a <strong>service ticket</strong>, encrypted with the key of FILES01.</li>
<li><strong>AP-REQ.</strong> WS-12 gives it to FILES01. The server can read it, so it must come from the KDC. Inside are Lily&#39;s name and all her groups.</li>
<li>FILES01 compares the groups with the permissions of the folder.</li>
</ol>
<p>Steps 1 and 2 happen once in the morning. Steps 3 to 5 happen for every new server, in the background. This is <strong>single sign-on</strong>.</p>
<p>The ticket says <strong>who you are</strong>, not what you may do. Everybody can get a ticket for every service.</p>
<h2 id="s-tickets">Tickets</h2>
<pre><code>klist          # all tickets of this session
klist tgt      # only the first one
klist purge    # delete them
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Field</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>Client</td>
<td>Whom the ticket belongs to</td>
</tr>
<tr>
<td>Server</td>
<td>For which service. <code>krbtgt/HARBOURLINE.LAB</code> is the TGT</td>
</tr>
<tr>
<td>KerbTicket Encryption Type</td>
<td>AES-256 is good. RC4 is old and weak</td>
</tr>
<tr>
<td>End Time</td>
<td>A TGT lives 10 hours. After that Windows fetches a new one</td>
</tr>
<tr>
<td>Renew Time</td>
<td>Renewing is possible for 7 days</td>
</tr>
</tbody></table></div>
<p>A ticket is like a key. Whoever steals it from the memory of a computer can use it until it ends.</p>
<h2 id="s-names-of-services">Names of services</h2>
<p>The name in step 3 is a <strong>service principal name</strong> (SPN): the kind of service, a slash, the server, and perhaps a port.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>SPN</th>
<th>Service</th>
</tr>
</thead>
<tbody><tr>
<td><code>cifs/files01</code></td>
<td>File shares</td>
</tr>
<tr>
<td><code>host/ws-12.harbourline.lab</code></td>
<td>The computer itself</td>
</tr>
<tr>
<td><code>MSSQLSvc/sql01.harbourline.lab:1433</code></td>
<td>A database</td>
</tr>
<tr>
<td><code>HTTP/intranet.harbourline.lab</code></td>
<td>A web server</td>
</tr>
</tbody></table></div>
<p>The SPN stands at the account under which the service runs. So the KDC knows whose key to use. For services of Windows itself, that is the computer account.</p>
<pre><code>setspn -L svc-sql          # the names of one account
setspn -Q MSSQLSvc/*       # who has such a name?
setspn -X                  # the same name twice? That breaks Kerberos
</code></pre>
<h2 id="s-the-old-way-ntlm">The old way: NTLM</h2>
<p><strong>NTLM</strong> is older and works without a KDC between the two:</p>
<ol>
<li>Lily says: I am Lily.</li>
<li>FILES01 sends a random number, the <strong>challenge</strong>.</li>
<li>WS-12 calculates an answer from the number and the <strong>hash</strong> of the password.</li>
<li>FILES01 cannot check it, so it asks the domain controller.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Kerberos</th>
<th>NTLM</th>
</tr>
</thead>
<tbody><tr>
<td>Checks also the server</td>
<td>Yes</td>
<td>No</td>
</tr>
<tr>
<td>Works without contact to a domain controller</td>
<td>No</td>
<td>Only with local accounts</td>
</tr>
<tr>
<td>What is enough for an attacker</td>
<td>Password, key or ticket</td>
<td>The <strong>hash</strong> is enough</td>
</tr>
<tr>
<td>Can an answer be passed on to another server?</td>
<td>Hardly</td>
<td>Yes (relay), without signing</td>
</tr>
</tbody></table></div>
<p>Windows uses NTLM when Kerberos is not possible:</p>
<ul>
<li>you use an <strong>IP address</strong> instead of a name,</li>
<li>the name has no SPN, for example an alias,</li>
<li>local accounts, or computers in a workgroup,</li>
<li>old programs.</li>
</ul>
<p>Microsoft has declared NTLM outdated and is reducing it step by step. In your domain: find out who still uses it (event 4776), repair the reason, then forbid it.</p>
<h2 id="s-what-the-log-says">What the log says</h2>
<p>All on the <strong>domain controller</strong>, in the log Security:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Event</th>
<th>Means</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td><strong>4768</strong></td>
<td>A TGT was requested: a sign-in</td>
<td>Account, Client Address, Result Code</td>
</tr>
<tr>
<td><strong>4769</strong></td>
<td>A service ticket was requested</td>
<td>Service Name, Encryption Type</td>
</tr>
<tr>
<td><strong>4771</strong></td>
<td>Pre-authentication failed</td>
<td>Failure Code, Client Address</td>
</tr>
<tr>
<td><strong>4776</strong></td>
<td>NTLM: a password was checked</td>
<td>Source Workstation, Error Code</td>
</tr>
<tr>
<td><strong>4740</strong></td>
<td>An account was locked</td>
<td>Caller Computer Name</td>
</tr>
</tbody></table></div>
<p>On the <strong>server or laptop</strong> itself: 4624 (signed in) and 4625 (failed), with the <strong>logon type</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Type</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td>2</td>
<td>At the keyboard</td>
</tr>
<tr>
<td>3</td>
<td>Over the network, for example a share</td>
</tr>
<tr>
<td>5</td>
<td>A service</td>
</tr>
<tr>
<td>7</td>
<td>Unlocking the screen</td>
</tr>
<tr>
<td>10</td>
<td>Remote Desktop</td>
</tr>
<tr>
<td>11</td>
<td>With a remembered password, without a domain controller</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Failure code</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>0x6</code></td>
<td>This user does not exist</td>
</tr>
<tr>
<td><code>0x12</code></td>
<td>Disabled, locked or expired</td>
</tr>
<tr>
<td><code>0x17</code></td>
<td>The password has expired</td>
</tr>
<tr>
<td><code>0x18</code></td>
<td>Wrong password</td>
</tr>
<tr>
<td><code>0x25</code></td>
<td>The clocks differ too much</td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Encryption type</th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td><code>0x11</code>, <code>0x12</code></td>
<td>AES-128, AES-256</td>
</tr>
<tr>
<td><code>0x17</code></td>
<td>RC4</td>
</tr>
</tbody></table></div>
<pre><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4771} -MaxEvents 5 | Format-List
</code></pre>
<h2 id="s-the-clock">The clock</h2>
<p>In step 1 the time is encrypted, so that an old message cannot be used again. If the clocks differ by <strong>more than 5 minutes</strong>, the domain controller refuses. The members of the domain take the time from the domain controllers, and those take it from the PDC emulator.</p>
<pre><code>w32tm /stripchart /computer:dc01     # how large is the difference?
w32tm /resync                        # set it right. Needs administrator rights
</code></pre>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview" target="_blank" rel="noopener noreferrer">Kerberos authentication overview</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4120" target="_blank" rel="noopener noreferrer">RFC 4120, Kerberos version 5</a></li>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4771" target="_blank" rel="noopener noreferrer">Event 4771: Kerberos pre-authentication failed</a></li>
<li><a href="https://techcommunity.microsoft.com/blog/windows-itpro-blog/the-evolution-of-windows-authentication/3926848" target="_blank" rel="noopener noreferrer">The evolution of Windows authentication, Microsoft</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"12-file-shares",title:"File shares and permissions",summary:"Two locks hang on every shared folder, and the stricter one wins. Find out why Jack cannot save his report, build a clean share for the lawyer, and close one that is open to everybody.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["active directory","smb","share permissions","ntfs","effective access"],objectives:["Read share and NTFS permissions","Work out the effective access over the network","Build a share with groups","Find shares that are too open"],standards:{nist:["SP 800-53 AC-3","SP 800-53 AC-6"],mitre_attack:["T1135","T1039"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"FILES01"},term:"psadmin",apps:["sharesapp","psadmin","aduc","ws12","guide"],open:["sharesapp"],notify:{title:"From Jack",body:"I can open the folder Reports, but I cannot save anything in it. The error says access denied. I am in Finance, so I should be allowed!"},ad:{users:{"diana.frost":{name:"Diana Frost",ou:"Harbourline/Staff/Operations",dept:"Legal",title:"Company Lawyer",office:"HQ"}},groups:{"DL-Finance-Read":{members:["jason.cole"]}},shares:[{name:"Reports",desc:"Monthly reports",share:[["Everyone","Read"]],ntfs:[["GG-Finance","M"],["Domain Users","RX"]],files:{"october.txt":`Report October 2026
All ships in time.
`}},{name:"Transfer",desc:"Exchange, please delete old files",share:[["Everyone","Full"]],ntfs:[["Everyone","F"]],files:{"passports-crew.pdf":"%PDF scan of 14 passports","new-laptop-passwords.txt":`This file was left here in 2024.
`}}],ws:{user:"jack.turner"}}},checks:[{id:"path",title:"You are on FILES01. Which local folder is behind the share `Finance`?",type:"answer_submitted",prompt:"Path",accept:["D:\\Shares\\Finance"],see:{t:"Look at a share",id:"s-look-at-a-share"},near:[{k:"ans",v:"\\\\files01\\finance",html:"That is how others see it from the network. What is it on the disk of this server?"}],hints:["Look at the column Folder Path in the window <strong>Shared Folders</strong>.","Or in PowerShell: <code>Get-SmbShare Finance</code>","It is <strong>D:\\Shares\\Finance</strong>."],learnHtml:"This desktop is FILES01, the file server. A share is only a name for a folder on its disk. People see the name, you see the folder.",answer:{v:"D:\\Shares\\Finance"},titleHtml:"You are on FILES01. Which local folder is behind the share <code>Finance</code>?"},{id:"sperm",title:"Which **share permission** does `Authenticated Users` have on `Finance`?",type:"answer_submitted",prompt:"Permission",accept:["change"],see:{t:"Look at a share",id:"s-look-at-a-share"},near:[{k:"ans",v:"full",html:"That belongs to the administrators. Look at the line of Authenticated Users."}],hints:["Double-click Finance, tab <strong>Share Permissions</strong>.","<code>Get-SmbShareAccess Finance</code>","It is <strong>Change</strong>."],learnHtml:"The first lock, at the door from the network. Here it is the same simple entry for everybody, and that is a good habit.",answer:{v:"change"},titleHtml:"Which <strong>share permission</strong> does <code>Authenticated Users</code> have on <code>Finance</code>?"},{id:"ntfs",title:"Which group may only **read** the folder, according to its NTFS permissions?",type:"answer_submitted",prompt:"Group",accept:["dl-finance-read","harbourline\\dl-finance-read"],see:{t:"Look at a share",id:"s-look-at-a-share"},near:[{k:"ans",v:"dl-finance-modify",html:"Its entry is (M), Modify. Which one has only (RX)?"},{k:"ans",v:"gg-finance",html:"This group is inside DL-Finance-Modify. It is not in the list itself."}],hints:["The tab <strong>Security</strong>, or the command <code>icacls</code>.","<code>icacls D:\\Shares\\Finance</code>. RX means read and execute.","It is <strong>DL-Finance-Read</strong>."],learnHtml:"The second lock hangs on the folder itself, and here the real decisions are made. Each entry is a group whose name says what it is for.",answer:{v:"dl-finance-read"},titleHtml:"Which group may only <strong>read</strong> the folder, according to its NTFS permissions?"},{id:"eff",title:"`jason.cole` is in this group. What can he do in `Finance` over the network: nothing, read, or change?",type:"answer_submitted",prompt:"One word",accept:["read","only read","can only read"],see:{t:"Two locks",id:"s-two-locks"},near:[{k:"ans",v:"change",html:"That is what the share allows. NTFS allows less, and the stricter one wins."},{k:"ans",v:"nothing",html:"He is in the group DL-Finance-Read. Try it on the tab Effective Access."}],hints:["Properties of Finance, tab <strong>Effective Access</strong>. Type <code>jason.cole</code>.","The last line is the result over the network.","He can only <strong>read</strong>."],learnHtml:"Share: Change, for everybody who has signed in. NTFS: read, through his group. Now take the smaller one.",answer:{v:"read"},titleHtml:"<code>jason.cole</code> is in this group. What can he do in <code>Finance</code> over the network: nothing, read, or change?"},{id:"which",title:"Now to Jack. Compare both permissions of the share `Reports`. Which of the two stops him: **share** or **NTFS**?",type:"answer_submitted",prompt:"Share or NTFS",accept:["share","share permission","share permissions","the share permission"],see:{t:"Two locks",id:"s-two-locks"},near:[{k:"ans",v:"ntfs",html:"There GG-Finance has (M), Modify. That is enough for Jack. Look at the other list."}],hints:["Compare <code>Get-SmbShareAccess Reports</code> with <code>icacls D:\\Shares\\Reports</code>.","One of them says Read for everybody.","It is the <strong>share</strong> permission: Everyone, Read."],learnHtml:"Jack is right: Finance has the permission Modify on this folder. But there are two lists, and he only knows one of them.",answer:{v:"share"},titleHtml:"Now to Jack. Compare both permissions of the share <code>Reports</code>. Which of the two stops him: <strong>share</strong> or <strong>NTFS</strong>?"},{id:"fix",title:"Repair it, so that Jack can change files in `Reports` over the network",type:"simulated_state",condition:"wscan(jack.turner, Reports, change)",see:{t:"Repair a share permission",id:"s-repair-a-share-permission"},near:[{k:"if",cond:"shareacc(Reports, Everyone, Full)",html:"That works, but Full Control for Everyone is more than anybody needs. Change is enough, and Authenticated Users is the better group."}],hints:["In the window: Properties of Reports, tab Share Permissions, <strong>Add Authenticated Users</strong>, then choose Change.","In PowerShell: <code>Grant-SmbShareAccess</code> with <code>-AccountName</code> and <code>-AccessRight</code>.","<code>Grant-SmbShareAccess Reports -AccountName &quot;Authenticated Users&quot; -AccessRight Change -Force</code>"],learnHtml:"Do not touch the NTFS list, it is correct. Open the first lock as wide as at the other shares: Change for everybody who has signed in. Whoever has only (RX) in the second list still cannot change anything.",answer:{cmds:['Grant-SmbShareAccess Reports -AccountName "Authenticated Users" -AccessRight Change -Force']},titleHtml:"Repair it, so that Jack can change files in <code>Reports</code> over the network"},{id:"write",title:"On WS-12, as Jack: write any text into `\\\\files01\\Reports\\november.txt`",type:"simulated_state",condition:"wexists(D:\\Shares\\Reports\\november.txt)",see:{t:"Connect it",id:"s-connect-it"},near:[{k:"if",cond:"!wscan(jack.turner, Reports, change)",html:"Access is still denied. Repair the share permission first."}],hints:["In the Remote Desktop window, Jack is signed in on WS-12.","The sign <code>&gt;</code> writes text into a file, also into one on a server.","<code>&quot;All ships in time&quot; &gt; \\\\files01\\Reports\\november.txt</code>"],learnHtml:"Always test as the person who has the problem, not as an administrator. For you everything works anyway.",answer:{cmds:['[ws12] "All ships in time" > \\\\files01\\Reports\\november.txt']},titleHtml:"On WS-12, as Jack: write any text into <code>\\\\files01\\Reports\\november.txt</code>"},{id:"group",title:"The lawyer needs a folder of her own. Create the **domain local** group `DL-Legal-Modify` in the OU `Groups`, with `diana.frost` as a member",type:"simulated_state",condition:"adgroup(DL-Legal-Modify, DomainLocal) && adin(DL-Legal-Modify, Groups) && addeep(DL-Legal-Modify, diana.frost)",see:{t:"Build one",id:"s-build-one"},near:[{k:"if",cond:"adgroup(DL-Legal-Modify, Global)",html:"It is global. Groups for a right on a resource are domain local. Delete it and make it again."},{k:"if",cond:"adgroup(DL-Legal-Modify) && !addeep(DL-Legal-Modify, diana.frost)",html:"The group is there, but Diana is not in it yet."}],hints:["The scope is <code>DomainLocal</code>, and the group belongs into the OU Groups.","<code>New-ADGroup DL-Legal-Modify -GroupScope DomainLocal -Path &quot;OU=Groups,OU=Harbourline,DC=harbourline,DC=lab&quot;</code>","Then <code>Add-ADGroupMember DL-Legal-Modify -Members diana.frost</code>"],learnHtml:"Start with the right, not with the folder. The name says everything: domain local, Legal, Modify.",answer:{cmds:['New-ADGroup DL-Legal-Modify -GroupScope DomainLocal -Path "OU=Groups,OU=Harbourline,DC=harbourline,DC=lab"',"Add-ADGroupMember DL-Legal-Modify -Members diana.frost"]},titleHtml:"The lawyer needs a folder of her own. Create the <strong>domain local</strong> group <code>DL-Legal-Modify</code> in the OU <code>Groups</code>, with <code>diana.frost</code> as a member"},{id:"legal",title:"Create the folder `D:\\Shares\\Legal`. Only administrators, SYSTEM and this group may enter it, and the group may change files",type:"simulated_state",condition:"can(D:\\Shares\\Legal, HARBOURLINE\\DL-Legal-Modify, M) && noace(D:\\Shares\\Legal, users) && noace(D:\\Shares\\Legal, everyone) && ace(D:\\Shares\\Legal, admins)",see:{t:"Build one",id:"s-build-one"},near:[{k:"if",cond:"wexists(D:\\Shares\\Legal) && ace(D:\\Shares\\Legal, users)",html:"Users can still read. Remove the inherited entries with <code>/inheritance:r</code>."},{k:"if",cond:"wexists(D:\\Shares\\Legal) && !noace(D:\\Shares\\Legal, users)",html:"Users can still look inside, by inheritance. Cut it with <code>/inheritance:r</code>."}],hints:["First the folder: <code>New-Item -ItemType Directory D:\\Shares\\Legal</code>","<code>icacls</code> can do the rest in one line: <code>/inheritance:r</code> and then <code>/grant</code>.","<code>icacls D:\\Shares\\Legal /inheritance:r /grant &quot;Administrators:(OI)(CI)F&quot; &quot;SYSTEM:(OI)(CI)F&quot; &quot;HARBOURLINE\\DL-Legal-Modify:(OI)(CI)M&quot;</code>"],learnHtml:"A new folder inherits the entries of the folder above, also <code>Users: Read</code>. For a lawyer this is not acceptable. So cut the inheritance and write the three entries that you want.",answer:{cmds:["New-Item -ItemType Directory D:\\Shares\\Legal",'icacls D:\\Shares\\Legal /inheritance:r /grant "Administrators:(OI)(CI)F" "SYSTEM:(OI)(CI)F" "HARBOURLINE\\DL-Legal-Modify:(OI)(CI)M"']},titleHtml:"Create the folder <code>D:\\Shares\\Legal</code>. Only administrators, SYSTEM and this group may enter it, and the group may change files"},{id:"share",title:"Share it as `Legal`. Diana can change files there, Tyler Reed cannot even look inside",type:"simulated_state",condition:"wscan(diana.frost, Legal, change) && wscan(tyler.reed, Legal, none)",see:{t:"Build one",id:"s-build-one"},near:[{k:"if",cond:"share(Legal) && wscan(diana.frost, Legal, read)",html:"Diana can only read. Without an option, a new share gives only Read to Everyone. Grant Change."},{k:"if",cond:"share(Legal) && !wscan(tyler.reed, Legal, none)",html:"Tyler can look inside. Check the NTFS permissions with <code>icacls D:\\Shares\\Legal</code>."}],hints:["<code>New-SmbShare</code> needs the name, the path and who may do what.","<code>New-SmbShare Legal -Path D:\\Shares\\Legal -ChangeAccess &quot;Authenticated Users&quot; -FullAccess Administrators</code>"],learnHtml:"The first lock is the same as everywhere: Change for everybody who has signed in. Tyler passes it, and then stands in front of the second one.",answer:{cmds:['New-SmbShare Legal -Path D:\\Shares\\Legal -ChangeAccess "Authenticated Users" -FullAccess Administrators']},titleHtml:"Share it as <code>Legal</code>. Diana can change files there, Tyler Reed cannot even look inside"},{id:"open",title:"One share lets **everybody** change everything, and private data lies in it. Which one?",type:"answer_submitted",prompt:"Share",accept:["transfer"],see:{t:"Shares that are too open",id:"s-shares-that-are-too-open"},near:[{k:"ans",v:"public",html:"There Everyone may only read, and that is wanted. Which one says Full?"},{k:"ans",v:"sysvol",html:"Everyone may only read it."}],hints:["Ask for the permissions of all shares and look for Everyone with Full.","<code>Get-SmbShare | ForEach-Object { Get-SmbShareAccess $_.Name } | Where-Object AccountName -eq Everyone</code>","It is <strong>Transfer</strong>."],learnHtml:"You see now what an attacker sees after ten minutes with any stolen account. The files in there have been forgotten, but anybody can read them, change them or delete them.",answer:{v:"transfer"},titleHtml:"One share lets <strong>everybody</strong> change everything, and private data lies in it. Which one?"},{id:"close",title:"Nobody answers for this share. Stop sharing it, but keep the files",type:"simulated_state",condition:"noshare(Transfer) && wexists(D:\\Shares\\Transfer\\passports-crew.pdf)",see:{t:"Shares that are too open",id:"s-shares-that-are-too-open"},near:[{k:"if",cond:"!wexists(D:\\Shares\\Transfer)",html:"The files are gone, too. Now nobody can find out whose data it was. Press Reset."}],hints:["In the window: right-click Transfer, <strong>Stop Sharing</strong>.","<code>Remove-SmbShare Transfer -Force</code>"],learnHtml:"Closing the share removes only the door. The files stay on the disk, so that you can look for their owners. The passports are personal data: tell the person who is responsible for privacy.",answer:{cmds:["Remove-SmbShare Transfer -Force"]},titleHtml:"Nobody answers for this share. Stop sharing it, but keep the files"}],flags:[],quiz:[{id:"q1",prompt:"Share permission: Read. NTFS permission: Modify. What can the user do over the network?",options:["Only read, the stricter of the two wins","Change files, because Modify is the larger one","It depends on the time of day","Nothing at all, because the two do not agree"],correct:0,explanation:"Both locks must open. Within one list the rights of several groups are added, but between the two lists the smaller result counts.",promptHtml:"Share permission: Read. NTFS permission: Modify. What can the user do over the network?",optionsHtml:["Only read, the stricter of the two wins","Change files, because Modify is the larger one","It depends on the time of day","Nothing at all, because the two do not agree"],explHtml:"Both locks must open. Within one list the rights of several groups are added, but between the two lists the smaller result counts."},{id:"q2",prompt:"The same user sits directly at the server. Which permission counts there?",options:["Both","Neither of them","Only the share permission","Only NTFS"],correct:3,explanation:"The share permission is a lock on the network door. Whoever works locally, or by Remote Desktop, does not pass it.",promptHtml:"The same user sits directly at the server. Which permission counts there?",optionsHtml:["Both","Neither of them","Only the share permission","Only NTFS"],explHtml:"The share permission is a lock on the network door. Whoever works locally, or by Remote Desktop, does not pass it."},{id:"q3",prompt:"What does an explicit **Deny** do?",options:["It is weaker than Allow","It counts only for administrators","It beats the Allow entries of all other groups on this level","It deletes the file after one warning, whoever opens it"],correct:2,explanation:"Use it rarely. If somebody should not have a right, do not give it.",promptHtml:"What does an explicit <strong>Deny</strong> do?",optionsHtml:["It is weaker than Allow","It counts only for administrators","It beats the Allow entries of all other groups on this level","It deletes the file after one warning, whoever opens it"],explHtml:"Use it rarely. If somebody should not have a right, do not give it."},{id:"q4",prompt:"A share is called `Payroll$`. What does the dollar sign do?",options:["It hides the share from the list, nothing more","It encrypts the files","It costs money for each access and for each single user","Only managers can open it"],correct:0,explanation:"Whoever knows or guesses the name can still try to open it. Hidden is not protected.",promptHtml:"A share is called <code>Payroll$</code>. What does the dollar sign do?",optionsHtml:["It hides the share from the list, nothing more","It encrypts the files","It costs money for each access and for each single user","Only managers can open it"],explHtml:"Whoever knows or guesses the name can still try to open it. Hidden is not protected."},{id:"q5",prompt:"Which entry in a permission is hardest to understand in three years?",options:["GG-Port: Modify","DL-Finance-Read: Read","SYSTEM: Full control","Ben Foster: Modify"],correct:3,explanation:"Was it for a project? Is he still in that job? A group with a clear name answers the question by itself.",promptHtml:"Which entry in a permission is hardest to understand in three years?",optionsHtml:["GG-Port: Modify","DL-Finance-Read: Read","SYSTEM: Full control","Ben Foster: Modify"],explHtml:"Was it for a project? Is he still in that job? A group with a clear name answers the question by itself."}],groups:[{title:"Two lists for one folder",checks:["path","sperm","ntfs","eff"]},{title:"Jack's report",checks:["which","fix","write"]},{title:"A folder for the lawyer",checks:["group","legal","share"]},{title:"The open door",checks:["open","close"]}],walk:`<ol>
<li><code>Get-SmbShare Finance</code>: D:\\Shares\\Finance</li>
<li><code>Get-SmbShareAccess Finance</code>: Change</li>
<li><code>icacls D:\\Shares\\Finance</code>: DL-Finance-Read</li>
<li>Properties of Finance, Effective Access, jason.cole: read</li>
<li>Reports: share Read, NTFS Modify: share</li>
<li><code>Grant-SmbShareAccess Reports -AccountName &quot;Authenticated Users&quot; -AccessRight Change</code></li>
<li>WS-12: <code>&quot;All ships in time&quot; &gt; \\\\files01\\Reports\\november.txt</code></li>
<li><code>New-ADGroup DL-Legal-Modify -GroupScope DomainLocal ...</code>, <code>Add-ADGroupMember ...</code></li>
<li><code>New-Item</code>, then <code>icacls ... /inheritance:r /grant ...</code></li>
<li><code>New-SmbShare Legal -Path D:\\Shares\\Legal -ChangeAccess &quot;Authenticated Users&quot;</code></li>
<li><code>Get-SmbShareAccess Transfer</code>: Everyone, Full</li>
<li><code>Remove-SmbShare Transfer</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The two locks on a shared folder</li>
<li>How to work out what somebody can really do</li>
<li>How to build a clean share with groups</li>
<li>How to find shares that are too open</li>
</ul>
<h2 id="s-two-locks">Two locks</h2>
<p>A folder that others can reach over the network has two lists of permissions:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Share permission</th>
<th>NTFS permission</th>
</tr>
</thead>
<tbody><tr>
<td>Belongs to</td>
<td>The share, the door from the network</td>
<td>The folder and every file in it</td>
</tr>
<tr>
<td>Counts</td>
<td>Only over the network</td>
<td>Always</td>
</tr>
<tr>
<td>Levels</td>
<td>Read, Change, Full Control</td>
<td>About 14 single rights, grouped as Read, Modify, Full control ...</td>
</tr>
<tr>
<td>Can differ for each file</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Shown by</td>
<td><code>Get-SmbShareAccess</code></td>
<td><code>icacls</code>, <code>Get-Acl</code></td>
</tr>
</tbody></table></div>
<p><strong>Over the network both must allow it. The stricter one wins.</strong></p>
<p>Work it out in three steps:</p>
<ol>
<li>Share permission: collect the entries of all groups of the user. The largest one counts.</li>
<li>NTFS: the same.</li>
<li>Take the <strong>smaller</strong> of the two results.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Share</th>
<th>NTFS</th>
<th>Over the network</th>
</tr>
</thead>
<tbody><tr>
<td>Read</td>
<td>Modify</td>
<td><strong>Read</strong></td>
</tr>
<tr>
<td>Change</td>
<td>Read</td>
<td><strong>Read</strong></td>
</tr>
<tr>
<td>Full Control</td>
<td>Modify</td>
<td>Modify</td>
</tr>
<tr>
<td>Change</td>
<td>no entry</td>
<td><strong>Nothing</strong></td>
</tr>
</tbody></table></div>
<p>An explicit <strong>Deny</strong> in one of the lists beats the Allow entries.</p>
<h2 id="s-keep-one-lock-simple">Keep one lock simple</h2>
<p>Two complicated lists are a nightmare. So nearly everybody does this:</p>
<ul>
<li>Share permission: <code>Authenticated Users: Change</code>, and <code>Administrators: Full</code>. Always the same.</li>
<li>All real decisions are made with <strong>NTFS</strong>, with domain local groups (AGDLP).</li>
</ul>
<p>Avoid <code>Everyone</code>. And avoid Full Control for users: with it they can change the permissions themselves.</p>
<h2 id="s-look-at-a-share">Look at a share</h2>
<pre><code>Get-SmbShare
Get-SmbShareAccess Finance
icacls D:\\Shares\\Finance
</code></pre>
<p>How to read a line of <code>icacls</code>:</p>
<pre><code>HARBOURLINE\\DL-Finance-Read:(OI)(CI)(RX)
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>(OI)</code></td>
<td>Files inside inherit this entry</td>
</tr>
<tr>
<td><code>(CI)</code></td>
<td>Folders inside inherit this entry</td>
</tr>
<tr>
<td><code>(I)</code></td>
<td>This entry itself is inherited from above</td>
</tr>
<tr>
<td><code>(RX)</code></td>
<td>Read and execute. <code>(M)</code> is Modify, <code>(F)</code> is Full control</td>
</tr>
</tbody></table></div>
<p>In the window <strong>Shared Folders</strong> (<code>fsmgmt.msc</code>), open the <strong>Properties</strong> of a share. You find both lists on the tabs <strong>Share Permissions</strong> and <strong>Security</strong>, and the tab <strong>Effective Access</strong> works out the result for one person. On a real server, Effective Access is behind the button Advanced on the tab Security, and it looks only at NTFS unless you ask it to include the share.</p>
<h2 id="s-repair-a-share-permission">Repair a share permission</h2>
<pre><code>Grant-SmbShareAccess Reports -AccountName &quot;Authenticated Users&quot; -AccessRight Change
Revoke-SmbShareAccess Reports -AccountName Everyone
</code></pre>
<h2 id="s-build-one">Build one</h2>
<p>A clean share for one department, from the group to the test:</p>
<pre><code>New-ADGroup DL-Legal-Modify -GroupScope DomainLocal -Path &quot;OU=Groups,OU=Harbourline,DC=harbourline,DC=lab&quot;
Add-ADGroupMember DL-Legal-Modify -Members diana.frost

New-Item -ItemType Directory D:\\Shares\\Legal
icacls D:\\Shares\\Legal /inheritance:r /grant &quot;Administrators:(OI)(CI)F&quot; &quot;SYSTEM:(OI)(CI)F&quot; &quot;HARBOURLINE\\DL-Legal-Modify:(OI)(CI)M&quot;

New-SmbShare Legal -Path D:\\Shares\\Legal -ChangeAccess &quot;Authenticated Users&quot; -FullAccess Administrators
</code></pre>
<p><code>/inheritance:r</code> removes the inherited entries. Without it, the folder keeps <code>Users: Read</code> from the folder above, and everybody can look inside. For a complete AGDLP you would put a global group GG-Legal between Diana and the right. For one person it is fine to add it later.</p>
<p><strong>Modify</strong> is enough for work. It does not allow changing the permissions.</p>
<h2 id="s-connect-it">Connect it</h2>
<pre><code>dir \\\\files01\\Reports
net use R: \\\\files01\\Reports
</code></pre>
<p>Good to know: users see only an error if they may not open a folder. With <strong>access-based enumeration</strong> they do not even see folders that they cannot open.</p>
<h2 id="s-shares-that-are-too-open">Shares that are too open</h2>
<p>The first thing that a tester, or an attacker, does with any account of the domain: list all shares and try to open them. Often there is an old exchange folder with passport scans, salaries and password lists.</p>
<pre><code>net view \\\\files01
Get-SmbShare | ForEach-Object { Get-SmbShareAccess $_.Name } | Where-Object AccountName -eq Everyone
</code></pre>
<p>Look for <code>Everyone</code>, <code>Authenticated Users</code>, <code>Domain Users</code> and <code>Users</code> with more than Read in the NTFS list. A name that ends with <code>$</code> is only hidden from the list, not protected. <code>C$</code> and <code>ADMIN$</code> exist on every Windows computer, for administrators.</p>
<p>Give every share an owner. A share that nobody answers for gets closed. If somebody calls, you have found the owner.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls" target="_blank" rel="noopener noreferrer">icacls</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/smbshare/new-smbshare" target="_blank" rel="noopener noreferrer">New-SmbShare</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control" target="_blank" rel="noopener noreferrer">Access control overview</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"13-service-accounts",title:"Service accounts and gMSA",summary:"Programs need accounts, too, and theirs are the ones that nobody looks at. Find a backup account with too much power, and replace it with one whose password changes by itself.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["active directory","service accounts","gmsa","spn","least privilege"],objectives:["Find out which account a service uses","Judge the risks of service accounts","Create and install a group managed service account","Move a service to it"],standards:{nist:["SP 800-53 IA-5","SP 800-53 AC-6"],mitre_attack:["T1078.002","T1558.003"],cwe:["CWE-250"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"FILES01"},term:"psadmin",apps:["psadmin","services","aduc","guide"],open:["aduc"],notify:{title:"From the auditor",body:"The account svc-backup is a member of Domain Admins, and its password is older than five months. Please explain, or better: change it."},services:[{name:"HarbourBackup",disp:"Harbour Backup Agent",status:"Running",start:"Automatic",path:"C:\\Program Files\\HarbourBackup\\agent.exe",acct:"HARBOURLINE\\svc-backup",desc:"Copies the shares every night"},{name:"ShipSyncSrv",disp:"ShipSync Server",status:"Running",start:"Automatic",path:"C:\\Program Files\\Harbourline\\ShipSync\\server.exe",acct:"HARBOURLINE\\jason.cole",desc:"Exchanges manifests with the ships"}],files:[{path:"/C/Program Files/HarbourBackup/agent.exe",exe:11,pub:"Harbourline IT"},{path:"/C/Program Files/Harbourline/ShipSync/server.exe",exe:12,pub:"Harbourline IT"}],ad:{groups:{"Domain Admins":{members:["svc-backup"]}}}},checks:[{id:"who",title:"Under which account does the service `HarbourBackup` run on FILES01?",type:"answer_submitted",prompt:"Account",accept:["svc-backup","harbourline\\svc-backup"],see:{t:"Who does the work at night?",id:"s-who-does-the-work-at-night"},near:[{k:"cmd",re:"^get-service",fl:"i",html:"<code>Get-Service</code> does not show the account. Use <code>Get-CimInstance Win32_Service</code>."}],hints:["In the window Services, look at the column <strong>Log On As</strong>.","<code>Get-CimInstance Win32_Service | Select-Object Name, StartName</code>","It is <strong>svc-backup</strong>."],learnHtml:"This desktop is FILES01. Its services run also when nobody is signed in, each one under some account. The auditor has already told you a name. Check it.",answer:{v:"svc-backup"},titleHtml:"Under which account does the service <code>HarbourBackup</code> run on FILES01?"},{id:"person",title:"One service runs under the account of a **person**. Whose?",type:"answer_submitted",prompt:"Logon name",accept:["jason.cole","harbourline\\jason.cole","jason cole"],see:{t:"Who does the work at night?",id:"s-who-does-the-work-at-night"},near:[{k:"ans",v:"svc-backup",html:"That is an account for a service. Look for the name of a human being."}],hints:["Look for a name of the form first.last in the same list.","The service is ShipSyncSrv.","It is <strong>jason.cole</strong>."],learnHtml:"Somebody installed this program in a hurry and typed his own name and password. If he changes his password, the ships get no manifests.",answer:{v:"jason.cole"},titleHtml:"One service runs under the account of a <strong>person</strong>. Whose?"},{id:"local",title:"And which built-in account does the `Spooler` use?",type:"answer_submitted",prompt:"Account",accept:["localsystem","local system","system"],see:{t:"Who does the work at night?",id:"s-who-does-the-work-at-night"},near:[],hints:["The same list, line Spooler.","It is <strong>LocalSystem</strong>."],learnHtml:"The most powerful account on a computer. It needs no password. Every weakness in a service that runs as this account gives the whole computer away.",answer:{v:"localsystem"},titleHtml:"And which built-in account does the <code>Spooler</code> use?"},{id:"drop",title:"A backup does not need the whole domain. Take `svc-backup` out of `Domain Admins`",type:"simulated_state",condition:"noadmember(Domain Admins, svc-backup)",see:{t:"Least power",id:"s-least-power"},near:[{k:"if",cond:"adoff(svc-backup) && admember(Domain Admins, svc-backup)",html:"If you disable it now, tonight&#39;s backup fails. First take away the power, and disable it at the end."}],hints:["The command is <code>Remove-ADGroupMember</code>.","<code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members svc-backup</code>, and confirm with Y."],learnHtml:"The backup reads files on one server. As a Domain Admin it could also delete the domain. Whoever finds this password, perhaps in an old script, owns the company.",answer:{cmds:['Remove-ADGroupMember "Domain Admins" -Members svc-backup']},titleHtml:"A backup does not need the whole domain. Take <code>svc-backup</code> out of <code>Domain Admins</code>"},{id:"spns",title:"Besides `krbtgt`: how many **user accounts** have a service principal name?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Why they are a problem",id:"s-why-they-are-a-problem"},near:[{k:"ans",v:"3",html:"krbtgt is in this list in every domain. Do not count it."}],hints:["Filter for the attribute <code>ServicePrincipalName</code>, with a star for: any value.","<code>Get-ADUser -Filter &#39;ServicePrincipalName -like &quot;*&quot;&#39;</code>","krbtgt, svc-shipsync and svc-sql. Without krbtgt: <strong>2</strong>."],learnHtml:"Everybody in the domain can ask for a ticket for these accounts and try to guess the password at home. So this list should be short, and each password on it should be very long.",answer:{v:"2"},titleHtml:"Besides <code>krbtgt</code>: how many <strong>user accounts</strong> have a service principal name?"},{id:"old",title:"Which of these two has the **older** password?",type:"answer_submitted",prompt:"Account",accept:["svc-sql"],see:{t:"Why they are a problem",id:"s-why-they-are-a-problem"},near:[{k:"ans",v:"svc-backup",html:"Its password is old, too, but it has no service principal name."}],hints:["Ask for the property PasswordLastSet of the two.","<code>Get-ADUser -Filter &#39;ServicePrincipalName -like &quot;*&quot;&#39; -Properties PasswordLastSet | Select-Object SamAccountName, PasswordLastSet</code>","It is <strong>svc-sql</strong>."],learnHtml:"An old password has had a lot of time to leak. And in old times, people chose shorter ones.",answer:{v:"svc-sql"},titleHtml:"Which of these two has the <strong>older</strong> password?"},{id:"kds",title:"Prepare the domain for managed accounts: create the KDS root key, so that it counts at once",type:"simulated_state",condition:"adkds()",see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"cmd",re:"effectiveimmediately",fl:"i",html:"The name promises more than it does: this key counts in 10 hours. For the lab, use <code>-EffectiveTime ((Get-Date).AddHours(-10))</code>."}],hints:["The command is <code>Add-KdsRootKey</code>.","With <code>-EffectiveTime</code> you can set a start in the past: <code>(Get-Date).AddHours(-10)</code>","<code>Add-KdsRootKey -EffectiveTime ((Get-Date).AddHours(-10))</code>"],learnHtml:"From this key, every domain controller calculates the same passwords. You need it once in the life of a forest. Normally it counts after 10 hours. In this lab you do not want to wait so long.",answer:{cmds:["Add-KdsRootKey -EffectiveTime ((Get-Date).AddHours(-10))"]},titleHtml:"Prepare the domain for managed accounts: create the KDS root key, so that it counts at once"},{id:"gmsa",title:"Create the managed account `gmsa-backup`. Only the computer `FILES01` may use it",type:"simulated_state",condition:"gmsa(gmsa-backup, FILES01$)",see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"if",cond:"gmsa(gmsa-backup) && !gmsa(gmsa-backup, FILES01$)",html:"The account exists, but FILES01 may not use it. <code>Set-ADServiceAccount gmsa-backup -PrincipalsAllowedToRetrieveManagedPassword FILES01$</code>"},{k:"if",cond:"tried(/new-adserviceaccount/i) && !adkds()",html:"Key does not exist: the domain has no root key that counts already. Do the step before."}],hints:["<code>New-ADServiceAccount</code> needs a name, a <code>-DNSHostName</code>, and the list of computers.","A computer account ends with a dollar sign: <code>FILES01$</code>.","<code>New-ADServiceAccount gmsa-backup -DNSHostName gmsa-backup.harbourline.lab -PrincipalsAllowedToRetrieveManagedPassword FILES01$</code>"],learnHtml:"You name the computer that may fetch the password, not a person. Nobody will ever type it.",answer:{cmds:["New-ADServiceAccount gmsa-backup -DNSHostName gmsa-backup.harbourline.lab -PrincipalsAllowedToRetrieveManagedPassword FILES01$"]},titleHtml:"Create the managed account <code>gmsa-backup</code>. Only the computer <code>FILES01</code> may use it"},{id:"test",title:"Ask FILES01 whether it may use the account. What does `Test-ADServiceAccount` answer?",type:"answer_submitted",prompt:"True or False",accept:["true"],see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"ans",v:"false",html:"Then FILES01 is not in the list, or the account does not exist yet."}],hints:["<code>Test-ADServiceAccount gmsa-backup</code>","If it says False with a warning, look at the list of allowed computers.","It answers <strong>True</strong>."],learnHtml:"A test before you touch the service. It asks whether this very computer can get the password.",answer:{v:"true"},titleHtml:"Ask FILES01 whether it may use the account. What does <code>Test-ADServiceAccount</code> answer?"},{id:"install",title:"Install the account on FILES01",type:"simulated_state",condition:"msain(gmsa-backup)",see:{t:"Step by step",id:"s-step-by-step"},near:[],hints:["The same name, another verb.","<code>Install-ADServiceAccount gmsa-backup</code>"],learnHtml:"This step prepares the computer. It checks everything once more and remembers the account.",answer:{cmds:["Install-ADServiceAccount gmsa-backup"]},titleHtml:"Install the account on FILES01"},{id:"move",title:"Let `HarbourBackup` use `HARBOURLINE\\gmsa-backup$`, and restart the service",type:"simulated_state",condition:"svcruns(HarbourBackup, HARBOURLINE\\gmsa-backup$)",see:{t:"Step by step",id:"s-step-by-step"},near:[{k:"cmd",re:"^sc config",fl:"i",html:"In PowerShell, <code>sc</code> means Set-Content and writes a file. Use <code>sc.exe</code>."},{k:"cmd",re:'"HARBOURLINE\\\\gmsa-backup\\$"',fl:"i",html:"In double quotes, PowerShell may look for a variable behind the dollar sign. Take single quotes."},{k:"if",cond:"svcacct(HarbourBackup, HARBOURLINE\\gmsa-backup$) && !svcruns(HarbourBackup, HARBOURLINE\\gmsa-backup$)",html:"The account is set. Restart the service, so that it is used."}],hints:["In PowerShell the program is called <code>sc.exe</code>. After <code>obj=</code> comes a space, and the name stands in single quotes.","<code>sc.exe config HarbourBackup obj= &#39;HARBOURLINE\\gmsa-backup$&#39; password= &#39;&#39;</code>","Then <code>Restart-Service HarbourBackup</code>"],learnHtml:"Now the service gets its new identity. It keeps working under the old one until it starts again. So the restart is a part of the change, and it shows at once whether everything is right.",answer:{cmds:["sc.exe config HarbourBackup obj= 'HARBOURLINE\\gmsa-backup$' password= ''","Restart-Service HarbourBackup"]},titleHtml:"Let <code>HarbourBackup</code> use <code>HARBOURLINE\\gmsa-backup$</code>, and restart the service"},{id:"off",title:"The old account is not needed any more. Disable `svc-backup`",type:"simulated_state",condition:"adoff(svc-backup)",see:{t:"Least power",id:"s-least-power"},near:[{k:"if",cond:"noaduser(svc-backup)",html:"Deleted. If something else used this account, you cannot go back now. Disabling is the careful way."}],hints:["You know this command from the lab about users.","<code>Disable-ADAccount svc-backup</code>"],learnHtml:"In real life, wait for one good night of backups first. Then switch the old account off, and delete it after some months.",answer:{cmds:["Disable-ADAccount svc-backup"]},titleHtml:"The old account is not needed any more. Disable <code>svc-backup</code>"}],flags:[],quiz:[{id:"q1",prompt:"What is special about a group managed service account?",options:["It has no password at all","The domain chooses a very long password and changes it by itself","Its password is the same as that of the administrator, so there is one less","It works only on domain controllers"],correct:1,explanation:"240 bytes of random data, new every 30 days. Nobody has to know it, so nobody can lose it.",promptHtml:"What is special about a group managed service account?",optionsHtml:["It has no password at all","The domain chooses a very long password and changes it by itself","Its password is the same as that of the administrator, so there is one less","It works only on domain controllers"],explHtml:"240 bytes of random data, new every 30 days. Nobody has to know it, so nobody can lose it."},{id:"q2",prompt:"Why do attackers love accounts with an SPN and a password made by a person?",options:["They never appear in the log","They can sign in without any password at night","They are always administrators on every server of the company, by default","Any user can get a ticket for them and guess the password offline"],correct:3,explanation:"The ticket is encrypted with a key from the password. Guessing happens at home, without a single failed sign-in. A long random password makes it hopeless.",promptHtml:"Why do attackers love accounts with an SPN and a password made by a person?",optionsHtml:["They never appear in the log","They can sign in without any password at night","They are always administrators on every server of the company, by default","Any user can get a ticket for them and guess the password offline"],explHtml:"The ticket is encrypted with a key from the password. Guessing happens at home, without a single failed sign-in. A long random password makes it hopeless."},{id:"q3",prompt:"The manual of a program says: the service needs Domain Admin. What do you do?",options:["Install the program directly on the domain controller","Follow the manual","Ask for the exact rights that are needed, and give only those","Use the account of the manager instead"],correct:2,explanation:"It is nearly never true. Often a local group on one server is enough.",promptHtml:"The manual of a program says: the service needs Domain Admin. What do you do?",optionsHtml:["Install the program directly on the domain controller","Follow the manual","Ask for the exact rights that are needed, and give only those","Use the account of the manager instead"],explHtml:"It is nearly never true. Often a local group on one server is enough."},{id:"q4",prompt:"What happens when Jason leaves and his account is disabled?",options:["All services on the server stop for ever, until he signs in once more","ShipSync looks for a new account by itself","ShipSync does not start any more, because it runs under his name","Nothing happens to services"],correct:2,explanation:"It works until the next restart, and then fails at the worst moment. Services get accounts of their own.",promptHtml:"What happens when Jason leaves and his account is disabled?",optionsHtml:["All services on the server stop for ever, until he signs in once more","ShipSync looks for a new account by itself","ShipSync does not start any more, because it runs under his name","Nothing happens to services"],explHtml:"It works until the next restart, and then fails at the worst moment. Services get accounts of their own."},{id:"q5",prompt:"Which right should an ordinary service account **not** have?",options:["Read the files that it copies","Log on as a service","A long password","Sign in at a screen or by Remote Desktop"],correct:3,explanation:"Forbid it with a policy: Deny log on locally, and Deny log on through Remote Desktop Services. Then a stolen password is worth much less.",promptHtml:"Which right should an ordinary service account <strong>not</strong> have?",optionsHtml:["Read the files that it copies","Log on as a service","A long password","Sign in at a screen or by Remote Desktop"],explHtml:"Forbid it with a policy: Deny log on locally, and Deny log on through Remote Desktop Services. Then a stolen password is worth much less."}],groups:[{title:"Who works here at night?",checks:["who","person","local"]},{title:"Too much power",checks:["drop","spns","old"]},{title:"An account without a password",checks:["kds","gmsa","test","install"]},{title:"Move the backup",checks:["move","off"]}],walk:`<ol>
<li><code>Get-CimInstance Win32_Service | Select-Object Name, StartName</code>: svc-backup</li>
<li>ShipSyncSrv: jason.cole</li>
<li>Spooler: LocalSystem</li>
<li><code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members svc-backup</code></li>
<li><code>Get-ADUser -Filter &#39;ServicePrincipalName -like &quot;*&quot;&#39;</code>: 2 without krbtgt</li>
<li>PasswordLastSet: svc-sql</li>
<li><code>Add-KdsRootKey -EffectiveTime ((Get-Date).AddHours(-10))</code></li>
<li><code>New-ADServiceAccount gmsa-backup -DNSHostName gmsa-backup.harbourline.lab -PrincipalsAllowedToRetrieveManagedPassword FILES01$</code></li>
<li><code>Test-ADServiceAccount gmsa-backup</code>: True</li>
<li><code>Install-ADServiceAccount gmsa-backup</code></li>
<li><code>sc.exe config HarbourBackup obj= &#39;HARBOURLINE\\gmsa-backup$&#39; password= &#39;&#39;</code>, <code>Restart-Service HarbourBackup</code></li>
<li><code>Disable-ADAccount svc-backup</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Which accounts a Windows service can use</li>
<li>Why service accounts are a favourite target</li>
<li>What a group managed service account is</li>
<li>How to move a service to one</li>
</ul>
<h2 id="s-who-does-the-work-at-night">Who does the work at night?</h2>
<p>Nobody is signed in at three in the morning, but the backup runs. Every <strong>service</strong> runs under an account, and this account decides what the service may do.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Account</th>
<th>Is</th>
<th>On the network it is</th>
</tr>
</thead>
<tbody><tr>
<td><code>LocalSystem</code></td>
<td>Everything on this computer</td>
<td>The computer account, <code>FILES01$</code></td>
</tr>
<tr>
<td><code>NT AUTHORITY\\NetworkService</code></td>
<td>A small local account</td>
<td>The computer account</td>
</tr>
<tr>
<td><code>NT AUTHORITY\\LocalService</code></td>
<td>A small local account</td>
<td>Nobody</td>
</tr>
<tr>
<td>A <strong>service account</strong> of the domain</td>
<td>What you allow</td>
<td>Itself</td>
</tr>
<tr>
<td>A <strong>gMSA</strong></td>
<td>What you allow, with a managed password</td>
<td>Itself</td>
</tr>
</tbody></table></div>
<pre><code>Get-CimInstance Win32_Service | Select-Object Name, StartName, State
</code></pre>
<p>In the window Services it is the column <strong>Log On As</strong>.</p>
<p>A service should never run under the account of a person. She changes her password, and the service stops. She leaves, and nobody dares to disable her account.</p>
<h2 id="s-why-they-are-a-problem">Why they are a problem</h2>
<p>Ordinary service accounts are made by hand, and they age badly:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Habit</th>
<th>Danger</th>
</tr>
</thead>
<tbody><tr>
<td>The password never expires</td>
<td>A password from 2019 is still valid</td>
</tr>
<tr>
<td>Several people know it</td>
<td>Also those who left</td>
</tr>
<tr>
<td>It is written in scripts</td>
<td>Everybody who reads the script has it</td>
</tr>
<tr>
<td>Domain Admins, because it was easier</td>
<td>One stolen password is the whole company</td>
</tr>
<tr>
<td>It has an SPN</td>
<td>Its password can be guessed offline</td>
</tr>
</tbody></table></div>
<p>The last line needs an explanation. Any user of the domain may ask for a <strong>service ticket</strong> for any SPN. The ticket is encrypted with a key that is made from the password of the service account. An attacker takes the ticket home and tries millions of passwords, without one failed sign-in on your side. This is called <strong>Kerberoasting</strong>. A password that a human has invented often falls. A random one with 25 or more characters does not.</p>
<p>So look for user accounts with an SPN, and for old passwords:</p>
<pre><code>Get-ADUser -Filter &#39;ServicePrincipalName -like &quot;*&quot;&#39; -Properties ServicePrincipalName, PasswordLastSet |
  Select-Object SamAccountName, PasswordLastSet
</code></pre>
<p><code>krbtgt</code> always appears in this list. That is normal.</p>
<h2 id="s-least-power">Least power</h2>
<p>Write down for each service account: which server, which program, which rights, who is responsible. Then:</p>
<ul>
<li>No membership in Domain Admins. A backup needs to read files on one server, for example through the local group <strong>Backup Operators</strong> there.</li>
<li><strong>Deny log on locally</strong> and <strong>Deny log on through Remote Desktop Services</strong>, by policy.</li>
<li>A long random password, or better none that anybody knows.</li>
</ul>
<h2 id="s-group-managed-service-accounts">Group managed service accounts</h2>
<p>A <strong>group managed service account</strong> (gMSA) solves the problem of the password:</p>
<ul>
<li>The domain controllers calculate it: 240 random bytes.</li>
<li>It changes every 30 days.</li>
<li>Only the computers that you name can fetch it.</li>
<li>Nobody types it, nobody knows it, and nobody can sign in at a screen with it.</li>
</ul>
<p>The name ends with a dollar sign: <code>HARBOURLINE\\gmsa-backup$</code>. The service must support it. Windows services, scheduled tasks, IIS and SQL Server do.</p>
<h2 id="s-step-by-step">Step by step</h2>
<p><strong>1. Once per forest: the root key.</strong> The domain controllers calculate all passwords from it. Run the command on a domain controller, because the key service works there. In this lab, FILES01 passes it on.</p>
<pre><code>Add-KdsRootKey -EffectiveImmediately
</code></pre>
<p>In spite of its name, this key counts only after 10 hours, so that all domain controllers have received it. In a test lab people set the start into the past:</p>
<pre><code>Add-KdsRootKey -EffectiveTime ((Get-Date).AddHours(-10))
</code></pre>
<p><strong>2. Create the account</strong> and say who may fetch the password. A computer account ends with a dollar sign. For several servers, use a group.</p>
<pre><code>New-ADServiceAccount gmsa-backup -DNSHostName gmsa-backup.harbourline.lab \`
  -PrincipalsAllowedToRetrieveManagedPassword FILES01$
</code></pre>
<p><strong>3. On the server: install and test.</strong></p>
<pre><code>Install-ADServiceAccount gmsa-backup
Test-ADServiceAccount gmsa-backup      # True
</code></pre>
<p><strong>4. Give the account its rights</strong> on the folders, as with any other account.</p>
<p><strong>5. Change the service.</strong> In the window Services: Properties, tab Log On, the account with its dollar sign, and both password fields empty. Or:</p>
<pre><code>sc.exe config HarbourBackup obj= &#39;HARBOURLINE\\gmsa-backup$&#39; password= &#39;&#39;
Restart-Service HarbourBackup
</code></pre>
<p>Three traps in the first line: in PowerShell you must write <code>sc.exe</code>, because <code>sc</code> is a short name for Set-Content. After <code>obj=</code> there must be a space. And the name needs <strong>single</strong> quotes, because <code>$</code> begins a variable.</p>
<p><strong>6. Wait</strong> a night, check that the backup has worked, then disable the old account.</p>
<p>Windows Server 2025 brings one more kind, the <strong>delegated managed service account</strong> (dMSA), which can take over the place of an old service account. A weakness in it was published in 2025, so read the current advice of Microsoft before you use it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview" target="_blank" rel="noopener noreferrer">Group managed service accounts overview</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/create-the-key-distribution-services-kds-root-key" target="_blank" rel="noopener noreferrer">Create the KDS root key</a></li>
<li><a href="https://attack.mitre.org/techniques/T1558/003/" target="_blank" rel="noopener noreferrer">ATT&amp;CK T1558.003, Kerberoasting</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"14-powershell-for-ad",title:"Reports and bulk changes with PowerShell",summary:"The console is good for one person. For fifty you need PowerShell. Ask precise questions, write reports, change many accounts safely, and bring back somebody who was deleted by mistake.",track:"core",difficulty:"intermediate",estimated_minutes:50,tags:["active directory","powershell","ldap filter","csv","recycle bin"],objectives:["Write filters for the directory","Export reports","Change many objects safely","Restore a deleted object"],standards:{nist:["SP 800-53 AC-2","SP 800-53 CP-10"],mitre_attack:["T1087.002"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["psadmin","aduc","files","editor","guide"],open:["aduc"],notify:{title:"From Mary",body:"Nancy Doyle cannot sign in. It is as if she did not exist any more! And the management wants a list of all staff by eleven."},policy:{exec:{LocalMachine:"RemoteSigned"}},files:[{path:"/C/Scripts",dir:!0}],ad:{bin:!0,deleted:["nancy.doyle"],users:{"megan.fisher":{phone:null}},computers:{"NP-05":{os:"Windows 10 Pro",osv:"10.0 (19045)",ip:"10.20.8.105",desc:"Northport, old scanner"}},groups:{"GG-Northport":{desc:"Everybody in the Northport office"}}}},checks:[{id:"on",title:"How many user accounts are enabled in the whole domain?",type:"answer_submitted",prompt:"Number",accept:["24"],see:{t:"Filter",id:"s-filter"},near:[{k:"cmd",re:"enabled -eq true",fl:"i",html:"It needs the dollar sign: <code>$true</code>."},{k:"ans",v:"27",html:"That is all accounts. Guest, krbtgt and Helen Shaw are disabled."}],hints:["<code>Get-ADUser</code> with a filter for Enabled.","Put it into brackets and add <code>.Count</code>.","<code>(Get-ADUser -Filter &#39;Enabled -eq $true&#39;).Count</code> gives <strong>24</strong>."],learnHtml:"Start with a simple count. The filter runs on the server, and <code>$true</code> is a value of PowerShell.",answer:{v:"24"},titleHtml:"How many user accounts are enabled in the whole domain?"},{id:"dept",title:"Which department has the most people?",type:"answer_submitted",prompt:"Department",accept:["port"],see:{t:"From answer to report",id:"s-from-answer-to-report"},near:[{k:"if",cond:"typed(/group-object department/i) && !typed(/-properties/i)",html:"One pile without a name? Department was not loaded. Add <code>-Properties Department</code>."}],hints:["<code>Get-ADUser -Filter &#39;Department -like &quot;*&quot;&#39; -Properties Department</code>","Send it to <code>Group-Object Department</code>.","<strong>Port</strong> has six people."],learnHtml:"Group-Object makes piles of equal values and counts them. But Department is not one of the ten standard attributes, so you must ask for it.",answer:{v:"port"},titleHtml:"Which department has the most people?"},{id:"old",title:"One computer still runs Windows 10. What is its name?",type:"answer_submitted",prompt:"Name",accept:["np-05"],see:{t:"Filter",id:"s-filter"},near:[{k:"cmd",re:'-eq "Windows 10"',fl:"i",html:"The value is Windows 10 Pro. Use <code>-like &quot;Windows 10*&quot;</code>."}],hints:["The attribute is called OperatingSystem.","Use <code>-like</code> with a star at the end.","<code>Get-ADComputer -Filter &#39;OperatingSystem -like &quot;Windows 10*&quot;&#39;</code> finds <strong>NP-05</strong>."],learnHtml:"Windows 10 has had no free security updates since October 2025. With one line you find every such computer in the company, and then you can ask what it is still used for.",answer:{v:"np-05"},titleHtml:"One computer still runs Windows 10. What is its name?"},{id:"phone",title:"Somebody in the OU `Staff` has **no telephone number** in the directory. Who?",type:"answer_submitted",prompt:"Logon name",accept:["megan.fisher","megan fisher"],see:{t:"Filter",id:"s-filter"},near:[{k:"ans",v:"svc-sql",html:"This is not a person. Limit the search with <code>-SearchBase</code> to the OU Staff."}],hints:["In LDAP the attribute is called <code>telephoneNumber</code>.","Search only below Staff, because service accounts have no telephone either.","<code>Get-ADUser -LDAPFilter &#39;(!(telephoneNumber=*))&#39; -SearchBase &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;</code> finds <strong>megan.fisher</strong>."],learnHtml:"The normal filter is not good at finding nothing. The LDAP filter can do it: an exclamation mark for not, and <code>=*</code> for any value.",answer:{v:"megan.fisher"},titleHtml:"Somebody in the OU <code>Staff</code> has <strong>no telephone number</strong> in the directory. Who?"},{id:"pw",title:"Whose password in the OU `Staff` is the oldest?",type:"answer_submitted",prompt:"Logon name",accept:["mary.oakley","mary oakley"],see:{t:"From answer to report",id:"s-from-answer-to-report"},near:[{k:"ans",v:"svc-sql",html:"A service account. The question is about the OU Staff."}],hints:["Ask for <code>-Properties PasswordLastSet</code>, below Staff.","Send it to <code>Sort-Object PasswordLastSet</code>, then <code>Select-Object -First 1</code>.","It is <strong>mary.oakley</strong>."],learnHtml:"Sorting by a date puts the oldest first. The same line works for the last sign-in or the day of creation.",answer:{v:"mary.oakley"},titleHtml:"Whose password in the OU <code>Staff</code> is the oldest?"},{id:"csv",title:"Write a list of all staff with Name, Title and Department into `C:\\Scripts\\staff.csv`",type:"simulated_state",condition:"wLike(C:\\Scripts\\staff.csv, /Name.*Title.*Department/i) && wLike(C:\\Scripts\\staff.csv, /Grace Miller.*Payroll Clerk.*Finance/)",see:{t:"From answer to report",id:"s-from-answer-to-report"},near:[{k:"if",cond:"wexists(C:\\Scripts\\staff.csv) && !wLike(C:\\Scripts\\staff.csv, /Payroll Clerk/)",html:"The column Title is empty. Add <code>-Properties Title, Department</code> to <code>Get-ADUser</code>."},{k:"cmd",re:"format-table.*export-csv",fl:"i",html:"Format-Table is only for the screen. Use <code>Select-Object</code> before <code>Export-Csv</code>."}],hints:["Four steps in one line: get, select, sort if you like, export.","Title and Department need <code>-Properties</code>.","<code>Get-ADUser -Filter * -SearchBase &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot; -Properties Title, Department | Select-Object Name, Title, Department | Export-Csv C:\\Scripts\\staff.csv -NoTypeInformation</code>"],learnHtml:"The management opens it in a spreadsheet. Export-Csv writes one column for each property, so choose them before with Select-Object.",answer:{cmds:['Get-ADUser -Filter * -SearchBase "OU=Staff,OU=Harbourline,DC=harbourline,DC=lab" -Properties Title, Department | Select-Object Name, Title, Department | Export-Csv C:\\Scripts\\staff.csv -NoTypeInformation']},titleHtml:"Write a list of all staff with Name, Title and Department into <code>C:\\Scripts\\staff.csv</code>"},{id:"whatif",title:"The port moves. All people of the department `Port` get the office `Pier 9`. Try the command with `-WhatIf` first",type:"simulated_state",condition:"typed(/set-aduser.*-whatif/i)",see:{t:"Change many, safely",id:"s-change-many-safely"},near:[{k:"if",cond:"adis(owen.price, Office, Pier 9) && !typed(/-whatif/i)",html:"You have done it without a rehearsal. This time it went well. Type it once with <code>-WhatIf</code> as well."}],hints:["Get the people with a filter, and send them to <code>Set-ADUser</code>.","Add <code>-WhatIf</code> at the end.","<code>Get-ADUser -Filter &#39;Department -eq &quot;Port&quot;&#39; | Set-ADUser -Office &quot;Pier 9&quot; -WhatIf</code>"],learnHtml:"A rehearsal costs nothing. Read the names in the output: are these the six people from the port, and nobody else?",answer:{cmds:[`Get-ADUser -Filter 'Department -eq "Port"' | Set-ADUser -Office "Pier 9" -WhatIf`]},titleHtml:"The port moves. All people of the department <code>Port</code> get the office <code>Pier 9</code>. Try the command with <code>-WhatIf</code> first"},{id:"move",title:"Now really: set the office of everybody in `Port` to `Pier 9`",type:"simulated_state",condition:"adis(owen.price, Office, Pier 9) && adis(sam.baker, Office, Pier 9) && adis(ruth.palmer, Office, Pier 9) && adis(harry.cooper, Office, Pier 9) && adis(megan.fisher, Office, Pier 9) && adis(luke.bennett, Office, Pier 9) && !adis(chloe.ward, Office, Pier 9)",see:{t:"Change many, safely",id:"s-change-many-safely"},near:[{k:"if",cond:"adis(chloe.ward, Office, Pier 9)",html:"Chloe is in Sales. Your filter was too wide. Set her office back to Northport."}],hints:["<code>Get-ADUser -Filter &#39;Department -eq &quot;Port&quot;&#39; | Set-ADUser -Office &quot;Pier 9&quot;</code>","Check it: <code>Get-ADUser -Filter &#39;Office -eq &quot;Pier 9&quot;&#39; | Select-Object Name</code>"],learnHtml:"The same line without the last word. Press the arrow key up, and delete <code>-WhatIf</code>.",answer:{cmds:[`Get-ADUser -Filter 'Department -eq "Port"' | Set-ADUser -Office "Pier 9"`]},titleHtml:"Now really: set the office of everybody in <code>Port</code> to <code>Pier 9</code>"},{id:"group",title:"Put everybody whose office is `Pier 9` into the group `GG-Northport`",type:"simulated_state",condition:"admember(GG-Northport, owen.price) && admember(GG-Northport, ruth.palmer) && admember(GG-Northport, luke.bennett) && admember(GG-Northport, megan.fisher)",see:{t:"Change many, safely",id:"s-change-many-safely"},near:[],hints:["The members come from <code>Get-ADUser -Filter &#39;Office -eq &quot;Pier 9&quot;&#39;</code>.","Write this search in round brackets behind <code>-Members</code>.","<code>Add-ADGroupMember GG-Northport -Members (Get-ADUser -Filter &#39;Office -eq &quot;Pier 9&quot;&#39;)</code>"],learnHtml:"<code>Add-ADGroupMember</code> wants a list of members. The brackets run the search first and put its result into this place.",answer:{cmds:[`Add-ADGroupMember GG-Northport -Members (Get-ADUser -Filter 'Office -eq "Pier 9"')`]},titleHtml:"Put everybody whose office is <code>Pier 9</code> into the group <code>GG-Northport</code>"},{id:"gone",title:"Now Nancy. Look into the recycle bin of the directory. In which OU was she? Write its name",type:"answer_submitted",prompt:"OU",accept:["operations","/ou=operations/"],see:{t:"Deleted by mistake",id:"s-deleted-by-mistake"},near:[{k:"cmd",re:"^get-aduser nancy",fl:"i",html:"She is not a user any more, only a deleted object. Use <code>Get-ADObject</code> with <code>-IncludeDeletedObjects</code>."},{k:"ans",v:"deleted objects",html:"That is where she is now. Where was she before? Ask for LastKnownParent."}],hints:["<code>Get-ADObject</code> with <code>-IncludeDeletedObjects</code>. The name begins with Nancy.","Add <code>-Properties LastKnownParent</code>.","<code>Get-ADObject -Filter &#39;Name -like &quot;Nancy*&quot;&#39; -IncludeDeletedObjects -Properties LastKnownParent</code> says <strong>Operations</strong>."],learnHtml:"Somebody has cleaned up a little too well. Do not create a new Nancy: she would have none of her rights. Deleted objects can be found with one more option.",answer:{v:"operations"},titleHtml:"Now Nancy. Look into the recycle bin of the directory. In which OU was she? Write its name"},{id:"back",title:"Bring her back",type:"simulated_state",condition:"aduser(nancy.doyle) && adin(nancy.doyle, Operations) && admember(GG-Operations, nancy.doyle)",see:{t:"Deleted by mistake",id:"s-deleted-by-mistake"},near:[{k:"cmd",re:"^new-aduser",fl:"i",html:"A new account has a new SID, and no rights at all. Restore the old one."}],hints:["Use the same search, without LastKnownParent.","Send the result to <code>Restore-ADObject</code>.","<code>Get-ADObject -Filter &#39;Name -like &quot;Nancy*&quot;&#39; -IncludeDeletedObjects | Restore-ADObject</code>"],learnHtml:"The recycle bin was switched on last year. Without it, you would now need the backup of a domain controller and a long evening.",answer:{cmds:[`Get-ADObject -Filter 'Name -like "Nancy*"' -IncludeDeletedObjects | Restore-ADObject`]},titleHtml:"Bring her back"},{id:"script",title:"Write the script `C:\\Scripts\\report.ps1`. It writes the **number of disabled accounts** into `C:\\Scripts\\report.txt`. Then run it",type:"simulated_state",condition:"wLike(C:\\Scripts\\report.ps1, /AD(User|Account)/i) && wLike(C:\\Scripts\\report.txt, /^\\s*3\\s*$/)",see:{t:"A script",id:"s-a-script"},near:[{k:"if",cond:"wexists(C:\\Scripts\\report.ps1) && !wexists(C:\\Scripts\\report.txt)",html:"The script is written. Now run it: <code>C:\\Scripts\\report.ps1</code>"},{k:"cmd",re:'set-content \\S+ "',fl:"i",html:"With double quotes, PowerShell may calculate the inner part at once. Use single quotes."}],hints:["The line inside the script: <code>(Search-ADAccount -AccountDisabled).Count | Out-File C:\\Scripts\\report.txt</code>","Write it into the file with <code>Set-Content</code>, or with the Editor. Use single quotes around the line.","<code>Set-Content C:\\Scripts\\report.ps1 &#39;(Search-ADAccount -AccountDisabled).Count | Out-File C:\\Scripts\\report.txt&#39;</code>, then <code>C:\\Scripts\\report.ps1</code>"],learnHtml:"The auditor wants this number every week. Write it down once, and then the computer can do it.",answer:{cmds:["Set-Content C:\\Scripts\\report.ps1 '(Search-ADAccount -AccountDisabled).Count | Out-File C:\\Scripts\\report.txt'","C:\\Scripts\\report.ps1"]},titleHtml:"Write the script <code>C:\\Scripts\\report.ps1</code>. It writes the <strong>number of disabled accounts</strong> into <code>C:\\Scripts\\report.txt</code>. Then run it"}],flags:[],quiz:[{id:"q1",prompt:"Which command is better, and why? `-Filter 'Department -eq \"Port\"'` or `-Filter * | Where-Object Department -eq Port`",options:["The second one, it is easier to read","The first one. The server searches, and only the hits travel over the network","They always do exactly the same","The first one, because Where-Object does not work with the accounts of a domain"],correct:1,explanation:"Filter left. With 50,000 accounts, the second one loads all of them first. And here it finds nothing, because Department is not loaded without -Properties.",promptHtml:"Which command is better, and why? <code>-Filter &#39;Department -eq &quot;Port&quot;&#39;</code> or <code>-Filter * | Where-Object Department -eq Port</code>",optionsHtml:["The second one, it is easier to read","The first one. The server searches, and only the hits travel over the network","They always do exactly the same","The first one, because Where-Object does not work with the accounts of a domain"],explHtml:"Filter left. With 50,000 accounts, the second one loads all of them first. And here it finds nothing, because Department is not loaded without -Properties."},{id:"q2",prompt:"What does `-WhatIf` do?",options:["It runs the command on another server as a test","It undoes the last command","It asks a question before each step","It says what would happen, and changes nothing"],correct:3,explanation:"A free rehearsal. Make it a habit before every command that changes more than one object.",promptHtml:"What does <code>-WhatIf</code> do?",optionsHtml:["It runs the command on another server as a test","It undoes the last command","It asks a question before each step","It says what would happen, and changes nothing"],explHtml:"A free rehearsal. Make it a habit before every command that changes more than one object."},{id:"q3",prompt:"A filter finds one person instead of twenty in the variable `$people`. What is often forgotten?",options:["The console must be open","The property must be asked for with -Properties","The names must be sorted from A to Z before that","A computer cannot be found with a filter"],correct:1,explanation:"Attributes outside the ten standard ones are empty in the pipeline, unless you load them.",promptHtml:"A filter finds one person instead of twenty in the variable <code>$people</code>. What is often forgotten?",optionsHtml:["The console must be open","The property must be asked for with -Properties","The names must be sorted from A to Z before that","A computer cannot be found with a filter"],explHtml:"Attributes outside the ten standard ones are empty in the pipeline, unless you load them."},{id:"q4",prompt:"What does the LDAP filter `(&(objectClass=user)(!(mail=*)))` find?",options:["Users without a mail address","Users whose mail address is a star","All users with a mail address","All mails of all users"],correct:0,explanation:"& means and, ! means not, and =* means: has any value.",promptHtml:"What does the LDAP filter <code>(&amp;(objectClass=user)(!(mail=*)))</code> find?",optionsHtml:["Users without a mail address","Users whose mail address is a star","All users with a mail address","All mails of all users"],explHtml:"&amp; means and, ! means not, and =* means: has any value."},{id:"q5",prompt:"The Active Directory Recycle Bin was switched on **after** the accident. What helps now?",options:["Only a backup of a domain controller","Emptying the recycle bin on the desktop of the server","Restore-ADObject brings everything back","A restart of the server"],correct:0,explanation:"Without it, a deleted object loses most attributes and all groups at once. Switch it on today.",promptHtml:"The Active Directory Recycle Bin was switched on <strong>after</strong> the accident. What helps now?",optionsHtml:["Only a backup of a domain controller","Emptying the recycle bin on the desktop of the server","Restore-ADObject brings everything back","A restart of the server"],explHtml:"Without it, a deleted object loses most attributes and all groups at once. Switch it on today."}],groups:[{title:"Good questions",checks:["on","dept","old","phone","pw"]},{title:"A report",checks:["csv"]},{title:"Six people at once",checks:["whatif","move","group"]},{title:"Where is Nancy?",checks:["gone","back"]},{title:"Every Monday",checks:["script"]}],walk:`<ol>
<li><code>(Get-ADUser -Filter &#39;Enabled -eq $true&#39;).Count</code>: 24</li>
<li><code>Get-ADUser -Filter &#39;Department -like &quot;*&quot;&#39; -Properties Department | Group-Object Department</code>: Port</li>
<li><code>Get-ADComputer -Filter &#39;OperatingSystem -like &quot;Windows 10*&quot;&#39;</code>: NP-05</li>
<li><code>Get-ADUser -LDAPFilter &#39;(!(telephoneNumber=*))&#39; -SearchBase $staff</code>: megan.fisher</li>
<li>Sort by PasswordLastSet: mary.oakley</li>
<li><code>... | Export-Csv C:\\Scripts\\staff.csv -NoTypeInformation</code></li>
<li><code>Get-ADUser -Filter &#39;Department -eq &quot;Port&quot;&#39; | Set-ADUser -Office &quot;Pier 9&quot; -WhatIf</code></li>
<li>The same without <code>-WhatIf</code></li>
<li><code>Add-ADGroupMember GG-Northport -Members (Get-ADUser -Filter &#39;Office -eq &quot;Pier 9&quot;&#39;)</code></li>
<li><code>Get-ADObject ... -IncludeDeletedObjects -Properties LastKnownParent</code>: Operations</li>
<li><code>... | Restore-ADObject</code></li>
<li><code>Set-Content C:\\Scripts\\report.ps1 &#39;...&#39;</code>, then <code>C:\\Scripts\\report.ps1</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to ask the directory precise questions</li>
<li>How to turn the answers into reports</li>
<li>How to change many accounts without a disaster</li>
<li>How to bring back a deleted object</li>
</ul>
<h2 id="s-the-commands">The commands</h2>
<p>All commands of the module follow the same pattern: a verb, a hyphen, and a noun that begins with <code>AD</code>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>User</th>
<th>Computer</th>
<th>Group</th>
<th>OU</th>
<th>Anything</th>
</tr>
</thead>
<tbody><tr>
<td>Find</td>
<td><code>Get-ADUser</code></td>
<td><code>Get-ADComputer</code></td>
<td><code>Get-ADGroup</code></td>
<td><code>Get-ADOrganizationalUnit</code></td>
<td><code>Get-ADObject</code></td>
</tr>
<tr>
<td>Make</td>
<td><code>New-ADUser</code></td>
<td><code>New-ADComputer</code></td>
<td><code>New-ADGroup</code></td>
<td><code>New-ADOrganizationalUnit</code></td>
<td><code>New-ADObject</code></td>
</tr>
<tr>
<td>Change</td>
<td><code>Set-ADUser</code></td>
<td><code>Set-ADComputer</code></td>
<td><code>Set-ADGroup</code></td>
<td><code>Set-ADOrganizationalUnit</code></td>
<td><code>Set-ADObject</code></td>
</tr>
<tr>
<td>Delete</td>
<td><code>Remove-ADUser</code></td>
<td><code>Remove-ADComputer</code></td>
<td><code>Remove-ADGroup</code></td>
<td><code>Remove-ADOrganizationalUnit</code></td>
<td><code>Remove-ADObject</code></td>
</tr>
</tbody></table></div>
<p>Everybody in the domain may use the Get commands, because everybody may read most of the directory. Attackers know that, too.</p>
<h2 id="s-filter">Filter</h2>
<p>The filter is a small language of its own. Put it into single quotes, and the values into double quotes:</p>
<pre><code>Get-ADUser -Filter &#39;Department -eq &quot;Port&quot;&#39;
Get-ADUser -Filter &#39;Enabled -eq $true -and Title -like &quot;*Clerk&quot;&#39;
Get-ADComputer -Filter &#39;OperatingSystem -like &quot;Windows 10*&quot;&#39;
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Operator</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>-eq</code>, <code>-ne</code></td>
<td>equal, not equal</td>
</tr>
<tr>
<td><code>-like</code></td>
<td>with the star <code>*</code></td>
</tr>
<tr>
<td><code>-lt</code>, <code>-gt</code>, <code>-le</code>, <code>-ge</code></td>
<td>smaller, greater, also for dates</td>
</tr>
<tr>
<td><code>-and</code>, <code>-or</code>, <code>-not</code></td>
<td>connect conditions</td>
</tr>
</tbody></table></div>
<p>For a date, put it into a variable first:</p>
<pre><code>$limit = (Get-Date).AddDays(-90)
Get-ADUser -Filter &#39;LastLogonDate -lt $limit&#39;
</code></pre>
<p><code>-SearchBase</code> limits the search to one OU.</p>
<p>There is a second language, the one of LDAP itself. Many tools use it, and it can ask for <strong>missing</strong> values:</p>
<pre><code>Get-ADUser -LDAPFilter &#39;(!(telephoneNumber=*))&#39;
Get-ADUser -LDAPFilter &#39;(&amp;(department=Port)(title=*))&#39;
</code></pre>
<p><code>&amp;</code> means and, <code>|</code> means or, <code>!</code> means not, and <code>=*</code> means: has any value.</p>
<p><strong>Two rules:</strong></p>
<ol>
<li><strong>Filter left.</strong> Let the server search, instead of loading everything and using <code>Where-Object</code>.</li>
<li><strong>Ask for the properties.</strong> What is not one of the ten standard attributes must be named with <code>-Properties</code>, or it is empty.</li>
</ol>
<h2 id="s-from-answer-to-report">From answer to report</h2>
<pre><code>Get-ADUser -Filter * -SearchBase $staff -Properties Title, Department |
  Select-Object Name, Title, Department |
  Sort-Object Department, Name |
  Export-Csv C:\\Scripts\\staff.csv -NoTypeInformation
</code></pre>
<p>Group and count:</p>
<pre><code>Get-ADUser -Filter &#39;Department -like &quot;*&quot;&#39; -Properties Department | Group-Object Department
Get-ADUser -Filter * -SearchBase $staff -Properties PasswordLastSet | Sort-Object PasswordLastSet | Select-Object -First 5 Name, PasswordLastSet
</code></pre>
<p>It helps to keep long names in a variable:</p>
<pre><code>$staff = &quot;OU=Staff,OU=Harbourline,DC=harbourline,DC=lab&quot;
</code></pre>
<h2 id="s-change-many-safely">Change many, safely</h2>
<p>One wrong filter, and 500 people have a new office. So always in three steps:</p>
<ol>
<li><strong>Look.</strong> Run only the Get part and count the result.</li>
<li><strong>Rehearse.</strong> Add the change with <code>-WhatIf</code>.</li>
<li><strong>Do it.</strong> Remove <code>-WhatIf</code>.</li>
</ol>
<pre><code>Get-ADUser -Filter &#39;Department -eq &quot;Port&quot;&#39; | Set-ADUser -Office &quot;Pier 9&quot; -WhatIf
Get-ADUser -Filter &#39;Department -eq &quot;Port&quot;&#39; | Set-ADUser -Office &quot;Pier 9&quot;
</code></pre>
<p>For groups, load the members first:</p>
<pre><code>Add-ADGroupMember GG-Northport -Members (Get-ADUser -Filter &#39;Office -eq &quot;Pier 9&quot;&#39;)
</code></pre>
<p>Save the old state before a large change, with <code>Export-Csv</code>. Then you can go back.</p>
<h2 id="s-deleted-by-mistake">Deleted by mistake</h2>
<p>Deleted objects are not gone at once. With the <strong>Active Directory Recycle Bin</strong> they stay complete for 180 days, with all attributes and groups.</p>
<pre><code>Get-ADObject -Filter &#39;Name -like &quot;Nancy*&quot;&#39; -IncludeDeletedObjects -Properties LastKnownParent
Get-ADObject -Filter &#39;Name -like &quot;Nancy*&quot;&#39; -IncludeDeletedObjects | Restore-ADObject
</code></pre>
<p>The object goes back to the OU where it was. If the OU is deleted as well, restore the OU first.</p>
<p>The recycle bin is <strong>not</strong> switched on in a new domain. Do it once, and you cannot take it back:</p>
<pre><code>Enable-ADOptionalFeature &#39;Recycle Bin Feature&#39; -Scope ForestOrConfigurationSet -Target harbourline.lab
</code></pre>
<p>A user who was deleted and made again with the same name is not the same: she has a new SID, and none of the old rights. So restore, do not make again.</p>
<h2 id="s-a-script">A script</h2>
<p>What you do every week belongs into a file with the ending <code>.ps1</code>:</p>
<pre><code>Set-Content C:\\Scripts\\report.ps1 &#39;(Search-ADAccount -AccountDisabled).Count | Out-File C:\\Scripts\\report.txt&#39;
C:\\Scripts\\report.ps1
</code></pre>
<p>Notice the single quotes: PowerShell must not run the inner line already while it writes the file. With the Task Scheduler, the report comes by itself every Monday. The account of the task needs only the right to read.</p>
<p>Never write a password into a script.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/previous-versions/windows/server/hh531527(v=ws.10)" target="_blank" rel="noopener noreferrer">about_ActiveDirectory_Filter</a></li>
<li><a href="https://learn.microsoft.com/en-us/powershell/module/activedirectory/" target="_blank" rel="noopener noreferrer">The module ActiveDirectory</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc4515" target="_blank" rel="noopener noreferrer">RFC 4515, LDAP search filters</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"15-entra-id",title:"Entra ID and the hybrid company",summary:"The same people, a second directory, this time in the cloud. See how accounts get there, give them the right names, and put two rules in front of the door.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["entra id","hybrid identity","sync","conditional access","mfa"],objectives:["Compare Active Directory with Entra ID","Follow an account through the sync","Read sign-in logs","Write two basic Conditional Access policies"],standards:{nist:["SP 800-63B","SP 800-207"],mitre_attack:["T1078.004","T1556.009"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["entra","domtrust","aduc","psadmin","ws12","guide"],open:["entra"],notify:{title:"From Paige",body:"The new office portal shows a strange address for me, something with onmicrosoft. And why did I get a mail about a sign-in at night?"},ad:{ws:{user:"lily.bright"},entra:{ca:[{name:"MFA for the office portal",state:"On",apps:"Office portal",not:["emergency1@harbourline.onmicrosoft.example"]}],users:[{name:"Emergency Access 1",upn:"emergency1@harbourline.onmicrosoft.example",roles:["Global Administrator"],mfa:["Security key"]},{name:"Solway Guest",upn:"ferry.desk_solway-ferries.example#EXT#@harbourline.onmicrosoft.example"}],set:{"jason.cole":{roles:["Global Administrator"]},"paige.riley":{mfa:["Authenticator app"]},"lily.bright":{mfa:["Authenticator app"]},"mary.oakley":{mfa:["Authenticator app"]}},signins:[{ago:"12m",user:"lily.bright@harbourline.onmicrosoft.example"},{ago:"41m",user:"mary.oakley@harbourline.onmicrosoft.example"},{ago:"58m",user:"paige.riley@harbourline.onmicrosoft.example"},{ago:"3h",user:"owen.price@harbourline.onmicrosoft.example",app:"Shift Planner",auth:"Single-factor authentication"},{ago:"7h",user:"paige.riley@harbourline.onmicrosoft.example",app:"Shift Planner",ip:"198.51.100.77",place:"Unknown",auth:"Single-factor authentication"},{ago:"7.5h",user:"paige.riley@harbourline.onmicrosoft.example",app:"Exchange Online",client:"Authenticated SMTP",ip:"198.51.100.77",place:"Unknown",status:"Failure",auth:"Single-factor authentication"},{ago:"8h",user:"paige.riley@harbourline.onmicrosoft.example",app:"Office portal",client:"Browser",ip:"198.51.100.77",place:"Unknown",status:"Failure"},{ago:"21h",user:"jason.cole@harbourline.onmicrosoft.example",app:"Entra admin center"},{ago:"1d",user:"sarah.hill@harbourline.onmicrosoft.example"}]}}},checks:[{id:"join",title:"Look at **Devices**. What is the join type of `WS-12`?",type:"answer_submitted",prompt:"Join type",accept:["microsoft entra hybrid joined","hybrid joined","entra hybrid joined","hybrid"],see:{t:"Devices",id:"s-devices"},near:[{k:"ans",v:"microsoft entra joined",html:"That would be a laptop without a domain. Read the line of WS-12 again."}],hints:["In the <strong>Entra admin center</strong>, click <strong>Devices</strong> on the left.","Look at the column Join type.","It is <strong>Microsoft Entra hybrid joined</strong>."],learnHtml:"The same laptop is known in two directories. In the domain it has a computer account, in the cloud a device object. Compare it with <code>dsregcmd /status</code> on WS-12.",answer:{v:"microsoft entra hybrid joined"},titleHtml:"Look at <strong>Devices</strong>. What is the join type of <code>WS-12</code>?"},{id:"cloud",title:"How many users exist **only** in the cloud and do not come from the domain?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"How accounts get there",id:"s-how-accounts-get-there"},near:[{k:"ans",v:"19",html:"These come from the domain. Count those with No in the column On-premises sync."}],hints:["Click <strong>Users</strong>. There is a column On-premises sync.","Click the head of this column to sort by it.","Emergency Access 1 and Solway Guest: <strong>2</strong>."],learnHtml:"Most users were carried over from the domain. A few exist only here: an account for emergencies, and a guest from another company.",answer:{v:"2"},titleHtml:"How many users exist <strong>only</strong> in the cloud and do not come from the domain?"},{id:"name",title:"What is Lily's user principal name in the cloud at the moment?",type:"answer_submitted",prompt:"Address",accept:["lily.bright@harbourline.onmicrosoft.example"],see:{t:"The right name",id:"s-the-right-name"},near:[{k:"ans",v:"lily.bright@harbourline.lab",html:"That is her name in the domain. What does the cloud show?"}],hints:["Click <strong>Users</strong>, and look for Lily Bright.","Read the column User principal name, or double-click her.",'It is <strong><a href="mailto:lily.bright@harbourline.onmicrosoft.example" target="_blank" rel="noopener noreferrer">lily.bright@harbourline.onmicrosoft.example</a></strong>.'],learnHtml:"Lily&#39;s name in the domain ends with harbourline.lab. Nobody can prove that he owns such a name on the internet, so Entra ID has replaced it.",answer:{v:"lily.bright@harbourline.onmicrosoft.example"},titleHtml:"What is Lily&#39;s user principal name in the cloud at the moment?"},{id:"suffix",title:"The company owns the domain `harbourline.example`. Add it as a **UPN suffix** in Active Directory",type:"simulated_state",condition:"adsuffix(harbourline.example)",see:{t:"The right name",id:"s-the-right-name"},near:[{k:"cmd",re:"upnsuffixes harbourline",fl:"i",html:"It needs a hashtable: <code>@{Add=&quot;harbourline.example&quot;}</code>."}],hints:["In <strong>Active Directory Domains and Trusts</strong>: right-click the topmost line in the tree, <strong>Properties</strong>.","In PowerShell: <code>Set-ADForest</code> with <code>-UPNSuffixes</code> and a hashtable.","<code>Set-ADForest harbourline.lab -UPNSuffixes @{Add=&quot;harbourline.example&quot;}</code>"],learnHtml:"Now you tell the domain about a second ending that users may have. It changes nothing for the computers and for the old names.",answer:{cmds:['Set-ADForest harbourline.lab -UPNSuffixes @{Add="harbourline.example"}']},titleHtml:"The company owns the domain <code>harbourline.example</code>. Add it as a <strong>UPN suffix</strong> in Active Directory"},{id:"upn",title:"Change Lily's UPN in Active Directory to `lily.bright@harbourline.example`",type:"simulated_state",condition:"adis(lily.bright, UserPrincipalName, lily.bright@harbourline.example)",see:{t:"The right name",id:"s-the-right-name"},near:[{k:"if",cond:"adsuffix(harbourline.example) && adis(lily.bright, UserPrincipalName, lily.bright@harbourline.lab)",html:"The suffix exists now. Give it to Lily."}],hints:["In the console: Properties of Lily, tab Account, the list next to the logon name.","In PowerShell: <code>Set-ADUser</code> with <code>-UserPrincipalName</code>.","<code>Set-ADUser lily.bright -UserPrincipalName lily.bright@harbourline.example</code>"],learnHtml:"It is a good idea to make the UPN equal to the mail address. Then people have to remember only one name.",answer:{cmds:["Set-ADUser lily.bright -UserPrincipalName lily.bright@harbourline.example"]},titleHtml:"Change Lily&#39;s UPN in Active Directory to <code>lily.bright@harbourline.example</code>"},{id:"every",title:"How often does the sync run by itself? Ask `Get-ADSyncScheduler`",type:"answer_submitted",prompt:"Minutes",accept:["30","30 minutes","00:30:00","half an hour"],see:{t:"How accounts get there",id:"s-how-accounts-get-there"},near:[{k:"ans",v:"7",html:"That is how many days the old run history is kept."}],hints:["On DC01: <code>Get-ADSyncScheduler</code>","Look at CurrentlyEffectiveSyncCycleInterval.","It is <strong>30</strong> minutes."],learnHtml:"If you change something at ten and look into the cloud at five past ten, nothing has happened yet. Many tickets end with: please wait half an hour.",answer:{v:"30"},titleHtml:"How often does the sync run by itself? Ask <code>Get-ADSyncScheduler</code>"},{id:"sync",title:"Do not wait: start a **delta** sync now. Lily must have her new name in the cloud",type:"simulated_state",condition:"clouduser(lily.bright@harbourline.example)",see:{t:"How accounts get there",id:"s-how-accounts-get-there"},near:[{k:"if",cond:"clouduser(lily.bright@harbourline.onmicrosoft.example) && typed(/start-adsync/i)",html:"She still has the old name. Is her UPN in Active Directory already changed?"}],hints:["<code>Start-ADSyncSyncCycle</code> with <code>-PolicyType Delta</code>","Then look at Lily again in the admin center."],learnHtml:"A <strong>delta</strong> sync carries only the changes and takes a minute. An <strong>initial</strong> sync reads everything again.",answer:{cmds:["Start-ADSyncSyncCycle -PolicyType Delta"]},titleHtml:"Do not wait: start a <strong>delta</strong> sync now. Lily must have her new name in the cloud"},{id:"leave",title:"Tyler Reed leaves today. Disable him in the right place, so that he is disabled in the domain **and** in the cloud",type:"simulated_state",condition:"adoff(tyler.reed) && cloudoff(tyler.reed)",see:{t:"How accounts get there",id:"s-how-accounts-get-there"},near:[{k:"if",cond:"adoff(tyler.reed) && !cloudoff(tyler.reed)",html:"He is off in the domain, but the cloud does not know it yet. Start a delta sync."}],hints:["<code>Disable-ADAccount tyler.reed</code>","Then start the sync again."],learnHtml:"If you open Tyler in the portal, the tick Account enabled is grey: he belongs to the domain. So you act there, and the sync does the rest. For a person who leaves in anger, do not wait 30 minutes.",answer:{cmds:["Disable-ADAccount tyler.reed","Start-ADSyncSyncCycle -PolicyType Delta"]},titleHtml:"Tyler Reed leaves today. Disable him in the right place, so that he is disabled in the domain <strong>and</strong> in the cloud"},{id:"night",title:"Read the sign-in logs. Somebody got in as Paige from an unknown place, with one factor only. Into which **application**?",type:"answer_submitted",prompt:"Application",accept:["shift planner"],see:{t:"Read the sign-in logs",id:"s-read-the-sign-in-logs"},near:[{k:"ans",v:"office portal",html:"That attempt has the status Failure. Which one was a success?"},{k:"ans",v:"exchange online",html:"The mail service refused him. Look for the status Success and the location Unknown."}],hints:["Click <strong>Sign-in logs</strong>. Type <code>paige</code> into the search field.","Three lines come from an unknown place. One of them was successful. Double-click it.","The application is <strong>Shift Planner</strong>."],learnHtml:"Somebody has Paige&#39;s password. At the office portal he failed, because a policy asked for the second factor. An old mail protocol was refused, too. Then he found an application that nobody had thought of.",answer:{v:"shift planner"},titleHtml:"Read the sign-in logs. Somebody got in as Paige from an unknown place, with one factor only. Into which <strong>application</strong>?"},{id:"legacy",title:"He also tried an old mail protocol. Close this way for good: a Conditional Access policy that **blocks legacy authentication** for all users, switched on",type:"simulated_state",condition:"capol(legacy, On)",see:{t:"The door is on the internet",id:"s-the-door-is-on-the-internet"},near:[{k:"if",cond:"capol(legacy, Report-only)",html:"The policy is there, but it only reports. Open it, and switch it to On."}],hints:["Click <strong>Conditional Access</strong>, then <strong>New policy</strong>.","Users: All users. Client apps: <strong>Legacy authentication clients</strong>. Grant: <strong>Block access</strong>.","Enable policy: <strong>On</strong>. In real life, watch it in Report-only for some days first."],learnHtml:"The mail service refused the old protocol this time. With a policy, the answer is the same for every application of the company, and it does not depend on a setting somewhere else. Of course Paige also needs a new password now.",answer:{steps:["Enable policy: <strong>On</strong>.","In real life, watch it in Report-only for some days first."]},titleHtml:"He also tried an old mail protocol. Close this way for good: a Conditional Access policy that <strong>blocks legacy authentication</strong> for all users, switched on"},{id:"mfa",title:"A second policy: **require multifactor authentication** for all users and **all resources**, but exclude `emergency1`. Switch it on",type:"simulated_state",condition:"capol(mfa, On) && caexcl(mfa, emergency1@harbourline.onmicrosoft.example)",see:{t:"The door is on the internet",id:"s-the-door-is-on-the-internet"},near:[{k:"if",cond:"capol(mfa, On) && !caexcl(mfa, emergency1@harbourline.onmicrosoft.example)",html:"Without an exception you can lock out yourself and everybody else. Exclude <code>emergency1@harbourline.onmicrosoft.example</code>."},{k:"if",cond:"capol(mfa, Report-only)",html:"It only reports. Switch it to On."}],hints:["<strong>New policy</strong> again. Users: All users. Exclude: <code>emergency1@harbourline.onmicrosoft.example</code>","Target resources: <strong>All resources</strong>. Client apps: All. Grant: <strong>Require multifactor authentication</strong>.","Enable policy: <strong>On</strong>."],learnHtml:"There is already a policy, but only for the office portal, and that was the hole. The new one counts for everything. The portal warns you if you forget the exception, and it is right. If the second factor does not work one day, this account is the only key.",answer:{steps:["Enable policy: <strong>On</strong>."]},titleHtml:"A second policy: <strong>require multifactor authentication</strong> for all users and <strong>all resources</strong>, but exclude <code>emergency1</code>. Switch it on"},{id:"role",title:"Jason's everyday account comes from the domain, and it is **Global Administrator** in the cloud. Take this role away from him",type:"simulated_state",condition:"nocloudrole(jason.cole, Global Administrator)",see:{t:"Administrators of the cloud",id:"s-administrators-of-the-cloud"},near:[{k:"if",cond:"nocloudrole(emergency1@harbourline.onmicrosoft.example, Global Administrator)",html:"That was the emergency account. It needs the role. Give it back."}],hints:["Click <strong>Users</strong>, and double-click Jason Cole.","Remove the tick at <strong>Global Administrator</strong>, then <strong>Save</strong>."],learnHtml:"Jason reads mails and surfs with this account, and it also exists in the domain. One false click, and somebody else owns the cloud. For the rare moments when he needs the role, he gets a second account that exists only in the cloud.",answer:{steps:["Remove the tick at <strong>Global Administrator</strong>, then <strong>Save</strong>."]},titleHtml:"Jason&#39;s everyday account comes from the domain, and it is <strong>Global Administrator</strong> in the cloud. Take this role away from him"}],flags:[],quiz:[{id:"q1",prompt:"Is Entra ID the same as Active Directory on a server of Microsoft?",options:["Yes, but without passwords","No, it has no OUs, no Group Policy and no Kerberos for clients, and works with web protocols","Yes, only the name is new. OUs, policies and Kerberos work there as you know them from the domain","No, it can only manage telephones and tablets of the staff"],correct:1,explanation:"It speaks OAuth, OpenID Connect and SAML. Settings for devices come from another service, for example Intune.",promptHtml:"Is Entra ID the same as Active Directory on a server of Microsoft?",optionsHtml:["Yes, but without passwords","No, it has no OUs, no Group Policy and no Kerberos for clients, and works with web protocols","Yes, only the name is new. OUs, policies and Kerberos work there as you know them from the domain","No, it can only manage telephones and tablets of the staff"],explHtml:"It speaks OAuth, OpenID Connect and SAML. Settings for devices come from another service, for example Intune."},{id:"q2",prompt:"A synchronised user has a wrong department in the cloud. Where do you correct it?",options:["In Active Directory, and the next sync carries it over","In the cloud, it is faster","In both places, one after the other","In the browser of the user"],correct:0,explanation:"For synced users, the domain is the source. The portal does not even let you change most fields.",promptHtml:"A synchronised user has a wrong department in the cloud. Where do you correct it?",optionsHtml:["In Active Directory, and the next sync carries it over","In the cloud, it is faster","In both places, one after the other","In the browser of the user"],explHtml:"For synced users, the domain is the source. The portal does not even let you change most fields."},{id:"q3",prompt:"What does password hash sync send to the cloud?",options:["The password in plain text","A hash of the hash of the password","The last ten passwords and the birthday of each user","Nothing, only the names"],correct:1,explanation:"The hash of the domain is hashed again with salt and many rounds. It cannot be used to sign in at the domain.",promptHtml:"What does password hash sync send to the cloud?",optionsHtml:["The password in plain text","A hash of the hash of the password","The last ten passwords and the birthday of each user","Nothing, only the names"],explHtml:"The hash of the domain is hashed again with salt and many rounds. It cannot be used to sign in at the domain."},{id:"q4",prompt:"Why does every company need an emergency account that is excluded from the policies?",options:["To test new programs and new rules for some weeks before all the others get them","If a policy or the MFA service locks everybody out, somebody must still get in","For the holidays of the administrators","Because Microsoft asks for its name on the invoice"],correct:1,explanation:"Two of them, only in the cloud, with a security key in the safe, and an alarm at every use.",promptHtml:"Why does every company need an emergency account that is excluded from the policies?",optionsHtml:["To test new programs and new rules for some weeks before all the others get them","If a policy or the MFA service locks everybody out, somebody must still get in","For the holidays of the administrators","Because Microsoft asks for its name on the invoice"],explHtml:"Two of them, only in the cloud, with a security key in the safe, and an alarm at every use."},{id:"q5",prompt:"Why must the server with Entra Connect be protected like a domain controller?",options:["It stores all mails of the last ten years","It is always connected to the television in the hall","It may read the password hashes of the whole domain","It is very expensive"],correct:2,explanation:"Its account has the right to replicate the directory. Whoever controls this server can get all hashes.",promptHtml:"Why must the server with Entra Connect be protected like a domain controller?",optionsHtml:["It stores all mails of the last ten years","It is always connected to the television in the hall","It may read the password hashes of the whole domain","It is very expensive"],explHtml:"Its account has the right to replicate the directory. Whoever controls this server can get all hashes."}],groups:[{title:"A second directory",checks:["join","cloud","name"]},{title:"The right name",checks:["suffix","upn","every","sync","leave"]},{title:"The door on the internet",checks:["night","legacy","mfa","role"]}],walk:`<ol>
<li>Devices: Microsoft Entra hybrid joined</li>
<li>Users: 2 with On-premises sync No</li>
<li>Users, Lily: <a href="mailto:lily.bright@harbourline.onmicrosoft.example" target="_blank" rel="noopener noreferrer">lily.bright@harbourline.onmicrosoft.example</a></li>
<li><code>Set-ADForest harbourline.lab -UPNSuffixes @{Add=&quot;harbourline.example&quot;}</code></li>
<li><code>Set-ADUser lily.bright -UserPrincipalName lily.bright@harbourline.example</code></li>
<li><code>Get-ADSyncScheduler</code>: 30 minutes</li>
<li><code>Start-ADSyncSyncCycle -PolicyType Delta</code></li>
<li><code>Disable-ADAccount tyler.reed</code>, then sync again</li>
<li>Sign-in logs: Shift Planner</li>
<li>Conditional Access: New policy, all users, legacy clients, Block access, On</li>
<li>New policy, all users without emergency1, all resources, Require multifactor authentication, On</li>
<li>Users, Jason Cole: remove Global Administrator</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What Entra ID is, and what it is not</li>
<li>How accounts get from the domain into the cloud</li>
<li>The three ways in which a device can belong to a company</li>
<li>What Conditional Access does, and two policies that every company needs</li>
</ul>
<h2 id="s-a-second-directory">A second directory</h2>
<p>Mail, chat and files of many companies are in the cloud today. The cloud needs to know the people, too. Microsoft&#39;s directory for this is <strong>Microsoft Entra ID</strong>. Until 2023 its name was Azure Active Directory, and you still see this name in many places.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Active Directory</th>
<th>Entra ID</th>
</tr>
</thead>
<tbody><tr>
<td>Lives</td>
<td>On your domain controllers</td>
<td>At Microsoft</td>
</tr>
<tr>
<td>Made for</td>
<td>Windows computers in one network</td>
<td>Web applications, from everywhere</td>
</tr>
<tr>
<td>Speaks</td>
<td>Kerberos, NTLM, LDAP</td>
<td>OAuth 2.0, OpenID Connect, SAML</td>
</tr>
<tr>
<td>Structure</td>
<td>Forest, domain, OU</td>
<td>One flat <strong>tenant</strong></td>
</tr>
<tr>
<td>Rules for computers</td>
<td>Group Policy</td>
<td>Another service, Intune</td>
</tr>
<tr>
<td>Most powerful role</td>
<td>Domain Admins, Enterprise Admins</td>
<td>Global Administrator</td>
</tr>
</tbody></table></div>
<p>So Entra ID is not a domain controller in the cloud. It does another job.</p>
<p>Most companies have both. This is called <strong>hybrid</strong>.</p>
<h2 id="s-how-accounts-get-there">How accounts get there</h2>
<p>A program called <strong>Microsoft Entra Connect Sync</strong> runs on a server in the company. Every <strong>30 minutes</strong> it reads the changes in Active Directory and writes them into Entra ID. (There is a smaller, newer one with the name Cloud Sync.)</p>
<pre><code>Active Directory  --- names, groups, hash of the hash ---&gt;  Entra ID
   (the source)                                             (the copy)
</code></pre>
<ul>
<li>The domain is the <strong>source</strong>. Synced users are changed there, not in the cloud.</li>
<li>You choose which OUs are synced. Administration accounts and service accounts stay at home.</li>
<li>With <strong>password hash sync</strong>, people have the same password in both worlds. What is sent is not the password and not the hash, but a hash of the hash.</li>
</ul>
<pre><code>Get-ADSyncScheduler                      # the plan
Start-ADSyncSyncCycle -PolicyType Delta  # only the changes, now
</code></pre>
<p>In this lab the program runs on DC01. In a real company it has its own server. This server may read all password hashes of the domain. So it is <strong>as valuable as a domain controller</strong>, and must be protected in the same way.</p>
<h2 id="s-the-right-name">The right name</h2>
<p>In the cloud, people sign in with their <strong>user principal name</strong>. The domain part must be a name that the company really owns and has proved to Microsoft (a <strong>verified domain</strong>).</p>
<p><code>harbourline.lab</code> exists only inside. Entra ID cannot accept it, so it gives these users an address of the first domain of the tenant. On the real internet this one ends with <code>onmicrosoft.com</code>. In this lab it is <code>harbourline.onmicrosoft.example</code>.</p>
<p>The repair:</p>
<ol>
<li>Add the public name as an alternative <strong>UPN suffix</strong>. In <strong>Active Directory Domains and Trusts</strong>, right-click the topmost line, <strong>Properties</strong>. Or: <code>Set-ADForest harbourline.lab -UPNSuffixes @{Add=&quot;harbourline.example&quot;}</code></li>
<li>Give it to the users: <code>Set-ADUser lily.bright -UserPrincipalName lily.bright@harbourline.example</code></li>
<li>Wait for the sync, or start it.</li>
</ol>
<p>The old way of signing in at the computers, <code>HARBOURLINE\\lily.bright</code>, does not change.</p>
<h2 id="s-devices">Devices</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Join type</th>
<th>Means</th>
<th>Typical</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Entra registered</strong></td>
<td>A private device, known to the company</td>
<td>Your own telephone</td>
</tr>
<tr>
<td><strong>Entra joined</strong></td>
<td>Belongs only to the cloud</td>
<td>Laptop without a domain</td>
</tr>
<tr>
<td><strong>Entra hybrid joined</strong></td>
<td>Member of the domain and known in the cloud</td>
<td>Laptop in a company with both</td>
</tr>
</tbody></table></div>
<p><code>dsregcmd /status</code> shows it on the computer: <code>AzureAdJoined</code> and <code>DomainJoined</code>. The line <code>AzureAdPrt</code> tells you whether the user has a <strong>primary refresh token</strong>. This is the TGT of the cloud: with it, the browser signs in by itself.</p>
<h2 id="s-the-door-is-on-the-internet">The door is on the internet</h2>
<p>You can reach a domain controller only from inside. The sign-in page of the cloud can be reached by everybody. So a password alone is not enough.</p>
<p><strong>Conditional Access</strong> is a set of rules in the form: <strong>if</strong> these people use this application under these conditions, <strong>then</strong> ask for this.</p>
<p>Two policies that every company needs:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Policy</th>
<th>Why</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Block legacy authentication</strong></td>
<td>Old protocols such as IMAP, POP and SMTP with a password cannot ask for a second factor. Attackers use them for exactly this reason</td>
</tr>
<tr>
<td><strong>Require multifactor authentication for all users and all resources</strong></td>
<td>A stolen password alone becomes nearly worthless</td>
</tr>
</tbody></table></div>
<p>Microsoft&#39;s own mail service has refused passwords over IMAP and POP for years. The first policy closes the same door for everything else in the tenant.</p>
<p>The words &quot;all resources&quot; matter. A policy that names only the office portal protects only the office portal. An attacker with a password tries one application after the other, until one of them does not ask for more.</p>
<p>Good habits:</p>
<ul>
<li>Begin with <strong>Report-only</strong>. The log then shows whom the policy would hit.</li>
<li><strong>Exclude one or two emergency accounts</strong> (Microsoft calls them break glass accounts). They exist only in the cloud, have a hardware key, and lie in a safe. An alarm rings when somebody uses them.</li>
<li>Better than a code or a tap on the phone: <strong>passkeys</strong> and security keys, because they cannot be given away to a false website.</li>
</ul>
<h2 id="s-administrators-of-the-cloud">Administrators of the cloud</h2>
<p>A <strong>Global Administrator</strong> can do everything in the tenant. If this person is a synced account, then whoever breaks into the domain also gets the cloud. And the other way round. So:</p>
<ul>
<li>Cloud administrators get separate accounts that exist <strong>only in the cloud</strong>.</li>
<li>Fewer than five Global Administrators. For most work there are smaller roles, such as User Administrator.</li>
</ul>
<h2 id="s-read-the-sign-in-logs">Read the sign-in logs</h2>
<p>Each sign-in has a line: who, when, from where, with which client, with how many factors, and which policies were checked. Double-click a line to see all of it. Look for: unknown places, old clients, one factor only, and a success after many failures.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/entra/identity/hybrid/whatis-hybrid-identity" target="_blank" rel="noopener noreferrer">What is hybrid identity with Microsoft Entra ID?</a></li>
<li><a href="https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication" target="_blank" rel="noopener noreferrer">Block legacy authentication with Conditional Access</a></li>
<li><a href="https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access" target="_blank" rel="noopener noreferrer">Manage emergency access accounts</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"16-attackers-view",title:"How attackers look at a domain",summary:"With one ordinary account you can read almost everything in a directory. See what attackers search for there, which traces they leave in the log, and close each hole yourself.",track:"core",difficulty:"advanced",estimated_minutes:55,tags:["active directory","detection","kerberoasting","password spraying","dcsync","event log"],objectives:["Name the usual weak spots of a domain","Find them with ordinary read access","Recognise the traces in the Security log","Close each of them"],standards:{nist:["SP 800-53 SI-4","SP 800-53 RA-5"],mitre_attack:["T1087.002","T1110.003","T1558.003","T1558.004","T1003.006","T1552.006"],cwe:["CWE-256","CWE-521"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["psadmin","eventvwr","aduc","guide"],open:["aduc"],notify:{title:"Your task today",body:"Look at our own domain as a stranger would. You have written permission from Mary Oakley, and only for harbourline.lab."},files:[{path:"/C/Windows/SYSVOL/sysvol/harbourline.lab/Policies/{8F3C1A52-77B0-4E19-A2C4-51D0E6B9F713}/Machine/Preferences/Groups/Groups.xml",age:4100,content:`<?xml version="1.0" encoding="utf-8"?>
<Groups>
  <User name="helpdesk-local" changed="2015-08-26 09:12:44">
    <Properties action="U" userName="helpdesk-local" cpassword="NOT-A-REAL-VALUE-ONLY-FOR-THIS-LAB" neverExpires="1"/>
  </User>
</Groups>
`}],ad:{gpos:{"Local Help Desk 2015":{guid:"8f3c1a52-77b0-4e19-a2c4-51d0e6b9f713",made:"4100d",links:["Harbourline/Workstations"]}},users:{"port.terminal":{name:"Port Terminal",ou:"Harbourline/Staff/Port",dept:"Port",title:"Shared account",office:"Northport",pw:"Harbour2024x",pwset:"700d",never:!0,last:"1d",desc:"Terminal at gate 2, pw: Harbour2024x"},"harry.cooper":{x:{nopre:!0}},"svc-sql":{x:{rc4:!0}},"svc-shipsync":{x:{rc4:!0}},"svc-gantry":{name:"svc-gantry",ou:"Harbourline/Service Accounts",spns:["HTTP/gantry.harbourline.lab"],pwset:"1500d",never:!0,desc:"Old web application",x:{rc4:!0}}},acl:[{at:"",who:"svc-shipsync",right:"dcsync"}],log:[{ev:"guess",user:["chloe.ward","emma.clarke","jack.turner","grace.miller","tyler.reed","nancy.doyle","ben.foster","sam.baker","luke.bennett","owen.price","lily.bright","mary.oakley"],ip:"10.20.4.77",at:"95m",step:3},{ev:"logon",user:"sarah.hill",ip:"10.20.4.77",at:"94m"},{ev:"tgs",user:"megan.fisher",ip:"10.20.4.77",service:["svc-sql","svc-shipsync","svc-gantry"],etype:"0x17",at:"71m"},{id:4662,by:"svc-shipsync",at:"52m",data:{ObjectServer:"DS",ObjectType:"domainDNS",ObjectName:"DC=harbourline,DC=lab",OperationType:"Object Access",AccessList:"Control Access",Properties:"{1131f6ad-9c07-11d1-f79f-00c04fc2dcd2} DS-Replication-Get-Changes-All"}}]}},checks:[{id:"desc",title:"Everybody can read the descriptions of all accounts. Which account has its password there?",type:"answer_submitted",prompt:"Logon name",accept:["port.terminal","port terminal"],see:{t:"1. Passwords in plain sight",id:"s-1-passwords-in-plain-sight"},near:[],hints:["Search the descriptions for words such as pw, pass or password.","<code>Get-ADUser -Filter &#39;Description -like &quot;*pw*&quot;&#39; -Properties Description</code>","It is <strong>port.terminal</strong>."],learnHtml:"Lily could type this command on her laptop, and so could somebody who has stolen her password. The field Description is for hints, and people write what they need: passwords.",answer:{v:"port.terminal"},titleHtml:"Everybody can read the descriptions of all accounts. Which account has its password there?"},{id:"clean",title:"Clean up: remove the password from the description, and give this account a new one",type:"simulated_state",condition:"!adLike(port.terminal, Description, /Harbour2024x|pw/i) && pwnew(port.terminal)",see:{t:"1. Passwords in plain sight",id:"s-1-passwords-in-plain-sight"},near:[{k:"if",cond:"!adLike(port.terminal, Description, /pw/i) && !pwnew(port.terminal)",html:"The description is clean, but the old password still works. Set a new one."}],hints:["<code>Set-ADUser port.terminal -Description &quot;Terminal at gate 2&quot;</code>","Then <code>$p = Read-Host &quot;New password&quot; -AsSecureString</code>","And <code>Set-ADAccountPassword port.terminal -Reset -NewPassword $p</code>"],learnHtml:"Two steps, and the second one is the important one. The old password must be considered known, for as long as it has stood there.",answer:{cmds:['Set-ADUser port.terminal -Description "Terminal at gate 2"','$p = Read-Host "New password" -AsSecureString',"Set-ADAccountPassword port.terminal -Reset -NewPassword $p"]},titleHtml:"Clean up: remove the password from the description, and give this account a new one"},{id:"sysvol",title:"Everybody can read SYSVOL, too. An old policy file contains the word `cpassword`. For which user name?",type:"answer_submitted",prompt:"User name",accept:["helpdesk-local"],see:{t:"1. Passwords in plain sight",id:"s-1-passwords-in-plain-sight"},near:[{k:"ans",v:"groups.xml",html:"That is the file. Look into the line for userName."}],hints:["Search all XML files below <code>C:\\Windows\\SYSVOL\\sysvol\\harbourline.lab\\Policies</code>.","<code>Get-ChildItem C:\\Windows\\SYSVOL\\sysvol\\harbourline.lab\\Policies -Recurse -Filter *.xml | Select-String cpassword</code>","The user name is <strong>helpdesk-local</strong>."],learnHtml:"This file is eleven years old. Everybody in the domain can read SYSVOL, and the key for this kind of encryption is public. So the password in it is as good as plain text. (Here it is only a placeholder.)",answer:{v:"helpdesk-local"},titleHtml:"Everybody can read SYSVOL, too. An old policy file contains the word <code>cpassword</code>. For which user name?"},{id:"gpp",title:"Delete the policy `Local Help Desk 2015`, and its file with it",type:"simulated_state",condition:"nogpo(Local Help Desk 2015) && wgone(/C/Windows/SYSVOL/sysvol/harbourline.lab/Policies/{8F3C1A52-77B0-4E19-A2C4-51D0E6B9F713}/Machine/Preferences/Groups/Groups.xml)",see:{t:"1. Passwords in plain sight",id:"s-1-passwords-in-plain-sight"},near:[{k:"if",cond:"gpo(Local Help Desk 2015) && !gplink(Local Help Desk 2015, Workstations)",html:"The link is gone, but the policy and its file still exist. Delete the policy."}],hints:["<code>Get-GPO -All</code> shows its name: Local Help Desk 2015.","<code>Remove-GPO &quot;Local Help Desk 2015&quot;</code>"],learnHtml:"If you delete the policy, its folder disappears from SYSVOL on all domain controllers. The password itself is still set on the old laptops, so it must be changed there. LAPS does that in the next lab.",answer:{cmds:['Remove-GPO "Local Help Desk 2015"']},titleHtml:"Delete the policy <code>Local Help Desk 2015</code>, and its file with it"},{id:"spray",title:"Now the log. This morning, wrong passwords were tried for **many** accounts, one per account. From which address?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.77","::ffff:10.20.4.77"],see:{t:"2. Weak passwords of people: spraying",id:"s-2-weak-passwords-of-people-spraying"},near:[{k:"ans",v:"10.20.4.5",html:"That is DC01 itself. Read the Client Address in the event."}],hints:["Look for event 4771 in the Security log, with Event Viewer or PowerShell.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4771} | Select-Object -First 3 | Format-List</code>","The Client Address is <strong>10.20.4.77</strong>. No computer of the company has this address."],learnHtml:"One failed sign-in means nothing. Twelve accounts, one after the other, three seconds apart, all from the same address: no person does that.",answer:{v:"10.20.4.77"},titleHtml:"Now the log. This morning, wrong passwords were tried for <strong>many</strong> accounts, one per account. From which address?"},{id:"hit",title:"One guess was right. Which account got a ticket (4768) from the same address?",type:"answer_submitted",prompt:"Account",accept:["sarah.hill","sarah hill"],see:{t:"2. Weak passwords of people: spraying",id:"s-2-weak-passwords-of-people-spraying"},near:[{k:"ans",v:"megan.fisher",html:"She comes later in this story. Who got the ticket 4768 from this address?"}],hints:["Event 4768 is a ticket for signing in. There are many of them. Filter for the address.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4768} | Where-Object Message -match &#39;10\\.20\\.4\\.77&#39; | Format-List</code>","It is <strong>sarah.hill</strong>."],learnHtml:"After the failures comes the question that really counts: did it work with anybody? A success from the same address answers it.",answer:{v:"sarah.hill"},titleHtml:"One guess was right. Which account got a ticket (4768) from the same address?"},{id:"react",title:"Give this person a new password",type:"simulated_state",condition:"pwnew(sarah.hill)",see:{t:"2. Weak passwords of people: spraying",id:"s-2-weak-passwords-of-people-spraying"},near:[{k:"if",cond:"adoff(sarah.hill)",html:"Disabling her stops the attacker as well, and also Sarah. Now give her a new password, then enable her again."}],hints:["<code>$p</code> still holds a password, or read a new one.","<code>Set-ADAccountPassword sarah.hill -Reset -NewPassword $p</code>"],learnHtml:"The attacker knows her password. A new one stops the next sign-in. Tickets that he already has work for up to ten hours more, so sign her out everywhere and watch the address.",answer:{cmds:['$p = Read-Host "New password" -AsSecureString',"Set-ADAccountPassword sarah.hill -Reset -NewPassword $p"]},titleHtml:"Give this person a new password"},{id:"roast",title:"Twenty minutes later, somebody asked for service tickets with the old encryption **RC4** (`0x17`). Which account was used?",type:"answer_submitted",prompt:"Account",accept:["megan.fisher","megan.fisher@harbourline.lab","megan fisher"],see:{t:"3. Weak passwords of services: Kerberoasting",id:"s-3-weak-passwords-of-services-kerberoasting"},near:[{k:"ans",v:"svc-sql",html:"That is one of the services for which a ticket was requested. Who asked for it?"}],hints:["Event 4769, and in the text the encryption type 0x17.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4769} | Where-Object Message -match &#39;0x17&#39; | Format-List</code>","It is <strong>megan.fisher</strong>. Her password is known, too."],learnHtml:"Three tickets for three services within three seconds. Megan works on the dock and has never used a database. All normal tickets this morning have the type 0x12.",answer:{v:"megan.fisher"},titleHtml:"Twenty minutes later, somebody asked for service tickets with the old encryption <strong>RC4</strong> (<code>0x17</code>). Which account was used?"},{id:"weak",title:"One of the three services has not changed its password for about four years. Which account?",type:"answer_submitted",prompt:"Account",accept:["svc-gantry"],see:{t:"3. Weak passwords of services: Kerberoasting",id:"s-3-weak-passwords-of-services-kerberoasting"},near:[{k:"ans",v:"krbtgt",html:"This one belongs to Kerberos itself. Which of the three services is it?"}],hints:["Get all accounts with an SPN, with PasswordLastSet, and sort them.","<code>Get-ADUser -Filter &#39;ServicePrincipalName -like &quot;*&quot;&#39; -Properties PasswordLastSet | Sort-Object PasswordLastSet | Select-Object SamAccountName, PasswordLastSet</code>","It is <strong>svc-gantry</strong>."],learnHtml:"The attacker now has three tickets at home and tries passwords. The older the password, the more likely it is short and made by a human.",answer:{v:"svc-gantry"},titleHtml:"One of the three services has not changed its password for about four years. Which account?"},{id:"gantry",title:"The program behind it was switched off long ago. Disable the account, and remove its service principal name",type:"simulated_state",condition:"adoff(svc-gantry) && nospn(svc-gantry)",see:{t:"3. Weak passwords of services: Kerberoasting",id:"s-3-weak-passwords-of-services-kerberoasting"},near:[{k:"if",cond:"adoff(svc-gantry) && !nospn(svc-gantry)",html:"Disabled. Now remove its service principal name with <code>setspn -D</code>."},{k:"if",cond:"noaduser(svc-gantry)",html:"Deleted. It closes the hole, but you lose the evidence. Press Reset, and disable it instead."}],hints:["<code>Disable-ADAccount svc-gantry</code>","The name is removed with <code>setspn -D</code>, first the name, then the account.","<code>setspn -D HTTP/gantry.harbourline.lab svc-gantry</code>"],learnHtml:"Nobody needs it any more, so it is easy: off with it. The two others need new long passwords, or better a managed account, as in lab 13.",answer:{cmds:["Disable-ADAccount svc-gantry","setspn -D HTTP/gantry.harbourline.lab svc-gantry"]},titleHtml:"The program behind it was switched off long ago. Disable the account, and remove its service principal name"},{id:"asrep",title:"For one person in `Staff`, the domain does not ask for pre-authentication. For whom?",type:"answer_submitted",prompt:"Logon name",accept:["harry.cooper","harry cooper"],see:{t:"4. No pre-authentication: AS-REP roasting",id:"s-4-no-pre-authentication-as-rep-roasting"},near:[],hints:["The property is DoesNotRequirePreAuth.","<code>Get-ADUser -Filter &#39;DoesNotRequirePreAuth -eq $true&#39;</code>","It is <strong>harry.cooper</strong>."],learnHtml:"Somebody once set this tick for an old program. For this account, the domain controller sends an encrypted answer to everybody who asks, even to strangers without an account.",answer:{v:"harry.cooper"},titleHtml:"For one person in <code>Staff</code>, the domain does not ask for pre-authentication. For whom?"},{id:"pre",title:"Switch pre-authentication on again for him",type:"simulated_state",condition:"noadflag(harry.cooper, nopre)",see:{t:"4. No pre-authentication: AS-REP roasting",id:"s-4-no-pre-authentication-as-rep-roasting"},near:[{k:"cmd",re:"^set-aduser harry",fl:"i",html:"This setting belongs to another command: <code>Set-ADAccountControl</code>."}],hints:["The command for such settings is <code>Set-ADAccountControl</code>.","<code>Set-ADAccountControl harry.cooper -DoesNotRequirePreAuth $false</code>"],learnHtml:"Nothing modern needs this exception. In the console it is a tick on the tab Account.",answer:{cmds:["Set-ADAccountControl harry.cooper -DoesNotRequirePreAuth $false"]},titleHtml:"Switch pre-authentication on again for him"},{id:"dcsync",title:"Event **4662**: an account asked for all secrets of the domain, as only a domain controller should. Which one?",type:"answer_submitted",prompt:"Account",accept:["svc-shipsync"],see:{t:"6. The right to copy the directory: DCSync",id:"s-6-the-right-to-copy-the-directory-dcsync"},near:[{k:"ans",v:"dc01$",html:"That would be normal. Read the line Account Name below Subject."}],hints:["There is only one event 4662 in the log.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4662} | Format-List</code>","It is <strong>svc-shipsync</strong>."],learnHtml:"This is the loudest alarm of the whole module. A service account asked for the replication of all secrets. Domain controllers do this among themselves, a program for ship manifests never does.",answer:{v:"svc-shipsync"},titleHtml:"Event <strong>4662</strong>: an account asked for all secrets of the domain, as only a domain controller should. Which one?"},{id:"right",title:"Take this right away from it. It stands in the permissions of the domain itself",type:"simulated_state",condition:"noadacl(domain, svc-shipsync)",see:{t:"6. The right to copy the directory: DCSync",id:"s-6-the-right-to-copy-the-directory-dcsync"},near:[{k:"if",cond:"adoff(svc-shipsync)",html:"That stops it for now. But the right is still there, for the day when somebody enables the account again. Remove it."}],hints:["Look at the permissions of the domain: <code>dsacls &quot;DC=harbourline,DC=lab&quot;</code>","<code>/R</code> removes all entries of one account.","<code>dsacls &quot;DC=harbourline,DC=lab&quot; /R svc-shipsync</code>"],learnHtml:"Closing the hole is one line. But the hashes are gone. In real life you now change the password of krbtgt twice, then all passwords of administrators and services, and you call for help from outside.",answer:{cmds:['dsacls "DC=harbourline,DC=lab"','dsacls "DC=harbourline,DC=lab" /R svc-shipsync']},titleHtml:"Take this right away from it. It stands in the permissions of the domain itself"}],flags:[],quiz:[{id:"q1",prompt:"Which rights does an attacker need to list all users, groups and computers of a domain?",options:["Any valid account of the domain","Local administrator on the domain controller or on a file server","A key for the server room","Domain Admin"],correct:0,explanation:"Reading is allowed for Authenticated Users. So one caught password of any clerk is enough for a complete map.",promptHtml:"Which rights does an attacker need to list all users, groups and computers of a domain?",optionsHtml:["Any valid account of the domain","Local administrator on the domain controller or on a file server","A key for the server room","Domain Admin"],explHtml:"Reading is allowed for Authenticated Users. So one caught password of any clerk is enough for a complete map."},{id:"q2",prompt:"How does password **spraying** differ from ordinary guessing?",options:["It tries one frequent password with many accounts, so that nobody is locked out","It tries every possible password with one account until it is locked","It uses only passwords of administrators","It works only with wireless networks"],correct:0,explanation:"The lockout counts per account. Look for many accounts and one address, not for many failures of one account.",promptHtml:"How does password <strong>spraying</strong> differ from ordinary guessing?",optionsHtml:["It tries one frequent password with many accounts, so that nobody is locked out","It tries every possible password with one account until it is locked","It uses only passwords of administrators","It works only with wireless networks"],explHtml:"The lockout counts per account. Look for many accounts and one address, not for many failures of one account."},{id:"q3",prompt:"Why is Kerberoasting so quiet?",options:["It happens only at night","It deletes the log afterwards, together with all failed sign-ins of the last day","It needs no network and no account","The domain controller only sees ordinary ticket requests. The guessing happens elsewhere"],correct:3,explanation:"There are no failed sign-ins. The signs are many different services in a short time, and the old encryption type 0x17.",promptHtml:"Why is Kerberoasting so quiet?",optionsHtml:["It happens only at night","It deletes the log afterwards, together with all failed sign-ins of the last day","It needs no network and no account","The domain controller only sees ordinary ticket requests. The guessing happens elsewhere"],explHtml:"There are no failed sign-ins. The signs are many different services in a short time, and the old encryption type 0x17."},{id:"q4",prompt:"What is a **DCSync**?",options:["A cable between two domain controllers in the same rack","The normal synchronisation of the clocks","A backup program of Microsoft that copies the directory to the cloud every night","Somebody pretends to be a domain controller and lets the hashes be sent to him"],correct:3,explanation:"It needs the right Replicating Directory Changes All. So check who has it at the top of the domain.",promptHtml:"What is a <strong>DCSync</strong>?",optionsHtml:["A cable between two domain controllers in the same rack","The normal synchronisation of the clocks","A backup program of Microsoft that copies the directory to the cloud every night","Somebody pretends to be a domain controller and lets the hashes be sent to him"],explHtml:"It needs the right Replicating Directory Changes All. So check who has it at the top of the domain."},{id:"q5",prompt:"What helps against nearly all attacks of this lab at once?",options:["A darker wallpaper","Renaming all administrators once a month, and a new name for all domain controllers once every year","Long random passwords for services, MFA or strong passwords for people, and few powerful rights","Renaming the domain"],correct:2,explanation:"Most of them live from weak passwords, old settings and forgotten rights. All three can be found with a few lines of PowerShell.",promptHtml:"What helps against nearly all attacks of this lab at once?",optionsHtml:["A darker wallpaper","Renaming all administrators once a month, and a new name for all domain controllers once every year","Long random passwords for services, MFA or strong passwords for people, and few powerful rights","Renaming the domain"],explHtml:"Most of them live from weak passwords, old settings and forgotten rights. All three can be found with a few lines of PowerShell."}],groups:[{title:"What everybody can read",checks:["desc","clean","sysvol","gpp"]},{title:"A noisy morning",checks:["spray","hit","react"]},{title:"Quiet requests",checks:["roast","weak","gantry","asrep","pre"]},{title:"The crown jewels",checks:["dcsync","right"]}],walk:`<ol>
<li><code>Get-ADUser -Filter &#39;Description -like &quot;*pw*&quot;&#39; -Properties Description</code>: port.terminal</li>
<li><code>Set-ADUser port.terminal -Description &quot;Terminal at gate 2&quot;</code>, then a new password</li>
<li>Search SYSVOL for cpassword: helpdesk-local</li>
<li><code>Remove-GPO &quot;Local Help Desk 2015&quot;</code></li>
<li>4771: 10.20.4.77</li>
<li>4768 from this address: sarah.hill</li>
<li>New password for sarah.hill</li>
<li>4769 with 0x17: megan.fisher</li>
<li>PasswordLastSet: svc-gantry</li>
<li><code>Disable-ADAccount svc-gantry</code>, <code>setspn -D HTTP/gantry.harbourline.lab svc-gantry</code></li>
<li><code>Get-ADUser -Filter &#39;DoesNotRequirePreAuth -eq $true&#39;</code>: harry.cooper</li>
<li><code>Set-ADAccountControl harry.cooper -DoesNotRequirePreAuth $false</code></li>
<li>4662: svc-shipsync</li>
<li><code>dsacls &quot;DC=harbourline,DC=lab&quot; /R svc-shipsync</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What anybody with one account can see in a directory</li>
<li>The six weak spots that attackers check first</li>
<li>Which traces they leave on the domain controller</li>
<li>How to close each of them</li>
</ul>
<p><strong>Permission first.</strong> Looking for weak spots is allowed only in systems that belong to you, or whose owner has agreed in writing. In this lab you are the administrator of an invented company. This lab explains what each attack is, how you see it and how you close it. It does not show attack tools.</p>
<h2 id="s-the-way-through-a-domain">The way through a domain</h2>
<p>Break-ins into companies look alike:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>What happens</th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td>1. A foot in the door</td>
<td>One ordinary account or computer</td>
<td>A false mail, a guessed password</td>
</tr>
<tr>
<td>2. Look around</td>
<td>Read the directory</td>
<td>Who is powerful? Where are they signed in?</td>
</tr>
<tr>
<td>3. More rights</td>
<td>Use a weak spot</td>
<td>A service account with a weak password</td>
</tr>
<tr>
<td>4. Move on</td>
<td>From computer to computer</td>
<td>A stolen hash of a local administrator</td>
</tr>
<tr>
<td>5. The whole domain</td>
<td>Domain Admin</td>
<td>All hashes, all computers</td>
</tr>
<tr>
<td>6. The aim</td>
<td>Steal, encrypt, blackmail</td>
<td></td>
</tr>
</tbody></table></div>
<p>Between step 1 and step 5 there are often only some hours or days. Each step leaves traces, and each one can be stopped.</p>
<h2 id="s-reading-is-free">Reading is free</h2>
<p>Every account of the domain may read almost the whole directory. That is how it was designed. Attackers collect everything and let a program draw the <strong>attack paths</strong>: this person is in that group, which has that right over this computer, where that administrator is signed in.</p>
<p>You cannot forbid the reading. But you can take care that there is nothing interesting to read.</p>
<h2 id="s-six-weak-spots">Six weak spots</h2>
<h3 id="s-1-passwords-in-plain-sight">1. Passwords in plain sight</h3>
<p>In descriptions of accounts, in scripts, on file shares. And in SYSVOL: until 2014, Group Policy Preferences could set the password of a local account. It stood in files such as <code>Groups.xml</code>, in the field <code>cpassword</code>, encrypted with a key that Microsoft itself had published in its documentation. The update MS14-025 stopped new ones, but it did not delete the old files.</p>
<ul>
<li><strong>Find:</strong> <code>Get-ADUser -Filter &#39;Description -like &quot;*pw*&quot;&#39;</code>, and search SYSVOL for <code>cpassword</code>.</li>
<li><strong>Close:</strong> delete the policy, change the password. Use LAPS for local administrators.</li>
</ul>
<h3 id="s-2-weak-passwords-of-people-spraying">2. Weak passwords of people: spraying</h3>
<p><strong>Password spraying</strong> tries one frequent password, such as Autumn2026!, with every account. Each account sees only one failure, so nobody is locked.</p>
<ul>
<li><strong>See:</strong> event <strong>4771</strong> with code <code>0x18</code> (or 4776, 4625) for many accounts from <strong>one address</strong> in a short time. Then a <strong>4768</strong> with result <code>0x0</code> from the same address: that was a hit.</li>
<li><strong>Close:</strong> longer passwords, a list of forbidden words, MFA at all doors to the outside.</li>
</ul>
<h3 id="s-3-weak-passwords-of-services-kerberoasting">3. Weak passwords of services: Kerberoasting</h3>
<p>Any user may ask for a ticket for any service (SPN). The ticket is encrypted with a key from the password of the service account, and can be attacked at home.</p>
<ul>
<li><strong>See:</strong> event <strong>4769</strong> for several different services in seconds, by one user, often with encryption type <code>0x17</code> (RC4).</li>
<li><strong>Close:</strong> gMSA, or 25 random characters. Switch off RC4 for the account. Remove SPNs that nobody uses.</li>
</ul>
<h3 id="s-4-no-pre-authentication-as-rep-roasting">4. No pre-authentication: AS-REP roasting</h3>
<p>The setting <strong>Do not require Kerberos preauthentication</strong> is a relic. With it, the domain controller answers everybody who asks, without a proof. The answer can again be attacked at home. The attacker does not even need an account.</p>
<ul>
<li><strong>See:</strong> event <strong>4768</strong> with Pre-Authentication Type <code>0</code>.</li>
<li><strong>Find:</strong> <code>Get-ADUser -Filter &#39;DoesNotRequirePreAuth -eq $true&#39;</code></li>
<li><strong>Close:</strong> <code>Set-ADAccountControl harry.cooper -DoesNotRequirePreAuth $false</code></li>
</ul>
<h3 id="s-5-rights-that-are-too-wide">5. Rights that are too wide</h3>
<p>Full control over an OU, the right to change the members of a group, or nested groups. You found some in the labs before.</p>
<ul>
<li><strong>See:</strong> event <strong>5136</strong> (an object was changed) if this audit is switched on, 4728 and 4732 for groups, 4724 for a password reset.</li>
<li><strong>Close:</strong> remove the entry.</li>
</ul>
<h3 id="s-6-the-right-to-copy-the-directory-dcsync">6. The right to copy the directory: DCSync</h3>
<p>Domain controllers copy hashes from each other. The right for it is called <strong>Replicating Directory Changes All</strong> and stands in the permissions of the domain object. Whoever has it can pretend to be a domain controller and ask for the hash of every account, also the one of <code>krbtgt</code>.</p>
<ul>
<li><strong>See:</strong> event <strong>4662</strong> with the number <code>1131f6ad-9c07-11d1-f79f-00c04fc2dcd2</code>, from an account that is <strong>not</strong> a domain controller.</li>
<li><strong>Find:</strong> <code>dsacls &quot;DC=harbourline,DC=lab&quot;</code>. Only domain controllers, administrators and the account of Entra Connect should be there.</li>
<li><strong>Close:</strong> <code>dsacls &quot;DC=harbourline,DC=lab&quot; /R account</code></li>
</ul>
<p>With the hash of <code>krbtgt</code> an attacker can write his own TGTs, for any name and any time. This is a <strong>golden ticket</strong>. Then you must change the password of krbtgt <strong>twice</strong>, with a pause between.</p>
<h2 id="s-read-the-traces">Read the traces</h2>
<pre><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4771} | Select-Object -First 3 | Format-List
Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4768} | Where-Object Message -match &#39;10\\.20\\.4\\.77&#39;
Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4769} | Where-Object Message -match &#39;0x17&#39;
</code></pre>
<p>Three questions help: Is it the right <strong>time</strong> for this person? Is it the right <strong>computer</strong>? Does she normally do this?</p>
<p>One domain controller sees only its own events. So collect the logs of all of them in one place, a <strong>SIEM</strong>, and keep them there: a clever attacker clears the log of the server (event 1102).</p>
<p>One more trick, for defenders: a <strong>honey account</strong>. It looks attractive, for example an old service with an SPN, and nobody uses it. Whoever asks for a ticket for it is certainly not a colleague.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1558/" target="_blank" rel="noopener noreferrer">ATT&amp;CK: Steal or Forge Kerberos Tickets</a></li>
<li><a href="https://attack.mitre.org/techniques/T1003/006/" target="_blank" rel="noopener noreferrer">ATT&amp;CK: DCSync</a></li>
<li><a href="https://support.microsoft.com/en-us/topic/ms14-025-vulnerability-in-group-policy-preferences-could-allow-elevation-of-privilege-may-13-2014-60734e15-af79-26ca-ea53-8cd617073c30" target="_blank" rel="noopener noreferrer">MS14-025: passwords in Group Policy Preferences</a></li>
<li><a href="https://www.cyber.gov.au/business-government/detecting-responding-to-threats/detecting-and-mitigating-active-directory-compromises" target="_blank" rel="noopener noreferrer">Detecting and mitigating Active Directory compromises, ASD and partners</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"17-protect-the-domain",title:"Protect the domain",summary:"Put the powerful accounts behind their own walls. Tiers, Protected Users, stricter passwords, Windows LAPS, and a log that sees what matters.",track:"core",difficulty:"advanced",estimated_minutes:55,tags:["active directory","hardening","tiering","laps","protected users","auditing"],objectives:["Explain the tier model","Protect administration accounts","Switch on Windows LAPS and read a password","Audit changes in the directory"],standards:{nist:["SP 800-53 AC-6","SP 800-53 IA-5","SP 800-53 AU-12","SP 800-207"],mitre_attack:["T1078.002","T1003.001","T1550.002"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["psadmin","gpmc","gpedit","aduc","ws12","guide"],open:["gpmc"],notify:{title:"From Mary",body:"After what you showed me yesterday I did not sleep well. Please close the doors. And start with me: why am I a Domain Admin?"},ad:{groups:{"Domain Admins":{members:["mary.oakley"]}},computers:{FILES01:{x:{deleg:!0}}},gpos:{"Default Domain Policy":{set:{"pw.min":12,"lock.n":10,"lock.dur":15,"lock.win":15}}},ws:{}}},checks:[{id:"mary",title:"`mary.oakley` is an everyday account with mail and web. Take it out of `Domain Admins`",type:"simulated_state",condition:"noadmember(Domain Admins, mary.oakley)",see:{t:"Few and strong",id:"s-few-and-strong"},near:[{k:"if",cond:"adoff(mary.oakley)",html:"She still works here! Enable her account, and only take away the group."}],hints:["<code>Remove-ADGroupMember</code>, the group, the member.","<code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members mary.oakley</code>, and confirm with Y."],learnHtml:"Mary runs the company, but her account does not run the domain. She reads mails and opens attachments all day. If one of them is bad, it must not have the keys to everything.",answer:{cmds:['Remove-ADGroupMember "Domain Admins" -Members mary.oakley']},titleHtml:"<code>mary.oakley</code> is an everyday account with mail and web. Take it out of <code>Domain Admins</code>"},{id:"prot",title:"Put your administration account `martin.adm` into the group `Protected Users`",type:"simulated_state",condition:"admember(Protected Users, martin.adm)",see:{t:"Few and strong",id:"s-few-and-strong"},near:[{k:"if",cond:"admember(Protected Users, martin.olson)",html:"That is your everyday account. The powerful one is <code>martin.adm</code>."},{k:"if",cond:"admember(Protected Users, svc-sql) || admember(Protected Users, svc-backup)",html:"Services do not work with these limits. Take them out again."}],hints:["The group exists already in every domain.","<code>Add-ADGroupMember &quot;Protected Users&quot; -Members martin.adm</code>"],learnHtml:"From the next sign-in, your administration account cannot be used with NTLM or RC4 any more, and its ticket lives only four hours. Some old tools stop working. Better they than the domain.",answer:{cmds:['Add-ADGroupMember "Protected Users" -Members martin.adm']},titleHtml:"Put your administration account <code>martin.adm</code> into the group <code>Protected Users</code>"},{id:"deleg",title:"One computer is **trusted for delegation** to any service, although it is no domain controller. Which one?",type:"answer_submitted",prompt:"Name",accept:["files01","files01$"],see:{t:"Few and strong",id:"s-few-and-strong"},near:[{k:"ans",v:"dc01",html:"Domain controllers have this by nature. Which other computer is in the list?"}],hints:["The property is TrustedForDelegation.","<code>Get-ADComputer -Filter &#39;TrustedForDelegation -eq $true&#39;</code> also lists the domain controllers. That is normal.","The other one is <strong>FILES01</strong>."],learnHtml:"If you open a folder on such a server, it receives a copy of your TGT, and could go to any other server in your name. The program that needed it is gone, and the setting has stayed.",answer:{v:"files01"},titleHtml:"One computer is <strong>trusted for delegation</strong> to any service, although it is no domain controller. Which one?"},{id:"nodeleg",title:"Switch this off",type:"simulated_state",condition:"noadflag(FILES01$, deleg)",see:{t:"Few and strong",id:"s-few-and-strong"},near:[],hints:["<code>Set-ADComputer</code> has an option with the same name as the property.","<code>Set-ADComputer FILES01 -TrustedForDelegation $false</code>"],learnHtml:"From now on FILES01 can prove who you are, but it cannot go anywhere in your name. In the console it is the tab Delegation of the computer.",answer:{cmds:["Set-ADComputer FILES01 -TrustedForDelegation $false"]},titleHtml:"Switch this off"},{id:"pso",title:"Administrators need longer passwords. Create the fine-grained password policy `PSO-Admins`: precedence 10, at least **16** characters, for the group `Domain Admins`",type:"simulated_state",condition:"pso(PSO-Admins, min, >=16) && psofor(martin.adm, PSO-Admins)",see:{t:"Different password rules",id:"s-different-password-rules"},near:[{k:"if",cond:"pso(PSO-Admins) && !psofor(martin.adm, PSO-Admins)",html:"The rules exist, but they count for nobody yet. Add the group with <code>Add-ADFineGrainedPasswordPolicySubject</code>."},{k:"if",cond:"pso(PSO-Admins, min, <16)",html:"Too short. <code>Set-ADFineGrainedPasswordPolicy PSO-Admins -MinPasswordLength 16</code>"}],hints:["<code>New-ADFineGrainedPasswordPolicy PSO-Admins -Precedence 10 -MinPasswordLength 16 -LockoutThreshold 10</code>","<code>Add-ADFineGrainedPasswordPolicySubject PSO-Admins -Subjects &quot;Domain Admins&quot;</code>","Check it with <code>Get-ADUserResultantPasswordPolicy martin.adm</code>."],learnHtml:"Twelve characters for everybody, sixteen for those who can delete the company. Two commands: make the rules, then say for whom.",answer:{cmds:["New-ADFineGrainedPasswordPolicy PSO-Admins -Precedence 10 -MinPasswordLength 16 -LockoutThreshold 10",'Add-ADFineGrainedPasswordPolicySubject PSO-Admins -Subjects "Domain Admins"']},titleHtml:"Administrators need longer passwords. Create the fine-grained password policy <code>PSO-Admins</code>: precedence 10, at least <strong>16</strong> characters, for the group <code>Domain Admins</code>"},{id:"tier",title:"Create the GPO `Tier Rule` and link it to `Workstations`. It must **deny Domain Admins the local logon** there",detail:"Computer Configuration, Policies, Windows Settings, Security Settings, Local Policies, User Rights Assignment, Deny log on locally.",type:"simulated_state",condition:"gpset(Tier Rule, r.nolocal, Domain Admins) && gplink(Tier Rule, Workstations)",see:{t:"Tiers",id:"s-tiers"},near:[{k:"if",cond:"gpset(Tier Rule, r.nolocal, Domain Admins) && !gplink(Tier Rule, Workstations)",html:"The setting is right. Now link the GPO to the OU Workstations."},{k:"if",cond:"gplink(Tier Rule, Domain Controllers) || gplink(Tier Rule, domain)",html:"Careful! This way you lock the administrators out of the domain controllers. Remove this link, and use Workstations."},{k:"if",cond:"gpset(Tier Rule, r.local)",html:"That is Allow log on locally. You need the one that begins with Deny."}],hints:["In Group Policy Management: right-click the OU <strong>Workstations</strong>, <strong>Create a GPO in this domain, and Link it here...</strong>, with the name <code>Tier Rule</code>.","<strong>Edit...</strong> it, and type <code>Deny log on</code> into the search field. Open <strong>Deny log on locally</strong>.","<strong>Add User or Group...</strong>, <code>Domain Admins</code>. The better rule contains Remote Desktop, too."],learnHtml:"A rule on paper is broken on the first stressful day. A rule in a policy is not. From now on a Domain Admin cannot sign in on a laptop, even if he wants to.",answer:{steps:["<strong>Add User or Group...</strong>, <code>Domain Admins</code>.","The better rule contains Remote Desktop, too."]},titleHtml:"Create the GPO <code>Tier Rule</code> and link it to <code>Workstations</code>. It must <strong>deny Domain Admins the local logon</strong> there",detailHtml:"Computer Configuration, Policies, Windows Settings, Security Settings, Local Policies, User Rights Assignment, Deny log on locally."},{id:"try",title:"Test it: sign in on WS-12 as `martin.adm`, password `Bollard-Compass-61!`. Windows must refuse",type:"simulated_state",condition:"logon-failed == right",see:{t:"Tiers",id:"s-tiers"},near:[{k:"if",cond:"wsuser(martin.adm)",html:"You are in, so the rule does not work yet. Check the GPO, sign out, and try again."}],hints:["Open <strong>Remote Desktop</strong>. The sign-in screen of WS-12 is waiting.","Name <code>martin.adm</code>, password <code>Bollard-Compass-61!</code>","The message must say: The sign-in method you&#39;re trying to use isn&#39;t allowed."],learnHtml:"Always test a rule from the side that should be stopped. Your password is right, and Windows still says no.",answer:{steps:["The message must say: The sign-in method you&#39;re trying to use isn&#39;t allowed."]},titleHtml:"Test it: sign in on WS-12 as <code>martin.adm</code>, password <code>Bollard-Compass-61!</code>. Windows must refuse"},{id:"ou",title:"Now LAPS. Allow the computers in `Workstations` to write their own password into the directory",type:"simulated_state",condition:"lapsou(Workstations)",see:{t:"Windows LAPS",id:"s-windows-laps"},near:[],hints:["The command begins with <code>Set-LapsADComputerSelf</code>. Press Tab.","<code>Set-LapsADComputerSelfPermission -Identity Workstations</code>"],learnHtml:"The computers write their password into their own object. Normally they may not do that. This command gives them the right, and only for this one attribute.",answer:{cmds:["Set-LapsADComputerSelfPermission -Identity Workstations"]},titleHtml:"Now LAPS. Allow the computers in <code>Workstations</code> to write their own password into the directory"},{id:"laps",title:"Switch LAPS on in the policy `Workstation Baseline`: the backup directory is **Active Directory**",type:"simulated_state",condition:"gpset(Workstation Baseline, t.lapsdir, Enabled)",see:{t:"Windows LAPS",id:"s-windows-laps"},near:[],hints:["Edit <strong>Workstation Baseline</strong>, and search for <code>backup directory</code>.","Enabled, and as the backup directory: Active Directory.","In PowerShell: <code>Set-GPRegistryValue &quot;Workstation Baseline&quot; -Key &quot;HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\LAPS&quot; -ValueName BackupDirectory -Type DWord -Value 2</code>"],learnHtml:"Now the order to all workstations: take care of your administrator password, and put it into Active Directory.",answer:{cmds:['Set-GPRegistryValue "Workstation Baseline" -Key "HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\LAPS" -ValueName BackupDirectory -Type DWord -Value 2']},titleHtml:"Switch LAPS on in the policy <code>Workstation Baseline</code>: the backup directory is <strong>Active Directory</strong>"},{id:"got",title:"Refresh the policies of WS-12, so that it stores its first password",type:"simulated_state",condition:"haslaps(WS-12)",see:{t:"Windows LAPS",id:"s-windows-laps"},near:[{k:"if",cond:"gpset(Workstation Baseline, t.lapsdir, Enabled) && !lapsou(Workstations)",html:"The policy is there, but the computers may not write yet. <code>Set-LapsADComputerSelfPermission -Identity Workstations</code>"}],hints:["You can start the refresh from here: <code>Invoke-GPUpdate</code>","<code>Invoke-GPUpdate -Computer WS-12</code>"],learnHtml:"The laptop reads the policy, thinks of a password, sets it for the local Administrator, and stores it. All of that takes a second.",answer:{cmds:["Invoke-GPUpdate -Computer WS-12"]},titleHtml:"Refresh the policies of WS-12, so that it stores its first password"},{id:"read",title:"Read the password of the local administrator of WS-12 from the directory",type:"simulated_state",condition:"laps-read == WS-12",see:{t:"Windows LAPS",id:"s-windows-laps"},near:[],hints:["In the console: the tab LAPS of WS-12. In PowerShell: <code>Get-LapsADPassword</code>.","Without <code>-AsPlainText</code> you see only that there is one.","<code>Get-LapsADPassword WS-12 -AsPlainText</code>"],learnHtml:"Fourteen random characters, only for this one laptop, and in 30 days it will be another one. If somebody steals it, he has one laptop, not sixty.",answer:{cmds:["Get-LapsADPassword WS-12 -AsPlainText"]},titleHtml:"Read the password of the local administrator of WS-12 from the directory"},{id:"audit",title:"The log is blind for changes of objects. In the **Default Domain Controllers Policy**, audit **Directory Service Changes** for Success",type:"simulated_state",condition:"gpset(Default Domain Controllers Policy, au.Directory Service Changes, Success) || gpset(Default Domain Controllers Policy, au.Directory Service Changes, Success, Failure)",see:{t:"A log that sees",id:"s-a-log-that-sees"},near:[{k:"if",cond:"gpset(Workstation Baseline, au.Directory Service Changes) || gpset(Default Domain Policy, au.Directory Service Changes)",html:"These events happen on the domain controllers. Set it in the Default Domain Controllers Policy."},{k:"if",cond:"gpset(Default Domain Controllers Policy, au.Directory Service Access)",html:"That is the neighbour. The one that you need ends with Changes."}],hints:["In Group Policy Management: OU Domain Controllers, right-click the <strong>Default Domain Controllers Policy</strong>, <strong>Edit...</strong>","Search for <code>Directory Service Changes</code>. The place is Advanced Audit Policy Configuration, Audit Policies, DS Access.","Tick <strong>Configure the following audit events</strong> and <strong>Success</strong>, then OK."],learnHtml:"At the moment, somebody could change a policy or the permissions of an OU, and the log would say nothing. With this setting it writes who changed which attribute: event 5136.",answer:{steps:["Tick <strong>Configure the following audit events</strong> and <strong>Success</strong>, then OK."]},titleHtml:"The log is blind for changes of objects. In the <strong>Default Domain Controllers Policy</strong>, audit <strong>Directory Service Changes</strong> for Success"},{id:"krb",title:"How many days ago was the password of `krbtgt` changed?",type:"answer_submitted",prompt:"Days",accept:["95","95 days"],see:{t:"Ready for the worst day",id:"s-ready-for-the-worst-day"},near:[],hints:["<code>Get-ADUser krbtgt -Properties PasswordLastSet</code>","Let PowerShell do the subtraction: <code>((Get-Date) - (Get-ADUser krbtgt -Properties PasswordLastSet).PasswordLastSet).Days</code>","It was <strong>95</strong> days ago."],learnHtml:"The key of this account seals every ticket. If it was stolen last year and never changed, the thief can still write tickets. 95 days are good. In many domains the answer is: ten years.",answer:{v:"95"},titleHtml:"How many days ago was the password of <code>krbtgt</code> changed?"}],flags:[],quiz:[{id:"q1",prompt:"What is the main rule of the tier model?",options:["Workstations are more important than servers","Every administrator needs three computers","Only the oldest administrator may use the domain controller","Accounts of a higher tier never sign in on systems of a lower tier"],correct:3,explanation:"Whoever controls a computer can steal what is in its memory. So a Domain Admin must never sign in on an ordinary laptop.",promptHtml:"What is the main rule of the tier model?",optionsHtml:["Workstations are more important than servers","Every administrator needs three computers","Only the oldest administrator may use the domain controller","Accounts of a higher tier never sign in on systems of a lower tier"],explHtml:"Whoever controls a computer can steal what is in its memory. So a Domain Admin must never sign in on an ordinary laptop."},{id:"q2",prompt:"What problem does LAPS solve?",options:["The missing backup of the file server and of the domain controllers","The same local administrator password on every computer","Slow sign-ins in the morning","Forgotten passwords of the staff"],correct:1,explanation:"With one common password, one hacked laptop opens all the others. LAPS gives each one its own, and changes it.",promptHtml:"What problem does LAPS solve?",optionsHtml:["The missing backup of the file server and of the domain controllers","The same local administrator password on every computer","Slow sign-ins in the morning","Forgotten passwords of the staff"],explHtml:"With one common password, one hacked laptop opens all the others. LAPS gives each one its own, and changes it."},{id:"q3",prompt:"Which effect does **Protected Users** have on a member?",options:["The account cannot be deleted","Its password never expires, and it cannot be guessed any more","No NTLM, no RC4, no delegation, and a TGT of only four hours","It may be used only on Mondays"],correct:2,explanation:"Good for administration accounts. Never put services or computers into it, they would stop working.",promptHtml:"Which effect does <strong>Protected Users</strong> have on a member?",optionsHtml:["The account cannot be deleted","Its password never expires, and it cannot be guessed any more","No NTLM, no RC4, no delegation, and a TGT of only four hours","It may be used only on Mondays"],explHtml:"Good for administration accounts. Never put services or computers into it, they would stop working."},{id:"q4",prompt:"What is **unconstrained delegation**?",options:["A right to change all policies of the domain, given to a group without a time limit","A server keeps the tickets of everybody who connects, and can act in their name","The permission to work from home without a VPN connection","A group without members"],correct:1,explanation:"If an administrator connects to such a server, his TGT is in its memory. Only domain controllers should have this setting.",promptHtml:"What is <strong>unconstrained delegation</strong>?",optionsHtml:["A right to change all policies of the domain, given to a group without a time limit","A server keeps the tickets of everybody who connects, and can act in their name","The permission to work from home without a VPN connection","A group without members"],explHtml:"If an administrator connects to such a server, his TGT is in its memory. Only domain controllers should have this setting."},{id:"q5",prompt:"Where should the logs of the domain controllers be kept?",options:["Printed on paper in a locked room","Only on the domain controller","Also on another system that an intruder in the domain cannot change","Nowhere, because they contain personal data and must be deleted every evening"],correct:2,explanation:"Whoever owns the domain controller can clear its log. A copy that has left the server at once stays.",promptHtml:"Where should the logs of the domain controllers be kept?",optionsHtml:["Printed on paper in a locked room","Only on the domain controller","Also on another system that an intruder in the domain cannot change","Nowhere, because they contain personal data and must be deleted every evening"],explHtml:"Whoever owns the domain controller can clear its log. A copy that has left the server at once stays."}],groups:[{title:"Few and strong",checks:["mary","prot","deleg","nodeleg","pso"]},{title:"A wall between the tiers",checks:["tier","try"]},{title:"One password for each computer",checks:["ou","laps","got","read"]},{title:"Eyes open",checks:["audit","krb"]}],walk:`<ol>
<li><code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members mary.oakley</code></li>
<li><code>Add-ADGroupMember &quot;Protected Users&quot; -Members martin.adm</code></li>
<li><code>Get-ADComputer -Filter &#39;TrustedForDelegation -eq $true&#39;</code>: FILES01</li>
<li><code>Set-ADComputer FILES01 -TrustedForDelegation $false</code></li>
<li><code>New-ADFineGrainedPasswordPolicy PSO-Admins ...</code>, <code>Add-ADFineGrainedPasswordPolicySubject ...</code></li>
<li>GPO Tier Rule at Workstations: Deny log on locally: Domain Admins</li>
<li>WS-12: sign in as martin.adm: refused</li>
<li><code>Set-LapsADComputerSelfPermission -Identity Workstations</code></li>
<li>Edit Workstation Baseline: Configure password backup directory, Active Directory</li>
<li><code>Invoke-GPUpdate -Computer WS-12</code></li>
<li><code>Get-LapsADPassword WS-12 -AsPlainText</code></li>
<li>Default Domain Controllers Policy: Audit Directory Service Changes</li>
<li><code>Get-ADUser krbtgt -Properties PasswordLastSet</code>: 95 days</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why administrators need several accounts, and what tiers are</li>
<li>How Protected Users and fine-grained password policies work</li>
<li>What Windows LAPS does, and how to switch it on</li>
<li>What to log, and how to be ready for the worst day</li>
</ul>
<h2 id="s-what-you-defend-against">What you defend against</h2>
<p>Most attacks do not break Active Directory. They <strong>collect</strong> passwords, hashes and tickets that somebody has left somewhere. When you sign in at a computer, traces of your account stay in its memory. Whoever is administrator there can take them.</p>
<p>So the question is: <strong>who signs in where?</strong></p>
<h2 id="s-tiers">Tiers</h2>
<p>Sort everything by its power:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Tier</th>
<th>Contains</th>
<th>Who works there</th>
</tr>
</thead>
<tbody><tr>
<td><strong>0</strong></td>
<td>Domain controllers, Entra Connect, the certificate authority, backups of them, Domain Admins</td>
<td>Two or three people</td>
</tr>
<tr>
<td><strong>1</strong></td>
<td>Servers and applications</td>
<td>Server administrators</td>
</tr>
<tr>
<td><strong>2</strong></td>
<td>Workstations, telephones, users</td>
<td>Help desk</td>
</tr>
</tbody></table></div>
<p><strong>The rule: an account never signs in on a lower tier.</strong> A Domain Admin account does not touch a laptop, not even for two minutes, not even to help the boss.</p>
<p>Martin therefore has several accounts:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Account</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td><code>martin.olson</code></td>
<td>Mail, web, documents. No rights at all</td>
</tr>
<tr>
<td><code>martin.adm</code></td>
<td>Only the domain controllers</td>
</tr>
</tbody></table></div>
<p>He works on tier 0 from a special, clean computer, a <strong>privileged access workstation</strong> (PAW).</p>
<p>You enforce the rule with a policy for workstations and servers: <strong>Deny log on locally</strong>, <strong>Deny log on through Remote Desktop Services</strong>, and also as a service and as a batch job, for Domain Admins. Do <strong>not</strong> link such a policy to the domain controllers. Otherwise you lock yourself out.</p>
<h2 id="s-few-and-strong">Few and strong</h2>
<ul>
<li>Domain Admins has two or three members, plus the built-in Administrator. Its password lies in the safe.</li>
<li><strong>Enterprise Admins</strong> and <strong>Schema Admins</strong> are empty until you need them.</li>
<li>For everything else, delegate, as in lab 7.</li>
</ul>
<p><strong>Protected Users</strong> is a group with built-in effects. For its members:</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody><tr>
<td>NTLM</td>
<td>is not possible any more</td>
</tr>
<tr>
<td>Kerberos</td>
<td>only with AES, no RC4</td>
</tr>
<tr>
<td>Delegation</td>
<td>is not possible</td>
</tr>
<tr>
<td>TGT</td>
<td>lives 4 hours instead of 10</td>
</tr>
<tr>
<td>Remembered password on the computer</td>
<td>none. So no sign-in without a domain controller</td>
</tr>
</tbody></table></div>
<p>Add your administration accounts, one after the other, and test. Never add accounts of services or computers.</p>
<p><strong>Unconstrained delegation</strong> lets a server act in the name of everybody who connects to it. It is needed almost never today. Only domain controllers have it by nature:</p>
<pre><code>Get-ADComputer -Filter &#39;TrustedForDelegation -eq $true&#39;
Set-ADComputer FILES01 -TrustedForDelegation $false
</code></pre>
<h2 id="s-different-password-rules">Different password rules</h2>
<p>The rules in the Default Domain Policy count for all. For administrators you want more. A <strong>fine-grained password policy</strong> (PSO) counts for one group:</p>
<pre><code>New-ADFineGrainedPasswordPolicy PSO-Admins -Precedence 10 -MinPasswordLength 16 -LockoutThreshold 10
Add-ADFineGrainedPasswordPolicySubject PSO-Admins -Subjects &quot;Domain Admins&quot;
Get-ADUserResultantPasswordPolicy martin.adm
</code></pre>
<p>If several reach one person, the one with the <strong>smallest</strong> precedence number wins. It works for users and for <strong>global</strong> groups, not for OUs.</p>
<h2 id="s-windows-laps">Windows LAPS</h2>
<p>Every computer has a local administrator. If it was installed from the same image everywhere, the password is the same everywhere. One hacked laptop then opens all others. This is the classic way from tier 2 to everything.</p>
<p><strong>LAPS</strong> (Local Administrator Password Solution) gives each computer its own random password, changes it by itself, and stores it in the computer object in Active Directory, encrypted. Only the people whom you allow can read it. It has been a part of Windows since April 2023. (The old separate program is called legacy LAPS.)</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>1. Extend the schema, once</td>
<td><code>Update-LapsADSchema</code> (already done here)</td>
</tr>
<tr>
<td>2. Allow the computers to write their own password</td>
<td><code>Set-LapsADComputerSelfPermission -Identity Workstations</code></td>
</tr>
<tr>
<td>3. Allow the help desk to read it, if you like</td>
<td><code>Set-LapsADReadPasswordPermission -Identity Workstations -AllowedPrincipals GG-HelpDesk</code></td>
</tr>
<tr>
<td>4. The policy</td>
<td>Administrative Templates, System, LAPS: <strong>Configure password backup directory</strong>: Active Directory</td>
</tr>
<tr>
<td>5. Read one</td>
<td><code>Get-LapsADPassword WS-12 -AsPlainText</code></td>
</tr>
</tbody></table></div>
<p>In the console the password is on the tab <strong>LAPS</strong> of the computer. After use, let the computer choose a new one: <code>Reset-LapsPassword</code>.</p>
<h2 id="s-a-log-that-sees">A log that sees</h2>
<p>Without the right settings, the log is silent about the most important things. In the <strong>Default Domain Controllers Policy</strong>, under Advanced Audit Policy Configuration:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Audit</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td>Kerberos Authentication Service</td>
<td>4768, 4771</td>
</tr>
<tr>
<td>Kerberos Service Ticket Operations</td>
<td>4769</td>
</tr>
<tr>
<td>Security Group Management</td>
<td>4728, 4732, 4756</td>
</tr>
<tr>
<td>User Account Management</td>
<td>4720, 4724, 4738, 4740</td>
</tr>
<tr>
<td><strong>Directory Service Changes</strong></td>
<td>5136, 5137, 5141: which attribute was changed by whom, also of policies</td>
</tr>
</tbody></table></div>
<p>Send the events to a second system at once. And choose five alarms that really wake somebody up, for example: a new member of Domain Admins, a new GPO, the log was cleared.</p>
<h2 id="s-ready-for-the-worst-day">Ready for the worst day</h2>
<ul>
<li><strong>Backup</strong> of at least two domain controllers, one copy offline. Practise the restore of the whole forest on paper and in a lab.</li>
<li><strong>krbtgt</strong>: change its password twice a year, each time in two steps with at least 10 hours between them. After a break-in into the domain, always.</li>
<li>Updates for domain controllers within days.</li>
<li>No internet access from domain controllers.</li>
</ul>
<p>You cannot do everything in one week. A good order: few administrators, separate accounts, LAPS, tier rule, auditing, service accounts.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model" target="_blank" rel="noopener noreferrer">Enterprise access model, Microsoft</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview" target="_blank" rel="noopener noreferrer">Windows LAPS overview</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/protected-users-security-group" target="_blank" rel="noopener noreferrer">Protected Users security group</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory" target="_blank" rel="noopener noreferrer">Best practices for securing Active Directory</a></li>
</ul>
`,module:"28-active-directory"},{schema_version:1,id:"18-case-file",title:"Case file: the night of the 17th",summary:"A new account is a Domain Admin, and nobody has made it. Follow the traces back through the night, close every way in, and write the report.",track:"core",difficulty:"advanced",estimated_minutes:70,tags:["active directory","incident response","investigation","event log"],objectives:["Rebuild an attack on a domain from the log and the directory","Find every backdoor","Respond in the right order","Write a report"],standards:{nist:["SP 800-61r3"],mitre_attack:["T1110.003","T1558.003","T1136.002","T1098.007","T1484.001","T1003.006"]},lesson:"lesson.md",desktop:{machine:"win",kits:["ad"],user:"martin.adm",world:{host:"DC01"},term:"psadmin",apps:["psadmin","eventvwr","aduc","gpmc","report","guide"],open:["aduc"],notify:{title:"From Jason",body:"Good morning. The list of Domain Admins has one name more than yesterday. Was that you, Martin?",icon:"report"},ad:{noise:!0,groups:{"GG-ServerAdmins":{made:"1000d",desc:"Admins of the servers, 2023",members:["martin.adm","support.desk"]},"Domain Admins":{members:["GG-ServerAdmins"]}},users:{"support.desk":{name:"Support Desk",ou:"Harbourline/Service Accounts",made:"7.9h",pwset:"7.9h",last:"7.5h",never:!0,title:"",dept:null},"svc-sql":{x:{rc4:!0},last:"8.6h"}},gpos:{"Windows Update Helper":{made:"7.2h",set:{"t.sbl":{st:"Disabled"}},links:["Harbourline/Workstations"]}},acl:[{at:"Harbourline/Groups",who:"svc-sql",right:"manage:group"},{at:"Harbourline/Service Accounts",who:"svc-sql",right:"manage:user"},{at:"",who:"support.desk",right:"dcsync"}],log:[{ev:"guess",user:["chloe.ward","emma.clarke","jack.turner","grace.miller","tyler.reed","nancy.doyle","sarah.hill","sam.baker","luke.bennett","owen.price","lily.bright"],ip:"10.20.4.118",at:"2026-11-17T22:41:10",step:4},{ev:"logon",user:"ben.foster",ip:"10.20.4.118",at:"2026-11-17T22:41:58"},{ev:"tgs",user:"ben.foster",ip:"10.20.4.118",service:["svc-sql","svc-shipsync"],etype:"0x17",at:"2026-11-17T23:05:31"},{ev:"logon",user:"svc-sql",ip:"10.20.4.118",at:"2026-11-18T00:38:02"},{id:4720,by:"svc-sql",at:"2026-11-18T01:19:40",data:{TargetUserName:"support.desk",TargetSid:"sid:support.desk",TargetDomainName:"HARBOURLINE",SamAccountName:"support.desk",DisplayName:"Support Desk"}},{id:4728,by:"svc-sql",at:"2026-11-18T01:21:15",data:{MemberName:"dn:support.desk",MemberSid:"sid:support.desk",TargetUserName:"GG-ServerAdmins",TargetSid:"sid:GG-ServerAdmins",TargetDomainName:"HARBOURLINE"}},{ev:"logon",user:"support.desk",ip:"10.20.4.118",at:"2026-11-18T01:44:20"},{id:4662,by:"support.desk",at:"2026-11-18T01:52:07",data:{ObjectServer:"DS",ObjectType:"domainDNS",ObjectName:"DC=harbourline,DC=lab",OperationType:"Object Access",AccessList:"Control Access",Properties:"{1131f6ad-9c07-11d1-f79f-00c04fc2dcd2} DS-Replication-Get-Changes-All"}}]}},report:{title:"Incident report",intro:"For Mary Oakley, and for the specialists who arrive at noon. Fill it in with what you have found.",fields:[{label:"How did the attacker get the first account?",options:["An infected USB stick","One password tried with many accounts","A stolen laptop","A weakness in the web server"],accept:["One password tried with many accounts"],wrong:"Look at the events 4771 at 22:41."},{label:"From which computer did he work?",placeholder:"Computer name",accept:["WS-18","WS-18.harbourline.lab","10.20.4.118"],wrong:"All events of the night have the same Client Address. nslookup knows its name."},{label:"How did he get the password of svc-sql?",options:["It was in a description","He asked for a ticket with RC4 and guessed the password at home","The help desk told him","He read it from the screen"],accept:["He asked for a ticket with RC4 and guessed the password at home"],wrong:"Look at event 4769 at 23:05, and at its encryption type."},{label:"Why did nobody see the new Domain Admin at once?",options:["The account was only a member of a group inside Domain Admins","The account was invisible","The log was deleted","It had the name of the boss"],accept:["The account was only a member of a group inside Domain Admins"],wrong:"Compare Get-ADGroupMember with and without -Recursive."},{label:"Which passwords must count as stolen?",options:["Only that of Ben Foster","Only those of the service accounts","All of the domain, also krbtgt","None"],accept:["All of the domain, also krbtgt"],wrong:"What does event 4662 at 01:52 mean?"},{label:"What would have stopped the way from svc-sql to the whole domain?",options:["A longer password for the wireless network","A managed service account, and no rights over the groups","A second monitor","A new name for the server"],accept:["A managed service account, and no rights over the groups"],wrong:"Which two things made svc-sql so useful for him?"}],success:'Mary reads it slowly. "So it began with one weak password on a Tuesday evening." Then she signs the order for managed accounts, LAPS and the second log server, all on one page.'},checks:[{id:"who",title:"Which account is a Domain Admin since last night?",type:"answer_submitted",prompt:"Logon name",accept:["support.desk","support desk"],see:{t:"Work backwards",id:"s-work-backwards"},near:[{k:"ans",v:"gg-serveradmins",html:"That is a group. Which account in it is new? Use <code>-Recursive</code>."}],hints:["<code>Get-ADGroupMember &quot;Domain Admins&quot; -Recursive</code>","You know Administrator and martin.adm. For the other one: <code>Get-ADUser support.desk -Properties whenCreated</code>","It is <strong>support.desk</strong>, created at about 01:20 last night."],learnHtml:"Begin with what Jason has seen. Look at the whole list, also through the groups inside, and ask when each account was created.",answer:{v:"support.desk"},titleHtml:"Which account is a Domain Admin since last night?"},{id:"via",title:"It is not a direct member. Through which group did it get there?",type:"answer_submitted",prompt:"Group",accept:["gg-serveradmins"],see:{t:"Work backwards",id:"s-work-backwards"},near:[{k:"ans",v:"domain users",html:"Everybody is in this one. Look for the other group."}],hints:["Ask from the other side: in which groups is the account?","<code>Get-ADPrincipalGroupMembership support.desk | Select-Object Name</code>","It is <strong>GG-ServerAdmins</strong>, which is a member of Domain Admins since 2023."],learnHtml:"The attacker did not touch Domain Admins itself. This change would have been the first thing that everybody looks at.",answer:{v:"gg-serveradmins"},titleHtml:"It is not a direct member. Through which group did it get there?"},{id:"maker",title:"Event **4720**: which account has created it?",type:"answer_submitted",prompt:"Account",accept:["svc-sql"],see:{t:"Work backwards",id:"s-work-backwards"},near:[{k:"ans",v:"support.desk",html:"That is the new account, the target. Who is the Subject?"}],hints:["<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4720} | Format-List</code>","The Account Name below <strong>Subject</strong>.","It is <strong>svc-sql</strong>."],learnHtml:"Every event has a Subject: the one who did it. And a target: the one to whom it was done. Do not mix them up.",answer:{v:"svc-sql"},titleHtml:"Event <strong>4720</strong>: which account has created it?"},{id:"pc",title:"A service account should sign in only from its server. From which **computer** did `svc-sql` sign in that night? Write its name",type:"answer_submitted",prompt:"Computer name",accept:["ws-18","ws-18.harbourline.lab"],see:{t:"Work backwards",id:"s-work-backwards"},near:[{k:"ans",v:"sql01",html:"There it should be. Read the Client Address of the event during the night."},{k:"ans",v:"10.20.4.118",html:"Right address. What is the name of this computer? <code>nslookup</code> knows it."}],hints:["<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4768} | Where-Object Message -match &#39;svc-sql&#39; | Format-List</code>","The address is 10.20.4.118. Ask DNS for the name: <code>nslookup 10.20.4.118</code>","It is <strong>WS-18</strong>, the PC in the sales office."],learnHtml:"A database does not create users. So a person was using this account. Find its sign-in (4768) during the night and look at the address.",answer:{v:"ws-18"},titleHtml:"A service account should sign in only from its server. From which <strong>computer</strong> did <code>svc-sql</code> sign in that night? Write its name"},{id:"ticket",title:"About ninety minutes earlier, somebody asked for a ticket for `svc-sql` with RC4. Who?",type:"answer_submitted",prompt:"Account",accept:["ben.foster","ben.foster@harbourline.lab","ben foster"],see:{t:"Work backwards",id:"s-work-backwards"},near:[{k:"ans",v:"svc-sql",html:"That is the service. Whose account asked for the ticket?"}],hints:["Event 4769 with 0x17.","<code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4769} | Where-Object Message -match &#39;0x17&#39; | Format-List</code>","It is <strong>ben.foster</strong>."],learnHtml:"You know this pattern from lab 16: a ticket for a service, with the old encryption, asked for by somebody who does not need it. Between 23:05 and 00:38 the password was guessed, somewhere else.",answer:{v:"ben.foster"},titleHtml:"About ninety minutes earlier, somebody asked for a ticket for <code>svc-sql</code> with RC4. Who?"},{id:"tries",title:"And how did he get Ben's password? Before the success at 22:41, how many **other** accounts were tried from this address?",type:"answer_submitted",prompt:"Number",accept:["11","eleven"],see:{t:"Work backwards",id:"s-work-backwards"},near:[{k:"ans",v:"12",html:"With Ben it is twelve. The question is about the others, which failed."}],hints:["Event 4771 is a failed attempt. Count them.","<code>(Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4771}).Count</code>","There were <strong>11</strong>."],learnHtml:"Ben sat on his sofa at 22:41. Somebody tried the same password with one account after the other, and at Ben it worked. This is the beginning of the story.",answer:{v:"11"},titleHtml:"And how did he get Ben&#39;s password? Before the success at 22:41, how many <strong>other</strong> accounts were tried from this address?"},{id:"gpo",title:"Which Group Policy object was created last night?",type:"answer_submitted",prompt:"Name",accept:["windows update helper"],see:{t:"Typical backdoors in a domain",id:"s-typical-backdoors-in-a-domain"},near:[{k:"ans",v:"workstation baseline",html:"This one is months old. Sort by CreationTime."}],hints:["Sort all policies by CreationTime.","<code>Get-GPO -All | Sort-Object CreationTime -Descending | Select-Object DisplayName, CreationTime</code>","It is <strong>Windows Update Helper</strong>."],learnHtml:"A good name hides best among other good names. The day of creation cannot be hidden so easily.",answer:{v:"windows update helper"},titleHtml:"Which Group Policy object was created last night?"},{id:"blind",title:"It has nothing to do with updates. Which kind of **logging** does it switch off?",type:"answer_submitted",prompt:"... Logging",accept:["powershell script block logging","script block logging","turn on powershell script block logging"],see:{t:"Typical backdoors in a domain",id:"s-typical-backdoors-in-a-domain"},near:[],hints:["In Group Policy Management: click the policy, tab <strong>Settings</strong>.","In PowerShell: <code>Get-GPOReport &quot;Windows Update Helper&quot; -ReportType Html</code>","It disables: Turn on <strong>PowerShell Script Block Logging</strong>."],learnHtml:"He linked it to all workstations. From the next refresh on, PowerShell would no longer write down what it runs. That was the preparation for the next night.",answer:{v:"powershell script block logging"},titleHtml:"It has nothing to do with updates. Which kind of <strong>logging</strong> does it switch off?"},{id:"cut",title:"Now act. First take away his tools: disable `support.desk`, `svc-sql` and the computer account `WS-18`",type:"simulated_state",condition:"adoff(support.desk) && adoff(svc-sql) && adoff(WS-18$)",see:{t:"React in the right order",id:"s-react-in-the-right-order"},near:[{k:"if",cond:"noaduser(support.desk)",html:"Deleted. The door is closed, but the evidence is gone, too. Press Reset, and disable the account instead."}],hints:["<code>Disable-ADAccount</code> works for users and for computers. A computer account ends with a dollar sign.","<code>Disable-ADAccount support.desk</code>, <code>Disable-ADAccount svc-sql</code>","<code>Disable-ADAccount WS-18$</code>"],learnHtml:"Now you know enough. Three commands, one directly after the other, so that he has no time to move. The database stops working for a while. That is the smaller damage.",answer:{cmds:["Disable-ADAccount support.desk","Disable-ADAccount svc-sql","Disable-ADAccount WS-18$"]},titleHtml:"Now act. First take away his tools: disable <code>support.desk</code>, <code>svc-sql</code> and the computer account <code>WS-18</code>"},{id:"chain",title:"Break the chain: `GG-ServerAdmins` must no longer be a member of `Domain Admins`",type:"simulated_state",condition:"noadmember(Domain Admins, GG-ServerAdmins)",see:{t:"React in the right order",id:"s-react-in-the-right-order"},near:[{k:"if",cond:"noadmember(GG-ServerAdmins, support.desk) && admember(Domain Admins, GG-ServerAdmins)",html:"He is out of the group. But the shortcut itself is still there. Take the group out of Domain Admins."}],hints:["Do not empty the group itself. Take it out of the other one.","<code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members GG-ServerAdmins</code>, and confirm with Y."],learnHtml:"Server administrators do not need the domain. Without this old shortcut, svc-sql could not have made anybody a Domain Admin.",answer:{cmds:['Remove-ADGroupMember "Domain Admins" -Members GG-ServerAdmins']},titleHtml:"Break the chain: <code>GG-ServerAdmins</code> must no longer be a member of <code>Domain Admins</code>"},{id:"policy",title:"Delete the false policy",type:"simulated_state",condition:"nogpo(Windows Update Helper)",see:{t:"React in the right order",id:"s-react-in-the-right-order"},near:[{k:"if",cond:"gpo(Windows Update Helper) && !gplink(Windows Update Helper, Workstations)",html:"The link is gone, but the policy still exists. Delete it."}],hints:["In the console: right-click it below Group Policy Objects, <strong>Delete</strong>.","<code>Remove-GPO &quot;Windows Update Helper&quot;</code>"],learnHtml:"Save a copy of the settings for the report first, for example with Get-GPOReport. Then away with it.",answer:{cmds:['Remove-GPO "Windows Update Helper"']},titleHtml:"Delete the false policy"},{id:"door",title:"One more backdoor stands in the permissions of the domain itself. Remove it",type:"simulated_state",condition:"noadacl(domain, support.desk)",see:{t:"React in the right order",id:"s-react-in-the-right-order"},near:[],hints:["The event: <code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4662} | Format-List</code>","Look at the permissions of the domain: <code>dsacls &quot;DC=harbourline,DC=lab&quot;</code>","Remove all entries of the account with <code>/R</code>.","<code>dsacls &quot;DC=harbourline,DC=lab&quot; /R support.desk</code>"],learnHtml:"Look at event 4662 of 01:52: support.desk asked for the replication of all secrets, a DCSync. The right for it survives every cleaning of groups, and only those who look for it will find it.",answer:{cmds:['dsacls "DC=harbourline,DC=lab"','dsacls "DC=harbourline,DC=lab" /R support.desk']},titleHtml:"One more backdoor stands in the permissions of the domain itself. Remove it"},{id:"keys",title:"New passwords for `ben.foster` and for `krbtgt`",type:"simulated_state",condition:"pwnew(ben.foster) && pwnew(krbtgt)",see:{t:"The new key of krbtgt",id:"s-the-new-key-of-krbtgt"},near:[{k:"if",cond:"pwnew(ben.foster) && !pwnew(krbtgt)",html:"Ben is done. Now krbtgt, because the whole directory was copied."}],hints:["<code>$p = Read-Host &quot;New password&quot; -AsSecureString</code>","<code>Set-ADAccountPassword ben.foster -Reset -NewPassword $p</code>, and the same for krbtgt.","In the console it is <strong>Reset Password...</strong> You find krbtgt in the container Users."],learnHtml:"Ben&#39;s password is known. The key of krbtgt is known as well, and with it the attacker could write his own tickets for ten years. Today is the first of two changes. Tomorrow everybody else gets a new password, too.",answer:{cmds:['$p = Read-Host "New password" -AsSecureString',"Set-ADAccountPassword ben.foster -Reset -NewPassword $p","Set-ADAccountPassword krbtgt -Reset -NewPassword $p"]},titleHtml:"New passwords for <code>ben.foster</code> and for <code>krbtgt</code>"},{id:"rep",title:"Write the incident report",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[],hints:["The first account came from spraying, the second one from a ticket with RC4.","He worked from WS-18. The new account hid in a group inside Domain Admins.","The answers: one password tried with many accounts, WS-18, a ticket with RC4 guessed at home, only a member of a group inside Domain Admins, all passwords and krbtgt, a managed service account and no rights over the groups."],learnHtml:"The specialists arrive at noon. A clear page saves them hours. Open <strong>Incident Report</strong> and fill it in with your findings. Each field tells you if it does not match the evidence.",answer:{steps:["The answers: one password tried with many accounts, WS-18, a ticket with RC4 guessed at home, only a member of a group inside Domain Admins, all passwords and krbtgt, a managed service account and no rights over the groups."]},titleHtml:"Write the incident report"}],flags:[],quiz:[{id:"q1",prompt:"Why do you look at the log **before** you change anything?",options:["Because the report must be written in alphabetical order","You should know all backdoors before he sees that you are there","The log is deleted every hour, and the time of the first change is the start of the next one","It is not allowed to change something before noon"],correct:1,explanation:"If you close only one door, he uses the second one, and is warned. But if he is destroying something right now, stop him first.",promptHtml:"Why do you look at the log <strong>before</strong> you change anything?",optionsHtml:["Because the report must be written in alphabetical order","You should know all backdoors before he sees that you are there","The log is deleted every hour, and the time of the first change is the start of the next one","It is not allowed to change something before noon"],explHtml:"If you close only one door, he uses the second one, and is warned. But if he is destroying something right now, stop him first."},{id:"q2",prompt:"Why must the password of `krbtgt` be changed **twice**?",options:["The first change is only a test, and it is taken back after a restart","Once for each domain controller","The domain remembers the last two, and accepts tickets of both","Because it has two owners in every forest"],correct:2,explanation:"Wait at least 10 hours between the two, or the tickets of honest users break. After the second change, forged tickets are worthless.",promptHtml:"Why must the password of <code>krbtgt</code> be changed <strong>twice</strong>?",optionsHtml:["The first change is only a test, and it is taken back after a restart","Once for each domain controller","The domain remembers the last two, and accepts tickets of both","Because it has two owners in every forest"],explHtml:"Wait at least 10 hours between the two, or the tickets of honest users break. After the second change, forged tickets are worthless."},{id:"q3",prompt:"Which single measure would have helped most against the first step?",options:["Better passwords: a minimum length and a list of forbidden words","More disk space for the logs of the domain controllers","A longer name for the domain","A newer version of Windows on the server"],correct:0,explanation:"One frequent password worked for one of twelve accounts. That is a typical result of spraying.",promptHtml:"Which single measure would have helped most against the first step?",optionsHtml:["Better passwords: a minimum length and a list of forbidden words","More disk space for the logs of the domain controllers","A longer name for the domain","A newer version of Windows on the server"],explHtml:"One frequent password worked for one of twelve accounts. That is a typical result of spraying."},{id:"q4",prompt:"What is suspicious about the sign-in of `svc-sql`?",options:["Services may not sign in on Wednesdays","It was successful at the first try, without one wrong password before","A service signed in from the PC of a salesman, at half past midnight","It used AES"],correct:2,explanation:"Right account, wrong place, wrong time. This is why you should know where each service account belongs.",promptHtml:"What is suspicious about the sign-in of <code>svc-sql</code>?",optionsHtml:["Services may not sign in on Wednesdays","It was successful at the first try, without one wrong password before","A service signed in from the PC of a salesman, at half past midnight","It used AES"],explHtml:"Right account, wrong place, wrong time. This is why you should know where each service account belongs."},{id:"q5",prompt:"All known backdoors are closed. Is the domain clean?",options:["No, a domain can never be repaired and must be made new in every case","Not for sure. With all hashes in his hands, only new passwords and a careful search give back the trust","Yes, after a restart of all servers","Yes, everything is as before"],correct:1,explanation:"Sometimes building a new forest is the honest answer. Specialists help to decide that. Tell the authorities if personal data was reached.",promptHtml:"All known backdoors are closed. Is the domain clean?",optionsHtml:["No, a domain can never be repaired and must be made new in every case","Not for sure. With all hashes in his hands, only new passwords and a careful search give back the trust","Yes, after a restart of all servers","Yes, everything is as before"],explHtml:"Sometimes building a new forest is the honest answer. Specialists help to decide that. Tell the authorities if personal data was reached."}],groups:[{title:"One name too many",checks:["who","via","maker"]},{title:"Back through the night",checks:["pc","ticket","tries"]},{title:"What did he leave behind?",checks:["gpo","blind"]},{title:"Act",checks:["cut","chain","policy","door","keys"]},{title:"The report",checks:["rep"]}],walk:`<ol>
<li><code>Get-ADGroupMember &quot;Domain Admins&quot; -Recursive</code>: support.desk</li>
<li><code>Get-ADPrincipalGroupMembership support.desk</code>: GG-ServerAdmins</li>
<li>Event 4720: svc-sql</li>
<li>Event 4768 for svc-sql: 10.20.4.118, <code>nslookup</code>: WS-18</li>
<li>Event 4769 with 0x17: ben.foster</li>
<li>Events 4771: 11</li>
<li><code>Get-GPO -All | Sort-Object CreationTime</code>: Windows Update Helper</li>
<li>Its settings: PowerShell Script Block Logging</li>
<li><code>Disable-ADAccount support.desk</code>, <code>svc-sql</code>, <code>WS-18$</code></li>
<li><code>Remove-ADGroupMember &quot;Domain Admins&quot; -Members GG-ServerAdmins</code></li>
<li><code>Remove-GPO &quot;Windows Update Helper&quot;</code></li>
<li>Event 4662 is a DCSync: <code>dsacls &quot;DC=harbourline,DC=lab&quot; /R support.desk</code></li>
<li>New passwords for ben.foster and krbtgt</li>
<li>The report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work through an incident in a domain</li>
<li>How to follow a chain of events backwards</li>
<li>In which order to react</li>
<li>What belongs into the report</li>
</ul>
<p>This lab uses everything from this module. There is little new here. Take your time, and write down what you find.</p>
<h2 id="s-the-situation">The situation</h2>
<p>It is Wednesday, 18 November 2026, shortly after nine. Jason has compared the list of Domain Admins with that of yesterday. There is one account more. Nobody in the team has created it.</p>
<p>You know two things about the network: WS-18 is the PC in the sales office. The service account <code>svc-sql</code> belongs to the database on SQL01, and only there.</p>
<h2 id="s-work-backwards">Work backwards</h2>
<p>Begin with the thing that you have, and ask for each step: who did this, from where, and how did he get the right to do it?</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Where</th>
</tr>
</thead>
<tbody><tr>
<td>Which account is new?</td>
<td><code>whenCreated</code>, <code>Get-ADGroupMember -Recursive</code></td>
</tr>
<tr>
<td>Who made it?</td>
<td>Event 4720, Subject</td>
</tr>
<tr>
<td>Who put it into the group?</td>
<td>Event 4728</td>
</tr>
<tr>
<td>From where did this person sign in?</td>
<td>Event 4768, Client Address</td>
</tr>
<tr>
<td>How did he get this account?</td>
<td>Events 4769 and 4771 before that</td>
</tr>
<tr>
<td>What else did he do?</td>
<td>New GPOs, permissions, event 4662</td>
</tr>
</tbody></table></div>
<p>Some useful lines:</p>
<pre><code>Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4720,4728} | Format-List
Get-WinEvent -FilterHashtable @{LogName=&#39;Security&#39;; Id=4768} | Where-Object Message -match &#39;svc-sql&#39; | Format-List
Get-GPO -All | Sort-Object CreationTime -Descending | Select-Object DisplayName, CreationTime
dsacls &quot;DC=harbourline,DC=lab&quot;
</code></pre>
<p>Make a time line, with one row per event. It is the backbone of the report.</p>
<h2 id="s-typical-backdoors-in-a-domain">Typical backdoors in a domain</h2>
<p>An attacker who has reached the top prepares his return. Look for:</p>
<ul>
<li>new accounts, and old ones that were enabled again</li>
<li>members of powerful groups, also nested ones</li>
<li>rights at the domain object, at OUs and at AdminSDHolder</li>
<li>new or changed GPOs</li>
<li>new service principal names, and delegation settings</li>
<li>trusts and certificates</li>
<li>a stolen key of <code>krbtgt</code>: a golden ticket leaves nothing in the directory</li>
</ul>
<h2 id="s-react-in-the-right-order">React in the right order</h2>
<ol>
<li><strong>Understand</strong> how far he came, as fast as you can. Save the logs on another system.</li>
<li><strong>Contain.</strong> Cut off his computer and his accounts, all at nearly the same time. Take the PC off the network, but do not switch it off: its memory is evidence.</li>
<li><strong>Remove</strong> every backdoor.</li>
<li><strong>New keys.</strong> Passwords of all accounts that he had. If he copied the whole directory, that means everybody, and <code>krbtgt</code> twice.</li>
<li><strong>Watch.</strong> He will try again.</li>
<li><strong>Report and learn.</strong></li>
</ol>
<p>Do not work from a computer that he may control. And talk by telephone, not by mail: perhaps he reads it.</p>
<p>Disabling a computer account stops new sign-ins with it. Tickets that already exist continue until they end. That is why you also pull the network cable.</p>
<h2 id="s-the-new-key-of-krbtgt">The new key of krbtgt</h2>
<pre><code>Set-ADAccountPassword krbtgt -Reset -NewPassword $p
</code></pre>
<p>Whatever you type, the domain controller replaces it with a random one. The domain accepts tickets of the <strong>last two</strong> keys. So after the first change the stolen key still works. Wait at least 10 hours, the life of a ticket, and change it a second time.</p>
<h2 id="s-the-report">The report</h2>
<p>People read it who were not there. Short sentences, times, facts, no blame:</p>
<ol>
<li>What happened, in three sentences</li>
<li>The time line</li>
<li>What was reached, and what was not</li>
<li>What we did</li>
<li>What we change, so that it does not happen again</li>
</ol>
<p>If personal data was reached, the law may ask you to inform an authority quickly. Under the GDPR it is 72 hours.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, incident response</a></li>
<li><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-reset-the-krbtgt-password" target="_blank" rel="noopener noreferrer">Resetting the krbtgt password</a></li>
<li><a href="https://www.cyber.gov.au/business-government/detecting-responding-to-threats/detecting-and-mitigating-active-directory-compromises" target="_blank" rel="noopener noreferrer">Detecting and mitigating Active Directory compromises, ASD and partners</a></li>
</ul>
`,module:"28-active-directory"}]};export{o as default};
